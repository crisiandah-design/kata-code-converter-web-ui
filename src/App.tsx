import React from "react";
import { Route, Routes, Navigate, Link } from "react-router-dom";
import Home from "./pages/home/Home";
import CodeConverter from "./pages/code-converter/CodeConverter";
import Loader from "./component/loader/loader.component";
import ModalManager from "./component/modal/modal.manager";

const App: React.FC = () => {
  return (
    <div className="app">
      <header className="app__header">
        <h1>Kata Code Converter</h1>
        <nav>
          <Link to="/">Inicio</Link>
          <Link to="/code-converter">Code Converter</Link>
        </nav>
      </header>

      <Loader />
      <ModalManager />

      <main className="app__content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/code-converter" element={<CodeConverter />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
};

export default App;
