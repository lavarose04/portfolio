(()=>{
 const detail=document.querySelector('#project-detail');
 if(detail){
  detail.querySelectorAll('.book-carousel-track,.scene-pan').forEach(track=>{
   const owner=track.closest('.book-carousel')||track.parentElement;
   const hints=[...owner.querySelectorAll('.book-carousel-hint,.scene-pan-hint,.scene-hint')];
   if(!hints.length)return;
   let intent=false,finished=false,start=track.scrollLeft;
   const arm=()=>{if(!intent){start=track.scrollLeft;intent=true;}};
   track.addEventListener('pointerdown',arm,{passive:true});
   track.addEventListener('wheel',e=>{if(e.deltaX||e.shiftKey)arm();},{passive:true});
   track.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key))arm();});
   owner.querySelectorAll('[data-page-next],[data-page-prev]').forEach(b=>b.addEventListener('click',arm));
   track.addEventListener('scroll',()=>{
    if(finished||!intent||Math.abs(track.scrollLeft-start)<2)return;
    finished=true;hints.forEach(hint=>{hint.classList.add('gallery-hint-dismissed');hint.setAttribute('aria-hidden','true');});
   },{passive:true});
  });
 }
 const edgeImages=root=>{
  root.querySelectorAll('#project-detail img,.work-card-image img,.work-card-image svg').forEach(img=>{
   const dims=window.portfolioImageSizes?.[img.getAttribute('src')];
   if(dims){if(!img.hasAttribute('width'))img.setAttribute('width',dims[0]);if(!img.hasAttribute('height'))img.setAttribute('height',dims[1]);}
   if(img.tagName==='IMG')img.setAttribute('decoding','async');
   if(img.closest('.poti-sketch')||img.matches('.poti-wordmark'))return;
   const owner=img.closest('a.book-photo-open,.project-supplied-image>a,.graduation-media-image>a,.spring-overview>a,figure>a,.work-card-image');
   if(owner)owner.classList.add('media-edge');else img.classList.add('media-image-edge');
  });
 };
 edgeImages(document);
 const results=document.querySelector('#work-results');
 if(results)new MutationObserver(()=>edgeImages(results)).observe(results,{childList:true,subtree:true});
})();
