/* Presentation adapter: business data and all form handlers remain owned by the existing models. */
(()=>{
 'use strict';if(!document.documentElement.hasAttribute('data-spatial-journey'))return;
 function art(parent,kind,where='append'){if(!parent||parent.querySelector(':scope>[data-journey-scene]'))return;const el=document.createElement('div');el.dataset.journeyScene=kind;el.setAttribute('aria-hidden','true');where==='prepend'?parent.prepend(el):parent.append(el);}
 function replace(parent,kind){if(!parent||parent.dataset.journeyAdapted)return;parent.replaceChildren();parent.dataset.journeyAdapted='true';art(parent,kind);}
 function init(){if(!window.moveitCartoonRefinements?.ready||!window.moveitHomeWizard)return false;
  document.querySelector('#home .logo').href='#home';
  const hero=document.querySelector('#main');hero.dataset.journeyChapter='room';
  const host=document.querySelector('[data-home-art]');host.replaceChildren();art(host,'hero');
  const motion=document.createElement('button');motion.type='button';motion.className='journey-motion';motion.setAttribute('aria-pressed','false');motion.innerHTML='<span aria-hidden="true">Ⅱ</span> Пауза';host.append(motion);
  const indicator=document.createElement('div');indicator.className='journey-scroll-progress';indicator.setAttribute('aria-hidden','true');document.body.prepend(indicator);
  document.querySelectorAll('.continuation>section,.continuation>footer').forEach((e,i)=>e.dataset.journeyChapter=String(i));
  document.querySelectorAll('[data-service-link]').forEach(e=>replace(e.querySelector('.type-art'),e.dataset.serviceLink));
  art(document.querySelector('#how-we-work'),'process','prepend');
  art(document.querySelector('#cartoon-request .cartoon-lead-inner'),'contact');
  document.querySelectorAll('.benefit-card[data-kind]').forEach(e=>{if(e.dataset.kind!=='time')replace(e.querySelector('.benefit-visual'),e.dataset.kind);});
  art(document.querySelector('#customer-reviews .customer-reviews-heading'),'reviews');
  art(document.querySelector('#questions .editorial-heading'),'faq');
  replace(document.querySelector('.preparation-intro-art'),'documents');
  art(document.querySelector('.cartoon-final-contact'),'arrival');
  const final=document.querySelector('.cartoon-final-contact');if(final)final.dataset.journeyChapter='arrival';
  const sidebar=()=>{replace(document.querySelector('.wizard-illustration'),'wizard');const article=document.querySelector('.preparation-article');if(article){let stage=article.querySelector(':scope>[data-journey-scene]');if(!stage){stage=document.createElement('div');stage.setAttribute('aria-hidden','true');article.querySelector('.editorial-article-cover')?.after(stage);}const title=article.querySelector('h3')?.textContent||'';stage.dataset.journeyScene=/техник|компьютер|офис/i.test(title)?'tech':/документ|архив|книг/i.test(title)?'documents':/растен/i.test(title)?'plant':/мебел|диван/i.test(title)?'furniture':'boxes';}document.querySelectorAll('.preparation-guide .editorial-cover').forEach((e,i)=>{const href=e.closest('a')?.getAttribute('href')||'';replace(e,/office|tech|computer/.test(href)?'tech':/document|archive|book/.test(href)?'documents':/plant/.test(href)?'plant':/furniture|sofa/.test(href)?'furniture':['boxes','glass','tech','furniture','plant','documents'][i%6]);});};
  sidebar();let pending=false;const observer=new MutationObserver(entries=>{if(entries.every(e=>e.target.closest?.('.journey-scene')))return;if(!pending){pending=true;requestAnimationFrame(()=>{pending=false;sidebar();window.dispatchEvent(new Event('moveit-spatial-layout'));});}});observer.observe(document.querySelector('.continuation'),{childList:true,subtree:true});
  let ticking=false;const progress=()=>{ticking=false;const max=document.documentElement.scrollHeight-innerHeight;document.documentElement.style.setProperty('--journey-progress',max>0?Math.min(1,scrollY/max):0);document.documentElement.dataset.journeyContactVisible=String(['#cartoon-request','#plan','.cartoon-final-contact'].some(s=>{const e=document.querySelector(s),r=e?.getBoundingClientRect();return r&&r.top<innerHeight&&r.bottom>0;}));};addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(progress);}},{passive:true});progress();
  window.moveitSpatialLayout={ready:true};window.dispatchEvent(new Event('moveit-spatial-layout'));addEventListener('pagehide',event=>{if(!event.persisted)observer.disconnect();});addEventListener('pageshow',event=>{if(event.persisted){sidebar();progress();window.dispatchEvent(new Event('moveit-spatial-layout'));}});return true;
 }
 let attempts=0;function wait(){if(!init()&&attempts++<200)setTimeout(wait,40);}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',wait,{once:true});else wait();
})();
