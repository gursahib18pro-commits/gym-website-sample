// MOBILE NAVIGATION
const menu=document.querySelector('.menu');
const links=document.querySelector('.navlinks');
if(menu&&links){
 menu.addEventListener('click',()=>{
  const open=links.classList.toggle('open');
  menu.textContent=open?'CLOSE':'MENU';
  menu.setAttribute('aria-expanded',String(open));
 });
 links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
  links.classList.remove('open');menu.textContent='MENU';menu.setAttribute('aria-expanded','false');
 }));
}
// ACTIVE NAVIGATION
const currentPage=location.pathname.split('/').pop()||'index.html';
document.querySelectorAll('.navlinks a').forEach(a=>{
 if(a.getAttribute('href')===currentPage)a.setAttribute('aria-current','page');
});
// THEME WITH PERSISTENCE
const theme=document.querySelector('.theme');
const savedTheme=localStorage.getItem('muscle-touch-theme');
if(savedTheme==='light')document.body.classList.add('light');
if(theme){
 theme.textContent=document.body.classList.contains('light')?'DARK':'LIGHT';
 theme.addEventListener('click',()=>{
  document.body.classList.toggle('light');
  const light=document.body.classList.contains('light');
  theme.textContent=light?'DARK':'LIGHT';
  localStorage.setItem('muscle-touch-theme',light?'light':'dark');
 });
}
// SCROLL PROGRESS + REVEALS
const progress=document.querySelector('.scroll-progress');
const updateProgress=()=>{
 if(!progress)return;
 const max=document.documentElement.scrollHeight-window.innerHeight;
 progress.style.width=(max>0?(window.scrollY/max)*100:0)+'%';
};
window.addEventListener('scroll',updateProgress,{passive:true});updateProgress();
const revealItems=document.querySelectorAll('.reveal');
if('IntersectionObserver'in window){
 const obs=new IntersectionObserver(entries=>entries.forEach(e=>{
  if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target);}
 }),{threshold:.12});
 revealItems.forEach(el=>obs.observe(el));
}else revealItems.forEach(el=>el.classList.add('visible'));
// FAQ ACCORDION
document.querySelectorAll('.faq-q').forEach(q=>q.addEventListener('click',()=>{
 const item=q.parentElement,open=item.classList.toggle('open');
 q.setAttribute('aria-expanded',String(open));
 const symbol=q.querySelector('span');if(symbol)symbol.textContent=open?'−':'+';
}));
// GALLERY LIGHTBOX
document.querySelectorAll('[data-lightbox]').forEach(btn=>btn.addEventListener('click',()=>{
 const box=document.querySelector('.lightbox');if(!box)return;
 box.querySelector('img').src=btn.querySelector('img').src;
 box.classList.add('show');document.body.style.overflow='hidden';
}));
const lightbox=document.querySelector('.lightbox');
if(lightbox){
 const close=()=>{lightbox.classList.remove('show');document.body.style.overflow='';};
 lightbox.addEventListener('click',e=>{if(e.target===lightbox||e.target.tagName==='BUTTON')close();});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&lightbox.classList.contains('show'))close();});
}
// REVIEW CAROUSEL
const reviewCards=[...document.querySelectorAll('.review-card')];
const reviewDots=[...document.querySelectorAll('.review-dots button')];
let reviewIndex=0;
const showReview=index=>{
 if(!reviewCards.length)return;
 reviewIndex=(index+reviewCards.length)%reviewCards.length;
 reviewCards.forEach((card,i)=>card.classList.toggle('active',i===reviewIndex));
 reviewDots.forEach((dot,i)=>dot.classList.toggle('active',i===reviewIndex));
};
document.querySelector('.review-prev')?.addEventListener('click',()=>showReview(reviewIndex-1));
document.querySelector('.review-next')?.addEventListener('click',()=>showReview(reviewIndex+1));
reviewDots.forEach((dot,i)=>dot.addEventListener('click',()=>showReview(i)));
// WHATSAPP ENQUIRY — set the owner's verified number before launch.
const form=document.querySelector('#enquiryForm');
if(form){
 form.addEventListener('submit',e=>{
  e.preventDefault();
  const name=document.querySelector('#name')?.value.trim()||'';
  const phone=document.querySelector('#phone')?.value.trim()||'';
  const interest=document.querySelector('#interest')?.value||'';
  const message=document.querySelector('#message')?.value.trim()||'';
  const whatsappNumber='OWNER_WHATSAPP_NUMBER';
  if(!/^\d{10,15}$/.test(whatsappNumber)){
   alert('This demo needs the gym owner’s verified WhatsApp number before enquiries can be sent.');
   return;
  }
  const body='Hello Muscle Touch Health Club!\n\nName: '+name+'\nPhone: '+phone+'\nInterest: '+interest+'\nMessage: '+message;
  window.open('https://wa.me/'+whatsappNumber+'?text='+encodeURIComponent(body),'_blank','noopener');
 });
}
// CONSISTENT FOOTER ON ALL PAGES
if(!document.querySelector('footer')){
 const footer=document.createElement('footer');
 footer.innerHTML='<div class="container"><div class="footer-grid"><div><a class="logo" href="index.html">MUSCLE <b>TOUCH.</b></a><p class="footer-intro">Train with purpose. Build consistency. Ask the team about current facilities, programmes and membership options.</p></div><div><h3>EXPLORE</h3><a href="about.html">About the club</a><a href="programs.html">Training programmes</a><a href="trainers.html">Meet the trainers</a></div><div><h3>GET IN TOUCH</h3><a href="gallery.html">Gallery</a><a href="contact.html">Contact & enquiries</a><a href="contact.html">Get directions </a></div></div><div class="copyright"><span>© '+new Date().getFullYear()+' MUSCLE TOUCH · WEBSITE PREVIEW</span><span>REPLACE DEMO CONTENT WITH OWNER-APPROVED DETAILS</span></div></div>';
 document.body.appendChild(footer);
}