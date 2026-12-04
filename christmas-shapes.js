/* Browser-native Christmas silhouette masks. */
(()=>{const S=1000/1024,setup=c=>{c.save();c.scale(S,S);c.fillStyle="#fff";c.strokeStyle="#fff";c.lineJoin="round";c.lineCap="round";},poly=(c,p)=>{c.beginPath();c.moveTo(...p[0]);for(let i=1;i<p.length;i++)c.lineTo(...p[i]);c.closePath();c.fill();},rect=(c,x,y,w,h)=>c.fillRect(x,y,w,h),ell=(c,x,y,w,h)=>{c.beginPath();c.ellipse(x+w/2,y+h/2,w/2,h/2,0,0,Math.PI*2);c.fill();},line=(c,p,w)=>{c.lineWidth=w;c.beginPath();c.moveTo(...p[0]);for(let i=1;i<p.length;i++)c.lineTo(...p[i]);c.stroke();},star=(c,cx,cy,R,r)=>{const p=[];for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,v=i%2?r:R;p.push([cx+v*Math.cos(a),cy+v*Math.sin(a)]);}poly(c,p);};
const P={
tree(c){poly(c,[[512,100],[610,290],[570,290],[700,480],[650,480],[800,700],[560,700],[560,890],[464,890],[464,700],[224,700],[374,480],[324,480],[454,290],[414,290]]);},
candycane(c){c.lineWidth=240;c.beginPath();c.moveTo(660,960);c.lineTo(660,400);c.bezierCurveTo(660,160,200,160,200,400);c.stroke();},
santahat(c){poly(c,[[230,730],[800,730],[790,560],[720,380],[650,250],[590,215],[500,260],[380,400],[280,580]]);rect(c,190,750,644,130);ell(c,525,95,150,150);},
sleigh(c){poly(c,[[200,740],[150,380],[250,410],[520,425],[700,420],[890,290],[940,500],[900,650],[740,750],[300,765]]);line(c,[[80,760],[80,830],[140,850],[760,850],[870,850],[940,820],[935,730]],34);line(c,[[300,750],[300,850]],26);line(c,[[680,740],[680,850]],26);},
maple(c){poly(c,[[512,135],[548,212],[562,252],[652,228],[628,300],[640,325],[618,425],[650,415],[705,357],[730,398],[848,383],[822,468],[855,520],[690,640],[698,732],[560,712],[528,715],[528,888],[497,888],[500,715],[465,712],[330,732],[336,640],[165,520],[200,468],[177,382],[293,398],[308,350],[388,430],[375,238],[445,265],[470,228]]);},
gift(c){rect(c,200,380,624,520);rect(c,165,300,694,100);rect(c,472,300,80,600);ell(c,320,150,180,160);ell(c,524,150,180,160);ell(c,472,230,80,80);},
snowman(c){ell(c,287,515,450,450);ell(c,397,325,230,230);ell(c,422,165,180,180);rect(c,380,150,264,28);rect(c,430,30,164,122);},
ornament(c){ell(c,172,240,680,680);rect(c,447,180,130,70);c.beginPath();c.ellipse(512,135,40,50,0,0,Math.PI*2);c.lineWidth=16;c.stroke();},
wreath(c){ell(c,102,90,820,820);c.globalCompositeOperation="destination-out";ell(c,277,265,470,470);c.globalCompositeOperation="source-over";},
reindeer(c){line(c,[[400,380],[350,250],[320,110]],30);line(c,[[350,250],[250,215],[215,140]],24);line(c,[[330,175],[410,140],[430,80]],22);line(c,[[624,380],[674,250],[704,110]],30);line(c,[[674,250],[774,215],[809,140]],24);line(c,[[694,175],[614,140],[594,80]],22);ell(c,195,340,130,130);ell(c,699,340,130,130);ell(c,255,350,514,550);ell(c,422,825,180,95);},
stocking(c){poly(c,[[300,230],[680,230],[680,620],[770,640],[910,660],[915,790],[920,885],[860,905],[790,905],[340,905],[270,905],[255,840],[290,780],[320,730],[300,700]]);rect(c,270,120,440,150);},
bell(c){poly(c,[[512,110],[390,120],[320,250],[300,480],[270,560],[150,800],[874,800],[754,560],[724,480],[704,250],[634,120]]);rect(c,130,780,764,80);ell(c,462,840,100,100);},
star(c){star(c,512,545,480,255);},
gingerbread(c){line(c,[[360,400],[200,300]],120);line(c,[[664,400],[824,300]],120);line(c,[[440,700],[350,880]],130);line(c,[[584,700],[674,880]],130);c.beginPath();c.roundRect(320,300,384,460,90);c.fill();ell(c,392,70,240,240);},
candle(c){c.beginPath();c.roundRect(335,330,354,570,30);c.fill();c.beginPath();c.moveTo(512,60);c.bezierCurveTo(430,170,430,270,512,285);c.bezierCurveTo(594,270,594,170,512,60);c.fill();},
mug(c){c.lineWidth=60;c.beginPath();c.ellipse(765,580,115,180,0,0,Math.PI*2);c.stroke();c.beginPath();c.roundRect(250,330,450,550,70);c.fill();},
mitten(c){ell(c,185,480,180,240);c.beginPath();c.roundRect(300,150,420,730,210);c.fill();rect(c,280,790,460,160);}
};
window.ChristmasShapeMasks={names:Object.keys(P),draw(ctx,name){if(!P[name])return false;setup(ctx);P[name](ctx);ctx.restore();return true;}};})();