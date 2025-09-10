const CONFIG={boyfriendName:'Sehaj',petName:'mouse',passcode:'heart'};
const form=document.querySelector('#grievanceForm');
if(form){document.querySelector('#petName').textContent=CONFIG.petName;
document.querySelector('#toName').textContent=CONFIG.boyfriendName;
form.addEventListener('submit',e=>{e.preventDefault();const fd=new FormData(form);
const data={id:crypto.randomUUID(),title:fd.get('title'),name:fd.get('name')||'love',message:fd.get('message'),mood:fd.get('mood'),severity:Number(fd.get('severity')),response:fd.get('response'),createdAt:new Date().toISOString()};
const arr=JSON.parse(localStorage.getItem('grievances')||'[]');arr.unshift(data);localStorage.setItem('grievances',JSON.stringify(arr));
document.querySelector('#who').textContent=data.name;form.classList.add('hidden');document.querySelector('#success').classList.remove('hidden');});
document.querySelector('#another').addEventListener('click',()=>{form.reset();form.classList.remove('hidden');document.querySelector('#success').classList.add('hidden');});}
const unlock=document.querySelector('#unlock');if(unlock){unlock.addEventListener('click',()=>{if(document.querySelector('#passcode').value===CONFIG.passcode){document.querySelector('#gate').classList.add('hidden');document.querySelector('#inbox').classList.remove('hidden');render();}else alert('Wrong passcode 💔');});}
function render(){const wrap=document.querySelector('#items');const arr=JSON.parse(localStorage.getItem('grievances')||'[]');wrap.innerHTML='';if(!arr.length){wrap.innerHTML='<p>No messages yet.</p>';return;}arr.forEach(it=>{wrap.innerHTML+=`<div class="item"><h3>${it.title}</h3><p>${it.message}</p><p>${it.mood} | Severity: ${it.severity} | From: ${it.name} | ${it.response}</p></div>`;});}
