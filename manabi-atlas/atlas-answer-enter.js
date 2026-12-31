// Submit only answer fields. Leave IME confirmation and other controls alone.
(function(){
 const area=document.getElementById('answerArea');
 const check=document.getElementById('checkBtn');
 if(!area||!check)return;
 area.addEventListener('keydown',event=>{
  if(event.key!=='Enter'||event.isComposing||event.keyCode===229||event.repeat)return;
  const input=event.target;
  if(!(input instanceof HTMLInputElement)||!input.matches('#answerInput, #fractionNum, #fractionDen, .composite-input'))return;
  if(check.hidden||check.disabled)return;
  event.preventDefault();
  check.click();
 });
})();
