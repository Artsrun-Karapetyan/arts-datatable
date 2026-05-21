import AddIcon from '@mui/icons-material/Add';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import DownloadIcon from '@mui/icons-material/Download';
import GridViewIcon from '@mui/icons-material/GridView';
import ViewColumnIcon from '@mui/icons-material/ViewColumn';
import ViewListIcon from '@mui/icons-material/ViewList';
import {
  Box,
  Button,
  Checkbox,
  CircularProgress,
  IconButton,
  ListItemText,
  Menu,
  MenuItem,
  TextField,
  Tooltip,
  Typography
} from '@mui/material';
import type { Table } from '@tanstack/react-table';
import { useMemo, useState } from 'react';
import type { ArtsTableQuery, ArtsToolbarAction } from '../../../types/ArtsDataTableTypes';
import { exportTableToCsv } from '../../../utils/exportTableToCsv';
import { exportTableToPdf } from '../../../utils/exportTableToPdf';

type ArtsDataTableToolbarProps<TData, TAccess> = {
  table: Table<TData>;
  title?: string;
  access?: TAccess;
  query: ArtsTableQuery;
  viewMode: 'table' | 'grid';
  onViewModeChange: (viewMode: 'table' | 'grid') => void;
  onQueryChange: (query: ArtsTableQuery) => void;
  onMoveColumn: (columnId: string, direction: 'left' | 'right') => void;
  actions: ArtsToolbarAction<TAccess>[];
  enableCsvExport: boolean;
  csvFileName: string;
  enablePdfExport: boolean;
  pdfFileName: string;
  enableColumnVisibility: boolean;
  enableColumnResize: boolean;
  enableColumnReorder: boolean;
  enableDensity: boolean;
  enableGlobalSearch: boolean;
  searchPlaceholder: string;
};

