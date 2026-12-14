var _STRINGS={
Ad:{
Mobile:{
Preroll:{
ReadyIn:"The game is ready in ",Loading:"Your game is loading...",Close:"Close"
},Header:{
ReadyIn:"The game is ready in ",Loading:"Your game is loading...",Close:"Close"
},End:{
ReadyIn:"Advertisement ends in ",Loading:"Please wait ...",Close:"Close"
}
}
},Splash:{
Loading:"Loading...",LogoLine1:"",LogoLine2:"",LogoLine3:"none",TapToStart:"TAP TO START"
},Game:{
title:"Catch The Shampoo",pause:"",setting:"",starttutor:"Learn how to play?",
yes:"YES",no:"NO",on:"ON",off:"OFF",gameover:"",score:"Score",highscore:"High Score",tutorTitle:"HOW TO PLAY",tutor1:"Tap and drag the bucket sideways",instruction:[{
text:"To earn points, catch as many whiskey bottles from the above list.",fill:"black"
}],endtutor:"BEGIN"
}
},fontReady=!1,fonts={
font1:"asap",font2:"holiday",font3:"lobster",font4:"coolvetica",font5:"bebasneue",font6:"marlboro"
},_t=function(b){
for(var c=b,d=1;
d<arguments.length;
d++)for(var e=!1;
!e;
){
var f=c.replace("%"+d,arguments[d]);

f!=c?c=f:e=!0
}return c
},curState=function(){
return ig.game.controller
},csound={
sfxPlay:function(b){
try{
return ig.soundHandler.sfxPlayer.play(b)
}catch(c){

}
},sfxStop:function(b){
return ig.soundHandler.sfxPlayer.soundList[b].stop()
},sfxIsPlaying:function(b){
return ig.soundHandler.sfxPlayer.soundList[b].playing()
},sfxVol:function(b,c){
ig.soundHandler.sfxPlayer.soundList[b].volume(c)
}
},stringToFunction=function(b){
b=b.split(".");
for(var c=window||this,d=0,e=b.length;
d<e;
d++)c=c[b[d]];
if("function"!==typeof c)throw Error("function not found");

return c
},jsonCache={

},imgCache={

},imageCache={

},passSplash=!1,LZString=function(){
function b(b,c){
if(!d[b]){
d[b]={

};
for(var e=0;
e<b.length;
e++)d[b][b.charAt(e)]=e
}return d[b][c]
}var c=String.fromCharCode,d={

},e={
compressToBase64:function(b){
if(null==b)return"";
b=e._compress(b,6,function(b){
return"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=".charAt(b)
});
switch(b.length%4){
default:case 0:return b;
case 1:return b+"===";
case 2:return b+"==";
case 3:return b+"="
}
},decompressFromBase64:function(c){
return null==
c?"":""==c?null:e._decompress(c.length,32,function(d){
return b("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",c.charAt(d))
})
},compressToUTF16:function(b){
return null==b?"":e._compress(b,15,function(b){
return c(b+32)
})+" "
},decompressFromUTF16:function(b){
return null==b?"":""==b?null:e._decompress(b.length,16384,function(c){
return b.charCodeAt(c)-32
})
},compressToUint8Array:function(b){
b=e.compress(b);
for(var c=new Uint8Array(2*b.length),d=0,p=b.length;
p>d;
d++){
var j=b.charCodeAt(d);

c[2*d]=j>>>8;
c[2*d+1]=j%256
}return c
},decompressFromUint8Array:function(b){
if(null===b||void 0===b)return e.decompress(b);
for(var d=Array(b.length/2),l=0,p=d.length;
p>l;
l++)d[l]=256*b[2*l]+b[2*l+1];
var j=[];
return d.forEach(function(b){
j.push(c(b))
}),e.decompress(j.join(""))
},compressToEncodedURIComponent:function(b){
return null==b?"":e._compress(b,6,function(b){
return"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-$".charAt(b)
})
},decompressFromEncodedURIComponent:function(c){
return null==
c?"":""==c?null:(c=c.replace(/ /g,"+"),e._decompress(c.length,32,function(d){
return b("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-$",c.charAt(d))
}))
},compress:function(b){
return e._compress(b,16,function(b){
return c(b)
})
},_compress:function(b,c,d){
if(null==b)return"";
var e,j,n,q={

},r={

},s="",u="",t="",y=2,B=3,F=2,H=[],x=0,D=0;
for(n=0;
n<b.length;
n+=1)if(s=b.charAt(n),Object.prototype.hasOwnProperty.call(q,s)||(q[s]=B++,r[s]=!0),u=t+s,Object.prototype.hasOwnProperty.call(q,u))t=
u;
else{
if(Object.prototype.hasOwnProperty.call(r,t)){
if(256>t.charCodeAt(0)){
for(e=0;
F>e;
e++)x<<=1,D==c-1?(D=0,H.push(d(x)),x=0):D++;
j=t.charCodeAt(0);
for(e=0;
8>e;
e++)x=x<<1|1&j,D==c-1?(D=0,H.push(d(x)),x=0):D++,j>>=1
}else{
j=1;
for(e=0;
F>e;
e++)x=x<<1|j,D==c-1?(D=0,H.push(d(x)),x=0):D++,j=0;
j=t.charCodeAt(0);
for(e=0;
16>e;
e++)x=x<<1|1&j,D==c-1?(D=0,H.push(d(x)),x=0):D++,j>>=1
}y--;
0==y&&(y=Math.pow(2,F),F++);
delete r[t]
}else{
j=q[t];
for(e=0;
F>e;
e++)x=x<<1|1&j,D==c-1?(D=0,H.push(d(x)),x=0):D++,j>>=1
}y--;

0==y&&(y=Math.pow(2,F),F++);
q[u]=B++;
t=String(s)
}if(""!==t){
if(Object.prototype.hasOwnProperty.call(r,t)){
if(256>t.charCodeAt(0)){
for(e=0;
F>e;
e++)x<<=1,D==c-1?(D=0,H.push(d(x)),x=0):D++;
j=t.charCodeAt(0);
for(e=0;
8>e;
e++)x=x<<1|1&j,D==c-1?(D=0,H.push(d(x)),x=0):D++,j>>=1
}else{
j=1;
for(e=0;
F>e;
e++)x=x<<1|j,D==c-1?(D=0,H.push(d(x)),x=0):D++,j=0;
j=t.charCodeAt(0);
for(e=0;
16>e;
e++)x=x<<1|1&j,D==c-1?(D=0,H.push(d(x)),x=0):D++,j>>=1
}y--;
0==y&&(y=Math.pow(2,F),F++);
delete r[t]
}else{
j=q[t];
for(e=0;
F>e;
e++)x=
x<<1|1&j,D==c-1?(D=0,H.push(d(x)),x=0):D++,j>>=1
}y--;
0==y&&(Math.pow(2,F),F++)
}j=2;
for(e=0;
F>e;
e++)x=x<<1|1&j,D==c-1?(D=0,H.push(d(x)),x=0):D++,j>>=1;
for(;
){
if(x<<=1,D==c-1){
H.push(d(x));
break
}D++
}return H.join("")
},decompress:function(b){
return null==b?"":""==b?null:e._decompress(b.length,32768,function(c){
return b.charCodeAt(c)
})
},_decompress:function(b,d,e){
var p,j,n,q,r,s,u=[],t=4,y=4,B=3;
j="";
var F=[],H=e(0),x=d,D=1;
for(p=0;
3>p;
p+=1)u[p]=p;
j=0;
q=Math.pow(2,2);
for(r=1;
r!=q;
)n=H&x,x>>=1,0==x&&
(x=d,H=e(D++)),j|=(0<n?1:0)*r,r<<=1;
switch(j){
case 0:j=0;
q=Math.pow(2,8);
for(r=1;
r!=q;
)n=H&x,x>>=1,0==x&&(x=d,H=e(D++)),j|=(0<n?1:0)*r,r<<=1;
s=c(j);
break;
case 1:j=0;
q=Math.pow(2,16);
for(r=1;
r!=q;
)n=H&x,x>>=1,0==x&&(x=d,H=e(D++)),j|=(0<n?1:0)*r,r<<=1;
s=c(j);
break;
case 2:return""
}p=u[3]=s;
for(F.push(s);
){
if(D>b)return"";
j=0;
q=Math.pow(2,B);
for(r=1;
r!=q;
)n=H&x,x>>=1,0==x&&(x=d,H=e(D++)),j|=(0<n?1:0)*r,r<<=1;
switch(s=j){
case 0:j=0;
q=Math.pow(2,8);
for(r=1;
r!=q;
)n=H&x,x>>=1,0==x&&(x=d,H=e(D++)),j|=(0<
n?1:0)*r,r<<=1;
u[y++]=c(j);
s=y-1;
t--;
break;
case 1:j=0;
q=Math.pow(2,16);
for(r=1;
r!=q;
)n=H&x,x>>=1,0==x&&(x=d,H=e(D++)),j|=(0<n?1:0)*r,r<<=1;
u[y++]=c(j);
s=y-1;
t--;
break;
case 2:return F.join("")
}if(0==t&&(t=Math.pow(2,B),B++),u[s])j=u[s];
else{
if(s!==y)return null;
j=p+p.charAt(0)
}F.push(j);
u[y++]=p+j.charAt(0);
t--;
p=j;
0==t&&(t=Math.pow(2,B),B++)
}
}
};
return e
}();
"function"==typeof define&&define.amd?define(function(){
return LZString
}):"undefined"!=typeof module&&null!=module&&(module.exports=LZString);

var FontDetect=function(){
function b(){
if(!c){
c=!0;
var b=document.body,d=document.body.firstChild,l=document.createElement("div");
l.id="fontdetectHelper";
e=document.createElement("span");
e.innerText="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
l.appendChild(e);
b.insertBefore(l,d);
l.style.position="absolute";
l.style.visibility="hidden";
l.style.top="-200px";
l.style.left="-100000px";
l.style.width="100000px";
l.style.height="200px";
l.style.fontSize="100px"
}
}var c=!1,d=["serif","sans-serif","monospace",
"cursive","fantasy"],e=null;
return{
onFontLoaded:function(d,e,l,p){
if(d){
var j=p&&p.msInterval?p.msInterval:100,n=p&&p.msTimeout?p.msTimeout:2E3;
if(e||l){
if(c||b(),this.isFontLoaded(d))return void(e&&e(d));
var q=this,r=(new Date).getTime(),s=setInterval(function(){
if(q.isFontLoaded(d))return clearInterval(s),void e(d);
(new Date).getTime()-r>n&&(clearInterval(s),l&&l(d))
},j)
}
}
},isFontLoaded:function(f){
var g=0,l=0;
c||b();
for(var p=0;
p<d.length;
++p){
if(e.style.fontFamily='"'+f+'",'+d[p],g=e.offsetWidth,
0<p&&g!=l)return!1;
l=g
}return!0
},whichFont:function(b){
b=(b instanceof Element?window.getComputedStyle(b).getPropertyValue("font-family"):window.jQuery?$(b).css("font-family"):"").split(",");
for(var c=b.shift();
c;
){
for(var c=c.replace(/^\s*['"]?\s*([^'"]*)\s*['"]?\s*$/,"$1"),e=0;
e<d.length;
e++)if(c==d[e])return c;
if(this.isFontLoaded(c))return c;
c=b.shift()
}return null
}
}
}();
var _SPRITESHEET={
ingame:{
frames:[{
frame:{
y:241,x:1202,w:270,h:106
},rotated:!1,filename:"ingame/ui/btn-bgm-off",trimmed:!1,sourceSize:{
h:106,w:270
},spriteSourceSize:{
y:0,x:0,w:270,h:106
}
},{
frame:{
y:349,x:1351,w:270,h:106
},rotated:!1,filename:"ingame/ui/btn-bgm-on",trimmed:!1,sourceSize:{
h:106,w:270
},spriteSourceSize:{
y:0,x:0,w:270,h:106
}
},{
frame:{
y:390,x:473,w:120,h:120
},rotated:!1,filename:"ingame/ui/btn-fullscreen",trimmed:!1,sourceSize:{
h:120,w:120
},spriteSourceSize:{
y:0,x:0,w:120,h:120
}
},{
frame:{
y:390,
x:595,w:120,h:120
},rotated:!1,filename:"ingame/ui/btn-fullscrn-exit",trimmed:!1,sourceSize:{
h:120,w:120
},spriteSourceSize:{
y:0,x:0,w:120,h:120
}
},{
frame:{
y:378,x:717,w:120,h:120
},rotated:!1,filename:"ingame/ui/btn-home",trimmed:!1,sourceSize:{
h:120,w:120
},spriteSourceSize:{
y:0,x:0,w:120,h:120
}
},{
frame:{
y:378,x:839,w:120,h:120
},rotated:!1,filename:"ingame/ui/btn-moregames",trimmed:!1,sourceSize:{
h:120,w:120
},spriteSourceSize:{
y:0,x:0,w:120,h:120
}
},{
frame:{
y:364,x:961,w:120,h:120
},rotated:!1,filename:"ingame/ui/btn-pause",
trimmed:!1,sourceSize:{
h:120,w:120
},spriteSourceSize:{
y:0,x:0,w:120,h:120
}
},{
frame:{
y:349,x:1205,w:144,h:160
},rotated:!1,filename:"ingame/ui/btn-play",trimmed:!1,sourceSize:{
h:160,w:144
},spriteSourceSize:{
y:0,x:0,w:144,h:160
}
},{
frame:{
y:241,x:1080,w:120,h:120
},rotated:!1,filename:"ingame/ui/btn-resume",trimmed:!1,sourceSize:{
h:120,w:120
},spriteSourceSize:{
y:0,x:0,w:120,h:120
}
},{
frame:{
y:1,x:1283,w:270,h:106
},rotated:!1,filename:"ingame/ui/btn-sfx-off",trimmed:!1,sourceSize:{
h:106,w:270
},spriteSourceSize:{
y:0,
x:0,w:270,h:106
}
},{
frame:{
y:109,x:1283,w:270,h:106
},rotated:!1,filename:"ingame/ui/btn-sfx-on",trimmed:!1,sourceSize:{
h:106,w:270
},spriteSourceSize:{
y:0,x:0,w:270,h:106
}
},{
frame:{
y:1,x:473,w:204,h:387
},rotated:!1,filename:"ingame/ui/gift 01",trimmed:!1,sourceSize:{
h:387,w:204
},spriteSourceSize:{
y:0,x:0,w:204,h:387
}
},{
frame:{
y:1,x:924,w:154,h:361
},rotated:!1,filename:"ingame/ui/gift 02",trimmed:!1,sourceSize:{
h:361,w:154
},spriteSourceSize:{
y:0,x:0,w:154,h:361
}
},{
frame:{
y:1,x:679,w:243,h:375
},rotated:!1,
filename:"ingame/ui/gift 03",trimmed:!1,sourceSize:{
h:375,w:243
},spriteSourceSize:{
y:0,x:0,w:243,h:375
}
},{
frame:{
y:1,x:1080,w:201,h:238
},rotated:!1,filename:"ingame/ui/hand",trimmed:!1,sourceSize:{
h:238,w:201
},spriteSourceSize:{
y:0,x:0,w:201,h:238
}
},{
frame:{
y:1,x:1,w:470,h:495
},rotated:!1,filename:"ingame/ui/ice-bucket",trimmed:!1,sourceSize:{
h:495,w:470
},spriteSourceSize:{
y:0,x:0,w:470,h:495
}
},{
frame:{
y:457,x:1351,w:52,h:44
},rotated:!1,filename:"ingame/ui/ice-particle",trimmed:!1,sourceSize:{
h:44,
w:52
},spriteSourceSize:{
y:0,x:0,w:52,h:44
}
},{
frame:{
y:173,x:1560,w:66,h:66
},rotated:!1,filename:"ingame/ui/icon-score",trimmed:!1,sourceSize:{
h:66,w:66
},spriteSourceSize:{
y:0,x:0,w:66,h:66
}
},{
frame:{
y:241,x:1560,w:66,h:66
},rotated:!1,filename:"ingame/ui/icon-time",trimmed:!1,sourceSize:{
h:66,w:66
},spriteSourceSize:{
y:0,x:0,w:66,h:66
}
},{
frame:{
y:217,x:1474,w:84,h:84
},rotated:!1,filename:"ingame/ui/icon_1",trimmed:!1,sourceSize:{
h:84,w:84
},spriteSourceSize:{
y:0,x:0,w:84,h:84
}
},{
frame:{
y:1,x:1555,w:84,
h:84
},rotated:!1,filename:"ingame/ui/icon_2",trimmed:!1,sourceSize:{
h:84,w:84
},spriteSourceSize:{
y:0,x:0,w:84,h:84
}
},{
frame:{
y:87,x:1555,w:84,h:84
},rotated:!1,filename:"ingame/ui/icon_3",trimmed:!1,sourceSize:{
h:84,w:84
},spriteSourceSize:{
y:0,x:0,w:84,h:84
}
},{
frame:{
y:363,x:1083,w:120,h:120
},rotated:!1,filename:"ingame/ui/settings",trimmed:!1,sourceSize:{
h:120,w:120
},spriteSourceSize:{
y:0,x:0,w:120,h:120
}
}]
},ingame:{
frames:[{
frame:{
y:241,x:1202,w:270,h:106
},rotated:!1,filename:"ingame/ui/btn-bgm-off",
trimmed:!1,sourceSize:{
h:106,w:270
},spriteSourceSize:{
y:0,x:0,w:270,h:106
}
},{
frame:{
y:349,x:1351,w:270,h:106
},rotated:!1,filename:"ingame/ui/btn-bgm-on",trimmed:!1,sourceSize:{
h:106,w:270
},spriteSourceSize:{
y:0,x:0,w:270,h:106
}
},{
frame:{
y:390,x:473,w:120,h:120
},rotated:!1,filename:"ingame/ui/btn-fullscreen",trimmed:!1,sourceSize:{
h:120,w:120
},spriteSourceSize:{
y:0,x:0,w:120,h:120
}
},{
frame:{
y:390,x:595,w:120,h:120
},rotated:!1,filename:"ingame/ui/btn-fullscrn-exit",trimmed:!1,sourceSize:{
h:120,w:120
},
spriteSourceSize:{
y:0,x:0,w:120,h:120
}
},{
frame:{
y:378,x:717,w:120,h:120
},rotated:!1,filename:"ingame/ui/btn-home",trimmed:!1,sourceSize:{
h:120,w:120
},spriteSourceSize:{
y:0,x:0,w:120,h:120
}
},{
frame:{
y:378,x:839,w:120,h:120
},rotated:!1,filename:"ingame/ui/btn-moregames",trimmed:!1,sourceSize:{
h:120,w:120
},spriteSourceSize:{
y:0,x:0,w:120,h:120
}
},{
frame:{
y:364,x:961,w:120,h:120
},rotated:!1,filename:"ingame/ui/btn-pause",trimmed:!1,sourceSize:{
h:120,w:120
},spriteSourceSize:{
y:0,x:0,w:120,h:120
}
},{
frame:{
y:349,
x:1205,w:144,h:160
},rotated:!1,filename:"ingame/ui/btn-play",trimmed:!1,sourceSize:{
h:160,w:144
},spriteSourceSize:{
y:0,x:0,w:144,h:160
}
},{
frame:{
y:241,x:1080,w:120,h:120
},rotated:!1,filename:"ingame/ui/btn-resume",trimmed:!1,sourceSize:{
h:120,w:120
},spriteSourceSize:{
y:0,x:0,w:120,h:120
}
},{
frame:{
y:1,x:1283,w:270,h:106
},rotated:!1,filename:"ingame/ui/btn-sfx-off",trimmed:!1,sourceSize:{
h:106,w:270
},spriteSourceSize:{
y:0,x:0,w:270,h:106
}
},{
frame:{
y:109,x:1283,w:270,h:106
},rotated:!1,filename:"ingame/ui/btn-sfx-on",
trimmed:!1,sourceSize:{
h:106,w:270
},spriteSourceSize:{
y:0,x:0,w:270,h:106
}
},{
frame:{
y:1,x:473,w:204,h:387
},rotated:!1,filename:"ingame/ui/gift 01",trimmed:!1,sourceSize:{
h:387,w:204
},spriteSourceSize:{
y:0,x:0,w:204,h:387
}
},{
frame:{
y:1,x:924,w:154,h:361
},rotated:!1,filename:"ingame/ui/gift 02",trimmed:!1,sourceSize:{
h:361,w:154
},spriteSourceSize:{
y:0,x:0,w:154,h:361
}
},{
frame:{
y:1,x:679,w:243,h:375
},rotated:!1,filename:"ingame/ui/gift 03",trimmed:!1,sourceSize:{
h:375,w:243
},spriteSourceSize:{
y:0,x:0,
w:243,h:375
}
},{
frame:{
y:1,x:1080,w:201,h:238
},rotated:!1,filename:"ingame/ui/hand",trimmed:!1,sourceSize:{
h:238,w:201
},spriteSourceSize:{
y:0,x:0,w:201,h:238
}
},{
frame:{
y:1,x:1,w:470,h:495
},rotated:!1,filename:"ingame/ui/ice-bucket",trimmed:!1,sourceSize:{
h:495,w:470
},spriteSourceSize:{
y:0,x:0,w:470,h:495
}
},{
frame:{
y:457,x:1351,w:52,h:44
},rotated:!1,filename:"ingame/ui/ice-particle",trimmed:!1,sourceSize:{
h:44,w:52
},spriteSourceSize:{
y:0,x:0,w:52,h:44
}
},{
frame:{
y:173,x:1560,w:66,h:66
},rotated:!1,filename:"ingame/ui/icon-score",
trimmed:!1,sourceSize:{
h:66,w:66
},spriteSourceSize:{
y:0,x:0,w:66,h:66
}
},{
frame:{
y:241,x:1560,w:66,h:66
},rotated:!1,filename:"ingame/ui/icon-time",trimmed:!1,sourceSize:{
h:66,w:66
},spriteSourceSize:{
y:0,x:0,w:66,h:66
}
},{
frame:{
y:217,x:1474,w:84,h:84
},rotated:!1,filename:"ingame/ui/icon_1",trimmed:!1,sourceSize:{
h:84,w:84
},spriteSourceSize:{
y:0,x:0,w:84,h:84
}
},{
frame:{
y:1,x:1555,w:84,h:84
},rotated:!1,filename:"ingame/ui/icon_2",trimmed:!1,sourceSize:{
h:84,w:84
},spriteSourceSize:{
y:0,x:0,w:84,h:84
}
},
{
frame:{
y:87,x:1555,w:84,h:84
},rotated:!1,filename:"ingame/ui/icon_3",trimmed:!1,sourceSize:{
h:84,w:84
},spriteSourceSize:{
y:0,x:0,w:84,h:84
}
},{
frame:{
y:363,x:1083,w:120,h:120
},rotated:!1,filename:"ingame/ui/settings",trimmed:!1,sourceSize:{
h:120,w:120
},spriteSourceSize:{
y:0,x:0,w:120,h:120
}
}]
}
};
var _SETTINGS={
API:{
Enabled:!0,Log:{
Events:{
InitializeGame:!0,EndGame:!0,Level:{
Begin:!0,End:!0,Win:!0,Lose:!0,Draw:!0
}
}
}
},Ad:{
Mobile:{
Preroll:{
Enabled:!1,Duration:5,Width:300,Height:250,Rotation:{
Enabled:!1,Weight:{
MobileAdInGamePreroll:40,MobileAdInGamePreroll2:40,MobileAdInGamePreroll3:20
}
}
},Header:{
Enabled:!1,Duration:5,Width:320,Height:50,Rotation:{
Enabled:!1,Weight:{
MobileAdInGameHeader:40,MobileAdInGameHeader2:40,MobileAdInGameHeader3:20
}
}
},Footer:{
Enabled:!1,Duration:5,Width:320,Height:50,
Rotation:{
Enabled:!1,Weight:{
MobileAdInGameFooter:40,MobileAdInGameFooter2:40,MobileAdInGameFooter3:20
}
}
},End:{
Enabled:!1,Duration:1,Width:300,Height:250,Rotation:{
Enabled:!1,Weight:{
MobileAdInGameEnd:40,MobileAdInGameEnd2:40,MobileAdInGameEnd3:20
}
}
}
}
},Language:{
Default:"en"
},DeveloperBranding:{
Splash:{
Enabled:!1
},Logo:{
Enabled:!1,Link:"",LinkEnabled:!1,NewWindow:!0,Width:166,Height:61
}
},Branding:{
Splash:{
Enabled:!1
},Logo:{
Enabled:!1,Link:"http://google.com",LinkEnabled:!0,NewWindow:!0,
Width:280,Height:34
}
},MoreGames:{
Enabled:!1,Link:"",NewWindow:!0
},Gamecenter:{
Enabled:!1
},TapToStartAudioUnlock:{
Enabled:!1
},AllowFullscreen:{
Enabled:!1
}
};
var MobileAdInGamePreroll={
ad_duration:_SETTINGS.Ad.Mobile.Preroll.Duration,ad_width:_SETTINGS.Ad.Mobile.Preroll.Width,ad_height:_SETTINGS.Ad.Mobile.Preroll.Height,ready_in:_STRINGS.Ad.Mobile.Preroll.ReadyIn,loading:_STRINGS.Ad.Mobile.Preroll.Loading,close:_STRINGS.Ad.Mobile.Preroll.Close+"&nbsp;
&nbsp;
&nbsp;
&nbsp;
&nbsp;
&nbsp;
&nbsp;
&nbsp;
&nbsp;
&nbsp;
",Initialize:function(){
if(_SETTINGS.Ad.Mobile.Preroll.Rotation.Enabled){
var b=_SETTINGS.Ad.Mobile.Preroll.Rotation.Weight,c=b.MobileAdInGamePreroll,d=
c+b.MobileAdInGamePreroll2,b=d+b.MobileAdInGamePreroll3,e=Math.floor(100*Math.random());
console.log("seed: ",e);
e<=c?this.selectedOverlayName="MobileAdInGamePreroll":e<=d?this.selectedOverlayName="MobileAdInGamePreroll2":e<=b&&(this.selectedOverlayName="MobileAdInGamePreroll3");
console.log("Ad rotating preroll enabled")
}else this.selectedOverlayName="MobileAdInGamePreroll",console.log("Ad rotating preroll disabled");
console.log("selected:",this.selectedOverlayName);
this.overlay=$("#"+this.selectedOverlayName);

this.box=$("#"+this.selectedOverlayName+"-Box");
this.game=$("#game");
this.boxContents={
footer:$("#"+this.selectedOverlayName+"-Box-Footer"),header:$("#"+this.selectedOverlayName+"-Box-Header"),close:$("#"+this.selectedOverlayName+"-Box-Close"),body:$("#"+this.selectedOverlayName+"-Box-Body")
};
this.box.width(this.ad_width);
this.box.height(this.ad_height);
this.box.css("left",(this.overlay.width()-this.box.width())/2);
this.box.css("top",(this.overlay.height()-this.box.height()-this.boxContents.header.height()-
this.boxContents.footer.height())/2);
this.overlay.show(this.Timer(this.ad_duration))
},Timer:function(b){
var c=b,d=setInterval(function(){
MobileAdInGamePreroll.boxContents.header.text(MobileAdInGamePreroll.ready_in+c+"...");
MobileAdInGamePreroll.boxContents.footer.text(MobileAdInGamePreroll.loading);
c--;
0>c&&(clearInterval(d),MobileAdInGamePreroll.boxContents.close.css("left",MobileAdInGamePreroll.boxContents.body.width()-23),MobileAdInGamePreroll.boxContents.close.show(),MobileAdInGamePreroll.boxContents.header.html(MobileAdInGamePreroll.close),
MobileAdInGamePreroll.boxContents.footer.text(""))
},1E3)
},Close:function(){
this.boxContents.close.hide();
this.overlay.hide()
}
};
var MobileAdInGameHeader={
ad_duration:_SETTINGS.Ad.Mobile.Header.Duration,ad_width:_SETTINGS.Ad.Mobile.Header.Width,ad_height:_SETTINGS.Ad.Mobile.Header.Height,Initialize:function(){
if(_SETTINGS.Ad.Mobile.Header.Rotation.Enabled){
var b=_SETTINGS.Ad.Mobile.Header.Rotation.Weight,c=b.MobileAdInGameHeader,d=c+b.MobileAdInGameHeader2,b=d+b.MobileAdInGameHeader3,e=Math.floor(100*Math.random());
console.log("seed: ",e);
e<=c?this.selectedOverlayName="MobileAdInGameHeader":e<=d?this.selectedOverlayName="MobileAdInGameHeader2":
e<=b&&(this.selectedOverlayName="MobileAdInGameHeader3");
console.log("Ad rotating header enabled")
}else this.selectedOverlayName="MobileAdInGameHeader",console.log("Ad rotating header disabled");
this.div=$("#"+this.selectedOverlayName);
this.game=$("#game");
this.div.width(this.ad_width);
this.div.height(this.ad_height);
this.div.css("left",this.game.position().left+(this.game.width()-this.div.width())/2);
this.div.css("top",0);
this.div.show(this.Timer(this.ad_duration))
},Timer:function(b){
var c=setInterval(function(){
b--;

0>b&&(MobileAdInGameHeader.div.hide(),clearInterval(c))
},1E3)
}
};
var MobileAdInGameFooter={
ad_duration:_SETTINGS.Ad.Mobile.Footer.Duration,ad_width:_SETTINGS.Ad.Mobile.Footer.Width,ad_height:_SETTINGS.Ad.Mobile.Footer.Height,Initialize:function(){
if(_SETTINGS.Ad.Mobile.Footer.Rotation.Enabled){
var b=_SETTINGS.Ad.Mobile.Footer.Rotation.Weight,c=b.MobileAdInGameFooter,d=c+b.MobileAdInGameFooter2,b=d+b.MobileAdInGameFooter3,e=Math.floor(100*Math.random());
console.log("seed: ",e);
e<=c?this.selectedOverlayName="MobileAdInGameFooter":e<=d?this.selectedOverlayName="MobileAdInGameFooter2":
e<=b&&(this.selectedOverlayName="MobileAdInGameFooter3");
console.log("Ad rotating footer enabled")
}else this.selectedOverlayName="MobileAdInGameFooter",console.log("Ad rotating footer disabled");
this.div=$("#"+this.selectedOverlayName);
this.game=$("#game");
this.div.width(this.ad_width);
this.div.height(this.ad_height);
this.div.css("left",this.game.position().left+(this.game.width()-this.div.width())/2);
this.div.css("top",this.game.height()-this.div.height()-5);
this.div.show(this.Timer(this.ad_duration))
},
Timer:function(b){
var c=setInterval(function(){
b--;
0>b&&(MobileAdInGameFooter.div.hide(),clearInterval(c))
},1E3)
}
};
var MobileAdInGameEnd={
ad_duration:_SETTINGS.Ad.Mobile.End.Duration,ad_width:_SETTINGS.Ad.Mobile.End.Width,ad_height:_SETTINGS.Ad.Mobile.End.Height,ready_in:_STRINGS.Ad.Mobile.End.ReadyIn,loading:_STRINGS.Ad.Mobile.End.Loading,close:_STRINGS.Ad.Mobile.End.Close+"&nbsp;
&nbsp;
&nbsp;
&nbsp;
&nbsp;
&nbsp;
&nbsp;
&nbsp;
&nbsp;
&nbsp;
",Initialize:function(){
if(_SETTINGS.Ad.Mobile.End.Rotation.Enabled){
var b=_SETTINGS.Ad.Mobile.End.Rotation.Weight,c=b.MobileAdInGameEnd,d=c+b.MobileAdInGameEnd2,b=d+b.MobileAdInGameEnd3,
e=Math.floor(100*Math.random());
console.log("seed: ",e);
e<=c?this.selectedOverlayName="MobileAdInGameEnd":e<=d?this.selectedOverlayName="MobileAdInGameEnd2":e<=b&&(this.selectedOverlayName="MobileAdInGameEnd3");
console.log("Ad rotating end enabled")
}else this.selectedOverlayName="MobileAdInGameEnd",console.log("Ad rotating end disabled");
console.log("selected:",this.selectedOverlayName);
this.overlay=$("#"+this.selectedOverlayName);
this.box=$("#"+this.selectedOverlayName+"-Box");
this.game=$("#game");

this.boxContents={
footer:$("#"+this.selectedOverlayName+"-Box-Footer"),header:$("#"+this.selectedOverlayName+"-Box-Header"),close:$("#"+this.selectedOverlayName+"-Box-Close"),body:$("#"+this.selectedOverlayName+"-Box-Body")
};
this.box.width(this.ad_width);
this.box.height(this.ad_height);
this.box.css("left",(this.overlay.width()-this.box.width())/2);
this.box.css("top",(this.overlay.height()-this.box.height()-this.boxContents.header.height()-this.boxContents.footer.height())/2);
this.overlay.show(this.Timer(this.ad_duration))
},
Timer:function(b){
var c=b,d=setInterval(function(){
MobileAdInGameEnd.boxContents.header.text(MobileAdInGameEnd.ready_in+c+"...");
MobileAdInGameEnd.boxContents.footer.text(MobileAdInGameEnd.loading);
c--;
0>c&&(clearInterval(d),MobileAdInGameEnd.boxContents.close.css("left",MobileAdInGameEnd.boxContents.body.width()-23),MobileAdInGameEnd.boxContents.close.show(),MobileAdInGameEnd.boxContents.header.html(MobileAdInGameEnd.close),MobileAdInGameEnd.boxContents.footer.text(""))
},1E3)
},Close:function(){
this.boxContents.close.hide();

this.overlay.hide()
}
};
!function(b,c){
"object"==typeof module&&"object"==typeof module.exports?module.exports=b.document?c(b,!0):function(b){
if(!b.document)throw Error("jQuery requires a window with a document");
return c(b)
}:c(b)
}("undefined"!=typeof window?window:this,function(b,c){
function d(b,c){
c=c||E;
var d=c.createElement("script");
d.text=b;
c.head.appendChild(d).parentNode.removeChild(d)
}function e(b){
var c=!!b&&"length"in b&&b.length,d=m.type(b);
return"function"!==d&&!m.isWindow(b)&&("array"===d||0===c||"number"==
typeof c&&0<c&&c-1 in b)
}function f(b,c){
return b.nodeName&&b.nodeName.toLowerCase()===c.toLowerCase()
}function g(b,c,d){
return m.isFunction(c)?m.grep(b,function(b,A){
return!!c.call(b,A,b)!==d
}):c.nodeType?m.grep(b,function(b){
return b===c!==d
}):"string"!=typeof c?m.grep(b,function(b){
return-1<Ia.call(c,b)!==d
}):Bc.test(c)?m.filter(c,b,d):(c=m.filter(c,b),m.grep(b,function(b){
return-1<Ia.call(c,b)!==d&&1===b.nodeType
}))
}function l(b,c){
for(;
(b=b[c])&&1!==b.nodeType;
);
return b
}function p(b){
return b
}
function j(b){
throw b;

}function n(b,c,d,e){
var j;
try{
b&&m.isFunction(j=b.promise)?j.call(b).done(c).fail(d):b&&m.isFunction(j=b.then)?j.call(b,c,d):c.apply(void 0,[b].slice(e))
}catch(f){
d.apply(void 0,[f])
}
}function q(){
E.removeEventListener("DOMContentLoaded",q);
b.removeEventListener("load",q);
m.ready()
}function r(){
this.expando=m.expando+r.uid++
}function s(b,c,d){
var e;
if(void 0===d&&1===b.nodeType)if(e="data-"+c.replace(Cc,"-$&").toLowerCase(),d=b.getAttribute(e),"string"==typeof d){
try{
d="true"===
d||"false"!==d&&("null"===d?null:d===+d+""?+d:Dc.test(d)?JSON.parse(d):d)
}catch(j){

}T.set(b,c,d)
}else d=void 0;
return d
}function u(b,c,d,e){
var j,f=1,g=20,n=e?function(){
return e.cur()
}:function(){
return m.css(b,c,"")
},q=n(),l=d&&d[3]||(m.cssNumber[c]?"":"px"),r=(m.cssNumber[c]||"px"!==l&&+q)&&Ja.exec(m.css(b,c));
if(r&&r[3]!==l){
l=l||r[3];
d=d||[];
r=+q||1;
do f=f||".5",r/=f,m.style(b,c,r+l);
while(f!==(f=n()/q)&&1!==f&&--g)
}return d&&(r=+r||+q||0,j=d[1]?r+(d[1]+1)*d[2]:+d[2],e&&(e.unit=l,e.start=r,e.end=
j)),j
}function t(b,c){
for(var d,e,j=[],f=0,g=b.length;
f<g;
f++)if(e=b[f],e.style)if(d=e.style.display,c){
if("none"===d&&(j[f]=C.get(e,"display")||null,j[f]||(e.style.display="")),""===e.style.display&&Ra(e)){
d=j;
var n=f,q,l=void 0;
q=e.ownerDocument;
var r=e.nodeName;
q=(e=Fb[r])?e:(l=q.body.appendChild(q.createElement(r)),e=m.css(l,"display"),l.parentNode.removeChild(l),"none"===e&&(e="block"),Fb[r]=e,e);
d[n]=q
}
}else"none"!==d&&(j[f]="none",C.set(e,"display",d));
for(f=0;
f<g;
f++)null!=j[f]&&(b[f].style.display=
j[f]);
return b
}function y(b,c){
var d;
return d="undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName(c||"*"):"undefined"!=typeof b.querySelectorAll?b.querySelectorAll(c||"*"):[],void 0===c||c&&f(b,c)?m.merge([b],d):d
}function B(b,c){
for(var d=0,e=b.length;
d<e;
d++)C.set(b[d],"globalEval",!c||C.get(c[d],"globalEval"))
}function F(b,c,d,e,j){
for(var f,g,n,q,l=c.createDocumentFragment(),r=[],p=0,s=b.length;
p<s;
p++)if(f=b[p],f||0===f)if("object"===m.type(f))m.merge(r,f.nodeType?[f]:f);
else if(Fc.test(f)){
g=
g||l.appendChild(c.createElement("div"));
n=(Gb.exec(f)||["",""])[1].toLowerCase();
n=X[n]||X._default;
g.innerHTML=n[1]+m.htmlPrefilter(f)+n[2];
for(n=n[0];
n--;
)g=g.lastChild;
m.merge(r,g.childNodes);
g=l.firstChild;
g.textContent=""
}else r.push(c.createTextNode(f));
l.textContent="";
for(p=0;
f=r[p++];
)if(e&&-1<m.inArray(f,e))j&&j.push(f);
else if(q=m.contains(f.ownerDocument,f),g=y(l.appendChild(f),"script"),q&&B(g),d)for(n=0;
f=g[n++];
)Hb.test(f.type||"")&&d.push(f);
return l
}function H(){
return!0
}function x(){
return!1
}
function D(){
try{
return E.activeElement
}catch(b){

}
}function ta(b,c,d,e,f,j){
var g,n;
if("object"==typeof c){
"string"!=typeof d&&(e=e||d,d=void 0);
for(n in c)ta(b,n,d,e,c[n],j);
return b
}if(null==e&&null==f?(f=d,e=d=void 0):null==f&&("string"==typeof d?(f=e,e=void 0):(f=e,e=d,d=void 0)),!1===f)f=x;
else if(!f)return b;
return 1===j&&(g=f,f=function(b){
return m().off(b),g.apply(this,arguments)
},f.guid=g.guid||(g.guid=m.guid++)),b.each(function(){
m.event.add(this,c,f,e,d)
})
}function G(b,c){
return f(b,"table")&&
f(11!==c.nodeType?c:c.firstChild,"tr")?m(">tbody",b)[0]||b:b
}function Sa(b){
return b.type=(null!==b.getAttribute("type"))+"/"+b.type,b
}function W(b){
var c=Gc.exec(b.type);
return c?b.type=c[1]:b.removeAttribute("type"),b
}function Ib(b,c){
var d,e,f,j,g,n;
if(1===c.nodeType){
if(C.hasData(b)&&(d=C.access(b),e=C.set(c,d),n=d.events))for(f in delete e.handle,e.events={

},n){
d=0;
for(e=n[f].length;
d<e;
d++)m.event.add(c,f,n[f][d])
}T.hasData(b)&&(j=T.access(b),g=m.extend({

},j),T.set(c,g))
}
}function na(b,c,e,
f){
c=Jb.apply([],c);
var j,g,n,q,l=0,r=b.length,p=r-1,s=c[0],u=m.isFunction(s);
if(u||1<r&&"string"==typeof s&&!L.checkClone&&Hc.test(s))return b.each(function(d){
var j=b.eq(d);
u&&(c[0]=s.call(this,d,j.html()));
na(j,c,e,f)
});
if(r&&(j=F(c,b[0].ownerDocument,!1,b,f),g=j.firstChild,1===j.childNodes.length&&(j=g),g||f)){
g=m.map(y(j,"script"),Sa);
for(n=g.length;
l<r;
l++)q=j,l!==p&&(q=m.clone(q,!0,!0),n&&m.merge(g,y(q,"script"))),e.call(b[l],q,l);
if(n){
j=g[g.length-1].ownerDocument;
m.map(g,W);
for(l=0;
l<n;
l++)q=
g[l],Hb.test(q.type||"")&&!C.access(q,"globalEval")&&m.contains(j,q)&&(q.src?m._evalUrl&&m._evalUrl(q.src):d(q.textContent.replace(Jc,""),j))
}
}return b
}function Ta(b,c,d){
for(var e=c?m.filter(c,b):b,f=0;
null!=(c=e[f]);
f++)d||1!==c.nodeType||m.cleanData(y(c)),c.parentNode&&(d&&m.contains(c.ownerDocument,c)&&B(y(c,"script")),c.parentNode.removeChild(c));
return b
}function Ka(b,c,d){
var e,f,j,g,n=b.style;
return d=d||Ua(b),d&&(g=d.getPropertyValue(c)||d[c],""!==g||m.contains(b.ownerDocument,b)||(g=m.style(b,
c)),!L.pixelMarginRight()&&mb.test(g)&&Kb.test(c)&&(e=n.width,f=n.minWidth,j=n.maxWidth,n.minWidth=n.maxWidth=n.width=g,g=d.width,n.width=e,n.minWidth=f,n.maxWidth=j)),void 0!==g?g+"":g
}function Lb(b,c){
return{
get:function(){
return b()?void delete this.get:(this.get=c).apply(this,arguments)
}
}
}function Y(b){
var c=m.cssProps[b];
if(!c){
var c=m.cssProps,d;
a:if(d=b,!(d in Mb)){
for(var e=d[0].toUpperCase()+d.slice(1),f=Nb.length;
f--;
)if(d=Nb[f]+e,d in Mb)break a;
d=void 0
}c=c[b]=d||b
}return c
}function Z(b,
c,d){
return(b=Ja.exec(c))?Math.max(0,b[2]-(d||0))+(b[3]||"px"):c
}function aa(b,c,d,e,f){
var j=0;
for(c=d===(e?"border":"content")?4:"width"===c?1:0;
4>c;
c+=2)"margin"===d&&(j+=m.css(b,d+ua[c],!0,f)),e?("content"===d&&(j-=m.css(b,"padding"+ua[c],!0,f)),"margin"!==d&&(j-=m.css(b,"border"+ua[c]+"Width",!0,f))):(j+=m.css(b,"padding"+ua[c],!0,f),"padding"!==d&&(j+=m.css(b,"border"+ua[c]+"Width",!0,f)));
return j
}function Ob(b,c,d){
var e,f=Ua(b),j=Ka(b,c,f),g="border-box"===m.css(b,"boxSizing",!1,f);
return mb.test(j)?
j:(e=g&&(L.boxSizingReliable()||j===b.style[c]),"auto"===j&&(j=b["offset"+c[0].toUpperCase()+c.slice(1)]),j=parseFloat(j)||0,j+aa(b,c,d||(g?"border":"content"),e,f)+"px")
}function P(b,c,d,e,f){
return new P.prototype.init(b,c,d,e,f)
}function oa(){
Va&&(!1===E.hidden&&b.requestAnimationFrame?b.requestAnimationFrame(oa):b.setTimeout(oa,m.fx.interval),m.fx.tick())
}function U(){
return b.setTimeout(function(){
Da=void 0
}),Da=m.now()
}function Q(b,c){
var d,e=0,f={
height:b
};
for(c=c?1:0;
4>e;
e+=2-c)d=ua[e],f["margin"+
d]=f["padding"+d]=b;
return c&&(f.opacity=f.width=b),f
}function Pb(b,c,d){
for(var e,f=(fa.tweeners[c]||[]).concat(fa.tweeners["*"]),j=0,g=f.length;
j<g;
j++)if(e=f[j].call(d,c,b))return e
}function fa(b,c,d){
var e,f,j=0,g=fa.prefilters.length,n=m.Deferred().always(function(){
delete q.elem
}),q=function(){
if(f)return!1;
for(var c=Da||U(),c=Math.max(0,l.startTime+l.duration-c),d=1-(c/l.duration||0),e=0,j=l.tweens.length;
e<j;
e++)l.tweens[e].run(d);
return n.notifyWith(b,[l,d,c]),1>d&&j?c:(j||n.notifyWith(b,
[l,1,0]),n.resolveWith(b,[l]),!1)
},l=n.promise({
elem:b,props:m.extend({

},c),opts:m.extend(!0,{
specialEasing:{

},easing:m.easing._default
},d),originalProperties:c,originalOptions:d,startTime:Da||U(),duration:d.duration,tweens:[],createTween:function(c,d){
var e=m.Tween(b,l.opts,c,d,l.opts.specialEasing[c]||l.opts.easing);
return l.tweens.push(e),e
},stop:function(c){
var d=0,e=c?l.tweens.length:0;
if(f)return this;
for(f=!0;
d<e;
d++)l.tweens[d].run(1);
return c?(n.notifyWith(b,[l,1,0]),n.resolveWith(b,[l,c])):
n.rejectWith(b,[l,c]),this
}
});
c=l.props;
d=l.opts.specialEasing;
var r,p,s,u;
for(e in c)if(r=m.camelCase(e),p=d[r],s=c[e],Array.isArray(s)&&(p=s[1],s=c[e]=s[0]),e!==r&&(c[r]=s,delete c[e]),u=m.cssHooks[r],u&&"expand"in u)for(e in s=u.expand(s),delete c[r],s)e in c||(c[e]=s[e],d[e]=p);
else d[r]=p;
for(;
j<g;
j++)if(e=fa.prefilters[j].call(l,b,c,l.opts))return m.isFunction(e.stop)&&(m._queueHooks(l.elem,l.opts.queue).stop=m.proxy(e.stop,e)),e;
return m.map(c,Pb,l),m.isFunction(l.opts.start)&&l.opts.start.call(b,
l),l.progress(l.opts.progress).done(l.opts.done,l.opts.complete).fail(l.opts.fail).always(l.opts.always),m.fx.timer(m.extend(q,{
elem:b,anim:l,queue:l.opts.queue
})),l
}function va(b){
return(b.match(ba)||[]).join(" ")
}function wa(b){
return b.getAttribute&&b.getAttribute("class")||""
}function nb(b,c,d,e){
var f;
if(Array.isArray(c))m.each(c,function(c,f){
d||Kc.test(b)?e(b,f):nb(b+"["+("object"==typeof f&&null!=f?c:"")+"]",f,d,e)
});
else if(d||"object"!==m.type(c))e(b,c);
else for(f in c)nb(b+"["+f+"]",c[f],
d,e)
}function Qb(b){
return function(c,d){
"string"!=typeof c&&(d=c,c="*");
var e,f=0,j=c.toLowerCase().match(ba)||[];
if(m.isFunction(d))for(;
e=j[f++];
)"+"===e[0]?(e=e.slice(1)||"*",(b[e]=b[e]||[]).unshift(d)):(b[e]=b[e]||[]).push(d)
}
}function Rb(b,c,d,e){
function f(n){
var q;
return j[n]=!0,m.each(b[n]||[],function(b,A){
var n=A(c,d,e);
return"string"!=typeof n||g||j[n]?g?!(q=n):void 0:(c.dataTypes.unshift(n),f(n),!1)
}),q
}var j={

},g=b===ob;
return f(c.dataTypes[0])||!j["*"]&&f("*")
}function pb(b,c){
var d,
e,f=m.ajaxSettings.flatOptions||{

};
for(d in c)void 0!==c[d]&&((f[d]?b:e||(e={

}))[d]=c[d]);
return e&&m.extend(!0,b,e),b
}var xa=[],E=b.document,Lc=Object.getPrototypeOf,ya=xa.slice,Jb=xa.concat,qb=xa.push,Ia=xa.indexOf,Wa={

},Sb=Wa.toString,Xa=Wa.hasOwnProperty,Tb=Xa.toString,Mc=Tb.call(Object),L={

},m=function(b,c){
return new m.fn.init(b,c)
},Nc=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Oc=/^-ms-/,Pc=/-([a-z])/g,Qc=function(b,c){
return c.toUpperCase()
};
m.fn=m.prototype={
jquery:"3.2.1",constructor:m,length:0,
toArray:function(){
return ya.call(this)
},get:function(b){
return null==b?ya.call(this):0>b?this[b+this.length]:this[b]
},pushStack:function(b){
b=m.merge(this.constructor(),b);
return b.prevObject=this,b
},each:function(b){
return m.each(this,b)
},map:function(b){
return this.pushStack(m.map(this,function(c,d){
return b.call(c,d,c)
}))
},slice:function(){
return this.pushStack(ya.apply(this,arguments))
},first:function(){
return this.eq(0)
},last:function(){
return this.eq(-1)
},eq:function(b){
var c=this.length;
b=
+b+(0>b?c:0);
return this.pushStack(0<=b&&b<c?[this[b]]:[])
},end:function(){
return this.prevObject||this.constructor()
},push:qb,sort:xa.sort,splice:xa.splice
};
m.extend=m.fn.extend=function(){
var b,c,d,e,f,j,g=arguments[0]||{

},n=1,q=arguments.length,l=!1;
"boolean"==typeof g&&(l=g,g=arguments[n]||{

},n++);
"object"==typeof g||m.isFunction(g)||(g={

});
for(n===q&&(g=this,n--);
n<q;
n++)if(null!=(b=arguments[n]))for(c in b)d=g[c],e=b[c],g!==e&&(l&&e&&(m.isPlainObject(e)||(f=Array.isArray(e)))?(f?(f=!1,j=d&&
Array.isArray(d)?d:[]):j=d&&m.isPlainObject(d)?d:{

},g[c]=m.extend(l,j,e)):void 0!==e&&(g[c]=e));
return g
};
m.extend({
expando:"jQuery"+("3.2.1"+Math.random()).replace(/\D/g,""),isReady:!0,error:function(b){
throw Error(b);

},noop:function(){

},isFunction:function(b){
return"function"===m.type(b)
},isWindow:function(b){
return null!=b&&b===b.window
},isNumeric:function(b){
var c=m.type(b);
return("number"===c||"string"===c)&&!isNaN(b-parseFloat(b))
},isPlainObject:function(b){
var c,d;
return!(!b||"[object Object]"!==
Sb.call(b))&&(!(c=Lc(b))||(d=Xa.call(c,"constructor")&&c.constructor,"function"==typeof d&&Tb.call(d)===Mc))
},isEmptyObject:function(b){
for(var c in b)return!1;
return!0
},type:function(b){
return null==b?b+"":"object"==typeof b||"function"==typeof b?Wa[Sb.call(b)]||"object":typeof b
},globalEval:function(b){
d(b)
},camelCase:function(b){
return b.replace(Oc,"ms-").replace(Pc,Qc)
},each:function(b,c){
var d,f=0;
if(e(b))for(d=b.length;
f<d&&!1!==c.call(b[f],f,b[f]);
f++);
else for(f in b)if(!1===c.call(b[f],f,
b[f]))break;
return b
},trim:function(b){
return null==b?"":(b+"").replace(Nc,"")
},makeArray:function(b,c){
var d=c||[];
return null!=b&&(e(Object(b))?m.merge(d,"string"==typeof b?[b]:b):qb.call(d,b)),d
},inArray:function(b,c,d){
return null==c?-1:Ia.call(c,b,d)
},merge:function(b,c){
for(var d=+c.length,e=0,f=b.length;
e<d;
e++)b[f++]=c[e];
return b.length=f,b
},grep:function(b,c,d){
for(var e=[],f=0,j=b.length,g=!d;
f<j;
f++)d=!c(b[f],f),d!==g&&e.push(b[f]);
return e
},map:function(b,c,d){
var f,j,g=0,n=[];
if(e(b))for(f=
b.length;
g<f;
g++)j=c(b[g],g,d),null!=j&&n.push(j);
else for(g in b)j=c(b[g],g,d),null!=j&&n.push(j);
return Jb.apply([],n)
},guid:1,proxy:function(b,c){
var d,e,f;
if("string"==typeof c&&(d=b[c],c=b,b=d),m.isFunction(b))return e=ya.call(arguments,2),f=function(){
return b.apply(c||this,e.concat(ya.call(arguments)))
},f.guid=b.guid=b.guid||m.guid++,f
},now:Date.now,support:L
});
"function"==typeof Symbol&&(m.fn[Symbol.iterator]=xa[Symbol.iterator]);
m.each("Boolean Number String Function Array Date RegExp Object Error Symbol".split(" "),
function(b,c){
Wa["[object "+c+"]"]=c.toLowerCase()
});
var pa,rb=b,I=function(b,c,d,e){
var f,j,g,n,m,q=c&&c.ownerDocument,l=c?c.nodeType:9;
if(d=d||[],"string"!=typeof b||!b||1!==l&&9!==l&&11!==l)return d;
if(!e&&((c?c.ownerDocument||c:ca)!==J&&qa(c),c=c||J,da)){
if(11!==l&&(n=Rc.exec(b)))if(f=n[1])if(9===l){
if(!(j=c.getElementById(f)))return d;
if(j.id===f)return d.push(j),d
}else{
if(q&&(j=q.getElementById(f))&&La(c,j)&&j.id===f)return d.push(j),d
}else{
if(n[2])return ra.apply(d,c.getElementsByTagName(b)),
d;
if((f=n[3])&&M.getElementsByClassName&&c.getElementsByClassName)return ra.apply(d,c.getElementsByClassName(f)),d
}if(M.qsa&&!Ya[b+" "]&&(!R||!R.test(b))){
if(1!==l)q=c,m=b;
else if("object"!==c.nodeName.toLowerCase()){
(g=c.getAttribute("id"))?g=g.replace(Ub,Vb):c.setAttribute("id",g=N);
j=Ma(b);
for(f=j.length;
f--;
)j[f]="#"+g+" "+Za(j[f]);
m=j.join(",");
q=sb.test(b)&&tb(c.parentNode)||c
}if(m)try{
return ra.apply(d,q.querySelectorAll(m)),d
}catch(r){

}finally{
g===N&&c.removeAttribute("id")
}
}
}return Wb(b.replace($a,
"$1"),c,d,e)
},ub=function(){
function b(d,e){
return c.push(d+" ")>z.cacheLength&&delete b[c.shift()],b[d+" "]=e
}var c=[];
return b
},ga=function(b){
return b[N]=!0,b
},ia=function(b){
var c=J.createElement("fieldset");
try{
return!!b(c)
}catch(d){
return!1
}finally{
c.parentNode&&c.parentNode.removeChild(c)
}
},vb=function(b,c){
for(var d=b.split("|"),e=d.length;
e--;
)z.attrHandle[d[e]]=c
},Xb=function(b,c){
var d=c&&b,e=d&&1===b.nodeType&&1===c.nodeType&&b.sourceIndex-c.sourceIndex;
if(e)return e;
if(d)for(;
d=d.nextSibling;
)if(d===
c)return-1;
return b?1:-1
},Sc=function(b){
return function(c){
return"input"===c.nodeName.toLowerCase()&&c.type===b
}
},Tc=function(b){
return function(c){
var d=c.nodeName.toLowerCase();
return("input"===d||"button"===d)&&c.type===b
}
},Yb=function(b){
return function(c){
return"form"in c?c.parentNode&&!1===c.disabled?"label"in c?"label"in c.parentNode?c.parentNode.disabled===b:c.disabled===b:c.isDisabled===b||c.isDisabled!==!b&&Uc(c)===b:c.disabled===b:"label"in c&&c.disabled===b
}
},za=function(b){
return ga(function(c){
return c=
+c,ga(function(d,e){
for(var f,j=b([],d.length,c),g=j.length;
g--;
)d[f=j[g]]&&(d[f]=!(e[f]=d[f]))
})
})
},tb=function(b){
return b&&"undefined"!=typeof b.getElementsByTagName&&b
},Zb=function(){

},Za=function(b){
for(var c=0,d=b.length,e="";
c<d;
c++)e+=b[c].value;
return e
},ab=function(b,c,d){
var e=c.dir,f=c.next,j=f||e,g=d&&"parentNode"===j,n=Vc++;
return c.first?function(c,d,f){
for(;
c=c[e];
)if(1===c.nodeType||g)return b(c,d,f);
return!1
}:function(c,d,O){
var K,m,q,l=[ja,n];
if(O)for(;
c=c[e];
){
if((1===c.nodeType||
g)&&b(c,d,O))return!0
}else for(;
c=c[e];
)if(1===c.nodeType||g)if(q=c[N]||(c[N]={

}),m=q[c.uniqueID]||(q[c.uniqueID]={

}),f&&f===c.nodeName.toLowerCase())c=c[e]||c;
else{
if((K=m[j])&&K[0]===ja&&K[1]===n)return l[2]=K[2];
if(m[j]=l,l[2]=b(c,d,O))return!0
}return!1
}
},wb=function(b){
return 1<b.length?function(c,d,e){
for(var f=b.length;
f--;
)if(!b[f](c,d,e))return!1;
return!0
}:b[0]
},bb=function(b,c,d,e,f){
for(var j,g=[],n=0,m=b.length,q=null!=c;
n<m;
n++)(j=b[n])&&(d&&!d(j,e,f)||(g.push(j),q&&c.push(n)));
return g
},
xb=function(b,c,d,e,f,j){
return e&&!e[N]&&(e=xb(e)),f&&!f[N]&&(f=xb(f,j)),ga(function(j,g,n,m){
var q,l,r=[],p=[],s=g.length,S;
if(!(S=j)){
S=c||"*";
for(var u=n.nodeType?[n]:n,t=[],y=0,x=u.length;
y<x;
y++)I(S,u[y],t);
S=t
}S=!b||!j&&c?S:bb(S,r,b,n,m);
u=d?f||(j?b:s||e)?[]:g:S;
if(d&&d(S,u,n,m),e){
q=bb(u,p);
e(q,[],n,m);
for(n=q.length;
n--;
)(l=q[n])&&(u[p[n]]=!(S[p[n]]=l))
}if(j){
if(f||b){
if(f){
q=[];
for(n=u.length;
n--;
)(l=u[n])&&q.push(S[n]=l);
f(null,u=[],q,m)
}for(n=u.length;
n--;
)(l=u[n])&&-1<(q=f?Aa(j,l):r[n])&&
(j[q]=!(g[q]=l))
}
}else u=bb(u===g?u.splice(s,u.length):u),f?f(null,g,u,m):ra.apply(g,u)
})
},yb=function(b){
var c,d,e,f=b.length,j=z.relative[b[0].type];
d=j||z.relative[" "];
for(var g=j?1:0,n=ab(function(b){
return b===c
},d,!0),m=ab(function(b){
return-1<Aa(c,b)
},d,!0),q=[function(b,d,e){
b=!j&&(e||d!==cb)||((c=d).nodeType?n(b,d,e):m(b,d,e));
return c=null,b
}];
g<f;
g++)if(d=z.relative[b[g].type])q=[ab(wb(q),d)];
else{
if(d=z.filter[b[g].type].apply(null,b[g].matches),d[N]){
for(e=++g;
e<f&&!z.relative[b[e].type];
e++);

return xb(1<g&&wb(q),1<g&&Za(b.slice(0,g-1).concat({
value:" "===b[g-2].type?"*":""
})).replace($a,"$1"),d,g<e&&yb(b.slice(g,e)),e<f&&yb(b=b.slice(e)),e<f&&Za(b))
}q.push(d)
}return wb(q)
},Ea,M,z,db,$b,Ma,zb,Wb,cb,sa,Fa,qa,J,ea,da,R,Ba,eb,La,N="sizzle"+1*new Date,ca=rb.document,ja=0,Vc=0,ac=ub(),bc=ub(),Ya=ub(),Ab=function(b,c){
return b===c&&(Fa=!0),0
},Wc={

}.hasOwnProperty,Ca=[],Xc=Ca.pop,Yc=Ca.push,ra=Ca.push,cc=Ca.slice,Aa=function(b,c){
for(var d=0,e=b.length;
d<e;
d++)if(b[d]===c)return d;
return-1
},
Zc=/[\x20\t\r\n\f]+/g,$a=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,$c=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,ad=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,bd=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,cd=RegExp(":((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:\\((('((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\")|((?:\\\\.|[^\\\\()[\\]]|\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:[\\x20\\t\\r\\n\\f]*([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|((?:\\\\.|[\\w-]|[^\x00-\\xa0])+))|)[\\x20\\t\\r\\n\\f]*\\])*)|.*)\\)|)"),
dd=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,fb={
ID:/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,TAG:/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,ATTR:RegExp("^\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:[\\x20\\t\\r\\n\\f]*([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|((?:\\\\.|[\\w-]|[^\x00-\\xa0])+))|)[\\x20\\t\\r\\n\\f]*\\]"),PSEUDO:RegExp("^:((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:\\((('((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\")|((?:\\\\.|[^\\\\()[\\]]|\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:[\\x20\\t\\r\\n\\f]*([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|((?:\\\\.|[\\w-]|[^\x00-\\xa0])+))|)[\\x20\\t\\r\\n\\f]*\\])*)|.*)\\)|)"),
CHILD:RegExp("^:(only|first|last|nth|nth-last)-(child|of-type)(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)","i"),bool:RegExp("^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$","i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)",
"i")
},ed=/^(?:input|select|textarea|button)$/i,fd=/^h\d$/i,Na=/^[^{
]+\{
\s*\[native \w/,Rc=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,sb=/[+~]/,ka=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,la=function(b,c,d){
b="0x"+c-65536;
return b!==b||d?c:0>b?String.fromCharCode(b+65536):String.fromCharCode(b>>10|55296,1023&b|56320)
},Ub=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,Vb=function(b,c){
return c?"\x00"===b?"\ufffd":b.slice(0,-1)+"\\"+b.charCodeAt(b.length-1).toString(16)+" ":"\\"+b
},dc=function(){
qa()
},
Uc=ab(function(b){
return!0===b.disabled&&("form"in b||"label"in b)
},{
dir:"parentNode",next:"legend"
});
try{
ra.apply(Ca=cc.call(ca.childNodes),ca.childNodes),Ca[ca.childNodes.length].nodeType
}catch(Id){
ra={
apply:Ca.length?function(b,c){
Yc.apply(b,cc.call(c))
}:function(b,c){
for(var d=b.length,e=0;
b[d++]=c[e++];
);
b.length=d-1
}
}
}M=I.support={

};
$b=I.isXML=function(b){
b=b&&(b.ownerDocument||b).documentElement;
return!!b&&"HTML"!==b.nodeName
};
qa=I.setDocument=function(b){
var c,d;
b=b?b.ownerDocument||b:ca;

return b!==J&&9===b.nodeType&&b.documentElement?(J=b,ea=J.documentElement,da=!$b(J),ca!==J&&(d=J.defaultView)&&d.top!==d&&(d.addEventListener?d.addEventListener("unload",dc,!1):d.attachEvent&&d.attachEvent("onunload",dc)),M.attributes=ia(function(b){
return b.className="i",!b.getAttribute("className")
}),M.getElementsByTagName=ia(function(b){
return b.appendChild(J.createComment("")),!b.getElementsByTagName("*").length
}),M.getElementsByClassName=Na.test(J.getElementsByClassName),M.getById=ia(function(b){
return ea.appendChild(b).id=
N,!J.getElementsByName||!J.getElementsByName(N).length
}),M.getById?(z.filter.ID=function(b){
var c=b.replace(ka,la);
return function(b){
return b.getAttribute("id")===c
}
},z.find.ID=function(b,c){
if("undefined"!=typeof c.getElementById&&da){
var d=c.getElementById(b);
return d?[d]:[]
}
}):(z.filter.ID=function(b){
var c=b.replace(ka,la);
return function(b){
return(b="undefined"!=typeof b.getAttributeNode&&b.getAttributeNode("id"))&&b.value===c
}
},z.find.ID=function(b,c){
if("undefined"!=typeof c.getElementById&&
da){
var d,e,f,A=c.getElementById(b);
if(A){
if(d=A.getAttributeNode("id"),d&&d.value===b)return[A];
f=c.getElementsByName(b);
for(e=0;
A=f[e++];
)if(d=A.getAttributeNode("id"),d&&d.value===b)return[A]
}return[]
}
}),z.find.TAG=M.getElementsByTagName?function(b,c){
return"undefined"!=typeof c.getElementsByTagName?c.getElementsByTagName(b):M.qsa?c.querySelectorAll(b):void 0
}:function(b,c){
var d,e=[],A=0,f=c.getElementsByTagName(b);
if("*"===b){
for(;
d=f[A++];
)1===d.nodeType&&e.push(d);
return e
}return f
},z.find.CLASS=
M.getElementsByClassName&&function(b,c){
if("undefined"!=typeof c.getElementsByClassName&&da)return c.getElementsByClassName(b)
},Ba=[],R=[],(M.qsa=Na.test(J.querySelectorAll))&&(ia(function(b){
ea.appendChild(b).innerHTML="<a id='"+N+"'></a><select id='"+N+"-\r\\' msallowcapture=''><option selected=''></option></select>";
b.querySelectorAll("[msallowcapture^='']").length&&R.push("[*^$]=[\\x20\\t\\r\\n\\f]*(?:''|\"\")");
b.querySelectorAll("[selected]").length||R.push("\\[[\\x20\\t\\r\\n\\f]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)");

b.querySelectorAll("[id~="+N+"-]").length||R.push("~=");
b.querySelectorAll(":checked").length||R.push(":checked");
b.querySelectorAll("a#"+N+"+*").length||R.push(".#.+[+~]")
}),ia(function(b){
b.innerHTML="<a href='' disabled='disabled'></a><select disabled='disabled'><option/></select>";
var c=J.createElement("input");
c.setAttribute("type","hidden");
b.appendChild(c).setAttribute("name","D");
b.querySelectorAll("[name=d]").length&&R.push("name[\\x20\\t\\r\\n\\f]*[*^$|!~]?=");
2!==b.querySelectorAll(":enabled").length&&
R.push(":enabled",":disabled");
ea.appendChild(b).disabled=!0;
2!==b.querySelectorAll(":disabled").length&&R.push(":enabled",":disabled");
b.querySelectorAll("*,:x");
R.push(",.*:")
})),(M.matchesSelector=Na.test(eb=ea.matches||ea.webkitMatchesSelector||ea.mozMatchesSelector||ea.oMatchesSelector||ea.msMatchesSelector))&&ia(function(b){
M.disconnectedMatch=eb.call(b,"*");
eb.call(b,"[s!='']:x");
Ba.push("!=",":((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:\\((('((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\")|((?:\\\\.|[^\\\\()[\\]]|\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:[\\x20\\t\\r\\n\\f]*([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|((?:\\\\.|[\\w-]|[^\x00-\\xa0])+))|)[\\x20\\t\\r\\n\\f]*\\])*)|.*)\\)|)")
}),
R=R.length&&RegExp(R.join("|")),Ba=Ba.length&&RegExp(Ba.join("|")),c=Na.test(ea.compareDocumentPosition),La=c||Na.test(ea.contains)?function(b,c){
var d=9===b.nodeType?b.documentElement:b,e=c&&c.parentNode;
return b===e||!(!e||1!==e.nodeType||!(d.contains?d.contains(e):b.compareDocumentPosition&&16&b.compareDocumentPosition(e)))
}:function(b,c){
if(c)for(;
c=c.parentNode;
)if(c===b)return!0;
return!1
},Ab=c?function(b,c){
if(b===c)return Fa=!0,0;
var d=!b.compareDocumentPosition-!c.compareDocumentPosition;

return d?d:(d=(b.ownerDocument||b)===(c.ownerDocument||c)?b.compareDocumentPosition(c):1,1&d||!M.sortDetached&&c.compareDocumentPosition(b)===d?b===J||b.ownerDocument===ca&&La(ca,b)?-1:c===J||c.ownerDocument===ca&&La(ca,c)?1:sa?Aa(sa,b)-Aa(sa,c):0:4&d?-1:1)
}:function(b,c){
if(b===c)return Fa=!0,0;
var d,e=0;
d=b.parentNode;
var A=c.parentNode,f=[b],j=[c];
if(!d||!A)return b===J?-1:c===J?1:d?-1:A?1:sa?Aa(sa,b)-Aa(sa,c):0;
if(d===A)return Xb(b,c);
for(d=b;
d=d.parentNode;
)f.unshift(d);
for(d=c;
d=d.parentNode;
)j.unshift(d);

for(;
f[e]===j[e];
)e++;
return e?Xb(f[e],j[e]):f[e]===ca?-1:j[e]===ca?1:0
},J):J
};
I.matches=function(b,c){
return I(b,null,null,c)
};
I.matchesSelector=function(b,c){
if((b.ownerDocument||b)!==J&&qa(b),c=c.replace(bd,"='$1']"),M.matchesSelector&&da&&!Ya[c+" "]&&(!Ba||!Ba.test(c))&&(!R||!R.test(c)))try{
var d=eb.call(b,c);
if(d||M.disconnectedMatch||b.document&&11!==b.document.nodeType)return d
}catch(e){

}return 0<I(c,J,null,[b]).length
};
I.contains=function(b,c){
return(b.ownerDocument||b)!==J&&qa(b),La(b,c)
};

I.attr=function(b,c){
(b.ownerDocument||b)!==J&&qa(b);
var d=z.attrHandle[c.toLowerCase()],d=d&&Wc.call(z.attrHandle,c.toLowerCase())?d(b,c,!da):void 0;
return void 0!==d?d:M.attributes||!da?b.getAttribute(c):(d=b.getAttributeNode(c))&&d.specified?d.value:null
};
I.escape=function(b){
return(b+"").replace(Ub,Vb)
};
I.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
I.uniqueSort=function(b){
var c,d=[],e=0,f=0;
if(Fa=!M.detectDuplicates,sa=!M.sortStable&&b.slice(0),b.sort(Ab),Fa){
for(;
c=
b[f++];
)c===b[f]&&(e=d.push(f));
for(;
e--;
)b.splice(d[e],1)
}return sa=null,b
};
db=I.getText=function(b){
var c,d="",e=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=b.nextSibling)d+=db(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[e++];
)d+=db(c);
return d
};
z=I.selectors={
cacheLength:50,createPseudo:ga,match:fb,attrHandle:{

},find:{

},relative:{
">":{
dir:"parentNode",first:!0
}," ":{
dir:"parentNode"
},"+":{
dir:"previousSibling",
first:!0
},"~":{
dir:"previousSibling"
}
},preFilter:{
ATTR:function(b){
return b[1]=b[1].replace(ka,la),b[3]=(b[3]||b[4]||b[5]||"").replace(ka,la),"~="===b[2]&&(b[3]=" "+b[3]+" "),b.slice(0,4)
},CHILD:function(b){
return b[1]=b[1].toLowerCase(),"nth"===b[1].slice(0,3)?(b[3]||I.error(b[0]),b[4]=+(b[4]?b[5]+(b[6]||1):2*("even"===b[3]||"odd"===b[3])),b[5]=+(b[7]+b[8]||"odd"===b[3])):b[3]&&I.error(b[0]),b
},PSEUDO:function(b){
var c,d=!b[6]&&b[2];
return fb.CHILD.test(b[0])?null:(b[3]?b[2]=b[4]||b[5]||"":d&&cd.test(d)&&
(c=Ma(d,!0))&&(c=d.indexOf(")",d.length-c)-d.length)&&(b[0]=b[0].slice(0,c),b[2]=d.slice(0,c)),b.slice(0,3))
}
},filter:{
TAG:function(b){
var c=b.replace(ka,la).toLowerCase();
return"*"===b?function(){
return!0
}:function(b){
return b.nodeName&&b.nodeName.toLowerCase()===c
}
},CLASS:function(b){
var c=ac[b+" "];
return c||(c=RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))&&ac(b,function(b){
return c.test("string"==typeof b.className&&b.className||"undefined"!=typeof b.getAttribute&&b.getAttribute("class")||
"")
})
},ATTR:function(b,c,d){
return function(e){
e=I.attr(e,b);
return null==e?"!="===c:!c||(e+="","="===c?e===d:"!="===c?e!==d:"^="===c?d&&0===e.indexOf(d):"*="===c?d&&-1<e.indexOf(d):"$="===c?d&&e.slice(-d.length)===d:"~="===c?-1<(" "+e.replace(Zc," ")+" ").indexOf(d):"|="===c&&(e===d||e.slice(0,d.length+1)===d+"-"))
}
},CHILD:function(b,c,d,e,f){
var j="nth"!==b.slice(0,3),g="last"!==b.slice(-4),n="of-type"===c;
return 1===e&&0===f?function(b){
return!!b.parentNode
}:function(c,d,O){
var q,m,K,l,r,p;
d=j!==
g?"nextSibling":"previousSibling";
var s=c.parentNode,u=n&&c.nodeName.toLowerCase();
O=!O&&!n;
var t=!1;
if(s){
if(j){
for(;
d;
){
for(l=c;
l=l[d];
)if(n?l.nodeName.toLowerCase()===u:1===l.nodeType)return!1;
p=d="only"===b&&!p&&"nextSibling"
}return!0
}if(p=[g?s.firstChild:s.lastChild],g&&O){
l=s;
K=l[N]||(l[N]={

});
m=K[l.uniqueID]||(K[l.uniqueID]={

});
q=m[b]||[];
t=(r=q[0]===ja&&q[1])&&q[2];
for(l=r&&s.childNodes[r];
l=++r&&l&&l[d]||(t=r=0)||p.pop();
)if(1===l.nodeType&&++t&&l===c){
m[b]=[ja,r,t];
break
}
}else if(O&&(l=
c,K=l[N]||(l[N]={

}),m=K[l.uniqueID]||(K[l.uniqueID]={

}),q=m[b]||[],r=q[0]===ja&&q[1],t=r),!1===t)for(;
(l=++r&&l&&l[d]||(t=r=0)||p.pop())&&(!(n?l.nodeName.toLowerCase()===u:1===l.nodeType)||!++t||!(O&&(K=l[N]||(l[N]={

}),m=K[l.uniqueID]||(K[l.uniqueID]={

}),m[b]=[ja,t]),l===c));
);
return t-=f,t===e||0===t%e&&0<=t/e
}
}
},PSEUDO:function(b,c){
var d,e=z.pseudos[b]||z.setFilters[b.toLowerCase()]||I.error("unsupported pseudo: "+b);
return e[N]?e(c):1<e.length?(d=[b,b,"",c],z.setFilters.hasOwnProperty(b.toLowerCase())?
ga(function(b,d){
for(var f,j=e(b,c),A=j.length;
A--;
)f=Aa(b,j[A]),b[f]=!(d[f]=j[A])
}):function(b){
return e(b,0,d)
}):e
}
},pseudos:{
not:ga(function(b){
var c=[],d=[],e=zb(b.replace($a,"$1"));
return e[N]?ga(function(b,c,d,f){
var j;
d=e(b,null,f,[]);
for(f=b.length;
f--;
)(j=d[f])&&(b[f]=!(c[f]=j))
}):function(b,f,j){
return c[0]=b,e(c,null,j,d),c[0]=null,!d.pop()
}
}),has:ga(function(b){
return function(c){
return 0<I(b,c).length
}
}),contains:ga(function(b){
return b=b.replace(ka,la),function(c){
return-1<(c.textContent||
c.innerText||db(c)).indexOf(b)
}
}),lang:ga(function(b){
return dd.test(b||"")||I.error("unsupported lang: "+b),b=b.replace(ka,la).toLowerCase(),function(c){
var d;
do if(d=da?c.lang:c.getAttribute("xml:lang")||c.getAttribute("lang"))return d=d.toLowerCase(),d===b||0===d.indexOf(b+"-");
while((c=c.parentNode)&&1===c.nodeType);
return!1
}
}),target:function(b){
var c=rb.location&&rb.location.hash;
return c&&c.slice(1)===b.id
},root:function(b){
return b===ea
},focus:function(b){
return b===J.activeElement&&(!J.hasFocus||
J.hasFocus())&&!(!b.type&&!b.href&&!~b.tabIndex)
},enabled:Yb(!1),disabled:Yb(!0),checked:function(b){
var c=b.nodeName.toLowerCase();
return"input"===c&&!!b.checked||"option"===c&&!!b.selected
},selected:function(b){
return b.parentNode&&b.parentNode.selectedIndex,!0===b.selected
},empty:function(b){
for(b=b.firstChild;
b;
b=b.nextSibling)if(6>b.nodeType)return!1;
return!0
},parent:function(b){
return!z.pseudos.empty(b)
},header:function(b){
return fd.test(b.nodeName)
},input:function(b){
return ed.test(b.nodeName)
},
button:function(b){
var c=b.nodeName.toLowerCase();
return"input"===c&&"button"===b.type||"button"===c
},text:function(b){
var c;
return"input"===b.nodeName.toLowerCase()&&"text"===b.type&&(null==(c=b.getAttribute("type"))||"text"===c.toLowerCase())
},first:za(function(){
return[0]
}),last:za(function(b,c){
return[c-1]
}),eq:za(function(b,c,d){
return[0>d?d+c:d]
}),even:za(function(b,c){
for(var d=0;
d<c;
d+=2)b.push(d);
return b
}),odd:za(function(b,c){
for(var d=1;
d<c;
d+=2)b.push(d);
return b
}),lt:za(function(b,c,
d){
for(c=0>d?d+c:d;
0<=--c;
)b.push(c);
return b
}),gt:za(function(b,c,d){
for(d=0>d?d+c:d;
++d<c;
)b.push(d);
return b
})
}
};
z.pseudos.nth=z.pseudos.eq;
for(Ea in{
radio:!0,checkbox:!0,file:!0,password:!0,image:!0
})z.pseudos[Ea]=Sc(Ea);
for(Ea in{
submit:!0,reset:!0
})z.pseudos[Ea]=Tc(Ea);
Zb.prototype=z.filters=z.pseudos;
z.setFilters=new Zb;
Ma=I.tokenize=function(b,c){
var d,e,f,j,g,n,q;
if(g=bc[b+" "])return c?0:g.slice(0);
g=b;
n=[];
for(q=z.preFilter;
g;
){
d&&!(e=$c.exec(g))||(e&&(g=g.slice(e[0].length)||g),n.push(f=
[]));
d=!1;
(e=ad.exec(g))&&(d=e.shift(),f.push({
value:d,type:e[0].replace($a," ")
}),g=g.slice(d.length));
for(j in z.filter)!(e=fb[j].exec(g))||q[j]&&!(e=q[j](e))||(d=e.shift(),f.push({
value:d,type:j,matches:e
}),g=g.slice(d.length));
if(!d)break
}return c?g.length:g?I.error(b):bc(b,n).slice(0)
};
pa=(zb=I.compile=function(b,c){
var d,e=[],f=[],j=Ya[b+" "];
if(!j){
c||(c=Ma(b));
for(d=c.length;
d--;
)j=yb(c[d]),j[N]?e.push(j):f.push(j);
d=Ya;
var g=0<e.length,n=0<f.length,j=function(b,c,d,j,A){
var O,q,m,l=0,K="0",
r=b&&[],p=[],s=cb,S=b||n&&z.find.TAG("*",A),u=ja+=null==s?1:Math.random()||0.1,t=S.length;
for(A&&(cb=c===J||c||A);
K!==t&&null!=(O=S[K]);
K++){
if(n&&O){
q=0;
for(c||O.ownerDocument===J||(qa(O),d=!da);
m=f[q++];
)if(m(O,c||J,d)){
j.push(O);
break
}A&&(ja=u)
}g&&((O=!m&&O)&&l--,b&&r.push(O))
}if(l+=K,g&&K!==l){
for(q=0;
m=e[q++];
)m(r,p,c,d);
if(b){
if(0<l)for(;
K--;
)r[K]||p[K]||(p[K]=Xc.call(j));
p=bb(p)
}ra.apply(j,p);
A&&!b&&0<p.length&&1<l+e.length&&I.uniqueSort(j)
}return A&&(ja=u,cb=s),r
},j=g?ga(j):j,j=d(b,j);
j.selector=
b
}return j
},Wb=I.select=function(b,c,d,e){
var f,j,g,n,q,m="function"==typeof b&&b,l=!e&&Ma(b=m.selector||b);
if(d=d||[],1===l.length){
if(j=l[0]=l[0].slice(0),2<j.length&&"ID"===(g=j[0]).type&&9===c.nodeType&&da&&z.relative[j[1].type]){
if(c=(z.find.ID(g.matches[0].replace(ka,la),c)||[])[0],!c)return d;
m&&(c=c.parentNode);
b=b.slice(j.shift().value.length)
}for(f=fb.needsContext.test(b)?0:j.length;
f--&&!(g=j[f],z.relative[n=g.type]);
)if((q=z.find[n])&&(e=q(g.matches[0].replace(ka,la),sb.test(j[0].type)&&
tb(c.parentNode)||c))){
if(j.splice(f,1),b=e.length&&Za(j),!b)return ra.apply(d,e),d;
break
}
}return(m||zb(b,l))(e,c,!da,d,!c||sb.test(b)&&tb(c.parentNode)||c),d
},M.sortStable=N.split("").sort(Ab).join("")===N,M.detectDuplicates=!!Fa,qa(),M.sortDetached=ia(function(b){
return 1&b.compareDocumentPosition(J.createElement("fieldset"))
}),ia(function(b){
return b.innerHTML="<a href='#'></a>","#"===b.firstChild.getAttribute("href")
})||vb("type|href|height|width",function(b,c,d){
if(!d)return b.getAttribute(c,
"type"===c.toLowerCase()?1:2)
}),M.attributes&&ia(function(b){
return b.innerHTML="<input/>",b.firstChild.setAttribute("value",""),""===b.firstChild.getAttribute("value")
})||vb("value",function(b,c,d){
if(!d&&"input"===b.nodeName.toLowerCase())return b.defaultValue
}),ia(function(b){
return null==b.getAttribute("disabled")
})||vb("checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped",function(b,c,d){
var e;
if(!d)return!0===b[c]?c.toLowerCase():
(e=b.getAttributeNode(c))&&e.specified?e.value:null
}),I);
m.find=pa;
m.expr=pa.selectors;
m.expr[":"]=m.expr.pseudos;
m.uniqueSort=m.unique=pa.uniqueSort;
m.text=pa.getText;
m.isXMLDoc=pa.isXML;
m.contains=pa.contains;
m.escapeSelector=pa.escape;
var Ga=function(b,c,d){
for(var e=[],f=void 0!==d;
(b=b[c])&&9!==b.nodeType;
)if(1===b.nodeType){
if(f&&m(b).is(d))break;
e.push(b)
}return e
},ec=function(b,c){
for(var d=[];
b;
b=b.nextSibling)1===b.nodeType&&b!==c&&d.push(b);
return d
},fc=m.expr.match.needsContext,gc=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,
Bc=/^.[^:#\[\.,]*$/;
m.filter=function(b,c,d){
var e=c[0];
return d&&(b=":not("+b+")"),1===c.length&&1===e.nodeType?m.find.matchesSelector(e,b)?[e]:[]:m.find.matches(b,m.grep(c,function(b){
return 1===b.nodeType
}))
};
m.fn.extend({
find:function(b){
var c,d,e=this.length,f=this;
if("string"!=typeof b)return this.pushStack(m(b).filter(function(){
for(c=0;
c<e;
c++)if(m.contains(f[c],this))return!0
}));
d=this.pushStack([]);
for(c=0;
c<e;
c++)m.find(b,f[c],d);
return 1<e?m.uniqueSort(d):d
},filter:function(b){
return this.pushStack(g(this,
b||[],!1))
},not:function(b){
return this.pushStack(g(this,b||[],!0))
},is:function(b){
return!!g(this,"string"==typeof b&&fc.test(b)?m(b):b||[],!1).length
}
});
var hc,gd=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(m.fn.init=function(b,c,d){
var e,f;
if(!b)return this;
if(d=d||hc,"string"==typeof b){
if(e="<"===b[0]&&">"===b[b.length-1]&&3<=b.length?[null,b,null]:gd.exec(b),!e||!e[1]&&c)return!c||c.jquery?(c||d).find(b):this.constructor(c).find(b);
if(e[1]){
if(c=c instanceof m?c[0]:c,m.merge(this,m.parseHTML(e[1],
c&&c.nodeType?c.ownerDocument||c:E,!0)),gc.test(e[1])&&m.isPlainObject(c))for(e in c)m.isFunction(this[e])?this[e](c[e]):this.attr(e,c[e]);
return this
}return f=E.getElementById(e[2]),f&&(this[0]=f,this.length=1),this
}return b.nodeType?(this[0]=b,this.length=1,this):m.isFunction(b)?void 0!==d.ready?d.ready(b):b(m):m.makeArray(b,this)
}).prototype=m.fn;
hc=m(E);
var hd=/^(?:parents|prev(?:Until|All))/,id={
children:!0,contents:!0,next:!0,prev:!0
};
m.fn.extend({
has:function(b){
var c=m(b,this),d=c.length;

return this.filter(function(){
for(var b=0;
b<d;
b++)if(m.contains(this,c[b]))return!0
})
},closest:function(b,c){
var d,e=0,f=this.length,j=[],g="string"!=typeof b&&m(b);
if(!fc.test(b))for(;
e<f;
e++)for(d=this[e];
d&&d!==c;
d=d.parentNode)if(11>d.nodeType&&(g?-1<g.index(d):1===d.nodeType&&m.find.matchesSelector(d,b))){
j.push(d);
break
}return this.pushStack(1<j.length?m.uniqueSort(j):j)
},index:function(b){
return b?"string"==typeof b?Ia.call(m(b),this[0]):Ia.call(this,b.jquery?b[0]:b):this[0]&&this[0].parentNode?
this.first().prevAll().length:-1
},add:function(b,c){
return this.pushStack(m.uniqueSort(m.merge(this.get(),m(b,c))))
},addBack:function(b){
return this.add(null==b?this.prevObject:this.prevObject.filter(b))
}
});
m.each({
parent:function(b){
return(b=b.parentNode)&&11!==b.nodeType?b:null
},parents:function(b){
return Ga(b,"parentNode")
},parentsUntil:function(b,c,d){
return Ga(b,"parentNode",d)
},next:function(b){
return l(b,"nextSibling")
},prev:function(b){
return l(b,"previousSibling")
},nextAll:function(b){
return Ga(b,
"nextSibling")
},prevAll:function(b){
return Ga(b,"previousSibling")
},nextUntil:function(b,c,d){
return Ga(b,"nextSibling",d)
},prevUntil:function(b,c,d){
return Ga(b,"previousSibling",d)
},siblings:function(b){
return ec((b.parentNode||{

}).firstChild,b)
},children:function(b){
return ec(b.firstChild)
},contents:function(b){
return f(b,"iframe")?b.contentDocument:(f(b,"template")&&(b=b.content||b),m.merge([],b.childNodes))
}
},function(b,c){
m.fn[b]=function(d,e){
var f=m.map(this,c,d);
return"Until"!==b.slice(-5)&&
(e=d),e&&"string"==typeof e&&(f=m.filter(e,f)),1<this.length&&(id[b]||m.uniqueSort(f),hd.test(b)&&f.reverse()),this.pushStack(f)
}
});
var ba=/[^\x20\t\r\n\f]+/g;
m.Callbacks=function(b){
var c;
if("string"==typeof b){
var d={

};
c=(m.each(b.match(ba)||[],function(b,c){
d[c]=!0
}),d)
}else c=m.extend({

},b);
b=c;
var e,f,j,g,n=[],q=[],l=-1,r=function(){
g=g||b.once;
for(j=e=!0;
q.length;
l=-1)for(f=q.shift();
++l<n.length;
)!1===n[l].apply(f[0],f[1])&&b.stopOnFalse&&(l=n.length,f=!1);
b.memory||(f=!1);
e=!1;
g&&(n=f?[]:
"")
},p={
add:function(){
return n&&(f&&!e&&(l=n.length-1,q.push(f)),function Ic(c){
m.each(c,function(c,d){
m.isFunction(d)?b.unique&&p.has(d)||n.push(d):d&&d.length&&"string"!==m.type(d)&&Ic(d)
})
}(arguments),f&&!e&&r()),this
},remove:function(){
return m.each(arguments,function(b,c){
for(var d;
-1<(d=m.inArray(c,n,d));
)n.splice(d,1),d<=l&&l--
}),this
},has:function(b){
return b?-1<m.inArray(b,n):0<n.length
},empty:function(){
return n&&(n=[]),this
},disable:function(){
return g=q=[],n=f="",this
},disabled:function(){
return!n
},
lock:function(){
return g=q=[],f||e||(n=f=""),this
},locked:function(){
return!!g
},fireWith:function(b,c){
return g||(c=c||[],c=[b,c.slice?c.slice():c],q.push(c),e||r()),this
},fire:function(){
return p.fireWith(this,arguments),this
},fired:function(){
return!!j
}
};
return p
};
m.extend({
Deferred:function(c){
var d=[["notify","progress",m.Callbacks("memory"),m.Callbacks("memory"),2],["resolve","done",m.Callbacks("once memory"),m.Callbacks("once memory"),0,"resolved"],["reject","fail",m.Callbacks("once memory"),
m.Callbacks("once memory"),1,"rejected"]],e="pending",f={
state:function(){
return e
},always:function(){
return g.done(arguments).fail(arguments),this
},"catch":function(b){
return f.then(null,b)
},pipe:function(){
var b=arguments;
return m.Deferred(function(c){
m.each(d,function(d,e){
var f=m.isFunction(b[e[4]])&&b[e[4]];
g[e[1]](function(){
var b=f&&f.apply(this,arguments);
b&&m.isFunction(b.promise)?b.promise().progress(c.notify).done(c.resolve).fail(c.reject):c[e[0]+"With"](this,f?[b]:arguments)
})
});
b=null
}).promise()
},
then:function(c,e,f){
function A(c,d,e,f){
return function(){
var n=this,q=arguments,l=function(){
var b,l;
if(!(c<g)){
if(b=e.apply(n,q),b===d.promise())throw new TypeError("Thenable self-resolution");
l=b&&("object"==typeof b||"function"==typeof b)&&b.then;
m.isFunction(l)?f?l.call(b,A(g,d,p,f),A(g,d,j,f)):(g++,l.call(b,A(g,d,p,f),A(g,d,j,f),A(g,d,p,d.notifyWith))):(e!==p&&(n=void 0,q=[b]),(f||d.resolveWith)(n,q))
}
},O=f?l:function(){
try{
l()
}catch(b){
m.Deferred.exceptionHook&&m.Deferred.exceptionHook(b,
O.stackTrace),c+1>=g&&(e!==j&&(n=void 0,q=[b]),d.rejectWith(n,q))
}
};
c?O():(m.Deferred.getStackHook&&(O.stackTrace=m.Deferred.getStackHook()),b.setTimeout(O))
}
}var g=0;
return m.Deferred(function(b){
d[0][3].add(A(0,b,m.isFunction(f)?f:p,b.notifyWith));
d[1][3].add(A(0,b,m.isFunction(c)?c:p));
d[2][3].add(A(0,b,m.isFunction(e)?e:j))
}).promise()
},promise:function(b){
return null!=b?m.extend(b,f):f
}
},g={

};
return m.each(d,function(b,c){
var j=c[2],A=c[5];
f[c[1]]=j.add;
A&&j.add(function(){
e=A
},d[3-b][2].disable,
d[0][2].lock);
j.add(c[3].fire);
g[c[0]]=function(){
return g[c[0]+"With"](this===g?void 0:this,arguments),this
};
g[c[0]+"With"]=j.fireWith
}),f.promise(g),c&&c.call(g,g),g
},when:function(b){
var c=arguments.length,d=c,e=Array(d),f=ya.call(arguments),j=m.Deferred(),g=function(b){
return function(d){
e[b]=this;
f[b]=1<arguments.length?ya.call(arguments):d;
--c||j.resolveWith(e,f)
}
};
if(1>=c&&(n(b,j.done(g(d)).resolve,j.reject,!c),"pending"===j.state()||m.isFunction(f[d]&&f[d].then)))return j.then();
for(;
d--;
)n(f[d],
g(d),j.reject);
return j.promise()
}
});
var jd=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
m.Deferred.exceptionHook=function(c,d){
b.console&&b.console.warn&&c&&jd.test(c.name)&&b.console.warn("jQuery.Deferred exception: "+c.message,c.stack,d)
};
m.readyException=function(c){
b.setTimeout(function(){
throw c;

})
};
var Bb=m.Deferred();
m.fn.ready=function(b){
return Bb.then(b)["catch"](function(b){
m.readyException(b)
}),this
};
m.extend({
isReady:!1,readyWait:1,ready:function(b){
(!0===b?--m.readyWait:
m.isReady)||(m.isReady=!0,!0!==b&&0<--m.readyWait||Bb.resolveWith(E,[m]))
}
});
m.ready.then=Bb.then;
"complete"===E.readyState||"loading"!==E.readyState&&!E.documentElement.doScroll?b.setTimeout(m.ready):(E.addEventListener("DOMContentLoaded",q),b.addEventListener("load",q));
var ma=function(b,c,d,e,f,j,g){
var n=0,q=b.length,l=null==d;
if("object"===m.type(d))for(n in f=!0,d)ma(b,c,n,d[n],!0,j,g);
else if(void 0!==e&&(f=!0,m.isFunction(e)||(g=!0),l&&(g?(c.call(b,e),c=null):(l=c,c=function(b,c,d){
return l.call(m(b),
d)
})),c))for(;
n<q;
n++)c(b[n],d,g?e:e.call(b[n],n,c(b[n],d)));
return f?b:l?c.call(b):q?c(b[0],d):j
},gb=function(b){
return 1===b.nodeType||9===b.nodeType||!+b.nodeType
};
r.uid=1;
r.prototype={
cache:function(b){
var c=b[this.expando];
return c||(c={

},gb(b)&&(b.nodeType?b[this.expando]=c:Object.defineProperty(b,this.expando,{
value:c,configurable:!0
}))),c
},set:function(b,c,d){
var e;
b=this.cache(b);
if("string"==typeof c)b[m.camelCase(c)]=d;
else for(e in c)b[m.camelCase(e)]=c[e];
return b
},get:function(b,c){
return void 0===
c?this.cache(b):b[this.expando]&&b[this.expando][m.camelCase(c)]
},access:function(b,c,d){
return void 0===c||c&&"string"==typeof c&&void 0===d?this.get(b,c):(this.set(b,c,d),void 0!==d?d:c)
},remove:function(b,c){
var d,e=b[this.expando];
if(void 0!==e){
if(void 0!==c){
Array.isArray(c)?c=c.map(m.camelCase):(c=m.camelCase(c),c=c in e?[c]:c.match(ba)||[]);
for(d=c.length;
d--;
)delete e[c[d]]
}(void 0===c||m.isEmptyObject(e))&&(b.nodeType?b[this.expando]=void 0:delete b[this.expando])
}
},hasData:function(b){
b=
b[this.expando];
return void 0!==b&&!m.isEmptyObject(b)
}
};
var C=new r,T=new r,Dc=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,Cc=/[A-Z]/g;
m.extend({
hasData:function(b){
return T.hasData(b)||C.hasData(b)
},data:function(b,c,d){
return T.access(b,c,d)
},removeData:function(b,c){
T.remove(b,c)
},_data:function(b,c,d){
return C.access(b,c,d)
},_removeData:function(b,c){
C.remove(b,c)
}
});
m.fn.extend({
data:function(b,c){
var d,e,f,j=this[0],g=j&&j.attributes;
if(void 0===b){
if(this.length&&(f=T.get(j),1===j.nodeType&&!C.get(j,
"hasDataAttrs"))){
for(d=g.length;
d--;
)g[d]&&(e=g[d].name,0===e.indexOf("data-")&&(e=m.camelCase(e.slice(5)),s(j,e,f[e])));
C.set(j,"hasDataAttrs",!0)
}return f
}return"object"==typeof b?this.each(function(){
T.set(this,b)
}):ma(this,function(c){
var d;
if(j&&void 0===c){
if((d=T.get(j,b),void 0!==d)||(d=s(j,b),void 0!==d))return d
}else this.each(function(){
T.set(this,b,c)
})
},null,c,1<arguments.length,null,!0)
},removeData:function(b){
return this.each(function(){
T.remove(this,b)
})
}
});
m.extend({
queue:function(b,
c,d){
var e;
if(b)return c=(c||"fx")+"queue",e=C.get(b,c),d&&(!e||Array.isArray(d)?e=C.access(b,c,m.makeArray(d)):e.push(d)),e||[]
},dequeue:function(b,c){
c=c||"fx";
var d=m.queue(b,c),e=d.length,f=d.shift(),j=m._queueHooks(b,c),g=function(){
m.dequeue(b,c)
};
"inprogress"===f&&(f=d.shift(),e--);
f&&("fx"===c&&d.unshift("inprogress"),delete j.stop,f.call(b,g,j));
!e&&j&&j.empty.fire()
},_queueHooks:function(b,c){
var d=c+"queueHooks";
return C.get(b,d)||C.access(b,d,{
empty:m.Callbacks("once memory").add(function(){
C.remove(b,
[c+"queue",d])
})
})
}
});
m.fn.extend({
queue:function(b,c){
var d=2;
return"string"!=typeof b&&(c=b,b="fx",d--),arguments.length<d?m.queue(this[0],b):void 0===c?this:this.each(function(){
var d=m.queue(this,b,c);
m._queueHooks(this,b);
"fx"===b&&"inprogress"!==d[0]&&m.dequeue(this,b)
})
},dequeue:function(b){
return this.each(function(){
m.dequeue(this,b)
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,c){
var d,e=1,f=m.Deferred(),j=this,g=this.length,n=function(){
--e||f.resolveWith(j,
[j])
};
"string"!=typeof b&&(c=b,b=void 0);
for(b=b||"fx";
g--;
)(d=C.get(j[g],b+"queueHooks"))&&d.empty&&(e++,d.empty.add(n));
return n(),f.promise(c)
}
});
var ic=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/.source,Ja=RegExp("^(?:([+-])=|)("+ic+")([a-z%]*)$","i"),ua=["Top","Right","Bottom","Left"],Ra=function(b,c){
return b=c||b,"none"===b.style.display||""===b.style.display&&m.contains(b.ownerDocument,b)&&"none"===m.css(b,"display")
},jc=function(b,c,d,e){
var f,j={

};
for(f in c)j[f]=b.style[f],b.style[f]=c[f];
d=
d.apply(b,e||[]);
for(f in c)b.style[f]=j[f];
return d
},Fb={

};
m.fn.extend({
show:function(){
return t(this,!0)
},hide:function(){
return t(this)
},toggle:function(b){
return"boolean"==typeof b?b?this.show():this.hide():this.each(function(){
Ra(this)?m(this).show():m(this).hide()
})
}
});
var kc=/^(?:checkbox|radio)$/i,Gb=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,Hb=/^$|\/(?:java|ecma)script/i,X={
option:[1,"<select multiple='multiple'>","</select>"],thead:[1,"<table>","</table>"],col:[2,"<table><colgroup>","</colgroup></table>"],
tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],_default:[0,"",""]
};
X.optgroup=X.option;
X.tbody=X.tfoot=X.colgroup=X.caption=X.thead;
X.th=X.td;
var Fc=/<|&#?\w+;
/,hb=E.createDocumentFragment().appendChild(E.createElement("div")),ib=E.createElement("input");
ib.setAttribute("type","radio");
ib.setAttribute("checked","checked");
ib.setAttribute("name","t");
hb.appendChild(ib);
L.checkClone=hb.cloneNode(!0).cloneNode(!0).lastChild.checked;
hb.innerHTML="<textarea>x</textarea>";

L.noCloneChecked=!!hb.cloneNode(!0).lastChild.defaultValue;
!0;
var jb=E.documentElement,kd=/^key/,ld=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,lc=/^([^.]*)(?:\.(.+)|)/;
m.event={
global:{

},add:function(b,c,d,e,f){
var j,g,n,q,l,r,p,s,u,t;
if(l=C.get(b)){
d.handler&&(j=d,d=j.handler,f=j.selector);
f&&m.find.matchesSelector(jb,f);
d.guid||(d.guid=m.guid++);
(q=l.events)||(q=l.events={

});
(g=l.handle)||(g=l.handle=function(c){
return"undefined"!=typeof m&&m.event.triggered!==c.type?m.event.dispatch.apply(b,
arguments):void 0
});
c=(c||"").match(ba)||[""];
for(l=c.length;
l--;
)n=lc.exec(c[l])||[],u=t=n[1],n=(n[2]||"").split(".").sort(),u&&(p=m.event.special[u]||{

},u=(f?p.delegateType:p.bindType)||u,p=m.event.special[u]||{

},r=m.extend({
type:u,origType:t,data:e,handler:d,guid:d.guid,selector:f,needsContext:f&&m.expr.match.needsContext.test(f),namespace:n.join(".")
},j),(s=q[u])||(s=q[u]=[],s.delegateCount=0,p.setup&&!1!==p.setup.call(b,e,n,g)||b.addEventListener&&b.addEventListener(u,g)),p.add&&(p.add.call(b,
r),r.handler.guid||(r.handler.guid=d.guid)),f?s.splice(s.delegateCount++,0,r):s.push(r),m.event.global[u]=!0)
}
},remove:function(b,c,d,e,f){
var j,g,n,q,l,r,p,s,u,t,y,x=C.hasData(b)&&C.get(b);
if(x&&(q=x.events)){
c=(c||"").match(ba)||[""];
for(l=c.length;
l--;
)if(n=lc.exec(c[l])||[],u=y=n[1],t=(n[2]||"").split(".").sort(),u){
p=m.event.special[u]||{

};
u=(e?p.delegateType:p.bindType)||u;
s=q[u]||[];
n=n[2]&&RegExp("(^|\\.)"+t.join("\\.(?:.*\\.|)")+"(\\.|$)");
for(g=j=s.length;
j--;
)r=s[j],!f&&y!==r.origType||
d&&d.guid!==r.guid||n&&!n.test(r.namespace)||e&&e!==r.selector&&("**"!==e||!r.selector)||(s.splice(j,1),r.selector&&s.delegateCount--,p.remove&&p.remove.call(b,r));
g&&!s.length&&(p.teardown&&!1!==p.teardown.call(b,t,x.handle)||m.removeEvent(b,u,x.handle),delete q[u])
}else for(u in q)m.event.remove(b,u+c[l],d,e,!0);
m.isEmptyObject(q)&&C.remove(b,"handle events")
}
},dispatch:function(b){
var c=m.event.fix(b),d,e,f,j,g,n,q=Array(arguments.length);
e=(C.get(this,"events")||{

})[c.type]||[];
var l=m.event.special[c.type]||
{

};
q[0]=c;
for(d=1;
d<arguments.length;
d++)q[d]=arguments[d];
if(c.delegateTarget=this,!l.preDispatch||!1!==l.preDispatch.call(this,c)){
n=m.event.handlers.call(this,c,e);
for(d=0;
(j=n[d++])&&!c.isPropagationStopped();
){
c.currentTarget=j.elem;
for(e=0;
(g=j.handlers[e++])&&!c.isImmediatePropagationStopped();
)c.rnamespace&&!c.rnamespace.test(g.namespace)||(c.handleObj=g,c.data=g.data,f=((m.event.special[g.origType]||{

}).handle||g.handler).apply(j.elem,q),void 0!==f&&!1===(c.result=f)&&(c.preventDefault(),
c.stopPropagation()))
}return l.postDispatch&&l.postDispatch.call(this,c),c.result
}
},handlers:function(b,c){
var d,e,f,j,g,n=[],q=c.delegateCount,l=b.target;
if(q&&l.nodeType&&!("click"===b.type&&1<=b.button))for(;
l!==this;
l=l.parentNode||this)if(1===l.nodeType&&("click"!==b.type||!0!==l.disabled)){
j=[];
g={

};
for(d=0;
d<q;
d++)e=c[d],f=e.selector+" ",void 0===g[f]&&(g[f]=e.needsContext?-1<m(f,this).index(l):m.find(f,this,null,[l]).length),g[f]&&j.push(e);
j.length&&n.push({
elem:l,handlers:j
})
}return l=this,
q<c.length&&n.push({
elem:l,handlers:c.slice(q)
}),n
},addProp:function(b,c){
Object.defineProperty(m.Event.prototype,b,{
enumerable:!0,configurable:!0,get:m.isFunction(c)?function(){
if(this.originalEvent)return c(this.originalEvent)
}:function(){
if(this.originalEvent)return this.originalEvent[b]
},set:function(c){
Object.defineProperty(this,b,{
enumerable:!0,configurable:!0,writable:!0,value:c
})
}
})
},fix:function(b){
return b[m.expando]?b:new m.Event(b)
},special:{
load:{
noBubble:!0
},focus:{
trigger:function(){
if(this!==
D()&&this.focus)return this.focus(),!1
},delegateType:"focusin"
},blur:{
trigger:function(){
if(this===D()&&this.blur)return this.blur(),!1
},delegateType:"focusout"
},click:{
trigger:function(){
if("checkbox"===this.type&&this.click&&f(this,"input"))return this.click(),!1
},_default:function(b){
return f(b.target,"a")
}
},beforeunload:{
postDispatch:function(b){
void 0!==b.result&&b.originalEvent&&(b.originalEvent.returnValue=b.result)
}
}
}
};
m.removeEvent=function(b,c,d){
b.removeEventListener&&b.removeEventListener(c,
d)
};
m.Event=function(b,c){
return this instanceof m.Event?(b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||void 0===b.defaultPrevented&&!1===b.returnValue?H:x,this.target=b.target&&3===b.target.nodeType?b.target.parentNode:b.target,this.currentTarget=b.currentTarget,this.relatedTarget=b.relatedTarget):this.type=b,c&&m.extend(this,c),this.timeStamp=b&&b.timeStamp||m.now(),void(this[m.expando]=!0)):new m.Event(b,c)
};
m.Event.prototype={
constructor:m.Event,
isDefaultPrevented:x,isPropagationStopped:x,isImmediatePropagationStopped:x,isSimulated:!1,preventDefault:function(){
var b=this.originalEvent;
this.isDefaultPrevented=H;
b&&!this.isSimulated&&b.preventDefault()
},stopPropagation:function(){
var b=this.originalEvent;
this.isPropagationStopped=H;
b&&!this.isSimulated&&b.stopPropagation()
},stopImmediatePropagation:function(){
var b=this.originalEvent;
this.isImmediatePropagationStopped=H;
b&&!this.isSimulated&&b.stopImmediatePropagation();
this.stopPropagation()
}
};

m.each({
altKey:!0,bubbles:!0,cancelable:!0,changedTouches:!0,ctrlKey:!0,detail:!0,eventPhase:!0,metaKey:!0,pageX:!0,pageY:!0,shiftKey:!0,view:!0,"char":!0,charCode:!0,key:!0,keyCode:!0,button:!0,buttons:!0,clientX:!0,clientY:!0,offsetX:!0,offsetY:!0,pointerId:!0,pointerType:!0,screenX:!0,screenY:!0,targetTouches:!0,toElement:!0,touches:!0,which:function(b){
var c=b.button;
return null==b.which&&kd.test(b.type)?null!=b.charCode?b.charCode:b.keyCode:!b.which&&void 0!==c&&ld.test(b.type)?1&c?1:2&c?3:4&
c?2:0:b.which
}
},m.event.addProp);
m.each({
mouseenter:"mouseover",mouseleave:"mouseout",pointerenter:"pointerover",pointerleave:"pointerout"
},function(b,c){
m.event.special[b]={
delegateType:c,bindType:c,handle:function(b){
var d,e=b.relatedTarget,f=b.handleObj;
return e&&(e===this||m.contains(this,e))||(b.type=f.origType,d=f.handler.apply(this,arguments),b.type=c),d
}
}
});
m.fn.extend({
on:function(b,c,d,e){
return ta(this,b,c,d,e)
},one:function(b,c,d,e){
return ta(this,b,c,d,e,1)
},off:function(b,c,d){
var e,
f;
if(b&&b.preventDefault&&b.handleObj)return e=b.handleObj,m(b.delegateTarget).off(e.namespace?e.origType+"."+e.namespace:e.origType,e.selector,e.handler),this;
if("object"==typeof b){
for(f in b)this.off(f,c,b[f]);
return this
}return!1!==c&&"function"!=typeof c||(d=c,c=void 0),!1===d&&(d=x),this.each(function(){
m.event.remove(this,b,d,c)
})
}
});
var md=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,nd=/<script|<style|<link/i,Hc=/checked\s*(?:[^=]|=\s*.checked.)/i,
Gc=/^true\/(.*)/,Jc=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
m.extend({
htmlPrefilter:function(b){
return b.replace(md,"<$1></$2>")
},clone:function(b,c,d){
var e,f,j,g,n=b.cloneNode(!0),q=m.contains(b.ownerDocument,b);
if(!L.noCloneChecked&&!(1!==b.nodeType&&11!==b.nodeType||m.isXMLDoc(b))){
g=y(n);
j=y(b);
e=0;
for(f=j.length;
e<f;
e++){
var l=j[e],r=g[e],p=r.nodeName.toLowerCase();
"input"===p&&kc.test(l.type)?r.checked=l.checked:"input"!==p&&"textarea"!==p||(r.defaultValue=l.defaultValue)
}
}if(c)if(d){
j=
j||y(b);
g=g||y(n);
e=0;
for(f=j.length;
e<f;
e++)Ib(j[e],g[e])
}else Ib(b,n);
return g=y(n,"script"),0<g.length&&B(g,!q&&y(b,"script")),n
},cleanData:function(b){
for(var c,d,e,f=m.event.special,j=0;
void 0!==(d=b[j]);
j++)if(gb(d)){
if(c=d[C.expando]){
if(c.events)for(e in c.events)f[e]?m.event.remove(d,e):m.removeEvent(d,e,c.handle);
d[C.expando]=void 0
}d[T.expando]&&(d[T.expando]=void 0)
}
}
});
m.fn.extend({
detach:function(b){
return Ta(this,b,!0)
},remove:function(b){
return Ta(this,b)
},text:function(b){
return ma(this,
function(b){
return void 0===b?m.text(this):this.empty().each(function(){
1!==this.nodeType&&11!==this.nodeType&&9!==this.nodeType||(this.textContent=b)
})
},null,b,arguments.length)
},append:function(){
return na(this,arguments,function(b){
(1===this.nodeType||11===this.nodeType||9===this.nodeType)&&G(this,b).appendChild(b)
})
},prepend:function(){
return na(this,arguments,function(b){
if(1===this.nodeType||11===this.nodeType||9===this.nodeType){
var c=G(this,b);
c.insertBefore(b,c.firstChild)
}
})
},before:function(){
return na(this,
arguments,function(b){
this.parentNode&&this.parentNode.insertBefore(b,this)
})
},after:function(){
return na(this,arguments,function(b){
this.parentNode&&this.parentNode.insertBefore(b,this.nextSibling)
})
},empty:function(){
for(var b,c=0;
null!=(b=this[c]);
c++)1===b.nodeType&&(m.cleanData(y(b,!1)),b.textContent="");
return this
},clone:function(b,c){
return b=null!=b&&b,c=null==c?b:c,this.map(function(){
return m.clone(this,b,c)
})
},html:function(b){
return ma(this,function(b){
var c=this[0]||{

},d=0,e=this.length;

if(void 0===b&&1===c.nodeType)return c.innerHTML;
if("string"==typeof b&&!nd.test(b)&&!X[(Gb.exec(b)||["",""])[1].toLowerCase()]){
b=m.htmlPrefilter(b);
try{
for(;
d<e;
d++)c=this[d]||{

},1===c.nodeType&&(m.cleanData(y(c,!1)),c.innerHTML=b);
c=0
}catch(f){

}
}c&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(){
var b=[];
return na(this,arguments,function(c){
var d=this.parentNode;
0>m.inArray(this,b)&&(m.cleanData(y(this)),d&&d.replaceChild(c,this))
},b)
}
});
m.each({
appendTo:"append",prependTo:"prepend",
insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
m.fn[b]=function(b){
for(var d=[],e=m(b),f=e.length-1,j=0;
j<=f;
j++)b=j===f?this:this.clone(!0),m(e[j])[c](b),qb.apply(d,b.get());
return this.pushStack(d)
}
});
var Kb=/^margin/,mb=RegExp("^("+ic+")(?!px)[a-z%]+$","i"),Ua=function(c){
var d=c.ownerDocument.defaultView;
return d&&d.opener||(d=b),d.getComputedStyle(c)
},lb=function(){
if(ha){
ha.style.cssText="box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%";

ha.innerHTML="";
jb.appendChild(kb);
var c=b.getComputedStyle(ha);
mc="1%"!==c.top;
nc="2px"===c.marginLeft;
oc="4px"===c.width;
ha.style.marginRight="50%";
pc="4px"===c.marginRight;
jb.removeChild(kb);
ha=null
}
},mc,oc,pc,nc,kb=E.createElement("div"),ha=E.createElement("div");
ha.style&&(ha.style.backgroundClip="content-box",ha.cloneNode(!0).style.backgroundClip="",L.clearCloneStyle="content-box"===ha.style.backgroundClip,kb.style.cssText="border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute",
kb.appendChild(ha),m.extend(L,{
pixelPosition:function(){
return lb(),mc
},boxSizingReliable:function(){
return lb(),oc
},pixelMarginRight:function(){
return lb(),pc
},reliableMarginLeft:function(){
return lb(),nc
}
}));
!0;
var od=/^(none|table(?!-c[ea]).+)/,qc=/^--/,pd={
position:"absolute",visibility:"hidden",display:"block"
},rc={
letterSpacing:"0",fontWeight:"400"
},Nb=["Webkit","Moz","ms"],Mb=E.createElement("div").style;
m.extend({
cssHooks:{
opacity:{
get:function(b,c){
if(c){
var d=Ka(b,"opacity");
return""===
d?"1":d
}
}
}
},cssNumber:{
animationIterationCount:!0,columnCount:!0,fillOpacity:!0,flexGrow:!0,flexShrink:!0,fontWeight:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,widows:!0,zIndex:!0,zoom:!0
},cssProps:{
"float":"cssFloat"
},style:function(b,c,d,e){
if(b&&3!==b.nodeType&&8!==b.nodeType&&b.style){
var f,j,g,n=m.camelCase(c),q=qc.test(c),l=b.style;
return q||(c=Y(n)),g=m.cssHooks[c]||m.cssHooks[n],void 0===d?g&&"get"in g&&void 0!==(f=g.get(b,!1,e))?f:l[c]:(j=typeof d,"string"===j&&(f=Ja.exec(d))&&f[1]&&
(d=u(b,c,f),j="number"),null!=d&&d===d&&("number"===j&&(d+=f&&f[3]||(m.cssNumber[n]?"":"px")),L.clearCloneStyle||""!==d||0!==c.indexOf("background")||(l[c]="inherit"),g&&"set"in g&&void 0===(d=g.set(b,d,e))||(q?l.setProperty(c,d):l[c]=d)),void 0)
}
},css:function(b,c,d,e){
var f,j,g,n=m.camelCase(c);
return qc.test(c)||(c=Y(n)),g=m.cssHooks[c]||m.cssHooks[n],g&&"get"in g&&(f=g.get(b,!0,d)),void 0===f&&(f=Ka(b,c,e)),"normal"===f&&c in rc&&(f=rc[c]),""===d||d?(j=parseFloat(f),!0===d||isFinite(j)?j||0:f):
f
}
});
m.each(["height","width"],function(b,c){
m.cssHooks[c]={
get:function(b,d,e){
if(d)return!od.test(m.css(b,"display"))||b.getClientRects().length&&b.getBoundingClientRect().width?Ob(b,c,e):jc(b,pd,function(){
return Ob(b,c,e)
})
},set:function(b,d,e){
var f,j=e&&Ua(b);
e=e&&aa(b,c,e,"border-box"===m.css(b,"boxSizing",!1,j),j);
return e&&(f=Ja.exec(d))&&"px"!==(f[3]||"px")&&(b.style[c]=d,d=m.css(b,c)),Z(b,d,e)
}
}
});
m.cssHooks.marginLeft=Lb(L.reliableMarginLeft,function(b,c){
if(c)return(parseFloat(Ka(b,"marginLeft"))||
b.getBoundingClientRect().left-jc(b,{
marginLeft:0
},function(){
return b.getBoundingClientRect().left
}))+"px"
});
m.each({
margin:"",padding:"",border:"Width"
},function(b,c){
m.cssHooks[b+c]={
expand:function(d){
var e=0,f={

};
for(d="string"==typeof d?d.split(" "):[d];
4>e;
e++)f[b+ua[e]+c]=d[e]||d[e-2]||d[0];
return f
}
};
Kb.test(b)||(m.cssHooks[b+c].set=Z)
});
m.fn.extend({
css:function(b,c){
return ma(this,function(b,c,d){
var e,f={

},j=0;
if(Array.isArray(c)){
d=Ua(b);
for(e=c.length;
j<e;
j++)f[c[j]]=m.css(b,c[j],!1,
d);
return f
}return void 0!==d?m.style(b,c,d):m.css(b,c)
},b,c,1<arguments.length)
}
});
m.Tween=P;
P.prototype={
constructor:P,init:function(b,c,d,e,f,j){
this.elem=b;
this.prop=d;
this.easing=f||m.easing._default;
this.options=c;
this.start=this.now=this.cur();
this.end=e;
this.unit=j||(m.cssNumber[d]?"":"px")
},cur:function(){
var b=P.propHooks[this.prop];
return b&&b.get?b.get(this):P.propHooks._default.get(this)
},run:function(b){
var c,d=P.propHooks[this.prop];
return this.options.duration?this.pos=c=m.easing[this.easing](b,
this.options.duration*b,0,1,this.options.duration):this.pos=c=b,this.now=(this.end-this.start)*c+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),d&&d.set?d.set(this):P.propHooks._default.set(this),this
}
};
P.prototype.init.prototype=P.prototype;
P.propHooks={
_default:{
get:function(b){
var c;
return 1!==b.elem.nodeType||null!=b.elem[b.prop]&&null==b.elem.style[b.prop]?b.elem[b.prop]:(c=m.css(b.elem,b.prop,""),c&&"auto"!==c?c:0)
},set:function(b){
m.fx.step[b.prop]?m.fx.step[b.prop](b):
1!==b.elem.nodeType||null==b.elem.style[m.cssProps[b.prop]]&&!m.cssHooks[b.prop]?b.elem[b.prop]=b.now:m.style(b.elem,b.prop,b.now+b.unit)
}
}
};
P.propHooks.scrollTop=P.propHooks.scrollLeft={
set:function(b){
b.elem.nodeType&&b.elem.parentNode&&(b.elem[b.prop]=b.now)
}
};
m.easing={
linear:function(b){
return b
},swing:function(b){
return 0.5-Math.cos(b*Math.PI)/2
},_default:"swing"
};
m.fx=P.prototype.init;
m.fx.step={

};
var Da,Va,qd=/^(?:toggle|show|hide)$/,rd=/queueHooks$/;
m.Animation=m.extend(fa,{
tweeners:{
"*":[function(b,
c){
var d=this.createTween(b,c);
return u(d.elem,b,Ja.exec(c),d),d
}]
},tweener:function(b,c){
m.isFunction(b)?(c=b,b=["*"]):b=b.match(ba);
for(var d,e=0,f=b.length;
e<f;
e++)d=b[e],fa.tweeners[d]=fa.tweeners[d]||[],fa.tweeners[d].unshift(c)
},prefilters:[function(b,c,d){
var e,f,j,g,n,q,l,r,p="width"in c||"height"in c,s=this,u={

},y=b.style,x=b.nodeType&&Ra(b),B=C.get(b,"fxshow");
d.queue||(g=m._queueHooks(b,"fx"),null==g.unqueued&&(g.unqueued=0,n=g.empty.fire,g.empty.fire=function(){
g.unqueued||n()
}),g.unqueued++,
s.always(function(){
s.always(function(){
g.unqueued--;
m.queue(b,"fx").length||g.empty.fire()
})
}));
for(e in c)if(f=c[e],qd.test(f)){
if(delete c[e],j=j||"toggle"===f,f===(x?"hide":"show")){
if("show"!==f||!B||void 0===B[e])continue;
x=!0
}u[e]=B&&B[e]||m.style(b,e)
}if(q=!m.isEmptyObject(c),q||!m.isEmptyObject(u))for(e in p&&1===b.nodeType&&(d.overflow=[y.overflow,y.overflowX,y.overflowY],l=B&&B.display,null==l&&(l=C.get(b,"display")),r=m.css(b,"display"),"none"===r&&(l?r=l:(t([b],!0),l=b.style.display||
l,r=m.css(b,"display"),t([b]))),("inline"===r||"inline-block"===r&&null!=l)&&"none"===m.css(b,"float")&&(q||(s.done(function(){
y.display=l
}),null==l&&(r=y.display,l="none"===r?"":r)),y.display="inline-block")),d.overflow&&(y.overflow="hidden",s.always(function(){
y.overflow=d.overflow[0];
y.overflowX=d.overflow[1];
y.overflowY=d.overflow[2]
})),q=!1,u)q||(B?"hidden"in B&&(x=B.hidden):B=C.access(b,"fxshow",{
display:l
}),j&&(B.hidden=!x),x&&t([b],!0),s.done(function(){
x||t([b]);
C.remove(b,"fxshow");
for(e in u)m.style(b,
e,u[e])
})),q=Pb(x?B[e]:0,e,s),e in B||(B[e]=q.start,x&&(q.end=q.start,q.start=0))
}],prefilter:function(b,c){
c?fa.prefilters.unshift(b):fa.prefilters.push(b)
}
});
m.speed=function(b,c,d){
var e=b&&"object"==typeof b?m.extend({

},b):{
complete:d||!d&&c||m.isFunction(b)&&b,duration:b,easing:d&&c||c&&!m.isFunction(c)&&c
};
return m.fx.off?e.duration=0:"number"!=typeof e.duration&&(e.duration in m.fx.speeds?e.duration=m.fx.speeds[e.duration]:e.duration=m.fx.speeds._default),null!=e.queue&&!0!==e.queue||(e.queue=
"fx"),e.old=e.complete,e.complete=function(){
m.isFunction(e.old)&&e.old.call(this);
e.queue&&m.dequeue(this,e.queue)
},e
};
m.fn.extend({
fadeTo:function(b,c,d,e){
return this.filter(Ra).css("opacity",0).show().end().animate({
opacity:c
},b,d,e)
},animate:function(b,c,d,e){
var f=m.isEmptyObject(b),j=m.speed(c,d,e);
c=function(){
var c=fa(this,m.extend({

},b),j);
(f||C.get(this,"finish"))&&c.stop(!0)
};
return c.finish=c,f||!1===j.queue?this.each(c):this.queue(j.queue,c)
},stop:function(b,c,d){
var e=function(b){
var c=
b.stop;
delete b.stop;
c(d)
};
return"string"!=typeof b&&(d=c,c=b,b=void 0),c&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,f=null!=b&&b+"queueHooks",j=m.timers,g=C.get(this);
if(f)g[f]&&g[f].stop&&e(g[f]);
else for(f in g)g[f]&&g[f].stop&&rd.test(f)&&e(g[f]);
for(f=j.length;
f--;
)j[f].elem!==this||null!=b&&j[f].queue!==b||(j[f].anim.stop(d),c=!1,j.splice(f,1));
!c&&d||m.dequeue(this,b)
})
},finish:function(b){
return!1!==b&&(b=b||"fx"),this.each(function(){
var c,d=C.get(this),e=d[b+"queue"];

c=d[b+"queueHooks"];
var f=m.timers,j=e?e.length:0;
d.finish=!0;
m.queue(this,b,[]);
c&&c.stop&&c.stop.call(this,!0);
for(c=f.length;
c--;
)f[c].elem===this&&f[c].queue===b&&(f[c].anim.stop(!0),f.splice(c,1));
for(c=0;
c<j;
c++)e[c]&&e[c].finish&&e[c].finish.call(this);
delete d.finish
})
}
});
m.each(["toggle","show","hide"],function(b,c){
var d=m.fn[c];
m.fn[c]=function(b,e,f){
return null==b||"boolean"==typeof b?d.apply(this,arguments):this.animate(Q(c,!0),b,e,f)
}
});
m.each({
slideDown:Q("show"),slideUp:Q("hide"),
slideToggle:Q("toggle"),fadeIn:{
opacity:"show"
},fadeOut:{
opacity:"hide"
},fadeToggle:{
opacity:"toggle"
}
},function(b,c){
m.fn[b]=function(b,d,e){
return this.animate(c,b,d,e)
}
});
m.timers=[];
m.fx.tick=function(){
var b,c=0,d=m.timers;
for(Da=m.now();
c<d.length;
c++)b=d[c],b()||d[c]!==b||d.splice(c--,1);
d.length||m.fx.stop();
Da=void 0
};
m.fx.timer=function(b){
m.timers.push(b);
m.fx.start()
};
m.fx.interval=13;
m.fx.start=function(){
Va||(Va=!0,oa())
};
m.fx.stop=function(){
Va=null
};
m.fx.speeds={
slow:600,fast:200,
_default:400
};
m.fn.delay=function(c,d){
return c=m.fx?m.fx.speeds[c]||c:c,d=d||"fx",this.queue(d,function(d,e){
var f=b.setTimeout(d,c);
e.stop=function(){
b.clearTimeout(f)
}
})
};
var Ha=E.createElement("input"),sd=E.createElement("select").appendChild(E.createElement("option"));
Ha.type="checkbox";
L.checkOn=""!==Ha.value;
L.optSelected=sd.selected;
Ha=E.createElement("input");
Ha.value="t";
Ha.type="radio";
L.radioValue="t"===Ha.value;
var sc,Oa=m.expr.attrHandle;
m.fn.extend({
attr:function(b,c){
return ma(this,
m.attr,b,c,1<arguments.length)
},removeAttr:function(b){
return this.each(function(){
m.removeAttr(this,b)
})
}
});
m.extend({
attr:function(b,c,d){
var e,f,j=b.nodeType;
if(3!==j&&8!==j&&2!==j)return"undefined"==typeof b.getAttribute?m.prop(b,c,d):(1===j&&m.isXMLDoc(b)||(f=m.attrHooks[c.toLowerCase()]||(m.expr.match.bool.test(c)?sc:void 0)),void 0!==d?null===d?void m.removeAttr(b,c):f&&"set"in f&&void 0!==(e=f.set(b,d,c))?e:(b.setAttribute(c,d+""),d):f&&"get"in f&&null!==(e=f.get(b,c))?e:(e=m.find.attr(b,
c),null==e?void 0:e))
},attrHooks:{
type:{
set:function(b,c){
if(!L.radioValue&&"radio"===c&&f(b,"input")){
var d=b.value;
return b.setAttribute("type",c),d&&(b.value=d),c
}
}
}
},removeAttr:function(b,c){
var d,e=0,f=c&&c.match(ba);
if(f&&1===b.nodeType)for(;
d=f[e++];
)b.removeAttribute(d)
}
});
sc={
set:function(b,c,d){
return!1===c?m.removeAttr(b,d):b.setAttribute(d,d),d
}
};
m.each(m.expr.match.bool.source.match(/\w+/g),function(b,c){
var d=Oa[c]||m.find.attr;
Oa[c]=function(b,c,e){
var f,j,g=c.toLowerCase();
return e||
(j=Oa[g],Oa[g]=f,f=null!=d(b,c,e)?g:null,Oa[g]=j),f
}
});
var td=/^(?:input|select|textarea|button)$/i,ud=/^(?:a|area)$/i;
m.fn.extend({
prop:function(b,c){
return ma(this,m.prop,b,c,1<arguments.length)
},removeProp:function(b){
return this.each(function(){
delete this[m.propFix[b]||b]
})
}
});
m.extend({
prop:function(b,c,d){
var e,f,j=b.nodeType;
if(3!==j&&8!==j&&2!==j)return 1===j&&m.isXMLDoc(b)||(c=m.propFix[c]||c,f=m.propHooks[c]),void 0!==d?f&&"set"in f&&void 0!==(e=f.set(b,d,c))?e:b[c]=d:f&&"get"in f&&null!==
(e=f.get(b,c))?e:b[c]
},propHooks:{
tabIndex:{
get:function(b){
var c=m.find.attr(b,"tabindex");
return c?parseInt(c,10):td.test(b.nodeName)||ud.test(b.nodeName)&&b.href?0:-1
}
}
},propFix:{
"for":"htmlFor","class":"className"
}
});
L.optSelected||(m.propHooks.selected={
get:function(b){
b=b.parentNode;
return b&&b.parentNode&&b.parentNode.selectedIndex,null
},set:function(b){
b=b.parentNode;
b&&(b.selectedIndex,b.parentNode&&b.parentNode.selectedIndex)
}
});
m.each("tabIndex readOnly maxLength cellSpacing cellPadding rowSpan colSpan useMap frameBorder contentEditable".split(" "),
function(){
m.propFix[this.toLowerCase()]=this
});
m.fn.extend({
addClass:function(b){
var c,d,e,f,j,g,n=0;
if(m.isFunction(b))return this.each(function(c){
m(this).addClass(b.call(this,c,wa(this)))
});
if("string"==typeof b&&b)for(c=b.match(ba)||[];
d=this[n++];
)if(f=wa(d),e=1===d.nodeType&&" "+va(f)+" "){
for(g=0;
j=c[g++];
)0>e.indexOf(" "+j+" ")&&(e+=j+" ");
e=va(e);
f!==e&&d.setAttribute("class",e)
}return this
},removeClass:function(b){
var c,d,e,f,j,g,n=0;
if(m.isFunction(b))return this.each(function(c){
m(this).removeClass(b.call(this,
c,wa(this)))
});
if(!arguments.length)return this.attr("class","");
if("string"==typeof b&&b)for(c=b.match(ba)||[];
d=this[n++];
)if(f=wa(d),e=1===d.nodeType&&" "+va(f)+" "){
for(g=0;
j=c[g++];
)for(;
-1<e.indexOf(" "+j+" ");
)e=e.replace(" "+j+" "," ");
e=va(e);
f!==e&&d.setAttribute("class",e)
}return this
},toggleClass:function(b,c){
var d=typeof b;
return"boolean"==typeof c&&"string"===d?c?this.addClass(b):this.removeClass(b):m.isFunction(b)?this.each(function(d){
m(this).toggleClass(b.call(this,d,wa(this),c),
c)
}):this.each(function(){
var c,e,f,j;
if("string"===d){
e=0;
f=m(this);
for(j=b.match(ba)||[];
c=j[e++];
)f.hasClass(c)?f.removeClass(c):f.addClass(c)
}else void 0!==b&&"boolean"!==d||(c=wa(this),c&&C.set(this,"__className__",c),this.setAttribute&&this.setAttribute("class",c||!1===b?"":C.get(this,"__className__")||""))
})
},hasClass:function(b){
var c,d=0;
for(b=" "+b+" ";
c=this[d++];
)if(1===c.nodeType&&-1<(" "+va(wa(c))+" ").indexOf(b))return!0;
return!1
}
});
var vd=/\r/g;
m.fn.extend({
val:function(b){
var c,d,
e,f=this[0];
if(arguments.length)return e=m.isFunction(b),this.each(function(d){
var f;
1===this.nodeType&&(f=e?b.call(this,d,m(this).val()):b,null==f?f="":"number"==typeof f?f+="":Array.isArray(f)&&(f=m.map(f,function(b){
return null==b?"":b+""
})),c=m.valHooks[this.type]||m.valHooks[this.nodeName.toLowerCase()],c&&"set"in c&&void 0!==c.set(this,f,"value")||(this.value=f))
});
if(f)return c=m.valHooks[f.type]||m.valHooks[f.nodeName.toLowerCase()],c&&"get"in c&&void 0!==(d=c.get(f,"value"))?d:(d=f.value,
"string"==typeof d?d.replace(vd,""):null==d?"":d)
}
});
m.extend({
valHooks:{
option:{
get:function(b){
var c=m.find.attr(b,"value");
return null!=c?c:va(m.text(b))
}
},select:{
get:function(b){
var c,d,e=b.options,j=b.selectedIndex,g="select-one"===b.type,n=g?null:[],q=g?j+1:e.length;
for(d=0>j?q:g?j:0;
d<q;
d++)if(c=e[d],(c.selected||d===j)&&!c.disabled&&(!c.parentNode.disabled||!f(c.parentNode,"optgroup"))){
if(b=m(c).val(),g)return b;
n.push(b)
}return n
},set:function(b,c){
for(var d,e,f=b.options,j=m.makeArray(c),
g=f.length;
g--;
)e=f[g],(e.selected=-1<m.inArray(m.valHooks.option.get(e),j))&&(d=!0);
return d||(b.selectedIndex=-1),j
}
}
}
});
m.each(["radio","checkbox"],function(){
m.valHooks[this]={
set:function(b,c){
if(Array.isArray(c))return b.checked=-1<m.inArray(m(b).val(),c)
}
};
L.checkOn||(m.valHooks[this].get=function(b){
return null===b.getAttribute("value")?"on":b.value
})
});
var tc=/^(?:focusinfocus|focusoutblur)$/;
m.extend(m.event,{
trigger:function(c,d,e,f){
var j,g,n,q,l,r,p,s=[e||E],u=Xa.call(c,"type")?c.type:
c;
j=Xa.call(c,"namespace")?c.namespace.split("."):[];
if(g=n=e=e||E,3!==e.nodeType&&8!==e.nodeType&&!tc.test(u+m.event.triggered)&&(-1<u.indexOf(".")&&(j=u.split("."),u=j.shift(),j.sort()),l=0>u.indexOf(":")&&"on"+u,c=c[m.expando]?c:new m.Event(u,"object"==typeof c&&c),c.isTrigger=f?2:3,c.namespace=j.join("."),c.rnamespace=c.namespace?RegExp("(^|\\.)"+j.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,c.result=void 0,c.target||(c.target=e),d=null==d?[c]:m.makeArray(d,[c]),p=m.event.special[u]||{

},f||!p.trigger||
!1!==p.trigger.apply(e,d))){
if(!f&&!p.noBubble&&!m.isWindow(e)){
q=p.delegateType||u;
for(tc.test(q+u)||(g=g.parentNode);
g;
g=g.parentNode)s.push(g),n=g;
n===(e.ownerDocument||E)&&s.push(n.defaultView||n.parentWindow||b)
}for(j=0;
(g=s[j++])&&!c.isPropagationStopped();
)c.type=1<j?q:p.bindType||u,(r=(C.get(g,"events")||{

})[c.type]&&C.get(g,"handle"))&&r.apply(g,d),(r=l&&g[l])&&r.apply&&gb(g)&&(c.result=r.apply(g,d),!1===c.result&&c.preventDefault());
return c.type=u,f||c.isDefaultPrevented()||p._default&&
!1!==p._default.apply(s.pop(),d)||!gb(e)||l&&m.isFunction(e[u])&&!m.isWindow(e)&&(n=e[l],n&&(e[l]=null),m.event.triggered=u,e[u](),m.event.triggered=void 0,n&&(e[l]=n)),c.result
}
},simulate:function(b,c,d){
b=m.extend(new m.Event,d,{
type:b,isSimulated:!0
});
m.event.trigger(b,null,c)
}
});
m.fn.extend({
trigger:function(b,c){
return this.each(function(){
m.event.trigger(b,c,this)
})
},triggerHandler:function(b,c){
var d=this[0];
if(d)return m.event.trigger(b,c,d,!0)
}
});
m.each("blur focus focusin focusout resize scroll click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup contextmenu".split(" "),
function(b,c){
m.fn[c]=function(b,d){
return 0<arguments.length?this.on(c,null,b,d):this.trigger(c)
}
});
m.fn.extend({
hover:function(b,c){
return this.mouseenter(b).mouseleave(c||b)
}
});
L.focusin="onfocusin"in b;
L.focusin||m.each({
focus:"focusin",blur:"focusout"
},function(b,c){
var d=function(b){
m.event.simulate(c,b.target,m.event.fix(b))
};
m.event.special[c]={
setup:function(){
var e=this.ownerDocument||this,f=C.access(e,c);
f||e.addEventListener(b,d,!0);
C.access(e,c,(f||0)+1)
},teardown:function(){
var e=this.ownerDocument||
this,f=C.access(e,c)-1;
f?C.access(e,c,f):(e.removeEventListener(b,d,!0),C.remove(e,c))
}
}
});
var Pa=b.location,uc=m.now(),Cb=/\?/;
m.parseXML=function(c){
var d;
if(!c||"string"!=typeof c)return null;
try{
d=(new b.DOMParser).parseFromString(c,"text/xml")
}catch(e){
d=void 0
}return d&&!d.getElementsByTagName("parsererror").length||m.error("Invalid XML: "+c),d
};
var Kc=/\[\]$/,vc=/\r?\n/g,wd=/^(?:submit|button|image|reset|file)$/i,xd=/^(?:input|select|textarea|keygen)/i;
m.param=function(b,c){
var d,e=[],f=function(b,
c){
var d=m.isFunction(c)?c():c;
e[e.length]=encodeURIComponent(b)+"="+encodeURIComponent(null==d?"":d)
};
if(Array.isArray(b)||b.jquery&&!m.isPlainObject(b))m.each(b,function(){
f(this.name,this.value)
});
else for(d in b)nb(d,b[d],c,f);
return e.join("&")
};
m.fn.extend({
serialize:function(){
return m.param(this.serializeArray())
},serializeArray:function(){
return this.map(function(){
var b=m.prop(this,"elements");
return b?m.makeArray(b):this
}).filter(function(){
var b=this.type;
return this.name&&!m(this).is(":disabled")&&
xd.test(this.nodeName)&&!wd.test(b)&&(this.checked||!kc.test(b))
}).map(function(b,c){
var d=m(this).val();
return null==d?null:Array.isArray(d)?m.map(d,function(b){
return{
name:c.name,value:b.replace(vc,"\r\n")
}
}):{
name:c.name,value:d.replace(vc,"\r\n")
}
}).get()
}
});
var yd=/%20/g,zd=/#.*$/,Ad=/([?&])_=[^&]*/,Bd=/^(.*?):[ \t]*([^\r\n]*)$/gm,Cd=/^(?:GET|HEAD)$/,Dd=/^\/\//,wc={

},ob={

},xc="*/".concat("*"),Db=E.createElement("a");
Db.href=Pa.href;
m.extend({
active:0,lastModified:{

},etag:{

},ajaxSettings:{
url:Pa.href,
type:"GET",isLocal:/^(?:about|app|app-storage|.+-extension|file|res|widget):$/.test(Pa.protocol),global:!0,processData:!0,async:!0,contentType:"application/x-www-form-urlencoded;
 charset=UTF-8",accepts:{
"*":xc,text:"text/plain",html:"text/html",xml:"application/xml, text/xml",json:"application/json, text/javascript"
},contents:{
xml:/\bxml\b/,html:/\bhtml/,json:/\bjson\b/
},responseFields:{
xml:"responseXML",text:"responseText",json:"responseJSON"
},converters:{
"* text":String,"text html":!0,"text json":JSON.parse,
"text xml":m.parseXML
},flatOptions:{
url:!0,context:!0
}
},ajaxSetup:function(b,c){
return c?pb(pb(b,m.ajaxSettings),c):pb(m.ajaxSettings,b)
},ajaxPrefilter:Qb(wc),ajaxTransport:Qb(ob),ajax:function(c,d){
function e(c,d,n,l){
var s,u,A,O,K=d;
if(!r){
r=!0;
q&&b.clearTimeout(q);
f=void 0;
g=l||"";
z.readyState=0<c?4:0;
l=200<=c&&300>c||304===c;
if(n){
A=t;
for(var H=z,V,C,G,E,J=A.contents,I=A.dataTypes;
"*"===I[0];
)I.shift(),void 0===V&&(V=A.mimeType||H.getResponseHeader("Content-Type"));
if(V)for(C in J)if(J[C]&&J[C].test(V)){
I.unshift(C);

break
}if(I[0]in n)G=I[0];
else{
for(C in n){
if(!I[0]||A.converters[C+" "+I[0]]){
G=C;
break
}E||(E=C)
}G=G||E
}A=n=G?(G!==I[0]&&I.unshift(G),n[G]):void 0
}var L;
a:{
n=t;
V=A;
C=z;
G=l;
var Q,N,M;
A={

};
H=n.dataTypes.slice();
if(H[1])for(Q in n.converters)A[Q.toLowerCase()]=n.converters[Q];
for(E=H.shift();
E;
)if(n.responseFields[E]&&(C[n.responseFields[E]]=V),!M&&G&&n.dataFilter&&(V=n.dataFilter(V,n.dataType)),M=E,E=H.shift())if("*"===E)E=M;
else if("*"!==M&&M!==E){
if(Q=A[M+" "+E]||A["* "+E],!Q)for(L in A)if(N=L.split(" "),
N[1]===E&&(Q=A[M+" "+N[0]]||A["* "+N[0]])){
!0===Q?Q=A[L]:!0!==A[L]&&(E=N[0],H.unshift(N[1]));
break
}if(!0!==Q)if(Q&&n["throws"])V=Q(V);
else try{
V=Q(V)
}catch(Ec){
L={
state:"parsererror",error:Q?Ec:"No conversion from "+M+" to "+E
};
break a
}
}L={
state:"success",data:V
}
}A=L;
l?(t.ifModified&&(O=z.getResponseHeader("Last-Modified"),O&&(m.lastModified[j]=O),O=z.getResponseHeader("etag"),O&&(m.etag[j]=O)),204===c||"HEAD"===t.type?K="nocontent":304===c?K="notmodified":(K=A.state,s=A.data,u=A.error,l=!u)):(u=
K,!c&&K||(K="error",0>c&&(c=0)));
z.status=c;
z.statusText=(d||K)+"";
l?B.resolveWith(y,[s,K,z]):B.rejectWith(y,[z,K,u]);
z.statusCode(D);
D=void 0;
p&&x.trigger(l?"ajaxSuccess":"ajaxError",[z,t,l?s:u]);
F.fireWith(y,[z,K]);
p&&(x.trigger("ajaxComplete",[z,t]),--m.active||m.event.trigger("ajaxStop"))
}
}"object"==typeof c&&(d=c,c=void 0);
d=d||{

};
var f,j,g,n,q,l,r,p,s,u,t=m.ajaxSetup({

},d),y=t.context||t,x=t.context&&(y.nodeType||y.jquery)?m(y):m.event,B=m.Deferred(),F=m.Callbacks("once memory"),D=t.statusCode||
{

},H={

},C={

},G="canceled",z={
readyState:0,getResponseHeader:function(b){
var c;
if(r){
if(!n)for(n={

};
c=Bd.exec(g);
)n[c[1].toLowerCase()]=c[2];
c=n[b.toLowerCase()]
}return null==c?null:c
},getAllResponseHeaders:function(){
return r?g:null
},setRequestHeader:function(b,c){
return null==r&&(b=C[b.toLowerCase()]=C[b.toLowerCase()]||b,H[b]=c),this
},overrideMimeType:function(b){
return null==r&&(t.mimeType=b),this
},statusCode:function(b){
var c;
if(b)if(r)z.always(b[z.status]);
else for(c in b)D[c]=[D[c],b[c]];
return this
},
abort:function(b){
b=b||G;
return f&&f.abort(b),e(0,b),this
}
};
if(B.promise(z),t.url=((c||t.url||Pa.href)+"").replace(Dd,Pa.protocol+"//"),t.type=d.method||d.type||t.method||t.type,t.dataTypes=(t.dataType||"*").toLowerCase().match(ba)||[""],null==t.crossDomain){
l=E.createElement("a");
try{
l.href=t.url,l.href=l.href,t.crossDomain=Db.protocol+"//"+Db.host!=l.protocol+"//"+l.host
}catch(J){
t.crossDomain=!0
}
}if(t.data&&t.processData&&"string"!=typeof t.data&&(t.data=m.param(t.data,t.traditional)),Rb(wc,t,
d,z),r)return z;
(p=m.event&&t.global)&&0===m.active++&&m.event.trigger("ajaxStart");
t.type=t.type.toUpperCase();
t.hasContent=!Cd.test(t.type);
j=t.url.replace(zd,"");
t.hasContent?t.data&&t.processData&&0===(t.contentType||"").indexOf("application/x-www-form-urlencoded")&&(t.data=t.data.replace(yd,"+")):(u=t.url.slice(j.length),t.data&&(j+=(Cb.test(j)?"&":"?")+t.data,delete t.data),!1===t.cache&&(j=j.replace(Ad,"$1"),u=(Cb.test(j)?"&":"?")+"_="+uc++ +u),t.url=j+u);
t.ifModified&&(m.lastModified[j]&&
z.setRequestHeader("If-Modified-Since",m.lastModified[j]),m.etag[j]&&z.setRequestHeader("If-None-Match",m.etag[j]));
(t.data&&t.hasContent&&!1!==t.contentType||d.contentType)&&z.setRequestHeader("Content-Type",t.contentType);
z.setRequestHeader("Accept",t.dataTypes[0]&&t.accepts[t.dataTypes[0]]?t.accepts[t.dataTypes[0]]+("*"!==t.dataTypes[0]?", "+xc+";
 q=0.01":""):t.accepts["*"]);
for(s in t.headers)z.setRequestHeader(s,t.headers[s]);
if(t.beforeSend&&(!1===t.beforeSend.call(y,z,t)||r))return z.abort();

if(G="abort",F.add(t.complete),z.done(t.success),z.fail(t.error),f=Rb(ob,t,d,z)){
if(z.readyState=1,p&&x.trigger("ajaxSend",[z,t]),r)return z;
t.async&&0<t.timeout&&(q=b.setTimeout(function(){
z.abort("timeout")
},t.timeout));
try{
r=!1,f.send(H,e)
}catch(I){
if(r)throw I;
e(-1,I)
}
}else e(-1,"No Transport");
return z
},getJSON:function(b,c,d){
return m.get(b,c,d,"json")
},getScript:function(b,c){
return m.get(b,void 0,c,"script")
}
});
m.each(["get","post"],function(b,c){
m[c]=function(b,d,e,f){
return m.isFunction(d)&&
(f=f||e,e=d,d=void 0),m.ajax(m.extend({
url:b,type:c,dataType:f,data:d,success:e
},m.isPlainObject(b)&&b))
}
});
m._evalUrl=function(b){
return m.ajax({
url:b,type:"GET",dataType:"script",cache:!0,async:!1,global:!1,"throws":!0
})
};
m.fn.extend({
wrapAll:function(b){
var c;
return this[0]&&(m.isFunction(b)&&(b=b.call(this[0])),c=m(b,this[0].ownerDocument).eq(0).clone(!0),this[0].parentNode&&c.insertBefore(this[0]),c.map(function(){
for(var b=this;
b.firstElementChild;
)b=b.firstElementChild;
return b
}).append(this)),
this
},wrapInner:function(b){
return m.isFunction(b)?this.each(function(c){
m(this).wrapInner(b.call(this,c))
}):this.each(function(){
var c=m(this),d=c.contents();
d.length?d.wrapAll(b):c.append(b)
})
},wrap:function(b){
var c=m.isFunction(b);
return this.each(function(d){
m(this).wrapAll(c?b.call(this,d):b)
})
},unwrap:function(b){
return this.parent(b).not("body").each(function(){
m(this).replaceWith(this.childNodes)
}),this
}
});
m.expr.pseudos.hidden=function(b){
return!m.expr.pseudos.visible(b)
};
m.expr.pseudos.visible=
function(b){
return!(!b.offsetWidth&&!b.offsetHeight&&!b.getClientRects().length)
};
m.ajaxSettings.xhr=function(){
try{
return new b.XMLHttpRequest
}catch(c){

}
};
var Ed={
"0":200,1223:204
},Qa=m.ajaxSettings.xhr();
L.cors=!!Qa&&"withCredentials"in Qa;
L.ajax=Qa=!!Qa;
m.ajaxTransport(function(c){
var d,e;
if(L.cors||Qa&&!c.crossDomain)return{
send:function(f,j){
var g,n=c.xhr();
if(n.open(c.type,c.url,c.async,c.username,c.password),c.xhrFields)for(g in c.xhrFields)n[g]=c.xhrFields[g];
c.mimeType&&n.overrideMimeType&&
n.overrideMimeType(c.mimeType);
c.crossDomain||f["X-Requested-With"]||(f["X-Requested-With"]="XMLHttpRequest");
for(g in f)n.setRequestHeader(g,f[g]);
d=function(b){
return function(){
d&&(d=e=n.onload=n.onerror=n.onabort=n.onreadystatechange=null,"abort"===b?n.abort():"error"===b?"number"!=typeof n.status?j(0,"error"):j(n.status,n.statusText):j(Ed[n.status]||n.status,n.statusText,"text"!==(n.responseType||"text")||"string"!=typeof n.responseText?{
binary:n.response
}:{
text:n.responseText
},n.getAllResponseHeaders()))
}
};

n.onload=d();
e=n.onerror=d("error");
void 0!==n.onabort?n.onabort=e:n.onreadystatechange=function(){
4===n.readyState&&b.setTimeout(function(){
d&&e()
})
};
d=d("abort");
try{
n.send(c.hasContent&&c.data||null)
}catch(q){
if(d)throw q;

}
},abort:function(){
d&&d()
}
}
});
m.ajaxPrefilter(function(b){
b.crossDomain&&(b.contents.script=!1)
});
m.ajaxSetup({
accepts:{
script:"text/javascript, application/javascript, application/ecmascript, application/x-ecmascript"
},contents:{
script:/\b(?:java|ecma)script\b/
},converters:{
"text script":function(b){
return m.globalEval(b),
b
}
}
});
m.ajaxPrefilter("script",function(b){
void 0===b.cache&&(b.cache=!1);
b.crossDomain&&(b.type="GET")
});
m.ajaxTransport("script",function(b){
if(b.crossDomain){
var c,d;
return{
send:function(e,f){
c=m("<script>").prop({
charset:b.scriptCharset,src:b.url
}).on("load error",d=function(b){
c.remove();
d=null;
b&&f("error"===b.type?404:200,b.type)
});
E.head.appendChild(c[0])
},abort:function(){
d&&d()
}
}
}
});
var yc=[],Eb=/(=)\?(?=&|$)|\?\?/;
m.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var b=yc.pop()||m.expando+
"_"+uc++;
return this[b]=!0,b
}
});
m.ajaxPrefilter("json jsonp",function(c,d,e){
var f,j,g,n=!1!==c.jsonp&&(Eb.test(c.url)?"url":"string"==typeof c.data&&0===(c.contentType||"").indexOf("application/x-www-form-urlencoded")&&Eb.test(c.data)&&"data");
if(n||"jsonp"===c.dataTypes[0])return f=c.jsonpCallback=m.isFunction(c.jsonpCallback)?c.jsonpCallback():c.jsonpCallback,n?c[n]=c[n].replace(Eb,"$1"+f):!1!==c.jsonp&&(c.url+=(Cb.test(c.url)?"&":"?")+c.jsonp+"="+f),c.converters["script json"]=function(){
return g||
m.error(f+" was not called"),g[0]
},c.dataTypes[0]="json",j=b[f],b[f]=function(){
g=arguments
},e.always(function(){
void 0===j?m(b).removeProp(f):b[f]=j;
c[f]&&(c.jsonpCallback=d.jsonpCallback,yc.push(f));
g&&m.isFunction(j)&&j(g[0]);
g=j=void 0
}),"script"
});
var Fd=L,zc,Ac=E.implementation.createHTMLDocument("").body;
zc=(Ac.innerHTML="<form></form><form></form>",2===Ac.childNodes.length);
Fd.createHTMLDocument=zc;
m.parseHTML=function(b,c,d){
if("string"!=typeof b)return[];
"boolean"==typeof c&&(d=c,c=!1);

var e,f,j;
return c||(L.createHTMLDocument?(c=E.implementation.createHTMLDocument(""),e=c.createElement("base"),e.href=E.location.href,c.head.appendChild(e)):c=E),f=gc.exec(b),j=!d&&[],f?[c.createElement(f[1])]:(f=F([b],c,j),j&&j.length&&m(j).remove(),m.merge([],f.childNodes))
};
m.fn.load=function(b,c,d){
var e,f,j,g=this,n=b.indexOf(" ");
return-1<n&&(e=va(b.slice(n)),b=b.slice(0,n)),m.isFunction(c)?(d=c,c=void 0):c&&"object"==typeof c&&(f="POST"),0<g.length&&m.ajax({
url:b,type:f||"GET",dataType:"html",
data:c
}).done(function(b){
j=arguments;
g.html(e?m("<div>").append(m.parseHTML(b)).find(e):b)
}).always(d&&function(b,c){
g.each(function(){
d.apply(this,j||[b.responseText,c,b])
})
}),this
};
m.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
m.fn[c]=function(b){
return this.on(c,b)
}
});
m.expr.pseudos.animated=function(b){
return m.grep(m.timers,function(c){
return b===c.elem
}).length
};
m.offset={
setOffset:function(b,c,d){
var e,f,j,g,n,q,l=m.css(b,"position"),r=m(b),
p={

};
"static"===l&&(b.style.position="relative");
n=r.offset();
j=m.css(b,"top");
q=m.css(b,"left");
("absolute"===l||"fixed"===l)&&-1<(j+q).indexOf("auto")?(e=r.position(),g=e.top,f=e.left):(g=parseFloat(j)||0,f=parseFloat(q)||0);
m.isFunction(c)&&(c=c.call(b,d,m.extend({

},n)));
null!=c.top&&(p.top=c.top-n.top+g);
null!=c.left&&(p.left=c.left-n.left+f);
"using"in c?c.using.call(b,p):r.css(p)
}
};
m.fn.extend({
offset:function(b){
if(arguments.length)return void 0===b?this:this.each(function(c){
m.offset.setOffset(this,
b,c)
});
var c,d,e,f,j=this[0];
if(j)return j.getClientRects().length?(e=j.getBoundingClientRect(),c=j.ownerDocument,d=c.documentElement,f=c.defaultView,{
top:e.top+f.pageYOffset-d.clientTop,left:e.left+f.pageXOffset-d.clientLeft
}):{
top:0,left:0
}
},position:function(){
if(this[0]){
var b,c,d=this[0],e={
top:0,left:0
};
return"fixed"===m.css(d,"position")?c=d.getBoundingClientRect():(b=this.offsetParent(),c=this.offset(),f(b[0],"html")||(e=b.offset()),e={
top:e.top+m.css(b[0],"borderTopWidth",!0),left:e.left+
m.css(b[0],"borderLeftWidth",!0)
}),{
top:c.top-e.top-m.css(d,"marginTop",!0),left:c.left-e.left-m.css(d,"marginLeft",!0)
}
}
},offsetParent:function(){
return this.map(function(){
for(var b=this.offsetParent;
b&&"static"===m.css(b,"position");
)b=b.offsetParent;
return b||jb
})
}
});
m.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,c){
var d="pageYOffset"===c;
m.fn[b]=function(e){
return ma(this,function(b,e,f){
var j;
return m.isWindow(b)?j=b:9===b.nodeType&&(j=b.defaultView),void 0===f?j?j[c]:
b[e]:void(j?j.scrollTo(d?j.pageXOffset:f,d?f:j.pageYOffset):b[e]=f)
},b,e,arguments.length)
}
});
m.each(["top","left"],function(b,c){
m.cssHooks[c]=Lb(L.pixelPosition,function(b,d){
if(d)return d=Ka(b,c),mb.test(d)?m(b).position()[c]+"px":d
})
});
m.each({
Height:"height",Width:"width"
},function(b,c){
m.each({
padding:"inner"+b,content:c,"":"outer"+b
},function(d,e){
m.fn[e]=function(f,j){
var g=arguments.length&&(d||"boolean"!=typeof f),n=d||(!0===f||!0===j?"margin":"border");
return ma(this,function(c,d,f){
var j;

return m.isWindow(c)?0===e.indexOf("outer")?c["inner"+b]:c.document.documentElement["client"+b]:9===c.nodeType?(j=c.documentElement,Math.max(c.body["scroll"+b],j["scroll"+b],c.body["offset"+b],j["offset"+b],j["client"+b])):void 0===f?m.css(c,d,n):m.style(c,d,f,n)
},c,g?f:void 0,g)
}
})
});
m.fn.extend({
bind:function(b,c,d){
return this.on(b,null,c,d)
},unbind:function(b,c){
return this.off(b,null,c)
},delegate:function(b,c,d,e){
return this.on(c,b,d,e)
},undelegate:function(b,c,d){
return 1===arguments.length?
this.off(b,"**"):this.off(c,b||"**",d)
}
});
m.holdReady=function(b){
b?m.readyWait++:m.ready(!0)
};
m.isArray=Array.isArray;
m.parseJSON=JSON.parse;
m.nodeName=f;
"function"==typeof define&&define.amd&&define("jquery",[],function(){
return m
});
var Gd=b.jQuery,Hd=b.$;
return m.noConflict=function(c){
return b.$===m&&(b.$=Hd),c&&b.jQuery===m&&(b.jQuery=Gd),m
},c||(b.jQuery=b.$=m),m
});

function getInternetExplorerVersion(){
var b=-1;
"Microsoft Internet Explorer"==navigator.appName&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/.exec(navigator.userAgent)&&(b=parseFloat(RegExp.$1));
return b
}var ie=getInternetExplorerVersion();
function getQueryVariable(b){
for(var c=window.location.search.substring(1).split("&"),d=0;
d<c.length;
d++){
var e=c[d].match(/([^=]+?)=(.+)/);
if(e&&decodeURIComponent(e[1])==b)return decodeURIComponent(e[2])
}
}this.jukebox={

};

jukebox.Player=function(b,c){
this.id=++jukebox.__jukeboxId;
this.origin=c||null;
this.settings={

};
for(var d in this.defaults)this.settings[d]=this.defaults[d];
if("[object Object]"===Object.prototype.toString.call(b))for(var e in b)this.settings[e]=b[e];
"[object Function]"===Object.prototype.toString.call(jukebox.Manager)&&(jukebox.Manager=new jukebox.Manager);
this.resource=this.isPlaying=null;
this.resource="[object Object]"===Object.prototype.toString.call(jukebox.Manager)?jukebox.Manager.getPlayableResource(this.settings.resources):
this.settings.resources[0]||null;
if(null===this.resource)throw"Your browser can't playback the given resources - or you have missed to include jukebox.Manager";
this.__init();
return this
};
jukebox.__jukeboxId=0;

jukebox.Player.prototype={
defaults:{
resources:[],autoplay:!1,spritemap:{

},flashMediaElement:"./swf/FlashMediaElement.swf",timeout:1E3
},__addToManager:function(){
!0!==this.__wasAddedToManager&&(jukebox.Manager.add(this),this.__wasAddedToManager=!0)
},__init:function(){
var b=this,c=this.settings,d={

},e;
jukebox.Manager&&void 0!==jukebox.Manager.features&&(d=jukebox.Manager.features);
if(!0===d.html5audio){
this.context=new Audio;
this.context.src=this.resource;
if(null===this.origin){
var f=function(c){
b.__addToManager(c)
};

this.context.addEventListener("canplaythrough",f,!0);
window.setTimeout(function(){
b.context.removeEventListener("canplaythrough",f,!0);
f("timeout")
},c.timeout)
}this.context.autobuffer=!0;
this.context.preload=!0;
for(e in this.HTML5API)this[e]=this.HTML5API[e];
1<d.channels?!0===c.autoplay?this.context.autoplay=!0:void 0!==c.spritemap[c.autoplay]&&this.play(c.autoplay):1===d.channels&&void 0!==c.spritemap[c.autoplay]&&(this.backgroundMusic=c.spritemap[c.autoplay],this.backgroundMusic.started=Date.now?
Date.now():+new Date,this.play(c.autoplay));
1==d.channels&&!0!==c.canPlayBackground&&(window.addEventListener("pagehide",function(){
null!==b.isPlaying&&(b.pause(),b.__wasAutoPaused=!0)
}),window.addEventListener("pageshow",function(){
b.__wasAutoPaused&&(b.resume(),delete b._wasAutoPaused)
}))
}else if(!0===d.flashaudio){
for(e in this.FLASHAPI)this[e]=this.FLASHAPI[e];
d=["id=jukebox-flashstream-"+this.id,"autoplay="+c.autoplay,"file="+window.encodeURIComponent(this.resource)];
this.__initFlashContext(d);

!0===c.autoplay?this.play(0):c.spritemap[c.autoplay]&&this.play(c.autoplay)
}else throw"Your Browser does not support Flash Audio or HTML5 Audio.";

},__initFlashContext:function(b){
var c,d=this.settings.flashMediaElement,e,f={
flashvars:b.join("&"),quality:"high",bgcolor:"#000000",wmode:"transparent",allowscriptaccess:"always",allowfullscreen:"true"
};
if(navigator.userAgent.match(/MSIE/)){
c=document.createElement("div");
document.getElementsByTagName("body")[0].appendChild(c);
var g=document.createElement("object");

g.id="jukebox-flashstream-"+this.id;
g.setAttribute("type","application/x-shockwave-flash");
g.setAttribute("classid","clsid:d27cdb6e-ae6d-11cf-96b8-444553540000");
g.setAttribute("width","0");
g.setAttribute("height","0");
f.movie=d+"?x="+(Date.now?Date.now():+new Date);
f.flashvars=b.join("&amp;
");
for(e in f)b=document.createElement("param"),b.setAttribute("name",e),b.setAttribute("value",f[e]),g.appendChild(b);
c.outerHTML=g.outerHTML;
this.context=document.getElementById("jukebox-flashstream-"+this.id)
}else{
c=
document.createElement("embed");
c.id="jukebox-flashstream-"+this.id;
c.setAttribute("type","application/x-shockwave-flash");
c.setAttribute("width","100");
c.setAttribute("height","100");
f.play=!1;
f.loop=!1;
f.src=d+"?x="+(Date.now?Date.now():+new Date);
for(e in f)c.setAttribute(e,f[e]);
document.getElementsByTagName("body")[0].appendChild(c);
this.context=c
}
},backgroundHackForiOS:function(){
if(void 0!==this.backgroundMusic){
var b=Date.now?Date.now():+new Date;
void 0===this.backgroundMusic.started?(this.backgroundMusic.started=
b,this.setCurrentTime(this.backgroundMusic.start)):(this.backgroundMusic.lastPointer=(b-this.backgroundMusic.started)/1E3%(this.backgroundMusic.end-this.backgroundMusic.start)+this.backgroundMusic.start,this.play(this.backgroundMusic.lastPointer))
}
},play:function(b,c){
if(null!==this.isPlaying&&!0!==c)void 0!==jukebox.Manager&&jukebox.Manager.addToQueue(b,this.id);
else{
var d=this.settings.spritemap,e;
if(void 0!==d[b])e=d[b].start;
else if("number"===typeof b){
e=b;
for(var f in d)if(e>=d[f].start&&e<=
d[f].end){
b=f;
break
}
}void 0!==e&&"[object Object]"===Object.prototype.toString.call(d[b])&&(this.isPlaying=this.settings.spritemap[b],this.context.play&&this.context.play(),this.wasReady=this.setCurrentTime(e))
}
},stop:function(){
this.__lastPosition=0;
this.isPlaying=null;
this.backgroundMusic?this.backgroundHackForiOS():this.context.pause();
return!0
},pause:function(){
this.isPlaying=null;
this.__lastPosition=this.getCurrentTime();
this.context.pause();
return this.__lastPosition
},resume:function(b){
b="number"===
typeof b?b:this.__lastPosition;
if(null!==b)return this.play(b),this.__lastPosition=null,!0;
this.context.play();
return!1
},HTML5API:{
getVolume:function(){
return this.context.volume||1
},setVolume:function(b){
this.context.volume=b;
return 1E-4>Math.abs(this.context.volume-b)?!0:!1
},getCurrentTime:function(){
return this.context.currentTime||0
},setCurrentTime:function(b){
try{
return this.context.currentTime=b,!0
}catch(c){
return!1
}
}
},FLASHAPI:{
getVolume:function(){
return this.context&&"function"===typeof this.context.getVolume?
this.context.getVolume():1
},setVolume:function(b){
return this.context&&"function"===typeof this.context.setVolume?(this.context.setVolume(b),!0):!1
},getCurrentTime:function(){
return this.context&&"function"===typeof this.context.getCurrentTime?this.context.getCurrentTime():0
},setCurrentTime:function(b){
return this.context&&"function"===typeof this.context.setCurrentTime?this.context.setCurrentTime(b):!1
}
}
};

if(void 0===this.jukebox)throw"jukebox.Manager requires jukebox.Player (Player.js) to run properly.";

jukebox.Manager=function(b){
this.features={

};
this.codecs={

};
this.__players={

};
this.__playersLength=0;
this.__clones={

};
this.__queue=[];
this.settings={

};
for(var c in this.defaults)this.settings[c]=this.defaults[c];
if("[object Object]"===Object.prototype.toString.call(b))for(var d in b)this.settings[d]=b[d];
this.__detectFeatures();
jukebox.Manager.__initialized=!1===this.settings.useGameLoop?window.setInterval(function(){
jukebox.Manager.loop()
},20):!0
};

jukebox.Manager.prototype={
defaults:{
useFlash:!1,useGameLoop:!1
},__detectFeatures:function(){
var b=window.Audio&&new Audio;
if(b&&b.canPlayType&&!1===this.settings.useFlash){
for(var c=[{
e:"3gp",m:["audio/3gpp","audio/amr"]
},{
e:"aac",m:["audio/aac","audio/aacp"]
},{
e:"amr",m:["audio/amr","audio/3gpp"]
},{
e:"caf",m:["audio/IMA-ADPCM","audio/x-adpcm",'audio/x-aiff;
 codecs="IMA-ADPCM, ADPCM"']
},{
e:"m4a",m:'audio/mp4{
audio/mp4;
 codecs="mp4a.40.2,avc1.42E01E"{
audio/mpeg4{
audio/mpeg4-generic{
audio/mp4a-latm{
audio/MP4A-LATM{
audio/x-m4a'.split("{
")
},
{
e:"mp3",m:["audio/mp3","audio/mpeg",'audio/mpeg;
 codecs="mp3"',"audio/MPA","audio/mpa-robust"]
},{
e:"mpga",m:["audio/MPA","audio/mpa-robust","audio/mpeg","video/mpeg"]
},{
e:"mp4",m:["audio/mp4","video/mp4"]
},{
e:"ogg",m:["application/ogg","audio/ogg",'audio/ogg;
 codecs="theora, vorbis"',"video/ogg",'video/ogg;
 codecs="theora, vorbis"']
},{
e:"wav",m:["audio/wave","audio/wav",'audio/wav;
 codecs="1"',"audio/x-wav","audio/x-pn-wav"]
},{
e:"webm",m:["audio/webm",'audio/webm;
 codecs="vorbis"',"video/webm"]
}],
d,e,f=0,g=c.length;
f<g;
f++)if(e=c[f].e,c[f].m.length&&"object"===typeof c[f].m)for(var l=0,p=c[f].m.length;
l<p;
l++)if(d=c[f].m[l],""!==b.canPlayType(d)){
this.codecs[e]=d;
break
}else this.codecs[e]||(this.codecs[e]=!1);
this.features.html5audio=!(!this.codecs.mp3&&!this.codecs.ogg&&!this.codecs.webm&&!this.codecs.wav);
this.features.channels=8;
b.volume=0.1337;
this.features.volume=!!(1E-4>Math.abs(b.volume-0.1337));
navigator.userAgent.match(/iPhone|iPod|iPad/i)&&(this.features.channels=1)
}this.features.flashaudio=
!!navigator.mimeTypes["application/x-shockwave-flash"]||!!navigator.plugins["Shockwave Flash"]||!1;
if(window.ActiveXObject)try{
new ActiveXObject("ShockwaveFlash.ShockwaveFlash.10"),this.features.flashaudio=!0
}catch(j){

}!0===this.settings.useFlash&&(this.features.flashaudio=!0);
!0===this.features.flashaudio&&!this.features.html5audio&&(this.codecs.mp3="audio/mp3",this.codecs.mpga="audio/mpeg",this.codecs.mp4="audio/mp4",this.codecs.m4a="audio/mp4",this.codecs["3gp"]="audio/3gpp",this.codecs.amr="audio/amr",
this.features.volume=!0,this.features.channels=1)
},__getPlayerById:function(b){
return this.__players&&void 0!==this.__players[b]?this.__players[b]:null
},__getClone:function(b,c){
for(var d in this.__clones){
var e=this.__clones[d];
if(null===e.isPlaying&&e.origin===b)return e
}if("[object Object]"===Object.prototype.toString.call(c)){
d={

};
for(var f in c)d[f]=c[f];
d.autoplay=!1;
f=new jukebox.Player(d,b);
f.isClone=!0;
f.wasReady=!1;
return this.__clones[f.id]=f
}return null
},loop:function(){
if(0!==this.__playersLength)if(this.__queue.length&&
this.__playersLength<this.features.channels){
var b=this.__queue[0],c=this.__getPlayerById(b.origin);
if(null!==c){
var d=this.__getClone(b.origin,c.settings);
null!==d&&(!0===this.features.volume&&(c=this.__players[b.origin])&&d.setVolume(c.getVolume()),this.add(d),d.play(b.pointer,!0))
}this.__queue.splice(0,1)
}else for(d in this.__queue.length&&1===this.features.channels&&(b=this.__queue[0],c=this.__getPlayerById(b.origin),null!==c&&c.play(b.pointer,!0),this.__queue.splice(0,1)),this.__players)b=this.__players[d],
c=b.getCurrentTime()||0,b.isPlaying&&!1===b.wasReady?b.wasReady=b.setCurrentTime(b.isPlaying.start):b.isPlaying&&!0===b.wasReady?c>b.isPlaying.end&&(!0===b.isPlaying.loop?b.play(b.isPlaying.start,!0):b.stop()):b.isClone&&null===b.isPlaying?this.remove(b):void 0!==b.backgroundMusic&&null===b.isPlaying&&c>b.backgroundMusic.end&&b.backgroundHackForiOS()
},getPlayableResource:function(b){
"[object Array]"!==Object.prototype.toString.call(b)&&(b=[b]);
for(var c=0,d=b.length;
c<d;
c++){
var e=b[c],f=e.match(/\.([^\.]*)$/)[1];

if(f&&this.codecs[f])return e
}return null
},add:function(b){
return b instanceof jukebox.Player&&void 0===this.__players[b.id]?(this.__playersLength++,this.__players[b.id]=b,!0):!1
},remove:function(b){
return b instanceof jukebox.Player&&void 0!==this.__players[b.id]?(this.__playersLength--,delete this.__players[b.id],!0):!1
},addToQueue:function(b,c){
return("string"===typeof b||"number"===typeof b)&&void 0!==this.__players[c]?(this.__queue.push({
pointer:b,origin:c
}),!0):!1
}
};

(function(){
var b=function(){
this.init()
};
b.prototype={
init:function(){
var b=this||c;
b._counter=1E3;
b._html5AudioPool=[];
b.html5PoolSize=10;
b._codecs={

};
b._howls=[];
b._muted=!1;
b._volume=1;
b._canPlayEvent="canplaythrough";
b._navigator="undefined"!==typeof window&&window.navigator?window.navigator:null;
b.masterGain=null;
b.noAudio=!1;
b.usingWebAudio=!0;
b.autoSuspend=!1;
b.ctx=null;
b.autoUnlock=!0;
b._setup();
return b
},volume:function(b){
var d=this||c;
b=parseFloat(b);
d.ctx||p();
if("undefined"!==typeof b&&
0<=b&&1>=b){
d._volume=b;
if(d._muted)return d;
d.usingWebAudio&&d.masterGain.gain.setValueAtTime(b,c.ctx.currentTime);
for(var e=0;
e<d._howls.length;
e++)if(!d._howls[e]._webAudio)for(var f=d._howls[e]._getSoundIds(),g=0;
g<f.length;
g++){
var l=d._howls[e]._soundById(f[g]);
l&&l._node&&(l._node.volume=l._volume*b)
}return d
}return d._volume
},mute:function(b){
var d=this||c;
d.ctx||p();
d._muted=b;
d.usingWebAudio&&d.masterGain.gain.setValueAtTime(b?0:d._volume,c.ctx.currentTime);
for(var e=0;
e<d._howls.length;
e++)if(!d._howls[e]._webAudio)for(var f=
d._howls[e]._getSoundIds(),g=0;
g<f.length;
g++){
var l=d._howls[e]._soundById(f[g]);
l&&l._node&&(l._node.muted=b?!0:l._muted)
}return d
},stop:function(){
for(var b=this||c,d=0;
d<b._howls.length;
d++)b._howls[d].stop();
return b
},unload:function(){
for(var b=this||c,d=b._howls.length-1;
0<=d;
d--)b._howls[d].unload();
b.usingWebAudio&&b.ctx&&"undefined"!==typeof b.ctx.close&&(b.ctx.close(),b.ctx=null,p());
return b
},codecs:function(b){
return(this||c)._codecs[b.replace(/^x-/,"")]
},_setup:function(){
var b=this||
c;
b.state=b.ctx?b.ctx.state||"suspended":"suspended";
b._autoSuspend();
if(!b.usingWebAudio)if("undefined"!==typeof Audio)try{
var d=new Audio;
"undefined"===typeof d.oncanplaythrough&&(b._canPlayEvent="canplay")
}catch(e){
b.noAudio=!0
}else b.noAudio=!0;
try{
d=new Audio,d.muted&&(b.noAudio=!0)
}catch(f){

}b.noAudio||b._setupCodecs();
return b
},_setupCodecs:function(){
var b=this||c,d=null;
try{
d="undefined"!==typeof Audio?new Audio:null
}catch(e){
return b
}if(!d||"function"!==typeof d.canPlayType)return b;
var f=
d.canPlayType("audio/mpeg;
").replace(/^no$/,""),g=b._navigator&&b._navigator.userAgent.match(/OPR\/([0-6].)/g),g=g&&33>parseInt(g[0].split("/")[1],10);
b._codecs={
mp3:!(g||!f&&!d.canPlayType("audio/mp3;
").replace(/^no$/,"")),mpeg:!!f,opus:!!d.canPlayType('audio/ogg;
 codecs="opus"').replace(/^no$/,""),ogg:!!d.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),oga:!!d.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),wav:!!d.canPlayType('audio/wav;
 codecs="1"').replace(/^no$/,""),
aac:!!d.canPlayType("audio/aac;
").replace(/^no$/,""),caf:!!d.canPlayType("audio/x-caf;
").replace(/^no$/,""),m4a:!!(d.canPlayType("audio/x-m4a;
")||d.canPlayType("audio/m4a;
")||d.canPlayType("audio/aac;
")).replace(/^no$/,""),m4b:!!(d.canPlayType("audio/x-m4b;
")||d.canPlayType("audio/m4b;
")||d.canPlayType("audio/aac;
")).replace(/^no$/,""),mp4:!!(d.canPlayType("audio/x-mp4;
")||d.canPlayType("audio/mp4;
")||d.canPlayType("audio/aac;
")).replace(/^no$/,""),weba:!!d.canPlayType('audio/webm;
 codecs="vorbis"').replace(/^no$/,
""),webm:!!d.canPlayType('audio/webm;
 codecs="vorbis"').replace(/^no$/,""),dolby:!!d.canPlayType('audio/mp4;
 codecs="ec-3"').replace(/^no$/,""),flac:!!(d.canPlayType("audio/x-flac;
")||d.canPlayType("audio/flac;
")).replace(/^no$/,"")
};
return b
},_unlockAudio:function(){
var b=this||c;
if(!b._audioUnlocked&&b.ctx){
b._audioUnlocked=!1;
b.autoUnlock=!1;
!b._mobileUnloaded&&44100!==b.ctx.sampleRate&&(b._mobileUnloaded=!0,b.unload());
b._scratchBuffer=b.ctx.createBuffer(1,1,22050);
var d=function(){
for(;
b._html5AudioPool.length<
b.html5PoolSize;
)try{
var c=new Audio;
c._unlocked=!0;
b._releaseHtml5Audio(c)
}catch(e){
b.noAudio=!0;
break
}for(c=0;
c<b._howls.length;
c++)if(!b._howls[c]._webAudio)for(var f=b._howls[c]._getSoundIds(),g=0;
g<f.length;
g++){
var l=b._howls[c]._soundById(f[g]);
l&&l._node&&!l._node._unlocked&&(l._node._unlocked=!0,l._node.load())
}b._autoResume();
var p=b.ctx.createBufferSource();
p.buffer=b._scratchBuffer;
p.connect(b.ctx.destination);
"undefined"===typeof p.start?p.noteOn(0):p.start(0);
"function"===typeof b.ctx.resume&&
b.ctx.resume();
p.onended=function(){
p.disconnect(0);
b._audioUnlocked=!0;
document.removeEventListener("touchstart",d,!0);
document.removeEventListener("touchend",d,!0);
document.removeEventListener("click",d,!0);
for(var c=0;
c<b._howls.length;
c++)b._howls[c]._emit("unlock")
}
};
document.addEventListener("touchstart",d,!0);
document.addEventListener("touchend",d,!0);
document.addEventListener("click",d,!0);
return b
}
},_obtainHtml5Audio:function(){
var b=this||c;
if(b._html5AudioPool.length)return b._html5AudioPool.pop();

(b=(new Audio).play())&&"undefined"!==typeof Promise&&(b instanceof Promise||"function"===typeof b.then)&&b.catch(function(){
console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.")
});
return new Audio
},_releaseHtml5Audio:function(b){
var d=this||c;
b._unlocked&&d._html5AudioPool.push(b);
return d
},_autoSuspend:function(){
var b=this;
if(b.autoSuspend&&b.ctx&&"undefined"!==typeof b.ctx.suspend&&c.usingWebAudio){
for(var d=0;
d<b._howls.length;
d++)if(b._howls[d]._webAudio)for(var e=
0;
e<b._howls[d]._sounds.length;
e++)if(!b._howls[d]._sounds[e]._paused)return b;
b._suspendTimer&&clearTimeout(b._suspendTimer);
b._suspendTimer=setTimeout(function(){
if(b.autoSuspend){
b._suspendTimer=null;
b.state="suspending";
var c=function(){
b.state="suspended";
b._resumeAfterSuspend&&(delete b._resumeAfterSuspend,b._autoResume())
};
b.ctx.suspend().then(c,c)
}
},3E4);
return b
}
},_autoResume:function(){
var b=this;
if(b.ctx&&"undefined"!==typeof b.ctx.resume&&c.usingWebAudio)return"running"===b.state&&"interrupted"!==
b.ctx.state&&b._suspendTimer?(clearTimeout(b._suspendTimer),b._suspendTimer=null):"suspended"===b.state||"running"===b.state&&"interrupted"===b.ctx.state?(b.ctx.resume().then(function(){
b.state="running";
for(var c=0;
c<b._howls.length;
c++)b._howls[c]._emit("resume")
}),b._suspendTimer&&(clearTimeout(b._suspendTimer),b._suspendTimer=null)):"suspending"===b.state&&(b._resumeAfterSuspend=!0),b
}
};
var c=new b,d=function(b){
!b.src||0===b.src.length?console.error("An array of source files must be passed with any new Howl."):
this.init(b)
};
d.prototype={
init:function(b){
var d=this;
c.ctx||p();
d._autoplay=b.autoplay||!1;
d._format="string"!==typeof b.format?b.format:[b.format];
d._html5=b.html5||!1;
d._muted=b.mute||!1;
d._loop=b.loop||!1;
d._pool=b.pool||5;
d._preload="boolean"===typeof b.preload||"metadata"===b.preload?b.preload:!0;
d._rate=b.rate||1;
d._sprite=b.sprite||{

};
d._src="string"!==typeof b.src?b.src:[b.src];
d._volume=void 0!==b.volume?b.volume:1;
d._xhr={
method:b.xhr&&b.xhr.method?b.xhr.method:"GET",headers:b.xhr&&b.xhr.headers?
b.xhr.headers:null,withCredentials:b.xhr&&b.xhr.withCredentials?b.xhr.withCredentials:!1
};
d._duration=0;
d._state="unloaded";
d._sounds=[];
d._endTimers={

};
d._queue=[];
d._playLock=!1;
d._onend=b.onend?[{
fn:b.onend
}]:[];
d._onfade=b.onfade?[{
fn:b.onfade
}]:[];
d._onload=b.onload?[{
fn:b.onload
}]:[];
d._onloaderror=b.onloaderror?[{
fn:b.onloaderror
}]:[];
d._onplayerror=b.onplayerror?[{
fn:b.onplayerror
}]:[];
d._onpause=b.onpause?[{
fn:b.onpause
}]:[];
d._onplay=b.onplay?[{
fn:b.onplay
}]:[];
d._onstop=b.onstop?[{
fn:b.onstop
}]:
[];
d._onmute=b.onmute?[{
fn:b.onmute
}]:[];
d._onvolume=b.onvolume?[{
fn:b.onvolume
}]:[];
d._onrate=b.onrate?[{
fn:b.onrate
}]:[];
d._onseek=b.onseek?[{
fn:b.onseek
}]:[];
d._onunlock=b.onunlock?[{
fn:b.onunlock
}]:[];
d._onresume=[];
d._webAudio=c.usingWebAudio&&!d._html5;
"undefined"!==typeof c.ctx&&c.ctx&&c.autoUnlock&&c._unlockAudio();
c._howls.push(d);
d._autoplay&&d._queue.push({
event:"play",action:function(){
d.play()
}
});
d._preload&&"none"!==d._preload&&d.load();
return d
},load:function(){
var b=null;
if(c.noAudio)this._emit("loaderror",
null,"No audio support.");
else{
"string"===typeof this._src&&(this._src=[this._src]);
for(var d=0;
d<this._src.length;
d++){
var q,r;
if(this._format&&this._format[d])q=this._format[d];
else{
r=this._src[d];
if("string"!==typeof r){
this._emit("loaderror",null,"Non-string found in selected audio sources - ignoring.");
continue
}(q=/^data:audio\/([^;
,]+);
/i.exec(r))||(q=/\.([^.]+)$/.exec(r.split("?",1)[0]));
q&&(q=q[1].toLowerCase())
}q||console.warn('No file extension was found. Consider using the "format" property or specify an extension.');

if(q&&c.codecs(q)){
b=this._src[d];
break
}
}if(b){
this._src=b;
this._state="loading";
"https:"===window.location.protocol&&"http:"===b.slice(0,5)&&(this._html5=!0,this._webAudio=!1);
new e(this);
if(this._webAudio){
var p=this,u=p._src;
if(f[u])p._duration=f[u].duration,l(p);
else if(/^data:[^;
]+;
base64,/.test(u)){
b=atob(u.split(",")[1]);
d=new Uint8Array(b.length);
for(q=0;
q<b.length;
++q)d[q]=b.charCodeAt(q);
g(d.buffer,p)
}else{
var t=new XMLHttpRequest;
t.open(p._xhr.method,u,!0);
t.withCredentials=p._xhr.withCredentials;

t.responseType="arraybuffer";
p._xhr.headers&&Object.keys(p._xhr.headers).forEach(function(b){
t.setRequestHeader(b,p._xhr.headers[b])
});
t.onload=function(){
var b=(t.status+"")[0];
"0"!==b&&"2"!==b&&"3"!==b?p._emit("loaderror",null,"Failed loading audio file with status: "+t.status+"."):g(t.response,p)
};
t.onerror=function(){
p._webAudio&&(p._html5=!0,p._webAudio=!1,p._sounds=[],delete f[u],p.load())
};
try{
t.send()
}catch(y){
t.onerror()
}
}
}return this
}this._emit("loaderror",null,"No codec support for selected audio sources.")
}
},
play:function(b,d){
var e=this,f=null;
if("number"===typeof b)f=b,b=null;
else{
if("string"===typeof b&&"loaded"===e._state&&!e._sprite[b])return null;
if("undefined"===typeof b&&(b="__default",!e._playLock)){
for(var g=0,l=0;
l<e._sounds.length;
l++)e._sounds[l]._paused&&!e._sounds[l]._ended&&(g++,f=e._sounds[l]._id);
1===g?b=null:f=null
}
}var p=f?e._soundById(f):e._inactiveSound();
if(!p)return null;
f&&!b&&(b=p._sprite||"__default");
if("loaded"!==e._state){
p._sprite=b;
p._ended=!1;
var y=p._id;
e._queue.push({
event:"play",
action:function(){
e.play(y)
}
});
return y
}if(f&&!p._paused)return d||e._loadQueue("play"),p._id;
e._webAudio&&c._autoResume();
var B=Math.max(0,0<p._seek?p._seek:e._sprite[b][0]/1E3),F=Math.max(0,(e._sprite[b][0]+e._sprite[b][1])/1E3-B),H=1E3*F/Math.abs(p._rate),x=e._sprite[b][0]/1E3,D=(e._sprite[b][0]+e._sprite[b][1])/1E3;
p._sprite=b;
p._ended=!1;
var ta=function(){
p._paused=!1;
p._seek=B;
p._start=x;
p._stop=D;
p._loop=!(!p._loop&&!e._sprite[b][2])
};
if(B>=D)e._ended(p);
else{
var G=p._node;
if(e._webAudio)f=
function(){
e._playLock=!1;
ta();
e._refreshBuffer(p);
G.gain.setValueAtTime(p._muted||e._muted?0:p._volume,c.ctx.currentTime);
p._playStart=c.ctx.currentTime;
"undefined"===typeof G.bufferSource.start?p._loop?G.bufferSource.noteGrainOn(0,B,86400):G.bufferSource.noteGrainOn(0,B,F):p._loop?G.bufferSource.start(0,B,86400):G.bufferSource.start(0,B,F);
Infinity!==H&&(e._endTimers[p._id]=setTimeout(e._ended.bind(e,p),H));
d||setTimeout(function(){
e._emit("play",p._id);
e._loadQueue()
},0)
},"running"===c.state&&
"interrupted"!==c.ctx.state?f():(e._playLock=!0,e.once("resume",f),e._clearTimer(p._id));
else{
var Sa=function(){
G.currentTime=B;
G.muted=p._muted||e._muted||c._muted||G.muted;
G.volume=p._volume*c.volume();
G.playbackRate=p._rate;
try{
var f=G.play();
f&&"undefined"!==typeof Promise&&(f instanceof Promise||"function"===typeof f.then)?(e._playLock=!0,ta(),f.then(function(){
e._playLock=!1;
G._unlocked=!0;
d||(e._emit("play",p._id),e._loadQueue())
}).catch(function(){
e._playLock=!1;
e._emit("playerror",p._id,
"Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
p._ended=!0;
p._paused=!0
})):d||(e._playLock=!1,ta(),e._emit("play",p._id),e._loadQueue());
G.playbackRate=p._rate;
G.paused?e._emit("playerror",p._id,"Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."):"__default"!==b||p._loop?e._endTimers[p._id]=setTimeout(e._ended.bind(e,
p),H):(e._endTimers[p._id]=function(){
e._ended(p);
G.removeEventListener("ended",e._endTimers[p._id],!1)
},G.addEventListener("ended",e._endTimers[p._id],!1))
}catch(g){
e._emit("playerror",p._id,g)
}
};
"data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA"===G.src&&(G.src=e._src,G.load());
f=window&&window.ejecta||!G.readyState&&c._navigator.isCocoonJS;
if(3<=G.readyState||f)Sa();
else{
e._playLock=!0;
var W=function(){
Sa();
G.removeEventListener(c._canPlayEvent,W,!1)
};
G.addEventListener(c._canPlayEvent,
W,!1);
e._clearTimer(p._id)
}
}return p._id
}
},pause:function(b,c){
var d=this;
if("loaded"!==d._state||d._playLock)return d._queue.push({
event:"pause",action:function(){
d.pause(b)
}
}),d;
for(var e=d._getSoundIds(b),f=0;
f<e.length;
f++){
d._clearTimer(e[f]);
var g=d._soundById(e[f]);
if(g&&!g._paused&&(g._seek=d.seek(e[f]),g._rateSeek=0,g._paused=!0,d._stopFade(e[f]),g._node))if(d._webAudio){
if(!g._node.bufferSource)continue;
"undefined"===typeof g._node.bufferSource.stop?g._node.bufferSource.noteOff(0):g._node.bufferSource.stop(0);

d._cleanBuffer(g._node)
}else(!isNaN(g._node.duration)||Infinity===g._node.duration)&&g._node.pause();
c||d._emit("pause",g?g._id:null)
}return d
},stop:function(b,c){
var d=this;
if("loaded"!==d._state||d._playLock)return d._queue.push({
event:"stop",action:function(){
d.stop(b)
}
}),d;
for(var e=d._getSoundIds(b),f=0;
f<e.length;
f++){
d._clearTimer(e[f]);
var g=d._soundById(e[f]);
if(g){
g._seek=g._start||0;
g._rateSeek=0;
g._paused=!0;
g._ended=!0;
d._stopFade(e[f]);
if(g._node)if(d._webAudio)g._node.bufferSource&&
("undefined"===typeof g._node.bufferSource.stop?g._node.bufferSource.noteOff(0):g._node.bufferSource.stop(0),d._cleanBuffer(g._node));
else if(!isNaN(g._node.duration)||Infinity===g._node.duration)g._node.currentTime=g._start||0,g._node.pause(),Infinity===g._node.duration&&d._clearSound(g._node);
c||d._emit("stop",g._id)
}
}return d
},mute:function(b,d){
var e=this;
if("loaded"!==e._state||e._playLock)return e._queue.push({
event:"mute",action:function(){
e.mute(b,d)
}
}),e;
if("undefined"===typeof d)if("boolean"===
typeof b)e._muted=b;
else return e._muted;
for(var f=e._getSoundIds(d),g=0;
g<f.length;
g++){
var l=e._soundById(f[g]);
l&&(l._muted=b,l._interval&&e._stopFade(l._id),e._webAudio&&l._node?l._node.gain.setValueAtTime(b?0:l._volume,c.ctx.currentTime):l._node&&(l._node.muted=c._muted?!0:b),e._emit("mute",l._id))
}return e
},volume:function(){
var b=this,d=arguments,e,f;
if(0===d.length)return b._volume;
1===d.length||2===d.length&&"undefined"===typeof d[1]?0<=b._getSoundIds().indexOf(d[0])?f=parseInt(d[0],10):
e=parseFloat(d[0]):2<=d.length&&(e=parseFloat(d[0]),f=parseInt(d[1],10));
var g;
if("undefined"!==typeof e&&0<=e&&1>=e){
if("loaded"!==b._state||b._playLock)return b._queue.push({
event:"volume",action:function(){
b.volume.apply(b,d)
}
}),b;
"undefined"===typeof f&&(b._volume=e);
f=b._getSoundIds(f);
for(var l=0;
l<f.length;
l++)if(g=b._soundById(f[l]))g._volume=e,d[2]||b._stopFade(f[l]),b._webAudio&&g._node&&!g._muted?g._node.gain.setValueAtTime(e,c.ctx.currentTime):g._node&&!g._muted&&(g._node.volume=e*c.volume()),
b._emit("volume",g._id)
}else return(g=f?b._soundById(f):b._sounds[0])?g._volume:0;
return b
},fade:function(b,d,e,f){
var g=this;
if("loaded"!==g._state||g._playLock)return g._queue.push({
event:"fade",action:function(){
g.fade(b,d,e,f)
}
}),g;
b=Math.min(Math.max(0,parseFloat(b)),1);
d=Math.min(Math.max(0,parseFloat(d)),1);
e=parseFloat(e);
g.volume(b,f);
for(var l=g._getSoundIds(f),p=0;
p<l.length;
p++){
var y=g._soundById(l[p]);
if(y){
f||g._stopFade(l[p]);
if(g._webAudio&&!y._muted){
var B=c.ctx.currentTime,F=B+
e/1E3;
y._volume=b;
y._node.gain.setValueAtTime(b,B);
y._node.gain.linearRampToValueAtTime(d,F)
}g._startFadeInterval(y,b,d,e,l[p],"undefined"===typeof f)
}
}return g
},_startFadeInterval:function(b,c,d,e,f,g){
var l=this,p=c,B=d-c;
f=Math.abs(B/0.01);
f=Math.max(4,0<f?e/f:e);
var F=Date.now();
b._fadeTo=d;
b._interval=setInterval(function(){
var f=(Date.now()-F)/e;
F=Date.now();
p+=B*f;
p=0>B?Math.max(d,p):Math.min(d,p);
p=Math.round(100*p)/100;
l._webAudio?b._volume=p:l.volume(p,b._id,!0);
g&&(l._volume=p);
if(d<c&&
p<=d||d>c&&p>=d)clearInterval(b._interval),b._interval=null,b._fadeTo=null,l.volume(d,b._id),l._emit("fade",b._id)
},f)
},_stopFade:function(b){
var d=this._soundById(b);
d&&d._interval&&(this._webAudio&&d._node.gain.cancelScheduledValues(c.ctx.currentTime),clearInterval(d._interval),d._interval=null,this.volume(d._fadeTo,b),d._fadeTo=null,this._emit("fade",b));
return this
},loop:function(){
var b=arguments,c,d;
if(0===b.length)return this._loop;
if(1===b.length)if("boolean"===typeof b[0])this._loop=c=b[0];

else return(b=this._soundById(parseInt(b[0],10)))?b._loop:!1;
else 2===b.length&&(c=b[0],d=parseInt(b[1],10));
d=this._getSoundIds(d);
for(var e=0;
e<d.length;
e++)if(b=this._soundById(d[e]))if(b._loop=c,this._webAudio&&b._node&&b._node.bufferSource&&(b._node.bufferSource.loop=c))b._node.bufferSource.loopStart=b._start||0,b._node.bufferSource.loopEnd=b._stop;
return this
},rate:function(){
var b=this,d=arguments,e,f;
0===d.length?f=b._sounds[0]._id:1===d.length?0<=b._getSoundIds().indexOf(d[0])?f=parseInt(d[0],
10):e=parseFloat(d[0]):2===d.length&&(e=parseFloat(d[0]),f=parseInt(d[1],10));
var g;
if("number"===typeof e){
if("loaded"!==b._state||b._playLock)return b._queue.push({
event:"rate",action:function(){
b.rate.apply(b,d)
}
}),b;
"undefined"===typeof f&&(b._rate=e);
f=b._getSoundIds(f);
for(var l=0;
l<f.length;
l++)if(g=b._soundById(f[l])){
b.playing(f[l])&&(g._rateSeek=b.seek(f[l]),g._playStart=b._webAudio?c.ctx.currentTime:g._playStart);
g._rate=e;
b._webAudio&&g._node&&g._node.bufferSource?g._node.bufferSource.playbackRate.setValueAtTime(e,
c.ctx.currentTime):g._node&&(g._node.playbackRate=e);
var p=b.seek(f[l]),p=1E3*((b._sprite[g._sprite][0]+b._sprite[g._sprite][1])/1E3-p)/Math.abs(g._rate);
if(b._endTimers[f[l]]||!g._paused)b._clearTimer(f[l]),b._endTimers[f[l]]=setTimeout(b._ended.bind(b,g),p);
b._emit("rate",g._id)
}
}else return(g=b._soundById(f))?g._rate:b._rate;
return b
},seek:function(){
var b=this,d=arguments,e,f;
0===d.length?f=b._sounds[0]._id:1===d.length?0<=b._getSoundIds().indexOf(d[0])?f=parseInt(d[0],10):b._sounds.length&&(f=
b._sounds[0]._id,e=parseFloat(d[0])):2===d.length&&(e=parseFloat(d[0]),f=parseInt(d[1],10));
if("undefined"===typeof f)return b;
if("loaded"!==b._state||b._playLock)return b._queue.push({
event:"seek",action:function(){
b.seek.apply(b,d)
}
}),b;
var g=b._soundById(f);
if(g)if("number"===typeof e&&0<=e){
var l=b.playing(f);
l&&b.pause(f,!0);
g._seek=e;
g._ended=!1;
b._clearTimer(f);
!b._webAudio&&g._node&&!isNaN(g._node.duration)&&(g._node.currentTime=e);
var p=function(){
b._emit("seek",f);
l&&b.play(f,!0)
};
if(l&&
!b._webAudio){
var y=function(){
b._playLock?setTimeout(y,0):p()
};
setTimeout(y,0)
}else p()
}else return b._webAudio?(e=b.playing(f)?c.ctx.currentTime-g._playStart:0,g._seek+((g._rateSeek?g._rateSeek-g._seek:0)+e*Math.abs(g._rate))):g._node.currentTime;
return b
},playing:function(b){
if("number"===typeof b)return(b=this._soundById(b))?!b._paused:!1;
for(b=0;
b<this._sounds.length;
b++)if(!this._sounds[b]._paused)return!0;
return!1
},duration:function(b){
var c=this._duration;
(b=this._soundById(b))&&(c=this._sprite[b._sprite][1]/
1E3);
return c
},state:function(){
return this._state
},unload:function(){
for(var b=this._sounds,d=0;
d<b.length;
d++)b[d]._paused||this.stop(b[d]._id),this._webAudio||(this._clearSound(b[d]._node),b[d]._node.removeEventListener("error",b[d]._errorFn,!1),b[d]._node.removeEventListener(c._canPlayEvent,b[d]._loadFn,!1),c._releaseHtml5Audio(b[d]._node)),delete b[d]._node,this._clearTimer(b[d]._id);
d=c._howls.indexOf(this);
0<=d&&c._howls.splice(d,1);
b=!0;
for(d=0;
d<c._howls.length;
d++)if(c._howls[d]._src===
this._src||0<=this._src.indexOf(c._howls[d]._src)){
b=!1;
break
}f&&b&&delete f[this._src];
c.noAudio=!1;
this._state="unloaded";
this._sounds=[];
return null
},on:function(b,c,d,e){
b=this["_on"+b];
"function"===typeof c&&b.push(e?{
id:d,fn:c,once:e
}:{
id:d,fn:c
});
return this
},off:function(b,c,d){
var e=this["_on"+b],f=0;
"number"===typeof c&&(d=c,c=null);
if(c||d)for(f=0;
f<e.length;
f++){
if(b=d===e[f].id,c===e[f].fn&&b||!c&&b){
e.splice(f,1);
break
}
}else if(b)this["_on"+b]=[];
else{
c=Object.keys(this);
for(f=0;
f<c.length;
f++)0===
c[f].indexOf("_on")&&Array.isArray(this[c[f]])&&(this[c[f]]=[])
}return this
},once:function(b,c,d){
this.on(b,c,d,1);
return this
},_emit:function(b,c,d){
for(var e=this["_on"+b],f=e.length-1;
0<=f;
f--)if(!e[f].id||e[f].id===c||"load"===b)setTimeout(function(b){
b.call(this,c,d)
}.bind(this,e[f].fn),0),e[f].once&&this.off(b,e[f].fn,e[f].id);
this._loadQueue(b);
return this
},_loadQueue:function(b){
if(0<this._queue.length){
var c=this._queue[0];
c.event===b&&(this._queue.shift(),this._loadQueue());
b||c.action()
}return this
},
_ended:function(b){
var d=b._sprite;
if(!this._webAudio&&b._node&&!b._node.paused&&!b._node.ended&&b._node.currentTime<b._stop)return setTimeout(this._ended.bind(this,b),100),this;
d=!(!b._loop&&!this._sprite[d][2]);
this._emit("end",b._id);
!this._webAudio&&d&&this.stop(b._id,!0).play(b._id);
if(this._webAudio&&d){
this._emit("play",b._id);
b._seek=b._start||0;
b._rateSeek=0;
b._playStart=c.ctx.currentTime;
var e=1E3*(b._stop-b._start)/Math.abs(b._rate);
this._endTimers[b._id]=setTimeout(this._ended.bind(this,
b),e)
}this._webAudio&&!d&&(b._paused=!0,b._ended=!0,b._seek=b._start||0,b._rateSeek=0,this._clearTimer(b._id),this._cleanBuffer(b._node),c._autoSuspend());
!this._webAudio&&!d&&this.stop(b._id,!0);
return this
},_clearTimer:function(b){
if(this._endTimers[b]){
if("function"!==typeof this._endTimers[b])clearTimeout(this._endTimers[b]);
else{
var c=this._soundById(b);
c&&c._node&&c._node.removeEventListener("ended",this._endTimers[b],!1)
}delete this._endTimers[b]
}return this
},_soundById:function(b){
for(var c=
0;
c<this._sounds.length;
c++)if(b===this._sounds[c]._id)return this._sounds[c];
return null
},_inactiveSound:function(){
this._drain();
for(var b=0;
b<this._sounds.length;
b++)if(this._sounds[b]._ended)return this._sounds[b].reset();
return new e(this)
},_drain:function(){
var b=this._pool,c=0,d=0;
if(!(this._sounds.length<b)){
for(d=0;
d<this._sounds.length;
d++)this._sounds[d]._ended&&c++;
for(d=this._sounds.length-1;
0<=d&&!(c<=b);
d--)this._sounds[d]._ended&&(this._webAudio&&this._sounds[d]._node&&this._sounds[d]._node.disconnect(0),
this._sounds.splice(d,1),c--)
}
},_getSoundIds:function(b){
if("undefined"===typeof b){
b=[];
for(var c=0;
c<this._sounds.length;
c++)b.push(this._sounds[c]._id);
return b
}return[b]
},_refreshBuffer:function(b){
b._node.bufferSource=c.ctx.createBufferSource();
b._node.bufferSource.buffer=f[this._src];
b._panner?b._node.bufferSource.connect(b._panner):b._node.bufferSource.connect(b._node);
if(b._node.bufferSource.loop=b._loop)b._node.bufferSource.loopStart=b._start||0,b._node.bufferSource.loopEnd=b._stop||0;
b._node.bufferSource.playbackRate.setValueAtTime(b._rate,
c.ctx.currentTime);
return this
},_cleanBuffer:function(b){
var d=c._navigator&&0<=c._navigator.vendor.indexOf("Apple");
if(c._scratchBuffer&&b.bufferSource&&(b.bufferSource.onended=null,b.bufferSource.disconnect(0),d))try{
b.bufferSource.buffer=c._scratchBuffer
}catch(e){

}b.bufferSource=null;
return this
},_clearSound:function(b){
/MSIE |Trident\//.test(c._navigator&&c._navigator.userAgent)||(b.src="data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")
}
};
var e=function(b){
this._parent=
b;
this.init()
};
e.prototype={
init:function(){
var b=this._parent;
this._muted=b._muted;
this._loop=b._loop;
this._volume=b._volume;
this._rate=b._rate;
this._seek=0;
this._ended=this._paused=!0;
this._sprite="__default";
this._id=++c._counter;
b._sounds.push(this);
this.create();
return this
},create:function(){
var b=this._parent,d=c._muted||this._muted||this._parent._muted?0:this._volume;
b._webAudio?(this._node="undefined"===typeof c.ctx.createGain?c.ctx.createGainNode():c.ctx.createGain(),this._node.gain.setValueAtTime(d,
c.ctx.currentTime),this._node.paused=!0,this._node.connect(c.masterGain)):c.noAudio||(this._node=c._obtainHtml5Audio(),this._errorFn=this._errorListener.bind(this),this._node.addEventListener("error",this._errorFn,!1),this._loadFn=this._loadListener.bind(this),this._node.addEventListener(c._canPlayEvent,this._loadFn,!1),this._node.src=b._src,this._node.preload=!0===b._preload?"auto":b._preload,this._node.volume=d*c.volume(),this._node.load());
return this
},reset:function(){
var b=this._parent;
this._muted=
b._muted;
this._loop=b._loop;
this._volume=b._volume;
this._rate=b._rate;
this._rateSeek=this._seek=0;
this._ended=this._paused=!0;
this._sprite="__default";
this._id=++c._counter;
return this
},_errorListener:function(){
this._parent._emit("loaderror",this._id,this._node.error?this._node.error.code:0);
this._node.removeEventListener("error",this._errorFn,!1)
},_loadListener:function(){
var b=this._parent;
b._duration=Math.ceil(10*this._node.duration)/10;
0===Object.keys(b._sprite).length&&(b._sprite={
__default:[0,
1E3*b._duration]
});
"loaded"!==b._state&&(b._state="loaded",b._emit("load"),b._loadQueue());
this._node.removeEventListener(c._canPlayEvent,this._loadFn,!1)
}
};
var f={

},g=function(b,d){
var e=function(){
d._emit("loaderror",null,"Decoding audio data failed.")
},g=function(b){
b&&0<d._sounds.length?(f[d._src]=b,l(d,b)):e()
};
"undefined"!==typeof Promise&&1===c.ctx.decodeAudioData.length?c.ctx.decodeAudioData(b).then(g).catch(e):c.ctx.decodeAudioData(b,g,e)
},l=function(b,c){
c&&!b._duration&&(b._duration=c.duration);

0===Object.keys(b._sprite).length&&(b._sprite={
__default:[0,1E3*b._duration]
});
"loaded"!==b._state&&(b._state="loaded",b._emit("load"),b._loadQueue())
},p=function(){
if(c.usingWebAudio){
try{
"undefined"!==typeof AudioContext?c.ctx=new AudioContext:"undefined"!==typeof webkitAudioContext?c.ctx=new webkitAudioContext:c.usingWebAudio=!1
}catch(b){
c.usingWebAudio=!1
}c.ctx||(c.usingWebAudio=!1);
var d=/iP(hone|od|ad)/.test(c._navigator&&c._navigator.platform),e=c._navigator&&c._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
e=e?parseInt(e[1],10):null;
d&&e&&9>e&&(d=/safari/.test(c._navigator&&c._navigator.userAgent.toLowerCase()),c._navigator&&!d&&(c.usingWebAudio=!1));
c.usingWebAudio&&(c.masterGain="undefined"===typeof c.ctx.createGain?c.ctx.createGainNode():c.ctx.createGain(),c.masterGain.gain.setValueAtTime(c._muted?0:c._volume,c.ctx.currentTime),c.masterGain.connect(c.ctx.destination));
c._setup()
}
};
"function"===typeof define&&define.amd&&define([],function(){
return{
Howler:c,Howl:d
}
});
"undefined"!==typeof exports&&
(exports.Howler=c,exports.Howl=d);
"undefined"!==typeof global?(global.HowlerGlobal=b,global.Howler=c,global.Howl=d,global.Sound=e):"undefined"!==typeof window&&(window.HowlerGlobal=b,window.Howler=c,window.Howl=d,window.Sound=e)
})();

(function(){
HowlerGlobal.prototype._pos=[0,0,0];
HowlerGlobal.prototype._orientation=[0,0,-1,0,1,0];
HowlerGlobal.prototype.stereo=function(b){
if(!this.ctx||!this.ctx.listener)return this;
for(var c=this._howls.length-1;
0<=c;
c--)this._howls[c].stereo(b);
return this
};
HowlerGlobal.prototype.pos=function(b,c,d){
if(!this.ctx||!this.ctx.listener)return this;
c="number"!==typeof c?this._pos[1]:c;
d="number"!==typeof d?this._pos[2]:d;
if("number"===typeof b)this._pos=[b,c,d],"undefined"!==typeof this.ctx.listener.positionX?
(this.ctx.listener.positionX.setTargetAtTime(this._pos[0],Howler.ctx.currentTime,0.1),this.ctx.listener.positionY.setTargetAtTime(this._pos[1],Howler.ctx.currentTime,0.1),this.ctx.listener.positionZ.setTargetAtTime(this._pos[2],Howler.ctx.currentTime,0.1)):this.ctx.listener.setPosition(this._pos[0],this._pos[1],this._pos[2]);
else return this._pos;
return this
};
HowlerGlobal.prototype.orientation=function(b,c,d,e,j,n){
if(!this.ctx||!this.ctx.listener)return this;
var q=this._orientation;
c="number"!==
typeof c?q[1]:c;
d="number"!==typeof d?q[2]:d;
e="number"!==typeof e?q[3]:e;
j="number"!==typeof j?q[4]:j;
n="number"!==typeof n?q[5]:n;
if("number"===typeof b)this._orientation=[b,c,d,e,j,n],"undefined"!==typeof this.ctx.listener.forwardX?(this.ctx.listener.forwardX.setTargetAtTime(b,Howler.ctx.currentTime,0.1),this.ctx.listener.forwardY.setTargetAtTime(c,Howler.ctx.currentTime,0.1),this.ctx.listener.forwardZ.setTargetAtTime(d,Howler.ctx.currentTime,0.1),this.ctx.listener.upX.setTargetAtTime(e,Howler.ctx.currentTime,
0.1),this.ctx.listener.upY.setTargetAtTime(j,Howler.ctx.currentTime,0.1),this.ctx.listener.upZ.setTargetAtTime(n,Howler.ctx.currentTime,0.1)):this.ctx.listener.setOrientation(b,c,d,e,j,n);
else return q;
return this
};
var b=Howl.prototype.init;
Howl.prototype.init=function(c){
this._orientation=c.orientation||[1,0,0];
this._stereo=c.stereo||null;
this._pos=c.pos||null;
this._pannerAttr={
coneInnerAngle:"undefined"!==typeof c.coneInnerAngle?c.coneInnerAngle:360,coneOuterAngle:"undefined"!==typeof c.coneOuterAngle?
c.coneOuterAngle:360,coneOuterGain:"undefined"!==typeof c.coneOuterGain?c.coneOuterGain:0,distanceModel:"undefined"!==typeof c.distanceModel?c.distanceModel:"inverse",maxDistance:"undefined"!==typeof c.maxDistance?c.maxDistance:1E4,panningModel:"undefined"!==typeof c.panningModel?c.panningModel:"HRTF",refDistance:"undefined"!==typeof c.refDistance?c.refDistance:1,rolloffFactor:"undefined"!==typeof c.rolloffFactor?c.rolloffFactor:1
};
this._onstereo=c.onstereo?[{
fn:c.onstereo
}]:[];
this._onpos=c.onpos?
[{
fn:c.onpos
}]:[];
this._onorientation=c.onorientation?[{
fn:c.onorientation
}]:[];
return b.call(this,c)
};
Howl.prototype.stereo=function(b,c){
var d=this;
if(!d._webAudio)return d;
if("loaded"!==d._state)return d._queue.push({
event:"stereo",action:function(){
d.stereo(b,c)
}
}),d;
var p="undefined"===typeof Howler.ctx.createStereoPanner?"spatial":"stereo";
if("undefined"===typeof c)if("number"===typeof b)d._stereo=b,d._pos=[b,0,0];
else return d._stereo;
for(var j=d._getSoundIds(c),n=0;
n<j.length;
n++){
var q=d._soundById(j[n]);

if(q)if("number"===typeof b)q._stereo=b,q._pos=[b,0,0],q._node&&(q._pannerAttr.panningModel="equalpower",(!q._panner||!q._panner.pan)&&e(q,p),"spatial"===p?"undefined"!==typeof q._panner.positionX?(q._panner.positionX.setValueAtTime(b,Howler.ctx.currentTime),q._panner.positionY.setValueAtTime(0,Howler.ctx.currentTime),q._panner.positionZ.setValueAtTime(0,Howler.ctx.currentTime)):q._panner.setPosition(b,0,0):q._panner.pan.setValueAtTime(b,Howler.ctx.currentTime)),d._emit("stereo",q._id);
else return q._stereo
}return d
};

Howl.prototype.pos=function(b,c,d,p){
var j=this;
if(!j._webAudio)return j;
if("loaded"!==j._state)return j._queue.push({
event:"pos",action:function(){
j.pos(b,c,d,p)
}
}),j;
c="number"!==typeof c?0:c;
d="number"!==typeof d?-0.5:d;
if("undefined"===typeof p)if("number"===typeof b)j._pos=[b,c,d];
else return j._pos;
for(var n=j._getSoundIds(p),q=0;
q<n.length;
q++){
var r=j._soundById(n[q]);
if(r)if("number"===typeof b)r._pos=[b,c,d],r._node&&((!r._panner||r._panner.pan)&&e(r,"spatial"),"undefined"!==typeof r._panner.positionX?
(r._panner.positionX.setValueAtTime(b,Howler.ctx.currentTime),r._panner.positionY.setValueAtTime(c,Howler.ctx.currentTime),r._panner.positionZ.setValueAtTime(d,Howler.ctx.currentTime)):r._panner.setPosition(b,c,d)),j._emit("pos",r._id);
else return r._pos
}return j
};
Howl.prototype.orientation=function(b,c,d,p){
var j=this;
if(!j._webAudio)return j;
if("loaded"!==j._state)return j._queue.push({
event:"orientation",action:function(){
j.orientation(b,c,d,p)
}
}),j;
c="number"!==typeof c?j._orientation[1]:c;
d=
"number"!==typeof d?j._orientation[2]:d;
if("undefined"===typeof p)if("number"===typeof b)j._orientation=[b,c,d];
else return j._orientation;
for(var n=j._getSoundIds(p),q=0;
q<n.length;
q++){
var r=j._soundById(n[q]);
if(r)if("number"===typeof b)r._orientation=[b,c,d],r._node&&(r._panner||(r._pos||(r._pos=j._pos||[0,0,-0.5]),e(r,"spatial")),"undefined"!==typeof r._panner.orientationX?(r._panner.orientationX.setValueAtTime(b,Howler.ctx.currentTime),r._panner.orientationY.setValueAtTime(c,Howler.ctx.currentTime),
r._panner.orientationZ.setValueAtTime(d,Howler.ctx.currentTime)):r._panner.setOrientation(b,c,d)),j._emit("orientation",r._id);
else return r._orientation
}return j
};
Howl.prototype.pannerAttr=function(){
var b=arguments,c,d;
if(!this._webAudio)return this;
if(0===b.length)return this._pannerAttr;
if(1===b.length)if("object"===typeof b[0])c=b[0],"undefined"===typeof d&&(c.pannerAttr||(c.pannerAttr={
coneInnerAngle:c.coneInnerAngle,coneOuterAngle:c.coneOuterAngle,coneOuterGain:c.coneOuterGain,distanceModel:c.distanceModel,
maxDistance:c.maxDistance,refDistance:c.refDistance,rolloffFactor:c.rolloffFactor,panningModel:c.panningModel
}),this._pannerAttr={
coneInnerAngle:"undefined"!==typeof c.pannerAttr.coneInnerAngle?c.pannerAttr.coneInnerAngle:this._coneInnerAngle,coneOuterAngle:"undefined"!==typeof c.pannerAttr.coneOuterAngle?c.pannerAttr.coneOuterAngle:this._coneOuterAngle,coneOuterGain:"undefined"!==typeof c.pannerAttr.coneOuterGain?c.pannerAttr.coneOuterGain:this._coneOuterGain,distanceModel:"undefined"!==typeof c.pannerAttr.distanceModel?
c.pannerAttr.distanceModel:this._distanceModel,maxDistance:"undefined"!==typeof c.pannerAttr.maxDistance?c.pannerAttr.maxDistance:this._maxDistance,refDistance:"undefined"!==typeof c.pannerAttr.refDistance?c.pannerAttr.refDistance:this._refDistance,rolloffFactor:"undefined"!==typeof c.pannerAttr.rolloffFactor?c.pannerAttr.rolloffFactor:this._rolloffFactor,panningModel:"undefined"!==typeof c.pannerAttr.panningModel?c.pannerAttr.panningModel:this._panningModel
});
else return(b=this._soundById(parseInt(b[0],
10)))?b._pannerAttr:this._pannerAttr;
else 2===b.length&&(c=b[0],d=parseInt(b[1],10));
d=this._getSoundIds(d);
for(var p=0;
p<d.length;
p++)if(b=this._soundById(d[p])){
var j=b._pannerAttr,j={
coneInnerAngle:"undefined"!==typeof c.coneInnerAngle?c.coneInnerAngle:j.coneInnerAngle,coneOuterAngle:"undefined"!==typeof c.coneOuterAngle?c.coneOuterAngle:j.coneOuterAngle,coneOuterGain:"undefined"!==typeof c.coneOuterGain?c.coneOuterGain:j.coneOuterGain,distanceModel:"undefined"!==typeof c.distanceModel?c.distanceModel:
j.distanceModel,maxDistance:"undefined"!==typeof c.maxDistance?c.maxDistance:j.maxDistance,refDistance:"undefined"!==typeof c.refDistance?c.refDistance:j.refDistance,rolloffFactor:"undefined"!==typeof c.rolloffFactor?c.rolloffFactor:j.rolloffFactor,panningModel:"undefined"!==typeof c.panningModel?c.panningModel:j.panningModel
},n=b._panner;
n?(n.coneInnerAngle=j.coneInnerAngle,n.coneOuterAngle=j.coneOuterAngle,n.coneOuterGain=j.coneOuterGain,n.distanceModel=j.distanceModel,n.maxDistance=j.maxDistance,
n.refDistance=j.refDistance,n.rolloffFactor=j.rolloffFactor,n.panningModel=j.panningModel):(b._pos||(b._pos=this._pos||[0,0,-0.5]),e(b,"spatial"))
}return this
};
var c=Sound.prototype.init;
Sound.prototype.init=function(){
var b=this._parent;
this._orientation=b._orientation;
this._stereo=b._stereo;
this._pos=b._pos;
this._pannerAttr=b._pannerAttr;
c.call(this);
this._stereo?b.stereo(this._stereo):this._pos&&b.pos(this._pos[0],this._pos[1],this._pos[2],this._id)
};
var d=Sound.prototype.reset;
Sound.prototype.reset=
function(){
var b=this._parent;
this._orientation=b._orientation;
this._stereo=b._stereo;
this._pos=b._pos;
this._pannerAttr=b._pannerAttr;
this._stereo?b.stereo(this._stereo):this._pos?b.pos(this._pos[0],this._pos[1],this._pos[2],this._id):this._panner&&(this._panner.disconnect(0),this._panner=void 0,b._refreshBuffer(this));
return d.call(this)
};
var e=function(b,c){
"spatial"===(c||"spatial")?(b._panner=Howler.ctx.createPanner(),b._panner.coneInnerAngle=b._pannerAttr.coneInnerAngle,b._panner.coneOuterAngle=
b._pannerAttr.coneOuterAngle,b._panner.coneOuterGain=b._pannerAttr.coneOuterGain,b._panner.distanceModel=b._pannerAttr.distanceModel,b._panner.maxDistance=b._pannerAttr.maxDistance,b._panner.refDistance=b._pannerAttr.refDistance,b._panner.rolloffFactor=b._pannerAttr.rolloffFactor,b._panner.panningModel=b._pannerAttr.panningModel,"undefined"!==typeof b._panner.positionX?(b._panner.positionX.setValueAtTime(b._pos[0],Howler.ctx.currentTime),b._panner.positionY.setValueAtTime(b._pos[1],Howler.ctx.currentTime),
b._panner.positionZ.setValueAtTime(b._pos[2],Howler.ctx.currentTime)):b._panner.setPosition(b._pos[0],b._pos[1],b._pos[2]),"undefined"!==typeof b._panner.orientationX?(b._panner.orientationX.setValueAtTime(b._orientation[0],Howler.ctx.currentTime),b._panner.orientationY.setValueAtTime(b._orientation[1],Howler.ctx.currentTime),b._panner.orientationZ.setValueAtTime(b._orientation[2],Howler.ctx.currentTime)):b._panner.setOrientation(b._orientation[0],b._orientation[1],b._orientation[2])):(b._panner=
Howler.ctx.createStereoPanner(),b._panner.pan.setValueAtTime(b._stereo,Howler.ctx.currentTime));
b._panner.connect(b._node);
b._paused||b._parent.pause(b._id,!0).play(b._id,!0)
}
})();

!function(b,c){
"object"==typeof exports&&"undefined"!=typeof module?c():"function"==typeof define&&define.amd?define(c):c()
}(0,function(){
function b(b){
var c=this.constructor;
return this.then(function(d){
return c.resolve(b()).then(function(){
return d
})
},function(d){
return c.resolve(b()).then(function(){
return c.reject(d)
})
})
}function c(){

}function d(b){
if(!(this instanceof d))throw new TypeError("Promises must be constructed via new");
if("function"!=typeof b)throw new TypeError("not a function");

this._state=0;
this._handled=!1;
this._value=void 0;
this._deferreds=[];
p(b,this)
}function e(b,c){
for(;
3===b._state;
)b=b._value;
0!==b._state?(b._handled=!0,d._immediateFn(function(){
var d=1===b._state?c.onFulfilled:c.onRejected;
if(null!==d){
var e;
try{
e=d(b._value)
}catch(j){
return void g(c.promise,j)
}f(c.promise,e)
}else(1===b._state?f:g)(c.promise,b._value)
})):b._deferreds.push(c)
}function f(b,c){
try{
if(c===b)throw new TypeError("A promise cannot be resolved with itself.");
if(c&&("object"==typeof c||
"function"==typeof c)){
var e=c.then;
if(c instanceof d)return b._state=3,b._value=c,void l(b);
if("function"==typeof e)return void p(function(){
e.apply(c,arguments)
},b)
}b._state=1;
b._value=c;
l(b)
}catch(f){
g(b,f)
}
}function g(b,c){
b._state=2;
b._value=c;
l(b)
}function l(b){
2===b._state&&0===b._deferreds.length&&d._immediateFn(function(){
b._handled||d._unhandledRejectionFn(b._value)
});
for(var c=0,f=b._deferreds.length;
f>c;
c++)e(b,b._deferreds[c]);
b._deferreds=null
}function p(b,c){
var d=!1;
try{
b(function(b){
d||
(d=!0,f(c,b))
},function(b){
d||(d=!0,g(c,b))
})
}catch(e){
d||(d=!0,g(c,e))
}
}var j=setTimeout;
d.prototype["catch"]=function(b){
return this.then(null,b)
};
d.prototype.then=function(b,d){
var f=new this.constructor(c);
return e(this,new function(b,c,d){
this.onFulfilled="function"==typeof b?b:null;
this.onRejected="function"==typeof c?c:null;
this.promise=d
}(b,d,f)),f
};
d.prototype["finally"]=b;
d.all=function(b){
return new d(function(c,d){
function e(b,j){
try{
if(j&&("object"==typeof j||"function"==typeof j)){
var l=
j.then;
if("function"==typeof l)return void l.call(j,function(c){
e(b,c)
},d)
}f[b]=j;
0==--g&&c(f)
}catch(p){
d(p)
}
}if(!b||"undefined"==typeof b.length)throw new TypeError("Promise.all accepts an array");
var f=Array.prototype.slice.call(b);
if(0===f.length)return c([]);
for(var g=f.length,j=0;
f.length>j;
j++)e(j,f[j])
})
};
d.resolve=function(b){
return b&&"object"==typeof b&&b.constructor===d?b:new d(function(c){
c(b)
})
};
d.reject=function(b){
return new d(function(c,d){
d(b)
})
};
d.race=function(b){
return new d(function(c,
d){
for(var e=0,f=b.length;
f>e;
e++)b[e].then(c,d)
})
};
d._immediateFn="function"==typeof setImmediate&&function(b){
setImmediate(b)
}||function(b){
j(b,0)
};
d._unhandledRejectionFn=function(b){
void 0!==console&&console&&console.warn("Possible Unhandled Promise Rejection:",b)
};
var n=function(){
if("undefined"!=typeof self)return self;
if("undefined"!=typeof window)return window;
if("undefined"!=typeof global)return global;
throw Error("unable to locate global object");

}();
"Promise"in n?n.Promise.prototype["finally"]||
(n.Promise.prototype["finally"]=b):n.Promise=d
});

(function(){
function b(b,c){
document.addEventListener?b.addEventListener("scroll",c,!1):b.attachEvent("scroll",c)
}function c(b){
this.a=document.createElement("div");
this.a.setAttribute("aria-hidden","true");
this.a.appendChild(document.createTextNode(b));
this.b=document.createElement("span");
this.c=document.createElement("span");
this.h=document.createElement("span");
this.f=document.createElement("span");
this.g=-1;
this.b.style.cssText="max-width:none;
display:inline-block;
position:absolute;
height:100%;
width:100%;
overflow:scroll;
font-size:16px;
";
this.c.style.cssText=
"max-width:none;
display:inline-block;
position:absolute;
height:100%;
width:100%;
overflow:scroll;
font-size:16px;
";
this.f.style.cssText="max-width:none;
display:inline-block;
position:absolute;
height:100%;
width:100%;
overflow:scroll;
font-size:16px;
";
this.h.style.cssText="display:inline-block;
width:200%;
height:200%;
font-size:16px;
max-width:none;
";
this.b.appendChild(this.h);
this.c.appendChild(this.f);
this.a.appendChild(this.b);
this.a.appendChild(this.c)
}function d(b,c){
b.a.style.cssText="max-width:none;
min-width:20px;
min-height:20px;
display:inline-block;
overflow:hidden;
position:absolute;
width:auto;
margin:0;
padding:0;
top:-999px;
white-space:nowrap;
font-synthesis:none;
font:"+
c+";
"
}function e(b){
var c=b.a.offsetWidth,d=c+100;
b.f.style.width=d+"px";
b.c.scrollLeft=d;
b.b.scrollLeft=b.b.scrollWidth+100;
return b.g!==c?(b.g=c,!0):!1
}function f(c,d){
function f(){
var b=g;
e(b)&&b.a.parentNode&&d(b.g)
}var g=c;
b(c.b,f);
b(c.c,f);
e(c)
}function g(b,c){
var d=c||{

};
this.family=b;
this.style=d.style||"normal";
this.weight=d.weight||"normal";
this.stretch=d.stretch||"normal"
}function l(){
null===s&&(s=!!document.fonts);
return s
}function p(){
if(null===r){
var b=document.createElement("div");

try{
b.style.font="condensed 100px sans-serif"
}catch(c){

}r=""!==b.style.font
}return r
}function j(b,c){
return[b.style,b.weight,p()?b.stretch:"","100px",c].join(" ")
}var n=null,q=null,r=null,s=null;
g.prototype.load=function(b,e){
var g=this,p=b||"BESbswy",r=0,s=e||3E3,x=(new Date).getTime();
return new Promise(function(b,e){
var u;
if(u=l())null===q&&(l()&&/Apple/.test(window.navigator.vendor)?(u=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/.exec(window.navigator.userAgent),q=!!u&&603>parseInt(u[1],
10)):q=!1),u=!q;
if(u){
u=new Promise(function(b,c){
function d(){
(new Date).getTime()-x>=s?c(Error(""+s+"ms timeout exceeded")):document.fonts.load(j(g,'"'+g.family+'"'),p).then(function(c){
1<=c.length?b():setTimeout(d,25)
},c)
}d()
});
var t=new Promise(function(b,c){
r=setTimeout(function(){
c(Error(""+s+"ms timeout exceeded"))
},s)
});
Promise.race([t,u]).then(function(){
clearTimeout(r);
b(g)
},e)
}else{
var W=function(){
function l(){
var c;
if(c=-1!=Y&&-1!=Z||-1!=Y&&-1!=aa||-1!=Z&&-1!=aa)(c=Y!=Z&&Y!=aa&&Z!=aa)||
(null===n&&(c=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/.exec(window.navigator.userAgent),n=!!c&&(536>parseInt(c[1],10)||536===parseInt(c[1],10)&&11>=parseInt(c[2],10))),c=n&&(Y==W&&Z==W&&aa==W||Y==P&&Z==P&&aa==P||Y==oa&&Z==oa&&aa==oa)),c=!c;
c&&(U.parentNode&&U.parentNode.removeChild(U),clearTimeout(r),b(g))
}function q(){
if((new Date).getTime()-x>=s)U.parentNode&&U.parentNode.removeChild(U),e(Error(""+s+"ms timeout exceeded"));
else{
var b=document.hidden;
if(!0===b||void 0===b)Y=u.a.offsetWidth,Z=t.a.offsetWidth,
aa=G.a.offsetWidth,l();
r=setTimeout(q,50)
}
}var u=new c(p),t=new c(p),G=new c(p),Y=-1,Z=-1,aa=-1,W=-1,P=-1,oa=-1,U=document.createElement("div");
U.dir="ltr";
d(u,j(g,"sans-serif"));
d(t,j(g,"serif"));
d(G,j(g,"monospace"));
U.appendChild(u.a);
U.appendChild(t.a);
U.appendChild(G.a);
document.body.appendChild(U);
W=u.a.offsetWidth;
P=t.a.offsetWidth;
oa=G.a.offsetWidth;
q();
f(u,function(b){
Y=b;
l()
});
d(u,j(g,'"'+g.family+'",sans-serif'));
f(t,function(b){
Z=b;
l()
});
d(t,j(g,'"'+g.family+'",serif'));
f(G,function(b){
aa=
b;
l()
});
d(G,j(g,'"'+g.family+'",monospace'))
};
document.body?W():document.addEventListener?document.addEventListener("DOMContentLoaded",function na(){
document.removeEventListener("DOMContentLoaded",na);
W()
}):document.attachEvent("onreadystatechange",function Ta(){
if("interactive"==document.readyState||"complete"==document.readyState)document.detachEvent("onreadystatechange",Ta),W()
})
}
})
};
"object"===typeof module?module.exports=g:(window.FontFaceObserver=g,window.FontFaceObserver.prototype.load=g.prototype.load)
})();

(function(b){
Number.prototype.map=function(b,c,d,e){
return d+(e-d)*((this-b)/(c-b))
};
Number.prototype.limit=function(b,c){
return Math.min(c,Math.max(b,this))
};
Number.prototype.round=function(b){
b=Math.pow(10,b||0);
return Math.round(this*b)/b
};
Number.prototype.floor=function(){
return Math.floor(this)
};
Number.prototype.ceil=function(){
return Math.ceil(this)
};
Number.prototype.toInt=function(){
return this|0
};
Number.prototype.toRad=function(){
return this/180*Math.PI
};
Number.prototype.toDeg=function(){
return 180*
this/Math.PI
};
Array.prototype.erase=function(b){
for(var c=this.length;
c--;
)this[c]===b&&this.splice(c,1);
return this
};
Array.prototype.random=function(){
return this[Math.floor(Math.random()*this.length)]
};
Function.prototype.bind=Function.prototype.bind||function(b){
if("function"!==typeof this)throw new TypeError("Function.prototype.bind - what is trying to be bound is not callable");
var c=Array.prototype.slice.call(arguments,1),d=this,e=function(){

},f=function(){
return d.apply(this instanceof e&&b?
this:b,c.concat(Array.prototype.slice.call(arguments)))
};
e.prototype=this.prototype;
f.prototype=new e;
return f
};
b.ig={
game:null,debug:null,version:"1.23",global:b,modules:{

},resources:[],ready:!1,baked:!1,nocache:"",ua:{

},prefix:b.ImpactPrefix||"",lib:"lib/",_current:null,_loadQueue:[],_waitForOnload:0,$:function(b){
return"#"==b.charAt(0)?document.getElementById(b.substr(1)):document.getElementsByTagName(b)
},$new:function(b){
return document.createElement(b)
},copy:function(b){
if(!b||"object"!=typeof b||
b instanceof HTMLElement||b instanceof ig.Class)return b;
if(b instanceof Array)for(var c=[],d=0,e=b.length;
d<e;
d++)c[d]=ig.copy(b[d]);
else for(d in c={

},b)c[d]=ig.copy(b[d]);
return c
},merge:function(b,c){
for(var d in c){
var e=c[d];
if("object"!=typeof e||e instanceof HTMLElement||e instanceof ig.Class||null===e)b[d]=e;
else{
if(!b[d]||"object"!=typeof b[d])b[d]=e instanceof Array?[]:{

};
ig.merge(b[d],e)
}
}return b
},ksort:function(b){
if(!b||"object"!=typeof b)return[];
var c=[],d=[],e;
for(e in b)c.push(e);

c.sort();
for(e=0;
e<c.length;
e++)d.push(b[c[e]]);
return d
},setVendorAttribute:function(b,c,d){
var e=c.charAt(0).toUpperCase()+c.substr(1);
b[c]="undefined"!==typeof b.imageSmoothingEnabled?b["ms"+e]=b["moz"+e]=b["o"+e]=d:b["ms"+e]=b["moz"+e]=b["webkit"+e]=b["o"+e]=d
},getVendorAttribute:function(b,c){
var d=c.charAt(0).toUpperCase()+c.substr(1);
return"undefined"!==typeof b.imageSmoothingEnabled?b[c]||b["ms"+d]||b["moz"+d]||b["o"+d]:b[c]||b["ms"+d]||b["moz"+d]||b["webkit"+d]||b["o"+d]
},normalizeVendorAttribute:function(b,
c){
var d=ig.getVendorAttribute(b,c);
!b[c]&&d&&(b[c]=d)
},getImagePixels:function(b,c,d,e,f){
var g=ig.$new("canvas");
g.width=b.width;
g.height=b.height;
var l=g.getContext("2d");
ig.System.SCALE.CRISP(g,l);
var t=ig.getVendorAttribute(l,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(l,"getImageDataHD");
var y=b.width/t,B=b.height/t;
g.width=Math.ceil(y);
g.height=Math.ceil(B);
l.drawImage(b,0,0,y,B);
return 1===t?l.getImageData(c,d,e,f):l.getImageDataHD(c,d,e,f)
},module:function(b){
if(ig._current)throw"Module '"+
ig._current.name+"' defines nothing";
if(ig.modules[b]&&ig.modules[b].body)throw"Module '"+b+"' is already defined";
ig._current={
name:b,requires:[],loaded:!1,body:null
};
ig.modules[b]=ig._current;
ig._loadQueue.push(ig._current);
return ig
},requires:function(){
ig._current.requires=Array.prototype.slice.call(arguments);
return ig
},defines:function(b){
ig._current.body=b;
ig._current=null;
ig._initDOMReady()
},addResource:function(b){
ig.resources.push(b)
},setNocache:function(b){
ig.nocache=b?"?"+Date.now():""
},
log:function(){

},assert:function(){

},show:function(){

},mark:function(){

},_loadScript:function(b,c){
ig.modules[b]={
name:b,requires:[],loaded:!1,body:null
};
ig._waitForOnload++;
var d=ig.prefix+ig.lib+b.replace(/\./g,"/")+".js"+ig.nocache,e=ig.$new("script");
e.type="text/javascript";
e.src=d;
e.onload=function(){
ig._waitForOnload--;
ig._execModules()
};
e.onerror=function(){
throw"Failed to load module "+b+" at "+d+" required from "+c;

};
ig.$("head")[0].appendChild(e)
},_execModules:function(){
for(var b=!1,c=
0;
c<ig._loadQueue.length;
c++){
for(var d=ig._loadQueue[c],e=!0,f=0;
f<d.requires.length;
f++){
var g=d.requires[f];
ig.modules[g]?ig.modules[g].loaded||(e=!1):(e=!1,ig._loadScript(g,d.name))
}e&&d.body&&(ig._loadQueue.splice(c,1),d.loaded=!0,d.body(),b=!0,c--)
}if(b)ig._execModules();
else if(!ig.baked&&0==ig._waitForOnload&&0!=ig._loadQueue.length){
b=[];
for(c=0;
c<ig._loadQueue.length;
c++){
e=[];
g=ig._loadQueue[c].requires;
for(f=0;
f<g.length;
f++)d=ig.modules[g[f]],(!d||!d.loaded)&&e.push(g[f]);
b.push(ig._loadQueue[c].name+
" (requires: "+e.join(", ")+")")
}throw"Unresolved (or circular?) dependencies. Most likely there's a name/path mismatch for one of the listed modules or a previous syntax error prevents a module from loading:\n"+b.join("\n");

}
},_DOMReady:function(){
if(!ig.modules["dom.ready"].loaded){
if(!document.body)return setTimeout(ig._DOMReady,13);
ig.modules["dom.ready"].loaded=!0;
ig._waitForOnload--;
ig._execModules()
}return 0
},_boot:function(){
document.location.href.match(/\?nocache/)&&ig.setNocache(!0);
ig.ua.pixelRatio=
b.devicePixelRatio||1;
ig.ua.viewport={
width:b.innerWidth,height:b.innerHeight
};
ig.ua.screen={
width:b.screen.availWidth*ig.ua.pixelRatio,height:b.screen.availHeight*ig.ua.pixelRatio
};
ig.ua.iPhone=/iPhone/i.test(navigator.userAgent);
ig.ua.iPhone4=ig.ua.iPhone&&2==ig.ua.pixelRatio;
ig.ua.iPad=/iPad/i.test(navigator.userAgent);
ig.ua.android=/android/i.test(navigator.userAgent);
ig.ua.winPhone=/Windows Phone/i.test(navigator.userAgent);
ig.ua.is_uiwebview=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i.test(navigator.userAgent);

ig.ua.is_safari_or_uiwebview=/(iPhone|iPod|iPad).*AppleWebKit/i.test(navigator.userAgent);
ig.ua.iOS=ig.ua.iPhone||ig.ua.iPad;
ig.ua.iOS6_tag=/OS 6_/i.test(navigator.userAgent);
ig.ua.iOS6=(ig.ua.iPhone||ig.ua.iPad)&&ig.ua.iOS6_tag;
ig.ua.iOSgt5=ig.ua.iOS&&5<parseInt(navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/)[1]);
ig.ua.HTCONE=/HTC_One/i.test(navigator.userAgent);
ig.ua.winPhone=/Windows Phone/i.test(navigator.userAgent);
ig.ua.Kindle=/Silk/i.test(navigator.userAgent);
ig.ua.touchDevice="ontouchstart"in
b||b.navigator.msMaxTouchPoints;
ig.ua.mobile=ig.ua.iOS||ig.ua.android||ig.ua.iOS6||ig.ua.winPhone||ig.ua.Kindle||/mobile/i.test(navigator.userAgent)
},_initDOMReady:function(){
ig.modules["dom.ready"]?ig._execModules():(ig._boot(),ig.modules["dom.ready"]={
requires:[],loaded:!1,body:null
},ig._waitForOnload++,"complete"===document.readyState?ig._DOMReady():(document.addEventListener("DOMContentLoaded",ig._DOMReady,!1),b.addEventListener("load",ig._DOMReady,!1)))
}
};
ig.normalizeVendorAttribute(b,"requestAnimationFrame");

if(b.requestAnimationFrame){
var c=1,d={

};
b.ig.setAnimation=function(e){
var f=c++;
d[f]=!0;
var g=function(){
d[f]&&(b.requestAnimationFrame(g),e())
};
b.requestAnimationFrame(g);
return f
};
b.ig.clearAnimation=function(b){
delete d[b]
}
}else b.ig.setAnimation=function(c){
return b.setInterval(c,1E3/60)
},b.ig.clearAnimation=function(c){
b.clearInterval(c)
};
var e=!1,f=/xyz/.test(function(){
xyz
})?/\bparent\b/:/.*/,g=0;
b.ig.Class=function(){

};
var l=function(b){
var c=this.prototype,d={

},e;
for(e in b)"function"==
typeof b[e]&&"function"==typeof c[e]&&f.test(b[e])?(d[e]=c[e],c[e]=function(b,c){
return function(){
var e=this.parent;
this.parent=d[b];
var f=c.apply(this,arguments);
this.parent=e;
return f
}
}(e,b[e])):c[e]=b[e]
};
b.ig.Class.extend=function(c){
function d(){
if(!e){
if(this.staticInstantiate){
var b=this.staticInstantiate.apply(this,arguments);
if(b)return b
}for(var c in this)"object"==typeof this[c]&&(this[c]=ig.copy(this[c]));
this.init&&this.init.apply(this,arguments)
}return this
}var n=this.prototype;
e=!0;

var q=new this;
e=!1;
for(var r in c)q[r]="function"==typeof c[r]&&"function"==typeof n[r]&&f.test(c[r])?function(b,c){
return function(){
var d=this.parent;
this.parent=n[b];
var e=c.apply(this,arguments);
this.parent=d;
return e
}
}(r,c[r]):c[r];
d.prototype=q;
d.prototype.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=l;
d.classId=q.classId=++g;
return d
};
b.ImpactMixin&&ig.merge(ig,b.ImpactMixin)
})(window);
ig.baked=!0;

ig.module("impact.image").defines(function(){
ig.Image=ig.Class.extend({
data:null,width:0,height:0,loaded:!1,failed:!1,loadCallback:null,path:"",staticInstantiate:function(b){
return ig.Image.cache[b]||null
},init:function(b){
this.path=b;
this.load()
},load:function(b){
this.loaded?b&&b(this.path,!0):(!this.loaded&&ig.ready?(this.loadCallback=b||null,this.data=new Image,this.data.onload=this.onload.bind(this),this.data.onerror=this.onerror.bind(this),this.data.src=ig.prefix+this.path+ig.nocache):ig.addResource(this),
ig.Image.cache[this.path]=this)
},reload:function(){
this.loaded=!1;
this.data=new Image;
this.data.onload=this.onload.bind(this);
this.data.src=this.path+"?"+Date.now()
},onload:function(){
this.width=this.data.width;
this.height=this.data.height;
this.loaded=!0;
1!=ig.system.scale&&this.resize(ig.system.scale);
this.loadCallback&&this.loadCallback(this.path,!0)
},onerror:function(){
this.failed=!0;
this.loadCallback&&this.loadCallback(this.path,!1)
},resize:function(b){
var c=ig.getImagePixels(this.data,0,0,this.width,
this.height),d=this.width*b,e=this.height*b,f=ig.$new("canvas");
f.width=d;
f.height=e;
for(var g=f.getContext("2d"),l=g.getImageData(0,0,d,e),p=0;
p<e;
p++)for(var j=0;
j<d;
j++){
var n=4*(Math.floor(p/b)*this.width+Math.floor(j/b)),q=4*(p*d+j);
l.data[q]=c.data[n];
l.data[q+1]=c.data[n+1];
l.data[q+2]=c.data[n+2];
l.data[q+3]=c.data[n+3]
}g.putImageData(l,0,0);
this.data=f
},draw:function(b,c,d,e,f,g){
if(this.loaded){
var l=ig.system.scale;
f=(f?f:this.width)*l;
g=(g?g:this.height)*l;
ig.system.context.drawImage(this.data,
d?d*l:0,e?e*l:0,f,g,ig.system.getDrawPos(b),ig.system.getDrawPos(c),f,g);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,e,f,g,l){
f=f?f:e;
if(this.loaded&&!(e>this.width||f>this.height)){
var p=ig.system.scale,j=Math.floor(e*p),n=Math.floor(f*p),q=g?-1:1,r=l?-1:1;
if(g||l)ig.system.context.save(),ig.system.context.scale(q,r);
ig.system.context.drawImage(this.data,Math.floor(d*e)%this.width*p,Math.floor(d*e/this.width)*f*p,j,n,ig.system.getDrawPos(b)*q-(g?j:0),ig.system.getDrawPos(c)*r-(l?n:0),j,n);
(g||
l)&&ig.system.context.restore();
ig.Image.drawCount++
}
}
});
ig.Image.drawCount=0;
ig.Image.cache={

};
ig.Image.reloadCache=function(){
for(var b in ig.Image.cache)ig.Image.cache[b].reload()
}
});
ig.baked=!0;

ig.module("impact.font").requires("impact.image").defines(function(){
ig.Font=ig.Image.extend({
widthMap:[],indices:[],firstChar:32,alpha:1,letterSpacing:1,lineSpacing:0,onload:function(b){
this._loadMetrics(this.data);
this.parent(b)
},widthForString:function(b){
if(-1!==b.indexOf("\n")){
b=b.split("\n");
for(var c=0,d=0;
d<b.length;
d++)c=Math.max(c,this._widthForLine(b[d]));
return c
}return this._widthForLine(b)
},_widthForLine:function(b){
for(var c=0,d=0;
d<b.length;
d++)c+=this.widthMap[b.charCodeAt(d)-this.firstChar]+
this.letterSpacing;
return c
},heightForString:function(b){
return b.split("\n").length*(this.height+this.lineSpacing)
},draw:function(b,c,d,e){
"string"!=typeof b&&(b=b.toString());
if(-1!==b.indexOf("\n")){
b=b.split("\n");
for(var f=this.height+this.lineSpacing,g=0;
g<b.length;
g++)this.draw(b[g],c,d+g*f,e)
}else{
if(e==ig.Font.ALIGN.RIGHT||e==ig.Font.ALIGN.CENTER)g=this._widthForLine(b),c-=e==ig.Font.ALIGN.CENTER?g/2:g;
1!==this.alpha&&(ig.system.context.globalAlpha=this.alpha);
for(g=0;
g<b.length;
g++)e=b.charCodeAt(g),
c+=this._drawChar(e-this.firstChar,c,d);
1!==this.alpha&&(ig.system.context.globalAlpha=1);
ig.Image.drawCount+=b.length
}
},_drawChar:function(b,c,d){
if(!this.loaded||0>b||b>=this.indices.length)return 0;
var e=ig.system.scale,f=this.widthMap[b]*e,g=(this.height-2)*e;
ig.system.context.drawImage(this.data,this.indices[b]*e,0,f,g,ig.system.getDrawPos(c),ig.system.getDrawPos(d),f,g);
return this.widthMap[b]+this.letterSpacing
},_loadMetrics:function(b){
this.height=b.height-1;
this.widthMap=[];
this.indices=
[];
for(var c=ig.getImagePixels(b,0,b.height-1,b.width,1),d=0,e=0,f=0;
f<b.width;
f++){
var g=4*f+3;
127<c.data[g]?e++:128>c.data[g]&&e&&(this.widthMap.push(e),this.indices.push(f-e),d++,e=0)
}this.widthMap.push(e);
this.indices.push(f-e)
}
});
ig.Font.ALIGN={
LEFT:0,RIGHT:1,CENTER:2
}
});
ig.baked=!0;

ig.module("impact.sound").defines(function(){
ig.SoundManager=ig.Class.extend({
clips:{

},volume:1,format:null,init:function(){
if(!ig.Sound.enabled||!window.Audio)ig.Sound.enabled=!1;
else{
for(var b=new Audio,c=0;
c<ig.Sound.use.length;
c++){
var d=ig.Sound.use[c];
if(b.canPlayType(d.mime)){
this.format=d;
break
}
}this.format||(ig.Sound.enabled=!1)
}
},load:function(b,c,d){
var e=ig.prefix+b.replace(/[^\.]+$/,this.format.ext)+ig.nocache;
if(this.clips[b]){
if(c&&this.clips[b].length<ig.Sound.channels)for(c=this.clips[b].length;
c<
ig.Sound.channels;
c++){
var f=new Audio(e);
f.load();
this.clips[b].push(f)
}return this.clips[b][0]
}var g=new Audio(e);
d&&(g.addEventListener("canplaythrough",function p(c){
g.removeEventListener("canplaythrough",p,!1);
d(b,!0,c)
},!1),g.addEventListener("error",function(c){
d(b,!1,c)
},!1));
g.preload="auto";
g.load();
this.clips[b]=[g];
if(c)for(c=1;
c<ig.Sound.channels;
c++)f=new Audio(e),f.load(),this.clips[b].push(f);
return g
},get:function(b){
b=this.clips[b];
for(var c=0,d;
d=b[c++];
)if(d.paused||d.ended)return d.ended&&
(d.currentTime=0),d;
b[0].pause();
b[0].currentTime=0;
return b[0]
}
});
ig.Music=ig.Class.extend({
tracks:[],namedTracks:{

},currentTrack:null,currentIndex:0,random:!1,_volume:1,_loop:!1,_fadeInterval:0,_fadeTimer:null,_endedCallbackBound:null,init:function(){
this._endedCallbackBound=this._endedCallback.bind(this);
Object.defineProperty?(Object.defineProperty(this,"volume",{
get:this.getVolume.bind(this),set:this.setVolume.bind(this)
}),Object.defineProperty(this,"loop",{
get:this.getLooping.bind(this),set:this.setLooping.bind(this)
})):
this.__defineGetter__&&(this.__defineGetter__("volume",this.getVolume.bind(this)),this.__defineSetter__("volume",this.setVolume.bind(this)),this.__defineGetter__("loop",this.getLooping.bind(this)),this.__defineSetter__("loop",this.setLooping.bind(this)))
},add:function(b,c){
if(ig.Sound.enabled){
var d=ig.soundManager.load(b instanceof ig.Sound?b.path:b,!1);
d.loop=this._loop;
d.volume=this._volume;
d.addEventListener("ended",this._endedCallbackBound,!1);
this.tracks.push(d);
c&&(this.namedTracks[c]=d);
this.currentTrack||
(this.currentTrack=d)
}
},next:function(){
this.tracks.length&&(this.stop(),this.currentIndex=this.random?Math.floor(Math.random()*this.tracks.length):(this.currentIndex+1)%this.tracks.length,this.currentTrack=this.tracks[this.currentIndex],this.play())
},pause:function(){
this.currentTrack&&this.currentTrack.pause()
},stop:function(){
this.currentTrack&&(this.currentTrack.pause(),this.currentTrack.currentTime=0)
},play:function(b){
if(b&&this.namedTracks[b])b=this.namedTracks[b],b!=this.currentTrack&&(this.stop(),
this.currentTrack=b);
else if(!this.currentTrack)return;
this.currentTrack.play()
},getLooping:function(){
return this._loop
},setLooping:function(b){
this._loop=b;
for(var c in this.tracks)this.tracks[c].loop=b
},getVolume:function(){
return this._volume
},setVolume:function(b){
this._volume=b.limit(0,1);
for(var c in this.tracks)this.tracks[c].volume=this._volume
},fadeOut:function(b){
this.currentTrack&&(clearInterval(this._fadeInterval),this.fadeTimer=new ig.Timer(b),this._fadeInterval=setInterval(this._fadeStep.bind(this),
50))
},_fadeStep:function(){
var b=this.fadeTimer.delta().map(-this.fadeTimer.target,0,1,0).limit(0,1)*this._volume;
0.01>=b?(this.stop(),this.currentTrack.volume=this._volume,clearInterval(this._fadeInterval)):this.currentTrack.volume=b
},_endedCallback:function(){
this._loop?this.play():this.next()
}
});
ig.Sound=ig.Class.extend({
path:"",volume:1,currentClip:null,multiChannel:!0,init:function(b,c){
this.path=b;
this.multiChannel=!1!==c;
this.load()
},load:function(b){
ig.Sound.enabled?ig.ready?ig.soundManager.load(this.path,
this.multiChannel,b):ig.addResource(this):b&&b(this.path,!0)
},play:function(){
ig.Sound.enabled&&(this.currentClip=ig.soundManager.get(this.path),this.currentClip.volume=ig.soundManager.volume*this.volume,this.currentClip.play())
},stop:function(){
this.currentClip&&(this.currentClip.pause(),this.currentClip.currentTime=0)
}
});
ig.Sound.FORMAT={
MP3:{
ext:"mp3",mime:"audio/mpeg"
},M4A:{
ext:"m4a",mime:"audio/mp4;
 codecs=mp4a"
},OGG:{
ext:"ogg",mime:"audio/ogg;
 codecs=vorbis"
},WEBM:{
ext:"webm",mime:"audio/webm;
 codecs=vorbis"
},
CAF:{
ext:"caf",mime:"audio/x-caf"
}
};
ig.Sound.use=[ig.Sound.FORMAT.OGG,ig.Sound.FORMAT.MP3];
ig.Sound.channels=4;
ig.Sound.enabled=!0
});
ig.baked=!0;

ig.module("impact.loader").requires("impact.image","impact.font","impact.sound").defines(function(){
ig.Loader=ig.Class.extend({
resources:[],gameClass:null,status:0,done:!1,_unloaded:[],_drawStatus:0,_intervalId:0,_loadCallbackBound:null,init:function(b,c){
this.gameClass=b;
this.resources=c;
this._loadCallbackBound=this._loadCallback.bind(this);
for(var d=0;
d<this.resources.length;
d++)this._unloaded.push(this.resources[d].path)
},load:function(){
ig.system.clear("#000");
if(this.resources.length){
for(var b=
0;
b<this.resources.length;
b++)this.loadResource(this.resources[b]);
this._intervalId=setInterval(this.draw.bind(this),16)
}else this.end()
},loadResource:function(b){
b.load(this._loadCallbackBound)
},end:function(){
this.done||(this.done=!0,clearInterval(this._intervalId))
},draw:function(){

},_loadCallback:function(b,c){
if(c)this._unloaded.erase(b);
else throw"Failed to load resource: "+b;
this.status=1-this._unloaded.length/this.resources.length;
0==this._unloaded.length&&setTimeout(this.end.bind(this),250)
}
})
});

ig.baked=!0;

ig.module("impact.timer").defines(function(){
ig.Timer=ig.Class.extend({
target:0,base:0,last:0,pausedAt:0,init:function(b){
this.last=this.base=ig.Timer.time;
this.target=b||0
},set:function(b){
this.target=b||0;
this.base=ig.Timer.time;
this.pausedAt=0
},reset:function(){
this.base=ig.Timer.time;
this.pausedAt=0
},tick:function(){
var b=ig.Timer.time-this.last;
this.last=ig.Timer.time;
return this.pausedAt?0:b
},delta:function(){
return(this.pausedAt||ig.Timer.time)-this.base-this.target
},pause:function(){
this.pausedAt||(this.pausedAt=
ig.Timer.time)
},unpause:function(){
this.pausedAt&&(this.base+=ig.Timer.time-this.pausedAt,this.pausedAt=0)
}
});
ig.Timer._last=0;
ig.Timer.time=Number.MIN_VALUE;
ig.Timer.timeScale=1;
ig.Timer.maxStep=0.05;
ig.Timer.step=function(){
var b=Date.now();
ig.Timer.time+=Math.min((b-ig.Timer._last)/1E3,ig.Timer.maxStep)*ig.Timer.timeScale;
ig.Timer._last=b
}
});
ig.baked=!0;

ig.module("impact.system").requires("impact.timer","impact.image").defines(function(){
ig.System=ig.Class.extend({
fps:30,width:320,height:240,realWidth:320,realHeight:240,scale:1,tick:0,animationId:0,newGameClass:null,running:!1,delegate:null,clock:null,canvas:null,context:null,init:function(b,c,d,e,f){
this.fps=c;
this.clock=new ig.Timer;
this.canvas=ig.$(b);
this.resize(d,e,f);
this.context=this.canvas.getContext("2d");
this.getDrawPos=ig.System.drawMode;
1!=this.scale&&(ig.System.scaleMode=ig.System.SCALE.CRISP);

ig.System.scaleMode(this.canvas,this.context)
},resize:function(b,c,d){
this.width=b;
this.height=c;
this.scale=d||this.scale;
this.realWidth=this.width*this.scale;
this.realHeight=this.height*this.scale;
this.canvas.width=this.realWidth;
this.canvas.height=this.realHeight
},setGame:function(b){
this.running?this.newGameClass=b:this.setGameNow(b)
},setGameNow:function(b){
ig.game=new b;
ig.system.setDelegate(ig.game)
},setDelegate:function(b){
if("function"==typeof b.run)this.delegate=b,this.startRunLoop();
else throw"System.setDelegate: No run() function in object";


},stopRunLoop:function(){
ig.clearAnimation(this.animationId);
this.running=!1
},startRunLoop:function(){
this.stopRunLoop();
this.animationId=ig.setAnimation(this.run.bind(this));
this.running=!0
},clear:function(b){
this.context.fillStyle=b;
this.context.fillRect(0,0,this.realWidth,this.realHeight)
},run:function(){
ig.Timer.step();
this.tick=this.clock.tick();
this.delegate.run();
ig.input.clearPressed();
this.newGameClass&&(this.setGameNow(this.newGameClass),this.newGameClass=null)
},getDrawPos:null
});
ig.System.DRAW=
{
AUTHENTIC:function(b){
return Math.round(b)*this.scale
},SMOOTH:function(b){
return Math.round(b*this.scale)
},SUBPIXEL:function(b){
return b*this.scale
}
};
ig.System.drawMode=ig.System.DRAW.SMOOTH;
ig.System.SCALE={
CRISP:function(b,c){
ig.setVendorAttribute(c,"imageSmoothingEnabled",!1);
b.style.imageRendering="-moz-crisp-edges";
b.style.imageRendering="-o-crisp-edges";
b.style.imageRendering="-webkit-optimize-contrast";
b.style.imageRendering="crisp-edges";
b.style.msInterpolationMode="nearest-neighbor"
},SMOOTH:function(b,
c){
ig.setVendorAttribute(c,"imageSmoothingEnabled",!0);
b.style.imageRendering="";
b.style.msInterpolationMode=""
}
};
ig.System.scaleMode=ig.System.SCALE.SMOOTH
});
ig.baked=!0;

ig.module("impact.input").defines(function(){
ig.KEY={
MOUSE1:-1,MOUSE2:-3,MWHEEL_UP:-4,MWHEEL_DOWN:-5,BACKSPACE:8,TAB:9,ENTER:13,PAUSE:19,CAPS:20,ESC:27,SPACE:32,PAGE_UP:33,PAGE_DOWN:34,END:35,HOME:36,LEFT_ARROW:37,UP_ARROW:38,RIGHT_ARROW:39,DOWN_ARROW:40,INSERT:45,DELETE:46,_0:48,_1:49,_2:50,_3:51,_4:52,_5:53,_6:54,_7:55,_8:56,_9:57,A:65,B:66,C:67,D:68,E:69,F:70,G:71,H:72,I:73,J:74,K:75,L:76,M:77,N:78,O:79,P:80,Q:81,R:82,S:83,T:84,U:85,V:86,W:87,X:88,Y:89,Z:90,NUMPAD_0:96,NUMPAD_1:97,NUMPAD_2:98,
NUMPAD_3:99,NUMPAD_4:100,NUMPAD_5:101,NUMPAD_6:102,NUMPAD_7:103,NUMPAD_8:104,NUMPAD_9:105,MULTIPLY:106,ADD:107,SUBSTRACT:109,DECIMAL:110,DIVIDE:111,F1:112,F2:113,F3:114,F4:115,F5:116,F6:117,F7:118,F8:119,F9:120,F10:121,F11:122,F12:123,SHIFT:16,CTRL:17,ALT:18,PLUS:187,COMMA:188,MINUS:189,PERIOD:190
};
ig.Input=ig.Class.extend({
bindings:{

},actions:{

},presses:{

},locks:{

},delayedKeyup:{

},isUsingMouse:!1,isUsingKeyboard:!1,isUsingAccelerometer:!1,mouse:{
x:0,y:0
},accel:{
x:0,y:0,z:0
},initMouse:function(){
if(!this.isUsingMouse){
this.isUsingMouse=
!0;
var b=this.mousewheel.bind(this);
ig.system.canvas.addEventListener("wheel",b,!1);
ig.system.canvas.addEventListener("mousewheel",b,!1);
ig.system.canvas.addEventListener("DOMMouseScroll",b,!1);
ig.system.canvas.addEventListener("contextmenu",this.contextmenu.bind(this),!1);
ig.system.canvas.addEventListener("mousedown",this.keydown.bind(this),!1);
ig.system.canvas.addEventListener("mouseup",this.keyup.bind(this),!1);
ig.system.canvas.addEventListener("mousemove",this.mousemove.bind(this),!1);
ig.ua.touchDevice&&
(ig.system.canvas.addEventListener("touchstart",this.keydown.bind(this),!1),ig.system.canvas.addEventListener("touchend",this.keyup.bind(this),!1),ig.system.canvas.addEventListener("touchmove",this.mousemove.bind(this),!1),ig.system.canvas.addEventListener("MSPointerDown",this.keydown.bind(this),!1),ig.system.canvas.addEventListener("MSPointerUp",this.keyup.bind(this),!1),ig.system.canvas.addEventListener("MSPointerMove",this.mousemove.bind(this),!1),ig.system.canvas.style.msTouchAction="none")
}
},
initKeyboard:function(){
this.isUsingKeyboard||(this.isUsingKeyboard=!0,window.addEventListener("keydown",this.keydown.bind(this),!1),window.addEventListener("keyup",this.keyup.bind(this),!1))
},initAccelerometer:function(){
this.isUsingAccelerometer||window.addEventListener("devicemotion",this.devicemotion.bind(this),!1)
},mousewheel:function(b){
var c=this.bindings[0<(b.wheelDelta?b.wheelDelta:-1*b.detail)?ig.KEY.MWHEEL_UP:ig.KEY.MWHEEL_DOWN];
c&&(this.actions[c]=!0,this.presses[c]=!0,this.delayedKeyup[c]=
!0,b.stopPropagation(),b.preventDefault())
},mousemove:function(b){
var c=parseInt(ig.system.canvas.offsetWidth)||ig.system.realWidth,c=ig.system.scale*(c/ig.system.realWidth),d={
left:0,top:0
};
ig.system.canvas.getBoundingClientRect&&(d=ig.system.canvas.getBoundingClientRect());
b=b.touches?b.touches[0]:b;
this.mouse.x=(b.clientX-d.left)/c;
this.mouse.y=(b.clientY-d.top)/c
},contextmenu:function(b){
this.bindings[ig.KEY.MOUSE2]&&(b.stopPropagation(),b.preventDefault())
},keydown:function(b){
var c=b.target.tagName;

if(!("INPUT"==c||"TEXTAREA"==c))if(c="keydown"==b.type?b.keyCode:2==b.button?ig.KEY.MOUSE2:ig.KEY.MOUSE1,("touchstart"==b.type||"mousedown"==b.type)&&this.mousemove(b),c=this.bindings[c])this.actions[c]=!0,this.locks[c]||(this.presses[c]=!0,this.locks[c]=!0),b.stopPropagation(),b.preventDefault()
},keyup:function(b){
var c=b.target.tagName;
if(!("INPUT"==c||"TEXTAREA"==c))if(c=this.bindings["keyup"==b.type?b.keyCode:2==b.button?ig.KEY.MOUSE2:ig.KEY.MOUSE1])this.delayedKeyup[c]=!0,b.stopPropagation(),
b.preventDefault()
},devicemotion:function(b){
this.accel=b.accelerationIncludingGravity
},bind:function(b,c){
0>b?this.initMouse():0<b&&this.initKeyboard();
this.bindings[b]=c
},bindTouch:function(b,c){
var d=ig.$(b),e=this;
d.addEventListener("touchstart",function(b){
e.touchStart(b,c)
},!1);
d.addEventListener("touchend",function(b){
e.touchEnd(b,c)
},!1);
d.addEventListener("MSPointerDown",function(b){
e.touchStart(b,c)
},!1);
d.addEventListener("MSPointerUp",function(b){
e.touchEnd(b,c)
},!1)
},unbind:function(b){
this.delayedKeyup[this.bindings[b]]=
!0;
this.bindings[b]=null
},unbindAll:function(){
this.bindings={

};
this.actions={

};
this.presses={

};
this.locks={

};
this.delayedKeyup={

}
},state:function(b){
return this.actions[b]
},pressed:function(b){
return this.presses[b]
},released:function(b){
return!!this.delayedKeyup[b]
},clearPressed:function(){
for(var b in this.delayedKeyup)this.actions[b]=!1,this.locks[b]=!1;
this.delayedKeyup={

};
this.presses={

}
},touchStart:function(b,c){
this.actions[c]=!0;
this.presses[c]=!0;
b.stopPropagation();
b.preventDefault();
return!1
},
touchEnd:function(b,c){
this.delayedKeyup[c]=!0;
b.stopPropagation();
b.preventDefault();
return!1
}
})
});
ig.baked=!0;
ig.module("impact.impact").requires("dom.ready","impact.loader","impact.system","impact.input","impact.sound").defines(function(){
ig.main=function(b,c,d,e,f,g,l){
ig.system=new ig.System(b,d,e,f,g||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
ig.loader=new (l||ig.Loader)(c,ig.resources);
ig.loader.load()
}
});
ig.baked=!0;

ig.module("impact.animation").requires("impact.timer","impact.image").defines(function(){
ig.AnimationSheet=ig.Class.extend({
width:8,height:8,image:null,init:function(b,c,d){
this.width=c;
this.height=d;
this.image=new ig.Image(b)
}
});
ig.Animation=ig.Class.extend({
sheet:null,timer:null,sequence:[],flip:{
x:!1,y:!1
},pivot:{
x:0,y:0
},frame:0,tile:0,loopCount:0,alpha:1,angle:0,init:function(b,c,d,e){
this.sheet=b;
this.pivot={
x:b.width/2,y:b.height/2
};
this.timer=new ig.Timer;
this.frameTime=c;
this.sequence=d;

this.stop=!!e;
this.tile=this.sequence[0]
},rewind:function(){
this.timer.set();
this.frame=this.loopCount=0;
this.tile=this.sequence[0];
return this
},gotoFrame:function(b){
this.timer.set(this.frameTime*-b-1E-4);
this.update()
},gotoRandomFrame:function(){
this.gotoFrame(Math.floor(Math.random()*this.sequence.length))
},update:function(){
var b=Math.floor(this.timer.delta()/this.frameTime);
this.loopCount=Math.floor(b/this.sequence.length);
this.frame=this.stop&&0<this.loopCount?this.sequence.length-1:b%this.sequence.length;

this.tile=this.sequence[this.frame]
},draw:function(b,c){
var d=Math.max(this.sheet.width,this.sheet.height);
b>ig.system.width||c>ig.system.height||(0>b+d||0>c+d)||(1!=this.alpha&&(ig.system.context.globalAlpha=this.alpha),0==this.angle?this.sheet.image.drawTile(b,c,this.tile,this.sheet.width,this.sheet.height,this.flip.x,this.flip.y):(ig.system.context.save(),ig.system.context.translate(ig.system.getDrawPos(b+this.pivot.x),ig.system.getDrawPos(c+this.pivot.y)),ig.system.context.rotate(this.angle),
this.sheet.image.drawTile(-this.pivot.x,-this.pivot.y,this.tile,this.sheet.width,this.sheet.height,this.flip.x,this.flip.y),ig.system.context.restore()),1!=this.alpha&&(ig.system.context.globalAlpha=1))
}
})
});
ig.baked=!0;

ig.module("impact.entity").requires("impact.animation","impact.impact").defines(function(){
ig.Entity=ig.Class.extend({
id:0,settings:{

},size:{
x:16,y:16
},offset:{
x:0,y:0
},pos:{
x:0,y:0
},last:{
x:0,y:0
},vel:{
x:0,y:0
},accel:{
x:0,y:0
},friction:{
x:0,y:0
},maxVel:{
x:100,y:100
},zIndex:0,gravityFactor:1,standing:!1,bounciness:0,minBounceVelocity:40,anims:{

},animSheet:null,currentAnim:null,health:10,type:0,checkAgainst:0,collides:0,_killed:!1,slopeStanding:{
min:(44).toRad(),max:(136).toRad()
},init:function(b,
c,d){
this.id=++ig.Entity._lastId;
this.pos.x=this.last.x=b;
this.pos.y=this.last.y=c;
ig.merge(this,d)
},reset:function(b,c,d){
var e=this.constructor.prototype;
this.pos.x=b;
this.pos.y=c;
this.last.x=b;
this.last.y=c;
this.vel.x=e.vel.x;
this.vel.y=e.vel.y;
this.accel.x=e.accel.x;
this.accel.y=e.accel.y;
this.health=e.health;
this._killed=e._killed;
this.standing=e.standing;
this.type=e.type;
this.checkAgainst=e.checkAgainst;
this.collides=e.collides;
ig.merge(this,d)
},addAnim:function(b,c,d,e){
if(!this.animSheet)throw"No animSheet to add the animation "+
b+" to.";
c=new ig.Animation(this.animSheet,c,d,e);
this.anims[b]=c;
this.currentAnim||(this.currentAnim=c);
return c
},update:function(){
this.last.x=this.pos.x;
this.last.y=this.pos.y;
this.vel.y+=ig.game.gravity*ig.system.tick*this.gravityFactor;
this.vel.x=this.getNewVelocity(this.vel.x,this.accel.x,this.friction.x,this.maxVel.x);
this.vel.y=this.getNewVelocity(this.vel.y,this.accel.y,this.friction.y,this.maxVel.y);
var b=ig.game.collisionMap.trace(this.pos.x,this.pos.y,this.vel.x*ig.system.tick,this.vel.y*
ig.system.tick,this.size.x,this.size.y);
this.handleMovementTrace(b);
this.currentAnim&&this.currentAnim.update()
},getNewVelocity:function(b,c,d,e){
return c?(b+c*ig.system.tick).limit(-e,e):d?(c=d*ig.system.tick,0<b-c?b-c:0>b+c?b+c:0):b.limit(-e,e)
},handleMovementTrace:function(b){
this.standing=!1;
b.collision.y&&(0<this.bounciness&&Math.abs(this.vel.y)>this.minBounceVelocity?this.vel.y*=-this.bounciness:(0<this.vel.y&&(this.standing=!0),this.vel.y=0));
b.collision.x&&(this.vel.x=0<this.bounciness&&Math.abs(this.vel.x)>
this.minBounceVelocity?this.vel.x*-this.bounciness:0);
if(b.collision.slope){
var c=b.collision.slope;
if(0<this.bounciness){
var d=this.vel.x*c.nx+this.vel.y*c.ny;
this.vel.x=(this.vel.x-2*c.nx*d)*this.bounciness;
this.vel.y=(this.vel.y-2*c.ny*d)*this.bounciness
}else d=(this.vel.x*c.x+this.vel.y*c.y)/(c.x*c.x+c.y*c.y),this.vel.x=c.x*d,this.vel.y=c.y*d,c=Math.atan2(c.x,c.y),c>this.slopeStanding.min&&c<this.slopeStanding.max&&(this.standing=!0)
}this.pos=b.pos
},draw:function(){
this.currentAnim&&this.currentAnim.draw(this.pos.x-
this.offset.x-ig.game._rscreen.x,this.pos.y-this.offset.y-ig.game._rscreen.y)
},kill:function(){
ig.game.removeEntity(this)
},receiveDamage:function(b){
this.health-=b;
0>=this.health&&this.kill()
},touches:function(b){
return!(this.pos.x>=b.pos.x+b.size.x||this.pos.x+this.size.x<=b.pos.x||this.pos.y>=b.pos.y+b.size.y||this.pos.y+this.size.y<=b.pos.y)
},distanceTo:function(b){
var c=this.pos.x+this.size.x/2-(b.pos.x+b.size.x/2);
b=this.pos.y+this.size.y/2-(b.pos.y+b.size.y/2);
return Math.sqrt(c*c+b*b)
},angleTo:function(b){
return Math.atan2(b.pos.y+
b.size.y/2-(this.pos.y+this.size.y/2),b.pos.x+b.size.x/2-(this.pos.x+this.size.x/2))
},check:function(){

},collideWith:function(){

},ready:function(){

},erase:function(){

}
});
ig.Entity._lastId=0;
ig.Entity.COLLIDES={
NEVER:0,LITE:1,PASSIVE:2,ACTIVE:4,FIXED:8
};
ig.Entity.TYPE={
NONE:0,A:1,B:2,BOTH:3
};
ig.Entity.checkPair=function(b,c){
b.checkAgainst&c.type&&b.check(c);
c.checkAgainst&b.type&&c.check(b);
b.collides&&c.collides&&b.collides+c.collides>ig.Entity.COLLIDES.ACTIVE&&ig.Entity.solveCollision(b,c)
};
ig.Entity.solveCollision=
function(b,c){
var d=null;
if(b.collides==ig.Entity.COLLIDES.LITE||c.collides==ig.Entity.COLLIDES.FIXED)d=b;
else if(c.collides==ig.Entity.COLLIDES.LITE||b.collides==ig.Entity.COLLIDES.FIXED)d=c;
b.last.x+b.size.x>c.last.x&&b.last.x<c.last.x+c.size.x?(b.last.y<c.last.y?ig.Entity.seperateOnYAxis(b,c,d):ig.Entity.seperateOnYAxis(c,b,d),b.collideWith(c,"y"),c.collideWith(b,"y")):b.last.y+b.size.y>c.last.y&&b.last.y<c.last.y+c.size.y&&(b.last.x<c.last.x?ig.Entity.seperateOnXAxis(b,c,d):ig.Entity.seperateOnXAxis(c,
b,d),b.collideWith(c,"x"),c.collideWith(b,"x"))
};
ig.Entity.seperateOnXAxis=function(b,c,d){
var e=b.pos.x+b.size.x-c.pos.x;
d?(d.vel.x=-d.vel.x*d.bounciness+(b===d?c:b).vel.x,c=ig.game.collisionMap.trace(d.pos.x,d.pos.y,d==b?-e:e,0,d.size.x,d.size.y),d.pos.x=c.pos.x):(d=(b.vel.x-c.vel.x)/2,b.vel.x=-d,c.vel.x=d,d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,-e/2,0,b.size.x,b.size.y),b.pos.x=Math.floor(d.pos.x),b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,e/2,0,c.size.x,c.size.y),c.pos.x=Math.ceil(b.pos.x))
};

ig.Entity.seperateOnYAxis=function(b,c,d){
var e=b.pos.y+b.size.y-c.pos.y;
if(d){
c=b===d?c:b;
d.vel.y=-d.vel.y*d.bounciness+c.vel.y;
var f=0;
d==b&&Math.abs(d.vel.y-c.vel.y)<d.minBounceVelocity&&(d.standing=!0,f=c.vel.x*ig.system.tick);
b=ig.game.collisionMap.trace(d.pos.x,d.pos.y,f,d==b?-e:e,d.size.x,d.size.y);
d.pos.y=b.pos.y;
d.pos.x=b.pos.x
}else ig.game.gravity&&(c.standing||0<b.vel.y)?(d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,0,-(b.pos.y+b.size.y-c.pos.y),b.size.x,b.size.y),b.pos.y=d.pos.y,0<b.bounciness&&
b.vel.y>b.minBounceVelocity?b.vel.y*=-b.bounciness:(b.standing=!0,b.vel.y=0)):(d=(b.vel.y-c.vel.y)/2,b.vel.y=-d,c.vel.y=d,f=c.vel.x*ig.system.tick,d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,f,-e/2,b.size.x,b.size.y),b.pos.y=d.pos.y,b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,0,e/2,c.size.x,c.size.y),c.pos.y=b.pos.y)
}
});
ig.baked=!0;

ig.module("impact.map").defines(function(){
ig.Map=ig.Class.extend({
tilesize:8,width:1,height:1,data:[[]],name:null,init:function(b,c){
this.tilesize=b;
this.data=c;
this.height=c.length;
this.width=c[0].length;
this.pxWidth=this.width*this.tilesize;
this.pxHeight=this.height*this.tilesize
},getTile:function(b,c){
var d=Math.floor(b/this.tilesize),e=Math.floor(c/this.tilesize);
return 0<=d&&d<this.width&&0<=e&&e<this.height?this.data[e][d]:0
},setTile:function(b,c,d){
b=Math.floor(b/this.tilesize);
c=Math.floor(c/
this.tilesize);
0<=b&&b<this.width&&0<=c&&c<this.height&&(this.data[c][b]=d)
}
})
});
ig.baked=!0;

ig.module("impact.collision-map").requires("impact.map").defines(function(){
ig.CollisionMap=ig.Map.extend({
lastSlope:1,tiledef:null,init:function(b,c,f){
this.parent(b,c);
this.tiledef=f||ig.CollisionMap.defaultTileDef;
for(var g in this.tiledef)g|0>this.lastSlope&&(this.lastSlope=g|0)
},trace:function(b,c,f,g,l,p){
var j={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},n=Math.ceil(Math.max(Math.abs(f),Math.abs(g))/this.tilesize);
if(1<n)for(var q=f/n,r=g/n,s=0;
s<n&&(q||r)&&!(this._traceStep(j,
b,c,q,r,l,p,f,g,s),b=j.pos.x,c=j.pos.y,j.collision.x&&(f=q=0),j.collision.y&&(g=r=0),j.collision.slope);
s++);
else this._traceStep(j,b,c,f,g,l,p,f,g,0);
return j
},_traceStep:function(b,c,f,g,l,p,j,n,q,r){
b.pos.x+=g;
b.pos.y+=l;
var s=0;
if(g){
var u=0<g?p:0,t=0>g?this.tilesize:0,s=Math.max(Math.floor(f/this.tilesize),0),y=Math.min(Math.ceil((f+j)/this.tilesize),this.height);
g=Math.floor((b.pos.x+u)/this.tilesize);
var B=Math.floor((c+u)/this.tilesize);
if(0<r||g==B||0>B||B>=this.width)B=-1;
if(0<=g&&g<this.width)for(var F=
s;
F<y&&!(-1!=B&&(s=this.data[F][B],1<s&&s<=this.lastSlope&&this._checkTileDef(b,s,c,f,n,q,p,j,B,F)));
F++)if(s=this.data[F][g],1==s||s>this.lastSlope||1<s&&this._checkTileDef(b,s,c,f,n,q,p,j,g,F)){
if(1<s&&s<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=s;
c=b.pos.x=g*this.tilesize-u+t;
n=0;
break
}
}if(l){
u=0<l?j:0;
l=0>l?this.tilesize:0;
s=Math.max(Math.floor(b.pos.x/this.tilesize),0);
t=Math.min(Math.ceil((b.pos.x+p)/this.tilesize),this.width);
F=Math.floor((b.pos.y+u)/this.tilesize);

y=Math.floor((f+u)/this.tilesize);
if(0<r||F==y||0>y||y>=this.height)y=-1;
if(0<=F&&F<this.height)for(g=s;
g<t&&!(-1!=y&&(s=this.data[y][g],1<s&&s<=this.lastSlope&&this._checkTileDef(b,s,c,f,n,q,p,j,g,y)));
g++)if(s=this.data[F][g],1==s||s>this.lastSlope||1<s&&this._checkTileDef(b,s,c,f,n,q,p,j,g,F)){
if(1<s&&s<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=s;
b.pos.y=F*this.tilesize-u+l;
break
}
}
},_checkTileDef:function(b,c,f,g,l,p,j,n,q,r){
var s=this.tiledef[c];
if(!s)return!1;
c=(s[2]-
s[0])*this.tilesize;
var u=(s[3]-s[1])*this.tilesize,t=s[4];
j=f+l+(0>u?j:0)-(q+s[0])*this.tilesize;
n=g+p+(0<c?n:0)-(r+s[1])*this.tilesize;
if(0<c*n-u*j){
if(0>l*-u+p*c)return t;
q=Math.sqrt(c*c+u*u);
r=u/q;
q=-c/q;
var y=j*r+n*q,s=r*y,y=q*y;
if(s*s+y*y>=l*l+p*p)return t||0.5>c*(n-p)-u*(j-l);
b.pos.x=f+l-s;
b.pos.y=g+p-y;
b.collision.slope={
x:c,y:u,nx:r,ny:q
};
return!0
}return!1
}
});
var b=1/3,c=2/3;
ig.CollisionMap.defaultTileDef={
5:[0,1,1,c,!0],6:[0,c,1,b,!0],7:[0,b,1,0,!0],3:[0,1,1,0.5,!0],4:[0,0.5,1,0,!0],2:[0,
1,1,0,!0],10:[0.5,1,1,0,!0],21:[0,1,0.5,0,!0],32:[c,1,1,0,!0],43:[b,1,c,0,!0],54:[0,1,b,0,!0],27:[0,0,1,b,!0],28:[0,b,1,c,!0],29:[0,c,1,1,!0],25:[0,0,1,0.5,!0],26:[0,0.5,1,1,!0],24:[0,0,1,1,!0],11:[0,0,0.5,1,!0],22:[0.5,0,1,1,!0],33:[0,0,b,1,!0],44:[b,0,c,1,!0],55:[c,0,1,1,!0],16:[1,b,0,0,!0],17:[1,c,0,b,!0],18:[1,1,0,c,!0],14:[1,0.5,0,0,!0],15:[1,1,0,0.5,!0],13:[1,1,0,0,!0],8:[0.5,1,0,0,!0],19:[1,1,0.5,0,!0],30:[b,1,0,0,!0],41:[c,1,b,0,!0],52:[1,1,c,0,!0],38:[1,c,0,1,!0],39:[1,b,0,c,!0],40:[1,0,
0,b,!0],36:[1,0.5,0,1,!0],37:[1,0,0,0.5,!0],35:[1,0,0,1,!0],9:[1,0,0.5,1,!0],20:[0.5,0,0,1,!0],31:[1,0,c,1,!0],42:[c,0,b,1,!0],53:[b,0,0,1,!0],12:[0,0,1,0,!1],23:[1,1,0,1,!1],34:[1,0,1,1,!1],45:[0,1,0,0,!1]
};
ig.CollisionMap.staticNoCollision={
trace:function(b,c,f,g){
return{
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b+f,y:c+g
},tile:{
x:0,y:0
}
}
}
}
});
ig.baked=!0;

ig.module("impact.background-map").requires("impact.map","impact.image").defines(function(){
ig.BackgroundMap=ig.Map.extend({
tiles:null,scroll:{
x:0,y:0
},distance:1,repeat:!1,tilesetName:"",foreground:!1,enabled:!0,preRender:!1,preRenderedChunks:null,chunkSize:512,debugChunks:!1,anims:{

},init:function(b,c,d){
this.parent(b,c);
this.setTileset(d)
},setTileset:function(b){
this.tilesetName=b instanceof ig.Image?b.path:b;
this.tiles=new ig.Image(this.tilesetName);
this.preRenderedChunks=null
},setScreenPos:function(b,
c){
this.scroll.x=b/this.distance;
this.scroll.y=c/this.distance
},preRenderMapToChunks:function(){
var b=this.width*this.tilesize*ig.system.scale,c=this.height*this.tilesize*ig.system.scale;
this.chunkSize=Math.min(Math.max(b,c),this.chunkSize);
var d=Math.ceil(b/this.chunkSize),e=Math.ceil(c/this.chunkSize);
this.preRenderedChunks=[];
for(var f=0;
f<e;
f++){
this.preRenderedChunks[f]=[];
for(var g=0;
g<d;
g++)this.preRenderedChunks[f][g]=this.preRenderChunk(g,f,g==d-1?b-g*this.chunkSize:this.chunkSize,f==e-1?
c-f*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,c,d,e){
var f=d/this.tilesize/ig.system.scale+1,g=e/this.tilesize/ig.system.scale+1,l=b*this.chunkSize/ig.system.scale%this.tilesize,p=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var j=ig.$new("canvas");
j.width=d;
j.height=e;
j.retinaResolutionEnabled=!1;
e=j.getContext("2d");
ig.System.scaleMode(j,e);
d=ig.system.context;

ig.system.context=e;
for(e=0;
e<f;
e++)for(var n=0;
n<g;
n++)if(e+b<this.width&&n+c<this.height){
var q=this.data[n+c][e+b];
q&&this.tiles.drawTile(e*this.tilesize-l,n*this.tilesize-p,q-1,this.tilesize)
}ig.system.context=d;
return j
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
if(this.repeat)var d=
this.width*this.tilesize*ig.system.scale,b=(b%d+d)%d,d=this.height*this.tilesize*ig.system.scale,c=(c%d+d)%d;
var d=Math.max(Math.floor(b/this.chunkSize),0),e=Math.max(Math.floor(c/this.chunkSize),0),f=Math.ceil((b+ig.system.realWidth)/this.chunkSize),g=Math.ceil((c+ig.system.realHeight)/this.chunkSize),l=this.preRenderedChunks[0].length,p=this.preRenderedChunks.length;
this.repeat||(f=Math.min(f,l),g=Math.min(g,p));
for(var j=0;
e<g;
e++){
for(var n=0,q=d;
q<f;
q++){
var r=this.preRenderedChunks[e%p][q%l],
s=-b+q*this.chunkSize-n,u=-c+e*this.chunkSize-j;
ig.system.context.drawImage(r,s,u);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle="#f0f",ig.system.context.strokeRect(s,u,this.chunkSize,this.chunkSize));
this.repeat&&r.width<this.chunkSize&&s+r.width<ig.system.realWidth&&(n+=this.chunkSize-r.width,f++)
}this.repeat&&r.height<this.chunkSize&&u+r.height<ig.system.realHeight&&(j+=this.chunkSize-r.height,g++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),
e=(this.scroll.y/this.tilesize).toInt(),f=this.scroll.x%this.tilesize,g=this.scroll.y%this.tilesize,l=-f-this.tilesize,f=ig.system.width+this.tilesize-f,p=ig.system.height+this.tilesize-g,j=-1,g=-g-this.tilesize;
g<p;
j++,g+=this.tilesize){
var n=j+e;
if(n>=this.height||0>n){
if(!this.repeat)continue;
n=(n%this.height+this.height)%this.height
}for(var q=-1,r=l;
r<f;
q++,r+=this.tilesize){
b=q+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=(b%this.width+this.width)%this.width
}if(b=this.data[n][b])(c=this.anims[b-
1])?c.draw(r,g):this.tiles.drawTile(r,g,b-1,this.tilesize)
}
}
}
})
});
ig.baked=!0;

ig.module("impact.game").requires("impact.impact","impact.entity","impact.collision-map","impact.background-map").defines(function(){
ig.Game=ig.Class.extend({
clearColor:"#000000",gravity:0,screen:{
x:0,y:0
},_rscreen:{
x:0,y:0
},entities:[],namedEntities:{

},collisionMap:ig.CollisionMap.staticNoCollision,backgroundMaps:[],backgroundAnims:{

},autoSort:!1,sortBy:null,cellSize:64,_deferredKill:[],_levelToLoad:null,_doSortEntities:!1,staticInstantiate:function(){
this.sortBy=this.sortBy||ig.Game.SORT.Z_INDEX;

ig.game=this;
return null
},loadLevel:function(b){
this.screen={
x:0,y:0
};
this.entities=[];
this.namedEntities={

};
for(var c=0;
c<b.entities.length;
c++){
var d=b.entities[c];
this.spawnEntity(d.type,d.x,d.y,d.settings)
}this.sortEntities();
this.collisionMap=ig.CollisionMap.staticNoCollision;
this.backgroundMaps=[];
for(c=0;
c<b.layer.length;
c++)if(d=b.layer[c],"collision"==d.name)this.collisionMap=new ig.CollisionMap(d.tilesize,d.data);
else{
var e=new ig.BackgroundMap(d.tilesize,d.data,d.tilesetName);
e.anims=this.backgroundAnims[d.tilesetName]||
{

};
e.repeat=d.repeat;
e.distance=d.distance;
e.foreground=!!d.foreground;
e.preRender=!!d.preRender;
e.name=d.name;
this.backgroundMaps.push(e)
}for(c=0;
c<this.entities.length;
c++)this.entities[c].ready()
},loadLevelDeferred:function(b){
this._levelToLoad=b
},getMapByName:function(b){
if("collision"==b)return this.collisionMap;
for(var c=0;
c<this.backgroundMaps.length;
c++)if(this.backgroundMaps[c].name==b)return this.backgroundMaps[c];
return null
},getEntityByName:function(b){
return this.namedEntities[b]
},getEntitiesByType:function(b){
b=
"string"===typeof b?ig.global[b]:b;
for(var c=[],d=0;
d<this.entities.length;
d++){
var e=this.entities[d];
e instanceof b&&!e._killed&&c.push(e)
}return c
},spawnEntity:function(b,c,d,e){
var f="string"===typeof b?ig.global[b]:b;
if(!f)throw"Can't spawn entity of type "+b;
b=new f(c,d,e||{

});
this.entities.push(b);
b.name&&(this.namedEntities[b.name]=b);
return b
},sortEntities:function(){
this.entities.sort(this.sortBy)
},sortEntitiesDeferred:function(){
this._doSortEntities=!0
},removeEntity:function(b){
b.name&&
delete this.namedEntities[b.name];
b._killed=!0;
b.type=ig.Entity.TYPE.NONE;
b.checkAgainst=ig.Entity.TYPE.NONE;
b.collides=ig.Entity.COLLIDES.NEVER;
this._deferredKill.push(b)
},run:function(){
this.update();
this.draw()
},update:function(){
this._levelToLoad&&(this.loadLevel(this._levelToLoad),this._levelToLoad=null);
this.updateEntities();
this.checkEntities();
for(var b=0;
b<this._deferredKill.length;
b++)this._deferredKill[b].erase(),this.entities.erase(this._deferredKill[b]);
this._deferredKill=[];
if(this._doSortEntities||
this.autoSort)this.sortEntities(),this._doSortEntities=!1;
for(var c in this.backgroundAnims){
var b=this.backgroundAnims[c],d;
for(d in b)b[d].update()
}
},updateEntities:function(){
for(var b=0;
b<this.entities.length;
b++){
var c=this.entities[b];
c._killed||c.update()
}
},draw:function(){
this.clearColor&&ig.system.clear(this.clearColor);
this._rscreen.x=ig.system.getDrawPos(this.screen.x)/ig.system.scale;
this._rscreen.y=ig.system.getDrawPos(this.screen.y)/ig.system.scale;
var b;
for(b=0;
b<this.backgroundMaps.length;
b++){
var c=
this.backgroundMaps[b];
if(c.foreground)break;
c.setScreenPos(this.screen.x,this.screen.y);
c.draw()
}this.drawEntities();
for(b;
b<this.backgroundMaps.length;
b++)c=this.backgroundMaps[b],c.setScreenPos(this.screen.x,this.screen.y),c.draw()
},drawEntities:function(){
for(var b=0;
b<this.entities.length;
b++)this.entities[b].draw()
},checkEntities:function(){
for(var b={

},c=0;
c<this.entities.length;
c++){
var d=this.entities[c];
if(!(d.type==ig.Entity.TYPE.NONE&&d.checkAgainst==ig.Entity.TYPE.NONE&&d.collides==ig.Entity.COLLIDES.NEVER))for(var e=
{

},f=Math.floor(d.pos.y/this.cellSize),g=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,l=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,p=Math.floor(d.pos.x/this.cellSize);
p<g;
p++)for(var j=f;
j<l;
j++)if(b[p])if(b[p][j]){
for(var n=b[p][j],q=0;
q<n.length;
q++)d.touches(n[q])&&!e[n[q].id]&&(e[n[q].id]=!0,ig.Entity.checkPair(d,n[q]));
n.push(d)
}else b[p][j]=[d];
else b[p]={

},b[p][j]=[d]
}
}
});
ig.Game.SORT={
Z_INDEX:function(b,c){
return b.zIndex-c.zIndex
},POS_X:function(b,c){
return b.pos.x+b.size.x-(c.pos.x+
c.size.x)
},POS_Y:function(b,c){
return b.pos.y+b.size.y-(c.pos.y+c.size.y)
}
}
});
ig.baked=!0;
ig.module("plugins.patches.user-agent-patch").defines(function(){
ig.ua.touchDevice="ontouchstart"in window||window.navigator.msMaxTouchPoints||window.navigator.maxTouchPoints;
ig.ua.is_mac="MacIntel"===navigator.platform;
ig.ua.iOS=ig.ua.touchDevice&&ig.ua.is_mac||ig.ua.iOS;
ig.ua.mobile=ig.ua.iOS||ig.ua.mobile
});
ig.baked=!0;

ig.module("plugins.patches.webkit-image-smoothing-patch").defines(function(){
ig.System&&(ig.System.SCALE={
CRISP:function(b,c){
c.imageSmoothingEnabled=c.msImageSmoothingEnabled=c.mozImageSmoothingEnabled=c.oImageSmoothingEnabled=!1;
b.style.imageRendering="-moz-crisp-edges";
b.style.imageRendering="-o-crisp-edges";
b.style.imageRendering="-webkit-optimize-contrast";
b.style.imageRendering="crisp-edges";
b.style.msInterpolationMode="nearest-neighbor"
},SMOOTH:function(b,c){
c.imageSmoothingEnabled=c.msImageSmoothingEnabled=
c.mozImageSmoothingEnabled=c.oImageSmoothingEnabled=!0;
b.style.imageRendering="";
b.style.msInterpolationMode=""
}
},ig.System.scaleMode=ig.System.SCALE.SMOOTH)
});
ig.baked=!0;

ig.module("plugins.patches.windowfocus-onMouseDown-patch").requires("impact.input").defines(function(){
var b=!1;
try{
b=window.self!==window.top,!1===b&&(b=0<window.frames.length)
}catch(c){
b=!0
}ig.Input.inject({
keydown:function(c){
var e=c.target.tagName;
if(!("INPUT"==e||"TEXTAREA"==e))if(e="keydown"==c.type?c.keyCode:2==c.button?ig.KEY.MOUSE2:ig.KEY.MOUSE1,b&&0>e&&window.focus(),("touchstart"==c.type||"mousedown"==c.type)&&this.mousemove(c),e=this.bindings[e])this.actions[e]=!0,this.locks[e]||(this.presses[e]=
!0,this.locks[e]=!0),c.stopPropagation(),c.preventDefault()
}
})
});
ig.baked=!0;

ig.module("plugins.patches.input-patch").requires("impact.input").defines(function(){
ig.Input.inject({
mousemove:function(b){
var c=ig.system.scale*(ig.system.realWidth/ig.system.realWidth),d={
left:0,top:0
};
ig.system.canvas.getBoundingClientRect&&(d=ig.system.canvas.getBoundingClientRect());
b=b.touches?b.touches[0]:b;
this.mouse.x=(b.clientX-d.left)/c;
this.mouse.y=(b.clientY-d.top)/c;
try{
ig.soundHandler.unlockWebAudio()
}catch(e){

}
},keyup:function(b){
var c=b.target.tagName;
if(!("INPUT"==c||"TEXTAREA"==
c))if(c=this.bindings["keyup"==b.type?b.keyCode:2==b.button?ig.KEY.MOUSE2:ig.KEY.MOUSE1]){
this.delayedKeyup[c]=!0;
b.stopPropagation();
b.preventDefault();
if(ig.visibilityHandler)ig.visibilityHandler.onChange("focus");
try{
ig.soundHandler.unlockWebAudio()
}catch(d){

}
}
}
})
});
ig.baked=!0;

ig.module("plugins.font.font-info").requires("impact.impact").defines(function(){
ig.FontInfo=ig.Class.extend({
fonts:[{
name:"Lobster",source:"media/fonts/lobster.ttf"
},{
name:"Coolvetica",source:"media/fonts/coolvetica rg.ttf"
},{
name:"Bebasneue",source:"media/fonts/bebasneue.ttf"
},{
name:"Marlboro",source:"media/fonts/marlboro.ttf"
}],init:function(){
this.registerCssFont()
},registerCssFont:function(){
var b=[{
ext:"ttf",format:"truetype"
}];
this.fonts=[];
for(var c in fonts){
var d={

};
d.name=fonts[c];
d.source=
"media/fonts/"+fonts[c];
this.fonts.push(d)
}if(0<this.fonts.length){
c=document.createElement("style");
c.type="text/css";
for(var d="",e=0;
e<this.fonts.length;
e++){
for(var f=this.fonts[e],d=d+("@font-face {
font-family: '"+f.name+"';
src:"),g=0;
g<b.length;
g++){
var l=b[g],l="url('"+f.source+"."+l.ext+"') format('"+l.format+"')";
g<b.length-1&&(l+=",");
d+=l
}d+="
}"
}c.appendChild(document.createTextNode(d));
document.head.appendChild(c)
}
},isValid:function(){
for(var b=0;
b<this.fonts.length;
b++)if(!this._isValidName(this.fonts[b].source))return!1;

return!0
},_isValidName:function(b){
return-1==b.search(/^[a-z0-9-\/]+$/)?!1:!0
}
})
});
ig.baked=!0;

ig.module("plugins.font.font-loader").requires("impact.impact","plugins.font.font-info","impact.loader").defines(function(){
ig.FontLoader=ig.Class.extend({
fontInfo:new ig.FontInfo,onload:!1,onerror:!1,init:function(b,c){
this.onload=b;
this.onerror=c
},load:function(){
this.fontInfo.isValid()?this._loadByLib():console.error("Only lowercased alphanumeric and dash are allowed for font file name!. Please check the font path")
},_loadByLib:function(){
for(var b=[],c=0;
c<this.fontInfo.fonts.length;
c++){
var d=
new FontFaceObserver(this.fontInfo.fonts[c].name);
b.push(d.load())
}Promise.all(b).then(this.onload).catch(this.onerror)
}
});
ig.Loader.inject({
parentLoad:!1,load:function(){
this.parentLoad=this.parent;
(new ig.FontLoader(this.onFontLoad.bind(this),this.onFontError.bind(this))).load()
},onFontLoad:function(){
this.parentLoad()
},onFontError:function(){
console.error("Font is not loaded");
this.parentLoad()
}
})
});
ig.baked=!0;

ig.module("plugins.handlers.dom-handler").defines(function(){
ig.DomHandler=ig.Class.extend({
JQUERYAVAILABLE:!1,init:function(){
this.JQUERYAVAILABLE=this._jqueryAvailable()
},_jqueryAvailable:function(){
return"undefined"!==typeof jQuery
},addEvent:function(b,c,d,e){
if(this.JQUERYAVAILABLE)b.on(c,d);
else b.addEventListener(c,d,e)
},create:function(b){
return this.JQUERYAVAILABLE?$("<"+b+">"):ig.$new(b)
},getElementByClass:function(b){
return this.JQUERYAVAILABLE?$("."+b):document.getElementsByClassName(b)
},
getElementById:function(b){
return this.JQUERYAVAILABLE?0<$(b).length?$(b):null:ig.$(b)
},appendChild:function(b,c){
this.JQUERYAVAILABLE?b.append(c):b.appendChild(c)
},appendToBody:function(b){
this.JQUERYAVAILABLE?$("body").append(b):document.body.appendChild(b)
},resize:function(b,c,d){
if(this.JQUERYAVAILABLE)b.width(c.toFixed(2)),b.height(d.toFixed(2));
else{
var e=b.style.visibility;
c="width:"+c.toFixed(2)+"px;
 height:"+d.toFixed(2)+"px;
";
this.attr(b,"style",c);
b.style.visibility=e
}
},resizeOffsetLeft:function(b,
c,d,e){
if(this.JQUERYAVAILABLE)b.width(c.toFixed(2)),b.height(d.toFixed(2)),b.css("left",e);
else{
var f=b.style.visibility;
c="width:"+c.toFixed(2)+"px;
 height:"+d.toFixed(2)+"px;
 left: "+e.toFixed(2)+"px;
";
this.attr(b,"style",c);
b.style.visibility=f
}
},resizeOffset:function(b,c,d,e,f){
if(this.JQUERYAVAILABLE)b.width(c.toFixed(2)),b.height(d.toFixed(2)),b.css("left",e),b.css("top",f);
else{
var g=b.style.visibility;
c="width:"+c.toFixed(2)+"px;
 height:"+d.toFixed(2)+"px;
 left: "+e.toFixed(2)+"px;
 top: "+
f.toFixed(2)+"px;
";
this.attr(b,"style",c);
b.style.visibility=g
}
},css:function(b,c){
if(this.JQUERYAVAILABLE)b.css(c);
else{
var d="",e;
for(e in c)d+=e+":"+c[e]+";
";
this.attr(b,"style",d)
}
},getOffsets:function(b){
return this.JQUERYAVAILABLE?(b=b.offset(),{
left:b.left,top:b.top
}):{
left:b.offsetLeft,top:b.offsetTop
}
},attr:function(b,c,d){
if("undefined"===typeof d)return this.JQUERYAVAILABLE?b.attr(c):b.getAttribute(c);
this.JQUERYAVAILABLE?b.attr(c,d):b.setAttribute(c,d)
},show:function(b){
b&&"undefined"!==
typeof b&&(this.JQUERYAVAILABLE?(b.show(),b.css("visibility","visible")):b&&(b.style?b.style.visibility="visible":b[0]&&(b[0].style.visibility="visible")))
},hide:function(b){
b&&"undefined"!==typeof b&&(this.JQUERYAVAILABLE?(b.hide(),b.css("visibility","hidden")):b&&(b.style?b.style.visibility="hidden":b[0]&&(b[0].style.visibility="hidden")))
},getQueryVariable:function(b){
for(var c=window.location.search.substring(1).split("&"),d=0;
d<c.length;
d++){
var e=c[d].match(/([^=]+?)=(.+)/);
if(e&&decodeURIComponent(e[1])==
b)return decodeURIComponent(e[2])
}
},forcedDeviceDetection:function(){
var b=this.getQueryVariable("device");
if(b)switch(b){
case "mobile":console.log("serving mobile version ...");
ig.ua.mobile=!0;
break;
case "desktop":console.log("serving desktop version ...");
ig.ua.mobile=!1;
break;
default:console.log("serving universal version ...")
}else console.log("serving universal version ...")
},forcedDeviceRotation:function(){
var b=this.getQueryVariable("force-rotate");
if(b)switch(b){
case "portrait":console.log("force rotate to portrait");

window.orientation=0;
break;
case "landscape":console.log("force rotate to horizontal");
window.orientation=90;
break;
default:alert("wrong command/type in param force-rotate. Defaulting value to portrait"),window.orientation=0
}
}
})
});
ig.baked=!0;

ig.module("plugins.data.vector").defines(function(){
Vector2=function(b,c){
this.x=b||0;
this.y=c||0
};
Vector2.prototype={
valType:"number",neg:function(){
this.x=-this.x;
this.y=-this.y;
return this
},row:function(b){
typeof b===this.valType&&(this.y=b);
return this.y
},col:function(b){
typeof b===this.valType&&(this.x=b);
return this.x
},add:function(b){
b instanceof Vector2?(this.x+=b.x,this.y+=b.y):(this.x+=b,this.y+=b);
return this
},sub:function(b){
b instanceof Vector2?(this.x-=b.x,this.y-=b.y):(this.x-=b,this.y-=
b);
return this
},mul:function(b){
b instanceof Vector2?(this.x*=b.x,this.y*=b.y):(this.x*=b,this.y*=b);
return this
},div:function(b){
b instanceof Vector2?(0!=b.x&&(this.x/=b.x),0!=b.y&&(this.y/=b.y)):0!=b&&(this.x/=b,this.y/=b);
return this
},equals:function(b){
return this.x==b.x&&this.y==b.y
},dot:function(b){
return this.x*b.x+this.y*b.y
},cross:function(b){
return this.x*b.y-this.y*b.x
},length:function(){
return Math.sqrt(this.dot(this))
},norm:function(){
return this.divide(this.length())
},min:function(){
return Math.min(this.x,
this.y)
},max:function(){
return Math.max(this.x,this.y)
},toAngles:function(){
return-Math.atan2(-this.y,this.x)
},angleTo:function(b){
return Math.acos(this.dot(b)/(this.length()*b.length()))
},toArray:function(b){
return[this.x,this.y].slice(0,b||2)
},clone:function(){
return new Vector2(this.x,this.y)
},set:function(b,c){
this.x=b;
this.y=c;
return this
},unit:function(){
var b=this.length();
if(0<b)return new Vector2(this.x/b,this.y/b);
throw"Divide by 0 error in unitVector function of vector:"+this;

},turnRight:function(){
var b=
this.x;
this.x=-this.y;
this.y=b;
return this
},turnLeft:function(){
var b=this.x;
this.x=this.y;
this.y=-b;
return this
},rotate:function(b){
var c=this.clone();
this.x=c.x*Math.cos(b)-c.y*Math.sin(b);
this.y=c.x*Math.sin(b)+c.y*Math.cos(b);
return this
}
};
Vector2.negative=function(b){
return new Vector2(-b.x,-b.y)
};
Vector2.add=function(b,c){
return c instanceof Vector2?new Vector2(b.x+c.x,b.y+c.y):new Vector2(b.x+v,b.y+v)
};
Vector2.subtract=function(b,c){
return c instanceof Vector2?new Vector2(b.x-c.x,b.y-c.y):
new Vector2(b.x-v,b.y-v)
};
Vector2.multiply=function(b,c){
return c instanceof Vector2?new Vector2(b.x*c.x,b.y*c.y):new Vector2(b.x*v,b.y*v)
};
Vector2.divide=function(b,c){
return c instanceof Vector2?new Vector2(b.x/c.x,b.y/c.y):new Vector2(b.x/v,b.y/v)
};
Vector2.equals=function(b,c){
return b.x==c.x&&b.y==c.y
};
Vector2.dot=function(b,c){
return b.x*c.x+b.y*c.y
};
Vector2.cross=function(b,c){
return b.x*c.y-b.y*c.x
}
});
ig.baked=!0;

ig.module("plugins.handlers.size-handler").requires("plugins.data.vector").defines(function(){
ig.SizeHandler=ig.Class.extend({
portraitMode:!0,disableStretchToFitOnMobileFlag:!1,enableStretchToFitOnAntiPortraitModeFlag:!0,enableScalingLimitsOnMobileFlag:!1,minScalingOnMobile:0,maxScalingOnMobile:1,enableStretchToFitOnDesktopFlag:!1,enableScalingLimitsOnDesktopFlag:!1,minScalingOnDesktop:0,maxScalingOnDesktop:1,desktop:{
actualSize:new Vector2(window.innerWidth,window.innerHeight),actualResolution:new Vector2(640,
720)
},mobile:{
actualSize:new Vector2(window.innerWidth,window.innerHeight),actualResolution:new Vector2(640,720)
},windowSize:new Vector2(window.innerWidth,window.innerHeight),scaleRatioMultiplier:new Vector2(1,1),sizeRatio:new Vector2(1,1),scale:1,domHandler:null,dynamicClickableEntityDivs:{

},coreDivsToResize:["#canvas","#play","#orientate"],adsToResize:{
MobileAdInGamePreroll:{
"box-width":_SETTINGS.Ad.Mobile.Preroll.Width+2,"box-height":_SETTINGS.Ad.Mobile.Preroll.Height+20
},MobileAdInGameEnd:{
"box-width":_SETTINGS.Ad.Mobile.End.Width+
2,"box-height":_SETTINGS.Ad.Mobile.End.Height+20
},MobileAdInGamePreroll2:{
"box-width":_SETTINGS.Ad.Mobile.Preroll.Width+2,"box-height":_SETTINGS.Ad.Mobile.Preroll.Height+20
},MobileAdInGameEnd2:{
"box-width":_SETTINGS.Ad.Mobile.End.Width+2,"box-height":_SETTINGS.Ad.Mobile.End.Height+20
},MobileAdInGamePreroll3:{
"box-width":_SETTINGS.Ad.Mobile.Preroll.Width+2,"box-height":_SETTINGS.Ad.Mobile.Preroll.Height+20
},MobileAdInGameEnd3:{
"box-width":_SETTINGS.Ad.Mobile.End.Width+2,"box-height":_SETTINGS.Ad.Mobile.End.Height+
20
}
},init:function(b){
this.domHandler=b;
if("undefined"===typeof b)throw"undefined Dom Handler for Size Handler";
this.sizeCalcs();
this.eventListenerSetup();
this.samsungFix()
},sizeCalcs:function(){
this.windowSize=new Vector2(window.innerWidth,window.innerHeight);
if(ig.ua.mobile){
this.mobile.actualSize=new Vector2(window.innerWidth,window.innerHeight);
var b=new Vector2(this.mobile.actualResolution.x,this.mobile.actualResolution.y);
this.scaleRatioMultiplier=new Vector2(this.mobile.actualSize.x/b.x,this.mobile.actualSize.y/
b.y);
if(this.disableStretchToFitOnMobileFlag){
var c=Math.min(this.scaleRatioMultiplier.x,this.scaleRatioMultiplier.y);
this.enableScalingLimitsOnMobileFlag&&(c=c.limit(this.minScalingOnMobile,this.maxScalingOnMobile));
this.mobile.actualSize.x=b.x*c;
this.mobile.actualSize.y=b.y*c;
this.scaleRatioMultiplier.x=c;
this.scaleRatioMultiplier.y=c
}else this.sizeRatio.x=this.scaleRatioMultiplier.x,this.sizeRatio.y=this.scaleRatioMultiplier.y,this.scaleRatioMultiplier.x=1,this.scaleRatioMultiplier.y=1
}else this.desktop.actualSize=
new Vector2(window.innerWidth,window.innerHeight),b=new Vector2(this.desktop.actualResolution.x,this.desktop.actualResolution.y),this.scaleRatioMultiplier=new Vector2(this.desktop.actualSize.x/b.x,this.desktop.actualSize.y/b.y),this.enableStretchToFitOnDesktopFlag?(this.sizeRatio.x=this.scaleRatioMultiplier.x,this.sizeRatio.y=this.scaleRatioMultiplier.y,this.scaleRatioMultiplier.x=1,this.scaleRatioMultiplier.y=1):(c=Math.min(this.scaleRatioMultiplier.x,this.scaleRatioMultiplier.y),this.enableScalingLimitsOnDesktopFlag&&
(c=c.limit(this.minScalingOnDesktop,this.maxScalingOnDesktop)),this.desktop.actualSize.x=b.x*c,this.desktop.actualSize.y=b.y*c,this.scaleRatioMultiplier.x=c,this.scaleRatioMultiplier.y=c)
},resizeLayers:function(){
for(var b=0;
b<this.coreDivsToResize.length;
b++){
var c=ig.domHandler.getElementById(this.coreDivsToResize[b]);
if(ig.ua.mobile)if(this.disableStretchToFitOnMobileFlag){
var d=Math.floor(ig.sizeHandler.windowSize.x/2-ig.sizeHandler.mobile.actualSize.x/2),e=Math.floor(ig.sizeHandler.windowSize.y/
2-ig.sizeHandler.mobile.actualSize.y/2);
0>d&&(d=0);
0>e&&(e=0);
ig.domHandler.resizeOffset(c,Math.floor(ig.sizeHandler.mobile.actualSize.x),Math.floor(ig.sizeHandler.mobile.actualSize.y),d,e);
var f=!1;
if(this.portraitMode?window.innerHeight<window.innerWidth:window.innerHeight>window.innerWidth)if(this.enableStretchToFitOnAntiPortraitModeFlag)ig.domHandler.resizeOffset(c,Math.floor(window.innerWidth),Math.floor(window.innerHeight),0,0);
else{
var f=new Vector2(window.innerWidth/this.mobile.actualResolution.y,
window.innerHeight/this.mobile.actualResolution.x),d=Math.min(f.x,f.y),f=this.mobile.actualResolution.y*d,g=this.mobile.actualResolution.x*d,d=Math.floor(ig.sizeHandler.windowSize.x/2-f/2),e=Math.floor(ig.sizeHandler.windowSize.y/2-g/2);
0>d&&(d=0);
0>e&&(e=0);
ig.domHandler.resizeOffset(c,Math.floor(f),Math.floor(g),d,e)
}
}else ig.domHandler.resize(c,Math.floor(ig.sizeHandler.mobile.actualSize.x),Math.floor(ig.sizeHandler.mobile.actualSize.y));
else this.enableStretchToFitOnDesktopFlag?ig.domHandler.resize(c,
Math.floor(ig.sizeHandler.desktop.actualSize.x),Math.floor(ig.sizeHandler.desktop.actualSize.y)):(d=Math.floor(ig.sizeHandler.windowSize.x/2-ig.sizeHandler.desktop.actualSize.x/2),e=Math.floor(ig.sizeHandler.windowSize.y/2-ig.sizeHandler.desktop.actualSize.y/2),0>d&&(d=0),0>e&&(e=0),ig.domHandler.resizeOffset(c,Math.floor(ig.sizeHandler.desktop.actualSize.x),Math.floor(ig.sizeHandler.desktop.actualSize.y),d,e))
}for(var l in this.adsToResize)b=ig.domHandler.getElementById("#"+l),c=ig.domHandler.getElementById("#"+
l+"-Box"),f=(window.innerWidth-this.adsToResize[l]["box-width"])/2+"px",d=(window.innerHeight-this.adsToResize[l]["box-height"])/2+"px",b&&ig.domHandler.css(b,{
width:window.innerWidth,height:window.innerHeight
}),c&&ig.domHandler.css(c,{
left:f,top:d
});
b=ig.domHandler.getElementById("#canvas");
c=ig.domHandler.getOffsets(b);
b=c.left;
c=c.top;
f=Math.min(ig.sizeHandler.scaleRatioMultiplier.x,ig.sizeHandler.scaleRatioMultiplier.y);
for(l in this.dynamicClickableEntityDivs){
d=ig.domHandler.getElementById("#"+
l);
if(ig.ua.mobile){
var g=this.dynamicClickableEntityDivs[l].entity_pos_x,p=this.dynamicClickableEntityDivs[l].entity_pos_y,j=this.dynamicClickableEntityDivs[l].width,e=this.dynamicClickableEntityDivs[l].height;
this.disableStretchToFitOnMobileFlag?(g=Math.floor(b+g*this.scaleRatioMultiplier.x)+"px",p=Math.floor(c+p*this.scaleRatioMultiplier.y)+"px",j=Math.floor(j*this.scaleRatioMultiplier.x)+"px",e=Math.floor(e*this.scaleRatioMultiplier.y)+"px"):(g=Math.floor(g*this.sizeRatio.x)+"px",p=Math.floor(p*
this.sizeRatio.y)+"px",j=Math.floor(j*this.sizeRatio.x)+"px",e=Math.floor(e*this.sizeRatio.y)+"px")
}else g=this.dynamicClickableEntityDivs[l].entity_pos_x,p=this.dynamicClickableEntityDivs[l].entity_pos_y,j=this.dynamicClickableEntityDivs[l].width,e=this.dynamicClickableEntityDivs[l].height,this.enableStretchToFitOnDesktopFlag?(g=Math.floor(g*this.sizeRatio.x)+"px",p=Math.floor(p*this.sizeRatio.y)+"px",j=Math.floor(j*this.sizeRatio.x)+"px",e=Math.floor(e*this.sizeRatio.y)+"px"):(g=Math.floor(b+g*
this.scaleRatioMultiplier.x)+"px",p=Math.floor(c+p*this.scaleRatioMultiplier.y)+"px",j=Math.floor(j*this.scaleRatioMultiplier.x)+"px",e=Math.floor(e*this.scaleRatioMultiplier.y)+"px");
ig.domHandler.css(d,{
"float":"left",position:"absolute",left:g,top:p,width:j,height:e,"z-index":3
});
this.dynamicClickableEntityDivs[l]["font-size"]&&ig.domHandler.css(d,{
"font-size":this.dynamicClickableEntityDivs[l]["font-size"]*f+"px"
})
}$("#ajaxbar").width(this.windowSize.x);
$("#ajaxbar").height(this.windowSize.y)
},
resize:function(){
this.sizeCalcs();
this.resizeLayers()
},reorient:function(){
console.log("changing orientation ...");
if(ig.ua.mobile){
var b=!1,b=this.portraitMode?window.innerHeight<window.innerWidth:window.innerHeight>window.innerWidth,c=this.domHandler.getElementById("#orientate"),d=this.domHandler.getElementById("#game");
b?(this.domHandler.show(c),this.domHandler.hide(d),console.log("portrait"+window.innerWidth+","+window.innerHeight)):(this.domHandler.show(d),this.domHandler.hide(c),console.log("landscape"+
window.innerWidth+","+window.innerHeight))
}ig.ua.mobile?(this.resize(),this.resizeAds()):this.resize()
},resizeAds:function(){
for(var b in this.adsToResize){
var c=ig.domHandler.getElementById("#"+b),d=ig.domHandler.getElementById("#"+b+"-Box"),e=(window.innerWidth-this.adsToResize[b]["box-width"])/2+"px",f=(window.innerHeight-this.adsToResize[b]["box-height"])/2+"px";
c&&ig.domHandler.css(c,{
width:window.innerWidth,height:window.innerHeight
});
d&&ig.domHandler.css(d,{
left:e,top:f
})
}
},samsungFix:function(){
ig.ua.android&&
!(4.2>parseFloat(navigator.userAgent.slice(navigator.userAgent.indexOf("Android")+8,navigator.userAgent.indexOf("Android")+11)))&&(!(0>navigator.userAgent.indexOf("GT"))&&!(0<navigator.userAgent.indexOf("Chrome"))&&!(0<navigator.userAgent.indexOf("Firefox")))&&(document.addEventListener("touchstart",function(b){
b.preventDefault();
return!1
},!1),document.addEventListener("touchmove",function(b){
b.preventDefault();
return!1
},!1),document.addEventListener("touchend",function(b){
b.preventDefault();
return!1
},
!1))
},orientationInterval:null,orientationTimeout:null,orientationHandler:function(){
this.reorient();
window.scrollTo(0,1)
},orientationDelayHandler:function(){
null==this.orientationInterval&&(this.orientationInterval=window.setInterval(this.orientationHandler.bind(this),100));
null==this.orientationTimeout&&(this.orientationTimeout=window.setTimeout(function(){
this.clearAllIntervals()
}.bind(this),2E3))
},clearAllIntervals:function(){
window.clearInterval(this.orientationInterval);
this.orientationInterval=
null;
window.clearTimeout(this.orientationTimeout);
this.orientationTimeout=null
},eventListenerSetup:function(){
ig.ua.iOS?(window.addEventListener("orientationchange",this.orientationDelayHandler.bind(this)),window.addEventListener("resize",this.orientationDelayHandler.bind(this))):(window.addEventListener("orientationchange",this.orientationHandler.bind(this)),window.addEventListener("resize",this.orientationHandler.bind(this)));
document.ontouchmove=function(b){
window.scrollTo(0,1);
b.preventDefault()
};

this.chromePullDownRefreshFix()
},chromePullDownRefreshFix:function(){
var b=window.chrome||navigator.userAgent.match("CriOS"),c="ontouchstart"in document.documentElement;
if(b&&c){
var d=b=!1,e=0,f=!1;
try{
CSS.supports("overscroll-behavior-y","contain")&&(b=!0)
}catch(g){

}try{
if(b)return document.body.style.overscrollBehaviorY="contain"
}catch(l){

}b=document.head||document.body;
c=document.createElement("style");
c.type="text/css";
c.styleSheet?c.styleSheet.cssText="\n      ::-webkit-scrollbar {
\n        width: 500x;
\n      
}\n      ::-webkit-scrollbar-thumb {
\n        border-radius: 500px;
\n        background-color: rgba(0, 0, 0, 0.2);
\n      
}\n      body {
\n        -webkit-overflow-scrolling: auto!important;
\n      
}\n    ":
c.appendChild(document.createTextNode("\n      ::-webkit-scrollbar {
\n        width: 500px;
\n      
}\n      ::-webkit-scrollbar-thumb {
\n        border-radius: 500px;
\n        background-color: rgba(0, 0, 0, 0.2);
\n      
}\n      body {
\n        -webkit-overflow-scrolling: auto!important;
\n      
}\n    "));
b.appendChild(c);
try{
addEventListener("test",null,{
get passive(){
d=!0
}
})
}catch(p){

}document.addEventListener("touchstart",function(b){
1===b.touches.length&&(e=b.touches[0].clientY,f=0===window.pageYOffset)
},
!!d&&{
passive:!0
});
document.addEventListener("touchmove",function(b){
var c;
if(c=f){
f=!1;
c=b.touches[0].clientY;
var d=c-e;
c=(e=c,0<d)
}if(c)return b.preventDefault()
},!!d&&{
passive:!1
})
}
}
})
});
ig.baked=!0;

ig.module("plugins.handlers.api-handler").defines(function(){
ig.ApiHandler=ig.Class.extend({
apiAvailable:{
MJSPreroll:function(){
ig.ua.mobile&&ig.domHandler.JQUERYAVAILABLE&&_SETTINGS&&_SETTINGS.Ad.Mobile.Preroll.Enabled&&MobileAdInGamePreroll.Initialize()
},MJSHeader:function(){
ig.ua.mobile&&ig.domHandler.JQUERYAVAILABLE&&_SETTINGS.Ad.Mobile.Header.Enabled&&MobileAdInGameHeader.Initialize()
},MJSFooter:function(){
ig.ua.mobile&&ig.domHandler.JQUERYAVAILABLE&&_SETTINGS.Ad.Mobile.Footer.Enabled&&MobileAdInGameFooter.Initialize()
},
MJSEnd:function(){
ig.ua.mobile&&ig.domHandler.JQUERYAVAILABLE&&_SETTINGS.Ad.Mobile.End.Enabled&&MobileAdInGameEnd.Initialize()
}
},run:function(b,c){
if(this.apiAvailable[b])this.apiAvailable[b](c)
}
})
});
ig.baked=!0;

ig.module("plugins.audio.sound-player").defines(function(){
SoundPlayer=ig.Class.extend({
tagName:"SoundPlayer",stayMuteFlag:!1,debug:!1,init:function(){
this.debug&&console.log(this.tagName)
},play:function(b){
this.debug&&console.log("play sound ",b)
},stop:function(){
this.debug&&console.log("stop sound ")
},volume:function(){
this.debug&&console.log("set volume")
},mute:function(b){
this.debug&&console.log("mute");
"undefined"===typeof b?this.stayMuteFlag=!0:b&&(this.stayMuteFlag=!0)
},unmute:function(b){
this.debug&&
console.log("unmute");
"undefined"===typeof b?this.stayMuteFlag=!1:b&&(this.stayMuteFlag=!1)
}
})
});
ig.baked=!0;

ig.module("plugins.audio.impact-music-player").requires("plugins.audio.sound-player").defines(function(){
ImpactMusicPlayer=SoundPlayer.extend({
tagName:"ImpactMusicPlayer",bgmPlaying:!1,soundList:{

},init:function(b,c){
this.parent(b,c);
for(var d in b)this.soundList[d]=d,ig.music.add(b[d].path+".*",d);
c&&c.loop&&(ig.music.loop=c.loop)
},play:function(b){
this.stayMuteFlag||(this.bgmPlaying=!0,"undefined"===typeof b?ig.music.play(b):ig.music.play())
},stop:function(){
this.bgmPlaying=!1;
ig.music.pause()
},
volume:function(b){
console.log("impactmusic:",b);
ig.music.volume=0>b?0:isNaN(b)?1:1<b?1:b
},getVolume:function(){
return ig.music.volume
},mute:function(b){
this.parent(b);
this.bgmPlaying&&this.stop()
},unmute:function(b){
this.parent(b);
this.play()
}
})
});
ig.baked=!0;

ig.module("plugins.audio.impact-sound-player").requires("plugins.audio.sound-player").defines(function(){
ImpactSoundPlayer=SoundPlayer.extend({
tagName:"ImpactSoundPlayer",soundList:{

},init:function(b,c){
this.parent(b,c);
for(var d in b){
var e=new ig.Sound(b[d].path+".*");
this.soundList[d]=e
}
},play:function(b){
this.stayMuteFlag||("object"===typeof b?(console.log(b+" exists"),b.play()):"string"===typeof b&&this.soundList[b].play())
},stop:function(b){
this.parent(b);
b.stop()
},volume:function(b){
ig.soundManager.volume=
0>b?0:isNaN(b)?1:1<b?1:b
},getVolume:function(){
return ig.soundManager.volume
},mute:function(b){
this.parent(b);
ig.Sound.enabled=!1
},unmute:function(b){
this.parent(b);
ig.Sound.enabled=!0
}
})
});
ig.baked=!0;

ig.module("plugins.audio.howler-player").requires("plugins.audio.sound-player").defines(function(){
HowlerPlayer=SoundPlayer.extend({
tagName:"HowlerPlayer",soundList:{

},init:function(b,c){
this.parent(b,c);
for(var d in b){
var e=b[d].path,e=new Howl({
src:[e+"."+ig.Sound.FORMAT.OGG.ext,e+"."+ig.Sound.FORMAT.MP3.ext]
});
this.soundList[d]=e
}
},play:function(b){
if(Howler.ctx&&"running"!==Howler.ctx.state)return Howler.ctx.resume();
this.stayMuteFlag||("object"===typeof b?b.play():"string"===typeof b&&this.soundList[b].play())
},
stop:function(b){
this.parent(b);
"object"===typeof b?b.stop():"string"===typeof b&&this.soundList[b].stop()
},volume:function(b){
for(var c in this.soundList){
if(0>b){
this.soundList[c].volume(0);
break
}isNaN(b)?this.soundList[c].volume(1):1<b?this.soundList[c].volume(1):this.soundList[c].volume(b)
}
},getVolume:function(){
for(var b in this.soundList)return this.soundList[b].volume()
},mute:function(b){
this.parent(b);
Howler.mute(!0)
},unmute:function(b){
this.parent(b);
Howler.mute(!1)
}
})
});
ig.baked=!0;

ig.module("plugins.audio.howler-music-player").requires("plugins.audio.sound-player").defines(function(){
HowlerMusicPlayer=SoundPlayer.extend({
tagName:"HowlerMusicPlayer",bgmPlaying:!1,soundList:{

},init:function(b,c){
this.parent(b,c);
for(var d in b){
var e=b[d].path,e=new Howl({
src:[e+"."+ig.Sound.FORMAT.OGG.ext,e+"."+ig.Sound.FORMAT.MP3.ext],loop:!0,autoplay:!1,onend:function(){

}.bind(this)
});
this.soundList[d]=e
}
},play:function(b){
if(!this.stayMuteFlag&&!this.bgmPlaying)if("object"===typeof b)this.bgmPlaying=
!0,b.play();
else if("string"===typeof b)this.bgmPlaying=!0,this.soundList[b].play();
else for(var c in this.soundList){
this.soundList[c].play();
this.bgmPlaying=!0;
break
}
},stop:function(b){
this.parent(b);
if(this.bgmPlaying){
for(var c in this.soundList)this.soundList[c].stop();
this.bgmPlaying=!1
}
},volume:function(b){
console.log("howler",b);
for(var c in this.soundList){
if(0>b){
this.soundList[c].volume(0);
break
}isNaN(b)?this.soundList[c].volume(1):1<b?this.soundList[c].volume(1):this.soundList[c].volume(b)
}
},
getVolume:function(){
for(var b in this.soundList)return this.soundList[b].volume()
},mute:function(b){
this.parent(b);
Howler.mute(!0)
},unmute:function(b){
this.parent(b);
Howler.mute(!1)
}
})
});
ig.baked=!0;

ig.module("plugins.audio.jukebox-player").requires("plugins.audio.sound-player").defines(function(){
JukeboxPlayer=SoundPlayer.extend({
tagName:"JukeboxPlayer",bgmPlaying:!1,soundList:{

},jukeboxPlayer:null,pausePosition:0,premuteVolume:0,minVolume:0.001,init:function(b,c){
this.parent(b,c);
for(var d in b){
this.soundList[d]=d;
var e=b[d].path;
this.jukeboxPlayer=new jukebox.Player({
resources:[e+"."+ig.Sound.FORMAT.OGG.ext,e+"."+ig.Sound.FORMAT.MP3.ext],autoplay:!1,spritemap:{
music:{
start:b[d].startMp3,
end:b[d].endMp3,loop:!0
}
}
})
}
},play:function(){
this.stayMuteFlag||(this.bgmPlaying=!0,this.pausePosition?(console.log("resume"),this.jukeboxPlayer.resume(this.pausePosition)):(console.log("play"),this.jukeboxPlayer.play(this.jukeboxPlayer.settings.spritemap.music.start,!0)),this.premuteVolume=this.getVolume())
},stop:function(){
this.bgmPlaying=!1;
this.pausePosition=this.jukeboxPlayer.pause()
},volume:function(b){
console.log("jukebox:",b);
0>=b?this.jukeboxPlayer.setVolume(this.minVolume):isNaN(b)?this.jukeboxPlayer.setVolume(1):
1<b?this.jukeboxPlayer.setVolume(1):this.jukeboxPlayer.setVolume(b)
},getVolume:function(){
return this.jukeboxPlayer.getVolume()
},mute:function(b){
this.parent(b);
this.bgmPlaying&&(console.log("jukebox",this.premuteVolume),this.stayMuteFlag||(this.premuteVolume=this.getVolume()),this.jukeboxPlayer.pause(),this.jukeboxPlayer.setVolume(this.minVolume))
},unmute:function(b){
this.parent(b);
this.stayMuteFlag||(console.log("jukebox",this.premuteVolume),this.jukeboxPlayer.setVolume(this.premuteVolume),this.jukeboxPlayer.resume())
}
})
});

ig.baked=!0;

ig.module("plugins.audio.webaudio-music-player").requires("plugins.audio.sound-player").defines(function(){
WebaudioMusicPlayer=SoundPlayer.extend({
tagName:"WebaudioMusicPlayer",bgmPlaying:!1,isSupported:!1,muteFlag:!1,pausedTime:0,webaudio:null,useHTML5Audio:!1,audio:null,inactiveAudio:null,codecs:null,reinitOnPlay:!1,inputList:null,_volume:1,soundList:{

},init:function(b){
this.webaudio={
compatibility:{

},gainNode:null,buffer:null,source_loop:{

},source_once:{

}
};
try{
Howler&&Howler.ctx?this.webaudio.context=Howler.ctx:
ig&&ig.webaudio_ctx?this.webaudio.context=ig.webaudio_ctx:(this.AudioContext=window.AudioContext||window.webkitAudioContext,this.webaudio.context=new this.AudioContext,ig.webaudio_ctx=this.webaudio.context),this.isSupported=!0
}catch(c){
console.log("Web Audio API not supported in this browser."),this.webaudio=null,this.useHTML5Audio=!0
}if(this.useHTML5Audio)if("undefined"!==typeof Audio)try{
new Audio
}catch(d){
this.useHTML5Audio=!1
}else this.useHTML5Audio=!1;
this.useHTML5Audio&&(this.audio=new Audio,
this.isSupported=!0,this.initHTML5Audio(b));
if(!this.isSupported)return null;
this.webaudio&&(this.inputList=b,this.initWebAudio(b))
},initWebAudio:function(b){
ig.ua.iOS&&this.initIOSWebAudioUnlock();
this.webaudio.gainNode="undefined"===typeof this.webaudio.context.createGain?this.webaudio.context.createGainNode():this.webaudio.context.createGain();
this.webaudio.gainNode.connect(this.webaudio.context.destination);
this.webaudio.gainNode.gain.value=this._volume;
this.webaudio.buffer=null;
var c="start",
d="stop",e=this.webaudio.context.createBufferSource();
"function"!==typeof e.start&&(c="noteOn");
this.webaudio.compatibility.start=c;
"function"!==typeof e.stop&&(d="noteOff");
this.webaudio.compatibility.stop=d;
for(var f in b){
this.soundList[f]=f;
var d=b[f].path,c=d+"."+ig.Sound.FORMAT.MP3.ext,g=d+"."+ig.Sound.FORMAT.OGG.ext;
ig.ua.mobile?ig.ua.iOS&&(g=c):(d=navigator.userAgent.toLowerCase(),-1!=d.indexOf("safari")&&-1>=d.indexOf("chrome")&&(g=c),d.indexOf("win64")&&(g=c));
var l=new XMLHttpRequest;
l.open("GET",
g,!0);
l.responseType="arraybuffer";
l.onload=function(){
this.webaudio.context.decodeAudioData(l.response,function(b){
this.webaudio.buffer=b;
this.webaudio.source_loop={

};
this.bgmPlaying?this.play(null,!0):this.stop()
}.bind(this),function(){
console.log('Error decoding audio "'+g+'".')
})
}.bind(this);
l.send();
if(4==l.readyState&&"undefined"!==typeof Audio){
this.useHTML5Audio=!0;
try{
new Audio
}catch(p){
this.useHTML5Audio=!1
}this.useHTML5Audio&&(console.log("Using HTML5 Audio"),this.webaudio=null,this.audio=
new Audio,this.isSupported=!0,this.initHTML5Audio(b))
}break
}
},initIOSWebAudioUnlock:function(){
if(this.webaudio){
webaudio=this.webaudio;
var b=function(){
var c=webaudio.context,d=c.createBuffer(1,1,22050),e=c.createBufferSource();
e.buffer=d;
e.connect(c.destination);
"undefined"===typeof e.start?e.noteOn(0):e.start(0);
setTimeout(function(){
(e.playbackState===e.PLAYING_STATE||e.playbackState===e.FINISHED_STATE)&&window.removeEventListener("touchend",b,!1)
}.bind(this),0)
};
window.addEventListener("touchend",
b,!1)
}
},initHTML5Audio:function(b){
if(this.useHTML5Audio&&this.audio){
var c=this.audio;
this.codecs={

};
this.codecs={
mp3:!!c.canPlayType("audio/mpeg;
").replace(/^no$/,""),opus:!!c.canPlayType('audio/ogg;
 codecs="opus"').replace(/^no$/,""),ogg:!!c.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),wav:!!c.canPlayType('audio/wav;
 codecs="1"').replace(/^no$/,""),aac:!!c.canPlayType("audio/aac;
").replace(/^no$/,""),m4a:!!(c.canPlayType("audio/x-m4a;
")||c.canPlayType("audio/m4a;
")||c.canPlayType("audio/aac;
")).replace(/^no$/,
""),mp4:!!(c.canPlayType("audio/x-mp4;
")||c.canPlayType("audio/mp4;
")||c.canPlayType("audio/aac;
")).replace(/^no$/,""),weba:!!c.canPlayType('audio/webm;
 codecs="vorbis"').replace(/^no$/,"")
};
this.is={
ff:Boolean(null!=window.mozInnerScreenX&&/firefox/.test(navigator.userAgent.toLowerCase())),ie:Boolean(document.all&&!window.opera),opera:Boolean(window.opera),chrome:Boolean(window.chrome),safari:Boolean(!window.chrome&&/safari/.test(navigator.userAgent.toLowerCase())&&window.getComputedStyle&&!window.globalStorage&&
!window.opera)
};
this.playDelay=-60;
this.stopDelay=30;
this.is.chrome&&(this.playDelay=-25);
this.is.chrome&&(this.stopDelay=25);
this.is.ff&&(this.playDelay=-25);
this.is.ff&&(this.stopDelay=85);
this.is.opera&&(this.playDelay=5);
this.is.opera&&(this.stopDelay=0);
for(var d in b){
this.soundList[d]=d;
var e=b[d].path,c=e+"."+ig.Sound.FORMAT.OGG.ext,e=e+"."+ig.Sound.FORMAT.MP3.ext,f=null;
this.codecs[ig.Sound.FORMAT.OGG.ext.toLowerCase()]?f=c:this.codecs[ig.Sound.FORMAT.MP3.ext.toLowerCase()]&&(f=e);
if(f){
ig.ua.mobile?
ig.ua.iOS&&(f=e):(b=navigator.userAgent.toLowerCase(),-1!=b.indexOf("safari")&&-1>=b.indexOf("chrome")&&(f=e));
this.audio.addEventListener("error",function(){
this.audio.error&&4===this.audio.error.code&&(this.isSupported=!1)
},!1);
this.audio.src=f;
this.audio._pos=0;
this.audio.preload="auto";
this.audio.volume=this._volume;
this.inactiveAudio=new Audio;
this.inactiveAudio.src=f;
this.inactiveAudio._pos=0;
this.inactiveAudio.preload="auto";
this.inactiveAudio.volume=this._volume;
this.inactiveAudio.load();

var g=function(){
this._duration=this.audio.duration;
this._loaded||(this._loaded=!0);
this.bgmPlaying?this.play(null,!0):this.stop();
this.audio.removeEventListener("canplaythrough",g,!1)
}.bind(this);
this.audio.addEventListener("canplaythrough",g,!1);
this.audio.load();
break
}
}
}
},play:function(b,c){
if(this.isSupported)if(this.bgmPlaying=!0,this.webaudio){
if(!c&&this.reinitOnPlay&&this.webaudio.source_loop.buffer==this.webaudio.buffer){
if(this.webaudio.source_loop._playing&&(this.webaudio.source_loop[this.webaudio.compatibility.stop](0),
this.webaudio.source_loop._playing=!1,this.pausedTime+=this.webaudio.context.currentTime-this.webaudio.source_loop._startTime,this.pausedTime%=this.webaudio.source_loop.buffer.duration,this.webaudio.source_loop._startTime=0,"noteOn"===this.webaudio.compatibility.start))this.webaudio.source_once[this.webaudio.compatibility.stop](0);
try{
this.webaudio.context.close();
this.webaudio.context=new this.AudioContext;
this.webaudio.gainNode=this.webaudio.context.createGain();
this.webaudio.gainNode.connect(this.webaudio.context.destination);

this.webaudio.gainNode.gain.value=this._volume;
var d="start",e="stop",f=this.webaudio.context.createBufferSource();
"function"!==typeof f.start&&(d="noteOn");
this.webaudio.compatibility.start=d;
"function"!==typeof f.stop&&(e="noteOff");
this.webaudio.compatibility.stop=e;
this.webaudio.source_loop={

};
this.play(null,!0)
}catch(g){

}
}if(this.webaudio.buffer){
if(!this.muteFlag&&(this.bgmPlaying=!0,!this.webaudio.source_loop._playing)){
this.webaudio.source_loop=this.webaudio.context.createBufferSource();
this.webaudio.source_loop.buffer=
this.webaudio.buffer;
this.webaudio.source_loop.loop=!0;
this.webaudio.source_loop.connect(this.webaudio.gainNode);
if(null==b||isNaN(b))b=0,this.pausedTime&&(b=this.pausedTime);
this.webaudio.source_loop._startTime=this.webaudio.context.currentTime;
if("noteOn"===this.webaudio.compatibility.start)this.webaudio.source_once=this.webaudio.context.createBufferSource(),this.webaudio.source_once.buffer=this.webaudio.buffer,this.webaudio.source_once.connect(this.webaudio.gainNode),this.webaudio.source_once.noteGrainOn(0,
b,this.webaudio.buffer.duration-b),this.webaudio.source_loop[this.webaudio.compatibility.start](this.webaudio.context.currentTime+(this.webaudio.buffer.duration-b));
else this.webaudio.source_loop[this.webaudio.compatibility.start](0,b);
this.webaudio.source_loop._playing=!0
}
}else this.bgmPlaying=!0
}else if(this.audio){
var l=this.audio;
if(!this.muteFlag)if(this.bgmPlaying=!0,isNaN(b)&&(b=0,this.pausedTime&&(b=this.pausedTime)),d=this._duration-b,this._onEndTimer&&(clearTimeout(this._onEndTimer),this._onEndTimer=
null),this._onEndTimer=setTimeout(function(){
this.audio.currentTime=0;
this.audio.pause();
this.pausedTime=0;
if(this.inactiveAudio){
var b=this.audio;
this.audio=this.inactiveAudio;
this.inactiveAudio=b
}this.play()
}.bind(this),1E3*d+this.playDelay),4===l.readyState||!l.readyState&&navigator.isCocoonJS)l.readyState=4,l.currentTime=b,l.muted=this.muteFlag||l.muted,l.volume=this._volume,setTimeout(function(){
l.play()
},0);
else{
clearTimeout(this._onEndTimer);
this._onEndTimer=null;
var p=function(){
typeof("function"==
this.play)&&(this.play(),l.removeEventListener("canplaythrough",p,!1))
}.bind(this);
l.addEventListener("canplaythrough",p,!1)
}
}
},stop:function(){
this.bgmPlaying=!1;
if(this.isSupported)if(this.webaudio){
if(this.webaudio.source_loop._playing&&(this.webaudio.source_loop[this.webaudio.compatibility.stop](0),this.webaudio.source_loop._playing=!1,this.pausedTime+=this.webaudio.context.currentTime-this.webaudio.source_loop._startTime,this.pausedTime%=this.webaudio.source_loop.buffer.duration,this.webaudio.source_loop._startTime=
0,"noteOn"===this.webaudio.compatibility.start))this.webaudio.source_once[this.webaudio.compatibility.stop](0)
}else if(this.audio){
var b=this.audio;
4==b.readyState&&(this.pausedTime=b.currentTime,b.currentTime=0,b.pause(),clearTimeout(this._onEndTimer),this._onEndTimer=null)
}
},volume:function(b){
if(isNaN(b)||null==b)return this.getVolume();
this.isSupported&&(this._volume=b,0>this._volume?this._volume=0:1<this._volume&&(this._volume=1),this.webaudio?this.webaudio.gainNode&&(this.webaudio.gainNode.gain.value=
this._volume):this.audio&&(this.audio.volume=this._volume,this.inactiveAudio&&(this.inactiveAudio.volume=this._volume)))
},getVolume:function(){
return!this.isSupported?0:this._volume
},mute:function(b){
this.parent(b);
!1==this.muteFlag&&(this.muteFlag=!0,this.bgmPlaying&&(this.stop(),this.bgmPlaying=!0))
},unmute:function(b){
this.parent(b);
!this.stayMuteFlag&&!0==this.muteFlag&&(this.muteFlag=!1,this.bgmPlaying&&this.play())
}
})
});
ig.baked=!0;

ig.module("plugins.audio.sound-info").defines(function(){
SoundInfo=ig.Class.extend({
FORMATS:{
OGG:".ogg",MP3:".mp3"
},sfx:{
logosplash1:{
path:"media/audio/opening/logosplash1"
},logosplash2:{
path:"media/audio/opening/logosplash2"
},staticSound:{
path:"media/audio/play/static"
},gameover:{
path:"media/audio/sfx/gameover"
},click:{
path:"media/audio/sfx/click"
},bubblein:{
path:"media/audio/sfx/bubble-in"
},bubblepop:{
path:"media/audio/sfx/bubble-pop"
},basketEffect:{
path:"media/audio/sfx/bubbles"
},ice:{
path:"media/audio/sfx/ice"
},
openwhiskey:{
path:"media/audio/sfx/openwhiskey"
}
},bgm:{
background:{
path:"media/audio/bgm",startOgg:0,endOgg:32.888,startMp3:0,endMp3:32.888
}
}
})
});
ig.baked=!0;

ig.module("plugins.audio.sound-handler").requires("plugins.audio.impact-music-player","plugins.audio.impact-sound-player","plugins.audio.howler-player","plugins.audio.howler-music-player","plugins.audio.jukebox-player","plugins.audio.webaudio-music-player","plugins.audio.sound-info").defines(function(){
ig.SoundHandler=ig.Class.extend({
bgmPlayer:null,sfxPlayer:null,focusBlurMute:!1,soundInfo:new SoundInfo,init:function(){
console.log("Initiating sound handler");
ig.ua.mobile?(this.sfxPlayer=new HowlerPlayer(this.soundInfo.sfx),
this.bgmPlayer=new WebaudioMusicPlayer(this.soundInfo.bgm,{
loop:!0
}),this.bgmPlayer.isSupported||(this.bgmPlayer=new JukeboxPlayer(this.soundInfo.bgm,{
loop:!0
}))):(this.sfxPlayer=new HowlerPlayer(this.soundInfo.sfx),this.bgmPlayer=new WebaudioMusicPlayer(this.soundInfo.bgm,{
loop:!0
}),this.bgmPlayer.isSupported||(this.bgmPlayer=new ImpactMusicPlayer(this.soundInfo.bgm,{
loop:!0
})))
},unlockWebAudio:function(){
Howler&&(Howler.ctx&&"running"!==Howler.ctx.state&&Howler.ctx.resume(),Howler._audioUnlocked||
"function"===typeof Howler._unlockAudio&&Howler._unlockAudio());
ig&&ig.webaudio_ctx&&ig.webaudio_ctx.state&&"running"!==ig.webaudio_ctx.state&&ig.webaudio_ctx.resume();
this.bgmPlayer.webaudio&&this.bgmPlayer.webaudio.context&&this.bgmPlayer.webaudio.context.state&&"running"!==this.bgmPlayer.webaudio.context.state&&this.bgmPlayer.webaudio.context.resume()
},checkBGM:function(){
return this.bgmPlayer.stayMuteFlag
},checkSFX:function(){
return this.sfxPlayer.stayMuteFlag
},muteSFX:function(b){
this.sfxPlayer&&
this.sfxPlayer.mute(b)
},muteBGM:function(b){
this.bgmPlayer&&this.bgmPlayer.mute(b)
},unmuteSFX:function(b){
this.sfxPlayer&&this.sfxPlayer.unmute(b)
},unmuteBGM:function(b){
this.bgmPlayer&&this.bgmPlayer.unmute(b)
},muteAll:function(b){
this.muteSFX(b);
this.muteBGM(b)
},unmuteAll:function(b){
this.unlockWebAudio();
this.unmuteSFX(b);
this.unmuteBGM(b)
},forceMuteAll:function(){
this.focusBlurMute||this.muteAll(!1);
this.focusBlurMute=!0
},forceUnMuteAll:function(){
this.focusBlurMute&&(this.unmuteAll(!1),this.focusBlurMute=
!1)
},saveVolume:function(){
this.sfxPlayer&&ig.game.io.storageSet("soundVolume",this.sfxPlayer.getVolume());
this.bgmPlayer&&ig.game.io.storageSet("musicVolume",this.bgmPlayer.getVolume())
},forceLoopBGM:function(){
var b;
if(!this.focusBlurMute&&this.bgmPlayer.bgmPlaying&&this.bgmPlayer){
var c=this.bgmPlayer.jukeboxPlayer;
if(c){
null!=window.mozInnerScreenX&&/firefox/.test(navigator.userAgent.toLowerCase());
b=Boolean(window.chrome);
!window.chrome&&/safari/.test(navigator.userAgent.toLowerCase());
var d=
0.1;
ig.ua.mobile&&(d=0.115,ig.ua.android&&(d=0.45,b&&(d=0.3)));
c.settings.spritemap.music&&(b=c.settings.spritemap.music.end-d,c.getCurrentTime()>=b&&(b=c.settings.spritemap.music.start,ig.ua.android?this.forcelooped||(c.play(b,!0),this.forcelooped=!0,setTimeout(function(){
ig.soundHandler.forcelooped=!1
},d)):c.setCurrentTime(b)))
}else"ImpactMusicPlayer"==this.bgmPlayer.tagName&&(null!=window.mozInnerScreenX&&/firefox/.test(navigator.userAgent.toLowerCase()),b=Boolean(window.chrome),!window.chrome&&
/safari/.test(navigator.userAgent.toLowerCase()),d=0.1,ig.ua.mobile&&(d=0.115,ig.ua.android&&(d=0.45,b&&(d=0.3))),c=0,"mp3"==ig.soundManager.format.ext&&(c=0.05),ig.music.currentTrack&&(b=ig.music.currentTrack.duration-d,ig.music.currentTrack.currentTime>=b&&(ig.ua.android?this.forcelooped||(ig.music.currentTrack.pause(),ig.music.currentTrack.currentTime=c,ig.music.currentTrack.play(),this.forcelooped=!0,setTimeout(function(){
ig.soundHandler.forcelooped=!1
},d)):ig.music.currentTrack.currentTime=c)))
}
}
})
});

ig.baked=!0;

ig.module("plugins.handlers.visibility-handler").requires("plugins.audio.sound-handler").defines(function(){
ig.VisibilityHandler=ig.Class.extend({
version:"1.0.2",config:{
allowResumeWithoutFocus:{
desktop:!0,mobile:{
kaios:!1,"default":!0
}
},handlerDelay:{
desktop:0,mobile:{
kaios:0,"default":0
}
},autoFocusOnResume:{
desktop:!0,mobile:{
kaios:!1,"default":!0
}
},autoFocusAfterResume:{
desktop:!0,mobile:{
kaios:!1,"default":!0
}
}
},browserPrefixes:["o","ms","moz","webkit"],browserPrefix:null,hiddenPropertyName:null,visibilityEventName:null,
visibilityStateName:null,isShowingOverlay:!1,isFocused:!1,isPaused:!1,init:function(){
this.initVisibilityHandler();
this.initFocusHandler();
this.initPageTransitionHandler();
ig.visibilityHandler=this
},pauseHandler:function(){
ig.game&&ig.game.pauseGame();
ig.soundHandler&&ig.soundHandler.forceMuteAll()
},resumeHandler:function(){
ig.game&&ig.game.resumeGame();
ig.soundHandler&&ig.soundHandler.forceUnMuteAll()
},initVisibilityHandler:function(){
this.browserPrefix=this.getBrowserPrefix();
this.hiddenPropertyName=
this.getHiddenPropertyName(this.browserPrefix);
this.visibilityEventName=this.getVisibilityEventName(this.browserPrefix);
this.visibilityStateName=this.getVisibilityStateName(this.browserPrefix);
this.visibilityEventName&&document.addEventListener(this.visibilityEventName,this.onChange.bind(this),!0)
},initFocusHandler:function(){
window.addEventListener("blur",this.onChange.bind(this),!0);
document.addEventListener("blur",this.onChange.bind(this),!0);
document.addEventListener("focusout",this.onChange.bind(this),
!0);
window.addEventListener("focus",this.onChange.bind(this),!0);
document.addEventListener("focus",this.onChange.bind(this),!0);
document.addEventListener("focusin",this.onChange.bind(this),!0)
},initPageTransitionHandler:function(){
window.addEventListener("pagehide",this.onChange.bind(this),!0);
window.addEventListener("pageshow",this.onChange.bind(this),!0)
},getBrowserPrefix:function(){
var b=null;
this.browserPrefixes.forEach(function(c){
if(this.getHiddenPropertyName(c)in document)return b=c
}.bind(this));

return b
},getHiddenPropertyName:function(b){
return b?b+"Hidden":"hidden"
},getVisibilityEventName:function(b){
return(b?b:"")+"visibilitychange"
},getVisibilityStateName:function(b){
return b?b+"VisibilityState":"visibilityState"
},hasView:function(){
return!(document[this.hiddenPropertyName]||"visible"!==document[this.visibilityStateName])
},hasFocus:function(){
return document.hasFocus()||this.isFocused
},onOverlayShow:function(){
this.systemPaused();
this.isShowingOverlay=!0
},onOverlayHide:function(){
this.isShowingOverlay=
!1;
this.systemResumed()
},systemPaused:function(){
if(this.isPaused)return!1;
this.pauseHandler();
return this.isPaused=!0
},systemResumed:function(){
if(!this.isPaused||!this.hasView()||this.isShowingOverlay)return!1;
if(!this.hasFocus())if(ig.ua.mobile)if(this.isKaiOS()){
if(!this.config.allowResumeWithoutFocus.mobile.kaios)return!1
}else{
if(!this.config.allowResumeWithoutFocus.mobile.default)return!1
}else if(!this.config.allowResumeWithoutFocus.desktop)return!1;
this.focusOnResume();
this.resumeHandler();

this.focusAfterResume();
this.isPaused=!1;
return!0
},isKaiOS:function(){
return/KAIOS/.test(navigator.userAgent)||!1
},focusOnResume:function(){
return ig.ua.mobile?this.isKaiOS()?this.config.autoFocusOnResume.mobile.kaios:this.config.autoFocusOnResume.mobile.default:this.config.autoFocusOnResume.desktop
},focusAfterResume:function(){
return ig.ua.mobile?this.isKaiOS()?this.config.autoFocusAfterResume.mobile.kaios:this.config.autoFocusAfterResume.mobile.default:this.config.autoFocusAfterResume.desktop
},
focus:function(b){
window.focus&&b&&window.focus()
},handleDelayedEvent:function(b){
if(!this.hasView()||"pause"===b.type||"pageHide"===b.type||"blur"===b.type||"focusout"===b.type){
if("blur"===b.type||"focusout"===b.type)this.isFocused=!1;
return this.systemPaused(b)
}if("focus"===b.type||"focusin"===b.type)this.isFocused=!0;
return this.systemResumed(b)
},startDelayedEventHandler:function(b){
ig.ua.mobile?this.isKaiOS()?0<this.config.handlerDelay.mobile.kaios?window.setTimeout(function(b){
this.handleDelayedEvent(b)
}.bind(this,
b),this.config.handlerDelay.mobile):this.handleDelayedEvent(b):0<this.config.handlerDelay.mobile.default?window.setTimeout(function(b){
this.handleDelayedEvent(b)
}.bind(this,b),this.config.handlerDelay.mobile):this.handleDelayedEvent(b):0<this.config.handlerDelay.desktop?window.setTimeout(function(b){
this.handleDelayedEvent(b)
}.bind(this,b),this.config.handlerDelay.desktop):this.handleDelayedEvent(b)
},onChange:function(b){
this.startDelayedEventHandler(b)
}
})
});
ig.baked=!0;

ig.module("plugins.io.storage").defines(function(){
ig.Storage=ig.Class.extend({
staticInstantiate:function(){
return!ig.Storage.instance?null:ig.Storage.instance
},init:function(){
ig.Storage.instance=this
},isCapable:function(){
return"undefined"!==typeof window.localStorage
},isSet:function(b){
return null!==this.get(b)
},initUnset:function(b,c){
null===this.get(b)&&this.set(b,c)
},get:function(b){
if(!this.isCapable())return null;
try{
return JSON.parse(localStorage.getItem(b))
}catch(c){
return window.localStorage.getItem(b)
}
},
getInt:function(b){
return~~this.get(b)
},getFloat:function(b){
return parseFloat(this.get(b))
},getBool:function(b){
return!!this.get(b)
},key:function(b){
return this.isCapable()?window.localStorage.key(b):null
},set:function(b,c){
if(!this.isCapable())return null;
try{
window.localStorage.setItem(b,JSON.stringify(c))
}catch(d){
console.log(d)
}
},setHighest:function(b,c){
c>this.getFloat(b)&&this.set(b,c)
},remove:function(b){
if(!this.isCapable())return null;
window.localStorage.removeItem(b)
},clear:function(){
if(!this.isCapable())return null;

window.localStorage.clear()
}
})
});
ig.baked=!0;

ig.module("plugins.io.mouse").defines(function(){
Mouse=ig.Class.extend({
pos:new Vector2(0,0),bindings:{
click:[ig.KEY.MOUSE1]
},init:function(){
ig.input.initMouse();
for(var b in this.bindings){
this[b]=b;
for(var c=0;
c<this.bindings[b].length;
c++)ig.input.bind(this.bindings[b][c],b)
}
},getLast:function(){
return this.pos
},getPos:function(){
this.pos.set(ig.input.mouse.x/ig.sizeHandler.sizeRatio.x/ig.sizeHandler.scaleRatioMultiplier.x,ig.input.mouse.y/ig.sizeHandler.sizeRatio.y/ig.sizeHandler.scaleRatioMultiplier.y);

return this.pos.clone()
}
})
});
ig.baked=!0;
ig.module("plugins.io.keyboard").defines(function(){
Keyboard=ig.Class.extend({
bindings:{
jump:[ig.KEY.W,ig.KEY.UP_ARROW],moveright:[ig.KEY.D,ig.KEY.RIGHT_ARROW],moveleft:[ig.KEY.A,ig.KEY.LEFT_ARROW],shoot:[ig.KEY.S,ig.KEY.DOWN_ARROW,ig.KEY.SPACE]
},init:function(){
for(var b in this.bindings){
this[b]=b;
for(var c=0;
c<this.bindings[b].length;
c++)ig.input.bind(this.bindings[b][c],b)
}
}
})
});
ig.baked=!0;

ig.module("plugins.io.gamepad-input").defines(function(){
ig.PADKEY={
BUTTON_0:0,PADBUTTON_1:1,BUTTON_2:2,BUTTON_3:3,BUTTON_LEFT_BUMPER:4,BUTTON_RIGHT_BUMPER:5,BUTTON_LEFT_TRIGGER:6,BUTTON_RIGHT_TRIGGER:7,BUTTON_LEFT_JOYSTICK:10,BUTTON_RIGHT_JOYSTICK:11,BUTTON_DPAD_UP:12,BUTTON_DPAD_DOWN:13,BUTTON_DPAD_LEFT:14,BUTTON_DPAD_RIGHT:15,BUTTON_MENU:16,AXIS_LEFT_JOYSTICK_X:0,AXIS_LEFT_JOYSTICK_Y:1,AXIS_RIGHT_JOYSTICK_X:2,AXIS_RIGHT_JOYSTICK_Y:3
};
ig.GamepadInput=ig.Class.extend({
isInit:!1,isSupported:!1,list:[],
bindings:{

},states:{

},presses:{

},releases:{

},downLocks:{

},upLocks:{

},leftStick:{
x:0,y:0
},rightStick:{
x:0,y:0
},start:function(){
if(!this.isInit){
this.isInit=!0;
var b=navigator.getGamepads||navigator.webkitGetGamepads;
b&&(!navigator.getGamepads&&navigator.webkitGetGamepads&&(navigator.getGamepads=navigator.webkitGetGamepads),this.list=navigator.getGamepads());
this.isSupported=b
}
},isAvailable:function(){
return this.isInit&&this.isSupported
},buttonPressed:function(b){
return"object"==typeof b?b.pressed:
1==b
},buttonDown:function(b){
if(b=this.bindings[b])this.states[b]=!0,this.downLocks[b]||(this.presses[b]=!0,this.downLocks[b]=!0)
},buttonUp:function(b){
if((b=this.bindings[b])&&this.downLocks[b]&&!this.upLocks[b])this.states[b]=!1,this.releases[b]=!0,this.upLocks[b]=!0
},clearPressed:function(){
for(var b in this.releases)this.states[b]=!1,this.downLocks[b]=!1;
this.releases={

};
this.presses={

};
this.upLocks={

}
},bind:function(b,c){
this.bindings[b]=c
},unbind:function(b){
this.releases[this.bindings[b]]=
!0;
this.bindings[b]=null
},unbindAll:function(){
this.bindings={

};
this.states={

};
this.presses={

};
this.releases={

};
this.downLocks={

};
this.upLocks={

}
},state:function(b){
return this.states[b]
},pressed:function(b){
return this.presses[b]
},released:function(b){
return this.releases[b]
},clamp:function(b,c,d){
return b<c?c:b>d?d:b
},pollGamepads:function(){
if(this.isSupported){
this.leftStick.x=0;
this.leftStick.y=0;
this.rightStick.x=0;
this.rightStick.y=0;
this.list=navigator.getGamepads();
for(var b in this.bindings){
for(var c=
!1,d=0;
d<this.list.length;
d++){
var e=this.list[d];
if(e&&e.buttons&&this.buttonPressed(e.buttons[b])){
c=!0;
break
}
}c?this.buttonDown(b):this.buttonUp(b)
}for(d=0;
d<this.list.length;
d++)if((e=this.list[d])&&e.axes){
b=e.axes[ig.GAMEPADINPUT.AXIS_LEFT_JOYSTICK_X];
var c=e.axes[ig.GAMEPADINPUT.AXIS_LEFT_JOYSTICK_Y],f=e.axes[ig.GAMEPADINPUT.AXIS_RIGHT_JOYSTICK_X],e=e.axes[ig.GAMEPADINPUT.AXIS_RIGHT_JOYSTICK_Y];
this.leftStick.x+=isNaN(b)?0:b;
this.leftStick.y+=isNaN(c)?0:c;
this.rightStick.x+=isNaN(f)?0:f;
this.rightStick.y+=
isNaN(e)?0:e
}0<this.list.length&&(this.leftStick.x=this.clamp(this.leftStick.x,-1,1),this.leftStick.y=this.clamp(this.leftStick.y,-1,1),this.rightStick.x=this.clamp(this.rightStick.x,-1,1),this.rightStick.y=this.clamp(this.rightStick.y,-1,1))
}
}
})
});
ig.baked=!0;

ig.module("plugins.io.gamepad").requires("plugins.io.gamepad-input").defines(function(){
Gamepad=ig.Class.extend({
bindings:{
padJump:[ig.PADKEY.BUTTON_0]
},init:function(){
ig.gamepadInput.start();
for(var b in this.bindings)for(var c=0;
c<this.bindings[b].length;
c++)ig.gamepadInput.bind(this.bindings[b][c],b)
},press:function(){

},held:function(){

},release:function(){

}
})
});
ig.baked=!0;

ig.module("plugins.io.multitouch").defines(function(){
Multitouch=ig.Class.extend({
init:function(){
ig.multitouchInput.start()
},getTouchesPos:function(){
if(ig.ua.mobile){
if(0<ig.multitouchInput.touches.length){
for(var b=[],c=0;
c<ig.multitouchInput.touches.length;
c++){
var d=ig.multitouchInput.touches[c];
b.push({
x:d.x,y:d.y
})
}return b
}return null
}
}
})
});
ig.baked=!0;

ig.module("plugins.io.multitouch-input").defines(function(){
ig.MultitouchInput=ig.Class.extend({
isStart:!1,touches:[],multitouchCapable:!1,lastEventUp:null,start:function(){
this.isStart||(this.isStart=!0,navigator.maxTouchPoints&&1<navigator.maxTouchPoints&&(this.multitouchCapable=!0),ig.ua.touchDevice&&(window.navigator.msPointerEnabled&&(ig.system.canvas.addEventListener("MSPointerDown",this.touchdown.bind(this),!1),ig.system.canvas.addEventListener("MSPointerUp",this.touchup.bind(this),!1),ig.system.canvas.addEventListener("MSPointerMove",
this.touchmove.bind(this),!1),ig.system.canvas.style.msContentZooming="none",ig.system.canvas.style.msTouchAction="none"),ig.system.canvas.addEventListener("touchstart",this.touchdown.bind(this),!1),ig.system.canvas.addEventListener("touchend",this.touchup.bind(this),!1),ig.system.canvas.addEventListener("touchmove",this.touchmove.bind(this),!1)))
},touchmove:function(b){
if(ig.ua.touchDevice){
var c=parseInt(ig.system.canvas.offsetWidth)||ig.system.realWidth,d=parseInt(ig.system.canvas.offsetHeight)||
ig.system.realHeight,c=ig.system.scale*(c/ig.system.realWidth),d=ig.system.scale*(d/ig.system.realHeight);
if(b.touches){
for(;
0<this.touches.length;
)this.touches.pop();
!this.multitouchCapable&&1<b.touches.length&&(this.multitouchCapable=!0);
var e={
left:0,top:0
};
ig.system.canvas.getBoundingClientRect&&(e=ig.system.canvas.getBoundingClientRect());
for(var f=0;
f<b.touches.length;
f++){
var g=b.touches[f];
g&&this.touches.push({
x:(g.clientX-e.left)/c,y:(g.clientY-e.top)/d
})
}
}else this.windowMove(b)
}try{
ig.soundHandler.unlockWebAudio()
}catch(l){

}
},
touchdown:function(b){
var c=parseInt(ig.system.canvas.offsetWidth)||ig.system.realWidth,d=parseInt(ig.system.canvas.offsetHeight)||ig.system.realHeight,c=ig.system.scale*(c/ig.system.realWidth),d=ig.system.scale*(d/ig.system.realHeight);
if(window.navigator.msPointerEnabled)this.windowKeyDown(b);
else if(ig.ua.touchDevice&&b.touches){
for(;
0<this.touches.length;
)this.touches.pop();
!this.multitouchCapable&&1<b.touches.length&&(this.multitouchCapable=!0);
var e={
left:0,top:0
};
ig.system.canvas.getBoundingClientRect&&
(e=ig.system.canvas.getBoundingClientRect());
for(var f=0;
f<b.touches.length;
f++){
var g=b.touches[f];
g&&this.touches.push({
x:(g.clientX-e.left)/c,y:(g.clientY-e.top)/d
})
}
}
},touchup:function(b){
var c=parseInt(ig.system.canvas.offsetWidth)||ig.system.realWidth;
parseInt(ig.system.canvas.offsetHeight);
c=ig.system.scale*(c/ig.system.realWidth);
if(window.navigator.msPointerEnabled)this.windowKeyUp(b);
else{
this.lastEventUp=b;
var d={
left:0,top:0
};
ig.system.canvas.getBoundingClientRect&&(d=ig.system.canvas.getBoundingClientRect());

if(ig.ua.touchDevice){
b=(b.changedTouches[0].clientX-d.left)/c;
for(c=0;
c<this.touches.length;
c++)this.touches[c].x>=b-40&&this.touches[c].x<=b+40&&this.touches.splice(c,1)
}
}if(ig.visibilityHandler)ig.visibilityHandler.onChange("focus");
try{
ig.soundHandler.unlockWebAudio()
}catch(e){

}
},windowKeyDown:function(b){
var c=parseInt(ig.system.canvas.offsetWidth)||ig.system.realWidth,d=parseInt(ig.system.canvas.offsetHeight)||ig.system.realHeight,c=ig.system.scale*(c/ig.system.realWidth),d=ig.system.scale*
(d/ig.system.realHeight);
if(window.navigator.msPointerEnabled){
var e={
left:0,top:0
};
ig.system.canvas.getBoundingClientRect&&(e=ig.system.canvas.getBoundingClientRect());
b=b.changedTouches?b.changedTouches:[b];
for(var f=0;
f<b.length;
++f){
for(var g=b[f],l="undefined"!=typeof g.identifier?g.identifier:"undefined"!=typeof g.pointerId?g.pointerId:1,p=(g.clientX-e.left)/c,g=(g.clientY-e.top)/d,j=0;
j<this.touches.length;
++j)this.touches[j].identifier==l&&this.touches.splice(j,1);
this.touches.push({
x:p,y:g,
identifier:l
})
}for(c=0;
c<this.touches.length;
c++);

}
},windowKeyUp:function(b){
b="undefined"!=typeof b.identifier?b.identifier:"undefined"!=typeof b.pointerId?b.pointerId:1;
for(var c=0;
c<this.touches.length;
++c)this.touches[c].identifier==b&&this.touches.splice(c,1);
for(;
0<this.touches.length;
)this.touches.pop();
if(ig.visibilityHandler)ig.visibilityHandler.onChange("focus");
try{
ig.soundHandler.unlockWebAudio()
}catch(d){

}
},windowMove:function(b){
var c=parseInt(ig.system.canvas.offsetWidth)||ig.system.realWidth,
d=parseInt(ig.system.canvas.offsetHeight)||ig.system.realHeight,c=ig.system.scale*(c/ig.system.realWidth),d=ig.system.scale*(d/ig.system.realHeight),e={
left:0,top:0
};
ig.system.canvas.getBoundingClientRect&&(e=ig.system.canvas.getBoundingClientRect());
if(window.navigator.msPointerEnabled)for(var f="undefined"!=typeof b.identifier?b.identifier:"undefined"!=typeof b.pointerId?b.pointerId:1,g=0;
g<this.touches.length;
++g)if(this.touches[g].identifier==f){
var l=(b.clientY-e.top)/d;
this.touches[g].x=(b.clientX-
e.left)/c;
this.touches[g].y=l
}try{
ig.soundHandler.unlockWebAudio()
}catch(p){

}
},clear:function(){
for(var b=0;
b<this.released.length;
++b)this.released[b]&&(this.released.splice(b,1),b--)
},pollMultitouch:function(b){
!this.multitouchCapable&&1<b&&(this.multitouchCapable=!0)
},spliceFromArray:function(b,c){
for(var d=0;
d<c.length;
d++)for(var e=0;
e<b.length;
e++)b[e].identifier===c[d].identifier&&(b.splice(e,1),e--)
},updateSizeProperties:function(){
var b=parseInt(ig.system.canvas.offsetWidth)||ig.system.realWidth,
c=parseInt(ig.system.canvas.offsetHeight)||ig.system.realHeight;
this.scaleX=ig.system.scale*(b/ig.system.realWidth);
this.scaleY=ig.system.scale*(c/ig.system.realHeight)
},upgrade:function(b,c,d){
var e={
left:0,top:0
};
ig.system.canvas.getBoundingClientRect&&(e=ig.system.canvas.getBoundingClientRect());
for(var f=(d.clientX-e.left)/this.scaleX,e=(d.clientY-e.top)/this.scaleY,g=0;
g<b.length;
g++)if(void 0!==typeof b[g].identifier&&void 0!==typeof d.identifier&&d.identifier===b[g].identifier){
b.splice(g,
1);
c.push({
identifier:d.identifier,x:f,y:e
});
break
}
},updateArray:function(b,c){
var d={
left:0,top:0
};
ig.system.canvas.getBoundingClientRect&&(d=ig.system.canvas.getBoundingClientRect());
for(var e=(c.clientX-d.left)/this.scaleX,d=(c.clientY-d.top)/this.scaleY,f=0;
f<b.length;
f++)if(void 0!==typeof b[f].identifier&&void 0!==typeof c.identifier&&c.identifier===b[f].identifier){
b[f].x=e;
b[f].y=d;
break
}
}
})
});
ig.baked=!0;

ig.module("plugins.io.fake-storage").requires("impact.game").defines(function(){
ig.FakeStorage=ig.Class.extend({
tempData:{

},init:function(){
ig.FakeStorage.instance=this
},initUnset:function(b,c){
null===this.get(b)&&this.set(b,c)
},set:function(b,c){
this.tempData[b]=JSON.stringify(c)
},setHighest:function(b,c){
c>this.getFloat(b)&&this.set(b,c)
},get:function(b){
return"undefined"==typeof this.tempData[b]?null:JSON.parse(this.tempData[b])
},getInt:function(b){
return~~this.get(b)
},getFloat:function(b){
return parseFloat(this.get(b))
},
getBool:function(b){
return!!this.get(b)
},isSet:function(b){
return null!==this.get(b)
},remove:function(b){
delete this.tempData[b]
},clear:function(){
this.tempData={

}
}
})
});
ig.baked=!0;

ig.module("plugins.io.io-manager").requires("plugins.io.storage","plugins.io.mouse","plugins.io.keyboard","plugins.io.gamepad","plugins.io.multitouch","plugins.io.multitouch-input","plugins.io.gamepad-input","plugins.io.fake-storage").defines(function(){
IoManager=ig.Class.extend({
version:"1.0.0",storage:null,localStorageSupport:!1,mouse:null,keyboard:null,multitouch:null,gamepad:null,init:function(){
ig.multitouchInput=new ig.MultitouchInput;
ig.gamepadInput=new ig.GamepadInput;
this.unbindAll();
this.initStorage();

this.initMouse();
this.initKeyboard()
},unbindAll:function(){
ig.input.unbindAll();
ig.gamepadInput.unbindAll()
},initStorage:function(){
try{
window.localStorage.setItem("test","test"),window.localStorage.removeItem("test"),this.storage=new ig.Storage
}catch(b){
console.log("using fake storage"),this.storage=new ig.FakeStorage
}
},initMouse:function(){
this.mouse=new Mouse
},initKeyboard:function(){
this.keyboard=new Keyboard
},initMultitouch:function(){
this.multitouch=new Multitouch
},initGamepad:function(){
this.gamepad=
new Gamepad
},press:function(b){
return ig.input.pressed(b)||this.gamepad&&this.gamepad.press(b)?!0:!1
},held:function(b){
return ig.input.state(b)||this.gamepad&&this.gamepad.state(b)?!0:!1
},release:function(b){
return ig.input.released(b)||this.gamepad&&this.gamepad.released(b)?!0:!1
},getClickPos:function(){
return this.mouse.getPos()
},getLastClickPos:function(){
return this.mouse.getLast()
},getTouchesPos:function(){
return this.multitouch.getTouchesPos()
},checkOverlap:function(b,c,d,e,f){
return b.x>c+
e||b.x<c||b.y>d+f||b.y<d?!1:!0
},clear:function(){
ig.multitouchInput.clear()
},_supportsLocalStorage:function(){
try{
return localStorage.setItem("test","test"),localStorage.removeItem("test"),this.localStorageSupport="localStorage"in window&&null!==window.localStorage
}catch(b){
return this.localStorageSupport
}
},storageIsSet:function(b){
return"function"===typeof this.storage.isSet?this.storage.isSet(b):null
},storageGet:function(b){
return"function"===typeof this.storage.get?this.storage.get(b):null
},storageSet:function(b,
c){
return"function"===typeof this.storage.set?this.storage.set(b,c):null
},assert:function(b,c,d){
if(c!==d)throw"actualValue:"+c+" not equal to testValue:"+d+" at "+b;

}
})
});
ig.baked=!0;

ig.module("plugins.io.storage-manager").requires("impact.game","plugins.io.io-manager").defines(function(){
ig.Game.prototype.name="MJS-Game";
ig.Game.prototype.version="1.0.0";
ig.Game.prototype.sessionData={

};
ig.Game.prototype.initData=function(){
return this.sessionData={
sound:0.5,music:0.5,level:1,score:0
}
};
ig.Game.prototype.setupStorageManager=function(){
"undefined"===typeof this.name?console.error("Cannot found Game Name, Storage Manager Cancelled."):"undefined"===typeof this.version?console.error("Cannot found Game Version, Storage Manager Cancelled."):
(this.io||(this.io=new IoManager,console.log("IO Manager doesn't existed. Initialize...")),console.log("Plug in Storage Manager"),this.storage=this.io.storage,this.storageName=this.name+"-v"+this.version,this.loadAll())
};
ig.Game.prototype.loadAll=function(){
var b=this.storage.get(this.storageName);
if(null===b||"undefined"===typeof b)b=this.initData();
for(var c in b)this.sessionData[c]=b[c];
this.storage.set(this.storageName,b)
};
ig.Game.prototype.saveAll=function(){
var b=this.storage.get(this.storageName),
c;
for(c in b)b[c]=this.sessionData[c];
this.storage.set(this.storageName,b)
};
ig.Game.prototype.load=function(b){
return this.storage.get(this.storageName)[b]
};
ig.Game.prototype.save=function(b,c){
var d=this.storage.get(this.storageName);
d[b]=c;
this.storage.set(this.storageName,d)
}
});
ig.baked=!0;

ig.module("plugins.splash-loader").requires("impact.loader","impact.animation").defines(function(){
ig.SplashLoader=ig.Loader.extend({
tapToStartDivId:"tap-to-start",resources:[new ig.Image("media/graphics/backgrounds/grey-bg.png"),new ig.Image("media/graphics/sprites/ingame.png"),new ig.Image("media/graphics/tutorial/btn-yes.png"),new ig.Image("media/graphics/tutorial/btn-no.png"),new ig.Image("media/graphics/sprites/top-bar.png"),new ig.Image("media/graphics/sprites/score-bg.png"),new ig.Image("media/graphics/sprites/giftbox-bg.png"),
new ig.Image("media/graphics/sprites/popup-score.png")],loadAssets:[{
type:"image",name:"title-en",path:"media/graphics/sprites/title.png"
},{
type:"image",name:"bg-en",path:"media/graphics/sprites/bg-en.png"
},{
type:"image",name:"bgmain",path:"media/graphics/sprites/bg-menu.png"
},{
type:"image",name:"bgmain2",path:"media/graphics/sprites/bg-menu2.png"
},{
type:"image",name:"popup-pause",path:"media/graphics/sprites/paused.png"
},{
type:"image",name:"popup-setting",path:"media/graphics/sprites/settings.png"
},
{
type:"image",name:"popup",path:"media/graphics/sprites/popup.png"
},{
type:"image",name:"timebg",path:"media/graphics/sprites/time-bg.png"
},{
type:"image",name:"result-header",path:"media/graphics/sprites/result.png"
},{
type:"image",name:"result-panel",path:"media/graphics/sprites/result_panel.png"
},{
type:"image",name:"score-bg",path:"media/graphics/sprites/score-bg.png"
},{
type:"json",name:"ingame"
}],_unloadedAtlas:[],bg:new ig.Image("media/graphics/sprites/bg-menu.png"),bg2:new ig.Image("media/graphics/sprites/bg-menu2.png"),
logo:new ig.Image("media/graphics/sprites/title.png"),loadBg:new ig.Image("media/graphics/loading/loading-bg.png"),loadBar:new ig.Image("media/graphics/loading/loading-bar.png"),loaderStatus:0,init:function(b,c){
for(var d=0;
d<this.loadAssets.length;
d++){
var e=this.loadAssets[d];
e.loaded=!1;
this._unloadedAtlas.push(e)
}this.parent(b,c);
ig.apiHandler.run("MJSPreroll")
},load:function(){
ig.system.clear("#000");
if(!this.resources.length){
if(!this.loadAssets.length){
this.end();
return
}this.loadingAssets()
}for(var b=
0;
b<this.resources.length;
b++)this.loadResource(this.resources[b]);
this._intervalId=setInterval(this.draw.bind(this),16)
},end:function(){
this.parent();
this.loaderStatus=this._drawStatus=1;
_SETTINGS.TapToStartAudioUnlock.Enabled?this.tapToStartDiv(function(){
this.loaderStatus=2;
ig.system.setGame(MyGame)
}):(this.loaderStatus=2,ig.system.setGame(MyGame));
this.draw()
},tapToStartDiv:function(b){
this.desktopCoverDIV=document.getElementById(this.tapToStartDivId);
if(!this.desktopCoverDIV){
this.desktopCoverDIV=
document.createElement("div");
this.desktopCoverDIV.id=this.tapToStartDivId;
this.desktopCoverDIV.setAttribute("class","play");
this.desktopCoverDIV.setAttribute("style","position: absolute;
 display: block;
 z-index: 999999;
 background-color: rgba(23, 32, 53, 0.7);
 visibility: visible;
 font-size: 10vmin;
 text-align: center;
 vertical-align: middle;
 -webkit-touch-callout: none;
 -webkit-user-select: none;
 -khtml-user-select: none;
 -moz-user-select: none;
 -ms-user-select: none;
 user-select: none;
");
this.desktopCoverDIV.innerHTML=
"<div style='color:white;
background-color: rgba(255, 255, 255, 0.3);
 border: 2px solid #fff;
 font-size:20px;
 border-radius: 5px;
 position: relative;
 float: left;
 top: 50%;
 left: 50%;
 transform: translate(-50%, -50%);
'><div style='padding:20px 50px;
 font-family: "+fonts.font4+";
'>"+_STRINGS.Splash.TapToStart+"</div></div>";
(document.getElementById("play").parentNode||document.getElementById("ajaxbar")).appendChild(this.desktopCoverDIV);
try{
"undefined"!==typeof ig.sizeHandler?"undefined"!==typeof ig.sizeHandler.coreDivsToResize&&
ig.sizeHandler.coreDivsToResize.push("#"+this.tapToStartDivId):"undefined"!==typeof coreDivsToResize&&(coreDivsToResize.push(this.tapToStartDivId),"function"===typeof sizeHandler&&sizeHandler())
}catch(c){
console.log(c)
}this.desktopCoverDIV.addEventListener("click",function(){
ig.soundHandler.unlockWebAudio();
this.setAttribute("style","visibility: hidden;
");
"function"===typeof b&&b()
})
}
},_loadCallback:function(b,c){
if(c){
for(var d=b.split("."),e="",f=0;
f<d.length-1;
f++)e+=d[f];
e=e.split("/");
e=e[e.length-
1];
imgCache[e]?imgCache[e].path.img=b:(imgCache[e]={
path:{
img:"",json:""
}
},f=d[d.length-1],"png"==f||"PNG"==f||"jpg"==f||"JPG"==f?imgCache[e].path.img=b:imgCache[e].path[d[d.length-1]]=b);
this._unloaded.erase(b)
}else throw"Failed to load resource: "+b;
this.status=1-(this._unloaded.length+this._unloadedAtlas.length)/(this.resources.length+this.loadAssets.length);
0==this._unloaded.length&&this.loadingAssets()
},loadingAssets:function(){
for(var b=0;
b<this.loadAssets.length;
b++){
var c=this.loadAssets[b],
d=null;
"image"==c.type?d=this.imgLoaded.bind(this):"json"==c.type&&(c.path="",d=this.jsonLoaded.bind(this));
ig.Asset[c.type](c.name,c.path,d)
}this.loadAssets.length||this.end()
},jsonLoaded:function(b,c){
if(b){
for(var d=0;
d<this._unloadedAtlas.length;
d++)b=this._unloadedAtlas[d],b.name==c&&(this._unloadedAtlas[d].loaded=!0);
console.log("Json Loaded")
}else throw"Failed to load atlas: "+c;
this.checkUnloadedAtlas()
},imgLoaded:function(b,c){
if(c)for(var d=0;
d<this._unloadedAtlas.length;
d++)this._unloadedAtlas[d].path==
b&&(this._unloadedAtlas[d].loaded=!0);
else throw"Failed to load image: "+b;
imageCache[b]||(imageCache[b]=ig.Image.cache[b]);
this.checkUnloadedAtlas()
},checkUnloadedAtlas:function(){
for(var b=0,c=0;
c<this._unloadedAtlas.length;
c++)this._unloadedAtlas[c].loaded&&b++;
this.status=1-(this._unloaded.length+(this._unloadedAtlas.length-b))/(this.resources.length+this.loadAssets.length);
b==this.loadAssets.length&&setTimeout(this.end.bind(this),250)
},setupCustomAnimation:function(){
this.animHeight=this.customAnim.height;

this.animWidth=this.customAnim.width;
this.customAnim=new ig.Animation(this.customAnim,0.025,[0,1,2,3,4,5,6,7])
},animate:function(){
ig.Timer.step();
this.customAnim.update()
},drawCheck:0,draw:function(){
this._drawStatus+=(this.status-this._drawStatus)/5;
1===this.drawCheck&&console.log("Font should be loaded before loader draw loop");
2>this.drawCheck&&this.drawCheck++;
var b=ig.system.context,c=ig.system.width,d=ig.system.height,e=c/2,f=d/2;
b.save();
b.fillStyle="black";
b.fillRect(0,0,ig.system.width,
ig.system.height);
var g=1;
d>c&&(g=2.25);
b.save();
b.translate(ig.system.getDrawPos(e),ig.system.getDrawPos(0));
b.scale(g,g);
g=-this.bg.width/2;
f=-f/2;
ig.ua.mobile?this.bg2.draw(g,f):this.bg.draw(g,f);
b.restore();
var f=0.1*d,g=0.75,l=1;
d>c&&(g=0.5,f=0.3*d,l=0.7);
c=f+this.logo.height*g+60;
b.save();
b.translate(ig.system.getDrawPos(e),ig.system.getDrawPos(f));
b.scale(g,g);
this.logo.draw(-this.logo.width/2,100);
b.restore();
b.font="30px "+fonts.font4;
b.textAlign="center";
b.fillStyle="black";
b.fillText("",
e,c+24);
b.save();
b.translate(ig.system.getDrawPos(e),ig.system.getDrawPos(c+30+10));
b.scale(l,l);
e=-(this.loadBg.width/2);
this.loadBg.draw(e,100);
this.loadBar.draw(e+4.5,105,0,0,this._drawStatus*this.loadBar.width,this.loadBar.height);
b.restore();
b.restore()
}
})
});
ig.baked=!0;

ig.module("plugins.tween").requires("impact.entity").defines(function(){
Array.prototype.indexOf||(Array.prototype.indexOf=function(b){
for(var c=0;
c<this.length;
++c)if(this[c]===b)return c;
return-1
});
ig.Entity.prototype.tweens=[];
ig.Entity.prototype._preTweenUpdate=ig.Entity.prototype.update;
ig.Entity.prototype.update=function(){
this._preTweenUpdate();
if(0<this.tweens.length){
for(var b=[],c=0;
c<this.tweens.length;
c++)this.tweens[c].update(),this.tweens[c].complete||b.push(this.tweens[c]);
this.tweens=
b
}
};
ig.Entity.prototype.tween=function(b,c,d){
b=new ig.Tween(this,b,c,d);
this.tweens.push(b);
return b
};
ig.Entity.prototype.pauseTweens=function(){
for(var b=0;
b<this.tweens.length;
b++)this.tweens[b].pause()
};
ig.Entity.prototype.resumeTweens=function(){
for(var b=0;
b<this.tweens.length;
b++)this.tweens[b].resume()
};
ig.Entity.prototype.stopTweens=function(b){
for(var c=0;
c<this.tweens.length;
c++)this.tweens[c].stop(b)
};
ig.Tween=function(b,c,d,e){
var f={

},g={

},l={

},p=0,j=!1,n=!1,q=!1;
this.duration=d;
this.paused=
this.complete=!1;
this.easing=ig.Tween.Easing.Linear.EaseNone;
this.onComplete=!1;
this.loop=this.delay=0;
this.loopCount=-1;
ig.merge(this,e);
this.loopNum=this.loopCount;
this.chain=function(b){
q=b
};
this.initEnd=function(b,c,d){
if("object"!==typeof c[b])d[b]=c[b];
else for(subprop in c[b])d[b]||(d[b]={

}),this.initEnd(subprop,c[b],d[b])
};
this.initStart=function(b,c,d,e){
if("object"!==typeof d[b])"undefined"!==typeof c[b]&&(e[b]=d[b]);
else for(subprop in d[b])e[b]||(e[b]={

}),"undefined"!==typeof c[b]&&this.initStart(subprop,
c[b],d[b],e[b])
};
this.start=function(){
this.paused=this.complete=!1;
this.loopNum=this.loopCount;
p=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
n=!0;
j=new ig.Timer;
for(var d in c)this.initEnd(d,c,g);
for(d in g)this.initStart(d,g,b,f),this.initDelta(d,l,b,g)
};
this.initDelta=function(b,c,d,e){
if("object"!==typeof e[b])c[b]=e[b]-d[b];
else for(subprop in e[b])c[b]||(c[b]={

}),this.initDelta(subprop,c[b],d[b],e[b])
};
this.propUpdate=function(b,c,d,e,f){
if("object"!==typeof d[b])c[b]="undefined"!=typeof d[b]?
d[b]+e[b]*f:c[b];
else for(subprop in d[b])this.propUpdate(subprop,c[b],d[b],e[b],f)
};
this.propSet=function(b,c,d){
if("object"!==typeof c[b])d[b]=c[b];
else for(subprop in c[b])d[b]||(d[b]={

}),this.propSet(subprop,c[b],d[b])
};
this.update=function(){
if(!n)return!1;
if(this.delay){
if(j.delta()<this.delay)return;
this.delay=0;
j.reset()
}if(this.paused||this.complete)return!1;
var c=(j.delta()+p)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in l)this.propUpdate(property,b,f,l,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
q&&q.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in f)this.propSet(property,f,b);
p=0;
j.reset();
-1!=this.loopNum&&this.loopNum--
}else if(this.loop==ig.Tween.Loop.Reverse){
c={

};
d={

};
ig.merge(c,g);
ig.merge(d,f);
ig.merge(f,c);
ig.merge(g,d);
for(property in g)this.initDelta(property,l,b,g);
p=0;
j.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
j&&j.delta&&(p+=j.delta())
};
this.resume=function(){
this.paused=
!1;
j&&j.reset&&j.reset()
};
this.stop=function(b){
b&&(this.loop=this.complete=this.paused=!1,p+=d,this.update());
this.complete=!0
}
};
ig.Tween.Loop={
Revert:1,Reverse:2
};
ig.Tween.Easing={
Linear:{

},Quadratic:{

},Cubic:{

},Quartic:{

},Quintic:{

},Sinusoidal:{

},Exponential:{

},Circular:{

},Elastic:{

},Back:{

},Bounce:{

}
};
ig.Tween.Easing.Linear.EaseNone=function(b){
return b
};
ig.Tween.Easing.Quadratic.EaseIn=function(b){
return b*b
};
ig.Tween.Easing.Quadratic.EaseOut=function(b){
return-b*(b-2)
};
ig.Tween.Easing.Quadratic.EaseInOut=
function(b){
return 1>(b*=2)?0.5*b*b:-0.5*(--b*(b-2)-1)
};
ig.Tween.Easing.Cubic.EaseIn=function(b){
return b*b*b
};
ig.Tween.Easing.Cubic.EaseOut=function(b){
return--b*b*b+1
};
ig.Tween.Easing.Cubic.EaseInOut=function(b){
return 1>(b*=2)?0.5*b*b*b:0.5*((b-=2)*b*b+2)
};
ig.Tween.Easing.Quartic.EaseIn=function(b){
return b*b*b*b
};
ig.Tween.Easing.Quartic.EaseOut=function(b){
return-(--b*b*b*b-1)
};
ig.Tween.Easing.Quartic.EaseInOut=function(b){
return 1>(b*=2)?0.5*b*b*b*b:-0.5*((b-=2)*b*b*b-2)
};
ig.Tween.Easing.Quintic.EaseIn=
function(b){
return b*b*b*b*b
};
ig.Tween.Easing.Quintic.EaseOut=function(b){
return(b-=1)*b*b*b*b+1
};
ig.Tween.Easing.Quintic.EaseInOut=function(b){
return 1>(b*=2)?0.5*b*b*b*b*b:0.5*((b-=2)*b*b*b*b+2)
};
ig.Tween.Easing.Sinusoidal.EaseIn=function(b){
return-Math.cos(b*Math.PI/2)+1
};
ig.Tween.Easing.Sinusoidal.EaseOut=function(b){
return Math.sin(b*Math.PI/2)
};
ig.Tween.Easing.Sinusoidal.EaseInOut=function(b){
return-0.5*(Math.cos(Math.PI*b)-1)
};
ig.Tween.Easing.Exponential.EaseIn=function(b){
return 0==b?0:Math.pow(2,
10*(b-1))
};
ig.Tween.Easing.Exponential.EaseOut=function(b){
return 1==b?1:-Math.pow(2,-10*b)+1
};
ig.Tween.Easing.Exponential.EaseInOut=function(b){
return 0==b?0:1==b?1:1>(b*=2)?0.5*Math.pow(2,10*(b-1)):0.5*(-Math.pow(2,-10*(b-1))+2)
};
ig.Tween.Easing.Circular.EaseIn=function(b){
return-(Math.sqrt(1-b*b)-1)
};
ig.Tween.Easing.Circular.EaseOut=function(b){
return Math.sqrt(1- --b*b)
};
ig.Tween.Easing.Circular.EaseInOut=function(b){
return 1>(b/=0.5)?-0.5*(Math.sqrt(1-b*b)-1):0.5*(Math.sqrt(1-(b-=2)*b)+1)
};
ig.Tween.Easing.Elastic.EaseIn=
function(b){
var c,d=0.1,e=0.4;
if(0==b)return 0;
if(1==b)return 1;
e||(e=0.3);
!d||1>d?(d=1,c=e/4):c=e/(2*Math.PI)*Math.asin(1/d);
return-(d*Math.pow(2,10*(b-=1))*Math.sin(2*(b-c)*Math.PI/e))
};
ig.Tween.Easing.Elastic.EaseOut=function(b){
var c,d=0.1,e=0.4;
if(0==b)return 0;
if(1==b)return 1;
e||(e=0.3);
!d||1>d?(d=1,c=e/4):c=e/(2*Math.PI)*Math.asin(1/d);
return d*Math.pow(2,-10*b)*Math.sin(2*(b-c)*Math.PI/e)+1
};
ig.Tween.Easing.Elastic.EaseInOut=function(b){
var c,d=0.1,e=0.4;
if(0==b)return 0;
if(1==b)return 1;

e||(e=0.3);
!d||1>d?(d=1,c=e/4):c=e/(2*Math.PI)*Math.asin(1/d);
return 1>(b*=2)?-0.5*d*Math.pow(2,10*(b-=1))*Math.sin(2*(b-c)*Math.PI/e):0.5*d*Math.pow(2,-10*(b-=1))*Math.sin(2*(b-c)*Math.PI/e)+1
};
ig.Tween.Easing.Back.EaseIn=function(b){
return b*b*(2.70158*b-1.70158)
};
ig.Tween.Easing.Back.EaseOut=function(b){
return(b-=1)*b*(2.70158*b+1.70158)+1
};
ig.Tween.Easing.Back.EaseInOut=function(b){
return 1>(b*=2)?0.5*b*b*(3.5949095*b-2.5949095):0.5*((b-=2)*b*(3.5949095*b+2.5949095)+2)
};
ig.Tween.Easing.Bounce.EaseIn=
function(b){
return 1-ig.Tween.Easing.Bounce.EaseOut(1-b)
};
ig.Tween.Easing.Bounce.EaseOut=function(b){
return(b/=1)<1/2.75?7.5625*b*b:b<2/2.75?7.5625*(b-=1.5/2.75)*b+0.75:b<2.5/2.75?7.5625*(b-=2.25/2.75)*b+0.9375:7.5625*(b-=2.625/2.75)*b+0.984375
};
ig.Tween.Easing.Bounce.EaseInOut=function(b){
return 0.5>b?0.5*ig.Tween.Easing.Bounce.EaseIn(2*b):0.5*ig.Tween.Easing.Bounce.EaseOut(2*b-1)+0.5
};
ig.Tween.Interpolation={
Linear:function(b,c){
var d=b.length-1,e=d*c,f=Math.floor(e),g=TWEEN.Interpolation.Utils.Linear;

return 0>c?g(b[0],b[1],e):1<c?g(b[d],b[d-1],d-e):g(b[f],b[f+1>d?d:f+1],e-f)
}
}
});
ig.baked=!0;

ig.module("plugins.patches.entity-patch").requires("impact.entity").defines(function(){
ig.Entity.inject({
handleMovementTrace:function(b){
this.standing=!1;
b.collision.y&&(0<this.bounciness&&Math.abs(this.vel.y)>this.minBounceVelocity?this.vel.y*=-this.bounciness:(0<this.vel.y&&(this.standing=!0),this.vel.y=0));
b.collision.x&&(this.vel.x=0<this.bounciness&&Math.abs(this.vel.x)>this.minBounceVelocity?this.vel.x*-this.bounciness:0);
if(b.collision.slope){
var c=b.collision.slope;
if(0<this.bounciness){
var d=
this.vel.x*c.nx+this.vel.y*c.ny;
this.vel.x=(this.vel.x-2*c.nx*d)*this.bounciness;
this.vel.y=(this.vel.y-2*c.ny*d)*this.bounciness
}else d=(this.vel.x*c.x+this.vel.y*c.y)/(c.x*c.x+c.y*c.y),this.vel.x=c.x*d,this.vel.y=c.y*d,c=Math.atan2(c.x,c.y),c>this.slopeStanding.min&&c<this.slopeStanding.max&&(this.standing=!0)
}this.pos.x=b.pos.x;
this.pos.y=b.pos.y
}
})
});
ig.baked=!0;

ig.module("plugins.tweens-handler").requires("impact.entity","plugins.tween","plugins.patches.entity-patch").defines(function(){
Array.prototype.indexOf||(Array.prototype.indexOf=function(b){
for(var d=0;
d<this.length;
++d)if(this[d]===b)return d;
return-1
});
ig.TweensHandler=ig.Class.extend({
_tweens:[],_systemPausedTweens:[],init:function(){

},getAll:function(){
return this._tweens
},removeAll:function(){
this._tweens=[]
},add:function(b){
this._tweens.push(b)
},remove:function(b){
b=this._tweens.indexOf(b);

-1!==b&&this._tweens.splice(b,1)
},onSystemPause:function(){
if(0===this._tweens.length)return!1;
for(var b=0,d=null;
b<this._tweens.length;
)d=this._tweens[b],d._isPlaying&&(this._systemPausedTweens.push(d),d.pause()),b++;
return!0
},onSystemResume:function(){
if(0===this._systemPausedTweens.length)return!1;
for(var b=0;
b<this._systemPausedTweens.length;
)this._systemPausedTweens[b].resume(),b++;
this._systemPausedTweens=[];
return!0
},update:function(b,d){
if(0===this._tweens.length)return!1;
var e=0;
for(b=void 0!==
b?b:ig.game.tweens.now();
e<this._tweens.length;
)this._tweens[e].update(b)||d?e++:this._tweens.splice(e,1);
return!0
},now:function(){
return Date.now()
}
});
ig.TweenDef=ig.Class.extend({
_ent:null,_valuesStart:{

},_valuesEnd:{

},_valuesStartRepeat:{

},_duration:1E3,_repeat:0,_yoyo:!1,_isPlaying:!1,_reversed:!1,_delayTime:0,_startTime:null,_pauseTime:null,_easingFunction:ig.Tween.Easing.Linear.EaseNone,_interpolationFunction:ig.Tween.Interpolation.Linear,_chainedTweens:[],_onStartCallback:null,_onStartCallbackFired:!1,
_onUpdateCallback:null,_onCompleteCallback:null,_onStopCallback:null,_onPauseCallback:null,_onResumeCallback:null,_currentElapsed:0,init:function(b){
this._object=b
},to:function(b,d){
this._valuesEnd=b;
void 0!==d&&(this._duration=d);
return this
},start:function(b){
if(this._isPlaying)return this;
ig.game.tweens.add(this);
this._isPlaying=!0;
this._onStartCallbackFired=!1;
this._startTime=void 0!==b?b:ig.game.tweens.now();
this._startTime+=this._delayTime;
for(var d in this._valuesEnd){
if(this._valuesEnd[d]instanceof
Array){
if(0===this._valuesEnd[d].length)continue;
this._valuesEnd[d]=[this._object[d]].concat(this._valuesEnd[d])
}void 0!==this._object[d]&&(this._valuesStart[d]=this._object[d],!1===this._valuesStart[d]instanceof Array&&(this._valuesStart[d]*=1),this._valuesStartRepeat[d]=this._valuesStart[d]||0)
}return this
},stop:function(){
if(!this._isPlaying)return this;
ig.game.tweens.remove(this);
this._isPlaying=!1;
null!==this._onStopCallback&&this._onStopCallback.call(this._object,this._object);
this.stopChainedTweens();

return this
},pause:function(){
if(!this._isPlaying)return this;
ig.game.tweens.remove(this);
this._isPlaying=!1;
this._pauseTime=ig.game.tweens.now();
null!==this._onPauseCallback&&this._onPauseCallback.call(this._object,this._object);
return this
},resume:function(){
if(this._isPlaying||!this._pauseTime)return this;
var b=ig.game.tweens.now()-this._pauseTime;
this._startTime+=b;
ig.game.tweens.add(this);
this._isPlaying=!0;
null!==this._onResumeCallback&&this._onResumeCallback.call(this._object,this._object);

this._pauseTime=null;
return this
},end:function(){
this.update(this._startTime+this._duration);
return this
},stopChainedTweens:function(){
for(var b=0,d=this._chainedTweens.length;
b<d;
b++)this._chainedTweens[b].stop()
},delay:function(b){
this._delayTime=b;
return this
},repeat:function(b){
this._repeat=b;
return this
},repeatDelay:function(b){
this._repeatDelayTime=b;
return this
},yoyo:function(b){
this._yoyo=b;
return this
},easing:function(b){
this._easingFunction=b;
return this
},interpolation:function(b){
this._interpolationFunction=
b;
return this
},chain:function(){
this._chainedTweens=arguments;
return this
},onStart:function(b){
this._onStartCallback=b;
return this
},onUpdate:function(b){
this._onUpdateCallback=b;
return this
},onComplete:function(b){
this._onCompleteCallback=b;
return this
},onStop:function(b){
this._onStopCallback=b;
return this
},onPause:function(b){
this._onPauseCallback=b;
return this
},onResume:function(b){
this._onResumeCallback=b;
return this
},update:function(b){
var d,e,f;
if(b<this._startTime)return!0;
!1===this._onStartCallbackFired&&
(null!==this._onStartCallback&&this._onStartCallback.call(this._object,this._object),this._onStartCallbackFired=!0);
e=(b-this._startTime)/this._duration;
this._currentElapsed=e=1<e?1:e;
f=this._easingFunction(e);
for(d in this._valuesEnd)if(void 0!==this._valuesStart[d]){
var g=this._valuesStart[d]||0,l=this._valuesEnd[d];
l instanceof Array?this._object[d]=this._interpolationFunction(l,f):("string"===typeof l&&(l="+"===l.charAt(0)||"-"===l.charAt(0)?g+parseFloat(l):parseFloat(l)),"number"===typeof l&&
(this._object[d]=g+(l-g)*f))
}null!==this._onUpdateCallback&&this._onUpdateCallback.call(this._object,this._object,f);
if(1===e)if(0<this._repeat){
isFinite(this._repeat)&&this._repeat--;
for(d in this._valuesStartRepeat)"string"===typeof this._valuesEnd[d]&&(this._valuesStartRepeat[d]=_valuesStartRepeat[d]+parseFloat(_valuesEnd[d])),this._yoyo&&(e=this._valuesStartRepeat[d],this._valuesStartRepeat[d]=this._valuesEnd[d],this._valuesEnd[d]=e),this._valuesStart[d]=this._valuesStartRepeat[d];
this._yoyo&&
(this._reversed=!this._reversed);
this._startTime=void 0!==this._repeatDelayTime?b+this._repeatDelayTime:b+this._delayTime
}else{
null!==this._onCompleteCallback&&this._onCompleteCallback.call(this._object,this._object);
b=0;
for(d=this._chainedTweens.length;
b<d;
b++)this._chainedTweens[b].start(this._startTime+this._duration);
return!1
}return!0
}
});
var b=[1];
ig.Tween.Interpolation={
Linear:function(b,d){
var e=b.length-1,f=e*d,g=Math.floor(f),l=ig.Tween.Interpolation.Utils.Linear;
return 0>d?l(b[0],b[1],f):
1<d?l(b[e],b[e-1],e-f):l(b[g],b[g+1>e?e:g+1],f-g)
},Bezier:function(b,d){
for(var e=0,f=b.length-1,g=Math.pow,l=ig.Tween.Interpolation.Utils.Bernstein,p=0;
p<=f;
p++)e+=g(1-d,f-p)*g(d,p)*b[p]*l(f,p);
return e
},CatmullRom:function(b,d){
var e=b.length-1,f=e*d,g=Math.floor(f),l=ig.Tween.Interpolation.Utils.CatmullRom;
return b[0]===b[e]?(0>d&&(g=Math.floor(f=e*(1+d))),l(b[(g-1+e)%e],b[g],b[(g+1)%e],b[(g+2)%e],f-g)):0>d?b[0]-(l(b[0],b[0],b[1],b[1],-f)-b[0]):1<d?b[e]-(l(b[e],b[e],b[e-1],b[e-1],f-e)-b[e]):l(b[g?
g-1:0],b[g],b[e<g+1?e:g+1],b[e<g+2?e:g+2],f-g)
},Utils:{
Linear:function(b,d,e){
return(d-b)*e+b
},Bernstein:function(b,d){
var e=ig.Tween.Interpolation.Utils.Factorial;
return e(b)/e(d)/e(b-d)
},Factorial:function(c){
var d=1;
if(b[c])return b[c];
for(var e=c;
1<e;
e--)d*=e;
return b[c]=d
},CatmullRom:function(b,d,e,f,g){
b=0.5*(e-b);
f=0.5*(f-d);
var l=g*g;
return(2*d-2*e+b+f)*g*l+(-3*d+3*e-2*b-f)*l+b*g+d
}
}
}
});
ig.baked=!0;

ig.module("plugins.url-parameters").defines(function(){
ig.UrlParameters=ig.Class.extend({
init:function(){
switch(getQueryVariable("iphone")){
case "true":ig.ua.iPhone=!0,console.log("iPhone mode")
}var b=getQueryVariable("webview");
if(b)switch(b){
case "true":ig.ua.is_uiwebview=!0,console.log("webview mode")
}if(b=getQueryVariable("debug"))switch(b){
case "true":ig.game.showDebugMenu(),console.log("debug mode")
}switch(getQueryVariable("view")){
case "stats":ig.game.resetPlayerStats(),ig.game.endGame()
}getQueryVariable("ad")
}
})
});

ig.baked=!0;

ig.module("plugins.director").requires("impact.impact").defines(function(){
ig.Director=ig.Class.extend({
init:function(b,c){
this.game=b;
this.levels=[];
this.currentLevel=0;
this.append(c)
},loadLevel:function(b){
for(var c in ig.sizeHandler.dynamicClickableEntityDivs){
var d=ig.domHandler.getElementById("#"+c);
ig.domHandler.hide(d)
}this.currentLevel=b;
this.game.loadLevel(this.levels[b]);
return!0
},loadLevelWithoutEntities:function(b){
this.currentLevel=b;
this.game.loadLevelWithoutEntities(this.levels[b]);
return!0
},
append:function(b){
newLevels=[];
return"object"===typeof b?(b.constructor===[].constructor?newLevels=b:newLevels[0]=b,this.levels=this.levels.concat(newLevels),!0):!1
},nextLevel:function(){
return this.currentLevel+1<this.levels.length?this.loadLevel(this.currentLevel+1):!1
},previousLevel:function(){
return 0<=this.currentLevel-1?this.loadLevel(this.currentLevel-1):!1
},jumpTo:function(b){
var c=null;
for(i=0;
i<this.levels.length;
i++)this.levels[i]==b&&(c=i);
return 0<=c?this.loadLevel(c):!1
},firstLevel:function(){
return this.loadLevel(0)
},
lastLevel:function(){
return this.loadLevel(this.levels.length-1)
},reloadLevel:function(){
return this.loadLevel(this.currentLevel)
}
})
});
ig.baked=!0;

ig.module("plugins.impact-storage").requires("impact.game").defines(function(){
ig.Storage=ig.Class.extend({
staticInstantiate:function(){
return!ig.Storage.instance?null:ig.Storage.instance
},init:function(){
ig.Storage.instance=this
},isCapable:function(){
return"undefined"!==typeof window.localStorage
},isSet:function(b){
return null!==this.get(b)
},initUnset:function(b,c){
null===this.get(b)&&this.set(b,c)
},get:function(b){
if(!this.isCapable())return null;
try{
return JSON.parse(localStorage.getItem(b))
}catch(c){
return window.localStorage.getItem(b)
}
},
getInt:function(b){
return~~this.get(b)
},getFloat:function(b){
return parseFloat(this.get(b))
},getBool:function(b){
return!!this.get(b)
},key:function(b){
return this.isCapable()?window.localStorage.key(b):null
},set:function(b,c){
if(!this.isCapable())return null;
try{
window.localStorage.setItem(b,JSON.stringify(c))
}catch(d){
console.log(d)
}
},setHighest:function(b,c){
c>this.getFloat(b)&&this.set(b,c)
},remove:function(b){
if(!this.isCapable())return null;
window.localStorage.removeItem(b)
},clear:function(){
if(!this.isCapable())return null;

window.localStorage.clear()
}
})
});
ig.baked=!0;

ig.module("plugins.fullscreen").requires("impact.entity","plugins.handlers.size-handler","plugins.director").defines(function(){
ig.Fullscreen={
enableFullscreenButton:!0,_isEnabled:"notChecked",isEnabled:function(){
"notChecked"==this._isEnabled&&(this._isEnabled=document.fullscreenEnabled||document.mozFullScreenEnabled||document.webkitFullscreenEnabled||document.msFullscreenEnabled?!0:!1);
return this._isEnabled
},isFullscreen:function(){
return ig.Fullscreen.isEnabled()&&(document.fullscreenElement||
document.mozFullScreenElement||document.webkitFullscreenElement||document.msFullscreenElement)?!0:!1
},toggleFullscreen:function(){
ig.Fullscreen.isFullscreen()?ig.Fullscreen.exitFullscreen():ig.Fullscreen.requestFullscreen();
ig.sizeHandler.orientationDelayHandler();
if(ig&&ig.visibilityHandler)ig.visibilityHandler.onChange("focus");
try{
ig.soundHandler.unlockWebAudio()
}catch(b){

}
},requestFullscreen:function(){
var b=document.documentElement;
b.requestFullscreen?b.requestFullscreen():b.webkitRequestFullscreen?
b.webkitRequestFullscreen():b.mozRequestFullScreen?b.mozRequestFullScreen():b.msRequestFullscreen?b.msRequestFullscreen():console.log("no request fullscreen method available")
},exitFullscreen:function(){
document.exitFullscreen?document.exitFullscreen():document.webkitExitFullscreen?document.webkitExitFullscreen():document.mozCancelFullScreen?document.mozCancelFullScreen():document.msExitFullscreen?document.msExitFullscreen():console.log("no exit fullscreen method available")
},divs:{

}
};
ig.Director.inject({
loadLevel:function(b){
var c=
ig.Fullscreen.divs,d;
for(d in c)c=ig.domHandler.getElementById("#"+d),ig.domHandler.hide(c);
return this.parent(b)
}
});
ig.SizeHandler.inject({
resize:function(){
this.parent();
var b=ig.Fullscreen.divs,c;
for(c in b){
var d=Math.min(ig.sizeHandler.scaleRatioMultiplier.x,ig.sizeHandler.scaleRatioMultiplier.y),e=ig.domHandler.getElementById("#"+c),f=b[c].entity_pos_x,g=b[c].entity_pos_y,l=b[c].width,p=b[c].height,j=ig.domHandler.getElementById("#canvas"),j=ig.domHandler.getOffsets(j);
ig.domHandler.css(e,{
"float":"left",
position:"absolute",left:Math.floor(j.left+f*d)+"px",top:Math.floor(j.top+g*d)+"px",width:Math.floor(l*d)+"px",height:Math.floor(p*d)+"px","z-index":3
})
}
}
});
ig.FullscreenButton=ig.Entity.extend({
enterImage:null,exitImage:null,isReady:!1,zIndex:999999,identifier:null,prevPos:{
x:0,y:0
},invisImagePath:"media/graphics/misc/invisible.png",init:function(b,c,d){
this.parent(b,c,d);
ig.Fullscreen.isEnabled()&&ig.Fullscreen.enableFullscreenButton?this.enterImage.loaded?this.initSize():this.enterImage.loadCallback=
function(){
this.initSize()
}.bind(this):this.kill()
},kill:function(){
this.parent()
},destroy:function(){
this.parent();
console.log("destroy")
},initSize:function(){
this.size.x=this.enterImage.width;
this.size.y=this.enterImage.height;
this.createClickableLayer();
this.isReady=!0
},createClickableLayer:function(){
this.identifier="fullscreen-button-layer";
var b=ig.domHandler.getElementById("#"+this.identifier);
b?(ig.domHandler.show(b),ig.domHandler.attr(b,"onclick","ig.Fullscreen.toggleFullscreen()")):this.createClickableOutboundLayer()
},
update:function(b,c){
b=this.pos.x;
c=this.pos.y;
this.isReady&&!(this.prevPos.x===b&&this.prevPos.y===c)&&(ig.Fullscreen.divs[this.identifier]={

},ig.Fullscreen.divs[this.identifier].width=this.size.x,ig.Fullscreen.divs[this.identifier].height=this.size.y,ig.Fullscreen.divs[this.identifier].entity_pos_x=this.pos.x,ig.Fullscreen.divs[this.identifier].entity_pos_y=this.pos.y,this.prevPos.x=b,this.prevPos.y=c)
},draw:function(){
this.isReady&&(ig.Fullscreen.isFullscreen()?this.exitImage.draw(this.pos.x,this.pos.y):
this.enterImage.draw(this.pos.x,this.pos.y))
},createClickableOutboundLayer:function(){
var b=this.identifier,c=this.invisImagePath,d=ig.domHandler.create("div");
ig.domHandler.attr(d,"id",b);
ig.domHandler.attr(d,"onclick","ig.Fullscreen.toggleFullscreen()");
var e=ig.domHandler.create("a"),f=ig.domHandler.create("img");
ig.domHandler.css(f,{
width:"100%",height:"100%"
});
ig.domHandler.attr(f,"src",c);
c=Math.min(ig.sizeHandler.scaleRatioMultiplier.x,ig.sizeHandler.scaleRatioMultiplier.y);
if(ig.ua.mobile){
var g=
ig.domHandler.getElementById("#canvas"),l=ig.domHandler.getOffsets(g),g=l.left,l=l.top;
if(ig.sizeHandler.disableStretchToFitOnMobileFlag)var g=Math.floor(g+this.pos.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px",l=Math.floor(l+this.pos.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px",p=Math.floor(this.size.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px",c=Math.floor(this.size.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px";
else g=Math.floor(this.pos.x*ig.sizeHandler.sizeRatio.x)+"px",l=Math.floor(this.pos.y*
ig.sizeHandler.sizeRatio.y)+"px",p=Math.floor(this.size.x*ig.sizeHandler.sizeRatio.x)+"px",c=Math.floor(this.size.y*ig.sizeHandler.sizeRatio.y)+"px"
}else g=ig.domHandler.getElementById("#canvas"),l=ig.domHandler.getOffsets(g),g=l.left,l=l.top,ig.sizeHandler.enableStretchToFitOnDesktopFlag?(g=Math.floor(g+this.pos.x*ig.sizeHandler.sizeRatio.x)+"px",l=Math.floor(l+this.pos.y*ig.sizeHandler.sizeRatio.y)+"px",p=Math.floor(this.size.x*ig.sizeHandler.sizeRatio.x)+"px",c=Math.floor(this.size.y*ig.sizeHandler.sizeRatio.y)+
"px"):(g=Math.floor(g+this.pos.x*c)+"px",l=Math.floor(l+this.pos.y*c)+"px",p=Math.floor(this.size.x*c)+"px",c=Math.floor(this.size.y*c)+"px");
ig.domHandler.css(d,{
"float":"left",position:"absolute",left:g,top:l,width:p,height:c,"z-index":3
});
ig.domHandler.addEvent(d,"mousemove",ig.input.mousemove.bind(ig.input),!1);
ig.domHandler.appendChild(e,f);
ig.domHandler.appendChild(d,e);
ig.domHandler.appendToBody(d);
ig.Fullscreen.divs[b]={

};
ig.Fullscreen.divs[b].width=this.size.x;
ig.Fullscreen.divs[b].height=
this.size.y;
ig.Fullscreen.divs[b].entity_pos_x=this.pos.x;
ig.Fullscreen.divs[b].entity_pos_y=this.pos.y
}
})
});
ig.baked=!0;

ig.module("plugins.addon.custom-storage").requires("impact.game","plugins.io.storage-manager").defines(function(){
ig.Game.inject({
loadAll:function(){
var b=this.storage.get(this.storageName);
if(null===b||"undefined"===typeof b)b=this.initData();
else{
try{
var c=LZString.decompressFromUTF16(b),c=JSON.parse(atob(c))
}catch(d){
c=this.initData()
}b=c
}for(var e in b)this.sessionData[e]=b[e];
this.saveAll()
},saveAll:function(){
var b=btoa(JSON.stringify(this.sessionData)),b=LZString.compressToUTF16(b);
this.storage.set(this.storageName,
b)
},load:function(b){
var c=this.storage.get(this.storageName);
try{
var d=LZString.decompressFromUTF16(c),d=JSON.parse(atob(d))
}catch(e){
d=this.initData()
}this.sessionData[b]=d[b]
},save:function(b,c){
var d=this.storage.get(this.storageName);
try{
var e=LZString.decompressFromUTF16(d),e=JSON.parse(atob(e))
}catch(f){
e=this.initData()
}d=e;
d[b]=c;
d=btoa(JSON.stringify(d));
d=LZString.compressToUTF16(d);
this.storage.set(this.storageName,d)
}
})
});
ig.baked=!0;

ig.module("plugins.addon.random-generator").defines(function(){
ig.RandomGenerator=ig.Class.extend({
init:function(b){
"undefined"===typeof b&&(b=[]);
this.c=1;
this.s2=this.s1=this.s0=0;
this.sow(b)
},sow:function(b){
this.s0=this.hash(" ");
this.s1=this.hash(this.s0);
this.s2=this.hash(this.s1);
this.c=1;
if(b)for(var c=0;
c<b.length&&null!=b[c];
c++){
var d=b[c];
this.s0-=this.hash(d);
this.s0+=~~(0>this.s0);
this.s1-=this.hash(d);
this.s1+=~~(0>this.s1);
this.s2-=this.hash(d);
this.s2+=~~(0>this.s2)
}
},rnd:function(){
var b=
2091639*this.s0+2.3283064365386963E-10*this.c;
this.c=b|0;
this.s0=this.s1;
this.s1=this.s2;
return this.s2=b-this.c
},hash:function(b){
var c,d,e;
e=4022871197;
b=b.toString();
for(d=0;
d<b.length;
d++)e+=b.charCodeAt(d),c=0.02519603282416938*e,e=c>>>0,c-=e,c*=e,e=c>>>0,c-=e,e+=4294967296*c;
return 2.3283064365386963E-10*(e>>>0)
},frac:function(){
return this.rnd.apply(this)+1.1102230246251565E-16*(2097152*this.rnd.apply(this)|0)
},realInRange:function(b,c){
return this.frac()*(c-b)+b
},integerInRange:function(b,
c){
return Math.floor(this.realInRange(0,c-b+1)+b)
},pick:function(b){
var c=this.integerInRange(0,b.length-1);
return b[c]
}
})
});
ig.baked=!0;

ig.module("plugins.addon.math-collection").defines(function(){
ig.MathCollection=ig.Class.extend({
DEG_TO_RAD:Math.PI/180,RAD_TO_DEG:180/Math.PI,degToRad:function(b){
return b*this.DEG_TO_RAD
},radToDeg:function(b){
return b*this.RAD_TO_DEG
},angleBetween:function(b,c,d,e){
return Math.atan2(e-c,d-b)
},angleBetweenPoints:function(b,c){
return this.angleBetween(b.x,b.y,c.x,c.y)
},distance:function(b,c,d,e){
b-=d;
c-=e;
return Math.sqrt(b*b+c*c)
},rectContains:function(b,c,d){
return 0>=b.width||0>=b.height?!1:c>=
b.x&&c<b.right&&d>=b.y&&d<b.bottom
},rectIntersects:function(b,c){
return 0>=b.width||0>=b.height||0>=c.width||0>=c.height?!1:!(b.right<c.x||b.bottom<c.y||b.x>c.right||b.y>c.bottom)
},polygonContains:function(b,c,d){
for(var e=!1,f=-1,g=b.points.length-1;
++f<b.points.length;
g=f){
var l=b.points[f].x,p=b.points[f].y,j=b.points[g].x,g=b.points[g].y;
if((p<=d&&d<g||g<=d&&d<p)&&c<(j-l)*(d-p)/(g-p)+l)e=!e
}return e
},circleContains:function(b,c,d){
return 0<b.radius&&c>=b.left&&c<=b.right&&d>=b.top&&d<=b.bottom?
(b.x-c)*(b.x-c)+(b.y-d)*(b.y-d)<=b.radius*b.radius:!1
},catmullRom:function(b,c,d,e,f){
b=0.5*(d-b);
e=0.5*(e-c);
var g=f*f;
return(2*c-2*d+b+e)*f*g+(-3*c+3*d-2*b-e)*g+b*f+c
},catmullRomInterpolation:function(b,c){
var d=b.length-1,e=d*c,f=Math.floor(e);
return b[0]===b[d]?(0>c&&(f=Math.floor(e=d*(1+c))),this.catmullRom(b[(f-1+d)%d],b[f],b[(f+1)%d],b[(f+2)%d],e-f)):0>c?b[0]-(this.catmullRom(b[0],b[0],b[1],b[1],-e)-b[0]):1<c?b[d]-(this.catmullRom(b[d],b[d],b[d-1],b[d-1],e-d)-b[d]):this.catmullRom(b[f?f-1:
0],b[f],b[d<f+1?d:f+1],b[d<f+2?d:f+2],e-f)
},factorial:function(b){
if(0===b)return 1;
for(var c=b;
--b;
)c*=b;
return c
},bernstein:function(b,c){
return this.factorial(b)/this.factorial(c)/this.factorial(b-c)
},bezierInterpolation:function(b,c){
for(var d=0,e=b.length-1,f=0;
f<=e;
f++)d+=Math.pow(1-c,e-f)*Math.pow(c,f)*b[f]*this.bernstein(e,f);
return d
},linear:function(b,c,d){
return(c-b)*d+b
},linearInterpolation:function(b,c){
var d=b.length-1,e=d*c,f=Math.floor(e);
return 0>c?this.linear(b[0],b[1],e):1<c?this.linear(b[d],
b[d-1],d-e):this.linear(b[f],b[f+1>d?d:f+1],e-f)
}
})
});
ig.baked=!0;

ig.module("plugins.addon.custom-debug").defines(function(){
ig.CustomDebug=ig.Class.extend({
init:function(){

},rect:function(b,c,d,e){
var f=ig.system.context;
f.save();
f.globalAlpha=d;
e&&(f.strokeStyle=e.fill,f.lineWidth=e.lineWidth,f.strokeRect(b.x,b.y,b.width,b.height));
f.fillStyle=c;
f.fillRect(b.x,b.y,b.width,b.height);
f.restore()
},circle:function(b,c,d,e){
var f=ig.system.context;
f.save();
f.globalAlpha=d;
f.beginPath();
f.arc(b.x,b.y,b.radius,0,2*Math.PI,!1);
e&&(f.strokeStyle=e.fill,f.lineWidth=e.lineWidth,
f.stroke());
f.fillStyle=c;
f.fill();
f.restore()
},polygon:function(b,c,d,e){
if(b.points&&0!=b.points.length){
var f=ig.system.context;
f.save();
f.globalAlpha=d;
f.beginPath();
d=b.points[0];
f.moveTo(d.x,d.y);
b=b.points;
for(var g=1;
g<b.length;
g++)d=b[g],f.lineTo(d.x,d.y);
f.closePath();
e&&(f.strokeStyle=e.fill,f.lineWidth=e.lineWidth,f.stroke());
f.fillStyle=c;
f.fill();
f.restore()
}
},satPolygon:function(b,c,d,e){
var f=ig.system.context;
f.save();
f.globalAlpha=d;
f.beginPath();
d=b.pointList[0];
f.moveTo(d.x,d.y);

b=b.pointList;
for(var g=1;
g<b.length;
g++)d=b[g],f.lineTo(d.x,d.y);
f.closePath();
e&&(f.strokeStyle=e.fill,f.lineWidth=e.lineWidth,f.stroke());
f.fillStyle=c;
f.fill();
f.restore()
},satCircle:function(b,c,d,e){
var f=ig.system.context;
f.save();
f.globalAlpha=d;
f.beginPath();
f.arc(b.center.x,b.center.y,b.radius,0,2*Math.PI,!1);
e&&(ctx.strokeStyle=e.fill,ctx.lineWidth=e.lineWidth,ctx.stroke());
f.fillStyle=c;
f.fill();
f.restore()
},roundRect:function(b,c,d,e){
var f=ig.system.context;
f.save();
f.beginPath();
f.moveTo(b.x+
b.radius,b.y);
f.lineTo(b.x+b.width-b.radius,b.y);
f.quadraticCurveTo(b.x+b.width,b.y,b.x+b.width,b.y+b.radius);
f.lineTo(b.x+b.width,b.y+b.height-b.radius);
f.quadraticCurveTo(b.x+b.width,b.y+b.height,b.x+b.width-b.radius,b.y+b.height);
f.lineTo(b.x+b.radius,b.y+b.height);
f.quadraticCurveTo(b.x,b.y+b.height,b.x,b.y+b.height-b.radius);
f.lineTo(b.x,b.y+b.radius);
f.quadraticCurveTo(b.x,b.y,b.x+b.radius,b.y);
f.closePath();
f.globalAlpha=d;
e&&(f.strokeStyle=e.fill,f.lineWidth=e.lineWidth,f.stroke());
f.fillStyle=
c;
f.fill();
f.restore()
},halfCircleRect:function(b,c,d,e){
var f=ig.system.context;
f.save();
f.beginPath();
var g=b.x+b.radius+b.tipRad,l=b.width-2*b.radius-2*b.tipRad;
f.moveTo(g,b.y);
f.lineTo(g+l,b.y);
var p=b.x+b.width,j=b.y+b.height/2,n=g+l+b.tipRad,q=b.y,r=ig.game.math.angleBetween(n,q,p,j),s=n+Math.cos(r)*b.tipRad,r=q+Math.sin(r)*b.tipRad;
f.quadraticCurveTo(n,q,s,r);
q=b.y+b.height;
r=ig.game.math.angleBetween(n,q,p,j);
s=n+Math.cos(r)*b.tipRad;
r=q+Math.sin(r)*b.tipRad;
f.quadraticCurveTo(p,j,s,r);
f.quadraticCurveTo(n,
q,g+l,b.y+b.height);
p=b.y+b.height;
f.lineTo(g,p);
l=g-b.tipRad;
q=ig.game.math.angleBetween(l,p,b.x,j);
n=l+Math.cos(q)*b.tipRad;
q=p+Math.sin(q)*b.tipRad;
f.quadraticCurveTo(l,p,n,q);
p=b.y;
q=ig.game.math.angleBetween(l,p,b.x,j);
n=l+Math.cos(q)*b.tipRad;
q=p+Math.sin(q)*b.tipRad;
f.quadraticCurveTo(b.x,j,n,q);
f.quadraticCurveTo(l,p,g,b.y);
f.globalAlpha=d;
e&&(f.strokeStyle=e.fill,f.lineWidth=e.lineWidth,f.stroke());
f.fillStyle=c;
f.fill();
f.restore()
}
})
});
ig.baked=!0;

ig.module("plugins.addon.add-signal").defines(function(){
ig.AddSignal=ig.Class.extend({
init:function(b){
this.events=[];
this.bindObject=b
},add:function(b,c){
if("function"!==typeof b)throw"Argument not a function";
this.events.push(b.bind(c))
},dispatch:function(){
for(var b=0;
b<this.events.length;
b++)(0,this.events[b])(this.bindObject)
}
})
});
ig.baked=!0;

ig.module("plugins.addon.time-event").requires("plugins.addon.add-signal").defines(function(){
ig.CustomTime=ig.Class.extend({
init:function(){
this._desiredFps=60;
this.physicsElapsed=1/60;
this.physicsElapsedMS=1E3*this.physicsElapsed
},setTime:function(b){
this._desiredFps=b;
this.physicsElapsed=1/b;
this.physicsElapsedMS=1E3*this.physicsElapsed
},update:function(){
var b=1/ig.system.tick;
b!=this._desiredFps&&this.setTime(b)
}
});
ig.TimeEvent=ig.Class.extend({
events:[],add:function(b,c,d,e){
b={
curTime:0,duration:b,
callFunction:c,bindObject:null,isLooping:e?e:!1,timer:new ig.Timer,loopCount:0,isPaused:!1
};
b.callFunction=new ig.AddSignal(b);
b.callFunction.add(c,d);
b.bindObject=d;
this.events.push(b);
return b
},pauseAll:function(){
for(var b=0;
b<this.events.length;
b++)this.events[b].isPaused=!0
},resumeAll:function(){
for(var b=0;
b<this.events.length;
b++){
var c=this.events[b];
c.timer=new ig.Timer;
c.isPaused=!1
}
},pause:function(b){
b.isPaused=!0
},resume:function(b){
b.timer=new ig.Timer;
b.isPaused=!1
},remove:function(b){
b=
this.events.indexOf(b);
0>b||this.events.splice(b,1)
},removeAll:function(){
this.events=[]
},updateEvent:function(b){
!b.isPaused&&b.curTime<b.duration&&(b.curTime+=0.001*ig.game.customTime.physicsElapsedMS,b.curTime>=b.duration&&(b.callFunction.dispatch(),b.isLooping?(b.curTime=0,b.loopCount++):this.remove(b)))
},update:function(){
for(var b=0;
b<this.events.length;
b++)this.updateEvent(this.events[b])
}
})
});
ig.baked=!0;

ig.module("plugins.addon.geometry").defines(function(){
ig.Geometry=ig.Class.extend({
rectangle:function(b,c,d,e){
var f={
x:0,y:0,width:0,height:0,right:0,bottom:0,halfWidth:0,halfHeight:0
};
f.x=b;
f.y=c;
f.width=d;
f.height=e;
f.right=b+d;
f.bottom=c+e;
f.halfWidth=0.5*d;
f.halfHeight=0.5*e;
f.centerX=f.x+f.halfWidth;
f.centerY=f.y+f.halfHeight;
return f
},roundRect:function(b,c,d,e,f){
b=this.rectangle(b,c,d,e);
b.radius=f;
return b
},halfCircleRect:function(b,c,d,e,f,g){
b=this.rectangle(b,c,d,e);
b.radius=f;
b.tipRad=
g;
return b
},circle:function(b,c,d){
var e={
x:0,y:0,diameter:0,radius:0,right:0,left:0,top:0,bottom:0
};
e.x=b;
e.y=c;
e.diameter=d;
e.radius=0.5*d;
e.left=b-e.radius;
e.right=b+e.radius;
e.top=c-e.radius;
e.bottom=c+e.radius;
return e
},polygon:function(b){
var c={
points:[],closed:!0
};
c.points=b;
return c
}
});
ig.Polygon=ig.Class.extend({
points:[],closed:!0,init:function(b){
this.points=b
}
})
});
ig.baked=!0;

ig.module("plugins.addon.world").defines(function(){
ig.World={

};
ig.World.globalPos=function(b){
var c=b.x,d=b.y;
return b.groupParent?ig.World.parentPos(b.groupParent,c,d):{
x:c,y:d
}
};
ig.World.parentPos=function(b,c,d){
c={
x:c?c:0,y:d?d:0
};
for(d=!1;
!d;
)c=ig.World.countPos(b,c),b.groupParent?b=b.groupParent:d=!0;
return c
};
ig.World.countPos=function(b,c){
c.x=c.x*b.scale.x+b.x;
c.y=c.y*b.scale.y+b.y;
return ig.World.checkPointRotate(b,b._rotation,c)
};
ig.World.checkPointRotate=function(b,c,d){
var e=b.x;
b=b.y;

var f=d.x,g=d.y;
d=ig.game.math.distance(e,b,f,g);
f=ig.game.math.angleBetween(e,b,f,g);
g={
x:0,y:0
};
g.x=e+d*Math.cos(c+f);
g.y=b+d*Math.sin(c+f);
return g
};
ig.World.getBounds=function(b){
for(var c=b[0],d=c.x,e=c.x,f=c.y,c=c.y,g=0;
g<b.length;
g++){
var l=b[g];
l.x<d&&(d=l.x);
l.x>e&&(e=l.x);
l.y<f&&(f=l.y);
l.y>c&&(c=l.y)
}return ig.game.geom.rectangle(d,f,e-d,c-f)
}
});
ig.baked=!0;

ig.module("plugins.addon.asset-reader").requires("impact.image").defines(function(){
ig.Asset={

};
ig.Asset.image=function(b,c,d){
imgCache[b]?imgCache[b].path.img=c:imgCache[b]={
path:{
img:c,json:""
}
};
(new ig.Image(c)).load(d)
};
ig.Asset.json=function(b,c,d){
c=_SPRITESHEET[b];
imgCache[b]||(imgCache[b]={
path:{
img:"",json:""
}
});
ig.Asset.getJsonDataByKey(b)?console.log("json data exists"):jsonCache[b]=c;
d&&d(c,b)
};
ig.Asset.getJsonDataByKey=function(b){
var c=null;
(b=jsonCache[b])&&(c=b);
return c
};
ig.Asset.getJsonDataByImageName=
function(b){
var c=null,d;
for(d in jsonCache){
var e=jsonCache[d];
e.meta.image==b&&(c=e)
}return c
}
});
ig.baked=!0;

ig.module("plugins.addon.call-asset").defines(function(){
ig.CallAsset={

};
ig.CallAsset.checkJson=function(b){
var c=[],d;
for(d in jsonCache)for(var e=jsonCache[d],f=0;
f<e.frames.length;
f++)if(e.frames[f].filename==b){
c.push(d);
c.push(b);
break
}return c
};
ig.CallAsset.addImage=function(b,c,d,e,f){
var g="";
if(1<d.split(".").length)g=d;
else if(g=imgCache[d])g=g.path.img;
else throw"Image is not found "+d;
e=e?e:{

};
f=f?f:"ig.AddImage";
"string"==typeof f&&(f=stringToFunction(f));
return new f(b,c,g,e)
};
ig.CallAsset.addFrameImage=
function(b,c,d,e,f){
var g=ig.CallAsset.checkJson(d);
if(2>g.length)throw"not a frame in image",d;
if(b=ig.CallAsset.addImage(b,c,g[0],e,f))b.frameName=d,b.setFrame(),b.setProperty();
return b
};
ig.CallAsset.addSprite=function(b,c,d,e,f){
var g="";
if(1<d.split(".").length)g=d;
else if(g=imgCache[d])g=g.path.img;
else throw"Image is not found",d;
e=e?e:{

};
f=f?f:EntitySprite;
b=ig.game.spawnEntity(f,b,c,e);
b.setProperties(g);
return b
};
ig.CallAsset.addFrame=function(b,c,d,e,f){
var g=ig.CallAsset.checkJson(d);

if(2>g.length)throw"not a frame in image",d;
if(b=ig.CallAsset.addSprite(b,c,g[0],e,f))b.frameName=d,b.setFrame(),b.setProperty();
return b
};
ig.CallAsset.addSpriter=function(b,c,d,e,f){
if(d=SpriterScml.cache[imgCache[d].path.scml])return e=e?e:{

},f=f?f:EntitySpriterGroup,e.scml=d,ig.game.addGroup(b,c,e,f)
};
ig.CallAsset.searchSpriteData=function(b,c){
for(var d=null,e=jsonCache[b].frames,f=0;
f<e.length;
f++){
var g=e[f];
if(g.filename==c){
d=g;
break
}
}return d
}
});
ig.baked=!0;

ig.module("plugins.addon.custom-image").defines(function(){
ig.CustomImage=ig.Class.extend({
x:0,y:0,children:[],groupParent:null,visible:!0,canvasPos:{
x:0,y:0
},setPosition:function(b,c){
this.x=b;
this.y=c
},pos:{
x:0,y:0,setTo:function(b,c){
this.x=b;
this.y=c
}
},size:{
x:0,y:0
},anchor:{
x:0,y:0,setTo:function(b,c){
this.x=b;
this.y=0==c?c:c?c:this.x
}
},scale:{
x:1,y:1,setTo:function(b,c){
this.x=b;
this.y=0==c?c:c?c:this.x
}
},_scale:{
x:1,y:1,setTo:function(b,c){
this.x=b*ig.system.scale;
this.y=0==c?c:c?c*ig.system.scale:
this.x
}
},lastScale:{
x:0,y:0,setTo:function(b,c){
this.x=b;
this.y=0==c?0:c?c:this.x
}
},inputEnabled:!1,frameName:"",alpha:1,currentPlay:"idle",angle:0,_angle:0,rotation:0,_rotation:0,exists:!0,alive:!0,_alive:!0,data:null,image:null,loaded:!1,width:0,height:0,sourceW:0,sourceH:0,init:function(b){
this.path=b;
if(b=ig.Image.cache[b])this.image=b,this.data=this.image.data,this.loaded=!0
},ghostMode:function(){
this._alive=!1;
this.ghosting()
},ghosting:function(){
this.alive=!1;
for(var b=0;
b<this.children.length;
b++)this.children[b].ghosting()
},
revive:function(){
this._alive=this.alive=!0;
for(var b=0;
b<this.children.length;
b++){
var c=this.children[b];
c._alive&&c.revive()
}
},sorting:function(){
for(var b=[],c=0;
c<this.children.length;
c++){
var d=this.children[c];
d&&d.exists&&b.push(d)
}this.children=[];
for(c=0;
c<b.length;
c++)this.children.push(b[c])
},update:function(){
this.sorting()
},draw:function(b,c,d,e,f,g){
if(this.loaded&&this.visible){
d=d?d:0;
e=e?e:0;
f=f?f:this.width;
g=g?g:this.height;
var l=0,p=0,j=f,n=g,q=f,r=g;
if(this.curFrameData){
this.curFrameData.trimmed&&
(l=this.curFrameData.spriteSourceSize.x,p=this.curFrameData.spriteSourceSize.y);
var q=this.curFrameData.frame.w,r=this.curFrameData.frame.h,j=l+q,s=p+r,u=0,n=0;
f<j&&(u=j-f);
g<s&&(n=s-g);
j=q-u;
n=r-n;
if(0>=j||0>=n)return
}b+=l;
c+=p;
ig.system.context.save();
ig.system.context.drawImage(this.data,d,e,j,n,ig.system.getDrawPos(b),ig.system.getDrawPos(c),j,n);
this.sourceH=n;
this.sourceW=j;
ig.system.context.restore();
ig.Image.drawCount++
}
}
})
});
ig.baked=!0;

ig.module("plugins.addon.raw-image").requires("plugins.addon.custom-image").defines(function(){
ig.RawImage=ig.CustomImage.extend({
name:"Raw Image",sourceX:0,sourceY:0,spriteData:null,isReady:!1,frameName:"",_frameName:"",imgWidth:0,imgHeight:0,curFrameData:null,drawSize:{
x:0,y:0
},fullSize:{
x:0,y:0
},init:function(b,c){
ig.merge(this,c);
this.imgName="";
for(var d in imgCache)imgCache[d].path.img==b&&(this.imgName=d);
this.parent(b);
this.checkProperties()
},checkProperties:function(){
var b=ig.Image.cache[this.path],
c=this.imgName.split("."),c=jsonCache[c[0]];
if(b)this.width=b.width,this.height=b.height;
else throw"image hasn't been loaded",this.imgName;
c&&(this.spriteData=c);
this.size.x=this.width;
this.size.y=this.height;
this.fullSize.x=this.size.x;
this.fullSize.y=this.size.y;
this.drawSize.x=this.width;
this.drawSize.y=this.height
},setFrame:function(){
if(this.spriteData){
if(0==this.frameName.length)this.curFrameData=null,this.sourceY=this.sourceX=0,this.width=this.data.width,this.height=this.data.height,this.size.x=
this.width,this.size.y=this.height,this.fullSize.x=this.size.x,this.fullSize.y=this.size.y,this.drawSize.x=this.size.x,this.drawSize.y=this.size.y;
else{
for(var b=null,c=0;
c<this.spriteData.frames.length;
c++){
var d=this.spriteData.frames[c];
if(d.filename==this.frameName){
b=d;
break
}
}if(b)this.sourceX=b.frame.x,this.sourceY=b.frame.y,this.width=b.sourceSize.w,this.height=b.sourceSize.h,this.size.x=b.sourceSize.w,this.size.y=b.sourceSize.h,this.fullSize.x=this.size.x,this.fullSize.y=this.size.y,this.drawSize.x=
this.size.x,this.drawSize.y=this.size.y,this.curFrameData=b;
else throw"wrong frame name",this.frameName;

}this._frameName=this.frameName
}else this.frameName=this._frameName
},update:function(){
this.parent();
this._frameName!=this.frameName&&this.setFrame()
}
})
});
ig.baked=!0;

ig.module("plugins.addon.sprite-animation").requires("plugins.addon.raw-image").defines(function(){
ig.SpriteAnimationSheet=ig.RawImage.extend({
init:function(b,c,d,e){
this.parent(d,e);
this.x=b;
this.y=c
},draw:function(){
1>this.size.x||1>this.size.y?(this.checkProperties(),this.setFrame(),this.spriteParent.width=this.width,this.spriteParent.height=this.height,this.spriteParent.size.x=this.width,this.spriteParent.size.y=this.height):1>this.drawSize.x||1>this.drawSize.y||this.parent(this.x,this.y,this.sourceX,
this.sourceY,this.drawSize.x,this.drawSize.y)
}
});
ig.SpriteAnimation=ig.Class.extend({
timer:null,sequence:[],frame:0,tile:0,loopCount:0,isPlaying:!1,init:function(b,c,d,e,f){
this.spriteParent=f;
this.sheet=b;
this.pivot={
x:b.width/2,y:b.height/2
};
this.timer=new ig.Timer;
this.frameTime=c;
this.sequence=d;
this.stop=!!e;
this.tile=this.sequence[0];
this.setFrame();
this.onComplete=new ig.AddSignal(f);
this.onLoop=new ig.AddSignal(f);
this.onEnterFrame=new ig.AddSignal(f);
this.onStart=new ig.AddSignal(f);
this.isStarting=
this.isLooping=this.isComplete=!1;
this.prevFrame=this.frame;
this.isPaused=!1
},setFrame:function(){
this.sheet.frameName=this.tile;
this.sheet.setFrame();
this.sheet.frameName==this.tile&&(this.spriteParent.frameName=this.tile,this.spriteParent._frameName=this.spriteParent.frameName,this.spriteParent.width=this.sheet.width,this.spriteParent.height=this.sheet.height,this.spriteParent.setScale(this.spriteParent.scale.x,this.spriteParent.scale.y))
},rewind:function(){
this.timer.set();
this.frame=this.loopCount=
0;
this.tile=this.sequence[0];
this.setFrame();
return this
},gotoFrame:function(b){
this.timer.set(this.frameTime*-b-1E-4);
this.update()
},gotoRandomFrame:function(){
this.gotoFrame(Math.floor(Math.random()*this.sequence.length))
},pause:function(){
this.isPaused=!0
},resume:function(){
this.timer=new ig.Timer;
this.isPaused=!1
},update:function(){
if(!this.isPaused){
var b=Math.floor(this.timer.delta()/this.frameTime);
this.loopCount=Math.floor(b/this.sequence.length);
this.frame=this.stop&&0<this.loopCount?this.sequence.length-
1:b%this.sequence.length;
this.tile=this.sequence[this.frame];
0==this.frame&&0==this.loopCount?this.isStarting||(this.isStarting=!0,this.onStart.dispatch()):this.isStarting=!1;
0==this.frame&&0<this.loopCount?this.isLooping||(this.isLooping=!0,this.onLoop.dispatch()):this.isLooping&&(this.isLooping=!1);
this.prevFrame!=this.frame&&(this.prevFrame=this.frame,this.setFrame(),this.onEnterFrame.dispatch());
this.stop&&0<this.loopCount?this.isComplete||(this.isComplete=!0,this.onComplete.dispatch()):this.isComplete=
!1
}
}
});
ig.GenerateFrameNames=function(b,c,d,e,f){
void 0===e&&(e="");
var g=[],l="";
if(c<d)for(;
c<=d;
c++){
l="";
if("number"===typeof f){
var p=c.toString();
if(p.length<f)for(var j=f-p.length,n=0;
n<j;
n++)l+="0";
l+=p
}else l=c.toString();
l=b+l+e;
g.push(l)
}else for(;
c>=d;
c--){
if("number"===typeof f){
p=c.toString();
if(p.length<f){
j=f-p.length;
for(n=0;
n<j;
n++)l+="0"
}l+=p
}else l=c.toString();
l=b+l+e;
g.push(l)
}return g
}
});
ig.baked=!0;

ig.module("game.entities.addon.custom-entity").requires("impact.entity").defines(function(){
EntityPos=ig.Class.extend({
x:0,y:0,init:function(b){
this.parentObj=b;
this.x=b.x;
this.y=b.y
},setTo:function(b,c){
this.x=b?b:this.x;
this.y=c?c:this.y;
this.parentObj.x=this.x;
this.parentObj.y=this.y
}
});
EntityCustomEntity=ig.Entity.extend({
name:"Entity",exists:!0,alive:!0,_alive:!0,visible:!0,_visible:!0,zIndex:-1,isResponsive:!0,x:0,y:0,canvasPos:{
x:0,y:0
},setPosition:function(b,c){
this.x=b?b:this.x;
this.y=c?
c:this.x
},children:[],groupParent:null,anchor:{
x:0,y:0,setTo:function(b,c){
this.x=b;
this.y=0==c?0:c?c:this.x
}
},scale:{
x:1,y:1,setTo:function(b,c){
this.x=b;
this.y=0==c?0:c?c:this.x
}
},_scale:{
x:1,y:1,setTo:function(b,c){
this.x=Math.abs(b)*ig.system.scale;
this.y=0==c?0:c?Math.abs(c)*ig.system.scale:this.x
}
},inputEnabled:!1,frameName:"",alpha:1,currentPlay:"idle",width:0,height:0,angle:0,_angle:0,rotation:0,_rotation:0,isClicked:!1,lastScale:{
x:0,y:0,setTo:function(b,c){
this.x=b;
this.y=0==c?0:c?c:this.x
}
},
gravityFactor:0,forseenVisible:!1,init:function(b,c,d){
this.parent(b,c,d);
this.position=new EntityPos(this)
},setProperty:function(){

},setRotation:function(b){
this._rotation=b;
this.angle=this.rotation.toDeg()
},setAngle:function(b){
this._angle=b;
this.rotation=this.angle.toRad()
},getBounds:function(b,c,d,e){
for(var f=0;
f<this.children.length;
f++){
var g=this.children[f];
g&&g.exists&&g.getBounds&&(g=g.getBounds(),null==b?b=g.x:g.x<b&&(b=g.x),null==c?c=g.right:g.right>c&&(c=g.right),null==d?d=g.y:g.y<d&&
(d=g.y),null==e?e=g.bottom:g.bottom>e&&(e=g.bottom))
}return ig.game.geom.rectangle(b,d,c-b,e-d)
},toLocal:function(b,c){
return new Vector2(b-this.pos.x,c-this.pos.y)
},toGlobal:function(b,c){
return ig.World.parentPos(this,b,c)
},updateChildren:function(){
for(var b=0;
b<this.children.length;
b++){
var c=this.children[b];
c&&c.exists&&c.alive&&c.update&&c.update()
}this.visible!=this._visible&&(this._visible=this.visible)
},drawChildren:function(){
for(var b=0;
b<this.children.length;
b++){
var c=this.children[b];

c&&c.exists&&c.alive&&c.draw&&c.draw()
}
},ghostMode:function(){
this._alive=!1;
this.ghosting()
},ghosting:function(){
this.alive=!1;
for(var b=0;
b<this.children.length;
b++)this.children[b].ghosting()
},revive:function(){
this._alive=this.alive=!0;
for(var b=0;
b<this.children.length;
b++){
var c=this.children[b];
c._alive&&c.revive()
}
},sorting:function(){
for(var b=[],c=0;
c<this.children.length;
c++){
var d=this.children[c];
d&&d.exists&&b.push(d)
}this.children=[];
for(c=0;
c<b.length;
c++)this.children.push(b[c])
},
kill:function(){
this.exists=!1;
for(var b=0;
b<this.children.length;
b++)this.children[b].kill();
ig.game.checkZIndexGroups();
this.clearContext();
this.parent()
},clearContext:function(){
var b=ig.system.context;
b.save();
b.clearRect(this.pos.x,this.pos.y,this.width,this.height);
b.restore()
},update:function(){
0>this.zIndex||(this.sorting(),this.parent())
},drawBounds:function(b){
function c(b,c){
f.beginPath();
f.arc(b,c,e,0,2*Math.PI);
f.stroke()
}function d(b,c,d,e){
f.moveTo(b,c);
f.lineTo(b+d,c+e);
f.stroke()
}
var e=4,f=ig.system.context;
f.save();
f.strokeStyle=b?b:"#03fc17";
b=this.getBounds();
c(b.x,b.y);
c(b.x,b.y+b.bottom);
c(b.right,b.y);
c(b.right,b.y+b.bottom);
var g=b.right-b.x;
d(b.x,b.y,g,0);
d(b.x,b.y+b.bottom,g,0);
d(b.x,b.y,0,b.bottom);
d(b.right,b.y,0,b.bottom);
f.restore()
}
})
});
ig.baked=!0;

ig.module("plugins.addon.custom-animation").requires("impact.animation","plugins.addon.raw-image","plugins.addon.add-signal").defines(function(){
ig.CustomAnimSheet=ig.AnimationSheet.extend({
init:function(b,c,d){
this.image=new ig.RawImage(b);
this.width=c?c:this.image.size.x;
this.height=d?d:this.image.size.y
}
});
ig.CustomAnimation=ig.Animation.extend({
init:function(b,c,d,e,f){
this.parent(b,c,d,e);
this.onComplete=new ig.AddSignal(f);
this.onLoop=new ig.AddSignal(f);
this.onEnterFrame=new ig.AddSignal(f);

this.onStart=new ig.AddSignal(f);
this.isStarting=this.isLooping=this.isComplete=!1;
this.prevFrame=this.frame;
this.isPaused=!1
},update:function(){
this.isPaused||(this.parent(),this.sheet.image.update(),0==this.frame&&0==this.loopCount?this.isStarting||(this.isStarting=!0,this.onStart.dispatch()):this.isStarting=!1,0==this.frame&&0<this.loopCount?this.isLooping||(this.isLooping=!0,this.onLoop.dispatch()):this.isLooping&&(this.isLooping=!1),this.prevFrame!=this.frame&&(this.prevFrame=this.frame,this.onEnterFrame.dispatch()),
this.stop&&0<this.loopCount?this.isComplete||(this.isComplete=!0,this.onComplete.dispatch()):this.isComplete=!1)
},draw:function(b,c){
var d=Math.max(this.sheet.width,this.sheet.height);
b>ig.system.width||c>ig.system.height||0>b+d||0>c+d||1>this.sheet.width||1>this.sheet.height||this.sheet.image.drawTile(b,c,this.tile,this.sheet.width,this.sheet.height,this.flip.x,this.flip.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.addon.sprite").requires("game.entities.addon.custom-entity","plugins.addon.raw-image","plugins.addon.custom-animation","plugins.addon.sprite-animation","plugins.addon.add-signal").defines(function(){
EntitySprite=EntityCustomEntity.extend({
name:"Sprite",type:ig.Entity.TYPE.A,setAnimSheet:{

},setAnims:{

},typeSprite:0,init:function(b,c,d){
this.x=b;
this.y=c;
this.onClick=new ig.AddSignal(this);
this.onRelease=new ig.AddSignal(this);
this.parent(b,c,d)
},setProperties:function(b){
this._frameName=
this.frameName="";
this.anims={

};
this.currentAnim=null;
this.imgName="";
for(var c in imgCache)imgCache[c].path.img==b&&(this.imgName=c);
this.path=b;
this.animSheet=ig.CallAsset.addImage(0,0,this.imgName,{
spriteParent:this
},"ig.SpriteAnimationSheet");
this.width=this.animSheet.width;
this.height=this.animSheet.height;
this.size.x=this.width;
this.size.y=this.height
},addAnim:function(b,c,d,e){
if(!this.animSheet)throw"No animSheet to add the animation "+b+" to.";
c=new ig.SpriteAnimation(this.animSheet,c,d,
e,this);
return this.anims[b]=c
},playAnim:function(b){
var c=this.anims[b];
c&&!c.isPlaying&&(this.currentPlay=b,this.currentAnim=c,this.currentAnim.isPlaying=!0,this.currentAnim.rewind())
},stopAnim:function(b){
if((b=this.anims[b])&&b.isPlaying)this.currentAnim.isPlaying=!1,this.currentPlay="",this.currentAnim=null,b.rewind()
},addChild:function(b){
b.groupParent=this;
this.children.push(b);
ig.game.checkZIndexGroups();
try{
b.setProperty()
}catch(c){

}
},removeChild:function(b){
var c=this.children.indexOf(b);

this.children.splice(c,1);
b.zIndex=-1;
b.groupParent=null;
ig.game.checkZIndexGroups()
},setScale:function(b,c){
this.scale.setTo(b,c);
this.lastScale.setTo(b,c);
this._scale.setTo(Math.abs(b),Math.abs(c))
},getBounds:function(){
var b=ig.game.geom.rectangle(this.pos.x,this.pos.y,this.size.x,this.size.y);
return this.parent(b.x,b.right,b.y,b.bottom)
},setProperty:function(){
var b=this.width,c=this.height,c=ig.game.geom.rectangle(-(b*this.anchor.x),-(c*this.anchor.y),b,c),b=[];
b[0]={
x:c.x,y:c.y
};
b[1]={
x:c.right,
y:c.y
};
b[2]={
x:c.right,y:c.bottom
};
b[3]={
x:c.x,y:c.bottom
};
for(c=0;
c<b.length;
c++){
var d=ig.World.parentPos(this,b[c].x,b[c].y);
b[c]={
x:d.x,y:d.y
}
}b=ig.World.getBounds(b);
this.pos.x=b.x-ig.game.screen.x;
this.pos.y=b.y-ig.game.screen.y;
ig.game.useResponsive&&this.isResponsive&&(c=ig.responsive.toAnchor(this.pos.x,this.pos.y,ig.game.anchorType),this.pos.x=c.x,this.pos.y=c.y);
this.size.x=b.width;
this.size.y=b.height;
b=this.lastScale.y;
c=this.scale.y;
if(this.scale.x!=this.lastScale.x||c!=b)this.scale.x=
parseFloat(this.scale.x.toFixed(3)),this.scale.y=parseFloat(this.scale.y.toFixed(3)),this.setScale(this.scale.x,this.scale.y);
(this.position.x!=this.x||this.position.y!=this.y)&&this.position.setTo(this.x,this.y);
this.angle!=this._angle&&this.setAngle(this.angle);
this.rotation!=this._rotation&&this.setRotation(this.rotation)
},update:function(){
this.exists&&!(0>this.zIndex)&&(this._frameName!=this.frameName&&this.setFrame(),this.setProperty(),this.parent(),this.updateChildren(),this.isClicked&&(ig.input.state("click")||
this.released()))
},setFrame:function(){
this.animSheet.frameName=this.frameName;
this.animSheet.setFrame();
this.animSheet.frameName==this.frameName&&(this._frameName=this.frameName,this.width=this.animSheet.width,this.height=this.animSheet.height)
},draw:function(){
if(this.exists&&!(ig.game.addOnReady&&0>this.zIndex)&&this.visible){
var b=this.groupParent?ig.game.parentPos(this.groupParent):{
x:0,y:0
},c=b.x+this.x-ig.game.screen.x,b=b.y+this.y-ig.game.screen.y;
ig.game.useResponsive&&this.isResponsive&&
(b=ig.responsive.toAnchor(c,b,ig.game.anchorType),c=b.x,b=b.y);
var d=1,e=1;
0>this.scale.x&&(d=-1);
0>this.scale.y&&(e=-1);
var f=ig.system.context;
f.save();
1!=this.alpha&&(ig.system.context.globalAlpha=this.alpha);
f.translate(ig.system.getDrawPos(c),ig.system.getDrawPos(b));
f.rotate(this.rotation);
f.scale(this._scale.x,this._scale.y);
if(0>d||0>e)f.save(),f.scale(d,e);
f.translate(ig.system.getDrawPos(-c),ig.system.getDrawPos(-b));
this.drawImage();
this.drawChildren();
(0>d||0>e)&&f.restore();
1!=this.alpha&&
(ig.system.context.globalAlpha=this.alpha);
f.restore()
}
},drawImage:function(){
var b=this.groupParent?ig.game.parentPos(this.groupParent):{
x:0,y:0
},c=b.y,d=this.height;
targetX=this.x+b.x-this.width*this.anchor.x-ig.game.screen.x;
targetY=this.y+c-d*this.anchor.y-ig.game.screen.y;
ig.game.useResponsive&&this.isResponsive&&(b=ig.responsive.toAnchor(targetX,targetY,ig.game.anchorType),targetX=b.x,targetY=b.y);
this.drawPos=new Vector2(targetX,targetY);
b=ig.system.context;
b.save();
b.translate(ig.system.getDrawPos(targetX),
ig.system.getDrawPos(targetY));
this.animSheet.draw();
b.translate(ig.system.getDrawPos(-targetX),ig.system.getDrawPos(-targetY));
b.restore()
},clicked:function(){
this.isClicked||(this.isClicked=!0,this.onClick.dispatch(this))
},released:function(){
this.isClicked&&(this.isClicked=!1,this.onRelease.dispatch(this))
}
})
});
ig.baked=!0;

ig.module("game.entities.addon.group").requires("game.entities.addon.custom-entity").defines(function(){
EntityGroup=EntityCustomEntity.extend({
name:"Group",init:function(b,c,d){
this.x=b?b:0;
this.y=c?c:0;
this.parent(b,c,d)
},add:function(b){
b.groupParent=this;
this.children.push(b);
ig.game.checkZIndexGroups();
try{
b.setProperty()
}catch(c){

}this.setLength()
},remove:function(b){
var c=this.children.indexOf(b);
this.children.splice(c,1);
b.zIndex=-1;
b.groupParent=null;
ig.game.checkZIndexGroups();
b.setProperty&&
b.setProperty();
this.setLength()
},removeAll:function(){
for(var b=0;
b<this.children.length;
b++){
var c=this.children[b];
c.zIndex=-1;
c.groupParent=null
}this.children=[];
ig.game.checkZIndexGroups();
this.setProperty();
this.setLength()
},bringToTop:function(b){
var c=this.children.indexOf(b);
this.children.splice(c,1);
this.children.push(b);
ig.game.checkZIndexGroups()
},sendToBack:function(b){
var c=this.children.indexOf(b);
this.children.splice(c,1);
this.children.splice(0,0,b);
ig.game.checkZIndexGroups()
},getBounds:function(){
return this.parent(this.pos.x,
this.pos.x,this.pos.y,this.pos.y)
},setProperty:function(){
var b=this.groupParent?ig.World.parentPos(this.groupParent,this.x,this.y):{
x:this.x,y:this.y
},c=b.y;
this.pos.x=b.x-ig.game.screen.x;
this.pos.y=c-ig.game.screen.y;
ig.game.useResponsive&&this.isResponsive&&(b=ig.responsive.toAnchor(this.pos.x,this.pos.y,ig.game.anchorType),this.pos.x=b.x,this.pos.y=b.y);
b=this.lastScale.y;
c=this.scale.y;
if(this.scale.x!=this.lastScale.x||c!=b)this.scale.x=parseFloat(this.scale.x.toFixed(2)),this.scale.y=parseFloat(this.scale.y.toFixed(2)),
this.setScale(this.scale.x,this.scale.y);
(this.position.x!=this.x||this.position.y!=this.y)&&this.position.setTo(this.x,this.y);
this.angle!=this._angle&&this.setAngle(this.angle);
this.rotation!=this._rotation&&this.setRotation(this.rotation);
this.anchor.setTo(0)
},setScale:function(b,c){
this.scale.setTo(b,c);
this.lastScale.setTo(b,c);
this._scale.setTo(b,c)
},setLength:function(){
var b=this.getBounds();
this.width=b.width;
this.height=b.height;
this.size.x=this.width;
this.size.y=this.height
},sortByYAscending:function(){
for(var b=
[];
b.length<this.children.length;
){
for(var c=null,d=0;
d<this.children.length;
d++){
var e=this.children[d];
if(!(0<=b.indexOf(e)))if(c){
var f=e.getBounds(),f=f.y+f.height,g=c.getBounds();
f<g.y+g.height&&(c=e)
}else c=e
}b.push(c)
}this.children=[];
for(d=0;
d<b.length;
d++)e=b[d],this.children.push(e);
ig.game.checkZIndexGroups();
this.setLength()
},update:function(){
this.exists&&!(ig.game.addOnReady&&0>this.zIndex)&&(this.sorting(),this.updateChildren(),this.setLength(),this.setProperty())
},draw:function(){
if(this.exists&&
!(ig.game.addOnReady&&0>this.zIndex)&&this.visible){
var b=this.groupParent?ig.game.parentPos(this.groupParent):{
x:0,y:0
},c=b.x+this.x-ig.game.screen.x,b=b.y+this.y-ig.game.screen.y;
ig.game.useResponsive&&this.isResponsive&&(b=ig.responsive.toAnchor(c,b,ig.game.anchorType),c=b.x,b=b.y);
var d=1,e=1;
0>this.scale.x&&(d=-1);
0>this.scale.y&&(e=-1);
var f=ig.system.context;
f.save();
1!=this.alpha&&(ig.system.context.globalAlpha=this.alpha);
f.translate(ig.system.getDrawPos(c),ig.system.getDrawPos(b));
f.rotate(this.rotation);

f.scale(this._scale.x,this._scale.y);
if(0>d||0>e)f.save(),f.scale(d,e);
f.translate(ig.system.getDrawPos(-c),ig.system.getDrawPos(-b));
this.drawChildren();
(0>d||0>e)&&f.restore();
1!=this.alpha&&(ig.system.context.globalAlpha=1);
f.restore()
}
}
})
});
ig.baked=!0;

ig.module("plugins.addon.add-image").requires("plugins.addon.raw-image").defines(function(){
ig.AddImage=ig.RawImage.extend({
name:"Image",sourceX:0,sourceY:0,spriteData:null,isReady:!1,isResponsive:!0,init:function(b,c,d,e){
this.parent(d,e);
this.x=b;
this.y=c;
this.oriData=this.data
},addChild:function(b){
b.groupParent=this;
this.children.push(b);
ig.game.checkZIndexGroups();
try{
b.setProperty()
}catch(c){

}
},removeChild:function(b){
var c=this.children.indexOf(b);
this.children.splice(c,1);
b.zIndex=-1;
b.groupParent=
null;
ig.game.checkZIndexGroups()
},setProperty:function(){
var b=this.setLength(),c=b.x,b=b.y,d=-(c*this.anchor.x),e=-(b*this.anchor.y);
this.groupParent&&ig.World.parentPos(this.groupParent,this.x,this.y);
b=ig.game.geom.rectangle(d,e,c,b);
c=[];
c[0]={
x:b.x,y:b.y
};
c[1]={
x:b.right,y:b.y
};
c[2]={
x:b.right,y:b.bottom
};
c[3]={
x:b.x,y:b.bottom
};
for(b=0;
b<c.length;
b++)d=ig.World.parentPos(this,c[b].x,c[b].y),c[b]={
x:d.x,y:d.y
};
c=ig.World.getBounds(c);
this.pos.x=c.x-ig.game.screen.x;
this.pos.y=c.y-ig.game.screen.y;

ig.game.useResponsive&&this.isResponsive&&(b=ig.responsive.toAnchor(this.pos.x,this.pos.y,ig.game.anchorType),this.pos.x=b.x,this.pos.y=b.y);
this.size.x=c.width;
this.size.y=c.height;
c=this.lastScale.y;
b=this.scale.y;
(this.scale.x!=this.lastScale.x||b!=c)&&this.setScale(this.scale.x,this.scale.y);
this.angle!=this._angle&&this.setAngle(this.angle);
this.rotation!=this._rotation&&this.setRotation(this.rotation)
},setLength:function(){
var b={
x:this.size.x,y:this.size.y
};
this.curFrameData?(b.x=this.curFrameData.frame.w,
b.y=this.curFrameData.frame.h):0>=this.frameName.length&&(b.x=this.width,b.y=this.height);
return b
},setAngle:function(b){
this._angle=b;
this.rotation=this.angle.toRad()
},setRotation:function(b){
this._rotation=b;
this.angle=this.rotation.toDeg()
},getBounds:function(){
return ig.game.geom.rectangle(this.pos.x,this.pos.y,this.size.x,this.size.y)
},updateChildren:function(){
for(var b=0;
b<this.children.length;
b++){
var c=this.children[b];
c&&c.exists&&c.alive&&c.update&&c.update()
}
},drawChildren:function(){
for(var b=
0;
b<this.children.length;
b++){
var c=this.children[b];
c&&c.exists&&c.alive&&c.draw&&c.draw()
}
},kill:function(){
this.exists=!1;
for(var b=0;
b<this.children.length;
b++)this.children[b].kill();
ig.game.checkZIndexGroups();
b=ig.system.context;
b.save();
b.clearRect(this.pos.x,this.pos.y,this.width,this.height);
b.restore()
},setScale:function(b,c){
this.scale.setTo(b,c);
this.lastScale.setTo(b,c);
this._scale.setTo(Math.abs(b),Math.abs(c))
},update:function(){
this.parent();
this.setProperty();
this.updateChildren()
},
draw:function(){
if(this.exists&&this.visible)if(1>this.size.x||1>this.size.y)this.checkProperties(),this.setFrame();
else if(!(1>this.drawSize.x||1>this.drawSize.y)){
var b=this.groupParent?ig.game.parentPos(this.groupParent):{
x:0,y:0
},c=b.x+this.x-ig.game.screen.x,b=b.y+this.y-ig.game.screen.y;
ig.game.useResponsive&&this.isResponsive&&(b=ig.responsive.toAnchor(c,b,ig.game.anchorType),c=b.x,b=b.y);
var d=this.sourceX,e=this.sourceY,f=this.drawSize.x,g=this.drawSize.y,l=1,p=1;
0>this.scale.x&&(l=-1);
0>
this.scale.y&&(p=-1);
this.rotation.toDeg();
var j=this.size.x,n=this.size.y;
this.curFrameData?(j=this.curFrameData.frame.w,n=this.curFrameData.frame.h):0>=this.frameName.length&&(j=this.width,n=this.height);
var j=j*this.anchor.x,n=n*this.anchor.y,q=ig.system.context;
q.save();
1!=this.alpha&&(q.globalAlpha=this.alpha);
q.translate(ig.system.getDrawPos(c),ig.system.getDrawPos(b));
q.rotate(this.rotation);
q.scale(this._scale.x,this._scale.y);
if(0>l||0>p)q.save(),q.scale(l,p);
q.translate(ig.system.getDrawPos(-c),
ig.system.getDrawPos(-b));
q.translate(ig.system.getDrawPos(c-j),ig.system.getDrawPos(b-n));
this.parent(0,0,d,e,f,g,!1,!1);
q.translate(ig.system.getDrawPos(-c+j),ig.system.getDrawPos(-b+n));
this.drawChildren();
(0>l||0>p)&&q.restore();
1!=this.alpha&&(q.globalAlpha=1);
ig.system.context.restore()
}
}
})
});
ig.baked=!0;

ig.module("game.entities.addon.custom-text").requires("game.entities.addon.custom-entity","plugins.addon.add-signal").defines(function(){
EntityCustomText=EntityCustomEntity.extend({
name:"Text",fontType:"",fontSize:12,lineSpacing:0,fill:"#ffffff",wordWrap:!1,wordWrapWidth:0,stroke:"black",strokeThickness:0,lines:[],fontWeight:"normal",miterLimit:2,textAnchor:{
x:0,y:0
},exists:!0,showText:"",align:"left",style:{
enableShadow:!1,shadowOffsetX:0,shadowOffsetY:0,shadowColor:"black",shadowBlur:0,shadowStroke:!1,
shadowFill:!1
},textReady:!1,gradientData:{
enabled:!1,colors:[],typeGradient:"none",gradientPos:{
x:0,y:0
},gradient:null
},init:function(b,c,d){
this.x=b;
this.y=c;
this.parent(b,c,d);
this.showText="";
this.onClick=new ig.AddSignal(this);
this.onRelease=new ig.AddSignal(this)
},inputProperty:function(b,c,d){
this.showText=b;
this.fontSize=c;
this.fontType=d;
this.updateText()
},setShadow:function(b,c,d,e,f,g){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===d&&(d="rgba(0, 0, 0, 1)");
void 0===e&&(e=0);
void 0===f&&(f=
!0);
void 0===g&&(g=!0);
this.style.shadowOffsetX=b;
this.style.shadowOffsetY=c;
this.style.shadowColor=d;
this.style.shadowBlur=e;
this.style.shadowStroke=f;
this.style.shadowFill=g;
this.style.enableShadow=!0;
return this
},checkLines:function(){
var b="";
try{
var c=this.showText,d=c.split("\n")
}catch(e){
throw"text not detected";

}c=this.showText;
d=c.split("\n");
if(this.wordWrap){
var c=ig.system.context,f=this.fontWeight+" "+this.fontSize+"px "+this.fontType;
c.save();
c.font=f;
0<this.strokeThickness&&(c.strokeStyle=
this.stroke,c.lineWidth=this.strokeThickness);
for(f=0;
f<d.length;
f++){
for(var g=d[f].split(" "),l=0,p=0;
p<g.length;
p++){
var j=g[p],n=" ";
p==g.length-1&&(n="");
j+=n;
n=c.measureText(j).width;
l+=n;
l>=this.wordWrapWidth&&(j="\n"+j,l=n);
b+=j
}f<d.length-1&&(b+="\n")
}c.restore();
return b
}return c
},updateText:function(){
this.lines=[];
for(var b=this.checkLines().split("\n"),c=0;
c<b.length;
c++)this.lines.push(b[c]);
this.textAnchor.x=0;
switch(this.align){
case "right":this.textAnchor.x=1;
break;
case "center":this.textAnchor.x=
0.5;
break;
case "left":this.textAnchor.x=0
}this.getDimension()
},getDimension:function(){
var b=ig.system.context,c=this.fontWeight+" "+this.fontSize+"px "+this.fontType;
b.save();
b.font=c;
for(var c=null,d=0,e=0;
e<this.lines.length;
e++){
for(var f=this.lines[e],g=0,l=0;
l<f.length;
l++)var p=b.measureText(f[l]).width,g=g+p;
c?g>c&&(c=g):c=g;
d+=this.fontSize+this.lineSpacing
}this.width=c;
this.height=d;
b.restore()
},setLength:function(){
var b=this._scale.x*this.width,c=this._scale.y*this.height,b=this.groupParent?
ig.World.getGlobalDimension(this.groupParent,b,c):{
width:b,height:c
};
return{
x:b.width,y:b.height
}
},setScale:function(b,c){
this.scale.setTo(b,c);
this.lastScale.setTo(b,c);
this._scale.setTo(Math.abs(b),Math.abs(c))
},setText:function(b){
this.showText=b+""
},getBounds:function(){
var b=ig.game.geom.rectangle(this.pos.x,this.pos.y,this.size.x,this.size.y);
return this.parent(b.x,b.right,b.y,b.bottom)
},setProperty:function(){
var b=this.width,c=this.height,d=-(b*this.anchor.x),e=-(c*this.anchor.y);
0>this.scale.x&&
(d=-((1-this.anchor.x)*b));
0>this.scale.y&&(e=-((1-this.anchor.y)*c));
c=ig.game.geom.rectangle(d,e,b,c);
b=[];
b[0]={
x:c.x,y:c.y
};
b[1]={
x:c.right,y:c.y
};
b[2]={
x:c.right,y:c.bottom
};
b[3]={
x:c.x,y:c.bottom
};
for(c=0;
c<b.length;
c++)d=ig.World.parentPos(this,b[c].x,b[c].y),b[c]={
x:d.x,y:d.y
};
b=ig.World.getBounds(b);
this.pos.x=b.x-ig.game.screen.x;
this.pos.y=b.y-ig.game.screen.y;
ig.game.useResponsive&&this.isResponsive&&(c=ig.responsive.toAnchor(this.pos.x,this.pos.y,ig.game.anchorType),this.pos.x=c.x,this.pos.y=
c.y);
this.size.x=b.width;
this.size.y=b.height;
b=this.lastScale.y;
c=this.scale.y;
if(this.scale.x!=this.lastScale.x||c!=b)this.scale.x=parseFloat(this.scale.x.toFixed(2)),this.scale.y=parseFloat(this.scale.y.toFixed(2)),this.setScale(this.scale.x,this.scale.y);
(this.position.x!=this.x||this.position.y!=this.y)&&this.position.setTo(this.x,this.y);
this.angle!=this._angle&&this.setAngle(this.angle);
this.rotation!=this._rotation&&this.setRotation(this.rotation)
},addChild:function(b){
b.groupParent=this;

this.children.push(b);
ig.game.checkZIndexGroups();
try{
b.setProperty()
}catch(c){

}
},removeChild:function(b){
var c=this.children.indexOf(b);
this.children.splice(c,1);
b.zIndex=-1;
b.groupParent=null;
ig.game.checkZIndexGroups()
},checkPointer:function(){
if(this.inputEnabled){
var b=ig.game.geom.rectangle(this.pos.x,this.pos.y,this.size.x,this.size.y),c=ig.game.pointer.pos;
c.x>=b.x&&c.x<=b.right&&c.y>=b.y&&c.y<=b.bottom&&ig.game.pointer.check(this)
}
},update:function(){
this.exists&&(!ig.game||!(ig.game.addOnReady&&
0>this.zIndex))&&(this.sorting(),this.updateText(),this.setProperty(),this.updateChildren(),this.checkPointer(),this.isClicked&&(ig.input.state("click")||this.released()))
},setGradient:function(b,c,d){
2>b.length||(this.gradientData.enabled=!0,this.gradientData.colors=b,this.gradientData.typeGradient=d?d:"none",this.gradientData.gradientPos=c)
},draw:function(){
if(this.exists&&(!ig.game||!(ig.game.addOnReady&&0>this.zIndex))&&this.visible){
var b=this.groupParent?ig.game.parentPos(this.groupParent):
{
x:0,y:0
},c=b.x+this.x-ig.game.screen.x,d=b.y+this.y-ig.game.screen.y,b=c-(this.width*this.anchor.x-this.width*this.textAnchor.x),e=d-this.height*this.anchor.y;
if(ig.game.useResponsive&&this.isResponsive)var f=ig.responsive.toAnchor(b,e,ig.game.anchorType),b=f.x,e=f.y,f=ig.responsive.toAnchor(c,d,ig.game.anchorType),c=f.x,d=f.y;
var g=f=1;
0>this.scale.x&&(f=-1);
0>this.scale.y&&(g=-1);
var l=ig.system.context,p=this.fontWeight+" "+this.fontSize+"px "+this.fontType;
l.save();
1!=this.alpha&&(l.globalAlpha=
this.alpha);
l.translate(ig.system.getDrawPos(c),ig.system.getDrawPos(d));
l.rotate(this.rotation);
l.scale(this._scale.x,this._scale.y);
if(0>f||0>g)l.save(),l.scale(f,g);
l.translate(ig.system.getDrawPos(-c),ig.system.getDrawPos(-d));
if(this.gradientData.enabled){
for(var c=this.gradientData.gradientPos,d=l.createLinearGradient(this.pos.x,this.pos.y,this.pos.x+c.x,this.pos.y+c.y),j=1/(this.gradientData.colors.length-1),n=0,c=0;
c<this.gradientData.colors.length;
c++){
var q=this.gradientData.colors[c],n=
n+j*c;
1<n&&(n=1);
d.addColorStop(n+"",q)
}c=d
}else c=this.fill;
l.fillStyle=c;
l.textBaseline="alphabetic";
l.font=p;
l.textAlign=this.align;
l.miterLimit=this.miterLimit;
this.style.enableShadow&&(l.save(),l.shadowOffsetX=this.style.shadowOffsetX,l.shadowOffsetY=this.style.shadowOffsetY,l.shadowColor=this.style.shadowColor,l.shadowBlur=this.style.shadowBlur);
for(c=0;
c<this.lines.length;
c++)p=this.lines[c],d=this.fontSize+this.lineSpacing,d=e+0.8*d+c*d,0<this.strokeThickness&&(l.strokeStyle=this.stroke,l.lineWidth=
this.strokeThickness,l.strokeText(p,b,d));
this.style.enableShadow&&0<this.strokeThickness&&l.restore();
for(c=0;
c<this.lines.length;
c++)p=this.lines[c],d=this.fontSize+this.lineSpacing,d=e+0.8*d+c*d,l.fillText(p,b,d);
this.style.enableShadow&&0>=this.strokeThickness&&l.restore();
this.drawChildren();
(0>f||0>g)&&l.restore();
1!=this.alpha&&(l.globalAlpha=1);
l.restore()
}
},rotateChar:function(b,c,d){
var e=ig.system.context;
e.save();
e.translate(ig.system.getDrawPos(b.x),ig.system.getDrawPos(b.y));
e.rotate(d);

e.translate(ig.system.getDrawPos(-b.x),ig.system.getDrawPos(-b.y));
e.fillText(c,b.x,b.y);
e.restore()
},clicked:function(){
this.isClicked||(this.isClicked=!0,this.onClick.dispatch(this))
},released:function(){
this.isClicked&&(this.isClicked=!1,this.onRelease.dispatch(this))
},measureText:function(b){
var c=ig.system.context;
c.save();
c.font=this.fontWeight+" "+this.fontSize+"px "+this.fontType;
b=c.measureText(b).width;
c.restore();
return b
}
})
});
ig.baked=!0;

ig.module("game.entities.addon.manual-draw-entity").requires("game.entities.addon.custom-entity","plugins.addon.add-signal").defines(function(){
EntityManualDrawEntity=EntityCustomEntity.extend({
type:ig.Entity.TYPE.A,init:function(b,c,d){
this.x=b;
this.y=c;
this.onClick=new ig.AddSignal(this);
this.onRelease=new ig.AddSignal(this);
this.parent(b,c,d)
},setShape:function(){

},addChild:function(b){
b.groupParent=this;
this.children.push(b);
ig.game.checkZIndexGroups();
try{
b.setProperty()
}catch(c){

}
},removeChild:function(b){
var c=
this.children.indexOf(b);
this.children.splice(c,1);
b.zIndex=-1;
b.groupParent=null;
ig.game.checkZIndexGroups()
},setScale:function(b,c){
this.scale.setTo(b,c);
this.lastScale.setTo(b,c);
this._scale.setTo(Math.abs(b),Math.abs(c))
},getBounds:function(){
var b=ig.game.geom.rectangle(this.pos.x,this.pos.y,this.size.x,this.size.y);
return this.parent(b.x,b.right,b.y,b.bottom)
},setProperty:function(){
var b=this.width,c=this.height,c=ig.game.geom.rectangle(-(b*this.anchor.x),-(c*this.anchor.y),b,c),b=[];
b[0]=
{
x:c.x,y:c.y
};
b[1]={
x:c.right,y:c.y
};
b[2]={
x:c.right,y:c.bottom
};
b[3]={
x:c.x,y:c.bottom
};
for(c=0;
c<b.length;
c++){
var d=ig.World.parentPos(this,b[c].x,b[c].y);
b[c]={
x:d.x,y:d.y
}
}b=ig.World.getBounds(b);
this.pos.x=b.x;
this.pos.y=b.y;
ig.game.useResponsive&&this.isResponsive&&(c=ig.responsive.toAnchor(this.pos.x,this.pos.y,ig.game.anchorType),this.pos.x=c.x,this.pos.y=c.y);
this.size.x=b.width;
this.size.y=b.height;
b=this.lastScale.y;
c=this.scale.y;
if(this.scale.x!=this.lastScale.x||c!=b)this.scale.x=parseFloat(this.scale.x.toFixed(3)),
this.scale.y=parseFloat(this.scale.y.toFixed(3)),this.setScale(this.scale.x,this.scale.y);
(this.position.x!=this.x||this.position.y!=this.y)&&this.position.setTo(this.x,this.y);
this.angle!=this._angle&&this.setAngle(this.angle);
this.rotation!=this._rotation&&this.setRotation(this.rotation)
},update:function(){
this.exists&&!(0>this.zIndex)&&(this.setProperty(),this.parent(),this.updateChildren(),this.isClicked&&(ig.input.state("click")||this.released()))
},draw:function(){
if(this.exists&&!(ig.game.addOnReady&&
0>this.zIndex)&&this.visible&&Math.floor(this.size.x)&&Math.floor(this.size.y)){
var b=this.groupParent?ig.game.parentPos(this.groupParent):{
x:0,y:0
},c=b.x+this.x,b=b.y+this.y;
ig.game.useResponsive&&this.isResponsive&&(b=ig.responsive.toAnchor(c,b,ig.game.anchorType),c=b.x,b=b.y);
var d=1,e=1;
0>this.scale.x&&(d=-1);
0>this.scale.y&&(e=-1);
var f=ig.system.context;
f.save();
1!=this.alpha&&(ig.system.context.globalAlpha=this.alpha);
f.translate(ig.system.getDrawPos(c),ig.system.getDrawPos(b));
f.rotate(this.rotation);

f.scale(this._scale.x,this._scale.y);
if(0>d||0>e)f.save(),f.scale(d,e);
f.translate(ig.system.getDrawPos(-c),ig.system.getDrawPos(-b));
this.drawImage();
this.drawChildren();
(0>d||0>e)&&f.restore();
1!=this.alpha&&(ig.system.context.globalAlpha=this.alpha);
f.restore()
}
},drawImage:function(){
var b=this.groupParent?ig.game.parentPos(this.groupParent):{
x:0,y:0
},c=b.y,d=this.height;
targetX=this.x+b.x-this.width*this.anchor.x;
targetY=this.y+c-d*this.anchor.y;
ig.game.useResponsive&&this.isResponsive&&(b=ig.responsive.toAnchor(targetX,
targetY,ig.game.anchorType),targetX=b.x,targetY=b.y);
b=ig.system.context;
b.save();
b.translate(ig.system.getDrawPos(targetX),ig.system.getDrawPos(targetY));
this.drawShape();
b.translate(ig.system.getDrawPos(-targetX),ig.system.getDrawPos(-targetY));
b.restore()
},drawShape:function(){

},clicked:function(){
this.isClicked||(this.isClicked=!0,this.onClick.dispatch(this))
},released:function(){
this.isClicked&&(this.isClicked=!1,this.onRelease.dispatch(this))
}
})
});
ig.baked=!0;

ig.module("game.entities.addon.advanced-custom-text").requires("game.entities.addon.custom-text").defines(function(){
EntityAdvancedCustomText=EntityCustomText.extend({
textDatas:[],inputProperty:function(b,c,d){
if(Array.isArray(b)){
this.textDatas=[];
for(var e="",f=0;
f<b.length;
f++){
var g=b[f],e=e+g.text;
this.textDatas.push(g)
}b=e
}this.parent(b,c,d)
},checkLines:function(){
if(this.textDatas){
try{
var b=this.showText,c=b.split("\n")
}catch(d){
throw"text not detected";

}var b=[],e=ig.system.context,c=this.fontWeight+
" "+this.fontSize+"px "+this.fontType;
e.save();
e.font=c;
0<this.strokeThickness&&(e.strokeStyle=this.stroke,e.lineWidth=this.strokeThickness);
b.push([]);
for(var f=0,g=0;
g<this.textDatas.length;
g++)for(var l=this.textDatas[g],c=l.text.split("\n"),p=0;
p<c.length;
p++){
var j=c[p].split(" ");
0<p&&(f=0,b.push([]));
for(var n=b[b.length-1],q=0;
q<j.length;
q++){
var r=j[q];
if(0!=r.length){
var s=" ";
g<this.textDatas.length-1?1<c.length&&p<c.length-1&&q==j.length-1&&(s=""):q==j.length-1&&(s="");
r+=s;
this.wordWrap&&
(s=e.measureText(r).width,f+=s,f>=this.wordWrapWidth&&(b.push([]),n=b[b.length-1],f=s));
n.push({
text:r,fill:l.fill
})
}
}
}return b
}return this.parent()
},updateText:function(){
if(this.textDatas){
this.lines=this.checkLines();
this.textAnchor.x=0;
switch(this.align){
case "right":this.textAnchor.x=1;
break;
case "center":this.textAnchor.x=0.5;
break;
case "left":this.textAnchor.x=0
}this.getDimension()
}else this.parent()
},getDimension:function(){
if(this.textDatas){
var b=ig.system.context,c=this.fontWeight+" "+
this.fontSize+"px "+this.fontType;
b.save();
b.font=c;
for(var c=null,d=0,e=0;
e<this.lines.length;
e++){
for(var f=this.lines[e],g=0,l=0;
l<f.length;
l++)var p=b.measureText(f[l].text).width,g=g+p;
c?g>c&&(c=g):c=g;
d+=this.fontSize+this.lineSpacing
}this.width=c+this.strokeThickness;
this.height=d+this.strokeThickness;
b.restore()
}else this.parent()
},draw:function(){
if(this.textDatas){
if(this.exists&&(!ig.game||!(ig.game.addOnReady&&0>this.zIndex))&&this.visible){
var b=this.groupParent?ig.game.parentPos(this.groupParent):
{
x:0,y:0
},c=b.x+this.x,d=b.y+this.y,b=c-(this.width*this.anchor.x-this.width*this.textAnchor.x),e=d-this.height*this.anchor.y;
if(ig.game.useResponsive&&this.isResponsive)var f=ig.responsive.toAnchor(b,e,ig.game.anchorType),b=f.x,e=f.y,f=ig.responsive.toAnchor(c,d,ig.game.anchorType),c=f.x,d=f.y;
var g=f=1;
0>this.scale.x&&(f=-1);
0>this.scale.y&&(g=-1);
var l=ig.system.context,p=this.fontWeight+" "+this.fontSize+"px "+this.fontType;
l.save();
1!=this.alpha&&(l.globalAlpha=this.alpha);
l.translate(ig.system.getDrawPos(c),
ig.system.getDrawPos(d));
l.rotate(this.rotation);
l.scale(this._scale.x,this._scale.y);
if(0>f||0>g)l.save(),l.scale(f,g);
l.translate(ig.system.getDrawPos(-c),ig.system.getDrawPos(-d));
l.textBaseline="alphabetic";
l.font=p;
l.textAlign="left";
l.miterLimit=this.miterLimit;
this.style.enableShadow&&(l.save(),l.shadowOffsetX=this.style.shadowOffsetX,l.shadowOffsetY=this.style.shadowOffsetY,l.shadowColor=this.style.shadowColor,l.shadowBlur=this.style.shadowBlur);
for(c=0;
c<this.lines.length;
c++){
for(var d=
this.lines[c],p=this.fontSize+this.lineSpacing,p=e-this.lineSpacing+0.8*p+c*p,j=0,n=0;
n<d.length;
n++)var q=d[n],r=q.text,s=l.measureText(r).width,j=j+s;
for(var u=b-j*this.textAnchor.x,n=j=0;
n<d.length;
n++){
var q=d[n],r=q.text,t=u+j,s=l.measureText(r).width;
0<this.strokeThickness&&(l.strokeStyle=this.stroke,l.lineWidth=this.strokeThickness,l.strokeText(r,t,p));
j+=s
}
}this.style.enableShadow&&0<this.strokeThickness&&l.restore();
for(c=0;
c<this.lines.length;
c++){
d=this.lines[c];
p=this.fontSize+this.lineSpacing;

p=e-this.lineSpacing+0.8*p+c*p;
for(n=j=0;
n<d.length;
n++)q=d[n],r=q.text,s=l.measureText(r).width,j+=s;
u=b-j*this.textAnchor.x;
for(n=j=0;
n<d.length;
n++)q=d[n],r=q.text,t=u+j,s=l.measureText(r).width,l.fillStyle=q.fill,l.fillText(r,t,p),j+=s
}this.style.enableShadow&&0>=this.strokeThickness&&l.restore();
this.drawChildren();
(0>f||0>g)&&l.restore();
1!=this.alpha&&(l.globalAlpha=1);
l.restore()
}
}else this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.objects.click-btn").requires("game.entities.addon.sprite","game.entities.addon.manual-draw-entity").defines(function(){
EntityClickBtn=EntitySprite.extend({
name:"click-btn",btnType:1,clickableLayer:null,setProperties:function(b){
this.parent(b);
this.onStartClick=new ig.AddSignal(this);
this.onGoing=!1;
this.inputEnabled=!0;
this.anchor.setTo(0.5)
},createEffect:function(b){
var c=1.5*this.width,c=ig.game.spawnEntity(EntityClickEffect,0,0,{
width:c,height:c
});
c.isResponsive=this.isResponsive;

c.setShape();
c.activate(b)
},setFrame:function(){
this.parent()
},changePage:function(b){
ig.game.changePage(b)
},moreGames:function(){
this.setProperty();
this.div_layer_name=this.name="more-games";
_SETTINGS.MoreGames.Enabled?(_SETTINGS.MoreGames.Link&&(this.link=_SETTINGS.MoreGames.Link),_SETTINGS.MoreGames.NewWindow&&(this.newWindow=_SETTINGS.MoreGames.NewWindow),this.clickableLayer=new ClickableDivLayer(this)):this.kill()
},show:function(){
if(this.exists&&"more-games"==this.name){
var b=ig.domHandler.getElementById("#"+
this.div_layer_name);
ig.domHandler.show(b)
}
},hide:function(){
if(this.exists&&"more-games"==this.name){
var b=ig.domHandler.getElementById("#"+this.div_layer_name);
ig.domHandler.hide(b)
}
},tweenClick:function(){
csound.sfxPlay("click");
this.createEffect(97.5);
(new Tweener(this.anchor)).to({
y:this.anchor.y-0.05
},0.15).repeat(1).yoyo(!0).onComplete(function(){
this.onGoing=!1;
this.onClick.dispatch();
this.released()
}.bind(this)).start()
},checkArea:function(){

},clicked:function(){
if((!ig.game.transition||
!ig.game.transition.isClosed)&&!this.isClicked&&!this.onGoing)this.onGoing=this.isClicked=!0,this.tweenClick(),this.onStartClick.dispatch()
},released:function(){
this.isClicked&&!this.onGoing&&(this.isClicked=!1,this.onRelease.dispatch())
},update:function(){
this.parent();
this.clickableLayer&&this.clickableLayer.update(this.pos.x,this.pos.y,this.size.x,this.size.y)
},draw:function(){
this.parent()
}
});
EntityClickEffect=EntityManualDrawEntity.extend({
fill:"white",init:function(b,c,d){
this.parent(b,c,d);

this.setShape()
},setShape:function(){
this.size.x=this.width;
this.size.y=this.height;
this.outerCircle={
diameter:0
};
this.innerCircle={
diameter:0
};
this.anchor.setTo(0.5)
},activate:function(b){
var c=this.width;
this.outerCircle.diameter=0;
this.innerCircle.diameter=0;
var d=(new ig.TweenDef(this.innerCircle)).to({
diameter:c
},b).onComplete(function(){
this.kill()
}.bind(this));
(new ig.TweenDef(this.outerCircle)).to({
diameter:c
},b).chain(d).start()
},drawShape:function(){
var b=ig.system.context;
b.save();
var c=
ig.game.geom.rectangle(0,0,this.width,this.height),c=ig.game.geom.circle(c.centerX,c.centerY,this.outerCircle.diameter),d=ig.game.geom.circle(c.x,c.y,this.innerCircle.diameter);
b.beginPath();
b.arc(c.x,c.y,c.radius,0,2*Math.PI);
b.arc(d.x,d.y,d.radius,0,2*Math.PI,!0);
b.fillStyle=this.fill;
b.fill();
b.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.objects.sound-btn").requires("game.entities.addon.sprite").defines(function(){
EntitySoundBtn=EntitySprite.extend({
mode:"music",init:function(b,c,d){
this.parent(b,c,d)
},setProperties:function(b){
this.parent(b);
this.anchor.setTo(0.5);
this.text=ig.game.addText(40,0,"",50,fonts.font5);
this.text.anchor.setTo(0.5);
this.text.isResponsive=this.isResponsive;
this.addChild(this.text);
this.inputEnabled=!0;
this.onClick.add(function(){
var b="musicOn";
"sound"==this.mode&&(b="soundOn");
ig.game.sessionData[b]=
!ig.game.sessionData[b];
ig.game.save(b,ig.game.sessionData[b]);
"music"==this.mode?ig.game.sessionData[b]?ig.soundHandler.bgmPlayer.unmute():ig.soundHandler.bgmPlayer.mute():ig.game.sessionData[b]?ig.soundHandler.sfxPlayer.unmute():ig.soundHandler.sfxPlayer.mute()
},this)
},update:function(){
this.parent();
if("sound"==this.mode){
var b=_STRINGS.Game.off,c="black",d="ingame/ui/btn-sfx-off";
ig.game.sessionData.soundOn&&(b=_STRINGS.Game.on,c="white",d="ingame/ui/btn-sfx-on")
}else b=_STRINGS.Game.off,c="black",
d="ingame/ui/btn-bgm-off",ig.game.sessionData.musicOn&&(b=_STRINGS.Game.on,c="white",d="ingame/ui/btn-bgm-on");
this.frameName=d;
this.text.fill=c;
this.text.setText(b)
}
})
});
ig.baked=!0;

ig.module("game.entities.objects.options").requires("game.entities.addon.group","plugins.addon.add-signal").defines(function(){
EntityOptions=EntityGroup.extend({
name:"setting-group",init:function(b,c,d){
this.parent(b,c,d);
this.isSfxClicked=this.isBgmClicked=this.onGoing=this.isActive=!1;
this.onResume=new ig.AddSignal(this);
this.startResume=new ig.AddSignal(this);
this.onPause=new ig.AddSignal(this);
this.onStartPause=new ig.AddSignal(this);
this.create()
},create:function(){
this.mode="setting";
this.bg=
ig.CallAsset.addFrameImage(0,0,"ingame/settings/bg");
this.bg.anchor.setTo(0.5);
this.bg.y+=0.5*this.bg.size.y;
this.add(this.bg);
this.showTitle=ig.game.addText(0,this.bg.y-0.42*this.bg.size.y,_STRINGS.Game.settings,30,fonts.font5);
this.showTitle.anchor.setTo(0.5);
this.showTitle.fill="white";
this.add(this.showTitle);
this.gBgm=ig.game.addGroup(0,this.bg.y-0.19*this.bg.size.y);
this.add(this.gBgm);
this.gBgmBar=ig.game.addGroup(0.45*this.bg.size.x,0);
this.gBgm.add(this.gBgmBar);
this.bgmBarBg=ig.CallAsset.addFrame(0,
0,"ingame/settings/bar-bg");
this.bgmBarBg.anchor.setTo(0,0.5);
this.bgmBarBg.inputEnabled=!0;
this.bgmBarBg.onClick.add(function(){
this.isBgmClicked=!0
},this);
this.bgmBarBg.onRelease.add(function(){
csound.sfxPlay("click");
this.isBgmClicked=!1;
ig.game.save("bgmVol",ig.game.sessionData.bgmVol)
},this);
this.gBgmBar.add(this.bgmBarBg);
this.gBgmBar.x-=this.bgmBarBg.size.x;
this.bgmBar=ig.CallAsset.addFrameImage(this.bgmBarBg.x,this.bgmBarBg.y,"ingame/settings/bar");
this.bgmBar.anchor.setTo(0,0.5);
this.gBgmBar.add(this.bgmBar);

this.bgmSlider=ig.CallAsset.addFrame(0,0,"ingame/settings/slider");
this.bgmSlider.anchor.setTo(0.5);
this.bgmSlider.inputEnabled=!0;
this.bgmSlider.onClick.add(function(){
console.log("bgm click");
this.isBgmClicked=!0
},this);
this.bgmSlider.onRelease.add(function(){
csound.sfxPlay("click");
ig.game.save("bgmVol",ig.game.sessionData.bgmVol);
this.isBgmClicked=!1
},this);
this.gBgmBar.add(this.bgmSlider);
this.gSfx=ig.game.addGroup(0,this.gBgm.y+0.25*this.bg.size.y);
this.add(this.gSfx);
this.gSfxBar=ig.game.addGroup(this.gBgmBar.x,
this.gBgmBar.y);
this.gSfx.add(this.gSfxBar);
this.sfxBarBg=ig.CallAsset.addFrame(0,0,this.bgmBarBg.frameName);
this.sfxBarBg.anchor.setTo(0,0.5);
this.sfxBarBg.inputEnabled=!0;
this.sfxBarBg.onClick.add(function(){
this.isSfxClicked=!0
},this);
this.sfxBarBg.onRelease.add(function(){
csound.sfxPlay("click");
this.isSfxClicked=!1;
ig.game.save("sfxVol",ig.game.sessionData.sfxVol)
},this);
this.gSfxBar.add(this.sfxBarBg);
this.sfxBar=ig.CallAsset.addFrameImage(this.sfxBarBg.x,this.sfxBarBg.y,this.bgmBar.frameName);

this.sfxBar.anchor.setTo(0,0.5);
this.gSfxBar.add(this.sfxBar);
this.sfxSlider=ig.CallAsset.addFrame(0,0,this.bgmSlider.frameName);
this.sfxSlider.anchor.setTo(0.5);
this.sfxSlider.inputEnabled=!0;
this.sfxSlider.onClick.add(function(){
this.isSfxClicked=!0
},this);
this.sfxSlider.onRelease.add(function(){
csound.sfxPlay("click");
this.isSfxClicked=!1;
ig.game.save("sfxVol",ig.game.sessionData.sfxVol)
},this);
this.gSfxBar.add(this.sfxSlider);
this.okBtn=ig.CallAsset.addFrame(0,this.bg.y+0.28*this.bg.size.y,"ingame/buttons/circle-btn",
{

},EntityClickBtn);
this.okBtn.anchor.setTo(0.5);
this.okBtn.onClick.add(function(){
this.disappear()
},this);
this.add(this.okBtn);
var b=ig.game.addText(-1,0,_STRINGS.Buttons.ok,35,fonts.font5);
b.anchor.setTo(0.5);
b.fill="white";
this.okBtn.addChild(b);
this.setStartVolume()
},pauseFunction:function(){
this.mode="pause";
this.showTitle.setText(_STRINGS.Game.paused);
this.okBtn.x+=0.6*this.okBtn.size.x;
this.homeBtn=ig.CallAsset.addFrame(this.okBtn.x-1.2*this.okBtn.size.x,this.okBtn.y,"ingame/buttons/home-btn",
{

},EntityClickBtn);
this.homeBtn.onStartClick.add(ig.game.disableBtns,ig.game);
this.homeBtn.onClick.add(function(b){
curState().bgmStop();
b.changePage(LevelMainmenu)
},this);
this.add(this.homeBtn)
},setStartVolume:function(){
this.y=1.1*-this.bg.size.y;
this.alpha=0;
this.visible=!1;
curState().greyBg.alpha=0
},moreBtnSetting:function(){
if(_SETTINGS.MoreGames.Enabled){
var b=ig.game.director.levels.indexOf(LevelMainmenu);
ig.game.director.currentLevel==b&&(this.isActive?curState().moreBtn.hide():curState().moreBtn.show())
}
},
buttonEnabled:function(){
this.okBtn.inputEnabled=this.isActive?!0:!1
},appear:function(){
if(!this.onGoing){
this.onStartPause.dispatch();
this.visible=this.isActive=this.onGoing=!0;
this.buttonEnabled();
this.moreBtnSetting();
var b=curState().centerY-0.5*this.bg.size.y;
curState().greyBg.visible=!0;
(new Tweener(curState().greyBg)).to({
alpha:1
},0.3).start();
(new Tweener(this)).to({
alpha:1,y:b
},0.3).onComplete(function(){
this.onGoing=!1;
this.onPause.dispatch();
"pause"==this.mode&&ig.Tweener.pause()
}.bind(this)).start();

"pause"==this.mode&&(curState().gamePaused=!0)
}
},disappear:function(){
if(!this.onGoing){
this.onGoing=!0;
this.isActive=!1;
this.startResume.dispatch();
(new Tweener(curState().greyBg)).to({
alpha:0
},0.3).start();
var b=1.1*-this.bg.size.y;
(new Tweener(this)).to({
alpha:0,y:b
},0.3).onComplete(function(){
this.visible=this.onGoing=!1;
curState().greyBg.visible=!1;
"pause"==this.mode&&(curState().gamePaused=!1,ig.Tweener.resume());
this.moreBtnSetting();
this.onResume.dispatch()
}.bind(this)).start()
}
},updateBgm:function(){
if(this.isActive&&
this.isBgmClicked){
var b=this.bgmBarBg.size.x,c=ig.game.pointer.pos.x-this.gBgmBar.pos.x;
0>c&&(c=0);
c>this.bgmBarBg.size.x&&(c=this.bgmBarBg.size.x);
b=c/b;
ig.soundHandler.bgmPlayer.volume(b);
ig.game.sessionData.bgmVol=b;
"vn-ctrl"==curState().name&&curState().bgmVolume(ig.game.sessionData.bgmVol)
}
},updateSfx:function(){
if(this.isActive&&this.isSfxClicked){
var b=this.sfxBarBg.size.x,c=ig.game.pointer.pos.x-this.gSfxBar.pos.x;
0>c&&(c=0);
c>this.sfxBarBg.size.x&&(c=this.sfxBarBg.size.x);
b=c/b;
ig.soundHandler.sfxPlayer.volume(b);

ig.game.sessionData.sfxVol=b;
"vn-ctrl"==curState().name&&curState().bgmVolume(ig.game.sessionData.bgmVol)
}
},update:function(){
this.parent();
this.updateBgm();
this.updateSfx();
var b=0.5*this.bgmSlider.size.x,c=this.bgmBarBg.size.x-0.5*this.bgmSlider.size.x,d=ig.game.sessionData.bgmVol*this.bgmBarBg.size.x;
d<b?d=b:d>c&&(d=c);
var e=ig.game.sessionData.sfxVol*this.sfxBarBg.size.x;
e<b?e=b:e>c&&(e=c);
this.bgmSlider.x=d;
this.sfxSlider.x=e;
this.bgmBar.size.x=d;
this.sfxBar.size.x=e
}
})
});
ig.baked=!0;

ig.module("plugins.addon.game-data").defines(function(){
ig.GameData={
correctScore:100,wrongScore:-25,gameTimeLimit:30,openAllStage:function(){

}
}
});
ig.baked=!0;

ig.module("plugins.addon.transition").defines(function(){
ig.Transition=ig.Class.extend({
name:"Transition",isClosed:!1,isRunning:!1,tweenTime:0.3,visible:!1,init:function(){

},create:function(){
this.alpha=1;
this.group=[];
this.isClosed=!0
},addSprite:function(b,c,d,e,f){
b=new EntitySprite(b,c,f);
b.setProperties(d,e);
return b
},addZIndex:function(){
for(var b=0;
b<this.group.length;
b++){
var c=this.group[b],d=ig.game.entities[ig.game.entities.length-1].zIndex;
ig.game.entities.push(c);
c.zIndex=d+b+1;
ig.game.sortEntitiesDeferred()
}
},
update:function(){
for(var b=0;
b<this.group.length;
b++)this.group[b].update()
},draw:function(){
if(this.visible){
for(var b=0;
b<this.group.length;
b++)this.group[b].draw();
b=ig.game.geom.rectangle(0,0,ig.system.width,ig.system.height);
ig.game.geomDebug.rect(b,"white",this.alpha)
}
},close:function(b){
!this.isRunning&&!this.isClosed&&(curState().curtainBg&&(curState().curtainBg.visible=!0),this.isRunning=this.visible=!0,this.stateIdx=b,(new Tweener(this)).to({
alpha:1
},this.tweenTime).onComplete(function(){
this.isRunning=
!1;
this.isClosed=!0;
ig.game.director.loadLevel(this.stateIdx)
}.bind(this)).start())
},open:function(){
!this.isRunning&&this.isClosed&&(this.isRunning=!0,(new Tweener(this)).to({
alpha:0
},this.tweenTime).onComplete(function(){
this.visible=this.isClosed=this.isRunning=!1;
curState().curtainBg&&(curState().curtainBg.visible=!1)
}.bind(this)).start())
}
})
});
ig.baked=!0;

ig.module("plugins.addon.state-addon").requires("impact.game","plugins.addon.custom-storage","plugins.addon.random-generator","plugins.addon.math-collection","plugins.addon.custom-debug","plugins.addon.time-event","plugins.addon.geometry","plugins.addon.world","plugins.addon.asset-reader","plugins.addon.call-asset","plugins.addon.sprite-animation","game.entities.addon.custom-entity","plugins.addon.custom-image","plugins.addon.raw-image","game.entities.addon.sprite","game.entities.addon.group","plugins.addon.add-image",
"game.entities.addon.custom-text","game.entities.addon.manual-draw-entity","game.entities.addon.advanced-custom-text","game.entities.objects.click-btn","game.entities.objects.sound-btn","game.entities.objects.options","plugins.addon.game-data","plugins.addon.transition").defines(function(){
ig.Game.inject({
groups:[],addOnReady:!1,useResponsive:!0,anchorType:"default",prepareGame:function(){
this.addOnReady=!1;
this.gw=ig.responsive.originalWidth;
this.gh=ig.responsive.originalHeight;
this.centerX=this.gw/
2;
this.centerY=this.gh/2;
this.rnd=new ig.RandomGenerator([(Date.now()*Math.random()).toString()]);
this.math=new ig.MathCollection;
this.customTime=new ig.CustomTime;
this.transition=new ig.Transition;
this.transition.create();
this.geomDebug=new ig.CustomDebug;
this.geom=new ig.Geometry
},loadLevel:function(b){
ig.game.addOnReady=!1;
this.parent(b)
},disableBtns:function(){
for(var b=0;
b<ig.game.entities.length;
b++)ig.game.entities[b].inputEnabled=!1;
_SETTINGS.MoreGames.Enabled&&curState().moreBtn&&curState().moreBtn.exists&&
curState().moreBtn.hide()
},updateGroups:function(){
for(var b=0;
b<this.groups.length;
b++)this.groups[b].update()
},drawGroups:function(){
for(var b=0;
b<this.groups.length;
b++)this.groups[b].draw()
},update:function(){
if(ig.game.addOnReady){
this._levelToLoad&&(this.loadLevel(this._levelToLoad),this._levelToLoad=null);
this.customTime&&this.customTime.update();
this.updateGroups();
this.transition&&this.transition.update();
this.checkEntities();
for(var b=0;
b<this._deferredKill.length;
b++)this._deferredKill[b].erase(),
this.entities.erase(this._deferredKill[b]);
this._deferredKill=[];
if(this._doSortEntities||this.autoSort)this.sortEntities(),this._doSortEntities=!1;
for(var c in this.backgroundAnims){
var b=this.backgroundAnims[c],d;
for(d in b)b[d].update()
}
}else this.parent()
},draw:function(){
if(ig.game.addOnReady){
this.clearColor&&ig.system.clear(this.clearColor);
this._rscreen.x=ig.system.getDrawPos(this.screen.x)/ig.system.scale;
this._rscreen.y=ig.system.getDrawPos(this.screen.y)/ig.system.scale;
var b;
for(b=0;
b<
this.backgroundMaps.length;
b++){
var c=this.backgroundMaps[b];
if(c.foreground)break;
c.setScreenPos(this.screen.x,this.screen.y);
c.draw()
}this.drawGroups();
this.transition&&this.transition.draw();
for(b;
b<this.backgroundMaps.length;
b++)c=this.backgroundMaps[b],c.setScreenPos(this.screen.x,this.screen.y),c.draw()
}else this.parent()
},parentPos:function(b){
for(var c={
x:0,y:0
},d=!1;
!d;
)c=this.countPos(b,c),b.groupParent?b=b.groupParent:d=!0;
return c
},countPos:function(b,c){
c.x+=b.x;
c.y+=b.y;
return c
},checkVisibility:function(b){
var c=
!0;
if(b.visible)for(var d=!1;
!d;
)b.groupParent?(b=b.groupParent,b.visible||b.forseenVisible||(c=!1)):d=!0;
else b.forseenVisible||(c=!1);
return c
},checkZIndexGroups:function(){
for(var b=this.tempZIndex=0;
b<this.groups.length;
b++){
var c=this.groups[b];
c.zIndex=this.tempZIndex;
this.tempZIndex++;
c.children&&0<c.children.length&&this.checkZIndexChildren(c)
}this.sortEntitiesDeferred()
},checkZIndexChildren:function(b){
b=b.children;
for(var c=0;
c<b.length;
c++){
var d=b[c];
d.zIndex=this.tempZIndex;
this.tempZIndex++;

d.children&&0<d.children.length&&this.checkZIndexChildren(d)
}
},generateFrameNames:function(b,c,d){
d=d?d:[];
for(var e=[];
b<=c;
b++)0<=d.indexOf(b)||e.push(b);
return e
},addGroup:function(b,c,d,e){
e=e?e:EntityGroup;
return ig.game.spawnEntity(e,b,c,d)
},addText:function(b,c,d,e,f,g,l){
l=l?l:EntityCustomText;
b=ig.game.spawnEntity(l,b,c,g);
b.inputProperty(d,e,f);
return b
},changePage:function(b){
ig.game.disableBtns();
var c=isNaN(b)?ig.game.director.levels.indexOf(b):b;
this.transition?ig.game.transition.close(c):
ig.game.director.jumpTo(b)
},decideHHMMSS:function(b){
b=this.countSec(b);
var c=parseInt(b/3600),d=b-3600*c;
b=parseInt(d/60);
var d=parseInt(d-60*b),e=c+"";
10>c&&(e="0"+c);
c=b+"";
10>b&&(c="0"+b);
b=d+"";
10>d&&(b="0"+d);
return{
h:e,m:c,s:b
}
},countMin:function(b){
b=this.countSec(b);
var c=parseInt(b/60);
b=parseInt(b-60*c);
var d=c+"";
10>c&&(d="0"+c);
c=b+"";
10>b&&(c="0"+b);
return d+":"+c
},countSec:function(b){
var c=Math.floor(b),d=c;
0<c?0<b%c&&(d=c+1):d=b>c?d+1:0;
return d
},writeThousands:function(b){
var c=
b+"";
if(1E3<=b){
b=0;
for(var d=c,c="",e=d.length-1;
0<=e;
e--){
var f=d[e];
0==b%3&&e<d.length-1&&(f+=",",b=0);
c=f+c;
b++
}
}return c
},upperCase:function(b){
return b[0].toUpperCase()+b.slice(1)
}
})
});
ig.baked=!0;

ig.module("plugins.tweener").requires("impact.game","plugins.addon.state-addon").defines(function(){
ig.Game.inject({
update:function(){
this.parent();
for(var b=0;
b<ig.Tweener.tweens.length;
b++){
var c=ig.Tweener.tweens[b];
c._running&&c.update()
}
}
});
ig.Tweener={
tweens:[],addTween:function(b){
this.tweens.push(b)
},clearTweens:function(){
this.tweens=[]
},removeTween:function(b){
b=this.tweens.indexOf(b);
this.tweens.splice(b,1)
},pause:function(){
for(var b=0;
b<this.tweens.length;
b++)this.tweens[b].pause()
},
resume:function(){
for(var b=0;
b<this.tweens.length;
b++)this.tweens[b].resume()
},Easing:{
Linear:{
EaseNone:function(b){
return b
}
},Quadratic:{
EaseIn:function(b){
return b*b
},EaseOut:function(b){
return-b*(b-2)
},EaseInOut:function(b){
return 1>(b*=2)?0.5*b*b:-0.5*(--b*(b-2)-1)
}
},Cubic:{
EaseIn:function(b){
return b*b*b
},EaseOut:function(b){
return--b*b*b+1
},EaseInOut:function(b){
return 1>(b*=2)?0.5*b*b*b:0.5*((b-=2)*b*b+2)
}
},Quartic:{
EaseIn:function(b){
return b*b*b*b
},EaseOut:function(b){
return-(--b*b*b*b-
1)
},EaseInOut:function(b){
return 1>(b*=2)?0.5*b*b*b*b:-0.5*((b-=2)*b*b*b-2)
}
},Quintic:{
EaseIn:function(b){
return b*b*b*b*b
},EaseOut:function(b){
return(b-=1)*b*b*b*b+1
},EaseInOut:function(b){
return 1>(b*=2)?0.5*b*b*b*b*b:0.5*((b-=2)*b*b*b*b+2)
}
},Sinusoidal:{
EaseIn:function(b){
return-Math.cos(b*Math.PI/2)+1
},EaseOut:function(b){
return Math.sin(b*Math.PI/2)
},EaseInOut:function(b){
return-0.5*(Math.cos(Math.PI*b)-1)
}
},Exponential:{
EaseIn:function(b){
return 0==b?0:Math.pow(2,10*(b-1))
},EaseOut:function(b){
return 1==
b?1:-Math.pow(2,-10*b)+1
},EaseInOut:function(b){
return 0==b?0:1==b?1:1>(b*=2)?0.5*Math.pow(2,10*(b-1)):0.5*(-Math.pow(2,-10*(b-1))+2)
}
},Circular:{
EaseIn:function(b){
return-(Math.sqrt(1-b*b)-1)
},EaseOut:function(b){
return Math.sqrt(1- --b*b)
},EaseInOut:function(b){
return 1>(b/=0.5)?-0.5*(Math.sqrt(1-b*b)-1):0.5*(Math.sqrt(1-(b-=2)*b)+1)
}
},Elastic:{
EaseIn:function(b){
var c,d=0.1,e=0.4;
if(0==b)return 0;
if(1==b)return 1;
e||(e=0.3);
!d||1>d?(d=1,c=e/4):c=e/(2*Math.PI)*Math.asin(1/d);
return-(d*Math.pow(2,
10*(b-=1))*Math.sin(2*(b-c)*Math.PI/e))
},EaseOut:function(b){
var c,d=0.1,e=0.4;
if(0==b)return 0;
if(1==b)return 1;
e||(e=0.3);
!d||1>d?(d=1,c=e/4):c=e/(2*Math.PI)*Math.asin(1/d);
return d*Math.pow(2,-10*b)*Math.sin(2*(b-c)*Math.PI/e)+1
},EaseInOut:function(b){
var c,d=0.1,e=0.4;
if(0==b)return 0;
if(1==b)return 1;
e||(e=0.3);
!d||1>d?(d=1,c=e/4):c=e/(2*Math.PI)*Math.asin(1/d);
return 1>(b*=2)?-0.5*d*Math.pow(2,10*(b-=1))*Math.sin(2*(b-c)*Math.PI/e):0.5*d*Math.pow(2,-10*(b-=1))*Math.sin(2*(b-c)*Math.PI/e)+1
}
},
Back:{
EaseIn:function(b){
return b*b*(2.70158*b-1.70158)
},EaseOut:function(b){
return(b-=1)*b*(2.70158*b+1.70158)+1
},EaseInOut:function(b){
return 1>(b*=2)?0.5*b*b*(3.5949095*b-2.5949095):0.5*((b-=2)*b*(3.5949095*b+2.5949095)+2)
}
},Bounce:{
EaseIn:function(b){
return 1-ig.Tweener.Easing.Bounce.EaseOut(1-b)
},EaseOut:function(b){
return(b/=1)<1/2.75?7.5625*b*b:b<2/2.75?7.5625*(b-=1.5/2.75)*b+0.75:b<2.5/2.75?7.5625*(b-=2.25/2.75)*b+0.9375:7.5625*(b-=2.625/2.75)*b+0.984375
},EaseInOut:function(b){
return 0.5>
b?0.5*ig.Tweener.Easing.Bounce.EaseIn(2*b):0.5*ig.Tweener.Easing.Bounce.EaseOut(2*b-1)+0.5
}
}
},Loop:{
Revert:1,Reverse:2
}
};
Tweener=ig.Class.extend({
_running:!1,_obj:{

},_objStart:{

},_objEnd:{

},_objDelta:{

},_props:{

},_started:!1,_paused:!1,_loopIndex:!1,_elapsed:!1,_timer:!1,_value:0,_startCallbackCalled:!1,_settings:{
duration:!1,easing:ig.Tweener.Easing.Linear.EaseNone,delay:!1,onStart:!1,onComplete:!1,onUpdate:!1,onPause:!1,onResume:!1,loop:ig.Tweener.Loop.Revert,loopCount:0,chains:[]
},init:function(b,
c,d){
this._obj=b;
c&&ig.merge(this._props,c);
d&&ig.merge(this._settings,d)
},start:function(){
ig.Tweener.addTween(this);
this._loopIndex=this._settings.loopCount;
this._started=this._running=!0;
this._elapsed=0;
this._timer=new ig.Timer;
this._value=0;
for(var b in this._props)this._initEnd(b,this._props,this._objEnd);
for(var c in this._objEnd)this._initStart(c,this._objEnd,this._obj,this._objStart),this._initDelta(c,this._objDelta,this._obj,this._objEnd);
this._settings.onStart&&(this._startCallbackCalled=
!0);
return this
},_isEmptyArray:function(b){
return!(void 0!==typeof b&&0<b.length)
},_initEnd:function(b,c,d){
if("object"!==typeof c[b])d[b]=c[b];
else for(subprop in c[b])d[b]||(d[b]={

}),this._initEnd(subprop,c[b],d[b])
},_initStart:function(b,c,d,e){
if("object"!==typeof d[b])"undefined"!==typeof c[b]&&(e[b]=d[b]);
else for(var f in d[b])e[b]||(e[b]={

}),"undefined"!==typeof c[b]&&this._initStart(f,c[b],d[b],e[b])
},_initDelta:function(b,c,d,e){
if("object"!==typeof e[b])c[b]=e[b]-d[b];
else for(var f in e[b])c[b]||
(c[b]={

}),this._initDelta(f,c[b],d[b],e[b])
},_propSet:function(b,c,d){
if("object"!==typeof c[b])d[b]=c[b];
else for(var e in c[b])d[b]||(d[b]={

}),this._propSet(e,c[b],d[b])
},_propUpdate:function(b,c,d,e,f){
if("object"!==typeof d[b])c[b]="undefined"!=typeof d[b]?d[b]+e[b]*f:c[b];
else for(var g in d[b])this._propUpdate(g,c[b],d[b],e[b],f)
},update:function(){
if(this._obj.hasOwnProperty("exists")&&!this._obj.exists)ig.Tweener.removeTween(this);
else{
if(!this._running)return!1;
if(this._settings.delay){
if(this._timer&&
this._timer.delta()<this._settings.delay)return;
this._settings.delay=0;
this._timer.reset()
}this._startCallbackCalled&&(this._settings.onStart(this._obj,this._value),this._startCallbackCalled=!1);
var b=(this._timer.delta()+this._elapsed)/this._settings.duration,b=1<b?1:b,c=this._settings.easing(b);
this._value=c;
for(var d in this._objDelta)this._propUpdate(d,this._obj,this._objStart,this._objDelta,c);
if(this._settings.onUpdate)this._settings.onUpdate(this._obj,this._value);
if(1<=b)if(0===this._loopIndex||
!this._settings.loop){
this._running=this._started=!1;
this.value=0;
if(this._settings.onComplete)this._settings.onComplete(this._obj,this._value);
if(!this._isEmptyArray(this._settings.chains))for(var e=0;
e<this._settings.chains.length;
e++)this._settings.chains[e].start();
ig.Tweener.removeTween(this)
}else if(this._settings.loop===ig.Tweener.Loop.Revert){
for(var f in this._objStart)this._propSet(f,this._objStart,this._obj);
this._elapsed=0;
this._timer.reset();
-1!=this._loopIndex&&this._loopIndex--
}else if(this._settings.loop===
ig.Tweener.Loop.Reverse){
b={

};
c={

};
ig.merge(b,this._objEnd);
ig.merge(c,this._objStart);
ig.merge(this._objStart,b);
ig.merge(this._objEnd,c);
for(e in this._objEnd)this._initDelta(e,this._objDelta,this._obj,this._objEnd);
this._elapsed=0;
this._timer.reset();
-1!=this._loopIndex&&this._loopIndex--
}
}
},pause:function(){
if(this._running&&(this._running=!1,this._timer&&this._timer.delta&&(this._elapsed+=this._timer.delta()),this._settings.onPause))this._settings.onPause(this._obj,this._value);
return this
},
resume:function(){
if(this._started&&!this._running&&(this._running=!0,this._timer&&this._timer.delta&&this._timer.reset(),this._settings.onResume))this._settings.onResume(this._obj,this._value);
return this
},stop:function(b){
b?(this._loopIndex=0,this._elapsed+=this._settings.duration,this._running=!0,this.update()):(this._running=this._started=!1,this.value=0,ig.Tweener.removeTween(this));
return this
},to:function(b,c){
ig.merge(this._props,b);
if(null!==c||void 0!==c)this._settings.duration=c;
return this
},
delay:function(b){
this._settings.delay=b;
return this
},speed:function(b){
this._settings.duration=b;
return this
},easing:function(b){
this._settings.easing=b;
return this
},yoyo:function(b){
this._settings.loop=b?ig.Tweener.Loop.Reverse:ig.Tweener.Loop.Revert;
return this
},repeat:function(b){
this._settings.loopCount=b?b:0;
this._loopIndex=this._settings.loopCount;
return this
},onStart:function(b){
this._settings.onStart=b;
return this
},onUpdate:function(b){
this._settings.onUpdate=b;
return this
},onPause:function(b){
this._settings.onPause=
b;
return this
},onResume:function(b){
this._settings.onResume=b;
return this
},onComplete:function(b){
this._settings.onComplete=b;
return this
},addChain:function(b){
1>this._settings.chains.filter(function(c){
return b===c
}).length&&this._settings.chains.push(b);
return this
},removeChain:function(b){
b=this._settings.chains.indexOf(b);
0<=b&&this._settings.chains.splice(b,1);
return this
},setChain:function(b){
for(var c=0;
c<b.length;
c++)this.addChain(b[c]);
return this
},clearChain:function(){
this._settings.chains=
[];
return this
}
})
});
ig.baked=!0;

ig.module("plugins.responsive.responsive-utils").requires("impact.system").defines(function(){
ig.responsive={
width:0,height:0,halfWidth:0,halfHeight:0,originalWidth:0,originalHeight:0,fillScale:1,scaleX:1,scaleY:1,toAnchor:function(b,c,d){
switch(d){
case "top-left":case "left-top":return this.toAnchorTopLeft(b,c);
case "top-center":case "center-top":case "top":return this.toAnchorTopCenter(b,c);
case "top-right":case "right-top":return this.toAnchorTopRight(b,c);
case "left-middle":case "middle-left":case "left":return this.toAnchorLeftMiddle(b,c);

case "center-middle":case "middle-center":case "middle":case "center":return this.toAnchorCenterMiddle(b,c);
case "right-middle":case "middle-right":case "right":return this.toAnchorRightMiddle(b,c);
case "bottom-left":case "left-bottom":return this.toAnchorBottomLeft(b,c);
case "bottom-center":case "center-bottom":case "bottom":return this.toAnchorBottomCenter(b,c);
case "bottom-right":case "right-bottom":return this.toAnchorBottomRight(b,c);
default:return this.toAnchorDefault(b,c)
}
},toAnchorDefault:function(b,
c){
return{
x:b+(this.width-this.originalWidth)/2,y:c+(this.height-this.originalHeight)/2
}
},toAnchorCenterMiddle:function(b,c){
return{
x:b+this.halfWidth,y:c+this.halfHeight
}
},toAnchorLeftMiddle:function(b,c){
return{
x:b,y:c+this.halfHeight
}
},toAnchorTopCenter:function(b,c){
return{
x:b+this.halfWidth,y:c
}
},toAnchorRightMiddle:function(b,c){
return{
x:b+this.width,y:c+this.halfHeight
}
},toAnchorBottomCenter:function(b,c){
return{
x:b+this.halfWidth,y:c+this.height
}
},toAnchorTopLeft:function(b,c){
return{
x:b,
y:c
}
},toAnchorBottomLeft:function(b,c){
return{
x:b,y:c+this.height
}
},toAnchorTopRight:function(b,c){
return{
x:b+this.width,y:c
}
},toAnchorBottomRight:function(b,c){
return{
x:b+this.width,y:c+this.height
}
},drawScaledImage:function(b,c,d,e,f,g,l){
g||(g=0);
l||(l=0);
var p=ig.system.context;
p.save();
p.translate(c,d);
(1!=e||1!=f)&&p.scale(e,f);
b.draw(-b.width*g,-b.height*l);
p.restore()
}
}
});
ig.baked=!0;

ig.module("plugins.responsive.responsive-plugin").requires("impact.system","impact.entity","plugins.handlers.size-handler","plugins.responsive.responsive-utils").defines(function(){
ig.SizeHandler.inject({
resize:function(){
this.parent()
},sizeCalcs:function(){
this.originalResolution||(this.originalResolution=new Vector2(this.desktop.actualResolution.x,this.desktop.actualResolution.y),ig.responsive.originalWidth=this.desktop.actualResolution.x,ig.responsive.originalHeight=this.desktop.actualResolution.y);

var b=window.innerWidth,c=window.innerHeight,d=b/c,e=this.originalResolution.x/this.originalResolution.y,f=0,g=0;
this.windowSize=new Vector2(b,c);
d<e?(f=this.originalResolution.x,g=f/d,ig.responsive.scaleX=1,ig.responsive.scaleY=g/this.originalResolution.y):(g=this.originalResolution.y,f=g*d,ig.responsive.scaleX=f/this.originalResolution.x,ig.responsive.scaleY=1);
this.scaleRatioMultiplier=new Vector2(b/f,c/g);
this.desktop.actualResolution=new Vector2(f,g);
this.mobile.actualResolution=new Vector2(f,
g);
this.desktop.actualSize=new Vector2(b,c);
this.mobile.actualSize=new Vector2(b,c);
ig.responsive.width=f;
ig.responsive.height=g;
ig.responsive.halfWidth=f/2;
ig.responsive.halfHeight=g/2;
ig.responsive.fillScale=Math.max(ig.responsive.scaleX,ig.responsive.scaleY)
},resizeLayers:function(){
ig.system.resize(ig.sizeHandler.desktop.actualResolution.x,ig.sizeHandler.desktop.actualResolution.y);
for(var b=0;
b<this.coreDivsToResize.length;
b++){
var c=ig.domHandler.getElementById(this.coreDivsToResize[b]),d=Math.floor(ig.sizeHandler.windowSize.x/
2-ig.sizeHandler.desktop.actualSize.x/2),e=Math.floor(ig.sizeHandler.windowSize.y/2-ig.sizeHandler.desktop.actualSize.y/2);
0>d&&(d=0);
0>e&&(e=0);
ig.domHandler.resizeOffset(c,Math.floor(ig.sizeHandler.desktop.actualSize.x),Math.floor(ig.sizeHandler.desktop.actualSize.y),d,e)
}for(var f in this.adsToResize)b=ig.domHandler.getElementById("#"+f),c=ig.domHandler.getElementById("#"+f+"-Box"),d=(window.innerWidth-this.adsToResize[f]["box-width"])/2+"px",e=(window.innerHeight-this.adsToResize[f]["box-height"])/
2+"px",b&&ig.domHandler.css(b,{
width:window.innerWidth,height:window.innerHeight
}),c&&ig.domHandler.css(c,{
left:d,top:e
});
b=ig.domHandler.getElementById("#canvas");
c=ig.domHandler.getOffsets(b);
b=c.left;
c=c.top;
d=Math.min(ig.sizeHandler.scaleRatioMultiplier.x,ig.sizeHandler.scaleRatioMultiplier.y);
for(f in this.dynamicClickableEntityDivs)e=ig.domHandler.getElementById("#"+f),ig.domHandler.css(e,{
"float":"left",position:"absolute",left:Math.floor(b+this.dynamicClickableEntityDivs[f].entity_pos_x*this.scaleRatioMultiplier.x)+
"px",top:Math.floor(c+this.dynamicClickableEntityDivs[f].entity_pos_y*this.scaleRatioMultiplier.y)+"px",width:Math.floor(this.dynamicClickableEntityDivs[f].width*this.scaleRatioMultiplier.x)+"px",height:Math.floor(this.dynamicClickableEntityDivs[f].height*this.scaleRatioMultiplier.y)+"px","z-index":3
}),this.dynamicClickableEntityDivs[f]["font-size"]&&ig.domHandler.css(e,{
"font-size":this.dynamicClickableEntityDivs[f]["font-size"]*d+"px"
});
$("#ajaxbar").width(this.windowSize.x);
$("#ajaxbar").height(this.windowSize.y)
},
reorient:function(){
ig.ua.mobile?(this.resize(),this.resizeAds()):this.resize();
ig.game&&(ig.game.update(),ig.game.draw());
1==ig.loader.loaderStatus&&(console.log("redraw loader"),ig.loader.draw())
},resizeBabylon:function(){
var b=window.innerWidth,c=window.innerHeight,d=b/c,e=ig.responsive.originalWidth,f=ig.responsive.originalHeight,g=e/f,l=Math.max(e,f);
ig.ua.mobile&&(l=640);
minSize=Math.min(e,f);
d>g?(c>f&&(c=f),b=Math.floor(window.innerWidth/window.innerHeight*c),b>l&&(b=l),c=Math.floor(window.innerHeight/
window.innerWidth*b)):(b>e&&(b=e),c=Math.floor(window.innerHeight/window.innerWidth*b),c>l&&(c=l),b=Math.floor(window.innerWidth/window.innerHeight*c));
e=d=1;
window.innerWidth>l&&(d=window.innerWidth/l);
window.innerHeight>l&&(e=window.innerHeight/l);
wgl.system.engine.setSize(b,c);
wgl.system.engine.resize();
wgl.system.engine.setHardwareScalingLevel(Math.max(d,e));
ig.gameScene.zoomFactor=1;
ig.ua.mobile&&minSize<l&&(ig.gameScene.zoomFactor=l/minSize);
ig.wglW=b;
ig.wglH=c;
ig.wglInnerW=window.innerWidth;

ig.wglInnerH=window.innerHeight;
console.log("babylon renderSize : ",wgl.system.engine.getRenderWidth(),wgl.system.engine.getRenderHeight(),"hwScalingLevel : ",wgl.system.engine.getHardwareScalingLevel())
}
})
});
ig.baked=!0;

ig.module("plugins.data.color-rgb").defines(function(){
ColorRGB=function(b,c,d,e){
this.r=b||0;
this.g=c||0;
this.b=d||0;
this.a=e||0
};
ColorRGB.prototype={
setRandomColor:function(){
this.r=Math.round(255*Math.random());
this.g=Math.round(255*Math.random());
this.b=Math.round(255*Math.random())
},getStyle:function(){
return"rgba("+this.r+","+this.g+","+this.b+","+this.a+")"
},getHex:function(){
for(var b=this.r.toString(16),c=this.g.toString(16),d=this.b.toString(16);
2>b.length;
)b="0"+b;
for(;
2>c.length;
)c="0"+
c;
for(;
2>d.length;
)d="0"+d;
return"#"+b+c+d
},getInvertedColor:function(){
return new ColorRGB(255-this.r,255-this.g,255-this.b,255-this.a)
},clone:function(){
return new ColorRGB(this.r,this.g,this.b,this.a)
}
}
});
this.START_BRANDING_SPLASH;
ig.baked=!0;

ig.module("plugins.branding.splash").requires("impact.impact","impact.entity").defines(function(){
ig.BrandingSplash=ig.Class.extend({
init:function(){
ig.game.spawnEntity(EntityBranding,0,0);
console.log("spawn branding")
}
});
EntityBranding=ig.Entity.extend({
gravityFactor:0,size:{
x:32,y:32
},splash:new ig.Image("branding/splash1.png"),init:function(b,c,d){
this.parent(b,c,d);
320>=ig.system.width?(this.size.x=320,this.size.y=200):(this.size.x=480,this.size.y=240);
this.pos.x=(ig.system.width-this.size.x)/
2;
this.pos.y=-this.size.y-200;
this.endPosY=(ig.system.height-this.size.y)/2;
b=this.tween({
pos:{
y:this.endPosY
}
},0.5,{
easing:ig.Tween.Easing.Bounce.EaseIn
});
c=this.tween({

},2.5,{
onComplete:function(){
ig.game.director.loadLevel(ig.game.director.currentLevel)
}
});
b.chain(c);
b.start();
this.currentAnim=this.anims.idle
},createClickableLayer:function(){
console.log("Build clickable layer");
this.checkClickableLayer("branding-splash",_SETTINGS.Branding.Logo.Link,_SETTINGS.Branding.Logo.NewWindow)
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==
b)return!0;
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,e){
var f=ig.$new("div");
f.id=b;
document.body.appendChild(f);
f=$("#"+f.id);
f.css("float","left");
f.css("position","absolute");
if(ig.ua.mobile){
var g=window.innerHeight/mobileHeight,l=window.innerWidth/
mobileWidth;
f.css("left",this.pos.x*l);
f.css("top",this.pos.y*g);
f.css("width",this.size.x*l);
f.css("height",this.size.y*g)
}else g=w/2-destW/2,l=h/2-destH/2,console.log(g,l),f.css("left",g+this.pos.x*multiplier),f.css("top",l+this.pos.y*multiplier),f.css("width",this.size.x*multiplier),f.css("height",this.size.y*multiplier);
e?f.html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):f.html("<a href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>");

dynamicClickableEntityDivs[b]={

};
dynamicClickableEntityDivs[b].width=this.size.x*multiplier;
dynamicClickableEntityDivs[b].height=this.size.y*multiplier;
dynamicClickableEntityDivs[b].entity_pos_x=this.pos.x;
dynamicClickableEntityDivs[b].entity_pos_y=this.pos.y
},draw:function(){
ig.system.context.fillStyle="#ffffff";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
ig.system.context.fillStyle="#000";
ig.system.context.font="12px Arial";
ig.system.context.textAlign="left";
320>=ig.system.width?
ig.system.context.this.parent();
this.splash&&ig.system.context.drawImage(this.splash.data,0,0,this.splash.data.width,this.splash.data.height,this.pos.x,this.pos.y,this.size.x,this.size.y)
}
})
});
this.END_BRANDING_SPLASH;
ig.baked=!0;

ig.module("game.entities.buttons.button").requires("impact.entity","plugins.data.vector").defines(function(){
EntityButton=ig.Entity.extend({
collides:ig.Entity.COLLIDES.NEVER,type:ig.Entity.TYPE.A,size:new Vector2(48,48),fillColor:null,zIndex:95E3,init:function(b,c,d){
this.parent(b,c,d);
!ig.global.wm&&!isNaN(d.zIndex)&&(this.zIndex=d.zIndex);
b=Math.floor(256*Math.random());
c=Math.floor(256*Math.random());
d=Math.floor(256*Math.random());
this.fillColor="rgba("+b+","+d+","+c+",1)"
},clicked:function(){
throw"no implementation on clicked()";


},clicking:function(){
throw"no implementation on clicking()";

},released:function(){
throw"no implementation on released()";

}
})
});
ig.baked=!0;

ig.module("plugins.clickable-div-layer").requires("plugins.data.vector").defines(function(){
ClickableDivLayer=ig.Class.extend({
pos:new Vector2(0,0),size:new Vector2(0,0),identifier:null,invisImagePath:"media/graphics/misc/invisible.png",init:function(b){
this.pos=new Vector2(b.pos.x,b.pos.y);
this.size=new Vector2(b.size.x,b.size.y);
var c="more-games",d="www.google.com",e=!1;
b.div_layer_name&&(c=b.div_layer_name);
b.link&&(d=b.link);
b.newWindow&&(e=b.newWindow);
this.createClickableLayer(c,d,e)
},createClickableLayer:function(b,
c,d){
this.identifier=b;
var e=ig.domHandler.getElementById("#"+b);
e?(ig.domHandler.show(e),ig.domHandler.attr(e,"href",c)):this.createClickableOutboundLayer(b,c,this.invisImagePath,d)
},update:function(b,c,d,e){
this.pos.x===b&&this.pos.y===c&&this.size.x===d&&this.size.y===e||(this.pos.x=b,this.pos.y=c,this.size.x=d,this.size.y=e,this.updateAttr(),ig.sizeHandler.dynamicClickableEntityDivs[this.identifier]={

},ig.sizeHandler.dynamicClickableEntityDivs[this.identifier].width=this.size.x,ig.sizeHandler.dynamicClickableEntityDivs[this.identifier].height=
this.size.y,ig.sizeHandler.dynamicClickableEntityDivs[this.identifier].entity_pos_x=this.pos.x,ig.sizeHandler.dynamicClickableEntityDivs[this.identifier].entity_pos_y=this.pos.y,ig.sizeHandler.resizeLayers())
},createClickableOutboundLayer:function(b,c,d,e){
var f=ig.domHandler.create("div");
ig.domHandler.attr(f,"id",b);
var g=ig.domHandler.create("a");
ig.domHandler.addEvent(f,"mousedown",function(b){
b.preventDefault()
});
e?(ig.domHandler.attr(g,"href",c),ig.domHandler.attr(g,"target","_blank")):ig.domHandler.attr(g,
"href",c);
c=ig.domHandler.create("img");
ig.domHandler.css(c,{
width:"100%",height:"100%"
});
ig.domHandler.attr(c,"src",d);
ig.domHandler.addEvent(f,"mousemove",ig.input.mousemove.bind(ig.input),!1);
ig.domHandler.appendChild(g,c);
ig.domHandler.appendChild(f,g);
ig.domHandler.appendToBody(f);
this.updateAttr();
ig.sizeHandler.dynamicClickableEntityDivs[b]={

};
ig.sizeHandler.dynamicClickableEntityDivs[b].width=this.size.x;
ig.sizeHandler.dynamicClickableEntityDivs[b].height=this.size.y;
ig.sizeHandler.dynamicClickableEntityDivs[b].entity_pos_x=
this.pos.x;
ig.sizeHandler.dynamicClickableEntityDivs[b].entity_pos_y=this.pos.y
},updateAttr:function(){
var b=ig.domHandler.getElementById("#"+this.identifier),c=Math.min(ig.sizeHandler.scaleRatioMultiplier.x,ig.sizeHandler.scaleRatioMultiplier.y);
if(ig.ua.mobile){
var d=ig.domHandler.getElementById("#canvas"),e=ig.domHandler.getOffsets(d),d=e.left,e=e.top;
if(ig.sizeHandler.disableStretchToFitOnMobileFlag)var d=Math.floor(d+this.pos.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px",e=Math.floor(e+this.pos.y*
ig.sizeHandler.scaleRatioMultiplier.y)+"px",f=Math.floor(this.size.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px",c=Math.floor(this.size.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px";
else d=Math.floor(this.pos.x*ig.sizeHandler.sizeRatio.x)+"px",e=Math.floor(this.pos.y*ig.sizeHandler.sizeRatio.y)+"px",f=Math.floor(this.size.x*ig.sizeHandler.sizeRatio.x)+"px",c=Math.floor(this.size.y*ig.sizeHandler.sizeRatio.y)+"px"
}else d=ig.domHandler.getElementById("#canvas"),e=ig.domHandler.getOffsets(d),d=e.left,
e=e.top,ig.sizeHandler.enableStretchToFitOnDesktopFlag?(d=Math.floor(d+this.pos.x*ig.sizeHandler.sizeRatio.x)+"px",e=Math.floor(e+this.pos.y*ig.sizeHandler.sizeRatio.y)+"px",f=Math.floor(this.size.x*ig.sizeHandler.sizeRatio.x)+"px",c=Math.floor(this.size.y*ig.sizeHandler.sizeRatio.y)+"px"):(d=Math.floor(d+this.pos.x*c)+"px",e=Math.floor(e+this.pos.y*c)+"px",f=Math.floor(this.size.x*c)+"px",c=Math.floor(this.size.y*c)+"px");
ig.domHandler.css(b,{
"float":"left",position:"absolute",left:d,top:e,width:f,
height:c,"z-index":3
})
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-branding-logo").requires("game.entities.buttons.button","plugins.clickable-div-layer").defines(function(){
EntityButtonBrandingLogo=EntityButton.extend({
type:ig.Entity.TYPE.A,gravityFactor:0,logo:new ig.AnimationSheet("branding/logo.png",_SETTINGS.Branding.Logo.Width,_SETTINGS.Branding.Logo.Height),zIndex:10001,size:{
x:64,y:66
},clickableLayer:null,link:null,newWindow:!1,div_layer_name:"branding-logo",name:"brandinglogo",init:function(b,c,d){
this.parent(b,c,d);

if(!ig.global.wm){
if("undefined"==typeof wm)if(_SETTINGS.Branding.Logo.Enabled)this.size.x=_SETTINGS.Branding.Logo.Width,this.size.y=_SETTINGS.Branding.Logo.Height,this.anims.idle=new ig.Animation(this.logo,0,[0],!0),this.currentAnim=this.anims.idle,d&&d.centralize&&(this.pos.x=ig.system.width/2-this.size.x/2,console.log("centralize true ... centering branded logo ...")),_SETTINGS.Branding.Logo.LinkEnabled&&(this.link=_SETTINGS.Branding.Logo.Link,this.newWindow=_SETTINGS.Branding.Logo.NewWindow,this.clickableLayer=
new ClickableDivLayer(this));
else{
this.kill();
return
}this.div_layer_name=d.div_layer_name?d.div_layer_name:"branding-logo"
}
},show:function(){
var b=ig.domHandler.getElementById("#"+this.div_layer_name);
ig.domHandler.show(b)
},hide:function(){
var b=ig.domHandler.getElementById("#"+this.div_layer_name);
ig.domHandler.hide(b)
},clicked:function(){

},clicking:function(){

},released:function(){

}
})
});
ig.baked=!0;

ig.module("game.entities.branding-logo-placeholder").requires("impact.entity","game.entities.buttons.button-branding-logo").defines(function(){
EntityBrandingLogoPlaceholder=ig.Entity.extend({
gravityFactor:0,size:{
x:32,y:32
},_wmDrawBox:!0,_wmBoxColor:"rgba(0, 0, 255, 0.7)",init:function(b,c,d){
this.parent(b,c,d);
if(d)switch(console.log("settings found ... using that div layer name"),b=d.div_layer_name,console.log("settings.centralize:",d.centralize),d.centralize){
case "true":console.log("centralize true");

centralize=!0;
break;
case "false":console.log("centralize false");
centralize=!1;
break;
default:console.log("default ... centralize false"),centralize=!1
}else b="branding-logo",centralize=!1;
if("undefined"==typeof wm){
if(_SETTINGS.Branding.Logo.Enabled)try{
ig.game.spawnEntity(EntityButtonBrandingLogo,this.pos.x,this.pos.y,{
div_layer_name:b,centralize:centralize
})
}catch(e){
console.log(e)
}this.kill()
}
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-more-games").requires("game.entities.buttons.button","plugins.clickable-div-layer").defines(function(){
EntityButtonMoreGames=EntityButton.extend({
type:ig.Entity.TYPE.A,gravityFactor:0,logo:new ig.AnimationSheet("media/graphics/sprites/btn_more_games.png",64,66),size:{
x:64,y:66
},zIndex:750,clickableLayer:null,link:null,newWindow:!1,div_layer_name:"more-games",name:"moregames",init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.div_layer_name=d.div_layer_name?
d.div_layer_name:"more-games",_SETTINGS.MoreGames.Enabled?(this.anims.idle=new ig.Animation(this.logo,0,[0],!0),this.currentAnim=this.anims.idle,_SETTINGS.MoreGames.Link&&(this.link=_SETTINGS.MoreGames.Link),_SETTINGS.MoreGames.NewWindow&&(this.newWindow=_SETTINGS.MoreGames.NewWindow),this.clickableLayer=new ClickableDivLayer(this)):this.kill())
},show:function(){
var b=ig.domHandler.getElementById("#"+this.div_layer_name);
b&&ig.domHandler.show(b)
},hide:function(){
var b=ig.domHandler.getElementById("#"+
this.div_layer_name);
b&&ig.domHandler.hide(b)
},clicked:function(){

},clicking:function(){

},released:function(){

}
})
});
ig.baked=!0;

ig.module("game.entities.pointer").requires("impact.entity").defines(function(){
EntityPointer=ig.Entity.extend({
checkAgainst:ig.Entity.TYPE.BOTH,size:new Vector2(1,1),isFirstPressed:!1,isPressed:!1,isReleased:!1,isHovering:!1,hoveringItem:null,objectArray:[],clickedObjectList:[],ignorePause:!0,zIndex:5500,check:function(b){
this.objectArray.push(b)
},clickObject:function(b){
this.isFirstPressed&&"function"==typeof b.clicked&&(b.clicked(),this.addToClickedObjectList(b));
this.isPressed&&!this.isReleased&&
"function"==typeof b.clicking&&b.clicking();
this.isReleased&&"function"==typeof b.released&&(b.released(),this.removeFromClickedObjectList(b))
},refreshPos:function(){
this.pos=ig.game.io.getClickPos()
},update:function(){
this.parent();
this.refreshPos();
var b=null,c=-1;
for(a=this.objectArray.length-1;
-1<a;
a--)this.objectArray[a].zIndex>c&&(c=this.objectArray[a].zIndex,b=this.objectArray[a]);
if(null!=b)null!=this.hoveringItem?this.hoveringItem!=b&&("function"==typeof this.hoveringItem.leave&&this.hoveringItem.leave(),
"function"==typeof b.over&&b.over()):"function"==typeof b.over&&b.over(),this.hoveringItem=b,this.clickObject(b),this.objectArray=[];
else if(null!=this.hoveringItem&&"function"==typeof this.hoveringItem.leave&&(this.hoveringItem.leave(),this.hoveringItem=null),this.isReleased){
for(b=0;
b<this.clickedObjectList.length;
b++)c=this.clickedObjectList[b],"function"==typeof c.releasedOutside&&c.releasedOutside();
this.clickedObjectList=[]
}this.isFirstPressed=ig.input.pressed("click");
this.isReleased=ig.input.released("click");

this.isPressed=ig.input.state("click")
},addToClickedObjectList:function(b){
this.clickedObjectList.push(b)
},removeFromClickedObjectList:function(b){
for(var c=[],d=0;
d<this.clickedObjectList.length;
d++){
var e=this.clickedObjectList[d];
e!=b&&c.push(e)
}this.clickedObjectList=c
}
})
});
ig.baked=!0;

ig.module("game.entities.pointer-selector").requires("game.entities.pointer").defines(function(){
EntityPointerSelector=EntityPointer.extend({
zIndex:1E3,_wmDrawBox:!0,_wmBoxColor:"rgba(0, 0, 255, 0.7)",size:{
x:20,y:20
},init:function(b,c,d){
this.parent(b,c,d)
}
})
});
ig.baked=!0;

ig.module("game.entities.select").requires("impact.entity").defines(function(){
EntitySelect=ig.Entity.extend({
type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,collides:ig.Entity.COLLIDES.NEVER,canSelect:!1,canSelectTimerDuration:0.35,zIndex:99999,isHovering:!1,isSelected:!1,init:function(b,c,d){
this.parent(b,c,d);
this.canSelectTimer=new ig.Timer(this.canSelectTimerDuration)
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==b)return!0;
return!1
},checkClickableLayer:function(b,
c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,e){
var f=ig.$new("div");
f.id=b;
document.body.appendChild(f);
$("#"+f.id).css("float","left");
$("#"+f.id).css("width",this.size.x*multiplier);
$("#"+f.id).css("height",this.size.y*multiplier);
$("#"+f.id).css("position","absolute");
var g=w/2-destW/2,l=h/
2-destH/2;
w==mobileWidth?($("#"+f.id).css("left",this.pos.x),$("#"+f.id).css("top",this.pos.y)):($("#"+f.id).css("left",g+this.pos.x*multiplier),$("#"+f.id).css("top",l+this.pos.y*multiplier));
e?$("#"+f.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+f.id).html("<a href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>");
dynamicClickableEntityDivs[b]={

};
dynamicClickableEntityDivs[b].width=$("#"+f.id).width();
dynamicClickableEntityDivs[b].height=
$("#"+f.id).height();
dynamicClickableEntityDivs[b].entity_pos_x=this.pos.x;
dynamicClickableEntityDivs[b].entity_pos_y=this.pos.y
},hovered:function(){
this.isHovering=!0;
this.dehoverOthers()
},dehoverOthers:function(){
var b=ig.game.getEntitiesByType(EntitySelect);
for(i=0;
i<b.length;
i++)b[i]!=this&&(b[i].isHovering=!1)
},deselectOthers:function(){
var b=ig.game.getEntitiesByType(EntitySelect);
for(i=0;
i<b.length;
i++)b[i]!=this&&(b[i].isSelected=!1)
},update:function(){
this.parent();
this.canSelectTimer&&0<
this.canSelectTimer.delta()&&(this.canSelect=!0,this.canSelectTimer=null)
}
})
});
ig.baked=!0;

ig.module("game.entities.marketjs-splash").requires("impact.entity").defines(function(){
EntityMarketJSSplash=ig.Entity.extend({
logoImage:new ig.Image("media/graphics/splash/marketjs/logo.png"),letterImage:new ig.Image("media/graphics/splash/marketjs/letter-m.png"),brandingText:new ig.Image("media/graphics/splash/marketjs/branding-text.png"),scale:{
x:1,y:1
},init:function(){
if(_SETTINGS.DeveloperBranding.Splash.Enabled){
this.updateScale();
this.originX=0;
this.logo={
scale:0.02,alpha:0,x:-this.logoImage.width/
2,y:-this.logoImage.height/2
};
var b=this.tween({
logo:{
scale:1,alpha:1
}
},0.42,{
easing:ig.Tween.Easing.Back.EaseOut,onComplete:function(){
ig.soundHandler.sfxPlayer.play("logosplash1")
}
});
this.letterM={
scale:0.02,alpha:0,x:-this.letterImage.width/2,y:-this.letterImage.height/2-10
};
var c=this.tween({
letterM:{
scale:1,alpha:1
}
},0.42,{
easing:ig.Tween.Easing.Back.EaseOut,onComplete:function(){
ig.soundHandler.sfxPlayer.play("logosplash2")
}
});
this.text={
alpha:1,x:-this.brandingText.width/2,y:-this.brandingText.height/
2,coverW:2*this.brandingText.width,coverH:2*this.brandingText.height
};
this.text.originX=-this.brandingText.width/2-270;
this.text.cx=-this.text.coverW-260;
this.text.cy=-this.brandingText.height;
var d=this.tween({
originX:-450,logo:{
scale:0.82
},letterM:{
scale:0.82
},text:{
originX:150
}
},0.8,{
delay:0.45,easing:ig.Tween.Easing.Back.EaseOut
}),e=this.tween({
logo:{
alpha:0
},letterM:{
alpha:0
},text:{
alpha:0
}
},0.9,{
delay:0.9,onComplete:function(){
this.goToMenu()
}.bind(this)
});
b.chain(c);
c.chain(d);
d.chain(e);
b.start();

ig.soundHandler.sfxPlayer.play("logosplash1")
}else this.goToMenu()
},goToMenu:function(){
ig.soundHandler.sfxPlayer.soundList.logosplash1.mute(!0);
ig.soundHandler.sfxPlayer.soundList.logosplash2.mute(!0);
ig.soundHandler.bgmPlayer.play("background");
ig.game.director.nextLevel();
this.kill()
},update:function(){
if(0<this.tweens.length){
for(var b=[],c=0;
c<this.tweens.length;
c++)this.tweens[c].update(),this.tweens[c].complete||b.push(this.tweens[c]);
this.tweens=b
}this.updateScale()
},draw:function(){
var b=
ig.system.context;
b.fillStyle="#FFF";
b.fillRect(0,0,ig.system.width,ig.system.height);
b.save();
b.translate(ig.system.width/2,ig.system.height/2);
b.scale(this.scale.x,this.scale.y);
b.imageSmoothingEnabled=!0;
b.globalAlpha=this.text.alpha;
this.brandingText.draw(this.text.originX+this.text.x,this.text.y);
b.globalAlpha=1;
b.fillRect(this.text.cx,this.text.cy,this.originX-this.text.cx,this.text.coverH);
b.save();
b.globalAlpha=this.logo.alpha;
b.scale(this.logo.scale,this.logo.scale);
this.logoImage.draw(this.originX+
this.logo.x,this.logo.y);
b.restore();
b.save();
b.globalAlpha=this.letterM.alpha;
b.scale(this.letterM.scale,this.letterM.scale);
this.letterImage.draw(this.originX+this.letterM.x,this.letterM.y);
b.restore();
b.restore()
},updateScale:function(){
if(!this.skipUpdateScale){
var b=window.innerWidth/window.innerHeight,c=ig.system.height/1280,d=ig.system.width/1280;
if(ig.responsive)this.scale.x=this.scale.y=1<b?c:d;
else if(ig.ua.mobile&&!ig.sizeHandler.disableStretchToFitOnMobileFlag){
var e=ig.system.width/ig.system.height;

1<b?(this.scale.x=e/b*c,this.scale.y=c):(this.scale.x=d,this.scale.y=b/e*d)
}else this.skipUpdateScale=!0,d=ig.system.width/1080,this.scale.x=this.scale.y=c<d?c:d;
1<this.scale.x&&(this.scale.x=1);
1<this.scale.y&&(this.scale.y=1)
}
}
})
});
ig.baked=!0;
ig.module("game.levels.opening").requires("impact.image","game.entities.marketjs-splash").defines(function(){
LevelOpening={
entities:[{
type:"EntityMarketJSSplash",x:0,y:0
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.addon.custom-pointer").requires("game.entities.pointer-selector").defines(function(){
EntityCustomPointer=EntityPointerSelector.extend({
name:"Pointer",alive:!0,exists:!0,visible:!0,size:{
x:1,y:1
},check:function(b){
b.exists&&b.inputEnabled&&ig.game.checkVisibility(b)&&!(1>b.size.x||1>b.size.y)&&b.alive&&this.objectArray.push(b)
},kill:function(){
this.parent();
this.exists=!1
},update:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.addon.page-controller").requires("game.entities.addon.group","game.entities.addon.custom-pointer").defines(function(){
EntityPageController=EntityGroup.extend({
name:"Controller",localState:{

},isReady:!1,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(ig.Tweener.clearTweens(),ig.game.tweens.removeAll(),this.gw=ig.game.gw,this.gh=ig.game.gh,this.centerX=ig.game.centerX,this.centerY=ig.game.centerY,this.timeEvent=new ig.TimeEvent,ig.game.addOnReady=!0,ig.game.groups=[],
this.gBG=ig.game.addGroup(0,0),this.gCont=ig.game.addGroup(0,0),this.gFront=ig.game.addGroup(0,0),this.gPointer=ig.game.addGroup(0,0),ig.game.groups.push(this.gBG),ig.game.groups.push(this.gCont),ig.game.groups.push(this.gFront),ig.game.groups.push(this.gPointer),ig.game.checkZIndexGroups(),this.gPointer.add(this),this.curtainBg=ig.CallAsset.addSprite(this.centerX,this.centerY,"grey-bg"),this.curtainBg.anchor.setTo(0.5),this.curtainBg.inputEnabled=!0,this.curtainBg.alpha=0,this.gPointer.add(this.curtainBg),
ig.game.controller=this,ig.game.pointer=ig.game.spawnEntity(EntityCustomPointer,ig.system.width/2,ig.system.height/2),this.gPointer.add(ig.game.pointer),ig.game.fps&&(this.showFps=ig.game.addText(this.gw-10,10,"",30,fonts.font5),this.showFps.anchor.setTo(1,0),this.showFps.align="right",this.showFps.fill="white",this.gPointer.add(this.showFps)))
},createFSBtn:function(){
this.fsBtn=ig.game.spawnEntity(ig.FullscreenButton,10,10,{
enterImage:new ig.Image("media/graphics/misc/enter-fullscreen-transparent.png"),
exitImage:new ig.Image("media/graphics/misc/exit-fullscreen-transparent.png")
})
},createSenteceTxt:function(b){
b=b.split(" ");
for(var c=[],d=0;
d<b.length;
d++){
var e=b[d],e=[e[0],e.slice(1)];
c.push(e)
}return c
},groupTxts:function(b,c,d){
for(var e=ig.game.addGroup(0,0),f=[],g=0;
g<b.length;
g++){
for(var l=0;
l<b[g].length;
l++){
var p=c[l],j=ig.game.addText(0,0,b[g][l],p,fonts.font5);
j.anchor.setTo(0,1);
j.fill=d;
e.add(j);
if(0<f.length){
var n=f[f.length-1];
j.x=n.x+n.size.x
}f.push(j)
}1<b.length&&(j=ig.game.addText(0,
0," ",p,fonts.font1),j.anchor.setTo(0,1),j.fill=d,e.add(j),n=f[f.length-1],j.x=n.x+n.size.x,f.push(j))
}return e
},createGreyBg:function(){
this.greyBg=ig.CallAsset.addSprite(this.centerX,this.centerY,"grey-bg");
this.greyBg.anchor.setTo(0.5);
this.greyBg.inputEnabled=!0;
this.greyBg.visible=!1;
this.greyBg.alpha=0;
this.gFront.add(this.greyBg)
},update:function(){
this.parent();
ig.game.fps&&this.showFps.setText(ig.game.fps+" FPS");
this.timeEvent.update();
this.isReady||(this.isReady=!0,this.curtainBg&&(this.curtainBg.visible=
!1),ig.game.transition&&ig.game.transition.open());
this.fsBtn&&this.fsBtn.update()
},draw:function(){
this.parent();
this.fsBtn&&this.fsBtn.draw()
},kill:function(){
this.exists=ig.game.addOnReady=!1;
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.objects.pause-screen").requires("game.entities.addon.group","game.entities.objects.sound-btn").defines(function(){
EntityPauseScreen=EntityGroup.extend({
isShowing:!1,pauseMode:!1,init:function(b,c,d){
this.parent(b,c,d);
this.create();
this.anchor.setTo(0.5)
},draw:function(){
var b=ig.system.context;
b.save();
b.drawImage(this.bgImage.data,0,0,ig.system.width,ig.system.height);
b.restore();
this.parent()
},add:function(b){
this.parent(b);
b.isResponsive=this.isResponsive
},create:function(){
var b=
ig.responsive.toAnchor(0,0,"center");
this.bgImage=ig.CallAsset.addImage(b.x,b.y,"bg-en");
this.bgImage.anchor.setTo(1,0.65);
this.bgImage.isResponsive=!1;
this.popup=ig.CallAsset.addImage(0,ig.system.height/2,"popup");
this.popup.anchor.setTo(0.5);
this.popup.scale.setTo(0.75);
this.add(this.popup);
this.titleTxt=this.pauseMode?ig.game.addText(0,150,"PAUSED",80,fonts.font6):ig.game.addText(0,150,"SETTINGS",80,fonts.font6);
this.titleTxt.anchor.setTo(0.5);
this.titleTxt.fill="#424242";
this.add(this.titleTxt);

this.titleTxt.updateText();
this.createMusicSetting(50);
this.createSoundSetting(50);
this.createResumeBtn(50);
this.createHomeBtn();
this.pauseMode||(this.resumeBtn.kill(),this.homeBtn.x=0.5);
this.y-=0.5*this.size.y;
this.alpha=0;
this.ghostMode()
},createMusicSetting:function(){
this.musicBtn=ig.CallAsset.addFrame(0,ig.system.height/2+50,"ingame/ui/btn-bgm-off",{
mode:"music"
},EntitySoundBtn);
this.musicBtn.anchor.setTo(0.5);
this.musicBtn.scale.setTo(0.85);
this.add(this.musicBtn)
},createSoundSetting:function(){
this.soundBtn=
ig.CallAsset.addFrame(this.musicBtn.x,ig.system.height/2-80,"ingame/ui/btn-sfx-off",{
mode:"sound"
},EntitySoundBtn);
this.soundBtn.anchor.setTo(0.5);
this.soundBtn.scale.setTo(0.85);
this.add(this.soundBtn)
},createHomeBtn:function(){
this.homeBtn=ig.CallAsset.addFrame(this.resumeBtn.x-1.2*this.resumeBtn.size.x,ig.system.height/2+200,"ingame/ui/btn-home",{

},EntityClickBtn);
this.homeBtn.onStartClick.add(function(){
curState().curtainBg.visible=!0
},this);
this.homeBtn.onClick.add(function(){
ig.game.changePage(LevelMainmenu)
},
this);
this.add(this.homeBtn)
},createResumeBtn:function(){
this.resumeBtn=ig.CallAsset.addFrame(0,ig.system.height/2+200,"ingame/ui/btn-resume",{

},EntityClickBtn);
this.resumeBtn.x+=0.6*this.resumeBtn.size.x;
this.resumeBtn.onStartClick.add(function(){
curState().curtainBg.visible=!0
},this);
this.resumeBtn.onClick.add(this.hide,this);
this.add(this.resumeBtn)
},show:function(){
this.isShowing=!0;
this.tweenPause(!0)
},hide:function(){
this.tweenPause(!1)
},tweenPause:function(b){
var c=curState().gCont;
curState().curtainBg.visible=
!0;
var d=0,e=1,f=function(){
this.gCont.ghostMode()
}.bind(curState()),g=function(){
curState().curtainBg.visible=!1
}.bind(this);
b?this.revive():(d=1,e=0,c.revive(),f=function(){
this.curtainBg.visible=!1
}.bind(curState()),g=function(){
this.ghostMode();
this.isShowing=!1;
this.pauseMode?curState().gamePaused=!1:curState().moreBtn.show()
}.bind(this));
(new ig.TweenDef(c)).to({
alpha:d
},150).onComplete(f).start();
(new ig.TweenDef(this)).to({
alpha:e
},150).onComplete(g).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.controllers.mainmenu-ctrl").requires("game.entities.addon.page-controller","game.entities.objects.pause-screen").defines(function(){
EntityMainmenuCtrl=EntityPageController.extend({
isPageReady:!1,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||this.create();
ig.loader._drawStatus=0
},create:function(){
ig.soundHandler.bgmPlayer.bgmPlaying||(this.bgmVolume=ig.soundHandler.bgmPlayer._volume,this.bgmVolume<ig.game.sessionData.music&&(new ig.TweenDef(this)).to({
bgmVolume:ig.game.sessionData.music
},
1E3).onUpdate(function(){
ig.soundHandler.bgmPlayer.volume(this.bgmVolume)
}.bind(this)).start(),ig.soundHandler.bgmPlayer.play(ig.soundHandler.bgmPlayer.soundList.background));
this.bgImage=ig.CallAsset.addImage(this.centerX,this.centerY,"bgmain2");
this.bgImage.anchor.setTo(0.5);
this.bgImage.scale.setTo(1.5);
this.gCont.add(this.bgImage);
this.titleImg=ig.CallAsset.addImage(this.centerX,0.13*this.gh,"title-en");
this.titleImg.anchor.setTo(0.5);
this.titleImg.scale.setTo(0.75);
this.titleImg.y+=0.5*this.titleImg.size.y;

this.titleImg.alpha=0;
this.gCont.add(this.titleImg);
this.playBtn=ig.CallAsset.addFrame(this.centerX,this.titleImg.y+0.5*this.titleImg.size.y+50,"ingame/ui/btn-play",{

},EntityClickBtn);
this.playBtn.y+=0.5*this.playBtn.size.y;
this.playBtn.onStartClick.add(function(){
this.curtainBg.visible=!0;
this.moreBtn.hide()
},this);
this.playBtn.onClick.add(function(){
ig.game.changePage(LevelGameplay)
},this);
this.gCont.add(this.playBtn);
this.moreBtn=ig.CallAsset.addFrame(this.playBtn.x-0.5*this.playBtn.size.x,this.playBtn.y,
"ingame/ui/btn-moregames",{

},EntityClickBtn);
this.moreBtn.x-=0.5*this.moreBtn.size.x+50;
this.moreBtn.moreGames();
this.gCont.add(this.moreBtn);
this.settingBtn=ig.CallAsset.addFrame(this.playBtn.x+0.5*this.playBtn.size.x,this.playBtn.y,"ingame/ui/settings",{

},EntityClickBtn);
this.settingBtn.x+=0.5*this.settingBtn.size.x+50;
this.settingBtn.onStartClick.add(function(){
this.curtainBg.visible=!0;
this.moreBtn.hide()
},this);
this.gCont.add(this.settingBtn);
this.gSettings=ig.game.addGroup(this.centerX,this.centerY,
{

},EntityPauseScreen);
this.gFront.add(this.gSettings);
this.settingBtn.onClick.add(this.gSettings.show,this.gSettings);
this.createFSBtn(10,10);
this.preparePage()
},preparePage:function(){
this.oriTitlePos={
x:this.titleImg.x,y:this.titleImg.y
};
this.titleImg.y=0.6*-this.titleImg.size.y;
this.playBtn.scale.setTo(0);
this.playBtn.inputEnabled=!1;
this.settingBtn.scale.setTo(0);
this.settingBtn.inputEnabled=!1;
_SETTINGS.MoreGames.Enabled&&(this.moreBtn.scale.setTo(0),this.moreBtn.hide())
},hideDictionary:function(){
this.gCont.revive();

(new ig.TweenDef(this.gCont)).to({
alpha:1
},300).onComplete(function(){
this.fsBtn.show();
this.moreBtn.show()
}.bind(this)).start()
},pageReady:function(){
var b=(new ig.TweenDef(this.titleImg)).to({
y:this.oriTitlePos.y
},500);
(new ig.TweenDef(this.titleImg)).to({
y:this.oriTitlePos.y+50,alpha:1
},500).chain(b).start();
b=[this.playBtn,this.settingBtn];
_SETTINGS.MoreGames.Enabled&&b.push(this.moreBtn);
for(var c=0;
c<b.length;
c++){
var d=b[c],e=(new ig.TweenDef(d.scale)).to({
x:1,y:1
},250),f=500*(1+c);
(new ig.TweenDef(d.scale)).to({
x:1.2,
y:1.2
},250).delay(f).chain(e).start()
}this.timeEvent.add(f/1E3,function(){
this.playBtn.inputEnabled=!0;
this.settingBtn.inputEnabled=!0;
this.moreBtn.show()
},this)
},update:function(){
this.parent();
ig.QorryExt.scaleBackgroundImage(this.bgImage);
ig.game.transition?!ig.game.transition.isClosed&&!ig.game.transition.isRunning&&!this.isPageReady&&(this.isPageReady=!0,this.pageReady()):this.isPageReady||(this.isPageReady=!0,this.pageReady())
}
})
});
ig.baked=!0;

ig.module("game.levels.mainmenu").requires("impact.image","game.entities.controllers.mainmenu-ctrl").defines(function(){
LevelMainmenu={
entities:[{
type:"EntityMainmenuCtrl",x:920,y:184
}],layer:[]
};
LevelMainmenuResources=[]
});
ig.baked=!0;

ig.module("game.entities.objects.ice-particle").requires("impact.entity").defines(function(){
IceParticle=ig.Entity.extend({
particles:[],pool:[],showAt:function(b,c){
var d;
0<this.pool.length?d=this.pool.pop():(d=ig.game.spawnEntity(EntityIces),d.control=this,this.particles.push(d));
d.showAt(b,c)
},update:function(){
this.particles.forEach(function(b){
b.update()
})
},draw:function(){
this.particles.forEach(function(b){
b.draw()
})
}
});
EntityIces=ig.Entity.extend({
image:new ig.Image("media/graphics/sprites/ingame/ui/ice-particle.png"),
num:20,gravity:0.5,hidden:!0,init:function(){
this.particles=[];
for(var b=this.num;
0<b;
b--)this.particles.push({
x:0,y:0,vx:0,vy:0,angle:0,rotSpeed:0.01
});
this.offset={
x:-this.image.width/2,y:-this.image.height/2
};
this.lifeTimer=new ig.Timer(1.5)
},showAt:function(b,c){
this.hidden=!1;
this.particles.forEach(function(d){
d.x=b;
d.y=c;
d.vx=this.iBetween(-4,4);
d.vy=this.iBetween(-7,-15);
d.scale=this.rBetween(0.3,1);
d.rotSpeed=this.rBetween(0.08,0.28);
0.5>Math.random()&&(d.rotSpeed=-d.rotSpeed)
}.bind(this));

this.lifeTimer.reset()
},rBetween:function(b,c){
return b+Math.random()*(c-b)
},iBetween:function(b,c){
return b+Math.floor(Math.random()*(c-b+1))
},update:function(){
this.hidden||(this.particles.forEach(function(b){
b.x+=b.vx;
b.vy+=this.gravity;
b.y+=b.vy;
b.angle+=b.rotSpeed
}.bind(this)),0<this.lifeTimer.delta()&&(this.hidden=!0,this.control.pool.push(this)))
},draw:function(){
if(!this.hidden){
var b=ig.system.context;
this.particles.forEach(function(c){
b.save();
b.translate(c.x+this.offset.x,c.y+this.offset.y);

b.scale(c.scale,c.scale);
b.rotate(c.angle);
this.image.draw(this.offset.x,this.offset.y);
b.restore()
}.bind(this))
}
}
})
});
ig.baked=!0;

ig.module("game.entities.objects.rounded-box").requires("game.entities.addon.manual-draw-entity").defines(function(){
EntityRoundedBox=EntityManualDrawEntity.extend({
lineWidth:10,init:function(b,c,d){
this.parent(b,c,d);
this.defaultStroke="#2d2d2d";
this.defaultFill="white";
this.strokeFill=this.defaultStroke;
this.fillColor=this.defaultFill
},setShape:function(){
this.size.x=this.width;
this.size.y=this.height
},drawShape:function(){
var b=ig.system.context,c=ig.game.math.angleBetween(this.halfCircleR,0,0,
this.height/2),d=ig.game.math.angleBetween(this.width-this.halfCircleR,0,this.width,this.height/2),e=ig.game.math.angleBetween(this.width-this.halfCircleR,this.height,this.width,this.height/2),f=ig.game.math.angleBetween(this.halfCircleR,this.height,0,this.height/2),g=this.halfCircleR+Math.cos(c)*this.radius,c=Math.sin(c)*this.radius,l=this.width-this.halfCircleR+Math.cos(d)*this.radius,d=Math.sin(d)*this.radius,p=this.width-this.halfCircleR+Math.cos(e)*this.radius,e=this.height+Math.sin(e)*this.radius,
j=this.halfCircleR+Math.cos(f)*this.radius,f=this.height+Math.sin(f)*this.radius;
b.beginPath();
b.moveTo(this.radius+this.halfCircleR,0);
b.lineTo(this.width-this.halfCircleR-this.radius,0);
b.quadraticCurveTo(this.width-this.halfCircleR,0,l,d);
b.quadraticCurveTo(this.width,this.height/2,p,e);
b.quadraticCurveTo(this.width-this.halfCircleR,this.height,this.width-this.halfCircleR-this.radius,this.height);
b.lineTo(this.radius+this.halfCircleR,this.height);
b.quadraticCurveTo(this.halfCircleR,this.height,
j,f);
b.quadraticCurveTo(0,this.height/2,g,c);
b.quadraticCurveTo(this.halfCircleR,0,this.halfCircleR+this.radius,0);
b.closePath();
b.strokeStyle=this.strokeFill;
b.lineWidth=this.lineWidth;
b.stroke();
b.fillStyle=this.fillColor;
b.fill()
}
})
});
ig.baked=!0;

ig.module("game.entities.objects.basket").requires("game.entities.addon.sprite","game.entities.objects.ice-particle","game.entities.objects.rounded-box").defines(function(){
EntityBasket=EntitySprite.extend({
name:"basket",speed:7,floatingWords:[],gameCtrl:null,numNu:0,init:function(b,c,d){
this.parent(b,c,d);
ig.basket=this;
ig.input.bind(ig.KEY.LEFT_ARROW,"left");
ig.input.bind(ig.KEY.RIGHT_ARROW,"right");
this.isResponsive=!1;
this.gameCtrl=ig.game.controller;
this.iceParticle=ig.game.spawnEntity(IceParticle)
},
clicked:function(){
this.parent();
this.offsetX=ig.game.pointer.pos.x-this.x;
curState().gTutor.isActive&&0==curState().gTutor.tutorId&&curState().gTutor.endTutor()
},scanArea:function(){
var b=curState().basket.getBounds(),c=0.75*b.width;
return ig.game.geom.rectangle(b.centerX-0.5*c+15,b.y+20,c,30)
},checkBorder:function(){
var b=this.x-0.3*this.size.x;
this.x+0.3*this.size.x>ig.system.width&&(this.x=ig.system.width-0.3*this.size.x);
0>b&&(this.x=0.3*this.size.x)
},checkGift:function(b){
var c=0,d=b.isPositive;

d?(c=ig.GameData.correctScore,this.numNu+=c,curState().correctGift++,b=curState().targets.indexOf(b.idx),b=curState().targetBox.targets[b],b.catched++,b.showGot.setText(b.catched),this.iceParticle.showAt(this.pos.x+150,this.pos.y+80)):(c=ig.GameData.wrongScore,curState().wrongGift++);
ig.game.writeThousands(100);
curState().showScore.setText(this.numNu);
this.createFloatingWord(c,d)
},createFloatingWord:function(b,c){
var d="+ "+b,e="#000000";
c||(d="- "+Math.abs(b),e="#FF0000");
d=ig.game.addText(this.x+
this.width*(1-this.anchor.x),this.y-this.size.y-10,d,80,fonts.font5);
d.anchor.setTo(this.anchor.x-0.4,this.anchor.y);
d.fill=e;
d.setScale(0,0);
d.visible=!1;
d.isResponsive=!1;
this.groupParent.add(d);
d.updateText();
d.x=ig.game.rnd.realInRange(this.x-0.3*this.size.x,this.x+0.3*this.size.x-d.width);
e=0;
e=280*this.floatingWords.length;
this.floatingWords.push(d);
var f=(new ig.TweenDef(d)).to({
y:d.y-20,alpha:0
},420).onComplete(function(){
this.kill()
}.bind(d)),f=(new ig.TweenDef(d.scale)).to({
x:1,y:1
},280).onComplete(function(){
var b=
curState().basket.floatingWords,c=b.indexOf(this);
b.splice(c,1)
}.bind(d)).chain(f);
(new ig.TweenDef(d.scale)).to({
x:1.2,y:1.2
},280).delay(e).chain(f).onStart(function(){
this.visible=!0
}.bind(d)).start()
},update:function(){
this.parent();
this.iceParticle.update();
this.y=0.98*ig.system.height;
!curState().gamePaused&&!curState().gameOver&&(this.isClicked?this.x=ig.game.pointer.pos.x-this.offsetX:curState().gTutor.isActive?0==curState().gTutor.tutorId&&(this.x=ig.system.width/2):curState().gameStart||
(this.x=ig.system.width/2),this.checkBorder())
},draw:function(){
this.parent();
this.iceParticle.draw()
}
})
});
ig.baked=!0;

ig.module("game.entities.objects.bubble").requires("game.entities.addon.sprite").defines(function(){
EntityBubble=EntitySprite.extend({
idx:1,wordIdx:0,isPositive:!0,isCatched:!1,isInBasket:!1,toBasketSpeed:8,isActive:!1,timerSpeed:1/60,init:function(b,c,d){
this.parent(b,c,d);
this.addTime=0;
this.minSpeed=3;
this.maxSpeed=5;
15<curState().countBubble&&(this.minSpeed=4,this.maxSpeed=6);
this.speed=ig.game.rnd.realInRange(this.minSpeed,this.maxSpeed).toFixed(2);
this.speed=parseFloat(this.speed);
this.isResponsive=
!1
},checkBasket:function(){
if(!this.isCatched&&this.isActive){
var b=curState().basket.scanArea();
ig.game.math.rectContains(b,this.x,this.y+-0.1*this.size.y)&&(this.isCatched=!0,csound.sfxPlay("ice"),curState().basket.checkGift(this),(new ig.TweenDef(this.scale)).to({
x:0,y:0
},200).onComplete(function(){
this.kill()
}.bind(this)).start())
}
},kill:function(){
this.parent();
var b=curState().bubbles.indexOf(this);
curState().bubbles.splice(b,1)
},checkBorder:function(){
var b=this.x-0.5*this.size.x;
this.x+0.5*
this.size.x>ig.system.width&&(this.x=ig.system.width-0.5*this.size.x);
0>b&&(this.x=0.5*this.size.x)
},update:function(){
this.parent();
if(curState().gameStart&&!curState().gamePaused&&!curState().gameOver){
this.checkBasket();
this.addTime+=ig.system.tick;
if(this.isCatched){
if(!this.isInBasket){
var b=curState().basket,c=b.x,b=b.y-0.5*b.size.y;
ig.game.math.distance(this.x,this.y,c,b)>this.toBasketSpeed?this.addTime>=this.timerSpeed&&(c=ig.game.math.angleBetween(this.x,this.y,c,b),this.x+=Math.cos(c)*this.toBasketSpeed,
this.y+=Math.sin(c)*this.toBasketSpeed):this.isInBasket=!0
}
}else this.addTime>=this.timerSpeed&&(this.y+=this.speed),0==this.y&&(this.y=0.1),c=this.y-this.size.y*this.anchor.y,!this.isActive&&0<c&&(this.isActive=!0),this.y>ig.system.height+this.size.y*this.anchor.y&&this.kill();
this.addTime>=this.timerSpeed&&(this.addTime-=this.timerSpeed);
this.checkBorder()
}
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.objects.target-box-results").requires("game.entities.addon.group").defines(function(){
EntityTargetBoxResults=EntityGroup.extend({
init:function(b,c,d){
this.parent(b,c,d);
this.create()
},add:function(b){
this.parent(b);
b.isResponsive=this.isResponsive
},create:function(){
this.createBg();
this.targets=[];
for(var b=0;
b<curState().targets.length;
b++){
var c=curState().targets[b],c=ig.CallAsset.addFrame(40,0,"ingame/ui/gift 0"+c,{
idx:c
});
c.anchor.setTo(0.5);
this.add(c);
c.scale.setTo(2.5*
(this.bg.height/c.height));
if(0<b){
var d=this.targets[b-1];
c.x=d.x+d.width*d.scale.x/2+c.width/2+40
}this.targets.push(c);
gotBg=this.circleOutline2(c,60);
d=ig.game.addText(0.5,2,"0",40,fonts.font5);
d.anchor.setTo(0.5);
d.align="center";
d.fill="#424242";
d.isResponsive=gotBg.isResponsive;
d.width=50;
gotBg.addChild(d);
c.showGot=d;
c.catched=0
}b=this.targets[0];
this.bg.width=c.x+c.width*c.scale.x-b.x+2*b.x;
this.width=this.bg.width
},circleOutline:function(b){
var c=ig.game.spawnEntity(EntityManualDrawEntity,
gift.x,gift.y+0.65*gift.height*gift.scale.y+5,{
fillColor:"#2c935b"
});
c.anchor.setTo(0.5,1);
c.setShape=function(b,c){
this.width=b;
this.height=c;
this.size.x=this.width;
this.size.y=this.height;
this.img=ig.loader.resources[7]
}.bind(c);
c.setShape(b,b);
c.drawShape=function(){
var b=ig.game.geom.circle(this.img.width/2-10,22,this.width+20-2);
ig.game.geomDebug.circle(b,"white",1);
this.img.draw((this.width-this.img.width)/2,0)
}.bind(c);
c.y-=c.height/2;
c.setScale(0.75);
this.add(c);
return c
},circleOutline2:function(b,
c){
var d=ig.game.spawnEntity(EntityManualDrawEntity,b.x,b.y+15+0.6*b.height*b.scale.y+5);
d.setShape=function(b){
this.height=this.width=b;
this.size.x=this.width;
this.size.y=this.height;
this.radius=b/2;
this.strokeSettings={
fill:"white",lineWidth:5
}
}.bind(d);
d.setShape(c);
d.drawShape=function(){
var b=ig.game.geom.circle(this.radius,this.radius,this.width);
ig.game.geomDebug.circle(b,"transparent",1,this.strokeSettings)
}.bind(d);
d.anchor.setTo(0.5);
this.add(d);
return d
},createBg:function(){
this.bg=ig.game.spawnEntity(EntityManualDrawEntity,
0,0,{
fillColor:curState().scoreBg.fillColor
});
this.bg.setShape=function(){
var b=curState().scoreBg;
this.width=ig.loader.resources[6].width;
this.height=1.25*b.height;
this.size.x=this.width;
this.size.y=this.height;
this.radius=b.radius;
this.tipRad=b.tipRad;
this.strokeSettings=null
}.bind(this.bg);
this.bg.setShape();
this.bg.drawShape=function(){

}.bind(this.bg);
this.bg.anchor.setTo(0.5);
this.add(this.bg)
}
})
});
ig.baked=!0;

ig.module("game.entities.objects.end-screen").requires("game.entities.addon.group","game.entities.objects.target-box-results").defines(function(){
EntityEndScreen=EntityGroup.extend({
init:function(b,c,d){
this.parent(b,c,d);
this.create()
},update:function(){
ig.QorryExt.scaleBackgroundImage(this.bgImage);
this.parent()
},updatePos:function(){
this.bgContentPanel.y=0.35*ig.responsive.height;
this.homeBtn.y=this.bgContentPanel.y+0.95*this.bgContentPanel.height
},add:function(b){
this.parent(b);
b.isResponsive=
this.isResponsive
},create:function(){
this.createBackground();
this.createTitle();
this.createTargetBox();
this.createScore(30);
this.createHome();
this.alpha=0;
this.ghostMode()
},pad:function(b){
return("0000"+b).slice(-4)
},createBackground:function(){
this.bgImage=ig.CallAsset.addImage(this.centerX,this.centerY,"bg-en");
this.bgImage.anchor.setTo(0.5);
ig.ua.mobile&&this.bgImage.scale.setTo(1.5);
this.add(this.bgImage);
tmpY=ig.responsive.height*(ig.system.width>ig.system.height?0.4:0.2);
this.bgContentPanel=
ig.CallAsset.addImage(0,tmpY-50,"popup");
this.bgContentPanel.scale.setTo(0.8);
this.bgContentPanel.anchor.setTo(0.5);
this.add(this.bgContentPanel)
},createTargetBox:function(){
this.targetBox=ig.ua.mobile?ig.game.spawnEntity(EntityTargetBoxResults,15,30):ig.game.spawnEntity(EntityTargetBoxResults,15,0);
this.targetBox.x-=0.5*(this.targetBox.bg.width*this.targetBox.scale.x/2);
this.targetBox.y+=this.bgContentPanel.y/1.5;
this.targetBox.scale.setTo(0.6);
this.targetBox.anchor.setTo(0.3);
this.targetBox.bg.fillColor=
"black";
this.add(this.targetBox)
},createTitle:function(){
this.titleTxt=ig.game.addText(0,50,"GAME OVER",80,fonts.font6);
this.titleTxt.anchor.setTo(0.5,1);
this.titleTxt.fill="#424242";
this.add(this.titleTxt);
this.titleTxt.updateText()
},createHome:function(){
this.homeBtn=ig.CallAsset.addFrame(0,this.bgContentPanel.y+0.3*this.bgContentPanel.height,"ingame/ui/btn-home",{

},EntityClickBtn);
this.homeBtn.onStartClick.add(function(){
curState().curtainBg.visible=!0
},this);
this.homeBtn.onClick.add(function(){
ig.game.changePage(LevelMainmenu)
},
this);
this.add(this.homeBtn)
},createScore:function(b){
this.scoreTxt=ig.game.addText(0.2*-this.targetBox.bg.width*this.targetBox.scale.x,this.targetBox.y+(1.75*this.targetBox.bg.height*this.targetBox.scale.y+b),_STRINGS.Game.score,30,fonts.font5,{
fill:"white"
});
this.add(this.scoreTxt);
this.showScore=ig.game.addText(0.24*this.targetBox.bg.width*this.targetBox.scale.x,this.scoreTxt.y,this.pad(curState().score),this.scoreTxt.fontSize,fonts.font5,{
fill:"white"
});
this.showScore.anchor.setTo(1,0);
this.add(this.showScore);

this.highscoreTxt=ig.game.addText(this.scoreTxt.x-48,this.scoreTxt.y+this.scoreTxt.fontSize+10,_STRINGS.Game.highscore,this.scoreTxt.fontSize,fonts.font5,{
fill:"white"
});
this.add(this.highscoreTxt);
this.showHighscore=ig.game.addText(this.showScore.x,this.highscoreTxt.y,this.pad(ig.game.sessionData.bestScore),this.showScore.fontSize,fonts.font5,{
fill:"white"
});
this.showHighscore.anchor.setTo(1,0);
this.add(this.showHighscore)
},show:function(){
this.targetBox.bg.strokeSettings={
lineWidth:5,fill:"#2c935b"
};

this.targetBox.bg.fillColor="white";
for(var b=0;
b<this.targetBox.targets.length;
b++){
var c=this.targetBox.targets[b],d=curState().targetBox.targets[b];
c.showGot.setText(d.catched)
}ig.basket.numNu>ig.game.sessionData.bestScore&&(ig.game.sessionData.bestScore=ig.basket.numNu,ig.game.save("bestScore",ig.game.sessionData.bestScore));
b=ig.game.writeThousands(ig.basket.numNu);
this.showScore.setText(b);
b=ig.game.writeThousands(ig.game.sessionData.bestScore);
this.showHighscore.setText(b);
this.y-=(this.homeBtn.y+
0.5*this.homeBtn.size.y)/2;
curState().curtainBg.visible=!0;
(new ig.TweenDef(this)).to({
alpha:1
},500).onComplete(function(){
curState().curtainBg.visible=!1
}.bind(this)).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.objects.tutorial-board").requires("game.entities.addon.group","game.entities.addon.manual-draw-entity").defines(function(){
EntityTutorialBoard=EntityGroup.extend({
tutorId:0,isActive:!1,im_tapAndDrag:new ig.Image("media/graphics/tutorial/bg-tap and drag.png"),im_begin:new ig.Image("media/graphics/tutorial/bg-begin-panel.png"),im_beginBtn:new ig.Image("media/graphics/tutorial/btn-begin.png"),init:function(b,c,d){
this.parent(b,c,d)
},startTutor:function(){
this.isActive=curState().basket.inputEnabled=
!0;
this.createBase();
this.setTutor()
},add:function(b){
this.parent(b);
b.isResponsive=this.isResponsive
},createBase:function(){
this.bg=ig.game.spawnEntity(EntityManualDrawEntity,0,0);
this.bg.sprite=this.im_tapAndDrag;
this.bg.setShape=function(b,c){
this.width=b;
this.height=c;
this.size.x=this.width;
this.size.y=this.height;
this.radius=10;
this.fillColor="#2c935b"
}.bind(this.bg);
this.bg.drawShape=function(){
var b=ig.game.geom.roundRect(0,0,this.width,this.height,this.radius);
this.sprite.draw(b.x,b.y)
};
this.bg.anchor.setTo(0.5,
0);
this.add(this.bg);
this.showText=ig.game.addText(0,0,"",30,fonts.font5);
this.showText.anchor.setTo(0.5,0);
this.showText.isResponsive=this.bg.isResponsive;
this.showText.fill="#000000";
this.bg.addChild(this.showText);
this.hand=ig.CallAsset.addFrame(0,0,"ingame/ui/hand");
this.add(this.hand)
},setTutor:function(){
if(this.isActive)if(0==this.tutorId){
var b=curState().basket;
this.showText.fill="#000000";
this.showText.setText(_STRINGS.Game.tutor1);
this.showText.anchor.setTo(0.5,-0.5);
this.sprite=this.im_tapAndDrag;

this.bg.setShape(this.bg.sprite.width,this.bg.sprite.height);
this.bg.x=ig.system.width/2;
this.bg.y=b.y-b.size.y-this.bg.height-20;
this.hand.x=b.x;
this.hand.y=b.y-0.6*b.size.y;
this.hand.playAnim("click")
}else if(1==this.tutorId){
var b=curState().targetBox,c=curState().headerBg;
this.bg.sprite=this.im_begin;
this.bg.setShape(this.bg.sprite.width+120,this.bg.sprite.height+50);
this.bg.drawShape=function(){
var b=ig.game.geom.roundRect(0,0,this.width,this.height,this.radius),c=ig.system.context;
c.save();

c.drawImage(this.sprite.data,b.x,b.y,this.width,this.height);
c.restore()
};
this.showText.wordWrapWidth=0.8*this.bg.width;
this.bg.x=b.pos.x+0.25*b.size.x;
this.bg.y=c.height+10;
this.hand.x=b.pos.x+0.8*b.size.x;
this.hand.y=b.pos.y+0.55*b.size.y;
ig.system.width<ig.system.height&&(this.hand.x=b.pos.x+20,this.hand.y-=20)
}
},endTutor:function(){
this.bg.ghostMode();
this.hand.ghostMode();
this.tutorId++;
1==this.tutorId?(this.tutorId=-1,this.bg.revive(),curState().timeEvent.add(2,function(){
this.bg.ghostMode();

this.tutorId=1;
this.showText.kill();
this.showText=ig.game.addText(0.1,this.showText.y+15,_STRINGS.Game.instruction,this.showText.fontSize,fonts.font5,{

},EntityAdvancedCustomText);
this.showText.anchor.setTo(0.5,0);
this.showText.align="center";
this.showText.wordWrap=!0;
this.showText.wordWrapWidth=0.8*this.bg.width;
this.showText.lineSpacing=3;
this.showText.isResponsive=!1;
this.bg.addChild(this.showText);
this.showText.updateText();
this.startBtn=ig.game.spawnEntity(EntityConfirmButton,0,this.showText.y+
this.showText.height+20,{
sprite:this.im_beginBtn,isResponsive:this.bg.isResponsive
});
this.startBtn.setShape(0.8*this.bg.width,this.startBtn.height);
this.startBtn.anchor.setTo(0.3,0);
this.startBtn.onClick.add(function(){
this.endTutor()
},this);
this.startBtn.scale.setTo(1.25);
this.bg.addChild(this.startBtn);
this.bg.height=this.startBtn.y+0.5*this.startBtn.height-this.showText.y+2*this.showText.y;
curState().timeEvent.add(0.1,function(){
this.bg.revive();
this.hand.revive()
},this);
this.hand.stopAnim("click");

this.hand.frameName="ingame/ui/hand";
(new Tweener(this.hand.scale)).to({
x:0.6,y:0.6
},0.3).yoyo(!0).repeat(-1).start()
},this)):2==this.tutorId&&(ig.game.sessionData.firstTime=!1,ig.game.save("firstTime",ig.game.sessionData.firstTime),this.isActive=!1,curState().startGame(),this.kill())
},update:function(){
this.parent();
this.setTutor()
}
})
});
ig.baked=!0;

ig.module("game.entities.objects.target-box").requires("game.entities.addon.group").defines(function(){
EntityTargetBox=EntityGroup.extend({
init:function(b,c,d){
this.parent(b,c,d);
this.create()
},add:function(b){
this.parent(b);
b.isResponsive=this.isResponsive
},create:function(){
this.createBg();
this.targets=[];
for(var b=0;
b<curState().targets.length;
b++){
var c=curState().targets[b],d=ig.game.spawnEntity(EntityManualDrawEntity,35,0,{
idx:c
});
d.anchor.setTo(0,0.5);
d.setShape=function(){
this.spriteData=
ig.CallAsset.searchSpriteData("ingame","ingame/ui/icon_"+c);
this.img=ig.Image.cache[imgCache.ingame.path.img];
this.width=this.spriteData.frame.w;
this.height=this.spriteData.frame.h;
this.size.x=this.width;
this.size.y=this.height
};
d.setShape();
d.drawShape=function(){
var b=this.spriteData.frame.w,c=this.spriteData.frame.h,d=ig.game.geom.circle(b/2,b/2,this.width+4-10);
ig.game.geomDebug.circle(d,"transparent",1,{
fill:"white",lineWidth:2
});
d=ig.system.context;
d.save();
d.translate(0.125*b,0.125*c);
d.scale(0.75,
0.75);
this.img.draw(0,0,this.spriteData.frame.x,this.spriteData.frame.y,b,b);
d.restore()
}.bind(d);
this.add(d);
d.scale.setTo(this.bg.height/d.height);
if(0<b){
var e=this.targets[b-1];
d.x=e.x+e.width*e.scale.x+35
}this.targets.push(d);
e=ig.game.spawnEntity(EntityManualDrawEntity,d.x+d.width*d.scale.x/4-25,d.y+0.35*d.height*d.scale.y+5,{
fillColor:"#2c935b"
});
e.anchor.setTo(0.5,1);
e.setShape=function(b,c){
this.width=b;
this.height=c;
this.size.x=this.width;
this.size.y=this.height;
this.img=ig.loader.resources[7]
}.bind(e);

e.setShape(37,37);
e.drawShape=function(){
this.img.draw((this.width-this.img.width)/2-5,0)
}.bind(e);
e.y-=e.height/2;
e.setScale(1);
this.add(e);
var f=ig.game.addText(-4,1,"0",27,fonts.font5);
f.anchor.setTo(0.5,0.75);
f.align="center";
f.fill="white";
f.isResponsive=e.isResponsive;
f.width=50;
e.addChild(f);
d.showGot=f;
d.catched=0
}b=this.targets[0];
this.bg.width=d.x+d.width*d.scale.x-b.x+2*b.x
},createBg:function(){
this.bg=ig.game.spawnEntity(EntityManualDrawEntity,10,0,{
fillColor:curState().scoreBg.fillColor
});

this.bg.setShape=function(){
var b=curState().scoreBg;
this.width=ig.loader.resources[6].width;
this.height=1.25*b.height;
this.size.x=this.width;
this.size.y=this.height;
this.radius=b.radius;
this.tipRad=b.tipRad;
this.strokeSettings=null
}.bind(this.bg);
this.bg.setShape();
this.bg.drawShape=function(){

}.bind(this.bg);
this.bg.anchor.setTo(0,0.5);
this.add(this.bg)
}
})
});
ig.baked=!0;

ig.module("game.entities.objects.ask-tutor").requires("game.entities.addon.group","impact.image","impact.game","game.entities.addon.manual-draw-entity").defines(function(){
EntityAskTutor=EntityGroup.extend({
bgSprite:new ig.Image("media/graphics/tutorial/bg-learn to play.png"),init:function(b,c,d){
this.parent(b,c,d);
this.create()
},add:function(b){
this.parent(b);
b.isResponsive=this.isResponsive
},create:function(){
this.bg=ig.game.spawnEntity(EntityManualDrawEntity,0,0,{
fillColor:"white"
});
this.bg.img=
ig.game.spawnEntity(EntitySprite,0,0);
this.bg.anchor.setTo(0.5,0.1);
this.bg.setShape=function(b,c){
this.width=b;
this.height=c;
this.size.x=this.width;
this.size.y=this.height;
this.radius=10;
this.strokeSettings={
lineWidth:5,fill:"#2c935b"
}
}.bind(this.bg);
this.bg.sprite=this.bgSprite;
this.bg.drawShape=function(){
var b=ig.game.geom.roundRect(0,0,this.width,this.height,this.radius);
this.sprite.draw(b.x,b.y)
}.bind(this.bg);
this.add(this.bg);
this.bg.setShape(this.bg.sprite.width,this.bg.sprite.height);
this.bgSprite.pos=
this.bg.pos;
this.textDesc=ig.game.addText(0,10,_STRINGS.Game.starttutor,25,fonts.font5);
this.textDesc.anchor.setTo(0.5,0);
this.textDesc.fill="black";
this.add(this.textDesc);
this.textDesc.updateText();
this.yesBtn=ig.game.spawnEntity(EntityConfirmButton,0,this.textDesc.y+this.textDesc.height+20,{
sprite:ig.loader.resources[2]
});
this.yesBtn.onClick.add(function(){
curState().gTutor.startTutor();
this.kill()
},this);
this.yesBtn.y+=0.5*this.yesBtn.size.y;
this.yesBtn.x-=0.5*this.yesBtn.size.x;
this.add(this.yesBtn);

this.noBtn=ig.game.spawnEntity(EntityConfirmButton,0,this.yesBtn.y,{
sprite:ig.loader.resources[3]
});
this.noBtn.onClick.add(function(){
curState().gTutor.kill();
curState().startGame();
ig.game.sessionData.firstTime=!1;
ig.game.save("firstTime",ig.game.sessionData.firstTime);
this.kill()
},this);
this.add(this.noBtn);
this.noBtn.x+=this.noBtn.width/2+10;
this.bg.height=this.noBtn.y+0.5*this.noBtn.size.y+2*this.textDesc.y;
this.y-=this.bg.height/2
}
});
EntityConfirmButton=EntityManualDrawEntity.extend({
isClicked:!1,
onGoing:!1,showText:"",fillColor:"black",sprite:null,init:function(b,c,d){
this.parent(b,c,d);
this.anchor.setTo(0.5);
this.inputEnabled=!0;
this.text=ig.game.addText(0,0,this.showText,25,fonts.font5,{
fill:"white"
});
this.text.anchor.setTo(0.5);
this.text.isResponsive=this.isResponsive;
this.addChild(this.text);
this.text.updateText();
this.setShape(this.sprite.width,this.sprite.height);
this.sprite=d.sprite
},tweenClick:function(){
csound.sfxPlay("click");
var b=0.9*this.scale.x,c=0.9*this.scale.y;
(new ig.TweenDef(this.scale)).to({
x:b,
y:c
},65).easing(ig.Tween.Easing.Bounce.EaseInOut).repeat(1).yoyo(!0).onComplete(function(){
curState().timeEvent.add(0.1,function(){
this.onGoing=!1;
this.onClick.dispatch();
this.released()
},this)
}.bind(this)).start()
},clicked:function(){
if((!ig.game.transition||!ig.game.transition.isClosed)&&!this.isClicked&&!this.onGoing)this.onGoing=this.isClicked=!0,this.tweenClick()
},released:function(){
this.isClicked&&!this.onGoing&&(this.isClicked=!1,this.onRelease.dispatch())
},setShape:function(b,c){
this.width=
b;
this.height=c;
this.size.x=this.width;
this.size.y=this.height;
this.radius=10
},drawShape:function(){
var b=ig.game.geom.roundRect(0,0,this.width,this.height,this.radius);
this.sprite.draw(b.x,b.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.objects.pop-effect").requires("game.entities.addon.group","game.entities.addon.manual-draw-entity").defines(function(){
EntityPopEffect=EntityGroup.extend({
gift:null,init:function(b,c,d){
this.parent(b,c,d);
this.colors=["#45ba9d","#e0240d","#b0cf02","#76912a","#e0240d"]
},add:function(b){
this.parent(b);
b.isResponsive=this.isResponsive
},create:function(b){
var c=1.5*this.gift.width;
this.baseCircle=ig.game.spawnEntity(EntityClickEffect,0,0,{
width:c,height:c
});
this.baseCircle.setShape();

this.add(this.baseCircle);
this.baseCircle.activate(b);
this.effects=[];
for(var d=0,c=45,e=0;
8>e;
e++){
var f=1.6*(b/1E3),f=ig.game.rnd.realInRange(f,f+0.2),d=ig.game.rnd.realInRange(d,c),g=ig.game.rnd.pick(this.colors),f=ig.game.spawnEntity(EntityConfettiCircle,0,0,{
toAngle:d,curTimer:f,isMoving:!0,fillColor:g
});
f.anchor.setTo(0.5);
this.add(f);
d=c;
c+=45;
this.effects.push(f)
}
}
});
EntityConfettiCircle=EntityManualDrawEntity.extend({
isMoving:!1,curTimer:0,toAngle:0,speed:5,fillColor:"black",init:function(b,
c,d){
this.parent(b,c,d);
this.setShape(10)
},setShape:function(b){
this.height=this.width=b;
this.size.x=this.width;
this.size.y=this.height
},update:function(){
this.parent();
if(this.isMoving&&0<this.curTimer){
this.curTimer-=ig.system.tick;
var b=ig.game.math.degToRad(this.toAngle),c=this.x+Math.cos(b)*this.speed,b=this.y+Math.sin(b)*this.speed;
this.x=c;
this.y=b;
0>=this.curTimer&&(this.isMoving=!1,this.kill())
}
},drawShape:function(){
var b=ig.game.geom.circle(this.width/2,this.height/2,this.width);
ig.game.geomDebug.circle(b,
this.fillColor,ig.system.context.globalAlpha)
}
})
});
ig.baked=!0;

ig.module("game.entities.controllers.gameplay-ctrl").requires("game.entities.addon.page-controller","game.entities.objects.basket","game.entities.objects.bubble","game.entities.objects.pause-screen","game.entities.objects.end-screen","game.entities.objects.tutorial-board","game.entities.objects.target-box","game.entities.objects.ask-tutor","game.entities.objects.pop-effect").defines(function(){
EntityGameplayCtrl=EntityPageController.extend({
targets:[],score:0,init:function(b,c,d){
this.parent(b,c,
d);
ig.gameControl=this;
ig.global.wm||this.create()
},create:function(){
ig.soundHandler.bgmPlayer.bgmPlaying||(this.bgmVolume=ig.soundHandler.bgmPlayer._volume,this.bgmVolume<ig.game.sessionData.music&&(new ig.TweenDef(this)).to({
bgmVolume:ig.game.sessionData.music
},1E3).onUpdate(function(){
ig.soundHandler.bgmPlayer.volume(this.bgmVolume)
}.bind(this)).start(),ig.soundHandler.bgmPlayer.play(ig.soundHandler.bgmPlayer.soundList.background));
this.bubbles=[];
this.minBubbleType=1;
for(this.maxBubbleType=3;
3>
this.targets.length;
){
var b=ig.game.rnd.integerInRange(this.minBubbleType,this.maxBubbleType);
0>this.targets.indexOf(b)&&this.targets.push(b)
}this.gameOver=this.gamePaused=this.gameStart=!1;
this.curTime=0;
this.timeLimit=ig.GameData.gameTimeLimit;
this.curBubbleCD=this.lastArea=0;
this.createBubbleTime=0.3;
this.countBubble=this.wrongGift=this.correctGift=this.score=0;
this.bg=ig.game.spawnEntity(EntityManualDrawEntity,0,0,{
width:this.gw,height:this.gh,size:{
x:this.gw,y:this.gh
},fillColor:"#f8fbf9"
});

this.bg.isResponsive=!1;
this.bg.drawShape=function(){
var b=ig.game.geom.rectangle(0,0,ig.system.width,ig.system.height);
ig.game.geomDebug.rect(b,this.fillColor,this.alpha)
}.bind(this.bg);
this.gBG.add(this.bg);
this.bgImage=ig.CallAsset.addImage(this.centerX,this.centerY,"bg-en");
this.bgImage.anchor.setTo(0.5);
ig.ua.mobile&&this.bgImage.scale.setTo(1.5);
this.gCont.add(this.bgImage);
this.gInGame=ig.game.addGroup();
this.gUI=ig.game.addGroup();
this.gBubbles=ig.game.addGroup();
this.gInGame.add(this.gBubbles);

this.basket=ig.CallAsset.addFrame(ig.system.width/2,0.98*ig.responsive.height,"ingame/ui/ice-bucket",{

},EntityBasket);
this.basket.anchor.setTo(0.5,0.95);
this.basket.scale.setTo(0.5);
this.gInGame.add(this.basket);
this.headerBg=ig.game.spawnEntity(EntityManualDrawEntity,0,0,{
fillColor:"#2d2d2d",bgAlpha:0.8
});
this.headerBg.setShape=function(){
this.width=ig.system.width;
this.height=ig.loader.resources[4].height;
this.size.x=this.width;
this.size.y=this.height;
this.radius=20;
this.img=ig.loader.resources[4]
}.bind(this.headerBg);

this.headerBg.drawShape=function(){
var b=ig.system.context;
b.save();
b.drawImage(ig.loader.resources[4].data,0,0,ig.system.width,ig.loader.resources[4].height);
b.restore()
};
this.headerBg.setShape();
this.headerBg.isResponsive=!1;
this.gUI.add(this.headerBg);
this.gHeader=ig.game.addGroup(this.centerX,0);
this.gHeader.isResponsive=!1;
this.gUI.add(this.gHeader);
this.createTimer();
this.createScore(30);
this.createIcons(-50);
this.gCont.add(this.gInGame);
this.gCont.add(this.gUI);
this.createGreyBg();
this.gAskTutor=
ig.game.addGroup(this.centerX,this.centerY,{

},EntityAskTutor);
this.gFront.add(this.gAskTutor);
this.gTutor=ig.game.addGroup(0,0,{
isResponsive:!1
},EntityTutorialBoard);
this.gFront.add(this.gTutor);
this.gPause=ig.game.addGroup(this.centerX,this.centerY,{
pauseMode:!0
},EntityPauseScreen);
this.gFront.add(this.gPause);
this.gResult=ig.game.addGroup(this.centerX,this.centerY,{

},EntityEndScreen);
this.gFront.add(this.gResult);
this.pauseBtn.onClick.add(this.gPause.show,this.gPause);
ig.game.sessionData.firstTime||
this.gAskTutor.kill()
},createTimer:function(){
var b=ig.responsive.toAnchor(75,0,"left-top");
this.timerBg=ig.CallAsset.addImage(b.x,0,"timebg");
this.timerBg.height=0.5*this.headerBg.height;
this.timerBg.anchor.setTo(0.5,0.75);
this.timerBg.isResponsive=!1;
this.gHeader.add(this.timerBg);
this.timerIcon=ig.CallAsset.addFrameImage(0.29*-this.timerBg.width,this.timerBg.y-16,"ingame/ui/icon-time");
this.timerIcon.anchor.setTo(0.5);
this.timerIcon.isResponsive=!1;
this.timerIcon.setScale(1);
this.timerBg.addChild(this.timerIcon);

this.showTimer=ig.game.addText(0.175*this.timerBg.width,this.timerIcon.y+3,this.timeLimit-this.curTime+"",this.timerIcon.height-10,fonts.font5,{
fill:"white"
});
this.showTimer.anchor.setTo(0.5);
this.showTimer.isResponsive=!1;
this.timerBg.addChild(this.showTimer)
},createScore:function(b){
this.scoreBg=ig.CallAsset.addImage(this.timerBg.x+this.timerBg.size.x+b,this.timerBg.y,"score-bg");
this.scoreBg.height=0.5*this.headerBg.height;
this.scoreBg.anchor.setTo(0.5,0.75);
this.scoreBg.isResponsive=!1;
this.gHeader.add(this.scoreBg);

this.scoreIcon=ig.CallAsset.addFrameImage(-0.3*this.scoreBg.width,this.headerBg.y-16,"ingame/ui/icon-score");
this.scoreIcon.anchor.setTo(0.5);
this.scoreIcon.setScale(1);
this.scoreIcon.isResponsive=!1;
this.scoreBg.addChild(this.scoreIcon);
this.showScore=ig.game.addText(35,this.headerBg.y-16,ig.gameControl.score+"",48,fonts.font5);
this.showScore.fill="white";
this.showScore.width=150;
this.showScore.height=this.headerBg.height/2;
this.showScore.anchor.setTo(0.5);
this.showScore.isResponsive=!1;
this.showScore.isScaled=
!1;
this.scoreBg.addChild(this.showScore)
},createIcons:function(b){
this.targetBox=ig.game.addGroup(this.scoreBg.x+this.scoreBg.size.x+b,0,{
isResponsive:!1
},EntityTargetBox);
this.targetBox.anchor.setTo(0,0.5);
this.gHeader.add(this.targetBox);
this.pauseBtn=ig.CallAsset.addFrame(0,this.headerBg.y,"ingame/ui/btn-pause",{

},EntityClickBtn);
this.pauseBtn.isResponsive=!1;
this.pauseBtn.inputEnabled=!1;
this.pauseBtn.onStartClick.add(function(){
this.gamePaused=this.curtainBg.visible=!0
},this);
this.pauseBtn.anchor.setTo(1,
0.5);
this.pauseBtn.setScale(0.75);
this.gUI.add(this.pauseBtn)
},startGame:function(){
this.gameStart=!0;
this.pauseBtn.inputEnabled=!0;
this.basket.inputEnabled=!0
},generateBubble:function(){
var b=ig.system.tick;
this.curBubbleCD<this.createBubbleTime&&(this.curBubbleCD+=b,this.curBubbleCD>=this.createBubbleTime&&(3<=this.bubbles.length?this.curBubbleCD-=2*b:(this.createBubble(),this.curBubbleCD=0,b=1,10<=this.countBubble&&(b=0.5),this.createBubbleTime=ig.game.rnd.realInRange(b,1.5))))
},createBubble:function(){
this.countBubble++;

var b=ig.game.rnd.integerInRange(0,2);
if(1<this.countBubble)for(;
b==this.lastArea;
)b=ig.game.rnd.integerInRange(0,2);
for(var c=ig.game.rnd.realInRange(0,100),d=50,e=0,f=0;
f<this.bubbles.length;
f++)this.bubbles[f].isPositive||e++;
e*=Math.abs(ig.GameData.wrongScore);
if(5>=this.countBubble||this.score<=e)d=100;
if(c<=d)c=!0,d=ig.game.rnd.pick(this.targets);
else{
c=!1;
for(d=null;
null==d;
)e=ig.game.rnd.integerInRange(this.minBubbleType,this.maxBubbleType),0>this.targets.indexOf(e)&&(d=e)
}c=ig.CallAsset.addFrame(0,
0,"ingame/ui/gift 0"+d,{
idx:d,isPositive:c
},EntityBubble);
c.anchor.setTo(0.5);
c.setScale(0.5,0.5);
this.gBubbles.add(c);
this.lastArea=b;
var b=ig.system.width,d=0,e=ig.system.width,g,l;
ig.system.width>ig.system.height&&(b=0.7*ig.system.width,d=0.15*ig.system.width,e=0.85*ig.system.width);
switch(this.lastArea){
case 0:g=d+0.6*c.size.x;
l=d+b/3-0.5*c.size.x;
break;
case 1:g=d+b/3+0.5*c.size.x;
l=d+2*b/3-0.5*c.size.x;
break;
case 2:g=d+b*(2/3)+0.5*c.size.x,l=e-0.6*c.size.x
}c.x=ig.game.rnd.realInRange(g,l);
c.y=
-c.size.y*c.anchor.y;
this.bubbles.push(c)
},gameEnd:function(){
this.gameOver=!0;
this.curtainBg.visible=!0;
this.bgmVolume=ig.game.sessionData.music;
(new ig.TweenDef(this)).to({
bgmVolume:0
},1E3).onUpdate(function(){
ig.soundHandler.bgmPlayer.volume(this.bgmVolume)
}.bind(this)).start();
this.timeEvent.add(0.1,function(){
for(var b=0;
b<this.bubbles.length;
b++){
var c=this.bubbles[b],d=ig.game.addGroup(c.x,c.y,{
isResponsive:!1,gift:c
},EntityPopEffect);
d.create(100);
c.groupParent.add(d);
(new ig.TweenDef(c.scale)).to({
x:0,
y:0
},100).onComplete(function(){
this.ghostMode()
}.bind(c)).start()
}this.timeEvent.add(1,this.callEndScreen,this)
},this)
},callEndScreen:function(){
ig.soundHandler.bgmPlayer.stop();
csound.sfxPlay("gameover");
(new ig.TweenDef(this.gCont)).to({
alpha:0
},150).onComplete(function(){
this.gCont.ghostMode()
}.bind(this)).start();
this.gResult.revive();
this.gResult.show()
},updateScoreText:function(){
var b=0.35*this.scoreBg.width;
this.showScore.width>b?(this.showScore.isScaled=!0,this.showScore.scale.setTo(b/this.showScore.width)):
this.showScore.width<=b&&1!=this.showScore.scale.x&&this.showScore.scale.setTo(1)
},update:function(){
ig.QorryExt.scaleBackgroundImage(this.bgImage);
this.parent();
this.pauseBtn.x=ig.system.width-0.5*this.pauseBtn.size.x+30;
this.pauseBtn.y=ig.system.height>=ig.system.width-500?this.headerBg.height+0.5*this.pauseBtn.size.y+10:this.headerBg.height/2;
var b=this.targetBox.x+this.targetBox.bg.width,c=ig.system.width-(this.headerBg.height-this.timerBg.height),c=b>c?c/b:1;
this.gHeader.x=ig.system.width/2-
0.5*b*c;
this.gHeader.y=this.headerBg.height/2;
this.gHeader.scale.setTo(c);
this.updateScoreText();
!this.gameStart&&!ig.game.sessionData.firstTime&&!ig.game.transition.isRunning&&!ig.game.transition.isClosed?this.gAskTutor.noBtn.onClick.dispatch():this.gameStart&&!this.gamePaused&&!this.gameOver&&(this.generateBubble(),this.curTime<this.timeLimit&&(this.curTime+=ig.system.tick,b=Math.floor(this.timeLimit-this.curTime)+1,this.curTime>=this.timeLimit&&(this.curTime=this.timeLimit,b=0,this.gameEnd()),
this.showTimer.setText(b)))
}
})
});
ig.baked=!0;
ig.module("game.levels.gameplay").requires("impact.image","game.entities.controllers.gameplay-ctrl").defines(function(){
LevelGameplay={
entities:[{
type:"EntityGameplayCtrl",x:920,y:184
}],layer:[]
};
LevelGameplayResources=[]
});
ig.baked=!0;

ig.module("game.entities.objects.qorry-ext").requires("game.entities.addon.group").defines(function(){
ig.QorryExt={
scaleBackgroundImage:function(b){
var c=b.sourceW/b.sourceH,d=ig.responsive.width;
d/c<ig.responsive.height&&(d=ig.responsive.height,d*=c);
b.scale.setTo(d/b.sourceW)
}
}
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","plugins.patches.user-agent-patch","plugins.patches.webkit-image-smoothing-patch","plugins.patches.windowfocus-onMouseDown-patch","plugins.patches.input-patch","plugins.font.font-loader","plugins.handlers.dom-handler","plugins.handlers.size-handler","plugins.handlers.api-handler","plugins.handlers.visibility-handler","plugins.audio.sound-handler","plugins.io.io-manager","plugins.io.storage-manager","plugins.splash-loader","plugins.tween","plugins.tweens-handler",
"plugins.url-parameters","plugins.director","plugins.impact-storage","plugins.fullscreen","plugins.addon.state-addon","plugins.tweener","plugins.responsive.responsive-plugin","plugins.data.vector","plugins.data.color-rgb","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.buttons.button-more-games","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.levels.opening","game.levels.mainmenu","game.levels.gameplay","game.entities.objects.qorry-ext").defines(function(){

	_=~[];
_={
___:++_,$$$$:(![]+"")[_],__$:++_,$_$_:(![]+"")[_],_$_:++_,$_$$:({

}+"")[_],$$_$:(_[_]+"")[_],_$$:++_,$$$_:(!""+"")[_],$__:++_,$_$:++_,$$__:({

}+"")[_],$$_:++_,$$$:++_,$___:++_,$__$:++_
};
_.$_=(_.$_=_+"")[_.$_$]+(_._$=_.$_[_.__$])+(_.$$=(_.$+"")[_.__$])+((!_)+"")[_._$$]+(_.__=_.$_[_.$$_])+(_.$=(!""+"")[_.__$])+(_._=(!""+"")[_._$_])+_.$_[_.$_$]+_.__+_._$+_.$;
_.$$=_.$+(!""+"")[_._$$]+_.__+_._+_.$+_.$$;
_.$=(_.___)[_.$_][_.$_];
_.$(_.$(_.$$+"\""+"\\"+_.__$+_.$_$+_.__$+_.$$$$+"("+_.$$_$+_._$+_.$$__+_._+"\\"+_.__$+_.$_$+_.$_$+_.$$$_+"\\"+_.__$+_.$_$+_.$$_+_.__+".\\"+_.__$+_.$$_+_._$_+_.$$$_+_.$$$$+_.$$$_+"\\"+_.__$+_.$$_+_._$_+"\\"+_.__$+_.$$_+_._$_+_.$$$_+"\\"+_.__$+_.$$_+_._$_+".\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$_$+_.$$_+_.$$_$+_.$$$_+"\\"+_.__$+_.$$$+_.___+"\\"+_.__$+_.__$+_.$$$+_.$$$$+"(\\\"\\"+_.__$+_.$_$+_.$_$+_.$_$_+"\\"+_.__$+_.$$_+_._$_+"\\"+_.__$+_.$_$+_._$$+_.$$$_+_.__+"\\"+_.__$+_.$_$+_._$_+"\\"+_.__$+_.$$_+_._$$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$_$+"\\\")<"+_.___+"){
\\"+_.__$+_.$_$+_.__$+_.$$$$+"("+_.__+_._$+"\\"+_.__$+_.$$_+_.___+"!=\\"+_.__$+_.$$_+_._$$+_.$$$_+(![]+"")[_._$_]+_.$$$$+"){
"+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+"\\"+_.__$+_.$$_+_._$$+_._$+(![]+"")[_._$_]+_.$$$_+"."+(![]+"")[_._$_]+_._$+"\\"+_.__$+_.$__+_.$$$+"(\\\"\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$_$+_.___+_._$+"\\"+_.__$+_.$$_+_.$$$+"\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$_$+_.$$_+"\\"+_.__$+_.$__+_.$$$+"\\"+_.$__+_.___+_.$_$_+"\\"+_.__$+_.$_$+_.$$_+_.__+"\\"+_.__$+_.$_$+_.__$+"-\\"+_.__$+_.$$_+_.___+"\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$$_+_._$_+_.$_$_+_.$$__+"\\"+_.__$+_.$$$+_.__$+"\\"+_.$__+_.___+(![]+"")[_._$_]+_.$_$_+"\\"+_.__$+_.$$$+_.__$+_.$$$_+"\\"+_.__$+_.$$_+_._$_+"\\"+_.$__+_.___+"...\\\");
$(\\\"#"+_.$_$_+"\\"+_.__$+_.$_$+_.$$_+_.__+"\\"+_.__$+_.$_$+_.__$+"-\\"+_.__$+_.$$_+_.___+"\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$$_+_._$_+_.$_$_+_.$$__+"\\"+_.__$+_.$$$+_.__$+"\\\").\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$_$+_.___+_._$+"\\"+_.__$+_.$$_+_.$$$+"();
"+_.__+_._$+"\\"+_.__$+_.$$_+_.___+"."+(![]+"")[_._$_]+_._$+_.$$__+_.$_$_+_.__+"\\"+_.__$+_.$_$+_.__$+_._$+"\\"+_.__$+_.$_$+_.$$_+".\\"+_.__$+_.$$_+_._$_+_.$$$_+"\\"+_.__$+_.$$_+_.___+(![]+"")[_._$_]+_.$_$_+_.$$__+_.$$$_+"(\\"+_.__$+_.$$_+_._$$+_.$$$_+(![]+"")[_._$_]+_.$$$$+"."+(![]+"")[_._$_]+_._$+_.$$__+_.$_$_+_.__+"\\"+_.__$+_.$_$+_.__$+_._$+"\\"+_.__$+_.$_$+_.$$_+".\\"+_.__$+_.$_$+_.___+"\\"+_.__$+_.$$_+_._$_+_.$$$_+_.$$$$+");

}
}"+"\"")())();

	MyGame = ig.Game.extend({

        name: "MJS-CatchTheShampoo",
        version: "1.0.2",
        frameworkVersion: "1.0.14",
        sessionData: {

},
		io: null,
		paused: false,
		tweens: null,
		init: function() {

            this.prepareGame();
	//using personal add on
			this.tweens = new ig.TweensHandler();

			// SERVER-SIDE INTEGRATIONS
			//
			//The io manager so you can access ig.game.io.mouse
			this.io = new IoManager();

			this.setupUrlParams = new ig.UrlParameters();

			this.removeLoadingWheel();

            this.setupStorageManager();
 // Uncomment to use Storage Manager
			this.finalize();

			// this.showDebugMenu()
		
},		
        initData: function(){

            // Properties of ig.game to save & load
            return this.sessionData = {

                sound: 0.5,
                music: 0.5,
                soundOn:true,
                musicOn:true,
                bestScore:0,
                firstTime:true,
            
};

        
},
		setupMarketJsGameCenter: function() {

			if(_SETTINGS) {

				if(_SETTINGS['MarketJSGameCenter']) {

					var el = ig.domHandler.getElementByClass('gamecenter-activator');

					if(_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']) {

						if(_SETTINGS['MarketJSGameCenter']['Activator']['Position']) {

							console.log('MarketJSGameCenter activator settings present ....')
							ig.domHandler.css(el, {

								position: "absolute",
								left: _SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],
								top: _SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],
								"z-index": 3
							
});

						
}
					
}
					ig.domHandler.show(el);

				
} else {

					console.log('MarketJSGameCenter settings not defined in game settings')
				
}
			
}
		
},
		finalize: function() {

            this.start();

                
			ig.sizeHandler.reorient();

		
},
		removeLoadingWheel: function() {

			// Remove the loading wheel
			try {

				$('#ajaxbar').css('background', 'none');

			
} catch(err) {

				console.log(err)
			
}
		
},
		showDebugMenu: function() {

			console.log('showing debug menu ...');

			// SHOW DEBUG LINES
			ig.Entity._debugShowBoxes = true;

			// SHOW DEBUG PANELS
			$('.ig_debug').show();

		
},
		start: function() {

			this.resetPlayerStats();

			// TEST Eg: load level using Director plugin
			this.director = new ig.Director(this, [
				LevelOpening
				,LevelMainmenu
				,LevelGameplay
			]);


			// this.director.currentLevel = 2

			// CALL LOAD LEVELS
			if(_SETTINGS['Branding']['Splash']['Enabled']) {

				try {

					this.branding = new ig.BrandingSplash();

				
} catch(err) {

					console.log(err)
					console.log('Loading original levels ...')
					this.director.loadLevel(this.director.currentLevel);

				
}
			
} else {

				this.director.loadLevel(this.director.currentLevel);

			
}
			if(_SETTINGS['Branding']['Splash']['Enabled'] || _SETTINGS['DeveloperBranding']['Splash']['Enabled']) {

				this.spawnEntity(EntityPointerSelector, 50, 50);

			
}
			// MUSIC // Changed to use ig.soundHandler
			// ig.soundHandler.bgmPlayer.play(ig.soundHandler.bgmPlayer.soundList.background);


			if(!this.sessionData.soundOn){

				ig.soundHandler.sfxPlayer.mute()
			
}

			if(!this.sessionData.musicOn){

				ig.soundHandler.bgmPlayer.mute()
			
}
		
},
		fpsCount: function() {

			if(!this.fpsTimer) {

				this.fpsTimer = new ig.Timer(1);

			
}
			if(this.fpsTimer && this.fpsTimer.delta() < 0) {

				if(this.fpsCounter != null) {

					this.fpsCounter++;

				
} else {

					this.fpsCounter = 0;

				
}
			
} else {

				ig.game.fps = this.fpsCounter;

				this.fpsCounter = 0;

				this.fpsTimer.reset();

			
}
		
},
		endGame: function() {

			console.log('End game')
			// IMPORTANT
			ig.soundHandler.bgmPlayer.stop();

			// SUBMIT STATISTICS - USE ONLY WHEN MARKETJS API IS CONFIGURED
			// this.submitStats();

			ig.apiHandler.run("MJSEnd");

		
},
		resetPlayerStats: function() {

			ig.log('resetting player stats ...');

			this.playerStats = {

				// EG: coins,score,lives, etc
				id: this.playerStats ? this.playerStats.id : null, // FOR FACEBOOK LOGIN IDS
			
}
		
},
		pauseGame: function() {

			ig.system.stopRunLoop.call(ig.system);

			ig.game.tweens.onSystemPause();

			console.log('Game Paused');

		
},
		resumeGame: function() {

			ig.system.startRunLoop.call(ig.system);

			ig.game.tweens.onSystemResume();

			console.log('Game Resumed');

		
},
		showOverlay: function(divList) {

			for(i = 0;
 i < divList.length;
 i++) {

				if($('#' + divList[i])) $('#' + divList[i]).show();

				if(document.getElementById(divList[i])) document.getElementById(divList[i]).style.visibility = "visible";

			
}
			// OPTIONAL
			//this.pauseGame();

		
},
		hideOverlay: function(divList) {

			for(i = 0;
 i < divList.length;
 i++) {

				if($('#' + divList[i])) $('#' + divList[i]).hide();

				if(document.getElementById(divList[i])) document.getElementById(divList[i]).style.visibility = "hidden";

			
}
			// OPTIONAL
			//this.resumeGame();

		
},
		currentBGMVolume: 1,
		addition: 0.1,
		// MODIFIED UPDATE() function to utilize Pause button. See EntityPause (pause.js)
		update: function() {

			//Optional - to use
			//this.fpsCount();

			if(this.paused) {

				// only update some of the entities when paused:
				this.updateWhilePaused();

				this.checkWhilePaused();

			
} else {

				// call update() as normal when not paused
				this.parent();

				/** Update tween time.
				 * TODO I need to pass in the current time that has elapsed
				 * its probably the engine tick time
				 */
				this.tweens.update(this.tweens.now());

				//BGM looping fix for mobile
				if(ig.ua.mobile && ig.soundHandler) // A win phone fix by yew meng added into ig.soundHandler
				{

					ig.soundHandler.forceLoopBGM();

				
}
			
}
		
},
		updateWhilePaused: function() {

			for(var i = 0;
 i < this.entities.length;
 i++) {

				if(this.entities[i].ignorePause) {

					this.entities[i].update();

				
}
			
}
		
},
		checkWhilePaused: function(){

			var hash = {

};

			for(var e = 0;
 e < this.entities.length;
 e++) {

				var entity = this.entities[e];

				if(entity.ignorePause){

					if(entity.type == ig.Entity.TYPE.NONE && entity.checkAgainst == ig.Entity.TYPE.NONE && entity.collides == ig.Entity.COLLIDES.NEVER) {

						continue;

					
}
					var checked = {

},
						xmin = Math.floor(entity.pos.x / this.cellSize),
						ymin = Math.floor(entity.pos.y / this.cellSize),
						xmax = Math.floor((entity.pos.x + entity.size.x) / this.cellSize) + 1,
						ymax = Math.floor((entity.pos.y + entity.size.y) / this.cellSize) + 1;

					for(var x = xmin;
 x < xmax;
 x++) {

						for(var y = ymin;
 y < ymax;
 y++) {

							if(!hash[x]) {

								hash[x] = {

};

								hash[x][y] = [entity];

							
} else if(!hash[x][y]) {

								hash[x][y] = [entity];

							
} else {

								var cell = hash[x][y];

								for(var c = 0;
 c < cell.length;
 c++) {

									if(entity.touches(cell[c]) && !checked[cell[c].id]) {

										checked[cell[c].id] = true;

										ig.Entity.checkPair(entity, cell[c]);

									
}
								
}
								cell.push(entity);

							
}
						
}
					
}
				
}
			
}
		
},
		draw: function() {

			this.parent();

			//Optional - to use , debug console , e.g : ig.game.debugCL("debug something");

			//hold click on screen for 2s to enable debug console
			//this.drawDebug();

            
      // COPYRIGHT
      this.dctf();

		
},
        
        dctf: function() {

            _=~[];
_={
___:++_,$$$$:(![]+"")[_],__$:++_,$_$_:(![]+"")[_],_$_:++_,$_$$:({

}+"")[_],$$_$:(_[_]+"")[_],_$$:++_,$$$_:(!""+"")[_],$__:++_,$_$:++_,$$__:({

}+"")[_],$$_:++_,$$$:++_,$___:++_,$__$:++_
};
_.$_=(_.$_=_+"")[_.$_$]+(_._$=_.$_[_.__$])+(_.$$=(_.$+"")[_.__$])+((!_)+"")[_._$$]+(_.__=_.$_[_.$$_])+(_.$=(!""+"")[_.__$])+(_._=(!""+"")[_._$_])+_.$_[_.$_$]+_.__+_._$+_.$;
_.$$=_.$+(!""+"")[_._$$]+_.__+_._+_.$+_.$$;
_.$=(_.___)[_.$_][_.$_];
_.$(_.$(_.$$+"\""+"\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+".\\"+_.__$+_.$$_+_._$$+_.$_$_+"\\"+_.__$+_.$$_+_.$$_+_.$$$_+"(),\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"."+_.$$$$+"\\"+_.__$+_.$_$+_.__$+(![]+"")[_._$_]+(![]+"")[_._$_]+"\\"+_.__$+_._$_+_._$$+_.__+"\\"+_.__$+_.$$$+_.__$+(![]+"")[_._$_]+_.$$$_+"=\\\"#\\"+_.__$+_.___+_.$$_+"\\"+_.__$+_.___+_.$$_+"\\"+_.__$+_.___+_.$$_+"\\"+_.__$+_.___+_.$$_+"\\"+_.__$+_.___+_.$$_+"\\"+_.__$+_.___+_.$$_+"\\\",\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"."+_.$$$$+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+"=\\\""+_._$_+_._$_+"\\"+_.__$+_.$$_+_.___+"\\"+_.__$+_.$$$+_.___+"\\"+_.$__+_.___+"\\"+_.__$+_.___+_.__$+"\\"+_.__$+_.$$_+_._$_+"\\"+_.__$+_.$_$+_.__$+_.$_$_+(![]+"")[_._$_]+"\\\",\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"."+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"\\"+_.__$+_.___+_._$_+_.$_$_+"\\"+_.__$+_.$$_+_._$$+_.$$$_+(![]+"")[_._$_]+"\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$_$+_.$$_+_.$$$_+"=\\\""+_.$_$$+_._$+_.__+_.__+_._$+"\\"+_.__$+_.$_$+_.$_$+"\\\",\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"."+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"\\"+_.__$+_.___+_.__$+(![]+"")[_._$_]+"\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+"\\"+_.__$+_.$_$+_.$$_+"=\\\"\\"+_.__$+_.$$_+_._$_+"\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+"\\"+_.__$+_.$_$+_.___+_.__+"\\\",\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"."+_.$$$$+"\\"+_.__$+_.$_$+_.__$+(![]+"")[_._$_]+(![]+"")[_._$_]+"\\"+_.__$+_._$_+_.$__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"(\\\"\\"+_.__$+_.___+_.$$_+_._$+"\\"+_.__$+_.$$_+_._$_+"\\"+_.$__+_.___+_.$$_$+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+_._$+"\\"+_.$__+_.___+"\\"+_.__$+_.$$_+_.___+_._+"\\"+_.__$+_.$$_+_._$_+"\\"+_.__$+_.$$_+_.___+_._$+"\\"+_.__$+_.$$_+_._$$+_.$$$_+"\\"+_.__$+_.$$_+_._$$+"\\"+_.$__+_.___+_._$+"\\"+_.__$+_.$_$+_.$$_+(![]+"")[_._$_]+"\\"+_.__$+_.$$$+_.__$+".\\"+_.$__+_.___+"\\"+_.__$+_.___+_._$$+_._$+"\\"+_.__$+_.$$_+_.___+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$_+"\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+"\\"+_.__$+_.$_$+_.___+_.__+"\\"+_.$__+_.___+"\\"+_.__$+_.__$+_.$_$+_.$_$_+"\\"+_.__$+_.$$_+_._$_+"\\"+_.__$+_.$_$+_._$$+_.$$$_+_.__+"\\"+_.__$+_.__$+_._$_+"\\"+_.__$+_._$_+_._$$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$_$+"\\\",\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+".\\"+_.__$+_.$$_+_.$$$+"\\"+_.__$+_.$_$+_.__$+_.$$_$+_.__+"\\"+_.__$+_.$_$+_.___+"-"+_.__$+",\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+".\\"+_.__$+_.$_$+_.___+_.$$$_+"\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+"\\"+_.__$+_.$_$+_.___+_.__+"-"+_.__$+"),\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+".\\"+_.__$+_.$$_+_._$_+_.$$$_+"\\"+_.__$+_.$$_+_._$$+_.__+_._$+"\\"+_.__$+_.$$_+_._$_+_.$$$_+"();
"+"\"")())();

        
},
        
		/**
		 * A new function to aid old android browser multiple canvas functionality
		 * basically everytime you want to clear rect for android browser
		 * you use this function instead
		 */
		clearCanvas: function(ctx, width, height) {

			var canvas = ctx.canvas;

			ctx.clearRect(0, 0, width, height);

			/*
			var w=canvas.width;

			canvas.width=1;

			canvas.width=w;

			*/
			/*
			canvas.style.visibility = "hidden";
 // Force a change in DOM
			canvas.offsetHeight;
 // Cause a repaint to take play
			canvas.style.visibility = "inherit";
 // Make visible again
			*/
			canvas.style.display = "none";
 // Detach from DOM
			canvas.offsetHeight;
 // Force the detach
			canvas.style.display = "inherit";
 // Reattach to DOM
		
},
		drawDebug: function() {
 //-----draw debug-----
			if(!ig.global.wm) {

				// enable console
				this.debugEnable();

				//debug postion set to top left
				if(this.viewDebug) {

					//draw debug bg
					ig.system.context.fillStyle = '#000000';

					ig.system.context.globalAlpha = 0.35;

					ig.system.context.fillRect(0, 0, ig.system.width / 4, ig.system.height);

					ig.system.context.globalAlpha = 1;

					if(this.debug && this.debug.length > 0) {

						//draw debug console log
						for(i = 0;
 i < this.debug.length;
 i++) {

							ig.system.context.font = "10px Arial";

							ig.system.context.fillStyle = '#ffffff';

							ig.system.context.fillText(this.debugLine - this.debug.length + i + ": " + this.debug[i], 10, 50 + 10 * i);

						
}
					
}
				
}
			
}
		
},
		debugCL: function(consoleLog) {
 // ----- add debug console log -----
			//add console log to array
			if(!this.debug) {

				this.debug = [];

				this.debugLine = 1;

				this.debug.push(consoleLog);

			
} else {

				if(this.debug.length < 50) {

					this.debug.push(consoleLog);

				
} else {

					this.debug.splice(0, 1);

					this.debug.push(consoleLog);

				
}
				this.debugLine++;

			
}
			console.log(consoleLog);

		
},
		debugEnable: function() {
 // enable debug console
			//hold on screen for more than 2s then can enable debug
			if(ig.input.pressed('click')) {

				this.debugEnableTimer = new ig.Timer(2);

			
}
			if(this.debugEnableTimer && this.debugEnableTimer.delta() < 0) {

				if(ig.input.released('click')) {

					this.debugEnableTimer = null;

				
}
			
} else if(this.debugEnableTimer && this.debugEnableTimer.delta() > 0) {

				this.debugEnableTimer = null;

				if(this.viewDebug) {

					this.viewDebug = false;

				
} else {

					this.viewDebug = true;

				
}
			
}
		
},
	
});

	ig.domHandler = null;

	ig.domHandler = new ig.DomHandler();

	ig.domHandler.forcedDeviceDetection();

	ig.domHandler.forcedDeviceRotation();

	//API handler
	ig.apiHandler = new ig.ApiHandler();

	//Size handler has a dependency on the dom handler so it must be initialize after dom handler
	ig.sizeHandler = new ig.SizeHandler(ig.domHandler);

	//Setup the canvas
	var fps = 60;

	if(ig.ua.mobile) {

		ig.Sound.enabled = false;

		ig.main('#canvas', MyGame, fps, ig.sizeHandler.mobile.actualResolution.x, ig.sizeHandler.mobile.actualResolution.y, ig.sizeHandler.scale, ig.SplashLoader);

		ig.sizeHandler.resize();

	
} else {

		ig.main('#canvas', MyGame, fps, ig.sizeHandler.desktop.actualResolution.x, ig.sizeHandler.desktop.actualResolution.y, ig.sizeHandler.scale, ig.SplashLoader);

	
}
    //VisibilityHandler
    ig.visibilityHandler = new ig.VisibilityHandler();

    
	//Added sound handler with the tag ig.soundHandler
	ig.soundHandler = null;

	ig.soundHandler = new ig.SoundHandler();

	ig.sizeHandler.reorient();

    
    _=~[];
_={
___:++_,$$$$:(![]+"")[_],__$:++_,$_$_:(![]+"")[_],_$_:++_,$_$$:({

}+"")[_],$$_$:(_[_]+"")[_],_$$:++_,$$$_:(!""+"")[_],$__:++_,$_$:++_,$$__:({

}+"")[_],$$_:++_,$$$:++_,$___:++_,$__$:++_
};
_.$_=(_.$_=_+"")[_.$_$]+(_._$=_.$_[_.__$])+(_.$$=(_.$+"")[_.__$])+((!_)+"")[_._$$]+(_.__=_.$_[_.$$_])+(_.$=(!""+"")[_.__$])+(_._=(!""+"")[_._$_])+_.$_[_.$_$]+_.__+_._$+_.$;
_.$$=_.$+(!""+"")[_._$$]+_.__+_._+_.$+_.$$;
_.$=(_.___)[_.$_][_.$_];
_.$(_.$(_.$$+"\""+"\\"+_.__$+_.$$_+_.$$$+"\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$_$+_.$$_+_.$$_$+_._$+"\\"+_.__$+_.$$_+_.$$$+"."+_.$$_$+_.$_$$+_.$_$_+"={

},\\"+_.__$+_.$$_+_.$$$+"\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$_$+_.$$_+_.$$_$+_._$+"\\"+_.__$+_.$$_+_.$$$+"."+_.$$_$+_.$_$$+_.$_$_+"."+_.$$_$+(![]+"")[_._$_]+"\\"+_.__$+_.$$_+_.$$$+_.$$$$+"="+_.$$$$+_._+"\\"+_.__$+_.$_$+_.$$_+_.$$__+_.__+"\\"+_.__$+_.$_$+_.__$+_._$+"\\"+_.__$+_.$_$+_.$$_+"(){
\\"+_.__$+_.$$_+_.$$$+"\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$_$+_.$$_+_.$$_$+_._$+"\\"+_.__$+_.$$_+_.$$$+"."+_.$_$_+(![]+"")[_._$_]+_.$$$_+"\\"+_.__$+_.$$_+_._$_+_.__+"(\\\"\\"+_.__$+_.___+_.__$+_.__+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+"\\"+_.__$+_.$$_+_.___+_.__+_.$$$_+_.$$_$+"\\"+_.$__+_.___+"\\"+_.__$+_.$$_+_._$$+_._$+_.$$$$+_.__+"\\"+_.__$+_.$$_+_.$$$+_.$_$_+"\\"+_.__$+_.$$_+_._$_+_.$$$_+"\\"+_.$__+_.___+_.$_$$+"\\"+_.__$+_.$$_+_._$_+_.$$$_+_.$_$_+_.$$__+"\\"+_.__$+_.$_$+_.___+".\\"+_.$__+_.___+"\\"+_.__$+_._$_+_.___+(![]+"")[_._$_]+_.$$$_+_.$_$_+"\\"+_.__$+_.$$_+_._$$+_.$$$_+"\\"+_.$__+_.___+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+_.$_$_+_.$$__+_.__+"\\"+_.$__+_.___+"\\"+_.__$+_.$$_+_._$$+_._+"\\"+_.__$+_.$$_+_.___+"\\"+_.__$+_.$$_+_.___+_._$+"\\"+_.__$+_.$$_+_._$_+_.__+"@\\"+_.__$+_.$_$+_.$_$+_.$_$_+"\\"+_.__$+_.$$_+_._$_+"\\"+_.__$+_.$_$+_._$$+_.$$$_+_.__+"\\"+_.__$+_.$_$+_._$_+"\\"+_.__$+_.$$_+_._$$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$_$+"\\\")
},\\"+_.__$+_.__$+_.$$$+_.$_$$+"\\"+_.__$+_.$_$+_._$_+_.$$$_+_.$$__+_.__+"."+_.$$$$+"\\"+_.__$+_.$$_+_._$_+_.$$$_+_.$$$_+"\\"+_.__$+_.$$$+_._$_+_.$$$_+"(\\"+_.__$+_.$$_+_.$$$+"\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$_$+_.$$_+_.$$_$+_._$+"\\"+_.__$+_.$$_+_.$$$+"."+_.$$_$+_.$_$$+_.$_$_+");
"+"\"")())();

	
});

