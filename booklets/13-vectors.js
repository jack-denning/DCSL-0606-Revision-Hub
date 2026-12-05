/* 0606 Vectors in two dimensions booklet: generated from the booklet spec */
const WORKSHEET = {
 "id": "13",
 "pdf": "pdfs/0606-13-vectors.pdf",
 "course": "Additional Mathematics 0606",
 "topic": "Vectors in two dimensions",
 "num": "13",
 "sections": [
  {
   "id": "basics",
   "tab": "Warm-up",
   "num": "1",
   "title": "Warm-up: working with vectors",
   "note": "<div class=\"kp\">A vector can be written as $x\\mathbf{i}+y\\mathbf{j}$ or as a column $\\begin{pmatrix}x\\\\y\\end{pmatrix}$. Add, subtract and multiply by a number component by component.</div><div class=\"dm laws\">$\\displaystyle |x\\mathbf{i}+y\\mathbf{j}|=\\sqrt{x^2+y^2}$ $\\displaystyle \\text{unit vector in the direction of }\\mathbf{a}=\\frac{\\mathbf{a}}{|\\mathbf{a}|}$</div>",
   "examples": [
    {
     "q": "For $\\mathbf{a}=3\\mathbf{i}-4\\mathbf{j}$, find $|\\mathbf{a}|$ and the unit vector in the direction of $\\mathbf{a}$.",
     "rows": [
      [
       "|\\mathbf{a}|=\\sqrt{3^2+(-4)^2}=5",
       ""
      ],
      [
       "\\frac{1}{5}(3\\mathbf{i}-4\\mathbf{j})=0.6\\mathbf{i}-0.8\\mathbf{j}",
       "divide by the magnitude"
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 1,
     "stem": "$\\mathbf{a}=2\\mathbf{i}+3\\mathbf{j}$ and $\\mathbf{b}=4\\mathbf{i}-\\mathbf{j}$. Type vectors like 3i − 4j.",
     "calc": false,
     "hint": "Work with the $\\mathbf{i}$ parts and the $\\mathbf{j}$ parts separately.",
     "parts": [
      {
       "l": "a",
       "q": "Find $\\mathbf{a}+\\mathbf{b}$.",
       "t": "vec",
       "a": "6i+2j",
       "show": "6\\mathbf{i}+2\\mathbf{j}"
      },
      {
       "l": "b",
       "q": "Find $3\\mathbf{a}-2\\mathbf{b}$.",
       "t": "vec",
       "a": "-2i+11j",
       "show": "-2\\mathbf{i}+11\\mathbf{j}",
       "hint": "$3\\mathbf{a}=6\\mathbf{i}+9\\mathbf{j}$ and $2\\mathbf{b}=8\\mathbf{i}-2\\mathbf{j}$."
      },
      {
       "l": "c",
       "q": "Find the exact value of $|\\mathbf{b}|$.",
       "t": "num",
       "a": "sqrt(17)",
       "show": "\\sqrt{17}",
       "exact": true
      }
     ]
    },
    {
     "n": 2,
     "stem": "Find the magnitude of each vector and the unit vector in its direction. Type vectors like 3i − 4j.",
     "calc": false,
     "hint": "Magnitude: $\\sqrt{x^2+y^2}$. Unit vector: divide both components by the magnitude.",
     "parts": [
      {
       "l": "a",
       "q": "$6\\mathbf{i}+8\\mathbf{j}$: magnitude",
       "t": "num",
       "a": "10",
       "show": "10,\\ 0.6\\mathbf{i}+0.8\\mathbf{j}"
      },
      {
       "l": "a",
       "q": "$6\\mathbf{i}+8\\mathbf{j}$: unit vector",
       "t": "vec",
       "a": "0.6i+0.8j",
       "show": ""
      },
      {
       "l": "b",
       "q": "$-5\\mathbf{i}+12\\mathbf{j}$: magnitude",
       "t": "num",
       "a": "13",
       "show": "13,\\ \\tfrac{1}{13}(-5\\mathbf{i}+12\\mathbf{j})"
      },
      {
       "l": "b",
       "q": "$-5\\mathbf{i}+12\\mathbf{j}$: unit vector",
       "t": "vec",
       "a": "(-5i+12j)/13",
       "show": "",
       "hint": "Type it as (-5i + 12j)/13."
      }
     ]
    },
    {
     "n": 3,
     "stem": "Find the vector of magnitude 15 in the direction of $3\\mathbf{i}-4\\mathbf{j}$. Type vectors like 3i − 4j.",
     "calc": false,
     "hint": "The unit vector is $\\tfrac15(3\\mathbf{i}-4\\mathbf{j})$. Multiply it by 15.",
     "parts": [
      {
       "l": "",
       "q": "",
       "t": "vec",
       "a": "9i-12j",
       "show": "9\\mathbf{i}-12\\mathbf{j}"
      }
     ]
    }
   ]
  },
  {
   "id": "position",
   "tab": "Position vectors",
   "num": "2",
   "title": "Position vectors",
   "note": "<div class=\"kp\">The position vector of a point $A$ is $\\overrightarrow{OA}=\\mathbf{a}$, the vector from the origin to $A$. To go from $A$ to $B$:</div><div class=\"dm\">$\\displaystyle \\overrightarrow{AB}=\\mathbf{b}-\\mathbf{a}$</div><div class=\"kp\">The distance $AB$ is $|\\overrightarrow{AB}|$. To find a point part of the way along $AB$, start at $A$ and add a fraction of $\\overrightarrow{AB}$.</div>",
   "examples": [
    {
     "q": "$A$ and $B$ have position vectors $2\\mathbf{i}+5\\mathbf{j}$ and $7\\mathbf{i}-7\\mathbf{j}$. Find $\\overrightarrow{AB}$ and the distance $AB$.",
     "rows": [
      [
       "\\overrightarrow{AB}=(7\\mathbf{i}-7\\mathbf{j})-(2\\mathbf{i}+5\\mathbf{j})=5\\mathbf{i}-12\\mathbf{j}",
       "$\\mathbf{b}-\\mathbf{a}$"
      ],
      [
       "AB=\\sqrt{5^2+12^2}=13",
       ""
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 4,
     "stem": "$\\overrightarrow{OA}=3\\mathbf{i}+2\\mathbf{j}$ and $\\overrightarrow{OB}=7\\mathbf{i}-\\mathbf{j}$. Type vectors like 3i − 4j.",
     "calc": false,
     "hint": "$\\overrightarrow{AB}=\\overrightarrow{OB}-\\overrightarrow{OA}$.",
     "parts": [
      {
       "l": "a",
       "q": "Find $\\overrightarrow{AB}$.",
       "t": "vec",
       "a": "4i-3j",
       "show": "4\\mathbf{i}-3\\mathbf{j}"
      },
      {
       "l": "b",
       "q": "Find $|\\overrightarrow{AB}|$.",
       "t": "num",
       "a": "5",
       "show": "5"
      },
      {
       "l": "c",
       "q": "Find the unit vector in the direction of $\\overrightarrow{AB}$.",
       "t": "vec",
       "a": "0.8i-0.6j",
       "show": "0.8\\mathbf{i}-0.6\\mathbf{j}"
      },
      {
       "l": "d",
       "q": "Find the position vector of the midpoint of $AB$.",
       "t": "vec",
       "a": "5i+0.5j",
       "show": "5\\mathbf{i}+0.5\\mathbf{j}",
       "hint": "$\\overrightarrow{OA}+\\tfrac12\\overrightarrow{AB}$, or the average of $\\mathbf{a}$ and $\\mathbf{b}$."
      }
     ]
    },
    {
     "n": 5,
     "stem": "$\\overrightarrow{OA}=\\mathbf{i}+4\\mathbf{j}$ and $\\overrightarrow{OB}=5\\mathbf{i}-2\\mathbf{j}$. The point $P$ lies on $AB$ with $AP:PB=1:3$. Type vectors like 3i − 4j.",
     "calc": false,
     "hint": "$P$ is $\\tfrac14$ of the way from $A$ to $B$: $\\overrightarrow{OP}=\\overrightarrow{OA}+\\tfrac14\\overrightarrow{AB}$.",
     "parts": [
      {
       "l": "",
       "q": "Find the position vector of $P$.",
       "t": "vec",
       "a": "2i+2.5j",
       "show": "2\\mathbf{i}+2.5\\mathbf{j}"
      }
     ]
    }
   ]
  },
  {
   "id": "equal",
   "tab": "Equal and parallel",
   "num": "3",
   "title": "Equal and parallel vectors",
   "note": "<div class=\"kp\">Two vectors are <b>equal</b> when their $\\mathbf{i}$ components are equal and their $\\mathbf{j}$ components are equal. They are <b>parallel</b> when one is a multiple of the other: $\\mathbf{a}=k\\mathbf{b}$.</div>",
   "examples": [
    {
     "q": "Find $\\lambda$ and $\\mu$ such that $\\lambda(2\\mathbf{i}+\\mathbf{j})+\\mu(\\mathbf{i}-3\\mathbf{j})=8\\mathbf{i}-3\\mathbf{j}$.",
     "rows": [
      [
       "\\mathbf{i}:\\ 2\\lambda+\\mu=8 \\qquad \\mathbf{j}:\\ \\lambda-3\\mu=-3",
       "compare components"
      ],
      [
       "\\mu=8-2\\lambda \\;\\Rightarrow\\; \\lambda-24+6\\lambda=-3 \\;\\Rightarrow\\; \\lambda=3",
       ""
      ],
      [
       "\\mu=2",
       ""
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 6,
     "stem": "The vector $p\\mathbf{i}+6\\mathbf{j}$ is parallel to $2\\mathbf{i}+3\\mathbf{j}$.",
     "calc": false,
     "hint": "The $\\mathbf{j}$ component has been multiplied by 2, so the $\\mathbf{i}$ component must be too.",
     "parts": [
      {
       "l": "",
       "q": "Find $p$.",
       "t": "num",
       "a": "4",
       "show": "p=4"
      }
     ]
    },
    {
     "n": 7,
     "stem": "$(2p+1)\\mathbf{i}+3\\mathbf{j}=7\\mathbf{i}+(q-1)\\mathbf{j}$.",
     "calc": false,
     "hint": "Compare the $\\mathbf{i}$ components, then the $\\mathbf{j}$ components.",
     "parts": [
      {
       "l": "a",
       "q": "Find $p$.",
       "t": "num",
       "a": "3",
       "show": "p=3"
      },
      {
       "l": "b",
       "q": "Find $q$.",
       "t": "num",
       "a": "4",
       "show": "q=4"
      }
     ]
    },
    {
     "n": 8,
     "stem": "$\\lambda(\\mathbf{i}+2\\mathbf{j})+\\mu(3\\mathbf{i}-\\mathbf{j})=11\\mathbf{i}+\\mathbf{j}$.",
     "calc": false,
     "hint": "$\\mathbf{i}$: $\\lambda+3\\mu=11$. $\\mathbf{j}$: $2\\lambda-\\mu=1$. Solve them simultaneously.",
     "parts": [
      {
       "l": "a",
       "q": "Find $\\lambda$.",
       "t": "num",
       "a": "2",
       "show": "\\lambda=2"
      },
      {
       "l": "b",
       "q": "Find $\\mu$.",
       "t": "num",
       "a": "3",
       "show": "\\mu=3"
      }
     ]
    },
    {
     "n": 9,
     "stem": "$|k\\mathbf{i}+12\\mathbf{j}|=13$.",
     "calc": false,
     "hint": "$k^2+144=169$.",
     "parts": [
      {
       "l": "",
       "q": "Find the possible values of $k$.",
       "t": "list",
       "a": [
        "5",
        "-5"
       ],
       "show": "k=\\pm5",
       "letter": "k"
      }
     ]
    }
   ]
  },
  {
   "id": "geometry",
   "tab": "Vector geometry",
   "num": "4",
   "title": "Vector geometry",
   "note": "<div class=\"kp\">Write every vector as a route through points you know. If $\\overrightarrow{OA}=\\mathbf{a}$ and $\\overrightarrow{OB}=\\mathbf{b}$, then $\\overrightarrow{AB}=\\mathbf{b}-\\mathbf{a}$.</div><div class=\"kp\">If $P$ is on $AB$ with $AP:PB=m:n$, then $\\overrightarrow{AP}=\\dfrac{m}{m+n}\\overrightarrow{AB}$. Points $A$, $B$, $C$ are <b>collinear</b> if $\\overrightarrow{AC}$ is a multiple of $\\overrightarrow{AB}$.</div>",
   "examples": [
    {
     "q": "$\\overrightarrow{OA}=\\mathbf{a}$ and $\\overrightarrow{OB}=\\mathbf{b}$. $M$ is the midpoint of $AB$. Find $\\overrightarrow{OM}$.",
     "rows": [
      [
       "\\overrightarrow{OM}=\\overrightarrow{OA}+\\tfrac12\\overrightarrow{AB}=\\mathbf{a}+\\tfrac12(\\mathbf{b}-\\mathbf{a})",
       "go to $A$, then halfway to $B$"
      ],
      [
       "=\\tfrac12\\mathbf{a}+\\tfrac12\\mathbf{b}",
       ""
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 10,
     "stem": "$\\overrightarrow{OA}=\\mathbf{a}$ and $\\overrightarrow{OB}=\\mathbf{b}$. The point $P$ lies on $AB$ with $AP:PB=2:1$. Find, in terms of $\\mathbf{a}$ and $\\mathbf{b}$: Type your answer in terms of a and b, e.g. b − a or (a + b)/2.",
     "calc": false,
     "hint": "$\\overrightarrow{AP}=\\tfrac23\\overrightarrow{AB}$. Then $\\overrightarrow{OP}=\\overrightarrow{OA}+\\overrightarrow{AP}$.",
     "parts": [
      {
       "l": "a",
       "q": "$\\overrightarrow{AB}$",
       "t": "expr",
       "a": "b-a",
       "show": "\\mathbf{b}-\\mathbf{a}",
       "vars": [
        "a",
        "b"
       ]
      },
      {
       "l": "b",
       "q": "$\\overrightarrow{AP}$",
       "t": "expr",
       "a": "2/3(b-a)",
       "show": "\\tfrac23(\\mathbf{b}-\\mathbf{a})",
       "vars": [
        "a",
        "b"
       ]
      },
      {
       "l": "c",
       "q": "$\\overrightarrow{OP}$",
       "t": "expr",
       "a": "a/3+2b/3",
       "show": "\\tfrac13\\mathbf{a}+\\tfrac23\\mathbf{b}",
       "vars": [
        "a",
        "b"
       ]
      }
     ]
    },
    {
     "n": 11,
     "stem": "$OABC$ is a parallelogram with $\\overrightarrow{OA}=\\mathbf{a}$ and $\\overrightarrow{OC}=\\mathbf{b}$. $M$ is the midpoint of $AB$. Find, in terms of $\\mathbf{a}$ and $\\mathbf{b}$: Type your answer in terms of a and b, e.g. b − a or (a + b)/2.",
     "calc": false,
     "hint": "In a parallelogram, $\\overrightarrow{AB}=\\overrightarrow{OC}=\\mathbf{b}$.",
     "parts": [
      {
       "l": "a",
       "q": "$\\overrightarrow{OB}$",
       "t": "expr",
       "a": "a+b",
       "show": "\\mathbf{a}+\\mathbf{b}",
       "vars": [
        "a",
        "b"
       ]
      },
      {
       "l": "b",
       "q": "$\\overrightarrow{OM}$",
       "t": "expr",
       "a": "a+b/2",
       "show": "\\mathbf{a}+\\tfrac12\\mathbf{b}",
       "vars": [
        "a",
        "b"
       ]
      },
      {
       "l": "c",
       "q": "$\\overrightarrow{CM}$",
       "t": "expr",
       "a": "a-b/2",
       "show": "\\mathbf{a}-\\tfrac12\\mathbf{b}",
       "hint": "$\\overrightarrow{CM}=\\overrightarrow{OM}-\\overrightarrow{OC}$.",
       "vars": [
        "a",
        "b"
       ]
      }
     ]
    },
    {
     "n": 12,
     "stem": "$\\overrightarrow{OA}=\\mathbf{a}$, $\\overrightarrow{OB}=\\mathbf{b}$ and $\\overrightarrow{OC}=3\\mathbf{b}-2\\mathbf{a}$.",
     "calc": false,
     "hint": "Find $\\overrightarrow{AB}$ and $\\overrightarrow{AC}$ and compare them.",
     "parts": [
      {
       "l": "",
       "q": "Show that $A$, $B$ and $C$ are collinear.",
       "t": "self",
       "show": "$\\overrightarrow{AB}=\\mathbf{b}-\\mathbf{a}$ and $\\overrightarrow{AC}=3\\mathbf{b}-2\\mathbf{a}-\\mathbf{a}=3(\\mathbf{b}-\\mathbf{a})=3\\overrightarrow{AB}$. So $AC$ is parallel to $AB$, and they share the point $A$: $A$, $B$, $C$ are collinear."
      }
     ]
    }
   ]
  },
  {
   "id": "velocity",
   "tab": "Velocity",
   "num": "5",
   "title": "Velocity and position",
   "note": "<div class=\"kp\">Speed is the magnitude of the velocity. An object that starts at position $\\mathbf{r}_0$ and moves with constant velocity $\\mathbf{v}$ is at</div><div class=\"dm\">$\\displaystyle \\mathbf{r}=\\mathbf{r}_0+t\\mathbf{v}$</div><div class=\"kp\">after time $t$. To give a velocity with a given speed in a given direction, multiply the unit vector in that direction by the speed.</div>",
   "examples": [
    {
     "q": "A boat starts at $(2\\mathbf{i}+3\\mathbf{j})$ km and moves with velocity $(4\\mathbf{i}-3\\mathbf{j})$ km/h. Find its speed and its position after 2 hours.",
     "rows": [
      [
       "\\text{speed}=\\sqrt{4^2+3^2}=5\\text{ km/h}",
       ""
      ],
      [
       "\\mathbf{r}=(2\\mathbf{i}+3\\mathbf{j})+2(4\\mathbf{i}-3\\mathbf{j})=10\\mathbf{i}-3\\mathbf{j}",
       ""
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 13,
     "stem": "A particle starts at the point with position vector $(-3\\mathbf{i}+5\\mathbf{j})$ m and moves with constant velocity $(2\\mathbf{i}+\\mathbf{j})$ m/s. Type vectors like 3i − 4j.",
     "calc": false,
     "hint": "Use $\\mathbf{r}=\\mathbf{r}_0+t\\mathbf{v}$.",
     "parts": [
      {
       "l": "a",
       "q": "Find the exact speed of the particle.",
       "t": "num",
       "a": "sqrt(5)",
       "show": "\\sqrt5\\text{ m/s}",
       "exact": true
      },
      {
       "l": "b",
       "q": "Find its position vector after 4 seconds.",
       "t": "vec",
       "a": "5i+9j",
       "show": "5\\mathbf{i}+9\\mathbf{j}"
      },
      {
       "l": "c",
       "q": "Find the time when the particle is directly north of the origin (on the $\\mathbf{j}$ axis).",
       "t": "num",
       "a": "1.5",
       "show": "t=1.5\\text{ s}",
       "hint": "The $\\mathbf{i}$ component, $-3+2t$, must be 0."
      }
     ]
    },
    {
     "n": 14,
     "stem": "A particle moves with speed 26 m/s in the direction of $5\\mathbf{i}+12\\mathbf{j}$. Type vectors like 3i − 4j.",
     "calc": false,
     "hint": "$|5\\mathbf{i}+12\\mathbf{j}|=13$, so the unit vector is $\\tfrac{1}{13}(5\\mathbf{i}+12\\mathbf{j})$. Multiply by 26.",
     "parts": [
      {
       "l": "",
       "q": "Find its velocity vector.",
       "t": "vec",
       "a": "10i+24j",
       "show": "(10\\mathbf{i}+24\\mathbf{j})\\text{ m/s}"
      }
     ]
    },
    {
     "n": 15,
     "stem": "At noon, ship $A$ is at $(6\\mathbf{i}+2\\mathbf{j})$ km and moves with velocity $(3\\mathbf{i}+4\\mathbf{j})$ km/h. At the same time, ship $B$ is at $(-4\\mathbf{i}+12\\mathbf{j})$ km and moves with velocity $(8\\mathbf{i}-\\mathbf{j})$ km/h. Type vectors like 3i − 4j.",
     "calc": false,
     "hint": "After $t$ hours: $A$ is at $(6+3t)\\mathbf{i}+(2+4t)\\mathbf{j}$ and $B$ is at $(-4+8t)\\mathbf{i}+(12-t)\\mathbf{j}$. Make both components equal.",
     "parts": [
      {
       "l": "a",
       "q": "Find the speed of ship $A$.",
       "t": "num",
       "a": "5",
       "show": "5\\text{ km/h}"
      },
      {
       "l": "b",
       "q": "The ships collide. Find how many hours after noon this happens.",
       "t": "num",
       "a": "2",
       "show": "t=2"
      },
      {
       "l": "c",
       "q": "Find the position vector of the point where they collide.",
       "t": "vec",
       "a": "12i+10j",
       "show": "12\\mathbf{i}+10\\mathbf{j}"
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
   "note": "<div class=\"kp\">These questions are at the level of the exam-style questions in the Topic 13 revision booklet.</div>",
   "examples": [],
   "qs": [
    {
     "n": 16,
     "stem": "Relative to an origin $O$, $\\overrightarrow{OA}=2\\mathbf{i}+7\\mathbf{j}$ and $\\overrightarrow{OB}=10\\mathbf{i}+\\mathbf{j}$. Type vectors like 3i − 4j.",
     "calc": true,
     "hint": "$\\overrightarrow{AB}=8\\mathbf{i}-6\\mathbf{j}$, which has magnitude 10.",
     "parts": [
      {
       "l": "a",
       "q": "Find the unit vector in the direction of $\\overrightarrow{AB}$.",
       "t": "vec",
       "a": "0.8i-0.6j",
       "show": "0.8\\mathbf{i}-0.6\\mathbf{j}",
       "marks": 2
      },
      {
       "l": "b",
       "q": "The point $C$ lies on $AB$ such that $AC:CB=1:3$. Find the position vector of $C$.",
       "t": "vec",
       "a": "4i+5.5j",
       "show": "4\\mathbf{i}+5.5\\mathbf{j}",
       "marks": 2
      },
      {
       "l": "c",
       "q": "Find $|\\overrightarrow{OC}|$.",
       "t": "num",
       "a": "sqrt(46.25)",
       "show": "6.80",
       "marks": 1
      }
     ]
    },
    {
     "n": 17,
     "stem": "$\\overrightarrow{OA}=\\mathbf{a}$ and $\\overrightarrow{OB}=\\mathbf{b}$. $P$ is the midpoint of $OA$, and $Q$ lies on $AB$ with $AQ:QB=1:2$. Type your answer in terms of a and b, e.g. b − a or (a + b)/2.",
     "calc": false,
     "hint": "$\\overrightarrow{OQ}=\\mathbf{a}+\\tfrac13(\\mathbf{b}-\\mathbf{a})$ and $\\overrightarrow{OP}=\\tfrac12\\mathbf{a}$.",
     "parts": [
      {
       "l": "a",
       "q": "Find $\\overrightarrow{OQ}$ in terms of $\\mathbf{a}$ and $\\mathbf{b}$.",
       "t": "expr",
       "a": "2a/3+b/3",
       "show": "\\tfrac23\\mathbf{a}+\\tfrac13\\mathbf{b}",
       "vars": [
        "a",
        "b"
       ],
       "marks": 2
      },
      {
       "l": "b",
       "q": "Find $\\overrightarrow{PQ}$ in terms of $\\mathbf{a}$ and $\\mathbf{b}$.",
       "t": "expr",
       "a": "a/6+b/3",
       "show": "\\tfrac16\\mathbf{a}+\\tfrac13\\mathbf{b}",
       "hint": "$\\overrightarrow{PQ}=\\overrightarrow{OQ}-\\overrightarrow{OP}$.",
       "vars": [
        "a",
        "b"
       ],
       "marks": 2
      },
      {
       "l": "c",
       "q": "Show that $PQ$ is parallel to $\\mathbf{a}+2\\mathbf{b}$.",
       "t": "self",
       "show": "$\\overrightarrow{PQ}=\\tfrac16\\mathbf{a}+\\tfrac13\\mathbf{b}=\\tfrac16(\\mathbf{a}+2\\mathbf{b})$, a multiple of $\\mathbf{a}+2\\mathbf{b}$, so they are parallel.",
       "marks": 1
      }
     ]
    },
    {
     "n": 18,
     "stem": "At 10:00, ship $P$ is at $(-8\\mathbf{i}+4\\mathbf{j})$ km and ship $Q$ is at $(10\\mathbf{i}-2\\mathbf{j})$ km. $P$ moves with velocity $(6\\mathbf{i}+2\\mathbf{j})$ km/h and $Q$ moves with velocity $(-3\\mathbf{i}+5\\mathbf{j})$ km/h.",
     "calc": true,
     "hint": "After $t$ hours, $\\overrightarrow{PQ}=(18-9t)\\mathbf{i}+(-6+3t)\\mathbf{j}$.",
     "parts": [
      {
       "l": "a",
       "q": "Find the distance between the ships at 11:00.",
       "t": "num",
       "a": "sqrt(90)",
       "show": "\\sqrt{90}=9.49\\text{ km}",
       "hint": "At $t=1$, $\\overrightarrow{PQ}=9\\mathbf{i}-3\\mathbf{j}$.",
       "marks": 3
      },
      {
       "l": "b",
       "q": "Find the time, in hours after 10:00, at which the ships meet.",
       "t": "num",
       "a": "2",
       "show": "t=2\\ (12{:}00)",
       "marks": 2
      },
      {
       "l": "c",
       "q": "Find the position vector of the point where they meet. Type vectors like 3i − 4j.",
       "t": "vec",
       "a": "4i+8j",
       "show": "4\\mathbf{i}+8\\mathbf{j}",
       "marks": 1
      }
     ]
    }
   ]
  }
 ],
 "keys": [
  "i",
  "j",
  "a",
  "b",
  "sqrt",
  "frac",
  "br"
 ]
};
const GRAPHS = {

};
