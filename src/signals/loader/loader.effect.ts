import { loaderSignal } from "./loader.signal";

export const showLoader = (message?: string): void => {
  loaderSignal.set({
    isLoading: true,
    message: message ?? null
  });
};

export const hideLoader = (): void => {
  loaderSignal.set({
    isLoading: false,
    message: null
  });
};

export const setLoaderMessage = (message?: string): void => {
  loaderSignal.set({
    message: message ?? null
  });
};
