import type { ColumnDef, Row } from '@tanstack/react-table';
import type { ReactNode } from 'react';
export type ArtsApiFilterOption = {
    value: string | number;
    label: string;
};
export type ArtsApiFilter = {
    type: 'text' | 'date' | 'select' | 'multi_select' | 'date_range';
    slug: string;
    label: string;
    options?: ArtsApiFilterOption[];
};
export type ArtsTableFilterValue = string | number | boolean | null | undefined | string[] | {
    from?: string;
    to?: string;
};
export type ArtsApiResponse<TData, TAccess = unknown> = {
    _payload: TData[];
    _meta?: {
        total?: number;
        [key: string]: unknown;
    };
    _access?: TAccess;
    _filters?: ArtsApiFilter[];
    code?: number;
    message?: string;
};
export type ArtsTableSort = {
    field: string;
    direction: 'asc' | 'desc';
};
export type ArtsTableQuery = {
    page: number;
    limit: number;
    sort?: ArtsTableSort;
    filters: Record<string, ArtsTableFilterValue>;
};
export type ArtsRowAction<TData> = {
    label: string;
    icon?: ReactNode;
    color?: 'inherit' | 'primary' | 'secondary' | 'success' | 'error' | 'info' | 'warning';
    hidden?: boolean;
    disabled?: boolean;
    onClick: (row: Row<TData>) => void;
};
export type ArtsToolbarAction<TAccess> = {
    label: string;
    icon?: ReactNode;
    color?: 'inherit' | 'primary' | 'secondary' | 'success' | 'error' | 'info' | 'warning';
    variant?: 'text' | 'outlined' | 'contained';
    hidden?: boolean;
    disabled?: boolean;
    onClick: (access: TAccess | undefined) => void;
};
export type ArtsColumnDef<TData> = ColumnDef<TData, unknown> & {
    key?: string;
    display?: boolean | 'exclude';
    fixed?: boolean | 'left' | 'right';
    sort?: boolean;
    sortable?: boolean;
    sortField?: string;
    exportValue?: (row: TData) => string | number | boolean | null | undefined;
};
export type ArtsDataTableProps<TData, TAccess = unknown> = {
    columns: ArtsColumnDef<TData>[];
    response?: ArtsApiResponse<TData, TAccess>;
    request?: (query: ArtsTableQuery) => Promise<ArtsApiResponse<TData, TAccess>>;
    rows?: TData[];
    rowCount?: number;
    filters?: ArtsApiFilter[];
    access?: TAccess;
    query?: ArtsTableQuery;
    defaultQuery?: Partial<ArtsTableQuery>;
    onQueryChange?: (query: ArtsTableQuery) => void;
    getRowId?: (row: TData, index: number) => string;
    loading?: boolean;
    error?: unknown;
    title?: string;
    emptyText?: string;
    noDataText?: string;
    errorText?: string;
    searchPlaceholder?: string;
    filterDebounceMs?: number;
    filterMode?: 'immediate' | 'submit';
    enableCsvExport?: boolean;
    csvFileName?: string;
    enablePdfExport?: boolean;
    pdfFileName?: string;
    enableUrlSync?: boolean;
    urlSyncKey?: string;
    enableRowSelection?: boolean;
    enableColumnVisibility?: boolean;
    enableColumnResize?: boolean;
    enableColumnReorder?: boolean;
    enableDensity?: boolean;
    enableFilters?: boolean;
    enableGlobalSearch?: boolean;
    enableVirtualization?: boolean;
    virtualRowHeight?: number;
    stickyHeader?: boolean;
    renderExpandedContent?: (row: Row<TData>) => ReactNode;
    rowActions?: (row: Row<TData>) => ArtsRowAction<TData>[];
    toolbarActions?: (access: TAccess | undefined) => ArtsToolbarAction<TAccess>[];
    textTruncateLimit?: number;
};
