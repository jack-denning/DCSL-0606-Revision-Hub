/* 0606 Straight-line graphs booklet: generated from the booklet spec */
const WORKSHEET = {
 "id": "07",
 "pdf": "pdfs/0606-07-straight-line-graphs.pdf",
 "course": "Additional Mathematics 0606",
 "topic": "Straight-line graphs",
 "num": "7",
 "sections": [
  {
   "id": "basics",
   "tab": "Warm-up",
   "num": "1",
   "title": "Warm-up: gradient, midpoint and length",
   "note": "<div class=\"kp\">For points $A(x_1,y_1)$ and $B(x_2,y_2)$:</div><div class=\"dm laws\">$\\displaystyle \\text{gradient}=\\frac{y_2-y_1}{x_2-x_1}$ $\\displaystyle \\text{midpoint}=\\left(\\frac{x_1+x_2}{2},\\ \\frac{y_1+y_2}{2}\\right)$ $\\displaystyle AB=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$</div>",
   "examples": [
    {
     "q": "For $A(-1,\\,2)$ and $B(5,\\,10)$, find the gradient of $AB$, the midpoint of $AB$ and the length of $AB$.",
     "rows": [
      [
       "\\text{gradient}=\\frac{10-2}{5-(-1)}=\\frac86=\\frac43",
       "change in $y$ over change in $x$"
      ],
      [
       "\\text{midpoint}=\\left(\\frac{-1+5}{2},\\ \\frac{2+10}{2}\\right)=(2,\\,6)",
       "average the coordinates"
      ],
      [
       "AB=\\sqrt{6^2+8^2}=\\sqrt{100}=10",
       ""
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 1,
     "stem": "For each pair of points, find the gradient of $AB$, the midpoint of $AB$ and the exact length of $AB$.",
     "calc": false,
     "hint": "Gradient: change in $y$ over change in $x$. Midpoint: average the $x$s and the $y$s. Length: $\\sqrt{(\\text{change in }x)^2+(\\text{change in }y)^2}$.",
     "parts": [
      {
       "l": "a",
       "q": "$A(1,\\,2)$, $B(5,\\,10)$: gradient of $AB$",
       "t": "num",
       "a": "2",
       "show": "\\text{gradient }2"
      },
      {
       "l": "a",
       "q": "$A(1,\\,2)$, $B(5,\\,10)$: midpoint of $AB$",
       "t": "point",
       "a": "(3,6)",
       "show": "\\text{midpoint }(3,\\,6)"
      },
      {
       "l": "a",
       "q": "$A(1,\\,2)$, $B(5,\\,10)$: length of $AB$",
       "t": "num",
       "a": "4sqrt(5)",
       "show": "AB=\\sqrt{80}=4\\sqrt5",
       "hint": "$AB=\\sqrt{4^2+8^2}=\\sqrt{80}$. Type a root like sqrt80 or 4√5.",
       "exact": true
      },
      {
       "l": "b",
       "q": "$A(-3,\\,4)$, $B(3,\\,-4)$: gradient of $AB$",
       "t": "num",
       "a": "-4/3",
       "show": "\\text{gradient }-\\tfrac43",
       "hint": "$\\dfrac{-4-4}{3-(-3)}=\\dfrac{-8}{6}$."
      },
      {
       "l": "b",
       "q": "$A(-3,\\,4)$, $B(3,\\,-4)$: midpoint of $AB$",
       "t": "point",
       "a": "(0,0)",
       "show": "\\text{midpoint }(0,\\,0)"
      },
      {
       "l": "b",
       "q": "$A(-3,\\,4)$, $B(3,\\,-4)$: length of $AB$",
       "t": "num",
       "a": "10",
       "show": "AB=10",
       "exact": true
      },
      {
       "l": "c",
       "q": "$A(2,\\,-1)$, $B(8,\\,7)$: gradient of $AB$",
       "t": "num",
       "a": "4/3",
       "show": "\\text{gradient }\\tfrac43"
      },
      {
       "l": "c",
       "q": "$A(2,\\,-1)$, $B(8,\\,7)$: midpoint of $AB$",
       "t": "point",
       "a": "(5,3)",
       "show": "\\text{midpoint }(5,\\,3)"
      },
      {
       "l": "c",
       "q": "$A(2,\\,-1)$, $B(8,\\,7)$: length of $AB$",
       "t": "num",
       "a": "10",
       "show": "AB=10",
       "exact": true
      }
     ]
    },
    {
     "n": 2,
     "stem": "The point $P(k,\\,3)$ is a distance of 5 units from $Q(1,\\,-1)$.",
     "calc": false,
     "hint": "$PQ^2=(k-1)^2+(3-(-1))^2=25$. Solve for $k$: there are two answers.",
     "parts": [
      {
       "l": "",
       "q": "Find the two possible values of $k$.",
       "t": "list",
       "a": [
        "4",
        "-2"
       ],
       "show": "k=4,\\ -2",
       "letter": "k"
      }
     ]
    },
    {
     "n": 3,
     "stem": "The midpoint of $AB$ is $M(2,\\,5)$. The point $A$ is $(-1,\\,3)$.",
     "calc": false,
     "hint": "From $A$ to $M$, $x$ goes up by 3 and $y$ goes up by 2. Do the same again from $M$ to reach $B$.",
     "parts": [
      {
       "l": "",
       "q": "Find the coordinates of $B$.",
       "t": "point",
       "a": "(5,7)",
       "show": "(5,\\,7)"
      }
     ]
    }
   ]
  },
  {
   "id": "equation",
   "tab": "Equation of a line",
   "num": "2",
   "title": "The equation of a straight line",
   "note": "<div class=\"kp\">A line with gradient $m$ through the point $(x_1,\\,y_1)$ has equation</div><div class=\"dm\">$\\displaystyle y-y_1=m(x-x_1)$</div><div class=\"kp\">Rearrange to $y=mx+c$ to read off the gradient $m$ and the $y$-intercept $c$. To find a line through two points, work out the gradient first.</div>",
   "examples": [
    {
     "q": "Find the equation of the line through $(2,\\,-1)$ and $(4,\\,5)$.",
     "rows": [
      [
       "m=\\frac{5-(-1)}{4-2}=3",
       "gradient first"
      ],
      [
       "y-(-1)=3(x-2)",
       "use $y-y_1=m(x-x_1)$"
      ],
      [
       "y=3x-7",
       ""
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 4,
     "stem": "Find the equation of each line. Type an equation, e.g. y = 2x + 3.",
     "calc": false,
     "hint": "Find the gradient (if you need to), then use $y-y_1=m(x-x_1)$ with a point on the line.",
     "parts": [
      {
       "l": "a",
       "q": "gradient 2, through $(1,\\,5)$",
       "t": "eqn",
       "a": "y=2x+3",
       "show": "y=2x+3"
      },
      {
       "l": "b",
       "q": "gradient $-\\tfrac12$, through $(4,\\,1)$",
       "t": "eqn",
       "a": "y=-x/2+3",
       "show": "y=-\\tfrac12x+3",
       "hint": "$y-1=-\\tfrac12(x-4)$. Expand the bracket."
      },
      {
       "l": "c",
       "q": "through $(1,\\,2)$ and $(3,\\,8)$",
       "t": "eqn",
       "a": "y=3x-1",
       "show": "y=3x-1"
      },
      {
       "l": "d",
       "q": "through $(-2,\\,5)$ and $(4,\\,-1)$",
       "t": "eqn",
       "a": "y=-x+3",
       "show": "y=-x+3",
       "hint": "The gradient is $\\dfrac{-1-5}{4-(-2)}=-1$."
      }
     ]
    },
    {
     "n": 5,
     "stem": "Find the gradient and the $y$-intercept of each line.",
     "calc": false,
     "hint": "Rearrange to make $y$ the subject: $y=mx+c$.",
     "parts": [
      {
       "l": "a",
       "q": "$2y=6x-5$: gradient",
       "t": "num",
       "a": "3",
       "show": "m=3"
      },
      {
       "l": "a",
       "q": "$2y=6x-5$: $y$-intercept",
       "t": "num",
       "a": "-5/2",
       "show": "c=-\\tfrac52"
      },
      {
       "l": "b",
       "q": "$3x+4y=12$: gradient",
       "t": "num",
       "a": "-3/4",
       "show": "m=-\\tfrac34",
       "hint": "$4y=-3x+12$, so $y=-\\tfrac34x+3$."
      },
      {
       "l": "b",
       "q": "$3x+4y=12$: $y$-intercept",
       "t": "num",
       "a": "3",
       "show": "c=3"
      },
      {
       "l": "c",
       "q": "$x-2y+6=0$: gradient",
       "t": "num",
       "a": "1/2",
       "show": "m=\\tfrac12",
       "hint": "$2y=x+6$, so $y=\\tfrac12x+3$."
      },
      {
       "l": "c",
       "q": "$x-2y+6=0$: $y$-intercept",
       "t": "num",
       "a": "3",
       "show": "c=3"
      }
     ]
    },
    {
     "n": 6,
     "stem": "The line through $(2,\\,3)$ and $(6,\\,k)$ has gradient $-\\tfrac12$.",
     "calc": false,
     "hint": "$\\dfrac{k-3}{6-2}=-\\tfrac12$.",
     "parts": [
      {
       "l": "",
       "q": "Find $k$.",
       "t": "num",
       "a": "1",
       "show": "k=1"
      }
     ]
    },
    {
     "n": 7,
     "stem": "A line has gradient $\\tfrac23$ and passes through $(1,\\,-2)$.",
     "calc": false,
     "hint": "Start with $y+2=\\tfrac23(x-1)$, then multiply both sides by 3 to clear the fraction and collect everything on one side.",
     "parts": [
      {
       "l": "",
       "q": "Find its equation in the form $ax+by+c=0$, where $a$, $b$ and $c$ are integers.",
       "t": "eqn",
       "a": "2x-3y-8=0",
       "show": "2x-3y-8=0",
       "form": {
        "re": "^[^/.]*=0$",
        "msg": "Right line. Now write it in the form $ax+by+c=0$ with whole numbers."
       }
      }
     ]
    }
   ]
  },
  {
   "id": "perp",
   "tab": "Parallel and perpendicular",
   "num": "3",
   "title": "Parallel and perpendicular lines",
   "note": "<div class=\"kp\">Parallel lines have the <b>same</b> gradient. Perpendicular lines have gradients that multiply to $-1$:</div><div class=\"dm\">$\\displaystyle m_1m_2=-1 \\quad\\Leftrightarrow\\quad m_2=-\\frac{1}{m_1}$</div><div class=\"kp\">The <b>perpendicular bisector</b> of $AB$ goes through the midpoint of $AB$ and is perpendicular to $AB$.</div>",
   "examples": [
    {
     "q": "Find the equation of the perpendicular bisector of $A(1,\\,3)$ and $B(5,\\,-1)$.",
     "rows": [
      [
       "\\text{midpoint}=(3,\\,1)",
       ""
      ],
      [
       "m_{AB}=\\frac{-1-3}{5-1}=-1 \\;\\Rightarrow\\; m_\\perp=1",
       "negative reciprocal"
      ],
      [
       "y-1=1(x-3) \\;\\Rightarrow\\; y=x-2",
       ""
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 8,
     "stem": "The line $L$ has equation $y=2x+1$. Find the equation of the line that is: Type an equation, e.g. y = 2x + 3.",
     "calc": false,
     "hint": "Parallel: same gradient, 2. Perpendicular: gradient $-\\tfrac12$. Then use $y-y_1=m(x-x_1)$.",
     "parts": [
      {
       "l": "a",
       "q": "parallel to $L$ and passes through $(3,\\,4)$",
       "t": "eqn",
       "a": "y=2x-2",
       "show": "y=2x-2",
       "through": [
        3,
        4
       ]
      },
      {
       "l": "b",
       "q": "perpendicular to $L$ and passes through $(4,\\,-1)$",
       "t": "eqn",
       "a": "y=-x/2+1",
       "show": "y=-\\tfrac12x+1",
       "through": [
        4,
        -1
       ]
      }
     ]
    },
    {
     "n": 9,
     "stem": "Find the equation of the perpendicular bisector of each pair of points. Type an equation, e.g. y = 2x + 3.",
     "calc": false,
     "hint": "Find the midpoint and the gradient of $AB$. The bisector goes through the midpoint with gradient $-1/m_{AB}$.",
     "parts": [
      {
       "l": "a",
       "q": "$A(2,\\,1)$ and $B(6,\\,5)$",
       "t": "eqn",
       "a": "y=-x+7",
       "show": "y=-x+7",
       "through": [
        4,
        3
       ]
      },
      {
       "l": "b",
       "q": "$A(-1,\\,4)$ and $B(3,\\,-2)$",
       "t": "eqn",
       "a": "2x-3y+1=0",
       "show": "2x-3y+1=0",
       "hint": "Midpoint $(1,\\,1)$. $m_{AB}=\\dfrac{-6}{4}=-\\tfrac32$, so the bisector has gradient $\\tfrac23$.",
       "through": [
        1,
        1
       ]
      }
     ]
    },
    {
     "n": 10,
     "stem": "The line through $A(1,\\,2)$ and $B(4,\\,k)$ is perpendicular to the line $y=3x-2$.",
     "calc": false,
     "hint": "The gradient of $AB$ must be $-\\tfrac13$: $\\dfrac{k-2}{4-1}=-\\tfrac13$.",
     "parts": [
      {
       "l": "",
       "q": "Find $k$.",
       "t": "num",
       "a": "1",
       "show": "k=1"
      }
     ]
    },
    {
     "n": 11,
     "stem": "The line $3x+ky=5$ is perpendicular to the line $2x-y+1=0$.",
     "calc": false,
     "hint": "$2x-y+1=0$ has gradient 2. The line $3x+ky=5$ has gradient $-\\dfrac3k$. Their product is $-1$.",
     "parts": [
      {
       "l": "",
       "q": "Find $k$.",
       "t": "num",
       "a": "6",
       "show": "k=6"
      }
     ]
    }
   ]
  },
  {
   "id": "geometry",
   "tab": "Points and shapes",
   "num": "4",
   "title": "Intersections, areas and shapes",
   "note": "<div class=\"kp\">Lines meet where their equations are both true: solve them simultaneously. The area of a triangle with vertices $(x_1,y_1)$, $(x_2,y_2)$, $(x_3,y_3)$ is</div><div class=\"dm\">$\\displaystyle \\tfrac12\\left|x_1(y_2-y_3)+x_2(y_3-y_1)+x_3(y_1-y_2)\\right|$</div><div class=\"kp\">If two sides meet at a right angle, $\\tfrac12\\times\\text{base}\\times\\text{height}$ is quicker.</div>",
   "examples": [
    {
     "q": "The lines $y=2x-1$ and $x+y=8$ meet at $P$. Find $P$.",
     "rows": [
      [
       "x+(2x-1)=8 \\;\\Rightarrow\\; 3x=9 \\;\\Rightarrow\\; x=3",
       "substitute $y=2x-1$"
      ],
      [
       "y=2(3)-1=5 \\;\\Rightarrow\\; P(3,\\,5)",
       ""
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 12,
     "stem": "The points $A(-1,\\,2)$, $B(3,\\,4)$ and $C(5,\\,0)$ form a triangle.",
     "calc": false,
     "hint": "Work out the gradients of $AB$ and $BC$ and multiply them.",
     "parts": [
      {
       "l": "a",
       "q": "Show that $AB$ is perpendicular to $BC$.",
       "t": "self",
       "show": "$m_{AB}=\\dfrac{4-2}{3-(-1)}=\\tfrac12$ and $m_{BC}=\\dfrac{0-4}{5-3}=-2$. Since $\\tfrac12\\times(-2)=-1$, $AB$ is perpendicular to $BC$."
      },
      {
       "l": "b",
       "q": "Find the exact length of $AB$.",
       "t": "num",
       "a": "2sqrt(5)",
       "show": "\\sqrt{20}=2\\sqrt5",
       "exact": true
      },
      {
       "l": "c",
       "q": "Find the area of triangle $ABC$.",
       "t": "num",
       "a": "10",
       "show": "10",
       "hint": "$BC=\\sqrt{2^2+4^2}=\\sqrt{20}$ too. The right angle is at $B$, so the area is $\\tfrac12\\times AB\\times BC$."
      }
     ]
    },
    {
     "n": 13,
     "stem": "The lines $y=x+1$ and $2x+y=10$ meet at $P$. The line $y=x+1$ meets the $x$-axis at $R$ and the line $2x+y=10$ meets the $x$-axis at $Q$.",
     "calc": false,
     "hint": "Solve $x+1=10-2x$ for $P$. Put $y=0$ in each equation for $R$ and $Q$.",
     "parts": [
      {
       "l": "a",
       "q": "Find the coordinates of $P$.",
       "t": "point",
       "a": "(3,4)",
       "show": "(3,\\,4)"
      },
      {
       "l": "b",
       "q": "Find the area of triangle $PQR$.",
       "t": "num",
       "a": "12",
       "show": "12",
       "hint": "$R(-1,\\,0)$ and $Q(5,\\,0)$, so the base $RQ$ is 6. The height is the $y$-coordinate of $P$."
      }
     ]
    },
    {
     "n": 14,
     "stem": "The point $A$ is $(5,\\,5)$ and the line $L$ has equation $y=2x$. The line through $A$ perpendicular to $L$ meets $L$ at $N$.",
     "calc": false,
     "hint": "The perpendicular has gradient $-\\tfrac12$ and goes through $A$.",
     "parts": [
      {
       "l": "a",
       "q": "Find the equation of the line $AN$. Type an equation, e.g. y = 2x + 3.",
       "t": "eqn",
       "a": "x+2y=15",
       "show": "x+2y=15",
       "through": [
        5,
        5
       ]
      },
      {
       "l": "b",
       "q": "Find the coordinates of $N$.",
       "t": "point",
       "a": "(3,6)",
       "show": "(3,\\,6)",
       "hint": "Solve $y=2x$ and $x+2y=15$ together: $x+4x=15$."
      },
      {
       "l": "c",
       "q": "Find the exact shortest distance from $A$ to $L$.",
       "t": "num",
       "a": "sqrt(5)",
       "show": "AN=\\sqrt5",
       "hint": "The shortest distance is the length $AN$.",
       "exact": true
      }
     ]
    },
    {
     "n": 15,
     "stem": "$ABCD$ is a parallelogram with $A(1,\\,2)$, $B(5,\\,3)$ and $C(6,\\,7)$.",
     "calc": false,
     "hint": "In a parallelogram, $\\overrightarrow{AD}=\\overrightarrow{BC}$. From $B$ to $C$: $x$ goes up 1, $y$ goes up 4. Do the same from $A$.",
     "parts": [
      {
       "l": "",
       "q": "Find the coordinates of $D$.",
       "t": "point",
       "a": "(2,6)",
       "show": "(2,\\,6)"
      }
     ]
    }
   ]
  },
  {
   "id": "linear",
   "tab": "Linear form",
   "num": "5",
   "title": "Reducing a relationship to a straight line",
   "note": "<div class=\"kp\">Take logs (or change the variables) so the relationship becomes $Y=mX+c$. Then the graph of $Y$ against $X$ is a straight line with gradient $m$ and intercept $c$.</div><div class=\"dm laws\">$\\displaystyle y=ax^n \\;\\Rightarrow\\; \\lg y=n\\lg x+\\lg a$ $\\displaystyle y=ab^x \\;\\Rightarrow\\; \\lg y=(\\lg b)\\,x+\\lg a$ $\\displaystyle y=Ae^{kx} \\;\\Rightarrow\\; \\ln y=kx+\\ln A$</div><div class=\"kp\">So plot $\\lg y$ against $\\lg x$ for $y=ax^n$, $\\lg y$ against $x$ for $y=ab^x$, and $\\ln y$ against $x$ for $y=Ae^{kx}$.</div>",
   "examples": [
    {
     "q": "The variables $x$ and $y$ are related by $y=ax^n$. The graph of $\\lg y$ against $\\lg x$ is a straight line through $(1,\\,2.5)$ and $(3,\\,6.5)$. Find $a$ and $n$.",
     "rows": [
      [
       "n=\\text{gradient}=\\frac{6.5-2.5}{3-1}=2",
       "$\\lg y=n\\lg x+\\lg a$"
      ],
      [
       "2.5=2(1)+\\lg a \\;\\Rightarrow\\; \\lg a=0.5",
       "use a point"
      ],
      [
       "a=10^{0.5}=3.16",
       "3 s.f."
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 16,
     "stem": "Each relationship is changed into a straight-line graph. Choose what should be plotted.",
     "calc": false,
     "hint": "Look for the form: a power of $x$ needs $\\lg y$ against $\\lg x$; a constant to the power $x$ needs $\\lg y$ against $x$; $e^{kx}$ needs $\\ln y$ against $x$; otherwise change the variable.",
     "parts": [
      {
       "l": "a",
       "q": "$y=3x^5$",
       "t": "choice",
       "a": 0,
       "opts": [
        "lg y against lg x",
        "lg y against x",
        "ln y against x",
        "y against x²",
        "y against 1/x"
       ]
      },
      {
       "l": "b",
       "q": "$y=4\\times2^x$",
       "t": "choice",
       "a": 1,
       "opts": [
        "lg y against lg x",
        "lg y against x",
        "ln y against x",
        "y against x²",
        "y against 1/x"
       ]
      },
      {
       "l": "c",
       "q": "$y=5e^{2x}$",
       "t": "choice",
       "a": 2,
       "opts": [
        "lg y against lg x",
        "lg y against x",
        "ln y against x",
        "y against x²",
        "y against 1/x"
       ]
      },
      {
       "l": "d",
       "q": "$y=2x^2+7$",
       "t": "choice",
       "a": 3,
       "hint": "Let $X=x^2$: then $y=2X+7$, a straight line.",
       "opts": [
        "lg y against lg x",
        "lg y against x",
        "ln y against x",
        "y against x²",
        "y against 1/x"
       ]
      },
      {
       "l": "e",
       "q": "$y=\\dfrac{a}{x}+b$",
       "t": "choice",
       "a": 4,
       "hint": "Let $X=\\dfrac1x$: then $y=aX+b$.",
       "opts": [
        "lg y against lg x",
        "lg y against x",
        "ln y against x",
        "y against x²",
        "y against 1/x"
       ]
      }
     ]
    },
    {
     "n": 17,
     "stem": "The variables $x$ and $y$ are related by $y=ax^n$. The graph of $\\lg y$ against $\\lg x$ is a straight line through $(1,\\,2)$ and $(3,\\,5)$.",
     "calc": true,
     "hint": "$\\lg y=n\\lg x+\\lg a$. The gradient is $n$; then use a point to find $\\lg a$.",
     "parts": [
      {
       "l": "a",
       "q": "Find $n$.",
       "t": "num",
       "a": "1.5",
       "show": "n=1.5"
      },
      {
       "l": "b",
       "q": "Find $a$.",
       "t": "num",
       "a": "10^0.5",
       "show": "a=10^{0.5}=3.16",
       "hint": "$2=1.5(1)+\\lg a$, so $\\lg a=0.5$ and $a=10^{0.5}$."
      }
     ]
    },
    {
     "n": 18,
     "stem": "The variables $x$ and $y$ are related by $y=Ab^x$. The graph of $\\lg y$ against $x$ is a straight line through $(2,\\,1.6)$ and $(6,\\,3.2)$.",
     "calc": true,
     "hint": "$\\lg y=(\\lg b)x+\\lg A$. The gradient is $\\lg b$ and the intercept is $\\lg A$.",
     "parts": [
      {
       "l": "a",
       "q": "Find $b$.",
       "t": "num",
       "a": "10^0.4",
       "show": "b=10^{0.4}=2.51",
       "hint": "Gradient $=\\dfrac{1.6}{4}=0.4=\\lg b$."
      },
      {
       "l": "b",
       "q": "Find $A$.",
       "t": "num",
       "a": "10^0.8",
       "show": "A=10^{0.8}=6.31",
       "hint": "$1.6=0.4(2)+\\lg A$, so $\\lg A=0.8$."
      }
     ]
    },
    {
     "n": 19,
     "stem": "The variables $x$ and $y$ are related by $y=Ae^{kx}$. The graph of $\\ln y$ against $x$ is a straight line through $(0,\\,1.2)$ and $(4,\\,3.2)$.",
     "calc": true,
     "hint": "$\\ln y=kx+\\ln A$. The gradient is $k$ and the intercept is $\\ln A$.",
     "parts": [
      {
       "l": "a",
       "q": "Find $k$.",
       "t": "num",
       "a": "0.5",
       "show": "k=0.5"
      },
      {
       "l": "b",
       "q": "Find $A$.",
       "t": "num",
       "a": "e^1.2",
       "show": "A=e^{1.2}=3.32",
       "hint": "The intercept is 1.2, so $\\ln A=1.2$."
      },
      {
       "l": "c",
       "q": "Find $y$ when $x=3$.",
       "t": "num",
       "a": "e^2.7",
       "show": "y=e^{2.7}=14.9",
       "hint": "$\\ln y=0.5(3)+1.2=2.7$."
      }
     ]
    }
   ]
  },
  {
   "id": "exam",
   "tab": "Exam style",
   "num": "6",
   "title": "Exam style",
   "note": "<div class=\"kp\">These questions are at the level of the exam-style questions in the Topic 7 revision booklet.</div>",
   "examples": [],
   "qs": [
    {
     "n": 20,
     "stem": "The points $A$ and $B$ are $(-2,\\,1)$ and $(4,\\,5)$.",
     "calc": false,
     "hint": "Midpoint $(1,\\,3)$; $m_{AB}=\\tfrac46=\\tfrac23$, so the bisector has gradient $-\\tfrac32$.",
     "parts": [
      {
       "l": "a",
       "q": "Find the equation of the perpendicular bisector of $AB$. Type an equation, e.g. y = 2x + 3.",
       "t": "eqn",
       "a": "3x+2y=9",
       "show": "3x+2y=9",
       "marks": 4,
       "through": [
        1,
        3
       ]
      },
      {
       "l": "b",
       "q": "The perpendicular bisector meets the $y$-axis at $C$. Find the area of triangle $ABC$.",
       "t": "num",
       "a": "13/2",
       "show": "\\tfrac{13}{2}",
       "hint": "$C=\\left(0,\\,\\tfrac92\\right)$. Use $\\tfrac12\\left|x_1(y_2-y_3)+x_2(y_3-y_1)+x_3(y_1-y_2)\\right|$.",
       "marks": 3
      }
     ]
    },
    {
     "n": 21,
     "stem": "The variables $x$ and $y$ are related by $y=ax^n$. When $\\lg y$ is plotted against $\\lg x$, a straight line is obtained that passes through $(0.2,\\,1.1)$ and $(1.4,\\,2.9)$.",
     "calc": true,
     "hint": "The gradient is $n$ and the intercept is $\\lg a$.",
     "parts": [
      {
       "l": "a",
       "q": "Find $n$.",
       "t": "num",
       "a": "1.5",
       "show": "n=1.5",
       "marks": 2
      },
      {
       "l": "b",
       "q": "Find $a$.",
       "t": "num",
       "a": "10^0.8",
       "show": "a=10^{0.8}=6.31",
       "hint": "$1.1=1.5(0.2)+\\lg a$, so $\\lg a=0.8$.",
       "marks": 2
      },
      {
       "l": "c",
       "q": "Find $y$ when $x=4$.",
       "t": "num",
       "a": "8*10^0.8",
       "show": "y=50.5",
       "hint": "$y=10^{0.8}\\times4^{1.5}$ and $4^{1.5}=8$.",
       "marks": 2
      }
     ]
    },
    {
     "n": 22,
     "stem": "The line $L_1$ has equation $2x+3y=12$. It meets the $x$-axis at $A$ and the $y$-axis at $B$. The line $L_2$ is perpendicular to $L_1$ and passes through $A$. It meets the $y$-axis at $C$.",
     "calc": false,
     "hint": "$A(6,\\,0)$ and $B(0,\\,4)$. $L_1$ has gradient $-\\tfrac23$, so $L_2$ has gradient $\\tfrac32$.",
     "parts": [
      {
       "l": "a",
       "q": "Find the equation of $L_2$. Type an equation, e.g. y = 2x + 3.",
       "t": "eqn",
       "a": "y=3x/2-9",
       "show": "y=\\tfrac32x-9",
       "marks": 3,
       "through": [
        6,
        0
       ]
      },
      {
       "l": "b",
       "q": "Find the area of triangle $ABC$.",
       "t": "num",
       "a": "39",
       "show": "39",
       "hint": "$C(0,\\,-9)$, so $BC=13$ along the $y$-axis, and the height is 6.",
       "marks": 2
      }
     ]
    }
   ]
  }
 ]
};
const GRAPHS = {

};
