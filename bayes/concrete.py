"""UCI Concrete, held-out mixtures. Generates public-data summaries only."""
from fit import fit, DATA, RAW, pm, np, json
import pandas as pd
from urllib.request import urlopen
import hashlib, zipfile, io

url="https://archive.ics.uci.edu/static/public/165/concrete+compressive+strength.zip"
archive=urlopen(url,timeout=45).read()
xls=zipfile.ZipFile(io.BytesIO(archive)).read("Concrete_Data.xls")
data=pd.read_excel(io.BytesIO(xls),engine="xlrd").to_numpy(float)
assert data.shape==(1030,9) and np.isfinite(data).all() and np.min(data[:,7])>0
# Same seven ingredient quantities across different ages must never cross the split.
_,group=np.unique(data[:,:7],axis=0,return_inverse=True)
group=group.ravel()
ng=group.max()+1
test=np.isin(group,np.random.default_rng(914).permutation(ng)[:int(np.ceil(.2*ng))])
assert not set(group[test]) & set(group[~test])
features=data[:,:8].copy()
features[:,7]=np.log(features[:,7])
train=features[~test]
X=(features-train.mean(0))/train.std(0)
y=data[:,8]
m,s=y[~test].mean(),y[~test].std()
target=(y[~test]-m)/s
ledger=dict(shasum=hashlib.sha256(xls).hexdigest(),groups=int(ng),
            holdout_groups=int(len(set(group[test]))),test_n=int(test.sum()),
            train_mean=train.mean(0).tolist(),train_sd=train.std(0).tolist(),
            response_mean=m,response_sd=s)
print('Split:',ledger,flush=True)
np.savez_compressed(RAW/'concrete-split.npz',test=test,group=group)
for i,family in enumerate(['student','normal']):
    with pm.Model() as model:
        b=pm.Normal('b',0,1,shape=10)
        mu=b[0]+pm.math.dot(X[~test],b[1:9])
        scale=pm.math.exp(b[-1])
        if i==0:
            pm.StudentT('obs',nu=5,mu=mu,sigma=scale,observed=target)
        else:
            pm.Normal('obs',mu=mu,sigma=scale,observed=target)
    result,draws=fit(model,family,8100+i)
    rows=[dict(index=int(j),group=int(group[j]),age=int(data[j,7]),observed=float(y[j]))
          for j in np.where(test)[0]]
    noise=np.random.default_rng(304)
    shape=(len(draws),len(rows))
    eps=noise.standard_t(5,size=shape) if i==0 else noise.standard_normal(shape)
    normal=np.random.default_rng(305).normal(size=draws.shape)
    for key in ['advi','fullrank_advi','nuts']:
        for j,report in enumerate([result[key]] if key=='nuts' else result[key]):
            x=draws if key=='nuts' else np.asarray(report['mean'])+np.einsum('ij,kj->ik',normal,np.linalg.cholesky(report['cov']))
            fitted=x[:,0,None]+np.einsum('ij,kj->ik',x[:,1:9],X[test])
            pred=m+s*(fitted+eps*np.exp(x[:,9,None]))
            bands=np.quantile(pred,[.025,.05,.95,.975],axis=0)
            assert np.isfinite(bands).all()
            for ix,row in enumerate(rows):
                row[key+str(j)]=[float(m+s*fitted[:,ix].mean()),*bands[:,ix].tolist()]
    result.update(split=ledger,rows=rows)
    (DATA/(family+'.json')).write_text(json.dumps(result,allow_nan=False))
    for key in ['advi0','fullrank_advi0','nuts0']:
        print(family,key,np.mean([r[key][2]<=r['observed']<=r[key][3] for r in rows]),flush=True)
