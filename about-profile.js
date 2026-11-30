// The same two profiles, with a visible switch and interruptible shared motion.
(()=>{
 const about=document.querySelector('#about'),toggle=document.querySelector('#profile-toggle');
 if(!about||!toggle)return;
 const portrait=about.querySelector('.about-portrait img'),personal=about.querySelector('#profile-personal'),professional=about.querySelector('#profile-professional');
 const details=about.querySelector('#profile-details'),englishName=about.querySelector('.profile-name [lang="en"]');
 const original={src:portrait.getAttribute('src'),alt:portrait.alt,width:portrait.getAttribute('width'),height:portrait.getAttribute('height'),name:englishName.textContent};
 const photo=new Image();photo.src='assets/lmy-portrait.webp';
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'),easing='cubic-bezier(.22,1,.36,1)';
 const nodes=[portrait,details,englishName];
 let desired=false,run=0,animations=[];
 const cancel=()=>{animations.forEach(a=>a.cancel());animations=[];};
 const label=active=>{
  toggle.setAttribute('aria-pressed',String(active));
  toggle.setAttribute('aria-label',active?'切换到 lavarose 日常介绍':'切换到 LMY 简历');
  toggle.innerHTML=`<span>${active?'@LMY':'@lavarose'}</span><svg class="profile-switch-icon" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M3 6h13m-3-3 3 3-3 3M17 14H4m3-3-3 3 3 3" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="profile-switch-hint">${active?'日常':'简历'}</span>`;
 };
 const render=active=>{
  personal.hidden=active;professional.hidden=!active;about.classList.toggle('is-professional',active);
  portrait.src=active?photo.src:original.src;portrait.alt=active?'李铭玥本人照片':original.alt;
  portrait.width=active?628:Number(original.width);portrait.height=active?747:Number(original.height);
  englishName.textContent=active?'Li Mingyue':original.name;
 };
 const safeHeading=()=>{
  const top=about.querySelector('#about-title').getBoundingClientRect().top,safe=innerWidth>700?96:24;
  if(top<safe)scrollTo({top:Math.max(0,scrollY+top-safe),behavior:reduced.matches?'instant':'smooth'});
 };
 label(false);
 toggle.addEventListener('click',async()=>{
  const token=++run;desired=!desired;const target=desired;label(target);
  if(!reduced.matches&&target&&!photo.complete){try{await photo.decode();}catch{}if(token!==run)return;}
  const current=nodes.map(node=>{const s=getComputedStyle(node);return{opacity:s.opacity,transform:s.transform};});
  cancel();details.setAttribute('aria-busy','true');
  if(reduced.matches){render(target);details.removeAttribute('aria-busy');safeHeading();return;}
  animations=nodes.map((node,i)=>node.animate([current[i],{opacity:0,transform:'translateY(-4px)'}],{duration:120,easing,fill:'forwards'}));
  await Promise.allSettled(animations.map(a=>a.finished));if(token!==run)return;
  render(target);safeHeading();cancel();
  animations=nodes.map(node=>node.animate([{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:280,easing,fill:'both'}));
  await Promise.allSettled(animations.map(a=>a.finished));if(token!==run)return;
  cancel();details.removeAttribute('aria-busy');
 });
 reduced.addEventListener('change',()=>{
  if(!reduced.matches)return;++run;cancel();render(desired);label(desired);details.removeAttribute('aria-busy');
 });
})();
