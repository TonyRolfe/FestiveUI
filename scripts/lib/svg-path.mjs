/**
 * A small SVG path reader used to check icon geometry. It flattens a path
 * into sampled points so a bounding box can be computed. Supports every path
 * command, absolute and relative.
 */

const COMMAND = /([MmLlHhVvCcSsQqTtAaZz])|(-?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?)/g;
const ARITY = { M: 2, L: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, T: 2, A: 7, Z: 0 };

function tokenize(d) {
  const tokens = [];
  // Arc flags may be written without separators ("a2 2 0 011 1"); split them out.
  let match;
  COMMAND.lastIndex = 0;
  while ((match = COMMAND.exec(d))) {
    tokens.push(match[1] ? { command: match[1] } : { number: match[2] });
  }
  return tokens;
}

function sampleCubic(p0, p1, p2, p3, out) {
  for (let i = 1; i <= 16; i++) {
    const t = i / 16;
    const u = 1 - t;
    out.push([
      u ** 3 * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t ** 3 * p3[0],
      u ** 3 * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t ** 3 * p3[1],
    ]);
  }
}

function sampleQuadratic(p0, p1, p2, out) {
  for (let i = 1; i <= 16; i++) {
    const t = i / 16;
    const u = 1 - t;
    out.push([u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0], u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1]]);
  }
}

/** Endpoint-to-centre arc conversion, per the SVG implementation notes. */
function sampleArc(p0, rxIn, ryIn, rotation, largeArc, sweep, p1, out) {
  let rx = Math.abs(rxIn);
  let ry = Math.abs(ryIn);
  if (rx === 0 || ry === 0 || (p0[0] === p1[0] && p0[1] === p1[1])) {
    out.push(p1);
    return;
  }
  const phi = (rotation * Math.PI) / 180;
  const cos = Math.cos(phi);
  const sin = Math.sin(phi);
  const dx = (p0[0] - p1[0]) / 2;
  const dy = (p0[1] - p1[1]) / 2;
  const x1 = cos * dx + sin * dy;
  const y1 = -sin * dx + cos * dy;
  const lambda = (x1 * x1) / (rx * rx) + (y1 * y1) / (ry * ry);
  if (lambda > 1) {
    rx *= Math.sqrt(lambda);
    ry *= Math.sqrt(lambda);
  }
  const numerator = rx * rx * ry * ry - rx * rx * y1 * y1 - ry * ry * x1 * x1;
  const denominator = rx * rx * y1 * y1 + ry * ry * x1 * x1;
  const factor = (largeArc === sweep ? -1 : 1) * Math.sqrt(Math.max(0, numerator / denominator));
  const cxp = (factor * rx * y1) / ry;
  const cyp = (-factor * ry * x1) / rx;
  const cx = cos * cxp - sin * cyp + (p0[0] + p1[0]) / 2;
  const cy = sin * cxp + cos * cyp + (p0[1] + p1[1]) / 2;
  const angle = (ux, uy, vx, vy) => {
    const dot = ux * vx + uy * vy;
    const len = Math.hypot(ux, uy) * Math.hypot(vx, vy);
    const a = Math.acos(Math.min(1, Math.max(-1, dot / len)));
    return ux * vy - uy * vx < 0 ? -a : a;
  };
  const theta = angle(1, 0, (x1 - cxp) / rx, (y1 - cyp) / ry);
  let delta = angle((x1 - cxp) / rx, (y1 - cyp) / ry, (-x1 - cxp) / rx, (-y1 - cyp) / ry);
  if (!sweep && delta > 0) delta -= 2 * Math.PI;
  if (sweep && delta < 0) delta += 2 * Math.PI;
  const steps = Math.max(4, Math.ceil(Math.abs(delta) / (Math.PI / 16)));
  for (let i = 1; i <= steps; i++) {
    const t = theta + (delta * i) / steps;
    out.push([cx + rx * Math.cos(t) * cos - ry * Math.sin(t) * sin, cy + rx * Math.cos(t) * sin + ry * Math.sin(t) * cos]);
  }
}

/**
 * Flatten path data into points. Throws on malformed data, which is how the
 * icon checks catch typos.
 */
