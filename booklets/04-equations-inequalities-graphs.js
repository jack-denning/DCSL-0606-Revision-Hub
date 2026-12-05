/* 0606 Equations, inequalities and graphs learning booklet: generated from the booklet spec */
const WORKSHEET = {
 "id": "04",
 "pdf": "pdfs/0606-04-equations-inequalities-graphs.pdf",
 "course": "Additional Mathematics 0606",
 "topic": "Equations, inequalities and graphs: learning booklet",
 "num": "4",
 "sections": [
  {
   "id": "modeq",
   "tab": "Modulus equations",
   "num": "1",
   "title": "Modulus equations",
   "note": "<div class=\"kp\">$|A|=c$ means $A=c$ or $A=-c$. $\\ |A|=|B|$ means $A=B$ or $A=-B$.</div><div class=\"kp\">If the right-hand side contains $x$, check each answer in the original equation: a modulus can never equal a negative number.</div>",
   "examples": [
    {
     "q": "Solve (a) $|2x-3|=7$ (b) $|x+1|=|2x-4|$.",
     "rows": [
      [
       "\\text{(a)}\\quad 2x-3=7 \\Rightarrow x=5;\\quad 2x-3=-7 \\Rightarrow x=-2",
       "two cases"
      ],
      [
       "\\text{(b)}\\quad x+1=2x-4 \\Rightarrow x=5;\\quad x+1=-(2x-4) \\Rightarrow x=1",
       "put a bracket round the negative"
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 1,
     "stem": "Solve",
     "calc": false,
     "hint": "Split into two cases: the inside equals the right-hand side, or the inside equals minus the right-hand side.",
     "parts": [
      {
       "l": "a",
       "q": "$|x-4|=6$",
       "t": "list",
       "a": [
        "10",
        "-2"
       ],
       "show": "x=10,\\ -2"
      },
      {
       "l": "b",
       "q": "$|2x+1|=9$",
       "t": "list",
       "a": [
        "4",
        "-5"
       ],
       "show": "x=4,\\ -5"
      },
      {
       "l": "c",
       "q": "$|3-x|=2$",
       "t": "list",
       "a": [
        "1",
        "5"
       ],
       "show": "x=1,\\ 5"
      },
      {
       "l": "d",
       "q": "$|x+2|=|x-6|$",
       "t": "list",
       "a": [
        "2"
       ],
       "show": "x=2",
       "hint": "$x+2=x-6$ has no solution. Try $x+2=-(x-6)$."
      },
      {
       "l": "e",
       "q": "$|2x-1|=|x+5|$",
       "t": "list",
       "a": [
        "6",
        "-4/3"
       ],
       "show": "x=6,\\ -\\tfrac43",
       "hint": "$2x-1=x+5$, or $2x-1=-(x+5)$."
      },
      {
       "l": "f",
       "q": "$|x-3|=2x$",
       "t": "list",
       "a": [
        "1"
       ],
       "show": "x=1",
       "hint": "Solve both cases, then check each answer in the original equation.",
       "reject": {
        "-3": "Check $x=-3$ in the original: $|{-6}|=6$, but $2x=-6$. A modulus can never be negative, so reject it."
       }
      }
     ]
    }
   ]
  },
  {
   "id": "modineq",
   "tab": "Modulus inequalities",
   "num": "2",
   "title": "Modulus inequalities",
   "note": "<div class=\"dm laws\">$|A|<c \\iff -c<A<c$ $|A|>c \\iff A<-c \\text{ or } A>c$</div><div class=\"kp\">For $|A|<|B|$, square both sides (both are positive): $A^2<B^2$. Then solve the resulting inequality.</div>",
   "examples": [
    {
     "q": "Solve (a) $|x-2|<5$ (b) $|2x+1|\\geqslant3$ (c) $|x-1|>|x+3|$.",
     "rows": [
      [
       "\\text{(a)}\\quad -5<x-2<5 \\;\\Rightarrow\\; -3<x<7",
       "add 2 to all three parts"
      ],
      [
       "\\text{(b)}\\quad 2x+1\\leqslant-3 \\text{ or } 2x+1\\geqslant3 \\;\\Rightarrow\\; x\\leqslant-2 \\text{ or } x\\geqslant1",
       "two separate parts"
      ],
      [
       "\\text{(c)}\\quad x^2-2x+1>x^2+6x+9 \\;\\Rightarrow\\; -8>8x \\;\\Rightarrow\\; x<-1",
       "square both sides; $x^2$ cancels"
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 2,
     "stem": "Solve each inequality. For two separate parts, type \"or\" between them, e.g. x &lt; -1 or x &gt; 3.",
     "calc": false,
     "hint": "Less than: one interval, $-c<A<c$. Greater than: two separate parts. Modulus on both sides: square both sides.",
     "parts": [
      {
       "l": "a",
       "q": "$|x-3|<4$",
       "t": "ineqs",
       "a": [
        "-1<x<7"
       ],
       "show": "-1<x<7"
      },
      {
       "l": "b",
       "q": "$|x+2|\\leqslant5$",
       "t": "ineqs",
       "a": [
        "-7<=x<=3"
       ],
       "show": "-7\\leqslant x\\leqslant3"
      },
      {
       "l": "c",
       "q": "$|2x-5|<1$",
       "t": "ineqs",
       "a": [
        "2<x<3"
       ],
       "show": "2<x<3",
       "hint": "$-1<2x-5<1$. Add 5, then halve."
      },
      {
       "l": "d",
       "q": "$|x-1|>2$",
       "t": "ineqs",
       "a": [
        "x<-1",
        "x>3"
       ],
       "show": "x<-1 \\text{ or } x>3"
      },
      {
       "l": "e",
       "q": "$|3x+1|\\geqslant5$",
       "t": "ineqs",
       "a": [
        "x<=-2",
        "x>=4/3"
       ],
       "show": "x\\leqslant-2 \\text{ or } x\\geqslant\\tfrac43"
      },
      {
       "l": "f",
       "q": "$|x+1|<|x-5|$",
       "t": "ineqs",
       "a": [
        "x<2"
       ],
       "show": "x<2",
       "hint": "Square both sides: $x^2+2x+1<x^2-10x+25$."
      },
      {
       "l": "g",
       "q": "$|2x-1|\\leqslant|x+2|$",
       "t": "ineqs",
       "a": [
        "-1/3<=x<=3"
       ],
       "show": "-\\tfrac13\\leqslant x\\leqslant3",
       "hint": "Squaring gives $3x^2-8x-3\\leqslant0$, which factorises to $(3x+1)(x-3)\\leqslant0$."
      }
     ]
    }
   ]
  },
  {
   "id": "hidden",
   "tab": "Hidden quadratics",
   "num": "3",
   "title": "Using a substitution to solve an equation",
   "note": "<div class=\"kp\">Some equations are quadratics in disguise. Spot the repeated part and replace it with $u$: for $x^4$ and $x^2$, let $u=x^2$; for $x$ and $\\sqrt x$, let $u=\\sqrt x$; for $2^{2x}$ and $2^x$, let $u=2^x$ (because $2^{2x}=(2^x)^2$).</div><div class=\"kp\">Solve for $u$, then go back to $x$. Reject any $u$ that is impossible, such as $x^2=-1$ or $2^x=-1$.</div>",
   "examples": [
    {
     "q": "Solve (a) $x^4-5x^2+4=0$ (b) $2^{2x}-6(2^x)+8=0$ (c) $x-5\\sqrt x+6=0$.",
     "rows": [
      [
       "\\text{(a)}\\quad u=x^2:\\ u^2-5u+4=0 \\Rightarrow u=1,4 \\Rightarrow x=\\pm1,\\ \\pm2",
       "four answers"
      ],
      [
       "\\text{(b)}\\quad u=2^x:\\ u^2-6u+8=0 \\Rightarrow u=2,4 \\Rightarrow x=1,\\ 2",
       ""
      ],
      [
       "\\text{(c)}\\quad u=\\sqrt x:\\ u^2-5u+6=0 \\Rightarrow u=2,3 \\Rightarrow x=4,\\ 9",
       "$x=u^2$"
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 3,
     "stem": "Solve, giving exact answers.",
     "calc": false,
     "hint": "Choose the substitution, solve the quadratic in $u$, then convert each $u$ back to $x$. Reject impossible values.",
     "parts": [
      {
       "l": "a",
       "q": "$x^4-10x^2+9=0$",
       "t": "list",
       "a": [
        "1",
        "-1",
        "3",
        "-3"
       ],
       "show": "x=\\pm1,\\ \\pm3"
      },
      {
       "l": "b",
       "q": "$x^4-3x^2-4=0$",
       "t": "list",
       "a": [
        "2",
        "-2"
       ],
       "show": "x=\\pm2",
       "hint": "$u^2-3u-4=0$ gives $u=4$ or $u=-1$. $x^2=-1$ is impossible."
      },
      {
       "l": "c",
       "q": "$x-7\\sqrt x+12=0$",
       "t": "list",
       "a": [
        "9",
        "16"
       ],
       "show": "x=9,\\ 16",
       "wrong": [
        {
         "v": "3",
         "msg": "$u=3$ is the value of $\\sqrt x$. Now square it to find $x$."
        },
        {
         "v": "4",
         "msg": "$u=4$ is the value of $\\sqrt x$. Now square it to find $x$."
        }
       ]
      },
      {
       "l": "d",
       "q": "$3^{2x}-10(3^x)+9=0$",
       "t": "list",
       "a": [
        "0",
        "2"
       ],
       "show": "x=0,\\ 2",
       "hint": "$u=3^x$: $u^2-10u+9=0$ gives $u=1$ or 9. Then $3^x=1$ and $3^x=9$."
      },
      {
       "l": "e",
       "q": "$e^{2x}-5e^x+6=0$",
       "t": "list",
       "a": [
        "ln(2)",
        "ln(3)"
       ],
       "show": "x=\\ln2,\\ \\ln3",
       "hint": "$u=e^x$ gives $u=2$ or 3. Take ln: type ln2, ln3.",
       "exact": true
      },
      {
       "l": "f",
       "q": "$2x+\\sqrt x-1=0$",
       "t": "list",
       "a": [
        "1/4"
       ],
       "show": "x=\\tfrac14",
       "hint": "$2u^2+u-1=0$ gives $(2u-1)(u+1)=0$. $\\sqrt x$ cannot be negative."
      },
      {
       "l": "g",
       "q": "$4^x-3(2^x)-4=0$",
       "t": "list",
       "a": [
        "2"
       ],
       "show": "x=2",
       "hint": "$4^x=(2^x)^2$, so with $u=2^x$: $u^2-3u-4=0$."
      }
     ]
    }
   ]
  },
  {
   "id": "cubics",
   "tab": "Cubic graphs",
   "num": "4",
   "title": "Sketching cubic graphs",
   "note": "<div class=\"kp\">$y=k(x-a)(x-b)(x-c)$ crosses the $x$-axis at $a$, $b$ and $c$. Put $x=0$ for the $y$-intercept.</div><div class=\"kp\">If $k>0$ the curve rises from bottom left to top right; if $k<0$ it falls from top left to bottom right. A squared factor $(x-a)^2$ means the curve <b>touches</b> the axis at $a$.</div>",
   "examples": [
    {
     "q": "Sketch $y=(x+1)(x-2)(x-4)$.",
     "rows": [
      [
       "\\text{Roots: } x=-1,\\ 2,\\ 4",
       ""
      ],
      [
       "x=0:\\ y=(1)(-2)(-4)=8 \\;\\Rightarrow\\; (0,\\,8)",
       ""
      ],
      [
       "k=1>0 \\;\\Rightarrow\\; \\text{rises from bottom left to top right}",
       "multiply the $x$ terms: $x^3$"
      ]
     ],
     "graph": "ex"
    }
   ],
   "qs": [
    {
     "n": 4,
     "stem": "For each curve, find where it meets the $x$-axis and the coordinates of the $y$-intercept. (Sketch each one on paper too.)",
     "calc": false,
     "hint": "Each bracket equal to 0 gives a root. For the $y$-intercept, multiply the numbers you get when $x=0$, keeping track of signs.",
     "parts": [
      {
       "l": "a",
       "q": "$y=(x-1)(x-3)(x+2)$: $x$-intercepts",
       "t": "list",
       "a": [
        "1",
        "3",
        "-2"
       ],
       "show": "x=1,\\ 3,\\ -2"
      },
      {
       "l": "a",
       "q": "$y=(x-1)(x-3)(x+2)$: $y$-intercept",
       "t": "point",
       "a": "(0,6)",
       "show": "(0,\\,6)"
      },
      {
       "l": "a",
       "t": "graph",
       "g": "a",
       "q": ""
      },
      {
       "l": "b",
       "q": "$y=x(x-2)(x+3)$: $x$-intercepts",
       "t": "list",
       "a": [
        "0",
        "2",
        "-3"
       ],
       "show": "x=0,\\ 2,\\ -3"
      },
      {
       "l": "b",
       "q": "$y=x(x-2)(x+3)$: $y$-intercept",
       "t": "point",
       "a": "(0,0)",
       "show": "(0,\\,0)"
      },
      {
       "l": "b",
       "t": "graph",
       "g": "b",
       "q": ""
      },
      {
       "l": "c",
       "q": "$y=(2-x)(x+1)(x-3)$: $x$-intercepts",
       "t": "list",
       "a": [
        "2",
        "-1",
        "3"
       ],
       "show": "x=2,\\ -1,\\ 3"
      },
      {
       "l": "c",
       "q": "$y=(2-x)(x+1)(x-3)$: $y$-intercept",
       "t": "point",
       "a": "(0,-6)",
       "show": "(0,\\,-6)",
       "hint": "$(2)(1)(-3)$."
      },
      {
       "l": "c",
       "q": "Does $y=(2-x)(x+1)(x-3)$ rise or fall from left to right?",
       "t": "choice",
       "a": 1,
       "show": "\\text{falls}",
       "hint": "Multiply the $x$ terms: $(-x)(x)(x)=-x^3$, so $k<0$.",
       "opts": [
        "rises (bottom left to top right)",
        "falls (top left to bottom right)"
       ]
      },
      {
       "l": "c",
       "t": "graph",
       "g": "c",
       "q": ""
      },
      {
       "l": "d",
       "q": "$y=(x-2)^2(x+1)$: $x$-intercepts",
       "t": "list",
       "a": [
        "2",
        "-1"
       ],
       "show": "x=2,\\ -1"
      },
      {
       "l": "d",
       "q": "$y=(x-2)^2(x+1)$: $y$-intercept",
       "t": "point",
       "a": "(0,4)",
       "show": "(0,\\,4)"
      },
      {
       "l": "d",
       "q": "At $x=2$, what does the curve $y=(x-2)^2(x+1)$ do?",
       "t": "choice",
       "a": 1,
       "show": "\\text{touches}",
       "hint": "A squared factor gives a repeated root, where the curve touches the axis.",
       "opts": [
        "crosses the x-axis",
        "touches the x-axis"
       ]
      },
      {
       "l": "d",
       "t": "graph",
       "g": "d",
       "q": ""
      }
     ]
    }
   ]
  },
  {
   "id": "cubicineq",
   "tab": "Cubic inequalities",
   "num": "5",
   "title": "Cubic inequalities",
   "note": "<div class=\"kp\">Sketch the cubic, then read off where the curve is above the $x$-axis ($>0$) or below it ($<0$). The answer usually has two parts.</div>",
   "examples": [
    {
     "q": "Solve $(x+1)(x-2)(x-4)<0$.",
     "rows": [
      [
       "\\text{From the sketch, the curve is below the axis for}",
       ""
      ],
      [
       "x<-1 \\text{ or } 2<x<4",
       "two separate parts"
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 5,
     "stem": "Solve each inequality. Type \"or\" between separate parts.",
     "calc": false,
     "hint": "Use your sketches from the last section. Mark the roots, decide whether the curve starts from the bottom or the top, then read off the parts you need.",
     "parts": [
      {
       "l": "a",
       "q": "$(x-1)(x-3)(x+2)>0$",
       "t": "ineqs",
       "a": [
        "-2<x<1",
        "x>3"
       ],
       "show": "-2<x<1 \\text{ or } x>3"
      },
      {
       "l": "b",
       "q": "$x(x-2)(x+3)\\leqslant0$",
       "t": "ineqs",
       "a": [
        "x<=-3",
        "0<=x<=2"
       ],
       "show": "x\\leqslant-3 \\text{ or } 0\\leqslant x\\leqslant2"
      },
      {
       "l": "c",
       "q": "$(2-x)(x+1)(x-3)<0$",
       "t": "ineqs",
       "a": [
        "-1<x<2",
        "x>3"
       ],
       "show": "-1<x<2 \\text{ or } x>3",
       "hint": "This curve falls from top left to bottom right, so it is below the axis to the right of $x=3$."
      }
     ]
    }
   ]
  },
  {
   "id": "exam",
   "tab": "Putting it together",
   "num": "6",
   "title": "Putting it all together",
   "note": "<div class=\"kp\">These questions are at the level of the exam-style questions in the Topic 4 revision booklet.</div>",
   "examples": [],
   "qs": [
    {
     "n": 6,
     "stem": null,
     "calc": false,
     "hint": "For (a), solve $3x-2=x+4$ and $3x-2=-(x+4)$. For (b), think about the graphs of $y=|3x-2|$ and $y=|x+4|$ between the two crossing points.",
     "parts": [
      {
       "l": "a",
       "q": "Solve $|3x-2|=|x+4|$.",
       "t": "list",
       "a": [
        "3",
        "-1/2"
       ],
       "show": "x=3,\\ -\\tfrac12",
       "marks": 3
      },
      {
       "l": "b",
       "q": "Hence solve $|3x-2|<|x+4|$.",
       "t": "ineqs",
       "a": [
        "-1/2<x<3"
       ],
       "show": "-\\tfrac12<x<3",
       "marks": 2
      }
     ]
    },
    {
     "n": 7,
     "stem": null,
     "calc": false,
     "hint": "$3^{x+1}=3\\times3^x$ and $9^x=(3^x)^2$. Let $u=3^x$.",
     "parts": [
      {
       "l": "",
       "q": "Solve $9^x-4(3^{x+1})+27=0$.",
       "t": "list",
       "a": [
        "1",
        "2"
       ],
       "show": "x=1,\\ 2",
       "wrong": [
        {
         "v": "3",
         "msg": "$u=3$ is the value of $3^x$. Now find $x$."
        },
        {
         "v": "9",
         "msg": "$u=9$ is the value of $3^x$. Now find $x$."
        }
       ],
       "marks": 4
      }
     ]
    },
    {
     "n": 8,
     "stem": null,
     "calc": false,
     "hint": "The curve rises from bottom left to top right through $-2$, 1 and 3. Read off where it is on or above the axis.",
     "parts": [
      {
       "l": "a",
       "q": "Sketch $y=(x+2)(x-1)(x-3)$ and state the $y$-intercept.",
       "t": "point",
       "a": "(0,6)",
       "show": "(0,\\,6)",
       "marks": 3
      },
      {
       "l": "a",
       "t": "graph",
       "g": "q8",
       "q": ""
      },
      {
       "l": "b",
       "q": "Solve $(x+2)(x-1)(x-3)\\geqslant0$.",
       "t": "ineqs",
       "a": [
        "-2<=x<=1",
        "x>=3"
       ],
       "show": "-2\\leqslant x\\leqslant1 \\text{ or } x\\geqslant3",
       "marks": 2
      }
     ]
    },
    {
     "n": 9,
     "stem": null,
     "calc": false,
     "hint": "$x^2-5=4$ or $x^2-5=-4$. Each gives two values of $x$.",
     "parts": [
      {
       "l": "",
       "q": "Solve $|x^2-5|=4$.",
       "t": "list",
       "a": [
        "1",
        "-1",
        "3",
        "-3"
       ],
       "show": "x=\\pm1,\\ \\pm3",
       "marks": 3
      }
     ]
    }
   ]
  }
 ]
};
const GRAPHS = {
  "ex": { x: [-2, 5], y: [-6, 10], step: 1, ystep: 2, fns: [{ f: x => (x+1)*(x-2)*(x-4), label: "y = (x + 1)(x \u2212 2)(x \u2212 4)" }], pts: [[-1, 0, "(−1, 0)"], [2, 0, "(2, 0)"], [4, 0, "(4, 0)"], [0, 8, "(0, 8)"]] },
  "a": { x: [-3, 4], y: [-8, 10], step: 1, ystep: 2, fns: [{ f: x => (x-1)*(x-3)*(x+2), label: "y = (x \u2212 1)(x \u2212 3)(x + 2)" }], pts: [[-2, 0, "(−2, 0)"], [1, 0, "(1, 0)"], [3, 0, "(3, 0)"], [0, 6, "(0, 6)"]] },
  "b": { x: [-4, 3], y: [-8, 10], step: 1, ystep: 2, fns: [{ f: x => x*(x-2)*(x+3), label: "y = x(x \u2212 2)(x + 3)" }], pts: [[-3, 0, "(−3, 0)"], [0, 0, "(0, 0)"], [2, 0, "(2, 0)"]] },
  "c": { x: [-2, 4], y: [-8, 8], step: 1, ystep: 2, fns: [{ f: x => (2-x)*(x+1)*(x-3), label: "y = (2 \u2212 x)(x + 1)(x \u2212 3)" }], pts: [[-1, 0, "(−1, 0)"], [2, 0, "(2, 0)"], [3, 0, "(3, 0)"], [0, -6, "(0, −6)"]] },
  "d": { x: [-2, 4], y: [-7, 8], step: 1, ystep: 2, fns: [{ f: x => (x-2)*(x-2)*(x+1), label: "y = (x \u2212 2)\u00b2(x + 1)" }], pts: [[-1, 0, "(−1, 0)"], [2, 0, "(2, 0)"], [0, 4, "(0, 4)"]] },
  "q8": { x: [-3, 4], y: [-8, 12], step: 1, ystep: 2, fns: [{ f: x => (x+2)*(x-1)*(x-3), label: "y = (x + 2)(x \u2212 1)(x \u2212 3)" }], pts: [[-2, 0, "(−2, 0)"], [1, 0, "(1, 0)"], [3, 0, "(3, 0)"], [0, 6, "(0, 6)"]] }
};
