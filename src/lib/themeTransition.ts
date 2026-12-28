const TRANSITION_DURATION = 620;
const TRANSITION_EASING = 'cubic-bezier(.45,0,.17,1)';

export async function revealTheme(
  button: HTMLButtonElement,
  updateTheme: () => void,
): Promise<void> {
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!document.startViewTransition || reduceMotion) {
    updateTheme();
    return;
  }

  const { left, top, width, height } = button.getBoundingClientRect();
  const centerX = left + width / 2;
  const centerY = top + height / 2;
  const radius = Math.hypot(
    Math.max(centerX, innerWidth - centerX),
    Math.max(centerY, innerHeight - centerY),
  );
  const transition = document.startViewTransition(updateTheme);

  try {
    await transition.ready;
    document.documentElement.animate(
      {
        clipPath: [
          `circle(0px at ${centerX}px ${centerY}px)`,
          `circle(${radius}px at ${centerX}px ${centerY}px)`,
        ],
      },
      {
        duration: TRANSITION_DURATION,
        easing: TRANSITION_EASING,
        pseudoElement: '::view-transition-new(root)',
      },
    );
  } catch {
    // A skipped animation does not prevent the new theme from being applied.
  }
}
