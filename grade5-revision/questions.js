/* Grade 5 Final Revision LIVE: 2 sessions x 3 models x 8 questions.
   Session 1 = Lesson 5-5 Divide Two-Digit Divisors. Session 2 = Mixed Review.
   Answers are computed by code. */
const com=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,',');
const fd=n=>String(Math.round(n*10000)/10000); /* decimal, trimmed: 0.4200 -> 0.42 */
const SK={div2:'÷ 2-digit',rem:'Remainders',word:'Word problems',pow10:'× 10 / 100',decw:'Decimal × whole',decd:'Decimal × decimal',zeros:'Divide with zeros'};
const BL='<span class="bl"></span>';
/* ---- builders ---- */
const pick=(t,s,opts,i,sol,hint,work)=>({k:'mc',s,t,opts,ans:i,sol,hint,work});
const num=(t,s,ans,sol,hint)=>({k:'num',s,t,ans:[ans],sol,hint});
/* long division, any divisor (here: two-digit). Steps generic. */
function divSteps(N,d){const D=String(N).split('').map(Number),st=[];let c=0,on=false;D.forEach((x,i)=>{c=c*10+x;if(!on&&c<d&&i<D.length-1)return;on=true;const q=Math.floor(c/d);st.push({i,c,q,p:q*d,r:c-q*d});c-=q*d});return{D,st,q:Math.floor(N/d),r:N%d}}
function divSol(N,d){const s=divSteps(N,d),o=[`Estimate first: ${d} is close to ${Math.round(d/10)*10}. Use the × chart of ${d} to choose each digit.`];
 s.st.forEach((x,j)=>{const nx=(x.q+1)*d;o.push(`<b>Divide:</b> ${x.c} ÷ ${d} → choose <b>${x.q}</b> (${x.q} times ${d} is ${x.p}${x.r?`; ${x.q+1} times ${d} is ${nx}, too big`:''}). <b>Subtract:</b> ${x.c} − ${x.p} = ${x.r}.${j<s.st.length-1?` <b>Bring down</b> ${s.D[x.i+1]} → ${s.st[j+1].c}.`:''}`)});
 o.push(`Answer: <b>${com(s.q)}${s.r?' R '+s.r:''}</b>${s.r?` (remainder ${s.r} is less than the divisor ${d} ✔)`:''}. Check: (${s.q} × ${d})${s.r?' + '+s.r:''} = ${com(N)} ✔`);return o}
const dg=(N,d,s)=>({k:'div',s:s||(N%d?'rem':'div2'),t:`${com(N)} ÷ ${d}`,N,d,sol:divSol(N,d),hint:`Estimate with ${Math.round(d/10)*10}, then use the × chart of ${d}. Divide → Multiply → Subtract → Bring down.`});
/* divide numbers with zeros, e.g. 49,000 ÷ 70 (lesson 5-1) */
function dzP(N,d){let x=N,y=d,c=0;while(x%10==0&&y%10==0){x/=10;y/=10;c++}let n=x,k=0;while(n%10==0&&(n/10)%y==0&&n/10>=y){n/=10;k++}return{x,y,c,n,k,f:n/y}}
function dzSol(N,d){const p=dzP(N,d),r=[];if(p.c)r.push(`Cross out one zero from each number: <b>${com(p.x)} ÷ ${p.y}</b>`);r.push(`Basic fact: <b>${p.n} ÷ ${p.y} = ${p.f}</b>`);if(p.k)r.push(`${p.k==1?'One zero is':p.k+' zeros are'} left in ${com(p.x)} → put ${p.k==1?'it':'them'} after ${p.f}`);r.push(`<b>${com(N)} ÷ ${d} = ${com(N/d)}</b>`);return r}
const dz=(N,d)=>num(`${com(N)} ÷ ${d} = ${BL}`,'zeros',N/d,dzSol(N,d),`Find the basic fact first: ${dzP(N,d).n} ÷ ${dzP(N,d).y}. Then put the zeros.`);
/* decimals x powers of 10 (lesson 4-1) */
const dp=x=>(String(x).split('.')[1]||'').length;
function p10Sol(x,p){const z=String(p).length-1;return [`Multiplying by ${com(p)} moves the decimal point <b>${z} place${z>1?'s':''} to the right</b>`,`${fd(x)} → <b>${fd(x*p)}</b>`,`Check the size: ${fd(x)} × ${com(p)} must be about ${fd(Math.round(x)*p)} ✔`]}
const p10=(x,p)=>num(`${fd(x)} × ${com(p)} = ${BL}`,'pow10',x*p,p10Sol(x,p),`Move the decimal point ${String(p).length-1} place(s) to the right. Add zeros if you need them.`);
const p10miss=(x,p)=>num(`${BL} × ${com(p)} = ${fd(x*p)}`,'pow10',x,[`Work backwards: ${fd(x*p)} ÷ ${com(p)}`,`Move the decimal point <b>${String(p).length-1} place(s) to the left</b>`,`${fd(x*p)} → <b>${fd(x)}</b>. Check: ${fd(x)} × ${com(p)} = ${fd(x*p)} ✔`],`Divide by ${com(p)}: move the decimal point to the left.`);
/* decimal x whole number (lesson 4-4) */
function decwSol(x,w){const s=Math.round(x*Math.pow(10,dp(x)));return [`Ignore the decimal point: <b>${s} × ${w} = ${com(s*w)}</b>`,`${fd(x)} has <b>${dp(x)} decimal place${dp(x)>1?'s':''}</b>, so the answer has ${dp(x)} decimal place${dp(x)>1?'s':''}`,`Put the decimal point back: <b>${fd(x*w)}</b>`]}
const decw=(x,w)=>num(`${fd(x)} × ${w} = ${BL}`,'decw',x*w,decwSol(x,w),`Multiply ${Math.round(x*Math.pow(10,dp(x)))} × ${w} first. Then put the decimal point back (${dp(x)} decimal place${dp(x)>1?'s':''}).`);
/* multiply decimals, standard way, hundredths and zeros (lessons 4-6, 4-7) */
function decdSol(x,y){const a=Math.round(x*Math.pow(10,dp(x))),b=Math.round(y*Math.pow(10,dp(y))),t=dp(x)+dp(y);
 return [`Ignore the decimal points: <b>${a} × ${b} = ${com(a*b)}</b>`,`Count the decimal places: ${dp(x)} + ${dp(y)} = <b>${t}</b>`,`Put the decimal point ${t} places from the right: <b>${fd(x*y)}</b>`]}
