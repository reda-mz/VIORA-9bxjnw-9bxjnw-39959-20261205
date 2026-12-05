import { Language } from '@/constants/i18n';
export const currencies = ['MAD','EUR','USD','GBP','CHF','CAD','AED','SAR'] as const;
export const dashboardCards = ['flow','recent','health','spending','budgets','goals','bills'] as const;
export type DashboardCard = typeof dashboardCards[number];
export type TransactionType = 'income'|'expense'|'transfer'|'refund'|'adjustment';
export interface Attachment { id:string; name:string; uri:string; mime:string; size:number }
export interface Account { id:string; name:string; opening:number; currency:string; openingRate:number }
export interface Transaction { id:string; name:string; amount:number; type:TransactionType; currency:string; exchangeRate:number; baseAmount:number; accountId:string; accountAmount:number; destinationId:string; destinationAmount:number; category:string; date:string; time:string; notes:string; direction:'in'|'out'; attachments:Attachment[]; billId?:string }
export interface Budget { id:string; name:string; category:string; amount:number; month:string; alertAt:number }
export interface Goal { id:string; name:string; amount:number; saved:number; date:string }
export interface Payment { id:string; amount:number; date:string; transactionId?:string }
export interface Bill { id:string; name:string; amount:number; accountId:string; date:string; paid:boolean; frequency:'once'|'monthly'; payments:Payment[] }
export interface Debt { id:string; name:string; amount:number; date:string; direction:'owe'|'owed'; payments:Payment[] }
export interface Reminder { id:string; name:string; date:string; done:boolean; enabled:boolean }
export interface CustomCategory { id:string; name:string; kind:'income'|'expense'; icon:'cart'|'home'|'car'|'heart'|'school'|'gift'|'briefcase'|'cash'; color:'primary'|'success'|'warning'|'danger' }
export type Collection = 'accounts'|'transactions'|'budgets'|'goals'|'bills'|'debts'|'reminders'|'customCategories';
export type Entity = Account|Transaction|Budget|Goal|Bill|Debt|Reminder|CustomCategory;
export interface AuditEntry { id:string; at:string; action:'create'|'edit'|'delete'|'restore'|'analysis'|'import'; collection:string; entityId:string; before?:Entity; after?:Entity }
export interface Settings { language:Language; currency:string; baseCurrency:string; exchangeRates:Record<string,number>; theme:'dark'|'light'|'system'; fontScale:number; reducedMotion:boolean; notifications:boolean; aiAccess:boolean; aiName:string; onboarding:boolean; needs:string[]; dashboard:DashboardCard[] }
export interface FinanceData { accounts:Account[]; transactions:Transaction[]; budgets:Budget[]; goals:Goal[]; bills:Bill[]; debts:Debt[]; reminders:Reminder[]; customCategories:CustomCategory[]; trash:Transaction[]; audit:AuditEntry[]; settings:Settings }
export interface LocalProfile { id:string; name:string; data:FinanceData }
export interface Workspace { version:2; revision:number; activeId:string; profiles:LocalProfile[]; legacyProfileId?:string }
