const paper = {
  "id": "005",
  "code": "C",
  "folder": "bayesian-inference",
  "field": "Applied statistics · Materials",
  "title": "Unseen mixtures",
  "question": "If the inference engines agree, are their strength intervals reliable on previously unseen concrete mixes?",
  "dataset": "UCI Concrete",
  "sample": "1,030 tests",
  "method": "Grouped holdout",
  "map": [
    [
      "references",
      "Evidence",
      "UCI strength observations"
    ],
    [
      "knowledge",
      "Method",
      "Bayesian predictive regression"
    ],
    [
      "poc",
      "Experiment",
      "Hold out whole mixtures"
    ],
    [
      "idea",
      "Decision",
      "Compare coverage against width"
    ],
    [
      "thesis",
      "Test",
      "External validation by mixture"
    ],
    [
      "future",
      "Remaining gap",
      "New laboratories and mix families"
    ]
  ],
  "idea": [
    [
      "The cost of an easy split",
      "Different curing ages can share a recipe. Holding out rows at random could let a model see a version of its test mix. We hold out whole ingredient combinations and ask how the predictive bands behave on them [C1, C3]."
    ],
    [
      "Pilot result",
      "For the first Student-t VI run, 90% intervals covered about 85.3% of held-out rows with mean field and 85.8% with full rank. NUTS covered 84.9%. Similar results across engines can coexist with poor absolute calibration. Uncertainty is substantial and the ordering is not conclusive."
    ],
    [
      "What to investigate",
      "The data are nonlinear [C2]. Distinguish a shared model problem from inference error by changing the likelihood and checking the age slices. This is an educational stress test, never a structural design, quality certification or safety tool."
    ]
  ],
  "thesis": [
    [
      "MSc · Does recipe overlap hide predictive error?",
      "Hypothesis: the optimism of row-level validation compared with held-out recipes exceeds the variation among engines by at least three coverage points. The row-level comparator is future work. Use matched test sizes and disclose differing prediction tasks."
    ],
    [
      "Design",
      "Repeat grouped and row splits with training-only preprocessing. Compare Student t, normal and nonlinear models under identical preprocessing within each split. Use mixture-level resampling, refit pipelines, and report width, calibration, RMSE and interval score. Define a minimum number of independent groups by simulation. Repeated splits are not independent experiments."
    ],
    [
      "PhD · Transport across laboratories",
      "Assess uncertainty under unseen composition ranges and laboratory effects using a second source with reliable batch identifiers. Compare hierarchical and flexible regressions. Exclude unsupported extrapolations. Establish an external audit protocol before testing claims."
    ]
  ],
  "knowledge": [
    [
      "Split and preprocessing",
      "UCI Concrete [C1] has seven ingredient columns plus age. Group by exact equality of the seven ingredient quantities. Seed 914 assigns 86 of 428 groups to test, giving 225 test rows. Log age and standardize predictors and strength using training means and standard deviations. Exact equality cannot detect nearly identical mixes or common laboratories."
    ],
    [
      "Model",
      "Independent standard normal priors on the standardized intercept, eight slopes and log scale. Compare Student t errors with five degrees of freedom to Gaussian errors. Both use a single residual scale. Predicted mean uses the fitted linear predictor. Intervals include fresh residual noise."
    ],
    [
      "Uncertainty",
      "Use 4,000 predictive draws with shared residual draws across engines within likelihood. The reported SE uses the finite-cluster corrected sum of squared group residual totals for mean row coverage, conditional on the fitted split. It excludes training, split and Monte Carlo uncertainty. Age slices may share groups."
    ],
    [
      "Interpretation",
      "Bias is mean prediction minus observed strength. Units are MPa. Unknown true coefficients prevent a real-data parameter coverage calculation. The holdout is exploratory after interactive inspection."
    ],
    [
      "Shared PyMC protocol",
      "Two independent stochastic seeds per VI family. Each gets 15,000 Adam steps at 0.006 with four objective samples per step. Initial and final loss windows contain 500 steps. A fixed budget does not certify convergence. NUTS uses four sequential chains with 700 warmup and 1,000 retained draws each. The display thins traces only. Timings include possible compilation and exclude downstream summaries."
    ],
    [
      "Screening rule",
      "Flag any divergence, depth 10 hit, BFMI below 0.3, rank R-hat at least 1.01 or bulk or tail ESS below 400. Report the maximum coefficient mean MCSE. These diagnostics cannot rule out every failure or certify precision of a specific tail."
    ]
  ],
  "future": [
    [
      "01 · Check the model",
      "Add prior predictive and residual checks for nonlinear age and changing variance. Report implausible simulated outcomes rather than silently truncating them."
    ],
    [
      "02 · Stress-test splitting",
      "Compare exact grouping with prespecified ingredient tolerances, repeated splits and a hidden external source. Check whether recipe overlap drives apparent improvements."
    ],
    [
      "03 · Research release",
      "Report all results, failed fits and preprocessing details. Request independent statistical and domain review. No automatic material acceptance decisions."
    ]
  ],
  "refs": [
    [
      "I.-C. Yeh · UCI, 1998",
      "Concrete Compressive Strength",
      "https://doi.org/10.24432/C5PK67",
      "CC BY 4.0. Transformed inputs, group splits and predictions derived locally."
    ],
    [
      "I.-C. Yeh · Cement and Concrete Research, 1998",
      "Modeling of strength of high-performance concrete using artificial neural networks",
      "https://www.sciencedirect.com/science/article/pii/S0008884698001653",
      "Motivation for a nonlinear comparator."
    ],
    [
      "Roberts et al. · Ecography 2017",
      "Cross-validation strategies for structured data",
      "https://doi.org/10.1111/ecog.02881",
      "Motivates grouping, not concrete-specific validation."
    ],
    [
      "Kucukelbir et al. · JMLR 2017",
      "Automatic Differentiation Variational Inference",
      "https://jmlr.org/papers/v18/16-107.html",
      "Gaussian ADVI and unconstrained parameterizations."
    ],
    [
      "Hoffman & Gelman · JMLR 2014",
      "The No-U-Turn Sampler",
      "https://jmlr.org/papers/v15/hoffman14a.html",
      "How Hamiltonian trajectory lengths adapt."
    ],
    [
      "Vehtari et al. · Bayesian Analysis 2021",
      "Rank-normalization, folding, and localization",
      "https://doi.org/10.1214/20-BA1221",
      "Rank R-hat, ESS and practical convergence checks."
    ]
  ]
}
const main=document.querySelector('main')
const id = 'concrete'
const page = location.pathname.split('/')[2] || 'idea'
const tabs={idea:'Idea',poc:'Working POC',thesis:'Thesis proposal',references:'References',knowledge:'Knowledge',future:'Future work'}
const pct=(n,d=1)=>(n*100).toFixed(d)+'%', num=n=>Math.round(n).toLocaleString('en-US')
const link=(slug,key,text)=>`<a href="/${slug}/${key}">${text}</a>`

