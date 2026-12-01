(()=> {
 const $=id=>document.getElementById(id);
 let qr=null,logo=null,canvas=null;
 function load(file){return new Promise((resolve,reject)=>{const reader=new FileReader();reader.onerror=()=>reject(Error('Browser could not read this file.'));reader.onload=()=>{const im=new Image();im.onload=()=>resolve(im);im.onerror=()=>reject(Error('Selected file is not a supported image.'));im.src=reader.result};reader.readAsDataURL(file)})}
 function render(){
  if(!qr||!logo){$('status').textContent=qr?'QR loaded — now choose your logo':logo?'Logo loaded — now choose your QR PNG':'JavaScript active — choose both images';$('download').disabled=true;return}
  const w=qr.naturalWidth||qr.width,h=qr.naturalHeight||qr.height,c=document.createElement('canvas');c.width=w;c.height=h;
  const x=c.getContext('2d');if(!x){$('error').textContent='Canvas is unavailable in this browser.';return}
  x.drawImage(qr,0,0,w,h);
  const side=Math.min(w,h)*Number($('logosize').value)/100,pad=side*.14,scale=Math.min(side/logo.width,side/logo.height),dw=logo.width*scale,dh=logo.height*scale,cx=w/2,cy=h/2;
  if($('backing').checked){x.fillStyle='#fff';x.beginPath();const left=cx-side/2-pad,top=cy-side/2-pad,size=side+pad*2,r=Math.max(5,side*.07);if(x.roundRect)x.roundRect(left,top,size,size,r);else x.rect(left,top,size,size);x.fill()}
  x.drawImage(logo,cx-dw/2,cy-dh/2,dw,dh);canvas=c;$('stage').replaceChildren(c);$('status').textContent=w+' × '+h+' preview';$('download').disabled=false;
 }
 function pick(kind,input){
  const f=input.files&&input.files[0];$('error').textContent='';
  if(!f){$('status').textContent='No file selected';return}
  $('status').textContent='Selected '+(kind==='qr'?'QR':'logo')+': '+f.name+' — loading…';
  load(f).then(im=>{if(kind==='qr')qr=im;else logo=im;render()}).catch(err=>{$('status').textContent='Image loading failed';$('error').textContent=err.message;$('download').disabled=true});
 }
 const qrInput=$('qrfile'),logoInput=$('logofile'),size=$('logosize'),backing=$('backing'),download=$('download');
 if(!qrInput||!logoInput||!size||!backing||!download){$('status').textContent='Script loaded, but page controls are missing';return}
 qrInput.addEventListener('change',()=>pick('qr',qrInput));
 logoInput.addEventListener('change',()=>pick('logo',logoInput));
 size.addEventListener('input',()=>{$('sizeval').textContent=size.value+'%';render()});
 backing.addEventListener('change',render);
 download.addEventListener('click',()=>{if(!canvas)return;const a=document.createElement('a');a.download='qr-with-logo.png';a.href=canvas.toDataURL('image/png');a.click()});
 $('status').textContent='JavaScript loaded — choose both images';
})();