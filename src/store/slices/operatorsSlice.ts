import {createSlice, type PayloadAction} from '@reduxjs/toolkit';
import type {OperatorModel} from "../../models";
import {SliceNames} from "../sliceNames.ts";

interface OperatorsState {
  operators: OperatorModel[];
}

const initialState: OperatorsState = {
  operators: [],
};

export const operatorsSlice = createSlice({
  name: SliceNames.OPERATORS_SLICE,
  initialState,
  reducers: {
    setOperators: (state, action: PayloadAction<OperatorModel[]>) => {
      state.operators = action.payload;
    },
  },
});

export const { setOperators } = operatorsSlice.actions;
export default operatorsSlice.reducer;
