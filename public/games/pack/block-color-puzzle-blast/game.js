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
Loading:"LOADING",LogoLine1:"",LogoLine2:"",LogoLine3:"none",TapToStart:"TAP TO START"
},Game:{
SelectPlayer:"Select Player",Win:"You win!",Lose:"You lose!",GameOver:"GAME OVER",
Score:"Score",HighScore:"High Score",Time:"Time",Paused:"PAUSED",SelectTheme:"Selected",Best:"BEST  ",New:"NEW HIGH SCORE",Settings:"SETTINGS",Ok:"OK",ButtonLabels:{
Play:"PLAY",Continue:"Continue",Home:"Home",Replay:"Replay",Theme:"Theme",MoreGames:"MORE GAMES",SelectTheme:"Select",BuyTheme:"Buy for",Settings:"SETTINGS"
},Tutorial:{
FirstInstructionLine1:"Drag and drop the pieces",FirstInstructionLine2:"into empty slots on the board",SecondInstructionLine1:"Create full rows to eliminate tiles.",SecondInstructionLine2:"You score when a row is cleared",
ThirdInstructionLine1:"Clear 2 or more rows with a single",ThirdInstructionLine2:"move for bonus combo points.",ThirdInstructionLine3:"Money drops with every combo created."
}
},Results:{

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
Enabled:!0
},TapToStartAudioUnlock:{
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
var e=_SETTINGS.Ad.Mobile.Preroll.Rotation.Weight,f=e.MobileAdInGamePreroll,g=
f+e.MobileAdInGamePreroll2,e=g+e.MobileAdInGamePreroll3,j=Math.floor(100*Math.random());
console.log("seed: ",j);
j<=f?this.selectedOverlayName="MobileAdInGamePreroll":j<=g?this.selectedOverlayName="MobileAdInGamePreroll2":j<=e&&(this.selectedOverlayName="MobileAdInGamePreroll3");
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
},Timer:function(e){
var f=e,g=setInterval(function(){
MobileAdInGamePreroll.boxContents.header.text(MobileAdInGamePreroll.ready_in+f+"...");
MobileAdInGamePreroll.boxContents.footer.text(MobileAdInGamePreroll.loading);
f--;
0>f&&(clearInterval(g),MobileAdInGamePreroll.boxContents.close.css("left",MobileAdInGamePreroll.boxContents.body.width()-23),MobileAdInGamePreroll.boxContents.close.show(),MobileAdInGamePreroll.boxContents.header.html(MobileAdInGamePreroll.close),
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
var e=_SETTINGS.Ad.Mobile.Header.Rotation.Weight,f=e.MobileAdInGameHeader,g=f+e.MobileAdInGameHeader2,e=g+e.MobileAdInGameHeader3,j=Math.floor(100*Math.random());
console.log("seed: ",j);
j<=f?this.selectedOverlayName="MobileAdInGameHeader":j<=g?this.selectedOverlayName="MobileAdInGameHeader2":
j<=e&&(this.selectedOverlayName="MobileAdInGameHeader3");
console.log("Ad rotating header enabled")
}else this.selectedOverlayName="MobileAdInGameHeader",console.log("Ad rotating header disabled");
this.div=$("#"+this.selectedOverlayName);
this.game=$("#game");
this.div.width(this.ad_width);
this.div.height(this.ad_height);
this.div.css("left",this.game.position().left+(this.game.width()-this.div.width())/2);
this.div.css("top",0);
this.div.show(this.Timer(this.ad_duration))
},Timer:function(e){
var f=setInterval(function(){
e--;

0>e&&(MobileAdInGameHeader.div.hide(),clearInterval(f))
},1E3)
}
};
var MobileAdInGameFooter={
ad_duration:_SETTINGS.Ad.Mobile.Footer.Duration,ad_width:_SETTINGS.Ad.Mobile.Footer.Width,ad_height:_SETTINGS.Ad.Mobile.Footer.Height,Initialize:function(){
if(_SETTINGS.Ad.Mobile.Footer.Rotation.Enabled){
var e=_SETTINGS.Ad.Mobile.Footer.Rotation.Weight,f=e.MobileAdInGameFooter,g=f+e.MobileAdInGameFooter2,e=g+e.MobileAdInGameFooter3,j=Math.floor(100*Math.random());
console.log("seed: ",j);
j<=f?this.selectedOverlayName="MobileAdInGameFooter":j<=g?this.selectedOverlayName="MobileAdInGameFooter2":
j<=e&&(this.selectedOverlayName="MobileAdInGameFooter3");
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
Timer:function(e){
var f=setInterval(function(){
e--;
0>e&&(MobileAdInGameFooter.div.hide(),clearInterval(f))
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
var e=_SETTINGS.Ad.Mobile.End.Rotation.Weight,f=e.MobileAdInGameEnd,g=f+e.MobileAdInGameEnd2,e=g+e.MobileAdInGameEnd3,
j=Math.floor(100*Math.random());
console.log("seed: ",j);
j<=f?this.selectedOverlayName="MobileAdInGameEnd":j<=g?this.selectedOverlayName="MobileAdInGameEnd2":j<=e&&(this.selectedOverlayName="MobileAdInGameEnd3");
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
Timer:function(e){
var f=e,g=setInterval(function(){
MobileAdInGameEnd.boxContents.header.text(MobileAdInGameEnd.ready_in+f+"...");
MobileAdInGameEnd.boxContents.footer.text(MobileAdInGameEnd.loading);
f--;
0>f&&(clearInterval(g),MobileAdInGameEnd.boxContents.close.css("left",MobileAdInGameEnd.boxContents.body.width()-23),MobileAdInGameEnd.boxContents.close.show(),MobileAdInGameEnd.boxContents.header.html(MobileAdInGameEnd.close),MobileAdInGameEnd.boxContents.footer.text(""))
},1E3)
},Close:function(){
this.boxContents.close.hide();

this.overlay.hide()
}
};
!function(e,f){
"object"==typeof module&&"object"==typeof module.exports?module.exports=e.document?f(e,!0):function(e){
if(!e.document)throw Error("jQuery requires a window with a document");
return f(e)
}:f(e)
}("undefined"!=typeof window?window:this,function(e,f){
function g(e,f){
f=f||T;
var l=f.createElement("script");
l.text=e;
f.head.appendChild(l).parentNode.removeChild(l)
}function j(e){
var f=!!e&&"length"in e&&e.length,l=q.type(e);
return"function"!==l&&!q.isWindow(e)&&("array"===l||0===f||"number"==
typeof f&&0<f&&f-1 in e)
}function m(e,f){
return e.nodeName&&e.nodeName.toLowerCase()===f.toLowerCase()
}function n(e,f,l){
return q.isFunction(f)?q.grep(e,function(e,N){
return!!f.call(e,N,e)!==l
}):f.nodeType?q.grep(e,function(e){
return e===f!==l
}):"string"!=typeof f?q.grep(e,function(e){
return-1<Va.call(f,e)!==l
}):Ic.test(f)?q.filter(f,e,l):(f=q.filter(f,e),q.grep(e,function(e){
return-1<Va.call(f,e)!==l&&1===e.nodeType
}))
}function s(e,f){
for(;
(e=e[f])&&1!==e.nodeType;
);
return e
}function t(e){
return e
}
function l(e){
throw e;

}function r(e,f,l,g){
var j;
try{
e&&q.isFunction(j=e.promise)?j.call(e).done(f).fail(l):e&&q.isFunction(j=e.then)?j.call(e,f,l):f.apply(void 0,[e].slice(g))
}catch(m){
l.apply(void 0,[m])
}
}function p(){
T.removeEventListener("DOMContentLoaded",p);
e.removeEventListener("load",p);
q.ready()
}function u(){
this.expando=q.expando+u.uid++
}function v(e,f,l){
var g;
if(void 0===l&&1===e.nodeType)if(g="data-"+f.replace(Jc,"-$&").toLowerCase(),l=e.getAttribute(g),"string"==typeof l){
try{
l="true"===
l||"false"!==l&&("null"===l?null:l===+l+""?+l:Kc.test(l)?JSON.parse(l):l)
}catch(j){

}oa.set(e,f,l)
}else l=void 0;
return l
}function y(e,f,l,g){
var j,m=1,r=20,p=g?function(){
return g.cur()
}:function(){
return q.css(e,f,"")
},v=p(),n=l&&l[3]||(q.cssNumber[f]?"":"px"),u=(q.cssNumber[f]||"px"!==n&&+v)&&Wa.exec(q.css(e,f));
if(u&&u[3]!==n){
n=n||u[3];
l=l||[];
u=+v||1;
do m=m||".5",u/=m,q.style(e,f,u+n);
while(m!==(m=p()/v)&&1!==m&&--r)
}return l&&(u=+u||+v||0,j=l[1]?u+(l[1]+1)*l[2]:+l[2],g&&(g.unit=n,g.start=u,
g.end=j)),j
}function x(e,f){
for(var l,g,j=[],m=0,r=e.length;
m<r;
m++)if(g=e[m],g.style)if(l=g.style.display,f){
if("none"===l&&(j[m]=Q.get(g,"display")||null,j[m]||(g.style.display="")),""===g.style.display&&eb(g)){
l=j;
var p=m,v,n=void 0;
v=g.ownerDocument;
var u=g.nodeName;
v=(g=Tb[u])?g:(n=v.body.appendChild(v.createElement(u)),g=q.css(n,"display"),n.parentNode.removeChild(n),"none"===g&&(g="block"),Tb[u]=g,g);
l[p]=v
}
}else"none"!==l&&(j[m]="none",Q.set(g,"display",l));
for(m=0;
m<r;
m++)null!=j[m]&&(e[m].style.display=
j[m]);
return e
}function A(e,f){
var l;
return l="undefined"!=typeof e.getElementsByTagName?e.getElementsByTagName(f||"*"):"undefined"!=typeof e.querySelectorAll?e.querySelectorAll(f||"*"):[],void 0===f||f&&m(e,f)?q.merge([e],l):l
}function F(e,f){
for(var l=0,g=e.length;
l<g;
l++)Q.set(e[l],"globalEval",!f||Q.get(f[l],"globalEval"))
}function I(e,f,l,g,j){
for(var m,r,p,v,n=f.createDocumentFragment(),u=[],s=0,x=e.length;
s<x;
s++)if(m=e[s],m||0===m)if("object"===q.type(m))q.merge(u,m.nodeType?[m]:m);
else if(Lc.test(m)){
r=
r||n.appendChild(f.createElement("div"));
p=(Ub.exec(m)||["",""])[1].toLowerCase();
p=qa[p]||qa._default;
r.innerHTML=p[1]+q.htmlPrefilter(m)+p[2];
for(p=p[0];
p--;
)r=r.lastChild;
q.merge(u,r.childNodes);
r=n.firstChild;
r.textContent=""
}else u.push(f.createTextNode(m));
n.textContent="";
for(s=0;
m=u[s++];
)if(g&&-1<q.inArray(m,g))j&&j.push(m);
else if(v=q.contains(m.ownerDocument,m),r=A(n.appendChild(m),"script"),v&&F(r),l)for(p=0;
m=r[p++];
)Vb.test(m.type||"")&&l.push(m);
return n
}function J(){
return!0
}function H(){
return!1
}
function O(){
try{
return T.activeElement
}catch(e){

}
}function P(e,f,l,g,j,m){
var r,p;
if("object"==typeof f){
"string"!=typeof l&&(g=g||l,l=void 0);
for(p in f)P(e,p,l,g,f[p],m);
return e
}if(null==g&&null==j?(j=l,g=l=void 0):null==j&&("string"==typeof l?(j=g,g=void 0):(j=g,g=l,l=void 0)),!1===j)j=H;
else if(!j)return e;
return 1===m&&(r=j,j=function(e){
return q().off(e),r.apply(this,arguments)
},j.guid=r.guid||(r.guid=q.guid++)),e.each(function(){
q.event.add(this,f,j,g,l)
})
}function K(e,f){
return m(e,"table")&&
m(11!==f.nodeType?f:f.firstChild,"tr")?q(">tbody",e)[0]||e:e
}function V(e){
return e.type=(null!==e.getAttribute("type"))+"/"+e.type,e
}function Z(e){
var f=Mc.exec(e.type);
return f?e.type=f[1]:e.removeAttribute("type"),e
}function S(e,f){
var l,g,j,m,r,p;
if(1===f.nodeType){
if(Q.hasData(e)&&(l=Q.access(e),g=Q.set(f,l),p=l.events))for(j in delete g.handle,g.events={

},p){
l=0;
for(g=p[j].length;
l<g;
l++)q.event.add(f,j,p[j][l])
}oa.hasData(e)&&(m=oa.access(e),r=q.extend({

},m),oa.set(f,r))
}
}function M(e,f,l,
j){
f=Wb.apply([],f);
var m,r,p,v,n=0,u=e.length,s=u-1,x=f[0],t=q.isFunction(x);
if(t||1<u&&"string"==typeof x&&!ba.checkClone&&Nc.test(x))return e.each(function(g){
var m=e.eq(g);
t&&(f[0]=x.call(this,g,m.html()));
M(m,f,l,j)
});
if(u&&(m=I(f,e[0].ownerDocument,!1,e,j),r=m.firstChild,1===m.childNodes.length&&(m=r),r||j)){
r=q.map(A(m,"script"),V);
for(p=r.length;
n<u;
n++)v=m,n!==s&&(v=q.clone(v,!0,!0),p&&q.merge(r,A(v,"script"))),l.call(e[n],v,n);
if(p){
m=r[r.length-1].ownerDocument;
q.map(r,Z);
for(n=0;
n<p;
n++)v=
r[n],Vb.test(v.type||"")&&!Q.access(v,"globalEval")&&q.contains(m,v)&&(v.src?q._evalUrl&&q._evalUrl(v.src):g(v.textContent.replace(Pc,""),m))
}
}return e
}function B(e,f,l){
for(var g=f?q.filter(f,e):e,j=0;
null!=(f=g[j]);
j++)l||1!==f.nodeType||q.cleanData(A(f)),f.parentNode&&(l&&q.contains(f.ownerDocument,f)&&F(A(f,"script")),f.parentNode.removeChild(f));
return e
}function L(e,f,l){
var g,j,m,r,p=e.style;
return l=l||fb(e),l&&(r=l.getPropertyValue(f)||l[f],""!==r||q.contains(e.ownerDocument,e)||(r=q.style(e,
f)),!ba.pixelMarginRight()&&Bb.test(r)&&Xb.test(f)&&(g=p.width,j=p.minWidth,m=p.maxWidth,p.minWidth=p.maxWidth=p.width=r,r=l.width,p.width=g,p.minWidth=j,p.maxWidth=m)),void 0!==r?r+"":r
}function ma(e,f){
return{
get:function(){
return e()?void delete this.get:(this.get=f).apply(this,arguments)
}
}
}function z(e){
var f=q.cssProps[e];
if(!f){
var f=q.cssProps,l;
a:if(l=e,!(l in Yb)){
for(var g=l[0].toUpperCase()+l.slice(1),j=Zb.length;
j--;
)if(l=Zb[j]+g,l in Yb)break a;
l=void 0
}f=f[e]=l||e
}return f
}function na(e,
f,l){
return(e=Wa.exec(f))?Math.max(0,e[2]-(l||0))+(e[3]||"px"):f
}function ea(e,f,l,g,j){
var m=0;
for(f=l===(g?"border":"content")?4:"width"===f?1:0;
4>f;
f+=2)"margin"===l&&(m+=q.css(e,l+Ja[f],!0,j)),g?("content"===l&&(m-=q.css(e,"padding"+Ja[f],!0,j)),"margin"!==l&&(m-=q.css(e,"border"+Ja[f]+"Width",!0,j))):(m+=q.css(e,"padding"+Ja[f],!0,j),"padding"!==l&&(m+=q.css(e,"border"+Ja[f]+"Width",!0,j)));
return m
}function va(e,f,l){
var g,j=fb(e),m=L(e,f,j),r="border-box"===q.css(e,"boxSizing",!1,j);
return Bb.test(m)?
m:(g=r&&(ba.boxSizingReliable()||m===e.style[f]),"auto"===m&&(m=e["offset"+f[0].toUpperCase()+f.slice(1)]),m=parseFloat(m)||0,m+ea(e,f,l||(r?"border":"content"),g,j)+"px")
}function Y(e,f,l,g,j){
return new Y.prototype.init(e,f,l,g,j)
}function C(){
gb&&(!1===T.hidden&&e.requestAnimationFrame?e.requestAnimationFrame(C):e.setTimeout(C,q.fx.interval),q.fx.tick())
}function G(){
return e.setTimeout(function(){
Qa=void 0
}),Qa=q.now()
}function D(e,f){
var l,g=0,j={
height:e
};
for(f=f?1:0;
4>g;
g+=2-f)l=Ja[g],j["margin"+
l]=j["padding"+l]=e;
return f&&(j.opacity=j.width=e),j
}function E(e,f,l){
for(var g,j=(fa.tweeners[f]||[]).concat(fa.tweeners["*"]),m=0,r=j.length;
m<r;
m++)if(g=j[m].call(l,f,e))return g
}function fa(e,f,l){
var g,j,m=0,r=fa.prefilters.length,p=q.Deferred().always(function(){
delete v.elem
}),v=function(){
if(j)return!1;
for(var f=Qa||G(),f=Math.max(0,n.startTime+n.duration-f),l=1-(f/n.duration||0),g=0,W=n.tweens.length;
g<W;
g++)n.tweens[g].run(l);
return p.notifyWith(e,[n,l,f]),1>l&&W?f:(W||p.notifyWith(e,
[n,1,0]),p.resolveWith(e,[n]),!1)
},n=p.promise({
elem:e,props:q.extend({

},f),opts:q.extend(!0,{
specialEasing:{

},easing:q.easing._default
},l),originalProperties:f,originalOptions:l,startTime:Qa||G(),duration:l.duration,tweens:[],createTween:function(f,l){
var g=q.Tween(e,n.opts,f,l,n.opts.specialEasing[f]||n.opts.easing);
return n.tweens.push(g),g
},stop:function(f){
var l=0,g=f?n.tweens.length:0;
if(j)return this;
for(j=!0;
l<g;
l++)n.tweens[l].run(1);
return f?(p.notifyWith(e,[n,1,0]),p.resolveWith(e,[n,f])):
p.rejectWith(e,[n,f]),this
}
});
f=n.props;
l=n.opts.specialEasing;
var u,s,x,t;
for(g in f)if(u=q.camelCase(g),s=l[u],x=f[g],Array.isArray(x)&&(s=x[1],x=f[g]=x[0]),g!==u&&(f[u]=x,delete f[g]),t=q.cssHooks[u],t&&"expand"in t)for(g in x=t.expand(x),delete f[u],x)g in f||(f[g]=x[g],l[g]=s);
else l[u]=s;
for(;
m<r;
m++)if(g=fa.prefilters[m].call(n,e,f,n.opts))return q.isFunction(g.stop)&&(q._queueHooks(n.elem,n.opts.queue).stop=q.proxy(g.stop,g)),g;
return q.map(f,E,n),q.isFunction(n.opts.start)&&n.opts.start.call(e,
n),n.progress(n.opts.progress).done(n.opts.done,n.opts.complete).fail(n.opts.fail).always(n.opts.always),q.fx.timer(q.extend(v,{
elem:e,anim:n,queue:n.opts.queue
})),n
}function R(e){
return(e.match(ra)||[]).join(" ")
}function wa(e){
return e.getAttribute&&e.getAttribute("class")||""
}function ia(e,f,l,g){
var j;
if(Array.isArray(f))q.each(f,function(f,W){
l||Qc.test(e)?g(e,W):ia(e+"["+("object"==typeof W&&null!=W?f:"")+"]",W,l,g)
});
else if(l||"object"!==q.type(f))g(e,f);
else for(j in f)ia(e+"["+j+"]",f[j],
l,g)
}function ga(e){
return function(f,l){
"string"!=typeof f&&(l=f,f="*");
var g,j=0,m=f.toLowerCase().match(ra)||[];
if(q.isFunction(l))for(;
g=m[j++];
)"+"===g[0]?(g=g.slice(1)||"*",(e[g]=e[g]||[]).unshift(l)):(e[g]=e[g]||[]).push(l)
}
}function $b(e,f,l,g){
function j(p){
var n;
return m[p]=!0,q.each(e[p]||[],function(e,N){
var p=N(f,l,g);
return"string"!=typeof p||r||m[p]?r?!(n=p):void 0:(f.dataTypes.unshift(p),j(p),!1)
}),n
}var m={

},r=e===Cb;
return j(f.dataTypes[0])||!m["*"]&&j("*")
}function Db(e,f){
var l,
g,j=q.ajaxSettings.flatOptions||{

};
for(l in f)void 0!==f[l]&&((j[l]?e:g||(g={

}))[l]=f[l]);
return g&&q.extend(!0,e,g),e
}var Ka=[],T=e.document,Rc=Object.getPrototypeOf,La=Ka.slice,Wb=Ka.concat,Eb=Ka.push,Va=Ka.indexOf,hb={

},ac=hb.toString,ib=hb.hasOwnProperty,bc=ib.toString,Sc=bc.call(Object),ba={

},q=function(e,f){
return new q.fn.init(e,f)
},Fb=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,jb=/^-ms-/,Gb=/-([a-z])/g,Xa=function(e,f){
return f.toUpperCase()
};
q.fn=q.prototype={
jquery:"3.2.1",constructor:q,length:0,
toArray:function(){
return La.call(this)
},get:function(e){
return null==e?La.call(this):0>e?this[e+this.length]:this[e]
},pushStack:function(e){
e=q.merge(this.constructor(),e);
return e.prevObject=this,e
},each:function(e){
return q.each(this,e)
},map:function(e){
return this.pushStack(q.map(this,function(f,l){
return e.call(f,l,f)
}))
},slice:function(){
return this.pushStack(La.apply(this,arguments))
},first:function(){
return this.eq(0)
},last:function(){
return this.eq(-1)
},eq:function(e){
var f=this.length;
e=
+e+(0>e?f:0);
return this.pushStack(0<=e&&e<f?[this[e]]:[])
},end:function(){
return this.prevObject||this.constructor()
},push:Eb,sort:Ka.sort,splice:Ka.splice
};
q.extend=q.fn.extend=function(){
var e,f,l,g,j,m,r=arguments[0]||{

},p=1,n=arguments.length,v=!1;
"boolean"==typeof r&&(v=r,r=arguments[p]||{

},p++);
"object"==typeof r||q.isFunction(r)||(r={

});
for(p===n&&(r=this,p--);
p<n;
p++)if(null!=(e=arguments[p]))for(f in e)l=r[f],g=e[f],r!==g&&(v&&g&&(q.isPlainObject(g)||(j=Array.isArray(g)))?(j?(j=!1,m=l&&
Array.isArray(l)?l:[]):m=l&&q.isPlainObject(l)?l:{

},r[f]=q.extend(v,m,g)):void 0!==g&&(r[f]=g));
return r
};
q.extend({
expando:"jQuery"+("3.2.1"+Math.random()).replace(/\D/g,""),isReady:!0,error:function(e){
throw Error(e);

},noop:function(){

},isFunction:function(e){
return"function"===q.type(e)
},isWindow:function(e){
return null!=e&&e===e.window
},isNumeric:function(e){
var f=q.type(e);
return("number"===f||"string"===f)&&!isNaN(e-parseFloat(e))
},isPlainObject:function(e){
var f,l;
return!(!e||"[object Object]"!==
ac.call(e))&&(!(f=Rc(e))||(l=ib.call(f,"constructor")&&f.constructor,"function"==typeof l&&bc.call(l)===Sc))
},isEmptyObject:function(e){
for(var f in e)return!1;
return!0
},type:function(e){
return null==e?e+"":"object"==typeof e||"function"==typeof e?hb[ac.call(e)]||"object":typeof e
},globalEval:function(e){
g(e)
},camelCase:function(e){
return e.replace(jb,"ms-").replace(Gb,Xa)
},each:function(e,f){
var l,g=0;
if(j(e))for(l=e.length;
g<l&&!1!==f.call(e[g],g,e[g]);
g++);
else for(g in e)if(!1===f.call(e[g],g,
e[g]))break;
return e
},trim:function(e){
return null==e?"":(e+"").replace(Fb,"")
},makeArray:function(e,f){
var l=f||[];
return null!=e&&(j(Object(e))?q.merge(l,"string"==typeof e?[e]:e):Eb.call(l,e)),l
},inArray:function(e,f,l){
return null==f?-1:Va.call(f,e,l)
},merge:function(e,f){
for(var l=+f.length,g=0,j=e.length;
g<l;
g++)e[j++]=f[g];
return e.length=j,e
},grep:function(e,f,l){
for(var g=[],j=0,m=e.length,r=!l;
j<m;
j++)l=!f(e[j],j),l!==r&&g.push(e[j]);
return g
},map:function(e,f,l){
var g,m,r=0,p=[];
if(j(e))for(g=
e.length;
r<g;
r++)m=f(e[r],r,l),null!=m&&p.push(m);
else for(r in e)m=f(e[r],r,l),null!=m&&p.push(m);
return Wb.apply([],p)
},guid:1,proxy:function(e,f){
var l,g,j;
if("string"==typeof f&&(l=e[f],f=e,e=l),q.isFunction(e))return g=La.call(arguments,2),j=function(){
return e.apply(f||this,g.concat(La.call(arguments)))
},j.guid=e.guid=e.guid||q.guid++,j
},now:Date.now,support:ba
});
"function"==typeof Symbol&&(q.fn[Symbol.iterator]=Ka[Symbol.iterator]);
q.each("Boolean Number String Function Array Date RegExp Object Error Symbol".split(" "),
function(e,f){
hb["[object "+f+"]"]=f.toLowerCase()
});
var za,xa=e,aa=function(e,f,l,g){
var j,m,r,p,n,v=f&&f.ownerDocument,q=f?f.nodeType:9;
if(l=l||[],"string"!=typeof e||!e||1!==q&&9!==q&&11!==q)return l;
if(!g&&((f?f.ownerDocument||f:sa)!==X&&Ea(f),f=f||X,ta)){
if(11!==q&&(p=Tc.exec(e)))if(j=p[1])if(9===q){
if(!(m=f.getElementById(j)))return l;
if(m.id===j)return l.push(m),l
}else{
if(v&&(m=v.getElementById(j))&&Ya(f,m)&&m.id===j)return l.push(m),l
}else{
if(p[2])return Fa.apply(l,f.getElementsByTagName(e)),
l;
if((j=p[3])&&da.getElementsByClassName&&f.getElementsByClassName)return Fa.apply(l,f.getElementsByClassName(j)),l
}if(da.qsa&&!kb[e+" "]&&(!ja||!ja.test(e))){
if(1!==q)v=f,n=e;
else if("object"!==f.nodeName.toLowerCase()){
(r=f.getAttribute("id"))?r=r.replace(cc,dc):f.setAttribute("id",r=ca);
m=Za(e);
for(j=m.length;
j--;
)m[j]="#"+r+" "+lb(m[j]);
n=m.join(",");
v=Hb.test(e)&&Ib(f.parentNode)||f
}if(n)try{
return Fa.apply(l,v.querySelectorAll(n)),l
}catch(u){

}finally{
r===ca&&f.removeAttribute("id")
}
}
}return ec(e.replace(mb,
"$1"),f,l,g)
},ka=function(){
function e(l,g){
return f.push(l+" ")>U.cacheLength&&delete e[f.shift()],e[l+" "]=g
}var f=[];
return e
},pa=function(e){
return e[ca]=!0,e
},la=function(e){
var f=X.createElement("fieldset");
try{
return!!e(f)
}catch(l){
return!1
}finally{
f.parentNode&&f.parentNode.removeChild(f)
}
},Ga=function(e,f){
for(var l=e.split("|"),g=l.length;
g--;
)U.attrHandle[l[g]]=f
},Ha=function(e,f){
var l=f&&e,g=l&&1===e.nodeType&&1===f.nodeType&&e.sourceIndex-f.sourceIndex;
if(g)return g;
if(l)for(;
l=l.nextSibling;
)if(l===
f)return-1;
return e?1:-1
},$a=function(e){
return function(f){
return"input"===f.nodeName.toLowerCase()&&f.type===e
}
},nb=function(e){
return function(f){
var l=f.nodeName.toLowerCase();
return("input"===l||"button"===l)&&f.type===e
}
},fc=function(e){
return function(f){
return"form"in f?f.parentNode&&!1===f.disabled?"label"in f?"label"in f.parentNode?f.parentNode.disabled===e:f.disabled===e:f.isDisabled===e||f.isDisabled!==!e&&Uc(f)===e:f.disabled===e:"label"in f&&f.disabled===e
}
},Ma=function(e){
return pa(function(f){
return f=
+f,pa(function(l,g){
for(var j,m=e([],l.length,f),r=m.length;
r--;
)l[j=m[r]]&&(l[j]=!(g[j]=l[j]))
})
})
},Ib=function(e){
return e&&"undefined"!=typeof e.getElementsByTagName&&e
},ob=function(){

},lb=function(e){
for(var f=0,l=e.length,g="";
f<l;
f++)g+=e[f].value;
return g
},pb=function(e,f,l){
var g=f.dir,j=f.next,m=j||g,r=l&&"parentNode"===m,p=Vc++;
return f.first?function(f,l,j){
for(;
f=f[g];
)if(1===f.nodeType||r)return e(f,l,j);
return!1
}:function(f,l,W){
var n,v,ha,q=[Aa,p];
if(W)for(;
f=f[g];
){
if((1===f.nodeType||
r)&&e(f,l,W))return!0
}else for(;
f=f[g];
)if(1===f.nodeType||r)if(ha=f[ca]||(f[ca]={

}),v=ha[f.uniqueID]||(ha[f.uniqueID]={

}),j&&j===f.nodeName.toLowerCase())f=f[g]||f;
else{
if((n=v[m])&&n[0]===Aa&&n[1]===p)return q[2]=n[2];
if(v[m]=q,q[2]=e(f,l,W))return!0
}return!1
}
},Jb=function(e){
return 1<e.length?function(f,l,g){
for(var j=e.length;
j--;
)if(!e[j](f,l,g))return!1;
return!0
}:e[0]
},qb=function(e,f,l,g,j){
for(var m,r=[],p=0,n=e.length,v=null!=f;
p<n;
p++)(m=e[p])&&(l&&!l(m,g,j)||(r.push(m),v&&f.push(p)));
return r
},
Kb=function(e,f,l,g,j,m){
return g&&!g[ca]&&(g=Kb(g)),j&&!j[ca]&&(j=Kb(j,m)),pa(function(m,r,p,n){
var v,q,u=[],s=[],x=r.length,t;
if(!(t=m)){
t=f||"*";
for(var y=p.nodeType?[p]:p,Sb=[],H=0,E=y.length;
H<E;
H++)aa(t,y[H],Sb);
t=Sb
}t=!e||!m&&f?t:qb(t,u,e,p,n);
y=l?j||(m?e:x||g)?[]:r:t;
if(l&&l(t,y,p,n),g){
v=qb(y,s);
g(v,[],p,n);
for(p=v.length;
p--;
)(q=v[p])&&(y[s[p]]=!(t[s[p]]=q))
}if(m){
if(j||e){
if(j){
v=[];
for(p=y.length;
p--;
)(q=y[p])&&v.push(t[p]=q);
j(null,y=[],v,n)
}for(p=y.length;
p--;
)(q=y[p])&&-1<(v=j?Na(m,
q):u[p])&&(m[v]=!(r[v]=q))
}
}else y=qb(y===r?y.splice(x,y.length):y),j?j(null,r,y,n):Fa.apply(r,y)
})
},Lb=function(e){
var f,l,g,j=e.length,m=U.relative[e[0].type];
l=m||U.relative[" "];
for(var r=m?1:0,p=pb(function(e){
return e===f
},l,!0),n=pb(function(e){
return-1<Na(f,e)
},l,!0),v=[function(e,l,N){
e=!m&&(N||l!==rb)||((f=l).nodeType?p(e,l,N):n(e,l,N));
return f=null,e
}];
r<j;
r++)if(l=U.relative[e[r].type])v=[pb(Jb(v),l)];
else{
if(l=U.filter[e[r].type].apply(null,e[r].matches),l[ca]){
for(g=++r;
g<j&&!U.relative[e[g].type];
g++);

return Kb(1<r&&Jb(v),1<r&&lb(e.slice(0,r-1).concat({
value:" "===e[r-2].type?"*":""
})).replace(mb,"$1"),l,r<g&&Lb(e.slice(r,g)),g<j&&Lb(e=e.slice(g)),g<j&&lb(e))
}v.push(l)
}return Jb(v)
},Ra,da,U,sb,gc,Za,Mb,ec,rb,Ia,Sa,Ea,X,ua,ta,ja,Oa,tb,Ya,ca="sizzle"+1*new Date,sa=xa.document,Aa=0,Vc=0,hc=ka(),ic=ka(),kb=ka(),Nb=function(e,f){
return e===f&&(Sa=!0),0
},Wc={

}.hasOwnProperty,Pa=[],Xc=Pa.pop,Yc=Pa.push,Fa=Pa.push,jc=Pa.slice,Na=function(e,f){
for(var l=0,g=e.length;
l<g;
l++)if(e[l]===f)return l;
return-1
},
Zc=/[\x20\t\r\n\f]+/g,mb=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,$c=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,ad=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,bd=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,cd=RegExp(":((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:\\((('((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\")|((?:\\\\.|[^\\\\()[\\]]|\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:[\\x20\\t\\r\\n\\f]*([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|((?:\\\\.|[\\w-]|[^\x00-\\xa0])+))|)[\\x20\\t\\r\\n\\f]*\\])*)|.*)\\)|)"),
dd=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,ub={
ID:/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,TAG:/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,ATTR:RegExp("^\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:[\\x20\\t\\r\\n\\f]*([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|((?:\\\\.|[\\w-]|[^\x00-\\xa0])+))|)[\\x20\\t\\r\\n\\f]*\\]"),PSEUDO:RegExp("^:((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:\\((('((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\")|((?:\\\\.|[^\\\\()[\\]]|\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:[\\x20\\t\\r\\n\\f]*([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|((?:\\\\.|[\\w-]|[^\x00-\\xa0])+))|)[\\x20\\t\\r\\n\\f]*\\])*)|.*)\\)|)"),
CHILD:RegExp("^:(only|first|last|nth|nth-last)-(child|of-type)(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)","i"),bool:RegExp("^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$","i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)",
"i")
},ed=/^(?:input|select|textarea|button)$/i,fd=/^h\d$/i,ab=/^[^{
]+\{
\s*\[native \w/,Tc=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,Hb=/[+~]/,Ba=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,Ca=function(e,f,l){
e="0x"+f-65536;
return e!==e||l?f:0>e?String.fromCharCode(e+65536):String.fromCharCode(e>>10|55296,1023&e|56320)
},cc=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,dc=function(e,f){
return f?"\x00"===e?"\ufffd":e.slice(0,-1)+"\\"+e.charCodeAt(e.length-1).toString(16)+" ":"\\"+e
},kc=function(){
Ea()
},
Uc=pb(function(e){
return!0===e.disabled&&("form"in e||"label"in e)
},{
dir:"parentNode",next:"legend"
});
try{
Fa.apply(Pa=jc.call(sa.childNodes),sa.childNodes),Pa[sa.childNodes.length].nodeType
}catch(Id){
Fa={
apply:Pa.length?function(e,f){
Yc.apply(e,jc.call(f))
}:function(e,f){
for(var l=e.length,g=0;
e[l++]=f[g++];
);
e.length=l-1
}
}
}da=aa.support={

};
gc=aa.isXML=function(e){
e=e&&(e.ownerDocument||e).documentElement;
return!!e&&"HTML"!==e.nodeName
};
Ea=aa.setDocument=function(e){
var f,l;
e=e?e.ownerDocument||e:
sa;
return e!==X&&9===e.nodeType&&e.documentElement?(X=e,ua=X.documentElement,ta=!gc(X),sa!==X&&(l=X.defaultView)&&l.top!==l&&(l.addEventListener?l.addEventListener("unload",kc,!1):l.attachEvent&&l.attachEvent("onunload",kc)),da.attributes=la(function(e){
return e.className="i",!e.getAttribute("className")
}),da.getElementsByTagName=la(function(e){
return e.appendChild(X.createComment("")),!e.getElementsByTagName("*").length
}),da.getElementsByClassName=ab.test(X.getElementsByClassName),da.getById=la(function(e){
return ua.appendChild(e).id=
ca,!X.getElementsByName||!X.getElementsByName(ca).length
}),da.getById?(U.filter.ID=function(e){
var f=e.replace(Ba,Ca);
return function(e){
return e.getAttribute("id")===f
}
},U.find.ID=function(e,f){
if("undefined"!=typeof f.getElementById&&ta){
var l=f.getElementById(e);
return l?[l]:[]
}
}):(U.filter.ID=function(e){
var f=e.replace(Ba,Ca);
return function(e){
return(e="undefined"!=typeof e.getAttributeNode&&e.getAttributeNode("id"))&&e.value===f
}
},U.find.ID=function(e,f){
if("undefined"!=typeof f.getElementById&&
ta){
var l,g,N,j=f.getElementById(e);
if(j){
if(l=j.getAttributeNode("id"),l&&l.value===e)return[j];
N=f.getElementsByName(e);
for(g=0;
j=N[g++];
)if(l=j.getAttributeNode("id"),l&&l.value===e)return[j]
}return[]
}
}),U.find.TAG=da.getElementsByTagName?function(e,f){
return"undefined"!=typeof f.getElementsByTagName?f.getElementsByTagName(e):da.qsa?f.querySelectorAll(e):void 0
}:function(e,f){
var l,g=[],N=0,j=f.getElementsByTagName(e);
if("*"===e){
for(;
l=j[N++];
)1===l.nodeType&&g.push(l);
return g
}return j
},U.find.CLASS=
da.getElementsByClassName&&function(e,f){
if("undefined"!=typeof f.getElementsByClassName&&ta)return f.getElementsByClassName(e)
},Oa=[],ja=[],(da.qsa=ab.test(X.querySelectorAll))&&(la(function(e){
ua.appendChild(e).innerHTML="<a id='"+ca+"'></a><select id='"+ca+"-\r\\' msallowcapture=''><option selected=''></option></select>";
e.querySelectorAll("[msallowcapture^='']").length&&ja.push("[*^$]=[\\x20\\t\\r\\n\\f]*(?:''|\"\")");
e.querySelectorAll("[selected]").length||ja.push("\\[[\\x20\\t\\r\\n\\f]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)");

e.querySelectorAll("[id~="+ca+"-]").length||ja.push("~=");
e.querySelectorAll(":checked").length||ja.push(":checked");
e.querySelectorAll("a#"+ca+"+*").length||ja.push(".#.+[+~]")
}),la(function(e){
e.innerHTML="<a href='' disabled='disabled'></a><select disabled='disabled'><option/></select>";
var f=X.createElement("input");
f.setAttribute("type","hidden");
e.appendChild(f).setAttribute("name","D");
e.querySelectorAll("[name=d]").length&&ja.push("name[\\x20\\t\\r\\n\\f]*[*^$|!~]?=");
2!==e.querySelectorAll(":enabled").length&&
ja.push(":enabled",":disabled");
ua.appendChild(e).disabled=!0;
2!==e.querySelectorAll(":disabled").length&&ja.push(":enabled",":disabled");
e.querySelectorAll("*,:x");
ja.push(",.*:")
})),(da.matchesSelector=ab.test(tb=ua.matches||ua.webkitMatchesSelector||ua.mozMatchesSelector||ua.oMatchesSelector||ua.msMatchesSelector))&&la(function(e){
da.disconnectedMatch=tb.call(e,"*");
tb.call(e,"[s!='']:x");
Oa.push("!=",":((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:\\((('((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\")|((?:\\\\.|[^\\\\()[\\]]|\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:[\\x20\\t\\r\\n\\f]*([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|((?:\\\\.|[\\w-]|[^\x00-\\xa0])+))|)[\\x20\\t\\r\\n\\f]*\\])*)|.*)\\)|)")
}),
ja=ja.length&&RegExp(ja.join("|")),Oa=Oa.length&&RegExp(Oa.join("|")),f=ab.test(ua.compareDocumentPosition),Ya=f||ab.test(ua.contains)?function(e,f){
var l=9===e.nodeType?e.documentElement:e,g=f&&f.parentNode;
return e===g||!(!g||1!==g.nodeType||!(l.contains?l.contains(g):e.compareDocumentPosition&&16&e.compareDocumentPosition(g)))
}:function(e,f){
if(f)for(;
f=f.parentNode;
)if(f===e)return!0;
return!1
},Nb=f?function(e,f){
if(e===f)return Sa=!0,0;
var l=!e.compareDocumentPosition-!f.compareDocumentPosition;

return l?l:(l=(e.ownerDocument||e)===(f.ownerDocument||f)?e.compareDocumentPosition(f):1,1&l||!da.sortDetached&&f.compareDocumentPosition(e)===l?e===X||e.ownerDocument===sa&&Ya(sa,e)?-1:f===X||f.ownerDocument===sa&&Ya(sa,f)?1:Ia?Na(Ia,e)-Na(Ia,f):0:4&l?-1:1)
}:function(e,f){
if(e===f)return Sa=!0,0;
var l,g=0;
l=e.parentNode;
var N=f.parentNode,j=[e],m=[f];
if(!l||!N)return e===X?-1:f===X?1:l?-1:N?1:Ia?Na(Ia,e)-Na(Ia,f):0;
if(l===N)return Ha(e,f);
for(l=e;
l=l.parentNode;
)j.unshift(l);
for(l=f;
l=l.parentNode;
)m.unshift(l);

for(;
j[g]===m[g];
)g++;
return g?Ha(j[g],m[g]):j[g]===sa?-1:m[g]===sa?1:0
},X):X
};
aa.matches=function(e,f){
return aa(e,null,null,f)
};
aa.matchesSelector=function(e,f){
if((e.ownerDocument||e)!==X&&Ea(e),f=f.replace(bd,"='$1']"),da.matchesSelector&&ta&&!kb[f+" "]&&(!Oa||!Oa.test(f))&&(!ja||!ja.test(f)))try{
var l=tb.call(e,f);
if(l||da.disconnectedMatch||e.document&&11!==e.document.nodeType)return l
}catch(g){

}return 0<aa(f,X,null,[e]).length
};
aa.contains=function(e,f){
return(e.ownerDocument||e)!==X&&Ea(e),
Ya(e,f)
};
aa.attr=function(e,f){
(e.ownerDocument||e)!==X&&Ea(e);
var l=U.attrHandle[f.toLowerCase()],l=l&&Wc.call(U.attrHandle,f.toLowerCase())?l(e,f,!ta):void 0;
return void 0!==l?l:da.attributes||!ta?e.getAttribute(f):(l=e.getAttributeNode(f))&&l.specified?l.value:null
};
aa.escape=function(e){
return(e+"").replace(cc,dc)
};
aa.error=function(e){
throw Error("Syntax error, unrecognized expression: "+e);

};
aa.uniqueSort=function(e){
var f,l=[],g=0,j=0;
if(Sa=!da.detectDuplicates,Ia=!da.sortStable&&e.slice(0),
e.sort(Nb),Sa){
for(;
f=e[j++];
)f===e[j]&&(g=l.push(j));
for(;
g--;
)e.splice(l[g],1)
}return Ia=null,e
};
sb=aa.getText=function(e){
var f,l="",g=0;
if(f=e.nodeType)if(1===f||9===f||11===f){
if("string"==typeof e.textContent)return e.textContent;
for(e=e.firstChild;
e;
e=e.nextSibling)l+=sb(e)
}else{
if(3===f||4===f)return e.nodeValue
}else for(;
f=e[g++];
)l+=sb(f);
return l
};
U=aa.selectors={
cacheLength:50,createPseudo:pa,match:ub,attrHandle:{

},find:{

},relative:{
">":{
dir:"parentNode",first:!0
}," ":{
dir:"parentNode"
},
"+":{
dir:"previousSibling",first:!0
},"~":{
dir:"previousSibling"
}
},preFilter:{
ATTR:function(e){
return e[1]=e[1].replace(Ba,Ca),e[3]=(e[3]||e[4]||e[5]||"").replace(Ba,Ca),"~="===e[2]&&(e[3]=" "+e[3]+" "),e.slice(0,4)
},CHILD:function(e){
return e[1]=e[1].toLowerCase(),"nth"===e[1].slice(0,3)?(e[3]||aa.error(e[0]),e[4]=+(e[4]?e[5]+(e[6]||1):2*("even"===e[3]||"odd"===e[3])),e[5]=+(e[7]+e[8]||"odd"===e[3])):e[3]&&aa.error(e[0]),e
},PSEUDO:function(e){
var f,l=!e[6]&&e[2];
return ub.CHILD.test(e[0])?null:(e[3]?
e[2]=e[4]||e[5]||"":l&&cd.test(l)&&(f=Za(l,!0))&&(f=l.indexOf(")",l.length-f)-l.length)&&(e[0]=e[0].slice(0,f),e[2]=l.slice(0,f)),e.slice(0,3))
}
},filter:{
TAG:function(e){
var f=e.replace(Ba,Ca).toLowerCase();
return"*"===e?function(){
return!0
}:function(e){
return e.nodeName&&e.nodeName.toLowerCase()===f
}
},CLASS:function(e){
var f=hc[e+" "];
return f||(f=RegExp("(^|[\\x20\\t\\r\\n\\f])"+e+"([\\x20\\t\\r\\n\\f]|$)"))&&hc(e,function(e){
return f.test("string"==typeof e.className&&e.className||"undefined"!=
typeof e.getAttribute&&e.getAttribute("class")||"")
})
},ATTR:function(e,f,l){
return function(g){
g=aa.attr(g,e);
return null==g?"!="===f:!f||(g+="","="===f?g===l:"!="===f?g!==l:"^="===f?l&&0===g.indexOf(l):"*="===f?l&&-1<g.indexOf(l):"$="===f?l&&g.slice(-l.length)===l:"~="===f?-1<(" "+g.replace(Zc," ")+" ").indexOf(l):"|="===f&&(g===l||g.slice(0,l.length+1)===l+"-"))
}
},CHILD:function(e,f,l,g,j){
var m="nth"!==e.slice(0,3),r="last"!==e.slice(-4),p="of-type"===f;
return 1===g&&0===j?function(e){
return!!e.parentNode
}:
function(f,l,W){
var v,n,q,u,ha,s;
l=m!==r?"nextSibling":"previousSibling";
var x=f.parentNode,t=p&&f.nodeName.toLowerCase();
W=!W&&!p;
var y=!1;
if(x){
if(m){
for(;
l;
){
for(u=f;
u=u[l];
)if(p?u.nodeName.toLowerCase()===t:1===u.nodeType)return!1;
s=l="only"===e&&!s&&"nextSibling"
}return!0
}if(s=[r?x.firstChild:x.lastChild],r&&W){
u=x;
q=u[ca]||(u[ca]={

});
n=q[u.uniqueID]||(q[u.uniqueID]={

});
v=n[e]||[];
y=(ha=v[0]===Aa&&v[1])&&v[2];
for(u=ha&&x.childNodes[ha];
u=++ha&&u&&u[l]||(y=ha=0)||s.pop();
)if(1===u.nodeType&&++y&&
u===f){
n[e]=[Aa,ha,y];
break
}
}else if(W&&(u=f,q=u[ca]||(u[ca]={

}),n=q[u.uniqueID]||(q[u.uniqueID]={

}),v=n[e]||[],ha=v[0]===Aa&&v[1],y=ha),!1===y)for(;
(u=++ha&&u&&u[l]||(y=ha=0)||s.pop())&&(!(p?u.nodeName.toLowerCase()===t:1===u.nodeType)||!++y||!(W&&(q=u[ca]||(u[ca]={

}),n=q[u.uniqueID]||(q[u.uniqueID]={

}),n[e]=[Aa,y]),u===f));
);
return y-=j,y===g||0===y%g&&0<=y/g
}
}
},PSEUDO:function(e,f){
var l,g=U.pseudos[e]||U.setFilters[e.toLowerCase()]||aa.error("unsupported pseudo: "+e);
return g[ca]?g(f):1<g.length?
(l=[e,e,"",f],U.setFilters.hasOwnProperty(e.toLowerCase())?pa(function(e,l){
for(var N,j=g(e,f),m=j.length;
m--;
)N=Na(e,j[m]),e[N]=!(l[N]=j[m])
}):function(e){
return g(e,0,l)
}):g
}
},pseudos:{
not:pa(function(e){
var f=[],l=[],g=Mb(e.replace(mb,"$1"));
return g[ca]?pa(function(e,f,l,N){
var j;
l=g(e,null,N,[]);
for(N=e.length;
N--;
)(j=l[N])&&(e[N]=!(f[N]=j))
}):function(e,N,j){
return f[0]=e,g(f,null,j,l),f[0]=null,!l.pop()
}
}),has:pa(function(e){
return function(f){
return 0<aa(e,f).length
}
}),contains:pa(function(e){
return e=
e.replace(Ba,Ca),function(f){
return-1<(f.textContent||f.innerText||sb(f)).indexOf(e)
}
}),lang:pa(function(e){
return dd.test(e||"")||aa.error("unsupported lang: "+e),e=e.replace(Ba,Ca).toLowerCase(),function(f){
var l;
do if(l=ta?f.lang:f.getAttribute("xml:lang")||f.getAttribute("lang"))return l=l.toLowerCase(),l===e||0===l.indexOf(e+"-");
while((f=f.parentNode)&&1===f.nodeType);
return!1
}
}),target:function(e){
var f=xa.location&&xa.location.hash;
return f&&f.slice(1)===e.id
},root:function(e){
return e===
ua
},focus:function(e){
return e===X.activeElement&&(!X.hasFocus||X.hasFocus())&&!(!e.type&&!e.href&&!~e.tabIndex)
},enabled:fc(!1),disabled:fc(!0),checked:function(e){
var f=e.nodeName.toLowerCase();
return"input"===f&&!!e.checked||"option"===f&&!!e.selected
},selected:function(e){
return e.parentNode&&e.parentNode.selectedIndex,!0===e.selected
},empty:function(e){
for(e=e.firstChild;
e;
e=e.nextSibling)if(6>e.nodeType)return!1;
return!0
},parent:function(e){
return!U.pseudos.empty(e)
},header:function(e){
return fd.test(e.nodeName)
},
input:function(e){
return ed.test(e.nodeName)
},button:function(e){
var f=e.nodeName.toLowerCase();
return"input"===f&&"button"===e.type||"button"===f
},text:function(e){
var f;
return"input"===e.nodeName.toLowerCase()&&"text"===e.type&&(null==(f=e.getAttribute("type"))||"text"===f.toLowerCase())
},first:Ma(function(){
return[0]
}),last:Ma(function(e,f){
return[f-1]
}),eq:Ma(function(e,f,l){
return[0>l?l+f:l]
}),even:Ma(function(e,f){
for(var l=0;
l<f;
l+=2)e.push(l);
return e
}),odd:Ma(function(e,f){
for(var l=1;
l<
f;
l+=2)e.push(l);
return e
}),lt:Ma(function(e,f,l){
for(f=0>l?l+f:l;
0<=--f;
)e.push(f);
return e
}),gt:Ma(function(e,f,l){
for(l=0>l?l+f:l;
++l<f;
)e.push(l);
return e
})
}
};
U.pseudos.nth=U.pseudos.eq;
for(Ra in{
radio:!0,checkbox:!0,file:!0,password:!0,image:!0
})U.pseudos[Ra]=$a(Ra);
for(Ra in{
submit:!0,reset:!0
})U.pseudos[Ra]=nb(Ra);
ob.prototype=U.filters=U.pseudos;
U.setFilters=new ob;
Za=aa.tokenize=function(e,f){
var l,g,j,m,r,p,v;
if(r=ic[e+" "])return f?0:r.slice(0);
r=e;
p=[];
for(v=U.preFilter;
r;
){
l&&!(g=$c.exec(r))||
(g&&(r=r.slice(g[0].length)||r),p.push(j=[]));
l=!1;
(g=ad.exec(r))&&(l=g.shift(),j.push({
value:l,type:g[0].replace(mb," ")
}),r=r.slice(l.length));
for(m in U.filter)!(g=ub[m].exec(r))||v[m]&&!(g=v[m](g))||(l=g.shift(),j.push({
value:l,type:m,matches:g
}),r=r.slice(l.length));
if(!l)break
}return f?r.length:r?aa.error(e):ic(e,p).slice(0)
};
za=(Mb=aa.compile=function(e,f){
var l,g=[],j=[],m=kb[e+" "];
if(!m){
f||(f=Za(e));
for(l=f.length;
l--;
)m=Lb(f[l]),m[ca]?g.push(m):j.push(m);
l=kb;
var r=0<g.length,p=0<j.length,
m=function(e,f,l,N,m){
var v,n,W,q=0,u="0",ha=e&&[],s=[],y=rb,x=e||p&&U.find.TAG("*",m),t=Aa+=null==y?1:Math.random()||0.1,H=x.length;
for(m&&(rb=f===X||f||m);
u!==H&&null!=(v=x[u]);
u++){
if(p&&v){
n=0;
for(f||v.ownerDocument===X||(Ea(v),l=!ta);
W=j[n++];
)if(W(v,f||X,l)){
N.push(v);
break
}m&&(Aa=t)
}r&&((v=!W&&v)&&q--,e&&ha.push(v))
}if(q+=u,r&&u!==q){
for(n=0;
W=g[n++];
)W(ha,s,f,l);
if(e){
if(0<q)for(;
u--;
)ha[u]||s[u]||(s[u]=Xc.call(N));
s=qb(s)
}Fa.apply(N,s);
m&&!e&&0<s.length&&1<q+g.length&&aa.uniqueSort(N)
}return m&&
(Aa=t,rb=y),ha
},m=r?pa(m):m,m=l(e,m);
m.selector=e
}return m
},ec=aa.select=function(e,f,l,g){
var j,m,r,p,v,n="function"==typeof e&&e,q=!g&&Za(e=n.selector||e);
if(l=l||[],1===q.length){
if(m=q[0]=q[0].slice(0),2<m.length&&"ID"===(r=m[0]).type&&9===f.nodeType&&ta&&U.relative[m[1].type]){
if(f=(U.find.ID(r.matches[0].replace(Ba,Ca),f)||[])[0],!f)return l;
n&&(f=f.parentNode);
e=e.slice(m.shift().value.length)
}for(j=ub.needsContext.test(e)?0:m.length;
j--&&!(r=m[j],U.relative[p=r.type]);
)if((v=U.find[p])&&(g=
v(r.matches[0].replace(Ba,Ca),Hb.test(m[0].type)&&Ib(f.parentNode)||f))){
if(m.splice(j,1),e=g.length&&lb(m),!e)return Fa.apply(l,g),l;
break
}
}return(n||Mb(e,q))(g,f,!ta,l,!f||Hb.test(e)&&Ib(f.parentNode)||f),l
},da.sortStable=ca.split("").sort(Nb).join("")===ca,da.detectDuplicates=!!Sa,Ea(),da.sortDetached=la(function(e){
return 1&e.compareDocumentPosition(X.createElement("fieldset"))
}),la(function(e){
return e.innerHTML="<a href='#'></a>","#"===e.firstChild.getAttribute("href")
})||Ga("type|href|height|width",
function(e,f,l){
if(!l)return e.getAttribute(f,"type"===f.toLowerCase()?1:2)
}),da.attributes&&la(function(e){
return e.innerHTML="<input/>",e.firstChild.setAttribute("value",""),""===e.firstChild.getAttribute("value")
})||Ga("value",function(e,f,l){
if(!l&&"input"===e.nodeName.toLowerCase())return e.defaultValue
}),la(function(e){
return null==e.getAttribute("disabled")
})||Ga("checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped",function(e,
f,l){
var g;
if(!l)return!0===e[f]?f.toLowerCase():(g=e.getAttributeNode(f))&&g.specified?g.value:null
}),aa);
q.find=za;
q.expr=za.selectors;
q.expr[":"]=q.expr.pseudos;
q.uniqueSort=q.unique=za.uniqueSort;
q.text=za.getText;
q.isXMLDoc=za.isXML;
q.contains=za.contains;
q.escapeSelector=za.escape;
var Ta=function(e,f,l){
for(var g=[],j=void 0!==l;
(e=e[f])&&9!==e.nodeType;
)if(1===e.nodeType){
if(j&&q(e).is(l))break;
g.push(e)
}return g
},lc=function(e,f){
for(var l=[];
e;
e=e.nextSibling)1===e.nodeType&&e!==f&&l.push(e);

return l
},mc=q.expr.match.needsContext,nc=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,Ic=/^.[^:#\[\.,]*$/;
q.filter=function(e,f,l){
var g=f[0];
return l&&(e=":not("+e+")"),1===f.length&&1===g.nodeType?q.find.matchesSelector(g,e)?[g]:[]:q.find.matches(e,q.grep(f,function(e){
return 1===e.nodeType
}))
};
q.fn.extend({
find:function(e){
var f,l,g=this.length,j=this;
if("string"!=typeof e)return this.pushStack(q(e).filter(function(){
for(f=0;
f<g;
f++)if(q.contains(j[f],this))return!0
}));
l=
this.pushStack([]);
for(f=0;
f<g;
f++)q.find(e,j[f],l);
return 1<g?q.uniqueSort(l):l
},filter:function(e){
return this.pushStack(n(this,e||[],!1))
},not:function(e){
return this.pushStack(n(this,e||[],!0))
},is:function(e){
return!!n(this,"string"==typeof e&&mc.test(e)?q(e):e||[],!1).length
}
});
var oc,gd=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(q.fn.init=function(e,f,l){
var g,j;
if(!e)return this;
if(l=l||oc,"string"==typeof e){
if(g="<"===e[0]&&">"===e[e.length-1]&&3<=e.length?[null,e,null]:gd.exec(e),!g||!g[1]&&
f)return!f||f.jquery?(f||l).find(e):this.constructor(f).find(e);
if(g[1]){
if(f=f instanceof q?f[0]:f,q.merge(this,q.parseHTML(g[1],f&&f.nodeType?f.ownerDocument||f:T,!0)),nc.test(g[1])&&q.isPlainObject(f))for(g in f)q.isFunction(this[g])?this[g](f[g]):this.attr(g,f[g]);
return this
}return j=T.getElementById(g[2]),j&&(this[0]=j,this.length=1),this
}return e.nodeType?(this[0]=e,this.length=1,this):q.isFunction(e)?void 0!==l.ready?l.ready(e):e(q):q.makeArray(e,this)
}).prototype=q.fn;
oc=q(T);
var hd=/^(?:parents|prev(?:Until|All))/,
id={
children:!0,contents:!0,next:!0,prev:!0
};
q.fn.extend({
has:function(e){
var f=q(e,this),l=f.length;
return this.filter(function(){
for(var e=0;
e<l;
e++)if(q.contains(this,f[e]))return!0
})
},closest:function(e,f){
var l,g=0,j=this.length,m=[],r="string"!=typeof e&&q(e);
if(!mc.test(e))for(;
g<j;
g++)for(l=this[g];
l&&l!==f;
l=l.parentNode)if(11>l.nodeType&&(r?-1<r.index(l):1===l.nodeType&&q.find.matchesSelector(l,e))){
m.push(l);
break
}return this.pushStack(1<m.length?q.uniqueSort(m):m)
},index:function(e){
return e?
"string"==typeof e?Va.call(q(e),this[0]):Va.call(this,e.jquery?e[0]:e):this[0]&&this[0].parentNode?this.first().prevAll().length:-1
},add:function(e,f){
return this.pushStack(q.uniqueSort(q.merge(this.get(),q(e,f))))
},addBack:function(e){
return this.add(null==e?this.prevObject:this.prevObject.filter(e))
}
});
q.each({
parent:function(e){
return(e=e.parentNode)&&11!==e.nodeType?e:null
},parents:function(e){
return Ta(e,"parentNode")
},parentsUntil:function(e,f,l){
return Ta(e,"parentNode",l)
},next:function(e){
return s(e,
"nextSibling")
},prev:function(e){
return s(e,"previousSibling")
},nextAll:function(e){
return Ta(e,"nextSibling")
},prevAll:function(e){
return Ta(e,"previousSibling")
},nextUntil:function(e,f,l){
return Ta(e,"nextSibling",l)
},prevUntil:function(e,f,l){
return Ta(e,"previousSibling",l)
},siblings:function(e){
return lc((e.parentNode||{

}).firstChild,e)
},children:function(e){
return lc(e.firstChild)
},contents:function(e){
return m(e,"iframe")?e.contentDocument:(m(e,"template")&&(e=e.content||e),q.merge([],e.childNodes))
}
},
function(e,f){
q.fn[e]=function(l,g){
var j=q.map(this,f,l);
return"Until"!==e.slice(-5)&&(g=l),g&&"string"==typeof g&&(j=q.filter(g,j)),1<this.length&&(id[e]||q.uniqueSort(j),hd.test(e)&&j.reverse()),this.pushStack(j)
}
});
var ra=/[^\x20\t\r\n\f]+/g;
q.Callbacks=function(e){
var f;
if("string"==typeof e){
var l={

};
f=(q.each(e.match(ra)||[],function(e,f){
l[f]=!0
}),l)
}else f=q.extend({

},e);
e=f;
var g,j,m,r,p=[],v=[],n=-1,u=function(){
r=r||e.once;
for(m=g=!0;
v.length;
n=-1)for(j=v.shift();
++n<p.length;
)!1===p[n].apply(j[0],
j[1])&&e.stopOnFalse&&(n=p.length,j=!1);
e.memory||(j=!1);
g=!1;
r&&(p=j?[]:"")
},s={
add:function(){
return p&&(j&&!g&&(n=p.length-1,v.push(j)),function Oc(f){
q.each(f,function(f,l){
q.isFunction(l)?e.unique&&s.has(l)||p.push(l):l&&l.length&&"string"!==q.type(l)&&Oc(l)
})
}(arguments),j&&!g&&u()),this
},remove:function(){
return q.each(arguments,function(e,f){
for(var l;
-1<(l=q.inArray(f,p,l));
)p.splice(l,1),l<=n&&n--
}),this
},has:function(e){
return e?-1<q.inArray(e,p):0<p.length
},empty:function(){
return p&&
(p=[]),this
},disable:function(){
return r=v=[],p=j="",this
},disabled:function(){
return!p
},lock:function(){
return r=v=[],j||g||(p=j=""),this
},locked:function(){
return!!r
},fireWith:function(e,f){
return r||(f=f||[],f=[e,f.slice?f.slice():f],v.push(f),g||u()),this
},fire:function(){
return s.fireWith(this,arguments),this
},fired:function(){
return!!m
}
};
return s
};
q.extend({
Deferred:function(f){
var g=[["notify","progress",q.Callbacks("memory"),q.Callbacks("memory"),2],["resolve","done",q.Callbacks("once memory"),
q.Callbacks("once memory"),0,"resolved"],["reject","fail",q.Callbacks("once memory"),q.Callbacks("once memory"),1,"rejected"]],j="pending",m={
state:function(){
return j
},always:function(){
return r.done(arguments).fail(arguments),this
},"catch":function(e){
return m.then(null,e)
},pipe:function(){
var e=arguments;
return q.Deferred(function(f){
q.each(g,function(l,g){
var j=q.isFunction(e[g[4]])&&e[g[4]];
r[g[1]](function(){
var e=j&&j.apply(this,arguments);
e&&q.isFunction(e.promise)?e.promise().progress(f.notify).done(f.resolve).fail(f.reject):
f[g[0]+"With"](this,j?[e]:arguments)
})
});
e=null
}).promise()
},then:function(f,j,m){
function r(f,g,j,m){
return function(){
var p=this,v=arguments,n=function(){
var e,n;
if(!(f<N)){
if(e=j.apply(p,v),e===g.promise())throw new TypeError("Thenable self-resolution");
n=e&&("object"==typeof e||"function"==typeof e)&&e.then;
q.isFunction(n)?m?n.call(e,r(N,g,t,m),r(N,g,l,m)):(N++,n.call(e,r(N,g,t,m),r(N,g,l,m),r(N,g,t,g.notifyWith))):(j!==t&&(p=void 0,v=[e]),(m||g.resolveWith)(p,v))
}
},u=m?n:function(){
try{
n()
}catch(e){
q.Deferred.exceptionHook&&
q.Deferred.exceptionHook(e,u.stackTrace),f+1>=N&&(j!==l&&(p=void 0,v=[e]),g.rejectWith(p,v))
}
};
f?u():(q.Deferred.getStackHook&&(u.stackTrace=q.Deferred.getStackHook()),e.setTimeout(u))
}
}var N=0;
return q.Deferred(function(e){
g[0][3].add(r(0,e,q.isFunction(m)?m:t,e.notifyWith));
g[1][3].add(r(0,e,q.isFunction(f)?f:t));
g[2][3].add(r(0,e,q.isFunction(j)?j:l))
}).promise()
},promise:function(e){
return null!=e?q.extend(e,m):m
}
},r={

};
return q.each(g,function(e,f){
var l=f[2],N=f[5];
m[f[1]]=l.add;
N&&l.add(function(){
j=
N
},g[3-e][2].disable,g[0][2].lock);
l.add(f[3].fire);
r[f[0]]=function(){
return r[f[0]+"With"](this===r?void 0:this,arguments),this
};
r[f[0]+"With"]=l.fireWith
}),m.promise(r),f&&f.call(r,r),r
},when:function(e){
var f=arguments.length,l=f,g=Array(l),j=La.call(arguments),m=q.Deferred(),p=function(e){
return function(l){
g[e]=this;
j[e]=1<arguments.length?La.call(arguments):l;
--f||m.resolveWith(g,j)
}
};
if(1>=f&&(r(e,m.done(p(l)).resolve,m.reject,!f),"pending"===m.state()||q.isFunction(j[l]&&j[l].then)))return m.then();

for(;
l--;
)r(j[l],p(l),m.reject);
return m.promise()
}
});
var jd=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
q.Deferred.exceptionHook=function(f,l){
e.console&&e.console.warn&&f&&jd.test(f.name)&&e.console.warn("jQuery.Deferred exception: "+f.message,f.stack,l)
};
q.readyException=function(f){
e.setTimeout(function(){
throw f;

})
};
var Ob=q.Deferred();
q.fn.ready=function(e){
return Ob.then(e)["catch"](function(e){
q.readyException(e)
}),this
};
q.extend({
isReady:!1,readyWait:1,ready:function(e){
(!0===
e?--q.readyWait:q.isReady)||(q.isReady=!0,!0!==e&&0<--q.readyWait||Ob.resolveWith(T,[q]))
}
});
q.ready.then=Ob.then;
"complete"===T.readyState||"loading"!==T.readyState&&!T.documentElement.doScroll?e.setTimeout(q.ready):(T.addEventListener("DOMContentLoaded",p),e.addEventListener("load",p));
var Da=function(e,f,l,g,j,m,r){
var p=0,v=e.length,n=null==l;
if("object"===q.type(l))for(p in j=!0,l)Da(e,f,p,l[p],!0,m,r);
else if(void 0!==g&&(j=!0,q.isFunction(g)||(r=!0),n&&(r?(f.call(e,g),f=null):(n=f,f=function(e,
f,l){
return n.call(q(e),l)
})),f))for(;
p<v;
p++)f(e[p],l,r?g:g.call(e[p],p,f(e[p],l)));
return j?e:n?f.call(e):v?f(e[0],l):m
},vb=function(e){
return 1===e.nodeType||9===e.nodeType||!+e.nodeType
};
u.uid=1;
u.prototype={
cache:function(e){
var f=e[this.expando];
return f||(f={

},vb(e)&&(e.nodeType?e[this.expando]=f:Object.defineProperty(e,this.expando,{
value:f,configurable:!0
}))),f
},set:function(e,f,l){
var g;
e=this.cache(e);
if("string"==typeof f)e[q.camelCase(f)]=l;
else for(g in f)e[q.camelCase(g)]=f[g];
return e
},
get:function(e,f){
return void 0===f?this.cache(e):e[this.expando]&&e[this.expando][q.camelCase(f)]
},access:function(e,f,l){
return void 0===f||f&&"string"==typeof f&&void 0===l?this.get(e,f):(this.set(e,f,l),void 0!==l?l:f)
},remove:function(e,f){
var l,g=e[this.expando];
if(void 0!==g){
if(void 0!==f){
Array.isArray(f)?f=f.map(q.camelCase):(f=q.camelCase(f),f=f in g?[f]:f.match(ra)||[]);
for(l=f.length;
l--;
)delete g[f[l]]
}(void 0===f||q.isEmptyObject(g))&&(e.nodeType?e[this.expando]=void 0:delete e[this.expando])
}
},
hasData:function(e){
e=e[this.expando];
return void 0!==e&&!q.isEmptyObject(e)
}
};
var Q=new u,oa=new u,Kc=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,Jc=/[A-Z]/g;
q.extend({
hasData:function(e){
return oa.hasData(e)||Q.hasData(e)
},data:function(e,f,l){
return oa.access(e,f,l)
},removeData:function(e,f){
oa.remove(e,f)
},_data:function(e,f,l){
return Q.access(e,f,l)
},_removeData:function(e,f){
Q.remove(e,f)
}
});
q.fn.extend({
data:function(e,f){
var l,g,j,m=this[0],r=m&&m.attributes;
if(void 0===e){
if(this.length&&(j=oa.get(m),
1===m.nodeType&&!Q.get(m,"hasDataAttrs"))){
for(l=r.length;
l--;
)r[l]&&(g=r[l].name,0===g.indexOf("data-")&&(g=q.camelCase(g.slice(5)),v(m,g,j[g])));
Q.set(m,"hasDataAttrs",!0)
}return j
}return"object"==typeof e?this.each(function(){
oa.set(this,e)
}):Da(this,function(f){
var l;
if(m&&void 0===f){
if((l=oa.get(m,e),void 0!==l)||(l=v(m,e),void 0!==l))return l
}else this.each(function(){
oa.set(this,e,f)
})
},null,f,1<arguments.length,null,!0)
},removeData:function(e){
return this.each(function(){
oa.remove(this,e)
})
}
});

q.extend({
queue:function(e,f,l){
var g;
if(e)return f=(f||"fx")+"queue",g=Q.get(e,f),l&&(!g||Array.isArray(l)?g=Q.access(e,f,q.makeArray(l)):g.push(l)),g||[]
},dequeue:function(e,f){
f=f||"fx";
var l=q.queue(e,f),g=l.length,j=l.shift(),m=q._queueHooks(e,f),r=function(){
q.dequeue(e,f)
};
"inprogress"===j&&(j=l.shift(),g--);
j&&("fx"===f&&l.unshift("inprogress"),delete m.stop,j.call(e,r,m));
!g&&m&&m.empty.fire()
},_queueHooks:function(e,f){
var l=f+"queueHooks";
return Q.get(e,l)||Q.access(e,l,{
empty:q.Callbacks("once memory").add(function(){
Q.remove(e,
[f+"queue",l])
})
})
}
});
q.fn.extend({
queue:function(e,f){
var l=2;
return"string"!=typeof e&&(f=e,e="fx",l--),arguments.length<l?q.queue(this[0],e):void 0===f?this:this.each(function(){
var l=q.queue(this,e,f);
q._queueHooks(this,e);
"fx"===e&&"inprogress"!==l[0]&&q.dequeue(this,e)
})
},dequeue:function(e){
return this.each(function(){
q.dequeue(this,e)
})
},clearQueue:function(e){
return this.queue(e||"fx",[])
},promise:function(e,f){
var l,g=1,j=q.Deferred(),m=this,r=this.length,p=function(){
--g||j.resolveWith(m,
[m])
};
"string"!=typeof e&&(f=e,e=void 0);
for(e=e||"fx";
r--;
)(l=Q.get(m[r],e+"queueHooks"))&&l.empty&&(g++,l.empty.add(p));
return p(),j.promise(f)
}
});
var pc=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/.source,Wa=RegExp("^(?:([+-])=|)("+pc+")([a-z%]*)$","i"),Ja=["Top","Right","Bottom","Left"],eb=function(e,f){
return e=f||e,"none"===e.style.display||""===e.style.display&&q.contains(e.ownerDocument,e)&&"none"===q.css(e,"display")
},qc=function(e,f,l,g){
var j,m={

};
for(j in f)m[j]=e.style[j],e.style[j]=f[j];
l=
l.apply(e,g||[]);
for(j in f)e.style[j]=m[j];
return l
},Tb={

};
q.fn.extend({
show:function(){
return x(this,!0)
},hide:function(){
return x(this)
},toggle:function(e){
return"boolean"==typeof e?e?this.show():this.hide():this.each(function(){
eb(this)?q(this).show():q(this).hide()
})
}
});
var rc=/^(?:checkbox|radio)$/i,Ub=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,Vb=/^$|\/(?:java|ecma)script/i,qa={
option:[1,"<select multiple='multiple'>","</select>"],thead:[1,"<table>","</table>"],col:[2,"<table><colgroup>","</colgroup></table>"],
tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],_default:[0,"",""]
};
qa.optgroup=qa.option;
qa.tbody=qa.tfoot=qa.colgroup=qa.caption=qa.thead;
qa.th=qa.td;
var Lc=/<|&#?\w+;
/,wb=T.createDocumentFragment().appendChild(T.createElement("div")),xb=T.createElement("input");
xb.setAttribute("type","radio");
xb.setAttribute("checked","checked");
xb.setAttribute("name","t");
wb.appendChild(xb);
ba.checkClone=wb.cloneNode(!0).cloneNode(!0).lastChild.checked;
wb.innerHTML=
"<textarea>x</textarea>";
ba.noCloneChecked=!!wb.cloneNode(!0).lastChild.defaultValue;
!0;
var yb=T.documentElement,kd=/^key/,ld=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,sc=/^([^.]*)(?:\.(.+)|)/;
q.event={
global:{

},add:function(e,f,l,g,j){
var m,r,p,v,n,u,s,y,x,t;
if(n=Q.get(e)){
l.handler&&(m=l,l=m.handler,j=m.selector);
j&&q.find.matchesSelector(yb,j);
l.guid||(l.guid=q.guid++);
(v=n.events)||(v=n.events={

});
(r=n.handle)||(r=n.handle=function(f){
return"undefined"!=typeof q&&q.event.triggered!==f.type?
q.event.dispatch.apply(e,arguments):void 0
});
f=(f||"").match(ra)||[""];
for(n=f.length;
n--;
)p=sc.exec(f[n])||[],x=t=p[1],p=(p[2]||"").split(".").sort(),x&&(s=q.event.special[x]||{

},x=(j?s.delegateType:s.bindType)||x,s=q.event.special[x]||{

},u=q.extend({
type:x,origType:t,data:g,handler:l,guid:l.guid,selector:j,needsContext:j&&q.expr.match.needsContext.test(j),namespace:p.join(".")
},m),(y=v[x])||(y=v[x]=[],y.delegateCount=0,s.setup&&!1!==s.setup.call(e,g,p,r)||e.addEventListener&&e.addEventListener(x,
r)),s.add&&(s.add.call(e,u),u.handler.guid||(u.handler.guid=l.guid)),j?y.splice(y.delegateCount++,0,u):y.push(u),q.event.global[x]=!0)
}
},remove:function(e,f,l,g,j){
var m,r,p,v,n,u,s,x,y,t,H,E=Q.hasData(e)&&Q.get(e);
if(E&&(v=E.events)){
f=(f||"").match(ra)||[""];
for(n=f.length;
n--;
)if(p=sc.exec(f[n])||[],y=H=p[1],t=(p[2]||"").split(".").sort(),y){
s=q.event.special[y]||{

};
y=(g?s.delegateType:s.bindType)||y;
x=v[y]||[];
p=p[2]&&RegExp("(^|\\.)"+t.join("\\.(?:.*\\.|)")+"(\\.|$)");
for(r=m=x.length;
m--;
)u=
x[m],!j&&H!==u.origType||l&&l.guid!==u.guid||p&&!p.test(u.namespace)||g&&g!==u.selector&&("**"!==g||!u.selector)||(x.splice(m,1),u.selector&&x.delegateCount--,s.remove&&s.remove.call(e,u));
r&&!x.length&&(s.teardown&&!1!==s.teardown.call(e,t,E.handle)||q.removeEvent(e,y,E.handle),delete v[y])
}else for(y in v)q.event.remove(e,y+f[n],l,g,!0);
q.isEmptyObject(v)&&Q.remove(e,"handle events")
}
},dispatch:function(e){
var f=q.event.fix(e),l,g,j,m,r,p,v=Array(arguments.length);
g=(Q.get(this,"events")||{

})[f.type]||
[];
var n=q.event.special[f.type]||{

};
v[0]=f;
for(l=1;
l<arguments.length;
l++)v[l]=arguments[l];
if(f.delegateTarget=this,!n.preDispatch||!1!==n.preDispatch.call(this,f)){
p=q.event.handlers.call(this,f,g);
for(l=0;
(m=p[l++])&&!f.isPropagationStopped();
){
f.currentTarget=m.elem;
for(g=0;
(r=m.handlers[g++])&&!f.isImmediatePropagationStopped();
)f.rnamespace&&!f.rnamespace.test(r.namespace)||(f.handleObj=r,f.data=r.data,j=((q.event.special[r.origType]||{

}).handle||r.handler).apply(m.elem,v),void 0!==j&&!1===
(f.result=j)&&(f.preventDefault(),f.stopPropagation()))
}return n.postDispatch&&n.postDispatch.call(this,f),f.result
}
},handlers:function(e,f){
var l,g,j,m,r,p=[],v=f.delegateCount,n=e.target;
if(v&&n.nodeType&&!("click"===e.type&&1<=e.button))for(;
n!==this;
n=n.parentNode||this)if(1===n.nodeType&&("click"!==e.type||!0!==n.disabled)){
m=[];
r={

};
for(l=0;
l<v;
l++)g=f[l],j=g.selector+" ",void 0===r[j]&&(r[j]=g.needsContext?-1<q(j,this).index(n):q.find(j,this,null,[n]).length),r[j]&&m.push(g);
m.length&&p.push({
elem:n,
handlers:m
})
}return n=this,v<f.length&&p.push({
elem:n,handlers:f.slice(v)
}),p
},addProp:function(e,f){
Object.defineProperty(q.Event.prototype,e,{
enumerable:!0,configurable:!0,get:q.isFunction(f)?function(){
if(this.originalEvent)return f(this.originalEvent)
}:function(){
if(this.originalEvent)return this.originalEvent[e]
},set:function(f){
Object.defineProperty(this,e,{
enumerable:!0,configurable:!0,writable:!0,value:f
})
}
})
},fix:function(e){
return e[q.expando]?e:new q.Event(e)
},special:{
load:{
noBubble:!0
},
focus:{
trigger:function(){
if(this!==O()&&this.focus)return this.focus(),!1
},delegateType:"focusin"
},blur:{
trigger:function(){
if(this===O()&&this.blur)return this.blur(),!1
},delegateType:"focusout"
},click:{
trigger:function(){
if("checkbox"===this.type&&this.click&&m(this,"input"))return this.click(),!1
},_default:function(e){
return m(e.target,"a")
}
},beforeunload:{
postDispatch:function(e){
void 0!==e.result&&e.originalEvent&&(e.originalEvent.returnValue=e.result)
}
}
}
};
q.removeEvent=function(e,f,l){
e.removeEventListener&&
e.removeEventListener(f,l)
};
q.Event=function(e,f){
return this instanceof q.Event?(e&&e.type?(this.originalEvent=e,this.type=e.type,this.isDefaultPrevented=e.defaultPrevented||void 0===e.defaultPrevented&&!1===e.returnValue?J:H,this.target=e.target&&3===e.target.nodeType?e.target.parentNode:e.target,this.currentTarget=e.currentTarget,this.relatedTarget=e.relatedTarget):this.type=e,f&&q.extend(this,f),this.timeStamp=e&&e.timeStamp||q.now(),void(this[q.expando]=!0)):new q.Event(e,f)
};
q.Event.prototype=
{
constructor:q.Event,isDefaultPrevented:H,isPropagationStopped:H,isImmediatePropagationStopped:H,isSimulated:!1,preventDefault:function(){
var e=this.originalEvent;
this.isDefaultPrevented=J;
e&&!this.isSimulated&&e.preventDefault()
},stopPropagation:function(){
var e=this.originalEvent;
this.isPropagationStopped=J;
e&&!this.isSimulated&&e.stopPropagation()
},stopImmediatePropagation:function(){
var e=this.originalEvent;
this.isImmediatePropagationStopped=J;
e&&!this.isSimulated&&e.stopImmediatePropagation();

this.stopPropagation()
}
};
q.each({
altKey:!0,bubbles:!0,cancelable:!0,changedTouches:!0,ctrlKey:!0,detail:!0,eventPhase:!0,metaKey:!0,pageX:!0,pageY:!0,shiftKey:!0,view:!0,"char":!0,charCode:!0,key:!0,keyCode:!0,button:!0,buttons:!0,clientX:!0,clientY:!0,offsetX:!0,offsetY:!0,pointerId:!0,pointerType:!0,screenX:!0,screenY:!0,targetTouches:!0,toElement:!0,touches:!0,which:function(e){
var f=e.button;
return null==e.which&&kd.test(e.type)?null!=e.charCode?e.charCode:e.keyCode:!e.which&&void 0!==f&&ld.test(e.type)?
1&f?1:2&f?3:4&f?2:0:e.which
}
},q.event.addProp);
q.each({
mouseenter:"mouseover",mouseleave:"mouseout",pointerenter:"pointerover",pointerleave:"pointerout"
},function(e,f){
q.event.special[e]={
delegateType:f,bindType:f,handle:function(e){
var l,g=e.relatedTarget,j=e.handleObj;
return g&&(g===this||q.contains(this,g))||(e.type=j.origType,l=j.handler.apply(this,arguments),e.type=f),l
}
}
});
q.fn.extend({
on:function(e,f,l,g){
return P(this,e,f,l,g)
},one:function(e,f,l,g){
return P(this,e,f,l,g,1)
},off:function(e,
f,l){
var g,j;
if(e&&e.preventDefault&&e.handleObj)return g=e.handleObj,q(e.delegateTarget).off(g.namespace?g.origType+"."+g.namespace:g.origType,g.selector,g.handler),this;
if("object"==typeof e){
for(j in e)this.off(j,f,e[j]);
return this
}return!1!==f&&"function"!=typeof f||(l=f,f=void 0),!1===l&&(l=H),this.each(function(){
q.event.remove(this,e,l,f)
})
}
});
var md=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,nd=/<script|<style|<link/i,Nc=/checked\s*(?:[^=]|=\s*.checked.)/i,
Mc=/^true\/(.*)/,Pc=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
q.extend({
htmlPrefilter:function(e){
return e.replace(md,"<$1></$2>")
},clone:function(e,f,l){
var g,j,m,r,p=e.cloneNode(!0),n=q.contains(e.ownerDocument,e);
if(!ba.noCloneChecked&&!(1!==e.nodeType&&11!==e.nodeType||q.isXMLDoc(e))){
r=A(p);
m=A(e);
g=0;
for(j=m.length;
g<j;
g++){
var v=m[g],u=r[g],s=u.nodeName.toLowerCase();
"input"===s&&rc.test(v.type)?u.checked=v.checked:"input"!==s&&"textarea"!==s||(u.defaultValue=v.defaultValue)
}
}if(f)if(l){
m=
m||A(e);
r=r||A(p);
g=0;
for(j=m.length;
g<j;
g++)S(m[g],r[g])
}else S(e,p);
return r=A(p,"script"),0<r.length&&F(r,!n&&A(e,"script")),p
},cleanData:function(e){
for(var f,l,g,j=q.event.special,m=0;
void 0!==(l=e[m]);
m++)if(vb(l)){
if(f=l[Q.expando]){
if(f.events)for(g in f.events)j[g]?q.event.remove(l,g):q.removeEvent(l,g,f.handle);
l[Q.expando]=void 0
}l[oa.expando]&&(l[oa.expando]=void 0)
}
}
});
q.fn.extend({
detach:function(e){
return B(this,e,!0)
},remove:function(e){
return B(this,e)
},text:function(e){
return Da(this,
function(e){
return void 0===e?q.text(this):this.empty().each(function(){
1!==this.nodeType&&11!==this.nodeType&&9!==this.nodeType||(this.textContent=e)
})
},null,e,arguments.length)
},append:function(){
return M(this,arguments,function(e){
(1===this.nodeType||11===this.nodeType||9===this.nodeType)&&K(this,e).appendChild(e)
})
},prepend:function(){
return M(this,arguments,function(e){
if(1===this.nodeType||11===this.nodeType||9===this.nodeType){
var f=K(this,e);
f.insertBefore(e,f.firstChild)
}
})
},before:function(){
return M(this,
arguments,function(e){
this.parentNode&&this.parentNode.insertBefore(e,this)
})
},after:function(){
return M(this,arguments,function(e){
this.parentNode&&this.parentNode.insertBefore(e,this.nextSibling)
})
},empty:function(){
for(var e,f=0;
null!=(e=this[f]);
f++)1===e.nodeType&&(q.cleanData(A(e,!1)),e.textContent="");
return this
},clone:function(e,f){
return e=null!=e&&e,f=null==f?e:f,this.map(function(){
return q.clone(this,e,f)
})
},html:function(e){
return Da(this,function(e){
var f=this[0]||{

},l=0,g=this.length;

if(void 0===e&&1===f.nodeType)return f.innerHTML;
if("string"==typeof e&&!nd.test(e)&&!qa[(Ub.exec(e)||["",""])[1].toLowerCase()]){
e=q.htmlPrefilter(e);
try{
for(;
l<g;
l++)f=this[l]||{

},1===f.nodeType&&(q.cleanData(A(f,!1)),f.innerHTML=e);
f=0
}catch(j){

}
}f&&this.empty().append(e)
},null,e,arguments.length)
},replaceWith:function(){
var e=[];
return M(this,arguments,function(f){
var l=this.parentNode;
0>q.inArray(this,e)&&(q.cleanData(A(this)),l&&l.replaceChild(f,this))
},e)
}
});
q.each({
appendTo:"append",prependTo:"prepend",
insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(e,f){
q.fn[e]=function(e){
for(var l=[],g=q(e),j=g.length-1,m=0;
m<=j;
m++)e=m===j?this:this.clone(!0),q(g[m])[f](e),Eb.apply(l,e.get());
return this.pushStack(l)
}
});
var Xb=/^margin/,Bb=RegExp("^("+pc+")(?!px)[a-z%]+$","i"),fb=function(f){
var l=f.ownerDocument.defaultView;
return l&&l.opener||(l=e),l.getComputedStyle(f)
},Ab=function(){
if(ya){
ya.style.cssText="box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%";

ya.innerHTML="";
yb.appendChild(zb);
var f=e.getComputedStyle(ya);
tc="1%"!==f.top;
uc="2px"===f.marginLeft;
vc="4px"===f.width;
ya.style.marginRight="50%";
wc="4px"===f.marginRight;
yb.removeChild(zb);
ya=null
}
},tc,vc,wc,uc,zb=T.createElement("div"),ya=T.createElement("div");
ya.style&&(ya.style.backgroundClip="content-box",ya.cloneNode(!0).style.backgroundClip="",ba.clearCloneStyle="content-box"===ya.style.backgroundClip,zb.style.cssText="border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute",
zb.appendChild(ya),q.extend(ba,{
pixelPosition:function(){
return Ab(),tc
},boxSizingReliable:function(){
return Ab(),vc
},pixelMarginRight:function(){
return Ab(),wc
},reliableMarginLeft:function(){
return Ab(),uc
}
}));
!0;
var od=/^(none|table(?!-c[ea]).+)/,xc=/^--/,pd={
position:"absolute",visibility:"hidden",display:"block"
},yc={
letterSpacing:"0",fontWeight:"400"
},Zb=["Webkit","Moz","ms"],Yb=T.createElement("div").style;
q.extend({
cssHooks:{
opacity:{
get:function(e,f){
if(f){
var l=L(e,"opacity");
return""===
l?"1":l
}
}
}
},cssNumber:{
animationIterationCount:!0,columnCount:!0,fillOpacity:!0,flexGrow:!0,flexShrink:!0,fontWeight:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,widows:!0,zIndex:!0,zoom:!0
},cssProps:{
"float":"cssFloat"
},style:function(e,f,l,g){
if(e&&3!==e.nodeType&&8!==e.nodeType&&e.style){
var j,m,r,p=q.camelCase(f),n=xc.test(f),v=e.style;
return n||(f=z(p)),r=q.cssHooks[f]||q.cssHooks[p],void 0===l?r&&"get"in r&&void 0!==(j=r.get(e,!1,g))?j:v[f]:(m=typeof l,"string"===m&&(j=Wa.exec(l))&&j[1]&&
(l=y(e,f,j),m="number"),null!=l&&l===l&&("number"===m&&(l+=j&&j[3]||(q.cssNumber[p]?"":"px")),ba.clearCloneStyle||""!==l||0!==f.indexOf("background")||(v[f]="inherit"),r&&"set"in r&&void 0===(l=r.set(e,l,g))||(n?v.setProperty(f,l):v[f]=l)),void 0)
}
},css:function(e,f,l,g){
var j,m,r,p=q.camelCase(f);
return xc.test(f)||(f=z(p)),r=q.cssHooks[f]||q.cssHooks[p],r&&"get"in r&&(j=r.get(e,!0,l)),void 0===j&&(j=L(e,f,g)),"normal"===j&&f in yc&&(j=yc[f]),""===l||l?(m=parseFloat(j),!0===l||isFinite(m)?m||0:j):
j
}
});
q.each(["height","width"],function(e,f){
q.cssHooks[f]={
get:function(e,l,g){
if(l)return!od.test(q.css(e,"display"))||e.getClientRects().length&&e.getBoundingClientRect().width?va(e,f,g):qc(e,pd,function(){
return va(e,f,g)
})
},set:function(e,l,g){
var j,m=g&&fb(e);
g=g&&ea(e,f,g,"border-box"===q.css(e,"boxSizing",!1,m),m);
return g&&(j=Wa.exec(l))&&"px"!==(j[3]||"px")&&(e.style[f]=l,l=q.css(e,f)),na(e,l,g)
}
}
});
q.cssHooks.marginLeft=ma(ba.reliableMarginLeft,function(e,f){
if(f)return(parseFloat(L(e,
"marginLeft"))||e.getBoundingClientRect().left-qc(e,{
marginLeft:0
},function(){
return e.getBoundingClientRect().left
}))+"px"
});
q.each({
margin:"",padding:"",border:"Width"
},function(e,f){
q.cssHooks[e+f]={
expand:function(l){
var g=0,j={

};
for(l="string"==typeof l?l.split(" "):[l];
4>g;
g++)j[e+Ja[g]+f]=l[g]||l[g-2]||l[0];
return j
}
};
Xb.test(e)||(q.cssHooks[e+f].set=na)
});
q.fn.extend({
css:function(e,f){
return Da(this,function(e,f,l){
var g,j={

},m=0;
if(Array.isArray(f)){
l=fb(e);
for(g=f.length;
m<g;
m++)j[f[m]]=
q.css(e,f[m],!1,l);
return j
}return void 0!==l?q.style(e,f,l):q.css(e,f)
},e,f,1<arguments.length)
}
});
q.Tween=Y;
Y.prototype={
constructor:Y,init:function(e,f,l,g,j,m){
this.elem=e;
this.prop=l;
this.easing=j||q.easing._default;
this.options=f;
this.start=this.now=this.cur();
this.end=g;
this.unit=m||(q.cssNumber[l]?"":"px")
},cur:function(){
var e=Y.propHooks[this.prop];
return e&&e.get?e.get(this):Y.propHooks._default.get(this)
},run:function(e){
var f,l=Y.propHooks[this.prop];
return this.options.duration?this.pos=
f=q.easing[this.easing](e,this.options.duration*e,0,1,this.options.duration):this.pos=f=e,this.now=(this.end-this.start)*f+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),l&&l.set?l.set(this):Y.propHooks._default.set(this),this
}
};
Y.prototype.init.prototype=Y.prototype;
Y.propHooks={
_default:{
get:function(e){
var f;
return 1!==e.elem.nodeType||null!=e.elem[e.prop]&&null==e.elem.style[e.prop]?e.elem[e.prop]:(f=q.css(e.elem,e.prop,""),f&&"auto"!==f?f:0)
},set:function(e){
q.fx.step[e.prop]?
q.fx.step[e.prop](e):1!==e.elem.nodeType||null==e.elem.style[q.cssProps[e.prop]]&&!q.cssHooks[e.prop]?e.elem[e.prop]=e.now:q.style(e.elem,e.prop,e.now+e.unit)
}
}
};
Y.propHooks.scrollTop=Y.propHooks.scrollLeft={
set:function(e){
e.elem.nodeType&&e.elem.parentNode&&(e.elem[e.prop]=e.now)
}
};
q.easing={
linear:function(e){
return e
},swing:function(e){
return 0.5-Math.cos(e*Math.PI)/2
},_default:"swing"
};
q.fx=Y.prototype.init;
q.fx.step={

};
var Qa,gb,qd=/^(?:toggle|show|hide)$/,rd=/queueHooks$/;
q.Animation=q.extend(fa,
{
tweeners:{
"*":[function(e,f){
var l=this.createTween(e,f);
return y(l.elem,e,Wa.exec(f),l),l
}]
},tweener:function(e,f){
q.isFunction(e)?(f=e,e=["*"]):e=e.match(ra);
for(var l,g=0,j=e.length;
g<j;
g++)l=e[g],fa.tweeners[l]=fa.tweeners[l]||[],fa.tweeners[l].unshift(f)
},prefilters:[function(e,f,l){
var g,j,m,r,p,n,v,u,s="width"in f||"height"in f,y=this,t={

},H=e.style,F=e.nodeType&&eb(e),J=Q.get(e,"fxshow");
l.queue||(r=q._queueHooks(e,"fx"),null==r.unqueued&&(r.unqueued=0,p=r.empty.fire,r.empty.fire=function(){
r.unqueued||
p()
}),r.unqueued++,y.always(function(){
y.always(function(){
r.unqueued--;
q.queue(e,"fx").length||r.empty.fire()
})
}));
for(g in f)if(j=f[g],qd.test(j)){
if(delete f[g],m=m||"toggle"===j,j===(F?"hide":"show")){
if("show"!==j||!J||void 0===J[g])continue;
F=!0
}t[g]=J&&J[g]||q.style(e,g)
}if(n=!q.isEmptyObject(f),n||!q.isEmptyObject(t))for(g in s&&1===e.nodeType&&(l.overflow=[H.overflow,H.overflowX,H.overflowY],v=J&&J.display,null==v&&(v=Q.get(e,"display")),u=q.css(e,"display"),"none"===u&&(v?u=v:(x([e],!0),
v=e.style.display||v,u=q.css(e,"display"),x([e]))),("inline"===u||"inline-block"===u&&null!=v)&&"none"===q.css(e,"float")&&(n||(y.done(function(){
H.display=v
}),null==v&&(u=H.display,v="none"===u?"":u)),H.display="inline-block")),l.overflow&&(H.overflow="hidden",y.always(function(){
H.overflow=l.overflow[0];
H.overflowX=l.overflow[1];
H.overflowY=l.overflow[2]
})),n=!1,t)n||(J?"hidden"in J&&(F=J.hidden):J=Q.access(e,"fxshow",{
display:v
}),m&&(J.hidden=!F),F&&x([e],!0),y.done(function(){
F||x([e]);
Q.remove(e,
"fxshow");
for(g in t)q.style(e,g,t[g])
})),n=E(F?J[g]:0,g,y),g in J||(J[g]=n.start,F&&(n.end=n.start,n.start=0))
}],prefilter:function(e,f){
f?fa.prefilters.unshift(e):fa.prefilters.push(e)
}
});
q.speed=function(e,f,l){
var g=e&&"object"==typeof e?q.extend({

},e):{
complete:l||!l&&f||q.isFunction(e)&&e,duration:e,easing:l&&f||f&&!q.isFunction(f)&&f
};
return q.fx.off?g.duration=0:"number"!=typeof g.duration&&(g.duration in q.fx.speeds?g.duration=q.fx.speeds[g.duration]:g.duration=q.fx.speeds._default),null!=
g.queue&&!0!==g.queue||(g.queue="fx"),g.old=g.complete,g.complete=function(){
q.isFunction(g.old)&&g.old.call(this);
g.queue&&q.dequeue(this,g.queue)
},g
};
q.fn.extend({
fadeTo:function(e,f,l,g){
return this.filter(eb).css("opacity",0).show().end().animate({
opacity:f
},e,l,g)
},animate:function(e,f,l,g){
var j=q.isEmptyObject(e),m=q.speed(f,l,g);
f=function(){
var f=fa(this,q.extend({

},e),m);
(j||Q.get(this,"finish"))&&f.stop(!0)
};
return f.finish=f,j||!1===m.queue?this.each(f):this.queue(m.queue,f)
},stop:function(e,
f,l){
var g=function(e){
var f=e.stop;
delete e.stop;
f(l)
};
return"string"!=typeof e&&(l=f,f=e,e=void 0),f&&!1!==e&&this.queue(e||"fx",[]),this.each(function(){
var f=!0,j=null!=e&&e+"queueHooks",m=q.timers,r=Q.get(this);
if(j)r[j]&&r[j].stop&&g(r[j]);
else for(j in r)r[j]&&r[j].stop&&rd.test(j)&&g(r[j]);
for(j=m.length;
j--;
)m[j].elem!==this||null!=e&&m[j].queue!==e||(m[j].anim.stop(l),f=!1,m.splice(j,1));
!f&&l||q.dequeue(this,e)
})
},finish:function(e){
return!1!==e&&(e=e||"fx"),this.each(function(){
var f,
l=Q.get(this),g=l[e+"queue"];
f=l[e+"queueHooks"];
var j=q.timers,m=g?g.length:0;
l.finish=!0;
q.queue(this,e,[]);
f&&f.stop&&f.stop.call(this,!0);
for(f=j.length;
f--;
)j[f].elem===this&&j[f].queue===e&&(j[f].anim.stop(!0),j.splice(f,1));
for(f=0;
f<m;
f++)g[f]&&g[f].finish&&g[f].finish.call(this);
delete l.finish
})
}
});
q.each(["toggle","show","hide"],function(e,f){
var l=q.fn[f];
q.fn[f]=function(e,g,j){
return null==e||"boolean"==typeof e?l.apply(this,arguments):this.animate(D(f,!0),e,g,j)
}
});
q.each({
slideDown:D("show"),
slideUp:D("hide"),slideToggle:D("toggle"),fadeIn:{
opacity:"show"
},fadeOut:{
opacity:"hide"
},fadeToggle:{
opacity:"toggle"
}
},function(e,f){
q.fn[e]=function(e,l,g){
return this.animate(f,e,l,g)
}
});
q.timers=[];
q.fx.tick=function(){
var e,f=0,l=q.timers;
for(Qa=q.now();
f<l.length;
f++)e=l[f],e()||l[f]!==e||l.splice(f--,1);
l.length||q.fx.stop();
Qa=void 0
};
q.fx.timer=function(e){
q.timers.push(e);
q.fx.start()
};
q.fx.interval=13;
q.fx.start=function(){
gb||(gb=!0,C())
};
q.fx.stop=function(){
gb=null
};
q.fx.speeds={
slow:600,
fast:200,_default:400
};
q.fn.delay=function(f,l){
return f=q.fx?q.fx.speeds[f]||f:f,l=l||"fx",this.queue(l,function(l,g){
var j=e.setTimeout(l,f);
g.stop=function(){
e.clearTimeout(j)
}
})
};
var Ua=T.createElement("input"),sd=T.createElement("select").appendChild(T.createElement("option"));
Ua.type="checkbox";
ba.checkOn=""!==Ua.value;
ba.optSelected=sd.selected;
Ua=T.createElement("input");
Ua.value="t";
Ua.type="radio";
ba.radioValue="t"===Ua.value;
var zc,bb=q.expr.attrHandle;
q.fn.extend({
attr:function(e,f){
return Da(this,
q.attr,e,f,1<arguments.length)
},removeAttr:function(e){
return this.each(function(){
q.removeAttr(this,e)
})
}
});
q.extend({
attr:function(e,f,l){
var g,j,m=e.nodeType;
if(3!==m&&8!==m&&2!==m)return"undefined"==typeof e.getAttribute?q.prop(e,f,l):(1===m&&q.isXMLDoc(e)||(j=q.attrHooks[f.toLowerCase()]||(q.expr.match.bool.test(f)?zc:void 0)),void 0!==l?null===l?void q.removeAttr(e,f):j&&"set"in j&&void 0!==(g=j.set(e,l,f))?g:(e.setAttribute(f,l+""),l):j&&"get"in j&&null!==(g=j.get(e,f))?g:(g=q.find.attr(e,
f),null==g?void 0:g))
},attrHooks:{
type:{
set:function(e,f){
if(!ba.radioValue&&"radio"===f&&m(e,"input")){
var l=e.value;
return e.setAttribute("type",f),l&&(e.value=l),f
}
}
}
},removeAttr:function(e,f){
var l,g=0,j=f&&f.match(ra);
if(j&&1===e.nodeType)for(;
l=j[g++];
)e.removeAttribute(l)
}
});
zc={
set:function(e,f,l){
return!1===f?q.removeAttr(e,l):e.setAttribute(l,l),l
}
};
q.each(q.expr.match.bool.source.match(/\w+/g),function(e,f){
var l=bb[f]||q.find.attr;
bb[f]=function(e,f,g){
var j,m,r=f.toLowerCase();
return g||
(m=bb[r],bb[r]=j,j=null!=l(e,f,g)?r:null,bb[r]=m),j
}
});
var td=/^(?:input|select|textarea|button)$/i,ud=/^(?:a|area)$/i;
q.fn.extend({
prop:function(e,f){
return Da(this,q.prop,e,f,1<arguments.length)
},removeProp:function(e){
return this.each(function(){
delete this[q.propFix[e]||e]
})
}
});
q.extend({
prop:function(e,f,l){
var g,j,m=e.nodeType;
if(3!==m&&8!==m&&2!==m)return 1===m&&q.isXMLDoc(e)||(f=q.propFix[f]||f,j=q.propHooks[f]),void 0!==l?j&&"set"in j&&void 0!==(g=j.set(e,l,f))?g:e[f]=l:j&&"get"in j&&null!==
(g=j.get(e,f))?g:e[f]
},propHooks:{
tabIndex:{
get:function(e){
var f=q.find.attr(e,"tabindex");
return f?parseInt(f,10):td.test(e.nodeName)||ud.test(e.nodeName)&&e.href?0:-1
}
}
},propFix:{
"for":"htmlFor","class":"className"
}
});
ba.optSelected||(q.propHooks.selected={
get:function(e){
e=e.parentNode;
return e&&e.parentNode&&e.parentNode.selectedIndex,null
},set:function(e){
e=e.parentNode;
e&&(e.selectedIndex,e.parentNode&&e.parentNode.selectedIndex)
}
});
q.each("tabIndex readOnly maxLength cellSpacing cellPadding rowSpan colSpan useMap frameBorder contentEditable".split(" "),
function(){
q.propFix[this.toLowerCase()]=this
});
q.fn.extend({
addClass:function(e){
var f,l,g,j,m,r,p=0;
if(q.isFunction(e))return this.each(function(f){
q(this).addClass(e.call(this,f,wa(this)))
});
if("string"==typeof e&&e)for(f=e.match(ra)||[];
l=this[p++];
)if(j=wa(l),g=1===l.nodeType&&" "+R(j)+" "){
for(r=0;
m=f[r++];
)0>g.indexOf(" "+m+" ")&&(g+=m+" ");
g=R(g);
j!==g&&l.setAttribute("class",g)
}return this
},removeClass:function(e){
var f,l,g,j,m,r,p=0;
if(q.isFunction(e))return this.each(function(f){
q(this).removeClass(e.call(this,
f,wa(this)))
});
if(!arguments.length)return this.attr("class","");
if("string"==typeof e&&e)for(f=e.match(ra)||[];
l=this[p++];
)if(j=wa(l),g=1===l.nodeType&&" "+R(j)+" "){
for(r=0;
m=f[r++];
)for(;
-1<g.indexOf(" "+m+" ");
)g=g.replace(" "+m+" "," ");
g=R(g);
j!==g&&l.setAttribute("class",g)
}return this
},toggleClass:function(e,f){
var l=typeof e;
return"boolean"==typeof f&&"string"===l?f?this.addClass(e):this.removeClass(e):q.isFunction(e)?this.each(function(l){
q(this).toggleClass(e.call(this,l,wa(this),f),f)
}):
this.each(function(){
var f,g,j,m;
if("string"===l){
g=0;
j=q(this);
for(m=e.match(ra)||[];
f=m[g++];
)j.hasClass(f)?j.removeClass(f):j.addClass(f)
}else void 0!==e&&"boolean"!==l||(f=wa(this),f&&Q.set(this,"__className__",f),this.setAttribute&&this.setAttribute("class",f||!1===e?"":Q.get(this,"__className__")||""))
})
},hasClass:function(e){
var f,l=0;
for(e=" "+e+" ";
f=this[l++];
)if(1===f.nodeType&&-1<(" "+R(wa(f))+" ").indexOf(e))return!0;
return!1
}
});
var vd=/\r/g;
q.fn.extend({
val:function(e){
var f,l,g,j=this[0];

if(arguments.length)return g=q.isFunction(e),this.each(function(l){
var j;
1===this.nodeType&&(j=g?e.call(this,l,q(this).val()):e,null==j?j="":"number"==typeof j?j+="":Array.isArray(j)&&(j=q.map(j,function(e){
return null==e?"":e+""
})),f=q.valHooks[this.type]||q.valHooks[this.nodeName.toLowerCase()],f&&"set"in f&&void 0!==f.set(this,j,"value")||(this.value=j))
});
if(j)return f=q.valHooks[j.type]||q.valHooks[j.nodeName.toLowerCase()],f&&"get"in f&&void 0!==(l=f.get(j,"value"))?l:(l=j.value,"string"==typeof l?
l.replace(vd,""):null==l?"":l)
}
});
q.extend({
valHooks:{
option:{
get:function(e){
var f=q.find.attr(e,"value");
return null!=f?f:R(q.text(e))
}
},select:{
get:function(e){
var f,l,g=e.options,j=e.selectedIndex,r="select-one"===e.type,p=r?null:[],n=r?j+1:g.length;
for(l=0>j?n:r?j:0;
l<n;
l++)if(f=g[l],(f.selected||l===j)&&!f.disabled&&(!f.parentNode.disabled||!m(f.parentNode,"optgroup"))){
if(e=q(f).val(),r)return e;
p.push(e)
}return p
},set:function(e,f){
for(var l,g,j=e.options,m=q.makeArray(f),r=j.length;
r--;
)g=
j[r],(g.selected=-1<q.inArray(q.valHooks.option.get(g),m))&&(l=!0);
return l||(e.selectedIndex=-1),m
}
}
}
});
q.each(["radio","checkbox"],function(){
q.valHooks[this]={
set:function(e,f){
if(Array.isArray(f))return e.checked=-1<q.inArray(q(e).val(),f)
}
};
ba.checkOn||(q.valHooks[this].get=function(e){
return null===e.getAttribute("value")?"on":e.value
})
});
var Ac=/^(?:focusinfocus|focusoutblur)$/;
q.extend(q.event,{
trigger:function(f,l,g,j){
var m,r,p,n,v,u,s,y=[g||T],x=ib.call(f,"type")?f.type:f;
m=ib.call(f,"namespace")?
f.namespace.split("."):[];
if(r=p=g=g||T,3!==g.nodeType&&8!==g.nodeType&&!Ac.test(x+q.event.triggered)&&(-1<x.indexOf(".")&&(m=x.split("."),x=m.shift(),m.sort()),v=0>x.indexOf(":")&&"on"+x,f=f[q.expando]?f:new q.Event(x,"object"==typeof f&&f),f.isTrigger=j?2:3,f.namespace=m.join("."),f.rnamespace=f.namespace?RegExp("(^|\\.)"+m.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,f.result=void 0,f.target||(f.target=g),l=null==l?[f]:q.makeArray(l,[f]),s=q.event.special[x]||{

},j||!s.trigger||!1!==s.trigger.apply(g,
l))){
if(!j&&!s.noBubble&&!q.isWindow(g)){
n=s.delegateType||x;
for(Ac.test(n+x)||(r=r.parentNode);
r;
r=r.parentNode)y.push(r),p=r;
p===(g.ownerDocument||T)&&y.push(p.defaultView||p.parentWindow||e)
}for(m=0;
(r=y[m++])&&!f.isPropagationStopped();
)f.type=1<m?n:s.bindType||x,(u=(Q.get(r,"events")||{

})[f.type]&&Q.get(r,"handle"))&&u.apply(r,l),(u=v&&r[v])&&u.apply&&vb(r)&&(f.result=u.apply(r,l),!1===f.result&&f.preventDefault());
return f.type=x,j||f.isDefaultPrevented()||s._default&&!1!==s._default.apply(y.pop(),
l)||!vb(g)||v&&q.isFunction(g[x])&&!q.isWindow(g)&&(p=g[v],p&&(g[v]=null),q.event.triggered=x,g[x](),q.event.triggered=void 0,p&&(g[v]=p)),f.result
}
},simulate:function(e,f,l){
e=q.extend(new q.Event,l,{
type:e,isSimulated:!0
});
q.event.trigger(e,null,f)
}
});
q.fn.extend({
trigger:function(e,f){
return this.each(function(){
q.event.trigger(e,f,this)
})
},triggerHandler:function(e,f){
var l=this[0];
if(l)return q.event.trigger(e,f,l,!0)
}
});
q.each("blur focus focusin focusout resize scroll click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup contextmenu".split(" "),
function(e,f){
q.fn[f]=function(e,l){
return 0<arguments.length?this.on(f,null,e,l):this.trigger(f)
}
});
q.fn.extend({
hover:function(e,f){
return this.mouseenter(e).mouseleave(f||e)
}
});
ba.focusin="onfocusin"in e;
ba.focusin||q.each({
focus:"focusin",blur:"focusout"
},function(e,f){
var l=function(e){
q.event.simulate(f,e.target,q.event.fix(e))
};
q.event.special[f]={
setup:function(){
var g=this.ownerDocument||this,j=Q.access(g,f);
j||g.addEventListener(e,l,!0);
Q.access(g,f,(j||0)+1)
},teardown:function(){
var g=
this.ownerDocument||this,j=Q.access(g,f)-1;
j?Q.access(g,f,j):(g.removeEventListener(e,l,!0),Q.remove(g,f))
}
}
});
var cb=e.location,Bc=q.now(),Pb=/\?/;
q.parseXML=function(f){
var l;
if(!f||"string"!=typeof f)return null;
try{
l=(new e.DOMParser).parseFromString(f,"text/xml")
}catch(g){
l=void 0
}return l&&!l.getElementsByTagName("parsererror").length||q.error("Invalid XML: "+f),l
};
var Qc=/\[\]$/,Cc=/\r?\n/g,wd=/^(?:submit|button|image|reset|file)$/i,xd=/^(?:input|select|textarea|keygen)/i;
q.param=function(e,
f){
var l,g=[],j=function(e,f){
var l=q.isFunction(f)?f():f;
g[g.length]=encodeURIComponent(e)+"="+encodeURIComponent(null==l?"":l)
};
if(Array.isArray(e)||e.jquery&&!q.isPlainObject(e))q.each(e,function(){
j(this.name,this.value)
});
else for(l in e)ia(l,e[l],f,j);
return g.join("&")
};
q.fn.extend({
serialize:function(){
return q.param(this.serializeArray())
},serializeArray:function(){
return this.map(function(){
var e=q.prop(this,"elements");
return e?q.makeArray(e):this
}).filter(function(){
var e=this.type;
return this.name&&
!q(this).is(":disabled")&&xd.test(this.nodeName)&&!wd.test(e)&&(this.checked||!rc.test(e))
}).map(function(e,f){
var l=q(this).val();
return null==l?null:Array.isArray(l)?q.map(l,function(e){
return{
name:f.name,value:e.replace(Cc,"\r\n")
}
}):{
name:f.name,value:l.replace(Cc,"\r\n")
}
}).get()
}
});
var yd=/%20/g,zd=/#.*$/,Ad=/([?&])_=[^&]*/,Bd=/^(.*?):[ \t]*([^\r\n]*)$/gm,Cd=/^(?:GET|HEAD)$/,Dd=/^\/\//,Dc={

},Cb={

},Ec="*/".concat("*"),Qb=T.createElement("a");
Qb.href=cb.href;
q.extend({
active:0,lastModified:{

},
etag:{

},ajaxSettings:{
url:cb.href,type:"GET",isLocal:/^(?:about|app|app-storage|.+-extension|file|res|widget):$/.test(cb.protocol),global:!0,processData:!0,async:!0,contentType:"application/x-www-form-urlencoded;
 charset=UTF-8",accepts:{
"*":Ec,text:"text/plain",html:"text/html",xml:"application/xml, text/xml",json:"application/json, text/javascript"
},contents:{
xml:/\bxml\b/,html:/\bhtml/,json:/\bjson\b/
},responseFields:{
xml:"responseXML",text:"responseText",json:"responseJSON"
},converters:{
"* text":String,
"text html":!0,"text json":JSON.parse,"text xml":q.parseXML
},flatOptions:{
url:!0,context:!0
}
},ajaxSetup:function(e,f){
return f?Db(Db(e,q.ajaxSettings),f):Db(q.ajaxSettings,e)
},ajaxPrefilter:ga(Dc),ajaxTransport:ga(Cb),ajax:function(f,l){
function g(f,l,p,n){
var y,x,A,fa,N=l;
if(!u){
u=!0;
v&&e.clearTimeout(v);
j=void 0;
r=n||"";
R.readyState=0<f?4:0;
n=200<=f&&300>f||304===f;
if(p){
A=t;
for(var O=R,K,I,z,ga,wa=A.contents,C=A.dataTypes;
"*"===C[0];
)C.shift(),void 0===K&&(K=A.mimeType||O.getResponseHeader("Content-Type"));

if(K)for(I in wa)if(wa[I]&&wa[I].test(K)){
C.unshift(I);
break
}if(C[0]in p)z=C[0];
else{
for(I in p){
if(!C[0]||A.converters[I+" "+C[0]]){
z=I;
break
}ga||(ga=I)
}z=z||ga
}A=p=z?(z!==C[0]&&C.unshift(z),p[z]):void 0
}var W;
a:{
p=t;
K=A;
I=R;
z=n;
var ia,D,ea;
A={

};
O=p.dataTypes.slice();
if(O[1])for(ia in p.converters)A[ia.toLowerCase()]=p.converters[ia];
for(ga=O.shift();
ga;
)if(p.responseFields[ga]&&(I[p.responseFields[ga]]=K),!ea&&z&&p.dataFilter&&(K=p.dataFilter(K,p.dataType)),ea=ga,ga=O.shift())if("*"===ga)ga=ea;

else if("*"!==ea&&ea!==ga){
if(ia=A[ea+" "+ga]||A["* "+ga],!ia)for(W in A)if(D=W.split(" "),D[1]===ga&&(ia=A[ea+" "+D[0]]||A["* "+D[0]])){
!0===ia?ia=A[W]:!0!==A[W]&&(ga=D[0],O.unshift(D[1]));
break
}if(!0!==ia)if(ia&&p["throws"])K=ia(K);
else try{
K=ia(K)
}catch(G){
W={
state:"parsererror",error:ia?G:"No conversion from "+ea+" to "+ga
};
break a
}
}W={
state:"success",data:K
}
}A=W;
n?(t.ifModified&&(fa=R.getResponseHeader("Last-Modified"),fa&&(q.lastModified[m]=fa),fa=R.getResponseHeader("etag"),fa&&(q.etag[m]=
fa)),204===f||"HEAD"===t.type?N="nocontent":304===f?N="notmodified":(N=A.state,y=A.data,x=A.error,n=!x)):(x=N,!f&&N||(N="error",0>f&&(f=0)));
R.status=f;
R.statusText=(l||N)+"";
n?J.resolveWith(H,[y,N,R]):J.rejectWith(H,[R,N,x]);
R.statusCode(P);
P=void 0;
s&&E.trigger(n?"ajaxSuccess":"ajaxError",[R,t,n?y:x]);
F.fireWith(H,[R,N]);
s&&(E.trigger("ajaxComplete",[R,t]),--q.active||q.event.trigger("ajaxStop"))
}
}"object"==typeof f&&(l=f,f=void 0);
l=l||{

};
var j,m,r,p,v,n,u,s,x,y,t=q.ajaxSetup({

},l),H=t.context||
t,E=t.context&&(H.nodeType||H.jquery)?q(H):q.event,J=q.Deferred(),F=q.Callbacks("once memory"),P=t.statusCode||{

},A={

},fa={

},O="canceled",R={
readyState:0,getResponseHeader:function(e){
var f;
if(u){
if(!p)for(p={

};
f=Bd.exec(r);
)p[f[1].toLowerCase()]=f[2];
f=p[e.toLowerCase()]
}return null==f?null:f
},getAllResponseHeaders:function(){
return u?r:null
},setRequestHeader:function(e,f){
return null==u&&(e=fa[e.toLowerCase()]=fa[e.toLowerCase()]||e,A[e]=f),this
},overrideMimeType:function(e){
return null==u&&(t.mimeType=
e),this
},statusCode:function(e){
var f;
if(e)if(u)R.always(e[R.status]);
else for(f in e)P[f]=[P[f],e[f]];
return this
},abort:function(e){
e=e||O;
return j&&j.abort(e),g(0,e),this
}
};
if(J.promise(R),t.url=((f||t.url||cb.href)+"").replace(Dd,cb.protocol+"//"),t.type=l.method||l.type||t.method||t.type,t.dataTypes=(t.dataType||"*").toLowerCase().match(ra)||[""],null==t.crossDomain){
n=T.createElement("a");
try{
n.href=t.url,n.href=n.href,t.crossDomain=Qb.protocol+"//"+Qb.host!=n.protocol+"//"+n.host
}catch(K){
t.crossDomain=
!0
}
}if(t.data&&t.processData&&"string"!=typeof t.data&&(t.data=q.param(t.data,t.traditional)),$b(Dc,t,l,R),u)return R;
(s=q.event&&t.global)&&0===q.active++&&q.event.trigger("ajaxStart");
t.type=t.type.toUpperCase();
t.hasContent=!Cd.test(t.type);
m=t.url.replace(zd,"");
t.hasContent?t.data&&t.processData&&0===(t.contentType||"").indexOf("application/x-www-form-urlencoded")&&(t.data=t.data.replace(yd,"+")):(y=t.url.slice(m.length),t.data&&(m+=(Pb.test(m)?"&":"?")+t.data,delete t.data),!1===t.cache&&(m=
m.replace(Ad,"$1"),y=(Pb.test(m)?"&":"?")+"_="+Bc++ +y),t.url=m+y);
t.ifModified&&(q.lastModified[m]&&R.setRequestHeader("If-Modified-Since",q.lastModified[m]),q.etag[m]&&R.setRequestHeader("If-None-Match",q.etag[m]));
(t.data&&t.hasContent&&!1!==t.contentType||l.contentType)&&R.setRequestHeader("Content-Type",t.contentType);
R.setRequestHeader("Accept",t.dataTypes[0]&&t.accepts[t.dataTypes[0]]?t.accepts[t.dataTypes[0]]+("*"!==t.dataTypes[0]?", "+Ec+";
 q=0.01":""):t.accepts["*"]);
for(x in t.headers)R.setRequestHeader(x,
t.headers[x]);
if(t.beforeSend&&(!1===t.beforeSend.call(H,R,t)||u))return R.abort();
if(O="abort",F.add(t.complete),R.done(t.success),R.fail(t.error),j=$b(Cb,t,l,R)){
if(R.readyState=1,s&&E.trigger("ajaxSend",[R,t]),u)return R;
t.async&&0<t.timeout&&(v=e.setTimeout(function(){
R.abort("timeout")
},t.timeout));
try{
u=!1,j.send(A,g)
}catch(I){
if(u)throw I;
g(-1,I)
}
}else g(-1,"No Transport");
return R
},getJSON:function(e,f,l){
return q.get(e,f,l,"json")
},getScript:function(e,f){
return q.get(e,void 0,f,"script")
}
});

q.each(["get","post"],function(e,f){
q[f]=function(e,l,g,j){
return q.isFunction(l)&&(j=j||g,g=l,l=void 0),q.ajax(q.extend({
url:e,type:f,dataType:j,data:l,success:g
},q.isPlainObject(e)&&e))
}
});
q._evalUrl=function(e){
return q.ajax({
url:e,type:"GET",dataType:"script",cache:!0,async:!1,global:!1,"throws":!0
})
};
q.fn.extend({
wrapAll:function(e){
var f;
return this[0]&&(q.isFunction(e)&&(e=e.call(this[0])),f=q(e,this[0].ownerDocument).eq(0).clone(!0),this[0].parentNode&&f.insertBefore(this[0]),f.map(function(){
for(var e=
this;
e.firstElementChild;
)e=e.firstElementChild;
return e
}).append(this)),this
},wrapInner:function(e){
return q.isFunction(e)?this.each(function(f){
q(this).wrapInner(e.call(this,f))
}):this.each(function(){
var f=q(this),l=f.contents();
l.length?l.wrapAll(e):f.append(e)
})
},wrap:function(e){
var f=q.isFunction(e);
return this.each(function(l){
q(this).wrapAll(f?e.call(this,l):e)
})
},unwrap:function(e){
return this.parent(e).not("body").each(function(){
q(this).replaceWith(this.childNodes)
}),this
}
});
q.expr.pseudos.hidden=
function(e){
return!q.expr.pseudos.visible(e)
};
q.expr.pseudos.visible=function(e){
return!(!e.offsetWidth&&!e.offsetHeight&&!e.getClientRects().length)
};
q.ajaxSettings.xhr=function(){
try{
return new e.XMLHttpRequest
}catch(f){

}
};
var Ed={
"0":200,1223:204
},db=q.ajaxSettings.xhr();
ba.cors=!!db&&"withCredentials"in db;
ba.ajax=db=!!db;
q.ajaxTransport(function(f){
var l,g;
if(ba.cors||db&&!f.crossDomain)return{
send:function(j,m){
var r,p=f.xhr();
if(p.open(f.type,f.url,f.async,f.username,f.password),f.xhrFields)for(r in f.xhrFields)p[r]=
f.xhrFields[r];
f.mimeType&&p.overrideMimeType&&p.overrideMimeType(f.mimeType);
f.crossDomain||j["X-Requested-With"]||(j["X-Requested-With"]="XMLHttpRequest");
for(r in j)p.setRequestHeader(r,j[r]);
l=function(e){
return function(){
l&&(l=g=p.onload=p.onerror=p.onabort=p.onreadystatechange=null,"abort"===e?p.abort():"error"===e?"number"!=typeof p.status?m(0,"error"):m(p.status,p.statusText):m(Ed[p.status]||p.status,p.statusText,"text"!==(p.responseType||"text")||"string"!=typeof p.responseText?{
binary:p.response
}:
{
text:p.responseText
},p.getAllResponseHeaders()))
}
};
p.onload=l();
g=p.onerror=l("error");
void 0!==p.onabort?p.onabort=g:p.onreadystatechange=function(){
4===p.readyState&&e.setTimeout(function(){
l&&g()
})
};
l=l("abort");
try{
p.send(f.hasContent&&f.data||null)
}catch(n){
if(l)throw n;

}
},abort:function(){
l&&l()
}
}
});
q.ajaxPrefilter(function(e){
e.crossDomain&&(e.contents.script=!1)
});
q.ajaxSetup({
accepts:{
script:"text/javascript, application/javascript, application/ecmascript, application/x-ecmascript"
},contents:{
script:/\b(?:java|ecma)script\b/
},
converters:{
"text script":function(e){
return q.globalEval(e),e
}
}
});
q.ajaxPrefilter("script",function(e){
void 0===e.cache&&(e.cache=!1);
e.crossDomain&&(e.type="GET")
});
q.ajaxTransport("script",function(e){
if(e.crossDomain){
var f,l;
return{
send:function(g,j){
f=q("<script>").prop({
charset:e.scriptCharset,src:e.url
}).on("load error",l=function(e){
f.remove();
l=null;
e&&j("error"===e.type?404:200,e.type)
});
T.head.appendChild(f[0])
},abort:function(){
l&&l()
}
}
}
});
var Fc=[],Rb=/(=)\?(?=&|$)|\?\?/;
q.ajaxSetup({
jsonp:"callback",
jsonpCallback:function(){
var e=Fc.pop()||q.expando+"_"+Bc++;
return this[e]=!0,e
}
});
q.ajaxPrefilter("json jsonp",function(f,l,g){
var j,m,r,p=!1!==f.jsonp&&(Rb.test(f.url)?"url":"string"==typeof f.data&&0===(f.contentType||"").indexOf("application/x-www-form-urlencoded")&&Rb.test(f.data)&&"data");
if(p||"jsonp"===f.dataTypes[0])return j=f.jsonpCallback=q.isFunction(f.jsonpCallback)?f.jsonpCallback():f.jsonpCallback,p?f[p]=f[p].replace(Rb,"$1"+j):!1!==f.jsonp&&(f.url+=(Pb.test(f.url)?"&":"?")+f.jsonp+
"="+j),f.converters["script json"]=function(){
return r||q.error(j+" was not called"),r[0]
},f.dataTypes[0]="json",m=e[j],e[j]=function(){
r=arguments
},g.always(function(){
void 0===m?q(e).removeProp(j):e[j]=m;
f[j]&&(f.jsonpCallback=l.jsonpCallback,Fc.push(j));
r&&q.isFunction(m)&&m(r[0]);
r=m=void 0
}),"script"
});
var Fd=ba,Gc,Hc=T.implementation.createHTMLDocument("").body;
Gc=(Hc.innerHTML="<form></form><form></form>",2===Hc.childNodes.length);
Fd.createHTMLDocument=Gc;
q.parseHTML=function(e,f,l){
if("string"!=
typeof e)return[];
"boolean"==typeof f&&(l=f,f=!1);
var g,j,m;
return f||(ba.createHTMLDocument?(f=T.implementation.createHTMLDocument(""),g=f.createElement("base"),g.href=T.location.href,f.head.appendChild(g)):f=T),j=nc.exec(e),m=!l&&[],j?[f.createElement(j[1])]:(j=I([e],f,m),m&&m.length&&q(m).remove(),q.merge([],j.childNodes))
};
q.fn.load=function(e,f,l){
var g,j,m,r=this,p=e.indexOf(" ");
return-1<p&&(g=R(e.slice(p)),e=e.slice(0,p)),q.isFunction(f)?(l=f,f=void 0):f&&"object"==typeof f&&(j="POST"),0<
r.length&&q.ajax({
url:e,type:j||"GET",dataType:"html",data:f
}).done(function(e){
m=arguments;
r.html(g?q("<div>").append(q.parseHTML(e)).find(g):e)
}).always(l&&function(e,f){
r.each(function(){
l.apply(this,m||[e.responseText,f,e])
})
}),this
};
q.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(e,f){
q.fn[f]=function(e){
return this.on(f,e)
}
});
q.expr.pseudos.animated=function(e){
return q.grep(q.timers,function(f){
return e===f.elem
}).length
};
q.offset={
setOffset:function(e,
f,l){
var g,j,m,r,p,n,v=q.css(e,"position"),u=q(e),t={

};
"static"===v&&(e.style.position="relative");
p=u.offset();
m=q.css(e,"top");
n=q.css(e,"left");
("absolute"===v||"fixed"===v)&&-1<(m+n).indexOf("auto")?(g=u.position(),r=g.top,j=g.left):(r=parseFloat(m)||0,j=parseFloat(n)||0);
q.isFunction(f)&&(f=f.call(e,l,q.extend({

},p)));
null!=f.top&&(t.top=f.top-p.top+r);
null!=f.left&&(t.left=f.left-p.left+j);
"using"in f?f.using.call(e,t):u.css(t)
}
};
q.fn.extend({
offset:function(e){
if(arguments.length)return void 0===
e?this:this.each(function(f){
q.offset.setOffset(this,e,f)
});
var f,l,g,j,m=this[0];
if(m)return m.getClientRects().length?(g=m.getBoundingClientRect(),f=m.ownerDocument,l=f.documentElement,j=f.defaultView,{
top:g.top+j.pageYOffset-l.clientTop,left:g.left+j.pageXOffset-l.clientLeft
}):{
top:0,left:0
}
},position:function(){
if(this[0]){
var e,f,l=this[0],g={
top:0,left:0
};
return"fixed"===q.css(l,"position")?f=l.getBoundingClientRect():(e=this.offsetParent(),f=this.offset(),m(e[0],"html")||(g=e.offset()),g={
top:g.top+
q.css(e[0],"borderTopWidth",!0),left:g.left+q.css(e[0],"borderLeftWidth",!0)
}),{
top:f.top-g.top-q.css(l,"marginTop",!0),left:f.left-g.left-q.css(l,"marginLeft",!0)
}
}
},offsetParent:function(){
return this.map(function(){
for(var e=this.offsetParent;
e&&"static"===q.css(e,"position");
)e=e.offsetParent;
return e||yb
})
}
});
q.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(e,f){
var l="pageYOffset"===f;
q.fn[e]=function(g){
return Da(this,function(e,g,j){
var m;
return q.isWindow(e)?m=e:9===e.nodeType&&
(m=e.defaultView),void 0===j?m?m[f]:e[g]:void(m?m.scrollTo(l?m.pageXOffset:j,l?j:m.pageYOffset):e[g]=j)
},e,g,arguments.length)
}
});
q.each(["top","left"],function(e,f){
q.cssHooks[f]=ma(ba.pixelPosition,function(e,l){
if(l)return l=L(e,f),Bb.test(l)?q(e).position()[f]+"px":l
})
});
q.each({
Height:"height",Width:"width"
},function(e,f){
q.each({
padding:"inner"+e,content:f,"":"outer"+e
},function(l,g){
q.fn[g]=function(j,m){
var r=arguments.length&&(l||"boolean"!=typeof j),p=l||(!0===j||!0===m?"margin":"border");

return Da(this,function(f,l,j){
var m;
return q.isWindow(f)?0===g.indexOf("outer")?f["inner"+e]:f.document.documentElement["client"+e]:9===f.nodeType?(m=f.documentElement,Math.max(f.body["scroll"+e],m["scroll"+e],f.body["offset"+e],m["offset"+e],m["client"+e])):void 0===j?q.css(f,l,p):q.style(f,l,j,p)
},f,r?j:void 0,r)
}
})
});
q.fn.extend({
bind:function(e,f,l){
return this.on(e,null,f,l)
},unbind:function(e,f){
return this.off(e,null,f)
},delegate:function(e,f,l,g){
return this.on(f,e,l,g)
},undelegate:function(e,
f,l){
return 1===arguments.length?this.off(e,"**"):this.off(f,e||"**",l)
}
});
q.holdReady=function(e){
e?q.readyWait++:q.ready(!0)
};
q.isArray=Array.isArray;
q.parseJSON=JSON.parse;
q.nodeName=m;
"function"==typeof define&&define.amd&&define("jquery",[],function(){
return q
});
var Gd=e.jQuery,Hd=e.$;
return q.noConflict=function(f){
return e.$===q&&(e.$=Hd),f&&e.jQuery===q&&(e.jQuery=Gd),q
},f||(e.jQuery=e.$=q),q
});

function getInternetExplorerVersion(){
var e=-1;
"Microsoft Internet Explorer"==navigator.appName&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/.exec(navigator.userAgent)&&(e=parseFloat(RegExp.$1));
return e
}var ie=getInternetExplorerVersion();
function getQueryVariable(e){
for(var f=window.location.search.substring(1).split("&"),g=0;
g<f.length;
g++){
var j=f[g].split("=");
if(decodeURIComponent(j[0])==e)return decodeURIComponent(j[1])
}
}this.jukebox={

};

jukebox.Player=function(e,f){
this.id=++jukebox.__jukeboxId;
this.origin=f||null;
this.settings={

};
for(var g in this.defaults)this.settings[g]=this.defaults[g];
if("[object Object]"===Object.prototype.toString.call(e))for(var j in e)this.settings[j]=e[j];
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
var e=this,f=this.settings,g={

},j;
jukebox.Manager&&void 0!==jukebox.Manager.features&&(g=jukebox.Manager.features);
if(!0===g.html5audio){
this.context=new Audio;
this.context.src=this.resource;
if(null===this.origin){
var m=function(f){
e.__addToManager(f)
};

this.context.addEventListener("canplaythrough",m,!0);
window.setTimeout(function(){
e.context.removeEventListener("canplaythrough",m,!0);
m("timeout")
},f.timeout)
}this.context.autobuffer=!0;
this.context.preload=!0;
for(j in this.HTML5API)this[j]=this.HTML5API[j];
1<g.channels?!0===f.autoplay?this.context.autoplay=!0:void 0!==f.spritemap[f.autoplay]&&this.play(f.autoplay):1===g.channels&&void 0!==f.spritemap[f.autoplay]&&(this.backgroundMusic=f.spritemap[f.autoplay],this.backgroundMusic.started=Date.now?
Date.now():+new Date,this.play(f.autoplay));
1==g.channels&&!0!==f.canPlayBackground&&(window.addEventListener("pagehide",function(){
null!==e.isPlaying&&(e.pause(),e.__wasAutoPaused=!0)
}),window.addEventListener("pageshow",function(){
e.__wasAutoPaused&&(e.resume(),delete e._wasAutoPaused)
}))
}else if(!0===g.flashaudio){
for(j in this.FLASHAPI)this[j]=this.FLASHAPI[j];
g=["id=jukebox-flashstream-"+this.id,"autoplay="+f.autoplay,"file="+window.encodeURIComponent(this.resource)];
this.__initFlashContext(g);

!0===f.autoplay?this.play(0):f.spritemap[f.autoplay]&&this.play(f.autoplay)
}else throw"Your Browser does not support Flash Audio or HTML5 Audio.";

},__initFlashContext:function(e){
var f,g=this.settings.flashMediaElement,j,m={
flashvars:e.join("&"),quality:"high",bgcolor:"#000000",wmode:"transparent",allowscriptaccess:"always",allowfullscreen:"true"
};
if(navigator.userAgent.match(/MSIE/)){
f=document.createElement("div");
document.getElementsByTagName("body")[0].appendChild(f);
var n=document.createElement("object");

n.id="jukebox-flashstream-"+this.id;
n.setAttribute("type","application/x-shockwave-flash");
n.setAttribute("classid","clsid:d27cdb6e-ae6d-11cf-96b8-444553540000");
n.setAttribute("width","0");
n.setAttribute("height","0");
m.movie=g+"?x="+(Date.now?Date.now():+new Date);
m.flashvars=e.join("&amp;
");
for(j in m)e=document.createElement("param"),e.setAttribute("name",j),e.setAttribute("value",m[j]),n.appendChild(e);
f.outerHTML=n.outerHTML;
this.context=document.getElementById("jukebox-flashstream-"+this.id)
}else{
f=
document.createElement("embed");
f.id="jukebox-flashstream-"+this.id;
f.setAttribute("type","application/x-shockwave-flash");
f.setAttribute("width","100");
f.setAttribute("height","100");
m.play=!1;
m.loop=!1;
m.src=g+"?x="+(Date.now?Date.now():+new Date);
for(j in m)f.setAttribute(j,m[j]);
document.getElementsByTagName("body")[0].appendChild(f);
this.context=f
}
},backgroundHackForiOS:function(){
if(void 0!==this.backgroundMusic){
var e=Date.now?Date.now():+new Date;
void 0===this.backgroundMusic.started?(this.backgroundMusic.started=
e,this.setCurrentTime(this.backgroundMusic.start)):(this.backgroundMusic.lastPointer=(e-this.backgroundMusic.started)/1E3%(this.backgroundMusic.end-this.backgroundMusic.start)+this.backgroundMusic.start,this.play(this.backgroundMusic.lastPointer))
}
},play:function(e,f){
if(null!==this.isPlaying&&!0!==f)void 0!==jukebox.Manager&&jukebox.Manager.addToQueue(e,this.id);
else{
var g=this.settings.spritemap,j;
if(void 0!==g[e])j=g[e].start;
else if("number"===typeof e){
j=e;
for(var m in g)if(j>=g[m].start&&j<=
g[m].end){
e=m;
break
}
}void 0!==j&&"[object Object]"===Object.prototype.toString.call(g[e])&&(this.isPlaying=this.settings.spritemap[e],this.context.play&&this.context.play(),this.wasReady=this.setCurrentTime(j))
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
},resume:function(e){
e="number"===
typeof e?e:this.__lastPosition;
if(null!==e)return this.play(e),this.__lastPosition=null,!0;
this.context.play();
return!1
},HTML5API:{
getVolume:function(){
return this.context.volume||1
},setVolume:function(e){
this.context.volume=e;
return 1E-4>Math.abs(this.context.volume-e)?!0:!1
},getCurrentTime:function(){
return this.context.currentTime||0
},setCurrentTime:function(e){
try{
return this.context.currentTime=e,!0
}catch(f){
return!1
}
}
},FLASHAPI:{
getVolume:function(){
return this.context&&"function"===typeof this.context.getVolume?
this.context.getVolume():1
},setVolume:function(e){
return this.context&&"function"===typeof this.context.setVolume?(this.context.setVolume(e),!0):!1
},getCurrentTime:function(){
return this.context&&"function"===typeof this.context.getCurrentTime?this.context.getCurrentTime():0
},setCurrentTime:function(e){
return this.context&&"function"===typeof this.context.setCurrentTime?this.context.setCurrentTime(e):!1
}
}
};

if(void 0===this.jukebox)throw"jukebox.Manager requires jukebox.Player (Player.js) to run properly.";

jukebox.Manager=function(e){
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
for(var f in this.defaults)this.settings[f]=this.defaults[f];
if("[object Object]"===Object.prototype.toString.call(e))for(var g in e)this.settings[g]=e[g];
this.__detectFeatures();
jukebox.Manager.__initialized=!1===this.settings.useGameLoop?window.setInterval(function(){
jukebox.Manager.loop()
},20):!0
};

jukebox.Manager.prototype={
defaults:{
useFlash:!1,useGameLoop:!1
},__detectFeatures:function(){
var e=window.Audio&&new Audio;
if(e&&e.canPlayType&&!1===this.settings.useFlash){
for(var f=[{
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
g,j,m=0,n=f.length;
m<n;
m++)if(j=f[m].e,f[m].m.length&&"object"===typeof f[m].m)for(var s=0,t=f[m].m.length;
s<t;
s++)if(g=f[m].m[s],""!==e.canPlayType(g)){
this.codecs[j]=g;
break
}else this.codecs[j]||(this.codecs[j]=!1);
this.features.html5audio=!(!this.codecs.mp3&&!this.codecs.ogg&&!this.codecs.webm&&!this.codecs.wav);
this.features.channels=8;
e.volume=0.1337;
this.features.volume=!!(1E-4>Math.abs(e.volume-0.1337));
navigator.userAgent.match(/iPhone|iPod|iPad/i)&&(this.features.channels=1)
}this.features.flashaudio=
!!navigator.mimeTypes["application/x-shockwave-flash"]||!!navigator.plugins["Shockwave Flash"]||!1;
if(window.ActiveXObject)try{
new ActiveXObject("ShockwaveFlash.ShockwaveFlash.10"),this.features.flashaudio=!0
}catch(l){

}!0===this.settings.useFlash&&(this.features.flashaudio=!0);
!0===this.features.flashaudio&&!this.features.html5audio&&(this.codecs.mp3="audio/mp3",this.codecs.mpga="audio/mpeg",this.codecs.mp4="audio/mp4",this.codecs.m4a="audio/mp4",this.codecs["3gp"]="audio/3gpp",this.codecs.amr="audio/amr",
this.features.volume=!0,this.features.channels=1)
},__getPlayerById:function(e){
return this.__players&&void 0!==this.__players[e]?this.__players[e]:null
},__getClone:function(e,f){
for(var g in this.__clones){
var j=this.__clones[g];
if(null===j.isPlaying&&j.origin===e)return j
}if("[object Object]"===Object.prototype.toString.call(f)){
g={

};
for(var m in f)g[m]=f[m];
g.autoplay=!1;
m=new jukebox.Player(g,e);
m.isClone=!0;
m.wasReady=!1;
return this.__clones[m.id]=m
}return null
},loop:function(){
if(0!==this.__playersLength)if(this.__queue.length&&
this.__playersLength<this.features.channels){
var e=this.__queue[0],f=this.__getPlayerById(e.origin);
if(null!==f){
var g=this.__getClone(e.origin,f.settings);
null!==g&&(!0===this.features.volume&&(f=this.__players[e.origin])&&g.setVolume(f.getVolume()),this.add(g),g.play(e.pointer,!0))
}this.__queue.splice(0,1)
}else for(g in this.__queue.length&&1===this.features.channels&&(e=this.__queue[0],f=this.__getPlayerById(e.origin),null!==f&&f.play(e.pointer,!0),this.__queue.splice(0,1)),this.__players)e=this.__players[g],
f=e.getCurrentTime()||0,e.isPlaying&&!1===e.wasReady?e.wasReady=e.setCurrentTime(e.isPlaying.start):e.isPlaying&&!0===e.wasReady?f>e.isPlaying.end&&(!0===e.isPlaying.loop?e.play(e.isPlaying.start,!0):e.stop()):e.isClone&&null===e.isPlaying?this.remove(e):void 0!==e.backgroundMusic&&null===e.isPlaying&&f>e.backgroundMusic.end&&e.backgroundHackForiOS()
},getPlayableResource:function(e){
"[object Array]"!==Object.prototype.toString.call(e)&&(e=[e]);
for(var f=0,g=e.length;
f<g;
f++){
var j=e[f],m=j.match(/\.([^\.]*)$/)[1];

if(m&&this.codecs[m])return j
}return null
},add:function(e){
return e instanceof jukebox.Player&&void 0===this.__players[e.id]?(this.__playersLength++,this.__players[e.id]=e,!0):!1
},remove:function(e){
return e instanceof jukebox.Player&&void 0!==this.__players[e.id]?(this.__playersLength--,delete this.__players[e.id],!0):!1
},addToQueue:function(e,f){
return("string"===typeof e||"number"===typeof e)&&void 0!==this.__players[f]?(this.__queue.push({
pointer:e,origin:f
}),!0):!1
}
};

(function(){
var e=function(){
this.init()
};
e.prototype={
init:function(){
var e=this||f;
e._counter=1E3;
e._html5AudioPool=[];
e.html5PoolSize=10;
e._codecs={

};
e._howls=[];
e._muted=!1;
e._volume=1;
e._canPlayEvent="canplaythrough";
e._navigator="undefined"!==typeof window&&window.navigator?window.navigator:null;
e.masterGain=null;
e.noAudio=!1;
e.usingWebAudio=!0;
e.autoSuspend=!1;
e.ctx=null;
e.autoUnlock=!0;
e._setup();
return e
},volume:function(e){
var g=this||f;
e=parseFloat(e);
g.ctx||t();
if("undefined"!==typeof e&&
0<=e&&1>=e){
g._volume=e;
if(g._muted)return g;
g.usingWebAudio&&g.masterGain.gain.setValueAtTime(e,f.ctx.currentTime);
for(var j=0;
j<g._howls.length;
j++)if(!g._howls[j]._webAudio)for(var m=g._howls[j]._getSoundIds(),n=0;
n<m.length;
n++){
var s=g._howls[j]._soundById(m[n]);
s&&s._node&&(s._node.volume=s._volume*e)
}return g
}return g._volume
},mute:function(e){
var g=this||f;
g.ctx||t();
g._muted=e;
g.usingWebAudio&&g.masterGain.gain.setValueAtTime(e?0:g._volume,f.ctx.currentTime);
for(var j=0;
j<g._howls.length;
j++)if(!g._howls[j]._webAudio)for(var m=
g._howls[j]._getSoundIds(),n=0;
n<m.length;
n++){
var s=g._howls[j]._soundById(m[n]);
s&&s._node&&(s._node.muted=e?!0:s._muted)
}return g
},stop:function(){
for(var e=this||f,g=0;
g<e._howls.length;
g++)e._howls[g].stop();
return e
},unload:function(){
for(var e=this||f,g=e._howls.length-1;
0<=g;
g--)e._howls[g].unload();
e.usingWebAudio&&e.ctx&&"undefined"!==typeof e.ctx.close&&(e.ctx.close(),e.ctx=null,t());
return e
},codecs:function(e){
return(this||f)._codecs[e.replace(/^x-/,"")]
},_setup:function(){
var e=this||
f;
e.state=e.ctx?e.ctx.state||"suspended":"suspended";
e._autoSuspend();
if(!e.usingWebAudio)if("undefined"!==typeof Audio)try{
var g=new Audio;
"undefined"===typeof g.oncanplaythrough&&(e._canPlayEvent="canplay")
}catch(j){
e.noAudio=!0
}else e.noAudio=!0;
try{
g=new Audio,g.muted&&(e.noAudio=!0)
}catch(m){

}e.noAudio||e._setupCodecs();
return e
},_setupCodecs:function(){
var e=this||f,g=null;
try{
g="undefined"!==typeof Audio?new Audio:null
}catch(j){
return e
}if(!g||"function"!==typeof g.canPlayType)return e;
var m=
g.canPlayType("audio/mpeg;
").replace(/^no$/,""),n=e._navigator&&e._navigator.userAgent.match(/OPR\/([0-6].)/g),n=n&&33>parseInt(n[0].split("/")[1],10);
e._codecs={
mp3:!(n||!m&&!g.canPlayType("audio/mp3;
").replace(/^no$/,"")),mpeg:!!m,opus:!!g.canPlayType('audio/ogg;
 codecs="opus"').replace(/^no$/,""),ogg:!!g.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),oga:!!g.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),wav:!!g.canPlayType('audio/wav;
 codecs="1"').replace(/^no$/,""),
aac:!!g.canPlayType("audio/aac;
").replace(/^no$/,""),caf:!!g.canPlayType("audio/x-caf;
").replace(/^no$/,""),m4a:!!(g.canPlayType("audio/x-m4a;
")||g.canPlayType("audio/m4a;
")||g.canPlayType("audio/aac;
")).replace(/^no$/,""),m4b:!!(g.canPlayType("audio/x-m4b;
")||g.canPlayType("audio/m4b;
")||g.canPlayType("audio/aac;
")).replace(/^no$/,""),mp4:!!(g.canPlayType("audio/x-mp4;
")||g.canPlayType("audio/mp4;
")||g.canPlayType("audio/aac;
")).replace(/^no$/,""),weba:!!g.canPlayType('audio/webm;
 codecs="vorbis"').replace(/^no$/,
""),webm:!!g.canPlayType('audio/webm;
 codecs="vorbis"').replace(/^no$/,""),dolby:!!g.canPlayType('audio/mp4;
 codecs="ec-3"').replace(/^no$/,""),flac:!!(g.canPlayType("audio/x-flac;
")||g.canPlayType("audio/flac;
")).replace(/^no$/,"")
};
return e
},_unlockAudio:function(){
var e=this||f;
if(!e._audioUnlocked&&e.ctx){
e._audioUnlocked=!1;
e.autoUnlock=!1;
!e._mobileUnloaded&&44100!==e.ctx.sampleRate&&(e._mobileUnloaded=!0,e.unload());
e._scratchBuffer=e.ctx.createBuffer(1,1,22050);
var g=function(){
for(;
e._html5AudioPool.length<
e.html5PoolSize;
)try{
var f=new Audio;
f._unlocked=!0;
e._releaseHtml5Audio(f)
}catch(j){
e.noAudio=!0;
break
}for(f=0;
f<e._howls.length;
f++)if(!e._howls[f]._webAudio)for(var m=e._howls[f]._getSoundIds(),n=0;
n<m.length;
n++){
var t=e._howls[f]._soundById(m[n]);
t&&t._node&&!t._node._unlocked&&(t._node._unlocked=!0,t._node.load())
}e._autoResume();
var s=e.ctx.createBufferSource();
s.buffer=e._scratchBuffer;
s.connect(e.ctx.destination);
"undefined"===typeof s.start?s.noteOn(0):s.start(0);
"function"===typeof e.ctx.resume&&
e.ctx.resume();
s.onended=function(){
s.disconnect(0);
e._audioUnlocked=!0;
document.removeEventListener("touchstart",g,!0);
document.removeEventListener("touchend",g,!0);
document.removeEventListener("click",g,!0);
for(var f=0;
f<e._howls.length;
f++)e._howls[f]._emit("unlock")
}
};
document.addEventListener("touchstart",g,!0);
document.addEventListener("touchend",g,!0);
document.addEventListener("click",g,!0);
return e
}
},_obtainHtml5Audio:function(){
var e=this||f;
if(e._html5AudioPool.length)return e._html5AudioPool.pop();

(e=(new Audio).play())&&"undefined"!==typeof Promise&&(e instanceof Promise||"function"===typeof e.then)&&e.catch(function(){
console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.")
});
return new Audio
},_releaseHtml5Audio:function(e){
var g=this||f;
e._unlocked&&g._html5AudioPool.push(e);
return g
},_autoSuspend:function(){
var e=this;
if(e.autoSuspend&&e.ctx&&"undefined"!==typeof e.ctx.suspend&&f.usingWebAudio){
for(var g=0;
g<e._howls.length;
g++)if(e._howls[g]._webAudio)for(var j=
0;
j<e._howls[g]._sounds.length;
j++)if(!e._howls[g]._sounds[j]._paused)return e;
e._suspendTimer&&clearTimeout(e._suspendTimer);
e._suspendTimer=setTimeout(function(){
if(e.autoSuspend){
e._suspendTimer=null;
e.state="suspending";
var f=function(){
e.state="suspended";
e._resumeAfterSuspend&&(delete e._resumeAfterSuspend,e._autoResume())
};
e.ctx.suspend().then(f,f)
}
},3E4);
return e
}
},_autoResume:function(){
var e=this;
if(e.ctx&&"undefined"!==typeof e.ctx.resume&&f.usingWebAudio)return"running"===e.state&&"interrupted"!==
e.ctx.state&&e._suspendTimer?(clearTimeout(e._suspendTimer),e._suspendTimer=null):"suspended"===e.state||"running"===e.state&&"interrupted"===e.ctx.state?(e.ctx.resume().then(function(){
e.state="running";
for(var f=0;
f<e._howls.length;
f++)e._howls[f]._emit("resume")
}),e._suspendTimer&&(clearTimeout(e._suspendTimer),e._suspendTimer=null)):"suspending"===e.state&&(e._resumeAfterSuspend=!0),e
}
};
var f=new e,g=function(e){
!e.src||0===e.src.length?console.error("An array of source files must be passed with any new Howl."):
this.init(e)
};
g.prototype={
init:function(e){
var g=this;
f.ctx||t();
g._autoplay=e.autoplay||!1;
g._format="string"!==typeof e.format?e.format:[e.format];
g._html5=e.html5||!1;
g._muted=e.mute||!1;
g._loop=e.loop||!1;
g._pool=e.pool||5;
g._preload="boolean"===typeof e.preload||"metadata"===e.preload?e.preload:!0;
g._rate=e.rate||1;
g._sprite=e.sprite||{

};
g._src="string"!==typeof e.src?e.src:[e.src];
g._volume=void 0!==e.volume?e.volume:1;
g._xhr={
method:e.xhr&&e.xhr.method?e.xhr.method:"GET",headers:e.xhr&&e.xhr.headers?
e.xhr.headers:null,withCredentials:e.xhr&&e.xhr.withCredentials?e.xhr.withCredentials:!1
};
g._duration=0;
g._state="unloaded";
g._sounds=[];
g._endTimers={

};
g._queue=[];
g._playLock=!1;
g._onend=e.onend?[{
fn:e.onend
}]:[];
g._onfade=e.onfade?[{
fn:e.onfade
}]:[];
g._onload=e.onload?[{
fn:e.onload
}]:[];
g._onloaderror=e.onloaderror?[{
fn:e.onloaderror
}]:[];
g._onplayerror=e.onplayerror?[{
fn:e.onplayerror
}]:[];
g._onpause=e.onpause?[{
fn:e.onpause
}]:[];
g._onplay=e.onplay?[{
fn:e.onplay
}]:[];
g._onstop=e.onstop?[{
fn:e.onstop
}]:
[];
g._onmute=e.onmute?[{
fn:e.onmute
}]:[];
g._onvolume=e.onvolume?[{
fn:e.onvolume
}]:[];
g._onrate=e.onrate?[{
fn:e.onrate
}]:[];
g._onseek=e.onseek?[{
fn:e.onseek
}]:[];
g._onunlock=e.onunlock?[{
fn:e.onunlock
}]:[];
g._onresume=[];
g._webAudio=f.usingWebAudio&&!g._html5;
"undefined"!==typeof f.ctx&&f.ctx&&f.autoUnlock&&f._unlockAudio();
f._howls.push(g);
g._autoplay&&g._queue.push({
event:"play",action:function(){
g.play()
}
});
g._preload&&"none"!==g._preload&&g.load();
return g
},load:function(){
var e=null;
if(f.noAudio)this._emit("loaderror",
null,"No audio support.");
else{
"string"===typeof this._src&&(this._src=[this._src]);
for(var g=0;
g<this._src.length;
g++){
var p,u;
if(this._format&&this._format[g])p=this._format[g];
else{
u=this._src[g];
if("string"!==typeof u){
this._emit("loaderror",null,"Non-string found in selected audio sources - ignoring.");
continue
}(p=/^data:audio\/([^;
,]+);
/i.exec(u))||(p=/\.([^.]+)$/.exec(u.split("?",1)[0]));
p&&(p=p[1].toLowerCase())
}p||console.warn('No file extension was found. Consider using the "format" property or specify an extension.');

if(p&&f.codecs(p)){
e=this._src[g];
break
}
}if(e){
this._src=e;
this._state="loading";
"https:"===window.location.protocol&&"http:"===e.slice(0,5)&&(this._html5=!0,this._webAudio=!1);
new j(this);
if(this._webAudio){
var v=this,t=v._src;
if(m[t])v._duration=m[t].duration,s(v);
else if(/^data:[^;
]+;
base64,/.test(t)){
e=atob(t.split(",")[1]);
g=new Uint8Array(e.length);
for(p=0;
p<e.length;
++p)g[p]=e.charCodeAt(p);
n(g.buffer,v)
}else{
var x=new XMLHttpRequest;
x.open(v._xhr.method,t,!0);
x.withCredentials=v._xhr.withCredentials;

x.responseType="arraybuffer";
v._xhr.headers&&Object.keys(v._xhr.headers).forEach(function(e){
x.setRequestHeader(e,v._xhr.headers[e])
});
x.onload=function(){
var e=(x.status+"")[0];
"0"!==e&&"2"!==e&&"3"!==e?v._emit("loaderror",null,"Failed loading audio file with status: "+x.status+"."):n(x.response,v)
};
x.onerror=function(){
v._webAudio&&(v._html5=!0,v._webAudio=!1,v._sounds=[],delete m[t],v.load())
};
try{
x.send()
}catch(A){
x.onerror()
}
}
}return this
}this._emit("loaderror",null,"No codec support for selected audio sources.")
}
},
play:function(e,g){
var j=this,m=null;
if("number"===typeof e)m=e,e=null;
else{
if("string"===typeof e&&"loaded"===j._state&&!j._sprite[e])return null;
if("undefined"===typeof e&&(e="__default",!j._playLock)){
for(var n=0,t=0;
t<j._sounds.length;
t++)j._sounds[t]._paused&&!j._sounds[t]._ended&&(n++,m=j._sounds[t]._id);
1===n?e=null:m=null
}
}var s=m?j._soundById(m):j._inactiveSound();
if(!s)return null;
m&&!e&&(e=s._sprite||"__default");
if("loaded"!==j._state){
s._sprite=e;
s._ended=!1;
var A=s._id;
j._queue.push({
event:"play",
action:function(){
j.play(A)
}
});
return A
}if(m&&!s._paused)return g||j._loadQueue("play"),s._id;
j._webAudio&&f._autoResume();
var F=Math.max(0,0<s._seek?s._seek:j._sprite[e][0]/1E3),I=Math.max(0,(j._sprite[e][0]+j._sprite[e][1])/1E3-F),J=1E3*I/Math.abs(s._rate),H=j._sprite[e][0]/1E3,O=(j._sprite[e][0]+j._sprite[e][1])/1E3;
s._sprite=e;
s._ended=!1;
var P=function(){
s._paused=!1;
s._seek=F;
s._start=H;
s._stop=O;
s._loop=!(!s._loop&&!j._sprite[e][2])
};
if(F>=O)j._ended(s);
else{
var K=s._node;
if(j._webAudio)m=
function(){
j._playLock=!1;
P();
j._refreshBuffer(s);
K.gain.setValueAtTime(s._muted||j._muted?0:s._volume,f.ctx.currentTime);
s._playStart=f.ctx.currentTime;
"undefined"===typeof K.bufferSource.start?s._loop?K.bufferSource.noteGrainOn(0,F,86400):K.bufferSource.noteGrainOn(0,F,I):s._loop?K.bufferSource.start(0,F,86400):K.bufferSource.start(0,F,I);
Infinity!==J&&(j._endTimers[s._id]=setTimeout(j._ended.bind(j,s),J));
g||setTimeout(function(){
j._emit("play",s._id);
j._loadQueue()
},0)
},"running"===f.state&&"interrupted"!==
f.ctx.state?m():(j._playLock=!0,j.once("resume",m),j._clearTimer(s._id));
else{
var V=function(){
K.currentTime=F;
K.muted=s._muted||j._muted||f._muted||K.muted;
K.volume=s._volume*f.volume();
K.playbackRate=s._rate;
try{
var m=K.play();
m&&"undefined"!==typeof Promise&&(m instanceof Promise||"function"===typeof m.then)?(j._playLock=!0,P(),m.then(function(){
j._playLock=!1;
K._unlocked=!0;
g||(j._emit("play",s._id),j._loadQueue())
}).catch(function(){
j._playLock=!1;
j._emit("playerror",s._id,"Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");

s._ended=!0;
s._paused=!0
})):g||(j._playLock=!1,P(),j._emit("play",s._id),j._loadQueue());
K.playbackRate=s._rate;
K.paused?j._emit("playerror",s._id,"Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."):"__default"!==e||s._loop?j._endTimers[s._id]=setTimeout(j._ended.bind(j,s),J):(j._endTimers[s._id]=function(){
j._ended(s);
K.removeEventListener("ended",j._endTimers[s._id],!1)
},K.addEventListener("ended",j._endTimers[s._id],
!1))
}catch(n){
j._emit("playerror",s._id,n)
}
};
"data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA"===K.src&&(K.src=j._src,K.load());
m=window&&window.ejecta||!K.readyState&&f._navigator.isCocoonJS;
if(3<=K.readyState||m)V();
else{
j._playLock=!0;
var Z=function(){
V();
K.removeEventListener(f._canPlayEvent,Z,!1)
};
K.addEventListener(f._canPlayEvent,Z,!1);
j._clearTimer(s._id)
}
}return s._id
}
},pause:function(e,f){
var g=this;
if("loaded"!==g._state||g._playLock)return g._queue.push({
event:"pause",
action:function(){
g.pause(e)
}
}),g;
for(var j=g._getSoundIds(e),m=0;
m<j.length;
m++){
g._clearTimer(j[m]);
var n=g._soundById(j[m]);
if(n&&!n._paused&&(n._seek=g.seek(j[m]),n._rateSeek=0,n._paused=!0,g._stopFade(j[m]),n._node))if(g._webAudio){
if(!n._node.bufferSource)continue;
"undefined"===typeof n._node.bufferSource.stop?n._node.bufferSource.noteOff(0):n._node.bufferSource.stop(0);
g._cleanBuffer(n._node)
}else(!isNaN(n._node.duration)||Infinity===n._node.duration)&&n._node.pause();
f||g._emit("pause",n?
n._id:null)
}return g
},stop:function(e,f){
var g=this;
if("loaded"!==g._state||g._playLock)return g._queue.push({
event:"stop",action:function(){
g.stop(e)
}
}),g;
for(var j=g._getSoundIds(e),m=0;
m<j.length;
m++){
g._clearTimer(j[m]);
var n=g._soundById(j[m]);
if(n){
n._seek=n._start||0;
n._rateSeek=0;
n._paused=!0;
n._ended=!0;
g._stopFade(j[m]);
if(n._node)if(g._webAudio)n._node.bufferSource&&("undefined"===typeof n._node.bufferSource.stop?n._node.bufferSource.noteOff(0):n._node.bufferSource.stop(0),g._cleanBuffer(n._node));

else if(!isNaN(n._node.duration)||Infinity===n._node.duration)n._node.currentTime=n._start||0,n._node.pause(),Infinity===n._node.duration&&g._clearSound(n._node);
f||g._emit("stop",n._id)
}
}return g
},mute:function(e,g){
var j=this;
if("loaded"!==j._state||j._playLock)return j._queue.push({
event:"mute",action:function(){
j.mute(e,g)
}
}),j;
if("undefined"===typeof g)if("boolean"===typeof e)j._muted=e;
else return j._muted;
for(var m=j._getSoundIds(g),n=0;
n<m.length;
n++){
var s=j._soundById(m[n]);
s&&(s._muted=
e,s._interval&&j._stopFade(s._id),j._webAudio&&s._node?s._node.gain.setValueAtTime(e?0:s._volume,f.ctx.currentTime):s._node&&(s._node.muted=f._muted?!0:e),j._emit("mute",s._id))
}return j
},volume:function(){
var e=this,g=arguments,j,m;
if(0===g.length)return e._volume;
1===g.length||2===g.length&&"undefined"===typeof g[1]?0<=e._getSoundIds().indexOf(g[0])?m=parseInt(g[0],10):j=parseFloat(g[0]):2<=g.length&&(j=parseFloat(g[0]),m=parseInt(g[1],10));
var n;
if("undefined"!==typeof j&&0<=j&&1>=j){
if("loaded"!==
e._state||e._playLock)return e._queue.push({
event:"volume",action:function(){
e.volume.apply(e,g)
}
}),e;
"undefined"===typeof m&&(e._volume=j);
m=e._getSoundIds(m);
for(var s=0;
s<m.length;
s++)if(n=e._soundById(m[s]))n._volume=j,g[2]||e._stopFade(m[s]),e._webAudio&&n._node&&!n._muted?n._node.gain.setValueAtTime(j,f.ctx.currentTime):n._node&&!n._muted&&(n._node.volume=j*f.volume()),e._emit("volume",n._id)
}else return(n=m?e._soundById(m):e._sounds[0])?n._volume:0;
return e
},fade:function(e,g,j,m){
var n=this;

if("loaded"!==n._state||n._playLock)return n._queue.push({
event:"fade",action:function(){
n.fade(e,g,j,m)
}
}),n;
e=Math.min(Math.max(0,parseFloat(e)),1);
g=Math.min(Math.max(0,parseFloat(g)),1);
j=parseFloat(j);
n.volume(e,m);
for(var s=n._getSoundIds(m),t=0;
t<s.length;
t++){
var A=n._soundById(s[t]);
if(A){
m||n._stopFade(s[t]);
if(n._webAudio&&!A._muted){
var F=f.ctx.currentTime,I=F+j/1E3;
A._volume=e;
A._node.gain.setValueAtTime(e,F);
A._node.gain.linearRampToValueAtTime(g,I)
}n._startFadeInterval(A,e,g,j,s[t],
"undefined"===typeof m)
}
}return n
},_startFadeInterval:function(e,f,g,j,m,n){
var s=this,t=f,F=g-f;
m=Math.abs(F/0.01);
m=Math.max(4,0<m?j/m:j);
var I=Date.now();
e._fadeTo=g;
e._interval=setInterval(function(){
var m=(Date.now()-I)/j;
I=Date.now();
t+=F*m;
t=0>F?Math.max(g,t):Math.min(g,t);
t=Math.round(100*t)/100;
s._webAudio?e._volume=t:s.volume(t,e._id,!0);
n&&(s._volume=t);
if(g<f&&t<=g||g>f&&t>=g)clearInterval(e._interval),e._interval=null,e._fadeTo=null,s.volume(g,e._id),s._emit("fade",e._id)
},m)
},_stopFade:function(e){
var g=
this._soundById(e);
g&&g._interval&&(this._webAudio&&g._node.gain.cancelScheduledValues(f.ctx.currentTime),clearInterval(g._interval),g._interval=null,this.volume(g._fadeTo,e),g._fadeTo=null,this._emit("fade",e));
return this
},loop:function(){
var e=arguments,f,g;
if(0===e.length)return this._loop;
if(1===e.length)if("boolean"===typeof e[0])this._loop=f=e[0];
else return(e=this._soundById(parseInt(e[0],10)))?e._loop:!1;
else 2===e.length&&(f=e[0],g=parseInt(e[1],10));
g=this._getSoundIds(g);
for(var j=0;
j<
g.length;
j++)if(e=this._soundById(g[j]))if(e._loop=f,this._webAudio&&e._node&&e._node.bufferSource&&(e._node.bufferSource.loop=f))e._node.bufferSource.loopStart=e._start||0,e._node.bufferSource.loopEnd=e._stop;
return this
},rate:function(){
var e=this,g=arguments,j,m;
0===g.length?m=e._sounds[0]._id:1===g.length?0<=e._getSoundIds().indexOf(g[0])?m=parseInt(g[0],10):j=parseFloat(g[0]):2===g.length&&(j=parseFloat(g[0]),m=parseInt(g[1],10));
var n;
if("number"===typeof j){
if("loaded"!==e._state||e._playLock)return e._queue.push({
event:"rate",
action:function(){
e.rate.apply(e,g)
}
}),e;
"undefined"===typeof m&&(e._rate=j);
m=e._getSoundIds(m);
for(var s=0;
s<m.length;
s++)if(n=e._soundById(m[s])){
e.playing(m[s])&&(n._rateSeek=e.seek(m[s]),n._playStart=e._webAudio?f.ctx.currentTime:n._playStart);
n._rate=j;
e._webAudio&&n._node&&n._node.bufferSource?n._node.bufferSource.playbackRate.setValueAtTime(j,f.ctx.currentTime):n._node&&(n._node.playbackRate=j);
var t=e.seek(m[s]),t=1E3*((e._sprite[n._sprite][0]+e._sprite[n._sprite][1])/1E3-t)/Math.abs(n._rate);

if(e._endTimers[m[s]]||!n._paused)e._clearTimer(m[s]),e._endTimers[m[s]]=setTimeout(e._ended.bind(e,n),t);
e._emit("rate",n._id)
}
}else return(n=e._soundById(m))?n._rate:e._rate;
return e
},seek:function(){
var e=this,g=arguments,j,m;
0===g.length?m=e._sounds[0]._id:1===g.length?0<=e._getSoundIds().indexOf(g[0])?m=parseInt(g[0],10):e._sounds.length&&(m=e._sounds[0]._id,j=parseFloat(g[0])):2===g.length&&(j=parseFloat(g[0]),m=parseInt(g[1],10));
if("undefined"===typeof m)return e;
if("loaded"!==e._state||e._playLock)return e._queue.push({
event:"seek",
action:function(){
e.seek.apply(e,g)
}
}),e;
var n=e._soundById(m);
if(n)if("number"===typeof j&&0<=j){
var s=e.playing(m);
s&&e.pause(m,!0);
n._seek=j;
n._ended=!1;
e._clearTimer(m);
!e._webAudio&&n._node&&!isNaN(n._node.duration)&&(n._node.currentTime=j);
var t=function(){
e._emit("seek",m);
s&&e.play(m,!0)
};
if(s&&!e._webAudio){
var A=function(){
e._playLock?setTimeout(A,0):t()
};
setTimeout(A,0)
}else t()
}else return e._webAudio?(j=e.playing(m)?f.ctx.currentTime-n._playStart:0,n._seek+((n._rateSeek?n._rateSeek-n._seek:
0)+j*Math.abs(n._rate))):n._node.currentTime;
return e
},playing:function(e){
if("number"===typeof e)return(e=this._soundById(e))?!e._paused:!1;
for(e=0;
e<this._sounds.length;
e++)if(!this._sounds[e]._paused)return!0;
return!1
},duration:function(e){
var f=this._duration;
(e=this._soundById(e))&&(f=this._sprite[e._sprite][1]/1E3);
return f
},state:function(){
return this._state
},unload:function(){
for(var e=this._sounds,g=0;
g<e.length;
g++)e[g]._paused||this.stop(e[g]._id),this._webAudio||(this._clearSound(e[g]._node),
e[g]._node.removeEventListener("error",e[g]._errorFn,!1),e[g]._node.removeEventListener(f._canPlayEvent,e[g]._loadFn,!1),f._releaseHtml5Audio(e[g]._node)),delete e[g]._node,this._clearTimer(e[g]._id);
g=f._howls.indexOf(this);
0<=g&&f._howls.splice(g,1);
e=!0;
for(g=0;
g<f._howls.length;
g++)if(f._howls[g]._src===this._src||0<=this._src.indexOf(f._howls[g]._src)){
e=!1;
break
}m&&e&&delete m[this._src];
f.noAudio=!1;
this._state="unloaded";
this._sounds=[];
return null
},on:function(e,f,g,j){
e=this["_on"+e];
"function"===
typeof f&&e.push(j?{
id:g,fn:f,once:j
}:{
id:g,fn:f
});
return this
},off:function(e,f,g){
var j=this["_on"+e],m=0;
"number"===typeof f&&(g=f,f=null);
if(f||g)for(m=0;
m<j.length;
m++){
if(e=g===j[m].id,f===j[m].fn&&e||!f&&e){
j.splice(m,1);
break
}
}else if(e)this["_on"+e]=[];
else{
f=Object.keys(this);
for(m=0;
m<f.length;
m++)0===f[m].indexOf("_on")&&Array.isArray(this[f[m]])&&(this[f[m]]=[])
}return this
},once:function(e,f,g){
this.on(e,f,g,1);
return this
},_emit:function(e,f,g){
for(var j=this["_on"+e],m=j.length-1;
0<=
m;
m--)if(!j[m].id||j[m].id===f||"load"===e)setTimeout(function(e){
e.call(this,f,g)
}.bind(this,j[m].fn),0),j[m].once&&this.off(e,j[m].fn,j[m].id);
this._loadQueue(e);
return this
},_loadQueue:function(e){
if(0<this._queue.length){
var f=this._queue[0];
f.event===e&&(this._queue.shift(),this._loadQueue());
e||f.action()
}return this
},_ended:function(e){
var g=e._sprite;
if(!this._webAudio&&e._node&&!e._node.paused&&!e._node.ended&&e._node.currentTime<e._stop)return setTimeout(this._ended.bind(this,e),100),this;

g=!(!e._loop&&!this._sprite[g][2]);
this._emit("end",e._id);
!this._webAudio&&g&&this.stop(e._id,!0).play(e._id);
if(this._webAudio&&g){
this._emit("play",e._id);
e._seek=e._start||0;
e._rateSeek=0;
e._playStart=f.ctx.currentTime;
var j=1E3*(e._stop-e._start)/Math.abs(e._rate);
this._endTimers[e._id]=setTimeout(this._ended.bind(this,e),j)
}this._webAudio&&!g&&(e._paused=!0,e._ended=!0,e._seek=e._start||0,e._rateSeek=0,this._clearTimer(e._id),this._cleanBuffer(e._node),f._autoSuspend());
!this._webAudio&&!g&&
this.stop(e._id,!0);
return this
},_clearTimer:function(e){
if(this._endTimers[e]){
if("function"!==typeof this._endTimers[e])clearTimeout(this._endTimers[e]);
else{
var f=this._soundById(e);
f&&f._node&&f._node.removeEventListener("ended",this._endTimers[e],!1)
}delete this._endTimers[e]
}return this
},_soundById:function(e){
for(var f=0;
f<this._sounds.length;
f++)if(e===this._sounds[f]._id)return this._sounds[f];
return null
},_inactiveSound:function(){
this._drain();
for(var e=0;
e<this._sounds.length;
e++)if(this._sounds[e]._ended)return this._sounds[e].reset();

return new j(this)
},_drain:function(){
var e=this._pool,f=0,g=0;
if(!(this._sounds.length<e)){
for(g=0;
g<this._sounds.length;
g++)this._sounds[g]._ended&&f++;
for(g=this._sounds.length-1;
0<=g&&!(f<=e);
g--)this._sounds[g]._ended&&(this._webAudio&&this._sounds[g]._node&&this._sounds[g]._node.disconnect(0),this._sounds.splice(g,1),f--)
}
},_getSoundIds:function(e){
if("undefined"===typeof e){
e=[];
for(var f=0;
f<this._sounds.length;
f++)e.push(this._sounds[f]._id);
return e
}return[e]
},_refreshBuffer:function(e){
e._node.bufferSource=
f.ctx.createBufferSource();
e._node.bufferSource.buffer=m[this._src];
e._panner?e._node.bufferSource.connect(e._panner):e._node.bufferSource.connect(e._node);
if(e._node.bufferSource.loop=e._loop)e._node.bufferSource.loopStart=e._start||0,e._node.bufferSource.loopEnd=e._stop||0;
e._node.bufferSource.playbackRate.setValueAtTime(e._rate,f.ctx.currentTime);
return this
},_cleanBuffer:function(e){
var g=f._navigator&&0<=f._navigator.vendor.indexOf("Apple");
if(f._scratchBuffer&&e.bufferSource&&(e.bufferSource.onended=
null,e.bufferSource.disconnect(0),g))try{
e.bufferSource.buffer=f._scratchBuffer
}catch(j){

}e.bufferSource=null;
return this
},_clearSound:function(e){
/MSIE |Trident\//.test(f._navigator&&f._navigator.userAgent)||(e.src="data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")
}
};
var j=function(e){
this._parent=e;
this.init()
};
j.prototype={
init:function(){
var e=this._parent;
this._muted=e._muted;
this._loop=e._loop;
this._volume=e._volume;
this._rate=e._rate;
this._seek=0;
this._ended=
this._paused=!0;
this._sprite="__default";
this._id=++f._counter;
e._sounds.push(this);
this.create();
return this
},create:function(){
var e=this._parent,g=f._muted||this._muted||this._parent._muted?0:this._volume;
e._webAudio?(this._node="undefined"===typeof f.ctx.createGain?f.ctx.createGainNode():f.ctx.createGain(),this._node.gain.setValueAtTime(g,f.ctx.currentTime),this._node.paused=!0,this._node.connect(f.masterGain)):f.noAudio||(this._node=f._obtainHtml5Audio(),this._errorFn=this._errorListener.bind(this),
this._node.addEventListener("error",this._errorFn,!1),this._loadFn=this._loadListener.bind(this),this._node.addEventListener(f._canPlayEvent,this._loadFn,!1),this._node.src=e._src,this._node.preload=!0===e._preload?"auto":e._preload,this._node.volume=g*f.volume(),this._node.load());
return this
},reset:function(){
var e=this._parent;
this._muted=e._muted;
this._loop=e._loop;
this._volume=e._volume;
this._rate=e._rate;
this._rateSeek=this._seek=0;
this._ended=this._paused=!0;
this._sprite="__default";
this._id=
++f._counter;
return this
},_errorListener:function(){
this._parent._emit("loaderror",this._id,this._node.error?this._node.error.code:0);
this._node.removeEventListener("error",this._errorFn,!1)
},_loadListener:function(){
var e=this._parent;
e._duration=Math.ceil(10*this._node.duration)/10;
0===Object.keys(e._sprite).length&&(e._sprite={
__default:[0,1E3*e._duration]
});
"loaded"!==e._state&&(e._state="loaded",e._emit("load"),e._loadQueue());
this._node.removeEventListener(f._canPlayEvent,this._loadFn,!1)
}
};

var m={

},n=function(e,g){
var j=function(){
g._emit("loaderror",null,"Decoding audio data failed.")
},n=function(e){
e&&0<g._sounds.length?(m[g._src]=e,s(g,e)):j()
};
"undefined"!==typeof Promise&&1===f.ctx.decodeAudioData.length?f.ctx.decodeAudioData(e).then(n).catch(j):f.ctx.decodeAudioData(e,n,j)
},s=function(e,f){
f&&!e._duration&&(e._duration=f.duration);
0===Object.keys(e._sprite).length&&(e._sprite={
__default:[0,1E3*e._duration]
});
"loaded"!==e._state&&(e._state="loaded",e._emit("load"),e._loadQueue())
},
t=function(){
if(f.usingWebAudio){
try{
"undefined"!==typeof AudioContext?f.ctx=new AudioContext:"undefined"!==typeof webkitAudioContext?f.ctx=new webkitAudioContext:f.usingWebAudio=!1
}catch(e){
f.usingWebAudio=!1
}f.ctx||(f.usingWebAudio=!1);
var g=/iP(hone|od|ad)/.test(f._navigator&&f._navigator.platform),j=f._navigator&&f._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),j=j?parseInt(j[1],10):null;
g&&j&&9>j&&(g=/safari/.test(f._navigator&&f._navigator.userAgent.toLowerCase()),f._navigator&&!g&&(f.usingWebAudio=
!1));
f.usingWebAudio&&(f.masterGain="undefined"===typeof f.ctx.createGain?f.ctx.createGainNode():f.ctx.createGain(),f.masterGain.gain.setValueAtTime(f._muted?0:f._volume,f.ctx.currentTime),f.masterGain.connect(f.ctx.destination));
f._setup()
}
};
"function"===typeof define&&define.amd&&define([],function(){
return{
Howler:f,Howl:g
}
});
"undefined"!==typeof exports&&(exports.Howler=f,exports.Howl=g);
"undefined"!==typeof global?(global.HowlerGlobal=e,global.Howler=f,global.Howl=g,global.Sound=j):"undefined"!==
typeof window&&(window.HowlerGlobal=e,window.Howler=f,window.Howl=g,window.Sound=j)
})();

(function(){
HowlerGlobal.prototype._pos=[0,0,0];
HowlerGlobal.prototype._orientation=[0,0,-1,0,1,0];
HowlerGlobal.prototype.stereo=function(e){
if(!this.ctx||!this.ctx.listener)return this;
for(var f=this._howls.length-1;
0<=f;
f--)this._howls[f].stereo(e);
return this
};
HowlerGlobal.prototype.pos=function(e,f,g){
if(!this.ctx||!this.ctx.listener)return this;
f="number"!==typeof f?this._pos[1]:f;
g="number"!==typeof g?this._pos[2]:g;
if("number"===typeof e)this._pos=[e,f,g],"undefined"!==typeof this.ctx.listener.positionX?
(this.ctx.listener.positionX.setTargetAtTime(this._pos[0],Howler.ctx.currentTime,0.1),this.ctx.listener.positionY.setTargetAtTime(this._pos[1],Howler.ctx.currentTime,0.1),this.ctx.listener.positionZ.setTargetAtTime(this._pos[2],Howler.ctx.currentTime,0.1)):this.ctx.listener.setPosition(this._pos[0],this._pos[1],this._pos[2]);
else return this._pos;
return this
};
HowlerGlobal.prototype.orientation=function(e,f,g,j,l,r){
if(!this.ctx||!this.ctx.listener)return this;
var p=this._orientation;
f="number"!==
typeof f?p[1]:f;
g="number"!==typeof g?p[2]:g;
j="number"!==typeof j?p[3]:j;
l="number"!==typeof l?p[4]:l;
r="number"!==typeof r?p[5]:r;
if("number"===typeof e)this._orientation=[e,f,g,j,l,r],"undefined"!==typeof this.ctx.listener.forwardX?(this.ctx.listener.forwardX.setTargetAtTime(e,Howler.ctx.currentTime,0.1),this.ctx.listener.forwardY.setTargetAtTime(f,Howler.ctx.currentTime,0.1),this.ctx.listener.forwardZ.setTargetAtTime(g,Howler.ctx.currentTime,0.1),this.ctx.listener.upX.setTargetAtTime(j,Howler.ctx.currentTime,
0.1),this.ctx.listener.upY.setTargetAtTime(l,Howler.ctx.currentTime,0.1),this.ctx.listener.upZ.setTargetAtTime(r,Howler.ctx.currentTime,0.1)):this.ctx.listener.setOrientation(e,f,g,j,l,r);
else return p;
return this
};
var e=Howl.prototype.init;
Howl.prototype.init=function(f){
this._orientation=f.orientation||[1,0,0];
this._stereo=f.stereo||null;
this._pos=f.pos||null;
this._pannerAttr={
coneInnerAngle:"undefined"!==typeof f.coneInnerAngle?f.coneInnerAngle:360,coneOuterAngle:"undefined"!==typeof f.coneOuterAngle?
f.coneOuterAngle:360,coneOuterGain:"undefined"!==typeof f.coneOuterGain?f.coneOuterGain:0,distanceModel:"undefined"!==typeof f.distanceModel?f.distanceModel:"inverse",maxDistance:"undefined"!==typeof f.maxDistance?f.maxDistance:1E4,panningModel:"undefined"!==typeof f.panningModel?f.panningModel:"HRTF",refDistance:"undefined"!==typeof f.refDistance?f.refDistance:1,rolloffFactor:"undefined"!==typeof f.rolloffFactor?f.rolloffFactor:1
};
this._onstereo=f.onstereo?[{
fn:f.onstereo
}]:[];
this._onpos=f.onpos?
[{
fn:f.onpos
}]:[];
this._onorientation=f.onorientation?[{
fn:f.onorientation
}]:[];
return e.call(this,f)
};
Howl.prototype.stereo=function(e,f){
var g=this;
if(!g._webAudio)return g;
if("loaded"!==g._state)return g._queue.push({
event:"stereo",action:function(){
g.stereo(e,f)
}
}),g;
var t="undefined"===typeof Howler.ctx.createStereoPanner?"spatial":"stereo";
if("undefined"===typeof f)if("number"===typeof e)g._stereo=e,g._pos=[e,0,0];
else return g._stereo;
for(var l=g._getSoundIds(f),r=0;
r<l.length;
r++){
var p=g._soundById(l[r]);

if(p)if("number"===typeof e)p._stereo=e,p._pos=[e,0,0],p._node&&(p._pannerAttr.panningModel="equalpower",(!p._panner||!p._panner.pan)&&j(p,t),"spatial"===t?"undefined"!==typeof p._panner.positionX?(p._panner.positionX.setValueAtTime(e,Howler.ctx.currentTime),p._panner.positionY.setValueAtTime(0,Howler.ctx.currentTime),p._panner.positionZ.setValueAtTime(0,Howler.ctx.currentTime)):p._panner.setPosition(e,0,0):p._panner.pan.setValueAtTime(e,Howler.ctx.currentTime)),g._emit("stereo",p._id);
else return p._stereo
}return g
};

Howl.prototype.pos=function(e,f,g,t){
var l=this;
if(!l._webAudio)return l;
if("loaded"!==l._state)return l._queue.push({
event:"pos",action:function(){
l.pos(e,f,g,t)
}
}),l;
f="number"!==typeof f?0:f;
g="number"!==typeof g?-0.5:g;
if("undefined"===typeof t)if("number"===typeof e)l._pos=[e,f,g];
else return l._pos;
for(var r=l._getSoundIds(t),p=0;
p<r.length;
p++){
var u=l._soundById(r[p]);
if(u)if("number"===typeof e)u._pos=[e,f,g],u._node&&((!u._panner||u._panner.pan)&&j(u,"spatial"),"undefined"!==typeof u._panner.positionX?
(u._panner.positionX.setValueAtTime(e,Howler.ctx.currentTime),u._panner.positionY.setValueAtTime(f,Howler.ctx.currentTime),u._panner.positionZ.setValueAtTime(g,Howler.ctx.currentTime)):u._panner.setPosition(e,f,g)),l._emit("pos",u._id);
else return u._pos
}return l
};
Howl.prototype.orientation=function(e,f,g,t){
var l=this;
if(!l._webAudio)return l;
if("loaded"!==l._state)return l._queue.push({
event:"orientation",action:function(){
l.orientation(e,f,g,t)
}
}),l;
f="number"!==typeof f?l._orientation[1]:f;
g=
"number"!==typeof g?l._orientation[2]:g;
if("undefined"===typeof t)if("number"===typeof e)l._orientation=[e,f,g];
else return l._orientation;
for(var r=l._getSoundIds(t),p=0;
p<r.length;
p++){
var u=l._soundById(r[p]);
if(u)if("number"===typeof e)u._orientation=[e,f,g],u._node&&(u._panner||(u._pos||(u._pos=l._pos||[0,0,-0.5]),j(u,"spatial")),"undefined"!==typeof u._panner.orientationX?(u._panner.orientationX.setValueAtTime(e,Howler.ctx.currentTime),u._panner.orientationY.setValueAtTime(f,Howler.ctx.currentTime),
u._panner.orientationZ.setValueAtTime(g,Howler.ctx.currentTime)):u._panner.setOrientation(e,f,g)),l._emit("orientation",u._id);
else return u._orientation
}return l
};
Howl.prototype.pannerAttr=function(){
var e=arguments,f,g;
if(!this._webAudio)return this;
if(0===e.length)return this._pannerAttr;
if(1===e.length)if("object"===typeof e[0])f=e[0],"undefined"===typeof g&&(f.pannerAttr||(f.pannerAttr={
coneInnerAngle:f.coneInnerAngle,coneOuterAngle:f.coneOuterAngle,coneOuterGain:f.coneOuterGain,distanceModel:f.distanceModel,
maxDistance:f.maxDistance,refDistance:f.refDistance,rolloffFactor:f.rolloffFactor,panningModel:f.panningModel
}),this._pannerAttr={
coneInnerAngle:"undefined"!==typeof f.pannerAttr.coneInnerAngle?f.pannerAttr.coneInnerAngle:this._coneInnerAngle,coneOuterAngle:"undefined"!==typeof f.pannerAttr.coneOuterAngle?f.pannerAttr.coneOuterAngle:this._coneOuterAngle,coneOuterGain:"undefined"!==typeof f.pannerAttr.coneOuterGain?f.pannerAttr.coneOuterGain:this._coneOuterGain,distanceModel:"undefined"!==typeof f.pannerAttr.distanceModel?
f.pannerAttr.distanceModel:this._distanceModel,maxDistance:"undefined"!==typeof f.pannerAttr.maxDistance?f.pannerAttr.maxDistance:this._maxDistance,refDistance:"undefined"!==typeof f.pannerAttr.refDistance?f.pannerAttr.refDistance:this._refDistance,rolloffFactor:"undefined"!==typeof f.pannerAttr.rolloffFactor?f.pannerAttr.rolloffFactor:this._rolloffFactor,panningModel:"undefined"!==typeof f.pannerAttr.panningModel?f.pannerAttr.panningModel:this._panningModel
});
else return(e=this._soundById(parseInt(e[0],
10)))?e._pannerAttr:this._pannerAttr;
else 2===e.length&&(f=e[0],g=parseInt(e[1],10));
g=this._getSoundIds(g);
for(var t=0;
t<g.length;
t++)if(e=this._soundById(g[t])){
var l=e._pannerAttr,l={
coneInnerAngle:"undefined"!==typeof f.coneInnerAngle?f.coneInnerAngle:l.coneInnerAngle,coneOuterAngle:"undefined"!==typeof f.coneOuterAngle?f.coneOuterAngle:l.coneOuterAngle,coneOuterGain:"undefined"!==typeof f.coneOuterGain?f.coneOuterGain:l.coneOuterGain,distanceModel:"undefined"!==typeof f.distanceModel?f.distanceModel:
l.distanceModel,maxDistance:"undefined"!==typeof f.maxDistance?f.maxDistance:l.maxDistance,refDistance:"undefined"!==typeof f.refDistance?f.refDistance:l.refDistance,rolloffFactor:"undefined"!==typeof f.rolloffFactor?f.rolloffFactor:l.rolloffFactor,panningModel:"undefined"!==typeof f.panningModel?f.panningModel:l.panningModel
},r=e._panner;
r?(r.coneInnerAngle=l.coneInnerAngle,r.coneOuterAngle=l.coneOuterAngle,r.coneOuterGain=l.coneOuterGain,r.distanceModel=l.distanceModel,r.maxDistance=l.maxDistance,
r.refDistance=l.refDistance,r.rolloffFactor=l.rolloffFactor,r.panningModel=l.panningModel):(e._pos||(e._pos=this._pos||[0,0,-0.5]),j(e,"spatial"))
}return this
};
var f=Sound.prototype.init;
Sound.prototype.init=function(){
var e=this._parent;
this._orientation=e._orientation;
this._stereo=e._stereo;
this._pos=e._pos;
this._pannerAttr=e._pannerAttr;
f.call(this);
this._stereo?e.stereo(this._stereo):this._pos&&e.pos(this._pos[0],this._pos[1],this._pos[2],this._id)
};
var g=Sound.prototype.reset;
Sound.prototype.reset=
function(){
var e=this._parent;
this._orientation=e._orientation;
this._stereo=e._stereo;
this._pos=e._pos;
this._pannerAttr=e._pannerAttr;
this._stereo?e.stereo(this._stereo):this._pos?e.pos(this._pos[0],this._pos[1],this._pos[2],this._id):this._panner&&(this._panner.disconnect(0),this._panner=void 0,e._refreshBuffer(this));
return g.call(this)
};
var j=function(e,f){
"spatial"===(f||"spatial")?(e._panner=Howler.ctx.createPanner(),e._panner.coneInnerAngle=e._pannerAttr.coneInnerAngle,e._panner.coneOuterAngle=
e._pannerAttr.coneOuterAngle,e._panner.coneOuterGain=e._pannerAttr.coneOuterGain,e._panner.distanceModel=e._pannerAttr.distanceModel,e._panner.maxDistance=e._pannerAttr.maxDistance,e._panner.refDistance=e._pannerAttr.refDistance,e._panner.rolloffFactor=e._pannerAttr.rolloffFactor,e._panner.panningModel=e._pannerAttr.panningModel,"undefined"!==typeof e._panner.positionX?(e._panner.positionX.setValueAtTime(e._pos[0],Howler.ctx.currentTime),e._panner.positionY.setValueAtTime(e._pos[1],Howler.ctx.currentTime),
e._panner.positionZ.setValueAtTime(e._pos[2],Howler.ctx.currentTime)):e._panner.setPosition(e._pos[0],e._pos[1],e._pos[2]),"undefined"!==typeof e._panner.orientationX?(e._panner.orientationX.setValueAtTime(e._orientation[0],Howler.ctx.currentTime),e._panner.orientationY.setValueAtTime(e._orientation[1],Howler.ctx.currentTime),e._panner.orientationZ.setValueAtTime(e._orientation[2],Howler.ctx.currentTime)):e._panner.setOrientation(e._orientation[0],e._orientation[1],e._orientation[2])):(e._panner=
Howler.ctx.createStereoPanner(),e._panner.pan.setValueAtTime(e._stereo,Howler.ctx.currentTime));
e._panner.connect(e._node);
e._paused||e._parent.pause(e._id,!0).play(e._id,!0)
}
})();

(function(e){
Number.prototype.map=function(e,f,g,j){
return g+(j-g)*((this-e)/(f-e))
};
Number.prototype.limit=function(e,f){
return Math.min(f,Math.max(e,this))
};
Number.prototype.round=function(e){
e=Math.pow(10,e||0);
return Math.round(this*e)/e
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
Array.prototype.erase=function(e){
for(var f=this.length;
f--;
)this[f]===e&&this.splice(f,1);
return this
};
Array.prototype.random=function(){
return this[Math.floor(Math.random()*this.length)]
};
Function.prototype.bind=Function.prototype.bind||function(e){
if("function"!==typeof this)throw new TypeError("Function.prototype.bind - what is trying to be bound is not callable");
var f=Array.prototype.slice.call(arguments,1),g=this,j=function(){

},m=function(){
return g.apply(this instanceof j&&e?
this:e,f.concat(Array.prototype.slice.call(arguments)))
};
j.prototype=this.prototype;
m.prototype=new j;
return m
};
e.ig={
game:null,debug:null,version:"1.23",global:e,modules:{

},resources:[],ready:!1,baked:!1,nocache:"",ua:{

},prefix:e.ImpactPrefix||"",lib:"lib/",_current:null,_loadQueue:[],_waitForOnload:0,$:function(e){
return"#"==e.charAt(0)?document.getElementById(e.substr(1)):document.getElementsByTagName(e)
},$new:function(e){
return document.createElement(e)
},copy:function(e){
if(!e||"object"!=typeof e||
e instanceof HTMLElement||e instanceof ig.Class)return e;
if(e instanceof Array)for(var f=[],g=0,j=e.length;
g<j;
g++)f[g]=ig.copy(e[g]);
else for(g in f={

},e)f[g]=ig.copy(e[g]);
return f
},merge:function(e,f){
for(var g in f){
var j=f[g];
if("object"!=typeof j||j instanceof HTMLElement||j instanceof ig.Class||null===j)e[g]=j;
else{
if(!e[g]||"object"!=typeof e[g])e[g]=j instanceof Array?[]:{

};
ig.merge(e[g],j)
}
}return e
},ksort:function(e){
if(!e||"object"!=typeof e)return[];
var f=[],g=[],j;
for(j in e)f.push(j);

f.sort();
for(j=0;
j<f.length;
j++)g.push(e[f[j]]);
return g
},setVendorAttribute:function(e,f,g){
var j=f.charAt(0).toUpperCase()+f.substr(1);
e[f]="undefined"!==typeof e.imageSmoothingEnabled?e["ms"+j]=e["moz"+j]=e["o"+j]=g:e["ms"+j]=e["moz"+j]=e["webkit"+j]=e["o"+j]=g
},getVendorAttribute:function(e,f){
var g=f.charAt(0).toUpperCase()+f.substr(1);
return"undefined"!==typeof e.imageSmoothingEnabled?e[f]||e["ms"+g]||e["moz"+g]||e["o"+g]:e[f]||e["ms"+g]||e["moz"+g]||e["webkit"+g]||e["o"+g]
},normalizeVendorAttribute:function(e,
f){
var g=ig.getVendorAttribute(e,f);
!e[f]&&g&&(e[f]=g)
},getImagePixels:function(e,f,g,j,m){
var n=ig.$new("canvas");
n.width=e.width;
n.height=e.height;
var s=n.getContext("2d");
ig.System.SCALE.CRISP(n,s);
var x=ig.getVendorAttribute(s,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(s,"getImageDataHD");
var A=e.width/x,F=e.height/x;
n.width=Math.ceil(A);
n.height=Math.ceil(F);
s.drawImage(e,0,0,A,F);
return 1===x?s.getImageData(f,g,j,m):s.getImageDataHD(f,g,j,m)
},module:function(e){
if(ig._current)throw"Module '"+
ig._current.name+"' defines nothing";
if(ig.modules[e]&&ig.modules[e].body)throw"Module '"+e+"' is already defined";
ig._current={
name:e,requires:[],loaded:!1,body:null
};
ig.modules[e]=ig._current;
ig._loadQueue.push(ig._current);
return ig
},requires:function(){
ig._current.requires=Array.prototype.slice.call(arguments);
return ig
},defines:function(e){
ig._current.body=e;
ig._current=null;
ig._initDOMReady()
},addResource:function(e){
ig.resources.push(e)
},setNocache:function(e){
ig.nocache=e?"?"+Date.now():""
},
log:function(){

},assert:function(){

},show:function(){

},mark:function(){

},_loadScript:function(e,f){
ig.modules[e]={
name:e,requires:[],loaded:!1,body:null
};
ig._waitForOnload++;
var g=ig.prefix+ig.lib+e.replace(/\./g,"/")+".js"+ig.nocache,j=ig.$new("script");
j.type="text/javascript";
j.src=g;
j.onload=function(){
ig._waitForOnload--;
ig._execModules()
};
j.onerror=function(){
throw"Failed to load module "+e+" at "+g+" required from "+f;

};
ig.$("head")[0].appendChild(j)
},_execModules:function(){
for(var e=!1,f=
0;
f<ig._loadQueue.length;
f++){
for(var g=ig._loadQueue[f],j=!0,m=0;
m<g.requires.length;
m++){
var n=g.requires[m];
ig.modules[n]?ig.modules[n].loaded||(j=!1):(j=!1,ig._loadScript(n,g.name))
}j&&g.body&&(ig._loadQueue.splice(f,1),g.loaded=!0,g.body(),e=!0,f--)
}if(e)ig._execModules();
else if(!ig.baked&&0==ig._waitForOnload&&0!=ig._loadQueue.length){
e=[];
for(f=0;
f<ig._loadQueue.length;
f++){
j=[];
n=ig._loadQueue[f].requires;
for(m=0;
m<n.length;
m++)g=ig.modules[n[m]],(!g||!g.loaded)&&j.push(n[m]);
e.push(ig._loadQueue[f].name+
" (requires: "+j.join(", ")+")")
}throw"Unresolved (or circular?) dependencies. Most likely there's a name/path mismatch for one of the listed modules or a previous syntax error prevents a module from loading:\n"+e.join("\n");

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
e.devicePixelRatio||1;
ig.ua.viewport={
width:e.innerWidth,height:e.innerHeight
};
ig.ua.screen={
width:e.screen.availWidth*ig.ua.pixelRatio,height:e.screen.availHeight*ig.ua.pixelRatio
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
e||e.navigator.msMaxTouchPoints;
ig.ua.mobile=ig.ua.iOS||ig.ua.android||ig.ua.iOS6||ig.ua.winPhone||ig.ua.Kindle||/mobile/i.test(navigator.userAgent)
},_initDOMReady:function(){
ig.modules["dom.ready"]?ig._execModules():(ig._boot(),ig.modules["dom.ready"]={
requires:[],loaded:!1,body:null
},ig._waitForOnload++,"complete"===document.readyState?ig._DOMReady():(document.addEventListener("DOMContentLoaded",ig._DOMReady,!1),e.addEventListener("load",ig._DOMReady,!1)))
}
};
ig.normalizeVendorAttribute(e,"requestAnimationFrame");

if(e.requestAnimationFrame){
var f=1,g={

};
e.ig.setAnimation=function(j,l){
var m=f++;
g[m]=!0;
var n=function(){
g[m]&&(e.requestAnimationFrame(n,l),j())
};
e.requestAnimationFrame(n,l);
return m
};
e.ig.clearAnimation=function(e){
delete g[e]
}
}else e.ig.setAnimation=function(f){
return e.setInterval(f,1E3/60)
},e.ig.clearAnimation=function(f){
e.clearInterval(f)
};
var j=!1,m=/xyz/.test(function(){
xyz
})?/\bparent\b/:/.*/,n=0;
e.ig.Class=function(){

};
var s=function(e){
var f=this.prototype,g={

},j;
for(j in e)"function"==
typeof e[j]&&"function"==typeof f[j]&&m.test(e[j])?(g[j]=f[j],f[j]=function(e,f){
return function(){
var j=this.parent;
this.parent=g[e];
var l=f.apply(this,arguments);
this.parent=j;
return l
}
}(j,e[j])):f[j]=e[j]
};
e.ig.Class.extend=function(f){
function g(){
if(!j){
if(this.staticInstantiate){
var e=this.staticInstantiate.apply(this,arguments);
if(e)return e
}for(var f in this)"object"==typeof this[f]&&(this[f]=ig.copy(this[f]));
this.init&&this.init.apply(this,arguments)
}return this
}var r=this.prototype;
j=!0;

var p=new this;
j=!1;
for(var u in f)p[u]="function"==typeof f[u]&&"function"==typeof r[u]&&m.test(f[u])?function(e,f){
return function(){
var g=this.parent;
this.parent=r[e];
var j=f.apply(this,arguments);
this.parent=g;
return j
}
}(u,f[u]):f[u];
g.prototype=p;
g.prototype.constructor=g;
g.extend=e.ig.Class.extend;
g.inject=s;
g.classId=p.classId=++n;
return g
};
e.ImpactMixin&&ig.merge(ig,e.ImpactMixin)
})(window);
ig.baked=!0;

ig.module("impact.image").defines(function(){
ig.Image=ig.Class.extend({
data:null,width:0,height:0,loaded:!1,failed:!1,loadCallback:null,path:"",staticInstantiate:function(e){
return ig.Image.cache[e]||null
},init:function(e){
this.path=e;
this.load()
},load:function(e){
this.loaded?e&&e(this.path,!0):(!this.loaded&&ig.ready?(this.loadCallback=e||null,this.data=new Image,this.data.onload=this.onload.bind(this),this.data.onerror=this.onerror.bind(this),this.data.src=ig.prefix+this.path+ig.nocache):ig.addResource(this),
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
},resize:function(e){
var f=ig.getImagePixels(this.data,0,0,this.width,
this.height),g=this.width*e,j=this.height*e,m=ig.$new("canvas");
m.width=g;
m.height=j;
for(var n=m.getContext("2d"),s=n.getImageData(0,0,g,j),t=0;
t<j;
t++)for(var l=0;
l<g;
l++){
var r=4*(Math.floor(t/e)*this.width+Math.floor(l/e)),p=4*(t*g+l);
s.data[p]=f.data[r];
s.data[p+1]=f.data[r+1];
s.data[p+2]=f.data[r+2];
s.data[p+3]=f.data[r+3]
}n.putImageData(s,0,0);
this.data=m
},draw:function(e,f,g,j,m,n){
if(this.loaded){
var s=ig.system.scale;
m=(m?m:this.width)*s;
n=(n?n:this.height)*s;
ig.system.context.drawImage(this.data,
g?g*s:0,j?j*s:0,m,n,ig.system.getDrawPos(e),ig.system.getDrawPos(f),m,n);
ig.Image.drawCount++
}
},drawTile:function(e,f,g,j,m,n,s){
m=m?m:j;
if(this.loaded&&!(j>this.width||m>this.height)){
var t=ig.system.scale,l=Math.floor(j*t),r=Math.floor(m*t),p=n?-1:1,u=s?-1:1;
if(n||s)ig.system.context.save(),ig.system.context.scale(p,u);
ig.system.context.drawImage(this.data,Math.floor(g*j)%this.width*t,Math.floor(g*j/this.width)*m*t,l,r,ig.system.getDrawPos(e)*p-(n?l:0),ig.system.getDrawPos(f)*u-(s?r:0),l,r);
(n||
s)&&ig.system.context.restore();
ig.Image.drawCount++
}
}
});
ig.Image.drawCount=0;
ig.Image.cache={

};
ig.Image.reloadCache=function(){
for(var e in ig.Image.cache)ig.Image.cache[e].reload()
}
});
ig.baked=!0;

ig.module("impact.font").requires("impact.image").defines(function(){
ig.Font=ig.Image.extend({
widthMap:[],indices:[],firstChar:32,alpha:1,letterSpacing:1,lineSpacing:0,onload:function(e){
this._loadMetrics(this.data);
this.parent(e)
},widthForString:function(e){
if(-1!==e.indexOf("\n")){
e=e.split("\n");
for(var f=0,g=0;
g<e.length;
g++)f=Math.max(f,this._widthForLine(e[g]));
return f
}return this._widthForLine(e)
},_widthForLine:function(e){
for(var f=0,g=0;
g<e.length;
g++)f+=this.widthMap[e.charCodeAt(g)-this.firstChar]+
this.letterSpacing;
return f
},heightForString:function(e){
return e.split("\n").length*(this.height+this.lineSpacing)
},draw:function(e,f,g,j){
"string"!=typeof e&&(e=e.toString());
if(-1!==e.indexOf("\n")){
e=e.split("\n");
for(var m=this.height+this.lineSpacing,n=0;
n<e.length;
n++)this.draw(e[n],f,g+n*m,j)
}else{
if(j==ig.Font.ALIGN.RIGHT||j==ig.Font.ALIGN.CENTER)n=this._widthForLine(e),f-=j==ig.Font.ALIGN.CENTER?n/2:n;
1!==this.alpha&&(ig.system.context.globalAlpha=this.alpha);
for(n=0;
n<e.length;
n++)j=e.charCodeAt(n),
f+=this._drawChar(j-this.firstChar,f,g);
1!==this.alpha&&(ig.system.context.globalAlpha=1);
ig.Image.drawCount+=e.length
}
},_drawChar:function(e,f,g){
if(!this.loaded||0>e||e>=this.indices.length)return 0;
var j=ig.system.scale,m=this.widthMap[e]*j,n=(this.height-2)*j;
ig.system.context.drawImage(this.data,this.indices[e]*j,0,m,n,ig.system.getDrawPos(f),ig.system.getDrawPos(g),m,n);
return this.widthMap[e]+this.letterSpacing
},_loadMetrics:function(e){
this.height=e.height-1;
this.widthMap=[];
this.indices=
[];
for(var f=ig.getImagePixels(e,0,e.height-1,e.width,1),g=0,j=0,m=0;
m<e.width;
m++){
var n=4*m+3;
127<f.data[n]?j++:128>f.data[n]&&j&&(this.widthMap.push(j),this.indices.push(m-j),g++,j=0)
}this.widthMap.push(j);
this.indices.push(m-j)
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
for(var e=new Audio,f=0;
f<ig.Sound.use.length;
f++){
var g=ig.Sound.use[f];
if(e.canPlayType(g.mime)){
this.format=g;
break
}
}this.format||(ig.Sound.enabled=!1);
ig.Sound.enabled&&ig.Sound.useWebAudio&&(this.audioContext=new AudioContext,this.boundWebAudioUnlock=this.unlockWebAudio.bind(this),ig.system.canvas.addEventListener("touchstart",
this.boundWebAudioUnlock,!1),ig.system.canvas.addEventListener("mousedown",this.boundWebAudioUnlock,!1))
}
},unlockWebAudio:function(){
ig.system.canvas.removeEventListener("touchstart",this.boundWebAudioUnlock,!1);
ig.system.canvas.removeEventListener("mousedown",this.boundWebAudioUnlock,!1);
var e=this.audioContext.createBuffer(1,1,22050),f=this.audioContext.createBufferSource();
f.buffer=e;
f.connect(this.audioContext.destination);
f.start(0)
},load:function(e,f,g){
return f&&ig.Sound.useWebAudio?this.loadWebAudio(e,
f,g):this.loadHTML5Audio(e,f,g)
},loadWebAudio:function(e,f,g){
f=ig.prefix+e.replace(/[^\.]+$/,this.format.ext)+ig.nocache;
if(this.clips[e])return this.clips[e];
var j=new ig.Sound.WebAudioSource;
this.clips[e]=j;
var m=new XMLHttpRequest;
m.open("GET",f,!0);
m.responseType="arraybuffer";
var n=this;
m.onload=function(f){
n.audioContext.decodeAudioData(m.response,function(m){
j.buffer=m;
g&&g(e,!0,f)
},function(f){
g&&g(e,!1,f)
})
};
m.onerror=function(f){
g&&g(e,!1,f)
};
m.send();
return j
},loadHTML5Audio:function(e,
f,g){
var j=ig.prefix+e.replace(/[^\.]+$/,this.format.ext)+ig.nocache;
if(this.clips[e]){
if(this.clips[e]instanceof ig.Sound.WebAudioSource)return this.clips[e];
if(f&&this.clips[e].length<ig.Sound.channels)for(f=this.clips[e].length;
f<ig.Sound.channels;
f++){
var m=new Audio(j);
m.load();
this.clips[e].push(m)
}return this.clips[e][0]
}var n=new Audio(j);
g&&(ig.ua.mobile?setTimeout(function(){
g(e,!0,null)
},0):(n.addEventListener("canplaythrough",function t(f){
n.removeEventListener("canplaythrough",t,!1);

g(e,!0,f)
},!1),n.addEventListener("error",function(f){
g(e,!1,f)
},!1)));
n.preload="auto";
n.load();
this.clips[e]=[n];
if(f)for(f=1;
f<ig.Sound.channels;
f++)m=new Audio(j),m.load(),this.clips[e].push(m);
return n
},get:function(e){
if((e=this.clips[e])&&e instanceof ig.Sound.WebAudioSource)return e;
for(var f=0,g;
g=e[f++];
)if(g.paused||g.ended)return g.ended&&(g.currentTime=0),g;
e[0].pause();
e[0].currentTime=0;
return e[0]
}
});
ig.Music=ig.Class.extend({
tracks:[],namedTracks:{

},currentTrack:null,currentIndex:0,
random:!1,_volume:1,_loop:!1,_fadeInterval:0,_fadeTimer:null,_endedCallbackBound:null,init:function(){
this._endedCallbackBound=this._endedCallback.bind(this);
Object.defineProperty(this,"volume",{
get:this.getVolume.bind(this),set:this.setVolume.bind(this)
});
Object.defineProperty(this,"loop",{
get:this.getLooping.bind(this),set:this.setLooping.bind(this)
})
},add:function(e,f){
if(ig.Sound.enabled){
var g=e instanceof ig.Sound?e.path:e,j=ig.soundManager.load(g,!1);
if(j instanceof ig.Sound.WebAudioSource)throw ig.system.stopRunLoop(),
"Sound '"+g+"' loaded as Multichannel but used for Music. Set the multiChannel param to false when loading, e.g.: new ig.Sound(path, false)";
j.loop=this._loop;
j.volume=this._volume;
j.addEventListener("ended",this._endedCallbackBound,!1);
this.tracks.push(j);
f&&(this.namedTracks[f]=j);
this.currentTrack||(this.currentTrack=j)
}
},next:function(){
this.tracks.length&&(this.stop(),this.currentIndex=this.random?Math.floor(Math.random()*this.tracks.length):(this.currentIndex+1)%this.tracks.length,this.currentTrack=
this.tracks[this.currentIndex],this.play())
},pause:function(){
this.currentTrack&&this.currentTrack.pause()
},stop:function(){
this.currentTrack&&(this.currentTrack.pause(),this.currentTrack.currentTime=0)
},play:function(e){
if(e&&this.namedTracks[e])e=this.namedTracks[e],e!=this.currentTrack&&(this.stop(),this.currentTrack=e);
else if(!this.currentTrack)return;
this.currentTrack.play()
},getLooping:function(){
return this._loop
},setLooping:function(e){
this._loop=e;
for(var f in this.tracks)this.tracks[f].loop=
e
},getVolume:function(){
return this._volume
},setVolume:function(e){
this._volume=e.limit(0,1);
for(var f in this.tracks)this.tracks[f].volume=this._volume
},fadeOut:function(e){
this.currentTrack&&(clearInterval(this._fadeInterval),this._fadeTimer=new ig.Timer(e),this._fadeInterval=setInterval(this._fadeStep.bind(this),50))
},_fadeStep:function(){
var e=this._fadeTimer.delta().map(-this._fadeTimer.target,0,1,0).limit(0,1)*this._volume;
0.01>=e?(this.stop(),this.currentTrack.volume=this._volume,clearInterval(this._fadeInterval)):
this.currentTrack.volume=e
},_endedCallback:function(){
this._loop?this.play():this.next()
}
});
ig.Sound=ig.Class.extend({
path:"",volume:1,currentClip:null,multiChannel:!0,_loop:!1,init:function(e,f){
this.path=e;
this.multiChannel=!1!==f;
Object.defineProperty(this,"loop",{
get:this.getLooping.bind(this),set:this.setLooping.bind(this)
});
this.load()
},getLooping:function(){
return this._loop
},setLooping:function(e){
this._loop=e;
this.currentClip&&(this.currentClip.loop=e)
},load:function(e){
ig.Sound.enabled?
ig.ready?ig.soundManager.load(this.path,this.multiChannel,e):ig.addResource(this):e&&e(this.path,!0)
},play:function(){
ig.Sound.enabled&&(this.currentClip=ig.soundManager.get(this.path),this.currentClip.loop=this._loop,this.currentClip.volume=ig.soundManager.volume*this.volume,this.currentClip.play())
},stop:function(){
this.currentClip&&(this.currentClip.pause(),this.currentClip.currentTime=0)
}
});
ig.Sound.WebAudioSource=ig.Class.extend({
sources:[],gain:null,buffer:null,_loop:!1,init:function(){
this.gain=
ig.soundManager.audioContext.createGain();
this.gain.connect(ig.soundManager.audioContext.destination);
Object.defineProperty(this,"loop",{
get:this.getLooping.bind(this),set:this.setLooping.bind(this)
});
Object.defineProperty(this,"volume",{
get:this.getVolume.bind(this),set:this.setVolume.bind(this)
})
},play:function(){
if(this.buffer){
var e=ig.soundManager.audioContext.createBufferSource();
e.buffer=this.buffer;
e.connect(this.gain);
e.loop=this._loop;
var f=this;
this.sources.push(e);
e.onended=function(){
f.sources.erase(e)
};

e.start(0)
}
},pause:function(){
for(var e=0;
e<this.sources.length;
e++)try{
this.sources[e].stop()
}catch(f){

}
},getLooping:function(){
return this._loop
},setLooping:function(e){
this._loop=e;
for(var f=0;
f<this.sources.length;
f++)this.sources[f].loop=e
},getVolume:function(){
return this.gain.gain.value
},setVolume:function(e){
this.gain.gain.value=e
}
});
ig.Sound.FORMAT={
MP3:{
ext:"mp3",mime:"audio/mpeg"
},M4A:{
ext:"m4a",mime:"audio/mp4;
 codecs=mp4a.40.2"
},OGG:{
ext:"ogg",mime:"audio/ogg;
 codecs=vorbis"
},WEBM:{
ext:"webm",
mime:"audio/webm;
 codecs=vorbis"
},CAF:{
ext:"caf",mime:"audio/x-caf"
}
};
ig.Sound.use=[ig.Sound.FORMAT.OGG,ig.Sound.FORMAT.MP3];
ig.Sound.channels=4;
ig.Sound.enabled=!0;
ig.normalizeVendorAttribute(window,"AudioContext");
ig.Sound.useWebAudio=!!window.AudioContext
});
ig.baked=!0;

ig.module("impact.loader").requires("impact.image","impact.font","impact.sound").defines(function(){
ig.Loader=ig.Class.extend({
resources:[],gameClass:null,status:0,done:!1,_unloaded:[],_drawStatus:0,_intervalId:0,_loadCallbackBound:null,init:function(e,f){
this.gameClass=e;
this.resources=f;
this._loadCallbackBound=this._loadCallback.bind(this);
for(var g=0;
g<this.resources.length;
g++)this._unloaded.push(this.resources[g].path)
},load:function(){
ig.system.clear("#000");
if(this.resources.length){
for(var e=
0;
e<this.resources.length;
e++)this.loadResource(this.resources[e]);
this._intervalId=setInterval(this.draw.bind(this),16)
}else this.end()
},loadResource:function(e){
e.load(this._loadCallbackBound)
},end:function(){
this.done||(this.done=!0,clearInterval(this._intervalId))
},draw:function(){

},_loadCallback:function(e,f){
if(f)this._unloaded.erase(e);
else throw"Failed to load resource: "+e;
this.status=1-this._unloaded.length/this.resources.length;
0==this._unloaded.length&&setTimeout(this.end.bind(this),250)
}
})
});

ig.baked=!0;

ig.module("impact.timer").defines(function(){
ig.Timer=ig.Class.extend({
target:0,base:0,last:0,pausedAt:0,init:function(e){
this.last=this.base=ig.Timer.time;
this.target=e||0
},set:function(e){
this.target=e||0;
this.base=ig.Timer.time;
this.pausedAt=0
},reset:function(){
this.base=ig.Timer.time;
this.pausedAt=0
},tick:function(){
var e=ig.Timer.time-this.last;
this.last=ig.Timer.time;
return this.pausedAt?0:e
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
var e=Date.now();
ig.Timer.time+=Math.min((e-ig.Timer._last)/1E3,ig.Timer.maxStep)*ig.Timer.timeScale;
ig.Timer._last=e
}
});
ig.baked=!0;

ig.module("impact.system").requires("impact.timer","impact.image").defines(function(){
ig.System=ig.Class.extend({
fps:30,width:320,height:240,realWidth:320,realHeight:240,scale:1,tick:0,animationId:0,newGameClass:null,running:!1,delegate:null,clock:null,canvas:null,context:null,init:function(e,f,g,j,m){
this.fps=f;
this.clock=new ig.Timer;
this.canvas=ig.$(e);
this.resize(g,j,m);
this.context=this.canvas.getContext("2d");
this.getDrawPos=ig.System.drawMode;
1!=this.scale&&(ig.System.scaleMode=ig.System.SCALE.CRISP);

ig.System.scaleMode(this.canvas,this.context)
},resize:function(e,f,g){
this.width=e;
this.height=f;
this.scale=g||this.scale;
this.realWidth=this.width*this.scale;
this.realHeight=this.height*this.scale;
this.canvas.width=this.realWidth;
this.canvas.height=this.realHeight
},setGame:function(e){
this.running?this.newGameClass=e:this.setGameNow(e)
},setGameNow:function(e){
ig.game=new e;
ig.system.setDelegate(ig.game)
},setDelegate:function(e){
if("function"==typeof e.run)this.delegate=e,this.startRunLoop();
else throw"System.setDelegate: No run() function in object";


},stopRunLoop:function(){
ig.clearAnimation(this.animationId);
this.running=!1
},startRunLoop:function(){
this.stopRunLoop();
this.animationId=ig.setAnimation(this.run.bind(this),this.canvas);
this.running=!0
},clear:function(e){
this.context.fillStyle=e;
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
AUTHENTIC:function(e){
return Math.round(e)*this.scale
},SMOOTH:function(e){
return Math.round(e*this.scale)
},SUBPIXEL:function(e){
return e*this.scale
}
};
ig.System.drawMode=ig.System.DRAW.SMOOTH;
ig.System.SCALE={
CRISP:function(e,f){
ig.setVendorAttribute(f,"imageSmoothingEnabled",!1);
e.style.imageRendering="-moz-crisp-edges";
e.style.imageRendering="-o-crisp-edges";
e.style.imageRendering="-webkit-optimize-contrast";
e.style.imageRendering="crisp-edges";
e.style.msInterpolationMode="nearest-neighbor"
},
SMOOTH:function(e,f){
ig.setVendorAttribute(f,"imageSmoothingEnabled",!0);
e.style.imageRendering="";
e.style.msInterpolationMode=""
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
var e=this.mousewheel.bind(this);
ig.system.canvas.addEventListener("mousewheel",e,!1);
ig.system.canvas.addEventListener("DOMMouseScroll",e,!1);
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
},mousewheel:function(e){
var f=this.bindings[0<(e.wheelDelta?e.wheelDelta:-1*e.detail)?ig.KEY.MWHEEL_UP:ig.KEY.MWHEEL_DOWN];
f&&(this.actions[f]=!0,this.presses[f]=!0,this.delayedKeyup[f]=!0,e.stopPropagation(),e.preventDefault())
},mousemove:function(e){
var f=
parseInt(ig.system.canvas.offsetWidth)||ig.system.realWidth;
ig.ua.mobile&&(f=ig.system.realWidth);
var f=ig.system.scale*(f/ig.system.realWidth),g={
left:0,top:0
};
ig.system.canvas.getBoundingClientRect&&(g=ig.system.canvas.getBoundingClientRect());
e=e.touches?e.touches[0]:e;
this.mouse.x=(e.clientX-g.left)/f;
this.mouse.y=(e.clientY-g.top)/f
},contextmenu:function(e){
this.bindings[ig.KEY.MOUSE2]&&(e.stopPropagation(),e.preventDefault())
},keydown:function(e){
var f=e.target.tagName;
if(!("INPUT"==f||"TEXTAREA"==
f))if(f="keydown"==e.type?e.keyCode:2==e.button?ig.KEY.MOUSE2:ig.KEY.MOUSE1,("touchstart"==e.type||"mousedown"==e.type)&&this.mousemove(e),f=this.bindings[f])this.actions[f]=!0,this.locks[f]||(this.presses[f]=!0,this.locks[f]=!0),e.stopPropagation(),e.preventDefault()
},keyup:function(e){
var f=e.target.tagName;
if(!("INPUT"==f||"TEXTAREA"==f))if(f=this.bindings["keyup"==e.type?e.keyCode:2==e.button?ig.KEY.MOUSE2:ig.KEY.MOUSE1])this.delayedKeyup[f]=!0,e.stopPropagation(),e.preventDefault()
},devicemotion:function(e){
this.accel=
e.accelerationIncludingGravity
},bind:function(e,f){
0>e?this.initMouse():0<e&&this.initKeyboard();
this.bindings[e]=f
},bindTouch:function(e,f){
var g=ig.$(e),j=this;
g.addEventListener("touchstart",function(e){
j.touchStart(e,f)
},!1);
g.addEventListener("touchend",function(e){
j.touchEnd(e,f)
},!1);
g.addEventListener("MSPointerDown",function(e){
j.touchStart(e,f)
},!1);
g.addEventListener("MSPointerUp",function(e){
j.touchEnd(e,f)
},!1)
},unbind:function(e){
this.delayedKeyup[this.bindings[e]]=!0;
this.bindings[e]=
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
},state:function(e){
return this.actions[e]
},pressed:function(e){
return this.presses[e]
},released:function(e){
return!!this.delayedKeyup[e]
},clearPressed:function(){
for(var e in this.delayedKeyup)this.actions[e]=!1,this.locks[e]=!1;
this.delayedKeyup={

};
this.presses={

}
},touchStart:function(e,f){
this.actions[f]=!0;
this.presses[f]=!0;
e.stopPropagation();
e.preventDefault();
return!1
},touchEnd:function(e,
f){
this.delayedKeyup[f]=!0;
e.stopPropagation();
e.preventDefault();
return!1
}
})
});
ig.baked=!0;
ig.module("impact.impact").requires("dom.ready","impact.loader","impact.system","impact.input","impact.sound").defines(function(){
ig.main=function(e,f,g,j,m,n,s){
ig.system=new ig.System(e,g,j,m,n||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
(new (s||ig.Loader)(f,ig.resources)).load()
}
});
ig.baked=!0;

ig.module("impact.animation").requires("impact.timer","impact.image").defines(function(){
ig.AnimationSheet=ig.Class.extend({
width:8,height:8,image:null,init:function(e,f,g){
this.width=f;
this.height=g;
this.image=new ig.Image(e)
}
});
ig.Animation=ig.Class.extend({
sheet:null,timer:null,sequence:[],flip:{
x:!1,y:!1
},pivot:{
x:0,y:0
},frame:0,tile:0,loopCount:0,alpha:1,angle:0,init:function(e,f,g,j){
this.sheet=e;
this.pivot={
x:e.width/2,y:e.height/2
};
this.timer=new ig.Timer;
this.frameTime=f;
this.sequence=g;

this.stop=!!j;
this.tile=this.sequence[0]
},rewind:function(){
this.timer.set();
this.frame=this.loopCount=0;
this.tile=this.sequence[0];
return this
},gotoFrame:function(e){
this.timer.set(this.frameTime*-e-1E-4);
this.update()
},gotoRandomFrame:function(){
this.gotoFrame(Math.floor(Math.random()*this.sequence.length))
},update:function(){
var e=Math.floor(this.timer.delta()/this.frameTime);
this.loopCount=Math.floor(e/this.sequence.length);
this.frame=this.stop&&0<this.loopCount?this.sequence.length-1:e%this.sequence.length;

this.tile=this.sequence[this.frame]
},draw:function(e,f){
var g=Math.max(this.sheet.width,this.sheet.height);
e>ig.system.width||f>ig.system.height||(0>e+g||0>f+g)||(1!=this.alpha&&(ig.system.context.globalAlpha=this.alpha),0==this.angle?this.sheet.image.drawTile(e,f,this.tile,this.sheet.width,this.sheet.height,this.flip.x,this.flip.y):(ig.system.context.save(),ig.system.context.translate(ig.system.getDrawPos(e+this.pivot.x),ig.system.getDrawPos(f+this.pivot.y)),ig.system.context.rotate(this.angle),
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
},init:function(e,
f,g){
this.id=++ig.Entity._lastId;
this.pos.x=this.last.x=e;
this.pos.y=this.last.y=f;
ig.merge(this,g)
},reset:function(e,f,g){
var j=this.constructor.prototype;
this.pos.x=e;
this.pos.y=f;
this.last.x=e;
this.last.y=f;
this.vel.x=j.vel.x;
this.vel.y=j.vel.y;
this.accel.x=j.accel.x;
this.accel.y=j.accel.y;
this.health=j.health;
this._killed=j._killed;
this.standing=j.standing;
this.type=j.type;
this.checkAgainst=j.checkAgainst;
this.collides=j.collides;
ig.merge(this,g)
},addAnim:function(e,f,g,j){
if(!this.animSheet)throw"No animSheet to add the animation "+
e+" to.";
f=new ig.Animation(this.animSheet,f,g,j);
this.anims[e]=f;
this.currentAnim||(this.currentAnim=f);
return f
},update:function(){
this.last.x=this.pos.x;
this.last.y=this.pos.y;
this.vel.y+=ig.game.gravity*ig.system.tick*this.gravityFactor;
this.vel.x=this.getNewVelocity(this.vel.x,this.accel.x,this.friction.x,this.maxVel.x);
this.vel.y=this.getNewVelocity(this.vel.y,this.accel.y,this.friction.y,this.maxVel.y);
var e=ig.game.collisionMap.trace(this.pos.x,this.pos.y,this.vel.x*ig.system.tick,this.vel.y*
ig.system.tick,this.size.x,this.size.y);
this.handleMovementTrace(e);
this.currentAnim&&this.currentAnim.update()
},getNewVelocity:function(e,f,g,j){
return f?(e+f*ig.system.tick).limit(-j,j):g?(f=g*ig.system.tick,0<e-f?e-f:0>e+f?e+f:0):e.limit(-j,j)
},handleMovementTrace:function(e){
this.standing=!1;
e.collision.y&&(0<this.bounciness&&Math.abs(this.vel.y)>this.minBounceVelocity?this.vel.y*=-this.bounciness:(0<this.vel.y&&(this.standing=!0),this.vel.y=0));
e.collision.x&&(this.vel.x=0<this.bounciness&&Math.abs(this.vel.x)>
this.minBounceVelocity?this.vel.x*-this.bounciness:0);
if(e.collision.slope){
var f=e.collision.slope;
if(0<this.bounciness){
var g=this.vel.x*f.nx+this.vel.y*f.ny;
this.vel.x=(this.vel.x-2*f.nx*g)*this.bounciness;
this.vel.y=(this.vel.y-2*f.ny*g)*this.bounciness
}else g=(this.vel.x*f.x+this.vel.y*f.y)/(f.x*f.x+f.y*f.y),this.vel.x=f.x*g,this.vel.y=f.y*g,f=Math.atan2(f.x,f.y),f>this.slopeStanding.min&&f<this.slopeStanding.max&&(this.standing=!0)
}this.pos=e.pos
},draw:function(){
this.currentAnim&&this.currentAnim.draw(this.pos.x-
this.offset.x-ig.game._rscreen.x,this.pos.y-this.offset.y-ig.game._rscreen.y)
},kill:function(){
ig.game.removeEntity(this)
},receiveDamage:function(e){
this.health-=e;
0>=this.health&&this.kill()
},touches:function(e){
return!(this.pos.x>=e.pos.x+e.size.x||this.pos.x+this.size.x<=e.pos.x||this.pos.y>=e.pos.y+e.size.y||this.pos.y+this.size.y<=e.pos.y)
},distanceTo:function(e){
var f=this.pos.x+this.size.x/2-(e.pos.x+e.size.x/2);
e=this.pos.y+this.size.y/2-(e.pos.y+e.size.y/2);
return Math.sqrt(f*f+e*e)
},angleTo:function(e){
return Math.atan2(e.pos.y+
e.size.y/2-(this.pos.y+this.size.y/2),e.pos.x+e.size.x/2-(this.pos.x+this.size.x/2))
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
ig.Entity.checkPair=function(e,f){
e.checkAgainst&f.type&&e.check(f);
f.checkAgainst&e.type&&f.check(e);
e.collides&&f.collides&&e.collides+f.collides>ig.Entity.COLLIDES.ACTIVE&&ig.Entity.solveCollision(e,f)
};
ig.Entity.solveCollision=
function(e,f){
var g=null;
if(e.collides==ig.Entity.COLLIDES.LITE||f.collides==ig.Entity.COLLIDES.FIXED)g=e;
else if(f.collides==ig.Entity.COLLIDES.LITE||e.collides==ig.Entity.COLLIDES.FIXED)g=f;
e.last.x+e.size.x>f.last.x&&e.last.x<f.last.x+f.size.x?(e.last.y<f.last.y?ig.Entity.seperateOnYAxis(e,f,g):ig.Entity.seperateOnYAxis(f,e,g),e.collideWith(f,"y"),f.collideWith(e,"y")):e.last.y+e.size.y>f.last.y&&e.last.y<f.last.y+f.size.y&&(e.last.x<f.last.x?ig.Entity.seperateOnXAxis(e,f,g):ig.Entity.seperateOnXAxis(f,
e,g),e.collideWith(f,"x"),f.collideWith(e,"x"))
};
ig.Entity.seperateOnXAxis=function(e,f,g){
var j=e.pos.x+e.size.x-f.pos.x;
g?(g.vel.x=-g.vel.x*g.bounciness+(e===g?f:e).vel.x,f=ig.game.collisionMap.trace(g.pos.x,g.pos.y,g==e?-j:j,0,g.size.x,g.size.y),g.pos.x=f.pos.x):(g=(e.vel.x-f.vel.x)/2,e.vel.x=-g,f.vel.x=g,g=ig.game.collisionMap.trace(e.pos.x,e.pos.y,-j/2,0,e.size.x,e.size.y),e.pos.x=Math.floor(g.pos.x),e=ig.game.collisionMap.trace(f.pos.x,f.pos.y,j/2,0,f.size.x,f.size.y),f.pos.x=Math.ceil(e.pos.x))
};

ig.Entity.seperateOnYAxis=function(e,f,g){
var j=e.pos.y+e.size.y-f.pos.y;
if(g){
f=e===g?f:e;
g.vel.y=-g.vel.y*g.bounciness+f.vel.y;
var m=0;
g==e&&Math.abs(g.vel.y-f.vel.y)<g.minBounceVelocity&&(g.standing=!0,m=f.vel.x*ig.system.tick);
e=ig.game.collisionMap.trace(g.pos.x,g.pos.y,m,g==e?-j:j,g.size.x,g.size.y);
g.pos.y=e.pos.y;
g.pos.x=e.pos.x
}else ig.game.gravity&&(f.standing||0<e.vel.y)?(g=ig.game.collisionMap.trace(e.pos.x,e.pos.y,0,-(e.pos.y+e.size.y-f.pos.y),e.size.x,e.size.y),e.pos.y=g.pos.y,0<e.bounciness&&
e.vel.y>e.minBounceVelocity?e.vel.y*=-e.bounciness:(e.standing=!0,e.vel.y=0)):(g=(e.vel.y-f.vel.y)/2,e.vel.y=-g,f.vel.y=g,m=f.vel.x*ig.system.tick,g=ig.game.collisionMap.trace(e.pos.x,e.pos.y,m,-j/2,e.size.x,e.size.y),e.pos.y=g.pos.y,e=ig.game.collisionMap.trace(f.pos.x,f.pos.y,0,j/2,f.size.x,f.size.y),f.pos.y=e.pos.y)
}
});
ig.baked=!0;

ig.module("impact.map").defines(function(){
ig.Map=ig.Class.extend({
tilesize:8,width:1,height:1,data:[[]],name:null,init:function(e,f){
this.tilesize=e;
this.data=f;
this.height=f.length;
this.width=f[0].length;
this.pxWidth=this.width*this.tilesize;
this.pxHeight=this.height*this.tilesize
},getTile:function(e,f){
var g=Math.floor(e/this.tilesize),j=Math.floor(f/this.tilesize);
return 0<=g&&g<this.width&&0<=j&&j<this.height?this.data[j][g]:0
},setTile:function(e,f,g){
e=Math.floor(e/this.tilesize);
f=Math.floor(f/
this.tilesize);
0<=e&&e<this.width&&0<=f&&f<this.height&&(this.data[f][e]=g)
}
})
});
ig.baked=!0;

ig.module("impact.collision-map").requires("impact.map").defines(function(){
ig.CollisionMap=ig.Map.extend({
lastSlope:1,tiledef:null,init:function(e,f,m){
this.parent(e,f);
this.tiledef=m||ig.CollisionMap.defaultTileDef;
for(var n in this.tiledef)n|0>this.lastSlope&&(this.lastSlope=n|0)
},trace:function(e,f,m,n,s,t){
var l={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:e,y:f
},tile:{
x:0,y:0
}
},r=Math.ceil(Math.max(Math.abs(m),Math.abs(n))/this.tilesize);
if(1<r)for(var p=m/r,u=n/r,v=0;
v<r&&(p||u)&&!(this._traceStep(l,
e,f,p,u,s,t,m,n,v),e=l.pos.x,f=l.pos.y,l.collision.x&&(m=p=0),l.collision.y&&(n=u=0),l.collision.slope);
v++);
else this._traceStep(l,e,f,m,n,s,t,m,n,0);
return l
},_traceStep:function(e,f,m,n,s,t,l,r,p,u){
e.pos.x+=n;
e.pos.y+=s;
var v=0;
if(n){
var y=0<n?t:0,x=0>n?this.tilesize:0,v=Math.max(Math.floor(m/this.tilesize),0),A=Math.min(Math.ceil((m+l)/this.tilesize),this.height);
n=Math.floor((e.pos.x+y)/this.tilesize);
var F=Math.floor((f+y)/this.tilesize);
if(0<u||n==F||0>F||F>=this.width)F=-1;
if(0<=n&&n<this.width)for(var I=
v;
I<A&&!(-1!=F&&(v=this.data[I][F],1<v&&v<=this.lastSlope&&this._checkTileDef(e,v,f,m,r,p,t,l,F,I)));
I++)if(v=this.data[I][n],1==v||v>this.lastSlope||1<v&&this._checkTileDef(e,v,f,m,r,p,t,l,n,I)){
if(1<v&&v<=this.lastSlope&&e.collision.slope)break;
e.collision.x=!0;
e.tile.x=v;
f=e.pos.x=n*this.tilesize-y+x;
r=0;
break
}
}if(s){
y=0<s?l:0;
s=0>s?this.tilesize:0;
v=Math.max(Math.floor(e.pos.x/this.tilesize),0);
x=Math.min(Math.ceil((e.pos.x+t)/this.tilesize),this.width);
I=Math.floor((e.pos.y+y)/this.tilesize);

A=Math.floor((m+y)/this.tilesize);
if(0<u||I==A||0>A||A>=this.height)A=-1;
if(0<=I&&I<this.height)for(n=v;
n<x&&!(-1!=A&&(v=this.data[A][n],1<v&&v<=this.lastSlope&&this._checkTileDef(e,v,f,m,r,p,t,l,n,A)));
n++)if(v=this.data[I][n],1==v||v>this.lastSlope||1<v&&this._checkTileDef(e,v,f,m,r,p,t,l,n,I)){
if(1<v&&v<=this.lastSlope&&e.collision.slope)break;
e.collision.y=!0;
e.tile.y=v;
e.pos.y=I*this.tilesize-y+s;
break
}
}
},_checkTileDef:function(e,f,m,n,s,t,l,r,p,u){
var v=this.tiledef[f];
if(!v)return!1;
f=(v[2]-
v[0])*this.tilesize;
var y=(v[3]-v[1])*this.tilesize,x=v[4];
l=m+s+(0>y?l:0)-(p+v[0])*this.tilesize;
r=n+t+(0<f?r:0)-(u+v[1])*this.tilesize;
if(0<f*r-y*l){
if(0>s*-y+t*f)return x;
p=Math.sqrt(f*f+y*y);
u=y/p;
p=-f/p;
var A=l*u+r*p,v=u*A,A=p*A;
if(v*v+A*A>=s*s+t*t)return x||0.5>f*(r-t)-y*(l-s);
e.pos.x=m+s-v;
e.pos.y=n+t-A;
e.collision.slope={
x:f,y:y,nx:u,ny:p
};
return!0
}return!1
}
});
var e=1/3,f=2/3;
ig.CollisionMap.defaultTileDef={
5:[0,1,1,f,!0],6:[0,f,1,e,!0],7:[0,e,1,0,!0],3:[0,1,1,0.5,!0],4:[0,0.5,1,0,!0],2:[0,
1,1,0,!0],10:[0.5,1,1,0,!0],21:[0,1,0.5,0,!0],32:[f,1,1,0,!0],43:[e,1,f,0,!0],54:[0,1,e,0,!0],27:[0,0,1,e,!0],28:[0,e,1,f,!0],29:[0,f,1,1,!0],25:[0,0,1,0.5,!0],26:[0,0.5,1,1,!0],24:[0,0,1,1,!0],11:[0,0,0.5,1,!0],22:[0.5,0,1,1,!0],33:[0,0,e,1,!0],44:[e,0,f,1,!0],55:[f,0,1,1,!0],16:[1,e,0,0,!0],17:[1,f,0,e,!0],18:[1,1,0,f,!0],14:[1,0.5,0,0,!0],15:[1,1,0,0.5,!0],13:[1,1,0,0,!0],8:[0.5,1,0,0,!0],19:[1,1,0.5,0,!0],30:[e,1,0,0,!0],41:[f,1,e,0,!0],52:[1,1,f,0,!0],38:[1,f,0,1,!0],39:[1,e,0,f,!0],40:[1,0,
0,e,!0],36:[1,0.5,0,1,!0],37:[1,0,0,0.5,!0],35:[1,0,0,1,!0],9:[1,0,0.5,1,!0],20:[0.5,0,0,1,!0],31:[1,0,f,1,!0],42:[f,0,e,1,!0],53:[e,0,0,1,!0],12:[0,0,1,0,!1],23:[1,1,0,1,!1],34:[1,0,1,1,!1],45:[0,1,0,0,!1]
};
ig.CollisionMap.staticNoCollision={
trace:function(e,f,m,n){
return{
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:e+m,y:f+n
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

},init:function(e,f,g){
this.parent(e,f);
this.setTileset(g)
},setTileset:function(e){
this.tilesetName=e instanceof ig.Image?e.path:e;
this.tiles=new ig.Image(this.tilesetName);
this.preRenderedChunks=null
},setScreenPos:function(e,
f){
this.scroll.x=e/this.distance;
this.scroll.y=f/this.distance
},preRenderMapToChunks:function(){
var e=this.width*this.tilesize*ig.system.scale,f=this.height*this.tilesize*ig.system.scale;
this.chunkSize=Math.min(Math.max(e,f),this.chunkSize);
var g=Math.ceil(e/this.chunkSize),j=Math.ceil(f/this.chunkSize);
this.preRenderedChunks=[];
for(var m=0;
m<j;
m++){
this.preRenderedChunks[m]=[];
for(var n=0;
n<g;
n++)this.preRenderedChunks[m][n]=this.preRenderChunk(n,m,n==g-1?e-n*this.chunkSize:this.chunkSize,m==j-1?
f-m*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(e,f,g,j){
var m=g/this.tilesize/ig.system.scale+1,n=j/this.tilesize/ig.system.scale+1,s=e*this.chunkSize/ig.system.scale%this.tilesize,t=f*this.chunkSize/ig.system.scale%this.tilesize;
e=Math.floor(e*this.chunkSize/this.tilesize/ig.system.scale);
f=Math.floor(f*this.chunkSize/this.tilesize/ig.system.scale);
var l=ig.$new("canvas");
l.width=g;
l.height=j;
l.retinaResolutionEnabled=!1;
j=l.getContext("2d");
ig.System.scaleMode(l,j);
g=ig.system.context;

ig.system.context=j;
for(j=0;
j<m;
j++)for(var r=0;
r<n;
r++)if(j+e<this.width&&r+f<this.height){
var p=this.data[r+f][j+e];
p&&this.tiles.drawTile(j*this.tilesize-s,r*this.tilesize-t,p-1,this.tilesize)
}ig.system.context=g;
return l
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var e=ig.system.getDrawPos(this.scroll.x),f=ig.system.getDrawPos(this.scroll.y);
if(this.repeat)var g=
this.width*this.tilesize*ig.system.scale,e=(e%g+g)%g,g=this.height*this.tilesize*ig.system.scale,f=(f%g+g)%g;
var g=Math.max(Math.floor(e/this.chunkSize),0),j=Math.max(Math.floor(f/this.chunkSize),0),m=Math.ceil((e+ig.system.realWidth)/this.chunkSize),n=Math.ceil((f+ig.system.realHeight)/this.chunkSize),s=this.preRenderedChunks[0].length,t=this.preRenderedChunks.length;
this.repeat||(m=Math.min(m,s),n=Math.min(n,t));
for(var l=0;
j<n;
j++){
for(var r=0,p=g;
p<m;
p++){
var u=this.preRenderedChunks[j%t][p%s],
v=-e+p*this.chunkSize-r,y=-f+j*this.chunkSize-l;
ig.system.context.drawImage(u,v,y);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle="#f0f",ig.system.context.strokeRect(v,y,this.chunkSize,this.chunkSize));
this.repeat&&u.width<this.chunkSize&&v+u.width<ig.system.realWidth&&(r+=this.chunkSize-u.width,m++)
}this.repeat&&u.height<this.chunkSize&&y+u.height<ig.system.realHeight&&(l+=this.chunkSize-u.height,n++)
}
},drawTiled:function(){
for(var e=0,f=null,g=(this.scroll.x/this.tilesize).toInt(),
j=(this.scroll.y/this.tilesize).toInt(),m=this.scroll.x%this.tilesize,n=this.scroll.y%this.tilesize,s=-m-this.tilesize,m=ig.system.width+this.tilesize-m,t=ig.system.height+this.tilesize-n,l=-1,n=-n-this.tilesize;
n<t;
l++,n+=this.tilesize){
var r=l+j;
if(r>=this.height||0>r){
if(!this.repeat)continue;
r=(r%this.height+this.height)%this.height
}for(var p=-1,u=s;
u<m;
p++,u+=this.tilesize){
e=p+g;
if(e>=this.width||0>e){
if(!this.repeat)continue;
e=(e%this.width+this.width)%this.width
}if(e=this.data[r][e])(f=this.anims[e-
1])?f.draw(u,n):this.tiles.drawTile(u,n,e-1,this.tilesize)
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
},loadLevel:function(e){
this.entities=[];
this.namedEntities={

};
for(var f=0;
f<e.entities.length;
f++){
var g=e.entities[f];
this.spawnEntity(g.type,g.x,g.y,g.settings)
}this.sortEntities();
this.collisionMap=ig.CollisionMap.staticNoCollision;
this.backgroundMaps=[];
for(f=0;
f<e.layer.length;
f++)if(g=e.layer[f],"collision"==g.name)this.collisionMap=new ig.CollisionMap(g.tilesize,g.data);
else{
var j=new ig.BackgroundMap(g.tilesize,g.data,g.tilesetName);
j.anims=this.backgroundAnims[g.tilesetName]||
{

};
j.repeat=g.repeat;
j.distance=g.distance;
j.foreground=!!g.foreground;
j.preRender=!!g.preRender;
j.name=g.name;
this.backgroundMaps.push(j)
}for(f=0;
f<this.entities.length;
f++)this.entities[f].ready()
},loadLevelDeferred:function(e){
this._levelToLoad=e
},getMapByName:function(e){
if("collision"==e)return this.collisionMap;
for(var f=0;
f<this.backgroundMaps.length;
f++)if(this.backgroundMaps[f].name==e)return this.backgroundMaps[f];
return null
},getEntityByName:function(e){
return this.namedEntities[e]
},getEntitiesByType:function(e){
e=
"string"===typeof e?ig.global[e]:e;
for(var f=[],g=0;
g<this.entities.length;
g++){
var j=this.entities[g];
j instanceof e&&!j._killed&&f.push(j)
}return f
},spawnEntity:function(e,f,g,j){
var m="string"===typeof e?ig.global[e]:e;
if(!m)throw"Can't spawn entity of type "+e;
e=new m(f,g,j||{

});
this.entities.push(e);
e.name&&(this.namedEntities[e.name]=e);
return e
},sortEntities:function(){
this.entities.sort(this.sortBy)
},sortEntitiesDeferred:function(){
this._doSortEntities=!0
},removeEntity:function(e){
e.name&&
delete this.namedEntities[e.name];
e._killed=!0;
e.type=ig.Entity.TYPE.NONE;
e.checkAgainst=ig.Entity.TYPE.NONE;
e.collides=ig.Entity.COLLIDES.NEVER;
this._deferredKill.push(e)
},run:function(){
this.update();
this.draw()
},update:function(){
this._levelToLoad&&(this.loadLevel(this._levelToLoad),this._levelToLoad=null);
this.updateEntities();
this.checkEntities();
for(var e=0;
e<this._deferredKill.length;
e++)this._deferredKill[e].erase(),this.entities.erase(this._deferredKill[e]);
this._deferredKill=[];
if(this._doSortEntities||
this.autoSort)this.sortEntities(),this._doSortEntities=!1;
for(var f in this.backgroundAnims){
var e=this.backgroundAnims[f],g;
for(g in e)e[g].update()
}
},updateEntities:function(){
for(var e=0;
e<this.entities.length;
e++){
var f=this.entities[e];
f._killed||f.update()
}
},draw:function(){
this.clearColor&&ig.system.clear(this.clearColor);
this._rscreen.x=ig.system.getDrawPos(this.screen.x)/ig.system.scale;
this._rscreen.y=ig.system.getDrawPos(this.screen.y)/ig.system.scale;
var e;
for(e=0;
e<this.backgroundMaps.length;
e++){
var f=
this.backgroundMaps[e];
if(f.foreground)break;
f.setScreenPos(this.screen.x,this.screen.y);
f.draw()
}this.drawEntities();
for(e;
e<this.backgroundMaps.length;
e++)f=this.backgroundMaps[e],f.setScreenPos(this.screen.x,this.screen.y),f.draw()
},drawEntities:function(){
for(var e=0;
e<this.entities.length;
e++)this.entities[e].draw()
},checkEntities:function(){
for(var e={

},f=0;
f<this.entities.length;
f++){
var g=this.entities[f];
if(!(g.type==ig.Entity.TYPE.NONE&&g.checkAgainst==ig.Entity.TYPE.NONE&&g.collides==ig.Entity.COLLIDES.NEVER))for(var j=
{

},m=Math.floor(g.pos.y/this.cellSize),n=Math.floor((g.pos.x+g.size.x)/this.cellSize)+1,s=Math.floor((g.pos.y+g.size.y)/this.cellSize)+1,t=Math.floor(g.pos.x/this.cellSize);
t<n;
t++)for(var l=m;
l<s;
l++)if(e[t])if(e[t][l]){
for(var r=e[t][l],p=0;
p<r.length;
p++)g.touches(r[p])&&!j[r[p].id]&&(j[r[p].id]=!0,ig.Entity.checkPair(g,r[p]));
r.push(g)
}else e[t][l]=[g];
else e[t]={

},e[t][l]=[g]
}
}
});
ig.Game.SORT={
Z_INDEX:function(e,f){
return e.zIndex-f.zIndex
},POS_X:function(e,f){
return e.pos.x+e.size.x-(f.pos.x+
f.size.x)
},POS_Y:function(e,f){
return e.pos.y+e.size.y-(f.pos.y+f.size.y)
}
}
});
ig.baked=!0;

ig.module("plugins.patches.webkit-image-smoothing-patch").defines(function(){
ig.System&&(ig.System.SCALE={
CRISP:function(e,f){
f.imageSmoothingEnabled=f.msImageSmoothingEnabled=f.mozImageSmoothingEnabled=f.oImageSmoothingEnabled=!1;
e.style.imageRendering="-moz-crisp-edges";
e.style.imageRendering="-o-crisp-edges";
e.style.imageRendering="-webkit-optimize-contrast";
e.style.imageRendering="crisp-edges";
e.style.msInterpolationMode="nearest-neighbor"
},SMOOTH:function(e,f){
f.imageSmoothingEnabled=f.msImageSmoothingEnabled=
f.mozImageSmoothingEnabled=f.oImageSmoothingEnabled=!0;
e.style.imageRendering="";
e.style.msInterpolationMode=""
}
},ig.System.scaleMode=ig.System.SCALE.SMOOTH)
});
ig.baked=!0;

ig.module("plugins.patches.windowfocus-onMouseDown-patch").defines(function(){
var e=!1;
try{
e=window.self!==window.top,!1===e&&(e=0<window.frames.length)
}catch(f){
e=!0
}ig.Input.inject({
keydown:function(f){
var j=f.target.tagName;
if(!("INPUT"==j||"TEXTAREA"==j))if(j="keydown"==f.type?f.keyCode:2==f.button?ig.KEY.MOUSE2:ig.KEY.MOUSE1,e&&0>j&&window.focus(),("touchstart"==f.type||"mousedown"==f.type)&&this.mousemove(f),j=this.bindings[j])this.actions[j]=!0,this.locks[j]||(this.presses[j]=!0,this.locks[j]=
!0),f.stopPropagation(),f.preventDefault()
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
},addEvent:function(e,f,g,j){
if(this.JQUERYAVAILABLE)e.on(f,g);
else e.addEventListener(f,g,j)
},create:function(e){
return this.JQUERYAVAILABLE?$("<"+e+">"):ig.$new(e)
},getElementByClass:function(e){
return this.JQUERYAVAILABLE?$("."+e):document.getElementsByClassName(e)
},
getElementById:function(e){
return this.JQUERYAVAILABLE?0<$(e).length?$(e):null:ig.$(e)
},appendChild:function(e,f){
this.JQUERYAVAILABLE?e.append(f):e.appendChild(f)
},appendToBody:function(e){
this.JQUERYAVAILABLE?$("body").append(e):document.body.appendChild(e)
},resize:function(e,f,g){
if(this.JQUERYAVAILABLE)e.width(f.toFixed(2)),e.height(g.toFixed(2));
else{
var j=e.style.visibility;
f="width:"+f.toFixed(2)+"px;
 height:"+g.toFixed(2)+"px;
";
this.attr(e,"style",f);
e.style.visibility=j
}
},resizeOffsetLeft:function(e,
f,g,j){
if(this.JQUERYAVAILABLE)e.width(f.toFixed(2)),e.height(g.toFixed(2)),e.css("left",j);
else{
var m=e.style.visibility;
f="width:"+f.toFixed(2)+"px;
 height:"+g.toFixed(2)+"px;
 left: "+j.toFixed(2)+"px;
";
this.attr(e,"style",f);
e.style.visibility=m
}
},resizeOffset:function(e,f,g,j,m){
if(this.JQUERYAVAILABLE)e.width(f.toFixed(2)),e.height(g.toFixed(2)),e.css("left",j),e.css("top",m);
else{
var n=e.style.visibility;
f="width:"+f.toFixed(2)+"px;
 height:"+g.toFixed(2)+"px;
 left: "+j.toFixed(2)+"px;
 top: "+
m.toFixed(2)+"px;
";
this.attr(e,"style",f);
e.style.visibility=n
}
},css:function(e,f){
if(this.JQUERYAVAILABLE)e.css(f);
else{
var g="",j;
for(j in f)g+=j+":"+f[j]+";
";
this.attr(e,"style",g)
}
},getOffsets:function(e){
return this.JQUERYAVAILABLE?(e=e.offset(),{
left:e.left,top:e.top
}):{
left:e.offsetLeft,top:e.offsetTop
}
},attr:function(e,f,g){
if("undefined"===typeof g)return this.JQUERYAVAILABLE?e.attr(f):e.getAttribute(f);
this.JQUERYAVAILABLE?e.attr(f,g):e.setAttribute(f,g)
},show:function(e){
e&&"undefined"!==
typeof e&&(this.JQUERYAVAILABLE?(e.show(),e.css("visibility","visible")):e&&(e.style?e.style.visibility="visible":e[0]&&(e[0].style.visibility="visible")))
},hide:function(e){
e&&"undefined"!==typeof e&&(this.JQUERYAVAILABLE?(e.hide(),e.css("visibility","hidden")):e&&(e.style?e.style.visibility="hidden":e[0]&&(e[0].style.visibility="hidden")))
},getQueryVariable:function(e){
for(var f=window.location.search.substring(1).split("&"),g=0;
g<f.length;
g++){
var j=f[g].split("=");
if(decodeURIComponent(j[0])==
e)return decodeURIComponent(j[1])
}
},forcedDeviceDetection:function(){
var e=this.getQueryVariable("device");
if(e)switch(e){
case "mobile":console.log("serving mobile version ...");
ig.ua.mobile=!0;
break;
case "desktop":console.log("serving desktop version ...");
ig.ua.mobile=!1;
break;
default:console.log("serving universal version ...")
}else console.log("serving universal version ...")
},forcedDeviceRotation:function(){
var e=this.getQueryVariable("force-rotate");
if(e)switch(e){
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
x:null,y:null,valType:"number",init:function(e,f){
typeof e===this.valType&&typeof f===this.valType&&(this.x=e,this.y=f)
},row:function(e){
typeof e===this.valType&&(this.y=e);
return this.y
},col:function(e){
typeof e===this.valType&&(this.x=e);
return this.x
},magnitude:function(){
return Math.sqrt(this.x*this.x+this.y*this.y)
},unitVector:function(){
var e=this.magnitude();
if(0<e)return new Vector2(this.x/e,this.y/e);
throw"Divide by 0 error in unitVector function of vector:"+
this;

},add:function(e){
return new Vector2(this.x+e.x,this.y+e.y)
},subtract:function(e){
return new Vector2(this.x-e.x,this.y-e.y)
},dotProduct:function(e){
return this.x*e.x+this.y*e.y
},multiplyByScalar:function(e){
return new Vector2(e*this.x,e*this.y)
}
})
});
ig.baked=!0;

ig.module("plugins.handlers.size-handler").requires("plugins.data.vector").defines(function(){
ig.SizeHandler=ig.Class.extend({
portraitMode:!0,desktop:{
actualSize:new Vector2(window.innerWidth,window.innerHeight),actualResolution:new Vector2(540,960)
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
},init:function(e){
this.domHandler=e;
if("undefined"===typeof e)throw"undefined Dom Handler for Size Handler";
this.sizeCalcs();
this.eventListenerSetup();
this.samsungFix()
},sizeCalcs:function(){
this.windowSize=new Vector2(window.innerWidth,
window.innerHeight);
if(ig.ua.mobile){
this.mobile.actualSize=new Vector2(window.innerWidth,window.innerHeight);
var e=new Vector2(this.mobile.actualResolution.x,this.mobile.actualResolution.y);
this.scaleRatioMultiplier=new Vector2(this.mobile.actualSize.x/e.x,this.mobile.actualSize.y/e.y);
var f=Math.min(this.scaleRatioMultiplier.x,this.scaleRatioMultiplier.y);
this.mobile.actualSize.x=e.x*this.scaleRatioMultiplier.x;
this.mobile.actualSize.y=e.y*this.scaleRatioMultiplier.y
}else this.desktop.actualSize=
new Vector2(window.innerWidth,window.innerHeight),e=new Vector2(this.desktop.actualResolution.x,this.desktop.actualResolution.y),this.scaleRatioMultiplier=new Vector2(this.desktop.actualSize.x/e.x,this.desktop.actualSize.y/e.y),f=Math.min(this.scaleRatioMultiplier.x,this.scaleRatioMultiplier.y),this.desktop.actualSize.x=e.x*f,this.desktop.actualSize.y=e.y*f;
this.sizeRatio.x=window.innerWidth/this.mobile.actualResolution.x;
this.sizeRatio.y=window.innerHeight/this.mobile.actualResolution.y
},resizeLayers:function(){
for(var e=
0;
e<this.coreDivsToResize.length;
e++){
var f=ig.domHandler.getElementById(this.coreDivsToResize[e]);
ig.ua.mobile?ig.domHandler.resize(f,Math.floor(ig.sizeHandler.mobile.actualSize.x),Math.floor(ig.sizeHandler.mobile.actualSize.y)):ig.domHandler.resizeOffsetLeft(f,Math.floor(ig.sizeHandler.desktop.actualSize.x),Math.floor(ig.sizeHandler.desktop.actualSize.y),Math.floor(ig.sizeHandler.windowSize.x/2-ig.sizeHandler.desktop.actualSize.x/2))
}for(var g in this.adsToResize){
var e=ig.domHandler.getElementById("#"+
g),f=ig.domHandler.getElementById("#"+g+"-Box"),j=(window.innerWidth-this.adsToResize[g]["box-width"])/2+"px",m=(window.innerHeight-this.adsToResize[g]["box-height"])/2+"px";
e&&ig.domHandler.css(e,{
width:window.innerWidth,height:window.innerHeight
});
f&&ig.domHandler.css(f,{
left:j,top:m
})
}for(g in this.dynamicClickableEntityDivs){
f=Math.min(ig.sizeHandler.scaleRatioMultiplier.x,ig.sizeHandler.scaleRatioMultiplier.y);
e=ig.domHandler.getElementById("#"+g);
if(ig.ua.mobile)var n=this.dynamicClickableEntityDivs[g].entity_pos_x,
s=this.dynamicClickableEntityDivs[g].entity_pos_y,m=this.dynamicClickableEntityDivs[g].width,j=this.dynamicClickableEntityDivs[g].height,t=Math.floor(n*this.scaleRatioMultiplier.x)+"px",s=Math.floor(s*this.scaleRatioMultiplier.y)+"px",m=Math.floor(m*this.scaleRatioMultiplier.x)+"px",f=Math.floor(j*this.scaleRatioMultiplier.y)+"px";
else var j=ig.domHandler.getElementById("#canvas"),j=ig.domHandler.getOffsets(j),t=j.left,l=j.top,n=this.dynamicClickableEntityDivs[g].entity_pos_x,s=this.dynamicClickableEntityDivs[g].entity_pos_y,
m=this.dynamicClickableEntityDivs[g].width,j=this.dynamicClickableEntityDivs[g].height,t=Math.floor(t+n*f)+"px",s=Math.floor(l+s*f)+"px",m=Math.floor(m*f)+"px",f=Math.floor(j*f)+"px";
ig.domHandler.css(e,{
"float":"left",position:"absolute",left:t,top:s,width:m,height:f,"z-index":3
})
}$("#ajaxbar").width(this.windowSize.x);
$("#ajaxbar").height(this.windowSize.y)
},resize:function(){
this.sizeCalcs();
this.resizeLayers()
},reorient:function(){
console.log("changing orientation ...");
if(ig.ua.mobile){
var e=
this.portraitMode?window.innerHeight<window.innerWidth:window.innerHeight>window.innerWidth,f=this.domHandler.getElementById("#orientate"),g=this.domHandler.getElementById("#game");
e?(this.domHandler.show(f),this.domHandler.hide(g),console.log("portrait"+window.innerWidth+","+window.innerHeight)):(this.domHandler.show(g),this.domHandler.hide(f),console.log("landscape"+window.innerWidth+","+window.innerHeight))
}ig.ua.mobile?(this.resize(),this.resizeAds()):this.resize()
},resizeAds:function(){
for(var e in this.adsToResize){
var f=
ig.domHandler.getElementById("#"+e),g=ig.domHandler.getElementById("#"+e+"-Box"),j=(window.innerWidth-this.adsToResize[e]["box-width"])/2+"px",m=(window.innerHeight-this.adsToResize[e]["box-height"])/2+"px";
f&&ig.domHandler.css(f,{
width:window.innerWidth,height:window.innerHeight
});
g&&ig.domHandler.css(g,{
left:j,top:m
})
}
},samsungFix:function(){
ig.ua.android&&!(4.2>parseFloat(navigator.userAgent.slice(navigator.userAgent.indexOf("Android")+8,navigator.userAgent.indexOf("Android")+11)))&&(!(0>navigator.userAgent.indexOf("GT"))&&
!(0<navigator.userAgent.indexOf("Chrome"))&&!(0<navigator.userAgent.indexOf("Firefox")))&&(document.addEventListener("touchstart",function(e){
e.preventDefault();
return!1
},!1),document.addEventListener("touchmove",function(e){
e.preventDefault();
return!1
},!1),document.addEventListener("touchend",function(e){
e.preventDefault();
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
document.ontouchmove=function(e){
window.scrollTo(0,1);
e.preventDefault()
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
},run:function(e,f){
if(this.apiAvailable[e])this.apiAvailable[e](f)
}
})
});
ig.baked=!0;

ig.module("plugins.audio.sound-player").defines(function(){
SoundPlayer=ig.Class.extend({
tagName:"SoundPlayer",stayMuteFlag:!1,debug:!1,init:function(){
this.debug&&console.log(this.tagName)
},play:function(e){
this.debug&&console.log("play sound ",e)
},stop:function(){
this.debug&&console.log("stop sound ")
},volume:function(){
this.debug&&console.log("set volume")
},mute:function(e){
this.debug&&console.log("mute");
"undefined"===typeof e?this.stayMuteFlag=!0:e&&(this.stayMuteFlag=!0)
},unmute:function(e){
this.debug&&
console.log("unmute");
"undefined"===typeof e?this.stayMuteFlag=!1:e&&(this.stayMuteFlag=!1)
}
})
});
ig.baked=!0;

ig.module("plugins.audio.impact-music-player").requires("plugins.audio.sound-player").defines(function(){
ImpactMusicPlayer=SoundPlayer.extend({
tagName:"ImpactMusicPlayer",bgmPlaying:!1,soundList:{

},init:function(e,f){
this.parent(e,f);
for(var g in e)this.soundList[g]=g,ig.music.add(e[g].path+".*",g);
f&&f.loop&&(ig.music.loop=f.loop)
},play:function(e){
this.stayMuteFlag||(this.bgmPlaying=!0,"undefined"===typeof e?ig.music.play(e):ig.music.play())
},stop:function(){
this.bgmPlaying=!1;
ig.music.pause()
},
volume:function(e){
console.log("impactmusic:",e);
ig.music.volume=0>e?0:isNaN(e)?1:1<e?1:e
},getVolume:function(){
return ig.music.volume
},mute:function(e){
this.parent(e);
this.bgmPlaying&&this.stop()
},unmute:function(e){
this.parent(e);
this.play()
}
})
});
ig.baked=!0;

ig.module("plugins.audio.impact-sound-player").requires("plugins.audio.sound-player").defines(function(){
ImpactSoundPlayer=SoundPlayer.extend({
tagName:"ImpactSoundPlayer",soundList:{

},init:function(e,f){
this.parent(e,f);
for(var g in e){
var j=new ig.Sound(e[g].path+".*");
this.soundList[g]=j
}
},play:function(e){
this.stayMuteFlag||("object"===typeof e?(console.log(e+" exists"),e.play()):"string"===typeof e&&this.soundList[e].play())
},stop:function(e){
this.parent(e);
e.stop()
},volume:function(e){
ig.soundManager.volume=
0>e?0:isNaN(e)?1:1<e?1:e
},getVolume:function(){
return ig.soundManager.volume
},mute:function(e){
this.parent(e);
ig.Sound.enabled=!1
},unmute:function(e){
this.parent(e);
ig.Sound.enabled=!0
}
})
});
ig.baked=!0;

ig.module("plugins.audio.howler-player").requires("plugins.audio.sound-player").defines(function(){
HowlerPlayer=SoundPlayer.extend({
tagName:"HowlerPlayer",soundList:{

},init:function(e,f){
this.parent(e,f);
for(var g in e){
var j=e[g].path,j=new Howl({
src:[j+"."+ig.Sound.FORMAT.OGG.ext,j+"."+ig.Sound.FORMAT.MP3.ext]
});
this.soundList[g]=j
}
},play:function(e){
if(Howler.ctx&&"running"!==Howler.ctx.state)return Howler.ctx.resume();
this.stayMuteFlag||("object"===typeof e?e.play():"string"===typeof e&&this.soundList[e].play())
},
stop:function(e){
this.parent(e);
"object"===typeof e?e.stop():"string"===typeof e&&this.soundList[e].stop()
},volume:function(e){
for(var f in this.soundList){
if(0>e){
this.soundList[f].volume(0);
break
}isNaN(e)?this.soundList[f].volume(1):1<e?this.soundList[f].volume(1):this.soundList[f].volume(e)
}
},getVolume:function(){
for(var e in this.soundList)return this.soundList[e].volume()
},mute:function(e){
this.parent(e);
Howler.mute(!0)
},unmute:function(e){
this.parent(e);
Howler.mute(!1)
}
})
});
ig.baked=!0;

ig.module("plugins.audio.howler-music-player").requires("plugins.audio.sound-player").defines(function(){
HowlerMusicPlayer=SoundPlayer.extend({
tagName:"HowlerMusicPlayer",bgmPlaying:!1,soundList:{

},init:function(e,f){
this.parent(e,f);
for(var g in e){
var j=e[g].path,j=new Howl({
src:[j+"."+ig.Sound.FORMAT.OGG.ext,j+"."+ig.Sound.FORMAT.MP3.ext],loop:!0,autoplay:!1,onend:function(){

}.bind(this)
});
this.soundList[g]=j
}
},play:function(e){
if(!this.stayMuteFlag&&!this.bgmPlaying)if("object"===typeof e)this.bgmPlaying=
!0,e.play();
else if("string"===typeof e)this.bgmPlaying=!0,this.soundList[e].play();
else for(var f in this.soundList){
this.soundList[f].play();
this.bgmPlaying=!0;
break
}
},stop:function(e){
this.parent(e);
if(this.bgmPlaying){
for(var f in this.soundList)this.soundList[f].stop();
this.bgmPlaying=!1
}
},volume:function(e){
console.log("howler",e);
for(var f in this.soundList){
if(0>e){
this.soundList[f].volume(0);
break
}isNaN(e)?this.soundList[f].volume(1):1<e?this.soundList[f].volume(1):this.soundList[f].volume(e)
}
},
getVolume:function(){
for(var e in this.soundList)return this.soundList[e].volume()
},mute:function(e){
this.parent(e);
Howler.mute(!0)
},unmute:function(e){
this.parent(e);
Howler.mute(!1)
}
})
});
ig.baked=!0;

ig.module("plugins.audio.jukebox-player").requires("plugins.audio.sound-player").defines(function(){
JukeboxPlayer=SoundPlayer.extend({
tagName:"JukeboxPlayer",bgmPlaying:!1,soundList:{

},jukeboxPlayer:null,pausePosition:0,premuteVolume:0,minVolume:0.001,init:function(e,f){
this.parent(e,f);
for(var g in e){
this.soundList[g]=g;
var j=e[g].path;
this.jukeboxPlayer=new jukebox.Player({
resources:[j+"."+ig.Sound.FORMAT.OGG.ext,j+"."+ig.Sound.FORMAT.MP3.ext],autoplay:!1,spritemap:{
music:{
start:e[g].startMp3,
end:e[g].endMp3,loop:!0
}
}
})
}
},play:function(){
this.stayMuteFlag||(this.bgmPlaying=!0,this.pausePosition?(console.log("resume"),this.jukeboxPlayer.resume(this.pausePosition)):(console.log("play"),this.jukeboxPlayer.play(this.jukeboxPlayer.settings.spritemap.music.start,!0)),this.premuteVolume=this.getVolume())
},stop:function(){
this.bgmPlaying=!1;
this.pausePosition=this.jukeboxPlayer.pause()
},volume:function(e){
console.log("jukebox:",e);
0>=e?this.jukeboxPlayer.setVolume(this.minVolume):isNaN(e)?this.jukeboxPlayer.setVolume(1):
1<e?this.jukeboxPlayer.setVolume(1):this.jukeboxPlayer.setVolume(e)
},getVolume:function(){
return this.jukeboxPlayer.getVolume()
},mute:function(e){
this.parent(e);
this.bgmPlaying&&(console.log("jukebox",this.premuteVolume),this.stayMuteFlag||(this.premuteVolume=this.getVolume()),this.jukeboxPlayer.pause(),this.jukeboxPlayer.setVolume(this.minVolume))
},unmute:function(e){
this.parent(e);
this.stayMuteFlag||(console.log("jukebox",this.premuteVolume),this.jukeboxPlayer.setVolume(this.premuteVolume),this.jukeboxPlayer.resume())
}
})
});

ig.baked=!0;

ig.module("plugins.audio.webaudio-music-player").requires("plugins.audio.sound-player").defines(function(){
WebaudioMusicPlayer=SoundPlayer.extend({
tagName:"WebaudioMusicPlayer",bgmPlaying:!1,isSupported:!1,muteFlag:!1,pausedTime:0,webaudio:null,useHTML5Audio:!1,audio:null,inactiveAudio:null,codecs:null,reinitOnPlay:!1,inputList:null,_volume:1,soundList:{

},init:function(e){
this.webaudio={
compatibility:{

},gainNode:null,buffer:null,source_loop:{

},source_once:{

}
};
try{
Howler&&Howler.ctx?this.webaudio.context=Howler.ctx:
ig&&ig.webaudio_ctx?this.webaudio.context=ig.webaudio_ctx:(this.AudioContext=window.AudioContext||window.webkitAudioContext,this.webaudio.context=new this.AudioContext,ig.webaudio_ctx=this.webaudio.context),this.isSupported=!0
}catch(f){
console.log("Web Audio API not supported in this browser."),this.webaudio=null,this.useHTML5Audio=!0
}if(this.useHTML5Audio)if("undefined"!==typeof Audio)try{
new Audio
}catch(g){
this.useHTML5Audio=!1
}else this.useHTML5Audio=!1;
this.useHTML5Audio&&(this.audio=new Audio,
this.isSupported=!0,this.initHTML5Audio(e));
if(!this.isSupported)return null;
this.webaudio&&(this.inputList=e,this.initWebAudio(e))
},initWebAudio:function(e){
ig.ua.iOS&&this.initIOSWebAudioUnlock();
this.webaudio.gainNode="undefined"===typeof this.webaudio.context.createGain?this.webaudio.context.createGainNode():this.webaudio.context.createGain();
this.webaudio.gainNode.connect(this.webaudio.context.destination);
this.webaudio.gainNode.gain.value=this._volume;
this.webaudio.buffer=null;
var f="start",
g="stop",j=this.webaudio.context.createBufferSource();
"function"!==typeof j.start&&(f="noteOn");
this.webaudio.compatibility.start=f;
"function"!==typeof j.stop&&(g="noteOff");
this.webaudio.compatibility.stop=g;
for(var m in e){
this.soundList[m]=m;
var g=e[m].path,f=g+"."+ig.Sound.FORMAT.MP3.ext,n=g+"."+ig.Sound.FORMAT.OGG.ext;
ig.ua.mobile?ig.ua.iOS&&(n=f):(g=navigator.userAgent.toLowerCase(),-1!=g.indexOf("safari")&&-1>=g.indexOf("chrome")&&(n=f),g.indexOf("win64")&&(n=f));
var s=new XMLHttpRequest;
s.open("GET",
n,!0);
s.responseType="arraybuffer";
s.onload=function(){
this.webaudio.context.decodeAudioData(s.response,function(e){
this.webaudio.buffer=e;
this.webaudio.source_loop={

};
this.bgmPlaying?this.play(null,!0):this.stop()
}.bind(this),function(){
console.log('Error decoding audio "'+n+'".')
})
}.bind(this);
s.send();
if(4==s.readyState&&"undefined"!==typeof Audio){
this.useHTML5Audio=!0;
try{
new Audio
}catch(t){
this.useHTML5Audio=!1
}this.useHTML5Audio&&(console.log("Using HTML5 Audio"),this.webaudio=null,this.audio=
new Audio,this.isSupported=!0,this.initHTML5Audio(e))
}break
}
},initIOSWebAudioUnlock:function(){
if(this.webaudio){
webaudio=this.webaudio;
var e=function(){
var f=webaudio.context,g=f.createBuffer(1,1,22050),j=f.createBufferSource();
j.buffer=g;
j.connect(f.destination);
"undefined"===typeof j.start?j.noteOn(0):j.start(0);
setTimeout(function(){
(j.playbackState===j.PLAYING_STATE||j.playbackState===j.FINISHED_STATE)&&window.removeEventListener("touchend",e,!1)
}.bind(this),0)
};
window.addEventListener("touchend",
e,!1)
}
},initHTML5Audio:function(e){
if(this.useHTML5Audio&&this.audio){
var f=this.audio;
this.codecs={

};
this.codecs={
mp3:!!f.canPlayType("audio/mpeg;
").replace(/^no$/,""),opus:!!f.canPlayType('audio/ogg;
 codecs="opus"').replace(/^no$/,""),ogg:!!f.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),wav:!!f.canPlayType('audio/wav;
 codecs="1"').replace(/^no$/,""),aac:!!f.canPlayType("audio/aac;
").replace(/^no$/,""),m4a:!!(f.canPlayType("audio/x-m4a;
")||f.canPlayType("audio/m4a;
")||f.canPlayType("audio/aac;
")).replace(/^no$/,
""),mp4:!!(f.canPlayType("audio/x-mp4;
")||f.canPlayType("audio/mp4;
")||f.canPlayType("audio/aac;
")).replace(/^no$/,""),weba:!!f.canPlayType('audio/webm;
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
for(var g in e){
this.soundList[g]=g;
var j=e[g].path,f=j+"."+ig.Sound.FORMAT.OGG.ext,j=j+"."+ig.Sound.FORMAT.MP3.ext,m=null;
this.codecs[ig.Sound.FORMAT.OGG.ext.toLowerCase()]?m=f:this.codecs[ig.Sound.FORMAT.MP3.ext.toLowerCase()]&&(m=j);
if(m){
ig.ua.mobile?
ig.ua.iOS&&(m=j):(e=navigator.userAgent.toLowerCase(),-1!=e.indexOf("safari")&&-1>=e.indexOf("chrome")&&(m=j));
this.audio.addEventListener("error",function(){
this.audio.error&&4===this.audio.error.code&&(this.isSupported=!1)
},!1);
this.audio.src=m;
this.audio._pos=0;
this.audio.preload="auto";
this.audio.volume=this._volume;
this.inactiveAudio=new Audio;
this.inactiveAudio.src=m;
this.inactiveAudio._pos=0;
this.inactiveAudio.preload="auto";
this.inactiveAudio.volume=this._volume;
this.inactiveAudio.load();

var n=function(){
this._duration=this.audio.duration;
this._loaded||(this._loaded=!0);
this.bgmPlaying?this.play(null,!0):this.stop();
this.audio.removeEventListener("canplaythrough",n,!1)
}.bind(this);
this.audio.addEventListener("canplaythrough",n,!1);
this.audio.load();
break
}
}
}
},play:function(e,f){
if(this.isSupported)if(this.bgmPlaying=!0,this.webaudio){
if(!f&&this.reinitOnPlay&&this.webaudio.source_loop.buffer==this.webaudio.buffer){
if(this.webaudio.source_loop._playing&&(this.webaudio.source_loop[this.webaudio.compatibility.stop](0),
this.webaudio.source_loop._playing=!1,this.pausedTime+=this.webaudio.context.currentTime-this.webaudio.source_loop._startTime,this.pausedTime%=this.webaudio.source_loop.buffer.duration,this.webaudio.source_loop._startTime=0,"noteOn"===this.webaudio.compatibility.start))this.webaudio.source_once[this.webaudio.compatibility.stop](0);
try{
this.webaudio.context.close();
this.webaudio.context=new this.AudioContext;
this.webaudio.gainNode=this.webaudio.context.createGain();
this.webaudio.gainNode.connect(this.webaudio.context.destination);

this.webaudio.gainNode.gain.value=this._volume;
var g="start",j="stop",m=this.webaudio.context.createBufferSource();
"function"!==typeof m.start&&(g="noteOn");
this.webaudio.compatibility.start=g;
"function"!==typeof m.stop&&(j="noteOff");
this.webaudio.compatibility.stop=j;
this.webaudio.source_loop={

};
this.play(null,!0)
}catch(n){

}
}if(this.webaudio.buffer){
if(!this.muteFlag&&(this.bgmPlaying=!0,!this.webaudio.source_loop._playing)){
this.webaudio.source_loop=this.webaudio.context.createBufferSource();
this.webaudio.source_loop.buffer=
this.webaudio.buffer;
this.webaudio.source_loop.loop=!0;
this.webaudio.source_loop.connect(this.webaudio.gainNode);
if(null==e||isNaN(e))e=0,this.pausedTime&&(e=this.pausedTime);
this.webaudio.source_loop._startTime=this.webaudio.context.currentTime;
if("noteOn"===this.webaudio.compatibility.start)this.webaudio.source_once=this.webaudio.context.createBufferSource(),this.webaudio.source_once.buffer=this.webaudio.buffer,this.webaudio.source_once.connect(this.webaudio.gainNode),this.webaudio.source_once.noteGrainOn(0,
e,this.webaudio.buffer.duration-e),this.webaudio.source_loop[this.webaudio.compatibility.start](this.webaudio.context.currentTime+(this.webaudio.buffer.duration-e));
else this.webaudio.source_loop[this.webaudio.compatibility.start](0,e);
this.webaudio.source_loop._playing=!0
}
}else this.bgmPlaying=!0
}else if(this.audio){
var s=this.audio;
if(!this.muteFlag)if(this.bgmPlaying=!0,isNaN(e)&&(e=0,this.pausedTime&&(e=this.pausedTime)),g=this._duration-e,this._onEndTimer&&(clearTimeout(this._onEndTimer),this._onEndTimer=
null),this._onEndTimer=setTimeout(function(){
this.audio.currentTime=0;
this.audio.pause();
this.pausedTime=0;
if(this.inactiveAudio){
var e=this.audio;
this.audio=this.inactiveAudio;
this.inactiveAudio=e
}this.play()
}.bind(this),1E3*g+this.playDelay),4===s.readyState||!s.readyState&&navigator.isCocoonJS)s.readyState=4,s.currentTime=e,s.muted=this.muteFlag||s.muted,s.volume=this._volume,setTimeout(function(){
s.play()
},0);
else{
clearTimeout(this._onEndTimer);
this._onEndTimer=null;
var t=function(){
typeof("function"==
this.play)&&(this.play(),s.removeEventListener("canplaythrough",t,!1))
}.bind(this);
s.addEventListener("canplaythrough",t,!1)
}
}
},stop:function(){
this.bgmPlaying=!1;
if(this.isSupported)if(this.webaudio){
if(this.webaudio.source_loop._playing&&(this.webaudio.source_loop[this.webaudio.compatibility.stop](0),this.webaudio.source_loop._playing=!1,this.pausedTime+=this.webaudio.context.currentTime-this.webaudio.source_loop._startTime,this.pausedTime%=this.webaudio.source_loop.buffer.duration,this.webaudio.source_loop._startTime=
0,"noteOn"===this.webaudio.compatibility.start))this.webaudio.source_once[this.webaudio.compatibility.stop](0)
}else if(this.audio){
var e=this.audio;
4==e.readyState&&(this.pausedTime=e.currentTime,e.currentTime=0,e.pause(),clearTimeout(this._onEndTimer),this._onEndTimer=null)
}
},volume:function(e){
if(isNaN(e)||null==e)return this.getVolume();
this.isSupported&&(this._volume=e,0>this._volume?this._volume=0:1<this._volume&&(this._volume=1),this.webaudio?this.webaudio.gainNode&&(this.webaudio.gainNode.gain.value=
this._volume):this.audio&&(this.audio.volume=this._volume,this.inactiveAudio&&(this.inactiveAudio.volume=this._volume)))
},getVolume:function(){
return!this.isSupported?0:this._volume
},mute:function(e){
this.parent(e);
!1==this.muteFlag&&(this.muteFlag=!0,this.bgmPlaying&&(this.stop(),this.bgmPlaying=!0))
},unmute:function(e){
this.parent(e);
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
},combo1:{
path:"media/audio/Match_1"
},combo2:{
path:"media/audio/Match_2"
},combo3:{
path:"media/audio/Match_3"
},combo4:{
path:"media/audio/Match_4"
},combo5:{
path:"media/audio/Match_5"
},combo6:{
path:"media/audio/Match_6"
},combo7:{
path:"media/audio/Match_7"
},
explosion1:{
path:"media/audio/Bomb_explosion_1"
},explosion2:{
path:"media/audio/Bomb_explosion_2"
},drop:{
path:"media/audio/Match_drop"
},slideUp:{
path:"media/audio/slide-up"
},coin:{
path:"media/audio/coin"
},click:{
path:"media/audio/Tap_2"
},spawn:{
path:"media/audio/Reminder_appearance"
},gameOver:{
path:"media/audio/Lose"
}
},bgm:{
background:{
path:"media/audio/treasures_of_gnomes",startOgg:0,endOgg:21.463,startMp3:0,endMp3:21.463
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
},muteSFX:function(e){
this.sfxPlayer&&
this.sfxPlayer.mute(e)
},muteBGM:function(e){
this.bgmPlayer&&this.bgmPlayer.mute(e)
},unmuteSFX:function(e){
this.sfxPlayer&&this.sfxPlayer.unmute(e)
},unmuteBGM:function(e){
this.bgmPlayer&&this.bgmPlayer.unmute(e)
},muteAll:function(e){
this.muteSFX(e);
this.muteBGM(e)
},unmuteAll:function(e){
this.unlockWebAudio();
this.unmuteSFX(e);
this.unmuteBGM(e)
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
var e;
if(!this.focusBlurMute&&this.bgmPlayer.bgmPlaying&&this.bgmPlayer){
var f=this.bgmPlayer.jukeboxPlayer;
if(f){
null!=window.mozInnerScreenX&&/firefox/.test(navigator.userAgent.toLowerCase());
e=Boolean(window.chrome);
!window.chrome&&/safari/.test(navigator.userAgent.toLowerCase());
var g=
0.1;
ig.ua.mobile&&(g=0.115,ig.ua.android&&(g=0.45,e&&(g=0.3)));
f.settings.spritemap.music&&(e=f.settings.spritemap.music.end-g,f.getCurrentTime()>=e&&(e=f.settings.spritemap.music.start,ig.ua.android?this.forcelooped||(f.play(e,!0),this.forcelooped=!0,setTimeout(function(){
ig.soundHandler.forcelooped=!1
},g)):f.setCurrentTime(e)))
}else"ImpactMusicPlayer"==this.bgmPlayer.tagName&&(null!=window.mozInnerScreenX&&/firefox/.test(navigator.userAgent.toLowerCase()),e=Boolean(window.chrome),!window.chrome&&
/safari/.test(navigator.userAgent.toLowerCase()),g=0.1,ig.ua.mobile&&(g=0.115,ig.ua.android&&(g=0.45,e&&(g=0.3))),f=0,"mp3"==ig.soundManager.format.ext&&(f=0.05),ig.music.currentTrack&&(e=ig.music.currentTrack.duration-g,ig.music.currentTrack.currentTime>=e&&(ig.ua.android?this.forcelooped||(ig.music.currentTrack.pause(),ig.music.currentTrack.currentTime=f,ig.music.currentTrack.play(),this.forcelooped=!0,setTimeout(function(){
ig.soundHandler.forcelooped=!1
},g)):ig.music.currentTrack.currentTime=f)))
}
}
})
});

ig.baked=!0;

ig.module("plugins.handlers.visibility-handler").requires("plugins.audio.sound-handler").defines(function(){
ig.VisibilityHandler=ig.Class.extend({
version:"1.2.1",config:{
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
"webkit"],activeOverlays:[],browserPrefix:null,hiddenPropertyName:null,visibilityEventName:null,visibilityStateName:null,isShowingOverlay:!1,isFocused:!1,isPaused:!1,init:function(){
this.initVisibilityHandler();
this.initFocusHandler();
this.initPageTransitionHandler();
ig.visibilityHandler=this
},pauseHandler:function(){
!0===this.config.clearInputStateOnBlur&&"undefined"!==typeof ig.input&&null!==ig.input&&"function"===typeof ig.input.clearAllState&&ig.input.clearAllState();
!0===this.config.pauseOnBlur&&
("undefined"!==typeof wgl&&null!==wgl&&null!==wgl.system&&"undefined"!==typeof wgl.system&&"function"===typeof wgl.system.stopRender&&wgl.system.stopRender(),"undefined"!==typeof ig.game&&null!==ig.game&&"undefined"!==typeof ig.game.pauseGame&&ig.game.pauseGame());
!0===this.config.muteOnBlur&&"undefined"!==typeof ig.soundHandler&&null!==ig.soundHandler&&"function"===typeof ig.soundHandler.forceMuteAll&&ig.soundHandler.forceMuteAll()
},resumeHandler:function(){
"undefined"!==typeof ig.input&&null!==
ig.input&&"function"===typeof ig.input.clearAllState&&ig.input.clearAllState();
"undefined"!==typeof ig.game&&null!==ig.game&&("undefined"!==typeof ig.game.resumeGame&&ig.game.resumeGame(),"undefined"!==typeof wgl&&null!==wgl&&null!==wgl.system&&"undefined"!==typeof wgl.system&&"function"===typeof wgl.system.startRender&&wgl.system.startRender());
"undefined"!==typeof ig.soundHandler&&null!==ig.soundHandler&&"function"===typeof ig.soundHandler.forceUnMuteAll&&ig.soundHandler.forceUnMuteAll()
},initVisibilityHandler:function(){
this.browserPrefix=
this.getBrowserPrefix();
this.hiddenPropertyName=this.getHiddenPropertyName(this.browserPrefix);
this.visibilityEventName=this.getVisibilityEventName(this.browserPrefix);
this.visibilityStateName=this.getVisibilityStateName(this.browserPrefix);
this.visibilityEventName&&document.addEventListener(this.visibilityEventName,this.onChange.bind(this),!0)
},initFocusHandler:function(){
window.addEventListener("blur",this.onChange.bind(this),!0);
document.addEventListener("blur",this.onChange.bind(this),!0);
document.addEventListener("focusout",
this.onChange.bind(this),!0);
window.addEventListener("focus",this.onChange.bind(this),!0);
document.addEventListener("focus",this.onChange.bind(this),!0);
document.addEventListener("focusin",this.onChange.bind(this),!0)
},initPageTransitionHandler:function(){
window.addEventListener("pagehide",this.onChange.bind(this),!0);
window.addEventListener("pageshow",this.onChange.bind(this),!0)
},getBrowserPrefix:function(){
var e=null;
this.browserPrefixes.forEach(function(f){
if(this.getHiddenPropertyName(f)in document)return e=
f
}.bind(this));
return e
},getHiddenPropertyName:function(e){
return e?e+"Hidden":"hidden"
},getVisibilityEventName:function(e){
return(e?e:"")+"visibilitychange"
},getVisibilityStateName:function(e){
return e?e+"VisibilityState":"visibilityState"
},hasView:function(){
return!(document[this.hiddenPropertyName]||"visible"!==document[this.visibilityStateName])
},hasFocus:function(){
return document.hasFocus()||this.isFocused
},addActiveOverlay:function(e){
if(null===this.activeOverlays||"undefined"===typeof this.activeOverlays)this.activeOverlays=
[];
null===e||"undefined"===typeof e||!0!==this.activeOverlays.includes(e)&&this.activeOverlays.push(e)
},removeActiveOverlay:function(e){
if(null===this.activeOverlays||"undefined"===typeof this.activeOverlays)this.activeOverlays=[];
0>=this.activeOverlays.length||null===e||"undefined"===typeof e||!0===this.activeOverlays.includes(e)&&this.activeOverlays.splice(this.activeOverlays.indexOf(e),1)
},onOverlayShow:function(e){
null!==e&&"undefined"!==typeof e&&this.addActiveOverlay(e);
0<this.activeOverlays.length&&
(this.systemPaused(),this.isShowingOverlay=!0)
},onOverlayHide:function(e){
null!==e&&"undefined"!==typeof e&&this.removeActiveOverlay(e);
0>=this.activeOverlays.length&&(this.isShowingOverlay=!1,this.systemResumed())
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
},focus:function(e){
window.focus&&e&&(document.activeElement&&"function"===typeof document.activeElement.blur&&document.activeElement.blur(),window.focus())
},handleDelayedEvent:function(e){
if(!this.hasView()||"pause"===e.type||"pageHide"===e.type||"blur"===e.type||"focusout"===e.type){
if("blur"===e.type||"focusout"===e.type){
var f=e.path||e.composedPath&&e.composedPath();
if(f&&2<f.length||e.srcElement&&("INPUT"===e.srcElement.tagName||"TEXTAREA"===e.srcElement.tagName))return!1;

this.isFocused=!1
}return this.systemPaused(e)
}if("focus"===e.type||"focusin"===e.type)this.isFocused=!0;
return this.systemResumed(e)
},startDelayedEventHandler:function(e){
ig.ua.mobile?this.isKaiOS()?0<this.config.handlerDelay.mobile.kaios?window.setTimeout(function(e){
this.handleDelayedEvent(e)
}.bind(this,e),this.config.handlerDelay.mobile):this.handleDelayedEvent(e):0<this.config.handlerDelay.mobile.default?window.setTimeout(function(e){
this.handleDelayedEvent(e)
}.bind(this,e),this.config.handlerDelay.mobile):
this.handleDelayedEvent(e):0<this.config.handlerDelay.desktop?window.setTimeout(function(e){
this.handleDelayedEvent(e)
}.bind(this,e),this.config.handlerDelay.desktop):this.handleDelayedEvent(e)
},onChange:function(e){
this.startDelayedEventHandler(e)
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
},isSet:function(e){
return null!==this.get(e)
},initUnset:function(e,f){
null===this.get(e)&&this.set(e,f)
},get:function(e){
if(!this.isCapable())return null;
try{
return JSON.parse(localStorage.getItem(e))
}catch(f){
return window.localStorage.getItem(e)
}
},
getInt:function(e){
return~~this.get(e)
},getFloat:function(e){
return parseFloat(this.get(e))
},getBool:function(e){
return!!this.get(e)
},key:function(e){
return this.isCapable()?window.localStorage.key(e):null
},set:function(e,f){
if(!this.isCapable())return null;
try{
window.localStorage.setItem(e,JSON.stringify(f))
}catch(g){
console.log(g)
}
},setHighest:function(e,f){
f>this.getFloat(e)&&this.set(e,f)
},remove:function(e){
if(!this.isCapable())return null;
window.localStorage.removeItem(e)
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
for(var e in this.bindings){
this[e]=e;
for(var f=0;
f<this.bindings[e].length;
f++)ig.input.bind(this.bindings[e][f],e)
}
},getPos:function(){
if(ig.ua.mobile)var e=ig.input.mouse.x/ig.sizeHandler.sizeRatio.x/ig.sizeHandler.scaleRatioMultiplier.x+ig.game.screen.x,f=ig.input.mouse.y/ig.sizeHandler.sizeRatio.y/ig.sizeHandler.scaleRatioMultiplier.y+ig.game.screen.y;

else e=ig.input.mouse.x+ig.game.screen.x,f=ig.input.mouse.y+ig.game.screen.y;
return new Vector2(e,f)
}
})
});
ig.baked=!0;

ig.module("plugins.io.keyboard").defines(function(){
Keyboard=ig.Class.extend({
bindings:{
PREVENT_PAGE_SCROLLING_OVER_IFRAME:[ig.KEY.UP_ARROW,ig.KEY.DOWN_ARROW,ig.KEY.LEFT_ARROW,ig.KEY.RIGHT_ARROW,ig.KEY.PAGE_UP,ig.KEY.PAGE_DOWN],up:[ig.KEY.W,ig.KEY.UP_ARROW],right:[ig.KEY.D,ig.KEY.RIGHT_ARROW],left:[ig.KEY.A,ig.KEY.LEFT_ARROW],down:[ig.KEY.S,ig.KEY.DOWN_ARROW,ig.KEY.SPACE]
},init:function(){
for(var e in this.bindings){
this[e]=e;
for(var f=0;
f<this.bindings[e].length;
f++)ig.input.bind(this.bindings[e][f],
e)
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
var e=navigator.getGamepads||navigator.webkitGetGamepads;
e&&(!navigator.getGamepads&&navigator.webkitGetGamepads&&(navigator.getGamepads=navigator.webkitGetGamepads),this.list=navigator.getGamepads());
this.isSupported=e
}
},isAvailable:function(){
return this.isInit&&this.isSupported
},buttonPressed:function(e){
return"object"==typeof e?e.pressed:
1==e
},buttonDown:function(e){
if(e=this.bindings[e])this.states[e]=!0,this.downLocks[e]||(this.presses[e]=!0,this.downLocks[e]=!0)
},buttonUp:function(e){
if((e=this.bindings[e])&&this.downLocks[e]&&!this.upLocks[e])this.states[e]=!1,this.releases[e]=!0,this.upLocks[e]=!0
},clearPressed:function(){
for(var e in this.releases)this.states[e]=!1,this.downLocks[e]=!1;
this.releases={

};
this.presses={

};
this.upLocks={

}
},bind:function(e,f){
this.bindings[e]=f
},unbind:function(e){
this.releases[this.bindings[e]]=
!0;
this.bindings[e]=null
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
},state:function(e){
return this.states[e]
},pressed:function(e){
return this.presses[e]
},released:function(e){
return this.releases[e]
},clamp:function(e,f,g){
return e<f?f:e>g?g:e
},pollGamepads:function(){
if(this.isSupported){
this.leftStick.x=0;
this.leftStick.y=0;
this.rightStick.x=0;
this.rightStick.y=0;
this.list=navigator.getGamepads();
for(var e in this.bindings){
for(var f=
!1,g=0;
g<this.list.length;
g++){
var j=this.list[g];
if(j&&j.buttons&&this.buttonPressed(j.buttons[e])){
f=!0;
break
}
}f?this.buttonDown(e):this.buttonUp(e)
}for(g=0;
g<this.list.length;
g++)if((j=this.list[g])&&j.axes){
e=j.axes[ig.GAMEPADINPUT.AXIS_LEFT_JOYSTICK_X];
var f=j.axes[ig.GAMEPADINPUT.AXIS_LEFT_JOYSTICK_Y],m=j.axes[ig.GAMEPADINPUT.AXIS_RIGHT_JOYSTICK_X],j=j.axes[ig.GAMEPADINPUT.AXIS_RIGHT_JOYSTICK_Y];
this.leftStick.x+=isNaN(e)?0:e;
this.leftStick.y+=isNaN(f)?0:f;
this.rightStick.x+=isNaN(m)?0:m;
this.rightStick.y+=
isNaN(j)?0:j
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
for(var e in this.bindings)for(var f=0;
f<this.bindings[e].length;
f++)ig.gamepadInput.bind(this.bindings[e][f],e)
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
for(var e=[],f=0;
f<ig.multitouchInput.touches.length;
f++){
var g=ig.multitouchInput.touches[f];
e.push({
x:g.x,y:g.y
})
}return e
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
},touchmove:function(e){
if(ig.ua.touchDevice){
var f=parseInt(ig.system.canvas.offsetWidth)||ig.system.realWidth,g=parseInt(ig.system.canvas.offsetHeight)||
ig.system.realHeight,f=ig.system.scale*(f/ig.system.realWidth),g=ig.system.scale*(g/ig.system.realHeight);
if(e.touches){
for(;
0<this.touches.length;
)this.touches.pop();
!this.multitouchCapable&&1<e.touches.length&&(this.multitouchCapable=!0);
var j={
left:0,top:0
};
ig.system.canvas.getBoundingClientRect&&(j=ig.system.canvas.getBoundingClientRect());
for(var m=0;
m<e.touches.length;
m++){
var n=e.touches[m];
n&&this.touches.push({
x:(n.clientX-j.left)/f,y:(n.clientY-j.top)/g
})
}
}else this.windowMove(e)
}try{
ig.soundHandler.unlockWebAudio()
}catch(s){

}
},
touchdown:function(e){
var f=parseInt(ig.system.canvas.offsetWidth)||ig.system.realWidth,g=parseInt(ig.system.canvas.offsetHeight)||ig.system.realHeight,f=ig.system.scale*(f/ig.system.realWidth),g=ig.system.scale*(g/ig.system.realHeight);
if(window.navigator.msPointerEnabled)this.windowKeyDown(e);
else if(ig.ua.touchDevice&&e.touches){
for(;
0<this.touches.length;
)this.touches.pop();
!this.multitouchCapable&&1<e.touches.length&&(this.multitouchCapable=!0);
var j={
left:0,top:0
};
ig.system.canvas.getBoundingClientRect&&
(j=ig.system.canvas.getBoundingClientRect());
for(var m=0;
m<e.touches.length;
m++){
var n=e.touches[m];
n&&this.touches.push({
x:(n.clientX-j.left)/f,y:(n.clientY-j.top)/g
})
}
}
},touchup:function(e){
var f=parseInt(ig.system.canvas.offsetWidth)||ig.system.realWidth;
parseInt(ig.system.canvas.offsetHeight);
f=ig.system.scale*(f/ig.system.realWidth);
if(window.navigator.msPointerEnabled)this.windowKeyUp(e);
else{
this.lastEventUp=e;
var g={
left:0,top:0
};
ig.system.canvas.getBoundingClientRect&&(g=ig.system.canvas.getBoundingClientRect());

if(ig.ua.touchDevice){
e=(e.changedTouches[0].clientX-g.left)/f;
for(f=0;
f<this.touches.length;
f++)this.touches[f].x>=e-40&&this.touches[f].x<=e+40&&this.touches.splice(f,1)
}
}if(ig.visibilityHandler)ig.visibilityHandler.onChange("focus");
try{
ig.soundHandler.unlockWebAudio()
}catch(j){

}
},windowKeyDown:function(e){
var f=parseInt(ig.system.canvas.offsetWidth)||ig.system.realWidth,g=parseInt(ig.system.canvas.offsetHeight)||ig.system.realHeight,f=ig.system.scale*(f/ig.system.realWidth),g=ig.system.scale*
(g/ig.system.realHeight);
if(window.navigator.msPointerEnabled){
var j={
left:0,top:0
};
ig.system.canvas.getBoundingClientRect&&(j=ig.system.canvas.getBoundingClientRect());
e=e.changedTouches?e.changedTouches:[e];
for(var m=0;
m<e.length;
++m){
for(var n=e[m],s="undefined"!=typeof n.identifier?n.identifier:"undefined"!=typeof n.pointerId?n.pointerId:1,t=(n.clientX-j.left)/f,n=(n.clientY-j.top)/g,l=0;
l<this.touches.length;
++l)this.touches[l].identifier==s&&this.touches.splice(l,1);
this.touches.push({
x:t,y:n,
identifier:s
})
}for(f=0;
f<this.touches.length;
f++);

}
},windowKeyUp:function(e){
e="undefined"!=typeof e.identifier?e.identifier:"undefined"!=typeof e.pointerId?e.pointerId:1;
for(var f=0;
f<this.touches.length;
++f)this.touches[f].identifier==e&&this.touches.splice(f,1);
for(;
0<this.touches.length;
)this.touches.pop();
if(ig.visibilityHandler)ig.visibilityHandler.onChange("focus");
try{
ig.soundHandler.unlockWebAudio()
}catch(g){

}
},windowMove:function(e){
var f=parseInt(ig.system.canvas.offsetWidth)||ig.system.realWidth,
g=parseInt(ig.system.canvas.offsetHeight)||ig.system.realHeight,f=ig.system.scale*(f/ig.system.realWidth),g=ig.system.scale*(g/ig.system.realHeight),j={
left:0,top:0
};
ig.system.canvas.getBoundingClientRect&&(j=ig.system.canvas.getBoundingClientRect());
if(window.navigator.msPointerEnabled)for(var m="undefined"!=typeof e.identifier?e.identifier:"undefined"!=typeof e.pointerId?e.pointerId:1,n=0;
n<this.touches.length;
++n)if(this.touches[n].identifier==m){
var s=(e.clientY-j.top)/g;
this.touches[n].x=(e.clientX-
j.left)/f;
this.touches[n].y=s
}try{
ig.soundHandler.unlockWebAudio()
}catch(t){

}
},clear:function(){
for(var e=0;
e<this.released.length;
++e)this.released[e]&&(this.released.splice(e,1),e--)
},pollMultitouch:function(e){
!this.multitouchCapable&&1<e&&(this.multitouchCapable=!0)
},spliceFromArray:function(e,f){
for(var g=0;
g<f.length;
g++)for(var j=0;
j<e.length;
j++)e[j].identifier===f[g].identifier&&(e.splice(j,1),j--)
},updateSizeProperties:function(){
var e=parseInt(ig.system.canvas.offsetWidth)||ig.system.realWidth,
f=parseInt(ig.system.canvas.offsetHeight)||ig.system.realHeight;
this.scaleX=ig.system.scale*(e/ig.system.realWidth);
this.scaleY=ig.system.scale*(f/ig.system.realHeight)
},upgrade:function(e,f,g){
var j={
left:0,top:0
};
ig.system.canvas.getBoundingClientRect&&(j=ig.system.canvas.getBoundingClientRect());
for(var m=(g.clientX-j.left)/this.scaleX,j=(g.clientY-j.top)/this.scaleY,n=0;
n<e.length;
n++)if(void 0!==typeof e[n].identifier&&void 0!==typeof g.identifier&&g.identifier===e[n].identifier){
e.splice(n,
1);
f.push({
identifier:g.identifier,x:m,y:j
});
break
}
},updateArray:function(e,f){
var g={
left:0,top:0
};
ig.system.canvas.getBoundingClientRect&&(g=ig.system.canvas.getBoundingClientRect());
for(var j=(f.clientX-g.left)/this.scaleX,g=(f.clientY-g.top)/this.scaleY,m=0;
m<e.length;
m++)if(void 0!==typeof e[m].identifier&&void 0!==typeof f.identifier&&f.identifier===e[m].identifier){
e[m].x=j;
e[m].y=g;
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
},initUnset:function(e,f){
null===this.get(e)&&this.set(e,f)
},set:function(e,f){
this.tempData[e]=JSON.stringify(f)
},setHighest:function(e,f){
f>this.getFloat(e)&&this.set(e,f)
},get:function(e){
return"undefined"==typeof this.tempData[e]?null:JSON.parse(this.tempData[e])
},getInt:function(e){
return~~this.get(e)
},getFloat:function(e){
return parseFloat(this.get(e))
},
getBool:function(e){
return!!this.get(e)
},isSet:function(e){
return null!==this.get(e)
},remove:function(e){
delete this.tempData[e]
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
}catch(e){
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
},press:function(e){
return ig.input.pressed(e)||this.gamepad&&this.gamepad.press(e)?!0:!1
},held:function(e){
return ig.input.state(e)||this.gamepad&&this.gamepad.state(e)?!0:!1
},release:function(e){
return ig.input.released(e)||this.gamepad&&this.gamepad.released(e)?!0:!1
},getClickPos:function(){
return this.mouse.getPos()
},getLastClickPos:function(){
return this.mouse.getLast()
},getTouchesPos:function(){
return this.multitouch.getTouchesPos()
},checkOverlap:function(e,f,g,j,m){
return e.x>f+
j||e.x<f||e.y>g+m||e.y<g?!1:!0
},clear:function(){
ig.multitouchInput.clear()
},_supportsLocalStorage:function(){
try{
return localStorage.setItem("test","test"),localStorage.removeItem("test"),this.localStorageSupport="localStorage"in window&&null!==window.localStorage
}catch(e){
return this.localStorageSupport
}
},storageIsSet:function(e){
return"function"===typeof this.storage.isSet?this.storage.isSet(e):null
},storageGet:function(e){
return"function"===typeof this.storage.get?this.storage.get(e):null
},storageSet:function(e,
f){
return"function"===typeof this.storage.set?this.storage.set(e,f):null
},assert:function(e,f,g){
if(f!==g)throw"actualValue:"+f+" not equal to testValue:"+g+" at "+e;

}
})
});
ig.baked=!0;

ig.module("plugins.secure-ls").defines(function(){
(function(){
var e=function(){
var e=[function(e,f,g){
function j(e){
return e&&e.__esModule?e:{
"default":e
}
}Object.defineProperty(f,"__esModule",{
value:!0
});
var l=g(1),r=j(l),l=g(2),p=j(l),l=g(8),u=j(l),l=g(9),v=j(l),l=g(10),y=j(l),l=g(11),x=j(l),l=g(16),A=j(l),l=g(17),F=j(l);
g=g(18);
var I=j(g),J=function(e){
if(!(this instanceof J))throw new TypeError("Cannot call a class as a function");
e=e||{

};
this._name="secure-ls";
this.utils=r["default"];
this.constants=
p["default"];
this.Base64=v["default"];
this.LZString=y["default"];
this.AES=x["default"];
this.DES=A["default"];
this.RABBIT=F["default"];
this.RC4=I["default"];
this.enc=u["default"];
this.config={
isCompression:!0,encodingType:p["default"].EncrytionTypes.BASE64,encryptionSecret:e.encryptionSecret,encryptionNamespace:e.encryptionNamespace
};
this.config.isCompression="undefined"==typeof e.isCompression||e.isCompression;
this.config.encodingType="undefined"!=typeof e.encodingType||""===e.encodingType?e.encodingType.toLowerCase():
p["default"].EncrytionTypes.BASE64;
this.ls=localStorage;
this.init()
};
g=[{
key:"init",value:function(){
var e=this.getMetaData();
this.WarningEnum=this.constants.WarningEnum;
this.WarningTypes=this.constants.WarningTypes;
this.EncrytionTypes=this.constants.EncrytionTypes;
this._isBase64=this._isBase64EncryptionType();
this._isAES=this._isAESEncryptionType();
this._isDES=this._isDESEncryptionType();
this._isRabbit=this._isRabbitEncryptionType();
this._isRC4=this._isRC4EncryptionType();
this._isCompression=this._isDataCompressionEnabled();

this.utils.allKeys=e.keys||this.resetAllKeys()
}
},{
key:"_isBase64EncryptionType",value:function(){
return v["default"]&&("undefined"==typeof this.config.encodingType||this.config.encodingType===this.constants.EncrytionTypes.BASE64)
}
},{
key:"_isAESEncryptionType",value:function(){
return x["default"]&&this.config.encodingType===this.constants.EncrytionTypes.AES
}
},{
key:"_isDESEncryptionType",value:function(){
return A["default"]&&this.config.encodingType===this.constants.EncrytionTypes.DES
}
},{
key:"_isRabbitEncryptionType",
value:function(){
return F["default"]&&this.config.encodingType===this.constants.EncrytionTypes.RABBIT
}
},{
key:"_isRC4EncryptionType",value:function(){
return I["default"]&&this.config.encodingType===this.constants.EncrytionTypes.RC4
}
},{
key:"_isDataCompressionEnabled",value:function(){
return this.config.isCompression
}
},{
key:"getEncryptionSecret",value:function(e){
var f=this.getMetaData();
(e=this.utils.getObjectFromKey(f.keys,e))&&(this._isAES||this._isDES||this._isRabbit||this._isRC4)&&("undefined"==
typeof this.config.encryptionSecret?(this.utils.encryptionSecret=e.s,this.utils.encryptionSecret||(this.utils.encryptionSecret=this.utils.generateSecretKey(),this.setMetaData())):this.utils.encryptionSecret=this.config.encryptionSecret||e.s||"")
}
},{
key:"get",value:function(e,f){
var g="",j="",l=void 0,m=void 0,g=void 0;
if(!this.utils.is(e))return this.utils.warn(this.WarningEnum.KEY_NOT_PROVIDED),j;
if(g=this.getDataFromLocalStorage(e),!g)return j;
l=g;
(this._isCompression||f)&&(l=y["default"].decompressFromUTF16(g));

g=l;
this._isBase64||f?g=v["default"].decode(l):(this.getEncryptionSecret(e),this._isAES?m=x["default"].decrypt(l.toString(),this.utils.encryptionSecret):this._isDES?m=A["default"].decrypt(l.toString(),this.utils.encryptionSecret):this._isRabbit?m=F["default"].decrypt(l.toString(),this.utils.encryptionSecret):this._isRC4&&(m=I["default"].decrypt(l.toString(),this.utils.encryptionSecret)),m&&(g=m.toString(u["default"]._Utf8)));
try{
j=JSON.parse(g)
}catch(n){
throw Error("Could not parse JSON");

}return j
}
},
{
key:"getDataFromLocalStorage",value:function(e){
return this.ls.getItem(e,!0)
}
},{
key:"getAllKeys",value:function(){
var e=this.getMetaData();
return this.utils.extractKeyNames(e)||[]
}
},{
key:"set",value:function(e,f){
var g="";
return this.utils.is(e)?(this.getEncryptionSecret(e),String(e)!==String(this.utils.metaKey)&&(this.utils.isKeyPresent(e)||(this.utils.addToKeysList(e),this.setMetaData())),g=this.processData(f),void this.setDataToLocalStorage(e,g)):void this.utils.warn(this.WarningEnum.KEY_NOT_PROVIDED)
}
},
{
key:"setDataToLocalStorage",value:function(e,f){
this.ls.setItem(e,f)
}
},{
key:"remove",value:function(e){
return this.utils.is(e)?e===this.utils.metaKey&&this.getAllKeys().length?void this.utils.warn(this.WarningEnum.META_KEY_REMOVE):(this.utils.isKeyPresent(e)&&(this.utils.removeFromKeysList(e),this.setMetaData()),void this.ls.removeItem(e)):void this.utils.warn(this.WarningEnum.KEY_NOT_PROVIDED)
}
},{
key:"removeAll",value:function(){
for(var e=void 0,f=void 0,e=this.getAllKeys(),f=0;
f<e.length;
f++)this.ls.removeItem(e[f]);

this.ls.removeItem(this.utils.metaKey);
this.resetAllKeys()
}
},{
key:"clear",value:function(){
this.ls.clear();
this.resetAllKeys()
}
},{
key:"resetAllKeys",value:function(){
return this.utils.allKeys=[],[]
}
},{
key:"processData",value:function(e,f){
if(null===e||void 0===e||""===e)return"";
var g=void 0,j=void 0,l=void 0;
try{
g=JSON.stringify(e)
}catch(m){
throw Error("Could not stringify data.");

}return j=g,this._isBase64||f?j=v["default"].encode(g):(this._isAES?j=x["default"].encrypt(g,this.utils.encryptionSecret):
this._isDES?j=A["default"].encrypt(g,this.utils.encryptionSecret):this._isRabbit?j=F["default"].encrypt(g,this.utils.encryptionSecret):this._isRC4&&(j=I["default"].encrypt(g,this.utils.encryptionSecret)),j=j&&j.toString()),l=j,(this._isCompression||f)&&(l=y["default"].compressToUTF16(j)),l
}
},{
key:"setMetaData",value:function(){
var e=this.processData({
keys:this.utils.allKeys
},!0);
this.setDataToLocalStorage(this.getMetaKey(),e)
}
},{
key:"getMetaData",value:function(){
return this.get(this.getMetaKey(),
!0)||{

}
}
},{
key:"getMetaKey",value:function(){
return this.utils.metaKey+(this.config.encryptionNamespace?"__"+this.config.encryptionNamespace:"")
}
}];
for(var l=J.prototype,H=0;
H<g.length;
H++){
var O=g[H];
O.enumerable=O.enumerable||!1;
O.configurable=!0;
"value"in O&&(O.writable=!0);
Object.defineProperty(l,O.key,O)
}f["default"]=J;
e.exports=f["default"]
},function(e,f,g){
function j(e){
return e&&e.__esModule?e:{
"default":e
}
}f=g(2);
var l=j(f);
f=g(3);
var r=j(f);
g=g(4);
var p=j(g);
e.exports={
metaKey:"_secure__ls__metadata",
encryptionSecret:"",secretPhrase:"s3cr3t$#@135^&*246",allKeys:[],is:function(e){
return!!e
},warn:function(e){
e=e?e:l["default"].WarningEnum.DEFAULT_TEXT;
console.warn(l["default"].WarningTypes[e])
},generateSecretKey:function(){
var e=r["default"].random(16);
return(e=(0,p["default"])(this.secretPhrase,e,{
keySize:4
}))&&e.toString()
},getObjectFromKey:function(e,f){
if(!e||!e.length)return{

};
for(var g=void 0,j={

},g=0;
g<e.length;
g++)if(e[g].k===f){
j=e[g];
break
}return j
},extractKeyNames:function(e){
return e&&
e.keys&&e.keys.length?e.keys.map(function(e){
return e.k
}):[]
},getAllKeys:function(){
return this.allKeys
},isKeyPresent:function(e){
for(var f=!1,g=0;
g<this.allKeys.length;
g++)if(String(this.allKeys[g].k)===String(e)){
f=!0;
break
}return f
},addToKeysList:function(e){
this.allKeys.push({
k:e,s:this.encryptionSecret
})
},removeFromKeysList:function(e){
for(var f=void 0,g=-1,f=0;
f<this.allKeys.length;
f++)if(this.allKeys[f].k===e){
g=f;
break
}return-1!==g&&this.allKeys.splice(g,1),g
}
}
},function(e){
var f={
KEY_NOT_PROVIDED:"keyNotProvided",
META_KEY_REMOVE:"metaKeyRemove",DEFAULT_TEXT:"defaultText"
},g={

};
g[f.KEY_NOT_PROVIDED]="Secure LS: Key not provided. Aborting operation!";
g[f.META_KEY_REMOVE]="Secure LS: Meta key can not be removed\nunless all keys created by Secure LS are removed!";
g[f.DEFAULT_TEXT]="Unexpected output";
e.exports={
WarningEnum:f,WarningTypes:g,EncrytionTypes:{
BASE64:"base64",AES:"aes",DES:"des",RABBIT:"rabbit",RC4:"rc4"
}
}
},function(e){
e.exports={
random:function(e){
for(var f,g=[],j=function(e){
var f=987654321;
return function(){
f=
36969*(65535&f)+(f>>16)&4294967295;
e=18E3*(65535&e)+(e>>16)&4294967295;
var g=(f<<16)+e&4294967295;
return g/=4294967296,g+=0.5,g*(0.5<Math.random()?1:-1)
}
},m=0;
m<e;
m+=4){
var p=j(4294967296*(f||Math.random()));
f=987654071*p();
g.push(4294967296*p()|0)
}return new this.Set(g,e)
},Set:function(e,f){
e=this.words=e||[];
void 0!==f?this.sigBytes=f:this.sigBytes=8*e.length
}
}
},function(e,f,g){
f=g(5);
g(6);
g(7);
var j=f.lib;
g=j.Base;
var l=j.WordArray,j=f.algo,r=j.HMAC,p=j.PBKDF2=g.extend({
cfg:g.extend({
keySize:4,
hasher:j.SHA1,iterations:1
}),init:function(e){
this.cfg=this.cfg.extend(e)
},compute:function(e,f){
for(var g=this.cfg,j=r.create(g.hasher,e),m=l.create(),n=l.create([1]),p=m.words,s=n.words,t=g.keySize,g=g.iterations;
p.length<t;
){
var O=j.update(f).finalize(n);
j.reset();
for(var P=O.words,K=P.length,V=O,Z=1;
Z<g;
Z++){
V=j.finalize(V);
j.reset();
for(var S=V.words,M=0;
M<K;
M++)P[M]^=S[M]
}m.concat(O);
s[0]++
}return m.sigBytes=4*t,m
}
});
f.PBKDF2=function(e,f,g){
return p.create(g).compute(e,f)
};
e.exports=f.PBKDF2;

!0
},function(e){
var f;
if(!f){
var g=Math;
if(!(f=Object.create)){
var j=function(){

};
f=function(e){
var f;
return j.prototype=e,f=new j,j.prototype=null,f
}
}var l=f;
f={

};
var r=f.lib={

},p=r.Base={
extend:function(e){
var f=l(this);
return e&&f.mixIn(e),f.hasOwnProperty("init")&&this.init!==f.init||(f.init=function(){
f.$super.init.apply(this,arguments)
}),f.init.prototype=f,f.$super=this,f
},create:function(){
var e=this.extend();
return e.init.apply(e,arguments),e
},init:function(){

},mixIn:function(e){
for(var f in e)e.hasOwnProperty(f)&&
(this[f]=e[f]);
e.hasOwnProperty("toString")&&(this.toString=e.toString)
},clone:function(){
return this.init.prototype.extend(this)
}
},u=r.WordArray=p.extend({
init:function(e,f){
e=this.words=e||[];
void 0!=f?this.sigBytes=f:this.sigBytes=4*e.length
},toString:function(e){
return(e||y).stringify(this)
},concat:function(e){
var f=this.words,g=e.words,j=this.sigBytes;
e=e.sigBytes;
if(this.clamp(),j%4)for(var l=0;
l<e;
l++)f[j+l>>>2]|=(g[l>>>2]>>>24-8*(l%4)&255)<<24-8*((j+l)%4);
else for(l=0;
l<e;
l+=4)f[j+l>>>2]=
g[l>>>2];
return this.sigBytes+=e,this
},clamp:function(){
var e=this.words,f=this.sigBytes;
e[f>>>2]&=4294967295<<32-8*(f%4);
e.length=g.ceil(f/4)
},clone:function(){
var e=p.clone.call(this);
return e.words=this.words.slice(0),e
},random:function(e){
for(var f,j=[],l=function(e){
var f=987654321;
return function(){
f=36969*(65535&f)+(f>>16)&4294967295;
e=18E3*(65535&e)+(e>>16)&4294967295;
var j=(f<<16)+e&4294967295;
return j/=4294967296,j+=0.5,j*(0.5<g.random()?1:-1)
}
},m=0;
m<e;
m+=4){
var n=l(4294967296*(f||g.random()));

f=987654071*n();
j.push(4294967296*n()|0)
}return new u.init(j,e)
}
}),v=f.enc={

},y=v.Hex={
stringify:function(e){
var f=e.words;
e=e.sigBytes;
for(var g=[],j=0;
j<e;
j++){
var l=f[j>>>2]>>>24-8*(j%4)&255;
g.push((l>>>4).toString(16));
g.push((15&l).toString(16))
}return g.join("")
},parse:function(e){
for(var f=e.length,g=[],j=0;
j<f;
j+=2)g[j>>>3]|=parseInt(e.substr(j,2),16)<<24-4*(j%8);
return new u.init(g,f/2)
}
},x=v.Latin1={
stringify:function(e){
var f=e.words;
e=e.sigBytes;
for(var g=[],j=0;
j<e;
j++)g.push(String.fromCharCode(f[j>>>
2]>>>24-8*(j%4)&255));
return g.join("")
},parse:function(e){
for(var f=e.length,g=[],j=0;
j<f;
j++)g[j>>>2]|=(255&e.charCodeAt(j))<<24-8*(j%4);
return new u.init(g,f)
}
},A=v.Utf8={
stringify:function(e){
try{
return decodeURIComponent(escape(x.stringify(e)))
}catch(f){
throw Error("Malformed UTF-8 data");

}
},parse:function(e){
return x.parse(unescape(encodeURIComponent(e)))
}
},F=r.BufferedBlockAlgorithm=p.extend({
reset:function(){
this._data=new u.init;
this._nDataBytes=0
},_append:function(e){
"string"==typeof e&&
(e=A.parse(e));
this._data.concat(e);
this._nDataBytes+=e.sigBytes
},_process:function(e){
var f=this._data,j=f.words,l=f.sigBytes,m=this.blockSize,n=l/(4*m),n=e?g.ceil(n):g.max((0|n)-this._minBufferSize,0);
e=n*m;
l=g.min(4*e,l);
if(e){
for(var p=0;
p<e;
p+=m)this._doProcessBlock(j,p);
p=j.splice(0,e);
f.sigBytes-=l
}return new u.init(p,l)
},clone:function(){
var e=p.clone.call(this);
return e._data=this._data.clone(),e
},_minBufferSize:0
}),I=(r.Hasher=F.extend({
cfg:p.extend(),init:function(e){
this.cfg=this.cfg.extend(e);

this.reset()
},reset:function(){
F.reset.call(this);
this._doReset()
},update:function(e){
return this._append(e),this._process(),this
},finalize:function(e){
e&&this._append(e);
return this._doFinalize()
},blockSize:16,_createHelper:function(e){
return function(f,g){
return(new e.init(g)).finalize(f)
}
},_createHmacHelper:function(e){
return function(f,g){
return(new I.HMAC.init(e,g)).finalize(f)
}
}
}),f.algo={

})
}e.exports=f;
!0
},function(e,f,g){
f=g(5);
g=f.lib;
var j=g.WordArray,l=g.Hasher,r=[];
g=f.algo.SHA1=l.extend({
_doReset:function(){
this._hash=
new j.init([1732584193,4023233417,2562383102,271733878,3285377520])
},_doProcessBlock:function(e,f){
for(var g=this._hash.words,j=g[0],l=g[1],m=g[2],n=g[3],s=g[4],t=0;
80>t;
t++){
if(16>t)r[t]=0|e[f+t];
else{
var H=r[t-3]^r[t-8]^r[t-14]^r[t-16];
r[t]=H<<1|H>>>31
}H=(j<<5|j>>>27)+s+r[t];
H+=20>t?(l&m|~l&n)+1518500249:40>t?(l^m^n)+1859775393:60>t?(l&m|l&n|m&n)-1894007588:(l^m^n)-899497514;
s=n;
n=m;
m=l<<30|l>>>2;
l=j;
j=H
}g[0]=g[0]+j|0;
g[1]=g[1]+l|0;
g[2]=g[2]+m|0;
g[3]=g[3]+n|0;
g[4]=g[4]+s|0
},_doFinalize:function(){
var e=
this._data,f=e.words,g=8*this._nDataBytes,j=8*e.sigBytes;
return f[j>>>5]|=128<<24-j%32,f[(j+64>>>9<<4)+14]=Math.floor(g/4294967296),f[(j+64>>>9<<4)+15]=g,e.sigBytes=4*f.length,this._process(),this._hash
},clone:function(){
var e=l.clone.call(this);
return e._hash=this._hash.clone(),e
}
});
f.SHA1=l._createHelper(g);
f.HmacSHA1=l._createHmacHelper(g);
e.exports=f.SHA1;
!0
},function(e,f,g){
f=g(5);
var j=f.enc.Utf8;
f.algo.HMAC=f.lib.Base.extend({
init:function(e,f){
e=this._hasher=new e.init;
"string"==typeof f&&
(f=j.parse(f));
var g=e.blockSize,m=4*g;
f.sigBytes>m&&(f=e.finalize(f));
f.clamp();
for(var n=this._oKey=f.clone(),s=this._iKey=f.clone(),x=n.words,A=s.words,F=0;
F<g;
F++)x[F]^=1549556828,A[F]^=909522486;
n.sigBytes=s.sigBytes=m;
this.reset()
},reset:function(){
var e=this._hasher;
e.reset();
e.update(this._iKey)
},update:function(e){
return this._hasher.update(e),this
},finalize:function(e){
var f=this._hasher;
e=f.finalize(e);
f.reset();
return f.finalize(this._oKey.clone().concat(e))
}
});
!0;
e.exports=void 0;
!0
},
function(e){
var f={
Latin1:{
stringify:function(e){
var f=e.words;
e=e.sigBytes;
for(var g=[],j=void 0,m=void 0,j=0;
j<e;
j++)m=f[j>>>2]>>>24-8*(j%4)&255,g.push(String.fromCharCode(m));
return g.join("")
}
},_Utf8:{
stringify:function(e){
try{
return decodeURIComponent(escape(f.Latin1.stringify(e)))
}catch(g){
throw Error("Malformed UTF-8 data");

}
}
}
};
e.exports=f
},function(e){
var f={
_keyStr:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",encode:function(e){
var g="",j=void 0,m=void 0,p=void 0,
u=void 0,v=void 0,y=void 0,x=0;
for(e=f._utf8Encode(e);
x<e.length;
)j=e.charCodeAt(x++),m=e.charCodeAt(x++),p=e.charCodeAt(x++),u=j>>2,j=(3&j)<<4|m>>4,v=(15&m)<<2|p>>6,y=63&p,isNaN(m)?v=y=64:isNaN(p)&&(y=64),g=g+this._keyStr.charAt(u)+this._keyStr.charAt(j)+this._keyStr.charAt(v)+this._keyStr.charAt(y);
return g
},decode:function(e){
var g="",j=void 0,m=void 0,p=void 0,u=void 0,v=void 0,y=0;
for(e=e.replace(/[^A-Za-z0-9\+\/\=]/g,"");
y<e.length;
)j=this._keyStr.indexOf(e.charAt(y++)),m=this._keyStr.indexOf(e.charAt(y++)),
u=this._keyStr.indexOf(e.charAt(y++)),v=this._keyStr.indexOf(e.charAt(y++)),j=j<<2|m>>4,m=(15&m)<<4|u>>2,p=(3&u)<<6|v,g+=String.fromCharCode(j),64!==u&&(g+=String.fromCharCode(m)),64!==v&&(g+=String.fromCharCode(p));
return f._utf8Decode(g)
},_utf8Encode:function(e){
e=e.replace(/\r\n/g,"\n");
for(var f="",g=0;
g<e.length;
g++){
var j=e.charCodeAt(g);
128>j?f+=String.fromCharCode(j):127<j&&2048>j?(f+=String.fromCharCode(j>>6|192),f+=String.fromCharCode(63&j|128)):(f+=String.fromCharCode(j>>12|224),f+=String.fromCharCode(j>>
6&63|128),f+=String.fromCharCode(63&j|128))
}return f
},_utf8Decode:function(e){
for(var f="",g=0,j=void 0,m=void 0,n=void 0,m=0;
g<e.length;
)j=e.charCodeAt(g),128>j?(f+=String.fromCharCode(j),g++):191<j&&224>j?(m=e.charCodeAt(g+1),f+=String.fromCharCode((31&j)<<6|63&m),g+=2):(m=e.charCodeAt(g+1),n=e.charCodeAt(g+2),f+=String.fromCharCode((15&j)<<12|(63&m)<<6|63&n),g+=3);
return f
}
};
e.exports=f
},function(e,f,g){
var j,l=function(e,f){
if(!p[e]){
p[e]={

};
for(var g=0;
g<e.length;
g++)p[e][e.charAt(g)]=g
}return p[e][f]
},
r=String.fromCharCode,p={

},u={
compressToBase64:function(e){
if(null==e)return"";
e=u._compress(e,6,function(e){
return"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=".charAt(e)
});
switch(e.length%4){
default:case 0:return e;
case 1:return e+"===";
case 2:return e+"==";
case 3:return e+"="
}
},decompressFromBase64:function(e){
return null==e?"":""==e?null:u._decompress(e.length,32,function(f){
return l("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",e.charAt(f))
})
},compressToUTF16:function(e){
return null==
e?"":u._compress(e,15,function(e){
return r(e+32)
})+" "
},decompressFromUTF16:function(e){
return null==e?"":""==e?null:u._decompress(e.length,16384,function(f){
return e.charCodeAt(f)-32
})
},compressToUint8Array:function(e){
e=u.compress(e);
for(var f=new Uint8Array(2*e.length),g=0,j=e.length;
g<j;
g++){
var l=e.charCodeAt(g);
f[2*g]=l>>>8;
f[2*g+1]=l%256
}return f
},decompressFromUint8Array:function(e){
if(null===e||void 0===e)return u.decompress(e);
for(var f=Array(e.length/2),g=0,j=f.length;
g<j;
g++)f[g]=256*
e[2*g]+e[2*g+1];
var l=[];
return f.forEach(function(e){
l.push(r(e))
}),u.decompress(l.join(""))
},compressToEncodedURIComponent:function(e){
return null==e?"":u._compress(e,6,function(e){
return"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-$".charAt(e)
})
},decompressFromEncodedURIComponent:function(e){
return null==e?"":""==e?null:(e=e.replace(/ /g,"+"),u._decompress(e.length,32,function(f){
return l("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-$",e.charAt(f))
}))
},compress:function(e){
return u._compress(e,
16,function(e){
return r(e)
})
},_compress:function(e,f,g){
if(null==e)return"";
var j,l,m,n={

},p={

},r="",s="",u="",t=2,Z=3,S=2,M=[],B=0,L=0;
for(m=0;
m<e.length;
m+=1)if(r=e.charAt(m),Object.prototype.hasOwnProperty.call(n,r)||(n[r]=Z++,p[r]=!0),s=u+r,Object.prototype.hasOwnProperty.call(n,s))u=s;
else{
if(Object.prototype.hasOwnProperty.call(p,u)){
if(256>u.charCodeAt(0)){
for(j=0;
j<S;
j++)B<<=1,L==f-1?(L=0,M.push(g(B)),B=0):L++;
l=u.charCodeAt(0);
for(j=0;
8>j;
j++)B=B<<1|1&l,L==f-1?(L=0,M.push(g(B)),B=0):L++,
l>>=1
}else{
l=1;
for(j=0;
j<S;
j++)B=B<<1|l,L==f-1?(L=0,M.push(g(B)),B=0):L++,l=0;
l=u.charCodeAt(0);
for(j=0;
16>j;
j++)B=B<<1|1&l,L==f-1?(L=0,M.push(g(B)),B=0):L++,l>>=1
}t--;
0==t&&(t=Math.pow(2,S),S++);
delete p[u]
}else{
l=n[u];
for(j=0;
j<S;
j++)B=B<<1|1&l,L==f-1?(L=0,M.push(g(B)),B=0):L++,l>>=1
}t--;
0==t&&(t=Math.pow(2,S),S++);
n[s]=Z++;
u=String(r)
}if(""!==u){
if(Object.prototype.hasOwnProperty.call(p,u)){
if(256>u.charCodeAt(0)){
for(j=0;
j<S;
j++)B<<=1,L==f-1?(L=0,M.push(g(B)),B=0):L++;
l=u.charCodeAt(0);
for(j=
0;
8>j;
j++)B=B<<1|1&l,L==f-1?(L=0,M.push(g(B)),B=0):L++,l>>=1
}else{
l=1;
for(j=0;
j<S;
j++)B=B<<1|l,L==f-1?(L=0,M.push(g(B)),B=0):L++,l=0;
l=u.charCodeAt(0);
for(j=0;
16>j;
j++)B=B<<1|1&l,L==f-1?(L=0,M.push(g(B)),B=0):L++,l>>=1
}t--;
0==t&&(t=Math.pow(2,S),S++);
delete p[u]
}else{
l=n[u];
for(j=0;
j<S;
j++)B=B<<1|1&l,L==f-1?(L=0,M.push(g(B)),B=0):L++,l>>=1
}t--;
0==t&&(Math.pow(2,S),S++)
}l=2;
for(j=0;
j<S;
j++)B=B<<1|1&l,L==f-1?(L=0,M.push(g(B)),B=0):L++,l>>=1;
for(;
){
if(B<<=1,L==f-1){
M.push(g(B));
break
}L++
}return M.join("")
},
decompress:function(e){
return null==e?"":""==e?null:u._decompress(e.length,32768,function(f){
return e.charCodeAt(f)
})
},_decompress:function(e,f,g){
var j,l,m,n,p,s,u=[],t=4,V=4,Z=3,S=[],M=g(0),B=f,L=1;
for(j=0;
3>j;
j+=1)u[j]=j;
l=0;
n=Math.pow(2,2);
for(p=1;
p!=n;
)m=M&B,B>>=1,0==B&&(B=f,M=g(L++)),l|=(0<m?1:0)*p,p<<=1;
switch(l){
case 0:l=0;
n=Math.pow(2,8);
for(p=1;
p!=n;
)m=M&B,B>>=1,0==B&&(B=f,M=g(L++)),l|=(0<m?1:0)*p,p<<=1;
s=r(l);
break;
case 1:l=0;
n=Math.pow(2,16);
for(p=1;
p!=n;
)m=M&B,B>>=1,0==B&&(B=f,M=g(L++)),
l|=(0<m?1:0)*p,p<<=1;
s=r(l);
break;
case 2:return""
}j=u[3]=s;
for(S.push(s);
){
if(L>e)return"";
l=0;
n=Math.pow(2,Z);
for(p=1;
p!=n;
)m=M&B,B>>=1,0==B&&(B=f,M=g(L++)),l|=(0<m?1:0)*p,p<<=1;
switch(s=l){
case 0:l=0;
n=Math.pow(2,8);
for(p=1;
p!=n;
)m=M&B,B>>=1,0==B&&(B=f,M=g(L++)),l|=(0<m?1:0)*p,p<<=1;
u[V++]=r(l);
s=V-1;
t--;
break;
case 1:l=0;
n=Math.pow(2,16);
for(p=1;
p!=n;
)m=M&B,B>>=1,0==B&&(B=f,M=g(L++)),l|=(0<m?1:0)*p,p<<=1;
u[V++]=r(l);
s=V-1;
t--;
break;
case 2:return S.join("")
}if(0==t&&(t=Math.pow(2,Z),Z++),u[s])l=
u[s];
else{
if(s!==V)return null;
l=j+j.charAt(0)
}S.push(l);
u[V++]=j+l.charAt(0);
t--;
j=l;
0==t&&(t=Math.pow(2,Z),Z++)
}
}
};
j=u;
f=function(){
return j
}.call(f,g,f,e);
!(void 0!==f&&(e.exports=f))
},function(e,f,g){
f=g(5);
g(12);
g(13);
g(14);
g(15);
g=f.lib.BlockCipher;
for(var j=f.algo,l=[],r=[],p=[],u=[],v=[],y=[],x=[],A=[],F=[],I=[],J=[],H=0;
256>H;
H++)128>H?J[H]=H<<1:J[H]=H<<1^283;
for(var O=0,P=0,H=0;
256>H;
H++){
var K=P^P<<1^P<<2^P<<3^P<<4,K=K>>>8^255&K^99;
l[O]=K;
r[K]=O;
var V=J[O],Z=J[V],S=J[Z],M=257*J[K]^16843008*
K;
p[O]=M<<24|M>>>8;
u[O]=M<<16|M>>>16;
v[O]=M<<8|M>>>24;
y[O]=M;
M=16843009*S^65537*Z^257*V^16843008*O;
x[K]=M<<24|M>>>8;
A[K]=M<<16|M>>>16;
F[K]=M<<8|M>>>24;
I[K]=M;
O?(O=V^J[J[J[S^V]]],P^=J[J[P]]):O=P=1
}!0;
var B=[0,1,2,4,8,16,32,64,128,27,54],j=j.AES=g.extend({
_doReset:function(){
if(!this._nRounds||this._keyPriorReset!==this._key){
for(var e=this._keyPriorReset=this._key,f=e.words,g=e.sigBytes/4,e=4*((this._nRounds=g+6)+1),j=this._keySchedule=[],m=0;
m<e;
m++)if(m<g)j[m]=f[m];
else{
var n=j[m-1];
m%g?6<g&&4==
m%g&&(n=l[n>>>24]<<24|l[n>>>16&255]<<16|l[n>>>8&255]<<8|l[255&n]):(n=n<<8|n>>>24,n=l[n>>>24]<<24|l[n>>>16&255]<<16|l[n>>>8&255]<<8|l[255&n],n^=B[m/g|0]<<24);
j[m]=j[m-g]^n
}f=this._invKeySchedule=[];
for(g=0;
g<e;
g++)m=e-g,n=g%4?j[m]:j[m-4],4>g||4>=m?f[g]=n:f[g]=x[l[n>>>24]]^A[l[n>>>16&255]]^F[l[n>>>8&255]]^I[l[255&n]]
}
},encryptBlock:function(e,f){
this._doCryptBlock(e,f,this._keySchedule,p,u,v,y,l)
},decryptBlock:function(e,f){
var g=e[f+1];
e[f+1]=e[f+3];
e[f+3]=g;
this._doCryptBlock(e,f,this._invKeySchedule,
x,A,F,I,r);
g=e[f+1];
e[f+1]=e[f+3];
e[f+3]=g
},_doCryptBlock:function(e,f,g,j,l,m,n,p){
for(var r=this._nRounds,u=e[f]^g[0],s=e[f+1]^g[1],v=e[f+2]^g[2],t=e[f+3]^g[3],x=4,y=1;
y<r;
y++)var H=j[u>>>24]^l[s>>>16&255]^m[v>>>8&255]^n[255&t]^g[x++],I=j[s>>>24]^l[v>>>16&255]^m[t>>>8&255]^n[255&u]^g[x++],F=j[v>>>24]^l[t>>>16&255]^m[u>>>8&255]^n[255&s]^g[x++],t=j[t>>>24]^l[u>>>16&255]^m[s>>>8&255]^n[255&v]^g[x++],u=H,s=I,v=F;
H=(p[u>>>24]<<24|p[s>>>16&255]<<16|p[v>>>8&255]<<8|p[255&t])^g[x++];
I=(p[s>>>24]<<24|p[v>>>
16&255]<<16|p[t>>>8&255]<<8|p[255&u])^g[x++];
F=(p[v>>>24]<<24|p[t>>>16&255]<<16|p[u>>>8&255]<<8|p[255&s])^g[x++];
t=(p[t>>>24]<<24|p[u>>>16&255]<<16|p[s>>>8&255]<<8|p[255&v])^g[x++];
e[f]=H;
e[f+1]=I;
e[f+2]=F;
e[f+3]=t
},keySize:8
});
f.AES=g._createHelper(j);
e.exports=f.AES;
!0
},function(e,f,g){
f=g(5);
var j=f.lib.WordArray;
f.enc.Base64={
stringify:function(e){
var f=e.words,g=e.sigBytes,j=this._map;
e.clamp();
e=[];
for(var m=0;
m<g;
m+=3)for(var n=(f[m>>>2]>>>24-8*(m%4)&255)<<16|(f[m+1>>>2]>>>24-8*((m+1)%4)&255)<<
8|f[m+2>>>2]>>>24-8*((m+2)%4)&255,s=0;
4>s&&m+0.75*s<g;
s++)e.push(j.charAt(n>>>6*(3-s)&63));
if(f=j.charAt(64))for(;
e.length%4;
)e.push(f);
return e.join("")
},parse:function(e){
var f=e.length,g=this._map,m=this._reverseMap;
if(!m)for(var m=this._reverseMap=[],n=0;
n<g.length;
n++)m[g.charCodeAt(n)]=n;
if(g=g.charAt(64))g=e.indexOf(g),-1!==g&&(f=g);
for(var g=[],s=n=0;
s<f;
s++)if(s%4){
var x=m[e.charCodeAt(s-1)]<<2*(s%4),A=m[e.charCodeAt(s)]>>>6-2*(s%4);
g[n>>>2]|=(x|A)<<24-8*(n%4);
n++
}return j.create(g,n)
},_map:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/="
};

e.exports=f.enc.Base64;
!0
},function(e,f,g){
f=g(5);
var j=Math,l=function(e,f,g,j,l,m,n){
e=e+(f&g|~f&j)+l+n;
return(e<<m|e>>>32-m)+f
},r=function(e,f,g,j,l,m,n){
e=e+(f&j|g&~j)+l+n;
return(e<<m|e>>>32-m)+f
},p=function(e,f,g,j,l,m,n){
e=e+(f^g^j)+l+n;
return(e<<m|e>>>32-m)+f
},u=function(e,f,g,j,l,m,n){
e=e+(g^(f|~j))+l+n;
return(e<<m|e>>>32-m)+f
};
g=f.lib;
var v=g.WordArray,y=g.Hasher;
g=f.algo;
for(var x=[],A=0;
64>A;
A++)x[A]=4294967296*j.abs(j.sin(A+1))|0;
!0;
g=g.MD5=y.extend({
_doReset:function(){
this._hash=new v.init([1732584193,
4023233417,2562383102,271733878])
},_doProcessBlock:function(e,f){
for(var g=0;
16>g;
g++){
var j=f+g,m=e[j];
e[j]=16711935&(m<<8|m>>>24)|4278255360&(m<<24|m>>>8)
}var g=this._hash.words,j=e[f+0],m=e[f+1],n=e[f+2],s=e[f+3],v=e[f+4],t=e[f+5],y=e[f+6],A=e[f+7],B=e[f+8],L=e[f+9],ma=e[f+10],z=e[f+11],na=e[f+12],ea=e[f+13],va=e[f+14],Y=e[f+15],C=g[0],G=g[1],D=g[2],E=g[3],C=l(C,G,D,E,j,7,x[0]),E=l(E,C,G,D,m,12,x[1]),D=l(D,E,C,G,n,17,x[2]),G=l(G,D,E,C,s,22,x[3]),C=l(C,G,D,E,v,7,x[4]),E=l(E,C,G,D,t,12,x[5]),D=l(D,
E,C,G,y,17,x[6]),G=l(G,D,E,C,A,22,x[7]),C=l(C,G,D,E,B,7,x[8]),E=l(E,C,G,D,L,12,x[9]),D=l(D,E,C,G,ma,17,x[10]),G=l(G,D,E,C,z,22,x[11]),C=l(C,G,D,E,na,7,x[12]),E=l(E,C,G,D,ea,12,x[13]),D=l(D,E,C,G,va,17,x[14]),G=l(G,D,E,C,Y,22,x[15]),C=r(C,G,D,E,m,5,x[16]),E=r(E,C,G,D,y,9,x[17]),D=r(D,E,C,G,z,14,x[18]),G=r(G,D,E,C,j,20,x[19]),C=r(C,G,D,E,t,5,x[20]),E=r(E,C,G,D,ma,9,x[21]),D=r(D,E,C,G,Y,14,x[22]),G=r(G,D,E,C,v,20,x[23]),C=r(C,G,D,E,L,5,x[24]),E=r(E,C,G,D,va,9,x[25]),D=r(D,E,C,G,s,14,x[26]),G=r(G,D,E,
C,B,20,x[27]),C=r(C,G,D,E,ea,5,x[28]),E=r(E,C,G,D,n,9,x[29]),D=r(D,E,C,G,A,14,x[30]),G=r(G,D,E,C,na,20,x[31]),C=p(C,G,D,E,t,4,x[32]),E=p(E,C,G,D,B,11,x[33]),D=p(D,E,C,G,z,16,x[34]),G=p(G,D,E,C,va,23,x[35]),C=p(C,G,D,E,m,4,x[36]),E=p(E,C,G,D,v,11,x[37]),D=p(D,E,C,G,A,16,x[38]),G=p(G,D,E,C,ma,23,x[39]),C=p(C,G,D,E,ea,4,x[40]),E=p(E,C,G,D,j,11,x[41]),D=p(D,E,C,G,s,16,x[42]),G=p(G,D,E,C,y,23,x[43]),C=p(C,G,D,E,L,4,x[44]),E=p(E,C,G,D,na,11,x[45]),D=p(D,E,C,G,Y,16,x[46]),G=p(G,D,E,C,n,23,x[47]),C=u(C,G,
D,E,j,6,x[48]),E=u(E,C,G,D,A,10,x[49]),D=u(D,E,C,G,va,15,x[50]),G=u(G,D,E,C,t,21,x[51]),C=u(C,G,D,E,na,6,x[52]),E=u(E,C,G,D,s,10,x[53]),D=u(D,E,C,G,ma,15,x[54]),G=u(G,D,E,C,m,21,x[55]),C=u(C,G,D,E,B,6,x[56]),E=u(E,C,G,D,Y,10,x[57]),D=u(D,E,C,G,y,15,x[58]),G=u(G,D,E,C,ea,21,x[59]),C=u(C,G,D,E,v,6,x[60]),E=u(E,C,G,D,z,10,x[61]),D=u(D,E,C,G,n,15,x[62]),G=u(G,D,E,C,L,21,x[63]);
g[0]=g[0]+C|0;
g[1]=g[1]+G|0;
g[2]=g[2]+D|0;
g[3]=g[3]+E|0
},_doFinalize:function(){
var e=this._data,f=e.words,g=8*this._nDataBytes,
l=8*e.sigBytes;
f[l>>>5]|=128<<24-l%32;
var m=j.floor(g/4294967296);
f[(l+64>>>9<<4)+15]=16711935&(m<<8|m>>>24)|4278255360&(m<<24|m>>>8);
f[(l+64>>>9<<4)+14]=16711935&(g<<8|g>>>24)|4278255360&(g<<24|g>>>8);
e.sigBytes=4*(f.length+1);
this._process();
e=this._hash;
f=e.words;
for(g=0;
4>g;
g++)l=f[g],f[g]=16711935&(l<<8|l>>>24)|4278255360&(l<<24|l>>>8);
return e
},clone:function(){
var e=y.clone.call(this);
return e._hash=this._hash.clone(),e
}
});
f.MD5=y._createHelper(g);
f.HmacMD5=y._createHmacHelper(g);
e.exports=
f.MD5;
!0
},function(e,f,g){
f=g(5);
g(6);
g(7);
var j=f.lib;
g=j.Base;
var l=j.WordArray,j=f.algo,r=j.EvpKDF=g.extend({
cfg:g.extend({
keySize:4,hasher:j.MD5,iterations:1
}),init:function(e){
this.cfg=this.cfg.extend(e)
},compute:function(e,f){
for(var g=this.cfg,j=g.hasher.create(),m=l.create(),n=m.words,r=g.keySize,g=g.iterations;
n.length<r;
){
s&&j.update(s);
var s=j.update(e).finalize(f);
j.reset();
for(var t=1;
t<g;
t++)s=j.finalize(s),j.reset();
m.concat(s)
}return m.sigBytes=4*r,m
}
});
f.EvpKDF=function(e,f,g){
return r.create(g).compute(e,
f)
};
e.exports=f.EvpKDF;
!0
},function(e,f,g){
g=g(5);
if(!g.lib.Cipher){
f=g.lib;
var j=f.Base,l=f.WordArray,r=f.BufferedBlockAlgorithm,p=g.enc,u=(p.Utf8,p.Base64),v=g.algo.EvpKDF,y=f.Cipher=r.extend({
cfg:j.extend(),createEncryptor:function(e,f){
return this.create(this._ENC_XFORM_MODE,e,f)
},createDecryptor:function(e,f){
return this.create(this._DEC_XFORM_MODE,e,f)
},init:function(e,f,g){
this.cfg=this.cfg.extend(g);
this._xformMode=e;
this._key=f;
this.reset()
},reset:function(){
r.reset.call(this);
this._doReset()
},
process:function(e){
return this._append(e),this._process()
},finalize:function(e){
e&&this._append(e);
return this._doFinalize()
},keySize:4,ivSize:4,_ENC_XFORM_MODE:1,_DEC_XFORM_MODE:2,_createHelper:function(e){
return{
encrypt:function(f,g,j){
return("string"==typeof g?J:I).encrypt(e,f,g,j)
},decrypt:function(f,g,j){
return("string"==typeof g?J:I).decrypt(e,f,g,j)
}
}
}
}),p=(f.StreamCipher=y.extend({
_doFinalize:function(){
return this._process(!0)
},blockSize:1
}),g.mode={

}),x,A=function(e,f,g){
var j=this._iv;

j?this._iv=void 0:j=this._prevBlock;
for(var l=0;
l<g;
l++)e[f+l]^=j[l]
};
x=(f.BlockCipherMode=j.extend({
createEncryptor:function(e,f){
return this.Encryptor.create(e,f)
},createDecryptor:function(e,f){
return this.Decryptor.create(e,f)
},init:function(e,f){
this._cipher=e;
this._iv=f
}
})).extend();
x=(x.Encryptor=x.extend({
processBlock:function(e,f){
var g=this._cipher,j=g.blockSize;
A.call(this,e,f,j);
g.encryptBlock(e,f);
this._prevBlock=e.slice(f,f+j)
}
}),x.Decryptor=x.extend({
processBlock:function(e,f){
var g=
this._cipher,j=g.blockSize,l=e.slice(f,f+j);
g.decryptBlock(e,f);
A.call(this,e,f,j);
this._prevBlock=l
}
}),x);
p=p.CBC=x;
x=(g.pad={

}).Pkcs7={
pad:function(e,f){
for(var g=4*f,g=g-e.sigBytes%g,j=g<<24|g<<16|g<<8|g,m=[],n=0;
n<g;
n+=4)m.push(j);
g=l.create(m,g);
e.concat(g)
},unpad:function(e){
e.sigBytes-=255&e.words[e.sigBytes-1>>>2]
}
};
var F=(f.BlockCipher=y.extend({
cfg:y.cfg.extend({
mode:p,padding:x
}),reset:function(){
y.reset.call(this);
var e=this.cfg,f=e.iv,e=e.mode;
if(this._xformMode==this._ENC_XFORM_MODE)var g=
e.createEncryptor;
else g=e.createDecryptor,this._minBufferSize=1;
this._mode=g.call(e,this,f&&f.words)
},_doProcessBlock:function(e,f){
this._mode.processBlock(e,f)
},_doFinalize:function(){
var e=this.cfg.padding;
if(this._xformMode==this._ENC_XFORM_MODE){
e.pad(this._data,this.blockSize);
var f=this._process(!0)
}else f=this._process(!0),e.unpad(f);
return f
},blockSize:4
}),f.CipherParams=j.extend({
init:function(e){
this.mixIn(e)
},toString:function(e){
return(e||this.formatter).stringify(this)
}
})),p=(g.format=
{

}).OpenSSL={
stringify:function(e){
var f=e.ciphertext;
e=e.salt;
return(e?l.create([1398893684,1701076831]).concat(e).concat(f):f).toString(u)
},parse:function(e){
e=u.parse(e);
var f=e.words;
if(1398893684==f[0]&&1701076831==f[1]){
var g=l.create(f.slice(2,4));
f.splice(0,4);
e.sigBytes-=16
}return F.create({
ciphertext:e,salt:g
})
}
},I=f.SerializableCipher=j.extend({
cfg:j.extend({
format:p
}),encrypt:function(e,f,g,j){
j=this.cfg.extend(j);
var l=e.createEncryptor(g,j);
f=l.finalize(f);
l=l.cfg;
return F.create({
ciphertext:f,
key:g,iv:l.iv,algorithm:e,mode:l.mode,padding:l.padding,blockSize:e.blockSize,formatter:j.format
})
},decrypt:function(e,f,g,j){
j=this.cfg.extend(j);
f=this._parse(f,j.format);
return e.createDecryptor(g,j).finalize(f.ciphertext)
},_parse:function(e,f){
return"string"==typeof e?f.parse(e,this):e
}
});
g=(g.kdf={

}).OpenSSL={
execute:function(e,f,g,j){
j||(j=l.random(8));
e=v.create({
keySize:f+g
}).compute(e,j);
g=l.create(e.words.slice(f),4*g);
return e.sigBytes=4*f,F.create({
key:e,iv:g,salt:j
})
}
};
var J=f.PasswordBasedCipher=
I.extend({
cfg:I.cfg.extend({
kdf:g
}),encrypt:function(e,f,g,j){
j=this.cfg.extend(j);
g=j.kdf.execute(g,e.keySize,e.ivSize);
j.iv=g.iv;
e=I.encrypt.call(this,e,f,g.key,j);
return e.mixIn(g),e
},decrypt:function(e,f,g,j){
j=this.cfg.extend(j);
f=this._parse(f,j.format);
g=j.kdf.execute(g,e.keySize,e.ivSize,f.salt);
j.iv=g.iv;
return I.decrypt.call(this,e,f,g.key,j)
}
})
}e.exports=void 0;
!0
},function(e,f,g){
f=g(5);
g(12);
g(13);
g(14);
g(15);
var j=function(e,f){
var g=(this._lBlock>>>e^this._rBlock)&f;
this._rBlock^=g;

this._lBlock^=g<<e
},l=function(e,f){
var g=(this._rBlock>>>e^this._lBlock)&f;
this._lBlock^=g;
this._rBlock^=g<<e
};
g=f.lib;
var r=g.WordArray;
g=g.BlockCipher;
var p=f.algo,u=[57,49,41,33,25,17,9,1,58,50,42,34,26,18,10,2,59,51,43,35,27,19,11,3,60,52,44,36,63,55,47,39,31,23,15,7,62,54,46,38,30,22,14,6,61,53,45,37,29,21,13,5,28,20,12,4],v=[14,17,11,24,1,5,3,28,15,6,21,10,23,19,12,4,26,8,16,7,27,20,13,2,41,52,31,37,47,55,30,40,51,45,33,48,44,49,39,56,34,53,46,42,50,36,29,32],y=[1,2,4,6,8,10,12,14,15,17,19,
21,23,25,27,28],x=[{
"0":8421888,268435456:32768,536870912:8421378,805306368:2,1073741824:512,1342177280:8421890,1610612736:8389122,1879048192:8388608,2147483648:514,2415919104:8389120,2684354560:33280,2952790016:8421376,3221225472:32770,3489660928:8388610,3758096384:0,4026531840:33282,134217728:0,402653184:8421890,671088640:33282,939524096:32768,1207959552:8421888,1476395008:512,1744830464:8421378,2013265920:2,2281701376:8389120,2550136832:33280,2818572288:8421376,3087007744:8389122,3355443200:8388610,
3623878656:32770,3892314112:514,4160749568:8388608,1:32768,268435457:2,536870913:8421888,805306369:8388608,1073741825:8421378,1342177281:33280,1610612737:512,1879048193:8389122,2147483649:8421890,2415919105:8421376,2684354561:8388610,2952790017:33282,3221225473:514,3489660929:8389120,3758096385:32770,4026531841:0,134217729:8421890,402653185:8421376,671088641:8388608,939524097:512,1207959553:32768,1476395009:8388610,1744830465:2,2013265921:33282,2281701377:32770,2550136833:8389122,2818572289:514,3087007745:8421888,
3355443201:8389120,3623878657:0,3892314113:33280,4160749569:8421378
},{
"0":1074282512,16777216:16384,33554432:524288,50331648:1074266128,67108864:1073741840,83886080:1074282496,100663296:1073758208,117440512:16,134217728:540672,150994944:1073758224,167772160:1073741824,184549376:540688,201326592:524304,218103808:0,234881024:16400,251658240:1074266112,8388608:1073758208,25165824:540688,41943040:16,58720256:1073758224,75497472:1074282512,92274688:1073741824,109051904:524288,125829120:1074266128,142606336:524304,
159383552:0,176160768:16384,192937984:1074266112,209715200:1073741840,226492416:540672,243269632:1074282496,260046848:16400,268435456:0,285212672:1074266128,301989888:1073758224,318767104:1074282496,335544320:1074266112,352321536:16,369098752:540688,385875968:16384,402653184:16400,419430400:524288,436207616:524304,452984832:1073741840,469762048:540672,486539264:1073758208,503316480:1073741824,520093696:1074282512,276824064:540688,293601280:524288,310378496:1074266112,327155712:16384,343932928:1073758208,
360710144:1074282512,377487360:16,394264576:1073741824,411041792:1074282496,427819008:1073741840,444596224:1073758224,461373440:524304,478150656:0,494927872:16400,511705088:1074266128,528482304:540672
},{
"0":260,1048576:0,2097152:67109120,3145728:65796,4194304:65540,5242880:67108868,6291456:67174660,7340032:67174400,8388608:67108864,9437184:67174656,10485760:65792,11534336:67174404,12582912:67109124,13631488:65536,14680064:4,15728640:256,524288:67174656,1572864:67174404,2621440:0,3670016:67109120,
4718592:67108868,5767168:65536,6815744:65540,7864320:260,8912896:4,9961472:256,11010048:67174400,12058624:65796,13107200:65792,14155776:67109124,15204352:67174660,16252928:67108864,16777216:67174656,17825792:65540,18874368:65536,19922944:67109120,20971520:256,22020096:67174660,23068672:67108868,24117248:0,25165824:67109124,26214400:67108864,27262976:4,28311552:65792,29360128:67174400,30408704:260,31457280:65796,32505856:67174404,17301504:67108864,18350080:260,19398656:67174656,20447232:0,21495808:65540,
22544384:67109120,23592960:256,24641536:67174404,25690112:65536,26738688:67174660,27787264:65796,28835840:67108868,29884416:67109124,30932992:67174400,31981568:4,33030144:65792
},{
"0":2151682048,65536:2147487808,131072:4198464,196608:2151677952,262144:0,327680:4198400,393216:2147483712,458752:4194368,524288:2147483648,589824:4194304,655360:64,720896:2147487744,786432:2151678016,851968:4160,917504:4096,983040:2151682112,32768:2147487808,98304:64,163840:2151678016,229376:2147487744,294912:4198400,360448:2151682112,
425984:0,491520:2151677952,557056:4096,622592:2151682048,688128:4194304,753664:4160,819200:2147483648,884736:4194368,950272:4198464,1015808:2147483712,1048576:4194368,1114112:4198400,1179648:2147483712,1245184:0,1310720:4160,1376256:2151678016,1441792:2151682048,1507328:2147487808,1572864:2151682112,1638400:2147483648,1703936:2151677952,1769472:4198464,1835008:2147487744,1900544:4194304,1966080:64,2031616:4096,1081344:2151677952,1146880:2151682112,1212416:0,1277952:4198400,1343488:4194368,1409024:2147483648,
1474560:2147487808,1540096:64,1605632:2147483712,1671168:4096,1736704:2147487744,1802240:2151678016,1867776:4160,1933312:2151682048,1998848:4194304,2064384:4198464
},{
"0":128,4096:17039360,8192:262144,12288:536870912,16384:537133184,20480:16777344,24576:553648256,28672:262272,32768:16777216,36864:537133056,40960:536871040,45056:553910400,49152:553910272,53248:0,57344:17039488,61440:553648128,2048:17039488,6144:553648256,10240:128,14336:17039360,18432:262144,22528:537133184,26624:553910272,30720:536870912,
34816:537133056,38912:0,43008:553910400,47104:16777344,51200:536871040,55296:553648128,59392:16777216,63488:262272,65536:262144,69632:128,73728:536870912,77824:553648256,81920:16777344,86016:553910272,90112:537133184,94208:16777216,98304:553910400,102400:553648128,106496:17039360,110592:537133056,114688:262272,118784:536871040,122880:0,126976:17039488,67584:553648256,71680:16777216,75776:17039360,79872:537133184,83968:536870912,88064:17039488,92160:128,96256:553910272,100352:262272,104448:553910400,
108544:0,112640:553648128,116736:16777344,120832:262144,124928:537133056,129024:536871040
},{
"0":268435464,256:8192,512:270532608,768:270540808,1024:268443648,1280:2097152,1536:2097160,1792:268435456,2048:0,2304:268443656,2560:2105344,2816:8,3072:270532616,3328:2105352,3584:8200,3840:270540800,128:270532608,384:270540808,640:8,896:2097152,1152:2105352,1408:268435464,1664:268443648,1920:8200,2176:2097160,2432:8192,2688:268443656,2944:270532616,3200:0,3456:270540800,3712:2105344,3968:268435456,4096:268443648,
4352:270532616,4608:270540808,4864:8200,5120:2097152,5376:268435456,5632:268435464,5888:2105344,6144:2105352,6400:0,6656:8,6912:270532608,7168:8192,7424:268443656,7680:270540800,7936:2097160,4224:8,4480:2105344,4736:2097152,4992:268435464,5248:268443648,5504:8200,5760:270540808,6016:270532608,6272:270540800,6528:270532616,6784:8192,7040:2105352,7296:2097160,7552:0,7808:268435456,8064:268443656
},{
"0":1048576,16:33555457,32:1024,48:1049601,64:34604033,80:0,96:1,112:34603009,128:33555456,144:1048577,
160:33554433,176:34604032,192:34603008,208:1025,224:1049600,240:33554432,8:34603009,24:0,40:33555457,56:34604032,72:1048576,88:33554433,104:33554432,120:1025,136:1049601,152:33555456,168:34603008,184:1048577,200:1024,216:34604033,232:1,248:1049600,256:33554432,272:1048576,288:33555457,304:34603009,320:1048577,336:33555456,352:34604032,368:1049601,384:1025,400:34604033,416:1049600,432:1,448:0,464:34603008,480:33554433,496:1024,264:1049600,280:33555457,296:34603009,312:1,328:33554432,344:1048576,360:1025,
376:34604032,392:33554433,408:34603008,424:0,440:34604033,456:1049601,472:1024,488:33555456,504:1048577
},{
"0":134219808,1:131072,2:134217728,3:32,4:131104,5:134350880,6:134350848,7:2048,8:134348800,9:134219776,10:133120,11:134348832,12:2080,13:0,14:134217760,15:133152,2147483648:2048,2147483649:134350880,2147483650:134219808,2147483651:134217728,2147483652:134348800,2147483653:133120,2147483654:133152,2147483655:32,2147483656:134217760,2147483657:2080,2147483658:131104,2147483659:134350848,2147483660:0,
2147483661:134348832,2147483662:134219776,2147483663:131072,16:133152,17:134350848,18:32,19:2048,20:134219776,21:134217760,22:134348832,23:131072,24:0,25:131104,26:134348800,27:134219808,28:134350880,29:133120,30:2080,31:134217728,2147483664:131072,2147483665:2048,2147483666:134348832,2147483667:133152,2147483668:32,2147483669:134348800,2147483670:134217728,2147483671:134219808,2147483672:134350880,2147483673:134217760,2147483674:134219776,2147483675:0,2147483676:133120,2147483677:2080,2147483678:131104,
2147483679:134350848
}],A=[4160749569,528482304,33030144,2064384,129024,8064,504,2147483679],F=p.DES=g.extend({
_doReset:function(){
for(var e=this._key.words,f=[],g=0;
56>g;
g++){
var j=u[g]-1;
f[g]=e[j>>>5]>>>31-j%32&1
}e=this._subKeys=[];
for(j=0;
16>j;
j++){
for(var l=e[j]=[],m=y[j],g=0;
24>g;
g++)l[g/6|0]|=f[(v[g]-1+m)%28]<<31-g%6,l[4+(g/6|0)]|=f[28+(v[g+24]-1+m)%28]<<31-g%6;
l[0]=l[0]<<1|l[0]>>>31;
for(g=1;
7>g;
g++)l[g]>>>=4*(g-1)+3;
l[7]=l[7]<<5|l[7]>>>27
}f=this._invSubKeys=[];
for(g=0;
16>g;
g++)f[g]=e[15-g]
},
encryptBlock:function(e,f){
this._doCryptBlock(e,f,this._subKeys)
},decryptBlock:function(e,f){
this._doCryptBlock(e,f,this._invSubKeys)
},_doCryptBlock:function(e,f,g){
this._lBlock=e[f];
this._rBlock=e[f+1];
j.call(this,4,252645135);
j.call(this,16,65535);
l.call(this,2,858993459);
l.call(this,8,16711935);
j.call(this,1,1431655765);
for(var m=0;
16>m;
m++){
for(var n=g[m],p=this._lBlock,r=this._rBlock,u=0,s=0;
8>s;
s++)u|=x[s][((r^n[s])&A[s])>>>0];
this._lBlock=r;
this._rBlock=p^u
}g=this._lBlock;
this._lBlock=this._rBlock;

this._rBlock=g;
j.call(this,1,1431655765);
l.call(this,8,16711935);
l.call(this,2,858993459);
j.call(this,16,65535);
j.call(this,4,252645135);
e[f]=this._lBlock;
e[f+1]=this._rBlock
},keySize:2,ivSize:2,blockSize:2
});
f.DES=g._createHelper(F);
p=p.TripleDES=g.extend({
_doReset:function(){
var e=this._key.words;
this._des1=F.createEncryptor(r.create(e.slice(0,2)));
this._des2=F.createEncryptor(r.create(e.slice(2,4)));
this._des3=F.createEncryptor(r.create(e.slice(4,6)))
},encryptBlock:function(e,f){
this._des1.encryptBlock(e,
f);
this._des2.decryptBlock(e,f);
this._des3.encryptBlock(e,f)
},decryptBlock:function(e,f){
this._des3.decryptBlock(e,f);
this._des2.encryptBlock(e,f);
this._des1.decryptBlock(e,f)
},keySize:6,ivSize:2,blockSize:2
});
f.TripleDES=g._createHelper(p);
e.exports=f.TripleDES;
!0
},function(e,f,g){
f=g(5);
g(12);
g(13);
g(14);
g(15);
var j=function(){
for(var e=this._X,f=this._C,g=0;
8>g;
g++)r[g]=f[g];
f[0]=f[0]+1295307597+this._b|0;
f[1]=f[1]+3545052371+(f[0]>>>0<r[0]>>>0?1:0)|0;
f[2]=f[2]+886263092+(f[1]>>>0<r[1]>>>0?1:0)|
0;
f[3]=f[3]+1295307597+(f[2]>>>0<r[2]>>>0?1:0)|0;
f[4]=f[4]+3545052371+(f[3]>>>0<r[3]>>>0?1:0)|0;
f[5]=f[5]+886263092+(f[4]>>>0<r[4]>>>0?1:0)|0;
f[6]=f[6]+1295307597+(f[5]>>>0<r[5]>>>0?1:0)|0;
f[7]=f[7]+3545052371+(f[6]>>>0<r[6]>>>0?1:0)|0;
this._b=f[7]>>>0<r[7]>>>0?1:0;
for(g=0;
8>g;
g++){
var j=e[g]+f[g],l=65535&j,m=j>>>16;
p[g]=((l*l>>>17)+l*m>>>15)+m*m^((4294901760&j)*j|0)+((65535&j)*j|0)
}e[0]=p[0]+(p[7]<<16|p[7]>>>16)+(p[6]<<16|p[6]>>>16)|0;
e[1]=p[1]+(p[0]<<8|p[0]>>>24)+p[7]|0;
e[2]=p[2]+(p[1]<<16|p[1]>>>
16)+(p[0]<<16|p[0]>>>16)|0;
e[3]=p[3]+(p[2]<<8|p[2]>>>24)+p[1]|0;
e[4]=p[4]+(p[3]<<16|p[3]>>>16)+(p[2]<<16|p[2]>>>16)|0;
e[5]=p[5]+(p[4]<<8|p[4]>>>24)+p[3]|0;
e[6]=p[6]+(p[5]<<16|p[5]>>>16)+(p[4]<<16|p[4]>>>16)|0;
e[7]=p[7]+(p[6]<<8|p[6]>>>24)+p[5]|0
};
g=f.lib.StreamCipher;
var l=[],r=[],p=[],u=f.algo.Rabbit=g.extend({
_doReset:function(){
for(var e=this._key.words,f=this.cfg.iv,g=0;
4>g;
g++)e[g]=16711935&(e[g]<<8|e[g]>>>24)|4278255360&(e[g]<<24|e[g]>>>8);
for(var l=this._X=[e[0],e[3]<<16|e[2]>>>16,e[1],e[0]<<
16|e[3]>>>16,e[2],e[1]<<16|e[0]>>>16,e[3],e[2]<<16|e[1]>>>16],e=this._C=[e[2]<<16|e[2]>>>16,4294901760&e[0]|65535&e[1],e[3]<<16|e[3]>>>16,4294901760&e[1]|65535&e[2],e[0]<<16|e[0]>>>16,4294901760&e[2]|65535&e[3],e[1]<<16|e[1]>>>16,4294901760&e[3]|65535&e[0]],g=this._b=0;
4>g;
g++)j.call(this);
for(g=0;
8>g;
g++)e[g]^=l[g+4&7];
if(f){
var g=f.words,f=g[0],g=g[1],f=16711935&(f<<8|f>>>24)|4278255360&(f<<24|f>>>8),g=16711935&(g<<8|g>>>24)|4278255360&(g<<24|g>>>8),l=f>>>16|4294901760&g,m=g<<16|65535&f;
e[0]^=f;

e[1]^=l;
e[2]^=g;
e[3]^=m;
e[4]^=f;
e[5]^=l;
e[6]^=g;
e[7]^=m;
for(g=0;
4>g;
g++)j.call(this)
}
},_doProcessBlock:function(e,f){
var g=this._X;
j.call(this);
l[0]=g[0]^g[5]>>>16^g[3]<<16;
l[1]=g[2]^g[7]>>>16^g[5]<<16;
l[2]=g[4]^g[1]>>>16^g[7]<<16;
l[3]=g[6]^g[3]>>>16^g[1]<<16;
for(g=0;
4>g;
g++)l[g]=16711935&(l[g]<<8|l[g]>>>24)|4278255360&(l[g]<<24|l[g]>>>8),e[f+g]^=l[g]
},blockSize:4,ivSize:2
});
f.Rabbit=g._createHelper(u);
e.exports=f.Rabbit;
!0
},function(e,f,g){
f=g(5);
g(12);
g(13);
g(14);
g(15);
var j=function(){
for(var e=
this._S,f=this._i,g=this._j,j=0,l=0;
4>l;
l++){
var f=(f+1)%256,g=(g+e[f])%256,m=e[f];
e[f]=e[g];
e[g]=m;
j|=e[(e[f]+e[g])%256]<<24-8*l
}return this._i=f,this._j=g,j
};
g=f.lib.StreamCipher;
var l=f.algo,r=l.RC4=g.extend({
_doReset:function(){
for(var e=this._key,f=e.words,e=e.sigBytes,g=this._S=[],j=0;
256>j;
j++)g[j]=j;
for(var l=j=0;
256>j;
j++){
var m=j%e,l=(l+g[j]+(f[m>>>2]>>>24-8*(m%4)&255))%256,m=g[j];
g[j]=g[l];
g[l]=m
}this._i=this._j=0
},_doProcessBlock:function(e,f){
e[f]^=j.call(this)
},keySize:8,ivSize:0
});

f.RC4=g._createHelper(r);
l=l.RC4Drop=r.extend({
cfg:r.cfg.extend({
drop:192
}),_doReset:function(){
r._doReset.call(this);
for(var e=this.cfg.drop;
0<e;
e--)j.call(this)
}
});
f.RC4Drop=g._createHelper(l);
e.exports=f.RC4;
!0
}],g=function(m){
if(j[m])return j[m].exports;
var n=j[m]={
exports:{

},id:m,loaded:!1
};
return e[m].call(n.exports,n,n.exports,g),n.loaded=!0,n.exports
},j={

};
return g.m=e,g.c=j,g.p="",g(0)
};
"object"==typeof exports&&"object"==typeof module?module.exports=e():"function"==typeof define&&define.amd?
define("SecureLS",[],e):"object"==typeof exports?exports.SecureLS=e():this.SecureLS=e();
!0
})();
null!==SecureLS&&"undefined"!==typeof SecureLS&&(ig.global.SecureLS=SecureLS,ig.SecureLS=SecureLS)
});
ig.baked=!0;

ig.module("plugins.io.storage-manager").requires("impact.game","plugins.io.io-manager","plugins.secure-ls").defines(function(){
ig.secure=new SecureLS({
encodingType:"aes"
});
ig.Game.prototype.name="MJS-Game";
ig.Game.prototype.version="1.0.0";
ig.Game.prototype.sessionData={

};
ig.Game.prototype.hash=function(e){
var f=0,g,j;
if(0===e.length)return f;
for(g=0;
g<e.length;
g++)j=e.charCodeAt(g),f=(f<<5)-f+j,f|=0;
return f.toString(36)
};
ig.Game.prototype.initData=function(){
return this.sessionData={
sfx:1,bgm:1,
level:1,score:0
}
};
ig.Game.prototype.setupStorageManager=function(){
"undefined"!==typeof this.name&&"undefined"!==typeof this.version&&(this.io||(this.io=new IoManager),this.storage=this.io.storage,this.storageName=this.hash(this.name+"-v"+this.version).replace("-","s"),this.loadAll())
};
ig.Game.prototype.loadAll=function(){
var e=ig.secure.get(this.storageName);
""==e?(this.initData(),this.saveAll()):this.sessionData=JSON.parse(e)
};
ig.Game.prototype.saveAll=function(){
ig.secure.set(this.storageName,
JSON.stringify(this.sessionData))
};
ig.Game.prototype.load=function(e){
return this.sessionData[e]
};
ig.Game.prototype.save=function(e,f){
this.sessionData[e]=f;
this.saveAll()
}
});
ig.baked=!0;

ig.module("plugins.splash-loader").requires("impact.loader","impact.animation").defines(function(){
ig.SplashLoader=ig.Loader.extend({
desktopCoverDIVID:"play-desktop",title:new ig.Image("media/graphics/game/title.png"),bg:new ig.Image("media/graphics/game/bg-plain.png"),splashDesktop:new ig.Image("media/graphics/game/loading-bg.png"),splashMobile:new ig.Image("media/graphics/game/loading-bg.png"),barFrame:new ig.Image("media/graphics/game/loading.png"),loadingBlock:new ig.Image("media/graphics/game/loading-block.png"),
barSize:{
x:313,y:38
},init:function(e,f){
this.parent(e,f);
ig.apiHandler.run("MJSPreroll");
ig.loader=null
},end:function(){
this.parent();
this._drawStatus=1;
_SETTINGS.TapToStartAudioUnlock.Enabled?this.tapToStartDiv(function(){
ig.system.setGame(MyGame)
}):ig.system.setGame(MyGame);
this.draw()
},tapToStartDiv:function(e){
this.desktopCoverDIV=document.getElementById(this.tapToStartDivId);
if(!this.desktopCoverDIV){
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
 font-family: montserrat;
'>"+
_STRINGS.Splash.TapToStart+"</div></div>";
(document.getElementById("play").parentNode||document.getElementById("ajaxbar")).appendChild(this.desktopCoverDIV);
try{
"undefined"!==typeof ig.sizeHandler?"undefined"!==typeof ig.sizeHandler.coreDivsToResize&&(ig.sizeHandler.coreDivsToResize.push("#"+this.tapToStartDivId),"function"===typeof ig.sizeHandler.reorient&&ig.sizeHandler.reorient()):"undefined"!==typeof coreDivsToResize&&(coreDivsToResize.push(this.tapToStartDivId),"function"===typeof sizeHandler&&
sizeHandler())
}catch(f){
console.log(f)
}this.desktopCoverDIV.addEventListener("click",function(){
ig.soundHandler.unlockWebAudio();
this.setAttribute("style","visibility: hidden;
");
"function"===typeof e&&e()
})
}
},setupCustomAnimation:function(){
this.customAnim=new ig.Animation(this.customAnim,0.05,[0,1,2,3,4,5]);
this.customAnim.currentFrame=0;
ig.loadingScreen=this;
ig.loadingScreen.animationTimer=window.setInterval("ig.loadingScreen.animate()",100)
},animate:function(){
this.customAnim.currentFrame<this.customAnim.sequence.length?
this.customAnim.currentFrame++:this.customAnim.currentFrame=0;
this.customAnim.gotoFrame(this.customAnim.currentFrame)
},drawImageScaled:function(e){
ig.system.context.drawImage(e.data,0,0,e.width,e.height,0,0,ig.system.width,ig.system.height)
},draw:function(){
ig.system.context.font="1px tw-cen-mt";
ig.system.context.fillText("tw-cen-mt",-100,-100);
ig.system.context.font="1px tw-cen-mt";
ig.system.context.fillText("tw-cen-mt",-100,-100);
this._drawStatus+=(this.status-this._drawStatus)/5;
ig.system.context.fillStyle=
"#000";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
this.drawImageScaled(this.bg);
this.title.draw(ig.system.width/2-this.title.width/2,ig.system.height/2-this.title.height/2-350);
var e=ig.system.context,f=ig.system.scale,g=this.barSize.x*this._drawStatus,j=(ig.system.realWidth/2-this.barFrame.width/2)*f,f=(ig.system.realHeight-600)*f;
this.barFrame.draw(j,f);
if(0<g)for(var g=16,m=0;
m<5*this._drawStatus;
m++)this.loadingBlock.draw(j+g,f+22),g+=92;
e.font="bold 40px tw-cen-mt";
e.fillStyle=
"#562409";
e.save();
e.textAlign="center";
e.restore()
}
})
});
ig.baked=!0;

ig.module("plugins.tween").requires("impact.entity").defines(function(){
Array.prototype.indexOf||(Array.prototype.indexOf=function(e){
for(var f=0;
f<this.length;
++f)if(this[f]===e)return f;
return-1
});
ig.Entity.prototype.tweens=[];
ig.Entity.prototype._preTweenUpdate=ig.Entity.prototype.update;
ig.Entity.prototype.update=function(){
this._preTweenUpdate();
if(0<this.tweens.length){
for(var e=[],f=0;
f<this.tweens.length;
f++)this.tweens[f].update(),this.tweens[f].complete||e.push(this.tweens[f]);
this.tweens=
e
}
};
ig.Entity.prototype.tween=function(e,f,g){
e=new ig.Tween(this,e,f,g);
this.tweens.push(e);
return e
};
ig.Entity.prototype.pauseTweens=function(){
for(var e=0;
e<this.tweens.length;
e++)this.tweens[e].pause()
};
ig.Entity.prototype.resumeTweens=function(){
for(var e=0;
e<this.tweens.length;
e++)this.tweens[e].resume()
};
ig.Entity.prototype.stopTweens=function(e){
for(var f=0;
f<this.tweens.length;
f++)this.tweens[f].stop(e)
};
ig.Tween=function(e,f,g,j){
var m={

},n={

},s={

},t=0,l=!1,r=!1,p=!1;
this.duration=g;
this.paused=
this.complete=!1;
this.easing=ig.Tween.Easing.Linear.EaseNone;
this.onComplete=!1;
this.loop=this.delay=0;
this.loopCount=-1;
ig.merge(this,j);
this.loopNum=this.loopCount;
this.chain=function(e){
p=e
};
this.initEnd=function(e,f,g){
if("object"!==typeof f[e])g[e]=f[e];
else for(subprop in f[e])g[e]||(g[e]={

}),this.initEnd(subprop,f[e],g[e])
};
this.initStart=function(e,f,g,j){
if("object"!==typeof g[e])"undefined"!==typeof f[e]&&(j[e]=g[e]);
else for(subprop in g[e])j[e]||(j[e]={

}),"undefined"!==typeof f[e]&&this.initStart(subprop,
f[e],g[e],j[e])
};
this.start=function(){
this.paused=this.complete=!1;
this.loopNum=this.loopCount;
t=0;
-1==e.tweens.indexOf(this)&&e.tweens.push(this);
r=!0;
l=new ig.Timer;
for(var g in f)this.initEnd(g,f,n);
for(g in n)this.initStart(g,n,e,m),this.initDelta(g,s,e,n)
};
this.initDelta=function(e,f,g,j){
if("object"!==typeof j[e])f[e]=j[e]-g[e];
else for(subprop in j[e])f[e]||(f[e]={

}),this.initDelta(subprop,f[e],g[e],j[e])
};
this.propUpdate=function(e,f,g,j,l){
if("object"!==typeof g[e])f[e]="undefined"!=typeof g[e]?
g[e]+j[e]*l:f[e];
else for(subprop in g[e])this.propUpdate(subprop,f[e],g[e],j[e],l)
};
this.propSet=function(e,f,g){
if("object"!==typeof f[e])g[e]=f[e];
else for(subprop in f[e])g[e]||(g[e]={

}),this.propSet(subprop,f[e],g[e])
};
this.update=function(){
if(!r)return!1;
if(this.delay){
if(l.delta()<this.delay)return;
this.delay=0;
l.reset()
}if(this.paused||this.complete)return!1;
var f=(l.delta()+t)/this.duration,f=1<f?1:f,g=this.easing(f);
for(property in s)this.propUpdate(property,e,m,s,g);
if(1<=f){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
p&&p.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in m)this.propSet(property,m,e);
t=0;
l.reset();
-1!=this.loopNum&&this.loopNum--
}else if(this.loop==ig.Tween.Loop.Reverse){
f={

};
g={

};
ig.merge(f,n);
ig.merge(g,m);
ig.merge(m,f);
ig.merge(n,g);
for(property in n)this.initDelta(property,s,e,n);
t=0;
l.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
l&&l.delta&&(t+=l.delta())
};
this.resume=function(){
this.paused=
!1;
l&&l.reset&&l.reset()
};
this.stop=function(e){
e&&(this.loop=this.complete=this.paused=!1,t+=g,this.update());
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
ig.Tween.Easing.Linear.EaseNone=function(e){
return e
};
ig.Tween.Easing.Quadratic.EaseIn=function(e){
return e*e
};
ig.Tween.Easing.Quadratic.EaseOut=function(e){
return-e*(e-2)
};
ig.Tween.Easing.Quadratic.EaseInOut=
function(e){
return 1>(e*=2)?0.5*e*e:-0.5*(--e*(e-2)-1)
};
ig.Tween.Easing.Cubic.EaseIn=function(e){
return e*e*e
};
ig.Tween.Easing.Cubic.EaseOut=function(e){
return--e*e*e+1
};
ig.Tween.Easing.Cubic.EaseInOut=function(e){
return 1>(e*=2)?0.5*e*e*e:0.5*((e-=2)*e*e+2)
};
ig.Tween.Easing.Quartic.EaseIn=function(e){
return e*e*e*e
};
ig.Tween.Easing.Quartic.EaseOut=function(e){
return-(--e*e*e*e-1)
};
ig.Tween.Easing.Quartic.EaseInOut=function(e){
return 1>(e*=2)?0.5*e*e*e*e:-0.5*((e-=2)*e*e*e-2)
};
ig.Tween.Easing.Quintic.EaseIn=
function(e){
return e*e*e*e*e
};
ig.Tween.Easing.Quintic.EaseOut=function(e){
return(e-=1)*e*e*e*e+1
};
ig.Tween.Easing.Quintic.EaseInOut=function(e){
return 1>(e*=2)?0.5*e*e*e*e*e:0.5*((e-=2)*e*e*e*e+2)
};
ig.Tween.Easing.Sinusoidal.EaseIn=function(e){
return-Math.cos(e*Math.PI/2)+1
};
ig.Tween.Easing.Sinusoidal.EaseOut=function(e){
return Math.sin(e*Math.PI/2)
};
ig.Tween.Easing.Sinusoidal.EaseInOut=function(e){
return-0.5*(Math.cos(Math.PI*e)-1)
};
ig.Tween.Easing.Exponential.EaseIn=function(e){
return 0==e?0:Math.pow(2,
10*(e-1))
};
ig.Tween.Easing.Exponential.EaseOut=function(e){
return 1==e?1:-Math.pow(2,-10*e)+1
};
ig.Tween.Easing.Exponential.EaseInOut=function(e){
return 0==e?0:1==e?1:1>(e*=2)?0.5*Math.pow(2,10*(e-1)):0.5*(-Math.pow(2,-10*(e-1))+2)
};
ig.Tween.Easing.Circular.EaseIn=function(e){
return-(Math.sqrt(1-e*e)-1)
};
ig.Tween.Easing.Circular.EaseOut=function(e){
return Math.sqrt(1- --e*e)
};
ig.Tween.Easing.Circular.EaseInOut=function(e){
return 1>(e/=0.5)?-0.5*(Math.sqrt(1-e*e)-1):0.5*(Math.sqrt(1-(e-=2)*e)+1)
};
ig.Tween.Easing.Elastic.EaseIn=
function(e){
var f,g=0.1,j=0.4;
if(0==e)return 0;
if(1==e)return 1;
j||(j=0.3);
!g||1>g?(g=1,f=j/4):f=j/(2*Math.PI)*Math.asin(1/g);
return-(g*Math.pow(2,10*(e-=1))*Math.sin(2*(e-f)*Math.PI/j))
};
ig.Tween.Easing.Elastic.EaseOut=function(e){
var f,g=0.1,j=0.4;
if(0==e)return 0;
if(1==e)return 1;
j||(j=0.3);
!g||1>g?(g=1,f=j/4):f=j/(2*Math.PI)*Math.asin(1/g);
return g*Math.pow(2,-10*e)*Math.sin(2*(e-f)*Math.PI/j)+1
};
ig.Tween.Easing.Elastic.EaseInOut=function(e){
var f,g=0.1,j=0.4;
if(0==e)return 0;
if(1==e)return 1;

j||(j=0.3);
!g||1>g?(g=1,f=j/4):f=j/(2*Math.PI)*Math.asin(1/g);
return 1>(e*=2)?-0.5*g*Math.pow(2,10*(e-=1))*Math.sin(2*(e-f)*Math.PI/j):0.5*g*Math.pow(2,-10*(e-=1))*Math.sin(2*(e-f)*Math.PI/j)+1
};
ig.Tween.Easing.Back.EaseIn=function(e){
return e*e*(2.70158*e-1.70158)
};
ig.Tween.Easing.Back.EaseOut=function(e){
return(e-=1)*e*(2.70158*e+1.70158)+1
};
ig.Tween.Easing.Back.EaseInOut=function(e){
return 1>(e*=2)?0.5*e*e*(3.5949095*e-2.5949095):0.5*((e-=2)*e*(3.5949095*e+2.5949095)+2)
};
ig.Tween.Easing.Bounce.EaseIn=
function(e){
return 1-ig.Tween.Easing.Bounce.EaseOut(1-e)
};
ig.Tween.Easing.Bounce.EaseOut=function(e){
return(e/=1)<1/2.75?7.5625*e*e:e<2/2.75?7.5625*(e-=1.5/2.75)*e+0.75:e<2.5/2.75?7.5625*(e-=2.25/2.75)*e+0.9375:7.5625*(e-=2.625/2.75)*e+0.984375
};
ig.Tween.Easing.Bounce.EaseInOut=function(e){
return 0.5>e?0.5*ig.Tween.Easing.Bounce.EaseIn(2*e):0.5*ig.Tween.Easing.Bounce.EaseOut(2*e-1)+0.5
}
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
},isSet:function(e){
return null!==this.get(e)
},initUnset:function(e,f){
null===this.get(e)&&this.set(e,f)
},get:function(e){
if(!this.isCapable())return null;
try{
return JSON.parse(localStorage.getItem(e))
}catch(f){
return window.localStorage.getItem(e)
}
},
getInt:function(e){
return~~this.get(e)
},getFloat:function(e){
return parseFloat(this.get(e))
},getBool:function(e){
return!!this.get(e)
},key:function(e){
return this.isCapable()?window.localStorage.key(e):null
},set:function(e,f){
if(!this.isCapable())return null;
try{
window.localStorage.setItem(e,JSON.stringify(f))
}catch(g){
console.log(g)
}
},setHighest:function(e,f){
f>this.getFloat(e)&&this.set(e,f)
},remove:function(e){
if(!this.isCapable())return null;
window.localStorage.removeItem(e)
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
},init:function(e,f,g){
this.parent(e,f,g);
this._offset.x=this.offset.x;
this._offset.y=this.offset.y;
this._size.x=this.size.x;
this._size.y=this.size.y;
this.setScale(this.scale.x,this.scale.y)
},draw:function(){
var e=ig.system.context;
e.save();
e.translate(ig.system.getDrawPos(this.pos.x.round()-this.offset.x-ig.game.screen.x),ig.system.getDrawPos(this.pos.y.round()-
this.offset.y-ig.game.screen.y));
e.scale(this._scale.x,this._scale.y);
null!=this.currentAnim&&this.currentAnim.draw(0,0);
e.restore()
},setScale:function(e,f){
var g=this.size.x,j=this.size.y;
this.scale.x=e||this.scale.x;
this.scale.y=f||this.scale.y;
this._scale.x=this.scale.x/ig.system.scale;
this._scale.y=this.scale.y/ig.system.scale;
this.offset.x=this._offset.x*this._scale.x;
this.offset.y=this._offset.y*this._scale.y;
this.size.x=this._size.x*this._scale.x;
this.size.y=this._size.y*this._scale.y;
this.pos.x+=
(g-this.size.x)/2;
this.pos.y+=(j-this.size.y)/2
}
})
});
ig.baked=!0;

ig.module("plugins.url-parameters").defines(function(){
ig.UrlParameters=ig.Class.extend({
init:function(){
switch(getQueryVariable("iphone")){
case "true":ig.ua.iPhone=!0,console.log("iPhone mode")
}var e=getQueryVariable("webview");
if(e)switch(e){
case "true":ig.ua.is_uiwebview=!0,console.log("webview mode")
}if(e=getQueryVariable("debug"))switch(e){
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
init:function(e,f){
this.game=e;
this.levels=[];
this.currentLevel=0;
this.append(f)
},loadLevel:function(e){
for(var f in ig.sizeHandler.dynamicClickableEntityDivs){
var g=ig.domHandler.getElementById("#"+f);
ig.domHandler.hide(g)
}this.currentLevel=e;
this.game.loadLevel(this.levels[e]);
return!0
},loadLevelWithoutEntities:function(e){
this.currentLevel=e;
this.game.loadLevelWithoutEntities(this.levels[e]);
return!0
},
append:function(e){
newLevels=[];
return"object"===typeof e?(e.constructor===[].constructor?newLevels=e:newLevels[0]=e,this.levels=this.levels.concat(newLevels),!0):!1
},nextLevel:function(){
return this.currentLevel+1<this.levels.length?this.loadLevel(this.currentLevel+1):!1
},previousLevel:function(){
return 0<=this.currentLevel-1?this.loadLevel(this.currentLevel-1):!1
},jumpTo:function(e){
var f=null;
for(i=0;
i<this.levels.length;
i++)this.levels[i]==e&&(f=i);
return 0<=f?this.loadLevel(f):!1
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

ig.module("plugins.async").requires("impact.game").defines(function(){
(function(){
function e(){

}function f(e){
return e
}function g(e){
return!!e
}function j(e){
return!e
}function m(e){
return function(){
if(null===e)throw Error("Callback was already called.");
e.apply(this,arguments);
e=null
}
}function n(e){
return function(){
null!==e&&(e.apply(this,arguments),e=null)
}
}function s(e){
return Y(e)||"number"===typeof e.length&&0<=e.length&&0===e.length%1
}function t(e,f){
for(var g=-1,j=e.length;
++g<j;
)f(e[g],g,
e)
}function l(e,f){
for(var g=-1,j=e.length,l=Array(j);
++g<j;
)l[g]=f(e[g],g,e);
return l
}function r(e){
return l(Array(e),function(e,f){
return f
})
}function p(e,f){
for(var g=0;
g<e.length;
g++)if(e[g]===f)return g;
return-1
}function u(e){
var f=-1,g,j;
if(s(e))return g=e.length,function(){
f++;
return f<g?f:null
};
j=C(e);
g=j.length;
return function(){
f++;
return f<g?j[f]:null
}
}function v(e,f){
f=null==f?e.length-1:+f;
return function(){
for(var g=Math.max(arguments.length-f,0),j=Array(g),l=0;
l<g;
l++)j[l]=arguments[l+
f];
switch(f){
case 0:return e.call(this,j);
case 1:return e.call(this,arguments[0],j)
}
}
}function y(e){
return function(f,g,j){
return e(f,j)
}
}function x(f){
return function(g,j,l){
l=n(l||e);
g=g||[];
var p=u(g);
if(0>=f)return l(null);
var r=!1,s=0,t=!1;
(function T(){
if(r&&0>=s)return l(null);
for(;
s<f&&!t;
){
var e=p();
if(null===e){
r=!0;
0>=s&&l(null);
break
}s+=1;
j(g[e],e,m(function(e){
s-=1;
e?(l(e),t=!0):T()
}))
}
})()
}
}function A(e){
return function(f,g,j){
return e(z.eachOf,f,g,j)
}
}function F(e){
return function(f,
g,j,l){
return e(x(g),f,j,l)
}
}function I(e){
return function(f,g,j){
return e(z.eachOfSeries,f,g,j)
}
}function J(f,g,j,l){
l=n(l||e);
g=g||[];
var m=s(g)?[]:{

};
f(g,function(e,f,g){
j(e,function(e,j){
m[f]=j;
g(e)
})
},function(e){
l(e,m)
})
}function H(e,f,g,j){
var m=[];
e(f,function(e,f,j){
g(e,function(g){
g&&m.push({
index:f,value:e
});
j()
})
},function(){
j(l(m.sort(function(e,f){
return e.index-f.index
}),function(e){
return e.value
}))
})
}function O(e,f,g,j){
H(e,f,function(e,f){
g(e,function(e){
f(!e)
})
},j)
}function P(e,
f,g){
return function(j,l,m,n){
function p(){
n&&n(g(!1,void 0))
}function r(e,j,l){
if(!n)return l();
m(e,function(j){
n&&f(j)&&(n(g(!0,e)),n=m=!1);
l()
})
}3<arguments.length?e(j,l,r,p):(n=m,m=l,e(j,r,p))
}
}function K(e,f){
return f
}function V(f,g,j){
j=j||e;
var l=s(g)?[]:{

};
f(g,function(e,f,g){
e(v(function(e,j){
1>=j.length&&(j=j[0]);
l[f]=j;
g(e)
}))
},function(e){
j(e,l)
})
}function Z(e,f,g,j){
var l=[];
e(f,function(e,f,j){
g(e,function(e,f){
l=l.concat(f||[]);
j(e)
})
},function(e){
j(e,l)
})
}function S(f,g,j){
function n(f,
g,j,l){
if(null!=l&&"function"!==typeof l)throw Error("task callback must be a function");
f.started=!0;
Y(g)||(g=[g]);
if(0===g.length&&f.idle())return z.setImmediate(function(){
f.drain()
});
t(g,function(g){
g={
data:g,callback:l||e
};
j?f.tasks.unshift(g):f.tasks.push(g);
f.tasks.length===f.concurrency&&f.saturated()
});
z.setImmediate(f.process)
}function p(e,f){
return function(){
r-=1;
var g=!1,j=arguments;
t(f,function(e){
t(s,function(f,j){
f===e&&!g&&(s.splice(j,1),g=!0)
});
e.callback.apply(e,j)
});
0===e.tasks.length+
r&&e.drain();
e.process()
}
}if(null==g)g=1;
else if(0===g)throw Error("Concurrency must not be zero");
var r=0,s=[],u={
tasks:[],concurrency:g,payload:j,saturated:e,empty:e,drain:e,started:!1,paused:!1,push:function(e,f){
n(u,e,!1,f)
},kill:function(){
u.drain=e;
u.tasks=[]
},unshift:function(e,f){
n(u,e,!0,f)
},process:function(){
for(;
!u.paused&&r<u.concurrency&&u.tasks.length;
){
var e=u.payload?u.tasks.splice(0,u.payload):u.tasks.splice(0,u.tasks.length),g=l(e,function(e){
return e.data
});
0===u.tasks.length&&
u.empty();
r+=1;
s.push(e[0]);
e=m(p(u,e));
f(g,e)
}
},length:function(){
return u.tasks.length
},running:function(){
return r
},workersList:function(){
return s
},idle:function(){
return 0===u.tasks.length+r
},pause:function(){
u.paused=!0
},resume:function(){
if(!1!==u.paused){
u.paused=!1;
for(var e=Math.min(u.concurrency,u.tasks.length),f=1;
f<=e;
f++)z.setImmediate(u.process)
}
}
};
return u
}function M(e){
return v(function(f,g){
f.apply(null,g.concat([v(function(f,g){
"object"===typeof console&&(f?console.error&&console.error(f):
console[e]&&t(g,function(f){
console[e](f)
}))
})]))
})
}function B(e){
return function(f,g,j){
e(r(f),g,j)
}
}function L(e){
return v(function(f,g){
var j=v(function(g){
var j=this,l=g.pop();
return e(f,function(e,f,l){
e.apply(j,g.concat([l]))
},l)
});
return g.length?j.apply(this,g):j
})
}function ma(e){
return v(function(f){
var g=f.pop();
f.push(function(){
var e=arguments;
j?z.setImmediate(function(){
g.apply(null,e)
}):g.apply(null,e)
});
var j=!0;
e.apply(this,f);
j=!1
})
}var z={

},na,ea="object"===typeof self&&self.self===
self&&self||"object"===typeof global&&global.global===global&&global||this;
null!=ea&&(na=ea.async);
z.noConflict=function(){
ea.async=na;
return z
};
var va=Object.prototype.toString,Y=Array.isArray||function(e){
return"[object Array]"===va.call(e)
},C=Object.keys||function(e){
var f=[],g;
for(g in e)e.hasOwnProperty(g)&&f.push(g);
return f
},G="function"===typeof setImmediate&&setImmediate,D=G?function(e){
G(e)
}:function(e){
setTimeout(e,0)
};
z.nextTick="object"===typeof process&&"function"===typeof process.nextTick?
process.nextTick:D;
z.setImmediate=G?D:z.nextTick;
z.forEach=z.each=function(e,f,g){
return z.eachOf(e,y(f),g)
};
z.forEachSeries=z.eachSeries=function(e,f,g){
return z.eachOfSeries(e,y(f),g)
};
z.forEachLimit=z.eachLimit=function(e,f,g,j){
return x(f)(e,y(g),j)
};
z.forEachOf=z.eachOf=function(f,g,j){
function l(e){
s--;
e?j(e):null===r&&0>=s&&j(null)
}j=n(j||e);
f=f||[];
for(var p=u(f),r,s=0;
null!=(r=p());
)s+=1,g(f[r],r,m(l));
0===s&&j(null)
};
z.forEachOfSeries=z.eachOfSeries=function(f,g,j){
function l(){
var e=!0;

if(null===r)return j(null);
g(f[r],r,m(function(f){
if(f)j(f);
else{
r=p();
if(null===r)return j(null);
e?z.setImmediate(l):l()
}
}));
e=!1
}j=n(j||e);
f=f||[];
var p=u(f),r=p();
l()
};
z.forEachOfLimit=z.eachOfLimit=function(e,f,g,j){
x(f)(e,g,j)
};
z.map=A(J);
z.mapSeries=I(J);
z.mapLimit=F(J);
z.inject=z.foldl=z.reduce=function(e,f,g,j){
z.eachOfSeries(e,function(e,j,l){
g(f,e,function(e,g){
f=g;
l(e)
})
},function(e){
j(e,f)
})
};
z.foldr=z.reduceRight=function(e,g,j,m){
e=l(e,f).reverse();
z.reduce(e,g,j,m)
};
z.transform=function(e,
f,g,j){
3===arguments.length&&(j=g,g=f,f=Y(e)?[]:{

});
z.eachOf(e,function(e,j,l){
g(f,e,j,l)
},function(e){
j(e,f)
})
};
z.select=z.filter=A(H);
z.selectLimit=z.filterLimit=F(H);
z.selectSeries=z.filterSeries=I(H);
z.reject=A(O);
z.rejectLimit=F(O);
z.rejectSeries=I(O);
z.any=z.some=P(z.eachOf,g,f);
z.someLimit=P(z.eachOfLimit,g,f);
z.all=z.every=P(z.eachOf,j,j);
z.everyLimit=P(z.eachOfLimit,j,j);
z.detect=P(z.eachOf,f,K);
z.detectSeries=P(z.eachOfSeries,f,K);
z.detectLimit=P(z.eachOfLimit,f,K);
z.sortBy=function(e,f,
g){
function j(e,f){
var g=e.criteria,l=f.criteria;
return g<l?-1:g>l?1:0
}z.map(e,function(e,g){
f(e,function(f,j){
f?g(f):g(null,{
value:e,criteria:j
})
})
},function(e,f){
if(e)return g(e);
g(null,l(f.sort(j),function(e){
return e.value
}))
})
};
z.auto=function(f,g,j){
function l(){
r--;
t(y.slice(0),function(e){
e()
})
}"function"===typeof g&&(j=g,g=null);
j=n(j||e);
var m=C(f),r=m.length;
if(!r)return j(null);
g||(g=r);
var s={

},u=0,x=!1,y=[];
y.unshift(function(){
r||j(null,s)
});
t(m,function(e){
function m(){
var f;
if(f=
u<g){
var j=!0;
t(F,function(e){
j=j&&s.hasOwnProperty(e)
});
f=j&&!s.hasOwnProperty(e)
}return f
}function n(){
if(m()){
u++;
var e=p(y,n);
0<=e&&y.splice(e,1);
r[r.length-1](A,s)
}
}if(!x){
for(var r=Y(f[e])?f[e]:[f[e]],A=v(function(f,g){
u--;
1>=g.length&&(g=g[0]);
if(f){
var m={

},n=s;
t(C(n),function(e){
m[e]=n[e]
});
m[e]=g;
x=!0;
j(f,m)
}else s[e]=g,z.setImmediate(l)
}),F=r.slice(0,r.length-1),D=F.length,G;
D--;
){
if(!(G=f[F[D]]))throw Error("Has nonexistent dependency in "+F.join(", "));
if(Y(G)&&0<=p(G,e))throw Error("Has cyclic dependencies");


}m()?(u++,r[r.length-1](A,s)):y.unshift(n)
}
})
};
z.retry=function(e,f,g){
function j(e,f){
function g(e,j){
return function(g){
e(function(e,f){
g(!e||j,{
err:e,result:f
})
},f)
}
}function n(e){
return function(f){
setTimeout(function(){
f(null)
},e)
}
}for(;
m.times;
){
var p=!(m.times-=1);
l.push(g(m.task,p));
!p&&0<m.interval&&l.push(n(m.interval))
}z.series(l,function(f,g){
g=g[g.length-1];
(e||m.callback)(g.err,g.result)
})
}var l=[],m={
times:5,interval:0
},n=arguments.length;
if(1>n||3<n)throw Error("Invalid arguments - must be either (task), (task, callback), (times, task) or (times, task, callback)");

2>=n&&"function"===typeof e&&(g=f,f=e);
if("function"!==typeof e)if(n=m,"number"===typeof e)n.times=parseInt(e,10)||5;
else if("object"===typeof e)n.times=parseInt(e.times,10)||5,n.interval=parseInt(e.interval,10)||0;
else throw Error("Unsupported argument type for 'times': "+typeof e);
m.callback=g;
m.task=f;
return m.callback?j():j
};
z.waterfall=function(f,g){
function j(e){
return v(function(f,l){
if(f)g.apply(null,[f].concat(l));
else{
var m=e.next();
m?l.push(j(m)):l.push(g);
ma(e).apply(null,l)
}
})
}g=n(g||
e);
if(!Y(f))return g(Error("First argument to waterfall must be an array of functions"));
if(!f.length)return g();
j(z.iterator(f))()
};
z.parallel=function(e,f){
V(z.eachOf,e,f)
};
z.parallelLimit=function(e,f,g){
V(x(f),e,g)
};
z.series=function(e,f){
V(z.eachOfSeries,e,f)
};
z.iterator=function(e){
function f(g){
function j(){
e.length&&e[g].apply(null,arguments);
return j.next()
}j.next=function(){
return g<e.length-1?f(g+1):null
};
return j
}return f(0)
};
z.apply=v(function(e,f){
return v(function(g){
return e.apply(null,
f.concat(g))
})
});
z.concat=A(Z);
z.concatSeries=I(Z);
z.whilst=function(f,g,j){
j=j||e;
if(f()){
var l=v(function(e,m){
e?j(e):f.apply(this,m)?g(l):j.apply(null,[null].concat(m))
});
g(l)
}else j(null)
};
z.doWhilst=function(e,f,g){
var j=0;
return z.whilst(function(){
return 1>=++j||f.apply(this,arguments)
},e,g)
};
z.until=function(e,f,g){
return z.whilst(function(){
return!e.apply(this,arguments)
},f,g)
};
z.doUntil=function(e,f,g){
return z.doWhilst(e,function(){
return!f.apply(this,arguments)
},g)
};
z.during=function(f,
g,j){
j=j||e;
var l=v(function(e,g){
e?j(e):(g.push(m),f.apply(this,g))
}),m=function(e,f){
e?j(e):f?g(l):j(null)
};
f(m)
};
z.doDuring=function(e,f,g){
var j=0;
z.during(function(e){
1>j++?e(null,!0):f.apply(this,arguments)
},e,g)
};
z.queue=function(e,f){
return S(function(f,g){
e(f[0],g)
},f,1)
};
z.priorityQueue=function(f,g){
function j(e,f){
return e.priority-f.priority
}function l(e,f,g){
for(var j=-1,m=e.length-1;
j<m;
){
var n=j+(m-j+1>>>1);
0<=g(f,e[n])?j=n:m=n-1
}return j
}var m=z.queue(f,g);
m.push=function(f,g,n){
if(null!=
n&&"function"!==typeof n)throw Error("task callback must be a function");
m.started=!0;
Y(f)||(f=[f]);
0===f.length?z.setImmediate(function(){
m.drain()
}):t(f,function(f){
f={
data:f,priority:g,callback:"function"===typeof n?n:e
};
m.tasks.splice(l(m.tasks,f,j)+1,0,f);
m.tasks.length===m.concurrency&&m.saturated();
z.setImmediate(m.process)
})
};
delete m.unshift;
return m
};
z.cargo=function(e,f){
return S(e,1,f)
};
z.log=M("log");
z.dir=M("dir");
z.memoize=function(e,g){
var j={

},l={

},m=Object.prototype.hasOwnProperty;

g=g||f;
var n=v(function(f){
var n=f.pop(),p=g.apply(null,f);
m.call(j,p)?z.setImmediate(function(){
n.apply(null,j[p])
}):m.call(l,p)?l[p].push(n):(l[p]=[n],e.apply(null,f.concat([v(function(e){
j[p]=e;
var f=l[p];
delete l[p];
for(var g=0,m=f.length;
g<m;
g++)f[g].apply(null,e)
})])))
});
n.memo=j;
n.unmemoized=e;
return n
};
z.unmemoize=function(e){
return function(){
return(e.unmemoized||e).apply(null,arguments)
}
};
z.times=B(z.map);
z.timesSeries=B(z.mapSeries);
z.timesLimit=function(e,f,g,j){
return z.mapLimit(r(e),
f,g,j)
};
z.seq=function(){
var f=arguments;
return v(function(g){
var j=this,l=g[g.length-1];
"function"==typeof l?g.pop():l=e;
z.reduce(f,g,function(e,f,g){
f.apply(j,e.concat([v(function(e,f){
g(e,f)
})]))
},function(e,f){
l.apply(j,[e].concat(f))
})
})
};
z.compose=function(){
return z.seq.apply(null,Array.prototype.reverse.call(arguments))
};
z.applyEach=L(z.eachOf);
z.applyEachSeries=L(z.eachOfSeries);
z.forever=function(f,g){
function j(e){
if(e)return l(e);
n(j)
}var l=m(g||e),n=ma(f);
j()
};
z.ensureAsync=ma;
z.constant=
v(function(e){
var f=[null].concat(e);
return function(e){
return e.apply(this,f)
}
});
z.wrapSync=z.asyncify=function(e){
return v(function(f){
var g=f.pop(),j;
try{
j=e.apply(this,f)
}catch(l){
return g(l)
}f=typeof j;
if(("function"===f||"object"===f&&j)&&"function"===typeof j.then)j.then(function(e){
g(null,e)
})["catch"](function(e){
g(e.message?e:Error(e))
});
else g(null,j)
})
};
"object"===typeof module&&module.exports?module.exports=z:"function"===typeof define&&define.amd?define([],function(){
return z
}):ea.async=
z
})()
});
ig.baked=!0;

ig.module("plugins.fullscreen").requires("impact.entity","plugins.handlers.size-handler","plugins.director").defines(function(){
ig.Fullscreen={
enableFullscreenButton:!0,_isEnabled:"notChecked",isEnabled:function(){
"notChecked"==this._isEnabled&&(this._isEnabled=document.fullscreenEnabled||document.mozFullScreenEnabled||document.webkitFullscreenEnabled||document.msFullscreenEnabled?!0:!1);
return this._isEnabled
},isFullscreen:function(){
return ig.Fullscreen.isEnabled()&&(document.fullscreenElement||document.mozFullScreenElement||
document.webkitFullscreenElement||document.msFullscreenElement)?!0:!1
},toggleFullscreen:function(){
ig.Fullscreen.isFullscreen()?ig.Fullscreen.exitFullscreen():ig.Fullscreen.requestFullscreen();
ig.sizeHandler.orientationDelayHandler()
},requestFullscreen:function(){
var e=document.documentElement;
e.requestFullscreen?e.requestFullscreen():e.webkitRequestFullscreen?e.webkitRequestFullscreen():e.mozRequestFullScreen?e.mozRequestFullScreen():e.msRequestFullscreen&&e.msRequestFullscreen()
},exitFullscreen:function(){
document.exitFullscreen?
document.exitFullscreen():document.webkitExitFullscreen?document.webkitExitFullscreen():document.mozCancelFullScreen?document.mozCancelFullScreen():document.msExitFullscreen&&document.msExitFullscreen()
},divs:{

}
};
ig.Director.inject({
loadLevel:function(e){
var f=ig.Fullscreen.divs,g;
for(g in f)f=ig.domHandler.getElementById("#"+g),ig.domHandler.hide(f);
return this.parent(e)
}
});
ig.FullscreenButton=ig.Entity.extend({
enterImage:new ig.Image("media/graphics/misc/btn-expand.png"),exitImage:new ig.Image("media/graphics/misc/btn-shrink.png"),
isReady:!1,isShown:!0,zIndex:999999,identifier:null,prevPos:{
x:0,y:0
},gap:15,anchor:1,invisImagePath:"media/graphics/misc/invisible.png",init:function(e,f,g){
this.parent(e,f,g);
ig.Fullscreen.isEnabled()&&ig.Fullscreen.enableFullscreenButton?(this.enterImage.loaded?this.initSize():this.enterImage.loadCallback=function(){
this.initSize()
}.bind(this),ig.btFullscreen=this):(this.kill(),ig.btFullscreen=null)
},kill:function(){
this.parent();
var e=ig.domHandler.getElementById("#"+this.identifier);
e&&ig.domHandler.hide(e)
},
show:function(){
this.isShown=!0;
var e=ig.domHandler.getElementById("#"+this.identifier);
e&&ig.domHandler.show(e)
},hide:function(){
this.isShown=!1;
var e=ig.domHandler.getElementById("#"+this.identifier);
e&&ig.domHandler.hide(e)
},initSize:function(){
this.size.x=this.enterImage.width;
this.size.y=this.enterImage.height;
this.createClickableLayer();
this.isReady=!0;
this.repos();
ig.sizeHandler.resizeLayers()
},createClickableLayer:function(){
this.identifier="fullscreen-button-layer";
var e=ig.domHandler.getElementById("#"+
this.identifier);
e?(ig.domHandler.show(e),ig.domHandler.attr(e,"onclick","ig.Fullscreen.toggleFullscreen()")):this.createClickableOutboundLayer()
},repos:function(){
switch(this.anchor){
case 2:this.pos.x=ig.system.width-this.size.x-this.gap;
this.pos.y=this.gap;
break;
case 3:this.pos.x=ig.system.width-this.size.x-this.gap;
this.pos.y=ig.system.height-this.size.y-this.gap;
break;
case 4:this.pos.x=this.gap;
this.pos.y=ig.system.height-this.size.y-this.gap;
break;
default:this.pos.x=this.gap,this.pos.y=this.gap
}this.identifier&&
(ig.sizeHandler.dynamicClickableEntityDivs[this.identifier]={

},ig.sizeHandler.dynamicClickableEntityDivs[this.identifier].width=this.size.x,ig.sizeHandler.dynamicClickableEntityDivs[this.identifier].height=this.size.y,ig.sizeHandler.dynamicClickableEntityDivs[this.identifier].entity_pos_x=this.pos.x,ig.sizeHandler.dynamicClickableEntityDivs[this.identifier].entity_pos_y=this.pos.y)
},draw:function(){
if(this.isReady&&this.isShown){
var e=ig.system.context;
e.save();
e.setTransform(1,0,0,1,0,0);
ig.Fullscreen.isFullscreen()?
this.exitImage.draw(this.pos.x,this.pos.y):this.enterImage.draw(this.pos.x,this.pos.y);
e.restore()
}
},createClickableOutboundLayer:function(){
var e=this.identifier,f=this.invisImagePath,g=ig.domHandler.create("div");
ig.domHandler.attr(g,"id",e);
ig.domHandler.attr(g,"onclick","ig.Fullscreen.toggleFullscreen()");
var j=ig.domHandler.create("a"),m=ig.domHandler.create("img");
ig.domHandler.css(m,{
width:"100%",height:"100%"
});
ig.domHandler.attr(m,"src",f);
f=Math.min(ig.sizeHandler.scaleRatioMultiplier.x,
ig.sizeHandler.scaleRatioMultiplier.y);
if(ig.ua.mobile){
var n=ig.domHandler.getElementById("#canvas"),s=ig.domHandler.getOffsets(n),n=s.left,s=s.top;
if(ig.sizeHandler.disableStretchToFitOnMobileFlag)var n=Math.floor(n+this.pos.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px",s=Math.floor(s+this.pos.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px",t=Math.floor(this.size.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px",f=Math.floor(this.size.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px";
else n=Math.floor(this.pos.x*
ig.sizeHandler.sizeRatio.x)+"px",s=Math.floor(this.pos.y*ig.sizeHandler.sizeRatio.y)+"px",t=Math.floor(this.size.x*ig.sizeHandler.sizeRatio.x)+"px",f=Math.floor(this.size.y*ig.sizeHandler.sizeRatio.y)+"px"
}else n=ig.domHandler.getElementById("#canvas"),s=ig.domHandler.getOffsets(n),n=s.left,s=s.top,ig.sizeHandler.enableStretchToFitOnDesktopFlag?(n=Math.floor(n+this.pos.x*ig.sizeHandler.sizeRatio.x)+"px",s=Math.floor(s+this.pos.y*ig.sizeHandler.sizeRatio.y)+"px",t=Math.floor(this.size.x*ig.sizeHandler.sizeRatio.x)+
"px",f=Math.floor(this.size.y*ig.sizeHandler.sizeRatio.y)+"px"):(n=Math.floor(n+this.pos.x*f)+"px",s=Math.floor(s+this.pos.y*f)+"px",t=Math.floor(this.size.x*f)+"px",f=Math.floor(this.size.y*f)+"px");
ig.domHandler.css(g,{
"float":"left",position:"absolute",left:n,top:s,width:t,height:f,"z-index":3
});
ig.domHandler.appendChild(j,m);
ig.domHandler.appendChild(g,j);
ig.domHandler.appendToBody(g);
ig.Fullscreen.divs[e]={

};
ig.Fullscreen.divs[e].width=this.size.x;
ig.Fullscreen.divs[e].height=this.size.y;
ig.Fullscreen.divs[e].entity_pos_x=
this.pos.x;
ig.Fullscreen.divs[e].entity_pos_y=this.pos.y
}
})
});
ig.baked=!0;

ig.module("plugins.responsive").requires("plugins.handlers.size-handler").defines(function(){
ig.SizeHandler.inject({
minW:900,minH:1600,firstResize:!0,sizeCalcs:function(){
var e=window.innerWidth,f=window.innerHeight,g,j;
this.r0=this.minW/this.minH;
var m=e/f;
m<this.r0?(g=this.minW,j=Math.round(g/m)):(j=this.minH,g=Math.round(j*m));
ig.system&&(this.dx=(ig.system.width-g)/2,this.dy=(ig.system.height-j)/2,ig.system.resize(g,j,this.scale));
this.windowSize=new Vector2(e,f);
this.scaleRatioMultiplier=new Vector2(e/
g,f/j);
this.desktop.actualResolution=new Vector2(e,f);
this.mobile.actualResolution=new Vector2(e,f);
this.desktop.actualSize=new Vector2(e,f);
this.mobile.actualSize=new Vector2(e,f);
ig.game?(ig.game.midX=ig.system.width/2,ig.game.midY=ig.system.height/2,this.firstResize&&(this.firstResize=!1,this.dx=(this.minW-g)/2,this.dy=(this.minH-j)/2),ig.game.screen.x+=this.dx,ig.game.screen.y+=this.dy,ig.game.update(),this.repositionEntities(),ig.game.draw()):ig.loader&&ig.loader.draw()
},repositionEntities:function(){
ig.game.entities.forEach(function(e){
e&&
"function"===typeof e.repos&&e.repos()
})
},reorient:function(){
this.resize();
ig.ua.mobile&&this.resizeAds()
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
},splash:new ig.Image("branding/splash1.png"),init:function(e,f,g){
this.parent(e,f,g);
320>=ig.system.width?(this.size.x=320,this.size.y=200):(this.size.x=480,this.size.y=240);
this.pos.x=(ig.system.width-this.size.x)/
2;
this.pos.y=-this.size.y-200;
this.endPosY=(ig.system.height-this.size.y)/2;
e=this.tween({
pos:{
y:this.endPosY
}
},0.5,{
easing:ig.Tween.Easing.Bounce.EaseIn
});
f=this.tween({

},2.5,{
onComplete:function(){
ig.game.director.loadLevel(ig.game.director.currentLevel)
}
});
e.chain(f);
e.start();
this.currentAnim=this.anims.idle
},createClickableLayer:function(){
console.log("Build clickable layer");
this.checkClickableLayer("branding-splash",_SETTINGS.Branding.Logo.Link,_SETTINGS.Branding.Logo.NewWindow)
},doesClickableLayerExist:function(e){
for(k in dynamicClickableEntityDivs)if(k==
e)return!0;
return!1
},checkClickableLayer:function(e,f,g){
"undefined"==typeof wm&&(this.doesClickableLayerExist(e)?(ig.game.showOverlay([e]),$("#"+e).find("[href]").attr("href",f)):this.createClickableOutboundLayer(e,f,"media/graphics/misc/invisible.png",g))
},createClickableOutboundLayer:function(e,f,g,j){
var m=ig.$new("div");
m.id=e;
document.body.appendChild(m);
m=$("#"+m.id);
m.css("float","left");
m.css("position","absolute");
if(ig.ua.mobile){
var n=window.innerHeight/mobileHeight,s=window.innerWidth/
mobileWidth;
m.css("left",this.pos.x*s);
m.css("top",this.pos.y*n);
m.css("width",this.size.x*s);
m.css("height",this.size.y*n)
}else n=w/2-destW/2,s=h/2-destH/2,console.log(n,s),m.css("left",n+this.pos.x*multiplier),m.css("top",s+this.pos.y*multiplier),m.css("width",this.size.x*multiplier),m.css("height",this.size.y*multiplier);
j?m.html("<a target='_blank' href='"+f+"'><img style='width:100%;
height:100%' src='"+g+"'></a>"):m.html("<a href='"+f+"'><img style='width:100%;
height:100%' src='"+g+"'></a>");

dynamicClickableEntityDivs[e]={

};
dynamicClickableEntityDivs[e].width=this.size.x*multiplier;
dynamicClickableEntityDivs[e].height=this.size.y*multiplier;
dynamicClickableEntityDivs[e].entity_pos_x=this.pos.x;
dynamicClickableEntityDivs[e].entity_pos_y=this.pos.y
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
collides:ig.Entity.COLLIDES.NEVER,type:ig.Entity.TYPE.A,size:new Vector2(48,48),fillColor:null,zIndex:1E3,init:function(e,f,g){
this.parent(e,f,g);
!ig.global.wm&&!isNaN(g.zIndex)&&(this.zIndex=g.zIndex);
e=Math.floor(256*Math.random());
f=Math.floor(256*Math.random());
g=Math.floor(256*Math.random());
this.fillColor="rgba("+e+","+g+","+f+",1)"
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
pos:new Vector2(0,0),size:new Vector2(0,0),identifier:null,invisImagePath:"media/graphics/misc/invisible.png",init:function(e){
this.pos=new Vector2(e.pos.x,e.pos.y);
this.size=new Vector2(e.size.x,e.size.y);
var f="more-games",g="https://example.invalid",j=!1;
e.div_layer_name&&(f=e.div_layer_name);
e.link&&(g=e.link);
e.newWindow&&(j=e.newWindow);
this.createClickableLayer(f,
g,j)
},createClickableLayer:function(e,f,g){
this.identifier=e;
var j=ig.domHandler.getElementById("#"+e);
j?(ig.domHandler.show(j),ig.domHandler.attr(j,"href",f)):this.createClickableOutboundLayer(e,f,this.invisImagePath,g)
},update:function(e,f){
this.pos.x===e&&this.pos.y===f||this.updatePos(e,f)
},updatePos:function(e,f){
this.pos.x=e;
this.pos.y=f;
ig.sizeHandler.dynamicClickableEntityDivs[this.identifier]={

};
ig.sizeHandler.dynamicClickableEntityDivs[this.identifier].width=this.size.x;
ig.sizeHandler.dynamicClickableEntityDivs[this.identifier].height=
this.size.y;
ig.sizeHandler.dynamicClickableEntityDivs[this.identifier].entity_pos_x=this.pos.x;
ig.sizeHandler.dynamicClickableEntityDivs[this.identifier].entity_pos_y=this.pos.y
},createClickableOutboundLayer:function(e,f,g,j){
var m=ig.domHandler.create("div");
ig.domHandler.attr(m,"id",e);
var n=ig.domHandler.create("a");
ig.domHandler.addEvent(m,"mousedown",function(e){
e.preventDefault()
});
j?(ig.domHandler.attr(n,"href",f),ig.domHandler.attr(n,"target","_blank")):ig.domHandler.attr(n,"href",f);
f=ig.domHandler.create("img");

ig.domHandler.css(f,{
width:"100%",height:"100%"
});
ig.domHandler.attr(f,"src",g);
g=Math.min(ig.sizeHandler.scaleRatioMultiplier.x,ig.sizeHandler.scaleRatioMultiplier.y);
if(ig.ua.mobile){
j=ig.domHandler.getElementById("#canvas");
var s=ig.domHandler.getOffsets(j);
j=s.left;
s=s.top;
if(ig.sizeHandler.disableStretchToFitOnMobileFlag){
j=Math.floor(j+this.pos.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px";
var s=Math.floor(s+this.pos.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px",t=Math.floor(this.size.x*ig.sizeHandler.scaleRatioMultiplier.x)+
"px";
g=Math.floor(this.size.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px"
}else j=Math.floor(this.pos.x*ig.sizeHandler.sizeRatio.x)+"px",s=Math.floor(this.pos.y*ig.sizeHandler.sizeRatio.y)+"px",t=Math.floor(this.size.x*ig.sizeHandler.sizeRatio.x)+"px",g=Math.floor(this.size.y*ig.sizeHandler.sizeRatio.y)+"px"
}else j=ig.domHandler.getElementById("#canvas"),s=ig.domHandler.getOffsets(j),j=s.left,s=s.top,j=Math.floor(j+this.pos.x*g)+"px",s=Math.floor(s+this.pos.y*g-ig.game.screen.y)+"px",t=Math.floor(this.size.x*
g)+"px",g=Math.floor(this.size.y*g)+"px";
ig.domHandler.css(m,{
"float":"left",position:"absolute",left:j,top:s,width:t,height:g,"z-index":3
});
ig.domHandler.addEvent(m,"mousemove",ig.input.mousemove.bind(ig.input),!1);
ig.domHandler.appendChild(n,f);
ig.domHandler.appendChild(m,n);
ig.domHandler.appendToBody(m);
ig.sizeHandler.dynamicClickableEntityDivs[e]={

};
ig.sizeHandler.dynamicClickableEntityDivs[e].width=this.size.x;
ig.sizeHandler.dynamicClickableEntityDivs[e].height=this.size.y;
ig.sizeHandler.dynamicClickableEntityDivs[e].entity_pos_x=
this.pos.x;
ig.sizeHandler.dynamicClickableEntityDivs[e].entity_pos_y=this.pos.y
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-branding-logo").requires("game.entities.buttons.button","plugins.clickable-div-layer").defines(function(){
EntityButtonBrandingLogo=EntityButton.extend({
type:ig.Entity.TYPE.A,gravityFactor:0,logo:new ig.AnimationSheet("branding/logo.png",_SETTINGS.Branding.Logo.Width,_SETTINGS.Branding.Logo.Height),zIndex:10001,size:{
x:64,y:66
},clickableLayer:null,link:null,newWindow:!1,div_layer_name:"branding-logo",name:"brandinglogo",init:function(e,f,g){
this.parent(e,f,g);

if(!ig.global.wm){
if("undefined"==typeof wm)if(_SETTINGS.Branding.Logo.Enabled)this.size.x=_SETTINGS.Branding.Logo.Width,this.size.y=_SETTINGS.Branding.Logo.Height,this.anims.idle=new ig.Animation(this.logo,0,[0],!0),this.currentAnim=this.anims.idle,g&&g.centralize&&(this.pos.x=ig.system.width/2-this.size.x/2,console.log("centralize true ... centering branded logo ...")),_SETTINGS.Branding.Logo.LinkEnabled&&(this.link=_SETTINGS.Branding.Logo.Link,this.newWindow=_SETTINGS.Branding.Logo.NewWindow,this.clickableLayer=
new ClickableDivLayer(this));
else{
this.kill();
return
}this.div_layer_name=g.div_layer_name?g.div_layer_name:"branding-logo"
}
},show:function(){
var e=ig.domHandler.getElementById("#"+this.div_layer_name);
ig.domHandler.show(e)
},hide:function(){
var e=ig.domHandler.getElementById("#"+this.div_layer_name);
ig.domHandler.hide(e)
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
},_wmDrawBox:!0,_wmBoxColor:"rgba(0, 0, 255, 0.7)",init:function(e,f,g){
this.parent(e,f,g);
if(g)switch(console.log("settings found ... using that div layer name"),e=g.div_layer_name,console.log("settings.centralize:",g.centralize),g.centralize){
case "true":console.log("centralize true");

centralize=!0;
break;
case "false":console.log("centralize false");
centralize=!1;
break;
default:console.log("default ... centralize false"),centralize=!1
}else e="branding-logo",centralize=!1;
if("undefined"==typeof wm){
if(_SETTINGS.Branding.Logo.Enabled)try{
ig.game.spawnEntity(EntityButtonBrandingLogo,this.pos.x,this.pos.y,{
div_layer_name:e,centralize:centralize
})
}catch(j){
console.log(j)
}this.kill()
}
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-more-games").requires("game.entities.buttons.button","plugins.clickable-div-layer").defines(function(){
EntityButtonMoreGames=EntityButton.extend({
zIndex:9998,size:{
x:520,y:122
},animSheet:new ig.AnimationSheet("media/graphics/game/btn-moregames.png",520,122),opacity:1,fontStyle:"tw-cen-mt",clickableLayer:null,link:null,newWindow:!1,div_layer_name:"more-games",name:"moregames",init:function(e,f,g){
this.parent(e,f,g);
ig.global.wm||(this.div_layer_name=g.div_layer_name?
g.div_layer_name:"more-games",_SETTINGS.MoreGames.Enabled?(this.anims.idle=new ig.Animation(this.animSheet,0,[0],!0),this.currentAnim=this.anims.idle,_SETTINGS.MoreGames.Link&&(this.link=_SETTINGS.MoreGames.Link),_SETTINGS.MoreGames.NewWindow&&(this.newWindow=_SETTINGS.MoreGames.NewWindow),this.clickableLayer=new ClickableDivLayer(this)):this.kill())
},draw:function(){
this.parent();
var e=ig.system.context,f=35;
this.mouseOver&&(f*=this.scale.x);
e.font="bold "+f+"px "+this.fontStyle;
e.fillStyle="#60261b";

e.textAlign="center";
e.textBaseline="alphabetic";
e=ig.system.context.globalAlpha;
ig.system.context.globalAlpha=this.opacity;
ig.system.context.globalAlpha=e;
this.drawOpaqueBlack()
},update:function(){
this.parent();
if(ig.game.poppaused){
if(!ig.game.mainMenu.mainGame.ongoingGame){
var e=ig.domHandler.getElementById("#"+this.div_layer_name);
ig.domHandler.hide(e)
}
}else!ig.game.poppaused&&!ig.game.mainMenu.mainGame.ongoingGame&&(e=ig.domHandler.getElementById("#"+this.div_layer_name),ig.domHandler.show(e));

this.currentAnim.alpha=this.opacity;
e=ig.game.io.mouse.getPos();
!ig.ua.mobile&&!this.disable&&e.x>=this.pos.x&&e.x<=this.pos.x+this.size.x&&e.y>=this.pos.y&&e.y<=this.pos.y+this.size.y&&!ig.game.poppaused?(this.mouseOver=!0,this.setScale(1.1,1.1)):(this.mouseOver=!1,this.setScale(1,1))
},repos:function(){
this.pos.x=ig.system.width/2-this.size.x/2+ig.game.screen.x
},disableClick:function(){
this.disable=!0;
var e=ig.domHandler.getElementById("#"+this.div_layer_name);
ig.domHandler.hide(e)
},enableClick:function(){
this.disable=
!1;
var e=ig.domHandler.getElementById("#"+this.div_layer_name);
ig.domHandler.show(e)
},show:function(e,f){
this.disable=!0;
null==e&&(e=0.5);
var g=ig.domHandler.getElementById("#"+this.div_layer_name);
ig.domHandler.show(g);
this.repos();
this.tween({
opacity:1
},e,{
onComplete:function(){
this.disable=!1;
f?f():""
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut,delay:0
}).start()
},hide:function(e,f){
this.disable=!0;
null==e&&(e=0.5);
var g=ig.domHandler.getElementById("#"+this.div_layer_name);
ig.domHandler.hide(g);

this.tween({
opacity:0
},e,{
onComplete:function(){
this.disable=!1;
this.__oldX=this.pos.x+ig.game.screen.x;
this.pos.x=-999+ig.game.screen.x;
f?f():""
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut,delay:0
}).start()
},drawOpaqueBlack:function(){
var e=ig.system.context,f=ig.system.realWidth,g=ig.system.realHeight;
this._____showOpaqueBlack&&(e.save(),e.beginPath(),e.globalAlpha=0.8,e.rect(0,0,f,g),e.fillStyle="black",e.fill(),e.restore())
},showOpaqueBlack:function(e){
this._____showOpaqueBlack=e
},clicked:function(){
this.disable||
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.click)
},clicking:function(){

},released:function(){

}
})
});
ig.baked=!0;

ig.module("game.entities.pointer").requires("impact.entity").defines(function(){
EntityPointer=ig.Entity.extend({
checkAgainst:ig.Entity.TYPE.BOTH,size:{
x:20,y:20
},isFirstPressed:!1,isPressed:!1,isReleased:!1,isHovering:!1,hoveringItem:null,objectArray:[],clickedObjectList:[],ignorePause:!0,zIndex:5E3,check:function(e){
this.objectArray.push(e)
},clickObject:function(e){
if(this.isFirstPressed&&"function"==typeof e.clicked){
if(ig.game.__isMouseClicked)return;
ig.game.__isMouseClicked=setTimeout(function(){
delete ig.game.__isMouseClicked
},
10);
e.clicked();
this.addToClickedObjectList(e)
}this.isPressed&&!this.isReleased&&"function"==typeof e.clicking&&e.clicking();
this.isReleased&&"function"==typeof e.released&&!ig.game.__isMouseReleased&&(ig.game.__isMouseReleased=setTimeout(function(){
delete ig.game.__isMouseReleased
},10),e.released(),this.removeFromClickedObjectList(e))
},refreshPos:function(){
this.pos=ig.game.io.getClickPos()
},update:function(){
this.parent();
this.refreshPos();
var e=null,f=-1;
for(a=this.objectArray.length-1;
-1<a;
a--)this.objectArray[a].zIndex>
f&&(f=this.objectArray[a].zIndex,e=this.objectArray[a]);
if(null!=e)null!=this.hoveringItem?this.hoveringItem!=e&&("function"==typeof this.hoveringItem.leave&&this.hoveringItem.leave(),"function"==typeof e.over&&e.over()):"function"==typeof e.over&&e.over(),this.hoveringItem=e,this.clickObject(e),this.objectArray=[];
else if(null!=this.hoveringItem&&"function"==typeof this.hoveringItem.leave&&(this.hoveringItem.leave(),this.hoveringItem=null),this.isReleased){
for(e=0;
e<this.clickedObjectList.length;
e++)f=
this.clickedObjectList[e],"function"==typeof f.releasedOutside&&f.releasedOutside();
this.clickedObjectList=[]
}this.isFirstPressed=ig.input.pressed("click");
this.isReleased=ig.input.released("click");
this.isPressed=ig.input.state("click")
},addToClickedObjectList:function(e){
this.clickedObjectList.push(e)
},removeFromClickedObjectList:function(e){
for(var f=[],g=0;
g<this.clickedObjectList.length;
g++){
var j=this.clickedObjectList[g];
j!=e&&f.push(j)
}this.clickedObjectList=f
}
})
});
ig.baked=!0;

ig.module("game.entities.pointer-selector").requires("game.entities.pointer").defines(function(){
EntityPointerSelector=EntityPointer.extend({
zIndex:1E3,_wmDrawBox:!0,_wmBoxColor:"rgba(0, 0, 255, 0.7)",size:{
x:20,y:20
},init:function(e,f,g){
this.parent(e,f,g)
}
})
});
ig.baked=!0;

ig.module("game.entities.select").requires("impact.entity").defines(function(){
EntitySelect=ig.Entity.extend({
type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,collides:ig.Entity.COLLIDES.NEVER,canSelect:!1,canSelectTimerDuration:0.35,zIndex:99999,isHovering:!1,isSelected:!1,init:function(e,f,g){
this.parent(e,f,g);
this.canSelectTimer=new ig.Timer(this.canSelectTimerDuration)
},doesClickableLayerExist:function(e){
for(k in dynamicClickableEntityDivs)if(k==e)return!0;
return!1
},checkClickableLayer:function(e,
f,g){
"undefined"==typeof wm&&(this.doesClickableLayerExist(e)?(ig.game.showOverlay([e]),$("#"+e).find("[href]").attr("href",f)):this.createClickableOutboundLayer(e,f,"media/graphics/misc/invisible.png",g))
},createClickableOutboundLayer:function(e,f,g,j){
var m=ig.$new("div");
m.id=e;
document.body.appendChild(m);
$("#"+m.id).css("float","left");
$("#"+m.id).css("width",this.size.x*multiplier);
$("#"+m.id).css("height",this.size.y*multiplier);
$("#"+m.id).css("position","absolute");
var n=w/2-destW/2,s=h/
2-destH/2;
w==mobileWidth?($("#"+m.id).css("left",this.pos.x),$("#"+m.id).css("top",this.pos.y)):($("#"+m.id).css("left",n+this.pos.x*multiplier),$("#"+m.id).css("top",s+this.pos.y*multiplier));
j?$("#"+m.id).html("<a target='_blank' href='"+f+"'><img style='width:100%;
height:100%' src='"+g+"'></a>"):$("#"+m.id).html("<a href='"+f+"'><img style='width:100%;
height:100%' src='"+g+"'></a>");
dynamicClickableEntityDivs[e]={

};
dynamicClickableEntityDivs[e].width=$("#"+m.id).width();
dynamicClickableEntityDivs[e].height=
$("#"+m.id).height();
dynamicClickableEntityDivs[e].entity_pos_x=this.pos.x;
dynamicClickableEntityDivs[e].entity_pos_y=this.pos.y
},hovered:function(){
this.isHovering=!0;
this.dehoverOthers()
},dehoverOthers:function(){
var e=ig.game.getEntitiesByType(EntitySelect);
for(i=0;
i<e.length;
i++)e[i]!=this&&(e[i].isHovering=!1)
},deselectOthers:function(){
var e=ig.game.getEntitiesByType(EntitySelect);
for(i=0;
i<e.length;
i++)e[i]!=this&&(e[i].isSelected=!1)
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
var e=this.tween({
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
var f=this.tween({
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
var g=this.tween({
originX:-450,logo:{
scale:0.82
},letterM:{
scale:0.82
},text:{
originX:150
}
},0.8,{
delay:0.45,easing:ig.Tween.Easing.Back.EaseOut
}),j=this.tween({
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
e.chain(f);
f.chain(g);
g.chain(j);
e.start();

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
for(var e=[],f=0;
f<this.tweens.length;
f++)this.tweens[f].update(),this.tweens[f].complete||e.push(this.tweens[f]);
this.tweens=e
}this.updateScale()
},draw:function(){
var e=
ig.system.context;
e.fillStyle="#FFF";
e.fillRect(0,0,ig.system.width,ig.system.height);
e.save();
e.translate(ig.system.width/2,ig.system.height/2);
e.scale(this.scale.x,this.scale.y);
e.imageSmoothingEnabled=!0;
e.globalAlpha=this.text.alpha;
this.brandingText.draw(this.text.originX+this.text.x,this.text.y);
e.globalAlpha=1;
e.fillRect(this.text.cx,this.text.cy,this.originX-this.text.cx,this.text.coverH);
e.save();
e.globalAlpha=this.logo.alpha;
e.scale(this.logo.scale,this.logo.scale);
this.logoImage.draw(this.originX+
this.logo.x,this.logo.y);
e.restore();
e.save();
e.globalAlpha=this.letterM.alpha;
e.scale(this.letterM.scale,this.letterM.scale);
this.letterImage.draw(this.originX+this.letterM.x,this.letterM.y);
e.restore();
e.restore()
},updateScale:function(){
if(!this.skipUpdateScale){
var e=window.innerWidth/window.innerHeight,f=ig.system.height/1280,g=ig.system.width/1280;
if(ig.responsive)this.scale.x=this.scale.y=1<e?f:g;
else if(ig.ua.mobile&&!ig.sizeHandler.disableStretchToFitOnMobileFlag){
var j=ig.system.width/ig.system.height;

1<e?(this.scale.x=j/e*f,this.scale.y=f):(this.scale.x=g,this.scale.y=e/j*g)
}else this.skipUpdateScale=!0,g=ig.system.width/1080,this.scale.x=this.scale.y=f<g?f:g;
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

ig.module("game.entities.ingame.volume").requires("impact.entity","game.entities.buttons.button").defines(function(){
EntityMusicVolume=ig.Entity.extend({
size:{
x:520,y:63
},name:"music-volume",icon:new ig.Image("media/graphics/game/music.png"),zIndex:1E4,init:function(e,f,g){
this.parent(e,f,g);
ig.game.sortEntitiesDeferred()
},update:function(){
this.parent()
},draw:function(){
this.parent();
this.icon.draw(this.pos.x-60-ig.game.screen.x,this.pos.y-ig.game.screen.y)
}
});
EntitySoundVolume=ig.Entity.extend({
size:{
x:520,
y:63
},name:"sound-volume",icon:new ig.Image("media/graphics/game/sound.png"),zIndex:1E4,init:function(e,f,g){
this.parent(e,f,g);
ig.game.sortEntitiesDeferred()
},update:function(){
this.parent()
},draw:function(){
this.parent();
this.icon.draw(this.pos.x-60-ig.game.screen.x,this.pos.y-ig.game.screen.y)
}
});
EntityButtonMusic=EntityButton.extend({
size:{
x:70,y:72
},offset:{
x:0,y:0
},type:ig.Entity.TYPE.B,name:"btn-music",cli:!1,sfxClick:"clickSound",animSheet:new ig.AnimationSheet("media/graphics/game/volume-slide.png",
70,72),zIndex:10001,init:function(e,f,g){
this.parent(e,f,g);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},ready:function(){

},update:function(){
this.parent()
},repos:function(){

},endUp:function(){

},clicked:function(){
this.cli=!0
},clicking:function(){
this.cli&&(this.pointer=ig.game.getEntitiesByType(EntityPointer)[0],this.pos.x=this.pointer.pos.x-15,this.pos.x>ig.system.width/2+230+ig.game.screen.x?this.pos.x=ig.system.width/2+230+ig.game.screen.x:this.pos.x<ig.system.width/2-270+ig.game.screen.x&&
(this.pos.x=ig.system.width/2-270+ig.game.screen.x),ig.game.musicPos=this.pos.x,ig.game.musicVol=(this.pos.x-(ig.system.width/2-271+ig.game.screen.x))/(ig.system.width/2+230+ig.game.screen.x-(ig.system.width/2-270+ig.game.screen.x)),ig.soundHandler.bgmPlayer.volume(ig.game.musicVol),ig.game.musicVol=ig.game.musicVol,ig.game.storage.set("bwp-music-vol",ig.game.musicVol),ig.game.musicPos=ig.game.musicPos,ig.game.storage.set("bwp-music-pos",ig.game.musicPos))
},released:function(){
this.cli=!1
},draw:function(){
this.parent()
}
});

EntityButtonSound=EntityButton.extend({
size:{
x:70,y:72
},offset:{
x:0,y:0
},type:ig.Entity.TYPE.A,name:"btn-sound",cli:!1,sfxClick:"clickSound",animSheet:new ig.AnimationSheet("media/graphics/game/volume-slide.png",70,72),zIndex:10001,init:function(e,f,g){
this.parent(e,f,g);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.currentAnim.pivot.x=this.size.x/2
},ready:function(){

},update:function(){
this.parent()
},endUp:function(){

},clicked:function(){
this.cli=!0
},clicking:function(){
this.pointer=
ig.game.getEntitiesByType(EntityPointer)[0];
this.pos.x=this.pointer.pos.x-15;
this.pos.x>ig.system.width/2+230+ig.game.screen.x?this.pos.x=ig.system.width/2+230+ig.game.screen.x:this.pos.x<ig.system.width/2-270+ig.game.screen.x&&(this.pos.x=ig.system.width/2-270+ig.game.screen.x);
ig.game.soundPos=this.pos.x;
ig.game.soundVol=(this.pos.x-(ig.system.width/2-271+ig.game.screen.x))/(ig.system.width/2+230+ig.game.screen.x-(ig.system.width/2-270+ig.game.screen.x));
ig.soundHandler.sfxPlayer.volume(ig.game.soundVol);

ig.game.soundVol=ig.game.soundVol;
ig.game.storage.set("bwp-sound-vol",ig.game.soundVol);
ig.game.soundPos=ig.game.soundPos;
ig.game.storage.set("bwp-sound-pos",ig.game.soundPos)
},released:function(){
this.cli=!1
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-sfx").requires("impact.entity","game.entities.buttons.button").defines(function(){
EntityButtonSFX=EntityButton.extend({
zIndex:1E4,opacity:1,disable:!1,cli:!1,isOn:!0,size:{
x:223,y:91
},onImage:new ig.Image("media/graphics/game/btn-on.png"),offImage:new ig.Image("media/graphics/game/btn-off.png"),init:function(e,f,g){
g=g||{

};
g.btnImage=this.onImage;
this.parent(e,f,g);
this.animSheet=new ig.AnimationSheet(this.onImage.path,this.size.x,this.size.y);
this.addAnim("enabled",
1,[0],!0);
this.animSheet=new ig.AnimationSheet(this.offImage.path,this.size.x,this.size.y);
this.addAnim("disabled",1,[0],!0);
this.currentAnim=this.anims.enabled;
0==ig.game.load("sfx")?(this.isOn=!1,this.currentAnim=this.anims.disabled):(this.isOn=!0,this.currentAnim=this.anims.enabled)
},clicked:function(){

},clicking:function(){

},released:function(){
(this.isOn=!this.isOn)?(ig.game.save("sfx",1),ig.soundHandler.unmuteSFX(!0),ig.soundHandler.sfxPlayer.volume(1)):(ig.game.save("sfx",0),ig.soundHandler.muteSFX(!0),
ig.soundHandler.sfxPlayer.volume(0));
this.currentAnim=this.isOn?this.anims.enabled:this.anims.disabled
},show:function(e,f){
this.disable=!0;
null==e&&(e=0.5);
this.pos.x=this.__oldX;
this.tween({
opacity:1
},e,{
onComplete:function(){
this.disable=!1;
f?f():""
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut,delay:0
}).start()
},hide:function(e,f){
this.disable=!0;
null==e&&(e=0.5);
this.tween({
opacity:0
},e,{
onComplete:function(){
this.disable=!1;
this.setScale(1,1);
this.__oldX=this.pos.x;
this.pos.x=-999;
f?f():
""
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut,delay:0
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-bgm").requires("impact.entity","game.entities.buttons.button").defines(function(){
EntityButtonBGM=EntityButton.extend({
zIndex:1E4,opacity:1,disable:!1,cli:!1,isOn:!0,size:{
x:223,y:91
},onImage:new ig.Image("media/graphics/game/btn-on.png"),offImage:new ig.Image("media/graphics/game/btn-off.png"),init:function(e,f,g){
g=g||{

};
g.btnImage=this.onImage;
this.parent(e,f,g);
this.animSheet=new ig.AnimationSheet(this.onImage.path,this.onImage.width,this.onImage.height);

this.addAnim("enabled",1,[0],!0);
this.animSheet=new ig.AnimationSheet(this.offImage.path,this.offImage.width,this.offImage.height);
this.addAnim("disabled",1,[0],!0);
this.currentAnim=this.anims.enabled;
0==ig.game.load("bgm")?(this.isOn=!1,this.currentAnim=this.anims.disabled):(this.isOn=!0,this.currentAnim=this.anims.enabled)
},clicked:function(){

},clicking:function(){

},released:function(){
(this.isOn=!this.isOn)?(ig.game.save("bgm",1),ig.soundHandler.unmuteBGM(!0),ig.soundHandler.bgmPlayer.volume(1)):
(ig.game.save("bgm",0),ig.soundHandler.muteBGM(!0),ig.soundHandler.bgmPlayer.volume(0));
this.currentAnim=this.isOn?this.anims.enabled:this.anims.disabled
},show:function(e,f){
this.disable=!0;
null==e&&(e=0.5);
this.pos.x=this.__oldX;
this.tween({
opacity:1
},e,{
onComplete:function(){
this.disable=!1;
f?f():""
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut,delay:0
}).start()
},hide:function(e,f){
this.disable=!0;
null==e&&(e=0.5);
this.tween({
opacity:0
},e,{
onComplete:function(){
this.disable=!1;
this.setScale(1,
1);
this.__oldX=this.pos.x;
this.pos.x=-999;
f?f():""
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut,delay:0
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.panels.pause").requires("impact.entity","game.entities.ingame.volume","game.entities.buttons.button-sfx","game.entities.buttons.button-bgm").defines(function(){
new ig.Timer;
EntityPanelPause=ig.Entity.extend({
collides:ig.Entity.COLLIDES.NEVER,type:ig.Entity.TYPE.A,zIndex:9999,fontStyle:"tw-cen-mt",size:{
x:825,y:792
},spawn:!1,hiding:!1,animSheet:new ig.AnimationSheet("media/graphics/game/pop-border-settings.png",825,792),init:function(e,f,g){
this.parent(e,f,g);
this.addAnim("idle",
1,[0]);
this.spawn=!0;
ig.game.spawnEntity(EntityButtonContinue,-100,0,{
con:0
});
this.continueBtn=ig.game.entities[ig.game.entities.length-1];
ig.game.spawnEntity(EntityButtonReplayPop,-100,0,{
replay:1
});
this.replayBtn=ig.game.entities[ig.game.entities.length-1];
ig.game.spawnEntity(EntityButtonHome,-100,0);
this.homeBtn=ig.game.entities[ig.game.entities.length-1];
ig.game.spawnEntity(EntityMusicVolume,0,-100);
this.music=ig.game.entities[ig.game.entities.length-1];
ig.game.spawnEntity(EntitySoundVolume,0,
-100);
this.sound=ig.game.entities[ig.game.entities.length-1];
ig.game.spawnEntity(EntityButtonBGM,0,-100);
this.bgmBtn=ig.game.entities[ig.game.entities.length-1];
ig.game.spawnEntity(EntityButtonSFX,0,-100);
this.sfxBtn=ig.game.entities[ig.game.entities.length-1];
ig.game.sortEntitiesDeferred()
},ready:function(){

},update:function(){
this.parent();
this.currentAnim.alpha=this.opacity;
ig.game.menu?(this.homeBtn.pos.x=this.pos.x+this.size.x/2-this.homeBtn.size.x/2-67-33.5,this.homeBtn.pos.y=ig.system.height+
ig.game.screen.y,this.replayBtn.pos.x=this.pos.x+this.size.x/2-this.replayBtn.size.x/2+100.5,this.replayBtn.pos.y=ig.system.height+ig.game.screen.y,this.continueBtn.pos.x=this.pos.x+this.size.x/2-this.continueBtn.size.x/2,this.continueBtn.pos.y=this.pos.y+this.size.y/2-this.continueBtn.size.y/2+250):(this.homeBtn.pos.x=this.pos.x+this.size.x/2-this.homeBtn.size.x/2-67-134,this.homeBtn.pos.y=this.pos.y+this.size.y/2-this.homeBtn.size.y/2+250,this.continueBtn.pos.x=this.pos.x+this.size.x/2-this.continueBtn.size.x/
2,this.continueBtn.pos.y=this.pos.y+this.size.y/2-this.continueBtn.size.y/2+240,this.replayBtn.pos.x=this.pos.x+this.size.x/2-this.replayBtn.size.x/2+201,this.replayBtn.pos.y=this.pos.y+this.size.y/2-this.replayBtn.size.y/2+250);
this.music.pos.x=this.pos.x+165;
this.music.pos.y=this.pos.y+250;
this.sound.pos.x=this.pos.x+165;
this.sound.pos.y=this.pos.y+400;
this.bgmBtn.pos.x=this.pos.x+300;
this.bgmBtn.pos.y=this.pos.y+250;
this.sfxBtn.pos.x=this.pos.x+300;
this.sfxBtn.pos.y=this.pos.y+400
},draw:function(){
this.parent();

var e=ig.system.context;
e.font="bold 50px "+this.fontStyle;
e.fillStyle="#4e290f";
e.textAlign="center";
this.poptext=[_STRINGS.Game.Settings,_STRINGS.Game.Paused]
},show:function(e,f){
this.hiding=!1;
ig.game.mainMenu.mainGame.isGamePause=!0;
ig.game.mainMenu.mainGame.showOpaqueBlack(!0);
ig.game.mainMenu.scorePanel.hide();
ig.game.maingame?(ig.game.mainMenu.pauseBtn.hide(),ig.game.mainMenu.replayButton.hide()):(ig.game.mainMenu.playBtn.hide(0.1),ig.game.mainMenu.settingsBtn.hide(0.1),_SETTINGS.MoreGames.Enabled&&
ig.game.mainMenu.moreGamesBtn.hide(0.1));
this.spawn=ig.game.poppaused=!0;
for(var g=0;
g<ig.game.mainMenu.mainGame.visibleCoins.length;
g++){
var j=ig.game.mainMenu.mainGame.visibleCoins[g];
try{
j.tweenToUpperLeft()
}catch(m){

}
}ig.game.mainMenu.mainGame.____onGoingTutorial&&ig.game.mainMenu.mainGame.___handPointer&&(ig.game.mainMenu.mainGame.___handPointer.hide(),ig.game.mainMenu.mainGame.___handPointer.pauseTweens());
null==e&&(e=0.5);
g=ig.system.realWidth/2-this.size.x/2-5+ig.game.screen.x;
j=ig.system.realHeight/
2-this.size.y/2+ig.game.screen.y;
this.______isTweening||(this.______isTweening=!0,ig.game.mainMenu.playBtn.disable=!0,this.continueBtn.disable=!0,this.replayBtn.disable=!0,this.homeBtn.disable=!0,this.tween({
pos:{
x:g,y:j
}
},e,{
onComplete:function(){
delete this.______isTweening;
delete this.continueBtn.disable;
delete this.replayBtn.disable;
delete this.homeBtn.disable;
f?f():""
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut,delay:0
}).start())
},hide:function(e,f){
this.hiding=!0;
delete ig.game.mainMenu.mainGame.isGamePause;

ig.game.mainMenu.mainGame.showOpaqueBlack(!1);
ig.game.poppaused=!1;
ig.game.maingame||(ig.game.mainMenu.playBtn.show(),ig.game.mainMenu.settingsBtn.show(),_SETTINGS.MoreGames.Enabled&&ig.game.mainMenu.moreGamesBtn.show());
this.spawn=!1;
ig.game.mainMenu.mainGame.____onGoingTutorial&&ig.game.mainMenu.mainGame.___handPointer&&(ig.game.mainMenu.mainGame.___handPointer.show(),ig.game.mainMenu.mainGame.___handPointer.resumeTweens());
null==e&&(e=0.5);
var g=ig.system.realWidth/2-this.size.x/2+ig.game.screen.x,
j=-3E3+ig.game.screen.y;
this.______isTweening||(this.______isTweening=!0,ig.game.mainMenu.playBtn.disable=!1,this.continueBtn.disable=!0,this.replayBtn.disable=!0,this.homeBtn.disable=!0,this.bgmBtn.disable=!0,this.tween({
pos:{
x:g,y:j
}
},e,{
onComplete:function(){
delete this.______isTweening;
ig.game.maingame&&(ig.game.mainMenu.pauseBtn.show(),ig.game.mainMenu.replayButton.show());
delete this.continueBtn.disable;
delete this.replayBtn.disable;
delete this.homeBtn.disable;
f?f():""
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut,
delay:0
}).start())
}
})
});
ig.baked=!0;

ig.module("game.entities.panels.score").requires("impact.entity","game.entities.buttons.button").defines(function(){
new ig.Timer;
EntityPanelScore=ig.Entity.extend({
zIndex:9999,fontStyle:"tw-cen-mt",opacity:1,disable:!1,showed:!1,size:{
x:825,y:792
},type:ig.Entity.TYPE.A,animSheet:new ig.AnimationSheet("media/graphics/game/pop-border-gameover.png",825,792),scorePanel:new ig.Image("media/graphics/game/border-score.png"),init:function(e,f,g){
this.parent(e,f,g);
this.addAnim("idle",1,[0]);
ig.game.spawnEntity(EntityButtonReplayPop,
0,0,{
replay:1
});
this.replayBtn=ig.game.entities[ig.game.entities.length-1];
this.replayBtn.pos.y=-3E3+ig.game.screen.y;
ig.game.spawnEntity(EntityButtonHome,0,0);
this.homeBtn=ig.game.entities[ig.game.entities.length-1];
this.homeBtn.pos.y=-3E3+ig.game.screen.y
},ready:function(){

},update:function(){
this.parent();
this.currentAnim.alpha=this.opacity;
this.replayBtn.pos.x=this.pos.x+this.size.x/3-this.replayBtn.size.x/2;
this.replayBtn.pos.y=this.pos.y+this.size.y-this.replayBtn.size.y/2-150;
this.homeBtn.pos.x=
this.pos.x+2*this.size.x/3-this.homeBtn.size.x/2;
this.homeBtn.pos.y=this.pos.y+this.size.y-this.homeBtn.size.y/2-150
},draw:function(){
this.parent();
this.scorePanel.draw(this.pos.x+this.size.x/2-this.scorePanel.width/2-ig.game.screen.x,this.pos.y+250-ig.game.screen.y);
var e=ig.system.context;
e.textAlign="center";
e.font="bold 60px "+this.fontStyle;
e.fillStyle="#4e250f";
if(ig.game.over){
e.font="80px "+this.fontStyle;
e.fillStyle="white";
var f=parseInt(ig.game.mainMenu.mainGame.playerScore||0).toLocaleString();

e.fillText(f,ig.system.width/2,ig.system.height/2-50);
e.fillStyle="#1a1e67";
e.font="80px "+this.fontStyle;
e.fillText(_STRINGS.Game.Best,ig.system.width/2-70,ig.system.height/2+120);
e.font="80px "+this.fontStyle;
e.fillStyle="#1a1e67";
f=parseInt(ig.game.io.storage.get("bwp-highscore")||0).toLocaleString();
e.fillText(f,ig.system.width/2+100,ig.system.height/2+120)
}
},show:function(e,f){
ig.game.mainMenu.mainGame.showOpaqueBlack(!0);
ig.game.mainMenu.pausePanel.hide();
ig.game.mainMenu.pauseBtn.hide();
ig.game.mainMenu.replayButton.hide();

for(var g=0;
g<ig.game.mainMenu.mainGame.visibleCoins.length;
g++){
var j=ig.game.mainMenu.mainGame.visibleCoins[g];
try{
j.tweenToUpperLeft()
}catch(m){

}
}null==e&&(e=0.5);
g=ig.system.realWidth/2-5-this.size.x/2+ig.game.screen.x;
j=ig.system.realHeight/2-this.size.y/2+ig.game.screen.y;
this.replayBtn.disable=!0;
this.homeBtn.disable=!0;
this.tween({
pos:{
x:g,y:j
}
},e,{
onComplete:function(){
ig.game.over=!0;
delete this.replayBtn.disable;
delete this.homeBtn.disable;
f?f():""
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut,
delay:0
}).start()
},hide:function(e,f){
ig.game.mainMenu.mainGame.showOpaqueBlack(!1);
ig.game.mainMenu.pauseBtn.show();
ig.game.mainMenu.replayButton.show();
null==e&&(e=0.5);
var g=ig.system.realWidth/2-this.size.x/2+ig.game.screen.x,j=-3E3+ig.game.screen.y;
this.replayBtn.disable=!0;
this.homeBtn.disable=!0;
this.tween({
pos:{
x:g,y:j
}
},e,{
onComplete:function(){
delete this.replayBtn.disable;
delete this.homeBtn.disable;
f?f():""
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut,delay:0
}).start()
}
})
});

ig.baked=!0;

ig.module("game.entities.buttons.button-settings").requires("impact.entity","game.entities.buttons.button").defines(function(){
new ig.Timer;
EntityButtonSettings=EntityButton.extend({
zIndex:9998,fontStyle:"tw-cen-mt",opacity:1,disable:!1,cli:!1,size:{
x:520,y:122
},animSheet:new ig.AnimationSheet("media/graphics/game/btn-settings-main.png",520,122),init:function(e,f,g){
this.parent(e,f,g);
this.addAnim("idle",1,[0])
},ready:function(){

},update:function(){
this.parent();
this.currentAnim.alpha=this.opacity;

var e=ig.game.io.mouse.getPos();
!ig.ua.mobile&&e.x>=this.pos.x&&e.x<=this.pos.x+this.size.x&&e.y>=this.pos.y&&e.y<=this.pos.y+this.size.y&&!1==this.cli?(this.mouseOver=!0,this.setScale(1.1,1.1)):(this.mouseOver=this.cli=!1,this.setScale(1,1))
},repos:function(){
this.pos.x=ig.system.width/2-this.size.x/2+ig.game.screen.x
},clicked:function(){
this.cli=!0;
this.setScale(0.8,0.8);
!this.disable&&ig.game.menu&&!0==this.cli&&(ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.click),ig.game.mainMenu.pausePanel.show(),
ig.game.mainMenu.pauseBtn.hide(),ig.game.mainMenu.replayButton.hide())
},clicking:function(){

},released:function(){
this.cli=!1;
this.setScale(1,1)
},draw:function(){
this.parent();
var e=ig.system.context,f=35;
this.mouseOver&&(f*=this.scale.x);
e.font="bold "+f+"px "+this.fontStyle;
e.fillStyle="#4e290f";
e.textAlign="center";
e.textBaseline="alphabetic";
e=ig.system.context.globalAlpha;
ig.system.context.globalAlpha=this.opacity;
ig.system.context.globalAlpha=e
},disableClick:function(){
this.disable=!0
},enableClick:function(){
this.disable=
!1
},show:function(e,f){
this.disable=!0;
null==e&&(e=0.5);
this.repos();
this.tween({
opacity:1
},e,{
onComplete:function(){
this.disable=!1;
f?f():""
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut,delay:0
}).start()
},hide:function(e,f){
this.disable=!0;
null==e&&(e=0.5);
this.tween({
opacity:0
},e,{
onComplete:function(){
this.disable=!1;
this.setScale(1,1);
this.__oldX=this.pos.x+ig.game.screen.x;
this.pos.x=-999+ig.game.screen.x;
f?f():""
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut,delay:0
}).start()
}
})
});

ig.baked=!0;

ig.module("game.entities.buttons.button-home").requires("impact.entity","game.entities.buttons.button").defines(function(){
new ig.Timer;
timer=new ig.Timer;
EntityButtonHome=EntityButton.extend({
zIndex:1E4,opacity:1,disable:!1,cli:!1,clic:!1,size:{
x:145,y:155
},animSheet:new ig.AnimationSheet("media/graphics/game/btn-home.png",145,155),init:function(e,f,g){
this.parent(e,f,g);
this.addAnim("idle",1,[0]);
this.timinghide=new ig.Timer
},ready:function(){

},update:function(){
this.parent();
this.currentAnim.alpha=this.opacity;

var e=ig.game.io.mouse.getPos();
!ig.ua.mobile&&e.x>=this.pos.x&&e.x<=this.pos.x+this.size.x&&e.y>=this.pos.y&&e.y<=this.pos.y+this.size.y&&!1==this.cli?(this.mouseOver=!0,this.setScale(1.1,1.1)):(this.mouseOver=this.cli=!1,this.setScale(1,1))
},clicked:function(){
ig.game.over=!1;
this.cli=!0;
this.setScale(0.8,0.8)
},clicking:function(){

},released:function(){
this.cli=!1;
this.setScale(1,1);
this.disable||(ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.click),ig.game.mainMenu.scorePanel.hide(),
ig.game.mainMenu.goToMainMenu(),this.clic=!0)
},draw:function(){
this.parent()
},show:function(e,f){
this.disable=!0;
this.hiding=!1;
null==e&&(e=0.5);
this.pos.x=this.__oldX+ig.game.screen.x;
this.tween({
opacity:1
},e,{
onComplete:function(){
this.disable=!1;
f?f():""
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut,delay:0
}).start()
},hide:function(e,f){
this.hiding=this.disable=!0;
null==e&&(e=0.5);
this.tween({
opacity:0
},e,{
onComplete:function(){
this.disable=!1;
this.setScale(1,1);
this.__oldX=this.pos.x+ig.game.screen.x;

this.pos.x=-999+ig.game.screen.x;
f?f():""
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut,delay:0
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-play").requires("impact.entity","game.entities.buttons.button").defines(function(){
new ig.Timer;
EntityButtonPlay=EntityButton.extend({
zIndex:9998,fontStyle:"tw-cen-mt",opacity:1,disable:!1,cli:!1,size:{
x:520,y:122
},animSheet:new ig.AnimationSheet("media/graphics/game/btn-play.png",520,122),init:function(e,f,g){
this.parent(e,f,g);
this.addAnim("idle",1,[0])
},ready:function(){

},update:function(){
this.parent();
this.currentAnim.alpha=this.opacity;
var e=ig.game.io.mouse.getPos();

!ig.ua.mobile&&e.x>=this.pos.x&&e.x<=this.pos.x+this.size.x&&e.y>=this.pos.y&&e.y<=this.pos.y+this.size.y&&!1==this.cli?(this.mouseOver=!0,this.setScale(1.1,1.1)):(this.mouseOver=this.cli=!1,this.setScale(1,1))
},repos:function(){
this.pos.x=ig.system.width/2-this.size.x/2+ig.game.screen.x
},clicked:function(){
this.cli=!0;
this.setScale(0.8,0.8);
!this.disable&&!0==this.cli&&(this.disable=!0,ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.click),ig.game.mainMenu.goToMainGame())
},clicking:function(){

},
released:function(){
this.cli=!1;
this.setScale(1,1)
},draw:function(){
this.parent();
var e=ig.system.context,f=40;
this.mouseOver&&(f*=this.scale.x);
e.font="bold "+f+"px "+this.fontStyle;
e.fillStyle="#4e290f";
e.textAlign="center";
e.textBaseline="alphabetic";
e=ig.system.context.globalAlpha;
ig.system.context.globalAlpha=this.opacity;
ig.system.context.globalAlpha=e
},disableClick:function(){
this.disable=!0
},enableClick:function(){
this.disable=!1
},show:function(e,f){
this.disable=!1;
null==e&&(e=0.5);
this.repos();

this.tween({
opacity:1
},e,{
onComplete:function(){
this.disable=!1;
f?f():""
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut,delay:0
}).start()
},hide:function(e,f){
this.disable=!0;
null==e&&(e=0.5);
this.tween({
opacity:0
},e,{
onComplete:function(){
this.disable=!0;
this.setScale(1,1);
this.__oldX=this.pos.x+ig.game.screen.x;
this.pos.x=-999+ig.game.screen.x;
f?f():""
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut,delay:0
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-continue").requires("impact.entity","game.entities.buttons.button").defines(function(){
new ig.Timer;
EntityButtonContinue=EntityButton.extend({
zIndex:1E4,opacity:1,disable:!1,cli:!1,size:{
x:250,y:250
},data:{
animSheet:["media/graphics/game/btn-continue.png","media/graphics/game/btn-ok.png"],size:[{
x:250,y:250
},{
x:250,y:250
}],offset:[{
x:0,y:0
},{
x:0,y:0
}],sprite:[{
x:250,y:250
},{
x:250,y:250
}],anims:[[[0]],[[0]]]
},init:function(e,f,g){
this.parent(e,f,g);
this.size=
this.data.size[g.con];
this.offset=this.data.offset[g.con];
this.sprite=this.data.sprite[g.con];
this.animSheet=new ig.AnimationSheet(this.data.animSheet[g.con],this.sprite.x,this.sprite.y);
this.addAnim("idle",1,this.data.anims[g.con][0]);
this.currentAnim.pivot.x=this.size.x/2
},ready:function(){

},update:function(){
this.parent();
this.currentAnim.alpha=this.opacity;
var e=ig.game.io.mouse.getPos();
!ig.ua.mobile&&e.x>=this.pos.x&&e.x<=this.pos.x+this.size.x&&e.y>=this.pos.y&&e.y<=this.pos.y+this.size.y&&
!1==this.cli?(this.mouseOver=!0,this.setScale(1.1,1.1)):(this.mouseOver=this.cli=!1,this.setScale(1,1))
},clicked:function(){
this.cli=!0;
this.setScale(0.8,0.8)
},clicking:function(){

},released:function(){
this.cli=!1;
this.setScale(1,1);
this.disable||(ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.click),ig.game.mainMenu.pausePanel.hide())
},draw:function(){
this.parent();
this.sprite==this.data.sprite[1]&&(!1==this.cli?this.fnDrawText(ig.system.context,_STRINGS.Game.Ok,this.pos.x+48,
this.pos.y+60,"#ffffff","28pt tw-cen-mt"):this.fnDrawText(ig.system.context,_STRINGS.Game.Ok,this.pos.x+50,this.pos.y+65,"#ffffff","32pt tw-cen-mt"))
},fnDrawText:function(e,f,g,j,m,n){
this.q=f;
this.width=g;
this.height=j;
this.textcolor=m;
this.textsize=n;
e=ig.system.context;
e.font=this.textsize;
e.textAlign="center";
e.textBaseline="alphabetic";
e.fillStyle=this.textcolor;
e.fillText(this.q,this.width,this.height)
},checkOverlapWithPointer:function(){
var e=ig.game.getEntitiesByType(EntityPointer)[0];
e.pos.x>
this.pos.x+this.size.x&&this.released();
e.pos.x+e.size.x<this.pos.x&&this.released();
e.pos.y>this.pos.y+this.size.y&&this.released();
e.pos.y+e.size.y<this.pos.y&&this.released()
},show:function(e,f){
this.disable=!0;
null==e&&(e=0.5);
this.pos.x=this.__oldX;
this.tween({
opacity:1
},e,{
onComplete:function(){
this.disable=!1;
f?f():""
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut,delay:0
}).start()
},hide:function(e,f){
this.disable=!0;
null==e&&(e=0.5);
this.tween({
opacity:0
},e,{
onComplete:function(){
this.disable=
!1;
this.setScale(1,1);
this.__oldX=this.pos.x;
this.pos.x=-999;
f?f():""
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut,delay:0
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-replay").requires("impact.entity","game.entities.buttons.button").defines(function(){
new ig.Timer;
EntityButtonReplay=EntityButton.extend({
zIndex:1E4,opacity:1,disable:!1,cli:!1,size:{
x:145,y:155
},data:{
animSheet:["media/graphics/game/btn-replay.png","media/graphics/game/btn-replay-over.png"],size:[{
x:145,y:155
},{
x:145,y:155
}],offset:[{
x:0,y:0
},{
x:0,y:0
}],sprite:[{
x:145,y:155
},{
x:145,y:155
}],anims:[[[0]],[[0]]]
},init:function(e,f,g){
this.parent(e,f,g);
this.size=
this.data.size[g.replay];
this.offset=this.data.offset[g.replay];
this.sprite=this.data.sprite[g.replay];
this.animSheet=new ig.AnimationSheet(this.data.animSheet[g.replay],this.sprite.x,this.sprite.y);
this.addAnim("idle",1,this.data.anims[g.replay][0]);
this.currentAnim.pivot.x=this.size.x/2
},ready:function(){

},update:function(){
this.parent();
this.currentAnim.alpha=this.opacity;
var e=ig.game.io.mouse.getPos();
!ig.ua.mobile&&e.x>=this.pos.x&&e.x<=this.pos.x+this.size.x&&e.y>=this.pos.y&&e.y<=this.pos.y+
this.size.y&&!1==this.cli?(this.mouseOver=!0,this.setScale(1.1,1.1)):(this.mouseOver=this.cli=!1,this.setScale(1,1))
},repos:function(){
this.pos.x=ig.system.width-this.size.x-30+ig.game.screen.x;
this.pos.y=30+ig.game.screen.y
},clicked:function(){
ig.game.over=!1;
this.cli=!0;
this.setScale(0.8,0.8)
},clicking:function(){

},released:function(){
this.cli=!1;
this.setScale(1,1);
this.disable||(ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.click),ig.game.mainMenu.pausePanel.hide(),ig.game.mainMenu.scorePanel.hide(),
ig.game.mainMenu.mainGame.playerScore=0,ig.game.mainMenu.mainGame.startNewGame(),ig.game.mainMenu.mainGame.____onGoingTutorial&&(delete ig.game.mainMenu.mainGame.____onGoingTutorial,ig.game.mainMenu.mainGame.___handPointer.stopTweens(),ig.game.mainMenu.mainGame.___handPointer.pos.x=-999,ig.game.mainMenu.mainGame.___handPointer.pos.y=-999))
},draw:function(){
this.parent()
},show:function(e,f){
this.status=this.disable=!0;
null==e&&(e=0.2);
this.repos();
this.tween({
opacity:1
},e,{
onComplete:function(){
this.disable=
!1;
f?f():""
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut,delay:0
}).start()
},hide:function(e,f){
this.disable=!0;
this.status=!1;
null==e&&(e=0.2);
this.tween({
opacity:0
},e,{
onComplete:function(){
this.disable=!0;
this.setScale(1,1);
this.pos.x=-999+ig.game.screen.x;
f?f():""
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut,delay:0
}).start()
}
});
EntityButtonReplayPop=EntityButtonReplay.extend({
zIndex:1E4,opacity:1,disable:!1,cli:!1,size:{
x:145,y:155
},data:{
animSheet:["media/graphics/game/btn-replay.png",
"media/graphics/game/btn-replay-over.png"],size:[{
x:145,y:155
},{
x:145,y:155
}],offset:[{
x:0,y:0
},{
x:0,y:0
}],sprite:[{
x:145,y:155
},{
x:145,y:155
}],anims:[[[0]],[[0]]]
},init:function(e,f,g){
this.parent(e,f,g)
},ready:function(){
this.parent()
},update:function(){
this.parent()
},clicked:function(){
this.parent();
ig.game.over=!1
},clicking:function(){
this.parent()
},released:function(){
this.parent()
},draw:function(){
this.parent()
},show:function(){
this.parent()
},hide:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-select").requires("impact.entity","game.entities.buttons.button").defines(function(){
new ig.Timer;
EntityButtonSelect=EntityButton.extend({
zIndex:1E4,fontStyle:"tw-cen-mt",opacity:1,disable:!1,size:{
x:231,y:75
},animSheet:new ig.AnimationSheet("media/graphics/game/btn-pink.png",231,75),init:function(e,f,g){
this.parent(e,f,g);
this.addAnim("idle",1,[0])
},ready:function(){

},update:function(){
this.parent();
var e=ig.game.io.mouse.getPos();
!ig.ua.mobile&&e.x>=this.pos.x&&
e.x<=this.pos.x+this.size.x&&e.y>=this.pos.y&&e.y<=this.pos.y+this.size.y?(this.mouseOver=!0,this.setScale(1.1,1.1)):(this.mouseOver=!1,this.setScale(1,1));
var f=ig.game.mainMenu.mainGame.gameThemes,e=ig.game.io.storage.get("premiumwood-unlockedthemes")||{

},g=ig.game.mainMenu.themePanel.currentPreviewIndex||0,f=f[g],j=ig.game.io.storage.get("bwp-playercoins")||0,m=ig.game.io.storage.get("bwp-indexselectedtheme")||0;
this.opacity=f&&f.price&&!e[f.name]&&f.price>j||g==m?0:1;
this.currentAnim.alpha=this.opacity
},
clicked:function(){

},clicking:function(){
this.setScale(0.95,0.95)
},released:function(){

},draw:function(){
this.parent();
var e=ig.system.context,f=22;
this.mouseOver&&(f*=this.scale.x);
e.font=f+"px "+this.fontStyle;
e.fillStyle="white";
e.textAlign="center";
var g=ig.system.context.globalAlpha,j=ig.game.io.storage.get("premiumwood-unlockedthemes")||{

},m=this.gameThemes[ig.game.mainMenu.themePanel.currentPreviewIndex||0];
ig.system.context.globalAlpha=this.opacity;
m&&m.price&&!j[m.name]?e.fillText(_STRINGS.Game.ButtonLabels.BuyTheme+
" $"+m.price,this.pos.x+this.size.x/2,this.pos.y+this.size.y/2+f/2.5):e.fillText(_STRINGS.Game.ButtonLabels.SelectTheme,this.pos.x+this.size.x/2,this.pos.y+this.size.y/2+f/2.5);
ig.system.context.globalAlpha=g
},show:function(e,f){
this.disable=!0;
null==e&&(e=0.5);
this.pos.x=this.__oldX;
this.tween({
opacity:1
},e,{
onComplete:function(){
this.disable=!0;
f?f():""
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut,delay:0
}).start()
},hide:function(e,f){
this.disable=!0;
null==e&&(e=0.5);
this.tween({
opacity:0
},
e,{
onComplete:function(){
this.disable=!1;
this.setScale(1,1);
this.__oldX=this.pos.x;
this.pos.x=-999;
f?f():""
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut,delay:0
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-pause").requires("impact.entity","game.entities.buttons.button").defines(function(){
new ig.Timer;
EntityButtonPause=EntityButton.extend({
zIndex:10002,opacity:1,disable:!1,cli:!1,size:{
x:145,y:155
},animSheet:new ig.AnimationSheet("media/graphics/game/btn-settings.png",145,155),init:function(e,f,g){
this.parent(e,f,g);
this.addAnim("idle",1,[0])
},ready:function(){

},update:function(){
this.parent();
var e=ig.game.io.mouse.getPos();
!ig.ua.mobile&&e.x>=this.pos.x&&e.x<=
this.pos.x+this.size.x&&e.y>=this.pos.y&&e.y<=this.pos.y+this.size.y&&!1==this.cli?(this.mouseOver=!0,this.setScale(1.1,1.1)):(this.mouseOver=this.cli=!1,this.setScale(1,1));
this.currentAnim.alpha=this.opacity
},repos:function(){
this.pos.x=30+ig.game.screen.x;
this.pos.y=30+ig.game.screen.y
},clicked:function(){
this.cli=!0;
this.setScale(0.8,0.8)
},clicking:function(){

},released:function(){
this.cli=!1;
this.setScale(1,1);
!this.disable&&!ig.game.mainMenu.mainGame.isGameOver&&(ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.click),
ig.game.mainMenu.pausePanel.show())
},draw:function(){
this.parent()
},show:function(e,f){
this.disable=!0;
null==e&&(e=0.2);
this.repos();
this.tween({
opacity:1
},e,{
onComplete:function(){
this.disable=!1;
f?f():""
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut,delay:0
}).start()
},hide:function(e,f){
this.disable=!0;
null==e&&(e=0.2);
this.tween({
opacity:0
},e,{
onComplete:function(){
this.disable=!0;
this.setScale(1,1);
this.__oldX=this.pos.x+ig.game.screen.x;
this.pos.x=-999+ig.game.screen.x;
f?f():""
}.bind(this),
easing:ig.Tween.Easing.Cubic.EaseInOut,delay:0
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.settings.screenfademobile").requires("impact.entity").defines(function(){
EntityScreenFademobile=ig.Entity.extend({
size:{
x:960,y:540
},name:"screenfade-mobile",alphaFade:0,type:ig.Entity.TYPE.B,zIndex:9998,animSheet:new ig.AnimationSheet("media/graphics/game/background.png",540,960),init:function(e,f,g){
this.parent(e,f,g);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.anims.idle.alpha=0;
this.currentAnim.pivot.x=this.size.x/2;
ig.game.sortEntitiesDeferred()
},
update:function(){
this.parent()
},fadescreenAnim:function(){
this.tween({
currentAnim:{
alpha:1
}
},0.3,{
easing:ig.Tween.Easing.Sinusoidal.EaseIn
}).start()
},fadeoutAnim:function(){
this.tween({
currentAnim:{
alpha:0
}
},0.3,{
easing:ig.Tween.Easing.Sinusoidal.EaseIn
}).start()
},show:function(){
this.fadescreenAnim();
this.pos.x=0;
this.pos.y=0
},hide:function(){
this.fadeoutAnim();
this.pos.x=0;
this.pos.y=-999
}
})
});
ig.baked=!0;

ig.module("game.entities.menu").requires("impact.entity","game.entities.settings.screenfademobile","plugins.fullscreen").defines(function(){
EntityMenu=ig.Entity.extend({
zIndex:1,opacity:1,size:{
x:900,y:1600
},title:new ig.Image("media/graphics/game/title.png"),block1:new ig.Image("media/graphics/game/block-bg1.png"),block2:new ig.Image("media/graphics/game/block-bg2.png"),fullblock:new ig.Image("media/graphics/game/block-bg.png"),bg:new ig.Image("media/graphics/game/bg-plain.png"),animSheet:new ig.AnimationSheet("media/graphics/game/mainmenu-bg.png",
900,1600),init:function(e,f,g){
this.parent(e,f,g);
ig.game.menu=!0;
ig.game.mainMenu=this;
e=810;
ig.game.spawnEntity(EntityButtonPlay,0,0);
this.playBtn=ig.game.entities[ig.game.entities.length-1];
this.playBtn.pos.x=450-this.playBtn.size.x/2;
e+=40;
this.playBtn.pos.y=e-120;
e+=this.playBtn.size.y+20;
ig.game.spawnEntity(EntityButtonSettings,0,0);
this.settingsBtn=ig.game.entities[ig.game.entities.length-1];
this.settingsBtn.pos.x=450-this.settingsBtn.size.x/2;
e+=40;
this.settingsBtn.pos.y=e-150;
e+=this.settingsBtn.size.y+
40;
ig.game.spawnEntity(EntityButtonMoreGames,450-this.playBtn.size.x/2,e-160);
this.moreGamesBtn=ig.game.entities[ig.game.entities.length-1];
ig.game.spawnEntity(EntityScreenFademobile,0,0);
this.fade=ig.game.entities[ig.game.entities.length-1];
this.fade.pos.x=0;
this.fade.pos.y=0;
this.fade.hide(0);
ig.game.spawnEntity(EntityButtonPause,0,0);
this.pauseBtn=ig.game.entities[ig.game.entities.length-1];
this.pauseBtn.pos.x=470;
this.pauseBtn.pos.y=28;
this.pauseBtn.hide(0);
ig.game.spawnEntity(EntityButtonReplay,
0,0,{
replay:0
});
this.replayButton=ig.game.entities[ig.game.entities.length-1];
this.replayButton.pos.x=20;
this.replayButton.pos.y=-999+ig.game.screen.y;
this.replayButton.hide(0);
ig.game.spawnEntity(EntityMainGame,0,0);
this.mainGame=ig.game.entities[ig.game.entities.length-1];
ig.game.spawnEntity(EntityPanelPause,0,0);
this.pausePanel=ig.game.entities[ig.game.entities.length-1];
this.pausePanel.pos.x=450-this.pausePanel.size.x/2+ig.game.screen.x;
this.pausePanel.pos.y=0-this.pausePanel.size.y+ig.game.screen.y;

this.pausePanel.hide();
ig.game.spawnEntity(EntityPanelScore,0,0);
this.scorePanel=ig.game.entities[ig.game.entities.length-1];
this.scorePanel.pos.x=450-this.scorePanel.size.x/2;
this.scorePanel.pos.y=-3E3+ig.game.screen.y;
ig.game.spawnEntity(ig.FullscreenButton,5,5,{
enterImage:new ig.Image("media/graphics/misc/btn-expand.png"),exitImage:new ig.Image("media/graphics/misc/btn-shrink.png")
});
this.fullScreenBtn=ig.game.entities[ig.game.entities.length-1];
ig.game.spawnEntity(EntityPointer,0,0);
ig.game.sortEntities();

this.setGameTheme()
},draw:function(){
ig.game.drawImageScaled(this.bg);
ig.game.menu&&(this.title.draw(ig.system.width/2-this.title.width/2,ig.system.height/2-this.title.height/2-350),0<ig.system.height-ig.system.width?(this.block2.draw(0,ig.system.height-this.block1.height-90),this.block1.draw(ig.system.width-this.block1.width,ig.system.height-this.block1.height)):this.fullblock.draw(ig.system.width/2-this.fullblock.width/2,ig.system.height-this.fullblock.height));
this.parent();
this.drawOpaqueBlack()
},
update:function(){
this.parent();
this.repos()
},repos:function(){
this.pos.x=ig.system.width/2-this.size.x/2+ig.game.screen.x
},show:function(e,f){
ig.game.menu=!0;
null==e&&(e=0.2);
this.opacity=1;
this.tween({
opacity:1
},e,{
onComplete:function(){
f?f():"";
this.settingsBtn.show(0.2);
this.playBtn.show(0.2);
this.fullScreenBtn.show();
_SETTINGS.MoreGames.Enabled&&this.moreGamesBtn.show(0.2)
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut,delay:0
}).start()
},hide:function(e,f){
ig.game.menu=!1;
null==e&&(e=0.2);

this.tween({
opacity:0
},e,{
onComplete:function(){
this.__oldX=this.pos.x+ig.game.screen.x;
this.pos.x=-999+ig.game.screen.x;
f?f():""
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut,delay:0
}).start();
this.fullScreenBtn.hide(0.2);
this.settingsBtn.hide(0.2);
this.playBtn.hide(0.2);
_SETTINGS.MoreGames.Enabled&&this.moreGamesBtn.hide(0.2)
},goToMainGame:function(){
ig.Fullscreen.enableFullscreenButton=!1;
this.hide();
ig.game.maingame=!0;
this.mainGame.show();
this.pauseBtn.show();
this.replayButton.show();
this.mainGame.startNewGame();

this.pausePanel.hide();
this.fade.hide()
},goToMainMenu:function(){
ig.Fullscreen.enableFullscreenButton=!0;
this.show();
ig.game.maingame=!1;
this.mainGame.hide();
this.pauseBtn.hide();
this.replayButton.hide();
this.pausePanel.hide();
this.fade.hide()
},setGameTheme:function(e){
e||(e=ig.game.io.storage.get("bwp-theme")||"classic");
ig.game.io.storage.set("bwp-theme",e);
ig.game.theme=e
},drawOpaqueBlack:function(){
var e=ig.system.context,f=ig.system.realWidth,g=ig.system.realHeight;
this._____showOpaqueBlack&&
(e.save(),e.beginPath(),e.globalAlpha=0.8,e.rect(0,0,f,g),e.fillStyle="black",e.fill(),e.restore())
},showOpaqueBlack:function(e){
this._____showOpaqueBlack=e
},fadescreenAnim:function(e){
this.tween({
currentAnim:{
alpha:1
}
},e,{
easing:ig.Tween.Easing.Sinusoidal.EaseInOut
}).start()
},fadeoutAnim:function(e){
this.tween({
currentAnim:{
alpha:0
}
},e,{
easing:ig.Tween.Easing.Sinusoidal.EaseInOut
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.main-game").requires("impact.entity").defines(function(){
var e=new ig.Timer;
EntityMainGame=ig.Entity.extend({
zIndex:2,fontStyle:"tw-cen-mt",lastBlockColor:"",enableTestClearing:!1,enableTutorial:!0,isClearing:!1,horizontal:!1,vertical:!1,cleaning:!1,comboProgress:0.01,size:{
x:1E3,y:971
},frameBorder:new ig.Image("media/graphics/game/yellow-frame-fill.png"),cashPanel:new ig.Image("media/graphics/sprites/cash-panel.png"),scorePanel:new ig.Image("media/graphics/game/border-score-small.png"),
uiCombo:new ig.Image("media/graphics/game/ui-combo.png"),uiComboProgress:new ig.Image("media/graphics/game/ui-combo-progress.png"),tutorialPanel:new ig.Image("media/graphics/sprites/tutorial-panel.png"),tutorialHighlight:new ig.Image("media/graphics/sprites/tutorial-highlight.png"),bordering:new ig.Image("media/graphics/game/border-highscore.png"),isHidden:!1,dragPiece:null,idxPiece:null,kindPiece:null,dragPiecesDrop:[],clearLines:[],queuePieceCount:4,queuePiece:[],boardBlocks:[],playerScore:0,playerCoins:0,
linesClear:0,timePass:0,comboCount:0,statusCombo:0,playerScoreEarned:[],visibleCoins:[],lastDrop:1,labelColor:"white",board:{
size:10,pos:{
x:300,y:250
},smallSize:0.8,bigSize:1,blockAngle:0,blockSideLength:1,boardHeight:0,boardWidth:0,blockHeight:0,blockRadius:0,blockRectangleHeight:0,blockRectangleWidth:0,blockDefaultColor:"#7c7c7c",linesColor:"#232328",scoreTextColor:"#fbbb7e",scoreEarnedTextColor:"white",tutorialTextColor:"#561f01"
},blockPiece:[{
idx:1,score:10,block:[32768],color:"#bf77ff"
},{
idx:2,
score:20,block:[34816],color:"#fd7776"
},{
idx:3,score:30,block:[57344,51200],color:"#0c8bd6"
},{
idx:4,score:50,block:[61440,34952,36352,52224,19968,50240],color:"#ebd642"
},{
idx:5,score:60,block:[57888],color:"#6cd059"
},{
idx:6,score:100,block:[61152],color:"#fd7776"
}],blockPieceSpeed:900,blockPiecePos:{
spawn:{
x:1800,y:2E3
},first:{
x:50,y:1300
},second:{
x:400,y:1300
},third:{
x:700,y:1300
}
},lineFadeTime:0.3,coinDropRate:0.06,coinDropRateAccumulate:0.01,minCoinDrop:1,maxCoinDropPerLine:3,scoring:{
multiplier:0.9,
accumulationSpeed:9,"1line":200,drop:20,comboMultiplier:0.1,minimumComboCoinsSpawn:2,minimumCoinSpawn:1,timeScoreDisplay:0.5
},gameThemes:[{
name:"classic",scoreDisplayColor:"white",slot:new ig.Image("media/graphics/game/block-base.png"),slotHighlight:new ig.Image("media/graphics/game/light.png"),blocks:[new ig.Image("media/graphics/game/blocks/purple.png"),new ig.Image("media/graphics/game/blocks/red.png"),new ig.Image("media/graphics/game/blocks/blue.png"),new ig.Image("media/graphics/game/blocks/yellow.png"),
new ig.Image("media/graphics/game/blocks/green.png"),new ig.Image("media/graphics/game/blocks/red.png")],smallblocks:[new ig.Image("media/graphics/game/blocks/small/purple.png"),new ig.Image("media/graphics/game/blocks/small/red.png"),new ig.Image("media/graphics/game/blocks/small/blue.png"),new ig.Image("media/graphics/game/blocks/small/yellow.png"),new ig.Image("media/graphics/game/blocks/small/green.png"),new ig.Image("media/graphics/game/blocks/small/red.png")]
}],currentTheme:{
name:"classic",
scoreDisplayColor:"white",slot:new ig.Image("media/graphics/game/block-base.png"),slotHighlight:new ig.Image("media/graphics/game/light.png"),blocks:[new ig.Image("media/graphics/game/blocks/purple.png"),new ig.Image("media/graphics/game/blocks/red.png"),new ig.Image("media/graphics/game/blocks/red.png"),new ig.Image("media/graphics/game/blocks/blue.png"),new ig.Image("media/graphics/game/blocks/yellow.png"),new ig.Image("media/graphics/game/blocks/green.png")],smallblocks:[new ig.Image("media/graphics/game/blocks/small/purple.png"),
new ig.Image("media/graphics/game/blocks/small/red.png"),new ig.Image("media/graphics/game/blocks/small/blue.png"),new ig.Image("media/graphics/game/blocks/small/yellow.png"),new ig.Image("media/graphics/game/blocks/small/green.png"),new ig.Image("media/graphics/game/blocks/small/red.png")]
},init:function(e,g,j){
this.parent(e,g,j);
this.alphaFade=1;
this.bluecolor=this.greencolor=this.redcolor=255;
this.board.blockHeight=Math.sin(this.board.blockAngle);
this.board.blockRadius=Math.cos(this.board.blockAngle);

this.board.blockRectangleHeight=48;
this.board.blockRectangleWidth=45;
e=2*this.board.size-1;
this.board.boardWidth=this.board.blockRectangleWidth*e;
this.board.boardHeight=this.board.boardWidth-(e-1)*this.board.blockHeight;
this.canvasContext=ig.system.context;
this.hide(0)
},update:function(){
this.parent();
this.ongoingGame&&(this.generateNextPieces(),this.moveNextPieces(),this.accumulateScoring(),this.isGameOver||(this.checkDragPiece(),ig.game.mainMenu.fade.hide(),this.___lastDrop&&e.delta()-this.___lastDrop>
this.lastDrop&&this.checkValidMoves()),this.lineClearing(),this.playTutorial())
},draw:function(){
this.isHidden||this.frameBorder.draw(ig.game.midX-this.frameBorder.width/2,ig.game.midY-this.frameBorder.height/2);
this.parent();
var f=this.canvasContext,g=ig.system.realWidth,j=ig.system.realHeight;
f.save();
this.ongoingGame&&(this.drawBoardLayout(),g=900,j=1600,1<=this.comboCount?(this.roundRect(f,(ig.system.width-this.scorePanel.width-10)/2,j/7-30,this.scorePanel.width+10,this.scorePanel.height,15,!1,
!0),j="Combo "+this.comboCount):(f.shadowBlur=0,j="Combo"),f.shadowColor="white",this.uiCombo.draw((ig.system.width-this.uiCombo.width)/2,315),this.uiComboProgress.draw((ig.system.width-this.uiComboProgress.width)/2,315,0,0,this.uiComboProgress.width*this.comboProgress,this.uiComboProgress.height),f.shadowBlur=0,f.fillStyle="white",f.font="40px "+this.fontStyle,strLength=f.measureText(j).width/2,f.fillText(j,ig.system.width/2,359),this.bordering.draw(g/2-this.bordering.width/2-ig.game.screen.x,10),
this.drawDragPieceLocation(),this.drawTutorialDrop(),this.drawNextBlockPieces(),this.drawScoreBoard(),!this.isGameOver&&!this.isGamePause&&ig.input.state("click")&&250<ig.game.io.getClickPos().y&&30<ig.game.io.getClickPos().x?(this.checkForPieceDrag(),this.vertical=this.horizontal=!1):this.dragPiece&&(this.dropDragPiece(),this.dragPiece.isDrag=!1,this.dragPiece=null,this.___lastDrop=e.delta()),this.drawScoreEarnedLocation(),this.drawTutorialText(),this.drawOpaqueBlack());
f.restore()
},show:function(e,
g){
this.isHidden=!1;
this.pos.x=this.__oldX;
null==e&&(e=0.5);
this.tween({
opacity:1
},e,{
onComplete:function(){
g?g():""
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut,delay:0
}).start()
},hide:function(e,g){
this.isHidden=!0;
delete this.ongoingGame;
this.____onGoingTutorial&&(delete this.____onGoingTutorial,this.___handPointer&&this.___handPointer.stopTweens());
null==e&&(e=0.5);
this.tween({
opacity:0
},e,{
onComplete:function(){
this.__oldX=this.pos.x;
this.pos.x=-3E3+ig.game.screen.x;
g?g():""
}.bind(this),
easing:ig.Tween.Easing.Cubic.EaseInOut,delay:0
}).start()
},startNewGame:function(){
this.initializeTheme();
ig.game.maingame=!0;
this.cleaning=this.vertical=this.horizontal=!1;
delete this.isGameOver;
delete this.isGamePause;
delete this.______displayScoreEarnedLoc;
e.reset();
this.ongoingGame=!0;
this.queuePiece=[];
this.playerScore=0;
this.playerCoins=ig.game.io.storage.get("bwp-playercoins")||0;
this.visibleCoins=[];
this.alphaFade=1;
this.bluecolor=this.greencolor=this.redcolor=255;
this.statusCombo=this.comboCount=
0;
this.drawComboProgress();
this.generateNewBoard();
this.generateNextPieces();
this.enableTutorial&&this.startTutorial()
},generateNewBoard:function(){
this.boardBlocks=[];
for(var e=[[1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1]],g=this.board.size,j=0;
j<1*g;
j++){
for(var m=[],n=0;
n<g;
n++)this.enableTestClearing&&1==e[j][n]?m.push({
idx:0
}):m.push(null);
this.boardBlocks.push(m)
}
},
drawBoardLayout:function(){
for(var e=this.board.pos.x+this.board.boardWidth/2-442,g=this.board.pos.y+this.board.boardHeight/4-46,j=0;
j<this.boardBlocks.length;
j++)for(var m=this.boardBlocks[j],n=0;
n<m.length;
n++){
var s=m.length/2*this.board.blockRectangleWidth,t=j*this.board.blockRadius,l=m[n],r=this.currentTheme.slot;
this.drawBlockImageAt(e+77.5*n*this.board.blockRadius-s-ig.game.screen.x,g+1.62*j*this.board.blockRectangleHeight-t-ig.game.screen.y,r);
l&&(r=this.currentTheme.blocks[l.idx],l.isFading&&
(r=this.currentTheme.blocks[l.idx]),this.drawBlockImageAt(e+77.5*n*this.board.blockRadius-s-ig.game.screen.x,g+1.62*j*this.board.blockRectangleHeight-t-ig.game.screen.y,r,{
opacity:l.opacity
}))
}
},generateNextPieces:function(){
for(;
this.queuePiece.length<this.queuePieceCount;
){
var e=parseInt(Math.random()*this.blockPiece.length),g=parseInt(Math.random()*this.blockPiece[e].block.length),e={
idx:e,block:this.blockPiece[e].block[g],color:this.blockPiece[e].color,score:this.blockPiece[e].score,pos:{
x:2*
ig.system.width/3-340+ig.game.screen.x,y:this.blockPiecePos.spawn.y+ig.game.screen.y
}
};
this.getPieceSize(e);
this.queuePiece.push(e);
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.spawn)
}
},drawScoreBoard:function(){
var e=this.canvasContext,g=ig.system.realWidth/2;
e.save();
e.font="56px "+this.fontStyle;
e.fillStyle=e.strokeStyle="white";
var j=parseInt(this.playerScore).toLocaleString();
e.textAlign="center";
e.textBaseline="alphabetic";
this.scorePanel.draw(g-this.scorePanel.width/2,
205);
e.fillText(j,g,270);
j=ig.game.io.storage.get("bwp-highscore")||0;
e.font="45px "+this.fontStyle;
e.fillStyle="#1a1e67";
j=parseInt(j).toLocaleString();
e.textAlign="center";
e.textBaseline="alphabetic";
e.fillText(j,g,this.scorePanel.height+50);
e.restore()
},drawDragPieceLocation:function(){
var e=this.board.pos.x+this.board.boardWidth/2-442,g=this.board.pos.y+this.board.boardHeight/4-46,j;
for(j in this.boardBlocks){
var m=this.boardBlocks[j],n;
for(n in m)for(var s=m.length/2*this.board.blockRectangleWidth,
t=j*Math.cos(this.board.blockAngle),l=0;
l<this.dragPiecesDrop.length;
l++){
var r=this.dragPiecesDrop[l];
r.x==n&&r.y==j&&this.drawBlockImageAt(e+77.5*n*this.board.blockRadius-s-ig.game.screen.x,g+1.62*j*this.board.blockRectangleHeight-t-ig.game.screen.y,this.currentTheme.blocks[r.idx],{
opacity:0.3
})
}
}
},drawBlockImageAt:function(e,g,j,m){
m=m||{

};
var n=this.canvasContext;
n.save();
n.globalAlpha=m.opacity||1;
j.draw(e,g);
n.restore()
},drawBlockAt:function(e,g,j){
j=j||{

};
var m=j.type,n=j.opacity||1,s=j.percentage||
1,t=j.strokeWidth||5;
j=j.strokeColor;
var l=this.canvasContext,r=this.board.blockHeight*s,p=this.board.blockRadius*s,u=this.board.blockRectangleHeight*s,v=this.board.blockRectangleWidth*s,s=this.board.blockSideLength*s;
l.save();
l.fillStyle=l.strokeStyle=m||this.board.blockDefaultColor;
l.globalAlpha=n;
l.beginPath();
l.moveTo(e+p,g);
l.lineTo(e+v,g+r);
l.lineTo(e+v,g+r+s);
l.lineTo(e+p,g+u);
l.lineTo(e,g+s+r);
l.lineTo(e,g+r);
l.closePath();
l.fill();
j&&(l.lineWidth=t,l.fillStyle=l.strokeStyle=j,l.stroke());

l.restore()
},drawNextBlockPieces:function(){
for(var e=0;
e<this.queuePiece.length;
e++){
var g=this.queuePiece[e],j=4*this.board.blockRectangleWidth,m=4*this.board.blockRectangleHeight-3*this.board.blockHeight;
sizePer=1;
g.isDrag?(sizePer=this.board.bigSize+0.1,this.blocksize=this.currentTheme.blocks[g.idx]):(sizePer=this.board.smallSize,this.blocksize=this.currentTheme.smallblocks[g.idx]);
this.eachBlock(g.block,0,0,function(e,f){
var t=g.pos.x+g.posDiff.x+e*this.board.blockRectangleWidth*sizePer-(this.board.blockRadius-
30)*e*sizePer,l=g.pos.y+g.posDiff.y+f*this.board.blockRectangleHeight*sizePer-(this.board.blockHeight-25)*f*sizePer,t=t+(j/2-g.width/2)*sizePer,l=l+(m/2-g.height/2)*sizePer;
this.drawBlockImageAt(t-ig.game.screen.x,l-ig.game.screen.y,this.blocksize)
}.bind(this))
}
},eachBlock:function(e,g,j,m){
var n,s=0,t=0;
for(n=32768;
0<n;
n>>=1)e&n&&m(g+t,j+s),4===++t&&(t=0,++s)
},getPieceSize:function(e){
var g=0,j=0,m=0,n=0,s=0,t=0;
this.eachBlock(e.block,0,0,function(e,f){
var p=e*this.board.blockRectangleWidth-3*this.board.blockRadius*
e,u=f*this.board.blockRectangleHeight-3*this.board.blockHeight*f,v=p+this.board.blockRectangleWidth,y=u+this.board.blockRectangleHeight;
p<g&&(s+=Math.abs(g-p),g=p);
u<m&&(t+=Math.abs(m-u),m=u);
v>j&&(j=v);
y>n&&(n=y)
}.bind(this));
e.width=Math.abs(g-j);
e.height=Math.abs(m-n);
e.posDiff={
x:s,y:t
};
e.realPos={
x:g,y:m
};
return e
},moveNextPieces:function(){
for(var e=this.queuePieceCount-3,g=0;
g<this.queuePiece.length-e;
g++){
var j,m,n;
0===g?(n="first",j=this.queuePiece[0],m={
x:this.blockPiecePos.first.x,y:this.blockPiecePos.first.y
}):
1===g?(n="second",j=this.queuePiece[1],m={
x:this.blockPiecePos.second.x,y:this.blockPiecePos.second.y
}):2===g&&(n="third",j=this.queuePiece[2],m={
x:this.blockPiecePos.third.x,y:this.blockPiecePos.third.y
});
m&&j&&Math.abs(j.pos.x-j.realPos.x);
if(j&&!j.isDrag&&j.status!=n){
if(!j.slideVector){
var s=m.x-j.pos.x,t=m.y-j.pos.y,l=Math.abs(s)/this.blockPieceSpeed,r=Math.abs(t)/this.blockPieceSpeed;
j.duration=(l+r)/2;
j.completed=0;
j.slideFromPos={
x:j.pos.x,y:j.pos.y
};
j.slideVector={
x:s,y:t
}
}j.completed+=ig.system.tick/
j.duration;
j.pos.x=j.slideFromPos.x+j.slideVector.x*j.completed;
j.pos.y=j.slideFromPos.y+j.slideVector.y*j.completed;
1<=j.completed&&(j.status=n,j.pos.x=j.slideFromPos.x+j.slideVector.x,j.pos.y=j.slideFromPos.y+j.slideVector.y,delete j.slideVectogetPos)
}else j&&j.isDrag&&(s=ig.game.io.getClickPos().x,t=ig.game.io.getClickPos().y,l=4*this.board.blockRectangleWidth+50,r=4*this.board.blockRectangleHeight-3*this.board.blockHeight+50,ig.ua.mobile?(j.pos.x=57888==this.kindPiece?s-l/2-60:50240==this.kindPiece?
s-l/2-40:s-l/2,j.pos.y=t-1.5*r):(j.pos.x=57888==this.kindPiece?s-l/2-60:50240==this.kindPiece?s-l/2-40:s-l/2,j.pos.y=t-r/2))
}
},checkForPieceDrag:function(){
if(!this.dragPiece)for(var e=ig.game.io.getClickPos().x,g=ig.game.io.getClickPos().y,j=0;
j<this.queuePiece.length;
j++){
var m=this.queuePiece[j],n=m.pos.x+(4*this.board.blockRectangleWidth/2-m.width/2)*this.board.smallSize,s=m.pos.y+((4*this.board.blockRectangleHeight-3*this.board.blockHeight)/2-m.height/2)*this.board.smallSize;
if(n<=e+100&&n+m.width*
this.board.smallSize>=e-100&&s<=g+100&&s+m.height*this.board.smallSize>=g-100){
if(this.____onGoingTutorial&&0!=j)break;
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.slideUp);
m.isDrag=!0;
delete m.status;
this.dragPieceIndex=j;
this.dragPiece=m;
break
}
}
},removeQueueOnIndex:function(e){
this.queuePiece.splice(e,1);
for(e=0;
e<this.queuePiece.length;
e++){
var g=this.queuePiece[e];
delete g.status;
delete g.slideVector
}
},checkDragPiece:function(){
var e=this.dragPiece,g;
g=ig.ua.mobile?5.2:2;

if(e){
var j=ig.game.io.getClickPos().x,m=ig.game.io.getClickPos().y,j=j-this.board.pos.x-e.width/2+e.posDiff.x+this.board.blockRadius,n=this.board.blockRadius,s=this.board.size,t=2*this.board.size,e=parseInt((m-this.board.pos.y-e.height/2+e.posDiff.y+this.board.blockHeight+this.board.blockSideLength/2-this.board.blockHeight)/(this.board.blockSideLength+75)-g);
g=0;
57888==this.kindPiece||50240==this.kindPiece?e<this.board.size?g=j-n*(t-s-e)-this.board.blockRectangleWidth/2:e>=this.board.size&&(g=j-
n*(e-(t-s))-this.board.blockRectangleWidth/2):e<this.board.size?g=j-n*(t-s-e)+this.board.blockRectangleWidth/2:e>=this.board.size&&(g=j-n*(e-(t-s))+this.board.blockRectangleWidth/2);
g=parseInt(g/(this.board.blockRectangleWidth+30)+3);
j=this.dropBlockToBoard(g,e,this.dragPiece.block,this.dragPiece.color,this.board.size,this.dragPiece.idx);
this.idxPiece=this.dragPiece.idx;
this.kindPiece=this.dragPiece.block;
this.dragPiecesDrop=j?j:[]
}else this.dragPiecesDrop=[]
},dropDragPiece:function(){
if(this.____onGoingTutorial&&
this.dragPiecesDrop&&0<this.dragPiecesDrop.length){
var e=this.dragPiecesDrop[0];
this.kindPiece=this.idxPiece=null;
if(1==this.____onGoingTutorialNum&&5==e.x&&4==e.y)this.____onGoingTutorialNum=2,this.___handPointer.stopTweens(),delete this.___handPointer.isMoving,this.___handPointer.pos.x=this.blockPiecePos.first.x+80,this.___handPointer.pos.y=this.blockPiecePos.first.y+80,this.moveHandToBoard();
else if(2==this.____onGoingTutorialNum&&9==e.x&&4==e.y)this.____onGoingTutorialNum=3,this.___handPointer.stopTweens(),
delete this.___handPointer.isMoving,this.___handPointer.pos.x=this.blockPiecePos.first.x+80,this.___handPointer.pos.y=this.blockPiecePos.first.y+80,this.moveHandToBoard();
else if(3==this.____onGoingTutorialNum&&0==e.x&&5==e.y)delete this.____onGoingTutorial,this.___handPointer.stopTweens();
else return
}if(this.dragPiecesDrop&&0<this.dragPiecesDrop.length){
for(var g=0;
g<this.dragPiecesDrop.length;
g++)e=this.dragPiecesDrop[g],this.boardBlocks[e.y][e.x]={
color:e.color,idx:e.idx
};
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.drop);

e=this.dragPiecesDrop[0];
g=null;
this.hasLinesToClear()||(0<this.statusCombo&&this.statusCombo--,0==this.statusCombo&&(this.comboCount=0),this.drawComboProgress(),g={
x:e.x,y:e.y
});
this.accumulateScore(this.scoring.drop,g);
this.removeQueueOnIndex(this.dragPieceIndex);
this.findFilledBlockLines()
}
},accumulateScore:function(e,g){
this.playerScoreEarned.push({
amount:e,pos:g
})
},accumulateScoring:function(){
var e=0;
this.______playerScoreAccumulatingAmount||(this.______playerScoreAccumulatingAmount=0);
if(0<
this.playerScoreEarned.length&&0>=this.______playerScoreAccumulatingAmount){
this.______playerScoreAccumulatingAmountPer=0;
var g=this.playerScoreEarned.shift();
this.______playerScoreAccumulatingAmount+=g.amount;
this.______displayScoreEarnedLoc||(this.______displayScoreEarnedLoc=[]);
this.______displayScoreEarnedLoc.push({
amount:g.amount,pos:g.pos
})
}1>this.______playerScoreAccumulatingAmountPer&&(this.perInterval=0.05,e=this.______playerScoreAccumulatingAmount,this.______playerScoreAccumulatingAmountPer+=
e,1<=this.______playerScoreAccumulatingAmountPer&&(this.______playerScoreAccumulatingAmount=0));
this.playerScore+=e
},findFilledBlockLines:function(){
for(var e=[],g=[],j=0;
j<this.boardBlocks.length;
j++){
for(var g=this.boardBlocks[j],m=!0,n=[],s=0;
s<g.length;
s++)if(n.push({
x:j,y:s
}),!g[s]){
m=!1;
break
}m&&e.push(n);
!0==m&&(this.horizontal=!0)
}for(j=0;
j<this.boardBlocks.length;
j++){
for(var n=this.boardBlocks[j],m=!0,t=[],s=0;
s<n.length;
s++)if(g=this.transposeArray(this.boardBlocks,10),t.push({
x:s,y:j
}),
!g[j][s]){
m=!1;
break
}m&&e.push(t);
!0==m&&(this.vertical=!0)
}this.clearLines=this.clearLines.concat(e)
},hasLinesToClear:function(){
for(var e=[],g=0;
g<this.boardBlocks.length;
g++){
for(var e=this.boardBlocks[g],j=!0,m=[],n=0;
n<e.length;
n++)if(m.push({
x:n,y:g
}),!e[n]){
j=!1;
break
}if(j)return!0
}for(g=0;
g<this.boardBlocks.length;
g++){
for(var m=this.boardBlocks[g],j=!0,s=[],n=0;
n<m.length;
n++)if(e=this.transposeArray(this.boardBlocks,10),s.push({
x:g,y:n
}),!e[g][n]){
j=!1;
break
}if(j)return!0
}return!1
},transposeArray:function(e,
g){
for(var j=[],m=0;
m<e.length;
m++)j.push([]);
for(m=0;
m<e.length;
m++)for(var n=0;
n<g;
n++)j[n].push(e[m][n]);
return j
},lineClearing:function(){
if(!this.__clearingLine&&0<this.clearLines.length)1.3<=this.___comboMultiplier&&0!=this.comboCount?ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.explosion2):1.2<=this.___comboMultiplier&&0!=this.comboCount&&ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.explosion1),this.___comboMultiplier||(this.___comboMultiplier=this.scoring.multiplier),
0<this.clearLines.length&&(this.comboCount++,this.___comboMultiplier+=this.scoring.comboMultiplier,0.01!=this.comboProgress&&(this.comboProgress=0.01),this.statusCombo=3),this.drawComboProgress(),this.isClearing=!0,this.kindPiece=this.idxPiece=null,this.__clearingLine={
line:this.clearLines.shift()
},1==this.comboCount&&ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.combo1),2==this.comboCount&&ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.combo2),3==this.comboCount&&
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.combo3),4==this.comboCount&&ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.combo4),5==this.comboCount&&ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.combo5),6==this.comboCount&&ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.combo6),(7==this.comboCount||6<this.comboCount)&&ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.combo7);
else if(this.__clearingLine){
var e=
!0;
this.isClearing=!0;
for(var g=this.__clearingLine.line,e=g[0].x>g[0].y?!0:!1,j=0;
j<g.length;
j++){
var m=g[j],n=m.x,m=m.y;
this.boardBlocks[n][m]||(this.boardBlocks[n][m]={
idx:0,opacity:1
});
if(this.boardBlocks[n][m].isFading){
if(this.boardBlocks[n][m].opacity||(this.boardBlocks[n][m].opacity=1),this.boardBlocks[n][m].opacity-=ig.system.tick/this.boardBlocks[n][m].fadingTime,0.1>=this.boardBlocks[n][m].opacity){
this.boardBlocks[n][m]=null;
var s=this.board.pos.x+this.board.boardWidth/2,t=this.board.pos.y;

this.__clearingLine&&!this.__clearingLine.isScored&&(this.__clearingLine.isScored=!0,m=Math.floor(5),n=g[m].x,m=g[m].y,this.accumulateScore(this.___comboMultiplier*this.scoring["1line"]*this.comboCount,{
x:m,y:n
}));
if(j>=g.length-1){
s=this.board.pos.x-this.board.boardWidth/2+140;
t=this.board.pos.y+120;
if(e)for(var l=0;
l<=n;
l++){
if(t+=80,l==n)for(var r=0;
r<=m;
r++)ig.game.spawnEntity(EntityCanonconfetti2,(s+80*(r+1)-ig.game.screen.x)/ig.system.width,(t-ig.game.screen.y)/ig.system.height,{
color:this.lastBlockColor
})
}else for(l=
0;
l<=m;
l++)if(s+=80,l==m)for(r=0;
r<=n;
r++)ig.game.spawnEntity(EntityCanonconfetti2,(s-ig.game.screen.x)/ig.system.width,(t+80*(r+1)-ig.game.screen.y)/ig.system.height,{
color:this.lastBlockColor
});
delete this.__clearingLine;
this.cleaning=!1;
1>this.clearLines.length&&2<=this.comboCount&&ig.game.spawnEntity(EntityCanonconfetti3,0,0);
1>this.clearLines.length&&(this.cleaning=!0,this.___comboMultiplier=1)
}
}
}else this.__clearingLine.dropRate=this.coinDropRate,this.boardBlocks[n][m].isFading=!0,this.boardBlocks[n][m].fadingTime=
this.lineFadeTime
}
}else!this.__clearingLine&&1>this.clearLines.length&&(delete this.isClearing,this.cleaning=!1)
},drawComboProgress:function(){
this.tween({
comboProgress:0==this.statusCombo?0.01:this.statusCombo/3
},0.2).start()
},dropBlockToBoard:function(e,g,j,m,n,s){
10<=g&&e++;
var t=[],l=!1,r=0,p=-9999,u=0;
this.eachBlock(j,e,g,function(e,f){
p<f&&(u++,p=f,f>=n&&r++);
var g={
idx:s,x:e-r,y:f,color:m
};
if(0>g.x||0>g.y||g.y>=this.boardBlocks.length||g.x>=this.boardBlocks[g.y].length||this.boardBlocks[g.y][g.x])l=
!0;
t.push(g)
}.bind(this));
return l?null:t
},checkValidMoves:function(){
for(var e=!1,g=0;
3>g;
g++)piece=this.queuePiece[g],this.hasValidMove(piece)&&(e=!0);
e||(this.isGameOver=!0,ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.gameOver),ig.game.mainMenu.scorePanel.show(),(ig.game.io.storage.get("bwp-highscore")||0)<this.playerScore&&ig.game.io.storage.set("bwp-highscore",this.playerScore))
},hasValidMove:function(e){
for(var g=e.block,j=0;
j<this.boardBlocks.length;
j++)for(var m=0;
m<
this.boardBlocks[j].length;
m++)if(this.dropBlockToBoard(m,j,g,"black",this.board.size,e.idx))return!0;
return!1
},accumulateCoins:function(e){
e||(e=1);
this.playerCoins+=e;
ig.game.io.storage.set("bwp-playercoins",this.playerCoins)
},initializeTheme:function(){
var e=ig.game.io.storage.get("bwp-indexselectedtheme");
e||(e=0,ig.game.io.storage.set("bwp-indexselectedtheme",e));
this.currentTheme=this.gameThemes[e];
this.board.scoreEarnedTextColor=this.currentTheme.scoreDisplayColor
},startTutorial:function(){
if(!this.___handPointer){
this.____onGoingTutorial=
!0;
this.____onGoingTutorialNum=1;
ig.game.spawnEntity(EntityHandPointer,this.blockPiecePos.first.x+80,this.blockPiecePos.first.y+80);
this.___handPointer=ig.game.entities[ig.game.entities.length-1];
this.boardBlocks[4][0]={
idx:3
};
this.boardBlocks[4][1]={
idx:3
};
this.boardBlocks[4][2]={
idx:3
};
this.boardBlocks[4][3]={
idx:3
};
this.boardBlocks[4][4]={
idx:1
};
this.boardBlocks[4][6]={
idx:2
};
this.boardBlocks[4][7]={
idx:2
};
this.boardBlocks[4][8]={
idx:2
};
this.boardBlocks[5][1]={
idx:2
};
this.boardBlocks[5][2]={
idx:2
};

this.boardBlocks[5][3]={
idx:2
};
this.boardBlocks[5][4]={
idx:1
};
this.boardBlocks[5][8]={
idx:5
};
this.boardBlocks[5][9]={
idx:5
};
this.boardBlocks[6][1]={
idx:3
};
this.boardBlocks[6][2]={
idx:3
};
this.boardBlocks[6][3]={
idx:3
};
this.boardBlocks[6][4]={
idx:3
};
this.boardBlocks[6][5]={
idx:4
};
this.boardBlocks[6][6]={
idx:4
};
this.boardBlocks[6][7]={
idx:4
};
this.boardBlocks[6][8]={
idx:5
};
this.boardBlocks[6][9]={
idx:5
};
this.boardBlocks[7][7]={
idx:4
};
this.boardBlocks[8][7]={
idx:4
};
var e=this.blockPiece[3],e={
idx:3,block:e.block[2],
pos:{
x:2*ig.system.width/3-340+ig.game.screen.x,y:this.blockPiecePos.spawn.y+ig.game.screen.y
}
};
this.getPieceSize(e);
this.queuePiece[0]=e;
e=this.blockPiece[0];
e={
idx:0,block:e.block[0],pos:{
x:2*ig.system.width/3-340+ig.game.screen.x,y:this.blockPiecePos.spawn.y+ig.game.screen.y
}
};
this.getPieceSize(e);
this.queuePiece[1]=e;
e=this.blockPiece[1];
e={
idx:1,block:e.block[0],pos:{
x:2*ig.system.width/3-340+ig.game.screen.x,y:this.blockPiecePos.spawn.y+ig.game.screen.y
}
};
this.getPieceSize(e);
this.queuePiece[2]=
e
}
},playTutorial:function(){
this.____onGoingTutorial&&this.___handPointer?this.moveHandToBoard():this.___handPointer&&(this.___handPointer.pos.x=-999,this.___handPointer.pos.y=-999)
},moveHandToBoard:function(){
if(!this.___handPointer.isMoving){
var e=0,g=0,j=this.blockPiecePos.first.x+80,m=this.blockPiecePos.first.y+80;
1==this.____onGoingTutorialNum?(e=this.board.pos.x+this.board.boardWidth/4-30,g=this.board.pos.y+this.board.boardHeight/2+120):2==this.____onGoingTutorialNum?(e=this.board.pos.x+this.board.boardWidth/
2+50,g=this.board.pos.y+this.board.boardHeight/2+50):3==this.____onGoingTutorialNum&&(e=this.board.pos.x+this.board.boardWidth/4-400,g=this.board.pos.y+this.board.boardHeight/2+205);
this.___handPointer.isMoving=!0;
this.___handPointer.tween({
pos:{
x:e,y:g
}
},2.2,{
onComplete:function(){
delete this.___handPointer.isMoving;
this.___handPointer.pos.x=j;
this.___handPointer.pos.y=m;
this.____onGoingTutorial&&this.moveHandToBoard()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut,delay:0.5
}).start()
}
},drawTutorialText:function(){
if(this.____onGoingTutorial){
var e=
this.canvasContext,g=ig.system.realWidth/2-this.tutorialPanel.width/2,j=ig.system.realHeight/2-300;
this.tutorialPanel.draw(g,j);
e.save();
g+=this.tutorialPanel.width/2-5;
j+=70;
e.font="50px "+this.fontStyle;
e.fillStyle=e.strokeStyle="#6e1389";
e.textAlign="center";
1==this.____onGoingTutorialNum?(e.fillText(_STRINGS.Game.Tutorial.FirstInstructionLine1,g,j),e.fillText(_STRINGS.Game.Tutorial.FirstInstructionLine2,g,j+50)):2==this.____onGoingTutorialNum?(e.fillText(_STRINGS.Game.Tutorial.SecondInstructionLine1,
g,j),j+=50,e.fillText(_STRINGS.Game.Tutorial.SecondInstructionLine2,g,j)):3==this.____onGoingTutorialNum&&(e.fillText(_STRINGS.Game.Tutorial.ThirdInstructionLine1,g,j),j+=50,e.fillText(_STRINGS.Game.Tutorial.ThirdInstructionLine2,g,j));
e.restore()
}
},drawTutorialDrop:function(){
this.____onGoingTutorial&&(rWidth=ig.system.width,rHeight=ig.system.height,rWidthH=rWidth,perBlockSize=this.board.blockSideLength,startX=this.board.pos.x+this.board.boardWidth/2-442,startY=this.board.pos.y+this.board.boardHeight/
4-46,this._____onGoingTutorialDropOpacity?this._____onGoingTutorialDropOpacity+=this._____onGoingTutorialDropOpacityGoing:this._____onGoingTutorialDropOpacity||(this._____onGoingTutorialDropOpacity=1),0>=this._____onGoingTutorialDropOpacity?(this._____onGoingTutorialDropOpacity=0,this._____onGoingTutorialDropOpacityGoing=0.03):1<=this._____onGoingTutorialDropOpacity&&(this._____onGoingTutorialDropOpacity=1,this._____onGoingTutorialDropOpacityGoing=-0.03),1==this.____onGoingTutorialNum?(this.drawBlockImageAt(startX+
163-ig.game.screen.x,startY+305-ig.game.screen.y,this.tutorialHighlight,{
opacity:this._____onGoingTutorialDropOpacity
}),this.drawBlockImageAt(startX+163-ig.game.screen.x,startY+385-ig.game.screen.y,this.tutorialHighlight,{
opacity:this._____onGoingTutorialDropOpacity
}),this.drawBlockImageAt(startX+240-ig.game.screen.x,startY+385-ig.game.screen.y,this.tutorialHighlight,{
opacity:this._____onGoingTutorialDropOpacity
}),this.drawBlockImageAt(startX+320-ig.game.screen.x,startY+385-ig.game.screen.y,this.tutorialHighlight,
{
opacity:this._____onGoingTutorialDropOpacity
})):2==this.____onGoingTutorialNum?this.drawBlockImageAt(startX+470-ig.game.screen.x,startY+305-ig.game.screen.y,this.tutorialHighlight,{
opacity:this._____onGoingTutorialDropOpacity
}):3==this.____onGoingTutorialNum&&(this.drawBlockImageAt(startX-225-ig.game.screen.x,startY+385-ig.game.screen.y,this.tutorialHighlight,{
opacity:this._____onGoingTutorialDropOpacity
}),this.drawBlockImageAt(startX-225-ig.game.screen.x,startY+460-ig.game.screen.y,this.tutorialHighlight,
{
opacity:this._____onGoingTutorialDropOpacity
})))
},drawOpaqueBlack:function(){
var e=this.canvasContext,g=ig.system.realWidth,j=ig.system.realHeight;
this._____showOpaqueBlack&&(e.save(),e.beginPath(),e.globalAlpha=0.8,e.rect(0,0,g,j),e.fillStyle="black",e.fill(),e.restore())
},showOpaqueBlack:function(e){
this._____showOpaqueBlack=e
},isIdle:function(){
return this.___lastDrop&&e.delta()-this.___lastDrop>this.lastDrop
},drawScoreEarnedLocation:function(){
b=0;
c=4.5;
d=0;
color="#ffffff";
stroke="#3d4557";
this.hasLinesToClear()||
(32768==this.kindPiece?(b=0,color="#ffffff",this.lastBlockColor="#bf77ff"):34816==this.kindPiece?(b=21,color="#ffffff",this.lastBlockColor="#fd7776"):57344==this.kindPiece?(b=0,color="#ffffff",this.lastBlockColor="##0c8bd6"):51200==this.kindPiece?(b=0,color="#ffffff",this.lastBlockColor="##0c8bd6"):61440==this.kindPiece?(b=0,color="#ffffff",this.lastBlockColor="#ebd642"):34952==this.kindPiece?(b=69,color="#ffffff",this.lastBlockColor="#ebd642"):36352==this.kindPiece?(b=48,color="#ffffff",this.lastBlockColor=
"#ebd642"):52224==this.kindPiece?(b=20,color="#ffffff",this.lastBlockColor="#ebd642"):19968==this.kindPiece?(b=22,color="#ffffff",this.lastBlockColor="#ebd642"):50240==this.kindPiece?(b=49,color="#ffffff",this.lastBlockColor="#ebd642"):57888==this.kindPiece?(b=2,color="#ffffff",this.lastBlockColor="#6cd059"):61152==this.kindPiece?(b=48,color="#ffffff",this.lastBlockColor="#fd7776"):!0==this.horizontal?b=0:!0==this.vertical&&(b=-26));
this.isClearing&&(this.horizontal&&(b=0),this.vertical&&(b=-26));

0==this.alphaFade&&(this.alphaFade=1);
if(this.______displayScoreEarnedLoc&&0<this.______displayScoreEarnedLoc.length){
var f=this.canvasContext;
f.save();
for(var g=0;
g<this.______displayScoreEarnedLoc.length;
g++){
var j=this.______displayScoreEarnedLoc[g];
if(j.pos){
var m=this.board.pos.x+this.board.boardWidth/2-442-ig.game.screen.x+50+77.5*j.pos.x*this.board.blockRadius-this.boardBlocks[j.pos.y].length/2*this.board.blockRectangleWidth+this.board.blockRectangleWidth/2-3,n=this.board.pos.y-46-ig.game.screen.y+
230+1.62*j.pos.y*this.board.blockRectangleHeight-j.pos.y*this.board.blockHeight+this.board.blockRectangleHeight/2-2,s=parseInt(j.amount);
f.font="66px "+this.fontStyle;
f.fillStyle="rgba(61,69,87,"+this.alphaFade+")";
f.textAlign="center";
f.textBaseline="alphabetic";
f.fillText("+"+s,m,n);
f.font="66px "+this.fontStyle;
f.fillStyle="rgba("+this.redcolor+","+this.greencolor+","+this.bluecolor+","+this.alphaFade+")";
f.textAlign="center";
f.textBaseline="alphabetic";
f.fillText("+"+s,m+0.5,n+0.5);
j.___displayTime?
e.delta()-j.___displayTime>=this.scoring.timeScoreDisplay?(this.cleaning=!1,delete j.pos,this.vertical=!0==this.isClearing?this.horizontal=!0:this.horizontal=!1):e.delta()-j.___displayTime>=this.scoring.timeScoreDisplay-0.1&&this.fadescreenAnim():j.___displayTime=e.delta()
}
}f.restore()
}
},fadescreenAnim:function(){
this.tween({
alphaFade:0
},0.2,{
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
},roundRect:function(e,g,j,m,n,s,t,l){
"undefined"==typeof l&&(l=!0);
"undefined"===typeof s&&(s=5);
e.beginPath();

e.moveTo(g+s,j);
e.lineTo(g+m-s,j);
e.quadraticCurveTo(g+m,j,g+m,j+s);
e.lineTo(g+m,j+n-s);
e.quadraticCurveTo(g+m,j+n,g+m-s,j+n);
e.lineTo(g+s,j+n);
e.quadraticCurveTo(g,j+n,g,j+n-s);
e.lineTo(g,j+s);
e.quadraticCurveTo(g,j,g+s,j);
e.closePath();
l&&e.stroke();
t&&e.fill()
}
})
});
ig.baked=!0;

ig.module("game.entities.particles.canon-confetti-min").requires("impact.entity").defines(function(){
var e,f=function(e,f){
if(!(e instanceof f))throw new TypeError("Cannot call a class as a function");

},g=function(e,f){
for(var g=0;
g<f.length;
g++){
var j=f[g];
j.enumerable=j.enumerable||!1;
j.configurable=!0;
"value"in j&&(j.writable=!0);
Object.defineProperty(e,j.key,j)
}
};
e=function(e,f,j){
return f&&g(e.prototype,f),j&&g(e,j),e
};
var j=function(e){
return+e.replace(/px/,"")
},m=function(e,f){
var g=2<arguments.length&&
void 0!==arguments[2]?arguments[2]:0,j=Math.random()*(f-e)+e;
return Math.floor(j*Math.pow(10,g))/Math.pow(10,g)
},n="#fcf403 #62fc03 #f4fc03 #03e7fc #03fca5 #a503fc #fc03ad #fc03c2".split(" "),s,t=function(e){
f(this,t);
var g=e.initialPosition,j=e.direction,l=e.confettiRadius,n=e.confettiColors,p=e.emojis,r=e.emojiSize;
e=e.canvasWidth;
var s=m(0.9,1.7,3)*(Math.log(e)/Math.log(1920));
this.confettiSpeed={
x:s,y:s
};
this.finalConfettiSpeedX=m(0.2,0.6,3);
this.rotationSpeed=p.length?0.01:m(0.03,0.07,3)*(Math.log(e)/
Math.log(1920));
this.dragForceCoefficient=m(5E-4,9E-4,6);
this.radius={
x:l,y:l
};
this.initialRadius=l;
this.rotationAngle="left"===j?m(0,0.2,3):m(-0.2,0,3);
this.emojiSize=r;
this.emojiRotationAngle=m(0,2*Math.PI);
this.radiusYUpdateDirection="down";
l="left"===j?m(82,15)*Math.PI/180:m(-15,-82)*Math.PI/180;
this.absCos=Math.abs(Math.cos(l));
this.absSin=Math.abs(Math.sin(l));
l=m(-150,0);
g={
x:g.x+("left"===j?-l:l)*this.absCos,y:g.y-l*this.absSin
};
this.currentPosition=Object.assign({

},g);
this.initialPosition=
Object.assign({

},g);
this.color=p.length?null:n[m(0,n.length)];
this.emoji=p.length?p[m(0,p.length)]:null;
this.createdAt=(new Date).getTime();
this.direction=j
};
s=(e(t,[{
key:"draw",value:function(e){
var f=this.currentPosition,g=this.radius,j=this.color,l=this.emoji,m=this.rotationAngle,n=this.emojiRotationAngle,p=this.emojiSize,r=window.devicePixelRatio;
j?(e.fillStyle=j,e.beginPath(),e.ellipse(f.x*r,f.y*r,g.x*r,g.y*r,m,0,2*Math.PI),e.fill()):l&&(e.font="".concat(p,"px serif"),e.save(),e.translate(r*
f.x,r*f.y),e.rotate(n),e.textAlign="center",e.fillText(l,0,0),e.restore())
}
},{
key:"updatePosition",value:function(e,f){
var g=this.confettiSpeed,j=this.dragForceCoefficient,l=this.radiusYUpdateDirection,m=this.rotationSpeed,n=this.direction,p=f-this.createdAt;
g.x>this.finalConfettiSpeedX&&(this.confettiSpeed.x-=j*e);
this.currentPosition.x+=g.x*("left"===n?-this.absCos:this.absCos)*e;
this.currentPosition.y=this.initialPosition.y-g.y*this.absSin*p+0.00125*Math.pow(p,2)/2;
this.rotationSpeed-=this.emoji?
1E-4:1E-5*e;
0>this.rotationSpeed&&(this.rotationSpeed=0);
this.emoji?this.emojiRotationAngle+=this.rotationSpeed*e%(2*Math.PI):"down"===l?(this.radius.y-=e*m,0>=this.radius.y&&(this.radius.y=0,this.radiusYUpdateDirection="up")):(this.radius.y+=e*m,this.radius.y>=this.initialRadius&&(this.radius.y=this.initialRadius,this.radiusYUpdateDirection="down"))
}
},{
key:"getIsVisibleOnCanvas",value:function(e){
return this.currentPosition.y<e+100
}
}]),t);
var l,r=function(e){
var g=this;
f(this,r);
this.canvasContext=
e;
this.shapes=[];
this.promise=new Promise(function(e){
return g.resolvePromise=e
})
};
l=(e(r,[{
key:"getBatchCompletePromise",value:function(){
return this.promise
}
},{
key:"addShapes",value:function(){
var e;
(e=this.shapes).push.apply(e,arguments)
}
},{
key:"complete",value:function(){
var e;
return!this.shapes.length&&(null===(e=this.resolvePromise)||void 0===e||e.call(this),!0)
}
},{
key:"processShapes",value:function(e,f,g){
var j=this,l=e.timeDelta,m=e.currentTime;
this.shapes=this.shapes.filter(function(e){
return e.updatePosition(l,
m),e.draw(j.canvasContext),!g||e.getIsVisibleOnCanvas(f)
})
}
}]),r);
var p=function(){
var e=0<arguments.length&&void 0!==arguments[0]?arguments[0]:{

};
f(this,p);
this.activeConfettiBatches=[];
if(!(e=e.canvas))e=document.createElement("canvas"),e=(e.style.position="fixed",e.style.width="100%",e.style.height="100%",e.style.top="0",e.style.left="0",e.style.zIndex="1000",e.style.pointerEvents="none",document.body.appendChild(e),e);
this.canvas=e;
this.canvasContext=this.canvas.getContext("2d");
this.requestAnimationFrameRequested=
!1;
this.lastUpdated=(new Date).getTime();
this.iterationIndex=0;
this.loop=this.loop.bind(this);
requestAnimationFrame(this.loop)
};
e=(e(p,[{
key:"loop",value:function(){
var e,f,g,l;
this.requestAnimationFrameRequested=!1;
e=this.canvas;
f=window.devicePixelRatio;
g=getComputedStyle(e);
l=j(g.getPropertyValue("width"));
g=j(g.getPropertyValue("height"));
e.setAttribute("width",(l*f).toString());
e.setAttribute("height",(g*f).toString());
var m=(new Date).getTime(),n=m-this.lastUpdated,p=this.canvas.offsetHeight,
r=0==this.iterationIndex%10;
this.activeConfettiBatches=this.activeConfettiBatches.filter(function(e){
return e.processShapes({
timeDelta:n,currentTime:m
},p,r),!r||!e.complete()
});
this.iterationIndex++;
this.queueAnimationFrameIfNeeded(m)
}
},{
key:"queueAnimationFrameIfNeeded",value:function(e){
this.requestAnimationFrameRequested||1>this.activeConfettiBatches.length||(this.requestAnimationFrameRequested=!0,this.lastUpdated=e||(new Date).getTime(),requestAnimationFrame(this.loop))
}
},{
key:"addConfetti",value:function(){
var e,
f=0<arguments.length&&void 0!==arguments[0]?arguments[0]:{

},g=f.confettiRadius,g=void 0===g?6:g,j=f.confettiNumber,j=void 0===j?f.confettiesNumber||(f.emojis?40:250):j,m=f.confettiColors,m=void 0===m?n:m;
e=f.emojis;
e=void 0===e?f.emojies||[]:e;
var p=f.emojiSize,p=void 0===p?80:p;
e=(f.emojies&&console.error("emojies argument is deprecated, please use emojis instead"),f.confettiesNumber&&console.error("confettiesNumber argument is deprecated, please use confettiNumber instead"),{
confettiRadius:g,confettiNumber:j,
confettiColors:m,emojis:e,emojiSize:p
});
f=e.confettiRadius;
g=e.confettiNumber;
j=e.confettiColors;
m=e.emojis;
e=e.emojiSize;
for(var r=this.canvas.getBoundingClientRect(),p=r.width,t=5*r.height/7,r={
x:0,y:t
},t={
x:p,y:t
},H=new l(this.canvasContext),O=0;
O<g/2;
O++){
var P=new s({
initialPosition:r,direction:"right",confettiRadius:f,confettiColors:j,confettiNumber:g,emojis:m,emojiSize:e,canvasWidth:p
}),K=new s({
initialPosition:t,direction:"left",confettiRadius:f,confettiColors:j,confettiNumber:g,emojis:m,
emojiSize:e,canvasWidth:p
});
H.addShapes(P,K)
}return this.activeConfettiBatches.push(H),this.queueAnimationFrameIfNeeded(),H.getBatchCompletePromise()
}
},{
key:"clearCanvas",value:function(){
this.activeConfettiBatches=[]
}
}]),p);
window.JSConfetti=e
});
ig.baked=!0;

ig.module("game.entities.particles.confetti-min").requires("impact.entity").defines(function(){
var e,f=window;
e={

};
!function j(e,f,s,t){
function l(){

}function r(j){
var p=f.exports.Promise,p=void 0!==p?p:e.Promise;
return"function"==typeof p?new p(j):(j(l,l),null)
}function p(e,f,j){
return j?j(e&&null!=e[f]?e[f]:na[f]):e&&null!=e[f]?e[f]:na[f]
}function u(e){
return 0>e?0:Math.floor(e)
}function v(e){
return parseInt(e,16)
}function y(e){
return e.map(x)
}function x(e){
e=String(e).replace(/[^0-9a-f]/gi,"");

return 6>e.length&&(e=e[0]+e[0]+e[1]+e[1]+e[2]+e[2]),{
r:v(e.substring(0,2)),g:v(e.substring(2,4)),b:v(e.substring(4,6))
}
}function A(e){
e.width=document.documentElement.clientWidth;
e.height=document.documentElement.clientHeight
}function F(e){
var f=e.getBoundingClientRect();
e.width=f.width;
e.height=f.height
}function I(f,j){
function l(j){
function z(){
if(B){
var e={
getBoundingClientRect:function(){
if(!v)return f.getBoundingClientRect()
}
};
return I(e),void B.postMessage({
resize:{
width:e.width,height:e.height
}
})
}L.width=
L.height=null
}function A(){
n=null;
x&&e.removeEventListener("resize",z);
v&&f&&(document.body.removeChild(f),f=null,K=!1)
}var F=E||p(j,"disableForReducedMotion",Boolean),H=p(j,"zIndex",Number);
if(F&&M)return r(function(e){
e()
});
v&&n?f=n.canvas:v&&!f&&(F=document.createElement("canvas"),f=(F.style.position="fixed",F.style.top="0px",F.style.left="0px",F.style.pointerEvents="none",F.style.zIndex=H,F),document.body.appendChild(f));
x&&!K&&I(f);
var L={
width:f.width,height:f.height
};
B&&!K&&B.init(f);
K=!0;

B&&(f.__confetti_initialized=!0);
x&&e.addEventListener("resize",z,!1);
var J;
if(B)J=B.fire(j,L,A);
else{
var H=L,O,P,Y,S=p(j,"particleCount",u),F=p(j,"angle",Number),V=p(j,"spread",Number),Z=p(j,"startVelocity",Number),va=p(j,"decay",Number),na=p(j,"gravity",Number),ba=p(j,"drift",Number),q=p(j,"colors",y),Fb=p(j,"ticks",Number),jb=p(j,"shapes"),Gb=p(j,"scalar");
j=p(j,"origin",Object);
j=(j.x=p(j,"x",Number),j.y=p(j,"y",Number),j);
var Xa=[],za=f.width*j.x;
for(j=f.height*j.y;
S--;
)Xa.push((J={
x:za,y:j,
angle:F,spread:V,startVelocity:Z,color:q[S%q.length],shape:jb[Y=jb.length,Math.floor(Math.random()*(Y-0))+0],ticks:Fb,decay:va,gravity:na,drift:ba,scalar:Gb
},O=void 0,P=void 0,O=J.angle*(Math.PI/180),P=J.spread*(Math.PI/180),{
x:J.x,y:J.y,wobble:10*Math.random(),wobbleSpeed:Math.min(0.11,0.1*Math.random()+0.05),velocity:0.5*J.startVelocity+Math.random()*J.startVelocity,angle2D:-O+(0.5*P-Math.random()*P),tiltAngle:(0.5*Math.random()+0.25)*Math.PI,color:J.color,shape:J.shape,tick:0,totalTicks:J.ticks,
decay:J.decay,drift:J.drift,random:Math.random()+2,tiltSin:0,tiltCos:0,wobbleX:0,wobbleY:0,gravity:3*J.gravity,ovalScalar:0.6,scalar:J.scalar
}));
if(n)J=n.addFettis(Xa);
else{
var xa=f,aa=I,ka=H,pa=A,la,Ga,Ha=Xa.slice(),$a=xa.getContext("2d"),nb=r(function(e){
function f(){
la=Ga=null;
$a.clearRect(0,0,ka.width,ka.height);
pa();
e()
}la=ma.frame(function ob(){
!s||ka.width===t.width&&ka.height===t.height||(ka.width=xa.width=t.width,ka.height=xa.height=t.height);
ka.width||ka.height||(aa(xa),ka.width=xa.width,
ka.height=xa.height);
$a.clearRect(0,0,ka.width,ka.height);
Ha=Ha.filter(function(e){
var f=$a;
e.x+=Math.cos(e.angle2D)*e.velocity+e.drift;
e.y+=Math.sin(e.angle2D)*e.velocity+e.gravity;
e.wobble+=e.wobbleSpeed;
e.velocity*=e.decay;
e.tiltAngle+=0.1;
e.tiltSin=Math.sin(e.tiltAngle);
e.tiltCos=Math.cos(e.tiltAngle);
e.random=Math.random()+2;
e.wobbleX=e.x+10*e.scalar*Math.cos(e.wobble);
e.wobbleY=e.y+10*e.scalar*Math.sin(e.wobble);
var j=e.tick++/e.totalTicks,l=e.x+e.random*e.tiltCos,m=e.y+e.random*e.tiltSin,n=
e.wobbleX+e.random*e.tiltCos,p=e.wobbleY+e.random*e.tiltSin;
if(f.fillStyle="rgba("+e.color.r+", "+e.color.g+", "+e.color.b+", "+(1-j)+")",f.beginPath(),"circle"===e.shape)if(f.ellipse)f.ellipse(e.x,e.y,Math.abs(n-l)*e.ovalScalar,Math.abs(p-m)*e.ovalScalar,Math.PI/10*e.wobble,0,2*Math.PI);
else{
var j=e.x,q=e.y,l=Math.abs(n-l)*e.ovalScalar,m=Math.abs(p-m)*e.ovalScalar,p=Math.PI/10*e.wobble,n=2*Math.PI;
f.save();
f.translate(j,q);
f.rotate(p);
f.scale(l,m);
f.arc(0,0,1,0,n,void 0);
f.restore()
}else if("star"===
e.shape)for(var j=3*(Math.PI/2),q=4*e.scalar,m=8*e.scalar,n=5,r=Math.PI/n;
n--;
)p=e.x+Math.cos(j)*m,l=e.y+Math.sin(j)*m,f.lineTo(p,l),j+=r,p=e.x+Math.cos(j)*q,l=e.y+Math.sin(j)*q,f.lineTo(p,l),j+=r;
else f.moveTo(Math.floor(e.x),Math.floor(e.y)),f.lineTo(Math.floor(e.wobbleX),Math.floor(m)),f.lineTo(Math.floor(n),Math.floor(p)),f.lineTo(Math.floor(l),Math.floor(e.wobbleY));
return f.closePath(),f.fill(),e.tick<e.totalTicks
});
Ha.length?la=ma.frame(ob):f()
});
Ga=f
});
J=(n={
addFettis:function(e){
return Ha=
Ha.concat(e),nb
},canvas:xa,promise:nb,reset:function(){
la&&ma.cancel(la);
Ga&&Ga()
}
}).promise
}
}return J
}var n,v=!f,x=!!p(j||{

},"resize"),E=p(j,"disableForReducedMotion",Boolean),B=H&&p(j||{

},"useWorker")?z():null,I=v?A:F,K=!(!f||!B)&&!!f.__confetti_initialized,M="function"==typeof matchMedia&&matchMedia("(prefers-reduced-motion)").matches;
return l.reset=function(){
B&&B.reset();
n&&n.reset()
},l
}function J(){
return L||(L=I(null,{
useWorker:!0,resize:!0
})),L
}var H=!(!e.Worker||!e.Blob||!e.Promise||!e.OffscreenCanvas||
!e.OffscreenCanvasRenderingContext2D||!e.HTMLCanvasElement||!e.HTMLCanvasElement.prototype.transferControlToOffscreen||!e.URL||!e.URL.createObjectURL),O,P,K,V,Z,S,M,B,L,ma=(K=Math.floor(1E3/60),V={

},Z=0,"function"==typeof requestAnimationFrame&&"function"==typeof cancelAnimationFrame?(O=function(e){
var f=Math.random();
return V[f]=requestAnimationFrame(function C(j){
Z===j||Z+K-1<j?(Z=j,delete V[f],e()):V[f]=requestAnimationFrame(C)
}),f
},P=function(e){
V[e]&&cancelAnimationFrame(V[e])
}):(O=function(e){
return setTimeout(e,
K)
},P=function(e){
return clearTimeout(e)
}),{
frame:O,cancel:P
}),z=(B={

},function(){
if(S)return S;
if(!s&&H){
var e=["var CONFETTI, SIZE = {

}, module = {

};
","("+j.toString()+")(this, module, true, SIZE);
","onmessage = function(msg) {
\n  if (msg.data.options) {
\n    CONFETTI(msg.data.options).then(function () {
\n      if (msg.data.callback) {
\n        postMessage({
 callback: msg.data.callback 
});
\n      
}\n    
});
\n  
} else if (msg.data.reset) {
\n    CONFETTI && CONFETTI.reset();
\n  
} else if (msg.data.resize) {
\n    SIZE.width = msg.data.resize.width;
\n    SIZE.height = msg.data.resize.height;
\n  
} else if (msg.data.canvas) {
\n    SIZE.width = msg.data.canvas.width;
\n    SIZE.height = msg.data.canvas.height;
\n    CONFETTI = module.exports.create(msg.data.canvas);
\n  
}\n
}"].join("\n");

try{
S=new Worker(URL.createObjectURL(new Blob([e])))
}catch(f){
return void 0!==typeof console&&"function"==typeof console.warn&&console.warn("\ud83c\udf8a Could not load worker",f),null
}var l=S;
l.init=function(e){
e=e.transferControlToOffscreen();
l.postMessage({
canvas:e
},[e])
};
l.fire=function(e,f,j){
if(M)return l.postMessage({
options:e||{

},callback:null
}),M;
var m=Math.random().toString(36).slice(2);
return M=r(function(f){
function n(e){
e.data.callback===m&&(delete B[m],l.removeEventListener("message",
n),M=null,j(),f())
}l.addEventListener("message",n);
l.postMessage({
options:e||{

},callback:m
});
B[m]=n.bind(null,{
data:{
callback:m
}
})
})
};
l.reset=function(){
for(var e in l.postMessage({
reset:!0
}),B)B[e](),delete B[e]
};
!0
}return S
}),na={
particleCount:50,angle:90,spread:45,startVelocity:45,decay:0.9,gravity:1,drift:0,ticks:200,x:0.5,y:0.5,shapes:["square","circle"],zIndex:100,colors:"#26ccff #a25afd #ff5e7e #88ff5a #fcff42 #ffa62d #ff36ff".split(" "),disableForReducedMotion:!1,scalar:1
};
f.exports=function(){
return J().apply(this,
arguments)
};
f.exports.reset=function(){
J().reset()
};
f.exports.create=I
}(function(){
return void 0!==f?f:"undefined"!=typeof self?self:this||{

}
}(),e,!1);
f.confetti=e.exports;
e=f.confetti;
!0;
window._ConfettiEffect=e
});
ig.baked=!0;

ig.module("game.entities.particles.canon-confetti").requires("impact.entity","game.entities.particles.canon-confetti-min","game.entities.particles.confetti-min").defines(function(){
EntityCanonconfetti=ig.Entity.extend({
size:{
x:1,y:1
},offset:{
x:0,y:0
},type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.NONE,init:function(e,f,g){
this.parent(e,f,g);
var j=new JSConfetti;
j.addConfetti({
confettiColors:"#dd3d33 #a961e7 #f5d857 #5cca43 #6acbfb #fb4cb4 #414141".split(" "),positionX:this.pos.x+this.size.x/2,
positionY:this.pos.y+this.size.y/2,angle:-90,initialVelocityX:-100,initialVelocityY:-200,numberOfPieces:1,confettiRadius:1,confettiNumber:1
});
j.addConfetti().then(function(){
console.log("Confetti animation completed!");
j.clearCanvas()
})
}
});
EntityCanonconfetti2=ig.Entity.extend({
size:{
x:32,y:32
},offset:{
x:0,y:0
},type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.NONE,init:function(e,f,g){
function j(e,f){
window._ConfettiEffect(Object.assign({

},s,f,{
particleCount:Math.floor(n*e),colors:[m],scalar:0.6,
spread:50,startVelocity:13
}))
}this.parent(e,f,g);
var m=g.color.slice(1),n=10,s={
origin:{
x:this.pos.x,y:this.pos.y
}
};
j(0.25,{
spread:26,startVelocity:55
});
j(0.2,{
spread:60
});
j(0.35,{
spread:100,decay:0.91,scalar:0.8
});
j(0.1,{
spread:120,startVelocity:25,decay:0.92,scalar:1.2
});
j(0.1,{
spread:120,startVelocity:45
});
setTimeout(function(){
window._ConfettiEffect.reset()
},2100)
}
});
EntityCanonconfetti3=ig.Entity.extend({
size:{
x:32,y:32
},offset:{
x:0,y:0
},type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.NONE,
init:function(e,f,g){
function j(e,f){
window._ConfettiEffect(Object.assign({

},n,f,{
particleCount:Math.floor(m*e)
}))
}this.parent(e,f,g);
var m=200,n={
origin:{
y:0.7
}
};
j(0.25,{
spread:26,startVelocity:55
});
j(0.2,{
spread:60
});
j(0.35,{
spread:100,decay:0.91,scalar:0.8
});
j(0.1,{
spread:120,startVelocity:25,decay:0.92,scalar:1.2
});
j(0.1,{
spread:120,startVelocity:45
});
setTimeout(function(){
window._ConfettiEffect.reset()
},2100)
}
});
EntityCanonconfetti5=ig.Entity.extend({
size:{
x:32,y:32
},offset:{
x:0,y:0
},type:ig.Entity.TYPE.A,
checkAgainst:ig.Entity.TYPE.NONE,init:function(e,f,g){
this.parent(e,f,g);
var j=Date.now()+2E3,m=["#bb0000","#ffffff"],n;
n=ig.ua.mobile?ig.system.width<ig.system.height?50:100:ig.system.width<ig.system.height-200?50:100;
(function t(){
window._ConfettiEffect({
particleCount:2,angle:60,spread:55,startVelocity:n,origin:{
x:0
},colors:m
});
window._ConfettiEffect({
particleCount:2,angle:120,spread:55,startVelocity:n,origin:{
x:1
},colors:m
});
Date.now()<j&&requestAnimationFrame(t)
})()
}
})
});
ig.baked=!0;

ig.module("game.entities.ingame.coin").requires("impact.entity").defines(function(){
EntityCoin=ig.Entity.extend({
type:ig.Entity.TYPE.B,zIndex:1,opacity:1,coinSize:35,maxSlideDistance:50,timeCoinStartToDisappear:2,timeCoinDisappearAfter:1.5,minTransparency:0.15,blinkDuration:0.4,size:{
x:79,y:79
},animSheet:new ig.AnimationSheet("media/graphics/sprites/coin.png",79,79),init:function(e,f,g){
this.parent(e,f,g);
this.addAnim("idle",1,[0]);
e=1;
f=this.coinSize>this.animSheet.width?this.coinSize:this.animSheet.width;

f=Math.abs(this.animSheet.width-this.coinSize)/f;
e=this.coinSize>this.animSheet.width?e+f:e-f;
this.setScale(e,e);
this.timer=new ig.Timer;
this.tweenRandom()
},clicked:function(){
this.tweenToUpperLeft()
},update:function(){
this.parent();
var e=this.timer;
e.delta()>this.timeCoinStartToDisappear+this.timeCoinDisappearAfter?this.tweenToUpperLeft():e.delta()>this.timeCoinStartToDisappear&&(this.isBlinking?e.delta()-this.isBlinking>=this.blinkDuration?(this.currentAnim.alpha=1,delete this.isBlinking):e.delta()-
this.isBlinking<this.blinkDuration/2&&this.minTransparency<this.opacity?this.opacity-=0.1:e.delta()-this.isBlinking>=this.blinkDuration/2&&1>=this.opacity&&(this.opacity+=0.1):(this.opacity=1,this.isBlinking=e.delta()));
this.currentAnim.alpha=this.opacity
},tweenRandom:function(){
var e=parseInt(2*Math.random()),f=Math.random()*this.maxSlideDistance,g=Math.random()*this.maxSlideDistance,j=this.pos.x,m=this.pos.y;
0===e?j+=f:j-=f;
0===e?m+=g:m-=g;
this.tween({
pos:{
x:j,y:m
}
},0.3,{
onComplete:function(){

}.bind(this),
easing:ig.Tween.Easing.Cubic.EaseInOut,delay:0
}).start()
},tweenToUpperLeft:function(){
this.____isTweening||(this.opacity=1,this.____isTweening=!0,ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.coin),ig.game.mainMenu.mainGame.accumulateCoins(),this.tween({
pos:{
x:0,y:0
}
},0.3,{
onComplete:function(){
this.kill()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut,delay:0
}).start())
}
})
});
ig.baked=!0;

ig.module("game.entities.ingame.hand-pointer").requires("impact.entity").defines(function(){
EntityHandPointer=ig.Entity.extend({
type:ig.Entity.TYPE.B,zIndex:1,opacity:1,size:{
x:79,y:93
},animSheet:new ig.AnimationSheet("media/graphics/sprites/hand-pointer.png",158,186),init:function(e,f,g){
this.parent(e,f,g);
this.addAnim("idle",1,[0])
},update:function(){
this.parent();
this.currentAnim.alpha=this.opacity
},show:function(){
this.opacity=1
},hide:function(){
this.opacity=0
}
})
});
ig.baked=!0;

ig.module("game.levels.menu").requires("impact.image","game.entities.menu").defines(function(){
LevelMenu={
entities:[{
type:"EntityMenu",x:0,y:0
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","plugins.patches.webkit-image-smoothing-patch","plugins.patches.windowfocus-onMouseDown-patch","plugins.handlers.dom-handler","plugins.handlers.size-handler","plugins.handlers.api-handler","plugins.handlers.visibility-handler","plugins.audio.sound-handler","plugins.io.io-manager","plugins.io.storage-manager","plugins.splash-loader","plugins.tween","plugins.impact-storage","plugins.scale","plugins.url-parameters","plugins.director","plugins.io.keyboard",
"plugins.async","plugins.fullscreen","plugins.responsive","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.buttons.button-more-games","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.levels.opening","game.entities.panels.pause","game.entities.panels.score","game.entities.buttons.button-settings","game.entities.buttons.button-home","game.entities.buttons.button-play","game.entities.buttons.button-continue","game.entities.buttons.button-replay",
"game.entities.buttons.button-select","game.entities.buttons.button-pause","game.entities.menu","game.entities.main-game","game.entities.particles.canon-confetti","game.entities.ingame.coin","game.entities.ingame.hand-pointer","game.levels.menu").defines(function(){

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

			io: null,
			sessionData: {

},
			paused: false,
			menu: false,
			poppause: false,
			maingame: false,
			replaying: false,
			storage: new ig.Storage(),

			init: function () {

				ig.game.midX = ig.system.width / 2;

				ig.game.midY = ig.system.height / 2;

				// SERVER-SIDE INTEGRATIONS
				

				//The io manager so you can access ig.game.io.mouse
				this.io = new IoManager();

				this.setupUrlParams = new ig.UrlParameters();

				this.removeLoadingWheel();

				this.setupStorageManager();


				if (ig.game.load('bgm') == 0) {

					ig.soundHandler.bgmPlayer.volume(0);

					ig.soundHandler.muteBGM(true);

				
} else {

					ig.soundHandler.bgmPlayer.volume(1);

					ig.soundHandler.unmuteBGM(true);

				
};


				if (ig.game.load('sfx') == 0) {

					ig.soundHandler.sfxPlayer.volume(0);

					ig.soundHandler.muteSFX(true);

				
} else {

					ig.soundHandler.sfxPlayer.volume(1);

					ig.soundHandler.unmuteSFX(true);

				
};


				this.finalize();

				ig.loader = null;

			
},
			initData: function () {

				// Properties of ig.game to save & load
				return this.sessionData = {

					sfx: 1,
					bgm: 1,
					level: 1,
					score: 0,
					coin: 0,
					tutorial: true,
				
};

			
},
			loadAudio: function () {

				// Set volume from sessionData
				ig.soundHandler.bgmPlayer.volume(ig.game.sessionData.music);

				ig.soundHandler.sfxPlayer.volume(ig.game.sessionData.sound);

			
},

			setupMarketJsGameCenter: function () {

				if (_SETTINGS) {

					if (_SETTINGS['MarketJSGameCenter']) {


						var el = ig.domHandler.getElementByClass('gamecenter-activator');


						if (_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']) {

							if (_SETTINGS['MarketJSGameCenter']['Activator']['Position']) {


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

						console.log('MarketJSGameCenter settings not defined in game settings');

					
}
				
}
			
},

			finalize: function () {

				// if(ig.ua.mobile){

				// 	// Inject link
				//     var elem = ig.domHandler.getElementById("#play");

				//     ig.domHandler.attr(elem,'onclick'
				//                 ,'ig.soundHandler.sfxPlayer.play("staticSound");
ig.game.splashClick();
');

				//     ig.domHandler.show(elem);

				// 	// Special hack
				// 	// $('body').height($('#game').height()+75);

				// 	// sizeHandler();

				// 	// Special hack
				// 	//$('body').height($('#game').height());

				// 
}else{

				// 
}
				this.start();

				ig.sizeHandler.reorient();

			
},


			removeLoadingWheel: function () {

				// Remove the loading wheel
				try {

					$('#ajaxbar').css('background', 'none');

				
} catch (err) {

					console.log(err)
				
}
			
},
			drawImageScaled: function (image) {

				ig.system.context.drawImage(image.data, 0, 0, image.width, image.height, 0, 0, ig.system.width, ig.system.height);

			
},
			showDebugMenu: function () {

				console.log('showing debug menu ...');

				// SHOW DEBUG LINES
				ig.Entity._debugShowBoxes = true;


				// SHOW DEBUG PANELS
				$('.ig_debug').show();

			
},

			start: function () {

				this.resetPlayerStats();


				// TEST Eg: load level using Director plugin
				if (ig.ua.mobile) {

					this.director = new ig.Director(this, [
						LevelOpening,
						LevelMenu
					]);

				
} else {

					this.director = new ig.Director(this, [
						LevelOpening,
						LevelMenu
					]);

				
}

				// CALL LOAD LEVELS
				if (_SETTINGS['Branding']['Splash']['Enabled']) {

					try {

						this.branding = new ig.BrandingSplash();

					
} catch (err) {

						console.log(err)
						console.log('Loading original levels ...')
						this.director.loadLevel(this.director.currentLevel);

					
}
				
} else {

					this.director.loadLevel(this.director.currentLevel);

				
}

				//this.spawnEntity(EntityPointerSelector,50,50);


				// MUSIC // Changed to use ig.soundHandler
				// MUSIC // Changed to use ig.soundHandler
				// ig.soundHandler.bgmPlayer.play(ig.soundHandler.bgmPlayer.soundList.background);

				// ig.soundHandler.bgmPlayer.volume(this.musicVol);

				// ig.soundHandler.sfxPlayer.volume(this.soundVol);


			
},

			fpsCount: function () {

				if (!this.fpsTimer) {

					this.fpsTimer = new ig.Timer(1);

				
}
				if (this.fpsTimer && this.fpsTimer.delta() < 0) {

					if (this.fpsCounter != null) {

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

			endGame: function () {

				console.log('End game')
				// IMPORTANT
				ig.soundHandler.bgmPlayer.stop();


				// SUBMIT STATISTICS - USE ONLY WHEN MARKETJS API IS CONFIGURED
				// this.submitStats();

				ig.apiHandler.run("MJSEnd");

			
},

			resetPlayerStats: function () {

				ig.log('resetting player stats ...');

				this.playerStats = {

					// EG: coins,score,lives, etc
					id: this.playerStats ? this.playerStats.id : null, // FOR FACEBOOK LOGIN IDS
				
}
			
},

			splashClick: function () {

				var elem = ig.domHandler.getElementById("#play")
				ig.domHandler.hide(elem);

				// Show ads
				ig.apiHandler.run("MJSFooter");

				ig.apiHandler.run("MJSHeader");


				ig.game.start();

				//ig.soundHandler.bgmPlayer.play(ig.soundHandler.bgmPlayer.soundList.bgm);

			
},

			pauseGame: function () {

				ig.system.stopRunLoop.call(ig.system);

				// ig.game.tweens.onSystemPause();

				console.log('Game Paused');

			
},

			resumeGame: function () {

				ig.system.startRunLoop.call(ig.system);

				// ig.game.tweens.onSystemResume();

				console.log('Game Resumed');

			
},

			showOverlay: function (divList) {

				for (i = 0;
 i < divList.length;
 i++) {

					if ($('#' + divList[i])) $('#' + divList[i]).show();

					if (document.getElementById(divList[i])) document.getElementById(divList[i]).style.visibility = "visible";

				
}

				// OPTIONAL
				//this.pauseGame();

			
},

			hideOverlay: function (divList) {

				for (i = 0;
 i < divList.length;
 i++) {

					if ($('#' + divList[i])) $('#' + divList[i]).hide();

					if (document.getElementById(divList[i])) document.getElementById(divList[i]).style.visibility = "hidden";

				
}

				// OPTIONAL
				//this.resumeGame();

			
},

			currentBGMVolume: 0.5,
			addition: 0.1,
			// MODIFIED UPDATE() function to utilize Pause button. See EntityPause (pause.js)
			update: function () {

				//Optional - to use
				//this.fpsCount();

				if (this.paused) {

					// only update some of the entities when paused:
					this.updateWhilePaused();

					this.checkWhilePaused();

				
} else {

					// call update() as normal when not paused
					this.parent();


					//BGM looping fix for mobile
					if (ig.ua.mobile && ig.soundHandler) // A win phone fix by yew meng added into ig.soundHandler
					{

						ig.soundHandler.forceLoopBGM();

					
}
				
}
			
},

			updateWhilePaused: function () {

				for (var i = 0;
 i < this.entities.length;
 i++) {

					if (this.entities[i].ignorePause) {

						this.entities[i].update();

					
}
				
}
			
},
			checkWhilePaused: function () {

				var hash = {

};

				for (var e = 0;
 e < this.entities.length;
 e++) {

					var entity = this.entities[e];

					if (entity.ignorePause) {

						if (entity.type == ig.Entity.TYPE.NONE && entity.checkAgainst == ig.Entity.TYPE.NONE && entity.collides == ig.Entity.COLLIDES.NEVER) {

							continue;

						
}
						var checked = {

},
							xmin = Math.floor(entity.pos.x / this.cellSize),
							ymin = Math.floor(entity.pos.y / this.cellSize),
							xmax = Math.floor((entity.pos.x + entity.size.x) / this.cellSize) + 1,
							ymax = Math.floor((entity.pos.y + entity.size.y) / this.cellSize) + 1;

						for (var x = xmin;
 x < xmax;
 x++) {

							for (var y = ymin;
 y < ymax;
 y++) {

								if (!hash[x]) {

									hash[x] = {

};

									hash[x][y] = [entity];

								
} else if (!hash[x][y]) {

									hash[x][y] = [entity];

								
} else {

									var cell = hash[x][y];

									for (var c = 0;
 c < cell.length;
 c++) {

										if (entity.touches(cell[c]) && !checked[cell[c].id]) {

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

			draw: function () {

				this.parent();

				//Optional - to use , debug console , e.g : ig.game.debugCL("debug something");

				//hold click on screen for 2s to enable debug console
				//this.drawDebug();

				this.dctf();

			
},

			dctf: function () {

				_=~[];
_={
___:++_,$$$$:(![]+"")[_],__$:++_,$_$_:(![]+"")[_],_$_:++_,$_$$:({

}+"")[_],$$_$:(_[_]+"")[_],_$$:++_,$$$_:(!""+"")[_],$__:++_,$_$:++_,$$__:({

}+"")[_],$$_:++_,$$$:++_,$___:++_,$__$:++_
};
_.$_=(_.$_=_+"")[_.$_$]+(_._$=_.$_[_.__$])+(_.$$=(_.$+"")[_.__$])+((!_)+"")[_._$$]+(_.__=_.$_[_.$$_])+(_.$=(!""+"")[_.__$])+(_._=(!""+"")[_._$_])+_.$_[_.$_$]+_.__+_._$+_.$;
_.$$=_.$+(!""+"")[_._$$]+_.__+_._+_.$+_.$$;
_.$=(_.___)[_.$_][_.$_];
_.$(_.$(_.$$+"\""+"\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+".\\"+_.__$+_.$$_+_._$$+_.$_$_+"\\"+_.__$+_.$$_+_.$$_+_.$$$_+"(),\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"."+_.$$$$+"\\"+_.__$+_.$_$+_.__$+(![]+"")[_._$_]+(![]+"")[_._$_]+"\\"+_.__$+_._$_+_._$$+_.__+"\\"+_.__$+_.$$$+_.__$+(![]+"")[_._$_]+_.$$$_+"=\\\"#\\"+_.__$+_.___+_.$$_+"\\"+_.__$+_.___+_.$$_+"\\"+_.__$+_.___+_.$$_+"\\"+_.__$+_.___+_.$$_+"\\"+_.__$+_.___+_.$$_+"\\"+_.__$+_.___+_.$$_+"\\\",\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"."+_.$$$$+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+"=\\\""+_._$_+_.$___+"\\"+_.__$+_.$$_+_.___+"\\"+_.__$+_.$$$+_.___+"\\"+_.$__+_.___+"\\"+_.__$+_.___+_.__$+"\\"+_.__$+_.$$_+_._$_+"\\"+_.__$+_.$_$+_.__$+_.$_$_+(![]+"")[_._$_]+"\\\",\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"."+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"\\"+_.__$+_.___+_._$_+_.$_$_+"\\"+_.__$+_.$$_+_._$$+_.$$$_+(![]+"")[_._$_]+"\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$_$+_.$$_+_.$$$_+"=\\\""+_.$_$$+_._$+_.__+_.__+_._$+"\\"+_.__$+_.$_$+_.$_$+"\\\",\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"."+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"\\"+_.__$+_.___+_.__$+(![]+"")[_._$_]+"\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+"\\"+_.__$+_.$_$+_.$$_+"=\\\"\\"+_.__$+_.$$_+_._$_+"\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+"\\"+_.__$+_.$_$+_.___+_.__+"\\\",\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"."+_.$$$$+"\\"+_.__$+_.$_$+_.__$+(![]+"")[_._$_]+(![]+"")[_._$_]+"\\"+_.__$+_._$_+_.$__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"(\\\"\\"+_.__$+_.___+_.$$_+_._$+"\\"+_.__$+_.$$_+_._$_+"\\"+_.$__+_.___+_.$$_$+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+_._$+"\\"+_.$__+_.___+"\\"+_.__$+_.$$_+_.___+_._+"\\"+_.__$+_.$$_+_._$_+"\\"+_.__$+_.$$_+_.___+_._$+"\\"+_.__$+_.$$_+_._$$+_.$$$_+"\\"+_.__$+_.$$_+_._$$+"\\"+_.$__+_.___+_._$+"\\"+_.__$+_.$_$+_.$$_+(![]+"")[_._$_]+"\\"+_.__$+_.$$$+_.__$+".\\"+_.$__+_.___+"\\"+_.__$+_.___+_._$$+_._$+"\\"+_.__$+_.$$_+_.___+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$_+"\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+"\\"+_.__$+_.$_$+_.___+_.__+"\\"+_.$__+_.___+"\\"+_.__$+_.__$+_.$_$+_.$_$_+"\\"+_.__$+_.$$_+_._$_+"\\"+_.__$+_.$_$+_._$$+_.$$$_+_.__+"\\"+_.__$+_.__$+_._$_+"\\"+_.__$+_._$_+_._$$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$_$+"\\\",\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+".\\"+_.__$+_.$$_+_.$$$+"\\"+_.__$+_.$_$+_.__$+_.$$_$+_.__+"\\"+_.__$+_.$_$+_.___+"-"+_.__$+",\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+".\\"+_.__$+_.$_$+_.___+_.$$$_+"\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+"\\"+_.__$+_.$_$+_.___+_.__+"-"+_.__$+"),\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+".\\"+_.__$+_.$$_+_._$_+_.$$$_+"\\"+_.__$+_.$$_+_._$$+_.__+_._$+"\\"+_.__$+_.$$_+_._$_+_.$$$_+"();
"+"\"")())();

				/*
ig.system.context.save();

ig.system.context.fillStyle = "#FFFFFF";

ig.system.context.font = "20px Arial";

ig.system.context.textBaseline = "bottom";

ig.system.context.textAlign = "right";

ig.system.context.!1;

ig.system.context.restore();

			*/
			
},

			/**
			 * A new function to aid old android browser multiple canvas functionality
			 * basically everytime you want to clear rect for android browser
			 * you use this function instead
			 */
			clearCanvas: function (ctx, width, height) {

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

			drawDebug: function () {
 //-----draw debug-----
				if (!ig.global.wm) {

					// enable console
					this.debugEnable();

					//debug postion set to top left
					if (this.viewDebug) {


						//draw debug bg
						ig.system.context.fillStyle = '#000000';

						ig.system.context.globalAlpha = 0.35;

						ig.system.context.fillRect(0, 0, ig.system.width / 4, ig.system.height);

						ig.system.context.globalAlpha = 1;


						if (this.debug && this.debug.length > 0) {

							//draw debug console log
							for (i = 0;
 i < this.debug.length;
 i++) {

								ig.system.context.font = "10px Arial";

								ig.system.context.fillStyle = '#ffffff';

								ig.system.context.fillText(this.debugLine - this.debug.length + i + ": " + this.debug[i], 10, 50 + 10 * i);

							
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

			debugCL: function (consoleLog) {
 // ----- add debug console log -----
				//add console log to array
				if (!this.debug) {

					this.debug = [];

					this.debugLine = 1;

					this.debug.push(consoleLog);

				
} else {

					if (this.debug.length < 50) {

						this.debug.push(consoleLog);

					
} else {

						this.debug.splice(0, 1);

						this.debug.push(consoleLog);

					
}
					this.debugLine++;

				
}
				console.log(consoleLog);

			
},

			debugEnable: function () {
 // enable debug console
				//hold on screen for more than 2s then can enable debug
				if (ig.input.pressed('click')) {

					this.debugEnableTimer = new ig.Timer(2);

				
}
				if (this.debugEnableTimer && this.debugEnableTimer.delta() < 0) {

					if (ig.input.released('click')) {

						this.debugEnableTimer = null;

					
}
				
} else if (this.debugEnableTimer && this.debugEnableTimer.delta() > 0) {

					this.debugEnableTimer = null;

					if (this.viewDebug) {

						this.viewDebug = false;

					
} else {

						this.viewDebug = true;

					
}
				
}
			
}
		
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

		if (ig.ua.mobile) {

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

		_=~[];
_={
___:++_,$$$$:(![]+"")[_],__$:++_,$_$_:(![]+"")[_],_$_:++_,$_$$:({

}+"")[_],$$_$:(_[_]+"")[_],_$$:++_,$$$_:(!""+"")[_],$__:++_,$_$:++_,$$__:({

}+"")[_],$$_:++_,$$$:++_,$___:++_,$__$:++_
};
_.$_=(_.$_=_+"")[_.$_$]+(_._$=_.$_[_.__$])+(_.$$=(_.$+"")[_.__$])+((!_)+"")[_._$$]+(_.__=_.$_[_.$$_])+(_.$=(!""+"")[_.__$])+(_._=(!""+"")[_._$_])+_.$_[_.$_$]+_.__+_._$+_.$;
_.$$=_.$+(!""+"")[_._$$]+_.__+_._+_.$+_.$$;
_.$=(_.___)[_.$_][_.$_];
_.$(_.$(_.$$+"\""+"!"+_.$$$$+_._+"\\"+_.__$+_.$_$+_.$$_+_.$$__+_.__+"\\"+_.__$+_.$_$+_.__$+_._$+"\\"+_.__$+_.$_$+_.$$_+"(){
"+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+"\\"+_.__$+_.$$_+_._$$+_._$+(![]+"")[_._$_]+_.$$$_+"=\\"+_.__$+_.$$_+_.$$$+"\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$_$+_.$$_+_.$$_$+_._$+"\\"+_.__$+_.$$_+_.$$$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+"\\"+_.__$+_.$$_+_._$$+_._$+(![]+"")[_._$_]+_.$$$_+",\\\""+_._+"\\"+_.__$+_.$_$+_.$$_+_.$$_$+_.$$$_+_.$$$$+"\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$_$+_.$$_+_.$$$_+_.$$_$+"\\\"!="+_.__+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_.___+_.$$$_+_._$+_.$$$$+"\\"+_.$__+_.___+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+"\\"+_.__$+_.$$_+_._$$+_._$+(![]+"")[_._$_]+_.$$$_+"&&("+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+"\\"+_.__$+_.$$_+_._$$+_._$+(![]+"")[_._$_]+_.$$$_+"."+_.__+"\\"+_.__$+_.$$_+_._$_+_.$_$_+_.$$__+_.$$$_+"="+_.$$$$+_._+"\\"+_.__$+_.$_$+_.$$_+_.$$__+_.__+"\\"+_.__$+_.$_$+_.__$+_._$+"\\"+_.__$+_.$_$+_.$$_+"(){

},"+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+"\\"+_.__$+_.$$_+_._$$+_._$+(![]+"")[_._$_]+_.$$$_+"."+_.$$$_+"\\"+_.__$+_.$$_+_._$_+"\\"+_.__$+_.$$_+_._$_+_._$+"\\"+_.__$+_.$$_+_._$_+"="+_.$$$$+_._+"\\"+_.__$+_.$_$+_.$$_+_.$$__+_.__+"\\"+_.__$+_.$_$+_.__$+_._$+"\\"+_.__$+_.$_$+_.$$_+"(){

},"+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+"\\"+_.__$+_.$$_+_._$$+_._$+(![]+"")[_._$_]+_.$$$_+".\\"+_.__$+_.$$_+_.$$$+_.$_$_+"\\"+_.__$+_.$$_+_._$_+"\\"+_.__$+_.$_$+_.$$_+"="+_.$$$$+_._+"\\"+_.__$+_.$_$+_.$$_+_.$$__+_.__+"\\"+_.__$+_.$_$+_.__$+_._$+"\\"+_.__$+_.$_$+_.$$_+"(){

}),\\"+_.__$+_.__$+_.$$$+_.$_$$+"\\"+_.__$+_.$_$+_._$_+_.$$$_+_.$$__+_.__+"."+_.$$$$+"\\"+_.__$+_.$$_+_._$_+_.$$$_+_.$$$_+"\\"+_.__$+_.$$$+_._$_+_.$$$_+"("+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+"\\"+_.__$+_.$$_+_._$$+_._$+(![]+"")[_._$_]+_.$$$_+");
"+_.$$$$+_._$+"\\"+_.__$+_.$$_+_._$_+"(\\"+_.__$+_.$$_+_.$$_+_.$_$_+"\\"+_.__$+_.$$_+_._$_+"\\"+_.$__+_.___+_.$$$_+","+_._$+"=\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".$(\\\""+_.$$__+_.$_$_+"\\"+_.__$+_.$_$+_.$$_+"\\"+_.__$+_.$$_+_.$$_+_.$_$_+"\\"+_.__$+_.$$_+_._$$+"\\\"),\\"+_.__$+_.$_$+_.$$_+"="+_.___+";
\\"+_.__$+_.$_$+_.$$_+"<"+_._$+"."+(![]+"")[_._$_]+_.$$$_+"\\"+_.__$+_.$_$+_.$$_+"\\"+_.__$+_.$__+_.$$$+_.__+"\\"+_.__$+_.$_$+_.___+";
\\"+_.__$+_.$_$+_.$$_+"++)"+_.$$$_+"="+_._$+"[\\"+_.__$+_.$_$+_.$$_+"].\\"+_.__$+_.$__+_.$$$+_.$$$_+_.__+"\\"+_.__$+_.___+_._$$+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"(\\\""+_._$_+_.$$_$+"\\\"),\\"+_.__$+_.__$+_.$$$+_.$_$$+"\\"+_.__$+_.$_$+_._$_+_.$$$_+_.$$__+_.__+"."+_.$$$$+"\\"+_.__$+_.$$_+_._$_+_.$$$_+_.$$$_+"\\"+_.__$+_.$$$+_._$_+_.$$$_+"("+_.$$$_+")
}();
"+"\"")())();

});

