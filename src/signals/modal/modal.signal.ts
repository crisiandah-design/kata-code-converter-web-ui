export type ModalState = {
  isOpen: boolean;
  title?: string | null;
  text?: string | null;
  icon?: "error" | "warning" | "info" | "success" | "question";
};

type Listener = () => void;

type ModalSignal = {
  get: () => ModalState;
  set: (nextState: Partial<ModalState>) => void;
  subscribe: (listener: Listener) => () => void;
};

const listeners = new Set<Listener>();

let state: ModalState = {
  isOpen: false,
  title: null,
  text: null,
  icon: "error"
};

const notify = (): void => {
  listeners.forEach((listener) => listener());
};

export const modalSignal: ModalSignal = {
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
