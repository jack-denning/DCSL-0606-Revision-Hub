/* 0606 Series booklet: generated from the booklet spec */
const WORKSHEET = {
 "id": "12",
 "pdf": "pdfs/0606-12-series.pdf",
 "course": "Additional Mathematics 0606",
 "topic": "Series",
 "num": "12",
 "sections": [
  {
   "id": "binomial",
   "tab": "Binomial expansion",
   "num": "1",
   "title": "Warm-up: the binomial expansion",
   "note": "<div class=\"kp\">For a positive whole number $n$:</div><div class=\"dm laws\">$\\displaystyle (a+b)^n=a^n+\\binom{n}{1}a^{n-1}b$ $\\displaystyle +\\binom{n}{2}a^{n-2}b^2+\\cdots+b^n$</div><div class=\"kp\">The coefficients $\\binom{n}{r}={}^nC_r$ are the numbers in row $n$ of Pascal’s triangle. Put brackets round each part, for example $(-3x)^2=9x^2$.</div>",
   "examples": [
    {
     "q": "Expand $(2+x)^4$.",
     "rows": [
      [
       "2^4+4(2^3)(x)+6(2^2)(x^2)+4(2)(x^3)+x^4",
       "coefficients $1,4,6,4,1$"
      ],
      [
       "=16+32x+24x^2+8x^3+x^4",
       ""
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 1,
     "stem": "Expand each expression fully.",
     "calc": false,
     "hint": "Use the coefficients from Pascal’s triangle, and put brackets round each term before you raise it to a power.",
     "parts": [
      {
       "l": "a",
       "q": "$(1+x)^4$",
       "t": "expr",
       "a": "1+4x+6x^2+4x^3+x^4",
       "show": "1+4x+6x^2+4x^3+x^4",
       "form": {
        "re": "^[^()]*$",
        "msg": "Right value. Now expand it fully, with no brackets."
       }
      },
      {
       "l": "b",
       "q": "$(2-x)^3$",
       "t": "expr",
       "a": "8-12x+6x^2-x^3",
       "show": "8-12x+6x^2-x^3",
       "hint": "$2^3+3(2^2)(-x)+3(2)(-x)^2+(-x)^3$.",
       "form": {
        "re": "^[^()]*$",
        "msg": "Right value. Now expand it fully, with no brackets."
       }
      },
      {
       "l": "c",
       "q": "$(1+2x)^4$",
       "t": "expr",
       "a": "1+8x+24x^2+32x^3+16x^4",
       "show": "1+8x+24x^2+32x^3+16x^4",
       "form": {
        "re": "^[^()]*$",
        "msg": "Right value. Now expand it fully, with no brackets."
       }
      }
     ]
    },
    {
     "n": 2,
     "stem": "Find the first three terms in the expansion of each expression, in ascending powers of $x$.",
     "calc": false,
     "hint": "You only need the terms in $1$, $x$ and $x^2$: $a^n+\\binom{n}{1}a^{n-1}b+\\binom{n}{2}a^{n-2}b^2$.",
     "parts": [
      {
       "l": "a",
       "q": "$(1+x)^8$",
       "t": "expr",
       "a": "1+8x+28x^2",
       "show": "1+8x+28x^2",
       "form": {
        "re": "^[^()]*$",
        "msg": "Right value. Now expand it fully, with no brackets."
       }
      },
      {
       "l": "b",
       "q": "$(1-3x)^5$",
       "t": "expr",
       "a": "1-15x+90x^2",
       "show": "1-15x+90x^2",
       "hint": "The $x^2$ term is $\\binom52(-3x)^2=10\\times9x^2$.",
       "form": {
        "re": "^[^()]*$",
        "msg": "Right value. Now expand it fully, with no brackets."
       }
      },
      {
       "l": "c",
       "q": "$\\left(2+\\tfrac{x}{2}\\right)^6$",
       "t": "expr",
       "a": "64+96x+60x^2",
       "show": "64+96x+60x^2",
       "hint": "$\\binom61(2^5)\\left(\\tfrac{x}{2}\\right)=6\\times32\\times\\tfrac{x}{2}$.",
       "form": {
        "re": "^[^()]*$",
        "msg": "Right value. Now expand it fully, with no brackets."
       }
      }
     ]
    }
   ]
  },
  {
   "id": "terms",
   "tab": "Particular terms",
   "num": "2",
   "title": "Finding a particular term",
   "note": "<div class=\"kp\">The term containing $b^r$ in the expansion of $(a+b)^n$ is</div><div class=\"dm\">$\\displaystyle \\binom{n}{r}a^{n-r}b^r$</div><div class=\"kp\">For the term independent of $x$, write the power of $x$ in the general term and set it equal to 0.</div>",
   "examples": [
    {
     "q": "Find the term independent of $x$ in $\\left(x+\\dfrac{2}{x}\\right)^6$.",
     "rows": [
      [
       "\\binom6r x^{6-r}\\left(\\frac2x\\right)^r=\\binom6r 2^r x^{6-2r}",
       "general term"
      ],
      [
       "6-2r=0 \\;\\Rightarrow\\; r=3",
       ""
      ],
      [
       "\\binom63 2^3=20\\times8=160",
       ""
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 3,
     "stem": "Find the coefficient of:",
     "calc": false,
     "hint": "Use $\\binom{n}{r}a^{n-r}b^r$. Include the sign and the number with $x$.",
     "parts": [
      {
       "l": "a",
       "q": "$x^2$ in the expansion of $(1+4x)^6$",
       "t": "num",
       "a": "240",
       "show": "240"
      },
      {
       "l": "b",
       "q": "$x^3$ in the expansion of $(2-x)^7$",
       "t": "num",
       "a": "-560",
       "show": "-560",
       "hint": "$\\binom73(2^4)(-x)^3=35\\times16\\times(-x^3)$."
      },
      {
       "l": "c",
       "q": "$x^4$ in the expansion of $(3+2x)^6$",
       "t": "num",
       "a": "2160",
       "show": "2160"
      }
     ]
    },
    {
     "n": 4,
     "stem": "Find the term independent of $x$ in the expansion of:",
     "calc": false,
     "hint": "Write the general term, collect the powers of $x$, and set the power equal to 0 to find $r$.",
     "parts": [
      {
       "l": "a",
       "q": "$\\left(x+\\dfrac{2}{x}\\right)^6$",
       "t": "num",
       "a": "160",
       "show": "160"
      },
      {
       "l": "b",
       "q": "$\\left(2x-\\dfrac{1}{x^2}\\right)^9$",
       "t": "num",
       "a": "-5376",
       "show": "-5376",
       "hint": "The power of $x$ is $(9-r)-2r=9-3r$, so $r=3$."
      },
      {
       "l": "c",
       "q": "$\\left(x^2+\\dfrac{3}{x}\\right)^6$",
       "t": "num",
       "a": "1215",
       "show": "1215",
       "hint": "The power of $x$ is $2(6-r)-r=12-3r$, so $r=4$."
      }
     ]
    },
    {
     "n": 5,
     "stem": "The coefficient of $x^2$ in the expansion of $(1+kx)^6$ is 135, where $k$ is a positive constant.",
     "calc": false,
     "hint": "The $x^2$ term is $\\binom62(kx)^2=15k^2x^2$.",
     "parts": [
      {
       "l": "a",
       "q": "Find $k$.",
       "t": "num",
       "a": "3",
       "show": "k=3"
      },
      {
       "l": "b",
       "q": "Find the coefficient of $x^3$.",
       "t": "num",
       "a": "540",
       "show": "540"
      }
     ]
    }
   ]
  },
  {
   "id": "products",
   "tab": "Products",
   "num": "3",
   "title": "Products of expansions",
   "note": "<div class=\"kp\">To find a coefficient in $(p+qx)(a+bx)^n$, expand $(a+bx)^n$ as far as you need, then collect only the pairs of terms that multiply to give the power you want.</div>",
   "examples": [
    {
     "q": "Find the coefficient of $x^2$ in $(2+x)(1-x)^5$.",
     "rows": [
      [
       "(1-x)^5=1-5x+10x^2-\\cdots",
       ""
      ],
      [
       "x^2:\\ 2\\times10x^2+x\\times(-5x)",
       "$2\\times x^2$ term, $x\\times x$ term"
      ],
      [
       "20-5=15",
       ""
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 6,
     "stem": "",
     "calc": false,
     "hint": "Expand $(1+2x)^6$ up to $x^2$. Then the $x^2$ terms come from $3\\times60x^2$ and $(-x)\\times12x$.",
     "parts": [
      {
       "l": "a",
       "q": "Find the first three terms of $(1+2x)^6$ in ascending powers of $x$.",
       "t": "expr",
       "a": "1+12x+60x^2",
       "show": "1+12x+60x^2",
       "form": {
        "re": "^[^()]*$",
        "msg": "Right value. Now expand it fully, with no brackets."
       }
      },
      {
       "l": "b",
       "q": "Hence find the coefficient of $x^2$ in the expansion of $(3-x)(1+2x)^6$.",
       "t": "num",
       "a": "168",
       "show": "168"
      }
     ]
    },
    {
     "n": 7,
     "stem": "",
     "calc": false,
     "hint": "$(2-x)^5=32-80x+80x^2-\\cdots$. The $x^2$ terms are $1\\times80x^2$ and $3x\\times(-80x)$.",
     "parts": [
      {
       "l": "a",
       "q": "Find the first three terms of $(2-x)^5$ in ascending powers of $x$.",
       "t": "expr",
       "a": "32-80x+80x^2",
       "show": "32-80x+80x^2",
       "form": {
        "re": "^[^()]*$",
        "msg": "Right value. Now expand it fully, with no brackets."
       }
      },
      {
       "l": "b",
       "q": "Hence find the coefficient of $x^2$ in the expansion of $(1+3x)(2-x)^5$.",
       "t": "num",
       "a": "-160",
       "show": "-160"
      }
     ]
    }
   ]
  },
  {
   "id": "ap",
   "tab": "Arithmetic progressions",
   "num": "4",
   "title": "Arithmetic progressions",
   "note": "<div class=\"kp\">An arithmetic progression (AP) adds the same <b>common difference</b> $d$ each time. With first term $a$:</div><div class=\"dm laws\">$\\displaystyle u_n=a+(n-1)d$ $\\displaystyle S_n=\\frac n2\\big(2a+(n-1)d\\big)=\\frac n2(a+l)$</div><div class=\"kp\">where $l$ is the last term.</div>",
   "examples": [
    {
     "q": "For the AP $5,\\,8,\\,11,\\ldots$ find the 20th term and the sum of the first 20 terms.",
     "rows": [
      [
       "a=5,\\ d=3",
       ""
      ],
      [
       "u_{20}=5+19\\times3=62",
       ""
      ],
      [
       "S_{20}=\\tfrac{20}{2}(10+19\\times3)=670",
       ""
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 8,
     "stem": "An arithmetic progression is $7,\\,11,\\,15,\\ldots$",
     "calc": false,
     "hint": "$a=7$ and $d=4$.",
     "parts": [
      {
       "l": "a",
       "q": "Find the 25th term.",
       "t": "num",
       "a": "103",
       "show": "103"
      },
      {
       "l": "b",
       "q": "Find the sum of the first 25 terms.",
       "t": "num",
       "a": "1375",
       "show": "1375"
      }
     ]
    },
    {
     "n": 9,
     "stem": "An arithmetic progression has first term 50 and common difference $-3$.",
     "calc": false,
     "hint": "$u_n=50-3(n-1)$.",
     "parts": [
      {
       "l": "a",
       "q": "Which term is the first negative term? Give the value of $n$.",
       "t": "num",
       "a": "18",
       "show": "n=18",
       "hint": "Solve $50-3(n-1)<0$: $n-1>16.7$."
      },
      {
       "l": "b",
       "q": "Find the sum of the first 20 terms.",
       "t": "num",
       "a": "430",
       "show": "430"
      }
     ]
    },
    {
     "n": 10,
     "stem": "The 4th term of an arithmetic progression is 17 and the 10th term is 41.",
     "calc": false,
     "hint": "$a+3d=17$ and $a+9d=41$. Subtract to find $d$.",
     "parts": [
      {
       "l": "a",
       "q": "Find the common difference.",
       "t": "num",
       "a": "4",
       "show": "d=4"
      },
      {
       "l": "b",
       "q": "Find the first term.",
       "t": "num",
       "a": "5",
       "show": "a=5"
      },
      {
       "l": "c",
       "q": "Find the sum of the first 30 terms.",
       "t": "num",
       "a": "1890",
       "show": "1890"
      }
     ]
    },
    {
     "n": 11,
     "stem": "Find the sum of all the multiples of 3 between 1 and 100.",
     "calc": false,
     "hint": "This is an AP $3,\\,6,\\ldots,\\,99$ with 33 terms. Use $S_n=\\tfrac n2(a+l)$.",
     "parts": [
      {
       "l": "",
       "q": "",
       "t": "num",
       "a": "1683",
       "show": "1683"
      }
     ]
    }
   ]
  },
  {
   "id": "gp",
   "tab": "Geometric progressions",
   "num": "5",
   "title": "Geometric progressions",
   "note": "<div class=\"kp\">A geometric progression (GP) multiplies by the same <b>common ratio</b> $r$ each time. With first term $a$:</div><div class=\"dm laws\">$\\displaystyle u_n=ar^{n-1}$ $\\displaystyle S_n=\\frac{a(1-r^n)}{1-r}$ $\\displaystyle S_\\infty=\\frac{a}{1-r}\\quad\\text{only when }-1<r<1$</div><div class=\"kp\">Find $r$ by dividing a term by the one before it.</div>",
   "examples": [
    {
     "q": "For the GP $3,\\,6,\\,12,\\ldots$ find the 10th term and the sum of the first 10 terms.",
     "rows": [
      [
       "a=3,\\ r=2",
       ""
      ],
      [
       "u_{10}=3\\times2^9=1536",
       ""
      ],
      [
       "S_{10}=\\frac{3(1-2^{10})}{1-2}=3069",
       ""
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 12,
     "stem": "A geometric progression is $2,\\,6,\\,18,\\ldots$",
     "calc": false,
     "hint": "$a=2$ and $r=3$.",
     "parts": [
      {
       "l": "a",
       "q": "Find the 8th term.",
       "t": "num",
       "a": "4374",
       "show": "4374"
      },
      {
       "l": "b",
       "q": "Find the sum of the first 8 terms.",
       "t": "num",
       "a": "6560",
       "show": "6560"
      }
     ]
    },
    {
     "n": 13,
     "stem": "A geometric progression is $80,\\,40,\\,20,\\ldots$",
     "calc": false,
     "hint": "$r=\\dfrac{40}{80}$.",
     "parts": [
      {
       "l": "a",
       "q": "Find the common ratio.",
       "t": "num",
       "a": "1/2",
       "show": "r=\\tfrac12"
      },
      {
       "l": "b",
       "q": "Find the sum to infinity.",
       "t": "num",
       "a": "160",
       "show": "160"
      },
      {
       "l": "c",
       "q": "Find the exact sum of the first 10 terms.",
       "t": "num",
       "a": "5115/32",
       "show": "\\tfrac{5115}{32}",
       "hint": "$S_{10}=\\dfrac{80\\left(1-\\left(\\tfrac12\\right)^{10}\\right)}{1-\\tfrac12}=160\\left(1-\\tfrac{1}{1024}\\right)$.",
       "exact": true
      }
     ]
    },
    {
     "n": 14,
     "stem": "The third term of a geometric progression is 18 and the sixth term is 486.",
     "calc": false,
     "hint": "$ar^2=18$ and $ar^5=486$. Divide: $r^3=27$.",
     "parts": [
      {
       "l": "a",
       "q": "Find the common ratio.",
       "t": "num",
       "a": "3",
       "show": "r=3"
      },
      {
       "l": "b",
       "q": "Find the first term.",
       "t": "num",
       "a": "2",
       "show": "a=2"
      },
      {
       "l": "c",
       "q": "Find the sum of the first 5 terms.",
       "t": "num",
       "a": "242",
       "show": "242"
      }
     ]
    },
    {
     "n": 15,
     "stem": "A geometric progression has first term 10 and sum to infinity 25.",
     "calc": false,
     "hint": "$\\dfrac{10}{1-r}=25$.",
     "parts": [
      {
       "l": "",
       "q": "Find the common ratio.",
       "t": "num",
       "a": "3/5",
       "show": "r=\\tfrac35"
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
   "note": "<div class=\"kp\">These questions are at the level of the exam-style questions in the Topic 12 revision booklet.</div>",
   "examples": [],
   "qs": [
    {
     "n": 16,
     "stem": "",
     "calc": false,
     "hint": "$\\binom81(2^7)\\left(\\tfrac x4\\right)=256x$ and $\\binom82(2^6)\\left(\\tfrac x4\\right)^2=112x^2$.",
     "parts": [
      {
       "l": "a",
       "q": "Find the first three terms in the expansion of $\\left(2+\\tfrac{x}{4}\\right)^8$, in ascending powers of $x$.",
       "t": "expr",
       "a": "256+256x+112x^2",
       "show": "256+256x+112x^2",
       "form": {
        "re": "^[^()]*$",
        "msg": "Right value. Now expand it fully, with no brackets."
       },
       "marks": 3
      },
      {
       "l": "b",
       "q": "Hence find the coefficient of $x^2$ in the expansion of $(1-2x)\\left(2+\\tfrac{x}{4}\\right)^8$.",
       "t": "num",
       "a": "-400",
       "show": "-400",
       "marks": 2
      }
     ]
    },
    {
     "n": 17,
     "stem": "The first term of an arithmetic progression is 4 and the sum of the first 10 terms is 175.",
     "calc": false,
     "hint": "$\\tfrac{10}{2}(8+9d)=175$.",
     "parts": [
      {
       "l": "a",
       "q": "Find the common difference.",
       "t": "num",
       "a": "3",
       "show": "d=3",
       "marks": 2
      },
      {
       "l": "b",
       "q": "Find the least number of terms for which the sum is greater than 1000.",
       "t": "num",
       "a": "26",
       "show": "n=26",
       "hint": "$\\tfrac n2(8+3(n-1))>1000$ gives $3n^2+5n-2000>0$. Check $n=25$ carefully: $S_{25}$ is exactly 1000.",
       "marks": 3
      }
     ]
    },
    {
     "n": 18,
     "stem": "The second term of a geometric progression is 18 and the fourth term is 8. The common ratio is positive.",
     "calc": true,
     "hint": "$ar=18$ and $ar^3=8$, so $r^2=\\tfrac{8}{18}$.",
     "parts": [
      {
       "l": "a",
       "q": "Find the common ratio.",
       "t": "num",
       "a": "2/3",
       "show": "r=\\tfrac23",
       "marks": 2
      },
      {
       "l": "b",
       "q": "Find the sum to infinity.",
       "t": "num",
       "a": "81",
       "show": "81",
       "hint": "The first term is $18\\div\\tfrac23=27$.",
       "marks": 2
      },
      {
       "l": "c",
       "q": "Find the least value of $n$ for which the difference between the sum to infinity and the sum of the first $n$ terms is less than 0.1.",
       "t": "num",
       "a": "17",
       "show": "n=17",
       "hint": "$S_\\infty-S_n=81\\left(\\tfrac23\\right)^n<0.1$. Take logs: $n>\\dfrac{\\lg810}{\\lg1.5}=16.5$.",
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
  "frac",
  "br",
  "sqrt"
 ]
};
const GRAPHS = {

};
