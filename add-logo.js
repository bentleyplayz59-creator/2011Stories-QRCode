(()=>{
 'use strict';
 const $=id=>document.getElementById(id);
 const OUTPUT=3600;
 let qr=null,logo=null,canvas=null;
 function load(file){return new Promise((resolve,reject)=>{
  const url=URL.createObjectURL(file),im=new Image();
  im.onload=()=>{URL.revokeObjectURL(url);resolve(im)};
  im.onerror=()=>{URL.revokeObjectURL(url);reject(Error('This image could not be decoded. For best enlargement quality, use an SVG logo.'))};
  im.src=url;
 })}
 function render(){
  const status=$('status'),download=$('download'),error=$('error');
  error.textContent='';
  if(!qr||!logo){status.textContent=qr?'QR loaded — choose your logo':logo?'Logo loaded — choose your QR PNG':'JavaScript loaded — choose both images';download.disabled=true;return}
  const c=document.createElement('canvas');c.width=OUTPUT;c.height=OUTPUT;
  const x=c.getContext('2d');
  if(!x){error.textContent='Canvas is unavailable in this browser.';download.disabled=true;return}
  x.fillStyle='#fff';x.fillRect(0,0,OUTPUT,OUTPUT);
  const qw=qr.naturalWidth||qr.width,qh=qr.naturalHeight||qr.height;
  const fit=Math.min(OUTPUT/qw,OUTPUT/qh),dw=Math.round(qw*fit),dh=Math.round(qh*fit);
  x.imageSmoothingEnabled=false;
  x.drawImage(qr,Math.round((OUTPUT-dw)/2),Math.round((OUTPUT-dh)/2),dw,dh);
  const qrSide=Math.min(dw,dh),logoSide=qrSide*Number($('logosize').value)/100;
  const pad=logoSide*.14,scale=Math.min(logoSide/logo.naturalWidth,logoSide/logo.naturalHeight);
  const lw=logo.naturalWidth*scale,lh=logo.naturalHeight*scale,cx=OUTPUT/2,cy=OUTPUT/2;
  if($('backing').checked){
   const left=cx-logoSide/2-pad,top=cy-logoSide/2-pad,box=logoSide+pad*2,r=Math.max(5,logoSide*.07);
   x.fillStyle='#fff';x.beginPath();
   if(x.roundRect)x.roundRect(left,top,box,box,r);else x.rect(left,top,box,box);
   x.fill();
  }
  x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';
  x.drawImage(logo,cx-lw/2,cy-lh/2,lw,lh);
  canvas=c;$('stage').replaceChildren(c);
  status.textContent='3600 × 3600 PNG · SVG logo supported';
  download.disabled=false;
 }
 function pick(kind,input){
  const file=input.files&&input.files[0];$('error').textContent='';
  if(!file){$('status').textContent='No file selected';return}
  $('status').textContent='Loading '+(kind==='qr'?'QR code':'logo')+'…';
  load(file).then(im=>{if(kind==='qr')qr=im;else logo=im;render()}).catch(err=>{
   $('status').textContent='Image loading failed';$('error').textContent=err.message;$('download').disabled=true;
  });
 }
 const qrInput=$('qrfile'),logoInput=$('logofile'),size=$('logosize'),backing=$('backing'),download=$('download');
 if(!qrInput||!logoInput||!size||!backing||!download){$('status').textContent='Script loaded, but page controls are missing';return}
 qrInput.addEventListener('change',()=>pick('qr',qrInput));
 logoInput.addEventListener('change',()=>pick('logo',logoInput));
 size.addEventListener('input',()=>{$('sizeval').textContent=size.value+'%';render()});
 backing.addEventListener('change',render);
 download.addEventListener('click',()=>{
  if(!canvas)return;
  download.disabled=true;
  canvas.toBlob(blob=>{
   download.disabled=false;
   if(!blob){$('error').textContent='Could not export the PNG. Please try again.';return}
   const url=URL.createObjectURL(blob),a=document.createElement('a');
   a.download='qr-with-logo-3600x3600.png';a.href=url;a.click();setTimeout(()=>URL.revokeObjectURL(url),1500);
  },'image/png');
 });
 $('status').textContent='JavaScript loaded — choose both images';
})();