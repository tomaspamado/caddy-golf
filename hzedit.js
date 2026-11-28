"use strict";
/* hzedit: Settings → "Add hazards on the map". Opens the map without a round so you can draw, see and delete hazards.
   They are saved by GPS position (tune.js) and come back whenever you play there. */
(function(){
  R.hzEdit=false;R.hzKind='w';
  const live=()=>!!S.round||!!R.hzEdit;
  function row(h,i){
    const b=h.kind==='b';
    return '<div class="shot"><span>'+(b?T('Bunker','Bunker'):T('Water','Água'))+' '+(i+1)+(h.auto?' · '+T('auto','auto'):'')+'</span>'+(h.auto?'':'<button class="hzx" data-act="hzdel" data-id="'+h.id+'" aria-label="Remove">✕</button>')+'</div>';
  }
  const _sh=sheetHTML;
  sheetHTML=function(){
    if(!R.hzEdit||S.round)return _sh.apply(this,arguments);
    if(R.hzStep)return hzPromptHTML();
    const hs=(R.hzs||[]).filter(h=>h.a&&h.b);
    return '<div class="center"><div class="lbl">'+T('Hazards','Obstáculos')+'</div><div class="big-msg">'+T('Add hazards','Adicionar obstáculos')+'</div><div class="sub">'+T('Draw water or bunkers once. They are remembered by GPS position and come back whenever you play there.','Desenha água ou bunkers uma vez. Ficam guardados pela posição GPS e voltam sempre que jogares aí.')+'</div></div>'+
      '<div class="seg" style="margin:10px 0">'+[['w',T('Water','Água')],['b',T('Bunker','Bunker')]].map(x=>'<button class="'+(R.hzKind===x[0]?'on':'')+'" data-act="hzkind" data-v="'+x[0]+'">'+x[1]+'</button>').join('')+'</div>'+
      '<button class="cta" data-act="hz">'+T('⚠ Add hazard','⚠ Adicionar obstáculo')+'</button>'+
      (hs.length?'<div style="margin-top:10px">'+hs.map(row).join('')+'</div>':'')+
      '<div class="center"><button class="link" data-act="hzedone">'+T('Done','Concluir')+'</button></div>';
  };
  const _ph=placeHz;
  placeHz=function(ll){
    _ph.apply(this,arguments);
    try{if(R.hzEdit&&R.hzCur&&!R.hzCur.kind&&R.hzKind==='b')R.hzCur.kind='b';
        const h=(R.hzs||[]).slice(-1)[0];if(R.hzEdit&&h&&!h.kind&&R.hzKind==='b'&&h.b)h.kind='b';}catch(e){}
  };
  const _pt=placeTarget;
  placeTarget=function(){if(R.hzEdit&&!S.round)return;return _pt.apply(this,arguments);};
  const _a=act;
  act=function(a,b){
    if(a==='hzkind'){R.hzKind=b&&b.dataset&&b.dataset.v==='b'?'b':'w';refresh();return;}
    if(a==='hzedit'){
      R.hzEdit=true;R.hzStep=null;
      try{document.getElementById('panel').hidden=true;}catch(e){}
      const r=_a.apply(this,arguments);
      setTimeout(()=>{try{map.invalidateSize();if(R.me)map.setView(R.me,18);refresh();}catch(e){}},80);
      return r;
    }
    if(a==='hzedone'){
      if(R.hzCur&&R.hzStep&&R.hzStep!=='w')delHz(R.hzCur.id);
      R.hzEdit=false;R.hzStep=null;R.hzCur=null;
      const r=_a.apply(this,arguments);
      try{openPanel('settings');}catch(e){}
      return r;
    }
    return _a.apply(this,arguments);
  };
  const _st=settingsHTML;
  settingsHTML=function(){
    const h=_st.apply(this,arguments),k=h.lastIndexOf('<div style="margin-top:12px"><button class="sec" data-act="resetAll">');
    const bt='<div style="margin-top:18px"><h4 class="lbl">'+T('Hazards','Obstáculos')+'</h4><button class="sec" data-act="hzedit" style="width:100%">'+T('⚠ Add hazards on the map','⚠ Adicionar obstáculos no mapa')+'</button></div>';
    return k<0?h+bt:h.slice(0,k)+bt+h.slice(k);
  };
})();
