import { AuditEntry, Bill, Collection, Debt, Entity, FinanceData, Payment, Transaction } from '@/services/models';
import { newId } from '@/services/storage';
import { convert, nextMonth, today } from '@/services/calculations';
import { validateData, validateEntity } from '@/services/validation';

function auditSnapshot(entity?: Entity): Entity | undefined {
  if (!entity) return undefined;
  // Keep financial history without duplicating receipt bytes into every audit entry.
  return 'attachments' in entity ? { ...entity, attachments: [] } : entity;
}

export function audit(data: FinanceData, action: AuditEntry['action'], collection: string, entityId: string, before?: Entity, after?: Entity): FinanceData {
  return { ...data, audit: [...data.audit, { id: newId(), at: new Date().toISOString(), action, collection, entityId, before: auditSnapshot(before), after: auditSnapshot(after) }] };
}

export function saveEntity(data: FinanceData, collection: Collection, item: Entity): FinanceData {
  validateEntity(collection, item, data);
  const before = (data[collection] as Entity[]).find(row => row.id === item.id);
  if (collection === 'customCategories' && data.customCategories.some(row => row.id !== item.id && row.name === item.name)) {
    throw new Error('Category name already exists');
  }
  let next: FinanceData = { ...data, [collection]: [...(data[collection] as Entity[]).filter(row => row.id !== item.id), item] };
  if (collection === 'customCategories' && before && before.name !== item.name) {
    next = {
      ...next,
      transactions: next.transactions.map(t => t.category === before.name ? { ...t, category: item.name } : t),
      trash: next.trash.map(t => t.category === before.name ? { ...t, category: item.name } : t),
      budgets: next.budgets.map(b => b.category === before.name ? { ...b, category: item.name } : b),
    };
  }
  if (collection === 'transactions') {
    const transaction = item as Transaction;
    next = { ...next, bills: next.bills.map(b => ({ ...b, payments: b.payments.map(p => p.transactionId === transaction.id ? { ...p, amount: transaction.baseAmount } : p) })) };
  }
  next = audit(next, before ? 'edit' : 'create', collection, item.id, before, item);
  validateData(next);
  return next;
}

export function removeEntity(data: FinanceData, collection: Collection, id: string): FinanceData {
  const item = (data[collection] as Entity[]).find(row => row.id === id);
  if (!item) return data;
  if (collection === 'accounts' && (data.transactions.some(t => t.accountId === id || t.destinationId === id) || data.trash.some(t => t.accountId === id || t.destinationId === id) || data.bills.some(b => b.accountId === id))) {
    throw new Error('Account is linked to active or recoverable records');
  }
  if (collection === 'customCategories' && (data.transactions.some(t => t.category === item.name) || data.trash.some(t => t.category === item.name) || data.budgets.some(b => b.category === item.name))) {
    throw new Error('Category is linked to financial records');
  }
  let next: FinanceData = { ...data, [collection]: (data[collection] as Entity[]).filter(row => row.id !== id) };
  if (collection === 'transactions') {
    next = {
      ...next,
      trash: [...data.trash, item as Transaction],
      bills: data.bills.map(b => {
        const payment = b.payments.find(p => p.transactionId === id);
        if (!payment) return b;
        return { ...b, paid: false, date: b.frequency === 'monthly' && b.date === nextMonth(payment.date) ? payment.date : b.date, payments: b.payments.filter(p => p.transactionId !== id) };
      }),
    };
  }
  return audit(next, 'delete', collection, id, item);
}

function historicalBillPayment(data: FinanceData, billId: string, transactionId: string): Payment | undefined {
  for (let i = data.audit.length - 1; i >= 0; i--) {
    const entry = data.audit[i];
    if (entry.collection !== 'bills' || entry.entityId !== billId || !entry.after) continue;
    const payments = (entry.after as Bill).payments;
    if (!Array.isArray(payments)) continue;
    const found = payments.find(p => p && p.transactionId === transactionId && typeof p.date === 'string');
    if (found) return found;
  }
  return undefined;
}

export function restoreTransaction(data: FinanceData, id: string): FinanceData {
  const transaction = data.trash.find(row => row.id === id);
  if (!transaction) return data;
  validateEntity('transactions', transaction, data);
  let next: FinanceData = { ...data, transactions: [...data.transactions, transaction], trash: data.trash.filter(row => row.id !== id) };
  if (transaction.billId) {
    const billId = transaction.billId;
    const oldPayment = historicalBillPayment(data, billId, id);
    next = {
      ...next,
      bills: data.bills.map(b => {
        if (b.id !== billId) return b;
        const paymentDate = oldPayment?.date || transaction.date;
        if (b.payments.some(p => p.date === paymentDate)) throw new Error('This bill period has already been paid. Remove the replacement payment before restoring the original.');
        return { ...b, paid: b.frequency === 'once', date: b.frequency === 'monthly' && b.date === paymentDate ? nextMonth(paymentDate) : b.date, payments: [...b.payments, { id: newId(), amount: transaction.baseAmount, date: paymentDate, transactionId: transaction.id }] };
      }),
    };
  }
  validateData(next);
  return audit(next, 'restore', 'transactions', id, undefined, transaction);
}

export function payBillRecord(data: FinanceData, requested: Bill): FinanceData {
  const bill = data.bills.find(row => row.id === requested.id);
  if (!bill || bill.paid || bill.payments.some(p => p.date === bill.date)) return data;
  const account = data.accounts.find(row => row.id === bill.accountId);
  if (!account) throw new Error('Account is missing');
  const accountRate = data.settings.exchangeRates[account.currency];
  if (!accountRate) throw new Error('Enter a manual exchange rate for this account first');
  const transaction: Transaction = {
    id: newId(), name: bill.name, amount: bill.amount, currency: data.settings.baseCurrency,
    exchangeRate: 1, baseAmount: bill.amount, accountId: account.id, accountAmount: convert(bill.amount, 1 / accountRate),
    destinationId: '', destinationAmount: 0, type: 'expense', category: 'Bills', date: today(),
    time: new Date().toTimeString().slice(0, 5), notes: '', direction: 'out', attachments: [], billId: bill.id,
  };
  const next = saveEntity(data, 'transactions', transaction);
  return saveEntity(next, 'bills', { ...bill, paid: bill.frequency === 'once', date: bill.frequency === 'monthly' ? nextMonth(bill.date) : bill.date, payments: [...bill.payments, { id: newId(), date: bill.date, amount: bill.amount, transactionId: transaction.id }] });
}

export function payDebtRecord(data: FinanceData, requested: Debt, amount: number, date: string): FinanceData {
  const debt = data.debts.find(row => row.id === requested.id);
  if (!debt) throw new Error('Debt not found');
  return saveEntity(data, 'debts', { ...debt, payments: [...debt.payments, { id: newId(), amount, date }] });
}
