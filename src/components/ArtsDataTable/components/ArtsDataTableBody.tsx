import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutlineOutlined';
import InboxIcon from '@mui/icons-material/Inbox';
import {
  Alert,
  Box,
  Checkbox,
  Collapse,
  IconButton,
  Skeleton,
  TableBody,
  TableCell,
  TableRow,
  Typography,
  type Theme
} from '@mui/material';
import type { SystemStyleObject } from '@mui/system';
import { flexRender, type Column, type Row, type Table } from '@tanstack/react-table';
import { Fragment, type ReactNode } from 'react';
import type { ArtsRowAction } from '../../../types/ArtsDataTableTypes';
import { ArtsDataTableRowActions } from './ArtsDataTableRowActions';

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
  getColumnPinStyles: (columnId: string, options?: { isHeader?: boolean; isSelection?: boolean }) => SystemStyleObject<Theme>;
  getColumnSizeStyles: (column: Column<TData, unknown>) => SystemStyleObject<Theme>;
};

export const ArtsDataTableBody = <TData,>({
  table,
  rows,
  totalRowCount,
  topSpacerHeight = 0,
  bottomSpacerHeight = 0,
  columnCount,
  loading,
  error,
  emptyText,
  errorText,
  rowActions,
  enableRowSelection,
  renderExpandedContent,
  expandedRowIds,
  onToggleExpandedRow,
  getColumnPinStyles,
  getColumnSizeStyles
}: ArtsDataTableBodyProps<TData>) => {
  const renderedRows = rows ?? table.getRowModel().rows;
  const fullRowCount = totalRowCount ?? table.getRowModel().rows.length;

  if (loading) {
    return (
      <TableBody>
        {Array.from({ length: 8 }).map((_, rowIndex) => (
          <TableRow key={rowIndex}>
            {Array.from({ length: columnCount }).map((__, cellIndex) => (
              <TableCell key={cellIndex}>
                <Skeleton height={28} />
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    );
  }

  if (error) {
    return (
      <TableBody>
        <TableRow>
          <TableCell colSpan={columnCount}>
            <Alert severity="error" icon={<ErrorOutlineIcon />}>
              {errorText}
            </Alert>
          </TableCell>
        </TableRow>
      </TableBody>
    );
  }

  if (!fullRowCount) {
    return (
      <TableBody>
        <TableRow>
          <TableCell colSpan={columnCount}>
            <Box sx={{ py: 8, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1, color: 'text.secondary' }}>
              <InboxIcon />
              <Typography variant="body2">{emptyText}</Typography>
            </Box>
          </TableCell>
        </TableRow>
      </TableBody>
    );
  }

  return (
    <TableBody>
      {topSpacerHeight > 0 ? (
        <TableRow>
          <TableCell colSpan={columnCount} sx={{ p: 0, border: 0, height: topSpacerHeight }} />
        </TableRow>
      ) : null}

      {renderedRows.map(row => (
        <Fragment key={row.id}>
          <TableRow hover selected={row.getIsSelected()}>
            {enableRowSelection ? (
              <TableCell
                padding="checkbox"
                sx={[
                  getColumnPinStyles('__selection__', { isSelection: true }),
                  {
                    width: 52,
                    minWidth: 52,
                    maxWidth: 52
                  }
                ]}
              >
                <Checkbox size="small" checked={row.getIsSelected()} disabled={!row.getCanSelect()} onChange={row.getToggleSelectedHandler()} />
              </TableCell>
            ) : null}

            {row.getVisibleCells().map((cell, cellIndex) => {
              if (cell.column.id === '__actions__') {
                return (
                  <TableCell
                    key={cell.id}
                    align="right"
                    sx={[
                      getColumnPinStyles(cell.column.id),
                      getColumnSizeStyles(cell.column),
                      {
                        whiteSpace: 'nowrap'
                      }
                    ]}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 0.5 }}>
                      {rowActions ? <ArtsDataTableRowActions row={row} actions={rowActions(row)} /> : null}
                    </Box>
                  </TableCell>
                );
              }

              const isFirstDataCell = cellIndex === 0;

              return (
                <TableCell
                  key={cell.id}
                  sx={[getColumnPinStyles(cell.column.id), getColumnSizeStyles(cell.column)]}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, minWidth: 0 }}>
                    {renderExpandedContent && isFirstDataCell ? (
                      <IconButton size="small" onClick={() => onToggleExpandedRow(row.id)}>
                        {expandedRowIds.includes(row.id) ? <ExpandLessIcon fontSize="small" /> : <ExpandMoreIcon fontSize="small" />}
                      </IconButton>
                    ) : null}
                    <Box sx={{ minWidth: 0, flex: 1 }}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</Box>
                  </Box>
                </TableCell>
              );
            })}
          </TableRow>

          {renderExpandedContent ? (
            <TableRow>
              <TableCell colSpan={columnCount} sx={{ p: 0, borderBottom: expandedRowIds.includes(row.id) ? undefined : 0 }}>
                <Collapse in={expandedRowIds.includes(row.id)} timeout="auto" unmountOnExit>
                  <Box sx={{ px: 2, py: 2.5, bgcolor: 'grey.50' }}>{renderExpandedContent(row)}</Box>
                </Collapse>
              </TableCell>
            </TableRow>
          ) : null}
        </Fragment>
      ))}

      {bottomSpacerHeight > 0 ? (
        <TableRow>
          <TableCell colSpan={columnCount} sx={{ p: 0, border: 0, height: bottomSpacerHeight }} />
        </TableRow>
      ) : null}
    </TableBody>
  );
};
