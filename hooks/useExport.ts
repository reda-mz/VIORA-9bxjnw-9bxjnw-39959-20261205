import { useCallback } from 'react';
import { useFinance } from '@/hooks/useFinance';
import { useAlert } from '@/template';
import { exportReport } from '@/services/export';
export function useExport(){const {data,t}=useFinance();const {showAlert}=useAlert();return useCallback(async()=>{try{await exportReport(data,'0000-01-01','9999-12-31',['transactions'],'csv');}catch(e){showAlert(t('invalid'),e instanceof Error?e.message:t('exportSub'));}},[data,t,showAlert]);}
