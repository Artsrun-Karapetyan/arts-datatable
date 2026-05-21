import type { RowData, Table } from '@tanstack/react-table';
import type { ArtsColumnDef } from '../types/ArtsDataTableTypes';

const escapeCsvValue = (value: unknown) => {
  const stringValue = value == null ? '' : String(value);
  const escapedValue = stringValue.replace(/"/g, '""');
  return /[",\n]/.test(escapedValue) ? `"${escapedValue}"` : escapedValue;
};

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

export const exportTableToCsv = <TData extends RowData>(table: Table<TData>, fileName: string) => {
  const exportableColumns = table
    .getVisibleLeafColumns()
    .filter(column => column.id !== '__actions__')
    .map(column => ({
      id: column.id,
      columnDef: column.columnDef as ArtsColumnDef<TData>
    }));

  const headers = exportableColumns.map(({ id, columnDef }) => escapeCsvValue(getColumnHeader(columnDef, id)));
  const rows = table.getRowModel().rows.map(row =>
    exportableColumns.map(({ id, columnDef }) => escapeCsvValue(getColumnValue(columnDef, row.original, id))).join(',')
  );
  const csv = [headers.join(','), ...rows].join('\n');
  const blob = new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');

  link.href = url;
  link.download = fileName.endsWith('.csv') ? fileName : `${fileName}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
