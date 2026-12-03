import React, { useEffect, useState } from "react";

export function MenuBar({ onOpenWindow }) {
  const [clock, setClock] = useState(() => {
    const now = new Date();
    return `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
  });

  useEffect(() => {
    const timer = window.setInterval(() => {
      const now = new Date();
      setClock(`${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`);
    }, 30000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <header className="os-menubar" aria-label="System menu bar">
      <div className="menubar-left">
        <span className="os-logo" aria-hidden="true">&#9733;</span>
        <span className="os-title">RithyamOS &rsquo;95</span>
        <span className="menubar-divider" aria-hidden="true">|</span>
        <nav className="menubar-nav" aria-label="Quick window launcher">
          <button type="button" className="menu-btn" onClick={() => onOpenWindow("win-profile")}>Profile.png</button>
          <button type="button" className="menu-btn" onClick={() => onOpenWindow("win-projects")}>Projects</button>
          <button type="button" className="menu-btn" onClick={() => onOpenWindow("win-resume")}>Resume</button>
          <button type="button" className="menu-btn" onClick={() => onOpenWindow("win-contact")}>Contact</button>
        </nav>
      </div>
      <div className="menubar-right">
        <span className="status-pill">
          <span className="status-dot" aria-hidden="true" />
          Open to Backend Roles
        </span>
        <span className="menubar-clock">{clock}</span>
      </div>
    </header>
  );
}
