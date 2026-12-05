"""Content for the seven Foundations booklets (IGCSE skills that 0606 builds on).

Each booklet has a few short sections (key idea, one worked example, questions) and ends with
"Exam style": the skill as it turns up inside 0606 questions.

Text fields use $...$ for maths and <b>...</b> for bold. 'rows' and 'show' are LaTeX without $.
'web' is extra typing guidance shown online only. Other part fields are passed to the answer engine.
'chk' (optional) is a number the builder compares with the answer, as an independent check.
"""
from math import sin, cos, tan, asin, acos, atan, sqrt, pi, radians, degrees

D = radians  # degrees to radians, for the numeric checks

PT = "Type each solution as a point (x, y), separated by commas, e.g. (3, 4), (−4, −3)."
LIST = "Type all the solutions, separated by commas."
EXP = "^(?:[^(]|\\^\\()*$"            # no brackets except in powers: fully expanded
TWO = "^\\([^()]+\\)\\([^()]+\\)$"     # a product of two brackets
ONEFRAC = "^[^/]*/[^/]*$"              # a single fraction
POWER = "^([0-9.]+(/[0-9]+)?)?x(\\^\\(?-?[0-9/.]+\\)?)?$"  # k x^n
F3SF = lambda v: float(f"{v:.6g}")

