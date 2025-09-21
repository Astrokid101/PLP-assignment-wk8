// Small DOM helpers
const $ = (sel, ctx=document) => ctx.querySelector(sel);
const $$ = (sel, ctx=document) => Array.from(ctx.querySelectorAll(sel));


// Year in footer
document.getElementById('year')?.textContent = new Date().getFullYear();


// Nav toggle for mobile
const navToggle = document.getElementById('nav-toggle');
const primaryNav = document.getElementById('primary-nav');
if(navToggle && primaryNav){
navToggle.addEventListener('click', ()=>{
const expanded = navToggle.getAttribute('aria-expanded') === 'true';
navToggle.setAttribute('aria-expanded', String(!expanded));
primaryNav.classList.toggle('open');
});
}


// Reveal on scroll
const reveals = $$('.reveal');
const obs = new IntersectionObserver((entries)=>{
entries.forEach(e=>{
if(e.isIntersecting) e.target.classList.add('visible');
});
},{threshold:0.15});
reveals.forEach(r=>obs.observe(r));


// Smooth scroll for internal anchors
$$('a[href^="#"]').forEach(a=>{
a.addEventListener('click', e=>{
const href = a.getAttribute('href');
if(href.length>1){
e.preventDefault();
const el = document.querySelector(href);
if(el) el.scrollIntoView({behavior:'smooth',block:'start'});
}
});
});


// Contact form validation
const form = document.getElementById('contact-form');
if(form){
form.addEventListener('submit', (e)=>{
e.preventDefault();
const name = form.name.value.trim();
const email = form.email.value.trim();
const message = form.message.value.trim();
const status = document.getElementById('form-status');
// basic checks
if(name.length < 2){ status.textContent = 'Please enter your full name.'; return }
if(!/^\S+@\S+\.\S+$/.test(email)){ status.textContent = 'Please enter a valid email address.'; return }
if(message.length < 10){ status.textContent = 'Message must be at least 10 characters.'; return }