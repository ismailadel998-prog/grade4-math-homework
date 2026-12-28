/* Grade 5 Final Revision LIVE: 4 sessions x 3 models x 8 questions (lessons 4-1, 4-4, 4-6, 4-7, 5-1, 5-5). Standard algorithm only. Answers are computed by code. */
const com=n=>{const [i,f]=String(n).split('.');return i.replace(/\B(?=(\d{3})+(?!\d))/g,',')+(f?'.'+f:'')};
const R9=x=>+x.toFixed(6),C=x=>com(R9(x));
const SK={pow:'Powers of 10',dw:'Decimal × whole',dd:'Decimal × decimal',miss:'Missing number',zer:'Divide with zeros',div:'Long division',word:'Word problems'};
const BL='<span class="bl"></span>',EX='<sup><span class="ex"></span></sup>';
const dp=x=>(String(x).split('.')[1]||'').length,int=x=>Math.round(x*10**dp(x)),pl=(n,w)=>`${n} ${w}${n==1?'':'s'}`;
const num=(s,t,ans,sol,hint,wk)=>({k:'num',s,t,ans:[ans],sol,hint,wk});
const pick=(t,s,opts,i,sol,hint,wk)=>({k:'mc',s,t,opts,ans:i,sol,hint,wk});
/* powers of 10 */
const mv=(x,z)=>[`${z==1?10:com(10**z)} has <b>${pl(z,'zero')}</b> → move the decimal point <b>${pl(z,'place')} to the right</b>`,`${C(x)} → <b>${C(x*10**z)}</b>`+(dp(x)<z?' (add zeros in the empty places)':'')];
const p10=(x,z)=>num('pow',`${C(x)} × ${com(10**z)} = ${BL}`,R9(x*10**z),mv(x,z),`Count the zeros in ${com(10**z)}. Move the point that many places to the right.`);
const p10x=(x,z)=>num('pow',`${C(x)} × 10<sup>${z}</sup> = ${BL}`,R9(x*10**z),[`10<sup>${z}</sup> = <b>${com(10**z)}</b>`,...mv(x,z)],`The exponent ${z} tells how many places the point moves to the right.`);
const p10e=(x,z)=>num('miss',`${C(x)} × 10${EX} = ${C(x*10**z)}`,z,[`Look at the point: ${C(x)} → ${C(x*10**z)}`,`It moved <b>${pl(z,'place')}</b> to the right`,`So the exponent is <b>${z}</b>: ${C(x)} × 10<sup>${z}</sup> = ${C(x*10**z)}`],'Count how many places the point moved. That is the exponent.');
const p10f=(x,z)=>num('miss',`${C(x)} × ${BL} = ${C(x*10**z)}`,10**z,[`Look at the point: ${C(x)} → ${C(x*10**z)}`,`It moved <b>${pl(z,'place')}</b> to the right`,`${pl(z,'place')} → <b>${com(10**z)}</b>`],'Count how many places the point moved. Then choose 10, 100 or 1,000.');
/* decimal products, standard way */
function dSol(x,y){const a=int(x),b=int(y),t=dp(x)+dp(y),P=a*b,raw=(P/10**t).toFixed(t),o=[`Multiply as whole numbers: <b>${a} × ${b} = ${com(P)}</b>`,`Count the decimal places in both factors: ${dp(x)} + ${dp(y)} = <b>${t}</b>`];
 o.push(`Put the point ${pl(t,'place')} from the right → <b>${C(x*y)}</b>`+(+raw==x*y&&raw!=C(x*y).replace(/,/g,'')||raw.endsWith('0')?` (${raw} = ${C(x*y)})`:''));return o}
