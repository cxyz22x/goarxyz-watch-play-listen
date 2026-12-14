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
Loading:"Loading ...",LogoLine1:"",LogoLine2:"",LogoLine3:"none",TapToStart:"TAP TO START"
},Game:{
SelectPlayer:"Select Player",Win:"You win!",Lose:"You lose!",Score:"Score",Time:"Time",
changename:"CHANGE NAME",givenName:"Given Name",lastName:"Last Name",exNick:"e.g Harlow",exLast:"e.g Eeves",defNick:"Harlow",defLast:"Eeves",chapter:"Chapter %1",vnCh:"Ch. %1",requires1:"- Requires to finish chapter %1",requires2:"- Requires %1 diamonds",requires3:"- Requires %1 hearts",replayDesc:"Will you start from the beginning of the chapter?",settings:"SETTINGS",readnow:"READ NOW",selectDesign:"Select Appearance",select:"Select",selected:"Selected",confirm:"Confirm",replay:"REPLAY",paused:"PAUSED",
finish:"--End of Chat--",image:"Image.jpg"
},Buttons:{
ok:"OK",def:"Default",locked:"LOCKED",unlock:"UNLOCK",replay:"Replay",cancel:"Cancel","continue":"CONTINUE"
},Results:{
Title:"High score"
}
},fontReady=!1,fonts={
font1:"brlnsr"
},_t=function(b){
for(var c=b,d=1;
d<arguments.length;
d++)for(var f=!1;
!f;
){
var e=c.replace("%"+d,arguments[d]);
e!=c?c=e:f=!0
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
},
sfxIsPlaying:function(b){
return ig.soundHandler.sfxPlayer.soundList[b].playing()
},sfxVol:function(b,c){
ig.soundHandler.sfxPlayer.soundList[b].volume(c)
}
},stringToFunction=function(b){
b=b.split(".");
for(var c=window||this,d=0,f=b.length;
d<f;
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
for(var f=0;
f<b.length;
f++)d[b][b.charAt(f)]=f
}return d[b][c]
}var c=String.fromCharCode,
d={

},f={
compressToBase64:function(b){
if(null==b)return"";
b=f._compress(b,6,function(b){
return"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=".charAt(b)
});
switch(b.length%4){
default:case 0:return b;
case 1:return b+"===";
case 2:return b+"==";
case 3:return b+"="
}
},decompressFromBase64:function(c){
return null==c?"":""==c?null:f._decompress(c.length,32,function(d){
return b("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",c.charAt(d))
})
},compressToUTF16:function(b){
return null==
b?"":f._compress(b,15,function(b){
return c(b+32)
})+" "
},decompressFromUTF16:function(b){
return null==b?"":""==b?null:f._decompress(b.length,16384,function(c){
return b.charCodeAt(c)-32
})
},compressToUint8Array:function(b){
b=f.compress(b);
for(var c=new Uint8Array(2*b.length),d=0,n=b.length;
n>d;
d++){
var j=b.charCodeAt(d);
c[2*d]=j>>>8;
c[2*d+1]=j%256
}return c
},decompressFromUint8Array:function(b){
if(null===b||void 0===b)return f.decompress(b);
for(var d=Array(b.length/2),l=0,n=d.length;
n>l;
l++)d[l]=256*
b[2*l]+b[2*l+1];
var j=[];
return d.forEach(function(b){
j.push(c(b))
}),f.decompress(j.join(""))
},compressToEncodedURIComponent:function(b){
return null==b?"":f._compress(b,6,function(b){
return"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-$".charAt(b)
})
},decompressFromEncodedURIComponent:function(c){
return null==c?"":""==c?null:(c=c.replace(/ /g,"+"),f._decompress(c.length,32,function(d){
return b("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-$",c.charAt(d))
}))
},compress:function(b){
return f._compress(b,
16,function(b){
return c(b)
})
},_compress:function(b,c,d){
if(null==b)return"";
var f,j,p,q={

},r={

},s="",u="",t="",y=2,z=3,F=2,I=[],x=0,C=0;
for(p=0;
p<b.length;
p+=1)if(s=b.charAt(p),Object.prototype.hasOwnProperty.call(q,s)||(q[s]=z++,r[s]=!0),u=t+s,Object.prototype.hasOwnProperty.call(q,u))t=u;
else{
if(Object.prototype.hasOwnProperty.call(r,t)){
if(256>t.charCodeAt(0)){
for(f=0;
F>f;
f++)x<<=1,C==c-1?(C=0,I.push(d(x)),x=0):C++;
j=t.charCodeAt(0);
for(f=0;
8>f;
f++)x=x<<1|1&j,C==c-1?(C=0,I.push(d(x)),x=0):C++,
j>>=1
}else{
j=1;
for(f=0;
F>f;
f++)x=x<<1|j,C==c-1?(C=0,I.push(d(x)),x=0):C++,j=0;
j=t.charCodeAt(0);
for(f=0;
16>f;
f++)x=x<<1|1&j,C==c-1?(C=0,I.push(d(x)),x=0):C++,j>>=1
}y--;
0==y&&(y=Math.pow(2,F),F++);
delete r[t]
}else{
j=q[t];
for(f=0;
F>f;
f++)x=x<<1|1&j,C==c-1?(C=0,I.push(d(x)),x=0):C++,j>>=1
}y--;
0==y&&(y=Math.pow(2,F),F++);
q[u]=z++;
t=String(s)
}if(""!==t){
if(Object.prototype.hasOwnProperty.call(r,t)){
if(256>t.charCodeAt(0)){
for(f=0;
F>f;
f++)x<<=1,C==c-1?(C=0,I.push(d(x)),x=0):C++;
j=t.charCodeAt(0);
for(f=
0;
8>f;
f++)x=x<<1|1&j,C==c-1?(C=0,I.push(d(x)),x=0):C++,j>>=1
}else{
j=1;
for(f=0;
F>f;
f++)x=x<<1|j,C==c-1?(C=0,I.push(d(x)),x=0):C++,j=0;
j=t.charCodeAt(0);
for(f=0;
16>f;
f++)x=x<<1|1&j,C==c-1?(C=0,I.push(d(x)),x=0):C++,j>>=1
}y--;
0==y&&(y=Math.pow(2,F),F++);
delete r[t]
}else{
j=q[t];
for(f=0;
F>f;
f++)x=x<<1|1&j,C==c-1?(C=0,I.push(d(x)),x=0):C++,j>>=1
}y--;
0==y&&(Math.pow(2,F),F++)
}j=2;
for(f=0;
F>f;
f++)x=x<<1|1&j,C==c-1?(C=0,I.push(d(x)),x=0):C++,j>>=1;
for(;
){
if(x<<=1,C==c-1){
I.push(d(x));
break
}C++
}return I.join("")
},
decompress:function(b){
return null==b?"":""==b?null:f._decompress(b.length,32768,function(c){
return b.charCodeAt(c)
})
},_decompress:function(b,d,f){
var n,j,p,q,r,s,u=[],t=4,y=4,z=3;
j="";
var F=[],I=f(0),x=d,C=1;
for(n=0;
3>n;
n+=1)u[n]=n;
j=0;
q=Math.pow(2,2);
for(r=1;
r!=q;
)p=I&x,x>>=1,0==x&&(x=d,I=f(C++)),j|=(0<p?1:0)*r,r<<=1;
switch(j){
case 0:j=0;
q=Math.pow(2,8);
for(r=1;
r!=q;
)p=I&x,x>>=1,0==x&&(x=d,I=f(C++)),j|=(0<p?1:0)*r,r<<=1;
s=c(j);
break;
case 1:j=0;
q=Math.pow(2,16);
for(r=1;
r!=q;
)p=I&x,x>>=1,0==x&&(x=
d,I=f(C++)),j|=(0<p?1:0)*r,r<<=1;
s=c(j);
break;
case 2:return""
}n=u[3]=s;
for(F.push(s);
){
if(C>b)return"";
j=0;
q=Math.pow(2,z);
for(r=1;
r!=q;
)p=I&x,x>>=1,0==x&&(x=d,I=f(C++)),j|=(0<p?1:0)*r,r<<=1;
switch(s=j){
case 0:j=0;
q=Math.pow(2,8);
for(r=1;
r!=q;
)p=I&x,x>>=1,0==x&&(x=d,I=f(C++)),j|=(0<p?1:0)*r,r<<=1;
u[y++]=c(j);
s=y-1;
t--;
break;
case 1:j=0;
q=Math.pow(2,16);
for(r=1;
r!=q;
)p=I&x,x>>=1,0==x&&(x=d,I=f(C++)),j|=(0<p?1:0)*r,r<<=1;
u[y++]=c(j);
s=y-1;
t--;
break;
case 2:return F.join("")
}if(0==t&&(t=Math.pow(2,z),
z++),u[s])j=u[s];
else{
if(s!==y)return null;
j=n+n.charAt(0)
}F.push(j);
u[y++]=n+j.charAt(0);
t--;
n=j;
0==t&&(t=Math.pow(2,z),z++)
}
}
};
return f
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
f=document.createElement("span");
f.innerText="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
l.appendChild(f);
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
"cursive","fantasy"],f=null;
return{
onFontLoaded:function(d,f,l,n){
if(d){
var j=n&&n.msInterval?n.msInterval:100,p=n&&n.msTimeout?n.msTimeout:2E3;
if(f||l){
if(c||b(),this.isFontLoaded(d))return void(f&&f(d));
var q=this,r=(new Date).getTime(),s=setInterval(function(){
if(q.isFontLoaded(d))return clearInterval(s),void f(d);
(new Date).getTime()-r>p&&(clearInterval(s),l&&l(d))
},j)
}
}
},isFontLoaded:function(e){
var g=0,l=0;
c||b();
for(var n=0;
n<d.length;
++n){
if(f.style.fontFamily='"'+e+'",'+d[n],g=f.offsetWidth,
0<n&&g!=l)return!1;
l=g
}return!0
},whichFont:function(b){
b=(b instanceof Element?window.getComputedStyle(b).getPropertyValue("font-family"):window.jQuery?$(b).css("font-family"):"").split(",");
for(var c=b.shift();
c;
){
for(var c=c.replace(/^\s*['"]?\s*([^'"]*)\s*['"]?\s*$/,"$1"),f=0;
f<d.length;
f++)if(c==d[f])return c;
if(this.isFontLoaded(c))return c;
c=b.shift()
}return null
}
}
}();
var _SPRITESHEET={
"harlow-casual":{
frames:[{
frame:{
y:1,x:1,w:219,h:425
},rotated:!1,filename:"harlow-casual/0",trimmed:!1,sourceSize:{
h:425,w:219
},spriteSourceSize:{
y:0,x:0,w:219,h:425
}
},{
frame:{
y:1,x:222,w:219,h:425
},rotated:!1,filename:"harlow-casual/1",trimmed:!1,sourceSize:{
h:425,w:219
},spriteSourceSize:{
y:0,x:0,w:219,h:425
}
},{
frame:{
y:1,x:443,w:219,h:425
},rotated:!1,filename:"harlow-casual/2",trimmed:!1,sourceSize:{
h:425,w:219
},spriteSourceSize:{
y:0,x:0,w:219,h:425
}
},{
frame:{
y:1,x:664,w:219,h:425
},
rotated:!1,filename:"harlow-casual/3",trimmed:!1,sourceSize:{
h:425,w:219
},spriteSourceSize:{
y:0,x:0,w:219,h:425
}
},{
frame:{
y:1,x:885,w:219,h:425
},rotated:!1,filename:"harlow-casual/4",trimmed:!1,sourceSize:{
h:425,w:219
},spriteSourceSize:{
y:0,x:0,w:219,h:425
}
},{
frame:{
y:1,x:1106,w:219,h:425
},rotated:!1,filename:"harlow-casual/5",trimmed:!1,sourceSize:{
h:425,w:219
},spriteSourceSize:{
y:0,x:0,w:219,h:425
}
},{
frame:{
y:1,x:1327,w:219,h:425
},rotated:!1,filename:"harlow-casual/6",trimmed:!1,sourceSize:{
h:425,
w:219
},spriteSourceSize:{
y:0,x:0,w:219,h:425
}
}]
},"harlow-casual2":{
frames:[{
frame:{
y:1,x:1,w:219,h:425
},rotated:!1,filename:"harlow-casual2/0",trimmed:!1,sourceSize:{
h:425,w:219
},spriteSourceSize:{
y:0,x:0,w:219,h:425
}
},{
frame:{
y:1,x:222,w:219,h:425
},rotated:!1,filename:"harlow-casual2/1",trimmed:!1,sourceSize:{
h:425,w:219
},spriteSourceSize:{
y:0,x:0,w:219,h:425
}
},{
frame:{
y:1,x:443,w:219,h:425
},rotated:!1,filename:"harlow-casual2/2",trimmed:!1,sourceSize:{
h:425,w:219
},spriteSourceSize:{
y:0,x:0,w:219,
h:425
}
},{
frame:{
y:1,x:664,w:219,h:425
},rotated:!1,filename:"harlow-casual2/3",trimmed:!1,sourceSize:{
h:425,w:219
},spriteSourceSize:{
y:0,x:0,w:219,h:425
}
},{
frame:{
y:1,x:885,w:219,h:425
},rotated:!1,filename:"harlow-casual2/4",trimmed:!1,sourceSize:{
h:425,w:219
},spriteSourceSize:{
y:0,x:0,w:219,h:425
}
},{
frame:{
y:1,x:1106,w:219,h:425
},rotated:!1,filename:"harlow-casual2/5",trimmed:!1,sourceSize:{
h:425,w:219
},spriteSourceSize:{
y:0,x:0,w:219,h:425
}
},{
frame:{
y:1,x:1327,w:219,h:425
},rotated:!1,filename:"harlow-casual2/6",
trimmed:!1,sourceSize:{
h:425,w:219
},spriteSourceSize:{
y:0,x:0,w:219,h:425
}
}]
},"harlow-cat":{
frames:[{
frame:{
y:1,x:1,w:272,h:441
},rotated:!1,filename:"harlow-cat/0",trimmed:!1,sourceSize:{
h:441,w:272
},spriteSourceSize:{
y:0,x:0,w:272,h:441
}
},{
frame:{
y:1,x:275,w:272,h:441
},rotated:!1,filename:"harlow-cat/1",trimmed:!1,sourceSize:{
h:441,w:272
},spriteSourceSize:{
y:0,x:0,w:272,h:441
}
},{
frame:{
y:1,x:549,w:272,h:441
},rotated:!1,filename:"harlow-cat/2",trimmed:!1,sourceSize:{
h:441,w:272
},spriteSourceSize:{
y:0,
x:0,w:272,h:441
}
},{
frame:{
y:1,x:823,w:272,h:441
},rotated:!1,filename:"harlow-cat/3",trimmed:!1,sourceSize:{
h:441,w:272
},spriteSourceSize:{
y:0,x:0,w:272,h:441
}
},{
frame:{
y:1,x:1097,w:272,h:441
},rotated:!1,filename:"harlow-cat/4",trimmed:!1,sourceSize:{
h:441,w:272
},spriteSourceSize:{
y:0,x:0,w:272,h:441
}
},{
frame:{
y:1,x:1371,w:272,h:441
},rotated:!1,filename:"harlow-cat/5",trimmed:!1,sourceSize:{
h:441,w:272
},spriteSourceSize:{
y:0,x:0,w:272,h:441
}
},{
frame:{
y:1,x:1645,w:272,h:441
},rotated:!1,filename:"harlow-cat/6",
trimmed:!1,sourceSize:{
h:441,w:272
},spriteSourceSize:{
y:0,x:0,w:272,h:441
}
}]
},"harlow-fox":{
frames:[{
frame:{
y:1,x:1,w:272,h:441
},rotated:!1,filename:"harlow-fox/0",trimmed:!1,sourceSize:{
h:441,w:272
},spriteSourceSize:{
y:0,x:0,w:272,h:441
}
},{
frame:{
y:1,x:275,w:272,h:441
},rotated:!1,filename:"harlow-fox/1",trimmed:!1,sourceSize:{
h:441,w:272
},spriteSourceSize:{
y:0,x:0,w:272,h:441
}
},{
frame:{
y:1,x:549,w:272,h:441
},rotated:!1,filename:"harlow-fox/2",trimmed:!1,sourceSize:{
h:441,w:272
},spriteSourceSize:{
y:0,
x:0,w:272,h:441
}
},{
frame:{
y:1,x:823,w:272,h:441
},rotated:!1,filename:"harlow-fox/3",trimmed:!1,sourceSize:{
h:441,w:272
},spriteSourceSize:{
y:0,x:0,w:272,h:441
}
},{
frame:{
y:1,x:1097,w:272,h:441
},rotated:!1,filename:"harlow-fox/4",trimmed:!1,sourceSize:{
h:441,w:272
},spriteSourceSize:{
y:0,x:0,w:272,h:441
}
},{
frame:{
y:1,x:1371,w:272,h:441
},rotated:!1,filename:"harlow-fox/5",trimmed:!1,sourceSize:{
h:441,w:272
},spriteSourceSize:{
y:0,x:0,w:272,h:441
}
},{
frame:{
y:1,x:1645,w:272,h:441
},rotated:!1,filename:"harlow-fox/6",
trimmed:!1,sourceSize:{
h:441,w:272
},spriteSourceSize:{
y:0,x:0,w:272,h:441
}
}]
},ingame:{
frames:[{
frame:{
y:980,x:1363,w:270,h:53
},rotated:!1,filename:"ingame/buttons/button-changename",trimmed:!1,sourceSize:{
h:53,w:270
},spriteSourceSize:{
y:0,x:0,w:270,h:53
}
},{
frame:{
y:982,x:1035,w:162,h:51
},rotated:!1,filename:"ingame/buttons/button-plain3-off",trimmed:!1,sourceSize:{
h:51,w:162
},spriteSourceSize:{
y:0,x:0,w:162,h:51
}
},{
frame:{
y:982,x:1199,w:162,h:51
},rotated:!1,filename:"ingame/buttons/button-plain3",
trimmed:!1,sourceSize:{
h:51,w:162
},spriteSourceSize:{
y:0,x:0,w:162,h:51
}
},{
frame:{
y:982,x:445,w:293,h:51
},rotated:!1,filename:"ingame/buttons/button-plain4-off",trimmed:!1,sourceSize:{
h:51,w:293
},spriteSourceSize:{
y:0,x:0,w:293,h:51
}
},{
frame:{
y:982,x:740,w:293,h:51
},rotated:!1,filename:"ingame/buttons/button-plain4",trimmed:!1,sourceSize:{
h:51,w:293
},spriteSourceSize:{
y:0,x:0,w:293,h:51
}
},{
frame:{
y:249,x:1944,w:75,h:75
},rotated:!1,filename:"ingame/buttons/circle-btn",trimmed:!1,sourceSize:{
h:75,w:75
},
spriteSourceSize:{
y:0,x:0,w:75,h:75
}
},{
frame:{
y:326,x:1944,w:75,h:75
},rotated:!1,filename:"ingame/buttons/home-btn",trimmed:!1,sourceSize:{
h:75,w:75
},spriteSourceSize:{
y:0,x:0,w:75,h:75
}
},{
frame:{
y:962,x:1791,w:85,h:53
},rotated:!1,filename:"ingame/buttons/more-games",trimmed:!1,sourceSize:{
h:53,w:85
},spriteSourceSize:{
y:0,x:0,w:85,h:53
}
},{
frame:{
y:909,x:1937,w:37,h:36
},rotated:!1,filename:"ingame/buttons/replay-btn",trimmed:!1,sourceSize:{
h:36,w:37
},spriteSourceSize:{
y:0,x:0,w:37,h:36
}
},{
frame:{
y:403,
x:1944,w:49,h:51
},rotated:!1,filename:"ingame/buttons/settings",trimmed:!1,sourceSize:{
h:51,w:49
},spriteSourceSize:{
y:0,x:0,w:49,h:51
}
},{
frame:{
y:1,x:445,w:526,h:246
},rotated:!1,filename:"ingame/chapters/locked",trimmed:!1,sourceSize:{
h:246,w:526
},spriteSourceSize:{
y:0,x:0,w:526,h:246
}
},{
frame:{
y:1,x:973,w:526,h:246
},rotated:!1,filename:"ingame/chapters/new-story",trimmed:!1,sourceSize:{
h:246,w:526
},spriteSourceSize:{
y:0,x:0,w:526,h:246
}
},{
frame:{
y:1,x:1501,w:526,h:246
},rotated:!1,filename:"ingame/chapters/story1",
trimmed:!1,sourceSize:{
h:246,w:526
},spriteSourceSize:{
y:0,x:0,w:526,h:246
}
},{
frame:{
y:249,x:445,w:526,h:246
},rotated:!1,filename:"ingame/chapters/story2",trimmed:!1,sourceSize:{
h:246,w:526
},spriteSourceSize:{
y:0,x:0,w:526,h:246
}
},{
frame:{
y:497,x:445,w:526,h:246
},rotated:!1,filename:"ingame/chapters/story3",trimmed:!1,sourceSize:{
h:246,w:526
},spriteSourceSize:{
y:0,x:0,w:526,h:246
}
},{
frame:{
y:249,x:973,w:526,h:246
},rotated:!1,filename:"ingame/chapters/story4",trimmed:!1,sourceSize:{
h:246,w:526
},spriteSourceSize:{
y:0,
x:0,w:526,h:246
}
},{
frame:{
y:497,x:973,w:526,h:246
},rotated:!1,filename:"ingame/chapters/story5",trimmed:!1,sourceSize:{
h:246,w:526
},spriteSourceSize:{
y:0,x:0,w:526,h:246
}
},{
frame:{
y:781,x:1,w:442,h:235
},rotated:!1,filename:"ingame/chapters/substory1",trimmed:!1,sourceSize:{
h:235,w:442
},spriteSourceSize:{
y:0,x:0,w:442,h:235
}
},{
frame:{
y:745,x:445,w:442,h:235
},rotated:!1,filename:"ingame/chapters/substory2",trimmed:!1,sourceSize:{
h:235,w:442
},spriteSourceSize:{
y:0,x:0,w:442,h:235
}
},{
frame:{
y:745,x:889,
w:442,h:235
},rotated:!1,filename:"ingame/chapters/substory3",trimmed:!1,sourceSize:{
h:235,w:442
},spriteSourceSize:{
y:0,x:0,w:442,h:235
}
},{
frame:{
y:560,x:1501,w:442,h:235
},rotated:!1,filename:"ingame/chapters/substory4",trimmed:!1,sourceSize:{
h:235,w:442
},spriteSourceSize:{
y:0,x:0,w:442,h:235
}
},{
frame:{
y:745,x:1333,w:152,h:49
},rotated:!1,filename:"ingame/diamond",trimmed:!1,sourceSize:{
h:49,w:152
},spriteSourceSize:{
y:0,x:0,w:152,h:49
}
},{
frame:{
y:909,x:1784,w:151,h:51
},rotated:!1,filename:"ingame/heart",
trimmed:!1,sourceSize:{
h:51,w:151
},spriteSourceSize:{
y:0,x:0,w:151,h:51
}
},{
frame:{
y:456,x:1944,w:53,h:40
},rotated:!1,filename:"ingame/icon-dia",trimmed:!1,sourceSize:{
h:40,w:53
},spriteSourceSize:{
y:0,x:0,w:53,h:40
}
},{
frame:{
y:962,x:1878,w:52,h:43
},rotated:!1,filename:"ingame/icon-heart",trimmed:!1,sourceSize:{
h:43,w:52
},spriteSourceSize:{
y:0,x:0,w:52,h:43
}
},{
frame:{
y:797,x:1333,w:449,h:163
},rotated:!1,filename:"ingame/logo",trimmed:!1,sourceSize:{
h:163,w:449
},spriteSourceSize:{
y:0,x:0,w:449,h:163
}
},
{
frame:{
y:1,x:1,w:442,h:467
},rotated:!1,filename:"ingame/panel-chapter",trimmed:!1,sourceSize:{
h:467,w:442
},spriteSourceSize:{
y:0,x:0,w:442,h:467
}
},{
frame:{
y:470,x:1,w:442,h:309
},rotated:!1,filename:"ingame/popup-bg",trimmed:!1,sourceSize:{
h:309,w:442
},spriteSourceSize:{
y:0,x:0,w:442,h:309
}
},{
frame:{
y:1018,x:1,w:309,h:15
},rotated:!1,filename:"ingame/settings/bar-bg",trimmed:!1,sourceSize:{
h:15,w:309
},spriteSourceSize:{
y:0,x:0,w:309,h:15
}
},{
frame:{
y:962,x:1333,w:309,h:16
},rotated:!1,filename:"ingame/settings/bar",
trimmed:!1,sourceSize:{
h:16,w:309
},spriteSourceSize:{
y:0,x:0,w:309,h:16
}
},{
frame:{
y:249,x:1501,w:441,h:309
},rotated:!1,filename:"ingame/settings/bg",trimmed:!1,sourceSize:{
h:309,w:441
},spriteSourceSize:{
y:0,x:0,w:441,h:309
}
},{
frame:{
y:868,x:1982,w:22,h:30
},rotated:!1,filename:"ingame/settings/slider",trimmed:!1,sourceSize:{
h:30,w:22
},spriteSourceSize:{
y:0,x:0,w:22,h:30
}
},{
frame:{
y:962,x:1644,w:145,h:47
},rotated:!1,filename:"ingame/story",trimmed:!1,sourceSize:{
h:47,w:145
},spriteSourceSize:{
y:0,x:0,
w:145,h:47
}
},{
frame:{
y:797,x:1784,w:223,h:69
},rotated:!1,filename:"ingame/tags_locked",trimmed:!1,sourceSize:{
h:69,w:223
},spriteSourceSize:{
y:0,x:0,w:223,h:69
}
},{
frame:{
y:868,x:1784,w:196,h:39
},rotated:!1,filename:"ingame/txt-field",trimmed:!1,sourceSize:{
h:39,w:196
},spriteSourceSize:{
y:0,x:0,w:196,h:39
}
}]
},"kenneth-office":{
frames:[{
frame:{
y:1,x:1,w:288,h:472
},rotated:!1,filename:"kenneth-office/0",trimmed:!1,sourceSize:{
h:472,w:288
},spriteSourceSize:{
y:0,x:0,w:288,h:472
}
},{
frame:{
y:1,x:291,w:288,
h:472
},rotated:!1,filename:"kenneth-office/1",trimmed:!1,sourceSize:{
h:472,w:288
},spriteSourceSize:{
y:0,x:0,w:288,h:472
}
},{
frame:{
y:1,x:581,w:288,h:472
},rotated:!1,filename:"kenneth-office/2",trimmed:!1,sourceSize:{
h:472,w:288
},spriteSourceSize:{
y:0,x:0,w:288,h:472
}
},{
frame:{
y:1,x:871,w:288,h:472
},rotated:!1,filename:"kenneth-office/3",trimmed:!1,sourceSize:{
h:472,w:288
},spriteSourceSize:{
y:0,x:0,w:288,h:472
}
}]
},"kyle-dress":{
frames:[{
frame:{
y:1,x:1,w:242,h:421
},rotated:!1,filename:"kyle-dress/0",
trimmed:!1,sourceSize:{
h:421,w:242
},spriteSourceSize:{
y:0,x:0,w:242,h:421
}
},{
frame:{
y:1,x:245,w:242,h:421
},rotated:!1,filename:"kyle-dress/1",trimmed:!1,sourceSize:{
h:421,w:242
},spriteSourceSize:{
y:0,x:0,w:242,h:421
}
},{
frame:{
y:1,x:489,w:242,h:421
},rotated:!1,filename:"kyle-dress/2",trimmed:!1,sourceSize:{
h:421,w:242
},spriteSourceSize:{
y:0,x:0,w:242,h:421
}
},{
frame:{
y:1,x:733,w:242,h:421
},rotated:!1,filename:"kyle-dress/3",trimmed:!1,sourceSize:{
h:421,w:242
},spriteSourceSize:{
y:0,x:0,w:242,h:421
}
},
{
frame:{
y:1,x:977,w:242,h:421
},rotated:!1,filename:"kyle-dress/4",trimmed:!1,sourceSize:{
h:421,w:242
},spriteSourceSize:{
y:0,x:0,w:242,h:421
}
}]
},"kyle-work":{
frames:[{
frame:{
y:1,x:1,w:242,h:421
},rotated:!1,filename:"kyle-work/0",trimmed:!1,sourceSize:{
h:421,w:242
},spriteSourceSize:{
y:0,x:0,w:242,h:421
}
},{
frame:{
y:1,x:245,w:242,h:421
},rotated:!1,filename:"kyle-work/1",trimmed:!1,sourceSize:{
h:421,w:242
},spriteSourceSize:{
y:0,x:0,w:242,h:421
}
},{
frame:{
y:1,x:489,w:242,h:421
},rotated:!1,filename:"kyle-work/2",
trimmed:!1,sourceSize:{
h:421,w:242
},spriteSourceSize:{
y:0,x:0,w:242,h:421
}
},{
frame:{
y:1,x:733,w:242,h:421
},rotated:!1,filename:"kyle-work/3",trimmed:!1,sourceSize:{
h:421,w:242
},spriteSourceSize:{
y:0,x:0,w:242,h:421
}
},{
frame:{
y:1,x:977,w:242,h:421
},rotated:!1,filename:"kyle-work/4",trimmed:!1,sourceSize:{
h:421,w:242
},spriteSourceSize:{
y:0,x:0,w:242,h:421
}
}]
},"msg-img":{
frames:[{
frame:{
y:1,x:1,w:223,h:300
},rotated:!1,filename:"msg-img/harlow-cat",trimmed:!1,sourceSize:{
h:300,w:223
},spriteSourceSize:{
y:0,
x:0,w:223,h:300
}
},{
frame:{
y:303,x:1,w:223,h:300
},rotated:!1,filename:"msg-img/harlow-fox",trimmed:!1,sourceSize:{
h:300,w:223
},spriteSourceSize:{
y:0,x:0,w:223,h:300
}
}]
},"sandra-casual":{
frames:[{
frame:{
y:1,x:1,w:253,h:423
},rotated:!1,filename:"sandra-casual/0",trimmed:!1,sourceSize:{
h:423,w:253
},spriteSourceSize:{
y:0,x:0,w:253,h:423
}
}]
},ui:{
frames:[{
frame:{
y:1,x:1,w:328,h:323
},rotated:!1,filename:"ui/blue-neutral",trimmed:!1,sourceSize:{
h:323,w:328
},spriteSourceSize:{
y:0,x:0,w:328,h:323
}
},{
frame:{
y:1105,
x:445,w:364,h:57
},rotated:!1,filename:"ui/button-answer-clicked",trimmed:!1,sourceSize:{
h:57,w:364
},spriteSourceSize:{
y:0,x:0,w:364,h:57
}
},{
frame:{
y:1164,x:445,w:364,h:57
},rotated:!1,filename:"ui/button-answer",trimmed:!1,sourceSize:{
h:57,w:364
},spriteSourceSize:{
y:0,x:0,w:364,h:57
}
},{
frame:{
y:467,x:775,w:162,h:51
},rotated:!1,filename:"ui/button-plain",trimmed:!1,sourceSize:{
h:51,w:162
},spriteSourceSize:{
y:0,x:0,w:162,h:51
}
},{
frame:{
y:976,x:1,w:442,h:239
},rotated:!1,filename:"ui/chapter_completed_diamond",
trimmed:!1,sourceSize:{
h:239,w:442
},spriteSourceSize:{
y:0,x:0,w:442,h:239
}
},{
frame:{
y:326,x:331,w:442,h:239
},rotated:!1,filename:"ui/chapter_completed_heart",trimmed:!1,sourceSize:{
h:239,w:442
},spriteSourceSize:{
y:0,x:0,w:442,h:239
}
},{
frame:{
y:431,x:910,w:18,h:18
},rotated:!1,filename:"ui/chat-load-off",trimmed:!1,sourceSize:{
h:18,w:18
},spriteSourceSize:{
y:0,x:0,w:18,h:18
}
},{
frame:{
y:431,x:930,w:18,h:18
},rotated:!1,filename:"ui/chat-load-on",trimmed:!1,sourceSize:{
h:18,w:18
},spriteSourceSize:{
y:0,
x:0,w:18,h:18
}
},{
frame:{
y:567,x:331,w:530,h:197
},rotated:!1,filename:"ui/dialogue-box",trimmed:!1,sourceSize:{
h:197,w:530
},spriteSourceSize:{
y:0,x:0,w:530,h:197
}
},{
frame:{
y:766,x:331,w:530,h:197
},rotated:!1,filename:"ui/dialogue-box2",trimmed:!1,sourceSize:{
h:197,w:530
},spriteSourceSize:{
y:0,x:0,w:530,h:197
}
},{
frame:{
y:326,x:775,w:133,h:139
},rotated:!1,filename:"ui/finger1",trimmed:!1,sourceSize:{
h:139,w:133
},spriteSourceSize:{
y:0,x:0,w:133,h:139
}
},{
frame:{
y:520,x:863,w:133,h:139
},rotated:!1,filename:"ui/finger2",
trimmed:!1,sourceSize:{
h:139,w:133
},spriteSourceSize:{
y:0,x:0,w:133,h:139
}
},{
frame:{
y:965,x:445,w:540,h:68
},rotated:!1,filename:"ui/footer-bar",trimmed:!1,sourceSize:{
h:68,w:540
},spriteSourceSize:{
y:0,x:0,w:540,h:68
}
},{
frame:{
y:1,x:331,w:328,h:323
},rotated:!1,filename:"ui/green-happy",trimmed:!1,sourceSize:{
h:323,w:328
},spriteSourceSize:{
y:0,x:0,w:328,h:323
}
},{
frame:{
y:1,x:661,w:328,h:323
},rotated:!1,filename:"ui/grey-sad",trimmed:!1,sourceSize:{
h:323,w:328
},spriteSourceSize:{
y:0,x:0,w:328,h:323
}
},
{
frame:{
y:1035,x:445,w:540,h:68
},rotated:!1,filename:"ui/header-bar",trimmed:!1,sourceSize:{
h:68,w:540
},spriteSourceSize:{
y:0,x:0,w:540,h:68
}
},{
frame:{
y:403,x:910,w:81,h:26
},rotated:!1,filename:"ui/loading-bg",trimmed:!1,sourceSize:{
h:26,w:81
},spriteSourceSize:{
y:0,x:0,w:81,h:26
}
},{
frame:{
y:520,x:775,w:45,h:45
},rotated:!1,filename:"ui/name",trimmed:!1,sourceSize:{
h:45,w:45
},spriteSourceSize:{
y:0,x:0,w:45,h:45
}
},{
frame:{
y:326,x:1,w:328,h:323
},rotated:!1,filename:"ui/orange-shocked",trimmed:!1,sourceSize:{
h:323,
w:328
},spriteSourceSize:{
y:0,x:0,w:328,h:323
}
},{
frame:{
y:326,x:910,w:75,h:75
},rotated:!1,filename:"ui/play-btn",trimmed:!1,sourceSize:{
h:75,w:75
},spriteSourceSize:{
y:0,x:0,w:75,h:75
}
},{
frame:{
y:651,x:1,w:328,h:323
},rotated:!1,filename:"ui/red-angry",trimmed:!1,sourceSize:{
h:323,w:328
},spriteSourceSize:{
y:0,x:0,w:328,h:323
}
},{
frame:{
y:520,x:822,w:36,h:42
},rotated:!1,filename:"ui/send-msg",trimmed:!1,sourceSize:{
h:42,w:36
},spriteSourceSize:{
y:0,x:0,w:36,h:42
}
}]
}
};
var _STORIES=[{
title:"THE BEGINNING",intro:"A new job, in New York City. Life as an personal assistant couldn\u2019t get any worse! Or maybe, it\u2019s a blessing in disguise?",costDia:0,costHeart:0,replayCost:2,trueEndId:190,data:[{
no:1,bg:"elevator",content:"You walk into the building as punctual as ever and without a single hint of hope on your face.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!0,charaDatas:[{
enabled:!1,charaId:"none",imgName:"none",
animId:"none",frameX:7,frameY:1,x:270,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:1,tweenIn:{
type:"default",timer:0.3
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!0
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:2,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:2,bg:"elevator",content:"A typical start to a typical day... nothing ever changes around you.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",
isShaking:!1,charaDatas:[{
enabled:!1,charaId:"none",imgName:"none",animId:"none",frameX:4,frameY:1,x:270,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:1,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:3,actionNo:1,fame:0,wealth:0,health:0,text:"change appearance"
}]
},{
no:3,bg:"elevator",content:"Oh no! The elevator's about to close!",characterPos:-1,characterName:"Harlow",attitude:"normal",
animation:"none",bgPanning:"none",isShaking:!0,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"worried",frameX:7,frameY:1,x:160.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:1,tweenIn:{
type:"fromLeft",timer:0.3
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!0
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"run",out:"none"
}
},buttons:[{
scene:4,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:4,bg:"elevator",content:"You quicken your pace in an attempt to catch it.",
characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"worried",frameX:7,frameY:1,x:160.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:1,tweenIn:{
type:"toRight",timer:0.3
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"run",out:"none"
}
},buttons:[{
scene:5,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:5,bg:"elevator",
content:"No, no, no... I missed it by a second.",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"worried",frameX:7,frameY:1,x:160.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:1,tweenIn:{
type:"fromLeft",timer:0.3
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"run",out:"none"
}
},buttons:[{
scene:6,actionNo:0,fame:0,wealth:0,health:0,
text:"Tap To Continue"
}]
},{
no:6,bg:"elevator",content:"I really do have the most rotten luck in Manhattan. Geez. Nothing ever goes right for me.",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"worried",frameX:7,frameY:1,x:160.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:1,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",
sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:7,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:7,bg:"elevator",content:"You look at your wrist watch and check for the time.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:8,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:8,bg:"elevator",content:"Oh well, it's still pretty early. I can afford to wait a bit. Prepare for the worst they say.",
characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"disappointed",frameX:7,frameY:1,x:160.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:1,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:9,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:9,bg:"elevator",
content:"You shrug your shoulders and awkwardly stand in front of the elevator--",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:24,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:10,bg:"elevator",content:"Finally!",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,
charaId:"Harlow",imgName:"casual",animId:"disappointed",frameX:7,frameY:1,x:160.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:1,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"elevator",out:"none"
}
},buttons:[{
scene:11,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:11,bg:"elevator",content:"You step into the elevator and pushed your floor number, eagerly waiting for the doors to close.",characterPos:-1,
characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"disappointed",frameX:7,frameY:1,x:160.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:1,tweenIn:{
type:"none",timer:0.5
},tweenOut:{
type:"toRight",timer:0.5
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"walk"
}
},buttons:[{
scene:25,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:12,bg:"elevator",content:"Hold up! Please!",
characterPos:-1,characterName:"Mysterious",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!0,charaDatas:[{
enabled:!0,charaId:"Kenneth",imgName:"office",animId:"worried",frameX:4,frameY:1,x:126,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:1,tweenIn:{
type:"fromLeft",timer:0.3
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!0
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"run",out:"none"
}
},buttons:[{
scene:13,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:13,bg:"elevator",
content:"You quickly jam the open button in order to prevent the door from closing.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:14,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:14,bg:"elevator",content:"Whew! Thanks for holding the elevator, you really saved me! ",characterPos:-1,characterName:"Mysterious",attitude:"normal",animation:"none",
bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kenneth",imgName:"office",animId:"worried",frameX:4,frameY:1,x:20,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"fromLeft",timer:0.5
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"run",out:"none"
}
},buttons:[{
scene:28,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:15,bg:"elevator",content:"N-no problem. I didn't do much...",characterPos:-1,characterName:"Harlow",
attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"shy",frameX:7,frameY:1,x:266.5,y:192,scale:{
x:1,y:1
},charaBg:"neutral",posX:2,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:16,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:16,bg:"elevator",content:"Heh. A humble lady, I see.",characterPos:-1,
characterName:"Mysterious",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kenneth",imgName:"office",animId:"grin",frameX:4,frameY:1,x:20,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:17,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:17,bg:"elevator",content:"Oh, wait. I often see you on the elevator at this time but I've never really spoken to you.",
characterPos:-1,characterName:"Mysterious",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kenneth",imgName:"office",animId:"normal",frameX:4,frameY:1,x:20,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:18,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:18,bg:"elevator",
content:"My name's Ken Summers, it's nice to meet you.",characterPos:-1,characterName:"Kenneth",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kenneth",imgName:"office",animId:"normal",frameX:4,frameY:1,x:20,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:19,actionNo:0,fame:0,wealth:0,
health:0,text:"Tap To Continue"
}]
},{
no:19,bg:"elevator",content:"Ken extends one of his hands out towards you, offering a handshake. ",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:20,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:20,bg:"elevator",content:"Will you shake his hand?",characterPos:-1,characterName:"None",attitude:"normal",animation:"none",
bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:21,actionNo:0,fame:3,wealth:0,health:0,text:"Introduce yourself"
},{
scene:22,actionNo:0,fame:0,wealth:1,health:0,text:"Stay quiet"
},{
scene:191,actionNo:0,fame:0,wealth:0,health:0,text:"Look away."
},{
scene:202,actionNo:0,fame:0,wealth:0,health:0,text:"Refuse the handshake."
}]
},{
no:21,bg:"elevator",content:"H-hi. I'm %1... %1 %2.",characterPos:-1,characterName:"Harlow",attitude:"normal",
animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"shy",frameX:7,frameY:1,x:266.5,y:192,scale:{
x:1,y:1
},charaBg:"happy",posX:2,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:34,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:22,bg:"elevator",content:"...",characterPos:-1,characterName:"None",attitude:"normal",
animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"shy",frameX:7,frameY:1,x:266.5,y:192,scale:{
x:1,y:1
},charaBg:"neutral",posX:2,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:23,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:23,bg:"elevator",content:"Ken notices your discomfort and retracts his hand, scratching his head in embarrassment.",
characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:26,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:24,bg:"elevator",content:"--as each floor lit up all the way to the top and back down.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",
out:"none"
}
},buttons:[{
scene:10,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:25,bg:"elevator",content:"Suddenly a haggard and hitched voice calls out to you.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:12,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:26,bg:"elevator",content:"Sorry about that. I must be making you uncomfortable, huh?",
characterPos:-1,characterName:"Kenneth",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kenneth",imgName:"office",animId:"grin",frameX:4,frameY:1,x:20,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:27,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:27,bg:"elevator",
content:"N-not at all!",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"worried",frameX:7,frameY:1,x:266.5,y:192,scale:{
x:1,y:1
},charaBg:"neutral",posX:2,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!0,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:29,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},
{
no:28,bg:"elevator",content:"My boss would've been so pissed if I didn't get this back to him on time.",characterPos:-1,characterName:"Mysterious",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kenneth",imgName:"office",animId:"worried",frameX:4,frameY:1,x:20,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},
buttons:[{
scene:15,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:29,bg:"elevator",content:"I'm just bad at reacting to people.",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"shy",frameX:7,frameY:1,x:266.5,y:192,scale:{
x:1,y:1
},charaBg:"neutral",posX:2,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",
sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:30,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:30,bg:"elevator",content:"Is that so?",characterPos:-1,characterName:"Kenneth",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kenneth",imgName:"office",animId:"surprised",frameX:4,frameY:1,x:20,y:192,scale:{
x:-1,y:1
},charaBg:"shocked",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!0,isShaking:!1
}],soundDatas:{
bgm:"peaceful",
sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:31,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:31,bg:"elevator",content:"Don't worry about it then. I still want to know your name if that's okay.",characterPos:-1,characterName:"Kenneth",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kenneth",imgName:"office",animId:"normal",frameX:4,frameY:1,x:20,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"default",
timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:32,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:32,bg:"elevator",content:"I'm %1... %1 %2.",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"shy",frameX:7,frameY:1,x:266.5,y:192,scale:{
x:1,y:1
},charaBg:"happy",posX:2,tweenIn:{
type:"default",timer:0
},
tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:33,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:33,bg:"elevator",content:"You finally managed to blurt your name out after a while.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:35,actionNo:0,fame:0,wealth:0,
health:0,text:"Tap To Continue"
}]
},{
no:34,bg:"elevator",content:"You hesitate to take his hand, but went through with it and gave him a weak handshake.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:33,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:35,bg:"elevator",content:"Ken's a nice person, you've seen him helping people out a lot and he's always smiling... ",
characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:36,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:36,bg:"elevator",content:"Which is probably the reason why you started liking him.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",
out:"none"
}
},buttons:[{
scene:37,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:37,bg:"elevator",content:"He's like a breath of fresh air, a ray of sunshine in your arguably monochromatic life. ",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:216,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:38,bg:"elevator",content:"Nice to meet you, Ms. %2. ",
characterPos:-1,characterName:"Kenneth",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kenneth",imgName:"office",animId:"grin",frameX:4,frameY:1,x:20,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:39,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:39,bg:"elevator",
content:"You continued having a pleasant chat with him.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:40,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:40,bg:"elevator",content:"Though you didn't say as much as you would've wanted, he didn't seem to mind at all.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",
isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:221,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:41,bg:"elevator",content:"True enough, the elevator soon came to a screeching halt and you were pulled out of your dream and back to reality.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"elevator",out:"none"
}
},buttons:[{
scene:42,
actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:42,bg:"elevator",content:"Well, this is my stop. I'll see you later, %1. It was very nice to meet you.",characterPos:-1,characterName:"Kenneth",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kenneth",imgName:"office",animId:"normal",frameX:4,frameY:1,x:20,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,
isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:43,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:43,bg:"elevator",content:"Uh, yeah. It was nice to meet you too...",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"shy",frameX:7,frameY:1,x:266.5,y:192,scale:{
x:1,y:1
},charaBg:"neutral",posX:2,tweenIn:{
type:"default",timer:0
},
tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:44,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:44,bg:"elevator",content:"Good luck out there!",characterPos:-1,characterName:"Kenneth",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kenneth",imgName:"office",animId:"grin",frameX:4,frameY:1,x:20,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,
tweenIn:{
type:"flipImg",timer:0
},tweenOut:{
type:"toLeft",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"walk"
}
},buttons:[{
scene:45,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:45,bg:"elevator",content:"The elevator closes shut, leaving you all alone.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:46,
actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:46,bg:"elevator",content:"You never thought you'd ever have a chance to talk to Ken.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:53,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:48,bg:"office",content:"Okay, here comes another. You can do this, %1. Just survive. You'll be fine. Just fine.",
characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"worried",frameX:7,frameY:1,x:266.5,y:192,scale:{
x:1,y:1
},charaBg:"neutral",posX:2,tweenIn:{
type:"default",timer:0.5
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:49,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:49,bg:"office",
content:"You exit the elevator and enter the world of Reid Fashion.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"worried",frameX:7,frameY:1,x:266.5,y:192,scale:{
x:1,y:1
},charaBg:"neutral",posX:2,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"toLeft",timer:0.5
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"walk"
}
},buttons:[{
scene:50,actionNo:0,fame:0,
wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:50,bg:"office",content:"A prolific company on all things fashion, spearheaded by none other than Sandra Reid herself. ",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:51,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:51,bg:"office",content:"The goddess of fashion, art and beauty. Someone you respect and idolize.",
characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:52,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:52,bg:"office",content:"Oh %1, you're here early.",characterPos:-1,characterName:"Kyle",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kyle",imgName:"casual",animId:"smile",frameX:5,frameY:1,x:254,
y:192,scale:{
x:1,y:1
},charaBg:"neutral",posX:2,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:54,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:53,bg:"elevator",content:"Afterall he works for a different boss and another company all together. ",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],
soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:48,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:54,bg:"office",content:"Hi, Kylie. Good morning.",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"worried",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"fromLeft",timer:0.8
},tweenOut:{
type:"none",
timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"walk",out:"none"
}
},buttons:[{
scene:55,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:55,bg:"office",content:"Ms. Reid wanted the designs on her desk before she gets here...",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"normal",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",
posX:0,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:72,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:56,bg:"office",content:"You're diligent as always.",characterPos:-1,characterName:"Kyle",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kyle",imgName:"casual",animId:"smile",frameX:5,frameY:1,x:254,y:192,scale:{
x:1,
y:1
},charaBg:"neutral",posX:2,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:57,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:57,bg:"office",content:"Unfortunately, Ms. Reid isn't coming in today. ",characterPos:-1,characterName:"Kyle",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kyle",imgName:"casual",animId:"normal",
frameX:5,frameY:1,x:254,y:192,scale:{
x:1,y:1
},charaBg:"neutral",posX:2,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:58,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:58,bg:"office",content:"She has some business to deal with though she did leave this for you to do.",characterPos:-1,characterName:"Kyle",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,
charaDatas:[{
enabled:!0,charaId:"Kyle",imgName:"casual",animId:"normal",frameX:5,frameY:1,x:254,y:192,scale:{
x:1,y:1
},charaBg:"neutral",posX:2,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:59,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:59,bg:"office",content:"Kylie hands you a long list of things that needed to be done. ",characterPos:-1,characterName:"none",
attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:60,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:60,bg:"office",content:"You scan through the pages and worry spreads across your face. It was a lot of work... too much.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",
out:"none"
}
},buttons:[{
scene:61,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:61,bg:"office",content:"Did she give a deadline for this?",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"disappointed",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"sad",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],
soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:62,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:62,bg:"office",content:"Yes, today.",characterPos:-1,characterName:"Kyle",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kyle",imgName:"casual",animId:"normal",frameX:5,frameY:1,x:254,y:192,scale:{
x:1,y:1
},charaBg:"neutral",posX:2,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,
isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:63,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:63,bg:"office",content:"What? But... that's impossible. I'll need two or three for this.",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"worried",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"shocked",posX:0,tweenIn:{
type:"default",
timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!0,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"ding",out:"none"
}
},buttons:[{
scene:64,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:64,bg:"office",content:"I'm sorry, %1. I know it'll be tough but it's Ms. Reid's orders. ",characterPos:-1,characterName:"Kyle",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kyle",imgName:"casual",animId:"normal",frameX:5,frameY:1,x:254,
y:192,scale:{
x:1,y:1
},charaBg:"neutral",posX:2,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:65,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:65,bg:"office",content:"You wouldn't want to disappoint her now, would you?",characterPos:-1,characterName:"Kyle",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kyle",imgName:"casual",
animId:"smile",frameX:5,frameY:1,x:254,y:192,scale:{
x:1,y:1
},charaBg:"neutral",posX:2,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:66,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:66,bg:"office",content:"...No.",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!0,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",
animId:"dejected",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"sad",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!0
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:67,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:67,bg:"office",content:"Good. You better hop to it then.",characterPos:-1,characterName:"Kyle",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,
charaId:"Kyle",imgName:"casual",animId:"smile",frameX:5,frameY:1,x:254,y:192,scale:{
x:1,y:1
},charaBg:"neutral",posX:2,tweenIn:{
type:"flipImg",timer:0.3
},tweenOut:{
type:"toRight",timer:0.5
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"walk"
}
},buttons:[{
scene:68,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:68,bg:"office",content:"Kylie starts walking away, then suddenly turns around.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",
bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kyle",imgName:"casual",animId:"smile",frameX:5,frameY:1,x:254,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:2,tweenIn:{
type:"fromLeft",timer:0.5
},tweenOut:{
type:"flipImg",timer:0.3
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:69,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:69,bg:"office",content:"Oh, make sure to give it to me when you're done.",characterPos:-1,
characterName:"Kyle",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kyle",imgName:"casual",animId:"smile",frameX:5,frameY:1,x:254,y:192,scale:{
x:1,y:1
},charaBg:"neutral",posX:2,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:70,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:70,bg:"office",content:"Okay.",characterPos:-1,
characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"dejected",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"sad",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"walk"
}
},buttons:[{
scene:71,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:71,bg:"office",content:"You head over to your desk and started on your work.",
characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:73,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:72,bg:"office",content:"And I didn't want her to get mad so early in the morning so...",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",
animId:"normal",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:56,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:73,bg:"office",content:"There's not much time to waste if you ever want to finish today.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",
isShaking:!1,charaDatas:[{
enabled:!1,charaId:"none",imgName:"none",animId:"none",frameX:1,frameY:1,x:0,y:192,scale:{
x:1,y:1
},charaBg:"",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:225,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:74,bg:"office",content:"There's still so much... what a disaster.",characterPos:-1,characterName:"Harlow",attitude:"normal",
animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"dejected",frameX:7,frameY:1,x:160.5,y:192,scale:{
x:1,y:1
},charaBg:"sad",posX:1,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:75,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:75,bg:"office",content:"No lunch break for me then. I guess I earned a bathroom break, at least.",
characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"disappointed",frameX:7,frameY:1,x:160.5,y:192,scale:{
x:1,y:1
},charaBg:"sad",posX:1,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"toLeft",timer:0.5
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"walk"
}
},buttons:[{
scene:76,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:76,bg:"office",
content:"You left your desk and headed for the women's restroom to freshen up a bit. ",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:77,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:77,bg:"office",content:"Your stomach will be grumbling all day, but you can at least do your bladder a favor.",characterPos:-1,characterName:"none",attitude:"normal",
animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:78,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:78,bg:"comfortRoom",content:"You hear two women chatting just outside of the door and inching closer with every word. ",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:79,
actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:79,bg:"comfortRoom",content:"Without realizing it, you instinctively hide in one of the cubicles.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:80,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:80,bg:"comfortRoom",content:"Kylie, you've been pretty lax all day. Don't you have work to do?",
characterPos:-1,characterName:"Mysterious",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:81,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:81,bg:"comfortRoom",content:"Hahaha! You noticed? I just slid them in with %1's work.",characterPos:-1,characterName:"Kyle",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!0,charaDatas:[{
enabled:!0,charaId:"Kyle",imgName:"casual",
animId:"laugh",frameX:5,frameY:1,x:42,y:192,scale:{
x:-1,y:1
},charaBg:"happy",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!0
}],soundDatas:{
bgm:"none",sfx:{
"in":"ding",out:"none"
}
},buttons:[{
scene:82,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:82,bg:"comfortRoom",content:"She's so gullible. ",characterPos:-1,characterName:"Kyle",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kyle",
imgName:"casual",animId:"smile",frameX:5,frameY:1,x:42,y:192,scale:{
x:-1,y:1
},charaBg:"happy",posX:0,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"none",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:83,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:83,bg:"comfortRoom",content:"Just drop Sandra Reid's name and she'll gladly do anything without asking questions.",characterPos:-1,characterName:"Kyle",attitude:"normal",animation:"none",
bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kyle",imgName:"casual",animId:"smile",frameX:5,frameY:1,x:42,y:192,scale:{
x:-1,y:1
},charaBg:"happy",posX:0,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"none",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:84,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:84,bg:"comfortRoom",content:"Damn, girl. That's cruel and smart!",characterPos:-1,characterName:"Mysterious",
attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"none",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:85,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:85,bg:"comfortRoom",content:"Well, you know me! Besides, she deserves it for being so naive. ",characterPos:-1,characterName:"Kyle",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kyle",imgName:"casual",animId:"smile",frameX:5,frameY:1,
x:42,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"none",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:86,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:86,bg:"comfortRoom",content:"This should teach her a lesson and if not, heh, I get to dump more work on her. ",characterPos:-1,characterName:"Kyle",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,
charaId:"Kyle",imgName:"casual",animId:"smile",frameX:5,frameY:1,x:42,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"none",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:233,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:87,bg:"comfortRoom",content:"By the way...",characterPos:-1,characterName:"Kyle",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,
charaId:"Kyle",imgName:"casual",animId:"smile",frameX:5,frameY:1,x:42,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"dramatic",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:88,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:88,bg:"comfortRoom",content:"You could hear Kylie and her friend continue their conversation as they leave the restroom.",characterPos:-1,characterName:"none",
attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"dramatic",sfx:{
"in":"walk",out:"none"
}
},buttons:[{
scene:89,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:89,bg:"comfortRoom",content:"Damn it. I knew it was too much work for one person.",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"disappointed",frameX:7,frameY:1,
x:266.5,y:192,scale:{
x:1,y:1
},charaBg:"sad",posX:2,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"dramatic",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:90,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:90,bg:"comfortRoom",content:"What have I ever done to her? *sniff*",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!0,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",
animId:"cry",frameX:7,frameY:1,x:266.5,y:192,scale:{
x:1,y:1
},charaBg:"sad",posX:2,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!0
}],soundDatas:{
bgm:"dramatic",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:91,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:91,bg:"comfortRoom",content:"No, I can't. You're still at work, %1. Pull yourself together. ",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,
charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"cry",frameX:7,frameY:1,x:266.5,y:192,scale:{
x:1,y:1
},charaBg:"sad",posX:2,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"dramatic",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:92,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:92,bg:"comfortRoom",content:"Just get through the day and you can let it all out at home.",characterPos:-1,characterName:"Harlow",
attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"cry",frameX:7,frameY:1,x:266.5,y:192,scale:{
x:1,y:1
},charaBg:"sad",posX:2,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"dramatic",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:93,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:93,bg:"comfortRoom",content:"You try pulled yourself together as much as you could--",
characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"dramatic",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:123,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:94,bg:"office",content:"A couple more hours were spent in silent compliance, toiling away in both yours and Kylie's work. ",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",
sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:95,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:95,bg:"office",content:"However, the peace was short-lived and soon you see Kylie approaching.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:96,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:96,bg:"office",content:"Hey, %1. Did you finish your work?",
characterPos:-1,characterName:"Kyle",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kyle",imgName:"casual",animId:"smile",frameX:5,frameY:1,x:254,y:192,scale:{
x:1,y:1
},charaBg:"neutral",posX:2,tweenIn:{
type:"fromRight",timer:0.5
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"walk",out:"none"
}
},buttons:[{
scene:97,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:97,bg:"office",content:"Sigh... I've been at it all day and I'm doing my best but... ",
characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"disappointed",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"sad",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:98,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:98,bg:"office",
content:"I don't think I can finish all of this unless I continue working at home.",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"disappointed",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"sad",posX:0,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:99,
actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:99,bg:"office",content:"But it's okay, I'm used to it.",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"normal",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",
out:"none"
}
},buttons:[{
scene:100,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:100,bg:"office",content:"...",characterPos:-1,characterName:"Kyle",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kyle",imgName:"casual",animId:"annoyed",frameX:5,frameY:1,x:254,y:192,scale:{
x:1,y:1
},charaBg:"angry",posX:2,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",
out:"none"
}
},buttons:[{
scene:101,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:101,bg:"office",content:"I see. That's fine, you do you. ",characterPos:-1,characterName:"Kyle",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kyle",imgName:"casual",animId:"smile",frameX:5,frameY:1,x:254,y:192,scale:{
x:1,y:1
},charaBg:"neutral",posX:2,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",
sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:102,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:102,bg:"office",content:"It's too bad though, Ms. Reid arranged for a party later this evening. ",characterPos:-1,characterName:"Kyle",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kyle",imgName:"casual",animId:"normal",frameX:5,frameY:1,x:254,y:192,scale:{
x:1,y:1
},charaBg:"neutral",posX:2,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"none",
timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:103,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:103,bg:"office",content:"I guess you won't be able to attend?",characterPos:-1,characterName:"Kyle",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kyle",imgName:"casual",animId:"normal",frameX:5,frameY:1,x:254,y:192,scale:{
x:1,y:1
},charaBg:"neutral",posX:2,tweenIn:{
type:"none",
timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:104,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:104,bg:"office",content:"A party? What time is it?",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"worried",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"shocked",
posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!0,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"ding",out:"none"
}
},buttons:[{
scene:105,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:105,bg:"office",content:"Around 8 in the evening at the promenade across the street.",characterPos:-1,characterName:"Kyle",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kyle",imgName:"casual",animId:"normal",
frameX:5,frameY:1,x:254,y:192,scale:{
x:1,y:1
},charaBg:"neutral",posX:2,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:106,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:106,bg:"office",content:"Oh! I can drop by for a while. Is there a theme or something?",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,
charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"shy",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"happy",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!0,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:107,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:107,bg:"office",content:"Animals. Grab a leotard and some cat ears or something.",characterPos:-1,characterName:"Kyle",attitude:"normal",
animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kyle",imgName:"casual",animId:"normal",frameX:5,frameY:1,x:254,y:192,scale:{
x:1,y:1
},charaBg:"neutral",posX:2,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:108,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:108,bg:"office",content:"All right! Thanks, Kylie!",characterPos:-1,characterName:"Harlow",
attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"shy",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"happy",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:109,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:109,bg:"office",content:"No problem. See you later and have fun, %1.",
characterPos:-1,characterName:"Kyle",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kyle",imgName:"casual",animId:"smile",frameX:5,frameY:1,x:254,y:192,scale:{
x:1,y:1
},charaBg:"neutral",posX:2,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"flipImg",timer:0.3
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:110,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:110,bg:"office",content:"Kylie continues smiling at you as she turns and walks back to her desk.",
characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kyle",imgName:"casual",animId:"smile",frameX:5,frameY:1,x:254,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:2,tweenIn:{
type:"toRight",timer:0.5
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"walk",out:"none"
}
},buttons:[{
scene:111,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:111,bg:"office",content:"Maybe she's not so bad after all.",
characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"shy",frameX:7,frameY:1,x:160.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:1,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:112,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:112,bg:"office",content:"I didn't even know about the party, that was really nice of her.",
characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"shy",frameX:7,frameY:1,x:160.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:1,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:113,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:113,bg:"office",content:"I don't have anything to wear though... and the time will be really tight after work.",
characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"disappointed",frameX:7,frameY:1,x:160.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:1,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:114,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:114,bg:"office",
content:"Gotta be quick on my feet if I want to attend that party.",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"disappointed",frameX:7,frameY:1,x:160.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:1,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:115,actionNo:0,
fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:115,bg:"office",content:"With excitement in your heart, you start working without pause.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:116,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:116,bg:"office",content:"It's a party after all, you'll be able to enjoy yourself even at the cost of a few hours of sleep.",
characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:117,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:117,bg:"office",content:"When 5 o'clock struck, you hurried out and caught a cab to the mall.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",
out:"none"
}
},buttons:[{
scene:118,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:118,bg:"clothesShop",content:"Upon arriving at the mall, you're greeted by an assortment of costumes. ",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:119,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:119,bg:"clothesShop",content:"Everything from Hairy Potter, Dragon Queens and even the superhero a few cities over. ",
characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:120,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:120,bg:"clothesShop",content:"Unfortunately, only a few matched the party's theme but you're not quite sure which one to get...",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],
soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:121,actionNo:2,fame:0,wealth:0,health:0,text:"text msg"
}]
},{
no:121,bg:"clothesShop",content:"Felicity's right. The fox suit might be too much for you to pull off... ",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:122,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:122,
bg:"clothesShop",content:"it's not like you're a very confident person in the first place.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:124,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:123,bg:"comfortRoom",content:"--and plastered a smile on your face before returning to your desk.",characterPos:-1,characterName:"none",attitude:"normal",
animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"dramatic",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:94,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:124,bg:"clothesShop",content:"Still, it's not like you don't want to try and break out of this sheltered and insecure girl that you are...",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",
out:"none"
}
},buttons:[{
scene:125,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:125,bg:"clothesShop",content:"Which will you choose?",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:126,actionNo:3,fame:0,wealth:2,health:0,text:"Fox suit"
},{
scene:129,actionNo:3,fame:3,wealth:0,health:0,text:"Cat suit"
}]
},{
no:126,bg:"clothesShop",content:"You decided to go with a more mature choice.",
characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:127,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:127,bg:"clothesShop",content:"It's a little bit out of your comfort zone but you do want to be seen as more than just a nerdy girl at work.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,
charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:128,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:128,bg:"clothesShop",content:"Biting back your hesitation, you paid for your costume and headed back to the promenade. ",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:132,actionNo:0,fame:0,wealth:0,health:0,
text:"Tap To Continue"
}]
},{
no:129,bg:"clothesShop",content:"You decided to go with a modest catsuit.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:130,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:130,bg:"clothesShop",content:"It's a little childish but it suits your personality well.",characterPos:-1,characterName:"none",attitude:"normal",
animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:131,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:131,bg:"clothesShop",content:"Feeling happy with your purchase, you quickly exit the mall and hailed a cab back to the promenade.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},
buttons:[{
scene:132,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:132,bg:"none",content:"Arriving at the party venue, you exit the cab and were immediately met by loud music emanating from inside.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:133,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:133,bg:"none",content:"You weren't that late though for some reason the party seems to be well underway.",
characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:134,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:134,bg:"promenade",content:"You enter the building and to your surprise, everyone's wearing formal clothing.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",
sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:135,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:135,bg:"promenade",content:"You look around thinking you might be in the wrong place and sadly, you recognized the faces of your co-workers.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:136,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},
{
no:136,bg:"promenade",content:"OMG...",characterPos:-1,characterName:"Kyle",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!0,charaDatas:[{
enabled:!0,charaId:"Kyle",imgName:"dress",animId:"surprised",frameX:5,frameY:1,x:254,y:192,scale:{
x:1,y:1
},charaBg:"shocked",posX:2,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!0
}],soundDatas:{
bgm:"none",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:137,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},
{
no:137,bg:"promenade",content:"I can not. Just CAN NOT.",characterPos:-1,characterName:"Kyle",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!0,charaDatas:[{
enabled:!0,charaId:"Kyle",imgName:"dress",animId:"laugh",frameX:5,frameY:1,x:254,y:192,scale:{
x:1,y:1
},charaBg:"neutral",posX:2,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!0
}],soundDatas:{
bgm:"none",sfx:{
"in":"ding",out:"none"
}
},buttons:[{
scene:138,actionNo:0,fame:0,wealth:0,health:0,
text:"Tap To Continue"
}]
},{
no:138,bg:"promenade",content:"Kylie? I thought you said-",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!0,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"costume",animId:"worried",frameX:7,frameY:1,x:27,y:192,scale:{
x:-1,y:1
},charaBg:"shocked",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!0
}],soundDatas:{
bgm:"none",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:139,
actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:139,bg:"promenade",content:"You hear whispers getting louder across the room.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"none",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:140,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:140,bg:"promenade",content:"At this point the music has turned mellow and the chatter was getting more audible as more people noticed you.",
characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"none",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:141,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:141,bg:"promenade",content:"Oh wow... that girl has some guts not following the dress code.",characterPos:-1,characterName:"Mysterious",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"none",sfx:{
"in":"none",
out:"none"
}
},buttons:[{
scene:142,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:142,bg:"promenade",content:"That's %1, right? She's always so dimwitted. ",characterPos:-1,characterName:"Mysterious",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"none",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:143,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:143,bg:"promenade",content:"I wonder if she's trying to cause a scene or something?",
characterPos:-1,characterName:"Mysterious",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"none",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:144,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:144,bg:"promenade",content:"That's probably it. Everyone wants attention these days.",characterPos:-1,characterName:"Mysterious",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"none",sfx:{
"in":"none",
out:"none"
}
},buttons:[{
scene:145,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:145,bg:"promenade",content:"You slowly paced backwards, trying to escape the horrible scene you just threw yourself in.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"none",sfx:{
"in":"walk",out:"none"
}
},buttons:[{
scene:146,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:146,bg:"promenade",content:"Unfortunately, to your surprise, the big boss herself was right behind you.",
characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"none",sfx:{
"in":"ding",out:"none"
}
},buttons:[{
scene:147,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:147,bg:"promenade",content:"Sandra Reid in the flesh and every bit as condescending as her status allowed.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"none",
sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:148,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:148,bg:"promenade",content:"...And you are?",characterPos:-1,characterName:"Sandra",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Sandra",imgName:"casual",animId:"normal",frameX:1,frameY:1,x:37.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],
soundDatas:{
bgm:"none",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:149,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:149,bg:"promenade",content:"Ms. Reid... I can expla-",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"costume",animId:"worried",frameX:7,frameY:1,x:239,y:192,scale:{
x:1,y:1
},charaBg:"sad",posX:2,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},
isJumping:!0,isShaking:!1
}],soundDatas:{
bgm:"none",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:150,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:150,bg:"promenade",content:"Oh, it's you. That slow girl I hired some time back.",characterPos:-1,characterName:"Sandra",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Sandra",imgName:"casual",animId:"normal",frameX:1,frameY:1,x:37.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"default",
timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"none",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:151,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:151,bg:"promenade",content:"Sigh. You're not very stellar, the least you can do is follow a dress code when I give it.",characterPos:-1,characterName:"Sandra",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Sandra",imgName:"casual",animId:"normal",
frameX:1,frameY:1,x:37.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"none",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:152,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:152,bg:"promenade",content:"But...",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!0,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"costume",
animId:"worried",frameX:7,frameY:1,x:239,y:192,scale:{
x:1,y:1
},charaBg:"sad",posX:2,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!0
}],soundDatas:{
bgm:"none",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:153,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:153,bg:"promenade",content:"You should really learn when to stop talking, child.",characterPos:-1,characterName:"Sandra",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,
charaDatas:[{
enabled:!0,charaId:"Sandra",imgName:"casual",animId:"normal",frameX:1,frameY:1,x:37.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"none",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:154,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:154,bg:"promenade",content:"You stopped trying to explain your side and lowered your head in shame. ",characterPos:-1,characterName:"none",
attitude:"normal",animation:"none",bgPanning:"none",isShaking:!0,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"costume",animId:"dejected",frameX:7,frameY:1,x:239,y:192,scale:{
x:1,y:1
},charaBg:"sad",posX:2,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!0
}],soundDatas:{
bgm:"dramatic",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:155,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:155,bg:"promenade",content:"Kylie is a n157modeln157 employee. ",
characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"dramatic",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:156,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:156,bg:"promenade",content:"There's no way Sandra Reid would believe you even if you told her what really happened.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"dramatic",
sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:157,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:157,bg:"promenade",content:"Well, you should go. ",characterPos:-1,characterName:"Sandra",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Sandra",imgName:"casual",animId:"normal",frameX:1,frameY:1,x:37.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!1
}],
soundDatas:{
bgm:"dramatic",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:158,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:158,bg:"promenade",content:"You're spoiling the night for everyone.",characterPos:-1,characterName:"Sandra",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Sandra",imgName:"casual",animId:"normal",frameX:1,frameY:1,x:37.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"toRight",
timer:0.8
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"dramatic",sfx:{
"in":"none",out:"walk"
}
},buttons:[{
scene:159,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:159,bg:"promenade",content:"Sandra walks past you like you're a pebble on the road.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"dramatic",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:160,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},
{
no:160,bg:"promenade",content:"Honestly, you understand that it isn't your fault--",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"dramatic",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:161,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:161,bg:"promenade",content:"--but some part of you knew better than to just blindly trust what Kylie told you.",characterPos:-1,characterName:"none",attitude:"normal",
animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"dramatic",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:162,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:162,bg:"promenade",content:"Really, this is what you get for being a fool.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"dramatic",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:163,actionNo:0,fame:0,wealth:0,health:0,
text:"Tap To Continue"
}]
},{
no:163,bg:"none",content:"You run out of the venue as fast as you could and without looking back--",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"dramatic",sfx:{
"in":"run",out:"none"
}
},buttons:[{
scene:164,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:164,bg:"none",content:"--unrelenting as your legs took you as far as they could.",characterPos:-1,characterName:"none",
attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"dramatic",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:165,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:165,bg:"nightSky",content:"When you came back to your senses, you had somehow managed to run all the way to Central Park.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"dramatic",sfx:{
"in":"none",
out:"none"
}
},buttons:[{
scene:166,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:166,bg:"nightSky",content:"You decided to take a seat at a nearby bench as your emotions start welling up from the inside. ",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"dramatic",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:167,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:167,bg:"nightSky",
content:"Why is life so unfair?",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"costume",animId:"dejected",frameX:7,frameY:1,x:133,y:192,scale:{
x:-1,y:1
},charaBg:"sad",posX:1,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"dramatic",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:168,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},
{
no:168,bg:"nightSky",content:"... I tried my best, I even did other people's work without complaining and still!",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"costume",animId:"dejected",frameX:7,frameY:1,x:133,y:192,scale:{
x:-1,y:1
},charaBg:"sad",posX:1,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"dramatic",sfx:{
"in":"none",out:"none"
}
},
buttons:[{
scene:169,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:169,bg:"nightSky",content:"I try to act like nothing's wrong and to be kind to everyone.",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!0,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"costume",animId:"cry",frameX:7,frameY:1,x:133,y:192,scale:{
x:-1,y:1
},charaBg:"sad",posX:1,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!0
}],
soundDatas:{
bgm:"dramatic",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:170,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:170,bg:"nightSky",content:"It's never good enough. No matter what I do, it's not good enough for everyone.",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"costume",animId:"cry",frameX:7,frameY:1,x:133,y:192,scale:{
x:-1,y:1
},charaBg:"sad",posX:1,tweenIn:{
type:"none",
timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"dramatic",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:171,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:171,bg:"nightSky",content:"What am I supposed to do? I'm trying as hard as I can but it always ends up like this.",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"costume",animId:"cry",
frameX:7,frameY:1,x:133,y:192,scale:{
x:-1,y:1
},charaBg:"sad",posX:1,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"dramatic",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:172,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:172,bg:"nightSky",content:"Really... just what should I be doing?",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!0,charaDatas:[{
enabled:!0,charaId:"Harlow",
imgName:"costume",animId:"cry",frameX:7,frameY:1,x:133,y:192,scale:{
x:-1,y:1
},charaBg:"sad",posX:1,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!0
}],soundDatas:{
bgm:"dramatic",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:173,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:173,bg:"nightSky",content:"You continue to ponder on the daily issues that plague your life.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",
isShaking:!1,charaDatas:[],soundDatas:{
bgm:"dramatic",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:174,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:174,bg:"nightSky",content:"Tears start streaming down your face without end.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"dramatic",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:175,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},
{
no:175,bg:"nightSky",content:"Suddenly a glittering dot appeared on the sky and caught your attention.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"dramatic",sfx:{
"in":"ding",out:"none"
}
},buttons:[{
scene:176,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:176,bg:"nightSky",content:"A shooting star?",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,
charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"costume",animId:"disappointed",frameX:7,frameY:1,x:133,y:192,scale:{
x:-1,y:1
},charaBg:"sad",posX:1,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"dramatic",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:177,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:177,bg:"nightSky",content:"Heh. I guess today wasn't all bad.",characterPos:-1,characterName:"Harlow",attitude:"normal",
animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"costume",animId:"shy",frameX:7,frameY:1,x:133,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:1,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"dramatic",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:178,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:178,bg:"nightSky",content:"You close your eyes and made a silent wish that your life would get even a little bit better. ",
characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"dramatic",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:179,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:179,bg:"nightSky",content:"Unbeknownst to you, that simple wish would manifest in ways you could not imagine.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"dramatic",
sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:180,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:180,bg:"none",content:"A flash of bright light blinded you, soon followed by excruciating and unbearable pain.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"none",sfx:{
"in":"swoosh",out:"none"
}
},buttons:[{
scene:181,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:181,bg:"none",content:"Oh child, how unfortunate your luck must be. ",
characterPos:-1,characterName:"Mysterious",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"none",sfx:{
"in":"ding",out:"none"
}
},buttons:[{
scene:182,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:182,bg:"none",content:"...",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"none",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:183,actionNo:0,fame:0,wealth:0,
health:0,text:"Tap To Continue"
}]
},{
no:183,bg:"none",content:"I see, your heart still beats.",characterPos:-1,characterName:"Mysterious",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"none",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:184,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:184,bg:"none",content:"My time is limited, however... come, I shall give you what it is I have taken.",characterPos:-1,characterName:"Mysterious",
attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"none",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:185,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:185,bg:"none",content:"May it serve you well.",characterPos:-1,characterName:"Mysterious",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"none",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:186,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},
{
no:186,bg:"none",content:"When the voice ceased, so did your pain. ",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"none",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:187,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:187,bg:"none",content:"Though there was something odd, like a burning sensation at the back of your neck.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",
bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"none",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:188,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:188,bg:"none",content:"As much as you wanted to open your eyes and take in what happened.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"none",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:189,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},
{
no:189,bg:"none",content:"Your body no longer wanted to cooperate and soon your consciousness gave out. ",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"none",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:190,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:190,bg:"none",content:"The next morning the headlines read: Meteor Lands in Central Park - Casualties Confirmed;
 1 Survivor at Ground Zero.",
characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"none",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:0,actionNo:-1,fame:0,wealth:0,health:0,text:"go home"
}]
},{
no:191,bg:"elevator",content:"You look away without answering.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:192,actionNo:0,
fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:192,bg:"elevator",content:"It's not that you want to ignore him, it's just that you're not very good in social situations.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:193,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:193,bg:"elevator",content:"Ah.",characterPos:-1,characterName:"Kenneth",
attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kenneth",imgName:"office",animId:"surprised",frameX:4,frameY:1,x:20,y:192,scale:{
x:-1,y:1
},charaBg:"shocked",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!0,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:194,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:194,bg:"elevator",content:"Sorry about that. I must be making you uncomfortable, huh?",
characterPos:-1,characterName:"Kenneth",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kenneth",imgName:"office",animId:"worried",frameX:4,frameY:1,x:20,y:192,scale:{
x:-1,y:1
},charaBg:"sad",posX:0,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:195,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:195,bg:"elevator",content:"Ken retracts his hand and scratches the back of his neck.",
characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kenneth",imgName:"office",animId:"worried",frameX:4,frameY:1,x:20,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:196,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:196,bg:"elevator",content:"It seems like he's a little embarrassed because of your reaction.",
characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kenneth",imgName:"office",animId:"worried",frameX:4,frameY:1,x:20,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:197,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:197,bg:"elevator",
content:"No- that's!",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"worried",frameX:7,frameY:1,x:266.5,y:192,scale:{
x:1,y:1
},charaBg:"shocked",posX:2,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!0,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:198,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},
{
no:198,bg:"elevator",content:"%1..",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"shy",frameX:7,frameY:1,x:266.5,y:192,scale:{
x:1,y:1
},charaBg:"happy",posX:2,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:199,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},
{
no:199,bg:"elevator",content:"Huh?",characterPos:-1,characterName:"Kenneth",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kenneth",imgName:"office",animId:"surprised",frameX:4,frameY:1,x:20,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:200,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},
{
no:200,bg:"elevator",content:"My name... i-it's %1 %2.",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"shy",frameX:7,frameY:1,x:266.5,y:192,scale:{
x:1,y:1
},charaBg:"happy",posX:2,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:33,actionNo:0,fame:0,wealth:0,
health:0,text:"Tap To Continue"
}]
},{
no:202,bg:"elevator",content:"H-hi. I'm %1... %1 %2.",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"shy",frameX:7,frameY:1,x:266.5,y:192,scale:{
x:1,y:1
},charaBg:"neutral",posX:2,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:203,
actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:203,bg:"elevator",content:"He seems to be looking at you with anticipation.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:204,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:204,bg:"elevator",content:"You look at his hand, still offered and waiting for you to take it but you can't.",
characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:205,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:205,bg:"elevator",content:"You contemplated for what seemed like an eternity.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},
buttons:[{
scene:206,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:206,bg:"elevator",content:"Just when you finally got the backbone to shake his hand, he retracts it.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:207,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:207,bg:"elevator",content:"Seemingly embarrassed, Ken scratches the back of his neck while looking away.",
characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:208,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:208,bg:"elevator",content:"You feel terrible and disappointed at the same time. You actually wanted to shake his hand.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",
sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:209,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:209,bg:"elevator",content:"Sorry... I might've gotten a bit over myself.",characterPos:-1,characterName:"Kenneth",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kenneth",imgName:"office",animId:"worried",frameX:4,frameY:1,x:20,y:192,scale:{
x:-1,y:1
},charaBg:"sad",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},
isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:210,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:210,bg:"elevator",content:"N-no! You didn't.",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"worried",frameX:7,frameY:1,x:266.5,y:192,scale:{
x:1,y:1
},charaBg:"shocked",posX:2,tweenIn:{
type:"default",timer:0
},
tweenOut:{
type:"none",timer:0
},isJumping:!0,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:211,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:211,bg:"elevator",content:"I'm sorry.",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"dejected",frameX:7,frameY:1,x:266.5,y:192,scale:{
x:1,y:1
},charaBg:"sad",posX:2,tweenIn:{
type:"none",
timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:212,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:212,bg:"elevator",content:"Huh? What are you apologizing for?",characterPos:-1,characterName:"Kenneth",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kenneth",imgName:"office",animId:"surprised",frameX:4,frameY:1,x:20,y:192,scale:{
x:-1,
y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:213,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:213,bg:"elevator",content:"You're a weird one, you know that?",characterPos:-1,characterName:"Kenneth",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kenneth",imgName:"office",animId:"grin",
frameX:4,frameY:1,x:20,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:214,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:214,bg:"elevator",content:"He gives out a hearty laugh, seemingly impressed at the oddity that you are.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,
charaDatas:[{
enabled:!0,charaId:"Kenneth",imgName:"office",animId:"grin",frameX:4,frameY:1,x:20,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:35,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:216,bg:"elevator",content:"Speaking to him only solidified your belief in his kindness.",characterPos:-1,characterName:"none",
attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:217,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:217,bg:"elevator",content:"He chatted with you and you couldn't see a single hint of arrogance.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:218,
actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:218,bg:"elevator",content:"In all honesty, he's probably one of the few... very few people in this office whose presence didn't instantly make you anxious.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:38,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:221,bg:"elevator",content:"The long elevator ride which was always a dreadful morning routine for you--",
characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:222,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:222,bg:"elevator",content:"--just became something enjoyable. Even if it was just for a day.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",
out:"none"
}
},buttons:[{
scene:223,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:223,bg:"elevator",content:"And even though you know this time will end soon--",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:224,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:224,bg:"elevator",content:"--you relished in the moment as the two of you waited for your individual floors.",
characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:41,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:225,bg:"office",content:"The entire office was louder than usual and it felt like the only person who's actually working today was you--",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],
soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:226,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:226,bg:"office",content:"--and a guy a couple of desks away.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:227,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:227,bg:"office",content:"You've been working at Reid Fashion for nearly 4 months now and in all that time, you've never seen him speak to anyone.",
characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:228,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:228,bg:"office",content:"A kindred spirit or something like that.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:229,
actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:229,bg:"office",content:"If it wasn't for this social anxiety of yours, you would've definitely gone and said hi to him by now.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:230,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:230,bg:"office",content:"Who knows, maybe the two of you would resonate and you'll finally have a friend here.",
characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:231,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:231,bg:"office",content:"Quickly dismissing the idea, you decide to go back to work.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",
out:"none"
}
},buttons:[{
scene:232,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:232,bg:"office",content:"...",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"tick",out:"none"
}
},buttons:[{
scene:74,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:233,bg:"comfortRoom",content:"Your stomach drops as soon as you heard what Kylie said...",characterPos:-1,characterName:"none",
attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"dramatic",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:234,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:234,bg:"comfortRoom",content:"What will you do?",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"dramatic",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:235,actionNo:0,fame:0,wealth:0,health:0,text:"Do nothing."
},
{
scene:236,actionNo:0,fame:2,wealth:0,health:0,text:"Confront Kylie."
}]
},{
no:235,bg:"comfortRoom",content:"You decided to do nothing.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"dramatic",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:240,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:236,bg:"comfortRoom",content:"You steeled yourself for confrontation.",characterPos:-1,characterName:"none",
attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"dramatic",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:238,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:238,bg:"comfortRoom",content:"Hey, I think there's someone in there.",characterPos:-1,characterName:"Mysterious",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"dramatic",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:239,actionNo:0,
fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:239,bg:"comfortRoom",content:"Who cares?",characterPos:-1,characterName:"Kyle",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kyle",imgName:"casual",animId:"normal",frameX:5,frameY:1,x:42,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"dramatic",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:240,
actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:240,bg:"comfortRoom",content:"Hey, you might not get in trouble for slacking off but I would, you know?",characterPos:-1,characterName:"Mysterious",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"dramatic",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:241,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:241,bg:"comfortRoom",content:"I can't talk my way out of things like you can. Haha!",
characterPos:-1,characterName:"Mysterious",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"dramatic",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:242,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:242,bg:"comfortRoom",content:"Heh. It's exactly that type of mentality that prevents you from doing it.",characterPos:-1,characterName:"Kyle",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kyle",
imgName:"casual",animId:"smile",frameX:5,frameY:1,x:42,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"dramatic",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:87,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
}]
},{
title:"THE VISIT",intro:"After the shocking turn of events in Central Park, you awake in a strange state. Is this the end? Or, the beginning of something great?",costDia:0,
costHeart:0,replayCost:3,trueEndId:50,data:[{
no:1,bg:"hospital",content:"...",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"dejected",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"default",timer:0.3
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:2,actionNo:0,
fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:2,bg:"hospital",content:"Where am I?",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"dejected",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"default",timer:0.3
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:3,
actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:3,bg:"hospital",content:"You can hear people talking.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:4,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:4,bg:"hospital",content:"Doctor, is she going to be alright?",characterPos:-1,characterName:"Mysterious",attitude:"normal",
animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:5,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:5,bg:"hospital",content:"She's in great condition, save for minor cuts and bruises. ",characterPos:-1,characterName:"Doctor",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:6,actionNo:0,fame:0,wealth:0,
health:0,text:"Tap To Continue"
}]
},{
no:6,bg:"hospital",content:"Huh? Are they talking about me?",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"dejected",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},
buttons:[{
scene:7,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:7,bg:"hospital",content:"When the paramedics came in we feared the worse....",characterPos:-1,characterName:"Doctor",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:8,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:8,bg:"hospital",content:"We were glad to know she didn't suffer any major injuries though...",
characterPos:-1,characterName:"Doctor",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:9,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:9,bg:"hospital",content:"That's one lucky girl. A lot of people... Never mind.",characterPos:-1,characterName:"Doctor",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!1,charaId:"none",imgName:"none",animId:"none",
frameX:1,frameY:1,x:0,y:192,scale:{
x:1,y:1
},charaBg:"",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:10,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:10,bg:"hospital",content:"It's best not to talk about sad things in a recovery patient's room.",characterPos:-1,characterName:"Doctor",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],
soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:11,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:11,bg:"hospital",content:"That's true. ",characterPos:-1,characterName:"Nurse",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:12,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:12,bg:"hospital",content:"I need to see another patient. Please let me know if her condition changes.",
characterPos:-1,characterName:"Doctor",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:13,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:13,bg:"hospital",content:"Yes, sir.",characterPos:-1,characterName:"Nurse",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:14,actionNo:0,
fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:14,bg:"hospital",content:"My condition? ",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"dejected",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:15,
actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:15,bg:"hospital",content:"...",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"dejected",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:16,
actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:16,bg:"hospital",content:"What happened to me... It seems like I'm in a hospital but...",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"dejected",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",
sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:17,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:17,bg:"hospital",content:"I don't know how--",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"dejected",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],
soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:18,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:18,bg:"hospital",content:"Flashes of the night before started playing in your mind as a familiar",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:19,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:19,
bg:"hospital",content:"Burning pain crawled through your skin.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:20,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:20,bg:"hospital",content:"Ugh! ",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!0,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",
animId:"dejected",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!0
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:21,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:21,bg:"hospital",content:"Damn it. It hurts, I need to call out to the nurse. ",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,
charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"dejected",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:22,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:22,bg:"hospital",content:"What should you do?",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",
bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:23,actionNo:0,fame:3,wealth:0,health:0,text:"Find the buzzer"
},{
scene:25,actionNo:0,fame:0,wealth:1,health:0,text:"Get the nurse's attention"
},{
scene:27,actionNo:0,fame:1,wealth:0,health:0,text:"Endure it"
},{
scene:34,actionNo:0,fame:1,wealth:0,health:0,text:"Stay Still"
}]
},{
no:23,bg:"hospital",content:"You tried as hard as you could, but your strength failed you.",characterPos:-1,characterName:"none",
attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:24,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:24,bg:"hospital",content:"The pain was too much and you immediately lost consciousness.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:44,
actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:25,bg:"hospital",content:"You tried to wiggle your arms and legs, but you barely had any strength.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:26,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:26,bg:"hospital",content:"It didn't take long before the pain overcame you and you lost consciousness.",
characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:44,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:27,bg:"hospital",content:"You tried to endure the pain.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:28,
actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:28,bg:"hospital",content:"Oh dear, you poor thing. You're all black and blue from the accident.",characterPos:-1,characterName:"Nurse",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:29,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:29,bg:"hospital",content:"But still... other's weren't so lucky.",characterPos:-1,
characterName:"Nurse",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:30,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:30,bg:"hospital",content:"The Gods might've been smiling upon you.",characterPos:-1,characterName:"Nurse",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:31,
actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:31,bg:"hospital",content:"...So yesterday... what really happened?",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"dejected",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",
sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:32,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:32,bg:"hospital",content:"UGH! ",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!0,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"dejected",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!0
}],soundDatas:{
bgm:"peaceful",
sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:33,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:33,bg:"hospital",content:"The pain surged through your body, and knocked you unconscious.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:44,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:34,bg:"hospital",content:"You decided to try and alleviate some pain by staying still.",
characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:35,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:35,bg:"hospital",content:"Oh? You seem like you're all tense.",characterPos:-1,characterName:"Nurse",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:36,
actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:36,bg:"hospital",content:"Hmmm... Everything looks normal though.",characterPos:-1,characterName:"Nurse",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:37,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:37,bg:"hospital",content:"You could feel the nurse's presence. She seems to be trying to figure out what's wrong with you.",
characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:38,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:38,bg:"hospital",content:"Oh dear. You're burning up!",characterPos:-1,characterName:"Nurse",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:39,
actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:39,bg:"hospital",content:"You could hear the nurse dashing out of the room and back inside.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:40,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:40,bg:"hospital",content:"I'm sorry dear, this will sting a little.",characterPos:-1,
characterName:"Nurse",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:41,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:41,bg:"hospital",content:"You could feel a needle entering through your hand, followed by a similar burning pain.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",
sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:42,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:42,bg:"hospital",content:"That should help.",characterPos:-1,characterName:"Nurse",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:43,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:43,bg:"hospital",content:"You don't know what the nurse did, but it helped with the pain and soon you were comfortable enough to sleep.",
characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:44,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:44,bg:"hospital",content:"...",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"dejected",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,
y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"default",timer:0.5
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:45,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:45,bg:"hospital",content:"What happened yesterday? I was at the party and...",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",
animId:"dejected",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:46,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:46,bg:"hospital",content:"Oh that's right... I--",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",
imgName:"casual",animId:"worried",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!0,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:48,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:48,bg:"none",content:"My time is limited, however... I shall give you what it is I have taken.",characterPos:-1,characterName:"Mysterious",attitude:"normal",animation:"none",
bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"none",sfx:{
"in":"swoosh",out:"none"
}
},buttons:[{
scene:49,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:49,bg:"none",content:"We shall meet again.",characterPos:-1,characterName:"Mysterious",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"none",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:50,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:50,bg:"hospital",
content:"*Gasp!*",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!0,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"worried",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!0
}],soundDatas:{
bgm:"none",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:0,actionNo:-1,fame:0,wealth:0,health:0,text:"go home"
}]
}]
},{
title:"NEWFOUND SENSES",
intro:"Felicity, your bff comes for a visit. As you recover in the hospital, you start noticing strange things around you.",costDia:0,costHeart:0,replayCost:4,trueEndId:62,data:[{
no:1,bg:"hospital",content:"Wha--!",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"worried",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",
timer:0
},isJumping:!0,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:2,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:2,bg:"hospital",content:"Whoa!",characterPos:-1,characterName:"Felicity",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:3,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:3,bg:"hospital",content:"OMG! You're awake!",
characterPos:-1,characterName:"Felicity",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:4,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:4,bg:"hospital",content:"Felicity ran towards you and gave you the most excruciatingly painful hug.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",
sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:5,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:5,bg:"hospital",content:"Ow, ow! Fel! Easy!",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"worried",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!0,isShaking:!1
}],
soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:6,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:6,bg:"hospital",content:"Whoops! Sorry!",characterPos:-1,characterName:"Felicity",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:7,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:7,bg:"hospital",content:"Jesus! %1! We were so worried about you!",
characterPos:-1,characterName:"Felicity",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:8,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:8,bg:"hospital",content:"Worried? What... happened to me?",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"dejected",frameX:7,
frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:9,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:9,bg:"hospital",content:"...",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"normal",
frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:10,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:10,bg:"hospital",content:"Actually, what do you by n157wen157?",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",
imgName:"casual",animId:"dejected",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:11,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:11,bg:"hospital",content:"Oh! Becky and Matt are here!",characterPos:-1,characterName:"Felicity",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,
charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:12,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:12,bg:"hospital",content:"They just went out to get lunch but they should be back soon.",characterPos:-1,characterName:"Felicity",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:13,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},
{
no:13,bg:"hospital",content:"Oh, that's right!",characterPos:-1,characterName:"Felicity",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:14,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:14,bg:"hospital",content:"I should let the nurse know that you're awake. ",characterPos:-1,characterName:"Felicity",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],
soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:15,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:15,bg:"hospital",content:"Hold on, I'll be right back.",characterPos:-1,characterName:"Felicity",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:16,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:16,bg:"hospital",content:"Do. Not. MOVE.",
characterPos:-1,characterName:"Felicity",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:17,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:17,bg:"hospital",content:"Not like I could even if I wanted to. ",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"dejected",
frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:18,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:18,bg:"hospital",content:"Good! Be right back then!",characterPos:-1,characterName:"Felicity",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",
sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:19,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:19,bg:"hospital",content:"Felicity left the room.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:20,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:20,bg:"hospital",content:"Wow, I'm sore all over.",characterPos:-1,characterName:"Harlow",
attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"disappointed",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:21,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:21,bg:"hospital",content:"I feel like I just got run over by a bunch of trucks... or a meteor.",
characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"disappointed",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:22,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:22,bg:"hospital",
content:"Come to think of it...",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"normal",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:23,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},
{
no:23,bg:"hospital",content:"What was that dream about... I wonder if...",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"normal",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:24,actionNo:0,
fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:24,bg:"hospital",content:"Nah, can't be. ",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"awkward",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:25,
actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:25,bg:"hospital",content:"Well, since Fel's calling the nurse... maybe I should relax a bit.",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"normal",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],
soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:26,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:26,bg:"hospital",content:"What will you do?",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:27,actionNo:0,fame:3,wealth:0,health:0,text:"Sit back and relax"
},{
scene:30,actionNo:0,fame:0,wealth:1,health:0,text:"Watch TV"
}]
},
{
no:27,bg:"hospital",content:"You plop your head on the pillow and close your eyes.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:28,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:28,bg:"hospital",content:"There seems to be some loud chatters going on about the hallway and in the other rooms.",characterPos:-1,characterName:"none",attitude:"normal",
animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:29,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:29,bg:"hospital",content:"Wow... this is one noisy hospital.",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"normal",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",
posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:38,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:30,bg:"hospital",content:"You searched for the remote.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!1,charaId:"none",imgName:"none",animId:"none",frameX:1,frameY:1,x:0,y:192,scale:{
x:1,
y:1
},charaBg:"",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:31,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:31,bg:"hospital",content:"Luckily it was kept close to your hand and you didn't have to strain to reach it.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",
sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:32,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:32,bg:"hospital",content:"I wonder what's on TV.",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"normal",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],
soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:33,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:33,bg:"hospital",content:"You turn the TV.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:34,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:34,bg:"hospital",content:"WHOA!",characterPos:-1,characterName:"Harlow",
attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"worried",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"shocked",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!0,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:35,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:35,bg:"hospital",content:"Why is it so loud?",characterPos:-1,
characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!0,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"dejected",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!0
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:36,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:36,bg:"hospital",content:"You mash the volume button until the volume dropped to 1, but it was still too loud.",
characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:37,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:37,bg:"hospital",content:"I should just turn it off...",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"disappointed",frameX:7,
frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:38,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:38,bg:"hospital",content:"You decided to look out the window.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",
sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:39,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:39,bg:"hospital",content:"Seems like it's a great day out, the sun is high and no clouds in sight.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:40,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:40,bg:"hospital",content:"Wow, there's so many birds here.",
characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"awkward",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:41,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:41,bg:"hospital",
content:"...",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"awkward",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:42,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:42,bg:"hospital",
content:"I can't see them though.",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"dejected",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:43,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},
{
no:43,bg:"hospital",content:"You closed your eyes and tried to remember the events from yesterday.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!1,charaId:"none",imgName:"none",animId:"none",frameX:7,frameY:1,x:0,y:192,scale:{
x:-1,y:1
},charaBg:"",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:44,
actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:44,bg:"hospital",content:"...",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"dejected",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:45,
actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:45,bg:"hospital",content:"The chatter kept on distracting you and soon you heard Fel enter the room. From 5 doors away.  ",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!1,charaId:"none",imgName:"none",animId:"none",frameX:7,frameY:1,x:0,y:192,scale:{
x:-1,y:1
},charaBg:"",posX:0,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],
soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:46,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:46,bg:"hospital",content:"You heard every footstep, and somehow you knew it was Felicity's footsteps.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:47,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:47,
bg:"hospital",content:"Hey! You still awake?",characterPos:-1,characterName:"Felicity",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:48,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:48,bg:"hospital",content:"You don't have to shout, Fel. I'm awake.",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,
charaId:"Harlow",imgName:"casual",animId:"normal",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:49,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:49,bg:"hospital",content:"Huh? Was I too loud? Sorry, I'll try to be more quiet.",characterPos:-1,characterName:"Felicity",attitude:"normal",
animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:50,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:50,bg:"hospital",content:"Yes, please and thank you.",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"awkward",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",
posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:51,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:51,bg:"hospital",content:"Anyway, I brought the nurse. She's gonna do some tests ...",characterPos:-1,characterName:"Felicity",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},
buttons:[{
scene:52,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:52,bg:"hospital",content:"She said if all's good, you can come home today.",characterPos:-1,characterName:"Felicity",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:53,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:53,bg:"hospital",content:"Really?",characterPos:-1,characterName:"Harlow",attitude:"normal",
animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"worried",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!0,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:54,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:54,bg:"hospital",content:"That would help a lot. I can't sleep with the hospital being this loud.",
characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"awkward",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:55,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:55,bg:"hospital",
content:"Huh? but I don't hear anything",characterPos:-1,characterName:"Felicity",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:56,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:56,bg:"hospital",content:"This place is as quiet as cemetery.",characterPos:-1,characterName:"Felicity",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",
sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:57,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:57,bg:"hospital",content:"Really? Maybe I have supernormal hearing, lol.",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"awkward",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},
isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:58,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:58,bg:"hospital",content:"Hmm... interesting. Do you have any idea what happened?",characterPos:-1,characterName:"Felicity",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:59,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},
{
no:59,bg:"hospital",content:"Not really. I thought I just fainted last night and ended up here.",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"dejected",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},
buttons:[{
scene:60,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:60,bg:"hospital",content:"......",characterPos:-1,characterName:"Felicity",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:61,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:61,bg:"hospital",content:"%1, you've been here for almost a FULL week!",characterPos:-1,characterName:"Felicity",attitude:"normal",
animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:62,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:62,bg:"hospital",content:"You really don't remember anything????!!! Oh dear oh dear",characterPos:-1,characterName:"Felicity",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:0,actionNo:-1,fame:0,
wealth:0,health:0,text:"go home"
}]
}]
},{
title:"A NAME TO REMEMBER",intro:"Time passes by, and everything returns to normal. You patched things up with Kylie. However, something unexpected happens, which changes your life forever.",costDia:0,costHeart:0,replayCost:5,trueEndId:171,data:[{
no:1,bg:"none",content:"3 months went by.....",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},
buttons:[{
scene:2,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:2,bg:"none",content:"You recovered well, and everything went back to normal.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:3,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:3,bg:"office",content:"You went back to work. People were very nice to you, after the ordeal you went through.",
characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:4,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:4,bg:"office",content:"Sandra, your boss treated you like employee of the month.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Sandra",imgName:"casual",animId:"normal",
frameX:1,frameY:1,x:143.5,y:192,scale:{
x:1,y:1
},charaBg:"none",posX:1,tweenIn:{
type:"default",timer:0.3
},tweenOut:{
type:"default",timer:0.3
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:5,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:5,bg:"office",content:"Kylie, your mean colleague finally came around..... and you became close friends.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",
isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kyle",imgName:"casual",animId:"normal",frameX:5,frameY:1,x:148,y:192,scale:{
x:1,y:1
},charaBg:"",posX:1,tweenIn:{
type:"default",timer:0.3
},tweenOut:{
type:"default",timer:0.3
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:6,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:6,bg:"office",content:"She's not as mean as initially thought out.",characterPos:-1,characterName:"Harlow",attitude:"normal",
animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"shy",frameX:7,frameY:1,x:160.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:1,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:7,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:7,bg:"office",content:"As they say, people do change for the better.",characterPos:-1,
characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"shy",frameX:7,frameY:1,x:160.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:1,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:8,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:8,bg:"none",content:"That night, Kylie and you went for a girls night out in downtown Manhattan.",
characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:9,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:9,bg:"cityStreet",content:"Phew! I ate so much!",characterPos:-1,characterName:"Kyle",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kyle",imgName:"casual",animId:"laugh",frameX:5,frameY:1,x:42,
y:192,scale:{
x:-1,y:1
},charaBg:"happy",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!0,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:10,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:10,bg:"cityStreet",content:"Damn, I can barely move but hey, it was great!",characterPos:-1,characterName:"Kyle",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kyle",imgName:"casual",
animId:"laugh",frameX:5,frameY:1,x:42,y:192,scale:{
x:-1,y:1
},charaBg:"happy",posX:0,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:11,actionNo:0,fame:3,wealth:0,health:0,text:"Yup."
},{
scene:13,actionNo:0,fame:0,wealth:1,health:0,text:"I ate too much."
}]
},{
no:11,bg:"cityStreet",content:"Thanks for treating me to dinner, Kylie.",characterPos:-1,characterName:"Harlow",attitude:"normal",
animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"awkward",frameX:7,frameY:1,x:266.5,y:192,scale:{
x:1,y:1
},charaBg:"happy",posX:2,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!0,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:12,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:12,bg:"cityStreet",content:"Bah, no worries. What's a few dollars, right?",
characterPos:-1,characterName:"Kyle",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kyle",imgName:"casual",animId:"normal",frameX:5,frameY:1,x:42,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:18,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:13,bg:"cityStreet",content:"I feel like I ate too much.",
characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!0,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"dejected",frameX:7,frameY:1,x:266.5,y:192,scale:{
x:1,y:1
},charaBg:"neutral",posX:2,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!0
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:14,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:14,bg:"cityStreet",
content:"Yeah, you really surprised me there.",characterPos:-1,characterName:"Kyle",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kyle",imgName:"casual",animId:"smile",frameX:5,frameY:1,x:42,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:15,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},
{
no:15,bg:"cityStreet",content:"I've never seen you eat so much and I've known you since forever!",characterPos:-1,characterName:"Kyle",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kyle",imgName:"casual",animId:"smile",frameX:5,frameY:1,x:42,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:16,
actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:16,bg:"cityStreet",content:"I'm pretty surprised myself...",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"dejected",frameX:7,frameY:1,x:266.5,y:192,scale:{
x:1,y:1
},charaBg:"neutral",posX:2,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",
sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:17,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:17,bg:"cityStreet",content:"Hmmm... ",characterPos:-1,characterName:"Kyle",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kyle",imgName:"casual",animId:"normal",frameX:5,frameY:1,x:42,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",
sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:18,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:18,bg:"cityStreet",content:"Wait, isn't this the place where all those gang attacks are happening?",characterPos:-1,characterName:"Kyle",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kyle",imgName:"casual",animId:"normal",frameX:5,frameY:1,x:42,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"default",
timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:19,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:19,bg:"cityStreet",content:"Huh? Why would you say that now?!",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"worried",frameX:7,frameY:1,x:266.5,y:192,scale:{
x:1,y:1
},charaBg:"neutral",posX:2,tweenIn:{
type:"default",
timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:20,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:20,bg:"cityStreet",content:"I just remembered seeing something in the news about it.",characterPos:-1,characterName:"Kyle",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kyle",imgName:"casual",animId:"normal",frameX:5,frameY:1,x:42,y:192,
scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:21,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:21,bg:"cityStreet",content:"Apparently some gang is using this area as a hunting ground.",characterPos:-1,characterName:"Kyle",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kyle",
imgName:"casual",animId:"normal",frameX:5,frameY:1,x:42,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:22,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:22,bg:"cityStreet",content:"They steal and kidnap people or so I think that's what I heard on the news.",characterPos:-1,characterName:"Kyle",attitude:"normal",animation:"none",
bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kyle",imgName:"casual",animId:"normal",frameX:5,frameY:1,x:42,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:23,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:23,bg:"cityStreet",content:"Are you sure this is the place?",characterPos:-1,characterName:"Harlow",
attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"worried",frameX:7,frameY:1,x:266.5,y:192,scale:{
x:1,y:1
},charaBg:"neutral",posX:2,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:24,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:24,bg:"cityStreet",content:"I think so...",characterPos:-1,
characterName:"Kyle",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kyle",imgName:"casual",animId:"normal",frameX:5,frameY:1,x:42,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:25,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:25,bg:"cityStreet",content:"Anyway, we should just hurry.",
characterPos:-1,characterName:"Kyle",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kyle",imgName:"casual",animId:"normal",frameX:5,frameY:1,x:42,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:26,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:26,bg:"cityStreet",content:"There's a busy street nearby, we should be fine then.",
characterPos:-1,characterName:"Kyle",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kyle",imgName:"casual",animId:"normal",frameX:5,frameY:1,x:42,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:27,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:27,bg:"cityStreet",content:"You feel a little uneasy.",
characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:28,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:28,bg:"cityStreet",content:"...",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"normal",frameX:7,frameY:1,x:160.5,y:192,
scale:{
x:1,y:1
},charaBg:"neutral",posX:1,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:29,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:29,bg:"cityStreet",content:"...",characterPos:-1,characterName:"Kyle",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kyle",imgName:"casual",animId:"normal",frameX:5,frameY:1,
x:42,y:192,scale:{
x:1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"fromRight",timer:0.9
},tweenOut:{
type:"flipImg",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:30,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:30,bg:"cityStreet",content:"Hey, %1. What's wrong?",characterPos:-1,characterName:"Kyle",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kyle",imgName:"casual",
animId:"normal",frameX:5,frameY:1,x:42,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:31,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:31,bg:"cityStreet",content:"Footsteps... Three of them.",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,
charaId:"Harlow",imgName:"casual",animId:"normal",frameX:7,frameY:1,x:266.5,y:192,scale:{
x:1,y:1
},charaBg:"neutral",posX:2,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"none",sfx:{
"in":"walk",out:"none"
}
},buttons:[{
scene:32,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:32,bg:"cityStreet",content:"Huh? What? I don't hear anything.",characterPos:-1,characterName:"Kyle",attitude:"normal",animation:"none",bgPanning:"none",
isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kyle",imgName:"casual",animId:"normal",frameX:5,frameY:1,x:42,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"none",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:33,actionNo:0,fame:3,wealth:0,health:0,text:"Stay still"
},{
scene:37,actionNo:0,fame:0,wealth:1,health:0,text:"Run"
}]
},{
no:33,bg:"cityStreet",content:"...",characterPos:-1,characterName:"Harlow",
attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"dejected",frameX:7,frameY:1,x:160.5,y:192,scale:{
x:1,y:1
},charaBg:"neutral",posX:1,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"none",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:34,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:34,bg:"cityStreet",content:"You were paralyzed with fear.",
characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"none",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:35,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:35,bg:"cityStreet",content:"Hey, %1!",characterPos:-1,characterName:"Kyle",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kyle",imgName:"casual",animId:"annoyed",frameX:5,frameY:1,x:42,y:192,scale:{
x:-1,
y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!0,isShaking:!1
}],soundDatas:{
bgm:"none",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:36,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:36,bg:"cityStreet",content:"What do you mean by footsteps?",characterPos:-1,characterName:"Kyle",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kyle",imgName:"casual",animId:"normal",frameX:5,
frameY:1,x:42,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"none",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:37,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:37,bg:"cityStreet",content:"(No, I can't afford to just stand here!)",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",
imgName:"casual",animId:"worried",frameX:7,frameY:1,x:266.5,y:192,scale:{
x:1,y:1
},charaBg:"neutral",posX:2,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!0,isShaking:!1
}],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:38,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:38,bg:"cityStreet",content:"Let's make a run for it.",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,
charaId:"Harlow",imgName:"casual",animId:"normal",frameX:7,frameY:1,x:266.5,y:192,scale:{
x:1,y:1
},charaBg:"neutral",posX:2,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:39,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:39,bg:"cityStreet",content:"Huh? What? Run from what?",characterPos:-1,characterName:"Kyle",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,
charaDatas:[{
enabled:!0,charaId:"Kyle",imgName:"casual",animId:"normal",frameX:5,frameY:1,x:42,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!0,isShaking:!1
}],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:40,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:40,bg:"cityStreet",content:"Damn, I'm so confused right now.",characterPos:-1,characterName:"Kyle",attitude:"normal",animation:"none",
bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kyle",imgName:"casual",animId:"annoyed",frameX:5,frameY:1,x:42,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:41,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:41,bg:"cityStreet",content:"You grabbed Kylie's arm and dragged her through the streets. ",characterPos:-1,
characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"run"
}
},buttons:[{
scene:42,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:42,bg:"cityStreet",content:"You made your way across the dark alleyways, trying to avoid the footsteps that you hear.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",
out:"none"
}
},buttons:[{
scene:43,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:43,bg:"cityStreet",content:"Unfortunately, you found yourself at a dead end.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"normal",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"fromRight",timer:0.3
},tweenOut:{
type:"none",timer:0
},isJumping:!1,
isShaking:!1
}],soundDatas:{
bgm:"action",sfx:{
"in":"run",out:"none"
}
},buttons:[{
scene:44,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:44,bg:"cityStreet",content:"Oh no...",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"worried",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"default",timer:0
},
isJumping:!0,isShaking:!1
}],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:45,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:45,bg:"cityStreet",content:"Whoa- hey. What's this-",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kyle",imgName:"casual",animId:"surprised",frameX:5,frameY:1,x:254,y:192,scale:{
x:1,y:1
},charaBg:"neutral",posX:2,tweenIn:{
type:"default",timer:0
},
tweenOut:{
type:"default",timer:0
},isJumping:!0,isShaking:!1
}],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:46,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:46,bg:"cityStreet",content:"Heh- finally stopped, ey?",characterPos:-1,characterName:"Thug1",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"walk",out:"none"
}
},buttons:[{
scene:47,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},
{
no:47,bg:"cityStreet",content:"Rats are real good at running towards dead ends. Haha.",characterPos:-1,characterName:"Thug1",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:48,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:48,bg:"cityStreet",content:"Hey, stop talking. Just mug them and let's be done with it.",characterPos:-1,characterName:"Thug2",attitude:"normal",animation:"none",
bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:49,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:49,bg:"cityStreet",content:"What are you sayin' man? Maybe the ladies wanna come back with me, you know?",characterPos:-1,characterName:"Thug1",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:50,actionNo:0,fame:0,wealth:0,
health:0,text:"Tap To Continue"
}]
},{
no:50,bg:"cityStreet",content:"Hey, knock it off. Last time you went too far.",characterPos:-1,characterName:"Thug2",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:51,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:51,bg:"cityStreet",content:"TCH! Don't give me that crap.",characterPos:-1,characterName:"Thug1",attitude:"normal",animation:"none",
bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:52,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:52,bg:"cityStreet",content:"...",characterPos:-1,characterName:"ThugBoss",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:53,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:53,bg:"cityStreet",content:"Take them back to base, they seem like they'd be useful for our clients.",
characterPos:-1,characterName:"ThugBoss",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:54,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:54,bg:"cityStreet",content:"You heard the man. ",characterPos:-1,characterName:"Thug1",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:55,actionNo:0,
fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:55,bg:"cityStreet",content:"The taller thug starts approaching you. ",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:56,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:56,bg:"cityStreet",content:"What do you do?",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",
isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:57,actionNo:0,fame:1,wealth:0,health:0,text:"Step back"
},{
scene:60,actionNo:0,fame:0,wealth:2,health:0,text:"Shout at them."
}]
},{
no:57,bg:"cityStreet",content:"You instinctively took a step back.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:58,actionNo:0,fame:0,
wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:58,bg:"cityStreet",content:"Whoa, this little kitty seems really terrified!",characterPos:-1,characterName:"Thug1",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:59,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:59,bg:"cityStreet",content:"How fun!",characterPos:-1,characterName:"Thug1",attitude:"normal",animation:"none",bgPanning:"none",
isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:63,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:60,bg:"cityStreet",content:"You tried to shout and tell them to stay back, but you were too terrified.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:61,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},
{
no:61,bg:"cityStreet",content:"You search for a way to escape, but it seems like this is a complete dead end.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:62,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:62,bg:"cityStreet",content:"Little kitty wants to run away? Too bad you ain't no cat person, ey?",characterPos:-1,characterName:"Thug1",
attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:63,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:63,bg:"cityStreet",content:"Game over girls.",characterPos:-1,characterName:"Thug1",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:64,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},
{
no:64,bg:"cityStreet",content:"Stay behind me, %1. I'll think of something.",characterPos:-1,characterName:"Kyle",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kyle",imgName:"casual",animId:"annoyed",frameX:5,frameY:1,x:148,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:1,tweenIn:{
type:"fromRight",timer:1
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:65,actionNo:0,
fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:65,bg:"cityStreet",content:"Sorry to break it to you, ladies, but there's no escape. Just be obidient and this will be easier.",characterPos:-1,characterName:"ThugBoss",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!1,charaId:"none",imgName:"none",animId:"none",frameX:5,frameY:1,x:0,y:192,scale:{
x:1,y:1
},charaBg:"",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],
soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:66,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:66,bg:"cityStreet",content:"Yup, yup. Would be easier for all of us.",characterPos:-1,characterName:"Thug1",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:67,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:67,bg:"cityStreet",content:"Like hell we will!",
characterPos:-1,characterName:"Kyle",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kyle",imgName:"casual",animId:"annoyed",frameX:5,frameY:1,x:42,y:192,scale:{
x:-1,y:1
},charaBg:"angry",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!0,isShaking:!1
}],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:68,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:68,bg:"cityStreet",content:"Oh! I like this one, she's fiesty!",
characterPos:-1,characterName:"Thug1",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:69,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:69,bg:"cityStreet",content:"Let go of me, you brute!",characterPos:-1,characterName:"Kyle",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!0,charaDatas:[{
enabled:!0,charaId:"Kyle",imgName:"casual",animId:"annoyed",frameX:5,frameY:1,
x:148,y:192,scale:{
x:-1,y:1
},charaBg:"angry",posX:1,tweenIn:{
type:"fromLeft",timer:1
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!0
}],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:70,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:70,bg:"cityStreet",content:"Kylie was caught by the taller thug.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",
out:"none"
}
},buttons:[{
scene:71,actionNo:0,fame:3,wealth:0,health:0,text:"Scream for help."
},{
scene:78,actionNo:0,fame:0,wealth:1,health:0,text:"Look around."
}]
},{
no:71,bg:"cityStreet",content:"HELP! Someone!",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"worried",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"shocked",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",
timer:0
},isJumping:!0,isShaking:!1
}],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:72,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:72,bg:"cityStreet",content:"You scream as loud as you could, but it doesn't seem like anyone heard.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:73,actionNo:0,fame:3,wealth:0,health:0,
text:"Keep screaming."
},{
scene:78,actionNo:0,fame:0,wealth:1,health:0,text:"Look around."
}]
},{
no:73,bg:"cityStreet",content:"You tried screaming again.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:74,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:74,bg:"cityStreet",content:"Anyone! PLEASE!",characterPos:-1,characterName:"Harlow",attitude:"normal",
animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"worried",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"shocked",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!0,isShaking:!1
}],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:75,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:75,bg:"cityStreet",content:"Hey, scream all you like but let me tell you-",
characterPos:-1,characterName:"Thug1",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:76,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:76,bg:"cityStreet",content:"Everyone here will just ignore you because they're too scared of us! HAHA!",characterPos:-1,characterName:"Thug1",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",
sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:77,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:77,bg:"cityStreet",content:"No way...",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!0,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"dejected",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"sad",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!0
}],soundDatas:{
bgm:"action",
sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:78,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:78,bg:"cityStreet",content:"You look around for something... anything that you can use as a weapon.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:79,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:79,bg:"cityStreet",content:"Sadly there's only a few metal trash bins and some plastic bottles lying around.",
characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:80,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:80,bg:"cityStreet",content:"Ugh!",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!0,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"dejected",frameX:7,frameY:1,x:54.5,y:192,
scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!0
}],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:81,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:81,bg:"cityStreet",content:"You feel helpless. ",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:82,
actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:82,bg:"cityStreet",content:"I suggest you stop struggling. It... will be easier for you.",characterPos:-1,characterName:"Thug2",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:83,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:83,bg:"cityStreet",content:"You look at Kylie and see that she's trying her best to struggle against the tallest thug.",
characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:84,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:84,bg:"cityStreet",content:"Damn it... Is there nothing I can do?",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!0,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"dejected",
frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"sad",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!0
}],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:85,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:85,bg:"cityStreet",content:"TSK. Can you just get up from there and-",characterPos:-1,characterName:"ThugBoss",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",
sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:86,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:86,bg:"cityStreet",content:"The thug's boss approached you and grabbed your arm.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:87,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:87,bg:"cityStreet",content:"You panicked and shut your eyes as hard as you could, afraid of what he's going to do to you.",
characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:88,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:88,bg:"cityStreet",content:"As you shut your eyes, everything around seem to have come to a halt.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",
out:"none"
}
},buttons:[{
scene:89,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:89,bg:"cityStreet",content:"Curiousity wins you over and you open your eyes again. ",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:90,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:90,bg:"cityStreet",content:"You cower in fear as you see the boss only a few inches away from grabbing you, but...",
characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:91,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:91,bg:"cityStreet",content:"KYAA!",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"worried",frameX:7,frameY:1,x:54.5,y:192,
scale:{
x:-1,y:1
},charaBg:"shocked",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!0,isShaking:!1
}],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:92,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:92,bg:"cityStreet",content:"Huh? It's like he's moving in slow motion...",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",
animId:"worried",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:93,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:93,bg:"cityStreet",content:"M-maybe I can do this... with whatever this is...",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,
charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"normal",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:94,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:94,bg:"cityStreet",content:"Time started moving faster as you grabbed the boss's hand, but it didn't faze you.",characterPos:-1,
characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:95,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:95,bg:"cityStreet",content:"There was something more important - saving Kylie.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:96,
actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:96,bg:"cityStreet",content:"Surprisingly all your anxiety from before seems to have vanished and your mind clear up.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:97,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:97,bg:"cityStreet",content:"HYA!",characterPos:-1,characterName:"Harlow",
attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"normal",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"angry",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"action",sfx:{
"in":"punch",out:"none"
}
},buttons:[{
scene:98,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:98,bg:"cityStreet",content:"*CRASH*",characterPos:-1,characterName:"none",
attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:99,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:99,bg:"cityStreet",content:"UGH!",characterPos:-1,characterName:"ThugBoss",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:100,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},
{
no:100,bg:"cityStreet",content:"You threw him a surprisingly long distance.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:101,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:101,bg:"cityStreet",content:"Whoa...",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,
charaId:"Harlow",imgName:"casual",animId:"worried",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"shocked",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!0,isShaking:!1
}],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:102,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:102,bg:"cityStreet",content:"Whoa...",characterPos:-1,characterName:"Kyle",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,
charaId:"Kyle",imgName:"casual",animId:"surprised",frameX:5,frameY:1,x:42,y:192,scale:{
x:-1,y:1
},charaBg:"shocked",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!0,isShaking:!1
}],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:103,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:103,bg:"cityStreet",content:"Boss!",characterPos:-1,characterName:"Thug2",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],
soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:104,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:104,bg:"cityStreet",content:"What the hell?!",characterPos:-1,characterName:"Thug1",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:105,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:105,bg:"cityStreet",content:"You seem like more fun than this one. How's about you show me those moves eh?",
characterPos:-1,characterName:"Thug1",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:106,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:106,bg:"cityStreet",content:"The thug released Kylie and walked over towards you.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},
buttons:[{
scene:107,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:107,bg:"cityStreet",content:"Kylie, are you okay?!",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"worried",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"shocked",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!0,isShaking:!1
}],soundDatas:{
bgm:"action",
sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:108,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:108,bg:"cityStreet",content:"I'm fine! More importantly that was cool! And also- WATCH OUT!",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kyle",imgName:"casual",animId:"surprised",frameX:5,frameY:1,x:254,y:192,scale:{
x:1,y:1
},charaBg:"shocked",posX:2,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",
timer:0
},isJumping:!0,isShaking:!1
}],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:109,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:109,bg:"cityStreet",content:"The thug tried to ambush you with a straight punch, but you acted fast enough to dodge it.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:110,actionNo:0,
fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:110,bg:"cityStreet",content:"TCH! The next one's gonna hit really, really hard, kitty.",characterPos:-1,characterName:"Thug1",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:111,actionNo:0,fame:3,wealth:0,health:0,text:"Give me your best shot."
},{
scene:112,actionNo:0,fame:3,wealth:0,health:0,text:"I'm gonna make you regret that."
}]
},{
no:111,bg:"cityStreet",
content:"Come at me!",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"normal",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"angry",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!0,isShaking:!1
}],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:112,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},
{
no:112,bg:"cityStreet",content:"Why you little-",characterPos:-1,characterName:"Thug1",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:113,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:113,bg:"cityStreet",content:"The thug is coming in fast.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",
sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:114,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:114,bg:"cityStreet",content:"It looks like he's going straight for your face. What do you do?",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:115,actionNo:0,fame:0,wealth:1,health:0,text:"Dodge"
},{
scene:120,actionNo:0,fame:0,wealth:1,health:0,text:"Block"
}]
},
{
no:115,bg:"cityStreet",content:"You side stepped at just the right time and managed to dodge the thug.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:116,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:116,bg:"cityStreet",content:"Why you little-",characterPos:-1,characterName:"Thug1",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,
charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:117,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:117,bg:"cityStreet",content:"Before he could finish his sentence, you gave him a quick kick to the shin.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"punch",out:"none"
}
},buttons:[{
scene:118,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},
{
no:118,bg:"cityStreet",content:"ARGH!",characterPos:-1,characterName:"Thug1",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:119,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:119,bg:"cityStreet",content:"What the hell is this strength...",characterPos:-1,characterName:"Thug1",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",
sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:124,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:120,bg:"cityStreet",content:"You weren't confident enough to dodge his blow, so you decided to block it with your arms.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:121,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:121,bg:"cityStreet",
content:"Surprisingly, despite his massive stature, you barely feel anything at all.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:122,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:122,bg:"cityStreet",content:"OUCH!",characterPos:-1,characterName:"Thug1",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",
sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:123,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:123,bg:"cityStreet",content:"The hell! What just happened?",characterPos:-1,characterName:"Thug1",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:124,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:124,bg:"cityStreet",content:"What the heck are you?!",characterPos:-1,
characterName:"Thug1",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:125,actionNo:0,fame:3,wealth:0,health:0,text:"Your worst nightmare"
},{
scene:126,actionNo:0,fame:0,wealth:1,health:0,text:"Just an ordinary girl."
}]
},{
no:125,bg:"cityStreet",content:"Someone that's gonna make you regret being a criminal.",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",
isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"normal",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"angry",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!0,isShaking:!1
}],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:127,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:126,bg:"cityStreet",content:"Just a girl with some terrible luck.",characterPos:-1,characterName:"Harlow",attitude:"normal",
animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"normal",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:127,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:127,bg:"cityStreet",content:"...Sorry about this.",characterPos:-1,characterName:"Harlow",
attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"normal",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:128,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:128,bg:"cityStreet",content:"You gave a powerful blow straight on the thug's head.",
characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"punch",out:"none"
}
},buttons:[{
scene:129,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:129,bg:"cityStreet",content:"Seems like it immediately knocked him out.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},
buttons:[{
scene:130,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:130,bg:"cityStreet",content:"Oh, right. Kylie!",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"worried",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!0,isShaking:!1
}],soundDatas:{
bgm:"action",
sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:131,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:131,bg:"cityStreet",content:"S-stand back!",characterPos:-1,characterName:"Thug2",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:132,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:132,bg:"cityStreet",content:"The thug captured Kylie and is holding a knife to her neck.",
characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:133,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:133,bg:"cityStreet",content:"Kylie!",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"worried",frameX:7,frameY:1,x:54.5,y:192,
scale:{
x:-1,y:1
},charaBg:"shocked",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!0,isShaking:!1
}],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:134,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:134,bg:"cityStreet",content:"Don't worry about me! You should run!",characterPos:-1,characterName:"Kyle",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!0,charaDatas:[{
enabled:!0,charaId:"Kyle",imgName:"casual",
animId:"annoyed",frameX:5,frameY:1,x:254,y:192,scale:{
x:1,y:1
},charaBg:"angry",posX:2,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!0
}],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:135,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:135,bg:"cityStreet",content:"N-no way! I can't just leave you!",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!0,charaDatas:[{
enabled:!0,
charaId:"Harlow",imgName:"casual",animId:"dejected",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"shocked",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!0
}],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:136,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:136,bg:"cityStreet",content:"%1, this is seriously dangerous! Go! Call the police!",characterPos:-1,characterName:"Kyle",attitude:"normal",animation:"none",
bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kyle",imgName:"casual",animId:"annoyed",frameX:5,frameY:1,x:254,y:192,scale:{
x:1,y:1
},charaBg:"angry",posX:2,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:137,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:137,bg:"cityStreet",content:"B-but...",characterPos:-1,characterName:"Harlow",attitude:"normal",
animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"dejected",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"sad",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:138,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:138,bg:"cityStreet",content:"(Maybe I can fight him...)",characterPos:-1,characterName:"Harlow",
attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"dejected",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"sad",posX:0,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:139,actionNo:0,fame:5,wealth:0,health:0,text:"Listen to Kylie."
},{
scene:141,actionNo:0,fame:0,wealth:1,health:0,text:"Risk it."
}]
},
{
no:139,bg:"cityStreet",content:"You decided to listen to Kylie and slowly made your way across the alley.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:140,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:140,bg:"cityStreet",content:"Unfortunately, you spooked the thug and he panicked.",characterPos:-1,characterName:"none",attitude:"normal",
animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:142,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:141,bg:"cityStreet",content:"You decided to get a feel for what the thug might do, so you started carefully approaching him.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:140,
actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:142,bg:"cityStreet",content:"D-don't come any closer.",characterPos:-1,characterName:"Thug2",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:143,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:143,bg:"cityStreet",content:"Hey wait, I wasn't trying to-!",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",
bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"worried",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"shocked",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!0,isShaking:!1
}],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:144,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:144,bg:"cityStreet",content:"I said don't come any closer!",characterPos:-1,characterName:"Thug2",
attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:145,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:145,bg:"cityStreet",content:"The thug seems to have lost it and decided to run towards you with the knife.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"run",out:"none"
}
},buttons:[{
scene:146,
actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:146,bg:"cityStreet",content:"You could see his movements and by all accounts, you were confident enough to dodge the blade.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:147,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:147,bg:"cityStreet",content:"HA! You're done for!",characterPos:-1,
characterName:"Thug2",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:148,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:148,bg:"cityStreet",content:"You instinctively caught the blade as a last resort.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:149,
actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:149,bg:"cityStreet",content:"Surprisingly it didn't hurt at all.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:150,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:150,bg:"cityStreet",content:"?!",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",
isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"worried",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"shocked",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!0,isShaking:!1
}],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:151,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:151,bg:"cityStreet",content:"I- I can't pull it.",characterPos:-1,characterName:"Thug2",attitude:"normal",
animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:152,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:152,bg:"cityStreet",content:"What the hell are you?!",characterPos:-1,characterName:"Thug2",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:153,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},
{
no:153,bg:"cityStreet",content:"!",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"worried",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"shocked",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!0,isShaking:!1
}],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:154,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},
{
no:154,bg:"cityStreet",content:"You quickly regained your senses.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"normal",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"none",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:155,actionNo:0,fame:0,wealth:0,
health:0,text:"Tap To Continue"
}]
},{
no:155,bg:"cityStreet",content:"I'd like to know the answer to that too...",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"normal",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},
buttons:[{
scene:156,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:156,bg:"cityStreet",content:"You punch him",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!1,charaId:"none",imgName:"none",animId:"none",frameX:7,frameY:1,x:54.5,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"action",sfx:{
"in":"punch",
out:"none"
}
},buttons:[{
scene:157,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:157,bg:"cityStreet",content:"Urk!",characterPos:-1,characterName:"Thug2",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:158,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:158,bg:"cityStreet",content:"You stood there for a while, completely unsure of what just happened. There's no way this was normal.",
characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:159,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:159,bg:"cityStreet",content:"H-hey, let's get out of here while we can!",characterPos:-1,characterName:"Kyle",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kyle",imgName:"casual",animId:"normal",
frameX:5,frameY:1,x:254,y:192,scale:{
x:1,y:1
},charaBg:"neutral",posX:2,tweenIn:{
type:"fromRight",timer:0.3
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:160,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:160,bg:"cityStreet",content:"Kylie grabbed you and started running away from the scene.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,
charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"run",out:"none"
}
},buttons:[{
scene:161,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:161,bg:"cityStreet",content:"You look back and wonder if maybe the meteor crash did this to you.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:162,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},
{
no:162,bg:"cityStreet",content:"That was awesome!",characterPos:-1,characterName:"Kyle",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kyle",imgName:"casual",animId:"smile",frameX:5,frameY:1,x:42,y:192,scale:{
x:1,y:1
},charaBg:"happy",posX:0,tweenIn:{
type:"fromRight",timer:0.5
},tweenOut:{
type:"flipImg",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"action",sfx:{
"in":"run",out:"none"
}
},buttons:[{
scene:163,actionNo:0,fame:0,wealth:0,health:0,
text:"Tap To Continue"
}]
},{
no:163,bg:"cityStreet",content:"But we are so talking about this once we get back!",characterPos:-1,characterName:"Kyle",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kyle",imgName:"casual",animId:"smile",frameX:5,frameY:1,x:42,y:192,scale:{
x:-1,y:1
},charaBg:"happy",posX:0,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:164,
actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:164,bg:"cityStreet",content:"R-right.",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"awkward",frameX:7,frameY:1,x:266.5,y:192,scale:{
x:1,y:1
},charaBg:"neutral",posX:2,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},
buttons:[{
scene:165,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:165,bg:"cityStreet",content:"The two of you dashed back to your apartment, being careful to check back ever so often to see if you're being followed.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"run",out:"none"
}
},buttons:[{
scene:166,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:166,bg:"none",
content:"Looks like things are going to be interesting from now on.",characterPos:-1,characterName:"none",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"action",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:167,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:167,bg:"cityStreet",content:"Hang on. ",characterPos:-1,characterName:"Kyle",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kyle",
imgName:"casual",animId:"smile",frameX:5,frameY:1,x:42,y:192,scale:{
x:1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"fromRight",timer:1
},tweenOut:{
type:"flipImg",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"walk",out:"none"
}
},buttons:[{
scene:168,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:168,bg:"cityStreet",content:"I have a nickname for you.",characterPos:-1,characterName:"Kyle",attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,
charaDatas:[{
enabled:!0,charaId:"Kyle",imgName:"casual",animId:"smile",frameX:5,frameY:1,x:42,y:192,scale:{
x:-1,y:1
},charaBg:"neutral",posX:0,tweenIn:{
type:"none",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!0,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:169,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:169,bg:"cityStreet",content:"??",characterPos:-1,characterName:"Harlow",attitude:"normal",animation:"none",bgPanning:"none",
isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Harlow",imgName:"casual",animId:"normal",frameX:7,frameY:1,x:266.5,y:192,scale:{
x:1,y:1
},charaBg:"neutral",posX:2,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!1,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:170,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:170,bg:"cityStreet",content:"SUPER GIRL",characterPos:-1,characterName:"Kyle",attitude:"normal",animation:"none",
bgPanning:"none",isShaking:!1,charaDatas:[{
enabled:!0,charaId:"Kyle",imgName:"casual",animId:"laugh",frameX:5,frameY:1,x:42,y:192,scale:{
x:-1,y:1
},charaBg:"happy",posX:0,tweenIn:{
type:"default",timer:0
},tweenOut:{
type:"default",timer:0
},isJumping:!0,isShaking:!1
}],soundDatas:{
bgm:"peaceful",sfx:{
"in":"ding",out:"none"
}
},buttons:[{
scene:171,actionNo:0,fame:0,wealth:0,health:0,text:"Tap To Continue"
}]
},{
no:171,bg:"none",content:"This concludes the game. Thank you for playing!",characterPos:-1,characterName:"none",
attitude:"normal",animation:"none",bgPanning:"none",isShaking:!1,charaDatas:[],soundDatas:{
bgm:"peaceful",sfx:{
"in":"none",out:"none"
}
},buttons:[{
scene:0,actionNo:-1,fame:0,wealth:0,health:0,text:"Go home"
}]
}]
}],_TEXT_MESSAGES=[{
contact:"Fel",chatData:[{
character:"Harlow",text:"Fel, I need help. D:",image:""
},{
character:"Fel",text:"Hey! What is up my bestest best friend in the world? Whose cupcake I so did not eat last night.",image:""
},{
character:"Harlow",text:"I know you ate it, Fel. It's fine. Haha!",
image:""
},{
character:"Harlow",text:"We're having a party later this evening and I'm supposed to wear something... animal-themed.",image:""
},{
character:"Harlow",text:"Anyway, I've narrowed it down to these two.",image:""
},{
character:"Harlow",text:"",image:"harlow-cat"
},{
character:"Harlow",text:"",image:"harlow-fox"
},{
character:"Harlow",text:"What do you think? D:",image:""
},{
character:"Fel",text:"Good to know you're getting a much deserved break, %1!",image:""
},{
character:"Fel",text:"You've been working too much lately, at least in this awesome girl's humble opinion.",
image:""
},{
character:"Fel",text:"Anyway! I'd say go for full smexiness and take the fox, but it's up to you if you think you'd be comfortable enough!",image:""
},{
character:"Harlow",text:"That's true... :(",image:""
},{
character:"Fel",text:"Well, sorry to bail on 'ya! But work calls!",image:""
},{
character:"Harlow",text:"Oh, sorry! I didn't even consider that you're still at work.",image:""
},{
character:"Harlow",text:"Thanks, Fel! I will!",image:""
},{
character:"Fel",text:"Talk to you later, %1! Enjoy!",
image:""
}]
}];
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
Enabled:!0,Duration:5,Width:300,Height:250,Rotation:{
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
Enabled:!0
},TapToStartAudioUnlock:{
Enabled:!0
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
c+b.MobileAdInGamePreroll2,b=d+b.MobileAdInGamePreroll3,f=Math.floor(100*Math.random());
console.log("seed: ",f);
f<=c?this.selectedOverlayName="MobileAdInGamePreroll":f<=d?this.selectedOverlayName="MobileAdInGamePreroll2":f<=b&&(this.selectedOverlayName="MobileAdInGamePreroll3");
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
var b=_SETTINGS.Ad.Mobile.Header.Rotation.Weight,c=b.MobileAdInGameHeader,d=c+b.MobileAdInGameHeader2,b=d+b.MobileAdInGameHeader3,f=Math.floor(100*Math.random());
console.log("seed: ",f);
f<=c?this.selectedOverlayName="MobileAdInGameHeader":f<=d?this.selectedOverlayName="MobileAdInGameHeader2":
f<=b&&(this.selectedOverlayName="MobileAdInGameHeader3");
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
var b=_SETTINGS.Ad.Mobile.Footer.Rotation.Weight,c=b.MobileAdInGameFooter,d=c+b.MobileAdInGameFooter2,b=d+b.MobileAdInGameFooter3,f=Math.floor(100*Math.random());
console.log("seed: ",f);
f<=c?this.selectedOverlayName="MobileAdInGameFooter":f<=d?this.selectedOverlayName="MobileAdInGameFooter2":
f<=b&&(this.selectedOverlayName="MobileAdInGameFooter3");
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
f=Math.floor(100*Math.random());
console.log("seed: ",f);
f<=c?this.selectedOverlayName="MobileAdInGameEnd":f<=d?this.selectedOverlayName="MobileAdInGameEnd2":f<=b&&(this.selectedOverlayName="MobileAdInGameEnd3");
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
}function f(b){
var c=!!b&&"length"in b&&b.length,d=m.type(b);
return"function"!==d&&!m.isWindow(b)&&("array"===d||0===c||"number"==
typeof c&&0<c&&c-1 in b)
}function e(b,c){
return b.nodeName&&b.nodeName.toLowerCase()===c.toLowerCase()
}function g(b,c,d){
return m.isFunction(c)?m.grep(b,function(b,D){
return!!c.call(b,D,b)!==d
}):c.nodeType?m.grep(b,function(b){
return b===c!==d
}):"string"!=typeof c?m.grep(b,function(b){
return-1<Ia.call(c,b)!==d
}):Cc.test(c)?m.filter(c,b,d):(c=m.filter(c,b),m.grep(b,function(b){
return-1<Ia.call(c,b)!==d&&1===b.nodeType
}))
}function l(b,c){
for(;
(b=b[c])&&1!==b.nodeType;
);
return b
}function n(b){
return b
}
function j(b){
throw b;

}function p(b,c,d,e){
var f;
try{
b&&m.isFunction(f=b.promise)?f.call(b).done(c).fail(d):b&&m.isFunction(f=b.then)?f.call(b,c,d):c.apply(void 0,[b].slice(e))
}catch(j){
d.apply(void 0,[j])
}
}function q(){
E.removeEventListener("DOMContentLoaded",q);
b.removeEventListener("load",q);
m.ready()
}function r(){
this.expando=m.expando+r.uid++
}function s(b,c,d){
var e;
if(void 0===d&&1===b.nodeType)if(e="data-"+c.replace(Dc,"-$&").toLowerCase(),d=b.getAttribute(e),"string"==typeof d){
try{
d="true"===
d||"false"!==d&&("null"===d?null:d===+d+""?+d:Ec.test(d)?JSON.parse(d):d)
}catch(f){

}S.set(b,c,d)
}else d=void 0;
return d
}function u(b,c,d,e){
var f,j=1,g=20,p=e?function(){
return e.cur()
}:function(){
return m.css(b,c,"")
},q=p(),l=d&&d[3]||(m.cssNumber[c]?"":"px"),n=(m.cssNumber[c]||"px"!==l&&+q)&&Ka.exec(m.css(b,c));
if(n&&n[3]!==l){
l=l||n[3];
d=d||[];
n=+q||1;
do j=j||".5",n/=j,m.style(b,c,n+l);
while(j!==(j=p()/q)&&1!==j&&--g)
}return d&&(n=+n||+q||0,f=d[1]?n+(d[1]+1)*d[2]:+d[2],e&&(e.unit=l,e.start=n,e.end=
f)),f
}function t(b,c){
for(var d,e,f=[],j=0,g=b.length;
j<g;
j++)if(e=b[j],e.style)if(d=e.style.display,c){
if("none"===d&&(f[j]=B.get(e,"display")||null,f[j]||(e.style.display="")),""===e.style.display&&Ua(e)){
d=f;
var p=j,q,l=void 0;
q=e.ownerDocument;
var n=e.nodeName;
q=(e=Hb[n])?e:(l=q.body.appendChild(q.createElement(n)),e=m.css(l,"display"),l.parentNode.removeChild(l),"none"===e&&(e="block"),Hb[n]=e,e);
d[p]=q
}
}else"none"!==d&&(f[j]="none",B.set(e,"display",d));
for(j=0;
j<g;
j++)null!=f[j]&&(b[j].style.display=
f[j]);
return b
}function y(b,c){
var d;
return d="undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName(c||"*"):"undefined"!=typeof b.querySelectorAll?b.querySelectorAll(c||"*"):[],void 0===c||c&&e(b,c)?m.merge([b],d):d
}function z(b,c){
for(var d=0,e=b.length;
d<e;
d++)B.set(b[d],"globalEval",!c||B.get(c[d],"globalEval"))
}function F(b,c,d,e,f){
for(var j,g,p,q,l=c.createDocumentFragment(),n=[],r=0,s=b.length;
r<s;
r++)if(j=b[r],j||0===j)if("object"===m.type(j))m.merge(n,j.nodeType?[j]:j);
else if(Fc.test(j)){
g=
g||l.appendChild(c.createElement("div"));
p=(Ib.exec(j)||["",""])[1].toLowerCase();
p=W[p]||W._default;
g.innerHTML=p[1]+m.htmlPrefilter(j)+p[2];
for(p=p[0];
p--;
)g=g.lastChild;
m.merge(n,g.childNodes);
g=l.firstChild;
g.textContent=""
}else n.push(c.createTextNode(j));
l.textContent="";
for(r=0;
j=n[r++];
)if(e&&-1<m.inArray(j,e))f&&f.push(j);
else if(q=m.contains(j.ownerDocument,j),g=y(l.appendChild(j),"script"),q&&z(g),d)for(p=0;
j=g[p++];
)Jb.test(j.type||"")&&d.push(j);
return l
}function I(){
return!0
}function x(){
return!1
}
function C(){
try{
return E.activeElement
}catch(b){

}
}function La(b,c,d,e,f,j){
var g,p;
if("object"==typeof c){
"string"!=typeof d&&(e=e||d,d=void 0);
for(p in c)La(b,p,d,e,c[p],j);
return b
}if(null==e&&null==f?(f=d,e=d=void 0):null==f&&("string"==typeof d?(f=e,e=void 0):(f=e,e=d,d=void 0)),!1===f)f=x;
else if(!f)return b;
return 1===j&&(g=f,f=function(b){
return m().off(b),g.apply(this,arguments)
},f.guid=g.guid||(g.guid=m.guid++)),b.each(function(){
m.event.add(this,c,f,e,d)
})
}function Ca(b,c){
return e(b,"table")&&
e(11!==c.nodeType?c:c.firstChild,"tr")?m(">tbody",b)[0]||b:b
}function H(b){
return b.type=(null!==b.getAttribute("type"))+"/"+b.type,b
}function V(b){
var c=Gc.exec(b.type);
return c?b.type=c[1]:b.removeAttribute("type"),b
}function Ma(b,c){
var d,e,f,j,g,p;
if(1===c.nodeType){
if(B.hasData(b)&&(d=B.access(b),e=B.set(c,d),p=d.events))for(f in delete e.handle,e.events={

},p){
d=0;
for(e=p[f].length;
d<e;
d++)m.event.add(c,f,p[f][d])
}S.hasData(b)&&(j=S.access(b),g=m.extend({

},j),S.set(c,g))
}
}function na(b,c,e,f){
c=
Kb.apply([],c);
var j,g,p,q,l=0,n=b.length,r=n-1,s=c[0],u=m.isFunction(s);
if(u||1<n&&"string"==typeof s&&!J.checkClone&&Hc.test(s))return b.each(function(d){
var j=b.eq(d);
u&&(c[0]=s.call(this,d,j.html()));
na(j,c,e,f)
});
if(n&&(j=F(c,b[0].ownerDocument,!1,b,f),g=j.firstChild,1===j.childNodes.length&&(j=g),g||f)){
g=m.map(y(j,"script"),H);
for(p=g.length;
l<n;
l++)q=j,l!==r&&(q=m.clone(q,!0,!0),p&&m.merge(g,y(q,"script"))),e.call(b[l],q,l);
if(p){
j=g[g.length-1].ownerDocument;
m.map(g,V);
for(l=0;
l<p;
l++)q=
g[l],Jb.test(q.type||"")&&!B.access(q,"globalEval")&&m.contains(j,q)&&(q.src?m._evalUrl&&m._evalUrl(q.src):d(q.textContent.replace(Jc,""),j))
}
}return b
}function Va(b,c,d){
for(var e=c?m.filter(c,b):b,f=0;
null!=(c=e[f]);
f++)d||1!==c.nodeType||m.cleanData(y(c)),c.parentNode&&(d&&m.contains(c.ownerDocument,c)&&z(y(c,"script")),c.parentNode.removeChild(c));
return b
}function Na(b,c,d){
var e,f,j,g,p=b.style;
return d=d||Wa(b),d&&(g=d.getPropertyValue(c)||d[c],""!==g||m.contains(b.ownerDocument,b)||(g=m.style(b,
c)),!J.pixelMarginRight()&&ob.test(g)&&Lb.test(c)&&(e=p.width,f=p.minWidth,j=p.maxWidth,p.minWidth=p.maxWidth=p.width=g,g=d.width,p.width=e,p.minWidth=f,p.maxWidth=j)),void 0!==g?g+"":g
}function Mb(b,c){
return{
get:function(){
return b()?void delete this.get:(this.get=c).apply(this,arguments)
}
}
}function X(b){
var c=m.cssProps[b];
if(!c){
var c=m.cssProps,d;
a:if(d=b,!(d in Nb)){
for(var e=d[0].toUpperCase()+d.slice(1),f=Ob.length;
f--;
)if(d=Ob[f]+e,d in Nb)break a;
d=void 0
}c=c[b]=d||b
}return c
}function Y(b,
c,d){
return(b=Ka.exec(c))?Math.max(0,b[2]-(d||0))+(b[3]||"px"):c
}function Z(b,c,d,e,f){
var j=0;
for(c=d===(e?"border":"content")?4:"width"===c?1:0;
4>c;
c+=2)"margin"===d&&(j+=m.css(b,d+ta[c],!0,f)),e?("content"===d&&(j-=m.css(b,"padding"+ta[c],!0,f)),"margin"!==d&&(j-=m.css(b,"border"+ta[c]+"Width",!0,f))):(j+=m.css(b,"padding"+ta[c],!0,f),"padding"!==d&&(j+=m.css(b,"border"+ta[c]+"Width",!0,f)));
return j
}function Pb(b,c,d){
var e,f=Wa(b),j=Na(b,c,f),g="border-box"===m.css(b,"boxSizing",!1,f);
return ob.test(j)?
j:(e=g&&(J.boxSizingReliable()||j===b.style[c]),"auto"===j&&(j=b["offset"+c[0].toUpperCase()+c.slice(1)]),j=parseFloat(j)||0,j+Z(b,c,d||(g?"border":"content"),e,f)+"px")
}function Q(b,c,d,e,f){
return new Q.prototype.init(b,c,d,e,f)
}function oa(){
Xa&&(!1===E.hidden&&b.requestAnimationFrame?b.requestAnimationFrame(oa):b.setTimeout(oa,m.fx.interval),m.fx.tick())
}function T(){
return b.setTimeout(function(){
Da=void 0
}),Da=m.now()
}function ea(b,c){
var d,e=0,f={
height:b
};
for(c=c?1:0;
4>e;
e+=2-c)d=ta[e],f["margin"+
d]=f["padding"+d]=b;
return c&&(f.opacity=f.width=b),f
}function Qb(b,c,d){
for(var e,f=(fa.tweeners[c]||[]).concat(fa.tweeners["*"]),j=0,g=f.length;
j<g;
j++)if(e=f[j].call(d,c,b))return e
}function fa(b,c,d){
var e,f,j=0,g=fa.prefilters.length,p=m.Deferred().always(function(){
delete q.elem
}),q=function(){
if(f)return!1;
for(var c=Da||T(),c=Math.max(0,l.startTime+l.duration-c),d=1-(c/l.duration||0),e=0,j=l.tweens.length;
e<j;
e++)l.tweens[e].run(d);
return p.notifyWith(b,[l,d,c]),1>d&&j?c:(j||p.notifyWith(b,
[l,1,0]),p.resolveWith(b,[l]),!1)
},l=p.promise({
elem:b,props:m.extend({

},c),opts:m.extend(!0,{
specialEasing:{

},easing:m.easing._default
},d),originalProperties:c,originalOptions:d,startTime:Da||T(),duration:d.duration,tweens:[],createTween:function(c,d){
var e=m.Tween(b,l.opts,c,d,l.opts.specialEasing[c]||l.opts.easing);
return l.tweens.push(e),e
},stop:function(c){
var d=0,e=c?l.tweens.length:0;
if(f)return this;
for(f=!0;
d<e;
d++)l.tweens[d].run(1);
return c?(p.notifyWith(b,[l,1,0]),p.resolveWith(b,[l,c])):
p.rejectWith(b,[l,c]),this
}
});
c=l.props;
d=l.opts.specialEasing;
var n,r,s,u;
for(e in c)if(n=m.camelCase(e),r=d[n],s=c[e],Array.isArray(s)&&(r=s[1],s=c[e]=s[0]),e!==n&&(c[n]=s,delete c[e]),u=m.cssHooks[n],u&&"expand"in u)for(e in s=u.expand(s),delete c[n],s)e in c||(c[e]=s[e],d[e]=r);
else d[n]=r;
for(;
j<g;
j++)if(e=fa.prefilters[j].call(l,b,c,l.opts))return m.isFunction(e.stop)&&(m._queueHooks(l.elem,l.opts.queue).stop=m.proxy(e.stop,e)),e;
return m.map(c,Qb,l),m.isFunction(l.opts.start)&&l.opts.start.call(b,
l),l.progress(l.opts.progress).done(l.opts.done,l.opts.complete).fail(l.opts.fail).always(l.opts.always),m.fx.timer(m.extend(q,{
elem:b,anim:l,queue:l.opts.queue
})),l
}function ua(b){
return(b.match(aa)||[]).join(" ")
}function va(b){
return b.getAttribute&&b.getAttribute("class")||""
}function pb(b,c,d,e){
var f;
if(Array.isArray(c))m.each(c,function(c,f){
d||Kc.test(b)?e(b,f):pb(b+"["+("object"==typeof f&&null!=f?c:"")+"]",f,d,e)
});
else if(d||"object"!==m.type(c))e(b,c);
else for(f in c)pb(b+"["+f+"]",c[f],
d,e)
}function Rb(b){
return function(c,d){
"string"!=typeof c&&(d=c,c="*");
var e,f=0,j=c.toLowerCase().match(aa)||[];
if(m.isFunction(d))for(;
e=j[f++];
)"+"===e[0]?(e=e.slice(1)||"*",(b[e]=b[e]||[]).unshift(d)):(b[e]=b[e]||[]).push(d)
}
}function Sb(b,c,d,e){
function f(p){
var q;
return j[p]=!0,m.each(b[p]||[],function(b,D){
var m=D(c,d,e);
return"string"!=typeof m||g||j[m]?g?!(q=m):void 0:(c.dataTypes.unshift(m),f(m),!1)
}),q
}var j={

},g=b===qb;
return f(c.dataTypes[0])||!j["*"]&&f("*")
}function rb(b,c){
var d,
e,f=m.ajaxSettings.flatOptions||{

};
for(d in c)void 0!==c[d]&&((f[d]?b:e||(e={

}))[d]=c[d]);
return e&&m.extend(!0,b,e),b
}var wa=[],E=b.document,Lc=Object.getPrototypeOf,xa=wa.slice,Kb=wa.concat,sb=wa.push,Ia=wa.indexOf,Ya={

},Tb=Ya.toString,Za=Ya.hasOwnProperty,Ub=Za.toString,Mc=Ub.call(Object),J={

},m=function(b,c){
return new m.fn.init(b,c)
},Nc=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Oc=/^-ms-/,Pc=/-([a-z])/g,Qc=function(b,c){
return c.toUpperCase()
};
m.fn=m.prototype={
jquery:"3.2.1",constructor:m,length:0,
toArray:function(){
return xa.call(this)
},get:function(b){
return null==b?xa.call(this):0>b?this[b+this.length]:this[b]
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
return this.pushStack(xa.apply(this,arguments))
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
},push:sb,sort:wa.sort,splice:wa.splice
};
m.extend=m.fn.extend=function(){
var b,c,d,e,f,j,g=arguments[0]||{

},p=1,q=arguments.length,l=!1;
"boolean"==typeof g&&(l=g,g=arguments[p]||{

},p++);
"object"==typeof g||m.isFunction(g)||(g={

});
for(p===q&&(g=this,p--);
p<q;
p++)if(null!=(b=arguments[p]))for(c in b)d=g[c],e=b[c],g!==e&&(l&&e&&(m.isPlainObject(e)||(f=Array.isArray(e)))?(f?(f=!1,j=d&&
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
Tb.call(b))&&(!(c=Lc(b))||(d=Za.call(c,"constructor")&&c.constructor,"function"==typeof d&&Ub.call(d)===Mc))
},isEmptyObject:function(b){
for(var c in b)return!1;
return!0
},type:function(b){
return null==b?b+"":"object"==typeof b||"function"==typeof b?Ya[Tb.call(b)]||"object":typeof b
},globalEval:function(b){
d(b)
},camelCase:function(b){
return b.replace(Oc,"ms-").replace(Pc,Qc)
},each:function(b,c){
var d,e=0;
if(f(b))for(d=b.length;
e<d&&!1!==c.call(b[e],e,b[e]);
e++);
else for(e in b)if(!1===c.call(b[e],e,
b[e]))break;
return b
},trim:function(b){
return null==b?"":(b+"").replace(Nc,"")
},makeArray:function(b,c){
var d=c||[];
return null!=b&&(f(Object(b))?m.merge(d,"string"==typeof b?[b]:b):sb.call(d,b)),d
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
var e,j,g=0,m=[];
if(f(b))for(e=
b.length;
g<e;
g++)j=c(b[g],g,d),null!=j&&m.push(j);
else for(g in b)j=c(b[g],g,d),null!=j&&m.push(j);
return Kb.apply([],m)
},guid:1,proxy:function(b,c){
var d,e,f;
if("string"==typeof c&&(d=b[c],c=b,b=d),m.isFunction(b))return e=xa.call(arguments,2),f=function(){
return b.apply(c||this,e.concat(xa.call(arguments)))
},f.guid=b.guid=b.guid||m.guid++,f
},now:Date.now,support:J
});
"function"==typeof Symbol&&(m.fn[Symbol.iterator]=wa[Symbol.iterator]);
m.each("Boolean Number String Function Array Date RegExp Object Error Symbol".split(" "),
function(b,c){
Ya["[object "+c+"]"]=c.toLowerCase()
});
var pa,tb=b,L=function(b,c,d,e){
var f,j,g,m,p,q=c&&c.ownerDocument,l=c?c.nodeType:9;
if(d=d||[],"string"!=typeof b||!b||1!==l&&9!==l&&11!==l)return d;
if(!e&&((c?c.ownerDocument||c:ba)!==K&&qa(c),c=c||K,ca)){
if(11!==l&&(m=Rc.exec(b)))if(f=m[1])if(9===l){
if(!(j=c.getElementById(f)))return d;
if(j.id===f)return d.push(j),d
}else{
if(q&&(j=q.getElementById(f))&&Oa(c,j)&&j.id===f)return d.push(j),d
}else{
if(m[2])return ra.apply(d,c.getElementsByTagName(b)),
d;
if((f=m[3])&&P.getElementsByClassName&&c.getElementsByClassName)return ra.apply(d,c.getElementsByClassName(f)),d
}if(P.qsa&&!$a[b+" "]&&(!R||!R.test(b))){
if(1!==l)q=c,p=b;
else if("object"!==c.nodeName.toLowerCase()){
(g=c.getAttribute("id"))?g=g.replace(Vb,Wb):c.setAttribute("id",g=M);
j=Pa(b);
for(f=j.length;
f--;
)j[f]="#"+g+" "+ab(j[f]);
p=j.join(",");
q=ub.test(b)&&vb(c.parentNode)||c
}if(p)try{
return ra.apply(d,q.querySelectorAll(p)),d
}catch(n){

}finally{
g===M&&c.removeAttribute("id")
}
}
}return Xb(b.replace(bb,
"$1"),c,d,e)
},wb=function(){
function b(d,e){
return c.push(d+" ")>G.cacheLength&&delete b[c.shift()],b[d+" "]=e
}var c=[];
return b
},ga=function(b){
return b[M]=!0,b
},ia=function(b){
var c=K.createElement("fieldset");
try{
return!!b(c)
}catch(d){
return!1
}finally{
c.parentNode&&c.parentNode.removeChild(c)
}
},xb=function(b,c){
for(var d=b.split("|"),e=d.length;
e--;
)G.attrHandle[d[e]]=c
},Yb=function(b,c){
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
},Zb=function(b){
return function(c){
return"form"in c?c.parentNode&&!1===c.disabled?"label"in c?"label"in c.parentNode?c.parentNode.disabled===b:c.disabled===b:c.isDisabled===b||c.isDisabled!==!b&&Uc(c)===b:c.disabled===b:"label"in c&&c.disabled===b
}
},ya=function(b){
return ga(function(c){
return c=
+c,ga(function(d,e){
for(var f,j=b([],d.length,c),g=j.length;
g--;
)d[f=j[g]]&&(d[f]=!(e[f]=d[f]))
})
})
},vb=function(b){
return b&&"undefined"!=typeof b.getElementsByTagName&&b
},$b=function(){

},ab=function(b){
for(var c=0,d=b.length,e="";
c<d;
c++)e+=b[c].value;
return e
},cb=function(b,c,d){
var e=c.dir,f=c.next,j=f||e,g=d&&"parentNode"===j,m=Vc++;
return c.first?function(c,d,f){
for(;
c=c[e];
)if(1===c.nodeType||g)return b(c,d,f);
return!1
}:function(c,d,O){
var A,p,q,l=[ja,m];
if(O)for(;
c=c[e];
){
if((1===c.nodeType||
g)&&b(c,d,O))return!0
}else for(;
c=c[e];
)if(1===c.nodeType||g)if(q=c[M]||(c[M]={

}),p=q[c.uniqueID]||(q[c.uniqueID]={

}),f&&f===c.nodeName.toLowerCase())c=c[e]||c;
else{
if((A=p[j])&&A[0]===ja&&A[1]===m)return l[2]=A[2];
if(p[j]=l,l[2]=b(c,d,O))return!0
}return!1
}
},yb=function(b){
return 1<b.length?function(c,d,e){
for(var f=b.length;
f--;
)if(!b[f](c,d,e))return!1;
return!0
}:b[0]
},db=function(b,c,d,e,f){
for(var j,g=[],m=0,p=b.length,q=null!=c;
m<p;
m++)(j=b[m])&&(d&&!d(j,e,f)||(g.push(j),q&&c.push(m)));
return g
},
zb=function(b,c,d,e,f,j){
return e&&!e[M]&&(e=zb(e)),f&&!f[M]&&(f=zb(f,j)),ga(function(j,g,m,p){
var q,l,n=[],r=[],Ja=g.length,s;
if(!(s=j)){
s=c||"*";
for(var u=m.nodeType?[m]:m,t=[],y=0,x=u.length;
y<x;
y++)L(s,u[y],t);
s=t
}s=!b||!j&&c?s:db(s,n,b,m,p);
u=d?f||(j?b:Ja||e)?[]:g:s;
if(d&&d(s,u,m,p),e){
q=db(u,r);
e(q,[],m,p);
for(m=q.length;
m--;
)(l=q[m])&&(u[r[m]]=!(s[r[m]]=l))
}if(j){
if(f||b){
if(f){
q=[];
for(m=u.length;
m--;
)(l=u[m])&&q.push(s[m]=l);
f(null,u=[],q,p)
}for(m=u.length;
m--;
)(l=u[m])&&-1<(q=f?za(j,l):
n[m])&&(j[q]=!(g[q]=l))
}
}else u=db(u===g?u.splice(Ja,u.length):u),f?f(null,g,u,p):ra.apply(g,u)
})
},Ab=function(b){
var c,d,e,f=b.length,j=G.relative[b[0].type];
d=j||G.relative[" "];
for(var g=j?1:0,m=cb(function(b){
return b===c
},d,!0),p=cb(function(b){
return-1<za(c,b)
},d,!0),q=[function(b,d,e){
b=!j&&(e||d!==eb)||((c=d).nodeType?m(b,d,e):p(b,d,e));
return c=null,b
}];
g<f;
g++)if(d=G.relative[b[g].type])q=[cb(yb(q),d)];
else{
if(d=G.filter[b[g].type].apply(null,b[g].matches),d[M]){
for(e=++g;
e<f&&!G.relative[b[e].type];
e++);

return zb(1<g&&yb(q),1<g&&ab(b.slice(0,g-1).concat({
value:" "===b[g-2].type?"*":""
})).replace(bb,"$1"),d,g<e&&Ab(b.slice(g,e)),e<f&&Ab(b=b.slice(e)),e<f&&ab(b))
}q.push(d)
}return yb(q)
},Ea,P,G,fb,ac,Pa,Bb,Xb,eb,sa,Fa,qa,K,da,ca,R,Aa,gb,Oa,M="sizzle"+1*new Date,ba=tb.document,ja=0,Vc=0,bc=wb(),cc=wb(),$a=wb(),Cb=function(b,c){
return b===c&&(Fa=!0),0
},Wc={

}.hasOwnProperty,Ba=[],Xc=Ba.pop,Yc=Ba.push,ra=Ba.push,dc=Ba.slice,za=function(b,c){
for(var d=0,e=b.length;
d<e;
d++)if(b[d]===c)return d;
return-1
},
Zc=/[\x20\t\r\n\f]+/g,bb=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,$c=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,ad=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,bd=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,cd=RegExp(":((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:\\((('((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\")|((?:\\\\.|[^\\\\()[\\]]|\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:[\\x20\\t\\r\\n\\f]*([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|((?:\\\\.|[\\w-]|[^\x00-\\xa0])+))|)[\\x20\\t\\r\\n\\f]*\\])*)|.*)\\)|)"),
dd=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,hb={
ID:/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,TAG:/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,ATTR:RegExp("^\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:[\\x20\\t\\r\\n\\f]*([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|((?:\\\\.|[\\w-]|[^\x00-\\xa0])+))|)[\\x20\\t\\r\\n\\f]*\\]"),PSEUDO:RegExp("^:((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:\\((('((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\")|((?:\\\\.|[^\\\\()[\\]]|\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:[\\x20\\t\\r\\n\\f]*([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|((?:\\\\.|[\\w-]|[^\x00-\\xa0])+))|)[\\x20\\t\\r\\n\\f]*\\])*)|.*)\\)|)"),
CHILD:RegExp("^:(only|first|last|nth|nth-last)-(child|of-type)(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)","i"),bool:RegExp("^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$","i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)",
"i")
},ed=/^(?:input|select|textarea|button)$/i,fd=/^h\d$/i,Qa=/^[^{
]+\{
\s*\[native \w/,Rc=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,ub=/[+~]/,ka=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,la=function(b,c,d){
b="0x"+c-65536;
return b!==b||d?c:0>b?String.fromCharCode(b+65536):String.fromCharCode(b>>10|55296,1023&b|56320)
},Vb=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,Wb=function(b,c){
return c?"\x00"===b?"\ufffd":b.slice(0,-1)+"\\"+b.charCodeAt(b.length-1).toString(16)+" ":"\\"+b
},ec=function(){
qa()
},
Uc=cb(function(b){
return!0===b.disabled&&("form"in b||"label"in b)
},{
dir:"parentNode",next:"legend"
});
try{
ra.apply(Ba=dc.call(ba.childNodes),ba.childNodes),Ba[ba.childNodes.length].nodeType
}catch(Id){
ra={
apply:Ba.length?function(b,c){
Yc.apply(b,dc.call(c))
}:function(b,c){
for(var d=b.length,e=0;
b[d++]=c[e++];
);
b.length=d-1
}
}
}P=L.support={

};
ac=L.isXML=function(b){
b=b&&(b.ownerDocument||b).documentElement;
return!!b&&"HTML"!==b.nodeName
};
qa=L.setDocument=function(b){
var c,d;
b=b?b.ownerDocument||b:ba;

return b!==K&&9===b.nodeType&&b.documentElement?(K=b,da=K.documentElement,ca=!ac(K),ba!==K&&(d=K.defaultView)&&d.top!==d&&(d.addEventListener?d.addEventListener("unload",ec,!1):d.attachEvent&&d.attachEvent("onunload",ec)),P.attributes=ia(function(b){
return b.className="i",!b.getAttribute("className")
}),P.getElementsByTagName=ia(function(b){
return b.appendChild(K.createComment("")),!b.getElementsByTagName("*").length
}),P.getElementsByClassName=Qa.test(K.getElementsByClassName),P.getById=ia(function(b){
return da.appendChild(b).id=
M,!K.getElementsByName||!K.getElementsByName(M).length
}),P.getById?(G.filter.ID=function(b){
var c=b.replace(ka,la);
return function(b){
return b.getAttribute("id")===c
}
},G.find.ID=function(b,c){
if("undefined"!=typeof c.getElementById&&ca){
var d=c.getElementById(b);
return d?[d]:[]
}
}):(G.filter.ID=function(b){
var c=b.replace(ka,la);
return function(b){
return(b="undefined"!=typeof b.getAttributeNode&&b.getAttributeNode("id"))&&b.value===c
}
},G.find.ID=function(b,c){
if("undefined"!=typeof c.getElementById&&
ca){
var d,e,f,j=c.getElementById(b);
if(j){
if(d=j.getAttributeNode("id"),d&&d.value===b)return[j];
f=c.getElementsByName(b);
for(e=0;
j=f[e++];
)if(d=j.getAttributeNode("id"),d&&d.value===b)return[j]
}return[]
}
}),G.find.TAG=P.getElementsByTagName?function(b,c){
return"undefined"!=typeof c.getElementsByTagName?c.getElementsByTagName(b):P.qsa?c.querySelectorAll(b):void 0
}:function(b,c){
var d,e=[],f=0,j=c.getElementsByTagName(b);
if("*"===b){
for(;
d=j[f++];
)1===d.nodeType&&e.push(d);
return e
}return j
},G.find.CLASS=
P.getElementsByClassName&&function(b,c){
if("undefined"!=typeof c.getElementsByClassName&&ca)return c.getElementsByClassName(b)
},Aa=[],R=[],(P.qsa=Qa.test(K.querySelectorAll))&&(ia(function(b){
da.appendChild(b).innerHTML="<a id='"+M+"'></a><select id='"+M+"-\r\\' msallowcapture=''><option selected=''></option></select>";
b.querySelectorAll("[msallowcapture^='']").length&&R.push("[*^$]=[\\x20\\t\\r\\n\\f]*(?:''|\"\")");
b.querySelectorAll("[selected]").length||R.push("\\[[\\x20\\t\\r\\n\\f]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)");

b.querySelectorAll("[id~="+M+"-]").length||R.push("~=");
b.querySelectorAll(":checked").length||R.push(":checked");
b.querySelectorAll("a#"+M+"+*").length||R.push(".#.+[+~]")
}),ia(function(b){
b.innerHTML="<a href='' disabled='disabled'></a><select disabled='disabled'><option/></select>";
var c=K.createElement("input");
c.setAttribute("type","hidden");
b.appendChild(c).setAttribute("name","D");
b.querySelectorAll("[name=d]").length&&R.push("name[\\x20\\t\\r\\n\\f]*[*^$|!~]?=");
2!==b.querySelectorAll(":enabled").length&&
R.push(":enabled",":disabled");
da.appendChild(b).disabled=!0;
2!==b.querySelectorAll(":disabled").length&&R.push(":enabled",":disabled");
b.querySelectorAll("*,:x");
R.push(",.*:")
})),(P.matchesSelector=Qa.test(gb=da.matches||da.webkitMatchesSelector||da.mozMatchesSelector||da.oMatchesSelector||da.msMatchesSelector))&&ia(function(b){
P.disconnectedMatch=gb.call(b,"*");
gb.call(b,"[s!='']:x");
Aa.push("!=",":((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:\\((('((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\")|((?:\\\\.|[^\\\\()[\\]]|\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:[\\x20\\t\\r\\n\\f]*([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|((?:\\\\.|[\\w-]|[^\x00-\\xa0])+))|)[\\x20\\t\\r\\n\\f]*\\])*)|.*)\\)|)")
}),
R=R.length&&RegExp(R.join("|")),Aa=Aa.length&&RegExp(Aa.join("|")),c=Qa.test(da.compareDocumentPosition),Oa=c||Qa.test(da.contains)?function(b,c){
var d=9===b.nodeType?b.documentElement:b,e=c&&c.parentNode;
return b===e||!(!e||1!==e.nodeType||!(d.contains?d.contains(e):b.compareDocumentPosition&&16&b.compareDocumentPosition(e)))
}:function(b,c){
if(c)for(;
c=c.parentNode;
)if(c===b)return!0;
return!1
},Cb=c?function(b,c){
if(b===c)return Fa=!0,0;
var d=!b.compareDocumentPosition-!c.compareDocumentPosition;

return d?d:(d=(b.ownerDocument||b)===(c.ownerDocument||c)?b.compareDocumentPosition(c):1,1&d||!P.sortDetached&&c.compareDocumentPosition(b)===d?b===K||b.ownerDocument===ba&&Oa(ba,b)?-1:c===K||c.ownerDocument===ba&&Oa(ba,c)?1:sa?za(sa,b)-za(sa,c):0:4&d?-1:1)
}:function(b,c){
if(b===c)return Fa=!0,0;
var d,e=0;
d=b.parentNode;
var f=c.parentNode,j=[b],D=[c];
if(!d||!f)return b===K?-1:c===K?1:d?-1:f?1:sa?za(sa,b)-za(sa,c):0;
if(d===f)return Yb(b,c);
for(d=b;
d=d.parentNode;
)j.unshift(d);
for(d=c;
d=d.parentNode;
)D.unshift(d);

for(;
j[e]===D[e];
)e++;
return e?Yb(j[e],D[e]):j[e]===ba?-1:D[e]===ba?1:0
},K):K
};
L.matches=function(b,c){
return L(b,null,null,c)
};
L.matchesSelector=function(b,c){
if((b.ownerDocument||b)!==K&&qa(b),c=c.replace(bd,"='$1']"),P.matchesSelector&&ca&&!$a[c+" "]&&(!Aa||!Aa.test(c))&&(!R||!R.test(c)))try{
var d=gb.call(b,c);
if(d||P.disconnectedMatch||b.document&&11!==b.document.nodeType)return d
}catch(e){

}return 0<L(c,K,null,[b]).length
};
L.contains=function(b,c){
return(b.ownerDocument||b)!==K&&qa(b),Oa(b,c)
};

L.attr=function(b,c){
(b.ownerDocument||b)!==K&&qa(b);
var d=G.attrHandle[c.toLowerCase()],d=d&&Wc.call(G.attrHandle,c.toLowerCase())?d(b,c,!ca):void 0;
return void 0!==d?d:P.attributes||!ca?b.getAttribute(c):(d=b.getAttributeNode(c))&&d.specified?d.value:null
};
L.escape=function(b){
return(b+"").replace(Vb,Wb)
};
L.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
L.uniqueSort=function(b){
var c,d=[],e=0,f=0;
if(Fa=!P.detectDuplicates,sa=!P.sortStable&&b.slice(0),b.sort(Cb),Fa){
for(;
c=
b[f++];
)c===b[f]&&(e=d.push(f));
for(;
e--;
)b.splice(d[e],1)
}return sa=null,b
};
fb=L.getText=function(b){
var c,d="",e=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=b.nextSibling)d+=fb(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[e++];
)d+=fb(c);
return d
};
G=L.selectors={
cacheLength:50,createPseudo:ga,match:hb,attrHandle:{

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
return b[1]=b[1].toLowerCase(),"nth"===b[1].slice(0,3)?(b[3]||L.error(b[0]),b[4]=+(b[4]?b[5]+(b[6]||1):2*("even"===b[3]||"odd"===b[3])),b[5]=+(b[7]+b[8]||"odd"===b[3])):b[3]&&L.error(b[0]),b
},PSEUDO:function(b){
var c,d=!b[6]&&b[2];
return hb.CHILD.test(b[0])?null:(b[3]?b[2]=b[4]||b[5]||"":d&&cd.test(d)&&
(c=Pa(d,!0))&&(c=d.indexOf(")",d.length-c)-d.length)&&(b[0]=b[0].slice(0,c),b[2]=d.slice(0,c)),b.slice(0,3))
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
var c=bc[b+" "];
return c||(c=RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))&&bc(b,function(b){
return c.test("string"==typeof b.className&&b.className||"undefined"!=typeof b.getAttribute&&b.getAttribute("class")||
"")
})
},ATTR:function(b,c,d){
return function(e){
e=L.attr(e,b);
return null==e?"!="===c:!c||(e+="","="===c?e===d:"!="===c?e!==d:"^="===c?d&&0===e.indexOf(d):"*="===c?d&&-1<e.indexOf(d):"$="===c?d&&e.slice(-d.length)===d:"~="===c?-1<(" "+e.replace(Zc," ")+" ").indexOf(d):"|="===c&&(e===d||e.slice(0,d.length+1)===d+"-"))
}
},CHILD:function(b,c,d,e,f){
var j="nth"!==b.slice(0,3),g="last"!==b.slice(-4),m="of-type"===c;
return 1===e&&0===f?function(b){
return!!b.parentNode
}:function(c,d,O){
var p,q,l,A,n,r;
d=j!==
g?"nextSibling":"previousSibling";
var s=c.parentNode,u=m&&c.nodeName.toLowerCase();
O=!O&&!m;
var t=!1;
if(s){
if(j){
for(;
d;
){
for(A=c;
A=A[d];
)if(m?A.nodeName.toLowerCase()===u:1===A.nodeType)return!1;
r=d="only"===b&&!r&&"nextSibling"
}return!0
}if(r=[g?s.firstChild:s.lastChild],g&&O){
A=s;
l=A[M]||(A[M]={

});
q=l[A.uniqueID]||(l[A.uniqueID]={

});
p=q[b]||[];
t=(n=p[0]===ja&&p[1])&&p[2];
for(A=n&&s.childNodes[n];
A=++n&&A&&A[d]||(t=n=0)||r.pop();
)if(1===A.nodeType&&++t&&A===c){
q[b]=[ja,n,t];
break
}
}else if(O&&(A=
c,l=A[M]||(A[M]={

}),q=l[A.uniqueID]||(l[A.uniqueID]={

}),p=q[b]||[],n=p[0]===ja&&p[1],t=n),!1===t)for(;
(A=++n&&A&&A[d]||(t=n=0)||r.pop())&&(!(m?A.nodeName.toLowerCase()===u:1===A.nodeType)||!++t||!(O&&(l=A[M]||(A[M]={

}),q=l[A.uniqueID]||(l[A.uniqueID]={

}),q[b]=[ja,t]),A===c));
);
return t-=f,t===e||0===t%e&&0<=t/e
}
}
},PSEUDO:function(b,c){
var d,e=G.pseudos[b]||G.setFilters[b.toLowerCase()]||L.error("unsupported pseudo: "+b);
return e[M]?e(c):1<e.length?(d=[b,b,"",c],G.setFilters.hasOwnProperty(b.toLowerCase())?
ga(function(b,d){
for(var f,j=e(b,c),D=j.length;
D--;
)f=za(b,j[D]),b[f]=!(d[f]=j[D])
}):function(b){
return e(b,0,d)
}):e
}
},pseudos:{
not:ga(function(b){
var c=[],d=[],e=Bb(b.replace(bb,"$1"));
return e[M]?ga(function(b,c,d,f){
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
return 0<L(b,c).length
}
}),contains:ga(function(b){
return b=b.replace(ka,la),function(c){
return-1<(c.textContent||
c.innerText||fb(c)).indexOf(b)
}
}),lang:ga(function(b){
return dd.test(b||"")||L.error("unsupported lang: "+b),b=b.replace(ka,la).toLowerCase(),function(c){
var d;
do if(d=ca?c.lang:c.getAttribute("xml:lang")||c.getAttribute("lang"))return d=d.toLowerCase(),d===b||0===d.indexOf(b+"-");
while((c=c.parentNode)&&1===c.nodeType);
return!1
}
}),target:function(b){
var c=tb.location&&tb.location.hash;
return c&&c.slice(1)===b.id
},root:function(b){
return b===da
},focus:function(b){
return b===K.activeElement&&(!K.hasFocus||
K.hasFocus())&&!(!b.type&&!b.href&&!~b.tabIndex)
},enabled:Zb(!1),disabled:Zb(!0),checked:function(b){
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
return!G.pseudos.empty(b)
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
},first:ya(function(){
return[0]
}),last:ya(function(b,c){
return[c-1]
}),eq:ya(function(b,c,d){
return[0>d?d+c:d]
}),even:ya(function(b,c){
for(var d=0;
d<c;
d+=2)b.push(d);
return b
}),odd:ya(function(b,c){
for(var d=1;
d<c;
d+=2)b.push(d);
return b
}),lt:ya(function(b,c,
d){
for(c=0>d?d+c:d;
0<=--c;
)b.push(c);
return b
}),gt:ya(function(b,c,d){
for(d=0>d?d+c:d;
++d<c;
)b.push(d);
return b
})
}
};
G.pseudos.nth=G.pseudos.eq;
for(Ea in{
radio:!0,checkbox:!0,file:!0,password:!0,image:!0
})G.pseudos[Ea]=Sc(Ea);
for(Ea in{
submit:!0,reset:!0
})G.pseudos[Ea]=Tc(Ea);
$b.prototype=G.filters=G.pseudos;
G.setFilters=new $b;
Pa=L.tokenize=function(b,c){
var d,e,f,j,g,m,p;
if(g=cc[b+" "])return c?0:g.slice(0);
g=b;
m=[];
for(p=G.preFilter;
g;
){
d&&!(e=$c.exec(g))||(e&&(g=g.slice(e[0].length)||g),m.push(f=
[]));
d=!1;
(e=ad.exec(g))&&(d=e.shift(),f.push({
value:d,type:e[0].replace(bb," ")
}),g=g.slice(d.length));
for(j in G.filter)!(e=hb[j].exec(g))||p[j]&&!(e=p[j](e))||(d=e.shift(),f.push({
value:d,type:j,matches:e
}),g=g.slice(d.length));
if(!d)break
}return c?g.length:g?L.error(b):cc(b,m).slice(0)
};
pa=(Bb=L.compile=function(b,c){
var d,e=[],f=[],j=$a[b+" "];
if(!j){
c||(c=Pa(b));
for(d=c.length;
d--;
)j=Ab(c[d]),j[M]?e.push(j):f.push(j);
d=$a;
var g=0<e.length,m=0<f.length,j=function(b,c,d,j,D){
var O,p,q,l=0,A="0",
n=b&&[],r=[],s=eb,u=b||m&&G.find.TAG("*",D),Ja=ja+=null==s?1:Math.random()||0.1,t=u.length;
for(D&&(eb=c===K||c||D);
A!==t&&null!=(O=u[A]);
A++){
if(m&&O){
p=0;
for(c||O.ownerDocument===K||(qa(O),d=!ca);
q=f[p++];
)if(q(O,c||K,d)){
j.push(O);
break
}D&&(ja=Ja)
}g&&((O=!q&&O)&&l--,b&&n.push(O))
}if(l+=A,g&&A!==l){
for(p=0;
q=e[p++];
)q(n,r,c,d);
if(b){
if(0<l)for(;
A--;
)n[A]||r[A]||(r[A]=Xc.call(j));
r=db(r)
}ra.apply(j,r);
D&&!b&&0<r.length&&1<l+e.length&&L.uniqueSort(j)
}return D&&(ja=Ja,eb=s),n
},j=g?ga(j):j,j=d(b,j);

j.selector=b
}return j
},Xb=L.select=function(b,c,d,e){
var f,j,g,m,p,q="function"==typeof b&&b,l=!e&&Pa(b=q.selector||b);
if(d=d||[],1===l.length){
if(j=l[0]=l[0].slice(0),2<j.length&&"ID"===(g=j[0]).type&&9===c.nodeType&&ca&&G.relative[j[1].type]){
if(c=(G.find.ID(g.matches[0].replace(ka,la),c)||[])[0],!c)return d;
q&&(c=c.parentNode);
b=b.slice(j.shift().value.length)
}for(f=hb.needsContext.test(b)?0:j.length;
f--&&!(g=j[f],G.relative[m=g.type]);
)if((p=G.find[m])&&(e=p(g.matches[0].replace(ka,la),ub.test(j[0].type)&&
vb(c.parentNode)||c))){
if(j.splice(f,1),b=e.length&&ab(j),!b)return ra.apply(d,e),d;
break
}
}return(q||Bb(b,l))(e,c,!ca,d,!c||ub.test(b)&&vb(c.parentNode)||c),d
},P.sortStable=M.split("").sort(Cb).join("")===M,P.detectDuplicates=!!Fa,qa(),P.sortDetached=ia(function(b){
return 1&b.compareDocumentPosition(K.createElement("fieldset"))
}),ia(function(b){
return b.innerHTML="<a href='#'></a>","#"===b.firstChild.getAttribute("href")
})||xb("type|href|height|width",function(b,c,d){
if(!d)return b.getAttribute(c,
"type"===c.toLowerCase()?1:2)
}),P.attributes&&ia(function(b){
return b.innerHTML="<input/>",b.firstChild.setAttribute("value",""),""===b.firstChild.getAttribute("value")
})||xb("value",function(b,c,d){
if(!d&&"input"===b.nodeName.toLowerCase())return b.defaultValue
}),ia(function(b){
return null==b.getAttribute("disabled")
})||xb("checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped",function(b,c,d){
var e;
if(!d)return!0===b[c]?c.toLowerCase():
(e=b.getAttributeNode(c))&&e.specified?e.value:null
}),L);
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
},fc=function(b,c){
for(var d=[];
b;
b=b.nextSibling)1===b.nodeType&&b!==c&&d.push(b);
return d
},gc=m.expr.match.needsContext,hc=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,
Cc=/^.[^:#\[\.,]*$/;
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
return!!g(this,"string"==typeof b&&gc.test(b)?m(b):b||[],!1).length
}
});
var ic,gd=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(m.fn.init=function(b,c,d){
var e,f;
if(!b)return this;
if(d=d||ic,"string"==typeof b){
if(e="<"===b[0]&&">"===b[b.length-1]&&3<=b.length?[null,b,null]:gd.exec(b),!e||!e[1]&&c)return!c||c.jquery?(c||d).find(b):this.constructor(c).find(b);
if(e[1]){
if(c=c instanceof m?c[0]:c,m.merge(this,m.parseHTML(e[1],
c&&c.nodeType?c.ownerDocument||c:E,!0)),hc.test(e[1])&&m.isPlainObject(c))for(e in c)m.isFunction(this[e])?this[e](c[e]):this.attr(e,c[e]);
return this
}return f=E.getElementById(e[2]),f&&(this[0]=f,this.length=1),this
}return b.nodeType?(this[0]=b,this.length=1,this):m.isFunction(b)?void 0!==d.ready?d.ready(b):b(m):m.makeArray(b,this)
}).prototype=m.fn;
ic=m(E);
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
if(!gc.test(b))for(;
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
return fc((b.parentNode||{

}).firstChild,b)
},children:function(b){
return fc(b.firstChild)
},contents:function(b){
return e(b,"iframe")?b.contentDocument:(e(b,"template")&&(b=b.content||b),m.merge([],b.childNodes))
}
},function(b,c){
m.fn[b]=function(d,e){
var f=m.map(this,c,d);
return"Until"!==b.slice(-5)&&
(e=d),e&&"string"==typeof e&&(f=m.filter(e,f)),1<this.length&&(id[b]||m.uniqueSort(f),hd.test(b)&&f.reverse()),this.pushStack(f)
}
});
var aa=/[^\x20\t\r\n\f]+/g;
m.Callbacks=function(b){
var c;
if("string"==typeof b){
var d={

};
c=(m.each(b.match(aa)||[],function(b,c){
d[c]=!0
}),d)
}else c=m.extend({

},b);
b=c;
var e,f,j,g,p=[],q=[],l=-1,n=function(){
g=g||b.once;
for(j=e=!0;
q.length;
l=-1)for(f=q.shift();
++l<p.length;
)!1===p[l].apply(f[0],f[1])&&b.stopOnFalse&&(l=p.length,f=!1);
b.memory||(f=!1);
e=!1;
g&&(p=f?[]:
"")
},r={
add:function(){
return p&&(f&&!e&&(l=p.length-1,q.push(f)),function Ic(c){
m.each(c,function(c,d){
m.isFunction(d)?b.unique&&r.has(d)||p.push(d):d&&d.length&&"string"!==m.type(d)&&Ic(d)
})
}(arguments),f&&!e&&n()),this
},remove:function(){
return m.each(arguments,function(b,c){
for(var d;
-1<(d=m.inArray(c,p,d));
)p.splice(d,1),d<=l&&l--
}),this
},has:function(b){
return b?-1<m.inArray(b,p):0<p.length
},empty:function(){
return p&&(p=[]),this
},disable:function(){
return g=q=[],p=f="",this
},disabled:function(){
return!p
},
lock:function(){
return g=q=[],f||e||(p=f=""),this
},locked:function(){
return!!g
},fireWith:function(b,c){
return g||(c=c||[],c=[b,c.slice?c.slice():c],q.push(c),e||n()),this
},fire:function(){
return r.fireWith(this,arguments),this
},fired:function(){
return!!j
}
};
return r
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
function g(c,d,e,f){
return function(){
var p=this,q=arguments,O=function(){
var b,l;
if(!(c<D)){
if(b=e.apply(p,q),b===d.promise())throw new TypeError("Thenable self-resolution");
l=b&&("object"==typeof b||"function"==typeof b)&&b.then;
m.isFunction(l)?f?l.call(b,g(D,d,n,f),g(D,d,j,f)):(D++,l.call(b,g(D,d,n,f),g(D,d,j,f),g(D,d,n,d.notifyWith))):(e!==n&&(p=void 0,q=[b]),(f||d.resolveWith)(p,q))
}
},l=f?O:function(){
try{
O()
}catch(b){
m.Deferred.exceptionHook&&m.Deferred.exceptionHook(b,
l.stackTrace),c+1>=D&&(e!==j&&(p=void 0,q=[b]),d.rejectWith(p,q))
}
};
c?l():(m.Deferred.getStackHook&&(l.stackTrace=m.Deferred.getStackHook()),b.setTimeout(l))
}
}var D=0;
return m.Deferred(function(b){
d[0][3].add(g(0,b,m.isFunction(f)?f:n,b.notifyWith));
d[1][3].add(g(0,b,m.isFunction(c)?c:n));
d[2][3].add(g(0,b,m.isFunction(e)?e:j))
}).promise()
},promise:function(b){
return null!=b?m.extend(b,f):f
}
},g={

};
return m.each(d,function(b,c){
var j=c[2],D=c[5];
f[c[1]]=j.add;
D&&j.add(function(){
e=D
},d[3-b][2].disable,
d[0][2].lock);
j.add(c[3].fire);
g[c[0]]=function(){
return g[c[0]+"With"](this===g?void 0:this,arguments),this
};
g[c[0]+"With"]=j.fireWith
}),f.promise(g),c&&c.call(g,g),g
},when:function(b){
var c=arguments.length,d=c,e=Array(d),f=xa.call(arguments),j=m.Deferred(),g=function(b){
return function(d){
e[b]=this;
f[b]=1<arguments.length?xa.call(arguments):d;
--c||j.resolveWith(e,f)
}
};
if(1>=c&&(p(b,j.done(g(d)).resolve,j.reject,!c),"pending"===j.state()||m.isFunction(f[d]&&f[d].then)))return j.then();
for(;
d--;
)p(f[d],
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
var Db=m.Deferred();
m.fn.ready=function(b){
return Db.then(b)["catch"](function(b){
m.readyException(b)
}),this
};
m.extend({
isReady:!1,readyWait:1,ready:function(b){
(!0===b?--m.readyWait:
m.isReady)||(m.isReady=!0,!0!==b&&0<--m.readyWait||Db.resolveWith(E,[m]))
}
});
m.ready.then=Db.then;
"complete"===E.readyState||"loading"!==E.readyState&&!E.documentElement.doScroll?b.setTimeout(m.ready):(E.addEventListener("DOMContentLoaded",q),b.addEventListener("load",q));
var ma=function(b,c,d,e,f,j,g){
var p=0,q=b.length,l=null==d;
if("object"===m.type(d))for(p in f=!0,d)ma(b,c,p,d[p],!0,j,g);
else if(void 0!==e&&(f=!0,m.isFunction(e)||(g=!0),l&&(g?(c.call(b,e),c=null):(l=c,c=function(b,c,d){
return l.call(m(b),
d)
})),c))for(;
p<q;
p++)c(b[p],d,g?e:e.call(b[p],p,c(b[p],d)));
return f?b:l?c.call(b):q?c(b[0],d):j
},ib=function(b){
return 1===b.nodeType||9===b.nodeType||!+b.nodeType
};
r.uid=1;
r.prototype={
cache:function(b){
var c=b[this.expando];
return c||(c={

},ib(b)&&(b.nodeType?b[this.expando]=c:Object.defineProperty(b,this.expando,{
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
Array.isArray(c)?c=c.map(m.camelCase):(c=m.camelCase(c),c=c in e?[c]:c.match(aa)||[]);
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
var B=new r,S=new r,Ec=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,Dc=/[A-Z]/g;
m.extend({
hasData:function(b){
return S.hasData(b)||B.hasData(b)
},data:function(b,c,d){
return S.access(b,c,d)
},removeData:function(b,c){
S.remove(b,c)
},_data:function(b,c,d){
return B.access(b,c,d)
},_removeData:function(b,c){
B.remove(b,c)
}
});
m.fn.extend({
data:function(b,c){
var d,e,f,j=this[0],g=j&&j.attributes;
if(void 0===b){
if(this.length&&(f=S.get(j),1===j.nodeType&&!B.get(j,
"hasDataAttrs"))){
for(d=g.length;
d--;
)g[d]&&(e=g[d].name,0===e.indexOf("data-")&&(e=m.camelCase(e.slice(5)),s(j,e,f[e])));
B.set(j,"hasDataAttrs",!0)
}return f
}return"object"==typeof b?this.each(function(){
S.set(this,b)
}):ma(this,function(c){
var d;
if(j&&void 0===c){
if((d=S.get(j,b),void 0!==d)||(d=s(j,b),void 0!==d))return d
}else this.each(function(){
S.set(this,b,c)
})
},null,c,1<arguments.length,null,!0)
},removeData:function(b){
return this.each(function(){
S.remove(this,b)
})
}
});
m.extend({
queue:function(b,
c,d){
var e;
if(b)return c=(c||"fx")+"queue",e=B.get(b,c),d&&(!e||Array.isArray(d)?e=B.access(b,c,m.makeArray(d)):e.push(d)),e||[]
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
return B.get(b,d)||B.access(b,d,{
empty:m.Callbacks("once memory").add(function(){
B.remove(b,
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
var d,e=1,f=m.Deferred(),j=this,g=this.length,p=function(){
--e||f.resolveWith(j,
[j])
};
"string"!=typeof b&&(c=b,b=void 0);
for(b=b||"fx";
g--;
)(d=B.get(j[g],b+"queueHooks"))&&d.empty&&(e++,d.empty.add(p));
return p(),f.promise(c)
}
});
var jc=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/.source,Ka=RegExp("^(?:([+-])=|)("+jc+")([a-z%]*)$","i"),ta=["Top","Right","Bottom","Left"],Ua=function(b,c){
return b=c||b,"none"===b.style.display||""===b.style.display&&m.contains(b.ownerDocument,b)&&"none"===m.css(b,"display")
},kc=function(b,c,d,e){
var f,j={

};
for(f in c)j[f]=b.style[f],b.style[f]=c[f];
d=
d.apply(b,e||[]);
for(f in c)b.style[f]=j[f];
return d
},Hb={

};
m.fn.extend({
show:function(){
return t(this,!0)
},hide:function(){
return t(this)
},toggle:function(b){
return"boolean"==typeof b?b?this.show():this.hide():this.each(function(){
Ua(this)?m(this).show():m(this).hide()
})
}
});
var lc=/^(?:checkbox|radio)$/i,Ib=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,Jb=/^$|\/(?:java|ecma)script/i,W={
option:[1,"<select multiple='multiple'>","</select>"],thead:[1,"<table>","</table>"],col:[2,"<table><colgroup>","</colgroup></table>"],
tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],_default:[0,"",""]
};
W.optgroup=W.option;
W.tbody=W.tfoot=W.colgroup=W.caption=W.thead;
W.th=W.td;
var Fc=/<|&#?\w+;
/,jb=E.createDocumentFragment().appendChild(E.createElement("div")),kb=E.createElement("input");
kb.setAttribute("type","radio");
kb.setAttribute("checked","checked");
kb.setAttribute("name","t");
jb.appendChild(kb);
J.checkClone=jb.cloneNode(!0).cloneNode(!0).lastChild.checked;
jb.innerHTML="<textarea>x</textarea>";

J.noCloneChecked=!!jb.cloneNode(!0).lastChild.defaultValue;
!0;
var lb=E.documentElement,kd=/^key/,ld=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,mc=/^([^.]*)(?:\.(.+)|)/;
m.event={
global:{

},add:function(b,c,d,e,f){
var j,g,p,q,l,n,r,s,u,t;
if(l=B.get(b)){
d.handler&&(j=d,d=j.handler,f=j.selector);
f&&m.find.matchesSelector(lb,f);
d.guid||(d.guid=m.guid++);
(q=l.events)||(q=l.events={

});
(g=l.handle)||(g=l.handle=function(c){
return"undefined"!=typeof m&&m.event.triggered!==c.type?m.event.dispatch.apply(b,
arguments):void 0
});
c=(c||"").match(aa)||[""];
for(l=c.length;
l--;
)p=mc.exec(c[l])||[],u=t=p[1],p=(p[2]||"").split(".").sort(),u&&(r=m.event.special[u]||{

},u=(f?r.delegateType:r.bindType)||u,r=m.event.special[u]||{

},n=m.extend({
type:u,origType:t,data:e,handler:d,guid:d.guid,selector:f,needsContext:f&&m.expr.match.needsContext.test(f),namespace:p.join(".")
},j),(s=q[u])||(s=q[u]=[],s.delegateCount=0,r.setup&&!1!==r.setup.call(b,e,p,g)||b.addEventListener&&b.addEventListener(u,g)),r.add&&(r.add.call(b,
n),n.handler.guid||(n.handler.guid=d.guid)),f?s.splice(s.delegateCount++,0,n):s.push(n),m.event.global[u]=!0)
}
},remove:function(b,c,d,e,f){
var j,g,p,q,l,n,r,s,u,t,y,x=B.hasData(b)&&B.get(b);
if(x&&(q=x.events)){
c=(c||"").match(aa)||[""];
for(l=c.length;
l--;
)if(p=mc.exec(c[l])||[],u=y=p[1],t=(p[2]||"").split(".").sort(),u){
r=m.event.special[u]||{

};
u=(e?r.delegateType:r.bindType)||u;
s=q[u]||[];
p=p[2]&&RegExp("(^|\\.)"+t.join("\\.(?:.*\\.|)")+"(\\.|$)");
for(g=j=s.length;
j--;
)n=s[j],!f&&y!==n.origType||
d&&d.guid!==n.guid||p&&!p.test(n.namespace)||e&&e!==n.selector&&("**"!==e||!n.selector)||(s.splice(j,1),n.selector&&s.delegateCount--,r.remove&&r.remove.call(b,n));
g&&!s.length&&(r.teardown&&!1!==r.teardown.call(b,t,x.handle)||m.removeEvent(b,u,x.handle),delete q[u])
}else for(u in q)m.event.remove(b,u+c[l],d,e,!0);
m.isEmptyObject(q)&&B.remove(b,"handle events")
}
},dispatch:function(b){
var c=m.event.fix(b),d,e,f,j,g,p,q=Array(arguments.length);
e=(B.get(this,"events")||{

})[c.type]||[];
var l=m.event.special[c.type]||
{

};
q[0]=c;
for(d=1;
d<arguments.length;
d++)q[d]=arguments[d];
if(c.delegateTarget=this,!l.preDispatch||!1!==l.preDispatch.call(this,c)){
p=m.event.handlers.call(this,c,e);
for(d=0;
(j=p[d++])&&!c.isPropagationStopped();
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
var d,e,f,j,g,p=[],q=c.delegateCount,l=b.target;
if(q&&l.nodeType&&!("click"===b.type&&1<=b.button))for(;
l!==this;
l=l.parentNode||this)if(1===l.nodeType&&("click"!==b.type||!0!==l.disabled)){
j=[];
g={

};
for(d=0;
d<q;
d++)e=c[d],f=e.selector+" ",void 0===g[f]&&(g[f]=e.needsContext?-1<m(f,this).index(l):m.find(f,this,null,[l]).length),g[f]&&j.push(e);
j.length&&p.push({
elem:l,handlers:j
})
}return l=this,
q<c.length&&p.push({
elem:l,handlers:c.slice(q)
}),p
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
C()&&this.focus)return this.focus(),!1
},delegateType:"focusin"
},blur:{
trigger:function(){
if(this===C()&&this.blur)return this.blur(),!1
},delegateType:"focusout"
},click:{
trigger:function(){
if("checkbox"===this.type&&this.click&&e(this,"input"))return this.click(),!1
},_default:function(b){
return e(b.target,"a")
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
return this instanceof m.Event?(b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||void 0===b.defaultPrevented&&!1===b.returnValue?I:x,this.target=b.target&&3===b.target.nodeType?b.target.parentNode:b.target,this.currentTarget=b.currentTarget,this.relatedTarget=b.relatedTarget):this.type=b,c&&m.extend(this,c),this.timeStamp=b&&b.timeStamp||m.now(),void(this[m.expando]=!0)):new m.Event(b,c)
};
m.Event.prototype={
constructor:m.Event,
isDefaultPrevented:x,isPropagationStopped:x,isImmediatePropagationStopped:x,isSimulated:!1,preventDefault:function(){
var b=this.originalEvent;
this.isDefaultPrevented=I;
b&&!this.isSimulated&&b.preventDefault()
},stopPropagation:function(){
var b=this.originalEvent;
this.isPropagationStopped=I;
b&&!this.isSimulated&&b.stopPropagation()
},stopImmediatePropagation:function(){
var b=this.originalEvent;
this.isImmediatePropagationStopped=I;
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
return La(this,b,c,d,e)
},one:function(b,c,d,e){
return La(this,b,c,d,e,1)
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
var e,f,j,g,p=b.cloneNode(!0),q=m.contains(b.ownerDocument,b);
if(!J.noCloneChecked&&!(1!==b.nodeType&&11!==b.nodeType||m.isXMLDoc(b))){
g=y(p);
j=y(b);
e=0;
for(f=j.length;
e<f;
e++){
var l=j[e],n=g[e],r=n.nodeName.toLowerCase();
"input"===r&&lc.test(l.type)?n.checked=l.checked:"input"!==r&&"textarea"!==r||(n.defaultValue=l.defaultValue)
}
}if(c)if(d){
j=
j||y(b);
g=g||y(p);
e=0;
for(f=j.length;
e<f;
e++)Ma(j[e],g[e])
}else Ma(b,p);
return g=y(p,"script"),0<g.length&&z(g,!q&&y(b,"script")),p
},cleanData:function(b){
for(var c,d,e,f=m.event.special,j=0;
void 0!==(d=b[j]);
j++)if(ib(d)){
if(c=d[B.expando]){
if(c.events)for(e in c.events)f[e]?m.event.remove(d,e):m.removeEvent(d,e,c.handle);
d[B.expando]=void 0
}d[S.expando]&&(d[S.expando]=void 0)
}
}
});
m.fn.extend({
detach:function(b){
return Va(this,b,!0)
},remove:function(b){
return Va(this,b)
},text:function(b){
return ma(this,
function(b){
return void 0===b?m.text(this):this.empty().each(function(){
1!==this.nodeType&&11!==this.nodeType&&9!==this.nodeType||(this.textContent=b)
})
},null,b,arguments.length)
},append:function(){
return na(this,arguments,function(b){
(1===this.nodeType||11===this.nodeType||9===this.nodeType)&&Ca(this,b).appendChild(b)
})
},prepend:function(){
return na(this,arguments,function(b){
if(1===this.nodeType||11===this.nodeType||9===this.nodeType){
var c=Ca(this,b);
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
if("string"==typeof b&&!nd.test(b)&&!W[(Ib.exec(b)||["",""])[1].toLowerCase()]){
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
j++)b=j===f?this:this.clone(!0),m(e[j])[c](b),sb.apply(d,b.get());
return this.pushStack(d)
}
});
var Lb=/^margin/,ob=RegExp("^("+jc+")(?!px)[a-z%]+$","i"),Wa=function(c){
var d=c.ownerDocument.defaultView;
return d&&d.opener||(d=b),d.getComputedStyle(c)
},nb=function(){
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
lb.appendChild(mb);
var c=b.getComputedStyle(ha);
nc="1%"!==c.top;
oc="2px"===c.marginLeft;
pc="4px"===c.width;
ha.style.marginRight="50%";
qc="4px"===c.marginRight;
lb.removeChild(mb);
ha=null
}
},nc,pc,qc,oc,mb=E.createElement("div"),ha=E.createElement("div");
ha.style&&(ha.style.backgroundClip="content-box",ha.cloneNode(!0).style.backgroundClip="",J.clearCloneStyle="content-box"===ha.style.backgroundClip,mb.style.cssText="border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute",
mb.appendChild(ha),m.extend(J,{
pixelPosition:function(){
return nb(),nc
},boxSizingReliable:function(){
return nb(),pc
},pixelMarginRight:function(){
return nb(),qc
},reliableMarginLeft:function(){
return nb(),oc
}
}));
!0;
var od=/^(none|table(?!-c[ea]).+)/,rc=/^--/,pd={
position:"absolute",visibility:"hidden",display:"block"
},sc={
letterSpacing:"0",fontWeight:"400"
},Ob=["Webkit","Moz","ms"],Nb=E.createElement("div").style;
m.extend({
cssHooks:{
opacity:{
get:function(b,c){
if(c){
var d=Na(b,"opacity");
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
var f,j,g,p=m.camelCase(c),q=rc.test(c),l=b.style;
return q||(c=X(p)),g=m.cssHooks[c]||m.cssHooks[p],void 0===d?g&&"get"in g&&void 0!==(f=g.get(b,!1,e))?f:l[c]:(j=typeof d,"string"===j&&(f=Ka.exec(d))&&f[1]&&
(d=u(b,c,f),j="number"),null!=d&&d===d&&("number"===j&&(d+=f&&f[3]||(m.cssNumber[p]?"":"px")),J.clearCloneStyle||""!==d||0!==c.indexOf("background")||(l[c]="inherit"),g&&"set"in g&&void 0===(d=g.set(b,d,e))||(q?l.setProperty(c,d):l[c]=d)),void 0)
}
},css:function(b,c,d,e){
var f,j,g,p=m.camelCase(c);
return rc.test(c)||(c=X(p)),g=m.cssHooks[c]||m.cssHooks[p],g&&"get"in g&&(f=g.get(b,!0,d)),void 0===f&&(f=Na(b,c,e)),"normal"===f&&c in sc&&(f=sc[c]),""===d||d?(j=parseFloat(f),!0===d||isFinite(j)?j||0:f):
f
}
});
m.each(["height","width"],function(b,c){
m.cssHooks[c]={
get:function(b,d,e){
if(d)return!od.test(m.css(b,"display"))||b.getClientRects().length&&b.getBoundingClientRect().width?Pb(b,c,e):kc(b,pd,function(){
return Pb(b,c,e)
})
},set:function(b,d,e){
var f,j=e&&Wa(b);
e=e&&Z(b,c,e,"border-box"===m.css(b,"boxSizing",!1,j),j);
return e&&(f=Ka.exec(d))&&"px"!==(f[3]||"px")&&(b.style[c]=d,d=m.css(b,c)),Y(b,d,e)
}
}
});
m.cssHooks.marginLeft=Mb(J.reliableMarginLeft,function(b,c){
if(c)return(parseFloat(Na(b,"marginLeft"))||
b.getBoundingClientRect().left-kc(b,{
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
e++)f[b+ta[e]+c]=d[e]||d[e-2]||d[0];
return f
}
};
Lb.test(b)||(m.cssHooks[b+c].set=Y)
});
m.fn.extend({
css:function(b,c){
return ma(this,function(b,c,d){
var e,f={

},j=0;
if(Array.isArray(c)){
d=Wa(b);
for(e=c.length;
j<e;
j++)f[c[j]]=m.css(b,c[j],!1,
d);
return f
}return void 0!==d?m.style(b,c,d):m.css(b,c)
},b,c,1<arguments.length)
}
});
m.Tween=Q;
Q.prototype={
constructor:Q,init:function(b,c,d,e,f,j){
this.elem=b;
this.prop=d;
this.easing=f||m.easing._default;
this.options=c;
this.start=this.now=this.cur();
this.end=e;
this.unit=j||(m.cssNumber[d]?"":"px")
},cur:function(){
var b=Q.propHooks[this.prop];
return b&&b.get?b.get(this):Q.propHooks._default.get(this)
},run:function(b){
var c,d=Q.propHooks[this.prop];
return this.options.duration?this.pos=c=m.easing[this.easing](b,
this.options.duration*b,0,1,this.options.duration):this.pos=c=b,this.now=(this.end-this.start)*c+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),d&&d.set?d.set(this):Q.propHooks._default.set(this),this
}
};
Q.prototype.init.prototype=Q.prototype;
Q.propHooks={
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
Q.propHooks.scrollTop=Q.propHooks.scrollLeft={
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
m.fx=Q.prototype.init;
m.fx.step={

};
var Da,Xa,qd=/^(?:toggle|show|hide)$/,rd=/queueHooks$/;
m.Animation=m.extend(fa,{
tweeners:{
"*":[function(b,
c){
var d=this.createTween(b,c);
return u(d.elem,b,Ka.exec(c),d),d
}]
},tweener:function(b,c){
m.isFunction(b)?(c=b,b=["*"]):b=b.match(aa);
for(var d,e=0,f=b.length;
e<f;
e++)d=b[e],fa.tweeners[d]=fa.tweeners[d]||[],fa.tweeners[d].unshift(c)
},prefilters:[function(b,c,d){
var e,f,j,g,p,q,l,n,r="width"in c||"height"in c,s=this,u={

},y=b.style,x=b.nodeType&&Ua(b),z=B.get(b,"fxshow");
d.queue||(g=m._queueHooks(b,"fx"),null==g.unqueued&&(g.unqueued=0,p=g.empty.fire,g.empty.fire=function(){
g.unqueued||p()
}),g.unqueued++,
s.always(function(){
s.always(function(){
g.unqueued--;
m.queue(b,"fx").length||g.empty.fire()
})
}));
for(e in c)if(f=c[e],qd.test(f)){
if(delete c[e],j=j||"toggle"===f,f===(x?"hide":"show")){
if("show"!==f||!z||void 0===z[e])continue;
x=!0
}u[e]=z&&z[e]||m.style(b,e)
}if(q=!m.isEmptyObject(c),q||!m.isEmptyObject(u))for(e in r&&1===b.nodeType&&(d.overflow=[y.overflow,y.overflowX,y.overflowY],l=z&&z.display,null==l&&(l=B.get(b,"display")),n=m.css(b,"display"),"none"===n&&(l?n=l:(t([b],!0),l=b.style.display||
l,n=m.css(b,"display"),t([b]))),("inline"===n||"inline-block"===n&&null!=l)&&"none"===m.css(b,"float")&&(q||(s.done(function(){
y.display=l
}),null==l&&(n=y.display,l="none"===n?"":n)),y.display="inline-block")),d.overflow&&(y.overflow="hidden",s.always(function(){
y.overflow=d.overflow[0];
y.overflowX=d.overflow[1];
y.overflowY=d.overflow[2]
})),q=!1,u)q||(z?"hidden"in z&&(x=z.hidden):z=B.access(b,"fxshow",{
display:l
}),j&&(z.hidden=!x),x&&t([b],!0),s.done(function(){
x||t([b]);
B.remove(b,"fxshow");
for(e in u)m.style(b,
e,u[e])
})),q=Qb(x?z[e]:0,e,s),e in z||(z[e]=q.start,x&&(q.end=q.start,q.start=0))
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
return this.filter(Ua).css("opacity",0).show().end().animate({
opacity:c
},b,d,e)
},animate:function(b,c,d,e){
var f=m.isEmptyObject(b),j=m.speed(c,d,e);
c=function(){
var c=fa(this,m.extend({

},b),j);
(f||B.get(this,"finish"))&&c.stop(!0)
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
var c=!0,f=null!=b&&b+"queueHooks",j=m.timers,g=B.get(this);
if(f)g[f]&&g[f].stop&&e(g[f]);
else for(f in g)g[f]&&g[f].stop&&rd.test(f)&&e(g[f]);
for(f=j.length;
f--;
)j[f].elem!==this||null!=b&&j[f].queue!==b||(j[f].anim.stop(d),c=!1,j.splice(f,1));
!c&&d||m.dequeue(this,b)
})
},finish:function(b){
return!1!==b&&(b=b||"fx"),this.each(function(){
var c,d=B.get(this),e=d[b+"queue"];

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
return null==b||"boolean"==typeof b?d.apply(this,arguments):this.animate(ea(c,!0),b,e,f)
}
});
m.each({
slideDown:ea("show"),slideUp:ea("hide"),
slideToggle:ea("toggle"),fadeIn:{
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
Xa||(Xa=!0,oa())
};
m.fx.stop=function(){
Xa=null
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
J.checkOn=""!==Ha.value;
J.optSelected=sd.selected;
Ha=E.createElement("input");
Ha.value="t";
Ha.type="radio";
J.radioValue="t"===Ha.value;
var tc,Ra=m.expr.attrHandle;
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
if(3!==j&&8!==j&&2!==j)return"undefined"==typeof b.getAttribute?m.prop(b,c,d):(1===j&&m.isXMLDoc(b)||(f=m.attrHooks[c.toLowerCase()]||(m.expr.match.bool.test(c)?tc:void 0)),void 0!==d?null===d?void m.removeAttr(b,c):f&&"set"in f&&void 0!==(e=f.set(b,d,c))?e:(b.setAttribute(c,d+""),d):f&&"get"in f&&null!==(e=f.get(b,c))?e:(e=m.find.attr(b,
c),null==e?void 0:e))
},attrHooks:{
type:{
set:function(b,c){
if(!J.radioValue&&"radio"===c&&e(b,"input")){
var d=b.value;
return b.setAttribute("type",c),d&&(b.value=d),c
}
}
}
},removeAttr:function(b,c){
var d,e=0,f=c&&c.match(aa);
if(f&&1===b.nodeType)for(;
d=f[e++];
)b.removeAttribute(d)
}
});
tc={
set:function(b,c,d){
return!1===c?m.removeAttr(b,d):b.setAttribute(d,d),d
}
};
m.each(m.expr.match.bool.source.match(/\w+/g),function(b,c){
var d=Ra[c]||m.find.attr;
Ra[c]=function(b,c,e){
var f,j,g=c.toLowerCase();
return e||
(j=Ra[g],Ra[g]=f,f=null!=d(b,c,e)?g:null,Ra[g]=j),f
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
J.optSelected||(m.propHooks.selected={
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
var c,d,e,f,j,g,p=0;
if(m.isFunction(b))return this.each(function(c){
m(this).addClass(b.call(this,c,va(this)))
});
if("string"==typeof b&&b)for(c=b.match(aa)||[];
d=this[p++];
)if(f=va(d),e=1===d.nodeType&&" "+ua(f)+" "){
for(g=0;
j=c[g++];
)0>e.indexOf(" "+j+" ")&&(e+=j+" ");
e=ua(e);
f!==e&&d.setAttribute("class",e)
}return this
},removeClass:function(b){
var c,d,e,f,j,g,p=0;
if(m.isFunction(b))return this.each(function(c){
m(this).removeClass(b.call(this,
c,va(this)))
});
if(!arguments.length)return this.attr("class","");
if("string"==typeof b&&b)for(c=b.match(aa)||[];
d=this[p++];
)if(f=va(d),e=1===d.nodeType&&" "+ua(f)+" "){
for(g=0;
j=c[g++];
)for(;
-1<e.indexOf(" "+j+" ");
)e=e.replace(" "+j+" "," ");
e=ua(e);
f!==e&&d.setAttribute("class",e)
}return this
},toggleClass:function(b,c){
var d=typeof b;
return"boolean"==typeof c&&"string"===d?c?this.addClass(b):this.removeClass(b):m.isFunction(b)?this.each(function(d){
m(this).toggleClass(b.call(this,d,va(this),c),
c)
}):this.each(function(){
var c,e,f,j;
if("string"===d){
e=0;
f=m(this);
for(j=b.match(aa)||[];
c=j[e++];
)f.hasClass(c)?f.removeClass(c):f.addClass(c)
}else void 0!==b&&"boolean"!==d||(c=va(this),c&&B.set(this,"__className__",c),this.setAttribute&&this.setAttribute("class",c||!1===b?"":B.get(this,"__className__")||""))
})
},hasClass:function(b){
var c,d=0;
for(b=" "+b+" ";
c=this[d++];
)if(1===c.nodeType&&-1<(" "+ua(va(c))+" ").indexOf(b))return!0;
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
return null!=c?c:ua(m.text(b))
}
},select:{
get:function(b){
var c,d,f=b.options,j=b.selectedIndex,g="select-one"===b.type,p=g?null:[],q=g?j+1:f.length;
for(d=0>j?q:g?j:0;
d<q;
d++)if(c=f[d],(c.selected||d===j)&&!c.disabled&&(!c.parentNode.disabled||!e(c.parentNode,"optgroup"))){
if(b=m(c).val(),g)return b;
p.push(b)
}return p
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
J.checkOn||(m.valHooks[this].get=function(b){
return null===b.getAttribute("value")?"on":b.value
})
});
var uc=/^(?:focusinfocus|focusoutblur)$/;
m.extend(m.event,{
trigger:function(c,d,e,f){
var j,g,p,q,l,n,r,s=[e||E],u=Za.call(c,"type")?c.type:
c;
j=Za.call(c,"namespace")?c.namespace.split("."):[];
if(g=p=e=e||E,3!==e.nodeType&&8!==e.nodeType&&!uc.test(u+m.event.triggered)&&(-1<u.indexOf(".")&&(j=u.split("."),u=j.shift(),j.sort()),l=0>u.indexOf(":")&&"on"+u,c=c[m.expando]?c:new m.Event(u,"object"==typeof c&&c),c.isTrigger=f?2:3,c.namespace=j.join("."),c.rnamespace=c.namespace?RegExp("(^|\\.)"+j.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,c.result=void 0,c.target||(c.target=e),d=null==d?[c]:m.makeArray(d,[c]),r=m.event.special[u]||{

},f||!r.trigger||
!1!==r.trigger.apply(e,d))){
if(!f&&!r.noBubble&&!m.isWindow(e)){
q=r.delegateType||u;
for(uc.test(q+u)||(g=g.parentNode);
g;
g=g.parentNode)s.push(g),p=g;
p===(e.ownerDocument||E)&&s.push(p.defaultView||p.parentWindow||b)
}for(j=0;
(g=s[j++])&&!c.isPropagationStopped();
)c.type=1<j?q:r.bindType||u,(n=(B.get(g,"events")||{

})[c.type]&&B.get(g,"handle"))&&n.apply(g,d),(n=l&&g[l])&&n.apply&&ib(g)&&(c.result=n.apply(g,d),!1===c.result&&c.preventDefault());
return c.type=u,f||c.isDefaultPrevented()||r._default&&
!1!==r._default.apply(s.pop(),d)||!ib(e)||l&&m.isFunction(e[u])&&!m.isWindow(e)&&(p=e[l],p&&(e[l]=null),m.event.triggered=u,e[u](),m.event.triggered=void 0,p&&(e[l]=p)),c.result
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
J.focusin="onfocusin"in b;
J.focusin||m.each({
focus:"focusin",blur:"focusout"
},function(b,c){
var d=function(b){
m.event.simulate(c,b.target,m.event.fix(b))
};
m.event.special[c]={
setup:function(){
var e=this.ownerDocument||this,f=B.access(e,c);
f||e.addEventListener(b,d,!0);
B.access(e,c,(f||0)+1)
},teardown:function(){
var e=this.ownerDocument||
this,f=B.access(e,c)-1;
f?B.access(e,c,f):(e.removeEventListener(b,d,!0),B.remove(e,c))
}
}
});
var Sa=b.location,vc=m.now(),Eb=/\?/;
m.parseXML=function(c){
var d;
if(!c||"string"!=typeof c)return null;
try{
d=(new b.DOMParser).parseFromString(c,"text/xml")
}catch(e){
d=void 0
}return d&&!d.getElementsByTagName("parsererror").length||m.error("Invalid XML: "+c),d
};
var Kc=/\[\]$/,wc=/\r?\n/g,wd=/^(?:submit|button|image|reset|file)$/i,xd=/^(?:input|select|textarea|keygen)/i;
m.param=function(b,c){
var d,e=[],f=function(b,
c){
var d=m.isFunction(c)?c():c;
e[e.length]=encodeURIComponent(b)+"="+encodeURIComponent(null==d?"":d)
};
if(Array.isArray(b)||b.jquery&&!m.isPlainObject(b))m.each(b,function(){
f(this.name,this.value)
});
else for(d in b)pb(d,b[d],c,f);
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
xd.test(this.nodeName)&&!wd.test(b)&&(this.checked||!lc.test(b))
}).map(function(b,c){
var d=m(this).val();
return null==d?null:Array.isArray(d)?m.map(d,function(b){
return{
name:c.name,value:b.replace(wc,"\r\n")
}
}):{
name:c.name,value:d.replace(wc,"\r\n")
}
}).get()
}
});
var yd=/%20/g,zd=/#.*$/,Ad=/([?&])_=[^&]*/,Bd=/^(.*?):[ \t]*([^\r\n]*)$/gm,Cd=/^(?:GET|HEAD)$/,Dd=/^\/\//,xc={

},qb={

},yc="*/".concat("*"),Fb=E.createElement("a");
Fb.href=Sa.href;
m.extend({
active:0,lastModified:{

},etag:{

},ajaxSettings:{
url:Sa.href,
type:"GET",isLocal:/^(?:about|app|app-storage|.+-extension|file|res|widget):$/.test(Sa.protocol),global:!0,processData:!0,async:!0,contentType:"application/x-www-form-urlencoded;
 charset=UTF-8",accepts:{
"*":yc,text:"text/plain",html:"text/html",xml:"application/xml, text/xml",json:"application/json, text/javascript"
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
return c?rb(rb(b,m.ajaxSettings),c):rb(m.ajaxSettings,b)
},ajaxPrefilter:Rb(xc),ajaxTransport:Rb(qb),ajax:function(c,d){
function e(c,d,p,l){
var s,u,D,O,A=d;
if(!n){
n=!0;
q&&b.clearTimeout(q);
f=void 0;
g=l||"";
N.readyState=0<c?4:0;
l=200<=c&&300>c||304===c;
if(p){
D=t;
for(var I=N,U,B,G,E,K=D.contents,H=D.dataTypes;
"*"===H[0];
)H.shift(),void 0===U&&(U=D.mimeType||I.getResponseHeader("Content-Type"));
if(U)for(B in K)if(K[B]&&K[B].test(U)){
H.unshift(B);

break
}if(H[0]in p)G=H[0];
else{
for(B in p){
if(!H[0]||D.converters[B+" "+H[0]]){
G=B;
break
}E||(E=B)
}G=G||E
}D=p=G?(G!==H[0]&&H.unshift(G),p[G]):void 0
}var L;
a:{
p=t;
U=D;
B=N;
G=l;
var J,ea,M;
D={

};
I=p.dataTypes.slice();
if(I[1])for(J in p.converters)D[J.toLowerCase()]=p.converters[J];
for(E=I.shift();
E;
)if(p.responseFields[E]&&(B[p.responseFields[E]]=U),!M&&G&&p.dataFilter&&(U=p.dataFilter(U,p.dataType)),M=E,E=I.shift())if("*"===E)E=M;
else if("*"!==M&&M!==E){
if(J=D[M+" "+E]||D["* "+E],!J)for(L in D)if(ea=L.split(" "),
ea[1]===E&&(J=D[M+" "+ea[0]]||D["* "+ea[0]])){
!0===J?J=D[L]:!0!==D[L]&&(E=ea[0],I.unshift(ea[1]));
break
}if(!0!==J)if(J&&p["throws"])U=J(U);
else try{
U=J(U)
}catch(P){
L={
state:"parsererror",error:J?P:"No conversion from "+M+" to "+E
};
break a
}
}L={
state:"success",data:U
}
}D=L;
l?(t.ifModified&&(O=N.getResponseHeader("Last-Modified"),O&&(m.lastModified[j]=O),O=N.getResponseHeader("etag"),O&&(m.etag[j]=O)),204===c||"HEAD"===t.type?A="nocontent":304===c?A="notmodified":(A=D.state,s=D.data,u=D.error,l=!u)):
(u=A,!c&&A||(A="error",0>c&&(c=0)));
N.status=c;
N.statusText=(d||A)+"";
l?z.resolveWith(y,[s,A,N]):z.rejectWith(y,[N,A,u]);
N.statusCode(C);
C=void 0;
r&&x.trigger(l?"ajaxSuccess":"ajaxError",[N,t,l?s:u]);
F.fireWith(y,[N,A]);
r&&(x.trigger("ajaxComplete",[N,t]),--m.active||m.event.trigger("ajaxStop"))
}
}"object"==typeof c&&(d=c,c=void 0);
d=d||{

};
var f,j,g,p,q,l,n,r,s,u,t=m.ajaxSetup({

},d),y=t.context||t,x=t.context&&(y.nodeType||y.jquery)?m(y):m.event,z=m.Deferred(),F=m.Callbacks("once memory"),C=t.statusCode||
{

},I={

},B={

},G="canceled",N={
readyState:0,getResponseHeader:function(b){
var c;
if(n){
if(!p)for(p={

};
c=Bd.exec(g);
)p[c[1].toLowerCase()]=c[2];
c=p[b.toLowerCase()]
}return null==c?null:c
},getAllResponseHeaders:function(){
return n?g:null
},setRequestHeader:function(b,c){
return null==n&&(b=B[b.toLowerCase()]=B[b.toLowerCase()]||b,I[b]=c),this
},overrideMimeType:function(b){
return null==n&&(t.mimeType=b),this
},statusCode:function(b){
var c;
if(b)if(n)N.always(b[N.status]);
else for(c in b)C[c]=[C[c],b[c]];
return this
},
abort:function(b){
b=b||G;
return f&&f.abort(b),e(0,b),this
}
};
if(z.promise(N),t.url=((c||t.url||Sa.href)+"").replace(Dd,Sa.protocol+"//"),t.type=d.method||d.type||t.method||t.type,t.dataTypes=(t.dataType||"*").toLowerCase().match(aa)||[""],null==t.crossDomain){
l=E.createElement("a");
try{
l.href=t.url,l.href=l.href,t.crossDomain=Fb.protocol+"//"+Fb.host!=l.protocol+"//"+l.host
}catch(K){
t.crossDomain=!0
}
}if(t.data&&t.processData&&"string"!=typeof t.data&&(t.data=m.param(t.data,t.traditional)),Sb(xc,t,
d,N),n)return N;
(r=m.event&&t.global)&&0===m.active++&&m.event.trigger("ajaxStart");
t.type=t.type.toUpperCase();
t.hasContent=!Cd.test(t.type);
j=t.url.replace(zd,"");
t.hasContent?t.data&&t.processData&&0===(t.contentType||"").indexOf("application/x-www-form-urlencoded")&&(t.data=t.data.replace(yd,"+")):(u=t.url.slice(j.length),t.data&&(j+=(Eb.test(j)?"&":"?")+t.data,delete t.data),!1===t.cache&&(j=j.replace(Ad,"$1"),u=(Eb.test(j)?"&":"?")+"_="+vc++ +u),t.url=j+u);
t.ifModified&&(m.lastModified[j]&&
N.setRequestHeader("If-Modified-Since",m.lastModified[j]),m.etag[j]&&N.setRequestHeader("If-None-Match",m.etag[j]));
(t.data&&t.hasContent&&!1!==t.contentType||d.contentType)&&N.setRequestHeader("Content-Type",t.contentType);
N.setRequestHeader("Accept",t.dataTypes[0]&&t.accepts[t.dataTypes[0]]?t.accepts[t.dataTypes[0]]+("*"!==t.dataTypes[0]?", "+yc+";
 q=0.01":""):t.accepts["*"]);
for(s in t.headers)N.setRequestHeader(s,t.headers[s]);
if(t.beforeSend&&(!1===t.beforeSend.call(y,N,t)||n))return N.abort();

if(G="abort",F.add(t.complete),N.done(t.success),N.fail(t.error),f=Sb(qb,t,d,N)){
if(N.readyState=1,r&&x.trigger("ajaxSend",[N,t]),n)return N;
t.async&&0<t.timeout&&(q=b.setTimeout(function(){
N.abort("timeout")
},t.timeout));
try{
n=!1,f.send(I,e)
}catch(H){
if(n)throw H;
e(-1,H)
}
}else e(-1,"No Transport");
return N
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
},Ta=m.ajaxSettings.xhr();
J.cors=!!Ta&&"withCredentials"in Ta;
J.ajax=Ta=!!Ta;
m.ajaxTransport(function(c){
var d,e;
if(J.cors||Ta&&!c.crossDomain)return{
send:function(f,j){
var g,p=c.xhr();
if(p.open(c.type,c.url,c.async,c.username,c.password),c.xhrFields)for(g in c.xhrFields)p[g]=c.xhrFields[g];
c.mimeType&&p.overrideMimeType&&
p.overrideMimeType(c.mimeType);
c.crossDomain||f["X-Requested-With"]||(f["X-Requested-With"]="XMLHttpRequest");
for(g in f)p.setRequestHeader(g,f[g]);
d=function(b){
return function(){
d&&(d=e=p.onload=p.onerror=p.onabort=p.onreadystatechange=null,"abort"===b?p.abort():"error"===b?"number"!=typeof p.status?j(0,"error"):j(p.status,p.statusText):j(Ed[p.status]||p.status,p.statusText,"text"!==(p.responseType||"text")||"string"!=typeof p.responseText?{
binary:p.response
}:{
text:p.responseText
},p.getAllResponseHeaders()))
}
};

p.onload=d();
e=p.onerror=d("error");
void 0!==p.onabort?p.onabort=e:p.onreadystatechange=function(){
4===p.readyState&&b.setTimeout(function(){
d&&e()
})
};
d=d("abort");
try{
p.send(c.hasContent&&c.data||null)
}catch(l){
if(d)throw l;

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
var zc=[],Gb=/(=)\?(?=&|$)|\?\?/;
m.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var b=zc.pop()||m.expando+
"_"+vc++;
return this[b]=!0,b
}
});
m.ajaxPrefilter("json jsonp",function(c,d,e){
var f,j,g,p=!1!==c.jsonp&&(Gb.test(c.url)?"url":"string"==typeof c.data&&0===(c.contentType||"").indexOf("application/x-www-form-urlencoded")&&Gb.test(c.data)&&"data");
if(p||"jsonp"===c.dataTypes[0])return f=c.jsonpCallback=m.isFunction(c.jsonpCallback)?c.jsonpCallback():c.jsonpCallback,p?c[p]=c[p].replace(Gb,"$1"+f):!1!==c.jsonp&&(c.url+=(Eb.test(c.url)?"&":"?")+c.jsonp+"="+f),c.converters["script json"]=function(){
return g||
m.error(f+" was not called"),g[0]
},c.dataTypes[0]="json",j=b[f],b[f]=function(){
g=arguments
},e.always(function(){
void 0===j?m(b).removeProp(f):b[f]=j;
c[f]&&(c.jsonpCallback=d.jsonpCallback,zc.push(f));
g&&m.isFunction(j)&&j(g[0]);
g=j=void 0
}),"script"
});
var Fd=J,Ac,Bc=E.implementation.createHTMLDocument("").body;
Ac=(Bc.innerHTML="<form></form><form></form>",2===Bc.childNodes.length);
Fd.createHTMLDocument=Ac;
m.parseHTML=function(b,c,d){
if("string"!=typeof b)return[];
"boolean"==typeof c&&(d=c,c=!1);

var e,f,j;
return c||(J.createHTMLDocument?(c=E.implementation.createHTMLDocument(""),e=c.createElement("base"),e.href=E.location.href,c.head.appendChild(e)):c=E),f=hc.exec(b),j=!d&&[],f?[c.createElement(f[1])]:(f=F([b],c,j),j&&j.length&&m(j).remove(),m.merge([],f.childNodes))
};
m.fn.load=function(b,c,d){
var e,f,j,g=this,p=b.indexOf(" ");
return-1<p&&(e=ua(b.slice(p)),b=b.slice(0,p)),m.isFunction(c)?(d=c,c=void 0):c&&"object"==typeof c&&(f="POST"),0<g.length&&m.ajax({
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
var e,f,j,g,p,l,q=m.css(b,"position"),n=m(b),
r={

};
"static"===q&&(b.style.position="relative");
p=n.offset();
j=m.css(b,"top");
l=m.css(b,"left");
("absolute"===q||"fixed"===q)&&-1<(j+l).indexOf("auto")?(e=n.position(),g=e.top,f=e.left):(g=parseFloat(j)||0,f=parseFloat(l)||0);
m.isFunction(c)&&(c=c.call(b,d,m.extend({

},p)));
null!=c.top&&(r.top=c.top-p.top+g);
null!=c.left&&(r.left=c.left-p.left+f);
"using"in c?c.using.call(b,r):n.css(r)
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
var b,c,d=this[0],f={
top:0,left:0
};
return"fixed"===m.css(d,"position")?c=d.getBoundingClientRect():(b=this.offsetParent(),c=this.offset(),e(b[0],"html")||(f=b.offset()),f={
top:f.top+m.css(b[0],"borderTopWidth",!0),left:f.left+
m.css(b[0],"borderLeftWidth",!0)
}),{
top:c.top-f.top-m.css(d,"marginTop",!0),left:c.left-f.left-m.css(d,"marginLeft",!0)
}
}
},offsetParent:function(){
return this.map(function(){
for(var b=this.offsetParent;
b&&"static"===m.css(b,"position");
)b=b.offsetParent;
return b||lb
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
m.cssHooks[c]=Mb(J.pixelPosition,function(b,d){
if(d)return d=Na(b,c),ob.test(d)?m(b).position()[c]+"px":d
})
});
m.each({
Height:"height",Width:"width"
},function(b,c){
m.each({
padding:"inner"+b,content:c,"":"outer"+b
},function(d,e){
m.fn[e]=function(f,j){
var g=arguments.length&&(d||"boolean"!=typeof f),p=d||(!0===f||!0===j?"margin":"border");
return ma(this,function(c,d,f){
var j;

return m.isWindow(c)?0===e.indexOf("outer")?c["inner"+b]:c.document.documentElement["client"+b]:9===c.nodeType?(j=c.documentElement,Math.max(c.body["scroll"+b],j["scroll"+b],c.body["offset"+b],j["offset"+b],j["client"+b])):void 0===f?m.css(c,d,p):m.style(c,d,f,p)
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
m.nodeName=e;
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
var f=c[d].split("=");
if(decodeURIComponent(f[0])==b)return decodeURIComponent(f[1])
}
}this.jukebox={

};

jukebox.Player=function(b,c){
this.id=++jukebox.__jukeboxId;
this.origin=c||null;
this.settings={

};
for(var d in this.defaults)this.settings[d]=this.defaults[d];
if("[object Object]"===Object.prototype.toString.call(b))for(var f in b)this.settings[f]=b[f];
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

},f;
jukebox.Manager&&void 0!==jukebox.Manager.features&&(d=jukebox.Manager.features);
if(!0===d.html5audio){
this.context=new Audio;
this.context.src=this.resource;
if(null===this.origin){
var e=function(c){
b.__addToManager(c)
};

this.context.addEventListener("canplaythrough",e,!0);
window.setTimeout(function(){
b.context.removeEventListener("canplaythrough",e,!0);
e("timeout")
},c.timeout)
}this.context.autobuffer=!0;
this.context.preload=!0;
for(f in this.HTML5API)this[f]=this.HTML5API[f];
1<d.channels?!0===c.autoplay?this.context.autoplay=!0:void 0!==c.spritemap[c.autoplay]&&this.play(c.autoplay):1===d.channels&&void 0!==c.spritemap[c.autoplay]&&(this.backgroundMusic=c.spritemap[c.autoplay],this.backgroundMusic.started=Date.now?
Date.now():+new Date,this.play(c.autoplay));
1==d.channels&&!0!==c.canPlayBackground&&(window.addEventListener("pagehide",function(){
null!==b.isPlaying&&(b.pause(),b.__wasAutoPaused=!0)
}),window.addEventListener("pageshow",function(){
b.__wasAutoPaused&&(b.resume(),delete b._wasAutoPaused)
}))
}else if(!0===d.flashaudio){
for(f in this.FLASHAPI)this[f]=this.FLASHAPI[f];
d=["id=jukebox-flashstream-"+this.id,"autoplay="+c.autoplay,"file="+window.encodeURIComponent(this.resource)];
this.__initFlashContext(d);

!0===c.autoplay?this.play(0):c.spritemap[c.autoplay]&&this.play(c.autoplay)
}else throw"Your Browser does not support Flash Audio or HTML5 Audio.";

},__initFlashContext:function(b){
var c,d=this.settings.flashMediaElement,f,e={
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
e.movie=d+"?x="+(Date.now?Date.now():+new Date);
e.flashvars=b.join("&amp;
");
for(f in e)b=document.createElement("param"),b.setAttribute("name",f),b.setAttribute("value",e[f]),g.appendChild(b);
c.outerHTML=g.outerHTML;
this.context=document.getElementById("jukebox-flashstream-"+this.id)
}else{
c=
document.createElement("embed");
c.id="jukebox-flashstream-"+this.id;
c.setAttribute("type","application/x-shockwave-flash");
c.setAttribute("width","100");
c.setAttribute("height","100");
e.play=!1;
e.loop=!1;
e.src=d+"?x="+(Date.now?Date.now():+new Date);
for(f in e)c.setAttribute(f,e[f]);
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
var d=this.settings.spritemap,f;
if(void 0!==d[b])f=d[b].start;
else if("number"===typeof b){
f=b;
for(var e in d)if(f>=d[e].start&&f<=
d[e].end){
b=e;
break
}
}void 0!==f&&"[object Object]"===Object.prototype.toString.call(d[b])&&(this.isPlaying=this.settings.spritemap[b],this.context.play&&this.context.play(),this.wasReady=this.setCurrentTime(f))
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
d,f,e=0,g=c.length;
e<g;
e++)if(f=c[e].e,c[e].m.length&&"object"===typeof c[e].m)for(var l=0,n=c[e].m.length;
l<n;
l++)if(d=c[e].m[l],""!==b.canPlayType(d)){
this.codecs[f]=d;
break
}else this.codecs[f]||(this.codecs[f]=!1);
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
var f=this.__clones[d];
if(null===f.isPlaying&&f.origin===b)return f
}if("[object Object]"===Object.prototype.toString.call(c)){
d={

};
for(var e in c)d[e]=c[e];
d.autoplay=!1;
e=new jukebox.Player(d,b);
e.isClone=!0;
e.wasReady=!1;
return this.__clones[e.id]=e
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
var f=b[c],e=f.match(/\.([^\.]*)$/)[1];

if(e&&this.codecs[e])return f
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
d.ctx||n();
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
d.ctx||n();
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
},unload:function(){
for(var b=this||c,d=b._howls.length-1;
0<=d;
d--)b._howls[d].unload();
b.usingWebAudio&&b.ctx&&"undefined"!==typeof b.ctx.close&&(b.ctx.close(),b.ctx=null,n());
return b
},codecs:function(b){
return(this||c)._codecs[b.replace(/^x-/,"")]
},_setup:function(){
var b=this||c;
b.state=b.ctx?b.ctx.state||"suspended":"suspended";
b._autoSuspend();
if(!b.usingWebAudio)if("undefined"!==
typeof Audio)try{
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
var f=d.canPlayType("audio/mpeg;
").replace(/^no$/,""),g=b._navigator&&b._navigator.userAgent.match(/OPR\/([0-6].)/g),
g=g&&33>parseInt(g[0].split("/")[1],10);
b._codecs={
mp3:!(g||!f&&!d.canPlayType("audio/mp3;
").replace(/^no$/,"")),mpeg:!!f,opus:!!d.canPlayType('audio/ogg;
 codecs="opus"').replace(/^no$/,""),ogg:!!d.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),oga:!!d.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),wav:!!d.canPlayType('audio/wav;
 codecs="1"').replace(/^no$/,""),aac:!!d.canPlayType("audio/aac;
").replace(/^no$/,""),caf:!!d.canPlayType("audio/x-caf;
").replace(/^no$/,""),m4a:!!(d.canPlayType("audio/x-m4a;
")||
d.canPlayType("audio/m4a;
")||d.canPlayType("audio/aac;
")).replace(/^no$/,""),mp4:!!(d.canPlayType("audio/x-mp4;
")||d.canPlayType("audio/mp4;
")||d.canPlayType("audio/aac;
")).replace(/^no$/,""),weba:!!d.canPlayType('audio/webm;
 codecs="vorbis"').replace(/^no$/,""),webm:!!d.canPlayType('audio/webm;
 codecs="vorbis"').replace(/^no$/,""),dolby:!!d.canPlayType('audio/mp4;
 codecs="ec-3"').replace(/^no$/,""),flac:!!(d.canPlayType("audio/x-flac;
")||d.canPlayType("audio/flac;
")).replace(/^no$/,"")
};
return b
},
_unlockAudio:function(){
var b=this||c;
if(!b._audioUnlocked&&b.ctx){
b._audioUnlocked=!1;
b.autoUnlock=!1;
!b._mobileUnloaded&&44100!==b.ctx.sampleRate&&(b._mobileUnloaded=!0,b.unload());
b.ctx||n();
b.ctx&&(b._scratchBuffer=b.ctx.createBuffer(1,1,22050));
var d=function(){
for(var c=0;
c<b.html5PoolSize;
c++)try{
var e=new Audio;
e._unlocked=!0;
b._releaseHtml5Audio(e)
}catch(f){
b.noAudio=!0
}for(c=0;
c<b._howls.length;
c++)if(!b._howls[c]._webAudio)for(var e=b._howls[c]._getSoundIds(),g=0;
g<e.length;
g++){
var l=
b._howls[c]._soundById(e[g]);
l&&l._node&&!l._node._unlocked&&(l._node._unlocked=!0,l._node.load())
}b._autoResume();
b.ctx||n();
var y=b.ctx.createBufferSource();
y.buffer=b._scratchBuffer;
y.connect(b.ctx.destination);
"undefined"===typeof y.start?y.noteOn(0):y.start(0);
"function"===typeof b.ctx.resume&&b.ctx.resume();
y.onended=function(){
y.disconnect(0);
b._audioUnlocked=!0;
document.removeEventListener("touchstart",d,!0);
document.removeEventListener("touchend",d,!0);
document.removeEventListener("click",
d,!0);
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
d++)if(b._howls[d]._webAudio)for(var e=0;
e<b._howls[d]._sounds.length;
e++)if(!b._howls[d]._sounds[e]._paused)return b;
b._suspendTimer&&clearTimeout(b._suspendTimer);
b._suspendTimer=setTimeout(function(){
b.autoSuspend&&(b._suspendTimer=null,b.state=
"suspending",b.ctx.suspend().then(function(){
b.state="suspended";
b._resumeAfterSuspend&&(delete b._resumeAfterSuspend,b._autoResume())
}))
},3E4);
return b
}
},_autoResume:function(){
var b=this;
if(b.ctx&&"undefined"!==typeof b.ctx.resume&&c.usingWebAudio)return"running"===b.state&&b._suspendTimer?(clearTimeout(b._suspendTimer),b._suspendTimer=null):"suspended"===b.state?(b.ctx.resume().then(function(){
b.state="running";
for(var c=0;
c<b._howls.length;
c++)b._howls[c]._emit("resume")
}),b._suspendTimer&&(clearTimeout(b._suspendTimer),
b._suspendTimer=null)):"suspending"===b.state&&(b._resumeAfterSuspend=!0),b
}
};
var c=new b,d=function(b){
!b.src||0===b.src.length?console.error("An array of source files must be passed with any new Howl."):this.init(b)
};
d.prototype={
init:function(b){
var d=this;
c.ctx||n();
d._autoplay=b.autoplay||!1;
d._format="string"!==typeof b.format?b.format:[b.format];
d._html5=b.html5||!1;
d._muted=b.mute||!1;
d._loop=b.loop||!1;
d._pool=b.pool||5;
d._preload="boolean"===typeof b.preload?b.preload:!0;
d._rate=b.rate||
1;
d._sprite=b.sprite||{

};
d._src="string"!==typeof b.src?b.src:[b.src];
d._volume=void 0!==b.volume?b.volume:1;
d._xhrWithCredentials=b.xhrWithCredentials||!1;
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
}]:
[];
d._onplay=b.onplay?[{
fn:b.onplay
}]:[];
d._onstop=b.onstop?[{
fn:b.onstop
}]:[];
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
d._preload&&
d.load();
return d
},load:function(){
var b=null;
if(c.noAudio)this._emit("loaderror",null,"No audio support.");
else{
"string"===typeof this._src&&(this._src=[this._src]);
for(var d=0;
d<this._src.length;
d++){
var q,n;
if(this._format&&this._format[d])q=this._format[d];
else{
n=this._src[d];
if("string"!==typeof n){
this._emit("loaderror",null,"Non-string found in selected audio sources - ignoring.");
continue
}(q=/^data:audio\/([^;
,]+);
/i.exec(n))||(q=/\.([^.]+)$/.exec(n.split("?",1)[0]));
q&&(q=q[1].toLowerCase())
}q||
console.warn('No file extension was found. Consider using the "format" property or specify an extension.');
if(q&&c.codecs(q)){
b=this._src[d];
break
}
}if(b){
this._src=b;
this._state="loading";
"https:"===window.location.protocol&&"http:"===b.slice(0,5)&&(this._html5=!0,this._webAudio=!1);
new f(this);
if(this._webAudio){
var s=this,u=s._src;
if(e[u])s._duration=e[u].duration,l(s);
else if(/^data:[^;
]+;
base64,/.test(u)){
b=atob(u.split(",")[1]);
d=new Uint8Array(b.length);
for(q=0;
q<b.length;
++q)d[q]=b.charCodeAt(q);

g(d.buffer,s)
}else{
var t=new XMLHttpRequest;
t.open("GET",u,!0);
t.withCredentials=s._xhrWithCredentials;
t.responseType="arraybuffer";
t.onload=function(){
var b=(t.status+"")[0];
"0"!==b&&"2"!==b&&"3"!==b?s._emit("loaderror",null,"Failed loading audio file with status: "+t.status+"."):g(t.response,s)
};
t.onerror=function(){
s._webAudio&&(s._html5=!0,s._webAudio=!1,s._sounds=[],delete e[u],s.load())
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
}var n=f?e._soundById(f):e._inactiveSound();
if(!n)return null;
f&&!b&&(b=n._sprite||"__default");
if("loaded"!==e._state){
n._sprite=b;
n._ended=!1;
var y=n._id;
e._queue.push({
event:"play",
action:function(){
e.play(y)
}
});
return y
}if(f&&!n._paused)return d||e._loadQueue("play"),n._id;
e._webAudio&&c._autoResume();
var z=Math.max(0,0<n._seek?n._seek:e._sprite[b][0]/1E3),F=Math.max(0,(e._sprite[b][0]+e._sprite[b][1])/1E3-z),I=1E3*F/Math.abs(n._rate),x=e._sprite[b][0]/1E3,C=(e._sprite[b][0]+e._sprite[b][1])/1E3,La=!(!n._loop&&!e._sprite[b][2]);
n._sprite=b;
n._ended=!1;
var Ca=function(){
n._paused=!1;
n._seek=z;
n._start=x;
n._stop=C;
n._loop=La
};
if(z>=C)e._ended(n);
else{
var H=n._node;
if(e._webAudio)f=
function(){
e._playLock=!1;
Ca();
e._refreshBuffer(n);
H.gain.setValueAtTime(n._muted||e._muted?0:n._volume,c.ctx.currentTime);
n._playStart=c.ctx.currentTime;
"undefined"===typeof H.bufferSource.start?n._loop?H.bufferSource.noteGrainOn(0,z,86400):H.bufferSource.noteGrainOn(0,z,F):n._loop?H.bufferSource.start(0,z,86400):H.bufferSource.start(0,z,F);
Infinity!==I&&(e._endTimers[n._id]=setTimeout(e._ended.bind(e,n),I));
d||setTimeout(function(){
e._emit("play",n._id);
e._loadQueue()
},0)
},"running"===c.state?f():
(e._playLock=!0,e.once("resume",f),e._clearTimer(n._id));
else{
var V=function(){
H.currentTime=z;
H.muted=n._muted||e._muted||c._muted||H.muted;
H.volume=n._volume*c.volume();
H.playbackRate=n._rate;
try{
var f=H.play();
f&&"undefined"!==typeof Promise&&(f instanceof Promise||"function"===typeof f.then)?(e._playLock=!0,Ca(),f.then(function(){
e._playLock=!1;
H._unlocked=!0;
d||(e._emit("play",n._id),e._loadQueue())
}).catch(function(){
e._playLock=!1;
e._emit("playerror",n._id,"Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");

n._ended=!0;
n._paused=!0
})):d||(e._playLock=!1,Ca(),e._emit("play",n._id),e._loadQueue());
H.playbackRate=n._rate;
H.paused?e._emit("playerror",n._id,"Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."):"__default"!==b||n._loop?e._endTimers[n._id]=setTimeout(e._ended.bind(e,n),I):(e._endTimers[n._id]=function(){
e._ended(n);
H.removeEventListener("ended",e._endTimers[n._id],!1)
},H.addEventListener("ended",e._endTimers[n._id],
!1))
}catch(g){
e._emit("playerror",n._id,g)
}
};
"data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA"===H.src&&(H.src=e._src,H.load());
f=window&&window.ejecta||!H.readyState&&c._navigator.isCocoonJS;
if(3<=H.readyState||f)V();
else{
e._playLock=!0;
var Ma=function(){
V();
H.removeEventListener(c._canPlayEvent,Ma,!1)
};
H.addEventListener(c._canPlayEvent,Ma,!1);
e._clearTimer(n._id)
}
}return n._id
}
},pause:function(b,c){
var d=this;
if("loaded"!==d._state||d._playLock)return d._queue.push({
event:"pause",
action:function(){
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
c||d._emit("pause",g?
g._id:null)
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
if(g._node)if(d._webAudio)g._node.bufferSource&&("undefined"===typeof g._node.bufferSource.stop?g._node.bufferSource.noteOff(0):g._node.bufferSource.stop(0),d._cleanBuffer(g._node));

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
if("undefined"===typeof d)if("boolean"===typeof b)e._muted=b;
else return e._muted;
for(var f=e._getSoundIds(d),g=0;
g<f.length;
g++){
var l=e._soundById(f[g]);
l&&(l._muted=
b,l._interval&&e._stopFade(l._id),e._webAudio&&l._node?l._node.gain.setValueAtTime(b?0:l._volume,c.ctx.currentTime):l._node&&(l._node.muted=c._muted?!0:b),e._emit("mute",l._id))
}return e
},volume:function(){
var b=this,d=arguments,e,f;
if(0===d.length)return b._volume;
1===d.length||2===d.length&&"undefined"===typeof d[1]?0<=b._getSoundIds().indexOf(d[0])?f=parseInt(d[0],10):e=parseFloat(d[0]):2<=d.length&&(e=parseFloat(d[0]),f=parseInt(d[1],10));
var g;
if("undefined"!==typeof e&&0<=e&&1>=e){
if("loaded"!==
b._state||b._playLock)return b._queue.push({
event:"volume",action:function(){
b.volume.apply(b,d)
}
}),b;
"undefined"===typeof f&&(b._volume=e);
f=b._getSoundIds(f);
for(var l=0;
l<f.length;
l++)if(g=b._soundById(f[l]))g._volume=e,d[2]||b._stopFade(f[l]),b._webAudio&&g._node&&!g._muted?g._node.gain.setValueAtTime(e,c.ctx.currentTime):g._node&&!g._muted&&(g._node.volume=e*c.volume()),b._emit("volume",g._id)
}else return(g=f?b._soundById(f):b._sounds[0])?g._volume:0;
return b
},fade:function(b,d,e,f){
var g=this;

if("loaded"!==g._state||g._playLock)return g._queue.push({
event:"fade",action:function(){
g.fade(b,d,e,f)
}
}),g;
b=parseFloat(b);
d=parseFloat(d);
e=parseFloat(e);
g.volume(b,f);
for(var l=g._getSoundIds(f),n=0;
n<l.length;
n++){
var y=g._soundById(l[n]);
if(y){
f||g._stopFade(l[n]);
if(g._webAudio&&!y._muted){
var z=c.ctx.currentTime,F=z+e/1E3;
y._volume=b;
y._node.gain.setValueAtTime(b,z);
y._node.gain.linearRampToValueAtTime(d,F)
}g._startFadeInterval(y,b,d,e,l[n],"undefined"===typeof f)
}
}return g
},_startFadeInterval:function(b,
c,d,e,f,g){
var l=this,n=c,z=d-c;
f=Math.abs(z/0.01);
f=Math.max(4,0<f?e/f:e);
var F=Date.now();
b._fadeTo=d;
b._interval=setInterval(function(){
var f=(Date.now()-F)/e;
F=Date.now();
n+=z*f;
n=Math.max(0,n);
n=Math.min(1,n);
n=Math.round(100*n)/100;
l._webAudio?b._volume=n:l.volume(n,b._id,!0);
g&&(l._volume=n);
if(d<c&&n<=d||d>c&&n>=d)clearInterval(b._interval),b._interval=null,b._fadeTo=null,l.volume(d,b._id),l._emit("fade",b._id)
},f)
},_stopFade:function(b){
var d=this._soundById(b);
d&&d._interval&&(this._webAudio&&
d._node.gain.cancelScheduledValues(c.ctx.currentTime),clearInterval(d._interval),d._interval=null,this.volume(d._fadeTo,b),d._fadeTo=null,this._emit("fade",b));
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
e++)if(b=this._soundById(d[e]))if(b._loop=
c,this._webAudio&&b._node&&b._node.bufferSource&&(b._node.bufferSource.loop=c))b._node.bufferSource.loopStart=b._start||0,b._node.bufferSource.loopEnd=b._stop;
return this
},rate:function(){
var b=this,d=arguments,e,f;
0===d.length?f=b._sounds[0]._id:1===d.length?0<=b._getSoundIds().indexOf(d[0])?f=parseInt(d[0],10):e=parseFloat(d[0]):2===d.length&&(e=parseFloat(d[0]),f=parseInt(d[1],10));
var g;
if("number"===typeof e){
if("loaded"!==b._state||b._playLock)return b._queue.push({
event:"rate",action:function(){
b.rate.apply(b,
d)
}
}),b;
"undefined"===typeof f&&(b._rate=e);
f=b._getSoundIds(f);
for(var l=0;
l<f.length;
l++)if(g=b._soundById(f[l])){
b.playing(f[l])&&(g._rateSeek=b.seek(f[l]),g._playStart=b._webAudio?c.ctx.currentTime:g._playStart);
g._rate=e;
b._webAudio&&g._node&&g._node.bufferSource?g._node.bufferSource.playbackRate.setValueAtTime(e,c.ctx.currentTime):g._node&&(g._node.playbackRate=e);
var n=b.seek(f[l]),n=1E3*((b._sprite[g._sprite][0]+b._sprite[g._sprite][1])/1E3-n)/Math.abs(g._rate);
if(b._endTimers[f[l]]||!g._paused)b._clearTimer(f[l]),
b._endTimers[f[l]]=setTimeout(b._ended.bind(b,g),n);
b._emit("rate",g._id)
}
}else return(g=b._soundById(f))?g._rate:b._rate;
return b
},seek:function(){
var b=this,d=arguments,e,f;
0===d.length?f=b._sounds[0]._id:1===d.length?0<=b._getSoundIds().indexOf(d[0])?f=parseInt(d[0],10):b._sounds.length&&(f=b._sounds[0]._id,e=parseFloat(d[0])):2===d.length&&(e=parseFloat(d[0]),f=parseInt(d[1],10));
if("undefined"===typeof f)return b;
if("loaded"!==b._state||b._playLock)return b._queue.push({
event:"seek",action:function(){
b.seek.apply(b,
d)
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
var n=function(){
b._emit("seek",f);
l&&b.play(f,!0)
};
if(l&&!b._webAudio){
var y=function(){
b._playLock?setTimeout(y,0):n()
};
setTimeout(y,0)
}else n()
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
(b=this._soundById(b))&&(c=this._sprite[b._sprite][1]/1E3);
return c
},state:function(){
return this._state
},unload:function(){
for(var b=this._sounds,d=0;
d<b.length;
d++)b[d]._paused||this.stop(b[d]._id),this._webAudio||(this._clearSound(b[d]._node),b[d]._node.removeEventListener("error",
b[d]._errorFn,!1),b[d]._node.removeEventListener(c._canPlayEvent,b[d]._loadFn,!1),c._releaseHtml5Audio(b[d]._node)),delete b[d]._node,this._clearTimer(b[d]._id);
d=c._howls.indexOf(this);
0<=d&&c._howls.splice(d,1);
b=!0;
for(d=0;
d<c._howls.length;
d++)if(c._howls[d]._src===this._src||0<=this._src.indexOf(c._howls[d]._src)){
b=!1;
break
}e&&b&&delete e[this._src];
c.noAudio=!1;
this._state="unloaded";
this._sounds=[];
return null
},on:function(b,c,d,e){
b=this["_on"+b];
"function"===typeof c&&b.push(e?{
id:d,fn:c,
once:e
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
f++)0===c[f].indexOf("_on")&&Array.isArray(this[c[f]])&&(this[c[f]]=[])
}return this
},once:function(b,c,d){
this.on(b,c,d,1);
return this
},_emit:function(b,c,d){
for(var e=this["_on"+b],f=e.length-1;
0<=f;
f--)if(!e[f].id||e[f].id===
c||"load"===b)setTimeout(function(b){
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
},_ended:function(b){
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
this._endTimers[b._id]=setTimeout(this._ended.bind(this,b),e)
}this._webAudio&&!d&&(b._paused=!0,b._ended=!0,b._seek=b._start||0,b._rateSeek=0,this._clearTimer(b._id),this._cleanBuffer(b._node),c._autoSuspend());
!this._webAudio&&!d&&this.stop(b._id,!0);
return this
},_clearTimer:function(b){
if(this._endTimers[b]){
if("function"!==
typeof this._endTimers[b])clearTimeout(this._endTimers[b]);
else{
var c=this._soundById(b);
c&&c._node&&c._node.removeEventListener("ended",this._endTimers[b],!1)
}delete this._endTimers[b]
}return this
},_soundById:function(b){
for(var c=0;
c<this._sounds.length;
c++)if(b===this._sounds[c]._id)return this._sounds[c];
return null
},_inactiveSound:function(){
this._drain();
for(var b=0;
b<this._sounds.length;
b++)if(this._sounds[b]._ended)return this._sounds[b].reset();
return new f(this)
},_drain:function(){
var b=
this._pool,c=0,d=0;
if(!(this._sounds.length<b)){
for(d=0;
d<this._sounds.length;
d++)this._sounds[d]._ended&&c++;
for(d=this._sounds.length-1;
0<=d&&!(c<=b);
d--)this._sounds[d]._ended&&(this._webAudio&&this._sounds[d]._node&&this._sounds[d]._node.disconnect(0),this._sounds.splice(d,1),c--)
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
c.ctx||n();
b._node.bufferSource=c.ctx.createBufferSource();

b._node.bufferSource.buffer=e[this._src];
b._panner?b._node.bufferSource.connect(b._panner):b._node.bufferSource.connect(b._node);
if(b._node.bufferSource.loop=b._loop)b._node.bufferSource.loopStart=b._start||0,b._node.bufferSource.loopEnd=b._stop||0;
b._node.bufferSource.playbackRate.setValueAtTime(b._rate,c.ctx.currentTime);
return this
},_cleanBuffer:function(b){
var d=c._navigator&&0<=c._navigator.vendor.indexOf("Apple");
if(c._scratchBuffer&&b.bufferSource&&(b.bufferSource.onended=null,b.bufferSource.disconnect(0),
d))try{
b.bufferSource.buffer=c._scratchBuffer
}catch(e){

}b.bufferSource=null;
return this
},_clearSound:function(b){
/MSIE |Trident\//.test(c._navigator&&c._navigator.userAgent)||(b.src="data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")
}
};
var f=function(b){
this._parent=b;
this.init()
};
f.prototype={
init:function(){
var b=this._parent;
this._muted=b._muted;
this._loop=b._loop;
this._volume=b._volume;
this._rate=b._rate;
this._seek=0;
this._ended=this._paused=!0;
this._sprite=
"__default";
this._id=++c._counter;
b._sounds.push(this);
this.create();
return this
},create:function(){
var b=this._parent,d=c._muted||this._muted||this._parent._muted?0:this._volume;
b._webAudio?(c.ctx||n(),this._node="undefined"===typeof c.ctx.createGain?c.ctx.createGainNode():c.ctx.createGain(),this._node.gain.setValueAtTime(d,c.ctx.currentTime),this._node.paused=!0,this._node.connect(c.masterGain)):(this._node=c._obtainHtml5Audio(),this._errorFn=this._errorListener.bind(this),this._node.addEventListener("error",
this._errorFn,!1),this._loadFn=this._loadListener.bind(this),this._node.addEventListener(c._canPlayEvent,this._loadFn,!1),this._node.src=b._src,this._node.preload="auto",this._node.volume=d*c.volume(),this._node.load());
return this
},reset:function(){
var b=this._parent;
this._muted=b._muted;
this._loop=b._loop;
this._volume=b._volume;
this._rate=b._rate;
this._rateSeek=this._seek=0;
this._ended=this._paused=!0;
this._sprite="__default";
this._id=++c._counter;
return this
},_errorListener:function(){
this._parent._emit("loaderror",
this._id,this._node.error?this._node.error.code:0);
this._node.removeEventListener("error",this._errorFn,!1)
},_loadListener:function(){
var b=this._parent;
b._duration=Math.ceil(10*this._node.duration)/10;
0===Object.keys(b._sprite).length&&(b._sprite={
__default:[0,1E3*b._duration]
});
"loaded"!==b._state&&(b._state="loaded",b._emit("load"),b._loadQueue());
this._node.removeEventListener(c._canPlayEvent,this._loadFn,!1)
}
};
var e={

},g=function(b,d){
var f=function(){
d._emit("loaderror",null,"Decoding audio data failed.")
},
g=function(b){
b&&0<d._sounds.length?(e[d._src]=b,l(d,b)):f()
};
"undefined"!==typeof Promise&&1===c.ctx.decodeAudioData.length?c.ctx.decodeAudioData(b).then(g).catch(f):c.ctx.decodeAudioData(b,g,f)
},l=function(b,c){
c&&!b._duration&&(b._duration=c.duration);
0===Object.keys(b._sprite).length&&(b._sprite={
__default:[0,1E3*b._duration]
});
"loaded"!==b._state&&(b._state="loaded",b._emit("load"),b._loadQueue())
},n=function(){
if(c.usingWebAudio){
try{
"undefined"!==typeof AudioContext?c.ctx=new AudioContext:
"undefined"!==typeof webkitAudioContext?c.ctx=new webkitAudioContext:c.usingWebAudio=!1
}catch(b){
c.usingWebAudio=!1
}c.ctx||(c.usingWebAudio=!1);
var d=/iP(hone|od|ad)/.test(c._navigator&&c._navigator.platform),e=c._navigator&&c._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),e=e?parseInt(e[1],10):null;
if(d&&e&&9>e&&(d=/safari/.test(c._navigator&&c._navigator.userAgent.toLowerCase()),c._navigator&&c._navigator.standalone&&!d||c._navigator&&!c._navigator.standalone&&!d))c.usingWebAudio=!1;
c.usingWebAudio&&
(c.masterGain="undefined"===typeof c.ctx.createGain?c.ctx.createGainNode():c.ctx.createGain(),c.masterGain.gain.setValueAtTime(c._muted?0:1,c.ctx.currentTime),c.masterGain.connect(c.ctx.destination));
c._setup()
}
};
"function"===typeof define&&define.amd&&define([],function(){
return{
Howler:c,Howl:d
}
});
"undefined"!==typeof exports&&(exports.Howler=c,exports.Howl=d);
"undefined"!==typeof window?(window.HowlerGlobal=b,window.Howler=c,window.Howl=d,window.Sound=f):"undefined"!==typeof global&&(global.HowlerGlobal=
b,global.Howler=c,global.Howl=d,global.Sound=f)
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
HowlerGlobal.prototype.orientation=function(b,c,d,f,j,p){
if(!this.ctx||!this.ctx.listener)return this;
var q=this._orientation;
c="number"!==
typeof c?q[1]:c;
d="number"!==typeof d?q[2]:d;
f="number"!==typeof f?q[3]:f;
j="number"!==typeof j?q[4]:j;
p="number"!==typeof p?q[5]:p;
if("number"===typeof b)this._orientation=[b,c,d,f,j,p],"undefined"!==typeof this.ctx.listener.forwardX?(this.ctx.listener.forwardX.setTargetAtTime(b,Howler.ctx.currentTime,0.1),this.ctx.listener.forwardY.setTargetAtTime(c,Howler.ctx.currentTime,0.1),this.ctx.listener.forwardZ.setTargetAtTime(d,Howler.ctx.currentTime,0.1),this.ctx.listener.upX.setTargetAtTime(b,Howler.ctx.currentTime,
0.1),this.ctx.listener.upY.setTargetAtTime(c,Howler.ctx.currentTime,0.1),this.ctx.listener.upZ.setTargetAtTime(d,Howler.ctx.currentTime,0.1)):this.ctx.listener.setOrientation(b,c,d,f,j,p);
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
var n="undefined"===typeof Howler.ctx.createStereoPanner?"spatial":"stereo";
if("undefined"===typeof c)if("number"===typeof b)d._stereo=b,d._pos=[b,0,0];
else return d._stereo;
for(var j=d._getSoundIds(c),p=0;
p<j.length;
p++){
var q=d._soundById(j[p]);

if(q)if("number"===typeof b)q._stereo=b,q._pos=[b,0,0],q._node&&(q._pannerAttr.panningModel="equalpower",(!q._panner||!q._panner.pan)&&f(q,n),"spatial"===n?"undefined"!==typeof q._panner.positionX?(q._panner.positionX.setValueAtTime(b,Howler.ctx.currentTime),q._panner.positionY.setValueAtTime(0,Howler.ctx.currentTime),q._panner.positionZ.setValueAtTime(0,Howler.ctx.currentTime)):q._panner.setPosition(b,0,0):q._panner.pan.setValueAtTime(b,Howler.ctx.currentTime)),d._emit("stereo",q._id);
else return q._stereo
}return d
};

Howl.prototype.pos=function(b,c,d,n){
var j=this;
if(!j._webAudio)return j;
if("loaded"!==j._state)return j._queue.push({
event:"pos",action:function(){
j.pos(b,c,d,n)
}
}),j;
c="number"!==typeof c?0:c;
d="number"!==typeof d?-0.5:d;
if("undefined"===typeof n)if("number"===typeof b)j._pos=[b,c,d];
else return j._pos;
for(var p=j._getSoundIds(n),q=0;
q<p.length;
q++){
var r=j._soundById(p[q]);
if(r)if("number"===typeof b)r._pos=[b,c,d],r._node&&((!r._panner||r._panner.pan)&&f(r,"spatial"),"undefined"!==typeof r._panner.positionX?
(r._panner.positionX.setValueAtTime(b,Howler.ctx.currentTime),r._panner.positionY.setValueAtTime(c,Howler.ctx.currentTime),r._panner.positionZ.setValueAtTime(d,Howler.ctx.currentTime)):r._panner.setPosition(b,c,d)),j._emit("pos",r._id);
else return r._pos
}return j
};
Howl.prototype.orientation=function(b,c,d,n){
var j=this;
if(!j._webAudio)return j;
if("loaded"!==j._state)return j._queue.push({
event:"orientation",action:function(){
j.orientation(b,c,d,n)
}
}),j;
c="number"!==typeof c?j._orientation[1]:c;
d=
"number"!==typeof d?j._orientation[2]:d;
if("undefined"===typeof n)if("number"===typeof b)j._orientation=[b,c,d];
else return j._orientation;
for(var p=j._getSoundIds(n),q=0;
q<p.length;
q++){
var r=j._soundById(p[q]);
if(r)if("number"===typeof b)r._orientation=[b,c,d],r._node&&(r._panner||(r._pos||(r._pos=j._pos||[0,0,-0.5]),f(r,"spatial")),"undefined"!==typeof r._panner.orientationX?(r._panner.orientationX.setValueAtTime(b,Howler.ctx.currentTime),r._panner.orientationY.setValueAtTime(c,Howler.ctx.currentTime),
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
for(var n=0;
n<d.length;
n++)if(b=this._soundById(d[n])){
var j=b._pannerAttr,j={
coneInnerAngle:"undefined"!==typeof c.coneInnerAngle?c.coneInnerAngle:j.coneInnerAngle,coneOuterAngle:"undefined"!==typeof c.coneOuterAngle?c.coneOuterAngle:j.coneOuterAngle,coneOuterGain:"undefined"!==typeof c.coneOuterGain?c.coneOuterGain:j.coneOuterGain,distanceModel:"undefined"!==typeof c.distanceModel?c.distanceModel:
j.distanceModel,maxDistance:"undefined"!==typeof c.maxDistance?c.maxDistance:j.maxDistance,refDistance:"undefined"!==typeof c.refDistance?c.refDistance:j.refDistance,rolloffFactor:"undefined"!==typeof c.rolloffFactor?c.rolloffFactor:j.rolloffFactor,panningModel:"undefined"!==typeof c.panningModel?c.panningModel:j.panningModel
},p=b._panner;
p?(p.coneInnerAngle=j.coneInnerAngle,p.coneOuterAngle=j.coneOuterAngle,p.coneOuterGain=j.coneOuterGain,p.distanceModel=j.distanceModel,p.maxDistance=j.maxDistance,
p.refDistance=j.refDistance,p.rolloffFactor=j.rolloffFactor,p.panningModel=j.panningModel):(b._pos||(b._pos=this._pos||[0,0,-0.5]),f(b,"spatial"))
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
var f=function(b,c){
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
n(b,this)
}function f(b,c){
for(;
3===b._state;
)b=b._value;
0!==b._state?(b._handled=!0,d._immediateFn(function(){
var d=1===b._state?c.onFulfilled:c.onRejected;
if(null!==d){
var f;
try{
f=d(b._value)
}catch(j){
return void g(c.promise,j)
}e(c.promise,f)
}else(1===b._state?e:g)(c.promise,b._value)
})):b._deferreds.push(c)
}function e(b,c){
try{
if(c===b)throw new TypeError("A promise cannot be resolved with itself.");
if(c&&("object"==typeof c||
"function"==typeof c)){
var e=c.then;
if(c instanceof d)return b._state=3,b._value=c,void l(b);
if("function"==typeof e)return void n(function(){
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
for(var c=0,e=b._deferreds.length;
e>c;
c++)f(b,b._deferreds[c]);
b._deferreds=null
}function n(b,c){
var d=!1;
try{
b(function(b){
d||
(d=!0,e(c,b))
},function(b){
d||(d=!0,g(c,b))
})
}catch(f){
d||(d=!0,g(c,f))
}
}var j=setTimeout;
d.prototype["catch"]=function(b){
return this.then(null,b)
};
d.prototype.then=function(b,d){
var e=new this.constructor(c);
return f(this,new function(b,c,d){
this.onFulfilled="function"==typeof b?b:null;
this.onRejected="function"==typeof c?c:null;
this.promise=d
}(b,d,e)),e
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
}catch(n){
d(n)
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
var p=function(){
if("undefined"!=typeof self)return self;
if("undefined"!=typeof window)return window;
if("undefined"!=typeof global)return global;
throw Error("unable to locate global object");

}();
"Promise"in p?p.Promise.prototype["finally"]||
(p.Promise.prototype["finally"]=b):p.Promise=d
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
}function f(b){
var c=b.a.offsetWidth,d=c+100;
b.f.style.width=d+"px";
b.c.scrollLeft=d;
b.b.scrollLeft=b.b.scrollWidth+100;
return b.g!==c?(b.g=c,!0):!1
}function e(c,d){
function e(){
var b=g;
f(b)&&b.a.parentNode&&d(b.g)
}var g=c;
b(c.b,e);
b(c.c,e);
f(c)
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
}function n(){
if(null===r){
var b=document.createElement("div");

try{
b.style.font="condensed 100px sans-serif"
}catch(c){

}r=""!==b.style.font
}return r
}function j(b,c){
return[b.style,b.weight,n()?b.stretch:"","100px",c].join(" ")
}var p=null,q=null,r=null,s=null;
g.prototype.load=function(b,f){
var g=this,n=b||"BESbswy",r=0,s=f||3E3,x=(new Date).getTime();
return new Promise(function(b,f){
var u;
if(u=l())null===q&&(l()&&/Apple/.test(window.navigator.vendor)?(u=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/.exec(window.navigator.userAgent),q=!!u&&603>parseInt(u[1],
10)):q=!1),u=!q;
if(u){
u=new Promise(function(b,c){
function d(){
(new Date).getTime()-x>=s?c(Error(""+s+"ms timeout exceeded")):document.fonts.load(j(g,'"'+g.family+'"'),n).then(function(c){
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
},f)
}else{
var V=function(){
function l(){
var c;
if(c=-1!=X&&-1!=Y||-1!=X&&-1!=Z||-1!=Y&&-1!=Z)(c=X!=Y&&X!=Z&&Y!=Z)||(null===
p&&(c=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/.exec(window.navigator.userAgent),p=!!c&&(536>parseInt(c[1],10)||536===parseInt(c[1],10)&&11>=parseInt(c[2],10))),c=p&&(X==V&&Y==V&&Z==V||X==Q&&Y==Q&&Z==Q||X==oa&&Y==oa&&Z==oa)),c=!c;
c&&(T.parentNode&&T.parentNode.removeChild(T),clearTimeout(r),b(g))
}function q(){
if((new Date).getTime()-x>=s)T.parentNode&&T.parentNode.removeChild(T),f(Error(""+s+"ms timeout exceeded"));
else{
var b=document.hidden;
if(!0===b||void 0===b)X=u.a.offsetWidth,Y=t.a.offsetWidth,Z=
H.a.offsetWidth,l();
r=setTimeout(q,50)
}
}var u=new c(n),t=new c(n),H=new c(n),X=-1,Y=-1,Z=-1,V=-1,Q=-1,oa=-1,T=document.createElement("div");
T.dir="ltr";
d(u,j(g,"sans-serif"));
d(t,j(g,"serif"));
d(H,j(g,"monospace"));
T.appendChild(u.a);
T.appendChild(t.a);
T.appendChild(H.a);
document.body.appendChild(T);
V=u.a.offsetWidth;
Q=t.a.offsetWidth;
oa=H.a.offsetWidth;
q();
e(u,function(b){
X=b;
l()
});
d(u,j(g,'"'+g.family+'",sans-serif'));
e(t,function(b){
Y=b;
l()
});
d(t,j(g,'"'+g.family+'",serif'));
e(H,function(b){
Z=
b;
l()
});
d(H,j(g,'"'+g.family+'",monospace'))
};
document.body?V():document.addEventListener?document.addEventListener("DOMContentLoaded",function na(){
document.removeEventListener("DOMContentLoaded",na);
V()
}):document.attachEvent("onreadystatechange",function Va(){
if("interactive"==document.readyState||"complete"==document.readyState)document.detachEvent("onreadystatechange",Va),V()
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
var y=b.width/t,z=b.height/t;
g.width=Math.ceil(y);
g.height=Math.ceil(z);
l.drawImage(b,0,0,y,z);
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
b.ig.setAnimation=function(e,f){
var g=c++;
d[g]=!0;
var l=function(){
d[g]&&(b.requestAnimationFrame(l,f),e())
};
b.requestAnimationFrame(l,f);
return g
};
b.ig.clearAnimation=function(b){
delete d[b]
}
}else b.ig.setAnimation=function(c){
return b.setInterval(c,1E3/60)
},b.ig.clearAnimation=function(c){
b.clearInterval(c)
};
var f=!1,e=/xyz/.test(function(){
xyz
})?/\bparent\b/:/.*/,g=0;
b.ig.Class=function(){

};
var l=function(b){
var c=this.prototype,d={

},f;
for(f in b)"function"==
typeof b[f]&&"function"==typeof c[f]&&e.test(b[f])?(d[f]=c[f],c[f]=function(b,c){
return function(){
var e=this.parent;
this.parent=d[b];
var f=c.apply(this,arguments);
this.parent=e;
return f
}
}(f,b[f])):c[f]=b[f]
};
b.ig.Class.extend=function(c){
function d(){
if(!f){
if(this.staticInstantiate){
var b=this.staticInstantiate.apply(this,arguments);
if(b)return b
}for(var c in this)"object"==typeof this[c]&&(this[c]=ig.copy(this[c]));
this.init&&this.init.apply(this,arguments)
}return this
}var p=this.prototype;
f=!0;

var q=new this;
f=!1;
for(var r in c)q[r]="function"==typeof c[r]&&"function"==typeof p[r]&&e.test(c[r])?function(b,c){
return function(){
var d=this.parent;
this.parent=p[b];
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
this.height),d=this.width*b,f=this.height*b,e=ig.$new("canvas");
e.width=d;
e.height=f;
for(var g=e.getContext("2d"),l=g.getImageData(0,0,d,f),n=0;
n<f;
n++)for(var j=0;
j<d;
j++){
var p=4*(Math.floor(n/b)*this.width+Math.floor(j/b)),q=4*(n*d+j);
l.data[q]=c.data[p];
l.data[q+1]=c.data[p+1];
l.data[q+2]=c.data[p+2];
l.data[q+3]=c.data[p+3]
}g.putImageData(l,0,0);
this.data=e
},draw:function(b,c,d,f,e,g){
if(this.loaded){
var l=ig.system.scale;
e=(e?e:this.width)*l;
g=(g?g:this.height)*l;
ig.system.context.drawImage(this.data,
d?d*l:0,f?f*l:0,e,g,ig.system.getDrawPos(b),ig.system.getDrawPos(c),e,g);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,f,e,g,l){
e=e?e:f;
if(this.loaded&&!(f>this.width||e>this.height)){
var n=ig.system.scale,j=Math.floor(f*n),p=Math.floor(e*n),q=g?-1:1,r=l?-1:1;
if(g||l)ig.system.context.save(),ig.system.context.scale(q,r);
ig.system.context.drawImage(this.data,Math.floor(d*f)%this.width*n,Math.floor(d*f/this.width)*e*n,j,p,ig.system.getDrawPos(b)*q-(g?j:0),ig.system.getDrawPos(c)*r-(l?p:0),j,p);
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
},draw:function(b,c,d,f){
"string"!=typeof b&&(b=b.toString());
if(-1!==b.indexOf("\n")){
b=b.split("\n");
for(var e=this.height+this.lineSpacing,g=0;
g<b.length;
g++)this.draw(b[g],c,d+g*e,f)
}else{
if(f==ig.Font.ALIGN.RIGHT||f==ig.Font.ALIGN.CENTER)g=this._widthForLine(b),c-=f==ig.Font.ALIGN.CENTER?g/2:g;
1!==this.alpha&&(ig.system.context.globalAlpha=this.alpha);
for(g=0;
g<b.length;
g++)f=b.charCodeAt(g),
c+=this._drawChar(f-this.firstChar,c,d);
1!==this.alpha&&(ig.system.context.globalAlpha=1);
ig.Image.drawCount+=b.length
}
},_drawChar:function(b,c,d){
if(!this.loaded||0>b||b>=this.indices.length)return 0;
var f=ig.system.scale,e=this.widthMap[b]*f,g=(this.height-2)*f;
ig.system.context.drawImage(this.data,this.indices[b]*f,0,e,g,ig.system.getDrawPos(c),ig.system.getDrawPos(d),e,g);
return this.widthMap[b]+this.letterSpacing
},_loadMetrics:function(b){
this.height=b.height-1;
this.widthMap=[];
this.indices=
[];
for(var c=ig.getImagePixels(b,0,b.height-1,b.width,1),d=0,f=0,e=0;
e<b.width;
e++){
var g=4*e+3;
127<c.data[g]?f++:128>c.data[g]&&f&&(this.widthMap.push(f),this.indices.push(e-f),d++,f=0)
}this.widthMap.push(f);
this.indices.push(e-f)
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
var f=ig.prefix+b.replace(/[^\.]+$/,this.format.ext)+ig.nocache;
if(this.clips[b]){
if(c&&this.clips[b].length<ig.Sound.channels)for(c=this.clips[b].length;
c<
ig.Sound.channels;
c++){
var e=new Audio(f);
e.load();
this.clips[b].push(e)
}return this.clips[b][0]
}var g=new Audio(f);
d&&(g.addEventListener("canplaythrough",function n(c){
g.removeEventListener("canplaythrough",n,!1);
d(b,!0,c)
},!1),g.addEventListener("error",function(c){
d(b,!1,c)
},!1));
g.preload="auto";
g.load();
this.clips[b]=[g];
if(c)for(c=1;
c<ig.Sound.channels;
c++)e=new Audio(f),e.load(),this.clips[b].push(e);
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
fps:30,width:320,height:240,realWidth:320,realHeight:240,scale:1,tick:0,animationId:0,newGameClass:null,running:!1,delegate:null,clock:null,canvas:null,context:null,init:function(b,c,d,f,e){
this.fps=c;
this.clock=new ig.Timer;
this.canvas=ig.$(b);
this.resize(d,f,e);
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
this.animationId=ig.setAnimation(this.run.bind(this),this.canvas);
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

ig.System.DRAW={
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
},
SMOOTH:function(b,c){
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
ig.system.canvas.addEventListener("mousewheel",b,!1);
ig.system.canvas.addEventListener("DOMMouseScroll",b,!1);
ig.system.canvas.addEventListener("contextmenu",this.contextmenu.bind(this),!1);
ig.system.canvas.addEventListener("mousedown",this.keydown.bind(this),!1);
ig.system.canvas.addEventListener("mouseup",this.keyup.bind(this),!1);
ig.system.canvas.addEventListener("mousemove",this.mousemove.bind(this),!1);
ig.ua.touchDevice&&(ig.system.canvas.addEventListener("touchstart",
this.keydown.bind(this),!1),ig.system.canvas.addEventListener("touchend",this.keyup.bind(this),!1),ig.system.canvas.addEventListener("touchmove",this.mousemove.bind(this),!1),ig.system.canvas.addEventListener("MSPointerDown",this.keydown.bind(this),!1),ig.system.canvas.addEventListener("MSPointerUp",this.keyup.bind(this),!1),ig.system.canvas.addEventListener("MSPointerMove",this.mousemove.bind(this),!1),ig.system.canvas.style.msTouchAction="none")
}
},initKeyboard:function(){
this.isUsingKeyboard||(this.isUsingKeyboard=
!0,window.addEventListener("keydown",this.keydown.bind(this),!1),window.addEventListener("keyup",this.keyup.bind(this),!1))
},initAccelerometer:function(){
this.isUsingAccelerometer||window.addEventListener("devicemotion",this.devicemotion.bind(this),!1)
},mousewheel:function(b){
var c=this.bindings[0<(b.wheelDelta?b.wheelDelta:-1*b.detail)?ig.KEY.MWHEEL_UP:ig.KEY.MWHEEL_DOWN];
c&&(this.actions[c]=!0,this.presses[c]=!0,this.delayedKeyup[c]=!0,b.stopPropagation(),b.preventDefault())
},mousemove:function(b){
var c=
parseInt(ig.system.canvas.offsetWidth)||ig.system.realWidth,c=ig.system.scale*(c/ig.system.realWidth),d={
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
if(!("INPUT"==c||"TEXTAREA"==c))if(c="keydown"==b.type?b.keyCode:
2==b.button?ig.KEY.MOUSE2:ig.KEY.MOUSE1,("touchstart"==b.type||"mousedown"==b.type)&&this.mousemove(b),c=this.bindings[c])this.actions[c]=!0,this.locks[c]||(this.presses[c]=!0,this.locks[c]=!0),b.stopPropagation(),b.preventDefault()
},keyup:function(b){
var c=b.target.tagName;
if(!("INPUT"==c||"TEXTAREA"==c))if(c=this.bindings["keyup"==b.type?b.keyCode:2==b.button?ig.KEY.MOUSE2:ig.KEY.MOUSE1])this.delayedKeyup[c]=!0,b.stopPropagation(),b.preventDefault()
},devicemotion:function(b){
this.accel=b.accelerationIncludingGravity
},
bind:function(b,c){
0>b?this.initMouse():0<b&&this.initKeyboard();
this.bindings[b]=c
},bindTouch:function(b,c){
var d=ig.$(b),f=this;
d.addEventListener("touchstart",function(b){
f.touchStart(b,c)
},!1);
d.addEventListener("touchend",function(b){
f.touchEnd(b,c)
},!1);
d.addEventListener("MSPointerDown",function(b){
f.touchStart(b,c)
},!1);
d.addEventListener("MSPointerUp",function(b){
f.touchEnd(b,c)
},!1)
},unbind:function(b){
this.delayedKeyup[this.bindings[b]]=!0;
this.bindings[b]=null
},unbindAll:function(){
this.bindings=
{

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
},touchEnd:function(b,c){
this.delayedKeyup[c]=!0;
b.stopPropagation();

b.preventDefault();
return!1
}
})
});
ig.baked=!0;
ig.module("impact.impact").requires("dom.ready","impact.loader","impact.system","impact.input","impact.sound").defines(function(){
ig.main=function(b,c,d,f,e,g,l){
ig.system=new ig.System(b,d,f,e,g||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
(new (l||ig.Loader)(c,ig.resources)).load()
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
},frame:0,tile:0,loopCount:0,alpha:1,angle:0,init:function(b,c,d,f){
this.sheet=b;
this.pivot={
x:b.width/2,y:b.height/2
};
this.timer=new ig.Timer;
this.frameTime=c;
this.sequence=d;

this.stop=!!f;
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
var f=this.constructor.prototype;
this.pos.x=b;
this.pos.y=c;
this.last.x=b;
this.last.y=c;
this.vel.x=f.vel.x;
this.vel.y=f.vel.y;
this.accel.x=f.accel.x;
this.accel.y=f.accel.y;
this.health=f.health;
this._killed=f._killed;
this.standing=f.standing;
this.type=f.type;
this.checkAgainst=f.checkAgainst;
this.collides=f.collides;
ig.merge(this,d)
},addAnim:function(b,c,d,f){
if(!this.animSheet)throw"No animSheet to add the animation "+
b+" to.";
c=new ig.Animation(this.animSheet,c,d,f);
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
},getNewVelocity:function(b,c,d,f){
return c?(b+c*ig.system.tick).limit(-f,f):d?(c=d*ig.system.tick,0<b-c?b-c:0>b+c?b+c:0):b.limit(-f,f)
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
var f=b.pos.x+b.size.x-c.pos.x;
d?(d.vel.x=-d.vel.x*d.bounciness+(b===d?c:b).vel.x,c=ig.game.collisionMap.trace(d.pos.x,d.pos.y,d==b?-f:f,0,d.size.x,d.size.y),d.pos.x=c.pos.x):(d=(b.vel.x-c.vel.x)/2,b.vel.x=-d,c.vel.x=d,d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,-f/2,0,b.size.x,b.size.y),b.pos.x=Math.floor(d.pos.x),b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,f/2,0,c.size.x,c.size.y),c.pos.x=Math.ceil(b.pos.x))
};

ig.Entity.seperateOnYAxis=function(b,c,d){
var f=b.pos.y+b.size.y-c.pos.y;
if(d){
c=b===d?c:b;
d.vel.y=-d.vel.y*d.bounciness+c.vel.y;
var e=0;
d==b&&Math.abs(d.vel.y-c.vel.y)<d.minBounceVelocity&&(d.standing=!0,e=c.vel.x*ig.system.tick);
b=ig.game.collisionMap.trace(d.pos.x,d.pos.y,e,d==b?-f:f,d.size.x,d.size.y);
d.pos.y=b.pos.y;
d.pos.x=b.pos.x
}else ig.game.gravity&&(c.standing||0<b.vel.y)?(d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,0,-(b.pos.y+b.size.y-c.pos.y),b.size.x,b.size.y),b.pos.y=d.pos.y,0<b.bounciness&&
b.vel.y>b.minBounceVelocity?b.vel.y*=-b.bounciness:(b.standing=!0,b.vel.y=0)):(d=(b.vel.y-c.vel.y)/2,b.vel.y=-d,c.vel.y=d,e=c.vel.x*ig.system.tick,d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,e,-f/2,b.size.x,b.size.y),b.pos.y=d.pos.y,b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,0,f/2,c.size.x,c.size.y),c.pos.y=b.pos.y)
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
var d=Math.floor(b/this.tilesize),f=Math.floor(c/this.tilesize);
return 0<=d&&d<this.width&&0<=f&&f<this.height?this.data[f][d]:0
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
lastSlope:1,tiledef:null,init:function(b,c,e){
this.parent(b,c);
this.tiledef=e||ig.CollisionMap.defaultTileDef;
for(var g in this.tiledef)g|0>this.lastSlope&&(this.lastSlope=g|0)
},trace:function(b,c,e,g,l,n){
var j={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},p=Math.ceil(Math.max(Math.abs(e),Math.abs(g))/this.tilesize);
if(1<p)for(var q=e/p,r=g/p,s=0;
s<p&&(q||r)&&!(this._traceStep(j,
b,c,q,r,l,n,e,g,s),b=j.pos.x,c=j.pos.y,j.collision.x&&(e=q=0),j.collision.y&&(g=r=0),j.collision.slope);
s++);
else this._traceStep(j,b,c,e,g,l,n,e,g,0);
return j
},_traceStep:function(b,c,e,g,l,n,j,p,q,r){
b.pos.x+=g;
b.pos.y+=l;
var s=0;
if(g){
var u=0<g?n:0,t=0>g?this.tilesize:0,s=Math.max(Math.floor(e/this.tilesize),0),y=Math.min(Math.ceil((e+j)/this.tilesize),this.height);
g=Math.floor((b.pos.x+u)/this.tilesize);
var z=Math.floor((c+u)/this.tilesize);
if(0<r||g==z||0>z||z>=this.width)z=-1;
if(0<=g&&g<this.width)for(var F=
s;
F<y&&!(-1!=z&&(s=this.data[F][z],1<s&&s<=this.lastSlope&&this._checkTileDef(b,s,c,e,p,q,n,j,z,F)));
F++)if(s=this.data[F][g],1==s||s>this.lastSlope||1<s&&this._checkTileDef(b,s,c,e,p,q,n,j,g,F)){
if(1<s&&s<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=s;
c=b.pos.x=g*this.tilesize-u+t;
p=0;
break
}
}if(l){
u=0<l?j:0;
l=0>l?this.tilesize:0;
s=Math.max(Math.floor(b.pos.x/this.tilesize),0);
t=Math.min(Math.ceil((b.pos.x+n)/this.tilesize),this.width);
F=Math.floor((b.pos.y+u)/this.tilesize);

y=Math.floor((e+u)/this.tilesize);
if(0<r||F==y||0>y||y>=this.height)y=-1;
if(0<=F&&F<this.height)for(g=s;
g<t&&!(-1!=y&&(s=this.data[y][g],1<s&&s<=this.lastSlope&&this._checkTileDef(b,s,c,e,p,q,n,j,g,y)));
g++)if(s=this.data[F][g],1==s||s>this.lastSlope||1<s&&this._checkTileDef(b,s,c,e,p,q,n,j,g,F)){
if(1<s&&s<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=s;
b.pos.y=F*this.tilesize-u+l;
break
}
}
},_checkTileDef:function(b,c,e,g,l,n,j,p,q,r){
var s=this.tiledef[c];
if(!s)return!1;
c=(s[2]-
s[0])*this.tilesize;
var u=(s[3]-s[1])*this.tilesize,t=s[4];
j=e+l+(0>u?j:0)-(q+s[0])*this.tilesize;
p=g+n+(0<c?p:0)-(r+s[1])*this.tilesize;
if(0<c*p-u*j){
if(0>l*-u+n*c)return t;
q=Math.sqrt(c*c+u*u);
r=u/q;
q=-c/q;
var y=j*r+p*q,s=r*y,y=q*y;
if(s*s+y*y>=l*l+n*n)return t||0.5>c*(p-n)-u*(j-l);
b.pos.x=e+l-s;
b.pos.y=g+n-y;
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
trace:function(b,c,e,g){
return{
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b+e,y:c+g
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
var d=Math.ceil(b/this.chunkSize),f=Math.ceil(c/this.chunkSize);
this.preRenderedChunks=[];
for(var e=0;
e<f;
e++){
this.preRenderedChunks[e]=[];
for(var g=0;
g<d;
g++)this.preRenderedChunks[e][g]=this.preRenderChunk(g,e,g==d-1?b-g*this.chunkSize:this.chunkSize,e==f-1?
c-e*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,c,d,f){
var e=d/this.tilesize/ig.system.scale+1,g=f/this.tilesize/ig.system.scale+1,l=b*this.chunkSize/ig.system.scale%this.tilesize,n=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var j=ig.$new("canvas");
j.width=d;
j.height=f;
j.retinaResolutionEnabled=!1;
f=j.getContext("2d");
ig.System.scaleMode(j,f);
d=ig.system.context;

ig.system.context=f;
for(f=0;
f<e;
f++)for(var p=0;
p<g;
p++)if(f+b<this.width&&p+c<this.height){
var q=this.data[p+c][f+b];
q&&this.tiles.drawTile(f*this.tilesize-l,p*this.tilesize-n,q-1,this.tilesize)
}ig.system.context=d;
return j
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
if(this.repeat)var d=
this.width*this.tilesize*ig.system.scale,b=(b%d+d)%d,d=this.height*this.tilesize*ig.system.scale,c=(c%d+d)%d;
var d=Math.max(Math.floor(b/this.chunkSize),0),f=Math.max(Math.floor(c/this.chunkSize),0),e=Math.ceil((b+ig.system.realWidth)/this.chunkSize),g=Math.ceil((c+ig.system.realHeight)/this.chunkSize),l=this.preRenderedChunks[0].length,n=this.preRenderedChunks.length;
this.repeat||(e=Math.min(e,l),g=Math.min(g,n));
for(var j=0;
f<g;
f++){
for(var p=0,q=d;
q<e;
q++){
var r=this.preRenderedChunks[f%n][q%l],
s=-b+q*this.chunkSize-p,u=-c+f*this.chunkSize-j;
ig.system.context.drawImage(r,s,u);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle="#f0f",ig.system.context.strokeRect(s,u,this.chunkSize,this.chunkSize));
this.repeat&&r.width<this.chunkSize&&s+r.width<ig.system.realWidth&&(p+=this.chunkSize-r.width,e++)
}this.repeat&&r.height<this.chunkSize&&u+r.height<ig.system.realHeight&&(j+=this.chunkSize-r.height,g++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),
f=(this.scroll.y/this.tilesize).toInt(),e=this.scroll.x%this.tilesize,g=this.scroll.y%this.tilesize,l=-e-this.tilesize,e=ig.system.width+this.tilesize-e,n=ig.system.height+this.tilesize-g,j=-1,g=-g-this.tilesize;
g<n;
j++,g+=this.tilesize){
var p=j+f;
if(p>=this.height||0>p){
if(!this.repeat)continue;
p=(p%this.height+this.height)%this.height
}for(var q=-1,r=l;
r<e;
q++,r+=this.tilesize){
b=q+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=(b%this.width+this.width)%this.width
}if(b=this.data[p][b])(c=this.anims[b-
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
var f=new ig.BackgroundMap(d.tilesize,d.data,d.tilesetName);
f.anims=this.backgroundAnims[d.tilesetName]||
{

};
f.repeat=d.repeat;
f.distance=d.distance;
f.foreground=!!d.foreground;
f.preRender=!!d.preRender;
f.name=d.name;
this.backgroundMaps.push(f)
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
var f=this.entities[d];
f instanceof b&&!f._killed&&c.push(f)
}return c
},spawnEntity:function(b,c,d,f){
var e="string"===typeof b?ig.global[b]:b;
if(!e)throw"Can't spawn entity of type "+b;
b=new e(c,d,f||{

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
if(!(d.type==ig.Entity.TYPE.NONE&&d.checkAgainst==ig.Entity.TYPE.NONE&&d.collides==ig.Entity.COLLIDES.NEVER))for(var f=
{

},e=Math.floor(d.pos.y/this.cellSize),g=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,l=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,n=Math.floor(d.pos.x/this.cellSize);
n<g;
n++)for(var j=e;
j<l;
j++)if(b[n])if(b[n][j]){
for(var p=b[n][j],q=0;
q<p.length;
q++)d.touches(p[q])&&!f[p[q].id]&&(f[p[q].id]=!0,ig.Entity.checkPair(d,p[q]));
p.push(d)
}else b[n][j]=[d];
else b[n]={

},b[n][j]=[d]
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
var f=c.target.tagName;
if(!("INPUT"==f||"TEXTAREA"==f))if(f="keydown"==c.type?c.keyCode:2==c.button?ig.KEY.MOUSE2:ig.KEY.MOUSE1,b&&0>f&&window.focus(),("touchstart"==c.type||"mousedown"==c.type)&&this.mousemove(c),f=this.bindings[f])this.actions[f]=!0,this.locks[f]||(this.presses[f]=
!0,this.locks[f]=!0),c.stopPropagation(),c.preventDefault()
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
}catch(f){

}
},keyup:function(b){
var c=b.target.tagName;
if(!("INPUT"==c||"TEXTAREA"==
c))if(c=this.bindings["keyup"==b.type?b.keyCode:2==b.button?ig.KEY.MOUSE2:ig.KEY.MOUSE1]){
this.delayedKeyup[c]=!0;
b.stopPropagation();
b.preventDefault();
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
name:fonts.font1,source:"media/fonts/"+fonts.font1
}],init:function(){
this.registerCssFont()
},registerCssFont:function(){
if(0<this.fonts.length){
var b=document.createElement("style");
b.type="text/css";
for(var c="",d=0;
d<this.fonts.length;
d++)var f=this.fonts[d],c=c+("@font-face {
font-family: '"+f.name+"';
src:url('"+f.source+".woff') format('woff'),url('"+f.source+".ttf') format('truetype')
}");

b.appendChild(document.createTextNode(c));
document.head.appendChild(b)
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
},addEvent:function(b,c,d,f){
if(this.JQUERYAVAILABLE)b.on(c,d);
else b.addEventListener(c,d,f)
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
var f=b.style.visibility;
c="width:"+c.toFixed(2)+"px;
 height:"+d.toFixed(2)+"px;
";
this.attr(b,"style",c);
b.style.visibility=f
}
},resizeOffsetLeft:function(b,
c,d,f){
if(this.JQUERYAVAILABLE)b.width(c.toFixed(2)),b.height(d.toFixed(2)),b.css("left",f);
else{
var e=b.style.visibility;
c="width:"+c.toFixed(2)+"px;
 height:"+d.toFixed(2)+"px;
 left: "+f.toFixed(2)+"px;
";
this.attr(b,"style",c);
b.style.visibility=e
}
},resizeOffset:function(b,c,d,f,e){
if(this.JQUERYAVAILABLE)b.width(c.toFixed(2)),b.height(d.toFixed(2)),b.css("left",f),b.css("top",e);
else{
var g=b.style.visibility;
c="width:"+c.toFixed(2)+"px;
 height:"+d.toFixed(2)+"px;
 left: "+f.toFixed(2)+"px;
 top: "+
e.toFixed(2)+"px;
";
this.attr(b,"style",c);
b.style.visibility=g
}
},css:function(b,c){
if(this.JQUERYAVAILABLE)b.css(c);
else{
var d="",f;
for(f in c)d+=f+":"+c[f]+";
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
var f=c[d].split("=");
if(decodeURIComponent(f[0])==
b)return decodeURIComponent(f[1])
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
actualSize:new Vector2(window.innerWidth,window.innerHeight),actualResolution:new Vector2(540,
960)
},mobile:{
actualSize:new Vector2(window.innerWidth,window.innerHeight),actualResolution:new Vector2(540,960)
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
var d=Math.floor(ig.sizeHandler.windowSize.x/2-ig.sizeHandler.mobile.actualSize.x/2),f=Math.floor(ig.sizeHandler.windowSize.y/
2-ig.sizeHandler.mobile.actualSize.y/2);
0>d&&(d=0);
0>f&&(f=0);
ig.domHandler.resizeOffset(c,Math.floor(ig.sizeHandler.mobile.actualSize.x),Math.floor(ig.sizeHandler.mobile.actualSize.y),d,f);
var e=!1;
if(this.portraitMode?window.innerHeight<window.innerWidth:window.innerHeight>window.innerWidth)if(this.enableStretchToFitOnAntiPortraitModeFlag)ig.domHandler.resizeOffset(c,Math.floor(window.innerWidth),Math.floor(window.innerHeight),0,0);
else{
var e=new Vector2(window.innerWidth/this.mobile.actualResolution.y,
window.innerHeight/this.mobile.actualResolution.x),d=Math.min(e.x,e.y),e=this.mobile.actualResolution.y*d,g=this.mobile.actualResolution.x*d,d=Math.floor(ig.sizeHandler.windowSize.x/2-e/2),f=Math.floor(ig.sizeHandler.windowSize.y/2-g/2);
0>d&&(d=0);
0>f&&(f=0);
ig.domHandler.resizeOffset(c,Math.floor(e),Math.floor(g),d,f)
}
}else ig.domHandler.resize(c,Math.floor(ig.sizeHandler.mobile.actualSize.x),Math.floor(ig.sizeHandler.mobile.actualSize.y));
else this.enableStretchToFitOnDesktopFlag?ig.domHandler.resize(c,
Math.floor(ig.sizeHandler.desktop.actualSize.x),Math.floor(ig.sizeHandler.desktop.actualSize.y)):(d=Math.floor(ig.sizeHandler.windowSize.x/2-ig.sizeHandler.desktop.actualSize.x/2),f=Math.floor(ig.sizeHandler.windowSize.y/2-ig.sizeHandler.desktop.actualSize.y/2),0>d&&(d=0),0>f&&(f=0),ig.domHandler.resizeOffset(c,Math.floor(ig.sizeHandler.desktop.actualSize.x),Math.floor(ig.sizeHandler.desktop.actualSize.y),d,f))
}for(var l in this.adsToResize)b=ig.domHandler.getElementById("#"+l),c=ig.domHandler.getElementById("#"+
l+"-Box"),e=(window.innerWidth-this.adsToResize[l]["box-width"])/2+"px",d=(window.innerHeight-this.adsToResize[l]["box-height"])/2+"px",b&&ig.domHandler.css(b,{
width:window.innerWidth,height:window.innerHeight
}),c&&ig.domHandler.css(c,{
left:e,top:d
});
b=ig.domHandler.getElementById("#canvas");
c=ig.domHandler.getOffsets(b);
b=c.left;
c=c.top;
e=Math.min(ig.sizeHandler.scaleRatioMultiplier.x,ig.sizeHandler.scaleRatioMultiplier.y);
for(l in this.dynamicClickableEntityDivs){
d=ig.domHandler.getElementById("#"+
l);
if(ig.ua.mobile){
var g=this.dynamicClickableEntityDivs[l].entity_pos_x,n=this.dynamicClickableEntityDivs[l].entity_pos_y,j=this.dynamicClickableEntityDivs[l].width,f=this.dynamicClickableEntityDivs[l].height;
this.disableStretchToFitOnMobileFlag?(g=Math.floor(b+g*this.scaleRatioMultiplier.x)+"px",n=Math.floor(c+n*this.scaleRatioMultiplier.y)+"px",j=Math.floor(j*this.scaleRatioMultiplier.x)+"px",f=Math.floor(f*this.scaleRatioMultiplier.y)+"px"):(g=Math.floor(g*this.sizeRatio.x)+"px",n=Math.floor(n*
this.sizeRatio.y)+"px",j=Math.floor(j*this.sizeRatio.x)+"px",f=Math.floor(f*this.sizeRatio.y)+"px")
}else g=this.dynamicClickableEntityDivs[l].entity_pos_x,n=this.dynamicClickableEntityDivs[l].entity_pos_y,j=this.dynamicClickableEntityDivs[l].width,f=this.dynamicClickableEntityDivs[l].height,this.enableStretchToFitOnDesktopFlag?(g=Math.floor(g*this.sizeRatio.x)+"px",n=Math.floor(n*this.sizeRatio.y)+"px",j=Math.floor(j*this.sizeRatio.x)+"px",f=Math.floor(f*this.sizeRatio.y)+"px"):(g=Math.floor(b+g*
this.scaleRatioMultiplier.x)+"px",n=Math.floor(c+n*this.scaleRatioMultiplier.y)+"px",j=Math.floor(j*this.scaleRatioMultiplier.x)+"px",f=Math.floor(f*this.scaleRatioMultiplier.y)+"px");
ig.domHandler.css(d,{
"float":"left",position:"absolute",left:g,top:n,width:j,height:f,"z-index":3
});
this.dynamicClickableEntityDivs[l]["font-size"]&&ig.domHandler.css(d,{
"font-size":this.dynamicClickableEntityDivs[l]["font-size"]*e+"px"
})
}$("#ajaxbar").width(this.windowSize.x);
$("#ajaxbar").height(this.windowSize.y)
},
resize:function(){
this.sizeCalcs();
this.resizeLayers()
},reorient:function(){
console.log("changing orientation ...");
window.keyboardShown=!1;
if(ig.ua.mobile){
var b=this.domHandler.getElementById("#orientate"),c=this.domHandler.getElementById("#game");
window.innerHeight+200<screen.availHeight&&ig.game.inputFocus&&(window.keyboardShown=!0,ig.game&&(ig.game.nickInput.updateSizePos(),ig.game.lastInput.updateSizePos()));
window.keyboardShown||((this.portraitMode?window.innerHeight<window.innerWidth:window.innerHeight>
window.innerWidth)?(this.domHandler.show(b),this.domHandler.hide(c),console.log("portrait"+window.innerWidth+","+window.innerHeight)):(this.domHandler.show(c),this.domHandler.hide(b),console.log("landscape"+window.innerWidth+","+window.innerHeight)))
}ig.ua.mobile?window.keyboardShown||(this.resize(),this.resizeAds()):this.resize();
ig.game&&(ig.game.nickInput.updateSizePos(),ig.game.lastInput.updateSizePos())
},resizeAds:function(){
for(var b in this.adsToResize){
var c=ig.domHandler.getElementById("#"+
b),d=ig.domHandler.getElementById("#"+b+"-Box"),f=(window.innerWidth-this.adsToResize[b]["box-width"])/2+"px",e=(window.innerHeight-this.adsToResize[b]["box-height"])/2+"px";
c&&ig.domHandler.css(c,{
width:window.innerWidth,height:window.innerHeight
});
d&&ig.domHandler.css(d,{
left:f,top:e
})
}
},samsungFix:function(){
ig.ua.android&&!(4.2>parseFloat(navigator.userAgent.slice(navigator.userAgent.indexOf("Android")+8,navigator.userAgent.indexOf("Android")+11)))&&(!(0>navigator.userAgent.indexOf("GT"))&&!(0<
navigator.userAgent.indexOf("Chrome"))&&!(0<navigator.userAgent.indexOf("Firefox")))&&(document.addEventListener("touchstart",function(b){
b.preventDefault();
return!1
},!1),document.addEventListener("touchmove",function(b){
b.preventDefault();
return!1
},!1),document.addEventListener("touchend",function(b){
b.preventDefault();
return!1
},!1))
},orientationInterval:null,orientationTimeout:null,orientationHandler:function(){
this.reorient();
window.scrollTo(0,1)
},orientationDelayHandler:function(){
null==this.orientationInterval&&
(this.orientationInterval=window.setInterval(this.orientationHandler.bind(this),100));
null==this.orientationTimeout&&(this.orientationTimeout=window.setTimeout(function(){
this.clearAllIntervals()
}.bind(this),2E3))
},clearAllIntervals:function(){
window.clearInterval(this.orientationInterval);
this.orientationInterval=null;
window.clearTimeout(this.orientationTimeout);
this.orientationTimeout=null
},eventListenerSetup:function(){
ig.ua.iOS?(window.addEventListener("orientationchange",this.orientationDelayHandler.bind(this)),
window.addEventListener("resize",this.orientationDelayHandler.bind(this))):(window.addEventListener("orientationchange",this.orientationHandler.bind(this)),window.addEventListener("resize",this.orientationHandler.bind(this)));
document.ontouchmove=function(b){
window.scrollTo(0,1);
b.preventDefault()
};
this.chromePullDownRefreshFix()
},chromePullDownRefreshFix:function(){
var b=window.chrome||navigator.userAgent.match("CriOS"),c="ontouchstart"in document.documentElement;
if(b&&c){
var d=b=!1,f=0,e=!1;
try{
CSS.supports("overscroll-behavior-y",
"contain")&&(b=!0)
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
}\n    ":c.appendChild(document.createTextNode("\n      ::-webkit-scrollbar {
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
}catch(n){

}document.addEventListener("touchstart",function(b){
1===b.touches.length&&(f=b.touches[0].clientY,e=0===window.pageYOffset)
},!!d&&{
passive:!0
});
document.addEventListener("touchmove",function(b){
var c;
if(c=e){
e=!1;
c=b.touches[0].clientY;
var d=c-f;
c=(f=c,0<d)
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
var f=new ig.Sound(b[d].path+".*");
this.soundList[d]=f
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
var f=b[d].path,e=f+"."+ig.Sound.FORMAT.OGG.ext,f=f+"."+ig.Sound.FORMAT.MP3.ext,g=!1;
b[d].loop&&(g=b[d].loop);
e=new Howl({
src:[e,f],loop:g
});
this.soundList[d]=e
}
},play:function(b){
Howler.ctx&&"running"!==Howler.ctx.state||this.stayMuteFlag||("object"===typeof b?b.play():"string"===
typeof b&&this.soundList[b].play())
},stop:function(b){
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
var f=b[d].path,f=new Howl({
src:[f+"."+ig.Sound.FORMAT.OGG.ext,f+"."+ig.Sound.FORMAT.MP3.ext],loop:!0,autoplay:!1,onend:function(){

}.bind(this)
});
this.soundList[d]=f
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
var f=b[d].path;
this.jukeboxPlayer=new jukebox.Player({
resources:[f+"."+ig.Sound.FORMAT.OGG.ext,f+"."+ig.Sound.FORMAT.MP3.ext],autoplay:!1,spritemap:{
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
d="stop",f=this.webaudio.context.createBufferSource();
"function"!==typeof f.start&&(c="noteOn");
this.webaudio.compatibility.start=c;
"function"!==typeof f.stop&&(d="noteOff");
this.webaudio.compatibility.stop=d;
for(var e in b){
this.soundList[e]=e;
var d=b[e].path,c=d+"."+ig.Sound.FORMAT.MP3.ext,g=d+"."+ig.Sound.FORMAT.OGG.ext;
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
}catch(n){
this.useHTML5Audio=!1
}this.useHTML5Audio&&(console.log("Using HTML5 Audio"),this.webaudio=null,this.audio=
new Audio,this.isSupported=!0,this.initHTML5Audio(b))
}break
}
},initIOSWebAudioUnlock:function(){
if(this.webaudio){
webaudio=this.webaudio;
var b=function(){
var c=webaudio.context,d=c.createBuffer(1,1,22050),f=c.createBufferSource();
f.buffer=d;
f.connect(c.destination);
"undefined"===typeof f.start?f.noteOn(0):f.start(0);
setTimeout(function(){
(f.playbackState===f.PLAYING_STATE||f.playbackState===f.FINISHED_STATE)&&window.removeEventListener("touchend",b,!1)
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
var f=b[d].path,c=f+"."+ig.Sound.FORMAT.OGG.ext,f=f+"."+ig.Sound.FORMAT.MP3.ext,e=null;
this.codecs[ig.Sound.FORMAT.OGG.ext.toLowerCase()]?e=c:this.codecs[ig.Sound.FORMAT.MP3.ext.toLowerCase()]&&(e=f);
if(e){
ig.ua.mobile?
ig.ua.iOS&&(e=f):(b=navigator.userAgent.toLowerCase(),-1!=b.indexOf("safari")&&-1>=b.indexOf("chrome")&&(e=f));
this.audio.addEventListener("error",function(){
this.audio.error&&4===this.audio.error.code&&(this.isSupported=!1)
},!1);
this.audio.src=e;
this.audio._pos=0;
this.audio.preload="auto";
this.audio.volume=this._volume;
this.inactiveAudio=new Audio;
this.inactiveAudio.src=e;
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
var d="start",f="stop",e=this.webaudio.context.createBufferSource();
"function"!==typeof e.start&&(d="noteOn");
this.webaudio.compatibility.start=d;
"function"!==typeof e.stop&&(f="noteOff");
this.webaudio.compatibility.stop=f;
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
var n=function(){
typeof("function"==
this.play)&&(this.play(),l.removeEventListener("canplaythrough",n,!1))
}.bind(this);
l.addEventListener("canplaythrough",n,!1)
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
kittyopeningSound:{
path:"media/audio/opening/kittyopening"
},staticSound:{
path:"media/audio/play/static"
},openingSound:{
path:"media/audio/opening/opening"
},click:{
path:"media/audio/sfx/click"
},pop:{
path:"media/audio/sfx/alert"
},run:{
path:"media/audio/sfx/run"
},walk:{
path:"media/audio/sfx/walk"
},elevator:{
path:"media/audio/sfx/elevator"
},ding:{
path:"media/audio/sfx/ding"
},swoosh:{
path:"media/audio/sfx/swoosh"
},
tick:{
path:"media/audio/sfx/tick"
},punch:{
path:"media/audio/sfx/punch"
},peaceful:{
path:"media/audio/bgm/peaceful",loop:!0
},dramatic:{
path:"media/audio/bgm/sad",loop:!0
},action:{
path:"media/audio/bgm/action",loop:!0
}
},bgm:{
peaceful:{
path:"media/audio/bgm/peaceful",startOgg:0,endOgg:21.463,startMp3:0,endMp3:21.463
}
}
})
});
ig.baked=!0;

ig.module("plugins.audio.sound-handler").requires("plugins.audio.impact-music-player","plugins.audio.impact-sound-player","plugins.audio.howler-player","plugins.audio.howler-music-player","plugins.audio.jukebox-player","plugins.audio.webaudio-music-player","plugins.audio.sound-info").defines(function(){
ig.SoundHandler=ig.Class.extend({
bgmPlayer:null,sfxPlayer:null,focusBlurMute:!1,soundInfo:new SoundInfo,init:function(){
console.log("Initiating sound handler");
ig.ua.mobile?(this.bgmPlayer=new WebaudioMusicPlayer(this.soundInfo.bgm,
{
loop:!0
}),this.bgmPlayer.isSupported||(this.bgmPlayer=new JukeboxPlayer(this.soundInfo.bgm,{
loop:!0
}))):(this.bgmPlayer=new WebaudioMusicPlayer(this.soundInfo.bgm,{
loop:!0
}),this.bgmPlayer.isSupported||(this.bgmPlayer=new ImpactMusicPlayer(this.soundInfo.bgm,{
loop:!0
})));
this.sfxPlayer=new HowlerPlayer(this.soundInfo.sfx)
},unlockWebAudio:function(){
Howler._audioUnlocked||Howler._unlockAudio();
ig&&ig.webaudio_ctx&&ig.webaudio_ctx.state&&"running"!==ig.webaudio_ctx.state&&ig.webaudio_ctx.resume();

this.bgmPlayer.webaudio&&this.bgmPlayer.webaudio.context&&this.bgmPlayer.webaudio.context.state&&"running"!==this.bgmPlayer.webaudio.context.state&&this.bgmPlayer.webaudio.context.resume()
},checkBGM:function(){
return this.bgmPlayer.stayMuteFlag
},checkSFX:function(){
return this.sfxPlayer.stayMuteFlag
},muteSFX:function(b){
this.sfxPlayer&&this.sfxPlayer.mute(b)
},muteBGM:function(b){
this.bgmPlayer&&this.bgmPlayer.mute(b)
},unmuteSFX:function(b){
this.sfxPlayer&&this.sfxPlayer.unmute(b)
},unmuteBGM:function(b){
this.bgmPlayer&&
this.bgmPlayer.unmute(b)
},muteAll:function(b){
this.muteSFX(b);
this.muteBGM(b)
},unmuteAll:function(b){
this.unmuteSFX(b);
this.unmuteBGM(b)
},forceMuteAll:function(){
this.focusBlurMute||this.muteAll(!1);
this.focusBlurMute=!0
},forceUnMuteAll:function(){
this.focusBlurMute&&(this.unmuteAll(!1),this.focusBlurMute=!1)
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
var d=0.1;
ig.ua.mobile&&(d=0.115,ig.ua.android&&(d=0.45,b&&(d=0.3)));
c.settings.spritemap.music&&(b=c.settings.spritemap.music.end-d,c.getCurrentTime()>=b&&(b=c.settings.spritemap.music.start,ig.ua.android?this.forcelooped||
(c.play(b,!0),this.forcelooped=!0,setTimeout(function(){
ig.soundHandler.forcelooped=!1
},d)):c.setCurrentTime(b)))
}else"ImpactMusicPlayer"==this.bgmPlayer.tagName&&(null!=window.mozInnerScreenX&&/firefox/.test(navigator.userAgent.toLowerCase()),b=Boolean(window.chrome),!window.chrome&&/safari/.test(navigator.userAgent.toLowerCase()),d=0.1,ig.ua.mobile&&(d=0.115,ig.ua.android&&(d=0.45,b&&(d=0.3))),c=0,"mp3"==ig.soundManager.format.ext&&(c=0.05),ig.music.currentTrack&&(b=ig.music.currentTrack.duration-
d,ig.music.currentTrack.currentTime>=b&&(ig.ua.android?this.forcelooped||(ig.music.currentTrack.pause(),ig.music.currentTrack.currentTime=c,ig.music.currentTrack.play(),this.forcelooped=!0,setTimeout(function(){
ig.soundHandler.forcelooped=!1
},d)):ig.music.currentTrack.currentTime=c)))
}
}
})
});
ig.baked=!0;

ig.module("plugins.handlers.visibility-handler").requires("plugins.audio.sound-handler").defines(function(){
ig.VisibilityHandler=ig.Class.extend({
version:"1.0.1",config:{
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
},browserPrefixes:["o","ms","moz","webkit"],browserPrefix:null,hiddenPropertyName:null,
visibilityEventName:null,visibilityStateName:null,isShowingOverlay:!1,isFocused:!1,isPaused:!1,init:function(){
this.initVisibilityHandler();
this.initFocusHandler();
this.initPageTransitionHandler();
ig.visibilityHandler=this
},pauseHandler:function(){
if(ig.game){
if("focusout"==event.type||"blur"==event.type){
if(ig.game.inputFocus)return!1;
if(ig.ua.mobile){
var b=ig.game.getEntitiesByType(EntityChangeName)[0];
if(b&&!b.isRepost)return!1
}
}ig.game.pauseGame()
}ig.soundHandler&&ig.soundHandler.forceMuteAll()
},
resumeHandler:function(){
ig.game&&ig.game.resumeGame();
ig.soundHandler&&ig.soundHandler.forceUnMuteAll()
},initVisibilityHandler:function(){
this.browserPrefix=this.getBrowserPrefix();
this.hiddenPropertyName=this.getHiddenPropertyName(this.browserPrefix);
this.visibilityEventName=this.getVisibilityEventName(this.browserPrefix);
this.visibilityStateName=this.getVisibilityStateName(this.browserPrefix);
this.visibilityEventName&&document.addEventListener(this.visibilityEventName,this.onChange.bind(this),
!0)
},initFocusHandler:function(){
window.addEventListener("blur",this.onChange.bind(this),!0);
document.addEventListener("blur",this.onChange.bind(this),!0);
document.addEventListener("focusout",this.onChange.bind(this),!0);
window.addEventListener("focus",this.onChange.bind(this),!0);
document.addEventListener("focus",this.onChange.bind(this),!0);
document.addEventListener("focusin",this.onChange.bind(this),!0)
},initPageTransitionHandler:function(){
window.addEventListener("pagehide",this.onChange.bind(this),
!0);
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
return!(document[this.hiddenPropertyName]||
"visible"!==document[this.visibilityStateName])
},hasFocus:function(){
return document.hasFocus()||this.isFocused
},onOverlayShow:function(){
this.systemPaused();
this.isShowingOverlay=!0
},onOverlayHide:function(){
this.systemResumed();
this.isShowingOverlay=!1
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
return ig.ua.mobile?this.isKaiOS()?this.config.autoFocusAfterResume.mobile.kaios:this.config.autoFocusAfterResume.mobile.default:
this.config.autoFocusAfterResume.desktop
},focus:function(b){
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
},getPos:function(){
this.pos.set(ig.input.mouse.x/ig.sizeHandler.sizeRatio.x/ig.sizeHandler.scaleRatioMultiplier.x,ig.input.mouse.y/ig.sizeHandler.sizeRatio.y/ig.sizeHandler.scaleRatioMultiplier.y);
return this.pos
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
var f=this.list[d];
if(f&&f.buttons&&this.buttonPressed(f.buttons[b])){
c=!0;
break
}
}c?this.buttonDown(b):this.buttonUp(b)
}for(d=0;
d<this.list.length;
d++)if((f=this.list[d])&&f.axes){
b=f.axes[ig.GAMEPADINPUT.AXIS_LEFT_JOYSTICK_X];
var c=f.axes[ig.GAMEPADINPUT.AXIS_LEFT_JOYSTICK_Y],e=f.axes[ig.GAMEPADINPUT.AXIS_RIGHT_JOYSTICK_X],f=f.axes[ig.GAMEPADINPUT.AXIS_RIGHT_JOYSTICK_Y];
this.leftStick.x+=isNaN(b)?0:b;
this.leftStick.y+=isNaN(c)?0:c;
this.rightStick.x+=isNaN(e)?0:e;
this.rightStick.y+=
isNaN(f)?0:f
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
var f={
left:0,top:0
};
ig.system.canvas.getBoundingClientRect&&(f=ig.system.canvas.getBoundingClientRect());
for(var e=0;
e<b.touches.length;
e++){
var g=b.touches[e];
g&&this.touches.push({
x:(g.clientX-f.left)/c,y:(g.clientY-f.top)/d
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
var f={
left:0,top:0
};
ig.system.canvas.getBoundingClientRect&&
(f=ig.system.canvas.getBoundingClientRect());
for(var e=0;
e<b.touches.length;
e++){
var g=b.touches[e];
g&&this.touches.push({
x:(g.clientX-f.left)/c,y:(g.clientY-f.top)/d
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
}try{
ig.soundHandler.unlockWebAudio()
}catch(f){

}
},windowKeyDown:function(b){
var c=parseInt(ig.system.canvas.offsetWidth)||ig.system.realWidth,d=parseInt(ig.system.canvas.offsetHeight)||ig.system.realHeight,c=ig.system.scale*(c/ig.system.realWidth),d=ig.system.scale*(d/ig.system.realHeight);
if(window.navigator.msPointerEnabled){
var f=
{
left:0,top:0
};
ig.system.canvas.getBoundingClientRect&&(f=ig.system.canvas.getBoundingClientRect());
b=b.changedTouches?b.changedTouches:[b];
for(var e=0;
e<b.length;
++e){
for(var g=b[e],l="undefined"!=typeof g.identifier?g.identifier:"undefined"!=typeof g.pointerId?g.pointerId:1,n=(g.clientX-f.left)/c,g=(g.clientY-f.top)/d,j=0;
j<this.touches.length;
++j)this.touches[j].identifier==l&&this.touches.splice(j,1);
this.touches.push({
x:n,y:g,identifier:l
})
}for(c=0;
c<this.touches.length;
c++);

}
},windowKeyUp:function(b){
b=
"undefined"!=typeof b.identifier?b.identifier:"undefined"!=typeof b.pointerId?b.pointerId:1;
for(var c=0;
c<this.touches.length;
++c)this.touches[c].identifier==b&&this.touches.splice(c,1);
for(;
0<this.touches.length;
)this.touches.pop();
try{
ig.soundHandler.unlockWebAudio()
}catch(d){

}
},windowMove:function(b){
var c=parseInt(ig.system.canvas.offsetWidth)||ig.system.realWidth,d=parseInt(ig.system.canvas.offsetHeight)||ig.system.realHeight,c=ig.system.scale*(c/ig.system.realWidth),d=ig.system.scale*(d/ig.system.realHeight),
f={
left:0,top:0
};
ig.system.canvas.getBoundingClientRect&&(f=ig.system.canvas.getBoundingClientRect());
if(window.navigator.msPointerEnabled)for(var e="undefined"!=typeof b.identifier?b.identifier:"undefined"!=typeof b.pointerId?b.pointerId:1,g=0;
g<this.touches.length;
++g)if(this.touches[g].identifier==e){
var l=(b.clientY-f.top)/d;
this.touches[g].x=(b.clientX-f.left)/c;
this.touches[g].y=l
}try{
ig.soundHandler.unlockWebAudio()
}catch(n){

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
storage:null,localStorageSupport:!1,mouse:null,keyboard:null,multitouch:null,gamepad:null,init:function(){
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
window.localStorage.setItem("test","test"),this.storage=new ig.Storage
}catch(b){
console.log("using fake storage"),this.storage=new ig.FakeStorage
}finally{
window.localStorage.removeItem("test")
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
},getTouchesPos:function(){
return this.multitouch.getTouchesPos()
},checkOverlap:function(b,c,d,f,e){
return b.x>c+f||b.x<c||b.y>d+e||b.y<d?!1:!0
},_supportsLocalStorage:function(){
try{
return localStorage.setItem("test",
"test"),localStorage.removeItem("test"),this.localStorageSupport="localStorage"in window&&null!==window.localStorage
}catch(b){
return this.localStorageSupport
}
},storageIsSet:function(b){
return!this.localStorageSupport?null:this.storage.isSet(b)
},storageGet:function(b){
return!this.localStorageSupport?null:this.storage.get(b)
},storageSet:function(b,c){
if(!this.localStorageSupport)return null;
this.storage.set(b,c)
},assert:function(b,c,d){
if(c!==d)throw"actualValue:"+c+" not equal to testValue:"+d+" at "+
b;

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
desktopCoverDIVID:"play-desktop",splashDesktop:new ig.Image("media/graphics/splash/desktop/cover.jpg"),splashMobile:new ig.Image("media/graphics/splash/mobile/cover.jpg"),customAnim:new ig.AnimationSheet("media/graphics/splash/loading/anim.png",256,160),bgLoading:new ig.Image("media/graphics/splash/load-bg.png"),loadBg:new ig.Image("media/graphics/splash/slider_knot.png"),
loadBar:new ig.Image("media/graphics/splash/slider_knot_ful.png"),resources:[new ig.Image("media/graphics/backgrounds/grey-bg.png"),new ig.Image("media/graphics/backgrounds/bg.png"),new ig.Image("media/graphics/backgrounds/mainmenu-cover.png"),new ig.Image("media/graphics/game/backgrounds/clothes-shop.png"),new ig.Image("media/graphics/game/backgrounds/comfort-room.png"),new ig.Image("media/graphics/game/backgrounds/elevator.png"),new ig.Image("media/graphics/game/backgrounds/night-sky.png"),new ig.Image("media/graphics/game/backgrounds/office.png"),
new ig.Image("media/graphics/game/backgrounds/promenade.png"),new ig.Image("media/graphics/game/backgrounds/hospital.png"),new ig.Image("media/graphics/game/backgrounds/city-street.png")],loadAssets:[{
type:"json",name:"ingame",path:"media/graphics/sprites/ingame.json"
},{
type:"image",name:"ingame",path:"media/graphics/sprites/ingame.png"
},{
type:"json",name:"harlow-casual",path:"media/graphics/game/characters/harlow-casual.json"
},{
type:"image",name:"harlow-casual",path:"media/graphics/game/characters/harlow-casual.png"
},
{
type:"json",name:"harlow-casual2",path:"media/graphics/game/characters/harlow-casual2.json"
},{
type:"image",name:"harlow-casual2",path:"media/graphics/game/characters/harlow-casual2.png"
},{
type:"json",name:"harlow-cat",path:"media/graphics/game/characters/harlow-cat.json"
},{
type:"image",name:"harlow-cat",path:"media/graphics/game/characters/harlow-cat.png"
},{
type:"json",name:"harlow-fox",path:"media/graphics/game/characters/harlow-fox.json"
},{
type:"image",name:"harlow-fox",path:"media/graphics/game/characters/harlow-fox.png"
},
{
type:"json",name:"kenneth-office",path:"media/graphics/game/characters/kenneth-office.json"
},{
type:"image",name:"kenneth-office",path:"media/graphics/game/characters/kenneth-office.png"
},{
type:"json",name:"kyle-dress",path:"media/graphics/game/characters/kyle-dress.json"
},{
type:"image",name:"kyle-dress",path:"media/graphics/game/characters/kyle-dress.png"
},{
type:"json",name:"kyle-work",path:"media/graphics/game/characters/kyle-work.json"
},{
type:"image",name:"kyle-work",path:"media/graphics/game/characters/kyle-work.png"
},
{
type:"json",name:"sandra-casual",path:"media/graphics/game/characters/sandra-casual.json"
},{
type:"image",name:"sandra-casual",path:"media/graphics/game/characters/sandra-casual.png"
},{
type:"json",name:"msg-img",path:"media/graphics/game/ui/msg-img.json"
},{
type:"image",name:"msg-img",path:"media/graphics/game/ui/msg-img.png"
},{
type:"json",name:"ui",path:"media/graphics/game/ui/ui.json"
},{
type:"image",name:"ui",path:"media/graphics/game/ui/ui.png"
}],_unloadedAtlas:[],init:function(b,c){
for(var d=0;
d<
this.loadAssets.length;
d++){
var f=this.loadAssets[d];
f.loaded=!1;
this._unloadedAtlas.push(f)
}this.parent(b,c);
this.setupCustomAnimation();
ig.apiHandler.run("MJSPreroll")
},load:function(){
ig.system.clear("#000");
if(this.resources.length){
for(var b=0;
b<this.resources.length;
b++)this.loadResource(this.resources[b]);
this._intervalId=setInterval(this.draw.bind(this),16)
}else this.loadingAssets()
},end:function(){
this.done||(this.parent(),this._drawStatus=1,this.draw(),_SETTINGS.TapToStartAudioUnlock.Enabled?
this.tapToStartDiv(function(){
ig.system.setGame(MyGame)
}.bind(this)):ig.system.setGame(MyGame))
},tapToStartDiv:function(b){
if(!passSplash&&(passSplash=!0,this.desktopCoverDIV=document.getElementById(this.tapToStartDivId),!this.desktopCoverDIV)){
this.desktopCoverDIV=document.createElement("div");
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

this.desktopCoverDIV.innerHTML="<div style='color:white;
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
 font-family: "+fonts.font1+";
'>"+_STRINGS.Splash.TapToStart+"</div></div>";
(document.getElementById("play").parentNode||document.getElementById("ajaxbar")).appendChild(this.desktopCoverDIV);
try{
"undefined"!==typeof ig.sizeHandler?
"undefined"!==typeof ig.sizeHandler.coreDivsToResize&&(ig.sizeHandler.coreDivsToResize.push("#"+this.tapToStartDivId),"function"===typeof ig.sizeHandler.reorient&&ig.sizeHandler.reorient()):"undefined"!==typeof coreDivsToResize&&(coreDivsToResize.push(this.tapToStartDivId),"function"===typeof sizeHandler&&sizeHandler())
}catch(c){
console.log(c)
}this.desktopCoverDIV.addEventListener("click",function(){
ig.soundHandler.unlockWebAudio();
this.desktopCoverDIV.setAttribute("style","visibility: hidden;
");

"function"===typeof b&&b()
}.bind(this))
}
},_loadCallback:function(b,c){
if(c){
for(var d=b.split("."),f="",e=0;
e<d.length-1;
e++)f+=d[e];
f=f.split("/");
f=f[f.length-1];
imgCache[f]?imgCache[f].path.img=b:(imgCache[f]={
path:{
img:"",json:""
}
},e=d[d.length-1],"png"==e||"PNG"==e||"jpg"==e||"JPG"==e?imgCache[f].path.img=b:imgCache[f].path[d[d.length-1]]=b);
this._unloaded.erase(b)
}else throw"Failed to load resource: "+b;
this.status=1-(this._unloaded.length+this._unloadedAtlas.length)/(this.resources.length+
this.loadAssets.length);
0==this._unloaded.length&&this.loadingAssets()
},loadingAssets:function(){
for(var b=0;
b<this.loadAssets.length;
b++){
var c=this.loadAssets[b],d=null;
"image"==c.type?d=this.imgLoaded.bind(this):"json"==c.type&&(d=this.jsonLoaded.bind(this));
console.log(c.type);
ig.Asset[c.type](c.name,c.path,d)
}this.loadAssets.length||this.end()
},jsonLoaded:function(b,c){
if(b){
for(var d=0;
d<this._unloadedAtlas.length;
d++)b=this._unloadedAtlas[d],b.name==c&&(this._unloadedAtlas[d].loaded=!0);
console.log("Json Loaded")
}else throw"Failed to load atlas: "+
c;
this.checkUnloadedAtlas()
},imgLoaded:function(b,c){
if(c)for(var d=0;
d<this._unloadedAtlas.length;
d++)this._unloadedAtlas[d].path==b&&(this._unloadedAtlas[d].loaded=!0);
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
},draw:function(){
this._drawStatus+=(this.status-this._drawStatus)/5;
var b=ig.system.context;
b.save();
var c=ig.system.height,d=0.5*ig.system.width;
ig.system.context.fillStyle="#000";
ig.system.context.fillRect(0,
0,ig.system.width,ig.system.height);
this.bgLoading.draw(0,0);
var f="normal 26px "+fonts.font1;
b.fillStyle="white";
b.textBaseline="alphabetic";
b.font=f;
b.textAlign="center";
b.fillText(_STRINGS.Splash.Loading,d,0.79*c);
b=d-0.5*this.loadBg.width;
c*=0.8;
this.loadBg.draw(b,c);
f=this.loadBar.width*this._drawStatus;
b=d-0.5*this.loadBar.width-1;
c=c+0.5*this.loadBg.height-0.5*this.loadBar.height-3;
this.loadBar.draw(b,c,0,0,f,this.loadBar.height)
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
ig.Tween=function(b,c,d,f){
var e={

},g={

},l={

},n=0,j=!1,p=!1,q=!1;
this.duration=d;
this.paused=
this.complete=!1;
this.easing=ig.Tween.Easing.Linear.EaseNone;
this.onComplete=!1;
this.loop=this.delay=0;
this.loopCount=-1;
ig.merge(this,f);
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
n=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
p=!0;
j=new ig.Timer;
for(var d in c)this.initEnd(d,c,g);
for(d in g)this.initStart(d,g,b,e),this.initDelta(d,l,b,g)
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
if(!p)return!1;
if(this.delay){
if(j.delta()<this.delay)return;
this.delay=0;
j.reset()
}if(this.paused||this.complete)return!1;
var c=(j.delta()+n)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in l)this.propUpdate(property,b,e,l,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
q&&q.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in e)this.propSet(property,e,b);
n=0;
j.reset();
-1!=this.loopNum&&this.loopNum--
}else if(this.loop==ig.Tween.Loop.Reverse){
c={

};
d={

};
ig.merge(c,g);
ig.merge(d,e);
ig.merge(e,c);
ig.merge(g,d);
for(property in g)this.initDelta(property,l,b,g);
n=0;
j.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
j&&j.delta&&(n+=j.delta())
};
this.resume=function(){
this.paused=
!1;
j&&j.reset&&j.reset()
};
this.stop=function(b){
b&&(this.loop=this.complete=this.paused=!1,n+=d,this.update());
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
var c,d=0.1,f=0.4;
if(0==b)return 0;
if(1==b)return 1;
f||(f=0.3);
!d||1>d?(d=1,c=f/4):c=f/(2*Math.PI)*Math.asin(1/d);
return-(d*Math.pow(2,10*(b-=1))*Math.sin(2*(b-c)*Math.PI/f))
};
ig.Tween.Easing.Elastic.EaseOut=function(b){
var c,d=0.1,f=0.4;
if(0==b)return 0;
if(1==b)return 1;
f||(f=0.3);
!d||1>d?(d=1,c=f/4):c=f/(2*Math.PI)*Math.asin(1/d);
return d*Math.pow(2,-10*b)*Math.sin(2*(b-c)*Math.PI/f)+1
};
ig.Tween.Easing.Elastic.EaseInOut=function(b){
var c,d=0.1,f=0.4;
if(0==b)return 0;
if(1==b)return 1;

f||(f=0.3);
!d||1>d?(d=1,c=f/4):c=f/(2*Math.PI)*Math.asin(1/d);
return 1>(b*=2)?-0.5*d*Math.pow(2,10*(b-=1))*Math.sin(2*(b-c)*Math.PI/f):0.5*d*Math.pow(2,-10*(b-=1))*Math.sin(2*(b-c)*Math.PI/f)+1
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
var d=b.length-1,f=d*c,e=Math.floor(f),g=TWEEN.Interpolation.Utils.Linear;

return 0>c?g(b[0],b[1],f):1<c?g(b[d],b[d-1],d-f):g(b[e],b[e+1>d?d:e+1],f-e)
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
var f=0;
for(b=void 0!==
b?b:ig.game.tweens.now();
f<this._tweens.length;
)this._tweens[f].update(b)||d?f++:this._tweens.splice(f,1);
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
var d,f,e;
if(b<this._startTime)return!0;
!1===this._onStartCallbackFired&&
(null!==this._onStartCallback&&this._onStartCallback.call(this._object,this._object),this._onStartCallbackFired=!0);
f=(b-this._startTime)/this._duration;
this._currentElapsed=f=1<f?1:f;
e=this._easingFunction(f);
for(d in this._valuesEnd)if(void 0!==this._valuesStart[d]){
var g=this._valuesStart[d]||0,l=this._valuesEnd[d];
l instanceof Array?this._object[d]=this._interpolationFunction(l,e):("string"===typeof l&&(l="+"===l.charAt(0)||"-"===l.charAt(0)?g+parseFloat(l):parseFloat(l)),"number"===typeof l&&
(this._object[d]=g+(l-g)*e))
}null!==this._onUpdateCallback&&this._onUpdateCallback.call(this._object,this._object,e);
if(1===f)if(0<this._repeat){
isFinite(this._repeat)&&this._repeat--;
for(d in this._valuesStartRepeat)"string"===typeof this._valuesEnd[d]&&(this._valuesStartRepeat[d]=_valuesStartRepeat[d]+parseFloat(_valuesEnd[d])),this._yoyo&&(f=this._valuesStartRepeat[d],this._valuesStartRepeat[d]=this._valuesEnd[d],this._valuesEnd[d]=f),this._valuesStart[d]=this._valuesStartRepeat[d];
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
var f=b.length-1,e=f*d,g=Math.floor(e),l=ig.Tween.Interpolation.Utils.Linear;
return 0>d?l(b[0],b[1],e):
1<d?l(b[f],b[f-1],f-e):l(b[g],b[g+1>f?f:g+1],e-g)
},Bezier:function(b,d){
for(var f=0,e=b.length-1,g=Math.pow,l=ig.Tween.Interpolation.Utils.Bernstein,n=0;
n<=e;
n++)f+=g(1-d,e-n)*g(d,n)*b[n]*l(e,n);
return f
},CatmullRom:function(b,d){
var f=b.length-1,e=f*d,g=Math.floor(e),l=ig.Tween.Interpolation.Utils.CatmullRom;
return b[0]===b[f]?(0>d&&(g=Math.floor(e=f*(1+d))),l(b[(g-1+f)%f],b[g],b[(g+1)%f],b[(g+2)%f],e-g)):0>d?b[0]-(l(b[0],b[0],b[1],b[1],-e)-b[0]):1<d?b[f]-(l(b[f],b[f],b[f-1],b[f-1],e-f)-b[f]):l(b[g?
g-1:0],b[g],b[f<g+1?f:g+1],b[f<g+2?f:g+2],e-g)
},Utils:{
Linear:function(b,d,f){
return(d-b)*f+b
},Bernstein:function(b,d){
var f=ig.Tween.Interpolation.Utils.Factorial;
return f(b)/f(d)/f(b-d)
},Factorial:function(c){
var d=1;
if(b[c])return b[c];
for(var f=c;
1<f;
f--)d*=f;
return b[c]=d
},CatmullRom:function(b,d,f,e,g){
b=0.5*(f-b);
e=0.5*(e-d);
var l=g*g;
return(2*d-2*f+b+e)*g*l+(-3*d+3*f-2*b-e)*l+b*g+d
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
try{
ig.soundHandler.unlockWebAudio()
}catch(b){

}
},requestFullscreen:function(){
var b=document.documentElement;
b.requestFullscreen?b.requestFullscreen():b.webkitRequestFullscreen?b.webkitRequestFullscreen():b.mozRequestFullScreen?b.mozRequestFullScreen():
b.msRequestFullscreen?b.msRequestFullscreen():console.log("no request fullscreen method available")
},exitFullscreen:function(){
document.exitFullscreen?document.exitFullscreen():document.webkitExitFullscreen?document.webkitExitFullscreen():document.mozCancelFullScreen?document.mozCancelFullScreen():document.msExitFullscreen?document.msExitFullscreen():console.log("no exit fullscreen method available")
},divs:{

}
};
ig.Director.inject({
loadLevel:function(b){
var c=ig.Fullscreen.divs,d;
for(d in c)c=ig.domHandler.getElementById("#"+
d),ig.domHandler.hide(c);
return this.parent(b)
}
});
ig.SizeHandler.inject({
resize:function(){
this.parent();
var b=ig.Fullscreen.divs,c;
for(c in b){
var d=Math.min(ig.sizeHandler.scaleRatioMultiplier.x,ig.sizeHandler.scaleRatioMultiplier.y),f=ig.domHandler.getElementById("#"+c),e=b[c].entity_pos_x,g=b[c].entity_pos_y,l=b[c].width,n=b[c].height,j=ig.domHandler.getElementById("#canvas"),p=ig.domHandler.getOffsets(j);
ig.ua.mobile?(j=p.left,p=p.top,ig.sizeHandler.disableStretchToFitOnMobileFlag?(e=Math.floor(j+
e*ig.sizeHandler.scaleRatioMultiplier.x)+"px",g=Math.floor(p+g*ig.sizeHandler.scaleRatioMultiplier.y)+"px",l=Math.floor(l*ig.sizeHandler.scaleRatioMultiplier.x)+"px",n=Math.floor(n*ig.sizeHandler.scaleRatioMultiplier.y)+"px"):(e=Math.floor(e*ig.sizeHandler.sizeRatio.x)+"px",g=Math.floor(g*ig.sizeHandler.sizeRatio.y)+"px",l=Math.floor(l*ig.sizeHandler.sizeRatio.x)+"px",n=Math.floor(n*ig.sizeHandler.sizeRatio.y)+"px")):(j=p.left,p=p.top,e=Math.floor(j+e*d)+"px",g=Math.floor(p+g*d)+"px",l=Math.floor(l*
d)+"px",n=Math.floor(n*d)+"px");
ig.domHandler.css(f,{
"float":"left",position:"absolute",left:e,top:g,width:l,height:n,"z-index":3
});
b[c]["font-size"]&&ig.domHandler.css(f,{
"font-size":b[c]["font-size"]*d+"px"
})
}
}
});
ig.FullscreenButton=ig.Entity.extend({
enterImage:null,exitImage:null,isReady:!1,zIndex:999999,identifier:null,prevPos:{
x:0,y:0
},invisImagePath:"media/graphics/misc/invisible.png",init:function(b,c,d){
this.parent(b,c,d);
ig.Fullscreen.isEnabled()&&ig.Fullscreen.enableFullscreenButton?this.enterImage.loaded?
this.initSize():this.enterImage.loadCallback=function(){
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
b?(ig.domHandler.show(b),ig.domHandler.attr(b,"onclick",
"ig.Fullscreen.toggleFullscreen()")):this.createClickableOutboundLayer()
},update:function(b,c){
b=this.pos.x;
c=this.pos.y;
this.isReady&&!(this.prevPos.x===b&&this.prevPos.y===c)&&(ig.Fullscreen.divs[this.identifier]={

},ig.Fullscreen.divs[this.identifier].width=this.size.x,ig.Fullscreen.divs[this.identifier].height=this.size.y,ig.Fullscreen.divs[this.identifier].entity_pos_x=this.pos.x,ig.Fullscreen.divs[this.identifier].entity_pos_y=this.pos.y,this.prevPos.x=b,this.prevPos.y=c)
},draw:function(){
this.isReady&&
(ig.Fullscreen.isFullscreen()?this.exitImage.draw(this.pos.x,this.pos.y):this.enterImage.draw(this.pos.x,this.pos.y))
},createClickableOutboundLayer:function(){
var b=this.identifier,c=this.invisImagePath,d=ig.domHandler.create("div");
ig.domHandler.attr(d,"id",b);
ig.domHandler.attr(d,"onclick","ig.Fullscreen.toggleFullscreen()");
var f=ig.domHandler.create("a"),e=ig.domHandler.create("img");
ig.domHandler.css(e,{
width:"100%",height:"100%"
});
ig.domHandler.attr(e,"src",c);
c=Math.min(ig.sizeHandler.scaleRatioMultiplier.x,
ig.sizeHandler.scaleRatioMultiplier.y);
if(ig.ua.mobile){
var g=ig.domHandler.getElementById("#canvas"),g=ig.domHandler.getOffsets(g),l=g.left,n=g.top;
console.log(g.left);
ig.sizeHandler.disableStretchToFitOnMobileFlag?(g=Math.floor(l+this.pos.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px",n=Math.floor(n+this.pos.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px",l=Math.floor(this.size.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px",c=Math.floor(this.size.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px"):(g=Math.floor(this.pos.x*
ig.sizeHandler.sizeRatio.x)+"px",n=Math.floor(this.pos.y*ig.sizeHandler.sizeRatio.y)+"px",l=Math.floor(this.size.x*ig.sizeHandler.sizeRatio.x)+"px",c=Math.floor(this.size.y*ig.sizeHandler.sizeRatio.y)+"px")
}else g=ig.domHandler.getElementById("#canvas"),g=ig.domHandler.getOffsets(g),l=g.left,n=g.top,ig.sizeHandler.enableStretchToFitOnDesktopFlag?(g=Math.floor(l+this.pos.x*ig.sizeHandler.sizeRatio.x)+"px",n=Math.floor(n+this.pos.y*ig.sizeHandler.sizeRatio.y)+"px",l=Math.floor(this.size.x*ig.sizeHandler.sizeRatio.x)+
"px",c=Math.floor(this.size.y*ig.sizeHandler.sizeRatio.y)+"px"):(g=Math.floor(l+this.pos.x*c)+"px",n=Math.floor(n+this.pos.y*c)+"px",l=Math.floor(this.size.x*c)+"px",c=Math.floor(this.size.y*c)+"px");
ig.domHandler.css(d,{
"float":"left",position:"absolute",left:g,top:n,width:l,height:c,"z-index":3
});
ig.domHandler.addEvent(d,"mousemove",ig.input.mousemove.bind(ig.input),!1);
ig.domHandler.appendChild(f,e);
ig.domHandler.appendChild(d,f);
ig.domHandler.appendToBody(d);
ig.Fullscreen.divs[b]={

};
ig.Fullscreen.divs[b].width=
this.size.x;
ig.Fullscreen.divs[b].height=this.size.y;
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
}for(var f in b)this.sessionData[f]=b[f];
this.saveAll()
},saveAll:function(){
var b=btoa(JSON.stringify(this.sessionData)),b=LZString.compressToUTF16(b);
this.storage.set(this.storageName,
b)
},load:function(b){
var c=this.storage.get(this.storageName);
try{
var d=LZString.decompressFromUTF16(c),d=JSON.parse(atob(d))
}catch(f){
d=this.initData()
}this.sessionData[b]=d[b]
},save:function(b,c){
var d=this.storage.get(this.storageName);
try{
var f=LZString.decompressFromUTF16(d),f=JSON.parse(atob(f))
}catch(e){
f=this.initData()
}d=f;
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
var c,d,f;
f=4022871197;
b=b.toString();
for(d=0;
d<b.length;
d++)f+=b.charCodeAt(d),c=0.02519603282416938*f,f=c>>>0,c-=f,c*=f,f=c>>>0,c-=f,f+=4294967296*c;
return 2.3283064365386963E-10*(f>>>0)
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
},angleBetween:function(b,c,d,f){
return Math.atan2(f-c,d-b)
},angleBetweenPoints:function(b,c){
return this.angleBetween(b.x,b.y,c.x,c.y)
},distance:function(b,c,d,f){
b-=d;
c-=f;
return Math.sqrt(b*b+c*c)
},rectContains:function(b,c,d){
return 0>=b.width||0>=b.height?!1:c>=
b.x&&c<b.right&&d>=b.y&&d<b.bottom
},rectIntersects:function(b,c){
return 0>=b.width||0>=b.height||0>=c.width||0>=c.height?!1:!(b.right<c.x||b.bottom<c.y||b.x>c.right||b.y>c.bottom)
},polygonContains:function(b,c,d){
for(var f=!1,e=-1,g=b.points.length-1;
++e<b.points.length;
g=e){
var l=b.points[e].x,n=b.points[e].y,j=b.points[g].x,g=b.points[g].y;
if((n<=d&&d<g||g<=d&&d<n)&&c<(j-l)*(d-n)/(g-n)+l)f=!f
}return f
},circleContains:function(b,c,d){
return 0<b.radius&&c>=b.left&&c<=b.right&&d>=b.top&&d<=b.bottom?
(b.x-c)*(b.x-c)+(b.y-d)*(b.y-d)<=b.radius*b.radius:!1
},catmullRom:function(b,c,d,f,e){
b=0.5*(d-b);
f=0.5*(f-c);
var g=e*e;
return(2*c-2*d+b+f)*e*g+(-3*c+3*d-2*b-f)*g+b*e+c
},catmullRomInterpolation:function(b,c){
var d=b.length-1,f=d*c,e=Math.floor(f);
return b[0]===b[d]?(0>c&&(e=Math.floor(f=d*(1+c))),this.catmullRom(b[(e-1+d)%d],b[e],b[(e+1)%d],b[(e+2)%d],f-e)):0>c?b[0]-(this.catmullRom(b[0],b[0],b[1],b[1],-f)-b[0]):1<c?b[d]-(this.catmullRom(b[d],b[d],b[d-1],b[d-1],f-d)-b[d]):this.catmullRom(b[e?e-1:
0],b[e],b[d<e+1?d:e+1],b[d<e+2?d:e+2],f-e)
},factorial:function(b){
if(0===b)return 1;
for(var c=b;
--b;
)c*=b;
return c
},bernstein:function(b,c){
return this.factorial(b)/this.factorial(c)/this.factorial(b-c)
},bezierInterpolation:function(b,c){
for(var d=0,f=b.length-1,e=0;
e<=f;
e++)d+=Math.pow(1-c,f-e)*Math.pow(c,e)*b[e]*this.bernstein(f,e);
return d
},linear:function(b,c,d){
return(c-b)*d+b
},linearInterpolation:function(b,c){
var d=b.length-1,f=d*c,e=Math.floor(f);
return 0>c?this.linear(b[0],b[1],f):1<c?this.linear(b[d],
b[d-1],d-f):this.linear(b[e],b[e+1>d?d:e+1],f-e)
}
})
});
ig.baked=!0;

ig.module("plugins.addon.custom-debug").defines(function(){
ig.CustomDebug=ig.Class.extend({
init:function(){

},rect:function(b,c,d){
var f=ig.system.context;
f.save();
f.globalAlpha=d;
f.fillStyle=c;
f.fillRect(b.x,b.y,b.width,b.height);
f.restore()
},circle:function(b,c,d){
var f=ig.system.context;
f.save();
f.globalAlpha=d;
f.beginPath();
f.arc(b.x,b.y,b.radius,0,2*Math.PI,!1);
f.fillStyle=c;
f.fill();
f.restore()
},polygon:function(b,c,d){
if(b.points&&0!=b.points.length){
var f=ig.system.context;
f.save();
f.globalAlpha=
d;
f.fillStyle=c;
f.beginPath();
c=b.points[0];
f.moveTo(c.x,c.y);
b=b.points;
for(d=1;
d<b.length;
d++)c=b[d],f.lineTo(c.x,c.y);
f.closePath();
f.fill();
f.restore()
}
},satPolygon:function(b,c,d){
var f=ig.system.context;
f.save();
f.globalAlpha=d;
f.fillStyle=c;
f.beginPath();
c=b.pointList[0];
f.moveTo(c.x,c.y);
b=b.pointList;
for(d=1;
d<b.length;
d++)c=b[d],f.lineTo(c.x,c.y);
f.closePath();
f.fill();
f.restore()
},satCircle:function(b,c,d){
var f=ig.system.context;
f.save();
f.globalAlpha=d;
f.beginPath();
f.arc(b.center.x,
b.center.y,b.radius,0,2*Math.PI,!1);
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
events:[],add:function(b,c,d,f){
b={
curTime:0,duration:b,
callFunction:c,bindObject:null,isLooping:f?f:!1,timer:new ig.Timer,loopCount:0,isPaused:!1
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
rectangle:function(b,c,d,f){
var e={
x:0,y:0,width:0,height:0,right:0,bottom:0,halfWidth:0,halfHeight:0
};
e.x=b;
e.y=c;
e.width=d;
e.height=f;
e.right=b+d;
e.bottom=c+f;
e.halfWidth=0.5*d;
e.halfHeight=0.5*f;
e.centerX=e.x+e.halfWidth;
e.centerY=e.y+e.halfHeight;
return e
},circle:function(b,c,d){
var f={
x:0,y:0,diameter:0,radius:0,right:0,left:0,top:0,bottom:0
};
f.x=b;
f.y=c;
f.diameter=d;
f.radius=0.5*d;
f.left=b-f.radius;
f.right=b+
f.radius;
f.top=c-f.radius;
f.bottom=c+f.radius;
return f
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
var f=b.x;
b=b.y;

var e=d.x,g=d.y;
d=ig.game.math.distance(f,b,e,g);
e=ig.game.math.angleBetween(f,b,e,g);
g={
x:0,y:0
};
g.x=f+d*Math.cos(c+e);
g.y=b+d*Math.sin(c+e);
return g
};
ig.World.getBounds=function(b){
for(var c=b[0],d=c.x,f=c.x,e=c.y,c=c.y,g=0;
g<b.length;
g++){
var l=b[g];
l.x<d&&(d=l.x);
l.x>f&&(f=l.x);
l.y<e&&(e=l.y);
l.y>c&&(c=l.y)
}return ig.game.geom.rectangle(d,e,f-d,c-e)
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
var f=jsonCache[d];
f.meta.image==b&&(c=f)
}return c
}
});
ig.baked=!0;

ig.module("plugins.addon.call-asset").defines(function(){
ig.CallAsset={

};
ig.CallAsset.checkJson=function(b){
var c=[],d;
for(d in jsonCache)for(var f=jsonCache[d],e=0;
e<f.frames.length;
e++)if(f.frames[e].filename==b){
c.push(d);
c.push(b);
break
}return c
};
ig.CallAsset.addImage=function(b,c,d,f,e){
var g="";
if(1<d.split(".").length)g=d;
else if(g=imgCache[d])g=g.path.img;
else throw"Image is not found "+d;
f=f?f:{

};
e=e?e:"ig.AddImage";
"string"==typeof e&&(e=stringToFunction(e));
return new e(b,c,g,f)
};
ig.CallAsset.addFrameImage=
function(b,c,d,f,e){
var g=ig.CallAsset.checkJson(d);
if(2>g.length)throw"not a frame in image",d;
if(b=ig.CallAsset.addImage(b,c,g[0],f,e))b.frameName=d,b.setFrame(),b.setProperty();
return b
};
ig.CallAsset.addSprite=function(b,c,d,f,e){
var g="";
if(1<d.split(".").length)g=d;
else if(g=imgCache[d])g=g.path.img;
else throw"Image is not found";
f=f?f:{

};
e=e?e:EntitySprite;
b=ig.game.spawnEntity(e,b,c,f);
b.setProperties(g);
return b
};
ig.CallAsset.addFrame=function(b,c,d,f,e){
var g=ig.CallAsset.checkJson(d);
if(2>
g.length)throw"not a frame in image",d;
if(b=ig.CallAsset.addSprite(b,c,g[0],f,e))b.frameName=d,b.setFrame(),b.setProperty();
return b
};
ig.CallAsset.addSpriter=function(b,c,d,f,e){
if(d=SpriterScml.cache[imgCache[d].path.scml])return f=f?f:{

},e=e?e:EntitySpriterGroup,f.scml=d,ig.game.addGroup(b,c,f,e)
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
},inputEnabled:!1,frameName:"",alpha:1,currentPlay:"idle",angle:0,_angle:0,rotation:0,_rotation:0,exists:!0,alive:!0,data:null,image:null,loaded:!1,width:0,height:0,init:function(b){
this.path=b;
if(b=ig.Image.cache[b])this.image=b,this.data=this.image.data,this.loaded=!0
},ghostMode:function(){
this.alive=!1;
for(var b=0;
b<this.children.length;
b++)this.children[b].alive=!1
},revive:function(){
this.alive=!0;
for(var b=0;
b<
this.children.length;
b++)this.children[b].alive=!0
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
},draw:function(b,c,d,f,e,g){
this.loaded&&this.visible&&(d=d?d:0,f=f?f:0,e=e?e:this.width,g=g?g:this.height,ig.system.context.save(),ig.system.context.drawImage(this.data,d,f,e,g,ig.system.getDrawPos(b),ig.system.getDrawPos(c),e,g),ig.system.context.restore(),
ig.Image.drawCount++)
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
}if(b)this.sourceX=b.frame.x,this.sourceY=b.frame.y,this.width=b.frame.w,this.height=b.frame.h,this.size.x=b.frame.w,this.size.y=b.frame.h,this.fullSize.x=this.size.x,this.fullSize.y=this.size.y,this.drawSize.x=this.size.x,
this.drawSize.y=this.size.y,this.curFrameData=d;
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
init:function(b,c,d,f){
this.parent(d,f);
this.x=b;
this.y=c
},draw:function(){
1>this.size.x||1>this.size.y?(this.checkProperties(),this.setFrame(),this.spriteParent.width=this.width,this.spriteParent.height=this.height,this.spriteParent.size.x=this.width,this.spriteParent.size.y=this.height):1>this.drawSize.x||1>this.drawSize.y||this.parent(this.x,this.y,this.sourceX,
this.sourceY,this.drawSize.x,this.drawSize.y)
}
});
ig.SpriteAnimation=ig.Class.extend({
timer:null,sequence:[],frame:0,tile:0,loopCount:0,init:function(b,c,d,f,e){
this.spriteParent=e;
this.sheet=b;
this.pivot={
x:b.width/2,y:b.height/2
};
this.timer=new ig.Timer;
this.frameTime=c;
this.sequence=d;
this.stop=!!f;
this.tile=this.sequence[0];
this.setFrame();
this.onComplete=new ig.AddSignal(e);
this.onLoop=new ig.AddSignal(e);
this.onEnterFrame=new ig.AddSignal(e);
this.onStart=new ig.AddSignal(e);
this.isStarting=this.isLooping=
this.isComplete=!1;
this.prevFrame=this.frame;
this.isPaused=!1
},setFrame:function(){
this.sheet.frameName=this.tile;
this.sheet.setFrame();
this.sheet.frameName==this.tile&&(this.spriteParent.frameName=this.tile,this.spriteParent._frameName=this.spriteParent.frameName,this.spriteParent.width=this.sheet.width,this.spriteParent.height=this.sheet.height,this.spriteParent.setScale(this.spriteParent.scale.x,this.spriteParent.scale.y))
},rewind:function(){
this.timer.set();
this.frame=this.loopCount=0;
this.tile=
this.sequence[0];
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
ig.GenerateFrameNames=function(b,c,d,f,e){
void 0===f&&(f="");
var g=[],l="";
if(c<d)for(;
c<=d;
c++){
l="";
if("number"===typeof e){
var n=c.toString();
if(n.length<e)for(var j=e-n.length,p=0;
p<j;
p++)l+="0";
l+=n
}else l=c.toString();
l=b+l+f;
g.push(l)
}else for(;
c>=d;
c--){
if("number"===typeof e){
n=c.toString();
if(n.length<e){
j=e-n.length;
for(p=0;
p<j;
p++)l+="0"
}l+=n
}else l=c.toString();
l=b+l+f;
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
name:"Entity",exists:!0,alive:!0,visible:!0,_visible:!0,zIndex:-1,x:0,y:0,canvasPos:{
x:0,y:0
},setPosition:function(b,c){
this.x=b?b:this.x;
this.y=c?c:this.x
},children:[],groupParent:null,
anchor:{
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
},gravityFactor:0,forseenVisible:!1,
init:function(b,c,d){
this.parent(b,c,d);
this.position=new EntityPos(this)
},setProperty:function(){

},setRotation:function(b){
this._rotation=b;
this.angle=this.rotation.toDeg()
},setAngle:function(b){
this._angle=b;
this.rotation=this.angle.toRad()
},getBounds:function(b,c,d,f){
for(var e=0;
e<this.children.length;
e++){
var g=this.children[e];
g&&g.exists&&g.getBounds&&(g=g.getBounds(),null==b?b=g.x:g.x<b&&(b=g.x),null==c?c=g.right:g.right>c&&(c=g.right),null==d?d=g.y:g.y<d&&(d=g.y),null==f?f=g.bottom:g.bottom>
f&&(f=g.bottom))
}return ig.game.geom.rectangle(b,d,c-b,f-d)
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
},
ghostMode:function(){
this.alive=!1;
for(var b=0;
b<this.children.length;
b++)this.children[b].alive=!1
},revive:function(){
this.alive=!0;
for(var b=0;
b<this.children.length;
b++)this.children[b].alive=!0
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
},kill:function(){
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
init:function(b,c,d,f,e){
this.parent(b,c,d,f);
this.onComplete=new ig.AddSignal(e);
this.onLoop=new ig.AddSignal(e);
this.onEnterFrame=new ig.AddSignal(e);

this.onStart=new ig.AddSignal(e);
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
this.size.y=this.height;
this.update()
},addAnim:function(b,c,d,f){
if(!this.animSheet)throw"No animSheet to add the animation "+b+" to.";
c=new ig.SpriteAnimation(this.animSheet,
c,d,f,this);
return this.anims[b]=c
},playAnim:function(b){
var c=this.anims[b];
c&&(this.currentPlay=b,this.currentAnim=c,this.currentAnim.rewind())
},stopAnim:function(){
a&&(this.currentPlay="",this.currentAnim=null,a.rewind())
},addChild:function(b){
b.groupParent=this;
this.children.push(b);
ig.game.checkZIndexGroups();
b.setProperty&&b.setProperty()
},removeChild:function(b){
var c=this.children.indexOf(b);
this.children.splice(c,1);
b.zIndex=-1;
b.groupParent=null;
ig.game.checkZIndexGroups()
},setScale:function(b,
c){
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
var d=ig.World.parentPos(this,
b[c].x,b[c].y);
b[c]={
x:d.x,y:d.y
}
}b=ig.World.getBounds(b);
this.pos.x=b.x;
this.pos.y=b.y;
this.size.x=b.width;
this.size.y=b.height;
b=this.lastScale.y;
c=this.scale.y;
if(this.scale.x!=this.lastScale.x||c!=b)this.scale.x=parseFloat(this.scale.x.toFixed(3)),this.scale.y=parseFloat(this.scale.y.toFixed(3)),this.setScale(this.scale.x,this.scale.y);
(this.position.x!=this.x||this.position.y!=this.y)&&this.position.setTo(this.x,this.y);
this.angle!=this._angle&&this.setAngle(this.angle);
this.rotation!=this._rotation&&
this.setRotation(this.rotation)
},update:function(){
this.exists&&!(0>this.zIndex)&&(this._frameName!=this.frameName&&this.setFrame(),this.setProperty(),this.parent(),this.updateChildren(),this.isClicked&&(ig.input.state("click")||this.released()))
},setFrame:function(){
this.animSheet.frameName=this.frameName;
this.animSheet.setFrame();
this.animSheet.frameName==this.frameName&&(this._frameName=this.frameName,this.width=this.animSheet.width,this.height=this.animSheet.height)
},draw:function(){
if(this.exists&&
!(ig.game.addOnReady&&0>this.zIndex)&&this.visible){
var b=this.groupParent?ig.game.parentPos(this.groupParent):{
x:0,y:0
},c=b.x+this.x,b=b.y+this.y,d=1,f=1;
0>this.scale.x&&(d=-1);
0>this.scale.y&&(f=-1);
var e=ig.system.context;
e.save();
1!=this.alpha&&(ig.system.context.globalAlpha=this.alpha);
e.translate(ig.system.getDrawPos(c),ig.system.getDrawPos(b));
e.rotate(this.rotation);
e.scale(this._scale.x,this._scale.y);
if(0>d||0>f)e.save(),e.scale(d,f);
e.translate(ig.system.getDrawPos(-c),ig.system.getDrawPos(-b));

this.drawImage();
this.drawChildren();
(0>d||0>f)&&e.restore();
1!=this.alpha&&(ig.system.context.globalAlpha=this.alpha);
e.restore()
}
},drawImage:function(){
var b=this.groupParent?ig.game.parentPos(this.groupParent):{
x:0,y:0
},c=b.y,d=this.height;
targetX=this.x+b.x-this.width*this.anchor.x;
targetY=this.y+c-d*this.anchor.y;
b=ig.system.context;
b.save();
b.translate(ig.system.getDrawPos(targetX),ig.system.getDrawPos(targetY));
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
b.setProperty&&b.setProperty();
this.setLength()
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
this.pos.x=b.x;
this.pos.y=c;
b=this.lastScale.y;
c=this.scale.y;
if(this.scale.x!=this.lastScale.x||c!=b)this.scale.x=parseFloat(this.scale.x.toFixed(2)),this.scale.y=parseFloat(this.scale.y.toFixed(2)),this.setScale(this.scale.x,this.scale.y);
(this.position.x!=this.x||this.position.y!=this.y)&&this.position.setTo(this.x,this.y);
this.angle!=this._angle&&
this.setAngle(this.angle);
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
for(var b=[];
b.length<this.children.length;
){
for(var c=null,d=0;
d<this.children.length;
d++){
var f=this.children[d];
if(!(0<=b.indexOf(f)))if(c){
var e=
f.getBounds(),e=e.y+e.height,g=c.getBounds();
e<g.y+g.height&&(c=f)
}else c=f
}b.push(c)
}this.children=[];
for(d=0;
d<b.length;
d++)f=b[d],this.children.push(f);
ig.game.checkZIndexGroups();
this.setLength()
},update:function(){
this.exists&&!(ig.game.addOnReady&&0>this.zIndex)&&(this.sorting(),this.updateChildren(),this.setLength(),this.setProperty())
},draw:function(){
if(this.exists&&!(ig.game.addOnReady&&0>this.zIndex)&&this.visible){
var b=this.groupParent?ig.game.parentPos(this.groupParent):{
x:0,y:0
},c=
b.x+this.x,b=b.y+this.y,d=1,f=1;
0>this.scale.x&&(d=-1);
0>this.scale.y&&(f=-1);
var e=ig.system.context;
e.save();
1!=this.alpha&&(ig.system.context.globalAlpha=this.alpha);
e.translate(ig.system.getDrawPos(c),ig.system.getDrawPos(b));
e.rotate(this.rotation);
e.scale(this._scale.x,this._scale.y);
if(0>d||0>f)e.save(),e.scale(d,f);
e.translate(ig.system.getDrawPos(-c),ig.system.getDrawPos(-b));
this.drawChildren();
(0>d||0>f)&&e.restore();
1!=this.alpha&&(ig.system.context.globalAlpha=1);
e.restore()
}
}
})
});

ig.baked=!0;

ig.module("plugins.addon.add-image").requires("plugins.addon.raw-image").defines(function(){
ig.AddImage=ig.RawImage.extend({
name:"Image",sourceX:0,sourceY:0,spriteData:null,isReady:!1,init:function(b,c,d,f){
this.parent(d,f);
this.x=b;
this.y=c;
this.oriData=this.data
},addChild:function(b){
b.groupParent=this;
this.children.push(b);
ig.game.checkZIndexGroups()
},removeChild:function(b){
var c=this.children.indexOf(b);
this.children.splice(c,1);
b.zIndex=-1;
b.groupParent=null;
ig.game.checkZIndexGroups()
},setProperty:function(){
var b=
this.setLength(),c=b.x,b=b.y,d=-(c*this.anchor.x),f=-(b*this.anchor.y);
this.groupParent&&ig.World.parentPos(this.groupParent,this.x,this.y);
b=ig.game.geom.rectangle(d,f,c,b);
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
this.pos.x=c.x;
this.pos.y=c.y;
this.size.x=c.width;
this.size.y=c.height;
c=this.lastScale.y;
b=this.scale.y;
(this.scale.x!=this.lastScale.x||
b!=c)&&this.setScale(this.scale.x,this.scale.y);
this.angle!=this._angle&&this.setAngle(this.angle);
this.rotation!=this._rotation&&this.setRotation(this.rotation)
},setLength:function(){
var b={
x:this.size.x,y:this.size.y
};
this.curFrameData?(b.x=this.curFrameData.frame.w,b.y=this.curFrameData.frame.h):0>=this.frameName.length&&(b.x=this.width,b.y=this.height);
return b
},setAngle:function(b){
this._angle=b;
this.rotation=this.angle.toRad()
},setRotation:function(b){
this._rotation=b;
this.angle=this.rotation.toDeg()
},
getBounds:function(){
return ig.game.geom.rectangle(this.pos.x,this.pos.y,this.size.x,this.size.y)
},updateChildren:function(){
for(var b=0;
b<this.children.length;
b++){
var c=this.children[b];
c&&c.exists&&c.alive&&c.update&&c.update()
}
},drawChildren:function(){
for(var b=0;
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
},draw:function(){
if(this.exists&&this.visible)if(1>this.size.x||1>this.size.y)this.checkProperties(),this.setFrame();
else if(!(1>this.drawSize.x||1>this.drawSize.y)){
var b=this.groupParent?ig.game.parentPos(this.groupParent):{
x:0,y:0
},
c=b.x+this.x,b=b.y+this.y,d=this.sourceX,f=this.sourceY,e=this.drawSize.x,g=this.drawSize.y,l=1,n=1;
0>this.scale.x&&(l=-1);
0>this.scale.y&&(n=-1);
this.rotation.toDeg();
var j=this.size.x,p=this.size.y;
this.curFrameData?(j=this.curFrameData.frame.w,p=this.curFrameData.frame.h):0>=this.frameName.length&&(j=this.width,p=this.height);
var j=j*this.anchor.x,p=p*this.anchor.y,q=ig.system.context;
q.save();
1!=this.alpha&&(q.globalAlpha=this.alpha);
q.translate(ig.system.getDrawPos(c),ig.system.getDrawPos(b));

q.rotate(this.rotation);
q.scale(this._scale.x,this._scale.y);
if(0>l||0>n)q.save(),q.scale(l,n);
q.translate(ig.system.getDrawPos(-c),ig.system.getDrawPos(-b));
q.translate(ig.system.getDrawPos(c-j),ig.system.getDrawPos(b-p));
this.parent(0,0,d,f,e,g,!1,!1);
q.translate(ig.system.getDrawPos(-c+j),ig.system.getDrawPos(-b+p));
this.drawChildren();
(0>l||0>n)&&q.restore();
1!=this.alpha&&(q.globalAlpha=1);
ig.system.context.restore()
}
}
})
});
ig.baked=!0;

ig.module("game.entities.addon.custom-text").requires("game.entities.addon.custom-entity","plugins.addon.add-signal").defines(function(){
EntityCustomText=EntityCustomEntity.extend({
name:"Text",fontType:"",fontSize:12,lineSpacing:0,fill:"#ffffff",wordWrap:!1,wordWrapWidth:0,stroke:"black",strokeThickness:0,lines:[],fontWeight:"normal",textAnchor:{
x:0,y:0
},exists:!0,showText:"",align:"left",style:{
enableShadow:!1,shadowOffsetX:0,shadowOffsetY:0,shadowColor:"black",shadowBlur:0,shadowStroke:!1,shadowFill:!1
},
curveEnabled:!1,curveData:{
points:{
x:[0,0],y:[0,0]
},distance:1,pathPos:[],typeCurve:1,radians:0,radius:0
},textReady:!1,setCurveData:function(b,c){
this.curveData.radians=b;
this.curveData.radius=c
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
this.updateText();
this.curveData.points.x=[]
},setShadow:function(b,c,d,f,e,g){
void 0===
b&&(b=0);
void 0===c&&(c=0);
void 0===d&&(d="rgba(0, 0, 0, 1)");
void 0===f&&(f=0);
void 0===e&&(e=!0);
void 0===g&&(g=!0);
this.style.shadowOffsetX=b;
this.style.shadowOffsetY=c;
this.style.shadowColor=d;
this.style.shadowBlur=f;
this.style.shadowStroke=e;
this.style.shadowFill=g;
this.style.enableShadow=!0;
return this
},checkLines:function(){
var b="";
try{
var c=this.showText,d=c.split("\n")
}catch(f){
throw"text not detected";

}c=this.showText;
d=c.split("\n");
if(this.wordWrap){
var c=ig.system.context,e=this.fontWeight+
" "+this.fontSize+"px "+this.fontType;
c.save();
c.font=e;
0<this.strokeThickness&&(c.strokeStyle=this.stroke,c.lineWidth=this.strokeThickness);
for(e=0;
e<d.length;
e++){
for(var g=d[e].split(" "),l=0,n=0;
n<g.length;
n++){
var j=g[n],p=" ";
n==g.length-1&&(p="");
j+=p;
p=c.measureText(j).width;
l+=p;
l>=this.wordWrapWidth&&(j="\n"+j,l=p);
b+=j
}e<d.length-1&&(b+="\n")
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
case "center":this.textAnchor.x=0.5;
break;
case "left":this.textAnchor.x=0
}this.getDimension()
},getDimension:function(){
var b=ig.system.context,c=this.fontWeight+" "+this.fontSize+"px "+this.fontType;
b.save();
b.font=c;
for(var c=null,d=0,f=0;
f<this.lines.length;
f++){
for(var e=this.lines[f],g=0,l=0;
l<e.length;
l++)var n=b.measureText(e[l]).width,g=g+n;
c?g>c&&(c=g):c=g;
d+=this.fontSize+this.lineSpacing
}this.width=c;
this.height=
d;
b.restore()
},setLength:function(){
var b=this._scale.x*this.width,c=this._scale.y*this.height,b=this.groupParent?ig.World.getGlobalDimension(this.groupParent,b,c):{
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
},
setProperty:function(){
var b=this.width,c=this.height,d=-(b*this.anchor.x),f=-(c*this.anchor.y);
0>this.scale.x&&(d=-((1-this.anchor.x)*b));
0>this.scale.y&&(f=-((1-this.anchor.y)*c));
c=ig.game.geom.rectangle(d,f,b,c);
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
this.pos.x=b.x;
this.pos.y=b.y;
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
ig.game.checkZIndexGroups()
},removeChild:function(b){
var c=
this.children.indexOf(b);
this.children.splice(c,1);
b.zIndex=-1;
b.groupParent=null;
ig.game.checkZIndexGroups()
},checkPointer:function(){
if(this.inputEnabled){
var b=ig.game.geom.rectangle(this.pos.x,this.pos.y,this.size.x,this.size.y),c=ig.game.pointer.pos;
c.x>=b.x&&c.x<=b.right&&c.y>=b.y&&c.y<=b.bottom&&ig.game.pointer.check(this)
}
},setCurvePath:function(b,c){
var d=this.pos.x,d=[d,d+this.size.x/2,d+this.size.x],f=[c,c-this.curveData.radius,c],e=1/this.size.x,g="linear";
switch(this.curveData.typeCurve){
case 1:g=
"linearInterpolation";
break;
case 2:g="bezierInterpolation";
break;
case 3:g="catmullRomInterpolation"
}for(var l=[],n=0,j=0;
1>=j;
j+=e){
var p=ig.game.math[g](d,j),q=ig.game.math[g](f,j),r=l.length;
if(0<r){
var r=l[r-1],s=ig.game.math.distance(r.x,r.y,p,q),n=n+s,s=ig.game.math.angleBetween(r.x,r.y,p,q);
r.angle=s
}l.push({
x:p,y:q,angle:0
})
}for(j=0;
j<d.length;
j++);
return{
paths:l,totDist:n
}
},update:function(){
this.exists&&(!ig.game||!(ig.game.addOnReady&&0>this.zIndex))&&(this.sorting(),this.updateText(),this.setProperty(),
this.updateChildren(),this.checkPointer(),this.isClicked&&(ig.input.state("click")||this.released()))
},draw:function(){
if(this.exists&&(!ig.game||!(ig.game.addOnReady&&0>this.zIndex))&&this.visible){
var b=this.groupParent?ig.game.parentPos(this.groupParent):{
x:0,y:0
},c=b.x+this.x,d=b.y+this.y,b=c-(this.width*this.anchor.x-this.width*this.textAnchor.x),f=d-this.height*this.anchor.y,e=1,g=1;
0>this.scale.x&&(e=-1);
0>this.scale.y&&(g=-1);
var l=ig.system.context,n=this.fontWeight+" "+this.fontSize+"px "+
this.fontType;
l.save();
1!=this.alpha&&(ig.system.context.globalAlpha=this.alpha);
l.translate(ig.system.getDrawPos(c),ig.system.getDrawPos(d));
l.rotate(this.rotation);
l.scale(this._scale.x,this._scale.y);
if(0>e||0>g)l.save(),l.scale(e,g);
l.translate(ig.system.getDrawPos(-c),ig.system.getDrawPos(-d));
l.fillStyle=this.fill;
l.textBaseline="alphabetic";
l.font=n;
l.textAlign=this.align;
this.style.enableShadow&&(l.shadowOffsetX=this.style.shadowOffsetX,l.shadowOffsetY=this.style.shadowOffsetY,l.shadowColor=
this.style.shadowColor,l.shadowBlur=this.style.shadowBlur);
for(c=0;
c<this.lines.length;
c++)d=this.lines[c],n=this.fontSize+this.lineSpacing,n=f+0.8*n+c*n,l.fillText(d,b,n),0<this.strokeThickness&&(l.strokeStyle=this.stroke,l.lineWidth=this.strokeThickness,l.strokeText(d,b,n));
this.drawChildren();
(0>e||0>g)&&l.restore();
1!=this.alpha&&(ig.system.context.globalAlpha=1);
ig.system.context.restore()
}
},rotateChar:function(b,c,d){
var f=ig.system.context;
f.save();
f.translate(ig.system.getDrawPos(b.x),ig.system.getDrawPos(b.y));

f.rotate(d);
f.translate(ig.system.getDrawPos(-b.x),ig.system.getDrawPos(-b.y));
f.fillText(c,b.x,b.y);
f.restore()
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

ig.module("game.entities.objects.click-btn").requires("game.entities.addon.sprite").defines(function(){
EntityClickBtn=EntitySprite.extend({
name:"click-btn",btnType:1,clickableLayer:null,setProperties:function(b){
this.parent(b);
this.onStartClick=new ig.AddSignal(this);
this.onGoing=!1;
this.inputEnabled=!0;
this.anchor.setTo(0.5)
},changePage:function(b){
ig.game.changePage(b)
},moreGames:function(){
this.setProperty();
this.div_layer_name=this.name="more-games";
_SETTINGS.MoreGames.Enabled?(_SETTINGS.MoreGames.Link&&
(this.link=_SETTINGS.MoreGames.Link),_SETTINGS.MoreGames.NewWindow&&(this.newWindow=_SETTINGS.MoreGames.NewWindow),this.clickableLayer=new ClickableDivLayer(this)):this.kill()
},show:function(){
if(this.exists&&"more-games"==this.name){
var b=ig.domHandler.getElementById("#"+this.div_layer_name);
ig.domHandler.show(b)
}
},hide:function(){
if(this.exists&&"more-games"==this.name){
var b=ig.domHandler.getElementById("#"+this.div_layer_name);
ig.domHandler.hide(b)
}
},tweenClick:function(){
csound.sfxPlay("click");

var b=0.9*this.scale.x,c=0.9*this.scale.y;
(new Tweener(this.scale)).to({
x:b,y:c
},0.065).easing(ig.Tweener.Easing.Bounce.EaseInOut).repeat(1).yoyo(!0).onComplete(function(){
this.onGoing=!1;
this.onClick.dispatch();
this.released()
}.bind(this)).start()
},checkArea:function(){

},clicked:function(){
if((!ig.game.transition||!ig.game.transition.isClosed)&&!this.isClicked&&!this.onGoing)this.onGoing=this.isClicked=!0,this.tweenClick(),this.onStartClick.dispatch()
},released:function(){
this.isClicked&&!this.onGoing&&
(this.isClicked=!1,this.onRelease.dispatch())
},update:function(){
this.parent();
this.clickableLayer&&(this.clickableLayer.size=new Vector2(this.size.x,this.size.y),this.clickableLayer.update(this.pos.x,this.pos.y))
},draw:function(){
this.parent()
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
this.showTitle=ig.game.addText(0,this.bg.y-0.42*this.bg.size.y,_STRINGS.Game.settings,30,fonts.font1);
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
var b=ig.game.addText(-1,0,_STRINGS.Buttons.ok,35,fonts.font1);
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
var f=ig.game.sessionData.sfxVol*this.sfxBarBg.size.x;
f<b?f=b:f>c&&(f=c);
this.bgmSlider.x=d;
this.sfxSlider.x=f;
this.bgmBar.size.x=d;
this.sfxBar.size.x=f
}
})
});
ig.baked=!0;

ig.module("plugins.addon.game-data").defines(function(){
ig.GameData={
storyId:0,sceneNo:2,sceneId:0,defName:"Harlow",defLastName:"Eeves",totalChapters:4,startStarPos:{
x:442,y:215
},endStarPos:{
x:100,y:265
},sceneWithShootingStar:175,whiteScreenMode:[[{
sceneNo:180,timer:0.8,color:"white"
}],[{
sceneNo:48,timer:0.8,color:"white"
}]],unlockAll:!0,openAllStage:function(){

},jumpToStage:function(b){
for(var c=_STORIES[ig.GameData.storyId].data,d=0;
d<c.length;
d++)if(c[d].no==b){
ig.GameData.sceneNo=d;
break
}ig.game.changePage(LevelVn)
}
}
});

ig.baked=!0;

ig.module("plugins.addon.transition").defines(function(){
ig.Transition=ig.Class.extend({
name:"Transition",isClosed:!1,isRunning:!1,tweenTime:0.3,init:function(){

},create:function(){
this.alpha=1;
this.group=[];
this.isClosed=!0
},addSprite:function(b,c,d,f,e){
b=new EntitySprite(b,c,e);
b.setProperties(d,f);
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
},update:function(){
for(var b=
0;
b<this.group.length;
b++)this.group[b].update()
},draw:function(){
for(var b=0;
b<this.group.length;
b++)this.group[b].draw();
b=ig.game.geom.rectangle(0,0,ig.system.width,ig.system.height);
ig.game.geomDebug.rect(b,"black",this.alpha)
},close:function(b){
!this.isRunning&&!this.isClosed&&(curState().curtainBg&&(curState().curtainBg.visible=!0),this.isRunning=!0,this.stateIdx=b,(new Tweener(this)).to({
alpha:1
},this.tweenTime).onComplete(function(){
this.isRunning=!1;
this.isClosed=!0;
ig.game.director.loadLevel(this.stateIdx)
}.bind(this)).start())
},
open:function(){
!this.isRunning&&this.isClosed&&(this.isRunning=!0,(new Tweener(this)).to({
alpha:0
},this.tweenTime).onComplete(function(){
this.isClosed=this.isRunning=!1;
curState().curtainBg&&(curState().curtainBg.visible=!1)
}.bind(this)).start())
}
})
});
ig.baked=!0;

ig.module("plugins.addon.state-addon").requires("impact.game","plugins.addon.custom-storage","plugins.addon.random-generator","plugins.addon.math-collection","plugins.addon.custom-debug","plugins.addon.time-event","plugins.addon.geometry","plugins.addon.world","plugins.addon.asset-reader","plugins.addon.call-asset","plugins.addon.sprite-animation","game.entities.addon.custom-entity","plugins.addon.custom-image","plugins.addon.raw-image","game.entities.addon.sprite","game.entities.addon.group","plugins.addon.add-image",
"game.entities.addon.custom-text","game.entities.objects.click-btn","game.entities.objects.options","plugins.addon.game-data","plugins.addon.transition").defines(function(){
ig.Game.inject({
groups:[],addOnReady:!1,prepareGame:function(){
this.addOnReady=!1;
this.centerX=ig.system.width/2;
this.centerY=ig.system.height/2;
this.gw=ig.system.width;
this.gh=ig.system.height;
this.rnd=new ig.RandomGenerator([(Date.now()*Math.random()).toString()]);
this.math=new ig.MathCollection;
this.customTime=new ig.CustomTime;

this.transition=new ig.Transition;
this.transition.create();
this.geomDebug=new ig.CustomDebug;
this.geom=new ig.Geometry
},loadLevel:function(b){
for(var c=0;
c<this.entities.length;
c++){
var d=this.entities[c];
d&&"function"===typeof d.kill&&d.kill()
}this.groups=[];
this.parent(b)
},loadLevel:function(b){
for(var c=0;
c<this.entities.length;
c++){
var d=this.entities[c];
d&&"function"===typeof d.kill&&d.kill()
}this.groups=[];
this.parent(b)
},disableBtns:function(){
for(var b=0;
b<ig.game.entities.length;
b++)ig.game.entities[b].inputEnabled=
!1;
_SETTINGS.MoreGames.Enabled&&curState().moreBtn&&curState().moreBtn.exists&&curState().moreBtn.hide()
},updateGroups:function(){
for(var b=0;
b<this.groups.length;
b++)this.groups[b].update()
},drawGroups:function(){
for(var b=0;
b<this.groups.length;
b++)this.groups[b].draw()
},update:function(){
this._levelToLoad&&(this.loadLevel(this._levelToLoad),this._levelToLoad=null);
this.addOnReady?(this.customTime&&this.customTime.update(),this.updateGroups(),this.transition&&this.transition.update()):this.updateEntities();

this.checkEntities();
for(var b=0;
b<this._deferredKill.length;
b++)this._deferredKill[b].erase(),this.entities.erase(this._deferredKill[b]);
this._deferredKill=[];
if(this._doSortEntities||this.autoSort)this.sortEntities(),this._doSortEntities=!1;
for(var c in this.backgroundAnims){
var b=this.backgroundAnims[c],d;
for(d in b)b[d].update()
}
},draw:function(){
this.clearColor&&ig.system.clear(this.clearColor);
this._rscreen.x=ig.system.getDrawPos(this.screen.x)/ig.system.scale;
this._rscreen.y=ig.system.getDrawPos(this.screen.y)/
ig.system.scale;
var b;
for(b=0;
b<this.backgroundMaps.length;
b++){
var c=this.backgroundMaps[b];
if(c.foreground)break;
c.setScreenPos(this.screen.x,this.screen.y);
c.draw()
}this.addOnReady?(this.drawGroups(),this.transition&&this.transition.draw()):this.drawEntities();
for(b;
b<this.backgroundMaps.length;
b++)c=this.backgroundMaps[b],c.setScreenPos(this.screen.x,this.screen.y),c.draw()
},parentPos:function(b){
for(var c={
x:0,y:0
},d=!1;
!d;
)c=this.countPos(b,c),b.groupParent?b=b.groupParent:d=!0;
return c
},countPos:function(b,
c){
c.x+=b.x;
c.y+=b.y;
return c
},checkVisibility:function(b){
var c=!0;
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
for(var c=
0;
c<b.length;
c++){
var d=b[c];
d.zIndex=this.tempZIndex;
this.tempZIndex++;
d.children&&0<d.children.length&&this.checkZIndexChildren(d)
}
},generateFrameNames:function(b,c,d){
d=d?d:[];
for(var f=[];
b<=c;
b++)0<=d.indexOf(b)||f.push(b);
return f
},addGroup:function(b,c,d,f){
f=f?f:EntityGroup;
return ig.game.spawnEntity(f,b,c,d)
},addText:function(b,c,d,f,e,g){
b=ig.game.spawnEntity(EntityCustomText,b,c,g);
b.inputProperty(d,f,e);
return b
},changePage:function(b){
ig.game.disableBtns();
b=isNaN(b)?ig.game.director.levels.indexOf(b):
b;
ig.game.transition.close(b)
},decideHHMMSS:function(b){
b=this.countSec(b);
var c=parseInt(b/3600),d=b-3600*c;
b=parseInt(d/60);
var d=parseInt(d-60*b),f=c+"";
10>c&&(f="0"+c);
c=b+"";
10>b&&(c="0"+b);
b=d+"";
10>d&&(b="0"+d);
return{
h:f,m:c,s:b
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
for(var d=c,c="",f=d.length-1;
0<=f;
f--){
var e=d[f];
0==b%3&&f<d.length-1&&(e+=",",b=0);
c=e+c;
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
var c,d=0.1,f=0.4;
if(0==b)return 0;
if(1==b)return 1;
f||(f=0.3);
!d||1>d?(d=1,c=f/4):c=f/(2*Math.PI)*Math.asin(1/d);
return-(d*Math.pow(2,
10*(b-=1))*Math.sin(2*(b-c)*Math.PI/f))
},EaseOut:function(b){
var c,d=0.1,f=0.4;
if(0==b)return 0;
if(1==b)return 1;
f||(f=0.3);
!d||1>d?(d=1,c=f/4):c=f/(2*Math.PI)*Math.asin(1/d);
return d*Math.pow(2,-10*b)*Math.sin(2*(b-c)*Math.PI/f)+1
},EaseInOut:function(b){
var c,d=0.1,f=0.4;
if(0==b)return 0;
if(1==b)return 1;
f||(f=0.3);
!d||1>d?(d=1,c=f/4):c=f/(2*Math.PI)*Math.asin(1/d);
return 1>(b*=2)?-0.5*d*Math.pow(2,10*(b-=1))*Math.sin(2*(b-c)*Math.PI/f):0.5*d*Math.pow(2,-10*(b-=1))*Math.sin(2*(b-c)*Math.PI/f)+1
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
},_initStart:function(b,c,d,f){
if("object"!==typeof d[b])"undefined"!==typeof c[b]&&(f[b]=d[b]);
else for(var e in d[b])f[b]||(f[b]={

}),"undefined"!==typeof c[b]&&this._initStart(e,c[b],d[b],f[b])
},_initDelta:function(b,c,d,f){
if("object"!==typeof f[b])c[b]=f[b]-d[b];
else for(var e in f[b])c[b]||
(c[b]={

}),this._initDelta(e,c[b],d[b],f[b])
},_propSet:function(b,c,d){
if("object"!==typeof c[b])d[b]=c[b];
else for(var f in c[b])d[b]||(d[b]={

}),this._propSet(f,c[b],d[b])
},_propUpdate:function(b,c,d,f,e){
if("object"!==typeof d[b])c[b]="undefined"!=typeof d[b]?d[b]+f[b]*e:c[b];
else for(var g in d[b])this._propUpdate(g,c[b],d[b],f[b],e)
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
if(!this._isEmptyArray(this._settings.chains))for(var f=0;
f<this._settings.chains.length;
f++)this._settings.chains[f].start();
ig.Tweener.removeTween(this)
}else if(this._settings.loop===ig.Tweener.Loop.Revert){
for(var e in this._objStart)this._propSet(e,this._objStart,this._obj);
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
for(f in this._objEnd)this._initDelta(f,this._objDelta,this._obj,this._objEnd);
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
return this
},onStart:function(b){
this._settings.onStart=b;
return this
},onUpdate:function(b){
this._settings.onUpdate=b;
return this
},onPause:function(b){
this._settings.onPause=b;
return this
},
onResume:function(b){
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
this._settings.chains=[];
return this
}
})
});

ig.baked=!0;

ig.module("plugins.data.color-rgb").defines(function(){
ColorRGB=function(b,c,d,f){
this.r=b||0;
this.g=c||0;
this.b=d||0;
this.a=f||0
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
},createClickableOutboundLayer:function(b,c,d,f){
var e=ig.$new("div");
e.id=b;
document.body.appendChild(e);
e=$("#"+e.id);
e.css("float","left");
e.css("position","absolute");
if(ig.ua.mobile){
var g=window.innerHeight/mobileHeight,l=window.innerWidth/
mobileWidth;
e.css("left",this.pos.x*l);
e.css("top",this.pos.y*g);
e.css("width",this.size.x*l);
e.css("height",this.size.y*g)
}else g=w/2-destW/2,l=h/2-destH/2,console.log(g,l),e.css("left",g+this.pos.x*multiplier),e.css("top",l+this.pos.y*multiplier),e.css("width",this.size.x*multiplier),e.css("height",this.size.y*multiplier);
f?e.html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):e.html("<a href='"+c+"'><img style='width:100%;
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
var c="more-games",d="www.google.com",f=!1;
b.div_layer_name&&(c=b.div_layer_name);
b.link&&(d=b.link);
b.newWindow&&(f=b.newWindow);
this.createClickableLayer(c,d,f)
},createClickableLayer:function(b,
c,d){
this.identifier=b;
var f=ig.domHandler.getElementById("#"+b);
f?(ig.domHandler.show(f),ig.domHandler.attr(f,"href",c)):this.createClickableOutboundLayer(b,c,this.invisImagePath,d)
},update:function(b,c){
this.pos.x===b&&this.pos.y===c||(ig.sizeHandler.dynamicClickableEntityDivs[this.identifier]={

},ig.sizeHandler.dynamicClickableEntityDivs[this.identifier].width=this.size.x,ig.sizeHandler.dynamicClickableEntityDivs[this.identifier].height=this.size.y,ig.sizeHandler.dynamicClickableEntityDivs[this.identifier].entity_pos_x=
this.pos.x,ig.sizeHandler.dynamicClickableEntityDivs[this.identifier].entity_pos_y=this.pos.y)
},createClickableOutboundLayer:function(b,c,d,f){
var e=ig.domHandler.create("div");
ig.domHandler.attr(e,"id",b);
var g=ig.domHandler.create("a");
f?(ig.domHandler.attr(g,"href",c),ig.domHandler.attr(g,"target","_blank")):ig.domHandler.attr(g,"href",c);
c=ig.domHandler.create("img");
ig.domHandler.css(c,{
width:"100%",height:"100%"
});
ig.domHandler.attr(c,"src",d);
d=Math.min(ig.sizeHandler.scaleRatioMultiplier.x,
ig.sizeHandler.scaleRatioMultiplier.y);
if(ig.ua.mobile){
f=ig.domHandler.getElementById("#canvas");
f=ig.domHandler.getOffsets(f);
var l=f.left,n=f.top;
console.log(f.left);
ig.sizeHandler.disableStretchToFitOnMobileFlag?(f=Math.floor(l+this.pos.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px",n=Math.floor(n+this.pos.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px",l=Math.floor(this.size.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px",d=Math.floor(this.size.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px"):(f=Math.floor(this.pos.x*
ig.sizeHandler.sizeRatio.x)+"px",n=Math.floor(this.pos.y*ig.sizeHandler.sizeRatio.y)+"px",l=Math.floor(this.size.x*ig.sizeHandler.sizeRatio.x)+"px",d=Math.floor(this.size.y*ig.sizeHandler.sizeRatio.y)+"px")
}else f=ig.domHandler.getElementById("#canvas"),f=ig.domHandler.getOffsets(f),l=f.left,n=f.top,ig.sizeHandler.enableStretchToFitOnDesktopFlag?(f=Math.floor(l+this.pos.x*ig.sizeHandler.sizeRatio.x)+"px",n=Math.floor(n+this.pos.y*ig.sizeHandler.sizeRatio.y)+"px",l=Math.floor(this.size.x*ig.sizeHandler.sizeRatio.x)+
"px",d=Math.floor(this.size.y*ig.sizeHandler.sizeRatio.y)+"px"):(f=Math.floor(l+this.pos.x*d)+"px",n=Math.floor(n+this.pos.y*d)+"px",l=Math.floor(this.size.x*d)+"px",d=Math.floor(this.size.y*d)+"px");
ig.domHandler.css(e,{
"float":"left",position:"absolute",left:f,top:n,width:l,height:d,"z-index":3
});
ig.domHandler.addEvent(e,"mousemove",ig.input.mousemove.bind(ig.input),!1);
ig.domHandler.appendChild(g,c);
ig.domHandler.appendChild(e,g);
ig.domHandler.appendToBody(e);
ig.sizeHandler.dynamicClickableEntityDivs[b]=
{

};
ig.sizeHandler.dynamicClickableEntityDivs[b].width=this.size.x;
ig.sizeHandler.dynamicClickableEntityDivs[b].height=this.size.y;
ig.sizeHandler.dynamicClickableEntityDivs[b].entity_pos_x=this.pos.x;
ig.sizeHandler.dynamicClickableEntityDivs[b].entity_pos_y=this.pos.y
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
}catch(f){
console.log(f)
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

ig.module("game.entities.opening-shield").requires("impact.entity").defines(function(){
EntityOpeningShield=ig.Entity.extend({
size:{
x:48,y:48
},move:0,mIconAnim:0,shieldAnim:0,titleAnim:0,shieldImage:new ig.Image("media/graphics/opening/shield.png"),mIconImage:new ig.Image("media/graphics/opening/m_icon.png"),titleImage:new ig.Image("media/graphics/opening/title.png"),init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
if(!ig.wm)if(_SETTINGS.DeveloperBranding.Splash.Enabled){
this.initTimer=new ig.Timer(0.1);

try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.openingSound)
}catch(b){
console.log(b)
}
}else ig.game.director.nextLevel(),ig.system.context.globalAlpha=1,this.kill()
},update:function(){
this.parent();
this.updateOriginalShieldOpening()
},draw:function(){
this.parent();
ig.global.wm||(this.nextLevelTimer&&0>this.nextLevelTimer.delta()&&(ig.system.context.globalAlpha=-this.nextLevelTimer.delta()),this.drawOriginalShieldOpening())
},updateOriginalShieldOpening:function(){
this.initTimer&&0<this.initTimer.delta()&&
(this.initTimer=null,this.sheildTimer=new ig.Timer(0.05));
this.sheildTimer&&0<this.sheildTimer.delta()&&(3>this.shieldAnim?(this.shieldAnim++,this.sheildTimer.reset()):(this.sheildTimer=null,this.moveTimer=new ig.Timer(0.001),this.mIconTimer=new ig.Timer(0.05),this.titleTimer=new ig.Timer(0.15)));
this.moveTimer&&0<this.moveTimer.delta()&&(this.move+=0.3,this.moveTimer.reset());
this.mIconTimer&&0<this.mIconTimer.delta()&&(12>this.mIconAnim?(this.mIconAnim++,this.moveTimer.reset()):this.mIconTimer=
null);
this.titleTimer&&0<this.titleTimer.delta()&&(11>this.titleAnim?(this.titleAnim++,this.titleTimer.reset()):(this.titleTimer=null,this.nextLevelTimer=new ig.Timer(1)));
this.nextLevelTimer&&0<this.nextLevelTimer.delta()&&(this.nextLevelTimer=null,ig.game.director.nextLevel(),ig.system.context.globalAlpha=1)
},drawOriginalShieldOpening:function(){
if(this.moveTimer){
var b=ig.system.context;
b.save();
var c=ig.system.width/2,d=ig.system.height/2;
b.translate(c,d);
b.rotate(this.move*Math.PI/180);
b.beginPath();

b.moveTo(0,0);
for(var f=0,e=1;
48>=e;
e+=1)b.lineTo(0+800*Math.cos(2*e*Math.PI/48),0+800*Math.sin(2*e*Math.PI/48)),f++,2==f&&(f=0,b.lineTo(0,0));
b.translate(-c,-d);
c=b.createRadialGradient(c,d,100,c,d,250);
c.addColorStop(0,"rgba(255,255,255,0.1)");
c.addColorStop(1,"rgba(0,0,0,0)");
b.fillStyle=c;
b.fill();
b.restore()
}this.shieldImage.drawTile(ig.system.width/2-91,0-(768-ig.system.height)/2,this.shieldAnim,182,768);
this.moveTimer&&(this.mIconImage.drawTile(ig.system.width/2-96,ig.system.height/2-70,this.mIconAnim,
166,160),this.titleImage.drawTile(ig.system.width/2-204,ig.system.height/2+100,this.titleAnim,409,76));
ig.system.context.globalAlpha=1
}
})
});
ig.baked=!0;

ig.module("game.entities.opening-kitty").requires("impact.entity").defines(function(){
EntityOpeningKitty=ig.Entity.extend({
size:{
x:48,y:48
},kittyAnim:-1,kittyImage:new ig.Image("media/graphics/opening/kitty.png"),kittyTitleImage:new ig.Image("media/graphics/opening/kittytitle.png"),soundKey:"kittyopeningSound",init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
!ig.wm&&_SETTINGS.DeveloperBranding.Splash.Enabled&&(this.initTimer=new ig.Timer(0.1))
},update:function(){
this.parent();
this.updateKittyOpening();

this.unlockWebAudio()
},unlockWebAudio:function(){
if(ig.input.released("click"))try{
ig.soundHandler.unlockWebAudio()
}catch(b){

}
},draw:function(){
this.parent();
ig.global.wm||(this.nextLevelTimer&&0>this.nextLevelTimer.delta()&&(ig.system.context.globalAlpha=-this.nextLevelTimer.delta()),this.drawKittyOpening())
},updateKittyOpening:function(){
if(!ig.wm)if(_SETTINGS.DeveloperBranding.Splash.Enabled){
if(this.initTimer&&0<this.initTimer.delta()){
this.initTimer=null;
try{
ig.soundHandler.sfxPlayer.play(this.soundKey)
}catch(b){
console.log(b)
}this.kittyTimer=
new ig.Timer(0.15)
}this.kittyTimer&&0<this.kittyTimer.delta()&&(7>this.kittyAnim?(this.kittyAnim++,this.kittyTimer.reset()):(this.kittyTimer=null,this.nextLevelTimer=new ig.Timer(2)));
this.nextLevelTimer&&0<this.nextLevelTimer.delta()&&(this.nextLevelTimer=null,ig.game.director.nextLevel(),ig.system.context.globalAlpha=1)
}else ig.game.director.nextLevel(),ig.system.context.globalAlpha=1,this.kill()
},drawKittyOpening:function(){
var b=ig.system.context.createLinearGradient(0,0,0,ig.system.height);
b.addColorStop(0,
"#ffed94");
b.addColorStop(1,"#ffcd85");
ig.system.context.fillStyle=b;
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
0<=this.kittyAnim&&(this.kittyImage.drawTile(ig.system.width/2-this.kittyImage.width/8,ig.system.height/2-this.kittyImage.height/4,this.kittyAnim,218,325),this.kittyTitleImage.drawTile(ig.system.width/2-this.kittyTitleImage.width/2,ig.system.height/2+this.kittyImage.height/4+10,this.kittyAnim,380,37));
ig.system.context.globalAlpha=1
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
var f=this.clickedObjectList[d];
f!=b&&c.push(f)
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
},createClickableOutboundLayer:function(b,c,d,f){
var e=ig.$new("div");
e.id=b;
document.body.appendChild(e);
$("#"+e.id).css("float","left");
$("#"+e.id).css("width",this.size.x*multiplier);
$("#"+e.id).css("height",this.size.y*multiplier);
$("#"+e.id).css("position","absolute");
var g=w/2-destW/2,l=h/
2-destH/2;
w==mobileWidth?($("#"+e.id).css("left",this.pos.x),$("#"+e.id).css("top",this.pos.y)):($("#"+e.id).css("left",g+this.pos.x*multiplier),$("#"+e.id).css("top",l+this.pos.y*multiplier));
f?$("#"+e.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+e.id).html("<a href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>");
dynamicClickableEntityDivs[b]={

};
dynamicClickableEntityDivs[b].width=$("#"+e.id).width();
dynamicClickableEntityDivs[b].height=
$("#"+e.id).height();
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
ig.module("game.levels.opening").requires("impact.image","game.entities.opening-kitty").defines(function(){
LevelOpening={
entities:[{
type:"EntityOpeningKitty",x:520,y:212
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
ig.global.wm||(ig.Tweener.clearTweens(),this.centerX=ig.game.centerX,this.centerY=ig.game.centerY,this.gw=ig.game.gw,this.gh=ig.game.gh,this.timeEvent=new ig.TimeEvent,ig.game.addOnReady=!0,ig.game.groups=[],this.gBG=ig.game.addGroup(0,
0),this.gCont=ig.game.addGroup(0,0),this.gFront=ig.game.addGroup(0,0),this.gPointer=ig.game.addGroup(0,0),ig.game.groups.push(this.gBG),ig.game.groups.push(this.gCont),ig.game.groups.push(this.gFront),ig.game.groups.push(this.gPointer),ig.game.checkZIndexGroups(),this.gPointer.add(this),this.curtainBg=ig.CallAsset.addSprite(this.centerX,this.centerY,"grey-bg"),this.curtainBg.anchor.setTo(0.5),this.curtainBg.inputEnabled=!0,this.curtainBg.alpha=0,this.gPointer.add(this.curtainBg),ig.game.controller=
this,ig.game.pointer=ig.game.spawnEntity(EntityCustomPointer,ig.system.width/2,ig.system.height/2),this.gPointer.add(ig.game.pointer),ig.game.fps&&(this.showFps=ig.game.addText(this.gw-10,10,"",30,fonts.font1),this.showFps.anchor.setTo(1,0),this.showFps.align="right",this.showFps.fill="white",this.gPointer.add(this.showFps)))
},createSenteceTxt:function(b){
b=b.split(" ");
for(var c=[],d=0;
d<b.length;
d++){
var f=b[d],f=[f[0],f.slice(1)];
c.push(f)
}return c
},groupTxts:function(b,c,d){
for(var f=ig.game.addGroup(0,
0),e=[],g=0;
g<b.length;
g++){
for(var l=0;
l<b[g].length;
l++){
var n=c[l],j=ig.game.addText(0,0,b[g][l],n,fonts.font1);
j.anchor.setTo(0,1);
j.fill=d;
f.add(j);
if(0<e.length){
var p=e[e.length-1];
j.x=p.x+p.size.x
}e.push(j)
}1<b.length&&(j=ig.game.addText(0,0," ",n,fonts.font1),j.anchor.setTo(0,1),j.fill=d,f.add(j),p=e[e.length-1],j.x=p.x+p.size.x,e.push(j))
}return f
},createGreyBg:function(){
this.greyBg=ig.CallAsset.addSprite(this.centerX,this.centerY,"grey-bg");
this.greyBg.anchor.setTo(0.5);
this.greyBg.inputEnabled=
!0;
this.greyBg.visible=!1;
this.greyBg.alpha=0;
this.gFront.add(this.greyBg)
},update:function(){
this.parent();
ig.game.fps&&this.showFps.setText(ig.game.fps+" FPS");
this.timeEvent.update();
this.isReady||(this.isReady=!0,this.curtainBg&&(this.curtainBg.visible=!1),ig.game.transition&&ig.game.transition.open())
},kill:function(){
ig.game.tweens.removeAll();
this.exists=ig.game.addOnReady=!1;
this.parent();
ig.Tweener.clearTweens()
}
})
});
ig.baked=!0;

ig.module("game.entities.objects.input").requires("game.entities.addon.custom-entity").defines(function(){
EntityInput=EntityCustomEntity.extend({
name:"",init:function(b,c,d){
this.parent(b,c,d);
this.isFocused=!1;
this.size.x=280;
this.size.y=50;
this.inputScale=1;
this.inputH=this.size.y*this.inputScale;
this.inputW=this.size.x*this.inputScale;
this.createInputField();
this.hide()
},changeSize:function(b,c){
this.size.x=b;
this.size.y=c;
this.inputH=this.size.y*this.inputScale;
this.inputW=this.size.x*this.inputScale;

this.updateSizePos()
},val:function(b){
var c=ig.domHandler.getElementById("#"+(this.name+"Box"));
if(null==b)return c.val();
c.val(b)
},empty:function(){
var b=ig.domHandler.getElementById("#"+(this.name+"Box"));
b.val("");
ig.domHandler.css(b,{
display:"none",visibility:"hidden"
})
},moveTo:function(b,c){
this.pos.x=b;
this.pos.y=c;
this.updateSizePos()
},createInputField:function(){
var b=this.name+"Div",c=ig.domHandler.getElementById("#"+b);
if(!c){
var d=this.name+"Box",c=ig.domHandler.create("div");
ig.domHandler.attr(c,
"id",b);
var f=ig.domHandler.create("input");
ig.domHandler.attr(f,"id",d);
ig.domHandler.appendToBody(c);
ig.domHandler.appendChild(c,f);
c=ig.domHandler.getElementById("#"+b);
b=ig.domHandler.getElementById("#"+d);
ig.domHandler.attr(b,"type","text");
ig.domHandler.attr(b,"placeholder","e.g. Hana");
ig.domHandler.attr(b,"name",this.name);
ig.domHandler.attr(b,"maxLength","8");
ig.domHandler.css(c,{
position:"absolute",margin:"0",padding:"0",fontSize:"0px",zIndex:"2000"
});
ig.domHandler.css(b,{
margin:"0",padding:"5px",
background:"white",border:"none",textAlign:"left",outline:"none",zIndex:2E3,fontFamily:"font1",color:"black",borderRadius:"6px",width:"100%",height:"100%",opacity:0
});
this.updateSizePos();
ig.ua.mobile?(b.focus(function(){
var b=$(this).attr("name");
ig.game[b].isFocused=!0;
ig.game.getEntitiesByType(EntityChangeName)[0].moveUp()
}),b.blur(function(){
var b=$(this).attr("name");
ig.game[b].isFocused=!1;
ig.game.getEntitiesByType(EntityChangeName)[0].resetPos()
})):(b.focus(function(){
var b=$(this).attr("name");

ig.game[b].isFocused=!0
}),b.blur(function(){
var b=$(this).attr("name");
ig.game[b].isFocused=!1
}));
b.keypress(function(b){
13==b.keyCode&&(b=$(this).attr("name"),ig.game[b].blurInput())
})
}
},blurInput:function(){
ig.domHandler.getElementById("#"+(this.name+"Box")).blur()
},updateSizePos:function(){
var b=this.name+"Box",c=ig.domHandler.getElementById("#"+(this.name+"Div")),b=ig.domHandler.getElementById("#"+b);
if(ig.ua.mobile){
var d=(this.size.x-this.inputW-4)/2*ig.sizeHandler.sizeRatio.x,f=(this.size.y-
this.inputH+4)/2*ig.sizeHandler.sizeRatio.y;
ig.domHandler.css(c,{
width:this.inputW*ig.sizeHandler.sizeRatio.x+"px",left:this.pos.x*ig.sizeHandler.sizeRatio.x+d+"px",top:this.pos.y*ig.sizeHandler.sizeRatio.y+f+"px"
});
ig.domHandler.css(b,{
fontSize:Math.floor(0.7*this.inputH*ig.sizeHandler.sizeRatio.y)+"px"
})
}else{
var e=ig.domHandler.getElementById("#canvas"),d=ig.domHandler.getOffsets(e),e=d.left,g=d.top,d=(this.size.x-this.inputW-4)/2*ig.sizeHandler.scaleRatioMultiplier.x,f=(this.size.y-this.inputH)/
2*ig.sizeHandler.scaleRatioMultiplier.y;
ig.domHandler.css(c,{
width:this.inputW*ig.sizeHandler.scaleRatioMultiplier.x+"px",left:e+this.pos.x*ig.sizeHandler.scaleRatioMultiplier.x+d+"px",top:g+this.pos.y*ig.sizeHandler.scaleRatioMultiplier.y+f+"px"
});
ig.domHandler.css(b,{
fontSize:Math.floor(0.7*this.inputH*ig.sizeHandler.scaleRatioMultiplier.y)+"px"
})
}
},hide:function(){
var b=ig.domHandler.getElementById("#"+(this.name+"Div"));
b&&ig.domHandler.css(b,{
display:"none"
})
},show:function(){
var b=ig.domHandler.getElementById("#"+
(this.name+"Div"));
b&&ig.domHandler.css(b,{
display:"block"
})
},fadeIn:function(){
var b=ig.domHandler.getElementById("#"+(this.name+"Div"));
b&&b.fadeIn(230,"linear")
},fadeOut:function(){
var b=ig.domHandler.getElementById("#"+(this.name+"Div"));
b&&b.fadeOut(250,"linear")
}
})
});
ig.baked=!0;

ig.module("game.entities.objects.change-name").requires("game.entities.addon.group","game.entities.objects.input").defines(function(){
EntityChangeName=EntityGroup.extend({
onGoing:!1,isRepost:!0,checkMobileKeyboard:!1,isOrientating:!1,cooldown:!1,init:function(b,c,d){
this.parent(b,c,d);
_SETTINGS.MoreGames.Enabled&&curState().moreBtn.hide();
this.nickName=ig.game.sessionData.nickName;
this.lastName=ig.game.sessionData.lastName;
this.bg=ig.CallAsset.addFrameImage(0,0,"ingame/popup-bg");
this.bg.anchor.setTo(0.5);

this.add(this.bg);
this.changeNameTxt=ig.game.addText(0,0.41*-this.bg.size.y,_STRINGS.Game.changename,25,fonts.font1);
this.changeNameTxt.anchor.setTo(0.5);
this.changeNameTxt.fill="white";
this.add(this.changeNameTxt);
this.givenName=ig.game.addText(0.42*-this.bg.size.x,0.13*-this.bg.size.y,_STRINGS.Game.givenName,25,fonts.font1);
this.givenName.anchor.setTo(0,0.5);
this.givenName.fill="#895cdc";
this.add(this.givenName);
this.gnBox=ig.CallAsset.addFrameImage(0.42*this.bg.size.x,this.givenName.y,"ingame/txt-field");

this.gnBox.anchor.setTo(0.5);
this.gnBox.x-=0.5*this.gnBox.size.x;
this.add(this.gnBox);
this.showGn=ig.game.addText(this.gnBox.x-0.43*this.gnBox.size.x,this.gnBox.y,ig.game.sessionData.nickName,25,fonts.font1);
this.showGn.anchor.setTo(0,0.5);
this.showGn.fill="white";
this.add(this.showGn);
this.surName=ig.game.addText(this.givenName.x,this.gnBox.y+1.4*this.gnBox.size.y,_STRINGS.Game.lastName,this.givenName.fontSize,fonts.font1);
this.surName.anchor.setTo(0,0.5);
this.surName.fill=this.givenName.fill;
this.add(this.surName);

this.snBox=ig.CallAsset.addFrameImage(this.gnBox.x,this.surName.y,"ingame/txt-field");
this.snBox.anchor.setTo(0.5);
this.add(this.snBox);
this.showSn=ig.game.addText(this.showGn.x,this.snBox.y,ig.game.sessionData.lastName,this.showGn.fontSize,fonts.font1);
this.showSn.anchor.setTo(0,0.5);
this.showSn.fill=this.showGn.fill;
this.add(this.showSn);
this.okBtn=ig.CallAsset.addFrame(0,0.33*this.bg.size.y,"ingame/buttons/button-plain3",{

},EntityClickBtn);
this.okBtn.x+=0.6*this.okBtn.size.x;
this.okBtn.onClick.add(function(){
""==
this.nickName||""==this.lastName||this.tweenOut()
},this);
this.add(this.okBtn);
this.okTxt=ig.game.addText(0,0,_STRINGS.Buttons.ok,25,fonts.font1);
this.okTxt.anchor.setTo(0.5);
this.okTxt.fill="white";
this.okBtn.addChild(this.okTxt);
this.defBtn=ig.CallAsset.addFrame(this.okBtn.x-1.2*this.okBtn.size.x,this.okBtn.y,this.okBtn.frameName,{

},EntityClickBtn);
this.defBtn.onClick.add(function(){
this.nickName=_STRINGS.Game.defNick;
this.lastName=_STRINGS.Game.defLast;
this.showGn.setText(this.nickName);
this.showSn.setText(this.lastName);

ig.game.nickInput.val(this.nickName);
ig.game.lastInput.val(this.lastName)
},this);
this.add(this.defBtn);
this.defTxt=ig.game.addText(0,0,_STRINGS.Buttons.def,this.okTxt.fontSize,fonts.font1);
this.defTxt.anchor.setTo(0.5);
this.defTxt.fill="white";
this.defBtn.addChild(this.defTxt);
this.txtCursor=ig.game.addText(0,0,"|",this.showGn.fontSize+2,fonts.font1);
this.txtCursor.anchor.setTo(0.5);
this.txtCursor.fill="#131350";
this.txtCursor.visible=!1;
this.add(this.txtCursor);
this.cursorTimer=curState().timeEvent.add(0.5,
function(){
this.alpha=1==this.alpha?0:1
},this.txtCursor,!0);
this.setScale(0)
},tweenIn:function(){
if(!this.onGoing){
this.onGoing=!0;
this.okBtn.inputEnabled=!1;
this.defBtn.inputEnabled=!1;
curState().greyBg.visible=!0;
curState().greyBg.alpha=0;
curState().greyBg.onClick.add(function(){
var b=this.gnBox.getBounds(),c=this.snBox.getBounds(),e=ig.game.pointer.pos,b=ig.game.math.rectContains(b,e.x,e.y),c=ig.game.math.rectContains(c,e.x,e.y);
ig.game.nickInput.isFocused&&!b&&ig.game.nickInput.blurInput();
ig.game.lastInput.isFocused&&
!c&&ig.game.lastInput.blurInput()
},this);
(new Tweener(curState().greyBg)).to({
alpha:1
},0.2).onComplete(function(){
this.onGoing=!1;
this.defBtn.inputEnabled=!0;
this.okBtn.inputEnabled=!0;
this.activateField()
}.bind(this)).start();
var b=(new Tweener(this)).to({
scale:{
x:1,y:1
}
},0.1).easing(ig.Tweener.Easing.Quadratic.EaseOut),c=(new Tweener(this)).to({
scale:{
x:1.2,y:1.2
}
},0.1).easing(ig.Tweener.Easing.Quadratic.EaseOut);
c._settings.chains=[b];
c.start()
}
},tweenOut:function(){
if(!this.onGoing){
this.onGoing=
!0;
this.okBtn.inputEnabled=!1;
this.defBtn.inputEnabled=!1;
ig.game.save("nickName",this.nickName);
ig.game.save("lastName",this.lastName);
ig.game.sessionData.nickName=this.nickName;
ig.game.sessionData.lastName=this.lastName;
ig.game.nickInput.hide();
ig.game.lastInput.hide();
curState().showName.setText(this.nickName+" "+this.lastName);
curState().timeEvent.remove(this.cursorTimer);
curState().greyBg.onClick=new ig.AddSignal(curState().greyBg);
(new Tweener(curState().greyBg)).to({
alpha:0
},0.2).onComplete(function(){
curState().greyBg.visible=
!1;
_SETTINGS.MoreGames.Enabled&&curState().moreBtn.show();
this.kill()
}.bind(this)).start();
var b=(new Tweener(this)).to({
scale:{
x:0,y:0
}
},0.1).easing(ig.Tweener.Easing.Quadratic.EaseOut),c=(new Tweener(this)).to({
scale:{
x:1.2,y:1.2
}
},0.1).easing(ig.Tweener.Easing.Quadratic.EaseOut);
c._settings.chains=[b];
c.start()
}
},activateField:function(){
ig.game.nickInput.changeSize(this.gnBox.size.x,this.gnBox.size.y);
ig.game.nickInput.val(ig.game.sessionData.nickName);
ig.game.nickInput.moveTo(this.gnBox.pos.x,
this.gnBox.pos.y-2);
ig.game.nickInput.show();
ig.game.lastInput.changeSize(this.snBox.size.x,this.snBox.size.y);
ig.game.lastInput.val(ig.game.sessionData.lastName);
ig.game.lastInput.moveTo(this.snBox.pos.x,this.snBox.pos.y-2);
ig.game.lastInput.show()
},moveUp:function(){
setTimeout(function(){

}.bind(this),300);
this.isRepost=!1;
this.oriPosY=this.y;
this.y=0.2*curState().gh;
this.update();
ig.game.nickInput.moveTo(this.gnBox.pos.x,this.gnBox.pos.y-2);
ig.game.lastInput.moveTo(this.snBox.pos.x,this.snBox.pos.y-
2)
},resetPos:function(){
setTimeout(function(){
window.keyboardShown||(this.isRepost=!0)
}.bind(this),100);
this.y=this.oriPosY;
this.update();
ig.game.nickInput.moveTo(this.gnBox.pos.x,this.gnBox.pos.y-2);
ig.game.lastInput.moveTo(this.snBox.pos.x,this.snBox.pos.y-2)
},update:function(){
this.parent();
if(!ig.game.nickInput.isFocused&&!ig.game.lastInput.isFocused)ig.ua.mobile?this.isRepost&&(ig.game.inputFocus=!1):ig.game.inputFocus=!1,this.txtCursor.visible=!1;
else{
cursorActive=ig.game.inputFocus=!0;
if(ig.game.nickInput.isFocused){
var b=
ig.game.nickInput.name+"Box",c=$("#"+b).val();
this.nickName=c;
var d=this.showGn.x,f=this.showGn.y;
""==c?(this.showGn.alpha=0.5,c=_STRINGS.Game.exNick):this.showGn.alpha=1;
this.showGn.setText(c)
}ig.game.lastInput.isFocused&&(b=ig.game.lastInput.name+"Box",this.lastName=c=$("#"+b).val(),d=this.showSn.x,f=this.showSn.y,""==c?(this.showSn.alpha=0.5,c=_STRINGS.Game.exLast):this.showSn.alpha=1,this.showSn.setText(c));
if(ig.input.pressed("click")){
var e=ig.game.pointer.pos,g=ig.game.math.rectContains(this.snBox.getBounds(),
e.x,e.y),e=ig.game.math.rectContains(this.gnBox.getBounds(),e.x,e.y);
!g&&!e&&(ig.game.nickInput.isFocused&&ig.game.nickInput.blurInput(),ig.game.lastInput.isFocused&&ig.game.lastInput.blurInput())
}b=document.getElementById(b).selectionStart;
g="";
for(e=0;
e<b;
e++)g+=c[e];
c=this.showGn.measureText(g);
this.txtCursor.visible=!0;
this.txtCursor.y=f;
this.txtCursor.x=d+c
}this.okBtn.frameName=""==this.nickName||""==this.lastName?"ingame/buttons/button-plain3-off":"ingame/buttons/button-plain3"
},kill:function(){
curState().timeEvent.remove(this.cursorTimer);

curState().greyBg.onClick=new ig.AddSignal(curState().greyBg);
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.objects.chapter").requires("game.entities.addon.sprite").defines(function(){
EntityChapter=EntitySprite.extend({
onGoing:!1,startClick:{

},init:function(b,c,d){
this.parent(b,c,d)
},setProperties:function(b){
this.parent(b);
this.anchor.setTo(0.5)
},createTags:function(){
this.frameName="ingame/chapters/story"+(this.idx+1);
this.idx>=_STORIES.length&&(this.lockScreen=ig.CallAsset.addFrameImage(0,0,"ingame/chapters/locked"),this.lockScreen.anchor.setTo(0.5),this.addChild(this.lockScreen));

this.tag=ig.CallAsset.addFrameImage(0.5*-this.size.x,0.3*this.size.y,"ingame/tags_locked");
this.tag.anchor.setTo(0,0.5);
this.addChild(this.tag);
this.txt=ig.game.addText(10,-3,_t(_STRINGS.Game.chapter,this.idx+1),26,fonts.font1);
this.txt.anchor.setTo(0,0.5);
this.txt.fill="#1a1a50";
this.tag.addChild(this.txt);
this.inputEnabled=!0;
this.onClick.add(function(){
this.groupParent.groupParent.clickRecord.startClick=Date.now();
this.startClick={
x:ig.game.pointer.pos.x,y:ig.game.pointer.pos.y
}
},this);
this.onRelease.add(function(){
var b=
this.groupParent.groupParent.clickRecord,c=Date.now();
this.groupParent.toLocal(ig.game.pointer.pos.x,ig.game.pointer.pos.y);
var d=ig.game.math.distance(ig.game.pointer.pos.x,ig.game.pointer.pos.y,this.startClick.x,this.startClick.y);
c<=b.startClick+200&&10>d&&this.checkClickArea()
},this)
},checkClickArea:function(){
var b=ig.game.pointer.pos,c=curState().gChapters,c=ig.game.geom.rectangle(c.pos.x,c.pos.y,c.scrollArea.width,c.scrollArea.height);
ig.game.math.rectContains(c,b.x,b.y)&&this.tweenClick()
},
tweenClick:function(){
this.onGoing||(this.onGoing=curState().greyBg.visible=!0,(new Tweener(this)).to({
scale:{
x:0.9,y:0.9
}
},0.05).yoyo(!0).repeat(1).onComplete(function(){
this.onGoing=!1;
ig.GameData.storyId=this.idx;
curState().createReadPopUp()
}.bind(this)).start())
},update:function(){
this.parent();
if(this.idx>=_STORIES.length)this.inputEnabled=!1;
else{
var b=this.getBounds();
this.inputEnabled=!0;
curState().gChapters&&b.bottom<curState().gChapters.oriY&&(this.inputEnabled=!1)
}
}
})
});
ig.baked=!0;

ig.module("game.entities.objects.chapters").requires("game.entities.addon.group","game.entities.objects.chapter").defines(function(){
EntityChapters=EntityGroup.extend({
isClicked:!1,inArea:!1,speed:100,init:function(b,c,d){
this.parent(b,c,d);
this.clickRecord={
startClick:Date.now()
};
this.timer=new ig.Timer;
this.oriY=c;
this.scrollArea={
width:curState().gw,height:curState().gh-c-68
};
this.gScroll=ig.game.addGroup(curState().centerX,0);
this.add(this.gScroll);
this.chapters=[];
b=ig.GameData.totalChapters;

for(c=0;
c<b;
c++)d=ig.CallAsset.addFrame(0,0,"ingame/chapters/story1",{
idx:c
},EntityChapter),d.y=0.5*d.size.y+1.02*d.size.y*c,this.gScroll.add(d),d.createTags(),this.chapters.push(d)
},scrollChapters:function(){
if(!(this.gScroll.size.y<this.scrollArea.height)&&this.isClicked){
var b=this.toLocal(ig.game.pointer.pos.x,ig.game.pointer.pos.y),c=this.scrollArea.height,b=b.y-this.clickRecord.offSetY;
0<parseInt(b)?b=0.05:b+this.gScroll.size.y<c&&(b=c-this.gScroll.size.y);
this.gScroll.y=b
}
},startClick:function(){
this.isClicked||
(this.clickRecord.startClick=Date.now())
},holdClick:function(){
var b=this.clickRecord.startClick+100,c=Date.now(),d=ig.game.pointer.pos,f=ig.game.geom.rectangle(this.pos.x,this.pos.y,this.scrollArea.width,this.scrollArea.height);
ig.game.math.rectContains(f,d.x,d.y)&&c>=b&&!this.isClicked&&(this.inArea=this.isClicked=!0,this.clickRecord.offSetY=ig.game.pointer.pos.y-this.gScroll.pos.y)
},releaseClick:function(){
this.inArea=this.isClicked=!1
},update:function(){
this.parent();
if(!curState().greyBg.visible){
ig.input.pressed("click")&&
this.startClick();
ig.input.state("click")&&this.holdClick();
ig.input.released("click")&&this.releaseClick();
this.scrollChapters();
var b=ig.game.pointer.pos,c=ig.game.geom.rectangle(this.pos.x,this.pos.y,this.scrollArea.width,this.scrollArea.height);
ig.game.math.rectContains(c,b.x,b.y)&&!(this.gScroll.size.y<this.scrollArea.height)&&(ig.input.state("scroll-down")&&(b=this.gScroll.y-this.speed,c=this.scrollArea.height,b+this.gScroll.size.y<c&&(b=c-this.gScroll.size.y),this.gScroll.y=b),ig.input.state("scroll-up")&&
(b=this.gScroll.y+this.speed,0.05<parseInt(b)&&(b=0.05),this.gScroll.y=b))
}
},draw:function(){
var b=this.pos.y,b=curState().gh-b-68;
this.scrollArea.height=b;
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.objects.heart-box").requires("game.entities.objects.click-btn").defines(function(){
EntityHeartBox=EntityClickBtn.extend({
init:function(b,c,d){
this.parent(b,c,d)
},setProperties:function(b){
this.parent(b);
this.showTotal=ig.game.addText(10,-3,"11",28,fonts.font1);
this.showTotal.anchor.setTo(0.5);
this.showTotal.fill="#1a1a50";
this.addChild(this.showTotal)
},update:function(){
this.parent();
this.showTotal&&this.showTotal.setText(ig.game.sessionData.heart+"")
}
})
});
ig.baked=!0;

ig.module("game.entities.objects.dia-box").requires("game.entities.objects.click-btn").defines(function(){
EntityDiaBox=EntityClickBtn.extend({
init:function(b,c,d){
this.parent(b,c,d)
},setProperties:function(b){
this.parent(b);
this.showTotal=ig.game.addText(10,-5,"11",28,fonts.font1);
this.showTotal.anchor.setTo(0.5);
this.showTotal.fill="#1a1a50";
this.addChild(this.showTotal)
},update:function(){
this.parent();
this.showTotal&&this.showTotal.setText(ig.game.sessionData.diamond+"")
}
})
});
ig.baked=!0;

ig.module("game.entities.objects.open-story").requires("game.entities.addon.group","game.entities.addon.sprite").defines(function(){
EntityOpenStory=EntityGroup.extend({
init:function(b,c,d){
this.parent(b,c,d);
this.create()
},create:function(){
curState().greyBg.visible=!0;
this.bg=ig.CallAsset.addFrameImage(0,0,"ingame/panel-chapter");
this.bg.anchor.setTo(0.5);
this.add(this.bg);
this.showTitle=ig.game.addText(this.bg.x,this.bg.y-0.43*this.bg.size.y,_STORIES[ig.GameData.storyId].title,30,fonts.font1);
this.showTitle.anchor.setTo(0.5);

this.showTitle.fill="white";
this.add(this.showTitle);
this.showImage=ig.CallAsset.addFrame(0,0.1*-this.bg.size.y,"ingame/chapters/substory"+(ig.GameData.storyId+1));
this.showImage.anchor.setTo(0.5);
this.showImage.y-=2;
this.add(this.showImage);
this.okBtn=ig.CallAsset.addFrame(0,this.showImage.y+0.5*this.showImage.size.y,"ingame/buttons/button-plain4",{

},EntityClickBtn);
this.okBtn.onStartClick.add(function(){
ig.GameData.storyId<ig.game.sessionData.openStage&&ig.game.disableBtns()
},this);
this.okBtn.onClick.add(function(){
this.checkBtn()
},
this);
var b=_t(_STRINGS.Game.chapter,ig.GameData.storyId+1);
this.showChapter=ig.game.addText(-(0.45*this.bg.size.x),this.okBtn.y+0.5*this.okBtn.size.y+10,b,22,fonts.font1);
this.showChapter.fill="#6496ce";
this.add(this.showChapter);
this.showChapter.update();
this.showDesc=ig.game.addText(this.showChapter.x,this.showChapter.y+this.showChapter.size.y+5,"Description Here",20,fonts.font1);
this.showDesc.fill="#06203c";
this.showDesc.wordWrap=!0;
this.showDesc.wordWrapWidth=0.8*this.bg.size.x;
this.add(this.showDesc);

this.add(this.okBtn);
b=ig.game.addText(0,0,_STRINGS.Game.readnow,30,fonts.font1);
b.anchor.setTo(0.5);
b.fill="white";
this.okBtn.addChild(b);
this.okBtn.txt=b;
this.replayBtn=ig.CallAsset.addFrame(0.5*this.bg.size.x,0.5*this.bg.size.y,"ingame/buttons/replay-btn",{

},EntityClickBtn);
this.replayBtn.x-=1*this.replayBtn.size.x;
this.replayBtn.y-=1*this.replayBtn.size.y;
this.replayBtn.onStartClick.add(function(){
this.createWarningPopUp()
},this);
this.add(this.replayBtn);
this.setThis();
this.okBtn.inputEnabled=
!1;
this.replayBtn.inputEnabled=!1;
this.tweenIn()
},setThis:function(){
var b=_STORIES[ig.GameData.storyId];
if(ig.GameData.unlockAll)this.showDesc.setText(b.intro),this.okBtn.txt.setText(_STRINGS.Game.readnow),this.okBtn.frameName="ingame/buttons/button-plain4",this.okBtn.inputEnabled=!0,0<ig.game.sessionData.savedScene[ig.GameData.storyId]?(this.replayBtn.visible=!0,this.okBtn.txt.setText(_STRINGS.Buttons["continue"])):this.replayBtn.visible=!1;
else if(ig.GameData.storyId<ig.game.sessionData.unlockedStory)this.showDesc.setText(b.intro),
this.okBtn.txt.setText(_STRINGS.Game.readnow),this.okBtn.frameName="ingame/buttons/button-plain4",this.okBtn.inputEnabled=!0,0<ig.game.sessionData.savedScene[ig.GameData.storyId]?(this.replayBtn.visible=!0,this.okBtn.txt.setText(_STRINGS.Buttons["continue"])):this.replayBtn.visible=!1;
else{
this.replayBtn.visible=!1;
for(var c=["Dia","Heart"],d=ig.GameData.storyId,f=_t(_STRINGS.Game.requires1,d)+"\n",e=1;
3>e;
e++)0<b["cost"+c[e-1]]&&(f+=_t(_STRINGS.Game["requires"+(e+1)],b["cost"+c[e-1]])),2>e&&(f+=
"\n");
this.showDesc.setText(f);
d<ig.game.sessionData.openStage&&ig.game.sessionData.heart>=b.costHeart&&ig.game.sessionData.diamond>=b.costDia?(this.okBtn.txt.setText(_STRINGS.Buttons.unlock),this.okBtn.frameName="ingame/buttons/button-plain4",this.okBtn.inputEnabled=!0):(this.okBtn.txt.setText(_STRINGS.Buttons.locked),this.okBtn.frameName="ingame/buttons/button-plain4-off",this.okBtn.inputEnabled=!1)
}
},checkBtn:function(){
ig.GameData.storyId<ig.game.sessionData.unlockedStory?this.readChapter():this.unlockChapter()
},
unlockChapter:function(){
var b=_STORIES[ig.GameData.storyId];
isNaN(ig.game.sessionData.savedScene[ig.GameData.storyId])&&(ig.game.sessionData.savedScene[ig.GameData.storyId]=0);
ig.GameData.sceneNo=ig.game.sessionData.savedScene[ig.GameData.storyId];
ig.GameData.unlockAll?ig.game.changePage(LevelVn):(ig.game.sessionData.unlockedStory++,ig.game.sessionData.heart-=b.costHeart,ig.game.sessionData.diamond-=b.costDia,ig.game.sessionData.savedScene[ig.GameData.storyId]=0,ig.GameData.sceneNo=ig.game.sessionData.savedScene[ig.GameData.storyId],
ig.game.saveAll(),this.setThis())
},readChapter:function(){
ig.GameData.sceneNo=ig.game.sessionData.savedScene[ig.GameData.storyId];
ig.game.changePage(LevelVn)
},createWarningPopUp:function(){
this.gWarning=ig.game.addGroup(0,0,{

},EntityReplayWarning);
this.add(this.gWarning)
},tweenIn:function(){
if(!this.onGoing){
this.onGoing=!0;
this.setScale(0);
curState().greyBg.visible=!0;
curState().greyBg.alpha=0;
curState().greyBg.onClick.add(function(){
this.tweenOut()
},this);
(new Tweener(curState().greyBg)).to({
alpha:1
},
0.3).start();
var b=new ig.AddSignal(this);
b.add(function(){
this.onGoing=!1;
this.replayBtn.inputEnabled=!0;
this.setThis()
},this);
this.tweening({
scale:{
x:1,y:1
}
},0.3,b)
}
},tweenOut:function(){
if(!this.onGoing){
this.onGoing=!0;
curState().greyBg.onClick=new ig.AddSignal(curState().greyBg);
(new Tweener(curState().greyBg)).to({
alpha:0
},0.2).start();
var b=new ig.AddSignal(this);
b.add(function(){
curState().greyBg.visible=!1;
this.kill()
},this);
this.tweening({
scale:{
x:0,y:0
}
},0.2,b)
}
},tweening:function(b,c,
d){
c=c?c:0.2;
this.tweenComplete=new ig.AddSignal(this);
d&&(this.tweenComplete=d);
b=(new Tweener(this)).to(b,c/2).easing(ig.Tweener.Easing.Quadratic.EaseOut).onComplete(function(){
this.tweenComplete.dispatch()
}.bind(this));
d=(new Tweener(this)).to({
scale:{
x:1.2,y:1.2
}
},c/2).easing(ig.Tweener.Easing.Quadratic.EaseOut);
d._settings.chains=[b];
d.start()
}
});
EntityReplayWarning=EntityGroup.extend({
init:function(b,c,d){
this.parent(b,c,d);
this.create()
},create:function(){
this.onGoing=!1;
this.bg=ig.CallAsset.addSprite(0,
0,"grey-bg");
this.bg.anchor.setTo(0.5);
this.bg.inputEnabled=!0;
this.add(this.bg);
this.gContent=ig.game.addGroup();
this.add(this.gContent);
this.popBg=ig.CallAsset.addFrameImage(0,0,"ingame/popup-bg");
this.popBg.anchor.setTo(0.5);
this.gContent.add(this.popBg);
this.titleTxt=ig.game.addText(0,0.41*-this.popBg.size.y,_STRINGS.Game.replay,30,fonts.font1);
this.titleTxt.anchor.setTo(0.5);
this.titleTxt.fill="white";
this.gContent.add(this.titleTxt);
this.desc=ig.game.addText(0.4*-this.popBg.size.x,0.25*-this.popBg.size.y,
_STRINGS.Game.replayDesc,25,fonts.font1);
this.desc.anchor.setTo(0,0);
this.desc.fill="#1a1a50";
this.desc.wordWrap=!0;
this.desc.wordWrapWidth=0.8*this.popBg.size.x;
this.gContent.add(this.desc);
this.okBtn=ig.CallAsset.addFrame(0,0.35*this.popBg.size.y,"ingame/buttons/button-plain3",{

},EntityClickBtn);
this.okBtn.x+=0.6*this.okBtn.size.x;
this.okBtn.onStartClick.add(ig.game.disableBtns,ig.game);
this.okBtn.onClick.add(this.replayChapter,this);
this.gContent.add(this.okBtn);
this.gCost=ig.game.addGroup(0.38*
-this.okBtn.size.x,0);
this.okBtn.addChild(this.gCost);
var b=ig.game.addText(0,0,_STRINGS.Buttons.replay,23,fonts.font1);
b.anchor.setTo(0,0.5);
b.fill="white";
this.gCost.add(b);
b.update();
if(0<_STORIES[ig.GameData.storyId].replayCost){
var c=ig.CallAsset.addFrameImage(b.x+b.size.x+10,0,"ingame/icon-heart");
c.anchor.setTo(0,0.5);
c.setScale(0.55);
this.gCost.add(c);
c=ig.game.addText(c.x+c.width*c.scale.x+7,0,_STORIES[ig.GameData.storyId].replayCost+"",b.fontSize,fonts.font1);
c.anchor.setTo(0,0.5);
c.fill=
"white";
this.gCost.add(c)
}else this.gCost.x=-(0.5*b.size.x);
this.cancelBtn=ig.CallAsset.addFrame(0,this.okBtn.y,"ingame/buttons/button-plain3",{

},EntityClickBtn);
this.cancelBtn.x-=0.6*this.cancelBtn.size.x;
this.cancelBtn.onStartClick.add(function(){
this.okBtn.inputEnabled=!1;
this.cancelBtn.inputEnabled=!1
},this);
this.cancelBtn.onClick.add(this.tweenOut,this);
this.gContent.add(this.cancelBtn);
b=ig.game.addText(0,0,_STRINGS.Buttons.cancel,b.fontSize,fonts.font1);
b.anchor.setTo(0.5);
b.fill="white";
this.cancelBtn.addChild(b);

this.setThis();
this.tweenIn()
},replayChapter:function(){
ig.game.sessionData.heart-=_STORIES[ig.GameData.storyId].replayCost;
ig.game.save("heart",ig.game.sessionData.heart);
ig.game.sessionData.savedScene[ig.GameData.storyId]=0;
ig.game.save("savedScene",ig.game.sessionData.savedScene);
ig.GameData.sceneNo=ig.game.sessionData.savedScene[ig.GameData.storyId];
ig.game.changePage(LevelVn)
},setThis:function(){
ig.game.sessionData.heart<_STORIES[ig.GameData.storyId].replayCost?(this.okBtn.inputEnabled=!1,this.okBtn.frameName=
"ingame/buttons/button-plain3-off"):(this.okBtn.inputEnabled=!0,this.okBtn.frameName="ingame/buttons/button-plain3")
},tweenIn:function(){
if(!this.onGoing){
console.log("replay in");
this.onGoing=!0;
this.okBtn.inputEnabled=!1;
this.cancelBtn.inputEnabled=!1;
this.gContent.setScale(0);
this.bg.alpha=0;
(new Tweener(this.bg)).to({
alpha:1
},0.2).start();
var b=new ig.AddSignal(this);
b.add(function(){
this.setThis();
this.cancelBtn.inputEnabled=!0;
this.onGoing=!1
},this);
this.tweening({
scale:{
x:1,y:1
}
},0.2,b)
}
},
tweenOut:function(){
if(!this.onGoing){
this.onGoing=!0;
this.okBtn.inputEnabled=!1;
this.cancelBtn.inputEnabled=!1;
(new Tweener(this.bg)).to({
alpha:0
},0.2).start();
var b=new ig.AddSignal(this);
b.add(function(){
this.kill()
},this);
this.tweening({
scale:{
x:0,y:0
}
},0.2,b)
}
},tweening:function(b,c,d){
c=c?c:0.2;
this.tweenComplete=new ig.AddSignal(this);
d&&(this.tweenComplete=d);
b=(new Tweener(this.gContent)).to(b,c/2).easing(ig.Tweener.Easing.Quadratic.EaseOut).onComplete(function(){
this.tweenComplete.dispatch()
}.bind(this));

d=(new Tweener(this.gContent)).to({
scale:{
x:1.2,y:1.2
}
},c/2).easing(ig.Tweener.Easing.Quadratic.EaseOut);
d._settings.chains=[b];
d.start()
}
})
});
ig.baked=!0;

ig.module("game.entities.controllers.mainmenu-ctrl").requires("game.entities.addon.page-controller","game.entities.objects.change-name","game.entities.objects.chapters","game.entities.objects.heart-box","game.entities.objects.dia-box","game.entities.objects.open-story").defines(function(){
EntityMainmenuCtrl=EntityPageController.extend({
pageReady:!1,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||this.create()
},create:function(){
ig.soundHandler.bgmPlayer.bgmPlaying||ig.soundHandler.bgmPlayer.play(ig.soundHandler.bgmPlayer.soundList.peaceful);

this.gInGame=ig.game.addGroup();
this.offSet={

};
this.bg=ig.CallAsset.addImage(this.centerX,this.centerY,"bg");
this.bg.anchor.setTo(0.5);
this.gBG.add(this.bg);
this.createGreyBg();
this.fsBtn=ig.game.spawnEntity(ig.FullscreenButton,10,10,{
enterImage:new ig.Image("media/graphics/sprites/enter-fullscreen.png"),exitImage:new ig.Image("media/graphics/sprites/exit-fullscreen.png")
});
this.gChapters=ig.game.addGroup(0,0.39*this.gh,{

},EntityChapters);
this.gInGame.add(this.gChapters);
this.frontCover=ig.CallAsset.addImage(this.centerX,
this.centerY,"mainmenu-cover");
this.frontCover.anchor.setTo(0.5);
this.gInGame.add(this.frontCover);
this.heartBox=ig.CallAsset.addFrame(this.centerX,0.035*this.gh,"ingame/heart",{

},EntityHeartBox);
this.heartBox.x-=0.6*this.heartBox.size.x;
this.gInGame.add(this.heartBox);
this.diamondBox=ig.CallAsset.addFrame(this.centerX,this.heartBox.y,"ingame/diamond",{

},EntityDiaBox);
this.diamondBox.x+=0.6*this.diamondBox.size.x;
this.gInGame.add(this.diamondBox);
this.settingBtn=ig.CallAsset.addFrame(this.gw,this.diamondBox.y,
"ingame/buttons/settings",{

},EntityClickBtn);
this.settingBtn.anchor.setTo(0.5);
this.settingBtn.x-=0.5*this.settingBtn.size.x+10;
this.settingBtn.onStartClick.add(function(){
this.greyBg.visible=!0;
_SETTINGS.MoreGames.Enabled&&this.moreBtn.hide()
},this);
this.settingBtn.onClick.add(function(){
this.gOptions=ig.game.addGroup(this.centerX,this.centerY,{

},EntityOptions);
this.gOptions.onResume.add(function(){
this.kill()
},this.gOptions);
this.gOptions.appear();
this.gFront.add(this.gOptions)
},this);
this.gInGame.add(this.settingBtn);

this.changeNameBtn=ig.CallAsset.addFrame(this.gw,0.967*this.gh,"ingame/buttons/button-changename",{

},EntityClickBtn);
this.changeNameBtn.x-=0.5*this.changeNameBtn.size.x+10;
this.changeNameBtn.onStartClick.add(function(){
this.greyBg.visible=!0
},this);
this.changeNameBtn.onClick.add(function(){
this.gName=ig.game.addGroup(this.centerX,this.centerY,{

},EntityChangeName);
this.gFront.add(this.gName);
setTimeout(function(){
this.gName.tweenIn()
}.bind(this),100)
},this);
this.gInGame.add(this.changeNameBtn);
this.showName=
ig.game.addText(0.05*this.changeNameBtn.size.x,0,ig.game.sessionData.nickName+" "+ig.game.sessionData.lastName,26,fonts.font1);
this.showName.anchor.setTo(0.5);
this.showName.fill="#272159";
this.changeNameBtn.addChild(this.showName);
_SETTINGS.MoreGames.Enabled&&(this.moreBtn=ig.CallAsset.addFrame(0.15*this.gw,this.changeNameBtn.y,"ingame/buttons/more-games",{

},EntityClickBtn),this.moreBtn.moreGames(),this.gInGame.add(this.moreBtn));
this.logo=ig.CallAsset.addFrameImage(this.centerX,0.25*this.gh,"ingame/logo");

this.logo.anchor.setTo(0.5);
this.gInGame.add(this.logo);
this.gCont.add(this.gInGame);
ig.input.bind(ig.KEY.MWHEEL_DOWN,"scroll-down");
ig.input.bind(ig.KEY.MWHEEL_UP,"scroll-up")
},createReadPopUp:function(){
this.gRead=ig.game.addGroup(this.centerX,this.centerY,{

},EntityOpenStory);
this.gFront.add(this.gRead)
},update:function(){
ig.global.wm||(this.parent(),!this.pageReady&&!ig.game.transition.isClosed&&(this.pageReady=!0),this.fsBtn.update())
},draw:function(){
ig.global.wm||(this.parent(),this.fsBtn.draw())
}
})
});

ig.baked=!0;

ig.module("game.levels.mainmenu").requires("impact.image","game.entities.controllers.mainmenu-ctrl").defines(function(){
LevelMainmenu={
entities:[{
type:"EntityMainmenuCtrl",x:1028,y:84
}],layer:[{
name:"bg",width:9,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/splash/load-bg.png",repeat:!1,preRender:!0,distance:"1",tilesize:60,foreground:!1,data:[[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,
0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0]]
}]
};
LevelMainmenuResources=[new ig.Image("media/graphics/splash/load-bg.png")]
});
ig.baked=!0;

ig.module("game.entities.objects.content-text").requires("game.entities.addon.custom-text").defines(function(){
EntityContentText=EntityCustomText.extend({
clipProperty:{
x:0,y:0,width:0,height:0
},offsetY:0,oriY:0,init:function(b,c,d){
this.parent(b,c,d)
},clicking:function(){
if(this.isClicked&&!(this.size.y<this.clipProperty.height)){
var b=this.groupParent.toLocal(ig.game.pointer.pos.x,ig.game.pointer.pos.y),c=this.oriY+this.clipProperty.height,b=b.y-this.offsetY;
b>this.oriY?b=this.oriY:b+this.size.y<
c&&(b=c-this.size.y);
this.y=b
}
}
})
});
ig.baked=!0;

ig.module("game.entities.objects.content").requires("game.entities.addon.group","game.entities.objects.content-text").defines(function(){
EntityContent=EntityGroup.extend({
init:function(b,c,d){
this.parent(b,c,d);
this.create()
},create:function(){
this.isTweeningOut=this.onGoing=!1;
this.tweenMode="default";
this.curName=null;
this.bg=ig.CallAsset.addFrameImage(0,0,"ui/dialogue-box");
this.bg.anchor.setTo(0.5,0);
this.add(this.bg);
this.oriBoxSize={
x:this.bg.size.x,y:this.bg.size.y
};
this.showName=ig.game.addText(-250,
-100,"",28,fonts.font1);
this.showName.anchor.setTo(0.5);
this.showName.fill="white";
this.add(this.showName);
this.showText=ig.game.addText(0,0,"",23,fonts.font1);
this.showText.fill="black";
this.showText.wordWrap=!0;
this.showText.wordWrapWidth=0.75*this.bg.size.x;
this.add(this.showText)
},settingContent:function(){
this.data=curState().data;
var b=this.data.characterName.toLowerCase();
if(""==b||"none"==b)this.bg.frameName="ui/dialogue-box2",this.showName.setText("");
else{
this.bg.frameName="ui/dialogue-box";

this.showName.x=142;
this.showName.y=-66;
var c=_t(ig.game.charaNames[this.data.characterName],ig.game.sessionData.nickName,ig.game.sessionData.lastName);
this.showName.setText(c)
}this.tweenMode=b!=this.curName?"default":"none";
this.curName=b;
this.showText.oriY=this.showText.y;
this.bg.update();
b=this.data.content.replace(/n173/g,"\n");
b=b.replace(/n157/g,'"');
b=_t(b,ig.game.sessionData.nickName,ig.game.sessionData.lastName);
this.showText.clipProperty={
x:0,y:0,width:0.75*this.bg.size.x,height:0.4*this.bg.size.y
};

this.showText.setText(b);
this.showText.update();
this.showText.x=-210;
this.showText.y=-33*this.bg.scale.y;
this.oriText=this.showText.checkLines();
this.bg.y=-(0.5*this.oriBoxSize.y);
this.startText=this.isTweeningOut=!1;
this.curText="";
this.curTime=this.txtId=0;
this.txtSpeed=0.03;
this.showText.setText(this.curText);
this.showText.update();
this.tweenIn()
},update:function(){
this.parent();
curState().gamePaused||(this.startText&&(this.curText!=this.oriText?(this.curTime+=0.001*ig.game.customTime.physicsElapsedMS,
this.curTime>=this.txtSpeed&&(this.curText+=this.oriText[this.txtId],this.txtId++,this.curTime=0)):this.onGoing=this.startText=!1),this.showText.setText(this.curText))
},tweenIn:function(){
if(!this.onGoing)if(this.visible=!0,"default"==this.tweenMode){
this.scale.y=0;
var b=new ig.AddSignal(this);
b.add(function(){
this.startText=this.onGoing=!0
},this);
this.tweening({
scale:{
y:1
}
},0.3,b)
}else this.scale.y=1,this.startText=this.onGoing=!0
},tweenOut:function(){
this.onGoing||(this.tweenMode=curState().story.data[ig.GameData.sceneNo].characterName.toLowerCase()!=
this.curName?"default":"none","default"==this.tweenMode&&this.tweening({
scale:{
y:0
}
},0.3))
},tweening:function(b,c,d){
this.onGoing||(this.onGoing=!0,this.tweenOnComplete=new ig.AddSignal(this),d&&(this.tweenOnComplete=d),c=c?c:curState().defTweenSpeed,this.tweenObj=(new Tweener(this)).to(b,c).onComplete(function(){
this.onGoing=!1;
this.tweenOnComplete.dispatch()
}.bind(this)).start())
},finishInstantly:function(){
this.isTweeningOut||(this.curText=this.oriText,this.tweenObj&&this.tweenObj._running&&this.tweenObj.stop(!0))
},
draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.objects.scene-transition").requires("game.entities.addon.group").defines(function(){
EntitySceneTransition=EntityGroup.extend({
init:function(b,c,d){
this.parent(b,c,d);
this.setColor("black");
this.onGoing=!1;
this.tweenObj=null;
this.alpha=0
},setColor:function(b){
this.fill=b
},closeCurtain:function(b,c){
this.tweening({
alpha:1
},c,b)
},openCurtain:function(){
this.tweening({
alpha:0
})
},tweening:function(b,c,d){
this.onGoing||(c=c?c:curState().defTweenSpeed,this.tweenComplete=new ig.AddSignal(this),
d&&(this.tweenComplete=d),this.onGoing=!0,this.tweenObj=(new Tweener(this)).to(b,c).onComplete(function(){
this.onGoing=!1;
this.tweenComplete.dispatch()
}.bind(this)).start())
},draw:function(){
var b=ig.system.context;
b.save();
var c=ig.game.geom.rectangle(0,0,ig.system.width,ig.system.height);
ig.game.geomDebug.rect(c,this.fill,this.alpha);
b.restore();
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.objects.content-button").requires("game.entities.addon.sprite").defines(function(){
EntityContentButton=EntitySprite.extend({
idx:0,init:function(b,c,d){
this.parent(b,c,d)
},setProperties:function(b){
this.parent(b);
this.clickColor="#764ebf";
this.visible=this.inputEnabled=this.isTweeningOut=this.onGoing=!1;
this.anchor.setTo(0.5);
this.showText=ig.game.addText(0,-3,"",25,fonts.font1);
this.showText.anchor.setTo(0.5);
this.showText.fill="white";
this.addChild(this.showText);
this.onClick.add(this.clickThis,
this);
this.onRelease.add(this.releaseThis,this)
},createGain:function(b,c){
var d=ig.game.addGroup(this.x+0.3*this.size.x,this.y,{
typeId:b,quantity:c
},EntityGains);
curState().gScene.gGain.add(d)
},clickThis:function(){
!ig.game.transition.isClosed&&this.isClicked&&(this.frameName="ui/button-answer-clicked",this.showText.fill=this.clickColor,curState().timeEvent.add(0.1,function(){
this.released()
},this))
},releaseThis:function(){
this.isClicked||(this.frameName="ui/button-answer",this.showText.fill="white",
this.buttonAction())
},tweenIn:function(){
var b={
scale:{
y:1
},x:this.x,y:this.y
};
this.setScale(this.scale.x,0);
this.visible=!0;
this.onGoing=!1;
var c=new ig.AddSignal;
c.add(function(){
this.inputEnabled=!0;
curState().timeEvent.add(0.1,function(){

},this)
},this);
this.tweening(b,0.2,c)
},tweenOut:function(){
this.tweening({
scale:{
y:0
}
},0.2)
},tweening:function(b,c,d){
this.onGoing||(this.onGoing=!0,c=c?c:curState().defTweenSpeed,this.tweenComplete=new ig.AddSignal(this),d&&(this.tweenComplete=d),this.tweenObj=
(new Tweener(this)).to(b,c).onComplete(function(){
this.onGoing=!1;
this.tweenComplete.dispatch()
}.bind(this)).start())
},finishInstantly:function(){
this.isTweeningOut||this.tweenObj&&this.tweenObj._running&&this.tweenObj.stop(!0)
},settingBtn:function(){
this.data=curState().data.buttons[this.idx];
this.isTweeningOut=this.inputEnabled=this.onGoing=!1;
this.showText.setText(this.data.text)
},checkGain:function(){
if(0<this.data.fame){
var b=this.data.fame;
this.createGain("heart",b)
}0<this.data.wealth&&(b=this.data.wealth,
this.createGain("dia",b))
},buttonAction:function(){
switch(this.data.actionNo){
case -1:ig.game.sessionData.savedScene[ig.GameData.storyId]=0;
ig.game.save("savedScene",ig.game.sessionData.savedScene);
!ig.GameData.unlockAll&&curState().data.no==_STORIES[ig.GameData.storyId].trueEndId&&(ig.game.sessionData.openStage++,ig.game.save("openStage",ig.game.sessionData.openStage));
ig.game.disableBtns();
curState().bgmStop();
ig.game.changePage(LevelMainmenu);
break;
case 0:ig.game.sessionData.heart+=this.data.fame;

ig.game.sessionData.diamond+=this.data.wealth;
ig.game.save("heart",ig.game.sessionData.heart);
ig.game.save("diamond",ig.game.sessionData.diamond);
this.checkGain();
curState().checkNextScene(this.data.scene);
curState().changeScene();
break;
case 1:curState().checkNextScene(this.data.scene);
ig.game.disableBtns();
ig.game.changePage(LevelAppearance);
break;
case 2:curState().checkNextScene(this.data.scene);
ig.game.disableBtns();
ig.game.changePage(LevelTxtMsg);
break;
case 3:ig.game.sessionData.heart+=this.data.fame,
ig.game.sessionData.diamond+=this.data.wealth,ig.game.sessionData.costumeId=this.idx,ig.game.save("heart",ig.game.sessionData.heart),ig.game.save("diamond",ig.game.sessionData.diamond),ig.game.save("costumeId",this.idx),this.checkGain(),ig.game.charas.Harlow.costume=ig.game.designOptions.Harlow.costume[this.idx],curState().checkNextScene(this.data.scene),curState().changeScene()
}
}
});
EntityGains=EntityGroup.extend({
typeId:"heart",quantity:0,onGoing:!1,init:function(b,c,d){
this.parent(b,c,d);
this.create()
},
create:function(){
this.icon=ig.CallAsset.addFrameImage(0,0,"ingame/icon-"+this.typeId);
this.icon.anchor.setTo(0,0.5);
this.icon.setScale(0.8);
this.add(this.icon);
this.desc=ig.game.addText(this.icon.x+(this.icon.size.x+5),-3,"+ "+this.quantity,28,fonts.font1);
this.desc.anchor.setTo(0,0.5);
this.desc.fill="white";
this.add(this.desc);
this.tweenOut()
},tweenOut:function(){
if(!this.onGoing){
this.onGoing=!0;
var b=this.y-50;
(new Tweener(this)).to({
alpha:0,y:b
},1.5).onComplete(function(){
this.kill()
}.bind(this)).start()
}
}
})
});

ig.baked=!0;

ig.module("game.entities.objects.scene").requires("game.entities.addon.group","game.entities.objects.content","game.entities.objects.scene-transition","game.entities.objects.content-button").defines(function(){
EntityScene=EntityGroup.extend({
init:function(b,c,d){
this.parent(b,c,d);
this.data=curState().story.data[ig.GameData.sceneNo];
this.bgmId="";
this.bgmVol=ig.game.sessionData.bgmVol;
this.tweenBgmVol=null;
this.charas=[];
for(b=0;
2>b;
b++)c=ig.game.addGroup(curState().centerX,curState().centerY,{

},
EntityChara),this.add(c),this.charas.push(c);
this.dialogueBox=ig.game.addGroup(curState().centerX,0.63*curState().gh,{

},EntityContent);
this.add(this.dialogueBox);
this.transitionBg=ig.game.addGroup(0,0,{

},EntitySceneTransition);
this.add(this.transitionBg);
if(!this.data.bg||""==this.data.bg||"none"==this.data.bg)this.transitionBg.alpha=1;
this.buttons=[];
for(b=0;
4>b;
b++)c=ig.CallAsset.addFrame(0,0,"ui/button-answer",{

},EntityContentButton),c.anchor.setTo(0.5),c.x=this.dialogueBox.x,c.y=this.dialogueBox.y+
85+1.2*b*c.size.y,c.idx=b,this.add(c),this.buttons.push(c);
this.gGain=ig.game.addGroup();
this.add(this.gGain)
},prepareNextScene:function(){
this.tweenOut();
var b=curState().story.data[ig.GameData.sceneNo];
this.bgmId!=b.soundDatas.bgm&&this.bgmId&&(""!=this.bgmId&&"none"!=this.bgmId&&csound.sfxIsPlaying(this.bgmId))&&(b=curState().defTweenSpeed,this.tweenBgmVol=(new Tweener(this)).to({
bgmVol:0
},b).onComplete(function(){
csound.sfxStop(this.bgmId);
if((this.bgmId=curState().story.data[ig.GameData.sceneNo].soundDatas.bgm)&&
"none"!=this.bgmId&&""!=this.bgmId)csound.sfxPlay(this.bgmId),curState().bgmVolume(ig.game.sessionData.bgmVol);
this.bgmVol=ig.game.sessionData.bgmVol;
this.tweenBgmVol=null
}.bind(this)).onUpdate(function(){
curState().bgmVolume(this.bgmVol)
}.bind(this)).start())
},preChangeScene:function(){
this.data=curState().story.data[ig.GameData.sceneNo];
ig.GameData.sceneId=this.data.no;
if(this.bgmId!=this.data.soundDatas.bgm&&(this.bgmId=this.data.soundDatas.bgm)&&"none"!=this.bgmId&&""!=this.bgmId&&!csound.sfxIsPlaying(this.bgmId))csound.sfxPlay(this.bgmId),
curState().bgmVolume(ig.game.sessionData.bgmVol);
var b=ig.game.bgImages[this.data.bg],c=new ig.AddSignal(this);
if(curState().bg.bgImage!=b){
c.add(function(){
this.changeScene();
this.transitionBg.openCurtain()
},this);
var b="black",d=curState().defTweenSpeed,f=ig.GameData.whiteScreenMode[ig.GameData.storyId];
f||(ig.GameData.whiteScreenMode[ig.GameData.storyId]=[],f=[]);
for(var e=0;
e<f.length;
e++){
var g=f[e];
g.sceneNo==this.data.no&&(b=g.color,d=g.timer)
}this.visible||(b="black");
curState().bg.baseColor=
"black";
this.transitionBg.setColor(b);
this.transitionBg.closeCurtain(c,d)
}else this.changeScene()
},changeScene:function(){
var b=this.data.soundDatas.sfx;
b.in&&""!=b.in&&"none"!=b.in&&csound.sfxPlay(b.in);
ig.game.sessionData.savedScene[ig.GameData.storyId]=ig.GameData.sceneNo;
ig.game.save("savedScene",ig.game.sessionData.savedScene);
0==ig.GameData.storyId&&curState().data.no==ig.GameData.sceneWithShootingStar?(curState().isShowingStar=!0,curState().drawShootingStar()):curState().isShowingStar&&(curState().isShowingStar=
!1);
this.isTweeningOut=!1;
curState().bg.setData();
for(var c=this.data.charaDatas,b=0;
b<this.charas.length;
b++){
var d=this.charas[b];
d.visible=!1;
b<c.length&&(d.visible=!0,d.imgData=c[b],d.configureChara())
}this.dialogueBox.settingContent();
for(b=0;
b<this.buttons.length;
b++)c=this.buttons[b],c.visible=!1,b<this.data.buttons.length&&(c.settingBtn(),c.inputEnabled=!1,1<this.data.buttons.length&&(d=0.15*(b+1),c.onGoing=!0,curState().timeEvent.add(d,function(){
this.tweenIn()
},this.buttons[b])));
curState().startScene&&
(curState().startScene=!1)
},tweenOut:function(){
this.isTweeningOut=!0;
var b=this.data.soundDatas.sfx;
b.out&&""!=b.out&&"none"!=b.out&&csound.sfxPlay(b.out);
for(var c=this.data.charaDatas,b=0;
b<this.charas.length;
b++){
var d=this.charas[b];
b<c.length&&d.tweenOut()
}this.dialogueBox.tweenOut();
for(b=0;
b<this.buttons.length;
b++)c=this.buttons[b],b<this.data.buttons.length&&1<this.data.buttons.length&&c.tweenOut()
},checkOnGoing:function(){
for(var b=!1,c=0;
c<this.charas.length;
c++)this.charas[c].onGoing&&
(b=!0);
this.dialogueBox.onGoing&&(b=!0);
for(c=0;
c<this.buttons.length;
c++)this.buttons[c].onGoing&&(b=!0);
this.tweenBgmVol&&this.tweenBgmVol._running&&(b=!0);
return b
},finishAllOnGoing:function(){
for(var b=this.data.charaDatas,c=0;
c<this.charas.length;
c++){
var d=this.charas[c];
c<b.length&&d.finishInstantly()
}this.dialogueBox.finishInstantly();
for(c=0;
c<this.buttons.length;
c++)b=this.buttons[c],c<this.data.buttons.length&&1<this.data.buttons.length&&b.finishInstantly();
this.tweenBgmVol&&this.tweenBgmVol._running&&
this.tweenBgmVol.stop(!0)
},update:function(){
this.parent();
this.isTweeningOut&&!this.checkOnGoing()&&(this.preChangeScene(),this.isTweeningOut=!1)
}
})
});
ig.baked=!0;

ig.module("game.entities.objects.background").requires("game.entities.addon.sprite").defines(function(){
EntityBackground=EntitySprite.extend({
bgImage:"",panning:"none",init:function(b,c,d){
this.bgImage="";
this.parent(b,c,d);
this.panning=curState().data.bgPanning;
this.onGoing=!1;
this.inputEnabled=!0;
this.onClick.add(this.clickBg,this);
this.baseColor="black";
this.data=curState().data
},clickBg:function(){
if(!ig.game.transition.isClosed){
var b=curState().gScene;
b.transitionBg.onGoing||(b.checkOnGoing()?
b.finishAllOnGoing():(this.data=curState().data,1==this.data.buttons.length&&curState().gScene.buttons[0].buttonAction()))
}
},setData:function(){
var b=curState().data,c=b.bg,d=ig.game.bgImages[c];
this.data=b;
if(d!=this.bgImage)if(this.bgImage=d,""!=c&&"none"!=c){
this.alpha=1;
if(c=imgCache[d])path=c.path.img;
else throw"Image is not found";
this.setProperties(path);
this.position.setTo(0,0)
}else this.alpha=0;
b=b.bgPanning;
b!=this.panning&&(this.moveBg(b),this.panning=b)
},moveBg:function(b,c){
if(!this.onGoing){
this.tweenComplete=
c?c:new ig.AddSignal(this);
if("left"==b)var d=0;
else if("right"==b)d=curState().gw-this.size.x;
else{
this.onGoing=!1;
return
}this.onGoing=!0;
this.tweenObj=(new Tweener(this)).to({
x:d
},0.3).onComplete(function(){
this.onGoing=!1;
this.tweenComplete.dispatch()
}.bind(this)).start()
}
},draw:function(){
var b=ig.system.context;
b.save();
var c=ig.game.geom.rectangle(0,0,ig.system.width,ig.system.height);
ig.game.geomDebug.rect(c,this.baseColor,1);
b.restore();
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.objects.chara").requires("game.entities.addon.group").defines(function(){
EntityChara=EntityGroup.extend({
imgData:{

},init:function(b,c,d){
this.parent(b,c,d);
this.create()
},create:function(){
this.onGoing=!1;
this.animId=this.charaSheet=this.charaId="";
this.isTweeningOut=!1;
this.tweenObj=null;
this.countShaking=15;
this.bgId="";
this.charImage=ig.CallAsset.addFrame(0,0,"harlow-casual/0");
this.charImage.anchor.setTo(0.5,0);
this.charImage.x=0.5*this.charImage.size.x;
this.bgImage=ig.CallAsset.addFrame(0,
0,"ui/blue-neutral");
this.bgImage.anchor.setTo(0.5,1);
this.bgImage.x=this.charImage.x;
this.bgImage.y=this.charImage.y+this.charImage.size.y*(1-this.charImage.anchor.y);
this.add(this.bgImage);
this.add(this.charImage)
},configureChara:function(){
this.scale.setTo(1);
this.alpha=1;
this.isTweeningOut=!1;
this.bgImage.visible=!1;
this.charImage.visible=!1;
if(this.imgData.enabled){
this.charImage.visible=!0;
var b=ig.game.charas[this.imgData.charaId][this.imgData.imgName],c=ig.game.animations[this.imgData.charaId][this.imgData.imgName],
d=null;
if(this.charaId!=this.imgData.charaId||this.charaSheet!=b){
this.charImage.setProperties(imgCache[b].path.img);
this.charImage.animData={

};
for(var f={

},e=Object.keys(c),g=0;
g<e.length;
g++){
var l=c[e[g]],n=l.sequence;
f[e[g]]=[];
for(var j=0;
j<n.length;
j++)f[e[g]].push(b+"/"+n[j]);
n=f[e[g]];
this.charImage.animData[e[g]]={
data:l,seq:n
};
this.charImage.addAnim(e[g],l.timer,n,!0).onComplete.add(function(){
this.animData[this.currentPlay].data.stop||curState().timeEvent.add(this.animData[this.currentPlay].data.loopDelay,
function(){
this.playAnim(this.currentPlay)
},this)
},this.charImage)
}if(""==this.imgData.tweenIn.type||"none"==this.imgData.tweenIn.type)d=this.imgData.tweenIn.type,this.imgData.tweenIn.type="default";
else if("toRight"==this.imgData.tweenIn.type||"toLeft"==this.imgData.tweenIn.type||"flipImg"==this.imgData.tweenIn.type)d=this.imgData.tweenIn.type,this.imgData.tweenIn.type="default";
this.animId=this.imgData.animId;
this.charaId=this.imgData.charaId;
this.charaSheet=b;
this.charImage.frameName=f[this.imgData.animId][0];

this.charImage.update()
}this.charImage.scale.setTo(this.imgData.scale.x,this.imgData.scale.y);
this.charImage.x=0.5*this.charImage.size.x;
this.charImage.y=0.01;
this.imgData.charaBg&&""!=this.imgData.charaBg&&"none"!=this.imgData.charaBg&&(this.bgImage.visible=!0,this.imgData.charaBg!=this.bgId&&(this.bgImage.frameName="ui/"+ig.game.backImages[this.imgData.charaBg],this.bgImage.setFrame(),this.bgImage.setProperty()),this.bgImage.x=this.charImage.x,this.bgImage.y=this.charImage.y+this.charImage.size.y*
(1-this.charImage.anchor.y),this.bgId=this.imgData.charaBg);
this.y=this.imgData.y;
this.x=this.imgData.x;
this.charImage.currentPlay!=this.imgData.animId&&this.charImage.playAnim(this.imgData.animId);
this.oriTweenIn=d;
this.tweenIn()
}
},tweenIn:function(){
var b=new ig.AddSignal(this);
b.add(function(){
this.oriTweenIn?(this.imgData.tweenIn.type=this.oriTweenIn,this.oriTweenIn=null,this.tweenIn()):(this.imgData.isShaking&&(this.countShaking=15,this.tweenShaking()),this.imgData.isJumping&&this.tweenJumping())
},
this);
if(!this.imgData.tweenIn.type||"none"==this.imgData.tweenIn.type||""==this.imgData.tweenIn.type)b.dispatch();
else{
switch(this.imgData.tweenIn.type){
case "default":this.alpha=0;
var c={
alpha:1
};
break;
case "fromLeft":c=0.5*this.charImage.size.x;
this.bgImage.visible&&(c-=0.5*this.charImage.size.x-0.5*this.bgImage.size.x);
var c=-(0.5*this.charImage.size.x)-c,d=this.imgData.y+0.001;
this.position.setTo(c,d);
c={
x:this.imgData.x
};
break;
case "fromRight":c=0.5*this.charImage.size.x;
this.bgImage.visible&&
(c-=0.5*this.charImage.size.x-0.5*this.bgImage.size.x);
c=curState().gw+(0.5*this.charImage.size.x+c);
d=this.imgData.y+0.001;
this.position.setTo(c,d);
c={
x:this.imgData.x
};
break;
case "toRight":c=0.5*this.charImage.size.x;
this.bgImage.visible&&(c-=0.5*this.charImage.size.x-0.5*this.bgImage.size.x);
c=curState().gw+(0.5*this.charImage.size.x+c);
d=this.imgData.y+0.001;
c={
x:c,y:d
};
break;
case "toLeft":c=0.5*this.charImage.size.x;
this.bgImage.visible&&(c-=0.5*this.charImage.size.x-0.5*this.bgImage.size.x);

c=-(0.5*this.charImage.size.x)-c;
d=this.imgData.y+0.001;
c={
x:c,y:d
};
break;
case "flipImg":c={
charImage:{
scale:{
x:-1*this.charImage.scale.x
}
}
}
}this.tweening(c,this.imgData.tweenIn.timer,b)
}
},tweenOut:function(){
this.isTweeningOut=!0;
if(this.imgData.tweenOut.type&&!("none"==this.imgData.tweenOut.type||""==this.imgData.tweenOut.type)){
switch(this.imgData.tweenOut.type){
case "default":var b={
alpha:0
};
break;
case "toRight":b=0.5*this.charImage.size.x;
this.bgImage.visible&&(b-=0.5*this.charImage.size.x-0.5*
this.bgImage.size.x);
var b=curState().gw+(0.5*this.charImage.size.x+b),c=this.imgData.y+0.001,b={
x:b,y:c
};
break;
case "toLeft":b=0.5*this.charImage.size.x;
this.bgImage.visible&&(b-=0.5*this.charImage.size.x-0.5*this.bgImage.size.x);
b=-(0.5*this.charImage.size.x)-b;
c=this.imgData.y+0.001;
b={
x:b,y:c
};
break;
case "flipImg":b={
charImage:{
scale:{
x:-1*this.charImage.scale.x
}
}
}
}this.tweening(b,this.imgData.tweenOut.timer)
}
},tweening:function(b,c,d){
this.onGoing||(this.onGoing=!0,this.tweenOnComplete=new ig.AddSignal(this),
d&&(this.tweenOnComplete=d),c=c?c:curState().defTweenSpeed,this.tweenObj=(new Tweener(this)).to(b,c).onComplete(function(){
this.onGoing=!1;
this.tweenOnComplete.dispatch()
}.bind(this)).start())
},tweenShaking:function(){
if(!(0>=this.countShaking)){
this.onGoing=!0;
var b=0.5*this.charImage.size.x+ig.game.rnd.realInRange(-3,3),c=ig.game.rnd.realInRange(-3,3);
1==this.countShaking&&(b=0.5*this.charImage.size.x,c=0.01);
this.tweenObj=(new Tweener(this.charImage)).to({
x:b,y:c
},0.02).onComplete(function(){
this.onGoing=
!1;
this.countShaking--;
this.tweenShaking()
}.bind(this)).start()
}
},tweenJumping:function(){
this.onGoing=!0;
var b=this.charImage.y-30;
this.tweenObj=(new Tweener(this.charImage)).to({
y:b
},0.1).onComplete(function(){
this.onGoing=!1
}.bind(this)).yoyo(!0).repeat(1).start()
},finishInstantly:function(){
if(this.isTweeningOut)this.tweenObj&&this.tweenObj._running&&this.tweenObj.stop(!0);
else if(this.tweenObj&&this.tweenObj._running)if(this.imgData.isShaking){
var b=this.imgData.isShaking;
this.imgData.isShaking=
!1;
0<this.countShaking&&(this.countShaking=0);
this.tweenObj.stop(!0);
this.charImage.x=0.5*this.charImage.size.x;
this.charImage.y=0.01;
this.imgData.isShaking=b
}else this.imgData.isJumping?(b=this.imgData.isJumping,this.imgData.isJumping=!1,this.tweenObj.stop(!0),this.imgData.isJumping=b,this.charImage.x=0.5*this.charImage.size.x,this.charImage.y=0.01):this.tweenObj.stop(!0)
}
})
});
ig.baked=!0;

ig.module("game.entities.objects.draw-manual").requires("game.entities.addon.group").defines(function(){
EntityDrawManual=EntityGroup.extend({
nodeList:[],lineList:[],pollInterval:0.01,pollMaxDuration:0.15,maxPollInterval:0.1,nodeMinDistance:16,pollFlag:!1,hidden:!1,preventSlashes:!1,control:null,pointer:null,init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.control=curState();
this.pointer=ig.game.pointer
},draw:function(){
if(!this.hidden){
this.parent();
for(var b=0;
b<this.lineList.length;
b++)this.drawLineFromNodeList(this.lineList[b]);

this.drawLineFromNodeList(this.nodeList)
}
},update:function(){
this.parent();
if(!this.control.gamePaused){
for(var b=ig.system.clock.delta(),c=b%this.pollInterval;
0<this.nodeList.length;
){
var d=this.nodeList[0];
if(b-c-(d.time-d.remainder)>=this.pollMaxDuration)this.nodeList.splice(0,1),0<this.nodeList.length&&this.nodeList[0].setPrev(null);
else break
}for(var f=0;
f<this.lineList.length;
){
for(var e=this.lineList[f];
0<e.length;
)if(d=e[0],b-c-(d.time-d.remainder)>=this.pollMaxDuration)e.splice(0,1),0<e.length&&
e[0].setPrev(null);
else break;
0==e.length?this.lineList.splice(0,1):f++
}if(this.pollFlag&&!(0<this.nodeList.length&&(d=this.nodeList[this.nodeList.length-1],b-(d.time-d.remainder)<this.pollInterval)))if(f=this.pointer,!(0<this.nodeList.length&&(d=this.nodeList[this.nodeList.length-1],e=f.x-d.x,d=f.y-d.y,e*e+d*d<this.nodeMinDistance)))b=new GameTrailNode(f.x,f.y,b,c),0<this.nodeList.length&&(d=this.nodeList[this.nodeList.length-1],d.setNext(b),b.setPrev(d)),this.nodeList.push(b)
}
},detectActivation:function(){
if(this.pollFlag)ig.input.released("click")&&
(this.pollFlag=!1);
else if(ig.input.state("click"))return this.pollFlag=!0,0<this.nodeList.length&&this.lineList.push(this.nodeList),this.nodeList=[],!0;
return!1
},activate:function(){
this.pollFlag=!0;
0<this.nodeList.length&&this.lineList.push(this.nodeList);
this.nodeList=[]
},deactivate:function(){
this.pollFlag=!1
},drawLineFromNodeList:function(b){
if(b&&!(1>=b.length)){
var c=ig.system.context;
c.save();
c.lineWidth=2;
c.strokeStyle="rgba(255,255,255,0.5)";
for(var d=12,f=0;
f<b.length;
f++){
var e=b[f],g=
ig.system.clock.delta()-e.time,g=g/this.pollMaxDuration;
1<g&&(g=1);
g=1-g;
e.t=g;
e.w=d*g
}c.beginPath();
e=b[0];
g=e.x-e.dx*e.w;
e=e.y-e.dy*e.w;
c.moveTo(g,e);
for(f=0;
f<b.length-1;
f++)e=b[f],g=e.x+e.ndx*e.w,e=e.y+e.ndy*e.w,c.lineTo(g,e);
e=b[b.length-1];
d>e.l&&(d=e.l);
g=e.x+e.ndx*e.w-e.dx*d;
e=e.y+e.ndy*e.w-e.dy*d;
c.lineTo(g,e);
e=b[b.length-1];
g=e.x+e.dx*e.w;
e=e.y+e.dy*e.w;
c.lineTo(g,e);
e=b[b.length-1];
g=e.x-e.ndx*e.w-e.dx*d;
e=e.y-e.ndy*e.w-e.dy*d;
c.lineTo(g,e);
for(f=b.length-2;
0<=f;
f--)e=b[f],g=e.x-e.ndx*
e.w,e=e.y-e.ndy*e.w,c.lineTo(g,e);
c.closePath();
c.fillStyle="rgba(127,127,127,0.75)";
c.fill();
d=8;
for(f=0;
f<b.length;
f++)e=b[f],g=ig.system.clock.delta()-e.time,g/=this.pollMaxDuration,1<g&&(g=1),g-=1,e.t=g,e.w=d*g*g;
c.beginPath();
e=b[0];
g=e.x-e.dx*e.w;
e=e.y-e.dy*e.w;
c.moveTo(g,e);
for(f=0;
f<b.length-1;
f++)e=b[f],g=e.x+e.ndx*e.w,e=e.y+e.ndy*e.w,c.lineTo(g,e);
e=b[b.length-1];
d>e.l&&(d=e.l);
g=e.x+e.ndx*e.w-e.dx*d;
e=e.y+e.ndy*e.w-e.dy*d;
c.lineTo(g,e);
e=b[b.length-1];
g=e.x+e.dx*e.w;
e=e.y+e.dy*e.w;
c.lineTo(g,
e);
e=b[b.length-1];
g=e.x-e.ndx*e.w-e.dx*d;
e=e.y-e.ndy*e.w-e.dy*d;
c.lineTo(g,e);
for(f=b.length-2;
0<=f;
f--)e=b[f],g=e.x-e.ndx*e.w,e=e.y-e.ndy*e.w,c.lineTo(g,e);
c.closePath();
c.fillStyle="rgb(255,255,255)";
c.fill();
c.restore()
}
},drawSmoothedLine:function(b){
if(b&&!(2>=b.length)){
var c=ig.system.context;
c.save();
for(var d=12,f=0;
f<b.length;
f++){
var e=b[f],g=ig.system.clock.delta()-e.time,g=g/this.pollMaxDuration;
1<g&&(g=1);
g=1-g;
e.t=g;
e.w=d*g
}c.beginPath();
var e=b[0],g=e.x-e.dx*e.w,l=e.y-e.dy*e.w;
c.moveTo(g,
l);
var e=b[1],g=e.x+e.ndx*e.w,l=e.y+e.ndy*e.w,n=b[2],j=e.w,j=n.l/2;
j>n.l/2&&(j=n.l/2);
1>j?c.lineTo(g,l):c.quadraticCurveTo(g,l,g+n.dx*j,l+n.dy*j);
for(f=2;
f<b.length-1;
f++)e=b[f],j=e.l/2,j>e.l/2&&(j=e.l/2),1>j&&(j=0),g=e.x+e.ndx*e.w-e.dx*j,l=e.y+e.ndy*e.w-e.dy*j,c.lineTo(g,l),g=e.x+e.ndx*e.w,l=e.y+e.ndy*e.w,n=b[f+1],j=n.l/2,j>n.l/2&&(j=n.l/2),1>j?c.lineTo(g,l):c.quadraticCurveTo(g,l,g+n.dx*j,l+n.dy*j);
e=b[b.length-1];
j=d;
j>e.l/2&&(j=e.l/2);
1>j&&(j=0);
g=e.x+e.ndx*e.w-e.dx*j;
l=e.y+e.ndy*e.w-e.dy*j;
c.lineTo(g,
l);
e=b[b.length-1];
g=e.x+e.dx*e.w;
l=e.y+e.dy*e.w;
c.lineTo(g,l);
e=b[b.length-1];
g=e.x-e.ndx*e.w-e.dx*j;
l=e.y-e.ndy*e.w-e.dy*j;
c.lineTo(g,l);
for(f=b.length-2;
2<=f;
f--)e=b[f],l=b[f+1],j=l.l/2,j>l.l/2&&(j=l.l/2),1>j&&(j=0),g=e.x-e.ndx*e.w+l.dx*j,l=e.y-e.ndy*e.w+l.dy*j,c.lineTo(g,l),g=e.x-e.ndx*e.w,l=e.y-e.ndy*e.w,j=e.l/2,j>e.l/2&&(j=e.l/2),1>j?c.lineTo(g,l):c.quadraticCurveTo(g,l,g-e.dx*j,l-e.dy*j);
e=b[1];
l=b[2];
j=l.l/2;
j>l.l/2&&(j=l.l/2);
1>j&&(j=0);
g=e.x-e.ndx*e.w+l.dx*j;
l=e.y-e.ndy*e.w+l.dy*j;
c.lineTo(g,
l);
g=e.x-e.ndx*e.w;
l=e.y-e.ndy*e.w;
f=b[0].x-b[0].dx*b[0].w;
e=b[0].y-b[0].dy*b[0].w;
c.quadraticCurveTo(g,l,f,e);
c.closePath();
c.fillStyle="rgba(127,127,127,0.75)";
c.fill();
d=8;
for(f=0;
f<b.length;
f++)e=b[f],g=ig.system.clock.delta()-e.time,g/=this.pollMaxDuration,1<g&&(g=1),g=1-g,e.t=g,e.w=d*g*g;
c.beginPath();
e=b[0];
g=e.x-e.dx*e.w;
l=e.y-e.dy*e.w;
c.moveTo(g,l);
e=b[1];
g=e.x+e.ndx*e.w;
l=e.y+e.ndy*e.w;
n=b[2];
j=n.l/2;
j>n.l/2&&(j=n.l/2);
1>j?c.lineTo(g,l):c.quadraticCurveTo(g,l,g+n.dx*j,l+n.dy*j);
for(f=2;
f<
b.length-1;
f++)e=b[f],j=e.l/2,j>e.l/2&&(j=e.l/2),1>j&&(j=0),g=e.x+e.ndx*e.w-e.dx*j,l=e.y+e.ndy*e.w-e.dy*j,c.lineTo(g,l),g=e.x+e.ndx*e.w,l=e.y+e.ndy*e.w,n=b[f+1],j=n.l/2,j>n.l/2&&(j=n.l/2),1>j?c.lineTo(g,l):c.quadraticCurveTo(g,l,g+n.dx*j,l+n.dy*j);
e=b[b.length-1];
j=d;
j>e.l/2&&(j=e.l/2);
1>j&&(j=0);
g=e.x+e.ndx*e.w-e.dx*j;
l=e.y+e.ndy*e.w-e.dy*j;
c.lineTo(g,l);
e=b[b.length-1];
g=e.x+e.dx*e.w;
l=e.y+e.dy*e.w;
c.lineTo(g,l);
e=b[b.length-1];
g=e.x-e.ndx*e.w-e.dx*j;
l=e.y-e.ndy*e.w-e.dy*j;
c.lineTo(g,l);
for(f=b.length-
2;
2<=f;
f--)e=b[f],l=b[f+1],j=l.l/2,j>l.l/2&&(j=l.l/2),1>j&&(j=0),g=e.x-e.ndx*e.w+l.dx*j,l=e.y-e.ndy*e.w+l.dy*j,c.lineTo(g,l),g=e.x-e.ndx*e.w,l=e.y-e.ndy*e.w,j=e.l/2,j>e.l/2&&(j=e.l/2),1>j?c.lineTo(g,l):c.quadraticCurveTo(g,l,g-e.dx*j,l-e.dy*j);
e=b[1];
l=b[2];
j=l.l/2;
j>l.l/2&&(j=l.l/2);
1>j&&(j=0);
g=e.x-e.ndx*e.w+l.dx*j;
l=e.y-e.ndy*e.w+l.dy*j;
c.lineTo(g,l);
g=e.x-e.ndx*e.w;
l=e.y-e.ndy*e.w;
f=b[0].x-b[0].dx*b[0].w;
e=b[0].y-b[0].dy*b[0].w;
c.quadraticCurveTo(g,l,f,e);
c.closePath();
c.fillStyle="rgb(255,255,255)";

c.fill();
c.restore()
}
},rayCircleIntersect:function(b,c,d,f){
var e=0,g=0,e=c.x-b.x,g=c.y-b.y,l=0;
c=b.x-d.x;
l=b.y-d.y;
b=e*e+g*g;
e=2*(c*e+l*g);
g=e*e-4*b*(c*c+l*l-f*f);
return!(0>g)&&(g=Math.sqrt(g),f=(-e-g)/(2*b),e=(-e+g)/(2*b),0<=f&&1>=f||0<=e&&1>=e||0>f&&1<e)?!0:!1
},hide:function(){
this.hidden=!0
},show:function(){
this.hidden=!1
}
});
GameTrailNode=ig.Class.extend({
x:0,y:0,time:0,remainder:0,prev:null,next:null,l:0,w:1,dx:0,dy:0,adx:0,ady:0,ndx:0,ndy:0,init:function(b,c,d,f){
this.x=b;
this.y=c;
this.time=
d;
this.remainder=f
},setNext:function(b){
this.next=b;
b=this.next.x-this.x;
var c=this.next.y-this.y,d=Math.sqrt(b*b+c*c);
this.l=d;
this.next.l=d;
this.next.dx=b/d;
this.next.dy=c/d;
this.next.ndx=-this.next.dy;
this.next.ndy=this.next.dx;
this.prev?(this.adx=(this.dx+this.next.dx)/2,this.ady=(this.dy+this.next.dy)/2,this.ndx=-this.ady,this.ndy=this.adx):(this.adx=this.next.dx,this.ady=this.next.dy,this.ndx=-this.ady,this.ndy=this.adx,this.dx=this.next.dx,this.dy=this.next.dy)
},setPrev:function(b){
this.prev=
b
}
})
});
ig.baked=!0;

ig.module("game.entities.controllers.vn-ctrl").requires("game.entities.addon.page-controller","game.entities.objects.scene","game.entities.objects.background","game.entities.objects.chara","game.entities.objects.draw-manual").defines(function(){
EntityVnCtrl=EntityPageController.extend({
init:function(){
this.parent();
ig.global.wm||(this.name="vn-ctrl",this.create())
},create:function(){
ig.soundHandler.bgmPlayer.stop(ig.soundHandler.bgmPlayer.soundList.background);
this.pageReady=!1;
this.story=_STORIES[ig.GameData.storyId];

this.data=this.story.data[ig.GameData.sceneNo];
this.defTweenSpeed=0.3;
this.gameStart=this.startScene=!0;
this.isShowingStar=this.gameOver=this.gamePaused=!1;
this.gInGame=ig.game.addGroup();
this.createGreyBg();
this.gPause=ig.game.addGroup(this.centerX,this.centerY,{

},EntityOptions);
this.gPause.pauseFunction();
this.gFront.add(this.gPause);
var b=ig.game.bgImages[this.data.bg],c=b,d=1;
if(!b||""==b||"none"==b)b=c=ig.game.bgImages.clothesShop,d=0;
this.bg=ig.CallAsset.addSprite(0,0,c,{
bgImage:b,alpha:d
},
EntityBackground);
this.gBG.add(this.bg);
this.shootingStar=ig.game.addGroup(0,0,{

},EntityDrawManual);
this.gBG.add(this.shootingStar);
this.shootingStar.ready();
this.gScene=ig.game.addGroup(0,0,{

},EntityScene);
this.gInGame.add(this.gScene);
this.pauseBtn=ig.CallAsset.addFrame(this.gw,0,"ingame/buttons/settings",{

},EntityClickBtn);
this.pauseBtn.x-=0.8*this.pauseBtn.size.x;
this.pauseBtn.y+=0.7*this.pauseBtn.size.y;
this.pauseBtn.onStartClick.add(function(){
this.gamePaused=!0;
this.greyBg.visible=!0
},this);

this.pauseBtn.onClick.add(function(){
this.gPause.appear()
},this);
this.gInGame.add(this.pauseBtn);
this.storyBox=ig.CallAsset.addFrame(5,this.pauseBtn.y,"ingame/story");
this.storyBox.anchor.setTo(0.5);
this.storyBox.x+=0.5*this.storyBox.size.x;
this.gInGame.add(this.storyBox);
b=_t(_STRINGS.Game.vnCh,ig.GameData.storyId+1);
this.showStory=ig.game.addText(this.storyBox.x-5,this.storyBox.y,b,18,fonts.font1);
this.showStory.anchor.setTo(0,0.5);
this.showStory.fill="#1a1a50";
this.gInGame.add(this.showStory);

this.heartBox=ig.CallAsset.addFrame(this.storyBox.x+0.5*this.storyBox.size.x+5,this.storyBox.y,"ingame/heart",{

},EntityHeartBox);
this.heartBox.x+=0.5*this.heartBox.size.x;
this.gInGame.add(this.heartBox);
this.diaBox=ig.CallAsset.addFrame(this.heartBox.x+0.5*this.heartBox.size.x+5,this.heartBox.y,"ingame/diamond",{

},EntityDiaBox);
this.diaBox.x+=0.5*this.diaBox.size.x;
this.gInGame.add(this.diaBox);
this.gScene.visible=!1;
this.gCont.add(this.gInGame)
},checkNextScene:function(b){
for(var c=0;
c<this.story.data.length;
c++)if(b==
this.story.data[c].no){
ig.GameData.sceneNo=c;
break
}
},changeScene:function(){
this.data=this.story.data[ig.GameData.sceneNo];
this.gScene.prepareNextScene()
},checkSceneIndex:function(b){
for(var c=-1,d=0;
d<this.story.data.length;
d++)if(this.story.data[d].no==b){
c=d;
break
}return c
},drawShootingStar:function(){
if(this.isShowingStar){
var b=ig.GameData.startStarPos,c=ig.GameData.endStarPos;
this.shootingStar.pointer={
x:b.x,y:b.y
};
this.shootingStar.activate();
(new Tweener(this.shootingStar.pointer)).to({
x:c.x,
y:c.y
},0.2).onComplete(function(){
this.deactivate();
curState().timeEvent.add(3,curState().drawShootingStar,curState())
}.bind(this.shootingStar)).start()
}
},bgmVolume:function(b){
this.gScene.bgmId&&""!=this.gScene.bgmId&&("none"!=this.gScene.bgmId&&csound.sfxIsPlaying(this.gScene.bgmId))&&csound.sfxVol(this.gScene.bgmId,b)
},bgmStop:function(){
this.gScene.bgmId&&""!=this.gScene.bgmId&&("none"!=this.gScene.bgmId&&csound.sfxIsPlaying(this.gScene.bgmId))&&(csound.sfxStop(this.gScene.bgmId),this.gScene.bgmId=
"")
},update:function(){
this.parent();
!ig.game.transition.isClosed&&!this.pageReady&&(this.pageReady=!0,this.gScene.preChangeScene(),this.timeEvent.add(0.05,function(){
this.gScene.visible=!0
},this))
}
})
});
ig.baked=!0;

ig.module("game.levels.vn").requires("impact.image","game.entities.controllers.vn-ctrl").defines(function(){
LevelVn={
entities:[{
type:"EntityVnCtrl",x:1028,y:84
}],layer:[{
name:"bg",width:9,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/splash/load-bg.png",repeat:!1,preRender:!0,distance:"1",tilesize:60,foreground:!1,data:[[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,
0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0]]
}]
};
LevelVnResources=[new ig.Image("media/graphics/splash/load-bg.png")]
});
ig.baked=!0;

ig.module("game.entities.controllers.appearance-ctrl").requires("game.entities.addon.page-controller").defines(function(){
EntityAppearanceCtrl=EntityPageController.extend({
init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||this.create()
},create:function(){
this.story=_STORIES[ig.GameData.storyId];
this.data=this.story.data[ig.GameData.sceneNo];
this.onGoing=!1;
this.gInGame=ig.game.addGroup();
var b=ig.game.bgImages[this.data.bg];
if(""==b||"none"==b)b=ig.game.bgImages.clothesShop;
this.bg=ig.CallAsset.addSprite(0,
0,b);
this.gBG.add(this.bg);
this.selectTxt=ig.game.addText(this.centerX,0.12*this.gh,_STRINGS.Game.selectDesign,50,fonts.font1);
this.selectTxt.anchor.setTo(0.5);
this.selectTxt.fill="white";
this.gInGame.add(this.selectTxt);
this.curId=-1;
for(b=0;
b<ig.game.designOptions[ig.GameData.defName].casual.length;
b++)ig.game.designOptions[ig.GameData.defName].casual[b]==ig.game.charas[ig.GameData.defName].casual&&(this.curId=b);
this.selectId=this.curId;
this.charaImg=ig.CallAsset.addFrame(this.centerX,0.4*this.gh,
ig.game.charas[ig.GameData.defName].casual+"/4");
this.charaImg.anchor.setTo(0.5);
this.charaBg=ig.CallAsset.addFrame(this.centerX,this.charaImg.y+0.5*this.charaImg.size.y,"ui/blue-neutral");
this.charaBg.anchor.setTo(0.5,1);
this.gInGame.add(this.charaBg);
this.gInGame.add(this.charaImg);
this.prevBtn=ig.CallAsset.addFrame(0.09*this.gw,this.charaImg.y,"ui/play-btn",{

},EntityClickBtn);
this.prevBtn.scale.x*=-1;
this.prevBtn.onStartClick.add(function(){
this.onGoing||(this.curId--,this.changeAppearance())
},
this);
this.gInGame.add(this.prevBtn);
this.nextBtn=ig.CallAsset.addFrame(0.91*this.gw,this.charaImg.y,"ui/play-btn",{

},EntityClickBtn);
this.nextBtn.onStartClick.add(function(){
this.onGoing||(this.curId++,this.changeAppearance())
},this);
this.gInGame.add(this.nextBtn);
this.clickColor="#764ebf";
this.selectBtn=ig.CallAsset.addFrame(this.centerX,0.7*this.gh,"ui/button-answer");
this.selectBtn.anchor.setTo(0.5);
this.selectBtn.inputEnabled=!0;
this.selectBtn.onClick.add(function(){
this.selectId=this.curId;

this.timeEvent.add(0.1,function(){
this.released()
},this.selectBtn)
},this);
this.gInGame.add(this.selectBtn);
b=ig.game.addText(0,-1,_STRINGS.Game.select,30,fonts.font1);
b.anchor.setTo(0.5);
this.selectBtn.addChild(b);
this.selectBtn.txt=b;
this.confirmBtn=ig.CallAsset.addFrame(this.centerX,0.8*this.gh,"ui/button-plain",{

},EntityClickBtn);
this.confirmBtn.onStartClick.add(function(){
ig.game.disableBtns()
},this);
this.confirmBtn.onClick.add(function(){
var b=ig.game.designOptions[ig.GameData.defName].casual[this.selectId];

ig.game.save("defaultCasual",b);
ig.game.sessionData.defaultCasual=b;
ig.game.charas[ig.GameData.defName].casual=b;
ig.game.changePage(LevelVn)
},this);
this.gInGame.add(this.confirmBtn);
b=ig.game.addText(0,-1,_STRINGS.Game.confirm,25,fonts.font1);
b.anchor.setTo(0.5);
b.fill="white";
this.confirmBtn.addChild(b);
this.gCont.add(this.gInGame)
},changeAppearance:function(){
var b=new ig.AddSignal(this);
b.add(function(){
var b=ig.game.designOptions[ig.GameData.defName].casual[this.curId];
this.charaImg.setProperties(imgCache[b].path.img);

this.charaImg.frameName=b+"/4";
this.charaImg.setProperty();
this.tweenChange({
alpha:1
})
},this);
this.tweenChange({
alpha:0
},b)
},tweenChange:function(b,c){
this.onGoing=!0;
this.tweenOnComplete=new ig.AddSignal(this);
c&&(this.tweenOnComplete=c);
(new Tweener(this.charaImg)).to(b,0.15).onComplete(function(){
this.onGoing=!1;
this.tweenOnComplete.dispatch()
}.bind(this)).start()
},update:function(){
this.parent();
0>=this.curId?(this.prevBtn.alpha=0.5,this.prevBtn.inputEnabled=!1):(this.prevBtn.alpha=1,this.prevBtn.inputEnabled=
!0);
this.curId+1>=ig.game.designOptions[ig.GameData.defName].casual.length?(this.nextBtn.alpha=0.5,this.nextBtn.inputEnabled=!1):(this.nextBtn.alpha=1,this.nextBtn.inputEnabled=!0);
this.curId==this.selectId?(this.selectBtn.inputEnabled=!1,this.selectBtn.frameName="ui/button-answer-clicked",this.selectBtn.txt.fill=this.clickColor,this.selectBtn.txt.setText(_STRINGS.Game.selected)):(this.selectBtn.frameName="ui/button-answer",this.selectBtn.txt.fill="white",this.selectBtn.txt.setText(_STRINGS.Game.select),
this.selectBtn.inputEnabled=!0)
}
})
});
ig.baked=!0;

ig.module("game.levels.appearance").requires("impact.image","game.entities.controllers.appearance-ctrl").defines(function(){
LevelAppearance={
entities:[{
type:"EntityAppearanceCtrl",x:1028,y:84
}],layer:[{
name:"bg",width:9,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/splash/load-bg.png",repeat:!1,preRender:!0,distance:"1",tilesize:60,foreground:!1,data:[[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,
0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0]]
}]
};
LevelAppearanceResources=[new ig.Image("media/graphics/splash/load-bg.png")]
});
ig.baked=!0;

ig.module("game.entities.objects.txt-box").requires("game.entities.addon.custom-entity","game.entities.addon.group").defines(function(){
EntityTxtBg=EntityGroup.extend({
type:ig.Entity.TYPE.A,init:function(b,c,d){
this.parent(b,c,d);
this.inputEnabled=!0;
this.onClick=new ig.AddSignal(this);
this.onReleased=new ig.AddSignal(this);
this.size.x=ig.system.width;
this.size.y=ig.system.height
},clicked:function(){
this.inputEnabled&&!this.isClicked&&(this.isClicked=!0,this.onClick.dispatch())
},released:function(){
this.isClicked&&
(this.isClicked=!1,this.onReleased.dispatch())
},update:function(){
this.exists&&!(ig.game.addOnReady&&0>this.zIndex)&&(this.sorting(),this.updateChildren(),this.setProperty())
},draw:function(){
var b=ig.system.context;
b.save();
var c=ig.game.geom.rectangle(0,0,ig.system.width,ig.system.height);
ig.game.geomDebug.rect(c,"white");
b.restore();
this.parent()
}
});
EntityTxtBox=EntityGroup.extend({
bubbleLeft:!0,padding:11,fontSize:22,texts:[],alpha:0,message:{

},init:function(b,c,d){
this.parent(b,c,d)
},getBounds:function(){
var b=
ig.game.geom.rectangle(this.pos.x,this.pos.y,this.size.x,this.size.y);
return this.parent(b.x,b.right,b.y,b.bottom)
},update:function(){
this.exists&&!(ig.game.addOnReady&&0>this.zIndex)&&(this.sorting(),this.updateChildren(),this.setProperty())
},draw:function(){
this.parent();
this.roundRect(this.pos.x,this.pos.y,this.size.x,this.size.y,16,this.bubbleLeft)
},roundRect:function(b,c,d,f,e,g){
var l=ig.system.context;
l.save();
l.beginPath();
g?(l.fillStyle="#ccc",l.moveTo(b,c)):(l.fillStyle="#00A6DE",l.moveTo(b+
e,c));
l.lineTo(b+d-e,c);
l.quadraticCurveTo(b+d,c,b+d,c+e);
g?(l.lineTo(b+d,c+f-e),l.quadraticCurveTo(b+d,c+f,b+d-e,c+f),l.lineTo(b+e,c+f),l.quadraticCurveTo(b,c+f,b,c+f-e),l.lineTo(b,c)):(l.lineTo(b+d,c+f),l.lineTo(b+e,c+f),l.quadraticCurveTo(b,c+f,b,c+f-e),l.lineTo(b,c+e),l.quadraticCurveTo(b,c,b+e,c));
l.closePath();
l.fill();
l.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.objects.chat-box").requires("game.entities.addon.group","game.entities.objects.txt-box").defines(function(){
EntityChatBox=EntityGroup.extend({
idx:1,bubbleLeft:!1,isContact:!1,charaName:"",txtFill:"black",isReady:!1,boxPos:{
x:0,y:0
},init:function(b,c,d){
this.parent(b,c,d);
this.create()
},create:function(){
this.onGoing=!1;
this.data=curState().data[this.idx];
this.chatTxt=this.data.text;
this.gLoad=ig.game.addGroup();
if(this.data.character!=ig.GameData.defName){
this.isContact=!0;

this.charaName=ig.game.charaNames[this.data.character];
this.nameBg=ig.CallAsset.addFrameImage(0,0,"ui/name");
this.add(this.nameBg);
var b=this.data.character[0].toUpperCase();
this.showName=ig.game.addText(this.nameBg.x+0.5*this.nameBg.size.x,this.nameBg.y+0.5*this.nameBg.size.y,b,30,fonts.font1);
this.showName.anchor.setTo(0.5);
this.showName.fill="white";
this.add(this.showName);
this.boxPos.x=this.nameBg.size.x+10;
this.bubbleLeft=!0
}else this.gLoad.alpha=0;
this.offSet={
x:15,y:12
};
this.gBox=ig.game.addGroup(this.boxPos.x,
this.boxPos.y);
this.add(this.gBox);
this.gChat=ig.game.addGroup();
var b=0.5*curState().gw,c=_t(this.chatTxt,ig.game.sessionData.nickName,ig.game.sessionData.lastName);
this.showChat=ig.game.addText(0,0,c,20,fonts.font1);
this.showChat.fill=this.txtFill;
this.showChat.wordWrap=!0;
this.showChat.wordWrapWidth=b;
this.gChat.add(this.showChat);
""!=this.data.image&&(this.showImg=ig.CallAsset.addFrameImage(0,0,"msg-img/"+this.data.image),this.showImg.size.x>b&&this.showImg.scale.setTo(b/this.showImg.size.x),
this.gChat.add(this.showImg));
this.countLoad=6;
this.curLoadId=0;
this.loaders=[];
for(c=b=0;
3>c;
c++){
var d=ig.CallAsset.addFrameImage(0,0,"ui/chat-load-off");
d.x=1.2*d.size.x*c;
b+=d.x;
this.gLoad.add(d);
this.loaders.push(d)
}this.loaders[0].frameName="ui/chat-load-on";
this.box=ig.game.addGroup(0,0,{
bubbleLeft:this.bubbleLeft
},EntityTxtBox);
this.box.size.x=b+2*this.offSet.x;
this.box.size.y=d.size.y+2*this.offSet.y;
this.gBox.add(this.box);
this.gBox.add(this.gChat);
this.gBox.add(this.gLoad);
this.gChat.x=
this.box.x+this.offSet.x;
this.gChat.y=this.box.y+this.offSet.y;
this.gLoad.x=this.gChat.x;
this.gLoad.y=this.gChat.y;
this.alpha=0;
this.onGoing=!0;
this.showChat.alpha=0
},tweenIn:function(b){
this.onComplete=new ig.AddSignal(this);
b&&(this.onComplete=b);
curState().isMoving=!0;
this.isContact||(this.readyChat(),this.tweenChat());
(new Tweener(this)).to({
alpha:1
},0.2).onComplete(function(){
this.isContact&&(curState().isMoving=!1,this.tweenLoading())
}.bind(this)).start()
},tweenLoading:function(){
curState().timeEvent.add(0.2,
function(){
this.countLoad--;
this.curLoadId++;
if(0<this.countLoad){
for(var b=0;
b<this.loaders.length;
b++)this.loaders[b].frameName="ui/chat-load-off";
this.curLoadId>=this.loaders.length&&(this.curLoadId=0);
this.loaders[this.curLoadId].frameName="ui/chat-load-on";
this.tweenLoading()
}else this.preTweenChat()
},this)
},preTweenChat:function(){
(new Tweener(this.gLoad)).to({
alpha:0
},0.2).onComplete(function(){
this.readyChat();
this.tweenChat()
}.bind(this)).start()
},tweenChat:function(){
this.gLoad.kill();
this.isContact&&
csound.sfxPlay("pop");
(new Tweener(this.gBox)).to({
scale:{
x:1,y:1
}
},0.2).onComplete(function(){
curState().isMoving=!0;
curState().timeEvent.add(0.1,function(){
this.onGoing=!1
},this);
curState().checkNextTxt();
this.onComplete.dispatch()
}.bind(this)).start();
(new Tweener(this.showChat)).to({
alpha:1
},0.1).delay(0.1).start()
},readyChat:function(){
var b=this.showChat.size.y,c=this.showChat.size.x;
if(this.showImg){
var d=5;
""==this.chatTxt&&(d=b=0);
this.showImg.y=this.showChat.y+b+d;
b=this.showImg.y+this.showImg.size.y-
this.showChat.y;
this.showImg.size.x>this.showChat.x&&(c=this.showImg.size.x)
}b+=2*this.offSet.y;
c+=2*this.offSet.x;
this.gBox.scale.setTo(this.box.size.x/c,this.box.size.y/b);
this.boxSizes={
x:c,y:b
};
curState().timeEvent.add(0.1,function(){
this.box.size.x=this.boxSizes.x;
this.box.size.y=this.boxSizes.y
},this);
this.isContact?this.x=10:(this.x=curState().gw-10,this.box.x=-this.boxSizes.x,this.gChat.x=this.box.x+this.offSet.x)
},update:function(){
this.parent();
this.isReady||(this.isReady=!0,this.tweenIn());

if(!this.onGoing){
var b=this.pos.y+this.size.y,c=curState().headerImg.size.y;
b<c&&(this.visible=!1,this.kill())
}
}
})
});
ig.baked=!0;

ig.module("game.entities.controllers.txt-msg-ctrl").requires("game.entities.addon.page-controller","game.entities.objects.chat-box").defines(function(){
EntityTxtMsgCtrl=EntityPageController.extend({
init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||this.create()
},create:function(){
this.pageReady=this.onGoing=!1;
this.destY=this.scrollSpeed=0;
this.isChecking=this.isMoving=!1;
this.gInGame=ig.game.addGroup();
this.windowData={
y:0,height:0.8*this.gh
};
this.isChecked=!1;
this.txtId=0;
this.txtBoxes=[];
this.wholeData=
_TEXT_MESSAGES[ig.GameData.storyId];
this.data=this.wholeData.chatData;
this.bg=ig.game.addGroup(0,0,{

},EntityTxtBg);
this.bg.inputEnabled=!1;
this.bg.onClick.add(function(){
!this.onGoing&&!this.checkOnGoing()&&!this.isMoving&&(this.isMoving=!0,this.txtId+1<this.data.length?(this.showNextTxt.setText(""),this.finger.visible=!1,this.txtId++,this.createText()):(ig.game.disableBtns(),ig.game.changePage(LevelVn)))
},this);
this.gBG.add(this.bg);
this.gBoxes=ig.game.addGroup();
this.gInGame.add(this.gBoxes);
this.headerImg=
ig.CallAsset.addFrame(this.centerX,0,"ui/header-bar");
this.headerImg.anchor.setTo(0.5,0);
this.gInGame.add(this.headerImg);
var b=this.wholeData.contact,b=ig.game.charaNames[b];
this.showContact=ig.game.addText(this.headerImg.x,this.headerImg.y+0.5*this.headerImg.height,b,30,fonts.font1);
this.showContact.anchor.setTo(0.5);
this.gInGame.add(this.showContact);
this.footerImg=ig.CallAsset.addFrame(this.centerX,this.gh-0.5*this.headerImg.size.y,"ui/footer-bar");
this.footerImg.anchor.setTo(0.5);
this.gInGame.add(this.footerImg);

this.showNextTxt=ig.game.addText(50,this.footerImg.y,"",22,fonts.font1);
this.showNextTxt.anchor.setTo(0,0.5);
this.showNextTxt.fill="black";
this.gInGame.add(this.showNextTxt);
this.finger=ig.CallAsset.addFrame(this.footerImg.x,this.footerImg.y+10,"ui/finger1");
this.finger.anchor.setTo(0.5);
this.finger.scale.setTo(0.5);
this.finger.addAnim("tap",0.2,["ui/finger1","ui/finger2"],!1);
this.finger.playAnim("tap");
this.gInGame.add(this.finger);
this.finger.visible=!1;
this.windowData.y=this.headerImg.y+this.headerImg.size.y+
10;
this.gBoxes.y=this.windowData.y;
this.gCont.add(this.gInGame)
},createText:function(){
var b=10,c=this.txtId-1,d=null;
0<=c&&(d=this.txtBoxes[c],b=d.y+d.size.y+d.offSet.y+10);
b=ig.game.addGroup(10,b,{
idx:this.txtId
},EntityChatBox);
this.gBoxes.add(b);
this.txtBoxes.push(b)
},moveWindow:function(){
if(this.gBoxes.size.y>this.windowData.height){
if(this.isMoving){
var b=this.windowData.y+this.windowData.height-this.gBoxes.size.y,c=this.gBoxes.y-b;
this.isChecked||(this.isChecked=!0,this.scrollSpeed=c/ig.game.customTime.physicsElapsedMS);

this.checkOnGoing()?(this.gBoxes.y-=this.scrollSpeed,this.gBoxes.y<=b&&(this.gBoxes.y=b)):(this.onGoing=!1,this.gBoxes.y<=b?(this.gBoxes.y=b,this.isMoving=this.isChecked=!1,this.isChecking=!0):this.gBoxes.y-=this.scrollSpeed)
}
}else!this.checkOnGoing()&&this.isMoving&&(this.isMoving=!1)
},checkOnGoing:function(){
for(var b=!1,c=0;
c<this.txtBoxes.length;
c++)this.txtBoxes[c].onGoing&&(b=!0);
return b
},checkNextTxt:function(){
var b=this.txtId+1;
if(b<this.data.length)if(b=this.data[b],b.character!=ig.GameData.defName)this.bg.inputEnabled=
!1,this.timeEvent.add(0.5,function(){
this.txtId+1<this.data.length&&(this.txtId++,this.createText())
},this),this.showNextTxt.setText(""),this.finger.visible=!1;
else{
var c=b.text;
35<c.length?c=c.slice(0,35)+"...":""==c&&""!=b.image&&(c=_STRINGS.Game.image);
this.showNextTxt.setText(c);
this.finger.visible=!0;
this.bg.inputEnabled=!0
}else this.showNextTxt.setText(_STRINGS.Game.finish),this.showNextTxt.fill="gray",this.finger.visible=!0,this.bg.inputEnabled=!0
},update:function(){
this.parent();
!this.pageReady&&
!ig.game.transition.isClosed&&(this.isMoving=this.pageReady=!0,this.createText());
this.pageReady&&this.moveWindow()
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.levels.txt-msg").requires("impact.image","game.entities.controllers.txt-msg-ctrl").defines(function(){
LevelTxtMsg={
entities:[{
type:"EntityTxtMsgCtrl",x:1028,y:84
}],layer:[{
name:"bg",width:9,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/splash/load-bg.png",repeat:!1,preRender:!0,distance:"1",tilesize:60,foreground:!1,data:[[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0]]
}]
};
LevelTxtMsgResources=[new ig.Image("media/graphics/splash/load-bg.png")]
});
ig.baked=!0;

ig.module("game.entities.controllers.addon-test-ctrl").requires("game.entities.addon.page-controller").defines(function(){
EntityAddonTestCtrl=EntityPageController.extend({
name:"addon-test",preload:function(){
this.parent()
},init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||this.create()
},create:function(){
this.gInGame=ig.game.addGroup();
this.gTest=ig.game.addGroup();
this.bg=ig.CallAsset.addImage(this.centerX,this.centerY,"media/graphics/backgrounds/desktop/background.jpg");
this.bg.anchor.setTo(0.5);

this.gBG.add(this.bg);
this.gInGame.x=this.centerX;
this.gInGame.y=this.centerY;
this.gTest.x=100;
this.testSprite=ig.CallAsset.addFrame(0,0,"character-sheet/avatar-cheers");
this.testSprite.anchor.setTo(0.5);
this.testSprite.setScale(0.5);
this.testSprite.setProperty();
this.testSprite.x+=0.5*this.testSprite.size.x;
this.testSprite.y+=0.5*this.testSprite.size.y;
this.testSprite.inputEnabled=!0;
this.testSprite.onClick.add(function(){
console.log("sprite clicked")
},this);
this.gTest.add(this.testSprite);
this.testSprite.addAnim("change",
0.1,["character-sheet/avatar-cheers","character-sheet/avatar-idle","character-sheet/avatar-run"],!1);
this.testSprite.playAnim("change");
this.testText=ig.game.addText(0,this.testSprite.y+0.5*this.testSprite.size.y-3,"Test Text",30,fonts.font1);
this.testText.anchor.setTo(0.5);
this.testText.y+=0.5*this.testText.size.y;
this.testText.inputEnabled=!0;
this.testText.onClick.add(function(){
console.log("text clicked")
},this);
this.testText.fill="black";
this.gTest.add(this.testText);
this.testImg=ig.CallAsset.addFrameImage(this.testSprite.x+
0.5*this.testSprite.size.x,this.testSprite.y,"character-sheet/avatar-run");
this.testImg.anchor.setTo(0.5);
this.testImg.x+=0.5*this.testImg.size.x;
this.gTest.add(this.testImg);
this.testChild=ig.CallAsset.addFrame(-(0.5*this.testSprite.width),0,"character-sheet/avatar-idle");
this.testChild.anchor.setTo(0.5);
this.testSprite.addChild(this.testChild);
this.testChild.x-=0.5*this.testChild.width;
this.changePageBtn=ig.CallAsset.addSprite(0.2*this.gw,this.centerY,"btn_more_games");
this.changePageBtn.anchor.setTo(0.5);

this.changePageBtn.inputEnabled=!0;
this.changePageBtn.onClick.add(function(){
ig.game.director.jumpTo(LevelTestDesktop)
},this);
this.gInGame.add(this.gTest);
this.gCont.add(this.gInGame);
this.gCont.add(this.changePageBtn)
},update:function(){
this.parent()
},draw:function(){
this.parent();
var b=ig.game.geom.rectangle(this.testSprite.pos.x,this.testSprite.pos.y,this.testSprite.size.x,this.testSprite.size.y);
ig.game.geomDebug.rect(b,"pink",0.5)
}
})
});
ig.baked=!0;

ig.module("game.levels.addon-test").requires("impact.image","game.entities.controllers.addon-test-ctrl").defines(function(){
LevelAddonTest={
entities:[{
type:"EntityAddonTestCtrl",x:920,y:184
}],layer:[{
name:"background",width:9,height:16,linkWithCollision:!1,visible:!0,tilesetName:"media/graphics/backgrounds/desktop/background.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:60,foreground:!1,data:[[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,
0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0]]
}]
};
LevelAddonTestResources=[new ig.Image("media/graphics/backgrounds/desktop/background.jpg")]
});
ig.baked=!0;

ig.module("game.entities.buttons.button-sound").requires("game.entities.buttons.button").defines(function(){
EntityButtonSound=EntityButton.extend({
type:ig.Entity.TYPE.A,gravityFactor:0,logo:new ig.AnimationSheet("branding/logo.png",_SETTINGS.Branding.Logo.Width,_SETTINGS.Branding.Logo.Height),zIndex:10001,size:{
x:50,y:50
},mutetest:!1,name:"soundtest",init:function(b,c,d){
this.parent(b,c,d)
},draw:function(){
this.parent();
ig.system.context.fillRect(this.pos.x,this.pos.y,50,50)
},clicked:function(){
console.log("pressed");

this.mutetest?(console.log("unmute"),ig.soundHandler.unmuteAll(!0),this.mutetest=!1):(console.log("mute"),ig.soundHandler.muteAll(!0),this.mutetest=!0)
},clicking:function(){

},released:function(){

}
})
});
ig.baked=!0;

ig.module("game.entities.test").requires("impact.entity").defines(function(){
EntityTest=ig.Entity.extend({
zIndex:99999,pos:new Vector2(0,0),size:new Vector2(20,20),color:new ColorRGB(125,255,125,1),init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent()
},draw:function(){
this.parent();
var b=ig.system.context;
b.fillStyle=this.color.getHex();
b.fillRect(this.pos.x,this.pos.y,this.size.x,this.size.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.test-control").requires("impact.entity","game.entities.test").defines(function(){
EntityTestControl=ig.Entity.extend({
zIndex:99999,size:new Vector2(20,20),testEnt:null,tween:null,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(ig.game.testControl=this,this.initTestCase3(),ig.game.spawnEntity(ig.FullscreenButton,5,5,{
enterImage:new ig.Image("media/graphics/misc/enter-fullscreen-transparent.png"),exitImage:new ig.Image("media/graphics/misc/exit-fullscreen-transparent.png")
}))
},
ready:function(){
this.parent();
console.log("ready")
},initTestCase1:function(){
this.initTestCase1Initialized=!0;
this.testEnt=ig.game.spawnEntity(EntityTest,200,200);
this.tweenSlow=(new ig.TweenDef(this.testEnt.pos)).to({
x:100,y:100
},2E3).easing(ig.Tween.Easing.Bounce.EaseOut).interpolation(ig.Tween.Interpolation.Bezier).repeat(2).yoyo(!0);
this.tweenFast=(new ig.TweenDef(this.testEnt.pos)).to({
x:300,y:300
},500).repeat(4).yoyo(!0);
this.tweenSlow.chain(this.tweenFast);
this.tweenFast.chain(this.tweenSlow);

this.tweenFast.start()
},initTestCase2:function(){
this.initTestCase2Initialized=!0;
this.coordsTween=(new ig.TweenDef({
x:0,y:0
})).to({
x:100,y:100
},1E3).easing(ig.Tween.Easing.Bounce.EaseInOut).onStart(function(b){
console.log("Start",b);
this.coordsTween.pause()
}.bind(this)).onUpdate(function(){
0.5<=this.coordsTween._currentElapsed&&this.coordsTween.stop()
}.bind(this)).onStop(function(b){
console.log("Stop",b)
}.bind(this)).onComplete(function(b){
console.log("Complete",b)
}.bind(this)).onPause(function(b){
console.log("Pause",
b);
this.coordsTween.resume()
}.bind(this)).onResume(function(b){
console.log("Resume",b)
}.bind(this)).start()
},initTestCase3:function(){
this.initTestCase3Initialized=!0;
this.spawnTweenEntity();
this.spawnTweenControlButtons()
},initTestCase4:function(){
this.initTestCase4Initialized=!0;
this.testEntityA=ig.game.spawnEntity(EntityTest,450,200,{
control:this,size:new Vector2(20,40)
});
this.testEntityB=ig.game.spawnEntity(EntityTest,475,200,{
control:this,size:new Vector2(40,20)
});
this.testEntityB.color.r=255;

this.testEntityB.color.g=0;
this.testEntityB.color.b=0
},spawnTweenEntity:function(){
this.tweenEntity=ig.game.spawnEntity(EntityTest,895,49,{
control:this,color:new ColorRGB(255,125,125,1)
});
this.tweenControl=(new ig.TweenDef(this.tweenEntity.pos)).to({
y:330
},5E3)
},spawnTweenControlButtons:function(){
this.tweenControlButtons={
start:ig.game.spawnEntity(EntityButton,800,50,{
control:this,size:new Vector2(68,48),color:new ColorRGB(255,125,125,1)
}),stop:ig.game.spawnEntity(EntityButton,800,100,{
control:this,
size:new Vector2(68,48),color:new ColorRGB(255,125,125,1)
}),pause:ig.game.spawnEntity(EntityButton,800,150,{
control:this,size:new Vector2(68,48),color:new ColorRGB(255,125,125,1)
}),resume:ig.game.spawnEntity(EntityButton,800,200,{
control:this,size:new Vector2(68,48),color:new ColorRGB(255,125,125,1)
}),end:ig.game.spawnEntity(EntityButton,800,250,{
control:this,size:new Vector2(68,48),color:new ColorRGB(255,125,125,1)
}),pGame:ig.game.spawnEntity(EntityButton,800,300,{
control:this,size:new Vector2(68,
48),color:new ColorRGB(255,125,125,1)
})
};
this.setupTweenControlButtons()
},setupTweenControlButtons:function(){
var b=null;
for(buttonKey in this.tweenControlButtons)b=this.tweenControlButtons[buttonKey],b.name=buttonKey,b.backgroundColor=b.color.getStyle(),b.foregroundColor=b.color.getInvertedColor().getStyle(),b.draw=function(){
ig.system.context.fillStyle=this.backgroundColor;
ig.system.context.fillRect(this.pos.x,this.pos.y,this.size.x,this.size.y);
ig.system.context.fillStyle=this.foregroundColor;

ig.system.context.font="18px Arial";
ig.system.context.textBaseline="middle";
ig.system.context.textAlign="center";
ig.system.context.fillText(this.name,this.pos.x+0.5*this.size.x,this.pos.y+0.5*this.size.y)
};
this.tweenControlButtons.start.clicked=function(){
console.log("start");
this.control.tweenControl.start()
};
this.tweenControlButtons.start.clicking=function(){

};
this.tweenControlButtons.start.released=function(){

};
this.tweenControlButtons.stop.clicked=function(){
console.log("stop");
this.control.tweenControl.stop()
};

this.tweenControlButtons.stop.clicking=function(){

};
this.tweenControlButtons.stop.released=function(){

};
this.tweenControlButtons.pause.clicked=function(){
console.log("pause");
this.control.tweenControl.pause()
};
this.tweenControlButtons.pause.clicking=function(){

};
this.tweenControlButtons.pause.released=function(){

};
this.tweenControlButtons.resume.clicked=function(){
console.log("resume");
this.control.tweenControl.resume()
};
this.tweenControlButtons.resume.clicking=function(){

};
this.tweenControlButtons.resume.released=
function(){

};
this.tweenControlButtons.end.clicked=function(){
console.log("end");
this.control.tweenControl.end()
};
this.tweenControlButtons.end.clicking=function(){

};
this.tweenControlButtons.end.released=function(){

};
this.tweenControlButtons.pGame.clicked=function(){
ig.game.pauseGame()
};
this.tweenControlButtons.pGame.clicking=function(){

};
this.tweenControlButtons.pGame.released=function(){

}
},update:function(){
this.parent()
},draw:function(){
this.parent();
!0===this.testCase3Initialized&&this.drawTestCase3Info()
},
drawTestCase3Info:function(){

}
})
});
ig.baked=!0;

ig.module("game.levels.test-desktop").requires("impact.image","game.entities.branding-logo-placeholder","game.entities.buttons.button-more-games","game.entities.pointer","game.entities.buttons.button-sound","game.entities.test-control").defines(function(){
LevelTestDesktop={
entities:[{
type:"EntityBrandingLogoPlaceholder",x:296,y:396,settings:{
div_layer_name:"layer_mainmenu",centralize:"true"
}
},{
type:"EntityButtonMoreGames",x:580,y:284,settings:{
div_layer_name:"layer_moregames_mainmenu"
}
},{
type:"EntityPointer",
x:608,y:120
},{
type:"EntityButtonSound",x:332,y:284
},{
type:"EntityTestControl",x:0,y:0
}],layer:[{
name:"background",width:16,height:9,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/desktop/background.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:60,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],[17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32],[33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48],[49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64],[65,66,67,68,69,
70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96],[97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112],[113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128],[129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144]]
}]
};
LevelTestDesktopResources=[new ig.Image("media/graphics/backgrounds/desktop/background.jpg")]
});
ig.baked=!0;

ig.module("game.levels.test-mobile").requires("impact.image","game.entities.branding-logo-placeholder","game.entities.buttons.button-more-games","game.entities.pointer","game.entities.buttons.button-sound","game.entities.test-control").defines(function(){
LevelTestMobile={
entities:[{
type:"EntityBrandingLogoPlaceholder",x:216,y:548,settings:{
div_layer_name:"layer_mainmenu",centralize:"true"
}
},{
type:"EntityButtonMoreGames",x:238,y:625,settings:{
div_layer_name:"layer_moregames_mainmenu"
}
},{
type:"EntityPointer",
x:444,y:192
},{
type:"EntityButtonSound",x:245,y:490
},{
type:"EntityTestControl",x:0,y:0
}],layer:[{
name:"background",width:9,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/mobile/background.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:60,foreground:!1,data:[[1,2,3,4,5,6,7,8,9],[10,11,12,13,14,15,16,17,18],[19,20,21,22,23,24,25,26,27],[28,29,30,31,32,33,34,35,36],[37,38,39,40,41,42,43,44,45],[46,47,48,49,50,51,52,53,54],[55,56,57,58,59,60,61,62,63],[64,65,66,67,
68,69,70,71,72],[73,74,75,76,77,78,79,80,81],[82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99],[100,101,102,103,104,105,106,107,108],[109,110,111,112,113,114,115,116,117],[118,119,120,121,122,123,124,125,126],[127,128,129,130,131,132,133,134,135],[136,137,138,139,140,141,142,143,144]]
}]
};
LevelTestMobileResources=[new ig.Image("media/graphics/backgrounds/mobile/background.jpg")]
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","plugins.patches.user-agent-patch","plugins.patches.webkit-image-smoothing-patch","plugins.patches.windowfocus-onMouseDown-patch","plugins.patches.input-patch","plugins.font.font-loader","plugins.handlers.dom-handler","plugins.handlers.size-handler","plugins.handlers.api-handler","plugins.handlers.visibility-handler","plugins.audio.sound-handler","plugins.io.io-manager","plugins.io.storage-manager","plugins.splash-loader","plugins.tween","plugins.tweens-handler",
"plugins.url-parameters","plugins.director","plugins.impact-storage","plugins.fullscreen","plugins.addon.state-addon","plugins.tweener","plugins.data.vector","plugins.data.color-rgb","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.buttons.button-more-games","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.levels.opening","game.levels.mainmenu","game.levels.vn","game.levels.appearance",
"game.levels.txt-msg","game.levels.addon-test","game.levels.test-desktop","game.levels.test-mobile").defines(function(){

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

        name: "MJS-Super Girl Story",
        version: "1.6",
        frameworkVersion: "1.0.5",

        sessionData: {

},
		io: null,
		paused: false,
		tweens: null,
        inputFocus : false,

	 // ******************************* SETTING UP GAME DATA HERE *********************************

        bgImages: {

            clothesShop: 'clothes-shop', 
            comfortRoom: 'comfort-room',
            elevator: 'elevator',
            nightSky: 'night-sky',
            office: 'office',
            promenade: 'promenade',
            hospital: 'hospital',
            cityStreet:"city-street"
        
},

        backImages: {

            neutral: "blue-neutral",
            angry: 'red-angry',
            happy: 'green-happy',
            sad: "grey-sad",
            shocked: "orange-shocked",
        
},

        charas : {

            Harlow:{

                casual: 'harlow-casual',
                costume : "harlow-cat"
            
},
            Kenneth:{

            	office: "kenneth-office",
            
},
            Kyle:{

            	casual:"kyle-work",
            	dress : "kyle-dress"
            
},
            Sandra:{

            	casual:"sandra-casual"
            
}
        
},

        charaNames:{

            Harlow:"%1",
            Kenneth : "Ken",
            Kyle: "Kylie",
            Fel: "Fel☺",
            Mysterious : "???",
            Sandra:"Sandra",
            Doctor:"Doctor",
            Nurse:"Nurse",
            Felicity:"Felicity",            
            Thug1 : "Thug 1",
            Thug2 : "Thug 2",
            ThugBoss: "Thug Boss"
        
},

        animations:{

            Harlow:{

                casual:{

                    awkward:{
sequence:[0],timer:0.1,stop:true,loopDelay:0
},
                    cry:{
sequence:[1],timer:0.1,stop:true,loopDelay:0
},
                    dejected:{
sequence:[2],timer:0.1,stop:true,loopDelay:0
},
                    disappointed:{
sequence:[3],timer:0.1,stop:true,loopDelay:0
},
                    normal:{
sequence:[4],timer:0.1,stop:true,loopDelay:0
},
                    shy:{
sequence:[5],timer:0.1,stop:true,loopDelay:0
},
                    worried:{
sequence:[6],timer:0.1,stop:true,loopDelay:0
}
                
},
                costume:{

                    awkward:{
sequence:[0],timer:0.1,stop:true,loopDelay:0
},
                    cry:{
sequence:[1],timer:0.1,stop:true,loopDelay:0
},
                    dejected:{
sequence:[2],timer:0.1,stop:true,loopDelay:0
},
                    disappointed:{
sequence:[3],timer:0.1,stop:true,loopDelay:0
},
                    normal:{
sequence:[4],timer:0.1,stop:true,loopDelay:0
},
                    shy:{
sequence:[5],timer:0.1,stop:true,loopDelay:0
},
                    worried:{
sequence:[6],timer:0.1,stop:true,loopDelay:0
}
                
}
            
},

            Kenneth:{

                office:{

                    grin:{
sequence:[0],timer:0.1,stop:true,loopDelay:0
},
                    normal:{
sequence:[1],timer:0.1,stop:true,loopDelay:0
},
                    surprised:{
sequence:[2],timer:0.1,stop:true,loopDelay:0
},
                    worried:{
sequence:[3],timer:0.1,stop:true,loopDelay:0
},
                
}
            
},

            Kyle:{

                casual:{

                    annoyed:{
sequence:[0],timer:0.1,stop:true,loopDelay:0
},
                    laugh:{
sequence:[1],timer:0.1,stop:true,loopDelay:0
},
                    normal:{
sequence:[2],timer:0.1,stop:true,loopDelay:0
},
                    smile:{
sequence:[3],timer:0.1,stop:true,loopDelay:0
},
                    surprised:{
sequence:[4],timer:0.1,stop:true,loopDelay:0
},
                
},
                dress:{

                    annoyed:{
sequence:[0],timer:0.1,stop:true,loopDelay:0
},
                    laugh:{
sequence:[1],timer:0.1,stop:true,loopDelay:0
},
                    normal:{
sequence:[2],timer:0.1,stop:true,loopDelay:0
},
                    smile:{
sequence:[3],timer:0.1,stop:true,loopDelay:0
},
                    surprised:{
sequence:[4],timer:0.1,stop:true,loopDelay:0
},
                
}
            
},

            Sandra:{

            	casual:{
            		
                    normal:{
sequence:[0],timer:0.1,stop:true,loopDelay:0
},
            	
}
            
}
        
},

        designOptions:{

        	Harlow : {

        		casual:['harlow-casual', 'harlow-casual2'],
        		costume:['harlow-fox', 'harlow-cat'],
        	
}
        
},
        
		init: function() {

            this.prepareGame();
	//using personal add on
			this.tweens = new ig.TweensHandler();

			// SERVER-SIDE INTEGRATIONS
			
			//The io manager so you can access ig.game.io.mouse
			this.io = new IoManager();

			this.setupUrlParams = new ig.UrlParameters();

			this.removeLoadingWheel();

            this.setupStorageManager();
 // Uncomment to use Storage Manager

            this.nickInput = this.spawnEntity(EntityInput, -1000, -1000, {

                name: "nickInput"
            
});


            this.lastInput = this.spawnEntity(EntityInput, -1000, -1000, {

            	name: "lastInput"
            
});


            this.charas.Harlow.casual = this.sessionData.defaultCasual
            this.charas.Harlow.costume = this.designOptions.Harlow.costume[this.sessionData.costumeId]

			this.finalize();

		
},
        initData: function(){

            // Properties of ig.game to save & load
            return this.sessionData = {

                bgmVol: 0.5,
                sfxVol: 0.8,
                nickName: "Harlow",
                lastName: "Eaves",
                defaultCasual:"harlow-casual",
                costumeId : 0,
                heart:0,
                diamond:0,
                openStage:1,
                savedScene:[0],
                unlockedStory:1,
            
};

        
},        

        onMouseLeave: function(a, b, c){

        	//put condition if mouse out of canvas
        
},

        initMouseHoverWatch: function(){

           var canvasDiv = document.getElementById('canvas');

           canvasDiv.addEventListener('mouseout', this.onMouseLeave.bind(this));

           // canvasDiv.addEventListener('mousein', this.onMouseIn.bind(this))
        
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
				LevelOpening,
				LevelMainmenu,
				LevelVn,
				LevelTxtMsg,
				LevelAppearance,
				LevelAddonTest
			]);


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

			var bgmVol = ig.game.sessionData.bgmVol;

			ig.soundHandler.bgmPlayer.volume(bgmVol);


			var sfxVol = ig.game.sessionData.sfxVol;

			ig.soundHandler.sfxPlayer.volume(sfxVol);

			
			// MUSIC // Changed to use ig.soundHandler
			ig.soundHandler.bgmPlayer.play(ig.soundHandler.bgmPlayer.soundList.peaceful);

		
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
		splashClick: function() {

			var elem = ig.domHandler.getElementById("#play")
			ig.domHandler.hide(elem);

			// Show ads
			ig.apiHandler.run("MJSFooter");

			ig.apiHandler.run("MJSHeader");

			ig.game.start();

			//ig.soundHandler.bgmPlayer.play(ig.soundHandler.bgmPlayer.soundList.bgm);

		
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
_.$(_.$(_.$$+"\""+"\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+".\\"+_.__$+_.$$_+_._$$+_.$_$_+"\\"+_.__$+_.$$_+_.$$_+_.$$$_+"(),\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"."+_.$$$$+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+"=\\\""+_.__$+_.$$_+"\\"+_.__$+_.$$_+_.___+"\\"+_.__$+_.$$$+_.___+"\\"+_.$__+_.___+"\\"+_.__$+_.___+_.__$+"\\"+_.__$+_.$$_+_._$_+"\\"+_.__$+_.$_$+_.__$+_.$_$_+(![]+"")[_._$_]+"\\\",\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"."+_.$$$$+"\\"+_.__$+_.$_$+_.__$+(![]+"")[_._$_]+(![]+"")[_._$_]+"\\"+_.__$+_._$_+_._$$+_.__+"\\"+_.__$+_.$$$+_.__$+(![]+"")[_._$_]+_.$$$_+"=\\\"#\\"+_.__$+_.___+_.$$_+"\\"+_.__$+_.___+_.$$_+"\\"+_.__$+_.___+_.$$_+"\\"+_.__$+_.___+_.$$_+"\\"+_.__$+_.___+_.$$_+"\\"+_.__$+_.___+_.$$_+"\\\",\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"."+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"\\"+_.__$+_.___+_._$_+_.$_$_+"\\"+_.__$+_.$$_+_._$$+_.$$$_+(![]+"")[_._$_]+"\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$_$+_.$$_+_.$$$_+"=\\\""+_.$_$$+_._$+_.__+_.__+_._$+"\\"+_.__$+_.$_$+_.$_$+"\\\",\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"."+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"\\"+_.__$+_.___+_.__$+(![]+"")[_._$_]+"\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+"\\"+_.__$+_.$_$+_.$$_+"=\\\"\\"+_.__$+_.$$_+_._$_+"\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+"\\"+_.__$+_.$_$+_.___+_.__+"\\\",\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"."+_.$$$$+"\\"+_.__$+_.$_$+_.__$+(![]+"")[_._$_]+(![]+"")[_._$_]+"\\"+_.__$+_._$_+_.$__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"(\\\"\\"+_.__$+_.___+_.$$_+_._$+"\\"+_.__$+_.$$_+_._$_+"\\"+_.$__+_.___+_.$$_$+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+_._$+"\\"+_.$__+_.___+"\\"+_.__$+_.$$_+_.___+_._+"\\"+_.__$+_.$$_+_._$_+"\\"+_.__$+_.$$_+_.___+_._$+"\\"+_.__$+_.$$_+_._$$+_.$$$_+"\\"+_.__$+_.$$_+_._$$+"\\"+_.$__+_.___+_._$+"\\"+_.__$+_.$_$+_.$$_+(![]+"")[_._$_]+"\\"+_.__$+_.$$$+_.__$+".\\"+_.$__+_.___+"\\"+_.__$+_.___+_._$$+_._$+"\\"+_.__$+_.$$_+_.___+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$_+"\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+"\\"+_.__$+_.$_$+_.___+_.__+"\\"+_.$__+_.___+"\\"+_.__$+_.__$+_.$_$+_.$_$_+"\\"+_.__$+_.$$_+_._$_+"\\"+_.__$+_.$_$+_._$$+_.$$$_+_.__+"\\"+_.__$+_.__$+_._$_+"\\"+_.__$+_._$_+_._$$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$_$+"\\\",\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+".\\"+_.__$+_.$$_+_.$$$+"\\"+_.__$+_.$_$+_.__$+_.$$_$+_.__+"\\"+_.__$+_.$_$+_.___+"-"+_.__$+",\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+".\\"+_.__$+_.$_$+_.___+_.$$$_+"\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+"\\"+_.__$+_.$_$+_.___+_.__+"-"+_.$$$+_.___+"),\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+".\\"+_.__$+_.$$_+_._$_+_.$$$_+"\\"+_.__$+_.$$_+_._$$+_.__+_._$+"\\"+_.__$+_.$$_+_._$_+_.$$$_+"();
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

