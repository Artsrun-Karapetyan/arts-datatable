import type { RowData, Table } from '@tanstack/react-table';
import type { ArtsColumnDef } from '../types/ArtsDataTableTypes';

const PDF_WIDTH_PX = 1400;
const PDF_PAGE_RATIO = 210 / 297;
const PDF_PAGE_HEIGHT_PX = Math.floor(PDF_WIDTH_PX * PDF_PAGE_RATIO);
const PDF_PADDING_PX = 24;
const PDF_PAGE_MARGIN_MM = 8;
const EMPTY_VALUE_TEXT = 'Տվյալ չկա';

const escapeHtml = (value: unknown) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const getColumnHeader = <TData extends RowData>(column: ArtsColumnDef<TData>, fallbackId: string) => {
  if (typeof column.header === 'string') {
    return column.header;
  }

  return fallbackId;
};

const getColumnValue = <TData extends RowData>(column: ArtsColumnDef<TData>, row: TData, fallbackId: string) => {
  if (column.exportValue) {
    return column.exportValue(row);
  }

  const rowRecord = row as Record<string, unknown>;
  const accessorKey = column.key ?? (column as { accessorKey?: string }).accessorKey ?? fallbackId;
  return rowRecord[accessorKey];
};

const createWrapper = () => {
  const wrapper = document.createElement('div');

  wrapper.style.position = 'fixed';
  wrapper.style.left = '-10000px';
  wrapper.style.top = '0';
  wrapper.style.width = `${PDF_WIDTH_PX}px`;
  wrapper.style.padding = `${PDF_PADDING_PX}px`;
  wrapper.style.background = '#ffffff';
  wrapper.style.color = '#111827';
  wrapper.style.fontFamily = 'Arial, sans-serif';
  wrapper.style.boxSizing = 'border-box';

  return wrapper;
};

const buildHeaderHtml = <TData extends RowData>(columns: { id: string; columnDef: ArtsColumnDef<TData> }[]) =>
  columns
    .map(
      ({ id, columnDef }) =>
        `<th style="padding:12px 14px;border-bottom:1px solid #d9dde5;background:#f7f8fa;text-align:left;font-size:13px;font-weight:700;word-break:break-word;">${escapeHtml(
          getColumnHeader(columnDef, id)
        )}</th>`
    )
    .join('');

const buildRowsHtml = <TData extends RowData>(
  rows: TData[],
  columns: { id: string; columnDef: ArtsColumnDef<TData> }[]
) =>
  rows
    .map(row => {
      const cells = columns
        .map(({ id, columnDef }) => {
          const value = getColumnValue(columnDef, row, id);
          return `<td style="padding:12px 14px;border-bottom:1px solid #eceff3;vertical-align:top;font-size:12px;line-height:1.45;word-break:break-word;">${escapeHtml(
            value == null || value === '' ? EMPTY_VALUE_TEXT : value
          )}</td>`;
        })
        .join('');

      return `<tr>${cells}</tr>`;
    })
    .join('');

const buildPageHtml = <TData extends RowData>(
  title: string | undefined,
  headerHtml: string,
  rows: TData[],
  columns: { id: string; columnDef: ArtsColumnDef<TData> }[]
) => {
  const heading = title
    ? `<div data-pdf-title="true" style="font-size:20px;font-weight:700;margin-bottom:16px;">${escapeHtml(title)}</div>`
    : '';

  return `
    ${heading}
    <table style="width:100%;border-collapse:collapse;table-layout:fixed;">
      <thead>
        <tr>${headerHtml}</tr>
      </thead>
      <tbody>
        ${buildRowsHtml(rows, columns)}
      </tbody>
    </table>
  `;
};

const getRowChunks = <TData extends RowData>(
  table: Table<TData>,
  title: string | undefined,
  columns: { id: string; columnDef: ArtsColumnDef<TData> }[]
) => {
  const rows = table.getRowModel().rows.map(row => row.original);
  const headerHtml = buildHeaderHtml(columns);
  const measureWrapper = createWrapper();

  measureWrapper.innerHTML = buildPageHtml(title, headerHtml, rows, columns);
  document.body.appendChild(measureWrapper);

  try {
    const titleHeight = (measureWrapper.querySelector('[data-pdf-title="true"]') as HTMLElement | null)?.offsetHeight ?? 0;
    const headHeight = (measureWrapper.querySelector('thead') as HTMLElement | null)?.offsetHeight ?? 0;
    const rowHeights = Array.from(measureWrapper.querySelectorAll('tbody tr')).map(row => (row as HTMLElement).offsetHeight);
    const availableRowsHeight = PDF_PAGE_HEIGHT_PX - PDF_PADDING_PX * 2 - titleHeight - 16 - headHeight - 8;
    const chunks: TData[][] = [];
    let currentChunk: TData[] = [];
    let currentHeight = 0;

    rows.forEach((row, index) => {
      const rowHeight = rowHeights[index] ?? 0;
      const nextHeight = currentHeight + rowHeight;

      if (currentChunk.length > 0 && nextHeight > availableRowsHeight) {
        chunks.push(currentChunk);
        currentChunk = [row];
        currentHeight = rowHeight;
        return;
      }

      currentChunk.push(row);
      currentHeight = nextHeight;
    });

    if (currentChunk.length > 0) {
      chunks.push(currentChunk);
    }

    return { chunks, headerHtml };
  } finally {
    document.body.removeChild(measureWrapper);
  }
};

export const exportTableToPdf = async <TData extends RowData>(table: Table<TData>, fileName: string, title?: string) => {
  const [{ default: html2canvas }, { default: jsPDF }] = await Promise.all([import('html2canvas'), import('jspdf')]);
  const exportableColumns = table
    .getVisibleLeafColumns()
    .filter(column => column.id !== '__actions__')
    .map(column => ({
      id: column.id,
      columnDef: column.columnDef as ArtsColumnDef<TData>
    }));

  const { chunks, headerHtml } = getRowChunks(table, title, exportableColumns);
  const pdf = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4'
  });

  for (let index = 0; index < chunks.length; index += 1) {
    const pageWrapper = createWrapper();

    pageWrapper.innerHTML = buildPageHtml(title, headerHtml, chunks[index], exportableColumns);
    document.body.appendChild(pageWrapper);

    try {
      const canvas = await html2canvas(pageWrapper, {
        scale: 2,
        backgroundColor: '#ffffff'
      });

      const pageWidth = pdf.internal.pageSize.getWidth();
      const availableWidth = pageWidth - PDF_PAGE_MARGIN_MM * 2;
      const imageHeight = (canvas.height * availableWidth) / canvas.width;

      if (index > 0) {
        pdf.addPage();
      }

      pdf.addImage(canvas.toDataURL('image/png'), 'PNG', PDF_PAGE_MARGIN_MM, PDF_PAGE_MARGIN_MM, availableWidth, imageHeight);
    } finally {
      document.body.removeChild(pageWrapper);
    }
  }

  pdf.save(fileName.endsWith('.pdf') ? fileName : `${fileName}.pdf`);
};
