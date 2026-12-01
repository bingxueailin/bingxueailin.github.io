(()=>{
  const active=document.querySelector('[data-active]');
  if(active){
    const label=document.querySelector('[data-active-label]');
    const message=document.querySelector('.ab-active-message');
    const messageText=document.querySelector('[data-active-message-text]');
    const close=document.querySelector('[data-active-close]');
    function closeMessage(){message.hidden=true;active.setAttribute('aria-expanded','false');active.setAttribute('aria-pressed','false');label.textContent='active';messageText.textContent='';active.closest('.ab-intro')?.classList.remove('is-idling');active.focus();}
    close.addEventListener('click',closeMessage);
    message.addEventListener('keydown',event=>{if(event.key==='Escape')closeMessage();});
    active.addEventListener('keydown',event=>{if(event.key==='Escape')closeMessage();});
    active.addEventListener('click',()=>{
      const resting=active.getAttribute('aria-pressed')!=='true';
      active.setAttribute('aria-pressed',String(resting));
      label.textContent=resting?'摸鱼中':'active';
      message.hidden=false;
      message.classList.remove('ed-pop-in');
      void message.offsetWidth;
      message.classList.add('ed-pop-in');
      active.setAttribute('aria-expanded','true');
      messageText.textContent=resting?'人在线，脑子另有安排。':'重新连接成功。刚才，说到哪了？';
      active.closest('.ab-intro')?.classList.toggle('is-idling',resting);
    });
  }
  const intents=document.querySelectorAll('[data-intent]');
  const found=new Set();
  intents.forEach((button,index)=>{
    button.addEventListener('click',()=>{
      const expanded=button.getAttribute('aria-expanded')!=='true';
      button.setAttribute('aria-expanded',String(expanded));
      document.getElementById(button.getAttribute('aria-controls')).hidden=!expanded;
      button.querySelector('.ed-intent-plus').textContent=expanded?'−':'＋';
      if(expanded)found.add(index);
      const hint=document.querySelector('[data-intent-status]');
      hint.textContent=found.size===intents.length?'四种文字已集齐。获得「等更新」资格。':'已发现 '+found.size+' / '+intents.length+' 个小秘密。';
    });
  });
  const draw=document.querySelector('[data-quest-draw]');
  if(draw){
    const quests=["我的执行力很强。决定摆烂以后，一分钟都没耽误。", "只要不打开待办列表，今天就没有待办。", "早上好，有什么事晚上再说。晚上好，有什么事明天再说。", "别人：你有什么特长？我：我的未读消息特别长。", "人生建议：建议人生重新组织一下语言。", "今天的我已经不是昨天的我了。今天的我又多了三个没关的网页。", "情绪很稳定。稳定地在「问题不大」和「这下完了」之间切换。", "刚刚看了一眼余额。钱虽然没了，但我还是很有数的。", "我的计划非常周密，唯一没考虑到的是我不想动。", "建议大家早点睡。这样就能早点躺下玩手机。", "这件事我已经想得很清楚了。具体怎么做，等我再想想。", "精神状态良好。具体是哪个精神在值班，不太清楚。", "每天都在做减法。今天减掉了运动，明天准备减掉早起。", "收到。不一定做到，但确实收到了。", "打开文档：先调一下字体。两小时后：这个字体不适合我今天的精神状态。", "我不是拖延，我是在等一个「现在做刚刚好」的史诗级时机。"];
    let last=-1;
    draw.addEventListener('click',()=>{
      let next=Math.floor(Math.random()*(quests.length-1));
      if(next>=last)next++;
      if(last<0)next=Math.floor(Math.random()*quests.length);
      last=next;
      document.querySelector('[data-quest-output]').textContent=quests[next];
      draw.textContent='再抽一条';
    });
  }

  const archive=document.querySelector('[data-archive]');
  if(archive){
    const menu=archive.querySelector('[data-archive-menu]');
    const buttons=Array.from(archive.querySelectorAll('[data-archive-select]'));
    const panels=Array.from(archive.querySelectorAll('[data-archive-panel]'));
    function selectArchive(key,updateHash){
      const selected=key==='bits'?'entries':(['entries','guests'].includes(key)?key:null);
      archive.dataset.mode=selected||'idle';
      buttons.forEach(button=>button.setAttribute('aria-expanded',String(button.dataset.archiveSelect===selected)));
      panels.forEach(panel=>{
        const visible=panel.dataset.archivePanel===selected;
        panel.hidden=!visible;
        panel.classList.toggle('is-panel-active',visible);
      });
      if(updateHash)history.replaceState(null,'',location.pathname+location.search+(selected?'#'+selected:''));
    }
    buttons.forEach(button=>button.addEventListener('click',()=>selectArchive(button.dataset.archiveSelect,true)));
    window.addEventListener('hashchange',()=>selectArchive(location.hash.slice(1),false));
    selectArchive(location.hash.slice(1),false);
    archive.classList.add('is-interactive');
    // Full selection UI is initialized before the content reveal observer.
  }

  // Scale is independent from transform, preserving the homepage's hand-set poses.
  document.querySelectorAll('#ice-snow-keys .df-site button, #ice-snow-keys .df-site a').forEach(control=>{
    if(!control.closest('.ed-switch-titles,.df-home,[data-window]')&&!control.matches('.df-skip,[data-move-window]'))control.classList.add('ed-impact-control');
  });
  // Animate the existing window element only; never change trigger positioning.
  const nativePopups=document.querySelectorAll('[data-window]');
  const popupObserver=new MutationObserver(records=>records.forEach(record=>{
    const popup=record.target;
    if(record.oldValue!==null&&!popup.hidden){
      popup.classList.remove('ed-native-pop');
      void popup.offsetWidth;
      popup.classList.add('ed-native-pop');
    }
  }));
  nativePopups.forEach(popup=>popupObserver.observe(popup,{attributes:true,attributeFilter:['hidden'],attributeOldValue:true}));

  const prayer=document.querySelector('.rq-page');
  if(prayer){
    const topics={tinkering:'折腾各种东西的记录',interests:'突然产生的兴趣',mystery:'一些意味不明的文字'};
    const topic=new URLSearchParams(location.search).get('topic');
    prayer.querySelector('[data-rq-topic]').textContent=topics[topic]||'尚未发表';
    const message=prayer.querySelector('[data-rq-message]');
    const shrine=prayer.querySelector('.rq-shrine');
    let coins=0,fortune=-1,pokes=0;
    function restart(node,cls){node.classList.remove(cls);void node.offsetWidth;node.classList.add(cls);}
    prayer.querySelector('[data-rq-coin]').addEventListener('click',()=>{
      coins++;
      restart(shrine,'rq-toss');
      const replies=['空气也行，至少不是欠条。','叮。刚才是我配的音。','三枚空气，刚好够买一份空气团子。','赛钱箱很感动。钱包毫无波澜。','今天的空气浓度有点富裕。'];
      message.textContent=replies[Math.min(coins-1,replies.length-1)];
      prayer.querySelector('[data-rq-counter]').textContent='空气赛钱 '+coins+' 枚 · 实际收入 0 · 心意 +'+coins;
      if(coins===7)message.textContent='七枚了。恭喜解锁：空气大户。文章还得再等等。';
    });
    const fortunes=['大吉：今天适合新建文件夹。里面先不放东西。','中吉：兴趣会来，可能还会带着另一个兴趣。','小吉：这支签很正经。下一支就不保证了。','吉：今天没有坏消息。因为还没开始更新。','隐藏签：你在等文章，文章在等一个合适的开头。'];
    prayer.querySelector('[data-rq-fortune]').addEventListener('click',()=>{
      fortune=(fortune+1)%fortunes.length;
      message.textContent=fortunes[fortune];
      restart(prayer.querySelector('.rq-dialogue'),'rq-answer-pop');
    });
    prayer.querySelector('[data-rq-orb]').addEventListener('click',()=>{
      pokes++;
      restart(prayer.querySelector('.rq-yinyang'),'rq-spin');
      message.textContent=pokes%3===0?'别转了，再转就要变成加载图标了。':'阴阳玉：我负责转，文章负责慢慢来。';
    });
  }

  // Observe content blocks, not individual characters: reading order stays intact.
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if('IntersectionObserver' in window&&!reduced){
    const selectors=[
      '.ab-intro','.ab-playbar','.ab-profile','.ab-quests','.ab-discovery','.ab-contact','.ab-profile-note',
      '.ed-switch-stage','.ed-section-top','.ed-post-entry','.ed-fragments>header','.ed-fragment-list>article',
      '.rq-header','.rq-dialogue','.rq-controls','.rq-shrine','.rq-note',
      '.ru-heading','.ru-entry','.ru-empty','.ru-more',
      '.gf-hero','.gf-journal-head','.gf-entry','.gf-empty',
      '.post-header','.post-sheet .prose>p','.post-intents>li','.post-finish','.df-footer'
    ];
    const blocks=Array.from(new Set(document.querySelectorAll(selectors.join(','))));
    const observer=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){entry.target.classList.add('is-revealed');observer.unobserve(entry.target);}
      });
    },{threshold:0.06,rootMargin:'0px 0px -16px 0px'});
    blocks.forEach((block,index)=>{
      block.classList.add('ed-reveal');
      block.style.setProperty('--reveal-delay',Math.min(index%3,2)*65+'ms');
      observer.observe(block);
    });
    window.addEventListener('pageshow',event=>{if(event.persisted)blocks.forEach(block=>block.classList.add('is-revealed'));});
  }
})();
