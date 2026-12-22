document.addEventListener('DOMContentLoaded', () => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const ease = getComputedStyle(document.documentElement).getPropertyValue('--ease-out').trim();
  const orbit = $('.orbit');
  const glint = orbit.querySelector('path').cloneNode();
  glint.classList.add('route-glint');
  orbit.append(glint);
  const toggle = $('#route-toggle');
  function setRoute(enabled){
    toggle.setAttribute('aria-pressed',String(enabled));
    orbit.classList.toggle('route-still',!enabled);
  }
  toggle.addEventListener('click',()=>setRoute(toggle.getAttribute('aria-pressed')!=='true'));
  reduced.addEventListener('change',()=>setRoute(!reduced.matches));
  setRoute(!reduced.matches);
  new IntersectionObserver(([entry])=>{
    glint.style.animationPlayState=entry.isIntersecting?'running':'paused';
  }).observe(orbit);

  // Native scroll snap follows the finger and handles a change of direction in flight.
  const story = $('#how-we-work'),stage=$('.story-stage');
  const frames=[...stage.children],chapters=[...$('.story-strip').children];
  let index=0;
  function displayStep(next){
    index=next;
    frames.forEach((frame,i)=>{
      frame.setAttribute('aria-hidden',String(i!==index));
      chapters[i].setAttribute('aria-current',String(i===index));
      chapters[i].classList.toggle('past',i<index);
    });
  }
  function go(next){
    next=(next+frames.length)%frames.length;
    stage.scrollTo({left:next*stage.clientWidth,behavior:reduced.matches?'instant':'smooth'});
    if(reduced.matches)syncStep();
  }
  function syncStep(){
    if(!stage.clientWidth)return;
    const progress=Math.max(0,Math.min(4,stage.scrollLeft/stage.clientWidth));
    story.style.setProperty('--journey',progress/4);
    if(index!==Math.round(progress))displayStep(Math.round(progress));
  }
  stage.addEventListener('scroll',syncStep,{passive:true});
  new ResizeObserver(()=>{stage.scrollTo({left:index*stage.clientWidth,behavior:'instant'});syncStep()}).observe(stage);
  chapters.forEach((button,i)=>button.onclick=()=>go(i));
  story.onkeydown=e=>{
    if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
    e.preventDefault();
    const from=chapters.includes(e.target)?chapters.indexOf(e.target):index;
    const next=(from+(e.key==='ArrowRight'?1:4))%5;
    go(next);chapters[next].focus({preventScroll:true});
  };
  displayStep(0);
  const description=$('#short-description');
  function fitDescription(){
    description.style.height='auto';
    description.style.height=Math.min(120,description.scrollHeight)+'px';
  }
  description.addEventListener('input',fitDescription);
  $('#short-request-edit').addEventListener('click',()=>requestAnimationFrame(fitDescription));
  fitDescription();

  function enhanceAccess(){
    const floor=content.querySelector('input[data-wizard-field$="Floor"]');
    if(!floor||floor.closest('.floor-entry'))return;
    const lift=content.querySelector('select[data-wizard-field$="Lift"]');
    const fields=floor.closest('.wizard-fields');
    fields.classList.add('access-fields');
    const entry=document.createElement('div');
    entry.className='floor-entry';
    entry.innerHTML='<label>Этаж</label><button type="button" aria-label="Этаж ниже">−</button><button type="button" aria-label="Этаж выше">+</button>';
    floor.closest('label').replaceWith(entry);
    floor.id='entry-'+floor.dataset.wizardField;
    entry.firstChild.htmlFor=floor.id;
    floor.placeholder='Уточню';
    entry.insertBefore(floor,entry.lastChild);
    const [minus,plus]=entry.querySelectorAll('button');
    function adjust(delta){
      const current=parseInt(floor.value,10)||0;
      const n=Math.min(999,Math.max(0,current+delta));
      floor.value=n||'';
      floor.dispatchEvent(new Event('input',{bubbles:true}));
    }
    const limits=()=>{minus.disabled=!floor.value;plus.disabled=Number(floor.value)>=999};
    floor.addEventListener('input',limits);limits();
    minus.onclick=()=>adjust(-1);
    plus.onclick=()=>adjust(1);
    const choices=document.createElement('fieldset');
    choices.className='lift-choice';
    choices.innerHTML='<legend>Какой лифт доступен?</legend>';
    lift.closest('label').hidden=true;
    fields.append(choices);
    for(const item of lift.options){
      const label=document.createElement('label');
      const radio=document.createElement('input');
      radio.type='radio';radio.name=lift.dataset.wizardField;radio.value=item.value;
      radio.checked=item.selected;
      radio.onchange=()=>{
        lift.value=radio.value;
        lift.dispatchEvent(new Event('change',{bubbles:true}));
      };
      label.append(radio,item.textContent);
      choices.append(label);
    }
  }

  // The shared wizard owns choices, validation, branches, draft storage and estimates.
  const wizard=$('.journey-wizard');
  const content=wizard.querySelector('.wizard-content');
  const rail=wizard.querySelector('.wizard-progress');
  const meter=rail.querySelector('progress');
  const track=document.createElement('div');
  track.className='drive-track';
  track.setAttribute('aria-hidden','true');
  track.innerHTML='<div class="drive-line"></div><svg viewBox="0 0 62 36" fill="none"><path d="M2 27V4Q2 2 5 2H39V28H2Z" fill="currentColor"/><path d="M39 10H50L60 21V28H39Z" fill="currentColor"/><path d="M43 13H49L55 20H43Z" fill="var(--white)"/><path d="M11 15H30M24 9L30 15L24 21" stroke="var(--accent)" stroke-width="3"/><g fill="currentColor" stroke="var(--white)" stroke-width="2"><circle cx="13" cy="29" r="6"/><circle cx="49" cy="29" r="6"/></g></svg>';
  rail.append(track);
  const photos={
    company:'serious/photos/7843980', self:'hero-photo-concepts/photos/packing',
    partial:'moving-photo-picks/team-4487512', unsure:'serious/photos/move-coordinator',
    unknown:'serious/photos/move-discussion', small:'serious/photos/8477429',
    complex:'serious/photos/3791242'
  };
  const outline=wizard.querySelector('.wizard-sidebar');
  const banner=outline.querySelector('.wizard-illustration');
  const scenes={
    private:['reference-concepts/photos/apartment-prepared-4246098','home-restored/photos/7464662','moving-photo-picks/red-shirt-7843960','moving-photo-picks/loading-5025669','serious/photos/move-planning'],
    office:['serious/photos/move-discussion','home-restored/photos/7217856','home-restored/photos/7464731','moving-photo-picks/loading-5025669','serious/photos/8477429','serious/photos/move-planning']
  };
  let lastStep='',lastPhoto='';
  function update() {
    enhanceAccess();
    const {step,branch}=wizard.dataset;
    const key=branch+step;
    const n=Number(step);
    const fraction=n/(meter.max-1);
    track.style.setProperty('--travel',fraction);

    let src=scenes[branch]?.[n];
    for(const button of content.querySelectorAll('.wizard-option')) {
      const {wizardChoice:group,value}=button.dataset;
      if(!['preparation','scale','packing'].includes(group))continue;
      const photo=photos[value];
      if(!photo)continue;
      if(button.getAttribute('aria-pressed')==='true')src=photo;
      if(button.classList.contains('photo-option'))continue;
      button.classList.add('photo-option');
      const image=new Image();
      image.alt='';
      image.src='assets/'+photo+'.jpg';
      image.loading='lazy';
      image.className='answer-photo';
      button.prepend(image);
      button.querySelector('b').textContent='';
      button.parentElement.classList.add('photo-options');
    }
    if(src && src!==lastPhoto){
      const image=new Image();
      image.alt='';
      image.src='assets/'+src+'.jpg';
      lastPhoto=src;
      image.decode().then(()=>{
        if(lastPhoto!==src)return;
        banner.replaceChildren(image);
        if(!reduced.matches)image.animate([{opacity:.45,transform:'scale(1.03)'},{opacity:1,transform:'none'}],{duration:400,easing:ease});
      }).catch(()=>{if(lastPhoto===src)banner.replaceChildren()});
    }
    if(lastStep && lastStep!==key && !reduced.matches) {
      content.animate([{opacity:.2,transform:'translateX(12px)'},{opacity:1,transform:'none'}],{duration:320,easing:ease});
    }
    lastStep=key;
  }
  new MutationObserver(update).observe(content,{childList:true});
  new MutationObserver(update).observe(meter,{attributes:true,attributeFilter:['value','max']});
  update();
  // Reveals are finite, never hold up keyboard or hash navigation.
  const reveal=new IntersectionObserver(entries=>{
    for(const {isIntersecting,target} of entries) {
      if(!isIntersecting)continue;
      reveal.unobserve(target);
      if (reduced.matches)continue;
      target.classList.add('arrived');
      const cells=target.matches('.green-condition-bento,.visual-type-grid') ? [...target.children] : [target];
      cells.forEach((cell,i)=>cell.animate(
        [{opacity:.3,transform:'translateY(12px)'},{opacity:1,transform:'none'}],
        {duration:400,delay:i*48,easing:ease,fill:'backwards'}));
    }
  },{threshold:.1});
  document.querySelectorAll('.green-condition-bento,.visual-type-grid,.story-stage,.journey-wizard').forEach(e=>reveal.observe(e));
},{once:true});
