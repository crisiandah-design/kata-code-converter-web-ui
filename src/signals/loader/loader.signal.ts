import type { LoaderState } from "./loader.entity";

type Listener = () => void;

type LoaderSignal = {
  get: () => LoaderState;
  set: (nextState: Partial<LoaderState>) => void;
  subscribe: (listener: Listener) => () => void;
};

const listeners = new Set<Listener>();

let state: LoaderState = {
  isLoading: false,
  message: null
};

const notify = (): void => {
  listeners.forEach((listener) => listener());
};

export const loaderSignal: LoaderSignal = {
  get: () => state,
  set: (nextState) => {
    state = {
      ...state,
      ...nextState
    };
    notify();
  },
  subscribe: (listener) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  }
};
