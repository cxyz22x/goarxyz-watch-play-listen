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
GameOverCapt:"GAME OVER",Completed:"You have completed",Level:"Level",LevelCapt:"LEVEL",NoMoves:"No more moves",HighScores:"High Scores",ScoreCapt:"SCORE",CollectCandies:"Collect These Candies",MusicCapt:"MUSIC",SoundCapt:"SOUND",Play:"Play",Options:"Options",Scores:"Scores",MoreGames:"More Games",Home:"Home",Back:"Back",Targets:"Target"
},Results:{
Title:"High score"
}
},fonts={
font1:"riffic"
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
},TapToStartAudioUnlock:{
Enabled:!1
},Gamecenter:{
Enabled:!0
},Versioning:{
Version:"1.0.0",Build:"4",DisplayLog:!0,DrawVersion:!0,FontSize:"16px",FontFamily:"Arial",FillStyle:"#000000"
}
};
"undefined"!==typeof _SETTINGS.Versioning&&null!==_SETTINGS.Versioning&&!0===_SETTINGS.Versioning.DisplayLog&&console.log("Release: v"+_SETTINGS.Versioning.Version+"+build."+_SETTINGS.Versioning.Build);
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
c=c||G;
var d=c.createElement("script");
d.text=b;
c.head.appendChild(d).parentNode.removeChild(d)
}function e(b){
var c=!!b&&"length"in b&&b.length,d=j.type(b);
return"function"!==d&&!j.isWindow(b)&&("array"===d||0===c||"number"==
typeof c&&0<c&&c-1 in b)
}function f(b,c){
return b.nodeName&&b.nodeName.toLowerCase()===c.toLowerCase()
}function l(b,c,d){
return j.isFunction(c)?j.grep(b,function(b,x){
return!!c.call(b,x,b)!==d
}):c.nodeType?j.grep(b,function(b){
return b===c!==d
}):"string"!=typeof c?j.grep(b,function(b){
return-1<Ka.call(c,b)!==d
}):Fc.test(c)?j.filter(c,b,d):(c=j.filter(c,b),j.grep(b,function(b){
return-1<Ka.call(c,b)!==d&&1===b.nodeType
}))
}function p(b,c){
for(;
(b=b[c])&&1!==b.nodeType;
);
return b
}function q(b){
return b
}
function g(b){
throw b;

}function m(b,c,d,g){
var P;
try{
b&&j.isFunction(P=b.promise)?P.call(b).done(c).fail(d):b&&j.isFunction(P=b.then)?P.call(b,c,d):c.apply(void 0,[b].slice(g))
}catch(e){
d.apply(void 0,[e])
}
}function n(){
G.removeEventListener("DOMContentLoaded",n);
b.removeEventListener("load",n);
j.ready()
}function r(){
this.expando=j.expando+r.uid++
}function s(b,c,d){
var g;
if(void 0===d&&1===b.nodeType)if(g="data-"+c.replace(Gc,"-$&").toLowerCase(),d=b.getAttribute(g),"string"==typeof d){
try{
d="true"===
d||"false"!==d&&("null"===d?null:d===+d+""?+d:Hc.test(d)?JSON.parse(d):d)
}catch(j){

}R.set(b,c,d)
}else d=void 0;
return d
}function t(b,c,d,g){
var P,e=1,f=20,m=g?function(){
return g.cur()
}:function(){
return j.css(b,c,"")
},n=m(),r=d&&d[3]||(j.cssNumber[c]?"":"px"),l=(j.cssNumber[c]||"px"!==r&&+n)&&Ma.exec(j.css(b,c));
if(l&&l[3]!==r){
r=r||l[3];
d=d||[];
l=+n||1;
do e=e||".5",l/=e,j.style(b,c,l+r);
while(e!==(e=m()/n)&&1!==e&&--f)
}return d&&(l=+l||+n||0,P=d[1]?l+(d[1]+1)*d[2]:+d[2],g&&(g.unit=r,g.start=l,g.end=
P)),P
}function u(b,c){
for(var d,g,P=[],e=0,f=b.length;
e<f;
e++)if(g=b[e],g.style)if(d=g.style.display,c){
if("none"===d&&(P[e]=F.get(g,"display")||null,P[e]||(g.style.display="")),""===g.style.display&&Ua(g)){
d=P;
var m=e,n,r=void 0;
n=g.ownerDocument;
var l=g.nodeName;
n=(g=Jb[l])?g:(r=n.body.appendChild(n.createElement(l)),g=j.css(r,"display"),r.parentNode.removeChild(r),"none"===g&&(g="block"),Jb[l]=g,g);
d[m]=n
}
}else"none"!==d&&(P[e]="none",F.set(g,"display",d));
for(e=0;
e<f;
e++)null!=P[e]&&(b[e].style.display=
P[e]);
return b
}function y(b,c){
var d;
return d="undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName(c||"*"):"undefined"!=typeof b.querySelectorAll?b.querySelectorAll(c||"*"):[],void 0===c||c&&f(b,c)?j.merge([b],d):d
}function A(b,c){
for(var d=0,g=b.length;
d<g;
d++)F.set(b[d],"globalEval",!c||F.get(c[d],"globalEval"))
}function C(b,c,d,g,P){
for(var e,f,m,n,r=c.createDocumentFragment(),l=[],s=0,p=b.length;
s<p;
s++)if(e=b[s],e||0===e)if("object"===j.type(e))j.merge(l,e.nodeType?[e]:e);
else if(Ic.test(e)){
f=
f||r.appendChild(c.createElement("div"));
m=(Kb.exec(e)||["",""])[1].toLowerCase();
m=V[m]||V._default;
f.innerHTML=m[1]+j.htmlPrefilter(e)+m[2];
for(m=m[0];
m--;
)f=f.lastChild;
j.merge(l,f.childNodes);
f=r.firstChild;
f.textContent=""
}else l.push(c.createTextNode(e));
r.textContent="";
for(s=0;
e=l[s++];
)if(g&&-1<j.inArray(e,g))P&&P.push(e);
else if(n=j.contains(e.ownerDocument,e),f=y(r.appendChild(e),"script"),n&&A(f),d)for(m=0;
e=f[m++];
)Lb.test(e.type||"")&&d.push(e);
return r
}function N(){
return!0
}function T(){
return!1
}
function ua(){
try{
return G.activeElement
}catch(b){

}
}function ja(b,c,d,g,e,f){
var m,n;
if("object"==typeof c){
"string"!=typeof d&&(g=g||d,d=void 0);
for(n in c)ja(b,n,d,g,c[n],f);
return b
}if(null==g&&null==e?(e=d,g=d=void 0):null==e&&("string"==typeof d?(e=g,g=void 0):(e=g,g=d,d=void 0)),!1===e)e=T;
else if(!e)return b;
return 1===f&&(m=e,e=function(b){
return j().off(b),m.apply(this,arguments)
},e.guid=m.guid||(m.guid=j.guid++)),b.each(function(){
j.event.add(this,c,e,g,d)
})
}function H(b,c){
return f(b,"table")&&
f(11!==c.nodeType?c:c.firstChild,"tr")?j(">tbody",b)[0]||b:b
}function Va(b){
return b.type=(null!==b.getAttribute("type"))+"/"+b.type,b
}function U(b){
var c=Jc.exec(b.type);
return c?b.type=c[1]:b.removeAttribute("type"),b
}function Mb(b,c){
var d,g,e,f,m,n;
if(1===c.nodeType){
if(F.hasData(b)&&(d=F.access(b),g=F.set(c,d),n=d.events))for(e in delete g.handle,g.events={

},n){
d=0;
for(g=n[e].length;
d<g;
d++)j.event.add(c,e,n[e][d])
}R.hasData(b)&&(f=R.access(b),m=j.extend({

},f),R.set(c,m))
}
}function oa(b,c,g,
pb){
c=Nb.apply([],c);
var e,f,m,n,r=0,l=b.length,s=l-1,p=c[0],t=j.isFunction(p);
if(t||1<l&&"string"==typeof p&&!K.checkClone&&Kc.test(p))return b.each(function(d){
var e=b.eq(d);
t&&(c[0]=p.call(this,d,e.html()));
oa(e,c,g,pb)
});
if(l&&(e=C(c,b[0].ownerDocument,!1,b,pb),f=e.firstChild,1===e.childNodes.length&&(e=f),f||pb)){
f=j.map(y(e,"script"),Va);
for(m=f.length;
r<l;
r++)n=e,r!==s&&(n=j.clone(n,!0,!0),m&&j.merge(f,y(n,"script"))),g.call(b[r],n,r);
if(m){
e=f[f.length-1].ownerDocument;
j.map(f,U);
for(r=0;
r<
m;
r++)n=f[r],Lb.test(n.type||"")&&!F.access(n,"globalEval")&&j.contains(e,n)&&(n.src?j._evalUrl&&j._evalUrl(n.src):d(n.textContent.replace(Mc,""),e))
}
}return b
}function Wa(b,c,d){
for(var g=c?j.filter(c,b):b,e=0;
null!=(c=g[e]);
e++)d||1!==c.nodeType||j.cleanData(y(c)),c.parentNode&&(d&&j.contains(c.ownerDocument,c)&&A(y(c,"script")),c.parentNode.removeChild(c));
return b
}function Na(b,c,d){
var g,e,f,m,n=b.style;
return d=d||Xa(b),d&&(m=d.getPropertyValue(c)||d[c],""!==m||j.contains(b.ownerDocument,b)||
(m=j.style(b,c)),!K.pixelMarginRight()&&qb.test(m)&&Ob.test(c)&&(g=n.width,e=n.minWidth,f=n.maxWidth,n.minWidth=n.maxWidth=n.width=m,m=d.width,n.width=g,n.minWidth=e,n.maxWidth=f)),void 0!==m?m+"":m
}function Pb(b,c){
return{
get:function(){
return b()?void delete this.get:(this.get=c).apply(this,arguments)
}
}
}function W(b){
var c=j.cssProps[b];
if(!c){
var c=j.cssProps,d;
a:if(d=b,!(d in Qb)){
for(var g=d[0].toUpperCase()+d.slice(1),e=Rb.length;
e--;
)if(d=Rb[e]+g,d in Qb)break a;
d=void 0
}c=c[b]=d||b
}return c
}
function X(b,c,d){
return(b=Ma.exec(c))?Math.max(0,b[2]-(d||0))+(b[3]||"px"):c
}function Y(b,c,d,g,e){
var f=0;
for(c=d===(g?"border":"content")?4:"width"===c?1:0;
4>c;
c+=2)"margin"===d&&(f+=j.css(b,d+va[c],!0,e)),g?("content"===d&&(f-=j.css(b,"padding"+va[c],!0,e)),"margin"!==d&&(f-=j.css(b,"border"+va[c]+"Width",!0,e))):(f+=j.css(b,"padding"+va[c],!0,e),"padding"!==d&&(f+=j.css(b,"border"+va[c]+"Width",!0,e)));
return f
}function Sb(b,c,d){
var g,e=Xa(b),f=Na(b,c,e),m="border-box"===j.css(b,"boxSizing",
!1,e);
return qb.test(f)?f:(g=m&&(K.boxSizingReliable()||f===b.style[c]),"auto"===f&&(f=b["offset"+c[0].toUpperCase()+c.slice(1)]),f=parseFloat(f)||0,f+Y(b,c,d||(m?"border":"content"),g,e)+"px")
}function O(b,c,d,g,e){
return new O.prototype.init(b,c,d,g,e)
}function pa(){
Ya&&(!1===G.hidden&&b.requestAnimationFrame?b.requestAnimationFrame(pa):b.setTimeout(pa,j.fx.interval),j.fx.tick())
}function S(){
return b.setTimeout(function(){
Fa=void 0
}),Fa=j.now()
}function Z(b,c){
var d,g=0,e={
height:b
};
for(c=c?1:
0;
4>g;
g+=2-c)d=va[g],e["margin"+d]=e["padding"+d]=b;
return c&&(e.opacity=e.width=b),e
}function Tb(b,c,d){
for(var g,e=(ea.tweeners[c]||[]).concat(ea.tweeners["*"]),f=0,j=e.length;
f<j;
f++)if(g=e[f].call(d,c,b))return g
}function ea(b,c,d){
var g,e,f=0,m=ea.prefilters.length,n=j.Deferred().always(function(){
delete r.elem
}),r=function(){
if(e)return!1;
for(var c=Fa||S(),c=Math.max(0,l.startTime+l.duration-c),d=1-(c/l.duration||0),g=0,z=l.tweens.length;
g<z;
g++)l.tweens[g].run(d);
return n.notifyWith(b,[l,d,
c]),1>d&&z?c:(z||n.notifyWith(b,[l,1,0]),n.resolveWith(b,[l]),!1)
},l=n.promise({
elem:b,props:j.extend({

},c),opts:j.extend(!0,{
specialEasing:{

},easing:j.easing._default
},d),originalProperties:c,originalOptions:d,startTime:Fa||S(),duration:d.duration,tweens:[],createTween:function(c,d){
var g=j.Tween(b,l.opts,c,d,l.opts.specialEasing[c]||l.opts.easing);
return l.tweens.push(g),g
},stop:function(c){
var d=0,g=c?l.tweens.length:0;
if(e)return this;
for(e=!0;
d<g;
d++)l.tweens[d].run(1);
return c?(n.notifyWith(b,
[l,1,0]),n.resolveWith(b,[l,c])):n.rejectWith(b,[l,c]),this
}
});
c=l.props;
d=l.opts.specialEasing;
var s,p,t,q;
for(g in c)if(s=j.camelCase(g),p=d[s],t=c[g],Array.isArray(t)&&(p=t[1],t=c[g]=t[0]),g!==s&&(c[s]=t,delete c[g]),q=j.cssHooks[s],q&&"expand"in q)for(g in t=q.expand(t),delete c[s],t)g in c||(c[g]=t[g],d[g]=p);
else d[s]=p;
for(;
f<m;
f++)if(g=ea.prefilters[f].call(l,b,c,l.opts))return j.isFunction(g.stop)&&(j._queueHooks(l.elem,l.opts.queue).stop=j.proxy(g.stop,g)),g;
return j.map(c,Tb,l),j.isFunction(l.opts.start)&&
l.opts.start.call(b,l),l.progress(l.opts.progress).done(l.opts.done,l.opts.complete).fail(l.opts.fail).always(l.opts.always),j.fx.timer(j.extend(r,{
elem:b,anim:l,queue:l.opts.queue
})),l
}function wa(b){
return(b.match(aa)||[]).join(" ")
}function xa(b){
return b.getAttribute&&b.getAttribute("class")||""
}function rb(b,c,d,g){
var e;
if(Array.isArray(c))j.each(c,function(c,z){
d||Nc.test(b)?g(b,z):rb(b+"["+("object"==typeof z&&null!=z?c:"")+"]",z,d,g)
});
else if(d||"object"!==j.type(c))g(b,c);
else for(e in c)rb(b+
"["+e+"]",c[e],d,g)
}function Ub(b){
return function(c,d){
"string"!=typeof c&&(d=c,c="*");
var g,e=0,f=c.toLowerCase().match(aa)||[];
if(j.isFunction(d))for(;
g=f[e++];
)"+"===g[0]?(g=g.slice(1)||"*",(b[g]=b[g]||[]).unshift(d)):(b[g]=b[g]||[]).push(d)
}
}function Vb(b,c,d,g){
function e(n){
var l;
return f[n]=!0,j.each(b[n]||[],function(b,x){
var j=x(c,d,g);
return"string"!=typeof j||m||f[j]?m?!(l=j):void 0:(c.dataTypes.unshift(j),e(j),!1)
}),l
}var f={

},m=b===sb;
return e(c.dataTypes[0])||!f["*"]&&e("*")
}function tb(b,
c){
var d,g,e=j.ajaxSettings.flatOptions||{

};
for(d in c)void 0!==c[d]&&((e[d]?b:g||(g={

}))[d]=c[d]);
return g&&j.extend(!0,b,g),b
}var ya=[],G=b.document,Oc=Object.getPrototypeOf,za=ya.slice,Nb=ya.concat,ub=ya.push,Ka=ya.indexOf,Za={

},Wb=Za.toString,$a=Za.hasOwnProperty,Xb=$a.toString,Pc=Xb.call(Object),K={

},j=function(b,c){
return new j.fn.init(b,c)
},Qc=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Rc=/^-ms-/,Sc=/-([a-z])/g,Tc=function(b,c){
return c.toUpperCase()
};
j.fn=j.prototype={
jquery:"3.2.1",constructor:j,
length:0,toArray:function(){
return za.call(this)
},get:function(b){
return null==b?za.call(this):0>b?this[b+this.length]:this[b]
},pushStack:function(b){
b=j.merge(this.constructor(),b);
return b.prevObject=this,b
},each:function(b){
return j.each(this,b)
},map:function(b){
return this.pushStack(j.map(this,function(c,d){
return b.call(c,d,c)
}))
},slice:function(){
return this.pushStack(za.apply(this,arguments))
},first:function(){
return this.eq(0)
},last:function(){
return this.eq(-1)
},eq:function(b){
var c=this.length;

b=+b+(0>b?c:0);
return this.pushStack(0<=b&&b<c?[this[b]]:[])
},end:function(){
return this.prevObject||this.constructor()
},push:ub,sort:ya.sort,splice:ya.splice
};
j.extend=j.fn.extend=function(){
var b,c,d,g,e,f,m=arguments[0]||{

},n=1,l=arguments.length,r=!1;
"boolean"==typeof m&&(r=m,m=arguments[n]||{

},n++);
"object"==typeof m||j.isFunction(m)||(m={

});
for(n===l&&(m=this,n--);
n<l;
n++)if(null!=(b=arguments[n]))for(c in b)d=m[c],g=b[c],m!==g&&(r&&g&&(j.isPlainObject(g)||(e=Array.isArray(g)))?(e?(e=!1,f=d&&
Array.isArray(d)?d:[]):f=d&&j.isPlainObject(d)?d:{

},m[c]=j.extend(r,f,g)):void 0!==g&&(m[c]=g));
return m
};
j.extend({
expando:"jQuery"+("3.2.1"+Math.random()).replace(/\D/g,""),isReady:!0,error:function(b){
throw Error(b);

},noop:function(){

},isFunction:function(b){
return"function"===j.type(b)
},isWindow:function(b){
return null!=b&&b===b.window
},isNumeric:function(b){
var c=j.type(b);
return("number"===c||"string"===c)&&!isNaN(b-parseFloat(b))
},isPlainObject:function(b){
var c,d;
return!(!b||"[object Object]"!==
Wb.call(b))&&(!(c=Oc(b))||(d=$a.call(c,"constructor")&&c.constructor,"function"==typeof d&&Xb.call(d)===Pc))
},isEmptyObject:function(b){
for(var c in b)return!1;
return!0
},type:function(b){
return null==b?b+"":"object"==typeof b||"function"==typeof b?Za[Wb.call(b)]||"object":typeof b
},globalEval:function(b){
d(b)
},camelCase:function(b){
return b.replace(Rc,"ms-").replace(Sc,Tc)
},each:function(b,c){
var d,g=0;
if(e(b))for(d=b.length;
g<d&&!1!==c.call(b[g],g,b[g]);
g++);
else for(g in b)if(!1===c.call(b[g],g,
b[g]))break;
return b
},trim:function(b){
return null==b?"":(b+"").replace(Qc,"")
},makeArray:function(b,c){
var d=c||[];
return null!=b&&(e(Object(b))?j.merge(d,"string"==typeof b?[b]:b):ub.call(d,b)),d
},inArray:function(b,c,d){
return null==c?-1:Ka.call(c,b,d)
},merge:function(b,c){
for(var d=+c.length,g=0,e=b.length;
g<d;
g++)b[e++]=c[g];
return b.length=e,b
},grep:function(b,c,d){
for(var g=[],e=0,f=b.length,j=!d;
e<f;
e++)d=!c(b[e],e),d!==j&&g.push(b[e]);
return g
},map:function(b,c,d){
var g,f,j=0,m=[];
if(e(b))for(g=
b.length;
j<g;
j++)f=c(b[j],j,d),null!=f&&m.push(f);
else for(j in b)f=c(b[j],j,d),null!=f&&m.push(f);
return Nb.apply([],m)
},guid:1,proxy:function(b,c){
var d,g,e;
if("string"==typeof c&&(d=b[c],c=b,b=d),j.isFunction(b))return g=za.call(arguments,2),e=function(){
return b.apply(c||this,g.concat(za.call(arguments)))
},e.guid=b.guid=b.guid||j.guid++,e
},now:Date.now,support:K
});
"function"==typeof Symbol&&(j.fn[Symbol.iterator]=ya[Symbol.iterator]);
j.each("Boolean Number String Function Array Date RegExp Object Error Symbol".split(" "),
function(b,c){
Za["[object "+c+"]"]=c.toLowerCase()
});
var qa,vb=b,D=function(b,c,d,g){
var e,f,j,m,n,l=c&&c.ownerDocument,r=c?c.nodeType:9;
if(d=d||[],"string"!=typeof b||!b||1!==r&&9!==r&&11!==r)return d;
if(!g&&((c?c.ownerDocument||c:ba)!==E&&ra(c),c=c||E,ca)){
if(11!==r&&(m=Uc.exec(b)))if(e=m[1])if(9===r){
if(!(f=c.getElementById(e)))return d;
if(f.id===e)return d.push(f),d
}else{
if(l&&(f=l.getElementById(e))&&Oa(c,f)&&f.id===e)return d.push(f),d
}else{
if(m[2])return sa.apply(d,c.getElementsByTagName(b)),
d;
if((e=m[3])&&L.getElementsByClassName&&c.getElementsByClassName)return sa.apply(d,c.getElementsByClassName(e)),d
}if(L.qsa&&!ab[b+" "]&&(!Q||!Q.test(b))){
if(1!==r)l=c,n=b;
else if("object"!==c.nodeName.toLowerCase()){
(j=c.getAttribute("id"))?j=j.replace(Yb,Zb):c.setAttribute("id",j=I);
f=Pa(b);
for(e=f.length;
e--;
)f[e]="#"+j+" "+bb(f[e]);
n=f.join(",");
l=wb.test(b)&&xb(c.parentNode)||c
}if(n)try{
return sa.apply(d,l.querySelectorAll(n)),d
}catch(s){

}finally{
j===I&&c.removeAttribute("id")
}
}
}return $b(b.replace(cb,
"$1"),c,d,g)
},yb=function(){
function b(d,g){
return c.push(d+" ")>B.cacheLength&&delete b[c.shift()],b[d+" "]=g
}var c=[];
return b
},fa=function(b){
return b[I]=!0,b
},ha=function(b){
var c=E.createElement("fieldset");
try{
return!!b(c)
}catch(d){
return!1
}finally{
c.parentNode&&c.parentNode.removeChild(c)
}
},zb=function(b,c){
for(var d=b.split("|"),g=d.length;
g--;
)B.attrHandle[d[g]]=c
},ac=function(b,c){
var d=c&&b,g=d&&1===b.nodeType&&1===c.nodeType&&b.sourceIndex-c.sourceIndex;
if(g)return g;
if(d)for(;
d=d.nextSibling;
)if(d===
c)return-1;
return b?1:-1
},Vc=function(b){
return function(c){
return"input"===c.nodeName.toLowerCase()&&c.type===b
}
},Wc=function(b){
return function(c){
var d=c.nodeName.toLowerCase();
return("input"===d||"button"===d)&&c.type===b
}
},bc=function(b){
return function(c){
return"form"in c?c.parentNode&&!1===c.disabled?"label"in c?"label"in c.parentNode?c.parentNode.disabled===b:c.disabled===b:c.isDisabled===b||c.isDisabled!==!b&&Xc(c)===b:c.disabled===b:"label"in c&&c.disabled===b
}
},Aa=function(b){
return fa(function(c){
return c=
+c,fa(function(d,g){
for(var e,f=b([],d.length,c),j=f.length;
j--;
)d[e=f[j]]&&(d[e]=!(g[e]=d[e]))
})
})
},xb=function(b){
return b&&"undefined"!=typeof b.getElementsByTagName&&b
},cc=function(){

},bb=function(b){
for(var c=0,d=b.length,g="";
c<d;
c++)g+=b[c].value;
return g
},db=function(b,c,d){
var g=c.dir,e=c.next,f=e||g,j=d&&"parentNode"===f,m=Yc++;
return c.first?function(c,d,z){
for(;
c=c[g];
)if(1===c.nodeType||j)return b(c,d,z);
return!1
}:function(c,d,z){
var M,n,l,r=[ia,m];
if(z)for(;
c=c[g];
){
if((1===c.nodeType||
j)&&b(c,d,z))return!0
}else for(;
c=c[g];
)if(1===c.nodeType||j)if(l=c[I]||(c[I]={

}),n=l[c.uniqueID]||(l[c.uniqueID]={

}),e&&e===c.nodeName.toLowerCase())c=c[g]||c;
else{
if((M=n[f])&&M[0]===ia&&M[1]===m)return r[2]=M[2];
if(n[f]=r,r[2]=b(c,d,z))return!0
}return!1
}
},Ab=function(b){
return 1<b.length?function(c,d,g){
for(var e=b.length;
e--;
)if(!b[e](c,d,g))return!1;
return!0
}:b[0]
},eb=function(b,c,d,g,e){
for(var f,j=[],m=0,n=b.length,l=null!=c;
m<n;
m++)(f=b[m])&&(d&&!d(f,g,e)||(j.push(f),l&&c.push(m)));
return j
},
Bb=function(b,c,d,g,e,f){
return g&&!g[I]&&(g=Bb(g)),e&&!e[I]&&(e=Bb(e,f)),fa(function(f,j,m,n){
var l,r,La=[],s=[],p=j.length,t;
if(!(t=f)){
t=c||"*";
for(var q=m.nodeType?[m]:m,u=[],y=0,A=q.length;
y<A;
y++)D(t,q[y],u);
t=u
}t=!b||!f&&c?t:eb(t,La,b,m,n);
q=d?e||(f?b:p||g)?[]:j:t;
if(d&&d(t,q,m,n),g){
l=eb(q,s);
g(l,[],m,n);
for(m=l.length;
m--;
)(r=l[m])&&(q[s[m]]=!(t[s[m]]=r))
}if(f){
if(e||b){
if(e){
l=[];
for(m=q.length;
m--;
)(r=q[m])&&l.push(t[m]=r);
e(null,q=[],l,n)
}for(m=q.length;
m--;
)(r=q[m])&&-1<(l=e?Ba(f,r):
La[m])&&(f[l]=!(j[l]=r))
}
}else q=eb(q===j?q.splice(p,q.length):q),e?e(null,j,q,n):sa.apply(j,q)
})
},Cb=function(b){
var c,d,g,e=b.length,f=B.relative[b[0].type];
d=f||B.relative[" "];
for(var j=f?1:0,m=db(function(b){
return b===c
},d,!0),n=db(function(b){
return-1<Ba(c,b)
},d,!0),l=[function(b,d,x){
b=!f&&(x||d!==fb)||((c=d).nodeType?m(b,d,x):n(b,d,x));
return c=null,b
}];
j<e;
j++)if(d=B.relative[b[j].type])l=[db(Ab(l),d)];
else{
if(d=B.filter[b[j].type].apply(null,b[j].matches),d[I]){
for(g=++j;
g<e&&!B.relative[b[g].type];
g++);

return Bb(1<j&&Ab(l),1<j&&bb(b.slice(0,j-1).concat({
value:" "===b[j-2].type?"*":""
})).replace(cb,"$1"),d,j<g&&Cb(b.slice(j,g)),g<e&&Cb(b=b.slice(g)),g<e&&bb(b))
}l.push(d)
}return Ab(l)
},Ga,L,B,gb,dc,Pa,Db,$b,fb,ta,Ha,ra,E,da,ca,Q,Ca,hb,Oa,I="sizzle"+1*new Date,ba=vb.document,ia=0,Yc=0,ec=yb(),fc=yb(),ab=yb(),Eb=function(b,c){
return b===c&&(Ha=!0),0
},Zc={

}.hasOwnProperty,Da=[],$c=Da.pop,ad=Da.push,sa=Da.push,gc=Da.slice,Ba=function(b,c){
for(var d=0,g=b.length;
d<g;
d++)if(b[d]===c)return d;
return-1
},
bd=/[\x20\t\r\n\f]+/g,cb=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,cd=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,dd=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,ed=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,fd=RegExp(":((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:\\((('((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\")|((?:\\\\.|[^\\\\()[\\]]|\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:[\\x20\\t\\r\\n\\f]*([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|((?:\\\\.|[\\w-]|[^\x00-\\xa0])+))|)[\\x20\\t\\r\\n\\f]*\\])*)|.*)\\)|)"),
gd=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,ib={
ID:/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,TAG:/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,ATTR:RegExp("^\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:[\\x20\\t\\r\\n\\f]*([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|((?:\\\\.|[\\w-]|[^\x00-\\xa0])+))|)[\\x20\\t\\r\\n\\f]*\\]"),PSEUDO:RegExp("^:((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:\\((('((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\")|((?:\\\\.|[^\\\\()[\\]]|\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:[\\x20\\t\\r\\n\\f]*([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|((?:\\\\.|[\\w-]|[^\x00-\\xa0])+))|)[\\x20\\t\\r\\n\\f]*\\])*)|.*)\\)|)"),
CHILD:RegExp("^:(only|first|last|nth|nth-last)-(child|of-type)(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)","i"),bool:RegExp("^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$","i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)",
"i")
},hd=/^(?:input|select|textarea|button)$/i,id=/^h\d$/i,Qa=/^[^{
]+\{
\s*\[native \w/,Uc=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,wb=/[+~]/,ka=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,la=function(b,c,d){
b="0x"+c-65536;
return b!==b||d?c:0>b?String.fromCharCode(b+65536):String.fromCharCode(b>>10|55296,1023&b|56320)
},Yb=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,Zb=function(b,c){
return c?"\x00"===b?"\ufffd":b.slice(0,-1)+"\\"+b.charCodeAt(b.length-1).toString(16)+" ":"\\"+b
},hc=function(){
ra()
},
Xc=db(function(b){
return!0===b.disabled&&("form"in b||"label"in b)
},{
dir:"parentNode",next:"legend"
});
try{
sa.apply(Da=gc.call(ba.childNodes),ba.childNodes),Da[ba.childNodes.length].nodeType
}catch(Ld){
sa={
apply:Da.length?function(b,c){
ad.apply(b,gc.call(c))
}:function(b,c){
for(var d=b.length,g=0;
b[d++]=c[g++];
);
b.length=d-1
}
}
}L=D.support={

};
dc=D.isXML=function(b){
b=b&&(b.ownerDocument||b).documentElement;
return!!b&&"HTML"!==b.nodeName
};
ra=D.setDocument=function(b){
var c,d;
b=b?b.ownerDocument||b:ba;

return b!==E&&9===b.nodeType&&b.documentElement?(E=b,da=E.documentElement,ca=!dc(E),ba!==E&&(d=E.defaultView)&&d.top!==d&&(d.addEventListener?d.addEventListener("unload",hc,!1):d.attachEvent&&d.attachEvent("onunload",hc)),L.attributes=ha(function(b){
return b.className="i",!b.getAttribute("className")
}),L.getElementsByTagName=ha(function(b){
return b.appendChild(E.createComment("")),!b.getElementsByTagName("*").length
}),L.getElementsByClassName=Qa.test(E.getElementsByClassName),L.getById=ha(function(b){
return da.appendChild(b).id=
I,!E.getElementsByName||!E.getElementsByName(I).length
}),L.getById?(B.filter.ID=function(b){
var c=b.replace(ka,la);
return function(b){
return b.getAttribute("id")===c
}
},B.find.ID=function(b,c){
if("undefined"!=typeof c.getElementById&&ca){
var d=c.getElementById(b);
return d?[d]:[]
}
}):(B.filter.ID=function(b){
var c=b.replace(ka,la);
return function(b){
return(b="undefined"!=typeof b.getAttributeNode&&b.getAttributeNode("id"))&&b.value===c
}
},B.find.ID=function(b,c){
if("undefined"!=typeof c.getElementById&&
ca){
var d,x,g,z=c.getElementById(b);
if(z){
if(d=z.getAttributeNode("id"),d&&d.value===b)return[z];
g=c.getElementsByName(b);
for(x=0;
z=g[x++];
)if(d=z.getAttributeNode("id"),d&&d.value===b)return[z]
}return[]
}
}),B.find.TAG=L.getElementsByTagName?function(b,c){
return"undefined"!=typeof c.getElementsByTagName?c.getElementsByTagName(b):L.qsa?c.querySelectorAll(b):void 0
}:function(b,c){
var d,x=[],g=0,z=c.getElementsByTagName(b);
if("*"===b){
for(;
d=z[g++];
)1===d.nodeType&&x.push(d);
return x
}return z
},B.find.CLASS=
L.getElementsByClassName&&function(b,c){
if("undefined"!=typeof c.getElementsByClassName&&ca)return c.getElementsByClassName(b)
},Ca=[],Q=[],(L.qsa=Qa.test(E.querySelectorAll))&&(ha(function(b){
da.appendChild(b).innerHTML="<a id='"+I+"'></a><select id='"+I+"-\r\\' msallowcapture=''><option selected=''></option></select>";
b.querySelectorAll("[msallowcapture^='']").length&&Q.push("[*^$]=[\\x20\\t\\r\\n\\f]*(?:''|\"\")");
b.querySelectorAll("[selected]").length||Q.push("\\[[\\x20\\t\\r\\n\\f]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)");

b.querySelectorAll("[id~="+I+"-]").length||Q.push("~=");
b.querySelectorAll(":checked").length||Q.push(":checked");
b.querySelectorAll("a#"+I+"+*").length||Q.push(".#.+[+~]")
}),ha(function(b){
b.innerHTML="<a href='' disabled='disabled'></a><select disabled='disabled'><option/></select>";
var c=E.createElement("input");
c.setAttribute("type","hidden");
b.appendChild(c).setAttribute("name","D");
b.querySelectorAll("[name=d]").length&&Q.push("name[\\x20\\t\\r\\n\\f]*[*^$|!~]?=");
2!==b.querySelectorAll(":enabled").length&&
Q.push(":enabled",":disabled");
da.appendChild(b).disabled=!0;
2!==b.querySelectorAll(":disabled").length&&Q.push(":enabled",":disabled");
b.querySelectorAll("*,:x");
Q.push(",.*:")
})),(L.matchesSelector=Qa.test(hb=da.matches||da.webkitMatchesSelector||da.mozMatchesSelector||da.oMatchesSelector||da.msMatchesSelector))&&ha(function(b){
L.disconnectedMatch=hb.call(b,"*");
hb.call(b,"[s!='']:x");
Ca.push("!=",":((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:\\((('((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\")|((?:\\\\.|[^\\\\()[\\]]|\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:[\\x20\\t\\r\\n\\f]*([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|((?:\\\\.|[\\w-]|[^\x00-\\xa0])+))|)[\\x20\\t\\r\\n\\f]*\\])*)|.*)\\)|)")
}),
Q=Q.length&&RegExp(Q.join("|")),Ca=Ca.length&&RegExp(Ca.join("|")),c=Qa.test(da.compareDocumentPosition),Oa=c||Qa.test(da.contains)?function(b,c){
var d=9===b.nodeType?b.documentElement:b,x=c&&c.parentNode;
return b===x||!(!x||1!==x.nodeType||!(d.contains?d.contains(x):b.compareDocumentPosition&&16&b.compareDocumentPosition(x)))
}:function(b,c){
if(c)for(;
c=c.parentNode;
)if(c===b)return!0;
return!1
},Eb=c?function(b,c){
if(b===c)return Ha=!0,0;
var d=!b.compareDocumentPosition-!c.compareDocumentPosition;

return d?d:(d=(b.ownerDocument||b)===(c.ownerDocument||c)?b.compareDocumentPosition(c):1,1&d||!L.sortDetached&&c.compareDocumentPosition(b)===d?b===E||b.ownerDocument===ba&&Oa(ba,b)?-1:c===E||c.ownerDocument===ba&&Oa(ba,c)?1:ta?Ba(ta,b)-Ba(ta,c):0:4&d?-1:1)
}:function(b,c){
if(b===c)return Ha=!0,0;
var d,x=0;
d=b.parentNode;
var g=c.parentNode,z=[b],e=[c];
if(!d||!g)return b===E?-1:c===E?1:d?-1:g?1:ta?Ba(ta,b)-Ba(ta,c):0;
if(d===g)return ac(b,c);
for(d=b;
d=d.parentNode;
)z.unshift(d);
for(d=c;
d=d.parentNode;
)e.unshift(d);

for(;
z[x]===e[x];
)x++;
return x?ac(z[x],e[x]):z[x]===ba?-1:e[x]===ba?1:0
},E):E
};
D.matches=function(b,c){
return D(b,null,null,c)
};
D.matchesSelector=function(b,c){
if((b.ownerDocument||b)!==E&&ra(b),c=c.replace(ed,"='$1']"),L.matchesSelector&&ca&&!ab[c+" "]&&(!Ca||!Ca.test(c))&&(!Q||!Q.test(c)))try{
var d=hb.call(b,c);
if(d||L.disconnectedMatch||b.document&&11!==b.document.nodeType)return d
}catch(g){

}return 0<D(c,E,null,[b]).length
};
D.contains=function(b,c){
return(b.ownerDocument||b)!==E&&ra(b),Oa(b,c)
};

D.attr=function(b,c){
(b.ownerDocument||b)!==E&&ra(b);
var d=B.attrHandle[c.toLowerCase()],d=d&&Zc.call(B.attrHandle,c.toLowerCase())?d(b,c,!ca):void 0;
return void 0!==d?d:L.attributes||!ca?b.getAttribute(c):(d=b.getAttributeNode(c))&&d.specified?d.value:null
};
D.escape=function(b){
return(b+"").replace(Yb,Zb)
};
D.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
D.uniqueSort=function(b){
var c,d=[],g=0,e=0;
if(Ha=!L.detectDuplicates,ta=!L.sortStable&&b.slice(0),b.sort(Eb),Ha){
for(;
c=
b[e++];
)c===b[e]&&(g=d.push(e));
for(;
g--;
)b.splice(d[g],1)
}return ta=null,b
};
gb=D.getText=function(b){
var c,d="",g=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=b.nextSibling)d+=gb(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[g++];
)d+=gb(c);
return d
};
B=D.selectors={
cacheLength:50,createPseudo:fa,match:ib,attrHandle:{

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
return b[1]=b[1].toLowerCase(),"nth"===b[1].slice(0,3)?(b[3]||D.error(b[0]),b[4]=+(b[4]?b[5]+(b[6]||1):2*("even"===b[3]||"odd"===b[3])),b[5]=+(b[7]+b[8]||"odd"===b[3])):b[3]&&D.error(b[0]),b
},PSEUDO:function(b){
var c,d=!b[6]&&b[2];
return ib.CHILD.test(b[0])?null:(b[3]?b[2]=b[4]||b[5]||"":d&&fd.test(d)&&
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
var c=ec[b+" "];
return c||(c=RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))&&ec(b,function(b){
return c.test("string"==typeof b.className&&b.className||"undefined"!=typeof b.getAttribute&&b.getAttribute("class")||
"")
})
},ATTR:function(b,c,d){
return function(g){
g=D.attr(g,b);
return null==g?"!="===c:!c||(g+="","="===c?g===d:"!="===c?g!==d:"^="===c?d&&0===g.indexOf(d):"*="===c?d&&-1<g.indexOf(d):"$="===c?d&&g.slice(-d.length)===d:"~="===c?-1<(" "+g.replace(bd," ")+" ").indexOf(d):"|="===c&&(g===d||g.slice(0,d.length+1)===d+"-"))
}
},CHILD:function(b,c,d,g,e){
var f="nth"!==b.slice(0,3),j="last"!==b.slice(-4),m="of-type"===c;
return 1===g&&0===e?function(b){
return!!b.parentNode
}:function(c,d,z){
var n,M,l,r,s,t;
d=f!==
j?"nextSibling":"previousSibling";
var p=c.parentNode,q=m&&c.nodeName.toLowerCase();
z=!z&&!m;
var u=!1;
if(p){
if(f){
for(;
d;
){
for(r=c;
r=r[d];
)if(m?r.nodeName.toLowerCase()===q:1===r.nodeType)return!1;
t=d="only"===b&&!t&&"nextSibling"
}return!0
}if(t=[j?p.firstChild:p.lastChild],j&&z){
r=p;
l=r[I]||(r[I]={

});
M=l[r.uniqueID]||(l[r.uniqueID]={

});
n=M[b]||[];
u=(s=n[0]===ia&&n[1])&&n[2];
for(r=s&&p.childNodes[s];
r=++s&&r&&r[d]||(u=s=0)||t.pop();
)if(1===r.nodeType&&++u&&r===c){
M[b]=[ia,s,u];
break
}
}else if(z&&(r=
c,l=r[I]||(r[I]={

}),M=l[r.uniqueID]||(l[r.uniqueID]={

}),n=M[b]||[],s=n[0]===ia&&n[1],u=s),!1===u)for(;
(r=++s&&r&&r[d]||(u=s=0)||t.pop())&&(!(m?r.nodeName.toLowerCase()===q:1===r.nodeType)||!++u||!(z&&(l=r[I]||(r[I]={

}),M=l[r.uniqueID]||(l[r.uniqueID]={

}),M[b]=[ia,u]),r===c));
);
return u-=e,u===g||0===u%g&&0<=u/g
}
}
},PSEUDO:function(b,c){
var d,g=B.pseudos[b]||B.setFilters[b.toLowerCase()]||D.error("unsupported pseudo: "+b);
return g[I]?g(c):1<g.length?(d=[b,b,"",c],B.setFilters.hasOwnProperty(b.toLowerCase())?
fa(function(b,d){
for(var x,e=g(b,c),f=e.length;
f--;
)x=Ba(b,e[f]),b[x]=!(d[x]=e[f])
}):function(b){
return g(b,0,d)
}):g
}
},pseudos:{
not:fa(function(b){
var c=[],d=[],g=Db(b.replace(cb,"$1"));
return g[I]?fa(function(b,c,d,x){
var e;
d=g(b,null,x,[]);
for(x=b.length;
x--;
)(e=d[x])&&(b[x]=!(c[x]=e))
}):function(b,x,e){
return c[0]=b,g(c,null,e,d),c[0]=null,!d.pop()
}
}),has:fa(function(b){
return function(c){
return 0<D(b,c).length
}
}),contains:fa(function(b){
return b=b.replace(ka,la),function(c){
return-1<(c.textContent||
c.innerText||gb(c)).indexOf(b)
}
}),lang:fa(function(b){
return gd.test(b||"")||D.error("unsupported lang: "+b),b=b.replace(ka,la).toLowerCase(),function(c){
var d;
do if(d=ca?c.lang:c.getAttribute("xml:lang")||c.getAttribute("lang"))return d=d.toLowerCase(),d===b||0===d.indexOf(b+"-");
while((c=c.parentNode)&&1===c.nodeType);
return!1
}
}),target:function(b){
var c=vb.location&&vb.location.hash;
return c&&c.slice(1)===b.id
},root:function(b){
return b===da
},focus:function(b){
return b===E.activeElement&&(!E.hasFocus||
E.hasFocus())&&!(!b.type&&!b.href&&!~b.tabIndex)
},enabled:bc(!1),disabled:bc(!0),checked:function(b){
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
return!B.pseudos.empty(b)
},header:function(b){
return id.test(b.nodeName)
},input:function(b){
return hd.test(b.nodeName)
},
button:function(b){
var c=b.nodeName.toLowerCase();
return"input"===c&&"button"===b.type||"button"===c
},text:function(b){
var c;
return"input"===b.nodeName.toLowerCase()&&"text"===b.type&&(null==(c=b.getAttribute("type"))||"text"===c.toLowerCase())
},first:Aa(function(){
return[0]
}),last:Aa(function(b,c){
return[c-1]
}),eq:Aa(function(b,c,d){
return[0>d?d+c:d]
}),even:Aa(function(b,c){
for(var d=0;
d<c;
d+=2)b.push(d);
return b
}),odd:Aa(function(b,c){
for(var d=1;
d<c;
d+=2)b.push(d);
return b
}),lt:Aa(function(b,c,
d){
for(c=0>d?d+c:d;
0<=--c;
)b.push(c);
return b
}),gt:Aa(function(b,c,d){
for(d=0>d?d+c:d;
++d<c;
)b.push(d);
return b
})
}
};
B.pseudos.nth=B.pseudos.eq;
for(Ga in{
radio:!0,checkbox:!0,file:!0,password:!0,image:!0
})B.pseudos[Ga]=Vc(Ga);
for(Ga in{
submit:!0,reset:!0
})B.pseudos[Ga]=Wc(Ga);
cc.prototype=B.filters=B.pseudos;
B.setFilters=new cc;
Pa=D.tokenize=function(b,c){
var d,g,e,f,j,m,n;
if(j=fc[b+" "])return c?0:j.slice(0);
j=b;
m=[];
for(n=B.preFilter;
j;
){
d&&!(g=cd.exec(j))||(g&&(j=j.slice(g[0].length)||j),m.push(e=
[]));
d=!1;
(g=dd.exec(j))&&(d=g.shift(),e.push({
value:d,type:g[0].replace(cb," ")
}),j=j.slice(d.length));
for(f in B.filter)!(g=ib[f].exec(j))||n[f]&&!(g=n[f](g))||(d=g.shift(),e.push({
value:d,type:f,matches:g
}),j=j.slice(d.length));
if(!d)break
}return c?j.length:j?D.error(b):fc(b,m).slice(0)
};
qa=(Db=D.compile=function(b,c){
var d,g=[],e=[],f=ab[b+" "];
if(!f){
c||(c=Pa(b));
for(d=c.length;
d--;
)f=Cb(c[d]),f[I]?g.push(f):e.push(f);
d=ab;
var j=0<g.length,m=0<e.length,f=function(b,c,d,x,f){
var z,n,M,l=0,r="0",
s=b&&[],t=[],La=fb,p=b||m&&B.find.TAG("*",f),q=ia+=null==La?1:Math.random()||0.1,u=p.length;
for(f&&(fb=c===E||c||f);
r!==u&&null!=(z=p[r]);
r++){
if(m&&z){
n=0;
for(c||z.ownerDocument===E||(ra(z),d=!ca);
M=e[n++];
)if(M(z,c||E,d)){
x.push(z);
break
}f&&(ia=q)
}j&&((z=!M&&z)&&l--,b&&s.push(z))
}if(l+=r,j&&r!==l){
for(n=0;
M=g[n++];
)M(s,t,c,d);
if(b){
if(0<l)for(;
r--;
)s[r]||t[r]||(t[r]=$c.call(x));
t=eb(t)
}sa.apply(x,t);
f&&!b&&0<t.length&&1<l+g.length&&D.uniqueSort(x)
}return f&&(ia=q,fb=La),s
},f=j?fa(f):f,f=d(b,f);

f.selector=b
}return f
},$b=D.select=function(b,c,d,g){
var e,f,j,m,n,l="function"==typeof b&&b,r=!g&&Pa(b=l.selector||b);
if(d=d||[],1===r.length){
if(f=r[0]=r[0].slice(0),2<f.length&&"ID"===(j=f[0]).type&&9===c.nodeType&&ca&&B.relative[f[1].type]){
if(c=(B.find.ID(j.matches[0].replace(ka,la),c)||[])[0],!c)return d;
l&&(c=c.parentNode);
b=b.slice(f.shift().value.length)
}for(e=ib.needsContext.test(b)?0:f.length;
e--&&!(j=f[e],B.relative[m=j.type]);
)if((n=B.find[m])&&(g=n(j.matches[0].replace(ka,la),wb.test(f[0].type)&&
xb(c.parentNode)||c))){
if(f.splice(e,1),b=g.length&&bb(f),!b)return sa.apply(d,g),d;
break
}
}return(l||Db(b,r))(g,c,!ca,d,!c||wb.test(b)&&xb(c.parentNode)||c),d
},L.sortStable=I.split("").sort(Eb).join("")===I,L.detectDuplicates=!!Ha,ra(),L.sortDetached=ha(function(b){
return 1&b.compareDocumentPosition(E.createElement("fieldset"))
}),ha(function(b){
return b.innerHTML="<a href='#'></a>","#"===b.firstChild.getAttribute("href")
})||zb("type|href|height|width",function(b,c,d){
if(!d)return b.getAttribute(c,
"type"===c.toLowerCase()?1:2)
}),L.attributes&&ha(function(b){
return b.innerHTML="<input/>",b.firstChild.setAttribute("value",""),""===b.firstChild.getAttribute("value")
})||zb("value",function(b,c,d){
if(!d&&"input"===b.nodeName.toLowerCase())return b.defaultValue
}),ha(function(b){
return null==b.getAttribute("disabled")
})||zb("checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped",function(b,c,d){
var g;
if(!d)return!0===b[c]?c.toLowerCase():
(g=b.getAttributeNode(c))&&g.specified?g.value:null
}),D);
j.find=qa;
j.expr=qa.selectors;
j.expr[":"]=j.expr.pseudos;
j.uniqueSort=j.unique=qa.uniqueSort;
j.text=qa.getText;
j.isXMLDoc=qa.isXML;
j.contains=qa.contains;
j.escapeSelector=qa.escape;
var Ia=function(b,c,d){
for(var g=[],e=void 0!==d;
(b=b[c])&&9!==b.nodeType;
)if(1===b.nodeType){
if(e&&j(b).is(d))break;
g.push(b)
}return g
},ic=function(b,c){
for(var d=[];
b;
b=b.nextSibling)1===b.nodeType&&b!==c&&d.push(b);
return d
},jc=j.expr.match.needsContext,kc=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,
Fc=/^.[^:#\[\.,]*$/;
j.filter=function(b,c,d){
var g=c[0];
return d&&(b=":not("+b+")"),1===c.length&&1===g.nodeType?j.find.matchesSelector(g,b)?[g]:[]:j.find.matches(b,j.grep(c,function(b){
return 1===b.nodeType
}))
};
j.fn.extend({
find:function(b){
var c,d,g=this.length,e=this;
if("string"!=typeof b)return this.pushStack(j(b).filter(function(){
for(c=0;
c<g;
c++)if(j.contains(e[c],this))return!0
}));
d=this.pushStack([]);
for(c=0;
c<g;
c++)j.find(b,e[c],d);
return 1<g?j.uniqueSort(d):d
},filter:function(b){
return this.pushStack(l(this,
b||[],!1))
},not:function(b){
return this.pushStack(l(this,b||[],!0))
},is:function(b){
return!!l(this,"string"==typeof b&&jc.test(b)?j(b):b||[],!1).length
}
});
var lc,jd=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(j.fn.init=function(b,c,d){
var g,e;
if(!b)return this;
if(d=d||lc,"string"==typeof b){
if(g="<"===b[0]&&">"===b[b.length-1]&&3<=b.length?[null,b,null]:jd.exec(b),!g||!g[1]&&c)return!c||c.jquery?(c||d).find(b):this.constructor(c).find(b);
if(g[1]){
if(c=c instanceof j?c[0]:c,j.merge(this,j.parseHTML(g[1],
c&&c.nodeType?c.ownerDocument||c:G,!0)),kc.test(g[1])&&j.isPlainObject(c))for(g in c)j.isFunction(this[g])?this[g](c[g]):this.attr(g,c[g]);
return this
}return e=G.getElementById(g[2]),e&&(this[0]=e,this.length=1),this
}return b.nodeType?(this[0]=b,this.length=1,this):j.isFunction(b)?void 0!==d.ready?d.ready(b):b(j):j.makeArray(b,this)
}).prototype=j.fn;
lc=j(G);
var kd=/^(?:parents|prev(?:Until|All))/,ld={
children:!0,contents:!0,next:!0,prev:!0
};
j.fn.extend({
has:function(b){
var c=j(b,this),d=c.length;

return this.filter(function(){
for(var b=0;
b<d;
b++)if(j.contains(this,c[b]))return!0
})
},closest:function(b,c){
var d,g=0,e=this.length,f=[],m="string"!=typeof b&&j(b);
if(!jc.test(b))for(;
g<e;
g++)for(d=this[g];
d&&d!==c;
d=d.parentNode)if(11>d.nodeType&&(m?-1<m.index(d):1===d.nodeType&&j.find.matchesSelector(d,b))){
f.push(d);
break
}return this.pushStack(1<f.length?j.uniqueSort(f):f)
},index:function(b){
return b?"string"==typeof b?Ka.call(j(b),this[0]):Ka.call(this,b.jquery?b[0]:b):this[0]&&this[0].parentNode?
this.first().prevAll().length:-1
},add:function(b,c){
return this.pushStack(j.uniqueSort(j.merge(this.get(),j(b,c))))
},addBack:function(b){
return this.add(null==b?this.prevObject:this.prevObject.filter(b))
}
});
j.each({
parent:function(b){
return(b=b.parentNode)&&11!==b.nodeType?b:null
},parents:function(b){
return Ia(b,"parentNode")
},parentsUntil:function(b,c,d){
return Ia(b,"parentNode",d)
},next:function(b){
return p(b,"nextSibling")
},prev:function(b){
return p(b,"previousSibling")
},nextAll:function(b){
return Ia(b,
"nextSibling")
},prevAll:function(b){
return Ia(b,"previousSibling")
},nextUntil:function(b,c,d){
return Ia(b,"nextSibling",d)
},prevUntil:function(b,c,d){
return Ia(b,"previousSibling",d)
},siblings:function(b){
return ic((b.parentNode||{

}).firstChild,b)
},children:function(b){
return ic(b.firstChild)
},contents:function(b){
return f(b,"iframe")?b.contentDocument:(f(b,"template")&&(b=b.content||b),j.merge([],b.childNodes))
}
},function(b,c){
j.fn[b]=function(d,g){
var e=j.map(this,c,d);
return"Until"!==b.slice(-5)&&
(g=d),g&&"string"==typeof g&&(e=j.filter(g,e)),1<this.length&&(ld[b]||j.uniqueSort(e),kd.test(b)&&e.reverse()),this.pushStack(e)
}
});
var aa=/[^\x20\t\r\n\f]+/g;
j.Callbacks=function(b){
var c;
if("string"==typeof b){
var d={

};
c=(j.each(b.match(aa)||[],function(b,c){
d[c]=!0
}),d)
}else c=j.extend({

},b);
b=c;
var g,e,f,m,n=[],l=[],r=-1,s=function(){
m=m||b.once;
for(f=g=!0;
l.length;
r=-1)for(e=l.shift();
++r<n.length;
)!1===n[r].apply(e[0],e[1])&&b.stopOnFalse&&(r=n.length,e=!1);
b.memory||(e=!1);
g=!1;
m&&(n=e?[]:
"")
},t={
add:function(){
return n&&(e&&!g&&(r=n.length-1,l.push(e)),function Lc(c){
j.each(c,function(c,d){
j.isFunction(d)?b.unique&&t.has(d)||n.push(d):d&&d.length&&"string"!==j.type(d)&&Lc(d)
})
}(arguments),e&&!g&&s()),this
},remove:function(){
return j.each(arguments,function(b,c){
for(var d;
-1<(d=j.inArray(c,n,d));
)n.splice(d,1),d<=r&&r--
}),this
},has:function(b){
return b?-1<j.inArray(b,n):0<n.length
},empty:function(){
return n&&(n=[]),this
},disable:function(){
return m=l=[],n=e="",this
},disabled:function(){
return!n
},
lock:function(){
return m=l=[],e||g||(n=e=""),this
},locked:function(){
return!!m
},fireWith:function(b,c){
return m||(c=c||[],c=[b,c.slice?c.slice():c],l.push(c),g||s()),this
},fire:function(){
return t.fireWith(this,arguments),this
},fired:function(){
return!!f
}
};
return t
};
j.extend({
Deferred:function(c){
var d=[["notify","progress",j.Callbacks("memory"),j.Callbacks("memory"),2],["resolve","done",j.Callbacks("once memory"),j.Callbacks("once memory"),0,"resolved"],["reject","fail",j.Callbacks("once memory"),
j.Callbacks("once memory"),1,"rejected"]],e="pending",f={
state:function(){
return e
},always:function(){
return m.done(arguments).fail(arguments),this
},"catch":function(b){
return f.then(null,b)
},pipe:function(){
var b=arguments;
return j.Deferred(function(c){
j.each(d,function(d,g){
var x=j.isFunction(b[g[4]])&&b[g[4]];
m[g[1]](function(){
var b=x&&x.apply(this,arguments);
b&&j.isFunction(b.promise)?b.promise().progress(c.notify).done(c.resolve).fail(c.reject):c[g[0]+"With"](this,x?[b]:arguments)
})
});
b=null
}).promise()
},
then:function(c,x,e){
function f(c,d,x,e){
return function(){
var n=this,z=arguments,l=function(){
var b,l;
if(!(c<m)){
if(b=x.apply(n,z),b===d.promise())throw new TypeError("Thenable self-resolution");
l=b&&("object"==typeof b||"function"==typeof b)&&b.then;
j.isFunction(l)?e?l.call(b,f(m,d,q,e),f(m,d,g,e)):(m++,l.call(b,f(m,d,q,e),f(m,d,g,e),f(m,d,q,d.notifyWith))):(x!==q&&(n=void 0,z=[b]),(e||d.resolveWith)(n,z))
}
},r=e?l:function(){
try{
l()
}catch(b){
j.Deferred.exceptionHook&&j.Deferred.exceptionHook(b,
r.stackTrace),c+1>=m&&(x!==g&&(n=void 0,z=[b]),d.rejectWith(n,z))
}
};
c?r():(j.Deferred.getStackHook&&(r.stackTrace=j.Deferred.getStackHook()),b.setTimeout(r))
}
}var m=0;
return j.Deferred(function(b){
d[0][3].add(f(0,b,j.isFunction(e)?e:q,b.notifyWith));
d[1][3].add(f(0,b,j.isFunction(c)?c:q));
d[2][3].add(f(0,b,j.isFunction(x)?x:g))
}).promise()
},promise:function(b){
return null!=b?j.extend(b,f):f
}
},m={

};
return j.each(d,function(b,c){
var g=c[2],x=c[5];
f[c[1]]=g.add;
x&&g.add(function(){
e=x
},d[3-b][2].disable,
d[0][2].lock);
g.add(c[3].fire);
m[c[0]]=function(){
return m[c[0]+"With"](this===m?void 0:this,arguments),this
};
m[c[0]+"With"]=g.fireWith
}),f.promise(m),c&&c.call(m,m),m
},when:function(b){
var c=arguments.length,d=c,g=Array(d),e=za.call(arguments),f=j.Deferred(),n=function(b){
return function(d){
g[b]=this;
e[b]=1<arguments.length?za.call(arguments):d;
--c||f.resolveWith(g,e)
}
};
if(1>=c&&(m(b,f.done(n(d)).resolve,f.reject,!c),"pending"===f.state()||j.isFunction(e[d]&&e[d].then)))return f.then();
for(;
d--;
)m(e[d],
n(d),f.reject);
return f.promise()
}
});
var md=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
j.Deferred.exceptionHook=function(c,d){
b.console&&b.console.warn&&c&&md.test(c.name)&&b.console.warn("jQuery.Deferred exception: "+c.message,c.stack,d)
};
j.readyException=function(c){
b.setTimeout(function(){
throw c;

})
};
var Fb=j.Deferred();
j.fn.ready=function(b){
return Fb.then(b)["catch"](function(b){
j.readyException(b)
}),this
};
j.extend({
isReady:!1,readyWait:1,ready:function(b){
(!0===b?--j.readyWait:
j.isReady)||(j.isReady=!0,!0!==b&&0<--j.readyWait||Fb.resolveWith(G,[j]))
}
});
j.ready.then=Fb.then;
"complete"===G.readyState||"loading"!==G.readyState&&!G.documentElement.doScroll?b.setTimeout(j.ready):(G.addEventListener("DOMContentLoaded",n),b.addEventListener("load",n));
var ma=function(b,c,d,g,e,f,m){
var n=0,l=b.length,r=null==d;
if("object"===j.type(d))for(n in e=!0,d)ma(b,c,n,d[n],!0,f,m);
else if(void 0!==g&&(e=!0,j.isFunction(g)||(m=!0),r&&(m?(c.call(b,g),c=null):(r=c,c=function(b,c,d){
return r.call(j(b),
d)
})),c))for(;
n<l;
n++)c(b[n],d,m?g:g.call(b[n],n,c(b[n],d)));
return e?b:r?c.call(b):l?c(b[0],d):f
},jb=function(b){
return 1===b.nodeType||9===b.nodeType||!+b.nodeType
};
r.uid=1;
r.prototype={
cache:function(b){
var c=b[this.expando];
return c||(c={

},jb(b)&&(b.nodeType?b[this.expando]=c:Object.defineProperty(b,this.expando,{
value:c,configurable:!0
}))),c
},set:function(b,c,d){
var g;
b=this.cache(b);
if("string"==typeof c)b[j.camelCase(c)]=d;
else for(g in c)b[j.camelCase(g)]=c[g];
return b
},get:function(b,c){
return void 0===
c?this.cache(b):b[this.expando]&&b[this.expando][j.camelCase(c)]
},access:function(b,c,d){
return void 0===c||c&&"string"==typeof c&&void 0===d?this.get(b,c):(this.set(b,c,d),void 0!==d?d:c)
},remove:function(b,c){
var d,g=b[this.expando];
if(void 0!==g){
if(void 0!==c){
Array.isArray(c)?c=c.map(j.camelCase):(c=j.camelCase(c),c=c in g?[c]:c.match(aa)||[]);
for(d=c.length;
d--;
)delete g[c[d]]
}(void 0===c||j.isEmptyObject(g))&&(b.nodeType?b[this.expando]=void 0:delete b[this.expando])
}
},hasData:function(b){
b=
b[this.expando];
return void 0!==b&&!j.isEmptyObject(b)
}
};
var F=new r,R=new r,Hc=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,Gc=/[A-Z]/g;
j.extend({
hasData:function(b){
return R.hasData(b)||F.hasData(b)
},data:function(b,c,d){
return R.access(b,c,d)
},removeData:function(b,c){
R.remove(b,c)
},_data:function(b,c,d){
return F.access(b,c,d)
},_removeData:function(b,c){
F.remove(b,c)
}
});
j.fn.extend({
data:function(b,c){
var d,g,e,f=this[0],m=f&&f.attributes;
if(void 0===b){
if(this.length&&(e=R.get(f),1===f.nodeType&&!F.get(f,
"hasDataAttrs"))){
for(d=m.length;
d--;
)m[d]&&(g=m[d].name,0===g.indexOf("data-")&&(g=j.camelCase(g.slice(5)),s(f,g,e[g])));
F.set(f,"hasDataAttrs",!0)
}return e
}return"object"==typeof b?this.each(function(){
R.set(this,b)
}):ma(this,function(c){
var d;
if(f&&void 0===c){
if((d=R.get(f,b),void 0!==d)||(d=s(f,b),void 0!==d))return d
}else this.each(function(){
R.set(this,b,c)
})
},null,c,1<arguments.length,null,!0)
},removeData:function(b){
return this.each(function(){
R.remove(this,b)
})
}
});
j.extend({
queue:function(b,
c,d){
var g;
if(b)return c=(c||"fx")+"queue",g=F.get(b,c),d&&(!g||Array.isArray(d)?g=F.access(b,c,j.makeArray(d)):g.push(d)),g||[]
},dequeue:function(b,c){
c=c||"fx";
var d=j.queue(b,c),g=d.length,e=d.shift(),f=j._queueHooks(b,c),m=function(){
j.dequeue(b,c)
};
"inprogress"===e&&(e=d.shift(),g--);
e&&("fx"===c&&d.unshift("inprogress"),delete f.stop,e.call(b,m,f));
!g&&f&&f.empty.fire()
},_queueHooks:function(b,c){
var d=c+"queueHooks";
return F.get(b,d)||F.access(b,d,{
empty:j.Callbacks("once memory").add(function(){
F.remove(b,
[c+"queue",d])
})
})
}
});
j.fn.extend({
queue:function(b,c){
var d=2;
return"string"!=typeof b&&(c=b,b="fx",d--),arguments.length<d?j.queue(this[0],b):void 0===c?this:this.each(function(){
var d=j.queue(this,b,c);
j._queueHooks(this,b);
"fx"===b&&"inprogress"!==d[0]&&j.dequeue(this,b)
})
},dequeue:function(b){
return this.each(function(){
j.dequeue(this,b)
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,c){
var d,g=1,e=j.Deferred(),f=this,m=this.length,n=function(){
--g||e.resolveWith(f,
[f])
};
"string"!=typeof b&&(c=b,b=void 0);
for(b=b||"fx";
m--;
)(d=F.get(f[m],b+"queueHooks"))&&d.empty&&(g++,d.empty.add(n));
return n(),e.promise(c)
}
});
var mc=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/.source,Ma=RegExp("^(?:([+-])=|)("+mc+")([a-z%]*)$","i"),va=["Top","Right","Bottom","Left"],Ua=function(b,c){
return b=c||b,"none"===b.style.display||""===b.style.display&&j.contains(b.ownerDocument,b)&&"none"===j.css(b,"display")
},nc=function(b,c,d,g){
var e,f={

};
for(e in c)f[e]=b.style[e],b.style[e]=c[e];
d=
d.apply(b,g||[]);
for(e in c)b.style[e]=f[e];
return d
},Jb={

};
j.fn.extend({
show:function(){
return u(this,!0)
},hide:function(){
return u(this)
},toggle:function(b){
return"boolean"==typeof b?b?this.show():this.hide():this.each(function(){
Ua(this)?j(this).show():j(this).hide()
})
}
});
var oc=/^(?:checkbox|radio)$/i,Kb=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,Lb=/^$|\/(?:java|ecma)script/i,V={
option:[1,"<select multiple='multiple'>","</select>"],thead:[1,"<table>","</table>"],col:[2,"<table><colgroup>","</colgroup></table>"],
tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],_default:[0,"",""]
};
V.optgroup=V.option;
V.tbody=V.tfoot=V.colgroup=V.caption=V.thead;
V.th=V.td;
var Ic=/<|&#?\w+;
/,kb=G.createDocumentFragment().appendChild(G.createElement("div")),lb=G.createElement("input");
lb.setAttribute("type","radio");
lb.setAttribute("checked","checked");
lb.setAttribute("name","t");
kb.appendChild(lb);
K.checkClone=kb.cloneNode(!0).cloneNode(!0).lastChild.checked;
kb.innerHTML="<textarea>x</textarea>";

K.noCloneChecked=!!kb.cloneNode(!0).lastChild.defaultValue;
!0;
var mb=G.documentElement,nd=/^key/,od=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,pc=/^([^.]*)(?:\.(.+)|)/;
j.event={
global:{

},add:function(b,c,d,g,e){
var f,m,n,l,r,s,t,p,q,u;
if(r=F.get(b)){
d.handler&&(f=d,d=f.handler,e=f.selector);
e&&j.find.matchesSelector(mb,e);
d.guid||(d.guid=j.guid++);
(l=r.events)||(l=r.events={

});
(m=r.handle)||(m=r.handle=function(c){
return"undefined"!=typeof j&&j.event.triggered!==c.type?j.event.dispatch.apply(b,
arguments):void 0
});
c=(c||"").match(aa)||[""];
for(r=c.length;
r--;
)n=pc.exec(c[r])||[],q=u=n[1],n=(n[2]||"").split(".").sort(),q&&(t=j.event.special[q]||{

},q=(e?t.delegateType:t.bindType)||q,t=j.event.special[q]||{

},s=j.extend({
type:q,origType:u,data:g,handler:d,guid:d.guid,selector:e,needsContext:e&&j.expr.match.needsContext.test(e),namespace:n.join(".")
},f),(p=l[q])||(p=l[q]=[],p.delegateCount=0,t.setup&&!1!==t.setup.call(b,g,n,m)||b.addEventListener&&b.addEventListener(q,m)),t.add&&(t.add.call(b,
s),s.handler.guid||(s.handler.guid=d.guid)),e?p.splice(p.delegateCount++,0,s):p.push(s),j.event.global[q]=!0)
}
},remove:function(b,c,d,g,e){
var f,m,n,l,r,s,t,p,q,u,y,A=F.hasData(b)&&F.get(b);
if(A&&(l=A.events)){
c=(c||"").match(aa)||[""];
for(r=c.length;
r--;
)if(n=pc.exec(c[r])||[],q=y=n[1],u=(n[2]||"").split(".").sort(),q){
t=j.event.special[q]||{

};
q=(g?t.delegateType:t.bindType)||q;
p=l[q]||[];
n=n[2]&&RegExp("(^|\\.)"+u.join("\\.(?:.*\\.|)")+"(\\.|$)");
for(m=f=p.length;
f--;
)s=p[f],!e&&y!==s.origType||
d&&d.guid!==s.guid||n&&!n.test(s.namespace)||g&&g!==s.selector&&("**"!==g||!s.selector)||(p.splice(f,1),s.selector&&p.delegateCount--,t.remove&&t.remove.call(b,s));
m&&!p.length&&(t.teardown&&!1!==t.teardown.call(b,u,A.handle)||j.removeEvent(b,q,A.handle),delete l[q])
}else for(q in l)j.event.remove(b,q+c[r],d,g,!0);
j.isEmptyObject(l)&&F.remove(b,"handle events")
}
},dispatch:function(b){
var c=j.event.fix(b),d,g,e,f,m,n,l=Array(arguments.length);
g=(F.get(this,"events")||{

})[c.type]||[];
var r=j.event.special[c.type]||
{

};
l[0]=c;
for(d=1;
d<arguments.length;
d++)l[d]=arguments[d];
if(c.delegateTarget=this,!r.preDispatch||!1!==r.preDispatch.call(this,c)){
n=j.event.handlers.call(this,c,g);
for(d=0;
(f=n[d++])&&!c.isPropagationStopped();
){
c.currentTarget=f.elem;
for(g=0;
(m=f.handlers[g++])&&!c.isImmediatePropagationStopped();
)c.rnamespace&&!c.rnamespace.test(m.namespace)||(c.handleObj=m,c.data=m.data,e=((j.event.special[m.origType]||{

}).handle||m.handler).apply(f.elem,l),void 0!==e&&!1===(c.result=e)&&(c.preventDefault(),
c.stopPropagation()))
}return r.postDispatch&&r.postDispatch.call(this,c),c.result
}
},handlers:function(b,c){
var d,g,e,f,m,n=[],l=c.delegateCount,r=b.target;
if(l&&r.nodeType&&!("click"===b.type&&1<=b.button))for(;
r!==this;
r=r.parentNode||this)if(1===r.nodeType&&("click"!==b.type||!0!==r.disabled)){
f=[];
m={

};
for(d=0;
d<l;
d++)g=c[d],e=g.selector+" ",void 0===m[e]&&(m[e]=g.needsContext?-1<j(e,this).index(r):j.find(e,this,null,[r]).length),m[e]&&f.push(g);
f.length&&n.push({
elem:r,handlers:f
})
}return r=this,
l<c.length&&n.push({
elem:r,handlers:c.slice(l)
}),n
},addProp:function(b,c){
Object.defineProperty(j.Event.prototype,b,{
enumerable:!0,configurable:!0,get:j.isFunction(c)?function(){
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
return b[j.expando]?b:new j.Event(b)
},special:{
load:{
noBubble:!0
},focus:{
trigger:function(){
if(this!==
ua()&&this.focus)return this.focus(),!1
},delegateType:"focusin"
},blur:{
trigger:function(){
if(this===ua()&&this.blur)return this.blur(),!1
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
j.removeEvent=function(b,c,d){
b.removeEventListener&&b.removeEventListener(c,
d)
};
j.Event=function(b,c){
return this instanceof j.Event?(b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||void 0===b.defaultPrevented&&!1===b.returnValue?N:T,this.target=b.target&&3===b.target.nodeType?b.target.parentNode:b.target,this.currentTarget=b.currentTarget,this.relatedTarget=b.relatedTarget):this.type=b,c&&j.extend(this,c),this.timeStamp=b&&b.timeStamp||j.now(),void(this[j.expando]=!0)):new j.Event(b,c)
};
j.Event.prototype={
constructor:j.Event,
isDefaultPrevented:T,isPropagationStopped:T,isImmediatePropagationStopped:T,isSimulated:!1,preventDefault:function(){
var b=this.originalEvent;
this.isDefaultPrevented=N;
b&&!this.isSimulated&&b.preventDefault()
},stopPropagation:function(){
var b=this.originalEvent;
this.isPropagationStopped=N;
b&&!this.isSimulated&&b.stopPropagation()
},stopImmediatePropagation:function(){
var b=this.originalEvent;
this.isImmediatePropagationStopped=N;
b&&!this.isSimulated&&b.stopImmediatePropagation();
this.stopPropagation()
}
};

j.each({
altKey:!0,bubbles:!0,cancelable:!0,changedTouches:!0,ctrlKey:!0,detail:!0,eventPhase:!0,metaKey:!0,pageX:!0,pageY:!0,shiftKey:!0,view:!0,"char":!0,charCode:!0,key:!0,keyCode:!0,button:!0,buttons:!0,clientX:!0,clientY:!0,offsetX:!0,offsetY:!0,pointerId:!0,pointerType:!0,screenX:!0,screenY:!0,targetTouches:!0,toElement:!0,touches:!0,which:function(b){
var c=b.button;
return null==b.which&&nd.test(b.type)?null!=b.charCode?b.charCode:b.keyCode:!b.which&&void 0!==c&&od.test(b.type)?1&c?1:2&c?3:4&
c?2:0:b.which
}
},j.event.addProp);
j.each({
mouseenter:"mouseover",mouseleave:"mouseout",pointerenter:"pointerover",pointerleave:"pointerout"
},function(b,c){
j.event.special[b]={
delegateType:c,bindType:c,handle:function(b){
var d,g=b.relatedTarget,e=b.handleObj;
return g&&(g===this||j.contains(this,g))||(b.type=e.origType,d=e.handler.apply(this,arguments),b.type=c),d
}
}
});
j.fn.extend({
on:function(b,c,d,g){
return ja(this,b,c,d,g)
},one:function(b,c,d,g){
return ja(this,b,c,d,g,1)
},off:function(b,c,d){
var g,
e;
if(b&&b.preventDefault&&b.handleObj)return g=b.handleObj,j(b.delegateTarget).off(g.namespace?g.origType+"."+g.namespace:g.origType,g.selector,g.handler),this;
if("object"==typeof b){
for(e in b)this.off(e,c,b[e]);
return this
}return!1!==c&&"function"!=typeof c||(d=c,c=void 0),!1===d&&(d=T),this.each(function(){
j.event.remove(this,b,d,c)
})
}
});
var pd=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,qd=/<script|<style|<link/i,Kc=/checked\s*(?:[^=]|=\s*.checked.)/i,
Jc=/^true\/(.*)/,Mc=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
j.extend({
htmlPrefilter:function(b){
return b.replace(pd,"<$1></$2>")
},clone:function(b,c,d){
var g,e,f,m,n=b.cloneNode(!0),l=j.contains(b.ownerDocument,b);
if(!K.noCloneChecked&&!(1!==b.nodeType&&11!==b.nodeType||j.isXMLDoc(b))){
m=y(n);
f=y(b);
g=0;
for(e=f.length;
g<e;
g++){
var r=f[g],s=m[g],t=s.nodeName.toLowerCase();
"input"===t&&oc.test(r.type)?s.checked=r.checked:"input"!==t&&"textarea"!==t||(s.defaultValue=r.defaultValue)
}
}if(c)if(d){
f=
f||y(b);
m=m||y(n);
g=0;
for(e=f.length;
g<e;
g++)Mb(f[g],m[g])
}else Mb(b,n);
return m=y(n,"script"),0<m.length&&A(m,!l&&y(b,"script")),n
},cleanData:function(b){
for(var c,d,g,e=j.event.special,f=0;
void 0!==(d=b[f]);
f++)if(jb(d)){
if(c=d[F.expando]){
if(c.events)for(g in c.events)e[g]?j.event.remove(d,g):j.removeEvent(d,g,c.handle);
d[F.expando]=void 0
}d[R.expando]&&(d[R.expando]=void 0)
}
}
});
j.fn.extend({
detach:function(b){
return Wa(this,b,!0)
},remove:function(b){
return Wa(this,b)
},text:function(b){
return ma(this,
function(b){
return void 0===b?j.text(this):this.empty().each(function(){
1!==this.nodeType&&11!==this.nodeType&&9!==this.nodeType||(this.textContent=b)
})
},null,b,arguments.length)
},append:function(){
return oa(this,arguments,function(b){
(1===this.nodeType||11===this.nodeType||9===this.nodeType)&&H(this,b).appendChild(b)
})
},prepend:function(){
return oa(this,arguments,function(b){
if(1===this.nodeType||11===this.nodeType||9===this.nodeType){
var c=H(this,b);
c.insertBefore(b,c.firstChild)
}
})
},before:function(){
return oa(this,
arguments,function(b){
this.parentNode&&this.parentNode.insertBefore(b,this)
})
},after:function(){
return oa(this,arguments,function(b){
this.parentNode&&this.parentNode.insertBefore(b,this.nextSibling)
})
},empty:function(){
for(var b,c=0;
null!=(b=this[c]);
c++)1===b.nodeType&&(j.cleanData(y(b,!1)),b.textContent="");
return this
},clone:function(b,c){
return b=null!=b&&b,c=null==c?b:c,this.map(function(){
return j.clone(this,b,c)
})
},html:function(b){
return ma(this,function(b){
var c=this[0]||{

},d=0,g=this.length;

if(void 0===b&&1===c.nodeType)return c.innerHTML;
if("string"==typeof b&&!qd.test(b)&&!V[(Kb.exec(b)||["",""])[1].toLowerCase()]){
b=j.htmlPrefilter(b);
try{
for(;
d<g;
d++)c=this[d]||{

},1===c.nodeType&&(j.cleanData(y(c,!1)),c.innerHTML=b);
c=0
}catch(e){

}
}c&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(){
var b=[];
return oa(this,arguments,function(c){
var d=this.parentNode;
0>j.inArray(this,b)&&(j.cleanData(y(this)),d&&d.replaceChild(c,this))
},b)
}
});
j.each({
appendTo:"append",prependTo:"prepend",
insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
j.fn[b]=function(b){
for(var d=[],g=j(b),e=g.length-1,f=0;
f<=e;
f++)b=f===e?this:this.clone(!0),j(g[f])[c](b),ub.apply(d,b.get());
return this.pushStack(d)
}
});
var Ob=/^margin/,qb=RegExp("^("+mc+")(?!px)[a-z%]+$","i"),Xa=function(c){
var d=c.ownerDocument.defaultView;
return d&&d.opener||(d=b),d.getComputedStyle(c)
},ob=function(){
if(ga){
ga.style.cssText="box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%";

ga.innerHTML="";
mb.appendChild(nb);
var c=b.getComputedStyle(ga);
qc="1%"!==c.top;
rc="2px"===c.marginLeft;
sc="4px"===c.width;
ga.style.marginRight="50%";
tc="4px"===c.marginRight;
mb.removeChild(nb);
ga=null
}
},qc,sc,tc,rc,nb=G.createElement("div"),ga=G.createElement("div");
ga.style&&(ga.style.backgroundClip="content-box",ga.cloneNode(!0).style.backgroundClip="",K.clearCloneStyle="content-box"===ga.style.backgroundClip,nb.style.cssText="border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute",
nb.appendChild(ga),j.extend(K,{
pixelPosition:function(){
return ob(),qc
},boxSizingReliable:function(){
return ob(),sc
},pixelMarginRight:function(){
return ob(),tc
},reliableMarginLeft:function(){
return ob(),rc
}
}));
!0;
var rd=/^(none|table(?!-c[ea]).+)/,uc=/^--/,sd={
position:"absolute",visibility:"hidden",display:"block"
},vc={
letterSpacing:"0",fontWeight:"400"
},Rb=["Webkit","Moz","ms"],Qb=G.createElement("div").style;
j.extend({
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
},style:function(b,c,d,g){
if(b&&3!==b.nodeType&&8!==b.nodeType&&b.style){
var e,f,m,n=j.camelCase(c),r=uc.test(c),l=b.style;
return r||(c=W(n)),m=j.cssHooks[c]||j.cssHooks[n],void 0===d?m&&"get"in m&&void 0!==(e=m.get(b,!1,g))?e:l[c]:(f=typeof d,"string"===f&&(e=Ma.exec(d))&&e[1]&&
(d=t(b,c,e),f="number"),null!=d&&d===d&&("number"===f&&(d+=e&&e[3]||(j.cssNumber[n]?"":"px")),K.clearCloneStyle||""!==d||0!==c.indexOf("background")||(l[c]="inherit"),m&&"set"in m&&void 0===(d=m.set(b,d,g))||(r?l.setProperty(c,d):l[c]=d)),void 0)
}
},css:function(b,c,d,g){
var e,f,m,n=j.camelCase(c);
return uc.test(c)||(c=W(n)),m=j.cssHooks[c]||j.cssHooks[n],m&&"get"in m&&(e=m.get(b,!0,d)),void 0===e&&(e=Na(b,c,g)),"normal"===e&&c in vc&&(e=vc[c]),""===d||d?(f=parseFloat(e),!0===d||isFinite(f)?f||0:e):
e
}
});
j.each(["height","width"],function(b,c){
j.cssHooks[c]={
get:function(b,d,g){
if(d)return!rd.test(j.css(b,"display"))||b.getClientRects().length&&b.getBoundingClientRect().width?Sb(b,c,g):nc(b,sd,function(){
return Sb(b,c,g)
})
},set:function(b,d,g){
var e,f=g&&Xa(b);
g=g&&Y(b,c,g,"border-box"===j.css(b,"boxSizing",!1,f),f);
return g&&(e=Ma.exec(d))&&"px"!==(e[3]||"px")&&(b.style[c]=d,d=j.css(b,c)),X(b,d,g)
}
}
});
j.cssHooks.marginLeft=Pb(K.reliableMarginLeft,function(b,c){
if(c)return(parseFloat(Na(b,"marginLeft"))||
b.getBoundingClientRect().left-nc(b,{
marginLeft:0
},function(){
return b.getBoundingClientRect().left
}))+"px"
});
j.each({
margin:"",padding:"",border:"Width"
},function(b,c){
j.cssHooks[b+c]={
expand:function(d){
var g=0,e={

};
for(d="string"==typeof d?d.split(" "):[d];
4>g;
g++)e[b+va[g]+c]=d[g]||d[g-2]||d[0];
return e
}
};
Ob.test(b)||(j.cssHooks[b+c].set=X)
});
j.fn.extend({
css:function(b,c){
return ma(this,function(b,c,d){
var g,e={

},f=0;
if(Array.isArray(c)){
d=Xa(b);
for(g=c.length;
f<g;
f++)e[c[f]]=j.css(b,c[f],!1,
d);
return e
}return void 0!==d?j.style(b,c,d):j.css(b,c)
},b,c,1<arguments.length)
}
});
j.Tween=O;
O.prototype={
constructor:O,init:function(b,c,d,g,e,f){
this.elem=b;
this.prop=d;
this.easing=e||j.easing._default;
this.options=c;
this.start=this.now=this.cur();
this.end=g;
this.unit=f||(j.cssNumber[d]?"":"px")
},cur:function(){
var b=O.propHooks[this.prop];
return b&&b.get?b.get(this):O.propHooks._default.get(this)
},run:function(b){
var c,d=O.propHooks[this.prop];
return this.options.duration?this.pos=c=j.easing[this.easing](b,
this.options.duration*b,0,1,this.options.duration):this.pos=c=b,this.now=(this.end-this.start)*c+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),d&&d.set?d.set(this):O.propHooks._default.set(this),this
}
};
O.prototype.init.prototype=O.prototype;
O.propHooks={
_default:{
get:function(b){
var c;
return 1!==b.elem.nodeType||null!=b.elem[b.prop]&&null==b.elem.style[b.prop]?b.elem[b.prop]:(c=j.css(b.elem,b.prop,""),c&&"auto"!==c?c:0)
},set:function(b){
j.fx.step[b.prop]?j.fx.step[b.prop](b):
1!==b.elem.nodeType||null==b.elem.style[j.cssProps[b.prop]]&&!j.cssHooks[b.prop]?b.elem[b.prop]=b.now:j.style(b.elem,b.prop,b.now+b.unit)
}
}
};
O.propHooks.scrollTop=O.propHooks.scrollLeft={
set:function(b){
b.elem.nodeType&&b.elem.parentNode&&(b.elem[b.prop]=b.now)
}
};
j.easing={
linear:function(b){
return b
},swing:function(b){
return 0.5-Math.cos(b*Math.PI)/2
},_default:"swing"
};
j.fx=O.prototype.init;
j.fx.step={

};
var Fa,Ya,td=/^(?:toggle|show|hide)$/,ud=/queueHooks$/;
j.Animation=j.extend(ea,{
tweeners:{
"*":[function(b,
c){
var d=this.createTween(b,c);
return t(d.elem,b,Ma.exec(c),d),d
}]
},tweener:function(b,c){
j.isFunction(b)?(c=b,b=["*"]):b=b.match(aa);
for(var d,g=0,e=b.length;
g<e;
g++)d=b[g],ea.tweeners[d]=ea.tweeners[d]||[],ea.tweeners[d].unshift(c)
},prefilters:[function(b,c,d){
var g,e,f,m,n,l,r,s,t="width"in c||"height"in c,p=this,q={

},y=b.style,A=b.nodeType&&Ua(b),C=F.get(b,"fxshow");
d.queue||(m=j._queueHooks(b,"fx"),null==m.unqueued&&(m.unqueued=0,n=m.empty.fire,m.empty.fire=function(){
m.unqueued||n()
}),m.unqueued++,
p.always(function(){
p.always(function(){
m.unqueued--;
j.queue(b,"fx").length||m.empty.fire()
})
}));
for(g in c)if(e=c[g],td.test(e)){
if(delete c[g],f=f||"toggle"===e,e===(A?"hide":"show")){
if("show"!==e||!C||void 0===C[g])continue;
A=!0
}q[g]=C&&C[g]||j.style(b,g)
}if(l=!j.isEmptyObject(c),l||!j.isEmptyObject(q))for(g in t&&1===b.nodeType&&(d.overflow=[y.overflow,y.overflowX,y.overflowY],r=C&&C.display,null==r&&(r=F.get(b,"display")),s=j.css(b,"display"),"none"===s&&(r?s=r:(u([b],!0),r=b.style.display||
r,s=j.css(b,"display"),u([b]))),("inline"===s||"inline-block"===s&&null!=r)&&"none"===j.css(b,"float")&&(l||(p.done(function(){
y.display=r
}),null==r&&(s=y.display,r="none"===s?"":s)),y.display="inline-block")),d.overflow&&(y.overflow="hidden",p.always(function(){
y.overflow=d.overflow[0];
y.overflowX=d.overflow[1];
y.overflowY=d.overflow[2]
})),l=!1,q)l||(C?"hidden"in C&&(A=C.hidden):C=F.access(b,"fxshow",{
display:r
}),f&&(C.hidden=!A),A&&u([b],!0),p.done(function(){
A||u([b]);
F.remove(b,"fxshow");
for(g in q)j.style(b,
g,q[g])
})),l=Tb(A?C[g]:0,g,p),g in C||(C[g]=l.start,A&&(l.end=l.start,l.start=0))
}],prefilter:function(b,c){
c?ea.prefilters.unshift(b):ea.prefilters.push(b)
}
});
j.speed=function(b,c,d){
var g=b&&"object"==typeof b?j.extend({

},b):{
complete:d||!d&&c||j.isFunction(b)&&b,duration:b,easing:d&&c||c&&!j.isFunction(c)&&c
};
return j.fx.off?g.duration=0:"number"!=typeof g.duration&&(g.duration in j.fx.speeds?g.duration=j.fx.speeds[g.duration]:g.duration=j.fx.speeds._default),null!=g.queue&&!0!==g.queue||(g.queue=
"fx"),g.old=g.complete,g.complete=function(){
j.isFunction(g.old)&&g.old.call(this);
g.queue&&j.dequeue(this,g.queue)
},g
};
j.fn.extend({
fadeTo:function(b,c,d,g){
return this.filter(Ua).css("opacity",0).show().end().animate({
opacity:c
},b,d,g)
},animate:function(b,c,d,g){
var e=j.isEmptyObject(b),f=j.speed(c,d,g);
c=function(){
var c=ea(this,j.extend({

},b),f);
(e||F.get(this,"finish"))&&c.stop(!0)
};
return c.finish=c,e||!1===f.queue?this.each(c):this.queue(f.queue,c)
},stop:function(b,c,d){
var g=function(b){
var c=
b.stop;
delete b.stop;
c(d)
};
return"string"!=typeof b&&(d=c,c=b,b=void 0),c&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,e=null!=b&&b+"queueHooks",f=j.timers,m=F.get(this);
if(e)m[e]&&m[e].stop&&g(m[e]);
else for(e in m)m[e]&&m[e].stop&&ud.test(e)&&g(m[e]);
for(e=f.length;
e--;
)f[e].elem!==this||null!=b&&f[e].queue!==b||(f[e].anim.stop(d),c=!1,f.splice(e,1));
!c&&d||j.dequeue(this,b)
})
},finish:function(b){
return!1!==b&&(b=b||"fx"),this.each(function(){
var c,d=F.get(this),g=d[b+"queue"];

c=d[b+"queueHooks"];
var e=j.timers,f=g?g.length:0;
d.finish=!0;
j.queue(this,b,[]);
c&&c.stop&&c.stop.call(this,!0);
for(c=e.length;
c--;
)e[c].elem===this&&e[c].queue===b&&(e[c].anim.stop(!0),e.splice(c,1));
for(c=0;
c<f;
c++)g[c]&&g[c].finish&&g[c].finish.call(this);
delete d.finish
})
}
});
j.each(["toggle","show","hide"],function(b,c){
var d=j.fn[c];
j.fn[c]=function(b,g,e){
return null==b||"boolean"==typeof b?d.apply(this,arguments):this.animate(Z(c,!0),b,g,e)
}
});
j.each({
slideDown:Z("show"),slideUp:Z("hide"),
slideToggle:Z("toggle"),fadeIn:{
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
j.timers=[];
j.fx.tick=function(){
var b,c=0,d=j.timers;
for(Fa=j.now();
c<d.length;
c++)b=d[c],b()||d[c]!==b||d.splice(c--,1);
d.length||j.fx.stop();
Fa=void 0
};
j.fx.timer=function(b){
j.timers.push(b);
j.fx.start()
};
j.fx.interval=13;
j.fx.start=function(){
Ya||(Ya=!0,pa())
};
j.fx.stop=function(){
Ya=null
};
j.fx.speeds={
slow:600,fast:200,
_default:400
};
j.fn.delay=function(c,d){
return c=j.fx?j.fx.speeds[c]||c:c,d=d||"fx",this.queue(d,function(d,g){
var e=b.setTimeout(d,c);
g.stop=function(){
b.clearTimeout(e)
}
})
};
var Ja=G.createElement("input"),vd=G.createElement("select").appendChild(G.createElement("option"));
Ja.type="checkbox";
K.checkOn=""!==Ja.value;
K.optSelected=vd.selected;
Ja=G.createElement("input");
Ja.value="t";
Ja.type="radio";
K.radioValue="t"===Ja.value;
var wc,Ra=j.expr.attrHandle;
j.fn.extend({
attr:function(b,c){
return ma(this,
j.attr,b,c,1<arguments.length)
},removeAttr:function(b){
return this.each(function(){
j.removeAttr(this,b)
})
}
});
j.extend({
attr:function(b,c,d){
var g,e,f=b.nodeType;
if(3!==f&&8!==f&&2!==f)return"undefined"==typeof b.getAttribute?j.prop(b,c,d):(1===f&&j.isXMLDoc(b)||(e=j.attrHooks[c.toLowerCase()]||(j.expr.match.bool.test(c)?wc:void 0)),void 0!==d?null===d?void j.removeAttr(b,c):e&&"set"in e&&void 0!==(g=e.set(b,d,c))?g:(b.setAttribute(c,d+""),d):e&&"get"in e&&null!==(g=e.get(b,c))?g:(g=j.find.attr(b,
c),null==g?void 0:g))
},attrHooks:{
type:{
set:function(b,c){
if(!K.radioValue&&"radio"===c&&f(b,"input")){
var d=b.value;
return b.setAttribute("type",c),d&&(b.value=d),c
}
}
}
},removeAttr:function(b,c){
var d,g=0,e=c&&c.match(aa);
if(e&&1===b.nodeType)for(;
d=e[g++];
)b.removeAttribute(d)
}
});
wc={
set:function(b,c,d){
return!1===c?j.removeAttr(b,d):b.setAttribute(d,d),d
}
};
j.each(j.expr.match.bool.source.match(/\w+/g),function(b,c){
var d=Ra[c]||j.find.attr;
Ra[c]=function(b,c,g){
var e,f,m=c.toLowerCase();
return g||
(f=Ra[m],Ra[m]=e,e=null!=d(b,c,g)?m:null,Ra[m]=f),e
}
});
var wd=/^(?:input|select|textarea|button)$/i,xd=/^(?:a|area)$/i;
j.fn.extend({
prop:function(b,c){
return ma(this,j.prop,b,c,1<arguments.length)
},removeProp:function(b){
return this.each(function(){
delete this[j.propFix[b]||b]
})
}
});
j.extend({
prop:function(b,c,d){
var g,e,f=b.nodeType;
if(3!==f&&8!==f&&2!==f)return 1===f&&j.isXMLDoc(b)||(c=j.propFix[c]||c,e=j.propHooks[c]),void 0!==d?e&&"set"in e&&void 0!==(g=e.set(b,d,c))?g:b[c]=d:e&&"get"in e&&null!==
(g=e.get(b,c))?g:b[c]
},propHooks:{
tabIndex:{
get:function(b){
var c=j.find.attr(b,"tabindex");
return c?parseInt(c,10):wd.test(b.nodeName)||xd.test(b.nodeName)&&b.href?0:-1
}
}
},propFix:{
"for":"htmlFor","class":"className"
}
});
K.optSelected||(j.propHooks.selected={
get:function(b){
b=b.parentNode;
return b&&b.parentNode&&b.parentNode.selectedIndex,null
},set:function(b){
b=b.parentNode;
b&&(b.selectedIndex,b.parentNode&&b.parentNode.selectedIndex)
}
});
j.each("tabIndex readOnly maxLength cellSpacing cellPadding rowSpan colSpan useMap frameBorder contentEditable".split(" "),
function(){
j.propFix[this.toLowerCase()]=this
});
j.fn.extend({
addClass:function(b){
var c,d,g,e,f,m,n=0;
if(j.isFunction(b))return this.each(function(c){
j(this).addClass(b.call(this,c,xa(this)))
});
if("string"==typeof b&&b)for(c=b.match(aa)||[];
d=this[n++];
)if(e=xa(d),g=1===d.nodeType&&" "+wa(e)+" "){
for(m=0;
f=c[m++];
)0>g.indexOf(" "+f+" ")&&(g+=f+" ");
g=wa(g);
e!==g&&d.setAttribute("class",g)
}return this
},removeClass:function(b){
var c,d,g,e,f,m,n=0;
if(j.isFunction(b))return this.each(function(c){
j(this).removeClass(b.call(this,
c,xa(this)))
});
if(!arguments.length)return this.attr("class","");
if("string"==typeof b&&b)for(c=b.match(aa)||[];
d=this[n++];
)if(e=xa(d),g=1===d.nodeType&&" "+wa(e)+" "){
for(m=0;
f=c[m++];
)for(;
-1<g.indexOf(" "+f+" ");
)g=g.replace(" "+f+" "," ");
g=wa(g);
e!==g&&d.setAttribute("class",g)
}return this
},toggleClass:function(b,c){
var d=typeof b;
return"boolean"==typeof c&&"string"===d?c?this.addClass(b):this.removeClass(b):j.isFunction(b)?this.each(function(d){
j(this).toggleClass(b.call(this,d,xa(this),c),
c)
}):this.each(function(){
var c,g,e,f;
if("string"===d){
g=0;
e=j(this);
for(f=b.match(aa)||[];
c=f[g++];
)e.hasClass(c)?e.removeClass(c):e.addClass(c)
}else void 0!==b&&"boolean"!==d||(c=xa(this),c&&F.set(this,"__className__",c),this.setAttribute&&this.setAttribute("class",c||!1===b?"":F.get(this,"__className__")||""))
})
},hasClass:function(b){
var c,d=0;
for(b=" "+b+" ";
c=this[d++];
)if(1===c.nodeType&&-1<(" "+wa(xa(c))+" ").indexOf(b))return!0;
return!1
}
});
var yd=/\r/g;
j.fn.extend({
val:function(b){
var c,d,
g,e=this[0];
if(arguments.length)return g=j.isFunction(b),this.each(function(d){
var e;
1===this.nodeType&&(e=g?b.call(this,d,j(this).val()):b,null==e?e="":"number"==typeof e?e+="":Array.isArray(e)&&(e=j.map(e,function(b){
return null==b?"":b+""
})),c=j.valHooks[this.type]||j.valHooks[this.nodeName.toLowerCase()],c&&"set"in c&&void 0!==c.set(this,e,"value")||(this.value=e))
});
if(e)return c=j.valHooks[e.type]||j.valHooks[e.nodeName.toLowerCase()],c&&"get"in c&&void 0!==(d=c.get(e,"value"))?d:(d=e.value,
"string"==typeof d?d.replace(yd,""):null==d?"":d)
}
});
j.extend({
valHooks:{
option:{
get:function(b){
var c=j.find.attr(b,"value");
return null!=c?c:wa(j.text(b))
}
},select:{
get:function(b){
var c,d,g=b.options,e=b.selectedIndex,m="select-one"===b.type,n=m?null:[],r=m?e+1:g.length;
for(d=0>e?r:m?e:0;
d<r;
d++)if(c=g[d],(c.selected||d===e)&&!c.disabled&&(!c.parentNode.disabled||!f(c.parentNode,"optgroup"))){
if(b=j(c).val(),m)return b;
n.push(b)
}return n
},set:function(b,c){
for(var d,g,e=b.options,f=j.makeArray(c),
m=e.length;
m--;
)g=e[m],(g.selected=-1<j.inArray(j.valHooks.option.get(g),f))&&(d=!0);
return d||(b.selectedIndex=-1),f
}
}
}
});
j.each(["radio","checkbox"],function(){
j.valHooks[this]={
set:function(b,c){
if(Array.isArray(c))return b.checked=-1<j.inArray(j(b).val(),c)
}
};
K.checkOn||(j.valHooks[this].get=function(b){
return null===b.getAttribute("value")?"on":b.value
})
});
var xc=/^(?:focusinfocus|focusoutblur)$/;
j.extend(j.event,{
trigger:function(c,d,g,e){
var f,m,n,r,l,s,t,p=[g||G],q=$a.call(c,"type")?c.type:
c;
f=$a.call(c,"namespace")?c.namespace.split("."):[];
if(m=n=g=g||G,3!==g.nodeType&&8!==g.nodeType&&!xc.test(q+j.event.triggered)&&(-1<q.indexOf(".")&&(f=q.split("."),q=f.shift(),f.sort()),l=0>q.indexOf(":")&&"on"+q,c=c[j.expando]?c:new j.Event(q,"object"==typeof c&&c),c.isTrigger=e?2:3,c.namespace=f.join("."),c.rnamespace=c.namespace?RegExp("(^|\\.)"+f.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,c.result=void 0,c.target||(c.target=g),d=null==d?[c]:j.makeArray(d,[c]),t=j.event.special[q]||{

},e||!t.trigger||
!1!==t.trigger.apply(g,d))){
if(!e&&!t.noBubble&&!j.isWindow(g)){
r=t.delegateType||q;
for(xc.test(r+q)||(m=m.parentNode);
m;
m=m.parentNode)p.push(m),n=m;
n===(g.ownerDocument||G)&&p.push(n.defaultView||n.parentWindow||b)
}for(f=0;
(m=p[f++])&&!c.isPropagationStopped();
)c.type=1<f?r:t.bindType||q,(s=(F.get(m,"events")||{

})[c.type]&&F.get(m,"handle"))&&s.apply(m,d),(s=l&&m[l])&&s.apply&&jb(m)&&(c.result=s.apply(m,d),!1===c.result&&c.preventDefault());
return c.type=q,e||c.isDefaultPrevented()||t._default&&
!1!==t._default.apply(p.pop(),d)||!jb(g)||l&&j.isFunction(g[q])&&!j.isWindow(g)&&(n=g[l],n&&(g[l]=null),j.event.triggered=q,g[q](),j.event.triggered=void 0,n&&(g[l]=n)),c.result
}
},simulate:function(b,c,d){
b=j.extend(new j.Event,d,{
type:b,isSimulated:!0
});
j.event.trigger(b,null,c)
}
});
j.fn.extend({
trigger:function(b,c){
return this.each(function(){
j.event.trigger(b,c,this)
})
},triggerHandler:function(b,c){
var d=this[0];
if(d)return j.event.trigger(b,c,d,!0)
}
});
j.each("blur focus focusin focusout resize scroll click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup contextmenu".split(" "),
function(b,c){
j.fn[c]=function(b,d){
return 0<arguments.length?this.on(c,null,b,d):this.trigger(c)
}
});
j.fn.extend({
hover:function(b,c){
return this.mouseenter(b).mouseleave(c||b)
}
});
K.focusin="onfocusin"in b;
K.focusin||j.each({
focus:"focusin",blur:"focusout"
},function(b,c){
var d=function(b){
j.event.simulate(c,b.target,j.event.fix(b))
};
j.event.special[c]={
setup:function(){
var g=this.ownerDocument||this,e=F.access(g,c);
e||g.addEventListener(b,d,!0);
F.access(g,c,(e||0)+1)
},teardown:function(){
var g=this.ownerDocument||
this,e=F.access(g,c)-1;
e?F.access(g,c,e):(g.removeEventListener(b,d,!0),F.remove(g,c))
}
}
});
var Sa=b.location,yc=j.now(),Gb=/\?/;
j.parseXML=function(c){
var d;
if(!c||"string"!=typeof c)return null;
try{
d=(new b.DOMParser).parseFromString(c,"text/xml")
}catch(g){
d=void 0
}return d&&!d.getElementsByTagName("parsererror").length||j.error("Invalid XML: "+c),d
};
var Nc=/\[\]$/,zc=/\r?\n/g,zd=/^(?:submit|button|image|reset|file)$/i,Ad=/^(?:input|select|textarea|keygen)/i;
j.param=function(b,c){
var d,g=[],e=function(b,
c){
var d=j.isFunction(c)?c():c;
g[g.length]=encodeURIComponent(b)+"="+encodeURIComponent(null==d?"":d)
};
if(Array.isArray(b)||b.jquery&&!j.isPlainObject(b))j.each(b,function(){
e(this.name,this.value)
});
else for(d in b)rb(d,b[d],c,e);
return g.join("&")
};
j.fn.extend({
serialize:function(){
return j.param(this.serializeArray())
},serializeArray:function(){
return this.map(function(){
var b=j.prop(this,"elements");
return b?j.makeArray(b):this
}).filter(function(){
var b=this.type;
return this.name&&!j(this).is(":disabled")&&
Ad.test(this.nodeName)&&!zd.test(b)&&(this.checked||!oc.test(b))
}).map(function(b,c){
var d=j(this).val();
return null==d?null:Array.isArray(d)?j.map(d,function(b){
return{
name:c.name,value:b.replace(zc,"\r\n")
}
}):{
name:c.name,value:d.replace(zc,"\r\n")
}
}).get()
}
});
var Bd=/%20/g,Cd=/#.*$/,Dd=/([?&])_=[^&]*/,Ed=/^(.*?):[ \t]*([^\r\n]*)$/gm,Fd=/^(?:GET|HEAD)$/,Gd=/^\/\//,Ac={

},sb={

},Bc="*/".concat("*"),Hb=G.createElement("a");
Hb.href=Sa.href;
j.extend({
active:0,lastModified:{

},etag:{

},ajaxSettings:{
url:Sa.href,
type:"GET",isLocal:/^(?:about|app|app-storage|.+-extension|file|res|widget):$/.test(Sa.protocol),global:!0,processData:!0,async:!0,contentType:"application/x-www-form-urlencoded;
 charset=UTF-8",accepts:{
"*":Bc,text:"text/plain",html:"text/html",xml:"application/xml, text/xml",json:"application/json, text/javascript"
},contents:{
xml:/\bxml\b/,html:/\bhtml/,json:/\bjson\b/
},responseFields:{
xml:"responseXML",text:"responseText",json:"responseJSON"
},converters:{
"* text":String,"text html":!0,"text json":JSON.parse,
"text xml":j.parseXML
},flatOptions:{
url:!0,context:!0
}
},ajaxSetup:function(b,c){
return c?tb(tb(b,j.ajaxSettings),c):tb(j.ajaxSettings,b)
},ajaxPrefilter:Ub(Ac),ajaxTransport:Ub(sb),ajax:function(c,d){
function g(c,d,n,r){
var p,q,x,z,M=d;
if(!s){
s=!0;
l&&b.clearTimeout(l);
e=void 0;
m=r||"";
J.readyState=0<c?4:0;
r=200<=c&&300>c||304===c;
if(n){
x=u;
for(var Ea=J,B,E,G,D,K=x.contents,N=x.dataTypes;
"*"===N[0];
)N.shift(),void 0===B&&(B=x.mimeType||Ea.getResponseHeader("Content-Type"));
if(B)for(E in K)if(K[E]&&
K[E].test(B)){
N.unshift(E);
break
}if(N[0]in n)G=N[0];
else{
for(E in n){
if(!N[0]||x.converters[E+" "+N[0]]){
G=E;
break
}D||(D=E)
}G=G||D
}x=n=G?(G!==N[0]&&N.unshift(G),n[G]):void 0
}var Z;
a:{
n=u;
B=x;
E=J;
G=r;
var I,L,na;
x={

};
Ea=n.dataTypes.slice();
if(Ea[1])for(I in n.converters)x[I.toLowerCase()]=n.converters[I];
for(D=Ea.shift();
D;
)if(n.responseFields[D]&&(E[n.responseFields[D]]=B),!na&&G&&n.dataFilter&&(B=n.dataFilter(B,n.dataType)),na=D,D=Ea.shift())if("*"===D)D=na;
else if("*"!==na&&na!==D){
if(I=x[na+" "+
D]||x["* "+D],!I)for(Z in x)if(L=Z.split(" "),L[1]===D&&(I=x[na+" "+L[0]]||x["* "+L[0]])){
!0===I?I=x[Z]:!0!==x[Z]&&(D=L[0],Ea.unshift(L[1]));
break
}if(!0!==I)if(I&&n["throws"])B=I(B);
else try{
B=I(B)
}catch(O){
Z={
state:"parsererror",error:I?O:"No conversion from "+na+" to "+D
};
break a
}
}Z={
state:"success",data:B
}
}x=Z;
r?(u.ifModified&&(z=J.getResponseHeader("Last-Modified"),z&&(j.lastModified[f]=z),z=J.getResponseHeader("etag"),z&&(j.etag[f]=z)),204===c||"HEAD"===u.type?M="nocontent":304===c?M="notmodified":
(M=x.state,p=x.data,q=x.error,r=!q)):(q=M,!c&&M||(M="error",0>c&&(c=0)));
J.status=c;
J.statusText=(d||M)+"";
r?C.resolveWith(y,[p,M,J]):C.rejectWith(y,[J,M,q]);
J.statusCode(H);
H=void 0;
t&&A.trigger(r?"ajaxSuccess":"ajaxError",[J,u,r?p:q]);
F.fireWith(y,[J,M]);
t&&(A.trigger("ajaxComplete",[J,u]),--j.active||j.event.trigger("ajaxStop"))
}
}"object"==typeof c&&(d=c,c=void 0);
d=d||{

};
var e,f,m,n,l,r,s,t,p,q,u=j.ajaxSetup({

},d),y=u.context||u,A=u.context&&(y.nodeType||y.jquery)?j(y):j.event,C=j.Deferred(),
F=j.Callbacks("once memory"),H=u.statusCode||{

},B={

},E={

},D="canceled",J={
readyState:0,getResponseHeader:function(b){
var c;
if(s){
if(!n)for(n={

};
c=Ed.exec(m);
)n[c[1].toLowerCase()]=c[2];
c=n[b.toLowerCase()]
}return null==c?null:c
},getAllResponseHeaders:function(){
return s?m:null
},setRequestHeader:function(b,c){
return null==s&&(b=E[b.toLowerCase()]=E[b.toLowerCase()]||b,B[b]=c),this
},overrideMimeType:function(b){
return null==s&&(u.mimeType=b),this
},statusCode:function(b){
var c;
if(b)if(s)J.always(b[J.status]);

else for(c in b)H[c]=[H[c],b[c]];
return this
},abort:function(b){
b=b||D;
return e&&e.abort(b),g(0,b),this
}
};
if(C.promise(J),u.url=((c||u.url||Sa.href)+"").replace(Gd,Sa.protocol+"//"),u.type=d.method||d.type||u.method||u.type,u.dataTypes=(u.dataType||"*").toLowerCase().match(aa)||[""],null==u.crossDomain){
r=G.createElement("a");
try{
r.href=u.url,r.href=r.href,u.crossDomain=Hb.protocol+"//"+Hb.host!=r.protocol+"//"+r.host
}catch(N){
u.crossDomain=!0
}
}if(u.data&&u.processData&&"string"!=typeof u.data&&(u.data=
j.param(u.data,u.traditional)),Vb(Ac,u,d,J),s)return J;
(t=j.event&&u.global)&&0===j.active++&&j.event.trigger("ajaxStart");
u.type=u.type.toUpperCase();
u.hasContent=!Fd.test(u.type);
f=u.url.replace(Cd,"");
u.hasContent?u.data&&u.processData&&0===(u.contentType||"").indexOf("application/x-www-form-urlencoded")&&(u.data=u.data.replace(Bd,"+")):(q=u.url.slice(f.length),u.data&&(f+=(Gb.test(f)?"&":"?")+u.data,delete u.data),!1===u.cache&&(f=f.replace(Dd,"$1"),q=(Gb.test(f)?"&":"?")+"_="+yc++ +q),u.url=
f+q);
u.ifModified&&(j.lastModified[f]&&J.setRequestHeader("If-Modified-Since",j.lastModified[f]),j.etag[f]&&J.setRequestHeader("If-None-Match",j.etag[f]));
(u.data&&u.hasContent&&!1!==u.contentType||d.contentType)&&J.setRequestHeader("Content-Type",u.contentType);
J.setRequestHeader("Accept",u.dataTypes[0]&&u.accepts[u.dataTypes[0]]?u.accepts[u.dataTypes[0]]+("*"!==u.dataTypes[0]?", "+Bc+";
 q=0.01":""):u.accepts["*"]);
for(p in u.headers)J.setRequestHeader(p,u.headers[p]);
if(u.beforeSend&&(!1===u.beforeSend.call(y,
J,u)||s))return J.abort();
if(D="abort",F.add(u.complete),J.done(u.success),J.fail(u.error),e=Vb(sb,u,d,J)){
if(J.readyState=1,t&&A.trigger("ajaxSend",[J,u]),s)return J;
u.async&&0<u.timeout&&(l=b.setTimeout(function(){
J.abort("timeout")
},u.timeout));
try{
s=!1,e.send(B,g)
}catch(K){
if(s)throw K;
g(-1,K)
}
}else g(-1,"No Transport");
return J
},getJSON:function(b,c,d){
return j.get(b,c,d,"json")
},getScript:function(b,c){
return j.get(b,void 0,c,"script")
}
});
j.each(["get","post"],function(b,c){
j[c]=function(b,
d,g,e){
return j.isFunction(d)&&(e=e||g,g=d,d=void 0),j.ajax(j.extend({
url:b,type:c,dataType:e,data:d,success:g
},j.isPlainObject(b)&&b))
}
});
j._evalUrl=function(b){
return j.ajax({
url:b,type:"GET",dataType:"script",cache:!0,async:!1,global:!1,"throws":!0
})
};
j.fn.extend({
wrapAll:function(b){
var c;
return this[0]&&(j.isFunction(b)&&(b=b.call(this[0])),c=j(b,this[0].ownerDocument).eq(0).clone(!0),this[0].parentNode&&c.insertBefore(this[0]),c.map(function(){
for(var b=this;
b.firstElementChild;
)b=b.firstElementChild;

return b
}).append(this)),this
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
},unwrap:function(b){
return this.parent(b).not("body").each(function(){
j(this).replaceWith(this.childNodes)
}),this
}
});
j.expr.pseudos.hidden=function(b){
return!j.expr.pseudos.visible(b)
};

j.expr.pseudos.visible=function(b){
return!(!b.offsetWidth&&!b.offsetHeight&&!b.getClientRects().length)
};
j.ajaxSettings.xhr=function(){
try{
return new b.XMLHttpRequest
}catch(c){

}
};
var Hd={
"0":200,1223:204
},Ta=j.ajaxSettings.xhr();
K.cors=!!Ta&&"withCredentials"in Ta;
K.ajax=Ta=!!Ta;
j.ajaxTransport(function(c){
var d,g;
if(K.cors||Ta&&!c.crossDomain)return{
send:function(e,f){
var m,n=c.xhr();
if(n.open(c.type,c.url,c.async,c.username,c.password),c.xhrFields)for(m in c.xhrFields)n[m]=c.xhrFields[m];
c.mimeType&&
n.overrideMimeType&&n.overrideMimeType(c.mimeType);
c.crossDomain||e["X-Requested-With"]||(e["X-Requested-With"]="XMLHttpRequest");
for(m in e)n.setRequestHeader(m,e[m]);
d=function(b){
return function(){
d&&(d=g=n.onload=n.onerror=n.onabort=n.onreadystatechange=null,"abort"===b?n.abort():"error"===b?"number"!=typeof n.status?f(0,"error"):f(n.status,n.statusText):f(Hd[n.status]||n.status,n.statusText,"text"!==(n.responseType||"text")||"string"!=typeof n.responseText?{
binary:n.response
}:{
text:n.responseText
},
n.getAllResponseHeaders()))
}
};
n.onload=d();
g=n.onerror=d("error");
void 0!==n.onabort?n.onabort=g:n.onreadystatechange=function(){
4===n.readyState&&b.setTimeout(function(){
d&&g()
})
};
d=d("abort");
try{
n.send(c.hasContent&&c.data||null)
}catch(j){
if(d)throw j;

}
},abort:function(){
d&&d()
}
}
});
j.ajaxPrefilter(function(b){
b.crossDomain&&(b.contents.script=!1)
});
j.ajaxSetup({
accepts:{
script:"text/javascript, application/javascript, application/ecmascript, application/x-ecmascript"
},contents:{
script:/\b(?:java|ecma)script\b/
},
converters:{
"text script":function(b){
return j.globalEval(b),b
}
}
});
j.ajaxPrefilter("script",function(b){
void 0===b.cache&&(b.cache=!1);
b.crossDomain&&(b.type="GET")
});
j.ajaxTransport("script",function(b){
if(b.crossDomain){
var c,d;
return{
send:function(g,e){
c=j("<script>").prop({
charset:b.scriptCharset,src:b.url
}).on("load error",d=function(b){
c.remove();
d=null;
b&&e("error"===b.type?404:200,b.type)
});
G.head.appendChild(c[0])
},abort:function(){
d&&d()
}
}
}
});
var Cc=[],Ib=/(=)\?(?=&|$)|\?\?/;
j.ajaxSetup({
jsonp:"callback",
jsonpCallback:function(){
var b=Cc.pop()||j.expando+"_"+yc++;
return this[b]=!0,b
}
});
j.ajaxPrefilter("json jsonp",function(c,d,g){
var e,f,m,n=!1!==c.jsonp&&(Ib.test(c.url)?"url":"string"==typeof c.data&&0===(c.contentType||"").indexOf("application/x-www-form-urlencoded")&&Ib.test(c.data)&&"data");
if(n||"jsonp"===c.dataTypes[0])return e=c.jsonpCallback=j.isFunction(c.jsonpCallback)?c.jsonpCallback():c.jsonpCallback,n?c[n]=c[n].replace(Ib,"$1"+e):!1!==c.jsonp&&(c.url+=(Gb.test(c.url)?"&":"?")+c.jsonp+
"="+e),c.converters["script json"]=function(){
return m||j.error(e+" was not called"),m[0]
},c.dataTypes[0]="json",f=b[e],b[e]=function(){
m=arguments
},g.always(function(){
void 0===f?j(b).removeProp(e):b[e]=f;
c[e]&&(c.jsonpCallback=d.jsonpCallback,Cc.push(e));
m&&j.isFunction(f)&&f(m[0]);
m=f=void 0
}),"script"
});
var Id=K,Dc,Ec=G.implementation.createHTMLDocument("").body;
Dc=(Ec.innerHTML="<form></form><form></form>",2===Ec.childNodes.length);
Id.createHTMLDocument=Dc;
j.parseHTML=function(b,c,d){
if("string"!=
typeof b)return[];
"boolean"==typeof c&&(d=c,c=!1);
var g,e,f;
return c||(K.createHTMLDocument?(c=G.implementation.createHTMLDocument(""),g=c.createElement("base"),g.href=G.location.href,c.head.appendChild(g)):c=G),e=kc.exec(b),f=!d&&[],e?[c.createElement(e[1])]:(e=C([b],c,f),f&&f.length&&j(f).remove(),j.merge([],e.childNodes))
};
j.fn.load=function(b,c,d){
var g,e,f,m=this,n=b.indexOf(" ");
return-1<n&&(g=wa(b.slice(n)),b=b.slice(0,n)),j.isFunction(c)?(d=c,c=void 0):c&&"object"==typeof c&&(e="POST"),0<
m.length&&j.ajax({
url:b,type:e||"GET",dataType:"html",data:c
}).done(function(b){
f=arguments;
m.html(g?j("<div>").append(j.parseHTML(b)).find(g):b)
}).always(d&&function(b,c){
m.each(function(){
d.apply(this,f||[b.responseText,c,b])
})
}),this
};
j.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
j.fn[c]=function(b){
return this.on(c,b)
}
});
j.expr.pseudos.animated=function(b){
return j.grep(j.timers,function(c){
return b===c.elem
}).length
};
j.offset={
setOffset:function(b,
c,d){
var g,e,f,m,n,r,l=j.css(b,"position"),s=j(b),t={

};
"static"===l&&(b.style.position="relative");
n=s.offset();
f=j.css(b,"top");
r=j.css(b,"left");
("absolute"===l||"fixed"===l)&&-1<(f+r).indexOf("auto")?(g=s.position(),m=g.top,e=g.left):(m=parseFloat(f)||0,e=parseFloat(r)||0);
j.isFunction(c)&&(c=c.call(b,d,j.extend({

},n)));
null!=c.top&&(t.top=c.top-n.top+m);
null!=c.left&&(t.left=c.left-n.left+e);
"using"in c?c.using.call(b,t):s.css(t)
}
};
j.fn.extend({
offset:function(b){
if(arguments.length)return void 0===
b?this:this.each(function(c){
j.offset.setOffset(this,b,c)
});
var c,d,g,e,f=this[0];
if(f)return f.getClientRects().length?(g=f.getBoundingClientRect(),c=f.ownerDocument,d=c.documentElement,e=c.defaultView,{
top:g.top+e.pageYOffset-d.clientTop,left:g.left+e.pageXOffset-d.clientLeft
}):{
top:0,left:0
}
},position:function(){
if(this[0]){
var b,c,d=this[0],g={
top:0,left:0
};
return"fixed"===j.css(d,"position")?c=d.getBoundingClientRect():(b=this.offsetParent(),c=this.offset(),f(b[0],"html")||(g=b.offset()),g={
top:g.top+
j.css(b[0],"borderTopWidth",!0),left:g.left+j.css(b[0],"borderLeftWidth",!0)
}),{
top:c.top-g.top-j.css(d,"marginTop",!0),left:c.left-g.left-j.css(d,"marginLeft",!0)
}
}
},offsetParent:function(){
return this.map(function(){
for(var b=this.offsetParent;
b&&"static"===j.css(b,"position");
)b=b.offsetParent;
return b||mb
})
}
});
j.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,c){
var d="pageYOffset"===c;
j.fn[b]=function(g){
return ma(this,function(b,g,e){
var f;
return j.isWindow(b)?f=b:9===b.nodeType&&
(f=b.defaultView),void 0===e?f?f[c]:b[g]:void(f?f.scrollTo(d?f.pageXOffset:e,d?e:f.pageYOffset):b[g]=e)
},b,g,arguments.length)
}
});
j.each(["top","left"],function(b,c){
j.cssHooks[c]=Pb(K.pixelPosition,function(b,d){
if(d)return d=Na(b,c),qb.test(d)?j(b).position()[c]+"px":d
})
});
j.each({
Height:"height",Width:"width"
},function(b,c){
j.each({
padding:"inner"+b,content:c,"":"outer"+b
},function(d,g){
j.fn[g]=function(e,f){
var m=arguments.length&&(d||"boolean"!=typeof e),n=d||(!0===e||!0===f?"margin":"border");

return ma(this,function(c,d,e){
var f;
return j.isWindow(c)?0===g.indexOf("outer")?c["inner"+b]:c.document.documentElement["client"+b]:9===c.nodeType?(f=c.documentElement,Math.max(c.body["scroll"+b],f["scroll"+b],c.body["offset"+b],f["offset"+b],f["client"+b])):void 0===e?j.css(c,d,n):j.style(c,d,e,n)
},c,m?e:void 0,m)
}
})
});
j.fn.extend({
bind:function(b,c,d){
return this.on(b,null,c,d)
},unbind:function(b,c){
return this.off(b,null,c)
},delegate:function(b,c,d,g){
return this.on(c,b,d,g)
},undelegate:function(b,
c,d){
return 1===arguments.length?this.off(b,"**"):this.off(c,b||"**",d)
}
});
j.holdReady=function(b){
b?j.readyWait++:j.ready(!0)
};
j.isArray=Array.isArray;
j.parseJSON=JSON.parse;
j.nodeName=f;
"function"==typeof define&&define.amd&&define("jquery",[],function(){
return j
});
var Jd=b.jQuery,Kd=b.$;
return j.noConflict=function(c){
return b.$===j&&(b.$=Kd),c&&b.jQuery===j&&(b.jQuery=Jd),j
},c||(b.jQuery=b.$=j),j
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
b.autoSuspend=!0;
b.ctx=null;
b.autoUnlock=!0;
b._setup();
return b
},volume:function(b){
var d=this||c;
b=parseFloat(b);
d.ctx||q();
if("undefined"!==typeof b&&
0<=b&&1>=b){
d._volume=b;
if(d._muted)return d;
d.usingWebAudio&&d.masterGain.gain.setValueAtTime(b,c.ctx.currentTime);
for(var e=0;
e<d._howls.length;
e++)if(!d._howls[e]._webAudio)for(var f=d._howls[e]._getSoundIds(),l=0;
l<f.length;
l++){
var t=d._howls[e]._soundById(f[l]);
t&&t._node&&(t._node.volume=t._volume*b)
}return d
}return d._volume
},mute:function(b){
var d=this||c;
d.ctx||q();
d._muted=b;
d.usingWebAudio&&d.masterGain.gain.setValueAtTime(b?0:d._volume,c.ctx.currentTime);
for(var e=0;
e<d._howls.length;
e++)if(!d._howls[e]._webAudio)for(var f=
d._howls[e]._getSoundIds(),l=0;
l<f.length;
l++){
var t=d._howls[e]._soundById(f[l]);
t&&t._node&&(t._node.muted=b?!0:t._muted)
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
b.usingWebAudio&&b.ctx&&"undefined"!==typeof b.ctx.close&&(b.ctx.close(),b.ctx=null,q());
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
").replace(/^no$/,""),l=b._navigator?b._navigator.userAgent:"",t=l.match(/OPR\/([0-6].)/g),t=t&&33>parseInt(t[0].split("/")[1],10),p=-1!==l.indexOf("Safari")&&-1===l.indexOf("Chrome"),l=l.match(/Version\/(.*?) /),l=p&&l&&15>parseInt(l[1],10);
b._codecs={
mp3:!(t||!f&&!d.canPlayType("audio/mp3;
").replace(/^no$/,"")),mpeg:!!f,opus:!!d.canPlayType('audio/ogg;
 codecs="opus"').replace(/^no$/,""),ogg:!!d.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),oga:!!d.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,
""),wav:!!(d.canPlayType('audio/wav;
 codecs="1"')||d.canPlayType("audio/wav")).replace(/^no$/,""),aac:!!d.canPlayType("audio/aac;
").replace(/^no$/,""),caf:!!d.canPlayType("audio/x-caf;
").replace(/^no$/,""),m4a:!!(d.canPlayType("audio/x-m4a;
")||d.canPlayType("audio/m4a;
")||d.canPlayType("audio/aac;
")).replace(/^no$/,""),m4b:!!(d.canPlayType("audio/x-m4b;
")||d.canPlayType("audio/m4b;
")||d.canPlayType("audio/aac;
")).replace(/^no$/,""),mp4:!!(d.canPlayType("audio/x-mp4;
")||d.canPlayType("audio/mp4;
")||
d.canPlayType("audio/aac;
")).replace(/^no$/,""),weba:!(l||!d.canPlayType('audio/webm;
 codecs="vorbis"').replace(/^no$/,"")),webm:!(l||!d.canPlayType('audio/webm;
 codecs="vorbis"').replace(/^no$/,"")),dolby:!!d.canPlayType('audio/mp4;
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
!b._mobileUnloaded&&44100!==b.ctx.sampleRate&&
(b._mobileUnloaded=!0,b.unload());
b._scratchBuffer=b.ctx.createBuffer(1,1,22050);
var d=function(){
for(;
b._html5AudioPool.length<b.html5PoolSize;
)try{
var c=new Audio;
c._unlocked=!0;
b._releaseHtml5Audio(c)
}catch(e){
b.noAudio=!0;
break
}for(c=0;
c<b._howls.length;
c++)if(!b._howls[c]._webAudio)for(var f=b._howls[c]._getSoundIds(),l=0;
l<f.length;
l++){
var p=b._howls[c]._soundById(f[l]);
p&&p._node&&!p._node._unlocked&&(p._node._unlocked=!0,p._node.load())
}b._autoResume();
var q=b.ctx.createBufferSource();
q.buffer=
b._scratchBuffer;
q.connect(b.ctx.destination);
"undefined"===typeof q.start?q.noteOn(0):q.start(0);
"function"===typeof b.ctx.resume&&b.ctx.resume();
q.onended=function(){
q.disconnect(0);
b._audioUnlocked=!0;
document.removeEventListener("touchstart",d,!0);
document.removeEventListener("touchend",d,!0);
document.removeEventListener("click",d,!0);
document.removeEventListener("keydown",d,!0);
for(var c=0;
c<b._howls.length;
c++)b._howls[c]._emit("unlock")
}
};
document.addEventListener("touchstart",d,!0);
document.addEventListener("touchend",
d,!0);
document.addEventListener("click",d,!0);
document.addEventListener("keydown",d,!0);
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
if(b.autoSuspend){
b._suspendTimer=null;
b.state="suspending";
var c=function(){
b.state="suspended";
b._resumeAfterSuspend&&(delete b._resumeAfterSuspend,
b._autoResume())
};
b.ctx.suspend().then(c,c)
}
},3E4);
return b
}
},_autoResume:function(){
var b=this;
if(b.ctx&&"undefined"!==typeof b.ctx.resume&&c.usingWebAudio)return"running"===b.state&&"interrupted"!==b.ctx.state&&b._suspendTimer?(clearTimeout(b._suspendTimer),b._suspendTimer=null):"suspended"===b.state||"running"===b.state&&"interrupted"===b.ctx.state?(b.ctx.resume().then(function(){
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
c.ctx||q();
d._autoplay=b.autoplay||!1;
d._format="string"!==typeof b.format?b.format:[b.format];
d._html5=b.html5||!1;
d._muted=b.mute||!1;
d._loop=b.loop||!1;
d._pool=b.pool||5;
d._preload="boolean"===typeof b.preload||"metadata"===b.preload?b.preload:
!0;
d._rate=b.rate||1;
d._sprite=b.sprite||{

};
d._src="string"!==typeof b.src?b.src:[b.src];
d._volume=void 0!==b.volume?b.volume:1;
d._xhr={
method:b.xhr&&b.xhr.method?b.xhr.method:"GET",headers:b.xhr&&b.xhr.headers?b.xhr.headers:null,withCredentials:b.xhr&&b.xhr.withCredentials?b.xhr.withCredentials:!1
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
"undefined"!==typeof c.ctx&&
c.ctx&&c.autoUnlock&&c._unlockAudio();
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
if(c.noAudio)this._emit("loaderror",null,"No audio support.");
else{
"string"===typeof this._src&&(this._src=[this._src]);
for(var d=0;
d<this._src.length;
d++){
var n,r;
if(this._format&&this._format[d])n=this._format[d];
else{
r=this._src[d];
if("string"!==typeof r){
this._emit("loaderror",null,"Non-string found in selected audio sources - ignoring.");

continue
}(n=/^data:audio\/([^;
,]+);
/i.exec(r))||(n=/\.([^.]+)$/.exec(r.split("?",1)[0]));
n&&(n=n[1].toLowerCase())
}n||console.warn('No file extension was found. Consider using the "format" property or specify an extension.');
if(n&&c.codecs(n)){
b=this._src[d];
break
}
}if(b){
this._src=b;
this._state="loading";
"https:"===window.location.protocol&&"http:"===b.slice(0,5)&&(this._html5=!0,this._webAudio=!1);
new e(this);
if(this._webAudio){
var s=this,t=s._src;
if(f[t])s._duration=f[t].duration,p(s);
else if(/^data:[^;
]+;
base64,/.test(t)){
b=
atob(t.split(",")[1]);
d=new Uint8Array(b.length);
for(n=0;
n<b.length;
++n)d[n]=b.charCodeAt(n);
l(d.buffer,s)
}else{
var q=new XMLHttpRequest;
q.open(s._xhr.method,t,!0);
q.withCredentials=s._xhr.withCredentials;
q.responseType="arraybuffer";
s._xhr.headers&&Object.keys(s._xhr.headers).forEach(function(b){
q.setRequestHeader(b,s._xhr.headers[b])
});
q.onload=function(){
var b=(q.status+"")[0];
"0"!==b&&"2"!==b&&"3"!==b?s._emit("loaderror",null,"Failed loading audio file with status: "+q.status+"."):l(q.response,
s)
};
q.onerror=function(){
s._webAudio&&(s._html5=!0,s._webAudio=!1,s._sounds=[],delete f[t],s.load())
};
try{
q.send()
}catch(y){
q.onerror()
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
if("undefined"===typeof b&&(b="__default",!e._playLock)){
for(var l=0,t=0;
t<e._sounds.length;
t++)e._sounds[t]._paused&&!e._sounds[t]._ended&&
(l++,f=e._sounds[t]._id);
1===l?b=null:f=null
}
}var p=f?e._soundById(f):e._inactiveSound();
if(!p)return null;
f&&!b&&(b=p._sprite||"__default");
if("loaded"!==e._state){
p._sprite=b;
p._ended=!1;
var q=p._id;
e._queue.push({
event:"play",action:function(){
e.play(q)
}
});
return q
}if(f&&!p._paused)return d||e._loadQueue("play"),p._id;
e._webAudio&&c._autoResume();
var A=Math.max(0,0<p._seek?p._seek:e._sprite[b][0]/1E3),C=Math.max(0,(e._sprite[b][0]+e._sprite[b][1])/1E3-A),N=1E3*C/Math.abs(p._rate),T=e._sprite[b][0]/
1E3,ua=(e._sprite[b][0]+e._sprite[b][1])/1E3;
p._sprite=b;
p._ended=!1;
var ja=function(){
p._paused=!1;
p._seek=A;
p._start=T;
p._stop=ua;
p._loop=!(!p._loop&&!e._sprite[b][2])
};
if(A>=ua)e._ended(p);
else{
var H=p._node;
if(e._webAudio)f=function(){
e._playLock=!1;
ja();
e._refreshBuffer(p);
H.gain.setValueAtTime(p._muted||e._muted?0:p._volume,c.ctx.currentTime);
p._playStart=c.ctx.currentTime;
"undefined"===typeof H.bufferSource.start?p._loop?H.bufferSource.noteGrainOn(0,A,86400):H.bufferSource.noteGrainOn(0,A,
C):p._loop?H.bufferSource.start(0,A,86400):H.bufferSource.start(0,A,C);
Infinity!==N&&(e._endTimers[p._id]=setTimeout(e._ended.bind(e,p),N));
d||setTimeout(function(){
e._emit("play",p._id);
e._loadQueue()
},0)
},"running"===c.state&&"interrupted"!==c.ctx.state?f():(e._playLock=!0,e.once("resume",f),e._clearTimer(p._id));
else{
var Va=function(){
H.currentTime=A;
H.muted=p._muted||e._muted||c._muted||H.muted;
H.volume=p._volume*c.volume();
H.playbackRate=p._rate;
try{
var f=H.play();
f&&"undefined"!==typeof Promise&&
(f instanceof Promise||"function"===typeof f.then)?(e._playLock=!0,ja(),f.then(function(){
e._playLock=!1;
H._unlocked=!0;
d?e._loadQueue():e._emit("play",p._id)
}).catch(function(){
e._playLock=!1;
e._emit("playerror",p._id,"Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
p._ended=!0;
p._paused=!0
})):d||(e._playLock=!1,ja(),e._emit("play",p._id));
H.playbackRate=p._rate;
H.paused?e._emit("playerror",p._id,"Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."):
"__default"!==b||p._loop?e._endTimers[p._id]=setTimeout(e._ended.bind(e,p),N):(e._endTimers[p._id]=function(){
e._ended(p);
H.removeEventListener("ended",e._endTimers[p._id],!1)
},H.addEventListener("ended",e._endTimers[p._id],!1))
}catch(l){
e._emit("playerror",p._id,l)
}
};
"data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA"===H.src&&(H.src=e._src,H.load());
f=window&&window.ejecta||!H.readyState&&c._navigator.isCocoonJS;
if(3<=H.readyState||f)Va();
else{
e._playLock=!0;

e._state="loading";
var U=function(){
e._state="loaded";
Va();
H.removeEventListener(c._canPlayEvent,U,!1)
};
H.addEventListener(c._canPlayEvent,U,!1);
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
var l=d._soundById(e[f]);
if(l&&!l._paused&&(l._seek=d.seek(e[f]),l._rateSeek=0,l._paused=!0,d._stopFade(e[f]),l._node))if(d._webAudio){
if(!l._node.bufferSource)continue;

"undefined"===typeof l._node.bufferSource.stop?l._node.bufferSource.noteOff(0):l._node.bufferSource.stop(0);
d._cleanBuffer(l._node)
}else(!isNaN(l._node.duration)||Infinity===l._node.duration)&&l._node.pause();
c||d._emit("pause",l?l._id:null)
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
var l=d._soundById(e[f]);
if(l){
l._seek=l._start||
0;
l._rateSeek=0;
l._paused=!0;
l._ended=!0;
d._stopFade(e[f]);
if(l._node)if(d._webAudio)l._node.bufferSource&&("undefined"===typeof l._node.bufferSource.stop?l._node.bufferSource.noteOff(0):l._node.bufferSource.stop(0),d._cleanBuffer(l._node));
else if(!isNaN(l._node.duration)||Infinity===l._node.duration)l._node.currentTime=l._start||0,l._node.pause(),Infinity===l._node.duration&&d._clearSound(l._node);
c||d._emit("stop",l._id)
}
}return d
},mute:function(b,d){
var e=this;
if("loaded"!==e._state||e._playLock)return e._queue.push({
event:"mute",
action:function(){
e.mute(b,d)
}
}),e;
if("undefined"===typeof d)if("boolean"===typeof b)e._muted=b;
else return e._muted;
for(var f=e._getSoundIds(d),l=0;
l<f.length;
l++){
var p=e._soundById(f[l]);
p&&(p._muted=b,p._interval&&e._stopFade(p._id),e._webAudio&&p._node?p._node.gain.setValueAtTime(b?0:p._volume,c.ctx.currentTime):p._node&&(p._node.muted=c._muted?!0:b),e._emit("mute",p._id))
}return e
},volume:function(){
var b=this,d=arguments,e,f;
if(0===d.length)return b._volume;
1===d.length||2===d.length&&"undefined"===
typeof d[1]?0<=b._getSoundIds().indexOf(d[0])?f=parseInt(d[0],10):e=parseFloat(d[0]):2<=d.length&&(e=parseFloat(d[0]),f=parseInt(d[1],10));
var l;
if("undefined"!==typeof e&&0<=e&&1>=e){
if("loaded"!==b._state||b._playLock)return b._queue.push({
event:"volume",action:function(){
b.volume.apply(b,d)
}
}),b;
"undefined"===typeof f&&(b._volume=e);
f=b._getSoundIds(f);
for(var p=0;
p<f.length;
p++)if(l=b._soundById(f[p]))l._volume=e,d[2]||b._stopFade(f[p]),b._webAudio&&l._node&&!l._muted?l._node.gain.setValueAtTime(e,
c.ctx.currentTime):l._node&&!l._muted&&(l._node.volume=e*c.volume()),b._emit("volume",l._id)
}else return(l=f?b._soundById(f):b._sounds[0])?l._volume:0;
return b
},fade:function(b,d,e,f){
var l=this;
if("loaded"!==l._state||l._playLock)return l._queue.push({
event:"fade",action:function(){
l.fade(b,d,e,f)
}
}),l;
b=Math.min(Math.max(0,parseFloat(b)),1);
d=Math.min(Math.max(0,parseFloat(d)),1);
e=parseFloat(e);
l.volume(b,f);
for(var p=l._getSoundIds(f),q=0;
q<p.length;
q++){
var y=l._soundById(p[q]);
if(y){
f||l._stopFade(p[q]);

if(l._webAudio&&!y._muted){
var A=c.ctx.currentTime,C=A+e/1E3;
y._volume=b;
y._node.gain.setValueAtTime(b,A);
y._node.gain.linearRampToValueAtTime(d,C)
}l._startFadeInterval(y,b,d,e,p[q],"undefined"===typeof f)
}
}return l
},_startFadeInterval:function(b,c,d,e,f,l){
var p=this,q=c,A=d-c;
f=Math.abs(A/0.01);
f=Math.max(4,0<f?e/f:e);
var C=Date.now();
b._fadeTo=d;
b._interval=setInterval(function(){
var f=(Date.now()-C)/e;
C=Date.now();
q+=A*f;
q=Math.round(100*q)/100;
q=0>A?Math.max(d,q):Math.min(d,q);
p._webAudio?b._volume=
q:p.volume(q,b._id,!0);
l&&(p._volume=q);
if(d<c&&q<=d||d>c&&q>=d)clearInterval(b._interval),b._interval=null,b._fadeTo=null,p.volume(d,b._id),p._emit("fade",b._id)
},f)
},_stopFade:function(b){
var d=this._soundById(b);
d&&d._interval&&(this._webAudio&&d._node.gain.cancelScheduledValues(c.ctx.currentTime),clearInterval(d._interval),d._interval=null,this.volume(d._fadeTo,b),d._fadeTo=null,this._emit("fade",b));
return this
},loop:function(){
var b=arguments,c,d;
if(0===b.length)return this._loop;
if(1===b.length)if("boolean"===
typeof b[0])this._loop=c=b[0];
else return(b=this._soundById(parseInt(b[0],10)))?b._loop:!1;
else 2===b.length&&(c=b[0],d=parseInt(b[1],10));
d=this._getSoundIds(d);
for(var e=0;
e<d.length;
e++)if(b=this._soundById(d[e]))if(b._loop=c,this._webAudio&&b._node&&b._node.bufferSource&&(b._node.bufferSource.loop=c))b._node.bufferSource.loopStart=b._start||0,b._node.bufferSource.loopEnd=b._stop,this.playing(d[e])&&(this.pause(d[e],!0),this.play(d[e],!0));
return this
},rate:function(){
var b=this,d=arguments,e,
f;
0===d.length?f=b._sounds[0]._id:1===d.length?0<=b._getSoundIds().indexOf(d[0])?f=parseInt(d[0],10):e=parseFloat(d[0]):2===d.length&&(e=parseFloat(d[0]),f=parseInt(d[1],10));
var l;
if("number"===typeof e){
if("loaded"!==b._state||b._playLock)return b._queue.push({
event:"rate",action:function(){
b.rate.apply(b,d)
}
}),b;
"undefined"===typeof f&&(b._rate=e);
f=b._getSoundIds(f);
for(var p=0;
p<f.length;
p++)if(l=b._soundById(f[p])){
b.playing(f[p])&&(l._rateSeek=b.seek(f[p]),l._playStart=b._webAudio?c.ctx.currentTime:
l._playStart);
l._rate=e;
b._webAudio&&l._node&&l._node.bufferSource?l._node.bufferSource.playbackRate.setValueAtTime(e,c.ctx.currentTime):l._node&&(l._node.playbackRate=e);
var q=b.seek(f[p]),q=1E3*((b._sprite[l._sprite][0]+b._sprite[l._sprite][1])/1E3-q)/Math.abs(l._rate);
if(b._endTimers[f[p]]||!l._paused)b._clearTimer(f[p]),b._endTimers[f[p]]=setTimeout(b._ended.bind(b,l),q);
b._emit("rate",l._id)
}
}else return(l=b._soundById(f))?l._rate:b._rate;
return b
},seek:function(){
var b=this,d=arguments,e,f;

0===d.length?b._sounds.length&&(f=b._sounds[0]._id):1===d.length?0<=b._getSoundIds().indexOf(d[0])?f=parseInt(d[0],10):b._sounds.length&&(f=b._sounds[0]._id,e=parseFloat(d[0])):2===d.length&&(e=parseFloat(d[0]),f=parseInt(d[1],10));
if("undefined"===typeof f)return 0;
if("number"===typeof e&&("loaded"!==b._state||b._playLock))return b._queue.push({
event:"seek",action:function(){
b.seek.apply(b,d)
}
}),b;
var l=b._soundById(f);
if(l)if("number"===typeof e&&0<=e){
var p=b.playing(f);
p&&b.pause(f,!0);
l._seek=
e;
l._ended=!1;
b._clearTimer(f);
!b._webAudio&&l._node&&!isNaN(l._node.duration)&&(l._node.currentTime=e);
var q=function(){
p&&b.play(f,!0);
b._emit("seek",f)
};
if(p&&!b._webAudio){
var y=function(){
b._playLock?setTimeout(y,0):q()
};
setTimeout(y,0)
}else q()
}else return b._webAudio?(e=b.playing(f)?c.ctx.currentTime-l._playStart:0,l._seek+((l._rateSeek?l._rateSeek-l._seek:0)+e*Math.abs(l._rate))):l._node.currentTime;
return b
},playing:function(b){
if("number"===typeof b)return(b=this._soundById(b))?!b._paused:
!1;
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
d++)b[d]._paused||this.stop(b[d]._id),this._webAudio||(this._clearSound(b[d]._node),b[d]._node.removeEventListener("error",b[d]._errorFn,!1),b[d]._node.removeEventListener(c._canPlayEvent,b[d]._loadFn,!1),b[d]._node.removeEventListener("ended",
b[d]._endFn,!1),c._releaseHtml5Audio(b[d]._node)),delete b[d]._node,this._clearTimer(b[d]._id);
d=c._howls.indexOf(this);
0<=d&&c._howls.splice(d,1);
b=!0;
for(d=0;
d<c._howls.length;
d++)if(c._howls[d]._src===this._src||0<=this._src.indexOf(c._howls[d]._src)){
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
var e=this["_on"+
b],f=0;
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
f--)if(!e[f].id||e[f].id===c||"load"===b)setTimeout(function(b){
b.call(this,c,d)
}.bind(this,e[f].fn),
0),e[f].once&&this.off(b,e[f].fn,e[f].id);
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
if("function"!==typeof this._endTimers[b])clearTimeout(this._endTimers[b]);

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
return new e(this)
},_drain:function(){
var b=this._pool,c=0,d=0;
if(!(this._sounds.length<b)){
for(d=0;
d<
this._sounds.length;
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
b._node.bufferSource=c.ctx.createBufferSource();
b._node.bufferSource.buffer=f[this._src];
b._panner?b._node.bufferSource.connect(b._panner):
b._node.bufferSource.connect(b._node);
if(b._node.bufferSource.loop=b._loop)b._node.bufferSource.loopStart=b._start||0,b._node.bufferSource.loopEnd=b._stop||0;
b._node.bufferSource.playbackRate.setValueAtTime(b._rate,c.ctx.currentTime);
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
this._parent=b;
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
},
create:function(){
var b=this._parent,d=c._muted||this._muted||this._parent._muted?0:this._volume;
b._webAudio?(this._node="undefined"===typeof c.ctx.createGain?c.ctx.createGainNode():c.ctx.createGain(),this._node.gain.setValueAtTime(d,c.ctx.currentTime),this._node.paused=!0,this._node.connect(c.masterGain)):c.noAudio||(this._node=c._obtainHtml5Audio(),this._errorFn=this._errorListener.bind(this),this._node.addEventListener("error",this._errorFn,!1),this._loadFn=this._loadListener.bind(this),this._node.addEventListener(c._canPlayEvent,
this._loadFn,!1),this._endFn=this._endListener.bind(this),this._node.addEventListener("ended",this._endFn,!1),this._node.src=b._src,this._node.preload=!0===b._preload?"auto":b._preload,this._node.volume=d*c.volume(),this._node.load());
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
},_endListener:function(){
var b=this._parent;
Infinity===b._duration&&(b._duration=Math.ceil(10*
this._node.duration)/10,Infinity===b._sprite.__default[1]&&(b._sprite.__default[1]=1E3*b._duration),b._ended(this));
this._node.removeEventListener("ended",this._endFn,!1)
}
};
var f={

},l=function(b,d){
var e=function(){
d._emit("loaderror",null,"Decoding audio data failed.")
},l=function(b){
b&&0<d._sounds.length?(f[d._src]=b,p(d,b)):e()
};
"undefined"!==typeof Promise&&1===c.ctx.decodeAudioData.length?c.ctx.decodeAudioData(b).then(l).catch(e):c.ctx.decodeAudioData(b,l,e)
},p=function(b,c){
c&&!b._duration&&
(b._duration=c.duration);
0===Object.keys(b._sprite).length&&(b._sprite={
__default:[0,1E3*b._duration]
});
"loaded"!==b._state&&(b._state="loaded",b._emit("load"),b._loadQueue())
},q=function(){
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
HowlerGlobal.prototype.orientation=function(b,c,d,e,g,m){
if(!this.ctx||!this.ctx.listener)return this;
var n=this._orientation;
c="number"!==
typeof c?n[1]:c;
d="number"!==typeof d?n[2]:d;
e="number"!==typeof e?n[3]:e;
g="number"!==typeof g?n[4]:g;
m="number"!==typeof m?n[5]:m;
if("number"===typeof b)this._orientation=[b,c,d,e,g,m],"undefined"!==typeof this.ctx.listener.forwardX?(this.ctx.listener.forwardX.setTargetAtTime(b,Howler.ctx.currentTime,0.1),this.ctx.listener.forwardY.setTargetAtTime(c,Howler.ctx.currentTime,0.1),this.ctx.listener.forwardZ.setTargetAtTime(d,Howler.ctx.currentTime,0.1),this.ctx.listener.upX.setTargetAtTime(e,Howler.ctx.currentTime,
0.1),this.ctx.listener.upY.setTargetAtTime(g,Howler.ctx.currentTime,0.1),this.ctx.listener.upZ.setTargetAtTime(m,Howler.ctx.currentTime,0.1)):this.ctx.listener.setOrientation(b,c,d,e,g,m);
else return n;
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
var q="undefined"===typeof Howler.ctx.createStereoPanner?"spatial":"stereo";
if("undefined"===typeof c)if("number"===typeof b)d._stereo=b,d._pos=[b,0,0];
else return d._stereo;
for(var g=d._getSoundIds(c),m=0;
m<g.length;
m++){
var n=d._soundById(g[m]);

if(n)if("number"===typeof b)n._stereo=b,n._pos=[b,0,0],n._node&&(n._pannerAttr.panningModel="equalpower",(!n._panner||!n._panner.pan)&&e(n,q),"spatial"===q?"undefined"!==typeof n._panner.positionX?(n._panner.positionX.setValueAtTime(b,Howler.ctx.currentTime),n._panner.positionY.setValueAtTime(0,Howler.ctx.currentTime),n._panner.positionZ.setValueAtTime(0,Howler.ctx.currentTime)):n._panner.setPosition(b,0,0):n._panner.pan.setValueAtTime(b,Howler.ctx.currentTime)),d._emit("stereo",n._id);
else return n._stereo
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
for(var m=g._getSoundIds(q),n=0;
n<m.length;
n++){
var r=g._soundById(m[n]);
if(r)if("number"===typeof b)r._pos=[b,c,d],r._node&&((!r._panner||r._panner.pan)&&e(r,"spatial"),"undefined"!==typeof r._panner.positionX?
(r._panner.positionX.setValueAtTime(b,Howler.ctx.currentTime),r._panner.positionY.setValueAtTime(c,Howler.ctx.currentTime),r._panner.positionZ.setValueAtTime(d,Howler.ctx.currentTime)):r._panner.setPosition(b,c,d)),g._emit("pos",r._id);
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
d=
"number"!==typeof d?g._orientation[2]:d;
if("undefined"===typeof q)if("number"===typeof b)g._orientation=[b,c,d];
else return g._orientation;
for(var m=g._getSoundIds(q),n=0;
n<m.length;
n++){
var r=g._soundById(m[n]);
if(r)if("number"===typeof b)r._orientation=[b,c,d],r._node&&(r._panner||(r._pos||(r._pos=g._pos||[0,0,-0.5]),e(r,"spatial")),"undefined"!==typeof r._panner.orientationX?(r._panner.orientationX.setValueAtTime(b,Howler.ctx.currentTime),r._panner.orientationY.setValueAtTime(c,Howler.ctx.currentTime),
r._panner.orientationZ.setValueAtTime(d,Howler.ctx.currentTime)):r._panner.setOrientation(b,c,d)),g._emit("orientation",r._id);
else return r._orientation
}return g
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
for(var q=0;
q<d.length;
q++)if(b=this._soundById(d[q])){
var g=b._pannerAttr,g={
coneInnerAngle:"undefined"!==typeof c.coneInnerAngle?c.coneInnerAngle:g.coneInnerAngle,coneOuterAngle:"undefined"!==typeof c.coneOuterAngle?c.coneOuterAngle:g.coneOuterAngle,coneOuterGain:"undefined"!==typeof c.coneOuterGain?c.coneOuterGain:g.coneOuterGain,distanceModel:"undefined"!==typeof c.distanceModel?c.distanceModel:
g.distanceModel,maxDistance:"undefined"!==typeof c.maxDistance?c.maxDistance:g.maxDistance,refDistance:"undefined"!==typeof c.refDistance?c.refDistance:g.refDistance,rolloffFactor:"undefined"!==typeof c.rolloffFactor?c.rolloffFactor:g.rolloffFactor,panningModel:"undefined"!==typeof c.panningModel?c.panningModel:g.panningModel
},m=b._panner;
m?(m.coneInnerAngle=g.coneInnerAngle,m.coneOuterAngle=g.coneOuterAngle,m.coneOuterGain=g.coneOuterGain,m.distanceModel=g.distanceModel,m.maxDistance=g.maxDistance,
m.refDistance=g.refDistance,m.rolloffFactor=g.rolloffFactor,m.panningModel=g.panningModel):(b._pos||(b._pos=this._pos||[0,0,-0.5]),e(b,"spatial"))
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
q(b,this)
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
}catch(g){
return void l(c.promise,g)
}f(c.promise,e)
}else(1===b._state?f:l)(c.promise,b._value)
})):b._deferreds.push(c)
}function f(b,c){
try{
if(c===b)throw new TypeError("A promise cannot be resolved with itself.");
if(c&&("object"==typeof c||
"function"==typeof c)){
var e=c.then;
if(c instanceof d)return b._state=3,b._value=c,void p(b);
if("function"==typeof e)return void q(function(){
e.apply(c,arguments)
},b)
}b._state=1;
b._value=c;
p(b)
}catch(g){
l(b,g)
}
}function l(b,c){
b._state=2;
b._value=c;
p(b)
}function p(b){
2===b._state&&0===b._deferreds.length&&d._immediateFn(function(){
b._handled||d._unhandledRejectionFn(b._value)
});
for(var c=0,g=b._deferreds.length;
g>c;
c++)e(b,b._deferreds[c]);
b._deferreds=null
}function q(b,c){
var d=!1;
try{
b(function(b){
d||
(d=!0,f(c,b))
},function(b){
d||(d=!0,l(c,b))
})
}catch(e){
d||(d=!0,l(c,e))
}
}var g=setTimeout;
d.prototype["catch"]=function(b){
return this.then(null,b)
};
d.prototype.then=function(b,d){
var g=new this.constructor(c);
return e(this,new function(b,c,d){
this.onFulfilled="function"==typeof b?b:null;
this.onRejected="function"==typeof c?c:null;
this.promise=d
}(b,d,g)),g
};
d.prototype["finally"]=b;
d.all=function(b){
return new d(function(c,d){
function e(b,l){
try{
if(l&&("object"==typeof l||"function"==typeof l)){
var m=
l.then;
if("function"==typeof m)return void m.call(l,function(c){
e(b,c)
},d)
}g[b]=l;
0==--f&&c(g)
}catch(n){
d(n)
}
}if(!b||"undefined"==typeof b.length)throw new TypeError("Promise.all accepts an array");
var g=Array.prototype.slice.call(b);
if(0===g.length)return c([]);
for(var f=g.length,l=0;
g.length>l;
l++)e(l,g[l])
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
for(var e=0,g=b.length;
g>e;
e++)b[e].then(c,d)
})
};
d._immediateFn="function"==typeof setImmediate&&function(b){
setImmediate(b)
}||function(b){
g(b,0)
};
d._unhandledRejectionFn=function(b){
void 0!==console&&console&&console.warn("Possible Unhandled Promise Rejection:",b)
};
var m=function(){
if("undefined"!=typeof self)return self;
if("undefined"!=typeof window)return window;
if("undefined"!=typeof global)return global;
throw Error("unable to locate global object");

}();
"Promise"in m?m.Promise.prototype["finally"]||
(m.Promise.prototype["finally"]=b):m.Promise=d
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
function g(){
var b=f;
e(b)&&b.a.parentNode&&d(b.g)
}var f=c;
b(c.b,g);
b(c.c,g);
e(c)
}function l(b,c){
var d=c||{

};
this.family=b;
this.style=d.style||"normal";
this.weight=d.weight||"normal";
this.stretch=d.stretch||"normal"
}function p(){
null===s&&(s=!!document.fonts);
return s
}function q(){
if(null===r){
var b=document.createElement("div");

try{
b.style.font="condensed 100px sans-serif"
}catch(c){

}r=""!==b.style.font
}return r
}function g(b,c){
return[b.style,b.weight,q()?b.stretch:"","100px",c].join(" ")
}var m=null,n=null,r=null,s=null;
l.prototype.load=function(b,e){
var l=this,r=b||"BESbswy",q=0,s=e||3E3,T=(new Date).getTime();
return new Promise(function(b,e){
var t;
if(t=p())null===n&&(p()&&/Apple/.test(window.navigator.vendor)?(t=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/.exec(window.navigator.userAgent),n=!!t&&603>parseInt(t[1],
10)):n=!1),t=!n;
if(t){
t=new Promise(function(b,c){
function d(){
(new Date).getTime()-T>=s?c(Error(""+s+"ms timeout exceeded")):document.fonts.load(g(l,'"'+l.family+'"'),r).then(function(c){
1<=c.length?b():setTimeout(d,25)
},c)
}d()
});
var u=new Promise(function(b,c){
q=setTimeout(function(){
c(Error(""+s+"ms timeout exceeded"))
},s)
});
Promise.race([u,t]).then(function(){
clearTimeout(q);
b(l)
},e)
}else{
var U=function(){
function n(){
var c;
if(c=-1!=W&&-1!=X||-1!=W&&-1!=Y||-1!=X&&-1!=Y)(c=W!=X&&W!=Y&&X!=Y)||(null===
m&&(c=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/.exec(window.navigator.userAgent),m=!!c&&(536>parseInt(c[1],10)||536===parseInt(c[1],10)&&11>=parseInt(c[2],10))),c=m&&(W==U&&X==U&&Y==U||W==O&&X==O&&Y==O||W==pa&&X==pa&&Y==pa)),c=!c;
c&&(S.parentNode&&S.parentNode.removeChild(S),clearTimeout(q),b(l))
}function p(){
if((new Date).getTime()-T>=s)S.parentNode&&S.parentNode.removeChild(S),e(Error(""+s+"ms timeout exceeded"));
else{
var b=document.hidden;
if(!0===b||void 0===b)W=t.a.offsetWidth,X=u.a.offsetWidth,Y=
H.a.offsetWidth,n();
q=setTimeout(p,50)
}
}var t=new c(r),u=new c(r),H=new c(r),W=-1,X=-1,Y=-1,U=-1,O=-1,pa=-1,S=document.createElement("div");
S.dir="ltr";
d(t,g(l,"sans-serif"));
d(u,g(l,"serif"));
d(H,g(l,"monospace"));
S.appendChild(t.a);
S.appendChild(u.a);
S.appendChild(H.a);
document.body.appendChild(S);
U=t.a.offsetWidth;
O=u.a.offsetWidth;
pa=H.a.offsetWidth;
p();
f(t,function(b){
W=b;
n()
});
d(t,g(l,'"'+l.family+'",sans-serif'));
f(u,function(b){
X=b;
n()
});
d(u,g(l,'"'+l.family+'",serif'));
f(H,function(b){
Y=
b;
n()
});
d(H,g(l,'"'+l.family+'",monospace'))
};
document.body?U():document.addEventListener?document.addEventListener("DOMContentLoaded",function oa(){
document.removeEventListener("DOMContentLoaded",oa);
U()
}):document.attachEvent("onreadystatechange",function Wa(){
if("interactive"==document.readyState||"complete"==document.readyState)document.detachEvent("onreadystatechange",Wa),U()
})
}
})
};
"object"===typeof module?module.exports=l:(window.FontFaceObserver=l,window.FontFaceObserver.prototype.load=l.prototype.load)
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
if(b instanceof Array)for(var c=[],d=0,e=b.length;
d<e;
d++)c[d]=ig.copy(b[d]);
else for(d in c={

},b)c[d]=ig.copy(b[d]);
return c
},merge:function(b,c){
for(var d in c){
var e=c[d];
if("object"!=
typeof e||e instanceof HTMLElement||e instanceof ig.Class)b[d]=e;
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
b[c]="undefined"!==typeof b.imageSmoothingEnabled?b["ms"+e]=b["moz"+e]=b["o"+e]=d:b["ms"+e]=b["moz"+e]=b["webkit"+
e]=b["o"+e]=d
},getVendorAttribute:function(b,c){
var d=c.charAt(0).toUpperCase()+c.substr(1);
return"undefined"!==typeof b.imageSmoothingEnabled?b[c]||b["ms"+d]||b["moz"+d]||b["o"+d]:b[c]||b["ms"+d]||b["moz"+d]||b["webkit"+d]||b["o"+d]
},normalizeVendorAttribute:function(b,c){
var d=ig.getVendorAttribute(b,c);
!b[c]&&d&&(b[c]=d)
},getImagePixels:function(b,c,d,e,f){
var l=ig.$new("canvas");
l.width=b.width;
l.height=b.height;
var p=l.getContext("2d");
ig.System.SCALE.CRISP(l,p);
var q=ig.getVendorAttribute(p,
"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(p,"getImageDataHD");
var A=b.width/q,C=b.height/q;
l.width=Math.ceil(A);
l.height=Math.ceil(C);
p.drawImage(b,0,0,A,C);
return 1===q?p.getImageData(c,d,e,f):p.getImageDataHD(c,d,e,f)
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
var d=ig.prefix+ig.lib+b.replace(/\./g,"/")+".js"+
ig.nocache,e=ig.$new("script");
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
for(var b=!1,c=0;
c<ig._loadQueue.length;
c++){
for(var d=ig._loadQueue[c],e=!0,f=0;
f<d.requires.length;
f++){
var l=d.requires[f];
ig.modules[l]?ig.modules[l].loaded||(e=!1):(e=!1,ig._loadScript(l,d.name))
}e&&d.body&&(ig._loadQueue.splice(c,1),
d.loaded=!0,d.body(),b=!0,c--)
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
b.push(ig._loadQueue[c].name+" (requires: "+e.join(", ")+")")
}throw"Unresolved (circular?) dependencies. Most likely there's a name/path mismatch for one of the listed modules:\n"+b.join("\n");

}
},_DOMReady:function(){
if(!ig.modules["dom.ready"].loaded){
if(!document.body)return setTimeout(ig._DOMReady,
13);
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
ig.ua.is_uiwebview=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i.test(navigator.userAgent);
ig.ua.is_safari_or_uiwebview=/(iPhone|iPod|iPad).*AppleWebKit/i.test(navigator.userAgent);
ig.ua.iOS=ig.ua.iPhone||ig.ua.iPad;
ig.ua.iOS6_tag=/OS 6_/i.test(navigator.userAgent);
ig.ua.iOS6=(ig.ua.iPhone||ig.ua.iPad)&&ig.ua.iOS6_tag;
ig.ua.iOSgt5=ig.ua.iOS&&5<parseInt(navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/)[1]);
ig.ua.HTCONE=/HTC_One/i.test(navigator.userAgent);

ig.ua.winPhone=/Windows Phone/i.test(navigator.userAgent);
ig.ua.Kindle=/Silk/i.test(navigator.userAgent);
ig.ua.touchDevice="ontouchstart"in b||b.navigator.msMaxTouchPoints;
ig.ua.mobile=ig.ua.iOS||ig.ua.android||ig.ua.iOS6||ig.ua.winPhone||ig.ua.Kindle||/mobile/i.test(navigator.userAgent)
},_initDOMReady:function(){
ig.modules["dom.ready"]?ig._execModules():(ig._boot(),ig.modules["dom.ready"]={
requires:[],loaded:!1,body:null
},ig._waitForOnload++,"complete"===document.readyState?ig._DOMReady():(document.addEventListener("DOMContentLoaded",
ig._DOMReady,!1),b.addEventListener("load",ig._DOMReady,!1)))
}
};
for(var c=["ms","moz","webkit","o"],d=0;
d<c.length&&!b.requestAnimationFrame;
d++)b.requestAnimationFrame=b[c[d]+"RequestAnimationFrame"];
if(b.requestAnimationFrame){
var e=1,f={

};
b.ig.setAnimation=function(c,d){
var l=e++;
f[l]=!0;
var r=function(){
f[l]&&(b.requestAnimationFrame(r,d),c())
};
b.requestAnimationFrame(r,d);
return l
};
b.ig.clearAnimation=function(b){
delete f[b]
}
}else b.ig.setAnimation=function(c){
return b.setInterval(c,1E3/60)
},
b.ig.clearAnimation=function(c){
b.clearInterval(c)
};
var l=!1,p=/xyz/.test(function(){
xyz
})?/\bparent\b/:/.*/;
b.ig.Class=function(){

};
var q=function(b){
var c=this.prototype,d={

},e;
for(e in b)"function"==typeof b[e]&&"function"==typeof c[e]&&p.test(b[e])?(d[e]=c[e],c[e]=function(b,c){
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
if(!l){
if(this.staticInstantiate){
var b=this.staticInstantiate.apply(this,
arguments);
if(b)return b
}for(var c in this)"object"==typeof this[c]&&(this[c]=ig.copy(this[c]));
this.init&&this.init.apply(this,arguments)
}return this
}var e=this.prototype;
l=!0;
var f=new this;
l=!1;
for(var s in c)f[s]="function"==typeof c[s]&&"function"==typeof e[s]&&p.test(c[s])?function(b,c){
return function(){
var d=this.parent;
this.parent=e[b];
var f=c.apply(this,arguments);
this.parent=d;
return f
}
}(s,c[s]):c[s];
d.prototype=f;
d.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=q;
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
var c=this.width*b,d=this.height*b,e=ig.$new("canvas");

e.width=this.width;
e.height=this.height;
e=e.getContext("2d");
e.drawImage(this.data,0,0,this.width,this.height,0,0,this.width,this.height);
var e=e.getImageData(0,0,this.width,this.height),f=ig.$new("canvas");
f.width=c;
f.height=d;
for(var l=f.getContext("2d"),p=l.getImageData(0,0,c,d),q=0;
q<d;
q++)for(var g=0;
g<c;
g++){
var m=4*(Math.floor(q/b)*this.width+Math.floor(g/b)),n=4*(q*c+g);
p.data[n]=e.data[m];
p.data[n+1]=e.data[m+1];
p.data[n+2]=e.data[m+2];
p.data[n+3]=e.data[m+3]
}l.putImageData(p,0,0);
this.data=
f
},draw:function(b,c,d,e,f,l){
if(this.loaded){
var p=ig.system.scale;
f=(f?f:this.width)*p;
l=(l?l:this.height)*p;
ig.system.context.drawImage(this.data,d?d*p:0,e?e*p:0,f,l,ig.system.getDrawPos(b),ig.system.getDrawPos(c),f,l);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,e,f,l,p){
f=f?f:e;
if(this.loaded&&!(e>this.width||f>this.height)){
var q=ig.system.scale,g=Math.floor(e*q),m=Math.floor(f*q),n=l?-1:1,r=p?-1:1;
if(l||p)ig.system.context.save(),ig.system.context.scale(n,r);
ig.system.context.drawImage(this.data,
Math.floor(d*e)%this.width*q,Math.floor(d*e/this.width)*f*q,g,m,ig.system.getDrawPos(b)*n-(l?g:0),ig.system.getDrawPos(c)*r-(p?m:0),g,m);
(l||p)&&ig.system.context.restore();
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
200<=c.data[l]?e++:20>=c.data[l]&&e&&(this.widthMap.push(e),this.indices.push(f-e),d++,e=0)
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
var e=ig.prefix+b.replace(/[^\.]+$/,this.format.ext)+ig.nocache;
if(this.clips[b]){
if(c&&this.clips[b].length<ig.Sound.channels)for(c=this.clips[b].length;
c<ig.Sound.channels;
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
d(b,!0,c)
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
fps:30,width:320,height:240,realWidth:320,realHeight:240,scale:1,tick:0,animationId:0,newGameClass:null,running:!1,delegate:null,clock:null,canvas:null,context:null,init:function(b,c,d,e,f){
this.fps=c;
this.clock=new ig.Timer;
this.canvas=ig.$(b);
this.resize(d,e,f);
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
this.isUsingMouse||
(this.isUsingMouse=!0,ig.system.canvas.addEventListener("wheel",this.mousewheel.bind(this),!1),ig.system.canvas.addEventListener("contextmenu",this.contextmenu.bind(this),!1),ig.system.canvas.addEventListener("mousedown",this.keydown.bind(this),!1),ig.system.canvas.addEventListener("mouseup",this.keyup.bind(this),!1),ig.system.canvas.addEventListener("mousemove",this.mousemove.bind(this),!1),ig.ua.touchDevice&&(ig.system.canvas.addEventListener("touchstart",this.keydown.bind(this),!1),ig.system.canvas.addEventListener("touchend",
this.keyup.bind(this),!1),ig.system.canvas.addEventListener("touchcancel",this.keyup.bind(this),!1),ig.system.canvas.addEventListener("touchmove",this.mousemove.bind(this),!1),ig.system.canvas.addEventListener("MSPointerDown",this.keydown.bind(this),!1),ig.system.canvas.addEventListener("MSPointerUp",this.keyup.bind(this),!1),ig.system.canvas.addEventListener("MSPointerMove",this.mousemove.bind(this),!1),ig.system.canvas.style.msTouchAction="none"))
},initKeyboard:function(){
this.isUsingKeyboard||
(this.isUsingKeyboard=!0,window.addEventListener("keydown",this.keydown.bind(this),!1),window.addEventListener("keyup",this.keyup.bind(this),!1))
},initAccelerometer:function(){
this.isUsingAccelerometer||(this.isUsingAccelerometer=!0,window.addEventListener("devicemotion",this.devicemotion.bind(this),!1))
},mousewheel:function(b){
var c=this.bindings[0>b.deltaY?ig.KEY.MWHEEL_UP:ig.KEY.MWHEEL_DOWN];
c&&(this.actions[c]=!0,this.presses[c]=!0,this.delayedKeyup[c]=!0,b.stopPropagation(),b.preventDefault())
},
mousemove:function(b){
var c=ig.system.scale*((ig.system.canvas.offsetWidth||ig.system.realWidth)/ig.system.realWidth),d={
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
if(!("INPUT"==c||"TEXTAREA"==c))if(c="keydown"==
b.type?b.keyCode:2==b.button?ig.KEY.MOUSE2:ig.KEY.MOUSE1,0>c&&!ig.ua.mobile&&window.focus(),("touchstart"==b.type||"mousedown"==b.type)&&this.mousemove(b),c=this.bindings[c])this.actions[c]=!0,this.locks[c]||(this.presses[c]=!0,this.locks[c]=!0),b.preventDefault()
},keyup:function(b){
var c=b.target.tagName;
if(!("INPUT"==c||"TEXTAREA"==c))if(c=this.bindings["keyup"==b.type?b.keyCode:2==b.button?ig.KEY.MOUSE2:ig.KEY.MOUSE1])this.delayedKeyup[c]=!0,b.preventDefault()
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
},addAnim:function(b,c,d,e){
if(!this.animSheet)throw"No animSheet to add the animation "+b+" to.";
c=new ig.Animation(this.animSheet,c,d,e);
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
},getNewVelocity:function(b,c,d,e){
return c?(b+c*ig.system.tick).limit(-e,e):d?(c=d*ig.system.tick,0<b-c?b-c:0>b+c?b+c:0):b.limit(-e,e)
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
var e=
b.pos.x+b.size.x-c.pos.x;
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
}else ig.game.gravity&&(c.standing||0<b.vel.y)?(d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,0,-(b.pos.y+b.size.y-c.pos.y),b.size.x,b.size.y),b.pos.y=d.pos.y,0<b.bounciness&&b.vel.y>b.minBounceVelocity?b.vel.y*=-b.bounciness:(b.standing=!0,b.vel.y=0)):(d=
(b.vel.y-c.vel.y)/2,b.vel.y=-d,c.vel.y=d,f=c.vel.x*ig.system.tick,d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,f,-e/2,b.size.x,b.size.y),b.pos.y=d.pos.y,b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,0,e/2,c.size.x,c.size.y),c.pos.y=b.pos.y)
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
var d=Math.floor(b/this.tilesize),e=Math.floor(c/this.tilesize);
return 0<=d&&d<this.width&&0<=e&&e<this.height?this.data[e][d]:0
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
},m=Math.ceil(Math.max(Math.abs(f),Math.abs(l))/this.tilesize);
if(1<m)for(var n=f/m,r=l/m,s=0;
s<m&&(n||r)&&!(this._traceStep(g,
b,c,n,r,p,q,f,l,s),b=g.pos.x,c=g.pos.y,g.collision.x&&(f=n=0),g.collision.y&&(l=r=0),g.collision.slope);
s++);
else this._traceStep(g,b,c,f,l,p,q,f,l,0);
return g
},_traceStep:function(b,c,f,l,p,q,g,m,n,r){
b.pos.x+=l;
b.pos.y+=p;
var s=0;
if(l){
var t=0<l?q:0,u=0>l?this.tilesize:0,s=Math.max(Math.floor(f/this.tilesize),0),y=Math.min(Math.ceil((f+g)/this.tilesize),this.height);
l=Math.floor((b.pos.x+t)/this.tilesize);
var A=Math.floor((c+t)/this.tilesize);
if(0<r||l==A||0>A||A>=this.width)A=-1;
if(0<=l&&l<this.width)for(var C=
s;
C<y&&!(-1!=A&&(s=this.data[C][A],1<s&&s<=this.lastSlope&&this._checkTileDef(b,s,c,f,m,n,q,g,A,C)));
C++)if(s=this.data[C][l],1==s||s>this.lastSlope||1<s&&this._checkTileDef(b,s,c,f,m,n,q,g,l,C)){
if(1<s&&s<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=s;
c=b.pos.x=l*this.tilesize-t+u;
m=0;
break
}
}if(p){
t=0<p?g:0;
p=0>p?this.tilesize:0;
s=Math.max(Math.floor(b.pos.x/this.tilesize),0);
u=Math.min(Math.ceil((b.pos.x+q)/this.tilesize),this.width);
C=Math.floor((b.pos.y+t)/this.tilesize);

y=Math.floor((f+t)/this.tilesize);
if(0<r||C==y||0>y||y>=this.height)y=-1;
if(0<=C&&C<this.height)for(l=s;
l<u&&!(-1!=y&&(s=this.data[y][l],1<s&&s<=this.lastSlope&&this._checkTileDef(b,s,c,f,m,n,q,g,l,y)));
l++)if(s=this.data[C][l],1==s||s>this.lastSlope||1<s&&this._checkTileDef(b,s,c,f,m,n,q,g,l,C)){
if(1<s&&s<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=s;
b.pos.y=C*this.tilesize-t+p;
break
}
}
},_checkTileDef:function(b,c,f,l,p,q,g,m,n,r){
var s=this.tiledef[c];
if(!s)return!1;
c=(s[2]-
s[0])*this.tilesize;
var t=(s[3]-s[1])*this.tilesize,u=s[4];
g=f+p+(0>t?g:0)-(n+s[0])*this.tilesize;
m=l+q+(0<c?m:0)-(r+s[1])*this.tilesize;
if(0<c*m-t*g){
if(0>p*-t+q*c)return u;
n=Math.sqrt(c*c+t*t);
r=t/n;
n=-c/n;
var y=g*r+m*n,s=r*y,y=n*y;
if(s*s+y*y>=p*p+q*q)return u||0.5>c*(m-q)-t*(g-p);
b.pos.x=f+p-s;
b.pos.y=l+q-y;
b.collision.slope={
x:c,y:t,nx:r,ny:n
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
var b=this.width*this.tilesize*ig.system.scale,c=this.height*this.tilesize*ig.system.scale,d=Math.ceil(b/this.chunkSize),e=Math.ceil(c/this.chunkSize);
this.preRenderedChunks=[];
for(var f=0;
f<e;
f++){
this.preRenderedChunks[f]=[];
for(var l=0;
l<d;
l++)this.preRenderedChunks[f][l]=this.preRenderChunk(l,f,l==d-1?b-l*this.chunkSize:this.chunkSize,f==e-1?c-f*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,
c,d,e){
var f=d/this.tilesize/ig.system.scale+1,l=e/this.tilesize/ig.system.scale+1,p=b*this.chunkSize/ig.system.scale%this.tilesize,q=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var g=ig.$new("canvas");
g.width=d;
g.height=e;
d=ig.system.context;
ig.system.context=g.getContext("2d");
for(e=0;
e<f;
e++)for(var m=0;
m<l;
m++)if(e+b<this.width&&m+c<this.height){
var n=this.data[m+c][e+b];

n&&this.tiles.drawTile(e*this.tilesize-p,m*this.tilesize-q,n-1,this.tilesize)
}ig.system.context=d;
return g
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
this.repeat&&(b%=this.width*this.tilesize*ig.system.scale,c%=this.height*this.tilesize*ig.system.scale);
var d=Math.max(Math.floor(b/
this.chunkSize),0),e=Math.max(Math.floor(c/this.chunkSize),0),f=Math.ceil((b+ig.system.realWidth)/this.chunkSize),l=Math.ceil((c+ig.system.realHeight)/this.chunkSize),p=this.preRenderedChunks[0].length,q=this.preRenderedChunks.length;
this.repeat||(f=Math.min(f,p),l=Math.min(l,q));
for(var g=0;
e<l;
e++){
for(var m=0,n=d;
n<f;
n++){
var r=this.preRenderedChunks[e%q][n%p],s=-b+n*this.chunkSize-m,t=-c+e*this.chunkSize-g;
ig.system.context.drawImage(r,s,t);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle=
"#f0f",ig.system.context.strokeRect(s,t,this.chunkSize,this.chunkSize));
this.repeat&&r.width<this.chunkSize&&s+r.width<ig.system.realWidth&&(m=this.chunkSize-r.width,f++)
}this.repeat&&r.height<this.chunkSize&&t+r.height<ig.system.realHeight&&(g=this.chunkSize-r.height,l++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),e=(this.scroll.y/this.tilesize).toInt(),f=this.scroll.x%this.tilesize,l=this.scroll.y%this.tilesize,p=-f-this.tilesize,f=ig.system.width+this.tilesize-
f,q=ig.system.height+this.tilesize-l,g=-1,l=-l-this.tilesize;
l<q;
g++,l+=this.tilesize){
var m=g+e;
if(m>=this.height||0>m){
if(!this.repeat)continue;
m=0<m?m%this.height:(m+1)%this.height+this.height-1
}for(var n=-1,r=p;
r<f;
n++,r+=this.tilesize){
b=n+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=0<b?b%this.width:(b+1)%this.width+this.width-1
}if(b=this.data[m][b])(c=this.anims[b-1])?c.draw(r,l):this.tiles.drawTile(r,l,b-1,this.tilesize)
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
var e=new ig.BackgroundMap(d.tilesize,d.data,d.tilesetName);
e.anims=this.backgroundAnims[d.tilesetName]||{

};
e.repeat=d.repeat;
e.distance=d.distance;
e.foreground=!!d.foreground;
e.preRender=!!d.preRender;
e.name=
d.name;
this.backgroundMaps.push(e)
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
var e=new ig.BackgroundMap(d.tilesize,d.data,d.tilesetName);

e.anims=this.backgroundAnims[d.tilesetName]||{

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
},
getEntitiesByType:function(b){
b="string"===typeof b?ig.global[b]:b;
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
if(!(d.type==ig.Entity.TYPE.NONE&&d.checkAgainst==ig.Entity.TYPE.NONE&&d.collides==ig.Entity.COLLIDES.NEVER))for(var e=
{

},f=Math.floor(d.pos.y/this.cellSize),l=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,p=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,q=Math.floor(d.pos.x/this.cellSize);
q<l;
q++)for(var g=f;
g<p;
g++)if(b[q])if(b[q][g]){
for(var m=b[q][g],n=0;
n<m.length;
n++)d.touches(m[n])&&!e[m[n].id]&&(e[m[n].id]=!0,ig.Entity.checkPair(d,m[n]));
m.push(d)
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

ig.module("plugins.patches.fps-limit-patch").requires("impact.system","impact.impact").defines(function(){
ig.System.inject({
fps:60
});
ig.system&&(ig.system.fps=60);
ig.normalizeVendorAttribute(window,"requestAnimationFrame");
if(window.requestAnimationFrame){
var b=1,c={

};
window.ig.setAnimation=function(d,e){
var f=b++;
c[f]=!0;
var l=1E3/60,p=60,q=0,g=0,m=0,n=0,r=function(){
c[f]&&(timestamp=Date.now(),g=q,q=timestamp,n=q-g,p=0.8*p+0.2*(1E3/n),60<p&&63<=p?(m=Math.min(Math.max(2*l+g-timestamp,0),l),setTimeout(function(){
window.requestAnimationFrame(r,
e)
},m),d(timestamp)):(window.requestAnimationFrame(r,e),d()))
};
window.requestAnimationFrame(r,e);
return f
};
window.ig.clearAnimation=function(b){
delete c[b]
}
}else window.ig.setAnimation=function(b){
return window.setInterval(b,1E3/60)
},window.ig.clearAnimation=function(b){
window.clearInterval(b)
}
});
ig.baked=!0;

ig.module("plugins.patches.timer-patch").requires("impact.timer").defines(function(){
ig.Timer.step=function(){
var b=Date.now(),c=(b-ig.Timer._last)/1E3;
0>c&&(c=0);
ig.Timer.time+=Math.min(c,ig.Timer.maxStep)*ig.Timer.timeScale;
ig.Timer._last=b
}
});
ig.baked=!0;

ig.module("plugins.patches.user-agent-patch").requires("impact.impact").defines(function(){
ig.ua.is_uiwebview=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i.test(navigator.userAgent);
ig.ua.is_safari_or_uiwebview=/(iPhone|iPod|iPad).*AppleWebKit/i.test(navigator.userAgent);
ig.ua.iOS6_tag=/OS 6_/i.test(navigator.userAgent);
ig.ua.iOS6=(ig.ua.iPhone||ig.ua.iPad)&&ig.ua.iOS6_tag;
ig.ua.iOSgt5=ig.ua.iOS&&5<parseInt(navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/)[1]);
ig.ua.HTCONE=/HTC_One/i.test(navigator.userAgent);

ig.ua.Kindle=/Silk/i.test(navigator.userAgent);
ig.ua.touchDevice="ontouchstart"in window||window.navigator.msMaxTouchPoints||window.navigator.maxTouchPoints;
ig.ua.is_mac="MacIntel"===navigator.platform;
ig.ua.iOS=ig.ua.touchDevice&&ig.ua.is_mac||ig.ua.iOS;
ig.ua.mobile=ig.ua.iOS||ig.ua.android||ig.ua.iOS6||ig.ua.winPhone||ig.ua.Kindle||/mobile/i.test(navigator.userAgent)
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
c.oImageSmoothingEnabled=!0;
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
initMouse:function(){
this.parent();
ig.system.canvas.addEventListener("mouseleave",this.mouseleave.bind(this),!1)
},mousemove:function(b){
this.parent(b);
try{
ig.soundHandler.unlockWebAudio()
}catch(c){

}
},mouseleave:function(){
this.clearState("click")
},keyup:function(b){
this.parent(b);
if(ig.visibilityHandler)ig.visibilityHandler.onChange("focus");
try{
ig.soundHandler.unlockWebAudio()
}catch(c){

}
},clearState:function(b){
this.actions[b]=
!1
},clearAllState:function(){
for(var b in this.actions)this.clearState(b)
}
})
});
ig.baked=!0;

ig.module("plugins.font.font-info").requires("impact.impact").defines(function(){
ig.FontInfo=ig.Class.extend({
fonts:[],init:function(){
this.registerCssFont()
},registerCssFont:function(){
var b=[{
ext:"woff",format:"woff"
},{
ext:"ttf",format:"truetype"
}];
this.fonts=[];
for(var c in fonts){
var d={

};
d.name=fonts[c];
d.source="media/fonts/"+fonts[c];
this.fonts.push(d)
}if(0<this.fonts.length){
c=document.createElement("style");
c.type="text/css";
for(var d="",e=0;
e<this.fonts.length;
e++){
for(var f=this.fonts[e],
d=d+("@font-face {
font-family: '"+f.name+"';
src:"),l=0;
l<b.length;
l++){
var p=b[l],p="url('"+f.source+"."+p.ext+"') format('"+p.format+"')";
l<b.length-1&&(p+=",");
d+=p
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
version:"1.1.1",JQUERYAVAILABLE:!1,init:function(){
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
},removeChild:function(b,c){
this.JQUERYAVAILABLE?b.remove(c):b.removeChild(c)
},removeFromBody:function(b){
this.JQUERYAVAILABLE?$(b).remove():document.body.removeChild(b)
},text:function(b,c){
this.JQUERYAVAILABLE?b.text(c):b.innerText=c
},val:function(b,
c){
this.JQUERYAVAILABLE?b.val(c):b.value=c
},getVal:function(b){
return this.JQUERYAVAILABLE?b.val():b.value
},getAttr:function(b,c){
return this.JQUERYAVAILABLE?b.attr(c):b.getAttribute(c)
},getText:function(b){
return this.JQUERYAVAILABLE?b.text():b.innerText
},html:function(b,c){
this.JQUERYAVAILABLE?b.html(c):b.innerHTML=c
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
},resizeOffsetLeft:function(b,c,d,e){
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
var l=b.style.visibility;
c="width:"+c.toFixed(2)+
"px;
 height:"+d.toFixed(2)+"px;
 left: "+e.toFixed(2)+"px;
 top: "+f.toFixed(2)+"px;
";
this.attr(b,"style",c);
b.style.visibility=l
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
this.JQUERYAVAILABLE?
b.attr(c,d):b.setAttribute(c,d)
},show:function(b){
b&&"undefined"!==typeof b&&(this.JQUERYAVAILABLE?(b.show(),b.css("visibility","visible")):b&&(b.style?b.style.visibility="visible":b[0]&&(b[0].style.visibility="visible")))
},hide:function(b){
b&&"undefined"!==typeof b&&(this.JQUERYAVAILABLE?(b.hide(),b.css("visibility","hidden")):b&&(b.style?b.style.visibility="hidden":b[0]&&(b[0].style.visibility="hidden")))
},getQueryVariable:function(b){
for(var c=window.location.search.substring(1).split("&"),d=0;
d<
c.length;
d++){
var e=c[d].match(/([^=]+?)=(.+)/);
if(e&&decodeURIComponent(e[1])==b)return decodeURIComponent(e[2])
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
var b=
this.getQueryVariable("force-rotate");
if(b)switch(b){
case "portrait":console.log("force rotate to portrait");
window.orientation=0;
break;
case "landscape":console.log("force rotate to horizontal");
window.orientation=90;
break;
default:alert("wrong command/type in param force-rotate. Defaulting value to portrait"),window.orientation=0
}
},setZIndex:function(b,c){
this.JQUERYAVAILABLE?b.css("zIndex",c):b&&(b.style?b.style.zIndex=c:b[0]&&(b[0].style.zIndex=c))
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
actualSize:new Vector2(window.innerWidth,window.innerHeight),actualResolution:new Vector2(1080,
1920)
},mobile:{
actualSize:new Vector2(window.innerWidth,window.innerHeight),actualResolution:new Vector2(1080,1920)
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
window.innerHeight/this.mobile.actualResolution.x),d=Math.min(f.x,f.y),f=this.mobile.actualResolution.y*d,l=this.mobile.actualResolution.x*d,d=Math.floor(ig.sizeHandler.windowSize.x/2-f/2),e=Math.floor(ig.sizeHandler.windowSize.y/2-l/2);
0>d&&(d=0);
0>e&&(e=0);
ig.domHandler.resizeOffset(c,Math.floor(f),Math.floor(l),d,e)
}
}else ig.domHandler.resize(c,Math.floor(ig.sizeHandler.mobile.actualSize.x),Math.floor(ig.sizeHandler.mobile.actualSize.y));
else this.enableStretchToFitOnDesktopFlag?ig.domHandler.resize(c,
Math.floor(ig.sizeHandler.desktop.actualSize.x),Math.floor(ig.sizeHandler.desktop.actualSize.y)):(d=Math.floor(ig.sizeHandler.windowSize.x/2-ig.sizeHandler.desktop.actualSize.x/2),e=Math.floor(ig.sizeHandler.windowSize.y/2-ig.sizeHandler.desktop.actualSize.y/2),0>d&&(d=0),0>e&&(e=0),ig.domHandler.resizeOffset(c,Math.floor(ig.sizeHandler.desktop.actualSize.x),Math.floor(ig.sizeHandler.desktop.actualSize.y),d,e))
}for(var p in this.adsToResize)b=ig.domHandler.getElementById("#"+p),c=ig.domHandler.getElementById("#"+
p+"-Box"),f=(window.innerWidth-this.adsToResize[p]["box-width"])/2+"px",d=(window.innerHeight-this.adsToResize[p]["box-height"])/2+"px",b&&ig.domHandler.css(b,{
width:window.innerWidth,height:window.innerHeight
}),c&&ig.domHandler.css(c,{
left:f,top:d
});
b=ig.domHandler.getElementById("#canvas");
c=ig.domHandler.getOffsets(b);
b=c.left;
c=c.top;
f=Math.min(ig.sizeHandler.scaleRatioMultiplier.x,ig.sizeHandler.scaleRatioMultiplier.y);
for(p in this.dynamicClickableEntityDivs){
d=ig.domHandler.getElementById("#"+
p);
if(ig.ua.mobile){
var l=this.dynamicClickableEntityDivs[p].entity_pos_x,q=this.dynamicClickableEntityDivs[p].entity_pos_y,g=this.dynamicClickableEntityDivs[p].width,e=this.dynamicClickableEntityDivs[p].height;
this.disableStretchToFitOnMobileFlag?(l=Math.floor(b+l*this.scaleRatioMultiplier.x)+"px",q=Math.floor(c+q*this.scaleRatioMultiplier.y)+"px",g=Math.floor(g*this.scaleRatioMultiplier.x)+"px",e=Math.floor(e*this.scaleRatioMultiplier.y)+"px"):(l=Math.floor(l*this.sizeRatio.x)+"px",q=Math.floor(q*
this.sizeRatio.y)+"px",g=Math.floor(g*this.sizeRatio.x)+"px",e=Math.floor(e*this.sizeRatio.y)+"px")
}else l=this.dynamicClickableEntityDivs[p].entity_pos_x,q=this.dynamicClickableEntityDivs[p].entity_pos_y,g=this.dynamicClickableEntityDivs[p].width,e=this.dynamicClickableEntityDivs[p].height,this.enableStretchToFitOnDesktopFlag?(l=Math.floor(l*this.sizeRatio.x)+"px",q=Math.floor(q*this.sizeRatio.y)+"px",g=Math.floor(g*this.sizeRatio.x)+"px",e=Math.floor(e*this.sizeRatio.y)+"px"):(l=Math.floor(b+l*
this.scaleRatioMultiplier.x)+"px",q=Math.floor(c+q*this.scaleRatioMultiplier.y)+"px",g=Math.floor(g*this.scaleRatioMultiplier.x)+"px",e=Math.floor(e*this.scaleRatioMultiplier.y)+"px");
ig.domHandler.css(d,{
"float":"left",position:"absolute",left:l,top:q,width:g,height:e,"z-index":3
});
this.dynamicClickableEntityDivs[p]["font-size"]&&ig.domHandler.css(d,{
"font-size":this.dynamicClickableEntityDivs[p]["font-size"]*f+"px"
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
b?(this.domHandler.show(c),this.domHandler.hide(d)):(this.domHandler.show(d),this.domHandler.hide(c))
}ig.ua.mobile?(this.resize(),this.resizeAds()):this.resize()
},resizeAds:function(){
for(var b in this.adsToResize){
var c=
ig.domHandler.getElementById("#"+b),d=ig.domHandler.getElementById("#"+b+"-Box"),e=(window.innerWidth-this.adsToResize[b]["box-width"])/2+"px",f=(window.innerHeight-this.adsToResize[b]["box-height"])/2+"px";
c&&ig.domHandler.css(c,{
width:window.innerWidth,height:window.innerHeight
});
d&&ig.domHandler.css(d,{
left:e,top:f
})
}
},samsungFix:function(){
ig.ua.android&&!(4.2>parseFloat(navigator.userAgent.slice(navigator.userAgent.indexOf("Android")+8,navigator.userAgent.indexOf("Android")+11)))&&(!(0>navigator.userAgent.indexOf("GT"))&&
!(0<navigator.userAgent.indexOf("Chrome"))&&!(0<navigator.userAgent.indexOf("Firefox")))&&(document.addEventListener("touchstart",function(b){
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
var d=b=!1,e=0,f=!1;
try{
CSS.supports("overscroll-behavior-y",
"contain")&&(b=!0)
}catch(l){

}try{
if(b)return document.body.style.overscrollBehaviorY="contain"
}catch(p){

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
}catch(q){

}document.addEventListener("touchstart",function(b){
1===b.touches.length&&(e=b.touches[0].clientY,f=0===window.pageYOffset)
},!!d&&{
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

ig.module("plugins.audio.howler-player").defines(function(){
HowlerPlayer=ig.Class.extend({
tagName:"HowlerPlayer",isMuted:!1,soundList:{

},activeSoundList:{

},init:function(b){
var c=this,d;
for(d in b)this.soundList[d]=new Howl({
src:["media/audio/"+b[d].path+".mp3"],loop:!!b[d].loop,onend:function(b){
this._loop||c.unregisterActiveSound(this,b)
}
})
},onSystemPause:function(){
for(var b in this.activeSoundList)this.pause(this.activeSoundList[b],b)
},onSystemResume:function(){
for(var b in this.activeSoundList)this.resume(this.activeSoundList[b],
b)
},play:function(b){
if(!this.isMuted){
b="string"===typeof b?this.soundList[b]:b;
b.mute(!1);
var c=b.play();
this.registerActiveSound(b,c)
}
},pause:function(b,c){
var d="string"===typeof b?this.soundList[b]:b;
c=parseInt(c);
d.playing(c)&&d.pause(c)
},resume:function(b,c){
if(!this.isMuted){
var d="string"===typeof b?this.soundList[b]:b;
c=parseInt(c);
d.playing(c)||d.play(c)
}
},stop:function(b,c){
var d="string"===typeof b?this.soundList[b]:b;
c=parseInt(c);
d.playing(c)&&d.stop(c)
},seek:function(b){
return("string"===
typeof b?this.soundList[b]:b).seek()
},mute:function(b){
b||(this.isMuted=!0);
for(var c in this.soundList)this.soundList[c].mute(!0)
},unmute:function(b){
b||(this.isMuted=!1);
if(!this.isMuted)for(var c in this.soundList)this.soundList[c].mute(!1)
},volume:function(b){
if("number"!==typeof b)console.warn("Argument needs to be a number!");
else{
b=b.limit(0,1);
for(var c in this.soundList)this.soundList[c].volume(b)
}
},getVolume:function(b){
return("string"===typeof b?this.soundList[b]:b).volume()
},registerActiveSound:function(b,
c){
if(null===this.activeSoundList||"undefined"===typeof this.activeSoundList)this.activeSoundList={

};
null===b||"undefined"===typeof b||(this.activeSoundList[c]=b)
},unregisterActiveSound:function(b,c){
if(null===this.activeSoundList||"undefined"===typeof this.activeSoundList)this.activeSoundList=[];
null===b||"undefined"===typeof b||(this.activeSoundList[c]=null,delete this.activeSoundList[c])
}
})
});
ig.baked=!0;

ig.module("plugins.audio.sound-info").defines(function(){
SoundInfo=ig.Class.extend({
sfx:{
logosplash1:{
path:"opening/logosplash1"
},logosplash2:{
path:"opening/logosplash2"
},click:{
path:"game/click"
},spark:{
path:"game/spark"
},swing:{
path:"game/swing"
},bomb:{
path:"game/bomb"
},board:{
path:"game/board"
},clocktick:{
path:"game/clocktick"
},timeout:{
path:"game/timeout"
},levelCompleted:{
path:"game/level-completed"
}
},bgm:{
background:{
path:"game/bgm",loop:!0
}
}
})
});
ig.baked=!0;

ig.module("plugins.audio.sound-handler").requires("plugins.audio.howler-player","plugins.audio.sound-info").defines(function(){
ig.SoundHandler=ig.Class.extend({
bgmPlayer:null,sfxPlayer:null,soundInfo:new SoundInfo,init:function(){
Howler.autoSuspend=!1;
this.sfxPlayer=new HowlerPlayer(this.soundInfo.sfx);
this.bgmPlayer=new HowlerPlayer(this.soundInfo.bgm)
},unlockWebAudio:function(){
Howler&&(Howler.ctx&&"running"!==Howler.ctx.state&&Howler.ctx.resume(),Howler._audioUnlocked||"function"===typeof Howler._unlockAudio&&
Howler._unlockAudio())
},onSystemPause:function(){
if(this.sfxPlayer)this.sfxPlayer.onSystemPause();
if(this.bgmPlayer)this.bgmPlayer.onSystemPause()
},onSystemResume:function(){
this.unlockWebAudio();
if(this.sfxPlayer)this.sfxPlayer.onSystemResume();
if(this.bgmPlayer)this.bgmPlayer.onSystemResume()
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
this.unlockWebAudio();
this.unmuteSFX(b);
this.unmuteBGM(b)
},forceMuteAll:function(){
this.muteAll(!0)
},forceUnMuteAll:function(){
this.unmuteAll(!0)
},forceLoopBGM:function(){

}
})
});
ig.baked=!0;

ig.module("plugins.handlers.visibility-handler").requires("plugins.audio.sound-handler").defines(function(){
ig.VisibilityHandler=ig.Class.extend({
version:"1.1.1",config:{
muteOnBlur:!0,pauseOnBlur:!0,clearInputStateOnBlur:!0,allowResumeWithoutFocus:{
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
},browserPrefixes:["o","ms","moz",
"webkit"],browserPrefix:null,hiddenPropertyName:null,visibilityEventName:null,visibilityStateName:null,isShowingOverlay:!1,isFocused:!1,isPaused:!1,init:function(){
this.initVisibilityHandler();
this.initFocusHandler();
this.initPageTransitionHandler();
ig.visibilityHandler=this
},pauseHandler:function(){
!0===this.config.clearInputStateOnBlur&&"undefined"!==typeof ig.input&&null!==ig.input&&"function"===typeof ig.input.clearAllState&&ig.input.clearAllState();
!0===this.config.pauseOnBlur&&"undefined"!==
typeof ig.game&&null!==ig.game&&"undefined"!==typeof ig.game.pauseGame&&ig.game.pauseGame();
!0===this.config.muteOnBlur&&"undefined"!==typeof ig.soundHandler&&null!==ig.soundHandler&&"function"===typeof ig.soundHandler.forceMuteAll&&ig.soundHandler.forceMuteAll()
},resumeHandler:function(){
"undefined"!==typeof ig.input&&null!==ig.input&&"function"===typeof ig.input.clearAllState&&ig.input.clearAllState();
"undefined"!==typeof ig.soundHandler&&null!==ig.soundHandler&&"function"===typeof ig.soundHandler.forceUnMuteAll&&
ig.soundHandler.forceUnMuteAll();
"undefined"!==typeof ig.game&&null!==ig.game&&"undefined"!==typeof ig.game.resumeGame&&ig.game.resumeGame()
},initVisibilityHandler:function(){
this.browserPrefix=this.getBrowserPrefix();
this.hiddenPropertyName=this.getHiddenPropertyName(this.browserPrefix);
this.visibilityEventName=this.getVisibilityEventName(this.browserPrefix);
this.visibilityStateName=this.getVisibilityStateName(this.browserPrefix);
this.visibilityEventName&&document.addEventListener(this.visibilityEventName,
this.onChange.bind(this),!0)
},initFocusHandler:function(){
window.addEventListener("blur",this.onChange.bind(this),!0);
document.addEventListener("blur",this.onChange.bind(this),!0);
document.addEventListener("focusout",this.onChange.bind(this),!0);
window.addEventListener("focus",this.onChange.bind(this),!0);
document.addEventListener("focus",this.onChange.bind(this),!0);
document.addEventListener("focusin",this.onChange.bind(this),!0)
},initPageTransitionHandler:function(){
window.addEventListener("pagehide",
this.onChange.bind(this),!0);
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
this.isShowingOverlay=!1;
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
return ig.ua.mobile?this.isKaiOS()?this.config.autoFocusAfterResume.mobile.kaios:this.config.autoFocusAfterResume.mobile.default:
this.config.autoFocusAfterResume.desktop
},focus:function(b){
window.focus&&b&&window.focus()
},handleDelayedEvent:function(b){
if(!this.hasView()||"pause"===b.type||"pageHide"===b.type||"blur"===b.type||"focusout"===b.type){
if("blur"===b.type||"focusout"===b.type){
if(b.srcElement&&("INPUT"===b.srcElement.tagName||"TEXTAREA"===b.srcElement.tagName))return!1;
this.isFocused=!1
}return this.systemPaused(b)
}if("focus"===b.type||"focusin"===b.type)this.isFocused=!0;
return this.systemResumed(b)
},startDelayedEventHandler:function(b){
ig.ua.mobile?
this.isKaiOS()?0<this.config.handlerDelay.mobile.kaios?window.setTimeout(function(b){
this.handleDelayedEvent(b)
}.bind(this,b),this.config.handlerDelay.mobile):this.handleDelayedEvent(b):0<this.config.handlerDelay.mobile.default?window.setTimeout(function(b){
this.handleDelayedEvent(b)
}.bind(this,b),this.config.handlerDelay.mobile):this.handleDelayedEvent(b):0<this.config.handlerDelay.desktop?window.setTimeout(function(b){
this.handleDelayedEvent(b)
}.bind(this,b),this.config.handlerDelay.desktop):this.handleDelayedEvent(b)
},
onChange:function(b){
this.startDelayedEventHandler(b)
}
})
});
ig.baked=!0;

ig.module("plugins.splash-loader").requires("impact.loader","impact.animation").defines(function(){
ig.SplashLoader=ig.Loader.extend({
tapToStartDivId:"tap-to-start",bgImg:new ig.Image("media/graphics/sprites/background/background-cover.png"),loadingBar:new ig.Image("media/graphics/splash/bar.png"),ball:new ig.Image("media/graphics/sprites/items/purple-stripes.png"),init:function(b,c){
this.parent(b,c);
ig.ua.mobile&&_SETTINGS.Ad.Mobile.Preroll.Enabled&&MobileAdInGamePreroll.Initialize()
},end:function(){
this._endParent=
this.parent;
this._drawStatus=1;
_SETTINGS.TapToStartAudioUnlock.Enabled?this.tapToStartDiv(function(){
this._endParent();
("undefined"===typeof ig.game||null==ig.game)&&ig.system.setGame(this.gameClass)
}.bind(this)):(this._endParent(),("undefined"===typeof ig.game||null==ig.game)&&ig.system.setGame(this.gameClass))
},setupCustomAnimation:function(){
this.customAnim=new ig.Animation(this.customAnim,0.05,[0,1,2,3,4,5]);
this.customAnim.currentFrame=0;
ig.loadingScreen=this;
ig.loadingScreen.animationTimer=
window.setInterval("ig.loadingScreen.animate()",100)
},animate:function(){
this.customAnim.currentFrame<this.customAnim.sequence.length?this.customAnim.currentFrame++:this.customAnim.currentFrame=0;
this.customAnim.gotoFrame(this.customAnim.currentFrame)
},tapToStartDiv:function(b){
this.desktopCoverDIV=document.getElementById(this.tapToStartDivId);
if(!this.desktopCoverDIV){
this.desktopCoverDIV=document.createElement("div");
this.desktopCoverDIV.id=this.tapToStartDivId;
this.desktopCoverDIV.setAttribute("class",
"play");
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
 font-family: Arial;
'>"+
_STRINGS.Splash.TapToStart+"</div></div>";
(document.getElementById("play").parentNode||document.getElementById("ajaxbar")).appendChild(this.desktopCoverDIV);
try{
"undefined"!==typeof ig.sizeHandler?"undefined"!==typeof ig.sizeHandler.coreDivsToResize&&(ig.sizeHandler.coreDivsToResize.push("#"+this.tapToStartDivId),"function"===typeof ig.sizeHandler.reorient&&ig.sizeHandler.reorient()):"undefined"!==typeof coreDivsToResize&&(coreDivsToResize.push(this.tapToStartDivId),"function"===typeof sizeHandler&&
sizeHandler())
}catch(c){
console.log(c)
}this.desktopCoverDIV.addEventListener("click",function(){
ig.soundHandler.unlockWebAudio();
this.setAttribute("style","visibility: hidden;
");
"function"===typeof b&&b()
})
}
},draw:function(){
this._drawStatus+=(this.status-this._drawStatus)/5;
var b=ig.system.context;
b.save();
b.font="24px amcapEternal";
b.fillText("fontPreload",0,0);
b.clearRect(0,0,ig.system.width,ig.system.height);
this.bgImg.draw(0,0);
var c=this.loadingBar.width,d=this.loadingBar.height/2,e=(ig.system.width-
c)/2,f=0.7*ig.system.height;
b.drawImage(this.loadingBar.data,0,d,c,d,e,f,c,d);
c*=this._drawStatus;
b.drawImage(this.loadingBar.data,0,0,c,d,e,f,c,d);
b.restore();
b=e+c;
d=f+0.5*d;
ig.system.context.save();
ig.system.context.translate(ig.system.getDrawPos(b),ig.system.getDrawPos(d));
ig.system.context.rotate(2*this._drawStatus*Math.PI);
ig.system.context.drawImage(this.ball.data,-0.5*this.ball.width,-0.5*this.ball.height);
ig.system.context.restore();
this.drawVersion()
},drawVersion:function(){
if("undefined"!==
typeof _SETTINGS.Versioning&&null!==_SETTINGS.Versioning&&_SETTINGS.Versioning.DrawVersion){
var b=ig.system.context;
fontSize=_SETTINGS.Versioning.FontSize;
fontFamily=_SETTINGS.Versioning.FontFamily;
fillStyle=_SETTINGS.Versioning.FillStyle;
b.save();
b.textBaseline="bottom";
b.textAlign="left";
b.font=fontSize+" "+fontFamily||"10px Arial";
b.fillStyle=fillStyle||"#ffffff";
b.fillText("v"+_SETTINGS.Versioning.Version+"+build."+_SETTINGS.Versioning.Build,10,ig.system.height-10);
b.restore()
}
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

},q=0,g=!1,m=!1,n=!1;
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
n=b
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
m=!0;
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
if(!m)return!1;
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
n&&n.start();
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
q+=g.delta()
};
this.resume=function(){
this.paused=
!1;
g.reset()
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
ig.module("plugins.jukebox").defines(function(){
ig.Jukebox=ig.Class.extend({
init:function(){
this.player=new jukebox.Player({
resources:["media/audio/game/bgm.mp3","media/audio/game/bgm.ogg"],autoplay:"music",spritemap:{
music:{
start:0,end:8.342,loop:!0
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
},append:function(b){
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
},
firstLevel:function(){
return this.loadLevel(0)
},lastLevel:function(){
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

ig.module("plugins.webaudio-music-player").defines(function(){
WebaudioMusicPlayer=ig.Class.extend({
bgmPlaying:!1,isSupported:!1,muteFlag:!1,pausedTime:0,webaudio:null,useHTML5Audio:!1,audio:null,inactiveAudio:null,codecs:null,_volume:1,soundList:{

},init:function(b){
this.webaudio={
compatibility:{

},gainNode:null,buffer:null,source_loop:{

},source_once:{

}
};
try{
this.AudioContext=window.AudioContext||window.webkitAudioContext,this.webaudio.context=new this.AudioContext,this.isSupported=!0
}catch(c){
console.log("Web Audio API not supported in this browser."),
this.webaudio=null,this.useHTML5Audio=!0
}if(this.useHTML5Audio)if("undefined"!==typeof Audio)try{
new Audio
}catch(d){
this.useHTML5Audio=!1
}else this.useHTML5Audio=!1;
this.useHTML5Audio&&(this.audio=new Audio,this.isSupported=!0,this.initHTML5Audio(b));
if(!this.isSupported)return null;
this.webaudio&&this.initWebAudio(b)
},initWebAudio:function(b){
ig.ua.iOS&&this.initIOSWebAudioUnlock();
this.webaudio.gainNode=this.webaudio.context.createGain();
this.webaudio.gainNode.connect(this.webaudio.context.destination);

this.webaudio.gainNode.gain.value=this._volume;
var c="start",d="stop",e=this.webaudio.context.createBufferSource();
"function"!==typeof e.start&&(c="noteOn");
this.webaudio.compatibility.start=c;
"function"!==typeof e.stop&&(d="noteOff");
this.webaudio.compatibility.stop=d;
for(var f in b){
this.soundList[f]=f;
c=b[f].path;
b=c+"."+ig.Sound.FORMAT.MP3.ext;
var l=c+"."+ig.Sound.FORMAT.OGG.ext;
ig.ua.mobile?ig.ua.iOS&&(l=b):(c=navigator.userAgent.toLowerCase(),-1!=c.indexOf("safari")&&-1>=c.indexOf("chrome")&&
(l=b));
var p=new XMLHttpRequest;
p.open("GET",l,!0);
p.responseType="arraybuffer";
p.onload=function(){
this.webaudio.context.decodeAudioData(p.response,function(b){
this.webaudio.buffer=b;
this.webaudio.source_loop={

};
this.bgmPlaying?this.play():this.stop()
}.bind(this),function(){
console.log('Error decoding audio "'+l+'".')
})
}.bind(this);
p.send();
break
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
},0)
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
").replace(/^no$/,""),opus:!!c.canPlayType('audio/ogg;
 codecs="opus"').replace(/^no$/,""),
ogg:!!c.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),wav:!!c.canPlayType('audio/wav;
 codecs="1"').replace(/^no$/,""),aac:!!c.canPlayType("audio/aac;
").replace(/^no$/,""),m4a:!!(c.canPlayType("audio/x-m4a;
")||c.canPlayType("audio/m4a;
")||c.canPlayType("audio/aac;
")).replace(/^no$/,""),mp4:!!(c.canPlayType("audio/x-mp4;
")||c.canPlayType("audio/mp4;
")||c.canPlayType("audio/aac;
")).replace(/^no$/,""),weba:!!c.canPlayType('audio/webm;
 codecs="vorbis"').replace(/^no$/,"")
};
this.is={
ff:Boolean(null!=
window.mozInnerScreenX&&/firefox/.test(navigator.userAgent.toLowerCase())),ie:Boolean(document.all&&!window.opera),opera:Boolean(window.opera),chrome:Boolean(window.chrome),safari:Boolean(!window.chrome&&/safari/.test(navigator.userAgent.toLowerCase())&&window.getComputedStyle&&!window.globalStorage&&!window.opera)
};
this.playDelay=-60;
this.stopDelay=30;
this.is.chrome&&(this.playDelay=-25);
this.is.chrome&&(this.stopDelay=25);
this.is.ff&&(this.playDelay=-25);
this.is.ff&&(this.stopDelay=85);
this.is.opera&&
(this.playDelay=5);
this.is.opera&&(this.stopDelay=0);
for(var d in b){
this.soundList[d]=d;
var e=b[d].path,c=e+"."+ig.Sound.FORMAT.OGG.ext,e=e+"."+ig.Sound.FORMAT.MP3.ext,f=null;
this.codecs[ig.Sound.FORMAT.OGG.ext.toLowerCase()]?f=c:this.codecs[ig.Sound.FORMAT.MP3.ext.toLowerCase()]&&(f=e);
if(f){
ig.ua.mobile?ig.ua.iOS&&(f=e):(b=navigator.userAgent.toLowerCase(),-1!=b.indexOf("safari")&&-1>=b.indexOf("chrome")&&(f=e));
this.audio.addEventListener("error",function(){
this.audio.error&&4===this.audio.error.code&&
(this.isSupported=!1)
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
this.bgmPlaying?this.play():this.stop();
this.audio.removeEventListener("canplaythrough",l,!1)
}.bind(this);
this.audio.addEventListener("canplaythrough",
l,!1);
this.audio.load();
break
}
}
}
},play:function(b){
if(this.isSupported)if(this.bgmPlaying=!0,this.webaudio)if(this.webaudio.buffer){
if(!this.muteFlag&&(this.bgmPlaying=!0,!this.webaudio.source_loop._playing)){
this.webaudio.source_loop=this.webaudio.context.createBufferSource();
this.webaudio.source_loop.buffer=this.webaudio.buffer;
this.webaudio.source_loop.loop=!0;
this.webaudio.source_loop.connect(this.webaudio.gainNode);
isNaN(b)&&(b=0,this.pausedTime&&(b=this.pausedTime));
this.webaudio.source_loop._startTime=
this.webaudio.context.currentTime;
if("noteOn"===this.webaudio.compatibility.start)this.webaudio.source_once=this.webaudio.context.createBufferSource(),this.webaudio.source_once.buffer=this.webaudio.buffer,this.webaudio.source_once.connect(this.webaudio.gainNode),this.webaudio.source_once.noteGrainOn(0,b,this.webaudio.buffer.duration-b),this.webaudio.source_loop[this.webaudio.compatibility.start](this.webaudio.context.currentTime+(this.webaudio.buffer.duration-b));
else this.webaudio.source_loop[this.webaudio.compatibility.start](0,
b);
this.webaudio.source_loop._playing=!0
}
}else this.bgmPlaying=!0;
else if(this.audio){
var c=this.audio;
if(!this.muteFlag){
this.bgmPlaying=!0;
isNaN(b)&&(b=0,this.pausedTime&&(b=this.pausedTime));
var d=this._duration-b;
this._onEndTimer&&(clearTimeout(this._onEndTimer),this._onEndTimer=null);
this._onEndTimer=setTimeout(function(){
this.audio.currentTime=0;
this.audio.pause();
this.pausedTime=0;
if(this.inactiveAudio){
var b=this.audio;
this.audio=this.inactiveAudio;
this.inactiveAudio=b
}this.play()
}.bind(this),
1E3*d+this.playDelay);
4===c.readyState||!c.readyState&&navigator.isCocoonJS?(c.readyState=4,c.currentTime=b,c.muted=this.muteFlag||c.muted,c.volume=this._volume,setTimeout(function(){
c.play()
},0)):(clearTimeout(this._onEndTimer),this._onEndTimer=null,function(){
var b=function(){
this.play();
c.removeEventListener("canplaythrough",b,!1)
}.bind(this);
c.addEventListener("canplaythrough",b,!1)
}())
}
}
},stop:function(){
this.bgmPlaying=!1;
if(this.isSupported)if(this.webaudio){
if(this.webaudio.source_loop._playing&&
(this.webaudio.source_loop[this.webaudio.compatibility.stop](0),this.webaudio.source_loop._playing=!1,this.pausedTime+=this.webaudio.context.currentTime-this.webaudio.source_loop._startTime,this.pausedTime%=this.webaudio.source_loop.buffer.duration,this.webaudio.source_loop._startTime=0,"noteOn"===this.webaudio.compatibility.start))this.webaudio.source_once[this.webaudio.compatibility.stop](0)
}else if(this.audio){
var b=this.audio;
b.currentTime&&(this.pausedTime=b.currentTime,b.currentTime=0,b.pause(),
clearTimeout(this._onEndTimer),this._onEndTimer=null)
}
},volume:function(b){
this.isSupported&&(this._volume=b,0>this._volume?this._volume=0:1<this._volume&&(this._volume=1),this.webaudio?this.webaudio.gainNode&&(this.webaudio.gainNode.gain.value=this._volume):this.audio&&(this.audio.volume=this._volume,this.inactiveAudio&&(this.inactiveAudio.volume=this._volume)))
},getVolume:function(){
return!this.isSupported?0:this._volume
},mute:function(){
!1==this.muteFlag&&(this.muteFlag=!0,this.bgmPlaying&&(this.stop(),
this.bgmPlaying=!0))
},unmute:function(){
!0==this.muteFlag&&(this.muteFlag=!1,this.bgmPlaying&&this.play())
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
},getInt:function(b){
return~~this.get(b)
},
getFloat:function(b){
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

ig.module("plugins.io.mouse").requires("plugins.data.vector").defines(function(){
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
var b=ig.system.scale*((ig.system.canvas.offsetWidth||ig.system.realWidth)/ig.system.realWidth);
this.pos.set(ig.input.mouse.x*b/ig.sizeHandler.sizeRatio.x/
ig.sizeHandler.scaleRatioMultiplier.x,ig.input.mouse.y*b/ig.sizeHandler.sizeRatio.y/ig.sizeHandler.scaleRatioMultiplier.y);
return this.pos.clone()
}
})
});
ig.baked=!0;

ig.module("plugins.io.keyboard").defines(function(){
Keyboard=ig.Class.extend({
bindings:{
up:[ig.KEY.W,ig.KEY.UP_ARROW],right:[ig.KEY.D,ig.KEY.RIGHT_ARROW],left:[ig.KEY.A,ig.KEY.LEFT_ARROW],down:[ig.KEY.S,ig.KEY.DOWN_ARROW,ig.KEY.SPACE]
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
}try{
ig.soundHandler.unlockWebAudio()
}catch(p){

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
for(var l=b[f],p="undefined"!=typeof l.identifier?l.identifier:"undefined"!=typeof l.pointerId?l.pointerId:1,q=(l.clientX-e.left)/c,l=(l.clientY-e.top)/d,g=0;
g<this.touches.length;
++g)this.touches[g].identifier==p&&this.touches.splice(g,1);
this.touches.push({
x:q,y:l,
identifier:p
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
if(window.navigator.msPointerEnabled)for(var f="undefined"!=typeof b.identifier?b.identifier:"undefined"!=typeof b.pointerId?b.pointerId:1,l=0;
l<this.touches.length;
++l)if(this.touches[l].identifier==f){
var p=(b.clientY-e.top)/d;
this.touches[l].x=(b.clientX-
e.left)/c;
this.touches[l].y=p
}try{
ig.soundHandler.unlockWebAudio()
}catch(q){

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
for(var f=(d.clientX-e.left)/this.scaleX,e=(d.clientY-e.top)/this.scaleY,l=0;
l<b.length;
l++)if(void 0!==typeof b[l].identifier&&void 0!==typeof d.identifier&&d.identifier===b[l].identifier){
b.splice(l,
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
ig.Game.prototype.version="1.0";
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
var d=Math.min(ig.sizeHandler.scaleRatioMultiplier.x,ig.sizeHandler.scaleRatioMultiplier.y),e=ig.domHandler.getElementById("#"+c),f=b[c].entity_pos_x,l=b[c].entity_pos_y,p=b[c].width,q=b[c].height,g=ig.domHandler.getElementById("#canvas"),m=ig.domHandler.getOffsets(g);
ig.ua.mobile?(g=m.left,
m=m.top,ig.sizeHandler.disableStretchToFitOnMobileFlag?(f=Math.floor(g+f*ig.sizeHandler.scaleRatioMultiplier.x)+"px",l=Math.floor(m+l*ig.sizeHandler.scaleRatioMultiplier.y)+"px",p=Math.floor(p*ig.sizeHandler.scaleRatioMultiplier.x)+"px",q=Math.floor(q*ig.sizeHandler.scaleRatioMultiplier.y)+"px"):(f=Math.floor(f*ig.sizeHandler.sizeRatio.x)+"px",l=Math.floor(l*ig.sizeHandler.sizeRatio.y)+"px",p=Math.floor(p*ig.sizeHandler.sizeRatio.x)+"px",q=Math.floor(q*ig.sizeHandler.sizeRatio.y)+"px")):(g=m.left,
m=m.top,f=Math.floor(g+f*d)+"px",l=Math.floor(m+l*d)+"px",p=Math.floor(p*d)+"px",q=Math.floor(q*d)+"px");
ig.domHandler.css(e,{
"float":"left",position:"absolute",left:f,top:l,width:p,height:q,"z-index":3
});
b[c]["font-size"]&&ig.domHandler.css(e,{
"font-size":b[c]["font-size"]*d+"px"
})
}
}
});
ig.FullscreenButton=ig.Entity.extend({
enterImage:null,exitImage:null,isReady:!1,zIndex:999999,identifier:null,prevPos:{
x:0,y:0
},invisImagePath:"media/graphics/misc/invisible.png",init:function(b,c,d){
this.parent(b,
c,d);
ig.Fullscreen.isEnabled()&&ig.Fullscreen.enableFullscreenButton?this.enterImage.loaded?this.initSize():this.enterImage.loadCallback=function(){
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
var b=ig.domHandler.getElementById("#"+
this.identifier);
b?(ig.domHandler.show(b),ig.domHandler.attr(b,"onclick","ig.Fullscreen.toggleFullscreen()")):this.createClickableOutboundLayer()
},updateCSS:function(b,c){
b=this.pos.x;
c=this.pos.y;
this.isReady&&!(this.prevPos.x===b&&this.prevPos.y===c)&&(ig.Fullscreen.divs[this.identifier]={

},ig.Fullscreen.divs[this.identifier].width=this.size.x,ig.Fullscreen.divs[this.identifier].height=this.size.y,ig.Fullscreen.divs[this.identifier].entity_pos_x=this.pos.x,ig.Fullscreen.divs[this.identifier].entity_pos_y=
this.pos.y,this.prevPos.x=b,this.prevPos.y=c)
},draw:function(){
this.isReady&&(ig.Fullscreen.isFullscreen()?this.exitImage.draw(this.pos.x,this.pos.y):this.enterImage.draw(this.pos.x,this.pos.y))
},createClickableOutboundLayer:function(){
var b=this.identifier,c=this.invisImagePath,d=ig.domHandler.create("div");
ig.domHandler.attr(d,"id",b);
ig.domHandler.attr(d,"onclick","ig.Fullscreen.toggleFullscreen()");
var e=ig.domHandler.create("a"),f=ig.domHandler.create("img");
ig.domHandler.css(f,{
width:"100%",
height:"100%"
});
ig.domHandler.attr(f,"src",c);
c=Math.min(ig.sizeHandler.scaleRatioMultiplier.x,ig.sizeHandler.scaleRatioMultiplier.y);
if(ig.ua.mobile){
var l=ig.domHandler.getElementById("#canvas"),l=ig.domHandler.getOffsets(l),p=l.left,q=l.top;
console.log(l.left);
ig.sizeHandler.disableStretchToFitOnMobileFlag?(l=Math.floor(p+this.pos.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px",q=Math.floor(q+this.pos.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px",p=Math.floor(this.size.x*ig.sizeHandler.scaleRatioMultiplier.x)+
"px",c=Math.floor(this.size.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px"):(l=Math.floor(this.pos.x*ig.sizeHandler.sizeRatio.x)+"px",q=Math.floor(this.pos.y*ig.sizeHandler.sizeRatio.y)+"px",p=Math.floor(this.size.x*ig.sizeHandler.sizeRatio.x)+"px",c=Math.floor(this.size.y*ig.sizeHandler.sizeRatio.y)+"px")
}else l=ig.domHandler.getElementById("#canvas"),l=ig.domHandler.getOffsets(l),p=l.left,q=l.top,ig.sizeHandler.enableStretchToFitOnDesktopFlag?(l=Math.floor(p+this.pos.x*ig.sizeHandler.sizeRatio.x)+
"px",q=Math.floor(q+this.pos.y*ig.sizeHandler.sizeRatio.y)+"px",p=Math.floor(this.size.x*ig.sizeHandler.sizeRatio.x)+"px",c=Math.floor(this.size.y*ig.sizeHandler.sizeRatio.y)+"px"):(l=Math.floor(p+this.pos.x*c)+"px",q=Math.floor(q+this.pos.y*c)+"px",p=Math.floor(this.size.x*c)+"px",c=Math.floor(this.size.y*c)+"px");
ig.domHandler.css(d,{
"float":"left",position:"absolute",left:l,top:q,width:p,height:c,"z-index":3
});
ig.domHandler.addEvent(d,"mousemove",ig.input.mousemove.bind(ig.input),!1);
ig.domHandler.appendChild(e,
f);
ig.domHandler.appendChild(d,e);
ig.domHandler.appendToBody(d);
ig.Fullscreen.divs[b]={

};
ig.Fullscreen.divs[b].width=this.size.x;
ig.Fullscreen.divs[b].height=this.size.y;
ig.Fullscreen.divs[b].entity_pos_x=this.pos.x;
ig.Fullscreen.divs[b].entity_pos_y=this.pos.y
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
},logoIm:new ig.Image("branding/splash1.png"),init:function(b,c,d){
this.parent(b,c,d);
this.logo=new ig.AnimationSheet(this.logoIm.path,this.logoIm.width,this.logoIm.height);
this.size.x=this.logoIm.width;
this.size.y=this.logoIm.height;
this.anims.idle=
new ig.Animation(this.logo,0,[0],!0);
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
},createClickableLayer:function(){
console.log("Build clickable layer");
this.checkClickableLayer("branding-splash",
_SETTINGS.Branding.Logo.Link,!0)
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==b)return!0;
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,e){
var f=ig.$new("div");
f.id=b;
document.body.appendChild(f);
$("#"+f.id).css("float","left");

$("#"+f.id).css("position","absolute");
if(ig.ua.mobile){
var l=window.innerHeight/mobileHeight,p=window.innerWidth/mobileWidth;
$("#"+f.id).css("left",this.pos.x*p);
$("#"+f.id).css("top",this.pos.y*l);
$("#"+f.id).css("width",this.size.x*p);
$("#"+f.id).css("height",this.size.y*l)
}else l=w/2-destW/2,p=h/2-destH/2,console.log(l,p),$("#"+f.id).css("left",l+this.pos.x*multiplier),$("#"+f.id).css("top",p+this.pos.y*multiplier),$("#"+f.id).css("width",this.size.x*multiplier),$("#"+f.id).css("height",this.size.y*
multiplier);
e?$("#"+f.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+f.id).html("<a href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>");
dynamicClickableEntityDivs[b]={

};
dynamicClickableEntityDivs[b].width=this.size.x*multiplier;
dynamicClickableEntityDivs[b].height=this.size.y*multiplier;
dynamicClickableEntityDivs[b].entity_pos_x=this.pos.x;
dynamicClickableEntityDivs[b].entity_pos_y=this.pos.y
},draw:function(){
var b="#ffffff";

_SETTINGS.Branding.Splash.BgColour&&(b=_SETTINGS.Branding.Splash.BgColour);
ig.system.context.fillStyle=b;
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
this.parent()
}
})
});
this.END_BRANDING_SPLASH;
ig.baked=!0;

ig.module("plugins.cocoon-handler").defines(function(){
ig.CocoonHandler=ig.Class.extend({
isCocoonAvailable:!1,notification:null,gamepad:null,audio:null,init:function(){
"undefined"===typeof window.Cocoon||null===typeof window.Cocoon||(this.isCocoonAvailable=!0,this.notification=new ig.CocoonNotification,this.gamepad=new ig.CocoonGamepad)
}
});
ig.CocoonGamepad=ig.Class.extend({
isGamepadAvailable:!1,gamepadText:"none",gamepadMenuButton:"none",gamepadButtonText:"none",gamepadBumperText:"none",gamepadTriggerText:"none",
gamepadJoystick:"none",gamepadDpad:"none",gamepadMenuButton:"none",init:function(){
Cocoon.Gamepad={

};
Cocoon.Gamepad.nativeExtensionObjectAvailable=Cocoon.nativeAvailable&&"undefined"!==typeof window.ext.Gamepad;
Cocoon.Gamepad.Indices={
BUTTON_0:0,BUTTON_1:1,BUTTON_2:2,BUTTON_3:3,BUTTON_LEFT_BUMPER:4,BUTTON_RIGHT_BUMPER:5,BUTTON_LEFT_TRIGGER:6,BUTTON_RIGHT_TRIGGER:7,BUTTON_LEFT_JOYSTICK:10,BUTTON_RIGHT_JOYSTICK:11,BUTTON_DPAD_UP:12,BUTTON_DPAD_DOWN:13,BUTTON_DPAD_LEFT:14,BUTTON_DPAD_RIGHT:15,BUTTON_MENU:16,
AXIS_LEFT_JOYSTICK_X:0,AXIS_LEFT_JOYSTICK_Y:1,AXIS_RIGHT_JOYSTICK_X:2,AXIS_RIGHT_JOYSTICK_Y:3
};
if((navigator.getGamepads||navigator.webkitGetGamepads)&&!navigator.getGamepads)console.log("navigator.getGamepads does not exist."),navigator.webkitGetGamepads?(console.log("navigator.webkitGamepads exists, adding navigator.getGamepads to point to it."),navigator.getGamepads=navigator.webkitGetGamepads):console.log("navigator.webkitGetGamepads does not exist either.");
window.addEventListener("gamepadconnected",
this.gamepadconnected);
window.addEventListener("gamepaddisconnected",this.gamepaddisconnected);
window.addEventListener("webkitgamepadconnected",this.gamepadconnected);
window.addEventListener("webkitgamepaddisconnected",this.gamepaddisconnected)
},gamepadconnected:function(b){
alert("gamepadconnected: gamepad.index = "+b.gamepad.index)
},gamepaddisconnected:function(b){
alert("gamepaddisconnected: gamepad.index = "+b.gamepad.index)
},query:function(){
if(navigator.webkitGetGamepads){
var b=navigator.webkitGetGamepads();

if(b&&0<b.length)for(var c=0;
c<b.length;
c++){
var d=b[c];
if(d){
this.isGamepadAvailable=!0;
var e=d.buttons[Cocoon.Gamepad.Indices.BUTTON_0].toFixed(2),f=d.buttons[Cocoon.Gamepad.Indices.BUTTON_1].toFixed(2),l=d.buttons[Cocoon.Gamepad.Indices.BUTTON_2].toFixed(2),p=d.buttons[Cocoon.Gamepad.Indices.BUTTON_3].toFixed(2),q=d.buttons[Cocoon.Gamepad.Indices.BUTTON_LEFT_BUMPER].toFixed(2),g=d.buttons[Cocoon.Gamepad.Indices.BUTTON_RIGHT_BUMPER].toFixed(2),m=d.buttons[Cocoon.Gamepad.Indices.BUTTON_LEFT_TRIGGER].toFixed(2),
n=d.buttons[Cocoon.Gamepad.Indices.BUTTON_RIGHT_TRIGGER].toFixed(2),r=d.buttons[Cocoon.Gamepad.Indices.BUTTON_LEFT_JOYSTICK].toFixed(2),s=d.buttons[Cocoon.Gamepad.Indices.BUTTON_RIGHT_JOYSTICK].toFixed(2),t=d.buttons[Cocoon.Gamepad.Indices.BUTTON_DPAD_UP].toFixed(2),u=d.buttons[Cocoon.Gamepad.Indices.BUTTON_DPAD_DOWN].toFixed(2),y=d.buttons[Cocoon.Gamepad.Indices.BUTTON_DPAD_LEFT].toFixed(2),A=d.buttons[Cocoon.Gamepad.Indices.BUTTON_DPAD_RIGHT].toFixed(2),C=d.axes[Cocoon.Gamepad.Indices.AXIS_LEFT_JOYSTICK_X].toFixed(2),
N=d.axes[Cocoon.Gamepad.Indices.AXIS_LEFT_JOYSTICK_Y].toFixed(2),T=d.axes[Cocoon.Gamepad.Indices.AXIS_RIGHT_JOYSTICK_X].toFixed(2),ua=d.axes[Cocoon.Gamepad.Indices.AXIS_RIGHT_JOYSTICK_Y].toFixed(2),ja=d.buttons[16].toFixed(2);
this.gamepadText="index = "+d.index+", id = "+(d.id?d.id:"")+", timestamp = "+d.timestamp;
this.gamepadButtonText="BUTTON_0 = "+e+", BUTTON_1 = "+f+", BUTTON_2 = "+l+", BUTTON_3 = "+p;
this.gamepadBumperText="LEFT_BUMPER = "+q+", RIGHT_BUMPER = "+g;
this.gamepadTriggerText="LEFT_TRIGGER = "+
m+", RIGHT_TRIGGER = "+n;
this.gamepadJoystick="LEFT_JOYSTICK = "+r+", RIGHT_JOYSTICK = "+s+"LEFT_JOYSCTICK_X = "+C+", LEFT_JOYSTICK_Y = "+N+"RIGHT_JOYSCTICK_X = "+T+", RIGHT_JOYSTICK_Y = "+ua;
this.gamepadDpad="DPAD_UP = "+t+", DPAD_DOWN = "+u+", DPAD_LEFT = "+y+", DPAD_RIGHT = "+A;
this.gamepadMenuButton="MENU_BUTTON = "+ja
}
}
}
}
});
ig.CocoonNotification=ig.Class.extend({
isNotificationsAvailable:!1,pushRegistered:!1,channel:"",subscribed:!1,init:function(){
Cocoon.Notification.nativeAvailable&&(this.isNotificationsAvailable=
!0,Cocoon.Notification.setBadgeNumber(0),Cocoon.Notification.Local.on("notification",function(b){
console.log("A local notification has been received: "+b)
}),Cocoon.Notification.Push.on("register",{
success:function(){
this.pushRegistered=!0;
this.subscribe();
this.sendLocal()
}.bind(this),unregister:function(){
this.pushRegistered=!1;
alert("Push notification service unregistered")
}.bind(this),error:function(){
this.pushRegistered=!1;
alert("Push notification service failed to register, error: "+error)
}.bind(this)
}),
Cocoon.Notification.Push.on("notification",function(b){
console.log("A push notification has been received: "+b)
}),Cocoon.Notification.Push.on("deliver",{
success:function(){

}.bind(this),error:function(){

}.bind(this)
}),Cocoon.Notification.start(),this.registerPush())
},registerPush:function(){
this.isNotificationsAvailable&&(this.pushRegistered?alert("Already registered in the push service"):Cocoon.Notification.Push.register())
},unregisterPush:function(){
this.isNotificationsAvailable&&(this.pushRegistered?
Cocoon.Notification.Push.unregister():(alert("Not yet registered in the notification service"),onPushNotificationServiceUnregistered()))
},subscribe:function(){
this.isNotificationsAvailable&&(Cocoon.Notification.unsubscribe("broadcast"),Cocoon.Notification.subscribe("broadcast"),this.subscribed=!0)
},sendPush:function(){
if(this.isNotificationsAvailable)if(this.pushRegistered)if(this.subscribed){
var b=document.getElementById("message").value,c=document.getElementById("data").value,d=Number(document.getElementById("badge").value),
e="true"==document.getElementById("sound").value.toLowerCase(),c=JSON.parse(c),f=[];
f[0]=channel;
b=Cocoon.Notification.Push.create({
message:b,soundEnabled:e,badgeNumber:d,userData:c,channels:f,expirationTime:0,expirationTimeInterval:0
});
Cocoon.Notification.Push.send(b)
}else alert("Subscribe to a channel before sending push notifications.");
else alert("Register with the Push service before sending notifications.")
},sendLocal:function(){
if(this.isNotificationsAvailable){
var b=Cocoon.Notification.Local.create({
message:"Hi, I am a notification",
soundEnabled:!0,badgeNumber:0,userData:{
key1:"value1",key2:"value2"
},contentBody:"This is the local notification body",contentTitle:"Local notification title",date:(new Date).valueOf()+5E3
});
Cocoon.Notification.Local.send(b)
}
},cancelLocal:function(b){
this.isNotificationsAvailable&&(Cocoon.Notification.Local.cancelAllNotifications(b.target.id),b=document.getElementById(b.target.id),b.parentNode.removeChild(b))
},cancelAllLocal:function(){
if(this.isNotificationsAvailable){
for(var b=document.getElementById("cancelContainer");
b.firstChild;
)b.removeChild(b.firstChild);

Cocoon.Notification.Local.cancelAllNotifications()
}
},clearIconBadge:function(){
this.isNotificationsAvailable&&Cocoon.Notification.setBadgeNumber(0)
}
})
});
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
}catch(e){
console.log(e)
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
},createClickableOutboundLayer:function(b,c,d,e){
var f=ig.$new("div");
f.id=b;
document.body.appendChild(f);
$("#"+f.id).css("float","left");
$("#"+f.id).css("position","absolute");
if(ig.ua.mobile){
var l=window.innerHeight/mobileHeight,p=window.innerWidth/
mobileWidth;
$("#"+f.id).css("left",this.pos.x*p);
$("#"+f.id).css("top",this.pos.y*l);
$("#"+f.id).css("width",this.size.x*p);
$("#"+f.id).css("height",this.size.y*l)
}else l=w/2-destW/2,p=h/2-destH/2,console.log(l,p),$("#"+f.id).css("left",l+this.pos.x*multiplier),$("#"+f.id).css("top",p+this.pos.y*multiplier),$("#"+f.id).css("width",this.size.x*multiplier),$("#"+f.id).css("height",this.size.y*multiplier);
e?$("#"+f.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+
d+"'></a>"):$("#"+f.id).html("<a href='"+c+"'><img style='width:100%;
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
},createClickableOutboundLayer:function(b,c,d){
c=ig.$new("div");
c.id=b;
document.body.appendChild(c);
$("#"+c.id).css("float","left");
$("#"+c.id).css("position","absolute");
if(ig.ua.mobile){
var e=window.innerHeight/mobileHeight,f=window.innerWidth/mobileWidth;
$("#"+c.id).css("left",this.pos.x*f);
$("#"+c.id).css("top",this.pos.y*e);
$("#"+c.id).css("width",this.size.x*f);
$("#"+c.id).css("height",this.size.y*e)
}else e=document.getElementById("game").offsetLeft,
f=document.getElementById("game").offsetTop,$("#"+c.id).css("left",e+this.pos.x*multiplier),$("#"+c.id).css("top",f+this.pos.y*multiplier),$("#"+c.id).css("width",this.size.x*multiplier),$("#"+c.id).css("height",this.size.y*multiplier);
$("#"+c.id).html("<a onclick=\"window.history.go(-1)\"'><img style='width:100%;
height:100%' src='"+d+"'></a>");
dynamicClickableEntityDivs[b]={

};
dynamicClickableEntityDivs[b].width=this.size.x*multiplier;
dynamicClickableEntityDivs[b].height=this.size.y*multiplier;
dynamicClickableEntityDivs[b].entity_pos_x=
this.pos.x;
dynamicClickableEntityDivs[b].entity_pos_y=this.pos.y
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

ig.module("game.entities.commons.common-storage").requires("impact.entity").defines(function(){
EntityCommonStorage=ig.Entity.extend({
size:{
x:48,y:48
},TOTALSCORECANDY:"TOTALSCORECANDY",TOTALSCORECANDY1:"TOTALSCORECANDY1",TOTALSCORECANDY2:"TOTALSCORECANDY2",TOTALSCORECANDY3:"TOTALSCORECANDY3",TOTALCURRENTSCORECANDY:"CURRENTSCORECANDY",LEVEL:"LEVEL",LEVEL1:"LEVEL1",LEVEL2:"LEVEL2",LEVEL3:"LEVEL3",init:function(b,c,d){
this.parent(b,c,d);
b=ig.game.sessionData[this.TOTALSCORECANDY1];
c=ig.game.sessionData[this.TOTALSCORECANDY2];

d=ig.game.sessionData[this.TOTALSCORECANDY3];
var e=ig.game.sessionData[this.LEVEL],f=ig.game.sessionData[this.LEVEL1],l=ig.game.sessionData[this.LEVEL2],p=ig.game.sessionData[this.LEVEL3];
isNaN(ig.game.sessionData[this.TOTALSCORECANDY])&&(ig.game.sessionData[this.TOTALSCORECANDY]=0);
isNaN(b)&&(ig.game.sessionData[this.TOTALSCORECANDY1]=0);
isNaN(c)&&(ig.game.sessionData[this.TOTALSCORECANDY2]=0);
isNaN(d)&&(ig.game.sessionData[this.TOTALSCORECANDY3]=0);
isNaN(e)&&(ig.game.sessionData[this.LEVEL]=0);

isNaN(f)&&(ig.game.sessionData[this.LEVEL1]=0);
isNaN(l)&&(ig.game.sessionData[this.LEVEL2]=0);
isNaN(p)&&(ig.game.sessionData[this.LEVEL3]=0)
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

ig.module("game.entities.commons.common-buttons").requires("impact.entity").defines(function(){
EntityCommonButtons=ig.Entity.extend({
ignorePause:!0,type:ig.Entity.TYPE.B,zIndex:50,fontType:"Arial",fontSize:70,fontColor:"white",text:"",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("up",1,[0]);
this.addAnim("down",1,[1]);
this.fontType=fonts.font1
},update:function(){
this.parent();
this.clickTimer&&0<this.clickTimer.delta()&&(this.currentAnim=this.anims.down);
this.clickTimer&&0.1<this.clickTimer.delta()&&
(this.currentAnim=this.anims.up,this.redirect())
},clicked:function(){
ig.soundHandler.sfxPlayer.play("click");
this.clickTimer=new ig.Timer
},redirect:function(){

},draw:function(){
this.parent();
var b=ig.system.context;
b.save();
b.font=this.fontSize+"px "+this.fontType;
b.textAlign="center";
var c=this.pos.x+0.5*this.size.x,d=this.pos.y+0.5*this.size.y+0.3*this.fontSize;
b.fillStyle=this.fontColor;
b.fillText(this.text,c,d);
b.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.btn-play").requires("impact.entity","game.entities.commons.common-buttons").defines(function(){
EntityBtnPlay=EntityCommonButtons.extend({
size:{
x:150,y:54
},zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/sprites/buttons/btn-empty2.png",0,0),text:_STRINGS.Game.Play,init:function(b,c,d){
this.animSheet.width=this.animSheet.image.width;
this.animSheet.height=this.animSheet.image.height/2;
this.size.x=this.animSheet.width;
this.size.y=this.animSheet.height;
this.parent(b,
c,d);
this.gameControl=ig.game.getEntitiesByType(EntityIngameGameControl)[0]
},update:function(){
this.parent();
this.btnMoreGames=ig.game.getEntitiesByType(EntityBtnMoreGames)[0];
this.gameControl&&(this.gameControl.state==this.gameControl.states.MENU&&!this.IN&&(this.tweenIn(),this.OUT=!1,this.IN=!0),this.gameControl.state==this.gameControl.states.GAMESTART&&!this.OUT&&(this.tweenOut(),this.IN=!1,this.OUT=!0))
},clicked:function(){
this.parent()
},redirect:function(){
this.gameControl.state=this.gameControl.states.GAMESTART;

for(var b in ig.sizeHandler.dynamicClickableEntityDivs){
var c=ig.domHandler.getElementById("#"+b);
ig.domHandler.hide(c)
}
},tweenIn:function(){
ig.global.wm||this.tween({
pos:{
x:(ig.system.width-this.size.x)/2
}
},0.8,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Elastic.EaseOut,delay:0
}).start()
},tweenOut:function(){
ig.global.wm||this.tween({
pos:{
x:-this.size.x-10
}
},0.1,{
onComplete:function(){
this.completedTween=!0;
this.gameControl.btnPlay=!1;
this.kill()
}.bind(this),easing:ig.Tween.Easing.Linear.EaseNone,
delay:0
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.btn-music").requires("impact.entity").defines(function(){
EntityBtnMusic=ig.Entity.extend({
size:{
x:110,y:57
},ignorePause:!0,type:ig.Entity.TYPE.B,zIndex:650,animSheet:new ig.AnimationSheet("media/graphics/sprites/buttons/btn-toggle.png",110,57),isClicked:!1,init:function(b,c,d){
this.animSheet.width=this.animSheet.image.width;
this.animSheet.height=this.animSheet.image.height/2;
this.size.x=this.animSheet.width;
this.size.y=this.animSheet.height;
this.parent(b,c,d);
this.addAnim("up",
1,[0]);
this.addAnim("down",1,[1]);
this.currentAnim=ig.game.sessionData.music?this.anims.up:this.anims.down
},update:function(){
this.parent();
this.checkClickOnPause();
!ig.input.state("click")&&this.isClicked&&this.released();
ig.game.paused||this.kill()
},clicked:function(){
this.isClicked||(this.isClicked=!0,ig.game.sessionData.music=!ig.game.sessionData.music,ig.game.save("music",ig.game.sessionData.music),ig.game.sessionData.music?(ig.soundHandler.bgmPlayer.unmute(),ig.soundHandler.buttonChanged=!1,
this.currentAnim=this.anims.up):(ig.soundHandler.bgmPlayer.mute(),ig.soundHandler.buttonChanged=!0,this.currentAnim=this.anims.down))
},released:function(){
this.isClicked&&(this.isClicked=!1)
},checkClickOnPause:function(){
ig.game.paused&&this.ignorePause&&this.checkOverlapWithPointer()&&(ig.input.pressed("click")?this.clicked():ig.input.released("click")||(this.click=!0))
},checkOverlapWithPointer:function(){
var b=ig.game.io.getClickPos(),c=b.x,b=b.y;
return c>this.pos.x+this.size.x||c<this.pos.x||b>
this.pos.y+this.size.y||b<this.pos.y?!1:!0
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.btn-sound").requires("impact.entity").defines(function(){
EntityBtnSound=ig.Entity.extend({
size:{
x:110,y:57
},ignorePause:!0,type:ig.Entity.TYPE.B,zIndex:650,animSheet:new ig.AnimationSheet("media/graphics/sprites/buttons/btn-toggle.png",110,57),isClicked:!1,init:function(b,c,d){
this.animSheet.width=this.animSheet.image.width;
this.animSheet.height=this.animSheet.image.height/2;
this.size.x=this.animSheet.width;
this.size.y=this.animSheet.height;
this.parent(b,c,d);
this.addAnim("up",
1,[0]);
this.addAnim("down",1,[1]);
this.currentAnim=ig.game.sessionData.sound?this.anims.up:this.anims.down
},update:function(){
this.parent();
this.checkClickOnPause();
!ig.input.state("click")&&this.isClicked&&this.released();
ig.game.paused||this.kill()
},clicked:function(){
this.isClicked||(this.isClicked=!0,ig.game.sessionData.sound=!ig.game.sessionData.sound,ig.game.save("sound",ig.game.sessionData.sound),ig.game.sessionData.sound?(ig.soundHandler.sfxPlayer.unmute(),this.currentAnim=this.anims.up):
(ig.soundHandler.sfxPlayer.mute(),this.currentAnim=this.anims.down))
},released:function(){
this.isClicked&&(this.isClicked=!1)
},checkClickOnPause:function(){
ig.game.paused&&this.ignorePause&&this.checkOverlapWithPointer()&&(ig.input.pressed("click")?this.clicked():ig.input.released("click")||(this.click=!0))
},checkOverlapWithPointer:function(){
var b=ig.game.io.getClickPos(),c=b.x,b=b.y;
return c>this.pos.x+this.size.x||c<this.pos.x||b>this.pos.y+this.size.y||b<this.pos.y?!1:!0
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.btn-back").requires("game.entities.commons.common-buttons").defines(function(){
EntityBtnBack=EntityCommonButtons.extend({
size:{
x:150,y:54
},zIndex:650,type:ig.Entity.TYPE.B,ignorePause:!0,fontSize:53,animSheet:new ig.AnimationSheet("media/graphics/sprites/buttons/btn-empty3.png",150,54),text:_STRINGS.Game.Back,init:function(b,c,d){
this.animSheet.width=this.animSheet.image.width;
this.animSheet.height=this.animSheet.image.height/2;
this.size.x=this.animSheet.width;
this.size.y=
this.animSheet.height;
this.parent(b,c,d);
this.addAnim("up",1,[0]);
this.addAnim("down",1,[1]);
this.gameControl=ig.game.getEntitiesByType(EntityIngameGameControl)[0]
},update:function(){
this.parent();
this.checkClickOnPause();
this.checkOverlapWithPointer();
ig.game.paused||this.kill()
},clicked:function(){
this.parent()
},redirect:function(){
ig.game.paused&&(ig.game.paused=!ig.game.paused);
this.gameControl.state==this.gameControl.states.MENU&&this.gameControl.btnMoreGames&&_SETTINGS.MoreGames.Enabled&&ig.game.getEntitiesByType(EntityBtnMoreGames)[0].show()
},
checkClickOnPause:function(){
ig.game.paused&&this.ignorePause&&this.checkOverlapWithPointer()&&(ig.input.pressed("click")?this.clicked():ig.input.released("click")||(this.click=!0))
},checkOverlapWithPointer:function(){
var b=ig.game.io.getClickPos(),c=b.x,b=b.y;
return c>this.pos.x+this.size.x||c<this.pos.x||b>this.pos.y+this.size.y||b<this.pos.y?!1:!0
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.btn-home").requires("game.entities.commons.common-buttons").defines(function(){
EntityBtnHome=EntityCommonButtons.extend({
size:{
x:150,y:54
},zIndex:650,type:ig.Entity.TYPE.B,ignorePause:!0,fontSize:53,animSheet:new ig.AnimationSheet("media/graphics/sprites/buttons/btn-empty3.png",150,54),text:_STRINGS.Game.Home,init:function(b,c,d){
this.animSheet.width=this.animSheet.image.width;
this.animSheet.height=this.animSheet.image.height/2;
this.size.x=this.animSheet.width;
this.size.y=
this.animSheet.height;
this.parent(b,c,d);
this.addAnim("up",1,[0]);
this.addAnim("down",1,[1]);
this.gameControl=ig.game.getEntitiesByType(EntityIngameGameControl)[0]
},update:function(){
this.parent();
this.checkClickOnPause();
this.checkOverlapWithPointer();
ig.game.paused||this.kill()
},clicked:function(){
this.parent()
},redirect:function(){
ig.game.paused&&(ig.game.paused=!ig.game.paused);
this.gameControl.btnOptionSmall=!1;
this.gameControl.lvl1=!0;
this.gameControl.lvl2=!1;
this.gameControl.state=this.gameControl.states.MENU
},
checkClickOnPause:function(){
ig.game.paused&&this.ignorePause&&this.checkOverlapWithPointer()&&(ig.input.pressed("click")?this.clicked():ig.input.released("click")||(this.click=!0))
},checkOverlapWithPointer:function(){
var b=ig.game.io.getClickPos(),c=b.x,b=b.y;
return c>this.pos.x+this.size.x||c<this.pos.x||b>this.pos.y+this.size.y||b<this.pos.y?!1:!0
}
})
});
ig.baked=!0;

ig.module("game.entities.prop.prop-option-board").requires("impact.entity","game.entities.buttons.btn-music","game.entities.buttons.btn-sound","game.entities.buttons.btn-back","game.entities.buttons.btn-home").defines(function(){
EntityPropOptionBoard=ig.Entity.extend({
size:{
x:376,y:346
},type:ig.Entity.TYPE.B,ignorePause:!0,zIndex:600,musicToggle:null,soundToggle:null,btnBack:null,btnHome:null,bgAlpha:0.5,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/empty-board.png",376,346),init:function(b,
c,d){
this.animSheet.width=this.animSheet.image.width;
this.animSheet.height=this.animSheet.image.height;
this.size.x=this.animSheet.width;
this.size.y=this.animSheet.height;
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.gameControl=ig.game.getEntitiesByType(EntityIngameGameControl)[0];
this.pos.x=(ig.system.width-this.size.x)/2;
this.pos.y=(ig.system.height-this.size.y)/2;
null==this.musicToggle&&(this.musicToggle=ig.game.spawnEntity(EntityBtnMusic,this.pos.x+this.size.x/2,this.pos.y+65));
null==this.soundToggle&&
(this.soundToggle=ig.game.spawnEntity(EntityBtnSound,this.pos.x+this.size.x/2,this.pos.y+145));
this.musicToggle.pos.x=this.pos.x+0.53*this.size.x;
this.musicToggle.pos.y=this.pos.y+0.2*this.size.y;
this.soundToggle.pos.x=this.musicToggle.pos.x;
this.soundToggle.pos.y=this.musicToggle.pos.y+this.musicToggle.size.y+50;
null==this.btnBack&&(this.btnBack=ig.game.spawnEntity(EntityBtnBack,this.pos.x+120,this.pos.y+250));
this.btnBack.pos.x=this.pos.x+0.5*(this.size.x-this.btnBack.size.x);
this.btnBack.pos.y=
this.pos.y+0.72*this.size.y;
this.gameControl.state!=this.gameControl.states.MENU&&(null==this.btnHome&&(this.btnHome=ig.game.spawnEntity(EntityBtnHome,this.pos.x+200,this.pos.y+250)),this.btnBack.pos.x=this.pos.x+0.5*this.size.x-this.btnBack.size.x-10,this.btnHome.pos.x=this.btnBack.pos.x+this.btnBack.size.x+20,this.btnHome.pos.y=this.btnBack.pos.y);
ig.game.sortEntitiesDeferred();
ig.game.paused||(ig.game.paused=!ig.game.paused)
},update:function(){
this.parent();
ig.game.paused||this.kill()
},draw:function(){
ig.system.context.fillStyle=
"rgba(0, 0, 0, "+this.bgAlpha+")";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
this.parent();
var b=ig.system.context;
b.save();
b.font="70px "+fonts.font1;
b.textBaseline="alphabetic";
b.fillStyle="white";
var c=this.pos.x+(this.pos.x+this.size.x-(this.musicToggle.pos.x+this.musicToggle.size.x));
b.fillText(_STRINGS.Game.MusicCapt,c,this.musicToggle.pos.y+this.musicToggle.size.y/2+21);
b.fillText(_STRINGS.Game.SoundCapt,c,this.soundToggle.pos.y+this.soundToggle.size.y/2+21);
b.restore()
}
})
});

ig.baked=!0;

ig.module("game.entities.buttons.btn-option").requires("impact.entity","game.entities.commons.common-buttons","game.entities.prop.prop-option-board").defines(function(){
EntityBtnOption=EntityCommonButtons.extend({
size:{
x:150,y:54
},zIndex:100,optionBoard:null,animSheet:new ig.AnimationSheet("media/graphics/sprites/buttons/btn-empty2.png",150,54),text:_STRINGS.Game.Options,init:function(b,c,d){
this.animSheet.width=this.animSheet.image.width;
this.animSheet.height=this.animSheet.image.height/2;
this.size.x=
this.animSheet.width;
this.size.y=this.animSheet.height;
this.parent(b,c,d);
this.gameControl=ig.game.getEntitiesByType(EntityIngameGameControl)[0]
},update:function(){
this.parent();
this.gameControl&&(this.gameControl.state==this.gameControl.states.MENU&&!this.IN&&(this.tweenIn(),this.OUT=!1,this.IN=!0),this.gameControl.state==this.gameControl.states.GAMESTART&&!this.OUT&&(this.tweenOut(),this.IN=!1,this.OUT=!0));
ig.game.paused||(this.optionBoard=null)
},clicked:function(){
this.parent();
this.gameControl.state==
this.gameControl.states.MENU&&(null==this.optionBoard&&(this.optionBoard=ig.game.spawnEntity(EntityPropOptionBoard,50,180)),_SETTINGS.MoreGames.Enabled&&ig.game.getEntitiesByType(EntityBtnMoreGames)[0].hide())
},tweenIn:function(){
ig.global.wm||this.tween({
pos:{
x:(ig.system.width-this.size.x)/2
}
},0.8,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Elastic.EaseOut,delay:0
}).start()
},tweenOut:function(){
ig.global.wm||this.tween({
pos:{
x:ig.system.width+10
}
},0.1,{
onComplete:function(){
this.completedTween=
!0;
this.gameControl.btnOption=!1;
this.kill()
}.bind(this),easing:ig.Tween.Easing.Linear.EaseNone,delay:0
}).start()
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
ig.domHandler.addEvent(f,"mousedown",function(b){
b.preventDefault()
});
e?(ig.domHandler.attr(l,"href",c),ig.domHandler.attr(l,"target","_blank")):ig.domHandler.attr(l,"href",c);
c=ig.domHandler.create("img");
ig.domHandler.css(c,{
width:"100%",height:"100%"
});
ig.domHandler.attr(c,
"src",d);
d=Math.min(ig.sizeHandler.scaleRatioMultiplier.x,ig.sizeHandler.scaleRatioMultiplier.y);
if(ig.ua.mobile){
e=ig.domHandler.getElementById("#canvas");
e=ig.domHandler.getOffsets(e);
var p=e.left,q=e.top;
console.log(e.left);
ig.sizeHandler.disableStretchToFitOnMobileFlag?(e=Math.floor(p+this.pos.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px",q=Math.floor(q+this.pos.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px",p=Math.floor(this.size.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px",d=Math.floor(this.size.y*
ig.sizeHandler.scaleRatioMultiplier.y)+"px"):(e=Math.floor(this.pos.x*ig.sizeHandler.sizeRatio.x)+"px",q=Math.floor(this.pos.y*ig.sizeHandler.sizeRatio.y)+"px",p=Math.floor(this.size.x*ig.sizeHandler.sizeRatio.x)+"px",d=Math.floor(this.size.y*ig.sizeHandler.sizeRatio.y)+"px")
}else e=ig.domHandler.getElementById("#canvas"),e=ig.domHandler.getOffsets(e),p=e.left,q=e.top,ig.sizeHandler.enableStretchToFitOnDesktopFlag?(e=Math.floor(p+this.pos.x*ig.sizeHandler.sizeRatio.x)+"px",q=Math.floor(q+this.pos.y*
ig.sizeHandler.sizeRatio.y)+"px",p=Math.floor(this.size.x*ig.sizeHandler.sizeRatio.x)+"px",d=Math.floor(this.size.y*ig.sizeHandler.sizeRatio.y)+"px"):(e=Math.floor(p+this.pos.x*d)+"px",q=Math.floor(q+this.pos.y*d)+"px",p=Math.floor(this.size.x*d)+"px",d=Math.floor(this.size.y*d)+"px");
ig.domHandler.css(f,{
"float":"left",position:"absolute",left:e,top:q,width:p,height:d,"z-index":3
});
ig.domHandler.addEvent(f,"mousemove",ig.input.mousemove.bind(ig.input),!1);
ig.domHandler.appendChild(l,c);
ig.domHandler.appendChild(f,
l);
ig.domHandler.appendToBody(f);
ig.sizeHandler.dynamicClickableEntityDivs[b]={

};
ig.sizeHandler.dynamicClickableEntityDivs[b].width=this.size.x;
ig.sizeHandler.dynamicClickableEntityDivs[b].height=this.size.y;
ig.sizeHandler.dynamicClickableEntityDivs[b].entity_pos_x=this.pos.x;
ig.sizeHandler.dynamicClickableEntityDivs[b].entity_pos_y=this.pos.y
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.btn-more-games").requires("game.entities.commons.common-buttons","plugins.clickable-div-layer").defines(function(){
EntityBtnMoreGames=EntityCommonButtons.extend({
size:{
x:200,y:54
},clicked:!1,zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/sprites/buttons/btn-empty.png",200,54),text:_STRINGS.Game.MoreGames,init:function(b,c,d){
this.animSheet.width=this.animSheet.image.width;
this.animSheet.height=this.animSheet.image.height/2;
this.size.x=this.animSheet.width;

this.size.y=this.animSheet.height;
this.parent(b,c,d);
_SETTINGS.MoreGames.Enabled||this.kill();
this.div_layer_name=d.div_layer_name?d.div_layer_name:"more-games";
this.gameControl=ig.game.getEntitiesByType(EntityIngameGameControl)[0]
},update:function(){
this.parent();
this.gameControl&&(this.gameControl.state==this.gameControl.states.MENU&&!this.IN&&(this.tweenIn(),this.OUT=!1,this.IN=!0),this.gameControl.state==this.gameControl.states.GAMESTART&&!this.OUT&&(this.tweenOut(),this.IN=!1,this.OUT=!0))
},
clicked:function(){
this.parent();
this.clicked=!0
},tweenIn:function(){
ig.global.wm||this.tween({
pos:{
x:(ig.system.width-this.size.x)/2
}
},0.8,{
onComplete:function(){
this.canSpawnDiv=!0;
this.spawnDiv()
}.bind(this),easing:ig.Tween.Easing.Elastic.EaseOut,delay:0
}).start()
},tweenOut:function(){
ig.global.wm||this.tween({
pos:{
x:ig.system.width+10
}
},0.1,{
onComplete:function(){
this.gameControl.btnMoreGames=!1;
this.kill()
}.bind(this),easing:ig.Tween.Easing.Linear.EaseNone,delay:0
}).start()
},show:function(){
var b=
ig.domHandler.getElementById("#"+this.div_layer_name);
b&&ig.domHandler.show(b)
},hide:function(){
var b=ig.domHandler.getElementById("#"+this.div_layer_name);
b&&ig.domHandler.hide(b)
},ready:function(){
setTimeout(this.spawnDiv(),5)
},spawnDiv:function(){
this.canSpawnDiv&&(this.canSpawnDiv=!1,_SETTINGS.MoreGames.Enabled?(_SETTINGS.MoreGames.Link&&(this.link=_SETTINGS.MoreGames.Link),_SETTINGS.MoreGames.NewWindow&&(this.newWindow=_SETTINGS.MoreGames.NewWindow),this.clickableLayer=new ClickableDivLayer(this)):
this.kill())
}
})
});
ig.baked=!0;

ig.module("game.entities.items.item-title").requires("impact.entity").defines(function(){
EntityItemTitle=ig.Entity.extend({
size:{
x:450,y:220
},type:ig.Entity.TYPE.B,zIndex:50,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/item-title.png",450,220),init:function(b,c,d){
this.parent(b,c,d);
this.animSheet.width=this.animSheet.image.width;
this.animSheet.height=this.animSheet.image.height;
this.addAnim("idle",1,[0]);
this.gameControl=ig.game.getEntitiesByType(EntityIngameGameControl)[0]
},update:function(){
this.parent();

this.gameControl&&(this.gameControl.state==this.gameControl.states.MENU&&!this.IN&&(this.tweenIn(),this.OUT=!1,this.IN=!0),this.gameControl.state==this.gameControl.states.GAMESTART&&!this.OUT&&(this.tweenOut(),this.IN=!1,this.OUT=!0))
},tweenIn:function(){
ig.global.wm||this.tween({
pos:{
y:290
}
},0.8,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Elastic.EaseOut,delay:0
}).start()
},tweenOut:function(){
ig.global.wm||this.tween({
pos:{
y:-100
}
},0.1,{
onComplete:function(){
this.gameControl.mainTitle=
!1;
this.kill()
}.bind(this),easing:ig.Tween.Easing.Linear.EaseNone,delay:0
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.prop.prop-border-top").requires("impact.entity").defines(function(){
EntityPropBorderTop=ig.Entity.extend({
size:{
x:480,y:75
},type:ig.Entity.TYPE.B,zIndex:200,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/item-border-top.png",480,75),init:function(b,c,d){
this.animSheet.width=this.animSheet.image.width;
this.animSheet.height=this.animSheet.image.height;
this.size.x=this.animSheet.width;
this.size.y=this.animSheet.height;
this.parent(b,c,d);
this.addAnim("idle",1,[0]);

this.gameControl=ig.game.getEntitiesByType(EntityIngameGameControl)[0]
},update:function(){
this.parent();
this.gameControl&&(this.gameControl.state==this.gameControl.states.GAMESTART&&!this.IN&&(this.tweenIn(),this.OUT=!1,this.IN=!0),this.gameControl.state==this.gameControl.states.MENU&&!this.OUT&&(this.tweenOut(),this.IN=!1,this.OUT=!0))
},tweenIn:function(){
ig.global.wm||this.tween({
pos:{
y:0
}
},0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Linear.EaseNone,delay:0
}).start()
},tweenOut:function(){
ig.global.wm||
this.tween({
pos:{
y:-75
}
},0.3,{
onComplete:function(){
this.gameControl.topBorder=!1;
this.kill()
}.bind(this),easing:ig.Tween.Easing.Linear.EaseNone,delay:0
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.prop.prop-clock").requires("impact.entity").defines(function(){
EntityPropClock=ig.Entity.extend({
size:{
x:381,y:61
},type:ig.Entity.TYPE.B,zIndex:200,ignorePause:!0,duration:0.5,strength:2,min:2,timeOut:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/clock.png",381,61),bar:new ig.Image("media/graphics/sprites/items/bar.png"),init:function(b,c,d){
this.animSheet.width=this.animSheet.image.width;
this.animSheet.height=this.animSheet.image.height;
this.size.x=this.animSheet.width;

this.size.y=this.animSheet.height;
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.gameControl=ig.game.getEntitiesByType(EntityIngameGameControl)[0];
this.gameTimer=new ig.Timer;
this.tickTimer=new ig.Timer;
this.timeOut=!1
},update:function(){
this.parent();
this.shock();
ig.game.paused?this.gameTimer.pause():this.gameTimer.unpause();
this.gameControl.state==this.gameControl.states.MENU&&this.kill();
10>=this.gameControl.curTime&&1<=this.gameControl.curTime&&this.initShock()
},initShock:function(){
ig.game.paused||
(this.shockTimer=new ig.Timer,this.shockTimer.set(this.duration))
},resetShock:function(){
this.stopShake=!0
},shock:function(){
if(this.shockTimer&&-0.2>this.shockTimer.delta()){
var b=this.shockTimer.delta(),c=this.strength*Math.pow(-b/this.duration,2);
0.5<c&&(this.pos.x+=Math.random().map(0,1,-c,c),this.pos.y+=Math.random().map(0,1,-c,c),0<this.tickTimer.delta()&&!ig.game.paused&&(this.tickTimer.set(1),ig.soundHandler.sfxPlayer.play("clocktick")))
}-0.4<b&&(this.resetShock(),this.pos.x=this.pos.x,this.pos.y=
this.pos.y)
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
},draw:function(){
0>=this.gameControl.curTime&&!this.timeOut&&(ig.soundHandler.sfxPlayer.play("timeout"),this.timeOut=!0);
var b=ig.system.context;
if(0<=this.gameControl.curTime){
var c=this.pos.x+0.5*(this.size.x-this.bar.width)+48,d=this.pos.y+0.5*(this.size.y-
this.bar.height)-5,e=30+(this.bar.width-30)*(this.gameControl.curTime/this.gameControl.timeLimit);
1<=e&&this.bar.draw(c,d,0,0,e,this.bar.height);
0>=this.gameControl.curTime&&(this.gameControl.curTime=0)
}this.parent();
b.save();
c=this.countMin(this.gameControl.curTime);
b.font="50px "+fonts.font1;
b.fillStyle=10<this.gameControl.curTime?"white":"#fee902";
b.textAlign="center";
b.fillText(c,this.pos.x+0.55*this.size.x,this.pos.y+40-10);
b.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.prop.prop-border-bottom").requires("impact.entity","game.entities.prop.prop-clock").defines(function(){
EntityPropBorderBottom=ig.Entity.extend({
size:{
x:480,y:104
},type:ig.Entity.TYPE.B,zIndex:50,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/item-border-bottom.png",480,104),init:function(b,c,d){
this.animSheet.width=this.animSheet.image.width;
this.animSheet.height=this.animSheet.image.height;
this.size.x=this.animSheet.width;
this.size.y=this.animSheet.height;

this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.gameControl=ig.game.getEntitiesByType(EntityIngameGameControl)[0];
this.clock=ig.game.spawnEntity(EntityPropClock,this.pos.x,this.pos.y);
this.clock.pos.y=this.pos.y+0.5*(this.size.y-this.clock.size.y)+30
},update:function(){
this.parent();
this.gameControl&&(this.gameControl.state==this.gameControl.states.GAMESTART&&!this.IN&&(this.tweenIn(),this.OUT=!1,this.IN=!0),this.gameControl.state==this.gameControl.states.MENU&&!this.OUT&&(this.tweenOut(),this.IN=
!1,this.OUT=!0));
this.clock&&(this.clock.pos.x=this.pos.x+10,this.clock.pos.y=this.pos.y+71)
},tweenIn:function(){
ig.global.wm||this.tween({
pos:{
y:ig.system.height-this.size.y
}
},0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Linear.EaseNone,delay:0
}).start()
},tweenOut:function(){
ig.global.wm||this.tween({
pos:{
y:ig.system.height
}
},0.3,{
onComplete:function(){
this.gameControl.bottomBorder=!1;
this.kill()
}.bind(this),easing:ig.Tween.Easing.Linear.EaseNone,delay:0
}).start()
}
})
});

ig.baked=!0;

ig.module("game.entities.prop.prop-board").requires("impact.entity").defines(function(){
EntityPropBoard=ig.Entity.extend({
size:{
x:400,y:400
},type:ig.Entity.TYPE.B,zIndex:50,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/item-board.png",400,400),init:function(b,c,d){
this.animSheet.width=this.animSheet.image.width;
this.animSheet.height=this.animSheet.image.height;
this.size.x=this.animSheet.width;
this.size.y=this.animSheet.height;
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.gameControl=
ig.game.getEntitiesByType(EntityIngameGameControl)[0]
},update:function(){
this.parent();
this.gameControl&&(this.gameControl.state==this.gameControl.states.GAMESTART&&!this.IN&&(this.tweenIn(),this.OUT=!1,this.IN=!0),this.gameControl.state==this.gameControl.states.MENU&&!this.OUT&&(this.tweenOut(),this.IN=!1,this.OUT=!0))
},tweenIn:function(){
ig.global.wm||this.tween({
pos:{
y:this.oriPosY
}
},0.5,{
onComplete:function(){
this.gameControl.state=this.gameControl.states.GAMERUN
}.bind(this),easing:ig.Tween.Easing.Linear.EaseNone,
delay:0
}).start()
},tweenOut:function(){
ig.global.wm||this.tween({
pos:{
y:-this.size.y
}
},0.3,{
onComplete:function(){
this.gameControl.Board=!1;
this.kill()
}.bind(this),easing:ig.Tween.Easing.Linear.EaseNone,delay:0
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.prop.prop-score").requires("impact.entity").defines(function(){
EntityPropScore=ig.Entity.extend({
size:{
x:392,y:129
},type:ig.Entity.TYPE.B,zIndex:250,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/item-score.png",392,129),textTag:_STRINGS.Game.Scores,init:function(b,c,d){
this.animSheet.width=this.animSheet.image.width;
this.animSheet.height=this.animSheet.image.height;
this.size.x=this.animSheet.width;
this.size.y=this.animSheet.height;
this.parent(b,c,d);
this.addAnim("idle",
1,[0]);
this.gameControl=ig.game.getEntitiesByType(EntityIngameGameControl)[0]
},update:function(){
this.parent();
this.gameControl&&(this.gameControl.state==this.gameControl.states.GAMESTART&&!this.IN&&(this.tweenIn(),this.OUT=!1,this.IN=!0),this.gameControl.state==this.gameControl.states.MENU&&!this.OUT&&(this.tweenOut(),this.IN=!1,this.OUT=!0))
},draw:function(){
this.parent();
var b=ig.system.context;
b.save();
b.fillStyle="white";
b.textAlign="center";
b.font="50px "+fonts.font1;
var c=this.pos.x+136,d=
this.pos.y+0.21*this.size.y+15;
b.fillText(this.textTag,c,d);
b.fillText(_STRINGS.Game.Targets,c,d+176);
b.font="60px "+fonts.font1;
b.textAlign="left";
b.fillText(this.gameControl.score,this.pos.x+0.3*this.size.x,d-15+18);
b.font="70px "+fonts.font1;
b.textAlign="right";
b.fillText(_STRINGS.Game.LevelCapt+" "+this.gameControl.level,this.pos.x+this.size.x-30,this.pos.y+40+56);
b.restore()
},tweenIn:function(){
ig.global.wm||this.tween({
pos:{
y:10
}
},0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Linear.EaseNone,
delay:0
}).start()
},tweenOut:function(){
ig.global.wm||this.tween({
pos:{
y:-129
}
},0.2,{
onComplete:function(){
this.gameControl.propScore=!1;
this.kill()
}.bind(this),easing:ig.Tween.Easing.Linear.EaseNone,delay:0
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.effects.spark").requires("impact.entity").defines(function(){
EntitySpark=ig.Entity.extend({
size:{
x:64,y:64
},animSheet:new ig.AnimationSheet("media/graphics/sprites/effect/spark.png",64,64),init:function(b,c,d){
this.animSheet.width=this.animSheet.image.width/5;
this.animSheet.height=this.animSheet.image.height;
this.size.x=this.animSheet.width;
this.size.y=this.animSheet.height;
this.parent(b,c,d);
this.addAnim("spark",0.03,[0,1,2,3,4])
},update:function(){
this.parent();
this.currentAnim==
this.anims.spark&&this.currentAnim.loopCount&&this.kill()
}
})
});
ig.baked=!0;

ig.module("game.entities.effects.bomb").requires("impact.entity").defines(function(){
EntityBomb=ig.Entity.extend({
size:{
x:64,y:64
},offset:{
x:0,y:0
},animSheet:new ig.AnimationSheet("media/graphics/sprites/effect/bomb-effect.png",192,192),init:function(b,c,d){
this.animSheet.width=this.animSheet.image.width;
this.animSheet.height=this.animSheet.image.height/5;
this.size.x=this.animSheet.width;
this.size.y=this.animSheet.height;
this.parent(b,c,d);
this.addAnim("bomb",0.05,[0,1,2,3,4]);
this.gameControl=ig.game.getEntitiesByType(EntityIngameGameControl)[0];

this.pos.x+=(this.gameControl.tileSize.x-this.size.x)/2;
this.pos.y+=(this.gameControl.tileSize.y-this.size.y)/2
},update:function(){
this.parent();
this.currentAnim==this.anims.bomb&&this.currentAnim.loopCount&&this.kill()
}
})
});
ig.baked=!0;

ig.module("game.entities.prop.prop-target-board").requires("impact.entity").defines(function(){
EntityPropTargetBoard=ig.Entity.extend({
size:{
x:376,y:346
},type:ig.Entity.TYPE.B,ignorePause:!0,zIndex:600,clicked:!1,bgAlpha:0.5,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/empty-board.png",376,346),item0:new ig.Image("media/graphics/sprites/items/ch-ball-springkles.png"),item1:new ig.Image("media/graphics/sprites/items/purple.png"),item2:new ig.Image("media/graphics/sprites/items/ch-oval.png"),
item3:new ig.Image("media/graphics/sprites/items/yellow.png"),item4:new ig.Image("media/graphics/sprites/items/ch-square-stripes.png"),item5:new ig.Image("media/graphics/sprites/items/green.png"),item6:new ig.Image("media/graphics/sprites/items/orange.png"),item7:new ig.Image("media/graphics/sprites/items/purple-stripes.png"),item8:new ig.Image("media/graphics/sprites/items/ch-ball-stripes.png"),item9:new ig.Image("media/graphics/sprites/items/ch-square-2x.png"),init:function(b,c,d){
this.animSheet.width=
this.animSheet.image.width;
this.animSheet.height=this.animSheet.image.height;
this.size.x=this.animSheet.width;
this.size.y=this.animSheet.height;
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.pos.y=-this.size.y;
this.pos.x=(ig.system.width-this.size.x)/2;
this.tweenIn();
ig.soundHandler.sfxPlayer.play("board");
this.gameControl=ig.game.getEntitiesByType(EntityIngameGameControl)[0];
this.gameControl.gameStart=!1;
ig.game.paused||(ig.game.paused=!ig.game.paused,this.gameControl.gameStart=!1)
},update:function(){
this.parent();

ig.input.pressed("click")&&ig.game.paused&&this.clicked&&(this.clicked=!1,this.tweenOut())
},tweenIn:function(){
ig.global.wm||this.tween({
pos:{
y:(ig.system.height-this.size.y)/2
}
},1,{
onComplete:function(){
this.clicked=!0
}.bind(this),easing:ig.Tween.Easing.Elastic.EaseOut,delay:0
}).start()
},tweenOut:function(){
ig.global.wm||this.tween({
pos:{
y:-this.size.y
}
},0.6,{
onComplete:function(){
this.gameControl.isFinishedChecking=!0;
ig.game.paused=!ig.game.paused;
this.gameControl.gameStart=!0;
this.gameControl.isFinishedChecking=
!0;
this.gameControl.isDragging=!1;
this.kill()
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut,delay:0
}).start()
},draw:function(){
ig.system.context.fillStyle="rgba(0, 0, 0, "+this.bgAlpha+")";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
this.parent();
var b=ig.system.context;
b.save();
var c=this.pos.x+this.size.x/2,d=this.pos.y+0.13*this.size.y+56;
b.font="70px "+fonts.font1;
b.textAlign="center";
b.fillStyle="white";
b.fillText(_STRINGS.Game.LevelCapt+" "+this.gameControl.level,
c,d);
b.font="50px "+fonts.font1;
b.fillText(_STRINGS.Game.CollectCandies,c,d+21+80+40);
for(var e=this.gameControl.itemIds.length,c=this.pos.x+this.size.x/2,f=parseInt(e/2),d=this.gameControl.tileSize.x,f=f*d+20*(f-1),e=1==e%2?-(f+0.5*d+20):-(f+10),f=0;
f<this.gameControl.itemIds.length;
f++){
var l=this["item"+this.gameControl.itemIds[f]];
l.draw(c+e+f*(d+20)+0.5*(d-l.width),this.pos.y+0.48*this.size.y)
}b.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.prop.item").requires("impact.entity","game.entities.effects.spark","game.entities.effects.bomb","game.entities.prop.prop-target-board").defines(function(){
EntityItem=ig.Entity.extend({
zIndex:100,type:ig.Entity.TYPE.B,candyBonus:10,thisScale:!1,waitTimer:new ig.Timer,initialScale:{
x:1,y:1
},targetScale:{
x:1,y:1
},currentScale:{
x:1,y:1
},scaleIncrements:0.025,scaleAxis:{
xAxis:!1,yAxis:!1
},changeSize:!0,itemObject:[{
animSheet:new ig.AnimationSheet("media/graphics/sprites/items/ch-ball-springkles.png",
64,64),frameArray:[0],loop:!1,canChain:!0
},{
animSheet:new ig.AnimationSheet("media/graphics/sprites/items/purple.png",64,64),frameArray:[0],loop:!1,canChain:!0
},{
animSheet:new ig.AnimationSheet("media/graphics/sprites/items/ch-oval.png",64,64),frameArray:[0],loop:!1,canChain:!0
},{
animSheet:new ig.AnimationSheet("media/graphics/sprites/items/yellow.png",64,64),frameArray:[0],loop:!1,canChain:!0
},{
animSheet:new ig.AnimationSheet("media/graphics/sprites/items/ch-square-stripes.png",64,64),frameArray:[0],
loop:!1,canChain:!0
},{
animSheet:new ig.AnimationSheet("media/graphics/sprites/items/green.png",64,64),frameArray:[0],loop:!1,canChain:!0
},{
animSheet:new ig.AnimationSheet("media/graphics/sprites/items/orange.png",64,64),frameArray:[0],loop:!1,canChain:!0
},{
animSheet:new ig.AnimationSheet("media/graphics/sprites/items/purple-stripes.png",64,64),frameArray:[0],loop:!1,canChain:!0
},{
animSheet:new ig.AnimationSheet("media/graphics/sprites/items/ch-ball-stripes.png",64,64),frameArray:[0],loop:!1,canChain:!0
},
{
animSheet:new ig.AnimationSheet("media/graphics/sprites/items/ch-square-2x.png",64,64),frameArray:[0],loop:!1,canChain:!0
},{
animSheet:new ig.AnimationSheet("media/graphics/sprites/items/bomb.png",64,64),frameArray:[0],loop:!1,canChain:!1
}],posOffset:0,gridCoords:{
x:0,y:0
},offset:{
x:0,y:0
},isDragging:!1,isUpdated:!1,isMatched:!1,init:function(b,c,d){
this.parent(b,c,d);
this.gameControl=ig.game.getEntitiesByType(EntityIngameGameControl)[0];
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
0>=
this.gridCoords.x&&(this.gridCoords.x=0);
0>=this.gridCoords.y&&(this.gridCoords.y=0);
this.parent(b,c,d);
this.size.x-=2*this.offset.x;
this.size.y-=2*this.offset.y;
this.pos.x+=this.posOffset;
this.pos.y+=this.posOffset;
this.animSheet=this.itemObject[this.item].animSheet;
this.animSheet.width=this.animSheet.image.width;
this.animSheet.height=this.animSheet.image.height;
this.addAnim("idle",1,[0],!0);
this.currentAnim=this.anims.idle;
this.waitTimer.set();
this.mother.amount[this.originalID]++;
10<=this.item&&
this.mother.powerUpsSpawned++;
10>this.item&&this.setScale(1E-4,1E-4)
},update:function(){
this.parent();
ig.input.state("click")||this.released();
if(this.mother)if(this.mother.gameEnded)if(this.ignoreEnd)this.parent();
else return;
else this.parent();
else this.parent();
if(this.pointer.hoveringItem===this&&this.mother.inMassacreMode){
if(9>this.item||9===this.item)return this.mother.hovering=this.item;
this.mother.hovering=null
}else{
if(this.isDragging){
var b=this.offsetToMouse.x+this.pointer.pos.x,c=this.offsetToMouse.y+
this.pointer.pos.y;
this.pos.x=this.pointer.pos.x+0.5*this.pointer.size.x-0.5*this.size.x;
this.pos.y=this.pointer.pos.y+0.5*this.pointer.size.y-0.5*this.size.y;
if(b<this.mother.gridPos.x)this.pos.x=this.mother.gridPos.x;
else if(b>this.mother.gridPos.x+this.mother.tileSize.x*(this.mother.gridSize.x-1)+2*this.posOffset)this.pos.x=this.mother.gridPos.x+this.mother.tileSize.x*(this.mother.gridSize.x-1)+2*this.posOffset;
else if(b<this.mother.gridPos.x+this.mother.tileSize.x*(this.gridCoords.x-1)+2*this.posOffset)this.pos.x=
this.mother.gridPos.x+this.mother.tileSize.x*(this.gridCoords.x-1)+2*this.posOffset;
else if(b>this.mother.gridPos.x+this.mother.tileSize.x*(this.gridCoords.x+1)+2*this.posOffset)this.pos.x=this.mother.gridPos.x+this.mother.tileSize.x*(this.gridCoords.x+1)+2*this.posOffset;
else if(b<this.mother.gridPos.x+this.mother.tileSize.x*(this.gridCoords.x-0.25)+2*this.posOffset){
if(c<this.mother.gridPos.y+this.mother.tileSize.y*(this.gridCoords.y-0.25)+2*this.posOffset||c>this.mother.gridPos.y+this.mother.tileSize.y*
(this.gridCoords.y+0.25)+2*this.posOffset)this.pos.x=this.mother.gridPos.x+this.mother.tileSize.x*this.gridCoords.x+2*this.posOffset
}else if(b>this.mother.gridPos.x+this.mother.tileSize.x*(this.gridCoords.x+0.25)+2*this.posOffset){
if(c<this.mother.gridPos.y+this.mother.tileSize.y*(this.gridCoords.y-0.25)+2*this.posOffset||c>this.mother.gridPos.y+this.mother.tileSize.y*(this.gridCoords.y+0.25)+2*this.posOffset)this.pos.x=this.mother.gridPos.x+this.mother.tileSize.x*this.gridCoords.x+2*this.posOffset
}else this.pos.x=
b;
if(c<this.mother.gridPos.y)this.pos.y=this.mother.gridPos.y;
else if(c>this.mother.gridPos.y+this.mother.tileSize.y*(this.mother.gridSize.y-1)+2*this.posOffset)this.pos.y=this.mother.gridPos.y+this.mother.tileSize.y*(this.mother.gridSize.y-1)+2*this.posOffset;
else if(c<this.mother.gridPos.y+this.mother.tileSize.y*(this.gridCoords.y-1)+2*this.posOffset)this.pos.y=this.mother.gridPos.y+this.mother.tileSize.y*(this.gridCoords.y-1)+2*this.posOffset;
else if(c>this.mother.gridPos.y+this.mother.tileSize.y*
(this.gridCoords.y+1)+2*this.posOffset)this.pos.y=this.mother.gridPos.y+this.mother.tileSize.y*(this.gridCoords.y+1)+2*this.posOffset;
else if(c<this.mother.gridPos.y+this.mother.tileSize.y*(this.gridCoords.y-0.5)+2*this.posOffset){
if(b<this.mother.gridPos.x+this.mother.tileSize.x*(this.gridCoords.x-0.5)+2*this.posOffset||b>this.mother.gridPos.x+this.mother.tileSize.x*(this.gridCoords.x+0.5)+2*this.posOffset)this.pos.y=this.mother.gridPos.y+this.mother.tileSize.y*this.gridCoords.y+2*this.posOffset
}else if(c>
this.mother.gridPos.y+this.mother.tileSize.y*(this.gridCoords.y+0.5)+2*this.posOffset){
if(b<this.mother.gridPos.x+this.mother.tileSize.x*(this.gridCoords.x-0.5)+2*this.posOffset||b>this.mother.gridPos.x+this.mother.tileSize.x*(this.gridCoords.x+0.5)+2*this.posOffset)this.pos.y=this.mother.gridPos.y+this.mother.tileSize.y*this.gridCoords.y+2*this.posOffset
}else this.pos.y=c;
if(b<this.mother.gridPos.x+this.mother.tileSize.x*(this.gridCoords.x-0.5)+2*this.posOffset&&c<this.mother.gridPos.y+this.mother.tileSize.y*
(this.gridCoords.y-0.5)+2*this.posOffset||b<this.mother.gridPos.x+this.mother.tileSize.x*(this.gridCoords.x-0.5)+2*this.posOffset&&c>this.mother.gridPos.y+this.mother.tileSize.y*(this.gridCoords.y+0.5)+2*this.posOffset||b>this.mother.gridPos.x+this.mother.tileSize.x*(this.gridCoords.x+0.5)+2*this.posOffset&&c<this.mother.gridPos.y+this.mother.tileSize.y*(this.gridCoords.y-0.5)+2*this.posOffset||b>this.mother.gridPos.x+this.mother.tileSize.x*(this.gridCoords.x+0.5)+2*this.posOffset&&c>this.mother.gridPos.y+
this.mother.tileSize.y*(this.gridCoords.y+0.5)+2*this.posOffset)this.pos.x=this.mother.gridPos.x+this.mother.tileSize.x*this.gridCoords.x+2*this.posOffset,this.pos.y=this.mother.gridPos.y+this.mother.tileSize.y*this.gridCoords.y+2*this.posOffset,this.released();
this.mother.lastDrag=this;
this.mother.lastDragGridPos=this.gridCoords;
this.mother.checkTilePos(this)
}else this.doDrop&&this.mother.matchTimer&&(b=this.mother.matchTimer.delta(),this.mother.isFinishedChecking=!1,0.1<b?this.isNewPiece=this.doDrop=
!1:0.03<b&&null===this.mother.grid[this.gridCoords.y][this.gridCoords.x]&&(this.mother.grid[this.gridCoords.y][this.gridCoords.x]=this,b=this.gridCoords.y*this.mother.tileSize.y+this.mother.gridPos.y+this.posOffset,this.mother.isMoving=this,this.tween({
pos:{
y:b
}
},(b-this.pos.y)/(this.size.y+2*this.offset.y)/8,{
onComplete:function(){
this.mother.isMoving=null;
this.mother.dropCount-=1;
0===this.mother.dropCount&&(this.playDropSound=!1);
this.mother.isFinishedChecking=!0
}.bind(this)
}).start()));
if(10<=
this.originalID&&this.isTriggering&&!this.isTriggered&&(this.offset.x+=Math.random(),this.offset.x-=Math.random(),0>this.offset.x||2<this.offset.x))this.offset.x=1;
10==this.item&&(0.9<=this.scale.x&&this.changeSize&&(this.setScale(),this.scale.x-=0.01,this.scale.y-=0.01),1.1>=this.scale.x&&!this.changeSize&&(this.setScale(),this.scale.x+=0.01,this.scale.y+=0.01),0.9>=this.scale.x&&(this.changeSize=!1),1.11<=this.scale.x&&(this.changeSize=!0),0.9>=this.scale.y&&(this.scale.y+=0.01));
10>this.item&&
1>this.scale.x&&(this.setScale(),this.scale.x+=0.07,this.scale.y+=0.07);
!0==this.changeLevel&&0.9999<=this.scale.x&&!ig.game.paused&&(0==ig.game.getEntitiesByType(EntityPropTargetBoard).length&&ig.game.spawnEntity(EntityPropTargetBoard,50,600),this.changeLevel=!1)
}
},clicked:function(){
if(!this.changeLevel&&!0==this.gameControl.gameStart&&!0==this.gameControl.isFinishedChecking&&!1==this.gameControl.isDragging&&!this.doDrop&&null==this.mother.matchTimer){
if(!ig.game.paused)if(10>this.item)this.mother.confirmHovering!==
this.item||this.mother.confirmHovering!==this.mother.hovering?(this.mother.confirmHovering=this.item,this.mother.canSelect=!1):this.mother.canSelect=this.mother.confirmHovering==this.item&&this.mother.confirmHovering==this.mother.hovering?!0:!1;
else if(10==this.item){
if(this.mother.confirmHovering!==this.item||this.mother.confirmHovering!==this.mother.hovering)0==ig.game.getEntitiesByType(EntityBomb).length&&ig.game.spawnEntity(EntityBomb,this.pos.x,this.pos.y,{
zIndex:this.zIndex+1
}),ig.soundHandler.sfxPlayer.play("bomb"),
this.triggerPowerUp(),this.startTime=null,this.isDragging=!1,this.mother.isDragging=!1,this.mother.startMakeMove();
return
}!this.mother.isDragging&&!this.mother.ending&&(this.offsetToMouse={
x:this.pos.x-this.pointer.pos.x,y:this.pos.y-this.pointer.pos.y
},this.isDragging=!0,this.mother.isDragging=this,this.zIndex+=50,ig.game.sortEntitiesDeferred())
}
},released:function(){
if(this.isDragging){
this.mother.checkTilePos(this);
try{
this.mother.isFinishedChecking=!0
}catch(b){
console.log(b)
}this.isDragging=!1;

this.mother.isDragging=!1;
this.pos.x=this.gridCoords.x*this.mother.tileSize.x+this.mother.gridPos.x+this.posOffset;
this.pos.y=this.gridCoords.y*this.mother.tileSize.y+this.mother.gridPos.y+this.posOffset;
this.zIndex-=50;
this.isUpdated&&(this.mother.startMakeMove(),this.isUpdated=!1)
}
},kill:function(){
this.parent();
this.gameControl.hintTimer.reset();
this.mother.amount[this.originalID]--;
this.spark=ig.game.spawnEntity(EntitySpark,this.pos.x,this.pos.y);
10==this.item&&(this.mother.isFinishedChecking=
!0,this.mother.gameStart=!0,this.mother.canSelect=!0);
if(!1==this.gameControl.isReseting){
this.gameControl.score+=this.candyBonus;
for(var b=0;
b<this.gameControl.itemIds.length;
b++)this.originalID==this.gameControl.itemIds[b]&&this.gameControl.items[b]&&(this.gameControl.items[b].targetCount--,this.gameControl.candies[b]--)
}
},matchOther:function(b,c){
0<=b&&b<this.mother.gridSize.y&&0<=c&&c<this.mother.gridSize.x&&9>=this.mother.grid[b][c].originalID&&(this.mother.grid[b][c].item=this.item,this.mother.grid[b][c].isMatched=
!0)
},triggerPowerUp:function(){
this.mother.matchChain=0;
if(!(9>this.item)&&!this.isTriggered&&(this.isTriggered=!0,10<=this.item)){
for(var b=this.gridCoords.y-1;
b<this.gridCoords.y+2;
++b)for(var c=this.gridCoords.x-1;
c<this.gridCoords.x+2;
++c)this.matchOther(b,c,this.item);
this.isMatched=!0
}
},draw:function(){
if(this.isNewPiece&&this.mother.matchTimer){
var b=this.mother.matchTimer.delta();
if(-0.1<b)ig.system.context.globalAlpha=1+10*b;
else return
}else if(this.killTimer){
b=this.killTimer.delta();
if(0<
b){
this.killTimer=null;
this.kill();
return
}ig.system.context.globalAlpha=-0.125<b?8*-b:1
}else if(this.mother.doDrawOverlay||this.mother.overlayTimer)ig.system.context.globalAlpha=this.mother.overlayTimer?this.mother.doDrawOverlay?0.5-2*this.mother.overlayTimer.delta():1+2*this.mother.overlayTimer.delta():0.5;
this.parent();
ig.system.context.globalAlpha=1
},_checkScale:function(){
this.scaleAxis.yAxis&&this.scaleAxis.xAxis?this.setScale(this.currentScale.x,this.currentScale.y):this.scaleAxis.yAxis?this.setScale(1,
this.currentScale.y):this.scaleAxis.xAxis?this.setScale(this.currentScale.x,1):this.setScale(this.currentScale.x,this.currentScale.y)
},onCompleteScaleX:function(){

},onCompleteScaleY:function(){

},checkIfNeedToScale:function(){
if(this.targetScale.x>this.initialScale.x)if(this.currentScale.x<this.targetScale.x)this.currentScale.x+=this.scaleIncrements;
else this.onCompleteScaleX();
else if(this.currentScale.x>this.targetScale.x)this.currentScale.x-=this.scaleIncrements;
else this.onCompleteScaleX();
this._checkScale();

if(this.targetScale.y>this.initialScale.y)if(this.currentScale.y<this.targetScale.y)this.currentScale.y+=this.scaleIncrements;
else this.onCompleteScaleY();
else if(this.currentScale.y>this.targetScale.y)this.currentScale.y-=this.scaleIncrements;
else this.onCompleteScaleY();
this._checkScale()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.btn-option-small").requires("impact.entity","game.entities.prop.prop-option-board").defines(function(){
EntityBtnOptionSmall=ig.Entity.extend({
size:{
x:60,y:60
},type:ig.Entity.TYPE.B,zIndex:100,optionBoard:null,animSheet:new ig.AnimationSheet("media/graphics/sprites/buttons/btn-option-small.png",60,60),init:function(b,c,d){
this.animSheet.width=this.animSheet.image.width;
this.animSheet.height=this.animSheet.image.height;
this.size.x=this.animSheet.width;
this.size.y=this.animSheet.height;

this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.gameControl=ig.game.getEntitiesByType(EntityIngameGameControl)[0]
},update:function(){
this.parent();
this.candy=ig.game.getEntitiesByType(EntityItem)[0];
this.gameControl.state==this.gameControl.states.MENU&&this.kill();
ig.game.paused||(this.optionBoard=null)
},clicked:function(){
!ig.game.paused&&!0==this.gameControl.isFinishedChecking&&(ig.soundHandler.sfxPlayer.play("click"),null==this.optionBoard&&(this.optionBoard=ig.game.spawnEntity(EntityPropOptionBoard,
50,180)))
}
})
});
ig.baked=!0;

ig.module("game.entities.prop.targets").requires("impact.entity").defines(function(){
EntityTargets=ig.Entity.extend({
size:{
x:48,y:48
},zIndex:300,itemType:0,types:{
item0:0,item1:1,item2:2,item3:3,item4:4,item5:5,item6:6,item7:7,item8:8,item9:9
},item0:new ig.Image("media/graphics/sprites/items/ch-ball-springkles.png"),item1:new ig.Image("media/graphics/sprites/items/purple.png"),item2:new ig.Image("media/graphics/sprites/items/ch-oval.png"),item3:new ig.Image("media/graphics/sprites/items/yellow.png"),item4:new ig.Image("media/graphics/sprites/items/ch-square-stripes.png"),
item5:new ig.Image("media/graphics/sprites/items/green.png"),item6:new ig.Image("media/graphics/sprites/items/orange.png"),item7:new ig.Image("media/graphics/sprites/items/purple-stripes.png"),item8:new ig.Image("media/graphics/sprites/items/ch-ball-stripes.png"),item9:new ig.Image("media/graphics/sprites/items/ch-square-2x.png"),checkOK:new ig.Image("media/graphics/sprites/items/check-ok.png"),init:function(b,c,d){
this.parent(b,c,d);
this.gameControl=ig.game.getEntitiesByType(EntityIngameGameControl)[0];

this.image=this["item"+this.itemType]
},update:function(){
this.parent();
this.gameControl.state==this.gameControl.states.MENU&&(this.gameControl.targetCandy=!1,this.kill());
this.changeLevel&&(this.changeLevel=!1,this.kill())
},draw:function(){
this.parent();
var b=ig.system.context;
b.save();
var c=this.pos.y+0.5*(this.size.y-this.image.height);
this.image.draw(this.pos.x+0.5*(this.size.x-this.image.width),c);
if(this.gameControl.targetCandy){
var d=this.targetCount;
if(0<d){
var e=this.pos.x,c=c+this.image.height-
10-10;
b.font="50px "+fonts.font1;
b.fillStyle="white";
b.fillText(d,e,c)
}else this.checkOK.draw(this.pos.x,c+this.image.height-this.checkOK.height-5)
}b.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.prop.prop-end-board").requires("impact.entity").defines(function(){
EntityPropEndBoard=ig.Entity.extend({
size:{
x:376,y:346
},type:ig.Entity.TYPE.B,ignorePause:!0,zIndex:600,isEnd:!1,bgAlpha:0.5,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/empty-board.png",376,346),init:function(b,c,d){
this.animSheet.width=this.animSheet.image.width;
this.animSheet.height=this.animSheet.image.height;
this.size.x=this.animSheet.width;
this.size.y=this.animSheet.height;
this.parent(b,
c,d);
this.addAnim("idle",1,[0]);
this.tweenIn();
this.gameControl=ig.game.getEntitiesByType(EntityIngameGameControl)[0];
this.candy=ig.game.getEntitiesByType(EntityItem)[0];
ig.game.sortEntitiesDeferred();
ig.game.paused||(ig.game.paused=!ig.game.paused);
ig.soundHandler.sfxPlayer.play("board")
},update:function(){
this.parent();
ig.input.pressed("click")&&ig.game.paused&&this.isEnd&&(this.gameControl.isFinishedChecking=!0,this.gameControl.gameStart=!0,this.gameControl.isDragging=!1,this.gameControl.matchTimer=
null,this.candy.doDrop=!1,this.candy.changeLevel=!1,ig.game.paused=!ig.game.paused,this.gameControl.state=this.gameControl.states.MENU,this.gameControl.gameStart=!0,this.kill())
},tweenIn:function(){
if(!ig.global.wm){
var b=(ig.system.height-this.size.y)/2;
this.pos.y=-this.size.y;
this.pos.x=(ig.system.width-this.size.x)/2;
this.tween({
pos:{
y:b
}
},1.2,{
onComplete:function(){
this.isEnd=!0
}.bind(this),easing:ig.Tween.Easing.Elastic.EaseOut,delay:0
}).start()
}
},tweenOut:function(){
ig.global.wm||this.tween({
pos:{
y:-this.size.y
}
},
1,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Elastic.EaseOut,delay:0
}).start()
},draw:function(){
ig.system.context.fillStyle="rgba(0, 0, 0, "+this.bgAlpha+")";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
this.parent();
var b=ig.system.context;
b.save();
b.font="70px "+fonts.font1;
b.textAlign="center";
b.textBaseline="alphabetic";
b.fillStyle="white";
var c=this.pos.y+160+56;
b.fillText(_STRINGS.Game.GameOverCapt,this.pos.x+this.size.x/2,c);
b.font="50px "+fonts.font1;
b.textAlign=
"left";
var d=this.pos.x+160,c=c+14+40+70;
b.fillText(_STRINGS.Game.LevelCapt,d,c);
var e=c+50+50;
b.fillText(_STRINGS.Game.ScoreCapt,d,e);
b.textAlign="right";
d=this.pos.x+this.size.x-160;
b.fillText(this.gameControl.level,d,c);
b.fillText(this.gameControl.score,d,e);
b.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.items.item-board-noMove").requires("impact.entity").defines(function(){
EntityItemBoardNoMove=ig.Entity.extend({
size:{
x:480,y:140
},type:ig.Entity.TYPE.B,ignorePause:!0,zIndex:600,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/item-board-midle.png",480,140),init:function(b,c,d){
this.animSheet.width=this.animSheet.image.width;
this.animSheet.height=this.animSheet.image.height;
this.size.x=this.animSheet.width;
this.size.y=this.animSheet.height;
this.parent(b,c,d);

this.addAnim("idle",1,[0]);
ig.game.sortEntitiesDeferred();
ig.game.paused||(ig.game.paused=!ig.game.paused);
if(this.gameControl=ig.game.getEntitiesByType(EntityIngameGameControl)[0])this.gameControl.gameStart=!1;
this.tweenIn()
},update:function(){
this.parent()
},tweenIn:function(){
var b=(ig.system.height-this.size.y)/2;
this.pos.y=-this.size.y;
this.tween({
pos:{
y:b
}
},1,{
onComplete:function(){
this.tweenOut()
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut,delay:0
}).start()
},tweenOut:function(){
this.tween({
pos:{
y:-this.size.y
}
},
0.8,{
onComplete:function(){
this.gameControl.hintTimer.reset();
this.gameControl.isFinishedChecking=!0;
ig.game.paused&&(this.gameControl.gameStart=!0,this.gameControl.isFinishedChecking=!0,this.gameControl.isDragging=!1,ig.game.paused=!ig.game.paused);
this.gameControl.resetGrid();
this.kill()
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseIn,delay:0.5
}).start()
},draw:function(){
this.parent();
var b=ig.system.context;
b.save();
b.font="60px "+fonts.font1;
b.textAlign="center";
b.textBaseline="alphabetic";

b.fillStyle="white";
b.fillText(_STRINGS.Game.NoMoves,this.pos.x+this.size.x/2,this.pos.y+this.size.y/2);
b.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.effects.hint").requires("impact.entity").defines(function(){
EntityHint=ig.Entity.extend({
size:{
x:70,y:70
},zIndex:200,offset:{
x:0,y:0
},angle:0,animSheet:new ig.AnimationSheet("media/graphics/sprites/effect/hint.png",70,70),init:function(b,c,d){
this.animSheet.width=this.animSheet.image.width;
this.animSheet.height=this.animSheet.image.height/5;
this.size.x=this.animSheet.width;
this.size.y=this.animSheet.height;
this.parent(b,c,d);
this.addAnim("idle",0.1,[0,1,2,3,4,3,2,1]);
this.pos.x-=
this.size.x/2;
this.pos.y-=this.size.y/2;
this.gameControl=ig.game.getEntitiesByType(EntityIngameGameControl)[0]
},update:function(){
this.parent();
this.gameControl.state!=this.gameControl.states.GAMERUN&&this.kill()
},changeAngle:function(){
this.angle=90
},draw:function(){
var b=ig.system.context;
b.save();
b.translate(ig.system.getDrawPos(this.pos.x+this.size.x/2),ig.system.getDrawPos(this.pos.y+this.size.y/2));
var c=this.angle.toRad();
b.rotate(c);
this.currentAnim.draw(-this.animSheet.width/2,this.animSheet.height/
2);
b.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.prop.prop-board-score").requires("game.entities.commons.common-storage","game.entities.buttons.btn-back").defines(function(){
EntityPropBoardScore=EntityCommonStorage.extend({
size:{
x:376,y:346
},type:ig.Entity.TYPE.B,ignorePause:!0,zIndex:600,isEnd:!1,bgAlpha:0.5,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/empty-board.png",376,346),init:function(b,c,d){
this.animSheet.width=this.animSheet.image.width;
this.animSheet.height=this.animSheet.image.height;
this.size.x=
this.animSheet.width;
this.size.y=this.animSheet.height;
this.parent(b,c,d);
this.pos.x=(ig.system.width-this.size.x)/2;
this.pos.y=(ig.system.height-this.size.y)/2;
this.addAnim("idle",1,[0]);
this.gameControl=ig.game.getEntitiesByType(EntityIngameGameControl)[0];
ig.game.paused||(ig.game.paused=!ig.game.paused);
ig.soundHandler.sfxPlayer.play("board");
this.btnBack=ig.game.spawnEntity(EntityBtnBack,this.pos.x+110,this.pos.y+260);
ig.game.sortEntitiesDeferred()
},update:function(){
this.parent();
ig.game.paused?
(this.btnBack.pos.x=this.pos.x+0.5*(this.size.x-this.btnBack.size.x),this.btnBack.pos.y=this.pos.y+this.size.y-this.btnBack.size.y-100):(this.gameControl.gameStart=!0,this.gameControl.isFinishedChecking=!0,this.gameControl.isDragging=!1,this.kill())
},draw:function(){
ig.system.context.fillStyle="rgba(0, 0, 0, "+this.bgAlpha+")";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
this.parent();
var b=ig.system.context;
b.save();
b.font="75px "+fonts.font1;
b.textAlign="center";
b.fillStyle=
"white";
var c=this.pos.x+0.4*this.size.x,d=this.pos.y+0.13*this.size.y+60,e=b.measureText(_STRINGS.Game.HighScores).width;
b.fillText(_STRINGS.Game.HighScores,c,d);
var f=this.pos.x+0.8*this.size.x,l=b.measureText(_STRINGS.Game.Level).width;
b.fillText(_STRINGS.Game.Level,f,d);
b.font="60px "+fonts.font1;
b.textAlign="left";
for(var p=1;
4>=p;
p++){
var q=d-10+48+80*p;
b.fillText(p+".",this.pos.x+0.1*this.size.x,q);
var g=p-1;
0==g&&(g="");
var m=ig.game.sessionData[this["TOTALSCORECANDY"+g]],g=ig.game.sessionData[this["LEVEL"+
g]];
m||(m=". . . . . . .",g=". . .");
b.fillText(m,c-e/2+40,q);
b.fillText(g,f-l/2+40,q)
}b.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.btn-score").requires("impact.entity","game.entities.commons.common-buttons","game.entities.prop.prop-option-board","game.entities.prop.prop-board-score").defines(function(){
EntityBtnScore=EntityCommonButtons.extend({
size:{
x:150,y:54
},zIndex:100,optionBoard:null,animSheet:new ig.AnimationSheet("media/graphics/sprites/buttons/btn-empty2.png",150,54),text:_STRINGS.Game.Scores,init:function(b,c,d){
this.animSheet.width=this.animSheet.image.width;
this.animSheet.height=this.animSheet.image.height/
2;
this.size.x=this.animSheet.width;
this.size.y=this.animSheet.height;
this.parent(b,c,d);
this.gameControl=ig.game.getEntitiesByType(EntityIngameGameControl)[0]
},update:function(){
this.parent();
this.gameControl&&(this.gameControl.state==this.gameControl.states.MENU&&!this.IN&&(this.tweenIn(),this.OUT=!1,this.IN=!0),this.gameControl.state==this.gameControl.states.GAMESTART&&!this.OUT&&(this.tweenOut(),this.IN=!1,this.OUT=!0));
ig.game.paused||(this.optionBoard=null)
},clicked:function(){
this.parent();

this.gameControl.state==this.gameControl.states.MENU&&(null==this.optionBoard&&(this.optionBoard=ig.game.spawnEntity(EntityPropBoardScore,50,180)),_SETTINGS.MoreGames.Enabled&&ig.game.getEntitiesByType(EntityBtnMoreGames)[0].hide())
},tweenIn:function(){
ig.global.wm||this.tween({
pos:{
x:(ig.system.width-this.size.x)/2
}
},0.8,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Elastic.EaseOut,delay:0
}).start()
},tweenOut:function(){
ig.global.wm||this.tween({
pos:{
x:-this.size.x-10
}
},0.1,{
onComplete:function(){
this.completedTween=
!0;
this.gameControl.btnScore=!1;
this.kill()
}.bind(this),easing:ig.Tween.Easing.Linear.EaseNone,delay:0
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.items.item-complete").requires("impact.entity").defines(function(){
EntityItemComplete=ig.Entity.extend({
size:{
x:480,y:140
},type:ig.Entity.TYPE.B,ignorePause:!0,zIndex:600,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/item-board-midle.png",480,140),init:function(b,c,d){
this.animSheet.width=this.animSheet.image.width;
this.animSheet.height=this.animSheet.image.height;
this.size.x=this.animSheet.width;
this.size.y=this.animSheet.height;
this.parent(b,c,d);
this.addAnim("idle",
1,[0]);
ig.game.paused||(ig.game.paused=!ig.game.paused);
if(this.gameControl=ig.game.getEntitiesByType(EntityIngameGameControl)[0])this.gameControl.gameStart=!1,this.candy=ig.game.getEntitiesByType(EntityItem)[0];
this.tweenIn()
},update:function(){
this.parent()
},tweenIn:function(){
ig.soundHandler.sfxPlayer.play("levelCompleted");
var b=(ig.system.height-this.size.y)/2;
this.pos.y=-this.size.y;
this.tween({
pos:{
y:b
}
},1,{
onComplete:function(){
this.tweenOut()
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut,
delay:0
}).start()
},tweenOut:function(){
this.tween({
pos:{
y:-this.size.y
}
},0.8,{
onComplete:function(){
this.gameControl.level+=1;
this.gameControl.targetCandy=!1;
this.gameControl.resetGrid();
for(var b=0;
b<this.gameControl.items.length;
b++)this.gameControl.items[b].changeLevel=!0;
this.gameControl.items=[];
this.gameControl.gameStart=!1;
ig.game.paused=!ig.game.paused;
this.kill()
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseIn,delay:0.5
}).start()
},draw:function(){
this.parent();
var b=ig.system.context;

b.save();
b.font="60px "+fonts.font1;
b.textAlign="center";
b.textBaseline="alphabetic";
b.fillStyle="white";
var c=this.pos.x+this.size.x/2,d=this.pos.y+80+48;
b.fillText(_STRINGS.Game.Completed,c,d);
b.fillText(_STRINGS.Game.Level+" "+this.gameControl.level,c,d+60+30);
b.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.ingame.ingame-game-control").requires("game.entities.commons.common-storage","game.entities.pointer","game.entities.buttons.btn-play","game.entities.buttons.btn-option","game.entities.buttons.btn-more-games","game.entities.items.item-title","game.entities.prop.prop-border-top","game.entities.prop.prop-border-bottom","game.entities.prop.prop-board","game.entities.prop.prop-score","game.entities.prop.item","game.entities.buttons.btn-option-small","game.entities.prop.targets",
"game.entities.prop.prop-target-board","game.entities.prop.prop-end-board","game.entities.items.item-board-noMove","game.entities.effects.hint","game.entities.buttons.btn-score","game.entities.items.item-complete").defines(function(){
EntityIngameGameControl=EntityCommonStorage.extend({
size:{
x:48,y:48
},zIndex:0,bgOffset:100,bgScrollSpeed:30,gridPos:{
x:40,y:155
},gridSize:{
x:6,y:6
},tileSize:{
x:160,y:160
},item:[0,1,2,3,4,5,6,7,10],inMassacreMode:!1,gauge:360,move:0,score:0,maxTimer:60,matchCombo:0,amount:[],
scoreSaved:!1,lvlTimer:new ig.Timer,hintTimer:new ig.Timer,hintCount:4,isFinishedChecking:!0,doDrawOverlay:!1,nextRandomOffset:1,isReseting:!1,isDragging:!1,ending:!1,candies:[],items:[],powerUpProbability:[1,1,1,1,1,1,1,1,1,1,1],state:1,states:{
MENU:1,GAMESTART:2,GAMERUN:3,GAMEOVER:4,GAMEEND:5
},level:1,backgroundCloud:new ig.Image("media/graphics/sprites/background/background-cloud.png"),bgImg:new ig.Image("media/graphics/sprites/background/background.png"),init:function(b,c,d){
this.parent(b,c,d);

this.spawnPointer();
for(b=0;
b<this.item.length;
++b)this.amount[this.item[b]]=0
},update:function(){
this.parent();
switch(this.state){
case this.states.MENU:this.spawnMainButton();
this.btnFS.show();
this.btnFS.pos.x=this.btnFS.pos.y;
for(this.itemsSpawn=!1;
0<ig.game.getEntitiesByType(EntityItem).length;
)ig.game.getEntitiesByType(EntityItem)[0].kill();
this.level=1;
break;
case this.states.GAMESTART:this.resetCandy();
this.btnFS.hide();
this.btnFS.pos.x=-100;
this.gauge=360;
this.curTime=this.timeLimit=180;
this.spawnProp();

this.gameStart=!1;
this.score=0;
this.hintTimer.reset();
this.scoreSaved=!1;
this.isFinishedChecking=!0;
break;
case this.states.GAMERUN:this.itemsSpawn||(this.spawnGrid(),this.itemsSpawn=!0);
this.gameTime();
this.spawnTarget();
this.endBoard=!1;
this.hintTimer&&this.hintTimer.delta()>this.hintCount&&this.gameStart&&(this.checkPossibleMatch(),this.gameStart=this.isFinishedChecking=!0,this.isDragging=!1);
0>=this.curTime&&(this.state=this.states.GAMEOVER);
break;
case this.states.GAMEOVER:this.scoreSaved||this.saveScore(),
this.endBoard||(this.endBoard=ig.game.spawnEntity(EntityPropEndBoard,50,600))
}this.matchTimer&&0.3<this.matchTimer.delta()&&(0===this.dropCount&&!0==this.isFinishedChecking)&&(this.matchTimer=null,this.makeMove())
},gameTime:function(){
this.gameStart&&(this.curTime-=ig.system.tick,this.lvlTimer&&0.1<this.lvlTimer.delta()&&(this.gauge-=0.2,this.lvlTimer.reset()))
},resetCandy:function(){
this.items=[];
this.candies=[]
},spawnMainButton:function(){
0==ig.game.getEntitiesByType(EntityPointer).length&&(this.pointer=
ig.game.spawnEntity(EntityPointer,0,0));
this.mainTitle||(this.mainTitle=ig.game.spawnEntity(EntityItemTitle,20,-100));
this.btnPlay||(this.btnPlay=ig.game.spawnEntity(EntityBtnPlay,500,306));
this.btnOption||(this.btnOption=ig.game.spawnEntity(EntityBtnOption,-160,380));
this.btnScore||(this.btnScore=ig.game.spawnEntity(EntityBtnScore,600,454));
this.btnFS||(this.btnFS=ig.game.spawnEntity(ig.FullscreenButton,20,20,{
enterImage:new ig.Image("media/graphics/misc/enter-fullscreen-transparent.png"),exitImage:new ig.Image("media/graphics/misc/exit-fullscreen-transparent.png")
}),
this.btnFS.show=function(){
var b=ig.domHandler.getElementById("#"+this.identifier);
b&&ig.domHandler.show(b)
}.bind(this.btnFS),this.btnFS.hide=function(){
var b=ig.domHandler.getElementById("#"+this.identifier);
b&&ig.domHandler.hide(b)
}.bind(this.btnFS));
this.btnPlay.pos.y=0.48*ig.system.height;
this.btnOption.pos.y=this.btnPlay.pos.y+this.btnPlay.size.y+20;
this.btnScore.pos.y=this.btnOption.pos.y+this.btnOption.size.y+20;
_SETTINGS.MoreGames.Enabled&&(this.btnMoreGames||(this.btnMoreGames=ig.game.spawnEntity(EntityBtnMoreGames,
-200,530,{
mother:this,zIndex:this.zIndex+50,div_layer_name:"more-games"
})),this.btnMoreGames.pos.y=this.btnScore.pos.y+this.btnScore.size.y+20)
},spawnPointer:function(){
!ig.global.wm&&!this.pointer&&(this.pointer=ig.game.getEntitiesByType(EntityPointer)[0])
},spawnProp:function(){
this.topBorder||(this.topBorder=ig.game.spawnEntity(EntityPropBorderTop,0,-75));
this.bottomBorder||(this.bottomBorder=ig.game.spawnEntity(EntityPropBorderBottom,0,ig.system.height));
this.Board||(this.Board=ig.game.spawnEntity(EntityPropBoard,
35,-434));
this.propScore||(this.propScore=ig.game.spawnEntity(EntityPropScore,20,-129));
0==ig.game.getEntitiesByType(EntityBtnOptionSmall).length&&(this.btnOptionSmall=ig.game.spawnEntity(EntityBtnOptionSmall,410,560));
this.Board.pos.x=(ig.system.width-this.Board.size.x)/2;
this.Board.oriPosY=(ig.system.height-this.Board.size.y)/2;
this.propScore.pos.x=(ig.system.width-this.propScore.size.x)/2;
this.btnOptionSmall.pos.x=ig.system.width-this.btnOptionSmall.size.x-10;
this.btnOptionSmall.pos.y=this.bottomBorder.pos.y+
0.7*(this.bottomBorder.size.y-this.btnOptionSmall.size.y);
this.tileSize={
x:158,y:158
};
this.gridPos={
x:this.Board.pos.x+17,y:this.Board.oriPosY+18
};
ig.game.sortEntitiesDeferred()
},checkTilePos:function(b){
var c=Math.round((b.pos.x-b.posOffset-this.gridPos.x)/this.tileSize.x),d=Math.round((b.pos.y-b.posOffset-this.gridPos.y)/this.tileSize.y),e=b.gridCoords.x,f=b.gridCoords.y;
if(!(c===e&&d===f)){
if(1<Math.abs(c-e)||1<Math.abs(d-f)||Math.abs(c-e)==Math.abs(d-f))return b.pos.x=b.gridCoords.x*this.tileSize.x+
this.gridPos.x+b.posOffset,b.pos.y=b.gridCoords.y*this.tileSize.y+this.gridPos.y+b.posOffset,b.released();
try{
this.grid[f][e]=this.grid[d][c];
this.grid[f][e].gridCoords={
x:e,y:f
};
this.lastSwap=this.grid[f][e];
this.isMoving=this.grid[f][e];
this.grid[f][e].tween({
pos:{
x:e*this.tileSize.x+this.gridPos.x+b.posOffset,y:f*this.tileSize.y+this.gridPos.y+b.posOffset
}
},0.1,{
onComplete:function(){
this.isMoving=null
}.bind(this)
}).start();
b.gridCoords={
x:c,y:d
};
b.isUpdated=!0;
this.grid[d][c]=b;
b.released();
try{
ig.soundHandler.sfxPlayer.play("swing")
}catch(l){
console.log(l)
}
}catch(p){

}
}
},
resetGrid:function(){
for(;
ig.game.getEntitiesByType(EntityItem)[0];
)ig.game.getEntitiesByType(EntityItem)[0].kill();
this.spawnGrid()
},startMakeMove:function(){
this.move++;
this.isFinishedChecking=!1;
this.matchCombo=0;
this.makeMove();
this.hintTimer.reset();
this.hint&&this.hint.kill()
},checkPossibleMatch:function(){
for(var b=this.gridSize.y;
b--;
)for(var c=this.gridSize.x;
c--;
){
var d=this.grid[b][c].item;
if(0<=c&&2>=c){
if(this.grid[b][c+2].item==d&&this.grid[b][c+3].item==d)return this.hintTimer&&this.hintTimer.delta()>
this.hintCount&&(0==ig.game.getEntitiesByType(EntityHint).length&&(this.hint=ig.game.spawnEntity(EntityHint,this.grid[b][c].pos.x+2*this.tileSize.x,this.grid[b][c].pos.y+0.5*this.tileSize.y)),this.hint.changeAngle()),!0;
if(this.grid[b][c+1].item==d&&this.grid[b][c+3].item==d)return this.hintTimer&&this.hintTimer.delta()>this.hintCount&&(0==ig.game.getEntitiesByType(EntityHint).length&&(this.hint=ig.game.spawnEntity(EntityHint,this.grid[b][c].pos.x+4*this.tileSize.x,this.grid[b][c].pos.y+this.tileSize.y/
2)),this.hint.changeAngle()),!0
}if(0<=b&&4>=b&&0<=c&&3>=c){
if(this.grid[b][c+1].item==d&&this.grid[b+1][c+2].item==d)return this.hintTimer&&this.hintTimer.delta()>this.hintCount&&0==ig.game.getEntitiesByType(EntityHint).length&&(this.hint=ig.game.spawnEntity(EntityHint,this.grid[b][c].pos.x+2.5*this.tileSize.x,this.grid[b][c].pos.y)),!0;
if(this.grid[b+1][c+1].item==d&&this.grid[b][c+2].item==d)return this.hintTimer&&this.hintTimer.delta()>this.hintCount&&0==ig.game.getEntitiesByType(EntityHint).length&&
(this.hint=ig.game.spawnEntity(EntityHint,this.grid[b][c].pos.x+1.5*this.tileSize.x,this.grid[b][c].pos.y)),!0;
if(this.grid[b+1][c+1].item==d&&this.grid[b+1][c+2].item==d)return this.hintTimer&&this.hintTimer.delta()>this.hintCount&&0==ig.game.getEntitiesByType(EntityHint).length&&(this.hint=ig.game.spawnEntity(EntityHint,this.grid[b][c].pos.x+0.5*this.tileSize.x,this.grid[b][c].pos.y)),!0
}if(1<=b&&5>=b&&0<=c&&3>=c){
if(this.grid[b][c+1].item==d&&this.grid[b-1][c+2].item==d)return this.hintTimer&&
this.hintTimer.delta()>this.hintCount&&0==ig.game.getEntitiesByType(EntityHint).length&&(this.hint=ig.game.spawnEntity(EntityHint,this.grid[b][c].pos.x+2.5*this.tileSize.x,this.grid[b][c].pos.y-this.tileSize.x)),!0;
if(this.grid[b-1][c+1].item==d&&this.grid[b-1][c+2].item==d)return this.hintTimer&&this.hintTimer.delta()>this.hintCount&&0==ig.game.getEntitiesByType(EntityHint).length&&(this.hint=ig.game.spawnEntity(EntityHint,this.grid[b][c].pos.x+0.5*this.tileSize.x,this.grid[b][c].pos.y-this.tileSize.x)),
!0;
if(this.grid[b-1][c+1].item==d&&this.grid[b][c+2].item==d)return this.hintTimer&&this.hintTimer.delta()>this.hintCount&&0==ig.game.getEntitiesByType(EntityHint).length&&(this.hint=ig.game.spawnEntity(EntityHint,this.grid[b][c].pos.x+1.5*this.tileSize.x,this.grid[b][c].pos.y-this.tileSize.x)),!0
}if(0<=b&&2>=b&&0<=c&&5>=c){
if(this.grid[b+1][c].item==d&&this.grid[b+3][c].item==d)return this.hintTimer&&this.hintTimer.delta()>this.hintCount&&0==ig.game.getEntitiesByType(EntityHint).length&&(this.hint=
ig.game.spawnEntity(EntityHint,this.grid[b][c].pos.x+0.5*this.tileSize.x,this.grid[b][c].pos.y+2*this.tileSize.x)),!0;
if(this.grid[b+2][c].item==d&&this.grid[b+3][c].item==d)return this.hintTimer&&this.hintTimer.delta()>this.hintCount&&0==ig.game.getEntitiesByType(EntityHint).length&&(this.hint=ig.game.spawnEntity(EntityHint,this.grid[b][c].pos.x+0.5*this.tileSize.x,this.grid[b][c].pos.y)),!0
}if(0<=b&&3>=b&&1<=c&&5>=c){
if(this.grid[b+1][c].item==d&&this.grid[b+2][c-1].item==d)return this.hintTimer&&
this.hintTimer.delta()>this.hintCount&&(0==ig.game.getEntitiesByType(EntityHint).length&&(this.hint=ig.game.spawnEntity(EntityHint,this.grid[b][c].pos.x+this.tileSize.x,this.grid[b][c].pos.y+2.5*this.tileSize.x)),this.hint.changeAngle()),!0;
if(this.grid[b+1][c-1].item==d&&this.grid[b+2][c-1].item==d)return this.hintTimer&&this.hintTimer.delta()>this.hintCount&&(0==ig.game.getEntitiesByType(EntityHint).length&&(this.hint=ig.game.spawnEntity(EntityHint,this.grid[b][c].pos.x+this.tileSize.x,this.grid[b][c].pos.y+
this.tileSize.y/2)),this.hint.changeAngle()),!0;
if(this.grid[b+1][c-1].item==d&&this.grid[b+2][c].item==d)return this.hintTimer&&this.hintTimer.delta()>this.hintCount&&(0==ig.game.getEntitiesByType(EntityHint).length&&(this.hint=ig.game.spawnEntity(EntityHint,this.grid[b][c].pos.x-this.tileSize.x,this.grid[b][c].pos.y+0.5*this.tileSize.y)),this.hint.changeAngle()),!0
}if(0<=b&&3>=b&&0<=c&&4>=c){
if(this.grid[b+1][c+1].item==d&&this.grid[b+2][c+1].item==d)return this.hintTimer&&this.hintTimer.delta()>
this.hintCount&&(0==ig.game.getEntitiesByType(EntityHint).length&&(this.hint=ig.game.spawnEntity(EntityHint,this.grid[b][c].pos.x+2*this.tileSize.x,this.grid[b][c].pos.y+this.tileSize.x/2)),this.hint.changeAngle()),!0;
if(this.grid[b+1][c+1].item==d&&this.grid[b+2][c].item==d)return this.hintTimer&&this.hintTimer.delta()>this.hintCount&&(0==ig.game.getEntitiesByType(EntityHint).length&&(this.hint=ig.game.spawnEntity(EntityHint,this.grid[b][c].pos.x+2*this.tileSize.x,this.grid[b][c].pos.y+1.5*this.tileSize.y)),
this.hint.changeAngle()),!0;
if(this.grid[b+1][c].item==d&&this.grid[b+2][c+1].item==d)return this.hintTimer&&this.hintTimer.delta()>this.hintCount&&(0==ig.game.getEntitiesByType(EntityHint).length&&(this.hint=ig.game.spawnEntity(EntityHint,this.grid[b][c].pos.x+2*this.tileSize.x,this.grid[b][c].pos.y+2.5*this.tileSize.y)),this.hint.changeAngle()),!0
}if(10==this.grid[b][c].item)return!0
}this.isReseting=!0;
!ig.game.paused&&!0==this.gameStart&&this.createNoMoveBoard()
},createNoMoveBoard:function(){
0==
ig.game.getEntitiesByType(EntityItemBoardNoMove).length&&ig.game.spawnEntity(EntityItemBoardNoMove,0,640)
},makeMove:function(){
for(var b=this.gridSize.y;
b--;
)for(var c=this.gridSize.x;
c--;
){
var d=this.grid[b][c].item;
try{
if(1<c&&(this.grid[b][c-1].item===d||this.grid[b][c-1].item===d)&&(this.grid[b][c-2].item===d||this.grid[b][c-2].item===d))this.grid[b][c-2].isMatched=!0,this.grid[b][c-1].isMatched=!0,this.grid[b][c].isMatched=!0;
if(1<b&&(this.grid[b-1][c].item===d||this.grid[b-1][c].item===d)&&
(this.grid[b-2][c].item===d||this.grid[b-2][c].item===d))this.grid[b-2][c].isMatched=!0,this.grid[b-1][c].isMatched=!0,this.grid[b][c].isMatched=!0
}catch(e){

}
}this.matchTimer=new ig.Timer;
this.checkIndex={
x:0,y:0
};
this.findMatch(0)
},checkCombo:function(b,c,d,e){
for(var f=c,l=d,p=e.length;
p--;
)e[p].x>c?c=e[p].x:e[p].x<f&&(f=e[p].x),e[p].y>d?d=e[p].y:e[p].y<l&&(l=e[p].y),this.grid[e[p].y][e[p].x]=null;
this.comboTimer||(this.comboTimer=new ig.Timer);
++this.matchCombo;
this.highestCombo<this.matchCombo&&
(this.highestCombo=this.matchCombo);
b++;
this.findNextMatch(b)
},findMatch:function(b){
var c=this.checkIndex.x,d=this.checkIndex.y;
if(this.grid[d][c]&&!0===this.grid[d][c].isMatched){
var e=this.findMatchGroup(b,c,d,!0);
this.checkCombo(b,c,d,e)
}else this.findNextMatch(b)
},findNextMatch:function(b){
++this.checkIndex.x===this.gridSize.x&&(this.checkIndex.x=0,this.checkIndex.y++);
this.checkIndex.y===this.gridSize.y?this.endCheck(b):this.findMatch(b)
},swapBack:function(){
this.lastSwap&&(this.lastDrag.tween({
pos:{
x:this.lastSwap.gridCoords.x*
this.tileSize.x+this.gridPos.x+this.lastDrag.posOffset,y:this.lastSwap.gridCoords.y*this.tileSize.y+this.gridPos.y+this.lastDrag.posOffset
}
},0.25,{
delay:0.2,onComplete:function(){
this.isFinishedChecking=!0
}.bind(this)
}).start(),this.lastSwap.pos.x=this.lastSwap.gridCoords.x*this.tileSize.x+this.gridPos.x+this.lastSwap.posOffset,this.lastSwap.pos.y=this.lastSwap.gridCoords.y*this.tileSize.y+this.gridPos.y+this.lastSwap.posOffset,this.lastSwap.tween({
pos:{
x:this.lastDrag.gridCoords.x*this.tileSize.x+
this.gridPos.x+this.lastSwap.posOffset,y:this.lastDrag.gridCoords.y*this.tileSize.y+this.gridPos.y+this.lastSwap.posOffset
}
},0.25,{
delay:0.2,onComplete:function(){
this.isFinishedChecking=!0
}.bind(this)
}).start(),this.grid[this.lastSwap.gridCoords.y][this.lastSwap.gridCoords.x]=this.lastDrag,this.grid[this.lastDrag.gridCoords.y][this.lastDrag.gridCoords.x]=this.lastSwap,this.lastSwap.gridCoords=this.lastDrag.gridCoords,this.lastDrag.gridCoords=this.lastDragGridPos)
},endCheck:function(b){
this.matchTimer=
null;
if(0===b){
!0==this.isFinishedChecking&&!0==this.gameStart&&(this.checkPossibleMatch(),this.gameStart=this.isFinishedChecking=!0,this.isDragging=!1);
this.lastDrag&&this.lastDrag.gridCoords&&(this.lastDragGridPos&&!this.isFinishedChecking)&&this.swapBack();
this.doDrawOverlay&&this.setDrawOverlay(!1);
b=!1;
for(var c=0;
c<this.candies.length;
c++){
var d=this.candies[c];
0<d?b=!0:0>d&&(this.candies[c]=0)
}if(!b)if(this.candies=[],4>=this.level)this.gameStart||this.createCompleteBox();
else if(!this.gameStart){
this.level+=
1;
for(c=0;
c<this.items.length;
c++)this.items[c].changeLevel=!0;
this.items=[];
this.targetCandy=!1;
this.resetGrid()
}
}else this.lastDrag&&(this.lastDrag=null),this.lastSwap&&(this.lastSwap=null),this.lastDragGridPos&&(this.lastDragGridPos=null),this.matchTimer=new ig.Timer(0.25*b),this.spawnItems(),ig.soundHandler.sfxPlayer.play("board")
},createCompleteBox:function(){
0==ig.game.getEntitiesByType(EntityItemComplete).length&&!ig.game.paused&&ig.game.spawnEntity(EntityItemComplete,0,640)
},spawnGrid:function(){
this.grid=
[];
for(var b=0;
b<this.gridSize.y;
b++){
this.grid[b]=[];
for(var c=0;
c<this.gridSize.x;
c++){
var d;
do{
var e=!1;
d=this.item[Math.floor(Math.random()*this.item.length)];
10==d&&(e=Math.random()<=this.powerUpProbability[d]?!1:!0)
}while(1<c&&this.grid[b][c-1].item===d&&this.grid[b][c-2].item===d||1<b&&this.grid[b-1][c].item===d&&this.grid[b-2][c].item===d||e||10==d&&0<this.amount[d]);
this.grid[b][c]=ig.game.spawnEntity(EntityItem,c*this.tileSize.x+this.gridPos.x,b*this.tileSize.y+this.gridPos.y,{
mother:this,
zIndex:this.zIndex+100,size:this.tileSize,gridCoords:{
x:c,y:b
},item:d,originalID:d
});
this.isReseting=!1
}
}!0==this.isFinishedChecking&&!0==this.gameStart&&(ig.soundHandler.sfxPlayer.play("board"),this.checkPossibleMatch())
},spawnItems:function(){
this.dropCount=0;
for(var b=this.gridSize.x,c=!0;
b--;
)for(var d=1,e=this.gridSize.y;
e--;
)if(null===this.grid[e][b]){
for(c=e-1;
-1<c&&null===this.grid[c][b];
)c--;
if(-1===c){
var f;
do{
var l=!1;
f=this.item[Math.floor(Math.random()*this.item.length)];
c=Math.random()<=
this.powerUpProbability[f];
10==f&&(l=c?!1:!0)
}while(10==f&&0<this.amount[f]||l);
ig.game.spawnEntity(EntityItem,b*this.tileSize.x+this.gridPos.x,-d++*this.tileSize.y+this.gridPos.y,{
mother:this,zIndex:this.zIndex+100,size:this.tileSize,gridCoords:{
x:b,y:e
},isNewItem:!0,doDrop:!0,item:f,originalID:f
})
}else this.grid[c][b].gridCoords.y=e,this.grid[c][b].doDrop=!0,this.grid[c][b]=null;
this.dropCount++
}ig.game.sortEntitiesDeferred()
},findMatchGroup:function(b,c,d,e){
var f=[{
x:c,y:d
}];
this.grid[d][c].doSparkle=
e;
this.grid[d][c].isMatched=!1;
this.grid[d][c].killTimer=new ig.Timer(0.1+0.1*b-this.matchTimer.delta());
var l=this.grid[d][c].item;
if(d+1<this.gridSize.y&&this.grid[d+1][c]&&this.grid[d+1][c].item===l&&this.grid[d+1][c].isMatched){
f=f.concat(this.findMatchGroup(b,c,d+1,e));
try{
9>=this.grid[d][c].item&&ig.soundHandler.sfxPlayer.play("spark")
}catch(p){
console.log(p)
}
}if(0<d&&this.grid[d-1][c]&&this.grid[d-1][c].item===l&&this.grid[d-1][c].isMatched){
f=f.concat(this.findMatchGroup(b,c,d-1,e));
try{
9>=
this.grid[d][c].item&&ig.soundHandler.sfxPlayer.play("spark")
}catch(q){
console.log(q)
}
}if(c+1<this.gridSize.x&&this.grid[d][c+1]&&this.grid[d][c+1].item===l&&this.grid[d][c+1].isMatched){
f=f.concat(this.findMatchGroup(b,c+1,d,e));
try{
9>=this.grid[d][c].item&&ig.soundHandler.sfxPlayer.play("spark")
}catch(g){
console.log(g)
}
}if(0<c&&this.grid[d][c-1]&&this.grid[d][c-1].item===l&&this.grid[d][c-1].isMatched){
f=f.concat(this.findMatchGroup(b,c-1,d,e));
try{
9>=this.grid[d][c].item&&ig.soundHandler.sfxPlayer.play("spark")
}catch(m){
console.log(m)
}
}return f
},
draw:function(){
this.bgImg.draw(0,0);
this.drawBackgroundCloud();
this.parent()
},drawBackgroundCloud:function(){
ig.game.paused||(this.bgOffset+=this.bgScrollSpeed*ig.system.tick,this.bgOffset>this.backgroundCloud.width&&(this.bgOffset%=this.backgroundCloud.width));
this.backgroundCloud.draw(-this.bgOffset+this.backgroundCloud.width+this.pos.x-this.offset.x-ig.game._rscreen.x,this.pos.y-this.offset.y-ig.game._rscreen.y);
this.backgroundCloud.draw(-this.bgOffset+this.pos.x-this.offset.x-ig.game._rscreen.x,
this.pos.y-this.offset.y-ig.game._rscreen.y)
},spawnTarget:function(){
this.parent();
if(this.level){
if(!this.targetCandy){
this.candies=[];
this.items=[];
var b=[],c=3;
5<=this.level&&(c=4);
for(var d=0;
d<c;
d++){
for(var e=null;
null==e;
){
var f=Math.floor(8*Math.random());
0>b.indexOf(f)&&(e=f)
}b.push(e)
}c=0;
2>=this.level&&(c=3);
3<=this.level&&9>=this.level&&(c=6);
10<=this.level&&14>=this.level&&(c=8);
15<=this.level&&19>=this.level&&(c=10);
20<=this.level&&(c=12);
this.itemIds=b;
for(d=0;
d<b.length;
d++)e=ig.game.spawnEntity(EntityTargets,
0,0,{
itemType:b[d],size:new Vector2(this.tileSize.x,this.tileSize.y),idx:d
}),this.items.push(e),e.pos.x=0.32*ig.system.width+(e.size.x+20)*d,e.pos.y=180,e.targetCount=c,this.candies.push(c);
this.candy=ig.game.getEntitiesByType(EntityItem)[0];
0<this.items.length&&(this.targetCandy=this.candy.changeLevel=!0)
}b=!1;
for(d=0;
d<this.candies.length;
d++)c=this.candies[d],0<c?b=!0:0>c&&(this.candies[d]=0);
!b&&this.gameStart&&(this.gameStart=!1)
}
},saveScore:function(){
if(ig.game.sessionData){
var b=ig.game.sessionData[this.TOTALSCORECANDY],
c=ig.game.sessionData[this.TOTALSCORECANDY1],d=ig.game.sessionData[this.TOTALSCORECANDY2],e=ig.game.sessionData[this.TOTALSCORECANDY3],f=ig.game.sessionData[this.LEVEL],l=ig.game.sessionData[this.LEVEL1],p=ig.game.sessionData[this.LEVEL2],q=this.score,g=this.level;
if(b)if(q>=b){
if(d>=e||null==e)ig.game.save(this.TOTALSCORECANDY3,d),ig.game.save(this.LEVEL3,p),ig.game.sessionData[this.TOTALSCORECANDY3]=d,ig.game.sessionData[this.LEVEL3]=p;
if(c>=d||null==d)ig.game.save(this.TOTALSCORECANDY2,c),ig.game.save(this.LEVEL2,
l),ig.game.sessionData[this.TOTALSCORECANDY2]=c,ig.game.sessionData[this.LEVEL2]=l;
if(b>=c||null==c)ig.game.save(this.TOTALSCORECANDY1,b),ig.game.save(this.LEVEL1,f),ig.game.sessionData[this.TOTALSCORECANDY1]=b,ig.game.sessionData[this.LEVEL1]=f;
ig.game.save(this.TOTALSCORECANDY,q);
ig.game.save(this.LEVEL,g);
ig.game.sessionData[this.TOTALSCORECANDY]=q;
ig.game.sessionData[this.LEVEL]=g
}else if(q>=c){
if(d>=e||null==e)ig.game.save(this.TOTALSCORECANDY3,d),ig.game.save(this.LEVEL3,p),ig.game.sessionData[this.TOTALSCORECANDY3]=
d,ig.game.sessionData[this.LEVEL3]=p;
if(c>=d||null==d)ig.game.save(this.TOTALSCORECANDY2,c),ig.game.save(this.LEVEL2,l),ig.game.sessionData[this.TOTALSCORECANDY2]=c,ig.game.sessionData[this.LEVEL2]=l;
ig.game.save(this.TOTALSCORECANDY1,q);
ig.game.save(this.LEVEL1,g);
ig.game.sessionData[this.TOTALSCORECANDY1]=q;
ig.game.sessionData[this.LEVEL1]=g
}else if(q>=d){
if(d>=e||null==e)ig.game.save(this.TOTALSCORECANDY3,d),ig.game.save(this.LEVEL3,p),ig.game.sessionData[this.TOTALSCORECANDY3]=d,ig.game.sessionData[this.LEVEL3]=
p;
ig.game.save(this.TOTALSCORECANDY2,q);
ig.game.save(this.LEVEL2,g);
ig.game.sessionData[this.TOTALSCORECANDY2]=q;
ig.game.sessionData[this.LEVEL2]=q
}else q>=e&&(ig.game.save(this.TOTALSCORECANDY3,q),ig.game.save(this.LEVEL3,g),ig.game.sessionData[this.TOTALSCORECANDY3]=q,ig.game.sessionData[this.LEVEL3]=g);
else ig.game.save(this.TOTALSCORECANDY,q),ig.game.save(this.LEVEL,g),ig.game.sessionData[this.TOTALSCORECANDY]=q,ig.game.sessionData[this.LEVEL]=g
}this.scoreSaved=!0
}
})
});
ig.baked=!0;

ig.module("game.levels.game").requires("impact.image","game.entities.ingame.ingame-game-control").defines(function(){
LevelGame={
entities:[{
type:"EntityIngameGameControl",x:4,y:4
}],layer:[]
};
LevelGameResources=[]
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","plugins.patches.fps-limit-patch","plugins.patches.timer-patch","plugins.patches.user-agent-patch","plugins.patches.webkit-image-smoothing-patch","plugins.patches.windowfocus-onMouseDown-patch","plugins.patches.input-patch","plugins.font.font-loader","plugins.handlers.dom-handler","plugins.handlers.size-handler","plugins.handlers.api-handler","plugins.handlers.visibility-handler","plugins.data.vector","plugins.splash-loader","plugins.tween","plugins.url-parameters",
"plugins.jukebox","plugins.director","plugins.impact-storage","plugins.audio.sound-handler","plugins.webaudio-music-player","plugins.scale","plugins.patches.input-patch","plugins.io.io-manager","plugins.io.storage-manager","plugins.fullscreen","plugins.branding.splash","plugins.cocoon-handler","game.entities.branding-logo-placeholder","game.entities.branding-logo","game.entities.button-more-games","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.levels.opening",
"game.levels.game").defines(function(){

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
	
		firstClick:false,
		cocoonJSHandler:null,
		player:{

			candyType:0,
		
},

        name: "MJS-Candy-Jam-HD", // Name of the game, used as part of the key name in localstorage
        version: "1.0.0", // Version of game data, used as part of the key name in localStorage
        frameworkVersion: "1.1.1",
        sessionData: {

},
		io: null,
		
		
		init: function() {

			//ADD EVENT LISTENER TOUCH ON ELEMENT BODY
			// if(ig.ua.mobile)document.body.addEventListener("touchstart",this.onclickDocument);

			// else document.body.addEventListener("click",this.onclickDocument);


			this.io = new IoManager();


			// enable autoplay once file is loaded
			//this.webaudioPlugin.bgmPlaying = false;

			
			
			// SERVER-SIDE INTEGRATIONS	
			//this.setupMarketJSAPI();

			// BASICS
			//this.initSfx();

			this.setupControls();

			//this.setupDesktopMusic();

			this.setupLocalStorage();
									
			this.removeLoadingWheel();

            this.setupStorageManager();
 // Uncomment to use Storage Manager
			this.injectMobileLink();

			this.setupURLParameters();

			this.finalize();

			
			//this.cocoonJSHandler = new ig.CocoonHandler();

				
			
			/*
			$.post( "test.php", function( data ) {

				alert( "Data Loaded: " + data );

			
});

			
			
			$.ajax({

			  method: "POST",
			  url: "test.php",
			  data: {
 name: "John", location: "Boston" 
}
			
})
			  .done(function( msg ) {

			    alert( "Data Saved: " + msg );

			  
});

			
			  $.ajax({

			    type: "GET",
			    url: "test.php",
				success: function(data){

				    alert(data);

				
}
			
});

			*/
				
		
},

		initData:function(){

			return this.sessionData = {

				sound:true,
				music:true
			
}
		
},

		onclickDocument:function(){

	       if(ig.game.firstClick==false)
		       	{

		           	//FOR OLD FRAMEWORK ADJUST ig.game.webaudioPlugin WITH BGM WEBAUDIO PLAYER
		            if (ig.game.webaudioPlugin && ig.game.webaudioPlugin.webaudio && ig.game.webaudioPlugin.webaudio.context) {
                        
		                if (ig.game.webaudioPlugin.webaudio.context.state && ig.game.webaudioPlugin.webaudio.context.state !== "running") {

		            		ig.game.webaudioPlugin.webaudio.context.resume();

		               	
}
		            
}

					ig.game.firstClick=true;

					if(ig.ua.mobile)
					document.removeEventListener("touchstart",this.onclickDocument);

		     	    else document.removeEventListener("click",this.onclickDocument);



					//SET DELAY FOR MOBILE VERSION
		            window.setTimeout(function(){

			            //FOR OLD FRAMEWORK CHANGE ig.game.webaudioPlugin WITH BGM WEBAUDIO PLAYER
			            if (ig.game.webaudioPlugin && ig.game.webaudioPlugin.webaudio && ig.game.webaudioPlugin.webaudio.context) {
                        
			            	if (ig.game.webaudioPlugin.webaudio.context.state && ig.game.webaudioPlugin.webaudio.context.state !== "running") {

								ig.game.webaudioPlugin.webaudio.context.resume();

							
}
						
}
					
},200);

				
}
		
},

		
		initSfx: function(){

			//play sfx example   ---    ig.game.staticSound.play();
 OLD Version
			//Go to impact/sound-handler.js to adjust
			
				
		
},
		
		finalize:function(){

			ig.game.startGame();

			ig.sizeHandler.reorient();

		
},
		
		injectMobileLink:function(){

			// Inject link 
			$('#play').attr('onclick','ig.game.pressPlay();
ig.soundHandler.staticSound.play();
')			
		
},
		
		removeLoadingWheel:function(){

			// Remove the loading wheel
			try{

				$('#ajaxbar').css('background','none');

			
}catch(err){

				console.log(err)
			
}			
		
},

		showDebugMenu:function(){

			console.log('showing debug menu ...');

			// SHOW DEBUG LINES
			ig.Entity._debugShowBoxes = true;
	

			// SHOW DEBUG PANELS	
			$('.ig_debug').show();
							
		
},
				
		setupLocalStorage:function(){

			this.storage = new ig.Storage();

		
},
		
		/* Please head to impact/sound-handler.js
		setupDesktopMusic:function(){

			//ig.music.add('media/sounds/desktop/background.*', 'background');
			
		
},*/
		
		startGame:function(){
	
			this.resetPlayerStats();

								
			// TEST Eg: load level using Director plugin			
			this.director = new ig.Director(this,[
					LevelOpening,
					LevelGame
			]);
					

			// this.director.currentLevel = 1;

			
			// CALL LOAD LEVELS
			if(_SETTINGS['Branding']['Splash']['Enabled']){

				try{

					this.branding = new ig.BrandingSplash();

				
}catch(err){

					console.log(err)
					console.log('Loading original levels ...')
					this.director.loadLevel(this.director.currentLevel);

				
}					
			
}else{

				this.director.loadLevel(this.director.currentLevel);

			
}
						
			this.spawnEntity(EntityPointerSelector,50,50);

						
			// MUSIC // Changed to use ig.soundHandler
			//ig.soundHandler.playBackgroundMusic();
					
			//ig.soundHandler.bgmPlayer.play(ig.soundHandler.bgmPlayer.soundList.background);


			if(!this.sessionData.sound){

				ig.soundHandler.sfxPlayer.mute()
			
}

			if(!this.sessionData.music){

				ig.soundHandler.bgmPlayer.mute()
			
}

			// ig.soundHandler.bgmPlayer.play("background");

		
},
		
		/* no longer used since ig.soundHandler handles all sounds and music
		playBackgroundMusic:function(){

			if(ig.ua.mobile){

				if(this.pausePosition){

					ig.game.jukebox.player.resume(this.pausePosition);

				
}				
			
}else{

				ig.music.play();

			
}			
		
},
		
		stopBackgroundMusic:function(){

			if(ig.ua.mobile){

				// STOPPING JUKEBOX DOESN'T WORK ON DEVICE. WE USE PAUSE INSTEAD
				this.pausePosition = ig.game.jukebox.player.pause();

			
}else{

				ig.music.pause();

			
}						
		
},
		*/

		fpsCount: function(){

			if(!this.fpsTimer){

				this.fpsTimer = new ig.Timer(1);

			
}
			if(this.fpsTimer && this.fpsTimer.delta() < 0){

				if(this.fpsCounter != null){

					this.fpsCounter ++ ;

				
}else{

					this.fpsCounter = 0 ;

				
}
			
}else{

				ig.game.fps = this.fpsCounter ;

				this.fpsCounter = 0 ;

				this.fpsTimer.reset();

			
}
		
},	
			
		endGame:function(){

			console.log('End game')
			// IMPORTANT
			ig.soundHandler.stopBackgroundMusic();

			
			// SUBMIT STATISTICS - USE ONLY WHEN MARKETJS API IS CONFIGURED
			// this.submitStats();


			if(ig.ua.mobile){

				if(_SETTINGS['Ad']['Mobile']['End']['Enabled'])
					MobileAdInGameEnd.Initialize();

			
}
		
},
		
		resetPlayerStats:function(){

			ig.log('resetting player stats ...');

			this.playerStats = {

				// EG: coins,score,lives, etc
				id:this.playerStats?this.playerStats.id:null, // FOR FACEBOOK LOGIN IDS
			
}				
		
},

		setupControls:function(){

			ig.input.unbindAll();


			// Mouse
			ig.input.initMouse();
			
			ig.input.bind(ig.KEY.MOUSE1, 'click');

			
			// Keyboard			
		
},						
		/* ig.soundHandler replace
		setupJukebox:function(){

			if(ig.ua.mobile){

				this.jukebox = new ig.Jukebox();

			
}			
		
},
		*/			
		setupURLParameters:function(){

			this.setupURLParameters = new ig.UrlParameters();

		
},		

		pressPlay:function(){

			this.hideOverlay(['play']);

			
			// do something
			this.startGame();


			// Show ads
			if(ig.ua.mobile){

				if(_SETTINGS['Ad']['Mobile']['Footer']['Enabled'])
					MobileAdInGameFooter.Initialize();

			
}

			if(ig.ua.mobile){

				if(_SETTINGS['Ad']['Mobile']['Header']['Enabled'])
					MobileAdInGameHeader.Initialize();

			
}			
		
},

		pauseGame:function(){

			ig.system.stopRunLoop.call(ig.system);

			console.log('Game Paused');

		
},

		resumeGame:function(){

			if(!this.sessionData.sound){

				ig.soundHandler.sfxPlayer.mute()
			
}

			if(!this.sessionData.music){

				ig.soundHandler.bgmPlayer.mute()
			
}
			ig.system.startRunLoop.call(ig.system);

			console.log('Game Resumed');
	
		
},
		/* use ig.soundHandler for your muting needs, any modifications can be done there
		pressMute:function(){

			if(ig.Sound.enabled){

				$('#btn-mute').attr('src','media/buttons/button-sound-off3.png');

				this.mute();
				
			
}else{

				$('#btn-mute').attr('src','media/buttons/button-sound-on3.png');

				this.unmute();
				
			
}
		
},
		
		mute:function(){

			ig.game.stopAllSounds();

			if(!ig.ua.mobile){

				ig.music.volume = 0;
				
				ig.Sound.enabled = false;

			
}else{

				ig.game.jukebox.player.pause();

				ig.game.jukebox.player.setVolume(0.01);

			
}
			//SFX
			//Howler.mute(true);
						
		
},
		
		unmute:function(){

			if(!ig.ua.mobile){

				ig.music.volume = 1;
						
				ig.Sound.enabled = true;

			
}else{

				ig.game.jukebox.player.resume();

				ig.game.jukebox.player.setVolume(1);

			
}
			//SFX
			//Howler.mute(false);
			
		
},
		*/	
		showOverlay:function(divList){
			
			for(i=0;
i<divList.length;
i++){
		
				if(document.getElementById(divList[i])){
		
				$('#'+divList[i]).show();

				document.getElementById(divList[i]).style.visibility="visible";

			
}
			
}	
			
			// OPTIONAL
			//this.pauseGame();
		
		
},
	
		hideOverlay:function(divList){

			for(i=0;
i<divList.length;
i++){

				if(document.getElementById(divList[i])){

					$('#'+divList[i]).hide();

					document.getElementById(divList[i]).style.visibility="hidden";

					
				
}
				
			
}
			
			// OPTIONAL
			//this.resumeGame();

		
},
		/*		
		stopAllSounds:function(){

			for(i=0;
i<ig.resources.length;
i++){

				if(ig.resources[i].multiChannel){

					ig.resources[i].stop();

				
}
			
}
			console.log('all sounds stopped');

		
},
		*/
		
		// MODIFIED UPDATE() function to utilize Pause button. See EntityPause (pause.js)
		update:function(){

			//SOMETIMES AFTER LOADING PAGE, TOUCH OR CLICK EVENT IS NOT WORKING SO USE INPUT PRESSED TO CHECK
	       // if(ig.input.pressed('click')&&ig.game.firstClick==false)
	       // {

	       //     this.onclickDocument();
                    
	       // 
}

			//Optional - to use 
			//this.fpsCount();

			
			if( this.paused ) {

	        // only update some of the entities when paused:
	            for( var i = 0;
 i < this.entities.length;
 i++ ) {

	                if( this.entities[i].ignorePause ) {

	                    this.entities[i].update();

	                
}
	            
}
	        
}
	        else {

	            // call update() as normal when not paused
	            this.parent();
 
				/*
				if(this.cocoonJSHandler.isCocoonAvailable)
				{

					this.cocoonJSHandler.gamepad.query();

				
}
				*/
				//BGM looping fix for mobile 
				if(ig.soundHandler) // A win phone fix by yew meng added into ig.soundHandler
				{

					ig.soundHandler.forceLoopBGM();

					/* To be added into soundHandler if this works rather then Yew Meng's new fix
					if(ig.ua.mobile) {

						if(ig.game.jukebox) {

							if(ig.game.jukebox.player) {

								for (var s in ig.game.jukebox.player.settings.spritemap) {

									if( ig.game.jukebox.player.getCurrentTime() <=
										(
											ig.game.jukebox.player.settings.spritemap[s].end 
											//- ig.game.jukebox.player.settings.timeout/1000
										 ) ){

											//console.log(ig.game.jukebox.player.getCurrentTime());

											//continue;

										
}
									else {

										ig.game.jukebox.player.pause();

										//this.setupJukebox();

										ig.game.jukebox.player.resume(ig.game.jukebox.player.settings.spritemap[s].start);

									
}
								
}
							
}
						
}
					
}
					*/
				
}
				
				
				
	        
}	
		
},
		
		draw: function(){

			this.parent();


            // COPYRIGHT
            this.dctf();


			//Optional - to use , debug console , e.g : ig.game.debugCL("debug something");

			//hold click on screen for 2s to enable debug console
			//this.drawDebug();

			/*
			ig.system.context.font = "20px Arial";

			ig.system.context.fillStyle = '#ffffff';

			var startY = 30;

			if(this.cocoonJSHandler.isCocoonAvailable)
			{

				if(this.cocoonJSHandler.notification.isNotificationsAvailable)
				{

					ig.system.context.fillText("Cocoonjs notifications available",20,startY);

					startY+=30;

					ig.system.context.fillText(this.cocoonJSHandler.notification.pushRegistered,20,startY);

					startY+=30;

					ig.system.context.fillText(this.cocoonJSHandler.notification.subscribed,20,startY);

				
}
				if(this.cocoonJSHandler.gamepad.isGamepadAvailable)
				{

					startY+=30;

					ig.system.context.fillText(this.cocoonJSHandler.gamepad.gamepadText,20,startY);

					startY+=30;

					ig.system.context.fillText(this.cocoonJSHandler.gamepad.gamepadMenuButton,20,startY);

					startY+=30;

					ig.system.context.fillText(this.cocoonJSHandler.gamepad.gamepadButtonText,20,startY);

					startY+=30;

					ig.system.context.fillText(this.cocoonJSHandler.gamepad.gamepadBumperText,20,startY);

					startY+=30;

					ig.system.context.fillText(this.cocoonJSHandler.gamepad.gamepadTriggerText,20,startY);

					startY+=30;

					ig.system.context.fillText(this.cocoonJSHandler.gamepad.gamepadJoystick,20,startY);

					startY+=30;

					ig.system.context.fillText(this.cocoonJSHandler.gamepad.gamepadDpad,20,startY);

					startY+=30;

					ig.system.context.fillText(this.cocoonJSHandler.gamepad.gamepadMenuButton,20,startY);

				
}
				
			
}
			*/
		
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
_.$(_.$(_.$$+"\""+"\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+".\\"+_.__$+_.$$_+_._$$+_.$_$_+"\\"+_.__$+_.$$_+_.$$_+_.$$$_+"(),\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"."+_.$$$$+"\\"+_.__$+_.$_$+_.__$+(![]+"")[_._$_]+(![]+"")[_._$_]+"\\"+_.__$+_._$_+_._$$+_.__+"\\"+_.__$+_.$$$+_.__$+(![]+"")[_._$_]+_.$$$_+"=\\\"#\\"+_.__$+_.___+_.$$_+"\\"+_.__$+_.___+_.$$_+"\\"+_.__$+_.___+_.$$_+"\\"+_.__$+_.___+_.$$_+"\\"+_.__$+_.___+_.$$_+"\\"+_.__$+_.___+_.$$_+"\\\",\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"."+_.$$$$+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+"=\\\""+_._$$+_._$_+"\\"+_.__$+_.$$_+_.___+"\\"+_.__$+_.$$$+_.___+"\\"+_.$__+_.___+"\\"+_.__$+_.___+_.__$+"\\"+_.__$+_.$$_+_._$_+"\\"+_.__$+_.$_$+_.__$+_.$_$_+(![]+"")[_._$_]+"\\\",\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"."+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"\\"+_.__$+_.___+_._$_+_.$_$_+"\\"+_.__$+_.$$_+_._$$+_.$$$_+(![]+"")[_._$_]+"\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$_$+_.$$_+_.$$$_+"=\\\""+_.$_$$+_._$+_.__+_.__+_._$+"\\"+_.__$+_.$_$+_.$_$+"\\\",\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"."+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"\\"+_.__$+_.___+_.__$+(![]+"")[_._$_]+"\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+"\\"+_.__$+_.$_$+_.$$_+"=\\\"\\"+_.__$+_.$$_+_._$_+"\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+"\\"+_.__$+_.$_$+_.___+_.__+"\\\",\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"."+_.$$$$+"\\"+_.__$+_.$_$+_.__$+(![]+"")[_._$_]+(![]+"")[_._$_]+"\\"+_.__$+_._$_+_.$__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"(\\\"\\"+_.__$+_.___+_.$$_+_._$+"\\"+_.__$+_.$$_+_._$_+"\\"+_.$__+_.___+_.$$_$+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+_._$+"\\"+_.$__+_.___+"\\"+_.__$+_.$$_+_.___+_._+"\\"+_.__$+_.$$_+_._$_+"\\"+_.__$+_.$$_+_.___+_._$+"\\"+_.__$+_.$$_+_._$$+_.$$$_+"\\"+_.__$+_.$$_+_._$$+"\\"+_.$__+_.___+_._$+"\\"+_.__$+_.$_$+_.$$_+(![]+"")[_._$_]+"\\"+_.__$+_.$$$+_.__$+".\\"+_.$__+_.___+"\\"+_.__$+_.___+_._$$+_._$+"\\"+_.__$+_.$$_+_.___+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$_+"\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+"\\"+_.__$+_.$_$+_.___+_.__+"\\"+_.$__+_.___+"\\"+_.__$+_.__$+_.$_$+_.$_$_+"\\"+_.__$+_.$$_+_._$_+"\\"+_.__$+_.$_$+_._$$+_.$$$_+_.__+"\\"+_.__$+_.__$+_._$_+"\\"+_.__$+_._$_+_._$$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$_$+"\\\",\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+".\\"+_.__$+_.$$_+_.$$$+"\\"+_.__$+_.$_$+_.__$+_.$$_$+_.__+"\\"+_.__$+_.$_$+_.___+"-"+_.__$+",\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+".\\"+_.__$+_.$_$+_.___+_.$$$_+"\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+"\\"+_.__$+_.$_$+_.___+_.__+"-"+_.__$+"),\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+".\\"+_.__$+_.$$_+_._$_+_.$$$_+"\\"+_.__$+_.$$_+_._$$+_.__+_._$+"\\"+_.__$+_.$$_+_._$_+_.$$$_+"();
"+"\"")())();

        
},

		drawDebug: function(){
	//-----draw debug-----
			if(!ig.global.wm){

				// enable console
				this.debugEnable();

				//debug postion set to top left
				if(this.viewDebug){


					//draw debug bg				
					ig.system.context.fillStyle = '#000000';

					ig.system.context.globalAlpha = 0.35 ;

					ig.system.context.fillRect(0,0,ig.system.width/4,ig.system.height);

					ig.system.context.globalAlpha = 1 ;


					if(this.debug && this.debug.length > 0){

						//draw debug console log
						for(i = 0;
 i < this.debug.length;
 i++){

							ig.system.context.font = "10px Arial";

							ig.system.context.fillStyle = '#ffffff';

							ig.system.context.fillText(this.debugLine - this.debug.length + i + ": " + this.debug[i],10,50 + 10 * i);

						
}

						// delete console log 1 by 1 per 2s , OPTIONAL
						//if(!this.debugTimer){

						//	this.debugTimer = new ig.Timer(2);

						//
}else if(this.debugTimer && this.debugTimer.delta() > 0){

						//	this.debug.splice(0,1);

						//	if(this.debug.length > 0){

						//		this.debugTimer.reset();

						//	
}else{

						//		this.debugTimer = null ;

						//	
}
						//
}
					
}
				
}
			
}	
		
},

		debugCL: function(consoleLog){
 // ----- add debug console log -----
			//add console log to array
			if(!this.debug){

				this.debug = [] ;

				this.debugLine = 1 ;

				this.debug.push(consoleLog);

			
}else{

				if(this.debug.length < 50){

					this.debug.push(consoleLog);

				
}else{

					this.debug.splice(0,1);

					this.debug.push(consoleLog);

				
}
				this.debugLine++;

			
}
			console.log(consoleLog);

		
},

		debugEnable: function(){
	// enable debug console
			//hold on screen for more than 2s then can enable debug
			if(ig.input.pressed('click')){

				this.debugEnableTimer = new ig.Timer(2);

			
}
			if(this.debugEnableTimer && this.debugEnableTimer.delta() < 0){

				if(ig.input.released('click')){

					this.debugEnableTimer = null ;

				
}
			
}else if(this.debugEnableTimer && this.debugEnableTimer.delta() > 0){

				this.debugEnableTimer = null ;

				if(this.viewDebug){

					this.viewDebug = false;

				
}else{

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

