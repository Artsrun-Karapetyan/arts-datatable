import type { Row } from '@tanstack/react-table';
import type { ArtsRowAction } from '../../../types/ArtsDataTableTypes';
type ArtsDataTableRowActionsProps<TData> = {
    row: Row<TData>;
    actions: ArtsRowAction<TData>[];
};
export declare const ArtsDataTableRowActions: <TData>({ row, actions }: ArtsDataTableRowActionsProps<TData>) => import("react/jsx-runtime").JSX.Element | null;
export {};
