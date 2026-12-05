/* 0606 Circular measure booklet: generated from the booklet spec */
const WORKSHEET = {
 "id": "09",
 "pdf": "pdfs/0606-09-circular-measure.pdf",
 "course": "Additional Mathematics 0606",
 "topic": "Circular measure",
 "num": "9",
 "sections": [
  {
   "id": "radians",
   "tab": "Radians",
   "num": "1",
   "title": "Warm-up: radians",
   "note": "<div class=\"kp\">One radian is the angle at the centre of a circle when the arc length equals the radius. A full turn is $2\\pi$ radians, so</div><div class=\"dm\">$\\displaystyle \\pi \\text{ radians}=180^\\circ$</div><div class=\"kp\">Degrees to radians: multiply by $\\dfrac{\\pi}{180}$. Radians to degrees: multiply by $\\dfrac{180}{\\pi}$.</div>",
   "examples": [
    {
     "q": "Convert $150^\\circ$ to radians, and $\\tfrac{7\\pi}{4}$ radians to degrees.",
     "rows": [
      [
       "150\\times\\frac{\\pi}{180}=\\frac{5\\pi}{6}",
       "simplify the fraction"
      ],
      [
       "\\frac{7\\pi}{4}\\times\\frac{180}{\\pi}=7\\times45=315^\\circ",
       ""
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 1,
     "stem": "Convert each angle to radians, giving your answer as an exact multiple of $\\pi$.",
     "calc": false,
     "hint": "Multiply by $\\dfrac{\\pi}{180}$ and simplify. Type $\\pi$ as pi or use the π key, e.g. pi/3.",
     "parts": [
      {
       "l": "a",
       "q": "$60^\\circ$",
       "t": "num",
       "a": "pi/3",
       "show": "\\tfrac{\\pi}{3}",
       "exact": true
      },
      {
       "l": "b",
       "q": "$135^\\circ$",
       "t": "num",
       "a": "3pi/4",
       "show": "\\tfrac{3\\pi}{4}",
       "exact": true
      },
      {
       "l": "c",
       "q": "$270^\\circ$",
       "t": "num",
       "a": "3pi/2",
       "show": "\\tfrac{3\\pi}{2}",
       "exact": true
      },
      {
       "l": "d",
       "q": "$20^\\circ$",
       "t": "num",
       "a": "pi/9",
       "show": "\\tfrac{\\pi}{9}",
       "exact": true
      }
     ]
    },
    {
     "n": 2,
     "stem": "Convert each angle to degrees. Give your answers to 1 decimal place where necessary.",
     "calc": true,
     "hint": "Multiply by $\\dfrac{180}{\\pi}$.",
     "parts": [
      {
       "l": "a",
       "q": "$\\tfrac{\\pi}{6}$",
       "t": "num",
       "a": "30",
       "show": "30^\\circ"
      },
      {
       "l": "b",
       "q": "$\\tfrac{5\\pi}{4}$",
       "t": "num",
       "a": "225",
       "show": "225^\\circ"
      },
      {
       "l": "c",
       "q": "$2$ radians",
       "t": "num",
       "a": "360/pi",
       "show": "114.6^\\circ"
      },
      {
       "l": "d",
       "q": "$0.8$ radians",
       "t": "num",
       "a": "144/pi",
       "show": "45.8^\\circ"
      }
     ]
    }
   ]
  },
  {
   "id": "arc",
   "tab": "Arc length",
   "num": "2",
   "title": "Arc length",
   "note": "<div class=\"kp\">For a sector with radius $r$ and angle $\\theta$ <b>in radians</b>:</div><div class=\"dm\">$\\displaystyle s=r\\theta$</div><div class=\"kp\">The perimeter of a sector is $r+r+r\\theta=2r+r\\theta$. If the angle is in degrees, convert it first.</div>",
   "examples": [
    {
     "q": "A sector has radius 8 cm and angle 0.75 radians. Find the arc length and the perimeter.",
     "rows": [
      [
       "s=8\\times0.75=6\\text{ cm}",
       ""
      ],
      [
       "\\text{perimeter}=8+8+6=22\\text{ cm}",
       "two radii and the arc"
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 3,
     "stem": "Find the arc length of each sector.",
     "calc": false,
     "hint": "Use $s=r\\theta$ with $\\theta$ in radians.",
     "parts": [
      {
       "l": "a",
       "q": "$r=6$, $\\theta=1.2$",
       "t": "num",
       "a": "7.2",
       "show": "7.2"
      },
      {
       "l": "b",
       "q": "$r=10$, $\\theta=\\tfrac{\\pi}{5}$ (exact)",
       "t": "num",
       "a": "2pi",
       "show": "2\\pi",
       "exact": true
      },
      {
       "l": "c",
       "q": "$r=4$, $\\theta=2.5$",
       "t": "num",
       "a": "10",
       "show": "10"
      }
     ]
    },
    {
     "n": 4,
     "stem": "Find the missing value in each sector.",
     "calc": false,
     "hint": "Rearrange $s=r\\theta$: $\\theta=\\dfrac{s}{r}$ and $r=\\dfrac{s}{\\theta}$.",
     "parts": [
      {
       "l": "a",
       "q": "Arc length 15 cm, radius 6 cm. Find $\\theta$.",
       "t": "num",
       "a": "2.5",
       "show": "\\theta=2.5"
      },
      {
       "l": "b",
       "q": "Arc length $4\\pi$ cm, angle $\\tfrac{2\\pi}{3}$. Find $r$.",
       "t": "num",
       "a": "6",
       "show": "r=6"
      }
     ]
    },
    {
     "n": 5,
     "stem": "A sector has angle $60^\\circ$ and radius 9 cm.",
     "calc": false,
     "hint": "Convert $60^\\circ$ to radians first: $\\tfrac{\\pi}{3}$.",
     "parts": [
      {
       "l": "a",
       "q": "Find the exact arc length.",
       "t": "num",
       "a": "3pi",
       "show": "3\\pi\\text{ cm}",
       "exact": true
      },
      {
       "l": "b",
       "q": "Find the exact perimeter of the sector.",
       "t": "num",
       "a": "18+3pi",
       "show": "18+3\\pi\\text{ cm}",
       "exact": true
      }
     ]
    }
   ]
  },
  {
   "id": "area",
   "tab": "Sector area",
   "num": "3",
   "title": "Area of a sector",
   "note": "<div class=\"kp\">For a sector with radius $r$ and angle $\\theta$ in radians:</div><div class=\"dm\">$\\displaystyle A=\\tfrac12r^2\\theta$</div>",
   "examples": [
    {
     "q": "A sector has perimeter 20 cm and radius 6 cm. Find its area.",
     "rows": [
      [
       "6+6+6\\theta=20 \\;\\Rightarrow\\; \\theta=\\tfrac43",
       "perimeter first"
      ],
      [
       "A=\\tfrac12\\times6^2\\times\\tfrac43=24\\text{ cm}^2",
       ""
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 6,
     "stem": "Find the area of each sector.",
     "calc": false,
     "hint": "Use $A=\\tfrac12r^2\\theta$.",
     "parts": [
      {
       "l": "a",
       "q": "$r=6$, $\\theta=1.2$",
       "t": "num",
       "a": "21.6",
       "show": "21.6"
      },
      {
       "l": "b",
       "q": "$r=10$, $\\theta=\\tfrac{\\pi}{5}$ (exact)",
       "t": "num",
       "a": "10pi",
       "show": "10\\pi",
       "exact": true
      },
      {
       "l": "c",
       "q": "$r=3$, $\\theta=\\tfrac{2\\pi}{3}$ (exact)",
       "t": "num",
       "a": "3pi",
       "show": "3\\pi",
       "exact": true
      }
     ]
    },
    {
     "n": 7,
     "stem": "Find the missing value in each sector.",
     "calc": false,
     "hint": "Substitute into $A=\\tfrac12r^2\\theta$ and solve.",
     "parts": [
      {
       "l": "a",
       "q": "Area 50 cm², radius 10 cm. Find $\\theta$.",
       "t": "num",
       "a": "1",
       "show": "\\theta=1"
      },
      {
       "l": "b",
       "q": "Area 27 cm², angle 1.5 radians. Find $r$.",
       "t": "num",
       "a": "6",
       "show": "r=6",
       "hint": "$\\tfrac12r^2(1.5)=27$, so $r^2=36$."
      }
     ]
    },
    {
     "n": 8,
     "stem": "A sector has perimeter 30 cm and radius 10 cm.",
     "calc": false,
     "hint": "The arc is $30-10-10=10$ cm.",
     "parts": [
      {
       "l": "a",
       "q": "Find the angle of the sector in radians.",
       "t": "num",
       "a": "1",
       "show": "\\theta=1"
      },
      {
       "l": "b",
       "q": "Find the area of the sector.",
       "t": "num",
       "a": "50",
       "show": "50\\text{ cm}^2"
      }
     ]
    }
   ]
  },
  {
   "id": "segment",
   "tab": "Segments",
   "num": "4",
   "title": "Triangles, chords and segments",
   "note": "<div class=\"kp\">The triangle made by the two radii has area $\\tfrac12r^2\\sin\\theta$. A <b>segment</b> is the part of the sector outside that triangle:</div><div class=\"dm laws\">$\\displaystyle \\text{segment}=\\tfrac12r^2\\theta-\\tfrac12r^2\\sin\\theta$ $\\displaystyle =\\tfrac12r^2(\\theta-\\sin\\theta)$ $\\displaystyle \\text{chord}=2r\\sin\\tfrac{\\theta}{2}$</div><div class=\"kp\">Set your calculator to <b>radians</b>.</div>",
   "examples": [
    {
     "q": "A sector has radius 4 cm and angle 1.5 radians. Find the area of the segment cut off by the chord.",
     "rows": [
      [
       "\\text{sector}=\\tfrac12\\times16\\times1.5=12",
       ""
      ],
      [
       "\\text{triangle}=\\tfrac12\\times16\\times\\sin1.5=7.98",
       "calculator in radians"
      ],
      [
       "\\text{segment}=12-7.98=4.02\\text{ cm}^2",
       ""
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 9,
     "stem": "A sector $OAB$ has radius 5 cm and angle $AOB=1.2$ radians.",
     "calc": true,
     "hint": "Sector $\\tfrac12r^2\\theta$, triangle $\\tfrac12r^2\\sin\\theta$, segment = sector − triangle.",
     "parts": [
      {
       "l": "a",
       "q": "Find the area of the sector.",
       "t": "num",
       "a": "15",
       "show": "15\\text{ cm}^2"
      },
      {
       "l": "b",
       "q": "Find the area of triangle $OAB$.",
       "t": "num",
       "a": "12.5sin(1.2)",
       "show": "11.7\\text{ cm}^2",
       "hint": "$\\tfrac12\\times25\\times\\sin1.2$, with your calculator in radians."
      },
      {
       "l": "c",
       "q": "Find the area of the segment.",
       "t": "num",
       "a": "15-12.5sin(1.2)",
       "show": "3.35\\text{ cm}^2"
      },
      {
       "l": "d",
       "q": "Find the length of the chord $AB$.",
       "t": "num",
       "a": "10sin(0.6)",
       "show": "5.65\\text{ cm}",
       "hint": "$AB=2\\times5\\times\\sin0.6$. Or use the cosine rule."
      },
      {
       "l": "e",
       "q": "Find the perimeter of the segment.",
       "t": "num",
       "a": "6+10sin(0.6)",
       "show": "11.6\\text{ cm}",
       "hint": "Arc $AB$ plus chord $AB$. The arc is $5\\times1.2=6$."
      }
     ]
    },
    {
     "n": 10,
     "stem": "A sector has radius 8 cm and angle $\\tfrac{\\pi}{3}$.",
     "calc": false,
     "hint": "$\\sin\\tfrac{\\pi}{3}=\\tfrac{\\sqrt3}{2}$. Use $\\tfrac12r^2(\\theta-\\sin\\theta)$.",
     "parts": [
      {
       "l": "",
       "q": "Find the exact area of the segment cut off by the chord.",
       "t": "num",
       "a": "32pi/3-16sqrt(3)",
       "show": "\\tfrac{32\\pi}{3}-16\\sqrt3\\text{ cm}^2",
       "exact": true
      }
     ]
    }
   ]
  },
  {
   "id": "shapes",
   "tab": "Compound shapes",
   "num": "5",
   "title": "Compound shapes",
   "note": "<div class=\"kp\">Split the shape into sectors, triangles and rectangles. Add or subtract their areas. For a perimeter, add up every edge: arcs ($r\\theta$) and straight lines.</div><div class=\"kp\">A tangent meets the radius at $90^\\circ$, so right-angled trigonometry often finds the straight edges.</div>",
   "examples": [
    {
     "q": "A shape is made by cutting a sector of radius 6 cm from a sector of radius 10 cm. Both sectors have the same centre and angle 0.8 radians. Find the area and perimeter of the shape that is left.",
     "rows": [
      [
       "\\text{area}=\\tfrac12(10^2-6^2)(0.8)=25.6\\text{ cm}^2",
       "big sector − small sector"
      ],
      [
       "\\text{arcs}=10(0.8)+6(0.8)=12.8",
       ""
      ],
      [
       "\\text{perimeter}=12.8+4+4=20.8\\text{ cm}",
       "two straight edges of $10-6$"
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 11,
     "stem": "$OA$ is a radius of a circle, centre $O$, radius 6 cm. The tangent at $A$ meets the line $OB$ extended at $T$, where $B$ is on the circle and angle $AOT=1$ radian. The region $R$ is bounded by $AT$, $BT$ and the arc $AB$.",
     "calc": true,
     "hint": "Angle $OAT=90^\\circ$. In triangle $OAT$: $AT=6\\tan1$ and $OT=\\dfrac{6}{\\cos1}$.",
     "parts": [
      {
       "l": "a",
       "q": "Find the length $AT$.",
       "t": "num",
       "a": "6tan(1)",
       "show": "9.34\\text{ cm}"
      },
      {
       "l": "b",
       "q": "Find the area of $R$.",
       "t": "num",
       "a": "18tan(1)-18",
       "show": "10.0\\text{ cm}^2",
       "hint": "Triangle $OAT$ minus sector $OAB$: $\\tfrac12\\times6\\times6\\tan1-\\tfrac12\\times36\\times1$."
      },
      {
       "l": "c",
       "q": "Find the perimeter of $R$.",
       "t": "num",
       "a": "6tan(1)+6/cos(1)",
       "show": "20.4\\text{ cm}",
       "hint": "$AT+BT+\\text{arc }AB$, where $BT=OT-6$ and the arc is $6\\times1$."
      }
     ]
    },
    {
     "n": 12,
     "stem": "A shape is made of a rectangle $ABCD$ with $AB=10$ cm and $BC=4$ cm, and a semicircle on $DC$ (outside the rectangle).",
     "calc": false,
     "hint": "The semicircle has radius 5 cm and angle $\\pi$.",
     "parts": [
      {
       "l": "a",
       "q": "Find the exact area of the shape.",
       "t": "num",
       "a": "40+25pi/2",
       "show": "40+\\tfrac{25\\pi}{2}\\text{ cm}^2",
       "exact": true
      },
      {
       "l": "b",
       "q": "Find the exact perimeter of the shape.",
       "t": "num",
       "a": "18+5pi",
       "show": "18+5\\pi\\text{ cm}",
       "hint": "$AB+BC+AD$ plus the curved edge $5\\pi$. $DC$ is inside the shape, so it does not count.",
       "exact": true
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
   "note": "<div class=\"kp\">These questions are at the level of the exam-style questions in the Topic 9 revision booklet.</div>",
   "examples": [],
   "qs": [
    {
     "n": 13,
     "stem": "A sector $OAB$ of a circle, centre $O$, has radius 12 cm and perimeter 34 cm.",
     "calc": true,
     "hint": "The arc is $34-24=10$ cm, so $\\theta=\\tfrac{10}{12}$.",
     "parts": [
      {
       "l": "a",
       "q": "Find the angle $AOB$ in radians.",
       "t": "num",
       "a": "5/6",
       "show": "\\tfrac56",
       "marks": 2
      },
      {
       "l": "b",
       "q": "Find the area of the sector.",
       "t": "num",
       "a": "60",
       "show": "60\\text{ cm}^2",
       "marks": 2
      },
      {
       "l": "c",
       "q": "Find the area of the segment cut off by the chord $AB$.",
       "t": "num",
       "a": "60-72sin(5/6)",
       "show": "6.71\\text{ cm}^2",
       "marks": 3
      }
     ]
    },
    {
     "n": 14,
     "stem": "A circle, centre $O$, has radius 9 cm. A chord $AB$ has length 14 cm.",
     "calc": true,
     "hint": "Split triangle $OAB$ into two right-angled triangles: $\\sin\\left(\\tfrac12\\angle AOB\\right)=\\tfrac79$.",
     "parts": [
      {
       "l": "a",
       "q": "Show that angle $AOB$ is 1.78 radians, correct to 3 significant figures.",
       "t": "self",
       "show": "Half of $AB$ is 7, so $\\sin\\left(\\tfrac12\\angle AOB\\right)=\\tfrac79$. Then $\\tfrac12\\angle AOB=0.8911$, so $\\angle AOB=1.782\\ldots=1.78$ radians (3 s.f.).",
       "marks": 2
      },
      {
       "l": "b",
       "q": "Find the length of the minor arc $AB$.",
       "t": "num",
       "a": "16.0402",
       "show": "16.0\\text{ cm}",
       "marks": 2
      },
      {
       "l": "c",
       "q": "Find the area of the minor segment.",
       "t": "num",
       "a": "32.5829",
       "show": "32.6\\text{ cm}^2",
       "hint": "$\\tfrac12\\times81\\times(1.782-\\sin1.782)$, or sector minus triangle.",
       "marks": 3
      }
     ]
    },
    {
     "n": 15,
     "stem": "Two sectors have the same centre $O$ and the same angle $\\theta$ radians. The outer sector has radius 10 cm and the inner sector has radius $r$ cm. The region between the two arcs has perimeter 33 cm and area 63 cm².",
     "calc": false,
     "hint": "The region has two arcs, $10\\theta$ and $r\\theta$, and two straight edges of length $10-r$.",
     "parts": [
      {
       "l": "a",
       "q": "Show that $\\theta=\\dfrac{13+2r}{10+r}$.",
       "t": "self",
       "show": "Perimeter $=10\\theta+r\\theta+2(10-r)=33$, so $\\theta(10+r)=13+2r$ and $\\theta=\\dfrac{13+2r}{10+r}$.",
       "marks": 2
      },
      {
       "l": "b",
       "q": "Use the area to find $r$.",
       "t": "num",
       "a": "4",
       "show": "r=4",
       "hint": "Area $=\\tfrac12\\theta(10^2-r^2)=\\tfrac12\\theta(10-r)(10+r)$. Substitute (a): $\\tfrac12(13+2r)(10-r)=63$, which gives $2r^2-7r-4=0$.",
       "marks": 5
      },
      {
       "l": "b",
       "q": "Now find $\\theta$.",
       "t": "num",
       "a": "1.5",
       "show": "\\theta=1.5"
      }
     ]
    }
   ]
  }
 ],
 "keys": [
  "pi",
  "frac",
  "sqrt",
  "x2",
  "sin",
  "cos",
  "tan",
  "br"
 ]
};
const GRAPHS = {

};
