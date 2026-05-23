"use client";

import { useEffect, useRef, useState } from "react";

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function getClientX(event) {
  if ("touches" in event) {
    return event.touches[0]?.clientX ?? null;
  }

  return event.clientX;
}

export default function ResizableRightSidebar({
  width,
  minWidth = 280,
  maxWidth = 520,
  onWidthChange,
  onResizeStart,
  onResizeEnd,
  className = "",
  children,
}) {
  const dragStateRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    if (!isDragging) {
      return undefined;
    }

    const previousCursor = document.body.style.cursor;
    const previousUserSelect = document.body.style.userSelect;

    document.body.style.cursor = "col-resize";
    document.body.style.userSelect = "none";

    const handlePointerMove = (event) => {
      const clientX = getClientX(event);

      if (clientX == null || !dragStateRef.current) {
        return;
      }

      if ("touches" in event) {
        event.preventDefault();
      }

      const nextWidth = clamp(
        dragStateRef.current.startWidth + (dragStateRef.current.startX - clientX),
        minWidth,
        maxWidth
      );

      onWidthChange?.(nextWidth);
    };

    const handlePointerUp = () => {
      dragStateRef.current = null;
      setIsDragging(false);
      onResizeEnd?.();
    };

    window.addEventListener("mousemove", handlePointerMove);
    window.addEventListener("mouseup", handlePointerUp);
    window.addEventListener("touchmove", handlePointerMove, { passive: false });
    window.addEventListener("touchend", handlePointerUp);
    window.addEventListener("touchcancel", handlePointerUp);

    return () => {
      document.body.style.cursor = previousCursor;
      document.body.style.userSelect = previousUserSelect;
      window.removeEventListener("mousemove", handlePointerMove);
      window.removeEventListener("mouseup", handlePointerUp);
      window.removeEventListener("touchmove", handlePointerMove);
      window.removeEventListener("touchend", handlePointerUp);
      window.removeEventListener("touchcancel", handlePointerUp);
    };
  }, [isDragging, maxWidth, minWidth, onResizeEnd, onWidthChange]);

  const handleResizeStart = (event) => {
    const clientX = getClientX(event);

    if (clientX == null) {
      return;
    }

    dragStateRef.current = {
      startX: clientX,
      startWidth: width,
    };

    setIsDragging(true);
    onResizeStart?.();
  };

  return (
    <div
      className={`relative h-full shrink-0 overflow-visible ${className}`}
      style={{ width: `${width}px` }}
    >
      <div
        role="separator"
        aria-orientation="vertical"
        aria-label="Resize sidebar"
        onMouseDown={handleResizeStart}
        onTouchStart={handleResizeStart}
        onDoubleClick={() => onWidthChange?.(clamp(360, minWidth, maxWidth))}
        className="group absolute -left-2 top-0 z-30 h-full w-4 cursor-col-resize touch-none"
      >
        <div
          className={`absolute left-1/2 top-0 h-full -translate-x-1/2 rounded-full transition-all duration-200 ${
            isDragging
              ? "w-[3px] bg-[#2563EB]"
              : "w-[2px] bg-transparent group-hover:bg-[#B9C7E5]"
          }`}
        />
      </div>

      <div className="h-full overflow-hidden rounded-l-[32px] border border-[#E6ECF5] bg-white shadow-[0_18px_44px_rgba(15,23,42,0.08)]">
        {children}
      </div>
    </div>
  );
}
