'use strict';
let language='fr';
try{const saved=localStorage.getItem('wm-language');if(['fr','en','ar'].includes(saved)) language=saved;}catch(e){}
const tr=k=>window.TRANSLATIONS[k]?.[language]||k;
const cvLinks = document.querySelectorAll('[data-cv-download]');
const cvSources = {"en": "assets/cv/Walid_Mekran_CV_EN.pdf", "ar": "assets/cv/Walid_Mekran_CV_AR.pdf"};
cvSources.fr = cvLinks[0].getAttribute('href');
function updateCV(lang) {
  cvLinks.forEach(link => {
    link.setAttribute('href', cvSources[lang]);
    link.setAttribute('hreflang', lang);
    link.setAttribute('download', 'Walid_Mekran_CV_' + lang.toUpperCase() + '.pdf');
    link.setAttribute('aria-label', tr('cta.cv'));
  });
}
function setLanguage(lang){language=lang;updateCV(lang);document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';document.querySelectorAll('[data-i]').forEach(el=>{el.textContent=tr(el.dataset.i)});document.querySelectorAll('[data-lang]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.lang===lang)));document.querySelector('#menu').setAttribute('aria-label',tr('ui.menu'));document.querySelector('[data-close]').setAttribute('aria-label',tr('ui.close'));document.querySelector('.portrait-frame img').alt=lang==='fr'?'Portrait de Walid Mekran':'Portrait of Walid Mekran';document.querySelectorAll('.project-image img').forEach(el=>el.alt=el.closest('.project-card').querySelector('h3').textContent);document.querySelector('#copy-status').textContent='';document.querySelectorAll('[data-theme-choice]').forEach(b=>{b.title=tr('theme.'+b.dataset.themeChoice);b.setAttribute('aria-label',b.title)});try{localStorage.setItem('wm-language',lang)}catch(e){}}
setLanguage(language);document.querySelectorAll('[data-lang]').forEach(el=>el.addEventListener('click',()=>setLanguage(el.dataset.lang)));
const menu=document.querySelector('#menu'),links=document.querySelector('#nav-links');function closeMenu(){links.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='☰'}menu.addEventListener('click',()=>{if(links.classList.toggle('open')){menu.setAttribute('aria-expanded','true');menu.textContent='×'}else closeMenu()});links.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
function updateScroll(){const max=document.documentElement.scrollHeight-innerHeight;document.querySelector('.progress').style.width=`${max>0?Math.min(96,scrollY/max*96):0}%`;let id='home';document.querySelectorAll('main section[id]').forEach(s=>{if(s.getBoundingClientRect().top<=innerHeight*.4)id=s.id});document.querySelectorAll('.nav-links a').forEach(a=>{let active=a.hash==='#'+( ['about','skills'].includes(id)?'about':['certificates','leadership','gallery','method'].includes(id)?'journey':id);a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})}window.addEventListener('scroll',updateScroll,{passive:true});window.addEventListener('resize',updateScroll);updateScroll();
