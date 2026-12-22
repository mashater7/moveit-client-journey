(() => {
  'use strict';
  const one = selector => document.querySelector(selector);
  const all = selector => [...document.querySelectorAll(selector)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const menu = one('#index-menu');
  one('#open-index').onclick = () => menu.showModal();
  menu.addEventListener('click', event => {
    if (event.target.closest('a,.index-top button') || event.clientX < menu.getBoundingClientRect().left) menu.close();
  });

  const details = one('#benefit');
  const cards = all('.green-condition-choice');
  function openBenefit(key) {
    details.querySelector('#benefit-title')?.removeAttribute('id');
    all('.green-condition-panel').forEach(panel => panel.hidden = panel.id !== 'at-panel-' + key);
    one('#at-panel-' + key + ' h3').id = 'benefit-title';
    details.showModal();
    details.scrollTop = 0;
    dispatchEvent(new Event('moveit:scenechange'));
  }
  cards.forEach((button,i) => {
    button.onclick = () => openBenefit(button.id.slice(7));
    button.onkeydown = e => {
      const target = {ArrowLeft:i-1,ArrowRight:i+1,Home:0,End:cards.length-1}[e.key];
      if (target === undefined) return;
      e.preventDefault();
      cards[(target+cards.length)%cards.length].focus();
    };
  });
  details.onclick = e => {
    if (e.target === details || e.target.closest('button,a')) details.close();
  };
  window.moveitGreenPreview = {ready:true};

  const covers = {
    office:['home-restored/photos/7217856','Перенос коробок с пометкой для офиса'],
    documents:['home-restored/photos/7464731','Маркировка упакованной коробки'],
    tech:['home-restored/photos/7464708','Коробка с пометкой о хрупком содержимом'],
    furniture:['home-restored/photos/7464662','Перенос дивана'],
    boxes:['hero-photo-concepts/photos/packing','Упаковка хрупких вещей'],
    access:['moving-photo-picks/loading-5025669','Подъезд фургона к дому']
  };
  function refreshCovers() {
    for (const [id,[file,alt]] of Object.entries(covers)) {
      const image = one('#preparation-featured a[href="#guide/'+id+'"] .editorial-cover img');
      if (!image || image.src.endsWith(file+'.jpg')) continue;
      image.dataset.seriousPhoto = 'true';
      image.src = 'assets/'+file+'.jpg';
      image.alt = alt + ' (иллюстрация)';
    }
  }
  refreshCovers();
  new MutationObserver(refreshCovers).observe(one('#preparation'),{childList:true,subtree:true});

  // Tap a moving excerpt to read its unabridged text with the feed frozen in place.
  const wall = one('.review-wall');
  const reader = one('#review-detail');
  const columns = all('.review-column');
  const toggle = one('#route-toggle');
  let inView=false;
  const tracks = columns.map((column,i) => {
    const group = column.firstElementChild;
    for(const card of group.children){
      const open=document.createElement('button');
      open.className='read-review';
      open.setAttribute('aria-label','Читать отзыв полностью. '+card.querySelector('strong').textContent);
      open.setAttribute('aria-haspopup','dialog');
      card.append(open);
    }
    // Keep a full spare cycle even with a very wide column and short excerpts.
    for(let k=0;k<2;k++){
      const copy=group.cloneNode(true);
      copy.setAttribute('aria-hidden','true');
      copy.querySelectorAll('button').forEach(b=>b.tabIndex=-1);
      column.append(copy);
    }
    const animation=column.animate([{transform:'translateY(0)'},{transform:'translateY(-33.333333%)'}],
      {duration:40000,direction:i?'reverse':'normal',iterations:Infinity});
    animation.pause();
    new ResizeObserver(()=>{
      if(!group.offsetHeight)return;
      const progress=animation.currentTime/animation.effect.getTiming().duration;
      const duration=group.offsetHeight*1000/18;
      animation.effect.updateTiming({duration});
      animation.currentTime=progress*duration;
    }).observe(group);
    return animation;
  });
  function autoMotion(){return toggle.getAttribute('aria-pressed')==='true'}
  function setMotion() {
    const reading=!autoMotion() || wall.matches(':focus-within') && wall.querySelector(':focus-visible');
    wall.classList.toggle('reading',!!reading);
    tracks.forEach(a => !reading && !reader.open && inView && !document.hidden ? a.play() : a.pause());
  }
  wall.onclick=e=>{
    const card=e.target.closest('figure');
    if(!card)return;
    const full=card.cloneNode(true);
    full.querySelector('button').remove();
    reader.querySelector('div').replaceChildren(full);
    reader.showModal();
    setMotion();
  };
  reader.onclick=e=>{if(e.target===reader||e.target.closest('button'))reader.close()};
  reader.onclose=setMotion;
  wall.onfocusin=setMotion;
  wall.onfocusout=()=>requestAnimationFrame(setMotion);
  new MutationObserver(setMotion).observe(toggle,{attributes:true,attributeFilter:['aria-pressed']});
  document.addEventListener('visibilitychange',setMotion);
  new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;setMotion()}).observe(wall);
  const chart=one('.review-summary');
  new IntersectionObserver(([entry],observer)=>{
    if(!entry.isIntersecting)return;
    chart.classList.add('filled');
    observer.disconnect();
  },{threshold:.35}).observe(chart);
  setMotion();

  // Touch can take over the logo strip at any position. Only the first list is announced.
  document.addEventListener('DOMContentLoaded',()=>{
    const marquee=one('#client-marquee'),track=one('.client-track');
    const original=track.firstElementChild;
    track.replaceChildren(original);
    for(let i=0;i<4;i++){
      const copy=original.cloneNode(true);
      copy.classList.add('client-copy');
      copy.setAttribute('aria-hidden','true');
      track.append(copy);
    }
    let active=false,held=false,run=0,t=0,until=0,x=0;
    function tick(now){
      run=0;
      if(!active||!autoMotion()||document.hidden)return;
      const span=original.offsetWidth;
      if(!held&&now>until&&span){
        x=(x+Math.min(50,now-t)*.032)%span;
        marquee.scrollLeft=x;
      }else x=marquee.scrollLeft;
      t=now;
      run=requestAnimationFrame(tick);
    }
    const start=()=>{if(!run)run=requestAnimationFrame(tick)};
    marquee.onpointerdown=()=>{held=true};
    const release=()=>{if(held){held=false;until=performance.now()+1900}};
    addEventListener('pointerup',release);
    addEventListener('pointercancel',release);
    marquee.onwheel=()=>{until=performance.now()+1900};
    new IntersectionObserver(([entry])=>{active=entry.isIntersecting;start()}).observe(marquee);
    new MutationObserver(()=>{marquee.classList.toggle('manual',!autoMotion());start()}).observe(toggle,{attributes:true,attributeFilter:['aria-pressed']});
    document.addEventListener('visibilitychange',start);
    marquee.classList.toggle('manual',reduce.matches);
  });

  // The card under the fingertip rises. Native vertical scrolling remains available.
  const grid=one('.green-condition-bento');
  let origin=null,dragged=false;
  function highlight(card){
    cards.forEach(c=>c.classList.toggle('raised',c===card));
  }
  grid.onpointerdown=e=>{
    if(!e.isPrimary || e.button)return;
    origin=e.clientX;
    dragged=false;
    highlight(e.target.closest('button'));
  };
  grid.onpointermove=e=>{
    if(!e.isPrimary||origin===null)return;
    if(Math.abs(e.clientX-origin)>10)dragged=true;
    highlight(document.elementFromPoint(e.clientX,e.clientY)?.closest('.green-condition-choice'));
  };
  function lower(){origin=null;highlight(null)}
  addEventListener('pointerup',lower);
  addEventListener('pointercancel',lower);
  grid.addEventListener('click',e=>{if(dragged&&e.detail){e.stopPropagation();dragged=false}},true);

  // Only the photograph and its registered route line move. Keep the copy stable.
  const hero = one('#main'), scene = one('.scene');
  let frame = 0;
  function paint() {
    frame = 0;
    if (reduce.matches) {
      scene.style.removeProperty('--drift');
      return;
    }
    const first = hero.getBoundingClientRect();
    if (first.bottom >= 0) {
      const offset = Math.min(44,Math.max(0,-first.top)*.09);
      scene.style.setProperty('--drift',offset+'px');
    }
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(paint);
  }
  addEventListener('scroll', schedule, {passive:true});
  addEventListener('resize', schedule);
  reduce.addEventListener('change',schedule);
  addEventListener('moveit:scenechange',schedule);
  schedule();

})();