const decd=(x,y)=>num(`${fd(x)} × ${fd(y)} = ${BL}`,'decd',x*y,decdSol(x,y),`Multiply ${Math.round(x*Math.pow(10,dp(x)))} × ${Math.round(y*Math.pow(10,dp(y)))} first. Then count the decimal places: ${dp(x)} + ${dp(y)} = ${dp(x)+dp(y)}.`);
const match=(s,t,pairs,sol)=>({k:'match',s,t,pairs,sol:sol||pairs.map(p=>`${p[0].replace('?','<b>'+p[1]+'</b>')} ${p[0].includes('?')?'':'= <b>'+p[1]+'</b>'}`),hint:'Solve each card in your notebook first, then match.'});
/* word problem, integer answers: op, a, b, labels of the answers */
const wp=(t,op,a,b,labs)=>{const m=op=='×',q=m?a*b:Math.floor(a/b),r=m?0:a%b;const zero=!m&&a%b==0&&dzP(a,b).k>0;
 return{k:'wp',s:'word',t,op,ans:labs.length>1?[q,r]:[q],labs,sol:[m?`Equal groups, we need the total → <b>multiply: ${com(a)} × ${b}</b>`:`Share or group equally → <b>divide: ${com(a)} ÷ ${b}</b>`,...(zero?dzSol(a,b):divSol(a,b)),labs.map((l,i)=>`<b>${com([q,r][i])}</b> ${l}`).join(' and ')],hint:m?'Do you need the total of equal groups, or do you share equally?':'Is it sharing equally, or finding a total? Then use the steps.'}};
/* custom word problem (round up, decimals): ans and sol given */
const wpC=(t,op,ans,labs,sol,hint)=>({k:'wp',s:'word',t,op,ans,labs,sol,hint:hint||'Read carefully: what does the question ask for at the end?'});