const btn=(href,label)=>`<a class="btn" href="${href}">${label} <span>↗</span></a>`
const title=(kicker,heading,subtitle)=>`<section class="intro"><div class="eyebrow">${kicker}</div><h1>${heading}</h1><p>${subtitle}</p></section>`
const select=(n,vals)=>`<select id="${n}" name="${n}">${vals.map(v=>`<option value="${v[0]}">${v[1]}</option>`).join('')}</select>`
const refs=s=>s.replace(/([FBGTCNS])(\d+)/g,(_,a,b)=>`<a class="cite" href="/${id}/references#${a+b}">${a+b}</a>`)
function map(){
  document.title=paper.title+' · Knowledge map'
  main.className=id
  main.innerHTML=title(paper.title,'Knowledge map',paper.question)+
    '<section class="branches"><article>'+paper.map.map(([route,label,detail])=>
      link(id,route,'<small>'+label+'</small>'+detail+' <span>↗</span>')).join('')+'</article></section>'
 }
function project(){
 document.title=paper.title+' · '+tabs[page]+' | Anushka'
 main.className=id
 main.innerHTML=`<section class="mast"><div><div class="eyebrow"><a href="/">Overview</a> / ${paper.id} &nbsp; · &nbsp; ${paper.field}</div><h1>${paper.title}</h1><p>${paper.question}</p></div>
 ${page==='poc'?'<button id="download" disabled>Download results ↓</button>':btn('/'+id+'/poc','Open experiment')}</section>
 <nav class="tabs" aria-label="Project">${Object.entries(tabs).map(([k,t])=>`<a href="/${id}/${k}" ${k===page?'aria-current="page"':''}>${t}</a>`).join('')}</nav><div id="panel"></div>`
 const panel=document.querySelector('#panel')
 if(page==='poc') return experiment(panel)
 const isRefs=page==='references'
 const sections=isRefs?paper.refs:paper[page]
 panel.innerHTML=`<div class="reading"><aside><div class="eyebrow">${paper.id} / ${tabs[page]}</div>
 <h2>${isRefs?sections.length+' sources':paper.method}</h2><p>${isRefs?'Targeted literature review, 31 Dec 2026. Follow links for the original work.':'Research pilot · '+paper.folder+' · '+paper.sample}</p>
 <button id="print">Print / save PDF</button></aside><div>
 ${sections.map(([a,b,c,d],i)=>isRefs?`<section class="ref" id="${paper.code+(i+1)}"><small>[${paper.code+(i+1)}] &nbsp; ${a}</small><h3><a href="${c}" target="_blank" rel="noopener">${b} ↗</a></h3><p>${d}</p><span class="printurl">${c}</span></section>`:`<section><h3>${a}</h3><p>${refs(b)}</p></section>`).join('')}
 <div class="actions">${btn('/'+id+'/poc','Run the pilot')}${link(id,page==='future'?'idea':Object.keys(tabs)[Object.keys(tabs).indexOf(page)+1],'Continue →')}</div></div></div>`
 document.querySelector('#print').onclick=()=>window.print()
 if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView()
}
const controls={"concrete":[["family","Noise model",[["student","Student t · df 5"],["normal","Gaussian"]]],["level","Prediction band",[[90,"90%"],[95,"95%"]]],["age","Curing age",[["all","All ages"],["early","Under 28 days"],["standard","28 days"],["late","Over 28 days"]]],["restart","VI run",[[1,"Seed A"],[2,"Seed B"]]]]}
async function experiment(panel){
 const search=new URLSearchParams(location.search)
 panel.innerHTML=`<form>${controls[id].map(([n,t,v])=>`<label>${t}${select(n,v)}</label>`).join('')}<button type="reset">Reset</button></form>
 <div id="out" aria-live="polite"></div>`
 const form=panel.querySelector('form'),out=panel.querySelector('#out'),down=document.querySelector('#download')
 for(const el of form.querySelectorAll('select'))if([...el.options].some(o=>o.value===search.get(el.name)))el.value=search.get(el.name)
 let request=0
 async function update(){
  const ticket=++request,q=new URLSearchParams(new FormData(form))
  down.disabled=true
  out.innerHTML='<p>Computing the comparison…</p>'
  try{
   const res=await fetch('/api/'+id+'?'+q)
   if(!res.ok)throw Error('API error')
   const data=await res.json()
   if(ticket!==request)return
   history.replaceState(null,'','?'+q)
   out.innerHTML=bayesPanel(data,{metrics,figure,table,pct})+
   `<div class="actions"><button id="csv">Export rows · CSV ↓</button>${link(id,'knowledge','Methods and assumptions →')}</div>`
   const view=out.querySelector('#view')
   const redraw=()=>bayesChart(data,view.value)
   view.onchange=redraw
   redraw()
   down.disabled=false
   down.onclick=()=>download(JSON.stringify(data,null,2),'json')
   out.querySelector('#csv').onclick=()=>{
    const keys=Object.keys(data.rows[0])
    const csv=v=>typeof v==='string'?'"'+v.replaceAll('"','""')+'"':v??''
    download([keys.join(','),...data.rows.map(r=>keys.map(k=>csv(r[k])).join(','))].join('\n'),'csv')
   }
  }catch(e){if(ticket===request)out.innerHTML='<p role="alert">Could not load this run. Check the local container and retry.</p>';console.error(e)}
 }
 form.onchange=update
 form.onreset=()=>setTimeout(update,0)
 await update()
}
function download(s,ext){
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([s],{type:ext==='json'?'application/json':'text/csv'}))
 a.download=paper.folder+'-'+id+'.'+ext
 a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
