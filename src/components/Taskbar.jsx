import React, { useEffect, useState } from "react";
import { CONTACT } from "../data/portfolioContext";

function formatXpTime() {
  return new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
}

export function Taskbar({
  windows,
  activeWindowId,
  startMenuOpen,
  onToggleStartMenu,
  onOpenWindow,
  onTaskbarClick,
  onLogOff,
}) {
  const [clock, setClock] = useState(formatXpTime);

  useEffect(() => {
    const timer = window.setInterval(() => setClock(formatXpTime()), 15000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <>
      {startMenuOpen && (
        <div id="xp-start-menu" className="xp-start-menu" role="menu" aria-label="Start Menu">
          {/* Top header with classic 48x48px glossy white-bordered square user avatar box */}
          <div className="xp-start-header">
            <div className="xp-start-avatar">
              <img src="./avatar.png" alt="Rithyam Pathak" width="48" height="48" />
            </div>
            <div className="xp-start-username">
              <strong>Rithyam Pathak</strong>
              <span>Backend Engineer</span>
            </div>
          </div>

          <div className="xp-start-body">
            <ul className="xp-start-col-left">
              <li>
                <button type="button" role="menuitem" onClick={() => onOpenWindow("win-profile")}>
                  About_Me.exe
                </button>
              </li>
              <li>
                <button type="button" role="menuitem" onClick={() => onOpenWindow("win-aitwin")}>
                  AI_Digital_Twin.exe
                </button>
              </li>
              <li>
                <button type="button" role="menuitem" onClick={() => onOpenWindow("win-projects")}>
                  My Projects
                </button>
              </li>
              <li>
                <button type="button" role="menuitem" onClick={() => onOpenWindow("win-resume")}>
                  Resume.pdf
                </button>
              </li>
              <li>
                <button type="button" role="menuitem" onClick={() => onOpenWindow("win-skills")}>
                  Skills
                </button>
              </li>
              <li>
                <button type="button" role="menuitem" onClick={() => onOpenWindow("win-contact")}>
                  Contact Me
                </button>
              </li>
              <li>
                <button type="button" role="menuitem" onClick={() => onOpenWindow("win-recycle")}>
                  Recycle Bin
                </button>
              </li>
            </ul>

            <ul className="xp-start-col-right">
              <li>
                <a role="menuitem" href={CONTACT.github} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
              </li>
              <li>
                <a role="menuitem" href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
              </li>
              <li>
                <a role="menuitem" href="./assets/Rithyam_Pathak_Resume.pdf" download>
                  Download Resume
                </a>
              </li>
              <li>
                <a role="menuitem" href={`mailto:${CONTACT.email}`}>
                  Email Rithyam
                </a>
              </li>
            </ul>
          </div>

          <div className="xp-start-footer">
            <button type="button" className="xp-logoff-btn" onClick={onLogOff}>
              <span aria-hidden="true">&#9111;</span>
              Log Off
            </button>
          </div>
        </div>
      )}

      <footer className="xp-taskbar" aria-label="Taskbar">
        <button
          type="button"
          id="xp-start-btn"
          className={`xp-start-btn ${startMenuOpen ? "is-open" : ""}`}
          aria-expanded={startMenuOpen}
          aria-controls="xp-start-menu"
          onClick={(e) => {
            e.stopPropagation();
            onToggleStartMenu();
          }}
        >
          <svg className="xp-flag" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path d="M2 4l9-1.5v8.5H2V4z" fill="#f25022" />
            <path d="M12.5 2.3L22 1v10h-9.5V2.3z" fill="#7fba00" />
            <path d="M2 12.5h9v8.5L2 19.5v-7z" fill="#00a4ef" />
            <path d="M12.5 12.5H22v10l-9.5-1.3v-8.7z" fill="#ffb900" />
          </svg>
          <span>start</span>
        </button>

        <div className="xp-taskbar-windows" aria-label="Open windows">
          {windows
            .filter((win) => win.isOpen)
            .map((win) => (
              <button
                key={win.id}
                type="button"
                className={`xp-task-tab ${!win.isMinimized && win.id === activeWindowId ? "is-active" : ""}`}
                onClick={() => onTaskbarClick(win.id)}
              >
                {win.title}
              </button>
            ))}
        </div>

        <div className="xp-tray" aria-label="System tray">
          <span className="xp-tray-dot" title="Online · Gurugram, IN" />
          <span className="xp-tray-clock">{clock}</span>
        </div>
      </footer>
    </>
  );
}
