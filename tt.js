(function(){
var COL=['#ff6b35','#14b8a6','#6d5bd0','#ffb703','#db2777'];
function T(a,b){return window.hi&&window.hi()?b:a}
function rows(box){return Array.prototype.map.call(box.querySelectorAll('.slot'),function(r){return{t:r.querySelector('span').textContent,s:r.querySelector('b').textContent}})}
function rr(x,a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()}
function fit(x,t,max){if(x.measureText(t).width<=max)return t;while(t.length>1&&x.measureText(t+'…').width>max)t=t.slice(0,-1);return t+'…'}
function draw(rs){
 var W=1080,pad=64,rh=116,gap=20,head=250,foot=190,H=head+rs.length*(rh+gap)+foot;
 var c=document.createElement('canvas');c.width=W;c.height=H;var x=c.getContext('2d');
 var g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#fff3e6');g.addColorStop(1,'#ffffff');x.fillStyle=g;x.fillRect(0,0,W,H);
 x.fillStyle='#6d5bd0';x.fillRect(0,0,W,190);
 x.fillStyle='#fff';rr(x,pad,43,104,104,26);x.fill();
 x.save();x.translate(pad,43);x.scale(104/256,104/256);x.strokeStyle='#6d5bd0';x.lineWidth=22;x.lineCap='round';x.lineJoin='round';x.stroke(new Path2D('M176 72C128 44 70 74 92 112c20 34 78 20 74 62-4 40-62 44-84 18'));x.fillStyle='#ff6b35';x.beginPath();x.arc(176,72,17,0,7);x.fill();x.restore();
 x.fillStyle='#fff';x.textBaseline='alphabetic';x.font='700 54px Figtree,system-ui,sans-serif';x.fillText(T('My daily timetable','मेरी रोज़ की समय-सारणी'),pad+132,100);
 x.font='500 30px Figtree,system-ui,sans-serif';x.fillStyle='#e6e3ff';x.fillText('Syllamap',pad+132,144);
 rs.forEach(function(r,i){var y=head+i*(rh+gap),col=COL[i%COL.length];
  x.save();x.shadowColor='rgba(20,18,43,.12)';x.shadowBlur=18;x.shadowOffsetY=6;x.fillStyle='#fff';rr(x,pad,y,W-2*pad,rh,26);x.fill();x.restore();
  x.fillStyle=col;rr(x,pad,y,16,rh,8);x.fill();
  x.fillStyle='#14122b';x.font='700 40px Figtree,system-ui,sans-serif';x.fillText(r.t,pad+48,y+rh/2+14);
  x.font='600 42px Figtree,system-ui,sans-serif';x.fillStyle=col;x.fillText(fit(x,r.s,W-2*pad-420),pad+400,y+rh/2+14)});
 var fy=head+rs.length*(rh+gap)+40;
 x.fillStyle='#5d5a73';x.font='500 30px Figtree,system-ui,sans-serif';x.fillText(T('Take a short break between blocks.','हर ब्लॉक के बीच थोड़ा आराम करें।'),pad,fy+30);
 x.fillStyle='#6d5bd0';x.font='700 32px Figtree,system-ui,sans-serif';x.fillText('syllamap.github.io/SyllaMap',pad,fy+90);
 return c}
document.addEventListener('click',function(e){
 var b=e.target.closest&&e.target.closest('[data-tt]');if(!b)return;
 var act=b.closest('.ttact'),box=act&&act.previousElementSibling;if(!box)return;
 var rs=rows(box);if(!rs.length)return;var c=draw(rs);
 if(b.getAttribute('data-tt')==='dl'){c.toBlob(function(bl){var a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download='syllamap-timetable.png';document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href)},3000)},'image/png');return}
 c.toBlob(function(bl){var f=new File([bl],'syllamap-timetable.png',{type:'image/png'});
  var go=function(){var txt=rs.map(function(r){return r.t+'  '+r.s}).join('\n')+'\n\nsyllamap.github.io/SyllaMap';window.open('https://wa.me/?text='+encodeURIComponent(txt),'_blank','noopener')};
  if(navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f],title:'Syllamap timetable',text:'syllamap.github.io/SyllaMap'}).catch(function(err){if(!err||err.name!=='AbortError')go()})}else go()},'image/png')});
})();
