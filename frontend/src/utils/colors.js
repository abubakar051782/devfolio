// Small color helpers. They keep every theme color readable.

function toRgb(hex) {
  const safeHex = /^#[0-9a-f]{6}$/i.test(hex) ? hex : '#0b7a53';
  return [1, 3, 5].map((start) => parseInt(safeHex.slice(start, start + 2), 16));
}

function toHex(rgb) {
  return '#' + rgb.map((value) => Math.round(value).toString(16).padStart(2, '0')).join('');
}

// Mixes two colors. amount 0 = first color, 1 = second color.
export function mix(first, second, amount) {
  const a = toRgb(first);
  const b = toRgb(second);
  return toHex(a.map((value, i) => value + (b[i] - value) * amount));
}

// Brightness from 0 (black) to 1 (white), using the WCAG formula.
function luminance(hex) {
  const [r, g, b] = toRgb(hex).map((value) => {
    const v = value / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(first, second) {
  const a = luminance(first);
  const b = luminance(second);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

// White text where it works, dark text on light colors such as yellow.
export function textOn(background) {
  return contrast(background, '#ffffff') >= 3 ? '#ffffff' : '#111111';
}

// Makes a color darker or lighter until it can be read on the background.
export function readable(color, background) {
  const target = textOn(background);
  let result = mix(color, color, 0);
  for (let step = 1; step <= 10 && contrast(result, background) < 4.5; step++) {
    result = mix(color, target, step / 10);
  }
  return result;
}

// Moves a color around the color wheel. Used for the Modern gradient.
export function shiftHue(hex, degrees) {
  const [r, g, b] = toRgb(hex).map((value) => value / 255);
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const range = max - min;
  const light = (max + min) / 2;
  const saturation = range === 0 ? 0 : range / (1 - Math.abs(2 * light - 1));
  let hue = 0;
  if (range !== 0) {
    if (max === r) hue = ((g - b) / range) % 6;
    else if (max === g) hue = (b - r) / range + 2;
    else hue = (r - g) / range + 4;
  }
  hue = (hue * 60 + degrees + 360) % 360;
  const part = (n) => {
    const k = (n + hue / 30) % 12;
    return 255 * (light - saturation * Math.min(light, 1 - light) * Math.max(-1, Math.min(k - 3, 9 - k, 1)));
  };
  return toHex([part(0), part(8), part(4)]);
}
