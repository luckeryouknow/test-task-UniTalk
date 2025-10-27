import type { OperatorModel } from "../../models";
import {useMemo, useState} from "react";

type Order = 'asc' | 'desc';

type Props = {
  operators: OperatorModel[];
}

export const useWorkersTable = ({ operators }: Props) => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [order, setOrder] = useState<Order>('asc');
  const [orderBy, setOrderBy] = useState<keyof OperatorModel>('name');
  const [searchQuery, setSearchQuery] = useState<string>("");

  const handleChangePage = (_: unknown, newPage: number) => setPage(newPage);
  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  const handleRequestSort = (property: keyof OperatorModel) => {
    const isAsc = orderBy === property && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(property);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setPage(0);
  };

  const filteredOperators = useMemo(() => {
    if (!searchQuery) return operators;

    const lowerQuery = searchQuery.toLowerCase();

    return operators.filter(op => {
      return (
        op.name.toLowerCase().includes(lowerQuery) ||
        (op.id?.toString().includes(lowerQuery))
      );
    });
  }, [operators, searchQuery]);

  const sortedOperators = useMemo(() => {
    return [...filteredOperators].sort((a, b) => {
      const firstValue = a[orderBy];
      const secondValue = b[orderBy];

      if (firstValue == null) return 1;
      if (secondValue == null) return -1;

      if (typeof firstValue === 'string' && typeof secondValue === 'string') {
        const isDate = !isNaN(Date.parse(firstValue)) && !isNaN(Date.parse(secondValue));
        if (isDate) {
          const dateFirst = new Date(firstValue).getTime();
          const dateSecond = new Date(secondValue).getTime();
          return order === 'asc' ? dateFirst - dateSecond : dateSecond - dateFirst;
        }

        return order === 'asc'
          ? firstValue.localeCompare(secondValue)
          : secondValue.localeCompare(firstValue);
      }

      if (typeof firstValue === 'boolean' && typeof secondValue === 'boolean') {
        return order === 'asc'
          ? Number(firstValue) - Number(secondValue)
          : Number(secondValue) - Number(firstValue);
      }

      if (typeof firstValue === 'number' && typeof secondValue === 'number') {
        return order === 'asc' ? firstValue - secondValue : secondValue - firstValue;
      }

      return 0;
    });
  }, [filteredOperators, order, orderBy]);

  return {
    page,
    rowsPerPage,
    handleChangePage,
    handleChangeRowsPerPage,
    handleRequestSort,
    sortedOperators,
    orderBy,
    order,
    searchQuery,
    handleSearch,
  }
}
