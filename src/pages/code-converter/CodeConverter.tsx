import React, { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch } from "../../store";
import { fetchConverterCode } from "../../store/code-converter/code-converter.effect";
import {
  selectCodeConverterError,
  selectCodeConverterResult,
  selectCodeConverterStatus
} from "../../store/code-converter/code-converter.select";
import DetailTable from "../../component/detail-table/detail-table";
import "./CodeConverter.scss";
import { SOURCE_LANGUAGE_OPTIONS, TARGET_LANGUAGE_OPTIONS } from "../../domain/constants/lenguage-options.constants";

const CodeConverter: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const result = useSelector(selectCodeConverterResult);
  const status = useSelector(selectCodeConverterStatus);
  const error = useSelector(selectCodeConverterError);

  const [sourceLanguage, setSourceLanguage] = useState("COBOL");
  const [targetLanguage, setTargetLanguage] = useState("JAVA");
  const [input, setInput] = useState("");
  const [showDetail, setShowDetail] = useState(true);

  useEffect (() => {
    setSourceLanguage(SOURCE_LANGUAGE_OPTIONS[0].value);
    setTargetLanguage(TARGET_LANGUAGE_OPTIONS[0].value);
  }, []);

  const validationMessage = useMemo(() => {
    if (sourceLanguage === targetLanguage) {
      return "El lenguaje de origen y destino no pueden ser iguales.";
    }
    return "";
  }, [sourceLanguage, targetLanguage]);

  const handleConvert = () => {
    if (validationMessage) {
      return;
    }

    void dispatch(
      fetchConverterCode(
        {
          sourceLanguage,
          targetLanguage,
          input
        },
        {
          loadingMessage: "Convirtiendo...",
          showLoader: true,
          showModalOnError: true
        }
      )
    );
  };

  return (
    <section className="code-converter">
      <header className="code-converter__header">
        <h2>Code Converter</h2>
        <p>
          Selecciona el lenguaje de origen y destino, pega tu código y presiona
          convertir.
        </p>
      </header>
      <div className="code-converter__controls">
        <div className="code-converter__field">
          <label htmlFor="source-language">Lenguaje de origen</label>
          <select
            id="source-language"
            value={sourceLanguage}
            onChange={(event) => setSourceLanguage(event.target.value)}
          >
            {SOURCE_LANGUAGE_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className="code-converter__field">
          <label htmlFor="target-language">Lenguaje de destino</label>
          <select
            id="target-language"
            value={targetLanguage}
            onChange={(event) => setTargetLanguage(event.target.value)}
          >
            {TARGET_LANGUAGE_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {validationMessage && (
        <p className="code-converter__validation">{validationMessage}</p>
      )}

      <div className="code-converter__textareas">
        <div className="code-converter__field">
          <label htmlFor="input-code">Código de origen</label>
          <textarea
            id="input-code"
            placeholder="Pega aquí el código"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            rows={10}
          />
        </div>

        <div className="code-converter__field">
          <label htmlFor="output-code">Código convertido</label>
          <textarea
            id="output-code"
            value={result?.code ?? ""}
            readOnly
            rows={10}
          />
        </div>
      </div>

      {status === "succeeded" && result?.detail && result.detail.length > 0 && (
        <DetailTable
          detail={result.detail}
          open={showDetail}
          onToggle={() => setShowDetail((prev) => !prev)}
        />
      )}

      {error && <p className="code-converter__error">{error}</p>}

      <button
        type="button"
        className="code-converter__action"
        onClick={handleConvert}
        disabled={Boolean(validationMessage) || status === "loading"}
      >
        {status === "loading" ? "Convirtiendo..." : "Convertir"}
      </button>
    </section>
  );
};

export default CodeConverter;