export function flattenPath(d) {
  const tokens = tokenize(d);
  const points = [];
  let i = 0;
  let current = [0, 0];
  let start = [0, 0];
  let lastControl = null;
  let lastCommand = '';
  let command = '';

  const number = () => {
    const token = tokens[i++];
    if (!token || token.number === undefined) throw new Error(`Expected a number in path "${d}"`);
    return Number(token.number);
  };

  if (tokens.length === 0) throw new Error('Empty path');
  if (!tokens[0].command || tokens[0].command.toUpperCase() !== 'M') throw new Error(`Path must start with M: "${d}"`);

  while (i < tokens.length) {
    if (tokens[i].command) {
      command = tokens[i++].command;
    } else if (command === 'M') {
      command = 'L';
    } else if (command === 'm') {
      command = 'l';
    } else if (command.toUpperCase() === 'Z' || command === '') {
      throw new Error(`Unexpected number in path "${d}"`);
    }
    const upper = command.toUpperCase();
    const relative = command !== upper;
    const ox = relative ? current[0] : 0;
    const oy = relative ? current[1] : 0;
    if (ARITY[upper] === undefined) throw new Error(`Unknown command ${command}`);

    switch (upper) {
      case 'M': {
        current = [ox + number(), oy + number()];
        start = current;
        points.push(current);
        lastControl = null;
        break;
      }
      case 'L': {
        current = [ox + number(), oy + number()];
        points.push(current);
        lastControl = null;
        break;
      }
      case 'H': {
        current = [ox + number(), current[1]];
        points.push(current);
        lastControl = null;
        break;
      }
      case 'V': {
        current = [current[0], oy + number()];
        points.push(current);
        lastControl = null;
        break;
      }
      case 'C': {
        const c1 = [ox + number(), oy + number()];
        const c2 = [ox + number(), oy + number()];
        const end = [ox + number(), oy + number()];
        sampleCubic(current, c1, c2, end, points);
        lastControl = c2;
        current = end;
        break;
      }
      case 'S': {
        const reflect = lastControl && 'CS'.includes(lastCommand.toUpperCase());
        const c1 = reflect ? [2 * current[0] - lastControl[0], 2 * current[1] - lastControl[1]] : current;
        const c2 = [ox + number(), oy + number()];
        const end = [ox + number(), oy + number()];
        sampleCubic(current, c1, c2, end, points);
        lastControl = c2;
        current = end;
        break;
      }
      case 'Q': {
        const c1 = [ox + number(), oy + number()];
        const end = [ox + number(), oy + number()];
        sampleQuadratic(current, c1, end, points);
        lastControl = c1;
        current = end;
        break;
      }
      case 'T': {
        const reflect = lastControl && 'QT'.includes(lastCommand.toUpperCase());
        const c1 = reflect ? [2 * current[0] - lastControl[0], 2 * current[1] - lastControl[1]] : current;
        const end = [ox + number(), oy + number()];
        sampleQuadratic(current, c1, end, points);
        lastControl = c1;
        current = end;
        break;
      }
      case 'A': {
        const rx = number();
        const ry = number();
        const rotation = number();
        const largeArc = number();
        const sweep = number();
        if (![0, 1].includes(largeArc) || ![0, 1].includes(sweep)) throw new Error(`Bad arc flags in path "${d}"`);
        const end = [ox + number(), oy + number()];
        sampleArc(current, rx, ry, rotation, largeArc, sweep, end, points);
        lastControl = null;
        current = end;
        break;
      }
      case 'Z': {
        current = start;
        lastControl = null;
        break;
      }
    }
    lastCommand = command;
  }
  return points;
}

/** Bounding box of an icon shape tuple (see packages/icons/src/types.ts). */
export function shapeBounds(shape) {
  if (shape.length === 2) {
    const points = flattenPath(shape[1]);
    const xs = points.map((p) => p[0]);
    const ys = points.map((p) => p[1]);
    return { minX: Math.min(...xs), minY: Math.min(...ys), maxX: Math.max(...xs), maxY: Math.max(...ys) };
  }
  const [, kind, a, b, c, d] = shape;
  if (kind === 'c') return { minX: a - c, minY: b - c, maxX: a + c, maxY: b + c };
  if (kind === 'e') return { minX: a - c, minY: b - d, maxX: a + c, maxY: b + d };
  if (kind === 'r') return { minX: a, minY: b, maxX: a + c, maxY: b + d };
  throw new Error(`Unknown shape kind "${kind}"`);
}
