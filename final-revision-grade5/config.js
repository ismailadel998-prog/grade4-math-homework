const API='https://script.google.com/macros/s/AKfycbxfOoRsviGJ4bNNsRc1nGhXAxdHKv42J7RcVpBdtz_G-JxN3ZdHeZiZ534c4ybG2YDW/exec';
async function api(o){const r=await fetch(API,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(o)});return r.json()}
