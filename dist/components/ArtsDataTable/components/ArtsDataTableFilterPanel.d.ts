import 'dayjs/locale/hy-am';
import type { ArtsApiFilter, ArtsTableQuery } from '../../../types/ArtsDataTableTypes';
type ArtsDataTableFilterPanelProps = {
    filters: ArtsApiFilter[];
    query: ArtsTableQuery;
    filterDebounceMs: number;
    filterMode?: 'immediate' | 'submit';
    onQueryChange: (query: ArtsTableQuery) => void;
};
export declare const ArtsDataTableFilterPanel: ({ filters, query, filterDebounceMs, filterMode, onQueryChange }: ArtsDataTableFilterPanelProps) => import("react/jsx-runtime").JSX.Element | null;
export {};
