import {api} from "../config.ts";
import {useQuery} from "@tanstack/react-query";
import {QueryKeys} from "../queryKeys.ts";
import type {OperatorAddonModel} from "../../models";

export const useOperatorAddons = () => {
  return useQuery({
    queryKey: [QueryKeys.OPERATORS_ADDONS],
    queryFn: async (): Promise<OperatorAddonModel[]> => {
      const { data } = await api.get<OperatorAddonModel[]>('/operatorAddon');
      return data;
    },
  });
};