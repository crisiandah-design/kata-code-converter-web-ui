import { modalSignal } from "../signals/modal/modal.signal";
import { loaderSignal } from "../signals/loader/loader.signal";

export type ErrorHandlerOptions = {
  showLoader?: boolean;
  showModalOnError?: boolean;
  loadingMessage?: string;
  errorMessage?: string;
  throwOnError?: boolean;
  /** Si true (default), un AsyncThunk rechazado se trata como error */
  treatRejectedActionAsError?: boolean;
};

function ensureOkOrThrow<T>(result: any, options?: ErrorHandlerOptions): T {
  const treatRejected = options?.treatRejectedActionAsError !== false;

  if (
    treatRejected &&
    result &&
    typeof result === "object" &&
    (result as any).meta?.requestStatus === "rejected"
  ) {
    const message =
      (result as any).payload ??
      (result as any).error?.message ??
      options?.errorMessage ??
      "Ocurrió un error al procesar la solicitud.";
    throw new Error(message);
  }

  return result as T;
}

export async function errorHandler<T>(
  action: () => Promise<T>,
  options?: ErrorHandlerOptions
): Promise<T> {
  const showLoader = options?.showLoader !== false;
  const showModalOnError = options?.showModalOnError !== false;
  const throwOnError = options?.throwOnError === true; // por defecto no relanzar, solo mostrar modal

  if (showLoader) {
    loaderSignal.set({
      isLoading: true,
      message: options?.loadingMessage ?? "Cargando..."
    });
  }

  try {
    const result = await action();
    return ensureOkOrThrow<T>(result, options);
  } catch (error: any) {
    const message =
      options?.errorMessage ??
      error?.message ??
      "Ocurrió un error al procesar la solicitud.";

    if (showModalOnError) {
      modalSignal.set({
        isOpen: true,
        title: "Error",
        text: message,
        icon: "error"
      });
    }

    if (throwOnError) {
      throw error;
    }

    return undefined as unknown as T;
  } finally {
    if (showLoader) {
      loaderSignal.set({ isLoading: false, message: undefined });
    }
  }
}
