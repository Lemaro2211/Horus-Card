// Colour conversion exactly as on the HORUS LED ring (ESPHome's ESPHSVColor::to_rgb,
// based on FastLED's "rainbow" HSV). Hue and saturation are 0-255 like the
// number entities, so the preview shows the colour the ring really shows.

const scale8 = (i: number, scale: number) => ((i * (1 + scale)) >> 8) & 0xff;

export function espHsvToRgb(hue: number, sat: number, val = 255): [number, number, number] {
  hue = Math.round(hue) & 0xff;
  sat = Math.max(0, Math.min(255, Math.round(sat)));
  val = Math.max(0, Math.min(255, Math.round(val)));
  const offset8 = (hue & 0x1f) << 3;
  const third = scale8(offset8, 85);
  const twoThirds = scale8(offset8, 170);
  let r = 0;
  let g = 0;
  let b = 0;
  switch (hue >> 5) {
    case 0: r = 255 - third; g = third; b = 0; break;
    case 1: r = 171; g = 85 + third; b = 0; break;
    case 2: r = 171 - twoThirds; g = 170 + third; b = 0; break;
    case 3: r = 0; g = 255 - third; b = third; break;
    case 4: r = 0; g = 171 - twoThirds; b = 85 + twoThirds; break;
    case 5: r = third; g = 0; b = 255 - third; break;
    case 6: r = 85 + third; g = 0; b = 171 - third; break;
    default: r = 170 + third; g = 0; b = 85 - third; break;
  }
  // Color *= sat, then += desat^2 (saturating), then *= val
  r = scale8(r, sat);
  g = scale8(g, sat);
  b = scale8(b, sat);
  const desat = scale8(255 - sat, 255 - sat);
  r = Math.min(255, r + desat);
  g = Math.min(255, g + desat);
  b = Math.min(255, b + desat);
  return [scale8(r, val), scale8(g, val), scale8(b, val)];
}

export function espHsvHex(hue: number, sat: number, val = 255): string {
  const [r, g, b] = espHsvToRgb(hue, sat, val);
  return "#" + [r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("");
}
