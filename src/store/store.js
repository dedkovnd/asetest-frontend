import { configureStore } from '@reduxjs/toolkit';
import dictationReducer from './dictationSlice';
import userReducer from './userSlice';

export const store = configureStore({
  reducer: {
    dictation: dictationReducer,
    user: userReducer,
  },
});

export * from './dictationSlice';
