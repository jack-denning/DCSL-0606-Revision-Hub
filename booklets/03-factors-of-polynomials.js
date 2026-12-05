/* 0606 Factors of polynomials learning booklet: generated from the booklet spec */
const WORKSHEET = {
 "id": "03",
 "pdf": "pdfs/0606-03-factors-of-polynomials.pdf",
 "course": "Additional Mathematics 0606",
 "topic": "Factors of polynomials: learning booklet",
 "num": "3",
 "sections": [
  {
   "id": "evaluate",
   "tab": "Substituting",
   "num": "1",
   "title": "Polynomials and substitution",
   "note": "<div class=\"kp\">A polynomial is a sum of terms in whole-number powers of $x$, such as $p(x)=x^3-2x^2+3x-4$. Its <b>degree</b> is the highest power: here 3, a cubic. $p(2)$ means substitute $x=2$.</div>",
   "examples": [
    {
     "q": "$p(x)=2x^3+x^2-5$. Find $p(-2)$.",
     "rows": [
      [
       "p(-2)=2(-2)^3+(-2)^2-5=-16+4-5=-17",
       "$(-2)^3=-8$, $(-2)^2=4$"
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 1,
     "stem": "$p(x)=x^3-2x^2+3x-4$. Find",
     "calc": false,
     "hint": "Replace every $x$ with the number, using brackets for negatives. Odd powers of a negative are negative.",
     "parts": [
      {
       "l": "a",
       "q": "$p(2)$",
       "t": "num",
       "a": "2",
       "show": "2"
      },
      {
       "l": "b",
       "q": "$p(-1)$",
       "t": "num",
       "a": "-10",
       "show": "-10",
       "hint": "$(-1)^3-2(-1)^2+3(-1)-4$."
      },
      {
       "l": "c",
       "q": "$p(0)$",
       "t": "num",
       "a": "-4",
       "show": "-4"
      },
      {
       "l": "d",
       "q": "$p(3)$",
       "t": "num",
       "a": "14",
       "show": "14"
      }
     ]
    }
   ]
  },
  {
   "id": "factor",
   "tab": "Factor theorem",
   "num": "2",
   "title": "The factor theorem",
   "note": "<div class=\"kp\">If $p(a)=0$, then $(x-a)$ is a factor of $p(x)$. Watch the sign: for $(x+3)$, check $p(-3)$.</div><div class=\"kp\">More generally, $(ax-b)$ is a factor if $p\\!\\left(\\tfrac ba\\right)=0$.</div>",
   "examples": [
    {
     "q": "(a) Show that $(x-2)$ is a factor of $x^3-3x^2-4x+12$. (b) $(x+1)$ is a factor of $x^3+kx^2+2x+5$. Find $k$.",
     "rows": [
      [
       "\\text{(a)}\\quad p(2)=8-12-8+12=0 \\;\\Rightarrow\\; (x-2) \\text{ is a factor}",
       ""
      ],
      [
       "\\text{(b)}\\quad p(-1)=-1+k-2+5=0 \\;\\Rightarrow\\; k=-2",
       "for $(x+1)$, substitute $x=-1$"
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 2,
     "stem": "$p(x)=x^3-7x+6$. Is each of these a factor of $p(x)$?",
     "calc": false,
     "hint": "For $(x-a)$, work out $p(a)$. A factor gives 0. Remember $(x+2)$ means substitute $x=-2$.",
     "parts": [
      {
       "l": "a",
       "q": "$(x-1)$",
       "t": "choice",
       "a": 0,
       "opts": [
        "yes, a factor",
        "not a factor"
       ]
      },
      {
       "l": "b",
       "q": "$(x-2)$",
       "t": "choice",
       "a": 0,
       "opts": [
        "yes, a factor",
        "not a factor"
       ]
      },
      {
       "l": "c",
       "q": "$(x+2)$",
       "t": "choice",
       "a": 1,
       "hint": "$p(-2)=-8+14+6$.",
       "opts": [
        "yes, a factor",
        "not a factor"
       ]
      },
      {
       "l": "d",
       "q": "$(x+3)$",
       "t": "choice",
       "a": 0,
       "hint": "$p(-3)=-27+21+6$.",
       "opts": [
        "yes, a factor",
        "not a factor"
       ]
      }
     ]
    },
    {
     "n": 3,
     "stem": "Find the value of $k$ in each case.",
     "calc": false,
     "hint": "Substitute the value that makes the bracket zero, set the result equal to 0, and solve for $k$.",
     "parts": [
      {
       "l": "a",
       "q": "$(x-1)$ is a factor of $x^3+kx^2-5x+2$",
       "t": "list",
       "a": [
        "2"
       ],
       "show": "k=2",
       "letter": "k"
      },
      {
       "l": "b",
       "q": "$(x+2)$ is a factor of $x^3+2x^2+kx-8$",
       "t": "list",
       "a": [
        "-4"
       ],
       "show": "k=-4",
       "hint": "$p(-2)=-8+8-2k-8=0$.",
       "letter": "k"
      },
      {
       "l": "c",
       "q": "$(2x-1)$ is a factor of $2x^3-x^2+kx-3$",
       "t": "list",
       "a": [
        "6"
       ],
       "show": "k=6",
       "hint": "Substitute $x=\\tfrac12$: $2\\left(\\tfrac18\\right)-\\tfrac14+\\tfrac k2-3=0$.",
       "letter": "k"
      }
     ]
    }
   ]
  },
  {
   "id": "remainder",
   "tab": "Remainder theorem",
   "num": "3",
   "title": "The remainder theorem",
   "note": "<div class=\"kp\">When $p(x)$ is divided by $(x-a)$, the remainder is $p(a)$. When divided by $(ax-b)$, the remainder is $p\\!\\left(\\tfrac ba\\right)$.</div>",
   "examples": [
    {
     "q": "Find the remainder when $x^3+4x^2-x+5$ is divided by $(x+3)$.",
     "rows": [
      [
       "p(-3)=-27+36+3+5=17",
       "$(x+3)$: substitute $x=-3$"
      ],
      [
       "\\text{Remainder } 17",
       ""
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 4,
     "stem": "$p(x)=2x^3-x^2+4x-1$. Find the remainder when $p(x)$ is divided by",
     "calc": false,
     "hint": "The remainder is $p(a)$, where $a$ makes the divisor zero.",
     "parts": [
      {
       "l": "a",
       "q": "$(x-1)$",
       "t": "num",
       "a": "4",
       "show": "4"
      },
      {
       "l": "b",
       "q": "$(x+1)$",
       "t": "num",
       "a": "-8",
       "show": "-8"
      },
      {
       "l": "c",
       "q": "$(x-2)$",
       "t": "num",
       "a": "19",
       "show": "19"
      },
      {
       "l": "d",
       "q": "$(2x-1)$",
       "t": "num",
       "a": "1",
       "show": "1",
       "hint": "Substitute $x=\\tfrac12$."
      }
     ]
    },
    {
     "n": 5,
     "stem": null,
     "calc": false,
     "hint": "Substitute $x=2$, set the result equal to 9 (not 0), and solve for $a$.",
     "parts": [
      {
       "l": "",
       "q": "$x^3+ax^2+3x-1$ leaves a remainder of 9 when divided by $(x-2)$. Find $a$.",
       "t": "list",
       "a": [
        "-1"
       ],
       "show": "a=-1",
       "letter": "a"
      }
     ]
    }
   ]
  },
  {
   "id": "factorise",
   "tab": "Factorising cubics",
   "num": "4",
   "title": "Factorising a cubic",
   "note": "<div class=\"kp\"><b>1</b> Find a factor $(x-a)$ by trying small values: $\\pm1$, $\\pm2$, $\\pm3$, … (factors of the constant term). <b>2</b> Find the quadratic factor by comparing coefficients (or long division). <b>3</b> Factorise the quadratic.</div>",
   "examples": [
    {
     "q": "Factorise $x^3-3x^2-4x+12$ fully.",
     "rows": [
      [
       "p(2)=0 \\;\\Rightarrow\\; (x-2) \\text{ is a factor}",
       "from Worked example 2"
      ],
      [
       "x^3-3x^2-4x+12=(x-2)(x^2+bx-6)",
       "$x^2$ and $-6$ come from $x^3$ and $+12$"
      ],
      [
       "x^2 \\text{ terms: } -3=b-2 \\;\\Rightarrow\\; b=-1",
       "compare coefficients"
      ],
      [
       "=(x-2)(x^2-x-6)=(x-2)(x-3)(x+2)",
       "factorise the quadratic"
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 6,
     "stem": "Find the quadratic factor in each case.",
     "calc": false,
     "hint": "The $x^2$ coefficient and the constant come from the first and last terms of the cubic. Find the middle coefficient by comparing the $x^2$ terms.",
     "parts": [
      {
       "l": "a",
       "q": "$x^3+x^2-10x+8=(x-1)(\\ \\ldots\\ )$",
       "t": "fill",
       "show": "(x-1)(x^2+2x-8)",
       "hint": "$(x-1)(x^2+bx-8)$: the $x^2$ terms give $1=b-1$.",
       "pieces": [
        {
         "tex": "(x-1)("
        },
        {
         "s": 0
        },
        {
         "tex": "x^2+"
        },
        {
         "s": 1
        },
        {
         "tex": "x+"
        },
        {
         "s": 2
        },
        {
         "tex": ")"
        }
       ],
       "slots": [
        {
         "a": "1"
        },
        {
         "a": "2"
        },
        {
         "a": "-8"
        }
       ]
      },
      {
       "l": "b",
       "q": "$2x^3-3x^2-11x+6=(x-3)(\\ \\ldots\\ )$",
       "t": "fill",
       "show": "(x-3)(2x^2+3x-2)",
       "hint": "$(x-3)(2x^2+bx-2)$: the $x^2$ terms give $-3=b-6$.",
       "pieces": [
        {
         "tex": "(x-3)("
        },
        {
         "s": 0
        },
        {
         "tex": "x^2+"
        },
        {
         "s": 1
        },
        {
         "tex": "x+"
        },
        {
         "s": 2
        },
        {
         "tex": ")"
        }
       ],
       "slots": [
        {
         "a": "2"
        },
        {
         "a": "3"
        },
        {
         "a": "-2"
        }
       ]
      }
     ]
    },
    {
     "n": 7,
     "stem": "Factorise each cubic fully.",
     "calc": false,
     "hint": "Try $x=1,-1,2,-2,\\ldots$ until $p(a)=0$. Then find the quadratic factor and factorise it. Type the answer as three brackets, e.g. (x-1)(x+2)(x-3).",
     "parts": [
      {
       "l": "a",
       "q": "$x^3-6x^2+11x-6$",
       "t": "expr",
       "a": "(x-1)(x-2)(x-3)",
       "show": "(x-1)(x-2)(x-3)",
       "form": {
        "re": "\\(.*\\(.*\\(",
        "msg": "Right expression. Now write it fully factorised, as a product of three brackets."
       }
      },
      {
       "l": "b",
       "q": "$x^3+2x^2-5x-6$",
       "t": "expr",
       "a": "(x+1)(x-2)(x+3)",
       "show": "(x+1)(x-2)(x+3)",
       "hint": "$p(-1)=0$, so $(x+1)$ is a factor.",
       "form": {
        "re": "\\(.*\\(.*\\(",
        "msg": "Right expression. Now write it fully factorised, as a product of three brackets."
       }
      },
      {
       "l": "c",
       "q": "$x^3-7x+6$",
       "t": "expr",
       "a": "(x-1)(x-2)(x+3)",
       "show": "(x-1)(x-2)(x+3)",
       "hint": "There is no $x^2$ term, so its coefficient is 0. $p(1)=0$.",
       "form": {
        "re": "\\(.*\\(.*\\(",
        "msg": "Right expression. Now write it fully factorised, as a product of three brackets."
       }
      },
      {
       "l": "d",
       "q": "$2x^3+3x^2-8x+3$",
       "t": "expr",
       "a": "(x-1)(2x-1)(x+3)",
       "show": "(x-1)(2x-1)(x+3)",
       "hint": "$p(1)=0$. The quadratic factor is $2x^2+5x-3$.",
       "form": {
        "re": "\\(.*\\(.*\\(",
        "msg": "Right expression. Now write it fully factorised, as a product of three brackets."
       }
      }
     ]
    }
   ]
  },
  {
   "id": "solve",
   "tab": "Solving cubics",
   "num": "5",
   "title": "Solving cubic equations",
   "note": "<div class=\"kp\">Factorise the cubic fully, then set each factor equal to 0. If the quadratic factor does not factorise, use the quadratic formula, or the discriminant to show it has no real roots.</div>",
   "examples": [
    {
     "q": "Solve $x^3-2x^2-5x+6=0$.",
     "rows": [
      [
       "p(1)=1-2-5+6=0 \\;\\Rightarrow\\; (x-1) \\text{ is a factor}",
       ""
      ],
      [
       "(x-1)(x^2-x-6)=(x-1)(x-3)(x+2)=0",
       ""
      ],
      [
       "x=1,\\ 3,\\ -2",
       "each factor equal to 0"
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 8,
     "stem": "Solve each equation, giving exact answers.",
     "calc": false,
     "hint": "Find one root by trying small values, find the quadratic factor, then solve the quadratic.",
     "parts": [
      {
       "l": "a",
       "q": "$x^3-4x^2+x+6=0$",
       "t": "list",
       "a": [
        "-1",
        "2",
        "3"
       ],
       "show": "x=-1,\\ 2,\\ 3"
      },
      {
       "l": "b",
       "q": "$x^3-x^2-8x+12=0$",
       "t": "list",
       "a": [
        "2",
        "-3"
       ],
       "show": "x=2,\\ -3",
       "hint": "$p(2)=0$, and the quadratic factor is $x^2+x-6$. One root repeats: list it once."
      },
      {
       "l": "c",
       "q": "$2x^3-5x^2-4x+3=0$",
       "t": "list",
       "a": [
        "-1",
        "1/2",
        "3"
       ],
       "show": "x=-1,\\ \\tfrac12,\\ 3",
       "hint": "$p(-1)=0$. The quadratic factor is $2x^2-7x+3$."
      },
      {
       "l": "d",
       "q": "$x^3-3x^2-3x+1=0$",
       "t": "list",
       "a": [
        "-1",
        "2+sqrt(3)",
        "2-sqrt(3)"
       ],
       "show": "x=-1,\\ 2\\pm\\sqrt3",
       "hint": "$p(-1)=0$. The quadratic factor $x^2-4x+1$ needs the quadratic formula. You can type 2±√3.",
       "exact": true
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
   "note": "<div class=\"kp\">These questions are at the level of the exam-style questions in the Topic 3 revision booklet.</div>",
   "examples": [],
   "qs": [
    {
     "n": 9,
     "stem": "$p(x)=2x^3+ax^2+bx-6$. $(x-2)$ is a factor of $p(x)$, and $p(x)$ leaves a remainder of $-12$ when divided by $(x+1)$.",
     "calc": false,
     "hint": "Use $p(2)=0$ and $p(-1)=-12$ to make two simultaneous equations in $a$ and $b$.",
     "parts": [
      {
       "l": "a",
       "q": "Find $a$.",
       "t": "list",
       "a": [
        "-3"
       ],
       "show": "a=-3,\\ b=1",
       "hint": "$p(2)=0$ gives $4a+2b=-10$. $p(-1)=-12$ gives $a-b=-4$.",
       "letter": "a",
       "marks": 5
      },
      {
       "l": "a",
       "q": "Find $b$.",
       "t": "list",
       "a": [
        "1"
       ],
       "show": "b=1",
       "letter": "b"
      },
      {
       "l": "b",
       "q": "Hence solve $p(x)=0$.",
       "t": "list",
       "a": [
        "2"
       ],
       "show": "x=2 \\text{ only}",
       "hint": "$p(x)=(x-2)(2x^2+x+3)$. Check the discriminant of the quadratic factor.",
       "marks": 3
      }
     ]
    },
    {
     "n": 10,
     "stem": "$p(x)=x^3+kx^2-x-2$, and $(x+1)$ is a factor of $p(x)$.",
     "calc": false,
     "hint": "Substitute $x=-1$ and set it equal to 0 to find $k$. Then factorise as usual.",
     "parts": [
      {
       "l": "a",
       "q": "Find $k$.",
       "t": "list",
       "a": [
        "2"
       ],
       "show": "k=2",
       "letter": "k",
       "marks": 2
      },
      {
       "l": "b",
       "q": "Factorise $p(x)$ fully.",
       "t": "expr",
       "a": "(x+1)(x+2)(x-1)",
       "show": "(x+1)(x+2)(x-1)",
       "form": {
        "re": "\\(.*\\(.*\\(",
        "msg": "Right expression. Now write it fully factorised, as a product of three brackets."
       },
       "marks": 3
      },
      {
       "l": "c",
       "q": "Find the remainder when $p(x)$ is divided by $(x-2)$.",
       "t": "num",
       "a": "12",
       "show": "12",
       "marks": 2
      }
     ]
    },
    {
     "n": 11,
     "stem": null,
     "calc": false,
     "hint": "Try $x=2$. Then find the quadratic factor $2x^2+5x-3$ and factorise it.",
     "parts": [
      {
       "l": "",
       "q": "Solve $2x^3+x^2-13x+6=0$.",
       "t": "list",
       "a": [
        "2",
        "1/2",
        "-3"
       ],
       "show": "x=2,\\ \\tfrac12,\\ -3",
       "marks": 5
      }
     ]
    }
   ]
  }
 ]
};
const GRAPHS = {

};
