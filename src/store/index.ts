import { configureStore } from '@reduxjs/toolkit';
import { useDispatch, useSelector } from 'react-redux';
import type { TypedUseSelectorHook } from 'react-redux';
import authReducer from '@/legacy-app/store/slices/authSlice';
import worklistReducer from '@/legacy-app/store/slices/worklistSlice';
import loanDetailReducer from '@/legacy-app/store/slices/loanDetailSlice';
import chatReducer from '@/legacy-app/store/slices/chatSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    worklist: worklistReducer,
    loanDetail: loanDetailReducer,
    chat: chatReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    }),
  devTools: process.env.NODE_ENV !== 'production',
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// Typed hooks
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
