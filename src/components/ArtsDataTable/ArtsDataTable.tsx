import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutlineOutlined';
import InboxIcon from '@mui/icons-material/Inbox';
import {
  Alert,
  alpha,
  Box,
  Card,
  Checkbox,
  Divider,
  Grid,
  LinearProgress,
  Paper,
  Skeleton,
  Stack,
  Table,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
  Typography,
  useMediaQuery,
  useTheme,
  type Theme
} from '@mui/material';
import type { SystemStyleObject } from '@mui/system';
import {
  flexRender,
  getCoreRowModel,
  type Column,
  type ColumnDef,
  type ColumnOrderState,
  type ColumnSort,
  type ColumnSizingState,
  type Row,
  type SortingState,
  type VisibilityState,
  useReactTable
} from '@tanstack/react-table';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { ArtsApiResponse, ArtsDataTableProps, ArtsTableQuery } from '../../types/ArtsDataTableTypes';
import { ArtsTruncatedText } from '../ArtsTruncatedText/ArtsTruncatedText';
import { ArtsDataTableBody } from './components/ArtsDataTableBody';
import { ArtsDataTableFilterPanel } from './components/ArtsDataTableFilterPanel';
import { ArtsDataTablePagination } from './components/ArtsDataTablePagination';
import { ArtsDataTableRowActions } from './components/ArtsDataTableRowActions';
import { ArtsDataTableToolbar } from './components/ArtsDataTableToolbar';

const DEFAULT_QUERY: ArtsTableQuery = {
  page: 1,
  limit: 50,
  filters: {}
};

const getUrlSyncParam = (urlSyncKey: string, suffix: string) => `${urlSyncKey}_${suffix}`;
const serializeFilterValue = (value: unknown) => (typeof value === 'object' ? JSON.stringify(value) : String(value));
const parseFilterValue = (value: string) => {
  if ((value.startsWith('[') && value.endsWith(']')) || (value.startsWith('{') && value.endsWith('}'))) {
    try {
      return JSON.parse(value);
    } catch {
      return value;
    }
  }

  return value;
};

const getUrlSyncedQuery = (urlSyncKey: string, defaultQuery?: Partial<ArtsTableQuery>): ArtsTableQuery => {
  if (typeof window === 'undefined') {
    return {
      page: defaultQuery?.page ?? DEFAULT_QUERY.page,
      limit: defaultQuery?.limit ?? DEFAULT_QUERY.limit,
      sort: defaultQuery?.sort,
      filters: defaultQuery?.filters ?? {}
    };
  }

  const searchParams = new URLSearchParams(window.location.search);
  const filters: ArtsTableQuery['filters'] = { ...(defaultQuery?.filters ?? {}) };
  const filterPrefix = getUrlSyncParam(urlSyncKey, 'filter_');

  searchParams.forEach((value, key) => {
    if (key.startsWith(filterPrefix)) {
      filters[key.slice(filterPrefix.length)] = parseFilterValue(value);
    }
  });

  const sortValue = searchParams.get(getUrlSyncParam(urlSyncKey, 'sort'));

  return {
    page: Number(searchParams.get(getUrlSyncParam(urlSyncKey, 'page')) ?? defaultQuery?.page ?? DEFAULT_QUERY.page),
    limit: Number(searchParams.get(getUrlSyncParam(urlSyncKey, 'limit')) ?? defaultQuery?.limit ?? DEFAULT_QUERY.limit),
    sort: sortValue
      ? {
          field: sortValue.startsWith('-') ? sortValue.slice(1) : sortValue,
          direction: sortValue.startsWith('-') ? 'desc' : 'asc'
        }
      : defaultQuery?.sort,
    filters
  };
};

