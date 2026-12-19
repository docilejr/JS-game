(()=>{
 if(typeof p5!=='function')return;
 const wrap=document.getElementById('wrap');
 const sheet=new URL('png/cursor.png',document.currentScript.src);
 const image=new Image();
 image.onload=()=>new p5(sketch=>{
  sketch.setup=()=>{
   sketch.noCanvas();
   const frameSize=96;
   const cursor=sketch.createDiv().parent(wrap).attribute('aria-hidden','true');
   cursor.style('position','absolute').style('width',frameSize+'px').style('height',frameSize+'px')
    .style('z-index','100').style('pointer-events','none').style('image-rendering','pixelated')
    .style('background-image','url("'+sheet.href+'")').style('background-repeat','no-repeat')
    .style('background-size',frameSize*2+'px '+frameSize+'px');
   cursor.hide();
   const hide=()=>{
    cursor.hide();
    wrap.classList.remove('sprite-cursor-active');
   };
   const update=event=>{
    if(event.pointerType!=='mouse')return;
    if(!wrap.contains(document.elementFromPoint(event.clientX,event.clientY))){hide();return;}
    cursor.position(event.clientX-39,event.clientY-6);
    cursor.style('background-position',(event.buttons&1)?-frameSize+'px 0':'0 0');
    cursor.show();
    wrap.classList.add('sprite-cursor-active');
   };
   for(const type of ['pointermove','pointerdown','pointerup'])window.addEventListener(type,update,{passive:true,capture:true});
   wrap.addEventListener('pointerleave',hide);
   window.addEventListener('pointercancel',hide);
   window.addEventListener('blur',hide);
  };
 });
 image.src=sheet.href;
})();
