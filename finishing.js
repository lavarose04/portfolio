(()=>{
 // A home anchor targets the canvas; returning home must reveal the header too.
 if(document.querySelector('#home')){
  history.scrollRestoration='manual';
  const isTop=()=>['','#home','#top'].includes(location.hash);
  const toTop=()=>{scrollTo({top:0,left:0,behavior:'instant'});};
  addEventListener('pageshow',()=>{if(isTop()){toTop();requestAnimationFrame(toTop);}});
  addEventListener('hashchange',()=>{if(isTop())toTop();});
  document.querySelectorAll('a[href="#home"],a[href="#top"]').forEach(link=>link.addEventListener('click',event=>{
   event.preventDefault();const hash=link.getAttribute('href');
   if(location.hash!==hash)history.pushState(null,'',hash);
   toTop();
  }));
 }

 const wrapName=element=>{
  if(element.querySelector('.chinese-name'))return;
  const walker=document.createTreeWalker(element,NodeFilter.SHOW_TEXT),texts=[];let node;
  while(node=walker.nextNode())if(/（[^（）]+）/.test(node.textContent))texts.push(node);
  for(const text of texts){
   const fragment=document.createDocumentFragment();let end=0;
   for(const match of text.textContent.matchAll(/（[^（）]+）/g)){
    fragment.append(document.createTextNode(text.textContent.slice(end,match.index)));
    const span=document.createElement('span');span.className='chinese-name';span.style.display='inline-block';span.textContent=match[0];fragment.append(span);end=match.index+match[0].length;
   }
   fragment.append(document.createTextNode(text.textContent.slice(end)));text.replaceWith(fragment);
  }
 };
 const results=document.querySelector('#work-results');
 if(results){const update=()=>results.querySelectorAll('.work-card-caption h3').forEach(wrapName);update();new MutationObserver(update).observe(results,{childList:true,subtree:true});}
 const detail=document.querySelector('#project-detail');if(!detail)return;
 const id=window.portfolioProjectId;
 if(['tranquil-utopia','united-nations-candidate'].includes(id))detail.querySelectorAll('.detail-heading h1').forEach(wrapName);
 if(id==='lost-property')detail.querySelector('video source[src$="/intro.mp4"]')?.parentElement.classList.add('lost-intro-video');
 if(id==='super-jiwa'){
  const figure=detail.querySelector('.graduation-media-flow'),link=figure?.querySelector('a');
  if(link){
   const hint=document.createElement('span');hint.className='flow-zoom-hint';hint.textContent=' · 点击放大查看';figure.querySelector('figcaption')?.append(hint);link.style.cursor='zoom-in';
   // The existing viewer opens first; show this five-screen sheet at readable size.
   link.addEventListener('click',()=>{if(matchMedia('(max-width:700px)').matches)document.querySelector('dialog[open] #viewer-zoom')?.click();});
  }
 }
 const footer=detail.querySelector('.book-detail-links');
 if(footer){
  const home=[...footer.querySelectorAll('a')].find(a=>/回到首页/.test(a.textContent));
  const browse=[...footer.querySelectorAll('a')].find(a=>/继续浏览/.test(a.textContent));
  if(home){home.textContent='← 回到首页';footer.prepend(home);}
  if(browse){browse.textContent=browse.textContent.replace(/^[←→↗\s]+|[←→↗︎\s]+$/g,'').trim()+' →';footer.append(browse);}
 }
})();
