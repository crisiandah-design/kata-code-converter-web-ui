import { createAsyncThunk } from "@reduxjs/toolkit";
import { convertCodeApi } from "./code-converter.api";
import type { CodeConverterRequest, TransformResponseModel } from "./code-converter.entity";
import { errorHandler } from "../../utils/error-handler";
import type { ErrorHandlerOptions } from "../../utils/error-handler";
import type { AppDispatch, RootState } from "..";

type StoreAction = (dispatch: AppDispatch, getState: () => RootState) => Promise<unknown>;

export const convertCode = createAsyncThunk<TransformResponseModel, CodeConverterRequest>(
  "codeConverter/convert",
  async (request, { rejectWithValue }) => {
    try {
      const result = await convertCodeApi(request);
      return result;
    } catch (error: any) {
      return rejectWithValue(error?.message ?? "Error al convertir el código");
    }
  }
);

export const fetchConverterCode = (
  params: CodeConverterRequest,
  options?: ErrorHandlerOptions
): StoreAction => {
  const fetch: StoreAction = async (dispatch, getState) => {
    const action = await dispatch(convertCode(params));
    return action;
  };

  const wrappedFetch: StoreAction = async (dispatch, getState) =>
    errorHandler(() => fetch(dispatch, getState), options);

  return wrappedFetch;
};
