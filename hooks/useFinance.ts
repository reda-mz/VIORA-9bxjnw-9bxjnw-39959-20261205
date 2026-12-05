import { useContext, useMemo } from 'react';
import { FinanceContext } from '@/contexts/FinanceContext';
import { categoryLabels, categories, TextKey, translations } from '@/constants/i18n';
import { palettes } from '@/constants/theme';
import { summarize } from '@/services/finance';
export function useFinance() { const context=useContext(FinanceContext); if(!context)throw new Error('FinanceProvider required'); const {data}=context; const language=data.settings.language; const t=(key:TextKey)=>translations[language][key]; const money=(cents:number)=>new Intl.NumberFormat(language==='ar'?'ar-MA':language==='fr'?'fr-MA':'en-US',{style:'currency',currency:data.settings.currency,maximumFractionDigits:2}).format(cents/100); const category=(value:string)=>categoryLabels[language][categories.indexOf(value)]||value; const stats=useMemo(()=>summarize(data),[data]); return {...context,t,money,category,stats,colors:palettes[data.settings.theme],rtl:language==='ar',locale:language==='ar'?'ar-MA':language==='fr'?'fr-MA':'en-US'}; }
