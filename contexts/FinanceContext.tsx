import { createContext, ReactNode, useCallback, useEffect, useRef, useState } from 'react';
import * as Localization from 'expo-localization';
import { Bill, Collection, Entity, FinanceData, emptyData, loadData, newId, persistData, today } from '@/services/finance';
import { Language } from '@/constants/i18n';
interface FinanceContextValue { data:FinanceData; ready:boolean; error:string; save:(collection:Collection,item:Entity)=>void; remove:(collection:Collection,id:string)=>boolean; settings:(value:Partial<FinanceData['settings']>)=>void; payBill:(bill:Bill)=>void; reset:()=>void }
export const FinanceContext = createContext<FinanceContextValue|undefined>(undefined);
export function FinanceProvider({children}:{children:ReactNode}) {
 const [data,setData]=useState<FinanceData>(emptyData('en')); const [ready,setReady]=useState(false); const [error,setError]=useState(''); const canPersist=useRef(false); const queue=useRef(Promise.resolve());
 useEffect(()=>{ let mounted=true; const code=Localization.getLocales()[0]?.languageCode; const language:Language=code==='ar'?'ar':code==='fr'?'fr':'en'; loadData(language).then(value=>{ if(mounted){setData(value);canPersist.current=true;setReady(true);} }).catch(()=>{if(mounted){setData(emptyData(language));setError('Could not read saved data. Existing storage has not been overwritten.');setReady(true);}}); return()=>{mounted=false;}; },[]);
 useEffect(()=>{ if(!ready || !canPersist.current)return; queue.current=queue.current.then(()=>persistData(data)).catch(()=>setError('Could not save data on this device.')); },[data,ready]);
 const save=useCallback((collection:Collection,item:Entity)=>{setData(previous=>({...previous,[collection]:[...previous[collection].filter(row=>row.id!==item.id),item]}));},[]);
 const remove=useCallback((collection:Collection,id:string)=>{if(collection==='accounts' && (data.transactions.some(t=>t.accountId===id||t.destinationId===id)||data.bills.some(b=>b.accountId===id)))return false; setData(previous=>({...previous,[collection]:previous[collection].filter(row=>row.id!==id),...(collection==='transactions'?{bills:previous.bills.map(b=>({...b,paid:previous.transactions.some(t=>t.id!==id&&t.billId===b.id)}))}:{})}));return true;},[data]);
 const settings=useCallback((value:Partial<FinanceData['settings']>)=>setData(previous=>({...previous,settings:{...previous.settings,...value}})),[]);
 const payBill=useCallback((bill:Bill)=>{setData(previous=>{if(previous.bills.find(b=>b.id===bill.id)?.paid || !previous.accounts.some(a=>a.id===bill.accountId))return previous; return {...previous,bills:previous.bills.map(b=>b.id===bill.id?{...b,paid:true}:b),transactions:[...previous.transactions,{id:newId(),name:bill.name,amount:bill.amount,type:'expense',accountId:bill.accountId,destinationId:'',category:'Bills',date:today(),notes:'',billId:bill.id}]};});},[]);
 const reset=useCallback(()=>{canPersist.current=true;setError('');setData(previous=>({...emptyData(previous.settings.language),settings:previous.settings}));},[]);
 return <FinanceContext.Provider value={{data,ready,error,save,remove,settings,payBill,reset}}>{children}</FinanceContext.Provider>;
}
