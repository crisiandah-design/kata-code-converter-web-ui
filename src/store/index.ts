import { configureStore } from "@reduxjs/toolkit";
import codeConverterReducer from "./code-converter/code-converter.reducer";

export const store = configureStore({
  reducer: {
    codeConverter: codeConverterReducer
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
