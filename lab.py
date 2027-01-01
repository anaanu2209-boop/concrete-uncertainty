"""Unseen mixtures · local analysis of the bundled research snapshot."""
import json
import math
from functools import lru_cache
from pathlib import Path
from statistics import NormalDist, mean

ROOT = Path(__file__).resolve().parent

METHODS=('advi','fullrank_advi','nuts')
N=NormalDist()

@lru_cache(maxsize=18)
def read(name):
    return json.loads((Path(__file__).parent/'data'/(name+'.json')).read_text())

def choose(rec,restart):
    return {k:rec[k] if k=='nuts' else rec[k][restart-1] for k in METHODS}

def diagnostics(rec,restart):
    return {k:{s:v for s,v in model.items() if s not in ('mean','cov')}
            for k,model in choose(rec,restart).items()}

def concrete(family,level,age,restart):
    data=read(family)
    rows=[]
    for entry in data['rows']:
        days=entry['age']
        if age!='all' and age!=('early' if days<28 else 'standard' if days==28 else 'late'):
            continue
        r={k:entry[k] for k in ('index','group','age','observed')}
        for method in METHODS:
            a=entry[method+str(0 if method=='nuts' else restart-1)]
            lo,hi=(a[1],a[4]) if level==95 else (a[2],a[3])
            r[method]=a[0]
            r[method+'_lo']=lo
            r[method+'_hi']=hi
            r[method+'_hit']=int(lo<=r['observed']<=hi)
        rows.append(r)
    rows.sort(key=lambda r:r['observed'])
    groups={r['group'] for r in rows}
    stats={}
    for k in METHODS:
        hits=mean(r[k+'_hit'] for r in rows)
        residuals=[r[k]-r['observed'] for r in rows]
        scores=[sum(r[k+'_hit']-hits for r in rows if r['group']==g) for g in groups]
        se=math.sqrt(sum(s*s for s in scores)*len(groups)/(len(groups)-1))/len(rows) if len(groups)>1 else None
        stats[k]=dict(coverage=hits,se=se,width=mean(r[k+'_hi']-r[k+'_lo'] for r in rows),
                      bias=mean(residuals),rmse=math.sqrt(mean(x*x for x in residuals)))
    return dict(rows=rows,groups=len(groups),summary=stats,checks=diagnostics(data,restart),split=data['split'],
                traces=read('traces')[family],
                source='Yeh (1998), UCI Concrete, 10.24432/C5PK67. CC BY 4.0. Derived predictions in MPa.')


OPTIONS = {
    "concrete": {
        "family": [
            "student",
            "normal"
        ],
        "level": [
            90,
            95
        ],
        "age": [
            "all",
            "early",
            "standard",
            "late"
        ],
        "restart": [
            1,
            2
        ]
    }
}
RUNNERS = {"concrete": concrete}

@lru_cache(maxsize=24)
def run(project,query=()):
    opts = OPTIONS[project]
    if len(dict(query))!=len(query) or set(dict(query))-set(opts):
        raise ValueError('Unexpected or repeated control')
    values = {}
    for key,choices in opts.items():
        raw = dict(query).get(key,str(choices[0]))
        matches = [v for v in choices if str(v)==raw]
        if not matches:
            raise ValueError('Invalid value for '+key)
        values[key] = matches[0]
    result = RUNNERS[project](**values)
    return dict(result,project=project,parameters=values,version='2.0')