const SESSIONS=[
{n:1,title:'Lesson 5-5: Divide by Two-Digit Numbers',sub:'Standard way · Divide · Multiply · Subtract · Bring down',models:{
A:[{k:'order',s:'div2',t:'Tap the long division steps in the correct order',items:['Divide','Multiply','Subtract','Bring down'],sol:['<b>D</b>ivide → <b>M</b>ultiply → <b>S</b>ubtract → <b>B</b>ring down','Repeat until there are no more digits. The remainder must be less than the divisor.'],hint:'Remember D - M - S - B.'},
 dg(693,21),dg(816,24),
 pick('What is the best <b>estimate</b> for 612 ÷ 29?','div2',['2','20','30','200'],1,['Round both numbers to friendly numbers: 612 → <b>600</b>, 29 → <b>30</b>','600 ÷ 30 = <b>20</b>','So 612 ÷ 29 is about <b>20</b> (the exact answer is 21 R 3)'],'Round 612 and 29 to friendly numbers, then divide.'),
 dg(875,25),dg(741,19),
 num(`936 ÷ 26 = ${BL}`,'div2',36,divSol(936,26),'Use the × chart of 26 in your notebook: 26, 52, 78, 104…'),
 wp('A factory packs 672 pens equally into 28 boxes. How many pens are in each box?','÷',672,28,['pens in each box'])],
B:[dg(845,27),
 pick('What is the <b>remainder</b> of 659 ÷ 24?','rem',['9','11','13','21'],1,divSol(659,24),'Divide first, then see what is left over. The remainder must be less than 24.'),
 dg(923,36),
 pick('When you divide by 24, what is the <b>biggest</b> remainder you can have?','rem',['1','12','23','24'],2,['The remainder must always be <b>less than the divisor</b>.','The biggest number less than 24 is <b>23</b>'],'The remainder is always less than the divisor.'),
 wp('725 stickers are shared equally among 28 students. How many stickers does each student get, and how many are left over?','÷',725,28,['stickers each','left over']),
 dg(664,19),
 pick('Robo the robot wrote: 758 ÷ 26 = 28 R 30. What is the mistake?','rem',['The remainder 30 is bigger than the divisor 26','The remainder must be 0','Robo must multiply 758 × 26','There is no mistake'],0,['The remainder must always be <b>less than the divisor</b>. 30 is bigger than 26, so we can divide one more time.',...divSol(758,26)],'What is the rule for the remainder and the divisor?'),
 wp('A farm packs 950 eggs into boxes of 24. How many full boxes are there, and how many eggs remain?','÷',950,24,['full boxes','eggs remain'])],
C:[dg(989,43),
 pick('Find the quotient and remainder: 876 ÷ 34','rem',['24 R 30','25 R 16','25 R 26','26 R 8'],2,divSol(876,34),'Do the D-M-S-B steps in your notebook. The remainder must be less than 34.'),
 dg(1248,26),
 pick(`Which number is missing?<br>936 ÷ ${BL} = 24`,'div2',['26','36','39','42'],2,['Missing divisor → divide: <b>936 ÷ 24</b>',...divSol(936,24).slice(1,-1),'936 ÷ 24 = 39, so the missing number is <b>39</b>. Check: 39 × 24 = 936 ✔'],'Divide 936 by 24 to find the missing number.'),
 dg(1047,45),
 wpC('925 students go on a trip. Each bus takes 38 students. How many buses are needed so that <b>every</b> student can go?','÷',[25],['buses needed'],
   ['Share equally → <b>divide: 925 ÷ 38</b>',...divSol(925,38),'24 full buses take 912 students, and <b>13 students are left</b>','Those 13 students still need a bus → 24 + 1 = <b>25 buses</b>'],
   'Divide first. Then think: what happens to the students who are left over?'),
 pick('Which answer is correct for 738 ÷ 18?','div2',['40 R 18','41 R 2','39','41'],3,divSol(738,18),'A remainder of 18 is impossible when the divisor is 18. Check with multiplication.'),
 wp('28 tickets to a show cost 952 SAR altogether. How much does one ticket cost?','÷',952,28,['SAR for one ticket'])]}},
{n:2,title:'Mixed Review',sub:'Decimals · powers of 10 · divide with zeros · lesson 5-5',models:{
A:[pick('3.47 × 100 = ?','pow10',['34.7','347','3,470','0.347'],1,p10Sol(3.47,100),'Move the decimal point 2 places to the right.'),
 pick('4.6 × 7 = ?','decw',['28.2','30.2','32.2','322'],2,decwSol(4.6,7),'46 × 7 first. Then put the decimal point back.'),
 pick('0.8 × 0.6 = ?','decd',['4.8','0.048','48','0.48'],3,decdSol(0.8,0.6),'8 × 6 = 48. Count the decimal places: 1 + 1 = 2.'),
 pick('48,000 ÷ 60 = ?','zeros',['80','800','8,000','8'],1,dzSol(48000,60),'Cross out one zero from each number first.'),
 pick('884 ÷ 26 = ?','div2',['32','34','36','24'],1,divSol(884,26),'Use the × chart of 26 in your notebook.'),
 pick(`Which number is missing?<br>${BL} × 10 = 52.5`,'pow10',['525','52.5','5.25','0.525'],2,p10miss(5.25,10).sol,'Work backwards: divide 52.5 by 10.'),
 pick('0.04 × 0.5 = ?','decd',['0.2','0.02','0.002','2'],1,decdSol(0.04,0.5),'4 × 5 = 20. Count the decimal places: 2 + 1 = 3.'),
 pick('A shop sells 6 bags of rice. Each bag weighs 2.75 kg. How many kilograms is that altogether?','word',['12.5 kg','15.5 kg','16.5 kg','165 kg'],2,['Equal groups → <b>multiply: 2.75 × 6</b>',...decwSol(2.75,6),'Altogether: <b>16.5 kg</b>'],'Multiply 275 × 6 first. Then put the decimal point back (2 decimal places).')],
B:[p10(6.8,100),decw(3.25,4),dz(3600,40),decd(1.4,0.3),
 num(`912 ÷ 24 = ${BL}`,'div2',38,divSol(912,24),'Use the × chart of 24 in your notebook.'),
 match('decd','Match each question with its answer',[['0.5 × 0.4','0.2'],['2.3 × 10','23'],['450 ÷ 50','9'],['7.2 × 3','21.6']],
   ['0.5 × 0.4: 5 × 4 = 20, two decimal places → <b>0.2</b>','2.3 × 10: move the point one place right → <b>23</b>','450 ÷ 50: cross out one zero from each → 45 ÷ 5 = <b>9</b>','7.2 × 3: 72 × 3 = 216, one decimal place → <b>21.6</b>']),
 p10(0.93,1000),
 wp('A factory puts 2,800 water bottles equally into 40 crates. How many bottles go in each crate?','÷',2800,40,['bottles in each crate'])],
C:[dg(1176,28),decd(2.45,0.6),
 pick('Robo the robot wrote: 0.7 × 0.8 = 5.6. What is the mistake?','decd',['7 × 8 is not 56','The decimal point is in the wrong place','Robo must add, not multiply','There is no mistake'],1,[...decdSol(0.7,0.8),'0.7 × 0.8 is less than 1, so 5.6 is far too big. The answer is <b>0.56</b>'],'7 × 8 = 56 is right. Count the decimal places: 1 + 1 = 2.'),
 dz(72000,90),
 wp('845 students travel in vans. Each van takes 32 students. How many full vans are there, and how many students are left?','÷',845,32,['full vans','students left']),
 decw(12.5,8),dg(967,38),
 wpC('15 notebooks cost 4.8 SAR each. How much do they cost altogether?','×',[72],['SAR altogether'],
   ['Equal groups → <b>multiply: 4.8 × 15</b>','Ignore the decimal point: <b>48 × 15 = 720</b>','4.8 has <b>1 decimal place</b>, so the answer has 1 decimal place: 72.0','Altogether: <b>72 SAR</b>'],
   'Multiply 48 × 15 first. Then put the decimal point back (1 decimal place).')]}}];
