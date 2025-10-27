import {
  Avatar,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TablePagination,
  TableRow,
  Typography,
  Box,
  TableSortLabel,
} from '@mui/material';
import { red } from '@mui/material/colors';
import { useSelector } from 'react-redux';
import type { RootState } from '../../store';
import {StyledCheckbox, StyledPaper, StyledTableCell, StyledTableContainer, StyledTextField} from './styles.ts';
import {useWorkersTable} from "./useWorkersTable.tsx";

export default function WorkersTable() {
  const operators = useSelector((state: RootState) => state.operators.operators);
  const operatorsAddons = useSelector((state: RootState) => state.operatorAddons.addons);

  const {
    page,
    handleChangePage,
    handleChangeRowsPerPage,
    rowsPerPage,
    handleRequestSort,
    sortedOperators,
    orderBy,
    order,
    searchQuery,
    handleSearch,
  } = useWorkersTable({ operators });

  const operatorsWithAddons = sortedOperators.map(op => {
    const merged: Record<string, string> = {};
    operatorsAddons.forEach(addon => {
      merged[addon.fieldName] = addon.text;
    });

    return { ...op, ...merged } as typeof op & Record<string, string>;
  });

  const addonFieldNames = operatorsAddons.map(a => a.fieldName);

  return (
    <StyledPaper>
      <StyledTextField
        value={searchQuery}
        onChange={(value) => handleSearch(value.currentTarget.value)}
        label="Пошук"
      />
      <StyledTableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <StyledTableCell>#</StyledTableCell>

              <StyledTableCell sortDirection={orderBy === 'name' ? order : false}>
                <TableSortLabel
                  active={orderBy === 'name'}
                  direction={orderBy === 'name' ? order : 'asc'}
                  onClick={() => handleRequestSort('name')}
                >
                  Користувач
                </TableSortLabel>
              </StyledTableCell>

              <StyledTableCell sortDirection={orderBy === 'isWorking' ? order : false}>
                <TableSortLabel
                  active={orderBy === 'isWorking'}
                  direction={orderBy === 'isWorking' ? order : 'asc'}
                  onClick={() => handleRequestSort('isWorking')}
                >
                  Працює
                </TableSortLabel>
              </StyledTableCell>

              <StyledTableCell sortDirection={orderBy === 'createdAt' ? order : false}>
                <TableSortLabel
                  active={orderBy === 'createdAt'}
                  direction={orderBy === 'createdAt' ? order : 'asc'}
                  onClick={() => handleRequestSort('createdAt')}
                >
                  Дата / Час створення
                </TableSortLabel>
              </StyledTableCell>

              {addonFieldNames.map(field => (
                <StyledTableCell key={field}>{field}</StyledTableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {operatorsWithAddons
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((row, index) => (
                <TableRow hover key={row.id}>
                  <StyledTableCell>{index + 1 + page * rowsPerPage}</StyledTableCell>

                  <TableCell>
                    <Box display="flex" alignItems="center" gap={1.5}>
                      {row.avatar ? (
                        <Avatar src={row.avatar} />
                      ) : (
                        <Avatar sx={{ bgcolor: red[500] }}>
                          {row.name.charAt(0)}
                        </Avatar>
                      )}
                      <Typography variant="body2" fontWeight={500}>
                        {row.name}
                      </Typography>
                    </Box>
                  </TableCell>

                  <TableCell>
                    <StyledCheckbox checked={row.isWorking} disabled />
                  </TableCell>

                  <TableCell>
                    {new Date(row.createdAt).toLocaleString('uk-UA', {
                      day: '2-digit',
                      month: '2-digit',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </TableCell>

                  {addonFieldNames.map(field => (
                    <TableCell key={field}>
                      <Typography
                        variant="body2"
                        noWrap
                        color="text.secondary"
                      >
                        {row[field]}
                      </Typography>
                    </TableCell>
                  ))}
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </StyledTableContainer>

      <TablePagination
        component="div"
        count={operators.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        labelRowsPerPage="Rows per page:"
        labelDisplayedRows={({ from, to, count }) => `${from}-${to} of ${count}`}
      />
    </StyledPaper>
  );
}


