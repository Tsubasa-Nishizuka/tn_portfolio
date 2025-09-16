import { configureStore } from '@reduxjs/toolkit';
import fileModalReducer from './fileModalSlice';

export const store = configureStore({
  reducer: {
    fileModal: fileModalReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
