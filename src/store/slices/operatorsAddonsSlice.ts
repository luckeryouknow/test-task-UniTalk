import {createSlice, type PayloadAction} from '@reduxjs/toolkit';
import type {OperatorAddonModel} from "../../models";
import {SliceNames} from "../sliceNames.ts";

interface OperatorAddonsState {
  addons: OperatorAddonModel[];
}

const initialState: OperatorAddonsState = {
  addons: [],
};

export const operatorsAddonsSlice = createSlice({
  name: SliceNames.OPERATOR_ADDONS_SLICE,
  initialState,
  reducers: {
    setAddons: (state, action: PayloadAction<OperatorAddonModel[]>) => {
      state.addons = action.payload;
    },
  },
});

export const { setAddons } = operatorsAddonsSlice.actions;
export default operatorsAddonsSlice.reducer;
