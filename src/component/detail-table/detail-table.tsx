import React from "react";
import type { RuleLog } from "../../store/code-converter/code-converter.entity";
import "./detail-table.scss";

interface DetailPanelProps {
  detail: RuleLog[];
  open: boolean;
  onToggle: () => void;
}

const DetailTable: React.FC<DetailPanelProps> = ({ detail, open, onToggle }) => {
  if (!detail || detail.length === 0) return null;

  return (
    <div className="detail-panel">
      <div className="detail-panel__header">
        <h3>Detalle de reglas</h3>
        <button
          type="button"
          className="detail-panel__toggle"
          onClick={onToggle}
        >
          {open ? "Ocultar" : "Ver"} detalle
        </button>
      </div>

      {open && (
        <div className="detail-panel__body">
          <table className="detail-panel__table">
            <thead>
              <tr>
                <th>Regla</th>
                <th>Descripción</th>
                <th>Línea</th>
              </tr>
            </thead>
            <tbody>
              {detail.map((item, index) => (
                <tr key={`${item.ruleName}-${index}`}>
                  <td>{item.ruleName}</td>
                  <td>{item.description}</td>
                  <td>{item.line ?? "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default DetailTable;
