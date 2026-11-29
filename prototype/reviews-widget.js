'use strict';
(() => {
 const section=document.getElementById('customer-reviews');if(!section)return;
 // Set only after the owner confirms the Move IT organization card.
 const id=section.dataset.yandexOrganizationId;
 if(!/^[1-9]\d{4,19}$/.test(id||''))return;
 const mount=document.getElementById('reviews-live'),frame=document.createElement('iframe');
 frame.src='https://yandex.ru/maps-reviews-widget/'+id+'?comments';frame.title='Отзывы о Move IT на Яндекс Картах';frame.loading='lazy';frame.referrerPolicy='strict-origin-when-cross-origin';
 const link=document.createElement('a');link.href='https://yandex.ru/maps/org/'+id+'/reviews/';link.target='_blank';link.rel='noopener noreferrer';link.textContent='Открыть отзывы Move IT на Яндекс Картах ↗';
 mount.append(frame,link);mount.hidden=false;document.getElementById('reviews-preview-cards').hidden=true;document.getElementById('reviews-preview-note').hidden=true;section.querySelector('.maps-rating-preview').hidden=true;section.dataset.reviewsMode='official-widget';
})();
