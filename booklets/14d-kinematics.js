/* 0606 Kinematics booklet: generated from the booklet spec */
const WORKSHEET = {
 "id": "14d",
 "pdf": "pdfs/0606-14d-kinematics.pdf",
 "course": "Additional Mathematics 0606",
 "topic": "Kinematics",
 "num": "14d",
 "sections": [
  {
   "id": "diff",
   "tab": "Warm-up",
   "num": "1",
   "title": "Warm-up: displacement, velocity and acceleration",
   "note": "<div class=\"kp\">For a particle moving in a straight line, with displacement $s$ from a fixed point $O$ at time $t$:</div><div class=\"dm\">$\\displaystyle v=\\frac{ds}{dt}, \\qquad a=\\frac{dv}{dt}=\\frac{d^2s}{dt^2}$</div><div class=\"kp\">The particle is <b>at rest</b> when $v=0$. It is back at $O$ when $s=0$.</div>",
   "examples": [
    {
     "q": "A particle has displacement $s=t^3-6t^2+9t$ metres at time $t$ seconds. Find when it is at rest.",
     "rows": [
      [
       "v=3t^2-12t+9",
       "differentiate"
      ],
      [
       "3(t-1)(t-3)=0 \\;\\Rightarrow\\; t=1,\\ 3",
       "at rest when $v=0$"
      ],
      [
       "a=6t-12",
       "differentiate again"
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 1,
     "stem": "A particle moves in a straight line so that its displacement from $O$ after $t$ seconds is $s=2t^3-9t^2+12t$ metres.",
     "calc": false,
     "hint": "Differentiate $s$ to get $v$, and $v$ to get $a$.",
     "parts": [
      {
       "l": "a",
       "q": "Find $v$ in terms of $t$. Type your answer in terms of $t$.",
       "t": "expr",
       "a": "6t^2-18t+12",
       "show": "v=6t^2-18t+12",
       "dom": [
        0,
        4
       ],
       "vars": [
        "t"
       ]
      },
      {
       "l": "b",
       "q": "Find $a$ in terms of $t$. Type your answer in terms of $t$.",
       "t": "expr",
       "a": "12t-18",
       "show": "a=12t-18",
       "dom": [
        0,
        4
       ],
       "vars": [
        "t"
       ]
      },
      {
       "l": "c",
       "q": "Find the times when the particle is at rest.",
       "t": "list",
       "a": [
        "1",
        "2"
       ],
       "show": "t=1,\\ 2",
       "hint": "$6t^2-18t+12=6(t-1)(t-2)$.",
       "letter": "t"
      },
      {
       "l": "d",
       "q": "Find the acceleration when $t=3$.",
       "t": "num",
       "a": "18",
       "show": "18\\text{ m/s}^2"
      }
     ]
    },
    {
     "n": 2,
     "stem": "A particle moves so that its displacement after $t$ seconds is $s=10\\sin2t$ metres.",
     "calc": false,
     "hint": "$\\dfrac{d}{dt}\\sin2t=2\\cos2t$ and $\\dfrac{d}{dt}\\cos2t=-2\\sin2t$.",
     "parts": [
      {
       "l": "a",
       "q": "Find $v$ in terms of $t$. Type your answer in terms of $t$.",
       "t": "expr",
       "a": "20cos(2t)",
       "show": "v=20\\cos2t",
       "dom": [
        0,
        4
       ],
       "vars": [
        "t"
       ]
      },
      {
       "l": "b",
       "q": "Find $a$ in terms of $t$. Type your answer in terms of $t$.",
       "t": "expr",
       "a": "-40sin(2t)",
       "show": "a=-40\\sin2t",
       "dom": [
        0,
        4
       ],
       "vars": [
        "t"
       ]
      },
      {
       "l": "c",
       "q": "Find the exact time when the particle is first at rest.",
       "t": "num",
       "a": "pi/4",
       "show": "t=\\tfrac{\\pi}{4}",
       "hint": "$\\cos2t=0$ first when $2t=\\tfrac{\\pi}{2}$.",
       "exact": true
      }
     ]
    }
   ]
  },
  {
   "id": "rest",
   "tab": "At rest and turning",
   "num": "2",
   "title": "At rest, and the greatest or least velocity",
   "note": "<div class=\"kp\">At rest: solve $v=0$. The velocity is greatest or least when $a=\\dfrac{dv}{dt}=0$, just as for any stationary point.</div>",
   "examples": [
    {
     "q": "A particle has velocity $v=t^2-6t+5$ m/s. Find its least velocity.",
     "rows": [
      [
       "a=2t-6=0 \\;\\Rightarrow\\; t=3",
       ""
      ],
      [
       "v=9-18+5=-4\\text{ m/s}",
       ""
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 3,
     "stem": "A particle moves in a straight line with velocity $v=t^2-7t+10$ m/s at time $t$ seconds.",
     "calc": false,
     "hint": "$v=(t-2)(t-5)$ and $a=2t-7$.",
     "parts": [
      {
       "l": "a",
       "q": "Find the times when the particle is at rest.",
       "t": "list",
       "a": [
        "2",
        "5"
       ],
       "show": "t=2,\\ 5",
       "letter": "t"
      },
      {
       "l": "b",
       "q": "Find the acceleration when $t=2$.",
       "t": "num",
       "a": "-3",
       "show": "-3\\text{ m/s}^2"
      },
      {
       "l": "c",
       "q": "Find the least velocity of the particle.",
       "t": "num",
       "a": "-9/4",
       "show": "-2.25\\text{ m/s}",
       "hint": "$a=0$ when $t=3.5$. Substitute into $v$."
      }
     ]
    },
    {
     "n": 4,
     "stem": "A particle moves in a straight line with velocity $v=8-2e^{0.5t}$ m/s at time $t$ seconds.",
     "calc": true,
     "hint": "Solve $2e^{0.5t}=8$: $e^{0.5t}=4$, so $0.5t=\\ln4$.",
     "parts": [
      {
       "l": "a",
       "q": "Find the exact time when the particle is at rest.",
       "t": "num",
       "a": "2ln(4)",
       "show": "t=2\\ln4\\ (=4\\ln2)",
       "exact": true
      },
      {
       "l": "b",
       "q": "Find the acceleration at that time.",
       "t": "num",
       "a": "-4",
       "show": "-4\\text{ m/s}^2",
       "hint": "$a=-e^{0.5t}$, and $e^{0.5t}=4$ at that moment."
      }
     ]
    }
   ]
  },
  {
   "id": "integrate",
   "tab": "Integrating",
   "num": "3",
   "title": "From acceleration to velocity to displacement",
   "note": "<div class=\"dm\">$\\displaystyle v=\\int a\\,dt, \\qquad s=\\int v\\,dt$</div><div class=\"kp\">Each integration gives a constant. Find it from the starting conditions: \"starts from rest\" means $v=0$ when $t=0$; \"starts at $O$\" means $s=0$ when $t=0$.</div>",
   "examples": [
    {
     "q": "A particle starts at $O$ with velocity 3 m/s, and $a=6t-4$. Find $v$ and $s$.",
     "rows": [
      [
       "v=3t^2-4t+c,\\quad v=3\\text{ at }t=0 \\;\\Rightarrow\\; c=3",
       ""
      ],
      [
       "s=t^3-2t^2+3t+k,\\quad s=0\\text{ at }t=0 \\;\\Rightarrow\\; k=0",
       ""
      ],
      [
       "v=3t^2-4t+3,\\quad s=t^3-2t^2+3t",
       ""
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 5,
     "stem": "A particle starts from rest at $O$ and moves with acceleration $a=4-2t$ m/s² at time $t$ seconds.",
     "calc": false,
     "hint": "Integrate $a$ to get $v$ and $v$ to get $s$. Both constants are 0 because it starts from rest at $O$.",
     "parts": [
      {
       "l": "a",
       "q": "Find $v$ in terms of $t$. Type your answer in terms of $t$.",
       "t": "expr",
       "a": "4t-t^2",
       "show": "v=4t-t^2",
       "dom": [
        0,
        4
       ],
       "vars": [
        "t"
       ]
      },
      {
       "l": "b",
       "q": "Find $s$ in terms of $t$. Type your answer in terms of $t$.",
       "t": "expr",
       "a": "2t^2-t^3/3",
       "show": "s=2t^2-\\tfrac13t^3",
       "dom": [
        0,
        4
       ],
       "vars": [
        "t"
       ]
      },
      {
       "l": "c",
       "q": "Find the time when the particle returns to $O$.",
       "t": "num",
       "a": "6",
       "show": "t=6",
       "hint": "$t^2\\left(2-\\tfrac t3\\right)=0$, and $t>0$."
      },
      {
       "l": "d",
       "q": "Find its velocity at that time.",
       "t": "num",
       "a": "-12",
       "show": "-12\\text{ m/s}"
      }
     ]
    },
    {
     "n": 6,
     "stem": "A particle moves with velocity $v=3t^2-2t+1$ m/s. When $t=0$ it is 2 m from $O$.",
     "calc": false,
     "hint": "$s=t^3-t^2+t+c$, and $s=2$ when $t=0$.",
     "parts": [
      {
       "l": "",
       "q": "Find its displacement from $O$ when $t=2$.",
       "t": "num",
       "a": "8",
       "show": "8\\text{ m}"
      }
     ]
    },
    {
     "n": 7,
     "stem": "A particle starts at $O$ and moves with velocity $v=6e^{-2t}$ m/s.",
     "calc": false,
     "hint": "$\\dfrac{d}{dt}e^{-2t}=-2e^{-2t}$ and $\\displaystyle\\int e^{-2t}\\,dt=-\\tfrac12e^{-2t}+c$.",
     "parts": [
      {
       "l": "a",
       "q": "Find the initial acceleration.",
       "t": "num",
       "a": "-12",
       "show": "-12\\text{ m/s}^2"
      },
      {
       "l": "b",
       "q": "Find $s$ in terms of $t$. Type your answer in terms of $t$.",
       "t": "expr",
       "a": "3-3e^(-2t)",
       "show": "s=3-3e^{-2t}",
       "hint": "$s=-3e^{-2t}+c$ and $s=0$ when $t=0$, so $c=3$.",
       "dom": [
        0,
        4
       ],
       "vars": [
        "t"
       ]
      },
      {
       "l": "c",
       "q": "What value does $s$ approach as $t$ becomes very large?",
       "t": "num",
       "a": "3",
       "show": "3\\text{ m}"
      }
     ]
    }
   ]
  },
  {
   "id": "distance",
   "tab": "Distance travelled",
   "num": "4",
   "title": "Distance travelled",
   "note": "<div class=\"kp\"><b>Displacement</b> is how far the particle is from $O$; <b>distance</b> is the total length of its path. If the particle changes direction, find when $v=0$, then add up the distances for each stage:</div><div class=\"dm laws\">$\\displaystyle \\text{distance}=\\big|s(t_1)-s(0)\\big|$ $\\displaystyle +\\big|s(t_2)-s(t_1)\\big|+\\cdots$</div>",
   "examples": [
    {
     "q": "A particle starts at $O$ with $v=t^2-4t+3$. Find the distance travelled in the first 3 seconds.",
     "rows": [
      [
       "v=(t-1)(t-3)=0 \\;\\Rightarrow\\; t=1,\\ 3",
       "it turns at $t=1$"
      ],
      [
       "s=\\tfrac13t^3-2t^2+3t:\\quad s(1)=\\tfrac43,\\ s(3)=0",
       ""
      ],
      [
       "\\text{distance}=\\tfrac43+\\tfrac43=\\tfrac83\\text{ m}",
       ""
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 8,
     "stem": "A particle starts at $O$ and moves with velocity $v=3t^2-12t+9$ m/s.",
     "calc": false,
     "hint": "$v=3(t-1)(t-3)$, so it turns at $t=1$ and $t=3$. $s=t^3-6t^2+9t$.",
     "parts": [
      {
       "l": "a",
       "q": "Find its displacement from $O$ when $t=4$.",
       "t": "num",
       "a": "4",
       "show": "4\\text{ m}"
      },
      {
       "l": "b",
       "q": "Find the total distance travelled in the first 4 seconds.",
       "t": "num",
       "a": "12",
       "show": "12\\text{ m}",
       "hint": "$s(1)=4$, $s(3)=0$, $s(4)=4$. Add $4+4+4$."
      }
     ]
    },
    {
     "n": 9,
     "stem": "A particle starts at $O$ and moves with velocity $v=2t-6$ m/s.",
     "calc": false,
     "hint": "It turns at $t=3$. $s=t^2-6t$.",
     "parts": [
      {
       "l": "",
       "q": "Find the total distance travelled in the first 5 seconds.",
       "t": "num",
       "a": "13",
       "show": "13\\text{ m}",
       "hint": "$s(3)=-9$ and $s(5)=-5$: distances 9 and 4."
      }
     ]
    }
   ]
  },
  {
   "id": "exam",
   "tab": "Exam style",
   "num": "5",
   "title": "Exam style",
   "note": "<div class=\"kp\">These questions are at the level of the exam-style questions in the Topic 14d revision booklet.</div>",
   "examples": [],
   "qs": [
    {
     "n": 10,
     "stem": "A particle starts at $O$ and moves in a straight line with velocity $v=12t-3t^2$ m/s.",
     "calc": false,
     "hint": "$a=12-6t$ and $s=6t^2-t^3$.",
     "parts": [
      {
       "l": "a",
       "q": "Find the acceleration when $t=1$.",
       "t": "num",
       "a": "6",
       "show": "6\\text{ m/s}^2",
       "marks": 2
      },
      {
       "l": "b",
       "q": "Find the value of $t$, other than 0, when the particle is at rest.",
       "t": "num",
       "a": "4",
       "show": "t=4",
       "marks": 2
      },
      {
       "l": "c",
       "q": "Find the displacement of the particle from $O$ at that time.",
       "t": "num",
       "a": "32",
       "show": "32\\text{ m}",
       "marks": 2
      },
      {
       "l": "d",
       "q": "Find the total distance travelled in the first 6 seconds.",
       "t": "num",
       "a": "64",
       "show": "64\\text{ m}",
       "hint": "$s(6)=216-216=0$: it goes out 32 m and back 32 m.",
       "marks": 2
      }
     ]
    },
    {
     "n": 11,
     "stem": "A particle starts at $O$ and moves with velocity $v=4\\cos2t$ m/s for $0\\leqslant t\\leqslant\\pi$.",
     "calc": false,
     "hint": "$a=-8\\sin2t$ and $s=2\\sin2t$.",
     "parts": [
      {
       "l": "a",
       "q": "Find the exact time when the particle is first at rest.",
       "t": "num",
       "a": "pi/4",
       "show": "t=\\tfrac{\\pi}{4}",
       "exact": true,
       "marks": 2
      },
      {
       "l": "b",
       "q": "Find the exact acceleration when $t=\\tfrac{\\pi}{3}$.",
       "t": "num",
       "a": "-4sqrt(3)",
       "show": "-4\\sqrt3\\text{ m/s}^2",
       "exact": true,
       "marks": 2
      },
      {
       "l": "c",
       "q": "Find the distance travelled from $t=0$ to $t=\\tfrac{\\pi}{2}$.",
       "t": "num",
       "a": "4",
       "show": "4\\text{ m}",
       "hint": "$s\\left(\\tfrac{\\pi}{4}\\right)=2$ and $s\\left(\\tfrac{\\pi}{2}\\right)=0$.",
       "marks": 3
      }
     ]
    },
    {
     "n": 12,
     "stem": "A particle moves with acceleration $a=6t-18$ m/s². Its initial velocity is 24 m/s.",
     "calc": false,
     "hint": "$v=3t^2-18t+c$ with $c=24$.",
     "parts": [
      {
       "l": "a",
       "q": "Find $v$ in terms of $t$. Type your answer in terms of $t$.",
       "t": "expr",
       "a": "3t^2-18t+24",
       "show": "v=3t^2-18t+24",
       "dom": [
        0,
        4
       ],
       "vars": [
        "t"
       ],
       "marks": 2
      },
      {
       "l": "b",
       "q": "Find the times when the particle is at rest.",
       "t": "list",
       "a": [
        "2",
        "4"
       ],
       "show": "t=2,\\ 4",
       "letter": "t",
       "marks": 2
      },
      {
       "l": "c",
       "q": "Find the distance travelled between these two times.",
       "t": "num",
       "a": "4",
       "show": "4\\text{ m}",
       "hint": "$\\displaystyle\\int_2^4(3t^2-18t+24)\\,dt=\\Big[t^3-9t^2+24t\\Big]_2^4=16-20$.",
       "marks": 3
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
