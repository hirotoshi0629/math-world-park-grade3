(function(){
 const quiz=document.getElementById('quiz');
 const area=document.getElementById('answerArea');
 const memo=quiz?.querySelector('.memo');
 const panel=quiz?.querySelector('.quiz-action-panel');
 if(!quiz||!area||!memo||!panel)return;
 const toggle=document.createElement('button');
 toggle.type='button';toggle.className='quiet memo-toggle';toggle.hidden=true;
 toggle.setAttribute('aria-controls','memoCanvas');
 memo.before(toggle);
 let expanded=false;
 function displayMemo(){
  const choice=!!area.querySelector('.choices')&&!quiz.classList.contains('written-multiplication');
  toggle.hidden=!choice;
  memo.hidden=choice&&!expanded;
  toggle.textContent=expanded?'メモをとじる':'メモ・計算スペースを開く';
  toggle.setAttribute('aria-expanded',String(expanded));
 }
 toggle.onclick=()=>{
  expanded=!expanded;displayMemo();
  if(expanded&&typeof resizeCanvas==='function')resizeCanvas();
 };
 function dock(){
  const active=quiz.classList.contains('active')&&!quiz.classList.contains('written-multiplication');
  document.body.classList.toggle('quiz-compact-active',active);
  if(active)document.body.style.setProperty('--quiz-compact-dock',Math.ceil(panel.getBoundingClientRect().height+10)+'px');
  else document.body.style.removeProperty('--quiz-compact-dock');
 }
 new MutationObserver(()=>{expanded=false;displayMemo();dock()}).observe(area,{childList:true});
 new MutationObserver(()=>{displayMemo();dock()}).observe(quiz,{attributes:true,attributeFilter:['class']});
 if(typeof ResizeObserver!=='undefined')new ResizeObserver(dock).observe(panel);
 window.addEventListener('resize',dock);
 displayMemo();dock();
})();
