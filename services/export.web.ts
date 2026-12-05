import * as Print from 'expo-print';
import { FinanceData } from '@/services/models';
import { ReportFormat } from '@/services/exportTypes';
import { csvData, reportHtml, reportTables, ReportSection } from '@/services/reports';

// Metro selects this module for web/SSR; no native filesystem/sharing imports are included.
function download(name: string, contents: BlobPart, mime: string) {
  if (typeof document === 'undefined') throw new Error('Downloads are available in the browser.');
  const url = URL.createObjectURL(new Blob([contents], { type: mime }));
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export async function exportReport(data: FinanceData, from: string, until: string, sections: ReportSection[], format: ReportFormat) {
  const filename = `VIORA-${from}-${until}`;
  if (format === 'csv') {
    download(`${filename}.csv`, csvData(data, from, until, sections), 'text/csv;charset=utf-8');
    return;
  }
  if (format === 'pdf') {
    await Print.printAsync({ html: reportHtml(data, from, until, sections) });
    return;
  }
  const XLSX = await import('xlsx');
  const workbook = XLSX.utils.book_new();
  reportTables(data, from, until, sections).forEach(table => {
    const rows = table.rows.map(row => row.map(value => typeof value === 'string' && /^[\s]*[=+@-]/.test(value) ? `'${value}` : value));
    XLSX.utils.book_append_sheet(workbook, XLSX.utils.aoa_to_sheet(rows), table.name);
  });
  const bytes = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' }) as ArrayBuffer;
  download(`${filename}.xlsx`, bytes, 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
}
