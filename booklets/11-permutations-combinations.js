/* 0606 Permutations and combinations booklet: generated from the booklet spec */
const WORKSHEET = {
 "id": "11",
 "pdf": "pdfs/0606-11-permutations-combinations.pdf",
 "course": "Additional Mathematics 0606",
 "topic": "Permutations and combinations",
 "num": "11",
 "sections": [
  {
   "id": "arrange",
   "tab": "Warm-up",
   "num": "1",
   "title": "Warm-up: factorials and arrangements",
   "note": "<div class=\"kp\">The number of ways to arrange $n$ different objects in a line is</div><div class=\"dm\">$\\displaystyle n!=n\\times(n-1)\\times(n-2)\\times\\cdots\\times2\\times1$</div><div class=\"kp\">This works because there are $n$ choices for the first place, then $n-1$ for the second, and so on. By definition, $0!=1$.</div>",
   "examples": [
    {
     "q": "In how many ways can 5 different books be arranged on a shelf?",
     "rows": [
      [
       "5\\times4\\times3\\times2\\times1=5!=120",
       "5 choices, then 4, then 3, …"
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 1,
     "stem": "Work out each of these without a calculator.",
     "calc": false,
     "hint": "Write the factorials out and cancel: $\\dfrac{8!}{6!}=8\\times7$.",
     "parts": [
      {
       "l": "a",
       "q": "$5!$",
       "t": "num",
       "a": "120",
       "show": "120"
      },
      {
       "l": "b",
       "q": "$\\dfrac{8!}{6!}$",
       "t": "num",
       "a": "56",
       "show": "56"
      },
      {
       "l": "c",
       "q": "$\\dfrac{10!}{3!\\,7!}$",
       "t": "num",
       "a": "120",
       "show": "120",
       "hint": "$\\dfrac{10\\times9\\times8}{3\\times2\\times1}$."
      }
     ]
    },
    {
     "n": 2,
     "stem": "How many different arrangements are there of:",
     "calc": false,
     "hint": "Count the objects and use $n!$.",
     "parts": [
      {
       "l": "a",
       "q": "6 different books in a row?",
       "t": "num",
       "a": "720",
       "show": "720"
      },
      {
       "l": "b",
       "q": "the letters of the word MONDAY?",
       "t": "num",
       "a": "720",
       "show": "720"
      },
      {
       "l": "c",
       "q": "4 people sitting in a row of 4 chairs?",
       "t": "num",
       "a": "24",
       "show": "24"
      }
     ]
    }
   ]
  },
  {
   "id": "restrict",
   "tab": "Restrictions",
   "num": "2",
   "title": "Arrangements with restrictions",
   "note": "<div class=\"kp\"><b>Fixed positions:</b> fill the restricted places first, then arrange the rest.</div><div class=\"kp\"><b>Together:</b> glue the objects into one block. Arrange the block with the other objects, then multiply by the ways to arrange inside the block.</div><div class=\"kp\"><b>Not together:</b> total arrangements minus the arrangements where they are together.</div>",
   "examples": [
    {
     "q": "Find the number of arrangements of the letters of FRIDAY in which the two vowels are together.",
     "rows": [
      [
       "\\text{block }[IA]+F,\\,R,\\,D,\\,Y \\;\\Rightarrow\\; 5!=120",
       "5 things to arrange"
      ],
      [
       "\\times2! \\text{ for the block} \\;\\Rightarrow\\; 240",
       "IA or AI"
      ],
      [
       "\\text{not together}: 720-240=480",
       "total minus together"
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 3,
     "stem": "The letters of the word PLANET are arranged in a line. Find the number of arrangements:",
     "calc": false,
     "hint": "PLANET has 6 different letters, including the two vowels A and E. Deal with any restriction first.",
     "parts": [
      {
       "l": "a",
       "q": "with no restrictions",
       "t": "num",
       "a": "720",
       "show": "720"
      },
      {
       "l": "b",
       "q": "that start with P",
       "t": "num",
       "a": "120",
       "show": "120"
      },
      {
       "l": "c",
       "q": "that start with P and end with T",
       "t": "num",
       "a": "24",
       "show": "24"
      },
      {
       "l": "d",
       "q": "that start with a vowel",
       "t": "num",
       "a": "240",
       "show": "240",
       "hint": "2 choices for the first letter, then $5!$ for the rest."
      },
      {
       "l": "e",
       "q": "in which the two vowels are next to each other",
       "t": "num",
       "a": "240",
       "show": "240"
      },
      {
       "l": "f",
       "q": "in which the two vowels are not next to each other",
       "t": "num",
       "a": "480",
       "show": "480",
       "hint": "Total minus together: $720-240$."
      }
     ]
    },
    {
     "n": 4,
     "stem": "Three boys and four girls stand in a row. Find the number of arrangements in which:",
     "calc": false,
     "hint": "Treat the boys and girls as 7 different people.",
     "parts": [
      {
       "l": "a",
       "q": "there are no restrictions",
       "t": "num",
       "a": "5040",
       "show": "5040"
      },
      {
       "l": "b",
       "q": "the four girls stand together",
       "t": "num",
       "a": "576",
       "show": "576",
       "hint": "The girls make one block: arrange 4 things ($4!$), then the girls inside the block ($4!$)."
      },
      {
       "l": "c",
       "q": "boys and girls alternate",
       "t": "num",
       "a": "144",
       "show": "144",
       "hint": "The only pattern is G B G B G B G. Arrange the girls in their places and the boys in theirs."
      },
      {
       "l": "d",
       "q": "there is a boy at each end",
       "t": "num",
       "a": "720",
       "show": "720",
       "hint": "3 choices for the left end, 2 for the right end, then $5!$ for the middle."
      }
     ]
    }
   ]
  },
  {
   "id": "perm",
   "tab": "Permutations",
   "num": "3",
   "title": "Permutations: choosing in order",
   "note": "<div class=\"kp\">The number of ways to choose $r$ objects from $n$ and arrange them, so that <b>order matters</b>, is</div><div class=\"dm\">$\\displaystyle {}^nP_r=\\frac{n!}{(n-r)!}$</div><div class=\"kp\">Use it for codes, numbers, and roles such as first, second and third.</div>",
   "examples": [
    {
     "q": "How many 3-digit numbers can be made from the digits 1 to 6 if no digit is repeated? How many of them are odd?",
     "rows": [
      [
       "{}^6P_3=6\\times5\\times4=120",
       ""
      ],
      [
       "\\text{odd: last digit }1,3\\text{ or }5 \\;\\Rightarrow\\; 3\\times{}^5P_2=3\\times20=60",
       "fill the last place first"
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 5,
     "stem": "Work out each of these.",
     "calc": false,
     "hint": "${}^nP_r=n\\times(n-1)\\times\\cdots$ with $r$ numbers multiplied.",
     "parts": [
      {
       "l": "a",
       "q": "${}^5P_3$",
       "t": "num",
       "a": "60",
       "show": "60"
      },
      {
       "l": "b",
       "q": "${}^7P_2$",
       "t": "num",
       "a": "42",
       "show": "42"
      }
     ]
    },
    {
     "n": 6,
     "stem": "A 4-digit code is made from the digits 1 to 9. No digit can be used more than once.",
     "calc": false,
     "hint": "Fill any restricted place first: the last digit for an even code, the first digit for a code over 5000.",
     "parts": [
      {
       "l": "a",
       "q": "How many codes are possible?",
       "t": "num",
       "a": "3024",
       "show": "3024"
      },
      {
       "l": "b",
       "q": "How many of the codes are even?",
       "t": "num",
       "a": "1344",
       "show": "1344",
       "hint": "4 choices for the last digit (2, 4, 6, 8), then ${}^8P_3$ for the other three."
      },
      {
       "l": "c",
       "q": "How many of the codes are greater than 5000?",
       "t": "num",
       "a": "1680",
       "show": "1680",
       "hint": "The first digit must be 5, 6, 7, 8 or 9."
      }
     ]
    },
    {
     "n": 7,
     "stem": "A club has 10 members. A president, a secretary and a treasurer are chosen from them.",
     "calc": false,
     "hint": "The roles are different, so order matters: ${}^{10}P_3$.",
     "parts": [
      {
       "l": "",
       "q": "In how many ways can this be done?",
       "t": "num",
       "a": "720",
       "show": "720"
      }
     ]
    }
   ]
  },
  {
   "id": "comb",
   "tab": "Combinations",
   "num": "4",
   "title": "Combinations: choosing a group",
   "note": "<div class=\"kp\">The number of ways to choose $r$ objects from $n$ when <b>order does not matter</b> is</div><div class=\"dm\">$\\displaystyle {}^nC_r=\\binom{n}{r}=\\frac{n!}{r!\\,(n-r)!}$</div><div class=\"kp\">For groups made of two kinds, multiply the choices from each kind. \"At least one\" is often easiest as total minus none.</div>",
   "examples": [
    {
     "q": "A committee of 3 is chosen from 5 men and 4 women. In how many ways can it contain exactly 2 women?",
     "rows": [
      [
       "{}^4C_2\\times{}^5C_1=6\\times5=30",
       "2 of the women and 1 of the men"
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 8,
     "stem": "Work out each of these.",
     "calc": false,
     "hint": "${}^nC_r=\\dfrac{{}^nP_r}{r!}$.",
     "parts": [
      {
       "l": "a",
       "q": "${}^6C_2$",
       "t": "num",
       "a": "15",
       "show": "15"
      },
      {
       "l": "b",
       "q": "${}^{10}C_3$",
       "t": "num",
       "a": "120",
       "show": "120"
      },
      {
       "l": "c",
       "q": "${}^8C_8$",
       "t": "num",
       "a": "1",
       "show": "1"
      }
     ]
    },
    {
     "n": 9,
     "stem": "A team of 5 players is chosen from a squad of 12.",
     "calc": false,
     "hint": "Order does not matter in a team: ${}^{12}C_5$.",
     "parts": [
      {
       "l": "",
       "q": "How many different teams are possible?",
       "t": "num",
       "a": "792",
       "show": "792"
      }
     ]
    },
    {
     "n": 10,
     "stem": "A committee of 4 people is chosen from 6 men and 5 women. Find the number of committees that:",
     "calc": false,
     "hint": "Choose the men and the women separately and multiply.",
     "parts": [
      {
       "l": "a",
       "q": "can be chosen with no restrictions",
       "t": "num",
       "a": "330",
       "show": "330"
      },
      {
       "l": "b",
       "q": "contain 2 men and 2 women",
       "t": "num",
       "a": "150",
       "show": "150"
      },
      {
       "l": "c",
       "q": "contain at least one woman",
       "t": "num",
       "a": "315",
       "show": "315",
       "hint": "Total minus the committees with no women: $330-{}^6C_4$."
      },
      {
       "l": "d",
       "q": "contain more women than men",
       "t": "num",
       "a": "65",
       "show": "65",
       "hint": "3 women and 1 man, or 4 women. Add the two cases."
      }
     ]
    }
   ]
  },
  {
   "id": "mixed",
   "tab": "Mixed problems",
   "num": "5",
   "title": "Mixed problems",
   "note": "<div class=\"kp\">Ask: <b>does order matter?</b> If yes, use permutations; if no, combinations. Split harder problems into separate cases and <b>add</b> them. Within one case, <b>multiply</b> the choices for each stage.</div><div class=\"kp\">If particular people must be included, put them in first and choose the rest from those left. If they must be left out, remove them from the pool.</div>",
   "examples": [
    {
     "q": "Ana and Ben are two of 9 people. A group of 4 is chosen from the 9. How many groups contain both Ana and Ben?",
     "rows": [
      [
       "\\text{Ana and Ben are in: choose }2\\text{ more from }7",
       ""
      ],
      [
       "{}^7C_2=21",
       ""
      ]
     ]
    }
   ],
   "qs": [
    {
     "n": 11,
     "stem": "A cricket team of 6 is chosen from 7 batters and 5 bowlers. Find the number of teams that contain:",
     "calc": false,
     "hint": "Choose the bowlers and the batters separately and multiply. For \"at least\", add cases or use total minus the cases you do not want.",
     "parts": [
      {
       "l": "a",
       "q": "exactly 2 bowlers",
       "t": "num",
       "a": "350",
       "show": "350"
      },
      {
       "l": "b",
       "q": "at least 2 bowlers",
       "t": "num",
       "a": "812",
       "show": "812",
       "hint": "Total ${}^{12}C_6=924$, minus no bowlers (${}^7C_6$), minus one bowler (${}^5C_1\\times{}^7C_5$)."
      }
     ]
    },
    {
     "n": 12,
     "stem": "A group of 4 people is chosen from 9 people, who include Ana and Ben. Find the number of groups that contain:",
     "calc": false,
     "hint": "Both in: choose 2 more from 7. Neither: choose all 4 from the other 7. Exactly one: choose which one, then 3 from the other 7.",
     "parts": [
      {
       "l": "a",
       "q": "both Ana and Ben",
       "t": "num",
       "a": "21",
       "show": "21"
      },
      {
       "l": "b",
       "q": "neither Ana nor Ben",
       "t": "num",
       "a": "35",
       "show": "35"
      },
      {
       "l": "c",
       "q": "exactly one of Ana and Ben",
       "t": "num",
       "a": "70",
       "show": "70"
      }
     ]
    },
    {
     "n": 13,
     "stem": "Three-digit numbers are made from the digits 1, 2, 3, 4, 5 and 6. No digit is used more than once.",
     "calc": false,
     "hint": "The first digit must be 3, 4 or 5. Then fill the other two places.",
     "parts": [
      {
       "l": "",
       "q": "How many of these numbers are between 300 and 600?",
       "t": "num",
       "a": "60",
       "show": "60"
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
   "note": "<div class=\"kp\">These questions are at the level of the exam-style questions in the Topic 11 revision booklet.</div>",
   "examples": [],
   "qs": [
    {
     "n": 14,
     "stem": "The letters of the word ORANGES are arranged in a line.",
     "calc": false,
     "hint": "ORANGES has 7 different letters, including 3 vowels (O, A, E).",
     "parts": [
      {
       "l": "a",
       "q": "Find the number of different arrangements.",
       "t": "num",
       "a": "5040",
       "show": "5040",
       "marks": 1
      },
      {
       "l": "b",
       "q": "Find the number of arrangements that begin and end with a vowel.",
       "t": "num",
       "a": "720",
       "show": "720",
       "hint": "$3\\times2$ ways for the two ends, then $5!$ for the middle.",
       "marks": 2
      },
      {
       "l": "c",
       "q": "Find the number of arrangements in which N and S are not next to each other.",
       "t": "num",
       "a": "3600",
       "show": "3600",
       "hint": "Together: $6!\\times2$. Not together: $5040-1440$.",
       "marks": 3
      }
     ]
    },
    {
     "n": 15,
     "stem": "A committee of 5 is chosen from 7 teachers and 4 students.",
     "calc": false,
     "hint": "Choose teachers and students separately and multiply.",
     "parts": [
      {
       "l": "a",
       "q": "Find the number of possible committees.",
       "t": "num",
       "a": "462",
       "show": "462",
       "marks": 1
      },
      {
       "l": "b",
       "q": "Find the number of committees with exactly 2 students.",
       "t": "num",
       "a": "210",
       "show": "210",
       "marks": 2
      },
      {
       "l": "c",
       "q": "Find the number of committees with at least one student.",
       "t": "num",
       "a": "441",
       "show": "441",
       "marks": 2
      },
      {
       "l": "d",
       "q": "One teacher refuses to be on the committee with one particular student. Find the number of possible committees.",
       "t": "num",
       "a": "378",
       "show": "378",
       "hint": "Total minus the committees with both of them: if both are in, choose 3 more from 9.",
       "marks": 3
      }
     ]
    },
    {
     "n": 16,
     "stem": "Four-digit numbers are made from the digits 0, 1, 2, 3, 4, 5 and 6. No digit is used more than once, and a number cannot start with 0.",
     "calc": false,
     "hint": "Fill the most restricted place first.",
     "parts": [
      {
       "l": "a",
       "q": "How many such numbers are there?",
       "t": "num",
       "a": "720",
       "show": "720",
       "hint": "6 choices for the first digit (not 0), then $6\\times5\\times4$.",
       "marks": 2
      },
      {
       "l": "b",
       "q": "How many of them are odd?",
       "t": "num",
       "a": "300",
       "show": "300",
       "hint": "Last digit 1, 3 or 5 (3 ways). First digit: not 0 and not the last digit (5 ways). Then $5\\times4$ for the middle.",
       "marks": 3
      }
     ]
    }
   ]
  }
 ],
 "keys": [
  "fact",
  "frac",
  "br"
 ]
};
const GRAPHS = {

};
