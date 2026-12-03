const guests={
  takaaki:{name:'诸伏高明',short:'高明',color:'#425875',lines:[
    '有朋自远方来——看来，今日不宜空杯。',
    '今日无案。倒是这杯茶，值得再续。',
    '门前既无风雪，便不妨多坐片刻。'
  ]},
  kansuke:{name:'大和敢助',short:'敢助',color:'#506451',lines:[
    '喝个茶还要先听你讲完典故？',
    '人都来了，稿子呢？……行，先喝茶。',
    '别看我。最后一块点心还在盘子里。'
  ]},
  yui:{name:'上原由衣',short:'由衣',color:'#9c554c',lines:[
    '敢ちゃん，先坐下吧。茶已经沏好了。',
    '案卷先合上，今天只登记来客。',
    '慢慢喝，茶壶里还有。'
  ]}
};
// The interaction state is independent from the modal and can be checked without a browser.
export function createNaganoGuestbook(){
  let visited,taps,knocks,matcha,longTerm,speaker,message,color;
  function reset(){
    visited=new Set();taps={takaaki:0,kansuke:0,yui:0};knocks=0;matcha=false;longTerm=false;
    speaker='门口的小纸条';message='点一下人物立绘，给来客斟杯茶。';color='#274b44';
  }
  reset();
  return {
    visit(key){
      if(!Object.hasOwn(guests,key))return false;
      const guest=guests[key];
      const wasReady=visited.size===3;
      visited.add(key);speaker=guest.name;message=guest.lines[taps[key]%guest.lines.length];
      taps[key]++;color=guest.color;
      if(key==='yui'&&taps[key]%3===0){
        matcha=true;message='今天不用问了，你的那份是抹茶。认出你的口味了。';color='#58723c';
      }
      if(key==='yui'&&matcha&&taps[key]%3===1){
        speaker='茶单背面';message='有～～ 抹茶给你留好了。';color='#58723c';
      }
      if(key==='kansuke'&&taps[key]%3===0){
        message='这已经是第三杯了。你把这里当无限流动性供给吗？';
      }
      if(!wasReady&&visited.size===3){
        longTerm=true;speaker=guests.takaaki.name;message='有些交情，不必日日估值。';color=guests.takaaki.color;
      }
      return true;
    },
    knock(){
      knocks=knocks%3+1;
      if(knocks===1){speaker='上原由衣';message='门开着呢，进来坐。';color=guests.yui.color;}
      else if(knocks===2){speaker='大和敢助';message='你不是已经进来了吗？';color=guests.kansuke.color;}
      else{speaker='诸伏高明 → 大和敢助';message='「既已三顾，想必不是来催稿的。」\n「他第一次就在里面。」';color='#274b44';}
    },
    reset,
    snapshot(){return{visited:[...visited],knocks,ready:visited.size===3,matcha,longTerm,speaker,message,color};}
  };
}

function mountNaganoGuestbook(){
  const page=document.querySelector('.gf-page');
  const dialog=page?.querySelector('#nagano-guestbook');
  const opener=page?.querySelector('[data-nagano-open]');
  if(!dialog||!opener)return;
  const closer=dialog.querySelector('[data-nagano-close]');
  const visitorButtons=[...dialog.querySelectorAll('[data-nagano-guest]')];
  const cups=[...dialog.querySelectorAll('[data-nagano-cup]')];
  const doorplate=dialog.querySelector('[data-nagano-knock]');
  const model=createNaganoGuestbook();
  let leaving=false;
  function render(){
    const state=model.snapshot();
    dialog.dataset.naganoStage=state.ready?'ready':'waiting';
    dialog.style.setProperty('--ng-speaker',state.color);
    dialog.querySelector('[data-nagano-receipt]').textContent=state.longTerm?'长期持有':'茶已斟好';
    dialog.querySelector('[data-nagano-speaker]').textContent=state.speaker;
    dialog.querySelector('[data-nagano-message]').textContent=state.message;
    dialog.querySelector('[data-nagano-progress]').textContent=state.ready?'三位茶已斟好 · 点人物可续茶。':'来客 '+state.visited.length+' / 3 · 点人物立绘斟茶。';
    visitorButtons.forEach(button=>button.setAttribute('aria-pressed',String(state.visited.includes(button.dataset.naganoGuest))));
    cups.forEach(cup=>{
      const key=cup.dataset.naganoCup,served=state.visited.includes(key);
      cup.dataset.served=String(served);
      cup.dataset.matcha=String(state.matcha&&key==='yui');
      cup.setAttribute('aria-label',guests[key].short+'的茶，'+(served?(state.matcha&&key==='yui'?'抹茶已经斟满':'已经斟满'):'等待斟满'));
    });
    doorplate.dataset.knocks=String(state.knocks);
  }
  opener.addEventListener('click',()=>{
    if(dialog.open)return;
    model.reset();render();dialog.showModal();closer.focus({preventScroll:true});
  });
  closer.addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',event=>{
    if(event.target!==dialog)return;
    const bounds=dialog.getBoundingClientRect();
    if(event.clientX<bounds.left||event.clientX>bounds.right||event.clientY<bounds.top||event.clientY>bounds.bottom)dialog.close();
  });
  dialog.addEventListener('close',()=>{
    if(dialog.open)return;
    model.reset();render();
    if(!leaving&&opener.isConnected)opener.focus({preventScroll:true});
  });
  visitorButtons.forEach(button=>button.addEventListener('click',()=>{
    if(model.visit(button.dataset.naganoGuest))render();
  }));
  doorplate.addEventListener('click',()=>{model.knock();render();});
  window.addEventListener('pagehide',()=>{
    leaving=true;if(dialog.open)dialog.close();model.reset();render();
  });
  window.addEventListener('pageshow',()=>{leaving=false;});
  render();
}
if(typeof document!=='undefined')mountNaganoGuestbook();
