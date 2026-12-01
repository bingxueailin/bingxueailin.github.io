(()=>{
  const shop=document.querySelector('.af-shop-body');
  if(!shop)return;
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const popup=shop.closest('[data-window]');
  const trigger=document.querySelector('[data-egg="shop"]');
  trigger?.addEventListener('click',()=>requestAnimationFrame(()=>{
    if(popup.hidden)return;
    const top=popup.offsetParent.getBoundingClientRect().top+popup.offsetTop;
    if(top<16||top+popup.offsetHeight>window.innerHeight-16){
      popup.scrollIntoView({block:'center',behavior:reduced?'auto':'smooth'});
    }
  }));
  function animate(node,cls){
    if(reduced)return;
    node.classList.remove(cls);
    void node.offsetWidth;
    node.classList.add(cls);
  }
  const signs=[
    {title:'还没开',note:'牌子先挂上。开店的事，稍后再说。'},
    {title:'进货中',note:'店主正在进货。指又买了没用的东西。'},
    {title:'临时营业',note:'只开三秒钟。你看这句话的时候已经结束了。'},
    {title:'今日休息',note:'昨日也是。明日正在申请。'},
    {title:'马上回来',note:'这个「马上」采用店主自己的计时单位。'},
    {title:'缓慢开门',note:'进度：已经把钥匙从左口袋换到右口袋。'},
    {title:'盘点中',note:'库存：一堆想法。现金：下次一定。'}
  ];
  let signIndex=0;
  const sign=shop.querySelector('[data-shop-sign]');
  sign.addEventListener('click',()=>{
    signIndex=(signIndex+1)%signs.length;
    const next=signs[signIndex];
    shop.querySelector('[data-shop-sign-title]').textContent=next.title;
    shop.querySelector('[data-shop-sign-note]').textContent=next.note;
    animate(sign,'af-sign-turn');
  });
  const tickets=[
    {items:[['勇气','× 1'],['拖延','× 2']],change:'下次一定',stamp:'已赊账'},
    {items:[['灵感','× 1'],['没用的知识','× 3']],change:'一个问号',stamp:'暂存一下'},
    {items:[['周末','× 1'],['待办','× 0']],change:'周一再说',stamp:'已预支'},
    {items:[['社交电量','× 1'],['已读不回','× 2']],change:'暂时离线',stamp:'已签收'},
    {items:[['撤回机会','× 1'],['嘴快','× 1']],change:'假装没看见',stamp:'已作废'},
    {items:[['早睡计划','× 1'],['再看一眼','× 9']],change:'明天一定',stamp:'又赊账'},
    {items:[['快乐','× 1'],['内耗','× 0']],change:'别找了',stamp:'店主请客'},
    {items:[['未命名文件','× 3'],['最终版','× 7']],change:'新建文件夹',stamp:'已存档'}
  ];
  let bag=[],lastTicket=0,printed=0;
  function nextTicket(){
    if(!bag.length){
      bag=tickets.map((_,i)=>i);
      for(let i=bag.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[bag[i],bag[j]]=[bag[j],bag[i]];}
      if(bag[bag.length-1]===lastTicket)[bag[0],bag[bag.length-1]]=[bag[bag.length-1],bag[0]];
    }
    lastTicket=bag.pop();
    return tickets[lastTicket];
  }
  shop.querySelector('[data-shop-print]').addEventListener('click',()=>{
    const ticket=nextTicket();
    printed++;
    shop.querySelector('[data-shop-ticket-number]').textContent=String(printed).padStart(4,'0');
    shop.querySelector('[data-shop-item-one]').textContent=ticket.items[0][0];
    shop.querySelector('[data-shop-quantity-one]').textContent=ticket.items[0][1];
    shop.querySelector('[data-shop-item-two]').textContent=ticket.items[1][0];
    shop.querySelector('[data-shop-quantity-two]').textContent=ticket.items[1][1];
    shop.querySelector('[data-shop-change]').textContent=ticket.change;
    shop.querySelector('[data-shop-stamp]').textContent=ticket.stamp;
    animate(shop.querySelector('.af-receipt'),'af-receipt-print');
  });
  document.querySelector('#ice-snow-keys').addEventListener('paperkeys:reset',event=>{
    if(event.detail.key!=='shop')return;
    signIndex=0;bag=[];lastTicket=0;printed=0;
    shop.querySelector('[data-shop-sign-title]').textContent=signs[0].title;
    shop.querySelector('[data-shop-sign-note]').innerHTML='牌子先挂上。<br>开店的事，稍后再说。';
    shop.querySelector('[data-shop-ticket-number]').textContent='0000';
    shop.querySelector('[data-shop-item-one]').textContent=tickets[0].items[0][0];
    shop.querySelector('[data-shop-quantity-one]').textContent=tickets[0].items[0][1];
    shop.querySelector('[data-shop-item-two]').textContent=tickets[0].items[1][0];
    shop.querySelector('[data-shop-quantity-two]').textContent=tickets[0].items[1][1];
    shop.querySelector('[data-shop-change]').textContent=tickets[0].change;
    shop.querySelector('[data-shop-stamp]').textContent=tickets[0].stamp;
    sign.classList.remove('af-sign-turn');
    shop.querySelector('.af-receipt').classList.remove('af-receipt-print');
  });
})();
