"use client";

export default function UniversalSidebarShell({
  placement = "panel",
  desktopWidth = 311,
  rightOffset = "var(--search-feed-side-padding, 24px)",
  topOffset = 105,
  fillHeight = false,
  outerClassName = "",
  surfaceClassName = "",
  children,
}) {
  const surface = (
    <div
      className={`relative h-full w-full min-w-0 overflow-hidden ${surfaceClassName}`}
    >
      {children}
    </div>
  );

  if (placement === "inline") {
    return (
      <aside
        className={`hidden self-start min-[1320px]:block min-[1320px]:shrink-0 ${outerClassName}`}
        style={{ width: `${desktopWidth}px` }}
      >
        <div
          className={`min-[1320px]:fixed min-[1320px]:z-30 ${
            fillHeight ? "min-[1320px]:h-[calc(100vh-129px)]" : ""
          }`}
          style={{
            top: `${topOffset}px`,
            right: rightOffset,
            width: `${desktopWidth}px`,
          }}
        >
          {surface}
        </div>
      </aside>
    );
  }

  return (
    <div
      className={`flex h-full w-full min-w-0 flex-col overflow-hidden ${outerClassName}`}
    >
      {surface}
    </div>
  );
}
