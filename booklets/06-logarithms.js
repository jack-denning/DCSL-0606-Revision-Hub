/* 0606 Logarithms booklet */
/* ===== Booklet content: 0606 Topic 6 Logarithms booklet ===== */
const R = String.raw;
const TF = ['True', 'False'];
const LOGX = { t: 'expr', vars: ['x', 'y'], dom: [0.4, 4] };

// helpers to build fill-in templates
const logForm = (b, n, x) => ({ t: 'fill', pieces: [{ tex: R`\log` }, { s: 0, sub: 1 }, { s: 1 }, { tex: '=' }, { s: 2 }], slots: [{ a: b }, { a: n }, { a: x }], show: R`\log_{${b}} ${n} = ${x}`,
  wrongs: [{ v: [b, x, n], msg: R`Check which number goes where: in $\log_a n = x$, $x$ is the power.` }] });
const idxForm = (b, x, n) => ({ t: 'fill', pieces: [{ s: 0 }, { s: 1, sup: 1 }, { tex: '=' }, { s: 2 }], slots: [{ a: b }, { a: x }, { a: n }],
  wrongs: [{ v: [b, n, x], msg: R`Check which number goes where: the log is the power, so it goes up top.` }] });
const powOf = (lhs, b, x) => ({ t: 'fill', pieces: [{ tex: `${lhs} = ${b}` }, { s: 0, sup: 1 }], slots: [{ a: x }] });

