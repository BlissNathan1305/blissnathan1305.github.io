const el = id => document.getElementById(id);
const form = document.querySelector('form'), result = document.querySelector('output');
const startDate = el('start'), endDate = el('finish'), choice = el('choice');
const now = new Date();
if(startDate) startDate.min = new Date(now-now.getTimezoneOffset()*60000).toISOString().slice(0,10);
form.oninput = () => { result.textContent = ''; };
form.onsubmit = e => {
 e.preventDefault();
 let total = 0, summary = '';
 if(!choice){
  const orders = [...form.querySelectorAll('input')].filter(x=>+x.value>0);
  if(!orders.length){result.textContent='Choose at least one dish.';return;}
  summary=orders.map(x=>x.value+' × '+x.dataset.name).join(', ');
  total=orders.reduce((v,x)=>v+x.value*x.dataset.price,0);
 }else{
  summary=choice.selectedOptions[0].text.split(' · ')[0]+' · '+startDate.value;
  total=Number(choice.value);
  if(endDate){
   const nights=(endDate.valueAsNumber-startDate.valueAsNumber)/86400000;
   if(nights<=0){result.textContent='Choose a departure after arrival.';return;}
   total*=nights;
   summary+=' to '+endDate.value+' · '+nights+(nights===1?' night':' nights');
  }else{
   if(+el('guests').value>[60,150,300][choice.selectedIndex]){result.textContent='Choose a larger room for this many guests.';return;}
   summary+=' · '+el('guests').value+' guests';
  }
 }
 result.textContent=summary+' — ₦'+total.toLocaleString('en-NG')+' estimated total. Preview only.';
};