const syncQueryToUrl = (urlSyncKey: string, query: ArtsTableQuery, viewMode: 'table' | 'grid') => {
  if (typeof window === 'undefined') {
    return;
  }

  const url = new URL(window.location.href);
  const filterPrefix = getUrlSyncParam(urlSyncKey, 'filter_');

  Array.from(url.searchParams.keys()).forEach(key => {
    if (key.startsWith(`${urlSyncKey}_`)) {
      url.searchParams.delete(key);
    }
  });

  url.searchParams.set(getUrlSyncParam(urlSyncKey, 'page'), String(query.page));
  url.searchParams.set(getUrlSyncParam(urlSyncKey, 'limit'), String(query.limit));
  url.searchParams.set(getUrlSyncParam(urlSyncKey, 'view'), viewMode);

  if (query.sort?.field) {
    url.searchParams.set(getUrlSyncParam(urlSyncKey, 'sort'), query.sort.direction === 'desc' ? `-${query.sort.field}` : query.sort.field);
  }

  Object.entries(query.filters).forEach(([key, value]) => {
    if (value !== null && value !== undefined && value !== '' && !(Array.isArray(value) && value.length === 0)) {
      url.searchParams.set(`${filterPrefix}${key}`, serializeFilterValue(value));
    }
  });

  window.history.replaceState({}, '', url.toString());
};

