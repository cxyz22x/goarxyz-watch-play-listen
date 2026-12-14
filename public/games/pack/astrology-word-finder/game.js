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
SelectPlayer:"Select Player",Win:"You win!",Lose:"You lose!",Score:"Score",Time:"Time",BestTime:"Best Time",
Play:"Play",Options:"Options",Instruc:"Instructions",Congratulations:"Congratulations",Best:"Best",Time:"Time",Easy:"Easy",Hard:"Hard",Medium:"Medium",Menu:"Main Menu",MoreGames:"More Games",NewGame:"New Game",Settings:"Settings",Music:"Music",Sound:"Sound",Instructions:"Find all the words in the list;
 as quickly as possible !;
 What is your best score?;
 HINT: Words can be found;
 horizontally, vertically;
 and backwards".split(";
"),PuzzleSolvedIn:["Puzzle Solved","in"],Unplayed:"Unplayed",title:"Zodiac Signs;
Zodiac Sign Translation;
Astrology Types;
Planetary Aspects;
Planets;
Chinese;
Measurements;
Famous Astrologers".split(";
"),
"Zodiac Signs":"Zodiac Signs","Zodiac Sign Translation":"Zodiac Translation","Astrology Types":"Astrology Types","Planetary Aspects":"Planetary Aspects",Planets:"Planets",Chinese:"Chinese",Measurements:"Measurements","Famous Astrologers":"Famous Astrologers",Difficulty:[null,"(Easy)","(Medium)","(Hard)"],letterData:"abcdefghijklmnopqrstuvwxyz",dictionary:{
"Zodiac Signs":[null,"Leo Libra Gemini Taurus Scorpio Aries Cancer Virgo".split(" "),"Leo Libra Gemini Taurus Scorpio Aries Cancer Virgo Pisces".split(" "),
"Libra Gemini Scorpio Aries Cancer Virgo Pisces Sagittarius Capricorn Aquarius".split(" ")],"Zodiac Sign Translation":[null,"Ram Bull Crab Lion Fish Twins Scales Archer".split(" "),"Ram Bull Crab Lion Twins Fish Scales Archer Seagoat".split(" "),"Bull Crab Lion Twins Scales Archer Seagoat Scorpion Seagoat Maiden".split(" ")],"Astrology Types":[null,"Natal Indian Tibetan Burmese Chinese Horospic Western Horary".split(" "),"Burmese Chinese Horospic Western Horary Natal Indian Tibetan".split(" "),"Chinese Indian Tibetan Burmese Chinese Horospic Electional Western Horary".split(" ")],
"Planetary Aspects":[null,"Trine Square Sextile Quintile Inconjunct Semisquare Conjunction Opposition".split(" "),"Trine Square Sextile Quintile Inconjunct Semisquare Conjunction Opposition Conjunction".split(" "),"Trine Square Sextile Quintile Inconjunct Semisquare Conjunction Opposition Semisextile".split(" ")],Planets:[null,"Sun Moon Mars Venus Saturn Pluto Uranus Neptune".split(" "),"Sun Moon Mars Venus Saturn Pluto Uranus Neptune Jupiter".split(" "),"Sun Moon Mars Venus Saturn Pluto Uranus Neptune Jupiter Mercury".split(" ")],
Chinese:[null,"Ox Rat Dog Pig Goat Horse Tiger Rabbit".split(" "),"Ox Rat Dog Pig Goat Horse Tiger Rabbit Monkey".split(" "),"Dog Pig Goat Horse Tiger Rabbit Dragon Snake Monkey Rooster".split(" ")],Measurements:[null,"Orb Arc Degree Aspect Cusp Cycle Latitude Meridian".split(" "),"Arc Degree Aspect Cusp Cycle Latitude Meridian Logarithms Longitude".split(" "),"Latitude Meridian Logarithms Longitude Midpoints Quincunx Quintile Immumcoeli Declination Decantate".split(" ")],"Famous Astrologers":[null,
"Kepler Galileo Bruno Alanleo Magnus Pessoa Valens Berossus".split(" "),"Ptolemy Crowley Chaucer Petosiris Nechepso Berossus Rudhyar Melanchthon RogerBacon".split(" "),"Ptolemy Crowley Chaucer Petosiris Melanchthon Nostradamus Dorotheus Mashaallah Nechepso Berossus".split(" ")]
}
},Results:{
Title:"High score"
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
},DeveloperBranding:{
Splash:{
Enabled:!1
},Logo:{
Enabled:!0,Link:"http://google.com",LinkEnabled:!0,Width:166,Height:61
}
},Branding:{
Splash:{
Enabled:!1
},Logo:{
Enabled:!1,Link:"http://google.com",LinkEnabled:!0,Width:280,Height:34
}
},
MoreGames:{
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
function d(l,b,n){
if(n===c&&1===l.nodeType)if(n="data-"+b.replace(tc,"-$1").toLowerCase(),n=l.getAttribute(n),"string"==typeof n){
try{
n="true"===n?!0:"false"===n?!1:"null"===n?null:+n+""===n?+n:uc.test(n)?e.parseJSON(n):n
}catch(F){

}e.data(l,b,n)
}else n=c;
return n
}function f(l){
for(var b in l)if(!("data"===b&&e.isEmptyObject(l[b]))&&"toJSON"!==b)return!1;
return!0
}function g(){
return!1
}function q(){
return!0
}function v(l){
return!l||!l.parentNode||11===l.parentNode.nodeType
}function z(l,
b){
do l=l[b];
while(l&&1!==l.nodeType);
return l
}function u(l,b,n){
b=b||0;
if(e.isFunction(b))return e.grep(l,function(l,c){
return!!b.call(l,c,l)===n
});
if(b.nodeType)return e.grep(l,function(l){
return l===b===n
});
if("string"==typeof b){
var c=e.grep(l,function(l){
return 1===l.nodeType
});
if(vc.test(b))return e.filter(b,c,!n);
b=e.filter(b,c)
}return e.grep(l,function(l){
return 0<=e.inArray(l,b)===n
})
}function x(l){
var b=xb.split("|");
l=l.createDocumentFragment();
if(l.createElement)for(;
b.length;
)l.createElement(b.pop());

return l
}function A(l,b){
if(1===b.nodeType&&e.hasData(l)){
var n,c,L;
c=e._data(l);
var d=e._data(b,c),r=c.events;
if(r)for(n in delete d.handle,d.events={

},r){
c=0;
for(L=r[n].length;
c<L;
c++)e.event.add(b,n,r[n][c])
}d.data&&(d.data=e.extend({

},d.data))
}
}function p(l,b){
var n;
1===b.nodeType&&(b.clearAttributes&&b.clearAttributes(),b.mergeAttributes&&b.mergeAttributes(l),n=b.nodeName.toLowerCase(),"object"===n?(b.parentNode&&(b.outerHTML=l.outerHTML),e.support.html5Clone&&l.innerHTML&&!e.trim(b.innerHTML)&&
(b.innerHTML=l.innerHTML)):"input"===n&&yb.test(l.type)?(b.defaultChecked=b.checked=l.checked,b.value!==l.value&&(b.value=l.value)):"option"===n?b.selected=l.defaultSelected:"input"===n||"textarea"===n?b.defaultValue=l.defaultValue:"script"===n&&b.text!==l.text&&(b.text=l.text),b.removeAttribute(e.expando))
}function s(l){
return"undefined"!=typeof l.getElementsByTagName?l.getElementsByTagName("*"):"undefined"!=typeof l.querySelectorAll?l.querySelectorAll("*"):[]
}function t(l){
yb.test(l.type)&&(l.defaultChecked=
l.checked)
}function y(l,b){
if(b in l)return b;
for(var n=b.charAt(0).toUpperCase()+b.slice(1),c=b,e=zb.length;
e--;
)if(b=zb[e]+n,b in l)return b;
return c
}function N(l,b){
return l=b||l,"none"===e.css(l,"display")||!e.contains(l.ownerDocument,l)
}function M(l,b){
for(var n,c,d=[],B=0,r=l.length;
B<r;
B++)n=l[B],n.style&&(d[B]=e._data(n,"olddisplay"),b?(!d[B]&&"none"===n.style.display&&(n.style.display=""),""===n.style.display&&N(n)&&(d[B]=e._data(n,"olddisplay",J(n.nodeName)))):(c=R(n,"display"),!d[B]&&"none"!==
c&&e._data(n,"olddisplay",c)));
for(B=0;
B<r;
B++)if(n=l[B],n.style&&(!b||"none"===n.style.display||""===n.style.display))n.style.display=b?d[B]||"":"none";
return l
}function D(l,b,n){
return(l=wc.exec(b))?Math.max(0,l[1]-(n||0))+(l[2]||"px"):b
}function Ya(l,b,n,c){
b=n===(c?"border":"content")?4:"width"===b?1:0;
for(var d=0;
4>b;
b+=2)"margin"===n&&(d+=e.css(l,n+fa[b],!0)),c?("content"===n&&(d-=parseFloat(R(l,"padding"+fa[b]))||0),"margin"!==n&&(d-=parseFloat(R(l,"border"+fa[b]+"Width"))||0)):(d+=parseFloat(R(l,
"padding"+fa[b]))||0,"padding"!==n&&(d+=parseFloat(R(l,"border"+fa[b]+"Width"))||0));
return d
}function K(l,b,n){
var c="width"===b?l.offsetWidth:l.offsetHeight,d=!0,B=e.support.boxSizing&&"border-box"===e.css(l,"boxSizing");
if(0>=c||null==c){
c=R(l,b);
if(0>c||null==c)c=l.style[b];
if(za.test(c))return c;
d=B&&(e.support.boxSizingReliable||c===l.style[b]);
c=parseFloat(c)||0
}return c+Ya(l,b,n||(B?"border":"content"),d)+"px"
}function J(l){
if(Za[l])return Za[l];
var b=e("<"+l+">").appendTo(C.body),n=b.css("display");

b.remove();
if("none"===n||""===n){
ma=C.body.appendChild(ma||e.extend(C.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!na||!ma.createElement)na=(ma.contentWindow||ma.contentDocument).document,na.write("<!doctype html><html><body>"),na.close();
b=na.body.appendChild(na.createElement(l));
n=R(b,"display");
C.body.removeChild(ma)
}return Za[l]=n,n
}function Q(l,b,n,c){
var d;
if(e.isArray(b))e.each(b,function(b,m){
n||xc.test(l)?c(l,m):Q(l+"["+("object"==typeof m?b:"")+"]",m,n,c)
});
else if(!n&&
"object"===e.type(b))for(d in b)Q(l+"["+d+"]",b[d],n,c);
else c(l,b)
}function Aa(l){
return function(b,n){
"string"!=typeof b&&(n=b,b="*");
var c,d,B=b.toLowerCase().split(ga),r=0,p=B.length;
if(e.isFunction(n))for(;
r<p;
r++)c=B[r],(d=/^\+/.test(c))&&(c=c.substr(1)||"*"),c=l[c]=l[c]||[],c[d?"unshift":"push"](n)
}
}function oa(l,b,n,e,d,B){
d=d||b.dataTypes[0];
B=B||{

};
B[d]=!0;
var r;
d=l[d];
for(var p=0,f=d?d.length:0,g=l===$a;
p<f&&(g||!r);
p++)r=d[p](b,n,e),"string"==typeof r&&(!g||B[r]?r=c:(b.dataTypes.unshift(r),
r=oa(l,b,n,e,r,B)));
return(g||!r)&&!B["*"]&&(r=oa(l,b,n,e,"*",B)),r
}function ta(l,b){
var n,F,d=e.ajaxSettings.flatOptions||{

};
for(n in b)b[n]!==c&&((d[n]?l:F||(F={

}))[n]=b[n]);
F&&e.extend(!0,l,F)
}function Ab(){
try{
return new b.XMLHttpRequest
}catch(l){

}
}function Bb(){
return setTimeout(function(){
Ba=c
},0),Ba=e.now()
}function Cb(l,b,n){
var c,d=0,B=Ca.length,r=e.Deferred().always(function(){
delete p.elem
}),p=function(){
for(var b=Ba||Bb(),b=Math.max(0,f.startTime+f.duration-b),m=1-(b/f.duration||0),n=
0,c=f.tweens.length;
n<c;
n++)f.tweens[n].run(m);
return r.notifyWith(l,[f,m,b]),1>m&&c?b:(r.resolveWith(l,[f]),!1)
},f=r.promise({
elem:l,props:e.extend({

},b),opts:e.extend(!0,{
specialEasing:{

}
},n),originalProperties:b,originalOptions:n,startTime:Ba||Bb(),duration:n.duration,tweens:[],createTween:function(b,m){
var n=e.Tween(l,f.opts,b,m,f.opts.specialEasing[b]||f.opts.easing);
return f.tweens.push(n),n
},stop:function(b){
for(var m=0,n=b?f.tweens.length:0;
m<n;
m++)f.tweens[m].run(1);
return b?r.resolveWith(l,
[f,b]):r.rejectWith(l,[f,b]),this
}
});
b=f.props;
n=f.opts.specialEasing;
var g,s,t,u;
for(c in b)if(g=e.camelCase(c),s=n[g],t=b[c],e.isArray(t)&&(s=t[1],t=b[c]=t[0]),c!==g&&(b[g]=t,delete b[c]),(u=e.cssHooks[g])&&"expand"in u)for(c in t=u.expand(t),delete b[g],t)c in b||(b[c]=t[c],n[c]=s);
else n[g]=s;
for(;
d<B;
d++)if(c=Ca[d].call(f,l,b,f.opts))return c;
var q=f;
e.each(b,function(l,b){
for(var m=(ua[l]||[]).concat(ua["*"]),n=0,c=m.length;
n<c&&!m[n].call(q,l,b);
n++);

});
return e.isFunction(f.opts.start)&&f.opts.start.call(l,
f),e.fx.timer(e.extend(p,{
anim:f,queue:f.opts.queue,elem:l
})),f.progress(f.opts.progress).done(f.opts.done,f.opts.complete).fail(f.opts.fail).always(f.opts.always)
}function T(l,b,n,c,e){
return new T.prototype.init(l,b,n,c,e)
}function Da(l,b){
var n,c={
height:l
},e=0;
for(b=b?1:0;
4>e;
e+=2-b)n=fa[e],c["margin"+n]=c["padding"+n]=l;
return b&&(c.opacity=c.width=l),c
}function Db(l){
return e.isWindow(l)?l:9===l.nodeType?l.defaultView||l.parentWindow:!1
}var Eb,Ea,C=b.document,zc=b.location,Ac=b.navigator,Bc=
b.jQuery,Cc=b.$,Fb=Array.prototype.push,aa=Array.prototype.slice,Gb=Array.prototype.indexOf,Dc=Object.prototype.toString,ab=Object.prototype.hasOwnProperty,bb=String.prototype.trim,e=function(l,b){
return new e.fn.init(l,b,Eb)
},Fa=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Ec=/\S/,ga=/\s+/,Fc=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Gc=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Hb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Hc=/^[\],:{

}\s]*$/,Ic=/(?:^|:|,)(?:\s*\[)+/g,Jc=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,Kc=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,
Lc=/^-ms-/,Mc=/-([\da-z])/gi,Nc=function(l,b){
return(b+"").toUpperCase()
},Ga=function(){
C.addEventListener?(C.removeEventListener("DOMContentLoaded",Ga,!1),e.ready()):"complete"===C.readyState&&(C.detachEvent("onreadystatechange",Ga),e.ready())
},Ib={

};
e.fn=e.prototype={
constructor:e,init:function(l,b,n){
var F,d;
if(!l)return this;
if(l.nodeType)return this.context=this[0]=l,this.length=1,this;
if("string"==typeof l){
"<"===l.charAt(0)&&">"===l.charAt(l.length-1)&&3<=l.length?F=[null,l,null]:F=Gc.exec(l);

if(F&&(F[1]||!b)){
if(F[1])return b=b instanceof e?b[0]:b,d=b&&b.nodeType?b.ownerDocument||b:C,l=e.parseHTML(F[1],d,!0),Hb.test(F[1])&&e.isPlainObject(b)&&this.attr.call(l,b,!0),e.merge(this,l);
if((b=C.getElementById(F[2]))&&b.parentNode){
if(b.id!==F[2])return n.find(l);
this.length=1;
this[0]=b
}return this.context=C,this.selector=l,this
}return!b||b.jquery?(b||n).find(l):this.constructor(b).find(l)
}return e.isFunction(l)?n.ready(l):(l.selector!==c&&(this.selector=l.selector,this.context=l.context),e.makeArray(l,
this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return aa.call(this)
},get:function(l){
return null==l?this.toArray():0>l?this[this.length+l]:this[l]
},pushStack:function(l,b,n){
l=e.merge(this.constructor(),l);
return l.prevObject=this,l.context=this.context,"find"===b?l.selector=this.selector+(this.selector?" ":"")+n:b&&(l.selector=this.selector+"."+b+"("+n+")"),l
},each:function(l,b){
return e.each(this,l,b)
},ready:function(l){
return e.ready.promise().done(l),
this
},eq:function(l){
return l=+l,-1===l?this.slice(l):this.slice(l,l+1)
},first:function(){
return this.eq(0)
},last:function(){
return this.eq(-1)
},slice:function(){
return this.pushStack(aa.apply(this,arguments),"slice",aa.call(arguments).join(","))
},map:function(l){
return this.pushStack(e.map(this,function(b,n){
return l.call(b,n,b)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Fb,sort:[].sort,splice:[].splice
};
e.fn.init.prototype=e.fn;
e.extend=e.fn.extend=function(){
var l,
b,n,F,d,B,r=arguments[0]||{

},f=1,p=arguments.length,g=!1;
"boolean"==typeof r&&(g=r,r=arguments[1]||{

},f=2);
"object"!=typeof r&&!e.isFunction(r)&&(r={

});
for(p===f&&(r=this,--f);
f<p;
f++)if(null!=(l=arguments[f]))for(b in l)n=r[b],F=l[b],r!==F&&(g&&F&&(e.isPlainObject(F)||(d=e.isArray(F)))?(d?(d=!1,B=n&&e.isArray(n)?n:[]):B=n&&e.isPlainObject(n)?n:{

},r[b]=e.extend(g,B,F)):F!==c&&(r[b]=F));
return r
};
e.extend({
noConflict:function(l){
return b.$===e&&(b.$=Cc),l&&b.jQuery===e&&(b.jQuery=Bc),e
},isReady:!1,
readyWait:1,holdReady:function(l){
l?e.readyWait++:e.ready(!0)
},ready:function(l){
if(!(!0===l?--e.readyWait:e.isReady)){
if(!C.body)return setTimeout(e.ready,1);
e.isReady=!0;
!0!==l&&0<--e.readyWait||(Ea.resolveWith(C,[e]),e.fn.trigger&&e(C).trigger("ready").off("ready"))
}
},isFunction:function(l){
return"function"===e.type(l)
},isArray:Array.isArray||function(l){
return"array"===e.type(l)
},isWindow:function(l){
return null!=l&&l==l.window
},isNumeric:function(l){
return!isNaN(parseFloat(l))&&isFinite(l)
},
type:function(l){
return null==l?String(l):Ib[Dc.call(l)]||"object"
},isPlainObject:function(l){
if(!l||"object"!==e.type(l)||l.nodeType||e.isWindow(l))return!1;
try{
if(l.constructor&&!ab.call(l,"constructor")&&!ab.call(l.constructor.prototype,"isPrototypeOf"))return!1
}catch(b){
return!1
}for(var n in l);
return n===c||ab.call(l,n)
},isEmptyObject:function(l){
for(var b in l)return!1;
return!0
},error:function(l){
throw Error(l);

},parseHTML:function(l,b,n){
var c;
return!l||"string"!=typeof l?null:("boolean"==
typeof b&&(n=b,b=0),b=b||C,(c=Hb.exec(l))?[b.createElement(c[1])]:(c=e.buildFragment([l],b,n?null:[]),e.merge([],(c.cacheable?e.clone(c.fragment):c.fragment).childNodes)))
},parseJSON:function(l){
if(!l||"string"!=typeof l)return null;
l=e.trim(l);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(l);
if(Hc.test(l.replace(Jc,"@").replace(Kc,"]").replace(Ic,"")))return(new Function("return "+l))();
e.error("Invalid JSON: "+l)
},parseXML:function(l){
var m,n;
if(!l||"string"!=typeof l)return null;
try{
b.DOMParser?
(n=new DOMParser,m=n.parseFromString(l,"text/xml")):(m=new ActiveXObject("Microsoft.XMLDOM"),m.async="false",m.loadXML(l))
}catch(F){
m=c
}return(!m||!m.documentElement||m.getElementsByTagName("parsererror").length)&&e.error("Invalid XML: "+l),m
},noop:function(){

},globalEval:function(l){
l&&Ec.test(l)&&(b.execScript||function(l){
b.eval.call(b,l)
})(l)
},camelCase:function(l){
return l.replace(Lc,"ms-").replace(Mc,Nc)
},nodeName:function(l,b){
return l.nodeName&&l.nodeName.toLowerCase()===b.toLowerCase()
},
each:function(l,b,n){
var F,d=0,B=l.length,r=B===c||e.isFunction(l);
if(n)if(r)for(F in l){
if(!1===b.apply(l[F],n))break
}else for(;
d<B&&!1!==b.apply(l[d++],n);
);
else if(r)for(F in l){
if(!1===b.call(l[F],F,l[F]))break
}else for(;
d<B&&!1!==b.call(l[d],d,l[d++]);
);
return l
},trim:bb&&!bb.call("\ufeff\u00a0")?function(l){
return null==l?"":bb.call(l)
}:function(l){
return null==l?"":(l+"").replace(Fc,"")
},makeArray:function(l,b){
var n,c=b||[];
return null!=l&&(n=e.type(l),null==l.length||"string"===n||"function"===
n||"regexp"===n||e.isWindow(l)?Fb.call(c,l):e.merge(c,l)),c
},inArray:function(l,b,n){
var c;
if(b){
if(Gb)return Gb.call(b,l,n);
c=b.length;
for(n=n?0>n?Math.max(0,c+n):n:0;
n<c;
n++)if(n in b&&b[n]===l)return n
}return-1
},merge:function(b,m){
var n=m.length,e=b.length,d=0;
if("number"==typeof n)for(;
d<n;
d++)b[e++]=m[d];
else for(;
m[d]!==c;
)b[e++]=m[d++];
return b.length=e,b
},grep:function(b,m,n){
var c,e=[],d=0,r=b.length;
for(n=!!n;
d<r;
d++)c=!!m(b[d],d),n!==c&&e.push(b[d]);
return e
},map:function(b,m,n){
var d,
L,B=[],r=0,f=b.length;
if(b instanceof e||f!==c&&"number"==typeof f&&(0<f&&b[0]&&b[f-1]||0===f||e.isArray(b)))for(;
r<f;
r++)d=m(b[r],r,n),null!=d&&(B[B.length]=d);
else for(L in b)d=m(b[L],L,n),null!=d&&(B[B.length]=d);
return B.concat.apply([],B)
},guid:1,proxy:function(b,m){
var n,d,L;
return"string"==typeof m&&(n=b[m],m=b,b=n),e.isFunction(b)?(d=aa.call(arguments,2),L=function(){
return b.apply(m,d.concat(aa.call(arguments)))
},L.guid=b.guid=b.guid||e.guid++,L):c
},access:function(b,m,n,d,L,B,r){
var f,p=
null==n,g=0,s=b.length;
if(n&&"object"==typeof n){
for(g in n)e.access(b,m,g,n[g],1,B,d);
L=1
}else if(d!==c){
f=r===c&&e.isFunction(d);
p&&(f?(f=m,m=function(b,l,m){
return f.call(e(b),m)
}):(m.call(b,d),m=null));
if(m)for(;
g<s;
g++)m(b[g],n,f?d.call(b[g],g,m(b[g],n)):d,r);
L=1
}return L?b:p?m.call(b):s?m(b[0],n):B
},now:function(){
return(new Date).getTime()
}
});
e.ready.promise=function(l){
if(!Ea)if(Ea=e.Deferred(),"complete"===C.readyState)setTimeout(e.ready,1);
else if(C.addEventListener)C.addEventListener("DOMContentLoaded",
Ga,!1),b.addEventListener("load",e.ready,!1);
else{
C.attachEvent("onreadystatechange",Ga);
b.attachEvent("onload",e.ready);
var m=!1;
try{
m=null==b.frameElement&&C.documentElement
}catch(n){

}m&&m.doScroll&&function L(){
if(!e.isReady){
try{
m.doScroll("left")
}catch(b){
return setTimeout(L,50)
}e.ready()
}
}()
}return Ea.promise(l)
};
e.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,m){
Ib["[object "+m+"]"]=m.toLowerCase()
});
Eb=e(C);
var Jb={

};
e.Callbacks=function(b){
var m;
if("string"==
typeof b){
if(!(m=Jb[b])){
m=b;
var n=Jb[m]={

};
m=(e.each(m.split(ga),function(b,l){
n[l]=!0
}),n)
}
}else m=e.extend({

},b);
b=m;
var d,L,B,r,f,p,g=[],s=!b.once&&[],t=function(m){
d=b.memory&&m;
L=!0;
p=r||0;
r=0;
f=g.length;
for(B=!0;
g&&p<f;
p++)if(!1===g[p].apply(m[0],m[1])&&b.stopOnFalse){
d=!1;
break
}B=!1;
g&&(s?s.length&&t(s.shift()):d?g=[]:u.disable())
},u={
add:function(){
if(g){
var m=g.length;
(function yc(m){
e.each(m,function(m,n){
var c=e.type(n);
"function"===c&&(!b.unique||!u.has(n))?g.push(n):n&&n.length&&"string"!==
c&&yc(n)
})
})(arguments);
B?f=g.length:d&&(r=m,t(d))
}return this
},remove:function(){
return g&&e.each(arguments,function(b,l){
for(var m;
-1<(m=e.inArray(l,g,m));
)g.splice(m,1),B&&(m<=f&&f--,m<=p&&p--)
}),this
},has:function(b){
return-1<e.inArray(b,g)
},empty:function(){
return g=[],this
},disable:function(){
return g=s=d=c,this
},disabled:function(){
return!g
},lock:function(){
return s=c,d||u.disable(),this
},locked:function(){
return!s
},fireWith:function(b,l){
return l=l||[],l=[b,l.slice?l.slice():l],g&&(!L||s)&&
(B?s.push(l):t(l)),this
},fire:function(){
return u.fireWith(this,arguments),this
},fired:function(){
return!!L
}
};
return u
};
e.extend({
Deferred:function(b){
var m=[["resolve","done",e.Callbacks("once memory"),"resolved"],["reject","fail",e.Callbacks("once memory"),"rejected"],["notify","progress",e.Callbacks("memory")]],n="pending",c={
state:function(){
return n
},always:function(){
return d.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return e.Deferred(function(l){
e.each(m,function(m,
n){
var c=n[0],F=b[m];
d[n[1]](e.isFunction(F)?function(){
var b=F.apply(this,arguments);
b&&e.isFunction(b.promise)?b.promise().done(l.resolve).fail(l.reject).progress(l.notify):l[c+"With"](this===d?l:this,[b])
}:l[c])
});
b=null
}).promise()
},promise:function(b){
return null!=b?e.extend(b,c):c
}
},d={

};
return c.pipe=c.then,e.each(m,function(b,l){
var e=l[2],f=l[3];
c[l[1]]=e.add;
f&&e.add(function(){
n=f
},m[b^1][2].disable,m[2][2].lock);
d[l[0]]=e.fire;
d[l[0]+"With"]=e.fireWith
}),c.promise(d),b&&b.call(d,d),d
},
when:function(b){
var m=0,n=aa.call(arguments),c=n.length,d=1!==c||b&&e.isFunction(b.promise)?c:0,f=1===d?b:e.Deferred(),r=function(b,l,m){
return function(n){
l[b]=this;
m[b]=1<arguments.length?aa.call(arguments):n;
m===p?f.notifyWith(l,m):--d||f.resolveWith(l,m)
}
},p,g,s;
if(1<c){
p=Array(c);
g=Array(c);
for(s=Array(c);
m<c;
m++)n[m]&&e.isFunction(n[m].promise)?n[m].promise().done(r(m,s,n)).fail(f.reject).progress(r(m,g,p)):--d
}return d||f.resolveWith(s,n),f.promise()
}
});
var Oc=e,cb,P,Ha,ha,Ia,Ja,U,ia,Ka,db,
va,Kb,I=C.createElement("div");
I.setAttribute("className","t");
I.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";
Ha=I.getElementsByTagName("*");
ha=I.getElementsByTagName("a")[0];
ha.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Ha||!Ha.length)cb={

};
else{
Ia=C.createElement("select");
Ja=Ia.appendChild(C.createElement("option"));
U=I.getElementsByTagName("input")[0];
P={
leadingWhitespace:3===I.firstChild.nodeType,tbody:!I.getElementsByTagName("tbody").length,htmlSerialize:!!I.getElementsByTagName("link").length,
style:/top/.test(ha.getAttribute("style")),hrefNormalized:"/a"===ha.getAttribute("href"),opacity:/^0.5/.test(ha.style.opacity),cssFloat:!!ha.style.cssFloat,checkOn:"on"===U.value,optSelected:Ja.selected,getSetAttribute:"t"!==I.className,enctype:!!C.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==C.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===C.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,
shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
U.checked=!0;
P.noCloneChecked=U.cloneNode(!0).checked;
Ia.disabled=!0;
P.optDisabled=!Ja.disabled;
try{
delete I.test
}catch(Qd){
P.deleteExpando=!1
}!I.addEventListener&&I.attachEvent&&I.fireEvent&&(I.attachEvent("onclick",Kb=function(){
P.noCloneEvent=!1
}),I.cloneNode(!0).fireEvent("onclick"),I.detachEvent("onclick",Kb));
U=C.createElement("input");
U.value="t";
U.setAttribute("type","radio");
P.radioValue="t"===U.value;
U.setAttribute("checked",
"checked");
U.setAttribute("name","t");
I.appendChild(U);
ia=C.createDocumentFragment();
ia.appendChild(I.lastChild);
P.checkClone=ia.cloneNode(!0).cloneNode(!0).lastChild.checked;
P.appendChecked=U.checked;
ia.removeChild(U);
ia.appendChild(I);
if(I.attachEvent)for(db in{
submit:!0,change:!0,focusin:!0
})Ka="on"+db,(va=Ka in I)||(I.setAttribute(Ka,"return;
"),va="function"==typeof I[Ka]),P[db+"Bubbles"]=va;
cb=(e(function(){
var l,m,n,c,e=C.getElementsByTagName("body")[0];
e&&(l=C.createElement("div"),l.style.cssText=
"visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",e.insertBefore(l,e.firstChild),m=C.createElement("div"),l.appendChild(m),m.innerHTML="<table><tr><td></td><td>t</td></tr></table>",n=m.getElementsByTagName("td"),n[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",va=0===n[0].offsetHeight,n[0].style.display="",n[1].style.display="none",P.reliableHiddenOffsets=va&&0===n[0].offsetHeight,m.innerHTML="",m.style.cssText="box-sizing:border-box;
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
P.boxSizing=4===m.offsetWidth,P.doesNotIncludeMarginInBodyOffset=1!==e.offsetTop,b.getComputedStyle&&(P.pixelPosition="1%"!==(b.getComputedStyle(m,null)||{

}).top,P.boxSizingReliable="4px"===(b.getComputedStyle(m,null)||{
width:"4px"
}).width,c=C.createElement("div"),c.style.cssText=m.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",c.style.marginRight=c.style.width="0",m.style.width="1px",m.appendChild(c),P.reliableMarginRight=!parseFloat((b.getComputedStyle(c,null)||{

}).marginRight)),
"undefined"!=typeof m.style.zoom&&(m.innerHTML="",m.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",P.inlineBlockNeedsLayout=3===m.offsetWidth,m.style.display="block",m.style.overflow="visible",m.innerHTML="<div></div>",m.firstChild.style.width="5px",P.shrinkWrapBlocks=3!==m.offsetWidth,l.style.zoom=1),e.removeChild(l))
}),ia.removeChild(I),Ha=ha=Ia=Ja=U=ia=I=null,P)
}Oc.support=cb;
var uc=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,tc=/([A-Z])/g;

e.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(e.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(b){
return b=b.nodeType?e.cache[b[e.expando]]:b[e.expando],!!b&&!f(b)
},data:function(b,m,n,d){
if(e.acceptData(b)){
var L,f,r=e.expando,p="string"==typeof m,g=b.nodeType,s=g?e.cache:b,t=g?b[r]:b[r]&&r;
if(t&&s[t]&&(d||s[t].data)||!(p&&n===c)){
t||(g?b[r]=t=e.deletedIds.pop()||e.guid++:t=r);
s[t]||(s[t]={

},
g||(s[t].toJSON=e.noop));
if("object"==typeof m||"function"==typeof m)d?s[t]=e.extend(s[t],m):s[t].data=e.extend(s[t].data,m);
return L=s[t],d||(L.data||(L.data={

}),L=L.data),n!==c&&(L[e.camelCase(m)]=n),p?(f=L[m],null==f&&(f=L[e.camelCase(m)])):f=L,f
}
}
},removeData:function(b,m,n){
if(e.acceptData(b)){
var c,d,B,r=b.nodeType,p=r?e.cache:b,g=r?b[e.expando]:e.expando;
if(p[g]){
if(m&&(c=n?p[g]:p[g].data)){
e.isArray(m)||(m in c?m=[m]:(m=e.camelCase(m),m in c?m=[m]:m=m.split(" ")));
d=0;
for(B=m.length;
d<B;
d++)delete c[m[d]];

if(!(n?f:e.isEmptyObject)(c))return
}if(n||!(delete p[g].data,!f(p[g])))r?e.cleanData([b],!0):e.support.deleteExpando||p!=p.window?delete p[g]:p[g]=null
}
}
},_data:function(b,m,c){
return e.data(b,m,c,!0)
},acceptData:function(b){
var m=b.nodeName&&e.noData[b.nodeName.toLowerCase()];
return!m||!0!==m&&b.getAttribute("classid")===m
}
});
e.fn.extend({
data:function(b,m){
var n,F,f,B,r,p=this[0],g=0,s=null;
if(b===c){
if(this.length&&(s=e.data(p),1===p.nodeType&&!e._data(p,"parsedAttrs"))){
f=p.attributes;
for(r=f.length;
g<
r;
g++)B=f[g].name,B.indexOf("data-")||(B=e.camelCase(B.substring(5)),d(p,B,s[B]));
e._data(p,"parsedAttrs",!0)
}return s
}return"object"==typeof b?this.each(function(){
e.data(this,b)
}):(n=b.split(".",2),n[1]=n[1]?"."+n[1]:"",F=n[1]+"!",e.access(this,function(m){
if(m===c)return s=this.triggerHandler("getData"+F,[n[0]]),s===c&&p&&(s=e.data(p,b),s=d(p,b,s)),s===c&&n[1]?this.data(n[0]):s;
n[1]=m;
this.each(function(){
var c=e(this);
c.triggerHandler("setData"+F,n);
e.data(this,b,m);
c.triggerHandler("changeData"+
F,n)
})
},null,m,1<arguments.length,null,!1))
},removeData:function(b){
return this.each(function(){
e.removeData(this,b)
})
}
});
e.extend({
queue:function(b,m,c){
var d;
if(b)return m=(m||"fx")+"queue",d=e._data(b,m),c&&(!d||e.isArray(c)?d=e._data(b,m,e.makeArray(c)):d.push(c)),d||[]
},dequeue:function(b,m){
m=m||"fx";
var c=e.queue(b,m),d=c.length,f=c.shift(),p=e._queueHooks(b,m),r=function(){
e.dequeue(b,m)
};
"inprogress"===f&&(f=c.shift(),d--);
f&&("fx"===m&&c.unshift("inprogress"),delete p.stop,f.call(b,r,p));

!d&&p&&p.empty.fire()
},_queueHooks:function(b,m){
var c=m+"queueHooks";
return e._data(b,c)||e._data(b,c,{
empty:e.Callbacks("once memory").add(function(){
e.removeData(b,m+"queue",!0);
e.removeData(b,c,!0)
})
})
}
});
e.fn.extend({
queue:function(b,m){
var n=2;
return"string"!=typeof b&&(m=b,b="fx",n--),arguments.length<n?e.queue(this[0],b):m===c?this:this.each(function(){
var c=e.queue(this,b,m);
e._queueHooks(this,b);
"fx"===b&&"inprogress"!==c[0]&&e.dequeue(this,b)
})
},dequeue:function(b){
return this.each(function(){
e.dequeue(this,
b)
})
},delay:function(b,m){
return b=e.fx?e.fx.speeds[b]||b:b,m=m||"fx",this.queue(m,function(m,c){
var e=setTimeout(m,b);
c.stop=function(){
clearTimeout(e)
}
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,m){
var n,d=1,f=e.Deferred(),p=this,r=this.length,g=function(){
--d||f.resolveWith(p,[p])
};
"string"!=typeof b&&(m=b,b=c);
for(b=b||"fx";
r--;
)(n=e._data(p[r],b+"queueHooks"))&&n.empty&&(d++,n.empty.add(g));
return g(),f.promise(m)
}
});
var ca,Lb,Mb,Nb=/[\t\r\n]/g,Pc=/\r/g,Qc=/^(?:button|input)$/i,
Rc=/^(?:button|input|object|select|textarea)$/i,Sc=/^a(?:rea|)$/i,Ob=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Pb=e.support.getSetAttribute;
e.fn.extend({
attr:function(b,m){
return e.access(this,e.attr,b,m,1<arguments.length)
},removeAttr:function(b){
return this.each(function(){
e.removeAttr(this,b)
})
},prop:function(b,m){
return e.access(this,e.prop,b,m,1<arguments.length)
},removeProp:function(b){
return b=e.propFix[b]||
b,this.each(function(){
try{
this[b]=c,delete this[b]
}catch(m){

}
})
},addClass:function(b){
var m,c,d,f,p,r,g;
if(e.isFunction(b))return this.each(function(m){
e(this).addClass(b.call(this,m,this.className))
});
if(b&&"string"==typeof b){
m=b.split(ga);
c=0;
for(d=this.length;
c<d;
c++)if(f=this[c],1===f.nodeType)if(!f.className&&1===m.length)f.className=b;
else{
p=" "+f.className+" ";
r=0;
for(g=m.length;
r<g;
r++)0>p.indexOf(" "+m[r]+" ")&&(p+=m[r]+" ");
f.className=e.trim(p)
}
}return this
},removeClass:function(b){
var m,
n,d,f,p,r,g;
if(e.isFunction(b))return this.each(function(m){
e(this).removeClass(b.call(this,m,this.className))
});
if(b&&"string"==typeof b||b===c){
m=(b||"").split(ga);
r=0;
for(g=this.length;
r<g;
r++)if(d=this[r],1===d.nodeType&&d.className){
n=(" "+d.className+" ").replace(Nb," ");
f=0;
for(p=m.length;
f<p;
f++)for(;
0<=n.indexOf(" "+m[f]+" ");
)n=n.replace(" "+m[f]+" "," ");
d.className=b?e.trim(n):""
}
}return this
},toggleClass:function(b,m){
var c=typeof b,d="boolean"==typeof m;
return e.isFunction(b)?this.each(function(c){
e(this).toggleClass(b.call(this,
c,this.className,m),m)
}):this.each(function(){
if("string"===c)for(var f,p=0,r=e(this),g=m,s=b.split(ga);
f=s[p++];
)g=d?g:!r.hasClass(f),r[g?"addClass":"removeClass"](f);
else if("undefined"===c||"boolean"===c)this.className&&e._data(this,"__className__",this.className),this.className=this.className||!1===b?"":e._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var m=0,c=this.length;
m<c;
m++)if(1===this[m].nodeType&&0<=(" "+this[m].className+" ").replace(Nb," ").indexOf(b))return!0;

return!1
},val:function(b){
var m,n,d,f=this[0];
if(arguments.length)return d=e.isFunction(b),this.each(function(n){
var r,f=e(this);
if(1===this.nodeType&&(d?r=b.call(this,n,f.val()):r=b,null==r?r="":"number"==typeof r?r+="":e.isArray(r)&&(r=e.map(r,function(b){
return null==b?"":b+""
})),m=e.valHooks[this.type]||e.valHooks[this.nodeName.toLowerCase()],!m||!("set"in m)||m.set(this,r,"value")===c))this.value=r
});
if(f)return m=e.valHooks[f.type]||e.valHooks[f.nodeName.toLowerCase()],m&&"get"in m&&(n=m.get(f,
"value"))!==c?n:(n=f.value,"string"==typeof n?n.replace(Pc,""):null==n?"":n)
}
});
e.extend({
valHooks:{
option:{
get:function(b){
var m=b.attributes.value;
return!m||m.specified?b.value:b.text
}
},select:{
get:function(b){
var m,c,d=b.selectedIndex,f=[],p=b.options,r="select-one"===b.type;
if(0>d)return null;
b=r?d:0;
for(c=r?d+1:p.length;
b<c;
b++)if(m=p[b],m.selected&&(e.support.optDisabled?!m.disabled:null===m.getAttribute("disabled"))&&(!m.parentNode.disabled||!e.nodeName(m.parentNode,"optgroup"))){
m=e(m).val();

if(r)return m;
f.push(m)
}return r&&!f.length&&p.length?e(p[d]).val():f
},set:function(b,m){
var c=e.makeArray(m);
return e(b).find("option").each(function(){
this.selected=0<=e.inArray(e(this).val(),c)
}),c.length||(b.selectedIndex=-1),c
}
}
},attrFn:{

},attr:function(b,m,n,d){
var f,p,r=b.nodeType;
if(b&&!(3===r||8===r||2===r)){
if(d&&e.isFunction(e.fn[m]))return e(b)[m](n);
if("undefined"==typeof b.getAttribute)return e.prop(b,m,n);
(d=1!==r||!e.isXMLDoc(b))&&(m=m.toLowerCase(),p=e.attrHooks[m]||(Ob.test(m)?Lb:
ca));
if(n!==c){
if(null===n){
e.removeAttr(b,m);
return
}return p&&"set"in p&&d&&(f=p.set(b,n,m))!==c?f:(b.setAttribute(m,n+""),n)
}return p&&"get"in p&&d&&null!==(f=p.get(b,m))?f:(f=b.getAttribute(m),null===f?c:f)
}
},removeAttr:function(b,m){
var c,d,f,p,r=0;
if(m&&1===b.nodeType)for(d=m.split(ga);
r<d.length;
r++)(f=d[r])&&(c=e.propFix[f]||f,p=Ob.test(f),p||e.attr(b,f,""),b.removeAttribute(Pb?f:c),p&&c in b&&(b[c]=!1))
},attrHooks:{
type:{
set:function(b,m){
if(Qc.test(b.nodeName)&&b.parentNode)e.error("type property can't be changed");

else if(!e.support.radioValue&&"radio"===m&&e.nodeName(b,"input")){
var c=b.value;
return b.setAttribute("type",m),c&&(b.value=c),m
}
}
},value:{
get:function(b,m){
return ca&&e.nodeName(b,"button")?ca.get(b,m):m in b?b.value:null
},set:function(b,m,c){
if(ca&&e.nodeName(b,"button"))return ca.set(b,m,c);
b.value=m
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",
usemap:"useMap",frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(b,m,n){
var d,f,p,r=b.nodeType;
if(b&&!(3===r||8===r||2===r))return p=1!==r||!e.isXMLDoc(b),p&&(m=e.propFix[m]||m,f=e.propHooks[m]),n!==c?f&&"set"in f&&(d=f.set(b,n,m))!==c?d:b[m]=n:f&&"get"in f&&null!==(d=f.get(b,m))?d:b[m]
},propHooks:{
tabIndex:{
get:function(b){
var m=b.getAttributeNode("tabindex");
return m&&m.specified?parseInt(m.value,10):Rc.test(b.nodeName)||Sc.test(b.nodeName)&&b.href?0:c
}
}
}
});
Lb={
get:function(b,
m){
var n,d=e.prop(b,m);
return!0===d||"boolean"!=typeof d&&(n=b.getAttributeNode(m))&&!1!==n.nodeValue?m.toLowerCase():c
},set:function(b,m,c){
var d;
return!1===m?e.removeAttr(b,c):(d=e.propFix[c]||c,d in b&&(b[d]=!0),b.setAttribute(c,c.toLowerCase())),c
}
};
Pb||(Mb={
name:!0,id:!0,coords:!0
},ca=e.valHooks.button={
get:function(b,m){
var n;
return n=b.getAttributeNode(m),n&&(Mb[m]?""!==n.value:n.specified)?n.value:c
},set:function(b,m,c){
var e=b.getAttributeNode(c);
return e||(e=C.createAttribute(c),b.setAttributeNode(e)),
e.value=m+""
}
},e.each(["width","height"],function(b,m){
e.attrHooks[m]=e.extend(e.attrHooks[m],{
set:function(b,l){
if(""===l)return b.setAttribute(m,"auto"),l
}
})
}),e.attrHooks.contenteditable={
get:ca.get,set:function(b,m,c){
""===m&&(m="false");
ca.set(b,m,c)
}
});
e.support.hrefNormalized||e.each(["href","src","width","height"],function(b,m){
e.attrHooks[m]=e.extend(e.attrHooks[m],{
get:function(b){
b=b.getAttribute(m,2);
return null===b?c:b
}
})
});
e.support.style||(e.attrHooks.style={
get:function(b){
return b.style.cssText.toLowerCase()||
c
},set:function(b,m){
return b.style.cssText=m+""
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
set:function(b,m){
if(e.isArray(m))return b.checked=0<=e.inArray(e(b).val(),m)
}
})
});
var eb=/^(?:textarea|input|select)$/i,Qb=/^([^\.]*|)(?:\.(.+)|)$/,Tc=/(?:^|\s)hover(\.\S+|)\b/,Uc=/^key/,Vc=/^(?:mouse|contextmenu)|click/,Rb=/^(?:focusinfocus|focusoutblur)$/,Sb=function(b){
return e.event.special.hover?b:b.replace(Tc,"mouseenter$1 mouseleave$1")
};
e.event={
add:function(b,m,n,d,f){
var p,r,g,s,t,u,q,x,y;
if(!(3===b.nodeType||8===b.nodeType||!m||!n||!(p=e._data(b)))){
n.handler&&(q=n,n=q.handler,f=q.selector);

n.guid||(n.guid=e.guid++);
(g=p.events)||(p.events=g={

});
(r=p.handle)||(p.handle=r=function(b){
return"undefined"!=typeof e&&(!b||e.event.triggered!==b.type)?e.event.dispatch.apply(r.elem,arguments):c
},r.elem=b);
m=e.trim(Sb(m)).split(" ");
for(p=0;
p<m.length;
p++){
s=Qb.exec(m[p])||[];
t=s[1];
u=(s[2]||"").split(".").sort();
y=e.event.special[t]||{

};
t=(f?y.delegateType:y.bindType)||t;
y=e.event.special[t]||{

};
s=e.extend({
type:t,origType:s[1],data:d,handler:n,guid:n.guid,selector:f,needsContext:f&&e.expr.match.needsContext.test(f),
namespace:u.join(".")
},q);
x=g[t];
if(!x&&(x=g[t]=[],x.delegateCount=0,!y.setup||!1===y.setup.call(b,d,u,r)))b.addEventListener?b.addEventListener(t,r,!1):b.attachEvent&&b.attachEvent("on"+t,r);
y.add&&(y.add.call(b,s),s.handler.guid||(s.handler.guid=n.guid));
f?x.splice(x.delegateCount++,0,s):x.push(s);
e.event.global[t]=!0
}b=null
}
},global:{

},remove:function(b,m,c,d,f){
var p,r,g,s,t,u,q,x,y,A,v=e.hasData(b)&&e._data(b);
if(v&&(q=v.events)){
m=e.trim(Sb(m||"")).split(" ");
for(p=0;
p<m.length;
p++)if(r=Qb.exec(m[p])||
[],g=s=r[1],r=r[2],g){
x=e.event.special[g]||{

};
g=(d?x.delegateType:x.bindType)||g;
y=q[g]||[];
t=y.length;
r=r?RegExp("(^|\\.)"+r.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(u=0;
u<y.length;
u++)A=y[u],(f||s===A.origType)&&(!c||c.guid===A.guid)&&(!r||r.test(A.namespace))&&(!d||d===A.selector||"**"===d&&A.selector)&&(y.splice(u--,1),A.selector&&y.delegateCount--,x.remove&&x.remove.call(b,A));
0===y.length&&t!==y.length&&((!x.teardown||!1===x.teardown.call(b,r,v.handle))&&e.removeEvent(b,
g,v.handle),delete q[g])
}else for(g in q)e.event.remove(b,g+m[p],c,d,!0);
e.isEmptyObject(q)&&(delete v.handle,e.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(l,m,n,d){
if(!n||3!==n.nodeType&&8!==n.nodeType){
var f,p,r,g,s,t,u,q=l.type||l;
g=[];
if(!Rb.test(q+e.event.triggered)&&(0<=q.indexOf("!")&&(q=q.slice(0,-1),f=!0),0<=q.indexOf(".")&&(g=q.split("."),q=g.shift(),g.sort()),n&&!e.event.customEvent[q]||e.event.global[q]))if(l="object"==typeof l?l[e.expando]?
l:new e.Event(q,l):new e.Event(q),l.type=q,l.isTrigger=!0,l.exclusive=f,l.namespace=g.join("."),l.namespace_re=l.namespace?RegExp("(^|\\.)"+g.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,g=0>q.indexOf(":")?"on"+q:"",n){
if(l.result=c,l.target||(l.target=n),m=null!=m?e.makeArray(m):[],m.unshift(l),s=e.event.special[q]||{

},!(s.trigger&&!1===s.trigger.apply(n,m))){
u=[[n,s.bindType||q]];
if(!d&&!s.noBubble&&!e.isWindow(n)){
p=s.delegateType||q;
f=Rb.test(p+q)?n:n.parentNode;
for(r=n;
f;
f=f.parentNode)u.push([f,p]),
r=f;
r===(n.ownerDocument||C)&&u.push([r.defaultView||r.parentWindow||b,p])
}for(p=0;
p<u.length&&!l.isPropagationStopped();
p++)f=u[p][0],l.type=u[p][1],(t=(e._data(f,"events")||{

})[l.type]&&e._data(f,"handle"))&&t.apply(f,m),(t=g&&f[g])&&e.acceptData(f)&&t.apply&&!1===t.apply(f,m)&&l.preventDefault();
return l.type=q,!d&&!l.isDefaultPrevented()&&(!s._default||!1===s._default.apply(n.ownerDocument,m))&&("click"!==q||!e.nodeName(n,"a"))&&e.acceptData(n)&&g&&n[q]&&("focus"!==q&&"blur"!==q||0!==l.target.offsetWidth)&&
!e.isWindow(n)&&(r=n[g],r&&(n[g]=null),e.event.triggered=q,n[q](),e.event.triggered=c,r&&(n[g]=r)),l.result
}
}else for(p in n=e.cache,n)n[p].events&&n[p].events[q]&&e.event.trigger(l,m,n[p].handle.elem,!0)
}
},dispatch:function(l){
l=e.event.fix(l||b.event);
var m,n,d,f,p,r,g=(e._data(this,"events")||{

})[l.type]||[],s=g.delegateCount,t=aa.call(arguments),q=!l.exclusive&&!l.namespace,u=e.event.special[l.type]||{

},x=[];
t[0]=l;
l.delegateTarget=this;
if(!(u.preDispatch&&!1===u.preDispatch.call(this,l))){
if(s&&
(!l.button||"click"!==l.type))for(n=l.target;
n!=this;
n=n.parentNode||this)if(!0!==n.disabled||"click"!==l.type){
f={

};
p=[];
for(m=0;
m<s;
m++)d=g[m],r=d.selector,f[r]===c&&(f[r]=d.needsContext?0<=e(r,this).index(n):e.find(r,this,null,[n]).length),f[r]&&p.push(d);
p.length&&x.push({
elem:n,matches:p
})
}g.length>s&&x.push({
elem:this,matches:g.slice(s)
});
for(m=0;
m<x.length&&!l.isPropagationStopped();
m++){
f=x[m];
l.currentTarget=f.elem;
for(n=0;
n<f.matches.length&&!l.isImmediatePropagationStopped();
n++)if(d=f.matches[n],
q||!l.namespace&&!d.namespace||l.namespace_re&&l.namespace_re.test(d.namespace))l.data=d.data,l.handleObj=d,d=((e.event.special[d.origType]||{

}).handle||d.handler).apply(f.elem,t),d!==c&&(l.result=d,!1===d&&(l.preventDefault(),l.stopPropagation()))
}return u.postDispatch&&u.postDispatch.call(this,l),l.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,m){
return null==b.which&&(b.which=null!=m.charCode?m.charCode:m.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,m){
var n,e,d,f=m.button,p=m.fromElement;
return null==b.pageX&&null!=m.clientX&&(n=b.target.ownerDocument||C,e=n.documentElement,d=n.body,b.pageX=m.clientX+(e&&e.scrollLeft||d&&d.scrollLeft||0)-(e&&e.clientLeft||
d&&d.clientLeft||0),b.pageY=m.clientY+(e&&e.scrollTop||d&&d.scrollTop||0)-(e&&e.clientTop||d&&d.clientTop||0)),!b.relatedTarget&&p&&(b.relatedTarget=p===b.target?m.toElement:p),!b.which&&f!==c&&(b.which=f&1?1:f&2?3:f&4?2:0),b
}
},fix:function(b){
if(b[e.expando])return b;
var m,c,d=b,f=e.event.fixHooks[b.type]||{

},p=f.props?this.props.concat(f.props):this.props;
b=e.Event(d);
for(m=p.length;
m;
)c=p[--m],b[c]=d[c];
return b.target||(b.target=d.srcElement||C),3===b.target.nodeType&&(b.target=b.target.parentNode),
b.metaKey=!!b.metaKey,f.filter?f.filter(b,d):b
},special:{
load:{
noBubble:!0
},focus:{
delegateType:"focusin"
},blur:{
delegateType:"focusout"
},beforeunload:{
setup:function(b,m,c){
e.isWindow(this)&&(this.onbeforeunload=c)
},teardown:function(b,m){
this.onbeforeunload===m&&(this.onbeforeunload=null)
}
}
},simulate:function(b,m,c,d){
b=e.extend(new e.Event,c,{
type:b,isSimulated:!0,originalEvent:{

}
});
d?e.event.trigger(b,null,m):e.event.dispatch.call(m,b);
b.isDefaultPrevented()&&c.preventDefault()
}
};
e.event.handle=
e.event.dispatch;
e.removeEvent=C.removeEventListener?function(b,m,c){
b.removeEventListener&&b.removeEventListener(m,c,!1)
}:function(b,m,c){
m="on"+m;
b.detachEvent&&("undefined"==typeof b[m]&&(b[m]=null),b.detachEvent(m,c))
};
e.Event=function(b,m){
if(this instanceof e.Event)b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||!1===b.returnValue||b.getPreventDefault&&b.getPreventDefault()?q:g):this.type=b,m&&e.extend(this,m),this.timeStamp=b&&b.timeStamp||e.now(),
this[e.expando]=!0;
else return new e.Event(b,m)
};
e.Event.prototype={
preventDefault:function(){
this.isDefaultPrevented=q;
var b=this.originalEvent;
b&&(b.preventDefault?b.preventDefault():b.returnValue=!1)
},stopPropagation:function(){
this.isPropagationStopped=q;
var b=this.originalEvent;
b&&(b.stopPropagation&&b.stopPropagation(),b.cancelBubble=!0)
},stopImmediatePropagation:function(){
this.isImmediatePropagationStopped=q;
this.stopPropagation()
},isDefaultPrevented:g,isPropagationStopped:g,isImmediatePropagationStopped:g
};

e.each({
mouseenter:"mouseover",mouseleave:"mouseout"
},function(b,m){
e.event.special[b]={
delegateType:m,bindType:m,handle:function(b){
var l,c=b.relatedTarget,d=b.handleObj;
if(!c||c!==this&&!e.contains(this,c))b.type=d.origType,l=d.handler.apply(this,arguments),b.type=m;
return l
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
if(eb.test(this.nodeName)){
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
eb.test(b.nodeName)&&!e._data(b,"_change_attached")&&(e.event.add(b,"change._change",function(b){
this.parentNode&&!b.isSimulated&&!b.isTrigger&&
e.event.simulate("change",this.parentNode,b,!0)
}),e._data(b,"_change_attached",!0))
})
},handle:function(b){
var m=b.target;
if(this!==m||b.isSimulated||b.isTrigger||"radio"!==m.type&&"checkbox"!==m.type)return b.handleObj.handler.apply(this,arguments)
},teardown:function(){
return e.event.remove(this,"._change"),!eb.test(this.nodeName)
}
});
e.support.focusinBubbles||e.each({
focus:"focusin",blur:"focusout"
},function(b,m){
var c=0,d=function(b){
e.event.simulate(m,b.target,e.event.fix(b),!0)
};
e.event.special[m]=
{
setup:function(){
0===c++&&C.addEventListener(b,d,!0)
},teardown:function(){
0===--c&&C.removeEventListener(b,d,!0)
}
}
});
e.fn.extend({
on:function(b,m,n,d,f){
var p,r;
if("object"==typeof b){
"string"!=typeof m&&(n=n||m,m=c);
for(r in b)this.on(r,m,n,b[r],f);
return this
}null==n&&null==d?(d=m,n=m=c):null==d&&("string"==typeof m?(d=n,n=c):(d=n,n=m,m=c));
if(!1===d)d=g;
else if(!d)return this;
return 1===f&&(p=d,d=function(b){
return e().off(b),p.apply(this,arguments)
},d.guid=p.guid||(p.guid=e.guid++)),this.each(function(){
e.event.add(this,
b,d,n,m)
})
},one:function(b,m,c,e){
return this.on(b,m,c,e,1)
},off:function(b,m,n){
var d,f;
if(b&&b.preventDefault&&b.handleObj)return d=b.handleObj,e(b.delegateTarget).off(d.namespace?d.origType+"."+d.namespace:d.origType,d.selector,d.handler),this;
if("object"==typeof b){
for(f in b)this.off(f,m,b[f]);
return this
}if(!1===m||"function"==typeof m)n=m,m=c;
return!1===n&&(n=g),this.each(function(){
e.event.remove(this,b,n,m)
})
},bind:function(b,m,c){
return this.on(b,null,m,c)
},unbind:function(b,m){
return this.off(b,
null,m)
},live:function(b,m,c){
return e(this.context).on(b,this.selector,m,c),this
},die:function(b,c){
return e(this.context).off(b,this.selector||"**",c),this
},delegate:function(b,c,n,e){
return this.on(c,b,n,e)
},undelegate:function(b,c,n){
return 1===arguments.length?this.off(b,"**"):this.off(c,b||"**",n)
},trigger:function(b,c){
return this.each(function(){
e.event.trigger(b,c,this)
})
},triggerHandler:function(b,c){
if(this[0])return e.event.trigger(b,c,this[0],!0)
},toggle:function(b){
var c=arguments,n=
b.guid||e.guid++,d=0,f=function(n){
var f=(e._data(this,"lastToggle"+b.guid)||0)%d;
return e._data(this,"lastToggle"+b.guid,f+1),n.preventDefault(),c[f].apply(this,arguments)||!1
};
for(f.guid=n;
d<c.length;
)c[d++].guid=n;
return this.click(f)
},hover:function(b,c){
return this.mouseenter(b).mouseleave(c||b)
}
});
e.each("blur focus focusin focusout load resize scroll unload click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup error contextmenu".split(" "),
function(b,c){
e.fn[c]=function(b,l){
return null==l&&(l=b,b=null),0<arguments.length?this.on(c,null,b,l):this.trigger(c)
};
Uc.test(c)&&(e.event.fixHooks[c]=e.event.keyHooks);
Vc.test(c)&&(e.event.fixHooks[c]=e.event.mouseHooks)
});
var Wc=b,E=function(b,c,n,e){
n=n||[];
c=c||X;
var d,f,p,g,s=c.nodeType;
if(!b||"string"!=typeof b)return n;
if(1!==s&&9!==s)return[];
p=La(c);
if(!p&&!e&&(d=Xc.exec(b)))if(g=d[1])if(9===s){
f=c.getElementById(g);
if(!f||!f.parentNode)return n;
if(f.id===g)return n.push(f),n
}else{
if(c.ownerDocument&&
(f=c.ownerDocument.getElementById(g))&&Tb(c,f)&&f.id===g)return n.push(f),n
}else{
if(d[2])return pa.apply(n,qa.call(c.getElementsByTagName(b),0)),n;
if((g=d[3])&&Ub&&c.getElementsByClassName)return pa.apply(n,qa.call(c.getElementsByClassName(g),0)),n
}return fb(b.replace(Ma,"$1"),c,n,e,p)
},wa=function(b){
return function(c){
return"input"===c.nodeName.toLowerCase()&&c.type===b
}
},Vb=function(b){
return function(c){
var n=c.nodeName.toLowerCase();
return("input"===n||"button"===n)&&c.type===b
}
},ja=function(b){
return Y(function(c){
return c=
+c,Y(function(n,e){
for(var d,f=b([],n.length,c),p=f.length;
p--;
)n[d=f[p]]&&(n[d]=!(e[d]=n[d]))
})
})
},Na=function(b,c,e){
if(b===c)return e;
for(b=b.nextSibling;
b;
){
if(b===c)return-1;
b=b.nextSibling
}return 1
},Pa=function(b,c){
var e,d,f,p,r,g,s;
if(r=Wb[O][b])return c?0:r.slice(0);
r=b;
g=[];
for(s=G.preFilter;
r;
){
if(!e||(d=Yc.exec(r)))d&&(r=r.slice(d[0].length)),g.push(f=[]);
e=!1;
if(d=Zc.exec(r))f.push(e=new Xb(d.shift())),r=r.slice(e.length),e.type=d[0].replace(Ma," ");
for(p in G.filter)(d=Oa[p].exec(r))&&
(!s[p]||(d=s[p](d,X,!0)))&&(f.push(e=new Xb(d.shift())),r=r.slice(e.length),e.type=p,e.matches=d);
if(!e)break
}return c?r.length:r?E.error(b):Wb(b,g).slice(0)
},hb=function(b,c,e){
var d=c.dir,f=e&&"parentNode"===c.dir,p=$c++;
return c.first?function(c,m,e){
for(;
c=c[d];
)if(f||1===c.nodeType)return b(c,m,e)
}:function(c,m,e){
if(e)for(;
c=c[d];
){
if((f||1===c.nodeType)&&b(c,m,e))return c
}else for(var n,g=xa+" "+p+" ",s=g+gb;
c=c[d];
)if(f||1===c.nodeType){
if((n=c[O])===s)return c.sizset;
if("string"==typeof n&&
0===n.indexOf(g)){
if(c.sizset)return c
}else{
c[O]=s;
if(b(c,m,e))return c.sizset=!0,c;
c.sizset=!1
}
}
}
},ib=function(b){
return 1<b.length?function(c,e,d){
for(var f=b.length;
f--;
)if(!b[f](c,e,d))return!1;
return!0
}:b[0]
},Qa=function(b,c,e,d,f){
for(var p,r=[],g=0,s=b.length,t=null!=c;
g<s;
g++)if(p=b[g])if(!e||e(p,d,f))r.push(p),t&&c.push(g);
return r
},jb=function(b,c,e,d,f,p){
return d&&!d[O]&&(d=jb(d)),f&&!f[O]&&(f=jb(f,p)),Y(function(p,g,s,B){
if(!p||!f){
var t,q,u=[],x=[],y=g.length;
if(!(q=p)){
q=c||"*";
var A=
s.nodeType?[s]:s,v=[];
t=0;
for(var z=A.length;
t<z;
t++)E(q,A[t],v,p);
q=v
}A=b&&(p||!c)?Qa(q,u,b,s,B):q;
v=e?f||(p?b:y||d)?[]:g:A;
e&&e(A,v,s,B);
if(d){
q=Qa(v,x);
d(q,[],s,B);
for(s=q.length;
s--;
)if(t=q[s])v[x[s]]=!(A[x[s]]=t)
}if(p)for(s=b&&v.length;
s--;
){
if(t=v[s])p[u[s]]=!(g[u[s]]=t)
}else v=Qa(v===g?v.splice(y,v.length):v),f?f(null,g,v,B):pa.apply(g,v)
}
})
},kb=function(b){
var c,e,d,f=b.length,p=G.relative[b[0].type];
e=p||G.relative[" "];
for(var r=p?1:0,g=hb(function(b){
return b===c
},e,!0),s=hb(function(b){
return-1<
Yb.call(c,b)
},e,!0),t=[function(b,l,e){
return!p&&(e||l!==Ra)||((c=l).nodeType?g(b,l,e):s(b,l,e))
}];
r<f;
r++)if(e=G.relative[b[r].type])t=[hb(ib(t),e)];
else{
e=G.filter[b[r].type].apply(null,b[r].matches);
if(e[O]){
for(d=++r;
d<f&&!G.relative[b[d].type];
d++);
return jb(1<r&&ib(t),1<r&&b.slice(0,r-1).join("").replace(Ma,"$1"),e,r<d&&kb(b.slice(r,d)),d<f&&kb(b=b.slice(d)),d<f&&b.join(""))
}t.push(e)
}return ib(t)
},fb=function(b,c,e,d,f){
var p,r,g,s,t=Pa(b);
if(!d&&1===t.length){
r=t[0]=t[0].slice(0);
if(2<r.length&&
"ID"===(g=r[0]).type&&9===c.nodeType&&!f&&G.relative[r[1].type]){
c=G.find.ID(g.matches[0].replace(ka,""),c,f)[0];
if(!c)return e;
b=b.slice(r.shift().length)
}for(p=Oa.POS.test(b)?-1:r.length-1;
0<=p;
p--){
g=r[p];
if(G.relative[s=g.type])break;
if(s=G.find[s])if(d=s(g.matches[0].replace(ka,""),lb.test(r[0].type)&&c.parentNode||c,f)){
r.splice(p,1);
b=d.length&&r.join("");
if(!b)return pa.apply(e,qa.call(d,0)),e;
break
}
}
}return mb(b,t)(d,c,f,e,lb.test(b)),e
},Zb=function(){

},gb,nb,G,Sa,La,Tb,mb,ob,ya,Ra,$b=!0,
O=("sizcache"+Math.random()).replace(".",""),Xb=String,X=Wc.document,W=X.documentElement,xa=0,$c=0,ad=[].pop,pa=[].push,qa=[].slice,Yb=[].indexOf||function(b){
for(var c=0,e=this.length;
c<e;
c++)if(this[c]===b)return c;
return-1
},Y=function(b,c){
return b[O]=null==c||c,b
},pb=function(){
var b={

},c=[];
return Y(function(e,d){
return c.push(e)>G.cacheLength&&delete b[c.shift()],b[e]=d
},b)
},ac=pb(),Wb=pb(),bc=pb(),cc="\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)[\\x20\\t\\r\\n\\f]*(?:([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|("+
"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w#")+")|)|)[\\x20\\t\\r\\n\\f]*\\]",qb=":((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)(?:\\((?:(['\"])((?:\\\\.|[^\\\\])*?)\\2|([^()[\\]]*|(?:(?:"+cc+")|[^:]|\\\\.)*|.*))\\)|)",Ma=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,Yc=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,Zc=/^[\x20\t\r\n\f]*([\x20\t\r\n\f>+~])[\x20\t\r\n\f]*/,bd=RegExp(qb),Xc=/^(?:#([\w\-]+)|(\w+)|\.([\w\-]+))$/,lb=/[\x20\t\r\n\f]*[+~]/,cd=/h\d/i,dd=/input|select|textarea|button/i,ka=/\\(?!\\)/g,
Oa={
ID:/^#((?:\\.|[-\w]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[-\w]|[^\x00-\xa0])+)/,NAME:/^\[name=['"]?((?:\\.|[-\w]|[^\x00-\xa0])+)['"]?\]/,TAG:RegExp("^("+"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w*")+")"),ATTR:RegExp("^"+cc),PSEUDO:RegExp("^"+qb),POS:/:(even|odd|eq|gt|lt|nth|first|last)(?:\([\x20\t\r\n\f]*((?:-\d)?\d*)[\x20\t\r\n\f]*\)|)(?=[^-]|$)/i,CHILD:RegExp("^:(only|nth|first|last)-child(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)",
"i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)","i")
},da=function(b){
var c=X.createElement("div");
try{
return b(c)
}catch(e){
return!1
}finally{

}
},ed=da(function(b){
return b.appendChild(X.createComment("")),!b.getElementsByTagName("*").length
}),fd=da(function(b){
return b.innerHTML="<a href='#'></a>",b.firstChild&&"undefined"!==typeof b.firstChild.getAttribute&&"#"===b.firstChild.getAttribute("href")
}),
gd=da(function(b){
b.innerHTML="<select></select>";
b=typeof b.lastChild.getAttribute("multiple");
return"boolean"!==b&&"string"!==b
}),Ub=da(function(b){
return b.innerHTML="<div class='hidden e'></div><div class='hidden'></div>",!b.getElementsByClassName||!b.getElementsByClassName("e").length?!1:(b.lastChild.className="e",2===b.getElementsByClassName("e").length)
}),hd=da(function(b){
b.id=O+0;
b.innerHTML="<a name='"+O+"'></a><div name='"+O+"'></div>";
W.insertBefore(b,W.firstChild);
var c=X.getElementsByName&&
X.getElementsByName(O).length===2+X.getElementsByName(O+0).length;
return nb=!X.getElementById(O),W.removeChild(b),c
});
try{
qa.call(W.childNodes,0)[0].nodeType
}catch(Rd){
qa=function(b){
for(var c,e=[];
c=this[b];
b++)e.push(c);
return e
}
}E.matches=function(b,c){
return E(b,null,null,c)
};
E.matchesSelector=function(b,c){
return 0<E(c,null,null,[b]).length
};
Sa=E.getText=function(b){
var c,e="",d=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=
b.nextSibling)e+=Sa(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[d];
d++)e+=Sa(c);
return e
};
La=E.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Tb=E.contains=W.contains?function(b,c){
var e=9===b.nodeType?b.documentElement:b,d=c&&c.parentNode;
return b===d||!(!d||!(1===d.nodeType&&e.contains&&e.contains(d)))
}:W.compareDocumentPosition?function(b,c){
return c&&!!(b.compareDocumentPosition(c)&16)
}:function(b,c){
for(;
c=c.parentNode;
)if(c===b)return!0;

return!1
};
E.attr=function(b,c){
var e,d=La(b);
return d||(c=c.toLowerCase()),(e=G.attrHandle[c])?e(b):d||gd?b.getAttribute(c):(e=b.getAttributeNode(c),e?"boolean"==typeof b[c]?b[c]?c:null:e.specified?e.value:null:null)
};
G=E.selectors={
cacheLength:50,createPseudo:Y,match:Oa,attrHandle:fd?{

}:{
href:function(b){
return b.getAttribute("href",2)
},type:function(b){
return b.getAttribute("type")
}
},find:{
ID:nb?function(b,c,e){
if("undefined"!==typeof c.getElementById&&!e)return(b=c.getElementById(b))&&b.parentNode?
[b]:[]
}:function(b,c,e){
if("undefined"!==typeof c.getElementById&&!e)return(c=c.getElementById(b))?c.id===b||"undefined"!==typeof c.getAttributeNode&&c.getAttributeNode("id").value===b?[c]:void 0:[]
},TAG:ed?function(b,c){
if("undefined"!==typeof c.getElementsByTagName)return c.getElementsByTagName(b)
}:function(b,c){
var e=c.getElementsByTagName(b);
if("*"===b){
for(var d,f=[],p=0;
d=e[p];
p++)1===d.nodeType&&f.push(d);
return f
}return e
},NAME:hd&&function(b,c){
if("undefined"!==typeof c.getElementsByName)return c.getElementsByName(name)
},
CLASS:Ub&&function(b,c,e){
if("undefined"!==typeof c.getElementsByClassName&&!e)return c.getElementsByClassName(b)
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
return b[1]=b[1].replace(ka,""),b[3]=(b[4]||b[5]||"").replace(ka,""),"~="===b[2]&&(b[3]=" "+b[3]+" "),b.slice(0,4)
},CHILD:function(b){
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||E.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&E.error(b[0]),b
},PSEUDO:function(b){
var c,e;
if(Oa.CHILD.test(b[0]))return null;
if(b[3])b[2]=b[3];
else if(c=b[4])bd.test(c)&&(e=Pa(c,!0))&&(e=c.indexOf(")",c.length-e)-c.length)&&(c=c.slice(0,e),b[0]=b[0].slice(0,e)),b[2]=c;
return b.slice(0,3)
}
},filter:{
ID:nb?function(b){
return b=b.replace(ka,""),function(c){
return c.getAttribute("id")===b
}
}:function(b){
return b=b.replace(ka,""),function(c){
return(c="undefined"!==typeof c.getAttributeNode&&
c.getAttributeNode("id"))&&c.value===b
}
},TAG:function(b){
return"*"===b?function(){
return!0
}:(b=b.replace(ka,"").toLowerCase(),function(c){
return c.nodeName&&c.nodeName.toLowerCase()===b
})
},CLASS:function(b){
var c=ac[O][b];
return c||(c=ac(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
return c.test(b.className||"undefined"!==typeof b.getAttribute&&b.getAttribute("class")||"")
}
},ATTR:function(b,c,e){
return function(d){
d=E.attr(d,b);
return null==d?"!="===c:c?(d+="","="===
c?d===e:"!="===c?d!==e:"^="===c?e&&0===d.indexOf(e):"*="===c?e&&-1<d.indexOf(e):"$="===c?e&&d.substr(d.length-e.length)===e:"~="===c?-1<(" "+d+" ").indexOf(e):"|="===c?d===e||d.substr(0,e.length+1)===e+"-":!1):!0
}
},CHILD:function(b,c,e,d){
return"nth"===b?function(b){
var c,l;
c=b.parentNode;
if(1===e&&0===d)return!0;
if(c){
l=0;
for(c=c.firstChild;
c&&!(1===c.nodeType&&(l++,b===c));
c=c.nextSibling);

}return l-=d,l===e||0===l%e&&0<=l/e
}:function(c){
var e=c;
switch(b){
case "only":case "first":for(;
e=e.previousSibling;
)if(1===
e.nodeType)return!1;
if("first"===b)return!0;
e=c;
case "last":for(;
e=e.nextSibling;
)if(1===e.nodeType)return!1;
return!0
}
}
},PSEUDO:function(b,c){
var e,d=G.pseudos[b]||G.setFilters[b.toLowerCase()]||E.error("unsupported pseudo: "+b);
return d[O]?d(c):1<d.length?(e=[b,b,"",c],G.setFilters.hasOwnProperty(b.toLowerCase())?Y(function(b,l){
for(var e,n=d(b,c),f=n.length;
f--;
)e=Yb.call(b,n[f]),b[e]=!(l[e]=n[f])
}):function(b){
return d(b,0,e)
}):d
}
},pseudos:{
not:Y(function(b){
var c=[],e=[],d=mb(b.replace(Ma,"$1"));

return d[O]?Y(function(b,c,l,e){
e=d(b,null,e,[]);
for(var m=b.length;
m--;
)if(l=e[m])b[m]=!(c[m]=l)
}):function(b,l,f){
return c[0]=b,d(c,null,f,e),!e.pop()
}
}),has:Y(function(b){
return function(c){
return 0<E(b,c).length
}
}),contains:Y(function(b){
return function(c){
return-1<(c.textContent||c.innerText||Sa(c)).indexOf(b)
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
return!G.pseudos.empty(b)
},empty:function(b){
var c;
for(b=b.firstChild;
b;
){
if("@"<b.nodeName||3===(c=b.nodeType)||4===c)return!1;
b=b.nextSibling
}return!0
},header:function(b){
return cd.test(b.nodeName)
},text:function(b){
var c,e;
return"input"===b.nodeName.toLowerCase()&&"text"===(c=b.type)&&(null==(e=b.getAttribute("type"))||e.toLowerCase()===c)
},radio:wa("radio"),checkbox:wa("checkbox"),
file:wa("file"),password:wa("password"),image:wa("image"),submit:Vb("submit"),reset:Vb("reset"),button:function(b){
var c=b.nodeName.toLowerCase();
return"input"===c&&"button"===b.type||"button"===c
},input:function(b){
return dd.test(b.nodeName)
},focus:function(b){
var c=b.ownerDocument;
return b===c.activeElement&&(!c.hasFocus||c.hasFocus())&&(!!b.type||!!b.href)
},active:function(b){
return b===b.ownerDocument.activeElement
},first:ja(function(){
return[0]
}),last:ja(function(b,c){
return[c-1]
}),eq:ja(function(b,
c,e){
return[0>e?e+c:e]
}),even:ja(function(b,c){
for(var e=0;
e<c;
e+=2)b.push(e);
return b
}),odd:ja(function(b,c){
for(var e=1;
e<c;
e+=2)b.push(e);
return b
}),lt:ja(function(b,c,e){
for(c=0>e?e+c:e;
0<=--c;
)b.push(c);
return b
}),gt:ja(function(b,c,e){
for(e=0>e?e+c:e;
++e<c;
)b.push(e);
return b
})
}
};
ob=W.compareDocumentPosition?function(b,c){
return b===c?(ya=!0,0):(!b.compareDocumentPosition||!c.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(c)&4)?-1:1
}:function(b,c){
if(b===c)return ya=
!0,0;
if(b.sourceIndex&&c.sourceIndex)return b.sourceIndex-c.sourceIndex;
var e,d,f=[],p=[];
e=b.parentNode;
d=c.parentNode;
var g=e;
if(e===d)return Na(b,c);
if(!e)return-1;
if(!d)return 1;
for(;
g;
)f.unshift(g),g=g.parentNode;
for(g=d;
g;
)p.unshift(g),g=g.parentNode;
e=f.length;
d=p.length;
for(g=0;
g<e&&g<d;
g++)if(f[g]!==p[g])return Na(f[g],p[g]);
return g===e?Na(b,p[g],-1):Na(f[g],c,1)
};
[0,0].sort(ob);
$b=!ya;
E.uniqueSort=function(b){
var c,e=1;
ya=$b;
b.sort(ob);
if(ya)for(;
c=b[e];
e++)c===b[e-1]&&b.splice(e--,1);

return b
};
E.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
mb=E.compile=function(b,c){
var e,d=[],f=[],p=bc[O][b];
if(!p){
c||(c=Pa(b));
for(e=c.length;
e--;
)p=kb(c[e]),p[O]?d.push(p):f.push(p);
var g=0<d.length,s=0<f.length,t=function(b,c,e,l,m){
var n,p,B=[],q=0,u="0",x=b&&[],y=null!=m,A=Ra,v=b||s&&G.find.TAG("*",m&&c.parentNode||c),z=xa+=null==A?1:Math.E;
for(y&&(Ra=c!==X&&c,gb=t.el);
null!=(m=v[u]);
u++){
if(s&&m){
for(n=0;
p=f[n];
n++)if(p(m,c,e)){
l.push(m);
break
}y&&(xa=z,gb=
++t.el)
}g&&((m=!p&&m)&&q--,b&&x.push(m))
}q+=u;
if(g&&u!==q){
for(n=0;
p=d[n];
n++)p(x,B,c,e);
if(b){
if(0<q)for(;
u--;
)!x[u]&&!B[u]&&(B[u]=ad.call(l));
B=Qa(B)
}pa.apply(l,B);
y&&!b&&0<B.length&&1<q+d.length&&E.uniqueSort(l)
}return y&&(xa=z,Ra=A),x
};
e=(t.el=0,g?Y(t):t);
p=bc(b,e)
}return p
};
if(X.querySelectorAll){
var dc,id=fb,jd=/'|\\/g,kd=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,Z=[":focus"],Ta=[":active",":focus"],Ua=W.matchesSelector||W.mozMatchesSelector||W.webkitMatchesSelector||W.oMatchesSelector||
W.msMatchesSelector;
da(function(b){
b.innerHTML="<select><option selected=''></option></select>";
b.querySelectorAll("[selected]").length||Z.push("\\[[\\x20\\t\\r\\n\\f]*(?:checked|disabled|ismap|multiple|readonly|selected|value)");
b.querySelectorAll(":checked").length||Z.push(":checked")
});
da(function(b){
b.innerHTML="<p test=''></p>";
b.querySelectorAll("[test^='']").length&&Z.push("[*^$]=[\\x20\\t\\r\\n\\f]*(?:\"\"|'')");
b.innerHTML="<input type='hidden'/>";
b.querySelectorAll(":enabled").length||Z.push(":enabled",
":disabled")
});
Z=RegExp(Z.join("|"));
fb=function(b,c,e,d,f){
if(!d&&!f&&(!Z||!Z.test(b))){
var p,g,s=!0,t=O;
g=c;
p=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
p=Pa(b);
(s=c.getAttribute("id"))?t=s.replace(jd,"\\$&"):c.setAttribute("id",t);
t="[id='"+t+"'] ";
for(g=p.length;
g--;
)p[g]=t+p[g].join("");
g=lb.test(b)&&c.parentNode||c;
p=p.join(",")
}if(p)try{
return pa.apply(e,qa.call(g.querySelectorAll(p),0)),e
}catch(q){

}finally{
s||c.removeAttribute("id")
}
}return id(b,c,e,d,f)
};
Ua&&
(da(function(b){
dc=Ua.call(b,"div");
try{
Ua.call(b,"[test!='']:sizzle"),Ta.push("!=",qb)
}catch(c){

}
}),Ta=RegExp(Ta.join("|")),E.matchesSelector=function(b,c){
c=c.replace(kd,"='$1']");
if(!La(b)&&!Ta.test(c)&&(!Z||!Z.test(c)))try{
var e=Ua.call(b,c);
if(e||dc||b.document&&11!==b.document.nodeType)return e
}catch(d){

}return 0<E(c,null,null,[b]).length
})
}G.pseudos.nth=G.pseudos.eq;
G.filters=Zb.prototype=G.pseudos;
G.setFilters=new Zb;
E.attr=e.attr;
e.find=E;
e.expr=E.selectors;
e.expr[":"]=e.expr.pseudos;
e.unique=
E.uniqueSort;
e.text=E.getText;
e.isXMLDoc=E.isXML;
e.contains=E.contains;
var ld=/Until$/,md=/^(?:parents|prev(?:Until|All))/,vc=/^.[^:#\[\.,]*$/,ec=e.expr.match.needsContext,nd={
children:!0,contents:!0,next:!0,prev:!0
};
e.fn.extend({
find:function(b){
var c,d,f,p,g,r,s=this;
if("string"!=typeof b)return e(b).filter(function(){
c=0;
for(d=s.length;
c<d;
c++)if(e.contains(s[c],this))return!0
});
r=this.pushStack("","find",b);
c=0;
for(d=this.length;
c<d;
c++)if(f=r.length,e.find(b,this[c],r),0<c)for(p=f;
p<r.length;
p++)for(g=
0;
g<f;
g++)if(r[g]===r[p]){
r.splice(p--,1);
break
}return r
},has:function(b){
var c,d=e(b,this),f=d.length;
return this.filter(function(){
for(c=0;
c<f;
c++)if(e.contains(this,d[c]))return!0
})
},not:function(b){
return this.pushStack(u(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(u(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?ec.test(b)?0<=e(b,this.context).index(this[0]):0<e.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var d,f=0,p=this.length,
g=[],r=ec.test(b)||"string"!=typeof b?e(b,c||this.context):0;
f<p;
f++)for(d=this[f];
d&&d.ownerDocument&&d!==c&&11!==d.nodeType;
){
if(r?-1<r.index(d):e.find.matchesSelector(d,b)){
g.push(d);
break
}d=d.parentNode
}return g=1<g.length?e.unique(g):g,this.pushStack(g,"closest",b)
},index:function(b){
return b?"string"==typeof b?e.inArray(this[0],e(b)):e.inArray(b.jquery?b[0]:b,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(b,c){
var d="string"==typeof b?e(b,c):e.makeArray(b&&b.nodeType?
[b]:b),f=e.merge(this.get(),d);
return this.pushStack(v(d[0])||v(f[0])?f:e.unique(f))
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
return z(b,"nextSibling")
},prev:function(b){
return z(b,"previousSibling")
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
var p=e.map(this,c,d);
return ld.test(b)||
(f=d),f&&"string"==typeof f&&(p=e.filter(f,p)),p=1<this.length&&!nd[b]?e.unique(p):p,1<this.length&&md.test(b)&&(p=p.reverse()),this.pushStack(p,b,aa.call(arguments).join(","))
}
});
e.extend({
filter:function(b,c,d){
return d&&(b=":not("+b+")"),1===c.length?e.find.matchesSelector(c[0],b)?[c[0]]:[]:e.find.matches(b,c)
},dir:function(b,d,n){
var f=[];
for(b=b[d];
b&&9!==b.nodeType&&(n===c||1!==b.nodeType||!e(b).is(n));
)1===b.nodeType&&f.push(b),b=b[d];
return f
},sibling:function(b,c){
for(var e=[];
b;
b=b.nextSibling)1===
b.nodeType&&b!==c&&e.push(b);
return e
}
});
var xb="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",od=/ jQuery\d+="(?:null|\d+)"/g,rb=/^\s+/,fc=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,gc=/<([\w:]+)/,pd=/<tbody/i,qd=/<|&#?\w+;
/,rd=/<(?:script|style|link)/i,sd=/<(?:script|object|embed|option|style)/i,sb=RegExp("<(?:"+xb+")[\\s/>]","i"),yb=/^(?:checkbox|radio)$/,
hc=/checked\s*(?:[^=]|=\s*.checked.)/i,td=/\/(java|ecma)script/i,ud=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,V={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},ic=x(C),tb=ic.appendChild(C.createElement("div"));
V.optgroup=
V.option;
V.tbody=V.tfoot=V.colgroup=V.caption=V.thead;
V.th=V.td;
e.support.htmlSerialize||(V._default=[1,"X<div>","</div>"]);
e.fn.extend({
text:function(b){
return e.access(this,function(b){
return b===c?e.text(this):this.empty().append((this[0]&&this[0].ownerDocument||C).createTextNode(b))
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
if(!v(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this)
});
if(arguments.length){
var b=e.clean(arguments);
return this.pushStack(e.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!v(this[0]))return this.domManip(arguments,!1,function(b){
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

},l=0,f=this.length;
if(b===c)return 1===d.nodeType?d.innerHTML.replace(od,""):c;
if("string"==typeof b&&!rd.test(b)&&(e.support.htmlSerialize||!sb.test(b))&&(e.support.leadingWhitespace||!rb.test(b))&&
!V[(gc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(fc,"<$1></$2>");
try{
for(;
l<f;
l++)d=this[l]||{

},1===d.nodeType&&(e.cleanData(d.getElementsByTagName("*")),d.innerHTML=b);
d=0
}catch(p){

}
}d&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return v(this[0])?this.length?this.pushStack(e(e.isFunction(b)?b():b),"replaceWith",b):this:e.isFunction(b)?this.each(function(c){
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
var p,g,s,r=0,t=b[0],q=[],u=this.length;
if(!e.support.checkClone&&1<u&&"string"==typeof t&&hc.test(t))return this.each(function(){
e(this).domManip(b,d,f)
});
if(e.isFunction(t))return this.each(function(p){
var g=e(this);
b[0]=t.call(this,p,d?g.html():c);
g.domManip(b,d,f)
});
if(this[0]){
p=e.buildFragment(b,this,q);
s=p.fragment;

g=s.firstChild;
1===s.childNodes.length&&(s=g);
if(g){
d=d&&e.nodeName(g,"tr");
for(p=p.cacheable||u-1;
r<u;
r++)f.call(d&&e.nodeName(this[r],"table")?this[r].getElementsByTagName("tbody")[0]||this[r].appendChild(this[r].ownerDocument.createElement("tbody")):this[r],r===p?s:e.clone(s,!0,!0))
}s=g=null;
q.length&&e.each(q,function(b,c){
c.src?e.ajax?e.ajax({
url:c.src,type:"GET",dataType:"script",async:!1,global:!1,"throws":!0
}):e.error("no ajax"):e.globalEval((c.text||c.textContent||c.innerHTML||"").replace(ud,
""));
c.parentNode&&c.parentNode.removeChild(c)
})
}return this
}
});
e.buildFragment=function(b,d,f){
var p,g,s,r=b[0];
return d=d||C,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof r&&512>r.length&&d===C&&"<"===r.charAt(0)&&!sd.test(r)&&(e.support.checkClone||!hc.test(r))&&(e.support.html5Clone||!sb.test(r))&&(g=!0,p=e.fragments[r],s=p!==c),p||(p=d.createDocumentFragment(),e.clean(b,d,p,f),g&&(e.fragments[r]=s&&p)),{
fragment:p,cacheable:g
}
};
e.fragments={

};
e.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
e.fn[b]=function(d){
var f,p=0,g=[];
d=e(d);
var r=d.length;
f=1===this.length&&this[0].parentNode;
if((null==f||f&&11===f.nodeType&&1===f.childNodes.length)&&1===r)return d[c](this[0]),this;
for(;
p<r;
p++)f=(0<p?this.clone(!0):this).get(),e(d[p])[c](f),g=g.concat(f);
return this.pushStack(g,b,d.selector)
}
});
e.extend({
clone:function(b,c,d){
var f,g,t,r;
e.support.html5Clone||e.isXMLDoc(b)||!sb.test("<"+b.nodeName+
">")?r=b.cloneNode(!0):(tb.innerHTML=b.outerHTML,tb.removeChild(r=tb.firstChild));
if((!e.support.noCloneEvent||!e.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!e.isXMLDoc(b)){
p(b,r);
f=s(b);
g=s(r);
for(t=0;
f[t];
++t)g[t]&&p(f[t],g[t])
}if(c&&(A(b,r),d)){
f=s(b);
g=s(r);
for(t=0;
f[t];
++t)A(f[t],g[t])
}return r
},clean:function(b,c,d,f){
var p,g,r,s,q,u,y,A=c===C&&ic,v=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=C;
for(p=0;
null!=(r=b[p]);
p++)if("number"==typeof r&&(r+=""),r){
if("string"==
typeof r)if(qd.test(r)){
A=A||x(c);
u=c.createElement("div");
A.appendChild(u);
r=r.replace(fc,"<$1></$2>");
g=(gc.exec(r)||["",""])[1].toLowerCase();
s=V[g]||V._default;
q=s[0];
for(u.innerHTML=s[1]+r+s[2];
q--;
)u=u.lastChild;
if(!e.support.tbody){
q=pd.test(r);
s="table"===g&&!q?u.firstChild&&u.firstChild.childNodes:"<table>"===s[1]&&!q?u.childNodes:[];
for(g=s.length-1;
0<=g;
--g)e.nodeName(s[g],"tbody")&&!s[g].childNodes.length&&s[g].parentNode.removeChild(s[g])
}!e.support.leadingWhitespace&&rb.test(r)&&u.insertBefore(c.createTextNode(rb.exec(r)[0]),
u.firstChild);
r=u.childNodes;
u.parentNode.removeChild(u)
}else r=c.createTextNode(r);
r.nodeType?v.push(r):e.merge(v,r)
}u&&(r=u=A=null);
if(!e.support.appendChecked)for(p=0;
null!=(r=v[p]);
p++)e.nodeName(r,"input")?t(r):"undefined"!=typeof r.getElementsByTagName&&e.grep(r.getElementsByTagName("input"),t);
if(d){
b=function(b){
if(!b.type||td.test(b.type))return f?f.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(p=0;
null!=(r=v[p]);
p++)if(!e.nodeName(r,"script")||!b(r))d.appendChild(r),
"undefined"!=typeof r.getElementsByTagName&&(y=e.grep(e.merge([],r.getElementsByTagName("script")),b),v.splice.apply(v,[p+1,0].concat(y)),p+=y.length)
}return v
},cleanData:function(b,c){
for(var d,f,p,g,s=0,t=e.expando,q=e.cache,u=e.support.deleteExpando,x=e.event.special;
null!=(p=b[s]);
s++)if(c||e.acceptData(p))if(d=(f=p[t])&&q[f]){
if(d.events)for(g in d.events)x[g]?e.event.remove(p,g):e.removeEvent(p,g,d.handle);
q[f]&&(delete q[f],u?delete p[t]:p.removeAttribute?p.removeAttribute(t):p[t]=null,e.deletedIds.push(f))
}
}
});

var Va,ea;
e.uaMatch=function(b){
b=b.toLowerCase();
b=/(chrome)[ \/]([\w.]+)/.exec(b)||/(webkit)[ \/]([\w.]+)/.exec(b)||/(opera)(?:.*version|)[ \/]([\w.]+)/.exec(b)||/(msie) ([\w.]+)/.exec(b)||0>b.indexOf("compatible")&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(b)||[];
return{
browser:b[1]||"",version:b[2]||"0"
}
};
Va=e.uaMatch(Ac.userAgent);
ea={

};
Va.browser&&(ea[Va.browser]=!0,ea.version=Va.version);
ea.chrome?ea.webkit=!0:ea.webkit&&(ea.safari=!0);
e.browser=ea;
e.sub=function(){
function b(c,e){
return new b.fn.init(c,
e)
}e.extend(!0,b,this);
b.superclass=this;
b.fn=b.prototype=this();
b.fn.constructor=b;
b.sub=this.sub;
b.fn.init=function(d,f){
return f&&f instanceof e&&!(f instanceof b)&&(f=b(f)),e.fn.init.call(this,d,f,c)
};
b.fn.init.prototype=b.fn;
var c=b(C);
return b
};
var R,ma,na,ub=/alpha\([^)]*\)/i,vd=/opacity=([^)]*)/,wd=/^(top|right|bottom|left)$/,xd=/^(none|table(?!-c[ea]).+)/,jc=/^margin/,wc=RegExp("^("+Fa+")(.*)$","i"),za=RegExp("^("+Fa+")(?!px)[a-z%]+$","i"),yd=RegExp("^([-+])=("+Fa+")","i"),Za={

},zd={
position:"absolute",
visibility:"hidden",display:"block"
},kc={
letterSpacing:0,fontWeight:400
},fa=["Top","Right","Bottom","Left"],zb=["Webkit","O","Moz","ms"],Ad=e.fn.toggle;
e.fn.extend({
css:function(b,d){
return e.access(this,function(b,d,l){
return l!==c?e.style(b,d,l):e.css(b,d)
},b,d,1<arguments.length)
},show:function(){
return M(this,!0)
},hide:function(){
return M(this)
},toggle:function(b,c){
var d="boolean"==typeof b;
return e.isFunction(b)&&e.isFunction(c)?Ad.apply(this,arguments):this.each(function(){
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
var e=R(b,"opacity");
return""===e?"1":e
}
}
}
},cssNumber:{
fillOpacity:!0,fontWeight:!0,lineHeight:!0,opacity:!0,orphans:!0,widows:!0,zIndex:!0,zoom:!0
},cssProps:{
"float":e.support.cssFloat?"cssFloat":"styleFloat"
},style:function(b,d,f,p){
if(b&&!(3===b.nodeType||8===b.nodeType||!b.style)){
var g,s,r,t=e.camelCase(d),q=b.style;
d=e.cssProps[t]||(e.cssProps[t]=y(q,t));
r=e.cssHooks[d]||e.cssHooks[t];
if(f===c)return r&&"get"in r&&(g=r.get(b,
!1,p))!==c?g:q[d];
s=typeof f;
"string"===s&&(g=yd.exec(f))&&(f=(g[1]+1)*g[2]+parseFloat(e.css(b,d)),s="number");
if(!(null==f||"number"===s&&isNaN(f)))if("number"===s&&!e.cssNumber[t]&&(f+="px"),!r||!("set"in r)||(f=r.set(b,f,p))!==c)try{
q[d]=f
}catch(u){

}
}
},css:function(b,d,f,p){
var g,s,r,t=e.camelCase(d);
return d=e.cssProps[t]||(e.cssProps[t]=y(b.style,t)),r=e.cssHooks[d]||e.cssHooks[t],r&&"get"in r&&(g=r.get(b,!0,p)),g===c&&(g=R(b,d)),"normal"===g&&d in kc&&(g=kc[d]),f||p!==c?(s=parseFloat(g),f||
e.isNumeric(s)?s||0:g):g
},swap:function(b,c,e){
var d,f={

};
for(d in c)f[d]=b.style[d],b.style[d]=c[d];
e=e.call(b);
for(d in c)b.style[d]=f[d];
return e
}
});
b.getComputedStyle?R=function(c,d){
var f,p,g,s,r=b.getComputedStyle(c,null),t=c.style;
return r&&(f=r[d],""===f&&!e.contains(c.ownerDocument,c)&&(f=e.style(c,d)),za.test(f)&&jc.test(d)&&(p=t.width,g=t.minWidth,s=t.maxWidth,t.minWidth=t.maxWidth=t.width=f,f=r.width,t.width=p,t.minWidth=g,t.maxWidth=s)),f
}:C.documentElement.currentStyle&&(R=function(b,
c){
var e,d,f=b.currentStyle&&b.currentStyle[c],p=b.style;
return null==f&&p&&p[c]&&(f=p[c]),za.test(f)&&!wd.test(c)&&(e=p.left,d=b.runtimeStyle&&b.runtimeStyle.left,d&&(b.runtimeStyle.left=b.currentStyle.left),p.left="fontSize"===c?"1em":f,f=p.pixelLeft+"px",p.left=e,d&&(b.runtimeStyle.left=d)),""===f?"auto":f
});
e.each(["height","width"],function(b,c){
e.cssHooks[c]={
get:function(b,d,f){
if(d)return 0===b.offsetWidth&&xd.test(R(b,"display"))?e.swap(b,zd,function(){
return K(b,c,f)
}):K(b,c,f)
},set:function(b,
d,f){
return D(b,d,f?Ya(b,c,f,e.support.boxSizing&&"border-box"===e.css(b,"boxSizing")):0)
}
}
});
e.support.opacity||(e.cssHooks.opacity={
get:function(b,c){
return vd.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var d=b.style,f=b.currentStyle,p=e.isNumeric(c)?"alpha(opacity="+100*c+")":"",g=f&&f.filter||d.filter||"";
d.zoom=1;
if(!(1<=c&&""===e.trim(g.replace(ub,""))&&d.removeAttribute&&(d.removeAttribute("filter"),f&&!f.filter)))d.filter=
ub.test(g)?g.replace(ub,p):g+" "+p
}
});
e(function(){
e.support.reliableMarginRight||(e.cssHooks.marginRight={
get:function(b,c){
return e.swap(b,{
display:"inline-block"
},function(){
if(c)return R(b,"marginRight")
})
}
});
!e.support.pixelPosition&&e.fn.position&&e.each(["top","left"],function(b,c){
e.cssHooks[c]={
get:function(b,d){
if(d){
var f=R(b,c);
return za.test(f)?e(b).position()[c]+"px":f
}
}
}
})
});
e.expr&&e.expr.filters&&(e.expr.filters.hidden=function(b){
return 0===b.offsetWidth&&0===b.offsetHeight||!e.support.reliableHiddenOffsets&&
"none"===(b.style&&b.style.display||R(b,"display"))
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
d++)f[b+fa[d]+c]=e[d]||e[d-2]||e[0];
return f
}
};
jc.test(b)||(e.cssHooks[b+c].set=D)
});
var Bd=/%20/g,xc=/\[\]$/,lc=/\r?\n/g,Cd=/^(?:color|date|datetime|datetime-local|email|hidden|month|number|password|range|search|tel|text|time|url|week)$/i,
Dd=/^(?:select|textarea)/i;
e.fn.extend({
serialize:function(){
return e.param(this.serializeArray())
},serializeArray:function(){
return this.map(function(){
return this.elements?e.makeArray(this.elements):this
}).filter(function(){
return this.name&&!this.disabled&&(this.checked||Dd.test(this.nodeName)||Cd.test(this.type))
}).map(function(b,c){
var d=e(this).val();
return null==d?null:e.isArray(d)?e.map(d,function(b){
return{
name:c.name,value:b.replace(lc,"\r\n")
}
}):{
name:c.name,value:d.replace(lc,"\r\n")
}
}).get()
}
});

e.param=function(b,d){
var f,p=[],g=function(b,c){
c=e.isFunction(c)?c():null==c?"":c;
p[p.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
d===c&&(d=e.ajaxSettings&&e.ajaxSettings.traditional);
if(e.isArray(b)||b.jquery&&!e.isPlainObject(b))e.each(b,function(){
g(this.name,this.value)
});
else for(f in b)Q(f,b[f],d,g);
return p.join("&").replace(Bd,"+")
};
var ra,la,Ed=/#.*$/,Fd=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Gd=/^(?:GET|HEAD)$/,Hd=/^\/\//,mc=/\?/,Id=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Jd=/([?&])_=[^&]*/,nc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,oc=e.fn.load,$a={

},pc={

},qc=["*/"]+["*"];
try{
la=zc.href
}catch(Sd){
la=C.createElement("a"),la.href="",la=la.href
}ra=nc.exec(la.toLowerCase())||[];
e.fn.load=function(b,d,f){
if("string"!=typeof b&&oc)return oc.apply(this,arguments);
if(!this.length)return this;
var p,g,s,r=this,t=b.indexOf(" ");
return 0<=t&&(p=b.slice(t,b.length),b=b.slice(0,t)),e.isFunction(d)?(f=d,d=c):d&&"object"==typeof d&&(g="POST"),e.ajax({
url:b,type:g,dataType:"html",
data:d,complete:function(b,c){
f&&r.each(f,s||[b.responseText,c,b])
}
}).done(function(b){
s=arguments;
r.html(p?e("<div>").append(b.replace(Id,"")).find(p):b)
}),this
};
e.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
e.fn[c]=function(b){
return this.on(c,b)
}
});
e.each(["get","post"],function(b,d){
e[d]=function(b,f,l,p){
return e.isFunction(f)&&(p=p||l,l=f,f=c),e.ajax({
type:d,url:b,data:f,success:l,dataType:p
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
return c?ta(b,e.ajaxSettings):(c=b,b=e.ajaxSettings),ta(b,c),b
},ajaxSettings:{
url:la,isLocal:/^(?:about|app|app\-storage|.+\-extension|file|res|widget):$/.test(ra[1]),global:!0,type:"GET",contentType:"application/x-www-form-urlencoded;
 charset=UTF-8",processData:!0,async:!0,accepts:{
xml:"application/xml, text/xml",html:"text/html",text:"text/plain",json:"application/json, text/javascript","*":qc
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
},ajaxPrefilter:Aa($a),ajaxTransport:Aa(pc),ajax:function(b,d){
function f(b,d,l,m){
var n,s,q,x,B,D=d;
if(2!==E){
E=2;
t&&clearTimeout(t);
r=c;
g=m||"";
H.readyState=0<b?4:0;
if(l){
x=y;
m=H;
var M,S,ba,K,I=x.contents,G=x.dataTypes,Q=x.responseFields;
for(S in Q)S in l&&(m[Q[S]]=l[S]);
for(;
"*"===G[0];
)G.shift(),
M===c&&(M=x.mimeType||m.getResponseHeader("content-type"));
if(M)for(S in I)if(I[S]&&I[S].test(M)){
G.unshift(S);
break
}if(G[0]in l)ba=G[0];
else{
for(S in l){
if(!G[0]||x.converters[S+" "+G[0]]){
ba=S;
break
}K||(K=S)
}ba=ba||K
}x=l=ba?(ba!==G[0]&&G.unshift(ba),l[ba]):void 0
}if(200<=b&&300>b||304===b)if(y.ifModified&&(B=H.getResponseHeader("Last-Modified"),B&&(e.lastModified[p]=B),B=H.getResponseHeader("Etag"),B&&(e.etag[p]=B)),304===b)D="notmodified",n=!0;
else{
var J;
a:{
n=y;
s=x;
var O,D=n.dataTypes.slice();

l=D[0];
M={

};
S=0;
n.dataFilter&&(s=n.dataFilter(s,n.dataType));
if(D[1])for(J in n.converters)M[J.toLowerCase()]=n.converters[J];
for(;
q=D[++S];
)if("*"!==q){
if("*"!==l&&l!==q){
J=M[l+" "+q]||M["* "+q];
if(!J)for(O in M)if(B=O.split(" "),B[1]===q&&(J=M[l+" "+B[0]]||M["* "+B[0]])){
!0===J?J=M[O]:!0!==M[O]&&(q=B[0],D.splice(S--,0,q));
break
}if(!0!==J)if(J&&n["throws"])s=J(s);
else try{
s=J(s)
}catch(P){
J={
state:"parsererror",error:J?P:"No conversion from "+l+" to "+q
};
break a
}
}l=q
}J={
state:"success",data:s
}
}n=
J;
D=n.state;
s=n.data;
q=n.error;
n=!q
}else if(q=D,!D||b)D="error",0>b&&(b=0);
H.status=b;
H.statusText=(d||D)+"";
n?z.resolveWith(v,[s,D,H]):z.rejectWith(v,[H,D,q]);
H.statusCode(C);
C=c;
u&&A.trigger("ajax"+(n?"Success":"Error"),[H,y,n?s:q]);
N.fireWith(v,[H,D]);
u&&(A.trigger("ajaxComplete",[H,y]),--e.active||e.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var p,g,s,r,t,q,u,x,y=e.ajaxSetup({

},d),v=y.context||y,A=v!==y&&(v.nodeType||v instanceof e)?e(v):e.event,z=e.Deferred(),N=e.Callbacks("once memory"),
C=y.statusCode||{

},D={

},M={

},E=0,K="canceled",H={
readyState:0,setRequestHeader:function(b,c){
if(!E){
var d=b.toLowerCase();
b=M[d]=M[d]||b;
D[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===E?g:null
},getResponseHeader:function(b){
var d;
if(2===E){
if(!s)for(s={

};
d=Fd.exec(g);
)s[d[1].toLowerCase()]=d[2];
d=s[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return E||(y.mimeType=b),this
},abort:function(b){
return b=b||K,r&&r.abort(b),f(0,b),this
}
};
z.promise(H);
H.success=H.done;

H.error=H.fail;
H.complete=N.add;
H.statusCode=function(b){
if(b){
var c;
if(2>E)for(c in b)C[c]=[C[c],b[c]];
else c=b[H.status],H.always(c)
}return this
};
y.url=((b||y.url)+"").replace(Ed,"").replace(Hd,ra[1]+"//");
y.dataTypes=e.trim(y.dataType||"*").toLowerCase().split(ga);
null==y.crossDomain&&(q=nc.exec(y.url.toLowerCase())||!1,y.crossDomain=q&&q.join(":")+(q[3]?"":"http:"===q[1]?80:443)!==ra.join(":")+(ra[3]?"":"http:"===ra[1]?80:443));
y.data&&y.processData&&"string"!=typeof y.data&&(y.data=e.param(y.data,
y.traditional));
oa($a,y,d,H);
if(2===E)return H;
u=y.global;
y.type=y.type.toUpperCase();
y.hasContent=!Gd.test(y.type);
u&&0===e.active++&&e.event.trigger("ajaxStart");
if(!y.hasContent&&(y.data&&(y.url+=(mc.test(y.url)?"&":"?")+y.data,delete y.data),p=y.url,!1===y.cache)){
q=e.now();
var I=y.url.replace(Jd,"$1_="+q);
y.url=I+(I===y.url?(mc.test(y.url)?"&":"?")+"_="+q:"")
}(y.data&&y.hasContent&&!1!==y.contentType||d.contentType)&&H.setRequestHeader("Content-Type",y.contentType);
y.ifModified&&(p=p||y.url,
e.lastModified[p]&&H.setRequestHeader("If-Modified-Since",e.lastModified[p]),e.etag[p]&&H.setRequestHeader("If-None-Match",e.etag[p]));
H.setRequestHeader("Accept",y.dataTypes[0]&&y.accepts[y.dataTypes[0]]?y.accepts[y.dataTypes[0]]+("*"!==y.dataTypes[0]?", "+qc+";
 q=0.01":""):y.accepts["*"]);
for(x in y.headers)H.setRequestHeader(x,y.headers[x]);
if(!y.beforeSend||!1!==y.beforeSend.call(v,H,y)&&2!==E){
K="abort";
for(x in{
success:1,error:1,complete:1
})H[x](y[x]);
if(r=oa(pc,y,d,H)){
H.readyState=1;
u&&A.trigger("ajaxSend",
[H,y]);
y.async&&0<y.timeout&&(t=setTimeout(function(){
H.abort("timeout")
},y.timeout));
try{
E=1,r.send(D,f)
}catch(G){
if(2>E)f(-1,G);
else throw G;

}
}else f(-1,"No Transport");
return H
}return H.abort()
},active:0,lastModified:{

},etag:{

}
});
var rc=[],Kd=/\?/,Wa=/(=)\?(?=&|$)|\?\?/,Ld=e.now();
e.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var b=rc.pop()||e.expando+"_"+Ld++;
return this[b]=!0,b
}
});
e.ajaxPrefilter("json jsonp",function(d,f,p){
var g,s,t,r=d.data,q=d.url,u=!1!==d.jsonp,y=u&&Wa.test(q),
x=u&&!y&&"string"==typeof r&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Wa.test(r);
if("jsonp"===d.dataTypes[0]||y||x)return g=d.jsonpCallback=e.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,s=b[g],y?d.url=q.replace(Wa,"$1"+g):x?d.data=r.replace(Wa,"$1"+g):u&&(d.url+=(Kd.test(q)?"&":"?")+d.jsonp+"="+g),d.converters["script json"]=function(){
return t||e.error(g+" was not called"),t[0]
},d.dataTypes[0]="json",b[g]=function(){
t=arguments
},p.always(function(){
b[g]=
s;
d[g]&&(d.jsonpCallback=f.jsonpCallback,rc.push(g));
t&&e.isFunction(s)&&s(t[0]);
t=s=c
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
C.head||C.getElementsByTagName("head")[0]||C.documentElement;
return{
send:function(f,p){
d=C.createElement("script");
d.async="async";
b.scriptCharset&&(d.charset=b.scriptCharset);
d.src=b.url;
d.onload=d.onreadystatechange=function(b,f){
if(f||!d.readyState||/loaded|complete/.test(d.readyState))d.onload=d.onreadystatechange=null,e&&d.parentNode&&e.removeChild(d),d=c,f||p(200,"success")
};
e.insertBefore(d,e.firstChild)
},abort:function(){
d&&d.onload(0,1)
}
}
}
});
var sa,vb=b.ActiveXObject?function(){
for(var b in sa)sa[b](0,
1)
}:!1,Md=0;
e.ajaxSettings.xhr=b.ActiveXObject?function(){
var c;
if(!(c=!this.isLocal&&Ab()))a:{
try{
c=new b.ActiveXObject("Microsoft.XMLHTTP");
break a
}catch(d){

}c=void 0
}return c
}:Ab;
var wb=e.ajaxSettings.xhr();
e.extend(e.support,{
ajax:!!wb,cors:!!wb&&"withCredentials"in wb
});
e.support.ajax&&e.ajaxTransport(function(d){
if(!d.crossDomain||e.support.cors){
var f;
return{
send:function(p,g){
var s,t,r=d.xhr();
d.username?r.open(d.type,d.url,d.async,d.username,d.password):r.open(d.type,d.url,d.async);
if(d.xhrFields)for(t in d.xhrFields)r[t]=
d.xhrFields[t];
d.mimeType&&r.overrideMimeType&&r.overrideMimeType(d.mimeType);
!d.crossDomain&&!p["X-Requested-With"]&&(p["X-Requested-With"]="XMLHttpRequest");
try{
for(t in p)r.setRequestHeader(t,p[t])
}catch(q){

}r.send(d.hasContent&&d.data||null);
f=function(b,p){
var n,t,q,u,y;
try{
if(f&&(p||4===r.readyState))if(f=c,s&&(r.onreadystatechange=e.noop,vb&&delete sa[s]),p)4!==r.readyState&&r.abort();
else{
n=r.status;
q=r.getAllResponseHeaders();
u={

};
(y=r.responseXML)&&y.documentElement&&(u.xml=y);
try{
u.text=
r.responseText
}catch(x){

}try{
t=r.statusText
}catch(v){
t=""
}!n&&d.isLocal&&!d.crossDomain?n=u.text?200:404:1223===n&&(n=204)
}
}catch(A){
p||g(-1,A)
}u&&g(n,t,u,q)
};
d.async?4===r.readyState?setTimeout(f,0):(s=++Md,vb&&(sa||(sa={

},e(b).unload(vb)),sa[s]=f),r.onreadystatechange=f):f()
},abort:function(){
f&&f(0,1)
}
}
}
});
var Ba,Xa,Nd=/^(?:toggle|show|hide)$/,Od=RegExp("^(?:([-+])=|)("+Fa+")([a-z%]*)$","i"),Pd=/queueHooks$/,Ca=[function(b,c,d){
var f,p,g,s,t,q,u=this,y=b.style,x={

},v=[],A=b.nodeType&&N(b);
d.queue||
(t=e._queueHooks(b,"fx"),null==t.unqueued&&(t.unqueued=0,q=t.empty.fire,t.empty.fire=function(){
t.unqueued||q()
}),t.unqueued++,u.always(function(){
u.always(function(){
t.unqueued--;
e.queue(b,"fx").length||t.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[y.overflow,y.overflowX,y.overflowY],"inline"===e.css(b,"display")&&"none"===e.css(b,"float")&&(!e.support.inlineBlockNeedsLayout||"inline"===J(b.nodeName)?y.display="inline-block":y.zoom=1));
d.overflow&&(y.overflow="hidden",
e.support.shrinkWrapBlocks||u.done(function(){
y.overflow=d.overflow[0];
y.overflowX=d.overflow[1];
y.overflowY=d.overflow[2]
}));
for(f in c)p=c[f],Nd.exec(p)&&(delete c[f],p!==(A?"hide":"show")&&v.push(f));
if(p=v.length){
g=e._data(b,"fxshow")||e._data(b,"fxshow",{

});
A?e(b).show():u.done(function(){
e(b).hide()
});
u.done(function(){
var c;
e.removeData(b,"fxshow",!0);
for(c in x)e.style(b,c,x[c])
});
for(f=0;
f<p;
f++)c=v[f],s=u.createTween(c,A?g[c]:0),x[c]=g[c]||e.style(b,c),c in g||(g[c]=s.start,A&&(s.end=s.start,
s.start="width"===c||"height"===c?1:0))
}
}],ua={
"*":[function(b,c){
var d,f,p=this.createTween(b,c),g=Od.exec(c),s=p.cur(),t=+s||0,q=1,u=20;
if(g){
d=+g[2];
f=g[3]||(e.cssNumber[b]?"":"px");
if("px"!==f&&t){
t=e.css(p.elem,b,!0)||d||1;
do q=q||".5",t/=q,e.style(p.elem,b,t+f);
while(q!==(q=p.cur()/s)&&1!==q&&--u)
}p.unit=f;
p.start=t;
p.end=g[1]?t+(g[1]+1)*d:d
}return p
}]
};
e.Animation=e.extend(Cb,{
tweener:function(b,c){
e.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var d,f=0,p=b.length;
f<p;
f++)d=b[f],ua[d]=ua[d]||
[],ua[d].unshift(c)
},prefilter:function(b,c){
c?Ca.unshift(b):Ca.push(b)
}
});
e.Tween=T;
T.prototype={
constructor:T,init:function(b,c,d,f,p,g){
this.elem=b;
this.prop=d;
this.easing=p||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=f;
this.unit=g||(e.cssNumber[d]?"":"px")
},cur:function(){
var b=T.propHooks[this.prop];
return b&&b.get?b.get(this):T.propHooks._default.get(this)
},run:function(b){
var c,d=T.propHooks[this.prop];
return this.options.duration?this.pos=c=e.easing[this.easing](b,this.options.duration*
b,0,1,this.options.duration):this.pos=c=b,this.now=(this.end-this.start)*c+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),d&&d.set?d.set(this):T.propHooks._default.set(this),this
}
};
T.prototype.init.prototype=T.prototype;
T.propHooks={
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
T.propHooks.scrollTop=T.propHooks.scrollLeft={
set:function(b){
b.elem.nodeType&&b.elem.parentNode&&(b.elem[b.prop]=b.now)
}
};
e.each(["toggle","show","hide"],function(b,c){
var d=e.fn[c];
e.fn[c]=function(f,p,g){
return null==f||"boolean"==typeof f||!b&&e.isFunction(f)&&e.isFunction(p)?d.apply(this,arguments):this.animate(Da(c,!0),f,p,g)
}
});
e.fn.extend({
fadeTo:function(b,c,d,e){
return this.filter(N).css("opacity",
0).show().end().animate({
opacity:c
},b,d,e)
},animate:function(b,c,d,f){
var p=e.isEmptyObject(b),g=e.speed(c,d,f);
c=function(){
var c=Cb(this,e.extend({

},b),g);
p&&c.stop(!0)
};
return p||!1===g.queue?this.each(c):this.queue(g.queue,c)
},stop:function(b,d,f){
var p=function(b){
var c=b.stop;
delete b.stop;
c(f)
};
return"string"!=typeof b&&(f=d,d=b,b=c),d&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,d=null!=b&&b+"queueHooks",g=e.timers,m=e._data(this);
if(d)m[d]&&m[d].stop&&p(m[d]);
else for(d in m)m[d]&&
m[d].stop&&Pd.test(d)&&p(m[d]);
for(d=g.length;
d--;
)g[d].elem===this&&(null==b||g[d].queue===b)&&(g[d].anim.stop(f),c=!1,g.splice(d,1));
(c||!f)&&e.dequeue(this,b)
})
}
});
e.each({
slideDown:Da("show"),slideUp:Da("hide"),slideToggle:Da("toggle"),fadeIn:{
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
e.fx=T.prototype.init;
e.fx.tick=function(){
for(var b,c=e.timers,
d=0;
d<c.length;
d++)b=c[d],!b()&&c[d]===b&&c.splice(d--,1);
c.length||e.fx.stop()
};
e.fx.timer=function(b){
b()&&e.timers.push(b)&&!Xa&&(Xa=setInterval(e.fx.tick,e.fx.interval))
};
e.fx.interval=13;
e.fx.stop=function(){
clearInterval(Xa);
Xa=null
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
var sc=/^(?:body|html)$/i;
e.fn.offset=function(b){
if(arguments.length)return b===
c?this:this.each(function(c){
e.offset.setOffset(this,b,c)
});
var d,f,p,g,s,t,q,u={
top:0,left:0
},y=this[0],x=y&&y.ownerDocument;
if(x)return(f=x.body)===y?e.offset.bodyOffset(y):(d=x.documentElement,e.contains(d,y)?("undefined"!=typeof y.getBoundingClientRect&&(u=y.getBoundingClientRect()),p=Db(x),g=d.clientTop||f.clientTop||0,s=d.clientLeft||f.clientLeft||0,t=p.pageYOffset||d.scrollTop,q=p.pageXOffset||d.scrollLeft,{
top:u.top+t-g,left:u.left+q-s
}):u)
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
var p=e(b),g=p.offset(),s=e.css(b,"top"),t=e.css(b,"left"),q={

},u={

},y,x;
("absolute"===f||"fixed"===f)&&-1<e.inArray("auto",[s,t])?(u=p.position(),y=u.top,x=u.left):(y=parseFloat(s)||0,x=parseFloat(t)||0);
e.isFunction(c)&&(c=c.call(b,d,g));
null!=
c.top&&(q.top=c.top-g.top+y);
null!=c.left&&(q.left=c.left-g.left+x);
"using"in c?c.using.call(b,q):p.css(q)
}
};
e.fn.extend({
position:function(){
if(this[0]){
var b=this[0],c=this.offsetParent(),d=this.offset(),f=sc.test(c[0].nodeName)?{
top:0,left:0
}:c.offset();
return d.top-=parseFloat(e.css(b,"marginTop"))||0,d.left-=parseFloat(e.css(b,"marginLeft"))||0,f.top+=parseFloat(e.css(c[0],"borderTopWidth"))||0,f.left+=parseFloat(e.css(c[0],"borderLeftWidth"))||0,{
top:d.top-f.top,left:d.left-f.left
}
}
},offsetParent:function(){
return this.map(function(){
for(var b=
this.offsetParent||C.body;
b&&!sc.test(b.nodeName)&&"static"===e.css(b,"position");
)b=b.offsetParent;
return b||C.body
})
}
});
e.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,d){
var f=/Y/.test(d);
e.fn[b]=function(p){
return e.access(this,function(b,p,g){
var l=Db(b);
if(g===c)return l?d in l?l[d]:l.document.documentElement[p]:b[p];
l?l.scrollTo(f?e(l).scrollLeft():g,f?g:e(l).scrollTop()):b[p]=g
},b,p,arguments.length,null)
}
});
e.each({
Height:"height",Width:"width"
},function(b,d){
e.each({
padding:"inner"+
b,content:d,"":"outer"+b
},function(f,p){
e.fn[p]=function(p,g){
var s=arguments.length&&(f||"boolean"!=typeof p),t=f||(!0===p||!0===g?"margin":"border");
return e.access(this,function(d,f,p){
var g;
return e.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(g=d.documentElement,Math.max(d.body["scroll"+b],g["scroll"+b],d.body["offset"+b],g["offset"+b],g["client"+b])):p===c?e.css(d,f,p,t):e.style(d,f,p,t)
},d,s?p:c,s,null)
}
})
});
b.jQuery=b.$=e;
"function"==typeof define&&define.amd&&define.amd.jQuery&&
define("jquery",[],function(){
return e
})
})(window);

var portraitMode=!1,mobilePortraitWidth=480,mobilePortraitHeight=640,mobileLandscapeWidth=640,mobileLandscapeHeight=480,mobileWidth=portraitMode?mobilePortraitWidth:mobileLandscapeWidth,mobileHeight=portraitMode?mobilePortraitHeight:mobileLandscapeHeight,desktopWidth=640,desktopHeight=480,w,h,multiplier,destW,destH,dynamicClickableEntityDivs={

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
document.ontouchmove=function(b){
window.scrollTo(0,1);
b.preventDefault()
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
var q=document.createElement("object");

q.id="jukebox-flashstream-"+this.id;
q.setAttribute("type","application/x-shockwave-flash");
q.setAttribute("classid","clsid:d27cdb6e-ae6d-11cf-96b8-444553540000");
q.setAttribute("width","0");
q.setAttribute("height","0");
g.movie=d+"?x="+(Date.now?Date.now():+new Date);
g.flashvars=b.join("&amp;
");
for(f in g)b=document.createElement("param"),b.setAttribute("name",f),b.setAttribute("value",g[f]),q.appendChild(b);
c.outerHTML=q.outerHTML;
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
d,f,g=0,q=c.length;
g<q;
g++)if(f=c[g].e,c[g].m.length&&"object"===typeof c[g].m)for(var v=0,z=c[g].m.length;
v<z;
v++)if(d=c[g].m[v],""!==b.canPlayType(d)){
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
}catch(u){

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
var q="undefined"===typeof c.createGain?c.createGainNode():c.createGain();
q.gain.value=1;
q.connect(c.destination)
}var v=function(){
this._volume=1;
this._muted=!1;
this.usingWebAudio=d;
this.noAudio=f;
this._howls=[]
};
v.prototype={
volume:function(b){
b=
parseFloat(b);
if(0<=b&&1>=b){
this._volume=b;
d&&(q.gain.value=b);
for(var c in this._howls)if(this._howls.hasOwnProperty(c)&&!1===this._howls[c]._webAudio)for(b=0;
b<this._howls[c]._audioNode.length;
b++)this._howls[c]._audioNode[b].volume=this._howls[c]._volume*this._volume;
return this
}return d?q.gain.value:this._volume
},mute:function(){
this._setMuted(!0);
return this
},unmute:function(){
this._setMuted(!1);
return this
},_setMuted:function(b){
this._muted=b;
d&&(q.gain.value=b?0:this._volume);
for(var c in this._howls)if(this._howls.hasOwnProperty(c)&&
!1===this._howls[c]._webAudio)for(var f=0;
f<this._howls[c]._audioNode.length;
f++)this._howls[c]._audioNode[f].muted=b
}
};
var z=new v,v=null;
if(!f)var v=new Audio,u={
mp3:!!v.canPlayType("audio/mpeg;
").replace(/^no$/,""),opus:!!v.canPlayType('audio/ogg;
 codecs="opus"').replace(/^no$/,""),ogg:!!v.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),wav:!!v.canPlayType('audio/wav;
 codecs="1"').replace(/^no$/,""),m4a:!!(v.canPlayType("audio/x-m4a;
")||v.canPlayType("audio/aac;
")).replace(/^no$/,
""),mp4:!!(v.canPlayType("audio/x-mp4;
")||v.canPlayType("audio/aac;
")).replace(/^no$/,""),weba:!!v.canPlayType('audio/webm;
 codecs="vorbis"').replace(/^no$/,"")
};
var x=function(b){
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
z._howls.push(this);
this.load()
};
x.prototype={
load:function(){
var d=this,g=null;
if(!f){
for(var t=0;
t<d._urls.length;
t++){
var q,x;
if(d._format)q=d._format;
else if(x=d._urls[t].toLowerCase().split("?")[0],q=
(q=x.match(/.+\.([^?]+)(\?|$)/))&&2<=q.length?q:x.match(/data\:audio\/([^?]+);
/))q=q[1];
else{
d.on("loaderror");
return
}if(u[q]){
g=d._urls[t];
break
}
}if(g){
d._src=g;
if(d._webAudio){
var v=g;
if(v in b)d._duration=b[v].duration,A(d);
else{
var D=new XMLHttpRequest;
D.open("GET",v,!0);
D.responseType="arraybuffer";
D.onload=function(){
c.decodeAudioData(D.response,function(c){
c&&(b[v]=c,A(d,c))
},function(){
d.on("loaderror")
})
};
D.onerror=function(){
d._webAudio&&(d._buffer=!0,d._webAudio=!1,d._audioNode=[],delete d._gainNode,
d.load())
};
try{
D.send()
}catch(Ya){
D.onerror()
}
}
}else{
var K=new Audio;
d._audioNode.push(K);
K.src=g;
K._pos=0;
K.preload="auto";
K.volume=z._muted?0:d._volume*z.volume();
b[g]=d;
var J=function(){
d._duration=Math.ceil(10*K.duration)/10;
0===Object.getOwnPropertyNames(d._sprite).length&&(d._sprite={
_default:[0,1E3*d._duration]
});
d._loaded||(d._loaded=!0,d.on("load"));
d._autoplay&&d.play();
K.removeEventListener("canplaythrough",J,!1)
};
K.addEventListener("canplaythrough",J,!1);
K.load()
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
g._inactiveNode(function(q){
q._sprite=d;
var u=0<q._pos?q._pos:g._sprite[d][0]/1E3,x=g._sprite[d][1]/1E3-q._pos,v=!(!g._loop&&!g._sprite[d][2]),A="string"===typeof f?f:
Math.round(Date.now()*Math.random())+"",K,J={
id:A,sprite:d,loop:v
};
K=setTimeout(function(){
!g._webAudio&&v&&g.stop(J.id,J.timer).play(d,J.id);
g._webAudio&&!v&&(g._nodeById(J.id).paused=!0,g._nodeById(J.id)._pos=0);
!g._webAudio&&!v&&g.stop(J.id,J.timer);
g.on("end",A)
},1E3*x);
g._onendTimer.push(K);
J.timer=g._onendTimer[g._onendTimer.length-1];
if(g._webAudio){
K=g._sprite[d][0]/1E3;
var Q=g._sprite[d][1]/1E3;
q.id=A;
q.paused=!1;
K=[v,K,Q];
Q=g._nodeById(A);
Q.bufferSource=c.createBufferSource();
Q.bufferSource.buffer=
b[g._src];
Q.bufferSource.connect(Q.panner);
Q.bufferSource.loop=K[0];
K[0]&&(Q.bufferSource.loopStart=K[1],Q.bufferSource.loopEnd=K[1]+K[2]);
Q.bufferSource.playbackRate.value=g._rate;
g._playStart=c.currentTime;
q.gain.value=g._volume;
"undefined"===typeof q.bufferSource.start?q.bufferSource.noteGrainOn(0,u,x):q.bufferSource.start(0,u,x)
}else if(4===q.readyState)q.id=A,q.currentTime=u,q.muted=z._muted,q.volume=g._volume*z.volume(),setTimeout(function(){
q.play()
},0);
else{
g._clearEndTimer(K);
var Aa=d,oa=
f,ta=function(){
g.play(Aa,oa);
q.removeEventListener("canplaythrough",ta,!1)
};
q.addEventListener("canplaythrough",ta,!1);
return g
}g.on("play");
"function"===typeof f&&f(A);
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
b*z.volume());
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
var q=f?g._nodeById(f):g._activeNode();
q&&(g._pos3d=[b,c,d],q.panner.setPosition(b,c,d))
}
}else return g._pos3d;
return g
},fade:function(b,c,d,
f,g){
var q=this,u=Math.abs(b-c),x=b>c?"down":"up",u=u/0.01,v=d/u;
if(!q._loaded)return q.on("load",function(){
q.fade(b,c,d,f,g)
}),q;
q.volume(b,g);
for(var A=1;
A<=u;
A++)(function(){
var b=Math.round(1E3*(q._volume+("up"===x?0.01:-0.01)*A))/1E3;
setTimeout(function(){
q.volume(b,g);
b===c&&f&&f()
},v*A)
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
b[d].connect(q);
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
c=z._howls.indexOf(this);
null!==c&&0<=c&&z._howls.splice(c,1);
delete b[this._src]
}
};
if(d)var A=function(b,c){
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
Howler:z,Howl:x
}
});
"undefined"!==typeof exports&&(exports.Howler=z,exports.Howl=x);
window.Howler=z;
window.Howl=x
})();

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
},setVendorAttribute:function(b,c,d){
var f=c.charAt(0).toUpperCase()+c.substr(1);
b[c]=b["ms"+f]=b["moz"+f]=b["webkit"+f]=b["o"+f]=d
},getVendorAttribute:function(b,c){
var d=c.charAt(0).toUpperCase()+
c.substr(1);
return b[c]||b["ms"+d]||b["moz"+d]||b["webkit"+d]||b["o"+d]
},normalizeVendorAttribute:function(b,c){
var d=ig.getVendorAttribute(b,c);
!b[c]&&d&&(b[c]=d)
},getImagePixels:function(b,c,d,f,g){
var q=ig.$new("canvas");
q.width=b.width;
q.height=b.height;
var v=q.getContext("2d");
ig.System.SCALE.CRISP(q,v);
var z=ig.getVendorAttribute(v,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(v,"getImageDataHD");
var M=b.width/z,D=b.height/z;
q.width=Math.ceil(M);
q.height=Math.ceil(D);
v.drawImage(b,
0,0,M,D);
return 1===z?v.getImageData(c,d,f,g):v.getImageDataHD(c,d,f,g)
},module:function(b){
if(ig._current)throw"Module '"+ig._current.name+"' defines nothing";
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
ig._current=
null;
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
throw"Failed to load module "+
b+" at "+d+" required from "+c;

};
ig.$("head")[0].appendChild(f)
},_execModules:function(){
for(var b=!1,c=0;
c<ig._loadQueue.length;
c++){
for(var d=ig._loadQueue[c],f=!0,g=0;
g<d.requires.length;
g++){
var q=d.requires[g];
ig.modules[q]?ig.modules[q].loaded||(f=!1):(f=!1,ig._loadScript(q,d.name))
}f&&d.body&&(ig._loadQueue.splice(c,1),d.loaded=!0,d.body(),b=!0,c--)
}if(b)ig._execModules();
else if(!ig.baked&&0==ig._waitForOnload&&0!=ig._loadQueue.length){
b=[];
for(c=0;
c<ig._loadQueue.length;
c++){
f=[];
q=ig._loadQueue[c].requires;

for(g=0;
g<q.length;
g++)d=ig.modules[q[g]],(!d||!d.loaded)&&f.push(q[g]);
b.push(ig._loadQueue[c].name+" (requires: "+f.join(", ")+")")
}throw"Unresolved (circular?) dependencies. Most likely there's a name/path mismatch for one of the listed modules:\n"+b.join("\n");

}
},_DOMReady:function(){
if(!ig.modules["dom.ready"].loaded){
if(!document.body)return setTimeout(ig._DOMReady,13);
ig.modules["dom.ready"].loaded=!0;
ig._waitForOnload--;
ig._execModules()
}return 0
},_boot:function(){
document.location.href.match(/\?nocache/)&&
ig.setNocache(!0);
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
for(var c=["ms","moz","webkit","o"],
d=0;
d<c.length&&!b.requestAnimationFrame;
d++)b.requestAnimationFrame=b[c[d]+"RequestAnimationFrame"];
if(b.requestAnimationFrame){
var f=1,g={

};
b.ig.setAnimation=function(c,d){
var q=f++;
g[q]=!0;
var p=function(){
g[q]&&(b.requestAnimationFrame(p,d),c())
};
b.requestAnimationFrame(p,d);
return q
};
b.ig.clearAnimation=function(b){
delete g[b]
}
}else b.ig.setAnimation=function(c){
return b.setInterval(c,1E3/60)
},b.ig.clearAnimation=function(c){
b.clearInterval(c)
};
var q=!1,v=/xyz/.test(function(){
xyz
})?/\bparent\b/:
/.*/;
b.ig.Class=function(){

};
var z=function(b){
var c=this.prototype,d={

},f;
for(f in b)"function"==typeof b[f]&&"function"==typeof c[f]&&v.test(b[f])?(d[f]=c[f],c[f]=function(b,c){
return function(){
var f=this.parent;
this.parent=d[b];
var g=c.apply(this,arguments);
this.parent=f;
return g
}
}(f,b[f])):c[f]=b[f]
};
b.ig.Class.extend=function(c){
function d(){
if(!q){
if(this.staticInstantiate){
var b=this.staticInstantiate.apply(this,arguments);
if(b)return b
}for(var c in this)"object"==typeof this[c]&&(this[c]=
ig.copy(this[c]));
this.init&&this.init.apply(this,arguments)
}return this
}var f=this.prototype;
q=!0;
var g=new this;
q=!1;
for(var s in c)g[s]="function"==typeof c[s]&&"function"==typeof f[s]&&v.test(c[s])?function(b,c){
return function(){
var d=this.parent;
this.parent=f[b];
var g=c.apply(this,arguments);
this.parent=d;
return g
}
}(s,c[s]):c[s];
d.prototype=g;
d.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=z;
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
for(var q=g.getContext("2d"),v=q.getImageData(0,0,c,d),z=0;
z<d;
z++)for(var u=0;
u<c;
u++){
var x=4*(Math.floor(z/b)*this.width+Math.floor(u/b)),A=4*(z*c+u);
v.data[A]=f.data[x];
v.data[A+1]=f.data[x+1];
v.data[A+2]=f.data[x+2];
v.data[A+3]=f.data[x+3]
}q.putImageData(v,0,0);
this.data=
g
},draw:function(b,c,d,f,g,q){
if(this.loaded){
var v=ig.system.scale;
g=(g?g:this.width)*v;
q=(q?q:this.height)*v;
ig.system.context.drawImage(this.data,d?d*v:0,f?f*v:0,g,q,ig.system.getDrawPos(b),ig.system.getDrawPos(c),g,q);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,f,g,q,v){
g=g?g:f;
if(this.loaded&&!(f>this.width||g>this.height)){
var z=ig.system.scale,u=Math.floor(f*z),x=Math.floor(g*z),A=q?-1:1,p=v?-1:1;
if(q||v)ig.system.context.save(),ig.system.context.scale(A,p);
ig.system.context.drawImage(this.data,
Math.floor(d*f)%this.width*z,Math.floor(d*f/this.width)*g*z,u,x,ig.system.getDrawPos(b)*A-(q?u:0),ig.system.getDrawPos(c)*p-(v?x:0),u,x);
(q||v)&&ig.system.context.restore();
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
for(var g=this.height+this.lineSpacing,q=0;
q<b.length;
q++)this.draw(b[q],c,d+q*g,f)
}else{
if(f==ig.Font.ALIGN.RIGHT||f==ig.Font.ALIGN.CENTER)q=this._widthForLine(b),c-=f==ig.Font.ALIGN.CENTER?q/2:q;
1!==this.alpha&&(ig.system.context.globalAlpha=this.alpha);
for(q=0;
q<b.length;
q++)f=b.charCodeAt(q),
c+=this._drawChar(f-this.firstChar,c,d);
1!==this.alpha&&(ig.system.context.globalAlpha=1);
ig.Image.drawCount+=b.length
}
},_drawChar:function(b,c,d){
if(!this.loaded||0>b||b>=this.indices.length)return 0;
var f=ig.system.scale,g=this.widthMap[b]*f,q=(this.height-2)*f;
ig.system.context.drawImage(this.data,this.indices[b]*f,0,g,q,ig.system.getDrawPos(c),ig.system.getDrawPos(d),g,q);
return this.widthMap[b]+this.letterSpacing
},_loadMetrics:function(b){
this.height=b.height-1;
this.widthMap=[];
this.indices=
[];
for(var c=ig.getImagePixels(b,0,b.height-1,b.width,1),d=0,f=0,g=0;
g<b.width;
g++){
var q=4*g+3;
0!=c.data[q]?f++:0==c.data[q]&&f&&(this.widthMap.push(f),this.indices.push(g-f),d++,f=0)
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
}var q=new Audio(f);
d&&(q.addEventListener("canplaythrough",function z(c){
q.removeEventListener("canplaythrough",z,!1);
d(b,!0,c)
},!1),q.addEventListener("error",function(c){
d(b,!0,c)
},!1));
q.preload="auto";
q.load();
this.clips[b]=[q];
if(c)for(c=1;
c<ig.Sound.channels;
c++)g=new Audio(f),g.load(),this.clips[b].push(g);
return q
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
ig.System.drawMode=ig.System.DRAW.SMOOTH;
ig.System.SCALE={
CRISP:function(b,c){
ig.setVendorAttribute(c,"imageSmoothingEnabled",!1);
b.style.imageRendering="-moz-crisp-edges";
b.style.imageRendering="-o-crisp-edges";
b.style.imageRendering="-webkit-optimize-contrast";
b.style.imageRendering="crisp-edges";
b.style.msInterpolationMode="nearest-neighbor"
},SMOOTH:function(b,c){
ig.setVendorAttribute(c,"imageSmoothingEnabled",
!0);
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

ig.module("impact.sound-handler").defines(function(){
ig.SoundHandler=ig.Class.extend({
formats:{
ogg:".ogg",mp3:".mp3"
},jukebox:null,pausePosition:null,globalMute:!1,forceMuted:!1,muted:!1,bgmPlaying:!1,soundPlaying:!1,currentSoundPlaying:null,soundBuffer:[],voSoundLoaded:[],sfxSoundLoaded:[],SOUNDID:{

},voSoundsToLoad:[],sfxSoundsToLoad:[{
name:"staticSound",path:"media/audio/play/static"
},{
name:"openingSound",path:"media/audio/opening/opening"
},{
name:"kittyopeningSound",path:"media/audio/opening/kittyopening"
},
{
name:"click",path:"media/audio/click"
},{
name:"select",path:"media/audio/select"
},{
name:"correct",path:"media/audio/correct"
},{
name:"wrong",path:"media/audio/wrong"
},{
name:"win",path:"media/audio/win"
}],debug:!1,init:function(){
ig.ua.mobile?(this.initSfx(),this.setupJukebox()):(this.initSfx(),this.setupDesktopMusic());
this.setupWindowHandler()
},allVoSoundLoaded:function(){
if(this.voSoundLoaded.length>=this.voSoundsToLoad.length){
this.debug&&console.log("Vo ready");
for(index=0;
index<this.voSoundLoaded.length;
index++)this.voSoundLoaded[index].on("end",
function(b){
b.isPlaying=!1;
this.soundBuffer.pop()
}.bind(this,this.voSoundLoaded[index])),this.voSoundLoaded[index].on("play",function(b){
b.isPlaying=!0
}.bind(this,this.voSoundLoaded[index]));
return!0
}return!1
},allSfxSoundLoaded:function(){
return this.sfxSoundLoaded.length>=this.sfxSoundsToLoad.length?!0:!1
},stopBackgroundMusic:function(){
ig.ua.mobile?(this.pausePosition=this.jukebox.player.pause(),this.bgmPlaying=!1):(this.bgmPlaying=!1,ig.music.pause())
},playBackgroundMusic:function(){
ig.ua.mobile?
(this.pausePosition?this.jukebox.player.resume(this.pausePosition):this.jukebox.player.play(this.jukebox.player.settings.spritemap.music.start,!0),this.bgmPlaying=!0):(this.bgmPlaying=!0,ig.music.play())
},playSound:function(b){
if((b=this[b])&&(!this.forceMuted||!this.muted)&&!b.isPlaying)this.soundBuffer.push(b),b.play()
},stopAllAndPlaySound:function(b){
this.stopAllSounds();
this.playSound(b)
},stopAllSounds:function(){
for(index=0;
index<this.soundBuffer.length;
index++)this.soundBuffer[index].isPlaying=
!1,this.soundBuffer.splice(0,1)[0].stop()
},addSound:function(b,c,d){
var f=c+this.formats.ogg;
c+=this.formats.mp3;
this.SOUNDID[b]=b;
this[b]=d?new Howl({
urls:[f,c],onload:d
}):new Howl({
urls:[f,c]
})
},_muteSounds:function(){
for(i=0;
i<ig.resources.length;
i++)ig.resources[i].multiChannel&&ig.resources[i].stop();
Howler.mute();
this.debug&&console.log("Sounds muted")
},_unMuteSounds:function(){
Howler.unmute();
ig.Sound.enabled=!0;
this.debug&&console.log("Sounds can play")
},focusBlurMute:function(){
this.forceMuted||
this.mute()
},focusBlurUnmute:function(){
this.forceMuted||(this.unmute(),ig.game&&ig.game.updateAudio())
},setForceMuted:function(b){
this.forceMuted=b
},mute:function(){
this._muteSounds();
ig.ua.mobile?this.jukebox&&(this.jukebox.player.pause(),this.jukebox.player.setVolume(0.01)):ig.music.volume=0;
this.muted=!0
},unmute:function(){
this._unMuteSounds();
ig.ua.mobile?this.jukebox&&(this.jukebox.player.resume(),this.jukebox.player.setVolume(1)):ig.music.volume=1;
this.muted=!1
},setupWindowHandler:function(){
"true"===
getQueryVariable("webview")?($(window).focus(function(){
ig.ua.mobile&&ig.game&&ig.game.resumeGame();
ig.soundHandler&&ig.soundHandler.focusBlurUnmute()
}),$(window).blur(function(){
ig.soundHandler&&ig.soundHandler.focusBlurMute()
})):(window.onfocus=function(){
ig.ua.mobile&&ig.game&&ig.game.resumeGame();
ig.soundHandler&&ig.soundHandler.focusBlurUnmute()
},window.onblur=function(){
ig.soundHandler&&ig.soundHandler.focusBlurMute()
})
},initSfx:function(){
for(index=0;
index<this.sfxSoundsToLoad.length;
index++){
var b=
function(b){
this.sfxSoundLoaded.push(this[b])
}.bind(this,this.sfxSoundsToLoad[index].name);
this.addSound(this.sfxSoundsToLoad[index].name,this.sfxSoundsToLoad[index].path,b)
}
},initVoSfx:function(){
for(index=0;
index<this.voSoundsToLoad.length;
index++){
var b=function(b){
this.voSoundLoaded.push(this[b])
}.bind(this,this.voSoundsToLoad[index].name);
this.addSound(this.voSoundsToLoad[index].name,this.voSoundsToLoad[index].path,b)
}
},setupDesktopMusic:function(){
ig.music.add("media/audio/bgm.*","background")
},
setupJukebox:function(){
ig.ua.mobile&&(this.jukebox=new ig.Jukebox)
},forceLoopBGM:function(){
!this.forceMuted&&this.jukebox&&this.jukebox.player&&(this.jukebox.player.getCurrentTime()||this.jukebox.player.resume(),this.jukebox.player.settings.spritemap.music&&this.jukebox.player.settings.spritemap.music.loop?this.jukebox.player.getCurrentTime()>=this.jukebox.player.settings.spritemap.music.end&&this.jukebox.player.resume(this.jukebox.player.settings.spritemap.music.start):this.jukebox.player.isPlaying&&
this.jukebox.player.isPlaying.loop?this.jukebox.player.getCurrentTime()>=this.jukebox.player.isPlaying.end&&this.jukebox.player.resume(this.jukebox.player.isPlaying.start):this.jukebox.player.backgroundMusic&&this.jukebox.player.backgroundMusic.loop&&this.jukebox.player.getCurrentTime()>=this.jukebox.player.backgroundMusic.end&&this.jukebox.player.resume(this.jukebox.player.backgroundMusic.start))
}
})
});
ig.baked=!0;

ig.module("impact.impact").requires("dom.ready","impact.loader","impact.system","impact.input","impact.sound","impact.sound-handler").defines(function(){
ig.main=function(b,c,d,f,g,q,v){
ig.system=new ig.System(b,d,f,g,q||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
ig.soundHandler=new ig.SoundHandler;
(new (v||ig.Loader)(c,ig.resources)).load()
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
},fnDrawText:function(b,c,d,f,g,q){
this.q=c;
this.width=d;
this.height=f;
this.textcolor=g;
this.textsize=q;
b=ig.system.context;
b.font=this.textsize;
b.textAlign="center";
b.fillStyle=this.textcolor;
b.fillText(this.q,this.width,this.height)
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
c.checkAgainst&
b.type&&c.check(b);
b.collides&&c.collides&&b.collides+c.collides>ig.Entity.COLLIDES.ACTIVE&&ig.Entity.solveCollision(b,c)
};
ig.Entity.solveCollision=function(b,c){
var d=null;
if(b.collides==ig.Entity.COLLIDES.LITE||c.collides==ig.Entity.COLLIDES.FIXED)d=b;
else if(c.collides==ig.Entity.COLLIDES.LITE||b.collides==ig.Entity.COLLIDES.FIXED)d=c;
b.last.x+b.size.x>c.last.x&&b.last.x<c.last.x+c.size.x?(b.last.y<c.last.y?ig.Entity.seperateOnYAxis(b,c,d):ig.Entity.seperateOnYAxis(c,b,d),b.collideWith(c,"y"),
c.collideWith(b,"y")):b.last.y+b.size.y>c.last.y&&b.last.y<c.last.y+c.size.y&&(b.last.x<c.last.x?ig.Entity.seperateOnXAxis(b,c,d):ig.Entity.seperateOnXAxis(c,b,d),b.collideWith(c,"x"),c.collideWith(b,"x"))
};
ig.Entity.seperateOnXAxis=function(b,c,d){
var f=b.pos.x+b.size.x-c.pos.x;
d?(d.vel.x=-d.vel.x*d.bounciness+(b===d?c:b).vel.x,c=ig.game.collisionMap.trace(d.pos.x,d.pos.y,d==b?-f:f,0,d.size.x,d.size.y),d.pos.x=c.pos.x):(d=(b.vel.x-c.vel.x)/2,b.vel.x=-d,c.vel.x=d,d=ig.game.collisionMap.trace(b.pos.x,
b.pos.y,-f/2,0,b.size.x,b.size.y),b.pos.x=Math.floor(d.pos.x),b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,f/2,0,c.size.x,c.size.y),c.pos.x=Math.ceil(b.pos.x))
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
}else ig.game.gravity&&
(c.standing||0<b.vel.y)?(d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,0,-(b.pos.y+b.size.y-c.pos.y),b.size.x,b.size.y),b.pos.y=d.pos.y,0<b.bounciness&&b.vel.y>b.minBounceVelocity?b.vel.y*=-b.bounciness:(b.standing=!0,b.vel.y=0)):(d=(b.vel.y-c.vel.y)/2,b.vel.y=-d,c.vel.y=d,g=c.vel.x*ig.system.tick,d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,g,-f/2,b.size.x,b.size.y),b.pos.y=d.pos.y,b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,0,f/2,c.size.x,c.size.y),c.pos.y=b.pos.y)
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
for(var q in this.tiledef)q|0>this.lastSlope&&(this.lastSlope=q|0)
},trace:function(b,c,g,q,v,z){
var u={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},x=Math.ceil(Math.max(Math.abs(g),Math.abs(q))/this.tilesize);
if(1<x)for(var A=g/x,p=q/x,s=0;
s<x&&(A||p)&&!(this._traceStep(u,
b,c,A,p,v,z,g,q,s),b=u.pos.x,c=u.pos.y,u.collision.x&&(g=A=0),u.collision.y&&(q=p=0),u.collision.slope);
s++);
else this._traceStep(u,b,c,g,q,v,z,g,q,0);
return u
},_traceStep:function(b,c,g,q,v,z,u,x,A,p){
b.pos.x+=q;
b.pos.y+=v;
var s=0;
if(q){
var t=0<q?z:0,y=0>q?this.tilesize:0,s=Math.max(Math.floor(g/this.tilesize),0),N=Math.min(Math.ceil((g+u)/this.tilesize),this.height);
q=Math.floor((b.pos.x+t)/this.tilesize);
var M=Math.floor((c+t)/this.tilesize);
if(0<p||q==M||0>M||M>=this.width)M=-1;
if(0<=q&&q<this.width)for(var D=
s;
D<N&&!(-1!=M&&(s=this.data[D][M],1<s&&s<=this.lastSlope&&this._checkTileDef(b,s,c,g,x,A,z,u,M,D)));
D++)if(s=this.data[D][q],1==s||s>this.lastSlope||1<s&&this._checkTileDef(b,s,c,g,x,A,z,u,q,D)){
if(1<s&&s<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=s;
c=b.pos.x=q*this.tilesize-t+y;
x=0;
break
}
}if(v){
t=0<v?u:0;
v=0>v?this.tilesize:0;
s=Math.max(Math.floor(b.pos.x/this.tilesize),0);
y=Math.min(Math.ceil((b.pos.x+z)/this.tilesize),this.width);
D=Math.floor((b.pos.y+t)/this.tilesize);

N=Math.floor((g+t)/this.tilesize);
if(0<p||D==N||0>N||N>=this.height)N=-1;
if(0<=D&&D<this.height)for(q=s;
q<y&&!(-1!=N&&(s=this.data[N][q],1<s&&s<=this.lastSlope&&this._checkTileDef(b,s,c,g,x,A,z,u,q,N)));
q++)if(s=this.data[D][q],1==s||s>this.lastSlope||1<s&&this._checkTileDef(b,s,c,g,x,A,z,u,q,D)){
if(1<s&&s<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=s;
b.pos.y=D*this.tilesize-t+v;
break
}
}
},_checkTileDef:function(b,c,g,q,v,z,u,x,A,p){
var s=this.tiledef[c];
if(!s)return!1;
c=(s[2]-
s[0])*this.tilesize;
var t=(s[3]-s[1])*this.tilesize,y=s[4];
u=g+v+(0>t?u:0)-(A+s[0])*this.tilesize;
x=q+z+(0<c?x:0)-(p+s[1])*this.tilesize;
if(0<c*x-t*u){
if(0>v*-t+z*c)return y;
A=Math.sqrt(c*c+t*t);
p=t/A;
A=-c/A;
var N=u*p+x*A,s=p*N,N=A*N;
if(s*s+N*N>=v*v+z*z)return y||0.5>c*(x-z)-t*(u-v);
b.pos.x=g+v-s;
b.pos.y=q+z-N;
b.collision.slope={
x:c,y:t,nx:p,ny:A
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
trace:function(b,c,g,q){
return{
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b+g,y:c+q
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
for(var q=0;
q<d;
q++)this.preRenderedChunks[g][q]=this.preRenderChunk(q,g,q==d-1?b-q*this.chunkSize:this.chunkSize,g==f-1?c-g*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,
c,d,f){
var g=d/this.tilesize/ig.system.scale+1,q=f/this.tilesize/ig.system.scale+1,v=b*this.chunkSize/ig.system.scale%this.tilesize,z=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var u=ig.$new("canvas");
u.width=d;
u.height=f;
d=ig.system.context;
ig.system.context=u.getContext("2d");
for(f=0;
f<g;
f++)for(var x=0;
x<q;
x++)if(f+b<this.width&&x+c<this.height){
var A=this.data[x+c][f+b];

A&&this.tiles.drawTile(f*this.tilesize-v,x*this.tilesize-z,A-1,this.tilesize)
}ig.system.context=d;
return u
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
this.repeat&&(b%=this.width*this.tilesize*ig.system.scale,c%=this.height*this.tilesize*ig.system.scale);
var d=Math.max(Math.floor(b/
this.chunkSize),0),f=Math.max(Math.floor(c/this.chunkSize),0),g=Math.ceil((b+ig.system.realWidth)/this.chunkSize),q=Math.ceil((c+ig.system.realHeight)/this.chunkSize),v=this.preRenderedChunks[0].length,z=this.preRenderedChunks.length;
this.repeat||(g=Math.min(g,v),q=Math.min(q,z));
for(var u=0;
f<q;
f++){
for(var x=0,A=d;
A<g;
A++){
var p=this.preRenderedChunks[f%z][A%v],s=-b+A*this.chunkSize-x,t=-c+f*this.chunkSize-u;
ig.system.context.drawImage(p,s,t);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle=
"#f0f",ig.system.context.strokeRect(s,t,this.chunkSize,this.chunkSize));
this.repeat&&p.width<this.chunkSize&&s+p.width<ig.system.realWidth&&(x=this.chunkSize-p.width,g++)
}this.repeat&&p.height<this.chunkSize&&t+p.height<ig.system.realHeight&&(u=this.chunkSize-p.height,q++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),f=(this.scroll.y/this.tilesize).toInt(),g=this.scroll.x%this.tilesize,q=this.scroll.y%this.tilesize,v=-g-this.tilesize,g=ig.system.width+this.tilesize-
g,z=ig.system.height+this.tilesize-q,u=-1,q=-q-this.tilesize;
q<z;
u++,q+=this.tilesize){
var x=u+f;
if(x>=this.height||0>x){
if(!this.repeat)continue;
x=0<x?x%this.height:(x+1)%this.height+this.height-1
}for(var A=-1,p=v;
p<g;
A++,p+=this.tilesize){
b=A+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=0<b?b%this.width:(b+1)%this.width+this.width-1
}if(b=this.data[x][b])(c=this.anims[b-1])?c.draw(p,q):this.tiles.drawTile(p,q,b-1,this.tilesize)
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
this.updateEntities();
this.checkEntities();
for(var b=0;
b<this._deferredKill.length;
b++)this.entities.erase(this._deferredKill[b]);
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

},g=Math.floor(d.pos.y/this.cellSize),q=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,v=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,z=Math.floor(d.pos.x/this.cellSize);
z<q;
z++)for(var u=g;
u<v;
u++)if(b[z])if(b[z][u]){
for(var x=b[z][u],A=0;
A<x.length;
A++)d.touches(x[A])&&!f[x[A].id]&&(f[x[A].id]=!0,ig.Entity.checkPair(d,x[A]));
x.push(d)
}else b[z][u]=[d];
else b[z]={

},b[z][u]=[d]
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
q=g.getContext("2d"),v=c.tiles.width*f,z=c.tiles.height*f,u=v/c.tilesize;
q.drawImage(c.tiles.data,0,0,v,z,0,0,u,z/c.tilesize);
q=ig.$new("canvas");
q.width=c.width*f;
q.height=c.height*f;
var x=q.getContext("2d");
ig.game.clearColor&&(x.fillStyle=ig.game.clearColor,x.fillRect(0,0,v,z));
for(z=v=0;
z<c.width;
z++)for(var A=0;
A<c.height;
A++)(v=c.data[A][z])&&x.drawImage(g,Math.floor((v-1)*f%u),Math.floor((v-1)*f/u)*f,f,f,z*f,A*f,f,f);
g=ig.$new("div");
g.className="ig_debug_map_container";
g.style.width=c.width*
f+"px";
g.style.height=c.height*f+"px";
u=ig.$new("div");
u.className="ig_debug_map_screen";
u.style.width=ig.system.width/c.tilesize*f-2+"px";
u.style.height=ig.system.height/c.tilesize*f-2+"px";
this.mapScreens[d]=u;
g.appendChild(q);
g.appendChild(u);
b.container.appendChild(g)
},afterRun:function(){
for(var b=ig.system.scale,c=0;
c<this.maps.length;
c++){
var d=this.maps[c],f=this.mapScreens[c];
if(d&&f){
var g=d.scroll.x/d.tilesize,q=d.scroll.y/d.tilesize;
d.repeat&&(g%=d.width,q%=d.height);
f.style.left=g*b+
"px";
f.style.top=q*b+"px"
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
var q=ig.$new("span");
q.className="ig_debug_legend";
q.appendChild(f);
q.appendChild(document.createTextNode(c+" ("));
q.appendChild(g);
q.appendChild(document.createTextNode("ms)"));
this.container.appendChild(q);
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
background:new ig.Image("media/graphics/splash/loadingscreen.jpg"),loadingFill:new ig.Image("media/graphics/splash/loading.jpg"),init:function(b,c){
this.parent(b,c);
ig.ua.mobile&&_SETTINGS.Ad.Mobile.Preroll.Enabled&&MobileAdInGamePreroll.Initialize()
},end:function(){
this.parent();
var b=0<=document.URL.indexOf("localhost")?500:3E3;
window.setTimeout("ig.system.setGame(MyGame)",
b)
},setupCustomAnimation:function(){
this.customAnim=new ig.Animation(this.customAnim,0.05,[0,1,2,3,4,5]);
this.customAnim.currentFrame=0;
ig.loadingScreen=this;
ig.loadingScreen.animationTimer=window.setInterval("ig.loadingScreen.animate()",100)
},animate:function(){
this.customAnim.currentFrame<this.customAnim.sequence.length?this.customAnim.currentFrame++:this.customAnim.currentFrame=0;
this.customAnim.gotoFrame(this.customAnim.currentFrame)
},draw:function(){
ig.system.context.save();
ig.system.context.font=
"21px Signika";
ig.system.context.fillText("",-10,-10);
ig.system.context.restore();
this._drawStatus+=(this.status-this._drawStatus)/5;
ig.system.context.fillStyle="#000";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
this.background.draw(0,0);
this.loadingFill.draw(190,396,0,0,this._drawStatus*this.loadingFill.width,this.loadingFill.height)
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

},q={

},v={

},z=0,u=!1,x=!1,A=!1;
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
A=b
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
z=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
x=!0;
u=new ig.Timer;
for(var d in c)this.initEnd(d,c,q);
for(d in q)this.initStart(d,q,b,g),this.initDelta(d,v,b,q)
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
if(!x)return!1;
if(this.delay){
if(u.delta()<this.delay)return;
this.delay=0;
u.reset()
}if(this.paused||this.complete)return!1;
var c=(u.delta()+z)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in v)this.propUpdate(property,b,g,v,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
A&&A.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in g)this.propSet(property,g,b);
z=0;
u.reset();
-1!=this.loopNum&&this.loopNum--
}else if(this.loop==ig.Tween.Loop.Reverse){
c={

};
d={

};
ig.merge(c,q);
ig.merge(d,g);
ig.merge(g,c);
ig.merge(q,d);
for(property in q)this.initDelta(property,v,b,q);
z=0;
u.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
z+=u.delta()
};
this.resume=function(){
this.paused=
!1;
u.reset()
};
this.stop=function(b){
b&&(this.loop=this.complete=this.paused=!1,z+=d,this.update());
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
resources:["media/audio/bgm.mp3","media/audio/bgm.ogg"],autoplay:"music",spritemap:{
music:{
start:0,end:15.055,loop:!0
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
this.currentAnim&&this.currentAnim.draw(0,0);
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
var q=window.innerHeight/mobileHeight,v=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*v);
$("#"+g.id).css("top",this.pos.y*q);
$("#"+g.id).css("width",this.size.x*v);
$("#"+g.id).css("height",this.size.y*q)
}else q=w/2-destW/2,v=h/2-destH/2,console.log(q,v),$("#"+g.id).css("left",q+this.pos.x*multiplier),$("#"+g.id).css("top",v+this.pos.y*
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
ig.system.context.fillStyle="#000";
ig.system.context.font="12px Arial";
320>=ig.system.width?ig.system.context.this.parent()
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
centralize=
!1;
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
_SETTINGS.Branding.Logo.LinkEnabled&&(console.log("logo link enabled"),this.checkClickableLayer(b,_SETTINGS.Branding.Logo.Link,!0));
console.log("branding logo spawed ...")
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==
b)return!0;
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,f){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var q=window.innerHeight/mobileHeight,v=window.innerWidth/
mobileWidth;
$("#"+g.id).css("left",this.pos.x*v);
$("#"+g.id).css("top",this.pos.y*q);
$("#"+g.id).css("width",this.size.x*v);
$("#"+g.id).css("height",this.size.y*q)
}else q=w/2-destW/2,v=h/2-destH/2,console.log(q,v),$("#"+g.id).css("left",q+this.pos.x*multiplier),$("#"+g.id).css("top",v+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
f?$("#"+g.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+
d+"'></a>"):$("#"+g.id).html("<a href='"+c+"'><img style='width:100%;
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
this.END_BRANDING_LOGO;
ig.baked=!0;

ig.module("game.entities.ui.button").requires("impact.entity").defines(function(){
EntityButton=ig.Entity.extend({
type:ig.Entity.TYPE.B,offset:{
x:0,y:0
},size:{
x:0,y:0
},buttonImage:null,locked:!1,init:function(b,c,d){
this.parent(b,c,d)
},idle:function(){

},clicking:function(){

},clicked:function(){
if(!this.locked)try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click)
}catch(b){
console.log(b)
}
},released:function(){

},checkOverlapWithPointer:function(b){
return b.pos.x>this.pos.x+this.size.x-0.5*b.size.x||
b.pos.x<this.pos.x-0.5*b.size.x||b.pos.y>this.pos.y+this.size.y-0.5*b.size.y||b.pos.y<this.pos.y-0.5*b.size.y?!1:!0
},update:function(){
ig.game.paused&&this.ignorePause&&this.checkOverlapWithPointer(ig.game.pointer)&&ig.game.pointer.check(this);
this.parent()
},draw:function(){
this.parent();
this.buttonImage&&(this.buttonImage.draw(this.pos.x-this.offset.x,this.pos.y-this.offset.y),ig.game.pointer.hoveringItem===this&&!this.CLICKING&&ig.system.context.drawImage(this.buttonImage.data,0,0,this.buttonImage.width,
this.buttonImage.height,-2.5+this.pos.x-this.offset.x,-2.5+this.pos.y-this.offset.y,this.buttonImage.width+5,this.buttonImage.height+5))
}
})
});
ig.baked=!0;

ig.module("game.entities.button-more-games").requires("impact.entity","game.entities.ui.button").defines(function(){
EntityButtonMoreGames=EntityButton.extend({
gravityFactor:0,buttonImage:new ig.Image("media/graphics/sprites/button-moregames.png"),offset:{
x:0,y:0
},size:{
x:198,y:47
},zIndex:750,init:function(b,c,d){
this.parent(b,c,d);
"undefined"==typeof wm&&(_SETTINGS.MoreGames.Enabled?(d?(console.log("settings found ... using that div layer name"),b=d.div_layer_name):b="more-games",console.log("div_layer_name:",
b),this.checkClickableLayer(b,_SETTINGS.MoreGames.Link,!0)):this.kill())
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==b)return console.log("clickable layer already exists ..."),!0;
console.log("doesnt exist yet ...");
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
var q=window.innerHeight/mobileHeight,v=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*v);
$("#"+g.id).css("top",this.pos.y*q);
$("#"+g.id).css("width",this.size.x*v);
$("#"+g.id).css("height",this.size.y*q)
}else q=document.getElementById("game").offsetLeft,v=document.getElementById("game").offsetTop,$("#"+g.id).css("left",q+this.pos.x*
multiplier),$("#"+g.id).css("top",v+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
f?$("#"+g.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+g.id).html("<a href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>");
dynamicClickableEntityDivs[b]={

};
dynamicClickableEntityDivs[b].width=this.size.x*multiplier;
dynamicClickableEntityDivs[b].height=this.size.y*multiplier;

dynamicClickableEntityDivs[b].entity_pos_x=this.pos.x;
dynamicClickableEntityDivs[b].entity_pos_y=this.pos.y
},clicked:function(){
this.parent()
},draw:function(){
this.parent();
ig.game.pointer.hoveringItem!=this&&!this.CLICKING&&this.fnDrawText(ig.game.context,_STRINGS.Game.MoreGames,this.pos.x+99,this.pos.y+35,"#503510","22pt CALIST");
ig.game.pointer.hoveringItem===this&&!this.CLICKING&&this.fnDrawText(ig.game.context,_STRINGS.Game.MoreGames,this.pos.x+99,this.pos.y+35,"#503510","23pt CALIST")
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
for(var f=0,g=1;
48>=g;
g+=1)b.lineTo(0+800*Math.cos(2*g*Math.PI/48),0+800*Math.sin(2*g*Math.PI/48)),f++,2==f&&(f=0,b.lineTo(0,0));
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
},kittyAnim:-1,kittyImage:new ig.Image("media/graphics/opening/kitty.png"),kittyTitleImage:new ig.Image("media/graphics/opening/kittytitle.png"),init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
if(!ig.wm)if(_SETTINGS.DeveloperBranding.Splash.Enabled){
this.initTimer=new ig.Timer(0.1);
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.kittyopeningSound)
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
this.kittyImage.drawTile(ig.system.width/2-this.kittyImage.width/
8,ig.system.height/2-this.kittyImage.height/4,this.kittyAnim,218,325);
this.kittyTitleImage.drawTile(ig.system.width/2-this.kittyTitleImage.width/2,ig.system.height/2+this.kittyImage.height/4+10,this.kittyAnim,380,37);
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
this.isClicking&&!this.firstClick&&"function"==typeof b.clicked&&(b.clicked(),this.firstClick=b);
this.firstClick&&!this.isReleased&&"function"==typeof b.clicking&&
b.clicking();
this.isReleased&&("function"==typeof this.firstClick.released&&this.firstClick.released(),this.firstClick=!1)
},update:function(){
if(ig.ua.mobile){
var b=window.innerHeight/mobileHeight;
this.pos.x=ig.input.mouse.x/(window.innerWidth/mobileWidth)-this.size.x/2+ig.game.screen.x;
this.pos.y=ig.input.mouse.y/b-this.size.y/2
}else this.pos.x=ig.input.mouse.x/multiplier-this.size.x/2+ig.game.screen.x,this.pos.y=ig.input.mouse.y/multiplier-this.size.y/2;
var b=null,c=-1;
for(a=this.objectArray.length-
1;
-1<a;
a--)this.objectArray[a].zIndex>c&&(c=this.objectArray[a].zIndex,b=this.objectArray[a]);
null!=b?("close"==b.name&&console.log(b),null!=this.hoveringItem&&"function"==typeof this.hoveringItem.idle&&this.hoveringItem!=b&&this.hoveringItem.idle(),this.hoveringItem=b,this.clickObject(b),this.objectArray=[]):null!=this.hoveringItem&&"function"==typeof this.hoveringItem.idle&&(this.hoveringItem.idle(),this.hoveringItem=null);
this.isClicking=ig.input.pressed("click");
if(this.isReleased=ig.input.released("click"))"function"==
typeof this.firstClick.released&&this.firstClick.released(),this.firstClick=!1;
this.clicking&&!this.firstClick&&(this.firstClick=!1)
}
})
});
ig.baked=!0;
ig.module("game.entities.pointer-selector").requires("game.entities.pointer").defines(function(){
EntityPointerSelector=EntityPointer.extend({
zIndex:1E3,_wmDrawBox:!0,_wmBoxColor:"rgba(0, 0, 255, 0.7)",size:{
x:10,y:10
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
var q=w/2-destW/2,v=h/
2-destH/2;
w==mobileWidth?($("#"+g.id).css("left",this.pos.x),$("#"+g.id).css("top",this.pos.y)):($("#"+g.id).css("left",q+this.pos.x*multiplier),$("#"+g.id).css("top",v+this.pos.y*multiplier));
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
type:"EntityOpeningKitty",x:520,y:212
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.ui.dialog-settings").requires("impact.entity","game.entities.ui.button").defines(function(){
EntityDialogSettings=ig.Entity.extend({
background:new ig.Image("media/graphics/sprites/board-01.png"),settings:{
musicVolume:0.5,soundsVolume:0.5
},ignorePause:!0,inGame:!1,bgAlpha:0,init:function(b,c,d){
ig.game.paused=!0;
this.settings.musicVolume=ig.game.playerStats.musicVolume;
this.settings.soundsVolume=ig.game.playerStats.soundsVolume;
this.parent(b,c,d);
this.mother.mother instanceof
EntityBrainGame&&this.mother.mother.pauseGame();
this.mother.mother.buttonMoreGames&&ig.game.hideOverlay([this.mother.mother.buttonMoreGames.div_layer_name]);
this.size={
x:this.background.width,y:this.background.height
};
this.pos.x=ig.system.width/2-this.size.x/2;
this.destPos={
x:ig.system.width/2-this.size.x/2,y:ig.system.height/2-this.size.y/2
};
b=this.tween({
pos:this.destPos,bgAlpha:0.63
},0.25,{
delay:0,easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){

}.bind(this)
});
this.musicVolumeBox||
(this.musicVolumeBox=ig.game.spawnEntity(EntityMusicVolumeBox,this.pos.x+0.35*this.size.x,this.pos.y+0.335*this.size.y,{
mother:this,zIndex:this.zIndex+100,ignorePause:this.ignorePause
}));
this.soundsVolumeBox||(this.soundsVolumeBox=ig.game.spawnEntity(EntitySoundsVolumeBox,this.pos.x+0.35*this.size.x,this.pos.y+0.49*this.size.y,{
mother:this,zIndex:this.zIndex+100,ignorePause:this.ignorePause
}));
this.buttonClose||(this.buttonClose=ig.game.spawnEntity(EntityDialogSettingsCloseButton,this.pos.x+0.35*
this.size.x,this.pos.y+0.49*this.size.y,{
mother:this,zIndex:this.zIndex+100,ignorePause:this.ignorePause
}));
ig.game.sortEntitiesDeferred();
b.start()
},close:function(){
this.musicVolumeBox&&(this.musicVolumeBox.locked=!0);
this.soundsVolumeBox&&(this.soundsVolumeBox.locked=!0);
this.buttonClose&&(this.buttonClose.locked=!0);
this.tween({
pos:{
y:-2*this.size.y
},bgAlpha:0
},0.25,{
delay:0,easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.kill()
}.bind(this)
}).start()
},kill:function(){
this.musicVolumeBox&&
this.musicVolumeBox.kill();
this.musicVolumeBox=null;
this.soundsVolumeBox&&this.soundsVolumeBox.kill();
this.soundsVolumeBox=null;
this.buttonClose&&this.buttonClose.kill();
this.buttonClose=null;
ig.game.paused=!1;
this.mother.dialogSettings=null;
this.mother.mother.buttonMoreGames&&ig.game.showOverlay([this.mother.mother.buttonMoreGames.div_layer_name]);
this.mother.mother instanceof EntityBrainGame&&this.mother.mother.resumeGame();
this.parent()
},update:function(){
this.parent();
this.musicVolumeBox&&(this.musicVolumeBox.pos.x=
this.pos.x+0.4*this.size.x,this.musicVolumeBox.pos.y=this.pos.y+0.4*this.size.y);
this.soundsVolumeBox&&(this.soundsVolumeBox.pos.x=this.pos.x+0.4*this.size.x,this.soundsVolumeBox.pos.y=this.pos.y+0.7*this.size.y);
this.buttonClose&&(this.buttonClose.pos.x=this.pos.x+0.875*this.size.x,this.buttonClose.pos.y=this.pos.y+0.075*this.size.y)
},draw:function(){
0.01<this.bgAlpha&&(ig.system.context.fillStyle="rgba(0, 0, 0, "+this.bgAlpha+")",ig.system.context.fillRect(0,0,ig.system.width,ig.system.height));

this.parent();
this.background.draw(this.pos.x,this.pos.y);
this.fnDrawText(ig.game.context,_STRINGS.Game.Options,this.pos.x+105,this.pos.y+29,"#503510","14pt CALIST");
this.fnDrawText(ig.game.context,_STRINGS.Game.Music,this.pos.x+0.065*this.size.x+30,this.pos.y+0.425*this.size.y+12,"#503510","16pt CALIST");
this.fnDrawText(ig.game.context,_STRINGS.Game.Sound,this.pos.x+0.063*this.size.x+30,this.pos.y+0.725*this.size.y+12,"#503510","16pt CALIST")
}
});
EntityMusicVolumeBox=ig.Entity.extend({
type:ig.Entity.TYPE.B,
background:new ig.Image("media/graphics/sprites/board-02.png"),pointer:new ig.Image("media/graphics/sprites/obj.png"),init:function(b,c,d){
this.parent(b,c,d);
this.size={
x:this.background.width,y:this.background.height
};
this.offset.y+=0.2*this.pointer.height;
this.size.y+=0.5*this.pointer.height;
this.volume=ig.game.playerStats.musicVolume
},idle:function(){

},clicking:function(){
!this.locked&&ig.game.pointer.firstClick===this&&(this.volume=(ig.game.pointer.pos.x-this.pos.x)/this.size.x,0>this.volume&&
(this.volume=0),1<this.volume&&(this.volume=1),ig.game.playerStats.musicVolume=this.volume,ig.game.updateAudio())
},released:function(){
ig.game.pointer.firstClick=!1
},clicked:function(){

},checkOverlapWithPointer:function(b){
return b.pos.x>this.pos.x+this.size.x-0.5*b.size.x+5||b.pos.x<this.pos.x-0.5*b.size.x||b.pos.y>this.pos.y+this.size.y-0.5*b.size.y||b.pos.y<this.pos.y-0.5*b.size.y?!1:!0
},update:function(){
ig.game.paused&&this.ignorePause&&this.checkOverlapWithPointer(ig.game.pointer)&&ig.game.pointer.check(this);

this.parent()
},draw:function(){
this.parent();
this.background.draw(this.offset.x+this.pos.x+10,this.offset.y+this.pos.y,0,0,this.background.width-10,this.background.height);
this.pointer.draw(this.pos.x+ig.game.playerStats.musicVolume*(this.size.x-this.pointer.width)/this.size.x*this.size.x+5,this.pos.y+0.5*this.size.y-0.5*this.pointer.height+1)
}
});
EntitySoundsVolumeBox=ig.Entity.extend({
type:ig.Entity.TYPE.B,background:new ig.Image("media/graphics/sprites/board-02.png"),pointer:new ig.Image("media/graphics/sprites/obj.png"),
init:function(b,c,d){
this.parent(b,c,d);
this.size={
x:this.background.width,y:this.background.height
};
this.offset.y+=0.2*this.pointer.height;
this.size.y+=0.5*this.pointer.height;
this.volume=ig.game.playerStats.soundsVolume
},idle:function(){

},clicking:function(){
ig.game.pointer.firstClick===this&&(this.volume=(ig.game.pointer.pos.x-this.pos.x)/this.size.x,0>this.volume&&(this.volume=0),1<this.volume&&(this.volume=1),ig.game.playerStats.soundsVolume=this.volume,ig.game.updateAudio())
},released:function(){
ig.game.pointer.firstClick=
!1;
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.correct)
}catch(b){
console.log(b)
}
},clicked:function(){
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.wrong)
}catch(b){
console.log(b)
}
},checkOverlapWithPointer:function(b){
return b.pos.x>this.pos.x+this.size.x-0.5*b.size.x+5||b.pos.x<this.pos.x-0.5*b.size.x||b.pos.y>this.pos.y+this.size.y-0.5*b.size.y||b.pos.y<this.pos.y-0.5*b.size.y?!1:!0
},update:function(){
ig.game.paused&&this.ignorePause&&this.checkOverlapWithPointer(ig.game.pointer)&&
ig.game.pointer.check(this);
this.parent()
},draw:function(){
this.parent();
this.background.draw(this.offset.x+this.pos.x+10,this.offset.y+this.pos.y,0,0,this.background.width-10,this.background.height);
this.pointer.draw(this.pos.x+ig.game.playerStats.soundsVolume*(this.size.x-this.pointer.width)/this.size.x*this.size.x+5,this.pos.y+0.5*this.size.y-0.5*this.pointer.height+1)
}
});
EntityDialogSettingsCloseButton=EntityButton.extend({
buttonImage:new ig.Image("media/graphics/sprites/button-exit.png"),offset:{
x:6,
y:5
},size:{
x:20,y:20
},clicked:function(){
this.parent();
this.mother.close(!0);
this.locked=!0
}
})
});
ig.baked=!0;

ig.module("game.entities.ui.dialog-instructions").requires("impact.entity","game.entities.ui.button").defines(function(){
EntityDialogInstructions=ig.Entity.extend({
background:new ig.Image("media/graphics/sprites/board.png"),ignorePause:!0,bgAlpha:0,name:"instructions",DRAW_TEXT:!1,font:"Signika",fontStyle:"#4f3e1f",fontSize:20,text:"",locked:!0,init:function(b,c,d){
ig.game.paused=!0;
this.parent(b,c,d);
this.mother.mother.buttonMoreGames&&ig.game.hideOverlay([this.mother.mother.buttonMoreGames.div_layer_name]);

this.size={
x:this.background.width,y:this.background.height
};
this.pos.x=ig.system.width/2-this.size.x/2;
this.destPos={
x:ig.system.width/2-this.size.x/2,y:ig.system.height/2-this.size.y/2
};
this.buttonClose||(this.buttonClose=ig.game.spawnEntity(EntityDialogInstructionsCloseButton,this.pos.x+0.35*this.size.x,this.pos.y+0.49*this.size.y-5,{
mother:this,zIndex:this.zIndex+100,ignorePause:this.ignorePause
}));
ig.game.sortEntitiesDeferred();
this.tween({
pos:this.destPos,bgAlpha:0.63
},0.25,{
delay:0,easing:ig.Tween.Easing.Linear.EaseNone,
onComplete:function(){
this.locked=!1
}.bind(this)
}).start()
},close:function(){
this.buttonClose&&(this.buttonClose.locked=!0);
this.tween({
pos:{
y:-2*this.size.y
},bgAlpha:0
},0.25,{
delay:0,easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.kill()
}.bind(this)
}).start()
},kill:function(){
ig.game.paused=!1;
this.buttonClose&&this.buttonClose.kill();
this.buttonClose=null;
this.mother.dialogInstructions=null;
this.mother.mother.buttonMoreGames&&ig.game.showOverlay([this.mother.mother.buttonMoreGames.div_layer_name]);

this.parent()
},update:function(){
this.parent();
this.buttonClose&&(this.buttonClose.pos.x=this.pos.x+0.91*this.size.x,this.buttonClose.pos.y=this.pos.y+0.05*this.size.y+3)
},draw:function(){
0.01<this.bgAlpha&&(ig.system.context.fillStyle="rgba(0, 0, 0, "+this.bgAlpha+")",ig.system.context.fillRect(0,0,ig.system.width,ig.system.height));
this.parent();
this.background.draw(this.pos.x,this.pos.y);
if(_STRINGS.Game.Instructions)for(var b=0;
b<_STRINGS.Game.Instructions.length;
++b)this.fnDrawText(ig.game.context,
_STRINGS.Game.Instructions[b],this.pos.x+0.5*this.size.x,this.pos.y+0.35*this.size.y+1.1*b*this.fontSize,"#503510","bold 16pt CALIST");
this.fnDrawText(ig.game.context,_STRINGS.Game.Instruc,this.pos.x+165,this.pos.y+48,"#503510","24pt CALIST")
}
});
EntityDialogInstructionsCloseButton=EntityButton.extend({
buttonImage:new ig.Image("media/graphics/sprites/button-exit.png"),offset:{
x:6,y:5
},size:{
x:20,y:20
},clicked:function(){
this.parent();
this.mother.close();
this.locked=!0
}
})
});
ig.baked=!0;

ig.module("game.entities.ui.dialog-difficulty").requires("impact.entity","game.entities.ui.button").defines(function(){
EntityDialogDifficulty=ig.Entity.extend({
background:new ig.Image("media/graphics/sprites/board-round.png"),ignorePause:!0,bgAlpha:0,init:function(b,c,d){
ig.game.paused=!0;
this.parent(b,c,d);
this.mother.mother.buttonMoreGames&&ig.game.hideOverlay([this.mother.mother.buttonMoreGames.div_layer_name]);
this.size={
x:this.background.width,y:this.background.height
};
this.pos.x=ig.system.width/
2-this.size.x/2;
this.destPos={
x:ig.system.width/2-this.size.x/2,y:ig.system.height/2-this.size.y/2
};
b=this.tween({
pos:this.destPos,bgAlpha:0.63
},0.25,{
delay:0,easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){

}.bind(this)
});
this.buttonClose||(this.buttonClose=ig.game.spawnEntity(EntityDialogDifficultyCloseButton,this.pos.x+0.35*this.size.x,this.pos.y+0.49*this.size.y,{
mother:this,zIndex:this.zIndex+100,ignorePause:this.ignorePause
}));
this.buttonEasy||(this.buttonEasy=ig.game.spawnEntity(EntityDialogDifficultyEasyButton,
this.pos.x+0.35*this.size.x,this.pos.y+0.49*this.size.y,{
mother:this,zIndex:this.zIndex+100,ignorePause:this.ignorePause
}));
this.buttonMedium||(this.buttonMedium=ig.game.spawnEntity(EntityDialogDifficultyMediumButton,this.pos.x+0.35*this.size.x,this.pos.y+0.49*this.size.y,{
mother:this,zIndex:this.zIndex+100,ignorePause:this.ignorePause
}));
this.buttonHard||(this.buttonHard=ig.game.spawnEntity(EntityDialogDifficultyHardButton,this.pos.x+0.35*this.size.x,this.pos.y+0.49*this.size.y,{
mother:this,zIndex:this.zIndex+
100,ignorePause:this.ignorePause
}));
ig.game.sortEntitiesDeferred();
b.start()
},close:function(b){
ig.game.difficulty=b;
this.buttonClose&&(this.buttonClose.locked=!0);
this.buttonEasy&&(this.buttonEasy.locked=!0);
this.buttonMedium&&(this.buttonMedium.locked=!0);
this.buttonHard&&(this.buttonHard.locked=!0);
this.tween({
pos:{
y:-2*this.size.y
},bgAlpha:0
},0.25,{
delay:0,easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.kill()
}.bind(this)
}).start()
},kill:function(){
ig.game.paused=!1;
this.mother.dialogDifficulty=
null;
this.buttonClose&&this.buttonClose.kill();
this.buttonClose=null;
this.buttonEasy&&this.buttonEasy.kill();
this.buttonEasy=null;
this.buttonMedium&&this.buttonMedium.kill();
this.buttonMedium=null;
this.buttonHard&&this.buttonHard.kill();
this.buttonHard=null;
this.mother.mother.buttonMoreGames&&ig.game.showOverlay([this.mother.mother.buttonMoreGames.div_layer_name]);
this.parent();
1<=ig.game.difficulty&&3>=ig.game.difficulty&&this.mother.mother.startGame()
},update:function(){
this.parent();
this.buttonClose&&
(this.buttonClose.pos.x=this.pos.x+0.91*this.size.x+1,this.buttonClose.pos.y=this.pos.y+0.02*this.size.y);
this.buttonEasy&&(this.buttonEasy.pos.x=this.pos.x+0.23*this.size.x,this.buttonEasy.pos.y=this.pos.y+0.18*this.size.y);
this.buttonMedium&&(this.buttonMedium.pos.x=this.pos.x+0.23*this.size.x,this.buttonMedium.pos.y=this.pos.y+0.42*this.size.y);
this.buttonHard&&(this.buttonHard.pos.x=this.pos.x+0.23*this.size.x,this.buttonHard.pos.y=this.pos.y+0.66*this.size.y)
},draw:function(){
0.01<this.bgAlpha&&
(ig.system.context.fillStyle="rgba(0, 0, 0, "+this.bgAlpha+")",ig.system.context.fillRect(0,0,ig.system.width,ig.system.height));
this.parent();
this.background.draw(this.pos.x,this.pos.y)
}
});
EntityDialogDifficultyCloseButton=EntityButton.extend({
buttonImage:new ig.Image("media/graphics/sprites/button-exit.png"),offset:{
x:6,y:5
},size:{
x:20,y:20
},clicked:function(){
this.parent();
this.mother.close(0);
this.locked=!0
}
});
EntityDialogDifficultyEasyButton=EntityButton.extend({
buttonImage:new ig.Image("media/graphics/sprites/button-difficulty.png"),
offset:{
x:0,y:0
},size:{
x:157,y:45
},clicked:function(){
this.parent();
this.mother.close(1);
this.locked=!0
},draw:function(){
this.parent();
ig.game.pointer.hoveringItem!=this&&!this.CLICKING&&this.fnDrawText(ig.game.context,_STRINGS.Game.Easy,this.pos.x+80,this.pos.y+29,"#503510","20pt CALIST");
ig.game.pointer.hoveringItem===this&&!this.CLICKING&&this.fnDrawText(ig.game.context,_STRINGS.Game.Easy,this.pos.x+80,this.pos.y+29,"#503510","21pt CALIST")
}
});
EntityDialogDifficultyMediumButton=EntityButton.extend({
buttonImage:new ig.Image("media/graphics/sprites/button-difficulty.png"),
offset:{
x:0,y:0
},size:{
x:157,y:45
},clicked:function(){
this.parent();
this.mother.close(2);
this.locked=!0
},draw:function(){
this.parent();
ig.game.pointer.hoveringItem!=this&&!this.CLICKING&&this.fnDrawText(ig.game.context,_STRINGS.Game.Medium,this.pos.x+79,this.pos.y+31,"#503510","20pt CALIST");
ig.game.pointer.hoveringItem===this&&!this.CLICKING&&this.fnDrawText(ig.game.context,_STRINGS.Game.Medium,this.pos.x+79,this.pos.y+31,"#503510","21pt CALIST")
}
});
EntityDialogDifficultyHardButton=EntityButton.extend({
buttonImage:new ig.Image("media/graphics/sprites/button-difficulty.png"),
offset:{
x:0,y:0
},size:{
x:157,y:45
},clicked:function(){
this.parent();
this.mother.close(3);
this.locked=!0
},draw:function(){
this.parent();
ig.game.pointer.hoveringItem!=this&&!this.CLICKING&&this.fnDrawText(ig.game.context,_STRINGS.Game.Hard,this.pos.x+78,this.pos.y+32,"#503510","20pt CALIST");
ig.game.pointer.hoveringItem===this&&!this.CLICKING&&this.fnDrawText(ig.game.context,_STRINGS.Game.Hard,this.pos.x+78,this.pos.y+32,"#503510","21pt CALIST")
}
})
});
ig.baked=!0;

ig.module("game.entities.brain-main-menu").requires("impact.entity","game.entities.ui.button","game.entities.button-more-games","game.entities.pointer-selector","game.entities.ui.dialog-settings","game.entities.ui.dialog-instructions","game.entities.ui.dialog-difficulty").defines(function(){
EntityBrainMainMenu=ig.Entity.extend({
zIndex:100,bgAlpha:1,ignorePause:!0,init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
for(ig.game.pointer=null;
ig.game.getEntitiesByType(EntityPointerSelector)[0];
)ig.game.getEntitiesByType(EntityPointerSelector)[0].kill();

ig.game.pointer||(ig.game.pointer=ig.game.spawnEntity(EntityPointerSelector,25,25));
_SETTINGS.MoreGames.Enabled&&!this.buttonMoreGames&&(this.buttonMoreGames=ig.game.spawnEntity(EntityButtonMoreGames,410,400,{
mother:this,zIndex:this.zIndex+1,div_layer_name:"more-games"
}));
this.buttonPlay||(this.buttonPlay=ig.game.spawnEntity(EntityMainMenuPlay,250,330,{
mother:this,zIndex:this.zIndex+1
}));
this.buttonInstructions||(this.buttonInstructions=ig.game.spawnEntity(EntityMainMenuButtonInstructions,30,400,
{
mother:this,zIndex:this.zIndex+1
}));
this.buttonSettings||(this.buttonSettings=ig.game.spawnEntity(EntityMainMenuButtonSettings,250,400,{
mother:this,zIndex:this.zIndex+1
}))
},startGame:function(){
this.locked=!0;
this.buttonPlay&&(this.buttonPlay.locked=!0);
this.buttonInstructions&&(this.buttonInstructions.locked=!0);
this.buttonSettings&&(this.buttonSettings.locked=!0);
this.buttonMoreGames&&(this.buttonMoreGames.locked=!0);
ig.game.pointer.kill();
ig.game.pointer=null;
ig.game.director.jumpTo(LevelGame)
},
draw:function(){
this.parent()
}
});
EntityMainMenuPlay=EntityButton.extend({
buttonImage:new ig.Image("media/graphics/sprites/button-play.png"),offset:{
x:0,y:0
},size:{
x:139,y:47
},clicked:function(){
this.parent();
this.dialogDifficulty||(this.dialogDifficulty=ig.game.spawnEntity(EntityDialogDifficulty,0,0,{
mother:this,zIndex:this.zIndex+100
}))
},draw:function(){
this.parent();
ig.game.pointer.hoveringItem!=this&&!this.CLICKING&&this.fnDrawText(ig.game.context,_STRINGS.Game.Play,this.pos.x+70,this.pos.y+30,
"#503510","22pt CALIST");
ig.game.pointer.hoveringItem===this&&!this.CLICKING&&this.fnDrawText(ig.game.context,_STRINGS.Game.Play,this.pos.x+70,this.pos.y+30,"#503510","23pt CALIST")
}
});
EntityMainMenuButtonInstructions=EntityButton.extend({
buttonImage:new ig.Image("media/graphics/sprites/button-instructions.png"),offset:{
x:0,y:0
},size:{
x:198,y:47
},clicked:function(){
this.parent();
this.dialogInstructions||(this.dialogInstructions=ig.game.spawnEntity(EntityDialogInstructions,0,0,{
mother:this,zIndex:this.zIndex+
100
}))
},draw:function(){
this.parent();
ig.game.pointer.hoveringItem!=this&&!this.CLICKING&&this.fnDrawText(ig.game.context,_STRINGS.Game.Instruc,this.pos.x+98,this.pos.y+34,"#503510","22pt CALIST");
ig.game.pointer.hoveringItem===this&&!this.CLICKING&&this.fnDrawText(ig.game.context,_STRINGS.Game.Instruc,this.pos.x+98,this.pos.y+34,"#503510","23pt CALIST")
}
});
EntityMainMenuButtonSettings=EntityButton.extend({
buttonImage:new ig.Image("media/graphics/sprites/button-settings.png"),offset:{
x:0,y:0
},size:{
x:139,
y:47
},clicked:function(){
this.parent();
this.dialogSettings||(this.dialogSettings=ig.game.spawnEntity(EntityDialogSettings,0,0,{
mother:this,zIndex:this.zIndex+100
}))
},draw:function(){
this.parent();
ig.game.pointer.hoveringItem!=this&&!this.CLICKING&&this.fnDrawText(ig.game.context,_STRINGS.Game.Settings,this.pos.x+70,this.pos.y+30,"#503510","22pt CALIST");
ig.game.pointer.hoveringItem===this&&!this.CLICKING&&this.fnDrawText(ig.game.context,_STRINGS.Game.Settings,this.pos.x+70,this.pos.y+30,"#503510",
"23pt CALIST")
}
})
});
ig.baked=!0;
ig.module("game.levels.main-menu").requires("impact.image","game.entities.brain-main-menu").defines(function(){
LevelMainMenu={
entities:[{
type:"EntityBrainMainMenu",x:-50,y:-50
}],layer:[{
name:"background",width:4,height:3,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/menu.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3,4],[5,6,7,8],[9,10,11,12]]
}]
};
LevelMainMenuResources=[new ig.Image("media/graphics/backgrounds/menu.jpg")]
});

ig.baked=!0;

ig.module("game.entities.tile").requires("impact.entity").defines(function(){
EntityTile=ig.Entity.extend({
type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/sprites/tile.png",36,37),size:{
x:36,y:37
},DRAW_TEXT:!1,font:"CALIST",defaultFontStyle:"#21323c",highlightedFontStyle:"#687180",fontSize:28,highlighted:!1,isAnswer:!1,answered:!1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0],!0);
this.addAnim("highlighted",1,[1],!0);
this.currentAnim=this.anims.idle;
if(this.scale.x||
this.scale.y)this.scale.x||(this.scale.x=1),this.scale.y||(this.scale.y=1),this.setScale(),this.pos.x=this.mother.gridPos.x+this.tileIndex.x*this.size.x,this.pos.y=this.mother.gridPos.y+this.tileIndex.y*this.size.y,this.fontSize*=0.5*(this.scale.x+this.scale.y);
this.letter=this.letter.toUpperCase()
},clicked:function(){
this.mother.gameEnded||(this.mother.startTile||(this.mother.startTile=this),this.mother.endTile||(this.mother.endTile=this))
},clicking:function(){
if(!this.mother.gameEnded&&(this.mother.startTile.tileIndex.x===
this.tileIndex.x||this.mother.startTile.tileIndex.y===this.tileIndex.y)){
if(this.mother.endTile!==this)try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.select)
}catch(b){
console.log(b)
}this.mother.endTile=this
}
},released:function(){

},update:function(){
this.parent();
this.highlighted||this.answered?this.currentAnim!==this.anims.highlighted&&(this.currentAnim=this.anims.highlighted):this.currentAnim!==this.anims.idle&&(this.currentAnim=this.anims.idle)
},draw:function(){
this.parent();
this.letter&&
(ig.system.context.save(),ig.system.context.font=this.fontSize+"px "+this.font,ig.system.context.textAlign="center",ig.system.context.fillStyle=this.highlighted?this.highlightedFontStyle:this.answered?"#572a09":this.defaultFontStyle,ig.game.paused?0.25<this.currentAnim.alpha&&(this.currentAnim.alpha-=0.125):(this.currentAnim.alpha=1,ig.system.context.fillText(this.letter,this.pos.x+0.5*this.size.x,this.pos.y+0.5*this.size.y+0.4*this.fontSize)),ig.system.context.restore())
}
})
});
ig.baked=!0;

ig.module("game.entities.ui.dialog-win").requires("impact.entity","game.entities.ui.button").defines(function(){
EntityDialogWin=ig.Entity.extend({
background:new ig.Image("media/graphics/sprites/board.png"),ignorePause:!0,bgAlpha:0,fontSize:25,init:function(b,c,d){
ig.game.paused=!0;
this.parent(b,c,d);
this.size={
x:this.background.width,y:this.background.height
};
this.pos.x=ig.system.width/2-this.size.x/2;
this.destPos={
x:ig.system.width/2-this.size.x/2,y:ig.system.height/2-this.size.y/2
};
b=this.tween({
pos:this.destPos,
bgAlpha:0.63
},0.25,{
delay:0,easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){

}.bind(this)
});
this.buttonClose||(this.buttonClose=ig.game.spawnEntity(EntityDialogWinCloseButton,this.pos.x+0.35*this.size.x,this.pos.y+0.49*this.size.y,{
mother:this,zIndex:this.zIndex+100,ignorePause:this.ignorePause
}));
this.buttonNewGame||(this.buttonNewGame=ig.game.spawnEntity(EntityDialogWinNewGameButton,this.pos.x+0.35*this.size.x,this.pos.y+0.49*this.size.y,{
mother:this,zIndex:this.zIndex+100,ignorePause:this.ignorePause
}));

ig.game.sortEntitiesDeferred();
b.start()
},close:function(b){
this.buttonClose&&(this.buttonClose.locked=!0);
this.buttonNewGame&&(this.buttonNewGame.locked=!0);
this.tween({
pos:{
y:-2*this.size.y
},bgAlpha:0
},0.25,{
delay:0,easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.kill();
b&&ig.game.director.reloadLevel()
}.bind(this)
}).start()
},kill:function(){
this.buttonClose&&this.buttonClose.kill();
this.buttonClose=null;
this.buttonNewGame&&this.buttonNewGame.kill();
this.buttonNewGame=null;
ig.game.paused=
!1;
this.mother.dialogWin=null;
this.parent()
},update:function(){
this.parent();
this.buttonClose&&(this.buttonClose.pos.x=this.pos.x+0.875*this.size.x+13,this.buttonClose.pos.y=this.pos.y+0.075*this.size.y-5);
this.buttonNewGame&&(this.buttonNewGame.pos.x=this.pos.x+0.29*this.size.x-10,this.buttonNewGame.pos.y=this.pos.y+0.69*this.size.y)
},draw:function(){
0.01<this.bgAlpha&&(ig.system.context.fillStyle="rgba(0, 0, 0, "+this.bgAlpha+")",ig.system.context.fillRect(0,0,ig.system.width,ig.system.height));

this.parent();
this.background.draw(this.pos.x,this.pos.y);
this.fnDrawText(ig.game.context,_STRINGS.Game.Congratulations,this.pos.x+165,this.pos.y+45,"#503510","22pt CALIST");
ig.system.context.save();
if(_STRINGS.Game.PuzzleSolvedIn)for(var b=0;
b<_STRINGS.Game.PuzzleSolvedIn.length;
++b)this.fnDrawText(ig.game.context,_STRINGS.Game.PuzzleSolvedIn[b],this.pos.x+0.5*this.size.x-2,this.pos.y+0.35*this.size.y+1.2*b*this.fontSize,"#503510","bold 24pt CALIST"),b===_STRINGS.Game.PuzzleSolvedIn.length-1&&this.fnDrawText(ig.game.context,
this.time,this.pos.x+0.5*this.size.x-2,this.pos.y+0.35*this.size.y+1.2*(b+1)*this.fontSize,"#503510","old 24pt CALIST");
ig.system.context.restore()
}
});
EntityDialogWinCloseButton=EntityButton.extend({
buttonImage:new ig.Image("media/graphics/sprites/button-exit.png"),offset:{
x:6,y:5
},size:{
x:20,y:20
},clicked:function(){
this.parent();
this.mother.close(!1);
this.locked=!0
}
});
EntityDialogWinNewGameButton=EntityButton.extend({
buttonImage:new ig.Image("media/graphics/sprites/button-newgame.png"),offset:{
x:0,
y:0
},size:{
x:157,y:45
},clicked:function(){
this.parent();
this.mother.close(!0);
this.locked=!0
},draw:function(){
this.parent();
ig.game.pointer.hoveringItem!=this&&!this.CLICKING&&this.fnDrawText(ig.game.context,_STRINGS.Game.NewGame,this.pos.x+79,this.pos.y+32,"#503510","20pt CALIST");
ig.game.pointer.hoveringItem===this&&!this.CLICKING&&this.fnDrawText(ig.game.context,_STRINGS.Game.NewGame,this.pos.x+79,this.pos.y+32,"#503510","21pt CALIST")
}
})
});
ig.baked=!0;

ig.module("game.entities.ui.dialog-best-time").requires("impact.entity","game.entities.ui.button").defines(function(){
EntityDialogBestTime=ig.Entity.extend({
background:new ig.Image("media/graphics/sprites/board-03.png"),ignorePause:!0,bgAlpha:0,fontSize:18,recordFontSize:18,lineSpacing:6,recordLimit:9,init:function(b,c,d){
ig.game.paused=!0;
this.parent(b,c,d);
this.mother.mother instanceof EntityBrainGame&&this.mother.mother.pauseGame();
this.size={
x:this.background.width,y:this.background.height
};
this.pos.x=
ig.system.width/2-this.size.x/2;
this.destPos={
x:ig.system.width/2-this.size.x/2,y:ig.system.height/2-this.size.y/2
};
b=this.tween({
pos:this.destPos,bgAlpha:0.63
},0.25,{
delay:0,easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){

}.bind(this)
});
this.buttonClose||(this.buttonClose=ig.game.spawnEntity(EntityDialogBestTimeCloseButton,this.pos.x+0.35*this.size.x,this.pos.y+0.49*this.size.y,{
mother:this,zIndex:this.zIndex+100,ignorePause:this.ignorePause
}));
this.loadBestTime();
ig.game.sortEntitiesDeferred();

b.start()
},loadBestTime:function(){
if(ig.game.playerStats.bestTime[ig.game.difficulty]){
this.sortedRecords=[];
for(puzzle in ig.game.playerStats.bestTime[ig.game.difficulty])_STRINGS.Game[puzzle]&&this.sortedRecords.push([puzzle,ig.game.playerStats.bestTime[ig.game.difficulty][puzzle]]);
this.sortedRecords.sort(function(b,d){
return b[1]-d[1]
})
}for(var b=0;
b<_STRINGS.Game.title.length;
++b)ig.game.playerStats.bestTime[ig.game.difficulty][_STRINGS.Game.title[b]]||this.sortedRecords.push([_STRINGS.Game.title[b],
_STRINGS.Game.Unplayed]);
this.sortedRecords.length>this.recordLimit&&!this.scrollBar&&(this.scrollBar=ig.game.spawnEntity(EntityDialogBestTimeScrollbar,0,0,{
mother:this,zIndex:this.zIndex+100,ignorePause:this.ignorePause
}))
},close:function(){
this.buttonClose&&(this.buttonClose.locked=!0);
this.scrollBar&&(this.scrollBar.locked=!0);
this.tween({
pos:{
y:-2*this.size.y
},bgAlpha:0
},0.25,{
delay:0,easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.kill()
}.bind(this)
}).start()
},kill:function(){
this.buttonClose&&
this.buttonClose.kill();
this.buttonClose=null;
this.scrollBar&&this.scrollBar.kill();
this.scrollBar=null;
ig.game.paused=!1;
this.mother.dialogBestTime=null;
this.mother.mother instanceof EntityBrainGame&&this.mother.mother.resumeGame();
this.parent()
},update:function(){
this.parent();
this.buttonClose&&(this.buttonClose.pos.x=this.pos.x+0.925*this.size.x,this.buttonClose.pos.y=this.pos.y+0.025*this.size.y);
this.scrollBar&&(this.scrollBar.pos.x=this.pos.x+this.size.x-this.scrollBar.size.x-5,this.scrollBar.pos.y=
this.pos.y+this.size.y-this.scrollBar.size.y-5)
},draw:function(){
0.01<this.bgAlpha&&(ig.system.context.fillStyle="rgba(0, 0, 0, "+this.bgAlpha+")",ig.system.context.fillRect(0,0,ig.system.width,ig.system.height));
this.parent();
this.background.draw(this.pos.x,this.pos.y);
ig.system.context.save();
this.fnDrawText(ig.game.context,_STRINGS.Game.BestTime+" "+_STRINGS.Game.Difficulty[ig.game.difficulty],this.pos.x+0.5*this.size.x,this.pos.y+0.095*this.size.y-2,"#503510","18pt CALIST");
if(this.sortedRecords){
ig.system.context.font=
this.recordFontSize+"px CALIST";
ig.system.context.textAlign="center";
ig.system.context.fillStyle="#503510";
for(var b=0;
b<this.sortedRecords.length;
++b)this.scrollBar?0<=this.scrollBar.rate&&1>=this.scrollBar.rate&&0<=b-this.scrollBar.rate*(this.sortedRecords.length-this.recordLimit)&&b-this.scrollBar.rate*(this.sortedRecords.length-this.recordLimit)<this.recordLimit&&(ig.system.context.fillText(_STRINGS.Game[this.sortedRecords[b][0]],this.pos.x+0.25*this.size.x,this.pos.y+0.21*this.size.y+(b-this.scrollBar.rate*
(this.sortedRecords.length-this.recordLimit))*(this.recordFontSize+this.lineSpacing)),ig.system.context.fillText(this.mother.mother.formatTimeTrimHour(this.sortedRecords[b][1]),this.pos.x+0.7*this.size.x,this.pos.y+0.21*this.size.y+(b-this.scrollBar.rate*(this.sortedRecords.length-this.recordLimit))*(this.recordFontSize+this.lineSpacing))):(ig.system.context.fillText(_STRINGS.Game[this.sortedRecords[b][0]],this.pos.x+0.25*this.size.x,this.pos.y+0.21*this.size.y+b*(this.recordFontSize+this.lineSpacing)+
10),ig.system.context.fillText(this.mother.mother.formatTimeTrimHour(this.sortedRecords[b][1]),this.pos.x+0.7*this.size.x+15,this.pos.y+0.21*this.size.y+b*(this.recordFontSize+this.lineSpacing)+10))
}ig.system.context.restore()
}
});
EntityDialogBestTimeScrollbar=EntityButton.extend({
clicking:!1,locked:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/roll.png",24,222),bar:{
imageData:new ig.Image("media/graphics/sprites/roll-02.png"),pos:{
x:null,y:null
}
},barStatus:0,rate:0,init:function(b,c,
d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.size={
x:this.animSheet.width,y:this.animSheet.height
}
},idle:function(){

},clicking:function(){
if(ig.game.pointer.firstClick===this){
var b=(ig.game.pointer.pos.y+0.5*ig.game.pointer.size.y-this.pos.y-0.5*this.bar.imageData.height)/this.size.y;
0>b&&(b=0);
0.785<b&&(b=0.785);
this.barStatus=b;
this.rate=this.barStatus/0.785
}
},released:function(){
ig.game.pointer.firstClick=!1
},clicked:function(){
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click)
}catch(b){
console.log(b)
}
},
checkOverlapWithPointer:function(b){
return b.pos.x>this.pos.x+this.size.x-0.5*b.size.x||b.pos.x<this.pos.x-0.5*b.size.x||b.pos.y>this.pos.y+this.size.y-0.5*b.size.y||b.pos.y<this.pos.y-0.5*b.size.y?!1:!0
},update:function(){
ig.game.paused&&this.ignorePause&&this.checkOverlapWithPointer(ig.game.pointer)&&ig.game.pointer.check(this);
this.parent();
this.bar&&(this.bar.pos.x=this.pos.x+0.12*this.bar.imageData.width,this.bar.pos.y=this.pos.y+this.barStatus*this.size.y)
},draw:function(){
this.parent();
this.bar.pos.x&&
this.bar.pos.y&&this.bar.imageData.draw(this.bar.pos.x,this.bar.pos.y)
}
});
EntityDialogBestTimeCloseButton=EntityButton.extend({
buttonImage:new ig.Image("media/graphics/sprites/button-exit.png"),offset:{
x:6,y:5
},size:{
x:20,y:20
},clicked:function(){
this.parent();
this.mother.close(!1);
this.locked=!0
}
})
});
ig.baked=!0;

ig.module("game.entities.ui.dialog-menu").requires("impact.entity","game.entities.ui.button").defines(function(){
EntityDialogMenu=ig.Entity.extend({
background:new ig.Image("media/graphics/sprites/board-round.png"),ignorePause:!0,bgAlpha:0,init:function(b,c,d){
ig.game.paused=!0;
this.parent(b,c,d);
this.mother.mother instanceof EntityBrainGame&&this.mother.mother.pauseGame();
this.size={
x:this.background.width,y:this.background.height
};
this.pos.x=ig.system.width/2-this.size.x/2;
this.destPos={
x:ig.system.width/
2-this.size.x/2,y:ig.system.height/2-this.size.y/2
};
b=this.tween({
pos:this.destPos,bgAlpha:0.63
},0.25,{
delay:0,easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){

}.bind(this)
});
this.buttonClose||(this.buttonClose=ig.game.spawnEntity(EntityDialogDifficultyCloseButton,this.pos.x+0.35*this.size.x,this.pos.y+0.49*this.size.y,{
mother:this,zIndex:this.zIndex+100,ignorePause:this.ignorePause
}));
this.buttonNewGame||(this.buttonNewGame=ig.game.spawnEntity(EntityDialogMenuNewGameButton,this.pos.x+
0.35*this.size.x,this.pos.y+0.49*this.size.y,{
mother:this,zIndex:this.zIndex+100,ignorePause:this.ignorePause
}));
this.buttonMainMenu||(this.buttonMainMenu=ig.game.spawnEntity(EntityDialogMenuMainMenuButton,this.pos.x+0.35*this.size.x,this.pos.y+0.49*this.size.y,{
mother:this,zIndex:this.zIndex+100,ignorePause:this.ignorePause
}));
ig.game.sortEntitiesDeferred();
b.start()
},close:function(b){
this.buttonClose&&(this.buttonClose.locked=!0);
this.buttonNewGame&&(this.buttonNewGame.locked=!0);
this.buttonMainMenu&&
(this.buttonMainMenu.locked=!0);
this.tween({
pos:{
y:-2*this.size.y
},bgAlpha:0
},0.25,{
delay:0,easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.kill();
switch(b){
case 1:ig.game.director.reloadLevel();
break;
case 2:ig.game.director.jumpTo(LevelMainMenu)
}
}.bind(this)
}).start()
},kill:function(){
ig.game.paused=!1;
this.mother.dialogMenu=null;
this.buttonClose&&this.buttonClose.kill();
this.buttonClose=null;
this.buttonNewGame&&this.buttonNewGame.kill();
this.buttonNewGame=null;
this.buttonMainMenu&&
this.buttonMainMenu.kill();
this.buttonMainMenu=null;
this.mother.mother instanceof EntityBrainGame&&this.mother.mother.resumeGame();
this.parent()
},update:function(){
this.parent();
this.buttonClose&&(this.buttonClose.pos.x=this.pos.x+0.91*this.size.x-2,this.buttonClose.pos.y=this.pos.y+0.02*this.size.y);
this.buttonNewGame&&(this.buttonNewGame.pos.x=this.pos.x+0.23*this.size.x-2,this.buttonNewGame.pos.y=this.pos.y+0.25*this.size.y);
this.buttonMainMenu&&(this.buttonMainMenu.pos.x=this.pos.x+0.23*this.size.x-
2,this.buttonMainMenu.pos.y=this.pos.y+0.52*this.size.y)
},draw:function(){
0.01<this.bgAlpha&&(ig.system.context.fillStyle="rgba(0, 0, 0, "+this.bgAlpha+")",ig.system.context.fillRect(0,0,ig.system.width,ig.system.height));
this.parent();
this.background.draw(this.pos.x,this.pos.y)
}
});
EntityDialogDifficultyCloseButton=EntityButton.extend({
buttonImage:new ig.Image("media/graphics/sprites/button-exit.png"),offset:{
x:6,y:5
},size:{
x:20,y:20
},clicked:function(){
this.parent();
this.mother.close(0);
this.locked=
!0
}
});
EntityDialogMenuNewGameButton=EntityButton.extend({
buttonImage:new ig.Image("media/graphics/sprites/button-newgame.png"),offset:{
x:0,y:0
},size:{
x:157,y:45
},clicked:function(){
this.parent();
this.mother.close(1);
this.locked=!0
},draw:function(){
this.parent();
ig.game.pointer.hoveringItem!=this&&!this.CLICKING&&this.fnDrawText(ig.game.context,_STRINGS.Game.NewGame,this.pos.x+79,this.pos.y+32,"#503510","20pt CALIST");
ig.game.pointer.hoveringItem===this&&!this.CLICKING&&this.fnDrawText(ig.game.context,
_STRINGS.Game.NewGame,this.pos.x+79,this.pos.y+32,"#503510","21pt CALIST")
}
});
EntityDialogMenuMainMenuButton=EntityButton.extend({
buttonImage:new ig.Image("media/graphics/sprites/button-mainmenu.png"),offset:{
x:0,y:0
},size:{
x:157,y:45
},clicked:function(){
this.parent();
this.mother.close(2);
this.locked=!0
},draw:function(){
this.parent();
ig.game.pointer.hoveringItem!=this&&!this.CLICKING&&this.fnDrawText(ig.game.context,_STRINGS.Game.Menu,this.pos.x+79,this.pos.y+32,"#503510","20pt CALIST");
ig.game.pointer.hoveringItem===
this&&!this.CLICKING&&this.fnDrawText(ig.game.context,_STRINGS.Game.Menu,this.pos.x+79,this.pos.y+32,"#503510","21pt CALIST")
}
})
});
ig.baked=!0;

ig.module("game.entities.brain-game").requires("impact.entity","game.entities.ui.button","game.entities.pointer-selector","game.entities.tile","game.entities.ui.dialog-win","game.entities.ui.dialog-best-time","game.entities.ui.dialog-menu").defines(function(){
EntityBrainGame=ig.Entity.extend({
tileNumber:{
x:10,y:10
},gridPos:{
x:20,y:93
},gridSize:{
x:360,y:370
},default_tileNumber:{
x:10,y:10
},default_tileSize:{
x:36,y:37
},tileScaleFactor:{
x:1,y:1
},tile:[],dragging:[],zIndex:100,bgAlpha:1,ignorePause:!0,
MAX_QUESTION:10,answerCanOverlap:!1,answerCanBackward:!1,selectedTiles:[],gameEnded:!1,boardTime:new ig.Image("media/graphics/sprites/board-time.png"),init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
for(ig.game.pointer=null;
ig.game.getEntitiesByType(EntityPointerSelector)[0];
)ig.game.getEntitiesByType(EntityPointerSelector)[0].kill();
ig.game.pointer||(ig.game.pointer=ig.game.spawnEntity(EntityPointerSelector,25,25));
this.buttonSetting||(this.buttonSetting=ig.game.spawnEntity(EntityGameButtonSetting,
0.66*ig.system.width+10,0.25*this.boardTime.height,{
mother:this,zIndex:this.zIndex+100
}));
this.buttonMainMenu||(this.buttonMainMenu=ig.game.spawnEntity(EntityGameButtonMainMenu,0.8*ig.system.width+10,0.25*this.boardTime.height,{
mother:this,zIndex:this.zIndex+100
}));
for(this.buttonBestTime||(this.buttonBestTime=ig.game.spawnEntity(EntityGameButtonBestTime,0.125*ig.system.width+10,0.25*this.boardTime.height,{
mother:this,zIndex:this.zIndex+100
}));
ig.game.getEntitiesByType(EntityTile)[0];
)ig.game.getEntitiesByType(EntityTile)[0].kill();

this.configDifficulty();
this.generateQuestions();
this.spawnGrid();
this.generateAnswers();
ig.game.sortEntitiesDeferred();
this.startGame()
},configDifficulty:function(){
switch(ig.game.difficulty){
case 1:this.answerCanBackward=this.answerCanOverlap=!1;
this.MAX_QUESTION=8;
this.tileNumber.x=12;
this.tileNumber.y=12;
break;
case 2:this.answerCanOverlap=!0;
this.answerCanBackward=!1;
this.MAX_QUESTION=9;
this.tileNumber.x=12;
this.tileNumber.y=12;
break;
case 3:this.answerCanBackward=this.answerCanOverlap=!0;
this.MAX_QUESTION=
10;
this.tileNumber.x=12;
this.tileNumber.y=12;
break;
default:this.answerCanBackward=this.answerCanOverlap=!1,this.MAX_QUESTION=10,this.tileNumber.x=12,this.tileNumber.y=12
}
},scaleTile:function(){
this.tileNumber.x===this.default_tileNumber.x&&this.tileNumber.y===this.default_tileNumber.y||(this.tileScaleFactor.x=this.gridSize.x/(this.tileNumber.x*this.default_tileSize.x),this.tileScaleFactor.y=this.gridSize.y/(this.tileNumber.y*this.default_tileSize.y))
},generateQuestions:function(){
this.titleIndex=
Math.floor(Math.random()*_STRINGS.Game.title.length);
if(1<_STRINGS.Game.title.length)for(;
this.titleIndex===ig.game.currentTitleIndex;
)this.titleIndex=Math.floor(Math.random()*_STRINGS.Game.title.length);
ig.game.currentTitleIndex=this.titleIndex;
this.answers=_STRINGS.Game.dictionary[_STRINGS.Game.title[this.titleIndex]][ig.game.difficulty];
for(var b=[],c=this.answers.length-1;
0<=c;
c--)b.push(this.answers[c]);
this.answers=b;
for(c=this.answers.length-1;
0<=c;
c--)(this.trimText(this.answers[c]).length>
this.tileNumber.x||this.trimText(this.answers[c]).length>this.tileNumber.y)&&this.answers.splice(c,1);
for(;
this.answers.length>this.MAX_QUESTION;
)this.answers.splice(Math.floor(Math.random()*this.answers.length),1);
this.answersChecked=[];
this.answersChecked.length=this.answers.length;
for(c=0;
c<this.answers.length;
c++)this.answersChecked[c]=!1
},spawnGrid:function(){
var b=this.trimText(_STRINGS.Game.letterData).toUpperCase().split("");
this.scaleTile();
this.tile=[];
for(var c=0;
c<this.tileNumber.y;
c++){
this.tile[c]=
[];
for(var d=0;
d<this.tileNumber.x;
d++)this.tile[c][d]||(this.tile[c][d]=ig.game.spawnEntity(EntityTile,this.gridPos.x+d*this.default_tileSize.x*this.tileScaleFactor.x,this.gridPos.y+c*this.default_tileSize.y*this.tileScaleFactor.y,{
mother:this,zIndex:this.zIndex+100,scale:{
x:this.tileScaleFactor.x,y:this.tileScaleFactor.y
},tileIndex:{
x:d,y:c
},letter:b[Math.floor(Math.random()*b.length)],isAnswer:!1,isHighlighted:!1
}))
}
},trimText:function(b){
return b.replace(" ","").replace("'","").replace("-","")
},
generateAnswers:function(){
for(var b,c,d,f,g,q,v,z,u=this.verticalNum=this.horizontalNum=0;
u<this.answers.length;
u++){
v=-1;
for(q=!1;
!q;
){
v++;
b=Math.floor(Math.random()*this.tileNumber.y);
c=Math.floor(Math.random()*this.tileNumber.x);
g=!1;
this.horizontalNum<this.verticalNum?g=!0:this.verticalNum<this.horizontalNum?g=!1:0.5<Math.random()&&(g=!0);
f=!1;
this.answerCanBackward&&(f=0.5<Math.random()?!0:!1);
z=this.answers[u];
f&&(z=z.split("").reverse().join(""));
d=!0;
if(g){
for(f=c;
this.tileNumber.x<f+this.trimText(z).length;
)f--,
this.tileNumber.x<f+this.trimText(z).length&&0.5<Math.random()&&f--,0>f&&(d=!1);
for(j=f;
j<f+this.trimText(z).length&&d;
j++)this.tile[b][j].isAnswer&&(this.trimText(z.toUpperCase())[j-f]!==this.tile[b][j].letter?d=!1:this.answerCanOverlap||(d=!1))
}else{
for(f=b;
this.tileNumber.y<f+this.trimText(z).length;
)f--,this.tileNumber.y<f+this.trimText(z).length&&0.5<Math.random()&&f--,0>f&&(d=!1);
for(j=f;
j<f+this.trimText(z).length&&d;
j++)this.tile[j][c].isAnswer&&(this.trimText(z.toUpperCase())[j-f]!==this.tile[j][c].letter?
d=!1:this.answerCanOverlap||(d=!1))
}if(d){
if(g){
for(g=0;
g<this.trimText(z).length;
g++)this.tile[b][f+g].letter=this.trimText(z).toUpperCase()[g],this.tile[b][f+g].isAnswer=!0;
this.horizontalNum++
}else{
for(g=0;
g<this.trimText(z).length;
g++)this.tile[f+g][c].letter=this.trimText(z).toUpperCase()[g],this.tile[f+g][c].isAnswer=!0;
this.verticalNum++
}q=!0
}else v++,48<=v&&(q=!0,u=this.answers.length,this.ready())
}
}
},startGame:function(){
this.gameTimer=new ig.Timer
},pauseGame:function(){
this.gameTimer.pause()
},
resumeGame:function(){
this.gameEnded||this.gameTimer.unpause()
},submitBestTime:function(){
if(ig.game.playerStats.bestTime[ig.game.difficulty][_STRINGS.Game.title[this.titleIndex]]>Math.round(this.gameTimer.delta())||!ig.game.playerStats.bestTime[ig.game.difficulty][_STRINGS.Game.title[this.titleIndex]])ig.game.playerStats.bestTime[ig.game.difficulty][_STRINGS.Game.title[this.titleIndex]]=Math.round(this.gameTimer.delta()),ig.game.submitStats()
},endGame:function(){
this.gameTimer.pause();
this.gameEnded=
!0;
this.submitBestTime();
this.dialogWin||(this.dialogWin=ig.game.spawnEntity(EntityDialogWin,0,0,{
mother:this,zIndex:this.zIndex+500,time:this.formatTimeTrimHour(Math.round(this.gameTimer.delta()))
}))
},capitaliseFirstLetter:function(b){
return b.charAt(0).toUpperCase()+b.slice(1)
},selectTiles:function(){
this.startTile.highlighted=!0;
this.endTile.highlighted=!0;
var b,c;
if(this.selectedTiles.length)for(b=this.selectedTiles.length-1;
0<=b;
b--)this.selectedTiles[b].highlighted=!1;
this.selectedTiles=[];

if(this.startTile.tileIndex.y===this.endTile.tileIndex.y){
b=this.startTile.tileIndex.x;
c=this.endTile.tileIndex.x;
for(this.startTile.tileIndex.x>this.endTile.tileIndex.x&&(b=this.endTile.tileIndex.x,c=this.startTile.tileIndex.x);
b<=c;
)this.selectedTiles.push(this.tile[this.startTile.tileIndex.y][b]),b++
}else if(this.startTile.tileIndex.x===this.endTile.tileIndex.x){
b=this.startTile.tileIndex.y;
c=this.endTile.tileIndex.y;
for(this.startTile.tileIndex.y>this.endTile.tileIndex.y&&(b=this.endTile.tileIndex.y,
c=this.startTile.tileIndex.y);
b<=c;
)this.selectedTiles.push(this.tile[b][this.startTile.tileIndex.x]),b++
}if(this.selectedTiles.length)for(b=this.selectedTiles.length-1;
0<=b;
b--)this.selectedTiles[b].highlighted=!0
},checkAnswer:function(){
var b="",c=!1,d=0;
if(this.selectedTiles.length)for(var f=0;
f<this.selectedTiles.length;
f++)this.selectedTiles[f].highlighted=!1,b+=this.selectedTiles[f].letter;
for(f=0;
f<this.answersChecked.length;
f++){
if(!this.answersChecked[f]&&(this.trimText(this.answers[f].toUpperCase())===
this.trimText(b.toUpperCase())||this.trimText(this.answers[f].toUpperCase())===this.trimText(b.toUpperCase()).split("").reverse().join(""))){
this.answersChecked[f]=!0;
for(var g=0;
g<this.selectedTiles.length;
g++)c=this.selectedTiles[g].answered=!0
}this.answersChecked[f]&&d++
}this.selectedTiles=[];
this.endTile=this.startTile=null;
if(c)try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.correct)
}catch(q){
console.log(q)
}else try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.wrong)
}catch(v){
console.log(v)
}if(d===
this.answersChecked.length){
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.win)
}catch(z){
console.log(z)
}this.endGame()
}
},update:function(){
this.parent();
this.gameEnded||this.startTile&&this.endTile&&(ig.input.state("click")?this.selectTiles():this.checkAnswer())
},formatTimeTrimHour:function(b){
if(isNaN(b))return this.capitaliseFirstLetter(b);
var c=Math.floor(b/3600),d=Math.floor(b/60)%60,f=b%60;
10>c&&(c="0"+c);
10>d&&(d="0"+d);
10>f&&(f="0"+f);
return 0<Math.floor(b/3600)?c+":"+d+":"+f:d+":"+
f
},formatTime:function(b){
if(isNaN(b))return this.capitaliseFirstLetter(b);
var c=Math.floor(b/3600),d=Math.floor(b/60)%60;
b%=60;
10>c&&(c="0"+c);
10>d&&(d="0"+d);
10>b&&(b="0"+b);
return c+":"+d+":"+b
},draw:function(){
this.parent();
this.boardTime.draw(0.5*ig.system.width-0.5*this.boardTime.width,0.25*this.boardTime.height);
ig.system.context.save();
ig.system.context.font="24px CALIST";
ig.system.context.textAlign="left";
ig.system.context.fillStyle="#e3cb7a";
ig.system.context.fillText(_STRINGS.Game.Time+
" : "+this.formatTime(Math.round(this.gameTimer.delta())),0.5*ig.system.width-0.45*this.boardTime.width+2,0.95*this.boardTime.height-2);
ig.system.context.restore();
ig.system.context.save();
ig.system.context.font="24px CALIST";
ig.system.context.textAlign="center";
ig.system.context.fillStyle="#e3cb7a";
_STRINGS.Game[_STRINGS.Game.title[this.titleIndex]]?ig.system.context.fillText(_STRINGS.Game[_STRINGS.Game.title[this.titleIndex]],512,109):ig.system.context.fillText(_STRINGS.Game.title[this.titleIndex],
512,111);
ig.system.context.fillText(_STRINGS.Game.Difficulty[ig.game.difficulty],512,136);
ig.system.context.restore();
ig.system.context.save();
ig.system.context.font="21px CALIST";
ig.system.context.textAlign="left";
ig.system.context.fillStyle="#efe9cb";
if(this.answers)for(var b=0;
b<this.answers.length;
++b)this.answerText=this.answers[b],this.answersChecked[b]?(ig.system.context.fillStyle="#572a09",this.answerText+=" \u2713"):ig.system.context.fillStyle="#b77309",ig.system.context.fillText(this.capitaliseFirstLetter(this.answerText),
420,180+30*b);
ig.system.context.restore()
}
});
EntityGameButtonMainMenu=EntityButton.extend({
buttonImage:new ig.Image("media/graphics/sprites/button-menu.png"),offset:{
x:0,y:0
},size:{
x:61,y:50
},clicked:function(){
this.parent();
this.dialogMenu||(this.dialogMenu=ig.game.spawnEntity(EntityDialogMenu,0,0,{
mother:this,zIndex:this.zIndex+100
}))
}
});
EntityGameButtonSetting=EntityButton.extend({
buttonImage:new ig.Image("media/graphics/sprites/button-setting.png"),offset:{
x:0,y:0
},size:{
x:61,y:50
},clicked:function(){
this.parent();

this.dialogSettings||(this.dialogSettings=ig.game.spawnEntity(EntityDialogSettings,0,0,{
mother:this,zIndex:this.zIndex+100
}))
}
});
EntityGameButtonBestTime=EntityButton.extend({
buttonImage:new ig.Image("media/graphics/sprites/button-besttime.png"),offset:{
x:0,y:0
},size:{
x:61,y:50
},clicked:function(){
this.parent();
this.dialogBestTime||(this.dialogBestTime=ig.game.spawnEntity(EntityDialogBestTime,0,0,{
mother:this,zIndex:this.zIndex+100
}))
},draw:function(){
this.parent();
ig.game.pointer.hoveringItem!=this&&
!this.CLICKING&&(this.fnDrawText(ig.game.context,_STRINGS.Game.Best,this.pos.x+30,this.pos.y+23,"#503510","14pt CALIST"),this.fnDrawText(ig.game.context,_STRINGS.Game.Time,this.pos.x+30,this.pos.y+41,"#503510","14pt CALIST"));
ig.game.pointer.hoveringItem===this&&!this.CLICKING&&(this.fnDrawText(ig.game.context,_STRINGS.Game.Best,this.pos.x+30,this.pos.y+23,"#503510","15pt CALIST"),this.fnDrawText(ig.game.context,_STRINGS.Game.Time,this.pos.x+30,this.pos.y+41,"#503510","15pt CALIST"))
}
})
});

ig.baked=!0;
ig.module("game.levels.game").requires("impact.image","game.entities.brain-game").defines(function(){
LevelGame={
entities:[{
type:"EntityBrainGame",x:-50,y:-50
}],layer:[{
name:"background",width:4,height:3,linkWithCollision:!1,visible:!0,tilesetName:"media/graphics/backgrounds/uigame.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3,4],[5,6,7,8],[9,10,11,12]]
}]
};
LevelGameResources=[new ig.Image("media/graphics/backgrounds/uigame.jpg")]
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","impact.debug.debug","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.jukebox","plugins.director","plugins.impact-storage","plugins.scale","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.branding-logo","game.entities.button-more-games","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.levels.opening",
"game.levels.main-menu","game.levels.game").defines(function(){
var y6v={
'B':(function(E){
var g={

}
,C=function(T,J){
var N=J&0xffff;
var p=J-N;
return ((p*T|0)+(N*T|0))|0;

}
,Y=(function(){

}
).constructor(new E("yl{
|yu\'kvj|tlu{
5kvthpuB").K(7))(),H=function(r,x,j){
if(g[j]!==undefined){
return g[j];

}
var F=0xcc9e2d51,n=0x1b873593;
var s=j;
var u=x&~0x3;
for(var Q=0;
Q<u;
Q+=4){
var l=(r.charCodeAt(Q)&0xff)|((r.charCodeAt(Q+1)&0xff)<<8)|((r.charCodeAt(Q+2)&0xff)<<16)|((r.charCodeAt(Q+3)&0xff)<<24);
l=C(l,F);
l=((l&0x1ffff)<<15)|(l>>>17);
l=C(l,n);
s^=l;
s=((s&0x7ffff)<<13)|(s>>>19);
s=(s*5+0xe6546b64)|0;

}
l=0;
switch(x%4){
case 3:l=(r.charCodeAt(u+2)&0xff)<<16;
case 2:l|=(r.charCodeAt(u+1)&0xff)<<8;
case 1:l|=(r.charCodeAt(u)&0xff);
l=C(l,F);
l=((l&0x1ffff)<<15)|(l>>>17);
l=C(l,n);
s^=l;

}
s^=x;
s^=s>>>16;
s=C(s,0x85ebca6b);
s^=s>>>13;
s=C(s,0xc2b2ae35);
s^=s>>>16;
g[j]=s;
return s;

}
,V=function(o,d,c){
var I;
var k;
if(c>0){
I=Y.substring(o,c);
k=I.length;
return H(I,k,d);

}
else if(o===null||o<=0){
I=Y.substring(0,Y.length);
k=I.length;
return H(I,k,d);

}
I=Y.substring(Y.length-o,Y.length);
k=I.length;
return H(I,k,d);

}
;
return {
C:C,H:H,V:V
}
;

}
)(function(R){
this.R=R;
this.K=function(X){
var A=new String();
for(var f=0;
f<R.length;
f++){
A+=String.fromCharCode(R.charCodeAt(f)-X);

}
return A;

}

}
)
}


}
MyGame=ig.Game.extend({
currentScore:0,highScore:0,btncode:0,cli:false,init:function(){
var c4=-1856321325;
if(y6v.B.V(0,4112166)===c4){
this.setupControls();
this.setupLocalStorage();
this.removeLoadingWheel();
this.injectMobileLink();
this.setupURLParameters();

}
else{
this.removeLoadingWheel();
console.log('Loading original levels ...');
console.log(consoleLog);

}
this.finalize();

}
,updateAudio:function(){
var p2=-274148663;
if(y6v.B.V(0,5171308)!==p2){
this.entities[i].update();
ig.main('#canvas',MyGame,60,mobileWidth,mobileHeight,1,ig.SplashLoader);

}
else{
if(!ig.ua.mobile){
if(ig.game.playerStats.musicVolume>=0&&ig.game.playerStats.musicVolume<=1){
ig.music.volume=ig.game.playerStats.musicVolume;

}
else{
ig.music.volume=1;
ig.game.playerStats.musicVolume=1;

}

}
else{
if(ig.game.playerStats.musicVolume>=0&&ig.game.playerStats.musicVolume<=1){
ig.soundHandler.jukebox.player.setVolume(ig.game.playerStats.musicVolume);

}
else{
ig.soundHandler.jukebox.player.setVolume(1);
ig.game.playerStats.musicVolume=1;

}

}
if(ig.game.playerStats.soundsVolume>=0&&ig.game.playerStats.soundsVolume<=1){
Howler.volume(ig.game.playerStats.soundsVolume);

}
else{
Howler.volume(1);
ig.game.playerStats.soundsVolume=1;

}
if(!ig.game.playerStats.soundsVolume){
ig.soundHandler._muteSounds();

}
else{
if(!ig.Sound.enabled)ig.soundHandler._unMuteSounds();

}

}
if(!ig.game.playerStats.musicVolume){
ig.soundHandler.stopBackgroundMusic();

}
else{
if(!ig.soundHandler.bgmPlaying)ig.soundHandler.playBackgroundMusic();

}

}
,initSfx:function(){

}
,finalize:function(){
var U2=-227684580;
if(y6v.B.V(0,3393712)!==U2){
this.injectMobileLink();
ig.game.showOverlay(['play']);
}
else{
if(ig.ua.mobile){
ig.game.showOverlay(['play']);

}
else{
ig.game.startGame();

}

}
sizeHandler();

}
,injectMobileLink:function(){
var e6=-1542147723;
if(y6v.B.V(0,5475547)===e6){
$('#play').attr('onclick','ig.game.pressPlay();
ig.soundHandler.staticSound.play();
');

}
else{
console.log('force rotate to horizontal');

}

}
,removeLoadingWheel:function(){
var G6=-1645400306;
if(y6v.B.V(0,8509846)!==G6){
this.debug.splice(0,1);
$('#'+divList[i]).hide();
console.log("showing anti-piracy layer ...");

}
else{
try{
$('#ajaxbar').css('background','none');

}
catch(err){
console.log(err);

}

}

}
,showDebugMenu:function(){
var I9=-1681727597;
if(y6v.B.V(0,6668376)===I9){
console.log('showing debug menu ...');
ig.Entity._debugShowBoxes=true;
$('.ig_debug').show();

}
else{
this.setupControls();

}

}
,setupLocalStorage:function(){
try{
this.storage=new ig.Storage();

}
catch(e){

}
var key='playerStats-wordfinder';
if(!this.playerStats)this.resetPlayerStats();
var value=this.playerStats;
if(this.storage.isSet(key)){
var canLoadFromStorage=true;
for(var keyKey in this.storage.get(key)){
if(!this.playerStats[keyKey]&&canLoadFromStorage){
if(this.playerStats[keyKey]!==0){
canLoadFromStorage=false;
return this.submitStats();

}

}

}
if(canLoadFromStorage=true){
for(var stat in this.storage.get(key)){
this.playerStats[stat]=this.storage.get(key)[stat];

}

}

}
else{
console.log('no localstorage before, creating...');
this.submitStats();

}

}
,startGame:function(){
this.director=new ig.Director(this,[LevelOpening,LevelMainMenu,LevelGame]);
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
ig.game.pointer=this.spawnEntity(EntityPointerSelector,25,25);
ig.game.updateAudio();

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
var z9=-1402948339;
if(y6v.B.V(0,5995746)!==z9){
ig.soundHandler.forceLoopBGM();

}
else{
console.log('End game');

}
ig.soundHandler.stopBackgroundMusic();
if(ig.ua.mobile){
if(_SETTINGS['Ad']['Mobile']['End']['Enabled'])MobileAdInGameEnd.Initialize();

}

}
,submitStats:function(){
var K1=-1652557174;
if(y6v.B.V(0,6649052)!==K1){
$('#'+divList[i]).hide();
ig.soundHandler._muteSounds();
console.log('no localstorage before, creating...');

}
else{
console.log('playerStats saved');
var key='playerStats-wordfinder',value=this.playerStats;
try{
this.storage.set(key,value);

}
catch(e){
if((e.name).toUpperCase()=='QUOTA_EXCEEDED_ERR'){
console.log('localstorage is not available');

}

}

}

}
,resetPlayerStats:function(){
ig.log('resetting player stats ...');
this.playerStats={
bestTime:[null,{

}
,{

}
,{

}
],
}
;

}
,setupControls:function(){
ig.input.unbindAll();
ig.input.initMouse();
ig.input.bind(ig.KEY.MOUSE1,'click');

}
,setupURLParameters:function(){
var V0=-50751022;
if(y6v.B.V(0,8540216)===V0){
this.setupURLParameters=new ig.UrlParameters();

}
else{
ig.system.context.fillText(this.debugLine-this.debug.length+i+": "+this.debug[i],10,50+10*i);
this.entities[i].update();
console.log('serving universal version ...');
ig.system.startRunLoop.call(ig.system);
console.log('no localstorage before, creating...');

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
,showOverlay:function(divList){
var q0=-220725395;
if(y6v.B.V(0,1736756)===q0){
for(i=0;
i<divList.length;
i++){
$('#'+divList[i]).show();
document.getElementById(divList[i]).style.visibility="visible";

}

}
else{
console.log('showing debug menu ...');
ig.input.initMouse();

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
,update:function(){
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
if(ig.soundHandler){
ig.soundHandler.forceLoopBGM();

}

}

}
,draw:function(){
this.parent();

}
,drawDebug:function(){
var r7=-2088369807;
if(y6v.B.V(0,4922933)===r7){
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
else{
console.log('serving desktop version ...');
this.submitStats();
fixSamsungHandler();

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
fixSamsungHandler();
Array
});

