'use strict';
(() => {
 const questions=document.getElementById('questions-gallery');
 questions?.addEventListener('toggle',event=>{const current=event.target;if(!(current instanceof HTMLDetailsElement)||!current.open)return;questions.querySelectorAll('details[open]').forEach(other=>{if(other!==current)other.open=false;});},true);
 const hero=document.getElementById('hero-plan');hero?.addEventListener('click',()=>{requestAnimationFrame(()=>{const choice=document.querySelector('#plan [data-direction][aria-current="true"]');if(choice){choice.focus({preventScroll:true});}});});
})();
