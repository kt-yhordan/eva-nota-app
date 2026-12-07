function Icono({ children, size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      {children}
    </svg>
  );
}

function TopBar({ titulo, modoOscuro, cambiarModo }) {
  return (
    <header className="top-bar">
      <div className="top-bar-left">
        <h2 className="page-title">{titulo}</h2>
      </div>
      <div className="top-bar-right">
        <button className="icon-btn" title="Ayuda" aria-label="Ayuda">
          <Icono>
            <circle cx="12" cy="12" r="10" />
            <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
            <line x1="12" y1="17" x2="12.01" y2="17" />
          </Icono>
        </button>
        <button className="icon-btn" title="Notificaciones" aria-label="Notificaciones">
          <Icono>
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
            <path d="M13.73 21a2 2 0 0 1-3.46 0" />
          </Icono>
        </button>
        <button
          className={modoOscuro ? "icon-btn active" : "icon-btn"}
          onClick={cambiarModo}
          title="Modo oscuro"
          aria-label="Modo oscuro"
        >
          <Icono>
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
            <circle cx="12" cy="12" r="3" />
          </Icono>
        </button>
        <button className="user-btn">
          <Icono size={18}>
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </Icono>
          <span>Estudiante</span>
        </button>
      </div>
    </header>
  );
}

export default TopBar;
