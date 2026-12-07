const dias = ["L", "M", "Mi"];
const nombresDias = ["lunes", "martes", "miércoles"];
const simbolos = { presente: "✓", tardanza: "!", falta: "✕" };

function Asistencia({ estudiantes, cambiarAsistencia, restablecer }) {
  const todas = estudiantes.flatMap((e) => e.dias);
  const presentes = todas.filter((d) => d === "presente").length;
  const tardanzas = todas.filter((d) => d === "tardanza").length;
  const faltas = todas.filter((d) => d === "falta").length;

  return (
    <>
      <div className="asistencia-barra">
        <div className="leyenda">
          <span className="leyenda-item">
            <span className="circulo presente chico">{simbolos.presente}</span> Presente: {presentes}
          </span>
          <span className="leyenda-item">
            <span className="circulo tardanza chico">{simbolos.tardanza}</span> Tardanza: {tardanzas}
          </span>
          <span className="leyenda-item">
            <span className="circulo falta chico">{simbolos.falta}</span> Falta: {faltas}
          </span>
        </div>
        <button className="btn-secondary" onClick={restablecer}>
          Restablecer
        </button>
      </div>

      <p className="ayuda-asistencia">
        Haz clic en un círculo para cambiar: presente, tardanza, falta.
      </p>

      <div className="card card-tabla">
        <table className="tabla-asistencia">
          <thead>
            <tr>
              <th>Estado</th>
              <th>Docente</th>
              {dias.map((d) => (
                <th key={d} className="dia">
                  {d}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr className="fila-docente">
              <td></td>
              <td>Enrique Arturo Estolar Sirlupu</td>
              {dias.map((d) => (
                <td key={d} className="dia"></td>
              ))}
            </tr>
            <tr className="fila-titulo">
              <td colSpan={2}>Estudiantes</td>
              <td colSpan={dias.length}></td>
            </tr>
            {estudiantes.map((est) => (
              <tr key={est.id}>
                <td>Activo</td>
                <td>{est.nombre}</td>
                {est.dias.map((estado, i) => (
                  <td key={i} className="dia">
                    <button
                      className={`circulo ${estado}`}
                      onClick={() => cambiarAsistencia(est.id, i)}
                      aria-label={`${est.nombre} ${nombresDias[i]}: ${estado}`}
                      title={estado}
                    >
                      {simbolos[estado]}
                    </button>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default Asistencia;
