export type Device = "iphone" | "ipad" | "duo" | "mac-window" | "mac-wide";

// Écrans en points. Rayons ajustés sur les masques d'écran du simulateur (écart
// moyen sous 0,2 pt) : iPhone 17, iPad Pro 11", iPhone Duo ouvert.
// Fenêtres Mac : rayon un peu plus large que le vrai, pour masquer le fond de la
// capture dans les coins des vidéos.
const SCREENS: Record<
  Device,
  { width: number; height: number; radius: number }
> = {
  iphone: { width: 402, height: 874, radius: 62.6 },
  ipad: { width: 1210, height: 834, radius: 30.5 },
  duo: { width: 951, height: 669, radius: 54 },
  "mac-window": { width: 1144, height: 832, radius: 22 },
  "mac-wide": { width: 1280, height: 720, radius: 24.6 },
};

// Équivalent du « corner smoothing » 60 de Figma.
const SMOOTHING = 0.6;
const STEPS = 12;

type Point = [x: number, y: number];

/** Coin haut droit (origine au coin), du bord haut vers le bord droit. */
function smoothCorner(radius: number): Point[] {
  const length = (1 + SMOOTHING) * radius;
  const angle = (Math.PI / 4) * SMOOTHING;
  const c = radius * Math.tan(angle / 2) * Math.cos(angle);
  const d = c * Math.tan(angle);
  const arc = Math.SQRT2 * radius * Math.sin(Math.PI / 4 - angle);
  const b = (length - arc - c - d) / 3;

  const ease: Point[] = Array.from({ length: STEPS }, (_, i) => {
    const t = i / STEPS;
    const x =
      3 * (1 - t) ** 2 * t * 2 * b +
      3 * (1 - t) * t ** 2 * 3 * b +
      t ** 3 * (3 * b + c);
    return [x - length, t ** 3 * d];
  });
  const middle: Point[] = Array.from({ length: STEPS + 1 }, (_, i) => {
    const a = angle + (i / STEPS) * (Math.PI / 2 - 2 * angle);
    return [radius * (Math.sin(a) - 1), radius * (1 - Math.cos(a))];
  });
  const mirrored = ease.map(([x, y]): Point => [-y, -x]).reverse();
  return [...ease, ...middle, ...mirrored];
}

/** Contour de l'écran en % de sa largeur et de sa hauteur. */
export function screenOutline(device: Device): Point[] {
  const { width, height, radius } = SCREENS[device];
  const topRight = smoothCorner(radius).map(([x, y]): Point => [width + x, y]);
  const right = [
    ...topRight,
    ...topRight.map(([x, y]): Point => [x, height - y]).reverse(),
  ];
  return [
    ...right,
    ...right.map(([x, y]): Point => [width - x, y]).reverse(),
  ].map(([x, y]) => [(x / width) * 100, (y / height) * 100]);
}

/**
 * `clip-path` aux coins de l'appareil. `box` place l'écran dans un élément
 * plus grand (en % de cet élément).
 */
export function screenClipPath(
  device: Device,
  box = { x: 0, y: 0, width: 100, height: 100 },
) {
  const points = screenOutline(device).map(
    ([x, y]) =>
      `${(box.x + (x * box.width) / 100).toFixed(2)}% ${(box.y + (y * box.height) / 100).toFixed(2)}%`,
  );
  return `polygon(${points.join(",")})`;
}