const WORKSHEET = {
  id: '06', num: '6', pdf: 'pdfs/0606-06-logarithms.pdf',
  course: 'Additional Mathematics 0606',
  topic: 'Logarithms',
  sections: [
    /* ---------------- 1 ---------------- */
    {
      id: 'warmup', tab: 'Warm-up', num: '1', title: 'Warm-up: indices',
      note: R`<span class="lawrow">$a^0=1$</span> <span class="lawrow">$a^{-n}=\dfrac{1}{a^n}$</span> <span class="lawrow">$a^{\frac1n}=\sqrt[n]{a}$</span> <span class="lawrow">$a^m\times a^n=a^{m+n}$</span> <span class="lawrow">$(a^m)^n=a^{mn}$</span>`,
      qs: [
        {
          n: 1, stem: 'Write each number as a power of 2.', calc: false,
          hint: R`Think about how many 2s you multiply together. A fraction means a negative power, and a root means a fractional power.`,
          parts: [
            { l: 'a', ...powOf('16', 2, '4'), show: R`16=2^4`, hint: R`$2\times2\times2\times2=16$. How many 2s is that?` },
            { l: 'b', ...powOf(R`\tfrac18`, 2, '-3'), show: R`\tfrac18=2^{-3}`, hint: R`$8=2^3$, and $\tfrac{1}{a^n}=a^{-n}$.` },
            { l: 'c', ...powOf(R`\sqrt2`, 2, '1/2'), show: R`\sqrt2=2^{\frac12}`, hint: R`A square root is the same as the power $\tfrac12$. Type it as 1/2.` },
            { l: 'd', ...powOf('1', 2, '0'), show: R`1=2^0`, hint: R`Any number to the power 0 is 1.` },
          ]
        },
        {
          n: 2, stem: 'Write each number as a power of 3.', calc: false,
          hint: R`Think about how many 3s you multiply together. A fraction means a negative power, and a root means a fractional power.`,
          parts: [
            { l: 'a', ...powOf('81', 3, '4'), show: R`81=3^4`, hint: R`$3\times3=9$, $9\times3=27$, $27\times3=81$. How many 3s?` },
            { l: 'b', ...powOf(R`\tfrac19`, 3, '-2'), show: R`\tfrac19=3^{-2}`, hint: R`$9=3^2$, and $\tfrac{1}{a^n}=a^{-n}$.` },
            { l: 'c', ...powOf(R`\sqrt[3]{3}`, 3, '1/3'), show: R`\sqrt[3]{3}=3^{\frac13}`, hint: R`A cube root is the same as the power $\tfrac13$.` },
            { l: 'd', ...powOf(R`9\sqrt3`, 3, '5/2'), show: R`9\sqrt3=3^{\frac52}`, hint: R`Write $9=3^2$ and $\sqrt3=3^{\frac12}$, then use $a^m\times a^n=a^{m+n}$.` },
          ]
        },
      ]
    },

    /* ---------------- 2 ---------------- */
    {
      id: 'whatis', tab: 'What is a log?', num: '2', title: 'What is a logarithm?',
      note: R`$\log_a n$ is the power you raise $a$ to in order to get $n$. We call $a$ the <b>base</b>.<div class="dm">$a^x = n \quad\Longleftrightarrow\quad \log_a n = x$</div>`,
      examples: [{
        q: '',
        rows: [
          [R`\text{(a) Write } 2^5=32 \text{ in logarithm form.}`, R`\log_2 32 = 5`, 'the base stays the base'],
          [R`\text{(b) Write } \log_3 81=4 \text{ in index form.}`, R`3^4=81`, ''],
          [R`\text{(c) Write } 8^{\frac23}=4 \text{ in logarithm form.}`, R`\log_8 4=\tfrac23`, 'logs can be fractions or negative'],
        ], cols: 3
      }],
      qs: [
        {
          n: 3, stem: 'Write in logarithm form.', calc: false,
          hint: R`Use $a^x=n \Leftrightarrow \log_a n=x$. The number being raised to a power is the base, and the power is the answer to the log.`,
          parts: [
            { l: 'a', q: R`$3^2=9$`, ...logForm('3', '9', '2'), show: R`\log_3 9=2` },
            { l: 'b', q: R`$10^3=1000$`, ...logForm('10', '1000', '3'), show: R`\log_{10} 1000=3 \ \text{ (or } \lg 1000=3)` },
            { l: 'c', q: R`$2^{-3}=\tfrac18$`, ...logForm('2', '1/8', '-3'), show: R`\log_2 \tfrac18=-3`, hint: R`The base is 2 and the power is $-3$. Type the fraction as 1/8.` },
            { l: 'd', q: R`$25^{\frac12}=5$`, ...logForm('25', '5', '1/2'), show: R`\log_{25} 5=\tfrac12`, hint: R`The base is 25 and the power is $\tfrac12$ (type 1/2).` },
            { l: 'e', q: R`$7^0=1$`, ...logForm('7', '1', '0'), show: R`\log_7 1=0` },
          ]
        },
        {
          n: 4, stem: 'Write in index form.', calc: false,
          hint: R`Use $\log_a n=x \Leftrightarrow a^x=n$. The base of the log becomes the number at the bottom, and the answer to the log becomes the power.`,
          parts: [
            { l: 'a', q: R`$\log_2 16=4$`, ...idxForm('2', '4', '16'), show: R`2^4=16` },
            { l: 'b', q: R`$\log_5 25=2$`, ...idxForm('5', '2', '25'), show: R`5^2=25` },
            { l: 'c', q: R`$\log_{10}0.1=-1$`, ...idxForm('10', '-1', '0.1'), show: R`10^{-1}=0.1` },
            { l: 'd', q: R`$\log_9 3=\tfrac12$`, ...idxForm('9', '1/2', '3'), show: R`9^{\frac12}=3` },
            { l: 'e', q: R`$\log_4 1=0$`, ...idxForm('4', '0', '1'), show: R`4^0=1` },
          ]
        },
      ]
    },

    /* ---------------- 3 ---------------- */
    {
      id: 'values', tab: 'Values', num: '3', title: 'Finding the value of a logarithm',
      note: R`To find $\log_a n$, write $n$ as a power of $a$: $\ \log_a a^k = k$. In particular $\log_a a=1$ and $\log_a 1=0$.<br>$\lg x$ means $\log_{10}x$. $\ \ln x$ means $\log_e x$, where $e\approx 2.718$. You cannot take the log of 0 or a negative number.`,
      examples: [{
        q: R`Find, without a calculator, (a) $\log_2 32$ (b) $\log_3\tfrac19$ (c) $\log_4 2$ (d) $\log_8 4$`,
        rows: [
          [R`\text{(a)}\quad \log_2 32=\log_2 2^5 = 5`, ''],
          [R`\text{(b)}\quad \log_3 \tfrac19=\log_3 3^{-2}=-2`, R`$\tfrac19 = 3^{-2}$`],
          [R`\text{(c)}\quad \log_4 2 = \tfrac12`, R`$4^{\frac12}=\sqrt4=2$`],
          [R`\text{(d)}\quad 8=2^3,\ 4=2^2, \text{ so } 4 = 8^{\frac23}.\ \ \log_8 4=\tfrac23`, 'write both as powers of the same number'],
        ]
      }],
      qs: [
        {
          n: 5, stem: 'Find the exact value of', calc: false,
          hint: R`Ask: "what power of the base gives this number?" Write the number as a power of the base.`,
          parts: [
            { l: 'a', q: R`$\log_2 8$`, t: 'num', a: '3', show: '3' },
            { l: 'b', q: R`$\log_5 125$`, t: 'num', a: '3', show: '3' },
            { l: 'c', q: R`$\lg 1000$`, t: 'num', a: '3', show: '3', hint: R`$\lg$ means base 10. What power of 10 is 1000?` },
            { l: 'd', q: R`$\log_7 7$`, t: 'num', a: '1', show: '1', hint: R`$7 = 7^{?}$` },
            { l: 'e', q: R`$\log_6 1$`, t: 'num', a: '0', show: '0', hint: R`What power of 6 gives 1?` },
            { l: 'f', q: R`$\log_3\tfrac13$`, t: 'num', a: '-1', show: '-1', hint: R`A fraction like $\tfrac13$ is a negative power of 3.` },
            { l: 'g', q: R`$\log_2\tfrac1{16}$`, t: 'num', a: '-4', show: '-4', wrong: [{ v: '4', msg: R`Nearly. Since it's $\tfrac{1}{16}$, the power is negative.` }], hint: R`$16=2^4$, so $\tfrac1{16}=2^{?}$` },
            { l: 'h', q: R`$\lg 0.01$`, t: 'num', a: '-2', show: '-2', wrong: [{ v: '2', msg: R`Nearly. $0.01$ is less than 1, so the power is negative.` }], hint: R`$0.01=\tfrac{1}{100}$. Write that as a power of 10.` },
            { l: 'i', q: R`$\log_9 3$`, t: 'num', a: '1/2', show: R`\tfrac12`, wrong: [{ v: '2', msg: R`That's $\log_3 9$. Here you need the power of 9 that gives 3.` }], hint: R`3 is the square root of 9.` },
            { l: 'j', q: R`$\log_4 8$`, t: 'num', a: '3/2', show: R`\tfrac32`, hint: R`Write both as powers of 2: $4=2^2$ and $8=2^3$. Then $8 = 4^{?}$` },
            { l: 'k', q: R`$\ln e^5$`, t: 'num', a: '5', show: '5', hint: R`$\ln$ means base $e$. What power of $e$ is $e^5$?` },
            { l: 'l', q: R`$\log_{27}9$`, t: 'num', a: '2/3', show: R`\tfrac23`, hint: R`Write both as powers of 3: $27=3^3$ and $9=3^2$. Then $9 = 27^{?}$` },
          ]
        },
        {
          n: 6, stem: 'Use your calculator to find, to 3 significant figures,', calc: true,
          hint: R`Use the $\log$ key for base 10, the $\ln$ key for base $e$, and the $\log_{\square}\square$ key for other bases.`,
          parts: [
            { l: 'a', q: R`$\lg 50$`, t: 'num', a: 'lg(50)', show: '1.70' },
            { l: 'b', q: R`$\ln 10$`, t: 'num', a: 'ln(10)', show: '2.30' },
            { l: 'c', q: R`$\log_3 20$`, t: 'num', a: 'log_3(20)', show: '2.73' },
            { l: 'd', q: R`$\log_2 0.3$`, t: 'num', a: 'log_2(0.3)', show: '-1.74', hint: R`0.3 is less than 1, so expect a negative answer.` },
          ]
        },
        {
          n: 7, stem: 'True or false?', calc: false,
          hint: R`Turn each statement into index form and check whether it is true.`,
          parts: [
            { l: 'a', q: R`$\log_2 32 = 5$`, t: 'choice', opts: TF, a: 0 },
            { l: 'b', q: R`$\log_3\tfrac19 = 2$`, t: 'choice', opts: TF, a: 1, hint: R`Is $3^2$ equal to $\tfrac19$?` },
            { l: 'c', q: R`$\log_7 1 = 0$`, t: 'choice', opts: TF, a: 0, hint: R`Is $7^0$ equal to 1?` },
            { l: 'd', q: R`$\lg 0.1 = \tfrac1{10}$`, t: 'choice', opts: TF, a: 1, hint: R`Which power of 10 gives $0.1$?` },
            { l: 'e', q: R`$\log_2 0.125 = -\log_2 8$`, t: 'choice', opts: TF, a: 0, hint: R`$0.125=\tfrac18$. Work out both sides.` },
            { l: 'f', q: R`$\log_5 x = 3 \Rightarrow x=15$`, t: 'choice', opts: TF, a: 1, hint: R`In index form, $\log_5 x=3$ means $x = 5^3$.` },
          ]
        },
        {
          n: 8, calc: false,
          hint: R`Find the powers of the base either side of the number.`,
          parts: [
            { l: 'a', q: R`Explain why $\log_2 50$ must be between 5 and 6.`, t: 'self', show: R`$2^5=32$ and $2^6=64$. Since $32<50<64$, the power of 2 that gives 50 is between 5 and 6.`, hint: R`Work out $2^5$ and $2^6$. Where does 50 fit?` },
            { l: 'b', q: R`Between which two whole numbers does $\lg 4000$ lie?`, t: 'list', noX: true, a: ['3', '4'], show: R`3 \text{ and } 4`, hint: R`Work out $10^3$ and $10^4$. Where does 4000 fit? Type both numbers, separated by a comma.` },
          ]
        },
      ]
    },

    /* ---------------- 4 ---------------- */
    {
      id: 'simple', tab: 'Simple equations', num: '4', title: 'Solving simple log equations',
      note: R`Rewrite the equation in index form: $\ \log_a x = k \;\Rightarrow\; x=a^k$. A base must be positive.`,
      examples: [{
        q: R`Solve (a) $\log_3 x = 4$ (b) $\log_x 49=2$ (c) $\log_2(x-1)=3$`,
        rows: [
          [R`\text{(a)}\quad x=3^4=81`, ''],
          [R`\text{(b)}\quad x^2=49 \;\Rightarrow\; x=7`, R`$x=-7$ is rejected: a base can't be negative`],
          [R`\text{(c)}\quad x-1=2^3=8 \;\Rightarrow\; x=9`, ''],
        ]
      }],
      qs: [
        {
          n: 9, stem: 'Solve', calc: false,
          hint: R`Rewrite in index form: $\log_a x = k$ means $x=a^k$.`,
          parts: [
            { l: 'a', q: R`$\log_2 x=5$`, t: 'list', a: ['32'], show: 'x=32', wrong: [{ v: '10', msg: R`$\log_2 x=5$ means $x=2^5$, not $2\times5$.` }, { v: '25', msg: R`$\log_2 x=5$ means $x=2^5$, not $5^2$.` }] },
            { l: 'b', q: R`$\log_5 x=-1$`, t: 'list', a: ['1/5'], show: R`x=\tfrac15`, wrong: [{ v: '-5', msg: R`$5^{-1}$ is not $-5$. A negative power means a fraction.` }] },
            { l: 'c', q: R`$\lg x=3$`, t: 'list', a: ['1000'], show: 'x=1000', hint: R`$\lg$ means base 10, so $x=10^3$.` },
            { l: 'd', q: R`$\log_x 81 = 4$`, t: 'list', a: ['3'], show: 'x=3', reject: { '-3': R`$x=-3$ must be rejected: a base must be positive.` }, hint: R`In index form this is $x^4=81$.` },
            { l: 'e', q: R`$\log_x 8=3$`, t: 'list', a: ['2'], show: 'x=2', hint: R`In index form this is $x^3=8$.` },
            { l: 'f', q: R`$\ln x=2$`, t: 'list', a: ['e^2'], exact: true, show: R`x=e^2`, hint: R`$\ln$ means base $e$, so $x=e^{?}$. You can type e^2.` },
            { l: 'g', q: R`$\log_3(2x+1)=2$`, t: 'list', a: ['4'], show: 'x=4', hint: R`In index form this is $2x+1=3^2$. Then solve for $x$.` },
            { l: 'h', q: R`$\log_4(x-3)=\tfrac12$`, t: 'list', a: ['5'], show: 'x=5', hint: R`In index form this is $x-3=4^{\frac12}$, and $4^{\frac12}=\sqrt4$.` },
            { l: 'i', q: R`$\log_x 4=\tfrac12$`, t: 'list', a: ['16'], show: 'x=16', wrong: [{ v: '2', msg: R`$\log_x 4=\tfrac12$ means $x^{\frac12}=4$, so $\sqrt{x}=4$.` }], hint: R`In index form this is $x^{\frac12}=4$, so $\sqrt{x}=4$.` },
          ]
        },
      ]
    },

    /* ---------------- 5 ---------------- */
    {
      id: 'laws', tab: 'Laws', num: '5', title: 'Laws of logarithms',
      note: R`<div class="dm laws">$\log_a x+\log_a y=\log_a(xy)$ $\log_a x-\log_a y=\log_a\!\left(\dfrac{x}{y}\right)$ $k\log_a x=\log_a\!\left(x^k\right)$</div>The base must be the same in each law. Watch out: $\log_a(x+y)$ does <b>not</b> simplify.`,
      examples: [{
        title: '(combining)',
        q: R`Write as a single logarithm. (a) $\log_2 5+\log_2 3$ (b) $2\lg 6-\lg 4$ (c) $1+\lg 3$`,
        rows: [
          [R`\text{(a)}\quad \log_2(5\times3)=\log_2 15`, ''],
          [R`\text{(b)}\quad \lg 6^2-\lg4=\lg36-\lg4=\lg 9`, 'power law first, then divide'],
          [R`\text{(c)}\quad \lg10+\lg3=\lg30`, R`write the number as a log: $1=\lg 10$`],
        ]
      }, {
        title: '(splitting up)', at: 11,
        q: R`(a) Write $\log_a\!\left(\dfrac{x^2y}{z^3}\right)$ in terms of $\log_a x$, $\log_a y$ and $\log_a z$.<br>(b) Given that $\log_a 2=p$ and $\log_a 3=q$, write $\log_a 12$ in terms of $p$ and $q$.`,
        rows: [
          [R`\text{(a)}\quad \log_a x^2+\log_a y-\log_a z^3 = 2\log_a x+\log_a y-3\log_a z`, ''],
          [R`\text{(b)}\quad \log_a 12=\log_a(2^2\times 3)=2\log_a 2+\log_a 3 = 2p+q`, 'write 12 using only 2s and 3s'],
        ]
      }],
      qs: [
        {
          n: 10, stem: 'Write as a single logarithm.', calc: false,
          hint: R`Use the power law first to move any number in front up as a power. Then add logs by multiplying, and subtract logs by dividing.`,
          parts: [
            { l: 'a', q: R`$\log_3 4+\log_3 5$`, t: 'fill', pieces: [{ tex: R`\log_3` }, { s: 0 }], slots: [{ a: '20' }], show: R`\log_3 20`, wrongs: [{ v: ['9'], msg: R`Adding logs means <b>multiplying</b> the numbers, not adding them.` }] },
            { l: 'b', q: R`$\log_2 36-\log_2 4$`, t: 'fill', pieces: [{ tex: R`\log_2` }, { s: 0 }], slots: [{ a: '9' }], show: R`\log_2 9`, wrongs: [{ v: ['32'], msg: R`Subtracting logs means <b>dividing</b> the numbers, not subtracting them.` }] },
            { l: 'c', q: R`$3\lg 2$`, t: 'fill', pieces: [{ tex: R`\lg` }, { s: 0 }], slots: [{ a: '8' }], show: R`\lg 8`, wrongs: [{ v: ['6'], msg: R`The power law gives $\lg 2^3$, not $\lg(3\times2)$.` }], hint: R`Use $k\log_a x=\log_a x^k$.` },
            { l: 'd', q: R`$2\lg 5+\lg 4$`, t: 'fill', pieces: [{ tex: R`\lg` }, { s: 0 }], slots: [{ a: '100' }], show: R`\lg 100`, hint: R`First $2\lg 5=\lg 25$. Then add the logs.` },
            { l: 'e', q: R`$3\log_5 2+\log_5 10$`, t: 'fill', pieces: [{ tex: R`\log_5` }, { s: 0 }], slots: [{ a: '80' }], show: R`\log_5 80`, hint: R`First $3\log_5 2=\log_5 8$. Then add the logs.` },
            { l: 'f', q: R`$\tfrac12\lg 25-\lg 10$`, t: 'fill', pieces: [{ tex: R`\lg` }, { s: 0 }], slots: [{ a: '0.5' }], show: R`\lg 0.5`, hint: R`$\tfrac12\lg 25=\lg 25^{\frac12}=\lg 5$. Then subtract the logs.` },
            { l: 'g', q: R`$1+\lg 7$`, t: 'fill', pieces: [{ tex: R`\lg` }, { s: 0 }], slots: [{ a: '70' }], show: R`\lg 70`, wrongs: [{ v: ['8'], msg: R`The 1 isn't a number inside the log. Write it as a log first: $1=\lg 10$.` }], hint: R`Write 1 as a log: $1=\lg 10$.` },
            { l: 'h', q: R`$2-\lg 4$`, t: 'fill', pieces: [{ tex: R`\lg` }, { s: 0 }], slots: [{ a: '25' }], show: R`\lg 25`, hint: R`Write 2 as a log: $2=\lg 100$.` },
            { l: 'i', q: R`$1+2\lg x-\lg y$`, t: 'fill', pieces: [{ tex: R`\lg\Big(` }, { s: 0, wide: 1 }, { tex: R`\Big)` }], slots: [{ a: '10x^2/y', ...LOGX }], show: R`\lg\dfrac{10x^2}{y}`, hint: R`Write $1=\lg 10$ and $2\lg x=\lg x^2$, then combine. Type your answer like 10x^2/y.` },
          ]
        },
        {
          n: 11, stem: R`Write in terms of $\log_a x$, $\log_a y$ and $\log_a z$. Fill in the numbers.`, calc: false,
          hint: R`Split multiplication into $+$ and division into $-$. Then bring powers down to the front.`,
          parts: [
            { l: 'a', q: R`$\log_a(xy)$`, t: 'fill', pieces: [{ s: 0 }, { tex: R`\log_a x\;+` }, { s: 1 }, { tex: R`\log_a y` }], slots: [{ a: '1' }, { a: '1' }], show: R`\log_a x+\log_a y` },
            { l: 'b', q: R`$\log_a x^3$`, t: 'fill', pieces: [{ s: 0 }, { tex: R`\log_a x` }], slots: [{ a: '3' }], show: R`3\log_a x` },
            { l: 'c', q: R`$\log_a\!\left(\dfrac{x}{y^2}\right)$`, t: 'fill', pieces: [{ s: 0 }, { tex: R`\log_a x\;+` }, { s: 1 }, { tex: R`\log_a y` }], slots: [{ a: '1' }, { a: '-2' }], show: R`\log_a x-2\log_a y`, wrongs: [{ v: ['1', '2'], msg: R`$y^2$ is on the bottom, so its log is subtracted. The number in front of $\log_a y$ should be negative.` }] },
            { l: 'd', q: R`$\log_a(x^2y^4z)$`, t: 'fill', pieces: [{ s: 0 }, { tex: R`\log_a x\;+` }, { s: 1 }, { tex: R`\log_a y\;+` }, { s: 2 }, { tex: R`\log_a z` }], slots: [{ a: '2' }, { a: '4' }, { a: '1' }], show: R`2\log_a x+4\log_a y+\log_a z` },
            { l: 'e', q: R`$\log_a\sqrt{x}$`, t: 'fill', pieces: [{ s: 0 }, { tex: R`\log_a x` }], slots: [{ a: '1/2' }], show: R`\tfrac12\log_a x`, hint: R`$\sqrt{x}=x^{\frac12}$. Type the number as 1/2.` },
            { l: 'f', q: R`$\log_a(ax^2)$`, t: 'fill', pieces: [{ s: 0 }, { tex: '+' }, { s: 1 }, { tex: R`\log_a x` }], slots: [{ a: '1' }, { a: '2' }], show: R`1+2\log_a x`, hint: R`Split it into $\log_a a+\log_a x^2$. What is $\log_a a$?` },
          ]
        },
        {
          n: 12, stem: R`Given that $\log_a 2=p$ and $\log_a 5=q$, write in terms of $p$ and $q$:`, calc: false,
          hint: R`Write the number using only 2s and 5s (multiplying and dividing), then split it up with the laws.`,
          parts: [
            { l: 'a', q: R`$\log_a 10$`, t: 'expr', vars: ['p', 'q'], a: 'p+q', show: 'p+q', hint: R`$10=2\times5$.` },
            { l: 'b', q: R`$\log_a 8$`, t: 'expr', vars: ['p', 'q'], a: '3p', show: '3p', hints: [{ e: 'p^3', msg: R`The power law brings the 3 down to the front: $\log_a 2^3=3\log_a 2$.` }], hint: R`$8=2^3$.` },
            { l: 'c', q: R`$\log_a 50$`, t: 'expr', vars: ['p', 'q'], a: 'p+2q', show: 'p+2q', hint: R`$50=2\times5^2$.` },
            { l: 'd', q: R`$\log_a 2.5$`, t: 'expr', vars: ['p', 'q'], a: 'q-p', show: 'q-p', hints: [{ e: 'p-q', msg: R`$2.5=\tfrac52$, so it's $\log_a 5-\log_a 2$.` }], hint: R`$2.5=\tfrac{5}{2}$.` },
            { l: 'e', q: R`$\log_a 0.4$`, t: 'expr', vars: ['p', 'q'], a: 'p-q', show: 'p-q', hints: [{ e: 'q-p', msg: R`$0.4=\tfrac25$, so it's $\log_a 2-\log_a 5$.` }], hint: R`$0.4=\tfrac{2}{5}$.` },
            { l: 'f', q: R`$\log_a 4a$`, t: 'expr', vars: ['p', 'q'], a: '2p+1', show: '2p+1', hint: R`$\log_a 4a=\log_a 4+\log_a a$. What is $\log_a a$?` },
          ]
        },
        {
          n: 13, stem: 'Find the exact value of', calc: false,
          hint: R`Combine into a single log first. The number inside should then be a simple power of the base.`,
          parts: [
            { l: 'a', q: R`$\log_2 24-\log_2 3$`, t: 'num', a: '3', show: '3', hint: R`$\log_2 24-\log_2 3=\log_2 8$.` },
            { l: 'b', q: R`$\lg 4+\lg 25$`, t: 'num', a: '2', show: '2', hint: R`$\lg 4+\lg 25=\lg 100$.` },
            { l: 'c', q: R`$\log_6 4+\log_6 9$`, t: 'num', a: '2', show: '2', hint: R`$4\times9=36$. What power of 6 is 36?` },
            { l: 'd', q: R`$\log_3 36-2\log_3 2$`, t: 'num', a: '2', show: '2', hint: R`First $2\log_3 2=\log_3 4$. Then $\log_3 36-\log_3 4=\log_3 9$.` },
            { l: 'e', q: R`$2\lg2-(\lg5+\lg8)$`, t: 'num', a: '-1', show: '-1', hint: R`$2\lg 2=\lg 4$ and $\lg5+\lg8=\lg 40$. Then $\lg\tfrac{4}{40}$.` },
          ]
        },
      ]
    },

    /* ---------------- 6 ---------------- */
    {
      id: 'lawseq', tab: 'Equations with laws', num: '6', title: 'Solving log equations using the laws',
      note: R`<b>1</b> Use the laws to get a single log on each side (power law first). <b>2</b> Remove the log: write in index form, or if $\log_a A=\log_a B$ then $A=B$. <b>3</b> Solve. <b>4</b> Check each answer: reject any value that makes you take the log of zero or a negative number.`,
      examples: [{
        q: R`Solve $\log_3(x+11)-\log_3(x-5)=2$.`,
        rows: [
          [R`\log_3\!\left(\frac{x+11}{x-5}\right)=2`, 'division law'],
          [R`\frac{x+11}{x-5}=3^2=9`, 'index form'],
          [R`x+11=9x-45 \;\Rightarrow\; 56=8x \;\Rightarrow\; x=7`, R`check: $7+11>0$ and $7-5>0$ ✓`],
        ]
      }, {
        q: R`Solve $\lg x+\lg(x-3)=1$.`,
        rows: [
          [R`\lg\big(x(x-3)\big)=1`, 'multiplication law'],
          [R`x^2-3x=10 \;\Rightarrow\; (x-5)(x+2)=0`, R`$1=\lg10$, so $x(x-3)=10$`],
          [R`x=5`, R`$x=-2$ is rejected, since $\lg(-2)$ is undefined`],
        ]
      }],
      qs: [
        {
          n: 14, stem: 'Solve', calc: false,
          hint: R`Get a single log on each side, remove the logs, then solve. Check that each answer doesn't make you take the log of a negative number.`,
          parts: [
            { l: 'a', q: R`$\log_2 x+\log_2 3=\log_2 12$`, t: 'list', a: ['4'], show: 'x=4', hint: R`The left side is $\log_2 3x$, so $3x=12$.` },
            { l: 'b', q: R`$\lg x-\lg 5=1$`, t: 'list', a: ['50'], show: 'x=50', hint: R`The left side is $\lg\tfrac{x}{5}$, so $\tfrac{x}{5}=10^1$.` },
            { l: 'c', q: R`$3\log_6 2+\log_6 x=2$`, t: 'list', a: ['9/2'], show: 'x=4.5', hint: R`$3\log_6 2=\log_6 8$, so the left side is $\log_6 8x$ and $8x=6^2$.` },
            { l: 'd', q: R`$\log_2(x+10)-\log_2(x-5)=4$`, t: 'list', a: ['6'], show: 'x=6', hint: R`Combine to get $\dfrac{x+10}{x-5}=2^4$, then multiply both sides by $x-5$.` },
            { l: 'e', q: R`$2\log_5 x=1+\log_5 6$`, t: 'list', a: ['sqrt(30)'], exact: true, show: R`x=\sqrt{30}`, reject: { '-sqrt(30)': R`$-\sqrt{30}$ must be rejected: you can't take the log of a negative number.` }, hint: R`$2\log_5 x=\log_5 x^2$ and $1+\log_5 6=\log_5 30$. Type a square root as sqrt(…) or √.` },
            { l: 'f', q: R`$\log_3 x+\log_3(x+2)=1$`, t: 'list', a: ['1'], show: 'x=1', reject: { '-3': R`$x=-3$ must be rejected: $\log_3(-3)$ is undefined.` }, hint: R`Combine to get $x(x+2)=3$, then solve the quadratic.` },
            { l: 'g', q: R`$\log_3(x+1)=1+2\log_3(x-1)$`, t: 'list', a: ['2'], show: 'x=2', reject: { '1/3': R`$x=\tfrac13$ must be rejected: it makes $x-1$ negative.` }, hint: R`The right side is $\log_3 3(x-1)^2$, so $x+1=3(x-1)^2$. Expand and solve the quadratic.` },
            { l: 'h', q: R`$\log_4(x+6)-\log_4 x=1.5$`, t: 'list', a: ['6/7'], show: R`x=\tfrac67`, hint: R`Combine to get $\dfrac{x+6}{x}=4^{1.5}$. Note that $4^{1.5}=(\sqrt4)^3$.` },
          ]
        },
      ]
    },

    /* ---------------- 7 ---------------- */
    {
      id: 'expo', tab: 'Exponential equations', num: '7', title: 'Exponential equations',
      note: R`If both sides can be written as powers of the same number, make the powers equal.<br>Otherwise take logs of both sides and use the power law: $\ a^x=b \;\Rightarrow\; x\lg a=\lg b \;\Rightarrow\; x=\dfrac{\lg b}{\lg a}$. Use $\ln$ when there is an $e$.`,
      examples: [{
        q: R`Solve (a) $3^{2x-1}=27$ (b) $5^x=40$ (c) $e^{2x}=9$ (d) $4^x=3^{x+1}$, giving (b)–(d) to 3 s.f.`,
        rows: [
          [R`\text{(a)}\quad 3^{2x-1}=3^3 \;\Rightarrow\; 2x-1=3 \;\Rightarrow\; x=2`, 'same base, so powers are equal'],
          [R`\text{(b)}\quad x\lg5=\lg40 \;\Rightarrow\; x=\frac{\lg40}{\lg5}=2.29`, 'take lg of both sides'],
          [R`\text{(c)}\quad 2x=\ln9 \;\Rightarrow\; x=\tfrac12\ln9=1.10`, R`$\ln e^{2x}=2x$`],
          [R`\text{(d)}\quad x\lg4=(x+1)\lg3 \;\Rightarrow\; x\lg4-x\lg3=\lg3`, R`expand, collect the $x$ terms`],
          [R`\phantom{\text{(d)}}\quad x(\lg4-\lg3)=\lg3 \;\Rightarrow\; x=\frac{\lg3}{\lg4-\lg3}=3.82`, 'factorise'],
        ]
      }],
      qs: [
        {
          n: 15, stem: 'Solve', calc: false,
          hint: R`Write both sides as powers of the same number, then make the powers equal.`,
          parts: [
            { l: 'a', q: R`$2^x=32$`, t: 'list', a: ['5'], show: 'x=5', hint: R`$32=2^{?}$` },
            { l: 'b', q: R`$3^{x+1}=81$`, t: 'list', a: ['3'], show: 'x=3', wrong: [{ v: '4', msg: R`$x+1=4$, so what is $x$?` }], hint: R`$81=3^4$, so $x+1=4$.` },
            { l: 'c', q: R`$5^{2x}=\tfrac1{25}$`, t: 'list', a: ['-1'], show: 'x=-1', hint: R`$\tfrac1{25}=5^{-2}$, so $2x=-2$.` },
            { l: 'd', q: R`$4^x=8$`, t: 'list', a: ['3/2'], show: R`x=\tfrac32`, hint: R`Write both as powers of 2: $(2^2)^x=2^3$, so $2x=3$.` },
            { l: 'e', q: R`$9^x=27^{x-1}$`, t: 'list', a: ['3'], show: 'x=3', hint: R`Write both as powers of 3: $3^{2x}=3^{3(x-1)}$.` },
            { l: 'f', q: R`$2^x\times4^{x+1}=32$`, t: 'list', a: ['1'], show: 'x=1', hint: R`$4^{x+1}=2^{2x+2}$. Multiplying adds the powers, so $x+2x+2=5$.` },
          ]
        },
        {
          n: 16, stem: 'Solve, giving your answers to 3 significant figures.', calc: true,
          hint: R`Get the power on its own, then take lg (or ln if there's an $e$) of both sides and bring the power down.`,
          parts: [
            { l: 'a', q: R`$2^x=10$`, t: 'num', a: 'lg(10)/lg(2)', show: 'x=3.32', hint: R`$x\lg2=\lg10$, so $x=\dfrac{\lg 10}{\lg 2}$.` },
            { l: 'b', q: R`$7^x=3$`, t: 'num', a: 'lg(3)/lg(7)', show: 'x=0.565', wrong: [{ v: 'lg(7)/lg(3)', msg: R`Upside down. $x\lg 7=\lg 3$, so divide by $\lg 7$.` }] },
            { l: 'c', q: R`$3^{2x}=50$`, t: 'num', a: 'lg(50)/(2lg(3))', show: 'x=1.78', wrong: [{ v: 'lg(50)/lg(3)', msg: R`That's the value of $2x$. Now halve it.` }], hint: R`$2x\lg3=\lg50$. Find $2x$, then halve it.` },
            { l: 'd', q: R`$e^x=15$`, t: 'num', a: 'ln(15)', show: 'x=2.71', hint: R`Take ln of both sides: $x=\ln 15$.` },
            { l: 'e', q: R`$5e^{3x}=20$`, t: 'num', a: 'ln(4)/3', show: 'x=0.462', wrong: [{ v: 'ln(20)/3', msg: R`Divide by 5 first, so that $e^{3x}$ is on its own.` }], hint: R`Divide by 5 first: $e^{3x}=4$. Then $3x=\ln 4$.` },
            { l: 'f', q: R`$2^{x-1}=9$`, t: 'num', a: '1+lg(9)/lg(2)', show: 'x=4.17', wrong: [{ v: 'lg(9)/lg(2)', msg: R`That's the value of $x-1$. Now add 1.` }], hint: R`$(x-1)\lg2=\lg9$. Find $x-1$, then add 1.` },
            { l: 'g', q: R`$3^{x+2}=5^x$`, t: 'num', a: '2lg(3)/(lg(5)-lg(3))', show: 'x=4.30', hint: R`$(x+2)\lg3=x\lg5$. Expand, collect the $x$ terms on one side, then factorise, just like Worked example 8(d).` },
            { l: 'h', q: R`$4^{2x+1}=7^x$`, t: 'num', a: '-lg(4)/(2lg(4)-lg(7))', show: 'x=-1.68', hint: R`$(2x+1)\lg4=x\lg7$. Expand, collect the $x$ terms on one side, then factorise. Expect a negative answer.` },
          ]
        },
      ]
    },

    /* ---------------- 8 ---------------- */
    {
      id: 'base', tab: 'Change of base', num: '8', title: 'Change of base',
      note: R`<div class="dm laws">$\log_a b=\dfrac{\log_c b}{\log_c a}\ \ \text{(in the List of formulas)}$ $\log_a b=\dfrac{1}{\log_b a}$</div>Use it to work out logs on a calculator, or to change every log in an equation to the same base.`,
      examples: [{
        q: R`(a) Find $\log_3 10$ to 3 s.f. (b) Solve $\log_2 x+\log_8 x=8$. (c) Solve $\log_2 x-6\log_x 2=1$.`,
        rows: [
          [R`\text{(a)}\quad \log_3 10=\frac{\lg10}{\lg3}=2.10`, ''],
          [R`\text{(b)}\quad \log_8 x=\frac{\log_2 x}{\log_2 8}=\tfrac13\log_2 x`, 'change to base 2'],
          [R`\phantom{\text{(b)}}\quad \tfrac43\log_2 x=8 \;\Rightarrow\; \log_2 x=6 \;\Rightarrow\; x=2^6=64`, ''],
          [R`\text{(c)}\quad \text{Let } u=\log_2 x, \text{ so } \log_x 2=\frac1u.`, 'substitute'],
          [R`\phantom{\text{(c)}}\quad u-\frac6u=1 \;\Rightarrow\; u^2-u-6=0 \;\Rightarrow\; u=3 \text{ or } -2`, R`multiply by $u$`],
          [R`\phantom{\text{(c)}}\quad x=2^3=8 \text{ or } x=2^{-2}=\tfrac14`, ''],
        ]
      }],
      qs: [
        {
          n: 17, stem: 'Find, to 3 significant figures,', calc: true,
          hint: R`Use $\log_a b=\dfrac{\lg b}{\lg a}$, or the $\log_{\square}\square$ key on your calculator.`,
          parts: [
            { l: 'a', q: R`$\log_2 7$`, t: 'num', a: 'log_2(7)', show: '2.81', wrong: [{ v: 'log_7(2)', msg: R`Upside down. $\log_2 7=\dfrac{\lg 7}{\lg 2}$.` }] },
            { l: 'b', q: R`$\log_5 3$`, t: 'num', a: 'log_5(3)', show: '0.683', wrong: [{ v: 'log_3(5)', msg: R`Upside down. $\log_5 3=\dfrac{\lg 3}{\lg 5}$.` }] },
            { l: 'c', q: R`$\log_4 0.2$`, t: 'num', a: 'log_4(0.2)', show: '-1.16' },
          ]
        },
        {
          n: 18, calc: false,
          hint: R`Change every log to the same base. If you see both $\log_a x$ and $\log_x a$, let $u=\log_a x$ so that $\log_x a=\tfrac1u$.`,
          parts: [
            { l: 'a', q: R`Write $\log_4 x$ in terms of $\log_2 x$.`, t: 'fill', pieces: [{ tex: R`\log_4 x=` }, { s: 0 }, { tex: R`\log_2 x` }], slots: [{ a: '1/2' }], show: R`\log_4 x=\tfrac12\log_2 x`, wrongs: [{ v: ['2'], msg: R`Upside down. $\log_4 x=\dfrac{\log_2 x}{\log_2 4}$.` }], hint: R`$\log_4 x=\dfrac{\log_2 x}{\log_2 4}$. What is $\log_2 4$?` },
            { l: 'b', q: R`Write $\log_8 x$ in terms of $\log_2 x$.`, t: 'fill', pieces: [{ tex: R`\log_8 x=` }, { s: 0 }, { tex: R`\log_2 x` }], slots: [{ a: '1/3' }], show: R`\log_8 x=\tfrac13\log_2 x`, wrongs: [{ v: ['3'], msg: R`Upside down. $\log_8 x=\dfrac{\log_2 x}{\log_2 8}$.` }], hint: R`$\log_8 x=\dfrac{\log_2 x}{\log_2 8}$. What is $\log_2 8$?` },
            { l: 'c', q: R`Write $\log_x 3$ in terms of $\log_3 x$.`, t: 'choice', opts: ['log₃ x', '−log₃ x', '1 / log₃ x', '3 log₃ x'], a: 2, show: R`\log_x 3=\dfrac{1}{\log_3 x}`, hint: R`Swapping the base and the number turns a log upside down: $\log_a b=\dfrac{1}{\log_b a}$.` },
            { l: 'd', q: R`Solve $\log_3 x+\log_9 x=3$.`, t: 'list', a: ['9'], show: 'x=9', hint: R`$\log_9 x=\tfrac12\log_3 x$, so $\tfrac32\log_3 x=3$.` },
            { l: 'e', q: R`Solve $\log_5 x=9\log_x 5$.`, t: 'list', a: ['125', '1/125'], show: R`x=125,\ \tfrac1{125}`, hint: R`Let $u=\log_5 x$, so $u=\dfrac9u$ and $u^2=9$. There are two values of $u$, so two answers.` },
            { l: 'f', q: R`Solve $\log_2 x+\log_x 2=2.5$.`, t: 'list', a: ['4', 'sqrt(2)'], exact: true, show: R`x=4,\ \sqrt2`, hint: R`Let $u=\log_2 x$: $u+\dfrac1u=\dfrac52$. Multiply by $2u$ to get $2u^2-5u+2=0$.` },
          ]
        },
      ]
    },

    /* ---------------- 9 ---------------- */
    {
      id: 'graphs', tab: 'Graphs', num: '9', title: 'Exponential and logarithm graphs',
      note: R`$y=e^x$ passes through $(0,1)$, has asymptote $y=0$ and is always positive. $y=\ln x$ passes through $(1,0)$, has asymptote $x=0$ and only exists for $x>0$. They are inverses: reflections of each other in $y=x$.<br>$y=ke^{nx}+a$ has asymptote $y=a$. $\ y=k\ln(ax+b)$ has asymptote $ax+b=0$.`,
      noteGraph: 'basic',
      examples: [{
        q: R`Sketch $y=e^{2x}-4$, stating the asymptote and the exact coordinates of the intercepts.`,
        rows: [
          [R`\text{Asymptote: } y=-4`, R`$e^{2x}\to0$ as $x\to-\infty$`],
          [R`x=0:\ y=e^0-4=-3 \;\Rightarrow\; (0,-3)`, ''],
          [R`y=0:\ e^{2x}=4 \;\Rightarrow\; 2x=\ln4 \;\Rightarrow\; x=\tfrac12\ln4=\ln2 \;\Rightarrow\; (\ln2,0)`, ''],
        ], graph: 'ex10'
      }],
      qs: [
        {
          n: 19, stem: 'For each graph, state the equation of the asymptote and the exact coordinates of any intercepts with the axes. Then plot each graph on the grid.', calc: false,
          hint: R`For the asymptote of $e^x$ graphs: $e^x\to 0$, so look at what is added on. For ln graphs: the asymptote is where the bracket equals 0. For intercepts: put $x=0$ to cross the $y$-axis, and $y=0$ to cross the $x$-axis.`,
          parts: [
            { l: 'a', q: R`$y=e^x-1$: asymptote`, t: 'line', a: 'y=-1', show: 'y=-1', hint: R`$e^x$ gets closer and closer to 0, so $e^x-1$ gets closer to …` },
            { l: 'a', q: R`$y=e^x-1$: where it crosses the axes`, t: 'point', a: '(0,0)', show: '(0,0)', hint: R`Put $x=0$: $y=e^0-1$. It crosses both axes at the same point.` },
            { l: 'a', t: 'graph', g: 'a' },
            { l: 'b', q: R`$y=e^x+3$: asymptote`, t: 'line', a: 'y=3', show: 'y=3' },
            { l: 'b', q: R`$y=e^x+3$: $y$-intercept (it has no $x$-intercept)`, t: 'point', a: '(0,4)', show: '(0,4)', hint: R`Put $x=0$: $y=e^0+3$, and $e^0=1$.` },
            { l: 'b', t: 'graph', g: 'b' },
            { l: 'c', q: R`$y=5-e^x$: asymptote`, t: 'line', a: 'y=5', show: 'y=5', hint: R`$e^x\to 0$ as $x\to-\infty$, so $5-e^x\to$ …` },
            { l: 'c', q: R`$y=5-e^x$: $y$-intercept`, t: 'point', a: '(0,4)', show: '(0,4)' },
            { l: 'c', q: R`$y=5-e^x$: $x$-intercept`, t: 'point', exact: true, a: '(ln(5),0)', show: R`(\ln5,\,0)`, hint: R`Put $y=0$: $e^x=5$, so $x=\ln 5$. Type it as ln5.` },
            { l: 'c', t: 'graph', g: 'c' },
            { l: 'd', q: R`$y=\ln(x-1)$: asymptote`, t: 'line', a: 'x=1', show: 'x=1', hint: R`The asymptote is where the bracket equals 0: $x-1=0$.` },
            { l: 'd', q: R`$y=\ln(x-1)$: $x$-intercept (it has no $y$-intercept)`, t: 'point', a: '(2,0)', show: '(2,0)', hint: R`Put $y=0$: $\ln(x-1)=0$, so $x-1=e^0=1$.` },
            { l: 'd', t: 'graph', g: 'd' },
            { l: 'e', q: R`$y=\ln(2x)$: asymptote`, t: 'line', a: 'x=0', show: 'x=0', hint: R`The asymptote is where the bracket equals 0: $2x=0$.` },
            { l: 'e', q: R`$y=\ln(2x)$: $x$-intercept`, t: 'point', a: '(1/2,0)', show: R`(\tfrac12,\,0)`, hint: R`Put $y=0$: $\ln(2x)=0$, so $2x=1$.` },
            { l: 'e', t: 'graph', g: 'e' },
            { l: 'f', q: R`$y=3\ln(x+5)$: asymptote`, t: 'line', a: 'x=-5', show: 'x=-5', hint: R`The asymptote is where the bracket equals 0: $x+5=0$.` },
            { l: 'f', q: R`$y=3\ln(x+5)$: $x$-intercept`, t: 'point', a: '(-4,0)', show: '(-4,0)', hint: R`Put $y=0$: $\ln(x+5)=0$, so $x+5=1$.` },
            { l: 'f', q: R`$y=3\ln(x+5)$: $y$-intercept`, t: 'point', exact: true, a: '(0,3ln(5))', show: R`(0,\,3\ln5)`, hint: R`Put $x=0$: $y=3\ln 5$. Type it as 3ln5.` },
            { l: 'f', t: 'graph', g: 'f' },
          ]
        },
        {
          n: 20, stem: 'Find the inverse of each function and state its domain.', calc: false,
          hint: R`Write $y=\ldots$, rearrange to make $x$ the subject, then swap $x$ and $y$. The domain of the inverse is the range of the original function.`,
          parts: [
            { l: 'a', q: R`$f(x)=e^x+1$ for $x\in\mathbb{R}$: find $f^{-1}(x)$`, t: 'expr', a: 'ln(x-1)', dom: [1.2, 6], show: R`f^{-1}(x)=\ln(x-1)`, hints: [{ e: 'ln(x)-1', msg: R`Subtract 1 <b>before</b> taking ln: $y-1=e^x$, so $x=\ln(y-1)$.` }], hint: R`$y=e^x+1 \Rightarrow y-1=e^x$. Now take ln of both sides.` },
            { l: 'a', q: R`State the domain of $f^{-1}$.`, t: 'ineq', a: 'x>1', show: 'x>1', hint: R`The range of $f$ is $f(x)>1$, because $e^x>0$.` },
            { l: 'b', q: R`$g(x)=\ln(x+2)$ for $x>-2$: find $g^{-1}(x)$`, t: 'expr', a: 'e^x-2', show: R`g^{-1}(x)=e^x-2`, hints: [{ e: 'e^(x-2)', msg: R`Take $e$ to the power of both sides first: $e^y=x+2$, then subtract 2.` }], hint: R`$y=\ln(x+2) \Rightarrow e^y=x+2$. Now rearrange.` },
            { l: 'b', q: R`State the domain of $g^{-1}$.`, t: 'choice', opts: ['x > −2', 'x ∈ ℝ', 'x > 0', 'x ⩾ −2'], a: 1, show: R`x\in\mathbb{R}`, hint: R`The domain of $g^{-1}$ is the range of $g$. Which values can $\ln(x+2)$ take?` },
          ]
        },
      ]
    },

    /* ---------------- 10 ---------------- */
    {
      id: 'models', tab: 'Models', num: '10', title: 'Exponential models',
      note: R`In a model like $N=Ae^{kt}$, $A$ is the starting value (put $t=0$). To find $t$, get $e^{kt}$ on its own, then take $\ln$ of both sides.`,
      examples: [{
        q: R`The value of a car, \$$V$, after $t$ years is $V=20\,000e^{-0.15t}$.<br>(a) State its value when new. (b) Find its value after 4 years. (c) Find when its value falls to \$5000.`,
        rows: [
          [R`\text{(a)}\quad t=0:\ V=20\,000e^0=\$20\,000`, ''],
          [R`\text{(b)}\quad V=20\,000e^{-0.6}=\$10\,976 \text{ (nearest dollar)}`, ''],
          [R`\text{(c)}\quad 20\,000e^{-0.15t}=5000 \;\Rightarrow\; e^{-0.15t}=0.25`, 'divide first'],
          [R`\phantom{\text{(c)}}\quad -0.15t=\ln0.25 \;\Rightarrow\; t=9.24 \text{ years}`, 'take ln of both sides'],
        ]
      }],
      qs: [
        {
          n: 21, stem: R`A cup of tea cools so that its temperature after $t$ minutes is $T=20+70e^{-0.05t}$ °C.`, calc: true,
          hint: R`Put the value of $t$ in to find $T$. To find $t$, get $e^{-0.05t}$ on its own first, then take ln.`,
          parts: [
            { l: 'a', q: 'Find the initial temperature (°C).', t: 'num', a: '90', show: R`90\,^\circ\text{C}`, wrong: [{ v: '70', msg: R`Put $t=0$: $e^0=1$, so $T=20+70\times1$.` }], hint: R`"Initial" means $t=0$, and $e^0=1$.` },
            { l: 'b', q: 'Find the temperature after 10 minutes (°C).', t: 'num', a: '20+70e^(-0.5)', show: R`62.5\,^\circ\text{C}`, hint: R`Put $t=10$: $T=20+70e^{-0.5}$.` },
            { l: 'c', q: 'Find the time taken for the tea to cool to 40 °C (minutes).', t: 'num', a: '20ln(3.5)', show: R`25.1 \text{ minutes}`, hint: R`$20+70e^{-0.05t}=40 \Rightarrow e^{-0.05t}=\tfrac{20}{70}$. Then take ln of both sides.` },
            { l: 'd', q: R`State the temperature that $T$ approaches as $t$ increases (°C).`, t: 'num', a: '20', show: R`20\,^\circ\text{C}`, hint: R`As $t$ gets large, $e^{-0.05t}$ gets closer to 0.` },
          ]
        },
        {
          n: 22, stem: R`A population grows so that $P=800e^{0.04t}$, where $t$ is the time in years.`, calc: true,
          hint: R`Divide by 800 first, then take ln of both sides.`,
          parts: [
            { l: 'a', q: 'Find the time taken for the population to reach 1200 (years).', t: 'num', a: 'ln(1.5)/0.04', show: R`10.1 \text{ years}`, hint: R`$e^{0.04t}=\tfrac{1200}{800}=1.5$, so $0.04t=\ln 1.5$.` },
            { l: 'b', q: R`Find the number of complete years after which $P$ first exceeds 2000.`, t: 'num', a: '23', show: '23', wrong: [{ v: 'ln(2.5)/0.04', sf: true, msg: R`That's the exact time, $t\approx22.9$. The question asks for the number of <b>complete</b> years, so round up.` }, { v: '22', msg: R`After 22 years $P$ hasn't reached 2000 yet. Round up to the next whole year.` }], hint: R`Solve $800e^{0.04t}=2000$ to get $t\approx22.9$. After how many <b>complete</b> years is $P$ over 2000?` },
          ]
        },
      ]
    },

    /* ---------------- 11 ---------------- */
    {
      id: 'exam', tab: 'Exam style', num: '11', title: 'Exam style',
      note: R`These are at the level of the exam-style questions in the Topic 6 revision booklet.`,
      qs: [
        {
          n: 23, calc: false, hint: R`Combine the logs, then write in index form: $(x+2)(x-1)=4^1$. Solve the quadratic and check both answers.`,
          parts: [{ l: '', q: R`Solve $\log_4(x+2)+\log_4(x-1)=1$.`, marks: 4, t: 'list', a: ['2'], show: 'x=2', reject: { '-3': R`$x=-3$ must be rejected: it makes $x-1$ and $x+2$ negative.` } }]
        },
        {
          n: 24, calc: true, hint: R`Take lg of both sides: $(2x+1)\lg3=(x+2)\lg4$. Expand, collect the $x$ terms on one side, and factorise.`,
          parts: [{ l: '', q: R`Solve $3^{2x+1}=4^{x+2}$, giving your answer to 3 significant figures.`, marks: 4, t: 'num', a: '(2lg(4)-lg(3))/(2lg(3)-lg(4))', show: 'x=2.06' }]
        },
        {
          n: 25, calc: false, stem: R`Solve the simultaneous equations<span class="eqs"><span>$\lg x+\lg y=2$</span><span>$x-y=15$</span></span>`,
          hint: R`The first equation gives $xy=100$. Substitute $x=y+15$ and solve the quadratic. Remember $x$ and $y$ must be positive.`,
          parts: [
            { l: '', q: R`$x=$`, marks: 5, t: 'num', a: '20', show: 'x=20', wrong: [{ v: '-5', msg: R`$x=-5$ must be rejected: you can't take $\lg$ of a negative number.` }] },
            { l: '', q: R`$y=$`, t: 'num', a: '5', show: 'y=5', wrong: [{ v: '-20', msg: R`$y=-20$ must be rejected: you can't take $\lg$ of a negative number.` }] },
          ]
        },
        {
          n: 26, calc: false, hint: R`Let $u=\log_3 x$, so $\log_x 3=\tfrac1u$. Then $u=2+\dfrac3u$. Multiply by $u$ and solve the quadratic.`,
          parts: [{ l: '', q: R`Solve $\log_3 x=2+3\log_x 3$.`, marks: 5, t: 'list', a: ['27', '1/3'], show: R`x=27,\ \tfrac13`, wrong: [{ v: '3', msg: R`$u=3$ is the value of $\log_3 x$. Now find $x$ itself.` }, { v: '-1', msg: R`$u=-1$ is the value of $\log_3 x$. Now find $x$ itself.` }] }]
        },
        {
          n: 27, calc: false, stem: R`$f(x)=3e^{2x}+1$ for $x\in\mathbb{R}$.`,
          hint: R`For the asymptote, think about what $3e^{2x}$ tends to. For the inverse: $y=3e^{2x}+1$. Subtract 1, divide by 3, take ln, then halve.`,
          parts: [
            { l: 'a', q: R`Sketch $y=f(x)$ and state the equation of the asymptote.`, marks: 3, t: 'line', a: 'y=1', show: 'y=1' },
            { l: 'a', q: R`State the $y$-intercept (there is no $x$-intercept).`, t: 'point', a: '(0,4)', show: '(0,4)', hint: R`Put $x=0$: $y=3e^0+1$.` },
            { l: 'a', t: 'graph', g: 'q27' },
            { l: 'b', q: R`Find $f^{-1}(x)$.`, marks: 3, t: 'expr', a: '1/2 ln((x-1)/3)', dom: [1.5, 8], show: R`f^{-1}(x)=\tfrac12\ln\!\left(\dfrac{x-1}{3}\right)`, hint: R`$y-1=3e^{2x} \Rightarrow \dfrac{y-1}{3}=e^{2x} \Rightarrow 2x=\ln\dfrac{y-1}{3}$. Type your answer like 1/2 ln((x-1)/3).` },
            { l: 'b', q: R`State the domain of $f^{-1}$.`, t: 'ineq', a: 'x>1', show: 'x>1', hint: R`The domain of $f^{-1}$ is the range of $f$, and $3e^{2x}+1>1$.` },
          ]
        },
      ]
    },
  ]
};

