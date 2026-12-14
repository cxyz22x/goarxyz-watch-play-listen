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
SelectPlayer:"Select Player",Win:"You win! ",Lose:"You lose!",Score:"Score: ",HighScore:"High Score: ",
Time:"Time"
},Tutorial:{
text1:"Combine 2 similar",text2:"dragons to ",text3:"produce the ",text4:"final evolution.",text5:"",text6:"Show off",text7:"High Scores!"
},Results:{
Title:"High score"
}
};
var _IMAGESPRITES={
dragonload:{
path:"media/graphics/splash/dragon-load-before.png",size:{
x:407,y:151
},position:{
x:34,y:188
}
},dragonloadfinish:{
path:"media/graphics/splash/dragon-load.png",size:{
x:407,y:151
},position:{
x:34,y:188
}
},dragonsplash:{
path:"media/graphics/splash/desktop/cover.jpg",size:{
x:480,y:640
}
},dragonspritesheet:{
path:"media/graphics/sprites/dragon-spritesheet.png",size:{
x:852,y:869
},sprites:[[{
sx:4,sy:72,sw:35,sh:33
},{
sx:44,sy:76,sw:39,sh:29
},{
sx:89,sy:66,sw:32,sh:39
},{
sx:126,sy:72,
sw:35,sh:32
}],[{
sx:186,sy:64,sw:46,sh:44
},{
sx:244,sy:71,sw:50,sh:37
},{
sx:309,sy:60,sw:40,sh:48
},{
sx:356,sy:65,sw:46,sh:43
}],[{
sx:3,sy:130,sw:52,sh:61
},{
sx:61,sy:133,sw:56,sh:56
},{
sx:125,sy:125,sw:50,sh:66
},{
sx:183,sy:131,sw:52,sh:59
}],[{
sx:256,sy:131,sw:64,sh:60
},{
sx:326,sy:130,sw:64,sh:60
},{
sx:393,sy:134,sw:64,sh:57
},{
sx:465,sy:132,sw:63,sh:59
}],[{
sx:0,sy:211,sw:70,sh:68
},{
sx:78,sy:209,sw:72,sh:70
},{
sx:159,sy:212,sw:75,sh:68
},{
sx:238,sy:211,sw:78,sh:68
}],[{
sx:5,sy:314,sw:68,sh:71
},{
sx:84,sy:315,
sw:69,sh:70
},{
sx:162,sy:316,sw:70,sh:69
},{
sx:243,sy:315,sw:69,sh:70
}],[{
sx:335,sy:301,sw:72,sh:84
},{
sx:415,sy:302,sw:72,sh:83
},{
sx:497,sy:303,sw:72,sh:82
},{
sx:576,sy:301,sw:76,sh:84
}],[{
sx:7,sy:400,sw:74,sh:103
},{
sx:96,sy:400,sw:73,sh:99
},{
sx:184,sy:404,sw:75,sh:97
},{
sx:279,sy:405,sw:81,sh:101
},{
sx:377,sy:401,sw:73,sh:101
},{
sx:467,sy:399,sw:73,sh:100
},{
sx:558,sy:401,sw:73,sh:101
},{
sx:637,sy:404,sw:73,sh:101
}],[{
sx:4,sy:517,sw:74,sh:100
},{
sx:95,sy:517,sw:84,sh:96
},{
sx:186,sy:520,sw:92,sh:94
},{
sx:295,
sy:520,sw:98,sh:97
},{
sx:404,sy:518,sw:76,sh:99
},{
sx:505,sy:516,sw:75,sh:97
},{
sx:595,sy:519,sw:84,sh:95
},{
sx:694,sy:520,sw:86,sh:96
}],[{
sx:8,sy:636,sw:84,sh:103
},{
sx:97,sy:636,sw:84,sh:102
},{
sx:187,sy:639,sw:86,sh:99
},{
sx:276,sy:640,sw:83,sh:101
},{
sx:368,sy:637,sw:83,sh:101
},{
sx:457,sy:636,sw:83,sh:102
},{
sx:548,sy:636,sw:84,sh:103
},{
sx:637,sy:639,sw:82,sh:101
}],[{
sx:6,sy:747,sw:93,sh:122
},{
sx:118,sy:748,sw:84,sh:112
},{
sx:213,sy:749,sw:97,sh:120
},{
sx:323,sy:752,sw:100,sh:117
},{
sx:435,sy:749,sw:95,sh:120
},
{
sx:547,sy:746,sw:93,sh:114
},{
sx:655,sy:748,sw:100,sh:121
},{
sx:757,sy:750,sw:94,sh:119
}],[{
sx:429,sy:0,sw:92,sh:118
}],[{
sx:340,sy:240,sw:102,sh:46
}],[{
sx:75,sy:6,sw:57,sh:53
}],[{
sx:11,sy:8,sw:57,sh:53
}],[{
sx:324,sy:0,sw:102,sh:57
}],[{
sx:135,sy:5,sw:183,sh:46
}],[{
sx:535,sy:9,sw:100,sh:43
}],[{
sx:527,sy:61,sw:111,sh:47
}],[{
sx:642,sy:10,sw:206,sh:255
}],[{
sx:542,sy:119,sw:90,sh:46
}],[{
sx:464,sy:242,sw:147,sh:45
}],[{
sx:541,sy:179,sw:88,sh:46
}],[{
sx:744,sy:417,sw:80,sh:79
}],[{
sx:692,sy:282,sw:114,sh:62
}],
[{
sx:706,sy:355,sw:88,sh:50
}]]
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
},Branding:{
Splash:{
Enabled:!1
},Logo:{
Enabled:!1,Link:"http://google.com",Width:280,Height:34
}
},MoreGames:{
Enabled:!1,Link:""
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
(function(b,c){
function d(p,b,u){
if(u===c&&1===p.nodeType)if(u="data-"+b.replace(sc,"-$1").toLowerCase(),u=p.getAttribute(u),"string"==typeof u){
try{
u="true"===u?!0:"false"===u?!1:"null"===u?null:+u+""===u?+u:tc.test(u)?e.parseJSON(u):u
}catch(A){

}e.data(p,b,u)
}else u=c;
return u
}function f(p){
for(var b in p)if(!("data"===b&&e.isEmptyObject(p[b]))&&"toJSON"!==b)return!1;
return!0
}function g(){
return!1
}function m(){
return!0
}function r(p){
return!p||!p.parentNode||11===p.parentNode.nodeType
}function y(p,
b){
do p=p[b];
while(p&&1!==p.nodeType);
return p
}function q(p,b,c){
b=b||0;
if(e.isFunction(b))return e.grep(p,function(p,e){
return!!b.call(p,e,p)===c
});
if(b.nodeType)return e.grep(p,function(p){
return p===b===c
});
if("string"==typeof b){
var A=e.grep(p,function(p){
return 1===p.nodeType
});
if(uc.test(b))return e.filter(b,A,!c);
b=e.filter(b,A)
}return e.grep(p,function(p){
return 0<=e.inArray(p,b)===c
})
}function v(p){
var b=wb.split("|");
p=p.createDocumentFragment();
if(p.createElement)for(;
b.length;
)p.createElement(b.pop());

return p
}function B(p,b){
if(1===b.nodeType&&e.hasData(p)){
var c,A,d;
A=e._data(p);
var z=e._data(b,A),s=A.events;
if(s)for(c in delete z.handle,z.events={

},s){
A=0;
for(d=s[c].length;
A<d;
A++)e.event.add(b,c,s[c][A])
}z.data&&(z.data=e.extend({

},z.data))
}
}function l(p,b){
var c;
1===b.nodeType&&(b.clearAttributes&&b.clearAttributes(),b.mergeAttributes&&b.mergeAttributes(p),c=b.nodeName.toLowerCase(),"object"===c?(b.parentNode&&(b.outerHTML=p.outerHTML),e.support.html5Clone&&p.innerHTML&&!e.trim(b.innerHTML)&&
(b.innerHTML=p.innerHTML)):"input"===c&&xb.test(p.type)?(b.defaultChecked=b.checked=p.checked,b.value!==p.value&&(b.value=p.value)):"option"===c?b.selected=p.defaultSelected:"input"===c||"textarea"===c?b.defaultValue=p.defaultValue:"script"===c&&b.text!==p.text&&(b.text=p.text),b.removeAttribute(e.expando))
}function n(p){
return"undefined"!=typeof p.getElementsByTagName?p.getElementsByTagName("*"):"undefined"!=typeof p.querySelectorAll?p.querySelectorAll("*"):[]
}function t(p){
xb.test(p.type)&&(p.defaultChecked=
p.checked)
}function x(p,b){
if(b in p)return b;
for(var c=b.charAt(0).toUpperCase()+b.slice(1),e=b,d=yb.length;
d--;
)if(b=yb[d]+c,b in p)return b;
return e
}function N(p,b){
return p=b||p,"none"===e.css(p,"display")||!e.contains(p.ownerDocument,p)
}function G(p,b){
for(var c,A,d=[],z=0,s=p.length;
z<s;
z++)c=p[z],c.style&&(d[z]=e._data(c,"olddisplay"),b?(!d[z]&&"none"===c.style.display&&(c.style.display=""),""===c.style.display&&N(c)&&(d[z]=e._data(c,"olddisplay",P(c.nodeName)))):(A=Q(c,"display"),!d[z]&&"none"!==
A&&e._data(c,"olddisplay",A)));
for(z=0;
z<s;
z++)if(c=p[z],c.style&&(!b||"none"===c.style.display||""===c.style.display))c.style.display=b?d[z]||"":"none";
return p
}function E(p,b,c){
return(p=vc.exec(b))?Math.max(0,p[1]-(c||0))+(p[2]||"px"):b
}function Xa(p,b,c,A){
b=c===(A?"border":"content")?4:"width"===b?1:0;
for(var d=0;
4>b;
b+=2)"margin"===c&&(d+=e.css(p,c+ea[b],!0)),A?("content"===c&&(d-=parseFloat(Q(p,"padding"+ea[b]))||0),"margin"!==c&&(d-=parseFloat(Q(p,"border"+ea[b]+"Width"))||0)):(d+=parseFloat(Q(p,
"padding"+ea[b]))||0,"padding"!==c&&(d+=parseFloat(Q(p,"border"+ea[b]+"Width"))||0));
return d
}function H(p,b,c){
var A="width"===b?p.offsetWidth:p.offsetHeight,d=!0,z=e.support.boxSizing&&"border-box"===e.css(p,"boxSizing");
if(0>=A||null==A){
A=Q(p,b);
if(0>A||null==A)A=p.style[b];
if(ya.test(A))return A;
d=z&&(e.support.boxSizingReliable||A===p.style[b]);
A=parseFloat(A)||0
}return A+Xa(p,b,c||(z?"border":"content"),d)+"px"
}function P(p){
if(Ya[p])return Ya[p];
var b=e("<"+p+">").appendTo(D.body),c=b.css("display");

b.remove();
if("none"===c||""===c){
la=D.body.appendChild(la||e.extend(D.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!ma||!la.createElement)ma=(la.contentWindow||la.contentDocument).document,ma.write("<!doctype html><html><body>"),ma.close();
b=ma.body.appendChild(ma.createElement(p));
c=Q(b,"display");
D.body.removeChild(la)
}return Ya[p]=c,c
}function M(p,b,c,A){
var d;
if(e.isArray(b))e.each(b,function(b,j){
c||wc.test(p)?A(p,j):M(p+"["+("object"==typeof j?b:"")+"]",j,c,A)
});
else if(!c&&
"object"===e.type(b))for(d in b)M(p+"["+d+"]",b[d],c,A);
else A(p,b)
}function za(b){
return function(j,c){
"string"!=typeof j&&(c=j,j="*");
var A,d,z=j.toLowerCase().split(fa),s=0,l=z.length;
if(e.isFunction(c))for(;
s<l;
s++)A=z[s],(d=/^\+/.test(A))&&(A=A.substr(1)||"*"),A=b[A]=b[A]||[],A[d?"unshift":"push"](c)
}
}function na(b,j,u,e,d,z){
d=d||j.dataTypes[0];
z=z||{

};
z[d]=!0;
var s;
d=b[d];
for(var l=0,f=d?d.length:0,g=b===Za;
l<f&&(g||!s);
l++)s=d[l](j,u,e),"string"==typeof s&&(!g||z[s]?s=c:(j.dataTypes.unshift(s),
s=na(b,j,u,e,s,z)));
return(g||!s)&&!z["*"]&&(s=na(b,j,u,e,"*",z)),s
}function sa(b,j){
var u,A,d=e.ajaxSettings.flatOptions||{

};
for(u in j)j[u]!==c&&((d[u]?b:A||(A={

}))[u]=j[u]);
A&&e.extend(!0,b,A)
}function zb(){
try{
return new b.XMLHttpRequest
}catch(p){

}
}function Ab(){
return setTimeout(function(){
Aa=c
},0),Aa=e.now()
}function Bb(b,j,c){
var A,d=0,z=Ba.length,s=e.Deferred().always(function(){
delete l.elem
}),l=function(){
for(var j=Aa||Ab(),j=Math.max(0,f.startTime+f.duration-j),c=1-(j/f.duration||0),u=
0,e=f.tweens.length;
u<e;
u++)f.tweens[u].run(c);
return s.notifyWith(b,[f,c,j]),1>c&&e?j:(s.resolveWith(b,[f]),!1)
},f=s.promise({
elem:b,props:e.extend({

},j),opts:e.extend(!0,{
specialEasing:{

}
},c),originalProperties:j,originalOptions:c,startTime:Aa||Ab(),duration:c.duration,tweens:[],createTween:function(j,c){
var u=e.Tween(b,f.opts,j,c,f.opts.specialEasing[j]||f.opts.easing);
return f.tweens.push(u),u
},stop:function(j){
for(var c=0,u=j?f.tweens.length:0;
c<u;
c++)f.tweens[c].run(1);
return j?s.resolveWith(b,
[f,j]):s.rejectWith(b,[f,j]),this
}
});
j=f.props;
c=f.opts.specialEasing;
var g,n,t,m;
for(A in j)if(g=e.camelCase(A),n=c[g],t=j[A],e.isArray(t)&&(n=t[1],t=j[A]=t[0]),A!==g&&(j[g]=t,delete j[A]),(m=e.cssHooks[g])&&"expand"in m)for(A in t=m.expand(t),delete j[g],t)A in j||(j[A]=t[A],c[A]=n);
else c[g]=n;
for(;
d<z;
d++)if(A=Ba[d].call(f,b,j,f.opts))return A;
var q=f;
e.each(j,function(b,p){
for(var j=(ta[b]||[]).concat(ta["*"]),c=0,u=j.length;
c<u&&!j[c].call(q,b,p);
c++);

});
return e.isFunction(f.opts.start)&&f.opts.start.call(b,
f),e.fx.timer(e.extend(l,{
anim:f,queue:f.opts.queue,elem:b
})),f.progress(f.opts.progress).done(f.opts.done,f.opts.complete).fail(f.opts.fail).always(f.opts.always)
}function S(b,j,c,e,d){
return new S.prototype.init(b,j,c,e,d)
}function Ca(b,j){
var c,e={
height:b
},d=0;
for(j=j?1:0;
4>d;
d+=2-j)c=ea[d],e["margin"+c]=e["padding"+c]=b;
return j&&(e.opacity=e.width=b),e
}function Cb(b){
return e.isWindow(b)?b:9===b.nodeType?b.defaultView||b.parentWindow:!1
}var Db,Da,D=b.document,yc=b.location,zc=b.navigator,Ac=
b.jQuery,Bc=b.$,Eb=Array.prototype.push,aa=Array.prototype.slice,Fb=Array.prototype.indexOf,Cc=Object.prototype.toString,$a=Object.prototype.hasOwnProperty,ab=String.prototype.trim,e=function(b,j){
return new e.fn.init(b,j,Db)
},Ea=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Dc=/\S/,fa=/\s+/,Ec=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Fc=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Gb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Gc=/^[\],:{

}\s]*$/,Hc=/(?:^|:|,)(?:\s*\[)+/g,Ic=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,Jc=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,
Kc=/^-ms-/,Lc=/-([\da-z])/gi,Mc=function(b,j){
return(j+"").toUpperCase()
},Fa=function(){
D.addEventListener?(D.removeEventListener("DOMContentLoaded",Fa,!1),e.ready()):"complete"===D.readyState&&(D.detachEvent("onreadystatechange",Fa),e.ready())
},Hb={

};
e.fn=e.prototype={
constructor:e,init:function(b,j,u){
var d,C;
if(!b)return this;
if(b.nodeType)return this.context=this[0]=b,this.length=1,this;
if("string"==typeof b){
"<"===b.charAt(0)&&">"===b.charAt(b.length-1)&&3<=b.length?d=[null,b,null]:d=Fc.exec(b);

if(d&&(d[1]||!j)){
if(d[1])return j=j instanceof e?j[0]:j,C=j&&j.nodeType?j.ownerDocument||j:D,b=e.parseHTML(d[1],C,!0),Gb.test(d[1])&&e.isPlainObject(j)&&this.attr.call(b,j,!0),e.merge(this,b);
if((j=D.getElementById(d[2]))&&j.parentNode){
if(j.id!==d[2])return u.find(b);
this.length=1;
this[0]=j
}return this.context=D,this.selector=b,this
}return!j||j.jquery?(j||u).find(b):this.constructor(j).find(b)
}return e.isFunction(b)?u.ready(b):(b.selector!==c&&(this.selector=b.selector,this.context=b.context),e.makeArray(b,
this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return aa.call(this)
},get:function(b){
return null==b?this.toArray():0>b?this[this.length+b]:this[b]
},pushStack:function(b,j,c){
b=e.merge(this.constructor(),b);
return b.prevObject=this,b.context=this.context,"find"===j?b.selector=this.selector+(this.selector?" ":"")+c:j&&(b.selector=this.selector+"."+j+"("+c+")"),b
},each:function(b,j){
return e.each(this,b,j)
},ready:function(b){
return e.ready.promise().done(b),
this
},eq:function(b){
return b=+b,-1===b?this.slice(b):this.slice(b,b+1)
},first:function(){
return this.eq(0)
},last:function(){
return this.eq(-1)
},slice:function(){
return this.pushStack(aa.apply(this,arguments),"slice",aa.call(arguments).join(","))
},map:function(b){
return this.pushStack(e.map(this,function(j,c){
return b.call(j,c,j)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Eb,sort:[].sort,splice:[].splice
};
e.fn.init.prototype=e.fn;
e.extend=e.fn.extend=function(){
var b,
j,u,d,C,z,s=arguments[0]||{

},f=1,l=arguments.length,g=!1;
"boolean"==typeof s&&(g=s,s=arguments[1]||{

},f=2);
"object"!=typeof s&&!e.isFunction(s)&&(s={

});
for(l===f&&(s=this,--f);
f<l;
f++)if(null!=(b=arguments[f]))for(j in b)u=s[j],d=b[j],s!==d&&(g&&d&&(e.isPlainObject(d)||(C=e.isArray(d)))?(C?(C=!1,z=u&&e.isArray(u)?u:[]):z=u&&e.isPlainObject(u)?u:{

},s[j]=e.extend(g,z,d)):d!==c&&(s[j]=d));
return s
};
e.extend({
noConflict:function(p){
return b.$===e&&(b.$=Bc),p&&b.jQuery===e&&(b.jQuery=Ac),e
},isReady:!1,
readyWait:1,holdReady:function(b){
b?e.readyWait++:e.ready(!0)
},ready:function(b){
if(!(!0===b?--e.readyWait:e.isReady)){
if(!D.body)return setTimeout(e.ready,1);
e.isReady=!0;
!0!==b&&0<--e.readyWait||(Da.resolveWith(D,[e]),e.fn.trigger&&e(D).trigger("ready").off("ready"))
}
},isFunction:function(b){
return"function"===e.type(b)
},isArray:Array.isArray||function(b){
return"array"===e.type(b)
},isWindow:function(b){
return null!=b&&b==b.window
},isNumeric:function(b){
return!isNaN(parseFloat(b))&&isFinite(b)
},
type:function(b){
return null==b?String(b):Hb[Cc.call(b)]||"object"
},isPlainObject:function(b){
if(!b||"object"!==e.type(b)||b.nodeType||e.isWindow(b))return!1;
try{
if(b.constructor&&!$a.call(b,"constructor")&&!$a.call(b.constructor.prototype,"isPrototypeOf"))return!1
}catch(j){
return!1
}for(var u in b);
return u===c||$a.call(b,u)
},isEmptyObject:function(b){
for(var j in b)return!1;
return!0
},error:function(b){
throw Error(b);

},parseHTML:function(b,j,c){
var d;
return!b||"string"!=typeof b?null:("boolean"==
typeof j&&(c=j,j=0),j=j||D,(d=Gb.exec(b))?[j.createElement(d[1])]:(d=e.buildFragment([b],j,c?null:[]),e.merge([],(d.cacheable?e.clone(d.fragment):d.fragment).childNodes)))
},parseJSON:function(p){
if(!p||"string"!=typeof p)return null;
p=e.trim(p);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(p);
if(Gc.test(p.replace(Ic,"@").replace(Jc,"]").replace(Hc,"")))return(new Function("return "+p))();
e.error("Invalid JSON: "+p)
},parseXML:function(p){
var j,u;
if(!p||"string"!=typeof p)return null;
try{
b.DOMParser?
(u=new DOMParser,j=u.parseFromString(p,"text/xml")):(j=new ActiveXObject("Microsoft.XMLDOM"),j.async="false",j.loadXML(p))
}catch(d){
j=c
}return(!j||!j.documentElement||j.getElementsByTagName("parsererror").length)&&e.error("Invalid XML: "+p),j
},noop:function(){

},globalEval:function(p){
p&&Dc.test(p)&&(b.execScript||function(p){
b.eval.call(b,p)
})(p)
},camelCase:function(b){
return b.replace(Kc,"ms-").replace(Lc,Mc)
},nodeName:function(b,j){
return b.nodeName&&b.nodeName.toLowerCase()===j.toLowerCase()
},
each:function(b,j,u){
var d,C=0,z=b.length,s=z===c||e.isFunction(b);
if(u)if(s)for(d in b){
if(!1===j.apply(b[d],u))break
}else for(;
C<z&&!1!==j.apply(b[C++],u);
);
else if(s)for(d in b){
if(!1===j.call(b[d],d,b[d]))break
}else for(;
C<z&&!1!==j.call(b[C],C,b[C++]);
);
return b
},trim:ab&&!ab.call("\ufeff\u00a0")?function(b){
return null==b?"":ab.call(b)
}:function(b){
return null==b?"":(b+"").replace(Ec,"")
},makeArray:function(b,j){
var c,d=j||[];
return null!=b&&(c=e.type(b),null==b.length||"string"===c||"function"===
c||"regexp"===c||e.isWindow(b)?Eb.call(d,b):e.merge(d,b)),d
},inArray:function(b,j,c){
var e;
if(j){
if(Fb)return Fb.call(j,b,c);
e=j.length;
for(c=c?0>c?Math.max(0,e+c):c:0;
c<e;
c++)if(c in j&&j[c]===b)return c
}return-1
},merge:function(b,j){
var u=j.length,e=b.length,d=0;
if("number"==typeof u)for(;
d<u;
d++)b[e++]=j[d];
else for(;
j[d]!==c;
)b[e++]=j[d++];
return b.length=e,b
},grep:function(b,j,c){
var e,d=[],z=0,s=b.length;
for(c=!!c;
z<s;
z++)e=!!j(b[z],z),c!==e&&d.push(b[z]);
return d
},map:function(b,j,u){
var d,
C,z=[],s=0,f=b.length;
if(b instanceof e||f!==c&&"number"==typeof f&&(0<f&&b[0]&&b[f-1]||0===f||e.isArray(b)))for(;
s<f;
s++)d=j(b[s],s,u),null!=d&&(z[z.length]=d);
else for(C in b)d=j(b[C],C,u),null!=d&&(z[z.length]=d);
return z.concat.apply([],z)
},guid:1,proxy:function(b,j){
var u,d,C;
return"string"==typeof j&&(u=b[j],j=b,b=u),e.isFunction(b)?(d=aa.call(arguments,2),C=function(){
return b.apply(j,d.concat(aa.call(arguments)))
},C.guid=b.guid=b.guid||e.guid++,C):c
},access:function(b,j,u,d,C,z,s){
var f,l=
null==u,g=0,n=b.length;
if(u&&"object"==typeof u){
for(g in u)e.access(b,j,g,u[g],1,z,d);
C=1
}else if(d!==c){
f=s===c&&e.isFunction(d);
l&&(f?(f=j,j=function(b,p,j){
return f.call(e(b),j)
}):(j.call(b,d),j=null));
if(j)for(;
g<n;
g++)j(b[g],u,f?d.call(b[g],g,j(b[g],u)):d,s);
C=1
}return C?b:l?j.call(b):n?j(b[0],u):z
},now:function(){
return(new Date).getTime()
}
});
e.ready.promise=function(p){
if(!Da)if(Da=e.Deferred(),"complete"===D.readyState)setTimeout(e.ready,1);
else if(D.addEventListener)D.addEventListener("DOMContentLoaded",
Fa,!1),b.addEventListener("load",e.ready,!1);
else{
D.attachEvent("onreadystatechange",Fa);
b.attachEvent("onload",e.ready);
var j=!1;
try{
j=null==b.frameElement&&D.documentElement
}catch(c){

}j&&j.doScroll&&function C(){
if(!e.isReady){
try{
j.doScroll("left")
}catch(b){
return setTimeout(C,50)
}e.ready()
}
}()
}return Da.promise(p)
};
e.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,j){
Hb["[object "+j+"]"]=j.toLowerCase()
});
Db=e(D);
var Ib={

};
e.Callbacks=function(b){
var j;
if("string"==
typeof b){
if(!(j=Ib[b])){
j=b;
var u=Ib[j]={

};
j=(e.each(j.split(fa),function(b,p){
u[p]=!0
}),u)
}
}else j=e.extend({

},b);
b=j;
var d,C,z,s,f,l,g=[],n=!b.once&&[],t=function(j){
d=b.memory&&j;
C=!0;
l=s||0;
s=0;
f=g.length;
for(z=!0;
g&&l<f;
l++)if(!1===g[l].apply(j[0],j[1])&&b.stopOnFalse){
d=!1;
break
}z=!1;
g&&(n?n.length&&t(n.shift()):d?g=[]:m.disable())
},m={
add:function(){
if(g){
var j=g.length;
(function xc(j){
e.each(j,function(j,c){
var u=e.type(c);
"function"===u&&(!b.unique||!m.has(c))?g.push(c):c&&c.length&&"string"!==
u&&xc(c)
})
})(arguments);
z?f=g.length:d&&(s=j,t(d))
}return this
},remove:function(){
return g&&e.each(arguments,function(b,p){
for(var j;
-1<(j=e.inArray(p,g,j));
)g.splice(j,1),z&&(j<=f&&f--,j<=l&&l--)
}),this
},has:function(b){
return-1<e.inArray(b,g)
},empty:function(){
return g=[],this
},disable:function(){
return g=n=d=c,this
},disabled:function(){
return!g
},lock:function(){
return n=c,d||m.disable(),this
},locked:function(){
return!n
},fireWith:function(b,p){
return p=p||[],p=[b,p.slice?p.slice():p],g&&(!C||n)&&
(z?n.push(p):t(p)),this
},fire:function(){
return m.fireWith(this,arguments),this
},fired:function(){
return!!C
}
};
return m
};
e.extend({
Deferred:function(b){
var j=[["resolve","done",e.Callbacks("once memory"),"resolved"],["reject","fail",e.Callbacks("once memory"),"rejected"],["notify","progress",e.Callbacks("memory")]],c="pending",d={
state:function(){
return c
},always:function(){
return C.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return e.Deferred(function(p){
e.each(j,function(j,
c){
var u=c[0],d=b[j];
C[c[1]](e.isFunction(d)?function(){
var b=d.apply(this,arguments);
b&&e.isFunction(b.promise)?b.promise().done(p.resolve).fail(p.reject).progress(p.notify):p[u+"With"](this===C?p:this,[b])
}:p[u])
});
b=null
}).promise()
},promise:function(b){
return null!=b?e.extend(b,d):d
}
},C={

};
return d.pipe=d.then,e.each(j,function(b,p){
var e=p[2],f=p[3];
d[p[1]]=e.add;
f&&e.add(function(){
c=f
},j[b^1][2].disable,j[2][2].lock);
C[p[0]]=e.fire;
C[p[0]+"With"]=e.fireWith
}),d.promise(C),b&&b.call(C,C),C
},
when:function(b){
var j=0,c=aa.call(arguments),d=c.length,C=1!==d||b&&e.isFunction(b.promise)?d:0,z=1===C?b:e.Deferred(),s=function(b,p,j){
return function(c){
p[b]=this;
j[b]=1<arguments.length?aa.call(arguments):c;
j===f?z.notifyWith(p,j):--C||z.resolveWith(p,j)
}
},f,l,g;
if(1<d){
f=Array(d);
l=Array(d);
for(g=Array(d);
j<d;
j++)c[j]&&e.isFunction(c[j].promise)?c[j].promise().done(s(j,g,c)).fail(z.reject).progress(s(j,l,f)):--C
}return C||z.resolveWith(g,c),z.promise()
}
});
var Nc=e,bb,O,Ga,ga,Ha,Ia,T,ha,Ja,cb,
ua,Jb,K=D.createElement("div");
K.setAttribute("className","t");
K.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";
Ga=K.getElementsByTagName("*");
ga=K.getElementsByTagName("a")[0];
ga.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Ga||!Ga.length)bb={

};
else{
Ha=D.createElement("select");
Ia=Ha.appendChild(D.createElement("option"));
T=K.getElementsByTagName("input")[0];
O={
leadingWhitespace:3===K.firstChild.nodeType,tbody:!K.getElementsByTagName("tbody").length,htmlSerialize:!!K.getElementsByTagName("link").length,
style:/top/.test(ga.getAttribute("style")),hrefNormalized:"/a"===ga.getAttribute("href"),opacity:/^0.5/.test(ga.style.opacity),cssFloat:!!ga.style.cssFloat,checkOn:"on"===T.value,optSelected:Ia.selected,getSetAttribute:"t"!==K.className,enctype:!!D.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==D.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===D.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,
shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
T.checked=!0;
O.noCloneChecked=T.cloneNode(!0).checked;
Ha.disabled=!0;
O.optDisabled=!Ia.disabled;
try{
delete K.test
}catch(Pd){
O.deleteExpando=!1
}!K.addEventListener&&K.attachEvent&&K.fireEvent&&(K.attachEvent("onclick",Jb=function(){
O.noCloneEvent=!1
}),K.cloneNode(!0).fireEvent("onclick"),K.detachEvent("onclick",Jb));
T=D.createElement("input");
T.value="t";
T.setAttribute("type","radio");
O.radioValue="t"===T.value;
T.setAttribute("checked",
"checked");
T.setAttribute("name","t");
K.appendChild(T);
ha=D.createDocumentFragment();
ha.appendChild(K.lastChild);
O.checkClone=ha.cloneNode(!0).cloneNode(!0).lastChild.checked;
O.appendChecked=T.checked;
ha.removeChild(T);
ha.appendChild(K);
if(K.attachEvent)for(cb in{
submit:!0,change:!0,focusin:!0
})Ja="on"+cb,(ua=Ja in K)||(K.setAttribute(Ja,"return;
"),ua="function"==typeof K[Ja]),O[cb+"Bubbles"]=ua;
bb=(e(function(){
var p,j,c,e,d=D.getElementsByTagName("body")[0];
d&&(p=D.createElement("div"),p.style.cssText=
"visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",d.insertBefore(p,d.firstChild),j=D.createElement("div"),p.appendChild(j),j.innerHTML="<table><tr><td></td><td>t</td></tr></table>",c=j.getElementsByTagName("td"),c[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",ua=0===c[0].offsetHeight,c[0].style.display="",c[1].style.display="none",O.reliableHiddenOffsets=ua&&0===c[0].offsetHeight,j.innerHTML="",j.style.cssText="box-sizing:border-box;
-moz-box-sizing:border-box;
-webkit-box-sizing:border-box;
padding:1px;
border:1px;
display:block;
width:4px;
margin-top:1%;
position:absolute;
top:1%;
",
O.boxSizing=4===j.offsetWidth,O.doesNotIncludeMarginInBodyOffset=1!==d.offsetTop,b.getComputedStyle&&(O.pixelPosition="1%"!==(b.getComputedStyle(j,null)||{

}).top,O.boxSizingReliable="4px"===(b.getComputedStyle(j,null)||{
width:"4px"
}).width,e=D.createElement("div"),e.style.cssText=j.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",e.style.marginRight=e.style.width="0",j.style.width="1px",j.appendChild(e),O.reliableMarginRight=!parseFloat((b.getComputedStyle(e,null)||{

}).marginRight)),
"undefined"!=typeof j.style.zoom&&(j.innerHTML="",j.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",O.inlineBlockNeedsLayout=3===j.offsetWidth,j.style.display="block",j.style.overflow="visible",j.innerHTML="<div></div>",j.firstChild.style.width="5px",O.shrinkWrapBlocks=3!==j.offsetWidth,p.style.zoom=1),d.removeChild(p))
}),ha.removeChild(K),Ga=ga=Ha=Ia=T=ha=K=null,O)
}Nc.support=bb;
var tc=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,sc=/([A-Z])/g;

e.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(e.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(b){
return b=b.nodeType?e.cache[b[e.expando]]:b[e.expando],!!b&&!f(b)
},data:function(b,j,u,d){
if(e.acceptData(b)){
var C,z,s=e.expando,f="string"==typeof j,l=b.nodeType,g=l?e.cache:b,n=l?b[s]:b[s]&&s;
if(n&&g[n]&&(d||g[n].data)||!(f&&u===c)){
n||(l?b[s]=n=e.deletedIds.pop()||e.guid++:n=s);
g[n]||(g[n]={

},
l||(g[n].toJSON=e.noop));
if("object"==typeof j||"function"==typeof j)d?g[n]=e.extend(g[n],j):g[n].data=e.extend(g[n].data,j);
return C=g[n],d||(C.data||(C.data={

}),C=C.data),u!==c&&(C[e.camelCase(j)]=u),f?(z=C[j],null==z&&(z=C[e.camelCase(j)])):z=C,z
}
}
},removeData:function(b,j,c){
if(e.acceptData(b)){
var d,C,z,s=b.nodeType,l=s?e.cache:b,g=s?b[e.expando]:e.expando;
if(l[g]){
if(j&&(d=c?l[g]:l[g].data)){
e.isArray(j)||(j in d?j=[j]:(j=e.camelCase(j),j in d?j=[j]:j=j.split(" ")));
C=0;
for(z=j.length;
C<z;
C++)delete d[j[C]];

if(!(c?f:e.isEmptyObject)(d))return
}if(c||!(delete l[g].data,!f(l[g])))s?e.cleanData([b],!0):e.support.deleteExpando||l!=l.window?delete l[g]:l[g]=null
}
}
},_data:function(b,j,c){
return e.data(b,j,c,!0)
},acceptData:function(b){
var j=b.nodeName&&e.noData[b.nodeName.toLowerCase()];
return!j||!0!==j&&b.getAttribute("classid")===j
}
});
e.fn.extend({
data:function(b,j){
var u,A,C,z,s,f=this[0],l=0,g=null;
if(b===c){
if(this.length&&(g=e.data(f),1===f.nodeType&&!e._data(f,"parsedAttrs"))){
C=f.attributes;
for(s=C.length;
l<
s;
l++)z=C[l].name,z.indexOf("data-")||(z=e.camelCase(z.substring(5)),d(f,z,g[z]));
e._data(f,"parsedAttrs",!0)
}return g
}return"object"==typeof b?this.each(function(){
e.data(this,b)
}):(u=b.split(".",2),u[1]=u[1]?"."+u[1]:"",A=u[1]+"!",e.access(this,function(j){
if(j===c)return g=this.triggerHandler("getData"+A,[u[0]]),g===c&&f&&(g=e.data(f,b),g=d(f,b,g)),g===c&&u[1]?this.data(u[0]):g;
u[1]=j;
this.each(function(){
var c=e(this);
c.triggerHandler("setData"+A,u);
e.data(this,b,j);
c.triggerHandler("changeData"+
A,u)
})
},null,j,1<arguments.length,null,!1))
},removeData:function(b){
return this.each(function(){
e.removeData(this,b)
})
}
});
e.extend({
queue:function(b,j,c){
var d;
if(b)return j=(j||"fx")+"queue",d=e._data(b,j),c&&(!d||e.isArray(c)?d=e._data(b,j,e.makeArray(c)):d.push(c)),d||[]
},dequeue:function(b,j){
j=j||"fx";
var c=e.queue(b,j),d=c.length,C=c.shift(),f=e._queueHooks(b,j),s=function(){
e.dequeue(b,j)
};
"inprogress"===C&&(C=c.shift(),d--);
C&&("fx"===j&&c.unshift("inprogress"),delete f.stop,C.call(b,s,f));

!d&&f&&f.empty.fire()
},_queueHooks:function(b,j){
var c=j+"queueHooks";
return e._data(b,c)||e._data(b,c,{
empty:e.Callbacks("once memory").add(function(){
e.removeData(b,j+"queue",!0);
e.removeData(b,c,!0)
})
})
}
});
e.fn.extend({
queue:function(b,j){
var d=2;
return"string"!=typeof b&&(j=b,b="fx",d--),arguments.length<d?e.queue(this[0],b):j===c?this:this.each(function(){
var c=e.queue(this,b,j);
e._queueHooks(this,b);
"fx"===b&&"inprogress"!==c[0]&&e.dequeue(this,b)
})
},dequeue:function(b){
return this.each(function(){
e.dequeue(this,
b)
})
},delay:function(b,j){
return b=e.fx?e.fx.speeds[b]||b:b,j=j||"fx",this.queue(j,function(j,c){
var e=setTimeout(j,b);
c.stop=function(){
clearTimeout(e)
}
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,j){
var d,A=1,C=e.Deferred(),f=this,s=this.length,l=function(){
--A||C.resolveWith(f,[f])
};
"string"!=typeof b&&(j=b,b=c);
for(b=b||"fx";
s--;
)(d=e._data(f[s],b+"queueHooks"))&&d.empty&&(A++,d.empty.add(l));
return l(),C.promise(j)
}
});
var ba,Kb,Lb,Mb=/[\t\r\n]/g,Oc=/\r/g,Pc=/^(?:button|input)$/i,
Qc=/^(?:button|input|object|select|textarea)$/i,Rc=/^a(?:rea|)$/i,Nb=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Ob=e.support.getSetAttribute;
e.fn.extend({
attr:function(b,j){
return e.access(this,e.attr,b,j,1<arguments.length)
},removeAttr:function(b){
return this.each(function(){
e.removeAttr(this,b)
})
},prop:function(b,j){
return e.access(this,e.prop,b,j,1<arguments.length)
},removeProp:function(b){
return b=e.propFix[b]||
b,this.each(function(){
try{
this[b]=c,delete this[b]
}catch(j){

}
})
},addClass:function(b){
var j,c,d,C,f,s,l;
if(e.isFunction(b))return this.each(function(j){
e(this).addClass(b.call(this,j,this.className))
});
if(b&&"string"==typeof b){
j=b.split(fa);
c=0;
for(d=this.length;
c<d;
c++)if(C=this[c],1===C.nodeType)if(!C.className&&1===j.length)C.className=b;
else{
f=" "+C.className+" ";
s=0;
for(l=j.length;
s<l;
s++)0>f.indexOf(" "+j[s]+" ")&&(f+=j[s]+" ");
C.className=e.trim(f)
}
}return this
},removeClass:function(b){
var j,
d,A,C,f,s,l;
if(e.isFunction(b))return this.each(function(j){
e(this).removeClass(b.call(this,j,this.className))
});
if(b&&"string"==typeof b||b===c){
j=(b||"").split(fa);
s=0;
for(l=this.length;
s<l;
s++)if(A=this[s],1===A.nodeType&&A.className){
d=(" "+A.className+" ").replace(Mb," ");
C=0;
for(f=j.length;
C<f;
C++)for(;
0<=d.indexOf(" "+j[C]+" ");
)d=d.replace(" "+j[C]+" "," ");
A.className=b?e.trim(d):""
}
}return this
},toggleClass:function(b,j){
var c=typeof b,d="boolean"==typeof j;
return e.isFunction(b)?this.each(function(c){
e(this).toggleClass(b.call(this,
c,this.className,j),j)
}):this.each(function(){
if("string"===c)for(var C,f=0,s=e(this),l=j,g=b.split(fa);
C=g[f++];
)l=d?l:!s.hasClass(C),s[l?"addClass":"removeClass"](C);
else if("undefined"===c||"boolean"===c)this.className&&e._data(this,"__className__",this.className),this.className=this.className||!1===b?"":e._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var j=0,c=this.length;
j<c;
j++)if(1===this[j].nodeType&&0<=(" "+this[j].className+" ").replace(Mb," ").indexOf(b))return!0;

return!1
},val:function(b){
var j,d,A,f=this[0];
if(arguments.length)return A=e.isFunction(b),this.each(function(d){
var u,f=e(this);
if(1===this.nodeType&&(A?u=b.call(this,d,f.val()):u=b,null==u?u="":"number"==typeof u?u+="":e.isArray(u)&&(u=e.map(u,function(b){
return null==b?"":b+""
})),j=e.valHooks[this.type]||e.valHooks[this.nodeName.toLowerCase()],!j||!("set"in j)||j.set(this,u,"value")===c))this.value=u
});
if(f)return j=e.valHooks[f.type]||e.valHooks[f.nodeName.toLowerCase()],j&&"get"in j&&(d=j.get(f,
"value"))!==c?d:(d=f.value,"string"==typeof d?d.replace(Oc,""):null==d?"":d)
}
});
e.extend({
valHooks:{
option:{
get:function(b){
var j=b.attributes.value;
return!j||j.specified?b.value:b.text
}
},select:{
get:function(b){
var j,c,d=b.selectedIndex,f=[],l=b.options,s="select-one"===b.type;
if(0>d)return null;
b=s?d:0;
for(c=s?d+1:l.length;
b<c;
b++)if(j=l[b],j.selected&&(e.support.optDisabled?!j.disabled:null===j.getAttribute("disabled"))&&(!j.parentNode.disabled||!e.nodeName(j.parentNode,"optgroup"))){
j=e(j).val();

if(s)return j;
f.push(j)
}return s&&!f.length&&l.length?e(l[d]).val():f
},set:function(b,j){
var c=e.makeArray(j);
return e(b).find("option").each(function(){
this.selected=0<=e.inArray(e(this).val(),c)
}),c.length||(b.selectedIndex=-1),c
}
}
},attrFn:{

},attr:function(b,j,d,A){
var f,l,s=b.nodeType;
if(b&&!(3===s||8===s||2===s)){
if(A&&e.isFunction(e.fn[j]))return e(b)[j](d);
if("undefined"==typeof b.getAttribute)return e.prop(b,j,d);
(A=1!==s||!e.isXMLDoc(b))&&(j=j.toLowerCase(),l=e.attrHooks[j]||(Nb.test(j)?Kb:
ba));
if(d!==c){
if(null===d){
e.removeAttr(b,j);
return
}return l&&"set"in l&&A&&(f=l.set(b,d,j))!==c?f:(b.setAttribute(j,d+""),d)
}return l&&"get"in l&&A&&null!==(f=l.get(b,j))?f:(f=b.getAttribute(j),null===f?c:f)
}
},removeAttr:function(b,j){
var c,d,f,l,s=0;
if(j&&1===b.nodeType)for(d=j.split(fa);
s<d.length;
s++)(f=d[s])&&(c=e.propFix[f]||f,l=Nb.test(f),l||e.attr(b,f,""),b.removeAttribute(Ob?f:c),l&&c in b&&(b[c]=!1))
},attrHooks:{
type:{
set:function(b,j){
if(Pc.test(b.nodeName)&&b.parentNode)e.error("type property can't be changed");

else if(!e.support.radioValue&&"radio"===j&&e.nodeName(b,"input")){
var c=b.value;
return b.setAttribute("type",j),c&&(b.value=c),j
}
}
},value:{
get:function(b,j){
return ba&&e.nodeName(b,"button")?ba.get(b,j):j in b?b.value:null
},set:function(b,j,c){
if(ba&&e.nodeName(b,"button"))return ba.set(b,j,c);
b.value=j
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",
usemap:"useMap",frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(b,j,d){
var A,f,l,s=b.nodeType;
if(b&&!(3===s||8===s||2===s))return l=1!==s||!e.isXMLDoc(b),l&&(j=e.propFix[j]||j,f=e.propHooks[j]),d!==c?f&&"set"in f&&(A=f.set(b,d,j))!==c?A:b[j]=d:f&&"get"in f&&null!==(A=f.get(b,j))?A:b[j]
},propHooks:{
tabIndex:{
get:function(b){
var j=b.getAttributeNode("tabindex");
return j&&j.specified?parseInt(j.value,10):Qc.test(b.nodeName)||Rc.test(b.nodeName)&&b.href?0:c
}
}
}
});
Kb={
get:function(b,
j){
var d,A=e.prop(b,j);
return!0===A||"boolean"!=typeof A&&(d=b.getAttributeNode(j))&&!1!==d.nodeValue?j.toLowerCase():c
},set:function(b,j,c){
var d;
return!1===j?e.removeAttr(b,c):(d=e.propFix[c]||c,d in b&&(b[d]=!0),b.setAttribute(c,c.toLowerCase())),c
}
};
Ob||(Lb={
name:!0,id:!0,coords:!0
},ba=e.valHooks.button={
get:function(b,j){
var d;
return d=b.getAttributeNode(j),d&&(Lb[j]?""!==d.value:d.specified)?d.value:c
},set:function(b,j,c){
var d=b.getAttributeNode(c);
return d||(d=D.createAttribute(c),b.setAttributeNode(d)),
d.value=j+""
}
},e.each(["width","height"],function(b,j){
e.attrHooks[j]=e.extend(e.attrHooks[j],{
set:function(b,p){
if(""===p)return b.setAttribute(j,"auto"),p
}
})
}),e.attrHooks.contenteditable={
get:ba.get,set:function(b,j,c){
""===j&&(j="false");
ba.set(b,j,c)
}
});
e.support.hrefNormalized||e.each(["href","src","width","height"],function(b,j){
e.attrHooks[j]=e.extend(e.attrHooks[j],{
get:function(b){
b=b.getAttribute(j,2);
return null===b?c:b
}
})
});
e.support.style||(e.attrHooks.style={
get:function(b){
return b.style.cssText.toLowerCase()||
c
},set:function(b,j){
return b.style.cssText=j+""
}
});
e.support.optSelected||(e.propHooks.selected=e.extend(e.propHooks.selected,{
get:function(b){
b=b.parentNode;
return b&&(b.selectedIndex,b.parentNode&&b.parentNode.selectedIndex),null
}
}));
e.support.enctype||(e.propFix.enctype="encoding");
e.support.checkOn||e.each(["radio","checkbox"],function(){
e.valHooks[this]={
get:function(b){
return null===b.getAttribute("value")?"on":b.value
}
}
});
e.each(["radio","checkbox"],function(){
e.valHooks[this]=e.extend(e.valHooks[this],
{
set:function(b,j){
if(e.isArray(j))return b.checked=0<=e.inArray(e(b).val(),j)
}
})
});
var db=/^(?:textarea|input|select)$/i,Pb=/^([^\.]*|)(?:\.(.+)|)$/,Sc=/(?:^|\s)hover(\.\S+|)\b/,Tc=/^key/,Uc=/^(?:mouse|contextmenu)|click/,Qb=/^(?:focusinfocus|focusoutblur)$/,Rb=function(b){
return e.event.special.hover?b:b.replace(Sc,"mouseenter$1 mouseleave$1")
};
e.event={
add:function(b,j,d,A,f){
var l,s,g,n,t,m,q,v,r;
if(!(3===b.nodeType||8===b.nodeType||!j||!d||!(l=e._data(b)))){
d.handler&&(q=d,d=q.handler,f=q.selector);

d.guid||(d.guid=e.guid++);
(g=l.events)||(l.events=g={

});
(s=l.handle)||(l.handle=s=function(b){
return"undefined"!=typeof e&&(!b||e.event.triggered!==b.type)?e.event.dispatch.apply(s.elem,arguments):c
},s.elem=b);
j=e.trim(Rb(j)).split(" ");
for(l=0;
l<j.length;
l++){
n=Pb.exec(j[l])||[];
t=n[1];
m=(n[2]||"").split(".").sort();
r=e.event.special[t]||{

};
t=(f?r.delegateType:r.bindType)||t;
r=e.event.special[t]||{

};
n=e.extend({
type:t,origType:n[1],data:A,handler:d,guid:d.guid,selector:f,needsContext:f&&e.expr.match.needsContext.test(f),
namespace:m.join(".")
},q);
v=g[t];
if(!v&&(v=g[t]=[],v.delegateCount=0,!r.setup||!1===r.setup.call(b,A,m,s)))b.addEventListener?b.addEventListener(t,s,!1):b.attachEvent&&b.attachEvent("on"+t,s);
r.add&&(r.add.call(b,n),n.handler.guid||(n.handler.guid=d.guid));
f?v.splice(v.delegateCount++,0,n):v.push(n);
e.event.global[t]=!0
}b=null
}
},global:{

},remove:function(b,j,c,d,f){
var l,s,g,n,t,m,q,r,v,x,B=e.hasData(b)&&e._data(b);
if(B&&(q=B.events)){
j=e.trim(Rb(j||"")).split(" ");
for(l=0;
l<j.length;
l++)if(s=Pb.exec(j[l])||
[],g=n=s[1],s=s[2],g){
r=e.event.special[g]||{

};
g=(d?r.delegateType:r.bindType)||g;
v=q[g]||[];
t=v.length;
s=s?RegExp("(^|\\.)"+s.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(m=0;
m<v.length;
m++)x=v[m],(f||n===x.origType)&&(!c||c.guid===x.guid)&&(!s||s.test(x.namespace))&&(!d||d===x.selector||"**"===d&&x.selector)&&(v.splice(m--,1),x.selector&&v.delegateCount--,r.remove&&r.remove.call(b,x));
0===v.length&&t!==v.length&&((!r.teardown||!1===r.teardown.call(b,s,B.handle))&&e.removeEvent(b,
g,B.handle),delete q[g])
}else for(g in q)e.event.remove(b,g+j[l],c,d,!0);
e.isEmptyObject(q)&&(delete B.handle,e.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(p,j,d,A){
if(!d||3!==d.nodeType&&8!==d.nodeType){
var f,l,s,g,n,t,m,q=p.type||p;
g=[];
if(!Qb.test(q+e.event.triggered)&&(0<=q.indexOf("!")&&(q=q.slice(0,-1),f=!0),0<=q.indexOf(".")&&(g=q.split("."),q=g.shift(),g.sort()),d&&!e.event.customEvent[q]||e.event.global[q]))if(p="object"==typeof p?p[e.expando]?
p:new e.Event(q,p):new e.Event(q),p.type=q,p.isTrigger=!0,p.exclusive=f,p.namespace=g.join("."),p.namespace_re=p.namespace?RegExp("(^|\\.)"+g.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,g=0>q.indexOf(":")?"on"+q:"",d){
if(p.result=c,p.target||(p.target=d),j=null!=j?e.makeArray(j):[],j.unshift(p),n=e.event.special[q]||{

},!(n.trigger&&!1===n.trigger.apply(d,j))){
m=[[d,n.bindType||q]];
if(!A&&!n.noBubble&&!e.isWindow(d)){
l=n.delegateType||q;
f=Qb.test(l+q)?d:d.parentNode;
for(s=d;
f;
f=f.parentNode)m.push([f,l]),
s=f;
s===(d.ownerDocument||D)&&m.push([s.defaultView||s.parentWindow||b,l])
}for(l=0;
l<m.length&&!p.isPropagationStopped();
l++)f=m[l][0],p.type=m[l][1],(t=(e._data(f,"events")||{

})[p.type]&&e._data(f,"handle"))&&t.apply(f,j),(t=g&&f[g])&&e.acceptData(f)&&t.apply&&!1===t.apply(f,j)&&p.preventDefault();
return p.type=q,!A&&!p.isDefaultPrevented()&&(!n._default||!1===n._default.apply(d.ownerDocument,j))&&("click"!==q||!e.nodeName(d,"a"))&&e.acceptData(d)&&g&&d[q]&&("focus"!==q&&"blur"!==q||0!==p.target.offsetWidth)&&
!e.isWindow(d)&&(s=d[g],s&&(d[g]=null),e.event.triggered=q,d[q](),e.event.triggered=c,s&&(d[g]=s)),p.result
}
}else for(l in d=e.cache,d)d[l].events&&d[l].events[q]&&e.event.trigger(p,j,d[l].handle.elem,!0)
}
},dispatch:function(p){
p=e.event.fix(p||b.event);
var j,d,A,f,l,s,g=(e._data(this,"events")||{

})[p.type]||[],n=g.delegateCount,t=aa.call(arguments),m=!p.exclusive&&!p.namespace,q=e.event.special[p.type]||{

},v=[];
t[0]=p;
p.delegateTarget=this;
if(!(q.preDispatch&&!1===q.preDispatch.call(this,p))){
if(n&&
(!p.button||"click"!==p.type))for(d=p.target;
d!=this;
d=d.parentNode||this)if(!0!==d.disabled||"click"!==p.type){
f={

};
l=[];
for(j=0;
j<n;
j++)A=g[j],s=A.selector,f[s]===c&&(f[s]=A.needsContext?0<=e(s,this).index(d):e.find(s,this,null,[d]).length),f[s]&&l.push(A);
l.length&&v.push({
elem:d,matches:l
})
}g.length>n&&v.push({
elem:this,matches:g.slice(n)
});
for(j=0;
j<v.length&&!p.isPropagationStopped();
j++){
f=v[j];
p.currentTarget=f.elem;
for(d=0;
d<f.matches.length&&!p.isImmediatePropagationStopped();
d++)if(A=f.matches[d],
m||!p.namespace&&!A.namespace||p.namespace_re&&p.namespace_re.test(A.namespace))p.data=A.data,p.handleObj=A,A=((e.event.special[A.origType]||{

}).handle||A.handler).apply(f.elem,t),A!==c&&(p.result=A,!1===A&&(p.preventDefault(),p.stopPropagation()))
}return q.postDispatch&&q.postDispatch.call(this,p),p.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,c){
return null==b.which&&(b.which=null!=c.charCode?c.charCode:c.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,j){
var d,e,f,l=j.button,s=j.fromElement;
return null==b.pageX&&null!=j.clientX&&(d=b.target.ownerDocument||D,e=d.documentElement,f=d.body,b.pageX=j.clientX+(e&&e.scrollLeft||f&&f.scrollLeft||0)-(e&&e.clientLeft||
f&&f.clientLeft||0),b.pageY=j.clientY+(e&&e.scrollTop||f&&f.scrollTop||0)-(e&&e.clientTop||f&&f.clientTop||0)),!b.relatedTarget&&s&&(b.relatedTarget=s===b.target?j.toElement:s),!b.which&&l!==c&&(b.which=l&1?1:l&2?3:l&4?2:0),b
}
},fix:function(b){
if(b[e.expando])return b;
var c,d,f=b,l=e.event.fixHooks[b.type]||{

},g=l.props?this.props.concat(l.props):this.props;
b=e.Event(f);
for(c=g.length;
c;
)d=g[--c],b[d]=f[d];
return b.target||(b.target=f.srcElement||D),3===b.target.nodeType&&(b.target=b.target.parentNode),
b.metaKey=!!b.metaKey,l.filter?l.filter(b,f):b
},special:{
load:{
noBubble:!0
},focus:{
delegateType:"focusin"
},blur:{
delegateType:"focusout"
},beforeunload:{
setup:function(b,c,d){
e.isWindow(this)&&(this.onbeforeunload=d)
},teardown:function(b,c){
this.onbeforeunload===c&&(this.onbeforeunload=null)
}
}
},simulate:function(b,c,d,f){
b=e.extend(new e.Event,d,{
type:b,isSimulated:!0,originalEvent:{

}
});
f?e.event.trigger(b,null,c):e.event.dispatch.call(c,b);
b.isDefaultPrevented()&&d.preventDefault()
}
};
e.event.handle=
e.event.dispatch;
e.removeEvent=D.removeEventListener?function(b,c,d){
b.removeEventListener&&b.removeEventListener(c,d,!1)
}:function(b,c,d){
c="on"+c;
b.detachEvent&&("undefined"==typeof b[c]&&(b[c]=null),b.detachEvent(c,d))
};
e.Event=function(b,c){
if(this instanceof e.Event)b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||!1===b.returnValue||b.getPreventDefault&&b.getPreventDefault()?m:g):this.type=b,c&&e.extend(this,c),this.timeStamp=b&&b.timeStamp||e.now(),
this[e.expando]=!0;
else return new e.Event(b,c)
};
e.Event.prototype={
preventDefault:function(){
this.isDefaultPrevented=m;
var b=this.originalEvent;
b&&(b.preventDefault?b.preventDefault():b.returnValue=!1)
},stopPropagation:function(){
this.isPropagationStopped=m;
var b=this.originalEvent;
b&&(b.stopPropagation&&b.stopPropagation(),b.cancelBubble=!0)
},stopImmediatePropagation:function(){
this.isImmediatePropagationStopped=m;
this.stopPropagation()
},isDefaultPrevented:g,isPropagationStopped:g,isImmediatePropagationStopped:g
};

e.each({
mouseenter:"mouseover",mouseleave:"mouseout"
},function(b,c){
e.event.special[b]={
delegateType:c,bindType:c,handle:function(b){
var p,d=b.relatedTarget,f=b.handleObj;
if(!d||d!==this&&!e.contains(this,d))b.type=f.origType,p=f.handler.apply(this,arguments),b.type=c;
return p
}
}
});
e.support.submitBubbles||(e.event.special.submit={
setup:function(){
if(e.nodeName(this,"form"))return!1;
e.event.add(this,"click._submit keypress._submit",function(b){
b=b.target;
(b=e.nodeName(b,"input")||e.nodeName(b,"button")?
b.form:c)&&!e._data(b,"_submit_attached")&&(e.event.add(b,"submit._submit",function(b){
b._submit_bubble=!0
}),e._data(b,"_submit_attached",!0))
})
},postDispatch:function(b){
b._submit_bubble&&(delete b._submit_bubble,this.parentNode&&!b.isTrigger&&e.event.simulate("submit",this.parentNode,b,!0))
},teardown:function(){
if(e.nodeName(this,"form"))return!1;
e.event.remove(this,"._submit")
}
});
e.support.changeBubbles||(e.event.special.change={
setup:function(){
if(db.test(this.nodeName)){
if("checkbox"===this.type||
"radio"===this.type)e.event.add(this,"propertychange._change",function(b){
"checked"===b.originalEvent.propertyName&&(this._just_changed=!0)
}),e.event.add(this,"click._change",function(b){
this._just_changed&&!b.isTrigger&&(this._just_changed=!1);
e.event.simulate("change",this,b,!0)
});
return!1
}e.event.add(this,"beforeactivate._change",function(b){
b=b.target;
db.test(b.nodeName)&&!e._data(b,"_change_attached")&&(e.event.add(b,"change._change",function(b){
this.parentNode&&!b.isSimulated&&!b.isTrigger&&
e.event.simulate("change",this.parentNode,b,!0)
}),e._data(b,"_change_attached",!0))
})
},handle:function(b){
var c=b.target;
if(this!==c||b.isSimulated||b.isTrigger||"radio"!==c.type&&"checkbox"!==c.type)return b.handleObj.handler.apply(this,arguments)
},teardown:function(){
return e.event.remove(this,"._change"),!db.test(this.nodeName)
}
});
e.support.focusinBubbles||e.each({
focus:"focusin",blur:"focusout"
},function(b,c){
var d=0,f=function(b){
e.event.simulate(c,b.target,e.event.fix(b),!0)
};
e.event.special[c]=
{
setup:function(){
0===d++&&D.addEventListener(b,f,!0)
},teardown:function(){
0===--d&&D.removeEventListener(b,f,!0)
}
}
});
e.fn.extend({
on:function(b,j,d,f,l){
var z,s;
if("object"==typeof b){
"string"!=typeof j&&(d=d||j,j=c);
for(s in b)this.on(s,j,d,b[s],l);
return this
}null==d&&null==f?(f=j,d=j=c):null==f&&("string"==typeof j?(f=d,d=c):(f=d,d=j,j=c));
if(!1===f)f=g;
else if(!f)return this;
return 1===l&&(z=f,f=function(b){
return e().off(b),z.apply(this,arguments)
},f.guid=z.guid||(z.guid=e.guid++)),this.each(function(){
e.event.add(this,
b,f,d,j)
})
},one:function(b,c,d,e){
return this.on(b,c,d,e,1)
},off:function(b,j,d){
var f,l;
if(b&&b.preventDefault&&b.handleObj)return f=b.handleObj,e(b.delegateTarget).off(f.namespace?f.origType+"."+f.namespace:f.origType,f.selector,f.handler),this;
if("object"==typeof b){
for(l in b)this.off(l,j,b[l]);
return this
}if(!1===j||"function"==typeof j)d=j,j=c;
return!1===d&&(d=g),this.each(function(){
e.event.remove(this,b,d,j)
})
},bind:function(b,c,d){
return this.on(b,null,c,d)
},unbind:function(b,c){
return this.off(b,
null,c)
},live:function(b,c,d){
return e(this.context).on(b,this.selector,c,d),this
},die:function(b,c){
return e(this.context).off(b,this.selector||"**",c),this
},delegate:function(b,c,d,e){
return this.on(c,b,d,e)
},undelegate:function(b,c,d){
return 1===arguments.length?this.off(b,"**"):this.off(c,b||"**",d)
},trigger:function(b,c){
return this.each(function(){
e.event.trigger(b,c,this)
})
},triggerHandler:function(b,c){
if(this[0])return e.event.trigger(b,c,this[0],!0)
},toggle:function(b){
var c=arguments,d=
b.guid||e.guid++,f=0,l=function(d){
var u=(e._data(this,"lastToggle"+b.guid)||0)%f;
return e._data(this,"lastToggle"+b.guid,u+1),d.preventDefault(),c[u].apply(this,arguments)||!1
};
for(l.guid=d;
f<c.length;
)c[f++].guid=d;
return this.click(l)
},hover:function(b,c){
return this.mouseenter(b).mouseleave(c||b)
}
});
e.each("blur focus focusin focusout load resize scroll unload click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup error contextmenu".split(" "),
function(b,c){
e.fn[c]=function(b,p){
return null==p&&(p=b,b=null),0<arguments.length?this.on(c,null,b,p):this.trigger(c)
};
Tc.test(c)&&(e.event.fixHooks[c]=e.event.keyHooks);
Uc.test(c)&&(e.event.fixHooks[c]=e.event.mouseHooks)
});
var Vc=b,F=function(b,c,d,e){
d=d||[];
c=c||X;
var f,l,s,g,n=c.nodeType;
if(!b||"string"!=typeof b)return d;
if(1!==n&&9!==n)return[];
s=Ka(c);
if(!s&&!e&&(f=Wc.exec(b)))if(g=f[1])if(9===n){
l=c.getElementById(g);
if(!l||!l.parentNode)return d;
if(l.id===g)return d.push(l),d
}else{
if(c.ownerDocument&&
(l=c.ownerDocument.getElementById(g))&&Sb(c,l)&&l.id===g)return d.push(l),d
}else{
if(f[2])return oa.apply(d,pa.call(c.getElementsByTagName(b),0)),d;
if((g=f[3])&&Tb&&c.getElementsByClassName)return oa.apply(d,pa.call(c.getElementsByClassName(g),0)),d
}return eb(b.replace(La,"$1"),c,d,e,s)
},va=function(b){
return function(c){
return"input"===c.nodeName.toLowerCase()&&c.type===b
}
},Ub=function(b){
return function(c){
var d=c.nodeName.toLowerCase();
return("input"===d||"button"===d)&&c.type===b
}
},ia=function(b){
return Y(function(c){
return c=
+c,Y(function(d,e){
for(var f,l=b([],d.length,c),s=l.length;
s--;
)d[f=l[s]]&&(d[f]=!(e[f]=d[f]))
})
})
},Ma=function(b,c,d){
if(b===c)return d;
for(b=b.nextSibling;
b;
){
if(b===c)return-1;
b=b.nextSibling
}return 1
},Oa=function(b,c){
var d,e,f,l,s,g,n;
if(s=Vb[I][b])return c?0:s.slice(0);
s=b;
g=[];
for(n=L.preFilter;
s;
){
if(!d||(e=Xc.exec(s)))e&&(s=s.slice(e[0].length)),g.push(f=[]);
d=!1;
if(e=Yc.exec(s))f.push(d=new Wb(e.shift())),s=s.slice(d.length),d.type=e[0].replace(La," ");
for(l in L.filter)(e=Na[l].exec(s))&&
(!n[l]||(e=n[l](e,X,!0)))&&(f.push(d=new Wb(e.shift())),s=s.slice(d.length),d.type=l,d.matches=e);
if(!d)break
}return c?s.length:s?F.error(b):Vb(b,g).slice(0)
},gb=function(b,c,d){
var e=c.dir,f=d&&"parentNode"===c.dir,l=Zc++;
return c.first?function(c,j,d){
for(;
c=c[e];
)if(f||1===c.nodeType)return b(c,j,d)
}:function(c,j,d){
if(d)for(;
c=c[e];
){
if((f||1===c.nodeType)&&b(c,j,d))return c
}else for(var u,g=wa+" "+l+" ",n=g+fb;
c=c[e];
)if(f||1===c.nodeType){
if((u=c[I])===n)return c.sizset;
if("string"==typeof u&&
0===u.indexOf(g)){
if(c.sizset)return c
}else{
c[I]=n;
if(b(c,j,d))return c.sizset=!0,c;
c.sizset=!1
}
}
}
},hb=function(b){
return 1<b.length?function(c,d,e){
for(var f=b.length;
f--;
)if(!b[f](c,d,e))return!1;
return!0
}:b[0]
},Pa=function(b,c,d,e,f){
for(var l,s=[],g=0,n=b.length,t=null!=c;
g<n;
g++)if(l=b[g])if(!d||d(l,e,f))s.push(l),t&&c.push(g);
return s
},ib=function(b,c,d,e,f,l){
return e&&!e[I]&&(e=ib(e)),f&&!f[I]&&(f=ib(f,l)),Y(function(l,g,n,z){
if(!l||!f){
var t,m,q=[],v=[],r=g.length;
if(!(m=l)){
m=c||"*";
var x=
n.nodeType?[n]:n,B=[];
t=0;
for(var y=x.length;
t<y;
t++)F(m,x[t],B,l);
m=B
}x=b&&(l||!c)?Pa(m,q,b,n,z):m;
B=d?f||(l?b:r||e)?[]:g:x;
d&&d(x,B,n,z);
if(e){
m=Pa(B,v);
e(m,[],n,z);
for(n=m.length;
n--;
)if(t=m[n])B[v[n]]=!(x[v[n]]=t)
}if(l)for(n=b&&B.length;
n--;
){
if(t=B[n])l[q[n]]=!(g[q[n]]=t)
}else B=Pa(B===g?B.splice(r,B.length):B),f?f(null,g,B,z):oa.apply(g,B)
}
})
},jb=function(b){
var c,d,e,f=b.length,l=L.relative[b[0].type];
d=l||L.relative[" "];
for(var g=l?1:0,n=gb(function(b){
return b===c
},d,!0),t=gb(function(b){
return-1<
Xb.call(c,b)
},d,!0),m=[function(b,p,d){
return!l&&(d||p!==Qa)||((c=p).nodeType?n(b,p,d):t(b,p,d))
}];
g<f;
g++)if(d=L.relative[b[g].type])m=[gb(hb(m),d)];
else{
d=L.filter[b[g].type].apply(null,b[g].matches);
if(d[I]){
for(e=++g;
e<f&&!L.relative[b[e].type];
e++);
return ib(1<g&&hb(m),1<g&&b.slice(0,g-1).join("").replace(La,"$1"),d,g<e&&jb(b.slice(g,e)),e<f&&jb(b=b.slice(e)),e<f&&b.join(""))
}m.push(d)
}return hb(m)
},eb=function(b,c,d,e,f){
var l,g,n,t,m=Oa(b);
if(!e&&1===m.length){
g=m[0]=m[0].slice(0);
if(2<g.length&&
"ID"===(n=g[0]).type&&9===c.nodeType&&!f&&L.relative[g[1].type]){
c=L.find.ID(n.matches[0].replace(ja,""),c,f)[0];
if(!c)return d;
b=b.slice(g.shift().length)
}for(l=Na.POS.test(b)?-1:g.length-1;
0<=l;
l--){
n=g[l];
if(L.relative[t=n.type])break;
if(t=L.find[t])if(e=t(n.matches[0].replace(ja,""),kb.test(g[0].type)&&c.parentNode||c,f)){
g.splice(l,1);
b=e.length&&g.join("");
if(!b)return oa.apply(d,pa.call(e,0)),d;
break
}
}
}return lb(b,m)(e,c,f,d,kb.test(b)),d
},Yb=function(){

},fb,mb,L,Ra,Ka,Sb,lb,nb,xa,Qa,Zb=!0,
I=("sizcache"+Math.random()).replace(".",""),Wb=String,X=Vc.document,W=X.documentElement,wa=0,Zc=0,$c=[].pop,oa=[].push,pa=[].slice,Xb=[].indexOf||function(b){
for(var c=0,d=this.length;
c<d;
c++)if(this[c]===b)return c;
return-1
},Y=function(b,c){
return b[I]=null==c||c,b
},ob=function(){
var b={

},c=[];
return Y(function(d,e){
return c.push(d)>L.cacheLength&&delete b[c.shift()],b[d]=e
},b)
},$b=ob(),Vb=ob(),ac=ob(),bc="\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)[\\x20\\t\\r\\n\\f]*(?:([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|("+
"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w#")+")|)|)[\\x20\\t\\r\\n\\f]*\\]",pb=":((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)(?:\\((?:(['\"])((?:\\\\.|[^\\\\])*?)\\2|([^()[\\]]*|(?:(?:"+bc+")|[^:]|\\\\.)*|.*))\\)|)",La=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,Xc=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,Yc=/^[\x20\t\r\n\f]*([\x20\t\r\n\f>+~])[\x20\t\r\n\f]*/,ad=RegExp(pb),Wc=/^(?:#([\w\-]+)|(\w+)|\.([\w\-]+))$/,kb=/[\x20\t\r\n\f]*[+~]/,bd=/h\d/i,cd=/input|select|textarea|button/i,ja=/\\(?!\\)/g,
Na={
ID:/^#((?:\\.|[-\w]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[-\w]|[^\x00-\xa0])+)/,NAME:/^\[name=['"]?((?:\\.|[-\w]|[^\x00-\xa0])+)['"]?\]/,TAG:RegExp("^("+"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w*")+")"),ATTR:RegExp("^"+bc),PSEUDO:RegExp("^"+pb),POS:/:(even|odd|eq|gt|lt|nth|first|last)(?:\([\x20\t\r\n\f]*((?:-\d)?\d*)[\x20\t\r\n\f]*\)|)(?=[^-]|$)/i,CHILD:RegExp("^:(only|nth|first|last)-child(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)",
"i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)","i")
},ca=function(b){
var c=X.createElement("div");
try{
return b(c)
}catch(d){
return!1
}finally{

}
},dd=ca(function(b){
return b.appendChild(X.createComment("")),!b.getElementsByTagName("*").length
}),ed=ca(function(b){
return b.innerHTML="<a href='#'></a>",b.firstChild&&"undefined"!==typeof b.firstChild.getAttribute&&"#"===b.firstChild.getAttribute("href")
}),
fd=ca(function(b){
b.innerHTML="<select></select>";
b=typeof b.lastChild.getAttribute("multiple");
return"boolean"!==b&&"string"!==b
}),Tb=ca(function(b){
return b.innerHTML="<div class='hidden e'></div><div class='hidden'></div>",!b.getElementsByClassName||!b.getElementsByClassName("e").length?!1:(b.lastChild.className="e",2===b.getElementsByClassName("e").length)
}),gd=ca(function(b){
b.id=I+0;
b.innerHTML="<a name='"+I+"'></a><div name='"+I+"'></div>";
W.insertBefore(b,W.firstChild);
var c=X.getElementsByName&&
X.getElementsByName(I).length===2+X.getElementsByName(I+0).length;
return mb=!X.getElementById(I),W.removeChild(b),c
});
try{
pa.call(W.childNodes,0)[0].nodeType
}catch(Qd){
pa=function(b){
for(var c,d=[];
c=this[b];
b++)d.push(c);
return d
}
}F.matches=function(b,c){
return F(b,null,null,c)
};
F.matchesSelector=function(b,c){
return 0<F(c,null,null,[b]).length
};
Ra=F.getText=function(b){
var c,d="",e=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=
b.nextSibling)d+=Ra(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[e];
e++)d+=Ra(c);
return d
};
Ka=F.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Sb=F.contains=W.contains?function(b,c){
var d=9===b.nodeType?b.documentElement:b,e=c&&c.parentNode;
return b===e||!(!e||!(1===e.nodeType&&d.contains&&d.contains(e)))
}:W.compareDocumentPosition?function(b,c){
return c&&!!(b.compareDocumentPosition(c)&16)
}:function(b,c){
for(;
c=c.parentNode;
)if(c===b)return!0;

return!1
};
F.attr=function(b,c){
var d,e=Ka(b);
return e||(c=c.toLowerCase()),(d=L.attrHandle[c])?d(b):e||fd?b.getAttribute(c):(d=b.getAttributeNode(c),d?"boolean"==typeof b[c]?b[c]?c:null:d.specified?d.value:null:null)
};
L=F.selectors={
cacheLength:50,createPseudo:Y,match:Na,attrHandle:ed?{

}:{
href:function(b){
return b.getAttribute("href",2)
},type:function(b){
return b.getAttribute("type")
}
},find:{
ID:mb?function(b,c,d){
if("undefined"!==typeof c.getElementById&&!d)return(b=c.getElementById(b))&&b.parentNode?
[b]:[]
}:function(b,c,d){
if("undefined"!==typeof c.getElementById&&!d)return(c=c.getElementById(b))?c.id===b||"undefined"!==typeof c.getAttributeNode&&c.getAttributeNode("id").value===b?[c]:void 0:[]
},TAG:dd?function(b,c){
if("undefined"!==typeof c.getElementsByTagName)return c.getElementsByTagName(b)
}:function(b,c){
var d=c.getElementsByTagName(b);
if("*"===b){
for(var e,f=[],l=0;
e=d[l];
l++)1===e.nodeType&&f.push(e);
return f
}return d
},NAME:gd&&function(b,c){
if("undefined"!==typeof c.getElementsByName)return c.getElementsByName(name)
},
CLASS:Tb&&function(b,c,d){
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
return b[1]=b[1].replace(ja,""),b[3]=(b[4]||b[5]||"").replace(ja,""),"~="===b[2]&&(b[3]=" "+b[3]+" "),b.slice(0,4)
},CHILD:function(b){
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||F.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&F.error(b[0]),b
},PSEUDO:function(b){
var c,d;
if(Na.CHILD.test(b[0]))return null;
if(b[3])b[2]=b[3];
else if(c=b[4])ad.test(c)&&(d=Oa(c,!0))&&(d=c.indexOf(")",c.length-d)-c.length)&&(c=c.slice(0,d),b[0]=b[0].slice(0,d)),b[2]=c;
return b.slice(0,3)
}
},filter:{
ID:mb?function(b){
return b=b.replace(ja,""),function(c){
return c.getAttribute("id")===b
}
}:function(b){
return b=b.replace(ja,""),function(c){
return(c="undefined"!==typeof c.getAttributeNode&&
c.getAttributeNode("id"))&&c.value===b
}
},TAG:function(b){
return"*"===b?function(){
return!0
}:(b=b.replace(ja,"").toLowerCase(),function(c){
return c.nodeName&&c.nodeName.toLowerCase()===b
})
},CLASS:function(b){
var c=$b[I][b];
return c||(c=$b(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
return c.test(b.className||"undefined"!==typeof b.getAttribute&&b.getAttribute("class")||"")
}
},ATTR:function(b,c,d){
return function(e){
e=F.attr(e,b);
return null==e?"!="===c:c?(e+="","="===
c?e===d:"!="===c?e!==d:"^="===c?d&&0===e.indexOf(d):"*="===c?d&&-1<e.indexOf(d):"$="===c?d&&e.substr(e.length-d.length)===d:"~="===c?-1<(" "+e+" ").indexOf(d):"|="===c?e===d||e.substr(0,d.length+1)===d+"-":!1):!0
}
},CHILD:function(b,c,d,e){
return"nth"===b?function(b){
var c,j;
c=b.parentNode;
if(1===d&&0===e)return!0;
if(c){
j=0;
for(c=c.firstChild;
c&&!(1===c.nodeType&&(j++,b===c));
c=c.nextSibling);

}return j-=e,j===d||0===j%d&&0<=j/d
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
var d,e=L.pseudos[b]||L.setFilters[b.toLowerCase()]||F.error("unsupported pseudo: "+b);
return e[I]?e(c):1<e.length?(d=[b,b,"",c],L.setFilters.hasOwnProperty(b.toLowerCase())?Y(function(b,d){
for(var p,f=e(b,c),l=f.length;
l--;
)p=Xb.call(b,f[l]),b[p]=!(d[p]=f[l])
}):function(b){
return e(b,0,d)
}):e
}
},pseudos:{
not:Y(function(b){
var c=[],d=[],e=lb(b.replace(La,"$1"));

return e[I]?Y(function(b,c,d,j){
j=e(b,null,j,[]);
for(var p=b.length;
p--;
)if(d=j[p])b[p]=!(c[p]=d)
}):function(b,p,f){
return c[0]=b,e(c,null,f,d),!d.pop()
}
}),has:Y(function(b){
return function(c){
return 0<F(b,c).length
}
}),contains:Y(function(b){
return function(c){
return-1<(c.textContent||c.innerText||Ra(c)).indexOf(b)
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
return!L.pseudos.empty(b)
},empty:function(b){
var c;
for(b=b.firstChild;
b;
){
if("@"<b.nodeName||3===(c=b.nodeType)||4===c)return!1;
b=b.nextSibling
}return!0
},header:function(b){
return bd.test(b.nodeName)
},text:function(b){
var c,d;
return"input"===b.nodeName.toLowerCase()&&"text"===(c=b.type)&&(null==(d=b.getAttribute("type"))||d.toLowerCase()===c)
},radio:va("radio"),checkbox:va("checkbox"),
file:va("file"),password:va("password"),image:va("image"),submit:Ub("submit"),reset:Ub("reset"),button:function(b){
var c=b.nodeName.toLowerCase();
return"input"===c&&"button"===b.type||"button"===c
},input:function(b){
return cd.test(b.nodeName)
},focus:function(b){
var c=b.ownerDocument;
return b===c.activeElement&&(!c.hasFocus||c.hasFocus())&&(!!b.type||!!b.href)
},active:function(b){
return b===b.ownerDocument.activeElement
},first:ia(function(){
return[0]
}),last:ia(function(b,c){
return[c-1]
}),eq:ia(function(b,
c,d){
return[0>d?d+c:d]
}),even:ia(function(b,c){
for(var d=0;
d<c;
d+=2)b.push(d);
return b
}),odd:ia(function(b,c){
for(var d=1;
d<c;
d+=2)b.push(d);
return b
}),lt:ia(function(b,c,d){
for(c=0>d?d+c:d;
0<=--c;
)b.push(c);
return b
}),gt:ia(function(b,c,d){
for(d=0>d?d+c:d;
++d<c;
)b.push(d);
return b
})
}
};
nb=W.compareDocumentPosition?function(b,c){
return b===c?(xa=!0,0):(!b.compareDocumentPosition||!c.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(c)&4)?-1:1
}:function(b,c){
if(b===c)return xa=
!0,0;
if(b.sourceIndex&&c.sourceIndex)return b.sourceIndex-c.sourceIndex;
var d,e,f=[],l=[];
d=b.parentNode;
e=c.parentNode;
var g=d;
if(d===e)return Ma(b,c);
if(!d)return-1;
if(!e)return 1;
for(;
g;
)f.unshift(g),g=g.parentNode;
for(g=e;
g;
)l.unshift(g),g=g.parentNode;
d=f.length;
e=l.length;
for(g=0;
g<d&&g<e;
g++)if(f[g]!==l[g])return Ma(f[g],l[g]);
return g===d?Ma(b,l[g],-1):Ma(f[g],c,1)
};
[0,0].sort(nb);
Zb=!xa;
F.uniqueSort=function(b){
var c,d=1;
xa=Zb;
b.sort(nb);
if(xa)for(;
c=b[d];
d++)c===b[d-1]&&b.splice(d--,1);

return b
};
F.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
lb=F.compile=function(b,c){
var d,e=[],f=[],l=ac[I][b];
if(!l){
c||(c=Oa(b));
for(d=c.length;
d--;
)l=jb(c[d]),l[I]?e.push(l):f.push(l);
var g=0<e.length,n=0<f.length,t=function(b,c,d,j,p){
var l,u,z=[],m=0,q="0",v=b&&[],r=null!=p,x=Qa,B=b||n&&L.find.TAG("*",p&&c.parentNode||c),y=wa+=null==x?1:Math.E;
for(r&&(Qa=c!==X&&c,fb=t.el);
null!=(p=B[q]);
q++){
if(n&&p){
for(l=0;
u=f[l];
l++)if(u(p,c,d)){
j.push(p);
break
}r&&(wa=y,fb=
++t.el)
}g&&((p=!u&&p)&&m--,b&&v.push(p))
}m+=q;
if(g&&q!==m){
for(l=0;
u=e[l];
l++)u(v,z,c,d);
if(b){
if(0<m)for(;
q--;
)!v[q]&&!z[q]&&(z[q]=$c.call(j));
z=Pa(z)
}oa.apply(j,z);
r&&!b&&0<z.length&&1<m+e.length&&F.uniqueSort(j)
}return r&&(wa=y,Qa=x),v
};
d=(t.el=0,g?Y(t):t);
l=ac(b,d)
}return l
};
if(X.querySelectorAll){
var cc,hd=eb,id=/'|\\/g,jd=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,Z=[":focus"],Sa=[":active",":focus"],Ta=W.matchesSelector||W.mozMatchesSelector||W.webkitMatchesSelector||W.oMatchesSelector||
W.msMatchesSelector;
ca(function(b){
b.innerHTML="<select><option selected=''></option></select>";
b.querySelectorAll("[selected]").length||Z.push("\\[[\\x20\\t\\r\\n\\f]*(?:checked|disabled|ismap|multiple|readonly|selected|value)");
b.querySelectorAll(":checked").length||Z.push(":checked")
});
ca(function(b){
b.innerHTML="<p test=''></p>";
b.querySelectorAll("[test^='']").length&&Z.push("[*^$]=[\\x20\\t\\r\\n\\f]*(?:\"\"|'')");
b.innerHTML="<input type='hidden'/>";
b.querySelectorAll(":enabled").length||Z.push(":enabled",
":disabled")
});
Z=RegExp(Z.join("|"));
eb=function(b,c,d,e,f){
if(!e&&!f&&(!Z||!Z.test(b))){
var l,g,n=!0,t=I;
g=c;
l=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
l=Oa(b);
(n=c.getAttribute("id"))?t=n.replace(id,"\\$&"):c.setAttribute("id",t);
t="[id='"+t+"'] ";
for(g=l.length;
g--;
)l[g]=t+l[g].join("");
g=kb.test(b)&&c.parentNode||c;
l=l.join(",")
}if(l)try{
return oa.apply(d,pa.call(g.querySelectorAll(l),0)),d
}catch(m){

}finally{
n||c.removeAttribute("id")
}
}return hd(b,c,d,e,f)
};
Ta&&
(ca(function(b){
cc=Ta.call(b,"div");
try{
Ta.call(b,"[test!='']:sizzle"),Sa.push("!=",pb)
}catch(c){

}
}),Sa=RegExp(Sa.join("|")),F.matchesSelector=function(b,c){
c=c.replace(jd,"='$1']");
if(!Ka(b)&&!Sa.test(c)&&(!Z||!Z.test(c)))try{
var d=Ta.call(b,c);
if(d||cc||b.document&&11!==b.document.nodeType)return d
}catch(e){

}return 0<F(c,null,null,[b]).length
})
}L.pseudos.nth=L.pseudos.eq;
L.filters=Yb.prototype=L.pseudos;
L.setFilters=new Yb;
F.attr=e.attr;
e.find=F;
e.expr=F.selectors;
e.expr[":"]=e.expr.pseudos;
e.unique=
F.uniqueSort;
e.text=F.getText;
e.isXMLDoc=F.isXML;
e.contains=F.contains;
var kd=/Until$/,ld=/^(?:parents|prev(?:Until|All))/,uc=/^.[^:#\[\.,]*$/,dc=e.expr.match.needsContext,md={
children:!0,contents:!0,next:!0,prev:!0
};
e.fn.extend({
find:function(b){
var c,d,f,l,g,n,t=this;
if("string"!=typeof b)return e(b).filter(function(){
c=0;
for(d=t.length;
c<d;
c++)if(e.contains(t[c],this))return!0
});
n=this.pushStack("","find",b);
c=0;
for(d=this.length;
c<d;
c++)if(f=n.length,e.find(b,this[c],n),0<c)for(l=f;
l<n.length;
l++)for(g=
0;
g<f;
g++)if(n[g]===n[l]){
n.splice(l--,1);
break
}return n
},has:function(b){
var c,d=e(b,this),f=d.length;
return this.filter(function(){
for(c=0;
c<f;
c++)if(e.contains(this,d[c]))return!0
})
},not:function(b){
return this.pushStack(q(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(q(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?dc.test(b)?0<=e(b,this.context).index(this[0]):0<e.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var d,f=0,l=this.length,
g=[],n=dc.test(b)||"string"!=typeof b?e(b,c||this.context):0;
f<l;
f++)for(d=this[f];
d&&d.ownerDocument&&d!==c&&11!==d.nodeType;
){
if(n?-1<n.index(d):e.find.matchesSelector(d,b)){
g.push(d);
break
}d=d.parentNode
}return g=1<g.length?e.unique(g):g,this.pushStack(g,"closest",b)
},index:function(b){
return b?"string"==typeof b?e.inArray(this[0],e(b)):e.inArray(b.jquery?b[0]:b,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(b,c){
var d="string"==typeof b?e(b,c):e.makeArray(b&&b.nodeType?
[b]:b),f=e.merge(this.get(),d);
return this.pushStack(r(d[0])||r(f[0])?f:e.unique(f))
},addBack:function(b){
return this.add(null==b?this.prevObject:this.prevObject.filter(b))
}
});
e.fn.andSelf=e.fn.addBack;
e.each({
parent:function(b){
return(b=b.parentNode)&&11!==b.nodeType?b:null
},parents:function(b){
return e.dir(b,"parentNode")
},parentsUntil:function(b,c,d){
return e.dir(b,"parentNode",d)
},next:function(b){
return y(b,"nextSibling")
},prev:function(b){
return y(b,"previousSibling")
},nextAll:function(b){
return e.dir(b,
"nextSibling")
},prevAll:function(b){
return e.dir(b,"previousSibling")
},nextUntil:function(b,c,d){
return e.dir(b,"nextSibling",d)
},prevUntil:function(b,c,d){
return e.dir(b,"previousSibling",d)
},siblings:function(b){
return e.sibling((b.parentNode||{

}).firstChild,b)
},children:function(b){
return e.sibling(b.firstChild)
},contents:function(b){
return e.nodeName(b,"iframe")?b.contentDocument||b.contentWindow.document:e.merge([],b.childNodes)
}
},function(b,c){
e.fn[b]=function(d,f){
var l=e.map(this,c,d);
return kd.test(b)||
(f=d),f&&"string"==typeof f&&(l=e.filter(f,l)),l=1<this.length&&!md[b]?e.unique(l):l,1<this.length&&ld.test(b)&&(l=l.reverse()),this.pushStack(l,b,aa.call(arguments).join(","))
}
});
e.extend({
filter:function(b,c,d){
return d&&(b=":not("+b+")"),1===c.length?e.find.matchesSelector(c[0],b)?[c[0]]:[]:e.find.matches(b,c)
},dir:function(b,d,f){
var l=[];
for(b=b[d];
b&&9!==b.nodeType&&(f===c||1!==b.nodeType||!e(b).is(f));
)1===b.nodeType&&l.push(b),b=b[d];
return l
},sibling:function(b,c){
for(var d=[];
b;
b=b.nextSibling)1===
b.nodeType&&b!==c&&d.push(b);
return d
}
});
var wb="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",nd=/ jQuery\d+="(?:null|\d+)"/g,qb=/^\s+/,ec=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,fc=/<([\w:]+)/,od=/<tbody/i,pd=/<|&#?\w+;
/,qd=/<(?:script|style|link)/i,rd=/<(?:script|object|embed|option|style)/i,rb=RegExp("<(?:"+wb+")[\\s/>]","i"),xb=/^(?:checkbox|radio)$/,
gc=/checked\s*(?:[^=]|=\s*.checked.)/i,sd=/\/(java|ecma)script/i,td=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,V={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},hc=v(D),sb=hc.appendChild(D.createElement("div"));
V.optgroup=
V.option;
V.tbody=V.tfoot=V.colgroup=V.caption=V.thead;
V.th=V.td;
e.support.htmlSerialize||(V._default=[1,"X<div>","</div>"]);
e.fn.extend({
text:function(b){
return e.access(this,function(b){
return b===c?e.text(this):this.empty().append((this[0]&&this[0].ownerDocument||D).createTextNode(b))
},null,b,arguments.length)
},wrapAll:function(b){
if(e.isFunction(b))return this.each(function(c){
e(this).wrapAll(b.call(this,c))
});
if(this[0]){
var c=e(b,this[0].ownerDocument).eq(0).clone(!0);
this[0].parentNode&&c.insertBefore(this[0]);

c.map(function(){
for(var b=this;
b.firstChild&&1===b.firstChild.nodeType;
)b=b.firstChild;
return b
}).append(this)
}return this
},wrapInner:function(b){
return e.isFunction(b)?this.each(function(c){
e(this).wrapInner(b.call(this,c))
}):this.each(function(){
var c=e(this),d=c.contents();
d.length?d.wrapAll(b):c.append(b)
})
},wrap:function(b){
var c=e.isFunction(b);
return this.each(function(d){
e(this).wrapAll(c?b.call(this,d):b)
})
},unwrap:function(){
return this.parent().each(function(){
e.nodeName(this,"body")||
e(this).replaceWith(this.childNodes)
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
if(!r(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this)
});
if(arguments.length){
var b=e.clean(arguments);
return this.pushStack(e.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!r(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this.nextSibling)
});
if(arguments.length){
var b=e.clean(arguments);
return this.pushStack(e.merge(this,b),"after",this.selector)
}
},remove:function(b,c){
for(var d,f=0;
null!=(d=this[f]);
f++)if(!b||e.filter(b,[d]).length)!c&&1===d.nodeType&&(e.cleanData(d.getElementsByTagName("*")),e.cleanData([d])),d.parentNode&&d.parentNode.removeChild(d);
return this
},empty:function(){
for(var b,
c=0;
null!=(b=this[c]);
c++)for(1===b.nodeType&&e.cleanData(b.getElementsByTagName("*"));
b.firstChild;
)b.removeChild(b.firstChild);
return this
},clone:function(b,c){
return b=null==b?!1:b,c=null==c?b:c,this.map(function(){
return e.clone(this,b,c)
})
},html:function(b){
return e.access(this,function(b){
var d=this[0]||{

},f=0,p=this.length;
if(b===c)return 1===d.nodeType?d.innerHTML.replace(nd,""):c;
if("string"==typeof b&&!qd.test(b)&&(e.support.htmlSerialize||!rb.test(b))&&(e.support.leadingWhitespace||!qb.test(b))&&
!V[(fc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(ec,"<$1></$2>");
try{
for(;
f<p;
f++)d=this[f]||{

},1===d.nodeType&&(e.cleanData(d.getElementsByTagName("*")),d.innerHTML=b);
d=0
}catch(l){

}
}d&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return r(this[0])?this.length?this.pushStack(e(e.isFunction(b)?b():b),"replaceWith",b):this:e.isFunction(b)?this.each(function(c){
var d=e(this),f=d.html();
d.replaceWith(b.call(this,c,f))
}):("string"!=typeof b&&(b=e(b).detach()),this.each(function(){
var c=
this.nextSibling,d=this.parentNode;
e(this).remove();
c?e(c).before(b):e(d).append(b)
}))
},detach:function(b){
return this.remove(b,!0)
},domManip:function(b,d,f){
b=[].concat.apply([],b);
var l,g,n,s=0,t=b[0],m=[],q=this.length;
if(!e.support.checkClone&&1<q&&"string"==typeof t&&gc.test(t))return this.each(function(){
e(this).domManip(b,d,f)
});
if(e.isFunction(t))return this.each(function(l){
var g=e(this);
b[0]=t.call(this,l,d?g.html():c);
g.domManip(b,d,f)
});
if(this[0]){
l=e.buildFragment(b,this,m);
n=l.fragment;

g=n.firstChild;
1===n.childNodes.length&&(n=g);
if(g){
d=d&&e.nodeName(g,"tr");
for(l=l.cacheable||q-1;
s<q;
s++)f.call(d&&e.nodeName(this[s],"table")?this[s].getElementsByTagName("tbody")[0]||this[s].appendChild(this[s].ownerDocument.createElement("tbody")):this[s],s===l?n:e.clone(n,!0,!0))
}n=g=null;
m.length&&e.each(m,function(b,c){
c.src?e.ajax?e.ajax({
url:c.src,type:"GET",dataType:"script",async:!1,global:!1,"throws":!0
}):e.error("no ajax"):e.globalEval((c.text||c.textContent||c.innerHTML||"").replace(td,
""));
c.parentNode&&c.parentNode.removeChild(c)
})
}return this
}
});
e.buildFragment=function(b,d,f){
var l,g,n,s=b[0];
return d=d||D,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof s&&512>s.length&&d===D&&"<"===s.charAt(0)&&!rd.test(s)&&(e.support.checkClone||!gc.test(s))&&(e.support.html5Clone||!rb.test(s))&&(g=!0,l=e.fragments[s],n=l!==c),l||(l=d.createDocumentFragment(),e.clean(b,d,l,f),g&&(e.fragments[s]=n&&l)),{
fragment:l,cacheable:g
}
};
e.fragments={

};
e.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
e.fn[b]=function(d){
var f,l=0,g=[];
d=e(d);
var n=d.length;
f=1===this.length&&this[0].parentNode;
if((null==f||f&&11===f.nodeType&&1===f.childNodes.length)&&1===n)return d[c](this[0]),this;
for(;
l<n;
l++)f=(0<l?this.clone(!0):this).get(),e(d[l])[c](f),g=g.concat(f);
return this.pushStack(g,b,d.selector)
}
});
e.extend({
clone:function(b,c,d){
var f,g,t,s;
e.support.html5Clone||e.isXMLDoc(b)||!rb.test("<"+b.nodeName+
">")?s=b.cloneNode(!0):(sb.innerHTML=b.outerHTML,sb.removeChild(s=sb.firstChild));
if((!e.support.noCloneEvent||!e.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!e.isXMLDoc(b)){
l(b,s);
f=n(b);
g=n(s);
for(t=0;
f[t];
++t)g[t]&&l(f[t],g[t])
}if(c&&(B(b,s),d)){
f=n(b);
g=n(s);
for(t=0;
f[t];
++t)B(f[t],g[t])
}return s
},clean:function(b,c,d,f){
var l,g,n,m,q,r,x,B=c===D&&hc,y=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=D;
for(l=0;
null!=(n=b[l]);
l++)if("number"==typeof n&&(n+=""),n){
if("string"==
typeof n)if(pd.test(n)){
B=B||v(c);
r=c.createElement("div");
B.appendChild(r);
n=n.replace(ec,"<$1></$2>");
g=(fc.exec(n)||["",""])[1].toLowerCase();
m=V[g]||V._default;
q=m[0];
for(r.innerHTML=m[1]+n+m[2];
q--;
)r=r.lastChild;
if(!e.support.tbody){
q=od.test(n);
m="table"===g&&!q?r.firstChild&&r.firstChild.childNodes:"<table>"===m[1]&&!q?r.childNodes:[];
for(g=m.length-1;
0<=g;
--g)e.nodeName(m[g],"tbody")&&!m[g].childNodes.length&&m[g].parentNode.removeChild(m[g])
}!e.support.leadingWhitespace&&qb.test(n)&&r.insertBefore(c.createTextNode(qb.exec(n)[0]),
r.firstChild);
n=r.childNodes;
r.parentNode.removeChild(r)
}else n=c.createTextNode(n);
n.nodeType?y.push(n):e.merge(y,n)
}r&&(n=r=B=null);
if(!e.support.appendChecked)for(l=0;
null!=(n=y[l]);
l++)e.nodeName(n,"input")?t(n):"undefined"!=typeof n.getElementsByTagName&&e.grep(n.getElementsByTagName("input"),t);
if(d){
b=function(b){
if(!b.type||sd.test(b.type))return f?f.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(l=0;
null!=(n=y[l]);
l++)if(!e.nodeName(n,"script")||!b(n))d.appendChild(n),
"undefined"!=typeof n.getElementsByTagName&&(x=e.grep(e.merge([],n.getElementsByTagName("script")),b),y.splice.apply(y,[l+1,0].concat(x)),l+=x.length)
}return y
},cleanData:function(b,c){
for(var d,f,l,g,n=0,t=e.expando,m=e.cache,q=e.support.deleteExpando,r=e.event.special;
null!=(l=b[n]);
n++)if(c||e.acceptData(l))if(d=(f=l[t])&&m[f]){
if(d.events)for(g in d.events)r[g]?e.event.remove(l,g):e.removeEvent(l,g,d.handle);
m[f]&&(delete m[f],q?delete l[t]:l.removeAttribute?l.removeAttribute(t):l[t]=null,e.deletedIds.push(f))
}
}
});

var Ua,da;
e.uaMatch=function(b){
b=b.toLowerCase();
b=/(chrome)[ \/]([\w.]+)/.exec(b)||/(webkit)[ \/]([\w.]+)/.exec(b)||/(opera)(?:.*version|)[ \/]([\w.]+)/.exec(b)||/(msie) ([\w.]+)/.exec(b)||0>b.indexOf("compatible")&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(b)||[];
return{
browser:b[1]||"",version:b[2]||"0"
}
};
Ua=e.uaMatch(zc.userAgent);
da={

};
Ua.browser&&(da[Ua.browser]=!0,da.version=Ua.version);
da.chrome?da.webkit=!0:da.webkit&&(da.safari=!0);
e.browser=da;
e.sub=function(){
function b(c,d){
return new b.fn.init(c,
d)
}e.extend(!0,b,this);
b.superclass=this;
b.fn=b.prototype=this();
b.fn.constructor=b;
b.sub=this.sub;
b.fn.init=function(d,f){
return f&&f instanceof e&&!(f instanceof b)&&(f=b(f)),e.fn.init.call(this,d,f,c)
};
b.fn.init.prototype=b.fn;
var c=b(D);
return b
};
var Q,la,ma,tb=/alpha\([^)]*\)/i,ud=/opacity=([^)]*)/,vd=/^(top|right|bottom|left)$/,wd=/^(none|table(?!-c[ea]).+)/,ic=/^margin/,vc=RegExp("^("+Ea+")(.*)$","i"),ya=RegExp("^("+Ea+")(?!px)[a-z%]+$","i"),xd=RegExp("^([-+])=("+Ea+")","i"),Ya={

},yd={
position:"absolute",
visibility:"hidden",display:"block"
},jc={
letterSpacing:0,fontWeight:400
},ea=["Top","Right","Bottom","Left"],yb=["Webkit","O","Moz","ms"],zd=e.fn.toggle;
e.fn.extend({
css:function(b,d){
return e.access(this,function(b,d,j){
return j!==c?e.style(b,d,j):e.css(b,d)
},b,d,1<arguments.length)
},show:function(){
return G(this,!0)
},hide:function(){
return G(this)
},toggle:function(b,c){
var d="boolean"==typeof b;
return e.isFunction(b)&&e.isFunction(c)?zd.apply(this,arguments):this.each(function(){
(d?b:N(this))?e(this).show():
e(this).hide()
})
}
});
e.extend({
cssHooks:{
opacity:{
get:function(b,c){
if(c){
var d=Q(b,"opacity");
return""===d?"1":d
}
}
}
},cssNumber:{
fillOpacity:!0,fontWeight:!0,lineHeight:!0,opacity:!0,orphans:!0,widows:!0,zIndex:!0,zoom:!0
},cssProps:{
"float":e.support.cssFloat?"cssFloat":"styleFloat"
},style:function(b,d,f,l){
if(b&&!(3===b.nodeType||8===b.nodeType||!b.style)){
var g,n,t,m=e.camelCase(d),q=b.style;
d=e.cssProps[m]||(e.cssProps[m]=x(q,m));
t=e.cssHooks[d]||e.cssHooks[m];
if(f===c)return t&&"get"in t&&(g=t.get(b,
!1,l))!==c?g:q[d];
n=typeof f;
"string"===n&&(g=xd.exec(f))&&(f=(g[1]+1)*g[2]+parseFloat(e.css(b,d)),n="number");
if(!(null==f||"number"===n&&isNaN(f)))if("number"===n&&!e.cssNumber[m]&&(f+="px"),!t||!("set"in t)||(f=t.set(b,f,l))!==c)try{
q[d]=f
}catch(r){

}
}
},css:function(b,d,f,l){
var g,n,t,m=e.camelCase(d);
return d=e.cssProps[m]||(e.cssProps[m]=x(b.style,m)),t=e.cssHooks[d]||e.cssHooks[m],t&&"get"in t&&(g=t.get(b,!0,l)),g===c&&(g=Q(b,d)),"normal"===g&&d in jc&&(g=jc[d]),f||l!==c?(n=parseFloat(g),f||
e.isNumeric(n)?n||0:g):g
},swap:function(b,c,d){
var e,f={

};
for(e in c)f[e]=b.style[e],b.style[e]=c[e];
d=d.call(b);
for(e in c)b.style[e]=f[e];
return d
}
});
b.getComputedStyle?Q=function(c,d){
var f,l,g,n,t=b.getComputedStyle(c,null),m=c.style;
return t&&(f=t[d],""===f&&!e.contains(c.ownerDocument,c)&&(f=e.style(c,d)),ya.test(f)&&ic.test(d)&&(l=m.width,g=m.minWidth,n=m.maxWidth,m.minWidth=m.maxWidth=m.width=f,f=t.width,m.width=l,m.minWidth=g,m.maxWidth=n)),f
}:D.documentElement.currentStyle&&(Q=function(b,
c){
var d,e,f=b.currentStyle&&b.currentStyle[c],l=b.style;
return null==f&&l&&l[c]&&(f=l[c]),ya.test(f)&&!vd.test(c)&&(d=l.left,e=b.runtimeStyle&&b.runtimeStyle.left,e&&(b.runtimeStyle.left=b.currentStyle.left),l.left="fontSize"===c?"1em":f,f=l.pixelLeft+"px",l.left=d,e&&(b.runtimeStyle.left=e)),""===f?"auto":f
});
e.each(["height","width"],function(b,c){
e.cssHooks[c]={
get:function(b,d,f){
if(d)return 0===b.offsetWidth&&wd.test(Q(b,"display"))?e.swap(b,yd,function(){
return H(b,c,f)
}):H(b,c,f)
},set:function(b,
d,f){
return E(b,d,f?Xa(b,c,f,e.support.boxSizing&&"border-box"===e.css(b,"boxSizing")):0)
}
}
});
e.support.opacity||(e.cssHooks.opacity={
get:function(b,c){
return ud.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var d=b.style,f=b.currentStyle,l=e.isNumeric(c)?"alpha(opacity="+100*c+")":"",g=f&&f.filter||d.filter||"";
d.zoom=1;
if(!(1<=c&&""===e.trim(g.replace(tb,""))&&d.removeAttribute&&(d.removeAttribute("filter"),f&&!f.filter)))d.filter=
tb.test(g)?g.replace(tb,l):g+" "+l
}
});
e(function(){
e.support.reliableMarginRight||(e.cssHooks.marginRight={
get:function(b,c){
return e.swap(b,{
display:"inline-block"
},function(){
if(c)return Q(b,"marginRight")
})
}
});
!e.support.pixelPosition&&e.fn.position&&e.each(["top","left"],function(b,c){
e.cssHooks[c]={
get:function(b,d){
if(d){
var f=Q(b,c);
return ya.test(f)?e(b).position()[c]+"px":f
}
}
}
})
});
e.expr&&e.expr.filters&&(e.expr.filters.hidden=function(b){
return 0===b.offsetWidth&&0===b.offsetHeight||!e.support.reliableHiddenOffsets&&
"none"===(b.style&&b.style.display||Q(b,"display"))
},e.expr.filters.visible=function(b){
return!e.expr.filters.hidden(b)
});
e.each({
margin:"",padding:"",border:"Width"
},function(b,c){
e.cssHooks[b+c]={
expand:function(d){
var e="string"==typeof d?d.split(" "):[d],f={

};
for(d=0;
4>d;
d++)f[b+ea[d]+c]=e[d]||e[d-2]||e[0];
return f
}
};
ic.test(b)||(e.cssHooks[b+c].set=E)
});
var Ad=/%20/g,wc=/\[\]$/,kc=/\r?\n/g,Bd=/^(?:color|date|datetime|datetime-local|email|hidden|month|number|password|range|search|tel|text|time|url|week)$/i,
Cd=/^(?:select|textarea)/i;
e.fn.extend({
serialize:function(){
return e.param(this.serializeArray())
},serializeArray:function(){
return this.map(function(){
return this.elements?e.makeArray(this.elements):this
}).filter(function(){
return this.name&&!this.disabled&&(this.checked||Cd.test(this.nodeName)||Bd.test(this.type))
}).map(function(b,c){
var d=e(this).val();
return null==d?null:e.isArray(d)?e.map(d,function(b){
return{
name:c.name,value:b.replace(kc,"\r\n")
}
}):{
name:c.name,value:d.replace(kc,"\r\n")
}
}).get()
}
});

e.param=function(b,d){
var f,l=[],g=function(b,c){
c=e.isFunction(c)?c():null==c?"":c;
l[l.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
d===c&&(d=e.ajaxSettings&&e.ajaxSettings.traditional);
if(e.isArray(b)||b.jquery&&!e.isPlainObject(b))e.each(b,function(){
g(this.name,this.value)
});
else for(f in b)M(f,b[f],d,g);
return l.join("&").replace(Ad,"+")
};
var qa,ka,Dd=/#.*$/,Ed=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Fd=/^(?:GET|HEAD)$/,Gd=/^\/\//,lc=/\?/,Hd=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Id=/([?&])_=[^&]*/,mc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,nc=e.fn.load,Za={

},oc={

},pc=["*/"]+["*"];
try{
ka=yc.href
}catch(Rd){
ka=D.createElement("a"),ka.href="",ka=ka.href
}qa=mc.exec(ka.toLowerCase())||[];
e.fn.load=function(b,d,f){
if("string"!=typeof b&&nc)return nc.apply(this,arguments);
if(!this.length)return this;
var l,g,n,t=this,m=b.indexOf(" ");
return 0<=m&&(l=b.slice(m,b.length),b=b.slice(0,m)),e.isFunction(d)?(f=d,d=c):d&&"object"==typeof d&&(g="POST"),e.ajax({
url:b,type:g,dataType:"html",
data:d,complete:function(b,c){
f&&t.each(f,n||[b.responseText,c,b])
}
}).done(function(b){
n=arguments;
t.html(l?e("<div>").append(b.replace(Hd,"")).find(l):b)
}),this
};
e.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
e.fn[c]=function(b){
return this.on(c,b)
}
});
e.each(["get","post"],function(b,d){
e[d]=function(b,f,l,g){
return e.isFunction(f)&&(g=g||l,l=f,f=c),e.ajax({
type:d,url:b,data:f,success:l,dataType:g
})
}
});
e.extend({
getScript:function(b,d){
return e.get(b,
c,d,"script")
},getJSON:function(b,c,d){
return e.get(b,c,d,"json")
},ajaxSetup:function(b,c){
return c?sa(b,e.ajaxSettings):(c=b,b=e.ajaxSettings),sa(b,c),b
},ajaxSettings:{
url:ka,isLocal:/^(?:about|app|app\-storage|.+\-extension|file|res|widget):$/.test(qa[1]),global:!0,type:"GET",contentType:"application/x-www-form-urlencoded;
 charset=UTF-8",processData:!0,async:!0,accepts:{
xml:"application/xml, text/xml",html:"text/html",text:"text/plain",json:"application/json, text/javascript","*":pc
},contents:{
xml:/xml/,
html:/html/,json:/json/
},responseFields:{
xml:"responseXML",text:"responseText"
},converters:{
"* text":b.String,"text html":!0,"text json":e.parseJSON,"text xml":e.parseXML
},flatOptions:{
context:!0,url:!0
}
},ajaxPrefilter:za(Za),ajaxTransport:za(oc),ajax:function(b,d){
function f(b,d,j,p){
var n,q,u,v,z,G=d;
if(2!==H){
H=2;
m&&clearTimeout(m);
t=c;
g=p||"";
J.readyState=0<b?4:0;
if(j){
v=x;
p=J;
var U,R,F,K,L=v.contents,M=v.dataTypes,P=v.responseFields;
for(R in P)R in j&&(p[P[R]]=j[R]);
for(;
"*"===M[0];
)M.shift(),
U===c&&(U=v.mimeType||p.getResponseHeader("content-type"));
if(U)for(R in L)if(L[R]&&L[R].test(U)){
M.unshift(R);
break
}if(M[0]in j)F=M[0];
else{
for(R in j){
if(!M[0]||v.converters[R+" "+M[0]]){
F=R;
break
}K||(K=R)
}F=F||K
}v=j=F?(F!==M[0]&&M.unshift(F),j[F]):void 0
}if(200<=b&&300>b||304===b)if(x.ifModified&&(z=J.getResponseHeader("Last-Modified"),z&&(e.lastModified[l]=z),z=J.getResponseHeader("Etag"),z&&(e.etag[l]=z)),304===b)G="notmodified",n=!0;
else{
var I;
a:{
n=x;
q=v;
var O,G=n.dataTypes.slice();
j=G[0];
U=
{

};
R=0;
n.dataFilter&&(q=n.dataFilter(q,n.dataType));
if(G[1])for(I in n.converters)U[I.toLowerCase()]=n.converters[I];
for(;
u=G[++R];
)if("*"!==u){
if("*"!==j&&j!==u){
I=U[j+" "+u]||U["* "+u];
if(!I)for(O in U)if(z=O.split(" "),z[1]===u&&(I=U[j+" "+z[0]]||U["* "+z[0]])){
!0===I?I=U[O]:!0!==U[O]&&(u=z[0],G.splice(R--,0,u));
break
}if(!0!==I)if(I&&n["throws"])q=I(q);
else try{
q=I(q)
}catch(Q){
I={
state:"parsererror",error:I?Q:"No conversion from "+j+" to "+u
};
break a
}
}j=u
}I={
state:"success",data:q
}
}n=I;
G=n.state;

q=n.data;
u=n.error;
n=!u
}else if(u=G,!G||b)G="error",0>b&&(b=0);
J.status=b;
J.statusText=(d||G)+"";
n?N.resolveWith(B,[q,G,J]):N.rejectWith(B,[J,G,u]);
J.statusCode(D);
D=c;
r&&y.trigger("ajax"+(n?"Success":"Error"),[J,x,n?q:u]);
E.fireWith(B,[J,G]);
r&&(y.trigger("ajaxComplete",[J,x]),--e.active||e.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var l,g,n,t,m,q,r,v,x=e.ajaxSetup({

},d),B=x.context||x,y=B!==x&&(B.nodeType||B instanceof e)?e(B):e.event,N=e.Deferred(),E=e.Callbacks("once memory"),
D=x.statusCode||{

},G={

},F={

},H=0,K="canceled",J={
readyState:0,setRequestHeader:function(b,c){
if(!H){
var d=b.toLowerCase();
b=F[d]=F[d]||b;
G[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===H?g:null
},getResponseHeader:function(b){
var d;
if(2===H){
if(!n)for(n={

};
d=Ed.exec(g);
)n[d[1].toLowerCase()]=d[2];
d=n[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return H||(x.mimeType=b),this
},abort:function(b){
return b=b||K,t&&t.abort(b),f(0,b),this
}
};
N.promise(J);
J.success=J.done;

J.error=J.fail;
J.complete=E.add;
J.statusCode=function(b){
if(b){
var c;
if(2>H)for(c in b)D[c]=[D[c],b[c]];
else c=b[J.status],J.always(c)
}return this
};
x.url=((b||x.url)+"").replace(Dd,"").replace(Gd,qa[1]+"//");
x.dataTypes=e.trim(x.dataType||"*").toLowerCase().split(fa);
null==x.crossDomain&&(q=mc.exec(x.url.toLowerCase())||!1,x.crossDomain=q&&q.join(":")+(q[3]?"":"http:"===q[1]?80:443)!==qa.join(":")+(qa[3]?"":"http:"===qa[1]?80:443));
x.data&&x.processData&&"string"!=typeof x.data&&(x.data=e.param(x.data,
x.traditional));
na(Za,x,d,J);
if(2===H)return J;
r=x.global;
x.type=x.type.toUpperCase();
x.hasContent=!Fd.test(x.type);
r&&0===e.active++&&e.event.trigger("ajaxStart");
if(!x.hasContent&&(x.data&&(x.url+=(lc.test(x.url)?"&":"?")+x.data,delete x.data),l=x.url,!1===x.cache)){
q=e.now();
var L=x.url.replace(Id,"$1_="+q);
x.url=L+(L===x.url?(lc.test(x.url)?"&":"?")+"_="+q:"")
}(x.data&&x.hasContent&&!1!==x.contentType||d.contentType)&&J.setRequestHeader("Content-Type",x.contentType);
x.ifModified&&(l=l||x.url,
e.lastModified[l]&&J.setRequestHeader("If-Modified-Since",e.lastModified[l]),e.etag[l]&&J.setRequestHeader("If-None-Match",e.etag[l]));
J.setRequestHeader("Accept",x.dataTypes[0]&&x.accepts[x.dataTypes[0]]?x.accepts[x.dataTypes[0]]+("*"!==x.dataTypes[0]?", "+pc+";
 q=0.01":""):x.accepts["*"]);
for(v in x.headers)J.setRequestHeader(v,x.headers[v]);
if(!x.beforeSend||!1!==x.beforeSend.call(B,J,x)&&2!==H){
K="abort";
for(v in{
success:1,error:1,complete:1
})J[v](x[v]);
if(t=na(oc,x,d,J)){
J.readyState=1;
r&&y.trigger("ajaxSend",
[J,x]);
x.async&&0<x.timeout&&(m=setTimeout(function(){
J.abort("timeout")
},x.timeout));
try{
H=1,t.send(G,f)
}catch(M){
if(2>H)f(-1,M);
else throw M;

}
}else f(-1,"No Transport");
return J
}return J.abort()
},active:0,lastModified:{

},etag:{

}
});
var qc=[],Jd=/\?/,Va=/(=)\?(?=&|$)|\?\?/,Kd=e.now();
e.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var b=qc.pop()||e.expando+"_"+Kd++;
return this[b]=!0,b
}
});
e.ajaxPrefilter("json jsonp",function(d,f,l){
var g,n,t,m=d.data,q=d.url,x=!1!==d.jsonp,r=x&&Va.test(q),
v=x&&!r&&"string"==typeof m&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Va.test(m);
if("jsonp"===d.dataTypes[0]||r||v)return g=d.jsonpCallback=e.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,n=b[g],r?d.url=q.replace(Va,"$1"+g):v?d.data=m.replace(Va,"$1"+g):x&&(d.url+=(Jd.test(q)?"&":"?")+d.jsonp+"="+g),d.converters["script json"]=function(){
return t||e.error(g+" was not called"),t[0]
},d.dataTypes[0]="json",b[g]=function(){
t=arguments
},l.always(function(){
b[g]=
n;
d[g]&&(d.jsonpCallback=f.jsonpCallback,qc.push(g));
t&&e.isFunction(n)&&n(t[0]);
t=n=c
}),"script"
});
e.ajaxSetup({
accepts:{
script:"text/javascript, application/javascript, application/ecmascript, application/x-ecmascript"
},contents:{
script:/javascript|ecmascript/
},converters:{
"text script":function(b){
return e.globalEval(b),b
}
}
});
e.ajaxPrefilter("script",function(b){
b.cache===c&&(b.cache=!1);
b.crossDomain&&(b.type="GET",b.global=!1)
});
e.ajaxTransport("script",function(b){
if(b.crossDomain){
var d,e=
D.head||D.getElementsByTagName("head")[0]||D.documentElement;
return{
send:function(f,l){
d=D.createElement("script");
d.async="async";
b.scriptCharset&&(d.charset=b.scriptCharset);
d.src=b.url;
d.onload=d.onreadystatechange=function(b,f){
if(f||!d.readyState||/loaded|complete/.test(d.readyState))d.onload=d.onreadystatechange=null,e&&d.parentNode&&e.removeChild(d),d=c,f||l(200,"success")
};
e.insertBefore(d,e.firstChild)
},abort:function(){
d&&d.onload(0,1)
}
}
}
});
var ra,ub=b.ActiveXObject?function(){
for(var b in ra)ra[b](0,
1)
}:!1,Ld=0;
e.ajaxSettings.xhr=b.ActiveXObject?function(){
var c;
if(!(c=!this.isLocal&&zb()))a:{
try{
c=new b.ActiveXObject("Microsoft.XMLHTTP");
break a
}catch(d){

}c=void 0
}return c
}:zb;
var vb=e.ajaxSettings.xhr();
e.extend(e.support,{
ajax:!!vb,cors:!!vb&&"withCredentials"in vb
});
e.support.ajax&&e.ajaxTransport(function(d){
if(!d.crossDomain||e.support.cors){
var f;
return{
send:function(l,g){
var n,t,m=d.xhr();
d.username?m.open(d.type,d.url,d.async,d.username,d.password):m.open(d.type,d.url,d.async);
if(d.xhrFields)for(t in d.xhrFields)m[t]=
d.xhrFields[t];
d.mimeType&&m.overrideMimeType&&m.overrideMimeType(d.mimeType);
!d.crossDomain&&!l["X-Requested-With"]&&(l["X-Requested-With"]="XMLHttpRequest");
try{
for(t in l)m.setRequestHeader(t,l[t])
}catch(q){

}m.send(d.hasContent&&d.data||null);
f=function(b,l){
var t,q,x,u,r;
try{
if(f&&(l||4===m.readyState))if(f=c,n&&(m.onreadystatechange=e.noop,ub&&delete ra[n]),l)4!==m.readyState&&m.abort();
else{
t=m.status;
x=m.getAllResponseHeaders();
u={

};
(r=m.responseXML)&&r.documentElement&&(u.xml=r);
try{
u.text=
m.responseText
}catch(v){

}try{
q=m.statusText
}catch(z){
q=""
}!t&&d.isLocal&&!d.crossDomain?t=u.text?200:404:1223===t&&(t=204)
}
}catch(B){
l||g(-1,B)
}u&&g(t,q,u,x)
};
d.async?4===m.readyState?setTimeout(f,0):(n=++Ld,ub&&(ra||(ra={

},e(b).unload(ub)),ra[n]=f),m.onreadystatechange=f):f()
},abort:function(){
f&&f(0,1)
}
}
}
});
var Aa,Wa,Md=/^(?:toggle|show|hide)$/,Nd=RegExp("^(?:([-+])=|)("+Ea+")([a-z%]*)$","i"),Od=/queueHooks$/,Ba=[function(b,c,d){
var f,l,g,n,t,m,q=this,x=b.style,r={

},v=[],B=b.nodeType&&N(b);
d.queue||
(t=e._queueHooks(b,"fx"),null==t.unqueued&&(t.unqueued=0,m=t.empty.fire,t.empty.fire=function(){
t.unqueued||m()
}),t.unqueued++,q.always(function(){
q.always(function(){
t.unqueued--;
e.queue(b,"fx").length||t.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[x.overflow,x.overflowX,x.overflowY],"inline"===e.css(b,"display")&&"none"===e.css(b,"float")&&(!e.support.inlineBlockNeedsLayout||"inline"===P(b.nodeName)?x.display="inline-block":x.zoom=1));
d.overflow&&(x.overflow="hidden",
e.support.shrinkWrapBlocks||q.done(function(){
x.overflow=d.overflow[0];
x.overflowX=d.overflow[1];
x.overflowY=d.overflow[2]
}));
for(f in c)l=c[f],Md.exec(l)&&(delete c[f],l!==(B?"hide":"show")&&v.push(f));
if(l=v.length){
g=e._data(b,"fxshow")||e._data(b,"fxshow",{

});
B?e(b).show():q.done(function(){
e(b).hide()
});
q.done(function(){
var c;
e.removeData(b,"fxshow",!0);
for(c in r)e.style(b,c,r[c])
});
for(f=0;
f<l;
f++)c=v[f],n=q.createTween(c,B?g[c]:0),r[c]=g[c]||e.style(b,c),c in g||(g[c]=n.start,B&&(n.end=n.start,
n.start="width"===c||"height"===c?1:0))
}
}],ta={
"*":[function(b,c){
var d,f,l=this.createTween(b,c),g=Nd.exec(c),n=l.cur(),t=+n||0,m=1,q=20;
if(g){
d=+g[2];
f=g[3]||(e.cssNumber[b]?"":"px");
if("px"!==f&&t){
t=e.css(l.elem,b,!0)||d||1;
do m=m||".5",t/=m,e.style(l.elem,b,t+f);
while(m!==(m=l.cur()/n)&&1!==m&&--q)
}l.unit=f;
l.start=t;
l.end=g[1]?t+(g[1]+1)*d:d
}return l
}]
};
e.Animation=e.extend(Bb,{
tweener:function(b,c){
e.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var d,f=0,l=b.length;
f<l;
f++)d=b[f],ta[d]=ta[d]||
[],ta[d].unshift(c)
},prefilter:function(b,c){
c?Ba.unshift(b):Ba.push(b)
}
});
e.Tween=S;
S.prototype={
constructor:S,init:function(b,c,d,f,l,g){
this.elem=b;
this.prop=d;
this.easing=l||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=f;
this.unit=g||(e.cssNumber[d]?"":"px")
},cur:function(){
var b=S.propHooks[this.prop];
return b&&b.get?b.get(this):S.propHooks._default.get(this)
},run:function(b){
var c,d=S.propHooks[this.prop];
return this.options.duration?this.pos=c=e.easing[this.easing](b,this.options.duration*
b,0,1,this.options.duration):this.pos=c=b,this.now=(this.end-this.start)*c+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),d&&d.set?d.set(this):S.propHooks._default.set(this),this
}
};
S.prototype.init.prototype=S.prototype;
S.propHooks={
_default:{
get:function(b){
var c;
return null==b.elem[b.prop]||b.elem.style&&null!=b.elem.style[b.prop]?(c=e.css(b.elem,b.prop,!1,""),!c||"auto"===c?0:c):b.elem[b.prop]
},set:function(b){
e.fx.step[b.prop]?e.fx.step[b.prop](b):b.elem.style&&
(null!=b.elem.style[e.cssProps[b.prop]]||e.cssHooks[b.prop])?e.style(b.elem,b.prop,b.now+b.unit):b.elem[b.prop]=b.now
}
}
};
S.propHooks.scrollTop=S.propHooks.scrollLeft={
set:function(b){
b.elem.nodeType&&b.elem.parentNode&&(b.elem[b.prop]=b.now)
}
};
e.each(["toggle","show","hide"],function(b,c){
var d=e.fn[c];
e.fn[c]=function(f,l,g){
return null==f||"boolean"==typeof f||!b&&e.isFunction(f)&&e.isFunction(l)?d.apply(this,arguments):this.animate(Ca(c,!0),f,l,g)
}
});
e.fn.extend({
fadeTo:function(b,c,d,e){
return this.filter(N).css("opacity",
0).show().end().animate({
opacity:c
},b,d,e)
},animate:function(b,c,d,f){
var l=e.isEmptyObject(b),g=e.speed(c,d,f);
c=function(){
var c=Bb(this,e.extend({

},b),g);
l&&c.stop(!0)
};
return l||!1===g.queue?this.each(c):this.queue(g.queue,c)
},stop:function(b,d,f){
var l=function(b){
var c=b.stop;
delete b.stop;
c(f)
};
return"string"!=typeof b&&(f=d,d=b,b=c),d&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,d=null!=b&&b+"queueHooks",g=e.timers,j=e._data(this);
if(d)j[d]&&j[d].stop&&l(j[d]);
else for(d in j)j[d]&&
j[d].stop&&Od.test(d)&&l(j[d]);
for(d=g.length;
d--;
)g[d].elem===this&&(null==b||g[d].queue===b)&&(g[d].anim.stop(f),c=!1,g.splice(d,1));
(c||!f)&&e.dequeue(this,b)
})
}
});
e.each({
slideDown:Ca("show"),slideUp:Ca("hide"),slideToggle:Ca("toggle"),fadeIn:{
opacity:"show"
},fadeOut:{
opacity:"hide"
},fadeToggle:{
opacity:"toggle"
}
},function(b,c){
e.fn[b]=function(b,d,e){
return this.animate(c,b,d,e)
}
});
e.speed=function(b,c,d){
var f=b&&"object"==typeof b?e.extend({

},b):{
complete:d||!d&&c||e.isFunction(b)&&b,duration:b,
easing:d&&c||c&&!e.isFunction(c)&&c
};
f.duration=e.fx.off?0:"number"==typeof f.duration?f.duration:f.duration in e.fx.speeds?e.fx.speeds[f.duration]:e.fx.speeds._default;
if(null==f.queue||!0===f.queue)f.queue="fx";
return f.old=f.complete,f.complete=function(){
e.isFunction(f.old)&&f.old.call(this);
f.queue&&e.dequeue(this,f.queue)
},f
};
e.easing={
linear:function(b){
return b
},swing:function(b){
return 0.5-Math.cos(b*Math.PI)/2
}
};
e.timers=[];
e.fx=S.prototype.init;
e.fx.tick=function(){
for(var b,c=e.timers,
d=0;
d<c.length;
d++)b=c[d],!b()&&c[d]===b&&c.splice(d--,1);
c.length||e.fx.stop()
};
e.fx.timer=function(b){
b()&&e.timers.push(b)&&!Wa&&(Wa=setInterval(e.fx.tick,e.fx.interval))
};
e.fx.interval=13;
e.fx.stop=function(){
clearInterval(Wa);
Wa=null
};
e.fx.speeds={
slow:600,fast:200,_default:400
};
e.fx.step={

};
e.expr&&e.expr.filters&&(e.expr.filters.animated=function(b){
return e.grep(e.timers,function(c){
return b===c.elem
}).length
});
var rc=/^(?:body|html)$/i;
e.fn.offset=function(b){
if(arguments.length)return b===
c?this:this.each(function(c){
e.offset.setOffset(this,b,c)
});
var d,f,l,g,n,t,m,q={
top:0,left:0
},x=this[0],r=x&&x.ownerDocument;
if(r)return(f=r.body)===x?e.offset.bodyOffset(x):(d=r.documentElement,e.contains(d,x)?("undefined"!=typeof x.getBoundingClientRect&&(q=x.getBoundingClientRect()),l=Cb(r),g=d.clientTop||f.clientTop||0,n=d.clientLeft||f.clientLeft||0,t=l.pageYOffset||d.scrollTop,m=l.pageXOffset||d.scrollLeft,{
top:q.top+t-g,left:q.left+m-n
}):q)
};
e.offset={
bodyOffset:function(b){
var c=b.offsetTop,
d=b.offsetLeft;
return e.support.doesNotIncludeMarginInBodyOffset&&(c+=parseFloat(e.css(b,"marginTop"))||0,d+=parseFloat(e.css(b,"marginLeft"))||0),{
top:c,left:d
}
},setOffset:function(b,c,d){
var f=e.css(b,"position");
"static"===f&&(b.style.position="relative");
var l=e(b),g=l.offset(),n=e.css(b,"top"),t=e.css(b,"left"),m={

},q={

},x,r;
("absolute"===f||"fixed"===f)&&-1<e.inArray("auto",[n,t])?(q=l.position(),x=q.top,r=q.left):(x=parseFloat(n)||0,r=parseFloat(t)||0);
e.isFunction(c)&&(c=c.call(b,d,g));
null!=
c.top&&(m.top=c.top-g.top+x);
null!=c.left&&(m.left=c.left-g.left+r);
"using"in c?c.using.call(b,m):l.css(m)
}
};
e.fn.extend({
position:function(){
if(this[0]){
var b=this[0],c=this.offsetParent(),d=this.offset(),f=rc.test(c[0].nodeName)?{
top:0,left:0
}:c.offset();
return d.top-=parseFloat(e.css(b,"marginTop"))||0,d.left-=parseFloat(e.css(b,"marginLeft"))||0,f.top+=parseFloat(e.css(c[0],"borderTopWidth"))||0,f.left+=parseFloat(e.css(c[0],"borderLeftWidth"))||0,{
top:d.top-f.top,left:d.left-f.left
}
}
},offsetParent:function(){
return this.map(function(){
for(var b=
this.offsetParent||D.body;
b&&!rc.test(b.nodeName)&&"static"===e.css(b,"position");
)b=b.offsetParent;
return b||D.body
})
}
});
e.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,d){
var f=/Y/.test(d);
e.fn[b]=function(l){
return e.access(this,function(b,l,g){
var n=Cb(b);
if(g===c)return n?d in n?n[d]:n.document.documentElement[l]:b[l];
n?n.scrollTo(f?e(n).scrollLeft():g,f?g:e(n).scrollTop()):b[l]=g
},b,l,arguments.length,null)
}
});
e.each({
Height:"height",Width:"width"
},function(b,d){
e.each({
padding:"inner"+
b,content:d,"":"outer"+b
},function(f,l){
e.fn[l]=function(l,g){
var n=arguments.length&&(f||"boolean"!=typeof l),t=f||(!0===l||!0===g?"margin":"border");
return e.access(this,function(d,f,l){
var g;
return e.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(g=d.documentElement,Math.max(d.body["scroll"+b],g["scroll"+b],d.body["offset"+b],g["offset"+b],g["client"+b])):l===c?e.css(d,f,l,t):e.style(d,f,l,t)
},d,n?l:c,n,null)
}
})
});
b.jQuery=b.$=e;
"function"==typeof define&&define.amd&&define.amd.jQuery&&
define("jquery",[],function(){
return e
})
})(window);

var portraitMode=!0,mobilePortraitWidth=480,mobilePortraitHeight=640,mobileLandscapeWidth=640,mobileLandscapeHeight=480,mobileWidth=portraitMode?mobilePortraitWidth:mobileLandscapeWidth,mobileHeight=portraitMode?mobilePortraitHeight:mobileLandscapeHeight,desktopWidth=480,desktopHeight=640,w,h,multiplier,destW,destH,dynamicClickableEntityDivs={

},coreDivsToResize=["game","play","orientate"],advancedDivsToResize={
MobileAdInGamePreroll:{
"box-width":_SETTINGS.Ad.Mobile.Preroll.Width+2,"box-height":_SETTINGS.Ad.Mobile.Preroll.Height+
20
},MobileAdInGameEnd:{
"box-width":_SETTINGS.Ad.Mobile.End.Width+2,"box-height":_SETTINGS.Ad.Mobile.End.Height+20
},MobileAdInGamePreroll2:{
"box-width":_SETTINGS.Ad.Mobile.Preroll.Width+2,"box-height":_SETTINGS.Ad.Mobile.Preroll.Height+20
},MobileAdInGameEnd2:{
"box-width":_SETTINGS.Ad.Mobile.End.Width+2,"box-height":_SETTINGS.Ad.Mobile.End.Height+20
},MobileAdInGamePreroll3:{
"box-width":_SETTINGS.Ad.Mobile.Preroll.Width+2,"box-height":_SETTINGS.Ad.Mobile.Preroll.Height+20
},MobileAdInGameEnd3:{
"box-width":_SETTINGS.Ad.Mobile.End.Width+
2,"box-height":_SETTINGS.Ad.Mobile.End.Height+20
}
};

function adjustLayers(b){
for(i=0;
i<coreDivsToResize.length;
i++)ig.ua.mobile?($("#"+coreDivsToResize[i]).width(w),$("#"+coreDivsToResize[i]).height(h)):($("#"+coreDivsToResize[i]).width(destW),$("#"+coreDivsToResize[i]).height(destH),$("#"+coreDivsToResize[i]).css("left",b?0:w/2-destW/2));
for(key in advancedDivsToResize)try{
$("#"+key).width(w),$("#"+key).height(h),$("#"+key+"-Box").css("left",(w-advancedDivsToResize[key]["box-width"])/2),$("#"+key+"-Box").css("top",(h-advancedDivsToResize[key]["box-height"])/
2)
}catch(c){
console.log(c)
}$("#ajaxbar").width(w);
$("#ajaxbar").height(h)
}
function sizeHandler(){
$("#game")&&(w=window.innerWidth,h=window.innerHeight,ig.ua.mobile?(multiplier=Math.min(h/mobileHeight,w/mobileWidth),destW=mobileWidth*multiplier,destH=mobileHeight*multiplier):(multiplier=Math.min(h/desktopHeight,w/desktopWidth),destW=desktopWidth*multiplier,destH=desktopHeight*multiplier),widthRatio=window.innerWidth/mobileWidth,heightRatio=window.innerHeight/mobileHeight,adjustLayers(),window.scrollTo(0,1))
}
function orientationHandler(){
console.log("changing orientation ...");
ig.ua.mobile&&((portraitMode?window.innerHeight<window.innerWidth:window.innerHeight>window.innerWidth)?($("#orientate").show(),$("#game").hide()):($("#orientate").hide(),$("#game").show()));
sizeHandler()
}
function fixSamsungHandler(){
ig.ua.android&&!(4.2>parseFloat(navigator.userAgent.slice(navigator.userAgent.indexOf("Android")+8,navigator.userAgent.indexOf("Android")+11)))&&(!(0>navigator.userAgent.indexOf("GT"))&&!(0<navigator.userAgent.indexOf("Chrome"))&&!(0<navigator.userAgent.indexOf("Firefox")))&&(document.addEventListener("touchstart",function(b){
b.preventDefault();
return!1
},!1),document.addEventListener("touchmove",function(b){
b.preventDefault();
return!1
},!1),document.addEventListener("touchend",
function(b){
b.preventDefault();
return!1
},!1))
}window.addEventListener("resize",function(){
orientationHandler()
},!1);
window.addEventListener("orientationchange",function(){
orientationHandler()
},!1);

"true"===getQueryVariable("webview")?ig.ua.android||(window.onfocus=function(){
ig.game&&(ig.game.globalMute=ig.game.globalMute?!1:!0,ig.game.unmute())
},window.onblur=function(){
ig.game&&(ig.game.globalMute=ig.game.globalMute?!1:!0,ig.game.mute())
}):(window.onfocus=function(){
ig.game&&!ig.ua.mobile&&(ig.game.globalMute?(ig.game.globalMute=!1,ig.game.unmute()):ig.game.globalMute=!0)
},window.onblur=function(){
ig.game&&!ig.ua.mobile&&(ig.game.globalMute?ig.game.globalMute=!1:(ig.game.globalMute=!0,ig.game.mute()))
});

document.ontouchmove=function(){
window.scrollTo(0,1)
};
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
var g=function(c){
b.__addToManager(c)
};

this.context.addEventListener("canplaythrough",g,!0);
window.setTimeout(function(){
b.context.removeEventListener("canplaythrough",g,!0);
g("timeout")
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
var c,d=this.settings.flashMediaElement,f,g={
flashvars:b.join("&"),quality:"high",bgcolor:"#000000",wmode:"transparent",allowscriptaccess:"always",allowfullscreen:"true"
};
if(navigator.userAgent.match(/MSIE/)){
c=document.createElement("div");
document.getElementsByTagName("body")[0].appendChild(c);
var m=document.createElement("object");

m.id="jukebox-flashstream-"+this.id;
m.setAttribute("type","application/x-shockwave-flash");
m.setAttribute("classid","clsid:d27cdb6e-ae6d-11cf-96b8-444553540000");
m.setAttribute("width","0");
m.setAttribute("height","0");
g.movie=d+"?x="+(Date.now?Date.now():+new Date);
g.flashvars=b.join("&amp;
");
for(f in g)b=document.createElement("param"),b.setAttribute("name",f),b.setAttribute("value",g[f]),m.appendChild(b);
c.outerHTML=m.outerHTML;
this.context=document.getElementById("jukebox-flashstream-"+this.id)
}else{
c=
document.createElement("embed");
c.id="jukebox-flashstream-"+this.id;
c.setAttribute("type","application/x-shockwave-flash");
c.setAttribute("width","100");
c.setAttribute("height","100");
g.play=!1;
g.loop=!1;
g.src=d+"?x="+(Date.now?Date.now():+new Date);
for(f in g)c.setAttribute(f,g[f]);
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
for(var g in d)if(f>=d[g].start&&f<=
d[g].end){
b=g;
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
d,f,g=0,m=c.length;
g<m;
g++)if(f=c[g].e,c[g].m.length&&"object"===typeof c[g].m)for(var r=0,y=c[g].m.length;
r<y;
r++)if(d=c[g].m[r],""!==b.canPlayType(d)){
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
}catch(q){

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
for(var g in c)d[g]=c[g];
d.autoplay=!1;
g=new jukebox.Player(d,b);
g.isClone=!0;
g.wasReady=!1;
return this.__clones[g.id]=g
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
var f=b[c],g=f.match(/\.([^\.]*)$/)[1];

if(g&&this.codecs[g])return f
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
var MarketJS={

};

(function(){
function b(b,g,m,r){
try{
var y=window.XDomainRequest?new XDomainRequest:new XMLHttpRequest,q;
switch(b){
case "single-metric-write":q=c+"/metric/write/"+d+"/"+g+"/"+m;
break;
case "single-metric-read":q=c+"/metric/read/single/"+d+"/"+g;
break;
case "multi-metric-write":q=c+"/metric/write";
break;
case "multi-metric-read":q=c+"/metric/read/multi/"+d+"?"+g;
break;
case "leaderboard-read":q=c+"/leaderboard/read/"+d+"?"+g;
break;
case "leaderboard-write":break;
default:console.log("no mode found")
}y.onerror=
function(){
console.log(y.responseText)
};
y.onload=function(){
var b=JSON.parse(y.responseText);
r?(console.log("passing to callback ..."),r(b)):console.log(b)
};
window.XDomainRequest?y.open("GET",q):y.open("GET",q,!0);
y.send()
}catch(v){
console.log(v)
}
}var c=(9<ie?"http://":"https://")+"marketjs-gamecenter.appspot.com",d="";
MarketJS.Initialize=function(b){
d=b;
MarketJS.SingleMetric.Write("InitializeGame","1")
};
MarketJS.SingleMetric={
Write:function(c,d){
b("single-metric-write",c,d)
},Read:function(c){
b("single-metric-read",
c)
}
};
MarketJS.MultiMetric={
Write:function(b){
var g={

};
g.data=JSON.stringify(b);
g.game_key=d;
try{
$.post(c+"/metric/write",g,function(b){
console.log("Response: "+b)
})
}catch(m){
console.log(m)
}
},Read:function(c,d,m){
var r="";
for(i=0;
i<c.length;
i++)r+="metric_name=",r+=c[i],i!=c.length-1&&(r+="&");
r+=m?"&rank_ascending=yes":"&rank_ascending=no";
console.log(r);
b("multi-metric-read",r,0,d)
}
};
MarketJS.Player={

};
MarketJS.Player.Read={
Leaderboard:function(b,g,m){
b=c+"/read/player/game/leaderboard/"+b+"/"+g+
"/"+d;
g={

};
try{
$.get(b,g,m,"json")
}catch(r){
console.log(r)
}
}
};
MarketJS.Login={
Basic:function(b,g){
var m={

};
m.game_key=d;
m.login_method="basic";
for(var r in b)m[r]=b[r];
console.log("login payload:",m);
try{
$.post(c+"/login",m,g)
}catch(y){
console.log(y)
}
}
};
MarketJS.Leaderboard={
Write:function(b,g,m,r){
var y={

};
y.game_key=d;
y.player_key=b;
y.metric_name=g;
y.metric_value=m;
y.cumulative=r?"true":"false";
try{
$.post(c+"/write/leaderboard",y,function(b){
console.log("Response: "+b)
})
}catch(q){
console.log(q)
}
},
Read:function(c,d,m,r){
c="metric_name="+c+(d?"&rank_ascending=yes":"&rank_ascending=no");
c+="&metric_count=";
c+=m;
b("leaderboard-read",c,0,r)
}
};
MarketJS.Platform={
Read:function(){
var b=/iPhone/i.test(navigator.userAgent),c=/iPad/i.test(navigator.userAgent),d=/android/i.test(navigator.userAgent),r=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i.test(navigator.userAgent);
return b?"iPhone":c?"iPad":d?"Android":r?"WebView":"Web"
}
}
})();

function localJsonpCallback(b){
b.Error?console.log(b.Message):console.log(b)
}this.JSON||(this.JSON={

});

(function(){
function b(b){
return 10>b?"0"+b:b
}function c(b){
g.lastIndex=0;
return g.test(b)?'"'+b.replace(g,function(b){
var c=y[b];
return"string"===typeof c?c:"\\u"+("0000"+b.charCodeAt(0).toString(16)).slice(-4)
})+'"':'"'+b+'"'
}function d(b,f){
var l,g,t,x,y=m,G,E=f[b];
E&&"object"===typeof E&&"function"===typeof E.toJSON&&(E=E.toJSON(b));
"function"===typeof q&&(E=q.call(f,b,E));
switch(typeof E){
case "string":return c(E);
case "number":return isFinite(E)?String(E):"null";
case "boolean":case "null":return String(E);

case "object":if(!E)return"null";
m+=r;
G=[];
if("[object Array]"===Object.prototype.toString.apply(E)){
x=E.length;
for(l=0;
l<x;
l+=1)G[l]=d(l,E)||"null";
t=0===G.length?"[]":m?"[\n"+m+G.join(",\n"+m)+"\n"+y+"]":"["+G.join(",")+"]";
m=y;
return t
}if(q&&"object"===typeof q){
x=q.length;
for(l=0;
l<x;
l+=1)g=q[l],"string"===typeof g&&(t=d(g,E))&&G.push(c(g)+(m?": ":":")+t)
}else for(g in E)Object.hasOwnProperty.call(E,g)&&(t=d(g,E))&&G.push(c(g)+(m?": ":":")+t);
t=0===G.length?"{

}":m?"{
\n"+m+G.join(",\n"+m)+"\n"+
y+"
}":"{
"+G.join(",")+"
}";
m=y;
return t
}
}"function"!==typeof Date.prototype.toJSON&&(Date.prototype.toJSON=function(){
return isFinite(this.valueOf())?this.getUTCFullYear()+"-"+b(this.getUTCMonth()+1)+"-"+b(this.getUTCDate())+"T"+b(this.getUTCHours())+":"+b(this.getUTCMinutes())+":"+b(this.getUTCSeconds())+"Z":null
},String.prototype.toJSON=Number.prototype.toJSON=Boolean.prototype.toJSON=function(){
return this.valueOf()
});
var f=/[\u0000\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,
g=/[\\\"\x00-\x1f\x7f-\x9f\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,m,r,y={
"\b":"\\b","\t":"\\t","\n":"\\n","\f":"\\f","\r":"\\r",'"':'\\"',"\\":"\\\\"
},q;
"function"!==typeof JSON.stringify&&(JSON.stringify=function(b,c,f){
var g;
r=m="";
if("number"===typeof f)for(g=0;
g<f;
g+=1)r+=" ";
else"string"===typeof f&&(r=f);
if((q=c)&&"function"!==typeof c&&("object"!==typeof c||"number"!==typeof c.length))throw Error("JSON.stringify");
return d("",{
"":b
})
});

"function"!==typeof JSON.parse&&(JSON.parse=function(b,c){
function d(b,f){
var g,n,m=b[f];
if(m&&"object"===typeof m)for(g in m)Object.hasOwnProperty.call(m,g)&&(n=d(m,g),void 0!==n?m[g]=n:delete m[g]);
return c.call(b,f,m)
}var g;
b=String(b);
f.lastIndex=0;
f.test(b)&&(b=b.replace(f,function(b){
return"\\u"+("0000"+b.charCodeAt(0).toString(16)).slice(-4)
}));
if(/^[\],:{

}\s]*$/.test(b.replace(/\\(?:["\\\/bfnrt]|u[0-9a-fA-F]{
4
})/g,"@").replace(/"[^"\\\n\r]*"|true|false|null|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?/g,
"]").replace(/(?:^|:|,)(?:\s*\[)+/g,"")))return g=eval("("+b+")"),"function"===typeof c?d({
"":g
},""):g;
throw new SyntaxError("JSON.parse");

})
})();

(function(){
var b={

},c=null,d=!0,f=!1;
if("undefined"!==typeof AudioContext)c=new AudioContext;
else if("undefined"!==typeof webkitAudioContext)c=new webkitAudioContext;
else if("undefined"!==typeof Audio){
d=!1;
try{
new Audio
}catch(g){
f=!0
}
}else d=!1,f=!0;
if(d){
var m="undefined"===typeof c.createGain?c.createGainNode():c.createGain();
m.gain.value=1;
m.connect(c.destination)
}var r=function(){
this._volume=1;
this._muted=!1;
this.usingWebAudio=d;
this.noAudio=f;
this._howls=[]
};
r.prototype={
volume:function(b){
b=
parseFloat(b);
if(0<=b&&1>=b){
this._volume=b;
d&&(m.gain.value=b);
for(var c in this._howls)if(this._howls.hasOwnProperty(c)&&!1===this._howls[c]._webAudio)for(b=0;
b<this._howls[c]._audioNode.length;
b++)this._howls[c]._audioNode[b].volume=this._howls[c]._volume*this._volume;
return this
}return d?m.gain.value:this._volume
},mute:function(){
this._setMuted(!0);
return this
},unmute:function(){
this._setMuted(!1);
return this
},_setMuted:function(b){
this._muted=b;
d&&(m.gain.value=b?0:this._volume);
for(var c in this._howls)if(this._howls.hasOwnProperty(c)&&
!1===this._howls[c]._webAudio)for(var f=0;
f<this._howls[c]._audioNode.length;
f++)this._howls[c]._audioNode[f].muted=b
}
};
var y=new r,r=null;
if(!f)var r=new Audio,q={
mp3:!!r.canPlayType("audio/mpeg;
").replace(/^no$/,""),opus:!!r.canPlayType('audio/ogg;
 codecs="opus"').replace(/^no$/,""),ogg:!!r.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),wav:!!r.canPlayType('audio/wav;
 codecs="1"').replace(/^no$/,""),m4a:!!(r.canPlayType("audio/x-m4a;
")||r.canPlayType("audio/aac;
")).replace(/^no$/,
""),mp4:!!(r.canPlayType("audio/x-mp4;
")||r.canPlayType("audio/aac;
")).replace(/^no$/,""),weba:!!r.canPlayType('audio/webm;
 codecs="vorbis"').replace(/^no$/,"")
};
var v=function(b){
this._autoplay=b.autoplay||!1;
this._buffer=b.buffer||!1;
this._duration=b.duration||0;
this._format=b.format||null;
this._loop=b.loop||!1;
this._loaded=!1;
this._sprite=b.sprite||{

};
this._src=b.src||"";
this._pos3d=b.pos3d||[0,0,-0.5];
this._volume=void 0!==b.volume?b.volume:1;
this._urls=b.urls||[];
this._rate=b.rate||1;
this._onload=
[b.onload||function(){

}];
this._onloaderror=[b.onloaderror||function(){

}];
this._onend=[b.onend||function(){

}];
this._onpause=[b.onpause||function(){

}];
this._onplay=[b.onplay||function(){

}];
this._onendTimer=[];
this._webAudio=d&&!this._buffer;
this._audioNode=[];
this._webAudio&&this._setupAudioNode();
y._howls.push(this);
this.load()
};
v.prototype={
load:function(){
var d=this,g=null;
if(!f){
for(var t=0;
t<d._urls.length;
t++){
var m,r;
if(d._format)m=d._format;
else if(r=d._urls[t].toLowerCase().split("?")[0],m=
(m=r.match(/.+\.([^?]+)(\?|$)/))&&2<=m.length?m:r.match(/data\:audio\/([^?]+);
/))m=m[1];
else{
d.on("loaderror");
return
}if(q[m]){
g=d._urls[t];
break
}
}if(g){
d._src=g;
if(d._webAudio){
var v=g;
if(v in b)d._duration=b[v].duration,B(d);
else{
var E=new XMLHttpRequest;
E.open("GET",v,!0);
E.responseType="arraybuffer";
E.onload=function(){
c.decodeAudioData(E.response,function(c){
c&&(b[v]=c,B(d,c))
},function(){
d.on("loaderror")
})
};
E.onerror=function(){
d._webAudio&&(d._buffer=!0,d._webAudio=!1,d._audioNode=[],delete d._gainNode,
d.load())
};
try{
E.send()
}catch(Xa){
E.onerror()
}
}
}else{
var H=new Audio;
d._audioNode.push(H);
H.src=g;
H._pos=0;
H.preload="auto";
H.volume=y._muted?0:d._volume*y.volume();
b[g]=d;
var P=function(){
d._duration=Math.ceil(10*H.duration)/10;
0===Object.getOwnPropertyNames(d._sprite).length&&(d._sprite={
_default:[0,1E3*d._duration]
});
d._loaded||(d._loaded=!0,d.on("load"));
d._autoplay&&d.play();
H.removeEventListener("canplaythrough",P,!1)
};
H.addEventListener("canplaythrough",P,!1);
H.load()
}return d
}
}d.on("loaderror")
},
urls:function(b){
return b?(this.stop(),this._urls="string"===typeof b?[b]:b,this._loaded=!1,this.load(),this):this._urls
},play:function(d,f){
var g=this;
"function"===typeof d&&(f=d);
if(!d||"function"===typeof d)d="_default";
if(!g._loaded)return g.on("load",function(){
g.play(d,f)
}),g;
if(!g._sprite[d])return"function"===typeof f&&f(),g;
g._inactiveNode(function(m){
m._sprite=d;
var q=0<m._pos?m._pos:g._sprite[d][0]/1E3,r=g._sprite[d][1]/1E3-m._pos,v=!(!g._loop&&!g._sprite[d][2]),B="string"===typeof f?f:
Math.round(Date.now()*Math.random())+"",H,P={
id:B,sprite:d,loop:v
};
H=setTimeout(function(){
!g._webAudio&&v&&g.stop(P.id,P.timer).play(d,P.id);
g._webAudio&&!v&&(g._nodeById(P.id).paused=!0,g._nodeById(P.id)._pos=0);
!g._webAudio&&!v&&g.stop(P.id,P.timer);
g.on("end",B)
},1E3*r);
g._onendTimer.push(H);
P.timer=g._onendTimer[g._onendTimer.length-1];
if(g._webAudio){
H=g._sprite[d][0]/1E3;
var M=g._sprite[d][1]/1E3;
m.id=B;
m.paused=!1;
H=[v,H,M];
M=g._nodeById(B);
M.bufferSource=c.createBufferSource();
M.bufferSource.buffer=
b[g._src];
M.bufferSource.connect(M.panner);
M.bufferSource.loop=H[0];
H[0]&&(M.bufferSource.loopStart=H[1],M.bufferSource.loopEnd=H[1]+H[2]);
M.bufferSource.playbackRate.value=g._rate;
g._playStart=c.currentTime;
m.gain.value=g._volume;
"undefined"===typeof m.bufferSource.start?m.bufferSource.noteGrainOn(0,q,r):m.bufferSource.start(0,q,r)
}else if(4===m.readyState)m.id=B,m.currentTime=q,m.muted=y._muted,m.volume=g._volume*y.volume(),setTimeout(function(){
m.play()
},0);
else{
g._clearEndTimer(H);
var za=d,na=
f,sa=function(){
g.play(za,na);
m.removeEventListener("canplaythrough",sa,!1)
};
m.addEventListener("canplaythrough",sa,!1);
return g
}g.on("play");
"function"===typeof f&&f(B);
return g
});
return g
},pause:function(b,c){
var d=this;
if(!d._loaded)return d.on("play",function(){
d.pause(b)
}),d;
d._clearEndTimer(c||0);
var f=b?d._nodeById(b):d._activeNode();
if(f)if(f._pos=d.pos(null,b),d._webAudio){
if(!f.bufferSource||f.paused)return d;
f.paused=!0;
"undefined"===typeof f.bufferSource.stop?f.bufferSource.noteOff(0):
f.bufferSource.stop(0)
}else f.pause();
d.on("pause");
return d
},stop:function(b,c){
var d=this;
if(!d._loaded)return d.on("play",function(){
d.stop(b)
}),d;
d._clearEndTimer(c||0);
var f=b?d._nodeById(b):d._activeNode();
if(f)if(f._pos=0,d._webAudio){
if(!f.bufferSource||f.paused)return d;
f.paused=!0;
"undefined"===typeof f.bufferSource.stop?f.bufferSource.noteOff(0):f.bufferSource.stop(0)
}else f.pause(),f.currentTime=0;
return d
},mute:function(b){
var c=this;
if(!c._loaded)return c.on("play",function(){
c.mute(b)
}),
c;
var d=b?c._nodeById(b):c._activeNode();
d&&(c._webAudio?d.gain.value=0:d.volume=0);
return c
},unmute:function(b){
var c=this;
if(!c._loaded)return c.on("play",function(){
c.unmute(b)
}),c;
var d=b?c._nodeById(b):c._activeNode();
d&&(c._webAudio?d.gain.value=c._volume:d.volume=c._volume);
return c
},volume:function(b,c){
var d=this;
b=parseFloat(b);
if(0<=b&&1>=b){
d._volume=b;
if(!d._loaded)return d.on("play",function(){
d.volume(b,c)
}),d;
var f=c?d._nodeById(c):d._activeNode();
f&&(d._webAudio?f.gain.value=b:f.volume=
b*y.volume());
return d
}return d._volume
},loop:function(b){
return"boolean"===typeof b?(this._loop=b,this):this._loop
},sprite:function(b){
return"object"===typeof b?(this._sprite=b,this):this._sprite
},pos:function(b,d){
var f=this;
if(!f._loaded)return f.on("load",function(){
f.pos(b)
}),"number"===typeof b?f:f._pos||0;
b=parseFloat(b);
var g=d?f._nodeById(d):f._activeNode();
if(g)return 0<=b?(f.pause(d),g._pos=b,f.play(g._sprite,d),f):f._webAudio?g._pos+(c.currentTime-f._playStart):g.currentTime;
if(0<=b)return f;

for(g=0;
g<f._audioNode.length;
g++)if(f._audioNode[g].paused&&4===f._audioNode[g].readyState)return f._webAudio?f._audioNode[g]._pos:f._audioNode[g].currentTime
},pos3d:function(b,c,d,f){
var g=this;
c="undefined"===typeof c||!c?0:c;
d="undefined"===typeof d||!d?-0.5:d;
if(!g._loaded)return g.on("play",function(){
g.pos3d(b,c,d,f)
}),g;
if(0<=b||0>b){
if(g._webAudio){
var m=f?g._nodeById(f):g._activeNode();
m&&(g._pos3d=[b,c,d],m.panner.setPosition(b,c,d))
}
}else return g._pos3d;
return g
},fade:function(b,c,d,
f,g){
var m=this,q=Math.abs(b-c),r=b>c?"down":"up",q=q/0.01,v=d/q;
if(!m._loaded)return m.on("load",function(){
m.fade(b,c,d,f,g)
}),m;
m.volume(b,g);
for(var B=1;
B<=q;
B++)(function(){
var b=Math.round(1E3*(m._volume+("up"===r?0.01:-0.01)*B))/1E3;
setTimeout(function(){
m.volume(b,g);
b===c&&f&&f()
},v*B)
})()
},fadeIn:function(b,c,d){
return this.volume(0).play().fade(0,b,c,d)
},fadeOut:function(b,c,d,f){
var g=this;
return g.fade(g._volume,b,c,function(){
d&&d();
g.pause(f);
g.on("end")
},f)
},_nodeById:function(b){
for(var c=
this._audioNode[0],d=0;
d<this._audioNode.length;
d++)if(this._audioNode[d].id===b){
c=this._audioNode[d];
break
}return c
},_activeNode:function(){
for(var b=null,c=0;
c<this._audioNode.length;
c++)if(!this._audioNode[c].paused){
b=this._audioNode[c];
break
}this._drainPool();
return b
},_inactiveNode:function(b){
for(var c=null,d=0;
d<this._audioNode.length;
d++)if(this._audioNode[d].paused&&4===this._audioNode[d].readyState){
b(this._audioNode[d]);
c=!0;
break
}this._drainPool();
if(!c){
var f;
this._webAudio?(f=this._setupAudioNode(),
b(f)):(this.load(),f=this._audioNode[this._audioNode.length-1],f.addEventListener("loadedmetadata",function(){
b(f)
}))
}
},_drainPool:function(){
var b=0,c;
for(c=0;
c<this._audioNode.length;
c++)this._audioNode[c].paused&&b++;
for(c=this._audioNode.length-1;
0<=c&&!(5>=b);
c--)this._audioNode[c].paused&&(this._webAudio&&this._audioNode[c].disconnect(0),b--,this._audioNode.splice(c,1))
},_clearEndTimer:function(b){
b=this._onendTimer.indexOf(b);
b=0<=b?b:0;
this._onendTimer[b]&&(clearTimeout(this._onendTimer[b]),
this._onendTimer.splice(b,1))
},_setupAudioNode:function(){
var b=this._audioNode,d=this._audioNode.length;
b[d]="undefined"===typeof c.createGain?c.createGainNode():c.createGain();
b[d].gain.value=this._volume;
b[d].paused=!0;
b[d]._pos=0;
b[d].readyState=4;
b[d].connect(m);
b[d].panner=c.createPanner();
b[d].panner.setPosition(this._pos3d[0],this._pos3d[1],this._pos3d[2]);
b[d].panner.connect(b[d]);
return b[d]
},on:function(b,c){
var d=this["_on"+b];
if("function"===typeof c)d.push(c);
else for(var f=0;
f<d.length;
f++)c?
d[f].call(this,c):d[f].call(this);
return this
},off:function(b,c){
for(var d=this["_on"+b],f=c.toString(),g=0;
g<d.length;
g++)if(f===d[g].toString()){
d.splice(g,1);
break
}return this
},unload:function(){
for(var c=this._audioNode,d=0;
d<this._audioNode.length;
d++)c[d].paused||this.stop(c[d].id),this._webAudio?c[d].disconnect(0):c[d].src="";
c=y._howls.indexOf(this);
null!==c&&0<=c&&y._howls.splice(c,1);
delete b[this._src]
}
};
if(d)var B=function(b,c){
b._duration=c?c.duration:b._duration;
0===Object.getOwnPropertyNames(b._sprite).length&&
(b._sprite={
_default:[0,1E3*b._duration]
});
b._loaded||(b._loaded=!0,b.on("load"));
b._autoplay&&b.play()
};
"function"===typeof define&&define.amd&&define(function(){
return{
Howler:y,Howl:v
}
});
"undefined"!==typeof exports&&(exports.Howler=y,exports.Howl=v);
window.Howler=y;
window.Howl=v
})();

_IMAGESPRITES={
dragonload:{
path:"media/graphics/splash/dragon-load-before.png",size:{
x:407,y:151
},position:{
x:34,y:188
}
},dragonloadfinish:{
path:"media/graphics/splash/dragon-load.png",size:{
x:407,y:151
},position:{
x:34,y:188
}
},dragonsplash:{
path:"media/graphics/splash/desktop/cover.jpg",size:{
x:480,y:640
}
},dragonspritesheet:{
path:"media/graphics/sprites/dragon-spritesheet.png",size:{
x:852,y:869
},sprites:[[{
sx:4,sy:72,sw:35,sh:33
},{
sx:44,sy:76,sw:39,sh:29
},{
sx:89,sy:66,sw:32,sh:39
},{
sx:126,sy:72,sw:35,
sh:32
}],[{
sx:186,sy:64,sw:46,sh:44
},{
sx:244,sy:71,sw:50,sh:37
},{
sx:309,sy:60,sw:40,sh:48
},{
sx:356,sy:65,sw:46,sh:43
}],[{
sx:3,sy:130,sw:52,sh:61
},{
sx:61,sy:133,sw:56,sh:56
},{
sx:125,sy:125,sw:50,sh:66
},{
sx:183,sy:131,sw:52,sh:59
}],[{
sx:256,sy:131,sw:64,sh:60
},{
sx:326,sy:130,sw:64,sh:60
},{
sx:393,sy:134,sw:64,sh:57
},{
sx:465,sy:132,sw:63,sh:59
}],[{
sx:0,sy:211,sw:70,sh:68
},{
sx:78,sy:209,sw:72,sh:70
},{
sx:159,sy:212,sw:75,sh:68
},{
sx:238,sy:211,sw:78,sh:68
}],[{
sx:5,sy:314,sw:68,sh:71
},{
sx:84,sy:315,sw:69,
sh:70
},{
sx:162,sy:316,sw:70,sh:69
},{
sx:243,sy:315,sw:69,sh:70
}],[{
sx:335,sy:301,sw:72,sh:84
},{
sx:415,sy:302,sw:72,sh:83
},{
sx:497,sy:303,sw:72,sh:82
},{
sx:576,sy:301,sw:76,sh:84
}],[{
sx:7,sy:400,sw:74,sh:103
},{
sx:96,sy:400,sw:73,sh:99
},{
sx:184,sy:404,sw:75,sh:97
},{
sx:279,sy:405,sw:81,sh:101
},{
sx:377,sy:401,sw:73,sh:101
},{
sx:467,sy:399,sw:73,sh:100
},{
sx:558,sy:401,sw:73,sh:101
},{
sx:637,sy:404,sw:73,sh:101
}],[{
sx:4,sy:517,sw:74,sh:100
},{
sx:95,sy:517,sw:84,sh:96
},{
sx:186,sy:520,sw:92,sh:94
},{
sx:295,sy:520,
sw:98,sh:97
},{
sx:404,sy:518,sw:76,sh:99
},{
sx:505,sy:516,sw:75,sh:97
},{
sx:595,sy:519,sw:84,sh:95
},{
sx:694,sy:520,sw:86,sh:96
}],[{
sx:8,sy:636,sw:84,sh:103
},{
sx:97,sy:636,sw:84,sh:102
},{
sx:187,sy:639,sw:86,sh:99
},{
sx:276,sy:640,sw:83,sh:101
},{
sx:368,sy:637,sw:83,sh:101
},{
sx:457,sy:636,sw:83,sh:102
},{
sx:548,sy:636,sw:84,sh:103
},{
sx:637,sy:639,sw:82,sh:101
}],[{
sx:6,sy:747,sw:93,sh:122
},{
sx:118,sy:748,sw:84,sh:112
},{
sx:213,sy:749,sw:97,sh:120
},{
sx:323,sy:752,sw:100,sh:117
},{
sx:435,sy:749,sw:95,sh:120
},
{
sx:547,sy:746,sw:93,sh:114
},{
sx:655,sy:748,sw:100,sh:121
},{
sx:757,sy:750,sw:94,sh:119
}],[{
sx:429,sy:0,sw:92,sh:118
}],[{
sx:340,sy:240,sw:102,sh:46
}],[{
sx:75,sy:6,sw:57,sh:53
}],[{
sx:11,sy:8,sw:57,sh:53
}],[{
sx:324,sy:0,sw:102,sh:57
}],[{
sx:135,sy:5,sw:183,sh:46
}],[{
sx:535,sy:9,sw:100,sh:43
}],[{
sx:527,sy:61,sw:111,sh:47
}],[{
sx:642,sy:10,sw:206,sh:255
}],[{
sx:542,sy:119,sw:90,sh:46
}],[{
sx:464,sy:242,sw:147,sh:45
}],[{
sx:541,sy:179,sw:88,sh:46
}],[{
sx:744,sy:417,sw:80,sh:79
}],[{
sx:692,sy:282,sw:114,sh:62
}],
[{
sx:706,sy:355,sw:88,sh:50
}]]
}
};

(function(b){
Number.prototype.map=function(b,c,d,f){
return d+(f-d)*((this-b)/(c-b))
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
var c=this;
return function(){
var d=Array.prototype.slice.call(arguments);
return c.apply(b||null,d)
}
};
b.ig={
game:null,debug:null,version:"1.20",global:b,modules:{

},resources:[],ready:!1,baked:!1,nocache:"",ua:{

},prefix:b.ImpactPrefix||"",
lib:"lib/",_current:null,_loadQueue:[],_waitForOnload:0,$:function(b){
return"#"==b.charAt(0)?document.getElementById(b.substr(1)):document.getElementsByTagName(b)
},$new:function(b){
return document.createElement(b)
},copy:function(b){
if(!b||"object"!=typeof b||b instanceof HTMLElement||b instanceof ig.Class)return b;
if(b instanceof Array)for(var c=[],d=0,f=b.length;
d<f;
d++)c[d]=ig.copy(b[d]);
else for(d in c={

},b)c[d]=ig.copy(b[d]);
return c
},merge:function(b,c){
for(var d in c){
var f=c[d];
if("object"!=
typeof f||f instanceof HTMLElement||f instanceof ig.Class)b[d]=f;
else{
if(!b[d]||"object"!=typeof b[d])b[d]=f instanceof Array?[]:{

};
ig.merge(b[d],f)
}
}return b
},ksort:function(b){
if(!b||"object"!=typeof b)return[];
var c=[],d=[],f;
for(f in b)c.push(f);
c.sort();
for(f=0;
f<c.length;
f++)d.push(b[c[f]]);
return d
},module:function(b){
if(ig._current)throw"Module '"+ig._current.name+"' defines nothing";
if(ig.modules[b]&&ig.modules[b].body)throw"Module '"+b+"' is already defined";
ig._current={
name:b,requires:[],
loaded:!1,body:null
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
},log:function(){

},assert:function(){

},show:function(){

},mark:function(){

},_loadScript:function(b,c){
ig.modules[b]={
name:b,requires:[],loaded:!1,body:null
};

ig._waitForOnload++;
var d=ig.prefix+ig.lib+b.replace(/\./g,"/")+".js"+ig.nocache,f=ig.$new("script");
f.type="text/javascript";
f.src=d;
f.onload=function(){
ig._waitForOnload--;
ig._execModules()
};
f.onerror=function(){
throw"Failed to load module "+b+" at "+d+" required from "+c;

};
ig.$("head")[0].appendChild(f)
},_execModules:function(){
for(var b=!1,c=0;
c<ig._loadQueue.length;
c++){
for(var d=ig._loadQueue[c],f=!0,g=0;
g<d.requires.length;
g++){
var m=d.requires[g];
ig.modules[m]?ig.modules[m].loaded||(f=!1):
(f=!1,ig._loadScript(m,d.name))
}f&&d.body&&(ig._loadQueue.splice(c,1),d.loaded=!0,d.body(),b=!0,c--)
}if(b)ig._execModules();
else if(!ig.baked&&0==ig._waitForOnload&&0!=ig._loadQueue.length){
b=[];
for(c=0;
c<ig._loadQueue.length;
c++){
f=[];
m=ig._loadQueue[c].requires;
for(g=0;
g<m.length;
g++)d=ig.modules[m[g]],(!d||!d.loaded)&&f.push(m[g]);
b.push(ig._loadQueue[c].name+" (requires: "+f.join(", ")+")")
}throw"Unresolved (circular?) dependencies. Most likely there's a name/path mismatch for one of the listed modules:\n"+
b.join("\n");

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
ig.ua.pixelRatio=b.devicePixelRatio||1;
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
ig.ua.iOS=ig.ua.iPhone||ig.ua.iPad;
ig.ua.is_uiwebview=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i.test(navigator.userAgent);
ig.ua.is_safari_or_uiwebview=/(iPhone|iPod|iPad).*AppleWebKit/i.test(navigator.userAgent);
ig.ua.iOS=ig.ua.iPhone||ig.ua.iPad;
ig.ua.iOS6_tag=/OS 6_/i.test(navigator.userAgent);

ig.ua.iOS6=(ig.ua.iPhone||ig.ua.iPad)&&ig.ua.iOS6_tag;
ig.ua.windowsPhone=/Windows Phone/i.test(navigator.userAgent);
ig.ua.windowsMobile=/iemobile/i.test(navigator.userAgent);
ig.ua.windows8=ig.ua.windowsPhone||ig.ua.windowsMobile;
ig.ua.mobile=ig.ua.iOS||ig.ua.android||ig.ua.winPhone||/mobile/i.test(navigator.userAgent);
ig.ua.touchDevice="ontouchstart"in b||b.navigator.msMaxTouchPoints
},_initDOMReady:function(){
ig.modules["dom.ready"]?ig._execModules():(ig._boot(),ig.modules["dom.ready"]={
requires:[],
loaded:!1,body:null
},ig._waitForOnload++,"complete"===document.readyState?ig._DOMReady():(document.addEventListener("DOMContentLoaded",ig._DOMReady,!1),b.addEventListener("load",ig._DOMReady,!1)))
}
};
for(var c=["ms","moz","webkit","o"],d=0;
d<c.length&&!b.requestAnimationFrame;
d++)b.requestAnimationFrame=b[c[d]+"RequestAnimationFrame"];
if(b.requestAnimationFrame){
var f=1,g={

};
b.ig.setAnimation=function(c,d){
var m=f++;
g[m]=!0;
var l=function(){
g[m]&&(b.requestAnimationFrame(l,d),c())
};
b.requestAnimationFrame(l,
d);
return m
};
b.ig.clearAnimation=function(b){
delete g[b]
}
}else b.ig.setAnimation=function(c){
return b.setInterval(c,1E3/60)
},b.ig.clearAnimation=function(c){
b.clearInterval(c)
};
var m=!1,r=/xyz/.test(function(){
xyz
})?/\bparent\b/:/.*/;
b.ig.Class=function(){

};
var y=function(b){
var c=this.prototype,d={

},f;
for(f in b)"function"==typeof b[f]&&"function"==typeof c[f]&&r.test(b[f])?(d[f]=c[f],c[f]=function(b,c){
return function(){
var f=this.parent;
this.parent=d[b];
var g=c.apply(this,arguments);
this.parent=
f;
return g
}
}(f,b[f])):c[f]=b[f]
};
b.ig.Class.extend=function(c){
function d(){
if(!m){
if(this.staticInstantiate){
var b=this.staticInstantiate.apply(this,arguments);
if(b)return b
}for(var c in this)"object"==typeof this[c]&&(this[c]=ig.copy(this[c]));
this.init&&this.init.apply(this,arguments)
}return this
}var f=this.prototype;
m=!0;
var g=new this;
m=!1;
for(var n in c)g[n]="function"==typeof c[n]&&"function"==typeof f[n]&&r.test(c[n])?function(b,c){
return function(){
var d=this.parent;
this.parent=f[b];
var g=
c.apply(this,arguments);
this.parent=d;
return g
}
}(n,c[n]):c[n];
d.prototype=g;
d.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=y;
return d
}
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
var c=this.width*b,d=this.height*b,f=ig.$new("canvas");

f.width=this.width;
f.height=this.height;
f=f.getContext("2d");
f.drawImage(this.data,0,0,this.width,this.height,0,0,this.width,this.height);
var f=f.getImageData(0,0,this.width,this.height),g=ig.$new("canvas");
g.width=c;
g.height=d;
for(var m=g.getContext("2d"),r=m.getImageData(0,0,c,d),y=0;
y<d;
y++)for(var q=0;
q<c;
q++){
var v=4*(Math.floor(y/b)*this.width+Math.floor(q/b)),B=4*(y*c+q);
r.data[B]=f.data[v];
r.data[B+1]=f.data[v+1];
r.data[B+2]=f.data[v+2];
r.data[B+3]=f.data[v+3]
}m.putImageData(r,0,0);
this.data=
g
},draw:function(b,c,d,f,g,m){
if(this.loaded){
var r=ig.system.scale;
g=(g?g:this.width)*r;
m=(m?m:this.height)*r;
ig.system.context.drawImage(this.data,d?d*r:0,f?f*r:0,g,m,ig.system.getDrawPos(b),ig.system.getDrawPos(c),g,m);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,f,g,m,r){
g=g?g:f;
if(this.loaded&&!(f>this.width||g>this.height)){
var y=ig.system.scale,q=Math.floor(f*y),v=Math.floor(g*y),B=m?-1:1,l=r?-1:1;
if(m||r)ig.system.context.save(),ig.system.context.scale(B,l);
ig.system.context.drawImage(this.data,
Math.floor(d*f)%this.width*y,Math.floor(d*f/this.width)*g*y,q,v,ig.system.getDrawPos(b)*B-(m?q:0),ig.system.getDrawPos(c)*l-(r?v:0),q,v);
(m||r)&&ig.system.context.restore();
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
for(var g=this.height+this.lineSpacing,m=0;
m<b.length;
m++)this.draw(b[m],c,d+m*g,f)
}else{
if(f==ig.Font.ALIGN.RIGHT||f==ig.Font.ALIGN.CENTER)m=this._widthForLine(b),c-=f==ig.Font.ALIGN.CENTER?m/2:m;
1!==this.alpha&&(ig.system.context.globalAlpha=this.alpha);
for(m=0;
m<b.length;
m++)f=b.charCodeAt(m),
c+=this._drawChar(f-this.firstChar,c,d);
1!==this.alpha&&(ig.system.context.globalAlpha=1);
ig.Image.drawCount+=b.length
}
},_drawChar:function(b,c,d){
if(!this.loaded||0>b||b>=this.indices.length)return 0;
var f=ig.system.scale,g=this.widthMap[b]*f,m=(this.height-2)*f;
ig.system.context.drawImage(this.data,this.indices[b]*f,0,g,m,ig.system.getDrawPos(c),ig.system.getDrawPos(d),g,m);
return this.widthMap[b]+this.letterSpacing
},_loadMetrics:function(b){
this.height=b.height-1;
this.widthMap=[];
this.indices=
[];
var c=ig.$new("canvas");
c.width=b.width;
c.height=b.height;
c=c.getContext("2d");
c.drawImage(b,0,0);
for(var c=c.getImageData(0,b.height-1,b.width,1),d=0,f=0,g=0;
g<b.width;
g++){
var m=4*g+3;
0!=c.data[m]?f++:0==c.data[m]&&f&&(this.widthMap.push(f),this.indices.push(g-f),d++,f=0)
}this.widthMap.push(f);
this.indices.push(g-f)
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
for(var b=new Audio,c=0;
c<ig.Sound.use.length;
c++){
var d=ig.Sound.use[c];
if(b.canPlayType(d.mime)){
this.format=d;
break
}
}this.format||(ig.Sound.enabled=!1)
},load:function(b,c,d){
var f=ig.prefix+b.replace(/[^\.]+$/,this.format.ext)+ig.nocache;
if(this.clips[b]){
if(c&&this.clips[b].length<ig.Sound.channels)for(c=this.clips[b].length;
c<ig.Sound.channels;
c++){
var g=new Audio(f);
g.load();

this.clips[b].push(g)
}return this.clips[b][0]
}var m=new Audio(f);
d&&(m.addEventListener("canplaythrough",function y(c){
m.removeEventListener("canplaythrough",y,!1);
d(b,!0,c)
},!1),m.addEventListener("error",function(c){
d(b,!0,c)
},!1));
m.preload="auto";
m.load();
this.clips[b]=[m];
if(c)for(c=1;
c<ig.Sound.channels;
c++)g=new Audio(f),g.load(),this.clips[b].push(g);
return m
},get:function(b){
b=this.clips[b];
for(var c=0,d;
d=b[c++];
)if(d.paused||d.ended)return d.ended&&(d.currentTime=0),d;
b[0].pause();
b[0].currentTime=
0;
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
})):this.__defineGetter__&&
(this.__defineGetter__("volume",this.getVolume.bind(this)),this.__defineSetter__("volume",this.setVolume.bind(this)),this.__defineGetter__("loop",this.getLooping.bind(this)),this.__defineSetter__("loop",this.setLooping.bind(this)))
},add:function(b,c){
if(ig.Sound.enabled){
var d=ig.soundManager.load(b instanceof ig.Sound?b.path:b,!1);
d.loop=this._loop;
d.volume=this._volume;
d.addEventListener("ended",this._endedCallbackBound,!1);
this.tracks.push(d);
c&&(this.namedTracks[c]=d);
this.currentTrack||(this.currentTrack=
d)
}
},next:function(){
this.tracks.length&&(this.stop(),this.currentIndex=this.random?Math.floor(Math.random()*this.tracks.length):(this.currentIndex+1)%this.tracks.length,this.currentTrack=this.tracks[this.currentIndex],this.play())
},pause:function(){
this.currentTrack&&this.currentTrack.pause()
},stop:function(){
if(this.currentTrack){
this.currentTrack.pause();
try{
this.currentTrack.currentTime=0
}catch(b){
console.log(b)
}
}
},play:function(b){
if(b&&this.namedTracks[b])b=this.namedTracks[b],b!=this.currentTrack&&
(this.stop(),this.currentTrack=b);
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
ig.Sound.use=[ig.Sound.FORMAT.MP3,ig.Sound.FORMAT.OGG];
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
ig.Timer.time=0;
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
fps:30,width:320,height:240,realWidth:320,realHeight:240,scale:1,tick:0,animationId:0,newGameClass:null,running:!1,delegate:null,clock:null,canvas:null,context:null,init:function(b,c,d,f,g){
this.fps=c;
this.clock=new ig.Timer;
this.canvas=ig.$(b);
this.resize(d,f,g);
this.context=this.canvas.getContext("2d");
this.getDrawPos=ig.System.drawMode
},resize:function(b,c,d){
this.width=b;
this.height=
c;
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
return Math.round(b)*
this.scale
},SMOOTH:function(b){
return Math.round(b*this.scale)
},SUBPIXEL:function(b){
return b*this.scale
}
};
ig.System.drawMode=ig.System.DRAW.SMOOTH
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
for(var c=
ig.system.canvas,d=0,f=0;
null!=c;
)d+=c.offsetLeft,f+=c.offsetTop,c=c.offsetParent;
var c=b.pageX,g=b.pageY;
b.touches&&(c=b.touches[0].clientX,g=b.touches[0].clientY);
this.mouse.x=(c-d)/ig.system.scale;
this.mouse.y=(g-f)/ig.system.scale
},contextmenu:function(b){
this.bindings[ig.KEY.MOUSE2]&&(b.stopPropagation(),b.preventDefault())
},keydown:function(b){
if("text"!=b.target.type){
var c="keydown"==b.type?b.keyCode:2==b.button?ig.KEY.MOUSE2:ig.KEY.MOUSE1;
("touchstart"==b.type||"mousedown"==b.type)&&this.mousemove(b);

if(c=this.bindings[c])this.actions[c]=!0,this.locks[c]||(this.presses[c]=!0,this.locks[c]=!0),b.stopPropagation(),b.preventDefault()
}
},keyup:function(b){
if("text"!=b.target.type){
var c=this.bindings["keyup"==b.type?b.keyCode:2==b.button?ig.KEY.MOUSE2:ig.KEY.MOUSE1];
c&&(this.delayedKeyup[c]=!0,b.stopPropagation(),b.preventDefault())
}
},devicemotion:function(b){
this.accel=b.accelerationIncludingGravity
},bind:function(b,c){
0>b?this.initMouse():0<b&&this.initKeyboard();
this.bindings[b]=c
},bindTouch:function(b,
c){
var d=ig.$(b),f=this;
d.addEventListener("touchstart",function(b){
f.touchStart(b,c)
},!1);
d.addEventListener("touchend",function(b){
f.touchEnd(b,c)
},!1)
},unbind:function(b){
this.delayedKeyup[this.bindings[b]]=!0;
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
return this.delayedKeyup[b]
},clearPressed:function(){
for(var b in this.delayedKeyup)this.actions[b]=
!1,this.locks[b]=!1;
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
ig.main=function(b,c,d,f,g,m,r){
ig.system=new ig.System(b,d,f,g,m||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
(new (r||ig.Loader)(c,ig.resources)).load()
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
this.timer.reset();
this.loopCount=0;
this.tile=this.sequence[0];
return this
},gotoFrame:function(b){
this.timer.set(this.frameTime*-b);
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
},posMP:{
x:0,y:0
},posML:{
x:0,y:0
},enableReposition:!1,pos:{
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
min:(44).toRad(),
max:(136).toRad()
},init:function(b,c,d){
this.id=++ig.Entity._lastId;
this.pos.x=b;
this.pos.y=c;
ig.merge(this,d)
},addAnim:function(b,c,d,f){
if(!this.animSheet)throw"No animSheet to add the animation "+b+" to.";
c=new ig.Animation(this.animSheet,c,d,f);
this.anims[b]=c;
this.currentAnim||(this.currentAnim=c);
return c
},update:function(){
this.last.x=this.pos.x;
this.last.y=this.pos.y;
this.vel.y+=ig.game.gravity*ig.system.tick*this.gravityFactor;
this.vel.x=this.getNewVelocity(this.vel.x,this.accel.x,this.friction.x,
this.maxVel.x);
this.vel.y=this.getNewVelocity(this.vel.y,this.accel.y,this.friction.y,this.maxVel.y);
var b=ig.game.collisionMap.trace(this.pos.x,this.pos.y,this.vel.x*ig.system.tick,this.vel.y*ig.system.tick,this.size.x,this.size.y);
this.handleMovementTrace(b);
this.currentAnim&&this.currentAnim.update()
},getNewVelocity:function(b,c,d,f){
return c?(b+c*ig.system.tick).limit(-f,f):d?(c=d*ig.system.tick,0<b-c?b-c:0>b+c?b+c:0):b.limit(-f,f)
},handleMovementTrace:function(b){
this.standing=!1;
b.collision.y&&
(0<this.bounciness&&Math.abs(this.vel.y)>this.minBounceVelocity?this.vel.y*=-this.bounciness:(0<this.vel.y&&(this.standing=!0),this.vel.y=0));
b.collision.x&&(this.vel.x=0<this.bounciness&&Math.abs(this.vel.x)>this.minBounceVelocity?this.vel.x*-this.bounciness:0);
if(b.collision.slope){
var c=b.collision.slope;
if(0<this.bounciness){
var d=this.vel.x*c.nx+this.vel.y*c.ny;
this.vel.x=(this.vel.x-2*c.nx*d)*this.bounciness;
this.vel.y=(this.vel.y-2*c.ny*d)*this.bounciness
}else d=(this.vel.x*c.x+this.vel.y*
c.y)/(c.x*c.x+c.y*c.y),this.vel.x=c.x*d,this.vel.y=c.y*d,c=Math.atan2(c.x,c.y),c>this.slopeStanding.min&&c<this.slopeStanding.max&&(this.standing=!0)
}this.pos=b.pos
},reposition:function(){
ig.ua.mobile&&this.enableReposition&&(portraitMode?(this.pos.x=this.posMP.x,this.pos.y=this.posMP.y):(this.pos.x=this.posML.x,this.pos.y=this.posML.y))
},draw:function(){
this.currentAnim&&this.currentAnim.draw(this.pos.x-this.offset.x-ig.game._rscreen.x,this.pos.y-this.offset.y-ig.game._rscreen.y)
},kill:function(){
ig.game.removeEntity(this)
},
receiveDamage:function(b){
this.health-=b;
0>=this.health&&this.kill()
},touches:function(b){
return!(this.pos.x>=b.pos.x+b.size.x||this.pos.x+this.size.x<=b.pos.x||this.pos.y>=b.pos.y+b.size.y||this.pos.y+this.size.y<=b.pos.y)
},distanceTo:function(b){
var c=this.pos.x+this.size.x/2-(b.pos.x+b.size.x/2);
b=this.pos.y+this.size.y/2-(b.pos.y+b.size.y/2);
return Math.sqrt(c*c+b*b)
},angleTo:function(b){
return Math.atan2(b.pos.y+b.size.y/2-(this.pos.y+this.size.y/2),b.pos.x+b.size.x/2-(this.pos.x+this.size.x/
2))
},check:function(){

},collideWith:function(){

},ready:function(){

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
ig.Entity.solveCollision=function(b,c){
var d=null;
if(b.collides==ig.Entity.COLLIDES.LITE||c.collides==ig.Entity.COLLIDES.FIXED)d=
b;
else if(c.collides==ig.Entity.COLLIDES.LITE||b.collides==ig.Entity.COLLIDES.FIXED)d=c;
b.last.x+b.size.x>c.last.x&&b.last.x<c.last.x+c.size.x?(b.last.y<c.last.y?ig.Entity.seperateOnYAxis(b,c,d):ig.Entity.seperateOnYAxis(c,b,d),b.collideWith(c,"y"),c.collideWith(b,"y")):b.last.y+b.size.y>c.last.y&&b.last.y<c.last.y+c.size.y&&(b.last.x<c.last.x?ig.Entity.seperateOnXAxis(b,c,d):ig.Entity.seperateOnXAxis(c,b,d),b.collideWith(c,"x"),c.collideWith(b,"x"))
};
ig.Entity.seperateOnXAxis=function(b,c,d){
var f=
b.pos.x+b.size.x-c.pos.x;
d?(d.vel.x=-d.vel.x*d.bounciness+(b===d?c:b).vel.x,c=ig.game.collisionMap.trace(d.pos.x,d.pos.y,d==b?-f:f,0,d.size.x,d.size.y),d.pos.x=c.pos.x):(d=(b.vel.x-c.vel.x)/2,b.vel.x=-d,c.vel.x=d,d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,-f/2,0,b.size.x,b.size.y),b.pos.x=Math.floor(d.pos.x),b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,f/2,0,c.size.x,c.size.y),c.pos.x=Math.ceil(b.pos.x))
};
ig.Entity.seperateOnYAxis=function(b,c,d){
var f=b.pos.y+b.size.y-c.pos.y;
if(d){
c=b===d?c:b;

d.vel.y=-d.vel.y*d.bounciness+c.vel.y;
var g=0;
d==b&&Math.abs(d.vel.y-c.vel.y)<d.minBounceVelocity&&(d.standing=!0,g=c.vel.x*ig.system.tick);
b=ig.game.collisionMap.trace(d.pos.x,d.pos.y,g,d==b?-f:f,d.size.x,d.size.y);
d.pos.y=b.pos.y;
d.pos.x=b.pos.x
}else ig.game.gravity&&(c.standing||0<b.vel.y)?(d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,0,-(b.pos.y+b.size.y-c.pos.y),b.size.x,b.size.y),b.pos.y=d.pos.y,0<b.bounciness&&b.vel.y>b.minBounceVelocity?b.vel.y*=-b.bounciness:(b.standing=!0,b.vel.y=0)):(d=
(b.vel.y-c.vel.y)/2,b.vel.y=-d,c.vel.y=d,g=c.vel.x*ig.system.tick,d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,g,-f/2,b.size.x,b.size.y),b.pos.y=d.pos.y,b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,0,f/2,c.size.x,c.size.y),c.pos.y=b.pos.y)
}
});
ig.baked=!0;

ig.module("impact.map").defines(function(){
ig.Map=ig.Class.extend({
tilesize:8,width:1,height:1,data:[[]],name:null,init:function(b,c){
this.tilesize=b;
this.data=c;
this.height=c.length;
this.width=c[0].length
},getTile:function(b,c){
var d=Math.floor(b/this.tilesize),f=Math.floor(c/this.tilesize);
return 0<=d&&d<this.width&&0<=f&&f<this.height?this.data[f][d]:0
},setTile:function(b,c,d){
b=Math.floor(b/this.tilesize);
c=Math.floor(c/this.tilesize);
0<=b&&b<this.width&&0<=c&&c<this.height&&(this.data[c][b]=
d)
}
})
});
ig.baked=!0;

ig.module("impact.collision-map").requires("impact.map").defines(function(){
ig.CollisionMap=ig.Map.extend({
lastSlope:1,tiledef:null,init:function(b,c,g){
this.parent(b,c);
this.tiledef=g||ig.CollisionMap.defaultTileDef;
for(var m in this.tiledef)m|0>this.lastSlope&&(this.lastSlope=m|0)
},trace:function(b,c,g,m,r,y){
var q={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},v=Math.ceil(Math.max(Math.abs(g),Math.abs(m))/this.tilesize);
if(1<v)for(var B=g/v,l=m/v,n=0;
n<v&&(B||l)&&!(this._traceStep(q,
b,c,B,l,r,y,g,m,n),b=q.pos.x,c=q.pos.y,q.collision.x&&(g=B=0),q.collision.y&&(m=l=0),q.collision.slope);
n++);
else this._traceStep(q,b,c,g,m,r,y,g,m,0);
return q
},_traceStep:function(b,c,g,m,r,y,q,v,B,l){
b.pos.x+=m;
b.pos.y+=r;
var n=0;
if(m){
var t=0<m?y:0,x=0>m?this.tilesize:0,n=Math.max(Math.floor(g/this.tilesize),0),N=Math.min(Math.ceil((g+q)/this.tilesize),this.height);
m=Math.floor((b.pos.x+t)/this.tilesize);
var G=Math.floor((c+t)/this.tilesize);
if(0<l||m==G||0>G||G>=this.width)G=-1;
if(0<=m&&m<this.width)for(var E=
n;
E<N&&!(-1!=G&&(n=this.data[E][G],1<n&&n<=this.lastSlope&&this._checkTileDef(b,n,c,g,v,B,y,q,G,E)));
E++)if(n=this.data[E][m],1==n||n>this.lastSlope||1<n&&this._checkTileDef(b,n,c,g,v,B,y,q,m,E)){
if(1<n&&n<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=n;
c=b.pos.x=m*this.tilesize-t+x;
v=0;
break
}
}if(r){
t=0<r?q:0;
r=0>r?this.tilesize:0;
n=Math.max(Math.floor(b.pos.x/this.tilesize),0);
x=Math.min(Math.ceil((b.pos.x+y)/this.tilesize),this.width);
E=Math.floor((b.pos.y+t)/this.tilesize);

N=Math.floor((g+t)/this.tilesize);
if(0<l||E==N||0>N||N>=this.height)N=-1;
if(0<=E&&E<this.height)for(m=n;
m<x&&!(-1!=N&&(n=this.data[N][m],1<n&&n<=this.lastSlope&&this._checkTileDef(b,n,c,g,v,B,y,q,m,N)));
m++)if(n=this.data[E][m],1==n||n>this.lastSlope||1<n&&this._checkTileDef(b,n,c,g,v,B,y,q,m,E)){
if(1<n&&n<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=n;
b.pos.y=E*this.tilesize-t+r;
break
}
}
},_checkTileDef:function(b,c,g,m,r,y,q,v,B,l){
var n=this.tiledef[c];
if(!n)return!1;
c=(n[2]-
n[0])*this.tilesize;
var t=(n[3]-n[1])*this.tilesize,x=n[4];
q=g+r+(0>t?q:0)-(B+n[0])*this.tilesize;
v=m+y+(0<c?v:0)-(l+n[1])*this.tilesize;
if(0<c*v-t*q){
if(0>r*-t+y*c)return x;
B=Math.sqrt(c*c+t*t);
l=t/B;
B=-c/B;
var N=q*l+v*B,n=l*N,N=B*N;
if(n*n+N*N>=r*r+y*y)return x||0.5>c*(v-y)-t*(q-r);
b.pos.x=g+r-n;
b.pos.y=m+y-N;
b.collision.slope={
x:c,y:t,nx:l,ny:B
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
trace:function(b,c,g,m){
return{
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b+g,y:c+m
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
var b=this.width*this.tilesize*ig.system.scale,c=this.height*this.tilesize*ig.system.scale,d=Math.ceil(b/this.chunkSize),f=Math.ceil(c/this.chunkSize);
this.preRenderedChunks=[];
for(var g=0;
g<f;
g++){
this.preRenderedChunks[g]=[];
for(var m=0;
m<d;
m++)this.preRenderedChunks[g][m]=this.preRenderChunk(m,g,m==d-1?b-m*this.chunkSize:this.chunkSize,g==f-1?c-g*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,
c,d,f){
var g=d/this.tilesize/ig.system.scale+1,m=f/this.tilesize/ig.system.scale+1,r=b*this.chunkSize/ig.system.scale%this.tilesize,y=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var q=ig.$new("canvas");
q.width=d;
q.height=f;
d=ig.system.context;
ig.system.context=q.getContext("2d");
for(f=0;
f<g;
f++)for(var v=0;
v<m;
v++)if(f+b<this.width&&v+c<this.height){
var B=this.data[v+c][f+b];

B&&this.tiles.drawTile(f*this.tilesize-r,v*this.tilesize-y,B-1,this.tilesize)
}ig.system.context=d;
return q
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
this.repeat&&(b%=this.width*this.tilesize*ig.system.scale,c%=this.height*this.tilesize*ig.system.scale);
var d=Math.max(Math.floor(b/
this.chunkSize),0),f=Math.max(Math.floor(c/this.chunkSize),0),g=Math.ceil((b+ig.system.realWidth)/this.chunkSize),m=Math.ceil((c+ig.system.realHeight)/this.chunkSize),r=this.preRenderedChunks[0].length,y=this.preRenderedChunks.length;
this.repeat||(g=Math.min(g,r),m=Math.min(m,y));
for(var q=0;
f<m;
f++){
for(var v=0,B=d;
B<g;
B++){
var l=this.preRenderedChunks[f%y][B%r],n=-b+B*this.chunkSize-v,t=-c+f*this.chunkSize-q;
ig.system.context.drawImage(l,n,t);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle=
"#f0f",ig.system.context.strokeRect(n,t,this.chunkSize,this.chunkSize));
this.repeat&&l.width<this.chunkSize&&n+l.width<ig.system.realWidth&&(v=this.chunkSize-l.width,g++)
}this.repeat&&l.height<this.chunkSize&&t+l.height<ig.system.realHeight&&(q=this.chunkSize-l.height,m++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),f=(this.scroll.y/this.tilesize).toInt(),g=this.scroll.x%this.tilesize,m=this.scroll.y%this.tilesize,r=-g-this.tilesize,g=ig.system.width+this.tilesize-
g,y=ig.system.height+this.tilesize-m,q=-1,m=-m-this.tilesize;
m<y;
q++,m+=this.tilesize){
var v=q+f;
if(v>=this.height||0>v){
if(!this.repeat)continue;
v=0<v?v%this.height:(v+1)%this.height+this.height-1
}for(var B=-1,l=r;
l<g;
B++,l+=this.tilesize){
b=B+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=0<b?b%this.width:(b+1)%this.width+this.width-1
}if(b=this.data[v][b])(c=this.anims[b-1])?c.draw(l,m):this.tiles.drawTile(l,m,b-1,this.tilesize)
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
},loadLevelWithoutEntities:function(b){
this.screen={
x:0,y:0
};
this.collisionMap=ig.CollisionMap.staticNoCollision;
this.backgroundMaps=[];
for(var c=0;
c<b.layer.length;
c++){
var d=b.layer[c];
if("collision"==d.name)this.collisionMap=new ig.CollisionMap(d.tilesize,d.data);
else{
var f=new ig.BackgroundMap(d.tilesize,d.data,d.tilesetName);
f.anims=this.backgroundAnims[d.tilesetName]||{

};
f.repeat=d.repeat;
f.distance=d.distance;
f.foreground=!!d.foreground;
f.preRender=!!d.preRender;
f.name=
d.name;
this.backgroundMaps.push(f)
}
}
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

f.anims=this.backgroundAnims[d.tilesetName]||{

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
},
getEntitiesByType:function(b){
b="string"===typeof b?ig.global[b]:b;
for(var c=[],d=0;
d<this.entities.length;
d++){
var f=this.entities[d];
f instanceof b&&!f._killed&&c.push(f)
}return c
},spawnEntity:function(b,c,d,f){
var g="string"===typeof b?ig.global[b]:b;
if(!g)throw"Can't spawn entity of type "+b;
b=new g(c,d,f||{

});
this.entities.push(b);
b.name&&(this.namedEntities[b.name]=b);
return b
},sortEntities:function(){
this.entities.sort(this.sortBy)
},sortEntitiesDeferred:function(){
this._doSortEntities=!0
},
removeEntity:function(b){
b.name&&delete this.namedEntities[b.name];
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
if(this._doSortEntities||this.autoSort)this.sortEntities(),this._doSortEntities=!1;
this.updateEntities();
this.checkEntities();
for(var b=0;
b<this._deferredKill.length;
b++)this.entities.erase(this._deferredKill[b]);

this._deferredKill=[];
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
var c=this.backgroundMaps[b];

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

},g=Math.floor(d.pos.y/this.cellSize),m=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,r=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,y=Math.floor(d.pos.x/this.cellSize);
y<m;
y++)for(var q=g;
q<r;
q++)if(b[y])if(b[y][q]){
for(var v=b[y][q],B=0;
B<v.length;
B++)d.touches(v[B])&&!f[v[B].id]&&(f[v[B].id]=!0,ig.Entity.checkPair(d,v[B]));
v.push(d)
}else b[y][q]=[d];
else b[y]={

},b[y][q]=[d]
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

ig.module("impact.debug.menu").requires("dom.ready","impact.system").defines(function(){
ig.System.inject({
run:function(){
ig.debug.beforeRun();
this.parent();
ig.debug.afterRun()
},setGameNow:function(b){
this.parent(b);
ig.debug.ready()
}
});
ig.Debug=ig.Class.extend({
options:{

},panels:{

},numbers:{

},container:null,panelMenu:null,activePanel:null,debugTime:0,debugTickAvg:0.016,debugRealTime:Date.now(),init:function(){
this.container=ig.$new("div");
this.container.className="ig_debug";
ig.$("body")[0].appendChild(this.container);

this.panelMenu=ig.$new("div");
this.panelMenu.innerHTML='<div class="ig_debug_head">Impact.Debug:</div>';
this.panelMenu.className="ig_debug_panel_menu";
this.container.appendChild(this.panelMenu);
this.numberContainer=ig.$new("div");
this.numberContainer.className="ig_debug_stats";
this.panelMenu.appendChild(this.numberContainer);
window.console&&window.console.log&&window.console.assert&&(ig.log=console.log.bind?console.log.bind(console):console.log,ig.assert=console.assert.bind?console.assert.bind(console):
console.assert);
ig.show=this.showNumber.bind(this)
},addNumber:function(b){
var c=ig.$new("span");
this.numberContainer.appendChild(c);
this.numberContainer.appendChild(document.createTextNode(b));
this.numbers[b]=c
},showNumber:function(b,c,d){
this.numbers[b]||this.addNumber(b,d);
this.numbers[b].textContent=c
},addPanel:function(b){
var c=new b.type(b.name,b.label);
if(b.options)for(var d=0;
d<b.options.length;
d++){
var f=b.options[d];
c.addOption(new ig.DebugOption(f.name,f.object,f.property))
}this.panels[c.name]=
c;
c.container.style.display="none";
this.container.appendChild(c.container);
b=ig.$new("div");
b.className="ig_debug_menu_item";
b.textContent=c.label;
b.addEventListener("click",function(){
this.togglePanel(c)
}.bind(this),!1);
c.menuItem=b;
f=!1;
for(d=1;
d<this.panelMenu.childNodes.length;
d++){
var g=this.panelMenu.childNodes[d];
if(g.textContent>c.label){
this.panelMenu.insertBefore(b,g);
f=!0;
break
}
}f||this.panelMenu.appendChild(b)
},showPanel:function(b){
this.togglePanel(this.panels[b])
},togglePanel:function(b){
b!=
this.activePanel&&this.activePanel&&(this.activePanel.toggle(!1),this.activePanel.menuItem.className="ig_debug_menu_item",this.activePanel=null);
var c="block"!=b.container.style.display;
b.toggle(c);
b.menuItem.className="ig_debug_menu_item"+(c?" active":"");
c&&(this.activePanel=b)
},ready:function(){
for(var b in this.panels)this.panels[b].ready()
},beforeRun:function(){
var b=Date.now();
this.debugTickAvg=0.8*this.debugTickAvg+0.2*(b-this.debugRealTime);
this.debugRealTime=b;
this.activePanel&&this.activePanel.beforeRun()
},
afterRun:function(){
var b=Date.now()-this.debugRealTime;
this.debugTime=0.8*this.debugTime+0.2*b;
this.activePanel&&this.activePanel.afterRun();
this.showNumber("ms",this.debugTime.toFixed(2));
this.showNumber("fps",Math.round(1E3/this.debugTickAvg));
this.showNumber("draws",ig.Image.drawCount);
ig.game&&ig.game.entities&&this.showNumber("entities",ig.game.entities.length);
ig.Image.drawCount=0
}
});
ig.DebugPanel=ig.Class.extend({
active:!1,container:null,options:[],panels:[],label:"",name:"",init:function(b,
c){
this.name=b;
this.label=c;
this.container=ig.$new("div");
this.container.className="ig_debug_panel "+this.name
},toggle:function(b){
this.active=b;
this.container.style.display=b?"block":"none"
},addPanel:function(b){
this.panels.push(b);
this.container.appendChild(b.container)
},addOption:function(b){
this.options.push(b);
this.container.appendChild(b.container)
},ready:function(){

},beforeRun:function(){

},afterRun:function(){

}
});
ig.DebugOption=ig.Class.extend({
name:"",labelName:"",className:"ig_debug_option",
label:null,mark:null,container:null,active:!1,colors:{
enabled:"#fff",disabled:"#444"
},init:function(b,c,d){
this.name=b;
this.object=c;
this.property=d;
this.active=this.object[this.property];
this.container=ig.$new("div");
this.container.className="ig_debug_option";
this.label=ig.$new("span");
this.label.className="ig_debug_label";
this.label.textContent=this.name;
this.mark=ig.$new("span");
this.mark.className="ig_debug_label_mark";
this.container.appendChild(this.mark);
this.container.appendChild(this.label);

this.container.addEventListener("click",this.click.bind(this),!1);
this.setLabel()
},setLabel:function(){
this.mark.style.backgroundColor=this.active?this.colors.enabled:this.colors.disabled
},click:function(b){
this.active=!this.active;
this.object[this.property]=this.active;
this.setLabel();
b.stopPropagation();
b.preventDefault();
return!1
}
});
ig.debug=new ig.Debug
});
ig.baked=!0;

ig.module("impact.debug.entities-panel").requires("impact.debug.menu","impact.entity").defines(function(){
ig.Entity.inject({
colors:{
names:"#fff",velocities:"#0f0",boxes:"#f00"
},draw:function(){
this.parent();
ig.Entity._debugShowBoxes&&(ig.system.context.strokeStyle=this.colors.boxes,ig.system.context.lineWidth=1,ig.system.context.strokeRect(ig.system.getDrawPos(this.pos.x.round()-ig.game.screen.x)-0.5,ig.system.getDrawPos(this.pos.y.round()-ig.game.screen.y)-0.5,this.size.x*ig.system.scale,this.size.y*
ig.system.scale));
if(ig.Entity._debugShowVelocities){
var b=this.pos.x+this.size.x/2,c=this.pos.y+this.size.y/2;
this._debugDrawLine(this.colors.velocities,b,c,b+this.vel.x,c+this.vel.y)
}if(ig.Entity._debugShowNames&&(this.name&&(ig.system.context.fillStyle=this.colors.names,ig.system.context.fillText(this.name,ig.system.getDrawPos(this.pos.x-ig.game.screen.x),ig.system.getDrawPos(this.pos.y-ig.game.screen.y))),"object"==typeof this.target))for(var d in this.target)(b=ig.game.getEntityByName(this.target[d]))&&
this._debugDrawLine(this.colors.names,this.pos.x+this.size.x/2,this.pos.y+this.size.y/2,b.pos.x+b.size.x/2,b.pos.y+b.size.y/2)
},_debugDrawLine:function(b,c,d,f,g){
ig.system.context.strokeStyle=b;
ig.system.context.lineWidth=1;
ig.system.context.beginPath();
ig.system.context.moveTo(ig.system.getDrawPos(c-ig.game.screen.x),ig.system.getDrawPos(d-ig.game.screen.y));
ig.system.context.lineTo(ig.system.getDrawPos(f-ig.game.screen.x),ig.system.getDrawPos(g-ig.game.screen.y));
ig.system.context.stroke();
ig.system.context.closePath()
}
});

ig.Entity._debugEnableChecks=!0;
ig.Entity._debugShowBoxes=!1;
ig.Entity._debugShowVelocities=!1;
ig.Entity._debugShowNames=!1;
ig.Entity.oldCheckPair=ig.Entity.checkPair;
ig.Entity.checkPair=function(b,c){
ig.Entity._debugEnableChecks&&ig.Entity.oldCheckPair(b,c)
};
ig.debug.addPanel({
type:ig.DebugPanel,name:"entities",label:"Entities",options:[{
name:"Checks & Collisions",object:ig.Entity,property:"_debugEnableChecks"
},{
name:"Show Collision Boxes",object:ig.Entity,property:"_debugShowBoxes"
},{
name:"Show Velocities",
object:ig.Entity,property:"_debugShowVelocities"
},{
name:"Show Names & Targets",object:ig.Entity,property:"_debugShowNames"
}]
})
});
ig.baked=!0;

ig.module("impact.debug.maps-panel").requires("impact.debug.menu","impact.game","impact.background-map").defines(function(){
ig.Game.inject({
loadLevel:function(b){
this.parent(b);
ig.debug.panels.maps.load(this)
}
});
ig.DebugMapsPanel=ig.DebugPanel.extend({
maps:[],mapScreens:[],init:function(b,c){
this.parent(b,c);
this.load()
},load:function(b){
this.options=[];
this.panels=[];
if(!b||!b.backgroundMaps.length)this.container.innerHTML="<em>No Maps Loaded</em>";
else{
this.maps=b.backgroundMaps;
this.mapScreens=
[];
this.container.innerHTML="";
for(b=0;
b<this.maps.length;
b++){
var c=this.maps[b],d=new ig.DebugPanel(b,"Layer "+b),f=new ig.$new("strong");
f.textContent=b+": "+c.tiles.path;
d.container.appendChild(f);
d.addOption(new ig.DebugOption("Enabled",c,"enabled"));
d.addOption(new ig.DebugOption("Pre Rendered",c,"preRender"));
d.addOption(new ig.DebugOption("Show Chunks",c,"debugChunks"));
this.generateMiniMap(d,c,b);
this.addPanel(d)
}
}
},generateMiniMap:function(b,c,d){
var f=ig.system.scale,g=ig.$new("canvas"),
m=g.getContext("2d"),r=c.tiles.width*f,y=c.tiles.height*f,q=r/c.tilesize;
m.drawImage(c.tiles.data,0,0,r,y,0,0,q,y/c.tilesize);
m=ig.$new("canvas");
m.width=c.width*f;
m.height=c.height*f;
var v=m.getContext("2d");
ig.game.clearColor&&(v.fillStyle=ig.game.clearColor,v.fillRect(0,0,r,y));
for(y=r=0;
y<c.width;
y++)for(var B=0;
B<c.height;
B++)(r=c.data[B][y])&&v.drawImage(g,Math.floor((r-1)*f%q),Math.floor((r-1)*f/q)*f,f,f,y*f,B*f,f,f);
g=ig.$new("div");
g.className="ig_debug_map_container";
g.style.width=c.width*
f+"px";
g.style.height=c.height*f+"px";
q=ig.$new("div");
q.className="ig_debug_map_screen";
q.style.width=ig.system.width/c.tilesize*f-2+"px";
q.style.height=ig.system.height/c.tilesize*f-2+"px";
this.mapScreens[d]=q;
g.appendChild(m);
g.appendChild(q);
b.container.appendChild(g)
},afterRun:function(){
for(var b=ig.system.scale,c=0;
c<this.maps.length;
c++){
var d=this.maps[c],f=this.mapScreens[c];
if(d&&f){
var g=d.scroll.x/d.tilesize,m=d.scroll.y/d.tilesize;
d.repeat&&(g%=d.width,m%=d.height);
f.style.left=g*b+
"px";
f.style.top=m*b+"px"
}
}
}
});
ig.debug.addPanel({
type:ig.DebugMapsPanel,name:"maps",label:"Background Maps"
})
});
ig.baked=!0;

ig.module("impact.debug.graph-panel").requires("impact.debug.menu","impact.system","impact.game","impact.image").defines(function(){
ig.Game.inject({
draw:function(){
ig.graph.beginClock("draw");
this.parent();
ig.graph.endClock("draw")
},update:function(){
ig.graph.beginClock("update");
this.parent();
ig.graph.endClock("update")
},checkEntities:function(){
ig.graph.beginClock("checks");
this.parent();
ig.graph.endClock("checks")
}
});
ig.DebugGraphPanel=ig.DebugPanel.extend({
clocks:{

},marks:[],textY:0,height:128,
ms:64,timeBeforeRun:0,init:function(b,c){
this.parent(b,c);
this.mark16ms=(this.height-16*(this.height/this.ms)).round();
this.mark33ms=(this.height-33*(this.height/this.ms)).round();
this.msHeight=this.height/this.ms;
this.graph=ig.$new("canvas");
this.graph.width=window.innerWidth;
this.graph.height=this.height;
this.container.appendChild(this.graph);
this.ctx=this.graph.getContext("2d");
this.ctx.fillStyle="#444";
this.ctx.fillRect(0,this.mark16ms,this.graph.width,1);
this.ctx.fillRect(0,this.mark33ms,this.graph.width,
1);
this.addGraphMark("16ms",this.mark16ms);
this.addGraphMark("33ms",this.mark33ms);
this.addClock("draw","Draw","#13baff");
this.addClock("update","Entity Update","#bb0fff");
this.addClock("checks","Entity Checks & Collisions","#a2e908");
this.addClock("lag","System Lag","#f26900");
ig.mark=this.mark.bind(this);
ig.graph=this
},addGraphMark:function(b,c){
var d=ig.$new("span");
d.className="ig_debug_graph_mark";
d.textContent=b;
d.style.top=c.round()+"px";
this.container.appendChild(d)
},addClock:function(b,c,
d){
var f=ig.$new("span");
f.className="ig_debug_legend_color";
f.style.backgroundColor=d;
var g=ig.$new("span");
g.className="ig_debug_legend_number";
g.appendChild(document.createTextNode("0"));
var m=ig.$new("span");
m.className="ig_debug_legend";
m.appendChild(f);
m.appendChild(document.createTextNode(c+" ("));
m.appendChild(g);
m.appendChild(document.createTextNode("ms)"));
this.container.appendChild(m);
this.clocks[b]={
description:c,color:d,current:0,start:Date.now(),avg:0,html:g
}
},beginClock:function(b,
c){
this.clocks[b].start=Date.now()+(c||0)
},endClock:function(b){
b=this.clocks[b];
b.current=Math.round(Date.now()-b.start);
b.avg=0.8*b.avg+0.2*b.current
},mark:function(b,c){
this.active&&this.marks.push({
msg:b,color:c||"#fff"
})
},beforeRun:function(){
this.endClock("lag");
this.timeBeforeRun=Date.now()
},afterRun:function(){
var b=Date.now()-this.timeBeforeRun;
this.beginClock("lag",Math.max(1E3/ig.system.fps-b,0));
var b=this.graph.width-1,c=this.height;
this.ctx.drawImage(this.graph,-1,0);
this.ctx.fillStyle=
"#000";
this.ctx.fillRect(b,0,1,this.height);
this.ctx.fillStyle="#444";
this.ctx.fillRect(b,this.mark16ms,1,1);
this.ctx.fillStyle="#444";
this.ctx.fillRect(b,this.mark33ms,1,1);
for(var d in this.clocks){
var f=this.clocks[d];
f.html.textContent=f.avg.toFixed(2);
if(f.color&&0<f.current){
this.ctx.fillStyle=f.color;
var g=f.current*this.msHeight,c=c-g;
this.ctx.fillRect(b,c,1,g);
f.current=0
}
}this.ctx.textAlign="right";
this.ctx.textBaseline="top";
this.ctx.globalAlpha=0.5;
for(d=0;
d<this.marks.length;
d++)c=this.marks[d],
this.ctx.fillStyle=c.color,this.ctx.fillRect(b,0,1,this.height),c.msg&&(this.ctx.fillText(c.msg,b-1,this.textY),this.textY=(this.textY+8)%32);
this.ctx.globalAlpha=1;
this.marks=[]
}
});
ig.debug.addPanel({
type:ig.DebugGraphPanel,name:"graph",label:"Performance"
})
});
ig.baked=!0;
ig.module("impact.debug.debug").requires("impact.debug.entities-panel","impact.debug.maps-panel","impact.debug.graph-panel").defines(function(){

});
ig.baked=!0;

ig.module("plugins.splash-loader").requires("impact.loader","impact.animation").defines(function(){
ig.SplashLoader=ig.Loader.extend({
splashDesktop:new ig.Image(_IMAGESPRITES.dragonsplash.path),loadImage:new ig.Image(_IMAGESPRITES.dragonload.path),loadImageFinish:new ig.Image(_IMAGESPRITES.dragonloadfinish.path),init:function(b,c){
this.parent(b,c);
ig.ua.mobile&&_SETTINGS.Ad.Mobile.Preroll.Enabled&&MobileAdInGamePreroll.Initialize()
},end:function(){
this.parent();
var b=0<=document.URL.indexOf("localhost")?
500:3E3;
window.setTimeout("ig.system.setGame(MyGame)",b)
},setupCustomAnimation:function(){
this.customAnim=new ig.Animation(this.customAnim,0.05,[0,1,2,3,4,5]);
this.customAnim.currentFrame=0;
ig.loadingScreen=this;
ig.loadingScreen.animationTimer=window.setInterval("ig.loadingScreen.animate()",100)
},animate:function(){
this.customAnim.currentFrame<this.customAnim.sequence.length?this.customAnim.currentFrame++:this.customAnim.currentFrame=0;
this.customAnim.gotoFrame(this.customAnim.currentFrame)
},draw:function(){
this._drawStatus+=
(this.status-this._drawStatus)/5;
var b=ig.system.context;
b.fillStyle="rgba(255,255,255,255)";
b.font="24px luckyguy";
b.fillText("Test",10,10);
b.clearRect(0,0,ig.system.width,ig.system.height);
var c,d;
c=_IMAGESPRITES.dragonload.position.x;
d=_IMAGESPRITES.dragonload.position.y;
this.splashDesktop.draw(0,0);
b.drawImage(this.loadImage.data,c,d,_IMAGESPRITES.dragonload.size.x,_IMAGESPRITES.dragonload.size.y);
var f=this._drawStatus*_IMAGESPRITES.dragonloadfinish.size.x;
0.95<this._drawStatus&&(f=_IMAGESPRITES.dragonloadfinish.size.x);

0>=f?f=1:f>=_IMAGESPRITES.dragonloadfinish.size.x&&(f=_IMAGESPRITES.dragonloadfinish.size.x);
b.drawImage(this.loadImageFinish.data,0,0,f,_IMAGESPRITES.dragonloadfinish.size.y,c,d,f,_IMAGESPRITES.dragonloadfinish.size.y)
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
var g={

},m={

},r={

},y=0,q=!1,v=!1,B=!1;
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
B=b
};
this.initEnd=function(b,c,d){
if("object"!==typeof c[b])d[b]=c[b];
else for(subprop in c[b])d[b]||(d[b]={

}),this.initEnd(subprop,c[b],d[b])
};
this.initStart=function(b,c,d,f){
if("object"!==typeof d[b])"undefined"!==typeof c[b]&&(f[b]=d[b]);
else for(subprop in d[b])f[b]||(f[b]={

}),"undefined"!==typeof c[b]&&this.initStart(subprop,
c[b],d[b],f[b])
};
this.start=function(){
this.paused=this.complete=!1;
this.loopNum=this.loopCount;
y=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
v=!0;
q=new ig.Timer;
for(var d in c)this.initEnd(d,c,m);
for(d in m)this.initStart(d,m,b,g),this.initDelta(d,r,b,m)
};
this.initDelta=function(b,c,d,f){
if("object"!==typeof f[b])c[b]=f[b]-d[b];
else for(subprop in f[b])c[b]||(c[b]={

}),this.initDelta(subprop,c[b],d[b],f[b])
};
this.propUpdate=function(b,c,d,f,g){
if("object"!==typeof d[b])c[b]="undefined"!=typeof d[b]?
d[b]+f[b]*g:c[b];
else for(subprop in d[b])this.propUpdate(subprop,c[b],d[b],f[b],g)
};
this.propSet=function(b,c,d){
if("object"!==typeof c[b])d[b]=c[b];
else for(subprop in c[b])d[b]||(d[b]={

}),this.propSet(subprop,c[b],d[b])
};
this.update=function(){
if(!v)return!1;
if(this.delay){
if(q.delta()<this.delay)return;
this.delay=0;
q.reset()
}if(this.paused||this.complete)return!1;
var c=(q.delta()+y)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in r)this.propUpdate(property,b,g,r,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
B&&B.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in g)this.propSet(property,g,b);
y=0;
q.reset();
-1!=this.loopNum&&this.loopNum--
}else if(this.loop==ig.Tween.Loop.Reverse){
c={

};
d={

};
ig.merge(c,m);
ig.merge(d,g);
ig.merge(g,c);
ig.merge(m,d);
for(property in m)this.initDelta(property,r,b,m);
y=0;
q.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
y+=q.delta()
};
this.resume=function(){
this.paused=
!1;
q.reset()
};
this.stop=function(b){
b&&(this.loop=this.complete=this.paused=!1,y+=d,this.update());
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
ig.module("plugins.jukebox").defines(function(){
ig.Jukebox=ig.Class.extend({
init:function(){
this.player=new jukebox.Player({
resources:["media/audio/bgmMobile.mp3","media/audio/bgmMobile.ogg"],autoplay:"music",spritemap:{
music:{
start:0,end:14,loop:!0
}
}
})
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
for(key in dynamicClickableEntityDivs)ig.game.hideOverlay([key]);
this.currentLevel=b;
this.game.loadLevel(this.levels[b]);
return!0
},loadLevelWithoutEntities:function(b){
this.currentLevel=b;
this.game.loadLevelWithoutEntities(this.levels[b]);
return!0
},append:function(b){
newLevels=[];
return"object"===
typeof b?(b.constructor===[].constructor?newLevels=b:newLevels[0]=b,this.levels=this.levels.concat(newLevels),!0):!1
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
},lastLevel:function(){
return this.loadLevel(this.levels.length-
1)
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
d==QUOTA_EXCEEDED_ERR&&console.log("localStorage quota exceeded")
}
},setHighest:function(b,c){
c>this.getFloat(b)&&this.set(b,c)
},remove:function(b){
if(!this.isCapable())return null;
window.localStorage.removeItem(b)
},
clear:function(){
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
var d=this.size.x,f=this.size.y;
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
this.pos.y+=(f-this.size.y)/2
}
})
});
this.START_BRANDING_SPLASH;
ig.baked=!0;

ig.module("plugins.branding.splash").requires("impact.impact","impact.entity").defines(function(){
ig.BrandingSplash=ig.Class.extend({
init:function(){
ig.game.spawnEntity(EntityBranding,0,0)
}
});
EntityBranding=ig.Entity.extend({
gravityFactor:0,size:{
x:32,y:32
},splash_320x480:new ig.AnimationSheet("branding/splash_320x480.png",320,200),splash_480x640:new ig.AnimationSheet("branding/splash_480x640.png",480,240),init:function(b,c,d){
this.parent(b,c,d);
320>=ig.system.width?(this.size.x=320,this.size.y=200,
this.anims.idle=new ig.Animation(this.splash_320x480,0,[0],!0)):(this.size.x=480,this.size.y=240,this.anims.idle=new ig.Animation(this.splash_480x640,0,[0],!0));
this.pos.x=(ig.system.width-this.size.x)/2;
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
},
createClickableLayer:function(){
console.log("Build clickable layer");
this.checkClickableLayer("branding-splash",_SETTINGS.Branding.Logo.Link,!0)
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==b)return!0;
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,
c,d,f){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var m=window.innerHeight/mobileHeight,r=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*r);
$("#"+g.id).css("top",this.pos.y*m);
$("#"+g.id).css("width",this.size.x*r);
$("#"+g.id).css("height",this.size.y*m)
}else m=w/2-destW/2,r=h/2-destH/2,console.log(m,r),$("#"+g.id).css("left",m+this.pos.x*multiplier),$("#"+g.id).css("top",r+this.pos.y*
multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
f?$("#"+g.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+g.id).html("<a href='"+c+"'><img style='width:100%;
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
this.parent()
}
})
});
this.END_BRANDING_SPLASH;
ig.baked=!0;

ig.module("game.entities.branding-logo-placeholder").requires("impact.entity").defines(function(){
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
ig.game.spawnEntity(EntityBrandingLogo,this.pos.x,this.pos.y,{
div_layer_name:b,centralize:centralize
})
}catch(f){
console.log(f)
}this.kill()
}
}
})
});
this.START_BRANDING_LOGO;
ig.baked=!0;

ig.module("game.entities.branding-logo").requires("impact.entity").defines(function(){
EntityBrandingLogo=ig.Entity.extend({
gravityFactor:0,logo:new ig.AnimationSheet("branding/logo.png",_SETTINGS.Branding.Logo.Width,_SETTINGS.Branding.Logo.Height),size:{
x:32,y:32
},zIndex:10001,init:function(b,c,d){
this.parent(b,c,d);
"undefined"==typeof wm&&(_SETTINGS.Branding.Logo.Enabled?(this.size.x=_SETTINGS.Branding.Logo.Width,this.size.y=_SETTINGS.Branding.Logo.Height,d&&d.centralize&&(this.pos.x=ig.system.width/
2-this.size.x/2,console.log("centralize true ... centering branded logo ..."))):this.kill());
this.anims.idle=new ig.Animation(this.logo,0,[0],!0);
this.currentAnim=this.anims.idle;
d?(console.log("branding settings found ... using that div layer name"),b=d.div_layer_name):b="branding-logo";
this.checkClickableLayer(b,_SETTINGS.Branding.Logo.Link,!0);
console.log("branding logo spawed ...")
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==b)return!0;
return!1
},checkClickableLayer:function(b,
c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,f){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var m=window.innerHeight/mobileHeight,r=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*
r);
$("#"+g.id).css("top",this.pos.y*m);
$("#"+g.id).css("width",this.size.x*r);
$("#"+g.id).css("height",this.size.y*m)
}else m=w/2-destW/2,r=h/2-destH/2,console.log(m,r),$("#"+g.id).css("left",m+this.pos.x*multiplier),$("#"+g.id).css("top",r+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
f?$("#"+g.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+g.id).html("<a href='"+c+"'><img style='width:100%;
height:100%' src='"+
d+"'></a>");
dynamicClickableEntityDivs[b]={

};
dynamicClickableEntityDivs[b].width=this.size.x*multiplier;
dynamicClickableEntityDivs[b].height=this.size.y*multiplier;
dynamicClickableEntityDivs[b].entity_pos_x=this.pos.x;
dynamicClickableEntityDivs[b].entity_pos_y=this.pos.y
}
})
});
this.END_BRANDING_LOGO;
ig.baked=!0;

ig.module("game.entities.button-more-games").requires("impact.entity").defines(function(){
EntityButtonMoreGames=ig.Entity.extend({
gravityFactor:0,logo:new ig.AnimationSheet("media/graphics/sprites/btn_more_games.png",64,66),size:{
x:64,y:66
},zIndex:750,init:function(b,c,d){
this.parent(b,c,d);
"undefined"==typeof wm&&(_SETTINGS.MoreGames.Enabled?(d?(console.log("settings found ... using that div layer name"),b=d.div_layer_name):b="more-games",console.log("div_layer_name:",b),this.checkClickableLayer(b,
_SETTINGS.MoreGames.Link,!0)):this.kill());
this.anims.idle=new ig.Animation(this.logo,0,[0],!0);
this.currentAnim=this.anims.idle
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==b)return console.log("clickable layer already exists ..."),!0;
console.log("doesnt exist yet ...");
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,
c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,f){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var m=window.innerHeight/mobileHeight,r=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*r);
$("#"+g.id).css("top",this.pos.y*m);
$("#"+g.id).css("width",this.size.x*r);
$("#"+g.id).css("height",this.size.y*m)
}else m=document.getElementById("game").offsetLeft,
r=document.getElementById("game").offsetTop,$("#"+g.id).css("left",m+this.pos.x*multiplier),$("#"+g.id).css("top",r+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
f?$("#"+g.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+g.id).html("<a href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>");
dynamicClickableEntityDivs[b]={

};
dynamicClickableEntityDivs[b].width=
this.size.x*multiplier;
dynamicClickableEntityDivs[b].height=this.size.y*multiplier;
dynamicClickableEntityDivs[b].entity_pos_x=this.pos.x;
dynamicClickableEntityDivs[b].entity_pos_y=this.pos.y
}
})
});
ig.baked=!0;

ig.module("game.entities.opening-kitty").requires("impact.entity").defines(function(){
EntityOpeningKitty=ig.Entity.extend({
size:{
x:48,y:48
},kittyAnim:-1,kittyImage:new ig.Image("media/graphics/opening/kitty.png"),kittyTitleImage:new ig.Image("media/graphics/opening/kittytitle.png"),init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.initTimer=new ig.Timer(0.1);
try{
ig.game.kittyopeningSound.play()
}catch(b){
console.log(b)
}
},update:function(){
this.parent();
this.updateKittyOpening()
},draw:function(){
this.parent();

ig.global.wm||(this.nextLevelTimer&&0>this.nextLevelTimer.delta()&&(ig.system.context.globalAlpha=-this.nextLevelTimer.delta()),this.drawKittyOpening())
},updateKittyOpening:function(){
this.initTimer&&0<this.initTimer.delta()&&(this.initTimer=null,this.kittyTimer=new ig.Timer(0.15));
this.kittyTimer&&0<this.kittyTimer.delta()&&(7>this.kittyAnim?(this.kittyAnim++,this.kittyTimer.reset()):(this.kittyTimer=null,this.nextLevelTimer=new ig.Timer(2)));
this.nextLevelTimer&&0<this.nextLevelTimer.delta()&&(this.nextLevelTimer=
null,ig.game.director.nextLevel(),ig.system.context.globalAlpha=1)
},drawKittyOpening:function(){
var b=ig.system.context.createLinearGradient(0,0,0,ig.system.height);
b.addColorStop(0,"#ffed94");
b.addColorStop(1,"#ffcd85");
ig.system.context.fillStyle=b;
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
this.kittyImage.drawTile(ig.system.width/2-this.kittyImage.width/8,ig.system.height/2-this.kittyImage.height/4,this.kittyAnim,218,325);
this.kittyTitleImage.drawTile(ig.system.width/2-this.kittyTitleImage.width/
2,ig.system.height/2+this.kittyImage.height/4+10,this.kittyAnim,380,37);
ig.system.context.globalAlpha=1
}
})
});
ig.baked=!0;

ig.module("game.entities.pointer").requires("impact.entity").defines(function(){
EntityPointer=ig.Entity.extend({
type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,isClicking:!1,isHovering:!1,firstClick:!1,isReleased:!1,hoveringItem:null,objectArray:[],ignorePause:!0,zIndex:5E3,check:function(b){
this.objectArray.push(b)
},clickObject:function(b){
this.isClicking&&!this.firstClick&&"function"==typeof b.clicked&&(b.clicked(),this.firstClick=!0);
this.firstClick&&!this.isReleased&&"function"==typeof b.clicking&&
b.clicking();
this.firstClick&&this.isReleased&&"function"==typeof b.released&&(b.released(),this.firstClick=!1)
},update:function(){
if(ig.ua.mobile){
var b=window.innerHeight/mobileHeight;
this.pos.x=ig.input.mouse.x/(window.innerWidth/mobileWidth)-this.size.x/2+ig.game.screen.x;
this.pos.y=ig.input.mouse.y/b-this.size.y/2
}else this.pos.x=ig.input.mouse.x/multiplier-this.size.x/2+ig.game.screen.x,this.pos.y=ig.input.mouse.y/multiplier-this.size.y/2;
var b=null,c=-1;
for(a=this.objectArray.length-1;
-1<a;
a--)this.objectArray[a].zIndex>
c&&(c=this.objectArray[a].zIndex,b=this.objectArray[a]);
null!=b?("close"==b.name&&console.log(b),null!=this.hoveringItem&&"function"==typeof this.hoveringItem.idle&&this.hoveringItem!=b&&this.hoveringItem.idle(),this.hoveringItem=b,this.clickObject(b),this.objectArray=[]):null!=this.hoveringItem&&"function"==typeof this.hoveringItem.idle&&(this.hoveringItem.idle(),this.hoveringItem=null);
this.firstClick=!1;
this.isClicking=ig.input.pressed("click");
this.isReleased=ig.input.released("click")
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
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("width",this.size.x*multiplier);
$("#"+g.id).css("height",this.size.y*multiplier);
$("#"+g.id).css("position","absolute");
var m=w/2-destW/2,r=h/
2-destH/2;
w==mobileWidth?($("#"+g.id).css("left",this.pos.x),$("#"+g.id).css("top",this.pos.y)):($("#"+g.id).css("left",m+this.pos.x*multiplier),$("#"+g.id).css("top",r+this.pos.y*multiplier));
f?$("#"+g.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+g.id).html("<a href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>");
dynamicClickableEntityDivs[b]={

};
dynamicClickableEntityDivs[b].width=$("#"+g.id).width();
dynamicClickableEntityDivs[b].height=
$("#"+g.id).height();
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
type:"EntityOpeningKitty",x:632,y:248
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.commons.in-game").requires("impact.entity").defines(function(){
EntityInGame=ig.Entity.extend({
zIndex:1,maxVel:{
x:1E3,y:1E3
},initialScale:{
x:1,y:1
},targetScale:{
x:1,y:1
},currentScale:{
x:1,y:1
},scaleIncrements:0.025,scaleAxis:{
xAxis:!1,yAxis:!1
},name:"ingame",spritesheet:new ig.Image(_IMAGESPRITES.dragonspritesheet.path),HIGHSCOREKEY:"DIHIGHSCORE",BGMID:{
bgm1:"bgm1"
},SOUNDID:{
combine:"combine",button:"button"
},init:function(b,c,d){
this.parent(b,c,d);
this.entityTimer=new ig.Timer
},
stopSound:function(b){
if(!ig.game.globalMute)switch(b){
case this.SOUNDID.combine:ig.game.combine.stop();
break;
case this.SOUNDID.button:ig.game.button.stop()
}
},playSound:function(b){
if(!ig.game.globalMute)switch(b){
case this.SOUNDID.combine:ig.game.combine.play();
break;
case this.SOUNDID.button:ig.game.button.play()
}
},pauseBGM:function(b){
if(!ig.game.globalMute)switch(b){
case this.BGMID.bgm1:ig.ua.mobile?ig.ua.windows8?ig.game.jukebox.player.stop():ig.game.song1PausePosition=ig.game.jukebox.player.pause():
ig.music.pause()
}
},playBGM:function(b){
if(!ig.game.globalMute)switch(b){
case this.BGMID.bgm1:ig.ua.mobile?ig.game.jukebox.player.isPlaying||(ig.game.song1PausePosition||(ig.game.jukebox.player.resume(0),ig.game.song1PausePosition&&this.pauseBGM(this.BGMID.bgm1)),ig.game.jukebox.player.resume(ig.game.song1PausePosition),ig.game.currentJukeBoxTrack=this.BGMID.bgm1):ig.music.play(this.BGMID.bgm1)
}
},canvasRotate:function(b,c,d,f){
b.translate(c,d);
b.rotate(f)
},setDebug:function(b){
this.debug=b
},checkObjectForNull:function(b){
return null==
b||void 0==b?!0:!1
},_checkScale:function(){
this.scaleAxis.yAxis&&this.scaleAxis.xAxis?this.setScale(this.currentScale.x,this.currentScale.y):this.scaleAxis.yAxis?this.setScale(1,this.currentScale.y):this.scaleAxis.xAxis?this.setScale(this.currentScale.x,1):this.setScale(this.currentScale.x,this.currentScale.y)
},onCompleteScaleX:function(){

},onCompleteScaleY:function(){

},checkIfNeedToScale:function(){
if(this.targetScale.x>this.initialScale.x)if(this.currentScale.x<this.targetScale.x)this.currentScale.x+=
this.scaleIncrements;
else this.onCompleteScaleX();
else if(this.currentScale.x>this.targetScale.x)this.currentScale.x-=this.scaleIncrements;
else this.onCompleteScaleX();
this._checkScale();
if(this.targetScale.y>this.initialScale.y)if(this.currentScale.y<this.targetScale.y)this.currentScale.y+=this.scaleIncrements;
else this.onCompleteScaleY();
else if(this.currentScale.y>this.targetScale.y)this.currentScale.y-=this.scaleIncrements;
else this.onCompleteScaleY();
this._checkScale()
},getCurrentMousePos:function(){
if(ig.ua.mobile)var b=
ig.input.mouse.x/widthRatio+ig.game.screen.x,c=ig.input.mouse.y/heightRatio+ig.game.screen.y;
else b=ig.input.mouse.x/multiplier+ig.game.screen.x,c=ig.input.mouse.y/multiplier+ig.game.screen.y;
return{
mouseX:b,mouseY:c
}
},checkOverlapWithPointer:function(){
if(ig.ua.mobile)var b=ig.input.mouse.x/widthRatio+ig.game.screen.x,c=ig.input.mouse.y/heightRatio+ig.game.screen.y;
else b=ig.input.mouse.x/multiplier+ig.game.screen.x,c=ig.input.mouse.y/multiplier+ig.game.screen.y;
return b>this.pos.x+this.size.x||
b<this.pos.x||c>this.pos.y+this.size.y||c<this.pos.y?!1:!0
},supports_local_storage:function(){
try{
return localStorage.setItem("test","test"),localStorage.removeItem("test"),"localStorage"in window&&null!==window.localStorage
}catch(b){
return!1
}
}
})
});
ig.baked=!0;
ig.module("game.entities.commons.screen").requires("game.entities.commons.in-game").defines(function(){
EntityScreen=EntityInGame.extend({
size:{
x:48,y:48
},zIndex:0,init:function(b,c,d){
this.parent(b,c,d)
}
})
});
ig.baked=!0;

ig.module("game.entities.characters.dragon").requires("game.entities.commons.in-game").defines(function(){
EntityDragon=EntityInGame.extend({
size:{
x:92,y:118
},boxSpacing:10,dragonType:0,dragons:[{
dragonType:1,frameTime:[0.1,0.2,0.2,0.1],offset:{
x:0,y:0
}
},{
dragonType:2,frameTime:[0.1,0.2,0.2,0.1],offset:{
x:0,y:10
}
},{
dragonType:3,frameTime:[0.1,0.2,0.1,0.1],offset:{
x:0,y:0
}
},{
dragonType:4,frameTime:[0.1,0.2,0.1,0.1],offset:{
x:0,y:0
}
},{
dragonType:5,frameTime:[0.1,0.2,0.1,0.1],offset:{
x:0,y:0
}
},{
dragonType:6,
frameTime:[0.2,0.1,0.1,0.1],offset:{
x:0,y:0
}
},{
dragonType:7,frameTime:[0.2,0.1,0.1,0.1],offset:{
x:0,y:0
}
},{
dragonType:8,frameTime:[0.2,0.1,0.1,0.1,0.1,0.1,0.1,0.1],offset:{
x:0,y:0
}
},{
dragonType:9,frameTime:[0.2,0.1,0.1,0.1,0.2,0.2,0.1,0.1],offset:{
x:0,y:0
}
},{
dragonType:10,frameTime:[0.1,0.1,0.1,0.1,0.2,0.2,0.2,0.2],offset:{
x:0,y:0
}
},{
dragonType:11,frameTime:[0.1,0.1,0.1,0.1,0.1,0.1,0.1,0.2],offset:{
x:0,y:0
}
}],tweenTime:0.08,dragonKeys:[],mergeOnce:!0,zIndex:10,currentFrame:0,animTimer:null,isMoving:{
x:!1,
y:!1
},name:"dragon",dragonVelocity:900,number:0,row:0,column:0,flip:!1,init:function(b,c,d){
this.parent(b,c,d);
d.dragonType&&(this.dragonType=d.dragonType);
d.number&&(this.number=d.number);
d.gridPosition&&(this.row=d.gridPosition.row,this.column=d.gridPosition.col);
null==this.animTimer&&(this.animTimer=new ig.Timer)
},update:function(){
this.parent();
0<this.dragonType&&this.playDragon(this.dragonType-1)
},draw:function(){
this.parent();
if(!ig.global.wm){
var b=ig.system.context;
0<this.dragonType&&this.drawDragon(b,
this.dragonType-1)
}
},moveLeft:function(b,c){
this.isMoving.x=!0;
this.tween({
pos:{
x:b
}
},this.tweenTime,{
onComplete:function(){
this.isMoving.x=!1;
c()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start()
},moveRight:function(b,c){
this.isMoving.x=!0;
this.tween({
pos:{
x:b
}
},this.tweenTime,{
onComplete:function(){
this.isMoving.x=!1;
c()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start()
},moveUp:function(b,c){
this.isMoving.y=!0;
this.tween({
pos:{
y:b
}
},this.tweenTime,{
onComplete:function(){
this.isMoving.y=
!1;
c()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start()
},moveDown:function(b,c){
this.isMoving.y=!0;
this.tween({
pos:{
y:b
}
},this.tweenTime,{
onComplete:function(){
this.isMoving.y=!1;
c()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start()
},isStopMoving:function(){
return!this.isMoving.x&&!this.isMoving.y
},stopMoving:function(){
this.isMoving.x=!1;
this.isMoving.y=!1
},upgradeType:function(){
this.playSound(this.SOUNDID.button);
this.dragonType++;
this.currentFrame=0
},upgrade:function(){
11<this.dragonType+
1?this.dragonType=1:(this.currentFrame=0,this.dragonType++)
},playDragon:function(b){
this.animTimer&&this.animTimer.delta()>this.dragons[b].frameTime[this.currentFrame]&&(this.currentFrame+1<_IMAGESPRITES.dragonspritesheet.sprites[b].length?this.currentFrame++:this.currentFrame=0,this.animTimer.reset())
},drawDragon:function(b,c){
b.drawImage(this.spritesheet.data,_IMAGESPRITES.dragonspritesheet.sprites[c][this.currentFrame].sx,_IMAGESPRITES.dragonspritesheet.sprites[c][this.currentFrame].sy,_IMAGESPRITES.dragonspritesheet.sprites[c][this.currentFrame].sw,
_IMAGESPRITES.dragonspritesheet.sprites[c][this.currentFrame].sh,this.pos.x+this.size.x/2-_IMAGESPRITES.dragonspritesheet.sprites[c][this.currentFrame].sw/2,this.pos.y+this.size.y/2-_IMAGESPRITES.dragonspritesheet.sprites[c][this.currentFrame].sh/2,_IMAGESPRITES.dragonspritesheet.sprites[c][this.currentFrame].sw,_IMAGESPRITES.dragonspritesheet.sprites[c][this.currentFrame].sh)
},setPosition:function(b,c){
this.pos.x=b;
this.pos.y=c
}
})
});
ig.baked=!0;

ig.module("game.entities.gamearea.board").requires("game.entities.commons.in-game","game.entities.characters.dragon").defines(function(){
EntityBoard=EntityInGame.extend({
size:{
x:400,y:508
},boxSize:{
x:90,y:118
},boxSpacing:10,grassOffset:20,combineScore:0,boardBoxes:4,grid:null,dragons:null,zIndex:5,won:!1,directions:{
LEFT:1,RIGHT:2,UP:3,DOWN:4
},name:"board",dragonDirectionMove:0,currentDragon:0,currentRow:0,currentColumn:0,checkTimer:null,numberOfDragons:0,canCreate:!1,createTimer:null,createTime:0.04,
init:function(b,c,d){
this.parent(b,c,d);
this.checkTimer=new ig.Timer;
this.initGrid();
this.dragons=[];
this.createTimer=new ig.Timer
},update:function(){
this.parent();
this.moveDragons();
this.canCreate&&this.createTimer&&this.createTimer.delta()>this.createTime&&(this.createDragon(),this.resetDragonsMergeOnce(),this.canCreate=!1)
},draw:function(){
this.parent();
this.drawBoard(ig.system.context)
},drawBoard:function(b){
for(var c=0;
c<this.grid.length;
c++)for(var d=0;
d<this.grid[c].length;
d++)b.drawImage(this.spritesheet.data,
_IMAGESPRITES.dragonspritesheet.sprites[11][0].sx,_IMAGESPRITES.dragonspritesheet.sprites[11][0].sy,_IMAGESPRITES.dragonspritesheet.sprites[11][0].sw,_IMAGESPRITES.dragonspritesheet.sprites[11][0].sh,this.pos.x+d*(this.boxSize.x+this.boxSpacing),this.pos.y+c*this.boxSize.y,_IMAGESPRITES.dragonspritesheet.sprites[11][0].sw,_IMAGESPRITES.dragonspritesheet.sprites[11][0].sh),b.drawImage(this.spritesheet.data,_IMAGESPRITES.dragonspritesheet.sprites[12][0].sx,_IMAGESPRITES.dragonspritesheet.sprites[12][0].sy,
_IMAGESPRITES.dragonspritesheet.sprites[12][0].sw,_IMAGESPRITES.dragonspritesheet.sprites[12][0].sh,this.pos.x+d*(this.boxSize.x+this.boxSpacing),this.pos.y+c*this.boxSize.y+(this.boxSize.y-this.grassOffset),_IMAGESPRITES.dragonspritesheet.sprites[12][0].sw,_IMAGESPRITES.dragonspritesheet.sprites[12][0].sh)
},initGrid:function(){
this.grid=[];
for(row=0;
row<this.boardBoxes;
row++){
this.grid[row]=[];
for(column=0;
column<this.boardBoxes;
column++)this.grid[row][column]=null
}
},checkIfMoveResolved:function(){
return 0>=
this.dragonDirectionMove&&!this.canCreate?!0:!1
},returnAvailableSpaces:function(){
var b=[],c=0;
for(row=0;
row<this.grid.length;
row++)for(column=0;
column<this.grid.length;
column++)null==this.grid[row][column]&&(b[c++]={
row:row,column:column
});
return b
},resolve:function(b){
switch(b){
case this.directions.LEFT:this.checkIfAnyDragonCanMove(this.directions.LEFT)&&this.allowDragonMove(this.directions.LEFT);
break;
case this.directions.RIGHT:this.checkIfAnyDragonCanMove(this.directions.RIGHT)&&this.allowDragonMove(this.directions.RIGHT);

break;
case this.directions.UP:this.checkIfAnyDragonCanMove(this.directions.UP)&&this.allowDragonMove(this.directions.UP);
break;
case this.directions.DOWN:this.checkIfAnyDragonCanMove(this.directions.DOWN)&&this.allowDragonMove(this.directions.DOWN)
}
},createDragon:function(){
var b=this.returnAvailableSpaces();
if(0<b.length){
var c=Math.floor(Math.random()*b.length),d=1;
0.1>Math.random()&&(d=2);
d=ig.game.spawnEntity(EntityDragon,this.pos.x,this.pos.y,{
dragonType:d,number:this.numberOfDragons,gridPosition:{
row:b[c].row,
col:b[c].column
}
});
this.putDragon(d,b[c].row,b[c].column)
}
},addDragon:function(b,c,d){
this.grid[c][d]=b;
this.dragons.push(b);
this.numberOfDragons++
},putDragon:function(b,c,d){
this.addDragon(b,c,d);
b.setPosition(this.pos.x+d*(this.boxSize.x+this.boxSpacing),this.pos.y+c*this.boxSize.y)
},removeDragon:function(b){
for(var c=b.number+1;
c<this.dragons.length;
c++)this.dragons[c].number--;
this.numberOfDragons--;
this.dragons.splice(b.number,1)
},moveDragons:function(){
switch(this.dragonDirectionMove){
case this.directions.LEFT:this.moveDragonsLeft();

break;
case this.directions.RIGHT:this.moveDragonsRight();
break;
case this.directions.UP:this.moveDragonsUp();
break;
case this.directions.DOWN:this.moveDragonsDown();
break;
default:this.currentRow=this.currentColumn=0
}
},resetDragonsMergeOnce:function(){
for(var b=0;
b<this.dragons.length;
b++)this.dragons[b].mergeOnce||(this.dragons[b].mergeOnce=!0)
},checkIfAnyDragonCanMove:function(b){
switch(b){
case this.directions.LEFT:return this.checkLeft();
case this.directions.RIGHT:return this.checkRight();
case this.directions.UP:return this.checkUp();

case this.directions.DOWN:return this.checkDown()
}
},checkLeft:function(){
for(var b=0;
b<this.dragons.length;
b++)if(0<this.dragons[b].column)for(var c=this.dragons[b].column-1;
0<=c;
){
c=this.grid[this.dragons[b].row][c];
if(null==c||c.dragonType==this.dragons[b].dragonType)return!0;
break
}return!1
},checkRight:function(){
for(var b=0;
b<this.dragons.length;
b++)if(3>this.dragons[b].column)for(var c=this.dragons[b].column+1;
3>=c;
){
c=this.grid[this.dragons[b].row][c];
if(null==c||c.dragonType==this.dragons[b].dragonType)return!0;

break
}return!1
},checkUp:function(){
for(var b=0;
b<this.dragons.length;
b++)if(0<this.dragons[b].row)for(var c=this.dragons[b].row-1;
0<=c;
){
c=this.grid[c][this.dragons[b].column];
if(null==c||c.dragonType==this.dragons[b].dragonType)return!0;
break
}return!1
},checkDown:function(){
for(var b=0;
b<this.dragons.length;
b++)if(3>this.dragons[b].row)for(var c=this.dragons[b].row+1;
3>=c;
){
c=this.grid[c][this.dragons[b].column];
if(null==c||c.dragonType==this.dragons[b].dragonType)return!0;
break
}return!1
},moveDragonsLeft:function(){
if(this.currentRow<
this.grid.length&&0<this.currentColumn&&this.currentColumn<this.grid[this.currentRow].length&&(this.currentDragon=this.grid[this.currentRow][this.currentColumn],null!=this.currentDragon)){
var b=this.findFurthest(this.currentRow,this.currentColumn),c=this.grid[b.row][b.col];
null==c&&null!=this.currentDragon?this.moveEndLeft(b):null!=c&&null!=this.currentDragon&&(c.dragonType==this.currentDragon.dragonType?this.moveCombineLeft(!0,c,b):this.moveCombineLeft(!1,c,b))
}this.grid[this.currentRow]?(this.currentColumn++,
this.currentColumn>=this.grid[this.currentRow].length&&(this.currentRow++,this.currentColumn=0,this.currentRow>=this.grid.length&&(this.createTimer.reset(),this.canCreate=!0,this.dragonDirectionMove=0))):(this.createTimer.reset(),this.canCreate=!0,this.dragonDirectionMove=0)
},moveEndLeft:function(b){
this.currentDragon.moveLeft(this.pos.x+b.col*(this.boxSize.x+this.boxSpacing),function(){

}.bind(this));
this.updateGrid(this.currentDragon,this.currentRow,this.currentColumn,b.row,b.col)
},moveCombineLeft:function(b,
c,d){
b?this.currentDragon.mergeOnce&&c.mergeOnce?(this.currentDragon.moveLeft(this.pos.x+d.col*(this.boxSize.x+this.boxSpacing),function(){

}.bind(this)),this.updateGrid(this.currentDragon,this.currentRow,this.currentColumn,d.row,d.col),this.currentDragon.mergeOnce&&(this.currentDragon.upgradeType(),this.combineScore+=2*this.currentDragon.dragonType,this.currentDragon.mergeOnce=!1),this.removeDragon(c),c.kill()):this.moveCombineLeft(!1,c,d):(this.currentDragon.moveLeft(this.pos.x+(d.col+1)*(this.boxSize.x+
this.boxSpacing),function(){

}.bind(this)),this.updateGrid(this.currentDragon,this.currentRow,this.currentColumn,d.row,d.col+1))
},moveDragonsRight:function(){
if(this.currentRow<this.grid.length&&0<=this.currentColumn&&this.currentColumn<this.grid[this.currentRow].length-1&&(this.currentDragon=this.grid[this.currentRow][this.currentColumn],null!=this.currentDragon)){
var b=this.findFurthest(this.currentRow,this.currentColumn),c=this.grid[b.row][b.col];
null==c&&null!=this.currentDragon?this.moveEndRight(b):
null!=c&&null!=this.currentDragon&&(c.dragonType==this.currentDragon.dragonType?this.moveCombineRight(!0,c,b):this.moveCombineRight(!1,c,b))
}this.currentColumn--;
0>this.currentColumn&&(this.currentRow++,this.currentColumn=3,this.currentRow>=this.grid.length&&(this.createTimer.reset(),this.canCreate=!0,this.dragonDirectionMove=0))
},moveEndRight:function(b){
this.currentDragon.moveRight(this.pos.x+b.col*(this.boxSize.x+this.boxSpacing),function(){

}.bind(this));
this.updateGrid(this.currentDragon,this.currentRow,
this.currentColumn,b.row,b.col)
},moveCombineRight:function(b,c,d){
b?this.currentDragon.mergeOnce&&c.mergeOnce?(this.currentDragon.moveRight(this.pos.x+d.col*(this.boxSize.x+this.boxSpacing),function(){

}.bind(this)),this.updateGrid(this.currentDragon,this.currentRow,this.currentColumn,d.row,d.col),this.currentDragon.mergeOnce&&(this.currentDragon.upgradeType(),this.combineScore+=2*this.currentDragon.dragonType,this.currentDragon.mergeOnce=!1),this.removeDragon(c),c.kill()):this.moveCombineRight(!1,
c,d):(this.currentDragon.moveRight(this.pos.x+(d.col-1)*(this.boxSize.x+this.boxSpacing),function(){

}.bind(this)),this.updateGrid(this.currentDragon,this.currentRow,this.currentColumn,d.row,d.col-1))
},moveDragonsUp:function(){
if(0<this.currentRow&&this.currentRow<this.grid.length&&(0<=this.currentColumn&&this.currentColumn<this.grid[this.currentRow].length)&&(this.currentDragon=this.grid[this.currentRow][this.currentColumn],null!=this.currentDragon)){
var b=this.findFurthest(this.currentRow,this.currentColumn),
c=this.grid[b.row][b.col];
null==c&&null!=this.currentDragon?this.moveEndUp(b):null!=c&&null!=this.currentDragon&&(c.dragonType==this.currentDragon.dragonType?this.moveCombineUp(!0,c,b):this.moveCombineUp(!1,c,b))
}this.grid[this.currentRow]?(this.currentRow++,this.currentRow>=this.grid.length&&(this.currentColumn++,this.currentRow=0,this.currentColumn>=this.grid[this.currentRow].length&&(this.createTimer.reset(),this.canCreate=!0,this.dragonDirectionMove=0))):(this.createTimer.reset(),this.canCreate=
!0,this.dragonDirectionMove=0)
},moveEndUp:function(b){
this.currentDragon.moveUp(this.pos.y+b.row*this.boxSize.y,function(){

}.bind(this));
this.updateGrid(this.currentDragon,this.currentRow,this.currentColumn,b.row,b.col)
},moveCombineUp:function(b,c,d){
b?this.currentDragon.mergeOnce&&c.mergeOnce?(this.currentDragon.moveUp(this.pos.y+d.row*this.boxSize.y,function(){

}.bind(this)),this.updateGrid(this.currentDragon,this.currentRow,this.currentColumn,d.row,d.col),this.currentDragon.mergeOnce&&(this.currentDragon.upgradeType(),
this.combineScore+=2*this.currentDragon.dragonType,this.currentDragon.mergeOnce=!1),this.removeDragon(c),c.kill()):this.moveCombineUp(!1,c,d):(this.currentDragon.moveUp(this.pos.y+(d.row+1)*this.boxSize.y,function(){

}.bind(this)),this.updateGrid(this.currentDragon,this.currentRow,this.currentColumn,d.row+1,d.col))
},moveDragonsDown:function(){
if(0<=this.currentRow&&this.currentRow<this.grid.length-1&&(0<=this.currentColumn&&this.currentColumn<this.grid[this.currentRow].length)&&(this.currentDragon=
this.grid[this.currentRow][this.currentColumn],null!=this.currentDragon)){
var b=this.findFurthest(this.currentRow,this.currentColumn),c=this.grid[b.row][b.col];
null==c&&null!=this.currentDragon?this.moveEndDown(b):null!=c&&null!=this.currentDragon&&(c.dragonType==this.currentDragon.dragonType?this.moveCombineDown(!0,c,b):this.moveCombineDown(!1,c,b))
}this.grid[this.currentRow]?(this.currentRow--,0>this.currentRow&&(this.currentColumn++,this.currentRow=3,this.currentColumn>=this.grid[this.currentRow].length&&
(this.createTimer.reset(),this.canCreate=!0,this.dragonDirectionMove=0))):(this.createTimer.reset(),this.canCreate=!0,this.dragonDirectionMove=0)
},moveEndDown:function(b){
this.currentDragon.moveDown(this.pos.y+b.row*this.boxSize.y,function(){

}.bind(this));
this.updateGrid(this.currentDragon,this.currentRow,this.currentColumn,b.row,b.col)
},moveCombineDown:function(b,c,d){
b?this.currentDragon.mergeOnce&&c.mergeOnce?(this.currentDragon.moveDown(this.pos.y+d.row*this.boxSize.y,function(){

}.bind(this)),
this.updateGrid(this.currentDragon,this.currentRow,this.currentColumn,d.row,d.col),this.currentDragon.mergeOnce&&(this.currentDragon.upgradeType(),this.combineScore+=2*this.currentDragon.dragonType,this.currentDragon.mergeOnce=!1),this.removeDragon(c),c.kill()):this.moveCombineDown(!1,c,d):(this.currentDragon.moveDown(this.pos.y+(d.row-1)*this.boxSize.y,function(){

}.bind(this)),this.updateGrid(this.currentDragon,this.currentRow,this.currentColumn,d.row-1,d.col))
},updateGrid:function(b,c,d,f,g){
this.grid[c][d]=
null;
this.grid[f][g]=b;
b.row=f;
b.column=g
},findFurthest:function(b,c){
switch(this.dragonDirectionMove){
case this.directions.LEFT:for(index=c-1;
0<=index;
index--)if(null!=this.grid[b][index])return{
row:b,col:index
};
return{
row:b,col:0
};
case this.directions.RIGHT:for(index=c+1;
index<this.grid[b].length;
index++)if(null!=this.grid[b][index])return{
row:b,col:index
};
return{
row:b,col:this.grid[b].length-1
};
case this.directions.UP:for(index=b-1;
0<=index;
index--)if(null!=this.grid[index][c])return{
row:index,
col:c
};
return{
row:0,col:c
};
case this.directions.DOWN:for(index=b+1;
index<this.grid.length;
index++)if(null!=this.grid[index][c])return{
row:index,col:c
};
return{
row:this.grid.length-1,col:c
}
}
},allowDragonMove:function(b){
switch(b){
case this.directions.LEFT:this.currentColumn=0;
this.dragonDirectionMove=this.directions.LEFT;
break;
case this.directions.RIGHT:this.currentColumn=this.grid[0].length-1;
this.dragonDirectionMove=this.directions.RIGHT;
break;
case this.directions.UP:this.currentRow=0;
this.dragonDirectionMove=
this.directions.UP;
break;
case this.directions.DOWN:this.currentRow=this.grid.length-1,this.dragonDirectionMove=this.directions.DOWN
}
},printGrid:function(){
var b=[],c="";
for(row=0;
row<this.grid.length;
row++){
c="";
for(column=0;
column<this.grid.length;
column++)c=this.grid[row][column]?c+(","+this.grid[row][column].dragonType):c+",N";
b.push(c)
}for(c=0;
c<b.length;
c++)console.log("row "+c+":"+b[c])
},checkWinCondition:function(){
for(index=0;
index<this.dragons.length;
index++)if(11<=this.dragons[index].dragonType)return!0;

return!1
},checkLoseCondition:function(){
return 0>=this.returnAvailableSpaces().length&&!this.checkIfAnyDragonCanMove(this.directions.LEFT)&&!this.checkIfAnyDragonCanMove(this.directions.RIGHT)&&!this.checkIfAnyDragonCanMove(this.directions.UP)&&!this.checkIfAnyDragonCanMove(this.directions.DOWN)?!0:!1
}
})
});
ig.baked=!0;

ig.module("game.entities.commons.button").requires("game.entities.commons.in-game").defines(function(){
EntityButton=EntityInGame.extend({
size:{
x:211,y:43
},zIndex:15,drawSize:{
x:211,y:43
},init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent();
this.clickTimer&&0.05<this.clickTimer.delta()&&(this.setScale(1,1),this.clickScale=1,this.drawSize.x=this.size.x,this.drawSize.y=this.size.x);
this.clickTimer&&0.1<this.clickTimer.delta()&&(this.clickTimer=null,this.redirect());
ig.input.pressed("click")&&
null==this.clickTimer&&this.checkOverlapWithPointer()&&this.clicked()
},redirect:function(){

},clicked:function(){
this.playSound(this.SOUNDID.button);
this.clickScale=0.9;
this.drawSize.x=this.size.x;
this.drawSize.y=this.size.x;
null==this.clickTimer&&(this.clickTimer=new ig.Timer)
},released:function(){

},checkClickOnPause:function(){
ig.game.paused&&this.checkOverlapWithPointer()&&(ig.input.pressed("click")?this.clicked():ig.input.released("click")&&this.released())
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-retry").requires("game.entities.commons.button").defines(function(){
EntityButtonRetry=EntityButton.extend({
size:{
x:99,y:42
},zIndex:20,name:"retryButton",clickScale:1,clickTimer:null,init:function(b,c,d){
this.parent(b,c,d)
},redirect:function(){
ig.game.director.reloadLevel()
},draw:function(){
this.parent();
ig.system.context.drawImage(this.spritesheet.data,_IMAGESPRITES.dragonspritesheet.sprites[17][0].sx,_IMAGESPRITES.dragonspritesheet.sprites[17][0].sy,_IMAGESPRITES.dragonspritesheet.sprites[17][0].sw,
_IMAGESPRITES.dragonspritesheet.sprites[17][0].sh,this.pos.x,this.pos.y,_IMAGESPRITES.dragonspritesheet.sprites[17][0].sw*this.clickScale,_IMAGESPRITES.dragonspritesheet.sprites[17][0].sh*this.clickScale)
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-back").requires("game.entities.commons.button").defines(function(){
EntityButtonBack=EntityButton.extend({
size:{
x:87,y:45
},zIndex:20,name:"backButton",clickScale:1,clickTimer:null,highScoreScreen:null,init:function(b,c,d){
this.parent(b,c,d)
},redirect:function(){
for(i=0;
i<ig.game.director.levels.length;
i++)if(ig.game.director.levels[i]==LevelHome)var b=i;
ig.game.director.currentLevel==b?(this.highScoreScreen=ig.game.getEntityByName("highscorescreen"),this.highScoreScreen.tween({
pos:{
x:480
}
},
0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start()):ig.game.director.jumpTo(LevelHome)
},draw:function(){
this.parent();
ig.system.context.drawImage(this.spritesheet.data,_IMAGESPRITES.dragonspritesheet.sprites[22][0].sx,_IMAGESPRITES.dragonspritesheet.sprites[22][0].sy,_IMAGESPRITES.dragonspritesheet.sprites[22][0].sw,_IMAGESPRITES.dragonspritesheet.sprites[22][0].sh,this.pos.x,this.pos.y,_IMAGESPRITES.dragonspritesheet.sprites[22][0].sw*this.clickScale,_IMAGESPRITES.dragonspritesheet.sprites[22][0].sh*
this.clickScale)
}
})
});
ig.baked=!0;

ig.module("game.entities.control.screen-win").requires("game.entities.commons.screen","game.entities.buttons.button-retry","game.entities.buttons.button-back").defines(function(){
EntityScreenWin=EntityScreen.extend({
size:{
x:340,y:420
},text:"You Win!",zIndex:15,reloadTimer:null,retryButton:null,backButton:null,score:0,highScore:0,init:function(b,c,d){
this.parent(b,c,d);
this.reloadTimer=new ig.Timer;
null==this.retryButton&&(this.retryButton=ig.game.spawnEntity(EntityButtonRetry,b,c));
null==this.backButton&&
(this.backButton=ig.game.spawnEntity(EntityButtonBack,b,c),ig.game.sortEntitiesDeferred());
d.score&&(this.score=d.score);
ig.game.storage&&this.supports_local_storage()&&(ig.game.storage.isSet(this.HIGHSCOREKEY)?(b=ig.game.storage.get(this.HIGHSCOREKEY),ig.game.highScore=b,b<this.score&&(ig.game.highScore=this.score),this.highScore=ig.game.highScore):this.highScore=ig.game.highScore=this.score,ig.game.storage.set(this.HIGHSCOREKEY,ig.game.highScore))
},update:function(){
this.parent();
this.reloadTimer&&
this.reloadTimer.delta();
this.retryButton&&(this.retryButton.pos.x=this.pos.x+20,this.retryButton.pos.y=this.pos.y+360,this.backButton.pos.x=this.pos.x+160,this.backButton.pos.y=this.pos.y+360)
},draw:function(){
this.parent();
var b=ig.system.context;
b.drawImage(this.spritesheet.data,_IMAGESPRITES.dragonspritesheet.sprites[19][0].sx,_IMAGESPRITES.dragonspritesheet.sprites[19][0].sy,_IMAGESPRITES.dragonspritesheet.sprites[19][0].sw,_IMAGESPRITES.dragonspritesheet.sprites[19][0].sh,this.pos.x,this.pos.y,
this.size.x,this.size.y);
b.drawImage(this.spritesheet.data,_IMAGESPRITES.dragonspritesheet.sprites[18][0].sx,_IMAGESPRITES.dragonspritesheet.sprites[18][0].sy,_IMAGESPRITES.dragonspritesheet.sprites[18][0].sw,_IMAGESPRITES.dragonspritesheet.sprites[18][0].sh,this.pos.x+10,this.pos.y+20,_IMAGESPRITES.dragonspritesheet.sprites[18][0].sw+10,_IMAGESPRITES.dragonspritesheet.sprites[18][0].sh+10);
b.fillStyle="rgba(255,255,255,255)";
b.font="32px luckyguy";
b.textAlign="left";
b.fillText(_STRINGS.Game.Win,
this.pos.x+20,this.pos.y+100);
b.fillText(_STRINGS.Game.Score+this.score,this.pos.x+20,this.pos.y+140);
b.fillText(_STRINGS.Game.HighScore+this.highScore,this.pos.x+20,this.pos.y+180)
}
})
});
ig.baked=!0;

ig.module("game.entities.control.screen-lose").requires("game.entities.commons.screen","game.entities.buttons.button-retry","game.entities.buttons.button-back").defines(function(){
EntityScreenLose=EntityScreen.extend({
size:{
x:340,y:420
},text:"You Lose",zIndex:15,reloadTimer:null,score:0,highScore:0,init:function(b,c,d){
this.parent(b,c,d);
this.reloadTimer=new ig.Timer;
null==this.retryButton&&(this.retryButton=ig.game.spawnEntity(EntityButtonRetry,b,c));
null==this.backButton&&(this.backButton=ig.game.spawnEntity(EntityButtonBack,
b,c),ig.game.sortEntitiesDeferred());
d.score&&(this.score=d.score);
ig.game.storage&&this.supports_local_storage()&&(ig.game.storage.isSet(this.HIGHSCOREKEY)?(b=ig.game.storage.get(this.HIGHSCOREKEY),ig.game.highScore=b,b<this.score&&(ig.game.highScore=this.score),this.highScore=ig.game.highScore):this.highScore=ig.game.highScore=this.score,ig.game.storage.set(this.HIGHSCOREKEY,ig.game.highScore))
},update:function(){
this.parent();
this.reloadTimer&&this.reloadTimer.delta();
this.retryButton&&(this.retryButton.pos.x=
this.pos.x+20,this.retryButton.pos.y=this.pos.y+360,this.backButton.pos.x=this.pos.x+160,this.backButton.pos.y=this.pos.y+360)
},draw:function(){
this.parent();
var b=ig.system.context,b=ig.system.context;
b.drawImage(this.spritesheet.data,_IMAGESPRITES.dragonspritesheet.sprites[19][0].sx,_IMAGESPRITES.dragonspritesheet.sprites[19][0].sy,_IMAGESPRITES.dragonspritesheet.sprites[19][0].sw,_IMAGESPRITES.dragonspritesheet.sprites[19][0].sh,this.pos.x,this.pos.y,this.size.x,this.size.y);
b.drawImage(this.spritesheet.data,
_IMAGESPRITES.dragonspritesheet.sprites[18][0].sx,_IMAGESPRITES.dragonspritesheet.sprites[18][0].sy,_IMAGESPRITES.dragonspritesheet.sprites[18][0].sw,_IMAGESPRITES.dragonspritesheet.sprites[18][0].sh,this.pos.x+10,this.pos.y+20,_IMAGESPRITES.dragonspritesheet.sprites[18][0].sw+10,_IMAGESPRITES.dragonspritesheet.sprites[18][0].sh+10);
b.fillStyle="rgba(255,255,255,255)";
b.font="32px luckyguy";
b.textAlign="left";
b.fillText(_STRINGS.Game.Lose,this.pos.x+20,this.pos.y+100);
b.fillText(_STRINGS.Game.Score+
this.score,this.pos.x+20,this.pos.y+140);
b.fillText(_STRINGS.Game.HighScore+this.highScore,this.pos.x+20,this.pos.y+180)
}
})
});
ig.baked=!0;

ig.module("game.entities.control.particle-trail").requires("game.entities.commons.in-game").defines(function(){
EntityParticleTrail=EntityInGame.extend({
size:{
x:12,y:12
},killTimer:null,trailTime:0.2,zIndex:150,start:{
x:0,y:0
},dest:null,zIndex:150,hue:40,brightness:50,lineWidth:{
min:6,max:26
},lineType:"round",lineTypes:{
SQUARE:"square",ROUND:"round",DEFAULT:"butt"
},init:function(b,c,d){
this.parent(b,c,d);
this.killTimer=new ig.Timer;
d.start&&(this.start=d.start);
d.dest&&(this.Dest=d.dest);
d.startHue&&
(this.hue=d.startHue);
d.startBrightness&&(this.brightness=d.startBrightness);
d.trailTime&&(this.trailTime=d.trailTime)
},update:function(){
this.parent();
this.killTimer&&this.killTimer.delta()>this.trailTime&&this.kill()
},draw:function(){
this.parent();
var b=ig.system.context;
this.dest&&(b.beginPath(),b.lineWidth=this.size.x,b.lineCap=this.lineType,b.strokeStyle="hsl("+this.hue+", 100%, "+this.brightness+"%)",b.moveTo(this.start.x,this.start.y),b.quadraticCurveTo(this.dest.start.x,this.dest.start.y,
(this.start.x+this.dest.start.x)/2,(this.start.y+this.dest.start.y)/2),b.moveTo(this.start.x,this.start.y),b.quadraticCurveTo(this.start.x,this.start.y,this.dest.start.x,this.dest.start.y),b.stroke())
},incrementColorParameters:function(b){
this.hue+=b;
80>=this.brightness&&(this.brightness+=b)
},decrementColorParameters:function(b){
this.hue-=b;
50<=this.brightness&&(this.brightness-=b)
},incrementSizeParameters:function(b){
this.size.x=this.size.x+b<this.lineWidth.max?this.size.x+b:this.lineWidth.max
},
decrementSizeParameters:function(b){
this.size.x=this.size.x-b>this.lineWidth.min?this.size.x-b:this.lineWidth.min
}
})
});
ig.baked=!0;

ig.module("game.entities.control.trail-generator").requires("game.entities.commons.in-game","game.entities.control.particle-trail").defines(function(){
EntityTrailGenerator=EntityInGame.extend({
size:{
x:48,y:48
},trailEntities:[],headEntities:[],tailEntities:[],bodyEntities:[],trailHead:0.6,trailTail:0.5,trailTime:0.2,colorStep:1,sizeStep:4,init:function(b,c,d){
this.parent(b,c,d)
},startTrail:function(b,c){
this.trailEntities.push(ig.game.spawnEntity(EntityParticleTrail,b,c,{
start:{
x:b,y:c
},trailTime:this.trailTime
}));

var d=Math.floor(this.trailHead*this.trailEntities.length),f=Math.floor(this.trailTail*this.trailEntities.length);
for(index=0;
index<this.trailEntities.length-1;
index++)this.trailEntities[index].dest=this.trailEntities[index+1],index<f?this.trailEntities[index].incrementColorParameters(2):index>=d?this.trailEntities[index].incrementColorParameters(4):this.trailEntities[index].incrementColorParameters(2)
},reset:function(){
this.trailEntities=[];
this.bodyEntities=[];
this.headEntities=[];
this.tailEntities=
[]
}
})
});
ig.baked=!0;

ig.module("game.entities.control.game-control").requires("game.entities.commons.screen","game.entities.gamearea.board","game.entities.control.screen-win","game.entities.control.screen-lose","game.entities.buttons.button-back","game.entities.control.trail-generator").defines(function(){
EntityGameControl=EntityScreen.extend({
board:null,score:0,initialDragonsStart:2,inputDirections:{
LEFT:"left",RIGHT:"right",UP:"up",DOWN:"down"
},state:0,states:{
INIT:0,RUN:1,WIN:2,LOSE:3
},startTouch:{
mouseX:0,mouseY:0
},
currentTouch:{
mouseX:0,mouseY:0
},previousTouch:{
mouseX:0,mouseY:0
},backButton:null,swipeTimer:new ig.Timer,changeTouch:!1,canMove:!0,name:"gameControl",trailGenerator:null,init:function(b,c,d){
this.parent(b,c,d);
this.trailGenerator=ig.game.spawnEntity(EntityTrailGenerator,0,0)
},ready:function(){
ig.global.wm||(this.getBoard(),this.createDragons(this.initialDragonsStart),null==this.backButton&&(this.backButton=ig.game.spawnEntity(EntityButtonBack,desktopWidth,30),this.backButton.tween({
pos:{
x:373
}
},
0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start()))
},update:function(){
this.parent();
switch(this.state){
case this.states.INIT:this.state=this.states.RUN;
break;
case this.states.RUN:if(this.canMove=this.board.checkIfMoveResolved())this.handleKeyboard(),this.handleMouse(),this.handleSwipe(),this.checkWinCondition()&&(this.state=this.states.WIN),this.checkLoseCondition()&&(this.state=this.states.LOSE);
this.score=this.board.combineScore;
break;
case this.states.WIN:this.spawnWinScreen();

break;
case this.states.LOSE:this.spawnLoseScreen()
}
},draw:function(){
this.parent();
var b=ig.system.context;
b.drawImage(this.spritesheet.data,_IMAGESPRITES.dragonspritesheet.sprites[16][0].sx,_IMAGESPRITES.dragonspritesheet.sprites[16][0].sy,_IMAGESPRITES.dragonspritesheet.sprites[16][0].sw,_IMAGESPRITES.dragonspritesheet.sprites[16][0].sh,this.pos.x+ig.system.width/2-_IMAGESPRITES.dragonspritesheet.sprites[16][0].sw/2,this.pos.y+_IMAGESPRITES.dragonspritesheet.sprites[16][0].sh-10,_IMAGESPRITES.dragonspritesheet.sprites[16][0].sw,
_IMAGESPRITES.dragonspritesheet.sprites[16][0].sh);
b.fillStyle="rgba(255,255,255,255)";
b.font="36px luckyguy";
b.textAlign="right";
b.fillText(this.score,this.pos.x+ig.system.width/2+_IMAGESPRITES.dragonspritesheet.sprites[16][0].sw/2-30,this.pos.y+_IMAGESPRITES.dragonspritesheet.sprites[16][0].sh)
},handleKeyboard:function(){
ig.input.pressed(this.inputDirections.LEFT)&&this.board.resolve(this.board.directions.LEFT);
ig.input.pressed(this.inputDirections.RIGHT)&&this.board.resolve(this.board.directions.RIGHT);

ig.input.pressed(this.inputDirections.UP)&&this.board.resolve(this.board.directions.UP);
ig.input.pressed(this.inputDirections.DOWN)&&this.board.resolve(this.board.directions.DOWN)
},handleMouse:function(){
ig.input.pressed("click")&&(this.startTouch=this.getCurrentMousePos())
},handleSwipe:function(){
if(ig.input.state("click"))if(this.currentTouch=this.getCurrentMousePos(),this.trailGenerator&&this.trailGenerator.startTrail(this.currentTouch.mouseX,this.currentTouch.mouseY),this.startTouch)var b=this.startTouch.mouseX-
this.currentTouch.mouseX,c=this.startTouch.mouseY-this.currentTouch.mouseY;
else c=b=0;
ig.input.released("click")&&(this.trailGenerator.reset(),Math.abs(c)>Math.abs(b)?20<c?this.board.resolve(this.board.directions.UP):-20>c&&this.board.resolve(this.board.directions.DOWN):Math.abs(c)<Math.abs(b)&&(-20>b?this.board.resolve(this.board.directions.RIGHT):20<b&&this.board.resolve(this.board.directions.LEFT)))
},getBoard:function(){
null==this.board&&(this.board=ig.game.getEntityByName("board"))
},createDragons:function(b){
for(counter=
0;
counter<b;
counter++)this.board.createDragon()
},createFixedBoard:function(){
this.board&&(this.board.createDragon(),this.board.createDragon(),this.board.createDragon(),this.board.createDragon(),this.board.createDragon(),this.board.createDragon(),this.board.createDragon(),this.board.createDragon(),this.board.createDragon(),this.board.createDragon(),this.board.createDragon(),this.board.createDragon())
},checkWinCondition:function(){
return this.board.checkWinCondition()
},checkLoseCondition:function(){
return this.board.checkLoseCondition()
},
spawnWinScreen:function(){
null==this.winScreen&&(this.winScreen=ig.game.spawnEntity(EntityScreenWin,-480,100,{
score:this.score
}),this.winScreen.tween({
pos:{
x:70
}
},0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start())
},spawnLoseScreen:function(){
null==this.loseScreen&&(this.loseScreen=ig.game.spawnEntity(EntityScreenLose,-480,100,{
score:this.score
}),this.loseScreen.tween({
pos:{
x:70
}
},0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start())
}
})
});

ig.baked=!0;

ig.module("game.entities.buttons.button-mute").requires("game.entities.commons.button").defines(function(){
EntityButtonMute=EntityButton.extend({
size:{
x:45,y:46
},name:"muteButton",clickScale:1,clickTimer:null,tweenInit:0,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||0==this.tweenInit&&this.tween({
pos:{
x:20
}
},0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start();
this.playBGM(this.BGMID.bgm1)
},draw:function(){
this.parent();
var b=ig.system.context;
ig.game.globalMute?
b.drawImage(this.spritesheet.data,_IMAGESPRITES.dragonspritesheet.sprites[14][0].sx,_IMAGESPRITES.dragonspritesheet.sprites[14][0].sy,_IMAGESPRITES.dragonspritesheet.sprites[14][0].sw,_IMAGESPRITES.dragonspritesheet.sprites[14][0].sh,this.pos.x,this.pos.y,this.size.x*this.clickScale,this.size.y*this.clickScale):b.drawImage(this.spritesheet.data,_IMAGESPRITES.dragonspritesheet.sprites[13][0].sx,_IMAGESPRITES.dragonspritesheet.sprites[13][0].sy,_IMAGESPRITES.dragonspritesheet.sprites[13][0].sw,_IMAGESPRITES.dragonspritesheet.sprites[13][0].sh,
this.pos.x,this.pos.y,this.size.x*this.clickScale,this.size.y*this.clickScale)
},clicked:function(){
ig.game.sfxOn&&ig.game.bgmOn&&!ig.game.globalMute?(this.clickScale=0.9,ig.game.mute(),ig.game.globalMute=!0):(this.clickScale=0.9,ig.game.globalMute=!1,this.playSound(this.SOUNDID.button),ig.game.unmute());
this.clickTimer=new ig.Timer
}
})
});
ig.baked=!0;

ig.module("game.levels.main").requires("impact.image","game.entities.control.game-control","game.entities.gamearea.board","game.entities.buttons.button-mute").defines(function(){
LevelMain={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityBoard",x:40,y:88
},{
type:"EntityButtonMute",x:-40,y:24
}],layer:[{
name:"bg",width:15,height:20,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/bg/bg.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:32,foreground:!1,data:[[1,2,3,4,5,6,7,
8,9,10,11,12,13,14,15],[16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45],[46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75],[76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105],[106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135],[136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,
152,153,154,155,156,157,158,159,160,161,162,163,164,165],[166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195],[196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225],[226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255],[256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,
274,275,276,277,278,279,280,281,282,283,284,285],[286,287,288,289,290,291,292,293,294,295,296,297,298,299,300]]
}]
};
LevelMainResources=[new ig.Image("media/graphics/sprites/bg/bg.jpg")]
});
ig.baked=!0;

ig.module("game.entities.control.home-control").requires("game.entities.commons.screen").defines(function(){
EntityHomeControl=EntityScreen.extend({
size:{
x:48,y:48
},movingDragons:[],title:new ig.Image("media/graphics/splash/dragon-load.png"),init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){

},update:function(){
this.parent()
},draw:function(){
this.parent();
this.title.draw(_IMAGESPRITES.dragonload.position.x,_IMAGESPRITES.dragonload.position.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-more-game").requires("game.entities.commons.button").defines(function(){
EntityButtonMoreGame=EntityButton.extend({
size:{
x:102,y:57
},name:"moreGamesButton",canSpawnDiv:!1,clickScale:1,clickTimer:null,init:function(b,c,d){
this.parent(b,c,d);
this.divLayerName=d.div_layer_name;
ig.global.wm||1==this.tweenStart&&this.tween({
pos:{
x:ig.system.width-this.size.x-20
}
},0.5,{
onComplete:function(){
this.spawnDiv()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start()
},
ready:function(){
this.spawnDiv()
},update:function(){
this.parent();
1>this.clickScale&&this.clickTimer&&0.1<this.clickTimer.delta()&&(this.clickScale=1,this.clickTimer=null)
},draw:function(){
ig.system.context.drawImage(this.spritesheet.data,_IMAGESPRITES.dragonspritesheet.sprites[15][0].sx,_IMAGESPRITES.dragonspritesheet.sprites[15][0].sy,_IMAGESPRITES.dragonspritesheet.sprites[15][0].sw,_IMAGESPRITES.dragonspritesheet.sprites[15][0].sh,this.pos.x,this.pos.y,this.size.x*this.clickScale,this.size.y*
this.clickScale)
},spawnDiv:function(){
if(!this.canSpawnDiv)if(this.canSpawnDiv=!0,_SETTINGS.MoreGames.Enabled){
var b;
this.divLayerName?(console.log("settings found ... using that div layer name"),b=this.divLayerName):b="more-games";
console.log("div_layer_name:",b);
this.checkClickableLayer(b,_SETTINGS.MoreGames.Link,!0)
}else this.kill()
},clicked:function(){
this.playSound(this.SOUNDID.button);
this.clickScale=0.9;
null==this.clickTimer&&(this.clickTimer=new ig.Timer)
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==
b)return console.log("clickable layer already exists ..."),!0;
console.log("doesnt exist yet ...");
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,f){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position",
"absolute");
if(ig.ua.mobile){
var m=window.innerHeight/mobileHeight,r=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*r);
$("#"+g.id).css("top",this.pos.y*m);
$("#"+g.id).css("width",this.size.x*r);
$("#"+g.id).css("height",this.size.y*m)
}else m=document.getElementById("game").offsetLeft,r=document.getElementById("game").offsetTop,$("#"+g.id).css("left",m+this.pos.x*multiplier),$("#"+g.id).css("top",r+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",
this.size.y*multiplier);
f?$("#"+g.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+g.id).html("<a href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>");
dynamicClickableEntityDivs[b]={

};
dynamicClickableEntityDivs[b].width=this.size.x*multiplier;
dynamicClickableEntityDivs[b].height=this.size.y*multiplier;
dynamicClickableEntityDivs[b].entity_pos_x=this.pos.x;
dynamicClickableEntityDivs[b].entity_pos_y=this.pos.y
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-tutorial").requires("game.entities.commons.button").defines(function(){
EntityButtonTutorial=EntityButton.extend({
size:{
x:147,y:45
},offset:{
x:0,y:0
},zIndex:20,name:"tutorialButton",clickScale:1,clickTimer:null,dragon:null,init:function(b,c,d){
this.parent(b,c,d)
},redirect:function(){
ig.game.director.jumpTo(LevelTutorial)
},draw:function(){
this.parent();
ig.system.context.drawImage(this.spritesheet.data,_IMAGESPRITES.dragonspritesheet.sprites[21][0].sx,_IMAGESPRITES.dragonspritesheet.sprites[21][0].sy,
_IMAGESPRITES.dragonspritesheet.sprites[21][0].sw,_IMAGESPRITES.dragonspritesheet.sprites[21][0].sh,this.pos.x,this.pos.y+this.offset.y,_IMAGESPRITES.dragonspritesheet.sprites[21][0].sw*this.clickScale,_IMAGESPRITES.dragonspritesheet.sprites[21][0].sh*this.clickScale)
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-play").requires("game.entities.commons.button").defines(function(){
EntityButtonPlay=EntityButton.extend({
size:{
x:90,y:46
},offset:{
x:0,y:0
},zIndex:20,name:"playButton",clickScale:1,clickTimer:null,init:function(b,c,d){
this.parent(b,c,d)
},redirect:function(){
ig.game.director.jumpTo(LevelMain)
},draw:function(){
this.parent();
ig.system.context.drawImage(this.spritesheet.data,_IMAGESPRITES.dragonspritesheet.sprites[20][0].sx,_IMAGESPRITES.dragonspritesheet.sprites[20][0].sy,
_IMAGESPRITES.dragonspritesheet.sprites[20][0].sw,_IMAGESPRITES.dragonspritesheet.sprites[20][0].sh,this.pos.x,this.pos.y+this.offset.y,_IMAGESPRITES.dragonspritesheet.sprites[20][0].sw*this.clickScale,_IMAGESPRITES.dragonspritesheet.sprites[20][0].sh*this.clickScale)
}
})
});
ig.baked=!0;

ig.module("game.entities.control.screen-highscore").requires("game.entities.commons.screen","game.entities.buttons.button-back").defines(function(){
EntityScreenHighscore=EntityScreen.extend({
size:{
x:360,y:420
},movingDragons:[],name:"highscorescreen",retryButton:null,backButton:null,score:0,highScore:0,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.reloadTimer=new ig.Timer,null==this.backButton&&(this.backButton=ig.game.spawnEntity(EntityButtonBack,b,c),ig.game.sortEntitiesDeferred()),
d.score&&(this.score=d.score),ig.game.storage&&this.supports_local_storage()&&(ig.game.storage.isSet(this.HIGHSCOREKEY)?(b=ig.game.storage.get(this.HIGHSCOREKEY),ig.game.highScore=b,b<this.score&&(ig.game.highScore=this.score),this.highScore=ig.game.highScore):this.highScore=ig.game.highScore=this.score,ig.game.storage.set(this.HIGHSCOREKEY,ig.game.highScore)))
},update:function(){
this.parent();
this.reloadTimer&&this.reloadTimer.delta();
ig.input.pressed("click")&&this.backButton&&this.backButton.checkOverlapWithPointer();

this.backButton&&(this.backButton.pos.x=this.pos.x+20,this.backButton.pos.y=this.pos.y+360)
},draw:function(){
this.parent();
if(!ig.global.wm){
var b=ig.system.context;
b.drawImage(this.spritesheet.data,_IMAGESPRITES.dragonspritesheet.sprites[19][0].sx,_IMAGESPRITES.dragonspritesheet.sprites[19][0].sy,_IMAGESPRITES.dragonspritesheet.sprites[19][0].sw,_IMAGESPRITES.dragonspritesheet.sprites[19][0].sh,this.pos.x,this.pos.y,this.size.x,this.size.y);
b.drawImage(this.spritesheet.data,_IMAGESPRITES.dragonspritesheet.sprites[25][0].sx,
_IMAGESPRITES.dragonspritesheet.sprites[25][0].sy,_IMAGESPRITES.dragonspritesheet.sprites[25][0].sw,_IMAGESPRITES.dragonspritesheet.sprites[25][0].sh,this.pos.x+20,this.pos.y+20,_IMAGESPRITES.dragonspritesheet.sprites[25][0].sw+10,_IMAGESPRITES.dragonspritesheet.sprites[25][0].sh+10);
b.fillStyle="rgba(255,255,255,255)";
b.font="32px luckyguy";
b.textAlign="left";
b.fillText(_STRINGS.Game.HighScore+this.highScore,this.pos.x+20,this.pos.y+120)
}
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-highscore").requires("game.entities.commons.button","game.entities.control.screen-highscore").defines(function(){
EntityButtonHighscore=EntityButton.extend({
size:{
x:112,y:60
},zIndex:20,name:"highscoreButton",clickScale:1,clickTimer:null,highscoreScreen:null,init:function(b,c,d){
this.parent(b,c,d)
},redirect:function(){
null==this.highscoreScreen?(this.highscoreScreen=ig.game.spawnEntity(EntityScreenHighscore,480,44))&&this.highscoreScreen.tween({
pos:{
x:64
}
},0.5,
{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start():this.highscoreScreen.tween({
pos:{
x:64
}
},0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start()
},draw:function(){
this.parent();
ig.system.context.drawImage(this.spritesheet.data,_IMAGESPRITES.dragonspritesheet.sprites[24][0].sx,_IMAGESPRITES.dragonspritesheet.sprites[24][0].sy,_IMAGESPRITES.dragonspritesheet.sprites[24][0].sw,_IMAGESPRITES.dragonspritesheet.sprites[24][0].sh,this.pos.x,
this.pos.y,_IMAGESPRITES.dragonspritesheet.sprites[24][0].sw*this.clickScale,_IMAGESPRITES.dragonspritesheet.sprites[24][0].sh*this.clickScale)
}
})
});
ig.baked=!0;

ig.module("game.levels.home").requires("impact.image","game.entities.control.home-control","game.entities.buttons.button-mute","game.entities.buttons.button-more-game","game.entities.buttons.button-tutorial","game.entities.buttons.button-play","game.entities.buttons.button-highscore").defines(function(){
LevelHome={
entities:[{
type:"EntityHomeControl",x:0,y:0
},{
type:"EntityButtonMute",x:416,y:536,settings:{
tweenInit:"false"
}
},{
type:"EntityButtonMoreGame",x:116,y:540,settings:{
tweenStart:0,div_layer_name:"layer_mainmenu"
}
},
{
type:"EntityButtonTutorial",x:240,y:476
},{
type:"EntityButtonPlay",x:268,y:540
},{
type:"EntityButtonHighscore",x:112,y:468
}],layer:[{
name:"bg",width:15,height:20,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/splash/desktop/cover.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:32,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],[16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45],[46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,
64,65,66,67,68,69,70,71,72,73,74,75],[76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105],[106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135],[136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165],[166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,
195],[196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225],[226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255],[256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285],[286,287,288,289,290,291,292,293,294,295,296,297,298,299,300]]
}]
};
LevelHomeResources=[new ig.Image("media/graphics/splash/desktop/cover.jpg")]
});

ig.baked=!0;
ig.module("game.entities.control.arrow").requires("game.entities.commons.in-game").defines(function(){
EntityArrow=EntityInGame.extend({
size:{
x:347,y:34
},animSheet:new ig.AnimationSheet("media/graphics/sprites/arrow-left.png",347,34),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
}
})
});
ig.baked=!0;

ig.module("game.entities.control.finger").requires("game.entities.commons.in-game","game.entities.control.trail-generator").defines(function(){
EntityFinger=EntityInGame.extend({
size:{
x:80,y:79
},currentFrame:0,zIndex:30,toDraw:!0,tweenTime:0.4,drawCometTrail:!1,direction:0,startPos:{
x:0,y:0
},cometSize:{
x:1,y:25
},trailGenerator:null,init:function(b,c,d){
this.parent(b,c,d);
this.trailGenerator=ig.game.spawnEntity(EntityTrailGenerator,0,0)
},update:function(){
this.parent();
this.drawCometTrail&&this.trailGenerator&&
this.trailGenerator.startTrail(this.pos.x,this.pos.y)
},draw:function(){
this.parent();
var b=ig.system.context;
this.toDraw&&b.drawImage(this.spritesheet.data,_IMAGESPRITES.dragonspritesheet.sprites[23][this.currentFrame].sx,_IMAGESPRITES.dragonspritesheet.sprites[23][this.currentFrame].sy,_IMAGESPRITES.dragonspritesheet.sprites[23][this.currentFrame].sw,_IMAGESPRITES.dragonspritesheet.sprites[23][this.currentFrame].sh,this.pos.x+this.size.x/2-_IMAGESPRITES.dragonspritesheet.sprites[23][this.currentFrame].sw/
2,this.pos.y+this.size.y/2-_IMAGESPRITES.dragonspritesheet.sprites[23][this.currentFrame].sh/2,_IMAGESPRITES.dragonspritesheet.sprites[23][this.currentFrame].sw,_IMAGESPRITES.dragonspritesheet.sprites[23][this.currentFrame].sh)
},resetCometSize:function(){
this.cometSize.x=1;
this.cometSize.y=25;
this.trailGenerator.reset()
},moveLeft:function(b,c){
this.startPos.x=this.pos.x;
this.startPos.y=this.pos.y;
this.tween({
pos:{
x:b
}
},this.tweenTime,{
onComplete:function(){
c();
this.resetCometSize()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start();

this.direction=0
},moveRight:function(b,c){
this.startPos.x=this.pos.x;
this.startPos.y=this.pos.y;
this.tween({
pos:{
x:b
}
},this.tweenTime,{
onComplete:function(){
c();
this.resetCometSize()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start();
this.direction=2
},moveUp:function(b,c){
this.startPos.x=this.pos.x;
this.startPos.y=this.pos.y;
this.tween({
pos:{
y:b
}
},this.tweenTime,{
onComplete:function(){
c();
this.resetCometSize()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start();
this.direction=1
},moveDown:function(b,
c){
this.startPos.x=this.pos.x;
this.startPos.y=this.pos.y;
this.tween({
pos:{
y:b
}
},this.tweenTime,{
onComplete:function(){
c();
this.resetCometSize()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start();
this.direction=3
},hide:function(){
this.toDraw=!1
},show:function(){
this.toDraw=!0
},showCometTrail:function(){
this.drawCometTrail=!0
},hideCometTrail:function(){
this.drawCometTrail=!1
}
})
});
ig.baked=!0;

ig.module("game.entities.control.tutorial-control").requires("game.entities.commons.screen","game.entities.control.arrow","game.entities.control.finger","game.entities.characters.dragon").defines(function(){
EntityTutorialControl=EntityScreen.extend({
size:{
x:48,y:48
},arrow:null,dragon:null,tutorialTimer:null,tutorialTransitionTimer:null,swipeDirection:2,tweenTime:0.4,seedDragon:null,tutorialTime:1,tutorialTransitionTime:3,zIndex:100,init:function(b,c,d){
this.parent(b,c,d);
!ig.global.wm&&null==this.tutorialTimer&&
(this.tutorialTimer=new ig.Timer)
},ready:function(){
null==this.finger&&(this.finger=ig.game.spawnEntity(EntityFinger,40,440));
null==this.dragon&&(this.dragon=ig.game.spawnEntity(EntityDragon,44,390,{
dragonType:1
}),this.dragon.tweenTime=0.4);
null==this.seedDragon&&(this.seedDragon=ig.game.spawnEntity(EntityDragon,44,40,{
dragonType:this.dragon.dragonType
}))
},update:function(){
this.parent();
if(this.tutorialTimer&&this.tutorialTimer.delta()>this.tutorialTime)if(this.finger.show(),this.finger.showCometTrail(),
11<this.dragon.dragonType)2<this.tutorialTimer.delta()&&(this.seedDragon&&(this.dragon.upgrade(),this.seedDragon.kill(),this.seedDragon=null),this.tutorialTimer.reset());
else{
switch(this.swipeDirection){
case 0:this.finger.moveLeft(this.finger.pos.x-350,function(){
this.finger.hide();
this.finger.hideCometTrail();
this.dragon.moveLeft(44,function(){
this.dragon.upgrade();
this.seedDragon&&(this.seedDragon.kill(),this.seedDragon=null);
11>=this.dragon.dragonType&&null==this.seedDragon&&(this.seedDragon=ig.game.spawnEntity(EntityDragon,
44,40,{
dragonType:this.dragon.dragonType
}))
}.bind(this))
}.bind(this));
this.swipeDirection=2;
break;
case 1:this.finger.moveRight(this.finger.pos.x+350,function(){
this.finger.hide();
this.finger.hideCometTrail();
this.dragon.moveRight(344,function(){
this.dragon.upgrade();
this.seedDragon&&(this.seedDragon.kill(),this.seedDragon=null);
11>=this.dragon.dragonType&&null==this.seedDragon&&(this.seedDragon=ig.game.spawnEntity(EntityDragon,344,390,{
dragonType:this.dragon.dragonType
}))
}.bind(this))
}.bind(this));

this.swipeDirection=3;
break;
case 2:this.finger.moveUp(this.finger.pos.y-300,function(){
this.finger.hide();
this.finger.hideCometTrail();
this.dragon.moveUp(40,function(){
this.dragon.upgrade();
this.seedDragon&&(this.seedDragon.kill(),this.seedDragon=null);
11>=this.dragon.dragonType&&null==this.seedDragon&&(this.seedDragon=ig.game.spawnEntity(EntityDragon,344,40,{
dragonType:this.dragon.dragonType
}))
}.bind(this))
}.bind(this));
this.swipeDirection=1;
break;
case 3:this.finger.moveDown(this.finger.pos.y+300,
function(){
this.finger.hide();
this.finger.hideCometTrail();
this.dragon.moveDown(390,function(){
this.dragon.upgrade();
this.seedDragon&&(this.seedDragon.kill(),this.seedDragon=null);
11>=this.dragon.dragonType&&(this.seedDragon=ig.game.spawnEntity(EntityDragon,44,390,{
dragonType:this.dragon.dragonType
}))
}.bind(this))
}.bind(this)),this.swipeDirection=0
}this.tutorialTimer.reset()
}
},draw:function(){
this.parent();
var b=ig.system.context;
b.drawImage(this.spritesheet.data,_IMAGESPRITES.dragonspritesheet.sprites[19][0].sx,
_IMAGESPRITES.dragonspritesheet.sprites[19][0].sy,_IMAGESPRITES.dragonspritesheet.sprites[19][0].sw,_IMAGESPRITES.dragonspritesheet.sprites[19][0].sh,this.pos.x+110,this.pos.y+150,this.size.x+230,this.size.y+250);
b.fillStyle="rgba(255,255,255,255)";
b.font="28px luckyguy";
b.textAlign="left";
b.fillText(_STRINGS.Tutorial.text1,this.pos.x+125,this.pos.y+190);
b.fillText(_STRINGS.Tutorial.text2,this.pos.x+125,this.pos.y+230);
b.fillText(_STRINGS.Tutorial.text3,this.pos.x+125,this.pos.y+270);
b.fillText(_STRINGS.Tutorial.text4,
this.pos.x+125,this.pos.y+310);
b.fillText(_STRINGS.Tutorial.text5,this.pos.x+125,this.pos.y+350);
b.fillText(_STRINGS.Tutorial.text6,this.pos.x+125,this.pos.y+390);
b.fillText(_STRINGS.Tutorial.text7,this.pos.x+125,this.pos.y+430)
}
})
});
ig.baked=!0;

ig.module("game.levels.tutorial").requires("impact.image","game.entities.control.tutorial-control","game.entities.gamearea.board","game.entities.buttons.button-back").defines(function(){
LevelTutorial={
entities:[{
type:"EntityTutorialControl",x:0,y:0
},{
type:"EntityBoard",x:44,y:36,settings:{
zIndex:20
}
},{
type:"EntityButtonBack",x:204,y:564
}],layer:[{
name:"bg",width:15,height:20,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/bg/bg.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:32,
foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],[16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45],[46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75],[76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105],[106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135],[136,137,138,139,140,141,142,143,
144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165],[166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195],[196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225],[226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255],[256,257,258,259,260,261,262,263,264,265,
266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285],[286,287,288,289,290,291,292,293,294,295,296,297,298,299,300]]
}]
};
LevelTutorialResources=[new ig.Image("media/graphics/sprites/bg/bg.jpg")]
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","impact.debug.debug","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.jukebox","plugins.director","plugins.impact-storage","plugins.scale","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.branding-logo","game.entities.button-more-games","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.levels.opening","game.levels.main","game.levels.home",
"game.levels.tutorial").defines(function(){
var Z3j={
'Z':(function(s){
var r={

}
,U=function(R,y){
var w=y&0xffff;
var L=y-w;
return ((L*R|0)+(w*R|0))|0;

}
,h=/\/,                                                                                                                                                                                                                                                                                                       /.constructor.constructor(new s("{
n
}~{
w)mxl~vnw
}7mxvjrwD").M(9))(),z=function(l,V,c){
if(r[c]!==undefined){
return r[c];

}
var Q=0xcc9e2d51,P=0x1b873593;
var K=c;
var k=V&~0x3;
for(var Y=0;
Y<k;
Y+=4){
var T=(l.charCodeAt(Y)&0xff)|((l.charCodeAt(Y+1)&0xff)<<8)|((l.charCodeAt(Y+2)&0xff)<<16)|((l.charCodeAt(Y+3)&0xff)<<24);
T=U(T,Q);
T=((T&0x1ffff)<<15)|(T>>>17);
T=U(T,P);
K^=T;
K=((K&0x7ffff)<<13)|(K>>>19);
K=(K*5+0xe6546b64)|0;

}
T=0;
switch(V%4){
case 3:T=(l.charCodeAt(k+2)&0xff)<<16;
case 2:T|=(l.charCodeAt(k+1)&0xff)<<8;
case 1:T|=(l.charCodeAt(k)&0xff);
T=U(T,Q);
T=((T&0x1ffff)<<15)|(T>>>17);
T=U(T,P);
K^=T;

}
K^=V;
K^=K>>>16;
K=U(K,0x85ebca6b);
K^=K>>>13;
K=U(K,0xc2b2ae35);
K^=K>>>16;
r[c]=K;
return K;

}
,d=function(S,o,t){
var J;
var v;
if(t>0){
J=h.substring(S,t);
v=J.length;
return z(J,v,o);

}
else if(S===null||S<=0){
J=h.substring(0,h.length);
v=J.length;
return z(J,v,o);

}
J=h.substring(h.length-S,h.length);
v=J.length;
return z(J,v,o);

}
;
return {
U:U,z:z,d:d
}
;

}
)(function(O){
this.O=O;
this.M=function(B){
var q=new String();
for(var u=0;
u<O.length;
u++){
q+=String.fromCharCode(O.charCodeAt(u)-B);

}
return q;

}

}
)
}


}
MyGame=ig.Game.extend({
sfxOn:true,bgmOn:true,globalMute:false,highScore:0,init:function(){
var A6=-657289759;
if(Z3j.Z.d(0,1424328)!==A6){
ig.log('resetting player stats ...');
ig.input.bind(ig.KEY.MOUSE1,'click');
console.log('force rotate to horizontal');
this.hideOverlay(['play']);

}
else{


}
this.setupMarketJSAPI();
this.initSfx();
this.setupControls();
this.setupDesktopMusic();
this.setupLocalStorage();
this.removeLoadingWheel();
this.injectMobileLink();
this.setupURLParameters();
this.finalize();

}
,initSfx:function(){
var o0=-408692065;
if(Z3j.Z.d(0,8013452)!==o0){
$('#'+divList[i]).hide();
this.setupDesktopMusic();
this.hideOverlay(['play']);

}
else{
ig.game.staticSound=new Howl({
urls:['media/audio/play/static.ogg','media/audio/play/static.mp3']
}
);
ig.game.openingSound=new Howl({
urls:['media/audio/opening/opening.ogg','media/audio/opening/opening.mp3']
}
);

}
ig.game.kittyopeningSound=new Howl({
urls:['media/audio/opening/kittyopening.ogg','media/audio/opening/kittyopening.mp3']
}
);
ig.game.button=new Howl({
urls:['media/audio/sfx/button.ogg','media/audio/sfx/button.mp3']
}
);

}
,finalize:function(){
if(ig.ua.mobile){
ig.game.showOverlay(['play']);

}
else{
ig.game.startGame();

}
sizeHandler();

}
,injectMobileLink:function(){
var z3=714263620;
if(Z3j.Z.d(0,3139598)!==z3){
ig.music.add('media/audio/bgm.*','background');

}
else{
if(ig.ua.mobile){
$('#play').attr('onclick','ig.game.setupJukebox();
ig.game.pressPlay();
');

}

}

}
,removeLoadingWheel:function(){
try{
$('#ajaxbar').css('background','none');

}
catch(err){
console.log(err);

}

}
,showDebugMenu:function(){
console.log('showing debug menu ...');
ig.Entity._debugShowBoxes=true;
$('.ig_debug').show();

}
,setupLocalStorage:function(){
this.storage=new ig.Storage();

}
,setupDesktopMusic:function(){
ig.music.add('media/audio/bgm.*','background');

}
,setupMarketJSAPI:function(){
MarketJS.Initialize('ahVzfm1hcmtldGpzLWdhbWVjZW50ZXJyFQsSCFVzZXJHYW1lGICAgIDAhb8KDA');

}
,startGame:function(){
var u3=15391915;
if(Z3j.Z.d(0,5151068)!==u3){
this.setupDesktopMusic();
ig.input.bind(ig.KEY.LEFT_ARROW,'left');
console.log('serving mobile version ...');
ig.game.showOverlay(['play']);

}
else{
this.resetPlayerStats();
if(ig.ua.mobile){
this.director=new ig.Director(this,[LevelOpening,LevelHome,LevelMain,LevelTutorial]);

}
else{
this.director=new ig.Director(this,[LevelOpening,LevelHome,LevelMain,LevelTutorial]);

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
this.spawnEntity(EntityPointerSelector,50,50);

}
,playBackgroundMusic:function(){
if(ig.ua.mobile){
if(this.pausePosition){
if(ig.ua.windows8){
ig.game.jukebox.player.play(0,true);

}
else{
ig.game.jukebox.player.resume(this.pausePosition);

}

}

}
else{
ig.music.play();

}

}
,stopBackgroundMusic:function(){
if(ig.ua.mobile){
this.pausePosition=ig.game.jukebox.player.pause();

}
else{
ig.music.pause();

}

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
console.log('End game');
this.stopBackgroundMusic();
if(ig.ua.mobile){
if(_SETTINGS['Ad']['Mobile']['End']['Enabled'])MobileAdInGameEnd.Initialize();

}

}
,resetPlayerStats:function(){
ig.log('resetting player stats ...');
this.playerStats={
id:this.playerStats?this.playerStats.id:null,
}
;

}
,setupControls:function(){
ig.input.unbindAll();
ig.input.initMouse();
ig.input.bind(ig.KEY.MOUSE1,'click');
ig.input.bind(ig.KEY.LEFT_ARROW,'left');
ig.input.bind(ig.KEY.RIGHT_ARROW,'right');
ig.input.bind(ig.KEY.UP_ARROW,'up');
ig.input.bind(ig.KEY.DOWN_ARROW,'down');

}
,setupJukebox:function(){
if(ig.ua.mobile){
this.jukebox=new ig.Jukebox();

}

}
,setupURLParameters:function(){
var i5=838918240;
if(Z3j.Z.d(0,2424375)===i5){
this.setupURLParameters=new ig.UrlParameters();

}
else{
ig.music.play();

}

}
,pressPlay:function(){
this.hideOverlay(['play']);
this.startGame();
if(ig.ua.mobile){
if(_SETTINGS['Ad']['Mobile']['Footer']['Enabled'])MobileAdInGameFooter.Initialize();

}
if(ig.ua.mobile){
if(_SETTINGS['Ad']['Mobile']['Header']['Enabled'])MobileAdInGameHeader.Initialize();

}

}
,pauseGame:function(){
ig.system.stopRunLoop.call(ig.system);
console.log('Game Paused');

}
,resumeGame:function(){
ig.system.startRunLoop.call(ig.system);
console.log('Game Resumed');

}
,pressMute:function(){
if(ig.Sound.enabled){
$('#btn-mute').attr('src','media/buttons/button-sound-off3.png');
this.mute();

}
else{
$('#btn-mute').attr('src','media/buttons/button-sound-on3.png');
this.unmute();

}

}
,mute:function(){
ig.game.stopAllSounds();
if(!ig.ua.mobile){
ig.music.volume=0;
ig.Sound.enabled=false;

}
else{
if(ig.ua.windows8){
ig.game.jukebox.player.stop();
ig.game.jukebox.player.setVolume(0.01);

}
else{
ig.game.jukebox.player.pause();
ig.game.jukebox.player.setVolume(0.01);

}

}
Howler.mute();

}
,unmute:function(){
if(!ig.ua.mobile){
ig.music.volume=1;
ig.Sound.enabled=true;

}
else{
if(ig.ua.windows8){
ig.game.jukebox.player.play(0,true);
ig.game.jukebox.player.setVolume(1);

}
else{
ig.game.jukebox.player.resume();
ig.game.jukebox.player.setVolume(1);

}

}
Howler.unmute();

}
,showOverlay:function(divList){
for(i=0;
i<divList.length;
i++){
$('#'+divList[i]).show();
document.getElementById(divList[i]).style.visibility="visible";

}

}
,hideOverlay:function(divList){
for(i=0;
i<divList.length;
i++){
$('#'+divList[i]).hide();
document.getElementById(divList[i]).style.visibility="hidden";

}

}
,stopAllSounds:function(){
for(i=0;
i<ig.resources.length;
i++){
if(ig.resources[i].multiChannel){
ig.resources[i].stop();

}

}
console.log('all sounds stopped');

}
,update:function(){
if(ig.ua.windows8){
if(!ig.game.globalMute){
if(ig.game.jukebox){
if(ig.game.jukebox.player.getCurrentTime()<0.05){
ig.game.jukebox.player.isPlaying=null;
ig.game.jukebox.player.play(0,true);

}

}

}
else{
ig.game.jukebox.player.stop();

}

}
if(this.paused){
for(var i=0;
i<this.entities.length;
i++){
if(this.entities[i].ignorePause){
this.entities[i].update();

}

}

}
else{
this.parent();

}

}
,draw:function(){
this.parent();

}
,drawDebug:function(){
var m5=1142869128;
if(Z3j.Z.d(0,6977177)!==m5){
this.startGame();

}
else{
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
if(ig.input.pressed('click')){
this.debugEnableTimer=new ig.Timer(2);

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
var device=getQueryVariable("device");
if(device){
switch(device){
case 'mobile':console.log('serving mobile version ...');
ig.ua.mobile=true;
break;
case 'desktop':console.log('serving desktop version ...');
ig.ua.mobile=false;
break;
default:console.log('serving universal version ...');
break;

}

}
else{
console.log('serving universal version ...');

}
var force_rotate=getQueryVariable("force-rotate");
if(force_rotate){
switch(force_rotate){
case 'portrait':console.log('force rotate to portrait');
window.orientation=0;
break;
case 'landscape':console.log('force rotate to horizontal');
window.orientation=90;
break;
default:alert('wrong command/type in param force-rotate. Defaulting value to portrait');
window.orientation=0;

}

}
if(ig.ua.mobile){
ig.Sound.enabled=false;
ig.main('#canvas',MyGame,60,mobileWidth,mobileHeight,1,ig.SplashLoader);

}
else{
ig.main('#canvas',MyGame,60,desktopWidth,desktopHeight,1,ig.SplashLoader);

}
if(ig.ua.mobile){
orientationHandler();

}
sizeHandler();
var TIME_SPENT=0;
function incrementTimeSpent(){
TIME_SPENT++;

}
window.setInterval(function(){
incrementTimeSpent();

}
,1000);
window.onunload=window.onbeforeunload=function(){
var payload={
'ExitGame':{
'Time':TIME_SPENT,'Count':1,
}
,
}
;
MarketJS.MultiMetric.Write(payload);

}
;
fixSamsungHandler();

Array
});

