/* Projected cardboard hinges and moving objects. All dimensions are in viewBox units. */
(() => {
  'use strict';
  const gradient=(id,colors,vertical=false)=>'<linearGradient id="mv-'+id+'" '+(vertical?'x2="0" y2="1"':'')+'>'+colors.map((c,i)=>'<stop offset="'+i/(colors.length-1)+'" stop-color="'+c+'"/>').join('')+'</linearGradient>';
  const fill=id=>id.startsWith('#')?id:'url(#mv-'+id+')';
  const rect=(x,y,w,h,r,color)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill(color)+'"/>';
  const group=(cls,children)=>'<g class="'+cls+'">'+children+'</g>';
  const defs=[
    gradient('kraft',['#f1ce98','#e3b576','#d6a267'],true),
    gradient('side',['#a86d3c','#c38b50','#b57b45']),
    gradient('in',['#85532f','#bc864e'],true),
    gradient('fold',['#ffdaa1','#efbd80'],true),
    gradient('lid',['#e9b97d','#fbd9a5'],true),
    gradient('tape',['#75142e','#ad2844','#961332']),
    gradient('edge',['#e1ad70','#ac7546'],true),
    gradient('pages',['#f2debc','#fff8e8','#e3cbaa']),
    gradient('pot',['#c08a64','#f9ddba','#fff5d9','#c28a62']),
    gradient('steel',['#87878b','#dbdcde','#b4b4b9','#e4e4e5']),
    gradient('door',['#e6e5e6','#babac2','#92939d'],true),
    gradient('wood',['#c18551','#8a542c'],true),
    gradient('sky',['#b7d4db','#ffefdb'],true),
    '<radialGradient id="mv-shadow"><stop stop-color="#62351f" stop-opacity=".34"/><stop offset="1" stop-color="#5c3730" stop-opacity="0"/></radialGradient>',
    '<pattern id="mv-grain" width="9" height="11" patternUnits="userSpaceOnUse"><path d="M0 1h2m4 4h1M2 9h2" stroke="#63371d" stroke-width=".65" opacity=".21"/></pattern>'
  ].join('');
  const shadow=(x,y,rx,ry)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+fill('shadow')+'"/>';
  const label=(x,y,t,size=16,color='#3b2925')=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" font-family="Manrope,Arial,sans-serif" font-weight="800" fill="'+color+'">'+t+'</text>';
  const book=(x,y,color)=>'<g transform="translate('+x+' '+y+') skewY(8)">'+rect(0,0,113,17,4,color)+rect(6,3,106,11,2,'pages')+'<path d="M10 7h99m-98 4h90" stroke="#b3976a" opacity=".35"/></g>';
  const books=group('books',book(165,96,'#344357')+book(171,79,'#9a2035')+book(161,62,'#517065'));
  const picture=group('picture','<g transform="translate(239 16) rotate(10)">'+rect(0,0,106,113,3,'wood')+rect(4,4,98,105,1,'#fff9ec')+rect(13,13,80,86,1,'sky')+'<circle cx="65" cy="37" r="13" fill="#faab64"/><path d="M13 73L37 40L67 72L93 60V99H13Z" fill="#709997"/><path d="M13 93L68 57L93 75V99H13Z" fill="#314e50"/></g>');
  const mug=group('mug','<g transform="translate(251 100) rotate(-6)"><path d="M54 11Q89 1 84 26Q82 42 53 42" fill="none" stroke="#d6b089" stroke-width="9"/><path d="M0 0H61L56 49Q55 59 30 59Q5 59 4 49Z" fill="'+fill('pot')+'"/><ellipse cx="30" cy="0" rx="30" ry="8" fill="#b6865e" stroke="#fff0d0" stroke-width="4"/></g>');
  const things=picture+books+mug;
  const files=group('binders',['#354256','#788c83','#96304b','#eddfc8'].map((c,i)=>'<g transform="translate('+(174+i*36)+' '+(38+i*3)+') rotate('+(i-2)*3+')">'+rect(0,0,34,114,3,c)+rect(6,9,22,42,2,'#fff9ec')+'<path d="M10 17h14m-14 5h14M10 31h9" stroke="#b0a393" stroke-width="2"/><circle cx="17" cy="75" r="6" fill="#433c38" stroke="#d0c8bd" stroke-width="3"/></g>').join(''));
  function carton(extra=false){
    return group(extra?'second-box':'first-box',shadow(245,267,211,39)+
      '<path fill="'+fill('in')+'" d="M122 141L200 95L378 120L300 166Z"/>'+
      '<polygon class="flap-back" fill="'+fill('lid')+'"/><polygon class="flap-left" fill="'+fill('edge')+'"/>'+
      '<g class="cargo">'+things+files+'</g>'+
      '<path fill="'+fill('side')+'" d="M300 166L378 120V245L300 291Z"/>'+
      '<path fill="#59381f" d="M323 187l29-17q9-4 8 5v4q0 6-6 9l-29 17q-9 5-9-5v-3q0-6 7-10Z"/>'+
      '<g transform="matrix(1 .14045 0 1 122 141)">'+rect(0,0,178,125,1,'kraft')+rect(0,0,178,125,1,'grain')+
      '<path d="M1 1v123h176M177 0v124" fill="none" stroke="#fff2ce" stroke-opacity=".55"/>'+
      '<g class="sticker">'+rect(15,51,106,51,3,'#fffaf3')+label(23,73,'MOVE IT.',17,'#811133')+
      '<path d="M24 89h84" stroke="#46403d" stroke-dasharray="1 2 4 2 2 1 1 3 2 1 3 2" stroke-width="11"/></g>'+
      '<path d="M139 104h26m-20-5V78m-5 6 5-6 5 6m9 15V78m-5 6 5-6 5 6" stroke="#684029" fill="none" stroke-width="2.6"/>'+
      '<path class="seal" d="M73 0h33v35l-4-3-3 3-3-3-4 3-4-3-4 3-3-3-4 3-4-3Z" fill="'+fill('tape')+'"/></g>'+
      '<polygon class="flap-right" fill="'+fill('edge')+'"/><polygon class="flap-front" fill="'+fill('fold')+'" stroke="#f4c990" stroke-width="1"/>'+
      '<path class="tape" d="M195 151l78-46 33 5-78 46z" fill="'+fill('tape')+'"/>');
  }
  const bubble=group('talk',rect(313,25,99,60,25,'tape')+'<path d="M334 73l-9 25 34-20" fill="#8e1734"/>'+[340,362,384].map(x=>'<circle cx="'+x+'" cy="55" r="5" fill="white"/>').join(''));
  const shield=group('shield','<path d="M333 176l43 14v28q0 41-43 60-43-19-43-60v-28z" fill="'+fill('tape')+'" stroke="#fffdf8" stroke-width="5"/><path d="M312 222l15 14 27-31" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>');
  const plant=group('plant','<g transform="translate(140 73)"><path d="M2 39Q-4 19-16 8M2 40Q4 22 20 6M0 37V0" stroke="#436049" fill="none" stroke-width="2"/><path fill="#547261" d="M-4 26Q-28 23-28 2Q-5 4-4 26M3 31Q10 7 29 9Q26 31 3 31"/><path fill="#819a72" d="M0 22Q-17 1 2-15Q16 0 0 22"/><path d="M-20 32H20L15 61Q0 66-15 61Z" fill="'+fill('pot')+'"/></g>');
  const desk=shadow(248,270,202,26)+
    group('legs', [126,337].map(x=>'<g transform="translate('+x+' 141)">'+rect(0,0,19,121,2,'wood')+rect(30,-18,14,117,1,'wood')+'</g>').join(''))+
    group('surface','<path d="M92 137l58-37h256l-52 37z" fill="'+fill('lid')+'"/><path d="M354 137l52-37v17l-52 37z" fill="#8c542e"/>'+rect(92,137,262,17,2,'wood')+rect(150,154,152,38,3,'kraft')+rect(207,167,39,6,3,'#804624'))+
    group('screen',rect(225,82,21,43,2,'steel')+rect(198,121,78,5,2,'#98969c')+rect(160,18,151,85,6,'#292932')+rect(165,23,141,73,2,'sky')+'<path d="M165 76Q205 106 246 56T306 42V96H165Z" fill="#899f9f"/><path d="M165 68Q218 48 242 75T306 59V96H165Z" fill="#395a60"/>')+
    group('small-box','<g transform="translate(281 119) scale(.48)">'+carton()+'</g>')+plant;
  const building=(x,y,w,rows)=>'<g transform="translate('+x+' '+y+')">'+rect(0,0,w,rows*39+14,2,'#e2ceb3')+
    '<path d="M'+w+' 0l18 9v'+(rows*39+13)+'l-18-8Z" fill="#ab927d"/>'+rect(-3,-8,w+6,9,1,'#42404b')+
    Array.from({length:rows},(_,j)=>Array.from({length:3},(_,k)=>rect(10+k*(w-16)/3,11+j*39,(w-28)/3,25,1,(j+k)%3?'#526573':'#fcf6dc')).join('')).join('')+'</g>';
  const city=shadow(250,276,220,26)+group('west',building(67,142,114,3))+group('east',building(310,103,114,4))+building(166,25,139,6);
  const elevator=shadow(248,273,182,27)+rect(126,30,245,242,8,'steel')+rect(148,55,201,217,3,'#494853')+
    '<g clip-path="url(#mv-cabin)">'+rect(151,58,195,213,0,'door')+rect(163,63,171,7,3,'#fff4d6')+
    group('lift-box','<g transform="translate(109 108) scale(.55)">'+carton()+'</g>')+
    group('left-door',rect(151,58,98,211,0,'steel'))+group('right-door',rect(249,58,97,211,0,'steel'))+'</g>'+
    rect(208,12,81,36,7,'#292934')+label(224,37,'—',22,'#fff')+rect(354,120,12,35,3,'#545362')+rect(357,127,6,6,3,'#ffeac2')+rect(357,143,6,6,3,'#ddd');
  const van=group('van','<image x="50" y="0" width="400" height="320" href="assets/serious/process-objects.webp" preserveAspectRatio="xMidYMid slice"/>');
  const clamp=x=>Math.min(1,Math.max(0,x));
  const smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
  function create(container) {
    container.innerHTML='<svg viewBox="0 0 500 320" aria-hidden="true" focusable="false"><defs>'+defs+'<clipPath id="mv-cabin">'+rect(151,58,195,211,0,'#fff')+'</clipPath><clipPath id="mv-van">'+rect(10,-48,480,385,0,'#fff')+'</clipPath></defs>'+
      group('scene-packing',carton()+carton(true)+bubble+shield)+group('scene-furniture',desk)+group('scene-scale',city)+group('scene-access',elevator)+group('scene-review',van)+'</svg>';
    const svg=container.firstElementChild;
    const part=(name,parent=svg)=>parent.querySelector('.'+name);
    const move=(el,x=0,y=0,s=1)=>el.setAttribute('transform','translate('+x+' '+y+') scale('+s+')');
    const show=(el,a)=>el.setAttribute('opacity',clamp(a));
    const polygon=(el,a,b,x,y)=>el.setAttribute('points',[a,b,[b[0]+x,b[1]+y],[a[0]+x,a[1]+y]].join(' '));
    const boxes=[...svg.querySelectorAll('.first-box,.second-box')].map(el=>{
      const refs={el};
      for(const k of ['flap-back','flap-front','flap-left','flap-right','cargo','books','picture','mug','binders','sticker','tape','seal'])refs[k]=part(k,el);
      return refs;
    });
    function fold(box,value,self,office){
      const t=smooth((value-.36)/.64),angle=(1-t)*2.72;
      const x=39*Math.cos(angle),y=-23*Math.cos(angle)-51*Math.sin(angle)*(t+.4);
      const a=(1-smooth((value-.31)/.56))*2.75;
      const side=89*Math.cos(a),dy=12.5*Math.cos(a)-86*Math.sin(a);
      polygon(box['flap-back'],[200,95],[378,120],-x,23*Math.cos(angle)-51*Math.sin(angle));
      polygon(box['flap-left'],[122,141],[200,95],side,dy);
      polygon(box['flap-right'],[300,166],[378,120],-side,dy-25*Math.cos(a));
      polygon(box['flap-front'],[122,141],[300,166],x,y);
      move(box.picture,0,133*smooth(value*2.35));
      move(box.books,0,17+84*smooth(value*2.5-.18));
      move(box.mug,0,65*smooth(value*2.8-.06));
      move(box.binders,0,113*smooth(value*2.4));
      show(box.cargo,1-smooth((value-.32)/.15));
      for(const k of ['picture','books','mug'])show(box[k],!office);
      show(box.binders,office);
      const tape=smooth((value-.84)/.16);
      show(box.tape,tape);show(box.seal,tape);
      box.tape.setAttribute('fill',self?'#d7ac6e':fill('tape'));
      box.seal.setAttribute('fill',self?'#c19456':fill('tape'));
      box.sticker.querySelector('text').textContent=self?(office?'ОФИС':'МОИ ВЕЩИ'):'MOVE IT.';
    }
    const [main,second,mini,cabin]=boxes;
    fold(second,1,true,false);fold(mini,1,false,true);fold(cabin,1,false,false);
    const scenes=['packing','furniture','scale','access','review'];
    const floor=part('scene-access').querySelector('text');
    floor.setAttribute('text-anchor','middle');floor.setAttribute('x','249');
    return function draw(state,v) {
      const scene=['from','to'].includes(state.scene)&&state.office?'scale':(['from','to'].includes(state.scene)?'access':state.scene);
      for(const key of scenes)part('scene-'+key).style.display=key===scene?'':'none';
      const enter=1-v.arrive;
      if(scene==='packing') {
        const split=v.split,s=1-.34*split;
        move(main.el,250*(1-s)-114*split,229*(1-s)-31*v.pack+13*enter,s);
        move(second.el,370-162*split,204-127*split,.66*split);
        show(second.el,split);
        second.sticker.querySelector('text').textContent=state.office?'ОФИС':'МОИ ВЕЩИ';
        fold(main,v.pack,state.packing==='self',state.office);
        show(part('talk'),v.ask);move(part('talk'),0,15*(1-v.ask));
        show(part('shield'),v.insured);move(part('shield'),0,24*(1-v.insured));
      } else if(scene==='furniture') {
        const spread=Math.max(v.take*(1-v.build),v.rebuild);
        move(part('surface'),0,-37*spread+16*enter);
        move(part('legs'),0,20*spread+25*enter);
        move(part('screen'),0,45*(1-v.build)-spread*25);show(part('screen'),v.build*(1-spread));
        move(part('small-box'),38*(1-v.mark),0);show(part('small-box'),v.mark);
        move(part('plant'),-38*(1-v.place),-spread*37);show(part('plant'),v.place);
      } else if(scene==='scale'){
        move(part('west'),-30*(1-v.west),125*(1-v.west));show(part('west'),v.west);
        move(part('east'),28*(1-v.east),115*(1-v.east));show(part('east'),v.east);
        move(part('scene-scale'),0,20*enter);
      } else if(scene==='access'){
        const num=Math.round(v.floor);
        floor.textContent=state.floor?String(num):'—';
        move(part('left-door'),-94*v.open);move(part('right-door'),94*v.open);
        move(part('lift-box'),0,(state.scene==='from'?1:-1)*115*enter);
      } else move(part('van'),-175*enter,0);
    };
  }
  window.createMoveIllustration=create;
})();
