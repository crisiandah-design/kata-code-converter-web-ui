import React, { useSyncExternalStore } from "react";
import { loaderSignal } from "../../signals/loader/loader.signal";
import loader3 from "../../shared/img/loader_3.gif";
import "./loader.scss";

const Loader: React.FC = () => {
  const loaderState = useSyncExternalStore(
    loaderSignal.subscribe,
    loaderSignal.get,
    loaderSignal.get
  );

  if (!loaderState.isLoading) {
    return null;
  }

  return (
    <div className="loader">
      <div className="loader__backdrop" />
      <div className="loader__content">
        <img className="loader__spinner" src={loader3} alt="Cargando" />
        <p className="loader__message">{loaderState.message ?? "Cargando..."}</p>
      </div>
    </div>
  );
};

export default Loader;
