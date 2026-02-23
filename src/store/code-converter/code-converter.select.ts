import type { RootState } from "../index";

export const selectCodeConverterResult = (state: RootState) =>
  state.codeConverter.result;

export const selectCodeConverterStatus = (state: RootState) =>
  state.codeConverter.status;

export const selectCodeConverterError = (state: RootState) =>
  state.codeConverter.error;
