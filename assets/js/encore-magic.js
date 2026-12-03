(()=>{
  const root=document.querySelector('#ice-snow-keys');
  const muse=root?.querySelector('.mu-body');
  const marisa=root?.querySelector('.ma-body');
  if(!muse||!marisa)return;
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const museWindow=muse.closest('[data-window]');
  const magicWindow=marisa.closest('[data-window]');
  const museTrigger=root.querySelector('[data-egg="muse"]');
  const magicTrigger=root.querySelector('[data-egg="marisa"]');
  // Only opening a window can bring it into view. Inner actions never scroll it.
  [museTrigger,magicTrigger].forEach(trigger=>trigger.addEventListener('click',()=>requestAnimationFrame(()=>{
    const popup=trigger===museTrigger?museWindow:magicWindow;
    if(popup.hidden)return;
    const top=popup.offsetParent.getBoundingClientRect().top+popup.offsetTop;
    if(top<16||top+popup.offsetHeight>window.innerHeight-16)popup.scrollIntoView({block:'center',behavior:reduced?'auto':'smooth'});
  })));

  const lit=new Set();
  const lamps=Array.from(muse.querySelectorAll('[data-muse-light]'));
  const ticket=muse.querySelector('[data-muse-encore]');
  const encoreStatus=muse.querySelector('[data-muse-encore-status]');
  const notes=[
    ['高坂穗乃果','ファイトだよっ！','加油呀！'],
    ['绚濑绘里','ハラショー！ / Хорошо!','哈拉少！太棒了！'],
    ['南小鸟','ことりのおやつにしちゃうぞ！','要把你变成小鸟的点心哦！'],
    ['园田海未','ラブアローシュート！','爱之箭，发射！'],
    ['星空凛','にゃんにゃんにゃーん！','喵喵喵——！'],
    ['西木野真姬','なにそれ、意味わかんない！','什么嘛，搞不懂！'],
    ['东条希','希パワー注入！','注入希之力！'],
    ['小泉花阳','誰か助けてー！','谁来救救我——！'],
    ['矢泽妮可','にっこにっこにー！','妮可妮可妮！']
  ];
  let encorePlaying=false,encoreTimers=[];
  function updateMuse(){
    muse.dataset.complete=String(lit.size===9);
    lamps.forEach((lamp,i)=>lamp.setAttribute('aria-pressed',String(lit.has(i))));
    muse.querySelector('[data-muse-progress]').textContent='已点亮 '+lit.size+' / 9';
    ticket.classList.toggle('is-unlocked',lit.size===9);
    ticket.disabled=lit.size!==9||encorePlaying;
    muse.querySelector('[data-muse-ticket-title]').textContent=lit.size===9?'九色到齐，安可！':'还差 '+(9-lit.size)+' 盏灯';
    muse.querySelector('[data-muse-ticket-hint]').textContent=lit.size===9?'点一下，九盏灯按节奏接力。':'集齐九色，换一场无声的安可。';
    museTrigger.dataset.stage=museWindow.hidden?'0':lit.size===9?'2':'1';
  }
  lamps.forEach((lamp,i)=>lamp.addEventListener('click',()=>{
    const wasComplete=lit.size===9;
    lit.add(i);
    muse.style.setProperty('--muse-note-color',lamp.style.getPropertyValue('--light'));
    muse.querySelector('[data-muse-note-name]').textContent=notes[i][0];
    muse.querySelector('[data-muse-note]').textContent=notes[i][1];
    muse.querySelector('[data-muse-note]').lang=notes[i][3]||'ja';
    muse.querySelector('[data-muse-note-translation]').textContent=notes[i][2];
    updateMuse();
    if(!wasComplete&&lit.size===9)encoreStatus.textContent='九色到齐。安可票可以用了。';
  }));
  function stopEncore(){
    encoreTimers.forEach(clearTimeout);encoreTimers=[];
    lamps.forEach(lamp=>lamp.classList.remove('is-encore-beat','is-encore-glow'));
    if(encorePlaying)encoreStatus.textContent='灯光暂时收好。安可票还在。';
    encorePlaying=false;
    ticket.disabled=lit.size!==9;
  }
  function resetMuse(){
    stopEncore();lit.clear();updateMuse();
    muse.style.removeProperty('--muse-note-color');
    muse.querySelector('[data-muse-note-name]').textContent='给路过的你';
    muse.querySelector('[data-muse-note]').textContent='点一盏灯，留下一种颜色。';
    muse.querySelector('[data-muse-note]').lang='zh-CN';
    muse.querySelector('[data-muse-note-translation]').textContent='点亮后，看看她会说什么。';
    encoreStatus.textContent='不用开声音，也能一起亮着。';
  }
  root.addEventListener('paperkeys:muse-song-change',resetMuse);
  ticket.addEventListener('click',()=>{
    if(lit.size!==9||encorePlaying)return;
    stopEncore();
    encoreStatus.textContent='安可开始。把九种颜色接起来。';
    if(reduced){
      lamps.forEach(lamp=>lamp.classList.add('is-encore-glow'));
      encoreStatus.textContent='九个人，九种颜色，一起亮着。';
      return;
    }
    encorePlaying=true;ticket.disabled=true;
    lamps.forEach((lamp,i)=>encoreTimers.push(setTimeout(()=>{
      lamps.forEach(item=>item.classList.remove('is-encore-beat'));
      lamp.classList.add('is-encore-beat');
    },i*145)));
    encoreTimers.push(setTimeout(()=>{
      lamps.forEach(lamp=>{lamp.classList.remove('is-encore-beat');lamp.classList.add('is-encore-glow');});
      encorePlaying=false;ticket.disabled=false;encoreTimers=[];
      encoreStatus.textContent='安可结束。九个人，一起亮着。再点票根还能返场。';
    },lamps.length*145));
  });

  const pages=[
    '时间停止术：把闹钟关掉。',
    '物品消失术：刚刚还在手里的笔。',
    '瞬间移动术：上一秒还在看书，下一秒已经打开冰箱。',
    '无限复制术：最终版、最终版2、这次真的是最终版。',
    '召唤术：刚躺下，灵感就来了。',
    '隐身术：群里问谁有空的时候先不说话。',
    '重力术：明明什么都没干，眼皮却越来越重。',
    '预知术：我就知道这本书还不回去。'
  ];
  let pageIndex=0,borrowed=0;
  marisa.querySelector('[data-marisa-page-turn]').addEventListener('click',()=>{
    pageIndex=(pageIndex+1)%pages.length;
    marisa.querySelector('[data-marisa-page-number]').textContent='第 '+String(pageIndex+1).padStart(2,'0')+' 页';
    marisa.querySelector('[data-marisa-page-note]').textContent=pages[pageIndex];
  });
  const reimuNote=marisa.querySelector('[data-marisa-reimu-note]');
  marisa.querySelector('[data-marisa-borrow]').addEventListener('click',()=>{
    borrowed++;
    marisa.querySelector('[data-marisa-borrow-count]').textContent='已借 '+String(borrowed).padStart(2,'0')+' 本';
    marisa.querySelector('[data-marisa-loan]').textContent='借走：灵感一本。\n归还日期：下次一定。';
    const warning=borrowed>=3;
    reimuNote.classList.toggle('is-reimu',warning);
    marisa.querySelector('[data-marisa-reimu-label]').textContent=warning?'博丽灵梦的小纸条':'魔理沙附言';
    marisa.querySelector('[data-marisa-reimu-text]').textContent=warning?(borrowed%9===0?'我把借书条贴你帽子上了。':borrowed%5===0?'你的下次已经来过五次了。':'先把上一本还了。'):(borrowed===1?'看完就还。大概。':'归还日期又往后挪了一点。');
    if(warning&&!reduced){reimuNote.classList.remove('ma-note-enter');void reimuNote.offsetWidth;reimuNote.classList.add('ma-note-enter');}
  });

  const chargeButton=marisa.querySelector('[data-marisa-charge]');
  const gauge=marisa.querySelector('[data-marisa-gauge]');
  const sparkStatus=marisa.querySelector('[data-marisa-spark-status]');
  let charging=false,chargeInput=null,chargeStart=0,chargeFrame=0,fireTimer=0,lastFire=-Infinity;
  let blastTimer=0,blastLayer=null;
  function clearBlast(){
    clearTimeout(blastTimer);blastTimer=0;
    blastLayer?.remove();blastLayer=null;
    magicWindow.classList.remove('is-blasting');chargeButton.disabled=false;
  }
  function burstWindow(){
    if(magicWindow.hidden)return;
    if(reduced){magicWindow.querySelector('[data-close-window="marisa"]').click();return;}
    const width=magicWindow.offsetWidth,height=magicWindow.offsetHeight;
    blastLayer=document.createElement('div');blastLayer.className='ma-detonation';
    blastLayer.setAttribute('aria-hidden','true');blastLayer.inert=true;
    Object.assign(blastLayer.style,{left:magicWindow.offsetLeft+'px',top:magicWindow.offsetTop+'px',width:width+'px',height:height+'px',zIndex:String(Number(magicWindow.style.zIndex||30)+1)});
    for(let row=0;row<3;row++)for(let col=0;col<3;col++){
      const shard=document.createElement('div');shard.className='ma-burst-shard';
      shard.style.clipPath='polygon('+[col/3*100+'% '+row/3*100+'%',(col+1)/3*100+'% '+row/3*100+'%',(col+1)/3*100+'% '+(row+1)/3*100+'%',col/3*100+'% '+(row+1)/3*100+'%'].join(',')+')';
      shard.style.setProperty('--burst-x',((col-1)*210+(row%2?25:-25))+'px');
      shard.style.setProperty('--burst-y',((row-1)*170-55)+'px');
      shard.style.setProperty('--burst-angle',((col-1)*22+(row-1)*9)+'deg');
      const copy=magicWindow.cloneNode(true);
      copy.removeAttribute('id');copy.classList.remove('ed-native-pop','is-blasting');
      copy.querySelectorAll('[id]').forEach(node=>node.removeAttribute('id'));
      copy.style.cssText='position:absolute!important;left:0!important;top:0!important;width:'+width+'px!important;max-width:none!important;max-height:none!important;margin:0!important;scale:1!important;rotate:0deg!important;translate:0!important;transform:none!important;visibility:visible!important;animation:none!important;';
      shard.append(copy);blastLayer.append(shard);
    }
    const flash=document.createElement('i');flash.className='ma-burst-flash';blastLayer.append(flash);
    magicWindow.offsetParent.append(blastLayer);magicWindow.classList.add('is-blasting');chargeButton.disabled=true;
    blastTimer=setTimeout(()=>{magicWindow.querySelector('[data-close-window="marisa"]').click();clearBlast();},560);
  }
  function setCharge(value){
    const percent=Math.round(value*100);
    marisa.style.setProperty('--ma-charge',String(value));
    gauge.setAttribute('aria-valuenow',String(percent));
    marisa.querySelector('[data-marisa-percent]').textContent=percent+'%';
  }
  function syncMagicTrigger(){magicTrigger.dataset.stage=magicWindow.hidden?'0':(charging||marisa.classList.contains('is-firing'))?'2':'1';}
  function cancelCharge(){
    cancelAnimationFrame(chargeFrame);chargeFrame=0;
    charging=false;chargeInput=null;
    marisa.classList.remove('is-charging');chargeButton.setAttribute('aria-pressed','false');
  }
  function stopMagic(){
    cancelCharge();clearTimeout(fireTimer);fireTimer=0;
    clearBlast();
    marisa.classList.remove('is-firing');setCharge(0);syncMagicTrigger();
  }
  function startCharge(input){
    if(charging||magicWindow.hidden||magicWindow.classList.contains('is-blasting'))return;
    clearTimeout(fireTimer);marisa.classList.remove('is-firing');
    charging=true;chargeInput=input;chargeStart=performance.now();
    chargeButton.setAttribute('aria-pressed','true');marisa.classList.add('is-charging');setCharge(0);
    sparkStatus.textContent='星星聚过来了。松手就发射。';syncMagicTrigger();
    function tick(){
      if(!charging)return;
      const power=Math.min(1,(performance.now()-chargeStart)/1800);
      setCharge(power);
      if(power<1)chargeFrame=requestAnimationFrame(tick);
    }
    chargeFrame=requestAnimationFrame(tick);
  }
  function fire(power){
    if(magicWindow.hidden||magicWindow.classList.contains('is-blasting'))return;
    cancelCharge();clearTimeout(fireTimer);
    power=Math.max(.12,Math.min(1,power));lastFire=performance.now();
    setCharge(power);marisa.style.setProperty('--ma-power',String(power));
    marisa.classList.remove('is-firing');void marisa.offsetWidth;marisa.classList.add('is-firing');
    const percent=Math.round(power*100);
    sparkStatus.textContent=percent+'% 火力。'+(power>=.9?'图书馆的灯都亮了。':power>=.45?'这次有点像样了，DA☆ZE！':'火力不足？那就再加一点。');
    syncMagicTrigger();
    fireTimer=setTimeout(()=>{
      fireTimer=0;
      if(percent===100)burstWindow();
      else{marisa.classList.remove('is-firing');syncMagicTrigger();}
    },percent===100?220:1300);
  }
  function releaseCharge(){if(charging)fire((performance.now()-chargeStart)/1800);}
  chargeButton.addEventListener('pointerdown',event=>{
    if(event.button!==0||event.isPrimary===false)return;
    event.preventDefault();chargeButton.focus({preventScroll:true});
    chargeButton.setPointerCapture(event.pointerId);startCharge('pointer');
  });
  chargeButton.addEventListener('pointerup',()=>{if(chargeInput==='pointer')releaseCharge();});
  chargeButton.addEventListener('pointercancel',()=>{stopMagic();sparkStatus.textContent='这次先收着，星星没有浪费。';});
  chargeButton.addEventListener('lostpointercapture',()=>{if(charging&&chargeInput==='pointer')stopMagic();});
  chargeButton.addEventListener('keydown',event=>{
    if(event.key!==' '&&event.key!=='Enter')return;
    event.preventDefault();if(!event.repeat)startCharge('keyboard');
  });
  chargeButton.addEventListener('keyup',event=>{
    if(event.key!==' '&&event.key!=='Enter')return;
    event.preventDefault();if(chargeInput==='keyboard')releaseCharge();
  });
  chargeButton.addEventListener('blur',()=>{if(charging)stopMagic();});
  chargeButton.addEventListener('click',()=>{if(!magicWindow.hidden&&!charging&&performance.now()-lastFire>250)fire(.16);});
  chargeButton.addEventListener('contextmenu',event=>event.preventDefault());
  function syncWindows(){
    if(museWindow.hidden)stopEncore();
    if(magicWindow.hidden)stopMagic();
    museTrigger.dataset.stage=museWindow.hidden?'0':lit.size===9?'2':'1';syncMagicTrigger();
  }
  root.addEventListener('paperkeys:draw',syncWindows);
  root.addEventListener('paperkeys:reset',event=>{
    if(event.detail.key==='muse'){
      resetMuse();
    }
    if(event.detail.key==='marisa'){
      stopMagic();pageIndex=0;borrowed=0;lastFire=-Infinity;
      marisa.style.setProperty('--ma-power','.12');
      marisa.querySelector('[data-marisa-page-number]').textContent='第 01 页';
      marisa.querySelector('[data-marisa-page-note]').textContent=pages[0];
      marisa.querySelector('[data-marisa-borrow-count]').textContent='尚未借阅';
      marisa.querySelector('[data-marisa-loan]').textContent='还没借书，先翻两页。';
      reimuNote.classList.remove('is-reimu','ma-note-enter');
      marisa.querySelector('[data-marisa-reimu-label]').textContent='书架观察';
      marisa.querySelector('[data-marisa-reimu-text]').textContent='书架暂时平安。';
      sparkStatus.textContent='短按试试火力，长按聚起星星。';
    }
  });
  window.addEventListener('pagehide',()=>{stopEncore();stopMagic();});
  document.addEventListener('visibilitychange',()=>{if(document.hidden){stopEncore();stopMagic();}});
  updateMuse();syncWindows();
})();