export const ArtsDataTable = <TData, TAccess = unknown>({
  columns,
  response,
  rows,
  rowCount,
  filters,
  access,
  query,
  defaultQuery,
  onQueryChange,
  request,
  getRowId,
  loading = false,
  error,
  title,
  emptyText = 'Տվյալներ չկան',
  noDataText = 'Տվյալ չկա',
  errorText = 'Տվյալները բեռնել չհաջողվեց',
  searchPlaceholder = 'Որոնել',
  filterDebounceMs = 400,
  filterMode = 'immediate',
  enableCsvExport = false,
  csvFileName = 'export',
  enablePdfExport = false,
  pdfFileName = 'export',
  enableUrlSync = false,
  urlSyncKey = 'table',
  enableRowSelection = false,
  enableColumnVisibility = true,
  enableColumnResize = true,
  enableColumnReorder = true,
  enableDensity = true,
  enableFilters = true,
  enableGlobalSearch = false,
  enableVirtualization = false,
  virtualRowHeight = 56,
  stickyHeader = true,
  renderExpandedContent,
  rowActions,
  toolbarActions,
  textTruncateLimit = 100
}: ArtsDataTableProps<TData, TAccess>) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const tableContainerRef = useRef<HTMLDivElement | null>(null);
  const savedViewFromUrl =
    typeof window !== 'undefined' && enableUrlSync ? new URLSearchParams(window.location.search).get(getUrlSyncParam(urlSyncKey, 'view')) : null;

  const [density, setDensity] = useState<'small' | 'medium'>('small');
  const [viewMode, setViewMode] = useState<'table' | 'grid'>(() => {
    if (savedViewFromUrl === 'table' || savedViewFromUrl === 'grid') {
      return savedViewFromUrl;
    }

    return isMobile ? 'grid' : 'table';
  });
  const [isManuallyToggled, setIsManuallyToggled] = useState(savedViewFromUrl === 'table' || savedViewFromUrl === 'grid');
  const [expandedRowIds, setExpandedRowIds] = useState<string[]>([]);
  const [scrollTop, setScrollTop] = useState(0);
  const [viewportHeight, setViewportHeight] = useState(0);
  const [internalQuery, setInternalQuery] = useState<ArtsTableQuery>(() =>
    enableUrlSync
      ? getUrlSyncedQuery(urlSyncKey, defaultQuery)
      : {
          page: defaultQuery?.page ?? DEFAULT_QUERY.page,
          limit: defaultQuery?.limit ?? DEFAULT_QUERY.limit,
          sort: defaultQuery?.sort,
          filters: defaultQuery?.filters ?? {}
        }
  );
  const [requestState, setRequestState] = useState<{
    response?: ArtsApiResponse<TData, TAccess>;
    loading: boolean;
    error?: unknown;
  }>({
    response: undefined,
    loading: Boolean(request),
    error: undefined
  });

  useEffect(() => {
    if (!isManuallyToggled) {
      setViewMode(isMobile ? 'grid' : 'table');
    }
  }, [isMobile, isManuallyToggled]);

  const activeQuery = query ?? internalQuery;
  const activeResponse = response ?? requestState.response;
  const activeLoading = loading || requestState.loading;
  const activeError = error ?? requestState.error;
  const tableRows = activeResponse?._payload ?? rows ?? [];
  const isInitialLoading = activeLoading && tableRows.length === 0;
  const isRefreshing = activeLoading && tableRows.length > 0;
  const totalRows = activeResponse?._meta?.total ?? rowCount ?? tableRows.length;
  const tableFilters = activeResponse?._filters ?? filters ?? [];
  const tableAccess = activeResponse?._access ?? access;
  const colors = (tableAccess as any)?.colors as { color: string; description: string }[] | undefined;
  const hasFilters = enableFilters && tableFilters.length > 0;
  const showActions = !(request && !activeResponse && !access);

  const handleViewModeChange = (nextMode: 'table' | 'grid') => {
    setIsManuallyToggled(true);
    setViewMode(nextMode);
  };

  const updateQuery = (nextQuery: ArtsTableQuery) => {
    if (!query) {
      setInternalQuery(nextQuery);
    }

    onQueryChange?.(nextQuery);
  };

  const toggleExpandedRow = (rowId: string) => {
    setExpandedRowIds(current => (current.includes(rowId) ? current.filter(id => id !== rowId) : [...current, rowId]));
  };

  const sortingState = useMemo<SortingState>(
    () => (activeQuery.sort ? [{ id: activeQuery.sort.field, desc: activeQuery.sort.direction === 'desc' }] : []),
    [activeQuery.sort]
  );

  const tableColumns = useMemo<ColumnDef<TData, unknown>[]>(() => {
    const normalizedColumns = columns.map(column => {
      const accessorKey = (column as { key?: string; accessorKey?: string }).key ?? (column as { accessorKey?: string }).accessorKey;
      const normalizedColumn = {
        ...column,
        id: column.sortField ?? column.id ?? accessorKey,
        size: column.size ?? 180,
        minSize: column.minSize ?? 120,
        maxSize: column.maxSize ?? 520,
        enableSorting: column.sort === true || column.sortable === true,
        enableResizing: column.enableResizing ?? true,
        cell: (info: { getValue: () => unknown }) => {
          const rendered =
            typeof column.cell === 'function' ? column.cell(info as never) : column.cell !== undefined ? column.cell : info.getValue();

          if (rendered === null || rendered === undefined || rendered === '') {
            return (
              <Typography component="span" variant="body2" sx={{ color: 'text.disabled' }}>
                {noDataText}
              </Typography>
            );
          }

          return typeof rendered === 'string' ? <ArtsTruncatedText text={rendered} limit={textTruncateLimit} /> : rendered;
        }
      } as ColumnDef<TData, unknown>;

      if (accessorKey) {
        return {
          ...normalizedColumn,
          accessorKey
        } as ColumnDef<TData, unknown>;
      }

      return normalizedColumn;
    });

    if (!rowActions) {
      return normalizedColumns;
    }

    return [
      ...normalizedColumns,
      {
        id: '__actions__',
        header: '',
        size: 72,
        minSize: 72,
        maxSize: 72,
        enableSorting: false,
        enableHiding: false,
        enableResizing: false
      }
    ];
  }, [columns, noDataText, rowActions, textTruncateLimit]);

  const initialColumnVisibility = useMemo(() => {
    const visibility: VisibilityState = {};

    tableColumns.forEach(column => {
      const columnId = column.id;
      if (columnId) {
        visibility[String(columnId)] = (column as { display?: boolean | 'exclude' }).display !== false && (column as { display?: boolean | 'exclude' }).display !== 'exclude';
      }
    });

    return visibility;
  }, [tableColumns]);

  const initialColumnOrder = useMemo<ColumnOrderState>(() => tableColumns.map(column => String(column.id)).filter(Boolean), [tableColumns]);

  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>(initialColumnVisibility);
  const [columnOrder, setColumnOrder] = useState<ColumnOrderState>(initialColumnOrder);
  const [columnSizing, setColumnSizing] = useState<ColumnSizingState>({});

  useEffect(() => {
    setColumnVisibility(current => ({ ...initialColumnVisibility, ...current }));
  }, [initialColumnVisibility]);

  useEffect(() => {
    setColumnOrder(current => {
      const kept = current.filter(columnId => initialColumnOrder.includes(columnId));
      const appended = initialColumnOrder.filter(columnId => !kept.includes(columnId));
      return [...kept, ...appended];
    });
  }, [initialColumnOrder]);

  useEffect(() => {
    if (!request || response) {
      return;
    }

    let isActive = true;

    setRequestState(current => ({
      ...current,
      loading: true,
      error: undefined
    }));

    request(activeQuery)
      .then(nextResponse => {
        if (!isActive) {
          return;
        }

        setRequestState({
          response: nextResponse,
          loading: false,
          error: undefined
        });
      })
      .catch(nextError => {
        if (!isActive) {
          return;
        }

        setRequestState({
          response: undefined,
          loading: false,
          error: nextError
        });
      });

    return () => {
      isActive = false;
    };
  }, [activeQuery, request, response]);

  useEffect(() => {
    if (!enableUrlSync || query) {
      return;
    }

    syncQueryToUrl(urlSyncKey, activeQuery, viewMode);
  }, [activeQuery, enableUrlSync, query, urlSyncKey, viewMode]);

  useEffect(() => {
    if (!enableUrlSync || query || typeof window === 'undefined') {
      return;
    }

    const handlePopState = () => {
      setInternalQuery(getUrlSyncedQuery(urlSyncKey, defaultQuery));
      const savedView = new URLSearchParams(window.location.search).get(getUrlSyncParam(urlSyncKey, 'view'));
      if (savedView === 'table' || savedView === 'grid') {
        setViewMode(savedView);
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [defaultQuery, enableUrlSync, query, urlSyncKey]);

  useEffect(() => {
    const element = tableContainerRef.current;
    if (!element) {
      return;
    }

    const syncHeight = () => {
      setViewportHeight(element.clientHeight);
    };

    syncHeight();

    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(syncHeight) : null;
    observer?.observe(element);

    return () => observer?.disconnect();
  }, [viewMode, stickyHeader]);

  const table = useReactTable({
    data: tableRows,
    columns: tableColumns,
    state: {
      sorting: sortingState,
      pagination: {
        pageIndex: Math.max(activeQuery.page - 1, 0),
        pageSize: activeQuery.limit
      },
      columnVisibility,
      columnOrder,
      columnSizing
    },
    pageCount: Math.max(Math.ceil(totalRows / activeQuery.limit), 1),
    defaultColumn: {
      size: 180,
      minSize: 120,
      maxSize: 520
    },
    manualPagination: true,
    manualSorting: true,
    manualFiltering: true,
    enableRowSelection,
    enableColumnResizing: enableColumnResize,
    columnResizeMode: 'onChange',
    getCoreRowModel: getCoreRowModel(),
    getRowId: (row, index) => {
      if (getRowId) {
        return getRowId(row, index);
      }

      if (typeof row === 'object' && row !== null && 'id' in row) {
        return String((row as { id: unknown }).id);
      }

      return String(index);
    },
    onSortingChange: updater => {
      const nextSorting = typeof updater === 'function' ? updater(sortingState) : updater;
      const nextSort = nextSorting[0] as ColumnSort | undefined;

      updateQuery({
        ...activeQuery,
        page: 1,
        sort: nextSort ? { field: nextSort.id, direction: nextSort.desc ? 'desc' : 'asc' } : undefined
      });
    },
    onColumnVisibilityChange: setColumnVisibility,
    onColumnOrderChange: setColumnOrder,
    onColumnSizingChange: setColumnSizing
  });

  const rowModelRows = table.getRowModel().rows;
  const canVirtualize = enableVirtualization && viewMode === 'table' && expandedRowIds.length === 0 && viewportHeight > 0;
  const overscan = 6;
  const virtualStartIndex = canVirtualize ? Math.max(Math.floor(scrollTop / virtualRowHeight) - overscan, 0) : 0;
  const virtualEndIndex = canVirtualize
    ? Math.min(rowModelRows.length, Math.ceil((scrollTop + viewportHeight) / virtualRowHeight) + overscan)
    : rowModelRows.length;
  const visibleTableRows = canVirtualize ? rowModelRows.slice(virtualStartIndex, virtualEndIndex) : rowModelRows;
  const topSpacerHeight = canVirtualize ? virtualStartIndex * virtualRowHeight : 0;
  const bottomSpacerHeight = canVirtualize ? Math.max((rowModelRows.length - virtualEndIndex) * virtualRowHeight, 0) : 0;
  const columnCount = table.getVisibleLeafColumns().length + (enableRowSelection ? 1 : 0);

  const pinnedColumns = useMemo(() => {
    const visibleColumns = table.getVisibleLeafColumns();
    const leftOffsets: Record<string, number> = {};
    const rightOffsets: Record<string, number> = {};
    let left = enableRowSelection ? 52 : 0;
    let right = 0;

    visibleColumns.forEach(column => {
      const columnDef = column.columnDef as { fixed?: boolean | 'left' | 'right' };
      if (columnDef.fixed === true || columnDef.fixed === 'left') {
        leftOffsets[column.id] = left;
        left += column.getSize();
      }
    });

    [...visibleColumns].reverse().forEach(column => {
      const columnDef = column.columnDef as { fixed?: boolean | 'left' | 'right' };
      if (column.id === '__actions__' || columnDef.fixed === 'right') {
        rightOffsets[column.id] = right;
        right += column.getSize();
      }
    });

    return { leftOffsets, rightOffsets };
  }, [enableRowSelection, table, columnSizing, columnVisibility, columnOrder]);

  const getColumnPinStyles = (columnId: string, options?: { isHeader?: boolean; isSelection?: boolean }): SystemStyleObject<Theme> => {
    const backgroundColor = options?.isHeader ? '#f8f9fa' : 'background.paper';

    if (options?.isSelection) {
      return {
        position: 'sticky',
        left: 0,
        zIndex: options.isHeader ? 5 : 3,
        bgcolor: backgroundColor
      };
    }

    if (columnId in pinnedColumns.leftOffsets) {
      return {
        position: 'sticky',
        left: pinnedColumns.leftOffsets[columnId],
        zIndex: options?.isHeader ? 5 : 2,
        bgcolor: backgroundColor,
        boxShadow: '1px 0 0 #e5e7eb'
      };
    }

    if (columnId in pinnedColumns.rightOffsets) {
      return {
        position: 'sticky',
        right: pinnedColumns.rightOffsets[columnId],
        zIndex: options?.isHeader ? 5 : 2,
        bgcolor: backgroundColor,
        boxShadow: '-1px 0 0 #e5e7eb'
      };
    }

    return {};
  };

  const getColumnSizeStyles = (column: Column<TData, unknown>): SystemStyleObject<Theme> => ({
    width: column.getSize(),
    minWidth: column.getSize(),
    maxWidth: column.getSize()
  });

  const reorderableColumnIds = useMemo(
    () => table.getAllLeafColumns().filter(column => column.id !== '__actions__').map(column => column.id),
    [table, columnOrder, columnVisibility]
  );

  const moveColumn = (columnId: string, direction: 'left' | 'right') => {
    setColumnOrder(current => {
      const orderedIds = current.filter(id => reorderableColumnIds.includes(id));
      const currentIndex = orderedIds.indexOf(columnId);
      if (currentIndex === -1) {
        return current;
      }

      const targetIndex = direction === 'left' ? currentIndex - 1 : currentIndex + 1;
      if (targetIndex < 0 || targetIndex >= orderedIds.length) {
        return current;
      }

      const targetId = orderedIds[targetIndex];
      const next = [...current];
      const sourceIndexInAll = next.indexOf(columnId);
      const targetIndexInAll = next.indexOf(targetId);

      [next[sourceIndexInAll], next[targetIndexInAll]] = [next[targetIndexInAll], next[sourceIndexInAll]];
      return next;
    });
  };

  return (
    <Paper
      elevation={0}
      sx={{
        border: themeValue => `1px solid ${alpha(themeValue.palette.common.black, 0.06)}`,
        overflow: 'hidden',
        borderRadius: 2,
        boxShadow: '0 1px 2px rgba(16, 24, 40, 0.04)'
      }}
    >
      <ArtsDataTableToolbar
        table={table}
        title={title}
        access={tableAccess}
        query={activeQuery}
        viewMode={viewMode}
        onViewModeChange={handleViewModeChange}
        onQueryChange={updateQuery}
        onMoveColumn={moveColumn}
        actions={showActions ? (toolbarActions?.(tableAccess) ?? []) : []}
        enableCsvExport={enableCsvExport}
        csvFileName={csvFileName}
        enablePdfExport={enablePdfExport}
        pdfFileName={pdfFileName}
        enableColumnVisibility={enableColumnVisibility}
        enableColumnResize={enableColumnResize}
        enableColumnReorder={enableColumnReorder}
        enableDensity={enableDensity}
        enableGlobalSearch={enableGlobalSearch}
        searchPlaceholder={searchPlaceholder}
      />

      {hasFilters || (colors && colors.length > 0) ? (
        <Box
          sx={{
            mx: 2,
            mb: 2,
            px: 2,
            py: 1.75,
            borderRadius: 2,
            bgcolor: alpha(theme.palette.grey[50], 0.45),
            border: '1px solid',
            borderColor: alpha(theme.palette.common.black, 0.07),
            boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.65)'
          }}
        >
          {enableFilters ? (
            <ArtsDataTableFilterPanel
              filters={tableFilters}
              query={activeQuery}
              filterDebounceMs={filterDebounceMs}
              filterMode={filterMode}
              onQueryChange={updateQuery}
            />
          ) : null}

          {colors && colors.length > 0 ? (
            <Box sx={{ mt: hasFilters ? 2 : 0 }}>
              <Typography variant="caption" sx={{ display: 'block', mb: 1, px: 0.25, color: 'text.secondary', fontWeight: 700, letterSpacing: 0.3 }}>
                Կարգավիճակների գույներ
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {colors.map((item, index) => (
                  <Box
                    key={index}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1.125,
                      px: 1.625,
                      py: 0.875,
                      borderRadius: 999,
                      bgcolor: 'background.paper',
                      border: '1px solid',
                      borderColor: alpha(theme.palette.common.black, 0.08),
                      boxShadow: '0 1px 2px rgba(16, 24, 40, 0.04)'
                    }}
                  >
                    <Box
                      sx={{
                        width: 14,
                        height: 14,
                        borderRadius: '50%',
                        bgcolor: item.color,
                        flexShrink: 0,
                        boxShadow: 'inset 0 0 0 1px rgba(0,0,0,0.06)'
                      }}
                    />
                    <Typography variant="body2" sx={{ fontSize: 13.5, fontWeight: 500, color: 'text.primary', lineHeight: 1.2 }}>
                      {item.description}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Box>
          ) : null}
        </Box>
      ) : null}

      {viewMode === 'table' ? (
        <TableContainer
          ref={tableContainerRef}
          onScroll={event => setScrollTop((event.currentTarget as HTMLDivElement).scrollTop)}
          sx={{ maxHeight: stickyHeader ? 640 : undefined, position: 'relative' }}
        >
          {isRefreshing ? (
            <LinearProgress
              sx={{
                position: 'sticky',
                top: 0,
                zIndex: 6
              }}
            />
          ) : null}

          <Table stickyHeader={stickyHeader} size={density}>
            <TableHead>
              {table.getHeaderGroups().map(headerGroup => (
                <TableRow key={headerGroup.id}>
                  {enableRowSelection ? (
                    <TableCell
                      padding="checkbox"
                      sx={[
                        getColumnPinStyles('__selection__', { isHeader: true, isSelection: true }),
                        {
                          bgcolor: '#f8f9fa',
                          borderBottom: '1px solid',
                          borderBottomColor: '#e5e7eb',
                          top: 0,
                          py: 1.5,
                          px: 0.5
                        }
                      ]}
                    >
                      <TableSortLabel disabled />
                    </TableCell>
                  ) : null}

                  {headerGroup.headers.map(header => (
                    <TableCell
                      key={header.id}
                      sortDirection={header.column.getIsSorted() === false ? false : header.column.getIsSorted()}
                      sx={[
                        getColumnPinStyles(header.column.id, { isHeader: true }),
                        getColumnSizeStyles(header.column),
                        {
                          bgcolor: '#f8f9fa',
                          fontWeight: 700,
                          fontSize: '13px',
                          letterSpacing: '0.3px',
                          color: 'text.primary',
                          borderBottom: '1px solid',
                          borderBottomColor: '#e5e7eb',
                          whiteSpace: 'nowrap',
                          py: 1.5,
                          px: 1,
                          top: 0
                        }
                      ]}
                    >
                      <Box sx={{ position: 'relative', display: 'flex', alignItems: 'center', minWidth: 0 }}>
                        <Box sx={{ minWidth: 0, flex: 1, pr: enableColumnResize && header.column.getCanResize() ? 1 : 0 }}>
                          {header.isPlaceholder ? null : (
                            <TableSortLabel
                              active={Boolean(header.column.getIsSorted())}
                              direction={header.column.getIsSorted() === 'desc' ? 'desc' : 'asc'}
                              disabled={!header.column.getCanSort()}
                              onClick={header.column.getToggleSortingHandler()}
                            >
                              {flexRender(header.column.columnDef.header, header.getContext())}
                            </TableSortLabel>
                          )}
                        </Box>
                        {enableColumnResize && header.column.getCanResize() ? (
                          <Box
                            onDoubleClick={() => header.column.resetSize()}
                            onMouseDown={header.getResizeHandler()}
                            onTouchStart={header.getResizeHandler()}
                            sx={{
                              position: 'absolute',
                              right: -4,
                              top: 0,
                              bottom: 0,
                              width: 8,
                              cursor: 'col-resize',
                              userSelect: 'none',
                              touchAction: 'none',
                              '&:hover:after': {
                                opacity: 1
                              },
                              '&:after': {
                                content: '""',
                                position: 'absolute',
                                top: 6,
                                bottom: 6,
                                left: '50%',
                                width: 2,
                                transform: 'translateX(-50%)',
                                borderRadius: 2,
                                bgcolor: 'primary.main',
                                opacity: header.column.getIsResizing() ? 1 : 0
                              }
                            }}
                          />
                        ) : null}
                      </Box>
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableHead>

            <ArtsDataTableBody
              table={table}
              rows={visibleTableRows}
              totalRowCount={rowModelRows.length}
              topSpacerHeight={topSpacerHeight}
              bottomSpacerHeight={bottomSpacerHeight}
              columnCount={columnCount}
              loading={isInitialLoading}
              error={activeError}
              emptyText={emptyText}
              errorText={errorText}
              rowActions={rowActions}
              enableRowSelection={enableRowSelection}
              renderExpandedContent={renderExpandedContent}
              expandedRowIds={expandedRowIds}
              onToggleExpandedRow={toggleExpandedRow}
              getColumnPinStyles={getColumnPinStyles}
              getColumnSizeStyles={getColumnSizeStyles}
            />
          </Table>
        </TableContainer>
      ) : (
        <Box sx={{ p: 2, bgcolor: 'grey.50', minHeight: isInitialLoading ? 300 : 'auto', position: 'relative' }}>
          {isRefreshing ? (
            <LinearProgress
              sx={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                zIndex: 2
              }}
            />
          ) : null}

          {isInitialLoading ? (
            <Grid container spacing={2}>
              {Array.from({ length: 6 }).map((_, index) => (
                <Grid size={{ xs: 12, sm: 6, md: 4 }} key={index}>
                  <Card sx={{ p: 2.5, borderRadius: '16px', border: '1px solid', borderColor: 'divider' }}>
                    <Stack spacing={2}>
                      <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
                        <Skeleton width="40%" height={24} />
                        <Skeleton width={24} height={24} variant="circular" />
                      </Stack>
                      <Divider />
                      <Stack spacing={1.5}>
                        <Box>
                          <Skeleton width="30%" height={14} sx={{ mb: 0.5 }} />
                          <Skeleton width="70%" height={20} />
                        </Box>
                        <Box>
                          <Skeleton width="20%" height={14} sx={{ mb: 0.5 }} />
                          <Skeleton width="60%" height={20} />
                        </Box>
                        <Box>
                          <Skeleton width="40%" height={14} sx={{ mb: 0.5 }} />
                          <Skeleton width="80%" height={20} />
                        </Box>
                      </Stack>
                    </Stack>
                  </Card>
                </Grid>
              ))}
            </Grid>
          ) : activeError ? (
            <Alert severity="error" icon={<ErrorOutlineIcon />}>
              {errorText}
            </Alert>
          ) : !rowModelRows.length ? (
            <Box sx={{ py: 8, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1, color: 'text.secondary' }}>
              <InboxIcon />
              <Typography variant="body2">{emptyText}</Typography>
            </Box>
          ) : (
            <Grid container spacing={2} sx={{ opacity: isRefreshing ? 0.72 : 1, transition: 'opacity 0.2s ease' }}>
              {rowModelRows.map(row => {
                const visibleCells = row.getVisibleCells();
                const primaryCell = visibleCells.find(cell => cell.column.id !== '__actions__' && cell.column.id !== 'select');
                const detailCells = visibleCells.filter(cell => cell.column.id !== '__actions__' && cell.column.id !== 'select' && cell !== primaryCell);

                return (
                  <Grid size={{ xs: 12, sm: 6, md: 4 }} key={row.id}>
                    <Card
                      sx={{
                        p: 2.5,
                        height: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                        borderRadius: '16px',
                        border: '1px solid',
                        borderColor: 'divider',
                        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.02)',
                        transition: 'transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out, border-color 0.2s ease-in-out',
                        '&:hover': {
                          transform: 'translateY(-4px)',
                          boxShadow: '0 12px 24px rgba(0, 0, 0, 0.06)',
                          borderColor: 'primary.light'
                        }
                      }}
                    >
                      <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between', mb: 1.5 }}>
                        <Stack direction="row" sx={{ alignItems: 'center', minWidth: 0, flex: 1, gap: 1 }}>
                          {enableRowSelection ? (
                            <Checkbox
                              size="small"
                              checked={row.getIsSelected()}
                              disabled={!row.getCanSelect()}
                              onChange={row.getToggleSelectedHandler()}
                              sx={{ p: 0 }}
                            />
                          ) : null}
                          {primaryCell ? (
                            <Box sx={{ minWidth: 0, flex: 1 }}>
                              <Stack direction="row" spacing={0.5} sx={{ alignItems: 'center' }}>
                                {renderExpandedContent ? (
                                  <Box
                                    component="button"
                                    type="button"
                                    onClick={() => toggleExpandedRow(row.id)}
                                    sx={{
                                      display: 'inline-flex',
                                      alignItems: 'center',
                                      justifyContent: 'center',
                                      width: 28,
                                      height: 28,
                                      border: 0,
                                      borderRadius: 1,
                                      bgcolor: 'transparent',
                                      color: 'text.secondary',
                                      cursor: 'pointer',
                                      p: 0
                                    }}
                                  >
                                    {expandedRowIds.includes(row.id) ? <ExpandLessIcon fontSize="small" /> : <ExpandMoreIcon fontSize="small" />}
                                  </Box>
                                ) : null}
                                <Box sx={{ minWidth: 0, flex: 1 }}>{flexRender(primaryCell.column.columnDef.cell, primaryCell.getContext())}</Box>
                              </Stack>
                            </Box>
                          ) : (
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>
                              -
                            </Typography>
                          )}
                        </Stack>
                        {rowActions ? (
                          <Box sx={{ flexShrink: 0 }}>
                            <ArtsDataTableRowActions row={row} actions={rowActions(row)} />
                          </Box>
                        ) : null}
                      </Stack>
                      <Divider sx={{ mb: 2 }} />
                      <Stack spacing={1.75} sx={{ flex: 1 }}>
                        {detailCells.map(cell => {
                          const correspondingHeader = table.getLeafHeaders().find(header => header.column.id === cell.column.id);

                          return (
                            <Box key={cell.id} sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                              <Typography
                                variant="caption"
                                sx={{
                                  color: 'text.secondary',
                                  fontWeight: 600,
                                  textTransform: 'uppercase',
                                  fontSize: '10px',
                                  letterSpacing: '0.8px'
                                }}
                              >
                                {correspondingHeader
                                  ? flexRender(correspondingHeader.column.columnDef.header, correspondingHeader.getContext())
                                  : (cell.column.columnDef.header as never)}
                              </Typography>
                              <Box sx={{ color: 'text.primary', fontSize: '13.5px', fontWeight: 500 }}>
                                {flexRender(cell.column.columnDef.cell, cell.getContext())}
                              </Box>
                            </Box>
                          );
                        })}
                      </Stack>
                      {renderExpandedContent && expandedRowIds.includes(row.id) ? (
                        <>
                          <Divider sx={{ my: 2 }} />
                          <Box>{renderExpandedContent(row as Row<TData>)}</Box>
                        </>
                      ) : null}
                    </Card>
                  </Grid>
                );
              })}
            </Grid>
          )}
        </Box>
      )}

      <ArtsDataTablePagination query={activeQuery} rowCount={totalRows} onQueryChange={updateQuery} />
    </Paper>
  );
};
