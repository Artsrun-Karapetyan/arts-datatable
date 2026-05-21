import type { RowData, Table } from '@tanstack/react-table';
export declare const exportTableToCsv: <TData extends RowData>(table: Table<TData>, fileName: string) => void;
