'use strict';
(() => {
  const list = Array.from(document.querySelectorAll('.slides a'));
  const picture = document.querySelector('.frame img');
  const cap = document.getElementById('caption');
  const desc = document.getElementById('desc');
  const count = document.querySelector('.count');
  const pager = document.querySelector('.pager');
  let current = 0;
  function show(index) {
    current = (index + list.length) % list.length;
    const link = list[current];
    list.forEach((el,i) => {
      if(i === current) el.setAttribute('aria-current','true');
      else el.removeAttribute('aria-current');
    });
    picture.src = link.href;
    picture.alt = link.dataset.alt;
    cap.textContent = link.dataset.title;
    desc.textContent = link.dataset.body;
    count.textContent = (current+1).toString().padStart(2,'0')+' / '+String(list.length).padStart(2,'0');
  }
  pager.hidden = false;
  pager.querySelector('.prev').addEventListener('click',()=>show(current-1));
  pager.querySelector('.next').addEventListener('click',()=>show(current+1));
  list.forEach((link,i) => {
    link.addEventListener('click',event=>{
      if(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      show(i);
    });
  });
  document.querySelector('.tour').addEventListener('keydown',event=>{
    if(event.altKey||event.ctrlKey||event.metaKey) return;
    if(event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    show(current+(event.key==='ArrowLeft' ? -1 : 1));
    if(list.includes(event.target)) list[current].focus();
  });
  let start;
  picture.addEventListener('touchstart',e=>{
    start = e.touches.length === 1 ? e.touches[0] : null;
  },{passive:true});
  picture.addEventListener('touchcancel',()=>{ start=null; });
  picture.addEventListener('touchend',e=>{
    if(!start) return;
    const dx=e.changedTouches[0].clientX-start.clientX;
    const dy=e.changedTouches[0].clientY-start.clientY;
    if(Math.abs(dx) > 45 && Math.abs(dx)>Math.abs(dy)*1.6) show(current+(dx<0?1:-1));
    start=null;
  },{passive:true});
  const en = document.documentElement.lang === 'en';
  const url = document.querySelector('link[rel="canonical"]').href;
  const copy = document.querySelector('.copy');
  const message = document.querySelector('#notice');
  const field = document.querySelector('#url');
  copy.hidden = false;
  copy.addEventListener('click',async()=>{
    try {
      await navigator.clipboard.writeText(url);
      field.hidden=true;
      message.textContent = en ? 'Link copied. Send it to your PC to open it there.' : 'リンクをコピーしました。PCに送って開けます。';
    } catch {
      field.value=url;
      field.hidden=false;
      field.focus();
      field.select();
      message.textContent = en ? 'Copy the link below to open it on your PC.' : '下のリンクをコピーしてPCに送れます。';
    }
  });
})();
