import { useCallback, useState } from 'react';
import { useFinance } from '@/hooks/useFinance';
import { Debt, parseMoney, today } from '@/services/finance';
export function usePayment(){const {payDebt,tx}=useFinance();const [debt,setDebt]=useState<Debt|null>(null);const [amount,setAmount]=useState('');const [date,setDate]=useState(today());const [error,setError]=useState('');const open=useCallback((d:Debt)=>{setDebt(d);setAmount('');setDate(today());setError('');},[]);const submit=useCallback(()=>{if(debt&&payDebt(debt,parseMoney(amount),date))setDebt(null);else setError(tx('amountError'));},[debt,payDebt,amount,date,tx]);return {debt,amount,setAmount,date,setDate,error,open,submit,close:()=>setDebt(null)};}
