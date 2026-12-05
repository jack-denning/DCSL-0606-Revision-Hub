/* 0606 Differentiation booklet: generated from the booklet spec */
const WORKSHEET = {
 "id": "14a",
 "pdf": "pdfs/0606-14a-differentiation.pdf",
 "course": "Additional Mathematics 0606",
 "topic": "Differentiation",
 "num": "14a",
 "sections": [
  {
   "id": "power",
   "tab": "Warm-up",
   "num": "1",
   "title": "Warm-up: differentiating powers",
   "note": "<div class=\"dm\">$\\displaystyle \\frac{d}{dx}\\left(ax^n\\right)=anx^{n-1}$</div><div class=\"kp\">Before differentiating, write every term as a power of $x$: $\\dfrac{1}{x^2}=x^{-2}$ and $\\sqrt x=x^{\\frac12}$. Expand brackets and split fractions first.</div>",
   "examples": [
    {
     "q": "Differentiate $y=4x^3-\\dfrac{6}{x}+\\sqrt x$.",
     "rows": [
      [
       "y=4x^3-6x^{-1}+x^{\\frac12}",
       "powers of $x$"
      ],
      [
       "\\frac{dy}{dx}=12x^2+6x^{-2}+\\tfrac12x^{-\\frac12}",
       "multiply by the power, take 1 off"
      ],
      [
       "=12x^2+\\frac{6}{x^2}+\\frac{1}{2\\sqrt x}",
       ""
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 1,
     "stem": "Find $\\dfrac{dy}{dx}$. Type your answer in terms of $x$, e.g. 6x^2 - 4/x^3.",
     "calc": false,
     "hint": "Write each term as $ax^n$, then multiply by $n$ and reduce the power by 1.",
     "parts": [
      {
       "l": "a",
       "q": "$y=5x^4$",
       "t": "expr",
       "a": "20x^3",
       "show": "20x^3"
      },
      {
       "l": "b",
       "q": "$y=3x^2-7x+2$",
       "t": "expr",
       "a": "6x-7",
       "show": "6x-7"
      },
      {
       "l": "c",
       "q": "$y=\\dfrac{6}{x^2}$",
       "t": "expr",
       "a": "-12/x^3",
       "show": "-\\dfrac{12}{x^3}",
       "hint": "$\\dfrac{6}{x^2}=6x^{-2}$.",
       "dom": [
        0.5,
        3
       ]
      },
      {
       "l": "d",
       "q": "$y=4\\sqrt x$",
       "t": "expr",
       "a": "2/sqrt(x)",
       "show": "\\dfrac{2}{\\sqrt x}",
       "hint": "$4\\sqrt x=4x^{\\frac12}$.",
       "dom": [
        0.5,
        3
       ]
      },
      {
       "l": "e",
       "q": "$y=(x+3)(x-1)$",
       "t": "expr",
       "a": "2x+2",
       "show": "2x+2",
       "hint": "Expand first: $x^2+2x-3$."
      },
      {
       "l": "f",
       "q": "$y=\\dfrac{x^2+4}{x}$",
       "t": "expr",
       "a": "1-4/x^2",
       "show": "1-\\dfrac{4}{x^2}",
       "hint": "Split the fraction: $x+4x^{-1}$.",
       "dom": [
        0.5,
        3
       ]
      }
     ]
    },
    {
     "n": 2,
     "stem": "A curve has equation $y=x^3-4x$.",
     "calc": false,
     "hint": "Differentiate, then substitute $x=2$.",
     "parts": [
      {
       "l": "",
       "q": "Find the gradient of the curve at the point where $x=2$.",
       "t": "num",
       "a": "8",
       "show": "8"
      }
     ]
    }
   ]
  },
  {
   "id": "chain",
   "tab": "Chain rule",
   "num": "2",
   "title": "The chain rule",
   "note": "<div class=\"kp\">For a function of a function, differentiate the outside and multiply by the derivative of the inside:</div><div class=\"dm laws\">$\\displaystyle \\frac{dy}{dx}=\\frac{dy}{du}\\times\\frac{du}{dx}$ $\\displaystyle \\frac{d}{dx}(ax+b)^n=an(ax+b)^{n-1}$</div>",
   "examples": [
    {
     "q": "Differentiate $y=\\sqrt{x^2+5}$.",
     "rows": [
      [
       "y=(x^2+5)^{\\frac12}",
       ""
      ],
      [
       "\\frac{dy}{dx}=\\tfrac12(x^2+5)^{-\\frac12}\\times2x",
       "outside, then times inside"
      ],
      [
       "=\\frac{x}{\\sqrt{x^2+5}}",
       ""
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 3,
     "stem": "Differentiate with respect to $x$. Type your answer in terms of $x$, e.g. 6x^2 - 4/x^3.",
     "calc": false,
     "hint": "Bring the power down, reduce it by 1, keep the bracket, then multiply by the derivative of the inside.",
     "parts": [
      {
       "l": "a",
       "q": "$(2x+1)^4$",
       "t": "expr",
       "a": "8(2x+1)^3",
       "show": "8(2x+1)^3"
      },
      {
       "l": "b",
       "q": "$(5-x)^6$",
       "t": "expr",
       "a": "-6(5-x)^5",
       "show": "-6(5-x)^5",
       "hint": "The inside, $5-x$, has derivative $-1$."
      },
      {
       "l": "c",
       "q": "$\\sqrt{4x+1}$",
       "t": "expr",
       "a": "2/sqrt(4x+1)",
       "show": "\\dfrac{2}{\\sqrt{4x+1}}",
       "dom": [
        0,
        3
       ]
      },
      {
       "l": "d",
       "q": "$\\dfrac{1}{(3x-2)^2}$",
       "t": "expr",
       "a": "-6/(3x-2)^3",
       "show": "-\\dfrac{6}{(3x-2)^3}",
       "hint": "Write it as $(3x-2)^{-2}$.",
       "dom": [
        1,
        3
       ]
      },
      {
       "l": "e",
       "q": "$(x^2+1)^5$",
       "t": "expr",
       "a": "10x(x^2+1)^4",
       "show": "10x(x^2+1)^4"
      },
      {
       "l": "f",
       "q": "$\\sqrt{x^3+2}$",
       "t": "expr",
       "a": "3x^2/(2sqrt(x^3+2))",
       "show": "\\dfrac{3x^2}{2\\sqrt{x^3+2}}",
       "dom": [
        0,
        3
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "product",
   "tab": "Product and quotient",
   "num": "3",
   "title": "The product and quotient rules",
   "note": "<div class=\"kp\">For $y=uv$ and $y=\\dfrac uv$, where $u$ and $v$ are functions of $x$:</div><div class=\"dm laws\">$\\displaystyle \\frac{d}{dx}(uv)=u\\frac{dv}{dx}+v\\frac{du}{dx}$ $\\displaystyle \\frac{d}{dx}\\left(\\frac uv\\right)=\\frac{v\\dfrac{du}{dx}-u\\dfrac{dv}{dx}}{v^2}$</div>",
   "examples": [
    {
     "q": "Differentiate $y=\\dfrac{x}{x+1}$.",
     "rows": [
      [
       "u=x,\\ u^\\prime=1;\\quad v=x+1,\\ v^\\prime=1",
       ""
      ],
      [
       "\\frac{dy}{dx}=\\frac{(x+1)(1)-x(1)}{(x+1)^2}=\\frac{1}{(x+1)^2}",
       ""
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 4,
     "stem": "Use the product rule to differentiate. Type your answer in terms of $x$, e.g. 6x^2 - 4/x^3.",
     "calc": false,
     "hint": "Write down $u$, $v$, $u^\\prime$ and $v^\\prime$ first. Use the chain rule for $v^\\prime$ if you need it.",
     "parts": [
      {
       "l": "a",
       "q": "$x(x+2)^3$",
       "t": "expr",
       "a": "(x+2)^3+3x(x+2)^2",
       "show": "(x+2)^3+3x(x+2)^2"
      },
      {
       "l": "b",
       "q": "$x^2\\sqrt{x+1}$",
       "t": "expr",
       "a": "2xsqrt(x+1)+x^2/(2sqrt(x+1))",
       "show": "2x\\sqrt{x+1}+\\dfrac{x^2}{2\\sqrt{x+1}}",
       "dom": [
        0,
        3
       ]
      },
      {
       "l": "c",
       "q": "$(x-1)(2x+3)^2$",
       "t": "expr",
       "a": "(2x+3)^2+4(x-1)(2x+3)",
       "show": "(2x+3)^2+4(x-1)(2x+3)"
      }
     ]
    },
    {
     "n": 5,
     "stem": "Use the quotient rule to differentiate. Simplify your answers. Type your answer in terms of $x$, e.g. 6x^2 - 4/x^3.",
     "calc": false,
     "hint": "$\\dfrac{vu^\\prime-uv^\\prime}{v^2}$: the bottom is squared, and the top starts with $v$.",
     "parts": [
      {
       "l": "a",
       "q": "$\\dfrac{2x-1}{x+3}$",
       "t": "expr",
       "a": "7/(x+3)^2",
       "show": "\\dfrac{7}{(x+3)^2}",
       "dom": [
        0,
        3
       ]
      },
      {
       "l": "b",
       "q": "$\\dfrac{x^2}{x-1}$",
       "t": "expr",
       "a": "(x^2-2x)/(x-1)^2",
       "show": "\\dfrac{x^2-2x}{(x-1)^2}",
       "dom": [
        2,
        4
       ]
      },
      {
       "l": "c",
       "q": "$\\dfrac{3x}{x^2+1}$",
       "t": "expr",
       "a": "(3-3x^2)/(x^2+1)^2",
       "show": "\\dfrac{3-3x^2}{(x^2+1)^2}"
      }
     ]
    },
    {
     "n": 6,
     "stem": "The curve $y=\\dfrac{x}{\\sqrt{x+1}}$ has $\\dfrac{dy}{dx}=\\dfrac{x+k}{2(x+1)^{\\frac32}}$.",
     "calc": false,
     "hint": "Quotient rule: $\\dfrac{\\sqrt{x+1}-\\dfrac{x}{2\\sqrt{x+1}}}{x+1}$. Multiply the top and bottom by $2\\sqrt{x+1}$.",
     "parts": [
      {
       "l": "",
       "q": "Find the value of the constant $k$.",
       "t": "num",
       "a": "2",
       "show": "k=2"
      }
     ]
    }
   ]
  },
  {
   "id": "explog",
   "tab": "Exponentials and logs",
   "num": "4",
   "title": "Exponentials and logarithms",
   "note": "<div class=\"dm laws\">$\\displaystyle \\frac{d}{dx}e^{ax+b}=ae^{ax+b}$ $\\displaystyle \\frac{d}{dx}\\ln(ax+b)=\\frac{a}{ax+b}$</div><div class=\"kp\">With the chain rule: $\\dfrac{d}{dx}e^{f(x)}=f^\\prime(x)e^{f(x)}$ and $\\dfrac{d}{dx}\\ln f(x)=\\dfrac{f^\\prime(x)}{f(x)}$.</div>",
   "examples": [
    {
     "q": "Differentiate $y=e^{3x}\\ln x$.",
     "rows": [
      [
       "u=e^{3x},\\ u^\\prime=3e^{3x};\\quad v=\\ln x,\\ v^\\prime=\\frac1x",
       "product rule"
      ],
      [
       "\\frac{dy}{dx}=3e^{3x}\\ln x+\\frac{e^{3x}}{x}",
       ""
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 7,
     "stem": "Differentiate with respect to $x$. Type your answer in terms of $x$, e.g. 6x^2 - 4/x^3.",
     "calc": false,
     "hint": "For $e^{f(x)}$, multiply by $f^\\prime(x)$. For $\\ln f(x)$, the answer is $\\dfrac{f^\\prime(x)}{f(x)}$.",
     "parts": [
      {
       "l": "a",
       "q": "$e^{4x}$",
       "t": "expr",
       "a": "4e^(4x)",
       "show": "4e^{4x}",
       "dom": [
        -1,
        1
       ]
      },
      {
       "l": "b",
       "q": "$3e^{-2x}$",
       "t": "expr",
       "a": "-6e^(-2x)",
       "show": "-6e^{-2x}",
       "dom": [
        -1,
        1
       ]
      },
      {
       "l": "c",
       "q": "$e^{x^2}$",
       "t": "expr",
       "a": "2xe^(x^2)",
       "show": "2xe^{x^2}",
       "dom": [
        -1,
        1
       ]
      },
      {
       "l": "d",
       "q": "$\\ln5x$",
       "t": "expr",
       "a": "1/x",
       "show": "\\dfrac1x",
       "hint": "$\\dfrac{5}{5x}=\\dfrac1x$. (Or: $\\ln5x=\\ln5+\\ln x$.)",
       "dom": [
        0.5,
        3
       ]
      },
      {
       "l": "e",
       "q": "$\\ln(2x+3)$",
       "t": "expr",
       "a": "2/(2x+3)",
       "show": "\\dfrac{2}{2x+3}",
       "dom": [
        0,
        3
       ]
      },
      {
       "l": "f",
       "q": "$\\ln(x^2+1)$",
       "t": "expr",
       "a": "2x/(x^2+1)",
       "show": "\\dfrac{2x}{x^2+1}"
      }
     ]
    },
    {
     "n": 8,
     "stem": "Differentiate with respect to $x$. Type your answer in terms of $x$, e.g. 6x^2 - 4/x^3.",
     "calc": false,
     "hint": "These need the product rule or the quotient rule as well.",
     "parts": [
      {
       "l": "a",
       "q": "$xe^{2x}$",
       "t": "expr",
       "a": "e^(2x)+2xe^(2x)",
       "show": "e^{2x}+2xe^{2x}",
       "dom": [
        -1,
        1
       ]
      },
      {
       "l": "b",
       "q": "$x^2\\ln x$",
       "t": "expr",
       "a": "2xln(x)+x",
       "show": "2x\\ln x+x",
       "dom": [
        0.5,
        3
       ]
      },
      {
       "l": "c",
       "q": "$\\dfrac{\\ln x}{x}$",
       "t": "expr",
       "a": "(1-ln(x))/x^2",
       "show": "\\dfrac{1-\\ln x}{x^2}",
       "dom": [
        0.5,
        3
       ]
      },
      {
       "l": "d",
       "q": "$\\dfrac{e^x}{x+1}$",
       "t": "expr",
       "a": "xe^x/(x+1)^2",
       "show": "\\dfrac{xe^x}{(x+1)^2}",
       "dom": [
        0,
        3
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "trig",
   "tab": "Trig functions",
   "num": "5",
   "title": "Trigonometric functions",
   "note": "<div class=\"kp\">With $x$ in <b>radians</b>:</div><div class=\"dm laws\">$\\displaystyle \\frac{d}{dx}\\sin(ax+b)=a\\cos(ax+b)$ $\\displaystyle \\frac{d}{dx}\\cos(ax+b)=-a\\sin(ax+b)$ $\\displaystyle \\frac{d}{dx}\\tan(ax+b)=a\\sec^2(ax+b)$</div>",
   "examples": [
    {
     "q": "Differentiate $y=\\sin^2x$.",
     "rows": [
      [
       "y=(\\sin x)^2",
       ""
      ],
      [
       "\\frac{dy}{dx}=2\\sin x\\times\\cos x",
       "chain rule"
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 9,
     "stem": "Differentiate with respect to $x$. Type trig functions like 3cos(3x) or sec^2(5x). Type your answer in terms of $x$.",
     "calc": false,
     "hint": "sin becomes cos; cos becomes $-$sin; tan becomes $\\sec^2$. Then multiply by the derivative of the inside.",
     "parts": [
      {
       "l": "a",
       "q": "$\\sin3x$",
       "t": "expr",
       "a": "3cos(3x)",
       "show": "3\\cos3x"
      },
      {
       "l": "b",
       "q": "$4\\cos2x$",
       "t": "expr",
       "a": "-8sin(2x)",
       "show": "-8\\sin2x"
      },
      {
       "l": "c",
       "q": "$\\tan5x$",
       "t": "expr",
       "a": "5sec(5x)^2",
       "show": "5\\sec^25x",
       "dom": [
        0,
        0.3
       ]
      },
      {
       "l": "d",
       "q": "$\\sin\\left(2x+\\tfrac{\\pi}{3}\\right)$",
       "t": "expr",
       "a": "2cos(2x+pi/3)",
       "show": "2\\cos\\left(2x+\\tfrac{\\pi}{3}\\right)"
      },
      {
       "l": "e",
       "q": "$\\sin^2x$",
       "t": "expr",
       "a": "2sin(x)cos(x)",
       "show": "2\\sin x\\cos x"
      },
      {
       "l": "f",
       "q": "$\\cos(x^2)$",
       "t": "expr",
       "a": "-2xsin(x^2)",
       "show": "-2x\\sin(x^2)"
      }
     ]
    },
    {
     "n": 10,
     "stem": "Differentiate with respect to $x$. Type your answer in terms of $x$.",
     "calc": false,
     "hint": "Use the product, quotient or chain rule.",
     "parts": [
      {
       "l": "a",
       "q": "$x\\sin x$",
       "t": "expr",
       "a": "sin(x)+xcos(x)",
       "show": "\\sin x+x\\cos x"
      },
      {
       "l": "b",
       "q": "$e^x\\cos x$",
       "t": "expr",
       "a": "e^xcos(x)-e^xsin(x)",
       "show": "e^x\\cos x-e^x\\sin x"
      },
      {
       "l": "c",
       "q": "$\\dfrac{\\sin x}{x}$",
       "t": "expr",
       "a": "(xcos(x)-sin(x))/x^2",
       "show": "\\dfrac{x\\cos x-\\sin x}{x^2}",
       "dom": [
        0.5,
        3
       ]
      },
      {
       "l": "d",
       "q": "$\\ln(\\cos x)$",
       "t": "expr",
       "a": "-tan(x)",
       "show": "-\\tan x",
       "hint": "$\\dfrac{f^\\prime(x)}{f(x)}=\\dfrac{-\\sin x}{\\cos x}$.",
       "dom": [
        0,
        1
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "second",
   "tab": "Second derivatives",
   "num": "6",
   "title": "Second derivatives",
   "note": "<div class=\"kp\">Differentiate twice. The second derivative $\\dfrac{d^2y}{dx^2}$ tells you how the gradient is changing.</div>",
   "examples": [
    {
     "q": "Find $\\dfrac{d^2y}{dx^2}$ for $y=x^3-6x^2$.",
     "rows": [
      [
       "\\frac{dy}{dx}=3x^2-12x",
       ""
      ],
      [
       "\\frac{d^2y}{dx^2}=6x-12",
       "differentiate again"
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 11,
     "stem": "Find $\\dfrac{d^2y}{dx^2}$. Type your answer in terms of $x$, e.g. 6x^2 - 4/x^3.",
     "calc": false,
     "hint": "Find $\\dfrac{dy}{dx}$ first, then differentiate that.",
     "parts": [
      {
       "l": "a",
       "q": "$y=x^4-3x^2$",
       "t": "expr",
       "a": "12x^2-6",
       "show": "12x^2-6"
      },
      {
       "l": "b",
       "q": "$y=e^{2x}$",
       "t": "expr",
       "a": "4e^(2x)",
       "show": "4e^{2x}",
       "dom": [
        -1,
        1
       ]
      },
      {
       "l": "c",
       "q": "$y=\\sin3x$",
       "t": "expr",
       "a": "-9sin(3x)",
       "show": "-9\\sin3x"
      },
      {
       "l": "d",
       "q": "$y=\\dfrac1x$",
       "t": "expr",
       "a": "2/x^3",
       "show": "\\dfrac{2}{x^3}",
       "dom": [
        0.5,
        3
       ]
      },
      {
       "l": "e",
       "q": "$y=x\\ln x$",
       "t": "expr",
       "a": "1/x",
       "show": "\\dfrac1x",
       "hint": "$\\dfrac{dy}{dx}=\\ln x+1$.",
       "dom": [
        0.5,
        3
       ]
      }
     ]
    },
    {
     "n": 12,
     "stem": "A curve has equation $y=e^{2x}+e^{-x}$.",
     "calc": false,
     "hint": "Find $y^\\prime$ and $y^{\\prime\\prime}$, then substitute all three into the left-hand side.",
     "parts": [
      {
       "l": "",
       "q": "Show that $\\dfrac{d^2y}{dx^2}-\\dfrac{dy}{dx}-2y=0$.",
       "t": "self",
       "show": "$y^\\prime=2e^{2x}-e^{-x}$ and $y^{\\prime\\prime}=4e^{2x}+e^{-x}$. Then $y^{\\prime\\prime}-y^\\prime-2y=4e^{2x}+e^{-x}-2e^{2x}+e^{-x}-2e^{2x}-2e^{-x}=0$."
      }
     ]
    }
   ]
  },
  {
   "id": "exam",
   "tab": "Exam style",
   "num": "7",
   "title": "Exam style",
   "note": "<div class=\"kp\">These questions are at the level of the exam-style questions in the Topic 14a revision booklet.</div>",
   "examples": [],
   "qs": [
    {
     "n": 13,
     "stem": "A curve has equation $y=x^2e^{3x}$.",
     "calc": false,
     "hint": "Product rule with $u=x^2$ and $v=e^{3x}$.",
     "parts": [
      {
       "l": "a",
       "q": "Find $\\dfrac{dy}{dx}$. Type your answer in terms of $x$, e.g. 6x^2 - 4/x^3.",
       "t": "expr",
       "a": "2xe^(3x)+3x^2e^(3x)",
       "show": "2xe^{3x}+3x^2e^{3x}",
       "dom": [
        -1,
        1
       ],
       "marks": 2
      },
      {
       "l": "b",
       "q": "Find the exact values of $x$ for which $\\dfrac{dy}{dx}=0$.",
       "t": "list",
       "a": [
        "0",
        "-2/3"
       ],
       "show": "x=0,\\ -\\tfrac23",
       "hint": "Factorise: $xe^{3x}(2+3x)=0$, and $e^{3x}$ is never 0.",
       "exact": true,
       "marks": 2
      }
     ]
    },
    {
     "n": 14,
     "stem": "A curve has equation $y=\\dfrac{2x+1}{x-2}$, $x\\neq2$.",
     "calc": false,
     "hint": "Quotient rule: $\\dfrac{(x-2)(2)-(2x+1)(1)}{(x-2)^2}$.",
     "parts": [
      {
       "l": "a",
       "q": "Find $\\dfrac{dy}{dx}$. Type your answer in terms of $x$, e.g. 6x^2 - 4/x^3.",
       "t": "expr",
       "a": "-5/(x-2)^2",
       "show": "-\\dfrac{5}{(x-2)^2}",
       "dom": [
        3,
        5
       ],
       "marks": 2
      },
      {
       "l": "b",
       "q": "Explain why the curve has no stationary points.",
       "t": "self",
       "show": "$(x-2)^2>0$, so $\\dfrac{dy}{dx}=-\\dfrac{5}{(x-2)^2}$ is always negative. It is never 0, so there are no stationary points.",
       "marks": 1
      },
      {
       "l": "c",
       "q": "Find the gradient of the curve at the point where $x=3$.",
       "t": "num",
       "a": "-5",
       "show": "-5",
       "marks": 1
      }
     ]
    },
    {
     "n": 15,
     "stem": "A curve has equation $y=x\\sin2x$.",
     "calc": false,
     "hint": "Product rule, with the chain rule for $\\sin2x$.",
     "parts": [
      {
       "l": "a",
       "q": "Find $\\dfrac{dy}{dx}$. Type your answer in terms of $x$.",
       "t": "expr",
       "a": "sin(2x)+2xcos(2x)",
       "show": "\\sin2x+2x\\cos2x",
       "marks": 2
      },
      {
       "l": "b",
       "q": "Find $\\dfrac{d^2y}{dx^2}$.",
       "t": "expr",
       "a": "4cos(2x)-4xsin(2x)",
       "show": "4\\cos2x-4x\\sin2x",
       "marks": 3
      },
      {
       "l": "c",
       "q": "Find the exact value of $\\dfrac{dy}{dx}$ when $x=\\tfrac{\\pi}{4}$.",
       "t": "num",
       "a": "1",
       "show": "1",
       "hint": "$\\sin\\tfrac{\\pi}{2}=1$ and $\\cos\\tfrac{\\pi}{2}=0$.",
       "marks": 1
      }
     ]
    }
   ]
  }
 ],
 "keys": [
  "x2",
  "pow",
  "sqrt",
  "exp",
  "ln",
  "sin",
  "cos",
  "tan",
  "frac",
  "br"
 ]
};
const GRAPHS = {

};