const tbl=(x,y)=>{const a=int(x),b=int(y);return a>9||b>9?{m:a>=b?[a,b]:[b,a]}:null};
const ty=(x,y)=>Number.isInteger(x)||Number.isInteger(y)?'dw':'dd';
const dn=(x,y)=>num(ty(x,y),`Find the product: ${C(x)} × ${C(y)} = ${BL}`,R9(x*y),dSol(x,y),`Multiply ${int(x)} × ${int(y)} first. Then count the decimal places in both factors.`,tbl(x,y));
/* full working: grid of whole numbers, then decimal places, then the product */
const dm=(x,y)=>{const T=tbl(x,y).m;return{k:'dm',s:ty(x,y),t:`Find the product: ${C(x)} × ${C(y)}`,a:T[0],b:T[1],pl:dp(x)+dp(y),ans:[R9(x*y)],sol:dSol(x,y),hint:`Look at the red boxes. ${C(x)} has ${pl(dp(x),'decimal place')} and ${C(y)} has ${dp(y)}.`,wk:{m:T}}};
const dmc=(x,y,opts,i)=>pick(`Find the product: ${C(x)} × ${C(y)}`,ty(x,y),opts,i,dSol(x,y),'Multiply as whole numbers, then count the decimal places in both factors.',tbl(x,y));
/* missing decimal factor */
const mx=(a,p,first)=>{const n=Math.max(dp(a),dp(p)),z=10**n,A=Math.round(a*z),P=Math.round(p*z),v=R9(p/a);return num('miss',first?`${BL} × ${C(a)} = ${C(p)}`:`${C(a)} × ${BL} = ${C(p)}`,v,[`Think: ${int(a)} × <b>${int(v)}</b> = ${int(p)}`,`${C(p)} has ${pl(dp(p),'decimal place')} and ${C(a)} has ${dp(a)}, so the missing factor has <b>${dp(p)-dp(a)}</b>`,`The missing factor is <b>${C(v)}</b>. Check: ${C(a)} × ${C(v)} = ${C(p)} ✔`],`Which number times ${int(a)} gives ${int(p)}? Then check the decimal places.`)};
/* long division */
function divSteps(N,d){const D=String(N).split('').map(Number),st=[];let c=0,on=false;D.forEach((x,i)=>{c=c*10+x;if(!on&&c<d&&i<D.length-1)return;on=true;const q=Math.floor(c/d);st.push({i,c,q,p:q*d,r:c-q*d});c-=q*d});return{D,st,q:Math.floor(N/d),r:N%d}}
function divSol(N,d){const s=divSteps(N,d),o=[];s.st.forEach((x,j)=>{const nx=(x.q+1)*d,bd=j<s.st.length-1?` <b>Bring down</b> ${s.D[x.i+1]} → ${s.st[j+1].c}.`:'';o.push(x.c<d?`${x.c} ÷ ${d}: ${x.c==0?'zero shared is zero':`${x.c} is smaller than ${d}`} → write <b>0</b> in the quotient.${bd}`:`<b>Divide:</b> ${com(x.c)} ÷ ${d} → choose <b>${x.q}</b> (${x.q} times ${d} is ${com(x.p)}${x.r?`; ${x.q+1} times ${d} is ${nx}, too big`:''}). <b>Subtract:</b> ${com(x.c)} − ${com(x.p)} = ${x.r}.${bd}`)});o.push(`Answer: <b>${com(s.q)}${s.r?' R '+s.r:''}</b>. Check: ${s.r?'(':''}${com(s.q)} × ${d}${s.r?') + '+s.r:''} = ${com(N)} ✔`);return o}
const dg=(N,d)=>({k:'div',s:'div',t:`Find the quotient: ${com(N)} ÷ ${d}`,N,d,sol:divSol(N,d),hint:'Divide → Multiply → Subtract → Bring down. Look at the red boxes and use the × chart.',wk:{v:[N,d]}});
const dz=(N,d)=>num('zer',`Find the quotient: ${com(N)} ÷ ${d} = ${BL}`,N/d,divSol(N,d),'Do the long division steps in your notebook. Check: quotient × divisor = dividend.',{v:[N,d]});
const dx=(N,q)=>num('miss',`${com(N)} ÷ ${BL} = ${q}`,N/q,[`Missing divisor = dividend ÷ quotient: <b>${com(N)} ÷ ${q}</b>`,...divSol(N,q).slice(0,-1),`The missing divisor is <b>${N/q}</b>. Check: ${q} × ${N/q} = ${com(N)} ✔`],`Missing divisor = dividend ÷ quotient. Divide ${com(N)} by ${q}.`,{v:[N,q]});
const dd=(q,d)=>num('miss',`${BL} ÷ ${d} = ${q}`,q*d,[`Missing dividend = quotient × divisor: <b>${q} × ${d}</b>`,`${q} × ${d} = <b>${com(q*d)}</b>`,`Check: ${com(q*d)} ÷ ${d} = ${q} ✔`],'Missing dividend = quotient × divisor.');
const match=(s,t,pairs,sol,hint)=>({k:'match',s,t,pairs,sol,hint});
const wm=(t,x,y,lab)=>({k:'wp',s:'word',t,op:'×',ans:[R9(x*y)],labs:[lab],sol:[`The same amount again and again, or "times as much" → <b>multiply: ${C(x)} × ${C(y)}</b>`,...(y==100?mv(x,2):dSol(x,y)),`<b>${C(x*y)}</b> ${lab}`],hint:'Look for the clue words: each, times as long. Multiply or divide?',wk:y==100?null:tbl(x,y)});
const wd=(t,N,d,lab)=>({k:'wp',s:'word',t,op:'÷',ans:[N/d],labs:[lab],sol:[`Equal groups → <b>divide: ${com(N)} ÷ ${d}</b>`,...divSol(N,d),`<b>${com(N/d)}</b> ${lab}`],hint:'Look for the clue words: equally, in each. Multiply or divide?',wk:{v:[N,d]}});
const order={k:'order',s:'div',t:'Tap the long division steps in the correct order',items:['Divide','Multiply','Subtract','Bring down'],sol:['<b>D</b>ivide → <b>M</b>ultiply → <b>S</b>ubtract → <b>B</b>ring down','Repeat until there are no more digits.'],hint:'Remember D - M - S - B.'};

