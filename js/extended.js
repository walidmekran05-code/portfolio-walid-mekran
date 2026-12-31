'use strict';
const themeMedia=matchMedia('(prefers-color-scheme: dark)');let chosenTheme='light';try{const saved=localStorage.getItem('wm-theme-v8');if(['auto','light','dark'].includes(saved))chosenTheme=saved}catch(e){}
function applyTheme(){document.documentElement.dataset.theme=chosenTheme==='auto'?(themeMedia.matches?'dark':'light'):chosenTheme;document.querySelectorAll('[data-theme-choice]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.themeChoice===chosenTheme)));try{localStorage.setItem('wm-theme-v8',chosenTheme)}catch(e){}}
document.querySelectorAll('[data-theme-choice]').forEach(b=>b.addEventListener('click',()=>{chosenTheme=b.dataset.themeChoice;applyTheme()}));themeMedia.addEventListener('change',applyTheme);applyTheme();
