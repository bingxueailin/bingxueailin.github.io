(()=>{
  const page=document.querySelector('.gf-page');
  if(!page)return;
  const dialog=page.querySelector('.gf-dialog');
  const opener=page.querySelector('[data-guest-open]');
  const closer=page.querySelector('[data-guest-close]');
  let copyRequest=0;
  opener.addEventListener('click',()=>{
    if(!dialog.open)dialog.showModal();
    closer.focus();
  });
  closer.addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',event=>{
    if(event.target!==dialog)return;
    const r=dialog.getBoundingClientRect();
    if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();
  });
  dialog.addEventListener('close',()=>{
    copyRequest++;
    count=0;
    delete corner.dataset.teaMode;
    label.textContent='茶杯待机中';
    message.textContent='投稿可以慢慢写。茶杯可以先点。';
    cup.classList.remove('is-tapped');
    page.querySelector('[data-guest-copy-status]').textContent='';
    opener.focus();
  });
  page.querySelector('[data-guest-copy]').addEventListener('click',async()=>{
    const request=++copyRequest;
    const status=page.querySelector('[data-guest-copy-status]');
    try{
      await navigator.clipboard.writeText('bingxueailin@outlook.com');
      if(dialog.open&&request===copyRequest)status.textContent='邮箱复制好了，等你来信。';
    }catch{
      if(dialog.open&&request===copyRequest)status.textContent='可以长按或选中上面的邮箱地址复制。';
    }
  });
  const cup=page.querySelector('[data-guest-tea]');
  const corner=page.querySelector('[data-guest-tea-corner]');
  const label=page.querySelector('[data-guest-tea-label]');
  const message=page.querySelector('[data-guest-tea-message]');
  const surprises=[
    {mode:'fortune',label:'杯底签 / 茶吉',text:'宜写两句。忌把标题改到天亮。'},
    {mode:'radio',label:'茶杯广播',text:'本杯提供 Ctrl + 茶 服务。保存一下，再喝一口。'},
    {mode:'visitor',label:'临时来客',text:'一只句号坐下了。它说：。'},
    {mode:'note',label:'桌上小纸条',text:'茶已经续了三杯。文档还是「未命名文档（最终版2）」。'},
    {mode:'fortune',label:'杯底签 / 空格',text:'抽到一个空格：　。请合理使用。'},
    {mode:'visitor',label:'有人敲门',text:'来的是灵感。它说走错了，然后留下了一个标题。'},
    {mode:'radio',label:'茶杯广播',text:'你点了一个点心。虽然这里暂时没有点心。'},
    {mode:'note',label:'续杯成功',text:'这杯叫随笔。因为它刚刚随手把笔拿走了。'}
  ];
  let count=0;
  cup.addEventListener('click',()=>{
    const item=surprises[count%surprises.length];
    count++;
    corner.dataset.teaMode=item.mode;
    label.textContent=item.label;
    message.textContent=item.text;
    cup.classList.remove('is-tapped');
    void cup.offsetWidth;
    cup.classList.add('is-tapped');
  });
})();
