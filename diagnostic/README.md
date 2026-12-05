# Diagnostic test: working notes

This folder holds the groundwork for the 0606 diagnostic test. It isn't linked from the site yet.

## Files

- `paper-tags.json`: every question part of the uploaded past papers, tagged to the hub's topic ids from `topics.js`. Each part is listed as `[question, part, marks, main topic, other topics it uses, what it tests]`.
- `weights.py`: works out each topic's share of the marks. Run `python3 diagnostic/weights.py` after adding papers.
- `topic-weights.json`: the output of `weights.py`, which the site will read to rank priorities.

## Papers tagged so far (8 papers, 637 marks)

- May/June 2026: 11, 12, 13, 21, 22, 23
- February/March 2026: 12, 22. Question 7(b) of 22 was withdrawn, so that paper totals 77.

The file uploaded as the March 2026 Paper 22 mark scheme is actually the **February/March 2025** mark scheme, so it doesn't match the 2026 paper. Paper 22 was tagged from the question paper alone, so the tags aren't affected.

## Tagging rules

- Each part gets **one main topic**, and only main topics count towards the weightings. Other topics a part relies on are listed alongside.
- Sketching y = |f(x)|, inverses and composites count as **01 Functions**. Modulus equations and inequalities, cubic sketches and graphical inequalities count as **04**.
- Linear law (e.g. plotting ln y against x²) counts as **07**. Solving an equation from the model afterwards counts as **06**.
- Binomial expansion counts as **12 Series**. Velocity vectors count as **13**. Tangents, normals, small changes, rates of change and optimisation count as **14b**. Finding a curve from its derivative, and areas, count as **14c**.
- Trig graphs, identities and equations all count as **10**.

## What the weightings show

- **12, 10, 14b and 14c** together make up about 40% of the marks.
- **02 Quadratic functions, 05 Simultaneous equations and 14a Differentiation** are rarely the main topic of a question, but they're used inside many others. 05 was never the main topic in these papers but was needed in 8 marks of other questions. The diagnostic should treat these three as foundations, not rank them low just because they're rarely examined on their own.

## Common errors from the June 2026 examiner report (useful for hints and wrong-answer checks)

- Logs: confusing log₃ x = 4 into x = 4³ rather than 3⁴. Missing the negative root when a log equation gives a square. Not simplifying fully before solving.
- Functions: not rejecting a value outside the domain. Ignoring the domain when sketching f and f⁻¹.
- GP and AP: setting up a term relationship the wrong way round (for example, multiplying the 6th term by 1.5 instead of the 3rd).
- Kinematics: finding when s is stationary when the question asks about v.
- Vectors: wrong direction or sign when forming a vector. Forgetting to negate a component when converting a bearing to a velocity.
- Trig equations: mixing up degrees and radians. Writing tan as sin x ÷ cos x but losing the argument (3x + 1).
- Binomial: not using part (a) when a question says "Hence".
- Calculus: being unable to find a second derivative. Using a calculator's integration instead of showing exact working.
- Combinations: arithmetic slips with nCr in the final step.

## Still to decide or build

- Whether diagnostic questions use past-paper wording or are new questions in the same style (recommended: new questions in the same style).
- Add the rest of the past papers, then re-run `weights.py`.
- Build the diagnostic page with five sections, one per area, and add Priority, Recommended and Secure tags to the hub.
