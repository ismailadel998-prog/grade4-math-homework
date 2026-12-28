/* Grade 5 game: same shared Apps Script backend as Grade 4 (state and results are keyed by class). */
const API='https://script.google.com/macros/s/AKfycbyk-SO-6I2hpPfcOxUOnOz3AAdCr7XUySzKd-MTxNuQvTV7WGZhbdV9ML4m2bQ8oS8L/exec';
async function api(o){const r=await fetch(API,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(o)});return r.json()}

/* Embedded Grade 5 roster (English) so names show even before the Sheet is updated. */
const ROSTER5={"5A": ["Anas Hussein", "Imam Kadi Zadeh", "Amir Sahyouni", "Anas Hozail", "Hussein Zekri", "Hamza Saleh", "Khaled Alkhayat", "Radwan Albusairi", "Saleh Alsahhaf", "Tarek Sedky", "Abdulrahim Nasser", "Abdulmajeed Tanina", "Oday Alsheikh Ali", "Omar Almuqaid", "Omar Almuqaddam", "Karam Abu Nazal", "Karim Abdullah", "Kinan Shayeh", "Mohamed Abu Ayyash", "Mohamed Lalwa", "Moaz Rajab", "Youssef Bashir"], "5B": ["Aws Manasrah", "Eyad Mostafa", "Jalal Sheikh Alturab", "Jawad Ghareeb", "Rashed Abu Adas", "Rayan Ezzeddin", "Rayan Othman", "Zain Yan Li", "Saud Alharthi", "Salim Aljundi", "Sulaiman Asim", "Sanad Almasri", "Abdullah Alasi", "Omar Almadani", "Karim Abu Shaer", "Majduddin Shabraq", "Mohamed Alarab", "Mohamed Abdelqader", "Mamdouh Alotaibi", "Mayar Alshawaf", "Yahya Abdelsalam", "Yahya Abdelrazzaq", "Yazan Alhabian"]};
/* Union of embedded names (first, in roster order) with any extra names from the Sheet/API. */
const mergeNames=(cls,extra)=>{const out=[...(ROSTER5[cls]||[])];(extra||[]).forEach(n=>{if(n&&!out.includes(n))out.push(n)});return out};
const mergeRoster=apiClasses=>({'5A':mergeNames('5A',apiClasses&&apiClasses['5A']),'5B':mergeNames('5B',apiClasses&&apiClasses['5B'])});
