
let calendarMonth;
const calDialog=document.getElementById('calendar-dialog');
function localDateKey(d){return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;}
function openCalendar(){calendarMonth=new Date(chosenDate.getFullYear(),chosenDate.getMonth(),1);drawCalendar();calDialog.showModal();}
function closeCalendar(){calDialog.close();}
function moveMonth(n){calendarMonth.setMonth(calendarMonth.getMonth()+n);drawCalendar();}
function drawCalendar(){const y=calendarMonth.getFullYear(),m=calendarMonth.getMonth();const today=localDateKey(new Date());document.getElementById('calendar-month').textContent=`Tháng ${m+1}, ${y}`;document.getElementById('calendar-prev').disabled=localDateKey(new Date(y,m+1,0))<=today||localDateKey(new Date(y,m,1))<=today;const grid=document.getElementById('calendar-days');grid.innerHTML=['T2','T3','T4','T5','T6','T7','CN'].map(x=>`<span>${x}</span>`).join('');for(let i=0;i<(new Date(y,m,1).getDay()+6)%7;i++)grid.append(document.createElement('span'));for(let day=1;day<=new Date(y,m+1,0).getDate();day++){const key=localDateKey(new Date(y,m,day));const b=document.createElement('button');b.type='button';b.textContent=day;b.disabled=key<today;b.setAttribute('aria-label',`Ngày ${day}/${m+1}/${y}`);b.setAttribute('aria-selected',String(key===localDateKey(chosenDate)));b.onclick=()=>{selectCustomCalendarDate(key);closeCalendar();};grid.append(b);}}
calDialog.addEventListener('click',e=>{if(e.target===calDialog){const r=calDialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeCalendar();}});
