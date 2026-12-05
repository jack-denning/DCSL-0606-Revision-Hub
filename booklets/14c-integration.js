/* 0606 Integration booklet: generated from the booklet spec */
const WORKSHEET = {
 "id": "14c",
 "pdf": "pdfs/0606-14c-integration.pdf",
 "course": "Additional Mathematics 0606",
 "topic": "Integration",
 "num": "14c",
 "sections": [
  {
   "id": "power",
   "tab": "Warm-up",
   "num": "1",
   "title": "Warm-up: integrating powers",
   "note": "<div class=\"kp\">Integration reverses differentiation. Add 1 to the power and divide by the new power:</div><div class=\"dm\">$\\displaystyle \\int ax^n\\,dx=\\frac{ax^{n+1}}{n+1}+c \\qquad (n\\neq-1)$</div><div class=\"kp\">Always add the constant $c$. Write roots and fractions as powers of $x$ first, and expand any brackets.</div>",
   "examples": [
    {
     "q": "Find $\\displaystyle\\int\\left(6x^2-\\frac{4}{x^3}+\\sqrt x\\right)dx$.",
     "rows": [
      [
       "\\int\\left(6x^2-4x^{-3}+x^{\\frac12}\\right)dx",
       "powers of $x$"
      ],
      [
       "=2x^3+2x^{-2}+\\tfrac23x^{\\frac32}+c",
       "$\\dfrac{-4x^{-2}}{-2}=2x^{-2}$"
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 1,
     "stem": "Find each integral. Type your answer in terms of $x$ and finish with + c, e.g. x^3/3 + 2x + c.",
     "calc": false,
     "hint": "Add 1 to each power and divide by the new power. Remember $+\\,c$.",
     "parts": [
      {
       "l": "a",
       "q": "$\\displaystyle\\int8x^3\\,dx$",
       "t": "expr",
       "a": "2x^4",
       "show": "2x^4+c",
       "plusC": true
      },
      {
       "l": "b",
       "q": "$\\displaystyle\\int(3x^2-4x+5)\\,dx$",
       "t": "expr",
       "a": "x^3-2x^2+5x",
       "show": "x^3-2x^2+5x+c",
       "plusC": true
      },
      {
       "l": "c",
       "q": "$\\displaystyle\\int\\frac{6}{x^2}\\,dx$",
       "t": "expr",
       "a": "-6/x",
       "show": "-\\dfrac6x+c",
       "hint": "$6x^{-2}$ integrates to $\\dfrac{6x^{-1}}{-1}$.",
       "dom": [
        0.5,
        3
       ],
       "plusC": true
      },
      {
       "l": "d",
       "q": "$\\displaystyle\\int3\\sqrt x\\,dx$",
       "t": "expr",
       "a": "2x^(3/2)",
       "show": "2x^{\\frac32}+c",
       "dom": [
        0.5,
        3
       ],
       "plusC": true
      },
      {
       "l": "e",
       "q": "$\\displaystyle\\int(x+2)^2\\,dx$",
       "t": "expr",
       "a": "x^3/3+2x^2+4x",
       "show": "\\tfrac13x^3+2x^2+4x+c",
       "hint": "Expand first: $x^2+4x+4$. (Or use the next section’s rule.)",
       "plusC": true
      },
      {
       "l": "f",
       "q": "$\\displaystyle\\int\\frac{x^3-2}{x^2}\\,dx$",
       "t": "expr",
       "a": "x^2/2+2/x",
       "show": "\\tfrac12x^2+\\dfrac2x+c",
       "hint": "Split the fraction: $x-2x^{-2}$.",
       "dom": [
        0.5,
        3
       ],
       "plusC": true
      }
     ]
    }
   ]
  },
  {
   "id": "linear",
   "tab": "Linear functions",
   "num": "2",
   "title": "Integrating functions of (ax + b)",
   "note": "<div class=\"dm laws\">$\\displaystyle \\int(ax+b)^n\\,dx=\\frac{(ax+b)^{n+1}}{a(n+1)}+c$ $\\displaystyle \\int e^{ax+b}\\,dx=\\frac1ae^{ax+b}+c$ $\\displaystyle \\int\\frac{1}{ax+b}\\,dx=\\frac1a\\ln(ax+b)+c$</div><div class=\"kp\">Divide by $a$, the coefficient of $x$: it is the chain rule in reverse.</div>",
   "examples": [
    {
     "q": "Find $\\displaystyle\\int(3x-1)^5\\,dx$ and $\\displaystyle\\int\\frac{4}{2x+1}\\,dx$.",
     "rows": [
      [
       "\\frac{(3x-1)^6}{3\\times6}+c=\\frac{(3x-1)^6}{18}+c",
       ""
      ],
      [
       "4\\times\\tfrac12\\ln(2x+1)+c=2\\ln(2x+1)+c",
       ""
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 2,
     "stem": "Find each integral. Type your answer in terms of $x$ and finish with + c.",
     "calc": false,
     "hint": "Integrate as if the bracket were $x$, then divide by the coefficient of $x$ inside it.",
     "parts": [
      {
       "l": "a",
       "q": "$\\displaystyle\\int(2x+1)^4\\,dx$",
       "t": "expr",
       "a": "(2x+1)^5/10",
       "show": "\\tfrac{1}{10}(2x+1)^5+c",
       "plusC": true
      },
      {
       "l": "b",
       "q": "$\\displaystyle\\int\\frac{1}{(3x-1)^2}\\,dx$",
       "t": "expr",
       "a": "-1/(3(3x-1))",
       "show": "-\\dfrac{1}{3(3x-1)}+c",
       "dom": [
        1,
        3
       ],
       "plusC": true
      },
      {
       "l": "c",
       "q": "$\\displaystyle\\int\\sqrt{4x+1}\\,dx$",
       "t": "expr",
       "a": "(4x+1)^(3/2)/6",
       "show": "\\tfrac16(4x+1)^{\\frac32}+c",
       "hint": "$(4x+1)^{\\frac12}$ becomes $\\dfrac{(4x+1)^{\\frac32}}{4\\times\\frac32}$.",
       "dom": [
        0,
        3
       ],
       "plusC": true
      },
      {
       "l": "d",
       "q": "$\\displaystyle\\int e^{3x}\\,dx$",
       "t": "expr",
       "a": "e^(3x)/3",
       "show": "\\tfrac13e^{3x}+c",
       "dom": [
        -1,
        1
       ],
       "plusC": true
      },
      {
       "l": "e",
       "q": "$\\displaystyle\\int4e^{-2x}\\,dx$",
       "t": "expr",
       "a": "-2e^(-2x)",
       "show": "-2e^{-2x}+c",
       "dom": [
        -1,
        1
       ],
       "plusC": true
      },
      {
       "l": "f",
       "q": "$\\displaystyle\\int\\frac{6}{3x-2}\\,dx$",
       "t": "expr",
       "a": "2ln(3x-2)",
       "show": "2\\ln(3x-2)+c",
       "dom": [
        1,
        3
       ],
       "plusC": true
      }
     ]
    }
   ]
  },
  {
   "id": "trig",
   "tab": "Trig functions",
   "num": "3",
   "title": "Integrating trigonometric functions",
   "note": "<div class=\"kp\">With $x$ in radians:</div><div class=\"dm laws\">$\\displaystyle \\int\\sin(ax+b)\\,dx=-\\frac1a\\cos(ax+b)+c$ $\\displaystyle \\int\\cos(ax+b)\\,dx=\\frac1a\\sin(ax+b)+c$ $\\displaystyle \\int\\sec^2(ax+b)\\,dx=\\frac1a\\tan(ax+b)+c$</div>",
   "examples": [
    {
     "q": "Find $\\displaystyle\\int6\\sin3x\\,dx$.",
     "rows": [
      [
       "6\\times\\left(-\\tfrac13\\cos3x\\right)+c=-2\\cos3x+c",
       ""
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 3,
     "stem": "Find each integral. Type trig functions like sin(3x). Type your answer in terms of $x$ and finish with + c.",
     "calc": false,
     "hint": "sin integrates to $-$cos, cos integrates to sin, $\\sec^2$ integrates to tan. Then divide by the coefficient of $x$.",
     "parts": [
      {
       "l": "a",
       "q": "$\\displaystyle\\int\\cos3x\\,dx$",
       "t": "expr",
       "a": "sin(3x)/3",
       "show": "\\tfrac13\\sin3x+c",
       "plusC": true
      },
      {
       "l": "b",
       "q": "$\\displaystyle\\int4\\sin2x\\,dx$",
       "t": "expr",
       "a": "-2cos(2x)",
       "show": "-2\\cos2x+c",
       "plusC": true
      },
      {
       "l": "c",
       "q": "$\\displaystyle\\int\\sec^24x\\,dx$",
       "t": "expr",
       "a": "tan(4x)/4",
       "show": "\\tfrac14\\tan4x+c",
       "dom": [
        0,
        0.3
       ],
       "plusC": true
      },
      {
       "l": "d",
       "q": "$\\displaystyle\\int(\\sin x+\\cos x)\\,dx$",
       "t": "expr",
       "a": "sin(x)-cos(x)",
       "show": "\\sin x-\\cos x+c",
       "plusC": true
      },
      {
       "l": "e",
       "q": "$\\displaystyle\\int6\\cos\\left(2x+\\tfrac{\\pi}{4}\\right)dx$",
       "t": "expr",
       "a": "3sin(2x+pi/4)",
       "show": "3\\sin\\left(2x+\\tfrac{\\pi}{4}\\right)+c",
       "plusC": true
      }
     ]
    }
   ]
  },
  {
   "id": "reverse",
   "tab": "Reverse differentiation",
   "num": "4",
   "title": "Integration as the reverse of differentiation",
   "note": "<div class=\"kp\">If $\\dfrac{d}{dx}F(x)=f(x)$, then $\\displaystyle\\int f(x)\\,dx=F(x)+c$. Questions often say \"differentiate …, hence find …\": use the derivative you found, adjusting by a constant factor if you need to.</div>",
   "examples": [
    {
     "q": "Differentiate $xe^x$. Hence find $\\displaystyle\\int xe^x\\,dx$.",
     "rows": [
      [
       "\\frac{d}{dx}(xe^x)=e^x+xe^x",
       "product rule"
      ],
      [
       "xe^x=\\frac{d}{dx}(xe^x)-e^x",
       "rearrange"
      ],
      [
       "\\int xe^x\\,dx=xe^x-e^x+c",
       ""
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 4,
     "stem": "",
     "calc": false,
     "hint": "From (a), $\\dfrac{d}{dx}(x^2+1)^5=10x(x^2+1)^4$. The integrand is $\\tfrac{1}{10}$ of that.",
     "parts": [
      {
       "l": "a",
       "q": "Differentiate $(x^2+1)^5$.",
       "t": "expr",
       "a": "10x(x^2+1)^4",
       "show": "10x(x^2+1)^4"
      },
      {
       "l": "b",
       "q": "Hence find $\\displaystyle\\int x(x^2+1)^4\\,dx$. Type your answer in terms of $x$ and finish with + c.",
       "t": "expr",
       "a": "(x^2+1)^5/10",
       "show": "\\tfrac{1}{10}(x^2+1)^5+c",
       "plusC": true
      }
     ]
    },
    {
     "n": 5,
     "stem": "",
     "calc": false,
     "hint": "$\\dfrac{d}{dx}(x\\ln x)=\\ln x+1$, so $\\ln x=\\dfrac{d}{dx}(x\\ln x)-1$.",
     "parts": [
      {
       "l": "a",
       "q": "Differentiate $x\\ln x$.",
       "t": "expr",
       "a": "ln(x)+1",
       "show": "\\ln x+1",
       "dom": [
        0.5,
        3
       ]
      },
      {
       "l": "b",
       "q": "Hence find $\\displaystyle\\int\\ln x\\,dx$. Type your answer in terms of $x$ and finish with + c.",
       "t": "expr",
       "a": "xln(x)-x",
       "show": "x\\ln x-x+c",
       "dom": [
        0.5,
        3
       ],
       "plusC": true
      }
     ]
    },
    {
     "n": 6,
     "stem": "",
     "calc": false,
     "hint": "$\\dfrac{d}{dx}(x\\sin x)=\\sin x+x\\cos x$, so $x\\cos x=\\dfrac{d}{dx}(x\\sin x)-\\sin x$.",
     "parts": [
      {
       "l": "a",
       "q": "Differentiate $x\\sin x$.",
       "t": "expr",
       "a": "sin(x)+xcos(x)",
       "show": "\\sin x+x\\cos x"
      },
      {
       "l": "b",
       "q": "Hence find $\\displaystyle\\int x\\cos x\\,dx$. Type your answer in terms of $x$ and finish with + c.",
       "t": "expr",
       "a": "xsin(x)+cos(x)",
       "show": "x\\sin x+\\cos x+c",
       "plusC": true
      }
     ]
    }
   ]
  },
  {
   "id": "curve",
   "tab": "Finding a curve",
   "num": "5",
   "title": "Finding the equation of a curve",
   "note": "<div class=\"kp\">If you know $\\dfrac{dy}{dx}$ and one point on the curve: <b>1</b> integrate to get $y$ with $+\\,c$. <b>2</b> Substitute the point to find $c$.</div>",
   "examples": [
    {
     "q": "A curve has $\\dfrac{dy}{dx}=6x^2-2$ and passes through $(1,\\,5)$. Find its equation.",
     "rows": [
      [
       "y=2x^3-2x+c",
       "integrate"
      ],
      [
       "5=2-2+c \\;\\Rightarrow\\; c=5",
       "substitute $(1,\\,5)$"
      ],
      [
       "y=2x^3-2x+5",
       ""
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 7,
     "stem": "Find the equation of each curve. Type it as y = …",
     "calc": false,
     "hint": "Integrate, then use the point to find $c$.",
     "parts": [
      {
       "l": "a",
       "q": "$\\dfrac{dy}{dx}=4x-3$, through $(2,\\,7)$",
       "t": "expr",
       "a": "2x^2-3x+5",
       "show": "y=2x^2-3x+5"
      },
      {
       "l": "b",
       "q": "$\\dfrac{dy}{dx}=3\\sqrt x$, through $(4,\\,10)$",
       "t": "expr",
       "a": "2x^(3/2)-6",
       "show": "y=2x^{\\frac32}-6",
       "hint": "$y=2x^{\\frac32}+c$ and $4^{\\frac32}=8$.",
       "dom": [
        0.5,
        4
       ]
      },
      {
       "l": "c",
       "q": "$\\dfrac{dy}{dx}=e^{2x}$, through $(0,\\,3)$",
       "t": "expr",
       "a": "e^(2x)/2+5/2",
       "show": "y=\\tfrac12e^{2x}+\\tfrac52",
       "hint": "At $x=0$, $e^0=1$: $3=\\tfrac12+c$.",
       "dom": [
        -1,
        1
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "definite",
   "tab": "Definite integrals",
   "num": "6",
   "title": "Definite integrals",
   "note": "<div class=\"dm\">$\\displaystyle \\int_a^b f(x)\\,dx=\\Big[F(x)\\Big]_a^b=F(b)-F(a)$</div><div class=\"kp\">There is no $+\\,c$: it cancels. Use radians for trig functions.</div>",
   "examples": [
    {
     "q": "Evaluate $\\displaystyle\\int_1^3(3x^2-2)\\,dx$.",
     "rows": [
      [
       "\\Big[x^3-2x\\Big]_1^3=(27-6)-(1-2)",
       "top limit minus bottom limit"
      ],
      [
       "=21+1=22",
       ""
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 8,
     "stem": "Find the exact value of each integral.",
     "calc": false,
     "hint": "Integrate, then work out $F(\\text{top})-F(\\text{bottom})$. Watch the signs.",
     "parts": [
      {
       "l": "a",
       "q": "$\\displaystyle\\int_0^2(x^3+1)\\,dx$",
       "t": "num",
       "a": "6",
       "show": "6",
       "exact": true
      },
      {
       "l": "b",
       "q": "$\\displaystyle\\int_1^4\\frac{1}{\\sqrt x}\\,dx$",
       "t": "num",
       "a": "2",
       "show": "2",
       "exact": true
      },
      {
       "l": "c",
       "q": "$\\displaystyle\\int_0^1e^{2x}\\,dx$",
       "t": "num",
       "a": "(e^2-1)/2",
       "show": "\\tfrac12(e^2-1)",
       "exact": true
      },
      {
       "l": "d",
       "q": "$\\displaystyle\\int_1^3\\frac2x\\,dx$",
       "t": "num",
       "a": "2ln(3)",
       "show": "2\\ln3",
       "hint": "$\\Big[2\\ln x\\Big]_1^3=2\\ln3-2\\ln1$, and $\\ln1=0$.",
       "exact": true
      },
      {
       "l": "e",
       "q": "$\\displaystyle\\int_0^{\\frac{\\pi}{2}}\\cos x\\,dx$",
       "t": "num",
       "a": "1",
       "show": "1",
       "exact": true
      },
      {
       "l": "f",
       "q": "$\\displaystyle\\int_0^{\\frac{\\pi}{6}}\\sin2x\\,dx$",
       "t": "num",
       "a": "1/4",
       "show": "\\tfrac14",
       "hint": "$\\Big[-\\tfrac12\\cos2x\\Big]_0^{\\frac{\\pi}{6}}=-\\tfrac12\\cos\\tfrac{\\pi}{3}+\\tfrac12\\cos0$.",
       "exact": true
      }
     ]
    },
    {
     "n": 9,
     "stem": "$\\displaystyle\\int_1^k(2x+1)\\,dx=10$, where $k>1$.",
     "calc": false,
     "hint": "$\\Big[x^2+x\\Big]_1^k=k^2+k-2$. Set this equal to 10 and solve.",
     "parts": [
      {
       "l": "",
       "q": "Find the value of $k$.",
       "t": "num",
       "a": "3",
       "show": "k=3"
      }
     ]
    }
   ]
  },
  {
   "id": "area",
   "tab": "Areas",
   "num": "7",
   "title": "Areas",
   "note": "<div class=\"kp\">The area between a curve and the $x$-axis from $x=a$ to $x=b$ is $\\displaystyle\\int_a^by\\,dx$. If the curve is <b>below</b> the axis, the integral is negative: take the positive value.</div><div class=\"kp\">The area between two graphs is $\\displaystyle\\int_a^b(\\text{upper}-\\text{lower})\\,dx$, where $a$ and $b$ are the $x$-coordinates where they meet.</div>",
   "examples": [
    {
     "q": "Find the area enclosed by $y=4x-x^2$ and the $x$-axis.",
     "rows": [
      [
       "4x-x^2=0 \\;\\Rightarrow\\; x=0,\\ 4",
       "where it meets the axis"
      ],
      [
       "\\int_0^4(4x-x^2)\\,dx=\\Big[2x^2-\\tfrac13x^3\\Big]_0^4=32-\\tfrac{64}{3}=\\tfrac{32}{3}",
       ""
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 10,
     "stem": "Find the exact area of each region.",
     "calc": false,
     "hint": "Find where the curve meets the $x$-axis if you need the limits. If the region is below the axis, the integral will be negative.",
     "parts": [
      {
       "l": "a",
       "q": "Under $y=x^2+1$, above the $x$-axis, from $x=0$ to $x=3$",
       "t": "num",
       "a": "12",
       "show": "12",
       "exact": true
      },
      {
       "l": "b",
       "q": "Enclosed by $y=6x-x^2$ and the $x$-axis",
       "t": "num",
       "a": "36",
       "show": "36",
       "exact": true
      },
      {
       "l": "c",
       "q": "Enclosed by $y=x^2-4$ and the $x$-axis",
       "t": "num",
       "a": "32/3",
       "show": "\\tfrac{32}{3}",
       "hint": "The curve is below the axis between $-2$ and 2, so the integral is $-\\tfrac{32}{3}$.",
       "exact": true
      }
     ]
    },
    {
     "n": 11,
     "stem": "Find the exact area of the region enclosed by the curve $y=x^2$ and the line $y=2x$.",
     "calc": false,
     "hint": "They meet where $x^2=2x$: $x=0$ and $x=2$. The line is above the curve between them.",
     "parts": [
      {
       "l": "",
       "q": "",
       "t": "num",
       "a": "4/3",
       "show": "\\tfrac43",
       "exact": true
      }
     ]
    },
    {
     "n": 12,
     "stem": "Find the area of the region enclosed by the curve $y=x^2-2x+3$ and the line $y=x+3$.",
     "calc": false,
     "hint": "They meet where $x^2-2x+3=x+3$: $x=0$ and $x=3$. Integrate (line − curve).",
     "parts": [
      {
       "l": "",
       "q": "",
       "t": "num",
       "a": "9/2",
       "show": "\\tfrac92",
       "exact": true
      }
     ]
    }
   ]
  },
  {
   "id": "exam",
   "tab": "Exam style",
   "num": "8",
   "title": "Exam style",
   "note": "<div class=\"kp\">These questions are at the level of the exam-style questions in the Topic 14c revision booklet.</div>",
   "examples": [],
   "qs": [
    {
     "n": 13,
     "stem": "A curve $y=f(x)$ has $f^\\prime(x)=3x^2-8x+1$ and passes through the point $(2,\\,-3)$.",
     "calc": false,
     "hint": "Integrate, then substitute $(2,\\,-3)$ to find $c$.",
     "parts": [
      {
       "l": "a",
       "q": "Find $f(x)$. Type it as f(x) = …",
       "t": "expr",
       "a": "x^3-4x^2+x+3",
       "show": "f(x)=x^3-4x^2+x+3",
       "marks": 4
      },
      {
       "l": "b",
       "q": "Find the exact value of $\\displaystyle\\int_0^2f(x)\\,dx$.",
       "t": "num",
       "a": "4/3",
       "show": "\\tfrac43",
       "exact": true,
       "marks": 3
      }
     ]
    },
    {
     "n": 14,
     "stem": "",
     "calc": false,
     "hint": "Product rule for (a). For (b), the integrand $xe^{2x}$ is $\\tfrac14$ of your answer to (a).",
     "parts": [
      {
       "l": "a",
       "q": "Show that $\\dfrac{d}{dx}\\left[e^{2x}(2x-1)\\right]=4xe^{2x}$.",
       "t": "self",
       "show": "$\\dfrac{d}{dx}\\left[e^{2x}(2x-1)\\right]=2e^{2x}(2x-1)+2e^{2x}=4xe^{2x}-2e^{2x}+2e^{2x}=4xe^{2x}$.",
       "marks": 3
      },
      {
       "l": "b",
       "q": "Hence find the exact value of $\\displaystyle\\int_0^1xe^{2x}\\,dx$.",
       "t": "num",
       "a": "(e^2+1)/4",
       "show": "\\tfrac14(e^2+1)",
       "hint": "$\\tfrac14\\Big[e^{2x}(2x-1)\\Big]_0^1=\\tfrac14\\left(e^2-(-1)\\right)$.",
       "exact": true,
       "marks": 3
      }
     ]
    },
    {
     "n": 15,
     "stem": "The curve $y=8-x^2$ and the line $y=x+2$ meet at the points $A$ and $B$.",
     "calc": false,
     "hint": "Solve $8-x^2=x+2$: $x^2+x-6=0$.",
     "parts": [
      {
       "l": "a",
       "q": "Find the coordinates of $A$ and $B$. Type each point as (x, y), separated by commas.",
       "t": "points",
       "a": [
        "(2,4)",
        "(-3,-1)"
       ],
       "show": "(2,\\,4),\\ (-3,\\,-1)",
       "marks": 3
      },
      {
       "l": "b",
       "q": "Find the exact area of the region enclosed by the curve and the line.",
       "t": "num",
       "a": "125/6",
       "show": "\\tfrac{125}{6}",
       "hint": "$\\displaystyle\\int_{-3}^{2}(6-x-x^2)\\,dx$.",
       "exact": true,
       "marks": 4
      }
     ]
    },
    {
     "n": 16,
     "stem": "Find the exact value of $\\displaystyle\\int_0^{\\frac{\\pi}{4}}\\left(\\sec^2x+2\\sin2x\\right)dx$.",
     "calc": false,
     "hint": "$\\Big[\\tan x-\\cos2x\\Big]_0^{\\frac{\\pi}{4}}$.",
     "parts": [
      {
       "l": "",
       "q": "",
       "t": "num",
       "a": "2",
       "show": "2",
       "exact": true,
       "marks": 4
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
  "pi",
  "c",
  "frac",
  "br"
 ]
};
const GRAPHS = {

};
