import { configureStore } from '@reduxjs/toolkit';
import operatorAddonsReducer from './slices/operatorsAddonsSlice.ts';
import operatorsReducer from './slices/operatorsSlice.ts'

export const store = configureStore({
  reducer: {
    operatorAddons: operatorAddonsReducer,
    operators: operatorsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
