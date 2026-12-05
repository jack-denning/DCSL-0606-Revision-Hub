// Checks the Foundations booklets against the answer engine.
// Run from the repository folder:  node tools/foundations/test.js
// 1. Every part accepts its own answer.  2. Typed forms a student might use are accepted or rejected as expected.
const fs = require('fs');
const path = require('path');
const Engine = require('../../shared/engine.js');
const root = path.join(__dirname, '..', '..');

const books = {};
for (const f of fs.readdirSync(path.join(root, 'booklets')).filter(f => /^F\d/.test(f))) {
  const src = fs.readFileSync(path.join(root, 'booklets', f), 'utf8');
  const WORKSHEET = new Function(src + '; return WORKSHEET;')();
  books[WORKSHEET.id] = WORKSHEET;
}

let fails = 0, n = 0;
const parts = {};
for (const [id, w] of Object.entries(books)) {
  for (const sec of w.sections) for (const q of sec.qs) for (const p of q.parts) {
    parts[`${id}.${q.n}${p.l}`] = p;
    n++;
    let input;
    if (p.t === 'fill') input = p.slots.map(s => s.a);
    else if (Array.isArray(p.a)) input = p.a.join(', ');
    else input = p.a;
    const r = Engine.check(input, p);
    if (r.status !== 'correct') { fails++; console.log(`FAIL own answer ${id} Q${q.n}${p.l}:`, JSON.stringify(input), r.status, r.msg || ''); }
  }
}

