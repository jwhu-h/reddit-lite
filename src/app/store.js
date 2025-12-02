import { configureStore } from '@reduxjs/toolkit';
import redditReducer from '../features/reddit/redditSlice';

const store = configureStore({
  reducer: {
    reddit: redditReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export default store;
