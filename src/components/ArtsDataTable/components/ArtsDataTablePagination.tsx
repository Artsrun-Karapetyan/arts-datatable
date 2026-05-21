import { TablePagination } from '@mui/material';
import type { ArtsTableQuery } from '../../../types/ArtsDataTableTypes';

type ArtsDataTablePaginationProps = {
  query: ArtsTableQuery;
  rowCount: number;
  onQueryChange: (query: ArtsTableQuery) => void;
};

export const ArtsDataTablePagination = ({ query, rowCount, onQueryChange }: ArtsDataTablePaginationProps) => (
  <TablePagination
    component="div"
    count={rowCount}
    page={Math.max(query.page - 1, 0)}
    rowsPerPage={query.limit}
    rowsPerPageOptions={[10, 25, 50, 100]}
    labelRowsPerPage="Տողեր մեկ էջում՝"
    labelDisplayedRows={({ from, to, count }) =>
      `${from}–${to} / ${count !== -1 ? count : `ավելին քան ${to}`}`
    }
    onPageChange={(_, page) => {
      onQueryChange({
        ...query,
        page: page + 1
      });
    }}
    onRowsPerPageChange={event => {
      onQueryChange({
        ...query,
        page: 1,
        limit: Number(event.target.value)
      });
    }}
  />
);
