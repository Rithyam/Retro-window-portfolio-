import React, { useEffect, useState } from "react";
import { AiTwinMessenger } from "./components/AiTwinMessenger";
import { ContactWindow } from "./components/ContactWindow";
import { DesktopIcons } from "./components/DesktopIcons";
import { ProfileWindow } from "./components/ProfileWindow";
import { ProjectsWindow } from "./components/ProjectsWindow";
import { RecycleBinWindow } from "./components/RecycleBinWindow";
import { ResumeWindow } from "./components/ResumeWindow";
import { SkillsWindow } from "./components/SkillsWindow";
import { Taskbar } from "./components/Taskbar";
import { WindowFrame } from "./components/WindowFrame";
import { WindowManagerProvider, useWindowManager } from "./context/WindowManagerContext";

function DesktopShell() {
  const {
    desktopRef,
    windows,
    activeWindowId,
    startMenuOpen,
    setStartMenuOpen,
    loggedOff,
    setLoggedOff,
    focusWindow,
    openWindow,
    closeWindow,
    minimizeWindow,
    toggleMaximizeWindow,
    moveWindow,
    handleTaskbarClick,
  } = useWindowManager();

  const [isDesktop, setIsDesktop] = useState(() => window.innerWidth > 860);

  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth > 860);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (!startMenuOpen) return;
    const close = (e) => {
      if (!e.target.closest("#xp-start-menu") && !e.target.closest("#xp-start-btn")) {
        setStartMenuOpen(false);
      }
    };
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, [startMenuOpen, setStartMenuOpen]);

  const renderWindowContent = (id) => {
    switch (id) {
      case "win-profile":
        return <ProfileWindow onOpenWindow={openWindow} />;
      case "win-aitwin":
        return <AiTwinMessenger />;
      case "win-projects":
        return <ProjectsWindow />;
      case "win-resume":
        return <ResumeWindow />;
      case "win-skills":
        return <SkillsWindow />;
      case "win-contact":
        return <ContactWindow onClose={() => closeWindow("win-contact")} />;
      case "win-recycle":
        return <RecycleBinWindow />;
      default:
        return null;
    }
  };

  if (loggedOff) {
    return (
      <div className="xp-welcome-screen">
        <div className="xp-welcome-bar xp-welcome-top" />
        <div className="xp-welcome-center">
          <div className="xp-welcome-left">
            <p className="xp-welcome-logo">Windows XP</p>
            <p className="xp-welcome-sub">To begin, click your user name</p>
          </div>
          <div className="xp-welcome-divider" />
          <button type="button" className="xp-welcome-user" onClick={() => setLoggedOff(false)}>
            <span className="xp-welcome-avatar">
              <img src="./avatar.png" alt="Rithyam Pathak" width="64" height="64" />
            </span>
            <span className="xp-welcome-name">
              <strong>Rithyam Pathak</strong>
              <span>Backend Engineer</span>
            </span>
          </button>
        </div>
        <div className="xp-welcome-bar xp-welcome-bottom" />
      </div>
    );
  }

  return (
    <div className="xp-shell">
      <a className="skip-link" href="#desktop">
        Skip to desktop
      </a>

      <main
        id="desktop"
        ref={desktopRef}
        className="xp-desktop"
        style={{ backgroundImage: 'url("./assets/bliss-wallpaper.jpg")' }}
        tabIndex={-1}
      >
        <DesktopIcons onOpenWindow={openWindow} />

        {windows.map((win) => (
          <WindowFrame
            key={win.id}
            id={win.id}
            title={win.title}
            windowClass={win.windowClass}
            isOpen={win.isOpen}
            isMinimized={win.isMinimized}
            isMaximized={win.isMaximized}
            isActive={activeWindowId === win.id}
            zIndex={win.zIndex}
            position={win.position}
            isDesktop={isDesktop}
            onFocus={focusWindow}
            onClose={closeWindow}
            onMinimize={minimizeWindow}
            onToggleMaximize={toggleMaximizeWindow}
            onMove={moveWindow}
          >
            {renderWindowContent(win.id)}
          </WindowFrame>
        ))}
      </main>

      <Taskbar
        windows={windows}
        activeWindowId={activeWindowId}
        startMenuOpen={startMenuOpen}
        onToggleStartMenu={() => setStartMenuOpen((prev) => !prev)}
        onOpenWindow={openWindow}
        onTaskbarClick={handleTaskbarClick}
        onLogOff={() => {
          setStartMenuOpen(false);
          setLoggedOff(true);
        }}
      />
    </div>
  );
}

export default function App() {
  return (
    <WindowManagerProvider>
      <DesktopShell />
    </WindowManagerProvider>
  );
}
