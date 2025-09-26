import { configureStore } from '@reduxjs/toolkit';
import { accountSlices } from '../container/GYM/slices/routinesSlices';

export const store = configureStore({
  reducer: {
    listaTareas: accountSlices.reducer,
  },
});
