/* The extra two conditions already exist in the prototype; show them in the hero strip. */
(()=>{
 const hero=document.querySelector('#main'),facts=hero?.querySelector('.facts');if(!facts)return;
 hero.querySelector('.hero-social-proof')?.remove();
 const originalParent=facts.parentNode,originalNext=facts.nextSibling;
 function update(){
  if(!document.body.dataset.heroConcept?.startsWith('boxes')){facts.querySelectorAll('[data-reference-fact]').forEach(x=>x.remove());originalParent.insertBefore(facts,originalNext?.parentNode===originalParent?originalNext:null);return;}
  hero.append(facts);
  if(facts.querySelector('[data-reference-fact]'))return;
  for(const text of ['Упаковка по вашему выбору','Почасовой расчёт']){
   const li=document.createElement('li');li.dataset.referenceFact='true';li.textContent=text;facts.append(li);
  }
 }
 window.addEventListener('site-design-change',update);update();
})();
