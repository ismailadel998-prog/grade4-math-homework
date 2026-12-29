/* Draws one question and marks it. ctl = render(q, host, solved) -> {check()->{ok,ready,w}, lock()} */
const el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const digits=i=>{i.type='text';i.inputMode='decimal';i.autocomplete='off'};
const numv=s=>s.replace(/٫/g,'.').replace(/[,\s]/g,'').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d));
/* lays out one worked algorithm as rows of cells. cell: {r,c,v,given,opt,carry} */
function algGrid(cols,items,solved){const g=el('div','alg');g.style.gridTemplateColumns=`repeat(${cols},max-content)`;const ins=[];
 const dots=[];if(items.some(x=>x.slot))g.classList.add('dec');
 items.forEach(x=>{let e;if(x.dot||x.slot){if(solved&&x.slot&&!x.on)return;e=el(x.slot&&!solved?'button':'div',x.slot&&!solved?'pt':'pd'+(x.slot?' b':''),'<i></i>');if(x.slot&&!solved){e.type='button';e.setAttribute('aria-label','put the decimal point here');dots.push({e,x});e.onclick=()=>dots.forEach(d=>{d.e.classList.remove('bad');d.e.classList.toggle('on',d.e==e)})}}else if(x.line){e=el('div','ln');e.style.gridColumn=`${x.c+1}/span ${x.w}`}else if(x.given||solved){if(x.carry||(solved&&x.opt))return;e=el('div',x.cls||'',String(x.v));if(solved&&!x.given)e.style.color='#1b5f96'}
  else{e=el('input','cell'+(x.carry?' c':''));digits(e);e.maxLength=1;e.setAttribute('aria-label',x.carry?'carry (optional)':`box row ${x.r+1} column ${x.c+1}`);ins.push({e,x})}
  e.style.gridRow=x.r+1;if(!x.line)e.style.gridColumn=x.c+1;g.append(e)});
 const seq=ins.filter(i=>!i.x.carry);
 ins.forEach(i=>{i.e.oninput=()=>{i.e.value=numv(i.e.value).replace(/\D/g,'').slice(-1);i.e.classList.remove('bad');const k=seq.indexOf(i);if(i.e.value&&k>=0){for(let j=k+1;j<seq.length;j++)if(!seq[j].e.value&&!seq[j].x.opt&&!seq[j].e.disabled){seq[j].e.focus();break}}};
  i.e.onkeydown=ev=>{const k=seq.indexOf(i);if(ev.key=='Backspace'&&!i.e.value&&k>0&&!seq[k-1].e.disabled){seq[k-1].e.focus()}}});
 return{g,ins:seq,dots}}
/* vertical multiplication of decimals X × Y: points shown in the factors, student taps the point in the product */
function mulItems(X,Y){const D=x=>(String(x).split('.')[1]||'').length,I=x=>Math.round(x*10**D(x)),S=x=>String(x).replace('.',''),a=I(X),b=I(Y),A=S(X),B=S(Y),one=b<10,o=b%10,t=Math.floor(b/10),pl=D(X)+D(Y),r=[a*o,a*t*10],pr=String(a*b).padStart(pl+1,'0'),W=Math.max(pr.length,A.length,B.length,one?0:String(r[1]).length)+1,it=[],n=String(a).length;
 const put=(s,row,given,p)=>{s=String(s);for(let k=s.length-1;k>=0;k--)it.push({r:row,c:W-s.length+k,v:s[k],given});if(p)it.push({r:row,c:W-1-p,dot:1,given:1})};
 for(let k=2;k<=n;k++)it.push({r:0,c:W-k,v:'',carry:1});
 put(A,1,1,D(X));it.push({r:2,c:W-Math.max(A.length,B.length)-1,v:'×',given:1});put(B,2,1,D(Y));it.push({r:3,c:0,w:W,line:1});
 const R=one?4:7;if(!one){put(r[0],4);put(r[1],5);it.push({r:5,c:0,v:'+',given:1});it.push({r:6,c:0,w:W,line:1})}
 put(pr,R);for(let k=W-pr.length;k<W-1;k++)it.push({r:R,c:k,slot:1,on:k==W-1-pl});
 return{W,it,R}}
