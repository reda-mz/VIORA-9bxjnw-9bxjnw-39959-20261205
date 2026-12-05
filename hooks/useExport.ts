import { Platform, Share } from 'react-native';
import { useFinance } from '@/hooks/useFinance';
import { useAlert } from '@/template';
import { csvData } from '@/services/finance';
export function useExport(){const {data,t}=useFinance();const {showAlert}=useAlert();return async()=>{try{const csv=csvData(data);if(Platform.OS==='web'&&typeof document!=='undefined'){const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8;'}));const link=document.createElement('a');link.href=url;link.download='VIORA-transactions.csv';document.body.appendChild(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}else{await Share.share({title:'VIORA CSV',message:csv});}}catch{showAlert(t('invalid'),t('exportSub'));}};}
