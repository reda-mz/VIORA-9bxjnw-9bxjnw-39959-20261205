import { useMemo } from 'react';
import { useFinance } from '@/hooks/useFinance';
import { budgetUsage, today } from '@/services/calculations';
export function useDashboard(){const f=useFinance();const overview=useMemo(()=>({recent:[...f.data.transactions].sort((a,b)=>b.date.localeCompare(a.date)||b.time.localeCompare(a.time)||b.id.localeCompare(a.id)).slice(0,4),budgets:f.data.budgets.filter(b=>b.month===today().slice(0,7)).slice(0,3).map(b=>({...b,used:budgetUsage(f.data,b)})),goals:f.data.goals.filter(g=>g.saved<g.amount).slice(0,3),bills:f.data.bills.filter(b=>!b.paid).sort((a,b)=>a.date.localeCompare(b.date)).slice(0,3),reminders:f.data.settings.notifications?f.data.reminders.filter(r=>r.enabled&&!r.done&&r.date<=today()).slice(0,3):[]}),[f.data]);return {...f,...overview};}
