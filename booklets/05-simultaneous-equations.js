/* 0606 Simultaneous equations booklet: generated from the booklet spec */
const WORKSHEET = {
 "id": "05",
 "pdf": "pdfs/0606-05-simultaneous-equations.pdf",
 "course": "Additional Mathematics 0606",
 "topic": "Simultaneous equations",
 "num": "5",
 "sections": [
  {
   "id": "linear",
   "tab": "Warm-up",
   "num": "1",
   "title": "Warm-up: two linear equations",
   "note": "<div class=\"kp\">Make the coefficients of one letter match, then add or subtract to eliminate it (elimination). Or make one letter the subject and substitute it into the other equation (substitution).</div>",
   "examples": [
    {
     "q": "Solve the simultaneous equations <span class=\"eqs\"><span>$2x+y=11$</span><span>$x-y=1$</span></span>",
     "rows": [
      [
       "3x=12 \\;\\Rightarrow\\; x=4",
       "add: the $y$ terms cancel"
      ],
      [
       "4-y=1 \\;\\Rightarrow\\; y=3",
       "substitute back"
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 1,
     "stem": "Solve each pair of simultaneous equations. Type each solution as a point (x, y), separated by commas, e.g. (3, 4), (−4, −3).",
     "calc": false,
     "hint": "Add or subtract the equations to eliminate one letter (multiply first if the coefficients do not match), then substitute back. Give the answer as $(x,\\ y)$.",
     "parts": [
      {
       "l": "a",
       "q": "<span class=\"eqs\"><span>$x+y=10$</span><span>$x-y=4$</span></span>",
       "t": "points",
       "a": [
        "(7,3)"
       ],
       "show": "x=7,\\ y=3"
      },
      {
       "l": "b",
       "q": "<span class=\"eqs\"><span>$2x+3y=12$</span><span>$x-y=1$</span></span>",
       "t": "points",
       "a": [
        "(3,2)"
       ],
       "show": "x=3,\\ y=2",
       "hint": "From the second equation, $x=y+1$. Substitute it into the first."
      },
      {
       "l": "c",
       "q": "<span class=\"eqs\"><span>$3x-2y=7$</span><span>$5x+4y=8$</span></span>",
       "t": "points",
       "a": [
        "(2,-1/2)"
       ],
       "show": "x=2,\\ y=-\\tfrac12",
       "hint": "Double the first equation to get $6x-4y=14$, then add."
      }
     ]
    }
   ]
  },
  {
   "id": "nonlinear",
   "tab": "Linear and non-linear",
   "num": "2",
   "title": "One linear and one non-linear equation",
   "note": "<div class=\"kp\"><b>1</b> Make $x$ or $y$ the subject of the <b>linear</b> equation. <b>2</b> Substitute into the other equation and solve the quadratic. <b>3</b> Find each matching value from the linear equation. <b>4</b> Give the answers in pairs.</div>",
   "examples": [
    {
     "q": "Solve the simultaneous equations <span class=\"eqs\"><span>$y=x+1$</span><span>$x^2+y^2=25$</span></span>",
     "rows": [
      [
       "x^2+(x+1)^2=25 \\;\\Rightarrow\\; 2x^2+2x-24=0",
       "substitute"
      ],
      [
       "x^2+x-12=0 \\;\\Rightarrow\\; (x+4)(x-3)=0 \\;\\Rightarrow\\; x=3 \\text{ or } -4",
       ""
      ],
      [
       "y=4 \\text{ or } -3 \\;\\Rightarrow\\; (3,\\,4),\\ (-4,\\,-3)",
       "use the linear equation for $y$"
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 2,
     "stem": "Solve each pair of simultaneous equations. Type each solution as a point (x, y), separated by commas, e.g. (3, 4), (−4, −3).",
     "calc": false,
     "hint": "Substitute the linear equation into the other one, solve the quadratic, then find each $y$ from the LINEAR equation.",
     "parts": [
      {
       "l": "a",
       "q": "<span class=\"eqs\"><span>$y=2x$</span><span>$x^2+y^2=20$</span></span>",
       "t": "points",
       "a": [
        "(2,4)",
        "(-2,-4)"
       ],
       "show": "(2,\\,4),\\ (-2,\\,-4)",
       "hint": "$x^2+4x^2=20$, so $x^2=4$."
      },
      {
       "l": "b",
       "q": "<span class=\"eqs\"><span>$y=x-1$</span><span>$y=x^2-3x+2$</span></span>",
       "t": "points",
       "a": [
        "(1,0)",
        "(3,2)"
       ],
       "show": "(1,\\,0),\\ (3,\\,2)",
       "hint": "$x-1=x^2-3x+2 \\Rightarrow x^2-4x+3=0$."
      },
      {
       "l": "c",
       "q": "<span class=\"eqs\"><span>$x+y=5$</span><span>$xy=6$</span></span>",
       "t": "points",
       "a": [
        "(2,3)",
        "(3,2)"
       ],
       "show": "(2,\\,3),\\ (3,\\,2)",
       "hint": "$y=5-x$, so $x(5-x)=6$."
      },
      {
       "l": "d",
       "q": "<span class=\"eqs\"><span>$y=3-x$</span><span>$x^2+xy+y^2=7$</span></span>",
       "t": "points",
       "a": [
        "(1,2)",
        "(2,1)"
       ],
       "show": "(1,\\,2),\\ (2,\\,1)",
       "hint": "Substitute $y=3-x$ into every $y$, expand carefully: you should get $x^2-3x+2=0$."
      },
      {
       "l": "e",
       "q": "<span class=\"eqs\"><span>$2x+y=7$</span><span>$x^2+y^2=10$</span></span>",
       "t": "points",
       "a": [
        "(3,1)",
        "(13/5,9/5)"
       ],
       "show": "(3,\\,1),\\ \\left(\\tfrac{13}{5},\\,\\tfrac95\\right)",
       "hint": "$y=7-2x$, so $x^2+(7-2x)^2=10 \\Rightarrow 5x^2-28x+39=0$."
      }
     ]
    }
   ]
  },
  {
   "id": "intersect",
   "tab": "Lengths and midpoints",
   "num": "3",
   "title": "Where a line meets a curve",
   "note": "<div class=\"kp\">Solving the equations simultaneously gives the points where the line meets the curve. For points $A(x_1,y_1)$ and $B(x_2,y_2)$:</div><div class=\"dm laws\">$\\displaystyle \\text{midpoint}=\\left(\\frac{x_1+x_2}{2},\\ \\frac{y_1+y_2}{2}\\right)$ $\\displaystyle AB=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$</div>",
   "examples": [
    {
     "q": "The line $y=2x-3$ meets the curve $y=x^2-4x+5$ at $A$ and $B$. Find the length of $AB$ and the midpoint of $AB$.",
     "rows": [
      [
       "x^2-4x+5=2x-3 \\;\\Rightarrow\\; x^2-6x+8=0 \\;\\Rightarrow\\; x=2,\\ 4",
       ""
      ],
      [
       "A(2,\\,1),\\ B(4,\\,5)",
       "$y$ from the line"
      ],
      [
       "AB=\\sqrt{2^2+4^2}=\\sqrt{20}=2\\sqrt5",
       ""
      ],
      [
       "\\text{Midpoint }(3,\\,3)",
       ""
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 3,
     "stem": "The line $y=x+2$ meets the curve $y=x^2-4$ at $A$ and $B$.",
     "calc": false,
     "hint": "Set $x^2-4=x+2$ and solve. Then use the distance and midpoint formulas.",
     "parts": [
      {
       "l": "a",
       "q": "Find the coordinates of $A$ and $B$. Type each solution as a point (x, y), separated by commas, e.g. (3, 4), (−4, −3).",
       "t": "points",
       "a": [
        "(3,5)",
        "(-2,0)"
       ],
       "show": "(3,\\,5),\\ (-2,\\,0)"
      },
      {
       "l": "b",
       "q": "Find the exact length of $AB$.",
       "t": "num",
       "a": "5sqrt(2)",
       "show": "5\\sqrt2",
       "hint": "$AB=\\sqrt{5^2+5^2}=\\sqrt{50}$. Type a root like 5sqrt2 or 5√2.",
       "exact": true
      },
      {
       "l": "c",
       "q": "Find the coordinates of the midpoint of $AB$.",
       "t": "point",
       "a": "(1/2,5/2)",
       "show": "\\left(\\tfrac12,\\,\\tfrac52\\right)"
      }
     ]
    },
    {
     "n": 4,
     "stem": "The line $x+2y=5$ meets the curve $x^2+y^2=10$ at $A$ and $B$.",
     "calc": false,
     "hint": "Make $x$ the subject of the line: $x=5-2y$. Substitute and solve for $y$ first.",
     "parts": [
      {
       "l": "a",
       "q": "Find the coordinates of $A$ and $B$. Type each solution as a point (x, y), separated by commas, e.g. (3, 4), (−4, −3).",
       "t": "points",
       "a": [
        "(3,1)",
        "(-1,3)"
       ],
       "show": "(3,\\,1),\\ (-1,\\,3)",
       "hint": "$(5-2y)^2+y^2=10 \\Rightarrow 5y^2-20y+15=0 \\Rightarrow y^2-4y+3=0$."
      },
      {
       "l": "b",
       "q": "Find the exact length of $AB$.",
       "t": "num",
       "a": "2sqrt(5)",
       "show": "2\\sqrt5",
       "hint": "$AB=\\sqrt{4^2+2^2}=\\sqrt{20}$.",
       "exact": true
      },
      {
       "l": "c",
       "q": "Find the coordinates of the midpoint of $AB$.",
       "t": "point",
       "a": "(1,2)",
       "show": "(1,\\,2)"
      }
     ]
    }
   ]
  },
  {
   "id": "exam",
   "tab": "Exam style",
   "num": "4",
   "title": "Exam style",
   "note": "<div class=\"kp\">These questions are at the level of the exam-style questions in the Topic 5 revision booklet.</div>",
   "examples": [],
   "qs": [
    {
     "n": 5,
     "stem": null,
     "calc": false,
     "hint": "Make $x$ the subject of the linear equation: $x=y+2$. Substitute into every $x$ and expand carefully.",
     "parts": [
      {
       "l": "",
       "q": "Solve the simultaneous equations <span class=\"eqs\"><span>$x-y=2$</span><span>$x^2+y^2-xy=7$</span></span>Type each solution as a point (x, y), separated by commas, e.g. (3, 4), (−4, −3).",
       "t": "points",
       "a": [
        "(3,1)",
        "(-1,-3)"
       ],
       "show": "(3,\\,1),\\ (-1,\\,-3)",
       "marks": 5
      }
     ]
    },
    {
     "n": 6,
     "stem": "The line $y=2x+1$ meets the curve $xy=6$ at the points $A$ and $B$.",
     "calc": false,
     "hint": "Substitute $y=2x+1$ into $xy=6$: $x(2x+1)=6$.",
     "parts": [
      {
       "l": "a",
       "q": "Find the coordinates of $A$ and $B$. Type each solution as a point (x, y), separated by commas, e.g. (3, 4), (−4, −3).",
       "t": "points",
       "a": [
        "(3/2,4)",
        "(-2,-3)"
       ],
       "show": "\\left(\\tfrac32,\\,4\\right),\\ (-2,\\,-3)",
       "marks": 4
      },
      {
       "l": "b",
       "q": "Find the length of $AB$, giving your answer in the form $\\dfrac{a\\sqrt5}{2}$.",
       "t": "num",
       "a": "7sqrt(5)/2",
       "show": "\\dfrac{7\\sqrt5}{2}",
       "hint": "The differences are $\\tfrac72$ and 7. $AB^2=\\tfrac{49}{4}+49=\\tfrac{245}{4}$, and $245=49\\times5$.",
       "exact": true,
       "marks": 2
      }
     ]
    },
    {
     "n": 7,
     "stem": null,
     "calc": false,
     "hint": "Substitute $y=3x-5$ into every $y$. You should reach $7x^2-25x+18=0$.",
     "parts": [
      {
       "l": "",
       "q": "Solve the simultaneous equations <span class=\"eqs\"><span>$y=3x-5$</span><span>$x^2-xy+y^2=7$</span></span>Type each solution as a point (x, y), separated by commas, e.g. (3, 4), (−4, −3).",
       "t": "points",
       "a": [
        "(1,-2)",
        "(18/7,19/7)"
       ],
       "show": "(1,\\,-2),\\ \\left(\\tfrac{18}{7},\\,\\tfrac{19}{7}\\right)",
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
