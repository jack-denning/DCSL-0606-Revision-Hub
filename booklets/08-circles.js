/* 0606 Coordinate geometry of the circle booklet: generated from the booklet spec */
const WORKSHEET = {
 "id": "08",
 "pdf": "pdfs/0606-08-circles.pdf",
 "course": "Additional Mathematics 0606",
 "topic": "Coordinate geometry of the circle",
 "num": "8",
 "sections": [
  {
   "id": "equation",
   "tab": "Warm-up",
   "num": "1",
   "title": "Warm-up: the equation of a circle",
   "note": "<div class=\"kp\">The circle with centre $(a,\\,b)$ and radius $r$ has equation</div><div class=\"dm\">$\\displaystyle (x-a)^2+(y-b)^2=r^2$</div><div class=\"kp\">Watch the signs: $(x+3)^2$ means $a=-3$. The number on the right is $r^2$, not $r$.</div>",
   "examples": [
    {
     "q": "Write down the centre and radius of the circle $(x+3)^2+(y-1)^2=20$.",
     "rows": [
      [
       "(x-(-3))^2+(y-1)^2=20 \\;\\Rightarrow\\; \\text{centre }(-3,\\,1)",
       "change the signs"
      ],
      [
       "r=\\sqrt{20}=2\\sqrt5",
       "square root the right-hand side"
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 1,
     "stem": "Write down the equation of each circle. Type the equation, e.g. (x − 2)^2 + (y + 1)^2 = 25.",
     "calc": false,
     "hint": "Put the centre and radius into $(x-a)^2+(y-b)^2=r^2$. Square the radius.",
     "parts": [
      {
       "l": "a",
       "q": "centre $(2,\\,5)$, radius 3",
       "t": "eqn",
       "a": "(x-2)^2+(y-5)^2=9",
       "show": "(x-2)^2+(y-5)^2=9"
      },
      {
       "l": "b",
       "q": "centre $(-1,\\,4)$, radius 6",
       "t": "eqn",
       "a": "(x+1)^2+(y-4)^2=36",
       "show": "(x+1)^2+(y-4)^2=36"
      },
      {
       "l": "c",
       "q": "centre $(0,\\,-3)$, radius $\\sqrt7$",
       "t": "eqn",
       "a": "x^2+(y+3)^2=7",
       "show": "x^2+(y+3)^2=7"
      }
     ]
    },
    {
     "n": 2,
     "stem": "Write down the centre and the radius of each circle.",
     "calc": false,
     "hint": "Compare with $(x-a)^2+(y-b)^2=r^2$: change the signs inside the brackets for the centre, and square root the right-hand side for the radius.",
     "parts": [
      {
       "l": "a",
       "q": "$(x-3)^2+(y+2)^2=16$: centre",
       "t": "point",
       "a": "(3,-2)",
       "show": "\\text{centre }(3,\\,-2)"
      },
      {
       "l": "a",
       "q": "$(x-3)^2+(y+2)^2=16$: radius",
       "t": "num",
       "a": "4",
       "show": "r=4"
      },
      {
       "l": "b",
       "q": "$(x+5)^2+y^2=20$: centre",
       "t": "point",
       "a": "(-5,0)",
       "show": "\\text{centre }(-5,\\,0)"
      },
      {
       "l": "b",
       "q": "$(x+5)^2+y^2=20$: radius",
       "t": "num",
       "a": "2sqrt(5)",
       "show": "r=2\\sqrt5",
       "hint": "$r=\\sqrt{20}$. Type it as sqrt20 or 2√5.",
       "exact": true
      }
     ]
    }
   ]
  },
  {
   "id": "expanded",
   "tab": "Completing the square",
   "num": "2",
   "title": "Circles in expanded form",
   "note": "<div class=\"kp\">To find the centre and radius of $x^2+y^2+2gx+2fy+c=0$, complete the square in $x$ and in $y$. You can also use the result</div><div class=\"dm\">$\\displaystyle \\text{centre }(-g,\\,-f), \\qquad r=\\sqrt{g^2+f^2-c}$</div><div class=\"kp\">If $x^2$ and $y^2$ have a coefficient other than 1, divide the whole equation by it first.</div>",
   "examples": [
    {
     "q": "Find the centre and radius of $x^2+y^2-6x+4y-12=0$.",
     "rows": [
      [
       "(x-3)^2-9+(y+2)^2-4-12=0",
       "complete the square twice"
      ],
      [
       "(x-3)^2+(y+2)^2=25",
       ""
      ],
      [
       "\\text{centre }(3,\\,-2),\\quad r=5",
       ""
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 3,
     "stem": "Find the centre and the radius of each circle.",
     "calc": false,
     "hint": "Complete the square: $x^2+2gx=(x+g)^2-g^2$, and the same for $y$. Move the numbers to the right-hand side.",
     "parts": [
      {
       "l": "a",
       "q": "$x^2+y^2-4x-10y+20=0$: centre",
       "t": "point",
       "a": "(2,5)",
       "show": "(2,\\,5)"
      },
      {
       "l": "a",
       "q": "$x^2+y^2-4x-10y+20=0$: radius",
       "t": "num",
       "a": "3",
       "show": "r=3",
       "hint": "$(x-2)^2+(y-5)^2=4+25-20$."
      },
      {
       "l": "b",
       "q": "$x^2+y^2+8x-6y=0$: centre",
       "t": "point",
       "a": "(-4,3)",
       "show": "(-4,\\,3)"
      },
      {
       "l": "b",
       "q": "$x^2+y^2+8x-6y=0$: radius",
       "t": "num",
       "a": "5",
       "show": "r=5"
      },
      {
       "l": "c",
       "q": "$x^2+y^2+2x+12y+21=0$: centre",
       "t": "point",
       "a": "(-1,-6)",
       "show": "(-1,\\,-6)"
      },
      {
       "l": "c",
       "q": "$x^2+y^2+2x+12y+21=0$: radius",
       "t": "num",
       "a": "4",
       "show": "r=4",
       "hint": "$(x+1)^2+(y+6)^2=1+36-21$."
      },
      {
       "l": "d",
       "q": "$2x^2+2y^2-8x+4y-8=0$: centre",
       "t": "point",
       "a": "(2,-1)",
       "show": "(2,\\,-1)",
       "hint": "Divide by 2 first: $x^2+y^2-4x+2y-4=0$."
      },
      {
       "l": "d",
       "q": "$2x^2+2y^2-8x+4y-8=0$: radius",
       "t": "num",
       "a": "3",
       "show": "r=3"
      }
     ]
    },
    {
     "n": 4,
     "stem": "The circle $x^2+y^2-6x+2y+k=0$ has radius 4.",
     "calc": false,
     "hint": "Complete the square: $(x-3)^2+(y+1)^2=10-k$. This must equal $4^2$.",
     "parts": [
      {
       "l": "",
       "q": "Find the value of $k$.",
       "t": "num",
       "a": "-6",
       "show": "k=-6"
      }
     ]
    }
   ]
  },
  {
   "id": "points",
   "tab": "Circles from points",
   "num": "3",
   "title": "Finding a circle from points",
   "note": "<div class=\"kp\">You need the centre and the radius. Useful facts:</div><div class=\"kp\"><b>1</b> The centre of a circle is the midpoint of any diameter. <b>2</b> The radius is the distance from the centre to any point on the circle. <b>3</b> The angle in a semicircle is a right angle, so if $\\angle ABC=90^\\circ$ then $AC$ is a diameter.</div><div class=\"kp\">A point is inside, on or outside the circle when its distance from the centre is less than, equal to or more than $r$.</div>",
   "examples": [
    {
     "q": "$A(1,\\,2)$ and $B(7,\\,10)$ are the ends of a diameter of a circle. Find the equation of the circle.",
     "rows": [
      [
       "\\text{centre}=\\left(\\frac{1+7}{2},\\ \\frac{2+10}{2}\\right)=(4,\\,6)",
       "midpoint of the diameter"
      ],
      [
       "r^2=(7-4)^2+(10-6)^2=25",
       "centre to $B$"
      ],
      [
       "(x-4)^2+(y-6)^2=25",
       ""
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 5,
     "stem": "Find the equation of each circle. Type the equation, e.g. (x − 2)^2 + (y + 1)^2 = 25.",
     "calc": false,
     "hint": "Find the centre first, then $r^2$ as the squared distance from the centre to a point on the circle.",
     "parts": [
      {
       "l": "a",
       "q": "$A(-3,\\,1)$ and $B(5,\\,7)$ are the ends of a diameter",
       "t": "eqn",
       "a": "(x-1)^2+(y-4)^2=25",
       "show": "(x-1)^2+(y-4)^2=25"
      },
      {
       "l": "b",
       "q": "centre $(2,\\,-1)$, passing through $(5,\\,3)$",
       "t": "eqn",
       "a": "(x-2)^2+(y+1)^2=25",
       "show": "(x-2)^2+(y+1)^2=25"
      },
      {
       "l": "c",
       "q": "centre $(-2,\\,3)$, passing through the origin",
       "t": "eqn",
       "a": "(x+2)^2+(y-3)^2=13",
       "show": "(x+2)^2+(y-3)^2=13"
      }
     ]
    },
    {
     "n": 6,
     "stem": "A circle has equation $(x-1)^2+(y+2)^2=20$. Is each point inside, on or outside the circle?",
     "calc": false,
     "hint": "Substitute the point into $(x-1)^2+(y+2)^2$ and compare the answer with 20.",
     "parts": [
      {
       "l": "a",
       "q": "$(5,\\,0)$",
       "t": "choice",
       "a": 1,
       "opts": [
        "inside the circle",
        "on the circle",
        "outside the circle"
       ]
      },
      {
       "l": "b",
       "q": "$(3,\\,1)$",
       "t": "choice",
       "a": 0,
       "opts": [
        "inside the circle",
        "on the circle",
        "outside the circle"
       ]
      },
      {
       "l": "c",
       "q": "$(-4,\\,-1)$",
       "t": "choice",
       "a": 2,
       "opts": [
        "inside the circle",
        "on the circle",
        "outside the circle"
       ]
      }
     ]
    },
    {
     "n": 7,
     "stem": "The points $A(1,\\,1)$, $B(7,\\,1)$ and $C(1,\\,9)$ lie on a circle.",
     "calc": false,
     "hint": "$AB$ is horizontal and $AC$ is vertical. The angle in a semicircle is $90^\\circ$, so $BC$ is a diameter.",
     "parts": [
      {
       "l": "a",
       "q": "Show that angle $BAC$ is a right angle.",
       "t": "self",
       "show": "$AB$ is horizontal ($y=1$ at both ends) and $AC$ is vertical ($x=1$ at both ends), so they are perpendicular: angle $BAC=90^\\circ$."
      },
      {
       "l": "b",
       "q": "Find the equation of the circle. Type the equation, e.g. (x − 2)^2 + (y + 1)^2 = 25.",
       "t": "eqn",
       "a": "(x-4)^2+(y-5)^2=25",
       "show": "(x-4)^2+(y-5)^2=25",
       "hint": "$BC$ is a diameter, so the centre is the midpoint of $BC$, $(4,\\,5)$."
      }
     ]
    }
   ]
  },
  {
   "id": "tangent",
   "tab": "Tangents and normals",
   "num": "4",
   "title": "Tangents and normals",
   "note": "<div class=\"kp\">The tangent at a point $P$ on a circle is perpendicular to the radius $CP$. The normal at $P$ is the line $CP$ itself, so it passes through the centre.</div><div class=\"dm\">$\\displaystyle m_{\\text{tangent}}=-\\frac{1}{m_{CP}}$</div><div class=\"kp\">The length of a tangent from an outside point $T$ is $\\sqrt{CT^2-r^2}$ (Pythagoras).</div>",
   "examples": [
    {
     "q": "Find the equation of the tangent to $(x-2)^2+(y-1)^2=25$ at the point $P(5,\\,5)$.",
     "rows": [
      [
       "m_{CP}=\\frac{5-1}{5-2}=\\frac43",
       "centre $C(2,\\,1)$"
      ],
      [
       "m_{\\text{tangent}}=-\\frac34",
       "perpendicular"
      ],
      [
       "y-5=-\\tfrac34(x-5) \\;\\Rightarrow\\; 3x+4y=35",
       ""
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 8,
     "stem": "Find the equation of the tangent to each circle at the given point. Type an equation, e.g. y = 2x + 3.",
     "calc": false,
     "hint": "Find the gradient of the radius from the centre to the point. The tangent has gradient $-1/m$ and goes through the point.",
     "parts": [
      {
       "l": "a",
       "q": "$(x-1)^2+(y-2)^2=10$ at $(4,\\,3)$",
       "t": "eqn",
       "a": "y=-3x+15",
       "show": "y=-3x+15",
       "through": [
        4,
        3
       ]
      },
      {
       "l": "b",
       "q": "$x^2+y^2=25$ at $(-3,\\,4)$",
       "t": "eqn",
       "a": "3x-4y+25=0",
       "show": "3x-4y+25=0",
       "hint": "The centre is the origin. $m_{CP}=-\\tfrac43$, so the tangent has gradient $\\tfrac34$.",
       "through": [
        -3,
        4
       ]
      },
      {
       "l": "c",
       "q": "$x^2+y^2-4x+6y-12=0$ at $(5,\\,1)$",
       "t": "eqn",
       "a": "3x+4y=19",
       "show": "3x+4y=19",
       "hint": "The centre is $(2,\\,-3)$. $m_{CP}=\\tfrac43$.",
       "through": [
        5,
        1
       ]
      }
     ]
    },
    {
     "n": 9,
     "stem": "Find the equation of the normal to the circle $(x-1)^2+(y-2)^2=10$ at the point $(4,\\,3)$. Type an equation, e.g. y = 2x + 3.",
     "calc": false,
     "hint": "The normal goes through the point and the centre $(1,\\,2)$.",
     "parts": [
      {
       "l": "",
       "q": "",
       "t": "eqn",
       "a": "x-3y+5=0",
       "show": "x-3y+5=0",
       "through": [
        4,
        3
       ]
      }
     ]
    },
    {
     "n": 10,
     "stem": "The point $T(8,\\,5)$ lies outside the circle $(x-2)^2+(y-3)^2=4$. A tangent from $T$ touches the circle at $P$.",
     "calc": false,
     "hint": "Triangle $CPT$ has a right angle at $P$. $CT^2=6^2+2^2$ and $CP=2$.",
     "parts": [
      {
       "l": "",
       "q": "Find the length $TP$.",
       "t": "num",
       "a": "6",
       "show": "TP=6"
      }
     ]
    }
   ]
  },
  {
   "id": "meet",
   "tab": "Lines and circles",
   "num": "5",
   "title": "Where lines and circles meet",
   "note": "<div class=\"kp\">Substitute the line into the circle to get a quadratic. Its discriminant tells you how they meet: $b^2-4ac>0$ two points, $b^2-4ac=0$ the line is a tangent, $b^2-4ac<0$ they do not meet.</div><div class=\"kp\">Two circles with centres $d$ apart and radii $r_1$, $r_2$: they touch when $d=r_1+r_2$ (outside each other) or $d=|r_1-r_2|$ (one inside the other); they meet twice when $|r_1-r_2|<d<r_1+r_2$.</div>",
   "examples": [
    {
     "q": "Find where the line $y=x+1$ meets the circle $x^2+y^2=13$.",
     "rows": [
      [
       "x^2+(x+1)^2=13 \\;\\Rightarrow\\; 2x^2+2x-12=0",
       "substitute"
      ],
      [
       "x^2+x-6=0 \\;\\Rightarrow\\; x=2 \\text{ or } -3",
       ""
      ],
      [
       "(2,\\,3),\\ (-3,\\,-2)",
       "$y$ from the line"
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 11,
     "stem": "Find where each line meets the circle. Type each point as (x, y), separated by commas.",
     "calc": false,
     "hint": "Make $y$ the subject of the line, substitute into the circle and solve the quadratic.",
     "parts": [
      {
       "l": "a",
       "q": "$y=2x$ and $x^2+y^2=20$",
       "t": "points",
       "a": [
        "(2,4)",
        "(-2,-4)"
       ],
       "show": "(2,\\,4),\\ (-2,\\,-4)"
      },
      {
       "l": "b",
       "q": "$x+y=7$ and $(x-2)^2+(y-1)^2=8$",
       "t": "points",
       "a": [
        "(4,3)"
       ],
       "show": "(4,\\,3)",
       "hint": "$(x-2)^2+(6-x)^2=8$ gives $x^2-8x+16=0$."
      },
      {
       "l": "b",
       "q": "What does your answer to (b) tell you about the line $x+y=7$?",
       "t": "choice",
       "a": 1,
       "opts": [
        "it cuts the circle twice",
        "it is a tangent to the circle",
        "it misses the circle"
       ]
      }
     ]
    },
    {
     "n": 12,
     "stem": "The line $y=x+c$ is a tangent to the circle $x^2+y^2=8$.",
     "calc": false,
     "hint": "Substitute: $2x^2+2cx+c^2-8=0$. For a tangent, $b^2-4ac=0$.",
     "parts": [
      {
       "l": "",
       "q": "Find the possible values of $c$.",
       "t": "list",
       "a": [
        "4",
        "-4"
       ],
       "show": "c=\\pm4",
       "letter": "c"
      }
     ]
    },
    {
     "n": 13,
     "stem": "For each pair of circles, decide how they meet.",
     "calc": false,
     "hint": "Find the distance $d$ between the centres and compare it with $r_1+r_2$ and $|r_1-r_2|$.",
     "parts": [
      {
       "l": "a",
       "q": "$(x-1)^2+(y-2)^2=9$ and $(x-7)^2+(y-10)^2=49$",
       "t": "choice",
       "a": 1,
       "hint": "$d=\\sqrt{6^2+8^2}=10=3+7$.",
       "opts": [
        "meet at two points",
        "touch at one point",
        "do not meet"
       ]
      },
      {
       "l": "b",
       "q": "$x^2+y^2=4$ and $(x-3)^2+y^2=4$",
       "t": "choice",
       "a": 0,
       "hint": "$d=3$, and $0<3<2+2$.",
       "opts": [
        "meet at two points",
        "touch at one point",
        "do not meet"
       ]
      },
      {
       "l": "c",
       "q": "$x^2+y^2=36$ and $(x-1)^2+(y-1)^2=1$",
       "t": "choice",
       "a": 2,
       "hint": "$d=\\sqrt2$, which is less than $6-1$: the small circle is inside the big one.",
       "opts": [
        "meet at two points",
        "touch at one point",
        "do not meet"
       ]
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
   "note": "<div class=\"kp\">These questions are at the level of the exam-style questions in the Topic 8 revision booklet.</div>",
   "examples": [],
   "qs": [
    {
     "n": 14,
     "stem": "The points $A(-1,\\,3)$ and $B(5,\\,7)$ are the ends of a diameter of a circle.",
     "calc": false,
     "hint": "The centre is the midpoint of $AB$, $(2,\\,5)$.",
     "parts": [
      {
       "l": "a",
       "q": "Find the equation of the circle. Type the equation, e.g. (x − 2)^2 + (y + 1)^2 = 25.",
       "t": "eqn",
       "a": "(x-2)^2+(y-5)^2=13",
       "show": "(x-2)^2+(y-5)^2=13",
       "marks": 3
      },
      {
       "l": "b",
       "q": "Find the equation of the tangent to the circle at $B$. Type an equation, e.g. y = 2x + 3.",
       "t": "eqn",
       "a": "3x+2y=29",
       "show": "3x+2y=29",
       "hint": "$m_{CB}=\\tfrac23$, so the tangent has gradient $-\\tfrac32$.",
       "marks": 3,
       "through": [
        5,
        7
       ]
      },
      {
       "l": "c",
       "q": "The tangent meets the $x$-axis at $T$. Find the exact length of $BT$.",
       "t": "num",
       "a": "7sqrt(13)/3",
       "show": "\\dfrac{7\\sqrt{13}}{3}",
       "hint": "$T=\\left(\\tfrac{29}{3},\\,0\\right)$. $BT^2=\\left(\\tfrac{14}{3}\\right)^2+7^2=\\tfrac{637}{9}$, and $637=49\\times13$.",
       "exact": true,
       "marks": 2
      }
     ]
    },
    {
     "n": 15,
     "stem": "The circle $C$ has equation $x^2+y^2-8x-4y+11=0$.",
     "calc": false,
     "hint": "Complete the square in $x$ and $y$.",
     "parts": [
      {
       "l": "a",
       "q": "Find the centre of $C$.",
       "t": "point",
       "a": "(4,2)",
       "show": "(4,\\,2)",
       "marks": 2
      },
      {
       "l": "a",
       "q": "Find the radius of $C$.",
       "t": "num",
       "a": "3",
       "show": "r=3"
      },
      {
       "l": "b",
       "q": "The line $y=x+k$ is a tangent to $C$. Find the exact possible values of $k$.",
       "t": "list",
       "a": [
        "-2+3sqrt(2)",
        "-2-3sqrt(2)"
       ],
       "show": "k=-2\\pm3\\sqrt2",
       "hint": "Substitute $y=x+k$: $2x^2+(2k-12)x+k^2-4k+11=0$. Set $b^2-4ac=0$ and simplify to $k^2+4k-14=0$.",
       "exact": true,
       "letter": "k",
       "marks": 5
      }
     ]
    },
    {
     "n": 16,
     "stem": "The line $y=x+3$ meets the circle $(x-1)^2+(y-2)^2=10$ at the points $A$ and $B$.",
     "calc": false,
     "hint": "Substitute $y=x+3$: $(x-1)^2+(x+1)^2=10$.",
     "parts": [
      {
       "l": "a",
       "q": "Find the coordinates of $A$ and $B$. Type each point as (x, y), separated by commas.",
       "t": "points",
       "a": [
        "(2,5)",
        "(-2,1)"
       ],
       "show": "(2,\\,5),\\ (-2,\\,1)",
       "marks": 4
      },
      {
       "l": "b",
       "q": "Find the exact length of the chord $AB$.",
       "t": "num",
       "a": "4sqrt(2)",
       "show": "4\\sqrt2",
       "exact": true,
       "marks": 2
      },
      {
       "l": "c",
       "q": "Show that the perpendicular bisector of $AB$ passes through the centre of the circle.",
       "t": "self",
       "show": "The midpoint of $AB$ is $(0,\\,3)$ and $m_{AB}=1$, so the perpendicular bisector is $y=-x+3$. At the centre $(1,\\,2)$: $-1+3=2$, so the centre lies on it.",
       "marks": 3
      }
     ]
    }
   ]
  }
 ]
};
const GRAPHS = {

};
