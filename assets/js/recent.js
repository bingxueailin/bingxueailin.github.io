(()=>{
  const section=document.querySelector('[data-recent-updates]');
  if(!section)return;
  const rows=Array.from(section.querySelectorAll('[data-recent-entry]'));
  const list=section.querySelector('[data-recent-list]');
  const empty=section.querySelector('[data-recent-empty]');
  function refreshRecent(){
    const now=Date.now()/1000;
    const cutoff=now-15*24*60*60;
    let count=0;
    rows.forEach(row=>{
      const published=Number(row.dataset.publishedAt);
      const visible=Number.isFinite(published)&&published>=cutoff&&published<=now;
      row.hidden=!visible;
      if(visible)count++;
    });
    list.hidden=count===0;
    empty.hidden=count>0;
  }
  refreshRecent();
  window.addEventListener('pageshow',refreshRecent);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshRecent();});
})();