BOOKLETS = [
# ---------------------------------------------------------------- F1
{
 "id": "F1", "slug": "algebraic-manipulation", "name": "Algebraic manipulation",
 "sections": [
  {"id": "expand", "tab": "Brackets", "title": "Expanding and factorising",
   "note": {"text": "To expand, multiply every term in one bracket by every term in the other. To factorise, take out the highest common factor first, then look for two brackets. Remember $a^2-b^2=(a-b)(a+b)$."},
   "examples": [{"q": "Factorise $2x^2+7x-15$.",
     "rows": [["2x^2+10x-3x-15", "two numbers that multiply to $-30$ and add to $7$"],
              ["2x(x+5)-3(x+5)", "factorise in pairs"],
              ["(2x-3)(x+5)", ""]]}],
   "qs": [
    {"stem": "Expand and simplify.", "calc": False, "hint": "Multiply every term in the first bracket by every term in the second, then collect like terms.",
     "parts": [
      {"l": "a", "q": "$(x+4)(x-7)$", "t": "expr", "a": "x^2-3x-28", "show": "x^2-3x-28", "form": {"re": EXP, "msg": "Right expression. Now expand the brackets fully."}},
      {"l": "b", "q": "$(3x-2)^2$", "t": "expr", "a": "9x^2-12x+4", "show": "9x^2-12x+4", "form": {"re": EXP, "msg": "Right expression. Now expand the brackets fully."}, "hints": [{"e": "9x^2+4", "msg": "$(3x-2)^2$ means $(3x-2)(3x-2)$: don't forget the middle terms."}]},
      {"l": "c", "q": "$(x+1)(x^2-2x+3)$", "t": "expr", "a": "x^3-x^2+x+3", "show": "x^3-x^2+x+3", "form": {"re": EXP, "msg": "Right expression. Now expand the brackets fully."}}]},
    {"stem": "Factorise fully.", "calc": False, "hint": "Take out any common factor first. Then find two brackets, checking by expanding.",
     "parts": [
      {"l": "a", "q": "$6x^2-9x$", "t": "expr", "a": "3x(2x-3)", "show": "3x(2x-3)", "form": {"re": "^3x\\([^()]+\\)$|^\\([^()]+\\)3x$", "msg": "Right, but not fully factorised: take out the highest common factor, $3x$."}},
      {"l": "b", "q": "$x^2-5x-14$", "t": "expr", "a": "(x-7)(x+2)", "show": "(x-7)(x+2)", "form": {"re": TWO, "msg": "Write it as two brackets."}},
      {"l": "c", "q": "$3x^2+10x-8$", "t": "expr", "a": "(3x-2)(x+4)", "show": "(3x-2)(x+4)", "form": {"re": TWO, "msg": "Write it as two brackets."}, "hint": "Find two numbers that multiply to $3\\times(-8)=-24$ and add to $10$."},
      {"l": "d", "q": "$4x^2-25$", "t": "expr", "a": "(2x-5)(2x+5)", "show": "(2x-5)(2x+5)", "form": {"re": TWO, "msg": "Write it as two brackets."}, "hint": "This is a difference of two squares: $(2x)^2-5^2$."},
      {"l": "e", "q": "$2x^3-18x$", "t": "expr", "a": "2x(x-3)(x+3)", "show": "2x(x-3)(x+3)", "form": {"re": "^2x\\([^()]+\\)\\([^()]+\\)$", "msg": "Nearly: factorise the bracket further. $x^2-9$ is a difference of two squares."}}]}]},
  {"id": "rearrange", "tab": "Rearranging", "title": "Rearranging formulae",
   "note": {"text": "Do the same to both sides until the letter is on its own. If the letter appears twice, collect those terms on one side and factorise it out."},
   "examples": [{"q": "Make $x$ the subject of $y=\\dfrac{2x+1}{x-3}$.",
     "rows": [["y(x-3)=2x+1", "multiply both sides by $x-3$"],
              ["xy-2x=3y+1", "collect the $x$ terms on one side"],
              ["x(y-2)=3y+1 \\;\\Rightarrow\\; x=\\dfrac{3y+1}{y-2}", "factorise out $x$"]]}],
   "qs": [
    {"stem": "Make $x$ the subject of each formula.", "calc": False, "hint": "Undo each operation in reverse order. If $x$ appears twice, collect the $x$ terms and factorise.",
     "parts": [
      {"l": "a", "q": "$y=5x-3$", "t": "expr", "a": "(y+3)/5", "vars": ["y"], "show": "x=\\dfrac{y+3}{5}"},
      {"l": "b", "q": "$y=\\sqrt{x-2}$", "t": "expr", "a": "y^2+2", "vars": ["y"], "show": "x=y^2+2", "hint": "Square both sides first.", "dom": [0.5, 3]},
      {"l": "c", "q": "$ax+b=3x$", "t": "expr", "a": "b/(3-a)", "vars": ["a", "b"], "show": "x=\\dfrac{b}{3-a}", "hint": "Collect the $x$ terms: $b=3x-ax=x(3-a)$.", "dom": [-2, 2]},
      {"l": "d", "q": "$y=\\dfrac{x+2}{x-1}$", "t": "expr", "a": "(y+2)/(y-1)", "vars": ["y"], "show": "x=\\dfrac{y+2}{y-1}", "hint": "Multiply by $x-1$, then collect the $x$ terms: $xy-x=y+2$."}]}]},
  {"id": "fractions", "tab": "Fractions", "title": "Algebraic fractions",
   "note": {"text": "Add or subtract fractions by writing them over a common denominator. To simplify, factorise first, then cancel common <b>factors</b>, never single terms."},
   "examples": [{"q": "Simplify $\\dfrac{x^2-9}{x^2+x-6}$.",
     "rows": [["\\dfrac{(x-3)(x+3)}{(x+3)(x-2)}", "factorise the top and the bottom"],
              ["\\dfrac{x-3}{x-2}", "cancel the common factor $(x+3)$"]]}],
   "qs": [
    {"stem": "Simplify, writing each answer as a single fraction.", "calc": False, "hint": "Factorise and cancel, or use a common denominator.",
     "parts": [
      {"l": "a", "q": "$\\dfrac{x^2-4x}{x^2-16}$", "t": "expr", "a": "x/(x+4)", "show": "\\dfrac{x}{x+4}", "form": {"re": "^[^\\^]*$", "msg": "Right value, but it can be simplified: factorise and cancel."}},
      {"l": "b", "q": "$\\dfrac{2}{x+1}+\\dfrac{3}{x-2}$", "t": "expr", "a": "(5x-1)/((x+1)(x-2))", "show": "\\dfrac{5x-1}{(x+1)(x-2)}", "form": {"re": ONEFRAC, "msg": "Right value. Now write it as a single fraction."}, "hint": "The common denominator is $(x+1)(x-2)$. The top is $2(x-2)+3(x+1)$."},
      {"l": "c", "q": "$\\dfrac{x}{x-3}-\\dfrac{2}{x}$", "t": "expr", "a": "(x^2-2x+6)/(x(x-3))", "show": "\\dfrac{x^2-2x+6}{x(x-3)}", "form": {"re": ONEFRAC, "msg": "Right value. Now write it as a single fraction."}, "hint": "The top is $x\\times x-2(x-3)$: watch the sign of the last term."}]}]},
  {"id": "exam", "tab": "Exam style", "title": "Exam style",
   "note": {"text": "In 0606 these skills appear inside bigger questions, such as finding an inverse function or combining fractions."},
   "examples": [],
   "qs": [
    {"stem": None, "calc": False, "hint": "Get $\\dfrac{2}{x+1}$ on its own first, then flip both sides.",
     "parts": [{"l": "", "q": "Make $x$ the subject of $y=3-\\dfrac{2}{x+1}$, giving your answer as a single fraction.", "t": "expr", "a": "(y-1)/(3-y)", "vars": ["y"], "show": "x=\\dfrac{y-1}{3-y}", "marks": 3}]},
    {"stem": None, "calc": False, "hint": "Use the common denominator $(x-1)(x+1)=x^2-1$. The top is $(x+2)(x+1)-3(x-1)$.",
     "parts": [{"l": "", "q": "Write $\\dfrac{x+2}{x-1}-\\dfrac{3}{x+1}$ as a single fraction in its simplest form.", "t": "expr", "a": "(x^2+5)/(x^2-1)", "show": "\\dfrac{x^2+5}{x^2-1}", "form": {"re": ONEFRAC, "msg": "Right value. Now write it as a single fraction."}, "marks": 3}]}]}
 ]},
# ---------------------------------------------------------------- F2
{
 "id": "F2", "slug": "indices-and-surds", "name": "Indices and surds",
 "sections": [
  {"id": "indices", "tab": "Indices", "title": "Laws of indices",
   "note": {"text": "For any base $a>0$:",
            "laws": ["a^m\\times a^n=a^{m+n}\\qquad a^m\\div a^n=a^{m-n}\\qquad (a^m)^n=a^{mn}",
                     "a^0=1\\qquad a^{-n}=\\dfrac{1}{a^n}\\qquad a^{\\frac{m}{n}}=\\left(\\sqrt[n]{a}\\right)^m"]},
   "examples": [{"q": "Evaluate $27^{-\\frac23}$.",
     "rows": [["27^{\\frac13}=3", "the cube root"],
              ["3^2=9", "then square"],
              ["27^{-\\frac23}=\\dfrac19", "the negative power gives the reciprocal"]]}],
   "qs": [
    {"stem": "Evaluate, without a calculator.", "calc": False, "hint": "Deal with the root (the bottom of the power) first, then the power, then the reciprocal if the power is negative.",
     "parts": [
      {"l": "a", "q": "$16^{\\frac34}$", "t": "num", "a": "8", "show": "8", "chk": 16 ** 0.75},
      {"l": "b", "q": "$8^{-\\frac23}$", "t": "num", "a": "1/4", "show": "\\tfrac14", "chk": 8 ** (-2 / 3), "wrong": [{"v": "4", "msg": "That's $8^{\\frac23}$. The negative power means you need the reciprocal."}]},
      {"l": "c", "q": "$\\left(\\dfrac49\\right)^{-\\frac12}$", "t": "num", "a": "3/2", "show": "\\tfrac32", "chk": (4 / 9) ** -0.5},
      {"l": "d", "q": "$125^{\\frac23}\\times5^{-1}$", "t": "num", "a": "5", "show": "5", "chk": 125 ** (2 / 3) / 5}]},
    {"stem": "Simplify, giving each answer in the form $kx^n$.", "calc": False, "hint": "Multiply: add the powers. Divide: subtract them. Power of a power: multiply them. A root is a power of $\\tfrac12$.",
     "web": "Type powers with ^, e.g. 2x^(3/2) or x^-2.",
     "parts": [
      {"l": "a", "q": "$x^3\\times x^{-5}$", "t": "expr", "a": "x^(-2)", "show": "x^{-2}", "dom": [0.5, 3], "form": {"re": POWER, "msg": "Right value. Write it as a single power of $x$."}},
      {"l": "b", "q": "$\\left(2x^{\\frac12}\\right)^4$", "t": "expr", "a": "16x^2", "show": "16x^2", "dom": [0.5, 3], "form": {"re": POWER, "msg": "Right value. Write it in the form $kx^n$."}, "hints": [{"e": "2x^2", "msg": "The 2 is raised to the power 4 as well."}]},
      {"l": "c", "q": "$\\dfrac{6x^5}{3x^{\\frac12}}$", "t": "expr", "a": "2x^(9/2)", "show": "2x^{\\frac92}", "dom": [0.5, 3], "form": {"re": POWER, "msg": "Right value. Write it in the form $kx^n$."}},
      {"l": "d", "q": "$\\sqrt{x}\\times x^{\\frac32}$", "t": "expr", "a": "x^2", "show": "x^2", "dom": [0.5, 3], "form": {"re": POWER, "msg": "Right value. Write it as a single power of $x$."}}]}]},
  {"id": "surds", "tab": "Surds", "title": "Surds",
   "note": {"text": "Use $\\sqrt{ab}=\\sqrt a\\sqrt b$ to simplify, taking out the largest square factor. To rationalise $\\dfrac{1}{a+\\sqrt b}$, multiply the top and bottom by $a-\\sqrt b$."},
   "examples": [{"q": "Rationalise the denominator of $\\dfrac{3}{2-\\sqrt3}$.",
     "rows": [["\\dfrac{3(2+\\sqrt3)}{(2-\\sqrt3)(2+\\sqrt3)}", "multiply top and bottom by $2+\\sqrt3$"],
              ["=\\dfrac{6+3\\sqrt3}{4-3}=6+3\\sqrt3", "the bottom is a difference of two squares"]]}],
   "qs": [
    {"stem": "Simplify.", "calc": False, "hint": "Look for square factors such as 4, 9, 16 or 25. Expand brackets as usual, using $\\sqrt a\\times\\sqrt a=a$.",
     "web": "Type a root like 4sqrt3 or 4√3.",
     "parts": [
      {"l": "a", "q": "$\\sqrt{48}$", "t": "num", "a": "4sqrt(3)", "show": "4\\sqrt3", "exact": True, "chk": sqrt(48)},
      {"l": "b", "q": "$\\sqrt{50}+\\sqrt{18}$", "t": "num", "a": "8sqrt(2)", "show": "8\\sqrt2", "exact": True, "chk": sqrt(50) + sqrt(18)},
      {"l": "c", "q": "$(3+\\sqrt2)(3-\\sqrt2)$", "t": "num", "a": "7", "show": "7", "chk": (3 + sqrt(2)) * (3 - sqrt(2))},
      {"l": "d", "q": "$(2+\\sqrt5)^2$", "t": "num", "a": "9+4sqrt(5)", "show": "9+4\\sqrt5", "exact": True, "chk": (2 + sqrt(5)) ** 2}]},
    {"stem": "Rationalise the denominator, simplifying your answer.", "calc": False, "hint": "Multiply the top and bottom by the denominator with the sign in the middle changed.",
     "parts": [
      {"l": "a", "q": "$\\dfrac{6}{\\sqrt3}$", "t": "num", "a": "2sqrt(3)", "show": "2\\sqrt3", "exact": True, "chk": 6 / sqrt(3)},
      {"l": "b", "q": "$\\dfrac{4}{3-\\sqrt5}$", "t": "num", "a": "3+sqrt(5)", "show": "3+\\sqrt5", "exact": True, "chk": 4 / (3 - sqrt(5))},
      {"l": "c", "q": "$\\dfrac{1+\\sqrt2}{\\sqrt2-1}$", "t": "num", "a": "3+2sqrt(2)", "show": "3+2\\sqrt2", "exact": True, "chk": (1 + sqrt(2)) / (sqrt(2) - 1)}]}]},
  {"id": "exam", "tab": "Exam style", "title": "Exam style",
   "note": {"text": "In 0606 you need these skills for exponential equations, exact answers and non-calculator surd work."},
   "examples": [],
   "qs": [
    {"stem": None, "calc": False, "hint": "Write both sides as powers of 2: $8=2^3$. Then the powers must be equal.",
     "parts": [{"l": "", "q": "Solve $2^{2x+1}=8^{x-1}$.", "t": "list", "a": ["4"], "show": "x=4", "marks": 3}]},
    {"stem": None, "calc": False, "hint": "Multiply the top and bottom by $2+\\sqrt3$.",
     "parts": [{"l": "", "q": "Without using a calculator, write $\\dfrac{5+\\sqrt3}{2-\\sqrt3}$ in the form $a+b\\sqrt3$, where $a$ and $b$ are integers.", "t": "fill", "show": "13+7\\sqrt3",
                "pieces": [{"s": 0}, {"tex": "+"}, {"s": 1}, {"tex": "\\sqrt3"}], "slots": [{"a": "13"}, {"a": "7"}], "marks": 3, "chk": (5 + sqrt(3)) / (2 - sqrt(3)), "chkv": 13 + 7 * sqrt(3)}]},
    {"stem": None, "calc": False, "hint": "Cube both sides of $x^{\\frac23}=9$ to get $x^2=729$. How many values of $x$ square to 729?",
     "parts": [{"l": "", "q": "Solve $x^{\\frac23}=9$.", "web": LIST, "t": "list", "a": ["27", "-27"], "show": "x=27 \\text{ or } x=-27", "marks": 2}]}]}
 ]},
# ---------------------------------------------------------------- F3
{
 "id": "F3", "slug": "linear-equations-inequalities", "name": "Linear equations and inequalities",
 "sections": [
  {"id": "equations", "tab": "Equations", "title": "Linear equations",
   "note": {"text": "Clear any fractions by multiplying every term by the common denominator. Then collect the $x$ terms on one side and the numbers on the other."},
   "examples": [{"q": "Solve $\\dfrac{x+3}{4}-\\dfrac{x-1}{3}=1$.",
     "rows": [["3(x+3)-4(x-1)=12", "multiply every term by 12"],
              ["3x+9-4x+4=12", "careful: $-4\\times(-1)=+4$"],
              ["-x=-1 \\;\\Rightarrow\\; x=1", ""]]}],
   "qs": [
    {"stem": "Solve.", "calc": False, "hint": "Expand any brackets and clear any fractions, then collect like terms.",
     "parts": [
      {"l": "a", "q": "$5x-7=2x+11$", "t": "list", "a": ["6"], "show": "x=6"},
      {"l": "b", "q": "$3(2x-1)=4-(x+2)$", "t": "list", "a": ["5/7"], "show": "x=\\tfrac57", "hint": "The right-hand side is $4-x-2=2-x$."},
      {"l": "c", "q": "$\\dfrac{2x-1}{3}=\\dfrac{x+4}{5}$", "t": "list", "a": ["17/7"], "show": "x=\\tfrac{17}{7}"},
      {"l": "d", "q": "$\\dfrac{x}{2}+\\dfrac{x}{3}=10$", "t": "list", "a": ["12"], "show": "x=12"}]}]},
  {"id": "inequalities", "tab": "Inequalities", "title": "Linear inequalities",
   "note": {"text": "Solve an inequality like an equation, but <b>reverse the sign</b> whenever you multiply or divide both sides by a negative number."},
   "examples": [{"q": "Solve $7-3x>13$.",
     "rows": [["-3x>6", "subtract 7 from both sides"],
              ["x<-2", "divide by $-3$ and reverse the sign"]]}],
   "qs": [
    {"stem": "Solve each inequality.", "calc": False, "hint": "Check the direction of the sign: did you divide by a negative?",
     "web": "Type < or >, and <= or >= for ⩽ and ⩾.",
     "parts": [
      {"l": "a", "q": "$4x+3\\leqslant19$", "t": "ineq", "a": "x<=4", "show": "x\\leqslant4"},
      {"l": "b", "q": "$5-2x<11$", "t": "ineq", "a": "x>-3", "show": "x>-3", "hint": "$-2x<6$. Dividing by $-2$ reverses the sign."},
      {"l": "c", "q": "$-1<2x+3\\leqslant9$", "t": "ineq", "a": "-2<x<=3", "show": "-2<x\\leqslant3", "hint": "Do the same to all three parts: subtract 3, then divide by 2."}]}]},
  {"id": "simultaneous", "tab": "Simultaneous", "title": "Linear simultaneous equations",
   "note": {"text": "Make the coefficients of one letter match, then add or subtract to eliminate it. Or substitute one equation into the other."},
   "examples": [{"q": "Solve the simultaneous equations", "eqs": ["3x+2y=16", "5x-2y=0"],
     "rows": [["8x=16 \\;\\Rightarrow\\; x=2", "add: the $y$ terms cancel"],
              ["6+2y=16 \\;\\Rightarrow\\; y=5", "substitute back"]]}],
   "qs": [
    {"stem": "Solve each pair of simultaneous equations.", "web": PT, "calc": False, "hint": "Eliminate one letter (multiply first if the coefficients don't match), then substitute back.",
     "parts": [
      {"l": "a", "q": "", "eqs": ["x+2y=7", "3x-2y=5"], "t": "points", "a": ["(3,2)"], "show": "x=3,\\ y=2"},
      {"l": "b", "q": "", "eqs": ["2x+3y=1", "3x+4y=2"], "t": "points", "a": ["(2,-1)"], "show": "x=2,\\ y=-1", "hint": "Multiply the first by 4 and the second by 3 so the $y$ terms match."},
      {"l": "c", "q": "", "eqs": ["4x-3y=18", "y=2x-8"], "t": "points", "a": ["(3,-2)"], "show": "x=3,\\ y=-2", "hint": "Substitute $y=2x-8$ into the first equation."}]}]},
  {"id": "exam", "tab": "Exam style", "title": "Exam style",
   "note": {"text": "In 0606 these skills appear inside vectors, sequences and longer algebra questions."},
   "examples": [],
   "qs": [
    {"stem": "In a vectors question, comparing components gives", "eqs": ["2p+q=7", "3p-q=3"], "calc": False, "hint": "Add the equations to eliminate $q$.",
     "parts": [{"l": "", "q": "Find $p$ and $q$.", "t": "fill", "show": "p=2,\\ q=3", "pieces": [{"tex": "p="}, {"s": 0}, {"tex": ",\\quad q="}, {"s": 1}], "slots": [{"a": "2"}, {"a": "3"}], "marks": 2}]},
    {"stem": "The 3rd term of an arithmetic progression is 11 and the 7th term is 27. This gives", "eqs": ["a+2d=11", "a+6d=27"], "calc": False, "hint": "Subtract the first equation from the second.",
     "parts": [{"l": "", "q": "Find the first term $a$ and the common difference $d$.", "t": "fill", "show": "a=3,\\ d=4", "pieces": [{"tex": "a="}, {"s": 0}, {"tex": ",\\quad d="}, {"s": 1}], "slots": [{"a": "3"}, {"a": "4"}], "marks": 2}]},
    {"stem": None, "calc": False, "hint": "Multiply every term by 4 first: $3x-1-4x>8$.",
     "parts": [{"l": "", "q": "Solve $\\dfrac{3x-1}{4}-x>2$.", "web": "Type < or >, and <= or >= for ⩽ and ⩾.", "t": "ineq", "a": "x<-9", "show": "x<-9", "marks": 3}]}]}
 ]},
# ---------------------------------------------------------------- F4
{
 "id": "F4", "slug": "quadratic-equations", "name": "Quadratic equations",
 "sections": [
  {"id": "factorising", "tab": "Factorising", "title": "Solving by factorising",
   "note": {"text": "Rearrange so one side is 0, factorise, then set each bracket equal to 0. Never divide both sides by $x$: you lose the solution $x=0$."},
   "examples": [{"q": "Solve $2x^2=5x+3$.",
     "rows": [["2x^2-5x-3=0", "rearrange to $=0$"],
              ["(2x+1)(x-3)=0", "factorise"],
              ["x=-\\tfrac12 \\text{ or } x=3", ""]]}],
   "qs": [
    {"stem": "Solve.", "web": LIST, "calc": False, "hint": "Rearrange to $=0$ first, then factorise.",
     "parts": [
      {"l": "a", "q": "$x^2-3x-10=0$", "t": "list", "a": ["5", "-2"], "show": "x=5,\\ -2"},
      {"l": "b", "q": "$3x^2=12x$", "t": "list", "a": ["0", "4"], "show": "x=0,\\ 4", "hint": "$3x^2-12x=0$, so $3x(x-4)=0$. Don't divide by $x$."},
      {"l": "c", "q": "$6x^2+x-2=0$", "t": "list", "a": ["-2/3", "1/2"], "show": "x=-\\tfrac23,\\ \\tfrac12"},
      {"l": "d", "q": "$x(x+5)=14$", "t": "list", "a": ["-7", "2"], "show": "x=-7,\\ 2", "hint": "Expand and rearrange: $x^2+5x-14=0$."}]}]},
  {"id": "formula", "tab": "Formula", "title": "The quadratic formula",
   "note": {"text": "When $ax^2+bx+c=0$ won't factorise, use", "laws": ["x=\\dfrac{-b\\pm\\sqrt{b^2-4ac}}{2a}"]},
   "examples": [{"q": "Solve $x^2-4x-1=0$, giving exact answers.",
     "rows": [["x=\\dfrac{4\\pm\\sqrt{16+4}}{2}=\\dfrac{4\\pm\\sqrt{20}}{2}", "$a=1,\\ b=-4,\\ c=-1$"],
              ["\\sqrt{20}=2\\sqrt5 \\;\\Rightarrow\\; x=2\\pm\\sqrt5", "simplify the surd"]]}],
   "qs": [
    {"stem": "Solve, giving your answers in exact form.", "web": LIST + " Type a root like 2+sqrt5 or 2+√5.", "calc": False, "hint": "Write down $a$, $b$ and $c$ carefully, including signs, then simplify the surd.",
     "parts": [
      {"l": "a", "q": "$x^2+6x+4=0$", "t": "list", "a": ["-3+sqrt(5)", "-3-sqrt(5)"], "show": "x=-3\\pm\\sqrt5", "exact": True},
      {"l": "b", "q": "$2x^2-2x-1=0$", "t": "list", "a": ["(1+sqrt(3))/2", "(1-sqrt(3))/2"], "show": "x=\\dfrac{1\\pm\\sqrt3}{2}", "exact": True, "hint": "$b^2-4ac=4+8=12$, and $\\sqrt{12}=2\\sqrt3$."}]},
    {"stem": None, "web": LIST, "calc": True, "hint": "$a=3,\\ b=-7,\\ c=1$, so $b^2-4ac=37$.",
     "parts": [{"l": "", "q": "Solve $3x^2-7x+1=0$, giving your answers correct to 3 significant figures.", "t": "list", "a": [str(F3SF((7 + sqrt(37)) / 6)), str(F3SF((7 - sqrt(37)) / 6))], "show": "x=2.18,\\ 0.153"}]}]},
  {"id": "hidden", "tab": "Fractions", "title": "Equations that become quadratics",
   "note": {"text": "Multiply through by every denominator to clear the fractions, then rearrange to $=0$ and solve."},
   "examples": [{"q": "Solve $x+\\dfrac6x=5$.",
     "rows": [["x^2+6=5x", "multiply every term by $x$"],
              ["x^2-5x+6=0 \\;\\Rightarrow\\; (x-2)(x-3)=0", ""],
              ["x=2 \\text{ or } x=3", ""]]}],
   "qs": [
    {"stem": "Solve.", "web": LIST, "calc": False, "hint": "Multiply every term by each denominator, then rearrange to $=0$.",
     "parts": [
      {"l": "a", "q": "$x-\\dfrac8x=2$", "t": "list", "a": ["4", "-2"], "show": "x=4,\\ -2"},
      {"l": "b", "q": "$\\dfrac{4}{x+1}+\\dfrac3x=2$", "t": "list", "a": ["3", "-1/2"], "show": "x=3,\\ -\\tfrac12", "hint": "Multiply by $x(x+1)$: $4x+3(x+1)=2x(x+1)$."}]}]},
  {"id": "exam", "tab": "Exam style", "title": "Exam style",
   "note": {"text": "In 0606 a quadratic often appears halfway through a question: where a line meets a curve, or as a quadratic in $\\lg x$, $e^x$ or $\\sin x$."},
   "examples": [],
   "qs": [
    {"stem": None, "web": LIST, "calc": False, "hint": "Set $x^2-5=x+1$ and rearrange to $=0$.",
     "parts": [{"l": "", "q": "The line $y=x+1$ meets the curve $y=x^2-5$. Find the $x$-coordinates of the points where they meet.", "t": "list", "a": ["3", "-2"], "show": "x=3,\\ -2", "marks": 3}]},
    {"stem": None, "web": LIST, "calc": False, "hint": "Let $u=\\lg x$. Then $u^2-u-2=0$.",
     "parts": [{"l": "", "q": "Solving a logarithm equation gives $(\\lg x)^2-\\lg x-2=0$. Treat this as a quadratic in $\\lg x$ and find the two values of $\\lg x$.", "t": "list", "a": ["2", "-1"], "show": "\\lg x=2,\\ -1", "marks": 2}]}]}
 ]},
# ---------------------------------------------------------------- F5
{
 "id": "F5", "slug": "coordinate-basics", "name": "Coordinate basics",
 "sections": [
  {"id": "points", "tab": "Two points", "title": "Gradient, midpoint and distance",
   "note": {"text": "For points $A(x_1,y_1)$ and $B(x_2,y_2)$:",
            "laws": ["\\text{gradient}=\\dfrac{y_2-y_1}{x_2-x_1}\\qquad \\text{midpoint}=\\left(\\dfrac{x_1+x_2}{2},\\ \\dfrac{y_1+y_2}{2}\\right)",
                     "AB=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}"]},
   "examples": [{"q": "For $A(-1,\\,3)$ and $B(5,\\,-5)$, find the gradient of $AB$, the midpoint of $AB$ and the length of $AB$.",
     "rows": [["\\text{gradient}=\\dfrac{-5-3}{5-(-1)}=-\\dfrac43", "change in $y$ over change in $x$"],
              ["\\text{midpoint}=(2,\\,-1)", ""],
              ["AB=\\sqrt{6^2+8^2}=10", ""]]}],
   "qs": [
    {"stem": "The points $P$ and $Q$ have coordinates $(2,\\,-3)$ and $(8,\\,5)$.", "calc": False, "hint": "Gradient is change in $y$ over change in $x$. The midpoint is the average of the coordinates.",
     "parts": [
      {"l": "a", "q": "Find the gradient of $PQ$.", "t": "num", "a": "4/3", "show": "\\tfrac43", "wrong": [{"v": "3/4", "msg": "That's change in $x$ over change in $y$. Gradient is change in $y$ over change in $x$."}]},
      {"l": "b", "q": "Find the midpoint of $PQ$.", "t": "point", "a": "(5,1)", "show": "(5,\\,1)"},
      {"l": "c", "q": "Find the length of $PQ$.", "t": "num", "a": "10", "show": "10"}]},
    {"stem": "The points $A$ and $B$ have coordinates $(-4,\\,1)$ and $(2,\\,4)$.", "calc": False, "hint": "Take care with the negative coordinate: $2-(-4)=6$.",
     "parts": [
      {"l": "a", "q": "Find the midpoint of $AB$.", "t": "point", "a": "(-1,5/2)", "show": "\\left(-1,\\,\\tfrac52\\right)"},
      {"l": "b", "q": "Find the exact length of $AB$.", "web": "Type a root like 3sqrt5 or 3√5.", "t": "num", "a": "3sqrt(5)", "show": "3\\sqrt5", "exact": True, "hint": "$AB=\\sqrt{6^2+3^2}=\\sqrt{45}$. Simplify the surd."}]}]},
  {"id": "lines", "tab": "Lines", "title": "Equations of lines",
   "note": {"text": "A line with gradient $m$ through $(x_1,y_1)$ is $y-y_1=m(x-x_1)$. Parallel lines have equal gradients. Perpendicular gradients multiply to $-1$, so the perpendicular gradient is $-\\tfrac1m$."},
   "examples": [{"q": "Find the equation of the line through $(3,\\,-2)$ with gradient 4.",
     "rows": [["y-(-2)=4(x-3)", "use $y-y_1=m(x-x_1)$"],
              ["y=4x-14", ""]]}],
   "qs": [
    {"stem": "Find the equation of each line.", "web": "Type an equation, e.g. y = 2x − 5.", "calc": False, "hint": "Find the gradient first if you need it, then use $y-y_1=m(x-x_1)$.",
     "parts": [
      {"l": "a", "q": "Gradient $-2$, through $(1,\\,5)$", "t": "eqn", "a": "y=-2x+7", "show": "y=-2x+7"},
      {"l": "b", "q": "Through $(0,\\,3)$ and $(2,\\,11)$", "t": "eqn", "a": "y=4x+3", "show": "y=4x+3"},
      {"l": "c", "q": "Through $(-2,\\,1)$ and $(4,\\,-2)$", "t": "eqn", "a": "y=-x/2", "show": "y=-\\tfrac12x", "hint": "The gradient is $\\dfrac{-2-1}{4-(-2)}=-\\tfrac12$."}]},
    {"stem": "The line $L$ has equation $2x+3y=6$.", "calc": False, "hint": "Rearrange to $y=mx+c$ to read off the gradient.",
     "parts": [
      {"l": "a", "q": "Find the gradient of $L$.", "t": "num", "a": "-2/3", "show": "-\\tfrac23"},
      {"l": "b", "q": "Find the gradient of a line perpendicular to $L$.", "t": "num", "a": "3/2", "show": "\\tfrac32", "wrong": [{"v": "2/3", "msg": "Flip the gradient and change its sign: the product of perpendicular gradients is $-1$."}]}]}]},
  {"id": "exam", "tab": "Exam style", "title": "Exam style",
   "note": {"text": "In 0606 these are the building blocks for perpendicular bisectors, circles and tangents."},
   "examples": [],
   "qs": [
    {"stem": "The line $3x-4y=12$ meets the $x$-axis at $A$ and the $y$-axis at $B$.", "calc": False, "hint": "On the $x$-axis $y=0$; on the $y$-axis $x=0$.",
     "parts": [
      {"l": "a", "q": "Find the coordinates of $A$ and $B$.", "web": PT, "t": "points", "a": ["(4,0)", "(0,-3)"], "show": "A(4,\\,0),\\ B(0,\\,-3)", "marks": 2},
      {"l": "b", "q": "Find the length of $AB$.", "t": "num", "a": "5", "show": "5", "marks": 1},
      {"l": "c", "q": "Find the midpoint of $AB$.", "t": "point", "a": "(2,-3/2)", "show": "\\left(2,\\,-\\tfrac32\\right)", "marks": 1}]},
    {"stem": None, "calc": False, "hint": "The perpendicular gradient is $-\\tfrac13$. Then use $y-2=-\\tfrac13(x-1)$.",
     "parts": [{"l": "", "q": "Find the equation of the line through $(1,\\,2)$ that is perpendicular to $y=3x-5$. Give your answer in the form $ax+by=c$, where $a$, $b$ and $c$ are integers.", "web": "Type an equation, e.g. x + 2y = 9.", "t": "eqn", "a": "x+3y=7", "show": "x+3y=7", "marks": 3}]}]}
 ]},
# ---------------------------------------------------------------- F6
{
 "id": "F6", "slug": "trigonometry-basics", "name": "Trigonometry basics",
 "sections": [
  {"id": "right", "tab": "Right angles", "title": "Right-angled triangles and exact values",
   "note": {"text": "$\\sin\\theta=\\dfrac{\\text{opp}}{\\text{hyp}},\\ \\cos\\theta=\\dfrac{\\text{adj}}{\\text{hyp}},\\ \\tan\\theta=\\dfrac{\\text{opp}}{\\text{adj}}$. Learn these exact values:",
            "laws": ["\\sin30^\\circ=\\tfrac12\\quad \\cos30^\\circ=\\tfrac{\\sqrt3}{2}\\quad \\tan30^\\circ=\\tfrac{1}{\\sqrt3}",
                     "\\sin45^\\circ=\\cos45^\\circ=\\tfrac{1}{\\sqrt2}\\quad \\tan45^\\circ=1",
                     "\\sin60^\\circ=\\tfrac{\\sqrt3}{2}\\quad \\cos60^\\circ=\\tfrac12\\quad \\tan60^\\circ=\\sqrt3"]},
   "examples": [{"q": "A right-angled triangle has hypotenuse 12 cm and an angle of $35^\\circ$. Find the side opposite the $35^\\circ$ angle.",
     "rows": [["\\text{opp}=12\\sin35^\\circ", "$\\sin\\theta=\\dfrac{\\text{opp}}{\\text{hyp}}$"],
              ["=6.88\\text{ cm}", "to 3 significant figures"]]}],
   "qs": [
    {"stem": "Give your answers correct to 3 significant figures.", "calc": True, "hint": "Label the sides opp, adj and hyp from the angle, then choose sin, cos or tan. Check your calculator is in degrees.",
     "parts": [
      {"l": "a", "q": "A right-angled triangle has hypotenuse 9 cm and an angle of $52^\\circ$. Find the side opposite the $52^\\circ$ angle.", "t": "num", "a": str(F3SF(9 * sin(D(52)))), "show": "7.09\\text{ cm}"},
      {"l": "b", "q": "A right-angled triangle has shorter sides 5 cm and 8 cm. Find the angle opposite the 5 cm side.", "t": "num", "a": str(F3SF(degrees(atan(5 / 8)))), "show": "32.0^\\circ"}]},
    {"stem": "Find the exact value of each expression.", "calc": False, "hint": "Use the exact values in the box.",
     "parts": [
      {"l": "a", "q": "$\\sin60^\\circ\\times\\cos30^\\circ$", "t": "num", "a": "3/4", "show": "\\tfrac34", "exact": True, "chk": sin(D(60)) * cos(D(30))},
      {"l": "b", "q": "$\\tan45^\\circ+\\cos60^\\circ$", "t": "num", "a": "3/2", "show": "\\tfrac32", "exact": True, "chk": tan(D(45)) + cos(D(60))},
      {"l": "c", "q": "$\\tan30^\\circ$, with a rational denominator", "web": "Type a root like sqrt3/3 or √3/3.", "t": "num", "a": "sqrt(3)/3", "show": "\\tfrac{\\sqrt3}{3}", "exact": True, "chk": tan(D(30))}]}]},
  {"id": "rules", "tab": "Sine and cosine rules", "title": "Sine rule, cosine rule and area",
   "note": {"text": "In any triangle, with side $a$ opposite angle $A$:",
            "laws": ["\\dfrac{a}{\\sin A}=\\dfrac{b}{\\sin B}\\qquad a^2=b^2+c^2-2bc\\cos A\\qquad \\text{Area}=\\tfrac12ab\\sin C"]},
   "examples": [{"q": "A triangle has sides 7 cm and 9 cm with an angle of $50^\\circ$ between them. Find the third side.",
     "rows": [["c^2=7^2+9^2-2(7)(9)\\cos50^\\circ", "cosine rule: two sides and the angle between them"],
              ["c^2=49.0\\ldots \\;\\Rightarrow\\; c=7.00\\text{ cm}", ""]]}],
   "qs": [
    {"stem": "In triangle $ABC$, $AB=8$ cm, $AC=11$ cm and angle $BAC=64^\\circ$. Give your answers correct to 3 significant figures.", "calc": True, "hint": "Two sides and the angle between them: use the cosine rule for $BC$ and $\\tfrac12ab\\sin C$ for the area.",
     "parts": [
      {"l": "a", "q": "Find $BC$.", "t": "num", "a": str(F3SF(sqrt(64 + 121 - 176 * cos(D(64))))), "show": "10.4\\text{ cm}"},
      {"l": "b", "q": "Find the area of the triangle.", "t": "num", "a": str(F3SF(0.5 * 8 * 11 * sin(D(64)))), "show": "39.5\\text{ cm}^2"}]},
    {"stem": "Give your answers correct to 3 significant figures.", "calc": True, "hint": "Use the sine rule when you know a side and its opposite angle. Use the cosine rule when you know all three sides.",
     "parts": [
      {"l": "a", "q": "In triangle $PQR$, $PQ=10$ cm, angle $P=40^\\circ$ and angle $Q=75^\\circ$. Find $QR$.", "t": "num", "a": str(F3SF(10 * sin(D(40)) / sin(D(65)))), "show": "7.09\\text{ cm}", "hint": "Angle $R=65^\\circ$, and $QR$ is opposite angle $P$: $\\dfrac{QR}{\\sin40^\\circ}=\\dfrac{10}{\\sin65^\\circ}$."},
      {"l": "b", "q": "A triangle has sides 5 cm, 7 cm and 9 cm. Find its largest angle.", "t": "num", "a": str(F3SF(degrees(acos(-0.1)))), "show": "95.7^\\circ", "hint": "The largest angle is opposite the longest side: $\\cos C=\\dfrac{5^2+7^2-9^2}{2(5)(7)}$."}]}]},
  {"id": "exam", "tab": "Exam style", "title": "Exam style",
   "note": {"text": "In 0606 you need exact values and the area formula without a calculator, often with angles in radians: $\\tfrac{\\pi}{6}=30^\\circ$, $\\tfrac{\\pi}{4}=45^\\circ$, $\\tfrac{\\pi}{3}=60^\\circ$."},
   "examples": [],
   "qs": [
    {"stem": None, "calc": False, "hint": "$\\tfrac{\\pi}{3}=60^\\circ$, and $\\sin60^\\circ=\\tfrac{\\sqrt3}{2}$.",
     "parts": [{"l": "", "q": "A triangle has two sides of length 10 cm with an angle of $\\tfrac{\\pi}{3}$ radians between them. Find the exact area of the triangle.", "web": "Type a root like 25sqrt3 or 25√3.", "t": "num", "a": "25sqrt(3)", "show": "25\\sqrt3\\text{ cm}^2", "exact": True, "marks": 2, "chk": 0.5 * 100 * sin(pi / 3)}]},
    {"stem": "The angle $\\theta$ is acute and $\\tan\\theta=\\tfrac34$.", "calc": False, "hint": "Draw a right-angled triangle with opposite 3 and adjacent 4. The hypotenuse is 5.",
     "parts": [
      {"l": "a", "q": "Find the exact value of $\\sin\\theta$.", "t": "num", "a": "3/5", "show": "\\tfrac35", "exact": True, "marks": 1, "chk": sin(atan(0.75))},
      {"l": "b", "q": "Find the exact value of $\\cos\\theta$.", "t": "num", "a": "4/5", "show": "\\tfrac45", "exact": True, "marks": 1, "chk": cos(atan(0.75))}]}]}
 ]},
# ---------------------------------------------------------------- F7
{
 "id": "F7", "slug": "mensuration", "name": "Mensuration",
 "sections": [
  {"id": "formulas", "tab": "Formulas", "title": "Areas and volumes",
   "note": {"text": "For radius $r$, height $h$ and slant height $l$:",
            "laws": ["\\text{cylinder: } V=\\pi r^2h,\\ \\text{curved area}=2\\pi rh\\qquad \\text{cone: } V=\\tfrac13\\pi r^2h,\\ \\text{curved area}=\\pi rl",
                     "\\text{sphere: } V=\\tfrac43\\pi r^3,\\ A=4\\pi r^2\\qquad \\text{prism: } V=\\text{cross-section area}\\times\\text{length}"]},
   "examples": [{"q": "A closed cylinder has radius 3 cm and height 10 cm. Find its volume and total surface area, in terms of $\\pi$.",
     "rows": [["V=\\pi(3^2)(10)=90\\pi\\text{ cm}^3", ""],
              ["A=2\\pi(3^2)+2\\pi(3)(10)=78\\pi\\text{ cm}^2", "two circular ends plus the curved surface"]]}],
   "qs": [
    {"stem": "Give each answer in terms of $\\pi$.", "web": "Type π as pi, e.g. 90pi.", "calc": False, "hint": "Use the formulas in the box. Include both ends of a closed cylinder.",
     "parts": [
      {"l": "a", "q": "The volume of a sphere of radius 6 cm", "t": "num", "a": "288pi", "show": "288\\pi\\text{ cm}^3", "exact": True, "chk": 4 / 3 * pi * 216},
      {"l": "b", "q": "The curved surface area of a cone with radius 5 cm and slant height 13 cm", "t": "num", "a": "65pi", "show": "65\\pi\\text{ cm}^2", "exact": True, "chk": pi * 5 * 13},
      {"l": "c", "q": "The volume of the same cone, which has height 12 cm", "t": "num", "a": "100pi", "show": "100\\pi\\text{ cm}^3", "exact": True, "chk": pi * 25 * 12 / 3},
      {"l": "d", "q": "The total surface area of a closed cylinder with radius 4 cm and height 7 cm", "t": "num", "a": "88pi", "show": "88\\pi\\text{ cm}^2", "exact": True, "chk": 2 * pi * 16 + 2 * pi * 4 * 7, "wrong": [{"v": "56pi", "msg": "That's only the curved surface. Add the two circular ends."}]}]}]},
  {"id": "algebra", "tab": "In terms of x", "title": "Formulas with unknown lengths",
   "note": {"text": "Write every length in terms of the unknown, then substitute into the formula. If you're given the volume, use it to write one length in terms of another."},
   "examples": [{"q": "An open box has a square base of side $x$ cm and height $h$ cm. Its volume is $500\\text{ cm}^3$. Find its surface area $A$ in terms of $x$.",
     "rows": [["x^2h=500 \\;\\Rightarrow\\; h=\\dfrac{500}{x^2}", "use the volume"],
              ["A=x^2+4xh=x^2+\\dfrac{2000}{x}", "base plus four sides; no lid"]]}],
   "qs": [
    {"stem": "A closed cylinder has radius $x$ cm, height $h$ cm and volume $250\\pi\\text{ cm}^3$.", "web": "Type π as pi, e.g. 2pi x^2.", "calc": False, "hint": "Use $\\pi x^2h=250\\pi$ to find $h$, then substitute into the total surface area.",
     "parts": [
      {"l": "a", "q": "Find $h$ in terms of $x$.", "t": "expr", "a": "250/x^2", "show": "h=\\dfrac{250}{x^2}", "dom": [0.5, 3]},
      {"l": "b", "q": "Find the total surface area in terms of $x$.", "t": "expr", "a": "2pi x^2+500pi/x", "show": "2\\pi x^2+\\dfrac{500\\pi}{x}", "dom": [0.5, 3], "hint": "Total area $=2\\pi x^2+2\\pi xh$. Substitute your $h$."}]},
    {"stem": "Two similar cones have heights 6 cm and 9 cm.", "calc": False, "hint": "The length scale factor is $\\tfrac96=\\tfrac32$. Areas use its square and volumes use its cube.",
     "parts": [
      {"l": "a", "q": "The smaller cone has volume $40\\text{ cm}^3$. Find the volume of the larger cone.", "t": "num", "a": "135", "show": "135\\text{ cm}^3", "chk": 40 * 1.5 ** 3, "wrong": [{"v": "60", "msg": "Volumes scale by the cube of the length scale factor, not the scale factor itself."}]},
      {"l": "b", "q": "The smaller cone has curved surface area $24\\text{ cm}^2$. Find the curved surface area of the larger cone.", "t": "num", "a": "54", "show": "54\\text{ cm}^2", "chk": 24 * 1.5 ** 2}]}]},
  {"id": "exam", "tab": "Exam style", "title": "Exam style",
   "note": {"text": "In 0606 these set-ups start rates-of-change and maximum or minimum questions."},
   "examples": [],
   "qs": [
    {"stem": "Water is poured into an inverted cone of radius 4 cm and height 12 cm. When the depth of water is $x$ cm, the surface of the water is a circle of radius $r$ cm.", "web": "Type π as pi, e.g. pi x^3/5.", "calc": False, "hint": "By similar triangles $\\dfrac{r}{x}=\\dfrac{4}{12}$, so $r=\\tfrac{x}{3}$. Then $V=\\tfrac13\\pi r^2x$.",
     "parts": [{"l": "", "q": "Find the volume of water, $V$, in terms of $x$.", "t": "expr", "a": "pi x^3/27", "show": "V=\\dfrac{\\pi x^3}{27}", "dom": [0.5, 3], "marks": 3}]},
    {"stem": "A prism of length $y$ cm has a cross-section that is a right-angled triangle with shorter sides $x$ cm and $2x$ cm. Its volume is $120\\text{ cm}^3$.", "calc": False, "hint": "The cross-section has area $\\tfrac12(x)(2x)=x^2$, so $x^2y=120$.",
     "parts": [{"l": "", "q": "Find $y$ in terms of $x$.", "t": "expr", "a": "120/x^2", "show": "y=\\dfrac{120}{x^2}", "dom": [0.5, 3], "marks": 2}]}]}
 ]},
]
