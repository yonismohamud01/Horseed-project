const menu=document.getElementById('menu'),nav=document.getElementById('nav');
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'CLOSE':'MENU'});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='MENU'}));
document.getElementById('year').textContent=new Date().getFullYear();
const toast=document.getElementById('toast');let toastTimer;
function notify(msg){toast.textContent=msg;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),5200)}
const today=new Date();const localToday=new Date(today.getTime()-today.getTimezoneOffset()*60000).toISOString().slice(0,10);
const ci=document.getElementById('checkin'),co=document.getElementById('checkout');ci.min=localToday;co.min=localToday;
ci.addEventListener('change',()=>{co.min=ci.value||localToday;if(co.value&&co.value<=ci.value)co.value=''});
document.getElementById('bookingForm').addEventListener('submit',e=>{e.preventDefault();if(!ci.value||!co.value){notify('Please select both check-in and check-out dates.');return}if(ci.value<localToday||co.value<=ci.value){notify('Please choose a valid date range. Check-out must be after check-in.');return}notify('Your dates look good. Live room availability is not connected in this preview yet.')});
document.getElementById('contactForm').addEventListener('submit',e=>{e.preventDefault();if(!e.currentTarget.reportValidity())return;notify('Your enquiry is ready, but this preview cannot send it. Connect the hotel’s email or form service before launch.')});
const sections=[...document.querySelectorAll('main section[id]')];const links=[...nav.querySelectorAll('a')];if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){links.forEach(link=>link.classList.toggle('active',link.getAttribute('href')==='#'+entry.target.id))}})},{rootMargin:'-35% 0px -55% 0px'});sections.forEach(section=>observer.observe(section))}
