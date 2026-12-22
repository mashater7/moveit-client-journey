(() => {
  'use strict';
  const $ = (selector, parent=document) => parent.querySelector(selector);
  const all = (selector, parent=document) => [...parent.querySelectorAll(selector)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  // The shared prototype accepts repeated dots and empty email segments.
  // Keep its telephone, draft and result handling intact.
  const contact = $('#short-contact');
  $('#short-request-form').addEventListener('submit', e => {
    const value=contact.value.trim();
    if (!value.includes('@') || !/(^\.|\.@|@\.|\.\.|\.$)/.test(value)) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    $('#short-contact-error').hidden=false;
    contact.setAttribute('aria-invalid','true');
    contact.focus();
  }, true);
  const menu = $('.menu'), nav = $('#main-links');
  function showMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
  }
  menu.onclick = () => {
    showMenu(!nav.classList.contains('open'));
    if (nav.classList.contains('open')) $('a',nav).focus({preventScroll:true});
  };
  document.addEventListener('click', e => { if (!menu.contains(e.target)) showMenu(false) });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      showMenu(false);
      menu.focus();
    }
  });
  document.addEventListener('focusin', e => {if (!e.target.closest('.site-header')) showMenu(false)});
  function keyIndex(e, index, length) {
    if (e.key === 'Home') return 0;
    if (e.key === 'End') return length - 1;
    if (['ArrowRight','ArrowDown'].includes(e.key)) return (index+1)%length;
    if (['ArrowLeft','ArrowUp'].includes(e.key)) return (index+length-1)%length;
  }
  const conditions = all('.eb-promise'), art = all('.condition-art img');
  function condition(i) {
    conditions.forEach((button, k) => {
      const active = k === i;
      button.setAttribute('aria-selected',String(active));
      button.tabIndex = active ? 0 : -1;
      document.getElementById(button.getAttribute('aria-controls')).setAttribute('aria-hidden',String(!active));
      document.getElementById(button.id.replace('at-tab-', 'at-panel-')).hidden = !active;
      art[k].setAttribute('aria-hidden',String(!active));
    });
    $('.eb-selected-name').textContent = conditions[i].textContent.trim();
  }
  conditions.forEach((el,i) => {
    el.onclick = () => condition(i);
    el.onkeydown = e => {
      const k = keyIndex(e,i,conditions.length);
      if(k === undefined) return;
      e.preventDefault();
      condition(k);
      conditions[k].focus({preventScroll:true});
    };
  });
  condition(0);
  // Let the OS handle touch and trackpad velocity. Buttons can redirect a moving track.
  function gallery(container, trackSelector) {
    const root=$(container), track=$(trackSelector,root);
    const items=[...track.children], tabs=all('[data-ep-step]',root), dots=all('.dots i',root);
    const prev=$('[data-turn="-1"]',root), next=$('[data-turn="1"]',root);
    const counter=$('.letter-index',root);
    const max=()=>track.scrollWidth-track.clientWidth;
    const offset=i=>Math.min(max(),items[i].offsetLeft-items[0].offsetLeft);
    let active=-1, target=null;
    function display(i) {
      prev.disabled=i===0;
      next.disabled=offset(i)>=max()-1;
      if(i===active) return;
      if(counter){
        counter.textContent=(i+1)+' из '+items.length;
        items.forEach((item,k)=>item.setAttribute('aria-hidden',String(i!==k)));
        if(active!==-1 && !reduced.matches) track.parentElement.animate([
          {transform:'none'}, {transform:'translateY(-9px) rotate(-.65deg)'}, {transform:'none'}
        ],{duration:440,easing:'ease-in-out'});
      }
      active=i;
      root.dataset.current=String(i);
      dots.forEach((dot,k)=>dot.classList.toggle('on',k===i));
      tabs.forEach((tab,k)=>{
        tab.setAttribute('aria-selected',String(i===k));
        tab.tabIndex=i===k?0:-1;
        items[k].setAttribute('aria-hidden',String(i!==k));
        items[k].inert=i!==k;
      });
      if(tabs.length) {
        $('.ep-count').textContent='0'+(i+1)+' / 05';
        root.dataset.epCurrent=String(i);
      }
    }
    function sync() {
      if(!track.clientWidth || target!==null) return;
      const distance=k=>Math.abs(offset(k)-track.scrollLeft);
      let i=0;
      for(let k=1;k<items.length;k++) if(distance(k)<distance(i)) i=k;
      display(i);
    }
    function go(i,instant=false) {
      i=Math.max(0,Math.min(items.length-1,i));
      display(i);
      const left=offset(i);
      const direct=instant || reduced.matches || Math.abs(track.scrollLeft-left)<1;
      target=direct?null:i;
      track.scrollTo({left,behavior:direct?'instant':'smooth'});
    }
    track.addEventListener('scroll',sync,{passive:true});
    track.addEventListener('scrollend',()=>{
      if(target!==null && Math.abs(track.scrollLeft-offset(target))>1) return;
      target=null;
      sync();
    });
    for(const event of ['pointerdown','wheel','touchstart']) track.addEventListener(event,()=>{target=null},{passive:true});
    prev.onclick=e=>go(active-1,e.detail===0);
    next.onclick=e=>go(active+1,e.detail===0);
    tabs.forEach((tab,i)=>{
      tab.onclick=e=>go(i,e.detail===0);
      tab.onkeydown=e=>{
        const k=keyIndex(e,i,tabs.length);
        if(k===undefined)return;
        e.preventDefault();
        go(k,true);
        tabs[k].focus({preventScroll:true});
      };
    });
    track.onkeydown=e=>{
      if(e.target!==track || !['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
      e.preventDefault();
      go(keyIndex(e,active,items.length),true);
    };
    // A mouse has no native pan. Capture after intent, project release speed to a snap point.
    let drag=null;
    track.addEventListener('dragstart',e=>e.preventDefault());
    track.addEventListener('pointerdown',e=>{
      if(e.pointerType!=='mouse'||e.button!==0)return;
      const left=track.scrollLeft;
      track.scrollTo({left,behavior:'instant'});
      drag={x:e.clientX,left,id:e.pointerId,history:[],moving:false};
    });
    track.addEventListener('pointermove',e=>{
      if(!drag||drag.id!==e.pointerId||!e.buttons)return;
      const dx=drag.x-e.clientX;
      if(!drag.moving && Math.abs(dx)<7)return;
      if(!drag.moving) {
        drag.moving=true;
        track.setPointerCapture(e.pointerId);
        track.style.scrollSnapType='none';
      }
      track.scrollLeft=drag.left+dx;
      drag.history.push([e.timeStamp,track.scrollLeft]);
      drag.history=drag.history.filter(([t])=>e.timeStamp-t<100);
    });
    function finish(e) {
      if(!drag||drag.id!==e.pointerId)return;
      const old=drag;
      drag=null;
      if(!old.moving)return;
      const [time,start]=old.history[0], left=track.scrollLeft;
      const velocity=e.type==='pointerup'?(left-start)/Math.max(12,e.timeStamp-time):0;
      const goal=left+velocity*145;
      let i=0;
      for(let k=1;k<items.length;k++) if(Math.abs(offset(k)-goal)<Math.abs(offset(i)-goal))i=k;
      track.style.scrollSnapType='';
      go(i);
    }
    for(const event of ['pointerup','pointercancel','lostpointercapture']) track.addEventListener(event,finish);
    new ResizeObserver(()=>{if(track.clientWidth && !drag) go(Math.max(active,0),true)}).observe(track);
    display(0);
  }
  gallery('.showcase','.film');
  gallery('#move-types','.visual-type-grid');
  gallery('.ep-theatre','.ep-scenes');
  gallery('.maps-widget-preview','.customer-review-list');

  // Use a separate photo set for the preparation library, including after a return from an article.
  const covers=[
    ['home-restored/photos/7217856.jpg','Перенос офисных вещей'],
    ['serious/photos/move-discussion.jpg','Согласование перечня перед переездом'],
    ['home-restored/photos/7464731.jpg','Маркировка упакованной техники']
  ];
  function guideCovers() {
    all('#preparation-featured .editorial-cover img').slice(0,3).forEach((img,i)=>{
      const [file,alt]=covers[i];
      img.dataset.seriousPhoto='true';
      if(!img.src.endsWith(file)) img.src='assets/'+file;
      img.alt=alt;
    });
  }
  document.addEventListener('DOMContentLoaded',()=>{
    guideCovers();
    new MutationObserver(guideCovers).observe($('#preparation'),{childList:true,subtree:true});
  });
})();