const metrics=items=>`<div class="metrics">${items.map(([name,value,sub])=>`<div><small>${name}</small><strong>${value}</strong><span>${sub}</span></div>`).join('')}</div>`
const figure=(heading,options)=>`<section class="figure"><div class="fighead"><h2>${heading}</h2><label>View ${select("view",options)}</label></div><div id="plot"></div></section>`
const table=(summary,cols,rows)=>`<details open><summary>${summary}</summary><div class="scroll"><table><thead><tr>${cols.map(x=>'<th>'+x+'</th>').join('')}</tr></thead><tbody>${rows.map(row=>'<tr>'+row.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')}</tbody></table></div></details>`
const fits=['advi','fullrank_advi','nuts']
const labels=['Mean-field VI','Full-rank VI','NUTS']
const f=(x,n=3)=>x.toFixed(n)
function bayesPanel(d,{metrics,figure,table,pct}){
 const {current:r,checks:c,project:id,parameters:p}=d
 const n=c.nuts
 const views=[['trace','NUTS traces'],['loss','VI loss history']]
 let html=''
  const s=d.summary
  html=metrics([['Held-out rows',d.rows.length,d.groups+' distinct mixes'],...fits.map((k,i)=>[labels[i],pct(s[k].coverage),'Mean width '+f(s[k].width,1)+' MPa'])])+
  figure('Held-out strength · MPa',[['nuts','NUTS interval'],['advi','Mean-field interval'],['fullrank_advi','Full-rank interval'],...views])+
  `<aside class="notice"><b>Prediction check</b> Compare realized strength against ${p.level}% predictive intervals. Rows are ordered by observed strength for display only. Coverage SE clusters observations by mixture. This single split cannot certify material safety or establish a winning method.</aside>`+
  table('Predictive performance · MPa',['Method','Coverage','SE (pp)','Mean width','Bias','RMSE'],fits.map((k,i)=>[labels[i],pct(s[k].coverage,2),s[k].se===null?'—':f(s[k].se*100,2),f(s[k].width,2),f(s[k].bias,2),f(s[k].rmse,2)]))
 return html+`<aside class="notice"><b>NUTS · ${n.passed?'screen passed':'flagged, inspect before use'}</b> Max R-hat ${f(n.rhat,4)} · min bulk ESS ${Math.round(n.bulk)} · min tail ESS ${Math.round(n.tail)} · ${n.div} divergences · ${n.depth} depth hits · minimum BFMI ${f(n.bfmi)} · max mean MCSE ${f(n.mcse,4)} · ${Math.round(n.ess_per_s)} min bulk ESS/s.

</aside>`+
 table('Fit ledger · single-run timing',['Estimator','Seed','Seconds','Initial loss','Previous 500','Final 500'],fits.map((k,i)=>[labels[i],c[k].seed,f(c[k].seconds,2),...['loss_start','loss_previous','loss_end'].map(x=>i===2?'—':f(c[k][x],2))]))+
 `<p class="note">Live calculations use saved PyMC fits. Changing the VI run switches optimizer seeds. Timings include setup and any compilation, so comparisons are exploratory. JSON includes diagnostics and display traces. CSV contains the study rows. <a href="/${id}/references">Sources ↗</a></p>`
}


