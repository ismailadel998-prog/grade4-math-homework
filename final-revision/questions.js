/* Grade 4 Final Revision LIVE: 4 sessions x 3 models x 8 questions. Answers are computed by code. */
const com=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,',');
const SK={zeros:'Multiply tens',miss:'Missing number',mult:'2-digit × 2-digit',quot:'Find quotients',long:'Long division',word:'Word problems'};
const BL='<span class="bl"></span>';
/* ---- builders ---- */
const z=(a,b)=>({k:'num',s:'zeros',t:`${a} × ${b} = ${BL}`,ans:[a*b],sol:zSol(a,b),hint:`Multiply the basic fact ${a/10} × ${b/10} first. Then put the zeros.`});
function zSol(a,b){const f=(a/10)*(b/10);return [`Basic fact: <b>${a/10} × ${b/10} = ${f}</b>`,`Count the zeros: one in ${a} and one in ${b} → <b>2 zeros</b>`,`Put 2 zeros after ${f} → <b>${com(a*b)}</b>`+(f%10==0?` (${f} already ends in a zero, so keep it!)`:'')]}
const pick=(t,s,opts,i,sol,hint,work)=>({k:'mc',s,t,opts,ans:i,sol,hint,work});
const mf=(a,p,first)=>({k:'num',s:'miss',t:first?`${BL} × ${a} = ${com(p)}`:`${a} × ${BL} = ${com(p)}`,ans:[p/a],sol:[`Missing factor → divide: <b>${com(p)} ÷ ${a}</b>`,`Cross out one zero from each: <b>${com(p/10)} ÷ ${a/10}</b>`,`${com(p/10)} ÷ ${a/10} = <b>${p/a}</b>`,`Check: ${a} × ${p/a} = ${com(p)} ✔`],hint:`Divide: ${com(p)} ÷ ${a}. Cross out one zero from each number first.`});
function dzP(N,d){let x=N,y=d,c=0;while(x%10==0&&y%10==0){x/=10;y/=10;c++}let n=x,k=0;while(n%10==0&&(n/10)%y==0&&n/10>=y){n/=10;k++}return{x,y,c,n,k,f:n/y}}
function dzSol(N,d){const p=dzP(N,d),r=[];if(p.c)r.push(`Cross out one zero from each number: <b>${com(p.x)} ÷ ${p.y}</b>`);r.push(`Basic fact: <b>${p.n} ÷ ${p.y} = ${p.f}</b>`);if(p.k)r.push(`${p.k==1?'One zero is':p.k+' zeros are'} left in ${com(p.x)} → put ${p.k==1?'it':'them'} after ${p.f}`);r.push(`<b>${com(N)} ÷ ${d} = ${com(N/d)}</b>`);return r}
const dz=(N,d)=>({k:'num',s:'quot',t:`${com(N)} ÷ ${d} = ${BL}`,ans:[N/d],sol:dzSol(N,d),hint:`Find the basic fact first: ${dzP(N,d).n} ÷ ${dzP(N,d).y}. Then put the zeros.`});
const mg=(a,b)=>({k:'mul',s:'mult',t:`${a} × ${b}`,a,b,sol:mulSol(a,b),hint:`Row 1: ${a} × ${b%10}. Row 2: placeholder zero, then ${a} × ${Math.floor(b/10)}. Look at the red boxes.`});
function mulSol(a,b){const o=b%10,t=Math.floor(b/10);return [`Multiply by the ones: <b>${a} × ${o} = ${com(a*o)}</b>`,`Write the <b>placeholder zero</b> in the second row`,`Multiply by the tens digit: ${a} × ${t} = ${a*t} → the row is <b>${com(a*t*10)}</b>`,`Add the two rows: ${com(a*o)} + ${com(a*t*10)} = <b>${com(a*b)}</b>`]}
const dg=(N,d)=>({k:'div',s:'long',t:`${com(N)} ÷ ${d}`,N,d,sol:divSol(N,d),hint:'Divide → Multiply → Subtract → Bring down. Look at the red boxes and use the × chart.'});
function divSteps(N,d){const D=String(N).split('').map(Number),st=[];let c=0,on=false;D.forEach((x,i)=>{c=c*10+x;if(!on&&c<d&&i<D.length-1)return;on=true;const q=Math.floor(c/d);st.push({i,c,q,p:q*d,r:c-q*d});c-=q*d});return{D,st,q:Math.floor(N/d),r:N%d}}
function divSol(N,d){const s=divSteps(N,d),o=[];s.st.forEach((x,j)=>{const nx=(x.q+1)*d;o.push(`<b>Divide:</b> ${x.c} ÷ ${d} → choose <b>${x.q}</b> (${x.q} times ${d} is ${x.p}${x.r?`; ${x.q+1} times ${d} is ${nx}, too big`:''}). <b>Subtract:</b> ${x.c} − ${x.p} = ${x.r}.${j<s.st.length-1?` <b>Bring down</b> ${s.D[x.i+1]} → ${s.st[j+1].c}.`:''}`)});o.push(`Answer: <b>${com(s.q)}${s.r?' R '+s.r:''}</b>. Check: (${s.q} × ${d})${s.r?' + '+s.r:''} = ${com(N)} ✔`);return o}
const match=(s,t,pairs,sol)=>({k:'match',s,t,pairs,sol:sol||pairs.map(p=>`${p[0].replace('?','<b>'+p[1]+'</b>')} ${p[0].includes('?')?'':'= <b>'+p[1]+'</b>'}`),hint:'Find the basic fact first, then count the zeros.'});
/* word problem: op, a, b, labels of the answers */
const wp=(t,op,a,b,labs)=>{const m=op=='×',q=m?a*b:Math.floor(a/b),r=m?0:a%b;const zero=m?(a%10==0&&b%10==0):(a%b==0&&dzP(a,b).k>0);
 return{k:'wp',s:'word',t,op,ans:labs.length>1?[q,r]:[q],labs,sol:[m?`Equal groups, we need the total → <b>multiply: ${a} × ${b}</b>`:`Share or group equally → <b>divide: ${com(a)} ÷ ${b}</b>`,...(m?(zero?zSol(a,b):mulSol(a,b)):(zero?dzSol(a,b):divSol(a,b))),labs.map((l,i)=>`<b>${com([q,r][i])}</b> ${l}`).join(' and ')],hint:m?'Do you need the total of equal groups, or do you share equally?':'Is it sharing equally, or finding a total? Then use the steps.'}};