const SESSIONS=[
{n:1,title:'Powers of 10 and Decimal × Whole',sub:'Lessons 4-1 and 4-4 · move the point · missing exponent',models:{
A:[p10(3.46,1),p10x(5.7,3),match('pow','Match each multiplication with its product',[['0.9 × 10','9'],['0.9 × 100','90'],['0.09 × 10','0.9'],['0.9 × 1,000','900']],['0.9 × 10: 1 place → <b>9</b>','0.9 × 100: 2 places → <b>90</b>','0.09 × 10: 1 place → <b>0.9</b>','0.9 × 1,000: 3 places → <b>900</b>'],'Count the zeros. The point moves that many places to the right.'),p10e(4.52,2),p10f(0.65,3),dm(3.7,6),dm(2.4,13),
 wm('Each box of dates weighs 2.35 kg. How many kilograms do 14 boxes weigh?',2.35,14,'kg')],
B:[pick('Find the product: 1.739 × 10<sup>2</sup>','pow',['17.39','173.9','1,739','0.1739'],1,['10<sup>2</sup> = <b>100</b>',...mv(1.739,2)],'The exponent is 2. How many places does the point move?'),p10(0.038,3),p10e(7.2,3),p10f(3.08,2),mx(0.8,5.6),dm(0.64,7),dm(4.6,18),
 wm('Each pen costs 3.45 riyals. How many riyals do 16 pens cost?',3.45,16,'riyals')],
C:[p10x(0.507,2),p10(8.9,3),pick('Robo the robot wrote: 0.56 × 100 = 5.6. What is the mistake?','pow',['Robo moved the point 1 place, not 2','Robo moved the point to the right','Robo must divide by 100','There is no mistake'],0,['100 has <b>2 zeros</b>, so the point moves <b>2 places</b> to the right','0.56 → <b>56</b>'],'How many zeros are in 100?'),p10e(6.3,1),mx(4,2.8,1),dm(5.08,6),dm(0.27,35),
 wm('Each cup holds 0.35 liter of water. How many liters do 100 cups hold?',0.35,100,'liters')]}},
{n:2,title:'Decimal × Decimal',sub:'Lessons 4-6 and 4-7 · standard way · watch the zeros',models:{
A:[dn(0.4,0.8),dm(2.3,1.7),pick('How many decimal places are in the product of 0.23 × 0.7?','dd',['1','2','3','4'],2,['0.23 has <b>2</b> decimal places and 0.7 has <b>1</b>','2 + 1 = <b>3</b> decimal places','23 × 7 = 161 → <b>0.161</b>'],'Count the decimal places in both factors, then add.'),dn(0.07,0.4),mx(0.6,0.42),dm(0.46,0.8),dm(3.2,2.6),
 wm('A rope is 5.4 m long. A cable is 3.5 times as long as the rope. How long is the cable?',5.4,3.5,'m')],
B:[dmc(0.52,0.4,['2.08','0.208','0.0208','20.8'],1),dn(0.08,0.06),pick('Robo the robot wrote: 0.3 × 0.2 = 0.6. What is the mistake?','dd',['3 × 2 is not 6','The product needs 2 decimal places: 0.06','Robo must add the numbers','There is no mistake'],1,dSol(0.3,0.2),'Count the decimal places in both factors: 1 + 1.'),dm(4.3,0.9),dm(1.35,2.4),mx(0.7,0.35),dm(6.8,3.9),
 wm('Each kilogram of apples costs 8.6 riyals. How many riyals do 3.5 kilograms cost?',8.6,3.5,'riyals')],
C:[match('dd','Match each multiplication with its product',[['0.5 × 0.7','0.35'],['0.05 × 0.7','0.035'],['5 × 0.7','3.5'],['0.05 × 0.07','0.0035']],['5 × 7 = 35 every time. Only the decimal places change.','0.5 × 0.7: 1 + 1 = 2 places → <b>0.35</b>','0.05 × 0.7: 2 + 1 = 3 places → <b>0.035</b>','5 × 0.7: 1 place → <b>3.5</b>','0.05 × 0.07: 2 + 2 = 4 places → <b>0.0035</b>'],'5 × 7 = 35 every time. Count the decimal places.'),dn(0.7,0.7),dm(2.07,1.6),dn(0.9,0.03),mx(0.9,0.54,1),dm(15.2,0.45),dm(7.4,5.3),
 wm('A large bag weighs 0.85 kg. A small bag weighs 0.6 times as much. How much does the small bag weigh?',0.85,0.6,'kg')]}},
{n:3,title:'Division',sub:'Lessons 5-1 and 5-5 · zeros · two-digit divisors · D-M-S-B',models:{
A:[order,dz(3500,5),dz(5400,90),dx(3600,40),dg(693,33),dg(644,28),dg(587,23),
 wd('A farmer packs 768 oranges equally into 32 boxes. How many oranges are in each box?',768,32,'oranges in each box')],
B:[dz(2800,40),pick('Find the quotient: 738 ÷ 41','div',['108','18','180','28'],1,divSol(738,41),'Do the D-M-S-B steps in your notebook.',{v:[738,41]}),dd(60,50),dg(882,42),dg(925,37),dg(697,26),pick('Robo the robot wrote: 659 ÷ 21 = 30 R 29. What is the mistake?','div',['29 is bigger than the divisor 21','The remainder must be 0','Robo must multiply 659 × 21','There is no mistake'],0,['The remainder must always be <b>smaller than the divisor</b>. 29 is bigger than 21, so we can divide one more time.',...divSol(659,21)],'What is the rule for the remainder and the divisor?',{v:[659,21]}),
 wd('A hall has 4,500 chairs in equal rows. There are 50 chairs in each row. How many rows are there?',4500,50,'rows')],
C:[dz(4900,700),dx(6400,80),match('zer','Match each division with its quotient',[['1,800 ÷ 30','60'],['180 ÷ 30','6'],['3,200 ÷ 4','800'],['3,200 ÷ 40','80']],['1,800 ÷ 30 = <b>60</b> (60 × 30 = 1,800)','180 ÷ 30 = <b>6</b> (6 × 30 = 180)','3,200 ÷ 4 = <b>800</b> (800 × 4 = 3,200)','3,200 ÷ 40 = <b>80</b> (80 × 40 = 3,200)'],'Check with multiplication: quotient × divisor = dividend.'),dg(782,34),dg(994,31),dg(528,16),pick('Quotient 23, divisor 15, remainder 4. What is the <b>dividend</b>?','div',['345','349','42','341'],1,['Check rule: quotient × divisor + remainder = dividend','23 × 15 = 345, then 345 + 4 = <b>349</b>'],'Use quotient × divisor + remainder.'),
 wd('A library puts 899 books equally on 29 shelves. How many books are on each shelf?',899,29,'books on each shelf')]}},
{n:4,title:'Final Exam Mix',sub:'All the lessons together, like the real exam',models:{
A:[p10(5.64,2),dm(3.9,12),dn(0.08,0.9),dz(4000,50),dg(837,27),p10e(0.47,2),dmc(5.6,2.5,['1.4','140','14','0.14'],2),
 wd('A school puts 864 students equally into 36 classes. How many students are in each class?',864,36,'students in each class')],
B:[pick('Find the quotient: 798 ÷ 38','div',['201','21','210','12'],1,divSol(798,38),'Do the D-M-S-B steps in your notebook.',{v:[798,38]}),p10f(0.09,3),dm(6.2,4.4),dx(2700,30),mx(0.3,2.7),dg(613,29),dn(1.2,0.4),
 wm('Each meter of cloth costs 9.5 riyals. How many riyals do 4.2 meters cost?',9.5,4.2,'riyals')],
C:[p10x(0.084,3),dm(0.75,18),dm(8.1,0.37),dd(80,70),dg(961,31),pick('Robo the robot wrote: 1.2 × 0.3 = 3.6. What is the mistake?','dd',['12 × 3 is not 36','The product needs 2 decimal places: 0.36','Robo must divide','There is no mistake'],1,dSol(1.2,0.3),'Count the decimal places in both factors: 1 + 1.'),dmc(2.45,6,['1.47','14.7','147','0.147'],1),
 wm('A runner runs 15.5 km each day. How many kilometers does he run in 12 days?',15.5,12,'km')]}}];
const getQ=k=>SESSIONS[+k[0]-1].models[k[1]];
const KEYS=[].concat(...SESSIONS.map(s=>['A','B','C'].map(m=>s.n+m)));
const THEME={A:{n:'Rocket Mission',e:'🚀',g:'🪐'},B:{n:'Treasure Hunt',e:'⛵',g:'🏝️'},C:{n:'Monster Battle',e:'🧙',g:'👾'}};
/* bonus round while waiting */
function bonusQ(){const R=n=>Math.floor(Math.random()*n),k=R(4),d=()=>(2+R(8))/10;return k==0?p10((11+R(88))/10,1+R(3)):k==1?dn(d(),d()):k==2?dn(d(),2+R(8)):(()=>{const b=(2+R(8))*10,q=(2+R(8))*10;return dz(b*q,b)})()}
if(typeof module!=='undefined')module.exports={SESSIONS,getQ,KEYS,divSteps,SK,bonusQ,R9};
