/* 0606 Functions learning booklet: generated from the booklet spec */
const WORKSHEET = {
 "id": "01",
 "pdf": "pdfs/0606-01-functions.pdf",
 "course": "Additional Mathematics 0606",
 "topic": "Functions: learning booklet",
 "num": "1",
 "sections": [
  {
   "id": "notation",
   "tab": "Notation",
   "num": "1",
   "title": "Function notation",
   "note": "<div class=\"kp\">$f(x)$ is the output of the function $f$ when the input is $x$. To find $f(3)$, replace every $x$ with 3. To solve $f(x)=k$, write the equation out and solve it.</div>",
   "examples": [
    {
     "q": "$f(x)=2x^2-3$. Find (a) $f(3)$ (b) $f(-1)$ (c) the values of $x$ for which $f(x)=47$.",
     "rows": [
      [
       "\\text{(a)}\\quad f(3)=2(3)^2-3=15",
       ""
      ],
      [
       "\\text{(b)}\\quad f(-1)=2(-1)^2-3=-1",
       "$(-1)^2=1$"
      ],
      [
       "\\text{(c)}\\quad 2x^2-3=47 \\;\\Rightarrow\\; x^2=25 \\;\\Rightarrow\\; x=\\pm5",
       "two answers"
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 1,
     "stem": "$f(x)=4x-7,\\quad g(x)=x^2+2x,\\quad h(x)=\\dfrac{12}{x+2}$. Find",
     "calc": false,
     "hint": "Replace every $x$ with the number in the brackets. Put brackets round negative numbers.",
     "parts": [
      {
       "l": "a",
       "q": "$f(3)$",
       "t": "num",
       "a": "5",
       "show": "5"
      },
      {
       "l": "b",
       "q": "$f(-2)$",
       "t": "num",
       "a": "-15",
       "show": "-15"
      },
      {
       "l": "c",
       "q": "$g(3)$",
       "t": "num",
       "a": "15",
       "show": "15"
      },
      {
       "l": "d",
       "q": "$g(-4)$",
       "t": "num",
       "a": "8",
       "show": "8",
       "hint": "$g(-4)=(-4)^2+2(-4)$.",
       "wrong": [
        {
         "v": "-24",
         "msg": "Careful: $(-4)^2=16$, not $-16$."
        }
       ]
      },
      {
       "l": "e",
       "q": "$h(1)$",
       "t": "num",
       "a": "4",
       "show": "4"
      },
      {
       "l": "f",
       "q": "$h(-5)$",
       "t": "num",
       "a": "-4",
       "show": "-4",
       "hint": "$h(-5)=\\dfrac{12}{-5+2}$."
      },
      {
       "l": "g",
       "q": "$f\\!\\left(\\tfrac12\\right)$",
       "t": "num",
       "a": "-5",
       "show": "-5"
      },
      {
       "l": "h",
       "q": "$g(-1)$",
       "t": "num",
       "a": "-1",
       "show": "-1"
      }
     ]
    },
    {
     "n": 2,
     "stem": "Using the same functions, solve",
     "calc": false,
     "hint": "Write out the equation, then solve it. Quadratics may have two answers.",
     "parts": [
      {
       "l": "a",
       "q": "$f(x)=9$",
       "t": "list",
       "a": [
        "4"
       ],
       "show": "x=4",
       "hint": "$4x-7=9$."
      },
      {
       "l": "b",
       "q": "$f(x)=-3$",
       "t": "list",
       "a": [
        "1"
       ],
       "show": "x=1"
      },
      {
       "l": "c",
       "q": "$g(x)=8$",
       "t": "list",
       "a": [
        "2",
        "-4"
       ],
       "show": "x=2,\\ -4",
       "hint": "$x^2+2x=8 \\Rightarrow x^2+2x-8=0$. Factorise."
      },
      {
       "l": "d",
       "q": "$h(x)=3$",
       "t": "list",
       "a": [
        "2"
       ],
       "show": "x=2",
       "hint": "$\\dfrac{12}{x+2}=3 \\Rightarrow 12=3(x+2)$."
      },
      {
       "l": "e",
       "q": "$h(x)=x-2$",
       "t": "list",
       "a": [
        "4",
        "-4"
       ],
       "show": "x=\\pm4",
       "hint": "Multiply both sides by $x+2$: $12=(x-2)(x+2)=x^2-4$."
      }
     ]
    }
   ]
  },
  {
   "id": "domain",
   "tab": "Domain & range",
   "num": "2",
   "title": "Domain and range",
   "note": "<div class=\"kp\">The <b>domain</b> is the set of inputs ($x$-values). The <b>range</b> is the set of outputs ($f(x)$-values).</div><div class=\"kp\">To find a range, think about the smallest and largest outputs (a sketch helps). A square is never negative, $e^x$ is always positive, and you cannot divide by zero, square-root a negative or take the log of zero or a negative.</div>",
   "examples": [
    {
     "q": "(a) Find the range of $f(x)=3x-1$ for $0\\leqslant x\\leqslant 4$. (b) Find the range of $f(x)=(x-2)^2+5$, $x\\in\\mathbb{R}$. (c) Find the largest possible domain of $f(x)=\\sqrt{2x-6}$.",
     "rows": [
      [
       "\\text{(a)}\\quad f(0)=-1,\\ f(4)=11 \\;\\Rightarrow\\; -1\\leqslant f(x)\\leqslant 11",
       "a straight line: check both ends"
      ],
      [
       "\\text{(b)}\\quad (x-2)^2\\geqslant0 \\;\\Rightarrow\\; f(x)\\geqslant 5",
       "smallest value when $x=2$"
      ],
      [
       "\\text{(c)}\\quad 2x-6\\geqslant 0 \\;\\Rightarrow\\; x\\geqslant 3",
       "no square root of a negative"
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 3,
     "stem": "Find the range of each function.",
     "calc": false,
     "hint": "For a straight line, work out the outputs at both ends. For a squared bracket, the smallest value of the bracket squared is 0. Write your answer using $f(x)$, e.g. $f(x)\\geqslant 2$.",
     "parts": [
      {
       "l": "a",
       "q": "$f(x)=2x+5,\\ 0\\leqslant x\\leqslant 3$",
       "t": "ineq",
       "a": "5<=f(x)<=11",
       "show": "5\\leqslant f(x)\\leqslant 11"
      },
      {
       "l": "b",
       "q": "$f(x)=10-3x,\\ -1\\leqslant x\\leqslant 2$",
       "t": "ineq",
       "a": "4<=f(x)<=13",
       "show": "4\\leqslant f(x)\\leqslant 13",
       "hint": "$f(-1)=13$ and $f(2)=4$. The line goes down."
      },
      {
       "l": "c",
       "q": "$f(x)=x^2-4,\\ x\\in\\mathbb{R}$",
       "t": "ineq",
       "a": "f(x)>=-4",
       "show": "f(x)\\geqslant -4"
      },
      {
       "l": "d",
       "q": "$f(x)=(x+1)^2+3,\\ x\\in\\mathbb{R}$",
       "t": "ineq",
       "a": "f(x)>=3",
       "show": "f(x)\\geqslant 3"
      },
      {
       "l": "e",
       "q": "$f(x)=7-(x-2)^2,\\ x\\in\\mathbb{R}$",
       "t": "ineq",
       "a": "f(x)<=7",
       "show": "f(x)\\leqslant 7",
       "hint": "You subtract a square, which is never negative, so the largest value is when the bracket is 0."
      },
      {
       "l": "f",
       "q": "$f(x)=x^2,\\ -3\\leqslant x\\leqslant 2$",
       "t": "ineq",
       "a": "0<=f(x)<=9",
       "show": "0\\leqslant f(x)\\leqslant 9",
       "hint": "Sketch it: $x=0$ is in the domain, so the smallest output is 0, not $f(2)=4$."
      },
      {
       "l": "g",
       "q": "$f(x)=e^x+4,\\ x\\in\\mathbb{R}$",
       "t": "ineq",
       "a": "f(x)>4",
       "show": "f(x)>4",
       "hint": "$e^x$ is always positive but never 0."
      },
      {
       "l": "h",
       "q": "$f(x)=\\dfrac1x,\\ x\\geqslant 4$",
       "t": "ineq",
       "a": "0<f(x)<=1/4",
       "show": "0<f(x)\\leqslant\\tfrac14",
       "hint": "$f(4)=\\tfrac14$. As $x$ gets larger, $\\tfrac1x$ gets closer to 0 but never reaches it."
      }
     ]
    },
    {
     "n": 4,
     "stem": "Find the largest possible domain of",
     "calc": false,
     "hint": "You cannot square-root a negative, divide by zero, or take the log of zero or a negative.",
     "parts": [
      {
       "l": "a",
       "q": "$\\sqrt{x-5}$",
       "t": "ineq",
       "a": "x>=5",
       "show": "x\\geqslant 5"
      },
      {
       "l": "b",
       "q": "$\\sqrt{8-2x}$",
       "t": "ineq",
       "a": "x<=4",
       "show": "x\\leqslant 4",
       "hint": "$8-2x\\geqslant0$. Careful when you divide by a negative."
      },
      {
       "l": "c",
       "q": "$\\dfrac{1}{x+3}$",
       "t": "ineq",
       "a": "x!=-3",
       "show": "x\\neq -3",
       "hint": "Which value of $x$ makes the bottom zero? Use $\\neq$ (or type !=)."
      },
      {
       "l": "d",
       "q": "$\\ln(2x-1)$",
       "t": "ineq",
       "a": "x>1/2",
       "show": "x>\\tfrac12",
       "hint": "$2x-1$ must be greater than 0 (not equal to it)."
      }
     ]
    }
   ]
  },
  {
   "id": "oneone",
   "tab": "One–one",
   "num": "3",
   "title": "One–one and many–one functions",
   "note": "<div class=\"kp\">A function is <b>one–one</b> if each output comes from exactly one input: any horizontal line crosses its graph at most once. It is <b>many–one</b> if some output comes from two or more inputs. Only one–one functions have an inverse.</div>",
   "examples": [
    {
     "q": "Is $f(x)=x^2+1$ one–one or many–one (a) for $x\\in\\mathbb{R}$ (b) for $x\\geqslant 0$?",
     "rows": [
      [
       "\\text{(a)}\\quad f(2)=f(-2)=5 \\;\\Rightarrow\\; \\text{many–one}",
       "two inputs give the same output"
      ],
      [
       "\\text{(b)}\\quad \\text{only the right half of the curve} \\;\\Rightarrow\\; \\text{one–one}",
       ""
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 5,
     "stem": "State whether each function is one–one or many–one.",
     "calc": false,
     "hint": "Picture the graph. If a horizontal line can cross it twice, it is many–one. Check the domain: it can cut off half the graph.",
     "parts": [
      {
       "l": "a",
       "q": "$f(x)=3x+2,\\ x\\in\\mathbb{R}$",
       "t": "choice",
       "a": 0,
       "opts": [
        "one–one",
        "many–one"
       ]
      },
      {
       "l": "b",
       "q": "$f(x)=x^2,\\ x\\in\\mathbb{R}$",
       "t": "choice",
       "a": 1,
       "hint": "$f(3)=f(-3)$.",
       "opts": [
        "one–one",
        "many–one"
       ]
      },
      {
       "l": "c",
       "q": "$f(x)=x^2,\\ x\\geqslant 0$",
       "t": "choice",
       "a": 0,
       "opts": [
        "one–one",
        "many–one"
       ]
      },
      {
       "l": "d",
       "q": "$f(x)=|x|,\\ x\\in\\mathbb{R}$",
       "t": "choice",
       "a": 1,
       "hint": "$|5|=|-5|$.",
       "opts": [
        "one–one",
        "many–one"
       ]
      },
      {
       "l": "e",
       "q": "$f(x)=(x-1)^2+2,\\ x\\geqslant 1$",
       "t": "choice",
       "a": 0,
       "hint": "The turning point is at $x=1$, so the domain keeps only one side of the curve.",
       "opts": [
        "one–one",
        "many–one"
       ]
      },
      {
       "l": "f",
       "q": "$f(x)=\\dfrac{1}{x^2},\\ x\\neq 0$",
       "t": "choice",
       "a": 1,
       "opts": [
        "one–one",
        "many–one"
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "composite",
   "tab": "Composite",
   "num": "4",
   "title": "Composite functions",
   "note": "<div class=\"kp\">$fg(x)=f\\big(g(x)\\big)$: apply $g$ <b>first</b>, then $f$. $fg$ and $gf$ are usually different. $f^2(x)$ means $ff(x)$, not $\\big[f(x)\\big]^2$.</div>",
   "examples": [
    {
     "q": "$f(x)=2x+3$ and $g(x)=x^2$. Find (a) $fg(2)$ (b) $gf(2)$ (c) $fg(x)$ (d) $gf(x)$ (e) $f^2(x)$.",
     "rows": [
      [
       "\\text{(a)}\\quad g(2)=4,\\ f(4)=11 \\;\\Rightarrow\\; fg(2)=11",
       "$g$ first"
      ],
      [
       "\\text{(b)}\\quad f(2)=7,\\ g(7)=49 \\;\\Rightarrow\\; gf(2)=49",
       "$f$ first"
      ],
      [
       "\\text{(c)}\\quad fg(x)=f(x^2)=2x^2+3",
       "put $g(x)$ in place of $x$ in $f$"
      ],
      [
       "\\text{(d)}\\quad gf(x)=g(2x+3)=(2x+3)^2",
       ""
      ],
      [
       "\\text{(e)}\\quad f^2(x)=f(2x+3)=2(2x+3)+3=4x+9",
       ""
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 6,
     "stem": "$f(x)=3x-1$ and $g(x)=x^2+2$. Find",
     "calc": false,
     "hint": "Work from the right: in $fg$, apply $g$ first, then put the result into $f$.",
     "parts": [
      {
       "l": "a",
       "q": "$fg(1)$",
       "t": "num",
       "a": "8",
       "show": "8",
       "wrong": [
        {
         "v": "6",
         "msg": "That is $gf(1)$. For $fg(1)$, apply $g$ first."
        }
       ]
      },
      {
       "l": "b",
       "q": "$gf(1)$",
       "t": "num",
       "a": "6",
       "show": "6",
       "wrong": [
        {
         "v": "8",
         "msg": "That is $fg(1)$. For $gf(1)$, apply $f$ first."
        }
       ]
      },
      {
       "l": "c",
       "q": "$fg(x)$",
       "t": "expr",
       "a": "3x^2+5",
       "show": "3x^2+5",
       "hints": [
        {
         "e": "(3x-1)^2+2",
         "msg": "That is $gf(x)$. For $fg(x)$, put $g(x)$ into $f$."
        }
       ]
      },
      {
       "l": "d",
       "q": "$gf(x)$",
       "t": "expr",
       "a": "(3x-1)^2+2",
       "show": "(3x-1)^2+2",
       "hints": [
        {
         "e": "3x^2+5",
         "msg": "That is $fg(x)$. For $gf(x)$, put $f(x)$ into $g$."
        }
       ]
      },
      {
       "l": "e",
       "q": "$f^2(x)$",
       "t": "expr",
       "a": "9x-4",
       "show": "9x-4",
       "hints": [
        {
         "e": "(3x-1)^2",
         "msg": "$f^2(x)$ means $f\\big(f(x)\\big)$, not $\\big[f(x)\\big]^2$."
        }
       ]
      },
      {
       "l": "f",
       "q": "$g^2(0)$",
       "t": "num",
       "a": "6",
       "show": "6",
       "hint": "$g(0)=2$, then find $g(2)$."
      }
     ]
    },
    {
     "n": 7,
     "stem": "$f(x)=e^x$ and $g(x)=2x+1$, for $x\\in\\mathbb{R}$.",
     "calc": false,
     "hint": "In $fg$, $g$ goes in first. To solve an equation with $e^x$, get $e^x$ on its own and take ln.",
     "parts": [
      {
       "l": "a",
       "q": "Find $fg(x)$.",
       "t": "expr",
       "a": "e^(2x+1)",
       "show": "e^{2x+1}",
       "hints": [
        {
         "e": "2e^x+1",
         "msg": "That is $gf(x)$. For $fg(x)$, put $g(x)$ into $f$."
        }
       ]
      },
      {
       "l": "b",
       "q": "Find $gf(x)$.",
       "t": "expr",
       "a": "2e^x+1",
       "show": "2e^x+1",
       "hints": [
        {
         "e": "e^(2x+1)",
         "msg": "That is $fg(x)$. For $gf(x)$, put $f(x)$ into $g$."
        }
       ]
      },
      {
       "l": "c",
       "q": "Solve $gf(x)=7$.",
       "t": "list",
       "a": [
        "ln(3)"
       ],
       "show": "x=\\ln3",
       "hint": "$2e^x+1=7 \\Rightarrow e^x=3$. Type the answer as ln3."
      },
      {
       "l": "d",
       "q": "State the range of $gf$.",
       "t": "ineq",
       "a": "gf(x)>1",
       "show": "gf(x)>1",
       "hint": "$e^x>0$, so $2e^x+1>\\ldots$ Write it using $gf(x)$."
      }
     ]
    },
    {
     "n": 8,
     "stem": "$f(x)=x+3$ and $g(x)=x^2$. Solve",
     "calc": false,
     "hint": "Find each composite function first, then set up the equation.",
     "parts": [
      {
       "l": "a",
       "q": "$fg(x)=gf(x)$",
       "t": "list",
       "a": [
        "-1"
       ],
       "show": "x=-1",
       "hint": "$fg(x)=x^2+3$ and $gf(x)=(x+3)^2$. Expand and the $x^2$ terms cancel."
      },
      {
       "l": "b",
       "q": "$gf(x)=25$",
       "t": "list",
       "a": [
        "2",
        "-8"
       ],
       "show": "x=2,\\ -8",
       "hint": "$(x+3)^2=25$, so $x+3=\\pm5$."
      }
     ]
    }
   ]
  },
  {
   "id": "inverse",
   "tab": "Inverse",
   "num": "5",
   "title": "Inverse functions",
   "note": "<div class=\"kp\">$f^{-1}$ undoes $f$. To find it: write $y=f(x)$, make $x$ the subject, then swap $x$ and $y$.</div><div class=\"kp\">The domain of $f^{-1}$ is the range of $f$. The graph of $y=f^{-1}(x)$ is the reflection of $y=f(x)$ in the line $y=x$.</div>",
   "examples": [
    {
     "q": "(a) Find $f^{-1}(x)$ when $f(x)=\\dfrac{2x+5}{3}$. (b) $f(x)=(x-1)^2+4$ for $x\\geqslant1$. Find $f^{-1}(x)$ and state its domain.",
     "rows": [
      [
       "\\text{(a)}\\quad y=\\frac{2x+5}{3} \\;\\Rightarrow\\; 3y=2x+5 \\;\\Rightarrow\\; x=\\frac{3y-5}{2}",
       "make $x$ the subject"
      ],
      [
       "\\phantom{\\text{(a)}}\\quad f^{-1}(x)=\\frac{3x-5}{2}",
       "swap $x$ and $y$"
      ],
      [
       "\\text{(b)}\\quad y-4=(x-1)^2 \\;\\Rightarrow\\; x=1+\\sqrt{y-4}",
       "positive root, because $x\\geqslant 1$"
      ],
      [
       "\\phantom{\\text{(b)}}\\quad f^{-1}(x)=1+\\sqrt{x-4},\\ \\ x\\geqslant 4",
       "range of $f$ is $f(x)\\geqslant4$"
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 9,
     "stem": "Find $f^{-1}(x)$ for each function.",
     "calc": false,
     "hint": "Write $y=\\ldots$, rearrange to make $x$ the subject, then swap $x$ and $y$. Undo the operations in reverse order.",
     "parts": [
      {
       "l": "a",
       "q": "$f(x)=5x-2$",
       "t": "expr",
       "a": "(x+2)/5",
       "show": "\\dfrac{x+2}{5}",
       "hints": [
        {
         "e": "x/5+2",
         "msg": "Undo in reverse order: add 2 first, then divide by 5."
        }
       ]
      },
      {
       "l": "b",
       "q": "$f(x)=\\dfrac{x+4}{3}$",
       "t": "expr",
       "a": "3x-4",
       "show": "3x-4"
      },
      {
       "l": "c",
       "q": "$f(x)=7-2x$",
       "t": "expr",
       "a": "(7-x)/2",
       "show": "\\dfrac{7-x}{2}",
       "hint": "$y=7-2x \\Rightarrow 2x=7-y$."
      },
      {
       "l": "d",
       "q": "$f(x)=\\dfrac{2}{x-1}$",
       "t": "expr",
       "a": "1+2/x",
       "show": "1+\\dfrac2x",
       "hint": "$y(x-1)=2 \\Rightarrow x-1=\\dfrac2y$."
      },
      {
       "l": "e",
       "q": "$f(x)=\\sqrt{x+3},\\ x\\geqslant-3$",
       "t": "expr",
       "a": "x^2-3",
       "show": "x^2-3",
       "hint": "Square both sides: $y^2=x+3$.",
       "dom": [
        0,
        3
       ]
      },
      {
       "l": "f",
       "q": "$f(x)=e^x-2$",
       "t": "expr",
       "a": "ln(x+2)",
       "show": "\\ln(x+2)",
       "hints": [
        {
         "e": "ln(x)+2",
         "msg": "Add 2 &lt;b&gt;before&lt;/b&gt; taking ln: $y+2=e^x$."
        }
       ],
       "dom": [
        -1.5,
        4
       ]
      },
      {
       "l": "g",
       "q": "$f(x)=\\ln(2x)$",
       "t": "expr",
       "a": "e^x/2",
       "show": "\\tfrac12e^x",
       "hint": "$y=\\ln(2x) \\Rightarrow e^y=2x$."
      },
      {
       "l": "h",
       "q": "$f(x)=x^3+1$",
       "t": "expr",
       "a": "cbrt(x-1)",
       "show": "\\sqrt[3]{x-1}",
       "hint": "$y-1=x^3$. Type a cube root as cbrt(…) or (…)^(1/3)."
      }
     ]
    },
    {
     "n": 10,
     "stem": "$f(x)=(x+2)^2-5$ for $x\\geqslant-2$.",
     "calc": false,
     "hint": "The range of $f$ comes from the smallest value of the bracket squared. For the inverse, the domain $x\\geqslant-2$ tells you which square root to take.",
     "parts": [
      {
       "l": "a",
       "q": "State the range of $f$.",
       "t": "ineq",
       "a": "f(x)>=-5",
       "show": "f(x)\\geqslant-5"
      },
      {
       "l": "b",
       "q": "Find $f^{-1}(x)$.",
       "t": "expr",
       "a": "-2+sqrt(x+5)",
       "show": "f^{-1}(x)=-2+\\sqrt{x+5}",
       "hint": "$y+5=(x+2)^2 \\Rightarrow x+2=\\sqrt{y+5}$.",
       "hints": [
        {
         "e": "-2-sqrt(x+5)",
         "msg": "Take the positive square root: $f$ only uses $x\\geqslant-2$, so $f^{-1}(x)\\geqslant-2$."
        }
       ],
       "dom": [
        -4.5,
        6
       ]
      },
      {
       "l": "c",
       "q": "State the domain of $f^{-1}$.",
       "t": "ineq",
       "a": "x>=-5",
       "show": "x\\geqslant-5",
       "hint": "The domain of $f^{-1}$ is the range of $f$, written using $x$."
      }
     ]
    },
    {
     "n": 11,
     "stem": "$f(x)=3x-4$.",
     "calc": false,
     "hint": "Find $f^{-1}(x)$ first, then solve $3x-4=f^{-1}(x)$. Multiply both sides by 3 to clear the fraction.",
     "parts": [
      {
       "l": "a",
       "q": "Find $f^{-1}(x)$.",
       "t": "expr",
       "a": "(x+4)/3",
       "show": "\\dfrac{x+4}{3}"
      },
      {
       "l": "b",
       "q": "Solve $f(x)=f^{-1}(x)$.",
       "t": "list",
       "a": [
        "2"
       ],
       "show": "x=2"
      }
     ]
    }
   ]
  },
  {
   "id": "modulus",
   "tab": "Modulus graphs",
   "num": "6",
   "title": "Modulus graphs",
   "note": "<div class=\"kp\">$|a|$ is the size of $a$, ignoring its sign: $|5|=|-5|=5$. To draw $y=|f(x)|$, draw $y=f(x)$ and reflect any part below the $x$-axis in the $x$-axis.</div><div class=\"kp\">$y=|ax+b|$ is V-shaped, with its vertex on the $x$-axis where $ax+b=0$.</div>",
   "examples": [
    {
     "q": "Sketch $y=|2x-4|$, giving the coordinates of the vertex and the $y$-intercept.",
     "rows": [
      [
       "\\text{Vertex: } 2x-4=0 \\;\\Rightarrow\\; (2,\\,0)",
       ""
      ],
      [
       "y\\text{-intercept: } |0-4|=4 \\;\\Rightarrow\\; (0,\\,4)",
       "the part below the axis is reflected up"
      ]
     ],
     "graph": "ex"
    }
   ],
   "qs": [
    {
     "n": 12,
     "stem": "For each graph, find the coordinates of the vertex and of the $y$-intercept. (Sketch each one on paper too.)",
     "calc": false,
     "hint": "The vertex is where the inside of the modulus is 0. For the $y$-intercept, put $x=0$.",
     "parts": [
      {
       "l": "a",
       "q": "$y=|x-3|$: vertex",
       "t": "point",
       "a": "(3,0)",
       "show": "(3,\\,0)"
      },
      {
       "l": "a",
       "q": "$y=|x-3|$: $y$-intercept",
       "t": "point",
       "a": "(0,3)",
       "show": "(0,\\,3)"
      },
      {
       "l": "a",
       "t": "graph",
       "g": "a",
       "q": ""
      },
      {
       "l": "b",
       "q": "$y=|2x+6|$: vertex",
       "t": "point",
       "a": "(-3,0)",
       "show": "(-3,\\,0)"
      },
      {
       "l": "b",
       "q": "$y=|2x+6|$: $y$-intercept",
       "t": "point",
       "a": "(0,6)",
       "show": "(0,\\,6)"
      },
      {
       "l": "b",
       "t": "graph",
       "g": "b",
       "q": ""
      },
      {
       "l": "c",
       "q": "$y=|4-x|$: vertex",
       "t": "point",
       "a": "(4,0)",
       "show": "(4,\\,0)"
      },
      {
       "l": "c",
       "q": "$y=|4-x|$: $y$-intercept",
       "t": "point",
       "a": "(0,4)",
       "show": "(0,\\,4)"
      },
      {
       "l": "c",
       "t": "graph",
       "g": "c",
       "q": ""
      },
      {
       "l": "d",
       "q": "$y=|3x-6|+1$: vertex",
       "t": "point",
       "a": "(2,1)",
       "show": "(2,\\,1)",
       "hint": "The modulus part is 0 when $x=2$, but then 1 is added, so the vertex is 1 unit up."
      },
      {
       "l": "d",
       "q": "$y=|3x-6|+1$: $y$-intercept",
       "t": "point",
       "a": "(0,7)",
       "show": "(0,\\,7)"
      },
      {
       "l": "d",
       "t": "graph",
       "g": "d",
       "q": ""
      }
     ]
    },
    {
     "n": 13,
     "stem": "Consider the graph of $y=|x^2-4|$.",
     "calc": false,
     "hint": "Sketch $y=x^2-4$ first, then reflect the part below the $x$-axis upwards.",
     "parts": [
      {
       "l": "a",
       "q": "Find the values of $x$ where the graph meets the $x$-axis.",
       "t": "list",
       "a": [
        "2",
        "-2"
       ],
       "show": "x=\\pm2"
      },
      {
       "l": "b",
       "q": "Find the coordinates of the $y$-intercept.",
       "t": "point",
       "a": "(0,4)",
       "show": "(0,\\,4)",
       "hint": "$|0-4|=4$: the minimum of $x^2-4$ is reflected up.",
       "wrong": []
      },
      {
       "l": "c",
       "q": "How many solutions does the equation $|x^2-4|=3$ have?",
       "t": "num",
       "a": "4",
       "show": "4",
       "hint": "Draw the line $y=3$ on your sketch and count the crossings. Or solve $x^2-4=3$ and $x^2-4=-3$."
      },
      {
       "l": "c",
       "t": "graph",
       "g": "q13",
       "q": ""
      }
     ]
    }
   ]
  },
  {
   "id": "exam",
   "tab": "Putting it together",
   "num": "7",
   "title": "Putting it all together",
   "note": "<div class=\"kp\">These questions are at the level of the exam-style questions in the Topic 1 revision booklet.</div>",
   "examples": [],
   "qs": [
    {
     "n": 14,
     "stem": "$f(x)=x^2-6x+11$ for $x\\geqslant3$.",
     "calc": false,
     "hint": "Complete the square: half of $-6$ is $-3$. The minimum of $f$ comes from the completed square, and the domain tells you which square root to take for the inverse.",
     "parts": [
      {
       "l": "a",
       "q": "Write $f(x)$ in the form $(x-a)^2+b$.",
       "t": "fill",
       "show": "(x-3)^2+2",
       "hint": "$x^2-6x=(x-3)^2-9$, so $x^2-6x+11=(x-3)^2-9+11$.",
       "pieces": [
        {
         "tex": "f(x)=(x-"
        },
        {
         "s": 0
        },
        {
         "tex": ")^2+"
        },
        {
         "s": 1
        }
       ],
       "slots": [
        {
         "a": "3"
        },
        {
         "a": "2"
        }
       ],
       "marks": 2
      },
      {
       "l": "b",
       "q": "State the range of $f$.",
       "t": "ineq",
       "a": "f(x)>=2",
       "show": "f(x)\\geqslant2",
       "marks": 1
      },
      {
       "l": "c",
       "q": "Find $f^{-1}(x)$.",
       "t": "expr",
       "a": "3+sqrt(x-2)",
       "show": "f^{-1}(x)=3+\\sqrt{x-2}",
       "hints": [
        {
         "e": "3-sqrt(x-2)",
         "msg": "Take the positive square root, because $f$ only uses $x\\geqslant3$."
        }
       ],
       "dom": [
        2.2,
        9
       ],
       "marks": 3
      },
      {
       "l": "d",
       "q": "State the domain of $f^{-1}$.",
       "t": "ineq",
       "a": "x>=2",
       "show": "x\\geqslant2",
       "marks": 1
      }
     ]
    },
    {
     "n": 15,
     "stem": "$f(x)=2x+1$ for $x\\in\\mathbb{R}$, and $g(x)=\\dfrac{4}{x-1}$ for $x\\neq1$.",
     "calc": false,
     "hint": "$fg(x)$ means put $g(x)$ into $f$. Write it as a single fraction to solve the equation. For $g^{-1}$, multiply both sides by $x-1$ first.",
     "parts": [
      {
       "l": "a",
       "q": "Find $fg(x)$, giving your answer as a single fraction.",
       "t": "expr",
       "a": "(x+7)/(x-1)",
       "show": "fg(x)=\\dfrac{x+7}{x-1}",
       "hints": [
        {
         "e": "8/(x-1)+1",
         "msg": "Right expression. Now write it as a single fraction."
        }
       ],
       "form": {
        "re": "^\\(?[^/]*\\)?/\\(?[^/]*\\)?$",
        "msg": "Right expression. Now write it as a single fraction."
       },
       "marks": 2
      },
      {
       "l": "b",
       "q": "Solve $fg(x)=5$.",
       "t": "list",
       "a": [
        "3"
       ],
       "show": "x=3",
       "hint": "$\\dfrac{x+7}{x-1}=5 \\Rightarrow x+7=5(x-1)$.",
       "marks": 3
      },
      {
       "l": "c",
       "q": "Find $g^{-1}(x)$.",
       "t": "expr",
       "a": "1+4/x",
       "show": "g^{-1}(x)=1+\\dfrac4x",
       "hint": "$y(x-1)=4 \\Rightarrow x-1=\\dfrac4y$.",
       "marks": 2
      }
     ]
    },
    {
     "n": 16,
     "stem": "$f(x)=e^{2x}$ and $g(x)=x+3$, for $x\\in\\mathbb{R}$.",
     "calc": true,
     "hint": "$fg(x)=e^{2(x+3)}$. Take ln of both sides to solve. For the inverse: $y=e^{2x} \\Rightarrow 2x=\\ln y$.",
     "parts": [
      {
       "l": "a",
       "q": "Solve $fg(x)=10$, giving your answer to 3 significant figures.",
       "t": "num",
       "a": "(ln(10)-6)/2",
       "show": "x=-1.85",
       "marks": 3
      },
      {
       "l": "b",
       "q": "Find $f^{-1}(x)$.",
       "t": "expr",
       "a": "1/2 ln(x)",
       "show": "f^{-1}(x)=\\tfrac12\\ln x",
       "hints": [
        {
         "e": "ln(x/2)",
         "msg": "Take ln first: $2x=\\ln y$, then halve."
        }
       ],
       "dom": [
        0.3,
        6
       ],
       "marks": 2
      }
     ]
    }
   ]
  }
 ]
};
const GRAPHS = {
  "ex": { x: [-1, 5], y: [-1, 6], step: 1, fns: [{ f: x => Math.abs(2*x-4), label: "y = |2x \u2212 4|" }], pts: [[2, 0, "(2, 0)"], [0, 4, "(0, 4)"]] },
  "a": { x: [-2, 8], y: [-1, 6], step: 1, fns: [{ f: x => Math.abs(x-3), label: "y = |x \u2212 3|" }], pts: [[3, 0, "(3, 0)"], [0, 3, "(0, 3)"]] },
  "b": { x: [-7, 2], y: [-1, 8], step: 1, fns: [{ f: x => Math.abs(2*x+6), label: "y = |2x + 6|" }], pts: [[-3, 0, "(−3, 0)"], [0, 6, "(0, 6)"]] },
  "c": { x: [-2, 9], y: [-1, 6], step: 1, fns: [{ f: x => Math.abs(4-x), label: "y = |4 \u2212 x|" }], pts: [[4, 0, "(4, 0)"], [0, 4, "(0, 4)"]] },
  "d": { x: [-1, 5], y: [-1, 9], step: 1, fns: [{ f: x => Math.abs(3*x-6)+1, label: "y = |3x \u2212 6| + 1" }], pts: [[2, 1, "(2, 1)"], [0, 7, "(0, 7)"]] },
  "q13": { x: [-4, 4], y: [-1, 8], step: 1, fns: [{ f: x => Math.abs(x*x-4), label: "y = |x\u00b2 \u2212 4|" }, { f: x => 3, label: "y = 3", dash: 1, color: "#9aa3ad" }], pts: [[-2, 0, "(−2, 0)"], [2, 0, "(2, 0)"], [0, 4, "(0, 4)"]] }
};
