"""Simulate students on the skill map to size the diagnostic (see README: Sizing the diagnostic).

Run from the repository folder:  python3 diagnostic/simulate.py   (needs numpy; takes a few minutes)
Students are generated so that a skill is usually only known if its prerequisites are. The first table uses
plain uncertainty to choose questions; the second compares 'every skill once' with the adaptive versions.
"""
import json,random,statistics as st
import numpy as np
M=json.load(open('diagnostic/skill-map.json'))['skills']
W=json.load(open('diagnostic/skill-weights.json'))['skills']
ids=[s['id'] for s in M]; K=len(ids); ix={i:k for k,i in enumerate(ids)}
need={s['id']:s['needs'] for s in M}; lvl={i:W[i]['level'] for i in ids}
order=sorted(ids,key=lambda i:lvl[i])
SLIP,GUESS,NOPRE=0.10,0.04,0.12
rng=np.random.default_rng(2)
def students(n,p=None):
    P=rng.choice([0.55,0.78,0.93],size=n) if p is None else np.full(n,p)
    m=np.zeros((n,K),bool)
    for i in order:
        ok=np.ones(n,bool)
        for a in need[i]: ok&=m[:,ix[a]]
        m[:,ix[i]]=rng.random(n)<np.where(ok,P,NOPRE)
    return m
PART=students(40000)
def run(truth,maxq=60,lo=0.2,hi=0.8,confirm_lo=0.35):
    w=np.ones(len(PART)); asked={} ; q=0
    while q<maxq:
        post=(w[:,None]*PART).sum(0)/w.sum()
        unc=[(post[k]*(1-post[k]),k) for k in range(K) if lo<post[k]<hi and asked.get(k,0)<2]
        if not unc: break
        _,k=max(unc)
        r=random.random()<((1-SLIP) if truth[k] else GUESS)
        asked[k]=asked.get(k,0)+1; q+=1
        like=np.where(PART[:,k],1-SLIP if r else SLIP,GUESS if r else 1-GUESS)
        w=w*like
    post=(w[:,None]*PART).sum(0)/w.sum()
    return q,post
random.seed(3)
print(f"{'profile':<9}{'weak skills':>12}{'questions':>11}{'range':>9}{'missed weak':>13}{'false alarms':>14}{'unsure at end':>15}")
for name,p in [('strong',0.93),('average',0.78),('weak',0.55)]:
    T=students(150,p)
    Q=[];MI=[];FA=[];UN=[]
    for t in T:
        q,post=run(t)
        Q.append(q); MI.append(int(((post>=0.5)&~t).sum())); FA.append(int(((post<0.5)&t).sum())); UN.append(int(((post>0.2)&(post<0.8)).sum()))
    print(f"{name:<9}{(~T).sum(1).mean():>12.1f}{st.mean(Q):>11.1f}{min(Q):>5}-{max(Q):<3}{st.mean(MI):>13.2f}{st.mean(FA):>14.2f}{st.mean(UN):>15.1f}")

# How often does the report's "Start here" list match the truth?
val=np.array([W[i]['direct']+0.5*W[i]['supports'] for i in ids])
def start_here(weak):
    c=[k for k in range(K) if weak[k] and all(not weak[ix[a]] for a in need[ids[k]])]
    return set(sorted(c,key=lambda k:-val[k])[:3])
def once(t):
    r=np.array([random.random()<((1-SLIP) if t[k] else GUESS) for k in range(K)])
    return K,r.astype(float)
print()
print(f"{'profile':<9}{'strategy':<28}{'questions':>10}{'Start here matches':>20}{'top pick right':>16}")
for name,p in [('strong',0.93),('average',0.78),('weak',0.55)]:
    T=students(120,p)
    for lab,fn in [('every skill once',once),('adaptive, up to 25',lambda t:run(t,25)),('adaptive, up to 35',lambda t:run(t,35)),('adaptive, up to 50',lambda t:run(t,50))]:
        Q=[];OV=[];TOP=[]
        for t in T:
            q,post=fn(t)
            true=start_here(~t); got=start_here(post<0.5)
            if not true: continue
            Q.append(q); OV.append(len(true&got)/len(true))
            tt=max(true,key=lambda k:val[k]); TOP.append(tt in got)
        print(f"{name:<9}{lab:<28}{st.mean(Q):>10.1f}{100*st.mean(OV):>19.0f}%{100*st.mean(TOP):>15.0f}%")
