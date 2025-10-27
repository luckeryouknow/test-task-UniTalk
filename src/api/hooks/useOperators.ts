import { useQuery } from '@tanstack/react-query';
import { api } from '../config';
import {QueryKeys} from "../queryKeys.ts";
import type {OperatorModel} from "../../models";

export const useOperators = () => {
  return useQuery({
    queryKey: [QueryKeys.OPERATORS],
    queryFn: async (): Promise<OperatorModel[]> => {
      const { data } = await api.get<OperatorModel[]>('/operator');
      return data;
    },
  });
};