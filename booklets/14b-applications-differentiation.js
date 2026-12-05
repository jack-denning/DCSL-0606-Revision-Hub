/* 0606 Applications of differentiation booklet: generated from the booklet spec */
const WORKSHEET = {
 "id": "14b",
 "pdf": "pdfs/0606-14b-applications-differentiation.pdf",
 "course": "Additional Mathematics 0606",
 "topic": "Applications of differentiation",
 "num": "14b",
 "sections": [
  {
   "id": "tangent",
   "tab": "Tangents and normals",
   "num": "1",
   "title": "Warm-up: gradients, tangents and normals",
   "note": "<div class=\"kp\">The gradient of a curve at a point is the value of $\\dfrac{dy}{dx}$ there. The tangent has that gradient $m$; the normal is perpendicular to it, with gradient $-\\dfrac1m$. Then use $y-y_1=m(x-x_1)$.</div>",
   "examples": [
    {
     "q": "Find the equations of the tangent and the normal to $y=x^3-2x$ at the point where $x=1$.",
     "rows": [
      [
       "y=1-2=-1,\\qquad \\frac{dy}{dx}=3x^2-2=1",
       "point and gradient"
      ],
      [
       "\\text{tangent: }y+1=1(x-1) \\;\\Rightarrow\\; y=x-2",
       ""
      ],
      [
       "\\text{normal: }y+1=-1(x-1) \\;\\Rightarrow\\; y=-x",
       "gradient $-\\tfrac11$"
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 1,
     "stem": "Find the equation of each line. Type an equation, e.g. y = 2x + 3.",
     "calc": false,
     "hint": "Find the $y$-coordinate if you need it, then the gradient from $\\dfrac{dy}{dx}$. For a normal, use $-1\\div$ the gradient.",
     "parts": [
      {
       "l": "a",
       "q": "The tangent to $y=x^2+3x$ at the point $(1,\\,4)$",
       "t": "eqn",
       "a": "y=5x-1",
       "show": "y=5x-1",
       "through": [
        1,
        4
       ]
      },
      {
       "l": "b",
       "q": "The normal to $y=2x^3-5$ at the point where $x=1$",
       "t": "eqn",
       "a": "x+6y+17=0",
       "show": "x+6y+17=0",
       "hint": "At $x=1$: $y=-3$ and $\\dfrac{dy}{dx}=6$, so the normal has gradient $-\\tfrac16$.",
       "through": [
        1,
        -3
       ]
      },
      {
       "l": "c",
       "q": "The tangent to $y=\\dfrac4x$ at the point $(2,\\,2)$",
       "t": "eqn",
       "a": "y=-x+4",
       "show": "y=-x+4",
       "hint": "$y=4x^{-1}$, so $\\dfrac{dy}{dx}=-\\dfrac{4}{x^2}=-1$ at $x=2$.",
       "through": [
        2,
        2
       ]
      },
      {
       "l": "d",
       "q": "The normal to $y=e^{2x}$ at the point $(0,\\,1)$",
       "t": "eqn",
       "a": "y=-x/2+1",
       "show": "y=-\\tfrac12x+1",
       "through": [
        0,
        1
       ]
      }
     ]
    },
    {
     "n": 2,
     "stem": "The curve $y=x^2-4x+1$ has gradient 2 at the point $P$.",
     "calc": false,
     "hint": "Solve $\\dfrac{dy}{dx}=2x-4=2$, then find $y$.",
     "parts": [
      {
       "l": "",
       "q": "Find the coordinates of $P$.",
       "t": "point",
       "a": "(3,-2)",
       "show": "(3,\\,-2)"
      }
     ]
    }
   ]
  },
  {
   "id": "stationary",
   "tab": "Stationary points",
   "num": "2",
   "title": "Stationary points",
   "note": "<div class=\"kp\">At a stationary point, $\\dfrac{dy}{dx}=0$. To decide its nature, use the second derivative:</div><div class=\"dm laws\">$\\displaystyle \\frac{d^2y}{dx^2}>0 \\;\\Rightarrow\\; \\text{minimum}$ $\\displaystyle \\frac{d^2y}{dx^2}<0 \\;\\Rightarrow\\; \\text{maximum}$</div><div class=\"kp\">If $\\dfrac{d^2y}{dx^2}=0$, check the sign of $\\dfrac{dy}{dx}$ just either side instead.</div>",
   "examples": [
    {
     "q": "Find the stationary points of $y=x^3-3x^2-9x+5$ and determine their nature.",
     "rows": [
      [
       "\\frac{dy}{dx}=3x^2-6x-9=3(x-3)(x+1)=0 \\;\\Rightarrow\\; x=3,\\ -1",
       ""
      ],
      [
       "(3,\\,-22),\\ \\ (-1,\\,10)",
       "substitute into $y$"
      ],
      [
       "\\frac{d^2y}{dx^2}=6x-6:\\ \\ 12>0 \\text{ (min)},\\ \\ -12<0 \\text{ (max)}",
       ""
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 3,
     "stem": "Find the coordinates of the stationary point of $y=x^2-6x+2$ and determine its nature.",
     "calc": false,
     "hint": "$\\dfrac{dy}{dx}=2x-6=0$. The second derivative is 2.",
     "parts": [
      {
       "l": "",
       "q": "Coordinates",
       "t": "point",
       "a": "(3,-7)",
       "show": "(3,\\,-7)"
      },
      {
       "l": "",
       "q": "Nature",
       "t": "choice",
       "a": 1,
       "show": "\\text{minimum}",
       "opts": [
        "maximum",
        "minimum"
       ]
      }
     ]
    },
    {
     "n": 4,
     "stem": "The curve $y=2x^3-3x^2-12x+1$ has two stationary points.",
     "calc": false,
     "hint": "$\\dfrac{dy}{dx}=6x^2-6x-12=6(x-2)(x+1)$.",
     "parts": [
      {
       "l": "a",
       "q": "Find the coordinates of the stationary points. Type each point as (x, y), separated by commas.",
       "t": "points",
       "a": [
        "(2,-19)",
        "(-1,8)"
       ],
       "show": "(2,\\,-19),\\ (-1,\\,8)"
      },
      {
       "l": "b",
       "q": "What is the nature of the point $(-1,\\,8)$?",
       "t": "choice",
       "a": 0,
       "show": "(-1,\\,8)\\text{ maximum}",
       "hint": "$\\dfrac{d^2y}{dx^2}=12x-6$. At $x=-1$ it is $-18$.",
       "opts": [
        "maximum",
        "minimum"
       ]
      },
      {
       "l": "b",
       "q": "What is the nature of the point $(2,\\,-19)$?",
       "t": "choice",
       "a": 1,
       "show": "(2,\\,-19)\\text{ minimum}",
       "opts": [
        "maximum",
        "minimum"
       ]
      }
     ]
    },
    {
     "n": 5,
     "stem": "The curve $y=x+\\dfrac4x$, $x>0$, has one stationary point.",
     "calc": false,
     "hint": "$\\dfrac{dy}{dx}=1-\\dfrac{4}{x^2}=0$, so $x^2=4$.",
     "parts": [
      {
       "l": "a",
       "q": "Find its coordinates.",
       "t": "point",
       "a": "(2,4)",
       "show": "(2,\\,4)"
      },
      {
       "l": "b",
       "q": "Determine its nature.",
       "t": "choice",
       "a": 1,
       "show": "\\text{minimum}",
       "hint": "$\\dfrac{d^2y}{dx^2}=\\dfrac{8}{x^3}$, which is positive at $x=2$.",
       "opts": [
        "maximum",
        "minimum"
       ]
      }
     ]
    },
    {
     "n": 6,
     "stem": "The curve $y=xe^{-x}$ has one stationary point.",
     "calc": false,
     "hint": "Product rule: $\\dfrac{dy}{dx}=e^{-x}-xe^{-x}=e^{-x}(1-x)$.",
     "parts": [
      {
       "l": "a",
       "q": "Find its exact coordinates.",
       "t": "point",
       "a": "(1,1/e)",
       "show": "\\left(1,\\,\\tfrac1e\\right)",
       "exact": true
      },
      {
       "l": "b",
       "q": "Determine its nature.",
       "t": "choice",
       "a": 0,
       "show": "\\text{maximum}",
       "hint": "$\\dfrac{dy}{dx}$ changes from positive to negative at $x=1$.",
       "opts": [
        "maximum",
        "minimum"
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "incdec",
   "tab": "Increasing and decreasing",
   "num": "3",
   "title": "Increasing and decreasing functions",
   "note": "<div class=\"kp\">A function is <b>increasing</b> where $\\dfrac{dy}{dx}>0$ and <b>decreasing</b> where $\\dfrac{dy}{dx}<0$. Find where $\\dfrac{dy}{dx}=0$, then solve the inequality (a sketch of $\\dfrac{dy}{dx}$ helps).</div>",
   "examples": [
    {
     "q": "Find the values of $x$ for which $y=x^3-12x$ is decreasing.",
     "rows": [
      [
       "\\frac{dy}{dx}=3x^2-12<0",
       ""
      ],
      [
       "x^2<4 \\;\\Rightarrow\\; -2<x<2",
       ""
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 7,
     "stem": "Find the set of values of $x$ for which:",
     "calc": false,
     "hint": "Differentiate, find the critical values, then decide which region you need.",
     "parts": [
      {
       "l": "a",
       "q": "$y=x^3-27x$ is decreasing",
       "t": "ineq",
       "a": "-3<x<3",
       "show": "-3<x<3"
      },
      {
       "l": "b",
       "q": "$y=2x^3+3x^2-36x$ is increasing",
       "t": "ineqs",
       "a": [
        "x<-3",
        "x>2"
       ],
       "show": "x<-3\\text{ or }x>2",
       "hint": "$6x^2+6x-36>0$, so $x^2+x-6>0$: $(x+3)(x-2)>0$."
      }
     ]
    },
    {
     "n": 8,
     "stem": "A curve has equation $y=x^3+3x+1$.",
     "calc": false,
     "hint": "Look at the sign of $\\dfrac{dy}{dx}=3x^2+3$.",
     "parts": [
      {
       "l": "",
       "q": "Show that $y$ is an increasing function for all values of $x$.",
       "t": "self",
       "show": "$\\dfrac{dy}{dx}=3x^2+3$. Since $x^2\\geqslant0$, $3x^2+3\\geqslant3>0$ for all $x$, so the function is always increasing."
      }
     ]
    }
   ]
  },
  {
   "id": "rates",
   "tab": "Rates of change",
   "num": "4",
   "title": "Connected rates of change",
   "note": "<div class=\"kp\">If $y$ depends on $x$ and $x$ changes with time $t$:</div><div class=\"dm\">$\\displaystyle \\frac{dy}{dt}=\\frac{dy}{dx}\\times\\frac{dx}{dt}$</div><div class=\"kp\">Write down what you know and what you want as derivatives first, then link them with the chain rule.</div>",
   "examples": [
    {
     "q": "The radius of a circle increases at 0.5 cm/s. Find the rate of increase of the area when the radius is 4 cm.",
     "rows": [
      [
       "A=\\pi r^2,\\quad \\frac{dA}{dr}=2\\pi r,\\quad \\frac{dr}{dt}=0.5",
       ""
      ],
      [
       "\\frac{dA}{dt}=2\\pi(4)\\times0.5=4\\pi\\text{ cm}^2/\\text{s}",
       ""
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 9,
     "stem": "The radius of a sphere increases at 0.2 cm/s. The volume is $V=\\tfrac43\\pi r^3$.",
     "calc": false,
     "hint": "$\\dfrac{dV}{dr}=4\\pi r^2$. Multiply by $\\dfrac{dr}{dt}$.",
     "parts": [
      {
       "l": "",
       "q": "Find the exact rate of increase of the volume when $r=5$.",
       "t": "num",
       "a": "20pi",
       "show": "20\\pi\\text{ cm}^3/\\text{s}",
       "exact": true
      }
     ]
    },
    {
     "n": 10,
     "stem": "The variables $x$ and $y$ are connected by $y=x^2+3x$. The value of $x$ increases at 0.1 units per second.",
     "calc": false,
     "hint": "$\\dfrac{dy}{dt}=(2x+3)\\times0.1$.",
     "parts": [
      {
       "l": "",
       "q": "Find the rate of increase of $y$ when $x=2$.",
       "t": "num",
       "a": "0.7",
       "show": "0.7"
      }
     ]
    },
    {
     "n": 11,
     "stem": "The volume of a cube increases at 12 cm³/s.",
     "calc": false,
     "hint": "$V=s^3$, so $\\dfrac{dV}{ds}=3s^2$. Then $\\dfrac{ds}{dt}=\\dfrac{dV}{dt}\\div\\dfrac{dV}{ds}$.",
     "parts": [
      {
       "l": "",
       "q": "Find the rate of increase of the side length when the side is 2 cm.",
       "t": "num",
       "a": "1",
       "show": "1\\text{ cm/s}"
      }
     ]
    }
   ]
  },
  {
   "id": "small",
   "tab": "Small changes",
   "num": "5",
   "title": "Small changes",
   "note": "<div class=\"kp\">For a small change $\\delta x$ in $x$, the change in $y$ is approximately</div><div class=\"dm\">$\\displaystyle \\delta y\\approx\\frac{dy}{dx}\\times\\delta x$</div>",
   "examples": [
    {
     "q": "$y=x^3$. Find the approximate change in $y$ when $x$ increases from 2 to 2.01.",
     "rows": [
      [
       "\\frac{dy}{dx}=3x^2=12 \\text{ at } x=2",
       ""
      ],
      [
       "\\delta y\\approx12\\times0.01=0.12",
       ""
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 12,
     "stem": "Use differentiation to find each approximate change.",
     "calc": false,
     "hint": "Work out $\\dfrac{dy}{dx}$ at the starting value, then multiply by the small change.",
     "parts": [
      {
       "l": "a",
       "q": "$y=4x^2-3x$. $x$ increases from 3 to $3+p$, where $p$ is small. Give your answer in terms of $p$.",
       "t": "expr",
       "a": "21p",
       "show": "21p",
       "vars": [
        "p"
       ]
      },
      {
       "l": "b",
       "q": "$y=\\sqrt x$. $x$ increases from 100 to 101.",
       "t": "num",
       "a": "0.05",
       "show": "0.05",
       "hint": "$\\dfrac{dy}{dx}=\\dfrac{1}{2\\sqrt x}=\\dfrac{1}{20}$ at $x=100$."
      }
     ]
    },
    {
     "n": 13,
     "stem": "The radius of a circle increases from 5 cm to 5.02 cm.",
     "calc": false,
     "hint": "$\\dfrac{dA}{dr}=2\\pi r$ and $\\delta r=0.02$.",
     "parts": [
      {
       "l": "",
       "q": "Find the approximate increase in the area, in terms of $\\pi$.",
       "t": "num",
       "a": "pi/5",
       "show": "0.2\\pi\\text{ cm}^2",
       "exact": true
      }
     ]
    }
   ]
  },
  {
   "id": "optimise",
   "tab": "Maximum and minimum problems",
   "num": "6",
   "title": "Practical maximum and minimum problems",
   "note": "<div class=\"kp\"><b>1</b> Write the quantity to maximise or minimise in terms of <b>one</b> variable (use the given fact to remove the other). <b>2</b> Differentiate and set equal to 0. <b>3</b> Check the nature with the second derivative. <b>4</b> Answer the question that was asked.</div>",
   "examples": [
    {
     "q": "A rectangle has perimeter 40 cm. Find the maximum possible area.",
     "rows": [
      [
       "\\text{sides }x\\text{ and }20-x \\;\\Rightarrow\\; A=20x-x^2",
       "one variable"
      ],
      [
       "\\frac{dA}{dx}=20-2x=0 \\;\\Rightarrow\\; x=10",
       ""
      ],
      [
       "\\frac{d^2A}{dx^2}=-2<0 \\;\\Rightarrow\\; \\max A=100\\text{ cm}^2",
       ""
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 14,
     "stem": "An open box has a square base of side $x$ cm and height $h$ cm. Its volume is 32 cm³.",
     "calc": false,
     "hint": "Use $x^2h=32$ to replace $h$. The surface is the base plus four sides.",
     "parts": [
      {
       "l": "a",
       "q": "Show that the surface area is $S=x^2+\\dfrac{128}{x}$.",
       "t": "self",
       "show": "$h=\\dfrac{32}{x^2}$. $S=x^2+4xh=x^2+4x\\times\\dfrac{32}{x^2}=x^2+\\dfrac{128}{x}$."
      },
      {
       "l": "b",
       "q": "Find the value of $x$ for which $S$ is a minimum.",
       "t": "num",
       "a": "4",
       "show": "x=4",
       "hint": "$\\dfrac{dS}{dx}=2x-\\dfrac{128}{x^2}=0$, so $x^3=64$."
      },
      {
       "l": "c",
       "q": "Find the minimum surface area.",
       "t": "num",
       "a": "48",
       "show": "48\\text{ cm}^2"
      },
      {
       "l": "d",
       "q": "Show that this is a minimum.",
       "t": "self",
       "show": "$\\dfrac{d^2S}{dx^2}=2+\\dfrac{256}{x^3}=6>0$ at $x=4$, so it is a minimum."
      }
     ]
    },
    {
     "n": 15,
     "stem": "A farmer has 100 m of fencing to make a rectangular pen against a long wall. The wall forms one side, and the fence forms the other three sides. The two sides at right angles to the wall are each $x$ m long.",
     "calc": false,
     "hint": "The side parallel to the wall is $100-2x$, so $A=x(100-2x)$.",
     "parts": [
      {
       "l": "a",
       "q": "Find the value of $x$ that gives the largest area.",
       "t": "num",
       "a": "25",
       "show": "x=25"
      },
      {
       "l": "b",
       "q": "Find the largest area.",
       "t": "num",
       "a": "1250",
       "show": "1250\\text{ m}^2"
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
   "note": "<div class=\"kp\">These questions are at the level of the exam-style questions in the Topic 14b revision booklet.</div>",
   "examples": [],
   "qs": [
    {
     "n": 16,
     "stem": "A curve has equation $y=x^3-6x^2+9x+1$.",
     "calc": false,
     "hint": "$\\dfrac{dy}{dx}=3x^2-12x+9=3(x-1)(x-3)$.",
     "parts": [
      {
       "l": "a",
       "q": "Find the coordinates of the stationary points. Type each point as (x, y), separated by commas.",
       "t": "points",
       "a": [
        "(1,5)",
        "(3,1)"
       ],
       "show": "(1,\\,5),\\ (3,\\,1)",
       "marks": 4
      },
      {
       "l": "b",
       "q": "What is the nature of the point $(1,\\,5)$?",
       "t": "choice",
       "a": 0,
       "show": "(1,\\,5)\\text{ max}",
       "hint": "$\\dfrac{d^2y}{dx^2}=6x-12$.",
       "opts": [
        "maximum",
        "minimum"
       ],
       "marks": 2
      },
      {
       "l": "b",
       "q": "What is the nature of the point $(3,\\,1)$?",
       "t": "choice",
       "a": 1,
       "show": "(3,\\,1)\\text{ min}",
       "opts": [
        "maximum",
        "minimum"
       ]
      },
      {
       "l": "c",
       "q": "Find the equation of the tangent to the curve at the point where $x=2$. Type an equation, e.g. y = 2x + 3.",
       "t": "eqn",
       "a": "y=-3x+9",
       "show": "y=-3x+9",
       "marks": 3,
       "through": [
        2,
        3
       ]
      }
     ]
    },
    {
     "n": 17,
     "stem": "A curve has equation $y=\\ln(3x-2)$, $x>\\tfrac23$.",
     "calc": false,
     "hint": "$\\dfrac{dy}{dx}=\\dfrac{3}{3x-2}$.",
     "parts": [
      {
       "l": "a",
       "q": "The value of $x$ increases at 0.6 units per second. Find the rate of change of $y$ when $x=2$.",
       "t": "num",
       "a": "0.45",
       "show": "0.45",
       "hint": "$\\dfrac{dy}{dt}=\\dfrac{3}{4}\\times0.6$.",
       "marks": 3
      },
      {
       "l": "b",
       "q": "Find the equation of the normal to the curve at the point where $x=1$. Type an equation, e.g. y = 2x + 3.",
       "t": "eqn",
       "a": "x+3y=1",
       "show": "x+3y=1",
       "hint": "At $x=1$: $y=\\ln1=0$ and the gradient is 3, so the normal has gradient $-\\tfrac13$.",
       "marks": 3,
       "through": [
        1,
        0
       ]
      }
     ]
    },
    {
     "n": 18,
     "stem": "A closed cylinder has radius $r$ cm and height $h$ cm. Its volume is $250\\pi$ cm³.",
     "calc": false,
     "hint": "$\\pi r^2h=250\\pi$, so $h=\\dfrac{250}{r^2}$. The surface is two circles and a curved side.",
     "parts": [
      {
       "l": "a",
       "q": "Show that the total surface area is $S=2\\pi r^2+\\dfrac{500\\pi}{r}$.",
       "t": "self",
       "show": "$S=2\\pi r^2+2\\pi rh=2\\pi r^2+2\\pi r\\times\\dfrac{250}{r^2}=2\\pi r^2+\\dfrac{500\\pi}{r}$.",
       "marks": 2
      },
      {
       "l": "b",
       "q": "Find the value of $r$ for which $S$ is a minimum.",
       "t": "num",
       "a": "5",
       "show": "r=5",
       "hint": "$\\dfrac{dS}{dr}=4\\pi r-\\dfrac{500\\pi}{r^2}=0$, so $r^3=125$.",
       "marks": 3
      },
      {
       "l": "c",
       "q": "Find the exact minimum surface area.",
       "t": "num",
       "a": "150pi",
       "show": "150\\pi\\text{ cm}^2",
       "exact": true,
       "marks": 2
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
  "pi",
  "frac",
  "br",
  "ge"
 ]
};
const GRAPHS = {

};
