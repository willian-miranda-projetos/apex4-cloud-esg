document.querySelectorAll("a[href^='#']").forEach(a=>a.onclick=e=>{e.preventDefault();document.querySelector(a.getAttribute('href')).scrollIntoView({behavior:'smooth'});});
const nav=document.querySelector('nav');
window.addEventListener('scroll',()=>{if(window.scrollY>50){nav.classList.add('scrolled')}else{nav.classList.remove('scrolled')}});
window.addEventListener('scroll',()=>{document.body.classList.toggle('scrolled',window.scrollY>300);document.querySelectorAll('section').forEach(s=>{const r=s.getBoundingClientRect();if(r.top<window.innerHeight-80){s.style.opacity=1;s.style.transform='translateY(0)';}})});
document.querySelectorAll('section').forEach(s=>{s.style.opacity=0;s.style.transform='translateY(25px)';s.style.transition='all .6s ease';});