const NOZERO=(who,a,b)=>{const o=b%10,t=Math.floor(b/10);return pick(`${who} solved ${a} × ${b}. Where is the mistake?`,'mult',[`Row 1 is wrong`,`The placeholder zero is missing`,`The two rows are added wrong`,`There is no mistake`],1,[`Row 1 is correct: ${a} × ${o} = ${a*o}`,`Row 2 multiplies by the <b>tens</b>, so it must start with a placeholder zero: <b>${com(a*t*10)}</b>, not ${a*t}`,`Correct answer: ${a*o} + ${com(a*t*10)} = <b>${com(a*b)}</b>`],'Check each row. What do we write first in the second row?',{a,b,r:[a*o,a*t,a*o+a*t]})};

const SESSIONS=[
{n:1,title:'Multiplication',sub:'Multiply tens · missing factors · 2-digit × 2-digit',models:{
A:[z(20,40),z(50,20),match('zeros','Match each multiplication with its product',[['30 × 90','2,700'],['70 × 80','5,600'],['60 × 20','1,200'],['50 × 30','1,500']]),mf(20,1400),mf(80,7200,1),mg(42,13),mg(27,34),
 wp('A shop has 36 boxes of pencils. Each box has 24 pencils. How many pencils are there altogether?','×',36,24,['pencils'])],
B:[pick('70 × 20 = ?','zeros',['140','1,400','14,000','900'],1,zSol(70,20),'7 × 2 = 14. How many zeros do you need?'),z(60,30),mf(50,2500),mf(70,6300,1),NOZERO('Robo the robot',43,12),mg(52,14),mg(38,26),
 wp('A hotel has 17 floors. Each floor has 35 rooms. How many rooms are in the hotel?','×',35,17,['rooms'])],
C:[z(90,90),z(80,20),match('miss','Match each equation with its missing factor',[['30 × ? = 2,700','90'],['70 × ? = 4,900','70'],['50 × ? = 1,000','20'],['60 × ? = 3,000','50']]),mf(20,1200),mg(63,25),mg(47,36),
 pick('Omar reads 20 pages each day for 40 days. Sami reads 30 pages each day for 30 days. Who reads more, and by how many pages?','word',['Omar, by 100 pages','Sami, by 100 pages','Sami, by 10 pages','They read the same'],1,['Omar: 20 × 40 = <b>800</b> pages','Sami: 30 × 30 = <b>900</b> pages','900 − 800 = 100 → <b>Sami, by 100 pages</b>'],'Find the total for Omar, then the total for Sami. Then subtract.'),
 wp('A farmer fills 28 trays with dates. Each tray holds 45 dates. How many dates are there in total?','×',45,28,['dates'])]}},
{n:2,title:'Quotients & Missing Numbers',sub:'Divide with zeros · missing numbers · multiplication review',models:{
A:[dz(240,6),dz(3500,7),match('quot','Match each division with its quotient',[['420 ÷ 7','60'],['4,200 ÷ 7','600'],['270 ÷ 9','30'],['2,700 ÷ 9','300']]),pick('Which basic fact helps you solve 5,600 ÷ 8?','quot',['56 ÷ 7 = 8','56 ÷ 8 = 7','48 ÷ 8 = 6','16 ÷ 8 = 2'],1,dzSol(5600,8),'Look at the non-zero digits of 5,600 and the divisor 8.'),mf(50,1500),dz(7200,80),mg(34,21),
 wp('A hall has 360 chairs in 4 equal rows. How many chairs are in each row?','÷',360,4,['chairs in each row'])],
B:[pick('2,700 ÷ 3 = ?','quot',['9','90','900','9,000'],2,dzSol(2700,3),'27 ÷ 3 = 9. How many zeros are left?'),dz(480,6),dz(2000,4),mf(90,6300,1),dz(4900,70),
 pick('Robo the robot wrote: 3,000 ÷ 5 = 60. Is it correct?','quot',['Yes, it is 60','No, it is 6','No, it is 600','No, it is 6,000'],2,dzSol(3000,5),'The basic fact is 30 ÷ 5 = 6. Count the zeros that are left in 3,000.'),mg(26,43),
 wp('Rakan and 4 of his friends share 450 stickers equally. How many stickers does Rakan get?','÷',450,5,['stickers'])],
C:[dz(630,9),dz(1600,8),match('quot','Match each division with its quotient',[['180 ÷ 2','90'],['1,800 ÷ 2','900'],['160 ÷ 4','40'],['3,200 ÷ 4','800']]),pick(`Which number is missing?<br>5,400 ÷ ${BL} = 600`,'miss',['6','9','60','90'],1,['Think: 54 ÷ <b>?</b> = 6 → 54 ÷ <b>9</b> = 6','5,400 ÷ 9 = 600 ✔','The missing number is <b>9</b>'],'Use the basic fact: 54 ÷ ? = 6.'),mf(30,1800),dz(5600,80),mg(54,32),
 wp('A factory puts 2,800 water bottles equally into 7 trucks. How many bottles go in each truck?','÷',2800,7,['bottles in each truck'])]}},
{n:3,title:'Long Division',sub:'Divide · Multiply · Subtract · Bring down · remainders',models:{
A:[{k:'order',s:'long',t:'Tap the long division steps in the correct order',items:['Divide','Multiply','Subtract','Bring down'],sol:['<b>D</b>ivide → <b>M</b>ultiply → <b>S</b>ubtract → <b>B</b>ring down','Repeat until there are no more digits.'],hint:'Remember D - M - S - B.'},dg(78,6),dg(85,3),dg(372,4),
 pick('What is the <b>remainder</b> of 67 ÷ 5?','long',['1','2','3','7'],1,divSol(67,5),'Divide, then see what is left over.'),
 pick('Robo the robot wrote: 79 ÷ 4 = 18 R 7. What is the mistake?','long',['The remainder 7 is bigger than the divisor 4','The remainder must be 0','Robo must multiply 79 × 4','There is no mistake'],0,['The remainder must always be <b>less than the divisor</b>. 7 is bigger than 4, so we can divide again.',...divSol(79,4)],'What is the rule for the remainder and the divisor?'),dg(527,6),
 wp('Maryam shares 170 beads equally among 8 friends. How many beads does each friend get, and how many are left over?','÷',170,8,['beads each','left over'])],
B:[dg(72,3),dg(95,4),pick('When you divide by 7, what is the <b>biggest</b> remainder you can have?','long',['1','6','7','8'],1,['The remainder must be less than the divisor.','The biggest number less than 7 is <b>6</b>'],'The remainder is always less than the divisor.'),dg(425,5),
 pick('Quotient 14, divisor 6, remainder 3. What is the <b>dividend</b>?','long',['23','84','87','90'],2,['Check rule: (quotient × divisor) + remainder','(14 × 6) + 3 = 84 + 3 = <b>87</b>'],'Use (quotient × divisor) + remainder.'),dg(859,7),dz(3200,4),
 wp('A bakery packs 75 cupcakes equally into 5 boxes. How many cupcakes are in each box?','÷',75,5,['cupcakes in each box'])],
C:[dg(98,7),dg(69,4),pick('250 ÷ 6: what do you divide <b>first</b>?','long',['2 ÷ 6','25 ÷ 6','50 ÷ 6','0 ÷ 6'],1,['2 is smaller than 6, so we cannot start with 2.','Take two digits: <b>25 ÷ 6</b>. The first quotient digit goes above the 5.'],'Is 2 big enough to divide by 6?'),dg(296,8),
 pick('Find the quotient and remainder: 187 ÷ 5','long',['37 R 2','36 R 7','37 R 1','38 R 2'],0,divSol(187,5),'Do the D-M-S-B steps in your notebook.'),
 pick('Robo the robot wrote: 81 ÷ 3 = 2 R 2. What did it forget?','long',['To multiply','To bring down the 1','To subtract','Nothing, it is correct'],1,['8 ÷ 3 → 2, 2 times 3 is 6, 8 − 6 = 2. Then Robo stopped!','Robo must <b>bring down the 1</b> → 21 ÷ 3 = 7','81 ÷ 3 = <b>27</b>'],'81 has two digits. Did Robo use both?'),dg(644,3),
 wp('A farm packs 467 eggs into boxes of 6. How many full boxes are there, and how many eggs remain?','÷',467,6,['full boxes','eggs remain'])]}},
{n:4,title:'Final Exam Mix',sub:'All the ideas together, like the real exam',models:{
A:[z(70,70),mf(20,1000),mg(46,23),dz(3500,5),dg(258,6),pick('29 × 16 = ?','mult',['203','454','464','474'],2,mulSol(29,16),'Use the standard steps in your notebook.'),pick('What is the <b>remainder</b> of 83 ÷ 6?','long',['3','4','5','6'],2,divSol(83,6),'Do the D-M-S-B steps, then see what is left.'),
 wp('A supermarket has 35 boxes of juice. Each box has 24 bottles. How many bottles are there altogether?','×',35,24,['bottles'])],
B:[z(90,80),dz(4500,90),mg(58,17),mf(40,1600,1),dg(79,3),match('quot','Match each question with its answer',[['60 × 40','2,400'],['1,200 ÷ 2','600'],['13 × 11','143'],['75 ÷ 5','15']]),pick('Find the quotient and remainder: 317 ÷ 4','long',['78 R 5','79 R 1','79 R 3','80 R 1'],1,divSol(317,4),'The remainder must be less than 4.'),
 wp('A library puts 438 books equally on 6 shelves. How many books are on each shelf?','÷',438,6,['books on each shelf'])],
C:[dz(2800,4),mf(80,1600),mg(73,28),pick('Which basic fact helps you solve 4,200 ÷ 6?','quot',['42 ÷ 7 = 6','42 ÷ 6 = 7','24 ÷ 6 = 4','36 ÷ 6 = 6'],1,dzSol(4200,6),'Look at the non-zero digits of 4,200 and the divisor 6.'),dg(593,7),NOZERO('Robo the robot',64,21),pick('What is the <b>remainder</b> of 139 ÷ 5?','long',['1','2','3','4'],3,divSol(139,5),'Do the D-M-S-B steps, then see what is left.'),
 wp('250 students go on a trip. Each van takes 8 students. How many full vans are there, and how many students are left?','÷',250,8,['full vans','students left'])]}}];
const getQ=k=>SESSIONS[+k[0]-1].models[k[1]];
const KEYS=[].concat(...SESSIONS.map(s=>['A','B','C'].map(m=>s.n+m)));
const THEME={A:{n:'Rocket Mission',e:'🚀',g:'🪐'},B:{n:'Treasure Hunt',e:'⛵',g:'🏝️'},C:{n:'Monster Battle',e:'🧙',g:'👾'}};
if(typeof module!=='undefined')module.exports={SESSIONS,getQ,KEYS,divSteps,SK};
