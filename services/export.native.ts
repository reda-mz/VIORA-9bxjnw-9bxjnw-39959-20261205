import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import * as Print from 'expo-print';
import { FinanceData } from '@/services/models';
import { csvData, reportHtml, reportTables, ReportSection } from '@/services/reports';
import { saveTextFile } from '@/services/files';
import { ReportFormat } from '@/services/exportTypes';

// Native exports create files and use the OS sharing sheet. No DOM or browser downloads.
export async function exportReport(data: FinanceData, from: string, until: string, sections: ReportSection[], format: ReportFormat) {
  const filename = `VIORA-${from}-${until}`;
  if (format === 'csv') {
    await saveTextFile(`${filename}.csv`, csvData(data, from, until, sections), 'text/csv;charset=utf-8');
    return;
  }
  if (!await Sharing.isAvailableAsync()) throw new Error('File sharing is not available on this device.');
  if (format === 'pdf') {
    const { uri } = await Print.printToFileAsync({ html: reportHtml(data, from, until, sections) });
    await Sharing.shareAsync(uri, { mimeType: 'application/pdf', dialogTitle: filename });
    return;
  }
  // SheetJS supports in-memory workbooks on React Native; do not use its Node file API.
  const XLSX = await import('xlsx');
  const workbook = XLSX.utils.book_new();
  reportTables(data, from, until, sections).forEach(table => {
    const rows = table.rows.map(row => row.map(value => typeof value === 'string' && /^[\s]*[=+@-]/.test(value) ? `'${value}` : value));
    XLSX.utils.book_append_sheet(workbook, XLSX.utils.aoa_to_sheet(rows), table.name);
  });
  if (!FileSystem.cacheDirectory) throw new Error('App file storage is unavailable.');
  const uri = `${FileSystem.cacheDirectory}${filename}.xlsx`;
  const bytes = XLSX.write(workbook, { bookType: 'xlsx', type: 'base64' });
  await FileSystem.writeAsStringAsync(uri, bytes, { encoding: FileSystem.EncodingType.Base64 });
  await Sharing.shareAsync(uri, { mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
}