function divItems(N,d){const s=divSteps(N,d),it=[],o=1;it.push({r:1,c:0,v:d,given:1,cls:'dv'});s.D.forEach((x,i)=>it.push({r:1,c:i+o,v:x,given:1,cls:'t'}));let row=2;
 s.st.forEach((x,j)=>{it.push({r:0,c:x.i+o,v:x.q});const cs=String(x.c).length,ps=String(x.p);
  if(ps.length<2&&x.i>0&&x.c>9)it.push({r:row,c:x.i+o-1,v:0,opt:1});
  [...ps].forEach((v,k)=>it.push({r:row,c:x.i+o-ps.length+1+k,v}));
  it.push({r:row,c:0,v:'−',given:1});
  const w=Math.max(2,cs,ps.length),st=Math.max(1,x.i+o-w+1);it.push({r:row+1,c:st,w:x.i+o-st+1,line:1});
  const last=j==s.st.length-1,rs=String(x.r);[...rs].forEach((v,k)=>it.push({r:row+2,c:x.i+o-rs.length+1+k,v,opt:!last&&x.r==0}));if(!last)it.push({r:row+2,c:x.i+o+1,v:s.D[x.i+1]});row+=3});
 return{W:s.D.length+1,it}}
function chart(d){let h=`<b>× chart of ${d}</b>`;for(let i=1;i<=9;i++)h+=`<br>${i} × ${d} = ${i*d}`;return el('div','chart',h)}
function worked(q){if(!q.wk)return null;if(q.wk.m){const x=mulItems(...q.wk.m);return algGrid(x.W,x.it,true).g}const x=divItems(...q.wk.v),w=el('div','gridw');w.append(algGrid(x.W,x.it,true).g,chart(q.wk.v[1]));return w}
function solution(q){const d=el('div'),w=worked(q);const ol=el('ol','sol',q.sol.map(s=>`<li>${s}</li>`).join(''));if(w){const r=el('div','gridw');const c=el('div');c.style.cssText='flex:1;min-width:260px';c.append(ol);r.append(w,c);d.append(r)}else d.append(ol);return d}
function render(q,host,submit){host.innerHTML='';const lab={num:'Solve in your notebook, then type the missing number.',mc:'Choose the correct answer.',match:'Tap a card on the left, then its partner on the right.',order:'Tap them one by one. Tap again to undo.',dm:'Multiply in the boxes. Then tap between two digits of the product to put the decimal point. Dashed boxes are for your carry (not marked).',div:'Fill in every box: Divide, Multiply, Subtract, Bring down. Write the remainder at the bottom (0 if nothing is left).',wp:'Choose × or ÷, solve in your notebook, then type the answer.'};
 host.append(el('div','q'+(q.t.length>60&&!q.t.includes('class="bl"')?' long':''),q.t),el('div','lab',lab[q.k]));
 const enter=i=>i.addEventListener('keydown',e=>{if(e.key=='Enter')submit&&submit()});
 const field=(a,l)=>{const i=el('input','ans');digits(i);i.maxLength=7;i.setAttribute('aria-label',l||'answer');i.oninput=()=>i.classList.remove('bad','ok');enter(i);return i};
 const markF=(i,ok)=>{i.classList.toggle('ok',ok);i.classList.toggle('bad',!ok);if(ok)i.disabled=true};
 if(q.k=='num'){const i=field();const r=el('div','row');r.append(i);host.append(r);setTimeout(()=>i.focus(),50);return{check(){const v=numv(i.value);if(!v)return{ready:0};const ok=Math.abs(+v-q.ans[0])<1e-9;markF(i,ok);return{ready:1,ok,w:v}},lock(){i.disabled=true}}}
 if(q.k=='mc'){
  let s=-1;const o=el('div','opts');const bs=q.opts.map((t,i)=>{const b=el('button','',`<b class="l">${'ABCD'[i]}</b><span>${t}</span>`);b.onclick=()=>{s=i;bs.forEach((x,j)=>x.classList.toggle('sel',j==i))};o.append(b);return b});host.append(o);
  return{check(){if(s<0)return{ready:0};const ok=s==q.ans,w='ABCD'[s];bs[s].classList.remove('sel');bs[s].classList.add(ok?'good':'wrong');if(!ok){bs[s].disabled=true;s=-1}return{ready:1,ok,w}},lock(){bs.forEach(b=>b.disabled=true);bs[q.ans].classList.add('good')}}}
 if(q.k=='order'){let p=[];const mix=[2,0,3,1],o=el('div','ord');const bs=mix.map(m=>{const b=el('button');b.onclick=()=>{p.includes(m)?p=p.filter(x=>x!=m):p.push(m);dr()};o.append(b);return b});const dr=()=>bs.forEach((b,i)=>{const k=p.indexOf(mix[i]);b.innerHTML=(k>=0?`<i>${k+1}</i>`:'')+q.items[mix[i]];b.classList.toggle('sel',k>=0)});dr();host.append(o);
  return{check(){if(p.length<4)return{ready:0};const ok=p.join('')=='0123',w=p.map(x=>q.items[x][0]).join('');if(!ok){p=[];dr()}return{ready:1,ok,w}},lock(){bs.forEach(b=>b.disabled=true)}}}
 if(q.k=='match'){const n=q.pairs.length,R=[2,0,3,1].slice(0,n),pr={};let cur=null;const C=['#2f7fc1','#f28c28','#8a5cc0','#17939c'],g=el('div','mt'),L=[],Rr=[];
  const dr=()=>{L.forEach((b,i)=>{const on=pr[i]!=null;b.style.boxShadow=on?`inset 0 0 0 4px ${C[i]}`:'';b.classList.toggle('sel',cur==i)});Rr.forEach((b,j)=>{const i=Object.keys(pr).find(k=>pr[k]==R[j]);b.style.boxShadow=i!=null?`inset 0 0 0 4px ${C[i]}`:''})};
  for(let i=0;i<n;i++){const a=el('button','',q.pairs[i][0]),b=el('button','',q.pairs[R[i]][1]);a.onclick=()=>{if(a.dataset.ok)return;cur=i;delete pr[i];dr()};b.onclick=()=>{if(cur==null||b.dataset.ok)return;for(const k in pr)if(pr[k]==R[i])delete pr[k];pr[cur]=R[i];cur=null;for(let k=0;k<n;k++)if(pr[k]==null){cur=k;break}dr()};L.push(a);Rr.push(b);g.append(a,b)}cur=0;dr();host.append(g);
  return{check(){if(Object.keys(pr).length<n)return{ready:0};let bad=0;for(let i=0;i<n;i++){if(pr[i]==i){L[i].dataset.ok=1;L[i].classList.add('good');const j=R.indexOf(i);Rr[j].dataset.ok=1;Rr[j].classList.add('good')}else{bad++;delete pr[i]}}cur=null;for(let k=0;k<n;k++)if(pr[k]==null){cur=k;break}dr();return{ready:1,ok:!bad,w:bad+' pairs wrong'}},lock(){[...L,...Rr].forEach(b=>b.disabled=true)}}}
 if(q.k=='dm'||q.k=='div'){const x=q.k=='dm'?mulItems(q.x,q.y):divItems(q.N,q.d);const G=algGrid(x.W,x.it);
  if(q.k=='dm')G.ins.sort((a,b)=>a.x.r-b.x.r||b.x.c-a.x.c);
  const w=el('div','gridw');w.append(G.g);if(q.k=='div')w.append(chart(q.d));host.append(w);G.ins.forEach(i=>enter(i.e));setTimeout(()=>G.ins[0]&&G.ins[0].e.focus(),50);
  return{check(){if(G.ins.some(i=>!i.x.opt&&!i.e.value)||q.k=='dm'&&!G.dots.some(d=>d.e.classList.contains('on')))return{ready:0};let bad=0;G.ins.forEach(i=>{const v=i.e.value,ok=i.x.opt&&!v?true:v===String(i.x.v);if(ok&&!v)return;i.e.classList.toggle('ok',ok);i.e.classList.toggle('bad',!ok);if(ok)i.e.disabled=true;else bad++});if(q.k=='dm'){const d=G.dots.find(d=>d.e.classList.contains('on')),ok=d.x.on;d.e.classList.toggle('bad',!ok);d.e.classList.toggle('good',ok);if(ok)G.dots.forEach(z=>z.e.disabled=true);else bad++;const w=G.ins.filter(i=>i.x.r==x.R).sort((a,b)=>a.x.c-b.x.c).map(i=>i.e.value+(i.x.c==d.x.c?'.':'')).join('');return{ready:1,ok:!bad,w:w+(ok?'':' (point wrong)')}}const w=G.ins.filter(i=>i.x.r==0).sort((a,b)=>a.x.c-b.x.c).map(i=>i.e.value).join('');return{ready:1,ok:!bad,w:w+' ('+bad+' wrong boxes)'}},lock(){G.ins.forEach(i=>i.e.disabled=true);G.dots.forEach(d=>d.e.disabled=true)}}}
 if(q.k=='wp'){let op='';const r=el('div','row');const bs=['×','÷'].map(o=>{const b=el('button','w',o);b.style.cssText='font-size:28px;min-width:66px;padding:8px';b.setAttribute('aria-label',o=='×'?'multiply':'divide');b.onclick=()=>{op=o;bs.forEach(x=>x.classList.toggle('sel',x==b))};r.append(b);return b});const fs=q.labs.map(l=>{const i=field(0,l);const s=el('span','',l);r.append(i,s);return i});host.append(r);
  return{check(){if(!op||fs.some(f=>!f.value))return{ready:0};const w=op+' '+fs.map(f=>numv(f.value)).join(' R ');const oo=op==q.op;let ok=oo;bs.forEach(b=>{b.classList.remove('good','wrong');if(b.classList.contains('sel'))b.classList.add(oo?'good':'wrong')});fs.forEach((f,i)=>{const y=Math.abs(+numv(f.value)-q.ans[i])<1e-9;markF(f,y);ok=ok&&y});return{ready:1,ok,w}},lock(){[...bs,...fs].forEach(b=>b.disabled=true)}}}
}
