import { useRef } from 'react';
import { clampWindowPosition } from '../window-manager/windowPosition.js';

// RF05: drag a window by its title bar with mouse, pen or touch. Optional by design:
// nothing in the portfolio requires dragging.
export function useWindowDrag({ isEnabled, position, onMove, windowRef }) {
  const dragStart = useRef(null);

  function handlePointerDown(event) {
    const isPrimaryButton = event.button === 0;
    const startsOnControl = event.target.closest('button');
    if (!isEnabled || !isPrimaryButton || startsOnControl) return;
    dragStart.current = { pointerX: event.clientX, pointerY: event.clientY, position };
    event.currentTarget.setPointerCapture?.(event.pointerId);
  }

  function handlePointerMove(event) {
    if (!dragStart.current) return;
    const { pointerX, pointerY, position: startPosition } = dragStart.current;
    const desiredPosition = {
      x: startPosition.x + event.clientX - pointerX,
      y: startPosition.y + event.clientY - pointerY,
    };
    onMove(clampWindowPosition(desiredPosition, measureDragArea(windowRef.current)));
  }

  function handlePointerEnd() {
    dragStart.current = null;
  }

  return {
    onPointerDown: handlePointerDown,
    onPointerMove: handlePointerMove,
    onPointerUp: handlePointerEnd,
    onPointerCancel: handlePointerEnd,
  };
}

function measureDragArea(windowElement) {
  const area = windowElement.offsetParent ?? document.body;
  return { windowWidth: windowElement.offsetWidth, areaWidth: area.clientWidth, areaHeight: area.clientHeight };
}
