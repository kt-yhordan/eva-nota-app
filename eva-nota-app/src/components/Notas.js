export function calcularNotaNecesaria(parcial) {
  const necesaria = Number(((13 - parcial * 0.4) / 0.6).toFixed(6));
  return {
    puntos: Math.ceil(necesaria * 100) / 100,
    entera: Math.ceil(necesaria),
  };
}

function Notas({ parcial, final, cambiarParcial, cambiarFinal }) {
  const hayParcial = parcial !== "";
  const hayFinal = final !== "";
  const necesaria = hayParcial ? calcularNotaNecesaria(parcial) : null;

  let promedio = "--";
  if (hayParcial && hayFinal) {
    promedio = (parcial * 0.4 + final * 0.6).toFixed(2);
  }

  function mensaje() {
    if (!hayParcial) {
      return "Ingresa tu nota del parcial para calcular lo que necesitas en el Final";
    }
    if (necesaria.puntos <= 0) {
      return <strong>Ya tienes el curso aprobado con tu parcial</strong>;
    }
    if (necesaria.puntos > 20) {
      return <strong>Con esta nota ya no alcanzas a aprobar con 13</strong>;
    }
    return (
      <span>
        Necesitas{" "}
        <strong>
          {necesaria.entera} ({necesaria.puntos.toFixed(2)} pts)
        </strong>{" "}
        en el Final para aprobar con 13
      </span>
    );
  }

  return (
    <>
      <div className="notas-layout">
        <div className="card chart-card">
          <div className="bar-chart">
            <div className="y-axis">
              <span>20</span>
              <span>15</span>
              <span>10</span>
              <span>5</span>
              <span>0</span>
            </div>
            <div className="bars">
              <div className="bar-group">
                {hayParcial ? (
                  <div className="bar filled" style={{ height: `${Math.max(parcial * 5, 3)}%` }}>
                    <span className="bar-value">{parcial}</span>
                  </div>
                ) : (
                  <div className="bar empty"></div>
                )}
                <span className="bar-label">EPD</span>
              </div>
              <div className="bar-group">
                {hayFinal ? (
                  <div className="bar filled" style={{ height: `${Math.max(final * 5, 3)}%` }}>
                    <span className="bar-value">{final}</span>
                  </div>
                ) : (
                  <div className="bar empty"></div>
                )}
                <span className="bar-label">EFD</span>
              </div>
            </div>
          </div>
        </div>

        <div className="card detail-card">
          <h3>Detalle de notas</h3>

          <div className="note-item">
            <div className="note-info">
              <span className={hayParcial ? "dot green" : "dot gray"}></span>
              <strong>Evaluación Parcial Definitiva (40%)</strong>
            </div>
            <div className="note-actions">
              <input
                className="nota-input"
                type="number"
                min="0"
                max="20"
                placeholder="--"
                value={parcial}
                onChange={cambiarParcial}
                aria-label="Nota del parcial"
              />
              <button className="btn-secondary" disabled={!hayParcial}>
                Solicitar revisión
              </button>
            </div>
          </div>

          <div className="note-item">
            <div className="note-info">
              <span className={hayFinal ? "dot green" : "dot gray"}></span>
              <strong>Evaluación Final Definitiva (60%)</strong>
            </div>
            <div className="note-actions">
              <input
                className="nota-input"
                type="number"
                min="0"
                max="20"
                placeholder="--"
                value={final}
                onChange={cambiarFinal}
                aria-label="Nota del final"
              />
              <button className="btn-secondary" disabled={!hayFinal}>
                Solicitar revisión
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="card promedio-card">
        <div className="promedio-left">
          <span>Promedio final: {promedio}</span>
        </div>
        <div className="promedio-right">{mensaje()}</div>
      </div>
    </>
  );
}

export default Notas;
