
// MOBILE NAVIGATION
const menu=document.querySelector('.menu');
const links=document.querySelector('.navlinks');

if(menu){
 menu.addEventListener('click',()=>{
  links.classList.toggle('open');
  menu.textContent=links.classList.contains('open')?'✕':'☰';
 });
}

document.querySelectorAll('.navlinks a').forEach(a=>{
 a.addEventListener('click',()=>{
  links.classList.remove('open');
  if(menu) menu.textContent='☰';
 });
});

// DARK AND LIGHT THEME
const theme=document.querySelector('.theme');

if(theme){
 theme.addEventListener('click',()=>{
  document.body.classList.toggle('light');
  theme.textContent=
   document.body.classList.contains('light')?'☾':'☼';
 });
}

// SCROLL REVEAL
const obs=new IntersectionObserver(entries=>{
 entries.forEach(e=>{
  if(e.isIntersecting){
   e.target.classList.add('visible');
   obs.unobserve(e.target);
  }
 });
},{threshold:.12});

document.querySelectorAll('.reveal').forEach(el=>{
 obs.observe(el);
});

// FAQ ACCORDION
document.querySelectorAll('.faq-q').forEach(q=>{
 q.addEventListener('click',()=>{
  const item=q.parentElement;
  item.classList.toggle('open');
  q.querySelector('span').textContent=
   item.classList.contains('open')?'−':'+';
 });
});

// IMAGE LIGHTBOX
document.querySelectorAll('[data-lightbox]').forEach(btn=>{
 btn.addEventListener('click',()=>{
  const box=document.querySelector('.lightbox');
  if(!box)return;
  box.querySelector('img').src=
   btn.querySelector('img').src;
  box.classList.add('show');
 });
});

const lb=document.querySelector('.lightbox');

if(lb){
 lb.addEventListener('click',e=>{
  if(e.target===lb||e.target.tagName==='BUTTON'){
   lb.classList.remove('show');
  }
 });
}

// WHATSAPP ENQUIRY
const form=document.querySelector('#enquiryForm');

if(form){
 form.addEventListener('submit',e=>{
  e.preventDefault();

  const name=document.querySelector('#name').value.trim();
  const phone=document.querySelector('#phone').value.trim();
  const interest=document.querySelector('#interest').value;
  const message=document.querySelector('#message').value.trim();

  if(!/^[0-9+()\s-]{8,16}$/.test(phone)){
   alert('Please enter a valid phone number.');
   return;
  }

  const body=`Hello Muscle Touch Health Club!

Name: ${name}
Phone: ${phone}
Interest: ${interest}
Message: ${message}`;

  window.open(
   'https://wa.me/919878198764?text='+
   encodeURIComponent(body),
   '_blank'
  );
 });
}
