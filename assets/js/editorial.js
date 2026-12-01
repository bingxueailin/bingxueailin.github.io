(()=>{
  const intro=document.querySelector('.ab-intro');
  const compose=document.querySelector('[data-compose]');
  const status=document.querySelector('.ab-compose-status');
  function setComposition(value){
    intro.classList.toggle('is-recomposed',value);
    compose.setAttribute('aria-pressed',String(value));
    status.textContent=value?'另一种秩序，也成立。':'试试另一种秩序。';
  }
  if(compose){
    compose.addEventListener('click',()=>setComposition(!intro.classList.contains('is-recomposed')));
  }
  const active=document.querySelector('[data-active]');
  if(active){
    const label=document.querySelector('[data-active-label]');
    const message=document.querySelector('.ab-active-message');
    const messageText=document.querySelector('[data-active-message-text]');
    const close=document.querySelector('[data-active-close]');
    function closeMessage(){message.hidden=true;active.setAttribute('aria-expanded','false');active.focus();}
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
      intro.classList.toggle('is-idling',resting);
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
    const quests=["有一只海豹想鼓掌，结果把自己拍扁了。", "小明把数学书放进冰箱，想让知识冷静一下。", "程序员去买菜：要一个西瓜。如果有番茄，就买两个。于是他买了两个西瓜。", "一块石头很有礼貌，因为它总是石分感谢。", "冰箱为什么不爱说话？因为它有点冷。", "今天不想上班的云，申请了云休假。", "一条鱼忘记怎么游泳了。它开始沉思。", "小熊剪了指甲，变成了小能。", "这条笑话没有包袱，因为出门只带了手提袋。", "一根线走进酒吧，被拒绝了。它打了个结回来：我不是线，我是结。", "电梯讲了个笑话，大家的笑点都上去了。", "为什么书架总是很淡定？因为它很有书。"];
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
      const selected=['entries','bits'].includes(key)?key:null;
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
