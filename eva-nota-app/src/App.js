import { useState, useEffect } from "react";
import "./App.css";
import TopBar from "./components/TopBar";
import Notas from "./components/Notas";
import Asistencia from "./components/Asistencia";

function Icono({ children }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      {children}
    </svg>
  );
}

const iconoLibro = (
  <Icono>
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
  </Icono>
);

const iconoDocumento = (
  <Icono>
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="16" y1="13" x2="8" y2="13" />
    <line x1="16" y1="17" x2="8" y2="17" />
  </Icono>
);

const opciones = [
  {
    id: "inicio",
    texto: "Inicio",
    icono: (
      <Icono>
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </Icono>
    ),
  },
  { id: "unidades", texto: "Mis unidades didácticas", icono: iconoLibro },
  {
    id: "biblioteca",
    texto: "Biblioteca",
    icono: (
      <Icono>
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
      </Icono>
    ),
  },
  {
    id: "pagos",
    texto: "Pagos",
    icono: (
      <Icono>
        <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
        <line x1="1" y1="10" x2="23" y2="10" />
      </Icono>
    ),
  },
  { id: "tramites", texto: "Trámites", icono: iconoDocumento },
  {
    id: "empleabilidad",
    texto: "Empleabilidad",
    icono: (
      <Icono>
        <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      </Icono>
    ),
  },
  {
    id: "beneficios",
    texto: "Beneficios",
    icono: (
      <Icono>
        <circle cx="12" cy="12" r="10" />
        <path d="M12 8v8" />
        <path d="M8 12h8" />
      </Icono>
    ),
  },
  { id: "guia", texto: "Guía del estudiante", icono: iconoDocumento },
  {
    id: "encuestas",
    texto: "Encuestas",
    icono: (
      <Icono>
        <line x1="18" y1="20" x2="18" y2="10" />
        <line x1="12" y1="20" x2="12" y2="4" />
        <line x1="6" y1="20" x2="6" y2="14" />
      </Icono>
    ),
  },
];

const pestanas = [
  { id: "curso", texto: "Clases" },
  { id: "notas", texto: "Notas" },
  { id: "asistencia", texto: "Asistencia" },
  { id: "contactos", texto: "Contactos" },
  { id: "informacion", texto: "Información" },
];

const estudiantesIniciales = [
  { id: 1, nombre: "Yhordan Yaja Chanpi", dias: ["presente", "presente", "presente"] },
  { id: 2, nombre: "Jhoan Fabian Cisneros", dias: ["presente", "presente", "presente"] },
  { id: 3, nombre: "Sebastian Tito Bautista", dias: ["presente", "presente", "presente"] },
];

const ordenAsistencia = ["presente", "tardanza", "falta"];

