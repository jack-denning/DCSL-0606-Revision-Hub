/* 0606 Trigonometry booklet: generated from the booklet spec */
const WORKSHEET = {
 "id": "10",
 "pdf": "pdfs/0606-10-trigonometry.pdf",
 "course": "Additional Mathematics 0606",
 "topic": "Trigonometry",
 "num": "10",
 "sections": [
  {
   "id": "exact",
   "tab": "Exact values",
   "num": "1",
   "title": "Warm-up: exact values and CAST",
   "note": "<div class=\"kp\">Learn these exact values:</div><div class=\"dm laws\">$\\displaystyle \\sin30^\\circ=\\tfrac12,\\ \\ \\sin45^\\circ=\\tfrac{\\sqrt2}{2},\\ \\ \\sin60^\\circ=\\tfrac{\\sqrt3}{2}$ $\\displaystyle \\cos30^\\circ=\\tfrac{\\sqrt3}{2},\\ \\ \\cos45^\\circ=\\tfrac{\\sqrt2}{2},\\ \\ \\cos60^\\circ=\\tfrac12$ $\\displaystyle \\tan30^\\circ=\\tfrac{1}{\\sqrt3},\\ \\ \\tan45^\\circ=1,\\ \\ \\tan60^\\circ=\\sqrt3$</div><div class=\"kp\"><b>CAST</b> tells you which ratios are positive in each quadrant: All ($0^\\circ$–$90^\\circ$), Sin ($90^\\circ$–$180^\\circ$), Tan ($180^\\circ$–$270^\\circ$), Cos ($270^\\circ$–$360^\\circ$). For any angle, find the acute angle it makes with the $x$-axis, then use CAST for the sign.</div>",
   "examples": [
    {
     "q": "Find the exact value of $\\cos210^\\circ$.",
     "rows": [
      [
       "210^\\circ=180^\\circ+30^\\circ",
       "acute angle $30^\\circ$, third quadrant"
      ],
      [
       "\\cos210^\\circ=-\\cos30^\\circ=-\\frac{\\sqrt3}{2}",
       "only tan is positive there"
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 1,
     "stem": "Find the exact value of each of these.",
     "calc": false,
     "hint": "Find the acute angle with the $x$-axis, use the table, then CAST for the sign. Type roots like sqrt3/2.",
     "parts": [
      {
       "l": "a",
       "q": "$\\sin60^\\circ$",
       "t": "num",
       "a": "sqrt(3)/2",
       "show": "\\tfrac{\\sqrt3}{2}",
       "exact": true
      },
      {
       "l": "b",
       "q": "$\\cos45^\\circ$",
       "t": "num",
       "a": "sqrt(2)/2",
       "show": "\\tfrac{\\sqrt2}{2}",
       "exact": true
      },
      {
       "l": "c",
       "q": "$\\tan30^\\circ$",
       "t": "num",
       "a": "1/sqrt(3)",
       "show": "\\tfrac{1}{\\sqrt3}=\\tfrac{\\sqrt3}{3}",
       "exact": true
      },
      {
       "l": "d",
       "q": "$\\sin150^\\circ$",
       "t": "num",
       "a": "1/2",
       "show": "\\tfrac12",
       "exact": true
      },
      {
       "l": "e",
       "q": "$\\cos120^\\circ$",
       "t": "num",
       "a": "-1/2",
       "show": "-\\tfrac12",
       "hint": "$120^\\circ=180^\\circ-60^\\circ$, in the second quadrant where cos is negative.",
       "exact": true
      },
      {
       "l": "f",
       "q": "$\\tan315^\\circ$",
       "t": "num",
       "a": "-1",
       "show": "-1",
       "hint": "$315^\\circ=360^\\circ-45^\\circ$, in the fourth quadrant where tan is negative.",
       "exact": true
      }
     ]
    },
    {
     "n": 2,
     "stem": "Find the exact value of each of these. The angles are in radians.",
     "calc": false,
     "hint": "$\\tfrac{\\pi}{6}=30^\\circ$, $\\tfrac{\\pi}{4}=45^\\circ$, $\\tfrac{\\pi}{3}=60^\\circ$.",
     "parts": [
      {
       "l": "a",
       "q": "$\\sin\\tfrac{\\pi}{6}$",
       "t": "num",
       "a": "1/2",
       "show": "\\tfrac12",
       "exact": true
      },
      {
       "l": "b",
       "q": "$\\cos\\tfrac{3\\pi}{4}$",
       "t": "num",
       "a": "-sqrt(2)/2",
       "show": "-\\tfrac{\\sqrt2}{2}",
       "hint": "$\\tfrac{3\\pi}{4}=135^\\circ$.",
       "exact": true
      },
      {
       "l": "c",
       "q": "$\\tan\\tfrac{4\\pi}{3}$",
       "t": "num",
       "a": "sqrt(3)",
       "show": "\\sqrt3",
       "hint": "$\\tfrac{4\\pi}{3}=240^\\circ$, in the third quadrant where tan is positive.",
       "exact": true
      }
     ]
    },
    {
     "n": 3,
     "stem": "The angle $\\theta$ is obtuse and $\\sin\\theta=\\tfrac35$.",
     "calc": false,
     "hint": "Draw a right-angled triangle with opposite 3 and hypotenuse 5: the adjacent side is 4. In the second quadrant, cos and tan are negative.",
     "parts": [
      {
       "l": "a",
       "q": "Find the exact value of $\\cos\\theta$.",
       "t": "num",
       "a": "-4/5",
       "show": "-\\tfrac45",
       "exact": true
      },
      {
       "l": "b",
       "q": "Find the exact value of $\\tan\\theta$.",
       "t": "num",
       "a": "-3/4",
       "show": "-\\tfrac34",
       "exact": true
      }
     ]
    }
   ]
  },
  {
   "id": "graphs",
   "tab": "Graphs",
   "num": "2",
   "title": "Graphs of trigonometric functions",
   "note": "<div class=\"kp\">For $y=a\\sin bx+c$ and $y=a\\cos bx+c$ (angles in degrees):</div><div class=\"dm laws\">$\\displaystyle \\text{amplitude}=|a|,\\qquad \\text{period}=\\frac{360^\\circ}{b}$ $\\displaystyle \\text{max}=c+|a|,\\qquad \\text{min}=c-|a|$</div><div class=\"kp\">$y=\\tan bx$ has period $\\dfrac{180^\\circ}{b}$ and no amplitude.</div>",
   "examples": [
    {
     "q": "Describe the graph of $y=3\\sin2x+1$.",
     "rows": [
      [
       "\\text{amplitude }3,\\quad \\text{period }\\frac{360^\\circ}{2}=180^\\circ",
       ""
      ],
      [
       "\\text{max }1+3=4,\\quad \\text{min }1-3=-2",
       "the $+1$ moves it up"
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 4,
     "stem": "Write down the amplitude and the period of each graph.",
     "calc": false,
     "hint": "Amplitude $|a|$. Period $360^\\circ\\div b$.",
     "parts": [
      {
       "l": "a",
       "q": "$y=4\\sin x$: amplitude",
       "t": "num",
       "a": "4",
       "show": "4,\\ 360^\\circ"
      },
      {
       "l": "a",
       "q": "$y=4\\sin x$: period (degrees)",
       "t": "num",
       "a": "360",
       "show": ""
      },
      {
       "l": "b",
       "q": "$y=2\\cos3x$: amplitude",
       "t": "num",
       "a": "2",
       "show": "2,\\ 120^\\circ"
      },
      {
       "l": "b",
       "q": "$y=2\\cos3x$: period (degrees)",
       "t": "num",
       "a": "120",
       "show": ""
      },
      {
       "l": "c",
       "q": "$y=5\\sin\\tfrac{x}{2}$: amplitude",
       "t": "num",
       "a": "5",
       "show": "5,\\ 720^\\circ"
      },
      {
       "l": "c",
       "q": "$y=5\\sin\\tfrac{x}{2}$: period (degrees)",
       "t": "num",
       "a": "720",
       "show": "",
       "hint": "Here $b=\\tfrac12$, so the period is $360^\\circ\\div\\tfrac12$."
      }
     ]
    },
    {
     "n": 5,
     "stem": "Find the maximum and minimum values of each function.",
     "calc": false,
     "hint": "$\\sin$ and $\\cos$ go between $-1$ and 1. Put those values in.",
     "parts": [
      {
       "l": "a",
       "q": "$y=3\\cos2x+1$: maximum",
       "t": "num",
       "a": "4",
       "show": "\\max 4,\\ \\min -2"
      },
      {
       "l": "a",
       "q": "$y=3\\cos2x+1$: minimum",
       "t": "num",
       "a": "-2",
       "show": ""
      },
      {
       "l": "b",
       "q": "$y=5-2\\sin x$: maximum",
       "t": "num",
       "a": "7",
       "show": "\\max 7,\\ \\min 3",
       "hint": "The maximum is when $\\sin x=-1$: $5-2(-1)$."
      },
      {
       "l": "b",
       "q": "$y=5-2\\sin x$: minimum",
       "t": "num",
       "a": "3",
       "show": ""
      }
     ]
    },
    {
     "n": 6,
     "stem": "Plot each graph by placing its key points: where it meets the $x$-axis, and its maximum and minimum points.",
     "calc": false,
     "hint": "Work out the amplitude, period and any vertical shift first. A sine graph starts on its middle line; a cosine graph starts at a maximum.",
     "parts": [
      {
       "l": "a",
       "q": "$y=2\\sin x$ for $0^\\circ\\leqslant x\\leqslant360^\\circ$",
       "t": "graph",
       "show": "\\text{max }(90^\\circ,\\,2),\\ \\text{min }(270^\\circ,\\,-2),\\ \\text{crosses at }0^\\circ,\\,180^\\circ,\\,360^\\circ",
       "g": "a"
      },
      {
       "l": "b",
       "q": "$y=\\cos2x+1$ for $0^\\circ\\leqslant x\\leqslant180^\\circ$",
       "t": "graph",
       "show": "\\text{max }(0,\\,2),\\ (180^\\circ,\\,2),\\ \\text{min }(90^\\circ,\\,0)",
       "g": "b"
      }
     ]
    },
    {
     "n": 7,
     "stem": "The function $y=a\\sin bx+c$ has a maximum value of 5, a minimum value of $-1$ and a period of $120^\\circ$. The constants $a$ and $b$ are positive.",
     "calc": false,
     "hint": "The middle line is halfway between 5 and $-1$. The amplitude is half the distance between them. Period $=360^\\circ\\div b$.",
     "parts": [
      {
       "l": "a",
       "q": "Find $a$.",
       "t": "num",
       "a": "3",
       "show": "a=3"
      },
      {
       "l": "b",
       "q": "Find $b$.",
       "t": "num",
       "a": "3",
       "show": "b=3"
      },
      {
       "l": "c",
       "q": "Find $c$.",
       "t": "num",
       "a": "2",
       "show": "c=2"
      }
     ]
    }
   ]
  },
  {
   "id": "solve",
   "tab": "Solving equations",
   "num": "3",
   "title": "Solving trigonometric equations",
   "note": "<div class=\"kp\">Use your calculator for the first solution $\\alpha$, then find the others in the range:</div><div class=\"dm laws\">$\\displaystyle \\sin x=k:\\ \\ x=\\alpha,\\ 180^\\circ-\\alpha$ $\\displaystyle \\cos x=k:\\ \\ x=\\alpha,\\ 360^\\circ-\\alpha$ $\\displaystyle \\tan x=k:\\ \\ x=\\alpha,\\ \\alpha+180^\\circ$</div><div class=\"kp\">Add or subtract $360^\\circ$ to get any more solutions in the range. In radians, replace $180^\\circ$ with $\\pi$ and $360^\\circ$ with $2\\pi$.</div>",
   "examples": [
    {
     "q": "Solve $\\sin x=0.4$ for $0^\\circ\\leqslant x\\leqslant360^\\circ$.",
     "rows": [
      [
       "\\alpha=\\sin^{-1}0.4=23.6^\\circ",
       "calculator"
      ],
      [
       "x=23.6^\\circ,\\ 180^\\circ-23.6^\\circ=156.4^\\circ",
       "sin is positive in the 1st and 2nd quadrants"
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 8,
     "stem": "Solve each equation for $0^\\circ\\leqslant x\\leqslant360^\\circ$. Separate your answers with commas. Give non-exact answers to 1 decimal place.",
     "calc": true,
     "hint": "Find $\\alpha$ on your calculator, then use $180^\\circ-\\alpha$ (sin), $360^\\circ-\\alpha$ (cos) or $\\alpha+180^\\circ$ (tan). If $\\alpha$ is negative, add $360^\\circ$.",
     "parts": [
      {
       "l": "a",
       "q": "$\\sin x=0.5$",
       "t": "list",
       "a": [
        "30",
        "150"
       ],
       "show": "30^\\circ,\\ 150^\\circ"
      },
      {
       "l": "b",
       "q": "$\\cos x=-0.5$",
       "t": "list",
       "a": [
        "120",
        "240"
       ],
       "show": "120^\\circ,\\ 240^\\circ"
      },
      {
       "l": "c",
       "q": "$\\tan x=2$",
       "t": "list",
       "a": [
        "63.4349",
        "243.4349"
       ],
       "show": "63.4^\\circ,\\ 243.4^\\circ"
      },
      {
       "l": "d",
       "q": "$\\sin x=-0.3$",
       "t": "list",
       "a": [
        "197.4576",
        "342.5424"
       ],
       "show": "197.5^\\circ,\\ 342.5^\\circ",
       "hint": "$\\sin^{-1}(-0.3)=-17.5^\\circ$, which is outside the range. Sin is negative in the 3rd and 4th quadrants: $180^\\circ+17.5^\\circ$ and $360^\\circ-17.5^\\circ$."
      },
      {
       "l": "e",
       "q": "$\\cos x=0.8$",
       "t": "list",
       "a": [
        "36.8699",
        "323.1301"
       ],
       "show": "36.9^\\circ,\\ 323.1^\\circ"
      },
      {
       "l": "f",
       "q": "$3\\tan x+4=0$",
       "t": "list",
       "a": [
        "126.8699",
        "306.8699"
       ],
       "show": "126.9^\\circ,\\ 306.9^\\circ",
       "hint": "$\\tan x=-\\tfrac43$. $\\tan^{-1}\\left(-\\tfrac43\\right)=-53.1^\\circ$; add $180^\\circ$ and $360^\\circ$."
      }
     ]
    },
    {
     "n": 9,
     "stem": "Solve each equation for $0\\leqslant x\\leqslant2\\pi$. Give exact answers where you can, otherwise 3 significant figures. Separate your answers with commas.",
     "calc": true,
     "hint": "Work in radians: the second solution is $\\pi-\\alpha$ (sin), $2\\pi-\\alpha$ (cos) or $\\alpha+\\pi$ (tan).",
     "parts": [
      {
       "l": "a",
       "q": "$\\sin x=\\tfrac{\\sqrt3}{2}$",
       "t": "list",
       "a": [
        "pi/3",
        "2pi/3"
       ],
       "show": "\\tfrac{\\pi}{3},\\ \\tfrac{2\\pi}{3}",
       "exact": true
      },
      {
       "l": "b",
       "q": "$\\cos x=0.6$",
       "t": "list",
       "a": [
        "0.9273",
        "5.3559"
       ],
       "show": "0.927,\\ 5.36"
      },
      {
       "l": "c",
       "q": "$\\tan x=-1$",
       "t": "list",
       "a": [
        "3pi/4",
        "7pi/4"
       ],
       "show": "\\tfrac{3\\pi}{4},\\ \\tfrac{7\\pi}{4}",
       "exact": true
      }
     ]
    }
   ]
  },
  {
   "id": "multiple",
   "tab": "Multiple angles",
   "num": "4",
   "title": "Equations with multiple angles",
   "note": "<div class=\"kp\">For $\\sin2x=k$ with $0^\\circ\\leqslant x\\leqslant360^\\circ$: <b>1</b> change the range, $0^\\circ\\leqslant2x\\leqslant720^\\circ$. <b>2</b> Solve for $2x$ in the new range. <b>3</b> Divide every answer by 2.</div><div class=\"kp\">For $\\sin(x+30^\\circ)=k$: change the range to $30^\\circ\\leqslant x+30^\\circ\\leqslant390^\\circ$, solve, then subtract $30^\\circ$.</div>",
   "examples": [
    {
     "q": "Solve $\\sin2x=0.5$ for $0^\\circ\\leqslant x\\leqslant360^\\circ$.",
     "rows": [
      [
       "0^\\circ\\leqslant2x\\leqslant720^\\circ",
       "new range"
      ],
      [
       "2x=30^\\circ,\\ 150^\\circ,\\ 390^\\circ,\\ 510^\\circ",
       "add $360^\\circ$ to each"
      ],
      [
       "x=15^\\circ,\\ 75^\\circ,\\ 195^\\circ,\\ 255^\\circ",
       "divide by 2"
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 10,
     "stem": "Solve each equation in the given range. Separate your answers with commas. Give non-exact answers to 1 decimal place.",
     "calc": true,
     "hint": "Change the range first, solve for the whole angle, then undo (divide, or subtract the constant).",
     "parts": [
      {
       "l": "a",
       "q": "$\\cos2x=0.5$, $\\ 0^\\circ\\leqslant x\\leqslant180^\\circ$",
       "t": "list",
       "a": [
        "30",
        "150"
       ],
       "show": "30^\\circ,\\ 150^\\circ"
      },
      {
       "l": "b",
       "q": "$\\tan3x=1$, $\\ 0^\\circ\\leqslant x\\leqslant180^\\circ$",
       "t": "list",
       "a": [
        "15",
        "75",
        "135"
       ],
       "show": "15^\\circ,\\ 75^\\circ,\\ 135^\\circ",
       "hint": "$0^\\circ\\leqslant3x\\leqslant540^\\circ$, so $3x=45^\\circ,\\ 225^\\circ,\\ 405^\\circ$."
      },
      {
       "l": "c",
       "q": "$\\sin(x+30^\\circ)=0.5$, $\\ 0^\\circ\\leqslant x\\leqslant360^\\circ$",
       "t": "list",
       "a": [
        "0",
        "120",
        "360"
       ],
       "show": "0^\\circ,\\ 120^\\circ,\\ 360^\\circ",
       "hint": "$30^\\circ\\leqslant x+30^\\circ\\leqslant390^\\circ$, so $x+30^\\circ=30^\\circ,\\ 150^\\circ,\\ 390^\\circ$."
      },
      {
       "l": "d",
       "q": "$\\cos(x-20^\\circ)=-0.5$, $\\ 0^\\circ\\leqslant x\\leqslant360^\\circ$",
       "t": "list",
       "a": [
        "140",
        "260"
       ],
       "show": "140^\\circ,\\ 260^\\circ"
      },
      {
       "l": "e",
       "q": "$\\sin2x=-0.6$, $\\ 0^\\circ\\leqslant x\\leqslant180^\\circ$",
       "t": "list",
       "a": [
        "108.4349",
        "161.5651"
       ],
       "show": "108.4^\\circ,\\ 161.6^\\circ",
       "hint": "$2x=216.9^\\circ$ or $323.1^\\circ$ in the range $0^\\circ$ to $360^\\circ$."
      }
     ]
    },
    {
     "n": 11,
     "stem": "Solve each equation, giving exact answers in radians. Separate your answers with commas.",
     "calc": false,
     "hint": "Change the range first. $\\sin^{-1}\\tfrac{\\sqrt3}{2}=\\tfrac{\\pi}{3}$ and $\\cos^{-1}0=\\tfrac{\\pi}{2}$.",
     "parts": [
      {
       "l": "a",
       "q": "$\\sin2x=\\tfrac{\\sqrt3}{2}$, $\\ 0\\leqslant x\\leqslant\\pi$",
       "t": "list",
       "a": [
        "pi/6",
        "pi/3"
       ],
       "show": "\\tfrac{\\pi}{6},\\ \\tfrac{\\pi}{3}",
       "exact": true
      },
      {
       "l": "b",
       "q": "$\\cos\\left(x+\\tfrac{\\pi}{4}\\right)=0$, $\\ 0\\leqslant x\\leqslant2\\pi$",
       "t": "list",
       "a": [
        "pi/4",
        "5pi/4"
       ],
       "show": "\\tfrac{\\pi}{4},\\ \\tfrac{5\\pi}{4}",
       "hint": "$x+\\tfrac{\\pi}{4}$ runs from $\\tfrac{\\pi}{4}$ to $\\tfrac{9\\pi}{4}$. Cos is 0 at $\\tfrac{\\pi}{2}$ and $\\tfrac{3\\pi}{2}$.",
       "exact": true
      }
     ]
    }
   ]
  },
  {
   "id": "identities",
   "tab": "Identities",
   "num": "5",
   "title": "Identities and proofs",
   "note": "<div class=\"dm laws\">$\\displaystyle \\tan x=\\frac{\\sin x}{\\cos x}, \\qquad \\sin^2x+\\cos^2x=1$ $\\displaystyle \\sec x=\\frac{1}{\\cos x},\\qquad \\operatorname{cosec}x=\\frac{1}{\\sin x}$ $\\displaystyle \\cot x=\\frac{1}{\\tan x}$ $\\displaystyle 1+\\tan^2x=\\sec^2x$ $\\displaystyle 1+\\cot^2x=\\operatorname{cosec}^2x$</div><div class=\"kp\">To prove an identity, start with the more complicated side and change it, one step at a time, into the other side. Writing everything in $\\sin$ and $\\cos$ often helps.</div>",
   "examples": [
    {
     "q": "Prove that $\\dfrac{1-\\cos^2x}{\\sin x\\cos x}=\\tan x$.",
     "rows": [
      [
       "\\frac{1-\\cos^2x}{\\sin x\\cos x}=\\frac{\\sin^2x}{\\sin x\\cos x}",
       "$1-\\cos^2x=\\sin^2x$"
      ],
      [
       "=\\frac{\\sin x}{\\cos x}=\\tan x",
       "cancel one sin"
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 12,
     "stem": "Simplify each expression. Type trig functions like cos x or tan x.",
     "calc": false,
     "hint": "Write everything in terms of $\\sin x$ and $\\cos x$, then use $\\sin^2x+\\cos^2x=1$.",
     "parts": [
      {
       "l": "a",
       "q": "$\\dfrac{\\sin x}{\\tan x}$",
       "t": "expr",
       "a": "cos(x)",
       "show": "\\cos x",
       "dom": [
        0.2,
        1.4
       ]
      },
      {
       "l": "b",
       "q": "$\\sec^2x-\\tan^2x$",
       "t": "expr",
       "a": "1",
       "show": "1",
       "hint": "$1+\\tan^2x=\\sec^2x$.",
       "dom": [
        0.2,
        1.4
       ]
      },
      {
       "l": "c",
       "q": "$\\cos x\\tan x$",
       "t": "expr",
       "a": "sin(x)",
       "show": "\\sin x",
       "dom": [
        0.2,
        1.4
       ]
      },
      {
       "l": "d",
       "q": "$(1+\\tan^2x)\\cos^2x$",
       "t": "expr",
       "a": "1",
       "show": "1",
       "dom": [
        0.2,
        1.4
       ]
      },
      {
       "l": "e",
       "q": "$\\dfrac{1}{\\sin^2x}-1$",
       "t": "expr",
       "a": "cot(x)^2",
       "show": "\\cot^2x",
       "hint": "$\\dfrac{1}{\\sin^2x}=\\operatorname{cosec}^2x$, and $\\operatorname{cosec}^2x-1=\\cot^2x$. Type it as cot^2 x.",
       "dom": [
        0.2,
        1.4
       ]
      },
      {
       "l": "f",
       "q": "$\\dfrac{\\cos^2x}{1-\\sin x}$",
       "t": "expr",
       "a": "1+sin(x)",
       "show": "1+\\sin x",
       "hint": "$\\cos^2x=1-\\sin^2x=(1-\\sin x)(1+\\sin x)$.",
       "dom": [
        0.2,
        1.4
       ]
      }
     ]
    },
    {
     "n": 13,
     "stem": "Prove each identity.",
     "calc": false,
     "hint": "Start with the left-hand side. Expand or combine fractions, then use $\\sin^2x+\\cos^2x=1$.",
     "parts": [
      {
       "l": "a",
       "q": "$(\\sin x+\\cos x)^2\\equiv1+2\\sin x\\cos x$",
       "t": "self",
       "show": "$(\\sin x+\\cos x)^2=\\sin^2x+2\\sin x\\cos x+\\cos^2x=1+2\\sin x\\cos x$, since $\\sin^2x+\\cos^2x=1$."
      },
      {
       "l": "b",
       "q": "$\\tan x+\\cot x\\equiv\\sec x\\operatorname{cosec}x$",
       "t": "self",
       "show": "$\\tan x+\\cot x=\\dfrac{\\sin x}{\\cos x}+\\dfrac{\\cos x}{\\sin x}=\\dfrac{\\sin^2x+\\cos^2x}{\\sin x\\cos x}=\\dfrac{1}{\\sin x\\cos x}=\\sec x\\operatorname{cosec}x$.",
       "hint": "Write both as fractions in $\\sin$ and $\\cos$ and use a common denominator."
      },
      {
       "l": "c",
       "q": "$\\sec x-\\cos x\\equiv\\sin x\\tan x$",
       "t": "self",
       "show": "$\\sec x-\\cos x=\\dfrac{1}{\\cos x}-\\cos x=\\dfrac{1-\\cos^2x}{\\cos x}=\\dfrac{\\sin^2x}{\\cos x}=\\sin x\\cdot\\dfrac{\\sin x}{\\cos x}=\\sin x\\tan x$."
      }
     ]
    },
    {
     "n": 14,
     "stem": "The angle $\\theta$ is in the range $180^\\circ<\\theta<270^\\circ$ and $\\tan\\theta=\\tfrac34$.",
     "calc": false,
     "hint": "Use a 3, 4, 5 triangle. In the third quadrant, sin and cos are both negative.",
     "parts": [
      {
       "l": "a",
       "q": "Find the exact value of $\\sin\\theta$.",
       "t": "num",
       "a": "-3/5",
       "show": "-\\tfrac35",
       "exact": true
      },
      {
       "l": "b",
       "q": "Find the exact value of $\\cos\\theta$.",
       "t": "num",
       "a": "-4/5",
       "show": "-\\tfrac45",
       "exact": true
      },
      {
       "l": "c",
       "q": "Find the exact value of $\\sec\\theta$.",
       "t": "num",
       "a": "-5/4",
       "show": "-\\tfrac54",
       "exact": true
      }
     ]
    }
   ]
  },
  {
   "id": "quadratic",
   "tab": "Using identities",
   "num": "6",
   "title": "Equations that need an identity",
   "note": "<div class=\"kp\"><b>1</b> Use an identity so the equation has only one trig function (for example, replace $\\cos^2x$ with $1-\\sin^2x$, or $\\sec^2x$ with $1+\\tan^2x$). <b>2</b> Solve the quadratic. <b>3</b> Solve each trig equation; reject values outside $-1$ to 1 for sin and cos.</div><div class=\"kp\">Never divide both sides by $\\cos x$ (or $\\sin x$): factorise instead, or you lose solutions.</div>",
   "examples": [
    {
     "q": "Solve $2\\sin^2x+\\sin x-1=0$ for $0^\\circ\\leqslant x\\leqslant360^\\circ$.",
     "rows": [
      [
       "(2\\sin x-1)(\\sin x+1)=0",
       "a quadratic in $\\sin x$"
      ],
      [
       "\\sin x=\\tfrac12 \\;\\Rightarrow\\; x=30^\\circ,\\ 150^\\circ",
       ""
      ],
      [
       "\\sin x=-1 \\;\\Rightarrow\\; x=270^\\circ",
       ""
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 15,
     "stem": "Solve each equation for $0^\\circ\\leqslant x\\leqslant360^\\circ$. Separate your answers with commas. Give non-exact answers to 1 decimal place.",
     "calc": true,
     "hint": "Get a quadratic in one trig function, factorise, and solve each factor.",
     "parts": [
      {
       "l": "a",
       "q": "$2\\cos^2x-\\cos x-1=0$",
       "t": "list",
       "a": [
        "0",
        "120",
        "240",
        "360"
       ],
       "show": "0^\\circ,\\ 120^\\circ,\\ 240^\\circ,\\ 360^\\circ",
       "hint": "$(2\\cos x+1)(\\cos x-1)=0$."
      },
      {
       "l": "b",
       "q": "$\\tan^2x=3$",
       "t": "list",
       "a": [
        "60",
        "120",
        "240",
        "300"
       ],
       "show": "60^\\circ,\\ 120^\\circ,\\ 240^\\circ,\\ 300^\\circ",
       "hint": "$\\tan x=\\sqrt3$ or $-\\sqrt3$: both give two answers."
      },
      {
       "l": "c",
       "q": "$2\\sin^2x=3\\cos x$",
       "t": "list",
       "a": [
        "60",
        "300"
       ],
       "show": "60^\\circ,\\ 300^\\circ",
       "hint": "Replace $\\sin^2x$ with $1-\\cos^2x$: $2\\cos^2x+3\\cos x-2=0$. One factor gives $\\cos x=-2$, which is impossible."
      },
      {
       "l": "d",
       "q": "$\\sec^2x=3\\tan x-1$",
       "t": "list",
       "a": [
        "45",
        "63.4349",
        "225",
        "243.4349"
       ],
       "show": "45^\\circ,\\ 63.4^\\circ,\\ 225^\\circ,\\ 243.4^\\circ",
       "hint": "Replace $\\sec^2x$ with $1+\\tan^2x$: $\\tan^2x-3\\tan x+2=0$."
      },
      {
       "l": "e",
       "q": "$6\\sin^2x+\\cos x=4$",
       "t": "list",
       "a": [
        "48.1897",
        "120",
        "240",
        "311.8103"
       ],
       "show": "48.2^\\circ,\\ 120^\\circ,\\ 240^\\circ,\\ 311.8^\\circ",
       "hint": "Replace $\\sin^2x$ with $1-\\cos^2x$: $6\\cos^2x-\\cos x-2=0$, which is $(3\\cos x-2)(2\\cos x+1)=0$."
      },
      {
       "l": "f",
       "q": "$2\\sin x\\cos x=\\cos x$",
       "t": "list",
       "a": [
        "30",
        "90",
        "150",
        "270"
       ],
       "show": "30^\\circ,\\ 90^\\circ,\\ 150^\\circ,\\ 270^\\circ",
       "hint": "Do not divide by $\\cos x$. Rearrange to $\\cos x(2\\sin x-1)=0$."
      }
     ]
    },
    {
     "n": 16,
     "stem": "Solve $\\sin x=2\\cos x$ for $0^\\circ\\leqslant x\\leqslant360^\\circ$. Separate your answers with commas. Give non-exact answers to 1 decimal place.",
     "calc": true,
     "hint": "Divide both sides by $\\cos x$ to get $\\tan x=2$. (This is safe here: $\\cos x=0$ would make $\\sin x=0$ too, which cannot happen.)",
     "parts": [
      {
       "l": "",
       "q": "",
       "t": "list",
       "a": [
        "63.4349",
        "243.4349"
       ],
       "show": "63.4^\\circ,\\ 243.4^\\circ"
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
   "note": "<div class=\"kp\">These questions are at the level of the exam-style questions in the Topic 10 revision booklet.</div>",
   "examples": [],
   "qs": [
    {
     "n": 17,
     "stem": null,
     "calc": true,
     "hint": "Use the common denominator $\\cos x(1+\\sin x)$ and expand $(1+\\sin x)^2$.",
     "parts": [
      {
       "l": "a",
       "q": "Show that $\\dfrac{1+\\sin x}{\\cos x}+\\dfrac{\\cos x}{1+\\sin x}\\equiv2\\sec x$.",
       "t": "self",
       "show": "$\\dfrac{(1+\\sin x)^2+\\cos^2x}{\\cos x(1+\\sin x)}=\\dfrac{1+2\\sin x+\\sin^2x+\\cos^2x}{\\cos x(1+\\sin x)}=\\dfrac{2+2\\sin x}{\\cos x(1+\\sin x)}=\\dfrac{2(1+\\sin x)}{\\cos x(1+\\sin x)}=\\dfrac{2}{\\cos x}=2\\sec x$.",
       "marks": 4
      },
      {
       "l": "b",
       "q": "Hence solve $\\dfrac{1+\\sin x}{\\cos x}+\\dfrac{\\cos x}{1+\\sin x}=4$ for $0^\\circ\\leqslant x\\leqslant360^\\circ$. Separate your answers with commas. Give non-exact answers to 1 decimal place.",
       "t": "list",
       "a": [
        "60",
        "300"
       ],
       "show": "60^\\circ,\\ 300^\\circ",
       "hint": "From (a), $2\\sec x=4$, so $\\cos x=\\tfrac12$.",
       "marks": 3
      }
     ]
    },
    {
     "n": 18,
     "stem": "The graph of $y=a\\cos bx+c$, for $0^\\circ\\leqslant x\\leqslant120^\\circ$, has a maximum point at $(0,\\,7)$ and a minimum point at $(60,\\,1)$. The constants $a$ and $b$ are positive.",
     "calc": false,
     "hint": "From a maximum to the next minimum is half a period, so the period is $120^\\circ$.",
     "parts": [
      {
       "l": "a",
       "q": "Find $a$.",
       "t": "num",
       "a": "3",
       "show": "a=3",
       "marks": 1
      },
      {
       "l": "b",
       "q": "Find $b$.",
       "t": "num",
       "a": "3",
       "show": "b=3",
       "marks": 1
      },
      {
       "l": "c",
       "q": "Find $c$.",
       "t": "num",
       "a": "4",
       "show": "c=4",
       "marks": 1
      }
     ]
    },
    {
     "n": 19,
     "stem": "Solve the equations. Separate your answers with commas. Give non-exact answers to 1 decimal place.",
     "calc": true,
     "hint": "(a) Replace $\\sec^2x$ with $1+\\tan^2x$. (b) Change the range for $2y-\\tfrac{\\pi}{3}$ first.",
     "parts": [
      {
       "l": "a",
       "q": "$2\\tan^2x+\\sec^2x=4$ for $0^\\circ\\leqslant x\\leqslant360^\\circ$",
       "t": "list",
       "a": [
        "45",
        "135",
        "225",
        "315"
       ],
       "show": "45^\\circ,\\ 135^\\circ,\\ 225^\\circ,\\ 315^\\circ",
       "marks": 4
      },
      {
       "l": "b",
       "q": "$\\cos\\left(2y-\\tfrac{\\pi}{3}\\right)=\\tfrac12$ for $0\\leqslant y\\leqslant\\pi$ radians, giving exact answers",
       "t": "list",
       "a": [
        "0",
        "pi/3",
        "pi"
       ],
       "show": "y=0,\\ \\tfrac{\\pi}{3},\\ \\pi",
       "hint": "$2y-\\tfrac{\\pi}{3}$ runs from $-\\tfrac{\\pi}{3}$ to $\\tfrac{5\\pi}{3}$: it equals $-\\tfrac{\\pi}{3},\\ \\tfrac{\\pi}{3},\\ \\tfrac{5\\pi}{3}$.",
       "exact": true,
       "letter": "y",
       "marks": 4
      },
      {
       "l": "c",
       "q": "$3\\sin2x=2$ for $0^\\circ\\leqslant x\\leqslant180^\\circ$",
       "t": "list",
       "a": [
        "20.9052",
        "69.0948"
       ],
       "show": "20.9^\\circ,\\ 69.1^\\circ",
       "marks": 3
      }
     ]
    }
   ]
  }
 ],
 "keys": [
  "sin",
  "cos",
  "tan",
  "x2",
  "sqrt",
  "pi",
  "frac",
  "br",
  "deg"
 ]
};
const GRAPHS = {
  "a": { x: [0, 360], y: [-3, 3], step: 90, ystep: 1, fns: [{ f: x => 2*Math.sin(x*Math.PI/180), label: "y = 2 sin x" }], pts: [[0, 0, "(0, 0)"], [90, 2, "(90°, 2)"], [180, 0, "(180°, 0)"], [270, -2, "(270°, −2)"], [360, 0, "(360°, 0)"]], snap: [15, 0.5], keys: "where it meets the x-axis, and its maximum and minimum points" },
  "b": { x: [0, 180], y: [-1, 3], step: 45, ystep: 1, fns: [{ f: x => Math.cos(2*x*Math.PI/180)+1, label: "y = cos 2x + 1" }], pts: [[0, 2, "(0, 2)"], [90, 0, "(90°, 0)"], [180, 2, "(180°, 2)"]], snap: [15, 0.5], keys: "its maximum and minimum points" }
};
