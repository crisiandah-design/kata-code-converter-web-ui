import { createSlice } from "@reduxjs/toolkit";
import { convertCode } from "./code-converter.effect";
import type { CodeConverterState } from "./code-converter.entity";

const initialState: CodeConverterState = {
  result: null,
  status: "idle",
  error: null
};

const codeConverterSlice = createSlice({
  name: "codeConverter",
  initialState,
  reducers: {
    resetResult(state) {
      state.result = null;
      state.status = "idle";
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(convertCode.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(convertCode.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.result = action.payload;
      })
      .addCase(convertCode.rejected, (state) => {
        state.status = "failed";
        state.error = "No se pudo convertir el código.";
      });
  }
});

export const { resetResult } = codeConverterSlice.actions;
export default codeConverterSlice.reducer;
