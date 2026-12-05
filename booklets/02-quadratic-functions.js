/* 0606 Quadratic functions booklet: generated from the booklet spec */
const WORKSHEET = {
 "id": "02",
 "pdf": "pdfs/0606-02-quadratic-functions.pdf",
 "course": "Additional Mathematics 0606",
 "topic": "Quadratic functions",
 "num": "2",
 "sections": [
  {
   "id": "square",
   "tab": "Completing the square",
   "num": "1",
   "title": "Completing the square",
   "note": "<div class=\"kp\">Halve the coefficient of $x$, square the bracket, then subtract what the bracket adds:</div><div class=\"dm\">$\\displaystyle x^2+bx+c=\\left(x+\\tfrac b2\\right)^2-\\left(\\tfrac b2\\right)^2+c$</div><div class=\"kp\">For $ax^2+bx+c$, take out the factor $a$ from the $x$ terms first.</div>",
   "examples": [
    {
     "q": "Complete the square for (a) $x^2+6x+2$ (b) $2x^2-8x+5$ (c) $5+4x-x^2$.",
     "rows": [
      [
       "\\text{(a)}\\quad (x+3)^2-9+2=(x+3)^2-7",
       "half of 6 is 3, and $3^2=9$"
      ],
      [
       "\\text{(b)}\\quad 2(x^2-4x)+5=2\\big[(x-2)^2-4\\big]+5=2(x-2)^2-3",
       "take out the 2 first"
      ],
      [
       "\\text{(c)}\\quad -(x^2-4x)+5=-\\big[(x-2)^2-4\\big]+5=9-(x-2)^2",
       "take out $-1$ first"
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 1,
     "stem": "Write each expression in the form $(x+p)^2+q$. Use negative numbers or fractions in the boxes where needed.",
     "calc": false,
     "hint": "$p$ is half the coefficient of $x$. Then $q$ is the constant minus $p^2$.",
     "parts": [
      {
       "l": "a",
       "q": "$x^2+4x+1$",
       "t": "fill",
       "show": "(x+2)^2-3",
       "pieces": [
        {
         "tex": "(x+"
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
         "a": "2"
        },
        {
         "a": "-3"
        }
       ]
      },
      {
       "l": "b",
       "q": "$x^2-10x+30$",
       "t": "fill",
       "show": "(x-5)^2+5",
       "hint": "Half of $-10$ is $-5$, and $(-5)^2=25$.",
       "pieces": [
        {
         "tex": "(x+"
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
         "a": "-5"
        },
        {
         "a": "5"
        }
       ]
      },
      {
       "l": "c",
       "q": "$x^2+3x+1$",
       "t": "fill",
       "show": "\\left(x+\\tfrac32\\right)^2-\\tfrac54",
       "hint": "Half of 3 is $\\tfrac32$, and $\\left(\\tfrac32\\right)^2=\\tfrac94$. Type fractions like 3/2.",
       "pieces": [
        {
         "tex": "(x+"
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
         "a": "3/2"
        },
        {
         "a": "-5/4"
        }
       ]
      },
      {
       "l": "d",
       "q": "$x^2-x-2$",
       "t": "fill",
       "show": "\\left(x-\\tfrac12\\right)^2-\\tfrac94",
       "hint": "Half of $-1$ is $-\\tfrac12$, and $\\left(-\\tfrac12\\right)^2=\\tfrac14$.",
       "pieces": [
        {
         "tex": "(x+"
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
         "a": "-1/2"
        },
        {
         "a": "-9/4"
        }
       ]
      }
     ]
    },
    {
     "n": 2,
     "stem": "Write each expression in the form $a(x+p)^2+q$.",
     "calc": false,
     "hint": "Take out the factor $a$ from the $x^2$ and $x$ terms, complete the square inside the bracket, then multiply back out.",
     "parts": [
      {
       "l": "a",
       "q": "$2x^2+12x+7$",
       "t": "fill",
       "show": "2(x+3)^2-11",
       "hint": "$2(x^2+6x)+7=2\\big[(x+3)^2-9\\big]+7$.",
       "pieces": [
        {
         "s": 0
        },
        {
         "tex": "(x+"
        },
        {
         "s": 1
        },
        {
         "tex": ")^2+"
        },
        {
         "s": 2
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
         "a": "-11"
        }
       ]
      },
      {
       "l": "b",
       "q": "$3x^2-6x+1$",
       "t": "fill",
       "show": "3(x-1)^2-2",
       "pieces": [
        {
         "s": 0
        },
        {
         "tex": "(x+"
        },
        {
         "s": 1
        },
        {
         "tex": ")^2+"
        },
        {
         "s": 2
        }
       ],
       "slots": [
        {
         "a": "3"
        },
        {
         "a": "-1"
        },
        {
         "a": "-2"
        }
       ]
      },
      {
       "l": "c",
       "q": "$4x^2+4x-3$",
       "t": "fill",
       "show": "4\\left(x+\\tfrac12\\right)^2-4",
       "hint": "$4(x^2+x)-3=4\\big[(x+\\tfrac12)^2-\\tfrac14\\big]-3$.",
       "pieces": [
        {
         "s": 0
        },
        {
         "tex": "(x+"
        },
        {
         "s": 1
        },
        {
         "tex": ")^2+"
        },
        {
         "s": 2
        }
       ],
       "slots": [
        {
         "a": "4"
        },
        {
         "a": "1/2"
        },
        {
         "a": "-4"
        }
       ]
      }
     ]
    },
    {
     "n": 3,
     "stem": "Write each expression in the form $a(x+p)^2+q$, where $a$ is negative.",
     "calc": false,
     "hint": "Take out $-1$ first: $7+2x-x^2=-(x^2-2x)+7$. Complete the square inside the bracket.",
     "parts": [
      {
       "l": "a",
       "q": "$7+2x-x^2$",
       "t": "fill",
       "show": "8-(x-1)^2",
       "pieces": [
        {
         "s": 0
        },
        {
         "tex": "(x+"
        },
        {
         "s": 1
        },
        {
         "tex": ")^2+"
        },
        {
         "s": 2
        }
       ],
       "slots": [
        {
         "a": "-1"
        },
        {
         "a": "-1"
        },
        {
         "a": "8"
        }
       ]
      },
      {
       "l": "b",
       "q": "$3-6x-x^2$",
       "t": "fill",
       "show": "12-(x+3)^2",
       "hint": "$-(x^2+6x)+3=-\\big[(x+3)^2-9\\big]+3$.",
       "pieces": [
        {
         "s": 0
        },
        {
         "tex": "(x+"
        },
        {
         "s": 1
        },
        {
         "tex": ")^2+"
        },
        {
         "s": 2
        }
       ],
       "slots": [
        {
         "a": "-1"
        },
        {
         "a": "3"
        },
        {
         "a": "12"
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "vertex",
   "tab": "Max and min",
   "num": "2",
   "title": "Maximum and minimum points",
   "note": "<div class=\"kp\">For $y=a(x+p)^2+q$, the vertex (turning point) is $(-p,\\ q)$ and the line of symmetry is $x=-p$.</div><div class=\"kp\">If $a>0$ the curve is $\\cup$-shaped and the vertex is a <b>minimum</b>. If $a<0$ it is $\\cap$-shaped and the vertex is a <b>maximum</b>.</div>",
   "examples": [
    {
     "q": "Find the vertex of $y=x^2-8x+13$ and state the minimum value of $y$.",
     "rows": [
      [
       "y=(x-4)^2-16+13=(x-4)^2-3",
       "complete the square"
      ],
      [
       "\\text{Minimum point } (4,\\,-3), \\text{ minimum value } -3",
       "smallest when $x-4=0$"
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 4,
     "stem": "Find the coordinates of the vertex of each curve.",
     "calc": false,
     "hint": "Complete the square to get $a(x+p)^2+q$. The vertex is $(-p,\\ q)$: watch the sign of $p$.",
     "parts": [
      {
       "l": "a",
       "q": "$y=(x-3)^2+5$",
       "t": "point",
       "a": "(3,5)",
       "show": "(3,\\,5)",
       "wrong": []
      },
      {
       "l": "b",
       "q": "$y=2(x+1)^2-7$",
       "t": "point",
       "a": "(-1,-7)",
       "show": "(-1,\\,-7)"
      },
      {
       "l": "c",
       "q": "$y=10-(x-2)^2$",
       "t": "point",
       "a": "(2,10)",
       "show": "(2,\\,10)"
      },
      {
       "l": "d",
       "q": "$y=x^2+6x+4$",
       "t": "point",
       "a": "(-3,-5)",
       "show": "(-3,\\,-5)",
       "hint": "$x^2+6x+4=(x+3)^2-5$."
      },
      {
       "l": "e",
       "q": "$y=2x^2-4x+9$",
       "t": "point",
       "a": "(1,7)",
       "show": "(1,\\,7)",
       "hint": "$2(x^2-2x)+9=2\\big[(x-1)^2-1\\big]+9$."
      },
      {
       "l": "f",
       "q": "$y=1+8x-2x^2$",
       "t": "point",
       "a": "(2,9)",
       "show": "(2,\\,9)",
       "hint": "$-2(x^2-4x)+1=-2\\big[(x-2)^2-4\\big]+1$."
      },
      {
       "l": "f",
       "q": "Is the vertex of $y=1+8x-2x^2$ a maximum or a minimum?",
       "t": "choice",
       "a": 0,
       "show": "\\text{maximum}",
       "hint": "The coefficient of $x^2$ is negative, so the curve is $\\cap$-shaped.",
       "opts": [
        "maximum",
        "minimum"
       ]
      }
     ]
    },
    {
     "n": 5,
     "stem": "Find the range of each function, for $x\\in\\mathbb{R}$.",
     "calc": false,
     "hint": "Complete the square. The range starts at the value of $y$ at the vertex.",
     "parts": [
      {
       "l": "a",
       "q": "$f(x)=x^2-6x+14$",
       "t": "ineq",
       "a": "f(x)>=5",
       "show": "f(x)\\geqslant5",
       "hint": "$x^2-6x+14=(x-3)^2+5$, and $(x-3)^2\\geqslant0$."
      },
      {
       "l": "b",
       "q": "$f(x)=5-4x-x^2$",
       "t": "ineq",
       "a": "f(x)<=9",
       "show": "f(x)\\leqslant9",
       "hint": "$5-4x-x^2=9-(x+2)^2$: you subtract a square, so the largest value is 9."
      }
     ]
    }
   ]
  },
  {
   "id": "sketch",
   "tab": "Sketching",
   "num": "3",
   "title": "Sketching quadratic curves",
   "note": "<div class=\"kp\">To sketch $y=ax^2+bx+c$: find the $y$-intercept (put $x=0$), the roots (put $y=0$ and solve) and the vertex (complete the square, or halfway between the roots). Then decide the shape: $\\cup$ if $a>0$, $\\cap$ if $a<0$.</div>",
   "examples": [
    {
     "q": "Sketch $y=x^2-2x-8$.",
     "rows": [
      [
       "y=(x-4)(x+2) \\;\\Rightarrow\\; \\text{roots } x=4,\\ x=-2",
       "put $y=0$"
      ],
      [
       "x=0 \\;\\Rightarrow\\; y=-8",
       "$y$-intercept"
      ],
      [
       "\\text{vertex at } x=1:\\ y=1-2-8=-9 \\;\\Rightarrow\\; (1,\\,-9)",
       "halfway between the roots"
      ]
     ],
     "graph": "ex"
    }
   ],
   "qs": [
    {
     "n": 6,
     "stem": "For each curve, find the roots and the coordinates of the vertex. Then plot each one on the grid.",
     "calc": false,
     "hint": "Factorise to find the roots. The vertex is halfway between the roots: find its $x$-value, then substitute to find $y$.",
     "parts": [
      {
       "l": "a",
       "q": "$y=x^2-6x+5$: roots",
       "t": "list",
       "a": [
        "1",
        "5"
       ],
       "show": "x=1,\\ 5"
      },
      {
       "l": "a",
       "q": "$y=x^2-6x+5$: vertex",
       "t": "point",
       "a": "(3,-4)",
       "show": "(3,\\,-4)"
      },
      {
       "l": "a",
       "t": "graph",
       "g": "a",
       "q": ""
      },
      {
       "l": "b",
       "q": "$y=x^2+2x-15$: roots",
       "t": "list",
       "a": [
        "3",
        "-5"
       ],
       "show": "x=3,\\ -5"
      },
      {
       "l": "b",
       "q": "$y=x^2+2x-15$: vertex",
       "t": "point",
       "a": "(-1,-16)",
       "show": "(-1,\\,-16)"
      },
      {
       "l": "b",
       "t": "graph",
       "g": "b",
       "q": ""
      },
      {
       "l": "c",
       "q": "$y=12+x-x^2$: roots",
       "t": "list",
       "a": [
        "4",
        "-3"
       ],
       "show": "x=4,\\ -3",
       "hint": "$12+x-x^2=-(x^2-x-12)=-(x-4)(x+3)$."
      },
      {
       "l": "c",
       "q": "$y=12+x-x^2$: vertex",
       "t": "point",
       "a": "(1/2,49/4)",
       "show": "\\left(\\tfrac12,\\,\\tfrac{49}{4}\\right)",
       "hint": "Halfway between $-3$ and 4 is $x=\\tfrac12$. Then $y=12+\\tfrac12-\\tfrac14$."
      },
      {
       "l": "c",
       "t": "graph",
       "g": "c",
       "q": ""
      },
      {
       "l": "d",
       "q": "$y=2x^2-7x+3$: roots",
       "t": "list",
       "a": [
        "1/2",
        "3"
       ],
       "show": "x=\\tfrac12,\\ 3",
       "hint": "$2x^2-7x+3=(2x-1)(x-3)$."
      },
      {
       "l": "d",
       "q": "$y=2x^2-7x+3$: vertex",
       "t": "point",
       "a": "(7/4,-25/8)",
       "show": "\\left(\\tfrac74,\\,-\\tfrac{25}{8}\\right)",
       "hint": "Halfway between $\\tfrac12$ and 3 is $x=\\tfrac74$. Substitute it carefully."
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
   "id": "ineq",
   "tab": "Inequalities",
   "num": "4",
   "title": "Quadratic inequalities",
   "note": "<div class=\"kp\"><b>1</b> Rearrange so one side is 0. <b>2</b> Solve the equation to find the critical values. <b>3</b> Sketch the curve. <b>4</b> Read off where it is above ($>0$) or below ($<0$) the $x$-axis.</div><div class=\"kp\">For a $\\cup$-shaped curve, $<0$ gives one interval between the roots; $>0$ gives two separate parts, joined by \"or\".</div>",
   "examples": [
    {
     "q": "Solve (a) $x^2-x-6>0$ (b) $2x^2-5x-3\\leqslant0$.",
     "rows": [
      [
       "\\text{(a)}\\quad (x-3)(x+2)>0 \\;\\Rightarrow\\; x<-2 \\text{ or } x>3",
       "above the axis: the two outside parts"
      ],
      [
       "\\text{(b)}\\quad (2x+1)(x-3)\\leqslant0 \\;\\Rightarrow\\; -\\tfrac12\\leqslant x\\leqslant 3",
       "below the axis: between the roots"
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 7,
     "stem": "Solve each inequality. For two separate parts, type \"or\" between them, e.g. x &lt; -2 or x &gt; 3.",
     "calc": false,
     "hint": "Find the critical values by solving the equation, then sketch the curve and decide which part you need.",
     "parts": [
      {
       "l": "a",
       "q": "$x^2-7x+10<0$",
       "t": "ineqs",
       "a": [
        "2<x<5"
       ],
       "show": "2<x<5"
      },
      {
       "l": "b",
       "q": "$x^2+x-12\\geqslant0$",
       "t": "ineqs",
       "a": [
        "x<=-4",
        "x>=3"
       ],
       "show": "x\\leqslant-4 \\text{ or } x\\geqslant3"
      },
      {
       "l": "c",
       "q": "$x^2-9>0$",
       "t": "ineqs",
       "a": [
        "x<-3",
        "x>3"
       ],
       "show": "x<-3 \\text{ or } x>3",
       "hint": "Critical values $\\pm3$. Note $x>\\pm3$ is not a correct answer."
      },
      {
       "l": "d",
       "q": "$2x^2+x-6\\leqslant0$",
       "t": "ineqs",
       "a": [
        "-2<=x<=3/2"
       ],
       "show": "-2\\leqslant x\\leqslant\\tfrac32",
       "hint": "$2x^2+x-6=(2x-3)(x+2)$."
      },
      {
       "l": "e",
       "q": "$6+x-x^2>0$",
       "t": "ineqs",
       "a": [
        "-2<x<3"
       ],
       "show": "-2<x<3",
       "hint": "Multiply by $-1$ and flip the sign: $x^2-x-6<0$."
      },
      {
       "l": "f",
       "q": "$x(x-4)\\geqslant5$",
       "t": "ineqs",
       "a": [
        "x<=-1",
        "x>=5"
       ],
       "show": "x\\leqslant-1 \\text{ or } x\\geqslant5",
       "hint": "Expand and rearrange first: $x^2-4x-5\\geqslant0$."
      }
     ]
    }
   ]
  },
  {
   "id": "disc",
   "tab": "Discriminant",
   "num": "5",
   "title": "The discriminant",
   "note": "<div class=\"kp\">For $ax^2+bx+c=0$, the discriminant $b^2-4ac$ tells you how many roots there are:</div><div class=\"dm laws\">$\\displaystyle b^2-4ac>0:\\ \\text{two distinct real roots}$ $\\displaystyle b^2-4ac=0:\\ \\text{two equal roots}$ $\\displaystyle b^2-4ac<0:\\ \\text{no real roots}$</div>",
   "examples": [
    {
     "q": "(a) Show that $2x^2-5x+4=0$ has no real roots. (b) Find $k$ if $x^2+kx+9=0$ has two equal roots.",
     "rows": [
      [
       "\\text{(a)}\\quad b^2-4ac=25-32=-7<0 \\;\\Rightarrow\\; \\text{no real roots}",
       ""
      ],
      [
       "\\text{(b)}\\quad k^2-36=0 \\;\\Rightarrow\\; k=\\pm6",
       "equal roots: $b^2-4ac=0$"
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 8,
     "stem": "Use the discriminant to state the nature of the roots of each equation.",
     "calc": false,
     "hint": "Work out $b^2-4ac$ and look at its sign.",
     "parts": [
      {
       "l": "a",
       "q": "$x^2+5x+3=0$",
       "t": "choice",
       "a": 0,
       "opts": [
        "two distinct real roots",
        "two equal roots",
        "no real roots"
       ]
      },
      {
       "l": "b",
       "q": "$x^2-6x+9=0$",
       "t": "choice",
       "a": 1,
       "opts": [
        "two distinct real roots",
        "two equal roots",
        "no real roots"
       ]
      },
      {
       "l": "c",
       "q": "$3x^2+2x+1=0$",
       "t": "choice",
       "a": 2,
       "opts": [
        "two distinct real roots",
        "two equal roots",
        "no real roots"
       ]
      },
      {
       "l": "d",
       "q": "$4x^2-12x+9=0$",
       "t": "choice",
       "a": 1,
       "hint": "$b^2-4ac=144-4(4)(9)$.",
       "opts": [
        "two distinct real roots",
        "two equal roots",
        "no real roots"
       ]
      },
      {
       "l": "e",
       "q": "$2x^2-3x-7=0$",
       "t": "choice",
       "a": 0,
       "hint": "$c$ is negative, so $-4ac$ is positive.",
       "opts": [
        "two distinct real roots",
        "two equal roots",
        "no real roots"
       ]
      },
      {
       "l": "f",
       "q": "$5x^2+x+2=0$",
       "t": "choice",
       "a": 2,
       "opts": [
        "two distinct real roots",
        "two equal roots",
        "no real roots"
       ]
      }
     ]
    },
    {
     "n": 9,
     "stem": "Find the value or values of $k$ for which each equation has two equal roots.",
     "calc": false,
     "hint": "Equal roots means $b^2-4ac=0$. Identify $a$, $b$ and $c$ carefully: they may contain $k$.",
     "parts": [
      {
       "l": "a",
       "q": "$x^2+kx+16=0$",
       "t": "list",
       "a": [
        "8",
        "-8"
       ],
       "show": "k=\\pm8",
       "hint": "$k^2-64=0$. There are two values.",
       "letter": "k"
      },
      {
       "l": "b",
       "q": "$x^2-6x+k=0$",
       "t": "list",
       "a": [
        "9"
       ],
       "show": "k=9",
       "hint": "$36-4k=0$.",
       "letter": "k"
      },
      {
       "l": "c",
       "q": "$kx^2+4x+1=0$",
       "t": "list",
       "a": [
        "4"
       ],
       "show": "k=4",
       "hint": "$a=k$, so $b^2-4ac=16-4k$.",
       "letter": "k"
      },
      {
       "l": "d",
       "q": "$x^2+(k-1)x+4=0$",
       "t": "list",
       "a": [
        "5",
        "-3"
       ],
       "show": "k=5,\\ -3",
       "hint": "$(k-1)^2-16=0$, so $k-1=\\pm4$.",
       "letter": "k"
      }
     ]
    },
    {
     "n": 10,
     "stem": "Find the set of values of $k$ for which",
     "calc": false,
     "hint": "Write the discriminant condition ($>0$ for two distinct roots, $<0$ for none), then solve the inequality in $k$.",
     "parts": [
      {
       "l": "a",
       "q": "$x^2+4x+k=0$ has two distinct real roots",
       "t": "ineqs",
       "a": [
        "k<4"
       ],
       "show": "k<4",
       "hint": "$16-4k>0$."
      },
      {
       "l": "b",
       "q": "$x^2-2kx+9=0$ has no real roots",
       "t": "ineqs",
       "a": [
        "-3<k<3"
       ],
       "show": "-3<k<3",
       "hint": "$4k^2-36<0$, so $k^2<9$."
      },
      {
       "l": "c",
       "q": "$x^2+kx+k+3=0$ has no real roots",
       "t": "ineqs",
       "a": [
        "-2<k<6"
       ],
       "show": "-2<k<6",
       "hint": "$k^2-4(k+3)<0 \\Rightarrow k^2-4k-12<0 \\Rightarrow (k-6)(k+2)<0$."
      }
     ]
    }
   ]
  },
  {
   "id": "linecurve",
   "tab": "Line and curve",
   "num": "6",
   "title": "Where a line meets a curve",
   "note": "<div class=\"kp\">Substitute the line into the curve to get a quadratic equation. Its discriminant tells you how they meet:</div><div class=\"dm laws\">$\\displaystyle >0:\\ \\text{two points}$ $\\displaystyle =0:\\ \\text{the line is a tangent}$ $\\displaystyle <0:\\ \\text{they do not meet}$</div>",
   "examples": [
    {
     "q": "Find $k$ if the line $y=x+k$ is a tangent to the curve $y=x^2-3x+5$.",
     "rows": [
      [
       "x^2-3x+5=x+k \\;\\Rightarrow\\; x^2-4x+5-k=0",
       "set the two equal"
      ],
      [
       "16-4(5-k)=0 \\;\\Rightarrow\\; k=1",
       "tangent: $b^2-4ac=0$"
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 11,
     "stem": "Decide whether each line meets the curve at two points, touches it, or does not meet it.",
     "calc": false,
     "hint": "Set the two expressions equal, rearrange to $=0$, and work out the discriminant.",
     "parts": [
      {
       "l": "a",
       "q": "$y=2x-1$ and $y=x^2+4x+3$",
       "t": "choice",
       "a": 2,
       "hint": "$x^2+2x+4=0$.",
       "opts": [
        "two points",
        "touches (tangent)",
        "does not meet"
       ]
      },
      {
       "l": "b",
       "q": "$y=4x-4$ and $y=x^2$",
       "t": "choice",
       "a": 1,
       "opts": [
        "two points",
        "touches (tangent)",
        "does not meet"
       ]
      },
      {
       "l": "c",
       "q": "$y=x+1$ and $y=x^2-1$",
       "t": "choice",
       "a": 0,
       "opts": [
        "two points",
        "touches (tangent)",
        "does not meet"
       ]
      }
     ]
    },
    {
     "n": 12,
     "stem": "Find the value or values of $k$.",
     "calc": false,
     "hint": "Set the line equal to the curve, rearrange to $=0$, then use the right discriminant condition.",
     "parts": [
      {
       "l": "a",
       "q": "$y=x+k$ is a tangent to $y=x^2+5x+2$",
       "t": "list",
       "a": [
        "-2"
       ],
       "show": "k=-2",
       "hint": "$x^2+4x+2-k=0$, and a tangent means $b^2-4ac=0$.",
       "letter": "k"
      },
      {
       "l": "b",
       "q": "$y=kx-1$ is a tangent to $y=x^2+3$",
       "t": "list",
       "a": [
        "4",
        "-4"
       ],
       "show": "k=\\pm4",
       "hint": "$x^2-kx+4=0$, so $k^2-16=0$.",
       "letter": "k"
      },
      {
       "l": "c",
       "q": "$y=kx$ meets $y=x^2+9$ at two distinct points",
       "t": "ineqs",
       "a": [
        "k<-6",
        "k>6"
       ],
       "show": "k<-6 \\text{ or } k>6",
       "hint": "$x^2-kx+9=0$ needs $k^2-36>0$: two separate parts."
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
   "note": "<div class=\"kp\">These questions are at the level of the exam-style questions in the Topic 2 revision booklet.</div>",
   "examples": [],
   "qs": [
    {
     "n": 13,
     "stem": "$f(x)=2x^2-12x+23$ for $x\\in\\mathbb{R}$.",
     "calc": false,
     "hint": "Take out the 2: $2(x^2-6x)+23$. The vertex and range come straight from the completed square.",
     "parts": [
      {
       "l": "a",
       "q": "Write $f(x)$ in the form $a(x+b)^2+c$.",
       "t": "fill",
       "show": "2(x-3)^2+5",
       "pieces": [
        {
         "s": 0
        },
        {
         "tex": "(x+"
        },
        {
         "s": 1
        },
        {
         "tex": ")^2+"
        },
        {
         "s": 2
        }
       ],
       "slots": [
        {
         "a": "2"
        },
        {
         "a": "-3"
        },
        {
         "a": "5"
        }
       ],
       "marks": 3
      },
      {
       "l": "b",
       "q": "State the coordinates of the vertex of $y=f(x)$.",
       "t": "point",
       "a": "(3,5)",
       "show": "(3,\\,5)",
       "marks": 1
      },
      {
       "l": "c",
       "q": "State the range of $f$.",
       "t": "ineq",
       "a": "f(x)>=5",
       "show": "f(x)\\geqslant5",
       "marks": 1
      }
     ]
    },
    {
     "n": 14,
     "stem": null,
     "calc": false,
     "hint": "Substitute: $x^2-x+6=kx+2$. Rearrange to $x^2-(1+k)x+4=0$. \"Does not meet\" means $b^2-4ac<0$.",
     "parts": [
      {
       "l": "",
       "q": "Find the set of values of $k$ for which the line $y=kx+2$ does not meet the curve $y=x^2-x+6$.",
       "t": "ineqs",
       "a": [
        "-5<k<3"
       ],
       "show": "-5<k<3",
       "marks": 5
      }
     ]
    },
    {
     "n": 15,
     "stem": null,
     "calc": false,
     "hint": "$b^2-4ac=(k+2)^2-4(2k+1)$. Expand and simplify: it factorises.",
     "parts": [
      {
       "l": "",
       "q": "Find the set of values of $k$ for which $x^2+(k+2)x+2k+1=0$ has no real roots.",
       "t": "ineqs",
       "a": [
        "0<k<4"
       ],
       "show": "0<k<4",
       "marks": 4
      }
     ]
    },
    {
     "n": 16,
     "stem": null,
     "calc": false,
     "hint": "Set $x^2-4x+1=2x-4$ and solve. Find each $y$-value from the line.",
     "parts": [
      {
       "l": "",
       "q": "Find the coordinates of the points where the line $y=2x-4$ meets the curve $y=x^2-4x+1$. Type each point in brackets, e.g. (1, 2), (3, 4).",
       "t": "points",
       "a": [
        "(1,-2)",
        "(5,6)"
       ],
       "show": "(1,\\,-2),\\ (5,\\,6)",
       "marks": 4
      }
     ]
    }
   ]
  }
 ]
};
const GRAPHS = {
  "ex": { x: [-4, 6], y: [-11, 8], step: 1, ystep: 2, fns: [{ f: x => x*x-2*x-8, label: "y = x\u00b2 \u2212 2x \u2212 8" }], pts: [[-2, 0, "(−2, 0)"], [4, 0, "(4, 0)"], [0, -8, "(0, −8)"], [1, -9, "(1, −9)"]] },
  "a": { x: [-1, 7], y: [-5, 8], step: 1, fns: [{ f: x => x*x-6*x+5, label: "y = x\u00b2 \u2212 6x + 5" }], pts: [[1, 0, "(1, 0)"], [5, 0, "(5, 0)"], [3, -4, "(3, −4)"]] },
  "b": { x: [-7, 5], y: [-18, 10], step: 1, ystep: 2, fns: [{ f: x => x*x+2*x-15, label: "y = x\u00b2 + 2x \u2212 15" }], pts: [[-5, 0, "(−5, 0)"], [3, 0, "(3, 0)"], [-1, -16, "(−1, −16)"]] },
  "c": { x: [-5, 6], y: [-10, 15], step: 1, ystep: 2, fns: [{ f: x => 12+x-x*x, label: "y = 12 + x \u2212 x\u00b2" }], pts: [[-3, 0, "(−3, 0)"], [4, 0, "(4, 0)"], [0.5, 12.25, "(½, 49/4)"]] },
  "d": { x: [-1, 5], y: [-4, 8], step: 1, fns: [{ f: x => 2*x*x-7*x+3, label: "y = 2x\u00b2 \u2212 7x + 3" }], pts: [[0.5, 0, "(½, 0)"], [3, 0, "(3, 0)"], [1.75, -3.125, "(7/4, −25/8)"]] }
};
