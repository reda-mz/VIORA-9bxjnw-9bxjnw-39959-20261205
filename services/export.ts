import { Platform } from 'react-native';
import * as FileSystem from 'expo-file-system/legacy';
import * as Sharing from 'expo-sharing';
import * as Print from 'expo-print';
import { FinanceData } from '@/services/models';
import { csvData, reportHtml, reportTables, ReportSection } from '@/services/reports';
import { saveTextFile } from '@/services/files';
export async function exportReport(data:FinanceData,from:string,until:string,sections:ReportSection[],format:'csv'|'pdf'|'xlsx'){const filename=`VIORA-${from}-${until}`;if(format==='csv'){await saveTextFile(`${filename}.csv`,csvData(data,from,until,sections),'text/csv;charset=utf-8');return;}
 if(format==='pdf'){const html=reportHtml(data,from,until,sections);if(Platform.OS==='web'){await Print.printAsync({html});}else{const {uri}=await Print.printToFileAsync({html});if(!await Sharing.isAvailableAsync())throw new Error('File sharing is not available.');await Sharing.shareAsync(uri,{mimeType:'application/pdf',dialogTitle:filename});}return;}
 const XLSX=await import('xlsx');const workbook=XLSX.utils.book_new();reportTables(data,from,until,sections).forEach(t=>{const rows=t.rows.map(row=>row.map(value=>typeof value==='string'&&/^[\s]*[=+@-]/.test(value)?`'${value}`:value));XLSX.utils.book_append_sheet(workbook,XLSX.utils.aoa_to_sheet(rows),t.name);});if(Platform.OS==='web'){XLSX.writeFile(workbook,`${filename}.xlsx`);}else{const bytes=XLSX.write(workbook,{bookType:'xlsx',type:'base64'});const uri=`${FileSystem.cacheDirectory}${filename}.xlsx`;await FileSystem.writeAsStringAsync(uri,bytes,{encoding:FileSystem.EncodingType.Base64});if(!await Sharing.isAvailableAsync())throw new Error('File sharing is not available.');await Sharing.shareAsync(uri,{mimeType:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});}}
