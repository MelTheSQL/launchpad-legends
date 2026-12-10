// src/hooks/useSkitteringRoach.ts
import { useEffect } from 'react';
export function triggerSkitteringRoach() {
  const bug = document.createElement('div');
  bug.innerText = '🪳';
  bug.style.position = 'fixed';
  bug.style.top = `${15 + Math.floor(Math.random() * 35)}%`;
  bug.style.left = '8%';
  bug.style.fontSize = '24px';
  bug.style.zIndex = '9999';
  bug.style.transition = 'all 1.5s linear';
  bug.style.transform = 'rotate(45deg)';
  bug.style.pointerEvents = 'none';

  document.body.appendChild(bug);

  setTimeout(() => {
    bug.style.top = `${55 + Math.floor(Math.random() * 30)}%`;
    bug.style.left = '88%';
    bug.style.opacity = '0';
  }, 50);

  setTimeout(() => {
    bug.remove();
  }, 1600);
}

export function useSkitteringRoach(enabled = true) {
  useEffect(() => {
    if (!enabled) return;
    const interval = setInterval(() => {
      if (Math.random() < 0.25) {
        triggerSkitteringRoach();
      }
    }, 45000);

    return () => clearInterval(interval);
  }, [enabled]);
}