function App() {
  const [pagina, setPagina] = useState("inicio");
  const [modoOscuro, setModoOscuro] = useState(() => localStorage.getItem("modoOscuro") === "true");
  const [notaParcial, setNotaParcial] = useState(17);
  const [notaFinal, setNotaFinal] = useState("");
  const [estudiantes, setEstudiantes] = useState(() => {
    const guardado = localStorage.getItem("asistencias");
    return guardado ? JSON.parse(guardado) : estudiantesIniciales;
  });
  const [feriado, setFeriado] = useState(null);
  const [cargandoFeriado, setCargandoFeriado] = useState(true);
  const [errorFeriado, setErrorFeriado] = useState(false);

  useEffect(() => {
    if (modoOscuro) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
    localStorage.setItem("modoOscuro", modoOscuro);
  }, [modoOscuro]);

  useEffect(() => {
    localStorage.setItem("asistencias", JSON.stringify(estudiantes));
  }, [estudiantes]);

  useEffect(() => {
    const hoy = new Date();
    const fechaHoy = hoy.toLocaleDateString("en-CA");

    fetch(`https://date.nager.at/api/v3/PublicHolidays/${hoy.getFullYear()}/PE`)
      .then((res) => res.json())
      .then((datos) => {
        const proximo = datos.find((f) => f.date >= fechaHoy);
        setFeriado(proximo || null);
        setCargandoFeriado(false);
      })
      .catch(() => {
        setErrorFeriado(true);
        setCargandoFeriado(false);
      });
  }, []);

  function cambiarPagina(nueva) {
    setPagina(nueva);
  }

  function cambiarModo() {
    setModoOscuro(!modoOscuro);
  }

  function cambiarParcial(e) {
    const valor = e.target.value;
    if (valor === "") {
      setNotaParcial("");
    } else {
      setNotaParcial(Math.min(20, Math.max(0, Number(valor))));
    }
  }

  function cambiarFinal(e) {
    const valor = e.target.value;
    if (valor === "") {
      setNotaFinal("");
    } else {
      setNotaFinal(Math.min(20, Math.max(0, Number(valor))));
    }
  }

  function cambiarAsistencia(idEstudiante, indiceDia) {
    const nuevos = estudiantes.map((est) => {
      if (est.id !== idEstudiante) return est;
      const dias = est.dias.map((estado, i) => {
        if (i !== indiceDia) return estado;
        return ordenAsistencia[(ordenAsistencia.indexOf(estado) + 1) % ordenAsistencia.length];
      });
      return { ...est, dias };
    });
    setEstudiantes(nuevos);
  }

  function restablecerAsistencias() {
    setEstudiantes(estudiantesIniciales);
  }

  function estaActivo(id) {
    if (id === "inicio") return pagina === "inicio";
    if (id === "unidades") return ["unidades", "curso", "notas", "asistencia"].includes(pagina);
    return false;
  }

  function elegirOpcion(id) {
    if (id === "inicio" || id === "unidades") {
      cambiarPagina(id);
    }
  }

  function elegirPestana(id) {
    if (id === "curso" || id === "notas" || id === "asistencia") {
      cambiarPagina(id);
    }
  }

  function sidebar() {
    return (
      <aside className="sidebar">
        <div className="sidebar-header">
          <h1 className="logo">EVA</h1>
          <p className="logo-subtitle">Espacio virtual de aprendizaje</p>
        </div>

        <nav className="sidebar-nav">
          {opciones.map((op) => (
            <button
              key={op.id}
              className={estaActivo(op.id) ? "nav-item active" : "nav-item"}
              onClick={() => elegirOpcion(op.id)}
            >
              <span className="nav-icon">{op.icono}</span>
              <span className="nav-label">{op.texto}</span>
            </button>
          ))}
        </nav>

        <button className="btn-asistencias" onClick={() => cambiarPagina("asistencia")}>
          ASISTENCIAS
        </button>

        <div className="sidebar-footer">
          <p>EVA · Portal del estudiante</p>
          <p>Tu aprendizaje, en un solo lugar.</p>
        </div>
      </aside>
    );
  }

  function cabeceraCurso(actual) {
    const pestana = pestanas.find((p) => p.id === actual);

    return (
      <>
        <div className="breadcrumb">
          Mis unidades didácticas / Desarrollo de Interfaces 2 / {pestana.texto}
        </div>

        <div className="page-header">
          <h1>Desarrollo de Interfaces 2</h1>
          <p className="subtitle">Desarrollo de Sistemas de Información - Eest</p>
        </div>

        <div className="progress-section">
          <div className="progress-info">
            <span>Actualmente estás en la semana 9 de 12</span>
            <span className="progress-percent">75%</span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: "75%" }}></div>
          </div>
        </div>

        <div className="tabs course-tabs">
          {pestanas.map((p) => (
            <button
              key={p.id}
              className={p.id === actual ? "tab active" : "tab"}
              onClick={() => elegirPestana(p.id)}
            >
              {p.texto}
            </button>
          ))}
        </div>
      </>
    );
  }

  function textoFeriado() {
    if (cargandoFeriado) return "Cargando próximo feriado...";
    if (errorFeriado) return "No se pudo cargar el próximo feriado.";
    if (!feriado) return "No quedan más feriados este año.";
    const fecha = new Date(feriado.date + "T00:00:00").toLocaleDateString("es-PE", {
      day: "numeric",
      month: "long",
    });
    return `${feriado.localName} - ${fecha}`;
  }

  return (
    <div className="app-container">
      {sidebar()}

      <div className="content-area">
        {pagina === "inicio" && (
          <>
            <TopBar titulo="Inicio" modoOscuro={modoOscuro} cambiarModo={cambiarModo} />
            <main className="main-content">
              <div className="welcome-section">
                <h1>Hola, estudiante</h1>
                <p className="subtitle">Tu aprendizaje, organizado. Continúa donde lo dejaste.</p>
              </div>

              <div className="card academic-space">
                <span className="card-label">TU ESPACIO ACADÉMICO</span>
                <h3>Un lugar para tus clases, avances y calificaciones.</h3>
                <p>Enfócate en lo que viene. Nosotros te ayudamos a seguir tu progreso.</p>
                <div className="tabs">
                  <button className="tab active">Mis clases</button>
                  <button className="tab">Mi horario</button>
                </div>
              </div>

              <div className="card rest-card">
                <span className="badge">HOY</span>
                <h3>¡Relájate, toma un descanso!</h3>
                <p>Aún no hay clases por asistir.</p>
                <p className="hint">Puedes consultar tus unidades didácticas desde la barra lateral.</p>
              </div>

              <div className="card pending-card">
                <h3>Mis pendientes</h3>
                <div className="pending-item">
                  <span className="badge warning">RECORDATORIO</span>
                  <div className="pending-content">
                    <strong>¿Entregaste tu tarea?</strong>
                    <p>
                      Revisa tus entregas de Desarrollo Profesional del Desarrollo de Sistemas de
                      Información - Eest.
                    </p>
                    <span className="due">Vence el 23.11.26 · Obligatoria</span>
                  </div>
                </div>
                <div className="pending-item">
                  <span className="badge info">FERIADO</span>
                  <div className="pending-content">
                    <strong>Próximo feriado</strong>
                    <p>{textoFeriado()}</p>
                  </div>
                </div>
              </div>

              <p className="footer-text">Menos distracciones. Más foco en tu aprendizaje.</p>
            </main>
          </>
        )}

        {pagina === "unidades" && (
          <>
            <TopBar titulo="Mis unidades didácticas" modoOscuro={modoOscuro} cambiarModo={cambiarModo} />
            <main className="main-content">
              <div className="page-header">
                <h1>Mis unidades didácticas</h1>
                <p className="subtitle">Consulta tu curso y sigue tu progreso académico.</p>
              </div>

              <div className="tabs">
                <button className="tab active">Programa de estudios</button>
                <button className="tab">Formación continua</button>
              </div>

              <div className="section-header">
                <h3>Desarrollo de Sistemas de Información - Eest</h3>
                <p>Tercer período académico · 1 unidad didáctica</p>
              </div>

              <div className="card course-card">
                <div className="course-badge">TERCER PERÍODO ACADÉMICO</div>
                <h2>Desarrollo de Interfaces 2</h2>
                <p className="docente">Docente de la unidad didáctica</p>
                <div className="course-meta">
                  <span>Desarrollo de Sistemas de Información - Eest</span>
                  <span>Clase presencial · Semana 9 de 12</span>
                </div>
                <button className="btn-primary" onClick={() => cambiarPagina("curso")}>
                  Entrar al curso
                </button>
              </div>

              <div className="card info-card purple">
                <h4>Tu avance, siempre a la vista</h4>
                <p>Dentro del curso encontrarás tus clases y la sección de Notas.</p>
              </div>
            </main>
          </>
        )}

        {pagina === "curso" && (
          <>
            <TopBar titulo="Desarrollo de Interfaces 2" modoOscuro={modoOscuro} cambiarModo={cambiarModo} />
            <main className="main-content">
              {cabeceraCurso("curso")}

              <div className="card unit-card">
                <span className="card-label">TU UNIDAD DIDÁCTICA</span>
                <h2>Diseña experiencias que funcionan.</h2>
                <p>
                  De la interacción a la implementación: crea interfaces intuitivas, accesibles y
                  centradas en las personas.
                </p>
                <div className="block-tabs">
                  <button className="block-tab">Presentación</button>
                  <button className="block-tab">Bloque 1</button>
                  <button className="block-tab">Evaluación Parcial</button>
                  <button className="block-tab">Bloque 2</button>
                  <button className="block-tab">Evaluación Final</button>
                </div>
              </div>

              <div className="info-sections">
                <div className="info-block">
                  <h3>¿En qué consiste la unidad didáctica?</h3>
                  <p>
                    En la era de la transformación digital, la interacción entre las personas y la
                    tecnología define el éxito de productos y servicios. En esta unidad aprenderás
                    técnicas avanzadas para diseñar y desarrollar interfaces funcionales para
                    aplicaciones web y móviles.
                  </p>
                </div>
                <div className="info-block">
                  <h3>¿Qué serás capaz de hacer al finalizar?</h3>
                  <p>
                    Desarrollar interfaces intuitivas y funcionales aplicando principios de
                    usabilidad y experiencia de usuario. Utilizar herramientas de prototipado y
                    React para gestionar el estado e integrar APIs con actualización de datos en
                    tiempo real.
                  </p>
                </div>
              </div>

              <div className="card info-card purple">
                <p>
                  Tu esfuerzo, en perspectiva. Consulta tu acumulado y explora escenarios en la
                  pestaña Notas.
                </p>
              </div>
            </main>
          </>
        )}

        {pagina === "notas" && (
          <>
            <TopBar titulo="Desarrollo de Interfaces 2" modoOscuro={modoOscuro} cambiarModo={cambiarModo} />
            <main className="main-content">
              {cabeceraCurso("notas")}
              <Notas
                parcial={notaParcial}
                final={notaFinal}
                cambiarParcial={cambiarParcial}
                cambiarFinal={cambiarFinal}
              />
            </main>
          </>
        )}

        {pagina === "asistencia" && (
          <>
            <TopBar titulo="Desarrollo de Interfaces 2" modoOscuro={modoOscuro} cambiarModo={cambiarModo} />
            <main className="main-content">
              {cabeceraCurso("asistencia")}
              <Asistencia
                estudiantes={estudiantes}
                cambiarAsistencia={cambiarAsistencia}
                restablecer={restablecerAsistencias}
              />
            </main>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
