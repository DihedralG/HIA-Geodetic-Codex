#!/usr/bin/env python3
"""Reproduce V2-R calibration from the embedded historical page JSON.
Usage: python v2-calibration.py v2-historical.html calibration.json
Dependencies: NumPy, SciPy. All distances are WGS84 Vincenty inverse miles.
"""
from math import *
import sys,re
import json, math, statistics, runpy
from pathlib import Path
from scipy.cluster.hierarchy import linkage, fcluster
from scipy.spatial.distance import pdist
from scipy.optimize import least_squares, root
import numpy as np
def sph(p,q):
 x,y=map(radians,p);u,v=map(radians,q)
 return 3958.7613*acos(max(-1,min(1,sin(y)*sin(v)+cos(y)*cos(v)*cos(x-u))))
def vin(p,q):
 lon1,lat1=p;lon2,lat2=q;a=6378137;f=1/298.257223563;b=a*(1-f);U1=atan((1-f)*tan(radians(lat1)));U2=atan((1-f)*tan(radians(lat2)));L=radians((lon2-lon1+180)%360-180);lam=L
 for i in range(100):
  s=sqrt((cos(U2)*sin(lam))**2+(cos(U1)*sin(U2)-sin(U1)*cos(U2)*cos(lam))**2)
  if s<1e-14:return 0
  c=sin(U1)*sin(U2)+cos(U1)*cos(U2)*cos(lam);sig=atan2(s,c);sa=cos(U1)*cos(U2)*sin(lam)/s;ca=1-sa*sa;c2=c-2*sin(U1)*sin(U2)/ca if ca>1e-14 else 0;C=f/16*ca*(4+f*(4-3*ca));old=lam;lam=L+(1-C)*f*sa*(sig+C*s*(c2+C*c*(-1+2*c2*c2)))
  if abs(lam-old)<1e-12:break
 else:return None
 u=ca*(a*a-b*b)/(b*b);A=1+u/16384*(4096+u*(-768+u*(320-175*u)));B=u/1024*(256+u*(-128+u*(74-47*u)));ds=B*s*(c2+B/4*(c*(-1+2*c2*c2)-B/6*c2*(-3+4*s*s)*(-3+4*c2*c2)))
 return b*A*(sig-ds)/1609.344

archive=Path(sys.argv[1]).read_text()
d=json.loads(re.search(r'<script type="application/json" id="archive">(.*?)</script>',archive,re.S).group(1))
A,B=d['spine']['p']; L=vin(A,B); S=730.
def unit(p):
 lon,lat=map(radians,p);return [cos(lat)*cos(lon),cos(lat)*sin(lon),sin(lat)]
def ll(v):
 v=np.array(v)/np.linalg.norm(v);return [degrees(atan2(v[1],v[0])),degrees(asin(v[2]))]
def wrap(x):return (x+180)%360-180
base=d['groups'][0]['features']
blue=[f for f in base if f['color']=='#006cff']
green=[f for f in base if f['color']=='#00ff00']
edges=[];exceptions=[]
for f in blue+green:
 tgt=L if f in blue else S
 if len(f['p'])!=2 or any(x is None for x in f['mi']) or (f in green and sum(f['mi'])>2*S):
  exceptions.append(dict(id=f['id'],name=f['name'],reason='multi-segment path, not one straight edge' if len(f['p'])!=2 else 'green long-vector exception',mi=sum(x or 0 for x in f['mi']),p=f['p']));continue
 edges.append(dict(id=f['id'],kind='long' if f in blue else 'short',p=f['p'],target=tgt,raw=vin(*f['p'])))
