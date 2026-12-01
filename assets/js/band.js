(()=>{
  const band=document.querySelector('.band-body');
  if(!band)return;
  const root=document.querySelector('#ice-snow-keys');
  const popup=band.closest('[data-window]');
  const trigger=root.querySelector('[data-egg="voice"]');
  const button=band.querySelector('[data-band-start]');
  const status=band.querySelector('[data-band-status]');
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let timer=0;
  function resetBand(){
    clearTimeout(timer);timer=0;
    band.classList.remove('is-rehearsing');button.disabled=false;
    button.firstChild.textContent='开始排练';
    status.textContent='这一遍，先一起合上。';
  }
  button.addEventListener('click',()=>{
    if(timer)return;
    band.classList.add('is-rehearsing');button.disabled=true;
    button.firstChild.textContent='排练中';
    status.textContent='鼓点跟上了。琴弦也醒了。';
    timer=setTimeout(()=>{
      timer=0;band.classList.remove('is-rehearsing');button.disabled=false;
      button.firstChild.textContent='再排练一遍';
      status.textContent='这一遍，先到这里。';
    },4200);
  });
  trigger.addEventListener('click',()=>requestAnimationFrame(()=>{
    if(popup.hidden)return;
    const top=popup.offsetParent.getBoundingClientRect().top+popup.offsetTop;
    if(top<16||top+popup.offsetHeight>window.innerHeight-16)popup.scrollIntoView({block:'center',behavior:reduced?'auto':'smooth'});
  }));
  root.addEventListener('paperkeys:reset',event=>{if(event.detail.key==='voice')resetBand();});
  window.addEventListener('pagehide',resetBand);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)resetBand();});
})();
