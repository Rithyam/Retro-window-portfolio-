import React, { createContext, useCallback, useContext, useRef, useState } from "react";

const WindowManagerContext = createContext(null);

const INITIAL_WINDOWS = [
  {
    id: "win-profile",
    title: "About_Me.exe — Profile_Photo.jpg",
    windowClass: "xp-window-profile",
    defaultWidth: 320,
    isOpen: true,
    isMinimized: false,
    isMaximized: false,
    zIndex: 31,
    position: { x: 20, y: 20 },
  },
  {
    id: "win-aitwin",
    title: "AI_Digital_Twin.exe",
    windowClass: "xp-window-aitwin",
    defaultWidth: 480,
    isOpen: true,
    isMinimized: false,
    isMaximized: false,
    zIndex: 32,
    position: { x: 360, y: 24 },
  },
  {
    id: "win-projects",
    title: "My Projects",
    windowClass: "xp-window-projects",
    defaultWidth: 520,
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 30,
    position: { x: 240, y: 40 },
  },
  {
    id: "win-resume",
    title: "Resume.pdf — Adobe Reader",
    windowClass: "xp-window-resume",
    defaultWidth: 560,
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 29,
    position: { x: 160, y: 48 },
  },
  {
    id: "win-skills",
    title: "Skills Properties",
    windowClass: "xp-window-skills",
    defaultWidth: 450,
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 28,
    position: { x: 260, y: 80 },
  },
  {
    id: "win-contact",
    title: "Contact Me — System Dialog",
    windowClass: "xp-window-contact",
    defaultWidth: 450,
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 27,
    position: { x: 300, y: 72 },
  },
  {
    id: "win-recycle",
    title: "Recycle Bin",
    windowClass: "xp-window-recycle",
    defaultWidth: 440,
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 26,
    position: { x: 220, y: 110 },
  },
];

export function WindowManagerProvider({ children }) {
  const desktopRef = useRef(null);
  const topZRef = useRef(32);

  const [windows, setWindows] = useState(INITIAL_WINDOWS);
  const [activeWindowId, setActiveWindowId] = useState("win-aitwin");
  const [startMenuOpen, setStartMenuOpen] = useState(false);
  const [loggedOff, setLoggedOff] = useState(false);

  const clampPosition = useCallback((winWidth, x, y) => {
    const container = desktopRef.current;
    if (!container) return { x, y };
    const maxX = Math.max(8, container.clientWidth - winWidth - 8);
    const maxY = Math.max(8, container.clientHeight - 52);
    return {
      x: Math.min(Math.max(8, x), maxX),
      y: Math.min(Math.max(8, y), maxY),
    };
  }, []);

  const focusWindow = useCallback((id) => {
    topZRef.current += 1;
    const nextZ = topZRef.current;
    setActiveWindowId(id);
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, zIndex: nextZ } : w)));
  }, []);

  const openWindow = useCallback(
    (id) => {
      topZRef.current += 1;
      const nextZ = topZRef.current;
      setActiveWindowId(id);
      setStartMenuOpen(false);
      setWindows((prev) =>
        prev.map((w) =>
          w.id === id
            ? {
                ...w,
                isOpen: true,
                isMinimized: false,
                zIndex: nextZ,
                position: clampPosition(w.defaultWidth, w.position.x, w.position.y),
              }
            : w
        )
      );
    },
    [clampPosition]
  );

  const closeWindow = useCallback((id) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, isOpen: false, isMinimized: false, isMaximized: false } : w))
    );
    setActiveWindowId((prev) => (prev === id ? "" : prev));
  }, []);

  const minimizeWindow = useCallback((id) => {
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, isMinimized: true } : w)));
    setActiveWindowId((prev) => (prev === id ? "" : prev));
  }, []);

  const toggleMaximizeWindow = useCallback((id) => {
    topZRef.current += 1;
    const nextZ = topZRef.current;
    setActiveWindowId(id);
    setWindows((prev) =>
      prev.map((w) =>
        w.id === id ? { ...w, isMaximized: !w.isMaximized, zIndex: nextZ } : w
      )
    );
  }, []);

  const moveWindow = useCallback(
    (id, nextX, nextY) => {
      setWindows((prev) =>
        prev.map((w) =>
          w.id === id
            ? { ...w, position: clampPosition(w.defaultWidth, nextX, nextY) }
            : w
        )
      );
    },
    [clampPosition]
  );

  const handleTaskbarClick = useCallback(
    (id) => {
      const target = windows.find((w) => w.id === id);
      if (!target) return;
      if (target.isMinimized) {
        openWindow(id);
      } else if (activeWindowId === id) {
        minimizeWindow(id);
      } else {
        focusWindow(id);
      }
    },
    [windows, activeWindowId, openWindow, minimizeWindow, focusWindow]
  );

  return (
    <WindowManagerContext.Provider
      value={{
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
      }}
    >
      {children}
    </WindowManagerContext.Provider>
  );
}

export function useWindowManager() {
  const ctx = useContext(WindowManagerContext);
  if (!ctx) {
    throw new Error("useWindowManager must be used within a WindowManagerProvider");
  }
  return ctx;
}
