(()=>{
  const muse=document.querySelector('.mu-body');
  if(!muse)return;
  const picker=muse.querySelector('[data-muse-theme]');
  const popup=muse.closest('[data-window]');
  const root=document.querySelector('#ice-snow-keys');
  const lamps=Array.from(muse.querySelectorAll('[data-muse-light]'));
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  const snowComments=document.createElement('div');
  snowComments.className='mu-snow-comments';
  snowComments.setAttribute('aria-hidden','true');
  popup.append(snowComments);
  let encoreArtTimer=0;
  let snowStage='',snowTimer=0,snowSequence=0;
  const themes={
    snow:{title:'Snow halation',lines:['SNOW','HALATION'],intro:'九束光，等一场雪。',label:'12—1月 / 冬日'},
    love:{title:'もぎゅっと“love”で接近中！',lines:['满怀爱意','接近中'],intro:'心意折好，留给你。',label:'2月 / 情人节'},
    door:{title:'ユメノトビラ',lines:['ユメノ','トビラ'],intro:'门后还有，下一束光。',label:'3—4月 / 梦之门'},
    flower:{title:'僕たちはひとつの光',lines:['ONE','LIGHT'],intro:'九朵花，合成一束光。',label:'5月 / 花与光'},
    rock:{title:'No brand girls',lines:['NO BRAND','GIRLS'],intro:'把九种颜色，打进舞台。',label:'6月 / 开场'},
    summer:{title:'夏色えがおで1,2,Jump!',lines:['NATSUIRO','JUMP!'],intro:'数到二，就向夏天起跳。',label:'7—8月 / 夏色'},
    rush:{title:'Wonderful Rush',lines:['WONDERFUL','RUSH'],intro:'九个航点，现在起飞。',label:'9月 / 出发'},
    moon:{title:'Dancing stars on me!',lines:['DANCING','STARS'],intro:'月亮到场。星星也是。',label:'10月 / 月夜'},
    kaguya:{title:'輝夜の城で踊りたい',lines:['輝夜','月下の舞'],intro:'把月色，折进扇子。',label:'11月 / 辉夜'}
  };
  function syncArt(){
    muse.querySelectorAll('[data-mu-mark]').forEach(mark=>{
      const lamp=lamps[Number(mark.dataset.muMark)];
      mark.classList.toggle('is-lit',lamp?.getAttribute('aria-pressed')==='true');
      if(lamp)mark.style.setProperty('--light',lamp.style.getPropertyValue('--light'));
    });
  }
  function stopSnowComments(){
    clearTimeout(snowTimer);snowTimer=0;
    snowComments.replaceChildren();
  }
  function resetSnow(){
    stopSnowComments();snowStage='';snowSequence=0;
    delete popup.dataset.snowStage;
  }
  function addSnowComment(progress=0){
    const orange=snowStage==='orange';
    const line=document.createElement('span');
    const lanes=[0,5,2,7,4,9,1,6,3,8];
    const lane=lanes[snowSequence%lanes.length];
    const duration=7.8+(snowSequence%3)*.4;
    line.textContent=orange?'如果奇迹有颜色，那一定是橙色！':'白色应援';
    line.style.top=(12+lane*7.5)+'%';
    line.style.setProperty('--mu-comment-duration',duration+'s');
    line.style.setProperty('--mu-comment-distance',snowComments.clientWidth+'px');
    line.style.setProperty('--mu-comment-size',(orange?17+snowSequence%3:20+snowSequence%2)+'px');
    line.style.animationDelay=(-duration*progress)+'s';
    line.addEventListener('animationend',()=>line.remove(),{once:true});
    snowComments.append(line);snowSequence++;
  }
  function startSnowComments(){
    if(!snowStage||reduced.matches||document.hidden||popup.hidden)return;
    const initial=snowStage==='orange'?6:3;
    for(let i=0;i<initial;i++)addSnowComment(.08+i*.105);
    function next(){
      if(!snowStage||document.hidden||popup.hidden){stopSnowComments();return;}
      addSnowComment();
      snowTimer=setTimeout(next,snowStage==='orange'?550:950);
    }
    snowTimer=setTimeout(next,snowStage==='orange'?550:950);
  }
  function syncSnow(){
    const count=lamps.filter(lamp=>lamp.getAttribute('aria-pressed')==='true').length;
    const stage=muse.dataset.theme==='snow'&&!popup.hidden?(count===9?'orange':count===8?'white':''):'';
    if(stage===snowStage){
      if(stage&&!snowTimer&&!document.hidden)startSnowComments();
      return;
    }
    resetSnow();
    if(!stage)return;
    snowStage=stage;popup.dataset.snowStage=stage;
    muse.querySelector('[data-muse-encore-status]').textContent=stage==='orange'?'如果奇迹有颜色，那一定是橙色！':'还差一色。白色应援！';
    startSnowComments();
  }
  function applyTheme({resetProgress=false,skipReset=false}={}){
    const month=new Date().getMonth()+1;
    const automatic={1:'snow',2:'love',3:'door',4:'door',5:'flower',6:'rock',7:'summer',8:'summer',9:'rush',10:'moon',11:'kaguya',12:'snow'}[month];
    const key=picker.value==='auto'?automatic:picker.value;
    const theme=themes[key]||themes.snow;
    if(!skipReset&&(resetProgress||(muse.dataset.theme&&muse.dataset.theme!==key))){
      clearTimeout(encoreArtTimer);muse.classList.remove('is-encore-art');
      resetSnow();
      root.dispatchEvent(new CustomEvent('paperkeys:muse-song-change'));
    }
    muse.dataset.theme=key;
    popup.dataset.museTheme=key;
    muse.querySelector('[data-muse-song-title]').textContent=theme.title;
    const title=muse.querySelector('.mu-overline');
    title.setAttribute('aria-label',theme.title);
    title.replaceChildren(...theme.lines.map(line=>{const span=document.createElement('span');span.textContent=line;span.setAttribute('aria-hidden','true');return span;}));
    muse.querySelector('.mu-intro').textContent=theme.intro;
    muse.querySelector('[data-muse-season-label]').textContent=theme.label;
    muse.querySelectorAll('[data-mu-art]').forEach(art=>art.toggleAttribute('hidden',art.dataset.muArt!==key));
    syncArt();
    syncSnow();
  }
  picker.addEventListener('change',()=>applyTheme({resetProgress:true}));
  muse.querySelector('.mu-lights').addEventListener('click',()=>{syncArt();syncSnow();});
  root.addEventListener('paperkeys:muse-song-change',resetSnow);
  muse.querySelector('[data-muse-encore]').addEventListener('click',event=>{
    if(event.currentTarget.disabled)return;
    clearTimeout(encoreArtTimer);muse.classList.remove('is-encore-art');void muse.offsetWidth;
    muse.classList.add('is-encore-art');encoreArtTimer=setTimeout(()=>muse.classList.remove('is-encore-art'),1600);
  });
  document.querySelector('#ice-snow-keys').addEventListener('paperkeys:reset',event=>{
    if(event.detail.key==='muse'){
      resetSnow();clearTimeout(encoreArtTimer);muse.classList.remove('is-encore-art');picker.value='auto';applyTheme({skipReset:true});queueMicrotask(()=>{syncArt();syncSnow();});
    }
  });
  window.addEventListener('pageshow',()=>{if(picker.value==='auto')applyTheme();syncSnow();});
  window.addEventListener('pagehide',resetSnow);
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden)stopSnowComments();
    else{if(picker.value==='auto')applyTheme();syncSnow();}
  });
  reduced.addEventListener('change',()=>{stopSnowComments();syncSnow();});
  applyTheme();
})();