const getQ=k=>SESSIONS[+k[0]-1].models[k[1]];
const KEYS=[].concat(...SESSIONS.map(s=>['A','B','C'].map(m=>s.n+m)));
const THEME={'1A':{n:'Rocket Mission',e:'🚀',g:'🪐',rot:1},'1B':{n:'Treasure Hunt',e:'⛵',g:'🏝️',flip:1},'1C':{n:'Monster Battle',e:'🧙',g:'👾'},
 '2A':{n:'Galaxy Quest',e:'🛸',g:'🌠'},'2B':{n:'Ocean Dive',e:'🤿',g:'🪸',flip:1},'2C':{n:'Castle Siege',e:'🛡️',g:'🏰'}};
/* bonus round while waiting: fresh quick questions */
function bonusQ(){const R=n=>Math.floor(Math.random()*n),k=R(4);
 if(k==0)return p10((11+R(89))/10,[10,100,1000][R(3)]);
 if(k==1)return decw((11+R(89))/10,3+R(7));
 if(k==2){const d=12+R(30),q=12+R(30);return num(`${com(d*q)} ÷ ${d} = ${BL}`,'div2',q,divSol(d*q,d),'Use the × chart in your notebook.')}
 const d=[20,30,40,50,60,70,80,90][R(8)],q=(2+R(8))*100;return dz(d*q,d)}
if(typeof module!=='undefined')module.exports={SESSIONS,getQ,KEYS,divSteps,SK,THEME,bonusQ,fd};
