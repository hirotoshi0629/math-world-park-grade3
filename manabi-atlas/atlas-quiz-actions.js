// The same dock serves input, choice, fraction and mixed-unit questions.
(function(){
 const quiz=document.getElementById('quiz'),next=document.getElementById('nextBtn');
 const feedback=document.getElementById('feedback');
 if(!quiz||!next||!feedback)return;
 const actions=next.closest('.actions');
 if(!actions||!actions.parentNode)return;
 const panel=document.createElement('div');
 panel.className='quiz-action-panel';
 feedback.before(panel);
 panel.append(feedback,actions);
 function sync(){
  const answered=!next.hidden&&quiz.classList.contains('active');
  const wasAnswered=panel.classList.contains('is-answered');
  panel.classList.toggle('is-answered',answered);
  document.body.classList.toggle('quiz-has-answer',answered);
  if(answered){
   document.body.style.setProperty('--quiz-dock-space',Math.ceil(panel.getBoundingClientRect().height+16)+'px');
   const active=document.activeElement;
   if(active instanceof HTMLInputElement)active.blur();
   if(!wasAnswered)next.focus({preventScroll:true});
  }else document.body.style.removeProperty('--quiz-dock-space');
 }
 const observer=new MutationObserver(sync);
 observer.observe(next,{attributes:true,attributeFilter:['hidden']});
 observer.observe(quiz,{attributes:true,attributeFilter:['class']});
 if(typeof ResizeObserver!=='undefined'){
  const resize=new ResizeObserver(()=>{if(panel.classList.contains('is-answered'))document.body.style.setProperty('--quiz-dock-space',Math.ceil(panel.getBoundingClientRect().height+16)+'px')});
  resize.observe(panel);
 }
 window.addEventListener('resize',sync);
 sync();
})();
