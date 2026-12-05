/* Diagnostic question bank.
   Each item tests ONE skill from skill-map.json. Items are grouped into versions (A, B, C, ...):
   each version should have two items per skill, so a retake can use a version the student hasn't seen.
   'part' is checked by shared/engine.js, exactly like a booklet part. 'type' is the typing guidance under the box.
   Maths in 'q' uses $...$. */

const DIAG_SCHEMA = 1;          // bump if the stored record format changes
const DIAG_VERSIONS = ['A'];    // add 'B', 'C', ... as their items are written

const DIAG_SECTIONS = [
  { id: 'alg',   name: 'Algebra and functions',        skills: ['01a','01b','01c','01d','02a','02b','02c','03a','03b','04a','04b','04c','05a','06a','06b','06c'], found: ['F1','F2','F3','F4'], cap: 10 },
  { id: 'coord', name: 'Coordinate geometry',          skills: ['07a','07b','08a','08b'], found: ['F5'], cap: 5 },
  { id: 'trig',  name: 'Trigonometry',                 skills: ['09a','09b','10a','10b','10c'], found: ['F6','F7'], cap: 5 },
  { id: 'disc',  name: 'Series, counting and vectors', skills: ['11a','11b','11c','12a','12b','12c','13a','13b','13c'], found: [], cap: 5 },
  { id: 'calc',  name: 'Calculus',                     skills: ['14a1','14a2','14b1','14b2','14b3','14c1','14c2','14c3','14d1','14d2'], found: [], cap: 6 }
];

/* Where the report sends a student for each skill: booklet id and section. */
const DIAG_LINKS = {
  F1: 'F1', F2: 'F2', F3: 'F3', F4: 'F4', F5: 'F5', F6: 'F6', F7: 'F7',
  '01a': '01#domain', '01b': '01#composite', '01c': '01#inverse', '01d': '01#modulus',
  '02a': '02#square', '02b': '02#disc', '02c': '02#ineq',
  '03a': '03#factor', '03b': '03#factorise',
  '04a': '04#modeq', '04b': '04#hidden', '04c': '04#cubics',
  '05a': '05#nonlinear',
  '06a': '06#laws', '06b': '06#lawseq', '06c': '06#graphs'
};

const LIST = 'Type all the solutions, separated by commas.';
const PTS = 'Type each point as (x, y), separated by commas.';
const INEQ = 'Type < or >, and <= or >= for ⩽ and ⩾. Use "or" between two parts.';
const ROOT = 'Type a root like 2sqrt3 or 2√3.';

