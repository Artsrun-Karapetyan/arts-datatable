import type { RowData, Table } from '@tanstack/react-table';
export declare const exportTableToPdf: <TData extends RowData>(table: Table<TData>, fileName: string, title?: string) => Promise<void>;