# Add locked spine and four shared triangle sides: archival origins are not movable.
edges.append(dict(id='S01',kind='long',p=[A,B],target=L,raw=L))
exact=[]
for f in d['foundation']:
 p=f['p'][2]
 ans=root(lambda q:[vin(A,q)-L,vin(B,q)-L],p)
 assert ans.success and max(abs(x) for x in ans.fun)<1e-6
 q=[float(ans.x[0]),float(ans.x[1])]
 exact.append(dict(id=f['id'],raw=p,refined=q,shift=vin(p,q),before=[vin(A,p),vin(B,p)],after=[vin(A,q),vin(B,q)]))
 for i,o in enumerate([A,B]):
  edges.append(dict(id=f['id']+'-'+str(i+1),kind='long',p=[o,p],target=L,raw=vin(o,p)))
def solve(threshold):
 pts=np.array([p for e in edges for p in e['p']]+[A,B])
 uv=np.array([unit(p) for p in pts])
 chord=2*sin(threshold/3958.7613/2)
 label=fcluster(linkage(pdist(uv),method='complete'),chord,criterion='distance')
 groups=sorted(set(label)); remap={g:i for i,g in enumerate(groups)}; ix=np.array([remap[g] for g in label])
 nodes=np.array([ll(uv[label==g].mean(axis=0)) for g in groups])
 fixed={int(ix[-2]):A,int(ix[-1]):B}
 assert len(fixed)==2
 for i,p in fixed.items():nodes[i]=p
 links=ix[:-2].reshape(-1,2)
 assert all(a!=b for a,b in links)
 free=np.array([i for i in range(len(nodes)) if i not in fixed]);scale=np.array([[69.1*max(.1,cos(radians(p[1]))),69.1] for p in nodes])
 def pos(x):
  p=nodes.copy();p[free]+=x.reshape(-1,2)/scale[free];return p
 def lens(p):return np.array([vin(p[a],p[b]) for a,b in links])
 target=np.array([e['target'] for e in edges])
 def residual(x):return np.r_[(lens(pos(x))-target)/3,x/15]
 opt=least_squares(residual,np.zeros(len(free)*2),bounds=(-100,100),max_nfev=150,ftol=1e-8)
 assert opt.success
 p=pos(opt.x);before=lens(nodes);after=lens(p);raw=np.array([e['raw'] for e in edges])
 rms=lambda x:float(np.sqrt(np.mean(x*x)))
 shifts=[vin(a,b) for a,b in zip(nodes,p)]
 out=dict(threshold=threshold,nodes=len(nodes),raw_rms=rms(raw-target),cluster_rms=rms(before-target),fit_rms=rms(after-target),max_shift=max(shifts),median_shift=statistics.median(shifts),edges=len(edges),anchor_nodes=list(fixed),success=bool(opt.success))
 if threshold==25:
  out['node_records']=[dict(id='N%02d'%(i+1),original=[float(x) for x in a],refined=[float(x) for x in b],shift=s,locked=i in fixed,members=int(np.sum(ix==i))) for i,(a,b,s) in enumerate(zip(nodes,p,shifts))]
  out['edge_records']=[dict(**e,clustered=float(b),refined=float(c),delta=float(c-e['target']),nodes=[int(x) for x in ij],refined_p=[[float(x) for x in p[j]] for j in ij]) for e,b,c,ij in zip(edges,before,after,links)]
 return out
runs=[solve(t) for t in [10,25,50]]
def stats(fs):
 vals=[sum(f['mi']) for f in fs if all(x is not None for x in f['mi'])]
 return dict(n=len(vals),median=statistics.median(vals),min=min(vals),max=max(vals),mean=statistics.mean(vals))
result=dict(source=d['source'],sha256=d['sha256'],long_target=L,short_target=S,blue=stats(blue),green=stats(green),blue_straight=stats([f for f in blue if len(f['p'])==2]),green_short=stats([f for f in green if sum(f['mi'])<2*S]),exceptions=exceptions,exact=exact,runs=runs,anchors=[A,B])
Path(sys.argv[2]).write_text(json.dumps(result,separators=(',',':')))
print(json.dumps({k:v for k,v in result.items() if k!='runs'},indent=2))
print([{k:v for k,v in r.items() if k not in ['node_records','edge_records']} for r in runs])