const DIAG_ITEMS = [
  // ---------- Foundations used by the algebra section
  { id: 'A-F1-1', v: 'A', skill: 'F1', calc: false, q: 'Factorise fully $2x^2-8$.',
    part: { t: 'expr', a: '2(x-2)(x+2)', form: { re: '^2\\([^()]+\\)\\([^()]+\\)$', msg: 'not fully factorised' } } },
  { id: 'A-F1-2', v: 'A', skill: 'F1', calc: false, q: 'Make $x$ the subject of $y=\\dfrac{3x-1}{x+2}$.',
    part: { t: 'expr', a: '(2y+1)/(3-y)', vars: ['y'] }, type: 'Type your answer in terms of y.' },
  { id: 'A-F2-1', v: 'A', skill: 'F2', calc: false, q: 'Find the value of $32^{-\\frac35}$.',
    part: { t: 'num', a: '1/8', wrong: [{ v: '8', msg: 'ignored the negative power' }] } },
  { id: 'A-F2-2', v: 'A', skill: 'F2', calc: false, q: 'Write $\\dfrac{6}{3+\\sqrt3}$ in the form $a+b\\sqrt3$.',
    part: { t: 'num', a: '3-sqrt(3)', exact: true }, type: ROOT },
  { id: 'A-F3-1', v: 'A', skill: 'F3', calc: false, q: 'Solve $3-4x\\geqslant15$.',
    part: { t: 'ineq', a: 'x<=-3' }, type: INEQ },
  { id: 'A-F3-2', v: 'A', skill: 'F3', calc: false, q: 'Solve $\\dfrac{x-2}{3}-\\dfrac{2x+1}{4}=1$.',
    part: { t: 'list', a: ['-23/2'] } },
  { id: 'A-F4-1', v: 'A', skill: 'F4', calc: false, q: 'Solve $5x^2=3x+2$.',
    part: { t: 'list', a: ['1', '-2/5'] }, type: LIST },
  { id: 'A-F4-2', v: 'A', skill: 'F4', calc: false, q: 'Solve $x^2-2x-4=0$, giving your answers in exact form.',
    part: { t: 'list', a: ['1+sqrt(5)', '1-sqrt(5)'], exact: true }, type: LIST + ' ' + ROOT },

  // ---------- 01 Functions
  { id: 'A-01a-1', v: 'A', skill: '01a', calc: false, q: 'The function $f$ is defined by $f(x)=5-2x$ for $-1\\leqslant x\\leqslant4$. Find the range of $f$.',
    part: { t: 'ineq', a: '-3<=f(x)<=7' }, type: 'Type an inequality, e.g. 2 <= f(x) <= 9.' },
  { id: 'A-01a-2', v: 'A', skill: '01a', calc: false, q: 'The function $f(x)=\\sqrt{2x-6}$ is defined for $x\\geqslant k$. Find the least possible value of $k$.',
    part: { t: 'num', a: '3' } },
  { id: 'A-01b-1', v: 'A', skill: '01b', calc: false, q: 'The functions $f$ and $g$ are defined by $f(x)=2x-1$ and $g(x)=x^2+3$. Find $fg(x)$.',
    part: { t: 'expr', a: '2x^2+5', hints: [{ e: '(2x-1)^2+3', msg: 'found gf instead of fg' }] } },
  { id: 'A-01b-2', v: 'A', skill: '01b', calc: false, q: 'The functions $f$ and $g$ are defined by $f(x)=3x+1$ and $g(x)=x^2-2$. Solve $gf(x)=7$.',
    part: { t: 'list', a: ['2/3', '-4/3'] }, type: LIST },
  { id: 'A-01c-1', v: 'A', skill: '01c', calc: false, q: 'The function $f$ is defined by $f(x)=\\dfrac{2x+5}{3}$. Find $f^{-1}(x)$.',
    part: { t: 'expr', a: '(3x-5)/2', hints: [{ e: '3/(2x+5)', msg: 'gave the reciprocal, not the inverse' }] } },
  { id: 'A-01c-2', v: 'A', skill: '01c', calc: false, q: 'The function $f$ is defined by $f(x)=e^{2x}-1$. Find $f^{-1}(x)$.',
    part: { t: 'expr', a: 'ln(x+1)/2', dom: [0.5, 3] }, type: 'Type ln for natural log, e.g. ln(x+2).' },
  { id: 'A-01d-1', v: 'A', skill: '01d', calc: false, q: 'Find the coordinates of the points where the graph of $y=|x^2-4x-5|$ meets the axes.',
    part: { t: 'points', a: ['(-1,0)', '(5,0)', '(0,5)'] }, type: PTS },
  { id: 'A-01d-2', v: 'A', skill: '01d', calc: false, q: 'The graph of $y=|x^2-6x+5|$ has a local maximum point. Find its coordinates.',
    part: { t: 'point', a: '(3,4)' }, type: 'Type a point as (x, y).' },

  // ---------- 02 Quadratic functions
  { id: 'A-02a-1', v: 'A', skill: '02a', calc: false, q: 'Write $2x^2-12x+23$ in the form $a(x+b)^2+c$.',
    part: { t: 'expr', a: '2(x-3)^2+5', form: { re: '^-?[0-9./]*\\(x[-+][0-9./]+\\)\\^\\(?2\\)?[-+][0-9./]+$', msg: 'not in the form a(x + b)² + c' } } },
  { id: 'A-02a-2', v: 'A', skill: '02a', calc: false, q: 'Find the coordinates of the minimum point of the curve $y=x^2+10x+32$.',
    part: { t: 'point', a: '(-5,7)' }, type: 'Type a point as (x, y).' },
  { id: 'A-02b-1', v: 'A', skill: '02b', calc: false, q: 'Find the values of $k$ for which the equation $x^2+kx+9=0$ has equal roots.',
    part: { t: 'list', a: ['6', '-6'] }, type: LIST },
  { id: 'A-02b-2', v: 'A', skill: '02b', calc: false, q: 'Find the set of values of $k$ for which the equation $2x^2+4x+k=0$ has no real roots.',
    part: { t: 'ineq', a: 'k>2' }, type: 'Type an inequality in k, e.g. k < 5.' },
  { id: 'A-02c-1', v: 'A', skill: '02c', calc: false, q: 'Solve $x^2-x-12>0$.',
    part: { t: 'ineqs', a: ['x<-3', 'x>4'] }, type: INEQ },
  { id: 'A-02c-2', v: 'A', skill: '02c', calc: false, q: 'Solve $2x^2+5x-3\\leqslant0$.',
    part: { t: 'ineq', a: '-3<=x<=1/2' }, type: INEQ },

  // ---------- 03 Factors of polynomials
  { id: 'A-03a-1', v: 'A', skill: '03a', calc: false, q: 'Find the remainder when $x^3-4x^2+2x+5$ is divided by $x-3$.',
    part: { t: 'num', a: '2' } },
  { id: 'A-03a-2', v: 'A', skill: '03a', calc: false, q: '$x+2$ is a factor of $2x^3+ax^2-5x-6$. Find the value of $a$.',
    part: { t: 'num', a: '3' } },
  { id: 'A-03b-1', v: 'A', skill: '03b', calc: false, q: '$x-1$ is a factor of $p(x)=x^3-2x^2-5x+6$. Solve $p(x)=0$.',
    part: { t: 'list', a: ['1', '3', '-2'] }, type: LIST },
  { id: 'A-03b-2', v: 'A', skill: '03b', calc: false, q: 'Given that $x=2$ is a root of $2x^3+x^2-13x+6=0$, factorise $2x^3+x^2-13x+6$ completely.',
    part: { t: 'expr', a: '(x-2)(2x-1)(x+3)', form: { re: '^\\([^()]+\\)\\([^()]+\\)\\([^()]+\\)$', msg: 'not fully factorised' } } },

  // ---------- 04 Equations, inequalities and graphs
  { id: 'A-04a-1', v: 'A', skill: '04a', calc: false, q: 'Solve $|3x-1|=|x+5|$.',
    part: { t: 'list', a: ['3', '-1'] }, type: LIST },
  { id: 'A-04a-2', v: 'A', skill: '04a', calc: false, q: 'Solve $|2x+1|>7$.',
    part: { t: 'ineqs', a: ['x<-4', 'x>3'] }, type: INEQ },
  { id: 'A-04b-1', v: 'A', skill: '04b', calc: false, q: 'Solve $x-5\\sqrt{x}+6=0$.',
    part: { t: 'list', a: ['4', '9'], wrong: [{ v: '2', msg: 'gave the values of √x, not x' }] }, type: LIST },
  { id: 'A-04b-2', v: 'A', skill: '04b', calc: false, q: 'Solve $x^{\\frac23}-3x^{\\frac13}-4=0$.',
    part: { t: 'list', a: ['64', '-1'] }, type: LIST },
  { id: 'A-04c-1', v: 'A', skill: '04c', calc: false, q: 'Solve $(x+2)(x-1)(x-4)>0$.',
    part: { t: 'ineqs', a: ['-2<x<1', 'x>4'] }, type: INEQ },
  { id: 'A-04c-2', v: 'A', skill: '04c', calc: false, q: 'Find the coordinates of the points where the curve $y=(2-x)(x+1)^2$ meets the axes.',
    part: { t: 'points', a: ['(2,0)', '(-1,0)', '(0,2)'] }, type: PTS },

  // ---------- 05 Simultaneous equations
  { id: 'A-05a-1', v: 'A', skill: '05a', calc: false, q: 'Solve the simultaneous equations', eqs: ['y=x+3', 'x^2+y^2=17'],
    part: { t: 'points', a: ['(1,4)', '(-4,-1)'] }, type: PTS },
  { id: 'A-05a-2', v: 'A', skill: '05a', calc: false, q: 'Solve the simultaneous equations', eqs: ['2x+y=5', 'xy=3'],
    part: { t: 'points', a: ['(1,3)', '(3/2,2)'] }, type: PTS },

  // ---------- 06 Logarithmic and exponential functions
  { id: 'A-06a-1', v: 'A', skill: '06a', calc: false, q: '$2\\lg3+\\lg4-\\lg6$ can be written as $\\lg k$. Find the value of $k$.',
    part: { t: 'num', a: '6', wrong: [{ v: '4', msg: 'treated 2 lg 3 as lg 6' }] } },
  { id: 'A-06a-2', v: 'A', skill: '06a', calc: false, q: 'Given that $\\log_x2=a$ and $\\log_x3=b$, write $\\log_x18$ in terms of $a$ and $b$.',
    part: { t: 'expr', a: 'a+2b', vars: ['a', 'b'] }, type: 'Type your answer in terms of a and b.' },
  { id: 'A-06b-1', v: 'A', skill: '06b', calc: false, q: 'Solve $\\log_2(x+1)+\\log_2(x-1)=3$.',
    part: { t: 'list', a: ['3'], reject: { '-3': 'did not reject x = −3' } } },
  { id: 'A-06b-2', v: 'A', skill: '06b', calc: false, q: 'Solve $3^{2x}-4\\left(3^x\\right)+3=0$.',
    part: { t: 'list', a: ['0', '1'], wrong: [{ v: '3', msg: 'gave the value of 3ˣ, not x' }] }, type: LIST },
  { id: 'A-06c-1', v: 'A', skill: '06c', calc: false, q: 'The curve $y=2e^x-6$ meets the $x$-axis at $P$. Find the exact $x$-coordinate of $P$.',
    part: { t: 'num', a: 'ln(3)', exact: true }, type: 'Type ln for natural log, e.g. ln5.' },
  { id: 'A-06c-2', v: 'A', skill: '06c', calc: false, q: 'Write down the equation of the asymptote of the curve $y=\\ln(2x-4)$.',
    part: { t: 'line', a: 'x=2' }, type: 'Type an equation, e.g. x = 5.' }
];

if (typeof module !== 'undefined') module.exports = { DIAG_SCHEMA, DIAG_VERSIONS, DIAG_SECTIONS, DIAG_LINKS, DIAG_ITEMS };
