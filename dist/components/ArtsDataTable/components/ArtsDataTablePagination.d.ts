import type { ArtsTableQuery } from '../../../types/ArtsDataTableTypes';
type ArtsDataTablePaginationProps = {
    query: ArtsTableQuery;
    rowCount: number;
    onQueryChange: (query: ArtsTableQuery) => void;
};
export declare const ArtsDataTablePagination: ({ query, rowCount, onQueryChange }: ArtsDataTablePaginationProps) => import("react/jsx-runtime").JSX.Element;
export {};