function bayesChart(d,view){
 const box=document.querySelector('#plot'), {parameters:p,current:r}=d
 const colors=['#15594d','#c35221','#4854b9','#9b4273']
 let curves=[],names=[],xname='',label=i=>i+1,band,mark,unit='',tip
 const xs=Array.from({length:151},(_,i)=>i/150)
 if(view==='trace'){
   curves=d.traces.chains
   names=['Chain 1','Chain 2','Chain 3','Chain 4']
   label=i=>5*i+1
   xname='Post-warmup draw · first coefficient, every fifth draw'
 }else if(view==='loss'){
   curves=['advi','fullrank_advi'].map(k=>d.traces[k+(p.restart-1)])
   names=labels.slice(0,2)
   label=i=>100*(i+1)
   xname='Iteration · loss averaged over 100 steps'
 }else{
   curves=[d.rows.map(z=>z.observed),d.rows.map(z=>z[view])]
   band=[d.rows.map(z=>z[view+'_lo']),d.rows.map(z=>z[view+'_hi'])]
   names=['Observed','Mean prediction']
   xname='Test rows sorted by strength · shaded prediction band'
   tip=i=>'Row '+d.rows[i].index+' · '+d.rows[i].age+' days · '+f(curves[0][i],1)+' MPa · Band '+f(band[0][i],1)+' to '+f(band[1][i],1)+' MPa'
 }
 const w=box.clientWidth<600?390:1010,h=256,n=curves[0].length
 const x=i=>59+(w-85)*i/(n-1)
 const values=curves.flat().concat(band?.flat()||[])
 const min=Math.min(0,...values),max=Math.max(...values,unit?100:0)
 const y=v=>15+(max-v)/(max-min||1)*(h-56)
 let svg=''
 for(let i=0;i<=4;i++){
   const value=min+(max-min)*i/4,pos=Math.round(i*(n-1)/4)
   svg+='<path stroke="#e2e6e3" d="M59 '+y(value)+'H'+(w-26)+'"/><text text-anchor="end" x="52" y="'+(y(value)+4)+'">'+f(value,max-min>10?0:2)+unit+'</text><text text-anchor="middle" x="'+x(pos)+'" y="240">'+label(pos)+'</text>'
 }
 const pts=arr=>arr.map((a,i)=>x(i).toFixed(2)+','+y(a).toFixed(2))
 if(band)svg+='<polygon fill="#bee1dc" points="'+pts(band[0]).concat(pts(band[1]).reverse()).join(' ')+'"/>'
 curves.forEach((arr,j)=>{svg+='<polyline fill="none" stroke="'+colors[j]+'" stroke-width="'+(n>180?1.3:2.4)+'" points="'+pts(arr).join(' ')+'"/>'})
 if(mark!==undefined)svg+='<path stroke="#253735" stroke-dasharray="4 3" d="M'+x(mark)+' 15V215"/>'
 box.innerHTML='<div class="legend">'+names.map((s,i)=>'<span><svg width="12" height="12"><circle cx="6" cy="6" r="5" fill="'+colors[i]+'"/></svg>'+s+'</span>').join('')+'</div><svg class="chart" role="img" aria-label="'+xname+'" viewBox="0 0 '+w+' '+h+'">'+svg+'<line y1="15" y2="215" stroke="#465960" stroke-dasharray="2 4"/></svg><div class="axis">'+xname+'</div><input type="range" aria-label="Inspect plot" min="0" max="'+(n-1)+'"><output></output>'
 const slider=box.querySelector('input'),graph=box.querySelector('.chart')
 function inspect(i){
  slider.value=i
  for(const key of ['x1','x2'])graph.querySelector('line').setAttribute(key,x(i))
  box.querySelector('output').textContent=tip?tip(i):label(i)+' · '+names.map((k,j)=>k+' '+f(curves[j][i],unit?1:3)+unit).join(' · ')
 }
 inspect(Math.round(mark??(n-1)/2))
 slider.oninput=()=>inspect(+slider.value)
 graph.onpointermove=graph.onclick=e=>{
   const rect=graph.getBoundingClientRect()
   inspect(Math.max(0,Math.min(n-1,Math.round(((e.clientX-rect.left)*w/rect.width-59)/(w-85)*(n-1)))))
 }
}

document.querySelector('header nav a[href="'+(location.pathname==='/map'?'/map':'/')+'"]').setAttribute('aria-current','page')
if(location.pathname==='/map')map()
else project()
