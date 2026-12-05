"""Work out how many marks each hub topic gets across the tagged past papers.

Run from the repository folder:  python3 diagnostic/weights.py
Reads diagnostic/paper-tags.json, writes diagnostic/topic-weights.json and prints a table.
"""
import json
import pathlib
import re

HERE = pathlib.Path(__file__).parent
ROOT = HERE.parent

tags = json.loads((HERE / 'paper-tags.json').read_text())
topics_src = (ROOT / 'topics.js').read_text().split('const FOUNDATIONS')[0]  # the 17 topics only
topics = re.findall(r"id: '([^']+)',\s*num: '[^']+',\s*name: '([^']+)'", topics_src)

marks = {tid: 0 for tid, _ in topics}
appears = {tid: 0 for tid, _ in topics}   # number of papers the topic appears in
used_in = {tid: 0 for tid, _ in topics}   # marks of parts that use the topic without it being the main one
total = 0
for paper, parts in tags['papers'].items():
    seen = set()
    for q, part, mk, topic, also, skill in parts:
        if topic not in marks:
            raise SystemExit(f'Unknown topic {topic} in {paper} Q{q}{part}')
        marks[topic] += mk
        total += mk
        seen.add(topic)
        for a in also:
            used_in[a] += mk
    for t in seen:
        appears[t] += 1

n_papers = len(tags['papers'])
out = {
    'papers': n_papers,
    'total_marks': total,
    'topics': {
        tid: {
            'name': name,
            'marks': marks[tid],
            'share': round(marks[tid] / total, 4),
            'per_paper': round(marks[tid] / n_papers, 1),
            'papers_with_topic': appears[tid],
            'marks_also_used_in': used_in[tid],
        }
        for tid, name in topics
    },
}
(HERE / 'topic-weights.json').write_text(json.dumps(out, indent=2) + '\n')

print(f'{n_papers} papers, {total} marks')
print(f"{'Topic':<44}{'Marks':>6}{'Share':>8}{'Per paper':>11}{'In papers':>11}{'Also used in':>14}")
for tid, name in sorted(topics, key=lambda t: -marks[t[0]]):
    t = out['topics'][tid]
    print(f"{tid + ' ' + name:<44}{t['marks']:>6}{t['share'] * 100:>7.1f}%{t['per_paper']:>11}{t['papers_with_topic']:>8}/{n_papers}{t['marks_also_used_in']:>11} mk")
