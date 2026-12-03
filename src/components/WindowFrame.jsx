import React, { useRef } from "react";
import Draggable from "react-draggable";

export function WindowFrame({
  id,
  title,
  windowClass,
  isOpen,
  isMinimized,
  isMaximized,
  isActive,
  zIndex,
  position,
  isDesktop,
  onFocus,
  onClose,
  onMinimize,
  onToggleMaximize,
  onMove,
  children,
}) {
  const nodeRef = useRef(null);

  if (!isOpen || isMinimized) {
    return null;
  }

  const windowContent = (
    <section
      ref={nodeRef}
      id={id}
      className={`xp-window ${windowClass} ${isActive ? "is-active" : "is-inactive"} ${
        isMaximized ? "is-maximized" : ""
      }`}
      style={{ zIndex }}
      aria-label={title}
      onMouseDown={() => onFocus(id)}
    >
      <div className="xp-titlebar" onDoubleClick={() => isDesktop && onToggleMaximize(id)}>
        <div className="xp-titlebar-left">
          <h2 className="xp-title-text">{title}</h2>
        </div>
        <div className="xp-window-controls">
          <button
            type="button"
            className="xp-win-btn xp-btn-min"
            onClick={(e) => {
              e.stopPropagation();
              onMinimize(id);
            }}
            aria-label={`Minimize ${title}`}
            title="Minimize"
          >
            <span aria-hidden="true">_</span>
          </button>
          <button
            type="button"
            className="xp-win-btn xp-btn-max"
            onClick={(e) => {
              e.stopPropagation();
              onToggleMaximize(id);
            }}
            aria-label={isMaximized ? `Restore ${title}` : `Maximize ${title}`}
            title={isMaximized ? "Restore" : "Maximize"}
          >
            <span aria-hidden="true">&#9633;</span>
          </button>
          <button
            type="button"
            className="xp-win-btn xp-btn-close"
            onClick={(e) => {
              e.stopPropagation();
              onClose(id);
            }}
            aria-label={`Close ${title}`}
            title="Close"
          >
            <span aria-hidden="true">&times;</span>
          </button>
        </div>
      </div>
      <div className="xp-window-body">{children}</div>
    </section>
  );

  if (!isDesktop || isMaximized) {
    return windowContent;
  }

  return (
    <Draggable
      nodeRef={nodeRef}
      handle=".xp-titlebar"
      cancel=".xp-win-btn"
      bounds="parent"
      position={position}
      onStart={() => onFocus(id)}
      onStop={(_, data) => onMove(id, data.x, data.y)}
    >
      {windowContent}
    </Draggable>
  );
}
