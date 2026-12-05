# Diagnostic test: working notes

This folder holds the groundwork for the 0606 diagnostic test. It isn't linked from the site yet.

## Files

- `paper-tags.json`: every question part of the past papers, tagged to the hub's topic ids from `topics.js`. Each part is listed as `[question, part, marks, main topic, other topics it uses, what it tests]`.
- `weights.py`: works out each topic's share of the marks. Run `python3 diagnostic/weights.py` after adding papers.
- `topic-weights.json`: the output of `weights.py`, which the site will read to rank priorities.

## Papers tagged (22 papers, 1757 marks)

| Series | Papers |
| --- | --- |
| February/March 2025 | 12, 22 |
| May/June 2025 | 11, 12, 13, 21, 22, 23 |
| October/November 2025 | 11, 12, 13, 21, 22, 23 |
| February/March 2026 | 12, 22 (question 7(b) withdrawn, so 22 totals 77) |
| May/June 2026 | 11, 12, 13, 21, 22, 23 |

The file uploaded as the March 2026 Paper 22 mark scheme was actually the February/March 2025 one. Paper 22 was tagged from the question paper alone, so the tags aren't affected.

## Decisions

- **Diagnostic questions are new, written in the same style as the past papers.** The papers set the topic weightings and the style; they aren't copied.
- There are five sections, one per area (algebra and functions, coordinate geometry, trigonometry, series/counting/vectors, calculus), each about 10 minutes long.
- Only parts with a final answer are used, so they can be marked online.
- Each topic gets a priority score: how weak the student was on it multiplied by how many marks it usually carries. The top 3 topics get a **Priority** tag, the next few get **Recommended**, and strong topics get **Secure**.

## Tagging rules

- Each part gets **one main topic**, and only main topics count towards the weightings. Other topics a part relies on are listed alongside.
- Sketching y = |f(x)|, inverses and composites count as **01 Functions**. Modulus equations and inequalities, hidden quadratics (e.g. in x^(1/3)), cubic sketches and graphical inequalities count as **04**.
- Linear law counts as **07**. Solving an equation from the model afterwards, or finding where it's valid, counts as **06**.
- Binomial expansion counts as **12 Series**. Velocity vectors count as **13**. Tangents, normals, small changes, rates of change, stationary points and optimisation count as **14b**. Finding a curve from its derivative, and areas, count as **14c**.
- Trig graphs, identities and equations all count as **10**.

## What the weightings show (22 papers)

| Topic | Share | Per paper | Papers it appears in | Also needed in |
| --- | --- | --- | --- | --- |
| 12 Series | 11.2% | 9.0 | 20/22 | 0 mk |
| 10 Trigonometry | 9.8% | 7.9 | 20/22 | 81 mk |
| 14c Integration | 9.7% | 7.7 | 18/22 | 24 mk |
| 14b Applications of differentiation | 9.0% | 7.2 | 18/22 | 49 mk |
| 01 Functions | 7.2% | 5.7 | 17/22 | 4 mk |
| 06 Logs and exponentials | 6.2% | 5.0 | 15/22 | 147 mk |
| 13 Vectors | 6.0% | 4.8 | 14/22 | 0 mk |
| 14d Kinematics | 5.7% | 4.5 | 12/22 | 3 mk |
| 04 Equations, inequalities and graphs | 5.2% | 4.2 | 19/22 | 43 mk |
| 11 Permutations and combinations | 5.2% | 4.1 | 17/22 | 4 mk |
| 08 Circles | 4.7% | 3.7 | 13/22 | 0 mk |
| 09 Circular measure | 4.5% | 3.6 | 11/22 | 0 mk |
| 07 Straight-line graphs | 4.4% | 3.5 | 13/22 | 86 mk |
| 03 Factors of polynomials | 3.8% | 3.0 | 11/22 | 11 mk |
| 02 Quadratic functions | 3.3% | 2.6 | 12/22 | 57 mk |
| 14a Differentiation | 3.1% | 2.5 | 16/22 | 101 mk |
| 05 Simultaneous equations | 1.0% | 0.8 | 4/22 | 17 mk |

- **12, 10, 14c and 14b** make up about 40% of the marks and appear in almost every paper.
- **06, 07, 14a and 02** are needed in far more marks than they get as main topics: 06 in a further 147 marks, 14a in 101, 07 in 86 and 02 in 57. The priority score should count these hidden uses, so a weak student isn't told one of them is low priority.
- **05** is almost never examined on its own but turns up inside line-and-curve and circle questions.

## Common errors from the examiner reports (useful for hints and wrong-answer checks)

From the May/June 2026, October/November 2025 and February/March 2025 reports:

- **01 Functions:** not rejecting a value outside the domain; ignoring the domain when sketching f and f⁻¹; reflecting in an axis instead of y = x; not seeing that a function is one-one when sketching its inverse.
- **02 Quadratics:** sign errors when completing the square, e.g. (x − ½)² − 6¼ written wrongly.
- **04 Modulus:** forgetting to square the coefficient when squaring both sides (4 in |4x − 1|); inaccurate drawn graphs.
- **06 Logs:** writing log₃ x = 4 as x = 4³ instead of 3⁴; missing the negative root; mixing bases (especially base 25) during change of base.
- **07 and 08 Coordinates:** answers with non-integer coefficients when integers are asked for; using the diameter as the radius; assuming a circle's centre instead of finding it.
- **10 Trig:** mixing up degrees and radians; losing brackets round compound arguments; rejecting valid solutions or missing negative ones in the range; wrong quadrant sign when finding sin or cos from tan.
- **11 P and C:** adding when you should multiply; using combinations where order matters; reading "and" conditions as "or"; not checking that a more restricted count is smaller.
- **12 Series:** setting up a term relationship the wrong way round; using one letter for the first term of both an AP and a GP; forgetting to multiply S₁₀ by 3; factorial slips such as (59 − (r + 1))! written as (60 − r)!.
- **13 Vectors:** wrong direction or sign when forming a vector; not negating a component from a bearing; giving a speed when a velocity vector is asked for; not scaling a direction vector to the right magnitude.
- **14a Differentiation:** wrong product rule (e.g. d/dx of x²e³ˣ as 2x · 3e³ˣ); sign and factor errors differentiating cos 2x; wrong power with the chain rule.
- **14b Applications:** not noticing a quantity is decreasing, so its rate is negative; being unable to find a second derivative.
- **14c Integration:** using a calculator for definite integrals instead of exact working; not using the previous part when a question says "Hence".
- **14d Kinematics:** finding when s is stationary when the question asks about v; assuming a velocity value instead of finding it; finding displacement when distance is asked for; using suvat (not needed on this syllabus).

## Still to build

- The diagnostic page with its five sections and new questions.
- Priority, Recommended and Secure tags on the hub, using `topic-weights.json` and the diagnostic results.
