const replies={
  marisa:[
    '借一本。还书的日期，先写「下次」。',
    '两本也算一本。因为可以摞在一起。',
    '不是忘了还，是它们已经熟悉我家书架了。',
    '这本讲时间魔法。还书日期应该能商量吧。'
  ],
  alice:[
    '人偶负责搬书，我负责提醒：这是借的。',
    '递一本书，不等于替你写一张借条。',
    '等一下，那本是人偶的底座。'
  ]
};
export function createLibraryBorrowing(){
  let borrowed,deliveries,checks,marisaTurns,speaker,message,motion;
  function reset(){
    borrowed=0;deliveries=0;checks=0;marisaTurns=0;
    speaker='图书馆门口';message='点人物，看看今天谁来借书。';motion='none';
  }
  reset();
  return {
    act(actor){
      if(actor==='marisa'){
        borrowed++;speaker='雾雨魔理沙';message=replies.marisa[marisaTurns%replies.marisa.length];marisaTurns++;motion='borrow';
      }else if(actor==='patchouli'){
        checks++;speaker='帕秋莉';motion='check';
        message=borrowed===0?'门开着。书先登记，再拿走。':checks%3===0?'爱丽丝，帮我看着她。':borrowed===1?'书可以借。借书条别跟着一起借走。':'登记一下：借出 '+borrowed+' 本，归还日期仍在「下次」。';
      }else if(actor==='alice'){
        message=replies.alice[deliveries%replies.alice.length];borrowed++;deliveries++;speaker='爱丽丝';motion='puppet';
      }else return false;
      return true;
    },
    reset,
    snapshot(){return{borrowed,deliveries,checks,speaker,message,motion};}
  };
}
function mountFriendsLibrary(){
  const art=document.querySelector('.gf-library-art');
  if(!art)return;
  const model=createLibraryBorrowing();
  const flight=art.querySelector('.gf-library-flight');
  const count=art.querySelector('[data-library-count]');
  function render(animate=false){
    const state=model.snapshot();
    art.querySelector('[data-library-speaker]').textContent=state.speaker;
    art.querySelector('[data-library-message]').textContent=state.message;
    count.textContent='借出 '+state.borrowed+' 本';
    art.dataset.libraryActor=state.motion==='check'?'patchouli':state.motion==='puppet'?'alice':state.motion==='borrow'?'marisa':'idle';
    flight.classList.remove('is-borrowing','is-delivering');
    if(animate&&['borrow','puppet'].includes(state.motion)){
      void flight.getBoundingClientRect();
      flight.classList.add(state.motion==='puppet'?'is-delivering':'is-borrowing');
    }
  }
  art.querySelectorAll('[data-library-actor]').forEach(button=>button.addEventListener('click',()=>{
    if(model.act(button.dataset.libraryActor))render(true);
  }));
  flight.addEventListener('animationend',()=>flight.classList.remove('is-borrowing','is-delivering'));
  window.addEventListener('pagehide',()=>{model.reset();render();});
  render();
}
if(typeof document!=='undefined')mountFriendsLibrary();