export const ArtsDataTableToolbar = <TData, TAccess>({
  table,
  title,
  access,
  query,
  viewMode,
  onViewModeChange,
  onQueryChange,
  onMoveColumn,
  actions,
  enableCsvExport,
  csvFileName,
  enablePdfExport,
  pdfFileName,
  enableColumnVisibility,
  enableColumnResize,
  enableColumnReorder,
  enableDensity,
  enableGlobalSearch,
  searchPlaceholder
}: ArtsDataTableToolbarProps<TData, TAccess>) => {
  const [columnsAnchorEl, setColumnsAnchorEl] = useState<HTMLElement | null>(null);
  const [isExportingPdf, setIsExportingPdf] = useState(false);
  const [isExportingCsv, setIsExportingCsv] = useState(false);
  const visibleActions = actions.filter(action => !action.hidden);
  const isExporting = isExportingCsv || isExportingPdf;
  const menuColumns = useMemo(
    () => table.getAllLeafColumns().filter(column => column.id !== '__actions__' && (column.columnDef as { display?: boolean | 'exclude' }).display !== 'exclude'),
    [table]
  );

  return (
    <Box sx={{ px: 2, pt: 1.75, pb: 1.25 }}>
      <Box sx={{ display: 'flex', alignItems: { xs: 'flex-start', sm: 'center' }, justifyContent: 'space-between', gap: 2 }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, minWidth: 0, flex: 1 }}>
          {title ? (
            <Typography
              variant="subtitle1"
              sx={{ fontSize: 17, fontWeight: 700, lineHeight: 1.35, color: 'text.primary', overflow: 'hidden', textOverflow: 'ellipsis' }}
            >
              {title}
            </Typography>
          ) : null}
          {enableGlobalSearch ? (
            <TextField
              size="small"
              placeholder={searchPlaceholder}
              value={String(query.filters.search ?? '')}
              onChange={event => {
                onQueryChange({
                  ...query,
                  page: 1,
                  filters: {
                    ...query.filters,
                    search: event.target.value
                  }
                });
              }}
              sx={{ width: { xs: '100%', sm: 320 }, maxWidth: '100%' }}
            />
          ) : null}
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 0.75, flexShrink: 0, flexWrap: 'wrap' }}>
          {visibleActions.map(action => (
            <Button
              key={action.label}
              size="small"
              variant={action.variant ?? 'contained'}
              color={action.color ?? 'primary'}
              startIcon={action.icon ?? <AddIcon />}
              disabled={action.disabled}
              onClick={() => action.onClick(access)}
            >
              {action.label}
            </Button>
          ))}

          {enableCsvExport ? (
            <Button
              size="small"
              variant="outlined"
              color="inherit"
              startIcon={isExportingCsv ? <CircularProgress size={14} color="inherit" /> : <DownloadIcon fontSize="small" />}
              disabled={isExporting}
              onClick={() => {
                try {
                  setIsExportingCsv(true);
                  exportTableToCsv(table, csvFileName);
                } finally {
                  setIsExportingCsv(false);
                }
              }}
            >
              CSV
            </Button>
          ) : null}

          {enablePdfExport ? (
            <Button
              size="small"
              variant="outlined"
              color="inherit"
              startIcon={isExportingPdf ? <CircularProgress size={14} color="inherit" /> : <DownloadIcon fontSize="small" />}
              disabled={isExporting}
              onClick={async () => {
                try {
                  setIsExportingPdf(true);
                  await exportTableToPdf(table, pdfFileName, title);
                } finally {
                  setIsExportingPdf(false);
                }
              }}
            >
              PDF
            </Button>
          ) : null}

          {enableDensity || enableColumnVisibility ? (
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 0.25,
                px: 0.5,
                py: 0.25,
                borderRadius: 1.5,
                bgcolor: 'grey.50',
                border: '1px solid',
                borderColor: 'divider'
              }}
            >
              {enableDensity ? (
                <Tooltip title={viewMode === 'table' ? 'Քարտերի տեսք' : 'Աղյուսակի տեսք'}>
                  <IconButton size="small" onClick={() => onViewModeChange(viewMode === 'table' ? 'grid' : 'table')}>
                    {viewMode === 'table' ? <GridViewIcon fontSize="small" /> : <ViewListIcon fontSize="small" />}
                  </IconButton>
                </Tooltip>
              ) : null}

              {enableColumnVisibility ? (
                <>
                  <Tooltip title="Սյուներ">
                    <IconButton size="small" onClick={event => setColumnsAnchorEl(event.currentTarget)}>
                      <ViewColumnIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                  <Menu anchorEl={columnsAnchorEl} open={Boolean(columnsAnchorEl)} onClose={() => setColumnsAnchorEl(null)}>
                    {menuColumns.map((column, index) => {
                      const canMoveLeft = enableColumnReorder && index > 0;
                      const canMoveRight = enableColumnReorder && index < menuColumns.length - 1;

                      return (
                        <MenuItem key={column.id} disableRipple sx={{ gap: 1 }}>
                          <Checkbox size="small" checked={column.getIsVisible()} onChange={column.getToggleVisibilityHandler()} />
                          <ListItemText
                            primary={String(column.columnDef.header ?? column.id)}
                            secondary={
                              enableColumnResize
                                ? `${Math.round(column.getSize())}px`
                                : undefined
                            }
                          />
                          {enableColumnReorder ? (
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.25 }}>
                              <IconButton
                                size="small"
                                disabled={!canMoveLeft}
                                onClick={event => {
                                  event.stopPropagation();
                                  onMoveColumn(column.id, 'left');
                                }}
                              >
                                <ArrowBackIcon fontSize="inherit" />
                              </IconButton>
                              <IconButton
                                size="small"
                                disabled={!canMoveRight}
                                onClick={event => {
                                  event.stopPropagation();
                                  onMoveColumn(column.id, 'right');
                                }}
                              >
                                <ArrowForwardIcon fontSize="inherit" />
                              </IconButton>
                            </Box>
                          ) : null}
                        </MenuItem>
                      );
                    })}
                  </Menu>
                </>
              ) : null}
            </Box>
          ) : null}
        </Box>
      </Box>
    </Box>
  );
};