const E = Math.E;
const GRAPHS = {
  basic: { x: [-3, 4], y: [-3, 4], step: 1, fns: [{ f: x => Math.exp(x), label: 'y = eˣ' }, { f: x => Math.log(x), dom: [0.001, 4], label: 'y = ln x', c: 2 }, { f: x => x, label: 'y = x', dash: 1, color: '#9aa3ad' }], pts: [[0, 1, '(0, 1)'], [1, 0, '(1, 0)']] },
  ex10: { x: [-3, 2], y: [-5, 3], step: 1, fns: [{ f: x => Math.exp(2 * x) - 4, label: 'y = e²ˣ − 4' }], lines: [{ y: -4 }], pts: [[0, -3, '(0, −3)'], [Math.log(2), 0, '(ln 2, 0)']] },
  a: { x: [-4, 3], y: [-2, 5], step: 1, fns: [{ f: x => Math.exp(x) - 1, label: 'y = eˣ − 1' }], lines: [{ y: -1 }], pts: [[0, 0, '(0, 0)']] },
  b: { x: [-4, 3], y: [-1, 8], step: 1, fns: [{ f: x => Math.exp(x) + 3, label: 'y = eˣ + 3' }], lines: [{ y: 3 }], pts: [[0, 4, '(0, 4)']] },
  c: { x: [-4, 3], y: [-3, 6], step: 1, fns: [{ f: x => 5 - Math.exp(x), label: 'y = 5 − eˣ' }], lines: [{ y: 5 }], pts: [[0, 4, '(0, 4)'], [Math.log(5), 0, '(ln 5, 0)']] },
  d: { x: [-1, 7], y: [-4, 3], step: 1, fns: [{ f: x => Math.log(x - 1), dom: [1.0005, 7], label: 'y = ln(x − 1)' }], lines: [{ x: 1 }], pts: [[2, 0, '(2, 0)']] },
  e: { x: [-1, 5], y: [-4, 3], step: 1, fns: [{ f: x => Math.log(2 * x), dom: [0.0005, 5], label: 'y = ln(2x)' }], lines: [{ x: 0 }], pts: [[0.5, 0, '(½, 0)']] },
  f: { x: [-6, 3], y: [-6, 7], step: 1, fns: [{ f: x => 3 * Math.log(x + 5), dom: [-4.9995, 3], label: 'y = 3 ln(x + 5)' }], lines: [{ x: -5 }], pts: [[-4, 0, '(−4, 0)'], [0, 3 * Math.log(5), '(0, 3 ln 5)']] },
  q27: { x: [-3, 1.5], y: [-1, 10], step: 1, fns: [{ f: x => 3 * Math.exp(2 * x) + 1, label: 'y = 3e²ˣ + 1' }], lines: [{ y: 1 }], pts: [[0, 4, '(0, 4)']] },
};
