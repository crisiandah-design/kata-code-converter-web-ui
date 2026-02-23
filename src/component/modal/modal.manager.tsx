import React, { useEffect, useSyncExternalStore } from "react";
import Swal from "sweetalert2";
import { modalSignal } from "../../signals/modal/modal.signal";

const ModalManager: React.FC = () => {
  const modalState = useSyncExternalStore(
    modalSignal.subscribe,
    modalSignal.get,
    modalSignal.get
  );

  useEffect(() => {
    if (!modalState.isOpen) {
      return;
    }

    let isMounted = true;

    void Swal.fire({
      title: modalState.title ?? "Error",
      text: modalState.text ?? "Ocurrió un error inesperado.",
      icon: modalState.icon ?? "error",
      confirmButtonText: "Aceptar"
    }).finally(() => {
      if (isMounted) {
        modalSignal.set({ isOpen: false });
      }
    });

    return () => {
      isMounted = false;
    };
  }, [modalState]);

  return null;
};

export default ModalManager;
