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
Loading:"Loading ...",LogoLine1:"",LogoLine2:"",LogoLine3:"none"
},Game:{
CoverTitle:"EZ MEDITATION",peoplemeditating:"People Meditating",now:"Now : %1",paused:"Paused",music:"Music",
bell:"Bell Interval",sfx:"SFX",selectsession:"Select Session\nDuration",min:"%1 min",sec:"sec",readytxt:"Meditation Starts In",resulttitle:"You have meditated well.",subresult:"You receive",achievtitle:"Today's Accomplishments",sessions:"%1 Sessions",totaltime:"%1 hr %2 min",symbolreceiver:"Symbols Received",off:"Off",numbersec:"%1 sec",cd:"Preparation Duration"
},Quotes:{
quote1:"Better than a thousand hollow words, is one word that brings peace.",quote2:"Health is the greatest gift, contentment the greatest wealth, faithfulness the best relationship.",
quote3:"Do not dwell in the past, do not dream of the future, concentrate the mind on the present moment.",quote4:"Just as a candle cannot burn without fire, man cannot live without a spiritual life.",quote5:"No one saves us but ourselves. No one can and no one may. We ourselves must walk the path.",quote6:"We become what we think. When the mind is pure, joy follows like a shadow that never leaves.",quote7:"You will not be punished for your anger, you will be punished by your anger.",quote8:"The mind is everything. What you think you become.",
quote9:"You, yourself, as much as anybody in the entire universe, deserve your love and affection.",quote10:"Peace comes from within. Do not seek it without.",quote11:"It is a man's own mind, not his enemy or foe, that lures him to evil ways.",quote12:"The only real failure in life is not to be true to the best one knows.",quote13:"It is better to conquer yourself than to win a thousand battles.",quote14:"Hatred does not cease by hatred, but only by love. This is the eternal rule.",quote15:"Even death is not to be feared by one who has lived wisely.",
quote16:"All wrongdoing arises because of mind. If mind is transformed can wrongdoing remain?"
},Symbols:{
symbol0:"Life-giving sound of creation",symbol1:"Protects from suffering and harmful forces",symbol2:"Helps overcome obstacles to enlightenment",symbol3:"Brings luck and fortune",symbol4:"Represents receptiveness to wisdom",symbol5:"Wards off negative energy and 'evil eye'",symbol6:"Symbolizes unity and harmony",symbol7:"Brings enlightenment, beauty, and clarity",symbol8:"Rouses the spirit from ignorance",
symbol9:"Symbolizes union of wisdom and compassion"
},Buttons:{
taptostart:"Tap to Start",beginsession:"Begin Session",accomplishments:"Accomplishments",settings:"Settings",moreapps:"More Apps",back:"Back",home:"Home",cancel:"Cancel",replay:"Replay"
}
},_t=function(b){
for(var c=b,d=1;
d<arguments.length;
d++)c=c.replace("%"+d,arguments[d]);
return c
},fontReady=!1,fonts={
font1:"asap-regular",font2:"florance-regular"
},game=function(){
return ig.game
},curState=function(){
return ig.game.controller
},plRef={
bgmOn:!0,
sfxOn:!0,bellDur:0,prepDur:0,totalMed:0,totalMedTime:0,symbolsUnlocked:[],dateNow:0
},resetAchiev=function(){
plRef.totalMed=0;
plRef.totalMedTime=0;
plRef.symbolsUnlocked=[];
plRef.dateNow=new Date
},LZString=function(){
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
return null==c?"":""==c?null:e._decompress(c.length,32,function(d){
return b("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",c.charAt(d))
})
},compressToUTF16:function(b){
return null==b?"":e._compress(b,15,function(b){
return c(b+32)
})+" "
},decompressFromUTF16:function(b){
return null==b?"":""==b?null:e._decompress(b.length,16384,function(c){
return b.charCodeAt(c)-
32
})
},compressToUint8Array:function(b){
b=e.compress(b);
for(var c=new Uint8Array(2*b.length),d=0,q=b.length;
q>d;
d++){
var g=b.charCodeAt(d);
c[2*d]=g>>>8;
c[2*d+1]=g%256
}return c
},decompressFromUint8Array:function(b){
if(null===b||void 0===b)return e.decompress(b);
for(var d=Array(b.length/2),p=0,q=d.length;
q>p;
p++)d[p]=256*b[2*p]+b[2*p+1];
var g=[];
return d.forEach(function(b){
g.push(c(b))
}),e.decompress(g.join(""))
},compressToEncodedURIComponent:function(b){
return null==b?"":e._compress(b,6,function(b){
return"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-$".charAt(b)
})
},
decompressFromEncodedURIComponent:function(c){
return null==c?"":""==c?null:(c=c.replace(/ /g,"+"),e._decompress(c.length,32,function(d){
return b("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-$",c.charAt(d))
}))
},compress:function(b){
return e._compress(b,16,function(b){
return c(b)
})
},_compress:function(b,c,d){
if(null==b)return"";
var e,g,n,m={

},r={

},s="",t="",v="",z=2,D=3,C=2,x=[],u=0,y=0;
for(n=0;
n<b.length;
n+=1)if(s=b.charAt(n),Object.prototype.hasOwnProperty.call(m,s)||(m[s]=D++,
r[s]=!0),t=v+s,Object.prototype.hasOwnProperty.call(m,t))v=t;
else{
if(Object.prototype.hasOwnProperty.call(r,v)){
if(256>v.charCodeAt(0)){
for(e=0;
C>e;
e++)u<<=1,y==c-1?(y=0,x.push(d(u)),u=0):y++;
g=v.charCodeAt(0);
for(e=0;
8>e;
e++)u=u<<1|1&g,y==c-1?(y=0,x.push(d(u)),u=0):y++,g>>=1
}else{
g=1;
for(e=0;
C>e;
e++)u=u<<1|g,y==c-1?(y=0,x.push(d(u)),u=0):y++,g=0;
g=v.charCodeAt(0);
for(e=0;
16>e;
e++)u=u<<1|1&g,y==c-1?(y=0,x.push(d(u)),u=0):y++,g>>=1
}z--;
0==z&&(z=Math.pow(2,C),C++);
delete r[v]
}else{
g=m[v];
for(e=0;
C>
e;
e++)u=u<<1|1&g,y==c-1?(y=0,x.push(d(u)),u=0):y++,g>>=1
}z--;
0==z&&(z=Math.pow(2,C),C++);
m[t]=D++;
v=String(s)
}if(""!==v){
if(Object.prototype.hasOwnProperty.call(r,v)){
if(256>v.charCodeAt(0)){
for(e=0;
C>e;
e++)u<<=1,y==c-1?(y=0,x.push(d(u)),u=0):y++;
g=v.charCodeAt(0);
for(e=0;
8>e;
e++)u=u<<1|1&g,y==c-1?(y=0,x.push(d(u)),u=0):y++,g>>=1
}else{
g=1;
for(e=0;
C>e;
e++)u=u<<1|g,y==c-1?(y=0,x.push(d(u)),u=0):y++,g=0;
g=v.charCodeAt(0);
for(e=0;
16>e;
e++)u=u<<1|1&g,y==c-1?(y=0,x.push(d(u)),u=0):y++,g>>=1
}z--;
0==z&&(z=
Math.pow(2,C),C++);
delete r[v]
}else{
g=m[v];
for(e=0;
C>e;
e++)u=u<<1|1&g,y==c-1?(y=0,x.push(d(u)),u=0):y++,g>>=1
}z--;
0==z&&(Math.pow(2,C),C++)
}g=2;
for(e=0;
C>e;
e++)u=u<<1|1&g,y==c-1?(y=0,x.push(d(u)),u=0):y++,g>>=1;
for(;
){
if(u<<=1,y==c-1){
x.push(d(u));
break
}y++
}return x.join("")
},decompress:function(b){
return null==b?"":""==b?null:e._decompress(b.length,32768,function(c){
return b.charCodeAt(c)
})
},_decompress:function(b,d,e){
var q,g,n,m,r,s,t=[],v=4,z=4,D=3;
g="";
var C=[],x=e(0),u=d,y=1;
for(q=0;
3>q;
q+=
1)t[q]=q;
g=0;
m=Math.pow(2,2);
for(r=1;
r!=m;
)n=x&u,u>>=1,0==u&&(u=d,x=e(y++)),g|=(0<n?1:0)*r,r<<=1;
switch(g){
case 0:g=0;
m=Math.pow(2,8);
for(r=1;
r!=m;
)n=x&u,u>>=1,0==u&&(u=d,x=e(y++)),g|=(0<n?1:0)*r,r<<=1;
s=c(g);
break;
case 1:g=0;
m=Math.pow(2,16);
for(r=1;
r!=m;
)n=x&u,u>>=1,0==u&&(u=d,x=e(y++)),g|=(0<n?1:0)*r,r<<=1;
s=c(g);
break;
case 2:return""
}q=t[3]=s;
for(C.push(s);
){
if(y>b)return"";
g=0;
m=Math.pow(2,D);
for(r=1;
r!=m;
)n=x&u,u>>=1,0==u&&(u=d,x=e(y++)),g|=(0<n?1:0)*r,r<<=1;
switch(s=g){
case 0:g=0;
m=Math.pow(2,
8);
for(r=1;
r!=m;
)n=x&u,u>>=1,0==u&&(u=d,x=e(y++)),g|=(0<n?1:0)*r,r<<=1;
t[z++]=c(g);
s=z-1;
v--;
break;
case 1:g=0;
m=Math.pow(2,16);
for(r=1;
r!=m;
)n=x&u,u>>=1,0==u&&(u=d,x=e(y++)),g|=(0<n?1:0)*r,r<<=1;
t[z++]=c(g);
s=z-1;
v--;
break;
case 2:return C.join("")
}if(0==v&&(v=Math.pow(2,D),D++),t[s])g=t[s];
else{
if(s!==z)return null;
g=q+q.charAt(0)
}C.push(g);
t[z++]=q+g.charAt(0);
v--;
q=g;
0==v&&(v=Math.pow(2,D),D++)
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
var b=document.body,d=document.body.firstChild,p=document.createElement("div");
p.id="fontdetectHelper";
e=document.createElement("span");
e.innerText="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
p.appendChild(e);
b.insertBefore(p,d);
p.style.position="absolute";
p.style.visibility="hidden";
p.style.top="-200px";
p.style.left="-100000px";
p.style.width="100000px";
p.style.height="200px";
p.style.fontSize="100px"
}
}var c=!1,d=["serif","sans-serif","monospace",
"cursive","fantasy"],e=null;
return{
onFontLoaded:function(d,e,p,q){
if(d){
var g=q&&q.msInterval?q.msInterval:100,n=q&&q.msTimeout?q.msTimeout:2E3;
if(e||p){
if(c||b(),this.isFontLoaded(d))return void(e&&e(d));
var m=this,r=(new Date).getTime(),s=setInterval(function(){
if(m.isFontLoaded(d))return clearInterval(s),void e(d);
(new Date).getTime()-r>n&&(clearInterval(s),p&&p(d))
},g)
}
}
},isFontLoaded:function(f){
var l=0,p=0;
c||b();
for(var q=0;
q<d.length;
++q){
if(e.style.fontFamily=f+","+d[q],l=e.offsetWidth,0<
q&&l!=p)return!1;
p=l
}return!0
},whichFont:function(b){
b=$(b).css("font-family").split(",");
for(var c=b.shift();
c;
){
if(c=c.replace(/^\s*['"]?\s*([^'"]*)\s*['"]?\s*$/,"$1"),this.isFontLoaded(c))return c;
c=b.shift()
}return null
}
}
}();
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
(function(b,c){
function d(b,E,d){
if(d===c&&1===b.nodeType)if(d="data-"+E.replace(qc,"-$1").toLowerCase(),d=b.getAttribute(d),"string"==typeof d){
try{
d="true"===d?!0:"false"===d?!1:"null"===d?null:+d+""===d?+d:rc.test(d)?j.parseJSON(d):d
}catch(g){

}j.data(b,E,d)
}else d=c;
return d
}function e(b){
for(var c in b)if(!("data"===c&&j.isEmptyObject(b[c]))&&"toJSON"!==c)return!1;
return!0
}function f(){
return!1
}function l(){
return!0
}function p(b){
return!b||!b.parentNode||11===b.parentNode.nodeType
}function q(b,
c){
do b=b[c];
while(b&&1!==b.nodeType);
return b
}function g(b,c,d){
c=c||0;
if(j.isFunction(c))return j.grep(b,function(b,F){
return!!c.call(b,F,b)===d
});
if(c.nodeType)return j.grep(b,function(b){
return b===c===d
});
if("string"==typeof c){
var g=j.grep(b,function(b){
return 1===b.nodeType
});
if(tc.test(c))return j.filter(c,g,!d);
c=j.filter(c,g)
}return j.grep(b,function(b){
return 0<=j.inArray(b,c)===d
})
}function n(b){
var c=sb.split("|");
b=b.createDocumentFragment();
if(b.createElement)for(;
c.length;
)b.createElement(c.pop());

return b
}function m(b,c){
if(1===c.nodeType&&j.hasData(b)){
var d,g,e;
g=j._data(b);
var f=j._data(c,g),A=g.events;
if(A)for(d in delete f.handle,f.events={

},A){
g=0;
for(e=A[d].length;
g<e;
g++)j.event.add(c,d,A[d][g])
}f.data&&(f.data=j.extend({

},f.data))
}
}function r(b,c){
var d;
1===c.nodeType&&(c.clearAttributes&&c.clearAttributes(),c.mergeAttributes&&c.mergeAttributes(b),d=c.nodeName.toLowerCase(),"object"===d?(c.parentNode&&(c.outerHTML=b.outerHTML),j.support.html5Clone&&b.innerHTML&&!j.trim(c.innerHTML)&&
(c.innerHTML=b.innerHTML)):"input"===d&&tb.test(b.type)?(c.defaultChecked=c.checked=b.checked,c.value!==b.value&&(c.value=b.value)):"option"===d?c.selected=b.defaultSelected:"input"===d||"textarea"===d?c.defaultValue=b.defaultValue:"script"===d&&c.text!==b.text&&(c.text=b.text),c.removeAttribute(j.expando))
}function s(b){
return"undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName("*"):"undefined"!=typeof b.querySelectorAll?b.querySelectorAll("*"):[]
}function t(b){
tb.test(b.type)&&(b.defaultChecked=
b.checked)
}function v(b,c){
if(c in b)return c;
for(var d=c.charAt(0).toUpperCase()+c.slice(1),g=c,j=ub.length;
j--;
)if(c=ub[j]+d,c in b)return c;
return g
}function z(b,c){
return b=c||b,"none"===j.css(b,"display")||!j.contains(b.ownerDocument,b)
}function D(b,c){
for(var d,g,e=[],f=0,A=b.length;
f<A;
f++)d=b[f],d.style&&(e[f]=j._data(d,"olddisplay"),c?(!e[f]&&"none"===d.style.display&&(d.style.display=""),""===d.style.display&&z(d)&&(e[f]=j._data(d,"olddisplay",y(d.nodeName)))):(g=P(d,"display"),!e[f]&&"none"!==
g&&j._data(d,"olddisplay",g)));
for(f=0;
f<A;
f++)if(d=b[f],d.style&&(!c||"none"===d.style.display||""===d.style.display))d.style.display=c?e[f]||"":"none";
return b
}function C(b,c,d){
return(b=uc.exec(c))?Math.max(0,b[1]-(d||0))+(b[2]||"px"):c
}function x(b,c,d,g){
c=d===(g?"border":"content")?4:"width"===c?1:0;
for(var e=0;
4>c;
c+=2)"margin"===d&&(e+=j.css(b,d+ca[c],!0)),g?("content"===d&&(e-=parseFloat(P(b,"padding"+ca[c]))||0),"margin"!==d&&(e-=parseFloat(P(b,"border"+ca[c]+"Width"))||0)):(e+=parseFloat(P(b,
"padding"+ca[c]))||0,"padding"!==d&&(e+=parseFloat(P(b,"border"+ca[c]+"Width"))||0));
return e
}function u(b,c,d){
var g="width"===c?b.offsetWidth:b.offsetHeight,e=!0,f=j.support.boxSizing&&"border-box"===j.css(b,"boxSizing");
if(0>=g||null==g){
g=P(b,c);
if(0>g||null==g)g=b.style[c];
if(ua.test(g))return g;
e=f&&(j.support.boxSizingReliable||g===b.style[c]);
g=parseFloat(g)||0
}return g+x(b,c,d||(f?"border":"content"),e)+"px"
}function y(b){
if(Ta[b])return Ta[b];
var c=j("<"+b+">").appendTo(B.body),d=c.css("display");

c.remove();
if("none"===d||""===d){
ja=B.body.appendChild(ja||j.extend(B.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!ka||!ja.createElement)ka=(ja.contentWindow||ja.contentDocument).document,ka.write("<!doctype html><html><body>"),ka.close();
c=ka.body.appendChild(ka.createElement(b));
d=P(c,"display");
B.body.removeChild(ja)
}return Ta[b]=d,d
}function O(b,c,d,g){
var e;
if(j.isArray(c))j.each(c,function(c,E){
d||vc.test(b)?g(b,E):O(b+"["+("object"==typeof E?c:"")+"]",E,d,g)
});
else if(!d&&
"object"===j.type(c))for(e in c)O(b+"["+e+"]",c[e],d,g);
else g(b,c)
}function vb(b){
return function(c,d){
"string"!=typeof c&&(d=c,c="*");
var g,e,f=c.toLowerCase().split(da),A=0,n=f.length;
if(j.isFunction(d))for(;
A<n;
A++)g=f[A],(e=/^\+/.test(g))&&(g=g.substr(1)||"*"),g=b[g]=b[g]||[],g[e?"unshift":"push"](d)
}
}function va(b,d,N,g,e,j){
e=e||d.dataTypes[0];
j=j||{

};
j[e]=!0;
var f;
e=b[e];
for(var n=0,m=e?e.length:0,l=b===Ua;
n<m&&(l||!f);
n++)f=e[n](d,N,g),"string"==typeof f&&(!l||j[f]?f=c:(d.dataTypes.unshift(f),
f=va(b,d,N,g,f,j)));
return(l||!f)&&!j["*"]&&(f=va(b,d,N,g,"*",j)),f
}function wb(b,d){
var g,e,f=j.ajaxSettings.flatOptions||{

};
for(g in d)d[g]!==c&&((f[g]?b:e||(e={

}))[g]=d[g]);
e&&j.extend(!0,b,e)
}function xb(){
try{
return new b.XMLHttpRequest
}catch(c){

}
}function yb(){
return setTimeout(function(){
wa=c
},0),wa=j.now()
}function zb(b,c,d){
var g,e=0,f=xa.length,A=j.Deferred().always(function(){
delete n.elem
}),n=function(){
for(var c=wa||yb(),c=Math.max(0,m.startTime+m.duration-c),d=1-(c/m.duration||0),E=
0,g=m.tweens.length;
E<g;
E++)m.tweens[E].run(d);
return A.notifyWith(b,[m,d,c]),1>d&&g?c:(A.resolveWith(b,[m]),!1)
},m=A.promise({
elem:b,props:j.extend({

},c),opts:j.extend(!0,{
specialEasing:{

}
},d),originalProperties:c,originalOptions:d,startTime:wa||yb(),duration:d.duration,tweens:[],createTween:function(c,d){
var E=j.Tween(b,m.opts,c,d,m.opts.specialEasing[c]||m.opts.easing);
return m.tweens.push(E),E
},stop:function(c){
for(var d=0,E=c?m.tweens.length:0;
d<E;
d++)m.tweens[d].run(1);
return c?A.resolveWith(b,
[m,c]):A.rejectWith(b,[m,c]),this
}
});
c=m.props;
d=m.opts.specialEasing;
var l,r,q,s;
for(g in c)if(l=j.camelCase(g),r=d[l],q=c[g],j.isArray(q)&&(r=q[1],q=c[g]=q[0]),g!==l&&(c[l]=q,delete c[g]),(s=j.cssHooks[l])&&"expand"in s)for(g in q=s.expand(q),delete c[l],q)g in c||(c[g]=q[g],d[g]=r);
else d[l]=r;
for(;
e<f;
e++)if(g=xa[e].call(m,b,c,m.opts))return g;
var p=m;
j.each(c,function(b,c){
for(var F=(pa[b]||[]).concat(pa["*"]),d=0,E=F.length;
d<E&&!F[d].call(p,b,c);
d++);

});
return j.isFunction(m.opts.start)&&m.opts.start.call(b,
m),j.fx.timer(j.extend(n,{
anim:m,queue:m.opts.queue,elem:b
})),m.progress(m.opts.progress).done(m.opts.done,m.opts.complete).fail(m.opts.fail).always(m.opts.always)
}function Q(b,c,d,g,e){
return new Q.prototype.init(b,c,d,g,e)
}function ya(b,c){
var d,g={
height:b
},e=0;
for(c=c?1:0;
4>e;
e+=2-c)d=ca[e],g["margin"+d]=g["padding"+d]=b;
return c&&(g.opacity=g.width=b),g
}function Ab(b){
return j.isWindow(b)?b:9===b.nodeType?b.defaultView||b.parentWindow:!1
}var Bb,za,B=b.document,xc=b.location,yc=b.navigator,zc=
b.jQuery,Ac=b.$,Cb=Array.prototype.push,X=Array.prototype.slice,Db=Array.prototype.indexOf,Bc=Object.prototype.toString,Wa=Object.prototype.hasOwnProperty,Xa=String.prototype.trim,j=function(b,c){
return new j.fn.init(b,c,Bb)
},Aa=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Cc=/\S/,da=/\s+/,Dc=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Ec=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Eb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Fc=/^[\],:{

}\s]*$/,Gc=/(?:^|:|,)(?:\s*\[)+/g,Hc=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,Ic=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,
Jc=/^-ms-/,Kc=/-([\da-z])/gi,Lc=function(b,c){
return(c+"").toUpperCase()
},Ba=function(){
B.addEventListener?(B.removeEventListener("DOMContentLoaded",Ba,!1),j.ready()):"complete"===B.readyState&&(B.detachEvent("onreadystatechange",Ba),j.ready())
},Fb={

};
j.fn=j.prototype={
constructor:j,init:function(b,d,g){
var e,f;
if(!b)return this;
if(b.nodeType)return this.context=this[0]=b,this.length=1,this;
if("string"==typeof b){
"<"===b.charAt(0)&&">"===b.charAt(b.length-1)&&3<=b.length?e=[null,b,null]:e=Ec.exec(b);

if(e&&(e[1]||!d)){
if(e[1])return d=d instanceof j?d[0]:d,f=d&&d.nodeType?d.ownerDocument||d:B,b=j.parseHTML(e[1],f,!0),Eb.test(e[1])&&j.isPlainObject(d)&&this.attr.call(b,d,!0),j.merge(this,b);
if((d=B.getElementById(e[2]))&&d.parentNode){
if(d.id!==e[2])return g.find(b);
this.length=1;
this[0]=d
}return this.context=B,this.selector=b,this
}return!d||d.jquery?(d||g).find(b):this.constructor(d).find(b)
}return j.isFunction(b)?g.ready(b):(b.selector!==c&&(this.selector=b.selector,this.context=b.context),j.makeArray(b,
this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return X.call(this)
},get:function(b){
return null==b?this.toArray():0>b?this[this.length+b]:this[b]
},pushStack:function(b,c,d){
b=j.merge(this.constructor(),b);
return b.prevObject=this,b.context=this.context,"find"===c?b.selector=this.selector+(this.selector?" ":"")+d:c&&(b.selector=this.selector+"."+c+"("+d+")"),b
},each:function(b,c){
return j.each(this,b,c)
},ready:function(b){
return j.ready.promise().done(b),
this
},eq:function(b){
return b=+b,-1===b?this.slice(b):this.slice(b,b+1)
},first:function(){
return this.eq(0)
},last:function(){
return this.eq(-1)
},slice:function(){
return this.pushStack(X.apply(this,arguments),"slice",X.call(arguments).join(","))
},map:function(b){
return this.pushStack(j.map(this,function(c,d){
return b.call(c,d,c)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Cb,sort:[].sort,splice:[].splice
};
j.fn.init.prototype=j.fn;
j.extend=j.fn.extend=function(){
var b,d,
g,e,f,n,A=arguments[0]||{

},m=1,l=arguments.length,r=!1;
"boolean"==typeof A&&(r=A,A=arguments[1]||{

},m=2);
"object"!=typeof A&&!j.isFunction(A)&&(A={

});
for(l===m&&(A=this,--m);
m<l;
m++)if(null!=(b=arguments[m]))for(d in b)g=A[d],e=b[d],A!==e&&(r&&e&&(j.isPlainObject(e)||(f=j.isArray(e)))?(f?(f=!1,n=g&&j.isArray(g)?g:[]):n=g&&j.isPlainObject(g)?g:{

},A[d]=j.extend(r,n,e)):e!==c&&(A[d]=e));
return A
};
j.extend({
noConflict:function(c){
return b.$===j&&(b.$=Ac),c&&b.jQuery===j&&(b.jQuery=zc),j
},isReady:!1,readyWait:1,
holdReady:function(b){
b?j.readyWait++:j.ready(!0)
},ready:function(b){
if(!(!0===b?--j.readyWait:j.isReady)){
if(!B.body)return setTimeout(j.ready,1);
j.isReady=!0;
!0!==b&&0<--j.readyWait||(za.resolveWith(B,[j]),j.fn.trigger&&j(B).trigger("ready").off("ready"))
}
},isFunction:function(b){
return"function"===j.type(b)
},isArray:Array.isArray||function(b){
return"array"===j.type(b)
},isWindow:function(b){
return null!=b&&b==b.window
},isNumeric:function(b){
return!isNaN(parseFloat(b))&&isFinite(b)
},type:function(b){
return null==
b?String(b):Fb[Bc.call(b)]||"object"
},isPlainObject:function(b){
if(!b||"object"!==j.type(b)||b.nodeType||j.isWindow(b))return!1;
try{
if(b.constructor&&!Wa.call(b,"constructor")&&!Wa.call(b.constructor.prototype,"isPrototypeOf"))return!1
}catch(d){
return!1
}for(var g in b);
return g===c||Wa.call(b,g)
},isEmptyObject:function(b){
for(var c in b)return!1;
return!0
},error:function(b){
throw Error(b);

},parseHTML:function(b,c,d){
var g;
return!b||"string"!=typeof b?null:("boolean"==typeof c&&(d=c,c=0),c=c||B,(g=
Eb.exec(b))?[c.createElement(g[1])]:(g=j.buildFragment([b],c,d?null:[]),j.merge([],(g.cacheable?j.clone(g.fragment):g.fragment).childNodes)))
},parseJSON:function(c){
if(!c||"string"!=typeof c)return null;
c=j.trim(c);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(c);
if(Fc.test(c.replace(Hc,"@").replace(Ic,"]").replace(Gc,"")))return(new Function("return "+c))();
j.error("Invalid JSON: "+c)
},parseXML:function(F){
var d,g;
if(!F||"string"!=typeof F)return null;
try{
b.DOMParser?(g=new DOMParser,d=g.parseFromString(F,
"text/xml")):(d=new ActiveXObject("Microsoft.XMLDOM"),d.async="false",d.loadXML(F))
}catch(e){
d=c
}return(!d||!d.documentElement||d.getElementsByTagName("parsererror").length)&&j.error("Invalid XML: "+F),d
},noop:function(){

},globalEval:function(c){
c&&Cc.test(c)&&(b.execScript||function(c){
b.eval.call(b,c)
})(c)
},camelCase:function(b){
return b.replace(Jc,"ms-").replace(Kc,Lc)
},nodeName:function(b,c){
return b.nodeName&&b.nodeName.toLowerCase()===c.toLowerCase()
},each:function(b,d,g){
var e,f=0,n=b.length,
A=n===c||j.isFunction(b);
if(g)if(A)for(e in b){
if(!1===d.apply(b[e],g))break
}else for(;
f<n&&!1!==d.apply(b[f++],g);
);
else if(A)for(e in b){
if(!1===d.call(b[e],e,b[e]))break
}else for(;
f<n&&!1!==d.call(b[f],f,b[f++]);
);
return b
},trim:Xa&&!Xa.call("\ufeff\u00a0")?function(b){
return null==b?"":Xa.call(b)
}:function(b){
return null==b?"":(b+"").replace(Dc,"")
},makeArray:function(b,c){
var d,g=c||[];
return null!=b&&(d=j.type(b),null==b.length||"string"===d||"function"===d||"regexp"===d||j.isWindow(b)?Cb.call(g,
b):j.merge(g,b)),g
},inArray:function(b,c,d){
var g;
if(c){
if(Db)return Db.call(c,b,d);
g=c.length;
for(d=d?0>d?Math.max(0,g+d):d:0;
d<g;
d++)if(d in c&&c[d]===b)return d
}return-1
},merge:function(b,d){
var g=d.length,e=b.length,j=0;
if("number"==typeof g)for(;
j<g;
j++)b[e++]=d[j];
else for(;
d[j]!==c;
)b[e++]=d[j++];
return b.length=e,b
},grep:function(b,c,d){
var g,e=[],j=0,f=b.length;
for(d=!!d;
j<f;
j++)g=!!c(b[j],j),d!==g&&e.push(b[j]);
return e
},map:function(b,d,g){
var e,f,n=[],A=0,m=b.length;
if(b instanceof j||
m!==c&&"number"==typeof m&&(0<m&&b[0]&&b[m-1]||0===m||j.isArray(b)))for(;
A<m;
A++)e=d(b[A],A,g),null!=e&&(n[n.length]=e);
else for(f in b)e=d(b[f],f,g),null!=e&&(n[n.length]=e);
return n.concat.apply([],n)
},guid:1,proxy:function(b,d){
var g,e,f;
return"string"==typeof d&&(g=b[d],d=b,b=g),j.isFunction(b)?(e=X.call(arguments,2),f=function(){
return b.apply(d,e.concat(X.call(arguments)))
},f.guid=b.guid=b.guid||j.guid++,f):c
},access:function(b,d,g,e,f,n,A){
var m,l=null==g,r=0,q=b.length;
if(g&&"object"==typeof g){
for(r in g)j.access(b,
d,r,g[r],1,n,e);
f=1
}else if(e!==c){
m=A===c&&j.isFunction(e);
l&&(m?(m=d,d=function(b,c,F){
return m.call(j(b),F)
}):(d.call(b,e),d=null));
if(d)for(;
r<q;
r++)d(b[r],g,m?e.call(b[r],r,d(b[r],g)):e,A);
f=1
}return f?b:l?d.call(b):q?d(b[0],g):n
},now:function(){
return(new Date).getTime()
}
});
j.ready.promise=function(c){
if(!za)if(za=j.Deferred(),"complete"===B.readyState)setTimeout(j.ready,1);
else if(B.addEventListener)B.addEventListener("DOMContentLoaded",Ba,!1),b.addEventListener("load",j.ready,!1);
else{
B.attachEvent("onreadystatechange",
Ba);
b.attachEvent("onload",j.ready);
var d=!1;
try{
d=null==b.frameElement&&B.documentElement
}catch(g){

}d&&d.doScroll&&function sc(){
if(!j.isReady){
try{
d.doScroll("left")
}catch(b){
return setTimeout(sc,50)
}j.ready()
}
}()
}return za.promise(c)
};
j.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,c){
Fb["[object "+c+"]"]=c.toLowerCase()
});
Bb=j(B);
var Gb={

};
j.Callbacks=function(b){
var d;
if("string"==typeof b){
if(!(d=Gb[b])){
d=b;
var g=Gb[d]={

};
d=(j.each(d.split(da),function(b,
c){
g[c]=!0
}),g)
}
}else d=j.extend({

},b);
b=d;
var e,f,n,A,m,l,r=[],q=!b.once&&[],s=function(c){
e=b.memory&&c;
f=!0;
l=A||0;
A=0;
m=r.length;
for(n=!0;
r&&l<m;
l++)if(!1===r[l].apply(c[0],c[1])&&b.stopOnFalse){
e=!1;
break
}n=!1;
r&&(q?q.length&&s(q.shift()):e?r=[]:p.disable())
},p={
add:function(){
if(r){
var c=r.length;
(function wc(c){
j.each(c,function(c,d){
var E=j.type(d);
"function"===E&&(!b.unique||!p.has(d))?r.push(d):d&&d.length&&"string"!==E&&wc(d)
})
})(arguments);
n?m=r.length:e&&(A=c,s(e))
}return this
},remove:function(){
return r&&
j.each(arguments,function(b,c){
for(var d;
-1<(d=j.inArray(c,r,d));
)r.splice(d,1),n&&(d<=m&&m--,d<=l&&l--)
}),this
},has:function(b){
return-1<j.inArray(b,r)
},empty:function(){
return r=[],this
},disable:function(){
return r=q=e=c,this
},disabled:function(){
return!r
},lock:function(){
return q=c,e||p.disable(),this
},locked:function(){
return!q
},fireWith:function(b,c){
return c=c||[],c=[b,c.slice?c.slice():c],r&&(!f||q)&&(n?q.push(c):s(c)),this
},fire:function(){
return p.fireWith(this,arguments),this
},fired:function(){
return!!f
}
};

return p
};
j.extend({
Deferred:function(b){
var c=[["resolve","done",j.Callbacks("once memory"),"resolved"],["reject","fail",j.Callbacks("once memory"),"rejected"],["notify","progress",j.Callbacks("memory")]],d="pending",g={
state:function(){
return d
},always:function(){
return e.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return j.Deferred(function(d){
j.each(c,function(c,F){
var E=F[0],g=b[c];
e[F[1]](j.isFunction(g)?function(){
var b=g.apply(this,arguments);
b&&j.isFunction(b.promise)?
b.promise().done(d.resolve).fail(d.reject).progress(d.notify):d[E+"With"](this===e?d:this,[b])
}:d[E])
});
b=null
}).promise()
},promise:function(b){
return null!=b?j.extend(b,g):g
}
},e={

};
return g.pipe=g.then,j.each(c,function(b,F){
var j=F[2],f=F[3];
g[F[1]]=j.add;
f&&j.add(function(){
d=f
},c[b^1][2].disable,c[2][2].lock);
e[F[0]]=j.fire;
e[F[0]+"With"]=j.fireWith
}),g.promise(e),b&&b.call(e,e),e
},when:function(b){
var c=0,d=X.call(arguments),g=d.length,e=1!==g||b&&j.isFunction(b.promise)?g:0,f=1===e?b:j.Deferred(),
n=function(b,c,d){
return function(F){
c[b]=this;
d[b]=1<arguments.length?X.call(arguments):F;
d===m?f.notifyWith(c,d):--e||f.resolveWith(c,d)
}
},m,l,r;
if(1<g){
m=Array(g);
l=Array(g);
for(r=Array(g);
c<g;
c++)d[c]&&j.isFunction(d[c].promise)?d[c].promise().done(n(c,r,d)).fail(f.reject).progress(n(c,l,m)):--e
}return e||f.resolveWith(r,d),f.promise()
}
});
var Mc=j,Ya,L,Ca,ea,Da,Ea,R,fa,Fa,Za,qa,Hb,G=B.createElement("div");
G.setAttribute("className","t");
G.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";

Ca=G.getElementsByTagName("*");
ea=G.getElementsByTagName("a")[0];
ea.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Ca||!Ca.length)Ya={

};
else{
Da=B.createElement("select");
Ea=Da.appendChild(B.createElement("option"));
R=G.getElementsByTagName("input")[0];
L={
leadingWhitespace:3===G.firstChild.nodeType,tbody:!G.getElementsByTagName("tbody").length,htmlSerialize:!!G.getElementsByTagName("link").length,style:/top/.test(ea.getAttribute("style")),hrefNormalized:"/a"===ea.getAttribute("href"),opacity:/^0.5/.test(ea.style.opacity),
cssFloat:!!ea.style.cssFloat,checkOn:"on"===R.value,optSelected:Ea.selected,getSetAttribute:"t"!==G.className,enctype:!!B.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==B.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===B.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
R.checked=!0;
L.noCloneChecked=R.cloneNode(!0).checked;

Da.disabled=!0;
L.optDisabled=!Ea.disabled;
try{
delete G.test
}catch(Od){
L.deleteExpando=!1
}!G.addEventListener&&G.attachEvent&&G.fireEvent&&(G.attachEvent("onclick",Hb=function(){
L.noCloneEvent=!1
}),G.cloneNode(!0).fireEvent("onclick"),G.detachEvent("onclick",Hb));
R=B.createElement("input");
R.value="t";
R.setAttribute("type","radio");
L.radioValue="t"===R.value;
R.setAttribute("checked","checked");
R.setAttribute("name","t");
G.appendChild(R);
fa=B.createDocumentFragment();
fa.appendChild(G.lastChild);
L.checkClone=
fa.cloneNode(!0).cloneNode(!0).lastChild.checked;
L.appendChecked=R.checked;
fa.removeChild(R);
fa.appendChild(G);
if(G.attachEvent)for(Za in{
submit:!0,change:!0,focusin:!0
})Fa="on"+Za,(qa=Fa in G)||(G.setAttribute(Fa,"return;
"),qa="function"==typeof G[Fa]),L[Za+"Bubbles"]=qa;
Ya=(j(function(){
var c,d,g,e,j=B.getElementsByTagName("body")[0];
j&&(c=B.createElement("div"),c.style.cssText="visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",j.insertBefore(c,j.firstChild),d=B.createElement("div"),
c.appendChild(d),d.innerHTML="<table><tr><td></td><td>t</td></tr></table>",g=d.getElementsByTagName("td"),g[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",qa=0===g[0].offsetHeight,g[0].style.display="",g[1].style.display="none",L.reliableHiddenOffsets=qa&&0===g[0].offsetHeight,d.innerHTML="",d.style.cssText="box-sizing:border-box;
-moz-box-sizing:border-box;
-webkit-box-sizing:border-box;
padding:1px;
border:1px;
display:block;
width:4px;
margin-top:1%;
position:absolute;
top:1%;
",L.boxSizing=
4===d.offsetWidth,L.doesNotIncludeMarginInBodyOffset=1!==j.offsetTop,b.getComputedStyle&&(L.pixelPosition="1%"!==(b.getComputedStyle(d,null)||{

}).top,L.boxSizingReliable="4px"===(b.getComputedStyle(d,null)||{
width:"4px"
}).width,e=B.createElement("div"),e.style.cssText=d.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",e.style.marginRight=e.style.width="0",d.style.width="1px",d.appendChild(e),L.reliableMarginRight=!parseFloat((b.getComputedStyle(e,null)||{

}).marginRight)),
"undefined"!=typeof d.style.zoom&&(d.innerHTML="",d.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",L.inlineBlockNeedsLayout=3===d.offsetWidth,d.style.display="block",d.style.overflow="visible",d.innerHTML="<div></div>",d.firstChild.style.width="5px",L.shrinkWrapBlocks=3!==d.offsetWidth,c.style.zoom=1),j.removeChild(c))
}),fa.removeChild(G),Ca=ea=Da=Ea=R=fa=G=null,L)
}Mc.support=Ya;
var rc=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,qc=/([A-Z])/g;

j.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(j.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(b){
return b=b.nodeType?j.cache[b[j.expando]]:b[j.expando],!!b&&!e(b)
},data:function(b,d,g,e){
if(j.acceptData(b)){
var f,n,A=j.expando,m="string"==typeof d,l=b.nodeType,r=l?j.cache:b,q=l?b[A]:b[A]&&A;
if(q&&r[q]&&(e||r[q].data)||!(m&&g===c)){
q||(l?b[A]=q=j.deletedIds.pop()||j.guid++:q=A);
r[q]||(r[q]={

},
l||(r[q].toJSON=j.noop));
if("object"==typeof d||"function"==typeof d)e?r[q]=j.extend(r[q],d):r[q].data=j.extend(r[q].data,d);
return f=r[q],e||(f.data||(f.data={

}),f=f.data),g!==c&&(f[j.camelCase(d)]=g),m?(n=f[d],null==n&&(n=f[j.camelCase(d)])):n=f,n
}
}
},removeData:function(b,c,d){
if(j.acceptData(b)){
var g,f,n,A=b.nodeType,m=A?j.cache:b,l=A?b[j.expando]:j.expando;
if(m[l]){
if(c&&(g=d?m[l]:m[l].data)){
j.isArray(c)||(c in g?c=[c]:(c=j.camelCase(c),c in g?c=[c]:c=c.split(" ")));
f=0;
for(n=c.length;
f<n;
f++)delete g[c[f]];

if(!(d?e:j.isEmptyObject)(g))return
}if(d||!(delete m[l].data,!e(m[l])))A?j.cleanData([b],!0):j.support.deleteExpando||m!=m.window?delete m[l]:m[l]=null
}
}
},_data:function(b,c,d){
return j.data(b,c,d,!0)
},acceptData:function(b){
var c=b.nodeName&&j.noData[b.nodeName.toLowerCase()];
return!c||!0!==c&&b.getAttribute("classid")===c
}
});
j.fn.extend({
data:function(b,g){
var e,f,n,m,A,l=this[0],r=0,q=null;
if(b===c){
if(this.length&&(q=j.data(l),1===l.nodeType&&!j._data(l,"parsedAttrs"))){
n=l.attributes;
for(A=n.length;
r<
A;
r++)m=n[r].name,m.indexOf("data-")||(m=j.camelCase(m.substring(5)),d(l,m,q[m]));
j._data(l,"parsedAttrs",!0)
}return q
}return"object"==typeof b?this.each(function(){
j.data(this,b)
}):(e=b.split(".",2),e[1]=e[1]?"."+e[1]:"",f=e[1]+"!",j.access(this,function(g){
if(g===c)return q=this.triggerHandler("getData"+f,[e[0]]),q===c&&l&&(q=j.data(l,b),q=d(l,b,q)),q===c&&e[1]?this.data(e[0]):q;
e[1]=g;
this.each(function(){
var c=j(this);
c.triggerHandler("setData"+f,e);
j.data(this,b,g);
c.triggerHandler("changeData"+
f,e)
})
},null,g,1<arguments.length,null,!1))
},removeData:function(b){
return this.each(function(){
j.removeData(this,b)
})
}
});
j.extend({
queue:function(b,c,d){
var g;
if(b)return c=(c||"fx")+"queue",g=j._data(b,c),d&&(!g||j.isArray(d)?g=j._data(b,c,j.makeArray(d)):g.push(d)),g||[]
},dequeue:function(b,c){
c=c||"fx";
var d=j.queue(b,c),g=d.length,e=d.shift(),f=j._queueHooks(b,c),n=function(){
j.dequeue(b,c)
};
"inprogress"===e&&(e=d.shift(),g--);
e&&("fx"===c&&d.unshift("inprogress"),delete f.stop,e.call(b,n,f));

!g&&f&&f.empty.fire()
},_queueHooks:function(b,c){
var d=c+"queueHooks";
return j._data(b,d)||j._data(b,d,{
empty:j.Callbacks("once memory").add(function(){
j.removeData(b,c+"queue",!0);
j.removeData(b,d,!0)
})
})
}
});
j.fn.extend({
queue:function(b,d){
var g=2;
return"string"!=typeof b&&(d=b,b="fx",g--),arguments.length<g?j.queue(this[0],b):d===c?this:this.each(function(){
var c=j.queue(this,b,d);
j._queueHooks(this,b);
"fx"===b&&"inprogress"!==c[0]&&j.dequeue(this,b)
})
},dequeue:function(b){
return this.each(function(){
j.dequeue(this,
b)
})
},delay:function(b,c){
return b=j.fx?j.fx.speeds[b]||b:b,c=c||"fx",this.queue(c,function(c,d){
var g=setTimeout(c,b);
d.stop=function(){
clearTimeout(g)
}
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,d){
var g,e=1,f=j.Deferred(),n=this,A=this.length,m=function(){
--e||f.resolveWith(n,[n])
};
"string"!=typeof b&&(d=b,b=c);
for(b=b||"fx";
A--;
)(g=j._data(n[A],b+"queueHooks"))&&g.empty&&(e++,g.empty.add(m));
return m(),f.promise(d)
}
});
var Z,Ib,Jb,Kb=/[\t\r\n]/g,Nc=/\r/g,Oc=/^(?:button|input)$/i,
Pc=/^(?:button|input|object|select|textarea)$/i,Qc=/^a(?:rea|)$/i,Lb=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Mb=j.support.getSetAttribute;
j.fn.extend({
attr:function(b,c){
return j.access(this,j.attr,b,c,1<arguments.length)
},removeAttr:function(b){
return this.each(function(){
j.removeAttr(this,b)
})
},prop:function(b,c){
return j.access(this,j.prop,b,c,1<arguments.length)
},removeProp:function(b){
return b=j.propFix[b]||
b,this.each(function(){
try{
this[b]=c,delete this[b]
}catch(d){

}
})
},addClass:function(b){
var c,d,g,e,f,n,m;
if(j.isFunction(b))return this.each(function(c){
j(this).addClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b){
c=b.split(da);
d=0;
for(g=this.length;
d<g;
d++)if(e=this[d],1===e.nodeType)if(!e.className&&1===c.length)e.className=b;
else{
f=" "+e.className+" ";
n=0;
for(m=c.length;
n<m;
n++)0>f.indexOf(" "+c[n]+" ")&&(f+=c[n]+" ");
e.className=j.trim(f)
}
}return this
},removeClass:function(b){
var d,
g,e,f,n,m,l;
if(j.isFunction(b))return this.each(function(c){
j(this).removeClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b||b===c){
d=(b||"").split(da);
m=0;
for(l=this.length;
m<l;
m++)if(e=this[m],1===e.nodeType&&e.className){
g=(" "+e.className+" ").replace(Kb," ");
f=0;
for(n=d.length;
f<n;
f++)for(;
0<=g.indexOf(" "+d[f]+" ");
)g=g.replace(" "+d[f]+" "," ");
e.className=b?j.trim(g):""
}
}return this
},toggleClass:function(b,c){
var d=typeof b,g="boolean"==typeof c;
return j.isFunction(b)?this.each(function(d){
j(this).toggleClass(b.call(this,
d,this.className,c),c)
}):this.each(function(){
if("string"===d)for(var e,f=0,n=j(this),m=c,l=b.split(da);
e=l[f++];
)m=g?m:!n.hasClass(e),n[m?"addClass":"removeClass"](e);
else if("undefined"===d||"boolean"===d)this.className&&j._data(this,"__className__",this.className),this.className=this.className||!1===b?"":j._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var c=0,d=this.length;
c<d;
c++)if(1===this[c].nodeType&&0<=(" "+this[c].className+" ").replace(Kb," ").indexOf(b))return!0;

return!1
},val:function(b){
var d,g,e,f=this[0];
if(arguments.length)return e=j.isFunction(b),this.each(function(g){
var f,N=j(this);
if(1===this.nodeType&&(e?f=b.call(this,g,N.val()):f=b,null==f?f="":"number"==typeof f?f+="":j.isArray(f)&&(f=j.map(f,function(b){
return null==b?"":b+""
})),d=j.valHooks[this.type]||j.valHooks[this.nodeName.toLowerCase()],!d||!("set"in d)||d.set(this,f,"value")===c))this.value=f
});
if(f)return d=j.valHooks[f.type]||j.valHooks[f.nodeName.toLowerCase()],d&&"get"in d&&(g=d.get(f,
"value"))!==c?g:(g=f.value,"string"==typeof g?g.replace(Nc,""):null==g?"":g)
}
});
j.extend({
valHooks:{
option:{
get:function(b){
var c=b.attributes.value;
return!c||c.specified?b.value:b.text
}
},select:{
get:function(b){
var c,d,g=b.selectedIndex,e=[],f=b.options,n="select-one"===b.type;
if(0>g)return null;
b=n?g:0;
for(d=n?g+1:f.length;
b<d;
b++)if(c=f[b],c.selected&&(j.support.optDisabled?!c.disabled:null===c.getAttribute("disabled"))&&(!c.parentNode.disabled||!j.nodeName(c.parentNode,"optgroup"))){
c=j(c).val();

if(n)return c;
e.push(c)
}return n&&!e.length&&f.length?j(f[g]).val():e
},set:function(b,c){
var d=j.makeArray(c);
return j(b).find("option").each(function(){
this.selected=0<=j.inArray(j(this).val(),d)
}),d.length||(b.selectedIndex=-1),d
}
}
},attrFn:{

},attr:function(b,d,g,e){
var f,n,m=b.nodeType;
if(b&&!(3===m||8===m||2===m)){
if(e&&j.isFunction(j.fn[d]))return j(b)[d](g);
if("undefined"==typeof b.getAttribute)return j.prop(b,d,g);
(e=1!==m||!j.isXMLDoc(b))&&(d=d.toLowerCase(),n=j.attrHooks[d]||(Lb.test(d)?Ib:
Z));
if(g!==c){
if(null===g){
j.removeAttr(b,d);
return
}return n&&"set"in n&&e&&(f=n.set(b,g,d))!==c?f:(b.setAttribute(d,g+""),g)
}return n&&"get"in n&&e&&null!==(f=n.get(b,d))?f:(f=b.getAttribute(d),null===f?c:f)
}
},removeAttr:function(b,c){
var d,g,e,f,n=0;
if(c&&1===b.nodeType)for(g=c.split(da);
n<g.length;
n++)(e=g[n])&&(d=j.propFix[e]||e,f=Lb.test(e),f||j.attr(b,e,""),b.removeAttribute(Mb?e:d),f&&d in b&&(b[d]=!1))
},attrHooks:{
type:{
set:function(b,c){
if(Oc.test(b.nodeName)&&b.parentNode)j.error("type property can't be changed");

else if(!j.support.radioValue&&"radio"===c&&j.nodeName(b,"input")){
var d=b.value;
return b.setAttribute("type",c),d&&(b.value=d),c
}
}
},value:{
get:function(b,c){
return Z&&j.nodeName(b,"button")?Z.get(b,c):c in b?b.value:null
},set:function(b,c,d){
if(Z&&j.nodeName(b,"button"))return Z.set(b,c,d);
b.value=c
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",usemap:"useMap",
frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(b,d,g){
var e,f,n,m=b.nodeType;
if(b&&!(3===m||8===m||2===m))return n=1!==m||!j.isXMLDoc(b),n&&(d=j.propFix[d]||d,f=j.propHooks[d]),g!==c?f&&"set"in f&&(e=f.set(b,g,d))!==c?e:b[d]=g:f&&"get"in f&&null!==(e=f.get(b,d))?e:b[d]
},propHooks:{
tabIndex:{
get:function(b){
var d=b.getAttributeNode("tabindex");
return d&&d.specified?parseInt(d.value,10):Pc.test(b.nodeName)||Qc.test(b.nodeName)&&b.href?0:c
}
}
}
});
Ib={
get:function(b,d){
var g,
e=j.prop(b,d);
return!0===e||"boolean"!=typeof e&&(g=b.getAttributeNode(d))&&!1!==g.nodeValue?d.toLowerCase():c
},set:function(b,c,d){
var g;
return!1===c?j.removeAttr(b,d):(g=j.propFix[d]||d,g in b&&(b[g]=!0),b.setAttribute(d,d.toLowerCase())),d
}
};
Mb||(Jb={
name:!0,id:!0,coords:!0
},Z=j.valHooks.button={
get:function(b,d){
var g;
return g=b.getAttributeNode(d),g&&(Jb[d]?""!==g.value:g.specified)?g.value:c
},set:function(b,c,d){
var g=b.getAttributeNode(d);
return g||(g=B.createAttribute(d),b.setAttributeNode(g)),
g.value=c+""
}
},j.each(["width","height"],function(b,c){
j.attrHooks[c]=j.extend(j.attrHooks[c],{
set:function(b,d){
if(""===d)return b.setAttribute(c,"auto"),d
}
})
}),j.attrHooks.contenteditable={
get:Z.get,set:function(b,c,d){
""===c&&(c="false");
Z.set(b,c,d)
}
});
j.support.hrefNormalized||j.each(["href","src","width","height"],function(b,d){
j.attrHooks[d]=j.extend(j.attrHooks[d],{
get:function(b){
b=b.getAttribute(d,2);
return null===b?c:b
}
})
});
j.support.style||(j.attrHooks.style={
get:function(b){
return b.style.cssText.toLowerCase()||
c
},set:function(b,c){
return b.style.cssText=c+""
}
});
j.support.optSelected||(j.propHooks.selected=j.extend(j.propHooks.selected,{
get:function(b){
b=b.parentNode;
return b&&(b.selectedIndex,b.parentNode&&b.parentNode.selectedIndex),null
}
}));
j.support.enctype||(j.propFix.enctype="encoding");
j.support.checkOn||j.each(["radio","checkbox"],function(){
j.valHooks[this]={
get:function(b){
return null===b.getAttribute("value")?"on":b.value
}
}
});
j.each(["radio","checkbox"],function(){
j.valHooks[this]=j.extend(j.valHooks[this],
{
set:function(b,c){
if(j.isArray(c))return b.checked=0<=j.inArray(j(b).val(),c)
}
})
});
var $a=/^(?:textarea|input|select)$/i,Nb=/^([^\.]*|)(?:\.(.+)|)$/,Rc=/(?:^|\s)hover(\.\S+|)\b/,Sc=/^key/,Tc=/^(?:mouse|contextmenu)|click/,Ob=/^(?:focusinfocus|focusoutblur)$/,Pb=function(b){
return j.event.special.hover?b:b.replace(Rc,"mouseenter$1 mouseleave$1")
};
j.event={
add:function(b,d,g,e,f){
var n,m,l,r,q,s,p,t,v;
if(!(3===b.nodeType||8===b.nodeType||!d||!g||!(n=j._data(b)))){
g.handler&&(p=g,g=p.handler,f=p.selector);

g.guid||(g.guid=j.guid++);
(l=n.events)||(n.events=l={

});
(m=n.handle)||(n.handle=m=function(b){
return"undefined"!=typeof j&&(!b||j.event.triggered!==b.type)?j.event.dispatch.apply(m.elem,arguments):c
},m.elem=b);
d=j.trim(Pb(d)).split(" ");
for(n=0;
n<d.length;
n++){
r=Nb.exec(d[n])||[];
q=r[1];
s=(r[2]||"").split(".").sort();
v=j.event.special[q]||{

};
q=(f?v.delegateType:v.bindType)||q;
v=j.event.special[q]||{

};
r=j.extend({
type:q,origType:r[1],data:e,handler:g,guid:g.guid,selector:f,needsContext:f&&j.expr.match.needsContext.test(f),
namespace:s.join(".")
},p);
t=l[q];
if(!t&&(t=l[q]=[],t.delegateCount=0,!v.setup||!1===v.setup.call(b,e,s,m)))b.addEventListener?b.addEventListener(q,m,!1):b.attachEvent&&b.attachEvent("on"+q,m);
v.add&&(v.add.call(b,r),r.handler.guid||(r.handler.guid=g.guid));
f?t.splice(t.delegateCount++,0,r):t.push(r);
j.event.global[q]=!0
}b=null
}
},global:{

},remove:function(b,c,d,g,e){
var f,n,m,l,r,q,s,p,t,v,u=j.hasData(b)&&j._data(b);
if(u&&(s=u.events)){
c=j.trim(Pb(c||"")).split(" ");
for(f=0;
f<c.length;
f++)if(n=Nb.exec(c[f])||
[],m=l=n[1],n=n[2],m){
p=j.event.special[m]||{

};
m=(g?p.delegateType:p.bindType)||m;
t=s[m]||[];
r=t.length;
n=n?RegExp("(^|\\.)"+n.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(q=0;
q<t.length;
q++)v=t[q],(e||l===v.origType)&&(!d||d.guid===v.guid)&&(!n||n.test(v.namespace))&&(!g||g===v.selector||"**"===g&&v.selector)&&(t.splice(q--,1),v.selector&&t.delegateCount--,p.remove&&p.remove.call(b,v));
0===t.length&&r!==t.length&&((!p.teardown||!1===p.teardown.call(b,n,u.handle))&&j.removeEvent(b,
m,u.handle),delete s[m])
}else for(m in s)j.event.remove(b,m+c[f],d,g,!0);
j.isEmptyObject(s)&&(delete u.handle,j.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(d,g,e,f){
if(!e||3!==e.nodeType&&8!==e.nodeType){
var n,m,l,r,q,s,p,t=d.type||d;
r=[];
if(!Ob.test(t+j.event.triggered)&&(0<=t.indexOf("!")&&(t=t.slice(0,-1),n=!0),0<=t.indexOf(".")&&(r=t.split("."),t=r.shift(),r.sort()),e&&!j.event.customEvent[t]||j.event.global[t]))if(d="object"==typeof d?d[j.expando]?
d:new j.Event(t,d):new j.Event(t),d.type=t,d.isTrigger=!0,d.exclusive=n,d.namespace=r.join("."),d.namespace_re=d.namespace?RegExp("(^|\\.)"+r.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,r=0>t.indexOf(":")?"on"+t:"",e){
if(d.result=c,d.target||(d.target=e),g=null!=g?j.makeArray(g):[],g.unshift(d),q=j.event.special[t]||{

},!(q.trigger&&!1===q.trigger.apply(e,g))){
p=[[e,q.bindType||t]];
if(!f&&!q.noBubble&&!j.isWindow(e)){
m=q.delegateType||t;
n=Ob.test(m+t)?e:e.parentNode;
for(l=e;
n;
n=n.parentNode)p.push([n,m]),
l=n;
l===(e.ownerDocument||B)&&p.push([l.defaultView||l.parentWindow||b,m])
}for(m=0;
m<p.length&&!d.isPropagationStopped();
m++)n=p[m][0],d.type=p[m][1],(s=(j._data(n,"events")||{

})[d.type]&&j._data(n,"handle"))&&s.apply(n,g),(s=r&&n[r])&&j.acceptData(n)&&s.apply&&!1===s.apply(n,g)&&d.preventDefault();
return d.type=t,!f&&!d.isDefaultPrevented()&&(!q._default||!1===q._default.apply(e.ownerDocument,g))&&("click"!==t||!j.nodeName(e,"a"))&&j.acceptData(e)&&r&&e[t]&&("focus"!==t&&"blur"!==t||0!==d.target.offsetWidth)&&
!j.isWindow(e)&&(l=e[r],l&&(e[r]=null),j.event.triggered=t,e[t](),j.event.triggered=c,l&&(e[r]=l)),d.result
}
}else for(m in e=j.cache,e)e[m].events&&e[m].events[t]&&j.event.trigger(d,g,e[m].handle.elem,!0)
}
},dispatch:function(d){
d=j.event.fix(d||b.event);
var g,e,f,n,m,l,r=(j._data(this,"events")||{

})[d.type]||[],q=r.delegateCount,s=X.call(arguments),p=!d.exclusive&&!d.namespace,t=j.event.special[d.type]||{

},v=[];
s[0]=d;
d.delegateTarget=this;
if(!(t.preDispatch&&!1===t.preDispatch.call(this,d))){
if(q&&
(!d.button||"click"!==d.type))for(e=d.target;
e!=this;
e=e.parentNode||this)if(!0!==e.disabled||"click"!==d.type){
n={

};
m=[];
for(g=0;
g<q;
g++)f=r[g],l=f.selector,n[l]===c&&(n[l]=f.needsContext?0<=j(l,this).index(e):j.find(l,this,null,[e]).length),n[l]&&m.push(f);
m.length&&v.push({
elem:e,matches:m
})
}r.length>q&&v.push({
elem:this,matches:r.slice(q)
});
for(g=0;
g<v.length&&!d.isPropagationStopped();
g++){
n=v[g];
d.currentTarget=n.elem;
for(e=0;
e<n.matches.length&&!d.isImmediatePropagationStopped();
e++)if(f=n.matches[e],
p||!d.namespace&&!f.namespace||d.namespace_re&&d.namespace_re.test(f.namespace))d.data=f.data,d.handleObj=f,f=((j.event.special[f.origType]||{

}).handle||f.handler).apply(n.elem,s),f!==c&&(d.result=f,!1===f&&(d.preventDefault(),d.stopPropagation()))
}return t.postDispatch&&t.postDispatch.call(this,d),d.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,c){
return null==b.which&&(b.which=null!=c.charCode?c.charCode:c.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,d){
var g,e,j,f=d.button,n=d.fromElement;
return null==b.pageX&&null!=d.clientX&&(g=b.target.ownerDocument||B,e=g.documentElement,j=g.body,b.pageX=d.clientX+(e&&e.scrollLeft||j&&j.scrollLeft||0)-(e&&e.clientLeft||
j&&j.clientLeft||0),b.pageY=d.clientY+(e&&e.scrollTop||j&&j.scrollTop||0)-(e&&e.clientTop||j&&j.clientTop||0)),!b.relatedTarget&&n&&(b.relatedTarget=n===b.target?d.toElement:n),!b.which&&f!==c&&(b.which=f&1?1:f&2?3:f&4?2:0),b
}
},fix:function(b){
if(b[j.expando])return b;
var c,d,g=b,e=j.event.fixHooks[b.type]||{

},f=e.props?this.props.concat(e.props):this.props;
b=j.Event(g);
for(c=f.length;
c;
)d=f[--c],b[d]=g[d];
return b.target||(b.target=g.srcElement||B),3===b.target.nodeType&&(b.target=b.target.parentNode),
b.metaKey=!!b.metaKey,e.filter?e.filter(b,g):b
},special:{
load:{
noBubble:!0
},focus:{
delegateType:"focusin"
},blur:{
delegateType:"focusout"
},beforeunload:{
setup:function(b,c,d){
j.isWindow(this)&&(this.onbeforeunload=d)
},teardown:function(b,c){
this.onbeforeunload===c&&(this.onbeforeunload=null)
}
}
},simulate:function(b,c,d,g){
b=j.extend(new j.Event,d,{
type:b,isSimulated:!0,originalEvent:{

}
});
g?j.event.trigger(b,null,c):j.event.dispatch.call(c,b);
b.isDefaultPrevented()&&d.preventDefault()
}
};
j.event.handle=
j.event.dispatch;
j.removeEvent=B.removeEventListener?function(b,c,d){
b.removeEventListener&&b.removeEventListener(c,d,!1)
}:function(b,c,d){
c="on"+c;
b.detachEvent&&("undefined"==typeof b[c]&&(b[c]=null),b.detachEvent(c,d))
};
j.Event=function(b,c){
if(this instanceof j.Event)b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||!1===b.returnValue||b.getPreventDefault&&b.getPreventDefault()?l:f):this.type=b,c&&j.extend(this,c),this.timeStamp=b&&b.timeStamp||j.now(),
this[j.expando]=!0;
else return new j.Event(b,c)
};
j.Event.prototype={
preventDefault:function(){
this.isDefaultPrevented=l;
var b=this.originalEvent;
b&&(b.preventDefault?b.preventDefault():b.returnValue=!1)
},stopPropagation:function(){
this.isPropagationStopped=l;
var b=this.originalEvent;
b&&(b.stopPropagation&&b.stopPropagation(),b.cancelBubble=!0)
},stopImmediatePropagation:function(){
this.isImmediatePropagationStopped=l;
this.stopPropagation()
},isDefaultPrevented:f,isPropagationStopped:f,isImmediatePropagationStopped:f
};

j.each({
mouseenter:"mouseover",mouseleave:"mouseout"
},function(b,c){
j.event.special[b]={
delegateType:c,bindType:c,handle:function(b){
var d,g=b.relatedTarget,e=b.handleObj;
if(!g||g!==this&&!j.contains(this,g))b.type=e.origType,d=e.handler.apply(this,arguments),b.type=c;
return d
}
}
});
j.support.submitBubbles||(j.event.special.submit={
setup:function(){
if(j.nodeName(this,"form"))return!1;
j.event.add(this,"click._submit keypress._submit",function(b){
b=b.target;
(b=j.nodeName(b,"input")||j.nodeName(b,"button")?
b.form:c)&&!j._data(b,"_submit_attached")&&(j.event.add(b,"submit._submit",function(b){
b._submit_bubble=!0
}),j._data(b,"_submit_attached",!0))
})
},postDispatch:function(b){
b._submit_bubble&&(delete b._submit_bubble,this.parentNode&&!b.isTrigger&&j.event.simulate("submit",this.parentNode,b,!0))
},teardown:function(){
if(j.nodeName(this,"form"))return!1;
j.event.remove(this,"._submit")
}
});
j.support.changeBubbles||(j.event.special.change={
setup:function(){
if($a.test(this.nodeName)){
if("checkbox"===this.type||
"radio"===this.type)j.event.add(this,"propertychange._change",function(b){
"checked"===b.originalEvent.propertyName&&(this._just_changed=!0)
}),j.event.add(this,"click._change",function(b){
this._just_changed&&!b.isTrigger&&(this._just_changed=!1);
j.event.simulate("change",this,b,!0)
});
return!1
}j.event.add(this,"beforeactivate._change",function(b){
b=b.target;
$a.test(b.nodeName)&&!j._data(b,"_change_attached")&&(j.event.add(b,"change._change",function(b){
this.parentNode&&!b.isSimulated&&!b.isTrigger&&
j.event.simulate("change",this.parentNode,b,!0)
}),j._data(b,"_change_attached",!0))
})
},handle:function(b){
var c=b.target;
if(this!==c||b.isSimulated||b.isTrigger||"radio"!==c.type&&"checkbox"!==c.type)return b.handleObj.handler.apply(this,arguments)
},teardown:function(){
return j.event.remove(this,"._change"),!$a.test(this.nodeName)
}
});
j.support.focusinBubbles||j.each({
focus:"focusin",blur:"focusout"
},function(b,c){
var d=0,g=function(b){
j.event.simulate(c,b.target,j.event.fix(b),!0)
};
j.event.special[c]=
{
setup:function(){
0===d++&&B.addEventListener(b,g,!0)
},teardown:function(){
0===--d&&B.removeEventListener(b,g,!0)
}
}
});
j.fn.extend({
on:function(b,d,g,e,n){
var m,l;
if("object"==typeof b){
"string"!=typeof d&&(g=g||d,d=c);
for(l in b)this.on(l,d,g,b[l],n);
return this
}null==g&&null==e?(e=d,g=d=c):null==e&&("string"==typeof d?(e=g,g=c):(e=g,g=d,d=c));
if(!1===e)e=f;
else if(!e)return this;
return 1===n&&(m=e,e=function(b){
return j().off(b),m.apply(this,arguments)
},e.guid=m.guid||(m.guid=j.guid++)),this.each(function(){
j.event.add(this,
b,e,g,d)
})
},one:function(b,c,d,g){
return this.on(b,c,d,g,1)
},off:function(b,d,g){
var e,n;
if(b&&b.preventDefault&&b.handleObj)return e=b.handleObj,j(b.delegateTarget).off(e.namespace?e.origType+"."+e.namespace:e.origType,e.selector,e.handler),this;
if("object"==typeof b){
for(n in b)this.off(n,d,b[n]);
return this
}if(!1===d||"function"==typeof d)g=d,d=c;
return!1===g&&(g=f),this.each(function(){
j.event.remove(this,b,g,d)
})
},bind:function(b,c,d){
return this.on(b,null,c,d)
},unbind:function(b,c){
return this.off(b,
null,c)
},live:function(b,c,d){
return j(this.context).on(b,this.selector,c,d),this
},die:function(b,c){
return j(this.context).off(b,this.selector||"**",c),this
},delegate:function(b,c,d,g){
return this.on(c,b,d,g)
},undelegate:function(b,c,d){
return 1===arguments.length?this.off(b,"**"):this.off(c,b||"**",d)
},trigger:function(b,c){
return this.each(function(){
j.event.trigger(b,c,this)
})
},triggerHandler:function(b,c){
if(this[0])return j.event.trigger(b,c,this[0],!0)
},toggle:function(b){
var c=arguments,d=
b.guid||j.guid++,g=0,e=function(d){
var e=(j._data(this,"lastToggle"+b.guid)||0)%g;
return j._data(this,"lastToggle"+b.guid,e+1),d.preventDefault(),c[e].apply(this,arguments)||!1
};
for(e.guid=d;
g<c.length;
)c[g++].guid=d;
return this.click(e)
},hover:function(b,c){
return this.mouseenter(b).mouseleave(c||b)
}
});
j.each("blur focus focusin focusout load resize scroll unload click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup error contextmenu".split(" "),
function(b,c){
j.fn[c]=function(b,d){
return null==d&&(d=b,b=null),0<arguments.length?this.on(c,null,b,d):this.trigger(c)
};
Sc.test(c)&&(j.event.fixHooks[c]=j.event.keyHooks);
Tc.test(c)&&(j.event.fixHooks[c]=j.event.mouseHooks)
});
var Uc=b,H=function(b,c,d,g){
d=d||[];
c=c||U;
var e,j,f,n,m=c.nodeType;
if(!b||"string"!=typeof b)return d;
if(1!==m&&9!==m)return[];
f=Ga(c);
if(!f&&!g&&(e=Vc.exec(b)))if(n=e[1])if(9===m){
j=c.getElementById(n);
if(!j||!j.parentNode)return d;
if(j.id===n)return d.push(j),d
}else{
if(c.ownerDocument&&
(j=c.ownerDocument.getElementById(n))&&Qb(c,j)&&j.id===n)return d.push(j),d
}else{
if(e[2])return la.apply(d,ma.call(c.getElementsByTagName(b),0)),d;
if((n=e[3])&&Rb&&c.getElementsByClassName)return la.apply(d,ma.call(c.getElementsByClassName(n),0)),d
}return ab(b.replace(Ha,"$1"),c,d,g,f)
},ra=function(b){
return function(c){
return"input"===c.nodeName.toLowerCase()&&c.type===b
}
},Sb=function(b){
return function(c){
var d=c.nodeName.toLowerCase();
return("input"===d||"button"===d)&&c.type===b
}
},ga=function(b){
return V(function(c){
return c=
+c,V(function(d,g){
for(var e,j=b([],d.length,c),f=j.length;
f--;
)d[e=j[f]]&&(d[e]=!(g[e]=d[e]))
})
})
},Ia=function(b,c,d){
if(b===c)return d;
for(b=b.nextSibling;
b;
){
if(b===c)return-1;
b=b.nextSibling
}return 1
},Ka=function(b,c){
var d,g,e,j,f,n,m;
if(f=Tb[I][b])return c?0:f.slice(0);
f=b;
n=[];
for(m=K.preFilter;
f;
){
if(!d||(g=Wc.exec(f)))g&&(f=f.slice(g[0].length)),n.push(e=[]);
d=!1;
if(g=Xc.exec(f))e.push(d=new Ub(g.shift())),f=f.slice(d.length),d.type=g[0].replace(Ha," ");
for(j in K.filter)(g=Ja[j].exec(f))&&
(!m[j]||(g=m[j](g,U,!0)))&&(e.push(d=new Ub(g.shift())),f=f.slice(d.length),d.type=j,d.matches=g);
if(!d)break
}return c?f.length:f?H.error(b):Tb(b,n).slice(0)
},cb=function(b,c,d){
var g=c.dir,e=d&&"parentNode"===c.dir,j=Yc++;
return c.first?function(c,d,j){
for(;
c=c[g];
)if(e||1===c.nodeType)return b(c,d,j)
}:function(c,d,f){
if(f)for(;
c=c[g];
){
if((e||1===c.nodeType)&&b(c,d,f))return c
}else for(var n,E=sa+" "+j+" ",m=E+bb;
c=c[g];
)if(e||1===c.nodeType){
if((n=c[I])===m)return c.sizset;
if("string"==typeof n&&
0===n.indexOf(E)){
if(c.sizset)return c
}else{
c[I]=m;
if(b(c,d,f))return c.sizset=!0,c;
c.sizset=!1
}
}
}
},db=function(b){
return 1<b.length?function(c,d,g){
for(var e=b.length;
e--;
)if(!b[e](c,d,g))return!1;
return!0
}:b[0]
},La=function(b,c,d,g,e){
for(var j,f=[],n=0,m=b.length,l=null!=c;
n<m;
n++)if(j=b[n])if(!d||d(j,g,e))f.push(j),l&&c.push(n);
return f
},eb=function(b,c,d,g,e,j){
return g&&!g[I]&&(g=eb(g)),e&&!e[I]&&(e=eb(e,j)),V(function(j,f,n,m){
if(!j||!e){
var l,r,q=[],s=[],p=f.length;
if(!(r=j)){
r=c||"*";
var M=
n.nodeType?[n]:n,t=[];
l=0;
for(var v=M.length;
l<v;
l++)H(r,M[l],t,j);
r=t
}M=b&&(j||!c)?La(r,q,b,n,m):r;
t=d?e||(j?b:p||g)?[]:f:M;
d&&d(M,t,n,m);
if(g){
r=La(t,s);
g(r,[],n,m);
for(n=r.length;
n--;
)if(l=r[n])t[s[n]]=!(M[s[n]]=l)
}if(j)for(n=b&&t.length;
n--;
){
if(l=t[n])j[q[n]]=!(f[q[n]]=l)
}else t=La(t===f?t.splice(p,t.length):t),e?e(null,f,t,m):la.apply(f,t)
}
})
},fb=function(b){
var c,d,g,e=b.length,j=K.relative[b[0].type];
d=j||K.relative[" "];
for(var f=j?1:0,n=cb(function(b){
return b===c
},d,!0),m=cb(function(b){
return-1<
Vb.call(c,b)
},d,!0),l=[function(b,d,g){
return!j&&(g||d!==Ma)||((c=d).nodeType?n(b,d,g):m(b,d,g))
}];
f<e;
f++)if(d=K.relative[b[f].type])l=[cb(db(l),d)];
else{
d=K.filter[b[f].type].apply(null,b[f].matches);
if(d[I]){
for(g=++f;
g<e&&!K.relative[b[g].type];
g++);
return eb(1<f&&db(l),1<f&&b.slice(0,f-1).join("").replace(Ha,"$1"),d,f<g&&fb(b.slice(f,g)),g<e&&fb(b=b.slice(g)),g<e&&b.join(""))
}l.push(d)
}return db(l)
},ab=function(b,c,d,g,e){
var j,f,n,m,l=Ka(b);
if(!g&&1===l.length){
f=l[0]=l[0].slice(0);
if(2<f.length&&
"ID"===(n=f[0]).type&&9===c.nodeType&&!e&&K.relative[f[1].type]){
c=K.find.ID(n.matches[0].replace(ha,""),c,e)[0];
if(!c)return d;
b=b.slice(f.shift().length)
}for(j=Ja.POS.test(b)?-1:f.length-1;
0<=j;
j--){
n=f[j];
if(K.relative[m=n.type])break;
if(m=K.find[m])if(g=m(n.matches[0].replace(ha,""),gb.test(f[0].type)&&c.parentNode||c,e)){
f.splice(j,1);
b=g.length&&f.join("");
if(!b)return la.apply(d,ma.call(g,0)),d;
break
}
}
}return hb(b,l)(g,c,e,d,gb.test(b)),d
},Wb=function(){

},bb,ib,K,Na,Ga,Qb,hb,jb,ta,Ma,Xb=!0,
I=("sizcache"+Math.random()).replace(".",""),Ub=String,U=Uc.document,T=U.documentElement,sa=0,Yc=0,Zc=[].pop,la=[].push,ma=[].slice,Vb=[].indexOf||function(b){
for(var c=0,d=this.length;
c<d;
c++)if(this[c]===b)return c;
return-1
},V=function(b,c){
return b[I]=null==c||c,b
},kb=function(){
var b={

},c=[];
return V(function(d,g){
return c.push(d)>K.cacheLength&&delete b[c.shift()],b[d]=g
},b)
},Yb=kb(),Tb=kb(),Zb=kb(),$b="\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)[\\x20\\t\\r\\n\\f]*(?:([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|("+
"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w#")+")|)|)[\\x20\\t\\r\\n\\f]*\\]",lb=":((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)(?:\\((?:(['\"])((?:\\\\.|[^\\\\])*?)\\2|([^()[\\]]*|(?:(?:"+$b+")|[^:]|\\\\.)*|.*))\\)|)",Ha=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,Wc=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,Xc=/^[\x20\t\r\n\f]*([\x20\t\r\n\f>+~])[\x20\t\r\n\f]*/,$c=RegExp(lb),Vc=/^(?:#([\w\-]+)|(\w+)|\.([\w\-]+))$/,gb=/[\x20\t\r\n\f]*[+~]/,ad=/h\d/i,bd=/input|select|textarea|button/i,ha=/\\(?!\\)/g,
Ja={
ID:/^#((?:\\.|[-\w]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[-\w]|[^\x00-\xa0])+)/,NAME:/^\[name=['"]?((?:\\.|[-\w]|[^\x00-\xa0])+)['"]?\]/,TAG:RegExp("^("+"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w*")+")"),ATTR:RegExp("^"+$b),PSEUDO:RegExp("^"+lb),POS:/:(even|odd|eq|gt|lt|nth|first|last)(?:\([\x20\t\r\n\f]*((?:-\d)?\d*)[\x20\t\r\n\f]*\)|)(?=[^-]|$)/i,CHILD:RegExp("^:(only|nth|first|last)-child(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)",
"i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)","i")
},aa=function(b){
var c=U.createElement("div");
try{
return b(c)
}catch(d){
return!1
}finally{

}
},cd=aa(function(b){
return b.appendChild(U.createComment("")),!b.getElementsByTagName("*").length
}),dd=aa(function(b){
return b.innerHTML="<a href='#'></a>",b.firstChild&&"undefined"!==typeof b.firstChild.getAttribute&&"#"===b.firstChild.getAttribute("href")
}),
ed=aa(function(b){
b.innerHTML="<select></select>";
b=typeof b.lastChild.getAttribute("multiple");
return"boolean"!==b&&"string"!==b
}),Rb=aa(function(b){
return b.innerHTML="<div class='hidden e'></div><div class='hidden'></div>",!b.getElementsByClassName||!b.getElementsByClassName("e").length?!1:(b.lastChild.className="e",2===b.getElementsByClassName("e").length)
}),fd=aa(function(b){
b.id=I+0;
b.innerHTML="<a name='"+I+"'></a><div name='"+I+"'></div>";
T.insertBefore(b,T.firstChild);
var c=U.getElementsByName&&
U.getElementsByName(I).length===2+U.getElementsByName(I+0).length;
return ib=!U.getElementById(I),T.removeChild(b),c
});
try{
ma.call(T.childNodes,0)[0].nodeType
}catch(Pd){
ma=function(b){
for(var c,d=[];
c=this[b];
b++)d.push(c);
return d
}
}H.matches=function(b,c){
return H(b,null,null,c)
};
H.matchesSelector=function(b,c){
return 0<H(c,null,null,[b]).length
};
Na=H.getText=function(b){
var c,d="",g=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=
b.nextSibling)d+=Na(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[g];
g++)d+=Na(c);
return d
};
Ga=H.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Qb=H.contains=T.contains?function(b,c){
var d=9===b.nodeType?b.documentElement:b,g=c&&c.parentNode;
return b===g||!(!g||!(1===g.nodeType&&d.contains&&d.contains(g)))
}:T.compareDocumentPosition?function(b,c){
return c&&!!(b.compareDocumentPosition(c)&16)
}:function(b,c){
for(;
c=c.parentNode;
)if(c===b)return!0;

return!1
};
H.attr=function(b,c){
var d,g=Ga(b);
return g||(c=c.toLowerCase()),(d=K.attrHandle[c])?d(b):g||ed?b.getAttribute(c):(d=b.getAttributeNode(c),d?"boolean"==typeof b[c]?b[c]?c:null:d.specified?d.value:null:null)
};
K=H.selectors={
cacheLength:50,createPseudo:V,match:Ja,attrHandle:dd?{

}:{
href:function(b){
return b.getAttribute("href",2)
},type:function(b){
return b.getAttribute("type")
}
},find:{
ID:ib?function(b,c,d){
if("undefined"!==typeof c.getElementById&&!d)return(b=c.getElementById(b))&&b.parentNode?
[b]:[]
}:function(b,c,d){
if("undefined"!==typeof c.getElementById&&!d)return(c=c.getElementById(b))?c.id===b||"undefined"!==typeof c.getAttributeNode&&c.getAttributeNode("id").value===b?[c]:void 0:[]
},TAG:cd?function(b,c){
if("undefined"!==typeof c.getElementsByTagName)return c.getElementsByTagName(b)
}:function(b,c){
var d=c.getElementsByTagName(b);
if("*"===b){
for(var g,e=[],j=0;
g=d[j];
j++)1===g.nodeType&&e.push(g);
return e
}return d
},NAME:fd&&function(b,c){
if("undefined"!==typeof c.getElementsByName)return c.getElementsByName(name)
},
CLASS:Rb&&function(b,c,d){
if("undefined"!==typeof c.getElementsByClassName&&!d)return c.getElementsByClassName(b)
}
},relative:{
">":{
dir:"parentNode",first:!0
}," ":{
dir:"parentNode"
},"+":{
dir:"previousSibling",first:!0
},"~":{
dir:"previousSibling"
}
},preFilter:{
ATTR:function(b){
return b[1]=b[1].replace(ha,""),b[3]=(b[4]||b[5]||"").replace(ha,""),"~="===b[2]&&(b[3]=" "+b[3]+" "),b.slice(0,4)
},CHILD:function(b){
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||H.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&H.error(b[0]),b
},PSEUDO:function(b){
var c,d;
if(Ja.CHILD.test(b[0]))return null;
if(b[3])b[2]=b[3];
else if(c=b[4])$c.test(c)&&(d=Ka(c,!0))&&(d=c.indexOf(")",c.length-d)-c.length)&&(c=c.slice(0,d),b[0]=b[0].slice(0,d)),b[2]=c;
return b.slice(0,3)
}
},filter:{
ID:ib?function(b){
return b=b.replace(ha,""),function(c){
return c.getAttribute("id")===b
}
}:function(b){
return b=b.replace(ha,""),function(c){
return(c="undefined"!==typeof c.getAttributeNode&&
c.getAttributeNode("id"))&&c.value===b
}
},TAG:function(b){
return"*"===b?function(){
return!0
}:(b=b.replace(ha,"").toLowerCase(),function(c){
return c.nodeName&&c.nodeName.toLowerCase()===b
})
},CLASS:function(b){
var c=Yb[I][b];
return c||(c=Yb(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
return c.test(b.className||"undefined"!==typeof b.getAttribute&&b.getAttribute("class")||"")
}
},ATTR:function(b,c,d){
return function(g){
g=H.attr(g,b);
return null==g?"!="===c:c?(g+="","="===
c?g===d:"!="===c?g!==d:"^="===c?d&&0===g.indexOf(d):"*="===c?d&&-1<g.indexOf(d):"$="===c?d&&g.substr(g.length-d.length)===d:"~="===c?-1<(" "+g+" ").indexOf(d):"|="===c?g===d||g.substr(0,d.length+1)===d+"-":!1):!0
}
},CHILD:function(b,c,d,g){
return"nth"===b?function(b){
var c,e;
c=b.parentNode;
if(1===d&&0===g)return!0;
if(c){
e=0;
for(c=c.firstChild;
c&&!(1===c.nodeType&&(e++,b===c));
c=c.nextSibling);

}return e-=g,e===d||0===e%d&&0<=e/d
}:function(c){
var d=c;
switch(b){
case "only":case "first":for(;
d=d.previousSibling;
)if(1===
d.nodeType)return!1;
if("first"===b)return!0;
d=c;
case "last":for(;
d=d.nextSibling;
)if(1===d.nodeType)return!1;
return!0
}
}
},PSEUDO:function(b,c){
var d,g=K.pseudos[b]||K.setFilters[b.toLowerCase()]||H.error("unsupported pseudo: "+b);
return g[I]?g(c):1<g.length?(d=[b,b,"",c],K.setFilters.hasOwnProperty(b.toLowerCase())?V(function(b,d){
for(var e,j=g(b,c),f=j.length;
f--;
)e=Vb.call(b,j[f]),b[e]=!(d[e]=j[f])
}):function(b){
return g(b,0,d)
}):g
}
},pseudos:{
not:V(function(b){
var c=[],d=[],g=hb(b.replace(Ha,"$1"));

return g[I]?V(function(b,c,d,e){
e=g(b,null,e,[]);
for(var j=b.length;
j--;
)if(d=e[j])b[j]=!(c[j]=d)
}):function(b,e,j){
return c[0]=b,g(c,null,j,d),!d.pop()
}
}),has:V(function(b){
return function(c){
return 0<H(b,c).length
}
}),contains:V(function(b){
return function(c){
return-1<(c.textContent||c.innerText||Na(c)).indexOf(b)
}
}),enabled:function(b){
return!1===b.disabled
},disabled:function(b){
return!0===b.disabled
},checked:function(b){
var c=b.nodeName.toLowerCase();
return"input"===c&&!!b.checked||"option"===
c&&!!b.selected
},selected:function(b){
return b.parentNode&&b.parentNode.selectedIndex,!0===b.selected
},parent:function(b){
return!K.pseudos.empty(b)
},empty:function(b){
var c;
for(b=b.firstChild;
b;
){
if("@"<b.nodeName||3===(c=b.nodeType)||4===c)return!1;
b=b.nextSibling
}return!0
},header:function(b){
return ad.test(b.nodeName)
},text:function(b){
var c,d;
return"input"===b.nodeName.toLowerCase()&&"text"===(c=b.type)&&(null==(d=b.getAttribute("type"))||d.toLowerCase()===c)
},radio:ra("radio"),checkbox:ra("checkbox"),
file:ra("file"),password:ra("password"),image:ra("image"),submit:Sb("submit"),reset:Sb("reset"),button:function(b){
var c=b.nodeName.toLowerCase();
return"input"===c&&"button"===b.type||"button"===c
},input:function(b){
return bd.test(b.nodeName)
},focus:function(b){
var c=b.ownerDocument;
return b===c.activeElement&&(!c.hasFocus||c.hasFocus())&&(!!b.type||!!b.href)
},active:function(b){
return b===b.ownerDocument.activeElement
},first:ga(function(){
return[0]
}),last:ga(function(b,c){
return[c-1]
}),eq:ga(function(b,
c,d){
return[0>d?d+c:d]
}),even:ga(function(b,c){
for(var d=0;
d<c;
d+=2)b.push(d);
return b
}),odd:ga(function(b,c){
for(var d=1;
d<c;
d+=2)b.push(d);
return b
}),lt:ga(function(b,c,d){
for(c=0>d?d+c:d;
0<=--c;
)b.push(c);
return b
}),gt:ga(function(b,c,d){
for(d=0>d?d+c:d;
++d<c;
)b.push(d);
return b
})
}
};
jb=T.compareDocumentPosition?function(b,c){
return b===c?(ta=!0,0):(!b.compareDocumentPosition||!c.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(c)&4)?-1:1
}:function(b,c){
if(b===c)return ta=
!0,0;
if(b.sourceIndex&&c.sourceIndex)return b.sourceIndex-c.sourceIndex;
var d,g,e=[],j=[];
d=b.parentNode;
g=c.parentNode;
var f=d;
if(d===g)return Ia(b,c);
if(!d)return-1;
if(!g)return 1;
for(;
f;
)e.unshift(f),f=f.parentNode;
for(f=g;
f;
)j.unshift(f),f=f.parentNode;
d=e.length;
g=j.length;
for(f=0;
f<d&&f<g;
f++)if(e[f]!==j[f])return Ia(e[f],j[f]);
return f===d?Ia(b,j[f],-1):Ia(e[f],c,1)
};
[0,0].sort(jb);
Xb=!ta;
H.uniqueSort=function(b){
var c,d=1;
ta=Xb;
b.sort(jb);
if(ta)for(;
c=b[d];
d++)c===b[d-1]&&b.splice(d--,1);

return b
};
H.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
hb=H.compile=function(b,c){
var d,g=[],e=[],j=Zb[I][b];
if(!j){
c||(c=Ka(b));
for(d=c.length;
d--;
)j=fb(c[d]),j[I]?g.push(j):e.push(j);
var f=0<g.length,n=0<e.length,m=function(b,c,d,j,F){
var l,r,E=[],q=0,s="0",N=b&&[],p=null!=F,t=Ma,M=b||n&&K.find.TAG("*",F&&c.parentNode||c),v=sa+=null==t?1:Math.E;
for(p&&(Ma=c!==U&&c,bb=m.el);
null!=(F=M[s]);
s++){
if(n&&F){
for(l=0;
r=e[l];
l++)if(r(F,c,d)){
j.push(F);
break
}p&&(sa=v,bb=
++m.el)
}f&&((F=!r&&F)&&q--,b&&N.push(F))
}q+=s;
if(f&&s!==q){
for(l=0;
r=g[l];
l++)r(N,E,c,d);
if(b){
if(0<q)for(;
s--;
)!N[s]&&!E[s]&&(E[s]=Zc.call(j));
E=La(E)
}la.apply(j,E);
p&&!b&&0<E.length&&1<q+g.length&&H.uniqueSort(j)
}return p&&(sa=v,Ma=t),N
};
d=(m.el=0,f?V(m):m);
j=Zb(b,d)
}return j
};
if(U.querySelectorAll){
var ac,gd=ab,hd=/'|\\/g,id=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,W=[":focus"],Oa=[":active",":focus"],Pa=T.matchesSelector||T.mozMatchesSelector||T.webkitMatchesSelector||T.oMatchesSelector||
T.msMatchesSelector;
aa(function(b){
b.innerHTML="<select><option selected=''></option></select>";
b.querySelectorAll("[selected]").length||W.push("\\[[\\x20\\t\\r\\n\\f]*(?:checked|disabled|ismap|multiple|readonly|selected|value)");
b.querySelectorAll(":checked").length||W.push(":checked")
});
aa(function(b){
b.innerHTML="<p test=''></p>";
b.querySelectorAll("[test^='']").length&&W.push("[*^$]=[\\x20\\t\\r\\n\\f]*(?:\"\"|'')");
b.innerHTML="<input type='hidden'/>";
b.querySelectorAll(":enabled").length||W.push(":enabled",
":disabled")
});
W=RegExp(W.join("|"));
ab=function(b,c,d,g,e){
if(!g&&!e&&(!W||!W.test(b))){
var j,f,n=!0,m=I;
f=c;
j=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
j=Ka(b);
(n=c.getAttribute("id"))?m=n.replace(hd,"\\$&"):c.setAttribute("id",m);
m="[id='"+m+"'] ";
for(f=j.length;
f--;
)j[f]=m+j[f].join("");
f=gb.test(b)&&c.parentNode||c;
j=j.join(",")
}if(j)try{
return la.apply(d,ma.call(f.querySelectorAll(j),0)),d
}catch(l){

}finally{
n||c.removeAttribute("id")
}
}return gd(b,c,d,g,e)
};
Pa&&
(aa(function(b){
ac=Pa.call(b,"div");
try{
Pa.call(b,"[test!='']:sizzle"),Oa.push("!=",lb)
}catch(c){

}
}),Oa=RegExp(Oa.join("|")),H.matchesSelector=function(b,c){
c=c.replace(id,"='$1']");
if(!Ga(b)&&!Oa.test(c)&&(!W||!W.test(c)))try{
var d=Pa.call(b,c);
if(d||ac||b.document&&11!==b.document.nodeType)return d
}catch(g){

}return 0<H(c,null,null,[b]).length
})
}K.pseudos.nth=K.pseudos.eq;
K.filters=Wb.prototype=K.pseudos;
K.setFilters=new Wb;
H.attr=j.attr;
j.find=H;
j.expr=H.selectors;
j.expr[":"]=j.expr.pseudos;
j.unique=
H.uniqueSort;
j.text=H.getText;
j.isXMLDoc=H.isXML;
j.contains=H.contains;
var jd=/Until$/,kd=/^(?:parents|prev(?:Until|All))/,tc=/^.[^:#\[\.,]*$/,bc=j.expr.match.needsContext,ld={
children:!0,contents:!0,next:!0,prev:!0
};
j.fn.extend({
find:function(b){
var c,d,g,e,f,n,m=this;
if("string"!=typeof b)return j(b).filter(function(){
c=0;
for(d=m.length;
c<d;
c++)if(j.contains(m[c],this))return!0
});
n=this.pushStack("","find",b);
c=0;
for(d=this.length;
c<d;
c++)if(g=n.length,j.find(b,this[c],n),0<c)for(e=g;
e<n.length;
e++)for(f=
0;
f<g;
f++)if(n[f]===n[e]){
n.splice(e--,1);
break
}return n
},has:function(b){
var c,d=j(b,this),g=d.length;
return this.filter(function(){
for(c=0;
c<g;
c++)if(j.contains(this,d[c]))return!0
})
},not:function(b){
return this.pushStack(g(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(g(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?bc.test(b)?0<=j(b,this.context).index(this[0]):0<j.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var d,g=0,e=this.length,
f=[],n=bc.test(b)||"string"!=typeof b?j(b,c||this.context):0;
g<e;
g++)for(d=this[g];
d&&d.ownerDocument&&d!==c&&11!==d.nodeType;
){
if(n?-1<n.index(d):j.find.matchesSelector(d,b)){
f.push(d);
break
}d=d.parentNode
}return f=1<f.length?j.unique(f):f,this.pushStack(f,"closest",b)
},index:function(b){
return b?"string"==typeof b?j.inArray(this[0],j(b)):j.inArray(b.jquery?b[0]:b,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(b,c){
var d="string"==typeof b?j(b,c):j.makeArray(b&&b.nodeType?
[b]:b),g=j.merge(this.get(),d);
return this.pushStack(p(d[0])||p(g[0])?g:j.unique(g))
},addBack:function(b){
return this.add(null==b?this.prevObject:this.prevObject.filter(b))
}
});
j.fn.andSelf=j.fn.addBack;
j.each({
parent:function(b){
return(b=b.parentNode)&&11!==b.nodeType?b:null
},parents:function(b){
return j.dir(b,"parentNode")
},parentsUntil:function(b,c,d){
return j.dir(b,"parentNode",d)
},next:function(b){
return q(b,"nextSibling")
},prev:function(b){
return q(b,"previousSibling")
},nextAll:function(b){
return j.dir(b,
"nextSibling")
},prevAll:function(b){
return j.dir(b,"previousSibling")
},nextUntil:function(b,c,d){
return j.dir(b,"nextSibling",d)
},prevUntil:function(b,c,d){
return j.dir(b,"previousSibling",d)
},siblings:function(b){
return j.sibling((b.parentNode||{

}).firstChild,b)
},children:function(b){
return j.sibling(b.firstChild)
},contents:function(b){
return j.nodeName(b,"iframe")?b.contentDocument||b.contentWindow.document:j.merge([],b.childNodes)
}
},function(b,c){
j.fn[b]=function(d,g){
var e=j.map(this,c,d);
return jd.test(b)||
(g=d),g&&"string"==typeof g&&(e=j.filter(g,e)),e=1<this.length&&!ld[b]?j.unique(e):e,1<this.length&&kd.test(b)&&(e=e.reverse()),this.pushStack(e,b,X.call(arguments).join(","))
}
});
j.extend({
filter:function(b,c,d){
return d&&(b=":not("+b+")"),1===c.length?j.find.matchesSelector(c[0],b)?[c[0]]:[]:j.find.matches(b,c)
},dir:function(b,d,g){
var e=[];
for(b=b[d];
b&&9!==b.nodeType&&(g===c||1!==b.nodeType||!j(b).is(g));
)1===b.nodeType&&e.push(b),b=b[d];
return e
},sibling:function(b,c){
for(var d=[];
b;
b=b.nextSibling)1===
b.nodeType&&b!==c&&d.push(b);
return d
}
});
var sb="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",md=/ jQuery\d+="(?:null|\d+)"/g,mb=/^\s+/,cc=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,dc=/<([\w:]+)/,nd=/<tbody/i,od=/<|&#?\w+;
/,pd=/<(?:script|style|link)/i,qd=/<(?:script|object|embed|option|style)/i,nb=RegExp("<(?:"+sb+")[\\s/>]","i"),tb=/^(?:checkbox|radio)$/,
ec=/checked\s*(?:[^=]|=\s*.checked.)/i,rd=/\/(java|ecma)script/i,sd=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,S={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},fc=n(B),ob=fc.appendChild(B.createElement("div"));
S.optgroup=
S.option;
S.tbody=S.tfoot=S.colgroup=S.caption=S.thead;
S.th=S.td;
j.support.htmlSerialize||(S._default=[1,"X<div>","</div>"]);
j.fn.extend({
text:function(b){
return j.access(this,function(b){
return b===c?j.text(this):this.empty().append((this[0]&&this[0].ownerDocument||B).createTextNode(b))
},null,b,arguments.length)
},wrapAll:function(b){
if(j.isFunction(b))return this.each(function(c){
j(this).wrapAll(b.call(this,c))
});
if(this[0]){
var c=j(b,this[0].ownerDocument).eq(0).clone(!0);
this[0].parentNode&&c.insertBefore(this[0]);

c.map(function(){
for(var b=this;
b.firstChild&&1===b.firstChild.nodeType;
)b=b.firstChild;
return b
}).append(this)
}return this
},wrapInner:function(b){
return j.isFunction(b)?this.each(function(c){
j(this).wrapInner(b.call(this,c))
}):this.each(function(){
var c=j(this),d=c.contents();
d.length?d.wrapAll(b):c.append(b)
})
},wrap:function(b){
var c=j.isFunction(b);
return this.each(function(d){
j(this).wrapAll(c?b.call(this,d):b)
})
},unwrap:function(){
return this.parent().each(function(){
j.nodeName(this,"body")||
j(this).replaceWith(this.childNodes)
}).end()
},append:function(){
return this.domManip(arguments,!0,function(b){
(1===this.nodeType||11===this.nodeType)&&this.appendChild(b)
})
},prepend:function(){
return this.domManip(arguments,!0,function(b){
(1===this.nodeType||11===this.nodeType)&&this.insertBefore(b,this.firstChild)
})
},before:function(){
if(!p(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this)
});
if(arguments.length){
var b=j.clean(arguments);
return this.pushStack(j.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!p(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this.nextSibling)
});
if(arguments.length){
var b=j.clean(arguments);
return this.pushStack(j.merge(this,b),"after",this.selector)
}
},remove:function(b,c){
for(var d,g=0;
null!=(d=this[g]);
g++)if(!b||j.filter(b,[d]).length)!c&&1===d.nodeType&&(j.cleanData(d.getElementsByTagName("*")),j.cleanData([d])),d.parentNode&&d.parentNode.removeChild(d);
return this
},empty:function(){
for(var b,
c=0;
null!=(b=this[c]);
c++)for(1===b.nodeType&&j.cleanData(b.getElementsByTagName("*"));
b.firstChild;
)b.removeChild(b.firstChild);
return this
},clone:function(b,c){
return b=null==b?!1:b,c=null==c?b:c,this.map(function(){
return j.clone(this,b,c)
})
},html:function(b){
return j.access(this,function(b){
var d=this[0]||{

},g=0,e=this.length;
if(b===c)return 1===d.nodeType?d.innerHTML.replace(md,""):c;
if("string"==typeof b&&!pd.test(b)&&(j.support.htmlSerialize||!nb.test(b))&&(j.support.leadingWhitespace||!mb.test(b))&&
!S[(dc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(cc,"<$1></$2>");
try{
for(;
g<e;
g++)d=this[g]||{

},1===d.nodeType&&(j.cleanData(d.getElementsByTagName("*")),d.innerHTML=b);
d=0
}catch(f){

}
}d&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return p(this[0])?this.length?this.pushStack(j(j.isFunction(b)?b():b),"replaceWith",b):this:j.isFunction(b)?this.each(function(c){
var d=j(this),g=d.html();
d.replaceWith(b.call(this,c,g))
}):("string"!=typeof b&&(b=j(b).detach()),this.each(function(){
var c=
this.nextSibling,d=this.parentNode;
j(this).remove();
c?j(c).before(b):j(d).append(b)
}))
},detach:function(b){
return this.remove(b,!0)
},domManip:function(b,d,g){
b=[].concat.apply([],b);
var e,f,n,m=0,l=b[0],r=[],q=this.length;
if(!j.support.checkClone&&1<q&&"string"==typeof l&&ec.test(l))return this.each(function(){
j(this).domManip(b,d,g)
});
if(j.isFunction(l))return this.each(function(e){
var f=j(this);
b[0]=l.call(this,e,d?f.html():c);
f.domManip(b,d,g)
});
if(this[0]){
e=j.buildFragment(b,this,r);
n=e.fragment;

f=n.firstChild;
1===n.childNodes.length&&(n=f);
if(f){
d=d&&j.nodeName(f,"tr");
for(e=e.cacheable||q-1;
m<q;
m++)g.call(d&&j.nodeName(this[m],"table")?this[m].getElementsByTagName("tbody")[0]||this[m].appendChild(this[m].ownerDocument.createElement("tbody")):this[m],m===e?n:j.clone(n,!0,!0))
}n=f=null;
r.length&&j.each(r,function(b,c){
c.src?j.ajax?j.ajax({
url:c.src,type:"GET",dataType:"script",async:!1,global:!1,"throws":!0
}):j.error("no ajax"):j.globalEval((c.text||c.textContent||c.innerHTML||"").replace(sd,
""));
c.parentNode&&c.parentNode.removeChild(c)
})
}return this
}
});
j.buildFragment=function(b,d,g){
var e,f,n,m=b[0];
return d=d||B,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof m&&512>m.length&&d===B&&"<"===m.charAt(0)&&!qd.test(m)&&(j.support.checkClone||!ec.test(m))&&(j.support.html5Clone||!nb.test(m))&&(f=!0,e=j.fragments[m],n=e!==c),e||(e=d.createDocumentFragment(),j.clean(b,d,e,g),f&&(j.fragments[m]=n&&e)),{
fragment:e,cacheable:f
}
};
j.fragments={

};
j.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
j.fn[b]=function(d){
var g,e=0,f=[];
d=j(d);
var n=d.length;
g=1===this.length&&this[0].parentNode;
if((null==g||g&&11===g.nodeType&&1===g.childNodes.length)&&1===n)return d[c](this[0]),this;
for(;
e<n;
e++)g=(0<e?this.clone(!0):this).get(),j(d[e])[c](g),f=f.concat(g);
return this.pushStack(f,b,d.selector)
}
});
j.extend({
clone:function(b,c,d){
var g,e,f,n;
j.support.html5Clone||j.isXMLDoc(b)||!nb.test("<"+b.nodeName+
">")?n=b.cloneNode(!0):(ob.innerHTML=b.outerHTML,ob.removeChild(n=ob.firstChild));
if((!j.support.noCloneEvent||!j.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!j.isXMLDoc(b)){
r(b,n);
g=s(b);
e=s(n);
for(f=0;
g[f];
++f)e[f]&&r(g[f],e[f])
}if(c&&(m(b,n),d)){
g=s(b);
e=s(n);
for(f=0;
g[f];
++f)m(g[f],e[f])
}return n
},clean:function(b,c,d,g){
var e,f,m,l,r,q,s,p=c===B&&fc,v=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=B;
for(e=0;
null!=(m=b[e]);
e++)if("number"==typeof m&&(m+=""),m){
if("string"==
typeof m)if(od.test(m)){
p=p||n(c);
q=c.createElement("div");
p.appendChild(q);
m=m.replace(cc,"<$1></$2>");
f=(dc.exec(m)||["",""])[1].toLowerCase();
l=S[f]||S._default;
r=l[0];
for(q.innerHTML=l[1]+m+l[2];
r--;
)q=q.lastChild;
if(!j.support.tbody){
r=nd.test(m);
l="table"===f&&!r?q.firstChild&&q.firstChild.childNodes:"<table>"===l[1]&&!r?q.childNodes:[];
for(f=l.length-1;
0<=f;
--f)j.nodeName(l[f],"tbody")&&!l[f].childNodes.length&&l[f].parentNode.removeChild(l[f])
}!j.support.leadingWhitespace&&mb.test(m)&&q.insertBefore(c.createTextNode(mb.exec(m)[0]),
q.firstChild);
m=q.childNodes;
q.parentNode.removeChild(q)
}else m=c.createTextNode(m);
m.nodeType?v.push(m):j.merge(v,m)
}q&&(m=q=p=null);
if(!j.support.appendChecked)for(e=0;
null!=(m=v[e]);
e++)j.nodeName(m,"input")?t(m):"undefined"!=typeof m.getElementsByTagName&&j.grep(m.getElementsByTagName("input"),t);
if(d){
b=function(b){
if(!b.type||rd.test(b.type))return g?g.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(e=0;
null!=(m=v[e]);
e++)if(!j.nodeName(m,"script")||!b(m))d.appendChild(m),
"undefined"!=typeof m.getElementsByTagName&&(s=j.grep(j.merge([],m.getElementsByTagName("script")),b),v.splice.apply(v,[e+1,0].concat(s)),e+=s.length)
}return v
},cleanData:function(b,c){
for(var d,g,e,f,n=0,m=j.expando,l=j.cache,r=j.support.deleteExpando,q=j.event.special;
null!=(e=b[n]);
n++)if(c||j.acceptData(e))if(d=(g=e[m])&&l[g]){
if(d.events)for(f in d.events)q[f]?j.event.remove(e,f):j.removeEvent(e,f,d.handle);
l[g]&&(delete l[g],r?delete e[m]:e.removeAttribute?e.removeAttribute(m):e[m]=null,j.deletedIds.push(g))
}
}
});

var Qa,ba;
j.uaMatch=function(b){
b=b.toLowerCase();
b=/(chrome)[ \/]([\w.]+)/.exec(b)||/(webkit)[ \/]([\w.]+)/.exec(b)||/(opera)(?:.*version|)[ \/]([\w.]+)/.exec(b)||/(msie) ([\w.]+)/.exec(b)||0>b.indexOf("compatible")&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(b)||[];
return{
browser:b[1]||"",version:b[2]||"0"
}
};
Qa=j.uaMatch(yc.userAgent);
ba={

};
Qa.browser&&(ba[Qa.browser]=!0,ba.version=Qa.version);
ba.chrome?ba.webkit=!0:ba.webkit&&(ba.safari=!0);
j.browser=ba;
j.sub=function(){
function b(c,d){
return new b.fn.init(c,
d)
}j.extend(!0,b,this);
b.superclass=this;
b.fn=b.prototype=this();
b.fn.constructor=b;
b.sub=this.sub;
b.fn.init=function(d,g){
return g&&g instanceof j&&!(g instanceof b)&&(g=b(g)),j.fn.init.call(this,d,g,c)
};
b.fn.init.prototype=b.fn;
var c=b(B);
return b
};
var P,ja,ka,pb=/alpha\([^)]*\)/i,td=/opacity=([^)]*)/,ud=/^(top|right|bottom|left)$/,vd=/^(none|table(?!-c[ea]).+)/,gc=/^margin/,uc=RegExp("^("+Aa+")(.*)$","i"),ua=RegExp("^("+Aa+")(?!px)[a-z%]+$","i"),wd=RegExp("^([-+])=("+Aa+")","i"),Ta={

},xd={
position:"absolute",
visibility:"hidden",display:"block"
},hc={
letterSpacing:0,fontWeight:400
},ca=["Top","Right","Bottom","Left"],ub=["Webkit","O","Moz","ms"],yd=j.fn.toggle;
j.fn.extend({
css:function(b,d){
return j.access(this,function(b,d,g){
return g!==c?j.style(b,d,g):j.css(b,d)
},b,d,1<arguments.length)
},show:function(){
return D(this,!0)
},hide:function(){
return D(this)
},toggle:function(b,c){
var d="boolean"==typeof b;
return j.isFunction(b)&&j.isFunction(c)?yd.apply(this,arguments):this.each(function(){
(d?b:z(this))?j(this).show():
j(this).hide()
})
}
});
j.extend({
cssHooks:{
opacity:{
get:function(b,c){
if(c){
var d=P(b,"opacity");
return""===d?"1":d
}
}
}
},cssNumber:{
fillOpacity:!0,fontWeight:!0,lineHeight:!0,opacity:!0,orphans:!0,widows:!0,zIndex:!0,zoom:!0
},cssProps:{
"float":j.support.cssFloat?"cssFloat":"styleFloat"
},style:function(b,d,g,e){
if(b&&!(3===b.nodeType||8===b.nodeType||!b.style)){
var f,n,m,l=j.camelCase(d),r=b.style;
d=j.cssProps[l]||(j.cssProps[l]=v(r,l));
m=j.cssHooks[d]||j.cssHooks[l];
if(g===c)return m&&"get"in m&&(f=m.get(b,
!1,e))!==c?f:r[d];
n=typeof g;
"string"===n&&(f=wd.exec(g))&&(g=(f[1]+1)*f[2]+parseFloat(j.css(b,d)),n="number");
if(!(null==g||"number"===n&&isNaN(g)))if("number"===n&&!j.cssNumber[l]&&(g+="px"),!m||!("set"in m)||(g=m.set(b,g,e))!==c)try{
r[d]=g
}catch(q){

}
}
},css:function(b,d,g,e){
var f,n,m,l=j.camelCase(d);
return d=j.cssProps[l]||(j.cssProps[l]=v(b.style,l)),m=j.cssHooks[d]||j.cssHooks[l],m&&"get"in m&&(f=m.get(b,!0,e)),f===c&&(f=P(b,d)),"normal"===f&&d in hc&&(f=hc[d]),g||e!==c?(n=parseFloat(f),g||
j.isNumeric(n)?n||0:f):f
},swap:function(b,c,d){
var g,e={

};
for(g in c)e[g]=b.style[g],b.style[g]=c[g];
d=d.call(b);
for(g in c)b.style[g]=e[g];
return d
}
});
b.getComputedStyle?P=function(c,d){
var g,e,f,n,m=b.getComputedStyle(c,null),l=c.style;
return m&&(g=m[d],""===g&&!j.contains(c.ownerDocument,c)&&(g=j.style(c,d)),ua.test(g)&&gc.test(d)&&(e=l.width,f=l.minWidth,n=l.maxWidth,l.minWidth=l.maxWidth=l.width=g,g=m.width,l.width=e,l.minWidth=f,l.maxWidth=n)),g
}:B.documentElement.currentStyle&&(P=function(b,
c){
var d,g,e=b.currentStyle&&b.currentStyle[c],j=b.style;
return null==e&&j&&j[c]&&(e=j[c]),ua.test(e)&&!ud.test(c)&&(d=j.left,g=b.runtimeStyle&&b.runtimeStyle.left,g&&(b.runtimeStyle.left=b.currentStyle.left),j.left="fontSize"===c?"1em":e,e=j.pixelLeft+"px",j.left=d,g&&(b.runtimeStyle.left=g)),""===e?"auto":e
});
j.each(["height","width"],function(b,c){
j.cssHooks[c]={
get:function(b,d,g){
if(d)return 0===b.offsetWidth&&vd.test(P(b,"display"))?j.swap(b,xd,function(){
return u(b,c,g)
}):u(b,c,g)
},set:function(b,
d,g){
return C(b,d,g?x(b,c,g,j.support.boxSizing&&"border-box"===j.css(b,"boxSizing")):0)
}
}
});
j.support.opacity||(j.cssHooks.opacity={
get:function(b,c){
return td.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var d=b.style,g=b.currentStyle,e=j.isNumeric(c)?"alpha(opacity="+100*c+")":"",f=g&&g.filter||d.filter||"";
d.zoom=1;
if(!(1<=c&&""===j.trim(f.replace(pb,""))&&d.removeAttribute&&(d.removeAttribute("filter"),g&&!g.filter)))d.filter=
pb.test(f)?f.replace(pb,e):f+" "+e
}
});
j(function(){
j.support.reliableMarginRight||(j.cssHooks.marginRight={
get:function(b,c){
return j.swap(b,{
display:"inline-block"
},function(){
if(c)return P(b,"marginRight")
})
}
});
!j.support.pixelPosition&&j.fn.position&&j.each(["top","left"],function(b,c){
j.cssHooks[c]={
get:function(b,d){
if(d){
var g=P(b,c);
return ua.test(g)?j(b).position()[c]+"px":g
}
}
}
})
});
j.expr&&j.expr.filters&&(j.expr.filters.hidden=function(b){
return 0===b.offsetWidth&&0===b.offsetHeight||!j.support.reliableHiddenOffsets&&
"none"===(b.style&&b.style.display||P(b,"display"))
},j.expr.filters.visible=function(b){
return!j.expr.filters.hidden(b)
});
j.each({
margin:"",padding:"",border:"Width"
},function(b,c){
j.cssHooks[b+c]={
expand:function(d){
var g="string"==typeof d?d.split(" "):[d],e={

};
for(d=0;
4>d;
d++)e[b+ca[d]+c]=g[d]||g[d-2]||g[0];
return e
}
};
gc.test(b)||(j.cssHooks[b+c].set=C)
});
var zd=/%20/g,vc=/\[\]$/,ic=/\r?\n/g,Ad=/^(?:color|date|datetime|datetime-local|email|hidden|month|number|password|range|search|tel|text|time|url|week)$/i,
Bd=/^(?:select|textarea)/i;
j.fn.extend({
serialize:function(){
return j.param(this.serializeArray())
},serializeArray:function(){
return this.map(function(){
return this.elements?j.makeArray(this.elements):this
}).filter(function(){
return this.name&&!this.disabled&&(this.checked||Bd.test(this.nodeName)||Ad.test(this.type))
}).map(function(b,c){
var d=j(this).val();
return null==d?null:j.isArray(d)?j.map(d,function(b){
return{
name:c.name,value:b.replace(ic,"\r\n")
}
}):{
name:c.name,value:d.replace(ic,"\r\n")
}
}).get()
}
});

j.param=function(b,d){
var g,e=[],f=function(b,c){
c=j.isFunction(c)?c():null==c?"":c;
e[e.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
d===c&&(d=j.ajaxSettings&&j.ajaxSettings.traditional);
if(j.isArray(b)||b.jquery&&!j.isPlainObject(b))j.each(b,function(){
f(this.name,this.value)
});
else for(g in b)O(g,b[g],d,f);
return e.join("&").replace(zd,"+")
};
var na,ia,Cd=/#.*$/,Dd=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Ed=/^(?:GET|HEAD)$/,Fd=/^\/\//,jc=/\?/,Gd=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Hd=/([?&])_=[^&]*/,kc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,lc=j.fn.load,Ua={

},mc={

},nc=["*/"]+["*"];
try{
ia=xc.href
}catch(Qd){
ia=B.createElement("a"),ia.href="",ia=ia.href
}na=kc.exec(ia.toLowerCase())||[];
j.fn.load=function(b,d,g){
if("string"!=typeof b&&lc)return lc.apply(this,arguments);
if(!this.length)return this;
var e,f,n,m=this,l=b.indexOf(" ");
return 0<=l&&(e=b.slice(l,b.length),b=b.slice(0,l)),j.isFunction(d)?(g=d,d=c):d&&"object"==typeof d&&(f="POST"),j.ajax({
url:b,type:f,dataType:"html",
data:d,complete:function(b,c){
g&&m.each(g,n||[b.responseText,c,b])
}
}).done(function(b){
n=arguments;
m.html(e?j("<div>").append(b.replace(Gd,"")).find(e):b)
}),this
};
j.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
j.fn[c]=function(b){
return this.on(c,b)
}
});
j.each(["get","post"],function(b,d){
j[d]=function(b,g,e,f){
return j.isFunction(g)&&(f=f||e,e=g,g=c),j.ajax({
type:d,url:b,data:g,success:e,dataType:f
})
}
});
j.extend({
getScript:function(b,d){
return j.get(b,
c,d,"script")
},getJSON:function(b,c,d){
return j.get(b,c,d,"json")
},ajaxSetup:function(b,c){
return c?wb(b,j.ajaxSettings):(c=b,b=j.ajaxSettings),wb(b,c),b
},ajaxSettings:{
url:ia,isLocal:/^(?:about|app|app\-storage|.+\-extension|file|res|widget):$/.test(na[1]),global:!0,type:"GET",contentType:"application/x-www-form-urlencoded;
 charset=UTF-8",processData:!0,async:!0,accepts:{
xml:"application/xml, text/xml",html:"text/html",text:"text/plain",json:"application/json, text/javascript","*":nc
},contents:{
xml:/xml/,
html:/html/,json:/json/
},responseFields:{
xml:"responseXML",text:"responseText"
},converters:{
"* text":b.String,"text html":!0,"text json":j.parseJSON,"text xml":j.parseXML
},flatOptions:{
context:!0,url:!0
}
},ajaxPrefilter:vb(Ua),ajaxTransport:vb(mc),ajax:function(b,d){
function g(b,d,n,r){
var s,F,E,N,M,x=d;
if(2!==C){
C=2;
l&&clearTimeout(l);
m=c;
f=r||"";
J.readyState=0<b?4:0;
if(n){
N=p;
r=J;
var y,D,Y,Va,H=N.contents,G=N.dataTypes,K=N.responseFields;
for(D in K)D in n&&(r[K[D]]=n[D]);
for(;
"*"===G[0];
)G.shift(),
y===c&&(y=N.mimeType||r.getResponseHeader("content-type"));
if(y)for(D in H)if(H[D]&&H[D].test(y)){
G.unshift(D);
break
}if(G[0]in n)Y=G[0];
else{
for(D in n){
if(!G[0]||N.converters[D+" "+G[0]]){
Y=D;
break
}Va||(Va=D)
}Y=Y||Va
}N=n=Y?(Y!==G[0]&&G.unshift(Y),n[Y]):void 0
}if(200<=b&&300>b||304===b)if(p.ifModified&&(M=J.getResponseHeader("Last-Modified"),M&&(j.lastModified[e]=M),M=J.getResponseHeader("Etag"),M&&(j.etag[e]=M)),304===b)x="notmodified",s=!0;
else{
var I;
a:{
s=p;
F=N;
var L,x=s.dataTypes.slice();
n=x[0];

y={

};
D=0;
s.dataFilter&&(F=s.dataFilter(F,s.dataType));
if(x[1])for(I in s.converters)y[I.toLowerCase()]=s.converters[I];
for(;
E=x[++D];
)if("*"!==E){
if("*"!==n&&n!==E){
I=y[n+" "+E]||y["* "+E];
if(!I)for(L in y)if(M=L.split(" "),M[1]===E&&(I=y[n+" "+M[0]]||y["* "+M[0]])){
!0===I?I=y[L]:!0!==y[L]&&(E=M[0],x.splice(D--,0,E));
break
}if(!0!==I)if(I&&s["throws"])F=I(F);
else try{
F=I(F)
}catch(O){
I={
state:"parsererror",error:I?O:"No conversion from "+n+" to "+E
};
break a
}
}n=E
}I={
state:"success",data:F
}
}s=I;
x=s.state;

F=s.data;
E=s.error;
s=!E
}else if(E=x,!x||b)x="error",0>b&&(b=0);
J.status=b;
J.statusText=(d||x)+"";
s?u.resolveWith(t,[F,x,J]):u.rejectWith(t,[J,x,E]);
J.statusCode(B);
B=c;
q&&v.trigger("ajax"+(s?"Success":"Error"),[J,p,s?F:E]);
z.fireWith(t,[J,x]);
q&&(v.trigger("ajaxComplete",[J,p]),--j.active||j.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var e,f,n,m,l,r,q,s,p=j.ajaxSetup({

},d),t=p.context||p,v=t!==p&&(t.nodeType||t instanceof j)?j(t):j.event,u=j.Deferred(),z=j.Callbacks("once memory"),
B=p.statusCode||{

},x={

},y={

},C=0,D="canceled",J={
readyState:0,setRequestHeader:function(b,c){
if(!C){
var d=b.toLowerCase();
b=y[d]=y[d]||b;
x[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===C?f:null
},getResponseHeader:function(b){
var d;
if(2===C){
if(!n)for(n={

};
d=Dd.exec(f);
)n[d[1].toLowerCase()]=d[2];
d=n[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return C||(p.mimeType=b),this
},abort:function(b){
return b=b||D,m&&m.abort(b),g(0,b),this
}
};
u.promise(J);
J.success=J.done;

J.error=J.fail;
J.complete=z.add;
J.statusCode=function(b){
if(b){
var c;
if(2>C)for(c in b)B[c]=[B[c],b[c]];
else c=b[J.status],J.always(c)
}return this
};
p.url=((b||p.url)+"").replace(Cd,"").replace(Fd,na[1]+"//");
p.dataTypes=j.trim(p.dataType||"*").toLowerCase().split(da);
null==p.crossDomain&&(r=kc.exec(p.url.toLowerCase())||!1,p.crossDomain=r&&r.join(":")+(r[3]?"":"http:"===r[1]?80:443)!==na.join(":")+(na[3]?"":"http:"===na[1]?80:443));
p.data&&p.processData&&"string"!=typeof p.data&&(p.data=j.param(p.data,
p.traditional));
va(Ua,p,d,J);
if(2===C)return J;
q=p.global;
p.type=p.type.toUpperCase();
p.hasContent=!Ed.test(p.type);
q&&0===j.active++&&j.event.trigger("ajaxStart");
if(!p.hasContent&&(p.data&&(p.url+=(jc.test(p.url)?"&":"?")+p.data,delete p.data),e=p.url,!1===p.cache)){
r=j.now();
var H=p.url.replace(Hd,"$1_="+r);
p.url=H+(H===p.url?(jc.test(p.url)?"&":"?")+"_="+r:"")
}(p.data&&p.hasContent&&!1!==p.contentType||d.contentType)&&J.setRequestHeader("Content-Type",p.contentType);
p.ifModified&&(e=e||p.url,
j.lastModified[e]&&J.setRequestHeader("If-Modified-Since",j.lastModified[e]),j.etag[e]&&J.setRequestHeader("If-None-Match",j.etag[e]));
J.setRequestHeader("Accept",p.dataTypes[0]&&p.accepts[p.dataTypes[0]]?p.accepts[p.dataTypes[0]]+("*"!==p.dataTypes[0]?", "+nc+";
 q=0.01":""):p.accepts["*"]);
for(s in p.headers)J.setRequestHeader(s,p.headers[s]);
if(!p.beforeSend||!1!==p.beforeSend.call(t,J,p)&&2!==C){
D="abort";
for(s in{
success:1,error:1,complete:1
})J[s](p[s]);
if(m=va(mc,p,d,J)){
J.readyState=1;
q&&v.trigger("ajaxSend",
[J,p]);
p.async&&0<p.timeout&&(l=setTimeout(function(){
J.abort("timeout")
},p.timeout));
try{
C=1,m.send(x,g)
}catch(G){
if(2>C)g(-1,G);
else throw G;

}
}else g(-1,"No Transport");
return J
}return J.abort()
},active:0,lastModified:{

},etag:{

}
});
var oc=[],Id=/\?/,Ra=/(=)\?(?=&|$)|\?\?/,Jd=j.now();
j.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var b=oc.pop()||j.expando+"_"+Jd++;
return this[b]=!0,b
}
});
j.ajaxPrefilter("json jsonp",function(d,g,e){
var f,n,m,l=d.data,r=d.url,q=!1!==d.jsonp,p=q&&Ra.test(r),
s=q&&!p&&"string"==typeof l&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Ra.test(l);
if("jsonp"===d.dataTypes[0]||p||s)return f=d.jsonpCallback=j.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,n=b[f],p?d.url=r.replace(Ra,"$1"+f):s?d.data=l.replace(Ra,"$1"+f):q&&(d.url+=(Id.test(r)?"&":"?")+d.jsonp+"="+f),d.converters["script json"]=function(){
return m||j.error(f+" was not called"),m[0]
},d.dataTypes[0]="json",b[f]=function(){
m=arguments
},e.always(function(){
b[f]=
n;
d[f]&&(d.jsonpCallback=g.jsonpCallback,oc.push(f));
m&&j.isFunction(n)&&n(m[0]);
m=n=c
}),"script"
});
j.ajaxSetup({
accepts:{
script:"text/javascript, application/javascript, application/ecmascript, application/x-ecmascript"
},contents:{
script:/javascript|ecmascript/
},converters:{
"text script":function(b){
return j.globalEval(b),b
}
}
});
j.ajaxPrefilter("script",function(b){
b.cache===c&&(b.cache=!1);
b.crossDomain&&(b.type="GET",b.global=!1)
});
j.ajaxTransport("script",function(b){
if(b.crossDomain){
var d,g=
B.head||B.getElementsByTagName("head")[0]||B.documentElement;
return{
send:function(e,f){
d=B.createElement("script");
d.async="async";
b.scriptCharset&&(d.charset=b.scriptCharset);
d.src=b.url;
d.onload=d.onreadystatechange=function(b,e){
if(e||!d.readyState||/loaded|complete/.test(d.readyState))d.onload=d.onreadystatechange=null,g&&d.parentNode&&g.removeChild(d),d=c,e||f(200,"success")
};
g.insertBefore(d,g.firstChild)
},abort:function(){
d&&d.onload(0,1)
}
}
}
});
var oa,qb=b.ActiveXObject?function(){
for(var b in oa)oa[b](0,
1)
}:!1,Kd=0;
j.ajaxSettings.xhr=b.ActiveXObject?function(){
var c;
if(!(c=!this.isLocal&&xb()))a:{
try{
c=new b.ActiveXObject("Microsoft.XMLHTTP");
break a
}catch(d){

}c=void 0
}return c
}:xb;
var rb=j.ajaxSettings.xhr();
j.extend(j.support,{
ajax:!!rb,cors:!!rb&&"withCredentials"in rb
});
j.support.ajax&&j.ajaxTransport(function(d){
if(!d.crossDomain||j.support.cors){
var g;
return{
send:function(e,f){
var n,m,l=d.xhr();
d.username?l.open(d.type,d.url,d.async,d.username,d.password):l.open(d.type,d.url,d.async);
if(d.xhrFields)for(m in d.xhrFields)l[m]=
d.xhrFields[m];
d.mimeType&&l.overrideMimeType&&l.overrideMimeType(d.mimeType);
!d.crossDomain&&!e["X-Requested-With"]&&(e["X-Requested-With"]="XMLHttpRequest");
try{
for(m in e)l.setRequestHeader(m,e[m])
}catch(r){

}l.send(d.hasContent&&d.data||null);
g=function(b,e){
var m,r,q,p,s;
try{
if(g&&(e||4===l.readyState))if(g=c,n&&(l.onreadystatechange=j.noop,qb&&delete oa[n]),e)4!==l.readyState&&l.abort();
else{
m=l.status;
q=l.getAllResponseHeaders();
p={

};
(s=l.responseXML)&&s.documentElement&&(p.xml=s);
try{
p.text=
l.responseText
}catch(t){

}try{
r=l.statusText
}catch(v){
r=""
}!m&&d.isLocal&&!d.crossDomain?m=p.text?200:404:1223===m&&(m=204)
}
}catch(u){
e||f(-1,u)
}p&&f(m,r,p,q)
};
d.async?4===l.readyState?setTimeout(g,0):(n=++Kd,qb&&(oa||(oa={

},j(b).unload(qb)),oa[n]=g),l.onreadystatechange=g):g()
},abort:function(){
g&&g(0,1)
}
}
}
});
var wa,Sa,Ld=/^(?:toggle|show|hide)$/,Md=RegExp("^(?:([-+])=|)("+Aa+")([a-z%]*)$","i"),Nd=/queueHooks$/,xa=[function(b,c,d){
var g,e,f,n,m,l,r=this,q=b.style,p={

},s=[],t=b.nodeType&&z(b);
d.queue||
(m=j._queueHooks(b,"fx"),null==m.unqueued&&(m.unqueued=0,l=m.empty.fire,m.empty.fire=function(){
m.unqueued||l()
}),m.unqueued++,r.always(function(){
r.always(function(){
m.unqueued--;
j.queue(b,"fx").length||m.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[q.overflow,q.overflowX,q.overflowY],"inline"===j.css(b,"display")&&"none"===j.css(b,"float")&&(!j.support.inlineBlockNeedsLayout||"inline"===y(b.nodeName)?q.display="inline-block":q.zoom=1));
d.overflow&&(q.overflow="hidden",
j.support.shrinkWrapBlocks||r.done(function(){
q.overflow=d.overflow[0];
q.overflowX=d.overflow[1];
q.overflowY=d.overflow[2]
}));
for(g in c)e=c[g],Ld.exec(e)&&(delete c[g],e!==(t?"hide":"show")&&s.push(g));
if(e=s.length){
f=j._data(b,"fxshow")||j._data(b,"fxshow",{

});
t?j(b).show():r.done(function(){
j(b).hide()
});
r.done(function(){
var c;
j.removeData(b,"fxshow",!0);
for(c in p)j.style(b,c,p[c])
});
for(g=0;
g<e;
g++)c=s[g],n=r.createTween(c,t?f[c]:0),p[c]=f[c]||j.style(b,c),c in f||(f[c]=n.start,t&&(n.end=n.start,
n.start="width"===c||"height"===c?1:0))
}
}],pa={
"*":[function(b,c){
var d,g,e=this.createTween(b,c),f=Md.exec(c),n=e.cur(),m=+n||0,l=1,r=20;
if(f){
d=+f[2];
g=f[3]||(j.cssNumber[b]?"":"px");
if("px"!==g&&m){
m=j.css(e.elem,b,!0)||d||1;
do l=l||".5",m/=l,j.style(e.elem,b,m+g);
while(l!==(l=e.cur()/n)&&1!==l&&--r)
}e.unit=g;
e.start=m;
e.end=f[1]?m+(f[1]+1)*d:d
}return e
}]
};
j.Animation=j.extend(zb,{
tweener:function(b,c){
j.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var d,g=0,e=b.length;
g<e;
g++)d=b[g],pa[d]=pa[d]||
[],pa[d].unshift(c)
},prefilter:function(b,c){
c?xa.unshift(b):xa.push(b)
}
});
j.Tween=Q;
Q.prototype={
constructor:Q,init:function(b,c,d,g,e,f){
this.elem=b;
this.prop=d;
this.easing=e||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=g;
this.unit=f||(j.cssNumber[d]?"":"px")
},cur:function(){
var b=Q.propHooks[this.prop];
return b&&b.get?b.get(this):Q.propHooks._default.get(this)
},run:function(b){
var c,d=Q.propHooks[this.prop];
return this.options.duration?this.pos=c=j.easing[this.easing](b,this.options.duration*
b,0,1,this.options.duration):this.pos=c=b,this.now=(this.end-this.start)*c+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),d&&d.set?d.set(this):Q.propHooks._default.set(this),this
}
};
Q.prototype.init.prototype=Q.prototype;
Q.propHooks={
_default:{
get:function(b){
var c;
return null==b.elem[b.prop]||b.elem.style&&null!=b.elem.style[b.prop]?(c=j.css(b.elem,b.prop,!1,""),!c||"auto"===c?0:c):b.elem[b.prop]
},set:function(b){
j.fx.step[b.prop]?j.fx.step[b.prop](b):b.elem.style&&
(null!=b.elem.style[j.cssProps[b.prop]]||j.cssHooks[b.prop])?j.style(b.elem,b.prop,b.now+b.unit):b.elem[b.prop]=b.now
}
}
};
Q.propHooks.scrollTop=Q.propHooks.scrollLeft={
set:function(b){
b.elem.nodeType&&b.elem.parentNode&&(b.elem[b.prop]=b.now)
}
};
j.each(["toggle","show","hide"],function(b,c){
var d=j.fn[c];
j.fn[c]=function(g,e,f){
return null==g||"boolean"==typeof g||!b&&j.isFunction(g)&&j.isFunction(e)?d.apply(this,arguments):this.animate(ya(c,!0),g,e,f)
}
});
j.fn.extend({
fadeTo:function(b,c,d,g){
return this.filter(z).css("opacity",
0).show().end().animate({
opacity:c
},b,d,g)
},animate:function(b,c,d,g){
var e=j.isEmptyObject(b),f=j.speed(c,d,g);
c=function(){
var c=zb(this,j.extend({

},b),f);
e&&c.stop(!0)
};
return e||!1===f.queue?this.each(c):this.queue(f.queue,c)
},stop:function(b,d,g){
var e=function(b){
var c=b.stop;
delete b.stop;
c(g)
};
return"string"!=typeof b&&(g=d,d=b,b=c),d&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,d=null!=b&&b+"queueHooks",f=j.timers,n=j._data(this);
if(d)n[d]&&n[d].stop&&e(n[d]);
else for(d in n)n[d]&&
n[d].stop&&Nd.test(d)&&e(n[d]);
for(d=f.length;
d--;
)f[d].elem===this&&(null==b||f[d].queue===b)&&(f[d].anim.stop(g),c=!1,f.splice(d,1));
(c||!g)&&j.dequeue(this,b)
})
}
});
j.each({
slideDown:ya("show"),slideUp:ya("hide"),slideToggle:ya("toggle"),fadeIn:{
opacity:"show"
},fadeOut:{
opacity:"hide"
},fadeToggle:{
opacity:"toggle"
}
},function(b,c){
j.fn[b]=function(b,d,g){
return this.animate(c,b,d,g)
}
});
j.speed=function(b,c,d){
var g=b&&"object"==typeof b?j.extend({

},b):{
complete:d||!d&&c||j.isFunction(b)&&b,duration:b,
easing:d&&c||c&&!j.isFunction(c)&&c
};
g.duration=j.fx.off?0:"number"==typeof g.duration?g.duration:g.duration in j.fx.speeds?j.fx.speeds[g.duration]:j.fx.speeds._default;
if(null==g.queue||!0===g.queue)g.queue="fx";
return g.old=g.complete,g.complete=function(){
j.isFunction(g.old)&&g.old.call(this);
g.queue&&j.dequeue(this,g.queue)
},g
};
j.easing={
linear:function(b){
return b
},swing:function(b){
return 0.5-Math.cos(b*Math.PI)/2
}
};
j.timers=[];
j.fx=Q.prototype.init;
j.fx.tick=function(){
for(var b,c=j.timers,
d=0;
d<c.length;
d++)b=c[d],!b()&&c[d]===b&&c.splice(d--,1);
c.length||j.fx.stop()
};
j.fx.timer=function(b){
b()&&j.timers.push(b)&&!Sa&&(Sa=setInterval(j.fx.tick,j.fx.interval))
};
j.fx.interval=13;
j.fx.stop=function(){
clearInterval(Sa);
Sa=null
};
j.fx.speeds={
slow:600,fast:200,_default:400
};
j.fx.step={

};
j.expr&&j.expr.filters&&(j.expr.filters.animated=function(b){
return j.grep(j.timers,function(c){
return b===c.elem
}).length
});
var pc=/^(?:body|html)$/i;
j.fn.offset=function(b){
if(arguments.length)return b===
c?this:this.each(function(c){
j.offset.setOffset(this,b,c)
});
var d,g,e,f,n,m,l,r={
top:0,left:0
},q=this[0],p=q&&q.ownerDocument;
if(p)return(g=p.body)===q?j.offset.bodyOffset(q):(d=p.documentElement,j.contains(d,q)?("undefined"!=typeof q.getBoundingClientRect&&(r=q.getBoundingClientRect()),e=Ab(p),f=d.clientTop||g.clientTop||0,n=d.clientLeft||g.clientLeft||0,m=e.pageYOffset||d.scrollTop,l=e.pageXOffset||d.scrollLeft,{
top:r.top+m-f,left:r.left+l-n
}):r)
};
j.offset={
bodyOffset:function(b){
var c=b.offsetTop,
d=b.offsetLeft;
return j.support.doesNotIncludeMarginInBodyOffset&&(c+=parseFloat(j.css(b,"marginTop"))||0,d+=parseFloat(j.css(b,"marginLeft"))||0),{
top:c,left:d
}
},setOffset:function(b,c,d){
var g=j.css(b,"position");
"static"===g&&(b.style.position="relative");
var e=j(b),f=e.offset(),n=j.css(b,"top"),m=j.css(b,"left"),l={

},r={

},q,p;
("absolute"===g||"fixed"===g)&&-1<j.inArray("auto",[n,m])?(r=e.position(),q=r.top,p=r.left):(q=parseFloat(n)||0,p=parseFloat(m)||0);
j.isFunction(c)&&(c=c.call(b,d,f));
null!=
c.top&&(l.top=c.top-f.top+q);
null!=c.left&&(l.left=c.left-f.left+p);
"using"in c?c.using.call(b,l):e.css(l)
}
};
j.fn.extend({
position:function(){
if(this[0]){
var b=this[0],c=this.offsetParent(),d=this.offset(),g=pc.test(c[0].nodeName)?{
top:0,left:0
}:c.offset();
return d.top-=parseFloat(j.css(b,"marginTop"))||0,d.left-=parseFloat(j.css(b,"marginLeft"))||0,g.top+=parseFloat(j.css(c[0],"borderTopWidth"))||0,g.left+=parseFloat(j.css(c[0],"borderLeftWidth"))||0,{
top:d.top-g.top,left:d.left-g.left
}
}
},offsetParent:function(){
return this.map(function(){
for(var b=
this.offsetParent||B.body;
b&&!pc.test(b.nodeName)&&"static"===j.css(b,"position");
)b=b.offsetParent;
return b||B.body
})
}
});
j.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,d){
var g=/Y/.test(d);
j.fn[b]=function(e){
return j.access(this,function(b,e,f){
var n=Ab(b);
if(f===c)return n?d in n?n[d]:n.document.documentElement[e]:b[e];
n?n.scrollTo(g?j(n).scrollLeft():f,g?f:j(n).scrollTop()):b[e]=f
},b,e,arguments.length,null)
}
});
j.each({
Height:"height",Width:"width"
},function(b,d){
j.each({
padding:"inner"+
b,content:d,"":"outer"+b
},function(g,e){
j.fn[e]=function(e,f){
var n=arguments.length&&(g||"boolean"!=typeof e),m=g||(!0===e||!0===f?"margin":"border");
return j.access(this,function(d,g,e){
var f;
return j.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(f=d.documentElement,Math.max(d.body["scroll"+b],f["scroll"+b],d.body["offset"+b],f["offset"+b],f["client"+b])):e===c?j.css(d,g,e,m):j.style(d,g,e,m)
},d,n?e:c,n,null)
}
})
});
b.jQuery=b.$=j;
"function"==typeof define&&define.amd&&define.amd.jQuery&&
define("jquery",[],function(){
return j
})
})(window);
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
var e=c[d].split("=");
if(decodeURIComponent(e[0])==b)return decodeURIComponent(e[1])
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
var l=document.createElement("object");

l.id="jukebox-flashstream-"+this.id;
l.setAttribute("type","application/x-shockwave-flash");
l.setAttribute("classid","clsid:d27cdb6e-ae6d-11cf-96b8-444553540000");
l.setAttribute("width","0");
l.setAttribute("height","0");
f.movie=d+"?x="+(Date.now?Date.now():+new Date);
f.flashvars=b.join("&amp;
");
for(e in f)b=document.createElement("param"),b.setAttribute("name",e),b.setAttribute("value",f[e]),l.appendChild(b);
c.outerHTML=l.outerHTML;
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
d,e,f=0,l=c.length;
f<l;
f++)if(e=c[f].e,c[f].m.length&&"object"===typeof c[f].m)for(var p=0,q=c[f].m.length;
p<q;
p++)if(d=c[f].m[p],""!==b.canPlayType(d)){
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
}catch(g){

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
b.autoSuspend=!0;
b.ctx=null;
b.mobileAutoEnable=!0;
b._setup();
return b
},volume:function(b){
var d=this||c;
b=parseFloat(b);
d.ctx||q();
if("undefined"!==typeof b&&0<=b&&1>=b){
d._volume=b;
if(d._muted)return d;

d.usingWebAudio&&(d.masterGain.gain.value=b);
for(var e=0;
e<d._howls.length;
e++)if(!d._howls[e]._webAudio)for(var f=d._howls[e]._getSoundIds(),l=0;
l<f.length;
l++){
var p=d._howls[e]._soundById(f[l]);
p&&p._node&&(p._node.volume=p._volume*b)
}return d
}return d._volume
},mute:function(b){
var d=this||c;
d.ctx||q();
d._muted=b;
d.usingWebAudio&&(d.masterGain.gain.value=b?0:d._volume);
for(var e=0;
e<d._howls.length;
e++)if(!d._howls[e]._webAudio)for(var f=d._howls[e]._getSoundIds(),l=0;
l<f.length;
l++){
var p=d._howls[e]._soundById(f[l]);

p&&p._node&&(p._node.muted=b?!0:p._muted)
}return d
},unload:function(){
for(var b=this||c,d=b._howls.length-1;
0<=d;
d--)b._howls[d].unload();
b.usingWebAudio&&b.ctx&&"undefined"!==typeof b.ctx.close&&(b.ctx.close(),b.ctx=null,q());
return b
},codecs:function(b){
return(this||c)._codecs[b.replace(/^x-/,"")]
},_setup:function(){
var b=this||c;
b.state=b.ctx?b.ctx.state||"running":"running";
b._autoSuspend();
if(!b.usingWebAudio)if("undefined"!==typeof Audio)try{
var d=new Audio;
"undefined"===typeof d.oncanplaythrough&&
(b._canPlayEvent="canplay")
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
").replace(/^no$/,""),l=b._navigator&&b._navigator.userAgent.match(/OPR\/([0-6].)/g),l=l&&33>parseInt(l[0].split("/")[1],10);
b._codecs={
mp3:!(l||!f&&!d.canPlayType("audio/mp3;
").replace(/^no$/,
"")),mpeg:!!f,opus:!!d.canPlayType('audio/ogg;
 codecs="opus"').replace(/^no$/,""),ogg:!!d.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),oga:!!d.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),wav:!!d.canPlayType('audio/wav;
 codecs="1"').replace(/^no$/,""),aac:!!d.canPlayType("audio/aac;
").replace(/^no$/,""),caf:!!d.canPlayType("audio/x-caf;
").replace(/^no$/,""),m4a:!!(d.canPlayType("audio/x-m4a;
")||d.canPlayType("audio/m4a;
")||d.canPlayType("audio/aac;
")).replace(/^no$/,
""),mp4:!!(d.canPlayType("audio/x-mp4;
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
},_enableMobileAudio:function(){
var b=this||c,d=/iPhone|iPad|iPod|Android|BlackBerry|BB10|Silk|Mobi/i.test(b._navigator&&
b._navigator.userAgent),e=!!("ontouchend"in window||b._navigator&&0<b._navigator.maxTouchPoints||b._navigator&&0<b._navigator.msMaxTouchPoints);
if(!b._mobileEnabled&&b.ctx&&(d||e)){
b._mobileEnabled=!1;
!b._mobileUnloaded&&44100!==b.ctx.sampleRate&&(b._mobileUnloaded=!0,b.unload());
b._scratchBuffer=b.ctx.createBuffer(1,1,22050);
var f=function(){
var c=b.ctx.createBufferSource();
c.buffer=b._scratchBuffer;
c.connect(b.ctx.destination);
"undefined"===typeof c.start?c.noteOn(0):c.start(0);
c.onended=function(){
c.disconnect(0);

b._mobileEnabled=!0;
b.mobileAutoEnable=!1;
document.removeEventListener("touchend",f,!0)
}
};
document.addEventListener("touchend",f,!0);
return b
}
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
b.autoSuspend&&
(b._suspendTimer=null,b.state="suspending",b.ctx.suspend().then(function(){
b.state="suspended";
b._resumeAfterSuspend&&(delete b._resumeAfterSuspend,b._autoResume())
}))
},3E4);
return b
}
},_autoResume:function(){
var b=this;
if(b.ctx&&"undefined"!==typeof b.ctx.resume&&c.usingWebAudio)return"running"===b.state&&b._suspendTimer?(clearTimeout(b._suspendTimer),b._suspendTimer=null):"suspended"===b.state?(b.state="resuming",b.ctx.resume().then(function(){
b.state="running";
for(var c=0;
c<b._howls.length;
c++)b._howls[c]._emit("resume")
}),
b._suspendTimer&&(clearTimeout(b._suspendTimer),b._suspendTimer=null)):"suspending"===b.state&&(b._resumeAfterSuspend=!0),b
}
};
var c=new b,d=function(b){
!b.src||0===b.src.length?console.error("An array of source files must be passed with any new Howl."):this.init(b)
};
d.prototype={
init:function(b){
var d=this;
c.ctx||q();
d._autoplay=b.autoplay||!1;
d._format="string"!==typeof b.format?b.format:[b.format];
d._html5=b.html5||!1;
d._muted=b.mute||!1;
d._loop=b.loop||!1;
d._pool=b.pool||5;
d._preload="boolean"===
typeof b.preload?b.preload:!0;
d._rate=b.rate||1;
d._sprite=b.sprite||{

};
d._src="string"!==typeof b.src?b.src:[b.src];
d._volume=void 0!==b.volume?b.volume:1;
d._duration=0;
d._state="unloaded";
d._sounds=[];
d._endTimers={

};
d._queue=[];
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
d._onresume=[];
d._webAudio=c.usingWebAudio&&!d._html5;
"undefined"!==typeof c.ctx&&c.ctx&&c.mobileAutoEnable&&c._enableMobileAudio();
c._howls.push(d);
d._autoplay&&d._queue.push({
event:"play",action:function(){
d.play()
}
});
d._preload&&d.load();
return d
},load:function(){
var b=null;
if(c.noAudio)this._emit("loaderror",null,"No audio support.");

else{
"string"===typeof this._src&&(this._src=[this._src]);
for(var d=0;
d<this._src.length;
d++){
var m,r;
if(this._format&&this._format[d])m=this._format[d];
else{
r=this._src[d];
if("string"!==typeof r){
this._emit("loaderror",null,"Non-string found in selected audio sources - ignoring.");
continue
}(m=/^data:audio\/([^;
,]+);
/i.exec(r))||(m=/\.([^.]+)$/.exec(r.split("?",1)[0]));
m&&(m=m[1].toLowerCase())
}if(c.codecs(m)){
b=this._src[d];
break
}
}if(b){
this._src=b;
this._state="loading";
"https:"===window.location.protocol&&
"http:"===b.slice(0,5)&&(this._html5=!0,this._webAudio=!1);
new e(this);
if(this._webAudio){
var q=this,t=q._src;
if(f[t])q._duration=f[t].duration,p(q);
else if(/^data:[^;
]+;
base64,/.test(t)){
b=atob(t.split(",")[1]);
d=new Uint8Array(b.length);
for(m=0;
m<b.length;
++m)d[m]=b.charCodeAt(m);
l(d.buffer,q)
}else{
var v=new XMLHttpRequest;
v.open("GET",t,!0);
v.responseType="arraybuffer";
v.onload=function(){
var b=(v.status+"")[0];
"0"!==b&&"2"!==b&&"3"!==b?q._emit("loaderror",null,"Failed loading audio file with status: "+
v.status+"."):l(v.response,q)
};
v.onerror=function(){
q._webAudio&&(q._html5=!0,q._webAudio=!1,q._sounds=[],delete f[t],q.load())
};
try{
v.send()
}catch(z){
v.onerror()
}
}
}return this
}this._emit("loaderror",null,"No codec support for selected audio sources.")
}
},play:function(b,d){
var e=this,f=null;
if("number"===typeof b)f=b,b=null;
else{
if("string"===typeof b&&"loaded"===e._state&&!e._sprite[b])return null;
if("undefined"===typeof b){
b="__default";
for(var l=0,q=0;
q<e._sounds.length;
q++)e._sounds[q]._paused&&
!e._sounds[q]._ended&&(l++,f=e._sounds[q]._id);
1===l?b=null:f=null
}
}var p=f?e._soundById(f):e._inactiveSound();
if(!p)return null;
f&&!b&&(b=p._sprite||"__default");
if("loaded"!==e._state&&!e._sprite[b])return e._queue.push({
event:"play",action:function(){
e.play(e._soundById(p._id)?p._id:void 0)
}
}),p._id;
if(f&&!p._paused)return d||setTimeout(function(){
e._emit("play",p._id)
},0),p._id;
e._webAudio&&c._autoResume();
var z=Math.max(0,0<p._seek?p._seek:e._sprite[b][0]/1E3),D=Math.max(0,(e._sprite[b][0]+e._sprite[b][1])/
1E3-z),C=1E3*D/Math.abs(p._rate);
p._paused=!1;
p._ended=!1;
p._sprite=b;
p._seek=z;
p._start=e._sprite[b][0]/1E3;
p._stop=(e._sprite[b][0]+e._sprite[b][1])/1E3;
p._loop=!(!p._loop&&!e._sprite[b][2]);
var x=p._node;
if(e._webAudio)f=function(){
e._refreshBuffer(p);
x.gain.setValueAtTime(p._muted||e._muted?0:p._volume,c.ctx.currentTime);
p._playStart=c.ctx.currentTime;
"undefined"===typeof x.bufferSource.start?p._loop?x.bufferSource.noteGrainOn(0,z,86400):x.bufferSource.noteGrainOn(0,z,D):p._loop?x.bufferSource.start(0,
z,86400):x.bufferSource.start(0,z,D);
Infinity!==C&&(e._endTimers[p._id]=setTimeout(e._ended.bind(e,p),C));
d||setTimeout(function(){
e._emit("play",p._id)
},0)
},l="running"===c.state,"loaded"===e._state&&l?f():(e.once(l?"load":"resume",f,l?p._id:null),e._clearTimer(p._id));
else{
var u=function(){
x.currentTime=z;
x.muted=p._muted||e._muted||c._muted||x.muted;
x.volume=p._volume*c.volume();
x.playbackRate=p._rate;
setTimeout(function(){
x.play();
Infinity!==C&&(e._endTimers[p._id]=setTimeout(e._ended.bind(e,
p),C));
d||e._emit("play",p._id)
},0)
},f="loaded"===e._state&&(window&&window.ejecta||!x.readyState&&c._navigator.isCocoonJS);
if(4===x.readyState||f)u();
else{
var y=function(){
u();
x.removeEventListener(c._canPlayEvent,y,!1)
};
x.addEventListener(c._canPlayEvent,y,!1);
e._clearTimer(p._id)
}
}return p._id
},pause:function(b,c){
var d=this;
if("loaded"!==d._state)return d._queue.push({
event:"pause",action:function(){
d.pause(b)
}
}),d;
for(var e=d._getSoundIds(b),f=0;
f<e.length;
f++){
d._clearTimer(e[f]);
var l=d._soundById(e[f]);

if(l&&!l._paused&&(l._seek=d.seek(e[f]),l._rateSeek=0,l._paused=!0,d._stopFade(e[f]),l._node))if(d._webAudio){
if(!l._node.bufferSource)break;
"undefined"===typeof l._node.bufferSource.stop?l._node.bufferSource.noteOff(0):l._node.bufferSource.stop(0);
d._cleanBuffer(l._node)
}else(!isNaN(l._node.duration)||Infinity===l._node.duration)&&l._node.pause();
c||d._emit("pause",l?l._id:null)
}return d
},stop:function(b,c){
var d=this;
if("loaded"!==d._state)return d._queue.push({
event:"stop",action:function(){
d.stop(b)
}
}),
d;
for(var e=d._getSoundIds(b),f=0;
f<e.length;
f++){
d._clearTimer(e[f]);
var l=d._soundById(e[f]);
if(l&&(l._seek=l._start||0,l._rateSeek=0,l._paused=!0,l._ended=!0,d._stopFade(e[f]),l._node))if(d._webAudio){
if(!l._node.bufferSource){
c||d._emit("stop",l._id);
break
}"undefined"===typeof l._node.bufferSource.stop?l._node.bufferSource.noteOff(0):l._node.bufferSource.stop(0);
d._cleanBuffer(l._node)
}else if(!isNaN(l._node.duration)||Infinity===l._node.duration)l._node.currentTime=l._start||0,l._node.pause();

l&&!c&&d._emit("stop",l._id)
}return d
},mute:function(b,d){
var e=this;
if("loaded"!==e._state)return e._queue.push({
event:"mute",action:function(){
e.mute(b,d)
}
}),e;
if("undefined"===typeof d)if("boolean"===typeof b)e._muted=b;
else return e._muted;
for(var f=e._getSoundIds(d),l=0;
l<f.length;
l++){
var q=e._soundById(f[l]);
q&&(q._muted=b,e._webAudio&&q._node?q._node.gain.setValueAtTime(b?0:q._volume,c.ctx.currentTime):q._node&&(q._node.muted=c._muted?!0:b),e._emit("mute",q._id))
}return e
},volume:function(){
var b=
this,d=arguments,e,f;
if(0===d.length)return b._volume;
1===d.length||2===d.length&&"undefined"===typeof d[1]?0<=b._getSoundIds().indexOf(d[0])?f=parseInt(d[0],10):e=parseFloat(d[0]):2<=d.length&&(e=parseFloat(d[0]),f=parseInt(d[1],10));
var l;
if("undefined"!==typeof e&&0<=e&&1>=e){
if("loaded"!==b._state)return b._queue.push({
event:"volume",action:function(){
b.volume.apply(b,d)
}
}),b;
"undefined"===typeof f&&(b._volume=e);
f=b._getSoundIds(f);
for(var q=0;
q<f.length;
q++)if(l=b._soundById(f[q]))l._volume=
e,d[2]||b._stopFade(f[q]),b._webAudio&&l._node&&!l._muted?l._node.gain.setValueAtTime(e,c.ctx.currentTime):l._node&&!l._muted&&(l._node.volume=e*c.volume()),b._emit("volume",l._id)
}else return(l=f?b._soundById(f):b._sounds[0])?l._volume:0;
return b
},fade:function(b,d,e,f){
var l=this,q=Math.abs(b-d),p=b>d?"out":"in",z=q/0.01,q=0<z?e/z:e;
4>q&&(z=Math.ceil(z/(4/q)),q=4);
if("loaded"!==l._state)return l._queue.push({
event:"fade",action:function(){
l.fade(b,d,e,f)
}
}),l;
l.volume(b,f);
for(var D=l._getSoundIds(f),
C=0;
C<D.length;
C++){
var x=l._soundById(D[C]);
if(x){
f||l._stopFade(D[C]);
if(l._webAudio&&!x._muted){
var u=c.ctx.currentTime,y=u+e/1E3;
x._volume=b;
x._node.gain.setValueAtTime(b,u);
x._node.gain.linearRampToValueAtTime(d,y)
}var O=b;
x._interval=setInterval(function(b,c){
0<z&&(O+="in"===p?0.01:-0.01);
O=Math.max(0,O);
O=Math.min(1,O);
O=Math.round(100*O)/100;
l._webAudio?("undefined"===typeof f&&(l._volume=O),c._volume=O):l.volume(O,b,!0);
O===d&&(clearInterval(c._interval),c._interval=null,l.volume(O,b),l._emit("fade",
b))
}.bind(l,D[C],x),q)
}
}return l
},_stopFade:function(b){
var d=this._soundById(b);
d&&d._interval&&(this._webAudio&&d._node.gain.cancelScheduledValues(c.ctx.currentTime),clearInterval(d._interval),d._interval=null,this._emit("fade",b));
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
0===d.length?f=b._sounds[0]._id:1===d.length?0<=b._getSoundIds().indexOf(d[0])?f=parseInt(d[0],10):e=parseFloat(d[0]):2===d.length&&(e=parseFloat(d[0]),f=parseInt(d[1],10));
var l;
if("number"===typeof e){
if("loaded"!==b._state)return b._queue.push({
event:"rate",
action:function(){
b.rate.apply(b,d)
}
}),b;
"undefined"===typeof f&&(b._rate=e);
f=b._getSoundIds(f);
for(var q=0;
q<f.length;
q++)if(l=b._soundById(f[q])){
l._rateSeek=b.seek(f[q]);
l._playStart=b._webAudio?c.ctx.currentTime:l._playStart;
l._rate=e;
b._webAudio&&l._node&&l._node.bufferSource?l._node.bufferSource.playbackRate.value=e:l._node&&(l._node.playbackRate=e);
var p=b.seek(f[q]),p=1E3*((b._sprite[l._sprite][0]+b._sprite[l._sprite][1])/1E3-p)/Math.abs(l._rate);
if(b._endTimers[f[q]]||!l._paused)b._clearTimer(f[q]),
b._endTimers[f[q]]=setTimeout(b._ended.bind(b,l),p);
b._emit("rate",l._id)
}
}else return(l=b._soundById(f))?l._rate:b._rate;
return b
},seek:function(){
var b=this,d=arguments,e,f;
0===d.length?f=b._sounds[0]._id:1===d.length?0<=b._getSoundIds().indexOf(d[0])?f=parseInt(d[0],10):(f=b._sounds[0]._id,e=parseFloat(d[0])):2===d.length&&(e=parseFloat(d[0]),f=parseInt(d[1],10));
if("undefined"===typeof f)return b;
if("loaded"!==b._state)return b._queue.push({
event:"seek",action:function(){
b.seek.apply(b,d)
}
}),
b;
var l=b._soundById(f);
if(l)if("number"===typeof e&&0<=e){
var q=b.playing(f);
q&&b.pause(f,!0);
l._seek=e;
l._ended=!1;
b._clearTimer(f);
q&&b.play(f,!0);
!b._webAudio&&l._node&&(l._node.currentTime=e);
b._emit("seek",f)
}else return b._webAudio?(e=b.playing(f)?c.ctx.currentTime-l._playStart:0,l._seek+((l._rateSeek?l._rateSeek-l._seek:0)+e*Math.abs(l._rate))):l._node.currentTime;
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
d++){
b[d]._paused||(this.stop(b[d]._id),this._emit("end",b[d]._id));
this._webAudio||(b[d]._node.src="data:audio/wav;
base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=",b[d]._node.removeEventListener("error",b[d]._errorFn,!1),b[d]._node.removeEventListener(c._canPlayEvent,
b[d]._loadFn,!1));
delete b[d]._node;
this._clearTimer(b[d]._id);
var e=c._howls.indexOf(this);
0<=e&&c._howls.splice(e,1)
}b=!0;
for(d=0;
d<c._howls.length;
d++)if(c._howls[d]._src===this._src){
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
if(c)for(f=0;
f<e.length;
f++){
if(c===e[f].fn&&d===e[f].id){
e.splice(f,
1);
break
}
}else if(b)this["_on"+b]=[];
else{
b=Object.keys(this);
for(f=0;
f<b.length;
f++)0===b[f].indexOf("_on")&&Array.isArray(this[b[f]])&&(this[b[f]]=[])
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
return this
},_loadQueue:function(){
var b=this;
if(0<b._queue.length){
var c=b._queue[0];

b.once(c.event,function(){
b._queue.shift();
b._loadQueue()
});
c.action()
}return b
},_ended:function(b){
var d=b._sprite,d=!(!b._loop&&!this._sprite[d][2]);
this._emit("end",b._id);
!this._webAudio&&d&&this.stop(b._id,!0).play(b._id);
if(this._webAudio&&d){
this._emit("play",b._id);
b._seek=b._start||0;
b._rateSeek=0;
b._playStart=c.ctx.currentTime;
var e=1E3*(b._stop-b._start)/Math.abs(b._rate);
this._endTimers[b._id]=setTimeout(this._ended.bind(this,b),e)
}this._webAudio&&!d&&(b._paused=!0,b._ended=!0,b._seek=
b._start||0,b._rateSeek=0,this._clearTimer(b._id),this._cleanBuffer(b._node),c._autoSuspend());
!this._webAudio&&!d&&this.stop(b._id);
return this
},_clearTimer:function(b){
this._endTimers[b]&&(clearTimeout(this._endTimers[b]),delete this._endTimers[b]);
return this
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

return new e(this)
},_drain:function(){
var b=this._pool,c=0,d=0;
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
b._node.bufferSource=
c.ctx.createBufferSource();
b._node.bufferSource.buffer=f[this._src];
b._panner?b._node.bufferSource.connect(b._panner):b._node.bufferSource.connect(b._node);
if(b._node.bufferSource.loop=b._loop)b._node.bufferSource.loopStart=b._start||0,b._node.bufferSource.loopEnd=b._stop;
b._node.bufferSource.playbackRate.value=b._rate;
return this
},_cleanBuffer:function(b){
if(this._scratchBuffer){
b.bufferSource.onended=null;
b.bufferSource.disconnect(0);
try{
b.bufferSource.buffer=this._scratchBuffer
}catch(c){

}
}b.bufferSource=
null;
return this
}
};
var e=function(b){
this._parent=b;
this.init()
};
e.prototype={
init:function(){
var b=this._parent;
this._muted=b._muted;
this._loop=b._loop;
this._volume=b._volume;
this._muted=b._muted;
this._rate=b._rate;
this._seek=0;
this._ended=this._paused=!0;
this._sprite="__default";
this._id=Math.round(Date.now()*Math.random());
b._sounds.push(this);
this.create();
return this
},create:function(){
var b=this._parent,d=c._muted||this._muted||this._parent._muted?0:this._volume;
b._webAudio?(this._node="undefined"===
typeof c.ctx.createGain?c.ctx.createGainNode():c.ctx.createGain(),this._node.gain.setValueAtTime(d,c.ctx.currentTime),this._node.paused=!0,this._node.connect(c.masterGain)):(this._node=new Audio,this._errorFn=this._errorListener.bind(this),this._node.addEventListener("error",this._errorFn,!1),this._loadFn=this._loadListener.bind(this),this._node.addEventListener(c._canPlayEvent,this._loadFn,!1),this._node.src=b._src,this._node.preload="auto",this._node.volume=d*c.volume(),this._node.load());
return this
},
reset:function(){
var b=this._parent;
this._muted=b._muted;
this._loop=b._loop;
this._volume=b._volume;
this._muted=b._muted;
this._rate=b._rate;
this._rateSeek=this._seek=0;
this._ended=this._paused=!0;
this._sprite="__default";
this._id=Math.round(Date.now()*Math.random());
return this
},_errorListener:function(){
this._parent._emit("loaderror",this._id,this._node.error?this._node.error.code:0);
this._node.removeEventListener("error",this._errorListener,!1)
},_loadListener:function(){
var b=this._parent;
b._duration=
Math.ceil(10*this._node.duration)/10;
0===Object.keys(b._sprite).length&&(b._sprite={
__default:[0,1E3*b._duration]
});
"loaded"!==b._state&&(b._state="loaded",b._emit("load"),b._loadQueue());
this._node.removeEventListener(c._canPlayEvent,this._loadFn,!1)
}
};
var f={

},l=function(b,d){
c.ctx.decodeAudioData(b,function(b){
b&&0<d._sounds.length&&(f[d._src]=b,p(d,b))
},function(){
d._emit("loaderror",null,"Decoding audio data failed.")
})
},p=function(b,c){
c&&!b._duration&&(b._duration=c.duration);
0===Object.keys(b._sprite).length&&
(b._sprite={
__default:[0,1E3*b._duration]
});
"loaded"!==b._state&&(b._state="loaded",b._emit("load"),b._loadQueue())
},q=function(){
try{
"undefined"!==typeof AudioContext?c.ctx=new AudioContext:"undefined"!==typeof webkitAudioContext?c.ctx=new webkitAudioContext:c.usingWebAudio=!1
}catch(b){
c.usingWebAudio=!1
}var d=/iP(hone|od|ad)/.test(c._navigator&&c._navigator.platform),e=c._navigator&&c._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),e=e?parseInt(e[1],10):null;
if(d&&e&&9>e&&(d=/safari/.test(c._navigator&&
c._navigator.userAgent.toLowerCase()),c._navigator&&c._navigator.standalone&&!d||c._navigator&&!c._navigator.standalone&&!d))c.usingWebAudio=!1;
c.usingWebAudio&&(c.masterGain="undefined"===typeof c.ctx.createGain?c.ctx.createGainNode():c.ctx.createGain(),c.masterGain.gain.value=1,c.masterGain.connect(c.ctx.destination));
c._setup()
};
"function"===typeof define&&define.amd&&define([],function(){
return{
Howler:c,Howl:d
}
});
"undefined"!==typeof exports&&(exports.Howler=c,exports.Howl=d);
"undefined"!==typeof window?
(window.HowlerGlobal=b,window.Howler=c,window.Howl=d,window.Sound=e):"undefined"!==typeof global&&(global.HowlerGlobal=b,global.Howler=c,global.Howl=d,global.Sound=e)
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
if("number"===typeof b)this._pos=[b,c,d],this.ctx.listener.setPosition(this._pos[0],
this._pos[1],this._pos[2]);
else return this._pos;
return this
};
HowlerGlobal.prototype.orientation=function(b,c,d,e,g,n){
if(!this.ctx||!this.ctx.listener)return this;
var m=this._orientation;
c="number"!==typeof c?m[1]:c;
d="number"!==typeof d?m[2]:d;
e="number"!==typeof e?m[3]:e;
g="number"!==typeof g?m[4]:g;
n="number"!==typeof n?m[5]:n;
if("number"===typeof b)this._orientation=[b,c,d,e,g,n],this.ctx.listener.setOrientation(b,c,d,e,g,n);
else return m;
return this
};
var b=Howl.prototype.init;
Howl.prototype.init=
function(c){
this._orientation=c.orientation||[1,0,0];
this._stereo=c.stereo||null;
this._pos=c.pos||null;
this._pannerAttr={
coneInnerAngle:"undefined"!==typeof c.coneInnerAngle?c.coneInnerAngle:360,coneOuterAngle:"undefined"!==typeof c.coneOuterAngle?c.coneOuterAngle:360,coneOuterGain:"undefined"!==typeof c.coneOuterGain?c.coneOuterGain:0,distanceModel:"undefined"!==typeof c.distanceModel?c.distanceModel:"inverse",maxDistance:"undefined"!==typeof c.maxDistance?c.maxDistance:1E4,panningModel:"undefined"!==
typeof c.panningModel?c.panningModel:"HRTF",refDistance:"undefined"!==typeof c.refDistance?c.refDistance:1,rolloffFactor:"undefined"!==typeof c.rolloffFactor?c.rolloffFactor:1
};
this._onstereo=c.onstereo?[{
fn:c.onstereo
}]:[];
this._onpos=c.onpos?[{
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
d.stereo(b,
c)
}
}),d;
var q="undefined"===typeof Howler.ctx.createStereoPanner?"spatial":"stereo";
if("undefined"===typeof c)if("number"===typeof b)d._stereo=b,d._pos=[b,0,0];
else return d._stereo;
for(var g=d._getSoundIds(c),n=0;
n<g.length;
n++){
var m=d._soundById(g[n]);
if(m)if("number"===typeof b)m._stereo=b,m._pos=[b,0,0],m._node&&(m._pannerAttr.panningModel="equalpower",(!m._panner||!m._panner.pan)&&e(m,q),"spatial"===q?m._panner.setPosition(b,0,0):m._panner.pan.value=b),d._emit("stereo",m._id);
else return m._stereo
}return d
};

Howl.prototype.pos=function(b,c,d,q){
var g=this;
if(!g._webAudio)return g;
if("loaded"!==g._state)return g._queue.push({
event:"pos",action:function(){
g.pos(b,c,d,q)
}
}),g;
c="number"!==typeof c?0:c;
d="number"!==typeof d?-0.5:d;
if("undefined"===typeof q)if("number"===typeof b)g._pos=[b,c,d];
else return g._pos;
for(var n=g._getSoundIds(q),m=0;
m<n.length;
m++){
var r=g._soundById(n[m]);
if(r)if("number"===typeof b)r._pos=[b,c,d],r._node&&((!r._panner||r._panner.pan)&&e(r,"spatial"),r._panner.setPosition(b,c,
d)),g._emit("pos",r._id);
else return r._pos
}return g
};
Howl.prototype.orientation=function(b,c,d,q){
var g=this;
if(!g._webAudio)return g;
if("loaded"!==g._state)return g._queue.push({
event:"orientation",action:function(){
g.orientation(b,c,d,q)
}
}),g;
c="number"!==typeof c?g._orientation[1]:c;
d="number"!==typeof d?g._orientation[2]:d;
if("undefined"===typeof q)if("number"===typeof b)g._orientation=[b,c,d];
else return g._orientation;
for(var n=g._getSoundIds(q),m=0;
m<n.length;
m++){
var r=g._soundById(n[m]);

if(r)if("number"===typeof b)r._orientation=[b,c,d],r._node&&(r._panner||(r._pos||(r._pos=g._pos||[0,0,-0.5]),e(r,"spatial")),r._panner.setOrientation(b,c,d)),g._emit("orientation",r._id);
else return r._orientation
}return g
};
Howl.prototype.pannerAttr=function(){
var b=arguments,c,d;
if(!this._webAudio)return this;
if(0===b.length)return this._pannerAttr;
if(1===b.length)if("object"===typeof b[0])c=b[0],"undefined"===typeof d&&(this._pannerAttr={
coneInnerAngle:"undefined"!==typeof c.coneInnerAngle?c.coneInnerAngle:
this._coneInnerAngle,coneOuterAngle:"undefined"!==typeof c.coneOuterAngle?c.coneOuterAngle:this._coneOuterAngle,coneOuterGain:"undefined"!==typeof c.coneOuterGain?c.coneOuterGain:this._coneOuterGain,distanceModel:"undefined"!==typeof c.distanceModel?c.distanceModel:this._distanceModel,maxDistance:"undefined"!==typeof c.maxDistance?c.maxDistance:this._maxDistance,panningModel:"undefined"!==typeof c.panningModel?c.panningModel:this._panningModel,refDistance:"undefined"!==typeof c.refDistance?c.refDistance:
this._refDistance,rolloffFactor:"undefined"!==typeof c.rolloffFactor?c.rolloffFactor:this._rolloffFactor
});
else return(b=this._soundById(parseInt(b[0],10)))?b._pannerAttr:this._pannerAttr;
else 2===b.length&&(c=b[0],d=parseInt(b[1],10));
d=this._getSoundIds(d);
for(var q=0;
q<d.length;
q++)if(b=this._soundById(d[q])){
var g=b._pannerAttr,g={
coneInnerAngle:"undefined"!==typeof c.coneInnerAngle?c.coneInnerAngle:g.coneInnerAngle,coneOuterAngle:"undefined"!==typeof c.coneOuterAngle?c.coneOuterAngle:g.coneOuterAngle,
coneOuterGain:"undefined"!==typeof c.coneOuterGain?c.coneOuterGain:g.coneOuterGain,distanceModel:"undefined"!==typeof c.distanceModel?c.distanceModel:g.distanceModel,maxDistance:"undefined"!==typeof c.maxDistance?c.maxDistance:g.maxDistance,panningModel:"undefined"!==typeof c.panningModel?c.panningModel:g.panningModel,refDistance:"undefined"!==typeof c.refDistance?c.refDistance:g.refDistance,rolloffFactor:"undefined"!==typeof c.rolloffFactor?c.rolloffFactor:g.rolloffFactor
},n=b._panner;
n?(n.coneInnerAngle=
g.coneInnerAngle,n.coneOuterAngle=g.coneOuterAngle,n.coneOuterGain=g.coneOuterGain,n.distanceModel=g.distanceModel,n.maxDistance=g.maxDistance,n.panningModel=g.panningModel,n.refDistance=g.refDistance,n.rolloffFactor=g.rolloffFactor):(b._pos||(b._pos=this._pos||[0,0,-0.5]),e(b,"spatial"))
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
this._stereo?
b.stereo(this._stereo):this._pos&&b.pos(this._pos[0],this._pos[1],this._pos[2],this._id)
};
var d=Sound.prototype.reset;
Sound.prototype.reset=function(){
var b=this._parent;
this._orientation=b._orientation;
this._pos=b._pos;
this._pannerAttr=b._pannerAttr;
return d.call(this)
};
var e=function(b,c){
"spatial"===(c||"spatial")?(b._panner=Howler.ctx.createPanner(),b._panner.coneInnerAngle=b._pannerAttr.coneInnerAngle,b._panner.coneOuterAngle=b._pannerAttr.coneOuterAngle,b._panner.coneOuterGain=b._pannerAttr.coneOuterGain,
b._panner.distanceModel=b._pannerAttr.distanceModel,b._panner.maxDistance=b._pannerAttr.maxDistance,b._panner.panningModel=b._pannerAttr.panningModel,b._panner.refDistance=b._pannerAttr.refDistance,b._panner.rolloffFactor=b._pannerAttr.rolloffFactor,b._panner.setPosition(b._pos[0],b._pos[1],b._pos[2]),b._panner.setOrientation(b._orientation[0],b._orientation[1],b._orientation[2])):(b._panner=Howler.ctx.createStereoPanner(),b._panner.pan.value=b._stereo);
b._panner.connect(b._node);
b._paused||b._parent.pause(b._id,
!0).play(b._id)
}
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
var l=ig.$new("canvas");
l.width=b.width;
l.height=b.height;
var p=l.getContext("2d");
ig.System.SCALE.CRISP(l,p);
var v=ig.getVendorAttribute(p,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(p,"getImageDataHD");
var z=b.width/v,D=b.height/v;
l.width=Math.ceil(z);
l.height=Math.ceil(D);
p.drawImage(b,0,0,z,D);
return 1===v?p.getImageData(c,d,e,f):p.getImageDataHD(c,d,e,f)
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
var l=d.requires[f];
ig.modules[l]?ig.modules[l].loaded||(e=!1):(e=!1,ig._loadScript(l,d.name))
}e&&d.body&&(ig._loadQueue.splice(c,1),d.loaded=!0,d.body(),b=!0,c--)
}if(b)ig._execModules();
else if(!ig.baked&&0==ig._waitForOnload&&0!=ig._loadQueue.length){
b=[];
for(c=0;
c<ig._loadQueue.length;
c++){
e=[];
l=ig._loadQueue[c].requires;
for(f=0;
f<l.length;
f++)d=ig.modules[l[f]],(!d||!d.loaded)&&e.push(l[f]);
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
var l=c++;
d[l]=!0;
var m=function(){
d[l]&&(b.requestAnimationFrame(m,f),e())
};
b.requestAnimationFrame(m,f);
return l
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
})?/\bparent\b/:/.*/,l=0;
b.ig.Class=function(){

};
var p=function(b){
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

var m=new this;
e=!1;
for(var r in c)m[r]="function"==typeof c[r]&&"function"==typeof n[r]&&f.test(c[r])?function(b,c){
return function(){
var d=this.parent;
this.parent=n[b];
var e=c.apply(this,arguments);
this.parent=d;
return e
}
}(r,c[r]):c[r];
d.prototype=m;
d.prototype.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=p;
d.classId=m.classId=++l;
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
for(var l=f.getContext("2d"),p=l.getImageData(0,0,d,e),q=0;
q<e;
q++)for(var g=0;
g<d;
g++){
var n=4*(Math.floor(q/b)*this.width+Math.floor(g/b)),m=4*(q*d+g);
p.data[m]=c.data[n];
p.data[m+1]=c.data[n+1];
p.data[m+2]=c.data[n+2];
p.data[m+3]=c.data[n+3]
}l.putImageData(p,0,0);
this.data=f
},draw:function(b,c,d,e,f,l){
if(this.loaded){
var p=ig.system.scale;
f=(f?f:this.width)*p;
l=(l?l:this.height)*p;
ig.system.context.drawImage(this.data,
d?d*p:0,e?e*p:0,f,l,ig.system.getDrawPos(b),ig.system.getDrawPos(c),f,l);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,e,f,l,p){
f=f?f:e;
if(this.loaded&&!(e>this.width||f>this.height)){
var q=ig.system.scale,g=Math.floor(e*q),n=Math.floor(f*q),m=l?-1:1,r=p?-1:1;
if(l||p)ig.system.context.save(),ig.system.context.scale(m,r);
ig.system.context.drawImage(this.data,Math.floor(d*e)%this.width*q,Math.floor(d*e/this.width)*f*q,g,n,ig.system.getDrawPos(b)*m-(l?g:0),ig.system.getDrawPos(c)*r-(p?n:0),g,n);
(l||
p)&&ig.system.context.restore();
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
for(var f=this.height+this.lineSpacing,l=0;
l<b.length;
l++)this.draw(b[l],c,d+l*f,e)
}else{
if(e==ig.Font.ALIGN.RIGHT||e==ig.Font.ALIGN.CENTER)l=this._widthForLine(b),c-=e==ig.Font.ALIGN.CENTER?l/2:l;
1!==this.alpha&&(ig.system.context.globalAlpha=this.alpha);
for(l=0;
l<b.length;
l++)e=b.charCodeAt(l),
c+=this._drawChar(e-this.firstChar,c,d);
1!==this.alpha&&(ig.system.context.globalAlpha=1);
ig.Image.drawCount+=b.length
}
},_drawChar:function(b,c,d){
if(!this.loaded||0>b||b>=this.indices.length)return 0;
var e=ig.system.scale,f=this.widthMap[b]*e,l=(this.height-2)*e;
ig.system.context.drawImage(this.data,this.indices[b]*e,0,f,l,ig.system.getDrawPos(c),ig.system.getDrawPos(d),f,l);
return this.widthMap[b]+this.letterSpacing
},_loadMetrics:function(b){
this.height=b.height-1;
this.widthMap=[];
this.indices=
[];
for(var c=ig.getImagePixels(b,0,b.height-1,b.width,1),d=0,e=0,f=0;
f<b.width;
f++){
var l=4*f+3;
127<c.data[l]?e++:128>c.data[l]&&e&&(this.widthMap.push(e),this.indices.push(f-e),d++,e=0)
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
}var l=new Audio(e);
d&&(l.addEventListener("canplaythrough",function q(c){
l.removeEventListener("canplaythrough",q,!1);
d(b,!0,c)
},!1),l.addEventListener("error",function(c){
d(b,!1,c)
},!1));
l.preload="auto";
l.load();
this.clips[b]=[l];
if(c)for(c=1;
c<ig.Sound.channels;
c++)f=new Audio(e),f.load(),this.clips[b].push(f);
return l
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
parseInt(ig.system.canvas.offsetWidth)||ig.system.realWidth;
ig.ua.mobile&&(c=ig.system.realWidth);
var c=ig.system.scale*(c/ig.system.realWidth),d={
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
if(!("INPUT"==c||"TEXTAREA"==
c))if(c="keydown"==b.type?b.keyCode:2==b.button?ig.KEY.MOUSE2:ig.KEY.MOUSE1,("touchstart"==b.type||"mousedown"==b.type)&&this.mousemove(b),c=this.bindings[c])this.actions[c]=!0,this.locks[c]||(this.presses[c]=!0,this.locks[c]=!0),b.stopPropagation(),b.preventDefault()
},keyup:function(b){
var c=b.target.tagName;
if(!("INPUT"==c||"TEXTAREA"==c))if(c=this.bindings["keyup"==b.type?b.keyCode:2==b.button?ig.KEY.MOUSE2:ig.KEY.MOUSE1])this.delayedKeyup[c]=!0,b.stopPropagation(),b.preventDefault()
},devicemotion:function(b){
this.accel=
b.accelerationIncludingGravity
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
this.delayedKeyup[this.bindings[b]]=!0;
this.bindings[b]=
null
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
},touchEnd:function(b,
c){
this.delayedKeyup[c]=!0;
b.stopPropagation();
b.preventDefault();
return!1
}
})
});
ig.baked=!0;
ig.module("impact.impact").requires("dom.ready","impact.loader","impact.system","impact.input","impact.sound").defines(function(){
ig.main=function(b,c,d,e,f,l,p){
ig.system=new ig.System(b,d,e,f,l||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
(new (p||ig.Loader)(c,ig.resources)).load()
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
for(var l in this.tiledef)l|0>this.lastSlope&&(this.lastSlope=l|0)
},trace:function(b,c,f,l,p,q){
var g={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},n=Math.ceil(Math.max(Math.abs(f),Math.abs(l))/this.tilesize);
if(1<n)for(var m=f/n,r=l/n,s=0;
s<n&&(m||r)&&!(this._traceStep(g,
b,c,m,r,p,q,f,l,s),b=g.pos.x,c=g.pos.y,g.collision.x&&(f=m=0),g.collision.y&&(l=r=0),g.collision.slope);
s++);
else this._traceStep(g,b,c,f,l,p,q,f,l,0);
return g
},_traceStep:function(b,c,f,l,p,q,g,n,m,r){
b.pos.x+=l;
b.pos.y+=p;
var s=0;
if(l){
var t=0<l?q:0,v=0>l?this.tilesize:0,s=Math.max(Math.floor(f/this.tilesize),0),z=Math.min(Math.ceil((f+g)/this.tilesize),this.height);
l=Math.floor((b.pos.x+t)/this.tilesize);
var D=Math.floor((c+t)/this.tilesize);
if(0<r||l==D||0>D||D>=this.width)D=-1;
if(0<=l&&l<this.width)for(var C=
s;
C<z&&!(-1!=D&&(s=this.data[C][D],1<s&&s<=this.lastSlope&&this._checkTileDef(b,s,c,f,n,m,q,g,D,C)));
C++)if(s=this.data[C][l],1==s||s>this.lastSlope||1<s&&this._checkTileDef(b,s,c,f,n,m,q,g,l,C)){
if(1<s&&s<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=s;
c=b.pos.x=l*this.tilesize-t+v;
n=0;
break
}
}if(p){
t=0<p?g:0;
p=0>p?this.tilesize:0;
s=Math.max(Math.floor(b.pos.x/this.tilesize),0);
v=Math.min(Math.ceil((b.pos.x+q)/this.tilesize),this.width);
C=Math.floor((b.pos.y+t)/this.tilesize);

z=Math.floor((f+t)/this.tilesize);
if(0<r||C==z||0>z||z>=this.height)z=-1;
if(0<=C&&C<this.height)for(l=s;
l<v&&!(-1!=z&&(s=this.data[z][l],1<s&&s<=this.lastSlope&&this._checkTileDef(b,s,c,f,n,m,q,g,l,z)));
l++)if(s=this.data[C][l],1==s||s>this.lastSlope||1<s&&this._checkTileDef(b,s,c,f,n,m,q,g,l,C)){
if(1<s&&s<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=s;
b.pos.y=C*this.tilesize-t+p;
break
}
}
},_checkTileDef:function(b,c,f,l,p,q,g,n,m,r){
var s=this.tiledef[c];
if(!s)return!1;
c=(s[2]-
s[0])*this.tilesize;
var t=(s[3]-s[1])*this.tilesize,v=s[4];
g=f+p+(0>t?g:0)-(m+s[0])*this.tilesize;
n=l+q+(0<c?n:0)-(r+s[1])*this.tilesize;
if(0<c*n-t*g){
if(0>p*-t+q*c)return v;
m=Math.sqrt(c*c+t*t);
r=t/m;
m=-c/m;
var z=g*r+n*m,s=r*z,z=m*z;
if(s*s+z*z>=p*p+q*q)return v||0.5>c*(n-q)-t*(g-p);
b.pos.x=f+p-s;
b.pos.y=l+q-z;
b.collision.slope={
x:c,y:t,nx:r,ny:m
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
trace:function(b,c,f,l){
return{
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b+f,y:c+l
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
for(var l=0;
l<d;
l++)this.preRenderedChunks[f][l]=this.preRenderChunk(l,f,l==d-1?b-l*this.chunkSize:this.chunkSize,f==e-1?
c-f*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,c,d,e){
var f=d/this.tilesize/ig.system.scale+1,l=e/this.tilesize/ig.system.scale+1,p=b*this.chunkSize/ig.system.scale%this.tilesize,q=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var g=ig.$new("canvas");
g.width=d;
g.height=e;
g.retinaResolutionEnabled=!1;
e=g.getContext("2d");
ig.System.scaleMode(g,e);
d=ig.system.context;

ig.system.context=e;
for(e=0;
e<f;
e++)for(var n=0;
n<l;
n++)if(e+b<this.width&&n+c<this.height){
var m=this.data[n+c][e+b];
m&&this.tiles.drawTile(e*this.tilesize-p,n*this.tilesize-q,m-1,this.tilesize)
}ig.system.context=d;
return g
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
if(this.repeat)var d=
this.width*this.tilesize*ig.system.scale,b=(b%d+d)%d,d=this.height*this.tilesize*ig.system.scale,c=(c%d+d)%d;
var d=Math.max(Math.floor(b/this.chunkSize),0),e=Math.max(Math.floor(c/this.chunkSize),0),f=Math.ceil((b+ig.system.realWidth)/this.chunkSize),l=Math.ceil((c+ig.system.realHeight)/this.chunkSize),p=this.preRenderedChunks[0].length,q=this.preRenderedChunks.length;
this.repeat||(f=Math.min(f,p),l=Math.min(l,q));
for(var g=0;
e<l;
e++){
for(var n=0,m=d;
m<f;
m++){
var r=this.preRenderedChunks[e%q][m%p],
s=-b+m*this.chunkSize-n,t=-c+e*this.chunkSize-g;
ig.system.context.drawImage(r,s,t);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle="#f0f",ig.system.context.strokeRect(s,t,this.chunkSize,this.chunkSize));
this.repeat&&r.width<this.chunkSize&&s+r.width<ig.system.realWidth&&(n+=this.chunkSize-r.width,f++)
}this.repeat&&r.height<this.chunkSize&&t+r.height<ig.system.realHeight&&(g+=this.chunkSize-r.height,l++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),
e=(this.scroll.y/this.tilesize).toInt(),f=this.scroll.x%this.tilesize,l=this.scroll.y%this.tilesize,p=-f-this.tilesize,f=ig.system.width+this.tilesize-f,q=ig.system.height+this.tilesize-l,g=-1,l=-l-this.tilesize;
l<q;
g++,l+=this.tilesize){
var n=g+e;
if(n>=this.height||0>n){
if(!this.repeat)continue;
n=(n%this.height+this.height)%this.height
}for(var m=-1,r=p;
r<f;
m++,r+=this.tilesize){
b=m+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=(b%this.width+this.width)%this.width
}if(b=this.data[n][b])(c=this.anims[b-
1])?c.draw(r,l):this.tiles.drawTile(r,l,b-1,this.tilesize)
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

},f=Math.floor(d.pos.y/this.cellSize),l=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,p=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,q=Math.floor(d.pos.x/this.cellSize);
q<l;
q++)for(var g=f;
g<p;
g++)if(b[q])if(b[q][g]){
for(var n=b[q][g],m=0;
m<n.length;
m++)d.touches(n[m])&&!e[n[m].id]&&(e[n[m].id]=!0,ig.Entity.checkPair(d,n[m]));
n.push(d)
}else b[q][g]=[d];
else b[q]={

},b[q][g]=[d]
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

ig.module("plugins.patches.windowfocus-onMouseDown-patch").defines(function(){
var b=!1;
try{
b=window.self!==window.top,!1===b&&(b=0<window.frames.length)
}catch(c){
b=!0
}ig.Input.inject({
keydown:function(c){
var e=c.target.tagName;
if(!("INPUT"==e||"TEXTAREA"==e))if(e="keydown"==c.type?c.keyCode:2==c.button?ig.KEY.MOUSE2:ig.KEY.MOUSE1,b&&0>e&&window.focus(),("touchstart"==c.type||"mousedown"==c.type)&&this.mousemove(c),e=this.bindings[e])this.actions[e]=!0,this.locks[e]||(this.presses[e]=!0,this.locks[e]=
!0),c.stopPropagation(),c.preventDefault()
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
},attr:function(b,
c,d){
if("undefined"===typeof d)return this.JQUERYAVAILABLE?b.attr(c):b.getAttribute(c);
this.JQUERYAVAILABLE?b.attr(c,d):b.setAttribute(c,d)
},show:function(b){
this.JQUERYAVAILABLE?(b.show(),b.css("visibility","visible")):b&&(b.style?b.style.visibility="visible":b[0]&&(b[0].style.visibility="visible"))
},hide:function(b){
this.JQUERYAVAILABLE?(b.hide(),b.css("visibility","hidden")):b&&(b.style?b.style.visibility="hidden":b[0]&&(b[0].style.visibility="hidden"))
},getQueryVariable:function(b){
for(var c=
window.location.search.substring(1).split("&"),d=0;
d<c.length;
d++){
var e=c[d].split("=");
if(decodeURIComponent(e[0])==b)return decodeURIComponent(e[1])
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
},
forcedDeviceRotation:function(){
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
Vector2=ig.Class.extend({
x:null,y:null,valType:"number",init:function(b,c){
typeof b===this.valType&&typeof c===this.valType&&(this.x=b,this.y=c)
},row:function(b){
typeof b===this.valType&&(this.y=b);
return this.y
},col:function(b){
typeof b===this.valType&&(this.x=b);
return this.x
},magnitude:function(){
return Math.sqrt(this.x*this.x+this.y*this.y)
},unitVector:function(){
var b=this.magnitude();
if(0<b)return new Vector2(this.x/b,this.y/b);
throw"Divide by 0 error in unitVector function of vector:"+
this;

},add:function(b){
return new Vector2(this.x+b.x,this.y+b.y)
},subtract:function(b){
return new Vector2(this.x-b.x,this.y-b.y)
},dotProduct:function(b){
return this.x*b.x+this.y*b.y
},multiplyByScalar:function(b){
return new Vector2(b*this.x,b*this.y)
}
})
});
ig.baked=!0;

ig.module("plugins.handlers.size-handler").requires("plugins.data.vector").defines(function(){
ig.SizeHandler=ig.Class.extend({
portraitMode:!0,desktop:{
actualSize:new Vector2(window.innerWidth,window.innerHeight),actualResolution:new Vector2(960,540)
},mobile:{
actualSize:new Vector2(window.innerWidth,window.innerHeight),actualResolution:new Vector2(540,960)
},windowSize:new Vector2(window.innerWidth,window.innerHeight),scaleRatioMultiplier:new Vector2(1,1),sizeRatio:new Vector2(1,1),scale:1,domHandler:null,
dynamicClickableEntityDivs:{

},coreDivsToResize:["#canvas","#play","#orientate"],adsToResize:{
MobileAdInGamePreroll:{
"box-width":_SETTINGS.Ad.Mobile.Preroll.Width+2,"box-height":_SETTINGS.Ad.Mobile.Preroll.Height+20
},MobileAdInGameEnd:{
"box-width":_SETTINGS.Ad.Mobile.End.Width+2,"box-height":_SETTINGS.Ad.Mobile.End.Height+20
},MobileAdInGamePreroll2:{
"box-width":_SETTINGS.Ad.Mobile.Preroll.Width+2,"box-height":_SETTINGS.Ad.Mobile.Preroll.Height+20
},MobileAdInGameEnd2:{
"box-width":_SETTINGS.Ad.Mobile.End.Width+
2,"box-height":_SETTINGS.Ad.Mobile.End.Height+20
},MobileAdInGamePreroll3:{
"box-width":_SETTINGS.Ad.Mobile.Preroll.Width+2,"box-height":_SETTINGS.Ad.Mobile.Preroll.Height+20
},MobileAdInGameEnd3:{
"box-width":_SETTINGS.Ad.Mobile.End.Width+2,"box-height":_SETTINGS.Ad.Mobile.End.Height+20
}
},init:function(b){
this.domHandler=b;
if("undefined"===typeof b)throw"undefined Dom Handler for Size Handler";
this.sizeCalcs();
this.eventListenerSetup();
this.samsungFix()
},sizeCalcs:function(){
this.windowSize=new Vector2(window.innerWidth,
window.innerHeight);
if(ig.ua.mobile){
this.mobile.actualSize=new Vector2(window.innerWidth,window.innerHeight);
var b=new Vector2(this.mobile.actualResolution.x,this.mobile.actualResolution.y);
this.scaleRatioMultiplier=new Vector2(this.mobile.actualSize.x/b.x,this.mobile.actualSize.y/b.y);
var c=Math.min(this.scaleRatioMultiplier.x,this.scaleRatioMultiplier.y);
this.mobile.actualSize.x=b.x*this.scaleRatioMultiplier.x;
this.mobile.actualSize.y=b.y*this.scaleRatioMultiplier.y
}else this.desktop.actualSize=
new Vector2(window.innerWidth,window.innerHeight),b=new Vector2(this.desktop.actualResolution.x,this.desktop.actualResolution.y),this.scaleRatioMultiplier=new Vector2(this.desktop.actualSize.x/b.x,this.desktop.actualSize.y/b.y),c=Math.min(this.scaleRatioMultiplier.x,this.scaleRatioMultiplier.y),this.desktop.actualSize.x=b.x*c,this.desktop.actualSize.y=b.y*c;
this.sizeRatio.x=window.innerWidth/this.mobile.actualResolution.x;
this.sizeRatio.y=window.innerHeight/this.mobile.actualResolution.y
},resizeLayers:function(){
for(var b=
0;
b<this.coreDivsToResize.length;
b++){
var c=ig.domHandler.getElementById(this.coreDivsToResize[b]);
ig.ua.mobile?ig.domHandler.resize(c,Math.floor(ig.sizeHandler.mobile.actualSize.x),Math.floor(ig.sizeHandler.mobile.actualSize.y)):ig.domHandler.resizeOffsetLeft(c,Math.floor(ig.sizeHandler.desktop.actualSize.x),Math.floor(ig.sizeHandler.desktop.actualSize.y),Math.floor(ig.sizeHandler.windowSize.x/2-ig.sizeHandler.desktop.actualSize.x/2))
}for(var d in this.adsToResize){
var b=ig.domHandler.getElementById("#"+
d),c=ig.domHandler.getElementById("#"+d+"-Box"),e=(window.innerWidth-this.adsToResize[d]["box-width"])/2+"px",f=(window.innerHeight-this.adsToResize[d]["box-height"])/2+"px";
b&&ig.domHandler.css(b,{
width:window.innerWidth,height:window.innerHeight
});
c&&ig.domHandler.css(c,{
left:e,top:f
})
}for(d in this.dynamicClickableEntityDivs){
c=Math.min(ig.sizeHandler.scaleRatioMultiplier.x,ig.sizeHandler.scaleRatioMultiplier.y);
b=ig.domHandler.getElementById("#"+d);
if(ig.ua.mobile)var l=this.dynamicClickableEntityDivs[d].entity_pos_x,
p=this.dynamicClickableEntityDivs[d].entity_pos_y,f=this.dynamicClickableEntityDivs[d].width,e=this.dynamicClickableEntityDivs[d].height,q=Math.floor(l*this.scaleRatioMultiplier.x)+"px",p=Math.floor(p*this.scaleRatioMultiplier.y)+"px",f=Math.floor(f*this.scaleRatioMultiplier.x)+"px",c=Math.floor(e*this.scaleRatioMultiplier.y)+"px";
else var e=ig.domHandler.getElementById("#canvas"),e=ig.domHandler.getOffsets(e),q=e.left,g=e.top,l=this.dynamicClickableEntityDivs[d].entity_pos_x,p=this.dynamicClickableEntityDivs[d].entity_pos_y,
f=this.dynamicClickableEntityDivs[d].width,e=this.dynamicClickableEntityDivs[d].height,q=Math.floor(q+l*c)+"px",p=Math.floor(g+p*c)+"px",f=Math.floor(f*c)+"px",c=Math.floor(e*c)+"px";
ig.domHandler.css(b,{
"float":"left",position:"absolute",left:q,top:p,width:f,height:c,"z-index":3
})
}
},resize:function(){
this.sizeCalcs();
this.resizeLayers()
},reorient:function(){
console.log("changing orientation ...");
if(ig.ua.mobile){
var b=this.portraitMode?window.innerHeight<window.innerWidth:window.innerHeight>window.innerWidth,
c=this.domHandler.getElementById("#orientate"),d=this.domHandler.getElementById("#game");
b?(this.domHandler.show(c),this.domHandler.hide(d),console.log("portrait"+window.innerWidth+","+window.innerHeight)):(this.domHandler.show(d),this.domHandler.hide(c),console.log("landscape"+window.innerWidth+","+window.innerHeight))
}ig.ua.mobile?(this.resize(),this.resizeAds()):this.resize()
},resizeAds:function(){
for(var b in this.adsToResize){
var c=ig.domHandler.getElementById("#"+b),d=ig.domHandler.getElementById("#"+
b+"-Box"),e=(window.innerWidth-this.adsToResize[b]["box-width"])/2+"px",f=(window.innerHeight-this.adsToResize[b]["box-height"])/2+"px";
c&&ig.domHandler.css(c,{
width:window.innerWidth,height:window.innerHeight
});
d&&ig.domHandler.css(d,{
left:e,top:f
})
}
},samsungFix:function(){
ig.ua.android&&!(4.2>parseFloat(navigator.userAgent.slice(navigator.userAgent.indexOf("Android")+8,navigator.userAgent.indexOf("Android")+11)))&&(!(0>navigator.userAgent.indexOf("GT"))&&!(0<navigator.userAgent.indexOf("Chrome"))&&
!(0<navigator.userAgent.indexOf("Firefox")))&&(document.addEventListener("touchstart",function(b){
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
null==this.orientationInterval&&(this.orientationInterval=
window.setInterval(this.orientationHandler.bind(this),100));
null==this.orientationTimeout&&(this.orientationTimeout=window.setTimeout(function(){
this.clearAllIntervals()
}.bind(this),2E3))
},clearAllIntervals:function(){
window.clearInterval(this.orientationInterval);
this.orientationInterval=null;
window.clearTimeout(this.orientationTimeout);
this.orientationTimeout=null
},eventListenerSetup:function(){
ig.ua.iOS?(window.addEventListener("orientationchange",this.orientationDelayHandler.bind(this)),window.addEventListener("resize",
this.orientationDelayHandler.bind(this))):(window.addEventListener("orientationchange",this.orientationHandler.bind(this)),window.addEventListener("resize",this.orientationHandler.bind(this)));
document.ontouchmove=function(b){
window.scrollTo(0,1);
b.preventDefault()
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
this.stayMuteFlag||("object"===typeof b?b.play():"string"===typeof b&&this.soundList[b].play())
},stop:function(b){
this.parent(b);
"object"===typeof b?
b.stop():"string"===typeof b&&this.soundList[b].stop()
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

},jukeboxPlayer:null,pausePosition:0,premuteVolume:0,minVolume:0.0010,init:function(b,c){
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
this.webaudio.gainNode=this.webaudio.context.createGain();
this.webaudio.gainNode.connect(this.webaudio.context.destination);
this.webaudio.gainNode.gain.value=this._volume;
this.webaudio.buffer=null;
var c="start",d="stop",e=this.webaudio.context.createBufferSource();
"function"!==typeof e.start&&(c="noteOn");

this.webaudio.compatibility.start=c;
"function"!==typeof e.stop&&(d="noteOff");
this.webaudio.compatibility.stop=d;
for(var f in b){
this.soundList[f]=f;
var d=b[f].path,c=d+"."+ig.Sound.FORMAT.MP3.ext,l=d+"."+ig.Sound.FORMAT.OGG.ext;
ig.ua.mobile?ig.ua.iOS&&(l=c):(d=navigator.userAgent.toLowerCase(),-1!=d.indexOf("safari")&&-1>=d.indexOf("chrome")&&(l=c),d.indexOf("win64")&&(l=c));
var p=new XMLHttpRequest;
p.open("GET",l,!0);
p.responseType="arraybuffer";
p.onload=function(){
this.webaudio.context.decodeAudioData(p.response,
function(b){
this.webaudio.buffer=b;
this.webaudio.source_loop={

};
this.bgmPlaying?this.play(null,!0):this.stop()
}.bind(this),function(){
console.log('Error decoding audio "'+l+'".')
})
}.bind(this);
p.send();
if(4==p.readyState&&"undefined"!==typeof Audio){
this.useHTML5Audio=!0;
try{
new Audio
}catch(q){
this.useHTML5Audio=!1
}this.useHTML5Audio&&(console.log("Using HTML5 Audio"),this.webaudio=null,this.audio=new Audio,this.isSupported=!0,this.initHTML5Audio(b))
}break
}
},initIOSWebAudioUnlock:function(){
if(this.webaudio){
webaudio=
this.webaudio;
var b=function(){
var c=webaudio.context,d=c.createBuffer(1,1,22050),e=c.createBufferSource();
e.buffer=d;
e.connect(c.destination);
"undefined"===typeof e.start?e.noteOn(0):e.start(0);
setTimeout(function(){
(e.playbackState===e.PLAYING_STATE||e.playbackState===e.FINISHED_STATE)&&window.removeEventListener("touchend",b,!1)
}.bind(this),0)
};
window.addEventListener("touchend",b,!1)
}
},initHTML5Audio:function(b){
if(this.useHTML5Audio&&this.audio){
var c=this.audio;
this.codecs={

};
this.codecs={
mp3:!!c.canPlayType("audio/mpeg;
").replace(/^no$/,
""),opus:!!c.canPlayType('audio/ogg;
 codecs="opus"').replace(/^no$/,""),ogg:!!c.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),wav:!!c.canPlayType('audio/wav;
 codecs="1"').replace(/^no$/,""),aac:!!c.canPlayType("audio/aac;
").replace(/^no$/,""),m4a:!!(c.canPlayType("audio/x-m4a;
")||c.canPlayType("audio/m4a;
")||c.canPlayType("audio/aac;
")).replace(/^no$/,""),mp4:!!(c.canPlayType("audio/x-mp4;
")||c.canPlayType("audio/mp4;
")||c.canPlayType("audio/aac;
")).replace(/^no$/,""),weba:!!c.canPlayType('audio/webm;
 codecs="vorbis"').replace(/^no$/,
"")
};
this.is={
ff:Boolean(null!=window.mozInnerScreenX&&/firefox/.test(navigator.userAgent.toLowerCase())),ie:Boolean(document.all&&!window.opera),opera:Boolean(window.opera),chrome:Boolean(window.chrome),safari:Boolean(!window.chrome&&/safari/.test(navigator.userAgent.toLowerCase())&&window.getComputedStyle&&!window.globalStorage&&!window.opera)
};
this.playDelay=-60;
this.stopDelay=30;
this.is.chrome&&(this.playDelay=-25);
this.is.chrome&&(this.stopDelay=25);
this.is.ff&&(this.playDelay=-25);
this.is.ff&&
(this.stopDelay=85);
this.is.opera&&(this.playDelay=5);
this.is.opera&&(this.stopDelay=0);
for(var d in b){
this.soundList[d]=d;
var e=b[d].path,c=e+"."+ig.Sound.FORMAT.OGG.ext,e=e+"."+ig.Sound.FORMAT.MP3.ext,f=null;
this.codecs[ig.Sound.FORMAT.OGG.ext.toLowerCase()]?f=c:this.codecs[ig.Sound.FORMAT.MP3.ext.toLowerCase()]&&(f=e);
if(f){
ig.ua.mobile?ig.ua.iOS&&(f=e):(b=navigator.userAgent.toLowerCase(),-1!=b.indexOf("safari")&&-1>=b.indexOf("chrome")&&(f=e));
this.audio.addEventListener("error",function(){
this.audio.error&&
4===this.audio.error.code&&(this.isSupported=!1)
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
var l=function(){
this._duration=this.audio.duration;
this._loaded||(this._loaded=!0);
this.bgmPlaying?this.play(null,!0):this.stop();
this.audio.removeEventListener("canplaythrough",
l,!1)
}.bind(this);
this.audio.addEventListener("canplaythrough",l,!1);
this.audio.load();
break
}
}
}
},play:function(b,c){
if(this.isSupported)if(this.bgmPlaying=!0,this.webaudio){
if(!c&&this.reinitOnPlay&&this.webaudio.source_loop.buffer==this.webaudio.buffer){
if(this.webaudio.source_loop._playing&&(this.webaudio.source_loop[this.webaudio.compatibility.stop](0),this.webaudio.source_loop._playing=!1,this.pausedTime+=this.webaudio.context.currentTime-this.webaudio.source_loop._startTime,this.pausedTime%=
this.webaudio.source_loop.buffer.duration,this.webaudio.source_loop._startTime=0,"noteOn"===this.webaudio.compatibility.start))this.webaudio.source_once[this.webaudio.compatibility.stop](0);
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
}catch(l){

}
}if(this.webaudio.buffer){
if(!this.muteFlag&&(this.bgmPlaying=!0,!this.webaudio.source_loop._playing)){
this.webaudio.source_loop=this.webaudio.context.createBufferSource();
this.webaudio.source_loop.buffer=this.webaudio.buffer;
this.webaudio.source_loop.loop=!0;
this.webaudio.source_loop.connect(this.webaudio.gainNode);

if(null==b||isNaN(b))b=0,this.pausedTime&&(b=this.pausedTime);
this.webaudio.source_loop._startTime=this.webaudio.context.currentTime;
if("noteOn"===this.webaudio.compatibility.start)this.webaudio.source_once=this.webaudio.context.createBufferSource(),this.webaudio.source_once.buffer=this.webaudio.buffer,this.webaudio.source_once.connect(this.webaudio.gainNode),this.webaudio.source_once.noteGrainOn(0,b,this.webaudio.buffer.duration-b),this.webaudio.source_loop[this.webaudio.compatibility.start](this.webaudio.context.currentTime+
(this.webaudio.buffer.duration-b));
else this.webaudio.source_loop[this.webaudio.compatibility.start](0,b);
this.webaudio.source_loop._playing=!0
}
}else this.bgmPlaying=!0
}else if(this.audio){
var p=this.audio;
if(!this.muteFlag)if(this.bgmPlaying=!0,isNaN(b)&&(b=0,this.pausedTime&&(b=this.pausedTime)),d=this._duration-b,this._onEndTimer&&(clearTimeout(this._onEndTimer),this._onEndTimer=null),this._onEndTimer=setTimeout(function(){
this.audio.currentTime=0;
this.audio.pause();
this.pausedTime=0;
if(this.inactiveAudio){
var b=
this.audio;
this.audio=this.inactiveAudio;
this.inactiveAudio=b
}this.play()
}.bind(this),1E3*d+this.playDelay),4===p.readyState||!p.readyState&&navigator.isCocoonJS)p.readyState=4,p.currentTime=b,p.muted=this.muteFlag||p.muted,p.volume=this._volume,setTimeout(function(){
p.play()
},0);
else{
clearTimeout(this._onEndTimer);
this._onEndTimer=null;
var q=function(){
typeof("function"==this.play)&&(this.play(),p.removeEventListener("canplaythrough",q,!1))
}.bind(this);
p.addEventListener("canplaythrough",q,!1)
}
}
},
stop:function(){
this.bgmPlaying=!1;
if(this.isSupported)if(this.webaudio){
if(this.webaudio.source_loop._playing&&(this.webaudio.source_loop[this.webaudio.compatibility.stop](0),this.webaudio.source_loop._playing=!1,this.pausedTime+=this.webaudio.context.currentTime-this.webaudio.source_loop._startTime,this.pausedTime%=this.webaudio.source_loop.buffer.duration,this.webaudio.source_loop._startTime=0,"noteOn"===this.webaudio.compatibility.start))this.webaudio.source_once[this.webaudio.compatibility.stop](0)
}else if(this.audio){
var b=
this.audio;
4==b.readyState&&(this.pausedTime=b.currentTime,b.currentTime=0,b.pause(),clearTimeout(this._onEndTimer),this._onEndTimer=null)
}
},volume:function(b){
if(isNaN(b)||null==b)return this.getVolume();
this.isSupported&&(this._volume=b,0>this._volume?this._volume=0:1<this._volume&&(this._volume=1),this.webaudio?this.webaudio.gainNode&&(this.webaudio.gainNode.gain.value=this._volume):this.audio&&(this.audio.volume=this._volume,this.inactiveAudio&&(this.inactiveAudio.volume=this._volume)))
},getVolume:function(){
return!this.isSupported?
0:this._volume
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
},bell:{
path:"media/audio/bell"
},click:{
path:"media/audio/click"
},finish:{
path:"media/audio/finish"
},countdown:{
path:"media/audio/countdown"
}
},bgm:{
background:{
path:"media/audio/bgm",startOgg:0,endOgg:21.463,startMp3:0,endMp3:21.463
}
}
})
});

ig.baked=!0;

ig.module("plugins.audio.sound-handler").requires("plugins.audio.impact-music-player","plugins.audio.impact-sound-player","plugins.audio.howler-player","plugins.audio.howler-music-player","plugins.audio.jukebox-player","plugins.audio.webaudio-music-player","plugins.audio.sound-info").defines(function(){
ig.SoundHandler=ig.Class.extend({
bgmPlayer:null,sfxPlayer:null,focusBlurMute:!1,soundInfo:new SoundInfo,init:function(){
console.log("Initiating sound handler");
this.initWindowHandler();
ig.ua.mobile?
(this.initPowerButtonFix(),this.bgmPlayer=new WebaudioMusicPlayer(this.soundInfo.bgm,{
loop:!0
}),this.bgmPlayer.isSupported||(this.bgmPlayer=new JukeboxPlayer(this.soundInfo.bgm,{
loop:!0
}))):(this.bgmPlayer=new WebaudioMusicPlayer(this.soundInfo.bgm,{
loop:!0
}),this.bgmPlayer.isSupported||(this.bgmPlayer=new ImpactMusicPlayer(this.soundInfo.bgm,{
loop:!0
})));
this.sfxPlayer=new HowlerPlayer(this.soundInfo.sfx)
},checkBGM:function(){
return this.bgmPlayer.stayMuteFlag
},checkSFX:function(){
return this.sfxPlayer.stayMuteFlag
},
muteSFX:function(b){
this.sfxPlayer&&this.sfxPlayer.mute(b)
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
this.unmuteSFX(b);
this.unmuteBGM(b)
},forceMuteAll:function(){
this.focusBlurMute||this.muteAll(!1);
this.focusBlurMute=!0
},forceUnMuteAll:function(){
this.focusBlurMute&&(this.unmuteAll(!1),
this.focusBlurMute=!1)
},initWindowHandler:function(){
"true"===ig.domHandler.getQueryVariable("webview")?($(window).focus(function(){
ig.soundHandler&&ig.soundHandler.forceUnMuteAll()
}),$(window).blur(function(){
ig.soundHandler&&ig.soundHandler.forceMuteAll()
})):(window.onfocus=function(){
ig.soundHandler&&ig.soundHandler.forceUnMuteAll()
},window.onblur=function(){
ig.soundHandler&&ig.soundHandler.forceMuteAll()
})
},initPowerButtonFix:function(){
var b=this.getHiddenProp();
b&&(b=b.replace(/[H|h]idden/,
"")+"visibilitychange",document.addEventListener(b,this.visChange));
window.addEventListener("pagehide",function(){
ig.soundHandler&&ig.soundHandler.forceMuteAll()
},!1);
window.addEventListener("pageshow",function(){
ig.soundHandler&&ig.soundHandler.forceUnMuteAll()
},!1)
},getHiddenProp:function(){
var b=["webkit","moz","ms","o"];
if("hidden"in document)return"hidden";
for(var c=0;
c<b.length;
c++)if(b[c]+"Hidden"in document)return b[c]+"Hidden";
return null
},isHidden:function(){
var b=this.getHiddenProp();
return!b?
!1:document[b]
},visChange:function(){
ig.soundHandler.isHidden()?ig.soundHandler&&ig.soundHandler.forceMuteAll():ig.soundHandler&&ig.soundHandler.forceUnMuteAll()
},saveVolume:function(){
this.sfxPlayer&&ig.game.io.storageSet("soundVolume",this.sfxPlayer.getVolume());
this.bgmPlayer&&ig.game.io.storageSet("musicVolume",this.bgmPlayer.getVolume())
},forceLoopBGM:function(){
var b;
if(!this.focusBlurMute&&this.bgmPlayer.bgmPlaying&&this.bgmPlayer){
var c=this.bgmPlayer.jukeboxPlayer;
if(c){
null!=window.mozInnerScreenX&&
/firefox/.test(navigator.userAgent.toLowerCase());
b=Boolean(window.chrome);
!window.chrome&&/safari/.test(navigator.userAgent.toLowerCase());
var d=0.1;
ig.ua.mobile&&(d=0.115,ig.ua.android&&(d=0.45,b&&(d=0.3)));
c.settings.spritemap.music&&(b=c.settings.spritemap.music.end-d,c.getCurrentTime()>=b&&(b=c.settings.spritemap.music.start,ig.ua.android?this.forcelooped||(c.play(b,!0),this.forcelooped=!0,setTimeout(function(){
ig.soundHandler.forcelooped=!1
},d)):c.setCurrentTime(b)))
}else"ImpactMusicPlayer"==
this.bgmPlayer.tagName&&(null!=window.mozInnerScreenX&&/firefox/.test(navigator.userAgent.toLowerCase()),b=Boolean(window.chrome),!window.chrome&&/safari/.test(navigator.userAgent.toLowerCase()),d=0.1,ig.ua.mobile&&(d=0.115,ig.ua.android&&(d=0.45,b&&(d=0.3))),c=0,"mp3"==ig.soundManager.format.ext&&(c=0.05),ig.music.currentTrack&&(b=ig.music.currentTrack.duration-d,ig.music.currentTrack.currentTime>=b&&(ig.ua.android?this.forcelooped||(ig.music.currentTrack.pause(),ig.music.currentTrack.currentTime=
c,ig.music.currentTrack.play(),this.forcelooped=!0,setTimeout(function(){
ig.soundHandler.forcelooped=!1
},d)):ig.music.currentTrack.currentTime=c)))
}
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
bindings:{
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
if(ig.ua.mobile)var b=ig.input.mouse.x/ig.sizeHandler.sizeRatio.x,c=ig.input.mouse.y/ig.sizeHandler.sizeRatio.y;
else b=ig.input.mouse.x,c=ig.input.mouse.y;
return new Vector2(b,c)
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
var l=b.touches[f];
l&&this.touches.push({
x:(l.clientX-e.left)/c,y:(l.clientY-e.top)/d
})
}
}else this.windowMove(b)
}
},touchdown:function(b){
var c=
parseInt(ig.system.canvas.offsetWidth)||ig.system.realWidth,d=parseInt(ig.system.canvas.offsetHeight)||ig.system.realHeight,c=ig.system.scale*(c/ig.system.realWidth),d=ig.system.scale*(d/ig.system.realHeight);
if(window.navigator.msPointerEnabled)this.windowKeyDown(b);
else if(ig.ua.touchDevice&&b.touches){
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
var l=b.touches[f];
l&&this.touches.push({
x:(l.clientX-e.left)/c,y:(l.clientY-e.top)/d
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
b=
(b.changedTouches[0].clientX-d.left)/c;
for(c=0;
c<this.touches.length;
c++)this.touches[c].x>=b-40&&this.touches[c].x<=b+40&&this.touches.splice(c,1)
}
}
},windowKeyDown:function(b){
var c=parseInt(ig.system.canvas.offsetWidth)||ig.system.realWidth,d=parseInt(ig.system.canvas.offsetHeight)||ig.system.realHeight,c=ig.system.scale*(c/ig.system.realWidth),d=ig.system.scale*(d/ig.system.realHeight);
if(window.navigator.msPointerEnabled){
var e={
left:0,top:0
};
ig.system.canvas.getBoundingClientRect&&(e=ig.system.canvas.getBoundingClientRect());

b=b.changedTouches?b.changedTouches:[b];
for(var f=0;
f<b.length;
++f){
for(var l=b[f],p="undefined"!=typeof l.identifier?l.identifier:"undefined"!=typeof l.pointerId?l.pointerId:1,q=(l.clientX-e.left)/c,l=(l.clientY-e.top)/d,g=0;
g<this.touches.length;
++g)this.touches[g].identifier==p&&this.touches.splice(g,1);
this.touches.push({
x:q,y:l,identifier:p
})
}for(c=0;
c<this.touches.length;
c++);

}
},windowKeyUp:function(b){
b="undefined"!=typeof b.identifier?b.identifier:"undefined"!=typeof b.pointerId?b.pointerId:
1;
for(var c=0;
c<this.touches.length;
++c)this.touches[c].identifier==b&&this.touches.splice(c,1);
for(;
0<this.touches.length;
)this.touches.pop()
},windowMove:function(b){
var c=parseInt(ig.system.canvas.offsetWidth)||ig.system.realWidth,d=parseInt(ig.system.canvas.offsetHeight)||ig.system.realHeight,c=ig.system.scale*(c/ig.system.realWidth),d=ig.system.scale*(d/ig.system.realHeight),e={
left:0,top:0
};
ig.system.canvas.getBoundingClientRect&&(e=ig.system.canvas.getBoundingClientRect());
if(window.navigator.msPointerEnabled)for(var f=
"undefined"!=typeof b.identifier?b.identifier:"undefined"!=typeof b.pointerId?b.pointerId:1,l=0;
l<this.touches.length;
++l)if(this.touches[l].identifier==f){
var p=(b.clientY-e.top)/d;
this.touches[l].x=(b.clientX-e.left)/c;
this.touches[l].y=p
}
}
})
});
ig.baked=!0;

ig.module("plugins.fake-storage").requires("impact.game").defines(function(){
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
},remove:function(){
delete this.tempData.key
},clear:function(){
this.tempData={

}
}
})
});
ig.baked=!0;

ig.module("plugins.io.io-manager").requires("plugins.io.storage","plugins.io.mouse","plugins.io.keyboard","plugins.io.gamepad","plugins.io.multitouch","plugins.io.multitouch-input","plugins.io.gamepad-input","plugins.fake-storage").defines(function(){
IoManager=ig.Class.extend({
storage:null,localStorageSupport:!1,gamekey:"TeamKaboom",mouse:null,keyboard:null,multitouch:null,gamepad:null,init:function(){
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
}
},initMouse:function(){
this.mouse=new Mouse
},initKeyboard:function(){
this.keyboard=new Keyboard
},initMultitouch:function(){
this.multitouch=new Multitouch
},initGamepad:function(){
this.gamepad=new Gamepad
},press:function(b){
return ig.input.pressed(b)||
this.gamepad.press(b)?!0:!1
},held:function(b){
return ig.input.state(b)||this.gamepad.state(b)?!0:!1
},release:function(b){
return ig.input.released(b)||this.gamepad.released(b)?!0:!1
},getClickPos:function(){
return this.mouse.getPos()
},getTouchesPos:function(){
return this.multitouch.getTouchesPos()
},checkOverlap:function(b,c,d,e,f){
return b.x>c+e||b.x<c||b.y>d+f||b.y<d?!1:!0
},_supportsLocalStorage:function(){
try{
return localStorage.setItem("test","test"),localStorage.removeItem("test"),this.localStorageSupport=
"localStorage"in window&&null!==window.localStorage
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
if(c!==d)throw"actualValue:"+c+" not equal to testValue:"+d+" at "+b;

}
})
});
ig.baked=!0;

ig.module("plugins.splash-loader").requires("impact.loader","impact.animation").defines(function(){
ig.SplashLoader=ig.Loader.extend({
resources:[new ig.Sound("media/audio/bell.mp3"),new ig.Sound("media/audio/bell.ogg"),new ig.Sound("media/audio/bgm.mp3"),new ig.Sound("media/audio/bgm.ogg"),new ig.Sound("media/audio/branding/splash/opening.mp3"),new ig.Sound("media/audio/branding/splash/opening.ogg"),new ig.Sound("media/audio/click.mp3"),new ig.Sound("media/audio/click.ogg"),new ig.Sound("media/audio/countdown.mp3"),
new ig.Sound("media/audio/countdown.ogg"),new ig.Sound("media/audio/finish.mp3"),new ig.Sound("media/audio/finish.ogg"),new ig.Sound("media/audio/opening/ching.mp3"),new ig.Sound("media/audio/opening/ching.ogg"),new ig.Sound("media/audio/opening/kittyopening.mp3"),new ig.Sound("media/audio/opening/kittyopening.ogg"),new ig.Sound("media/audio/opening/opening.mp3"),new ig.Sound("media/audio/opening/opening.ogg"),new ig.Sound("media/audio/play/static.mp3"),new ig.Sound("media/audio/play/static.ogg"),
new ig.Sound("media/audio/start.mp3"),new ig.Sound("media/audio/start.ogg"),new ig.Image("media/graphics/backgrounds/desktop/background.png"),new ig.Image("media/graphics/backgrounds/desktop/bg-dark.png"),new ig.Image("media/graphics/backgrounds/desktop/bg-green.png"),new ig.Image("media/graphics/backgrounds/desktop/bg-white.png"),new ig.Image("media/graphics/backgrounds/mobile/background.png"),new ig.Image("media/graphics/backgrounds/mobile/bg-dark.png"),new ig.Image("media/graphics/backgrounds/mobile/bg-green.png"),
new ig.Image("media/graphics/backgrounds/mobile/bg-white.png"),new ig.Image("media/graphics/generic-ad/dark/close-button.png"),new ig.Image("media/graphics/generic-ad/light/close-button.png"),new ig.Image("media/graphics/misc/invisible.png"),new ig.Image("media/graphics/opening/kitty.png"),new ig.Image("media/graphics/opening/kittytitle.png"),new ig.Image("media/graphics/opening/m_icon.png"),new ig.Image("media/graphics/opening/shield.png"),new ig.Image("media/graphics/opening/title.png"),new ig.Image("media/graphics/orientate/landscape.png"),
new ig.Image("media/graphics/orientate/portrait.jpg"),new ig.Image("media/graphics/orientate/scroll_down.png"),new ig.Image("media/graphics/overlays/close-button.png"),new ig.Image("media/graphics/overlays/close-button2.png"),new ig.Image("media/graphics/splash/desktop/bar-bg.png"),new ig.Image("media/graphics/splash/desktop/bar-fill.png"),new ig.Image("media/graphics/splash/desktop/logo.png"),new ig.Image("media/graphics/splash/mobile/cover-start.jpg"),new ig.Image("media/graphics/splash/mobile/cover.png"),
new ig.Image("media/graphics/splash/mobile/logo.png"),new ig.Image("media/graphics/sprites/achiev-box.png"),new ig.Image("media/graphics/sprites/achiev-box2.png"),new ig.Image("media/graphics/sprites/back-btn.png"),new ig.Image("media/graphics/sprites/bar-bg.png"),new ig.Image("media/graphics/sprites/bar-fill.png"),new ig.Image("media/graphics/sprites/bell-bg.png"),new ig.Image("media/graphics/sprites/button-red.png"),new ig.Image("media/graphics/sprites/button-white.png"),new ig.Image("media/graphics/sprites/clock.png"),
new ig.Image("media/graphics/sprites/home-btn.png"),new ig.Image("media/graphics/sprites/logo.png"),new ig.Image("media/graphics/sprites/menu-box.png"),new ig.Image("media/graphics/sprites/next.png"),new ig.Image("media/graphics/sprites/nots.png"),new ig.Image("media/graphics/sprites/pause-btn.png"),new ig.Image("media/graphics/sprites/play-btn.png"),new ig.Image("media/graphics/sprites/replay-btn.png"),new ig.Image("media/graphics/sprites/slide-bar.png"),new ig.Image("media/graphics/sprites/slide-bg-off.png"),
new ig.Image("media/graphics/sprites/slide-bg-on.png"),new ig.Image("media/graphics/sprites/slider-bg.png"),new ig.Image("media/graphics/sprites/status-box.png"),new ig.Image("media/graphics/sprites/time-bar-bg.png"),new ig.Image("media/graphics/sprites/title-box.png"),new ig.Image("media/graphics/symbols/aumkara.png"),new ig.Image("media/graphics/symbols/chatra.png"),new ig.Image("media/graphics/symbols/dharmachakra.png"),new ig.Image("media/graphics/symbols/gaur-matsya.png"),new ig.Image("media/graphics/symbols/ghanta.png"),
new ig.Image("media/graphics/symbols/hamsa.png"),new ig.Image("media/graphics/symbols/icons/aumkara.png"),new ig.Image("media/graphics/symbols/icons/chatra.png"),new ig.Image("media/graphics/symbols/icons/dharmachakra.png"),new ig.Image("media/graphics/symbols/icons/gaur-matsya.png"),new ig.Image("media/graphics/symbols/icons/ghanta.png"),new ig.Image("media/graphics/symbols/icons/hamsa.png"),new ig.Image("media/graphics/symbols/icons/mandala.png"),new ig.Image("media/graphics/symbols/icons/padma.png"),
new ig.Image("media/graphics/symbols/icons/shankha.png"),new ig.Image("media/graphics/symbols/icons/shrivatsa.png"),new ig.Image("media/graphics/symbols/mandala.png"),new ig.Image("media/graphics/symbols/padma.png"),new ig.Image("media/graphics/symbols/shankha.png"),new ig.Image("media/graphics/symbols/shrivatsa.png")],init:function(b,c){
this.parent(b,c);
ig.apiHandler.run("MJSPreroll");
ig.ua.mobile?this.createMobileLoader():this.createLoader()
},createLoader:function(){
this.centerX=0.5*ig.system.width;

this.centerY=0.5*ig.system.height;
this.gw=ig.system.width;
this.gh=ig.system.height;
this.groups=[];
this.bg=this.addImage(this.centerX,this.centerY,"backgrounds","desktop/background");
this.bg.anchor.setTo(0.5);
this.groups.push(this.bg);
this.titleBox=this.addImage(this.centerX,0,"sprites","title-box");
this.titleBox.anchor.setTo(0.5);
this.titleBox.setScale(0.5);
this.titleBox.y+=0.6*this.titleBox.size.y;
this.groups.push(this.titleBox);
this.showTitle=this.addText(this.titleBox.x,this.titleBox.y-3,_STRINGS.Game.CoverTitle,
100,fonts.font2);
this.showTitle.anchor.setTo(0.5);
this.showTitle.fill="white";
this.groups.push(this.showTitle);
this.logo=this.addImage(this.centerX,this.titleBox.y+0.5*this.titleBox.size.y,"splash","desktop/logo");
this.logo.anchor.setTo(0.5);
this.logo.y+=0.55*this.logo.size.y;
this.groups.push(this.logo);
this.loadingTxt=this.addText(this.centerX,0.84*this.gh,_STRINGS.Splash.Loading,50,fonts.font2);
this.loadingTxt.anchor.setTo(0.5);
this.loadingTxt.fill="white";
this.groups.push(this.loadingTxt);
this.barBg=
this.addImage(this.centerX,ig.system.height,"splash","desktop/bar-bg");
this.barBg.anchor.setTo(0.5);
this.barBg.y-=1.3*this.barBg.size.y;
this.groups.push(this.barBg);
this.loadingBar=this.addImage(this.barBg.x,this.barBg.y,"splash","desktop/bar-fill");
this.loadingBar.anchor.setTo(0.5);
this.groups.push(this.loadingBar)
},createMobileLoader:function(){
this.centerX=0.5*ig.system.width;
this.centerY=0.5*ig.system.height;
this.gw=ig.system.width;
this.gh=ig.system.height;
this.modePlay="desktop";
this.groups=
[];
this.bg=this.addImage(this.centerX,this.centerY,"backgrounds","mobile/background");
this.bg.anchor.setTo(0.5);
this.groups.push(this.bg);
this.titleBox=this.addImage(this.centerX,0.2*this.gh,"sprites","title-box");
this.titleBox.anchor.setTo(0.5);
this.titleBox.setScale(0.5);
this.groups.push(this.titleBox);
this.showTitle=this.addText(this.titleBox.x,this.titleBox.y-3,_STRINGS.Game.CoverTitle,100,fonts.font2);
this.showTitle.anchor.setTo(0.5);
this.showTitle.fill="white";
this.groups.push(this.showTitle);

this.logo=this.addImage(this.centerX,0.53*this.gh,"splash","mobile/logo");
this.logo.anchor.setTo(0.5);
this.groups.push(this.logo);
this.loadingTxt=this.addText(this.centerX,0.8*this.gh,_STRINGS.Splash.Loading,50,fonts.font2);
this.loadingTxt.anchor.setTo(0.5);
this.loadingTxt.fill="white";
this.groups.push(this.loadingTxt);
this.barBg=this.addImage(this.centerX,0.9*this.gh,"splash","desktop/bar-bg");
this.barBg.anchor.setTo(0.5);
this.barBg.y-=1.3*this.barBg.size.y;
this.groups.push(this.barBg);
this.loadingBar=
this.addImage(this.barBg.x,this.barBg.y,"splash","desktop/bar-fill");
this.loadingBar.anchor.setTo(0.5);
this.groups.push(this.loadingBar)
},addImage:function(b,c,d,e){
b=new DrawImage(b,c,d,e);
b.checkProperties();
return b
},addText:function(b,c,d,e,f,l){
b=new EntityText(b,c,l);
b.inputProperty(d,e,f);
return b
},end:function(){
this.parent();
if(ig.ua.mobile){
var b=ig.domHandler.getElementById("#play");
ig.domHandler.show(b)
}ig.system.setGame(MyGame)
},setupCustomAnimation:function(){
this.customAnim=new ig.Animation(this.customAnim,
0.05,[0,1,2,3,4,5]);
this.customAnim.currentFrame=0;
ig.loadingScreen=this;
ig.loadingScreen.animationTimer=window.setInterval("ig.loadingScreen.animate()",100)
},animate:function(){
this.customAnim.currentFrame<this.customAnim.sequence.length?this.customAnim.currentFrame++:this.customAnim.currentFrame=0;
this.customAnim.gotoFrame(this.customAnim.currentFrame)
},drawGroup:function(){
for(var b=0;
b<this.groups.length;
b++){
var c=this.groups[b];
if(!(c.name&&"Text"==c.name)||fontReady)this.groups[b].update(),
this.groups[b].draw()
}
},draw:function(){
fontReady||(fontReady=FontDetect.isFontLoaded(fonts.font1)&&FontDetect.isFontLoaded(fonts.font2));
this._drawStatus+=(this.status-this._drawStatus)/5;
var b=ig.system.context;
b.save();
b.fillStyle="#75b3e6";
0.1>=this._drawStatus||(this.drawGroup(),this.loadingBar.size.x=this._drawStatus*this.loadingBar.width*this.loadingBar._scale.x,b.restore())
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

},l={

},p={

},q=0,g=!1,n=!1,m=!1;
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
m=b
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
q=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
n=!0;
g=new ig.Timer;
for(var d in c)this.initEnd(d,c,l);
for(d in l)this.initStart(d,l,b,f),this.initDelta(d,p,b,l)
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
if(g.delta()<this.delay)return;
this.delay=0;
g.reset()
}if(this.paused||this.complete)return!1;
var c=(g.delta()+q)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in p)this.propUpdate(property,b,f,p,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
m&&m.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in f)this.propSet(property,f,b);
q=0;
g.reset();
-1!=this.loopNum&&this.loopNum--
}else if(this.loop==ig.Tween.Loop.Reverse){
c={

};
d={

};
ig.merge(c,l);
ig.merge(d,f);
ig.merge(f,c);
ig.merge(l,d);
for(property in l)this.initDelta(property,p,b,l);
q=0;
g.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
g&&g.delta&&(q+=g.delta())
};
this.resume=function(){
this.paused=
!1;
g&&g.reset&&g.reset()
};
this.stop=function(b){
b&&(this.loop=this.complete=this.paused=!1,q+=d,this.update());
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

ig.module("plugins.scale").requires("impact.entity").defines(function(){
ig.Entity.inject({
scale:{
x:1,y:1
},_offset:{
x:0,y:0
},_scale:{
x:1,y:1
},_size:{
x:0,y:0
},init:function(b,c,d){
this.parent(b,c,d);
this._offset.x=this.offset.x;
this._offset.y=this.offset.y;
this._size.x=this.size.x;
this._size.y=this.size.y;
this.setScale(this.scale.x,this.scale.y)
},draw:function(){
var b=ig.system.context;
b.save();
b.translate(ig.system.getDrawPos(this.pos.x.round()-this.offset.x-ig.game.screen.x),ig.system.getDrawPos(this.pos.y.round()-
this.offset.y-ig.game.screen.y));
b.scale(this._scale.x,this._scale.y);
null!=this.currentAnim&&this.currentAnim.draw(0,0);
b.restore()
},setScale:function(b,c){
var d=this.size.x,e=this.size.y;
this.scale.x=b||this.scale.x;
this.scale.y=c||this.scale.y;
this._scale.x=this.scale.x/ig.system.scale;
this._scale.y=this.scale.y/ig.system.scale;
this.offset.x=this._offset.x*this._scale.x;
this.offset.y=this._offset.y*this._scale.y;
this.size.x=this._size.x*this._scale.x;
this.size.y=this._size.y*this._scale.y;
this.pos.x+=
(d-this.size.x)/2;
this.pos.y+=(e-this.size.y)/2
}
})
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
var l=window.innerHeight/mobileHeight,p=window.innerWidth/
mobileWidth;
f.css("left",this.pos.x*p);
f.css("top",this.pos.y*l);
f.css("width",this.size.x*p);
f.css("height",this.size.y*l)
}else l=w/2-destW/2,p=h/2-destH/2,console.log(l,p),f.css("left",l+this.pos.x*multiplier),f.css("top",p+this.pos.y*multiplier),f.css("width",this.size.x*multiplier),f.css("height",this.size.y*multiplier);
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
},update:function(b,c){
this.pos.x===b&&this.pos.y===c||(ig.sizeHandler.dynamicClickableEntityDivs[this.identifier]={

},ig.sizeHandler.dynamicClickableEntityDivs[this.identifier].width=this.size.x,ig.sizeHandler.dynamicClickableEntityDivs[this.identifier].height=this.size.y,ig.sizeHandler.dynamicClickableEntityDivs[this.identifier].entity_pos_x=
this.pos.x,ig.sizeHandler.dynamicClickableEntityDivs[this.identifier].entity_pos_y=this.pos.y)
},createClickableOutboundLayer:function(b,c,d,e){
var f=ig.domHandler.create("div");
ig.domHandler.attr(f,"id",b);
var l=ig.domHandler.create("a");
e?(ig.domHandler.attr(l,"href",c),ig.domHandler.attr(l,"target","_blank")):ig.domHandler.attr(l,"href",c);
c=ig.domHandler.create("img");
ig.domHandler.css(c,{
width:"100%",height:"100%"
});
ig.domHandler.attr(c,"src",d);
d=Math.min(ig.sizeHandler.scaleRatioMultiplier.x,
ig.sizeHandler.scaleRatioMultiplier.y);
if(ig.ua.mobile){
e=Math.floor(this.pos.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px";
var p=Math.floor(this.pos.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px",q=Math.floor(this.size.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px";
d=Math.floor(this.size.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px"
}else e=ig.domHandler.getElementById("#canvas"),e=ig.domHandler.getOffsets(e),p=e.top,e=Math.floor(e.left+this.pos.x*d)+"px",p=Math.floor(p+this.pos.y*d)+"px",q=Math.floor(this.size.x*
d)+"px",d=Math.floor(this.size.y*d)+"px";
ig.domHandler.css(f,{
"float":"left",position:"absolute",left:e,top:p,width:q,height:d,"z-index":3
});
ig.domHandler.addEvent(f,"mousemove",ig.input.mousemove.bind(ig.input),!1);
ig.domHandler.appendChild(l,c);
ig.domHandler.appendChild(f,l);
ig.domHandler.appendToBody(f);
ig.sizeHandler.dynamicClickableEntityDivs[b]={

};
ig.sizeHandler.dynamicClickableEntityDivs[b].width=this.size.x;
ig.sizeHandler.dynamicClickableEntityDivs[b].height=this.size.y;
ig.sizeHandler.dynamicClickableEntityDivs[b].entity_pos_x=
this.pos.x;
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
}catch(e){
console.log(e)
}this.kill()
}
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
this.sheildTimer&&0<this.sheildTimer.delta()&&(3>this.shieldAnim?(this.shieldAnim++,this.sheildTimer.reset()):(this.sheildTimer=null,this.moveTimer=new ig.Timer(0.0010),this.mIconTimer=new ig.Timer(0.05),this.titleTimer=new ig.Timer(0.15)));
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
for(var e=0,f=1;
48>=f;
f+=1)b.lineTo(0+800*Math.cos(2*f*Math.PI/48),0+800*Math.sin(2*f*Math.PI/48)),e++,2==e&&(e=0,b.lineTo(0,0));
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
if(!ig.wm)if(_SETTINGS.DeveloperBranding.Splash.Enabled){
this.initTimer=new ig.Timer(0.1);
try{
ig.soundHandler.sfxPlayer.play(this.soundKey)
}catch(b){
console.log(b)
}
}else ig.game.director.nextLevel(),
ig.system.context.globalAlpha=1,this.kill()
},update:function(){
this.parent();
this.updateKittyOpening()
},draw:function(){
this.parent();
ig.global.wm||(this.nextLevelTimer&&0>this.nextLevelTimer.delta()&&(ig.system.context.globalAlpha=-this.nextLevelTimer.delta()),this.drawKittyOpening())
},updateKittyOpening:function(){
this.initTimer&&0<this.initTimer.delta()&&(this.initTimer=null,this.kittyTimer=new ig.Timer(0.15));
this.kittyTimer&&0<this.kittyTimer.delta()&&(7>this.kittyAnim?(this.kittyAnim++,this.kittyTimer.reset()):
(this.kittyTimer=null,this.nextLevelTimer=new ig.Timer(2)));
this.nextLevelTimer&&0<this.nextLevelTimer.delta()&&(this.nextLevelTimer=null,ig.game.director.nextLevel(),ig.system.context.globalAlpha=1)
},drawKittyOpening:function(){
var b=ig.system.context.createLinearGradient(0,0,0,ig.system.height);
b.addColorStop(0,"#ffed94");
b.addColorStop(1,"#ffcd85");
ig.system.context.fillStyle=b;
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
0<=this.kittyAnim&&(this.kittyImage.drawTile(ig.system.width/
2-this.kittyImage.width/8,ig.system.height/2-this.kittyImage.height/4,this.kittyAnim,218,325),this.kittyTitleImage.drawTile(ig.system.width/2-this.kittyTitleImage.width/2,ig.system.height/2+this.kittyImage.height/4+10,this.kittyAnim,380,37));
ig.system.context.globalAlpha=1
}
})
});
ig.baked=!0;

ig.module("game.entities.pointer").requires("impact.entity").defines(function(){
EntityPointer=ig.Entity.extend({
checkAgainst:ig.Entity.TYPE.BOTH,isFirstPressed:!1,isPressed:!1,isReleased:!1,isHovering:!1,hoveringItem:null,objectArray:[],clickedObjectList:[],ignorePause:!0,zIndex:5E3,check:function(b){
this.objectArray.push(b)
},clickObject:function(b){
this.isFirstPressed&&"function"==typeof b.clicked&&(b.clicked(),this.addToClickedObjectList(b));
this.isPressed&&!this.isReleased&&"function"==typeof b.clicking&&
b.clicking();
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
if(null!=b)null!=this.hoveringItem?this.hoveringItem!=b&&("function"==typeof this.hoveringItem.leave&&this.hoveringItem.leave(),"function"==typeof b.over&&
b.over()):"function"==typeof b.over&&b.over(),this.hoveringItem=b,this.clickObject(b),this.objectArray=[];
else if(null!=this.hoveringItem&&"function"==typeof this.hoveringItem.leave&&(this.hoveringItem.leave(),this.hoveringItem=null),this.isReleased){
for(b=0;
b<this.clickedObjectList.length;
b++)c=this.clickedObjectList[b],"function"==typeof c.releasedOutside&&c.releasedOutside();
this.clickedObjectList=[]
}this.isFirstPressed=ig.input.pressed("click");
this.isReleased=ig.input.released("click");
this.isPressed=
ig.input.state("click")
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
var l=w/2-destW/2,p=h/
2-destH/2;
w==mobileWidth?($("#"+f.id).css("left",this.pos.x),$("#"+f.id).css("top",this.pos.y)):($("#"+f.id).css("left",l+this.pos.x*multiplier),$("#"+f.id).css("top",p+this.pos.y*multiplier));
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

ig.module("game.add-on.storage").requires("plugins.impact-storage","plugins.fake-storage").defines(function(){
EncryptedStorage=ig.Class.extend({
init:function(){
if(!ig.game.storage)try{
localStorage.setItem("testStorage","testStorage"),localStorage.removeItem("testStorage"),localStorageSupport="localStorage"in window&&null!==window.localStorage,ig.game.storage=new ig.Storage
}catch(b){
ig.game.storage=new ig.FakeStorage
}
},dataLoad:function(b){
b=ig.game.storage.get(b);
return(b=LZString.decompressFromUTF16(b))?
JSON.parse(atob(b)):null
},dataSave:function(b,c){
var d=btoa(JSON.stringify(c)),d=LZString.compressToUTF16(d);
ig.game.storage.set(b,d)
}
})
});
ig.baked=!0;

ig.module("game.add-on.random-generator").defines(function(){
randomGenerator=ig.Class.extend({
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
}
})
});
ig.baked=!0;
ig.module("game.add-on.math").defines(function(){
MathCollection=ig.Class.extend({
DEG_TO_RAD:Math.PI/180,RAD_TO_DEG:180/Math.PI,degToRad:function(b){
return b*this.DEG_TO_RAD
},radToDeg:function(b){
return b*this.RAD_TO_DEG
},angleBetween:function(b,c,d,e){
return Math.atan2(e-c,d-b)
},distance:function(b,c,d,e){
b-=d;
c-=e;
return Math.sqrt(b*b+c*c)
}
})
});
ig.baked=!0;

ig.module("game.add-on.image").requires("impact.image").defines(function(){
AddOnImage=ig.Image.extend({
draw:function(b,c,d,e,f,l,p,q){
if(this.loaded){
var g=ig.system.scale;
d=d?d*g:0;
e=e?e*g:0;
f=(f?f:this.width)*g;
l=(l?l:this.height)*g;
var g=p?-1:1,n=q?-1:1;
if(p||q)ig.system.context.save(),ig.system.context.scale(g,n);
ig.system.context.drawImage(this.data,d,e,f,l,ig.system.getDrawPos(b),ig.system.getDrawPos(c),f,l);
(p||q)&&ig.system.context.restore();
ig.Image.drawCount++
}
}
})
});
ig.baked=!0;

ig.module("game.add-on.entity").requires("impact.entity").defines(function(){
AddOnEntity=ig.Entity.extend({

})
});
ig.baked=!0;

ig.module("game.add-on.entity-properties").requires("game.add-on.entity").defines(function(){
AddOnEntity.inject({
name:"Entity",exists:!0,visible:!0,_visible:!0,zIndex:-1,x:0,y:0,setPosition:function(b,c){
this.x=b?b:this.x;
this.y=c?c:this.x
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
this.y=0==c?0:c?Math.abs(c)*
ig.system.scale:this.x
}
},inputEnabled:!1,frameName:"",alpha:1,currentPlay:"idle",width:0,height:0,angle:0,rotation:0,isClicked:!1,lastScale:{
x:0,y:0,setTo:function(b,c){
this.x=b;
this.y=0==c?0:c?c:this.x
}
},setProperty:function(){
var b=this.groupParent?ig.game.parentPos(this.groupParent):{
x:0,y:0
},c=b.y,d=this.height*this._scale.y;
this.pos.x=this.x+b.x-this.width*this._scale.x*this.anchor.x;
this.pos.y=this.y+c-d*this.anchor.y;
b=this.lastScale.y;
c=this.scale.y;
(this.scale.x!=this.lastScale.x||c!=b)&&
this.setScale(this.scale.x,this.scale.y)
},setAngle:function(b){
this.angle=b;
this.rotation=this.angle.toRad()
},getBounds:function(){
var b=this.width*this._scale.x,c=this.height*this._scale.y;
return{
x:this.pos.x,y:this.pos.y,width:b,height:c,right:this.pos.x+b,bottom:this.pos.y+c
}
},updateChildren:function(){
for(var b=0;
b<this.children.length;
b++){
var c=this.children[b];
c&&c.exists&&(this.visible!=this._visible&&c.visible==this._visible&&(c.visible=this.visible),c.update&&c.update())
}this.visible!=this._visible&&
(this._visible=this.visible)
},drawChildren:function(){
for(var b=0;
b<this.children.length;
b++){
var c=this.children[b];
c&&c.exists&&c.draw&&c.draw()
}
},kill:function(){
this.exists=!1;
for(var b=0;
b<this.children.length;
b++)this.children[b].kill();
this.parent()
},update:function(){
0>this.zIndex||this.parent()
}
})
});
ig.baked=!0;

ig.module("game.add-on.image-properties").requires("game.add-on.image").defines(function(){
AddOnImage.inject({
x:0,y:0,children:[],groupParent:null,visible:!0,setPosition:function(b,c){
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
},inputEnabled:!1,frameName:"",alpha:1,currentPlay:"idle",angle:0,rotation:0,exists:!0,setProperty:function(){
var b=this.groupParent?ig.game.parentPos(this.groupParent):{
x:0,y:0
},c=b.y,d=this.height*this._scale.y;
this.pos.x=this.x+b.x-this.width*this._scale.x*this.anchor.x;
this.pos.y=this.y+c-d*this.anchor.y;
b=this.lastScale.y;
c=this.scale.y;
(this.scale.x!=this.lastScale.x||c!=b)&&this.setScale(this.scale.x,this.scale.y)
},
setAngle:function(b){
this.angle=b;
this.rotation=this.angle.toRad()
},getBounds:function(){
var b=this.width*this._scale.x,c=this.height*this._scale.y;
return{
x:this.pos.x,y:this.pos.y,width:b,height:c,right:this.pos.x+b,bottom:this.pos.y+c
}
},updateChildren:function(){
for(var b=0;
b<this.children.length;
b++){
var c=this.children[b];
c&&c.exists&&c.update&&c.update()
}
},drawChildren:function(){
for(var b=0;
b<this.children.length;
b++){
var c=this.children[b];
c&&c.exists&&c.draw&&c.draw()
}
}
})
});
ig.baked=!0;

ig.module("game.add-on.raw-image").requires("game.add-on.image").defines(function(){
RawImage=AddOnImage.extend({
imgUrl:"media/graphics/",sourceX:0,sourceY:0,spriteData:null,isReady:!1,init:function(b,c){
this.folderName=b;
this.frameName=c+".png";
this.parent(this.imgUrl+b+"/"+this.frameName);
this.checkProperties()
},checkProperties:function(){
if(this.spriteData=0<this.data.width&&0<this.data.height?{
filename:this.frameName,frame:{
w:this.data.width,h:this.data.height
}
}:this.getDatas(this.folderName))this.size.x=
this.spriteData.frame.w,this.size.y=this.spriteData.frame.h,this.width=this.size.x,this.height=this.size.y
},getDatas:function(b,c){
var d=null,e=c?c+".png":this.frameName;
b=b?b:this.folderName;
try{
for(var f=new ReadAtlas,l=f[b]?f[b]:[],f=0;
f<l.length;
f++){
var p=l[f];
p.filename==e&&(d=p)
}return d
}catch(q){
return d
}
},setScale:function(b,c){
var d=this.size.x/(this.width*this._scale.x),e=this.size.y/(this.height*this._scale.y);
this.scale.setTo(b,c);
this.lastScale.setTo(b,c);
this._scale.setTo(Math.abs(b),
Math.abs(c));
this.size.x=this._scale.x*this.width*d;
this.size.y=this._scale.y*this.height*e
},update:function(){

}
})
});
ig.baked=!0;

ig.module("game.add-on.animation").requires("impact.animation","game.add-on.raw-image").defines(function(){
CustomAnimSheet=ig.AnimationSheet.extend({
init:function(b,c){
this.image=new RawImage(b,c);
this.width=this.image.size.x;
this.height=this.image.size.y
}
});
CustomAnimation=ig.Animation.extend({
update:function(){
this.parent();
this.sheet.image.update()
},draw:function(b,c){
var d=Math.max(this.sheet.width,this.sheet.height);
b>ig.system.width||c>ig.system.height||(0>b+d||0>c+d)||this.sheet.image.drawTile(b,
c,this.tile,this.sheet.width,this.sheet.height,this.flip.x,this.flip.y)
}
})
});
ig.baked=!0;
ig.module("game.add-on.add-signal").defines(function(){
AddSignal=ig.Class.extend({
init:function(b){
this.callBackFunction=null;
this.bindObject=b
},add:function(b,c){
if("function"!==typeof b)throw"Argument not a function";
this.callBackFunction=b.bind(c)
},dispatch:function(){
this.callBackFunction&&this.callBackFunction(this.bindObject)
}
})
});
ig.baked=!0;

ig.module("game.add-on.add-sprite").requires("game.add-on.entity","game.add-on.animation","game.add-on.add-signal").defines(function(){
EntitySprite=AddOnEntity.extend({
imgUrl:"media/graphics/",name:"Sprite",type:ig.Entity.TYPE.A,init:function(b,c,d){
this.x=b;
this.y=c;
this.onClick=new AddSignal(this);
this.onRelease=new AddSignal(this);
this.parent(b,c,d)
},setProperties:function(b,c){
this.folderName=b;
this.spriteName=c;
this.frameName=b+"/"+c;
this.animSheet=new CustomAnimSheet(b,c);
this.width=this.animSheet.image.size.x;

this.height=this.animSheet.image.size.y;
this.size.x=this.animSheet.image.size.x;
this.size.y=this.animSheet.image.size.y;
this.addAnim(this.currentPlay,0.1,[0]);
this.playAnim(this.currentPlay)
},addAnim:function(b,c,d,e){
if(!this.animSheet)throw"No animSheet to add the animation "+b+" to.";
c=new CustomAnimation(this.animSheet,c,d,e);
this.anims[b]=c;
this.currentAnim||(this.currentAnim=c);
return c
},playAnim:function(b){
if(b!=this.currentPlay&&(this.currentPlay=b,b=this.anims[b]))this.currentAnim=b,this.currentAnim.rewind()
},
addChild:function(b){
b.groupParent=this;
this.children.push(b);
ig.game.checkZIndexGroups()
},setScale:function(b,c){
this.scale.setTo(b,c);
this.lastScale.setTo(b,c);
this._scale.setTo(Math.abs(b),Math.abs(c));
this.size.x=this._scale.x*this.width;
this.size.y=this._scale.y*this.height
},update:function(){
this.exists&&!(0>this.zIndex)&&(this.setProperty(),this.parent(),this.updateChildren(),this.currentAnim&&(this.currentAnim.sheet.width=this.size.x/this._scale.x,this.currentAnim.sheet.height=this.size.y/
this._scale.y))
},setFrame:function(b,c){
this.anims={

};
this.currentAnim=null;
this.setProperties(b,c);
this.setScale(this.scale.x,this.scale.y)
},draw:function(){
if(this.exists&&!(ig.game.addOnReady&&0>this.zIndex)&&this.visible){
var b=this.pos.x,c=this.pos.y,d=this.width*this._scale.x*this.anchor.x,e=this.height*this._scale.y*this.anchor.y,f=1,l=1;
0>this.scale.x&&(f=-1);
0>this.scale.y&&(l=-1);
var p=this.rotation.toDeg();
this.angle!=p&&(this.angle=p);
p=ig.system.context;
p.save();
1!=this.alpha&&(ig.system.context.globalAlpha=
this.alpha);
p.translate(ig.system.getDrawPos(b+d),ig.system.getDrawPos(c+e));
p.rotate(this.rotation);
p.translate(ig.system.getDrawPos(-d-b),ig.system.getDrawPos(-e-c));
p.translate(ig.system.getDrawPos(b),ig.system.getDrawPos(c));
p.scale(this._scale.x,this._scale.y);
if(0>f||0>l){
p.save();
var q=0;
0>f&&(q=2*(d/this._scale.x));
d=0;
0>l&&(d=2*(e/this._scale.y));
p.translate(ig.system.getDrawPos(q),ig.system.getDrawPos(d));
p.scale(f,l)
}this.currentAnim&&this.currentAnim.draw(0,0);
e=(this.height-this.size.y)*
this.anchor.y;
p.translate(ig.system.getDrawPos(-b+(this.width-this.size.x)*this.anchor.x),ig.system.getDrawPos(-c+e));
this.drawChildren();
(0>f||0>l)&&p.restore();
1!=this.alpha&&(ig.system.context.globalAlpha=this.alpha);
p.restore()
}
},clicked:function(){
this.isClicked||(this.isClicked=!0,this.onClick.dispatch(this))
},released:function(){
this.isClicked&&(this.isClicked=!1,this.onRelease.dispatch(this))
}
})
});
ig.baked=!0;

ig.module("game.add-on.add-group").requires("game.add-on.entity").defines(function(){
EntityGroup=AddOnEntity.extend({
name:"Group",init:function(b,c,d){
this.x=b;
this.y=c;
this.parent(b,c,d)
},add:function(b){
b.groupParent=this;
this.children.push(b);
ig.game.checkZIndexGroups();
this.setLength()
},remove:function(b){
var c=this.children.indexOf(b);
this.children.splice(c,1);
b.zIndex=-1;
ig.game.checkZIndexGroups();
this.setLength()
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
},getBounds:function(){
for(var b=null,c=null,d=null,e=null,f=0;
f<this.children.length;
f++){
var l=this.children[f];
l&&l.exists&&l.getBounds&&(l=l.getBounds(),null==b?b=l.x:l.x<b&&(b=l.x),null==c?c=l.right:l.right>c&&(c=l.right),null==d?d=l.y:l.y<d&&(d=l.y),null==e?e=l.bottom:l.bottom>e&&(e=l.bottom))
}c||(c=0);
b||(b=0);
e||(e=0);
d||(d=0);
return{
x:b,y:d,width:c-b,height:e-d,right:c,bottom:e
}
},setProperty:function(){
var b=
this.groupParent?ig.game.parentPos(this.groupParent):{
x:0,y:0
},c=b.y;
this.pos.x=this.x+b.x;
this.pos.y=this.y+c;
b=this.lastScale.y;
c=this.scale.y;
(this.scale.x!=this.lastScale.x||c!=b)&&this.setScale(this.scale.x,this.scale.y)
},setScale:function(b,c){
this.scale.setTo(b,c);
this.lastScale.setTo(b,c);
this._scale.setTo(b,c)
},setLength:function(){
var b=this.getBounds();
this.width=b.width;
this.height=b.height;
this.size.x=this.width*this._scale.x;
this.size.y=this.height*this._scale.y
},update:function(){
this.exists&&
!(ig.game.addOnReady&&0>this.zIndex)&&(this.sorting(),this.updateChildren(),this.setProperty(),this.setLength())
},draw:function(){
if(this.exists&&!(ig.game.addOnReady&&0>this.zIndex)&&this.visible){
var b=1,c=1;
0>this.scale.x&&(b=-1);
0>this.scale.y&&(c=-1);
var d=this.rotation.toDeg();
this.angle!=d&&(this.angle=d);
d=ig.system.context;
d.save();
1!=this.alpha&&(ig.system.context.globalAlpha=this.alpha);
d.translate(ig.system.getDrawPos(this.pos.x),ig.system.getDrawPos(this.pos.y));
d.rotate(this.rotation);

d.scale(this._scale.x,this._scale.y);
if(0>b||0>c)d.save(),d.scale(b,c);
d.translate(ig.system.getDrawPos(-this.pos.x),ig.system.getDrawPos(-this.pos.y));
this.drawChildren();
(0>b||0>c)&&d.restore();
1!=this.alpha&&(ig.system.context.globalAlpha=1);
d.restore()
}
}
})
});
ig.baked=!0;

ig.module("game.add-on.add-image").requires("game.add-on.raw-image").defines(function(){
DrawImage=RawImage.extend({
name:"Image",imgUrl:"media/graphics/",sourceX:0,sourceY:0,spriteData:null,isReady:!1,init:function(b,c,d,e){
this.parent(d,e);
this.x=b;
this.y=c;
this.oriData=this.data
},addChild:function(b){
b.groupParent=this;
this.children.push(b)
},update:function(){
this.parent();
this.setProperty();
this.updateChildren()
},draw:function(){
if(this.exists){
var b=this.pos.x,c=this.pos.y,d=this.sourceX,e=this.sourceY,
f=this.size.x/this._scale.x,l=this.size.y/this._scale.y,p=1,q=1,g=this.rotation.toDeg();
this.angle!=g&&(this.angle=g);
p=this.width*this._scale.x*this.anchor.x;
q=this.height*this._scale.y*this.anchor.y;
g=ig.system.context;
g.save();
1!=this.alpha&&(ig.system.context.globalAlpha=this.alpha);
g.translate(ig.system.getDrawPos(b+p),ig.system.getDrawPos(c+q));
0!=this.rotation&&ig.system.context.rotate(this.rotation);
ig.system.context.translate(ig.system.getDrawPos(-p-b),ig.system.getDrawPos(-q-c));
g.translate(ig.system.getDrawPos(b),
ig.system.getDrawPos(c));
p=0>this.scale.x?!0:!1;
q=0>this.scale.y?!0:!1;
g.scale(this._scale.x,this._scale.y);
this.parent(0,0,d,e,f,l,p,q);
g.translate(ig.system.getDrawPos(-b),ig.system.getDrawPos(-c));
this.drawChildren();
1!=this.alpha&&(ig.system.context.globalAlpha=1);
ig.system.context.restore()
}
},checkBoundRotated:function(){
ig.game.math.distance(this.pos.x,this.pos.y,this.pos.x+this.size.x,this.pos.y+this.size.y);
var b=ig.game.math.degToRad(this.angle-45),c=ig.game.math.degToRad(this.angle-45);

ig.game.math.degToRad(c+180);
ig.game.math.degToRad(b-180)
},kill:function(){
this.exists=!1
}
})
});
ig.baked=!0;

ig.module("game.add-on.add-text").requires("game.add-on.entity","game.add-on.add-signal").defines(function(){
EntityText=AddOnEntity.extend({
name:"Text",fontType:"",fontSize:12,lineSpacing:0,fill:"#ffffff",wordWrap:!1,wordWrapWidth:0,lines:[],fontWeight:"normal",textAnchor:{
x:0,y:0
},exists:!0,showText:"",align:"left",init:function(b,c){
this.x=b;
this.y=c;
this.parent(b,c);
this.showText="";
this.onClick=new AddSignal(this);
this.onRelease=new AddSignal(this)
},inputProperty:function(b,c,d){
this.showText=
b;
this.fontSize=c;
this.fontType=d;
this.updateText()
},checkLines:function(){
var b="";
try{
var c=this.showText,d=c.split("\n")
}catch(e){
throw"text not detected";

}if(this.wordWrap){
var c=ig.system.context,f=this.fontWeight+" "+this.fontSize+"px "+this.fontType;
c.save();
c.font=f;
for(f=0;
f<d.length;
f++){
for(var l=d[f].split(" "),p=0,q=0;
q<l.length;
q++){
for(var g=l[q],n=0;
n<g.length;
n++)var m=ig.system.context.measureText(g[n]).width,r=ig.system.context.measureText(" ").width,p=p+(m+r);
n=" ";
q==l.length-
1&&(n="");
this.wordWrap&&p>this.wordWrapWidth&&q<l.length-1&&(g+="\n",p=0,n="");
b+=g+n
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
case "center":this.textAnchor.x=0.5;
break;
case "left":this.textAnchor.x=0
}this.getDimension()
},getDimension:function(){
var b=ig.system.context,c=this.fontWeight+" "+
this.fontSize+"px "+this.fontType;
b.save();
b.font=c;
for(var c=null,d=0,e=0;
e<this.lines.length;
e++){
for(var f=this.lines[e],l=0,p=0;
p<f.length;
p++)var q=b.measureText(f[p]).width,l=l+q;
c?l>c&&(c=l):c=l;
d+=this.fontSize+this.lineSpacing
}this.width=c;
this.height=d;
this.size.x=this.width*this._scale.x;
this.size.y=this.height*this._scale.y;
b.restore()
},setScale:function(b,c){
this.scale.setTo(b,c);
this.lastScale.setTo(b,c);
this._scale.setTo(Math.abs(b),Math.abs(c));
this.size.x=this._scale.x*this.width;

this.size.y=this._scale.y*this.height
},setText:function(b){
this.showText=b+""
},getBounds:function(){
var b=this.groupParent?ig.game.parentPos(this.groupParent):{
x:0,y:0
},c=this.width*this._scale.x,d=this.height*this._scale.y,e=this.x+b.x-c*this.anchor.x,b=this.y+b.y-d*this.anchor.y;
return{
x:e,y:b,width:c,height:d,right:e+c,bottom:b+d
}
},setProperty:function(){
var b=this.groupParent?ig.game.parentPos(this.groupParent):{
x:0,y:0
},c=b.y,d=this.height*this.anchor.y;
this.pos.x=this.x+b.x-(this.width*this.anchor.x-
this.width*this.textAnchor.x);
this.pos.y=this.y+c-d;
b=this.lastScale.y;
c=this.scale.y;
(this.scale.x!=this.lastScale.x||c!=b)&&this.setScale(this.scale.x,this.scale.y)
},addChild:function(b){
b.groupParent=this;
this.children.push(b);
ig.game.checkZIndexGroups()
},checkPointer:function(){
if(this.inputEnabled){
var b=this.getBounds(),c=ig.game.pointer.pos;
c.x>=b.x&&c.x<=b.right&&c.y>=b.y&&c.y<=b.bottom&&ig.game.pointer.check(this)
}
},update:function(){
this.exists&&(!ig.game||!(ig.game.addOnReady&&0>this.zIndex))&&
(this.updateText(),this.setProperty(),this.updateChildren(),this.checkPointer())
},draw:function(){
if(this.exists&&(!ig.game||!(ig.game.addOnReady&&0>this.zIndex))&&this.visible){
var b=this.width*this.anchor.x-this.width*this.textAnchor.x,c=this.height*this.anchor.y,d=this.pos.x,e=this.pos.y,f=1,l=1;
0>this.scale.x&&(f=-1);
0>this.scale.y&&(l=-1);
var p=ig.system.context,q=this.fontWeight+" "+this.fontSize+"px "+this.fontType,g=this.rotation.toDeg();
this.angle!=g&&(this.angle=g);
p.save();
1!=this.alpha&&
(ig.system.context.globalAlpha=this.alpha);
p.translate(ig.system.getDrawPos(d+b),ig.system.getDrawPos(e+c));
p.rotate(this.rotation);
p.scale(this._scale.x,this._scale.y);
if(0>f||0>l)p.save(),p.scale(f,l);
p.translate(ig.system.getDrawPos(-b-d),ig.system.getDrawPos(-c-e));
p.fillStyle=this.fill;
p.textBaseline="top";
p.font=q;
p.textAlign=this.align;
for(b=0;
b<this.lines.length;
b++)p.fillText(this.lines[b],d,e+b*(this.fontSize+this.lineSpacing));
this.drawChildren();
(0>f||0>l)&&p.restore();
1!=this.alpha&&
(ig.system.context.globalAlpha=1);
ig.system.context.restore()
}
},clicked:function(){
this.isClicked||(this.isClicked=!0,this.onClick.dispatch(this))
},released:function(){
this.isClicked&&(this.isClicked=!1,this.onRelease.dispatch(this))
}
})
});
ig.baked=!0;

ig.module("game.entities.objects.click-btn").requires("game.add-on.add-sprite","plugins.clickable-div-layer","game.add-on.add-signal").defines(function(){
EntityClickBtn=EntitySprite.extend({
collides:ig.Entity.COLLIDES.NEVER,isHovered:!1,onGoing:!1,init:function(b,c,d){
this.x=b;
this.y=c;
this.parent(b,c,d);
this.inputEnabled=!0;
this.anchor.setTo(0.5);
this.onStartClick=new AddSignal(this);
this.endClick=this.startClick=0
},setProperties:function(b,c){
this.parent(b,c);
this.mockBtn=ig.game.addSprite(0,0,
b,c);
this.mockBtn.anchor.setTo(0.5);
this.addChild(this.mockBtn)
},traceClick:function(){
console.log("clicked")
},tweenClick:function(){
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.click);
var b=this.mockBtn.scale.x+0.15;
0>this.mockBtn.scale.x&&(b=this.mockBtn.scale.x-0.15);
var c=this.mockBtn.scale.y+0.15;
0>this.mockBtn.scale.y&&(c=this.mockBtn.scale.y-0.15);
var d=new Tweener(this.mockBtn);
d.to({
scale:{
x:b,y:c
},alpha:0
},0.3);
d.onComplete(function(){
var b=this.mockBtn.scale.x-0.15;

0>this.mockBtn.scale.x&&(b=this.mockBtn.scale.x+0.15);
var c=this.mockBtn.scale.y-0.15;
0>this.mockBtn.scale.y&&(c=this.mockBtn.scale.y+0.15);
this.mockBtn.setScale(b,c);
this.mockBtn.alpha=1;
this.onGoing=!1;
this.onClick.dispatch(this);
this.released()
}.bind(this));
d.start()
},changePage:function(b){
b=isNaN(b)?ig.game.director.levels.indexOf(b):b;
ig.game.transition.close(b);
this.inputEnabled=!1
},moreGames:function(){
this.setProperty();
this.div_layer_name=this.name="more-games";
_SETTINGS.MoreGames.Enabled?
(_SETTINGS.MoreGames.Link&&(this.link=_SETTINGS.MoreGames.Link),_SETTINGS.MoreGames.NewWindow&&(this.newWindow=_SETTINGS.MoreGames.NewWindow),this.clickableLayer=new ClickableDivLayer(this)):this.kill()
},show:function(){
if("more-games"==this.name){
var b=ig.domHandler.getElementById("#"+this.div_layer_name);
ig.domHandler.show(b)
}
},hide:function(){
if("more-games"==this.name){
var b=ig.domHandler.getElementById("#"+this.div_layer_name);
ig.domHandler.hide(b)
}
},clicked:function(){
!this.isClicked&&!this.onGoing&&
(this.onGoing=this.isClicked=!0,this.tweenClick(),this.onStartClick.dispatch())
},over:function(){
!this.isClicked&&!this.isHovered&&(this.isHovered=!0)
},leave:function(){
this.isHovered&&(this.isHovered=!1)
},released:function(){
this.isClicked&&!this.onGoing&&(this.isClicked=!1,this.onRelease.dispatch())
},update:function(){
this.parent();
"more-games"==this.name&&this.exists&&(this.clickableLayer.pos=new Vector2(this.pos.x,this.pos.y),this.clickableLayer.size=new Vector2(this.size.x,this.size.y))
}
})
});

ig.baked=!0;

ig.module("game.entities.objects.timer-sign").requires("game.add-on.add-sprite").defines(function(){
EntityTimerSign=EntitySprite.extend({
circleQuadrant:10,startCounting:!1,circleFill:"black",lineWidth:50,init:function(b,c,d){
this.parent(b,c,d);
this.anchor.setTo(0.5);
this.alpha=0
},baseCircle:function(){
if(!(0>=this.width||0>=this.height)){
var b=(-90).toRad(),c=this.width*this._scale.x,d=this.lineWidth*this._scale.x,e=0.5*c-0.5*d,f=this.pos.x+c*this.anchor.x,c=this.pos.y+c*this.anchor.y;
ig.system.context.save();

ig.system.context.beginPath();
ig.system.context.arc(f,c,e,b,360,!1);
ig.system.context.lineWidth=d;
ig.system.context.strokeStyle="white";
ig.system.context.stroke();
ig.system.context.restore()
}
},drawCircle:function(){
if(this.startCounting){
var b=(-90).toRad(),c=b+this.circleQuadrant.toRad(),d=this.width*this._scale.x,e=this.lineWidth*this._scale.x,f=0.5*d-0.5*e,l=this.pos.x+d*this.anchor.x,d=this.pos.y+d*this.anchor.y;
ig.system.context.save();
ig.system.context.beginPath();
ig.system.context.arc(l,d,
f,b,c,!1);
ig.system.context.lineWidth=e+1;
ig.system.context.strokeStyle=this.circleFill;
ig.system.context.stroke();
ig.system.context.restore()
}
},draw:function(){
this.parent();
this.baseCircle();
this.drawCircle()
}
})
});
ig.baked=!0;

ig.module("game.entities.objects.pause-group").requires("game.add-on.add-group").defines(function(){
EntityPauseGroup=EntityGroup.extend({
bellOpt:[null,5,10,20],onGoing:!1,init:function(b,c,d){
this.parent(b,c,d);
this.create();
this.isPaused=!1
},create:function(){
this.showTitle=ig.game.addText(0,0,_STRINGS.Game.paused,70,fonts.font2);
this.showTitle.anchor.setTo(0.5,0);
this.showTitle.fill="white";
this.showTitle.align="center";
this.add(this.showTitle);
this.gMusic=ig.game.addGroup(0,this.showTitle.height);

this.add(this.gMusic);
this.musicBox=ig.game.addSprite(0,0,"sprites","menu-box");
this.musicBox.anchor.setTo(0.5);
this.musicBox.setScale(0.5);
this.gMusic.y+=0.4*this.musicBox.height;
this.gMusic.add(this.musicBox);
this.musicTxt=ig.game.addText(0.42*-this.musicBox.size.x,this.musicBox.y-3,_STRINGS.Game.music,30,fonts.font1);
this.musicTxt.anchor.setTo(0,0.5);
this.musicTxt.fill="#144572";
this.gMusic.add(this.musicTxt);
this.musicSliderBg=ig.game.addSprite(0.5*this.musicBox.size.x,this.musicBox.y,"sprites",
"slider-bg",{
currentPlay:"off"
});
this.musicSliderBg.anchor.setTo(0.5);
var b=this.musicSliderBg.currentAnim.sheet.image,b=b.getDatas("sprites","slider-bg");
this.musicSliderBg.width=b.frame.w;
this.musicSliderBg.size.x=this.musicSliderBg.width;
this.musicSliderBg.setScale(0.5);
this.musicSliderBg.x-=0.8*this.musicSliderBg.size.x;
this.musicSliderBg.inputEnabled=!0;
this.gMusic.add(this.musicSliderBg);
this.musicSliderBg.addAnim("on",0.1,[1]);
this.musicSliderBg.onClick.add(this.musicClick,this);
this.musicBar=
ig.game.addSprite(this.musicSliderBg.x-0.5*this.musicSliderBg.size.x,this.musicSliderBg.y,"sprites","slide-bar");
this.musicBar.anchor.setTo(0.5);
this.musicBar.setScale(0.5);
this.musicBar.x+=0.5*this.musicBar.size.x;
this.gMusic.add(this.musicBar);
this.gSfx=ig.game.addGroup(0,this.gMusic.y+1.2*this.musicBox.size.y);
this.add(this.gSfx);
this.sfxBox=ig.game.addSprite(0,0,"sprites","menu-box");
this.sfxBox.anchor.setTo(0.5);
this.sfxBox.setScale(0.5);
this.gSfx.add(this.sfxBox);
this.sfxTxt=ig.game.addText(0.42*
-this.sfxBox.size.x,this.sfxBox.y-3,_STRINGS.Game.sfx,30,fonts.font1);
this.sfxTxt.anchor.setTo(0,0.5);
this.sfxTxt.fill="#144572";
this.gSfx.add(this.sfxTxt);
this.sfxSliderBg=ig.game.addSprite(0.5*this.sfxBox.size.x,this.sfxBox.y,"sprites","slider-bg",{
currentPlay:"off"
});
this.sfxSliderBg.anchor.setTo(0.5);
b=this.sfxSliderBg.currentAnim.sheet.image;
b=b.getDatas("sprites","slider-bg");
this.sfxSliderBg.width=b.frame.w;
this.sfxSliderBg.size.x=b.frame.w;
this.sfxSliderBg.setScale(0.5);
this.sfxSliderBg.x-=
0.8*this.sfxSliderBg.size.x;
this.sfxSliderBg.inputEnabled=!0;
this.gSfx.add(this.sfxSliderBg);
this.sfxSliderBg.addAnim("on",0.1,[1]);
this.sfxSliderBg.onClick.add(this.sfxClick,this);
this.sfxBar=ig.game.addSprite(this.sfxSliderBg.x-0.5*this.sfxSliderBg.size.x,this.sfxSliderBg.y,"sprites","slide-bar");
this.sfxBar.anchor.setTo(0.5);
this.sfxBar.setScale(0.5);
this.sfxBar.x+=0.5*this.sfxBar.size.x;
this.gSfx.add(this.sfxBar);
this.gBell=ig.game.addGroup(0,this.gSfx.y+1.2*this.sfxBox.size.y);
this.add(this.gBell);

this.bellBox=ig.game.addSprite(0,0,"sprites","menu-box");
this.bellBox.anchor.setTo(0.5);
this.bellBox.setScale(0.5);
this.gBell.add(this.bellBox);
this.bellTxt=ig.game.addText(0.42*-this.bellBox.size.x,this.bellBox.y-3,_STRINGS.Game.bell,20,fonts.font1);
this.bellTxt.anchor.setTo(0,0.5);
this.bellTxt.fill="#144572";
this.bellTxt.wordWrap=!0;
this.bellTxt.wordWrapWidth=this.sfxTxt.size.x;
this.gBell.add(this.bellTxt);
this.bellNext=ig.game.addButton(this.sfxSliderBg.x+0.5*this.sfxSliderBg.size.x,this.bellBox.y,
"sprites","next");
this.bellNext.setScale(-0.5,0.5);
this.bellNext.x-=0.5*this.bellNext.size.x;
this.bellNext.onStartClick.add(function(){
plRef.bellDur++;
this.setBell()
},this);
this.gBell.add(this.bellNext);
this.bellBg=ig.game.addSprite(this.bellNext.x-0.6*this.bellNext.size.x,this.bellNext.y,"sprites","bell-bg");
this.bellBg.anchor.setTo(0.5);
this.bellBg.setScale(0.5);
this.bellBg.x-=0.5*this.bellBg.size.x;
this.bellBg.alpha=0;
this.gBell.add(this.bellBg);
this.showBell=ig.game.addText(this.bellBg.x,this.bellBg.y-
3,"",25,fonts.font1);
this.showBell.anchor.setTo(0.5);
this.showBell.fill="white";
this.gBell.add(this.showBell);
this.bellPrev=ig.game.addButton(this.bellBg.x-0.5*this.bellBg.size.x,this.bellNext.y,"sprites","next");
this.bellPrev.setScale(0.5);
this.bellPrev.x-=0.6*this.bellPrev.size.x;
this.bellPrev.onStartClick.add(function(){
plRef.bellDur--;
this.setBell()
},this);
this.gBell.add(this.bellPrev);
this.gButton=ig.game.addGroup(0,this.gBell.y+1.2*this.bellBox.size.y);
this.add(this.gButton);
this.homeBtn=ig.game.addButton(0,
0,"sprites","home-btn");
this.homeBtn.setScale(0.5);
this.homeBtn.onClick.add(function(b){
var d=LevelDesktopMainmenu;
ig.ua.mobile&&(d=LevelMobileMainmenu);
b.changePage(d)
},this);
this.homeBtn.onStartClick.add(function(b){
b.inputEnabled=!1;
this.restartBtn.inputEnabled=!1;
this.backBtn.inputEnabled=!1
},this);
this.gButton.add(this.homeBtn);
this.backBtn=ig.game.addButton(this.homeBtn.x-1.4*this.homeBtn.size.x,this.homeBtn.y,"sprites","back-btn");
this.backBtn.setScale(0.5);
this.backBtn.onClick.add(this.tweenOut,
this);
this.backBtn.onStartClick.add(function(){
this.backBtn.inputEnabled=!1;
this.homeBtn.inputEnabled=!1;
this.restartBtn.inputEnabled=!1
},this);
this.gButton.add(this.backBtn);
this.restartBtn=ig.game.addButton(this.homeBtn.x+1.4*this.homeBtn.size.x,this.homeBtn.y,"sprites","replay-btn");
this.restartBtn.setScale(0.5);
this.restartBtn.onClick.add(function(b){
b.changePage(ig.game.director.currentLevel)
},this);
this.restartBtn.onStartClick.add(function(b){
b.inputEnabled=!1;
this.homeBtn.inputEnabled=!1;
this.backBtn.inputEnabled=
!1
},this);
this.gButton.add(this.restartBtn);
this.setSoundStatus();
this.y=-this.height;
this.visible=!1;
this.alpha=0
},setSoundStatus:function(){
plRef.bgmOn?(this.musicBar.x=this.musicSliderBg.x+0.5*this.musicSliderBg.size.x-0.5*this.musicBar.size.x,this.musicSliderBg.playAnim("on")):(this.musicBar.x=this.musicSliderBg.x-0.5*this.musicSliderBg.size.x+0.5*this.musicBar.size.x,this.musicSliderBg.playAnim("off"));
plRef.sfxOn?(this.sfxBar.x=this.sfxSliderBg.x+0.5*this.sfxSliderBg.size.x-0.5*this.sfxBar.size.x,
this.sfxSliderBg.playAnim("on")):(this.sfxBar.x=this.sfxSliderBg.x-0.5*this.sfxSliderBg.size.x+0.5*this.sfxBar.size.x,this.sfxSliderBg.playAnim("off"),this.gBell.alpha=0,this.gBell.visible=!1,this.gButton.y=this.gBell.y);
this.setBell()
},actionThis:function(){
this.isPaused?this.tweenOut():this.pausing()
},pausing:function(){
this.isPaused=!0;
ig.game.controller.gamePause=!0;
curState().greyBg.visible=!0;
curState().greyBg.alpha=0;
this.visible=!0;
this.tweenIn()
},unpausing:function(){
this.isPaused=!1;
curState().greyBg.visible=
!1;
ig.game.controller.gamePause=!1;
ig.game.controller.timer=new ig.Timer;
this.visible=!1;
ig.game.controller.lastInterval!=plRef.bellDur&&(ig.game.controller.bellInterval=ig.game.bellInterval[plRef.bellDur],ig.game.controller.lastInterval=plRef.bellDur);
ig.game.dataStorage.dataSave("EZMed-plRef",plRef)
},tweenIn:function(){
this.backBtn.inputEnabled=!0;
this.homeBtn.inputEnabled=!0;
this.restartBtn.inputEnabled=!0;
(new Tweener(curState().greyBg)).to({
alpha:1
},0.5).start();
var b=curState().centerY-0.5*
this.height;
(new Tweener(this)).to({
y:b,alpha:1
},0.5).start()
},tweenOut:function(){
this.backBtn.inputEnabled=!1;
this.homeBtn.inputEnabled=!1;
this.restartBtn.inputEnabled=!1;
(new Tweener(curState().greyBg)).to({
alpha:0
},0.5).start();
var b=-this.height;
(new Tweener(this)).to({
y:b,alpha:0
},0.5).onComplete(this.unpausing.bind(this)).start()
},musicClick:function(){
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.click);
plRef.bgmOn?(plRef.bgmOn=!1,ig.soundHandler.bgmPlayer.mute(!0),this.musicBar.x=
this.musicSliderBg.x-0.5*this.musicSliderBg.size.x+0.5*this.musicBar.size.x,this.musicSliderBg.playAnim("off")):(plRef.bgmOn=!0,ig.soundHandler.bgmPlayer.unmute(!0),this.musicBar.x=this.musicSliderBg.x+0.5*this.musicSliderBg.size.x-0.5*this.musicBar.size.x,this.musicSliderBg.playAnim("on"));
ig.game.dataStorage.dataSave("EZMed-plRef",plRef)
},setBell:function(){
var b=ig.game.bellInterval[plRef.bellDur],c=_STRINGS.Game.numbersec;
b?(c=_t(c,b),this.showBell.fill="white"):(c=_STRINGS.Game.off,this.showBell.fill=
"#ef6767");
this.showBell.setText(c);
ig.game.dataStorage.dataSave("EZMed-plRef",plRef)
},sfxClick:function(){
this.onGoing||(plRef.sfxOn?(plRef.sfxOn=!1,ig.soundHandler.sfxPlayer.mute(!0),this.sfxBar.x=this.sfxSliderBg.x-0.5*this.sfxSliderBg.size.x+0.5*this.sfxBar.size.x,this.sfxSliderBg.playAnim("off"),this.bellDisappear()):(plRef.sfxOn=!0,ig.soundHandler.sfxPlayer.unmute(!0),ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.click),this.sfxBar.x=this.sfxSliderBg.x+0.5*this.sfxSliderBg.size.x-
0.5*this.sfxBar.size.x,this.sfxSliderBg.playAnim("on"),this.bellAppear()),ig.game.dataStorage.dataSave("EZMed-plRef",plRef))
},bellAppear:function(){
var b=this.gBell.y+1.2*this.bellBox.size.y;
this.onGoing=this.gBell.visible=!0;
(new Tweener(this.gBell)).to({
alpha:1
},0.3).start();
(new Tweener(this.gButton)).to({
y:b
},0.3).onComplete(function(){
this.onGoing=!1
}.bind(this)).start()
},bellDisappear:function(){
var b=this.gBell.y;
this.onGoing=!0;
(new Tweener(this.gBell)).to({
alpha:0
},0.3).onComplete(function(){
this.visible=
!1
}.bind(this.gBell)).start();
(new Tweener(this.gButton)).to({
y:b
},0.3).onComplete(function(){
this.onGoing=!1
}.bind(this)).start()
},update:function(){
this.parent();
this.isPaused&&(this.y=ig.game.centerY-0.5*this.size.y);
0<plRef.bellDur?(this.bellPrev.visible=!0,this.bellPrev.inputEnabled=!0):(this.bellPrev.visible=!1,this.bellPrev.inputEnabled=!1);
plRef.bellDur+1<ig.game.bellInterval.length?(this.bellNext.visible=!0,this.bellNext.inputEnabled=!0):(this.bellNext.visible=!1,this.bellNext.inputEnabled=
!1)
}
})
});
ig.baked=!0;

ig.module("game.entities.objects.setting-group").requires("game.add-on.add-group").defines(function(){
EntitySettingGroup=EntityGroup.extend({
bellOpt:[null,5,10,20],onGoing:!1,init:function(b,c,d){
this.parent(b,c,d);
this.create();
this.isActive=!1
},create:function(){
this.showTitle=ig.game.addText(0,0,_STRINGS.Buttons.settings,70,fonts.font2);
this.showTitle.anchor.setTo(0.5,0);
this.showTitle.fill="#144572";
this.showTitle.align="center";
this.add(this.showTitle);
this.gMusic=ig.game.addGroup(0,this.showTitle.height);

this.add(this.gMusic);
this.musicBox=ig.game.addSprite(0,0,"sprites","menu-box");
this.musicBox.anchor.setTo(0.5);
this.musicBox.setScale(0.5);
this.gMusic.y+=0.4*this.musicBox.height;
this.gMusic.add(this.musicBox);
this.musicTxt=ig.game.addText(0.42*-this.musicBox.size.x,this.musicBox.y-3,_STRINGS.Game.music,30,fonts.font1);
this.musicTxt.anchor.setTo(0,0.5);
this.musicTxt.fill="#144572";
this.gMusic.add(this.musicTxt);
this.musicSliderBg=ig.game.addSprite(0.5*this.musicBox.size.x,this.musicBox.y,"sprites",
"slider-bg",{
currentPlay:"off"
});
this.musicSliderBg.anchor.setTo(0.5);
var b=this.musicSliderBg.currentAnim.sheet.image,b=b.getDatas("sprites","slider-bg");
this.musicSliderBg.width=b.frame.w;
this.musicSliderBg.size.x=this.musicSliderBg.width;
this.musicSliderBg.setScale(0.5);
this.musicSliderBg.x-=0.8*this.musicSliderBg.size.x;
this.musicSliderBg.inputEnabled=!0;
this.gMusic.add(this.musicSliderBg);
this.musicSliderBg.addAnim("on",0.1,[1]);
this.musicSliderBg.onClick.add(this.musicClick,this);
this.musicBar=
ig.game.addSprite(this.musicSliderBg.x-0.5*this.musicSliderBg.size.x,this.musicSliderBg.y,"sprites","slide-bar");
this.musicBar.anchor.setTo(0.5);
this.musicBar.setScale(0.5);
this.musicBar.x+=0.5*this.musicBar.size.x;
this.gMusic.add(this.musicBar);
this.gSfx=ig.game.addGroup(0,this.gMusic.y+1.2*this.musicBox.size.y);
this.add(this.gSfx);
this.sfxBox=ig.game.addSprite(0,0,"sprites","menu-box");
this.sfxBox.anchor.setTo(0.5);
this.sfxBox.setScale(0.5);
this.gSfx.add(this.sfxBox);
this.sfxTxt=ig.game.addText(0.42*
-this.sfxBox.size.x,this.sfxBox.y-3,_STRINGS.Game.sfx,30,fonts.font1);
this.sfxTxt.anchor.setTo(0,0.5);
this.sfxTxt.fill="#144572";
this.gSfx.add(this.sfxTxt);
this.sfxSliderBg=ig.game.addSprite(0.5*this.sfxBox.size.x,this.sfxBox.y,"sprites","slider-bg",{
currentPlay:"off"
});
this.sfxSliderBg.anchor.setTo(0.5);
b=this.sfxSliderBg.currentAnim.sheet.image;
b=b.getDatas("sprites","slider-bg");
this.sfxSliderBg.width=b.frame.w;
this.sfxSliderBg.size.x=b.frame.w;
this.sfxSliderBg.setScale(0.5);
this.sfxSliderBg.x-=
0.8*this.sfxSliderBg.size.x;
this.sfxSliderBg.inputEnabled=!0;
this.gSfx.add(this.sfxSliderBg);
this.sfxSliderBg.addAnim("on",0.1,[1]);
this.sfxSliderBg.onClick.add(this.sfxClick,this);
this.sfxBar=ig.game.addSprite(this.sfxSliderBg.x-0.5*this.sfxSliderBg.size.x,this.sfxSliderBg.y,"sprites","slide-bar");
this.sfxBar.anchor.setTo(0.5);
this.sfxBar.setScale(0.5);
this.sfxBar.x+=0.5*this.sfxBar.size.x;
this.gSfx.add(this.sfxBar);
this.gBell=ig.game.addGroup(0,this.gSfx.y+1.2*this.sfxBox.size.y);
this.add(this.gBell);

this.bellBox=ig.game.addSprite(0,0,"sprites","menu-box");
this.bellBox.anchor.setTo(0.5);
this.bellBox.setScale(0.5);
this.gBell.add(this.bellBox);
this.bellTxt=ig.game.addText(0.42*-this.bellBox.size.x,this.bellBox.y-3,_STRINGS.Game.bell,20,fonts.font1);
this.bellTxt.anchor.setTo(0,0.5);
this.bellTxt.fill="#144572";
this.bellTxt.wordWrap=!0;
this.bellTxt.wordWrapWidth=this.sfxTxt.size.x;
this.gBell.add(this.bellTxt);
this.bellNext=ig.game.addButton(this.sfxSliderBg.x+0.5*this.sfxSliderBg.size.x,this.bellBox.y,
"sprites","next");
this.bellNext.setScale(-0.5,0.5);
this.bellNext.x-=0.5*this.bellNext.size.x;
this.bellNext.onStartClick.add(function(){
plRef.bellDur++;
this.setBell()
},this);
this.gBell.add(this.bellNext);
this.bellBg=ig.game.addSprite(this.bellNext.x-0.6*this.bellNext.size.x,this.bellNext.y,"sprites","bell-bg");
this.bellBg.anchor.setTo(0.5);
this.bellBg.setScale(0.5);
this.bellBg.x-=0.5*this.bellBg.size.x;
this.bellBg.alpha=0;
this.gBell.add(this.bellBg);
this.showBell=ig.game.addText(this.bellBg.x,this.bellBg.y-
3,"",25,fonts.font1);
this.showBell.anchor.setTo(0.5);
this.showBell.fill="white";
this.gBell.add(this.showBell);
this.bellPrev=ig.game.addButton(this.bellBg.x-0.5*this.bellBg.size.x,this.bellNext.y,"sprites","next");
this.bellPrev.setScale(0.5);
this.bellPrev.x-=0.6*this.bellPrev.size.x;
this.bellPrev.onStartClick.add(function(){
plRef.bellDur--;
this.setBell()
},this);
this.gBell.add(this.bellPrev);
this.gCountdown=ig.game.addGroup(0,this.gBell.y+1.2*this.bellBox.size.y);
this.add(this.gCountdown);
this.cdBox=
ig.game.addSprite(0,0,"sprites","menu-box");
this.cdBox.anchor.setTo(0.5);
this.cdBox.setScale(0.5);
this.gCountdown.add(this.cdBox);
this.cdTxt=ig.game.addText(0.42*-this.cdBox.size.x,this.cdBox.y-3,_STRINGS.Game.cd,20,fonts.font1);
this.cdTxt.anchor.setTo(0,0.5);
this.cdTxt.fill="#144572";
this.cdTxt.wordWrap=!0;
this.cdTxt.wordWrapWidth=this.sfxTxt.size.x;
this.gCountdown.add(this.cdTxt);
this.cdNext=ig.game.addButton(this.sfxSliderBg.x+0.5*this.sfxSliderBg.size.x,this.cdBox.y,"sprites","next");
this.cdNext.setScale(-0.5,
0.5);
this.cdNext.x-=0.5*this.cdNext.size.x;
this.cdNext.onStartClick.add(function(){
plRef.prepDur++;
this.setPrep()
},this);
this.gCountdown.add(this.cdNext);
this.cdBg=ig.game.addSprite(this.cdNext.x-0.6*this.cdNext.size.x,this.cdNext.y,"sprites","bell-bg");
this.cdBg.anchor.setTo(0.5);
this.cdBg.setScale(0.5);
this.cdBg.x-=0.5*this.cdBg.size.x;
this.cdBg.alpha=0;
this.gCountdown.add(this.cdBg);
this.showCd=ig.game.addText(this.cdBg.x,this.cdBg.y-3,"",25,fonts.font1);
this.showCd.anchor.setTo(0.5);
this.showCd.fill=
"white";
this.gCountdown.add(this.showCd);
this.cdPrev=ig.game.addButton(this.cdBg.x-0.5*this.cdBg.size.x,this.cdNext.y,"sprites","next");
this.cdPrev.setScale(0.5);
this.cdPrev.x-=0.6*this.cdPrev.size.x;
this.cdPrev.onStartClick.add(function(){
plRef.prepDur--;
this.setPrep()
},this);
this.gCountdown.add(this.cdPrev);
this.setSoundStatus();
this.y=-this.height;
this.visible=!1;
this.alpha=0
},setSoundStatus:function(){
plRef.bgmOn?(this.musicBar.x=this.musicSliderBg.x+0.5*this.musicSliderBg.size.x-0.5*this.musicBar.size.x,
this.musicSliderBg.playAnim("on")):(this.musicBar.x=this.musicSliderBg.x-0.5*this.musicSliderBg.size.x+0.5*this.musicBar.size.x,this.musicSliderBg.playAnim("off"));
plRef.sfxOn?(this.sfxBar.x=this.sfxSliderBg.x+0.5*this.sfxSliderBg.size.x-0.5*this.sfxBar.size.x,this.sfxSliderBg.playAnim("on")):(this.sfxBar.x=this.sfxSliderBg.x-0.5*this.sfxSliderBg.size.x+0.5*this.sfxBar.size.x,this.sfxSliderBg.playAnim("off"),this.gBell.visible=!1,this.gBell.alpha=0,this.gCountdown.y=this.gBell.y);
this.setBell();
this.setPrep()
},
actionThis:function(){
this.isActive?this.tweenOut():this.pausing()
},pausing:function(){
this.isActive||(this.isActive=!0,curState().greyBg.visible=!0,curState().greyBg.alpha=0,_SETTINGS.MoreGames.Enabled&&curState().moreBtn&&curState().moreBtn.hide(),curState().moreBtn&&(this.visible=!0),this.tweenIn())
},unpausing:function(){
curState().greyBg.visible=!1;
_SETTINGS.MoreGames.Enabled&&curState().moreBtn&&curState().moreBtn.show();
this.visible=!1
},tweenIn:function(){
curState().backBtn.inputEnabled=!0;

(new Tweener(curState().greyBg)).to({
alpha:1
},0.5).start();
var b=curState().centerY-0.55*this.size.y;
(new Tweener(this)).to({
y:b,alpha:1
},0.5).start()
},tweenOut:function(){
if(this.isActive){
this.isActive=!1;
curState().backBtn.inputEnabled=!1;
ig.game.dataStorage.dataSave("EZMed-plRef",plRef);
(new Tweener(curState().greyBg)).to({
alpha:0
},0.5).start();
var b=-this.height;
(new Tweener(this)).to({
y:b,alpha:0
},0.5).onComplete(this.unpausing.bind(this)).start()
}
},musicClick:function(){
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.click);

plRef.bgmOn?(plRef.bgmOn=!1,ig.soundHandler.bgmPlayer.mute(!0),this.musicBar.x=this.musicSliderBg.x-0.5*this.musicSliderBg.size.x+0.5*this.musicBar.size.x,this.musicSliderBg.playAnim("off")):(plRef.bgmOn=!0,ig.soundHandler.bgmPlayer.unmute(!0),this.musicBar.x=this.musicSliderBg.x+0.5*this.musicSliderBg.size.x-0.5*this.musicBar.size.x,this.musicSliderBg.playAnim("on"));
ig.game.dataStorage.dataSave("EZMed-plRef",plRef)
},setBell:function(){
var b=ig.game.bellInterval[plRef.bellDur],c=_STRINGS.Game.numbersec;

b?(c=_t(c,b),this.showBell.fill="white"):(c=_STRINGS.Game.off,this.showBell.fill="#ef6767");
this.showBell.setText(c);
ig.game.dataStorage.dataSave("EZMed-plRef",plRef)
},setPrep:function(){
var b=_STRINGS.Game.numbersec,b=_t(b,ig.game.prepDur[plRef.prepDur]);
this.showCd.fill="white";
this.showCd.setText(b);
ig.game.dataStorage.dataSave("EZMed-plRef",plRef)
},sfxClick:function(){
this.onGoing||(plRef.sfxOn?(plRef.sfxOn=!1,ig.soundHandler.sfxPlayer.mute(!0),this.sfxBar.x=this.sfxSliderBg.x-0.5*this.sfxSliderBg.size.x+
0.5*this.sfxBar.size.x,this.sfxSliderBg.playAnim("off"),this.bellDisappear()):(ig.soundHandler.sfxPlayer.unmute(!0),ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.click),plRef.sfxOn=!0,this.sfxBar.x=this.sfxSliderBg.x+0.5*this.sfxSliderBg.size.x-0.5*this.sfxBar.size.x,this.sfxSliderBg.playAnim("on"),this.bellAppear()),ig.game.dataStorage.dataSave("EZMed-plRef",plRef))
},bellAppear:function(){
if(!this.onGoing){
var b=this.gBell.y+1.2*this.bellBox.size.y;
this.onGoing=this.gBell.visible=
!0;
(new Tweener(this.gBell)).to({
alpha:1
},0.3).start();
(new Tweener(this.gCountdown)).to({
y:b
},0.3).onComplete(function(){
this.onGoing=!1
}.bind(this)).start()
}
},bellDisappear:function(){
if(!this.onGoing){
var b=this.gBell.y;
this.onGoing=!0;
(new Tweener(this.gBell)).to({
alpha:0
},0.3).onComplete(function(){
this.visible=!1
}.bind(this.gBell)).start();
(new Tweener(this.gCountdown)).to({
y:b
},0.3).onComplete(function(){
this.onGoing=!1
}.bind(this)).start()
}
},update:function(){
this.parent();
this.isActive&&
(this.y=curState().centerY-0.55*this.size.y);
0<plRef.bellDur?(this.bellPrev.visible=!0,this.bellPrev.inputEnabled=!0):(this.bellPrev.visible=!1,this.bellPrev.inputEnabled=!1);
plRef.bellDur+1<ig.game.bellInterval.length?(this.bellNext.visible=!0,this.bellNext.inputEnabled=!0):(this.bellNext.visible=!1,this.bellNext.inputEnabled=!1);
0<plRef.prepDur?(this.cdPrev.visible=!0,this.cdPrev.inputEnabled=!0):(this.cdPrev.visible=!1,this.cdPrev.inputEnabled=!1);
plRef.prepDur+1<ig.game.prepDur.length?(this.cdNext.visible=
!0,this.cdNext.inputEnabled=!0):(this.cdNext.visible=!1,this.cdNext.inputEnabled=!1)
}
})
});
ig.baked=!0;

ig.module("game.entities.objects.result-group").requires("game.add-on.add-group").defines(function(){
EntityResultGroup=EntityGroup.extend({
init:function(b,c,d){
this.parent(b,c,d);
this.symbolId=null;
if(10<=plRef.symbolsUnlocked.length)this.symbolId=ig.game.rnd.integerInRange(0,9);
else for(;
null==this.symbolId;
)b=ig.game.rnd.integerInRange(0,9),0>plRef.symbolsUnlocked.indexOf(b)&&(this.symbolId=b)
},create:function(){
this.bg=ig.game.addSprite(0,0,"backgrounds","desktop/bg-white");
this.bg.anchor.setTo(0.5);

this.bg.inputEnabled=!0;
this.add(this.bg);
this.showTitle=ig.game.addText(0,0.47*-game().gh,_STRINGS.Game.resulttitle,60,fonts.font2);
this.showTitle.anchor.setTo(0.5,0);
this.showTitle.fill="#182d47";
this.add(this.showTitle);
this.subTitle=ig.game.addText(0,this.showTitle.y+this.showTitle.size.y,_STRINGS.Game.subresult,30,fonts.font1);
this.subTitle.anchor.setTo(0.5,0);
this.subTitle.fill="#ef6767";
this.add(this.subTitle);
var b=ig.game.symbolsName[this.symbolId];
this.symbolIcon=ig.game.addSprite(0,0,"symbols",
b);
this.symbolIcon.anchor.setTo(0.5);
this.symbolIcon.setScale(0.46);
this.symbolIcon.y-=0.06*this.symbolIcon.size.y;
this.add(this.symbolIcon);
this.gDesc=ig.game.addGroup(0,this.symbolIcon.y+0.54*this.symbolIcon.size.y);
this.add(this.gDesc);
b=ig.game.upperCase(b);
this.symbolName=ig.game.addText(0,0,b,60,fonts.font2);
this.symbolName.anchor.setTo(0.5,0);
this.symbolName.fill=this.subTitle.fill;
this.gDesc.add(this.symbolName);
this.symbolQuote=ig.game.addText(0,this.symbolName.y+1.1*this.symbolName.size.y,
_STRINGS.Symbols["symbol"+this.symbolId],25,fonts.font1);
this.symbolQuote.anchor.setTo(0.5,0);
this.symbolQuote.fill="#6283a1";
this.symbolQuote.align="center";
this.symbolQuote.lineSpacing=3;
this.symbolQuote.wordWrap=!0;
this.symbolQuote.wordWrapWidth=0.5*game().gw;
this.gDesc.add(this.symbolQuote);
this.homeBtn=ig.game.addButton(-game().centerX,game().centerY,"sprites","home-btn");
this.homeBtn.setScale(0.5);
this.homeBtn.x+=0.7*this.homeBtn.size.x;
this.homeBtn.y-=0.7*this.homeBtn.size.y;
this.homeBtn.onClick.add(function(b){
var d=
LevelDesktopMainmenu;
ig.ua.mobile&&(d=LevelMobileMainmenu);
b.changePage(d)
},this);
this.homeBtn.onStartClick.add(function(b){
this.restartBtn.inputEnabled=!1;
b.inputEnabled=!1
},this);
this.add(this.homeBtn);
this.restartBtn=ig.game.addButton(this.homeBtn.x,this.homeBtn.y-1.2*this.homeBtn.size.y,"sprites","replay-btn");
this.restartBtn.setScale(0.5);
this.restartBtn.onClick.add(function(b){
b.changePage(ig.game.director.currentLevel)
},this);
this.restartBtn.onStartClick.add(function(b){
this.homeBtn.inputEnabled=
!1;
b.inputEnabled=!1
},this);
this.add(this.restartBtn);
this.setPlayerData();
this.prepareTween()
},createMobile:function(){
this.bg=ig.game.addSprite(0,0,"backgrounds","mobile/bg-white");
this.bg.anchor.setTo(0.5);
this.bg.inputEnabled=!0;
this.add(this.bg);
this.showTitle=ig.game.addText(0,0.45*-game().gh,_STRINGS.Game.resulttitle,60,fonts.font2);
this.showTitle.anchor.setTo(0.5,0);
this.showTitle.fill="#182d47";
this.showTitle.wordWrap=!0;
this.showTitle.wordWrapWidth=0.3*ig.game.gh;
this.showTitle.align="center";

this.showTitle.updateText();
this.add(this.showTitle);
var b=ig.game.symbolsName[this.symbolId];
this.symbolIcon=ig.game.addSprite(0,0.09*-this.bg.size.y,"symbols",b);
this.symbolIcon.anchor.setTo(0.5);
this.symbolIcon.setScale(0.46);
this.symbolIcon.y-=0.06*this.symbolIcon.size.y;
this.add(this.symbolIcon);
this.subTitle=ig.game.addText(0,this.symbolIcon.y-0.5*this.symbolIcon.size.y,_STRINGS.Game.subresult,30,fonts.font1);
this.subTitle.anchor.setTo(0.5,0);
this.subTitle.fill="#ef6767";
this.subTitle.y-=2*
this.subTitle.size.y;
this.add(this.subTitle);
this.gDesc=ig.game.addGroup(0,this.symbolIcon.y+0.54*this.symbolIcon.size.y);
this.add(this.gDesc);
b=ig.game.upperCase(b);
this.symbolName=ig.game.addText(0,0,b,60,fonts.font2);
this.symbolName.anchor.setTo(0.5,0);
this.symbolName.fill=this.subTitle.fill;
this.gDesc.add(this.symbolName);
this.symbolQuote=ig.game.addText(0,this.symbolName.y+1.1*this.symbolName.size.y,_STRINGS.Symbols["symbol"+this.symbolId],25,fonts.font1);
this.symbolQuote.anchor.setTo(0.5,0);

this.symbolQuote.fill="#6283a1";
this.symbolQuote.align="center";
this.symbolQuote.lineSpacing=3;
this.symbolQuote.wordWrap=!0;
this.symbolQuote.wordWrapWidth=0.5*game().gw;
this.gDesc.add(this.symbolQuote);
this.homeBtn=ig.game.addButton(0,0.27*game().gh,"sprites","button-red");
this.homeBtn.setScale(0.5);
this.homeBtn.onClick.add(function(b){
var d=LevelDesktopMainmenu;
ig.ua.mobile&&(d=LevelMobileMainmenu);
b.changePage(d)
},this);
this.add(this.homeBtn);
b=ig.game.addText(0,-3,_STRINGS.Buttons.home,120,fonts.font2);

b.anchor.setTo(0.5);
b.fill="white";
this.homeBtn.addChild(b);
this.restartBtn=ig.game.addButton(this.homeBtn.x,this.homeBtn.y+1.2*this.homeBtn.size.y,"sprites","button-red");
this.restartBtn.setScale(0.5);
this.restartBtn.onClick.add(function(b){
b.changePage(ig.game.director.currentLevel)
},this);
this.add(this.restartBtn);
b=ig.game.addText(0,-3,_STRINGS.Buttons.replay,b.fontSize,fonts.font2);
b.anchor.setTo(0.5);
b.fill="white";
this.restartBtn.addChild(b);
this.setPlayerData();
this.prepareTween()
},setPlayerData:function(){
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.finish);

plRef.totalMed++;
plRef.totalMedTime+=ig.game.meditateTime;
plRef.symbolsUnlocked.push(this.symbolId);
plRef.dateNow=new Date;
ig.game.dataStorage.dataSave("EZMed-plRef",plRef);
curState().onEndGame()
},prepareTween:function(){
this.alpha=0;
this.symbolIcon.alpha=0;
this.gDesc.alpha=0;
this.tweenIn()
},tweenIn:function(){
(new Tweener(this)).to({
alpha:1
},0.5).onComplete(this.tweenSymbol.bind(this)).start()
},tweenSymbol:function(){
(new Tweener(this.symbolIcon)).to({
alpha:1
},0.5).onComplete(this.tweenQuote.bind(this)).start()
},
tweenQuote:function(){
(new Tweener(this.gDesc)).to({
alpha:1
},0.5).start()
}
})
});
ig.baked=!0;

ig.module("game.add-on.transition").defines(function(){
Transition=ig.Class.extend({
name:"Transition",isClosed:!1,isRunning:!1,tweenTime:0.5,init:function(){

},create:function(){
this.group=[];
this.bg=this.addSprite(ig.game.centerX,ig.game.centerY,"backgrounds","desktop/background");
this.bg.anchor.setTo(0.5);
this.bg.zIndex=1E4;
this.group.push(this.bg);
this.bg.alpha=0
},addText:function(b,c,d,e,f,l){
b=new EntityText(b,c,l);
b.inputProperty(d,e,f);
b.zIndex=1E3;
return b
},addSprite:function(b,c,d,e,f){
b=new EntitySprite(b,
c,f);
b.setProperties(d,e);
return b
},update:function(){
for(var b=0;
b<this.group.length;
b++)this.group[b].update()
},draw:function(){
for(var b=0;
b<this.group.length;
b++)this.group[b].draw()
},close:function(b){
!this.isRunning&&!this.isClosed&&(this.isRunning=!0,this.stateIdx=b,this.bg.setFrame(curState().bg.folderName,curState().bg.spriteName),(new Tweener(this.bg)).to({
alpha:1
},this.tweenTime).onComplete(function(){
this.isRunning=!1;
this.isClosed=!0;
ig.game.director.loadLevel(this.stateIdx)
}.bind(this)).start())
},
open:function(){
!this.isRunning&&this.isClosed&&(this.isRunning=!0,(new Tweener(this.bg)).to({
alpha:0
},this.tweenTime).onComplete(function(){
this.isClosed=this.isRunning=!1
}.bind(this)).start())
}
})
});
ig.baked=!0;
ig.module("game.atlas.all-atlas-data").defines(function(){
ReadAtlas=ig.Class.extend({
init:function(){

}
})
});
ig.baked=!0;

ig.module("game.atlas.backgrounds").requires("game.atlas.all-atlas-data").defines(function(){
ReadAtlas.inject({
backgrounds:[{
filename:"desktop/background.png",frame:{
w:960,h:540
}
},{
filename:"desktop/bg-dark.png",frame:{
w:960,h:540
}
},{
filename:"desktop/bg-green.png",frame:{
w:960,h:540
}
},{
filename:"desktop/bg-white.png",frame:{
w:960,h:540
}
},{
filename:"mobile/background.png",frame:{
w:540,h:960
}
},{
filename:"mobile/bg-dark.png",frame:{
w:540,h:960
}
},{
filename:"mobile/bg-green.png",frame:{
w:540,h:960
}
},
{
filename:"mobile/bg-white.png",frame:{
w:540,h:960
}
}]
})
});
ig.baked=!0;

ig.module("game.atlas.sprites").requires("game.atlas.all-atlas-data").defines(function(){
ReadAtlas.inject({
sprites:[{
filename:"achiev-box.png",frame:{
w:698,h:167
}
},{
filename:"achiev-box2.png",frame:{
w:196,h:217
}
},{
filename:"back-btn.png",frame:{
w:157,h:157
}
},{
filename:"bar-bg.png",frame:{
w:696,h:53
}
},{
filename:"bar-fill.png",frame:{
w:675,h:38
}
},{
filename:"button-red.png",frame:{
w:698,h:188
}
},{
filename:"button-white.png",frame:{
w:698,h:188
}
},{
filename:"clock.png",frame:{
w:267,h:318
}
},{
filename:"home-btn.png",
frame:{
w:157,h:157
}
},{
filename:"logo.png",frame:{
w:490,h:496
}
},{
filename:"menu-box.png",frame:{
w:698,h:167
}
},{
filename:"nots.png",frame:{
w:209,h:354
}
},{
filename:"pause-btn.png",frame:{
w:157,h:157
}
},{
filename:"play-btn.png",frame:{
w:157,h:157
}
},{
filename:"replay-btn.png",frame:{
w:157,h:157
}
},{
filename:"slide-bar.png",frame:{
w:96,h:96
}
},{
filename:"slide-bg-off.png",frame:{
w:192,h:96
}
},{
filename:"slide-bg-on.png",frame:{
w:192,h:96
}
},{
filename:"slider-bg.png",frame:{
w:192,h:96
}
},{
filename:"status-box.png",
frame:{
w:1125,h:214
}
},{
filename:"title-box.png",frame:{
w:2E3,h:342
}
},{
filename:"time-bar-bg.png",frame:{
w:748,h:748
}
},{
filename:"next.png",frame:{
w:57,h:96
}
},{
filename:"bell-bg.png",frame:{
w:192,h:96
}
}]
})
});
ig.baked=!0;

ig.module("game.atlas.splash").requires("game.atlas.all-atlas-data").defines(function(){
ReadAtlas.inject({
splash:[{
filename:"desktop/bar-bg.png",frame:{
w:348,h:27
}
},{
filename:"desktop/bar-fill.png",frame:{
w:338,h:19
}
},{
filename:"desktop/logo.png",frame:{
w:220,h:224
}
},{
filename:"mobile/logo.png",frame:{
w:392,h:396
}
},{
filename:"mobile/cover.png",frame:{
w:540,h:960
}
}]
})
});
ig.baked=!0;

ig.module("game.atlas.symbols").requires("game.atlas.all-atlas-data").defines(function(){
ReadAtlas.inject({
symbols:[{
filename:"aumkara.png",frame:{
w:467,h:482
}
},{
filename:"chatra.png",frame:{
w:423,h:596
}
},{
filename:"dharmachakra.png",frame:{
w:574,h:572
}
},{
filename:"gaur-matsya.png",frame:{
w:505,h:582
}
},{
filename:"ghanta.png",frame:{
w:256,h:589
}
},{
filename:"hamsa.png",frame:{
w:735,h:581
}
},{
filename:"icons/aumkara.png",frame:{
w:141,h:144
}
},{
filename:"icons/chatra.png",frame:{
w:127,h:178
}
},{
filename:"icons/dharmachakra.png",
frame:{
w:172,h:172
}
},{
filename:"icons/gaur-matsya.png",frame:{
w:151,h:174
}
},{
filename:"icons/ghanta.png",frame:{
w:76,h:177
}
},{
filename:"icons/hamsa.png",frame:{
w:221,h:175
}
},{
filename:"icons/mandala.png",frame:{
w:160,h:160
}
},{
filename:"icons/padma.png",frame:{
w:178,h:128
}
},{
filename:"icons/shankha.png",frame:{
w:153,h:124
}
},{
filename:"icons/shrivatsa.png",frame:{
w:172,h:135
}
},{
filename:"mandala.png",frame:{
w:536,h:536
}
},{
filename:"padma.png",frame:{
w:594,h:426
}
},{
filename:"shankha.png",frame:{
w:507,
h:414
}
},{
filename:"shrivatsa.png",frame:{
w:576,h:447
}
}]
})
});
ig.baked=!0;

ig.module("game.add-on.state-addon").requires("impact.game","game.add-on.storage","game.add-on.random-generator","game.add-on.math","game.add-on.image","game.add-on.entity","game.add-on.entity-properties","game.add-on.image-properties","game.add-on.raw-image","game.add-on.add-sprite","game.add-on.add-group","game.add-on.add-image","game.add-on.add-text","game.entities.objects.click-btn","game.entities.objects.timer-sign","game.entities.objects.pause-group","game.entities.objects.setting-group","game.entities.objects.result-group",
"game.add-on.transition","game.atlas.all-atlas-data","game.atlas.backgrounds","game.atlas.sprites","game.atlas.splash","game.atlas.symbols").defines(function(){
ig.Game.inject({
groups:[],addOnReady:!1,transition:null,init:function(){
this.centerX=ig.system.width/2;
this.centerY=ig.system.height/2;
this.gw=ig.system.width;
this.gh=ig.system.height;
this.rnd=new randomGenerator([(Date.now()*Math.random()).toString()]);
this.math=new MathCollection;
this.transition=new Transition;
this.transition.create();
this.dataStorage=
new EncryptedStorage;
this.gameData()
},gameData:function(){
this.countPeople=0;
this.symbolsName="aumkara chatra dharmachakra gaur-matsya ghanta hamsa mandala padma shankha shrivatsa".split(" ");
this.prepDur=[3,5,7,10];
this.bellInterval=[null,5,10,20];
this.meditateTime=5
},updateGroups:function(){
for(var b=0;
b<this.groups.length;
b++)this.groups[b].update()
},drawGroups:function(){
for(var b=0;
b<this.groups.length;
b++)this.groups[b].draw()
},update:function(){
this._levelToLoad&&(this.loadLevel(this._levelToLoad),
this._levelToLoad=null);
this.addOnReady?(this.updateGroups(),this.transition&&this.transition.update()):this.updateEntities();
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
this._rscreen.y=ig.system.getDrawPos(this.screen.y)/ig.system.scale;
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
},
parentPos:function(b){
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
var c=!0;
if(b.visible)for(var d=!1;
!d;
)b.groupParent?(b=b.groupParent,b.visible||(c=!1)):d=!0;
else c=!1;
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
},
checkZIndexChildren:function(b){
b=b.children;
for(var c=0;
c<b.length;
c++){
var d=b[c];
d.zIndex=this.tempZIndex;
this.tempZIndex++;
d.children&&0<d.children.length&&this.checkZIndexChildren(d)
}
},addGroup:function(b,c,d){
return ig.game.spawnEntity(EntityGroup,b,c,d)
},addSprite:function(b,c,d,e,f){
b=ig.game.spawnEntity(EntitySprite,b,c,f);
b.setProperties(d,e);
return b
},addImage:function(b,c,d,e){
b=new DrawImage(b,c,d,e);
b.checkProperties();
return b
},addText:function(b,c,d,e,f,l){
b=ig.game.spawnEntity(EntityText,
b,c,l);
b.inputProperty(d,e,f);
return b
},addButton:function(b,c,d,e,f){
b=ig.game.spawnEntity(EntityClickBtn,b,c,f);
b.setProperties(d,e);
return b
},addCircle:function(b,c,d,e,f){
b=ig.game.spawnEntity(EntityTimerSign,b,c,f);
b.setProperties(d,e);
return b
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
var c=
parseInt(b/60);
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
},upperCase:function(b){
return b[0].toUpperCase()+b.slice(1)
}
})
});
ig.baked=!0;

ig.module("plugins.tweener").requires("impact.timer","impact.game","game.add-on.state-addon").defines(function(){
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
else for(var l in d[b])this._propUpdate(l,c[b],d[b],e[b],f)
},update:function(){
if(!this._running)return!1;
if(this._settings.delay){
if(this._timer&&this._timer.delta()<this._settings.delay)return;
this._settings.delay=0;
this._timer.reset()
}this._startCallbackCalled&&
(this._settings.onStart(this._obj,this._value),this._startCallbackCalled=!1);
var b=(this._timer.delta()+this._elapsed)/this._settings.duration,b=1<b?1:b,c=this._settings.easing(b);
this._value=c;
for(var d in this._objDelta)this._propUpdate(d,this._obj,this._objStart,this._objDelta,c);
if(this._settings.onUpdate)this._settings.onUpdate(this._obj,this._value);
if(1<=b)if(0===this._loopIndex||!this._settings.loop){
this._running=this._started=!1;
this.value=0;
if(this._settings.onComplete)this._settings.onComplete(this._obj,
this._value);
if(!this._isEmptyArray(this._settings.chains))for(var e=0;
e<this._settings.chains.length;
e++)this._settings.chains[e].start();
ig.Tweener.removeTween(this)
}else if(this._settings.loop===ig.Tweener.Loop.Revert){
for(var f in this._objStart)this._propSet(f,this._objStart,this._obj);
this._elapsed=0;
this._timer.reset();
-1!=this._loopIndex&&this._loopIndex--
}else if(this._settings.loop===ig.Tweener.Loop.Reverse){
b={

};
c={

};
ig.merge(b,this._objEnd);
ig.merge(c,this._objStart);
ig.merge(this._objStart,
b);
ig.merge(this._objEnd,c);
for(e in this._objEnd)this._initDelta(e,this._objDelta,this._obj,this._objEnd);
this._elapsed=0;
this._timer.reset();
-1!=this._loopIndex&&this._loopIndex--
}
},pause:function(){
if(this._running&&(this._running=!1,this._timer&&this._timer.delta&&(this._elapsed+=this._timer.delta()),this._settings.onPause))this._settings.onPause(this._obj,this._value);
return this
},resume:function(){
if(this._started&&!this._running&&(this._running=!0,this._timer&&this._timer.delta&&this._timer.reset(),
this._settings.onResume))this._settings.onResume(this._obj,this._value);
return this
},stop:function(b){
b?(this._loopIndex=0,this._elapsed+=this._settings.duration,this._running=!0,this.update()):(this._running=this._started=!1,this.value=0,ig.Tweener.removeTween(this));
return this
},to:function(b,c){
ig.merge(this._props,b);
if(null!==c||void 0!==c)this._settings.duration=c;
return this
},delay:function(b){
this._settings.delay=b;
return this
},speed:function(b){
this._settings.duration=b;
return this
},easing:function(b){
this._settings.easing=
b;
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
},onResume:function(b){
this._settings.onResume=b;
return this
},onComplete:function(b){
this._settings.onComplete=b;
return this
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

ig.module("game.add-on.pointer").requires("game.entities.pointer-selector").defines(function(){
PointerControl=EntityPointerSelector.extend({
name:"Pointer",exists:!0,visible:!0,check:function(b){
b.inputEnabled&&ig.game.checkVisibility(b)&&this.objectArray.push(b)
},kill:function(){
this.parent();
this.exists=!1
}
})
});
ig.baked=!0;

ig.module("game.add-on.page-controller").requires("game.add-on.entity","game.add-on.pointer").defines(function(){
Controller=AddOnEntity.extend({
name:"Controller",localState:{

},isReady:!1,init:function(){
ig.global.wm||(ig.Tweener.clearTweens(),this.centerX=game().centerX,this.centerY=game().centerY,this.gw=game().gw,this.gh=game().gh,ig.game.addOnReady=!0,ig.game.groups=[this],this.gBG=ig.game.addGroup(0,0),this.gCont=ig.game.addGroup(0,0),this.gFront=ig.game.addGroup(0,0),this.gPointer=ig.game.addGroup(0,
0),ig.game.groups.push(this.gBG),ig.game.groups.push(this.gCont),ig.game.groups.push(this.gFront),ig.game.groups.push(this.gPointer),ig.game.checkZIndexGroups(),ig.game.controller=this,ig.game.pointer=ig.game.spawnEntity(PointerControl,ig.system.width/2,ig.system.height/2),this.gPointer.add(ig.game.pointer))
},fnGetState:function(b){
return b?void 0!==ig.game.states[b]?ig.game.states[b]:!1:ig.game.states
},fnGetLocalState:function(b){
return b?void 0!==this.localState[b]?this.localState[b]:!1:this.localState
},
onEndGame:function(){

},update:function(){
this.parent();
this.isReady||(this.isReady=!0,ig.game.transition&&ig.game.transition.open())
},kill:function(){
this.exists=!1;
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.controllers.cover-ctrl").requires("game.add-on.page-controller").defines(function(){
EntityCoverCtrl=Controller.extend({
name:"CoverCtrl",init:function(){
this.parent();
ig.global.wm||this.create()
},create:function(){
this.gInGame=ig.game.addGroup(0,0);
this.gCont.add(this.gInGame);
var b=ig.game.addSprite(this.centerX,this.centerY,"backgrounds","desktop/background");
b.anchor.setTo(0.5);
this.gBG.add(b);
this.bg=b;
b=ig.game.addGroup(this.centerX,0);
this.gInGame.add(b);
this.gTitle=
b;
var c=ig.game.addSprite(0,0,"sprites","title-box");
c.anchor.setTo(0.5);
c.setScale(0.5);
this.gTitle.add(c);
this.titleBox=c;
var d=ig.game.addText(c.x,c.y-3,_STRINGS.Game.CoverTitle,100,fonts.font2);
d.anchor.setTo(0.5);
d.fill="white";
this.gTitle.add(d);
this.showTitle=d;
b.y+=0.6*c.size.y;
b=ig.game.addSprite(this.centerX,b.y+0.5*c.size.y,"sprites","logo");
b.anchor.setTo(0.5);
b.setScale(0.45);
b.y+=0.55*b.size.y;
this.gInGame.add(b);
this.logo=b;
b=ig.game.addButton(this.centerX,this.gh,"sprites","button-red");

b.setScale(0.5);
b.y-=0.6*b.size.y;
b.onClick.add(function(b){
b.changePage(LevelDesktopMainmenu)
},this);
b.onRelease.add(function(b){
b.inputEnabled=!1
},this);
this.gInGame.add(b);
this.startBtn=b;
c=ig.game.addText(0,-3,_STRINGS.Buttons.taptostart,120,fonts.font2);
c.anchor.setTo(0.5);
c.fill="white";
b.addChild(c);
this.startTxt=c;
this.tweenReady=!1;
this.prepareTween()
},prepareTween:function(){
this.oriTitlePos={
x:this.gTitle.x,y:this.gTitle.y
};
this.gTitle.x=0.5*-this.titleBox.size.x;
this.orLogoPos={
x:this.logo.x,
y:this.logo.y
};
this.logo.x=this.gw+0.5*this.logo.size.x;
this.orBtnPos={
x:this.startBtn.x,y:this.startBtn.y
};
this.startBtn.x=0.5*-this.startBtn.size.x
},tweenIn:function(){
var b=new Tweener(this.gTitle);
b.to({
x:this.oriTitlePos.x
},0.5);
b.start();
b=new Tweener(this.logo);
b.to({
x:this.orLogoPos.x
},0.5);
b.start();
b=new Tweener(this.startBtn);
b.to({
x:this.orBtnPos.x
},0.5);
b.start()
},update:function(){
this.parent();
!ig.game.transition.isClosed&&!this.tweenReady&&(this.tweenReady=!0,this.tweenIn())
}
})
});

ig.baked=!0;

ig.module("game.levels.cover").requires("impact.image","game.entities.controllers.cover-ctrl").defines(function(){
LevelCover={
entities:[{
type:"EntityCoverCtrl",x:550,y:466
}],layer:[{
name:"background",width:16,height:9,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/desktop/background.png",repeat:!1,preRender:!0,distance:"1",tilesize:60,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
LevelCoverResources=[new ig.Image("media/graphics/backgrounds/desktop/background.png")]
});
ig.baked=!0;

ig.module("game.entities.controllers.desktop-mainmenu-ctrl").requires("game.add-on.page-controller").defines(function(){
EntityDesktopMainmenuCtrl=Controller.extend({
name:"DesktopMainmenuCtrl",init:function(){
this.parent();
ig.global.wm||this.create()
},create:function(){
this.tweenBtns=!1;
var b=ig.game.addGroup(0,0);
this.gCont.add(b);
this.gInGame=b;
b=ig.game.addSprite(this.centerX,this.centerY,"backgrounds","desktop/background");
b.anchor.setTo(0.5);
this.gBG.add(b);
this.bg=b;
var c=ig.game.addSprite(b.x,
b.y,"backgrounds","desktop/bg-white");
c.anchor.setTo(0.5);
c.inputEnabled=!0;
c.visible=!1;
this.gFront.add(c);
this.greyBg=c;
b=ig.game.addSprite(0,0,"sprites","nots");
b.anchor.setTo(0.5);
b.setScale(0.5);
b.x+=2*b.size.x;
b.y-=0.8*b.size.y;
c.addChild(b);
this.decor=b;
b=ig.game.spawnEntity(EntitySettingGroup,this.centerX,this.centerY);
this.gFront.add(b);
this.gSetting=b;
b.y-=0.5*b.height;
var d=ig.game.addButton(0.5*-c.size.x,0.5*c.size.y,"sprites","back-btn");
d.setScale(0.5);
d.x+=0.7*d.size.x;
d.y-=0.7*d.size.y;

d.onClick.add(b.tweenOut,b);
c.addChild(d);
this.backBtn=d;
c=ig.game.addGroup(this.centerX,0);
this.gInGame.add(c);
this.gTitle=c;
d=ig.game.addSprite(0,0,"sprites","title-box");
d.anchor.setTo(0.5);
d.setScale(0.5);
this.gTitle.add(d);
this.titleBox=d;
var e=ig.game.addText(d.x,d.y-3,_STRINGS.Game.CoverTitle,100,fonts.font2);
e.anchor.setTo(0.5);
e.fill="white";
this.gTitle.add(e);
this.showTitle=e;
c.y+=0.6*d.size.y;
d=ig.game.addButton(this.centerX,c.y+0.5*d.size.y,"sprites","button-white");
d.setScale(0.5);
d.onClick.add(function(b){
b.changePage(LevelDesktopSelectdur)
},
this);
d.onStartClick.add(this.onChangePage,this);
d.y+=0.75*d.size.y;
d.x-=0.55*d.size.x;
this.gInGame.add(d);
this.beginBtn=d;
e=ig.game.addText(0,-3,_STRINGS.Buttons.beginsession,100,fonts.font2);
e.anchor.setTo(0.5);
e.fill="#3677ad";
d.addChild(e);
c=ig.game.addButton(this.centerX,d.y,"sprites","button-white");
c.setScale(0.5);
c.x+=0.55*c.size.x;
c.onClick.add(b.actionThis,b);
c.onStartClick.add(function(){
this.gSetting.isActive||(this.greyBg.visible=!0,this.greyBg.alpha=0)
},this);
this.gInGame.add(c);
this.settingBtn=
c;
b=ig.game.addText(0,-3,_STRINGS.Buttons.settings,e.fontSize,fonts.font2);
b.anchor.setTo(0.5);
b.fill=e.fill;
c.addChild(b);
d=ig.game.addButton(d.x,d.y+1.2*d.size.y,"sprites","button-white");
d.setScale(0.5);
d.onClick.add(function(b){
b.changePage(LevelDesktopAchiev)
},this);
d.onStartClick.add(this.onChangePage,this);
this.gInGame.add(d);
this.achievBtn=d;
e=ig.game.addText(0,-3,_STRINGS.Buttons.accomplishments,b.fontSize,fonts.font2);
e.anchor.setTo(0.5);
e.fill=b.fill;
d.addChild(e);
c=ig.game.addButton(c.x,
d.y,"sprites","button-red");
c.setScale(0.5);
c.moreGames();
this.gInGame.add(c);
this.moreBtn=c;
b=ig.game.addText(0,-3,_STRINGS.Buttons.moreapps,b.fontSize,fonts.font2);
b.anchor.setTo(0.5);
b.fill="white";
c.addChild(b);
b=ig.game.addSprite(this.centerX,this.gh,"sprites","status-box");
b.anchor.setTo(0.5,1);
b.setScale(1,0.45);
this.gInGame.add(b);
this.footBar=b;
c=ig.game.rnd.integerInRange(1,16);
b=ig.game.addText(b.x,b.y-0.5*b.size.y,_STRINGS.Quotes["quote"+c],25,fonts.font1);
b.anchor.setTo(0.5);
b.align=
"center";
b.fill="white";
b.wordWrap=!0;
b.wordWrapWidth=0.7*this.gw;
b.lineSpacing=3;
this.gInGame.add(b);
this.prepareTween()
},onChangePage:function(){
this.greyBg.visible=!0;
this.greyBg.alpha=0;
this.backBtn.inputEnabled=!1;
this.moreBtn.hide()
},prepareTween:function(){
this.btns=[this.beginBtn,this.settingBtn,this.achievBtn];
_SETTINGS.MoreGames.Enabled&&(this.btns.push(this.moreBtn),this.moreBtn.hide());
for(var b=0;
b<this.btns.length;
b++){
var c=this.btns[b];
c.alpha=0;
c.visible=!1
}
},tweenButtons:function(){
for(var b=
0;
b<this.btns.length;
b++){
var c=this.btns[b],d=0.2*b;
(new Tweener(c)).to({
alpha:1
},0.2).delay(d).onStart(function(){
this.visible=!0
}.bind(c)).onComplete(function(){
"more-games"==this.name&&this.show()
}.bind(c)).start()
}
},update:function(){
this.parent();
this.isReady&&!ig.game.transition.isClosed&&!this.tweenBtns&&(this.tweenBtns=!0,this.tweenButtons())
}
})
});
ig.baked=!0;

ig.module("game.levels.desktop-mainmenu").requires("impact.image","game.entities.controllers.desktop-mainmenu-ctrl").defines(function(){
LevelDesktopMainmenu={
entities:[{
type:"EntityDesktopMainmenuCtrl",x:500,y:448
}],layer:[{
name:"background",width:16,height:9,linkWithCollision:!1,visible:!0,tilesetName:"media/graphics/backgrounds/desktop/bg-green.png",repeat:!1,preRender:!0,distance:"1",tilesize:60,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
LevelDesktopMainmenuResources=[new ig.Image("media/graphics/backgrounds/desktop/bg-green.png")]
});
ig.baked=!0;

ig.module("game.entities.controllers.desktop-selectdur-ctrl").requires("game.add-on.page-controller").defines(function(){
EntityDesktopSelectdurCtrl=Controller.extend({
init:function(){
this.parent();
ig.global.wm||this.create()
},create:function(){
this.tweenReady=!1;
this.gInGame=ig.game.addGroup(0,0);
this.gCont.add(this.gInGame);
var b=ig.game.addSprite(this.centerX,this.centerY,"backgrounds","desktop/bg-green");
b.anchor.setTo(0.5);
this.gBG.add(b);
this.bg=b;
b=ig.game.addSprite(this.centerX,this.centerY,
"backgrounds","desktop/bg-green");
b.anchor.setTo(0.5);
b.visible=!1;
b.inputEnabled=!0;
this.gFront.add(b);
this.greyBg=b;
b=ig.game.addText(this.centerX,0.2*this.gh,_STRINGS.Game.selectsession,70,fonts.font2);
b.anchor.setTo(0.5);
b.fill="#1b3249";
b.align="center";
b.updateText();
this.gInGame.add(b);
this.showTitle=b;
b=ig.game.addSprite(b.x+0.5*b.width,b.y-10,"sprites","clock");
b.anchor.setTo(0.5);
b.setScale(0.5);
b.x+=0.4*b.width;
this.gInGame.add(b);
this.clockIcon=b;
this.durBtns=[];
for(var b=[1,5,10,20],
c=0;
2>c;
c++)for(var d=0;
2>d;
d++){
var e=this.durBtns.length,f=ig.game.addButton(0,0,"sprites","button-white");
f.sessionDuration=60*b[e];
f.setScale(0.5);
f.onClick.add(function(b){
ig.game.meditateTime=b.sessionDuration;
b.changePage(LevelDesktopMeditation)
},this);
f.onStartClick.add(function(){
this.greyBg.visible=!0;
this.greyBg.alpha=0
},this);
this.gInGame.add(f);
f.x=this.centerX-0.55*f.size.x+1.1*d*f.size.x;
f.y=0.5*this.gh+1.2*c*f.size.y;
e=_t(_STRINGS.Game.min,b[e]);
e=ig.game.addText(0,-3,e,70,fonts.font1);

e.anchor.setTo(0.5);
e.fill="#537798";
f.addChild(e);
this.durBtns.push(f)
}b=ig.game.addButton(0,this.gh,"sprites","home-btn");
b.setScale(0.5);
b.x+=0.7*b.size.x;
b.y-=0.7*b.size.y;
b.onClick.add(function(b){
b.changePage(LevelDesktopMainmenu)
},this);
b.onStartClick.add(function(b){
b.inputEnabled=!1;
this.greyBg.visible=!0;
this.greyBg.alpha=0
},this);
this.gInGame.add(b);
this.homeBtn=b;
this.rePosSprites()
},rePosSprites:function(){
this.homeBtn.inputEnabled=!1;
this.oriTitle={
x:this.showTitle.x,y:this.showTitle.y
};

this.oriClock={
x:this.clockIcon.scale.x,y:this.clockIcon.scale.y
};
for(var b=0;
b<this.durBtns.length;
b++){
var c=this.durBtns[b];
c.alpha=0;
c.visible=!1
}this.showTitle.y=0.6*-this.showTitle.size.y;
this.clockIcon.setScale(0)
},startTween:function(){
this.homeBtn.inputEnabled=!0;
var b=ig.Tweener.Easing.Elastic.EaseOut,c=0;
(new Tweener(this.showTitle)).to({
y:this.oriTitle.y
},0.2).start();
c++;
(new Tweener(this.clockIcon.scale)).to({
x:this.oriClock.x,y:this.oriClock.y
},0.2).delay(0.2*c).easing(b).start();
c++;

for(b=0;
b<this.durBtns.length;
b++){
var d=this.durBtns[b],e=0.2*c;
c++;
(new Tweener(d)).to({
alpha:1
},0.2).delay(e).onStart(function(){
this.visible=!0
}.bind(d)).start()
}
},update:function(){
this.parent();
this.isReady&&!ig.game.transition.isClosed&&!this.tweenReady&&(this.tweenReady=!0,this.startTween())
}
})
});
ig.baked=!0;

ig.module("game.levels.desktop-selectdur").requires("impact.image","game.entities.controllers.desktop-selectdur-ctrl").defines(function(){
LevelDesktopSelectdur={
entities:[{
type:"EntityDesktopSelectdurCtrl",x:760,y:196
}],layer:[{
name:"background",width:16,height:9,linkWithCollision:!1,visible:!0,tilesetName:"media/graphics/backgrounds/desktop/bg-green.png",repeat:!1,preRender:!0,distance:"1",tilesize:60,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
LevelDesktopSelectdurResources=[new ig.Image("media/graphics/backgrounds/desktop/bg-green.png")]
});
ig.baked=!0;

ig.module("game.entities.controllers.desktop-meditation-ctrl").requires("game.add-on.page-controller").defines(function(){
EntityDesktopMeditationCtrl=Controller.extend({
init:function(){
this.parent();
ig.global.wm||this.create()
},create:function(){
this.timer=new ig.Timer;
this.tweenReady=!1;
this.fullCountDown=ig.game.prepDur[plRef.prepDur];
this.bellInterval=ig.game.bellInterval[plRef.bellDur];
this.lastInterval=plRef.bellDur;
this.meditateTime=this.cdSfx=this.countDownStart=0;
this.gameStart=!0;
this.gameOver=
this.gamePause=!1;
this.gInGame=ig.game.addGroup(0,0);
this.gCont.add(this.gInGame);
this.gPage1=ig.game.addGroup(0,0);
this.gInGame.add(this.gPage1);
this.gPage2=ig.game.addGroup(0,0);
this.gInGame.add(this.gPage2);
var b=ig.game.addSprite(this.centerX,this.centerY,"backgrounds","desktop/bg-dark");
b.anchor.setTo(0.5);
this.gBG.add(b);
this.bg=b;
b=ig.game.addSprite(this.centerX,this.centerY,"backgrounds","desktop/bg-dark");
b.anchor.setTo(0.5);
b.inputEnabled=!0;
b.visible=!1;
this.gFront.add(b);
this.greyBg=b;

b=ig.game.spawnEntity(EntityPauseGroup,this.centerX,this.centerY);
this.gFront.add(b);
this.gPause=b;
var c=ig.game.spawnEntity(EntityResultGroup,this.centerX,this.centerY);
this.gFront.add(c);
this.gResult=c;
c=ig.game.addText(this.centerX,0.12*this.gh,_STRINGS.Game.readytxt,70,fonts.font2);
c.anchor.setTo(0.5);
c.fill="white";
this.gPage1.add(c);
this.showTitle=c;
c=ig.game.addGroup(this.centerX,0.55*this.gh);
this.gPage1.add(c);
this.gStart=c;
var d=ig.game.addCircle(0,0,"sprites","time-bar-bg");
d.setScale(0.4);

d.lineWidth=50;
d.circleFill="#ef6767";
this.gStart.add(d);
this.startSign=d;
d=ig.game.addGroup(0,0);
c.add(d);
this.gStartTime=d;
var e=ig.game.addText(0,0,this.fullCountDown+"",100,fonts.font1);
e.anchor.setTo(0.5,0);
e.fill="white";
d.add(e);
this.showStartTime=e;
e=ig.game.addText(0,1*e.height,_STRINGS.Game.sec,50,fonts.font1);
e.anchor.setTo(0.5,0);
e.fill="white";
d.add(e);
this.secTxt=e;
d.y-=0.5*d.height;
d=ig.game.addButton(0,this.gh,"sprites","back-btn");
d.setScale(0.5);
d.onStartClick.add(function(b){
this.gamePause=
!0;
b.inputEnabled=!1
},this);
d.onClick.add(function(b){
b.changePage(LevelDesktopSelectdur)
},this);
d.x+=0.7*d.size.x;
d.y-=0.7*d.size.y;
this.gPage1.add(d);
this.backBtn=d;
e=ig.game.rnd.integerInRange(1,16);
e=ig.game.addText(this.centerX,0.12*this.gh,_STRINGS.Quotes["quote"+e],25,fonts.font1);
e.anchor.setTo(0.5);
e.fill="white";
e.align="center";
e.wordWrap=!0;
e.wordWrapWidth=0.9*this.gw;
e.lineSpacing=5;
this.gPage2.add(e);
this.showQuote=e;
c=ig.game.addGroup(c.x,c.y);
this.gPage2.add(c);
this.gMedTime=c;
e=ig.game.addCircle(0,
0,"sprites","time-bar-bg");
e.setScale(0.4);
e.lineWidth=50;
e.circleFill="#78cb9a";
c.add(e);
this.medTimer=e;
e=ig.game.countMin(ig.game.meditateTime);
e=ig.game.addText(0,-3,e,80,fonts.font1);
e.anchor.setTo(0.5);
e.fill="white";
c.add(e);
this.showMedTime=e;
c=ig.game.addButton(this.gw,d.y,"sprites","pause-btn");
c.setScale(0.5);
c.x-=0.7*c.size.x;
c.onStartClick.add(function(){
this.gamePause=!0
},this);
c.onClick.add(b.actionThis,b);
this.gPage2.add(c);
this.pauseBtn=c;
this.prepareTween()
},prepareTween:function(){
this.oriTitle=
{
x:this.showTitle.x,y:this.showTitle.y
};
this.oriBack={
x:this.backBtn.x,y:this.backBtn.y
};
this.showTitle.y=0.6*-this.showTitle.height;
this.gStart.alpha=0;
this.backBtn.y=this.gh+0.7*this.backBtn.size.y;
this.gPage2.visible=!1;
this.gPage2.alpha=0;
this.startSign.startCounting=!0;
this.startSign.circleQuadrant=360;
this.medTimer.startCounting=!0;
this.medTimer.circleQuadrant=360;
this.backBtn.inputEnabled=!1
},tweenStartIn:function(){
(new Tweener(this.showTitle)).to({
y:this.oriTitle.y
},0.5).start();
(new Tweener(this.backBtn)).to({
y:this.oriBack.y
},
0.5).onComplete(function(){
this.inputEnabled=!0
}.bind(this.backBtn)).start();
(new Tweener(this.gStart)).to({
alpha:1
},0.5).delay(0.5).onComplete(function(){
this.timer=new ig.Timer;
this.countDownStart=this.fullCountDown;
this.startSign.startCounting=!0
}.bind(this)).start()
},tweenStartOut:function(){
(new Tweener(this.gPage1)).to({
alpha:0
},0.5).onComplete(function(){
this.visible=!1
}.bind(this.gPage1)).start();
(new Tweener(this.gPage2)).to({
alpha:1
},0.5).onStart(function(){
this.visible=!0
}.bind(this.gPage2)).onComplete(function(){
this.timer=
new ig.Timer;
this.meditateTime=ig.game.meditateTime;
this.medTimer.startCounting=!0
}.bind(this)).start()
},cdStart:function(){
if(0<this.countDownStart){
var b=this.timer.tick();
this.countDownStart-=b;
this.cdSfx-=b;
0>=this.cdSfx&&(b=ig.soundHandler.sfxPlayer.soundList.countdown,ig.soundHandler.sfxPlayer.play(b),this.cdSfx=1);
this.startSign.circleQuadrant=360*(this.countDownStart/this.fullCountDown);
0>=this.countDownStart&&(this.countDownStart=0,b=ig.soundHandler.sfxPlayer.soundList.bell,ig.soundHandler.sfxPlayer.play(b),
this.startSign.circleQuadrant=0,this.startSign.startCounting=!1,this.tweenStartOut());
b=ig.game.countSec(this.countDownStart);
this.showStartTime.setText(b)
}
},medStart:function(){
if(0<this.meditateTime){
var b=this.timer.tick();
this.meditateTime-=b;
this.medTimer.circleQuadrant=360*(this.meditateTime/ig.game.meditateTime);
0>=this.meditateTime&&(this.meditateTime=0,this.medTimer.circleQuadrant=0,this.medTimer.startCounting=!1,this.gResult.create());
var c=ig.game.countMin(this.meditateTime);
this.showMedTime.setText(c);

0<plRef.bellDur&&(this.bellInterval-=b,0>=this.bellInterval&&(this.bellInterval=ig.game.bellInterval[plRef.bellDur],ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.bell)))
}
},update:function(){
this.parent();
this.isReady&&!this.tweenReady&&(this.tweenReady=!0,this.tweenStartIn());
this.gameStart&&!this.gamePause&&!this.gameOver&&(this.cdStart(),this.medStart())
}
})
});
ig.baked=!0;

ig.module("game.levels.desktop-meditation").requires("impact.image","game.entities.controllers.desktop-meditation-ctrl").defines(function(){
LevelDesktopMeditation={
entities:[{
type:"EntityDesktopMeditationCtrl",x:1252,y:-984
}],layer:[{
name:"background",width:16,height:9,linkWithCollision:!1,visible:!0,tilesetName:"media/graphics/backgrounds/desktop/bg-dark.png",repeat:!1,preRender:!0,distance:"1",tilesize:60,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
LevelDesktopMeditationResources=[new ig.Image("media/graphics/backgrounds/desktop/bg-dark.png")]
});
ig.baked=!0;

ig.module("game.entities.controllers.desktop-achiev-ctrl").requires("game.add-on.page-controller").defines(function(){
EntityDesktopAchievCtrl=Controller.extend({
init:function(){
this.parent();
ig.global.wm||this.create()
},create:function(){
this.gInGame=ig.game.addGroup(0,0);
this.gCont.add(this.gInGame);
var b=ig.game.addSprite(this.centerX,this.centerY,"backgrounds","desktop/bg-green");
b.anchor.setTo(0.5);
this.gBG.add(b);
this.bg=b;
b=ig.game.addSprite(this.centerX,this.centerY,"backgrounds","desktop/bg-white");

b.anchor.setTo(0.5);
b.inputEnabled=!0;
b.visible=!1;
this.gFront.add(b);
this.greyBg=b;
b=ig.game.addText(this.centerX,0.03*this.gh,_STRINGS.Game.achievtitle,70,fonts.font2);
b.anchor.setTo(0.5,0);
b.fill="#182d47";
this.gInGame.add(b);
this.showTitle=b;
var c=ig.game.addSprite(this.centerX,b.y+b.size.y,"sprites","achiev-box");
c.anchor.setTo(0.5);
c.setScale(0.5);
c.y+=0.9*c.size.y;
c.x-=0.55*c.size.x;
this.gInGame.add(c);
this.sessionBox=c;
var d=_STRINGS.Game.sessions,b=_t(d,plRef.totalMed),b=ig.game.addText(0,
-3,b,60,fonts.font1);
b.anchor.setTo(0.5);
b.fill="#144572";
c.addChild(b);
this.showTotSession=b;
c=ig.game.addSprite(c.x+1.1*c.size.x,c.y,"sprites","achiev-box");
c.anchor.setTo(0.5);
c.setScale(0.5);
this.gInGame.add(c);
this.timeBox=c;
var d=_STRINGS.Game.totaltime,e=ig.game.decideHHMMSS(plRef.totalMedTime),d=_t(d,e.h,e.m),d=ig.game.addText(0,-3,d,b.fontSize,fonts.font1);
d.anchor.setTo(0.5);
d.fill=b.fill;
c.addChild(d);
this.showTotTime=d;
b=ig.game.addText(this.centerX,c.y+0.7*c.size.y,_STRINGS.Game.symbolreceiver,
40,fonts.font1);
b.anchor.setTo(0.5,0);
b.fill="#144572";
this.gInGame.add(b);
this.subTitle=b;
this.achievements=[];
for(c=0;
2>c;
c++)for(d=0;
5>d;
d++){
e=ig.game.addButton(0,0,"sprites","achiev-box2");
e.setScale(0.5);
e.inputEnabled=!1;
this.gInGame.add(e);
e.x=this.centerX-2.2*e.size.x+1.1*d*e.size.x;
e.y=b.y+b.height+0.7*e.size.y+1.1*c*e.size.y;
var f=ig.game.addText(0,-3,"?",100,fonts.font1);
f.anchor.setTo(0.5);
f.fill="#144572";
e.addChild(f);
e.emptySign=f;
this.achievements.push(e)
}b=ig.game.addButton(0,this.gh,
"sprites","back-btn");
b.setScale(0.5);
b.onClick.add(function(b){
b.changePage(LevelDesktopMainmenu)
},this);
b.onStartClick.add(function(b){
b.inputEnabled=!1;
this.greyBg.visible=!0;
this.greyBg.alpha=0
},this);
b.x+=0.7*b.size.x;
b.y-=0.7*b.size.y;
this.gInGame.add(b);
this.backBtn=b;
this.setAchievments();
this.createSymbolDesc();
this.preparePAge()
},preparePAge:function(){
this.tweenReady=this.backBtn.inputEnabled=!1
},pageReady:function(){
this.backBtn.inputEnabled=!0;
for(var b=0;
b<this.achievements.length;
b++){
var c=
this.achievements[b];
b<plRef.symbolsUnlocked.length&&(c.inputEnabled=!0)
}
},createSymbolDesc:function(){
var b=ig.game.addGroup(this.centerX,this.centerY);
this.gCont.add(b);
this.gDesc=b;
var c=ig.game.addSprite(0,0,"backgrounds","desktop/bg-white");
c.anchor.setTo(0.5);
c.inputEnabled=!0;
b.add(c);
this.descBg=c;
c=ig.game.addGroup(0,0);
b.add(c);
this.gSymbols=c;
var d=ig.game.addText(0,0,ig.game.symbolsName[0],70,fonts.font2);
d.anchor.setTo(0.5,0);
d.fill="#ef6767";
c.add(d);
this.symbolName=d;
d=ig.game.addSprite(0,
d.size.y,"symbols","Aumkara");
d.anchor.setTo(0.5,0);
d.setScale(0.5);
d.y+=0.1*d.size.y;
c.add(d);
this.symbolIcon=d;
d=ig.game.addText(0,d.y+1.1*d.size.y,_STRINGS.Symbols.symbol0,30,fonts.font1);
d.anchor.setTo(0.5,0);
d.fill="#6283a1";
d.align="center";
d.wordWrap=!0;
d.wordWrapWidth=0.5*this.gw;
d.lineSpacing=3;
c.add(d);
this.symbolDesc=d;
c=ig.game.addButton(-this.centerX,this.centerY,"sprites","back-btn");
c.setScale(0.5);
c.x+=0.7*c.size.x;
c.y-=0.7*c.size.y;
c.onClick.add(this.descOut,this);
b.add(c);
this.closeBtn=
c;
b.visible=!1;
b.alpha=0;
this.descReady=!1
},descIn:function(b){
if(!this.descReady){
this.descReady=!0;
this.closeBtn.inputEnabled=!0;
var c=ig.game.upperCase(ig.game.symbolsName[b.symbolId]);
this.symbolName.setText(c);
this.symbolIcon.setFrame("symbols",ig.game.symbolsName[b.symbolId]);
this.symbolDesc.setText(_STRINGS.Symbols["symbol"+b.symbolId]);
this.gDesc.visible=!0;
(new Tweener(this.gDesc)).to({
alpha:1
},0.3).start()
}
},descOut:function(){
this.descReady&&(this.descReady=!1,this.closeBtn.inputEnabled=
!1,(new Tweener(this.gDesc)).to({
alpha:0
},0.3).onComplete(function(){
this.visible=!1
}.bind(this.gDesc)).start())
},setAchievments:function(){
for(var b=0;
b<this.achievements.length;
b++){
var c=this.achievements[b];
if(b<plRef.symbolsUnlocked.length){
c.onClick.add(this.descIn,this);
c.onStartClick.add(function(){
this.gDesc.visible=!0;
this.gDesc.alpha=0
},this);
var d=plRef.symbolsUnlocked[b],e=ig.game.symbolsName[d];
c.emptySign.visible=!1;
c.symbolId=d;
d=ig.game.addSprite(0,0,"symbols","icons/"+e);
d.anchor.setTo(0.5);

c.addChild(d)
}
}
},update:function(){
this.parent();
this.symbolDesc.y=this.symbolIcon.y+1.1*this.symbolIcon.size.y;
this.gSymbols.y=0.5*-this.gSymbols.size.y;
!ig.game.transition.isClosed&&!this.tweenReady&&(this.tweenReady=!0,this.pageReady())
}
})
});
ig.baked=!0;

ig.module("game.levels.desktop-achiev").requires("impact.image","game.entities.controllers.desktop-achiev-ctrl").defines(function(){
LevelDesktopAchiev={
entities:[{
type:"EntityDesktopAchievCtrl",x:1256,y:60
}],layer:[{
name:"background",width:16,height:9,linkWithCollision:!1,visible:!0,tilesetName:"media/graphics/backgrounds/desktop/bg-green.png",repeat:!1,preRender:!0,distance:"1",tilesize:60,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
LevelDesktopAchievResources=[new ig.Image("media/graphics/backgrounds/desktop/bg-green.png")]
});
ig.baked=!0;

ig.module("game.entities.controllers.mobile-cover-ctrl").requires("game.add-on.page-controller").defines(function(){
EntityMobileCoverCtrl=Controller.extend({
name:"Mobile-Cover",init:function(){
this.parent();
ig.global.wm||this.create()
},create:function(){
this.gInGame=ig.game.addGroup(0,0);
this.gCont.add(this.gInGame);
var b=ig.game.addSprite(this.centerX,this.centerY,"backgrounds","mobile/background");
b.anchor.setTo(0.5);
this.gInGame.add(b);
this.bg=b;
b=ig.game.addGroup(this.centerX,0.2*this.gh);
this.gInGame.add(b);

this.gTitle=b;
b=ig.game.addSprite(0,0,"sprites","title-box");
b.anchor.setTo(0.5);
b.setScale(0.5);
this.gTitle.add(b);
this.titleBox=b;
b=ig.game.addText(b.x,b.y-3,_STRINGS.Game.CoverTitle,100,fonts.font2);
b.anchor.setTo(0.5);
b.fill="white";
this.gTitle.add(b);
this.showTitle=b;
b=ig.game.addSprite(this.centerX,0.53*this.gh,"sprites","logo");
b.anchor.setTo(0.5);
b.setScale(0.8);
this.gInGame.add(b);
this.logo=b;
b=ig.game.addButton(this.centerX,0.88*this.gh,"sprites","button-red");
b.setScale(0.5);
b.y-=0.6*b.size.y;

b.onClick.add(function(b){
b.changePage(LevelMobileMainmenu)
},this);
b.onStartClick.add(function(b){
b.inputEnabled=!1
},this);
this.gInGame.add(b);
this.startBtn=b;
var c=ig.game.addText(0,-3,_STRINGS.Buttons.taptostart,120,fonts.font2);
c.anchor.setTo(0.5);
c.fill="white";
b.addChild(c);
this.startTxt=c;
this.tweenReady=!1;
this.prepareTween()
},prepareTween:function(){
this.oriTitlePos={
x:this.gTitle.x,y:this.gTitle.y
};
this.gTitle.x=0.5*-this.titleBox.size.x;
this.orLogoPos={
x:this.logo.x,y:this.logo.y
};
this.logo.x=
this.gw+0.5*this.logo.size.x;
this.orBtnPos={
x:this.startBtn.x,y:this.startBtn.y
};
this.startBtn.x=0.5*-this.startBtn.size.x
},tweenIn:function(){
var b=new Tweener(this.gTitle);
b.to({
x:this.oriTitlePos.x
},0.3);
b.start();
b=new Tweener(this.logo);
b.to({
x:this.orLogoPos.x
},0.3);
b.start();
b=new Tweener(this.startBtn);
b.to({
x:this.orBtnPos.x
},0.3);
b.start()
},update:function(){
this.parent();
!ig.game.transition.isClosed&&!this.tweenReady&&(this.tweenReady=!0,this.tweenIn())
}
})
});
ig.baked=!0;

ig.module("game.levels.mobile-cover").requires("impact.image","game.entities.controllers.mobile-cover-ctrl").defines(function(){
LevelMobileCover={
entities:[{
type:"EntityMobileCoverCtrl",x:1228,y:84
}],layer:[{
name:"background",width:9,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/desktop/background.png",repeat:!1,preRender:!0,distance:"1",tilesize:60,foreground:!1,data:[[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,
0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0]]
}]
};
LevelMobileCoverResources=[new ig.Image("media/graphics/backgrounds/desktop/background.png")]
});
ig.baked=!0;

ig.module("game.entities.controllers.mobile-mainmenu-ctrl").requires("game.add-on.page-controller").defines(function(){
EntityMobileMainmenuCtrl=Controller.extend({
init:function(){
this.parent();
ig.global.wm||this.create()
},create:function(){
var b=ig.game.addGroup(0,0);
this.gCont.add(b);
this.gInGame=b;
b=ig.game.addSprite(this.centerX,this.centerY,"backgrounds","mobile/background");
b.anchor.setTo(0.5);
this.gBG.add(b);
this.bg=b;
var c=ig.game.addSprite(b.x,b.y,"backgrounds","mobile/bg-white");
c.anchor.setTo(0.5);

c.inputEnabled=!0;
c.visible=!1;
this.gFront.add(c);
this.greyBg=c;
b=ig.game.addSprite(0,0,"sprites","nots");
b.anchor.setTo(0.5);
b.setScale(0.5);
b.x+=1.2*b.size.x;
b.y-=1.9*b.size.y;
c.addChild(b);
this.decor=b;
b=ig.game.spawnEntity(EntitySettingGroup,this.centerX,this.centerY);
this.gFront.add(b);
this.gSetting=b;
b.y-=0.5*b.height;
var d=ig.game.addButton(0,0.5*c.size.y,"sprites","button-red");
d.setScale(0.5);
d.y-=1.2*d.size.y;
d.onClick.add(b.tweenOut,b);
c.addChild(d);
this.backBtn=d;
c=ig.game.addText(0,-3,
_STRINGS.Buttons.back,120,fonts.font2);
c.anchor.setTo(0.5);
c.fill="white";
d.addChild(c);
c=ig.game.addGroup(this.centerX,0.2*this.gh);
this.gInGame.add(c);
this.gTitle=c;
d=ig.game.addSprite(0,0,"sprites","title-box");
d.anchor.setTo(0.5);
d.setScale(0.5);
this.gTitle.add(d);
this.titleBox=d;
var e=ig.game.addText(d.x,d.y-3,_STRINGS.Game.CoverTitle,100,fonts.font2);
e.anchor.setTo(0.5);
e.fill="white";
this.gTitle.add(e);
this.showTitle=e;
d=ig.game.addButton(this.centerX,c.y+0.5*d.size.y,"sprites","button-white");

d.setScale(0.5);
d.onClick.add(function(b){
b.changePage(LevelMobileSelectdur)
},this);
d.onStartClick.add(this.onChangePage,this);
d.y+=0.75*d.size.y;
this.gInGame.add(d);
this.beginBtn=d;
c=ig.game.addText(0,-3,_STRINGS.Buttons.beginsession,100,fonts.font2);
c.anchor.setTo(0.5);
c.fill="#3677ad";
d.addChild(c);
d=ig.game.addButton(d.x,d.y+1.2*d.size.y,"sprites","button-white");
d.setScale(0.5);
d.onClick.add(function(b){
b.changePage(LevelMobileAchiev)
},this);
d.onStartClick.add(this.onChangePage,this);
this.gInGame.add(d);

this.achievBtn=d;
e=ig.game.addText(0,-3,_STRINGS.Buttons.accomplishments,c.fontSize,fonts.font2);
e.anchor.setTo(0.5);
e.fill=c.fill;
d.addChild(e);
d=ig.game.addButton(this.centerX,d.y+1.2*d.size.y,"sprites","button-white");
d.setScale(0.5);
d.onClick.add(b.actionThis,b);
d.onStartClick.add(function(){
this.gSetting.isActive||(this.greyBg.visible=!0,this.greyBg.alpha=0)
},this);
this.gInGame.add(d);
this.settingBtn=d;
b=ig.game.addText(0,-3,_STRINGS.Buttons.settings,c.fontSize,fonts.font2);
b.anchor.setTo(0.5);

b.fill=c.fill;
d.addChild(b);
c=ig.game.addButton(d.x,d.y+1.2*d.size.y,"sprites","button-red");
c.setScale(0.5);
c.moreGames();
this.gInGame.add(c);
this.moreBtn=c;
b=ig.game.addText(0,-3,_STRINGS.Buttons.moreapps,b.fontSize,fonts.font2);
b.anchor.setTo(0.5);
b.fill="white";
c.addChild(b);
b=ig.game.addSprite(this.centerX,0.8*this.gh,"sprites","status-box");
b.anchor.setTo(0.5,0);
b.setScale(0.5);
this.gInGame.add(b);
this.footBar=b;
c=ig.game.rnd.integerInRange(1,16);
b=ig.game.addText(b.x,b.y+0.5*b.size.y-3,_STRINGS.Quotes["quote"+
c],25,fonts.font1);
b.anchor.setTo(0.5);
b.align="center";
b.fill="white";
b.wordWrap=!0;
b.wordWrapWidth=0.9*this.gw;
b.lineSpacing=3;
this.gInGame.add(b);
this.tweenBtns=!1;
this.prepareTween()
},onChangePage:function(){
this.greyBg.visible=!0;
this.greyBg.alpha=0;
this.backBtn.inputEnabled=!1;
this.moreBtn.hide()
},prepareTween:function(){
this.btns=[this.beginBtn,this.achievBtn,this.settingBtn];
_SETTINGS.MoreGames.Enabled&&(this.btns.push(this.moreBtn),this.moreBtn.hide());
for(var b=0;
b<this.btns.length;
b++){
var c=
this.btns[b];
c.alpha=0;
c.visible=!1
}
},tweenButtons:function(){
for(var b=0;
b<this.btns.length;
b++){
var c=this.btns[b],d=0.2*b;
(new Tweener(c)).to({
alpha:1
},0.2).delay(d).onStart(function(){
this.visible=!0
}.bind(c)).onComplete(function(){
"more-games"==this.name&&this.show()
}.bind(c)).start()
}
},update:function(){
this.parent();
this.isReady&&!ig.game.transition.isClosed&&!this.tweenBtns&&(this.tweenBtns=!0,this.tweenButtons())
}
})
});
ig.baked=!0;

ig.module("game.levels.mobile-mainmenu").requires("impact.image","game.entities.controllers.mobile-mainmenu-ctrl").defines(function(){
LevelMobileMainmenu={
entities:[{
type:"EntityMobileMainmenuCtrl",x:1152,y:60
}],layer:[{
name:"background",width:9,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/mobile/background.png",repeat:!1,preRender:!0,distance:"1",tilesize:60,foreground:!1,data:[[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,
0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0]]
}]
};
LevelMobileMainmenuResources=[new ig.Image("media/graphics/backgrounds/mobile/background.png")]
});
ig.baked=!0;

ig.module("game.entities.controllers.mobile-achiev-ctrl").requires("game.add-on.page-controller").defines(function(){
EntityMobileAchievCtrl=Controller.extend({
init:function(){
this.parent();
ig.global.wm||this.create()
},create:function(){
var b=ig.game.addGroup(0,0);
this.gCont.add(b);
this.gInGame=b;
var c=ig.game.addSprite(this.centerX,this.centerY,"backgrounds","mobile/bg-green");
c.anchor.setTo(0.5);
this.gBG.add(c);
this.bg=c;
this.greyBg=ig.game.addSprite(this.centerX,this.centerY,"backgrounds","mobile/bg-green");

this.greyBg.anchor.setTo(0.5);
this.greyBg.visible=!1;
this.greyBg.inputEnabled=!0;
this.gFront.add(this.greyBg);
c=ig.game.addText(this.centerX,0.03*this.gh,_STRINGS.Game.achievtitle,70,fonts.font2);
c.anchor.setTo(0.5,0);
c.fill="#182d47";
c.wordWrap=!0;
c.wordWrapWidth=0.3*this.gw;
c.align="center";
c.updateText();
this.gInGame.add(c);
this.showTitle=c;
var d=ig.game.addSprite(this.centerX,c.y+c.size.y,"sprites","achiev-box");
d.anchor.setTo(0.5);
d.setScale(0.5);
d.y+=0.9*d.size.y;
this.gInGame.add(d);
this.sessionBox=
d;
var e=_STRINGS.Game.sessions,c=_t(e,plRef.totalMed),c=ig.game.addText(0,-3,c,60,fonts.font1);
c.anchor.setTo(0.5);
c.fill="#144572";
d.addChild(c);
this.showTotSession=c;
d=ig.game.addSprite(d.x,d.y+1.4*d.size.y,"sprites","achiev-box");
d.anchor.setTo(0.5);
d.setScale(0.5);
this.gInGame.add(d);
this.timeBox=d;
var e=_STRINGS.Game.totaltime,f=ig.game.decideHHMMSS(plRef.totalMedTime),e=_t(e,f.h,f.m),e=ig.game.addText(0,-3,e,c.fontSize,fonts.font1);
e.anchor.setTo(0.5);
e.fill=c.fill;
d.addChild(e);
this.showTotTime=
e;
c=ig.game.addText(this.centerX,d.y+0.9*d.size.y,_STRINGS.Game.symbolreceiver,40,fonts.font1);
c.anchor.setTo(0.5,0);
c.fill="#144572";
this.gInGame.add(c);
this.subTitle=c;
this.achievements=[];
for(d=0;
2>d;
d++)for(e=0;
5>e;
e++){
f=ig.game.addButton(0,0,"sprites","achiev-box2");
f.setScale(0.5);
f.inputEnabled=!1;
this.gInGame.add(f);
f.x=this.centerX-2.2*f.size.x+1.1*e*f.size.x;
f.y=c.y+c.height+0.7*f.size.y+1.1*d*f.size.y;
var l=ig.game.addText(0,-3,"?",100,fonts.font1);
l.anchor.setTo(0.5);
l.fill="#144572";

f.addChild(l);
f.emptySign=l;
this.achievements.push(f)
}c=ig.game.addButton(this.centerX,0.86*this.gh,"sprites","button-red");
c.setScale(0.5);
c.onClick.add(function(b){
b.changePage(LevelMobileMainmenu)
},this);
c.onStartClick.add(function(b){
b.inputEnabled=!1;
this.greyBg.visible=!0;
this.greyBg.alpha=0
},this);
b.add(c);
this.backBtn=c;
b=ig.game.addText(0,-3,_STRINGS.Buttons.home,120,fonts.font2);
b.anchor.setTo(0.5);
b.fill="white";
c.addChild(b);
this.setAchievments();
this.createSymbolDesc();
this.preparePAge()
},
preparePAge:function(){
this.tweenReady=this.backBtn.inputEnabled=!1
},pageReady:function(){
this.backBtn.inputEnabled=!0;
for(var b=0;
b<this.achievements.length;
b++){
var c=this.achievements[b];
b<plRef.symbolsUnlocked.length&&(c.inputEnabled=!0)
}
},createSymbolDesc:function(){
var b=ig.game.addGroup(this.centerX,this.centerY);
this.gCont.add(b);
this.gDesc=b;
var c=ig.game.addSprite(0,0,"backgrounds","mobile/bg-white");
c.anchor.setTo(0.5);
c.inputEnabled=!0;
b.add(c);
this.descBg=c;
c=ig.game.addGroup(0,0);
b.add(c);

this.gSymbols=c;
var d=ig.game.addText(0,0,ig.game.symbolsName[0],70,fonts.font2);
d.anchor.setTo(0.5,0);
d.fill="#ef6767";
c.add(d);
this.symbolName=d;
d=ig.game.addSprite(0,d.size.y,"symbols","Aumkara");
d.anchor.setTo(0.5,0);
d.setScale(0.5);
d.y+=0.2*d.size.y;
c.add(d);
this.symbolIcon=d;
d=ig.game.addText(0,d.y+1.2*d.size.y,_STRINGS.Symbols.symbol0,30,fonts.font1);
d.anchor.setTo(0.5,0);
d.fill="#6283a1";
d.align="center";
d.wordWrap=!0;
d.wordWrapWidth=0.5*this.gw;
d.lineSpacing=3;
c.add(d);
this.symbolDesc=d;

d=ig.game.addButton(0,0,"sprites","button-red");
d.setScale(0.5);
d.onClick.add(this.descOut,this);
c.add(d);
this.closeBtn=d;
c=ig.game.addText(0,0,_STRINGS.Buttons.back,120,fonts.font2);
c.anchor.setTo(0.5);
c.fill="white";
d.addChild(c);
b.visible=!1;
b.alpha=0;
this.descReady=!1
},descIn:function(b){
if(!this.descReady){
this.descReady=!0;
this.closeBtn.inputEnabled=!0;
var c=ig.game.upperCase(ig.game.symbolsName[b.symbolId]);
this.symbolName.setText(c);
this.symbolIcon.setFrame("symbols",ig.game.symbolsName[b.symbolId]);

this.symbolDesc.setText(_STRINGS.Symbols["symbol"+b.symbolId]);
(new Tweener(this.gDesc)).to({
alpha:1
},0.3).start()
}
},descOut:function(){
this.descReady&&(this.descReady=!1,this.closeBtn.inputEnabled=!1,(new Tweener(this.gDesc)).to({
alpha:0
},0.3).onComplete(function(){
this.visible=!1
}.bind(this.gDesc)).start())
},setAchievments:function(){
for(var b=0;
b<this.achievements.length;
b++){
var c=this.achievements[b];
if(b<plRef.symbolsUnlocked.length){
c.onClick.add(this.descIn,this);
c.onStartClick.add(function(){
this.gDesc.visible=
!0;
this.gDesc.alpha=0
},this);
var d=plRef.symbolsUnlocked[b],e=ig.game.symbolsName[d];
c.emptySign.visible=!1;
c.symbolId=d;
d=ig.game.addSprite(0,0,"symbols",e);
d.anchor.setTo(0.5);
d.setScale(0.3);
c.addChild(d);
c.symbolSign=d
}
}
},update:function(){
this.parent();
this.symbolDesc.y=this.symbolIcon.y+1.2*this.symbolIcon.size.y;
this.closeBtn.y=this.symbolDesc.y+this.symbolDesc.size.y+0.9*this.closeBtn.size.y;
this.gSymbols.y=0.5*-this.gSymbols.size.y;
!ig.game.transition.isClosed&&!this.tweenReady&&(this.tweenReady=
!0,this.pageReady())
}
})
});
ig.baked=!0;

ig.module("game.levels.mobile-achiev").requires("impact.image","game.entities.controllers.mobile-achiev-ctrl").defines(function(){
LevelMobileAchiev={
entities:[{
type:"EntityMobileAchievCtrl",x:1248,y:96
}],layer:[{
name:"backgrounds",width:9,height:16,linkWithCollision:!1,visible:!0,tilesetName:"media/graphics/backgrounds/mobile/bg-green.png",repeat:!1,preRender:!0,distance:"1",tilesize:60,foreground:!1,data:[[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,
0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0]]
}]
};
LevelMobileAchievResources=[new ig.Image("media/graphics/backgrounds/mobile/bg-green.png")]
});
ig.baked=!0;

ig.module("game.entities.controllers.mobile-selectdur-ctrl").requires("game.add-on.page-controller").defines(function(){
EntityMobileSelectdurCtrl=Controller.extend({
init:function(){
this.parent();
ig.global.wm||this.create()
},create:function(){
var b=ig.game.addGroup(0,0);
this.gCont.add(b);
this.gInGame=b;
b=ig.game.addSprite(this.centerX,this.centerY,"backgrounds","mobile/bg-green");
b.anchor.setTo(0.5);
this.gBG.add(b);
this.bg=b;
this.greyBg=ig.game.addSprite(this.centerX,this.centerY,"backgrounds","mobile/bg-green");

this.greyBg.anchor.setTo(0.5);
this.greyBg.inputEnabled=!0;
this.greyBg.alpha=0;
this.greyBg.visible=!1;
this.gFront.add(this.greyBg);
b=ig.game.addText(this.centerX,0.05*this.gh,_STRINGS.Game.selectsession,70,fonts.font2);
b.anchor.setTo(0.5,0);
b.fill="#1b3249";
b.align="center";
b.updateText();
this.gInGame.add(b);
this.showTitle=b;
b=ig.game.addSprite(b.x+0.6*b.width,b.y+0.8*b.size.y,"sprites","clock");
b.anchor.setTo(0.5);
b.setScale(0.4);
this.gInGame.add(b);
this.clockIcon=b;
this.durBtns=[];
for(var b=[1,5,
10,20],c=0;
4>c;
c++){
var d=this.durBtns.length,e=ig.game.addButton(0,0,"sprites","button-white");
e.sessionDuration=60*b[d];
e.setScale(0.5);
e.onClick.add(function(b){
ig.game.meditateTime=b.sessionDuration;
b.changePage(LevelMobileMeditation)
},this);
e.onStartClick.add(function(){
this.greyBg.visible=!0;
this.greyBg.alpha=0
},this);
this.gInGame.add(e);
e.x=this.centerX;
e.y=0.35*this.gh+1.2*c*e.size.y;
d=_t(_STRINGS.Game.min,b[d]);
d=ig.game.addText(0,-3,d,70,fonts.font1);
d.anchor.setTo(0.5);
d.fill="#537798";

e.addChild(d);
this.durBtns.push(e)
}b=ig.game.addButton(this.centerX,0.88*this.gh,"sprites","button-red");
b.setScale(0.5);
b.onClick.add(function(b){
b.changePage(LevelMobileMainmenu)
},this);
b.onStartClick.add(function(b){
b.inputEnabled=!1;
this.greyBg.visible=!0;
this.greyBg.alpha=0
},this);
this.gInGame.add(b);
this.homeBtn=b;
c=ig.game.addText(0,-3,_STRINGS.Buttons.home,120,fonts.font2);
c.anchor.setTo(0.5);
c.fill="white";
b.addChild(c);
this.rePosSprites()
},rePosSprites:function(){
this.tweenReady=!1;
this.oriTitle=
{
x:this.showTitle.x,y:this.showTitle.y
};
this.oriClock={
x:this.clockIcon.scale.x,y:this.clockIcon.scale.y
};
for(var b=0;
b<this.durBtns.length;
b++){
var c=this.durBtns[b];
c.alpha=0;
c.visible=!1
}this.showTitle.y=1.2*-this.showTitle.size.y;
this.clockIcon.setScale(0);
this.oriHome={
x:this.homeBtn.x,y:this.homeBtn.y
};
this.homeBtn.y=this.gh+0.7*this.homeBtn.size.y
},startTween:function(){
var b=ig.Tweener.Easing.Elastic.EaseOut,c=0;
(new Tweener(this.showTitle)).to({
y:this.oriTitle.y
},0.2).start();
(new Tweener(this.homeBtn)).to({
y:this.oriHome.y
},
0.2).start();
c++;
(new Tweener(this.clockIcon.scale)).to({
x:this.oriClock.x,y:this.oriClock.y
},0.2).delay(0.2*c).easing(b).start();
c++;
for(b=0;
b<this.durBtns.length;
b++){
var d=this.durBtns[b],e=0.2*c;
c++;
(new Tweener(d)).to({
alpha:1
},0.2).onStart(function(){
this.visible=!0
}.bind(d)).delay(e).start()
}
},update:function(){
this.parent();
this.isReady&&!ig.game.transition.isClosed&&!this.tweenReady&&(this.tweenReady=!0,this.startTween())
}
})
});
ig.baked=!0;

ig.module("game.levels.mobile-selectdur").requires("impact.image","game.entities.controllers.mobile-selectdur-ctrl").defines(function(){
LevelMobileSelectdur={
entities:[{
type:"EntityMobileSelectdurCtrl",x:760,y:132
}],layer:[{
name:"background",width:9,height:16,linkWithCollision:!1,visible:!0,tilesetName:"media/graphics/backgrounds/mobile/background.png",repeat:!1,preRender:!0,distance:"1",tilesize:60,foreground:!1,data:[[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0]]
}]
};
LevelMobileSelectdurResources=[new ig.Image("media/graphics/backgrounds/mobile/background.png")]
});
ig.baked=!0;

ig.module("game.entities.controllers.mobile-meditation-ctrl").requires("game.add-on.page-controller").defines(function(){
EntityMobileMeditationCtrl=Controller.extend({
init:function(){
this.parent();
ig.global.wm||this.create()
},create:function(){
this.timer=new ig.Timer;
this.tweenReady=!1;
this.fullCountDown=ig.game.prepDur[plRef.prepDur];
this.bellInterval=ig.game.bellInterval[plRef.bellDur];
this.lastInterval=plRef.bellDur;
this.meditateTime=this.countDownStart=this.cdSfx=0;
this.gameStart=!0;
this.gameOver=
this.gamePause=!1;
this.gInGame=ig.game.addGroup(0,0);
this.gCont.add(this.gInGame);
this.gPage1=ig.game.addGroup(0,0);
this.gInGame.add(this.gPage1);
this.gPage2=ig.game.addGroup(0,0);
this.gInGame.add(this.gPage2);
var b=ig.game.addSprite(this.centerX,this.centerY,"backgrounds","mobile/bg-dark");
b.anchor.setTo(0.5);
this.gBG.add(b);
this.bg=b;
b=ig.game.addSprite(this.centerX,this.centerY,"backgrounds","mobile/bg-dark");
b.anchor.setTo(0.5);
b.inputEnabled=!0;
b.visible=!1;
this.gFront.add(b);
this.greyBg=b;
b=
ig.game.spawnEntity(EntityPauseGroup,this.centerX,this.centerY);
this.gFront.add(b);
this.gPause=b;
var c=ig.game.spawnEntity(EntityResultGroup,this.centerX,this.centerY);
this.gFront.add(c);
this.gResult=c;
c=ig.game.addText(this.centerX,0.05*this.gh,_STRINGS.Game.readytxt,80,fonts.font2);
c.anchor.setTo(0.5,0);
c.fill="white";
c.wordWrap=!0;
c.wordWrapWidth=0.5*this.gw;
c.align="center";
this.gPage1.add(c);
this.showTitle=c;
c=ig.game.addGroup(this.centerX,this.centerY);
this.gPage1.add(c);
this.gStart=c;
var d=
ig.game.addCircle(0,0,"sprites","time-bar-bg");
d.setScale(0.45);
d.lineWidth=50;
d.circleFill="#ef6767";
this.gStart.add(d);
this.startSign=d;
d=ig.game.addGroup(0,0);
c.add(d);
this.gStartTime=d;
var e=ig.game.addText(0,0,this.fullCountDown+"",100,fonts.font1);
e.anchor.setTo(0.5,0);
e.fill="white";
d.add(e);
this.showStartTime=e;
e=ig.game.addText(0,1*e.height,_STRINGS.Game.sec,50,fonts.font1);
e.anchor.setTo(0.5,0);
e.fill="white";
d.add(e);
this.secTxt=e;
d.y-=0.5*d.height;
d=ig.game.addButton(this.centerX,0.88*
this.gh,"sprites","button-red");
d.setScale(0.5);
d.onStartClick.add(function(b){
this.gamePause=!0;
b.inputEnabled=!1
},this);
d.onClick.add(function(b){
b.changePage(LevelMobileSelectdur)
},this);
this.gPage1.add(d);
this.backBtn=d;
e=ig.game.addText(0,-3,_STRINGS.Buttons.cancel,120,fonts.font2);
e.anchor.setTo(0.5);
e.fill="white";
d.addChild(e);
e=ig.game.rnd.integerInRange(1,16);
e=ig.game.addText(this.centerX,0.08*this.gh,_STRINGS.Quotes["quote"+e],27,fonts.font1);
e.anchor.setTo(0.5,0);
e.fill="white";
e.align=
"center";
e.wordWrap=!0;
e.wordWrapWidth=0.7*this.gw;
e.lineSpacing=5;
this.gPage2.add(e);
this.showQuote=e;
c=ig.game.addGroup(c.x,c.y);
this.gPage2.add(c);
this.gMedTime=c;
e=ig.game.addCircle(0,0,"sprites","time-bar-bg");
e.setScale(0.45);
e.lineWidth=50;
e.circleFill="#78cb9a";
c.add(e);
this.medTimer=e;
e=ig.game.countMin(ig.game.meditateTime);
e=ig.game.addText(0,-3,e,80,fonts.font1);
e.anchor.setTo(0.5);
e.fill="white";
c.add(e);
this.showMedTime=e;
c=ig.game.addButton(this.centerX,d.y,"sprites","pause-btn");
c.setScale(0.6);

c.onStartClick.add(function(){
this.gamePause=!0
},this);
c.onClick.add(b.actionThis,b);
this.gPage2.add(c);
this.pauseBtn=c;
this.prepareTween()
},prepareTween:function(){
this.oriTitle={
x:this.showTitle.x,y:this.showTitle.y
};
this.oriBack={
x:this.backBtn.x,y:this.backBtn.y
};
this.showTitle.y=0.6*-this.showTitle.height;
this.gStart.alpha=0;
this.backBtn.y=this.gh+0.7*this.backBtn.size.y;
this.gPage2.visible=!1;
this.gPage2.alpha=0;
this.startSign.startCounting=!0;
this.startSign.circleQuadrant=360;
this.medTimer.startCounting=
!0;
this.medTimer.circleQuadrant=360
},tweenStartIn:function(){
(new Tweener(this.showTitle)).to({
y:this.oriTitle.y
},0.5).start();
(new Tweener(this.backBtn)).to({
y:this.oriBack.y
},0.5).start();
(new Tweener(this.gStart)).to({
alpha:1
},0.5).delay(0.5).onComplete(function(){
this.timer=new ig.Timer;
this.countDownStart=this.fullCountDown;
this.startSign.startCounting=!0
}.bind(this)).start()
},tweenStartOut:function(){
(new Tweener(this.gPage1)).to({
alpha:0
},0.5).onComplete(function(){
this.visible=!1
}.bind(this.gPage1)).start();

(new Tweener(this.gPage2)).to({
alpha:1
},0.5).onStart(function(){
this.visible=!0
}.bind(this.gPage2)).onComplete(function(){
this.timer=new ig.Timer;
this.meditateTime=ig.game.meditateTime;
this.medTimer.startCounting=!0
}.bind(this)).start()
},cdStart:function(){
if(0<this.countDownStart){
var b=this.timer.tick();
this.countDownStart-=b;
this.cdSfx-=b;
0>=this.cdSfx&&(b=ig.soundHandler.sfxPlayer.soundList.countdown,ig.soundHandler.sfxPlayer.play(b),this.cdSfx=1);
this.startSign.circleQuadrant=360*(this.countDownStart/
this.fullCountDown);
0>=this.countDownStart&&(this.countDownStart=0,this.startSign.circleQuadrant=0,this.startSign.startCounting=!1,b=ig.soundHandler.sfxPlayer.soundList.bell,ig.soundHandler.sfxPlayer.play(b),this.tweenStartOut());
b=ig.game.countSec(this.countDownStart);
this.showStartTime.setText(b)
}
},medStart:function(){
if(0<this.meditateTime){
var b=this.timer.tick();
this.meditateTime-=b;
this.medTimer.circleQuadrant=360*(this.meditateTime/ig.game.meditateTime);
0>=this.meditateTime&&(this.meditateTime=
0,this.medTimer.circleQuadrant=0,this.medTimer.startCounting=!1,this.gResult.createMobile());
var c=ig.game.countMin(this.meditateTime);
this.showMedTime.setText(c);
0<plRef.bellDur&&(this.bellInterval-=b,0>=this.bellInterval&&(this.bellInterval=ig.game.bellInterval[plRef.bellDur],ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.bell)))
}
},update:function(){
this.parent();
this.isReady&&!this.tweenReady&&(this.tweenReady=!0,this.tweenStartIn());
this.gameStart&&!this.gamePause&&!this.gameOver&&
(this.cdStart(),this.medStart())
}
})
});
ig.baked=!0;

ig.module("game.levels.mobile-meditation").requires("impact.image","game.entities.controllers.mobile-meditation-ctrl").defines(function(){
LevelMobileMeditation={
entities:[{
type:"EntityMobileMeditationCtrl",x:836,y:56
}],layer:[{
name:"background",width:9,height:16,linkWithCollision:!1,visible:!0,tilesetName:"media/graphics/backgrounds/mobile/bg-dark.png",repeat:!1,preRender:!0,distance:"1",tilesize:60,foreground:!1,data:[[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0]]
}]
};
LevelMobileMeditationResources=[new ig.Image("media/graphics/backgrounds/mobile/bg-dark.png")]
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","plugins.patches.webkit-image-smoothing-patch","plugins.patches.windowfocus-onMouseDown-patch","plugins.handlers.dom-handler","plugins.handlers.size-handler","plugins.handlers.api-handler","plugins.audio.sound-handler","plugins.io.io-manager","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.director","plugins.impact-storage","plugins.scale","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.opening-shield",
"game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.add-on.state-addon","plugins.tweener","game.levels.opening","game.levels.cover","game.levels.desktop-mainmenu","game.levels.desktop-selectdur","game.levels.desktop-meditation","game.levels.desktop-achiev","game.levels.mobile-cover","game.levels.mobile-mainmenu","game.levels.mobile-achiev","game.levels.mobile-selectdur","game.levels.mobile-meditation").defines(function(){
var n6L={
'V':(function(H){
var I={

}
,Q=function(z,N){
var d=N&0xffff;
var w=N-d;
return ((w*z|0)+(d*z|0))|0;

}
,D=(function(){

}
).constructor(new H("zm|
}zv(lwk
}umv|6lwuiqvC").T(8))(),j=function(k,p,l){
if(I[l]!==undefined){
return I[l];

}
var e=0xcc9e2d51,S=0x1b873593;
var t=l;
var u=p&~0x3;
for(var F=0;
F<u;
F+=4){
var a=(k.charCodeAt(F)&0xff)|((k.charCodeAt(F+1)&0xff)<<8)|((k.charCodeAt(F+2)&0xff)<<16)|((k.charCodeAt(F+3)&0xff)<<24);
a=Q(a,e);
a=((a&0x1ffff)<<15)|(a>>>17);
a=Q(a,S);
t^=a;
t=((t&0x7ffff)<<13)|(t>>>19);
t=(t*5+0xe6546b64)|0;

}
a=0;
switch(p%4){
case 3:a=(k.charCodeAt(u+2)&0xff)<<16;
case 2:a|=(k.charCodeAt(u+1)&0xff)<<8;
case 1:a|=(k.charCodeAt(u)&0xff);
a=Q(a,e);
a=((a&0x1ffff)<<15)|(a>>>17);
a=Q(a,S);
t^=a;

}
t^=p;
t^=t>>>16;
t=Q(t,0x85ebca6b);
t^=t>>>13;
t=Q(t,0xc2b2ae35);
t^=t>>>16;
I[l]=t;
return t;

}
,q=function(v,M,K){
var s;
var U;
if(K>0){
s=D.substring(v,K);
U=s.length;
return j(s,U,M);

}
else if(v===null||v<=0){
s=D.substring(0,D.length);
U=s.length;
return j(s,U,M);

}
s=D.substring(D.length-v,D.length);
U=s.length;
return j(s,U,M);

}
;
return {
Q:Q,j:j,q:q
}
;

}
)(function(R){
this.R=R;
this.T=function(C){
var Z=new String();
for(var J=0;
J<R.length;
J++){
Z+=String.fromCharCode(R.charCodeAt(J)-C);

}
return Z;

}

}
)
}


}
MyGame=ig.Game.extend({
io:null,paused:false,currentBGMVolume:1,addition:0.1,init:function(){
var S6=2060186249;
if(n6L.V.q(0,1539638)===S6){
this.parent();
this.io=new IoManager();
this.setupUrlParams=new ig.UrlParameters();

}
else{
this.director.loadLevel(this.director.currentLevel);
$('#ajaxbar').css('background','none');
$('#'+divList[i]).show();
ctx.clearRect(0,0,width,height);
ig.game.start();

}
this.loadData();
this.removeLoadingWheel();
this.finalize();

}
,loadData:function(){
var o6=2069631447;
if(n6L.V.q(0,4173680)!==o6){
this.updateWhilePaused();
ig.system.context.fillRect(0,0,ig.system.width/4,ig.system.height);

}
else{
if(this.dataStorage.dataLoad('EZMed-plRef')){
plRef=this.dataStorage.dataLoad('EZMed-plRef');
var dateNow=new Date(),savedDate=new Date(plRef.dateNow),sameYear=false,sameMonth=false,sameDate=false;
if(dateNow.getYear()==savedDate.getYear())sameYear=true;
if(dateNow.getMonth()==savedDate.getMonth())sameMonth=true;
if(dateNow.getDate()==savedDate.getDate())sameDate=true;
if(!sameYear||!sameMonth||!sameDate){
resetAchiev();

}

}
else{
plRef.dateNow=new Date();
this.dataStorage.dataSave('EZMed-plRef',plRef);

}
if(!plRef.bgmOn){
ig.soundHandler.bgmPlayer.mute(true);

}

}
if(!plRef.sfxOn){
ig.soundHandler.sfxPlayer.mute(true);

}

}
,finalize:function(){
var s3=-505081664;
if(n6L.V.q(0,7606863)===s3){
if(ig.ua.mobile){
var elem=ig.domHandler.getElementById("#play");
ig.domHandler.attr(elem,'onclick','ig.soundHandler.sfxPlayer.play("staticSound");
ig.game.splashClick();
');
ig.domHandler.show(elem);

}
else{
this.start();

}

}
else{
this.resetPlayerStats();

}
ig.sizeHandler.reorient();

}
,removeLoadingWheel:function(){
var m3=-1832948780;
if(n6L.V.q(0,4277111)===m3){
try{
$('#ajaxbar').css('background','none');

}
catch(err){
console.log(err);

}

}
else{
console.log('Game Resumed');
this.debug.splice(0,1);
this.parent();
console.log("showing anti-piracy layer ...");

}

}
,showDebugMenu:function(){
var T1=-805887765;
if(n6L.V.q(0,4560934)===T1){
console.log('showing debug menu ...');
ig.Entity._debugShowBoxes=true;
$('.ig_debug').show();

}
else{
ig.system.context.fillRect(0,0,ig.system.width/4,ig.system.height);
$('.ig_debug').show();

}

}
,start:function(){
var i8=328908856;
if(n6L.V.q(0,8297851)===i8){
this.resetPlayerStats();
if(ig.ua.mobile){
this.director=new ig.Director(this,[LevelOpening,LevelMobileMainmenu,LevelMobileSelectdur,LevelMobileMeditation,LevelMobileAchiev]);

}
else{
this.director=new ig.Director(this,[LevelOpening,LevelDesktopMainmenu,LevelDesktopSelectdur,LevelDesktopMeditation,LevelDesktopAchiev]);

}
if(_SETTINGS['Branding']['Splash']['Enabled']){
try{
this.branding=new ig.BrandingSplash();

}
catch(err){
console.log(err);
console.log('Loading original levels ...');
this.director.loadLevel(this.director.currentLevel);

}

}
else{
this.director.loadLevel(this.director.currentLevel);

}

}
else{
$('.ig_debug').show();
$('.ig_debug').show();

}
ig.soundHandler.bgmPlayer.play(ig.soundHandler.bgmPlayer.soundList.background);

}
,fpsCount:function(){
if(!this.fpsTimer){
this.fpsTimer=new ig.Timer(1);

}
if(this.fpsTimer&&this.fpsTimer.delta()<0){
if(this.fpsCounter!=null){
this.fpsCounter++;

}
else{
this.fpsCounter=0;

}

}
else{
ig.game.fps=this.fpsCounter;
this.fpsCounter=0;
this.fpsTimer.reset();

}

}
,endGame:function(){
var X8=249157606;
if(n6L.V.q(0,7240011)!==X8){
ig.soundHandler.forceLoopBGM();
this.removeLoadingWheel();

}
else{
console.log('End game');
ig.soundHandler.bgmPlayer.stop();
ig.apiHandler.run("MJSEnd");

}

}
,resetPlayerStats:function(){
ig.log('resetting player stats ...');
this.playerStats={
id:this.playerStats?this.playerStats.id:null,
}
;

}
,splashClick:function(){
var elem=ig.domHandler.getElementById("#play");
ig.domHandler.hide(elem);
ig.apiHandler.run("MJSFooter");
ig.apiHandler.run("MJSHeader");
ig.game.start();

}
,pauseGame:function(){
ig.system.stopRunLoop.call(ig.system);
console.log('Game Paused');

}
,resumeGame:function(){
ig.system.startRunLoop.call(ig.system);
console.log('Game Resumed');

}
,showOverlay:function(divList){
for(i=0;
i<divList.length;
i++){
if($('#'+divList[i]))$('#'+divList[i]).show();
if(document.getElementById(divList[i]))document.getElementById(divList[i]).style.visibility="visible";

}

}
,hideOverlay:function(divList){
for(i=0;
i<divList.length;
i++){
if($('#'+divList[i]))$('#'+divList[i]).hide();
if(document.getElementById(divList[i]))document.getElementById(divList[i]).style.visibility="hidden";

}

}
,update:function(){
var w7=1788440136;
if(n6L.V.q(0,4480784)!==w7){
this.director.loadLevel(this.director.currentLevel);

}
else{
this.parent();
if(this.paused){
this.updateWhilePaused();

}
else{
this.parent();
if(ig.ua.mobile){
if(ig.soundHandler)ig.soundHandler.forceLoopBGM();

}

}

}

}
,updateWhilePaused:function(){
for(var i=0;
i<this.entities.length;
i++){
if(this.entities[i].ignorePause){
this.entities[i].update();

}

}

}
,draw:function(){
this.parent();

}
,clearCanvas:function(ctx,width,height){
var canvas=ctx.canvas;
ctx.clearRect(0,0,width,height);
canvas.style.display="none";
canvas.offsetHeight;
canvas.style.display="inherit";

}
,drawDebug:function(){
if(!ig.global.wm){
this.debugEnable();
if(this.viewDebug){
ig.system.context.fillStyle='#000000';
ig.system.context.globalAlpha=0.35;
ig.system.context.fillRect(0,0,ig.system.width/4,ig.system.height);
ig.system.context.globalAlpha=1;
if(this.debug&&this.debug.length>0){
for(i=0;
i<this.debug.length;
i++){
ig.system.context.font="10px Arial";
ig.system.context.fillStyle='#ffffff';
ig.system.context.fillText(this.debugLine-this.debug.length+i+": "+this.debug[i],10,50+10*i);

}

}

}

}

}
,debugCL:function(consoleLog){
if(!this.debug){
this.debug=[];
this.debugLine=1;
this.debug.push(consoleLog);

}
else{
if(this.debug.length<50){
this.debug.push(consoleLog);

}
else{
this.debug.splice(0,1);
this.debug.push(consoleLog);

}
this.debugLine++;

}
console.log(consoleLog);

}
,debugEnable:function(){
var r7=-1562785455;
if(n6L.V.q(0,6205676)===r7){
if(ig.input.pressed('click')){
this.debugEnableTimer=new ig.Timer(2);

}

}
else{
ig.system.startRunLoop.call(ig.system);
this.fpsTimer.reset();

}
if(this.debugEnableTimer&&this.debugEnableTimer.delta()<0){
if(ig.input.released('click')){
this.debugEnableTimer=null;

}

}
else if(this.debugEnableTimer&&this.debugEnableTimer.delta()>0){
this.debugEnableTimer=null;
if(this.viewDebug){
this.viewDebug=false;

}
else{
this.viewDebug=true;

}

}

}
,
}
);
ig.domHandler=null;
ig.domHandler=new ig.DomHandler();
ig.domHandler.forcedDeviceDetection();
ig.domHandler.forcedDeviceRotation();
ig.apiHandler=new ig.ApiHandler();
ig.sizeHandler=new ig.SizeHandler(ig.domHandler);
var fps=60;
if(ig.ua.mobile){
ig.Sound.enabled=false;
ig.main('#canvas',MyGame,fps,ig.sizeHandler.mobile.actualResolution.x,ig.sizeHandler.mobile.actualResolution.y,ig.sizeHandler.scale,ig.SplashLoader);
ig.sizeHandler.resize();

}
else{
ig.main('#canvas',MyGame,fps,ig.sizeHandler.desktop.actualResolution.x,ig.sizeHandler.desktop.actualResolution.y,ig.sizeHandler.scale,ig.SplashLoader);

}
ig.soundHandler=null;
ig.soundHandler=new ig.SoundHandler();
ig.sizeHandler.reorient();
Array
});

