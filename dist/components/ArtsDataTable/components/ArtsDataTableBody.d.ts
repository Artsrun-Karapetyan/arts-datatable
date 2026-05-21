import { type Theme } from '@mui/material';
import type { SystemStyleObject } from '@mui/system';
import { type Column, type Row, type Table } from '@tanstack/react-table';
import { type ReactNode } from 'react';
import type { ArtsRowAction } from '../../../types/ArtsDataTableTypes';
type ArtsDataTableBodyProps<TData> = {
    table: Table<TData>;
    rows?: Row<TData>[];
    totalRowCount?: number;
    topSpacerHeight?: number;
    bottomSpacerHeight?: number;
    columnCount: number;
    loading: boolean;
    error: unknown;
    emptyText: string;
    errorText: string;
    rowActions?: (row: Row<TData>) => ArtsRowAction<TData>[];
    enableRowSelection: boolean;
    renderExpandedContent?: (row: Row<TData>) => ReactNode;
    expandedRowIds: string[];
    onToggleExpandedRow: (rowId: string) => void;
    getColumnPinStyles: (columnId: string, options?: {
        isHeader?: boolean;
        isSelection?: boolean;
    }) => SystemStyleObject<Theme>;
    getColumnSizeStyles: (column: Column<TData, unknown>) => SystemStyleObject<Theme>;
};
export declare const ArtsDataTableBody: <TData>({ table, rows, totalRowCount, topSpacerHeight, bottomSpacerHeight, columnCount, loading, error, emptyText, errorText, rowActions, enableRowSelection, renderExpandedContent, expandedRowIds, onToggleExpandedRow, getColumnPinStyles, getColumnSizeStyles }: ArtsDataTableBodyProps<TData>) => import("react/jsx-runtime").JSX.Element;
export {};
