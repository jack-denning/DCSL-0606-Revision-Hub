"""Weight each skill in skill-map.json using the tagged past papers.

Run from the repository folder:  python3 diagnostic/skills.py
Reads paper-tags.json and skill-map.json, writes skill-weights.json and prints a table.

- direct: average marks per paper where the skill is what the question part tests
  (each part is matched to one skill in its main topic by the rules below).
- supports: average marks per paper of all the later skills that build on it.
- level: how far the skill sits from the foundations (0 = foundation, 1 = needs only foundations).
"""
import json
import pathlib
import re
import sys

HERE = pathlib.Path(__file__).parent

# Rules: for each topic, the first pattern that matches a part's description picks its skill.
# The last rule for each topic has the pattern '' so every part gets a skill.
RULES = {
    '01': [('modulus|\\|', '01d'), ('composite|gf|gh|fg|ff|gg', '01b'),
           ('inverse|domain bound|y = x|reflection', '01c'), ('', '01a')],
    '02': [('discriminant|equal roots|real|meets a curve|line meets', '02b'),
           ('inequalit', '02c'), ('', '02a')],
    '03': [('factoris|roots', '03b'), ('remainder|factor theorem|unknown coefficient|two unknowns|parameter', '03a'), ('', '03b')],
    '04': [('modulus', '04a'), ('hidden quadratic|substitution', '04b'), ('', '04c')],
    '05': [('', '05a')],
    '06': [('sketch|graph', '06c'), ('single log|combine|lg of|exists|valid', '06a'), ('', '06b')],
    '07': [('linear law|plot|model|estimate|from the line|gradient and intercept|constants', '07b'), ('', '07a')],
    '08': [('tangent|chord|meet|intersect|don.t meet|cuts|misses|through three', '08b'), ('', '08a')],
    '09': [('composite|segment|shaded|shape|between|triangle|made of|cone|obtuse|isosceles|tangent', '09b'),
           ('', '09a')],
    '10': [('sketch|graph|amplitude|period|asymptote|constants of|range of k', '10a'), ('equation|solve', '10c'),
           ('identity|simplify|show|prove|from tan|from sec|exact|eliminate|1 \\+ tan', '10b'), ('', '10c')],
    '11': [('ncr|npr|find n|find r|for n|identity', '11c'), ('selection|committee|team|vowel|at least', '11b'),
           ('', '11a')],
    '12': [('binomial|term independent|coefficient|expansion|expand|product', '12a'),
           ('gp|geometric|sum to infinity|ratio|find r', '12c'), ('', '12b')],
    '13': [('velocity|time|collide|boat|particle|speed|distance between|in t', '13c'),
           ('route|ratio|scalar|parallel|intersection|triangle|collinear', '13b'), ('', '13a')],
    '14a': [('product|quotient', '14a2'), ('', '14a1')],
    '14b': [('tangent|normal', '14b1'), ('stationary|minimum|maximum|nature|optimis|derivative test|surface area expression|show where', '14b2'),
            ('', '14b3')],
    '14c': [('area|definite|points on a curve', '14c2'), ('reverse|curve from|hence', '14c3'), ('', '14c1')],
    '14d': [('graph|distance|-time|deceleration', '14d2'), ('', '14d1')],
}

tags = json.loads((HERE / 'paper-tags.json').read_text())
smap = json.loads((HERE / 'skill-map.json').read_text())
skills = {s['id']: s for s in smap['skills']}

# Check the map: every prerequisite exists, and there are no loops.
for s in skills.values():
    for n in s['needs']:
        if n not in skills:
            sys.exit(f"{s['id']} needs unknown skill {n}")
level = {}
def lvl(i, path=()):
    if i in path:
        sys.exit('Loop in the skill map: ' + ' -> '.join(path + (i,)))
    if i not in level:
        if skills[i]['topic'] == 'F':
            level[i] = 0
        else:
            level[i] = 1 + max([lvl(n, path + (i,)) for n in skills[i]['needs']] or [0])
    return level[i]
for i in skills:
    lvl(i)

# Match every part to a skill.
n_papers = len(tags['papers'])
direct = {i: 0 for i in skills}
examples = {i: [] for i in skills}
for paper, parts in tags['papers'].items():
    for q, part, mk, topic, also, desc in parts:
        for pat, sid in RULES[topic]:
            if re.search(pat, desc, re.I):
                break
        direct[sid] += mk
        if len(examples[sid]) < 4 and desc not in examples[sid]:
            examples[sid].append(desc)

# Everything that builds on each skill, directly or further on.
children = {i: [] for i in skills}
for s in skills.values():
    for n in s['needs']:
        children[n].append(s['id'])
def later(i, seen=None):
    seen = set() if seen is None else seen
    for c in children[i]:
        if c not in seen:
            seen.add(c)
            later(c, seen)
    return seen

out = {}
for i in skills:
    lat = later(i)
    out[i] = {
        'level': level[i],
        'direct': round(direct[i] / n_papers, 2),
        'supports': round(sum(direct[j] for j in lat) / n_papers, 2),
        'unlocks': sorted(children[i]),
        'later': len(lat),
        'examples': examples[i],
    }
(HERE / 'skill-weights.json').write_text(json.dumps({'papers': n_papers, 'skills': out}, indent=2, ensure_ascii=False) + '\n')

print(f"{'Skill':<48}{'Lvl':>4}{'Direct':>8}{'Supports':>10}{'Later':>7}")
for i in skills:
    o = out[i]
    print(f"{i + ' ' + skills[i]['name']:<48}{o['level']:>4}{o['direct']:>8}{o['supports']:>10}{o['later']:>7}")
print('Total direct per paper:', round(sum(direct.values()) / n_papers, 1))
