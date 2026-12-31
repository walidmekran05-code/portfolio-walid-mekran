'use strict';
(()=> {
  const thumbs=[...document.querySelectorAll('[data-blood-photo]')];
  const galleryDialog=document.getElementById('blood-dialog');
  if(!thumbs.length || !galleryDialog) return;
  const image=galleryDialog.querySelector('#blood-modal-image');
  const caption=galleryDialog.querySelector('#blood-modal-caption');
  const count=galleryDialog.querySelector('.blood-count');
  const closeButton=galleryDialog.querySelector('[data-blood-close]');
  let current=0, trigger=null;
  function render(index){
    current=(index+thumbs.length)%thumbs.length;
    const thumb=thumbs[current];
    image.src=thumb.querySelector('img').src;
    const label=thumb.querySelector('.blood-caption').textContent;
    image.alt=label;
    caption.textContent=label;
    count.textContent=(current+1)+' / '+thumbs.length;
  }
  thumbs.forEach((thumb,index)=>thumb.addEventListener('click',()=>{
    trigger=thumb; render(index); galleryDialog.showModal(); closeButton.focus();
  }));
  galleryDialog.querySelector('[data-blood-prev]').addEventListener('click',()=>render(current-1));
  galleryDialog.querySelector('[data-blood-next]').addEventListener('click',()=>render(current+1));
  closeButton.addEventListener('click',()=>galleryDialog.close());
  galleryDialog.addEventListener('click',e=>{if(e.target===galleryDialog){const r=galleryDialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)galleryDialog.close()}});
  galleryDialog.addEventListener('keydown',e=>{
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      e.preventDefault(); const rtl=document.documentElement.dir==='rtl';
      render(current+((e.key==='ArrowRight')!==rtl?1:-1));
    }
  });
  galleryDialog.addEventListener('close',()=>{if(trigger){trigger.focus({preventScroll:true});trigger=null}});
})();
