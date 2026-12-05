import { useCallback, useState } from 'react';
import { Attachment, Transaction } from '@/services/models';
import { openAttachment } from '@/services/files';
export function useTransactionDetail(){const [item,setItem]=useState<Transaction|null>(null);const [error,setError]=useState('');const open=useCallback((t:Transaction)=>{setError('');setItem(t);},[]);const close=useCallback(()=>setItem(null),[]);const openFile=useCallback(async(a:Attachment)=>{try{await openAttachment(a);}catch(e){setError(e instanceof Error?e.message:'Could not open attachment');}},[]);return {item,error,open,close,openFile};}
