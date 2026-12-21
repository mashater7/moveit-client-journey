/* No business-state writes. White preview scroll choreography and physical logo plaques. */
(()=>{
 'use strict';if(!document.documentElement.hasAttribute('data-spatial-white'))return;
 const reduce=matchMedia('(prefers-reduced-motion:reduce)');
 function anchor(){if(innerWidth>740)return innerHeight*.52;const stage=document.querySelector('#how-we-work>[data-journey-scene]'),height=stage?.clientHeight||280,bottom=height;return Math.max(innerHeight*.55,Math.min(innerHeight*.84,bottom+(innerHeight-bottom)*.25));}
 function progress(){const rows=[...document.querySelectorAll('#how-we-work .cartoon-process-step')];if(rows.length<2)return 0;const a=rows[0].getBoundingClientRect(),b=rows.at(-1).getBoundingClientRect();return Math.max(0,Math.min(1,(anchor()-a.top-a.height/2)/Math.max(1,b.top+b.height/2-a.top-a.height/2)));}
 window.moveitSpatialProgress=(rec,scope,fallback)=>{if(rec.kind==='process')return progress();if(['manager','care','estimate','white-exclusive'].includes(rec.kind)){const r=rec.host.getBoundingClientRect();return(innerHeight-r.top)/(innerHeight+r.height);}return fallback;};
 function init(){if(!window.moveitSpatialLayout?.ready)return false;
  const time=document.querySelector('.benefit-card[data-kind=time]');if(time&&!time.querySelector('.white-exclusive-scene')){const a=document.createElement('div');a.className='white-exclusive-scene';a.dataset.journeyScene='white-exclusive';a.setAttribute('aria-hidden','true');time.append(a);}
  const rail=document.querySelector('.client-marquee');let pending=false;
  function plaques(){if(!rail)return;const middle=rail.scrollLeft+rail.clientWidth/2;rail.querySelectorAll('.client-logos:not([aria-hidden=true]) li').forEach(e=>{const center=e.offsetLeft+e.offsetWidth/2,offset=Math.max(-1,Math.min(1,(center-middle)/Math.max(1,rail.clientWidth)));e.style.setProperty('--plaque-angle',reduce.matches?'0deg':(-offset*9)+'deg');e.style.setProperty('--plaque-lift',reduce.matches?'0px':((1-Math.abs(offset))*9)+'px');});}
  function sync(){pending=false;const index=Math.round(progress()*4);document.querySelectorAll('.cartoon-process-step').forEach((e,i)=>e.dataset.storyActive=String(i===index));plaques();}
  function schedule(){if(!pending){pending=true;requestAnimationFrame(sync);}}
  rail?.addEventListener('scroll',schedule,{passive:true});addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule,{passive:true});reduce.addEventListener('change',schedule);sync();
  window.moveitWhitePreview={ready:true,get progress(){return progress();},goStep(index){const rows=[...document.querySelectorAll('#how-we-work .cartoon-process-step')],row=rows[Math.max(0,Math.min(4,index))],r=row.getBoundingClientRect();scrollTo({top:scrollY+r.top+r.height/2-anchor(),behavior:'instant'});schedule();}};
  dispatchEvent(new Event('moveit-spatial-layout'));return true;
 }
 let attempts=0;function wait(){if(!init()&&attempts++<200)setTimeout(wait,40);}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',wait,{once:true});else wait();
})();
