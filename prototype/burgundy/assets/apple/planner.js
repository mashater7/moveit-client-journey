(() => {
  'use strict';
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const phone=matchMedia('(max-width:760px)');
  const ease='cubic-bezier(.23,1,.32,1)';
  let keyboard=false;
  document.addEventListener('keydown',()=>{keyboard=true},true);
  document.addEventListener('pointerdown',()=>{keyboard=false},true);
  const paths={
    company:'M2 7h13v10H8M4 17H2V7M15 10h4l3 4v3h-2m-5 0h1M8 17a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm12 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM6 4h6',
    self:'M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5V13',
    partial:'M2 21v-2a6 6 0 0 1 12 0v2M12 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm4-3a4 4 0 0 1 0 7m1 3c4 0 5 4 5 7',
    unsure:'M6 4h12a4 4 0 0 1 4 4v6a4 4 0 0 1-4 4h-7l-6 4v-4a4 4 0 0 1-3-4V8a4 4 0 0 1 4-4ZM7 11h.1m4.9 0h.1m4.9 0h.1',
    small:'M3 21h18M5 21V7h14v14M9 11h1m4 0h1m-6 4h1m4 0h1m-4 6v-3h2v3',
    complex:'M2 21h20M4 21V8h6m0 13V3h10v18M7 12v1m0 3v1m6-10h1m2 0h1m-4 4h1m2 0h1m-4 4h1m2 0h1',
    'after-work':'M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z',
    weekend:'M4 5h16v16H4zM8 3v4m8-4v4M4 10h16m-11 5 2 2 4-4',
    clock:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 6v6l4 2',
    replay:'M3 10a9 9 0 1 1 2 8M3 4v6h6',
    check:'M5 12l5 5 9-10',
  };
  const svg=k=>'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" stroke="currentColor" stroke-width="1.7" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="'+(paths[k]||paths.unsure)+'"/></svg>';
  function animate(el,frames,duration=260,delay=0){
    if(!el || reduce.matches || keyboard) return;
    el.getAnimations().filter(item=>item.id==='move-feedback').forEach(item=>item.cancel());
    el.animate(frames,{id:'move-feedback',duration,delay,easing:ease,fill:'backwards'});
  }
  function install(){
    const host=document.querySelector('#plan .journey-wizard');
    if(!host || !window.moveitHomeWizard)return;
    const $=s=>host.querySelector(s);
    const title=$('.wizard-step-title'), content=$('.wizard-content'), progress=$('.wizard-progress');
    const stage=document.createElement('div');
    stage.className='move-stage';
    stage.innerHTML='<div class="move-art" aria-hidden="true"></div><button type="button" class="move-replay" aria-label="Повторить анимацию" title="Повторить анимацию">'+svg('replay')+'</button>';
    const draw=window.createMoveIllustration(stage.firstElementChild);
    function mount(){
      if(phone.matches) title.after(stage);
      else $('.wizard-kicker').after(stage);
    }
    phone.addEventListener('change',mount);mount();
    const line=document.createElement('div');
    line.className='move-progress';line.setAttribute('aria-hidden','true');
    progress.append(line);
    const optionText={company:'Страхование по желанию',self:'Без страхования Move IT',partial:'Условия согласуем',unsure:'Решим вместе'};
    function decorate(){
      for(const button of content.querySelectorAll('.wizard-option:not(.illustrated)')){
        button.classList.add('illustrated');
        const kind=button.dataset.value;
        const number=button.querySelector('.wizard-option-number');
        number.className='choice-art';
        number.innerHTML=svg(kind||'clock');
        const pressed=button.getAttribute('aria-pressed')==='true';
        button.querySelector('b').innerHTML=svg('check');
        if(['preparation','packing'].includes(button.dataset.wizardChoice)){
          const text=document.createElement('small');
          text.textContent=optionText[kind]||optionText.unsure;
          button.append(text);
          button.setAttribute('aria-label',button.getAttribute('aria-label')+'. '+text.textContent);
        }
        if(pressed)animate(button.querySelector('b'),[{transform:'scale(.55)'},{transform:'scale(1.13)',offset:.6},{transform:'scale(1)'}],270);
      }
      const floor=content.querySelector('input[data-wizard-field$="Floor"]');
      if(floor&&!floor.closest('.floor-stepper')){
        const control=document.createElement('div');control.className='floor-stepper';
        const label=floor.parentElement;
        floor.id='apple-'+floor.dataset.wizardField; label.htmlFor=floor.id;
        const wrap=document.createElement('div');wrap.className='floor-row';label.before(wrap);
        wrap.append(label,control);control.append(floor);
        floor.placeholder='Не знаю';
        for(const d of [-1,1]){
          const btn=document.createElement('button');
          btn.type='button';btn.dataset.floorAdd=d;
          btn.setAttribute('aria-label',d>0?'Этаж выше':'Этаж ниже');btn.textContent=d>0?'+':'−';
          if(d>0)control.append(btn);else control.prepend(btn);
          btn.onclick=()=>{
            const n=Math.max(0,Math.min(999,(parseInt(floor.value,10)||0)+d));
            floor.value=n?String(n):'';
            floor.dispatchEvent(new Event('input',{bubbles:true}));
          };
        }
      }
    }
    let current=null,frame=0,visual,goal,previousKey='',previousPage='';
    const motionKeys=['pack','split','ask','insured','take','build','mark','place','floor','open','west','east','arrive'];
    function render(instant=false,replay=false) {
      const state=window.moveitHomeWizard.state;
      const office=state.branch==='office',n=state.steps[state.branch],s=office?state.office:state.private;
      const scene=(office?['scale','packing','furniture','from','to','review']:['packing','furniture','from','to','review'])[n];
      const packing=host.dataset.packing;
      const scale=$('[data-wizard-choice=scale][aria-pressed=true]')?.dataset.value;
      const floor=Number(s[scene+'Floor'])||0;
      const lift=s[scene+'Lift'];
      const key=state.branch+n;
      const different=key!==previousPage;
      const split=packing==='partial';
      const next={
        pack:+['self','company','partial'].includes(packing),split:+split,ask:+['unsure','unknown'].includes(packing),
        insured:+(!!s.insurance && packing==='company'),take:+!!s.disassembly,build:+!!s.assembly,
        mark:+!!s.marking,place:+!!s.placement,floor,open:+(lift!=='no' && (floor>0||!!lift&&lift!=='unknown')),
        west:+(scene==='scale'?scale==='complex':!!s.multiSource),
        east:+(scene==='scale'?scale!=='small':scene==='to'||!!s.workingDuringMove),arrive:1
      };
      const fullKey=key+'-'+packing+'-'+JSON.stringify(next);
      if(!replay && fullKey===previousKey && !instant)return;
      const old=current;
      current={scene,packing,office,floor};
      stage.dataset.scene=scene;stage.dataset.packed=packing||'none';
      const last=office?5:4;
      if(line.children.length!==last+1)line.innerHTML='<i></i>'.repeat(last+1);
      [...line.children].forEach((seg,i)=>seg.classList.toggle('passed',i<=n));
      if(different&&previousPage){
        const x=Number(previousPage.slice(-1))>n?-16:16;
        animate(content,[{opacity:.28,transform:'translateX('+x+'px)'},{opacity:1,transform:'none'}]);
        animate(title,[{opacity:.38,transform:'translateY(7px)'},{opacity:1,transform:'none'}]);
        // Keep the next question in view if the previous step was scrolled past.
        if(host.getBoundingClientRect().top<0 && !instant){
          host.scrollIntoView({behavior:'instant',block:'start'});
        }
      } else if(!different && !replay && !instant){
        animate(content.querySelector('.wizard-note'),[{opacity:.55,transform:'translateY(5px)'},{opacity:1,transform:'none'}],210);
      }
      const rebuild=scene==='furniture' && !different && next.build && goal?.build && goal?.take!==next.take;
      previousKey=fullKey;previousPage=key;goal=next;
      cancelAnimationFrame(frame);
      visual={...(different||!visual?goal:visual)};
      const again=replay || (!different && scene==='packing' && old?.packing!==packing && goal.pack && visual.pack>.65);
      if(different||replay)visual.arrive=0;
      if(replay){
        if(scene==='packing'){visual.pack=next.pack?0:1;visual.split=0;visual.ask=0;visual.insured=0}
        if(scene==='furniture'){visual.take=1-next.take;visual.build=1-next.build;visual.mark=0}
        if(scene==='scale'||office&&['from','to'].includes(scene)){visual.west=1-next.west;visual.east=1-next.east}
        if(!office&&['from','to'].includes(scene))visual.open=1-next.open;
      }
      const start={...visual};
      const reopen=again&&!replay;
      const duration=scene==='packing'?(reopen?990:760):scene==='review'?740:480;
      const now=performance.now();
      function tick(time){
        const t=instant||reduce.matches||keyboard?1:Math.max(0,Math.min(1,(time-now)/duration));
        const k=t*t*(3-2*t);
        for(const name of motionKeys)visual[name]=start[name]+(goal[name]-start[name])*k;
        visual.rebuild=rebuild?Math.sin(k*Math.PI):0;
        if(reopen && t<1)visual.pack=t<.43?start.pack*(1-t/.43):(t-.43)/.57;
        if(replay && !goal.pack && scene==='packing')visual.pack=1-k;
        stage.dataset.moving=String(t<1);
        draw(current,visual);
        if(t<1)frame=requestAnimationFrame(tick);
      }
      tick(now);
    }
    const update=()=>{decorate();render()};
    new MutationObserver(update).observe(host,{attributes:true,attributeFilter:['data-step','data-branch','data-packing']});
    host.addEventListener('change',update);
    // On a small display bring the response into view without advancing the step.
    host.addEventListener('click',e=>{
      if(!phone.matches || !e.target.closest('.wizard-option') || !['packing','scale'].includes(current.scene))return;
      requestAnimationFrame(()=>{
        const needed=$('.wizard-next').getBoundingClientRect().bottom+16-innerHeight;
        const room=title.getBoundingClientRect().top-72;
        if(needed>0&&room>0)window.scrollBy({top:Math.min(room,needed),behavior:reduce.matches||keyboard?'instant':'smooth'});
      });
    },true);
    host.addEventListener('input',e=>{if(e.target.dataset.wizardField?.endsWith('Floor'))render()});
    $('.move-replay').onclick=()=>{keyboard=false;render(false,true)};
    reduce.addEventListener('change',()=>render(true));
    decorate();render(true);
    const reveal=new IntersectionObserver(entries=>{
      if(entries[0].intersectionRatio<.55)return;
      reveal.disconnect();
      if(current.scene==='packing'&&!goal.pack&&!goal.ask&&!keyboard&&!reduce.matches)render(false,true);
    },{threshold:.55});
    reveal.observe(stage);
  }
  function homeMotion(){
    const seen=new IntersectionObserver(entries=>{
      for(const {target,isIntersecting} of entries){
        if(!isIntersecting) continue;
        seen.unobserve(target);
        const delay=target.matches('.visual-type')?[...target.parentElement.children].indexOf(target)*75:0;
        animate(target,[{transform:'translateY(20px)',opacity:.67},{transform:'translateY(0)',opacity:1}],490,delay);
      }
    },{threshold:.12});
    document.querySelectorAll('.visual-type,.hero-facts li,.customer-reviews-heading,.editorial-card,.serious-final>.final-actions,.ep-theatre').forEach(el=>seen.observe(el));
    if(scrollY<50&&!location.hash){
      animate(document.querySelector('.hero-copy'),[{opacity:.6,transform:'translateY(12px)'},{opacity:1,transform:'none'}],520);
      animate(document.querySelector('.showcase'),[{transform:'translateY(24px)'},{transform:'translateY(0)'}],660);
    }
    const track=document.querySelector('.ep-scenes');
    const arts=[...track.querySelectorAll('.ep-art')];
    const sync=()=>{
      const position=track.scrollLeft/(track.clientWidth||1);
      arts.forEach((art,i)=>{
        const delta=Math.min(1,Math.max(-1,i-position));
        art.style.transform=reduce.matches||keyboard?'none':'translateX('+(-delta*16)+'%) rotate('+delta*4+'deg)';
      });
    };
    track.addEventListener('scroll',sync,{passive:true});
    reduce.addEventListener('change',sync);
    document.querySelectorAll('.faq-item').forEach(el=>el.addEventListener('toggle',()=>{
      if(el.open)animate(el.querySelector('summary+*'),[{opacity:.25,transform:'translateY(-6px)'},{opacity:1,transform:'none'}]);
    }));
  }
  document.addEventListener('DOMContentLoaded',()=>{install();homeMotion()});
})();
