(()=>{
 const detail=document.querySelector('#project-detail');if(!detail)return;
 const topbar=detail.querySelector('.project-topbar'),series=detail.querySelector('.graduation-project-nav');
 if(topbar&&series)topbar.insertBefore(series,topbar.querySelector('.project-tools'));
 const heading=detail.querySelector('.detail-heading'),title=heading?.querySelector('h1');
 if(title?.textContent.trim().startsWith('《'))title.classList.add('optical-title');
 const subtitle=heading?.querySelector(':scope > span');
 if(subtitle&&title?.textContent.includes('交互海报')&&subtitle.textContent.includes('交互海报'))subtitle.remove();
 const external=detail.querySelector('.poster-external');
 if(external){external.textContent='打开交互海报 ↗';external.closest('.poster-experience')?.querySelector('p')?.remove();}
})();
