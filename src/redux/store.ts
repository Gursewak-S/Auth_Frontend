import { configureStore } from "@reduxjs/toolkit";
import { combineReducers } from "redux";
import { persistReducer, persistStore } from "redux-persist";
import storage from "redux-persist/lib/storage"; // defaults to localStorage for web
import authReducer from "./slices/authSlice";

/**
 * Redux store configuration with persistence
 * Following coding rules: camelCase, double quotes, semicolons, proper typing
 */

// Configure Redux Persist
const persistConfig = {
  key: "root", // key for localStorage
  storage,
  whitelist: ["auth"] // only persist auth
};

// Combine all reducers
const rootReducer = combineReducers({
  auth: authReducer,
  // Add more reducers here as your app grows
});

// Create persisted reducer
const persistedReducer = persistReducer(persistConfig, rootReducer);

// Configure the store
export const store = configureStore({
  reducer: persistedReducer,
  // Redux Toolkit includes thunk middleware by default
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore non-serializable values in the redux-persist actions
        ignoredActions: ["persist/PERSIST", "persist/REHYDRATE"]
      }
    }),
  devTools: process.env.NODE_ENV !== "production",
});

// Create persistor
export const persistor = persistStore(store);

// Export types for TypeScript
export type AppDispatch = typeof store.dispatch;
export type AppRootState = ReturnType<typeof store.getState>;
