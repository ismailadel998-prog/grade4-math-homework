/* Final Revision LIVE - Google Sheet database (shared by Grade 4 and Grade 5 games;
   state and results are keyed by class, so 5A/5B never clash with 4A/4B).
   For Grade 5: add 5A/5B names to the Students tab. No other change needed;
   session keys 1A-2C are accepted by the [1-4] pattern below.
   Tabs: Students (A class, B name), Results, Settings (B1 = teacher PIN). Run setup() once. */
var HEAD=['Key','Last update','Class','Student','Session','Model','Score','Out of','Correct','Answered','Minutes','Finished','Q1','Q2','Q3','Q4','Q5','Q6','Q7','Q8','Bonus','Data'];
var ROSTER={}; /* {'5A':['Name',...]} used by setup() only; the Students tab is the real list */
var PIN='';
function ss(){return SpreadsheetApp.getActiveSpreadsheet()}
function setup(){
  var s=ss(),r=s.getSheetByName('Results')||s.insertSheet('Results');
  r.getRange(1,1,1,HEAD.length).setValues([HEAD]).setFontWeight('bold').setBackground('#1d3461').setFontColor('#ffffff');r.setFrozenRows(1);r.hideColumns(1);r.hideColumns(22);
  var t=s.getSheetByName('Students')||s.insertSheet('Students');
  if(t.getLastRow()<2){var v=[['Class','Student']];for(var c in ROSTER)ROSTER[c].forEach(function(n){v.push([c,n])});t.getRange(1,1,v.length,2).setValues(v);t.getRange(1,1,1,2).setFontWeight('bold').setBackground('#1d3461').setFontColor('#ffffff');t.setFrozenRows(1)}
  var p=s.getSheetByName('Settings')||s.insertSheet('Settings');
  if(!p.getRange('B1').getValue())p.getRange('A1:B1').setValues([['Teacher PIN',PIN]]);
  var x=s.getSheetByName('Sheet1');if(x&&s.getSheets().length>1)s.deleteSheet(x);
}
function cached(k,sec,f){var c=CacheService.getScriptCache(),v=c.get(k);if(v)return JSON.parse(v);v=f();c.put(k,JSON.stringify(v),sec);return v}
function roster(){return cached('roster',60,function(){var o={};ss().getSheetByName('Students').getDataRange().getDisplayValues().slice(1).forEach(function(r){if(r[0]&&r[1])(o[r[0]]=o[r[0]]||[]).push(r[1])});return o})}
function pinOk(p){return String(p||'')===cached('pin',60,function(){return String(ss().getSheetByName('Settings').getRange('B1').getDisplayValue())})&&!!p}
function state(c){return cached('st|'+c,300,function(){return JSON.parse(PropertiesService.getScriptProperties().getProperty('st|'+c)||'{}')})}
function setState(c,o){PropertiesService.getScriptProperties().setProperty('st|'+c,JSON.stringify(o));CacheService.getScriptCache().put('st|'+c,JSON.stringify(o),300)}
function out(o){o.now=Date.now();return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON)}
function doGet(){return out({ok:true,app:'Final Revision LIVE (Grade 4 + Grade 5)'})}
function int(x,m){x=Math.floor(Number(x));return x>0?Math.min(x,m):0}
function find(sh,key){var n=sh.getLastRow();if(n<2)return 0;var v=sh.getRange(2,1,n-1,1).getValues();for(var i=0;i<v.length;i++)if(v[i][0]===key)return i+2;return 0}
function doPost(e){try{
  if(!ss().getSheetByName('Settings'))setup();
  var d=JSON.parse(e.postData.contents),a=d.action;
  if(a==='roster')return out({ok:true,classes:roster()});
  if(a==='sync'){
    var R=roster();if(!R[d.c]||R[d.c].indexOf(d.n)<0)return out({ok:false,err:'name'});
    CacheService.getScriptCache().put('on|'+d.c+'|'+d.n,String(Date.now()),120);
    var st=state(d.c),sh,res={ok:true,st:st};
    if(d.load&&/^[1-4][ABC]$/.test(d.load)){sh=ss().getSheetByName('Results');var f=find(sh,d.load+'|'+d.c+'|'+d.n);if(f)res.data=JSON.parse(sh.getRange(f,22).getValue()||'null')}
    if(d.row&&/^[1-4][ABC]$/.test(d.k)){res.saved=save(d);}
    return out(res)}
  if(!pinOk(d.pin))return out({ok:false,err:'pin'});
  if(a==='open'){if(!/^[1-4][ABC]$/.test(d.k))return out({ok:false});setState(d.c,{k:d.k,end:Date.now()+int(d.mins,60)*60000});return out({ok:true,st:state(d.c)})}
  if(a==='add'){var s=state(d.c);if(s.k){s.end=Math.max(s.end,Date.now())+int(d.mins,30)*60000;setState(d.c,s)}return out({ok:true,st:s})}
  if(a==='stop'){setState(d.c,{});return out({ok:true,st:{}})}
  if(a==='board'){
    var ro=roster(),names=ro[d.c]||[],ks=names.map(function(n){return 'on|'+d.c+'|'+n}),on=CacheService.getScriptCache().getAll(ks),o={};
    names.forEach(function(n){var t=on['on|'+d.c+'|'+n];if(t)o[n]=Number(t)});
    var rows=ss().getSheetByName('Results').getDataRange().getValues().slice(1).filter(function(r){return r[2]===d.c}).map(function(r){return{k:String(r[4])+r[5],n:r[3],sc:r[6],cor:r[8],an:r[9],min:r[10],fin:r[11]==='Yes',bon:r[20],a:(JSON.parse(r[21]||'{}').a)||[]}});
    return out({ok:true,st:state(d.c),classes:Object.keys(ro),names:names,on:o,rows:rows})}
  return out({ok:false})
 }catch(x){return out({ok:false,err:String(x)})}}
function save(d){
  var key=d.k+'|'+d.c+'|'+d.n,q=(d.row.a||[]).slice(0,8).map(function(x){return{s:int(x&&x.s,3),w:String((x&&x.w)||'').slice(0,30)}});while(q.length<8)q.push({s:0,w:''});
  var cor=0,an=0,sc=0;q.forEach(function(x){if(x.s){an++;if(x.s<3){cor++;sc+=x.s===1?10:5}}});
  var mk=['','✓','✓ (2nd try)','✗'],v=[key,new Date(),d.c,d.n,Number(d.k[0]),d.k[1],sc,80,cor,an,Math.round(int(d.row.sec,7200)/6)/10,an===8?'Yes':'']
    .concat(q.map(function(x){return mk[x.s]}),[int(d.row.b,999),JSON.stringify({a:q,sec:int(d.row.sec,7200),b:int(d.row.b,999)})]);
  var sh=ss().getSheetByName('Results'),r=find(sh,key);
  if(!r){var L=LockService.getScriptLock();L.waitLock(20000);try{r=find(sh,key);if(!r){sh.appendRow(v);SpreadsheetApp.flush();return true}}finally{L.releaseLock()}}
  sh.getRange(r,1,1,v.length).setValues([v]);return true}
