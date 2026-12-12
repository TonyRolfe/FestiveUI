const lengthUnit = /^(?:%|px|cm|mm|q|in|pt|pc|r?(?:em|ex|cap|ch|ic|lh)|[sld]?v(?:w|h|i|b|min|max)|cq(?:w|h|i|b|min|max))$/i;
const numericToken = /([+-]?(?:\d*\.\d+|\d+)(?:e[+-]?\d+)?)([a-z]+|%)?/;
const otherTokens = /[ \t\r\n\f]+|--[\w\u0080-\uffff-]+|[a-z]+\(|[a-z]+|[(),*/+-]/;
const dimension = new RegExp('^' + numericToken.source + '$', 'i');

type NumericKind = 'number' | 'length' | 'variable';

function addKinds(left: NumericKind, right: NumericKind): NumericKind | undefined {
  if (left === 'variable') return right;
  if (right === 'variable' || left === right) return left;
  return undefined;
}

/** Parse the supported numeric CSS subset in Node and browsers alike. */
export function isArtSize(value: string): boolean {
  if (value.length === 0 || value.length > 256) return false;
  const token = new RegExp(numericToken.source + '|' + otherTokens.source, 'giy');
  const tokens: string[] = [];
  while (token.lastIndex < value.length) {
    const match = token.exec(value);
    if (!match) return false;
    tokens.push(match[0]);
  }

  let index = 0;
  const whitespace = (item?: string) => item !== undefined && /^[ \t\r\n\f]+$/.test(item);
  function skipWhitespace() {
    while (whitespace(tokens[index])) index += 1;
  }
  function consume(expected: string): boolean {
    if (tokens[index] !== expected) return false;
    index += 1;
    return true;
  }

  function atom(inMath: boolean): NumericKind | undefined {
    skipWhitespace();
    const current = tokens[index++];
    if (current === undefined) return undefined;
    const literal = dimension.exec(current);
    if (literal) {
      const number = Number(literal[1]);
      const unit = literal[2];
      if (!Number.isFinite(number) || (!inMath && number < 0)) return undefined;
      if (unit) return lengthUnit.test(unit) ? 'length' : undefined;
      return !inMath && number === 0 ? 'length' : 'number';
    }
    if (current === '(' && inMath) {
      const kind = sum();
      return kind && consume(')') ? kind : undefined;
    }
    const name = current.toLowerCase();
    if (inMath && (name === 'pi' || name === 'e')) return 'number';
    if (name === 'var(') {
      skipWhitespace();
      if (!tokens[index]?.startsWith('--')) return undefined;
      index += 1;
      skipWhitespace();
      if (consume(',')) {
        skipWhitespace();
        if (tokens[index] !== ')') {
          const fallback = inMath ? sum() : atom(false);
          if (!fallback || (!inMath && fallback === 'number')) return undefined;
        }
        skipWhitespace();
      }
      return consume(')') ? 'variable' : undefined;
    }
    if (name === 'pow(' && inMath) {
      const base = sum();
      if (!base || base === 'length' || !consume(',')) return undefined;
      const exponent = sum();
      return exponent && exponent !== 'length' && consume(')') ? 'number' : undefined;
    }
    if (name !== 'calc(' && name !== 'min(' && name !== 'max(' && name !== 'clamp(') return undefined;
    let result = sum();
    let count = 1;
    while (result && consume(',')) {
      const next = sum();
      result = next && addKinds(result, next);
      count += 1;
    }
    if ((name === 'calc(' && count !== 1) || (name === 'clamp(' && count !== 3)) return undefined;
    return result && consume(')') ? result : undefined;
  }

  function product(): NumericKind | undefined {
    let result = atom(true);
    skipWhitespace();
    while (result && (tokens[index] === '*' || tokens[index] === '/')) {
      const division = tokens[index++] === '/';
      const next = atom(true);
      if (!next) return undefined;
      if (result === 'variable' || next === 'variable') result = 'variable';
      else if (next === 'length') {
        if (division && result === 'length') result = 'number';
        else if (division || result === 'length') return undefined;
        else result = 'length';
      }
      skipWhitespace();
    }
    return result;
  }

  function sum(): NumericKind | undefined {
    let result = product();
    while (result && (tokens[index] === '+' || tokens[index] === '-')) {
      if (!whitespace(tokens[index - 1]) || !whitespace(tokens[index + 1])) return undefined;
      index += 1;
      const next = product();
      result = next && addKinds(result, next);
    }
    return result;
  }

  const kind = atom(false);
  skipWhitespace();
  return (kind === 'length' || kind === 'variable') && index === tokens.length;
}
