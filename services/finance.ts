import AsyncStorage from '@react-native-async-storage/async-storage';
import { Language } from '@/constants/i18n';
export interface Account { id: string; name: string; opening: number }
export interface Transaction { id: string; name: string; amount: number; type: 'income'|'expense'|'transfer'; accountId: string; destinationId: string; category: string; date: string; notes: string; billId?: string }
export interface Budget { id: string; name: string; category: string; amount: number }
export interface Goal { id: string; name: string; amount: number; saved: number; date: string }
export interface Bill { id: string; name: string; amount: number; accountId: string; date: string; paid: boolean }
export interface FinanceData { accounts: Account[]; transactions: Transaction[]; budgets: Budget[]; goals: Goal[]; bills: Bill[]; settings: { language: Language; currency: string; theme: 'dark'|'light' } }
export type Collection = 'accounts'|'transactions'|'budgets'|'goals'|'bills';
export type Entity = Account|Transaction|Budget|Goal|Bill;
export const emptyData = (language: Language): FinanceData => ({ accounts:[], transactions:[], budgets:[], goals:[], bills:[], settings:{ language, currency:'MAD', theme:'dark' } });
const key = 'viora.finance.v1';
export async function loadData(language: Language): Promise<FinanceData> { const raw = await AsyncStorage.getItem(key); if (!raw) return emptyData(language); const data = JSON.parse(raw); if (!data.settings || !['accounts','transactions','budgets','goals','bills'].every(k => Array.isArray(data[k]))) throw new Error('Invalid local data'); return data; }
export async function persistData(data: FinanceData) { await AsyncStorage.setItem(key, JSON.stringify(data)); }
export function newId() { return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2,10)}`; }
export function validDate(value: string) { if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false; const date = new Date(`${value}T12:00:00Z`); return !Number.isNaN(date.valueOf()) && date.toISOString().slice(0,10) === value; }
export function today() { const now = new Date(); return `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`; }
export function parseMoney(value: string) { if (!/^\d+(?:[.,]\d{1,2})?$/.test(value.trim())) return NaN; const cents = Math.round(Number(value.trim().replace(',','.'))*100); return Number.isSafeInteger(cents) && cents <= 100000000000 ? cents : NaN; }
export function accountBalance(data: FinanceData, id: string) { return data.transactions.reduce((sum,t) => sum + (t.accountId === id ? (t.type === 'income' ? t.amount : -t.amount) : 0) + (t.type === 'transfer' && t.destinationId === id ? t.amount : 0), data.accounts.find(a=>a.id===id)?.opening || 0); }
export function summarize(data: FinanceData, prefix = today().slice(0,7)) { const transactions=data.transactions.filter(t=>t.date.startsWith(prefix)); const income=transactions.filter(t=>t.type==='income').reduce((s,t)=>s+t.amount,0); const expense=transactions.filter(t=>t.type==='expense').reduce((s,t)=>s+t.amount,0); const breakdown: Record<string,number>={}; transactions.filter(t=>t.type==='expense').forEach(t=>{ breakdown[t.category]=(breakdown[t.category]||0)+t.amount; }); return { income, expense, savings:income-expense, rate:income ? (income-expense)/income*100 : null, balance:data.accounts.reduce((s,a)=>s+accountBalance(data,a.id),0), breakdown:Object.entries(breakdown).sort((a,b)=>b[1]-a[1]) }; }
export function cashFlow(data: FinanceData) { return Array.from({length:6},(_,i)=>{ const date=new Date(); date.setDate(1); date.setMonth(date.getMonth()-5+i); const prefix=`${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}`; return { date, ...summarize(data,prefix) }; }); }
export function csvData(data: FinanceData) { const escape=(value:unknown)=>'"'+String(value ?? '').replace(/"/g,'""').replace(/^[=+@-]/,"'$&")+'"'; return '\uFEFF'+[['Date','Name','Type','Amount','Currency','Category','Account','Destination','Notes'], ...data.transactions.map(t=>[t.date,t.name,t.type,(t.amount/100).toFixed(2),data.settings.currency,t.category,data.accounts.find(a=>a.id===t.accountId)?.name || '',data.accounts.find(a=>a.id===t.destinationId)?.name || '',t.notes])].map(row=>row.map(escape).join(',')).join('\r\n'); }
