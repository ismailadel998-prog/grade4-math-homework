const API='https://script.google.com/macros/s/AKfycbyk-SO-6I2hpPfcOxUOnOz3AAdCr7XUySzKd-MTxNuQvTV7WGZhbdV9ML4m2bQ8oS8L/exec';
async function api(o){const r=await fetch(API,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(o)});return r.json()}
