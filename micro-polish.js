(() => {
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const tokens=getComputedStyle(document.documentElement);
 const duration=parseFloat(tokens.getPropertyValue('--slow')),easing=tokens.getPropertyValue('--ease-inout').trim();
 // Solve the x component once per frame so JS geometry uses the same CSS curve.
 const ease=t=>{
  if(t<=0)return 0;if(t>=1)return 1;
  let lo=0,hi=1,u=t;
  for(let i=0;i<12;i++){u=(lo+hi)/2;const x=3*(1-u)*(1-u)*u*.65+3*(1-u)*u*u*.35+u*u*u;if(x<t)lo=u;else hi=u;}
  return u*u*(3-2*u);
 };
 const dialogs=new WeakMap();
 const openDialog=dialog=>{
  const previous=dialogs.get(dialog),wasOpen=dialog.open;
  const style=wasOpen?getComputedStyle(dialog):null;
  const from={opacity:wasOpen?style.opacity:0,transform:wasOpen?style.transform:'translateY(10px) scale(.985)'};
  previous?.cancel();if(!wasOpen){dialog.showModal();void getComputedStyle(dialog,'::backdrop').opacity;}
  dialog.classList.add('is-visible');
  if(reduced.matches)return;
  const animation=dialog.animate([from,{opacity:1,transform:'none'}],{duration,easing});
  animation.id='portfolio-dialog-open';dialogs.set(dialog,animation);
  animation.finished.then(()=>{if(dialogs.get(dialog)===animation)dialogs.delete(dialog);}).catch(()=>{});
 };
 const closeDialog=dialog=>{
  if(!dialog.open||dialogs.get(dialog)?.id==='portfolio-dialog-close')return;
  const style=getComputedStyle(dialog),from={opacity:style.opacity,transform:style.transform};
  dialogs.get(dialog)?.cancel();dialog.classList.remove('is-visible');
  if(reduced.matches){dialogs.delete(dialog);dialog.close();return;}
  const animation=dialog.animate([from,{opacity:0,transform:'translateY(8px) scale(.99)'}],{duration,easing,fill:'forwards'});
  animation.id='portfolio-dialog-close';dialogs.set(dialog,animation);
  animation.finished.then(()=>{if(dialogs.get(dialog)!==animation)return;dialogs.delete(dialog);dialog.close();animation.cancel();}).catch(()=>{});
 };
 reduced.addEventListener('change',()=>{
  if(!reduced.matches)return;
  document.querySelectorAll('.photo-viewer[open]').forEach(dialog=>{
   const animation=dialogs.get(dialog),closing=animation?.id==='portfolio-dialog-close';
   animation?.cancel();dialogs.delete(dialog);if(closing)dialog.close();
  });
 });
 window.portfolioMotion={duration,easing,ease,openDialog,closeDialog};
 const hint=document.querySelector('.timeline-hint');
 const dismissHint=()=>{if(!hint||hint.classList.contains('is-dismissed'))return;hint.classList.add('is-dismissed');hint.setAttribute('aria-hidden','true');};
 document.querySelectorAll('#scatter,#gather,#timeline').forEach(b=>b.addEventListener('click',dismissHint));
 addEventListener('wheel',dismissHint,{once:true,passive:true});
 addEventListener('scroll',dismissHint,{once:true,passive:true});
 let dragStart=null;
 document.addEventListener('pointerdown',e=>{dragStart={id:e.pointerId,x:e.clientX,y:e.clientY};},{passive:true});
 document.addEventListener('pointermove',e=>{if(dragStart?.id===e.pointerId&&Math.hypot(e.clientX-dragStart.x,e.clientY-dragStart.y)>6){dismissHint();dragStart=null;}},{passive:true});
 document.addEventListener('pointerup',()=>dragStart=null,{passive:true});
 document.addEventListener('pointercancel',()=>dragStart=null,{passive:true});
 // Keep the visible address selectable, with no mail-client navigation.
 document.querySelectorAll('a[href^="mailto:"]').forEach(link=>{
  const button=document.createElement('button');button.type='button';button.className=link.className+' email-copy';
  button.dataset.email=link.getAttribute('href').slice(7).split('?')[0];button.textContent=link.textContent;
  button.setAttribute('aria-label',`复制邮箱：${button.dataset.email}`);link.replaceWith(button);
 });
 const toast=document.createElement('div');toast.className='copy-toast';toast.setAttribute('role','status');toast.setAttribute('aria-live','polite');toast.setAttribute('aria-atomic','true');document.body.append(toast);
 let toastTimer;
 const notify=message=>{clearTimeout(toastTimer);toast.textContent=message;toast.classList.add('is-visible');toastTimer=setTimeout(()=>toast.classList.remove('is-visible'),2300);};
 const fallbackCopy=text=>{
  const active=document.activeElement,selection=getSelection(),ranges=selection?[...Array(selection.rangeCount)].map((_,i)=>selection.getRangeAt(i).cloneRange()):[];
  const area=document.createElement('textarea');area.value=text;area.setAttribute('readonly','');area.style.cssText='position:fixed;top:0;left:-9999px;opacity:0';document.body.append(area);area.select();
  let success=false;try{success=document.execCommand('copy');}catch{success=false;}finally{area.remove();active?.focus({preventScroll:true});if(selection){selection.removeAllRanges();ranges.forEach(r=>selection.addRange(r));}}return success;
 };
 const emailTimers=new WeakMap();
 document.addEventListener('click',async event=>{
  const button=event.target.closest('.email-copy');if(!button)return;event.preventDefault();
  const text=button.dataset.email;let success=false;
  try{if(navigator.clipboard){await navigator.clipboard.writeText(text);success=true;}}catch{}
  if(!success)success=fallbackCopy(text);
  if(success&&button.closest('.profile-contact')){
   clearTimeout(toastTimer);toast.classList.remove('is-visible');clearTimeout(emailTimers.get(button));button.classList.add('is-copied');button.setAttribute('aria-label','已复制邮箱');
   toast.textContent='已复制邮箱';
   emailTimers.set(button,setTimeout(()=>{button.classList.remove('is-copied');button.setAttribute('aria-label',`复制邮箱：${text}`);},1800));
  }else notify(success?'已复制邮箱':'复制未完成，请长按邮箱复制');
 });
})();
