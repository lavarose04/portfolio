(() => {
 const detail=document.querySelector('#project-detail');
 if(detail){
  const records=window.portfolioProjects||[];
  const id=window.portfolioProjectId;
  const current=records.find(p=>p.id===id||p.aliases?.includes(id));
  // Follow the same chronological order as the archive, with a complete loop.
  const sequence=records.filter(p=>p.isReal&&p.format!=='pending').slice().sort((a,b)=>b.year-a.year||(b.month||0)-(a.month||0));
  const index=sequence.findIndex(p=>p.id===current?.id);
  if(current&&index>=0&&sequence.length>1){
   const nav=document.createElement('nav');nav.className='project-pagination';nav.setAttribute('aria-label','继续浏览作品');
   for(const step of [-1,1]){
    const item=sequence[(index+step+sequence.length)%sequence.length];
    const link=document.createElement('a');link.className=step===1?'next-project':'previous-project';
    link.href=window.portfolioProjectHref(item.id);link.setAttribute('aria-label',`${step===1?'下一个作品':'上一个作品'}：${item.title}`);
    const label=document.createElement('span');label.className='next-project-label';label.textContent=step===1?'下一个作品 / NEXT →':'← 上一个作品 / PREVIOUS';
    const title=document.createElement('strong');title.textContent=item.title;link.append(label,title);nav.append(link);
   }
   detail.querySelector(':scope > .next-project')?.remove();
   detail.querySelector(':scope > .project-pagination')?.remove();
   const footer=detail.querySelector('.book-detail-links');if(footer)footer.before(nav);else detail.append(nav);
  }
 }
 // Keep ↗ for external/new-window links; internal navigation uses directional arrows.
 document.querySelectorAll('a[href]').forEach(link=>{
  const url=new URL(link.getAttribute('href'),location.href);
  if(url.origin!==location.origin||link.target==='_blank')return;
  const walker=document.createTreeWalker(link,NodeFilter.SHOW_TEXT);let node;
  while(node=walker.nextNode()){
   if(!node.textContent.includes('↗'))continue;
   node.textContent=node.textContent.replace(/↗[\uFE0E\uFE0F]?/g,'→');
   if(/^(回到|返回)/.test(node.textContent.trim()))node.textContent='← '+node.textContent.replace(/\s*→\s*$/,'').trim();
  }
 });
})();