// [part, what a student types, expected status]
const typed = [
  ['F1.1a', 'x²−3x−28', 'correct'], ['F1.1a', '(x+4)(x-7)', 'partial'], ['F1.1b', '9x^2+4', 'wrong'],
  ['F1.1c', 'x^3 - x^2 + x + 3', 'correct'],
  ['F1.2a', '3x(2x−3)', 'correct'], ['F1.2a', 'x(6x-9)', 'partial'], ['F1.2a', '(2x-3)3x', 'correct'],
  ['F1.2b', '(x+2)(x−7)', 'correct'], ['F1.2b', 'x^2-5x-14', 'partial'], ['F1.2c', '(x+4)(3x-2)', 'correct'],
  ['F1.2d', '(2x+5)(2x-5)', 'correct'], ['F1.2e', '2x(x+3)(x-3)', 'correct'], ['F1.2e', '2x(x^2-9)', 'partial'],
  ['F1.3a', '(y+3)/5', 'correct'], ['F1.3a', 'x = y/5 + 3/5', 'correct'], ['F1.3b', 'y²+2', 'correct'],
  ['F1.3c', 'b/(3-a)', 'correct'], ['F1.3c', '-b/(a-3)', 'correct'], ['F1.3d', '(y+2)/(y-1)', 'correct'],
  ['F1.4a', 'x/(x+4)', 'correct'], ['F1.4a', '(x^2-4x)/(x^2-16)', 'partial'],
  ['F1.4b', '(5x-1)/((x+1)(x-2))', 'correct'], ['F1.4b', '(5x−1)/(x²−x−2)', 'correct'], ['F1.4b', '2/(x+1)+3/(x-2)', 'partial'],
  ['F1.4c', '(x^2-2x+6)/(x(x-3))', 'correct'], ['F1.4c', '(x²−2x+6)/(x²−3x)', 'correct'],
  ['F1.5', '(y-1)/(3-y)', 'correct'], ['F1.5', '(1-y)/(y-3)', 'correct'],
  ['F1.6', '(x^2+5)/(x^2-1)', 'correct'], ['F1.6', '(x²+5)/((x−1)(x+1))', 'correct'],
  ['F2.1a', '8', 'correct'], ['F2.1b', '1/4', 'correct'], ['F2.1b', '0.25', 'correct'], ['F2.1b', '4', 'wrong'], ['F2.1c', '1.5', 'correct'],
  ['F2.2a', 'x^-2', 'correct'], ['F2.2a', 'x^(-2)', 'correct'], ['F2.2a', '1/x^2', 'partial'], ['F2.2b', '16x^2', 'correct'], ['F2.2b', '16x²', 'correct'],
  ['F2.2c', '2x^(9/2)', 'correct'], ['F2.2c', '2x^4.5', 'correct'], ['F2.2d', 'x^2', 'correct'], ['F2.2d', 'x²', 'correct'],
  ['F2.3a', '4√3', 'correct'], ['F2.3a', '4sqrt3', 'correct'], ['F2.3a', '6.93', 'partial'], ['F2.3b', '8√2', 'correct'], ['F2.3d', '9+4√5', 'correct'],
  ['F2.4a', '2√3', 'correct'], ['F2.4b', '3+√5', 'correct'], ['F2.4c', '3+2√2', 'correct'],
  ['F2.5', '4', 'correct'], ['F2.5', 'x = 4', 'correct'], ['F2.7', '27, -27', 'correct'], ['F2.7', '27', 'partial'],
  ['F3.1b', '5/7', 'correct'], ['F3.1c', '17/7', 'correct'],
  ['F3.2a', 'x <= 4', 'correct'], ['F3.2a', 'x⩽4', 'correct'], ['F3.2a', 'x<4', 'wrong'], ['F3.2b', 'x > -3', 'correct'], ['F3.2b', 'x<-3', 'wrong'],
  ['F3.2c', '-2 < x <= 3', 'correct'], ['F3.3a', '(3, 2)', 'correct'], ['F3.3b', '(2,−1)', 'correct'], ['F3.3c', '(3, -2)', 'correct'],
  ['F3.6', 'x < -9', 'correct'], ['F3.6', 'x > -9', 'wrong'],
  ['F4.1a', '5, -2', 'correct'], ['F4.1b', '0, 4', 'correct'], ['F4.1b', '4', 'partial'], ['F4.1c', '-2/3, 1/2', 'correct'], ['F4.1d', '2, −7', 'correct'],
  ['F4.2a', '-3+√5, -3-√5', 'correct'], ['F4.2a', '-0.764, -5.24', 'partial'], ['F4.2b', '(1+√3)/2, (1−√3)/2', 'correct'],
  ['F4.3', '2.18, 0.153', 'correct'], ['F4.4a', '4, -2', 'correct'], ['F4.4b', '3, -0.5', 'correct'],
  ['F4.5', '3, -2', 'correct'], ['F4.6', '2, -1', 'correct'],
  ['F5.1a', '4/3', 'correct'], ['F5.1a', '3/4', 'wrong'], ['F5.1b', '(5, 1)', 'correct'], ['F5.1c', '10', 'correct'],
  ['F5.2a', '(-1, 2.5)', 'correct'], ['F5.2b', '3√5', 'correct'], ['F5.2b', 'sqrt45', 'correct'],
  ['F5.3a', 'y = -2x + 7', 'correct'], ['F5.3a', '2x + y = 7', 'correct'], ['F5.3b', 'y=4x+3', 'correct'], ['F5.3c', 'y = -x/2', 'correct'], ['F5.3c', 'y=-0.5x', 'correct'], ['F5.3c', 'x + 2y = 0', 'correct'],
  ['F5.4a', '-2/3', 'correct'], ['F5.4b', '3/2', 'correct'], ['F5.4b', '2/3', 'wrong'],
  ['F5.5a', '(4,0), (0,-3)', 'correct'], ['F5.5b', '5', 'correct'], ['F5.5c', '(2, -1.5)', 'correct'],
  ['F5.6', 'x + 3y = 7', 'correct'], ['F5.6', 'y = -x/3 + 7/3', 'correct'],
  ['F6.1a', '7.09', 'correct'], ['F6.1b', '32.0', 'correct'], ['F6.1b', '32', 'correct'], ['F6.2a', '3/4', 'correct'], ['F6.2c', '√3/3', 'correct'], ['F6.2c', '1/√3', 'correct'],
  ['F6.3a', '10.4', 'correct'], ['F6.3b', '39.5', 'correct'], ['F6.4a', '7.09', 'correct'], ['F6.4b', '95.7', 'correct'],
  ['F6.5', '25√3', 'correct'], ['F6.6a', '3/5', 'correct'], ['F6.6b', '0.8', 'correct'],
  ['F7.1a', '288π', 'correct'], ['F7.1a', '288pi', 'correct'], ['F7.1d', '88π', 'correct'], ['F7.1d', '56π', 'wrong'],
  ['F7.2a', '250/x^2', 'correct'], ['F7.2a', '250/x²', 'correct'], ['F7.2b', '2πx² + 500π/x', 'correct'], ['F7.2b', '2pi x^2+500pi/x', 'correct'],
  ['F7.3a', '135', 'correct'], ['F7.3a', '60', 'wrong'], ['F7.3b', '54', 'correct'],
  ['F7.4', 'πx³/27', 'correct'], ['F7.4', 'pi x^3/27', 'correct'], ['F7.5', '120/x^2', 'correct'],
];
for (const [key, input, want] of typed) {
  const p = parts[key];
  if (!p) { fails++; console.log('NO PART', key); continue; }
  let r; try { r = Engine.check(input, p); } catch (e) { r = { status: 'error', msg: e.message }; }
  if (r.status !== want) { fails++; console.log(`FAIL ${key}: typed ${JSON.stringify(input)} gave ${r.status}, expected ${want}`, r.msg || ''); }
}
console.log(`${Object.keys(books).length} booklets, ${n} parts, ${typed.length} typed checks, ${fails} failures`);
process.exit(fails ? 1 : 0);
