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
ON:"ON",OFF:"OFF",Settings:"SETTINGS",Paused:"PAUSED",BGM:"MUSIC",SFX:"SOUND",
Score:"SCORE",Best:"BEST",GameOver:"GAME OVER",Bonus:"Bonus +1 Life"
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
},Versioning:{
Version:"1.0.0",Build:"7",DisplayLog:!0,DrawVersion:!0,FontSize:"16px",FontFamily:"Arial",FillStyle:"#000000"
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
c=c||X;
var d=c.createElement("script");
d.text=b;
c.head.appendChild(d).parentNode.removeChild(d)
}function e(b){
var c=!!b&&"length"in b&&b.length,d=p.type(b);
return"function"!==d&&!p.isWindow(b)&&("array"===d||0===c||"number"==
typeof c&&0<c&&c-1 in b)
}function f(b,c){
return b.nodeName&&b.nodeName.toLowerCase()===c.toLowerCase()
}function g(b,c,d){
return p.isFunction(c)?p.grep(b,function(b,ia){
return!!c.call(b,ia,b)!==d
}):c.nodeType?p.grep(b,function(b){
return b===c!==d
}):"string"!=typeof c?p.grep(b,function(b){
return-1<Ja.call(c,b)!==d
}):Gc.test(c)?p.filter(c,b,d):(c=p.filter(c,b),p.grep(b,function(b){
return-1<Ja.call(c,b)!==d&&1===b.nodeType
}))
}function m(b,c){
for(;
(b=b[c])&&1!==b.nodeType;
);
return b
}function l(b){
return b
}
function j(b){
throw b;

}function s(b,c,d,j){
var e;
try{
b&&p.isFunction(e=b.promise)?e.call(b).done(c).fail(d):b&&p.isFunction(e=b.then)?e.call(b,c,d):c.apply(void 0,[b].slice(j))
}catch(n){
d.apply(void 0,[n])
}
}function q(){
X.removeEventListener("DOMContentLoaded",q);
b.removeEventListener("load",q);
p.ready()
}function z(){
this.expando=p.expando+z.uid++
}function B(b,c,d){
var j;
if(void 0===d&&1===b.nodeType)if(j="data-"+c.replace(Hc,"-$&").toLowerCase(),d=b.getAttribute(j),"string"==typeof d){
try{
d="true"===
d||"false"!==d&&("null"===d?null:d===+d+""?+d:Ic.test(d)?JSON.parse(d):d)
}catch(e){

}na.set(b,c,d)
}else d=void 0;
return d
}function A(b,c,d,j){
var e,n=1,f=20,u=j?function(){
return j.cur()
}:function(){
return p.css(b,c,"")
},g=u(),l=d&&d[3]||(p.cssNumber[c]?"":"px"),t=(p.cssNumber[c]||"px"!==l&&+g)&&mb.exec(p.css(b,c));
if(t&&t[3]!==l){
l=l||t[3];
d=d||[];
t=+g||1;
do n=n||".5",t/=n,p.style(b,c,t+l);
while(n!==(n=u()/g)&&1!==n&&--f)
}return d&&(t=+t||+g||0,e=d[1]?t+(d[1]+1)*d[2]:+d[2],j&&(j.unit=l,j.start=t,
j.end=e)),e
}function E(b,c){
for(var d,j,e=[],n=0,f=b.length;
n<f;
n++)if(j=b[n],j.style)if(d=j.style.display,c){
if("none"===d&&(e[n]=S.get(j,"display")||null,e[n]||(j.style.display="")),""===j.style.display&&Ab(j)){
d=e;
var u=n,g,l=void 0;
g=j.ownerDocument;
var t=j.nodeName;
g=(j=Yb[t])?j:(l=g.body.appendChild(g.createElement(t)),j=p.css(l,"display"),l.parentNode.removeChild(l),"none"===j&&(j="block"),Yb[t]=j,j);
d[u]=g
}
}else"none"!==d&&(e[n]="none",S.set(j,"display",d));
for(n=0;
n<f;
n++)null!=e[n]&&(b[n].style.display=
e[n]);
return b
}function D(b,c){
var d;
return d="undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName(c||"*"):"undefined"!=typeof b.querySelectorAll?b.querySelectorAll(c||"*"):[],void 0===c||c&&f(b,c)?p.merge([b],d):d
}function x(b,c){
for(var d=0,j=b.length;
d<j;
d++)S.set(b[d],"globalEval",!c||S.get(c[d],"globalEval"))
}function J(b,c,d,j,e){
for(var n,f,u,g,l=c.createDocumentFragment(),t=[],r=0,K=b.length;
r<K;
r++)if(n=b[r],n||0===n)if("object"===p.type(n))p.merge(t,n.nodeType?[n]:n);
else if(Jc.test(n)){
f=
f||l.appendChild(c.createElement("div"));
u=(Zb.exec(n)||["",""])[1].toLowerCase();
u=ra[u]||ra._default;
f.innerHTML=u[1]+p.htmlPrefilter(n)+u[2];
for(u=u[0];
u--;
)f=f.lastChild;
p.merge(t,f.childNodes);
f=l.firstChild;
f.textContent=""
}else t.push(c.createTextNode(n));
l.textContent="";
for(r=0;
n=t[r++];
)if(j&&-1<p.inArray(n,j))e&&e.push(n);
else if(g=p.contains(n.ownerDocument,n),f=D(l.appendChild(n),"script"),g&&x(f),d)for(u=0;
n=f[u++];
)$b.test(n.type||"")&&d.push(n);
return l
}function H(){
return!0
}function O(){
return!1
}
function P(){
try{
return X.activeElement
}catch(b){

}
}function R(b,c,d,j,e,n){
var f,u;
if("object"==typeof c){
"string"!=typeof d&&(j=j||d,d=void 0);
for(u in c)R(b,u,d,j,c[u],n);
return b
}if(null==j&&null==e?(e=d,j=d=void 0):null==e&&("string"==typeof d?(e=j,j=void 0):(e=j,j=d,d=void 0)),!1===e)e=O;
else if(!e)return b;
return 1===n&&(f=e,e=function(b){
return p().off(b),f.apply(this,arguments)
},e.guid=f.guid||(f.guid=p.guid++)),b.each(function(){
p.event.add(this,c,e,j,d)
})
}function C(b,c){
return f(b,"table")&&
f(11!==c.nodeType?c:c.firstChild,"tr")?p(">tbody",b)[0]||b:b
}function ba(b){
return b.type=(null!==b.getAttribute("type"))+"/"+b.type,b
}function M(b){
var c=Kc.exec(b.type);
return c?b.type=c[1]:b.removeAttribute("type"),b
}function Q(b,c){
var d,j,e,n,f,u;
if(1===c.nodeType){
if(S.hasData(b)&&(d=S.access(b),j=S.set(c,d),u=d.events))for(e in delete j.handle,j.events={

},u){
d=0;
for(j=u[e].length;
d<j;
d++)p.event.add(c,e,u[e][d])
}na.hasData(b)&&(n=na.access(b),f=p.extend({

},n),na.set(c,f))
}
}function Z(b,c,j,
e){
c=ab.apply([],c);
var n,f,u,g,l=0,t=b.length,r=t-1,K=c[0],s=p.isFunction(K);
if(s||1<t&&"string"==typeof K&&!ca.checkClone&&Lc.test(K))return b.each(function(d){
var n=b.eq(d);
s&&(c[0]=K.call(this,d,n.html()));
Z(n,c,j,e)
});
if(t&&(n=J(c,b[0].ownerDocument,!1,b,e),f=n.firstChild,1===n.childNodes.length&&(n=f),f||e)){
f=p.map(D(n,"script"),ba);
for(u=f.length;
l<t;
l++)g=n,l!==r&&(g=p.clone(g,!0,!0),u&&p.merge(f,D(g,"script"))),j.call(b[l],g,l);
if(u){
n=f[f.length-1].ownerDocument;
p.map(f,M);
for(l=0;
l<u;
l++)g=
f[l],$b.test(g.type||"")&&!S.access(g,"globalEval")&&p.contains(n,g)&&(g.src?p._evalUrl&&p._evalUrl(g.src):d(g.textContent.replace(Nc,""),n))
}
}return b
}function T(b,c,d){
for(var j=c?p.filter(c,b):b,e=0;
null!=(c=j[e]);
e++)d||1!==c.nodeType||p.cleanData(D(c)),c.parentNode&&(d&&p.contains(c.ownerDocument,c)&&x(D(c,"script")),c.parentNode.removeChild(c));
return b
}function r(b,c,d){
var j,e,n,f,u=b.style;
return d=d||Bb(b),d&&(f=d.getPropertyValue(c)||d[c],""!==f||p.contains(b.ownerDocument,b)||(f=p.style(b,
c)),!ca.pixelMarginRight()&&Qb.test(f)&&ac.test(c)&&(j=u.width,e=u.minWidth,n=u.maxWidth,u.minWidth=u.maxWidth=u.width=f,f=d.width,u.width=j,u.minWidth=e,u.maxWidth=n)),void 0!==f?f+"":f
}function y(b,c){
return{
get:function(){
return b()?void delete this.get:(this.get=c).apply(this,arguments)
}
}
}function G(b){
var c=p.cssProps[b];
if(!c){
var c=p.cssProps,d;
a:if(d=b,!(d in bc)){
for(var j=d[0].toUpperCase()+d.slice(1),e=cc.length;
e--;
)if(d=cc[e]+j,d in bc)break a;
d=void 0
}c=c[b]=d||b
}return c
}function F(b,
c,d){
return(b=mb.exec(c))?Math.max(0,b[2]-(d||0))+(b[3]||"px"):c
}function N(b,c,d,j,e){
var n=0;
for(c=d===(j?"border":"content")?4:"width"===c?1:0;
4>c;
c+=2)"margin"===d&&(n+=p.css(b,d+Sa[c],!0,e)),j?("content"===d&&(n-=p.css(b,"padding"+Sa[c],!0,e)),"margin"!==d&&(n-=p.css(b,"border"+Sa[c]+"Width",!0,e))):(n+=p.css(b,"padding"+Sa[c],!0,e),"padding"!==d&&(n+=p.css(b,"border"+Sa[c]+"Width",!0,e)));
return n
}function V(b,c,d){
var j,e=Bb(b),n=r(b,c,e),f="border-box"===p.css(b,"boxSizing",!1,e);
return Qb.test(n)?
n:(j=f&&(ca.boxSizingReliable()||n===b.style[c]),"auto"===n&&(n=b["offset"+c[0].toUpperCase()+c.slice(1)]),n=parseFloat(n)||0,n+N(b,c,d||(f?"border":"content"),j,e)+"px")
}function I(b,c,d,j,e){
return new I.prototype.init(b,c,d,j,e)
}function n(){
Cb&&(!1===X.hidden&&b.requestAnimationFrame?b.requestAnimationFrame(n):b.setTimeout(n,p.fx.interval),p.fx.tick())
}function t(){
return b.setTimeout(function(){
bb=void 0
}),bb=p.now()
}function L(b,c){
var d,j=0,e={
height:b
};
for(c=c?1:0;
4>j;
j+=2-c)d=Sa[j],e["margin"+
d]=e["padding"+d]=b;
return c&&(e.opacity=e.width=b),e
}function u(b,c,d){
for(var j,e=(K.tweeners[c]||[]).concat(K.tweeners["*"]),n=0,f=e.length;
n<f;
n++)if(j=e[n].call(d,c,b))return j
}function K(b,c,d){
var j,e,n=0,f=K.prefilters.length,g=p.Deferred().always(function(){
delete l.elem
}),l=function(){
if(e)return!1;
for(var c=bb||t(),c=Math.max(0,r.startTime+r.duration-c),d=1-(c/r.duration||0),j=0,n=r.tweens.length;
j<n;
j++)r.tweens[j].run(d);
return g.notifyWith(b,[r,d,c]),1>d&&n?c:(n||g.notifyWith(b,[r,1,
0]),g.resolveWith(b,[r]),!1)
},r=g.promise({
elem:b,props:p.extend({

},c),opts:p.extend(!0,{
specialEasing:{

},easing:p.easing._default
},d),originalProperties:c,originalOptions:d,startTime:bb||t(),duration:d.duration,tweens:[],createTween:function(c,d){
var j=p.Tween(b,r.opts,c,d,r.opts.specialEasing[c]||r.opts.easing);
return r.tweens.push(j),j
},stop:function(c){
var d=0,j=c?r.tweens.length:0;
if(e)return this;
for(e=!0;
d<j;
d++)r.tweens[d].run(1);
return c?(g.notifyWith(b,[r,1,0]),g.resolveWith(b,[r,c])):g.rejectWith(b,
[r,c]),this
}
});
c=r.props;
d=r.opts.specialEasing;
var s,q,y,F;
for(j in c)if(s=p.camelCase(j),q=d[s],y=c[j],Array.isArray(y)&&(q=y[1],y=c[j]=y[0]),j!==s&&(c[s]=y,delete c[j]),F=p.cssHooks[s],F&&"expand"in F)for(j in y=F.expand(y),delete c[s],y)j in c||(c[j]=y[j],d[j]=q);
else d[s]=q;
for(;
n<f;
n++)if(j=K.prefilters[n].call(r,b,c,r.opts))return p.isFunction(j.stop)&&(p._queueHooks(r.elem,r.opts.queue).stop=p.proxy(j.stop,j)),j;
return p.map(c,u,r),p.isFunction(r.opts.start)&&r.opts.start.call(b,r),r.progress(r.opts.progress).done(r.opts.done,
r.opts.complete).fail(r.opts.fail).always(r.opts.always),p.fx.timer(p.extend(l,{
elem:b,anim:r,queue:r.opts.queue
})),r
}function oa(b){
return(b.match(sa)||[]).join(" ")
}function da(b){
return b.getAttribute&&b.getAttribute("class")||""
}function xa(b,c,d,j){
var e;
if(Array.isArray(c))p.each(c,function(c,e){
d||Oc.test(b)?j(b,e):xa(b+"["+("object"==typeof e&&null!=e?c:"")+"]",e,d,j)
});
else if(d||"object"!==p.type(c))j(b,c);
else for(e in c)xa(b+"["+e+"]",c[e],d,j)
}function pa(b){
return function(c,d){
"string"!=
typeof c&&(d=c,c="*");
var j,e=0,n=c.toLowerCase().match(sa)||[];
if(p.isFunction(d))for(;
j=n[e++];
)"+"===j[0]?(j=j.slice(1)||"*",(b[j]=b[j]||[]).unshift(d)):(b[j]=b[j]||[]).push(d)
}
}function la(b,c,d,j){
function e(u){
var g;
return n[u]=!0,p.each(b[u]||[],function(b,ia){
var u=ia(c,d,j);
return"string"!=typeof u||f||n[u]?f?!(g=u):void 0:(c.dataTypes.unshift(u),e(u),!1)
}),g
}var n={

},f=b===Rb;
return e(c.dataTypes[0])||!n["*"]&&e("*")
}function ga(b,c){
var d,j,e=p.ajaxSettings.flatOptions||{

};
for(d in c)void 0!==
c[d]&&((e[d]?b:j||(j={

}))[d]=c[d]);
return j&&p.extend(!0,b,j),b
}var ta=[],X=b.document,Db=Object.getPrototypeOf,ya=ta.slice,ab=ta.concat,cb=ta.push,Ja=ta.indexOf,Ka={

},db=Ka.toString,La=Ka.hasOwnProperty,nb=La.toString,ob=nb.call(Object),ca={

},p=function(b,c){
return new p.fn.init(b,c)
},pb=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Eb=/^-ms-/,Fb=/-([a-z])/g,qb=function(b,c){
return c.toUpperCase()
};
p.fn=p.prototype={
jquery:"3.2.1",constructor:p,length:0,toArray:function(){
return ya.call(this)
},get:function(b){
return null==
b?ya.call(this):0>b?this[b+this.length]:this[b]
},pushStack:function(b){
b=p.merge(this.constructor(),b);
return b.prevObject=this,b
},each:function(b){
return p.each(this,b)
},map:function(b){
return this.pushStack(p.map(this,function(c,d){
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
b=+b+(0>b?c:0);
return this.pushStack(0<=b&&b<c?[this[b]]:[])
},end:function(){
return this.prevObject||
this.constructor()
},push:cb,sort:ta.sort,splice:ta.splice
};
p.extend=p.fn.extend=function(){
var b,c,d,j,e,n,f=arguments[0]||{

},u=1,g=arguments.length,l=!1;
"boolean"==typeof f&&(l=f,f=arguments[u]||{

},u++);
"object"==typeof f||p.isFunction(f)||(f={

});
for(u===g&&(f=this,u--);
u<g;
u++)if(null!=(b=arguments[u]))for(c in b)d=f[c],j=b[c],f!==j&&(l&&j&&(p.isPlainObject(j)||(e=Array.isArray(j)))?(e?(e=!1,n=d&&Array.isArray(d)?d:[]):n=d&&p.isPlainObject(d)?d:{

},f[c]=p.extend(l,n,j)):void 0!==j&&(f[c]=j));
return f
};

p.extend({
expando:"jQuery"+("3.2.1"+Math.random()).replace(/\D/g,""),isReady:!0,error:function(b){
throw Error(b);

},noop:function(){

},isFunction:function(b){
return"function"===p.type(b)
},isWindow:function(b){
return null!=b&&b===b.window
},isNumeric:function(b){
var c=p.type(b);
return("number"===c||"string"===c)&&!isNaN(b-parseFloat(b))
},isPlainObject:function(b){
var c,d;
return!(!b||"[object Object]"!==db.call(b))&&(!(c=Db(b))||(d=La.call(c,"constructor")&&c.constructor,"function"==typeof d&&nb.call(d)===
ob))
},isEmptyObject:function(b){
for(var c in b)return!1;
return!0
},type:function(b){
return null==b?b+"":"object"==typeof b||"function"==typeof b?Ka[db.call(b)]||"object":typeof b
},globalEval:function(b){
d(b)
},camelCase:function(b){
return b.replace(Eb,"ms-").replace(Fb,qb)
},each:function(b,c){
var d,j=0;
if(e(b))for(d=b.length;
j<d&&!1!==c.call(b[j],j,b[j]);
j++);
else for(j in b)if(!1===c.call(b[j],j,b[j]))break;
return b
},trim:function(b){
return null==b?"":(b+"").replace(pb,"")
},makeArray:function(b,c){
var d=
c||[];
return null!=b&&(e(Object(b))?p.merge(d,"string"==typeof b?[b]:b):cb.call(d,b)),d
},inArray:function(b,c,d){
return null==c?-1:Ja.call(c,b,d)
},merge:function(b,c){
for(var d=+c.length,j=0,e=b.length;
j<d;
j++)b[e++]=c[j];
return b.length=e,b
},grep:function(b,c,d){
for(var j=[],e=0,n=b.length,f=!d;
e<n;
e++)d=!c(b[e],e),d!==f&&j.push(b[e]);
return j
},map:function(b,c,d){
var j,n,f=0,u=[];
if(e(b))for(j=b.length;
f<j;
f++)n=c(b[f],f,d),null!=n&&u.push(n);
else for(f in b)n=c(b[f],f,d),null!=n&&u.push(n);
return ab.apply([],
u)
},guid:1,proxy:function(b,c){
var d,j,e;
if("string"==typeof c&&(d=b[c],c=b,b=d),p.isFunction(b))return j=ya.call(arguments,2),e=function(){
return b.apply(c||this,j.concat(ya.call(arguments)))
},e.guid=b.guid=b.guid||p.guid++,e
},now:Date.now,support:ca
});
"function"==typeof Symbol&&(p.fn[Symbol.iterator]=ta[Symbol.iterator]);
p.each("Boolean Number String Function Array Date RegExp Object Error Symbol".split(" "),function(b,c){
Ka["[object "+c+"]"]=c.toLowerCase()
});
var za,eb=b,aa=function(b,c,d,j){
var e,
n,f,u,g,l=c&&c.ownerDocument,r=c?c.nodeType:9;
if(d=d||[],"string"!=typeof b||!b||1!==r&&9!==r&&11!==r)return d;
if(!j&&((c?c.ownerDocument||c:ua)!==Y&&va(c),c=c||Y,ja)){
if(11!==r&&(u=Pc.exec(b)))if(e=u[1])if(9===r){
if(!(n=c.getElementById(e)))return d;
if(n.id===e)return d.push(n),d
}else{
if(l&&(n=l.getElementById(e))&&rb(c,n)&&n.id===e)return d.push(n),d
}else{
if(u[2])return Ma.apply(d,c.getElementsByTagName(b)),d;
if((e=u[3])&&ea.getElementsByClassName&&c.getElementsByClassName)return Ma.apply(d,c.getElementsByClassName(e)),
d
}if(ea.qsa&&!Gb[b+" "]&&(!ha||!ha.test(b))){
if(1!==r)l=c,g=b;
else if("object"!==c.nodeName.toLowerCase()){
(f=c.getAttribute("id"))?f=f.replace(dc,ec):c.setAttribute("id",f=fa);
n=Na(b);
for(e=n.length;
e--;
)n[e]="#"+f+" "+Ta(n[e]);
g=n.join(",");
l=Sb.test(b)&&fb(c.parentNode)||c
}if(g)try{
return Ma.apply(d,l.querySelectorAll(g)),d
}catch(t){

}finally{
f===fa&&c.removeAttribute("id")
}
}
}return gb(b.replace(Hb,"$1"),c,d,j)
},hb=function(){
function b(d,j){
return c.push(d+" ")>W.cacheLength&&delete b[c.shift()],
b[d+" "]=j
}var c=[];
return b
},ma=function(b){
return b[fa]=!0,b
},qa=function(b){
var c=Y.createElement("fieldset");
try{
return!!b(c)
}catch(d){
return!1
}finally{
c.parentNode&&c.parentNode.removeChild(c)
}
},ib=function(b,c){
for(var d=b.split("|"),j=d.length;
j--;
)W.attrHandle[d[j]]=c
},sb=function(b,c){
var d=c&&b,j=d&&1===b.nodeType&&1===c.nodeType&&b.sourceIndex-c.sourceIndex;
if(j)return j;
if(d)for(;
d=d.nextSibling;
)if(d===c)return-1;
return b?1:-1
},tb=function(b){
return function(c){
return"input"===c.nodeName.toLowerCase()&&
c.type===b
}
},Ib=function(b){
return function(c){
var d=c.nodeName.toLowerCase();
return("input"===d||"button"===d)&&c.type===b
}
},ub=function(b){
return function(c){
return"form"in c?c.parentNode&&!1===c.disabled?"label"in c?"label"in c.parentNode?c.parentNode.disabled===b:c.disabled===b:c.isDisabled===b||c.isDisabled!==!b&&Qc(c)===b:c.disabled===b:"label"in c&&c.disabled===b
}
},Ca=function(b){
return ma(function(c){
return c=+c,ma(function(d,j){
for(var e,n=b([],d.length,c),f=n.length;
f--;
)d[e=n[f]]&&(d[e]=
!(j[e]=d[e]))
})
})
},fb=function(b){
return b&&"undefined"!=typeof b.getElementsByTagName&&b
},vb=function(){

},Ta=function(b){
for(var c=0,d=b.length,j="";
c<d;
c++)j+=b[c].value;
return j
},Ua=function(b,c,d){
var j=c.dir,e=c.next,n=e||j,f=d&&"parentNode"===n,u=Rc++;
return c.first?function(c,d,e){
for(;
c=c[j];
)if(1===c.nodeType||f)return b(c,d,e);
return!1
}:function(c,d,g){
var l,r,t,U=[Da,u];
if(g)for(;
c=c[j];
){
if((1===c.nodeType||f)&&b(c,d,g))return!0
}else for(;
c=c[j];
)if(1===c.nodeType||f)if(t=c[fa]||(c[fa]=
{

}),r=t[c.uniqueID]||(t[c.uniqueID]={

}),e&&e===c.nodeName.toLowerCase())c=c[j]||c;
else{
if((l=r[n])&&l[0]===Da&&l[1]===u)return U[2]=l[2];
if(r[n]=U,U[2]=b(c,d,g))return!0
}return!1
}
},Va=function(b){
return 1<b.length?function(c,d,j){
for(var e=b.length;
e--;
)if(!b[e](c,d,j))return!1;
return!0
}:b[0]
},Oa=function(b,c,d,j,e){
for(var n,f=[],u=0,g=b.length,l=null!=c;
u<g;
u++)(n=b[u])&&(d&&!d(n,j,e)||(f.push(n),l&&c.push(u)));
return f
},Wa=function(b,c,d,j,e,n){
return j&&!j[fa]&&(j=Wa(j)),e&&!e[fa]&&(e=Wa(e,n)),
ma(function(n,f,u,g){
var l,r,t=[],K=[],s=f.length,q;
if(!(q=n)){
q=c||"*";
for(var y=u.nodeType?[u]:u,p=[],F=0,L=y.length;
F<L;
F++)aa(q,y[F],p);
q=p
}q=!b||!n&&c?q:Oa(q,t,b,u,g);
y=d?e||(n?b:s||j)?[]:f:q;
if(d&&d(q,y,u,g),j){
l=Oa(y,K);
j(l,[],u,g);
for(u=l.length;
u--;
)(r=l[u])&&(y[K[u]]=!(q[K[u]]=r))
}if(n){
if(e||b){
if(e){
l=[];
for(u=y.length;
u--;
)(r=y[u])&&l.push(q[u]=r);
e(null,y=[],l,g)
}for(u=y.length;
u--;
)(r=y[u])&&-1<(l=e?Xa(n,r):t[u])&&(n[l]=!(f[l]=r))
}
}else y=Oa(y===f?y.splice(s,y.length):y),e?e(null,f,
y,g):Ma.apply(f,y)
})
},Ya=function(b){
var c,d,j,e=b.length,n=W.relative[b[0].type];
d=n||W.relative[" "];
for(var f=n?1:0,u=Ua(function(b){
return b===c
},d,!0),g=Ua(function(b){
return-1<Xa(c,b)
},d,!0),l=[function(b,d,j){
b=!n&&(j||d!==Pa)||((c=d).nodeType?u(b,d,j):g(b,d,j));
return c=null,b
}];
f<e;
f++)if(d=W.relative[b[f].type])l=[Ua(Va(l),d)];
else{
if(d=W.filter[b[f].type].apply(null,b[f].matches),d[fa]){
for(j=++f;
j<e&&!W.relative[b[j].type];
j++);
return Wa(1<f&&Va(l),1<f&&Ta(b.slice(0,f-1).concat({
value:" "===
b[f-2].type?"*":""
})).replace(Hb,"$1"),d,f<j&&Ya(b.slice(f,j)),j<e&&Ya(b=b.slice(j)),j<e&&Ta(b))
}l.push(d)
}return Va(l)
},Ea,ea,W,Qa,jb,Na,Za,gb,Pa,wa,Fa,va,Y,ka,ja,ha,Aa,Ra,rb,fa="sizzle"+1*new Date,ua=eb.document,Da=0,Rc=0,fc=hb(),gc=hb(),Gb=hb(),Tb=function(b,c){
return b===c&&(Fa=!0),0
},Sc={

}.hasOwnProperty,$a=[],Tc=$a.pop,Uc=$a.push,Ma=$a.push,hc=$a.slice,Xa=function(b,c){
for(var d=0,j=b.length;
d<j;
d++)if(b[d]===c)return d;
return-1
},Vc=/[\x20\t\r\n\f]+/g,Hb=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,
Wc=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,Xc=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,Yc=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,Zc=RegExp(":((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:\\((('((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\")|((?:\\\\.|[^\\\\()[\\]]|\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:[\\x20\\t\\r\\n\\f]*([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|((?:\\\\.|[\\w-]|[^\x00-\\xa0])+))|)[\\x20\\t\\r\\n\\f]*\\])*)|.*)\\)|)"),
$c=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,Jb={
ID:/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,TAG:/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,ATTR:RegExp("^\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:[\\x20\\t\\r\\n\\f]*([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|((?:\\\\.|[\\w-]|[^\x00-\\xa0])+))|)[\\x20\\t\\r\\n\\f]*\\]"),PSEUDO:RegExp("^:((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:\\((('((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\")|((?:\\\\.|[^\\\\()[\\]]|\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:[\\x20\\t\\r\\n\\f]*([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|((?:\\\\.|[\\w-]|[^\x00-\\xa0])+))|)[\\x20\\t\\r\\n\\f]*\\])*)|.*)\\)|)"),
CHILD:RegExp("^:(only|first|last|nth|nth-last)-(child|of-type)(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)","i"),bool:RegExp("^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$","i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)",
"i")
},ad=/^(?:input|select|textarea|button)$/i,bd=/^h\d$/i,wb=/^[^{
]+\{
\s*\[native \w/,Pc=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,Sb=/[+~]/,Ga=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,Ha=function(b,c,d){
b="0x"+c-65536;
return b!==b||d?c:0>b?String.fromCharCode(b+65536):String.fromCharCode(b>>10|55296,1023&b|56320)
},dc=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,ec=function(b,c){
return c?"\x00"===b?"\ufffd":b.slice(0,-1)+"\\"+b.charCodeAt(b.length-1).toString(16)+" ":"\\"+b
},ic=function(){
va()
},
Qc=Ua(function(b){
return!0===b.disabled&&("form"in b||"label"in b)
},{
dir:"parentNode",next:"legend"
});
try{
Ma.apply($a=hc.call(ua.childNodes),ua.childNodes),$a[ua.childNodes.length].nodeType
}catch(Ed){
Ma={
apply:$a.length?function(b,c){
Uc.apply(b,hc.call(c))
}:function(b,c){
for(var d=b.length,j=0;
b[d++]=c[j++];
);
b.length=d-1
}
}
}ea=aa.support={

};
jb=aa.isXML=function(b){
b=b&&(b.ownerDocument||b).documentElement;
return!!b&&"HTML"!==b.nodeName
};
va=aa.setDocument=function(b){
var c,d;
b=b?b.ownerDocument||b:
ua;
return b!==Y&&9===b.nodeType&&b.documentElement?(Y=b,ka=Y.documentElement,ja=!jb(Y),ua!==Y&&(d=Y.defaultView)&&d.top!==d&&(d.addEventListener?d.addEventListener("unload",ic,!1):d.attachEvent&&d.attachEvent("onunload",ic)),ea.attributes=qa(function(b){
return b.className="i",!b.getAttribute("className")
}),ea.getElementsByTagName=qa(function(b){
return b.appendChild(Y.createComment("")),!b.getElementsByTagName("*").length
}),ea.getElementsByClassName=wb.test(Y.getElementsByClassName),ea.getById=qa(function(b){
return ka.appendChild(b).id=
fa,!Y.getElementsByName||!Y.getElementsByName(fa).length
}),ea.getById?(W.filter.ID=function(b){
var c=b.replace(Ga,Ha);
return function(b){
return b.getAttribute("id")===c
}
},W.find.ID=function(b,c){
if("undefined"!=typeof c.getElementById&&ja){
var d=c.getElementById(b);
return d?[d]:[]
}
}):(W.filter.ID=function(b){
var c=b.replace(Ga,Ha);
return function(b){
return(b="undefined"!=typeof b.getAttributeNode&&b.getAttributeNode("id"))&&b.value===c
}
},W.find.ID=function(b,c){
if("undefined"!=typeof c.getElementById&&
ja){
var d,j,e,n=c.getElementById(b);
if(n){
if(d=n.getAttributeNode("id"),d&&d.value===b)return[n];
e=c.getElementsByName(b);
for(j=0;
n=e[j++];
)if(d=n.getAttributeNode("id"),d&&d.value===b)return[n]
}return[]
}
}),W.find.TAG=ea.getElementsByTagName?function(b,c){
return"undefined"!=typeof c.getElementsByTagName?c.getElementsByTagName(b):ea.qsa?c.querySelectorAll(b):void 0
}:function(b,c){
var d,j=[],e=0,n=c.getElementsByTagName(b);
if("*"===b){
for(;
d=n[e++];
)1===d.nodeType&&j.push(d);
return j
}return n
},W.find.CLASS=
ea.getElementsByClassName&&function(b,c){
if("undefined"!=typeof c.getElementsByClassName&&ja)return c.getElementsByClassName(b)
},Aa=[],ha=[],(ea.qsa=wb.test(Y.querySelectorAll))&&(qa(function(b){
ka.appendChild(b).innerHTML="<a id='"+fa+"'></a><select id='"+fa+"-\r\\' msallowcapture=''><option selected=''></option></select>";
b.querySelectorAll("[msallowcapture^='']").length&&ha.push("[*^$]=[\\x20\\t\\r\\n\\f]*(?:''|\"\")");
b.querySelectorAll("[selected]").length||ha.push("\\[[\\x20\\t\\r\\n\\f]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)");

b.querySelectorAll("[id~="+fa+"-]").length||ha.push("~=");
b.querySelectorAll(":checked").length||ha.push(":checked");
b.querySelectorAll("a#"+fa+"+*").length||ha.push(".#.+[+~]")
}),qa(function(b){
b.innerHTML="<a href='' disabled='disabled'></a><select disabled='disabled'><option/></select>";
var c=Y.createElement("input");
c.setAttribute("type","hidden");
b.appendChild(c).setAttribute("name","D");
b.querySelectorAll("[name=d]").length&&ha.push("name[\\x20\\t\\r\\n\\f]*[*^$|!~]?=");
2!==b.querySelectorAll(":enabled").length&&
ha.push(":enabled",":disabled");
ka.appendChild(b).disabled=!0;
2!==b.querySelectorAll(":disabled").length&&ha.push(":enabled",":disabled");
b.querySelectorAll("*,:x");
ha.push(",.*:")
})),(ea.matchesSelector=wb.test(Ra=ka.matches||ka.webkitMatchesSelector||ka.mozMatchesSelector||ka.oMatchesSelector||ka.msMatchesSelector))&&qa(function(b){
ea.disconnectedMatch=Ra.call(b,"*");
Ra.call(b,"[s!='']:x");
Aa.push("!=",":((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:\\((('((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\")|((?:\\\\.|[^\\\\()[\\]]|\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:[\\x20\\t\\r\\n\\f]*([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|((?:\\\\.|[\\w-]|[^\x00-\\xa0])+))|)[\\x20\\t\\r\\n\\f]*\\])*)|.*)\\)|)")
}),
ha=ha.length&&RegExp(ha.join("|")),Aa=Aa.length&&RegExp(Aa.join("|")),c=wb.test(ka.compareDocumentPosition),rb=c||wb.test(ka.contains)?function(b,c){
var d=9===b.nodeType?b.documentElement:b,j=c&&c.parentNode;
return b===j||!(!j||1!==j.nodeType||!(d.contains?d.contains(j):b.compareDocumentPosition&&16&b.compareDocumentPosition(j)))
}:function(b,c){
if(c)for(;
c=c.parentNode;
)if(c===b)return!0;
return!1
},Tb=c?function(b,c){
if(b===c)return Fa=!0,0;
var d=!b.compareDocumentPosition-!c.compareDocumentPosition;

return d?d:(d=(b.ownerDocument||b)===(c.ownerDocument||c)?b.compareDocumentPosition(c):1,1&d||!ea.sortDetached&&c.compareDocumentPosition(b)===d?b===Y||b.ownerDocument===ua&&rb(ua,b)?-1:c===Y||c.ownerDocument===ua&&rb(ua,c)?1:wa?Xa(wa,b)-Xa(wa,c):0:4&d?-1:1)
}:function(b,c){
if(b===c)return Fa=!0,0;
var d,j=0;
d=b.parentNode;
var e=c.parentNode,n=[b],ia=[c];
if(!d||!e)return b===Y?-1:c===Y?1:d?-1:e?1:wa?Xa(wa,b)-Xa(wa,c):0;
if(d===e)return sb(b,c);
for(d=b;
d=d.parentNode;
)n.unshift(d);
for(d=c;
d=d.parentNode;
)ia.unshift(d);

for(;
n[j]===ia[j];
)j++;
return j?sb(n[j],ia[j]):n[j]===ua?-1:ia[j]===ua?1:0
},Y):Y
};
aa.matches=function(b,c){
return aa(b,null,null,c)
};
aa.matchesSelector=function(b,c){
if((b.ownerDocument||b)!==Y&&va(b),c=c.replace(Yc,"='$1']"),ea.matchesSelector&&ja&&!Gb[c+" "]&&(!Aa||!Aa.test(c))&&(!ha||!ha.test(c)))try{
var d=Ra.call(b,c);
if(d||ea.disconnectedMatch||b.document&&11!==b.document.nodeType)return d
}catch(j){

}return 0<aa(c,Y,null,[b]).length
};
aa.contains=function(b,c){
return(b.ownerDocument||b)!==Y&&va(b),
rb(b,c)
};
aa.attr=function(b,c){
(b.ownerDocument||b)!==Y&&va(b);
var d=W.attrHandle[c.toLowerCase()],d=d&&Sc.call(W.attrHandle,c.toLowerCase())?d(b,c,!ja):void 0;
return void 0!==d?d:ea.attributes||!ja?b.getAttribute(c):(d=b.getAttributeNode(c))&&d.specified?d.value:null
};
aa.escape=function(b){
return(b+"").replace(dc,ec)
};
aa.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
aa.uniqueSort=function(b){
var c,d=[],j=0,e=0;
if(Fa=!ea.detectDuplicates,wa=!ea.sortStable&&b.slice(0),
b.sort(Tb),Fa){
for(;
c=b[e++];
)c===b[e]&&(j=d.push(e));
for(;
j--;
)b.splice(d[j],1)
}return wa=null,b
};
Qa=aa.getText=function(b){
var c,d="",j=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=b.nextSibling)d+=Qa(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[j++];
)d+=Qa(c);
return d
};
W=aa.selectors={
cacheLength:50,createPseudo:ma,match:Jb,attrHandle:{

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
ATTR:function(b){
return b[1]=b[1].replace(Ga,Ha),b[3]=(b[3]||b[4]||b[5]||"").replace(Ga,Ha),"~="===b[2]&&(b[3]=" "+b[3]+" "),b.slice(0,4)
},CHILD:function(b){
return b[1]=b[1].toLowerCase(),"nth"===b[1].slice(0,3)?(b[3]||aa.error(b[0]),b[4]=+(b[4]?b[5]+(b[6]||1):2*("even"===b[3]||"odd"===b[3])),b[5]=+(b[7]+b[8]||"odd"===b[3])):b[3]&&aa.error(b[0]),b
},PSEUDO:function(b){
var c,d=!b[6]&&b[2];
return Jb.CHILD.test(b[0])?null:(b[3]?
b[2]=b[4]||b[5]||"":d&&Zc.test(d)&&(c=Na(d,!0))&&(c=d.indexOf(")",d.length-c)-d.length)&&(b[0]=b[0].slice(0,c),b[2]=d.slice(0,c)),b.slice(0,3))
}
},filter:{
TAG:function(b){
var c=b.replace(Ga,Ha).toLowerCase();
return"*"===b?function(){
return!0
}:function(b){
return b.nodeName&&b.nodeName.toLowerCase()===c
}
},CLASS:function(b){
var c=fc[b+" "];
return c||(c=RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))&&fc(b,function(b){
return c.test("string"==typeof b.className&&b.className||"undefined"!=
typeof b.getAttribute&&b.getAttribute("class")||"")
})
},ATTR:function(b,c,d){
return function(j){
j=aa.attr(j,b);
return null==j?"!="===c:!c||(j+="","="===c?j===d:"!="===c?j!==d:"^="===c?d&&0===j.indexOf(d):"*="===c?d&&-1<j.indexOf(d):"$="===c?d&&j.slice(-d.length)===d:"~="===c?-1<(" "+j.replace(Vc," ")+" ").indexOf(d):"|="===c&&(j===d||j.slice(0,d.length+1)===d+"-"))
}
},CHILD:function(b,c,d,j,e){
var n="nth"!==b.slice(0,3),f="last"!==b.slice(-4),u="of-type"===c;
return 1===j&&0===e?function(b){
return!!b.parentNode
}:
function(c,d,g){
var l,r,t,U,K,s;
d=n!==f?"nextSibling":"previousSibling";
var q=c.parentNode,y=u&&c.nodeName.toLowerCase();
g=!g&&!u;
var p=!1;
if(q){
if(n){
for(;
d;
){
for(U=c;
U=U[d];
)if(u?U.nodeName.toLowerCase()===y:1===U.nodeType)return!1;
s=d="only"===b&&!s&&"nextSibling"
}return!0
}if(s=[f?q.firstChild:q.lastChild],f&&g){
U=q;
t=U[fa]||(U[fa]={

});
r=t[U.uniqueID]||(t[U.uniqueID]={

});
l=r[b]||[];
p=(K=l[0]===Da&&l[1])&&l[2];
for(U=K&&q.childNodes[K];
U=++K&&U&&U[d]||(p=K=0)||s.pop();
)if(1===U.nodeType&&++p&&U===
c){
r[b]=[Da,K,p];
break
}
}else if(g&&(U=c,t=U[fa]||(U[fa]={

}),r=t[U.uniqueID]||(t[U.uniqueID]={

}),l=r[b]||[],K=l[0]===Da&&l[1],p=K),!1===p)for(;
(U=++K&&U&&U[d]||(p=K=0)||s.pop())&&(!(u?U.nodeName.toLowerCase()===y:1===U.nodeType)||!++p||!(g&&(t=U[fa]||(U[fa]={

}),r=t[U.uniqueID]||(t[U.uniqueID]={

}),r[b]=[Da,p]),U===c));
);
return p-=e,p===j||0===p%j&&0<=p/j
}
}
},PSEUDO:function(b,c){
var d,j=W.pseudos[b]||W.setFilters[b.toLowerCase()]||aa.error("unsupported pseudo: "+b);
return j[fa]?j(c):1<j.length?(d=[b,
b,"",c],W.setFilters.hasOwnProperty(b.toLowerCase())?ma(function(b,d){
for(var e,n=j(b,c),f=n.length;
f--;
)e=Xa(b,n[f]),b[e]=!(d[e]=n[f])
}):function(b){
return j(b,0,d)
}):j
}
},pseudos:{
not:ma(function(b){
var c=[],d=[],j=Za(b.replace(Hb,"$1"));
return j[fa]?ma(function(b,c,d,e){
var n;
d=j(b,null,e,[]);
for(e=b.length;
e--;
)(n=d[e])&&(b[e]=!(c[e]=n))
}):function(b,e,n){
return c[0]=b,j(c,null,n,d),c[0]=null,!d.pop()
}
}),has:ma(function(b){
return function(c){
return 0<aa(b,c).length
}
}),contains:ma(function(b){
return b=
b.replace(Ga,Ha),function(c){
return-1<(c.textContent||c.innerText||Qa(c)).indexOf(b)
}
}),lang:ma(function(b){
return $c.test(b||"")||aa.error("unsupported lang: "+b),b=b.replace(Ga,Ha).toLowerCase(),function(c){
var d;
do if(d=ja?c.lang:c.getAttribute("xml:lang")||c.getAttribute("lang"))return d=d.toLowerCase(),d===b||0===d.indexOf(b+"-");
while((c=c.parentNode)&&1===c.nodeType);
return!1
}
}),target:function(b){
var c=eb.location&&eb.location.hash;
return c&&c.slice(1)===b.id
},root:function(b){
return b===
ka
},focus:function(b){
return b===Y.activeElement&&(!Y.hasFocus||Y.hasFocus())&&!(!b.type&&!b.href&&!~b.tabIndex)
},enabled:ub(!1),disabled:ub(!0),checked:function(b){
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
return!W.pseudos.empty(b)
},header:function(b){
return bd.test(b.nodeName)
},
input:function(b){
return ad.test(b.nodeName)
},button:function(b){
var c=b.nodeName.toLowerCase();
return"input"===c&&"button"===b.type||"button"===c
},text:function(b){
var c;
return"input"===b.nodeName.toLowerCase()&&"text"===b.type&&(null==(c=b.getAttribute("type"))||"text"===c.toLowerCase())
},first:Ca(function(){
return[0]
}),last:Ca(function(b,c){
return[c-1]
}),eq:Ca(function(b,c,d){
return[0>d?d+c:d]
}),even:Ca(function(b,c){
for(var d=0;
d<c;
d+=2)b.push(d);
return b
}),odd:Ca(function(b,c){
for(var d=1;
d<
c;
d+=2)b.push(d);
return b
}),lt:Ca(function(b,c,d){
for(c=0>d?d+c:d;
0<=--c;
)b.push(c);
return b
}),gt:Ca(function(b,c,d){
for(d=0>d?d+c:d;
++d<c;
)b.push(d);
return b
})
}
};
W.pseudos.nth=W.pseudos.eq;
for(Ea in{
radio:!0,checkbox:!0,file:!0,password:!0,image:!0
})W.pseudos[Ea]=tb(Ea);
for(Ea in{
submit:!0,reset:!0
})W.pseudos[Ea]=Ib(Ea);
vb.prototype=W.filters=W.pseudos;
W.setFilters=new vb;
Na=aa.tokenize=function(b,c){
var d,j,e,n,f,u,g;
if(f=gc[b+" "])return c?0:f.slice(0);
f=b;
u=[];
for(g=W.preFilter;
f;
){
d&&!(j=Wc.exec(f))||
(j&&(f=f.slice(j[0].length)||f),u.push(e=[]));
d=!1;
(j=Xc.exec(f))&&(d=j.shift(),e.push({
value:d,type:j[0].replace(Hb," ")
}),f=f.slice(d.length));
for(n in W.filter)!(j=Jb[n].exec(f))||g[n]&&!(j=g[n](j))||(d=j.shift(),e.push({
value:d,type:n,matches:j
}),f=f.slice(d.length));
if(!d)break
}return c?f.length:f?aa.error(b):gc(b,u).slice(0)
};
za=(Za=aa.compile=function(b,c){
var d,j=[],e=[],n=Gb[b+" "];
if(!n){
c||(c=Na(b));
for(d=c.length;
d--;
)n=Ya(c[d]),n[fa]?j.push(n):e.push(n);
d=Gb;
var f=0<j.length,u=0<e.length,
n=function(b,c,d,n,ia){
var g,l,r,t=0,K="0",U=b&&[],s=[],q=Pa,y=b||u&&W.find.TAG("*",ia),p=Da+=null==q?1:Math.random()||0.1,F=y.length;
for(ia&&(Pa=c===Y||c||ia);
K!==F&&null!=(g=y[K]);
K++){
if(u&&g){
l=0;
for(c||g.ownerDocument===Y||(va(g),d=!ja);
r=e[l++];
)if(r(g,c||Y,d)){
n.push(g);
break
}ia&&(Da=p)
}f&&((g=!r&&g)&&t--,b&&U.push(g))
}if(t+=K,f&&K!==t){
for(l=0;
r=j[l++];
)r(U,s,c,d);
if(b){
if(0<t)for(;
K--;
)U[K]||s[K]||(s[K]=Tc.call(n));
s=Oa(s)
}Ma.apply(n,s);
ia&&!b&&0<s.length&&1<t+j.length&&aa.uniqueSort(n)
}return ia&&
(Da=p,Pa=q),U
},n=f?ma(n):n,n=d(b,n);
n.selector=b
}return n
},gb=aa.select=function(b,c,d,j){
var e,n,f,u,g,l="function"==typeof b&&b,r=!j&&Na(b=l.selector||b);
if(d=d||[],1===r.length){
if(n=r[0]=r[0].slice(0),2<n.length&&"ID"===(f=n[0]).type&&9===c.nodeType&&ja&&W.relative[n[1].type]){
if(c=(W.find.ID(f.matches[0].replace(Ga,Ha),c)||[])[0],!c)return d;
l&&(c=c.parentNode);
b=b.slice(n.shift().value.length)
}for(e=Jb.needsContext.test(b)?0:n.length;
e--&&!(f=n[e],W.relative[u=f.type]);
)if((g=W.find[u])&&(j=
g(f.matches[0].replace(Ga,Ha),Sb.test(n[0].type)&&fb(c.parentNode)||c))){
if(n.splice(e,1),b=j.length&&Ta(n),!b)return Ma.apply(d,j),d;
break
}
}return(l||Za(b,r))(j,c,!ja,d,!c||Sb.test(b)&&fb(c.parentNode)||c),d
},ea.sortStable=fa.split("").sort(Tb).join("")===fa,ea.detectDuplicates=!!Fa,va(),ea.sortDetached=qa(function(b){
return 1&b.compareDocumentPosition(Y.createElement("fieldset"))
}),qa(function(b){
return b.innerHTML="<a href='#'></a>","#"===b.firstChild.getAttribute("href")
})||ib("type|href|height|width",
function(b,c,d){
if(!d)return b.getAttribute(c,"type"===c.toLowerCase()?1:2)
}),ea.attributes&&qa(function(b){
return b.innerHTML="<input/>",b.firstChild.setAttribute("value",""),""===b.firstChild.getAttribute("value")
})||ib("value",function(b,c,d){
if(!d&&"input"===b.nodeName.toLowerCase())return b.defaultValue
}),qa(function(b){
return null==b.getAttribute("disabled")
})||ib("checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped",function(b,
c,d){
var j;
if(!d)return!0===b[c]?c.toLowerCase():(j=b.getAttributeNode(c))&&j.specified?j.value:null
}),aa);
p.find=za;
p.expr=za.selectors;
p.expr[":"]=p.expr.pseudos;
p.uniqueSort=p.unique=za.uniqueSort;
p.text=za.getText;
p.isXMLDoc=za.isXML;
p.contains=za.contains;
p.escapeSelector=za.escape;
var kb=function(b,c,d){
for(var j=[],e=void 0!==d;
(b=b[c])&&9!==b.nodeType;
)if(1===b.nodeType){
if(e&&p(b).is(d))break;
j.push(b)
}return j
},jc=function(b,c){
for(var d=[];
b;
b=b.nextSibling)1===b.nodeType&&b!==c&&d.push(b);

return d
},kc=p.expr.match.needsContext,lc=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,Gc=/^.[^:#\[\.,]*$/;
p.filter=function(b,c,d){
var j=c[0];
return d&&(b=":not("+b+")"),1===c.length&&1===j.nodeType?p.find.matchesSelector(j,b)?[j]:[]:p.find.matches(b,p.grep(c,function(b){
return 1===b.nodeType
}))
};
p.fn.extend({
find:function(b){
var c,d,j=this.length,e=this;
if("string"!=typeof b)return this.pushStack(p(b).filter(function(){
for(c=0;
c<j;
c++)if(p.contains(e[c],this))return!0
}));
d=
this.pushStack([]);
for(c=0;
c<j;
c++)p.find(b,e[c],d);
return 1<j?p.uniqueSort(d):d
},filter:function(b){
return this.pushStack(g(this,b||[],!1))
},not:function(b){
return this.pushStack(g(this,b||[],!0))
},is:function(b){
return!!g(this,"string"==typeof b&&kc.test(b)?p(b):b||[],!1).length
}
});
var mc,cd=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(p.fn.init=function(b,c,d){
var j,e;
if(!b)return this;
if(d=d||mc,"string"==typeof b){
if(j="<"===b[0]&&">"===b[b.length-1]&&3<=b.length?[null,b,null]:cd.exec(b),!j||!j[1]&&
c)return!c||c.jquery?(c||d).find(b):this.constructor(c).find(b);
if(j[1]){
if(c=c instanceof p?c[0]:c,p.merge(this,p.parseHTML(j[1],c&&c.nodeType?c.ownerDocument||c:X,!0)),lc.test(j[1])&&p.isPlainObject(c))for(j in c)p.isFunction(this[j])?this[j](c[j]):this.attr(j,c[j]);
return this
}return e=X.getElementById(j[2]),e&&(this[0]=e,this.length=1),this
}return b.nodeType?(this[0]=b,this.length=1,this):p.isFunction(b)?void 0!==d.ready?d.ready(b):b(p):p.makeArray(b,this)
}).prototype=p.fn;
mc=p(X);
var dd=/^(?:parents|prev(?:Until|All))/,
ed={
children:!0,contents:!0,next:!0,prev:!0
};
p.fn.extend({
has:function(b){
var c=p(b,this),d=c.length;
return this.filter(function(){
for(var b=0;
b<d;
b++)if(p.contains(this,c[b]))return!0
})
},closest:function(b,c){
var d,j=0,e=this.length,n=[],f="string"!=typeof b&&p(b);
if(!kc.test(b))for(;
j<e;
j++)for(d=this[j];
d&&d!==c;
d=d.parentNode)if(11>d.nodeType&&(f?-1<f.index(d):1===d.nodeType&&p.find.matchesSelector(d,b))){
n.push(d);
break
}return this.pushStack(1<n.length?p.uniqueSort(n):n)
},index:function(b){
return b?
"string"==typeof b?Ja.call(p(b),this[0]):Ja.call(this,b.jquery?b[0]:b):this[0]&&this[0].parentNode?this.first().prevAll().length:-1
},add:function(b,c){
return this.pushStack(p.uniqueSort(p.merge(this.get(),p(b,c))))
},addBack:function(b){
return this.add(null==b?this.prevObject:this.prevObject.filter(b))
}
});
p.each({
parent:function(b){
return(b=b.parentNode)&&11!==b.nodeType?b:null
},parents:function(b){
return kb(b,"parentNode")
},parentsUntil:function(b,c,d){
return kb(b,"parentNode",d)
},next:function(b){
return m(b,
"nextSibling")
},prev:function(b){
return m(b,"previousSibling")
},nextAll:function(b){
return kb(b,"nextSibling")
},prevAll:function(b){
return kb(b,"previousSibling")
},nextUntil:function(b,c,d){
return kb(b,"nextSibling",d)
},prevUntil:function(b,c,d){
return kb(b,"previousSibling",d)
},siblings:function(b){
return jc((b.parentNode||{

}).firstChild,b)
},children:function(b){
return jc(b.firstChild)
},contents:function(b){
return f(b,"iframe")?b.contentDocument:(f(b,"template")&&(b=b.content||b),p.merge([],b.childNodes))
}
},
function(b,c){
p.fn[b]=function(d,j){
var e=p.map(this,c,d);
return"Until"!==b.slice(-5)&&(j=d),j&&"string"==typeof j&&(e=p.filter(j,e)),1<this.length&&(ed[b]||p.uniqueSort(e),dd.test(b)&&e.reverse()),this.pushStack(e)
}
});
var sa=/[^\x20\t\r\n\f]+/g;
p.Callbacks=function(b){
var c;
if("string"==typeof b){
var d={

};
c=(p.each(b.match(sa)||[],function(b,c){
d[c]=!0
}),d)
}else c=p.extend({

},b);
b=c;
var j,e,n,f,u=[],g=[],l=-1,r=function(){
f=f||b.once;
for(n=j=!0;
g.length;
l=-1)for(e=g.shift();
++l<u.length;
)!1===u[l].apply(e[0],
e[1])&&b.stopOnFalse&&(l=u.length,e=!1);
b.memory||(e=!1);
j=!1;
f&&(u=e?[]:"")
},t={
add:function(){
return u&&(e&&!j&&(l=u.length-1,g.push(e)),function Mc(c){
p.each(c,function(c,d){
p.isFunction(d)?b.unique&&t.has(d)||u.push(d):d&&d.length&&"string"!==p.type(d)&&Mc(d)
})
}(arguments),e&&!j&&r()),this
},remove:function(){
return p.each(arguments,function(b,c){
for(var d;
-1<(d=p.inArray(c,u,d));
)u.splice(d,1),d<=l&&l--
}),this
},has:function(b){
return b?-1<p.inArray(b,u):0<u.length
},empty:function(){
return u&&
(u=[]),this
},disable:function(){
return f=g=[],u=e="",this
},disabled:function(){
return!u
},lock:function(){
return f=g=[],e||j||(u=e=""),this
},locked:function(){
return!!f
},fireWith:function(b,c){
return f||(c=c||[],c=[b,c.slice?c.slice():c],g.push(c),j||r()),this
},fire:function(){
return t.fireWith(this,arguments),this
},fired:function(){
return!!n
}
};
return t
};
p.extend({
Deferred:function(c){
var d=[["notify","progress",p.Callbacks("memory"),p.Callbacks("memory"),2],["resolve","done",p.Callbacks("once memory"),
p.Callbacks("once memory"),0,"resolved"],["reject","fail",p.Callbacks("once memory"),p.Callbacks("once memory"),1,"rejected"]],e="pending",n={
state:function(){
return e
},always:function(){
return f.done(arguments).fail(arguments),this
},"catch":function(b){
return n.then(null,b)
},pipe:function(){
var b=arguments;
return p.Deferred(function(c){
p.each(d,function(d,j){
var e=p.isFunction(b[j[4]])&&b[j[4]];
f[j[1]](function(){
var b=e&&e.apply(this,arguments);
b&&p.isFunction(b.promise)?b.promise().progress(c.notify).done(c.resolve).fail(c.reject):
c[j[0]+"With"](this,e?[b]:arguments)
})
});
b=null
}).promise()
},then:function(c,e,n){
function f(c,d,e,n){
return function(){
var g=this,r=arguments,t=function(){
var b,t;
if(!(c<u)){
if(b=e.apply(g,r),b===d.promise())throw new TypeError("Thenable self-resolution");
t=b&&("object"==typeof b||"function"==typeof b)&&b.then;
p.isFunction(t)?n?t.call(b,f(u,d,l,n),f(u,d,j,n)):(u++,t.call(b,f(u,d,l,n),f(u,d,j,n),f(u,d,l,d.notifyWith))):(e!==l&&(g=void 0,r=[b]),(n||d.resolveWith)(g,r))
}
},ia=n?t:function(){
try{
t()
}catch(b){
p.Deferred.exceptionHook&&
p.Deferred.exceptionHook(b,ia.stackTrace),c+1>=u&&(e!==j&&(g=void 0,r=[b]),d.rejectWith(g,r))
}
};
c?ia():(p.Deferred.getStackHook&&(ia.stackTrace=p.Deferred.getStackHook()),b.setTimeout(ia))
}
}var u=0;
return p.Deferred(function(b){
d[0][3].add(f(0,b,p.isFunction(n)?n:l,b.notifyWith));
d[1][3].add(f(0,b,p.isFunction(c)?c:l));
d[2][3].add(f(0,b,p.isFunction(e)?e:j))
}).promise()
},promise:function(b){
return null!=b?p.extend(b,n):n
}
},f={

};
return p.each(d,function(b,c){
var j=c[2],u=c[5];
n[c[1]]=j.add;
u&&j.add(function(){
e=
u
},d[3-b][2].disable,d[0][2].lock);
j.add(c[3].fire);
f[c[0]]=function(){
return f[c[0]+"With"](this===f?void 0:this,arguments),this
};
f[c[0]+"With"]=j.fireWith
}),n.promise(f),c&&c.call(f,f),f
},when:function(b){
var c=arguments.length,d=c,j=Array(d),e=ya.call(arguments),n=p.Deferred(),f=function(b){
return function(d){
j[b]=this;
e[b]=1<arguments.length?ya.call(arguments):d;
--c||n.resolveWith(j,e)
}
};
if(1>=c&&(s(b,n.done(f(d)).resolve,n.reject,!c),"pending"===n.state()||p.isFunction(e[d]&&e[d].then)))return n.then();

for(;
d--;
)s(e[d],f(d),n.reject);
return n.promise()
}
});
var fd=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
p.Deferred.exceptionHook=function(c,d){
b.console&&b.console.warn&&c&&fd.test(c.name)&&b.console.warn("jQuery.Deferred exception: "+c.message,c.stack,d)
};
p.readyException=function(c){
b.setTimeout(function(){
throw c;

})
};
var Ub=p.Deferred();
p.fn.ready=function(b){
return Ub.then(b)["catch"](function(b){
p.readyException(b)
}),this
};
p.extend({
isReady:!1,readyWait:1,ready:function(b){
(!0===
b?--p.readyWait:p.isReady)||(p.isReady=!0,!0!==b&&0<--p.readyWait||Ub.resolveWith(X,[p]))
}
});
p.ready.then=Ub.then;
"complete"===X.readyState||"loading"!==X.readyState&&!X.documentElement.doScroll?b.setTimeout(p.ready):(X.addEventListener("DOMContentLoaded",q),b.addEventListener("load",q));
var Ia=function(b,c,d,j,e,n,f){
var u=0,g=b.length,l=null==d;
if("object"===p.type(d))for(u in e=!0,d)Ia(b,c,u,d[u],!0,n,f);
else if(void 0!==j&&(e=!0,p.isFunction(j)||(f=!0),l&&(f?(c.call(b,j),c=null):(l=c,c=function(b,
c,d){
return l.call(p(b),d)
})),c))for(;
u<g;
u++)c(b[u],d,f?j:j.call(b[u],u,c(b[u],d)));
return e?b:l?c.call(b):g?c(b[0],d):n
},Kb=function(b){
return 1===b.nodeType||9===b.nodeType||!+b.nodeType
};
z.uid=1;
z.prototype={
cache:function(b){
var c=b[this.expando];
return c||(c={

},Kb(b)&&(b.nodeType?b[this.expando]=c:Object.defineProperty(b,this.expando,{
value:c,configurable:!0
}))),c
},set:function(b,c,d){
var j;
b=this.cache(b);
if("string"==typeof c)b[p.camelCase(c)]=d;
else for(j in c)b[p.camelCase(j)]=c[j];
return b
},
get:function(b,c){
return void 0===c?this.cache(b):b[this.expando]&&b[this.expando][p.camelCase(c)]
},access:function(b,c,d){
return void 0===c||c&&"string"==typeof c&&void 0===d?this.get(b,c):(this.set(b,c,d),void 0!==d?d:c)
},remove:function(b,c){
var d,j=b[this.expando];
if(void 0!==j){
if(void 0!==c){
Array.isArray(c)?c=c.map(p.camelCase):(c=p.camelCase(c),c=c in j?[c]:c.match(sa)||[]);
for(d=c.length;
d--;
)delete j[c[d]]
}(void 0===c||p.isEmptyObject(j))&&(b.nodeType?b[this.expando]=void 0:delete b[this.expando])
}
},
hasData:function(b){
b=b[this.expando];
return void 0!==b&&!p.isEmptyObject(b)
}
};
var S=new z,na=new z,Ic=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,Hc=/[A-Z]/g;
p.extend({
hasData:function(b){
return na.hasData(b)||S.hasData(b)
},data:function(b,c,d){
return na.access(b,c,d)
},removeData:function(b,c){
na.remove(b,c)
},_data:function(b,c,d){
return S.access(b,c,d)
},_removeData:function(b,c){
S.remove(b,c)
}
});
p.fn.extend({
data:function(b,c){
var d,j,e,n=this[0],f=n&&n.attributes;
if(void 0===b){
if(this.length&&(e=na.get(n),
1===n.nodeType&&!S.get(n,"hasDataAttrs"))){
for(d=f.length;
d--;
)f[d]&&(j=f[d].name,0===j.indexOf("data-")&&(j=p.camelCase(j.slice(5)),B(n,j,e[j])));
S.set(n,"hasDataAttrs",!0)
}return e
}return"object"==typeof b?this.each(function(){
na.set(this,b)
}):Ia(this,function(c){
var d;
if(n&&void 0===c){
if((d=na.get(n,b),void 0!==d)||(d=B(n,b),void 0!==d))return d
}else this.each(function(){
na.set(this,b,c)
})
},null,c,1<arguments.length,null,!0)
},removeData:function(b){
return this.each(function(){
na.remove(this,b)
})
}
});

p.extend({
queue:function(b,c,d){
var j;
if(b)return c=(c||"fx")+"queue",j=S.get(b,c),d&&(!j||Array.isArray(d)?j=S.access(b,c,p.makeArray(d)):j.push(d)),j||[]
},dequeue:function(b,c){
c=c||"fx";
var d=p.queue(b,c),j=d.length,e=d.shift(),n=p._queueHooks(b,c),f=function(){
p.dequeue(b,c)
};
"inprogress"===e&&(e=d.shift(),j--);
e&&("fx"===c&&d.unshift("inprogress"),delete n.stop,e.call(b,f,n));
!j&&n&&n.empty.fire()
},_queueHooks:function(b,c){
var d=c+"queueHooks";
return S.get(b,d)||S.access(b,d,{
empty:p.Callbacks("once memory").add(function(){
S.remove(b,
[c+"queue",d])
})
})
}
});
p.fn.extend({
queue:function(b,c){
var d=2;
return"string"!=typeof b&&(c=b,b="fx",d--),arguments.length<d?p.queue(this[0],b):void 0===c?this:this.each(function(){
var d=p.queue(this,b,c);
p._queueHooks(this,b);
"fx"===b&&"inprogress"!==d[0]&&p.dequeue(this,b)
})
},dequeue:function(b){
return this.each(function(){
p.dequeue(this,b)
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,c){
var d,j=1,e=p.Deferred(),n=this,f=this.length,u=function(){
--j||e.resolveWith(n,
[n])
};
"string"!=typeof b&&(c=b,b=void 0);
for(b=b||"fx";
f--;
)(d=S.get(n[f],b+"queueHooks"))&&d.empty&&(j++,d.empty.add(u));
return u(),e.promise(c)
}
});
var nc=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/.source,mb=RegExp("^(?:([+-])=|)("+nc+")([a-z%]*)$","i"),Sa=["Top","Right","Bottom","Left"],Ab=function(b,c){
return b=c||b,"none"===b.style.display||""===b.style.display&&p.contains(b.ownerDocument,b)&&"none"===p.css(b,"display")
},oc=function(b,c,d,j){
var e,n={

};
for(e in c)n[e]=b.style[e],b.style[e]=c[e];
d=
d.apply(b,j||[]);
for(e in c)b.style[e]=n[e];
return d
},Yb={

};
p.fn.extend({
show:function(){
return E(this,!0)
},hide:function(){
return E(this)
},toggle:function(b){
return"boolean"==typeof b?b?this.show():this.hide():this.each(function(){
Ab(this)?p(this).show():p(this).hide()
})
}
});
var pc=/^(?:checkbox|radio)$/i,Zb=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,$b=/^$|\/(?:java|ecma)script/i,ra={
option:[1,"<select multiple='multiple'>","</select>"],thead:[1,"<table>","</table>"],col:[2,"<table><colgroup>","</colgroup></table>"],
tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],_default:[0,"",""]
};
ra.optgroup=ra.option;
ra.tbody=ra.tfoot=ra.colgroup=ra.caption=ra.thead;
ra.th=ra.td;
var Jc=/<|&#?\w+;
/,Lb=X.createDocumentFragment().appendChild(X.createElement("div")),Mb=X.createElement("input");
Mb.setAttribute("type","radio");
Mb.setAttribute("checked","checked");
Mb.setAttribute("name","t");
Lb.appendChild(Mb);
ca.checkClone=Lb.cloneNode(!0).cloneNode(!0).lastChild.checked;
Lb.innerHTML=
"<textarea>x</textarea>";
ca.noCloneChecked=!!Lb.cloneNode(!0).lastChild.defaultValue;
!0;
var Nb=X.documentElement,gd=/^key/,hd=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,qc=/^([^.]*)(?:\.(.+)|)/;
p.event={
global:{

},add:function(b,c,d,j,e){
var n,f,u,g,l,r,t,K,s,q;
if(l=S.get(b)){
d.handler&&(n=d,d=n.handler,e=n.selector);
e&&p.find.matchesSelector(Nb,e);
d.guid||(d.guid=p.guid++);
(g=l.events)||(g=l.events={

});
(f=l.handle)||(f=l.handle=function(c){
return"undefined"!=typeof p&&p.event.triggered!==c.type?
p.event.dispatch.apply(b,arguments):void 0
});
c=(c||"").match(sa)||[""];
for(l=c.length;
l--;
)u=qc.exec(c[l])||[],s=q=u[1],u=(u[2]||"").split(".").sort(),s&&(t=p.event.special[s]||{

},s=(e?t.delegateType:t.bindType)||s,t=p.event.special[s]||{

},r=p.extend({
type:s,origType:q,data:j,handler:d,guid:d.guid,selector:e,needsContext:e&&p.expr.match.needsContext.test(e),namespace:u.join(".")
},n),(K=g[s])||(K=g[s]=[],K.delegateCount=0,t.setup&&!1!==t.setup.call(b,j,u,f)||b.addEventListener&&b.addEventListener(s,
f)),t.add&&(t.add.call(b,r),r.handler.guid||(r.handler.guid=d.guid)),e?K.splice(K.delegateCount++,0,r):K.push(r),p.event.global[s]=!0)
}
},remove:function(b,c,d,j,e){
var n,f,u,g,l,r,t,K,s,q,y,F=S.hasData(b)&&S.get(b);
if(F&&(g=F.events)){
c=(c||"").match(sa)||[""];
for(l=c.length;
l--;
)if(u=qc.exec(c[l])||[],s=y=u[1],q=(u[2]||"").split(".").sort(),s){
t=p.event.special[s]||{

};
s=(j?t.delegateType:t.bindType)||s;
K=g[s]||[];
u=u[2]&&RegExp("(^|\\.)"+q.join("\\.(?:.*\\.|)")+"(\\.|$)");
for(f=n=K.length;
n--;
)r=
K[n],!e&&y!==r.origType||d&&d.guid!==r.guid||u&&!u.test(r.namespace)||j&&j!==r.selector&&("**"!==j||!r.selector)||(K.splice(n,1),r.selector&&K.delegateCount--,t.remove&&t.remove.call(b,r));
f&&!K.length&&(t.teardown&&!1!==t.teardown.call(b,q,F.handle)||p.removeEvent(b,s,F.handle),delete g[s])
}else for(s in g)p.event.remove(b,s+c[l],d,j,!0);
p.isEmptyObject(g)&&S.remove(b,"handle events")
}
},dispatch:function(b){
var c=p.event.fix(b),d,j,e,n,f,u,g=Array(arguments.length);
j=(S.get(this,"events")||{

})[c.type]||
[];
var l=p.event.special[c.type]||{

};
g[0]=c;
for(d=1;
d<arguments.length;
d++)g[d]=arguments[d];
if(c.delegateTarget=this,!l.preDispatch||!1!==l.preDispatch.call(this,c)){
u=p.event.handlers.call(this,c,j);
for(d=0;
(n=u[d++])&&!c.isPropagationStopped();
){
c.currentTarget=n.elem;
for(j=0;
(f=n.handlers[j++])&&!c.isImmediatePropagationStopped();
)c.rnamespace&&!c.rnamespace.test(f.namespace)||(c.handleObj=f,c.data=f.data,e=((p.event.special[f.origType]||{

}).handle||f.handler).apply(n.elem,g),void 0!==e&&!1===
(c.result=e)&&(c.preventDefault(),c.stopPropagation()))
}return l.postDispatch&&l.postDispatch.call(this,c),c.result
}
},handlers:function(b,c){
var d,j,e,n,f,u=[],g=c.delegateCount,l=b.target;
if(g&&l.nodeType&&!("click"===b.type&&1<=b.button))for(;
l!==this;
l=l.parentNode||this)if(1===l.nodeType&&("click"!==b.type||!0!==l.disabled)){
n=[];
f={

};
for(d=0;
d<g;
d++)j=c[d],e=j.selector+" ",void 0===f[e]&&(f[e]=j.needsContext?-1<p(e,this).index(l):p.find(e,this,null,[l]).length),f[e]&&n.push(j);
n.length&&u.push({
elem:l,
handlers:n
})
}return l=this,g<c.length&&u.push({
elem:l,handlers:c.slice(g)
}),u
},addProp:function(b,c){
Object.defineProperty(p.Event.prototype,b,{
enumerable:!0,configurable:!0,get:p.isFunction(c)?function(){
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
return b[p.expando]?b:new p.Event(b)
},special:{
load:{
noBubble:!0
},
focus:{
trigger:function(){
if(this!==P()&&this.focus)return this.focus(),!1
},delegateType:"focusin"
},blur:{
trigger:function(){
if(this===P()&&this.blur)return this.blur(),!1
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
p.removeEvent=function(b,c,d){
b.removeEventListener&&
b.removeEventListener(c,d)
};
p.Event=function(b,c){
return this instanceof p.Event?(b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||void 0===b.defaultPrevented&&!1===b.returnValue?H:O,this.target=b.target&&3===b.target.nodeType?b.target.parentNode:b.target,this.currentTarget=b.currentTarget,this.relatedTarget=b.relatedTarget):this.type=b,c&&p.extend(this,c),this.timeStamp=b&&b.timeStamp||p.now(),void(this[p.expando]=!0)):new p.Event(b,c)
};
p.Event.prototype=
{
constructor:p.Event,isDefaultPrevented:O,isPropagationStopped:O,isImmediatePropagationStopped:O,isSimulated:!1,preventDefault:function(){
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
p.each({
altKey:!0,bubbles:!0,cancelable:!0,changedTouches:!0,ctrlKey:!0,detail:!0,eventPhase:!0,metaKey:!0,pageX:!0,pageY:!0,shiftKey:!0,view:!0,"char":!0,charCode:!0,key:!0,keyCode:!0,button:!0,buttons:!0,clientX:!0,clientY:!0,offsetX:!0,offsetY:!0,pointerId:!0,pointerType:!0,screenX:!0,screenY:!0,targetTouches:!0,toElement:!0,touches:!0,which:function(b){
var c=b.button;
return null==b.which&&gd.test(b.type)?null!=b.charCode?b.charCode:b.keyCode:!b.which&&void 0!==c&&hd.test(b.type)?
1&c?1:2&c?3:4&c?2:0:b.which
}
},p.event.addProp);
p.each({
mouseenter:"mouseover",mouseleave:"mouseout",pointerenter:"pointerover",pointerleave:"pointerout"
},function(b,c){
p.event.special[b]={
delegateType:c,bindType:c,handle:function(b){
var d,j=b.relatedTarget,e=b.handleObj;
return j&&(j===this||p.contains(this,j))||(b.type=e.origType,d=e.handler.apply(this,arguments),b.type=c),d
}
}
});
p.fn.extend({
on:function(b,c,d,j){
return R(this,b,c,d,j)
},one:function(b,c,d,j){
return R(this,b,c,d,j,1)
},off:function(b,
c,d){
var j,e;
if(b&&b.preventDefault&&b.handleObj)return j=b.handleObj,p(b.delegateTarget).off(j.namespace?j.origType+"."+j.namespace:j.origType,j.selector,j.handler),this;
if("object"==typeof b){
for(e in b)this.off(e,c,b[e]);
return this
}return!1!==c&&"function"!=typeof c||(d=c,c=void 0),!1===d&&(d=O),this.each(function(){
p.event.remove(this,b,d,c)
})
}
});
var id=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,jd=/<script|<style|<link/i,Lc=/checked\s*(?:[^=]|=\s*.checked.)/i,
Kc=/^true\/(.*)/,Nc=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
p.extend({
htmlPrefilter:function(b){
return b.replace(id,"<$1></$2>")
},clone:function(b,c,d){
var j,e,n,f,u=b.cloneNode(!0),g=p.contains(b.ownerDocument,b);
if(!ca.noCloneChecked&&!(1!==b.nodeType&&11!==b.nodeType||p.isXMLDoc(b))){
f=D(u);
n=D(b);
j=0;
for(e=n.length;
j<e;
j++){
var l=n[j],r=f[j],t=r.nodeName.toLowerCase();
"input"===t&&pc.test(l.type)?r.checked=l.checked:"input"!==t&&"textarea"!==t||(r.defaultValue=l.defaultValue)
}
}if(c)if(d){
n=
n||D(b);
f=f||D(u);
j=0;
for(e=n.length;
j<e;
j++)Q(n[j],f[j])
}else Q(b,u);
return f=D(u,"script"),0<f.length&&x(f,!g&&D(b,"script")),u
},cleanData:function(b){
for(var c,d,j,e=p.event.special,n=0;
void 0!==(d=b[n]);
n++)if(Kb(d)){
if(c=d[S.expando]){
if(c.events)for(j in c.events)e[j]?p.event.remove(d,j):p.removeEvent(d,j,c.handle);
d[S.expando]=void 0
}d[na.expando]&&(d[na.expando]=void 0)
}
}
});
p.fn.extend({
detach:function(b){
return T(this,b,!0)
},remove:function(b){
return T(this,b)
},text:function(b){
return Ia(this,
function(b){
return void 0===b?p.text(this):this.empty().each(function(){
1!==this.nodeType&&11!==this.nodeType&&9!==this.nodeType||(this.textContent=b)
})
},null,b,arguments.length)
},append:function(){
return Z(this,arguments,function(b){
(1===this.nodeType||11===this.nodeType||9===this.nodeType)&&C(this,b).appendChild(b)
})
},prepend:function(){
return Z(this,arguments,function(b){
if(1===this.nodeType||11===this.nodeType||9===this.nodeType){
var c=C(this,b);
c.insertBefore(b,c.firstChild)
}
})
},before:function(){
return Z(this,
arguments,function(b){
this.parentNode&&this.parentNode.insertBefore(b,this)
})
},after:function(){
return Z(this,arguments,function(b){
this.parentNode&&this.parentNode.insertBefore(b,this.nextSibling)
})
},empty:function(){
for(var b,c=0;
null!=(b=this[c]);
c++)1===b.nodeType&&(p.cleanData(D(b,!1)),b.textContent="");
return this
},clone:function(b,c){
return b=null!=b&&b,c=null==c?b:c,this.map(function(){
return p.clone(this,b,c)
})
},html:function(b){
return Ia(this,function(b){
var c=this[0]||{

},d=0,j=this.length;

if(void 0===b&&1===c.nodeType)return c.innerHTML;
if("string"==typeof b&&!jd.test(b)&&!ra[(Zb.exec(b)||["",""])[1].toLowerCase()]){
b=p.htmlPrefilter(b);
try{
for(;
d<j;
d++)c=this[d]||{

},1===c.nodeType&&(p.cleanData(D(c,!1)),c.innerHTML=b);
c=0
}catch(e){

}
}c&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(){
var b=[];
return Z(this,arguments,function(c){
var d=this.parentNode;
0>p.inArray(this,b)&&(p.cleanData(D(this)),d&&d.replaceChild(c,this))
},b)
}
});
p.each({
appendTo:"append",prependTo:"prepend",
insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
p.fn[b]=function(b){
for(var d=[],j=p(b),e=j.length-1,n=0;
n<=e;
n++)b=n===e?this:this.clone(!0),p(j[n])[c](b),cb.apply(d,b.get());
return this.pushStack(d)
}
});
var ac=/^margin/,Qb=RegExp("^("+nc+")(?!px)[a-z%]+$","i"),Bb=function(c){
var d=c.ownerDocument.defaultView;
return d&&d.opener||(d=b),d.getComputedStyle(c)
},Pb=function(){
if(Ba){
Ba.style.cssText="box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%";

Ba.innerHTML="";
Nb.appendChild(Ob);
var c=b.getComputedStyle(Ba);
rc="1%"!==c.top;
sc="2px"===c.marginLeft;
tc="4px"===c.width;
Ba.style.marginRight="50%";
uc="4px"===c.marginRight;
Nb.removeChild(Ob);
Ba=null
}
},rc,tc,uc,sc,Ob=X.createElement("div"),Ba=X.createElement("div");
Ba.style&&(Ba.style.backgroundClip="content-box",Ba.cloneNode(!0).style.backgroundClip="",ca.clearCloneStyle="content-box"===Ba.style.backgroundClip,Ob.style.cssText="border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute",
Ob.appendChild(Ba),p.extend(ca,{
pixelPosition:function(){
return Pb(),rc
},boxSizingReliable:function(){
return Pb(),tc
},pixelMarginRight:function(){
return Pb(),uc
},reliableMarginLeft:function(){
return Pb(),sc
}
}));
!0;
var kd=/^(none|table(?!-c[ea]).+)/,vc=/^--/,ld={
position:"absolute",visibility:"hidden",display:"block"
},wc={
letterSpacing:"0",fontWeight:"400"
},cc=["Webkit","Moz","ms"],bc=X.createElement("div").style;
p.extend({
cssHooks:{
opacity:{
get:function(b,c){
if(c){
var d=r(b,"opacity");
return""===
d?"1":d
}
}
}
},cssNumber:{
animationIterationCount:!0,columnCount:!0,fillOpacity:!0,flexGrow:!0,flexShrink:!0,fontWeight:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,widows:!0,zIndex:!0,zoom:!0
},cssProps:{
"float":"cssFloat"
},style:function(b,c,d,j){
if(b&&3!==b.nodeType&&8!==b.nodeType&&b.style){
var e,n,f,u=p.camelCase(c),g=vc.test(c),l=b.style;
return g||(c=G(u)),f=p.cssHooks[c]||p.cssHooks[u],void 0===d?f&&"get"in f&&void 0!==(e=f.get(b,!1,j))?e:l[c]:(n=typeof d,"string"===n&&(e=mb.exec(d))&&e[1]&&
(d=A(b,c,e),n="number"),null!=d&&d===d&&("number"===n&&(d+=e&&e[3]||(p.cssNumber[u]?"":"px")),ca.clearCloneStyle||""!==d||0!==c.indexOf("background")||(l[c]="inherit"),f&&"set"in f&&void 0===(d=f.set(b,d,j))||(g?l.setProperty(c,d):l[c]=d)),void 0)
}
},css:function(b,c,d,j){
var e,n,f,u=p.camelCase(c);
return vc.test(c)||(c=G(u)),f=p.cssHooks[c]||p.cssHooks[u],f&&"get"in f&&(e=f.get(b,!0,d)),void 0===e&&(e=r(b,c,j)),"normal"===e&&c in wc&&(e=wc[c]),""===d||d?(n=parseFloat(e),!0===d||isFinite(n)?n||0:e):
e
}
});
p.each(["height","width"],function(b,c){
p.cssHooks[c]={
get:function(b,d,j){
if(d)return!kd.test(p.css(b,"display"))||b.getClientRects().length&&b.getBoundingClientRect().width?V(b,c,j):oc(b,ld,function(){
return V(b,c,j)
})
},set:function(b,d,j){
var e,n=j&&Bb(b);
j=j&&N(b,c,j,"border-box"===p.css(b,"boxSizing",!1,n),n);
return j&&(e=mb.exec(d))&&"px"!==(e[3]||"px")&&(b.style[c]=d,d=p.css(b,c)),F(b,d,j)
}
}
});
p.cssHooks.marginLeft=y(ca.reliableMarginLeft,function(b,c){
if(c)return(parseFloat(r(b,"marginLeft"))||
b.getBoundingClientRect().left-oc(b,{
marginLeft:0
},function(){
return b.getBoundingClientRect().left
}))+"px"
});
p.each({
margin:"",padding:"",border:"Width"
},function(b,c){
p.cssHooks[b+c]={
expand:function(d){
var j=0,e={

};
for(d="string"==typeof d?d.split(" "):[d];
4>j;
j++)e[b+Sa[j]+c]=d[j]||d[j-2]||d[0];
return e
}
};
ac.test(b)||(p.cssHooks[b+c].set=F)
});
p.fn.extend({
css:function(b,c){
return Ia(this,function(b,c,d){
var j,e={

},n=0;
if(Array.isArray(c)){
d=Bb(b);
for(j=c.length;
n<j;
n++)e[c[n]]=p.css(b,c[n],!1,
d);
return e
}return void 0!==d?p.style(b,c,d):p.css(b,c)
},b,c,1<arguments.length)
}
});
p.Tween=I;
I.prototype={
constructor:I,init:function(b,c,d,j,e,n){
this.elem=b;
this.prop=d;
this.easing=e||p.easing._default;
this.options=c;
this.start=this.now=this.cur();
this.end=j;
this.unit=n||(p.cssNumber[d]?"":"px")
},cur:function(){
var b=I.propHooks[this.prop];
return b&&b.get?b.get(this):I.propHooks._default.get(this)
},run:function(b){
var c,d=I.propHooks[this.prop];
return this.options.duration?this.pos=c=p.easing[this.easing](b,
this.options.duration*b,0,1,this.options.duration):this.pos=c=b,this.now=(this.end-this.start)*c+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),d&&d.set?d.set(this):I.propHooks._default.set(this),this
}
};
I.prototype.init.prototype=I.prototype;
I.propHooks={
_default:{
get:function(b){
var c;
return 1!==b.elem.nodeType||null!=b.elem[b.prop]&&null==b.elem.style[b.prop]?b.elem[b.prop]:(c=p.css(b.elem,b.prop,""),c&&"auto"!==c?c:0)
},set:function(b){
p.fx.step[b.prop]?p.fx.step[b.prop](b):
1!==b.elem.nodeType||null==b.elem.style[p.cssProps[b.prop]]&&!p.cssHooks[b.prop]?b.elem[b.prop]=b.now:p.style(b.elem,b.prop,b.now+b.unit)
}
}
};
I.propHooks.scrollTop=I.propHooks.scrollLeft={
set:function(b){
b.elem.nodeType&&b.elem.parentNode&&(b.elem[b.prop]=b.now)
}
};
p.easing={
linear:function(b){
return b
},swing:function(b){
return 0.5-Math.cos(b*Math.PI)/2
},_default:"swing"
};
p.fx=I.prototype.init;
p.fx.step={

};
var bb,Cb,md=/^(?:toggle|show|hide)$/,nd=/queueHooks$/;
p.Animation=p.extend(K,{
tweeners:{
"*":[function(b,
c){
var d=this.createTween(b,c);
return A(d.elem,b,mb.exec(c),d),d
}]
},tweener:function(b,c){
p.isFunction(b)?(c=b,b=["*"]):b=b.match(sa);
for(var d,j=0,e=b.length;
j<e;
j++)d=b[j],K.tweeners[d]=K.tweeners[d]||[],K.tweeners[d].unshift(c)
},prefilters:[function(b,c,d){
var j,e,n,f,g,l,r,t,K="width"in c||"height"in c,s=this,q={

},y=b.style,F=b.nodeType&&Ab(b),L=S.get(b,"fxshow");
d.queue||(f=p._queueHooks(b,"fx"),null==f.unqueued&&(f.unqueued=0,g=f.empty.fire,f.empty.fire=function(){
f.unqueued||g()
}),f.unqueued++,
s.always(function(){
s.always(function(){
f.unqueued--;
p.queue(b,"fx").length||f.empty.fire()
})
}));
for(j in c)if(e=c[j],md.test(e)){
if(delete c[j],n=n||"toggle"===e,e===(F?"hide":"show")){
if("show"!==e||!L||void 0===L[j])continue;
F=!0
}q[j]=L&&L[j]||p.style(b,j)
}if(l=!p.isEmptyObject(c),l||!p.isEmptyObject(q))for(j in K&&1===b.nodeType&&(d.overflow=[y.overflow,y.overflowX,y.overflowY],r=L&&L.display,null==r&&(r=S.get(b,"display")),t=p.css(b,"display"),"none"===t&&(r?t=r:(E([b],!0),r=b.style.display||
r,t=p.css(b,"display"),E([b]))),("inline"===t||"inline-block"===t&&null!=r)&&"none"===p.css(b,"float")&&(l||(s.done(function(){
y.display=r
}),null==r&&(t=y.display,r="none"===t?"":t)),y.display="inline-block")),d.overflow&&(y.overflow="hidden",s.always(function(){
y.overflow=d.overflow[0];
y.overflowX=d.overflow[1];
y.overflowY=d.overflow[2]
})),l=!1,q)l||(L?"hidden"in L&&(F=L.hidden):L=S.access(b,"fxshow",{
display:r
}),n&&(L.hidden=!F),F&&E([b],!0),s.done(function(){
F||E([b]);
S.remove(b,"fxshow");
for(j in q)p.style(b,
j,q[j])
})),l=u(F?L[j]:0,j,s),j in L||(L[j]=l.start,F&&(l.end=l.start,l.start=0))
}],prefilter:function(b,c){
c?K.prefilters.unshift(b):K.prefilters.push(b)
}
});
p.speed=function(b,c,d){
var j=b&&"object"==typeof b?p.extend({

},b):{
complete:d||!d&&c||p.isFunction(b)&&b,duration:b,easing:d&&c||c&&!p.isFunction(c)&&c
};
return p.fx.off?j.duration=0:"number"!=typeof j.duration&&(j.duration in p.fx.speeds?j.duration=p.fx.speeds[j.duration]:j.duration=p.fx.speeds._default),null!=j.queue&&!0!==j.queue||(j.queue=
"fx"),j.old=j.complete,j.complete=function(){
p.isFunction(j.old)&&j.old.call(this);
j.queue&&p.dequeue(this,j.queue)
},j
};
p.fn.extend({
fadeTo:function(b,c,d,j){
return this.filter(Ab).css("opacity",0).show().end().animate({
opacity:c
},b,d,j)
},animate:function(b,c,d,j){
var e=p.isEmptyObject(b),n=p.speed(c,d,j);
c=function(){
var c=K(this,p.extend({

},b),n);
(e||S.get(this,"finish"))&&c.stop(!0)
};
return c.finish=c,e||!1===n.queue?this.each(c):this.queue(n.queue,c)
},stop:function(b,c,d){
var j=function(b){
var c=
b.stop;
delete b.stop;
c(d)
};
return"string"!=typeof b&&(d=c,c=b,b=void 0),c&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,e=null!=b&&b+"queueHooks",n=p.timers,f=S.get(this);
if(e)f[e]&&f[e].stop&&j(f[e]);
else for(e in f)f[e]&&f[e].stop&&nd.test(e)&&j(f[e]);
for(e=n.length;
e--;
)n[e].elem!==this||null!=b&&n[e].queue!==b||(n[e].anim.stop(d),c=!1,n.splice(e,1));
!c&&d||p.dequeue(this,b)
})
},finish:function(b){
return!1!==b&&(b=b||"fx"),this.each(function(){
var c,d=S.get(this),j=d[b+"queue"];

c=d[b+"queueHooks"];
var e=p.timers,n=j?j.length:0;
d.finish=!0;
p.queue(this,b,[]);
c&&c.stop&&c.stop.call(this,!0);
for(c=e.length;
c--;
)e[c].elem===this&&e[c].queue===b&&(e[c].anim.stop(!0),e.splice(c,1));
for(c=0;
c<n;
c++)j[c]&&j[c].finish&&j[c].finish.call(this);
delete d.finish
})
}
});
p.each(["toggle","show","hide"],function(b,c){
var d=p.fn[c];
p.fn[c]=function(b,j,e){
return null==b||"boolean"==typeof b?d.apply(this,arguments):this.animate(L(c,!0),b,j,e)
}
});
p.each({
slideDown:L("show"),slideUp:L("hide"),
slideToggle:L("toggle"),fadeIn:{
opacity:"show"
},fadeOut:{
opacity:"hide"
},fadeToggle:{
opacity:"toggle"
}
},function(b,c){
p.fn[b]=function(b,d,j){
return this.animate(c,b,d,j)
}
});
p.timers=[];
p.fx.tick=function(){
var b,c=0,d=p.timers;
for(bb=p.now();
c<d.length;
c++)b=d[c],b()||d[c]!==b||d.splice(c--,1);
d.length||p.fx.stop();
bb=void 0
};
p.fx.timer=function(b){
p.timers.push(b);
p.fx.start()
};
p.fx.interval=13;
p.fx.start=function(){
Cb||(Cb=!0,n())
};
p.fx.stop=function(){
Cb=null
};
p.fx.speeds={
slow:600,fast:200,_default:400
};

p.fn.delay=function(c,d){
return c=p.fx?p.fx.speeds[c]||c:c,d=d||"fx",this.queue(d,function(d,j){
var e=b.setTimeout(d,c);
j.stop=function(){
b.clearTimeout(e)
}
})
};
var lb=X.createElement("input"),od=X.createElement("select").appendChild(X.createElement("option"));
lb.type="checkbox";
ca.checkOn=""!==lb.value;
ca.optSelected=od.selected;
lb=X.createElement("input");
lb.value="t";
lb.type="radio";
ca.radioValue="t"===lb.value;
var xc,xb=p.expr.attrHandle;
p.fn.extend({
attr:function(b,c){
return Ia(this,p.attr,b,
c,1<arguments.length)
},removeAttr:function(b){
return this.each(function(){
p.removeAttr(this,b)
})
}
});
p.extend({
attr:function(b,c,d){
var j,e,n=b.nodeType;
if(3!==n&&8!==n&&2!==n)return"undefined"==typeof b.getAttribute?p.prop(b,c,d):(1===n&&p.isXMLDoc(b)||(e=p.attrHooks[c.toLowerCase()]||(p.expr.match.bool.test(c)?xc:void 0)),void 0!==d?null===d?void p.removeAttr(b,c):e&&"set"in e&&void 0!==(j=e.set(b,d,c))?j:(b.setAttribute(c,d+""),d):e&&"get"in e&&null!==(j=e.get(b,c))?j:(j=p.find.attr(b,c),null==
j?void 0:j))
},attrHooks:{
type:{
set:function(b,c){
if(!ca.radioValue&&"radio"===c&&f(b,"input")){
var d=b.value;
return b.setAttribute("type",c),d&&(b.value=d),c
}
}
}
},removeAttr:function(b,c){
var d,j=0,e=c&&c.match(sa);
if(e&&1===b.nodeType)for(;
d=e[j++];
)b.removeAttribute(d)
}
});
xc={
set:function(b,c,d){
return!1===c?p.removeAttr(b,d):b.setAttribute(d,d),d
}
};
p.each(p.expr.match.bool.source.match(/\w+/g),function(b,c){
var d=xb[c]||p.find.attr;
xb[c]=function(b,c,j){
var e,n,f=c.toLowerCase();
return j||(n=xb[f],
xb[f]=e,e=null!=d(b,c,j)?f:null,xb[f]=n),e
}
});
var pd=/^(?:input|select|textarea|button)$/i,qd=/^(?:a|area)$/i;
p.fn.extend({
prop:function(b,c){
return Ia(this,p.prop,b,c,1<arguments.length)
},removeProp:function(b){
return this.each(function(){
delete this[p.propFix[b]||b]
})
}
});
p.extend({
prop:function(b,c,d){
var j,e,n=b.nodeType;
if(3!==n&&8!==n&&2!==n)return 1===n&&p.isXMLDoc(b)||(c=p.propFix[c]||c,e=p.propHooks[c]),void 0!==d?e&&"set"in e&&void 0!==(j=e.set(b,d,c))?j:b[c]=d:e&&"get"in e&&null!==(j=e.get(b,
c))?j:b[c]
},propHooks:{
tabIndex:{
get:function(b){
var c=p.find.attr(b,"tabindex");
return c?parseInt(c,10):pd.test(b.nodeName)||qd.test(b.nodeName)&&b.href?0:-1
}
}
},propFix:{
"for":"htmlFor","class":"className"
}
});
ca.optSelected||(p.propHooks.selected={
get:function(b){
b=b.parentNode;
return b&&b.parentNode&&b.parentNode.selectedIndex,null
},set:function(b){
b=b.parentNode;
b&&(b.selectedIndex,b.parentNode&&b.parentNode.selectedIndex)
}
});
p.each("tabIndex readOnly maxLength cellSpacing cellPadding rowSpan colSpan useMap frameBorder contentEditable".split(" "),
function(){
p.propFix[this.toLowerCase()]=this
});
p.fn.extend({
addClass:function(b){
var c,d,j,e,n,f,u=0;
if(p.isFunction(b))return this.each(function(c){
p(this).addClass(b.call(this,c,da(this)))
});
if("string"==typeof b&&b)for(c=b.match(sa)||[];
d=this[u++];
)if(e=da(d),j=1===d.nodeType&&" "+oa(e)+" "){
for(f=0;
n=c[f++];
)0>j.indexOf(" "+n+" ")&&(j+=n+" ");
j=oa(j);
e!==j&&d.setAttribute("class",j)
}return this
},removeClass:function(b){
var c,d,j,e,n,f,u=0;
if(p.isFunction(b))return this.each(function(c){
p(this).removeClass(b.call(this,
c,da(this)))
});
if(!arguments.length)return this.attr("class","");
if("string"==typeof b&&b)for(c=b.match(sa)||[];
d=this[u++];
)if(e=da(d),j=1===d.nodeType&&" "+oa(e)+" "){
for(f=0;
n=c[f++];
)for(;
-1<j.indexOf(" "+n+" ");
)j=j.replace(" "+n+" "," ");
j=oa(j);
e!==j&&d.setAttribute("class",j)
}return this
},toggleClass:function(b,c){
var d=typeof b;
return"boolean"==typeof c&&"string"===d?c?this.addClass(b):this.removeClass(b):p.isFunction(b)?this.each(function(d){
p(this).toggleClass(b.call(this,d,da(this),c),
c)
}):this.each(function(){
var c,j,e,n;
if("string"===d){
j=0;
e=p(this);
for(n=b.match(sa)||[];
c=n[j++];
)e.hasClass(c)?e.removeClass(c):e.addClass(c)
}else void 0!==b&&"boolean"!==d||(c=da(this),c&&S.set(this,"__className__",c),this.setAttribute&&this.setAttribute("class",c||!1===b?"":S.get(this,"__className__")||""))
})
},hasClass:function(b){
var c,d=0;
for(b=" "+b+" ";
c=this[d++];
)if(1===c.nodeType&&-1<(" "+oa(da(c))+" ").indexOf(b))return!0;
return!1
}
});
var rd=/\r/g;
p.fn.extend({
val:function(b){
var c,d,
j,e=this[0];
if(arguments.length)return j=p.isFunction(b),this.each(function(d){
var e;
1===this.nodeType&&(e=j?b.call(this,d,p(this).val()):b,null==e?e="":"number"==typeof e?e+="":Array.isArray(e)&&(e=p.map(e,function(b){
return null==b?"":b+""
})),c=p.valHooks[this.type]||p.valHooks[this.nodeName.toLowerCase()],c&&"set"in c&&void 0!==c.set(this,e,"value")||(this.value=e))
});
if(e)return c=p.valHooks[e.type]||p.valHooks[e.nodeName.toLowerCase()],c&&"get"in c&&void 0!==(d=c.get(e,"value"))?d:(d=e.value,
"string"==typeof d?d.replace(rd,""):null==d?"":d)
}
});
p.extend({
valHooks:{
option:{
get:function(b){
var c=p.find.attr(b,"value");
return null!=c?c:oa(p.text(b))
}
},select:{
get:function(b){
var c,d,j=b.options,e=b.selectedIndex,n="select-one"===b.type,u=n?null:[],g=n?e+1:j.length;
for(d=0>e?g:n?e:0;
d<g;
d++)if(c=j[d],(c.selected||d===e)&&!c.disabled&&(!c.parentNode.disabled||!f(c.parentNode,"optgroup"))){
if(b=p(c).val(),n)return b;
u.push(b)
}return u
},set:function(b,c){
for(var d,j,e=b.options,n=p.makeArray(c),
f=e.length;
f--;
)j=e[f],(j.selected=-1<p.inArray(p.valHooks.option.get(j),n))&&(d=!0);
return d||(b.selectedIndex=-1),n
}
}
}
});
p.each(["radio","checkbox"],function(){
p.valHooks[this]={
set:function(b,c){
if(Array.isArray(c))return b.checked=-1<p.inArray(p(b).val(),c)
}
};
ca.checkOn||(p.valHooks[this].get=function(b){
return null===b.getAttribute("value")?"on":b.value
})
});
var yc=/^(?:focusinfocus|focusoutblur)$/;
p.extend(p.event,{
trigger:function(c,d,j,e){
var n,f,u,g,l,r,t,s=[j||X],K=La.call(c,"type")?c.type:
c;
n=La.call(c,"namespace")?c.namespace.split("."):[];
if(f=u=j=j||X,3!==j.nodeType&&8!==j.nodeType&&!yc.test(K+p.event.triggered)&&(-1<K.indexOf(".")&&(n=K.split("."),K=n.shift(),n.sort()),l=0>K.indexOf(":")&&"on"+K,c=c[p.expando]?c:new p.Event(K,"object"==typeof c&&c),c.isTrigger=e?2:3,c.namespace=n.join("."),c.rnamespace=c.namespace?RegExp("(^|\\.)"+n.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,c.result=void 0,c.target||(c.target=j),d=null==d?[c]:p.makeArray(d,[c]),t=p.event.special[K]||{

},e||!t.trigger||
!1!==t.trigger.apply(j,d))){
if(!e&&!t.noBubble&&!p.isWindow(j)){
g=t.delegateType||K;
for(yc.test(g+K)||(f=f.parentNode);
f;
f=f.parentNode)s.push(f),u=f;
u===(j.ownerDocument||X)&&s.push(u.defaultView||u.parentWindow||b)
}for(n=0;
(f=s[n++])&&!c.isPropagationStopped();
)c.type=1<n?g:t.bindType||K,(r=(S.get(f,"events")||{

})[c.type]&&S.get(f,"handle"))&&r.apply(f,d),(r=l&&f[l])&&r.apply&&Kb(f)&&(c.result=r.apply(f,d),!1===c.result&&c.preventDefault());
return c.type=K,e||c.isDefaultPrevented()||t._default&&
!1!==t._default.apply(s.pop(),d)||!Kb(j)||l&&p.isFunction(j[K])&&!p.isWindow(j)&&(u=j[l],u&&(j[l]=null),p.event.triggered=K,j[K](),p.event.triggered=void 0,u&&(j[l]=u)),c.result
}
},simulate:function(b,c,d){
b=p.extend(new p.Event,d,{
type:b,isSimulated:!0
});
p.event.trigger(b,null,c)
}
});
p.fn.extend({
trigger:function(b,c){
return this.each(function(){
p.event.trigger(b,c,this)
})
},triggerHandler:function(b,c){
var d=this[0];
if(d)return p.event.trigger(b,c,d,!0)
}
});
p.each("blur focus focusin focusout resize scroll click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup contextmenu".split(" "),
function(b,c){
p.fn[c]=function(b,d){
return 0<arguments.length?this.on(c,null,b,d):this.trigger(c)
}
});
p.fn.extend({
hover:function(b,c){
return this.mouseenter(b).mouseleave(c||b)
}
});
ca.focusin="onfocusin"in b;
ca.focusin||p.each({
focus:"focusin",blur:"focusout"
},function(b,c){
var d=function(b){
p.event.simulate(c,b.target,p.event.fix(b))
};
p.event.special[c]={
setup:function(){
var j=this.ownerDocument||this,e=S.access(j,c);
e||j.addEventListener(b,d,!0);
S.access(j,c,(e||0)+1)
},teardown:function(){
var j=
this.ownerDocument||this,e=S.access(j,c)-1;
e?S.access(j,c,e):(j.removeEventListener(b,d,!0),S.remove(j,c))
}
}
});
var yb=b.location,zc=p.now(),Vb=/\?/;
p.parseXML=function(c){
var d;
if(!c||"string"!=typeof c)return null;
try{
d=(new b.DOMParser).parseFromString(c,"text/xml")
}catch(j){
d=void 0
}return d&&!d.getElementsByTagName("parsererror").length||p.error("Invalid XML: "+c),d
};
var Oc=/\[\]$/,Ac=/\r?\n/g,sd=/^(?:submit|button|image|reset|file)$/i,td=/^(?:input|select|textarea|keygen)/i;
p.param=function(b,
c){
var d,j=[],e=function(b,c){
var d=p.isFunction(c)?c():c;
j[j.length]=encodeURIComponent(b)+"="+encodeURIComponent(null==d?"":d)
};
if(Array.isArray(b)||b.jquery&&!p.isPlainObject(b))p.each(b,function(){
e(this.name,this.value)
});
else for(d in b)xa(d,b[d],c,e);
return j.join("&")
};
p.fn.extend({
serialize:function(){
return p.param(this.serializeArray())
},serializeArray:function(){
return this.map(function(){
var b=p.prop(this,"elements");
return b?p.makeArray(b):this
}).filter(function(){
var b=this.type;
return this.name&&
!p(this).is(":disabled")&&td.test(this.nodeName)&&!sd.test(b)&&(this.checked||!pc.test(b))
}).map(function(b,c){
var d=p(this).val();
return null==d?null:Array.isArray(d)?p.map(d,function(b){
return{
name:c.name,value:b.replace(Ac,"\r\n")
}
}):{
name:c.name,value:d.replace(Ac,"\r\n")
}
}).get()
}
});
var ud=/%20/g,vd=/#.*$/,wd=/([?&])_=[^&]*/,xd=/^(.*?):[ \t]*([^\r\n]*)$/gm,yd=/^(?:GET|HEAD)$/,zd=/^\/\//,Bc={

},Rb={

},Cc="*/".concat("*"),Wb=X.createElement("a");
Wb.href=yb.href;
p.extend({
active:0,lastModified:{

},
etag:{

},ajaxSettings:{
url:yb.href,type:"GET",isLocal:/^(?:about|app|app-storage|.+-extension|file|res|widget):$/.test(yb.protocol),global:!0,processData:!0,async:!0,contentType:"application/x-www-form-urlencoded;
 charset=UTF-8",accepts:{
"*":Cc,text:"text/plain",html:"text/html",xml:"application/xml, text/xml",json:"application/json, text/javascript"
},contents:{
xml:/\bxml\b/,html:/\bhtml/,json:/\bjson\b/
},responseFields:{
xml:"responseXML",text:"responseText",json:"responseJSON"
},converters:{
"* text":String,
"text html":!0,"text json":JSON.parse,"text xml":p.parseXML
},flatOptions:{
url:!0,context:!0
}
},ajaxSetup:function(b,c){
return c?ga(ga(b,p.ajaxSettings),c):ga(p.ajaxSettings,b)
},ajaxPrefilter:pa(Bc),ajaxTransport:pa(Rb),ajax:function(c,d){
function j(c,d,u,l){
var K,s,m,G,z=d;
if(!r){
r=!0;
g&&b.clearTimeout(g);
e=void 0;
f=l||"";
I.readyState=0<c?4:0;
l=200<=c&&300>c||304===c;
if(u){
m=q;
for(var N=I,da,B,V,A,xa=m.contents,H=m.dataTypes;
"*"===H[0];
)H.shift(),void 0===da&&(da=m.mimeType||N.getResponseHeader("Content-Type"));

if(da)for(B in xa)if(xa[B]&&xa[B].test(da)){
H.unshift(B);
break
}if(H[0]in u)V=H[0];
else{
for(B in u){
if(!H[0]||m.converters[B+" "+H[0]]){
V=B;
break
}A||(A=B)
}V=V||A
}m=u=V?(V!==H[0]&&H.unshift(V),u[V]):void 0
}var J;
a:{
u=q;
da=m;
B=I;
V=l;
var ga,pa,la;
m={

};
N=u.dataTypes.slice();
if(N[1])for(ga in u.converters)m[ga.toLowerCase()]=u.converters[ga];
for(A=N.shift();
A;
)if(u.responseFields[A]&&(B[u.responseFields[A]]=da),!la&&V&&u.dataFilter&&(da=u.dataFilter(da,u.dataType)),la=A,A=N.shift())if("*"===A)A=la;
else if("*"!==
la&&la!==A){
if(ga=m[la+" "+A]||m["* "+A],!ga)for(J in m)if(pa=J.split(" "),pa[1]===A&&(ga=m[la+" "+pa[0]]||m["* "+pa[0]])){
!0===ga?ga=m[J]:!0!==m[J]&&(A=pa[0],N.unshift(pa[1]));
break
}if(!0!==ga)if(ga&&u["throws"])da=ga(da);
else try{
da=ga(da)
}catch(ta){
J={
state:"parsererror",error:ga?ta:"No conversion from "+la+" to "+A
};
break a
}
}J={
state:"success",data:da
}
}m=J;
l?(q.ifModified&&(G=I.getResponseHeader("Last-Modified"),G&&(p.lastModified[n]=G),G=I.getResponseHeader("etag"),G&&(p.etag[n]=G)),204===c||
"HEAD"===q.type?z="nocontent":304===c?z="notmodified":(z=m.state,K=m.data,s=m.error,l=!s)):(s=z,!c&&z||(z="error",0>c&&(c=0)));
I.status=c;
I.statusText=(d||z)+"";
l?L.resolveWith(y,[K,z,I]):L.rejectWith(y,[I,z,s]);
I.statusCode(x);
x=void 0;
t&&F.trigger(l?"ajaxSuccess":"ajaxError",[I,q,l?K:s]);
oa.fireWith(y,[I,z]);
t&&(F.trigger("ajaxComplete",[I,q]),--p.active||p.event.trigger("ajaxStop"))
}
}"object"==typeof c&&(d=c,c=void 0);
d=d||{

};
var e,n,f,u,g,l,r,t,K,s,q=p.ajaxSetup({

},d),y=q.context||q,F=q.context&&
(y.nodeType||y.jquery)?p(y):p.event,L=p.Deferred(),oa=p.Callbacks("once memory"),x=q.statusCode||{

},m={

},G={

},z="canceled",I={
readyState:0,getResponseHeader:function(b){
var c;
if(r){
if(!u)for(u={

};
c=xd.exec(f);
)u[c[1].toLowerCase()]=c[2];
c=u[b.toLowerCase()]
}return null==c?null:c
},getAllResponseHeaders:function(){
return r?f:null
},setRequestHeader:function(b,c){
return null==r&&(b=G[b.toLowerCase()]=G[b.toLowerCase()]||b,m[b]=c),this
},overrideMimeType:function(b){
return null==r&&(q.mimeType=b),this
},
statusCode:function(b){
var c;
if(b)if(r)I.always(b[I.status]);
else for(c in b)x[c]=[x[c],b[c]];
return this
},abort:function(b){
b=b||z;
return e&&e.abort(b),j(0,b),this
}
};
if(L.promise(I),q.url=((c||q.url||yb.href)+"").replace(zd,yb.protocol+"//"),q.type=d.method||d.type||q.method||q.type,q.dataTypes=(q.dataType||"*").toLowerCase().match(sa)||[""],null==q.crossDomain){
l=X.createElement("a");
try{
l.href=q.url,l.href=l.href,q.crossDomain=Wb.protocol+"//"+Wb.host!=l.protocol+"//"+l.host
}catch(N){
q.crossDomain=
!0
}
}if(q.data&&q.processData&&"string"!=typeof q.data&&(q.data=p.param(q.data,q.traditional)),la(Bc,q,d,I),r)return I;
(t=p.event&&q.global)&&0===p.active++&&p.event.trigger("ajaxStart");
q.type=q.type.toUpperCase();
q.hasContent=!yd.test(q.type);
n=q.url.replace(vd,"");
q.hasContent?q.data&&q.processData&&0===(q.contentType||"").indexOf("application/x-www-form-urlencoded")&&(q.data=q.data.replace(ud,"+")):(s=q.url.slice(n.length),q.data&&(n+=(Vb.test(n)?"&":"?")+q.data,delete q.data),!1===q.cache&&(n=
n.replace(wd,"$1"),s=(Vb.test(n)?"&":"?")+"_="+zc++ +s),q.url=n+s);
q.ifModified&&(p.lastModified[n]&&I.setRequestHeader("If-Modified-Since",p.lastModified[n]),p.etag[n]&&I.setRequestHeader("If-None-Match",p.etag[n]));
(q.data&&q.hasContent&&!1!==q.contentType||d.contentType)&&I.setRequestHeader("Content-Type",q.contentType);
I.setRequestHeader("Accept",q.dataTypes[0]&&q.accepts[q.dataTypes[0]]?q.accepts[q.dataTypes[0]]+("*"!==q.dataTypes[0]?", "+Cc+";
 q=0.01":""):q.accepts["*"]);
for(K in q.headers)I.setRequestHeader(K,
q.headers[K]);
if(q.beforeSend&&(!1===q.beforeSend.call(y,I,q)||r))return I.abort();
if(z="abort",oa.add(q.complete),I.done(q.success),I.fail(q.error),e=la(Rb,q,d,I)){
if(I.readyState=1,t&&F.trigger("ajaxSend",[I,q]),r)return I;
q.async&&0<q.timeout&&(g=b.setTimeout(function(){
I.abort("timeout")
},q.timeout));
try{
r=!1,e.send(m,j)
}catch(da){
if(r)throw da;
j(-1,da)
}
}else j(-1,"No Transport");
return I
},getJSON:function(b,c,d){
return p.get(b,c,d,"json")
},getScript:function(b,c){
return p.get(b,void 0,c,"script")
}
});

p.each(["get","post"],function(b,c){
p[c]=function(b,d,j,e){
return p.isFunction(d)&&(e=e||j,j=d,d=void 0),p.ajax(p.extend({
url:b,type:c,dataType:e,data:d,success:j
},p.isPlainObject(b)&&b))
}
});
p._evalUrl=function(b){
return p.ajax({
url:b,type:"GET",dataType:"script",cache:!0,async:!1,global:!1,"throws":!0
})
};
p.fn.extend({
wrapAll:function(b){
var c;
return this[0]&&(p.isFunction(b)&&(b=b.call(this[0])),c=p(b,this[0].ownerDocument).eq(0).clone(!0),this[0].parentNode&&c.insertBefore(this[0]),c.map(function(){
for(var b=
this;
b.firstElementChild;
)b=b.firstElementChild;
return b
}).append(this)),this
},wrapInner:function(b){
return p.isFunction(b)?this.each(function(c){
p(this).wrapInner(b.call(this,c))
}):this.each(function(){
var c=p(this),d=c.contents();
d.length?d.wrapAll(b):c.append(b)
})
},wrap:function(b){
var c=p.isFunction(b);
return this.each(function(d){
p(this).wrapAll(c?b.call(this,d):b)
})
},unwrap:function(b){
return this.parent(b).not("body").each(function(){
p(this).replaceWith(this.childNodes)
}),this
}
});
p.expr.pseudos.hidden=
function(b){
return!p.expr.pseudos.visible(b)
};
p.expr.pseudos.visible=function(b){
return!(!b.offsetWidth&&!b.offsetHeight&&!b.getClientRects().length)
};
p.ajaxSettings.xhr=function(){
try{
return new b.XMLHttpRequest
}catch(c){

}
};
var Ad={
"0":200,1223:204
},zb=p.ajaxSettings.xhr();
ca.cors=!!zb&&"withCredentials"in zb;
ca.ajax=zb=!!zb;
p.ajaxTransport(function(c){
var d,j;
if(ca.cors||zb&&!c.crossDomain)return{
send:function(e,n){
var f,u=c.xhr();
if(u.open(c.type,c.url,c.async,c.username,c.password),c.xhrFields)for(f in c.xhrFields)u[f]=
c.xhrFields[f];
c.mimeType&&u.overrideMimeType&&u.overrideMimeType(c.mimeType);
c.crossDomain||e["X-Requested-With"]||(e["X-Requested-With"]="XMLHttpRequest");
for(f in e)u.setRequestHeader(f,e[f]);
d=function(b){
return function(){
d&&(d=j=u.onload=u.onerror=u.onabort=u.onreadystatechange=null,"abort"===b?u.abort():"error"===b?"number"!=typeof u.status?n(0,"error"):n(u.status,u.statusText):n(Ad[u.status]||u.status,u.statusText,"text"!==(u.responseType||"text")||"string"!=typeof u.responseText?{
binary:u.response
}:
{
text:u.responseText
},u.getAllResponseHeaders()))
}
};
u.onload=d();
j=u.onerror=d("error");
void 0!==u.onabort?u.onabort=j:u.onreadystatechange=function(){
4===u.readyState&&b.setTimeout(function(){
d&&j()
})
};
d=d("abort");
try{
u.send(c.hasContent&&c.data||null)
}catch(g){
if(d)throw g;

}
},abort:function(){
d&&d()
}
}
});
p.ajaxPrefilter(function(b){
b.crossDomain&&(b.contents.script=!1)
});
p.ajaxSetup({
accepts:{
script:"text/javascript, application/javascript, application/ecmascript, application/x-ecmascript"
},contents:{
script:/\b(?:java|ecma)script\b/
},
converters:{
"text script":function(b){
return p.globalEval(b),b
}
}
});
p.ajaxPrefilter("script",function(b){
void 0===b.cache&&(b.cache=!1);
b.crossDomain&&(b.type="GET")
});
p.ajaxTransport("script",function(b){
if(b.crossDomain){
var c,d;
return{
send:function(j,e){
c=p("<script>").prop({
charset:b.scriptCharset,src:b.url
}).on("load error",d=function(b){
c.remove();
d=null;
b&&e("error"===b.type?404:200,b.type)
});
X.head.appendChild(c[0])
},abort:function(){
d&&d()
}
}
}
});
var Dc=[],Xb=/(=)\?(?=&|$)|\?\?/;
p.ajaxSetup({
jsonp:"callback",
jsonpCallback:function(){
var b=Dc.pop()||p.expando+"_"+zc++;
return this[b]=!0,b
}
});
p.ajaxPrefilter("json jsonp",function(c,d,j){
var e,n,f,u=!1!==c.jsonp&&(Xb.test(c.url)?"url":"string"==typeof c.data&&0===(c.contentType||"").indexOf("application/x-www-form-urlencoded")&&Xb.test(c.data)&&"data");
if(u||"jsonp"===c.dataTypes[0])return e=c.jsonpCallback=p.isFunction(c.jsonpCallback)?c.jsonpCallback():c.jsonpCallback,u?c[u]=c[u].replace(Xb,"$1"+e):!1!==c.jsonp&&(c.url+=(Vb.test(c.url)?"&":"?")+c.jsonp+
"="+e),c.converters["script json"]=function(){
return f||p.error(e+" was not called"),f[0]
},c.dataTypes[0]="json",n=b[e],b[e]=function(){
f=arguments
},j.always(function(){
void 0===n?p(b).removeProp(e):b[e]=n;
c[e]&&(c.jsonpCallback=d.jsonpCallback,Dc.push(e));
f&&p.isFunction(n)&&n(f[0]);
f=n=void 0
}),"script"
});
var Bd=ca,Ec,Fc=X.implementation.createHTMLDocument("").body;
Ec=(Fc.innerHTML="<form></form><form></form>",2===Fc.childNodes.length);
Bd.createHTMLDocument=Ec;
p.parseHTML=function(b,c,d){
if("string"!=
typeof b)return[];
"boolean"==typeof c&&(d=c,c=!1);
var j,e,n;
return c||(ca.createHTMLDocument?(c=X.implementation.createHTMLDocument(""),j=c.createElement("base"),j.href=X.location.href,c.head.appendChild(j)):c=X),e=lc.exec(b),n=!d&&[],e?[c.createElement(e[1])]:(e=J([b],c,n),n&&n.length&&p(n).remove(),p.merge([],e.childNodes))
};
p.fn.load=function(b,c,d){
var j,e,n,f=this,u=b.indexOf(" ");
return-1<u&&(j=oa(b.slice(u)),b=b.slice(0,u)),p.isFunction(c)?(d=c,c=void 0):c&&"object"==typeof c&&(e="POST"),0<
f.length&&p.ajax({
url:b,type:e||"GET",dataType:"html",data:c
}).done(function(b){
n=arguments;
f.html(j?p("<div>").append(p.parseHTML(b)).find(j):b)
}).always(d&&function(b,c){
f.each(function(){
d.apply(this,n||[b.responseText,c,b])
})
}),this
};
p.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
p.fn[c]=function(b){
return this.on(c,b)
}
});
p.expr.pseudos.animated=function(b){
return p.grep(p.timers,function(c){
return b===c.elem
}).length
};
p.offset={
setOffset:function(b,
c,d){
var j,e,n,f,u,g,l=p.css(b,"position"),r=p(b),t={

};
"static"===l&&(b.style.position="relative");
u=r.offset();
n=p.css(b,"top");
g=p.css(b,"left");
("absolute"===l||"fixed"===l)&&-1<(n+g).indexOf("auto")?(j=r.position(),f=j.top,e=j.left):(f=parseFloat(n)||0,e=parseFloat(g)||0);
p.isFunction(c)&&(c=c.call(b,d,p.extend({

},u)));
null!=c.top&&(t.top=c.top-u.top+f);
null!=c.left&&(t.left=c.left-u.left+e);
"using"in c?c.using.call(b,t):r.css(t)
}
};
p.fn.extend({
offset:function(b){
if(arguments.length)return void 0===
b?this:this.each(function(c){
p.offset.setOffset(this,b,c)
});
var c,d,j,e,n=this[0];
if(n)return n.getClientRects().length?(j=n.getBoundingClientRect(),c=n.ownerDocument,d=c.documentElement,e=c.defaultView,{
top:j.top+e.pageYOffset-d.clientTop,left:j.left+e.pageXOffset-d.clientLeft
}):{
top:0,left:0
}
},position:function(){
if(this[0]){
var b,c,d=this[0],j={
top:0,left:0
};
return"fixed"===p.css(d,"position")?c=d.getBoundingClientRect():(b=this.offsetParent(),c=this.offset(),f(b[0],"html")||(j=b.offset()),j={
top:j.top+
p.css(b[0],"borderTopWidth",!0),left:j.left+p.css(b[0],"borderLeftWidth",!0)
}),{
top:c.top-j.top-p.css(d,"marginTop",!0),left:c.left-j.left-p.css(d,"marginLeft",!0)
}
}
},offsetParent:function(){
return this.map(function(){
for(var b=this.offsetParent;
b&&"static"===p.css(b,"position");
)b=b.offsetParent;
return b||Nb
})
}
});
p.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,c){
var d="pageYOffset"===c;
p.fn[b]=function(j){
return Ia(this,function(b,j,e){
var n;
return p.isWindow(b)?n=b:9===b.nodeType&&
(n=b.defaultView),void 0===e?n?n[c]:b[j]:void(n?n.scrollTo(d?n.pageXOffset:e,d?e:n.pageYOffset):b[j]=e)
},b,j,arguments.length)
}
});
p.each(["top","left"],function(b,c){
p.cssHooks[c]=y(ca.pixelPosition,function(b,d){
if(d)return d=r(b,c),Qb.test(d)?p(b).position()[c]+"px":d
})
});
p.each({
Height:"height",Width:"width"
},function(b,c){
p.each({
padding:"inner"+b,content:c,"":"outer"+b
},function(d,j){
p.fn[j]=function(e,n){
var f=arguments.length&&(d||"boolean"!=typeof e),u=d||(!0===e||!0===n?"margin":"border");

return Ia(this,function(c,d,e){
var n;
return p.isWindow(c)?0===j.indexOf("outer")?c["inner"+b]:c.document.documentElement["client"+b]:9===c.nodeType?(n=c.documentElement,Math.max(c.body["scroll"+b],n["scroll"+b],c.body["offset"+b],n["offset"+b],n["client"+b])):void 0===e?p.css(c,d,u):p.style(c,d,e,u)
},c,f?e:void 0,f)
}
})
});
p.fn.extend({
bind:function(b,c,d){
return this.on(b,null,c,d)
},unbind:function(b,c){
return this.off(b,null,c)
},delegate:function(b,c,d,j){
return this.on(c,b,d,j)
},undelegate:function(b,
c,d){
return 1===arguments.length?this.off(b,"**"):this.off(c,b||"**",d)
}
});
p.holdReady=function(b){
b?p.readyWait++:p.ready(!0)
};
p.isArray=Array.isArray;
p.parseJSON=JSON.parse;
p.nodeName=f;
"function"==typeof define&&define.amd&&define("jquery",[],function(){
return p
});
var Cd=b.jQuery,Dd=b.$;
return p.noConflict=function(c){
return b.$===p&&(b.$=Dd),c&&b.jQuery===p&&(b.jQuery=Cd),p
},c||(b.jQuery=b.$=p),p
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
f++)if(e=c[f].e,c[f].m.length&&"object"===typeof c[f].m)for(var m=0,l=c[f].m.length;
m<l;
m++)if(d=c[f].m[m],""!==b.canPlayType(d)){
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
d.ctx||l();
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
var m=d._howls[e]._soundById(f[g]);
m&&m._node&&(m._node.volume=m._volume*b)
}return d
}return d._volume
},mute:function(b){
var d=this||c;
d.ctx||l();
d._muted=b;
d.usingWebAudio&&d.masterGain.gain.setValueAtTime(b?0:d._volume,c.ctx.currentTime);
for(var e=0;
e<d._howls.length;
e++)if(!d._howls[e]._webAudio)for(var f=
d._howls[e]._getSoundIds(),g=0;
g<f.length;
g++){
var m=d._howls[e]._soundById(f[g]);
m&&m._node&&(m._node.muted=b?!0:m._muted)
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
b.usingWebAudio&&b.ctx&&"undefined"!==typeof b.ctx.close&&(b.ctx.close(),b.ctx=null,l());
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
var m=b.ctx.createBufferSource();
m.buffer=b._scratchBuffer;
m.connect(b.ctx.destination);
"undefined"===typeof m.start?m.noteOn(0):m.start(0);
"function"===typeof b.ctx.resume&&
b.ctx.resume();
m.onended=function(){
m.disconnect(0);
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
c.ctx||l();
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
var l,z;
if(this._format&&this._format[d])l=this._format[d];
else{
z=this._src[d];
if("string"!==typeof z){
this._emit("loaderror",null,"Non-string found in selected audio sources - ignoring.");
continue
}(l=/^data:audio\/([^;
,]+);
/i.exec(z))||(l=/\.([^.]+)$/.exec(z.split("?",1)[0]));
l&&(l=l[1].toLowerCase())
}l||console.warn('No file extension was found. Consider using the "format" property or specify an extension.');

if(l&&c.codecs(l)){
b=this._src[d];
break
}
}if(b){
this._src=b;
this._state="loading";
"https:"===window.location.protocol&&"http:"===b.slice(0,5)&&(this._html5=!0,this._webAudio=!1);
new e(this);
if(this._webAudio){
var B=this,A=B._src;
if(f[A])B._duration=f[A].duration,m(B);
else if(/^data:[^;
]+;
base64,/.test(A)){
b=atob(A.split(",")[1]);
d=new Uint8Array(b.length);
for(l=0;
l<b.length;
++l)d[l]=b.charCodeAt(l);
g(d.buffer,B)
}else{
var E=new XMLHttpRequest;
E.open(B._xhr.method,A,!0);
E.withCredentials=B._xhr.withCredentials;

E.responseType="arraybuffer";
B._xhr.headers&&Object.keys(B._xhr.headers).forEach(function(b){
E.setRequestHeader(b,B._xhr.headers[b])
});
E.onload=function(){
var b=(E.status+"")[0];
"0"!==b&&"2"!==b&&"3"!==b?B._emit("loaderror",null,"Failed loading audio file with status: "+E.status+"."):g(E.response,B)
};
E.onerror=function(){
B._webAudio&&(B._html5=!0,B._webAudio=!1,B._sounds=[],delete f[A],B.load())
};
try{
E.send()
}catch(D){
E.onerror()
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
}var m=f?e._soundById(f):e._inactiveSound();
if(!m)return null;
f&&!b&&(b=m._sprite||"__default");
if("loaded"!==e._state){
m._sprite=b;
m._ended=!1;
var D=m._id;
e._queue.push({
event:"play",
action:function(){
e.play(D)
}
});
return D
}if(f&&!m._paused)return d||e._loadQueue("play"),m._id;
e._webAudio&&c._autoResume();
var x=Math.max(0,0<m._seek?m._seek:e._sprite[b][0]/1E3),J=Math.max(0,(e._sprite[b][0]+e._sprite[b][1])/1E3-x),H=1E3*J/Math.abs(m._rate),O=e._sprite[b][0]/1E3,P=(e._sprite[b][0]+e._sprite[b][1])/1E3;
m._sprite=b;
m._ended=!1;
var R=function(){
m._paused=!1;
m._seek=x;
m._start=O;
m._stop=P;
m._loop=!(!m._loop&&!e._sprite[b][2])
};
if(x>=P)e._ended(m);
else{
var C=m._node;
if(e._webAudio)f=
function(){
e._playLock=!1;
R();
e._refreshBuffer(m);
C.gain.setValueAtTime(m._muted||e._muted?0:m._volume,c.ctx.currentTime);
m._playStart=c.ctx.currentTime;
"undefined"===typeof C.bufferSource.start?m._loop?C.bufferSource.noteGrainOn(0,x,86400):C.bufferSource.noteGrainOn(0,x,J):m._loop?C.bufferSource.start(0,x,86400):C.bufferSource.start(0,x,J);
Infinity!==H&&(e._endTimers[m._id]=setTimeout(e._ended.bind(e,m),H));
d||setTimeout(function(){
e._emit("play",m._id);
e._loadQueue()
},0)
},"running"===c.state&&"interrupted"!==
c.ctx.state?f():(e._playLock=!0,e.once("resume",f),e._clearTimer(m._id));
else{
var ba=function(){
C.currentTime=x;
C.muted=m._muted||e._muted||c._muted||C.muted;
C.volume=m._volume*c.volume();
C.playbackRate=m._rate;
try{
var f=C.play();
f&&"undefined"!==typeof Promise&&(f instanceof Promise||"function"===typeof f.then)?(e._playLock=!0,R(),f.then(function(){
e._playLock=!1;
C._unlocked=!0;
d||(e._emit("play",m._id),e._loadQueue())
}).catch(function(){
e._playLock=!1;
e._emit("playerror",m._id,"Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");

m._ended=!0;
m._paused=!0
})):d||(e._playLock=!1,R(),e._emit("play",m._id),e._loadQueue());
C.playbackRate=m._rate;
C.paused?e._emit("playerror",m._id,"Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."):"__default"!==b||m._loop?e._endTimers[m._id]=setTimeout(e._ended.bind(e,m),H):(e._endTimers[m._id]=function(){
e._ended(m);
C.removeEventListener("ended",e._endTimers[m._id],!1)
},C.addEventListener("ended",e._endTimers[m._id],
!1))
}catch(g){
e._emit("playerror",m._id,g)
}
};
"data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA"===C.src&&(C.src=e._src,C.load());
f=window&&window.ejecta||!C.readyState&&c._navigator.isCocoonJS;
if(3<=C.readyState||f)ba();
else{
e._playLock=!0;
var M=function(){
ba();
C.removeEventListener(c._canPlayEvent,M,!1)
};
C.addEventListener(c._canPlayEvent,M,!1);
e._clearTimer(m._id)
}
}return m._id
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
b=Math.min(Math.max(0,parseFloat(b)),1);
d=Math.min(Math.max(0,parseFloat(d)),1);
e=parseFloat(e);
g.volume(b,f);
for(var l=g._getSoundIds(f),m=0;
m<l.length;
m++){
var D=g._soundById(l[m]);
if(D){
f||g._stopFade(l[m]);
if(g._webAudio&&!D._muted){
var x=c.ctx.currentTime,J=x+e/1E3;
D._volume=b;
D._node.gain.setValueAtTime(b,x);
D._node.gain.linearRampToValueAtTime(d,J)
}g._startFadeInterval(D,b,d,e,l[m],
"undefined"===typeof f)
}
}return g
},_startFadeInterval:function(b,c,d,e,f,g){
var l=this,m=c,x=d-c;
f=Math.abs(x/0.01);
f=Math.max(4,0<f?e/f:e);
var J=Date.now();
b._fadeTo=d;
b._interval=setInterval(function(){
var f=(Date.now()-J)/e;
J=Date.now();
m+=x*f;
m=0>x?Math.max(d,m):Math.min(d,m);
m=Math.round(100*m)/100;
l._webAudio?b._volume=m:l.volume(m,b._id,!0);
g&&(l._volume=m);
if(d<c&&m<=d||d>c&&m>=d)clearInterval(b._interval),b._interval=null,b._fadeTo=null,l.volume(d,b._id),l._emit("fade",b._id)
},f)
},_stopFade:function(b){
var d=
this._soundById(b);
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
e<
d.length;
e++)if(b=this._soundById(d[e]))if(b._loop=c,this._webAudio&&b._node&&b._node.bufferSource&&(b._node.bufferSource.loop=c))b._node.bufferSource.loopStart=b._start||0,b._node.bufferSource.loopEnd=b._stop;
return this
},rate:function(){
var b=this,d=arguments,e,f;
0===d.length?f=b._sounds[0]._id:1===d.length?0<=b._getSoundIds().indexOf(d[0])?f=parseInt(d[0],10):e=parseFloat(d[0]):2===d.length&&(e=parseFloat(d[0]),f=parseInt(d[1],10));
var g;
if("number"===typeof e){
if("loaded"!==b._state||b._playLock)return b._queue.push({
event:"rate",
action:function(){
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
b._webAudio&&g._node&&g._node.bufferSource?g._node.bufferSource.playbackRate.setValueAtTime(e,c.ctx.currentTime):g._node&&(g._node.playbackRate=e);
var m=b.seek(f[l]),m=1E3*((b._sprite[g._sprite][0]+b._sprite[g._sprite][1])/1E3-m)/Math.abs(g._rate);

if(b._endTimers[f[l]]||!g._paused)b._clearTimer(f[l]),b._endTimers[f[l]]=setTimeout(b._ended.bind(b,g),m);
b._emit("rate",g._id)
}
}else return(g=b._soundById(f))?g._rate:b._rate;
return b
},seek:function(){
var b=this,d=arguments,e,f;
0===d.length?f=b._sounds[0]._id:1===d.length?0<=b._getSoundIds().indexOf(d[0])?f=parseInt(d[0],10):b._sounds.length&&(f=b._sounds[0]._id,e=parseFloat(d[0])):2===d.length&&(e=parseFloat(d[0]),f=parseInt(d[1],10));
if("undefined"===typeof f)return b;
if("loaded"!==b._state||b._playLock)return b._queue.push({
event:"seek",
action:function(){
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
var m=function(){
b._emit("seek",f);
l&&b.play(f,!0)
};
if(l&&!b._webAudio){
var D=function(){
b._playLock?setTimeout(D,0):m()
};
setTimeout(D,0)
}else m()
}else return b._webAudio?(e=b.playing(f)?c.ctx.currentTime-g._playStart:0,g._seek+((g._rateSeek?g._rateSeek-g._seek:
0)+e*Math.abs(g._rate))):g._node.currentTime;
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
d++)b[d]._paused||this.stop(b[d]._id),this._webAudio||(this._clearSound(b[d]._node),
b[d]._node.removeEventListener("error",b[d]._errorFn,!1),b[d]._node.removeEventListener(c._canPlayEvent,b[d]._loadFn,!1),c._releaseHtml5Audio(b[d]._node)),delete b[d]._node,this._clearTimer(b[d]._id);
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
"function"===
typeof c&&b.push(e?{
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
f++)0===c[f].indexOf("_on")&&Array.isArray(this[c[f]])&&(this[c[f]]=[])
}return this
},once:function(b,c,d){
this.on(b,c,d,1);
return this
},_emit:function(b,c,d){
for(var e=this["_on"+b],f=e.length-1;
0<=
f;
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
!this._webAudio&&!d&&
this.stop(b._id,!0);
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
if(b._node.bufferSource.loop=b._loop)b._node.bufferSource.loopStart=b._start||0,b._node.bufferSource.loopEnd=b._stop||0;
b._node.bufferSource.playbackRate.setValueAtTime(b._rate,c.ctx.currentTime);
return this
},_cleanBuffer:function(b){
var d=c._navigator&&0<=c._navigator.vendor.indexOf("Apple");
if(c._scratchBuffer&&b.bufferSource&&(b.bufferSource.onended=
null,b.bufferSource.disconnect(0),d))try{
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
this._ended=
this._paused=!0;
this._sprite="__default";
this._id=++c._counter;
b._sounds.push(this);
this.create();
return this
},create:function(){
var b=this._parent,d=c._muted||this._muted||this._parent._muted?0:this._volume;
b._webAudio?(this._node="undefined"===typeof c.ctx.createGain?c.ctx.createGainNode():c.ctx.createGain(),this._node.gain.setValueAtTime(d,c.ctx.currentTime),this._node.paused=!0,this._node.connect(c.masterGain)):c.noAudio||(this._node=c._obtainHtml5Audio(),this._errorFn=this._errorListener.bind(this),
this._node.addEventListener("error",this._errorFn,!1),this._loadFn=this._loadListener.bind(this),this._node.addEventListener(c._canPlayEvent,this._loadFn,!1),this._node.src=b._src,this._node.preload=!0===b._preload?"auto":b._preload,this._node.volume=d*c.volume(),this._node.load());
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
this._id=
++c._counter;
return this
},_errorListener:function(){
this._parent._emit("loaderror",this._id,this._node.error?this._node.error.code:0);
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

var f={

},g=function(b,d){
var e=function(){
d._emit("loaderror",null,"Decoding audio data failed.")
},g=function(b){
b&&0<d._sounds.length?(f[d._src]=b,m(d,b)):e()
};
"undefined"!==typeof Promise&&1===c.ctx.decodeAudioData.length?c.ctx.decodeAudioData(b).then(g).catch(e):c.ctx.decodeAudioData(b,g,e)
},m=function(b,c){
c&&!b._duration&&(b._duration=c.duration);
0===Object.keys(b._sprite).length&&(b._sprite={
__default:[0,1E3*b._duration]
});
"loaded"!==b._state&&(b._state="loaded",b._emit("load"),b._loadQueue())
},
l=function(){
if(c.usingWebAudio){
try{
"undefined"!==typeof AudioContext?c.ctx=new AudioContext:"undefined"!==typeof webkitAudioContext?c.ctx=new webkitAudioContext:c.usingWebAudio=!1
}catch(b){
c.usingWebAudio=!1
}c.ctx||(c.usingWebAudio=!1);
var d=/iP(hone|od|ad)/.test(c._navigator&&c._navigator.platform),e=c._navigator&&c._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),e=e?parseInt(e[1],10):null;
d&&e&&9>e&&(d=/safari/.test(c._navigator&&c._navigator.userAgent.toLowerCase()),c._navigator&&!d&&(c.usingWebAudio=
!1));
c.usingWebAudio&&(c.masterGain="undefined"===typeof c.ctx.createGain?c.ctx.createGainNode():c.ctx.createGain(),c.masterGain.gain.setValueAtTime(c._muted?0:c._volume,c.ctx.currentTime),c.masterGain.connect(c.ctx.destination));
c._setup()
}
};
"function"===typeof define&&define.amd&&define([],function(){
return{
Howler:c,Howl:d
}
});
"undefined"!==typeof exports&&(exports.Howler=c,exports.Howl=d);
"undefined"!==typeof global?(global.HowlerGlobal=b,global.Howler=c,global.Howl=d,global.Sound=e):"undefined"!==
typeof window&&(window.HowlerGlobal=b,window.Howler=c,window.Howl=d,window.Sound=e)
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
HowlerGlobal.prototype.orientation=function(b,c,d,e,j,s){
if(!this.ctx||!this.ctx.listener)return this;
var q=this._orientation;
c="number"!==
typeof c?q[1]:c;
d="number"!==typeof d?q[2]:d;
e="number"!==typeof e?q[3]:e;
j="number"!==typeof j?q[4]:j;
s="number"!==typeof s?q[5]:s;
if("number"===typeof b)this._orientation=[b,c,d,e,j,s],"undefined"!==typeof this.ctx.listener.forwardX?(this.ctx.listener.forwardX.setTargetAtTime(b,Howler.ctx.currentTime,0.1),this.ctx.listener.forwardY.setTargetAtTime(c,Howler.ctx.currentTime,0.1),this.ctx.listener.forwardZ.setTargetAtTime(d,Howler.ctx.currentTime,0.1),this.ctx.listener.upX.setTargetAtTime(e,Howler.ctx.currentTime,
0.1),this.ctx.listener.upY.setTargetAtTime(j,Howler.ctx.currentTime,0.1),this.ctx.listener.upZ.setTargetAtTime(s,Howler.ctx.currentTime,0.1)):this.ctx.listener.setOrientation(b,c,d,e,j,s);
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
var l="undefined"===typeof Howler.ctx.createStereoPanner?"spatial":"stereo";
if("undefined"===typeof c)if("number"===typeof b)d._stereo=b,d._pos=[b,0,0];
else return d._stereo;
for(var j=d._getSoundIds(c),s=0;
s<j.length;
s++){
var q=d._soundById(j[s]);

if(q)if("number"===typeof b)q._stereo=b,q._pos=[b,0,0],q._node&&(q._pannerAttr.panningModel="equalpower",(!q._panner||!q._panner.pan)&&e(q,l),"spatial"===l?"undefined"!==typeof q._panner.positionX?(q._panner.positionX.setValueAtTime(b,Howler.ctx.currentTime),q._panner.positionY.setValueAtTime(0,Howler.ctx.currentTime),q._panner.positionZ.setValueAtTime(0,Howler.ctx.currentTime)):q._panner.setPosition(b,0,0):q._panner.pan.setValueAtTime(b,Howler.ctx.currentTime)),d._emit("stereo",q._id);
else return q._stereo
}return d
};

Howl.prototype.pos=function(b,c,d,l){
var j=this;
if(!j._webAudio)return j;
if("loaded"!==j._state)return j._queue.push({
event:"pos",action:function(){
j.pos(b,c,d,l)
}
}),j;
c="number"!==typeof c?0:c;
d="number"!==typeof d?-0.5:d;
if("undefined"===typeof l)if("number"===typeof b)j._pos=[b,c,d];
else return j._pos;
for(var s=j._getSoundIds(l),q=0;
q<s.length;
q++){
var z=j._soundById(s[q]);
if(z)if("number"===typeof b)z._pos=[b,c,d],z._node&&((!z._panner||z._panner.pan)&&e(z,"spatial"),"undefined"!==typeof z._panner.positionX?
(z._panner.positionX.setValueAtTime(b,Howler.ctx.currentTime),z._panner.positionY.setValueAtTime(c,Howler.ctx.currentTime),z._panner.positionZ.setValueAtTime(d,Howler.ctx.currentTime)):z._panner.setPosition(b,c,d)),j._emit("pos",z._id);
else return z._pos
}return j
};
Howl.prototype.orientation=function(b,c,d,l){
var j=this;
if(!j._webAudio)return j;
if("loaded"!==j._state)return j._queue.push({
event:"orientation",action:function(){
j.orientation(b,c,d,l)
}
}),j;
c="number"!==typeof c?j._orientation[1]:c;
d=
"number"!==typeof d?j._orientation[2]:d;
if("undefined"===typeof l)if("number"===typeof b)j._orientation=[b,c,d];
else return j._orientation;
for(var s=j._getSoundIds(l),q=0;
q<s.length;
q++){
var z=j._soundById(s[q]);
if(z)if("number"===typeof b)z._orientation=[b,c,d],z._node&&(z._panner||(z._pos||(z._pos=j._pos||[0,0,-0.5]),e(z,"spatial")),"undefined"!==typeof z._panner.orientationX?(z._panner.orientationX.setValueAtTime(b,Howler.ctx.currentTime),z._panner.orientationY.setValueAtTime(c,Howler.ctx.currentTime),
z._panner.orientationZ.setValueAtTime(d,Howler.ctx.currentTime)):z._panner.setOrientation(b,c,d)),j._emit("orientation",z._id);
else return z._orientation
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
for(var l=0;
l<d.length;
l++)if(b=this._soundById(d[l])){
var j=b._pannerAttr,j={
coneInnerAngle:"undefined"!==typeof c.coneInnerAngle?c.coneInnerAngle:j.coneInnerAngle,coneOuterAngle:"undefined"!==typeof c.coneOuterAngle?c.coneOuterAngle:j.coneOuterAngle,coneOuterGain:"undefined"!==typeof c.coneOuterGain?c.coneOuterGain:j.coneOuterGain,distanceModel:"undefined"!==typeof c.distanceModel?c.distanceModel:
j.distanceModel,maxDistance:"undefined"!==typeof c.maxDistance?c.maxDistance:j.maxDistance,refDistance:"undefined"!==typeof c.refDistance?c.refDistance:j.refDistance,rolloffFactor:"undefined"!==typeof c.rolloffFactor?c.rolloffFactor:j.rolloffFactor,panningModel:"undefined"!==typeof c.panningModel?c.panningModel:j.panningModel
},s=b._panner;
s?(s.coneInnerAngle=j.coneInnerAngle,s.coneOuterAngle=j.coneOuterAngle,s.coneOuterGain=j.coneOuterGain,s.distanceModel=j.distanceModel,s.maxDistance=j.maxDistance,
s.refDistance=j.refDistance,s.rolloffFactor=j.rolloffFactor,s.panningModel=j.panningModel):(b._pos||(b._pos=this._pos||[0,0,-0.5]),e(b,"spatial"))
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
l(b,this)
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
if(c instanceof d)return b._state=3,b._value=c,void m(b);
if("function"==typeof e)return void l(function(){
e.apply(c,arguments)
},b)
}b._state=1;
b._value=c;
m(b)
}catch(f){
g(b,f)
}
}function g(b,c){
b._state=2;
b._value=c;
m(b)
}function m(b){
2===b._state&&0===b._deferreds.length&&d._immediateFn(function(){
b._handled||d._unhandledRejectionFn(b._value)
});
for(var c=0,f=b._deferreds.length;
f>c;
c++)e(b,b._deferreds[c]);
b._deferreds=null
}function l(b,c){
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
function e(b,g){
try{
if(g&&("object"==typeof g||"function"==typeof g)){
var l=
g.then;
if("function"==typeof l)return void l.call(g,function(c){
e(b,c)
},d)
}f[b]=g;
0==--j&&c(f)
}catch(m){
d(m)
}
}if(!b||"undefined"==typeof b.length)throw new TypeError("Promise.all accepts an array");
var f=Array.prototype.slice.call(b);
if(0===f.length)return c([]);
for(var j=f.length,g=0;
f.length>g;
g++)e(g,f[g])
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
var s=function(){
if("undefined"!=typeof self)return self;
if("undefined"!=typeof window)return window;
if("undefined"!=typeof global)return global;
throw Error("unable to locate global object");

}();
"Promise"in s?s.Promise.prototype["finally"]||
(s.Promise.prototype["finally"]=b):s.Promise=d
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
var b=j;
e(b)&&b.a.parentNode&&d(b.g)
}var j=c;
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
}function m(){
null===B&&(B=!!document.fonts);
return B
}function l(){
if(null===z){
var b=document.createElement("div");

try{
b.style.font="condensed 100px sans-serif"
}catch(c){

}z=""!==b.style.font
}return z
}function j(b,c){
return[b.style,b.weight,l()?b.stretch:"","100px",c].join(" ")
}var s=null,q=null,z=null,B=null;
g.prototype.load=function(b,e){
var g=this,l=b||"BESbswy",z=0,H=e||3E3,B=(new Date).getTime();
return new Promise(function(b,e){
var A;
if(A=m())null===q&&(m()&&/Apple/.test(window.navigator.vendor)?(A=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/.exec(window.navigator.userAgent),q=!!A&&603>parseInt(A[1],
10)):q=!1),A=!q;
if(A){
A=new Promise(function(b,c){
function d(){
(new Date).getTime()-B>=H?c(Error(""+H+"ms timeout exceeded")):document.fonts.load(j(g,'"'+g.family+'"'),l).then(function(c){
1<=c.length?b():setTimeout(d,25)
},c)
}d()
});
var E=new Promise(function(b,c){
z=setTimeout(function(){
c(Error(""+H+"ms timeout exceeded"))
},H)
});
Promise.race([E,A]).then(function(){
clearTimeout(z);
b(g)
},e)
}else{
var M=function(){
function m(){
var c;
if(c=-1!=G&&-1!=F||-1!=G&&-1!=N||-1!=F&&-1!=N)(c=G!=F&&G!=N&&F!=N)||(null===
s&&(c=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/.exec(window.navigator.userAgent),s=!!c&&(536>parseInt(c[1],10)||536===parseInt(c[1],10)&&11>=parseInt(c[2],10))),c=s&&(G==V&&F==V&&N==V||G==I&&F==I&&N==I||G==n&&F==n&&N==n)),c=!c;
c&&(t.parentNode&&t.parentNode.removeChild(t),clearTimeout(z),b(g))
}function q(){
if((new Date).getTime()-B>=H)t.parentNode&&t.parentNode.removeChild(t),e(Error(""+H+"ms timeout exceeded"));
else{
var b=document.hidden;
if(!0===b||void 0===b)G=A.a.offsetWidth,F=r.a.offsetWidth,N=y.a.offsetWidth,
m();
z=setTimeout(q,50)
}
}var A=new c(l),r=new c(l),y=new c(l),G=-1,F=-1,N=-1,V=-1,I=-1,n=-1,t=document.createElement("div");
t.dir="ltr";
d(A,j(g,"sans-serif"));
d(r,j(g,"serif"));
d(y,j(g,"monospace"));
t.appendChild(A.a);
t.appendChild(r.a);
t.appendChild(y.a);
document.body.appendChild(t);
V=A.a.offsetWidth;
I=r.a.offsetWidth;
n=y.a.offsetWidth;
q();
f(A,function(b){
G=b;
m()
});
d(A,j(g,'"'+g.family+'",sans-serif'));
f(r,function(b){
F=b;
m()
});
d(r,j(g,'"'+g.family+'",serif'));
f(y,function(b){
N=b;
m()
});
d(y,j(g,'"'+
g.family+'",monospace'))
};
document.body?M():document.addEventListener?document.addEventListener("DOMContentLoaded",function Z(){
document.removeEventListener("DOMContentLoaded",Z);
M()
}):document.attachEvent("onreadystatechange",function T(){
if("interactive"==document.readyState||"complete"==document.readyState)document.detachEvent("onreadystatechange",T),M()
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
var m=g.getContext("2d");
ig.System.SCALE.CRISP(g,m);
var E=ig.getVendorAttribute(m,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(m,"getImageDataHD");
var D=b.width/E,x=b.height/E;
g.width=Math.ceil(D);
g.height=Math.ceil(x);
m.drawImage(b,0,0,D,x);
return 1===E?m.getImageData(c,d,e,f):m.getImageDataHD(c,d,e,f)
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
var m=function(){
d[g]&&(b.requestAnimationFrame(m,f),e())
};
b.requestAnimationFrame(m,f);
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
var e=!1,f=/xyz/.test(function(){
xyz
})?/\bparent\b/:/.*/,g=0;
b.ig.Class=function(){

};
var m=function(b){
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
}var s=this.prototype;
e=!0;

var q=new this;
e=!1;
for(var z in c)q[z]="function"==typeof c[z]&&"function"==typeof s[z]&&f.test(c[z])?function(b,c){
return function(){
var d=this.parent;
this.parent=s[b];
var e=c.apply(this,arguments);
this.parent=d;
return e
}
}(z,c[z]):c[z];
d.prototype=q;
d.prototype.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=m;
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
for(var g=f.getContext("2d"),m=g.getImageData(0,0,d,e),l=0;
l<e;
l++)for(var j=0;
j<d;
j++){
var s=4*(Math.floor(l/b)*this.width+Math.floor(j/b)),q=4*(l*d+j);
m.data[q]=c.data[s];
m.data[q+1]=c.data[s+1];
m.data[q+2]=c.data[s+2];
m.data[q+3]=c.data[s+3]
}g.putImageData(m,0,0);
this.data=f
},draw:function(b,c,d,e,f,g){
if(this.loaded){
var m=ig.system.scale;
f=(f?f:this.width)*m;
g=(g?g:this.height)*m;
ig.system.context.drawImage(this.data,
d?d*m:0,e?e*m:0,f,g,ig.system.getDrawPos(b),ig.system.getDrawPos(c),f,g);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,e,f,g,m){
f=f?f:e;
if(this.loaded&&!(e>this.width||f>this.height)){
var l=ig.system.scale,j=Math.floor(e*l),s=Math.floor(f*l),q=g?-1:1,z=m?-1:1;
if(g||m)ig.system.context.save(),ig.system.context.scale(q,z);
ig.system.context.drawImage(this.data,Math.floor(d*e)%this.width*l,Math.floor(d*e/this.width)*f*l,j,s,ig.system.getDrawPos(b)*q-(g?j:0),ig.system.getDrawPos(c)*z-(m?s:0),j,s);
(g||
m)&&ig.system.context.restore();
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
d&&(g.addEventListener("canplaythrough",function l(c){
g.removeEventListener("canplaythrough",l,!1);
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
ig.main=function(b,c,d,e,f,g,m){
ig.system=new ig.System(b,d,e,f,g||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
ig.loader=new (m||ig.Loader)(c,ig.resources);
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
},zIndex:0,gravityFactor:0,standing:!1,bounciness:0,minBounceVelocity:40,anims:{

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
},trace:function(b,c,f,g,m,l){
var j={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},s=Math.ceil(Math.max(Math.abs(f),Math.abs(g))/this.tilesize);
if(1<s)for(var q=f/s,z=g/s,B=0;
B<s&&(q||z)&&!(this._traceStep(j,
b,c,q,z,m,l,f,g,B),b=j.pos.x,c=j.pos.y,j.collision.x&&(f=q=0),j.collision.y&&(g=z=0),j.collision.slope);
B++);
else this._traceStep(j,b,c,f,g,m,l,f,g,0);
return j
},_traceStep:function(b,c,f,g,m,l,j,s,q,z){
b.pos.x+=g;
b.pos.y+=m;
var B=0;
if(g){
var A=0<g?l:0,E=0>g?this.tilesize:0,B=Math.max(Math.floor(f/this.tilesize),0),D=Math.min(Math.ceil((f+j)/this.tilesize),this.height);
g=Math.floor((b.pos.x+A)/this.tilesize);
var x=Math.floor((c+A)/this.tilesize);
if(0<z||g==x||0>x||x>=this.width)x=-1;
if(0<=g&&g<this.width)for(var J=
B;
J<D&&!(-1!=x&&(B=this.data[J][x],1<B&&B<=this.lastSlope&&this._checkTileDef(b,B,c,f,s,q,l,j,x,J)));
J++)if(B=this.data[J][g],1==B||B>this.lastSlope||1<B&&this._checkTileDef(b,B,c,f,s,q,l,j,g,J)){
if(1<B&&B<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=B;
c=b.pos.x=g*this.tilesize-A+E;
s=0;
break
}
}if(m){
A=0<m?j:0;
m=0>m?this.tilesize:0;
B=Math.max(Math.floor(b.pos.x/this.tilesize),0);
E=Math.min(Math.ceil((b.pos.x+l)/this.tilesize),this.width);
J=Math.floor((b.pos.y+A)/this.tilesize);

D=Math.floor((f+A)/this.tilesize);
if(0<z||J==D||0>D||D>=this.height)D=-1;
if(0<=J&&J<this.height)for(g=B;
g<E&&!(-1!=D&&(B=this.data[D][g],1<B&&B<=this.lastSlope&&this._checkTileDef(b,B,c,f,s,q,l,j,g,D)));
g++)if(B=this.data[J][g],1==B||B>this.lastSlope||1<B&&this._checkTileDef(b,B,c,f,s,q,l,j,g,J)){
if(1<B&&B<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=B;
b.pos.y=J*this.tilesize-A+m;
break
}
}
},_checkTileDef:function(b,c,f,g,m,l,j,s,q,z){
var B=this.tiledef[c];
if(!B)return!1;
c=(B[2]-
B[0])*this.tilesize;
var A=(B[3]-B[1])*this.tilesize,E=B[4];
j=f+m+(0>A?j:0)-(q+B[0])*this.tilesize;
s=g+l+(0<c?s:0)-(z+B[1])*this.tilesize;
if(0<c*s-A*j){
if(0>m*-A+l*c)return E;
q=Math.sqrt(c*c+A*A);
z=A/q;
q=-c/q;
var D=j*z+s*q,B=z*D,D=q*D;
if(B*B+D*D>=m*m+l*l)return E||0.5>c*(s-l)-A*(j-m);
b.pos.x=f+m-B;
b.pos.y=g+l-D;
b.collision.slope={
x:c,y:A,nx:z,ny:q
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
var f=d/this.tilesize/ig.system.scale+1,g=e/this.tilesize/ig.system.scale+1,m=b*this.chunkSize/ig.system.scale%this.tilesize,l=c*this.chunkSize/ig.system.scale%this.tilesize;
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
e++)for(var s=0;
s<g;
s++)if(e+b<this.width&&s+c<this.height){
var q=this.data[s+c][e+b];
q&&this.tiles.drawTile(e*this.tilesize-m,s*this.tilesize-l,q-1,this.tilesize)
}ig.system.context=d;
return j
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
if(this.repeat)var d=
this.width*this.tilesize*ig.system.scale,b=(b%d+d)%d,d=this.height*this.tilesize*ig.system.scale,c=(c%d+d)%d;
var d=Math.max(Math.floor(b/this.chunkSize),0),e=Math.max(Math.floor(c/this.chunkSize),0),f=Math.ceil((b+ig.system.realWidth)/this.chunkSize),g=Math.ceil((c+ig.system.realHeight)/this.chunkSize),m=this.preRenderedChunks[0].length,l=this.preRenderedChunks.length;
this.repeat||(f=Math.min(f,m),g=Math.min(g,l));
for(var j=0;
e<g;
e++){
for(var s=0,q=d;
q<f;
q++){
var z=this.preRenderedChunks[e%l][q%m],
B=-b+q*this.chunkSize-s,A=-c+e*this.chunkSize-j;
ig.system.context.drawImage(z,B,A);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle="#f0f",ig.system.context.strokeRect(B,A,this.chunkSize,this.chunkSize));
this.repeat&&z.width<this.chunkSize&&B+z.width<ig.system.realWidth&&(s+=this.chunkSize-z.width,f++)
}this.repeat&&z.height<this.chunkSize&&A+z.height<ig.system.realHeight&&(j+=this.chunkSize-z.height,g++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),
e=(this.scroll.y/this.tilesize).toInt(),f=this.scroll.x%this.tilesize,g=this.scroll.y%this.tilesize,m=-f-this.tilesize,f=ig.system.width+this.tilesize-f,l=ig.system.height+this.tilesize-g,j=-1,g=-g-this.tilesize;
g<l;
j++,g+=this.tilesize){
var s=j+e;
if(s>=this.height||0>s){
if(!this.repeat)continue;
s=(s%this.height+this.height)%this.height
}for(var q=-1,z=m;
z<f;
q++,z+=this.tilesize){
b=q+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=(b%this.width+this.width)%this.width
}if(b=this.data[s][b])(c=this.anims[b-
1])?c.draw(z,g):this.tiles.drawTile(z,g,b-1,this.tilesize)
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

},f=Math.floor(d.pos.y/this.cellSize),g=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,m=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,l=Math.floor(d.pos.x/this.cellSize);
l<g;
l++)for(var j=f;
j<m;
j++)if(b[l])if(b[l][j]){
for(var s=b[l][j],q=0;
q<s.length;
q++)d.touches(s[q])&&!e[s[q].id]&&(e[s[q].id]=!0,ig.Entity.checkPair(d,s[q]));
s.push(d)
}else b[l][j]=[d];
else b[l]={

},b[l][j]=[d]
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

ig.module("plugins.packer.packer-image-injector").requires("impact.image","impact.animation").defines(function(){
ig.Image.inject({
tintCache:{

},load:function(b){
ig.packer&&ig.packer.isImageInAtlas(this.path)?(this.frameData=ig.packer.getFrameData(this.path),this.width=this.frameData.frame.w,this.height=this.frameData.frame.h,this.loaded=ig.packer.isImageLoadedForPath(this.path),b&&b(this.path,!0)):this.parent(b)
},reload:function(){
ig.packer.isImageInAtlas(this.path)||this.parent()
},resize:function(b){
ig.packer.isImageInAtlas(this.path)?
console.warn("PACKER PLUGIN WARNING! : image.scale is not supported, \nImage path:"+this.path):this.parent(b)
},draw:function(b,c,d,e,f,g,m,l){
if(ig.packer.isImageInAtlas(this.path)){
if(!this.atlasImage&&(this.atlasImage=ig.packer.getAtlasImage(this.path),this.frameData=ig.packer.getFrameData(this.path),this.width=this.frameData.frame.w,this.height=this.frameData.frame.h,!this.atlasImage))return;
f=f?f:this.width;
g=g?g:this.height;
ig.system.context.drawImage(this.atlasImage,(d?d:0)+this.frameData.frame.x,
(e?e:0)+this.frameData.frame.y,f,g,ig.system.getDrawPos(b),ig.system.getDrawPos(c),m?m:f,l?l:g)
}else f=f?f:this.width,g=g?g:this.height,ig.system.context.drawImage(this.data,d?d:0,e?e:0,f,g,ig.system.getDrawPos(b),ig.system.getDrawPos(c),m?m:f,l?l:g);
ig.Image.drawCount++
},drawImage:function(b,c,d,e,f,g,m,l){
b=b?b:0;
c=c?c:0;
2>=arguments.length?this.draw(b,c):4>=arguments.length?(d=d?d:this.width,e=e?e:this.height,this.draw(b,c,0,0,this.width,this.height,d,e)):(d=d?d:this.width,e=e?e:this.height,m=
m?m:this.width,l=l?l:this.height,this.draw(f?f:0,g?g:0,b,c,d,e,m,l))
},drawCtx:function(b,c,d,e,f,g,m,l,j){
if(ig.packer.isImageInAtlas(this.path)){
if(!this.atlasImage&&(this.atlasImage=ig.packer.getAtlasImage(this.path),this.frameData=ig.packer.getFrameData(this.path),this.width=this.frameData.frame.w,this.height=this.frameData.frame.h,!this.atlasImage))return;
g=g?g:this.width;
m=m?m:this.height;
b.drawImage(this.atlasImage,(e?e:0)+this.frameData.frame.x,(f?f:0)+this.frameData.frame.y,g,m,ig.system.getDrawPos(c),
ig.system.getDrawPos(d),l?l:g,j?j:m)
}else g=g?g:this.width,m=m?m:this.height,b.drawImage(this.data,e?e:0,f?f:0,g,m,ig.system.getDrawPos(c),ig.system.getDrawPos(d),l?l:g,j?j:m);
ig.Image.drawCount++
},drawImageCtx:function(b,c,d,e,f,g,m,l,j){
c=c?c:0;
d=d?d:0;
2>=arguments.length?this.drawCtx(b,c,d):5>=arguments.length?(e=e?e:this.width,f=f?f:this.height,this.drawCtx(b,c,d,0,0,this.width,this.height,e,f)):(e=e?e:this.width,f=f?f:this.height,l=l?l:this.width,j=j?j:this.height,this.drawCtx(b,g?g:0,m?m:0,
c,d,e,f,l,j))
},drawTile:function(b,c,d,e,f,g,m){
if(ig.packer.isImageInAtlas(this.path)){
if(this.atlasImage||!(this.atlasImage=ig.packer.getAtlasImage(this.path),this.frameData=ig.packer.getFrameData(this.path),this.width=this.frameData.frame.w,this.height=this.frameData.frame.h,!this.atlasImage)){
f=f?f:e;
var l=Math.floor(e),j=Math.floor(f),s=g?-1:1,q=m?-1:1;
if(g||m)ig.system.context.save(),ig.system.context.scale(s,q);
ig.system.context.drawImage(this.atlasImage,Math.floor(d*e)%this.width+this.frameData.frame.x,
Math.floor(d*e/this.width)*f+this.frameData.frame.y,l,j,ig.system.getDrawPos(b)*s-(g?l:0),ig.system.getDrawPos(c)*q-(m?j:0),l,j);
(g||m)&&ig.system.context.restore();
ig.Image.drawCount++
}
}else this.parent(b,c,d,e,f,g,m)
},drawTileTint:function(b,c,d,e,f,g,m,l){
if(b=this.getTintedImageCanvas(b))if(g=g?g:f,this.loaded&&!(f>this.width||g>this.height)){
var j=ig.system.scale,s=Math.floor(f*j),q=Math.floor(g*j),z=m?-1:1,B=l?-1:1;
if(m||l)ig.system.context.save(),ig.system.context.scale(z,B);
ig.system.context.drawImage(b,
Math.floor(e*f)%this.width*j,Math.floor(e*f/this.width)*g*j,s,q,ig.system.getDrawPos(c)*z-(m?s:0),ig.system.getDrawPos(d)*B-(l?q:0),s,q);
(m||l)&&ig.system.context.restore();
ig.Image.drawCount++
}
},drawTint:function(b,c,d,e,f,g,m,l,j){
if(b=this.getTintedImageCanvas(b))g=g?g:this.width,m=m?m:this.height,ig.system.context.drawImage(b,e?e:0,f?f:0,g,m,ig.system.getDrawPos(c),ig.system.getDrawPos(d),l?l:g,j?j:m),ig.Image.drawCount++
},getTintedImageCanvas:function(b){
if(!this.tintCache[b]){
if(ig.packer.isImageInAtlas(this.path)&&
!this.atlasImage&&(this.atlasImage=ig.packer.getAtlasImage(this.path),this.frameData=ig.packer.getFrameData(this.path),this.width=this.frameData.frame.w,this.height=this.frameData.frame.h,!this.atlasImage))return;
var c=ig.$new("canvas");
c.width=this.width;
c.height=this.height;
this.atlasImage?c.getContext("2d").drawImage(this.atlasImage,this.frameData.frame.x,this.frameData.frame.y,this.width,this.height,0,0,this.width,this.height):c.getContext("2d").drawImage(this.data,0,0,this.width,this.height,
0,0,this.width,this.height);
for(var d=c.getContext("2d"),e=d.getImageData(0,0,this.width,this.height),f=e.data,g,m=f.length,l,j,s,q,z=parseInt(b.substr(1,2),16)/255,B=parseInt(b.substr(3,2),16)/255,A=parseInt(b.substr(5,2),16)/255,E=0;
E<m;
E+=4)g=f[E+3]/255,q=g+1-1*g,l=f[E]/255*g,j=f[E+1]/255*g,s=f[E+2]/255*g,q=255/q,f[E]=(l*z+z*(1-g))*q,f[E+1]=(j*B+B*(1-g))*q,f[E+2]=(s*A+A*(1-g))*q;
d.putImageData(e,0,0);
this.tintCache[b]=c
}return this.tintCache[b]
}
})
});
ig.baked=!0;

ig.module("plugins.packer.packer-animation-injector").requires("impact.image","impact.animation").defines(function(){
ig.Animation.inject({
tint:null,draw:function(b,c){
if(this.tint){
var d=Math.max(this.sheet.width,this.sheet.height);
b>ig.system.width||c>ig.system.height||(0>b+d||0>c+d)||(1!=this.alpha&&(ig.system.context.globalAlpha=this.alpha),0==this.angle?this.sheet.image.drawTileTint(this.tint,b,c,this.tile,this.sheet.width,this.sheet.height,this.flip.x,this.flip.y):(ig.system.context.save(),ig.system.context.translate(ig.system.getDrawPos(b+
this.pivot.x),ig.system.getDrawPos(c+this.pivot.y)),ig.system.context.rotate(this.angle),this.sheet.image.drawTileTint(this.tint,-this.pivot.x,-this.pivot.y,this.tile,this.sheet.width,this.sheet.height,this.flip.x,this.flip.y),ig.system.context.restore()),1!=this.alpha&&(ig.system.context.globalAlpha=1))
}else this.parent(b,c)
}
})
});
ig.baked=!0;

ig.module("plugins.packer.packer-plugin").requires("plugins.packer.packer-image-injector","plugins.packer.packer-animation-injector").defines(function(){
ig.AtlasImage=ig.Class.extend({
init:function(b){
this.path=b
},load:function(b){
this.loadCallback=b||null;
this.data=new Image;
this.data.onload=this.onload.bind(this);
this.data.onerror=this.onerror.bind(this);
this.data.src=ig.prefix+this.path+ig.nocache
},onload:function(){
this.loaded=!0;
ig.packer.refreshImageLoadedStatus();
this.loadCallback&&this.loadCallback(this.path,
!0)
},onerror:function(){
this.error=!0;
this.loadCallback&&this.loadCallback(this.path,!1)
}
});
ig.packer={
textureJson:[],textureAtlas:[],jsonLoadStatus:[],atlasLoadStatus:[],textureExistStatus:[],pathMap:{

},initCallback:null,initPacker:function(b){
if(window.packerplugin&&0<packerplugin.textures.length){
console.log("Packer Plugin 1.1.6 is enabled, loading "+packerplugin.textures.length+" texture atlases...");
ig.packer.initCallback=b;
for(b=0;
b<packerplugin.textures.length;
b++)this.textureExistStatus.push(1);

this.loadAllJson()
}else console.log("Packer Plugin 1.1.6 is disabled, loading individual images..."),b()
},loadAllJson:function(){
for(var b=0;
b<ig.packer.textureExistStatus.length;
b++)1==ig.packer.textureExistStatus[b]&&(ig.packer.textureJson.push(null),ig.packer.textureAtlas.push(null),ig.packer.jsonLoadStatus.push(1),ig.packer.atlasLoadStatus.push(0),ig.packer.textureJson[b]=JSON.parse(window.packerplugin.json[packerplugin.textures[b]]));
ig.packer.onLoadJsonComplete()
},onLoadJsonComplete:function(){
for(var b=
0;
b<ig.packer.textureJson.length;
b++){
var c=ig.packer.textureJson[b],d;
for(d in c.frames)ig.packer.pathMap[d]={
path:d,textureIndex:b
};
c="media/graphics/packed/"+packerplugin.textures[b]+".png";
0<=packerplugin.textures[b].indexOf("big-jpg")&&(c="media/graphics/packed/"+packerplugin.textures[b]+".jpg");
c=new ig.AtlasImage(c);
ig.packer.textureAtlas[b]=c;
ig.addResource(c)
}ig.packer.initCallback()
},isImageInAtlas:function(b){
return Object.hasOwnProperty.call(ig.packer.pathMap,b)?!0:!1
},refreshImageLoadedStatus:function(){
for(var b in ig.Image.cache)if(Object.hasOwnProperty.call(ig.Image.cache,
b)){
var c=ig.Image.cache[b];
ig.packer.isImageInAtlas(c.path)&&(c.loaded=ig.packer.isImageLoadedForPath(c.path))
}
},isImageLoadedForPath:function(b){
return ig.packer.textureAtlas[ig.packer.pathMap[b].textureIndex].loaded?!0:!1
},getAtlasImage:function(b){
b=ig.packer.pathMap[b].textureIndex;
return!ig.packer.textureAtlas[b].loaded?null:ig.packer.textureAtlas[b].data
},getFrameData:function(b){
return ig.packer.textureJson[ig.packer.pathMap[b].textureIndex].frames[b]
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
name:"montserrat",source:"media/fonts/montserrat"
},{
name:"nexabold",source:"media/fonts/bebaneue-regular"
}],init:function(){
this.registerCssFont()
},registerCssFont:function(){
if(0<this.fonts.length){
var b=document.createElement("style");
b.type="text/css";
for(var c="",d=0;
d<this.fonts.length;
d++)var e=this.fonts[d],c=c+("@font-face {
font-family: '"+e.name+"';
src: url('"+e.source+".eot');
src: url('"+
e.source+".eot?#iefix') format('embedded-opentype'),url('"+e.source+".woff2') format('woff2'),url('"+e.source+".woff') format('woff'),url('"+e.source+".ttf') format('truetype'),url('"+e.source+".svg#svgFontName') format('svg')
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
var d=new FontFaceObserver(this.fontInfo.fonts[c].name);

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
var e=c[d].split("=");
if(decodeURIComponent(e[0])==
b)return decodeURIComponent(e[1])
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
actualSize:new Vector2(window.innerWidth,window.innerHeight),actualResolution:new Vector2(1200,
1200)
},mobile:{
actualSize:new Vector2(window.innerWidth,window.innerHeight),actualResolution:new Vector2(1200,1200)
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
}for(var m in this.adsToResize)b=ig.domHandler.getElementById("#"+m),c=ig.domHandler.getElementById("#"+
m+"-Box"),f=(window.innerWidth-this.adsToResize[m]["box-width"])/2+"px",d=(window.innerHeight-this.adsToResize[m]["box-height"])/2+"px",b&&ig.domHandler.css(b,{
width:window.innerWidth,height:window.innerHeight
}),c&&ig.domHandler.css(c,{
left:f,top:d
});
b=ig.domHandler.getElementById("#canvas");
c=ig.domHandler.getOffsets(b);
b=c.left;
c=c.top;
f=Math.min(ig.sizeHandler.scaleRatioMultiplier.x,ig.sizeHandler.scaleRatioMultiplier.y);
for(m in this.dynamicClickableEntityDivs){
d=ig.domHandler.getElementById("#"+
m);
if(ig.ua.mobile){
var g=this.dynamicClickableEntityDivs[m].entity_pos_x,l=this.dynamicClickableEntityDivs[m].entity_pos_y,j=this.dynamicClickableEntityDivs[m].width,e=this.dynamicClickableEntityDivs[m].height;
this.disableStretchToFitOnMobileFlag?(g=Math.floor(b+g*this.scaleRatioMultiplier.x)+"px",l=Math.floor(c+l*this.scaleRatioMultiplier.y)+"px",j=Math.floor(j*this.scaleRatioMultiplier.x)+"px",e=Math.floor(e*this.scaleRatioMultiplier.y)+"px"):(g=Math.floor(g*this.sizeRatio.x)+"px",l=Math.floor(l*
this.sizeRatio.y)+"px",j=Math.floor(j*this.sizeRatio.x)+"px",e=Math.floor(e*this.sizeRatio.y)+"px")
}else g=this.dynamicClickableEntityDivs[m].entity_pos_x,l=this.dynamicClickableEntityDivs[m].entity_pos_y,j=this.dynamicClickableEntityDivs[m].width,e=this.dynamicClickableEntityDivs[m].height,this.enableStretchToFitOnDesktopFlag?(g=Math.floor(g*this.sizeRatio.x)+"px",l=Math.floor(l*this.sizeRatio.y)+"px",j=Math.floor(j*this.sizeRatio.x)+"px",e=Math.floor(e*this.sizeRatio.y)+"px"):(g=Math.floor(b+g*
this.scaleRatioMultiplier.x)+"px",l=Math.floor(c+l*this.scaleRatioMultiplier.y)+"px",j=Math.floor(j*this.scaleRatioMultiplier.x)+"px",e=Math.floor(e*this.scaleRatioMultiplier.y)+"px");
ig.domHandler.css(d,{
"float":"left",position:"absolute",left:g,top:l,width:j,height:e,"z-index":3
});
this.dynamicClickableEntityDivs[m]["font-size"]&&ig.domHandler.css(d,{
"font-size":this.dynamicClickableEntityDivs[m]["font-size"]*f+"px"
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
}catch(m){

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
}catch(l){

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
var m=new XMLHttpRequest;
m.open("GET",
g,!0);
m.responseType="arraybuffer";
m.onload=function(){
this.webaudio.context.decodeAudioData(m.response,function(b){
this.webaudio.buffer=b;
this.webaudio.source_loop={

};
this.bgmPlaying?this.play(null,!0):this.stop()
}.bind(this),function(){
console.log('Error decoding audio "'+g+'".')
})
}.bind(this);
m.send();
if(4==m.readyState&&"undefined"!==typeof Audio){
this.useHTML5Audio=!0;
try{
new Audio
}catch(l){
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
var m=this.audio;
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
}.bind(this),1E3*d+this.playDelay),4===m.readyState||!m.readyState&&navigator.isCocoonJS)m.readyState=4,m.currentTime=b,m.muted=this.muteFlag||m.muted,m.volume=this._volume,setTimeout(function(){
m.play()
},0);
else{
clearTimeout(this._onEndTimer);
this._onEndTimer=null;
var l=function(){
typeof("function"==
this.play)&&(this.play(),m.removeEventListener("canplaythrough",l,!1))
}.bind(this);
m.addEventListener("canplaythrough",l,!1)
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
},click:{
path:"media/audio/click"
},popup:{
path:"media/audio/popup"
},swoosh:{
path:"media/audio/swoosh"
},item1:{
path:"media/audio/item1"
},item2:{
path:"media/audio/item2"
},item3:{
path:"media/audio/item3"
},item4:{
path:"media/audio/item4"
},
item5:{
path:"media/audio/item5"
},ding:{
path:"media/audio/ding"
},hitBook:{
path:"media/audio/hitBook"
},hitGlass:{
path:"media/audio/hitGlass"
},hitMetal:{
path:"media/audio/hitMetal"
},hitPlastic:{
path:"media/audio/hitPlastic"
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
}catch(m){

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
}ig.visibilityHandler.onChange("focus");
try{
ig.soundHandler.unlockWebAudio()
}catch(e){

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
for(var g=b[f],m="undefined"!=typeof g.identifier?g.identifier:"undefined"!=typeof g.pointerId?g.pointerId:1,l=(g.clientX-e.left)/c,g=(g.clientY-e.top)/d,j=0;
j<this.touches.length;
++j)this.touches[j].identifier==m&&this.touches.splice(j,1);
this.touches.push({
x:l,y:g,identifier:m
})
}for(c=0;
c<
this.touches.length;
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
ig.visibilityHandler.onChange("focus");
try{
ig.soundHandler.unlockWebAudio()
}catch(d){

}
},windowMove:function(b){
var c=parseInt(ig.system.canvas.offsetWidth)||ig.system.realWidth,d=parseInt(ig.system.canvas.offsetHeight)||
ig.system.realHeight,c=ig.system.scale*(c/ig.system.realWidth),d=ig.system.scale*(d/ig.system.realHeight),e={
left:0,top:0
};
ig.system.canvas.getBoundingClientRect&&(e=ig.system.canvas.getBoundingClientRect());
if(window.navigator.msPointerEnabled)for(var f="undefined"!=typeof b.identifier?b.identifier:"undefined"!=typeof b.pointerId?b.pointerId:1,g=0;
g<this.touches.length;
++g)if(this.touches[g].identifier==f){
var m=(b.clientY-e.top)/d;
this.touches[g].x=(b.clientX-e.left)/c;
this.touches[g].y=m
}try{
ig.soundHandler.unlockWebAudio()
}catch(l){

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
},getBool:function(b){
return!!this.get(b)
},
isSet:function(b){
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
},getTouchesPos:function(){
return this.multitouch.getTouchesPos()
},checkOverlap:function(b,c,d,e,f){
return b.x>c+e||b.x<c||b.y>d+f||b.y<d?!1:!0
},_supportsLocalStorage:function(){
try{
return localStorage.setItem("test",
"test"),localStorage.removeItem("test"),this.localStorageSupport="localStorage"in window&&null!==window.localStorage
}catch(b){
return this.localStorageSupport
}
},storageIsSet:function(b){
return"function"===typeof this.storage.isSet?this.storage.isSet(b):null
},storageGet:function(b){
return"function"===typeof this.storage.get?this.storage.get(b):null
},storageSet:function(b,c){
return"function"===typeof this.storage.set?this.storage.set(b,c):null
},assert:function(b,c,d){
if(c!==d)throw"actualValue:"+c+" not equal to testValue:"+
d+" at "+b;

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
var c=this.storage.get(this.storageName);
this.sessionData[b]=c[b];
return c[b]
};
ig.Game.prototype.save=function(b,c){
var d=this.storage.get(this.storageName);
d[b]=c;
this.storage.set(this.storageName,d);
this.sessionData[b]=c
}
});
ig.baked=!0;

ig.module("plugins.splash-loader").requires("impact.loader","impact.animation").defines(function(){
ig.SplashLoader=ig.Loader.extend({
tapToStartDivId:"tap-to-start",bgImg:new ig.Image("media/graphics/games/bg-menu.png"),title:new ig.Image("media/graphics/games/title.png"),frameFill:new ig.Image("media/graphics/games/loading-bar.png"),frameBG:new ig.Image("media/graphics/games/loading-bar-bg.png"),tmpScale:1,init:function(b,c){
this.parent(b,c);
this.ctx=ig.system.context;
ig.apiHandler.run("MJSPreroll")
},
end:function(){
this.parent();
this.loaderStatus=this._drawStatus=1;
this.draw();
_SETTINGS.TapToStartAudioUnlock.Enabled?this.tapToStartDiv(function(){
this.loaderStatus=2;
ig.system.setGame(MyGame)
}.bind(this)):(this.loaderStatus=2,ig.system.setGame(MyGame))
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
 font-family: montserrat;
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
},drawCheck:0,draw:function(){
this.getScale();
this._drawStatus+=(this.status-this._drawStatus)/5;
this.drawBg();
this.ctx.save();
var b=ig.responsive.toAnchor(0,200,"center").y;
this.frameBG.drawImage(0.5*(ig.system.width-this.frameBG.width),b,this.frameBG.width,this.frameBG.height);
0>=this._drawStatus?
this._drawStatus:1<this._drawStatus&&(this._drawStatus=1);
var c=this._drawStatus*this.frameFill.width,d=this.frameFill.height;
!(0>=c)&&!(0>=d)&&(this.frameFill.drawImage(0,0,c,d,0.5*(ig.system.width-this.frameFill.width),b+(this.frameBG.height-this.frameFill.height)/2,c,d),this.ctx.restore(),ig.system.context.save(),ig.system.context.font="27px nexabold",ig.system.context.fillText("preload nexabold",-100,-100),ig.system.context.restore(),this.drawVersion())
},drawBg:function(){
var b=this.bgImg.width,
c=this.bgImg.height;
this.bgImg.width<ig.responsive.width&&(b=ig.responsive.width,c=ig.responsive.width/this.bgImg.width*this.bgImg.height);
c<ig.responsive.height&&(b*=ig.responsive.height/c,c=ig.responsive.height);
this.ctx.save();
this.bgImg.drawImage((ig.responsive.width-b)/2,(ig.responsive.height-c)/2,b,c);
this.ctx.restore();
this.ctx.save();
this.ctx.scale(this.tmpScale,this.tmpScale);
b=ig.responsive.toAnchor(0,0,"center");
this.title.draw(b.x-this.title.width/2,b.y-this.title.height+100);
this.ctx.restore()
},
getScale:function(){
this.tmpScale=1
},drawVersion:function(){
if("undefined"!==typeof _SETTINGS.Versioning&&null!==_SETTINGS.Versioning&&_SETTINGS.Versioning.DrawVersion){
var b=ig.system.context;
fontSize=_SETTINGS.Versioning.FontSize;
fontFamily=_SETTINGS.Versioning.FontFamily;
fillStyle=_SETTINGS.Versioning.FillStyle;
b.save();
b.textBaseline="bottom";
b.textAlign="left";
b.font=fontSize+" "+fontFamily||"10px Arial";
b.fillStyle=fillStyle||"#ffffff";
b.fillText("v"+_SETTINGS.Versioning.Version+"+build."+_SETTINGS.Versioning.Build,
10,ig.system.height-10);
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

},g={

},m={

},l=0,j=!1,s=!1,q=!1;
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
l=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
s=!0;
j=new ig.Timer;
for(var d in c)this.initEnd(d,c,g);
for(d in g)this.initStart(d,g,b,f),this.initDelta(d,m,b,g)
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
if(!s)return!1;
if(this.delay){
if(j.delta()<this.delay)return;
this.delay=0;
j.reset()
}if(this.paused||this.complete)return!1;
var c=(j.delta()+l)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in m)this.propUpdate(property,b,f,m,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
q&&q.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in f)this.propSet(property,f,b);
l=0;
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
for(property in g)this.initDelta(property,m,b,g);
l=0;
j.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
j&&j.delta&&(l+=j.delta())
};
this.resume=function(){
this.paused=
!1;
j&&j.reset&&j.reset()
};
this.stop=function(b){
b&&(this.loop=this.complete=this.paused=!1,l+=d,this.update());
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
var g=this._valuesStart[d]||0,m=this._valuesEnd[d];
m instanceof Array?this._object[d]=this._interpolationFunction(m,f):("string"===typeof m&&(m="+"===m.charAt(0)||"-"===m.charAt(0)?g+parseFloat(m):parseFloat(m)),"number"===typeof m&&
(this._object[d]=g+(m-g)*f))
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
var e=b.length-1,f=e*d,g=Math.floor(f),m=ig.Tween.Interpolation.Utils.Linear;
return 0>d?m(b[0],b[1],f):
1<d?m(b[e],b[e-1],e-f):m(b[g],b[g+1>e?e:g+1],f-g)
},Bezier:function(b,d){
for(var e=0,f=b.length-1,g=Math.pow,m=ig.Tween.Interpolation.Utils.Bernstein,l=0;
l<=f;
l++)e+=g(1-d,f-l)*g(d,l)*b[l]*m(f,l);
return e
},CatmullRom:function(b,d){
var e=b.length-1,f=e*d,g=Math.floor(f),m=ig.Tween.Interpolation.Utils.CatmullRom;
return b[0]===b[e]?(0>d&&(g=Math.floor(f=e*(1+d))),m(b[(g-1+e)%e],b[g],b[(g+1)%e],b[(g+2)%e],f-g)):0>d?b[0]-(m(b[0],b[0],b[1],b[1],-f)-b[0]):1<d?b[e]-(m(b[e],b[e],b[e-1],b[e-1],f-e)-b[e]):m(b[g?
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
var m=g*g;
return(2*d-2*e+b+f)*g*m+(-3*d+3*e-2*b-f)*m+b*g+d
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
var d=Math.min(ig.sizeHandler.scaleRatioMultiplier.x,ig.sizeHandler.scaleRatioMultiplier.y),e=ig.domHandler.getElementById("#"+c),f=b[c].entity_pos_x,g=b[c].entity_pos_y,m=b[c].width,l=b[c].height,j=ig.domHandler.getElementById("#canvas"),s=ig.domHandler.getOffsets(j);
ig.ua.mobile?(j=s.left,
s=s.top,ig.sizeHandler.disableStretchToFitOnMobileFlag?(f=Math.floor(j+f*ig.sizeHandler.scaleRatioMultiplier.x)+"px",g=Math.floor(s+g*ig.sizeHandler.scaleRatioMultiplier.y)+"px",m=Math.floor(m*ig.sizeHandler.scaleRatioMultiplier.x)+"px",l=Math.floor(l*ig.sizeHandler.scaleRatioMultiplier.y)+"px"):(f=Math.floor(f*ig.sizeHandler.sizeRatio.x)+"px",g=Math.floor(g*ig.sizeHandler.sizeRatio.y)+"px",m=Math.floor(m*ig.sizeHandler.sizeRatio.x)+"px",l=Math.floor(l*ig.sizeHandler.sizeRatio.y)+"px")):(j=s.left,
s=s.top,f=Math.floor(j+f*d)+"px",g=Math.floor(s+g*d)+"px",m=Math.floor(m*d)+"px",l=Math.floor(l*d)+"px");
ig.domHandler.css(e,{
"float":"left",position:"absolute",left:f,top:g,width:m,height:l,"z-index":3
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
},update:function(b,c){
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
var g=ig.domHandler.getElementById("#canvas"),g=ig.domHandler.getOffsets(g),m=g.left,l=g.top;
console.log(g.left);
ig.sizeHandler.disableStretchToFitOnMobileFlag?(g=Math.floor(m+this.pos.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px",l=Math.floor(l+this.pos.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px",m=Math.floor(this.size.x*ig.sizeHandler.scaleRatioMultiplier.x)+
"px",c=Math.floor(this.size.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px"):(g=Math.floor(this.pos.x*ig.sizeHandler.sizeRatio.x)+"px",l=Math.floor(this.pos.y*ig.sizeHandler.sizeRatio.y)+"px",m=Math.floor(this.size.x*ig.sizeHandler.sizeRatio.x)+"px",c=Math.floor(this.size.y*ig.sizeHandler.sizeRatio.y)+"px")
}else g=ig.domHandler.getElementById("#canvas"),g=ig.domHandler.getOffsets(g),m=g.left,l=g.top,ig.sizeHandler.enableStretchToFitOnDesktopFlag?(g=Math.floor(m+this.pos.x*ig.sizeHandler.sizeRatio.x)+
"px",l=Math.floor(l+this.pos.y*ig.sizeHandler.sizeRatio.y)+"px",m=Math.floor(this.size.x*ig.sizeHandler.sizeRatio.x)+"px",c=Math.floor(this.size.y*ig.sizeHandler.sizeRatio.y)+"px"):(g=Math.floor(m+this.pos.x*c)+"px",l=Math.floor(l+this.pos.y*c)+"px",m=Math.floor(this.size.x*c)+"px",c=Math.floor(this.size.y*c)+"px");
ig.domHandler.css(d,{
"float":"left",position:"absolute",left:g,top:l,width:m,height:c,"z-index":3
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
ig.baked=!0;

ig.module("plugins.responsive.responsive-utils").requires("impact.system").defines(function(){
ig.responsive={
width:0,height:0,halfWidth:0,halfHeight:0,originalWidth:0,originalHeight:0,fillScale:1,scaleX:1,scaleY:1,toAnchor:function(b,c,d){
switch(d){
case "top-left":case "left-top":return this.toAnchorTopLeft(b,c);
case "top-center":case "center-top":case "top":return this.toAnchorTopCenter(b,c);
case "top-right":case "right-top":return this.toAnchorTopRight(b,c);
case "left-middle":case "middle-left":case "left":return this.toAnchorLeftMiddle(b,
c);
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
},drawScaledImage:function(b,c,d,e,f,g,m){
g||(g=0);
m||(m=0);
var l=ig.system.context;
l.save();
l.translate(c,d);
(1!=e||1!=f)&&l.scale(e,f);
b.draw(-b.width*g,-b.height*m);
l.restore()
},fillImage:function(b){
var c=ig.responsive.toAnchor(0,0,"center-middle"),d=ig.responsive.fillScale;
ig.responsive.drawScaledImage(b,
c.x,c.y,d,d,0.5,0.5)
},fillImageScaled:function(b){
ig.system.context.drawImage(b.data,0,0,b.width,b.height,0,0,ig.system.width,ig.system.height)
},drawImage:function(b,c,d,e){
c=ig.responsive.toAnchor(c,d,e);
b.draw(c.x,c.y)
}
}
});
ig.baked=!0;

ig.module("plugins.responsive.responsive-plugin").requires("impact.system","impact.game","impact.entity","plugins.handlers.size-handler","plugins.responsive.responsive-utils").defines(function(){
ig.SizeHandler.inject({
sizeCalcs:function(){
this.originalResolution||(this.originalResolution=new Vector2(this.desktop.actualResolution.x,this.desktop.actualResolution.y),ig.responsive.originalWidth=this.desktop.actualResolution.x,ig.responsive.originalHeight=this.desktop.actualResolution.y);
var b=window.innerWidth,
c=window.innerHeight,d=b/c,e=this.originalResolution.x/this.originalResolution.y,f=0,g=0;
this.windowSize=new Vector2(b,c);
d<e?(f=this.originalResolution.x,g=f/d,ig.responsive.scaleX=1,ig.responsive.scaleY=g/this.originalResolution.y):(g=this.originalResolution.y,f=g*d,ig.responsive.scaleX=f/this.originalResolution.x,ig.responsive.scaleY=1);
this.scaleRatioMultiplier=new Vector2(b/f,c/g);
this.desktop.actualResolution=new Vector2(f,g);
this.mobile.actualResolution=new Vector2(f,g);
this.desktop.actualSize=
new Vector2(b,c);
this.mobile.actualSize=new Vector2(b,c);
ig.responsive.width=f;
ig.responsive.height=g;
ig.responsive.halfWidth=f/2;
ig.responsive.halfHeight=g/2;
ig.responsive.fillScale=Math.max(ig.responsive.scaleX,ig.responsive.scaleY);
this.canvasPosCal()
},canvasPosCal:function(){
if(ig.system&&ig.game){
ig.game.screen.x=(ig.responsive.originalWidth-ig.responsive.width)/2;
ig.game.screen.y=(ig.responsive.originalHeight-ig.responsive.height)/2;
for(var b=0,c=ig.game.entities.length;
b<c;
b++){
var d=ig.game.entities[b];

d&&"function"===typeof d.repos&&d.repos()
}
}
},resizeLayers:function(){
ig.system.resize(ig.sizeHandler.desktop.actualResolution.x,ig.sizeHandler.desktop.actualResolution.y);
for(var b=0;
b<this.coreDivsToResize.length;
b++){
var c=ig.domHandler.getElementById(this.coreDivsToResize[b]),d=Math.floor(ig.sizeHandler.windowSize.x/2-ig.sizeHandler.desktop.actualSize.x/2),e=Math.floor(ig.sizeHandler.windowSize.y/2-ig.sizeHandler.desktop.actualSize.y/2);
0>d&&(d=0);
0>e&&(e=0);
ig.domHandler.resizeOffset(c,Math.floor(ig.sizeHandler.desktop.actualSize.x),
Math.floor(ig.sizeHandler.desktop.actualSize.y),d,e)
}for(var f in this.adsToResize)b=ig.domHandler.getElementById("#"+f),c=ig.domHandler.getElementById("#"+f+"-Box"),d=(window.innerWidth-this.adsToResize[f]["box-width"])/2+"px",e=(window.innerHeight-this.adsToResize[f]["box-height"])/2+"px",b&&ig.domHandler.css(b,{
width:window.innerWidth,height:window.innerHeight
}),c&&ig.domHandler.css(c,{
left:d,top:e
});
b=ig.domHandler.getElementById("#canvas");
c=ig.domHandler.getOffsets(b);
b=c.left;
c=c.top;
d=Math.min(ig.sizeHandler.scaleRatioMultiplier.x,
ig.sizeHandler.scaleRatioMultiplier.y);
for(f in this.dynamicClickableEntityDivs)e=ig.domHandler.getElementById("#"+f),ig.domHandler.css(e,{
"float":"left",position:"absolute",left:Math.floor(b+this.dynamicClickableEntityDivs[f].entity_pos_x*this.scaleRatioMultiplier.x)+"px",top:Math.floor(c+this.dynamicClickableEntityDivs[f].entity_pos_y*this.scaleRatioMultiplier.y)+"px",width:Math.floor(this.dynamicClickableEntityDivs[f].width*this.scaleRatioMultiplier.x)+"px",height:Math.floor(this.dynamicClickableEntityDivs[f].height*
this.scaleRatioMultiplier.y)+"px","z-index":3
}),this.dynamicClickableEntityDivs[f]["font-size"]&&ig.domHandler.css(e,{
"font-size":this.dynamicClickableEntityDivs[f]["font-size"]*d+"px"
});
$("#ajaxbar").width(this.windowSize.x);
$("#ajaxbar").height(this.windowSize.y)
},reorient:function(){
this.isPortrait=window.innerWidth/window.innerHeight<this.originalResolution.x/this.originalResolution.y?!0:!1;
ig.ua.mobile?(this.resize(),this.resizeAds()):this.resize();
ig.loader&&1==ig.loader.loaderStatus&&ig.loader.draw();

ig.game&&(ig.game.update(),ig.game.draw())
},resizeBabylon:function(){
var b=window.innerWidth,c=window.innerHeight,d=b/c,e=ig.responsive.originalWidth,f=ig.responsive.originalHeight,g=e/f,m=Math.max(e,f);
ig.ua.mobile&&(m=640);
minSize=Math.min(e,f);
d>g?(c>f&&(c=f),b=Math.floor(window.innerWidth/window.innerHeight*c),b>m&&(b=m),c=Math.floor(window.innerHeight/window.innerWidth*b)):(b>e&&(b=e),c=Math.floor(window.innerHeight/window.innerWidth*b),c>m&&(c=m),b=Math.floor(window.innerWidth/window.innerHeight*
c));
e=d=1;
window.innerWidth>m&&(d=window.innerWidth/m);
window.innerHeight>m&&(e=window.innerHeight/m);
wgl.system.engine.setSize(b,c);
wgl.system.engine.resize();
wgl.system.engine.setHardwareScalingLevel(Math.max(d,e));
ig.gameScene.zoomFactor=1;
ig.ua.mobile&&minSize<m&&(ig.gameScene.zoomFactor=m/minSize);
ig.wglW=b;
ig.wglH=c;
ig.wglInnerW=window.innerWidth;
ig.wglInnerH=window.innerHeight;
console.log("babylon renderSize : ",wgl.system.engine.getRenderWidth(),wgl.system.engine.getRenderHeight(),"hwScalingLevel : ",
wgl.system.engine.getHardwareScalingLevel())
}
});
ig.Entity.inject({
init:function(b,c,d){
this.parent(b,c,d);
this.anchorType="none";
this.anchoredPositionX=b;
this.anchoredPositionY=c
},setAnchoredPosition:function(b,c,d){
d||(d="default");
this.anchorType=d;
this.anchoredPositionX=b;
this.anchoredPositionY=c
},update:function(){
this.parent();
if(""!=this.anchorType&&"none"!=this.anchorType){
var b=ig.responsive.toAnchor(this.anchoredPositionX,this.anchoredPositionY,this.anchorType);
this.pos.x=b.x+ig.game.screen.x;

this.pos.y=b.y+ig.game.screen.y
}
}
});
ig.Game.inject({
loadLevel:function(b){
this.entities=[];
this.namedEntities={

};
for(var c=0;
c<b.entities.length;
c++){
var d=b.entities[c];
this.spawnEntity(d.type,d.x,d.y,d.settings)
}this.sortEntities();
for(c=0;
c<this.entities.length;
c++)this.entities[c].ready()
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
var g=window.innerHeight/mobileHeight,m=window.innerWidth/
mobileWidth;
f.css("left",this.pos.x*m);
f.css("top",this.pos.y*g);
f.css("width",this.size.x*m);
f.css("height",this.size.y*g)
}else g=w/2-destW/2,m=h/2-destH/2,console.log(g,m),f.css("left",g+this.pos.x*multiplier),f.css("top",m+this.pos.y*multiplier),f.css("width",this.size.x*multiplier),f.css("height",this.size.y*multiplier);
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
},update2:function(b,c,d,e){
this.pos.x==b&&this.pos.y==c||(this.pos.x=b,this.pos.y=c,ig.sizeHandler.dynamicClickableEntityDivs[this.identifier]={

},ig.sizeHandler.dynamicClickableEntityDivs[this.identifier].width=d,ig.sizeHandler.dynamicClickableEntityDivs[this.identifier].height=e,ig.sizeHandler.dynamicClickableEntityDivs[this.identifier].entity_pos_x=b,ig.sizeHandler.dynamicClickableEntityDivs[this.identifier].entity_pos_y=
c,ig.sizeHandler.resize())
},createClickableOutboundLayer:function(b,c,d,e){
var f=ig.domHandler.create("div");
ig.domHandler.attr(f,"id",b);
var g=ig.domHandler.create("a");
ig.domHandler.addEvent(f,"mousedown",function(b){
b.preventDefault()
});
e?(ig.domHandler.attr(g,"href",c),ig.domHandler.attr(g,"target","_blank")):ig.domHandler.attr(g,"href",c);
c=ig.domHandler.create("img");
ig.domHandler.css(c,{
width:"100%",height:"100%"
});
ig.domHandler.attr(c,"src",d);
d=Math.min(ig.sizeHandler.scaleRatioMultiplier.x,
ig.sizeHandler.scaleRatioMultiplier.y);
if(ig.ua.mobile){
e=ig.domHandler.getElementById("#canvas");
e=ig.domHandler.getOffsets(e);
var m=e.left,l=e.top;
console.log(e.left);
ig.sizeHandler.disableStretchToFitOnMobileFlag?(e=Math.floor(m+this.pos.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px",l=Math.floor(l+this.pos.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px",m=Math.floor(this.size.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px",d=Math.floor(this.size.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px"):(e=Math.floor(this.pos.x*
ig.sizeHandler.sizeRatio.x)+"px",l=Math.floor(this.pos.y*ig.sizeHandler.sizeRatio.y)+"px",m=Math.floor(this.size.x*ig.sizeHandler.sizeRatio.x)+"px",d=Math.floor(this.size.y*ig.sizeHandler.sizeRatio.y)+"px")
}else e=ig.domHandler.getElementById("#canvas"),e=ig.domHandler.getOffsets(e),m=e.left,l=e.top,ig.sizeHandler.enableStretchToFitOnDesktopFlag?(e=Math.floor(m+this.pos.x*ig.sizeHandler.sizeRatio.x)+"px",l=Math.floor(l+this.pos.y*ig.sizeHandler.sizeRatio.y)+"px",m=Math.floor(this.size.x*ig.sizeHandler.sizeRatio.x)+
"px",d=Math.floor(this.size.y*ig.sizeHandler.sizeRatio.y)+"px"):(e=Math.floor(m+this.pos.x*d)+"px",l=Math.floor(l+this.pos.y*d)+"px",m=Math.floor(this.size.x*d)+"px",d=Math.floor(this.size.y*d)+"px");
ig.domHandler.css(f,{
"float":"left",position:"absolute",left:e,top:l,width:m,height:d,"z-index":3
});
ig.domHandler.addEvent(f,"mousemove",ig.input.mousemove.bind(ig.input),!1);
ig.domHandler.appendChild(g,c);
ig.domHandler.appendChild(f,g);
ig.domHandler.appendToBody(f);
ig.sizeHandler.dynamicClickableEntityDivs[b]=
{

};
ig.sizeHandler.dynamicClickableEntityDivs[b].width=this.size.x;
ig.sizeHandler.dynamicClickableEntityDivs[b].height=this.size.y;
ig.sizeHandler.dynamicClickableEntityDivs[b].entity_pos_x=this.pos.x;
ig.sizeHandler.dynamicClickableEntityDivs[b].entity_pos_y=this.pos.y
},show:function(){
document.getElementById("more-games").style.visibility="visible"
},hide:function(){
document.getElementById("more-games").style.visibility="hidden"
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
this.pos=ig.game.io.getClickPos();
this.pos.x+=ig.game.screen.x;
this.pos.y+=ig.game.screen.y;
this.pos.x-=0.5*this.size.x;
this.pos.y-=0.5*this.size.y
},update:function(){
this.parent();
this.refreshPos();
var b=null,c=-1;
for(a=this.objectArray.length-1;
-1<a;
a--)this.objectArray[a].zIndex>c&&(c=this.objectArray[a].zIndex,b=this.objectArray[a]);

if(null!=b)null!=this.hoveringItem?this.hoveringItem!=b&&("function"==typeof this.hoveringItem.leave&&this.hoveringItem.leave(),"function"==typeof b.over&&b.over()):"function"==typeof b.over&&b.over(),this.hoveringItem=b,this.clickObject(b),this.objectArray=[];
else if(null!=this.hoveringItem&&"function"==typeof this.hoveringItem.leave&&(this.hoveringItem.leave(),this.hoveringItem=null),this.isReleased){
for(b=0;
b<this.clickedObjectList.length;
b++)c=this.clickedObjectList[b],"function"==typeof c.releasedOutside&&
c.releasedOutside();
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
var g=w/2-destW/2,m=h/
2-destH/2;
w==mobileWidth?($("#"+f.id).css("left",this.pos.x),$("#"+f.id).css("top",this.pos.y)):($("#"+f.id).css("left",g+this.pos.x*multiplier),$("#"+f.id).css("top",m+this.pos.y*multiplier));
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
var Box2D={
SCALE:0.1
};

(function(b,c){
function d(){

}!(Object.prototype.defineProperty instanceof Function)&&Object.prototype.__defineGetter__ instanceof Function&&Object.prototype.__defineSetter__ instanceof Function&&(Object.defineProperty=function(b,c,d){
d.get instanceof Function&&b.__defineGetter__(c,d.get);
d.set instanceof Function&&b.__defineSetter__(c,d.set)
});
b.inherit=function(b,c){
d.prototype=c.prototype;
b.prototype=new d;
b.prototype.constructor=b
};
b.generateCallback=function(b,c){
return function(){
c.apply(b,arguments)
}
};

b.NVector=function(b){
b===c&&(b=0);
for(var d=Array(b||0),g=0;
g<b;
++g)d[g]=0;
return d
};
b.is=function(b,d){
return null===b?!1:d instanceof Function&&b instanceof d||b.constructor.__implements!=c&&b.constructor.__implements[d]?!0:!1
};
b.parseUInt=function(b){
return Math.abs(parseInt(b))
}
})(Box2D);
var Vector=Array,Vector_a2j_Number=Box2D.NVector;
"undefined"===typeof Box2D&&(Box2D={

});
"undefined"===typeof Box2D.Collision&&(Box2D.Collision={

});

"undefined"===typeof Box2D.Collision.Shapes&&(Box2D.Collision.Shapes={

});
"undefined"===typeof Box2D.Common&&(Box2D.Common={

});
"undefined"===typeof Box2D.Common.Math&&(Box2D.Common.Math={

});
"undefined"===typeof Box2D.Dynamics&&(Box2D.Dynamics={

});
"undefined"===typeof Box2D.Dynamics.Contacts&&(Box2D.Dynamics.Contacts={

});
"undefined"===typeof Box2D.Dynamics.Controllers&&(Box2D.Dynamics.Controllers={

});
"undefined"===typeof Box2D.Dynamics.Joints&&(Box2D.Dynamics.Joints={

});

(function(){
function b(){
b.b2AABB.apply(this,arguments)
}function c(){
c.b2Bound.apply(this,arguments)
}function d(){
d.b2BoundValues.apply(this,arguments);
this.constructor===d&&this.b2BoundValues.apply(this,arguments)
}function e(){
e.b2Collision.apply(this,arguments)
}function f(){
f.b2ContactID.apply(this,arguments);
this.constructor===f&&this.b2ContactID.apply(this,arguments)
}function g(){
g.b2ContactPoint.apply(this,arguments)
}function m(){
m.b2Distance.apply(this,arguments)
}function l(){
l.b2DistanceInput.apply(this,
arguments)
}function j(){
j.b2DistanceOutput.apply(this,arguments)
}function s(){
s.b2DistanceProxy.apply(this,arguments)
}function q(){
q.b2DynamicTree.apply(this,arguments);
this.constructor===q&&this.b2DynamicTree.apply(this,arguments)
}function z(){
z.b2DynamicTreeBroadPhase.apply(this,arguments)
}function B(){
B.b2DynamicTreeNode.apply(this,arguments)
}function A(){
A.b2DynamicTreePair.apply(this,arguments)
}function E(){
E.b2Manifold.apply(this,arguments);
this.constructor===E&&this.b2Manifold.apply(this,arguments)
}
function D(){
D.b2ManifoldPoint.apply(this,arguments);
this.constructor===D&&this.b2ManifoldPoint.apply(this,arguments)
}function x(){
x.b2Point.apply(this,arguments)
}function J(){
J.b2RayCastInput.apply(this,arguments);
this.constructor===J&&this.b2RayCastInput.apply(this,arguments)
}function H(){
H.b2RayCastOutput.apply(this,arguments)
}function O(){
O.b2Segment.apply(this,arguments)
}function P(){
P.b2SeparationFunction.apply(this,arguments)
}function R(){
R.b2Simplex.apply(this,arguments);
this.constructor===
R&&this.b2Simplex.apply(this,arguments)
}function C(){
C.b2SimplexCache.apply(this,arguments)
}function ba(){
ba.b2SimplexVertex.apply(this,arguments)
}function M(){
M.b2TimeOfImpact.apply(this,arguments)
}function Q(){
Q.b2TOIInput.apply(this,arguments)
}function Z(){
Z.b2WorldManifold.apply(this,arguments);
this.constructor===Z&&this.b2WorldManifold.apply(this,arguments)
}function T(){
T.ClipVertex.apply(this,arguments)
}function r(){
r.Features.apply(this,arguments)
}function y(){
y.b2CircleShape.apply(this,arguments);

this.constructor===y&&this.b2CircleShape.apply(this,arguments)
}function G(){
G.b2EdgeChainDef.apply(this,arguments);
this.constructor===G&&this.b2EdgeChainDef.apply(this,arguments)
}function F(){
F.b2EdgeShape.apply(this,arguments);
this.constructor===F&&this.b2EdgeShape.apply(this,arguments)
}function N(){
N.b2MassData.apply(this,arguments)
}function V(){
V.b2PolygonShape.apply(this,arguments);
this.constructor===V&&this.b2PolygonShape.apply(this,arguments)
}function I(){
I.b2Shape.apply(this,arguments);
this.constructor===
I&&this.b2Shape.apply(this,arguments)
}function n(){
n.b2Color.apply(this,arguments);
this.constructor===n&&this.b2Color.apply(this,arguments)
}function t(){
t.b2Settings.apply(this,arguments)
}function L(){
L.b2Mat22.apply(this,arguments);
this.constructor===L&&this.b2Mat22.apply(this,arguments)
}function u(){
u.b2Mat33.apply(this,arguments);
this.constructor===u&&this.b2Mat33.apply(this,arguments)
}function K(){
K.b2Math.apply(this,arguments)
}function oa(){
oa.b2Sweep.apply(this,arguments)
}function da(){
da.b2Transform.apply(this,
arguments);
this.constructor===da&&this.b2Transform.apply(this,arguments)
}function xa(){
xa.b2Vec2.apply(this,arguments);
this.constructor===xa&&this.b2Vec2.apply(this,arguments)
}function pa(){
pa.b2Vec3.apply(this,arguments);
this.constructor===pa&&this.b2Vec3.apply(this,arguments)
}function la(){
la.b2Body.apply(this,arguments);
this.constructor===la&&this.b2Body.apply(this,arguments)
}function ga(){
ga.b2BodyDef.apply(this,arguments);
this.constructor===ga&&this.b2BodyDef.apply(this,arguments)
}function ta(){
ta.b2ContactFilter.apply(this,
arguments)
}function X(){
X.b2ContactImpulse.apply(this,arguments)
}function Db(){
Db.b2ContactListener.apply(this,arguments)
}function ya(){
ya.b2ContactManager.apply(this,arguments);
this.constructor===ya&&this.b2ContactManager.apply(this,arguments)
}function ab(){
ab.b2DebugDraw.apply(this,arguments);
this.constructor===ab&&this.b2DebugDraw.apply(this,arguments)
}function cb(){
cb.b2DestructionListener.apply(this,arguments)
}function Ja(){
Ja.b2FilterData.apply(this,arguments)
}function Ka(){
Ka.b2Fixture.apply(this,
arguments);
this.constructor===Ka&&this.b2Fixture.apply(this,arguments)
}function db(){
db.b2FixtureDef.apply(this,arguments);
this.constructor===db&&this.b2FixtureDef.apply(this,arguments)
}function La(){
La.b2Island.apply(this,arguments);
this.constructor===La&&this.b2Island.apply(this,arguments)
}function nb(){
nb.b2TimeStep.apply(this,arguments)
}function ob(){
ob.b2World.apply(this,arguments);
this.constructor===ob&&this.b2World.apply(this,arguments)
}function ca(){
ca.b2CircleContact.apply(this,arguments)
}
function p(){
p.b2Contact.apply(this,arguments);
this.constructor===p&&this.b2Contact.apply(this,arguments)
}function pb(){
pb.b2ContactConstraint.apply(this,arguments);
this.constructor===pb&&this.b2ContactConstraint.apply(this,arguments)
}function Eb(){
Eb.b2ContactConstraintPoint.apply(this,arguments)
}function Fb(){
Fb.b2ContactEdge.apply(this,arguments)
}function qb(){
qb.b2ContactFactory.apply(this,arguments);
this.constructor===qb&&this.b2ContactFactory.apply(this,arguments)
}function za(){
za.b2ContactRegister.apply(this,
arguments)
}function eb(){
eb.b2ContactResult.apply(this,arguments)
}function aa(){
aa.b2ContactSolver.apply(this,arguments);
this.constructor===aa&&this.b2ContactSolver.apply(this,arguments)
}function hb(){
hb.b2EdgeAndCircleContact.apply(this,arguments)
}function ma(){
ma.b2NullContact.apply(this,arguments);
this.constructor===ma&&this.b2NullContact.apply(this,arguments)
}function qa(){
qa.b2PolyAndCircleContact.apply(this,arguments)
}function ib(){
ib.b2PolyAndEdgeContact.apply(this,arguments)
}function sb(){
sb.b2PolygonContact.apply(this,
arguments)
}function tb(){
tb.b2PositionSolverManifold.apply(this,arguments);
this.constructor===tb&&this.b2PositionSolverManifold.apply(this,arguments)
}function Ib(){
Ib.b2BuoyancyController.apply(this,arguments)
}function ub(){
ub.b2ConstantAccelController.apply(this,arguments)
}function Ca(){
Ca.b2ConstantForceController.apply(this,arguments)
}function fb(){
fb.b2Controller.apply(this,arguments)
}function vb(){
vb.b2ControllerEdge.apply(this,arguments)
}function Ta(){
Ta.b2GravityController.apply(this,arguments)
}
function Ua(){
Ua.b2TensorDampingController.apply(this,arguments)
}function Va(){
Va.b2DistanceJoint.apply(this,arguments);
this.constructor===Va&&this.b2DistanceJoint.apply(this,arguments)
}function Oa(){
Oa.b2DistanceJointDef.apply(this,arguments);
this.constructor===Oa&&this.b2DistanceJointDef.apply(this,arguments)
}function Wa(){
Wa.b2FrictionJoint.apply(this,arguments);
this.constructor===Wa&&this.b2FrictionJoint.apply(this,arguments)
}function Ya(){
Ya.b2FrictionJointDef.apply(this,arguments);
this.constructor===
Ya&&this.b2FrictionJointDef.apply(this,arguments)
}function Ea(){
Ea.b2GearJoint.apply(this,arguments);
this.constructor===Ea&&this.b2GearJoint.apply(this,arguments)
}function ea(){
ea.b2GearJointDef.apply(this,arguments);
this.constructor===ea&&this.b2GearJointDef.apply(this,arguments)
}function W(){
W.b2Jacobian.apply(this,arguments)
}function Qa(){
Qa.b2Joint.apply(this,arguments);
this.constructor===Qa&&this.b2Joint.apply(this,arguments)
}function jb(){
jb.b2JointDef.apply(this,arguments);
this.constructor===
jb&&this.b2JointDef.apply(this,arguments)
}function Na(){
Na.b2JointEdge.apply(this,arguments)
}function Za(){
Za.b2LineJoint.apply(this,arguments);
this.constructor===Za&&this.b2LineJoint.apply(this,arguments)
}function gb(){
gb.b2LineJointDef.apply(this,arguments);
this.constructor===gb&&this.b2LineJointDef.apply(this,arguments)
}function Pa(){
Pa.b2MouseJoint.apply(this,arguments);
this.constructor===Pa&&this.b2MouseJoint.apply(this,arguments)
}function wa(){
wa.b2MouseJointDef.apply(this,arguments);
this.constructor===
wa&&this.b2MouseJointDef.apply(this,arguments)
}function Fa(){
Fa.b2PrismaticJoint.apply(this,arguments);
this.constructor===Fa&&this.b2PrismaticJoint.apply(this,arguments)
}function va(){
va.b2PrismaticJointDef.apply(this,arguments);
this.constructor===va&&this.b2PrismaticJointDef.apply(this,arguments)
}function Y(){
Y.b2PulleyJoint.apply(this,arguments);
this.constructor===Y&&this.b2PulleyJoint.apply(this,arguments)
}function ka(){
ka.b2PulleyJointDef.apply(this,arguments);
this.constructor===ka&&this.b2PulleyJointDef.apply(this,
arguments)
}function ja(){
ja.b2RevoluteJoint.apply(this,arguments);
this.constructor===ja&&this.b2RevoluteJoint.apply(this,arguments)
}function ha(){
ha.b2RevoluteJointDef.apply(this,arguments);
this.constructor===ha&&this.b2RevoluteJointDef.apply(this,arguments)
}function Aa(){
Aa.b2WeldJoint.apply(this,arguments);
this.constructor===Aa&&this.b2WeldJoint.apply(this,arguments)
}function Ra(){
Ra.b2WeldJointDef.apply(this,arguments);
this.constructor===Ra&&this.b2WeldJointDef.apply(this,arguments)
}Box2D.Collision.IBroadPhase=
"Box2D.Collision.IBroadPhase";
Box2D.Collision.b2AABB=b;
Box2D.Collision.b2Bound=c;
Box2D.Collision.b2BoundValues=d;
Box2D.Collision.b2Collision=e;
Box2D.Collision.b2ContactID=f;
Box2D.Collision.b2ContactPoint=g;
Box2D.Collision.b2Distance=m;
Box2D.Collision.b2DistanceInput=l;
Box2D.Collision.b2DistanceOutput=j;
Box2D.Collision.b2DistanceProxy=s;
Box2D.Collision.b2DynamicTree=q;
Box2D.Collision.b2DynamicTreeBroadPhase=z;
Box2D.Collision.b2DynamicTreeNode=B;
Box2D.Collision.b2DynamicTreePair=A;
Box2D.Collision.b2Manifold=
E;
Box2D.Collision.b2ManifoldPoint=D;
Box2D.Collision.b2Point=x;
Box2D.Collision.b2RayCastInput=J;
Box2D.Collision.b2RayCastOutput=H;
Box2D.Collision.b2Segment=O;
Box2D.Collision.b2SeparationFunction=P;
Box2D.Collision.b2Simplex=R;
Box2D.Collision.b2SimplexCache=C;
Box2D.Collision.b2SimplexVertex=ba;
Box2D.Collision.b2TimeOfImpact=M;
Box2D.Collision.b2TOIInput=Q;
Box2D.Collision.b2WorldManifold=Z;
Box2D.Collision.ClipVertex=T;
Box2D.Collision.Features=r;
Box2D.Collision.Shapes.b2CircleShape=y;
Box2D.Collision.Shapes.b2EdgeChainDef=
G;
Box2D.Collision.Shapes.b2EdgeShape=F;
Box2D.Collision.Shapes.b2MassData=N;
Box2D.Collision.Shapes.b2PolygonShape=V;
Box2D.Collision.Shapes.b2Shape=I;
Box2D.Common.b2internal="Box2D.Common.b2internal";
Box2D.Common.b2Color=n;
Box2D.Common.b2Settings=t;
Box2D.Common.Math.b2Mat22=L;
Box2D.Common.Math.b2Mat33=u;
Box2D.Common.Math.b2Math=K;
Box2D.Common.Math.b2Sweep=oa;
Box2D.Common.Math.b2Transform=da;
Box2D.Common.Math.b2Vec2=xa;
Box2D.Common.Math.b2Vec3=pa;
Box2D.Dynamics.b2Body=la;
Box2D.Dynamics.b2BodyDef=ga;

Box2D.Dynamics.b2ContactFilter=ta;
Box2D.Dynamics.b2ContactImpulse=X;
Box2D.Dynamics.b2ContactListener=Db;
Box2D.Dynamics.b2ContactManager=ya;
Box2D.Dynamics.b2DebugDraw=ab;
Box2D.Dynamics.b2DestructionListener=cb;
Box2D.Dynamics.b2FilterData=Ja;
Box2D.Dynamics.b2Fixture=Ka;
Box2D.Dynamics.b2FixtureDef=db;
Box2D.Dynamics.b2Island=La;
Box2D.Dynamics.b2TimeStep=nb;
Box2D.Dynamics.b2World=ob;
Box2D.Dynamics.Contacts.b2CircleContact=ca;
Box2D.Dynamics.Contacts.b2Contact=p;
Box2D.Dynamics.Contacts.b2ContactConstraint=
pb;
Box2D.Dynamics.Contacts.b2ContactConstraintPoint=Eb;
Box2D.Dynamics.Contacts.b2ContactEdge=Fb;
Box2D.Dynamics.Contacts.b2ContactFactory=qb;
Box2D.Dynamics.Contacts.b2ContactRegister=za;
Box2D.Dynamics.Contacts.b2ContactResult=eb;
Box2D.Dynamics.Contacts.b2ContactSolver=aa;
Box2D.Dynamics.Contacts.b2EdgeAndCircleContact=hb;
Box2D.Dynamics.Contacts.b2NullContact=ma;
Box2D.Dynamics.Contacts.b2PolyAndCircleContact=qa;
Box2D.Dynamics.Contacts.b2PolyAndEdgeContact=ib;
Box2D.Dynamics.Contacts.b2PolygonContact=
sb;
Box2D.Dynamics.Contacts.b2PositionSolverManifold=tb;
Box2D.Dynamics.Controllers.b2BuoyancyController=Ib;
Box2D.Dynamics.Controllers.b2ConstantAccelController=ub;
Box2D.Dynamics.Controllers.b2ConstantForceController=Ca;
Box2D.Dynamics.Controllers.b2Controller=fb;
Box2D.Dynamics.Controllers.b2ControllerEdge=vb;
Box2D.Dynamics.Controllers.b2GravityController=Ta;
Box2D.Dynamics.Controllers.b2TensorDampingController=Ua;
Box2D.Dynamics.Joints.b2DistanceJoint=Va;
Box2D.Dynamics.Joints.b2DistanceJointDef=Oa;
Box2D.Dynamics.Joints.b2FrictionJoint=
Wa;
Box2D.Dynamics.Joints.b2FrictionJointDef=Ya;
Box2D.Dynamics.Joints.b2GearJoint=Ea;
Box2D.Dynamics.Joints.b2GearJointDef=ea;
Box2D.Dynamics.Joints.b2Jacobian=W;
Box2D.Dynamics.Joints.b2Joint=Qa;
Box2D.Dynamics.Joints.b2JointDef=jb;
Box2D.Dynamics.Joints.b2JointEdge=Na;
Box2D.Dynamics.Joints.b2LineJoint=Za;
Box2D.Dynamics.Joints.b2LineJointDef=gb;
Box2D.Dynamics.Joints.b2MouseJoint=Pa;
Box2D.Dynamics.Joints.b2MouseJointDef=wa;
Box2D.Dynamics.Joints.b2PrismaticJoint=Fa;
Box2D.Dynamics.Joints.b2PrismaticJointDef=
va;
Box2D.Dynamics.Joints.b2PulleyJoint=Y;
Box2D.Dynamics.Joints.b2PulleyJointDef=ka;
Box2D.Dynamics.Joints.b2RevoluteJoint=ja;
Box2D.Dynamics.Joints.b2RevoluteJointDef=ha;
Box2D.Dynamics.Joints.b2WeldJoint=Aa;
Box2D.Dynamics.Joints.b2WeldJointDef=Ra
})();
Box2D.postDefs=[];

(function(){
var b=Box2D.Collision.Shapes.b2CircleShape,c=Box2D.Collision.Shapes.b2PolygonShape,d=Box2D.Collision.Shapes.b2Shape,e=Box2D.Common.b2Settings,f=Box2D.Common.Math.b2Math,g=Box2D.Common.Math.b2Sweep,m=Box2D.Common.Math.b2Transform,l=Box2D.Common.Math.b2Vec2,j=Box2D.Collision.b2AABB,s=Box2D.Collision.b2Bound,q=Box2D.Collision.b2BoundValues,z=Box2D.Collision.b2Collision,B=Box2D.Collision.b2ContactID,A=Box2D.Collision.b2ContactPoint,E=Box2D.Collision.b2Distance,D=Box2D.Collision.b2DistanceInput,
x=Box2D.Collision.b2DistanceOutput,J=Box2D.Collision.b2DistanceProxy,H=Box2D.Collision.b2DynamicTree,O=Box2D.Collision.b2DynamicTreeBroadPhase,P=Box2D.Collision.b2DynamicTreeNode,R=Box2D.Collision.b2DynamicTreePair,C=Box2D.Collision.b2Manifold,ba=Box2D.Collision.b2ManifoldPoint,M=Box2D.Collision.b2Point,Q=Box2D.Collision.b2RayCastInput,Z=Box2D.Collision.b2RayCastOutput,T=Box2D.Collision.b2Segment,r=Box2D.Collision.b2SeparationFunction,y=Box2D.Collision.b2Simplex,G=Box2D.Collision.b2SimplexCache,F=
Box2D.Collision.b2SimplexVertex,N=Box2D.Collision.b2TimeOfImpact,V=Box2D.Collision.b2TOIInput,I=Box2D.Collision.b2WorldManifold,n=Box2D.Collision.ClipVertex,t=Box2D.Collision.Features,L=Box2D.Collision.IBroadPhase;
j.b2AABB=function(){
this.lowerBound=new l;
this.upperBound=new l
};
j.prototype.IsValid=function(){
var b=this.upperBound.y-this.lowerBound.y;
return 0<=this.upperBound.x-this.lowerBound.x&&0<=b&&this.lowerBound.IsValid()&&this.upperBound.IsValid()
};
j.prototype.GetCenter=function(){
return new l((this.lowerBound.x+
this.upperBound.x)/2,(this.lowerBound.y+this.upperBound.y)/2)
};
j.prototype.GetExtents=function(){
return new l((this.upperBound.x-this.lowerBound.x)/2,(this.upperBound.y-this.lowerBound.y)/2)
};
j.prototype.Contains=function(b){
return this.lowerBound.x<=b.lowerBound.x&&this.lowerBound.y<=b.lowerBound.y&&b.upperBound.x<=this.upperBound.x&&b.upperBound.y<=this.upperBound.y
};
j.prototype.RayCast=function(b,c){
var d=-Number.MAX_VALUE,e=Number.MAX_VALUE,n=c.p1.x,f=c.p1.y,j=c.p2.x-c.p1.x,g=c.p2.y-c.p1.y,l=
Math.abs(g),r=b.normal,t=0,y=0,F=0;
if(Math.abs(j)<Number.MIN_VALUE){
if(n<this.lowerBound.x||this.upperBound.x<n)return!1
}else if(t=1/j,y=(this.lowerBound.x-n)*t,t*=this.upperBound.x-n,F=-1,y>t&&(F=y,y=t,t=F,F=1),y>d&&(r.x=F,r.y=0,d=y),e=Math.min(e,t),d>e)return!1;
if(l<Number.MIN_VALUE){
if(f<this.lowerBound.y||this.upperBound.y<f)return!1
}else if(t=1/g,y=(this.lowerBound.y-f)*t,t*=this.upperBound.y-f,F=-1,y>t&&(F=y,y=t,t=F,F=1),y>d&&(r.y=F,r.x=0,d=y),e=Math.min(e,t),d>e)return!1;
b.fraction=d;
return!0
};

j.prototype.TestOverlap=function(b){
var c=b.lowerBound.y-this.upperBound.y,d=this.lowerBound.y-b.upperBound.y;
return 0<b.lowerBound.x-this.upperBound.x||0<c||0<this.lowerBound.x-b.upperBound.x||0<d?!1:!0
};
j.Combine=function(b,c){
var d=new j;
d.Combine(b,c);
return d
};
j.prototype.Combine=function(b,c){
this.lowerBound.x=Math.min(b.lowerBound.x,c.lowerBound.x);
this.lowerBound.y=Math.min(b.lowerBound.y,c.lowerBound.y);
this.upperBound.x=Math.max(b.upperBound.x,c.upperBound.x);
this.upperBound.y=Math.max(b.upperBound.y,
c.upperBound.y)
};
s.b2Bound=function(){

};
s.prototype.IsLower=function(){
return 0==(this.value&1)
};
s.prototype.IsUpper=function(){
return 1==(this.value&1)
};
s.prototype.Swap=function(b){
var c=this.value,d=this.proxy,e=this.stabbingCount;
this.value=b.value;
this.proxy=b.proxy;
this.stabbingCount=b.stabbingCount;
b.value=c;
b.proxy=d;
b.stabbingCount=e
};
q.b2BoundValues=function(){

};
q.prototype.b2BoundValues=function(){
this.lowerValues=new Vector_a2j_Number;
this.lowerValues[0]=0;
this.lowerValues[1]=0;
this.upperValues=
new Vector_a2j_Number;
this.upperValues[0]=0;
this.upperValues[1]=0
};
z.b2Collision=function(){

};
z.ClipSegmentToLine=function(b,c,d,e){
void 0===e&&(e=0);
var n,f=0;
n=c[0];
var j=n.v;
n=c[1];
var g=n.v,r=d.x*j.x+d.y*j.y-e;
n=d.x*g.x+d.y*g.y-e;
0>=r&&b[f++].Set(c[0]);
0>=n&&b[f++].Set(c[1]);
0>r*n&&(d=r/(r-n),n=b[f],n=n.v,n.x=j.x+d*(g.x-j.x),n.y=j.y+d*(g.y-j.y),n=b[f],n.id=(0<r?c[0]:c[1]).id,++f);
return f
};
z.EdgeSeparation=function(b,c,d,e,n){
void 0===d&&(d=0);
parseInt(b.m_vertexCount);
var f=b.m_vertices;
b=b.m_normals;

var j=parseInt(e.m_vertexCount),g=e.m_vertices,r,l;
r=c.R;
l=b[d];
b=r.col1.x*l.x+r.col2.x*l.y;
e=r.col1.y*l.x+r.col2.y*l.y;
r=n.R;
var t=r.col1.x*b+r.col1.y*e;
r=r.col2.x*b+r.col2.y*e;
for(var y=0,F=Number.MAX_VALUE,m=0;
m<j;
++m)l=g[m],l=l.x*t+l.y*r,l<F&&(F=l,y=m);
l=f[d];
r=c.R;
d=c.position.x+(r.col1.x*l.x+r.col2.x*l.y);
c=c.position.y+(r.col1.y*l.x+r.col2.y*l.y);
l=g[y];
r=n.R;
f=n.position.x+(r.col1.x*l.x+r.col2.x*l.y);
n=n.position.y+(r.col1.y*l.x+r.col2.y*l.y);
return(f-d)*b+(n-c)*e
};
z.FindMaxSeparation=function(b,
c,d,e,n){
var f=parseInt(c.m_vertexCount),j=c.m_normals,g,r;
r=n.R;
g=e.m_centroid;
var l=n.position.x+(r.col1.x*g.x+r.col2.x*g.y),t=n.position.y+(r.col1.y*g.x+r.col2.y*g.y);
r=d.R;
g=c.m_centroid;
l-=d.position.x+(r.col1.x*g.x+r.col2.x*g.y);
t-=d.position.y+(r.col1.y*g.x+r.col2.y*g.y);
r=l*d.R.col1.x+t*d.R.col1.y;
for(var t=l*d.R.col2.x+t*d.R.col2.y,l=0,y=-Number.MAX_VALUE,F=0;
F<f;
++F)g=j[F],g=g.x*r+g.y*t,g>y&&(y=g,l=F);
j=z.EdgeSeparation(c,d,l,e,n);
g=parseInt(0<=l-1?l-1:f-1);
r=z.EdgeSeparation(c,d,g,e,n);

var t=parseInt(l+1<f?l+1:0),y=z.EdgeSeparation(c,d,t,e,n),m=0,L=0;
if(r>j&&r>y)L=-1,F=g,m=r;
else if(y>j)L=1,F=t,m=y;
else return b[0]=l,j;
for(;
)if(l=-1==L?0<=F-1?F-1:f-1:F+1<f?F+1:0,j=z.EdgeSeparation(c,d,l,e,n),j>m)F=l,m=j;
else break;
b[0]=F;
return m
};
z.FindIncidentEdge=function(b,c,d,e,n,f){
void 0===e&&(e=0);
parseInt(c.m_vertexCount);
var j=c.m_normals,g=parseInt(n.m_vertexCount);
c=n.m_vertices;
n=n.m_normals;
var r;
r=d.R;
d=j[e];
var j=r.col1.x*d.x+r.col2.x*d.y,l=r.col1.y*d.x+r.col2.y*d.y;
r=f.R;
d=r.col1.x*
j+r.col1.y*l;
l=r.col2.x*j+r.col2.y*l;
j=d;
r=0;
for(var t=Number.MAX_VALUE,y=0;
y<g;
++y)d=n[y],d=j*d.x+l*d.y,d<t&&(t=d,r=y);
n=parseInt(r);
j=parseInt(n+1<g?n+1:0);
g=b[0];
d=c[n];
r=f.R;
g.v.x=f.position.x+(r.col1.x*d.x+r.col2.x*d.y);
g.v.y=f.position.y+(r.col1.y*d.x+r.col2.y*d.y);
g.id.features.referenceEdge=e;
g.id.features.incidentEdge=n;
g.id.features.incidentVertex=0;
g=b[1];
d=c[j];
r=f.R;
g.v.x=f.position.x+(r.col1.x*d.x+r.col2.x*d.y);
g.v.y=f.position.y+(r.col1.y*d.x+r.col2.y*d.y);
g.id.features.referenceEdge=
e;
g.id.features.incidentEdge=j;
g.id.features.incidentVertex=1
};
z.MakeClipPointVector=function(){
var b=new Vector(2);
b[0]=new n;
b[1]=new n;
return b
};
z.CollidePolygons=function(b,c,d,n,f){
var j;
b.m_pointCount=0;
var g=c.m_radius+n.m_radius;
z.s_edgeAO[0]=0;
var r=z.FindMaxSeparation(z.s_edgeAO,c,d,n,f);
j=z.s_edgeAO[0];
if(!(r>g)){
var l;
z.s_edgeBO[0]=0;
var t=z.FindMaxSeparation(z.s_edgeBO,n,f,c,d);
l=z.s_edgeBO[0];
if(!(t>g)){
var y=0,F=0;
t>0.98*r+0.001?(r=n,n=c,c=f,y=l,b.m_type=C.e_faceB,F=1):(r=c,c=d,d=f,
y=j,b.m_type=C.e_faceA,F=0);
j=z.s_incidentEdge;
z.FindIncidentEdge(j,r,c,y,n,d);
l=parseInt(r.m_vertexCount);
f=r.m_vertices;
var r=f[y],m;
m=y+1<l?f[parseInt(y+1)]:f[0];
y=z.s_localTangent;
y.Set(m.x-r.x,m.y-r.y);
y.Normalize();
f=z.s_localNormal;
f.x=y.y;
f.y=-y.x;
n=z.s_planePoint;
n.Set(0.5*(r.x+m.x),0.5*(r.y+m.y));
t=z.s_tangent;
l=c.R;
t.x=l.col1.x*y.x+l.col2.x*y.y;
t.y=l.col1.y*y.x+l.col2.y*y.y;
var L=z.s_tangent2;
L.x=-t.x;
L.y=-t.y;
y=z.s_normal;
y.x=t.y;
y.y=-t.x;
var G=z.s_v11,I=z.s_v12;
G.x=c.position.x+(l.col1.x*
r.x+l.col2.x*r.y);
G.y=c.position.y+(l.col1.y*r.x+l.col2.y*r.y);
I.x=c.position.x+(l.col1.x*m.x+l.col2.x*m.y);
I.y=c.position.y+(l.col1.y*m.x+l.col2.y*m.y);
c=y.x*G.x+y.y*G.y;
l=t.x*I.x+t.y*I.y+g;
m=z.s_clipPoints1;
r=z.s_clipPoints2;
I=z.ClipSegmentToLine(m,j,L,-t.x*G.x-t.y*G.y+g);
if(!(2>I)&&(I=z.ClipSegmentToLine(r,m,t,l),!(2>I))){
b.m_localPlaneNormal.SetV(f);
b.m_localPoint.SetV(n);
for(n=f=0;
n<e.b2_maxManifoldPoints;
++n)j=r[n],y.x*j.v.x+y.y*j.v.y-c<=g&&(t=b.m_points[f],l=d.R,L=j.v.x-d.position.x,G=j.v.y-
d.position.y,t.m_localPoint.x=L*l.col1.x+G*l.col1.y,t.m_localPoint.y=L*l.col2.x+G*l.col2.y,t.m_id.Set(j.id),t.m_id.features.flip=F,++f);
b.m_pointCount=f
}
}
}
};
z.CollideCircles=function(b,c,d,e,n){
b.m_pointCount=0;
var f,j;
f=d.R;
j=c.m_p;
var g=d.position.x+(f.col1.x*j.x+f.col2.x*j.y);
d=d.position.y+(f.col1.y*j.x+f.col2.y*j.y);
f=n.R;
j=e.m_p;
g=n.position.x+(f.col1.x*j.x+f.col2.x*j.y)-g;
n=n.position.y+(f.col1.y*j.x+f.col2.y*j.y)-d;
f=c.m_radius+e.m_radius;
g*g+n*n>f*f||(b.m_type=C.e_circles,b.m_localPoint.SetV(c.m_p),
b.m_localPlaneNormal.SetZero(),b.m_pointCount=1,b.m_points[0].m_localPoint.SetV(e.m_p),b.m_points[0].m_id.key=0)
};
z.CollidePolygonAndCircle=function(b,c,d,e,n){
var f=b.m_pointCount=0,j=0,g,r;
r=n.R;
g=e.m_p;
var l=n.position.y+(r.col1.y*g.x+r.col2.y*g.y),f=n.position.x+(r.col1.x*g.x+r.col2.x*g.y)-d.position.x,j=l-d.position.y;
r=d.R;
d=f*r.col1.x+j*r.col1.y;
r=f*r.col2.x+j*r.col2.y;
var t=0,l=-Number.MAX_VALUE;
n=c.m_radius+e.m_radius;
var y=parseInt(c.m_vertexCount),F=c.m_vertices;
c=c.m_normals;
for(var m=
0;
m<y;
++m){
g=F[m];
f=d-g.x;
j=r-g.y;
g=c[m];
f=g.x*f+g.y*j;
if(f>n)return;
f>l&&(l=f,t=m)
}f=parseInt(t);
j=parseInt(f+1<y?f+1:0);
g=F[f];
F=F[j];
if(l<Number.MIN_VALUE)b.m_pointCount=1,b.m_type=C.e_faceA,b.m_localPlaneNormal.SetV(c[t]),b.m_localPoint.x=0.5*(g.x+F.x),b.m_localPoint.y=0.5*(g.y+F.y);
else if(l=(d-F.x)*(g.x-F.x)+(r-F.y)*(g.y-F.y),0>=(d-g.x)*(F.x-g.x)+(r-g.y)*(F.y-g.y)){
if((d-g.x)*(d-g.x)+(r-g.y)*(r-g.y)>n*n)return;
b.m_pointCount=1;
b.m_type=C.e_faceA;
b.m_localPlaneNormal.x=d-g.x;
b.m_localPlaneNormal.y=
r-g.y;
b.m_localPlaneNormal.Normalize();
b.m_localPoint.SetV(g)
}else if(0>=l){
if((d-F.x)*(d-F.x)+(r-F.y)*(r-F.y)>n*n)return;
b.m_pointCount=1;
b.m_type=C.e_faceA;
b.m_localPlaneNormal.x=d-F.x;
b.m_localPlaneNormal.y=r-F.y;
b.m_localPlaneNormal.Normalize();
b.m_localPoint.SetV(F)
}else{
t=0.5*(g.x+F.x);
g=0.5*(g.y+F.y);
l=(d-t)*c[f].x+(r-g)*c[f].y;
if(l>n)return;
b.m_pointCount=1;
b.m_type=C.e_faceA;
b.m_localPlaneNormal.x=c[f].x;
b.m_localPlaneNormal.y=c[f].y;
b.m_localPlaneNormal.Normalize();
b.m_localPoint.Set(t,
g)
}b.m_points[0].m_localPoint.SetV(e.m_p);
b.m_points[0].m_id.key=0
};
z.TestOverlap=function(b,c){
var d=c.lowerBound,e=b.upperBound,n=d.x-e.x,f=d.y-e.y,d=b.lowerBound,e=c.upperBound,j=d.y-e.y;
return 0<n||0<f||0<d.x-e.x||0<j?!1:!0
};
Box2D.postDefs.push(function(){
Box2D.Collision.b2Collision.s_incidentEdge=z.MakeClipPointVector();
Box2D.Collision.b2Collision.s_clipPoints1=z.MakeClipPointVector();
Box2D.Collision.b2Collision.s_clipPoints2=z.MakeClipPointVector();
Box2D.Collision.b2Collision.s_edgeAO=new Vector_a2j_Number(1);

Box2D.Collision.b2Collision.s_edgeBO=new Vector_a2j_Number(1);
Box2D.Collision.b2Collision.s_localTangent=new l;
Box2D.Collision.b2Collision.s_localNormal=new l;
Box2D.Collision.b2Collision.s_planePoint=new l;
Box2D.Collision.b2Collision.s_normal=new l;
Box2D.Collision.b2Collision.s_tangent=new l;
Box2D.Collision.b2Collision.s_tangent2=new l;
Box2D.Collision.b2Collision.s_v11=new l;
Box2D.Collision.b2Collision.s_v12=new l;
Box2D.Collision.b2Collision.b2CollidePolyTempVec=new l;
Box2D.Collision.b2Collision.b2_nullFeature=
255
});
B.b2ContactID=function(){
this.features=new t
};
B.prototype.b2ContactID=function(){
this.features._m_id=this
};
B.prototype.Set=function(b){
this.key=b._key
};
B.prototype.Copy=function(){
var b=new B;
b.key=this.key;
return b
};
Object.defineProperty(B.prototype,"key",{
enumerable:!1,configurable:!0,get:function(){
return this._key
}
});
Object.defineProperty(B.prototype,"key",{
enumerable:!1,configurable:!0,set:function(b){
void 0===b&&(b=0);
this._key=b;
this.features._referenceEdge=this._key&255;
this.features._incidentEdge=
(this._key&65280)>>8&255;
this.features._incidentVertex=(this._key&16711680)>>16&255;
this.features._flip=(this._key&4278190080)>>24&255
}
});
A.b2ContactPoint=function(){
this.position=new l;
this.velocity=new l;
this.normal=new l;
this.id=new B
};
E.b2Distance=function(){

};
E.Distance=function(b,c,d){
++E.b2_gjkCalls;
var n=d.proxyA,j=d.proxyB,g=d.transformA,r=d.transformB,t=E.s_simplex;
t.ReadCache(c,n,g,j,r);
var y=t.m_vertices,F=E.s_saveA,m=E.s_saveB,L=0;
t.GetClosestPoint().LengthSquared();
for(var G=0,I,x=0;
20>
x;
){
L=t.m_count;
for(G=0;
G<L;
G++)F[G]=y[G].indexA,m[G]=y[G].indexB;
switch(t.m_count){
case 1:break;
case 2:t.Solve2();
break;
case 3:t.Solve3();
break;
default:e.b2Assert(!1)
}if(3==t.m_count)break;
I=t.GetClosestPoint();
I.LengthSquared();
G=t.GetSearchDirection();
if(G.LengthSquared()<Number.MIN_VALUE*Number.MIN_VALUE)break;
I=y[t.m_count];
I.indexA=n.GetSupport(f.MulTMV(g.R,G.GetNegative()));
I.wA=f.MulX(g,n.GetVertex(I.indexA));
I.indexB=j.GetSupport(f.MulTMV(r.R,G));
I.wB=f.MulX(r,j.GetVertex(I.indexB));
I.w=
f.SubtractVV(I.wB,I.wA);
++x;
++E.b2_gjkIters;
for(var N=!1,G=0;
G<L;
G++)if(I.indexA==F[G]&&I.indexB==m[G]){
N=!0;
break
}if(N)break;
++t.m_count
}E.b2_gjkMaxIters=f.Max(E.b2_gjkMaxIters,x);
t.GetWitnessPoints(b.pointA,b.pointB);
b.distance=f.SubtractVV(b.pointA,b.pointB).Length();
b.iterations=x;
t.WriteCache(c);
d.useRadii&&(c=n.m_radius,j=j.m_radius,b.distance>c+j&&b.distance>Number.MIN_VALUE?(b.distance-=c+j,d=f.SubtractVV(b.pointB,b.pointA),d.Normalize(),b.pointA.x+=c*d.x,b.pointA.y+=c*d.y,b.pointB.x-=j*d.x,
b.pointB.y-=j*d.y):(I=new l,I.x=0.5*(b.pointA.x+b.pointB.x),I.y=0.5*(b.pointA.y+b.pointB.y),b.pointA.x=b.pointB.x=I.x,b.pointA.y=b.pointB.y=I.y,b.distance=0))
};
Box2D.postDefs.push(function(){
Box2D.Collision.b2Distance.s_simplex=new y;
Box2D.Collision.b2Distance.s_saveA=new Vector_a2j_Number(3);
Box2D.Collision.b2Distance.s_saveB=new Vector_a2j_Number(3)
});
D.b2DistanceInput=function(){

};
x.b2DistanceOutput=function(){
this.pointA=new l;
this.pointB=new l
};
J.b2DistanceProxy=function(){

};
J.prototype.Set=
function(n){
switch(n.GetType()){
case d.e_circleShape:n=n instanceof b?n:null;
this.m_vertices=new Vector(1,!0);
this.m_vertices[0]=n.m_p;
this.m_count=1;
this.m_radius=n.m_radius;
break;
case d.e_polygonShape:n=n instanceof c?n:null;
this.m_vertices=n.m_vertices;
this.m_count=n.m_vertexCount;
this.m_radius=n.m_radius;
break;
default:e.b2Assert(!1)
}
};
J.prototype.GetSupport=function(b){
for(var c=0,d=this.m_vertices[0].x*b.x+this.m_vertices[0].y*b.y,e=1;
e<this.m_count;
++e){
var n=this.m_vertices[e].x*b.x+this.m_vertices[e].y*
b.y;
n>d&&(c=e,d=n)
}return c
};
J.prototype.GetSupportVertex=function(b){
for(var c=0,d=this.m_vertices[0].x*b.x+this.m_vertices[0].y*b.y,e=1;
e<this.m_count;
++e){
var n=this.m_vertices[e].x*b.x+this.m_vertices[e].y*b.y;
n>d&&(c=e,d=n)
}return this.m_vertices[c]
};
J.prototype.GetVertexCount=function(){
return this.m_count
};
J.prototype.GetVertex=function(b){
void 0===b&&(b=0);
e.b2Assert(0<=b&&b<this.m_count);
return this.m_vertices[b]
};
H.b2DynamicTree=function(){

};
H.prototype.b2DynamicTree=function(){
this.m_freeList=
this.m_root=null;
this.m_insertionCount=this.m_path=0
};
H.prototype.CreateProxy=function(b,c){
var d=this.AllocateNode(),n=e.b2_aabbExtension,f=e.b2_aabbExtension;
d.aabb.lowerBound.x=b.lowerBound.x-n;
d.aabb.lowerBound.y=b.lowerBound.y-f;
d.aabb.upperBound.x=b.upperBound.x+n;
d.aabb.upperBound.y=b.upperBound.y+f;
d.userData=c;
this.InsertLeaf(d);
return d
};
H.prototype.DestroyProxy=function(b){
this.RemoveLeaf(b);
this.FreeNode(b)
};
H.prototype.MoveProxy=function(b,c,d){
e.b2Assert(b.IsLeaf());
if(b.aabb.Contains(c))return!1;

this.RemoveLeaf(b);
var n=e.b2_aabbExtension+e.b2_aabbMultiplier*(0<d.x?d.x:-d.x);
d=e.b2_aabbExtension+e.b2_aabbMultiplier*(0<d.y?d.y:-d.y);
b.aabb.lowerBound.x=c.lowerBound.x-n;
b.aabb.lowerBound.y=c.lowerBound.y-d;
b.aabb.upperBound.x=c.upperBound.x+n;
b.aabb.upperBound.y=c.upperBound.y+d;
this.InsertLeaf(b);
return!0
};
H.prototype.Rebalance=function(b){
void 0===b&&(b=0);
if(null!=this.m_root)for(var c=0;
c<b;
c++){
for(var d=this.m_root,e=0;
!1==d.IsLeaf();
)d=this.m_path>>e&1?d.child2:d.child1,e=e+1&31;
++this.m_path;

this.RemoveLeaf(d);
this.InsertLeaf(d)
}
};
H.prototype.GetFatAABB=function(b){
return b.aabb
};
H.prototype.GetUserData=function(b){
return b.userData
};
H.prototype.Query=function(b,c){
if(null!=this.m_root){
var d=new Vector,e=0;
for(d[e++]=this.m_root;
0<e;
){
var n=d[--e];
if(n.aabb.TestOverlap(c))if(n.IsLeaf()){
if(!b(n))break
}else d[e++]=n.child1,d[e++]=n.child2
}
}
};
H.prototype.RayCast=function(b,c){
if(null!=this.m_root){
var d=c.p1,e=c.p2,n=f.SubtractVV(d,e);
n.Normalize();
var n=f.CrossFV(1,n),g=f.AbsV(n),r=c.maxFraction,
l=new j,t=0,y=0,t=d.x+r*(e.x-d.x),y=d.y+r*(e.y-d.y);
l.lowerBound.x=Math.min(d.x,t);
l.lowerBound.y=Math.min(d.y,y);
l.upperBound.x=Math.max(d.x,t);
l.upperBound.y=Math.max(d.y,y);
var F=new Vector,m=0;
for(F[m++]=this.m_root;
0<m;
)if(r=F[--m],!1!=r.aabb.TestOverlap(l)&&(t=r.aabb.GetCenter(),y=r.aabb.GetExtents(),!(0<Math.abs(n.x*(d.x-t.x)+n.y*(d.y-t.y))-g.x*y.x-g.y*y.y)))if(r.IsLeaf()){
t=new Q;
t.p1=c.p1;
t.p2=c.p2;
t.maxFraction=c.maxFraction;
r=b(t,r);
if(0==r)break;
0<r&&(t=d.x+r*(e.x-d.x),y=d.y+r*(e.y-d.y),
l.lowerBound.x=Math.min(d.x,t),l.lowerBound.y=Math.min(d.y,y),l.upperBound.x=Math.max(d.x,t),l.upperBound.y=Math.max(d.y,y))
}else F[m++]=r.child1,F[m++]=r.child2
}
};
H.prototype.AllocateNode=function(){
if(this.m_freeList){
var b=this.m_freeList;
this.m_freeList=b.parent;
b.parent=null;
b.child1=null;
b.child2=null;
return b
}return new P
};
H.prototype.FreeNode=function(b){
b.parent=this.m_freeList;
this.m_freeList=b
};
H.prototype.InsertLeaf=function(b){
++this.m_insertionCount;
if(null==this.m_root)this.m_root=
b,this.m_root.parent=null;
else{
var c=b.aabb.GetCenter(),d=this.m_root;
if(!1==d.IsLeaf()){
do var e=d.child1,d=d.child2,d=Math.abs((e.aabb.lowerBound.x+e.aabb.upperBound.x)/2-c.x)+Math.abs((e.aabb.lowerBound.y+e.aabb.upperBound.y)/2-c.y)<Math.abs((d.aabb.lowerBound.x+d.aabb.upperBound.x)/2-c.x)+Math.abs((d.aabb.lowerBound.y+d.aabb.upperBound.y)/2-c.y)?e:d;
while(!1==d.IsLeaf())
}c=d.parent;
e=this.AllocateNode();
e.parent=c;
e.userData=null;
e.aabb.Combine(b.aabb,d.aabb);
if(c){
d.parent.child1==d?c.child1=
e:c.child2=e;
e.child1=d;
e.child2=b;
d.parent=e;
b.parent=e;
do{
if(c.aabb.Contains(e.aabb))break;
c.aabb.Combine(c.child1.aabb,c.child2.aabb);
e=c;
c=c.parent
}while(c)
}else e.child1=d,e.child2=b,d.parent=e,this.m_root=b.parent=e
}
};
H.prototype.RemoveLeaf=function(b){
if(b==this.m_root)this.m_root=null;
else{
var c=b.parent,d=c.parent;
b=c.child1==b?c.child2:c.child1;
if(d){
d.child1==c?d.child1=b:d.child2=b;
b.parent=d;
for(this.FreeNode(c);
d;
){
c=d.aabb;
d.aabb=j.Combine(d.child1.aabb,d.child2.aabb);
if(c.Contains(d.aabb))break;

d=d.parent
}
}else this.m_root=b,b.parent=null,this.FreeNode(c)
}
};
O.b2DynamicTreeBroadPhase=function(){
this.m_tree=new H;
this.m_moveBuffer=new Vector;
this.m_pairBuffer=new Vector;
this.m_pairCount=0
};
O.prototype.CreateProxy=function(b,c){
var d=this.m_tree.CreateProxy(b,c);
++this.m_proxyCount;
this.BufferMove(d);
return d
};
O.prototype.DestroyProxy=function(b){
this.UnBufferMove(b);
--this.m_proxyCount;
this.m_tree.DestroyProxy(b)
};
O.prototype.MoveProxy=function(b,c,d){
this.m_tree.MoveProxy(b,c,d)&&this.BufferMove(b)
};

O.prototype.TestOverlap=function(b,c){
var d=this.m_tree.GetFatAABB(b),e=this.m_tree.GetFatAABB(c);
return d.TestOverlap(e)
};
O.prototype.GetUserData=function(b){
return this.m_tree.GetUserData(b)
};
O.prototype.GetFatAABB=function(b){
return this.m_tree.GetFatAABB(b)
};
O.prototype.GetProxyCount=function(){
return this.m_proxyCount
};
O.prototype.UpdatePairs=function(b){
for(var c=this,d=c.m_pairCount=0,e,d=0;
d<c.m_moveBuffer.length;
++d){
e=c.m_moveBuffer[d];
var n=c.m_tree.GetFatAABB(e);
c.m_tree.Query(function(b){
if(b==
e)return!0;
c.m_pairCount==c.m_pairBuffer.length&&(c.m_pairBuffer[c.m_pairCount]=new R);
var d=c.m_pairBuffer[c.m_pairCount];
d.proxyA=b<e?b:e;
d.proxyB=b>=e?b:e;
++c.m_pairCount;
return!0
},n)
}for(d=c.m_moveBuffer.length=0;
d<c.m_pairCount;
){
var n=c.m_pairBuffer[d],f=c.m_tree.GetUserData(n.proxyA),j=c.m_tree.GetUserData(n.proxyB);
b(f,j);
for(++d;
d<c.m_pairCount;
){
f=c.m_pairBuffer[d];
if(f.proxyA!=n.proxyA||f.proxyB!=n.proxyB)break;
++d
}
}
};
O.prototype.Query=function(b,c){
this.m_tree.Query(b,c)
};
O.prototype.RayCast=
function(b,c){
this.m_tree.RayCast(b,c)
};
O.prototype.Validate=function(){

};
O.prototype.Rebalance=function(b){
void 0===b&&(b=0);
this.m_tree.Rebalance(b)
};
O.prototype.BufferMove=function(b){
this.m_moveBuffer[this.m_moveBuffer.length]=b
};
O.prototype.UnBufferMove=function(b){
this.m_moveBuffer.splice(parseInt(this.m_moveBuffer.indexOf(b)),1)
};
O.prototype.ComparePairs=function(){
return 0
};
O.__implements={

};
O.__implements[L]=!0;
P.b2DynamicTreeNode=function(){
this.aabb=new j
};
P.prototype.IsLeaf=function(){
return null==
this.child1
};
R.b2DynamicTreePair=function(){

};
C.b2Manifold=function(){
this.m_pointCount=0
};
C.prototype.b2Manifold=function(){
this.m_points=new Vector(e.b2_maxManifoldPoints);
for(var b=0;
b<e.b2_maxManifoldPoints;
b++)this.m_points[b]=new ba;
this.m_localPlaneNormal=new l;
this.m_localPoint=new l
};
C.prototype.Reset=function(){
for(var b=0;
b<e.b2_maxManifoldPoints;
b++)(this.m_points[b]instanceof ba?this.m_points[b]:null).Reset();
this.m_localPlaneNormal.SetZero();
this.m_localPoint.SetZero();
this.m_pointCount=
this.m_type=0
};
C.prototype.Set=function(b){
this.m_pointCount=b.m_pointCount;
for(var c=0;
c<e.b2_maxManifoldPoints;
c++)(this.m_points[c]instanceof ba?this.m_points[c]:null).Set(b.m_points[c]);
this.m_localPlaneNormal.SetV(b.m_localPlaneNormal);
this.m_localPoint.SetV(b.m_localPoint);
this.m_type=b.m_type
};
C.prototype.Copy=function(){
var b=new C;
b.Set(this);
return b
};
Box2D.postDefs.push(function(){
Box2D.Collision.b2Manifold.e_circles=1;
Box2D.Collision.b2Manifold.e_faceA=2;
Box2D.Collision.b2Manifold.e_faceB=
4
});
ba.b2ManifoldPoint=function(){
this.m_localPoint=new l;
this.m_id=new B
};
ba.prototype.b2ManifoldPoint=function(){
this.Reset()
};
ba.prototype.Reset=function(){
this.m_localPoint.SetZero();
this.m_tangentImpulse=this.m_normalImpulse=0;
this.m_id.key=0
};
ba.prototype.Set=function(b){
this.m_localPoint.SetV(b.m_localPoint);
this.m_normalImpulse=b.m_normalImpulse;
this.m_tangentImpulse=b.m_tangentImpulse;
this.m_id.Set(b.m_id)
};
M.b2Point=function(){
this.p=new l
};
M.prototype.Support=function(){
return this.p
};

M.prototype.GetFirstVertex=function(){
return this.p
};
Q.b2RayCastInput=function(){
this.p1=new l;
this.p2=new l
};
Q.prototype.b2RayCastInput=function(b,c,d){
void 0===b&&(b=null);
void 0===c&&(c=null);
void 0===d&&(d=1);
b&&this.p1.SetV(b);
c&&this.p2.SetV(c);
this.maxFraction=d
};
Z.b2RayCastOutput=function(){
this.normal=new l
};
T.b2Segment=function(){
this.p1=new l;
this.p2=new l
};
T.prototype.TestSegment=function(b,c,d,e){
void 0===e&&(e=0);
var n=d.p1,f=d.p2.x-n.x,j=d.p2.y-n.y;
d=this.p2.y-this.p1.y;
var g=-(this.p2.x-
this.p1.x),r=100*Number.MIN_VALUE,l=-(f*d+j*g);
if(l>r){
var t=n.x-this.p1.x,y=n.y-this.p1.y,n=t*d+y*g;
if(0<=n&&n<=e*l&&(e=-f*y+j*t,-r*l<=e&&e<=l*(1+r)))return n/=l,e=Math.sqrt(d*d+g*g),b[0]=n,c.Set(d/e,g/e),!0
}return!1
};
T.prototype.Extend=function(b){
this.ExtendForward(b);
this.ExtendBackward(b)
};
T.prototype.ExtendForward=function(b){
var c=this.p2.x-this.p1.x,d=this.p2.y-this.p1.y;
b=Math.min(0<c?(b.upperBound.x-this.p1.x)/c:0>c?(b.lowerBound.x-this.p1.x)/c:Number.POSITIVE_INFINITY,0<d?(b.upperBound.y-
this.p1.y)/d:0>d?(b.lowerBound.y-this.p1.y)/d:Number.POSITIVE_INFINITY);
this.p2.x=this.p1.x+c*b;
this.p2.y=this.p1.y+d*b
};
T.prototype.ExtendBackward=function(b){
var c=-this.p2.x+this.p1.x,d=-this.p2.y+this.p1.y;
b=Math.min(0<c?(b.upperBound.x-this.p2.x)/c:0>c?(b.lowerBound.x-this.p2.x)/c:Number.POSITIVE_INFINITY,0<d?(b.upperBound.y-this.p2.y)/d:0>d?(b.lowerBound.y-this.p2.y)/d:Number.POSITIVE_INFINITY);
this.p1.x=this.p2.x+c*b;
this.p1.y=this.p2.y+d*b
};
r.b2SeparationFunction=function(){
this.m_localPoint=
new l;
this.m_axis=new l
};
r.prototype.Initialize=function(b,c,d,n,j){
this.m_proxyA=c;
this.m_proxyB=n;
var g=parseInt(b.count);
e.b2Assert(0<g&&3>g);
var t,y,F,m,L=0,G=0;
1==g?(this.m_type=r.e_points,t=this.m_proxyA.GetVertex(b.indexA[0]),y=this.m_proxyB.GetVertex(b.indexB[0]),g=t,b=d.R,c=d.position.x+(b.col1.x*g.x+b.col2.x*g.y),n=d.position.y+(b.col1.y*g.x+b.col2.y*g.y),g=y,b=j.R,F=j.position.x+(b.col1.x*g.x+b.col2.x*g.y),m=j.position.y+(b.col1.y*g.x+b.col2.y*g.y),this.m_axis.x=F-c,this.m_axis.y=m-n,this.m_axis.Normalize()):
(b.indexB[0]==b.indexB[1]?(this.m_type=r.e_faceA,c=this.m_proxyA.GetVertex(b.indexA[0]),n=this.m_proxyA.GetVertex(b.indexA[1]),y=this.m_proxyB.GetVertex(b.indexB[0]),this.m_localPoint.x=0.5*(c.x+n.x),this.m_localPoint.y=0.5*(c.y+n.y),this.m_axis=f.CrossVF(f.SubtractVV(n,c),1),this.m_axis.Normalize(),g=this.m_axis,b=d.R,L=b.col1.x*g.x+b.col2.x*g.y,G=b.col1.y*g.x+b.col2.y*g.y,g=this.m_localPoint,b=d.R,c=d.position.x+(b.col1.x*g.x+b.col2.x*g.y),n=d.position.y+(b.col1.y*g.x+b.col2.y*g.y),g=y,b=j.R,F=
j.position.x+(b.col1.x*g.x+b.col2.x*g.y),m=j.position.y+(b.col1.y*g.x+b.col2.y*g.y),L=(F-c)*L+(m-n)*G):b.indexA[0]==b.indexA[0]?(this.m_type=r.e_faceB,F=this.m_proxyB.GetVertex(b.indexB[0]),m=this.m_proxyB.GetVertex(b.indexB[1]),t=this.m_proxyA.GetVertex(b.indexA[0]),this.m_localPoint.x=0.5*(F.x+m.x),this.m_localPoint.y=0.5*(F.y+m.y),this.m_axis=f.CrossVF(f.SubtractVV(m,F),1),this.m_axis.Normalize(),g=this.m_axis,b=j.R,L=b.col1.x*g.x+b.col2.x*g.y,G=b.col1.y*g.x+b.col2.y*g.y,g=this.m_localPoint,b=
j.R,F=j.position.x+(b.col1.x*g.x+b.col2.x*g.y),m=j.position.y+(b.col1.y*g.x+b.col2.y*g.y),g=t,b=d.R,c=d.position.x+(b.col1.x*g.x+b.col2.x*g.y),n=d.position.y+(b.col1.y*g.x+b.col2.y*g.y),L=(c-F)*L+(n-m)*G):(c=this.m_proxyA.GetVertex(b.indexA[0]),n=this.m_proxyA.GetVertex(b.indexA[1]),F=this.m_proxyB.GetVertex(b.indexB[0]),m=this.m_proxyB.GetVertex(b.indexB[1]),f.MulX(d,t),t=f.MulMV(d.R,f.SubtractVV(n,c)),f.MulX(j,y),L=f.MulMV(j.R,f.SubtractVV(m,F)),j=t.x*t.x+t.y*t.y,y=L.x*L.x+L.y*L.y,b=f.SubtractVV(L,
t),d=t.x*b.x+t.y*b.y,b=L.x*b.x+L.y*b.y,t=t.x*L.x+t.y*L.y,G=j*y-t*t,L=0,0!=G&&(L=f.Clamp((t*b-d*y)/G,0,1)),0>(t*L+b)/y&&(L=f.Clamp((t-d)/j,0,1)),t=new l,t.x=c.x+L*(n.x-c.x),t.y=c.y+L*(n.y-c.y),y=new l,y.x=F.x+L*(m.x-F.x),y.y=F.y+L*(m.y-F.y),0==L||1==L?(this.m_type=r.e_faceB,this.m_axis=f.CrossVF(f.SubtractVV(m,F),1),this.m_axis.Normalize(),this.m_localPoint=y):(this.m_type=r.e_faceA,this.m_axis=f.CrossVF(f.SubtractVV(n,c),1),this.m_localPoint=t)),0>L&&this.m_axis.NegativeSelf())
};
r.prototype.Evaluate=
function(b,c){
var d,n,j=0;
switch(this.m_type){
case r.e_points:return d=f.MulTMV(b.R,this.m_axis),n=f.MulTMV(c.R,this.m_axis.GetNegative()),d=this.m_proxyA.GetSupportVertex(d),n=this.m_proxyB.GetSupportVertex(n),d=f.MulX(b,d),n=f.MulX(c,n),(n.x-d.x)*this.m_axis.x+(n.y-d.y)*this.m_axis.y;
case r.e_faceA:return j=f.MulMV(b.R,this.m_axis),d=f.MulX(b,this.m_localPoint),n=f.MulTMV(c.R,j.GetNegative()),n=this.m_proxyB.GetSupportVertex(n),n=f.MulX(c,n),(n.x-d.x)*j.x+(n.y-d.y)*j.y;
case r.e_faceB:return j=f.MulMV(c.R,
this.m_axis),n=f.MulX(c,this.m_localPoint),d=f.MulTMV(b.R,j.GetNegative()),d=this.m_proxyA.GetSupportVertex(d),d=f.MulX(b,d),(d.x-n.x)*j.x+(d.y-n.y)*j.y;
default:return e.b2Assert(!1),0
}
};
Box2D.postDefs.push(function(){
Box2D.Collision.b2SeparationFunction.e_points=1;
Box2D.Collision.b2SeparationFunction.e_faceA=2;
Box2D.Collision.b2SeparationFunction.e_faceB=4
});
y.b2Simplex=function(){
this.m_v1=new F;
this.m_v2=new F;
this.m_v3=new F;
this.m_vertices=new Vector(3)
};
y.prototype.b2Simplex=function(){
this.m_vertices[0]=
this.m_v1;
this.m_vertices[1]=this.m_v2;
this.m_vertices[2]=this.m_v3
};
y.prototype.ReadCache=function(b,c,d,n,j){
e.b2Assert(0<=b.count&&3>=b.count);
var g,r;
this.m_count=b.count;
for(var t=this.m_vertices,l=0;
l<this.m_count;
l++){
var y=t[l];
y.indexA=b.indexA[l];
y.indexB=b.indexB[l];
g=c.GetVertex(y.indexA);
r=n.GetVertex(y.indexB);
y.wA=f.MulX(d,g);
y.wB=f.MulX(j,r);
y.w=f.SubtractVV(y.wB,y.wA);
y.a=0
}if(1<this.m_count&&(b=b.metric,g=this.GetMetric(),g<0.5*b||2*b<g||g<Number.MIN_VALUE))this.m_count=0;
0==this.m_count&&
(y=t[0],y.indexA=0,y.indexB=0,g=c.GetVertex(0),r=n.GetVertex(0),y.wA=f.MulX(d,g),y.wB=f.MulX(j,r),y.w=f.SubtractVV(y.wB,y.wA),this.m_count=1)
};
y.prototype.WriteCache=function(b){
b.metric=this.GetMetric();
b.count=Box2D.parseUInt(this.m_count);
for(var c=this.m_vertices,d=0;
d<this.m_count;
d++)b.indexA[d]=Box2D.parseUInt(c[d].indexA),b.indexB[d]=Box2D.parseUInt(c[d].indexB)
};
y.prototype.GetSearchDirection=function(){
switch(this.m_count){
case 1:return this.m_v1.w.GetNegative();
case 2:var b=f.SubtractVV(this.m_v2.w,
this.m_v1.w);
return 0<f.CrossVV(b,this.m_v1.w.GetNegative())?f.CrossFV(1,b):f.CrossVF(b,1);
default:return e.b2Assert(!1),new l
}
};
y.prototype.GetClosestPoint=function(){
switch(this.m_count){
case 0:return e.b2Assert(!1),new l;
case 1:return this.m_v1.w;
case 2:return new l(this.m_v1.a*this.m_v1.w.x+this.m_v2.a*this.m_v2.w.x,this.m_v1.a*this.m_v1.w.y+this.m_v2.a*this.m_v2.w.y);
default:return e.b2Assert(!1),new l
}
};
y.prototype.GetWitnessPoints=function(b,c){
switch(this.m_count){
case 0:e.b2Assert(!1);
break;

case 1:b.SetV(this.m_v1.wA);
c.SetV(this.m_v1.wB);
break;
case 2:b.x=this.m_v1.a*this.m_v1.wA.x+this.m_v2.a*this.m_v2.wA.x;
b.y=this.m_v1.a*this.m_v1.wA.y+this.m_v2.a*this.m_v2.wA.y;
c.x=this.m_v1.a*this.m_v1.wB.x+this.m_v2.a*this.m_v2.wB.x;
c.y=this.m_v1.a*this.m_v1.wB.y+this.m_v2.a*this.m_v2.wB.y;
break;
case 3:c.x=b.x=this.m_v1.a*this.m_v1.wA.x+this.m_v2.a*this.m_v2.wA.x+this.m_v3.a*this.m_v3.wA.x;
c.y=b.y=this.m_v1.a*this.m_v1.wA.y+this.m_v2.a*this.m_v2.wA.y+this.m_v3.a*this.m_v3.wA.y;
break;
default:e.b2Assert(!1)
}
};

y.prototype.GetMetric=function(){
switch(this.m_count){
case 0:return e.b2Assert(!1),0;
case 1:return 0;
case 2:return f.SubtractVV(this.m_v1.w,this.m_v2.w).Length();
case 3:return f.CrossVV(f.SubtractVV(this.m_v2.w,this.m_v1.w),f.SubtractVV(this.m_v3.w,this.m_v1.w));
default:return e.b2Assert(!1),0
}
};
y.prototype.Solve2=function(){
var b=this.m_v1.w,c=this.m_v2.w,d=f.SubtractVV(c,b),b=-(b.x*d.x+b.y*d.y);
0>=b?this.m_count=this.m_v1.a=1:(c=c.x*d.x+c.y*d.y,0>=c?(this.m_count=this.m_v2.a=1,this.m_v1.Set(this.m_v2)):
(d=1/(c+b),this.m_v1.a=c*d,this.m_v2.a=b*d,this.m_count=2))
};
y.prototype.Solve3=function(){
var b=this.m_v1.w,c=this.m_v2.w,d=this.m_v3.w,e=f.SubtractVV(c,b),n=f.Dot(b,e),j=f.Dot(c,e),n=-n,g=f.SubtractVV(d,b),r=f.Dot(b,g),l=f.Dot(d,g),r=-r,t=f.SubtractVV(d,c),y=f.Dot(c,t),t=f.Dot(d,t),y=-y,g=f.CrossVV(e,g),e=g*f.CrossVV(c,d),d=g*f.CrossVV(d,b),b=g*f.CrossVV(b,c);
0>=n&&0>=r?this.m_count=this.m_v1.a=1:0<j&&0<n&&0>=b?(l=1/(j+n),this.m_v1.a=j*l,this.m_v2.a=n*l,this.m_count=2):0<l&&0<r&&0>=d?(j=1/(l+r),
this.m_v1.a=l*j,this.m_v3.a=r*j,this.m_count=2,this.m_v2.Set(this.m_v3)):0>=j&&0>=y?(this.m_count=this.m_v2.a=1,this.m_v1.Set(this.m_v2)):0>=l&&0>=t?(this.m_count=this.m_v3.a=1,this.m_v1.Set(this.m_v3)):0<t&&0<y&&0>=e?(j=1/(t+y),this.m_v2.a=t*j,this.m_v3.a=y*j,this.m_count=2,this.m_v1.Set(this.m_v3)):(j=1/(e+d+b),this.m_v1.a=e*j,this.m_v2.a=d*j,this.m_v3.a=b*j,this.m_count=3)
};
G.b2SimplexCache=function(){
this.indexA=new Vector_a2j_Number(3);
this.indexB=new Vector_a2j_Number(3)
};
F.b2SimplexVertex=
function(){

};
F.prototype.Set=function(b){
this.wA.SetV(b.wA);
this.wB.SetV(b.wB);
this.w.SetV(b.w);
this.a=b.a;
this.indexA=b.indexA;
this.indexB=b.indexB
};
N.b2TimeOfImpact=function(){

};
N.TimeOfImpact=function(b){
++N.b2_toiCalls;
var c=b.proxyA,d=b.proxyB,n=b.sweepA,j=b.sweepB;
e.b2Assert(n.t0==j.t0);
e.b2Assert(1-n.t0>Number.MIN_VALUE);
var g=c.m_radius+d.m_radius;
b=b.tolerance;
var r=0,l=0,t=0;
N.s_cache.count=0;
for(N.s_distanceInput.useRadii=!1;
){
n.GetTransform(N.s_xfA,r);
j.GetTransform(N.s_xfB,r);
N.s_distanceInput.proxyA=
c;
N.s_distanceInput.proxyB=d;
N.s_distanceInput.transformA=N.s_xfA;
N.s_distanceInput.transformB=N.s_xfB;
E.Distance(N.s_distanceOutput,N.s_cache,N.s_distanceInput);
if(0>=N.s_distanceOutput.distance){
r=1;
break
}N.s_fcn.Initialize(N.s_cache,c,N.s_xfA,d,N.s_xfB);
var y=N.s_fcn.Evaluate(N.s_xfA,N.s_xfB);
if(0>=y){
r=1;
break
}0==l&&(t=y>g?f.Max(g-b,0.75*g):f.Max(y-b,0.02*g));
if(y-t<0.5*b){
if(0==l){
r=1;
break
}break
}var F=r,m=r,L=1;
n.GetTransform(N.s_xfA,L);
j.GetTransform(N.s_xfB,L);
var G=N.s_fcn.Evaluate(N.s_xfA,
N.s_xfB);
if(G>=t){
r=1;
break
}for(var I=0;
){
var x=0,x=I&1?m+(t-y)*(L-m)/(G-y):0.5*(m+L);
n.GetTransform(N.s_xfA,x);
j.GetTransform(N.s_xfB,x);
var V=N.s_fcn.Evaluate(N.s_xfA,N.s_xfB);
if(f.Abs(V-t)<0.025*b){
F=x;
break
}V>t?(m=x,y=V):(L=x,G=V);
++I;
++N.b2_toiRootIters;
if(50==I)break
}N.b2_toiMaxRootIters=f.Max(N.b2_toiMaxRootIters,I);
if(F<(1+100*Number.MIN_VALUE)*r)break;
r=F;
l++;
++N.b2_toiIters;
if(1E3==l)break
}N.b2_toiMaxIters=f.Max(N.b2_toiMaxIters,l);
return r
};
Box2D.postDefs.push(function(){
Box2D.Collision.b2TimeOfImpact.b2_toiCalls=
0;
Box2D.Collision.b2TimeOfImpact.b2_toiIters=0;
Box2D.Collision.b2TimeOfImpact.b2_toiMaxIters=0;
Box2D.Collision.b2TimeOfImpact.b2_toiRootIters=0;
Box2D.Collision.b2TimeOfImpact.b2_toiMaxRootIters=0;
Box2D.Collision.b2TimeOfImpact.s_cache=new G;
Box2D.Collision.b2TimeOfImpact.s_distanceInput=new D;
Box2D.Collision.b2TimeOfImpact.s_xfA=new m;
Box2D.Collision.b2TimeOfImpact.s_xfB=new m;
Box2D.Collision.b2TimeOfImpact.s_fcn=new r;
Box2D.Collision.b2TimeOfImpact.s_distanceOutput=new x
});
V.b2TOIInput=function(){
this.proxyA=
new J;
this.proxyB=new J;
this.sweepA=new g;
this.sweepB=new g
};
I.b2WorldManifold=function(){
this.m_normal=new l
};
I.prototype.b2WorldManifold=function(){
this.m_points=new Vector(e.b2_maxManifoldPoints);
for(var b=0;
b<e.b2_maxManifoldPoints;
b++)this.m_points[b]=new l
};
I.prototype.Initialize=function(b,c,d,e,n){
void 0===d&&(d=0);
void 0===n&&(n=0);
if(0!=b.m_pointCount){
var f=0,j,g,r=0,t=0,l=0,y=0,F=0;
switch(b.m_type){
case C.e_circles:g=c.R;
j=b.m_localPoint;
f=c.position.x+g.col1.x*j.x+g.col2.x*j.y;
c=c.position.y+
g.col1.y*j.x+g.col2.y*j.y;
g=e.R;
j=b.m_points[0].m_localPoint;
b=e.position.x+g.col1.x*j.x+g.col2.x*j.y;
e=e.position.y+g.col1.y*j.x+g.col2.y*j.y;
j=b-f;
g=e-c;
r=j*j+g*g;
r>Number.MIN_VALUE*Number.MIN_VALUE?(r=Math.sqrt(r),this.m_normal.x=j/r,this.m_normal.y=g/r):(this.m_normal.x=1,this.m_normal.y=0);
j=c+d*this.m_normal.y;
e-=n*this.m_normal.y;
this.m_points[0].x=0.5*(f+d*this.m_normal.x+(b-n*this.m_normal.x));
this.m_points[0].y=0.5*(j+e);
break;
case C.e_faceA:g=c.R;
j=b.m_localPlaneNormal;
r=g.col1.x*j.x+g.col2.x*
j.y;
t=g.col1.y*j.x+g.col2.y*j.y;
g=c.R;
j=b.m_localPoint;
l=c.position.x+g.col1.x*j.x+g.col2.x*j.y;
y=c.position.y+g.col1.y*j.x+g.col2.y*j.y;
this.m_normal.x=r;
this.m_normal.y=t;
for(f=0;
f<b.m_pointCount;
f++)g=e.R,j=b.m_points[f].m_localPoint,F=e.position.x+g.col1.x*j.x+g.col2.x*j.y,j=e.position.y+g.col1.y*j.x+g.col2.y*j.y,this.m_points[f].x=F+0.5*(d-(F-l)*r-(j-y)*t-n)*r,this.m_points[f].y=j+0.5*(d-(F-l)*r-(j-y)*t-n)*t;
break;
case C.e_faceB:g=e.R;
j=b.m_localPlaneNormal;
r=g.col1.x*j.x+g.col2.x*j.y;
t=g.col1.y*
j.x+g.col2.y*j.y;
g=e.R;
j=b.m_localPoint;
l=e.position.x+g.col1.x*j.x+g.col2.x*j.y;
y=e.position.y+g.col1.y*j.x+g.col2.y*j.y;
this.m_normal.x=-r;
this.m_normal.y=-t;
for(f=0;
f<b.m_pointCount;
f++)g=c.R,j=b.m_points[f].m_localPoint,F=c.position.x+g.col1.x*j.x+g.col2.x*j.y,j=c.position.y+g.col1.y*j.x+g.col2.y*j.y,this.m_points[f].x=F+0.5*(n-(F-l)*r-(j-y)*t-d)*r,this.m_points[f].y=j+0.5*(n-(F-l)*r-(j-y)*t-d)*t
}
}
};
n.ClipVertex=function(){
this.v=new l;
this.id=new B
};
n.prototype.Set=function(b){
this.v.SetV(b.v);

this.id.Set(b.id)
};
t.Features=function(){

};
Object.defineProperty(t.prototype,"referenceEdge",{
enumerable:!1,configurable:!0,get:function(){
return this._referenceEdge
}
});
Object.defineProperty(t.prototype,"referenceEdge",{
enumerable:!1,configurable:!0,set:function(b){
void 0===b&&(b=0);
this._referenceEdge=b;
this._m_id._key=this._m_id._key&4294967040|this._referenceEdge&255
}
});
Object.defineProperty(t.prototype,"incidentEdge",{
enumerable:!1,configurable:!0,get:function(){
return this._incidentEdge
}
});
Object.defineProperty(t.prototype,
"incidentEdge",{
enumerable:!1,configurable:!0,set:function(b){
void 0===b&&(b=0);
this._incidentEdge=b;
this._m_id._key=this._m_id._key&4294902015|this._incidentEdge<<8&65280
}
});
Object.defineProperty(t.prototype,"incidentVertex",{
enumerable:!1,configurable:!0,get:function(){
return this._incidentVertex
}
});
Object.defineProperty(t.prototype,"incidentVertex",{
enumerable:!1,configurable:!0,set:function(b){
void 0===b&&(b=0);
this._incidentVertex=b;
this._m_id._key=this._m_id._key&4278255615|this._incidentVertex<<
16&16711680
}
});
Object.defineProperty(t.prototype,"flip",{
enumerable:!1,configurable:!0,get:function(){
return this._flip
}
});
Object.defineProperty(t.prototype,"flip",{
enumerable:!1,configurable:!0,set:function(b){
void 0===b&&(b=0);
this._flip=b;
this._m_id._key=this._m_id._key&16777215|this._flip<<24&4278190080
}
})
})();

(function(){
var b=Box2D.Common.b2Settings,c=Box2D.Collision.Shapes.b2CircleShape,d=Box2D.Collision.Shapes.b2EdgeChainDef,e=Box2D.Collision.Shapes.b2EdgeShape,f=Box2D.Collision.Shapes.b2MassData,g=Box2D.Collision.Shapes.b2PolygonShape,m=Box2D.Collision.Shapes.b2Shape,l=Box2D.Common.Math.b2Mat22,j=Box2D.Common.Math.b2Math,s=Box2D.Common.Math.b2Transform,q=Box2D.Common.Math.b2Vec2,z=Box2D.Collision.b2Distance,B=Box2D.Collision.b2DistanceInput,A=Box2D.Collision.b2DistanceOutput,E=Box2D.Collision.b2DistanceProxy,
D=Box2D.Collision.b2SimplexCache;
Box2D.inherit(c,Box2D.Collision.Shapes.b2Shape);
c.prototype.__super=Box2D.Collision.Shapes.b2Shape.prototype;
c.b2CircleShape=function(){
Box2D.Collision.Shapes.b2Shape.b2Shape.apply(this,arguments);
this.m_p=new q
};
c.prototype.Copy=function(){
var b=new c;
b.Set(this);
return b
};
c.prototype.Set=function(b){
this.__super.Set.call(this,b);
Box2D.is(b,c)&&this.m_p.SetV((b instanceof c?b:null).m_p)
};
c.prototype.TestPoint=function(b,c){
var d=b.R,e=b.position.x+(d.col1.x*this.m_p.x+
d.col2.x*this.m_p.y),d=b.position.y+(d.col1.y*this.m_p.x+d.col2.y*this.m_p.y),e=c.x-e,d=c.y-d;
return e*e+d*d<=this.m_radius*this.m_radius
};
c.prototype.RayCast=function(b,c,d){
var e=d.R,f=c.p1.x-(d.position.x+(e.col1.x*this.m_p.x+e.col2.x*this.m_p.y));
d=c.p1.y-(d.position.y+(e.col1.y*this.m_p.x+e.col2.y*this.m_p.y));
var e=c.p2.x-c.p1.x,j=c.p2.y-c.p1.y,g=f*e+d*j,l=e*e+j*j,m=g*g-l*(f*f+d*d-this.m_radius*this.m_radius);
if(0>m||l<Number.MIN_VALUE)return!1;
g=-(g+Math.sqrt(m));
return 0<=g&&g<=c.maxFraction*
l?(g/=l,b.fraction=g,b.normal.x=f+g*e,b.normal.y=d+g*j,b.normal.Normalize(),!0):!1
};
c.prototype.ComputeAABB=function(b,c){
var d=c.R,e=c.position.x+(d.col1.x*this.m_p.x+d.col2.x*this.m_p.y),d=c.position.y+(d.col1.y*this.m_p.x+d.col2.y*this.m_p.y);
b.lowerBound.Set(e-this.m_radius,d-this.m_radius);
b.upperBound.Set(e+this.m_radius,d+this.m_radius)
};
c.prototype.ComputeMass=function(c,d){
void 0===d&&(d=0);
c.mass=d*b.b2_pi*this.m_radius*this.m_radius;
c.center.SetV(this.m_p);
c.I=c.mass*(0.5*this.m_radius*
this.m_radius+(this.m_p.x*this.m_p.x+this.m_p.y*this.m_p.y))
};
c.prototype.ComputeSubmergedArea=function(b,c,d,e){
void 0===c&&(c=0);
d=j.MulX(d,this.m_p);
var f=-(j.Dot(b,d)-c);
if(f<-this.m_radius+Number.MIN_VALUE)return 0;
if(f>this.m_radius)return e.SetV(d),Math.PI*this.m_radius*this.m_radius;
c=this.m_radius*this.m_radius;
var g=f*f,f=c*(Math.asin(f/this.m_radius)+Math.PI/2)+f*Math.sqrt(c-g);
c=-2/3*Math.pow(c-g,1.5)/f;
e.x=d.x+b.x*c;
e.y=d.y+b.y*c;
return f
};
c.prototype.GetLocalPosition=function(){
return this.m_p
};

c.prototype.SetLocalPosition=function(b){
this.m_p.SetV(b)
};
c.prototype.GetRadius=function(){
return this.m_radius
};
c.prototype.SetRadius=function(b){
void 0===b&&(b=0);
this.m_radius=b
};
c.prototype.b2CircleShape=function(b){
void 0===b&&(b=0);
this.__super.b2Shape.call(this);
this.m_type=m.e_circleShape;
this.m_radius=b
};
d.b2EdgeChainDef=function(){

};
d.prototype.b2EdgeChainDef=function(){
this.vertexCount=0;
this.isALoop=!0;
this.vertices=[]
};
Box2D.inherit(e,Box2D.Collision.Shapes.b2Shape);
e.prototype.__super=
Box2D.Collision.Shapes.b2Shape.prototype;
e.b2EdgeShape=function(){
Box2D.Collision.Shapes.b2Shape.b2Shape.apply(this,arguments);
this.s_supportVec=new q;
this.m_v1=new q;
this.m_v2=new q;
this.m_coreV1=new q;
this.m_coreV2=new q;
this.m_normal=new q;
this.m_direction=new q;
this.m_cornerDir1=new q;
this.m_cornerDir2=new q
};
e.prototype.TestPoint=function(){
return!1
};
e.prototype.RayCast=function(b,c,d){
var e,f=c.p2.x-c.p1.x,j=c.p2.y-c.p1.y;
e=d.R;
var g=d.position.x+(e.col1.x*this.m_v1.x+e.col2.x*this.m_v1.y),
l=d.position.y+(e.col1.y*this.m_v1.x+e.col2.y*this.m_v1.y),m=d.position.y+(e.col1.y*this.m_v2.x+e.col2.y*this.m_v2.y)-l;
d=-(d.position.x+(e.col1.x*this.m_v2.x+e.col2.x*this.m_v2.y)-g);
e=100*Number.MIN_VALUE;
var q=-(f*m+j*d);
if(q>e){
var g=c.p1.x-g,s=c.p1.y-l,l=g*m+s*d;
if(0<=l&&l<=c.maxFraction*q&&(c=-f*s+j*g,-e*q<=c&&c<=q*(1+e)))return b.fraction=l/q,c=Math.sqrt(m*m+d*d),b.normal.x=m/c,b.normal.y=d/c,!0
}return!1
};
e.prototype.ComputeAABB=function(b,c){
var d=c.R,e=c.position.x+(d.col1.x*this.m_v1.x+
d.col2.x*this.m_v1.y),f=c.position.y+(d.col1.y*this.m_v1.x+d.col2.y*this.m_v1.y),j=c.position.x+(d.col1.x*this.m_v2.x+d.col2.x*this.m_v2.y),d=c.position.y+(d.col1.y*this.m_v2.x+d.col2.y*this.m_v2.y);
e<j?(b.lowerBound.x=e,b.upperBound.x=j):(b.lowerBound.x=j,b.upperBound.x=e);
f<d?(b.lowerBound.y=f,b.upperBound.y=d):(b.lowerBound.y=d,b.upperBound.y=f)
};
e.prototype.ComputeMass=function(b){
b.mass=0;
b.center.SetV(this.m_v1);
b.I=0
};
e.prototype.ComputeSubmergedArea=function(b,c,d,e){
void 0===c&&(c=0);
var f=
new q(b.x*c,b.y*c),g=j.MulX(d,this.m_v1);
d=j.MulX(d,this.m_v2);
var l=j.Dot(b,g)-c;
b=j.Dot(b,d)-c;
if(0<l){
if(0<b)return 0;
g.x=-b/(l-b)*g.x+l/(l-b)*d.x;
g.y=-b/(l-b)*g.y+l/(l-b)*d.y
}else 0<b&&(d.x=-b/(l-b)*g.x+l/(l-b)*d.x,d.y=-b/(l-b)*g.y+l/(l-b)*d.y);
e.x=(f.x+g.x+d.x)/3;
e.y=(f.y+g.y+d.y)/3;
return 0.5*((g.x-f.x)*(d.y-f.y)-(g.y-f.y)*(d.x-f.x))
};
e.prototype.GetLength=function(){
return this.m_length
};
e.prototype.GetVertex1=function(){
return this.m_v1
};
e.prototype.GetVertex2=function(){
return this.m_v2
};

e.prototype.GetCoreVertex1=function(){
return this.m_coreV1
};
e.prototype.GetCoreVertex2=function(){
return this.m_coreV2
};
e.prototype.GetNormalVector=function(){
return this.m_normal
};
e.prototype.GetDirectionVector=function(){
return this.m_direction
};
e.prototype.GetCorner1Vector=function(){
return this.m_cornerDir1
};
e.prototype.GetCorner2Vector=function(){
return this.m_cornerDir2
};
e.prototype.Corner1IsConvex=function(){
return this.m_cornerConvex1
};
e.prototype.Corner2IsConvex=function(){
return this.m_cornerConvex2
};

e.prototype.GetFirstVertex=function(b){
var c=b.R;
return new q(b.position.x+(c.col1.x*this.m_coreV1.x+c.col2.x*this.m_coreV1.y),b.position.y+(c.col1.y*this.m_coreV1.x+c.col2.y*this.m_coreV1.y))
};
e.prototype.GetNextEdge=function(){
return this.m_nextEdge
};
e.prototype.GetPrevEdge=function(){
return this.m_prevEdge
};
e.prototype.Support=function(b,c,d){
void 0===c&&(c=0);
void 0===d&&(d=0);
var e=b.R,f=b.position.x+(e.col1.x*this.m_coreV1.x+e.col2.x*this.m_coreV1.y),j=b.position.y+(e.col1.y*this.m_coreV1.x+
e.col2.y*this.m_coreV1.y),g=b.position.x+(e.col1.x*this.m_coreV2.x+e.col2.x*this.m_coreV2.y);
b=b.position.y+(e.col1.y*this.m_coreV2.x+e.col2.y*this.m_coreV2.y);
f*c+j*d>g*c+b*d?(this.s_supportVec.x=f,this.s_supportVec.y=j):(this.s_supportVec.x=g,this.s_supportVec.y=b);
return this.s_supportVec
};
e.prototype.b2EdgeShape=function(c,d){
this.__super.b2Shape.call(this);
this.m_type=m.e_edgeShape;
this.m_nextEdge=this.m_prevEdge=null;
this.m_v1=c;
this.m_v2=d;
this.m_direction.Set(this.m_v2.x-this.m_v1.x,this.m_v2.y-
this.m_v1.y);
this.m_length=this.m_direction.Normalize();
this.m_normal.Set(this.m_direction.y,-this.m_direction.x);
this.m_coreV1.Set(-b.b2_toiSlop*(this.m_normal.x-this.m_direction.x)+this.m_v1.x,-b.b2_toiSlop*(this.m_normal.y-this.m_direction.y)+this.m_v1.y);
this.m_coreV2.Set(-b.b2_toiSlop*(this.m_normal.x+this.m_direction.x)+this.m_v2.x,-b.b2_toiSlop*(this.m_normal.y+this.m_direction.y)+this.m_v2.y);
this.m_cornerDir1=this.m_normal;
this.m_cornerDir2.Set(-this.m_normal.x,-this.m_normal.y)
};
e.prototype.SetPrevEdge=
function(b,c,d,e){
this.m_prevEdge=b;
this.m_coreV1=c;
this.m_cornerDir1=d;
this.m_cornerConvex1=e
};
e.prototype.SetNextEdge=function(b,c,d,e){
this.m_nextEdge=b;
this.m_coreV2=c;
this.m_cornerDir2=d;
this.m_cornerConvex2=e
};
f.b2MassData=function(){
this.mass=0;
this.center=new q(0,0);
this.I=0
};
Box2D.inherit(g,Box2D.Collision.Shapes.b2Shape);
g.prototype.__super=Box2D.Collision.Shapes.b2Shape.prototype;
g.b2PolygonShape=function(){
Box2D.Collision.Shapes.b2Shape.b2Shape.apply(this,arguments)
};
g.prototype.Copy=
function(){
var b=new g;
b.Set(this);
return b
};
g.prototype.Set=function(b){
this.__super.Set.call(this,b);
if(Box2D.is(b,g)){
b=b instanceof g?b:null;
this.m_centroid.SetV(b.m_centroid);
this.m_vertexCount=b.m_vertexCount;
this.Reserve(this.m_vertexCount);
for(var c=0;
c<this.m_vertexCount;
c++)this.m_vertices[c].SetV(b.m_vertices[c]),this.m_normals[c].SetV(b.m_normals[c])
}
};
g.prototype.SetAsArray=function(b,c){
void 0===c&&(c=0);
for(var d=new Vector,e=0,f,e=0;
e<b.length;
++e)f=b[e],d.push(f);
this.SetAsVector(d,
c)
};
g.AsArray=function(b,c){
void 0===c&&(c=0);
var d=new g;
d.SetAsArray(b,c);
return d
};
g.prototype.SetAsVector=function(c,d){
void 0===d&&(d=0);
0==d&&(d=c.length);
b.b2Assert(2<=d);
this.m_vertexCount=d;
this.Reserve(d);
for(var e=0,e=0;
e<this.m_vertexCount;
e++)this.m_vertices[e].SetV(c[e]);
for(e=0;
e<this.m_vertexCount;
++e){
var f=parseInt(e),l=parseInt(e+1<this.m_vertexCount?e+1:0),f=j.SubtractVV(this.m_vertices[l],this.m_vertices[f]);
b.b2Assert(f.LengthSquared()>Number.MIN_VALUE);
this.m_normals[e].SetV(j.CrossVF(f,
1));
this.m_normals[e].Normalize()
}this.m_centroid=g.ComputeCentroid(this.m_vertices,this.m_vertexCount)
};
g.AsVector=function(b,c){
void 0===c&&(c=0);
var d=new g;
d.SetAsVector(b,c);
return d
};
g.prototype.SetAsBox=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
this.m_vertexCount=4;
this.Reserve(4);
this.m_vertices[0].Set(-b,-c);
this.m_vertices[1].Set(b,-c);
this.m_vertices[2].Set(b,c);
this.m_vertices[3].Set(-b,c);
this.m_normals[0].Set(0,-1);
this.m_normals[1].Set(1,0);
this.m_normals[2].Set(0,1);
this.m_normals[3].Set(-1,
0);
this.m_centroid.SetZero()
};
g.AsBox=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
var d=new g;
d.SetAsBox(b,c);
return d
};
g.prototype.SetAsOrientedBox=function(b,c,d,e){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===d&&(d=null);
void 0===e&&(e=0);
this.m_vertexCount=4;
this.Reserve(4);
this.m_vertices[0].Set(-b,-c);
this.m_vertices[1].Set(b,-c);
this.m_vertices[2].Set(b,c);
this.m_vertices[3].Set(-b,c);
this.m_normals[0].Set(0,-1);
this.m_normals[1].Set(1,0);
this.m_normals[2].Set(0,1);
this.m_normals[3].Set(-1,
0);
this.m_centroid=d;
b=new s;
b.position=d;
b.R.Set(e);
for(d=0;
d<this.m_vertexCount;
++d)this.m_vertices[d]=j.MulX(b,this.m_vertices[d]),this.m_normals[d]=j.MulMV(b.R,this.m_normals[d])
};
g.AsOrientedBox=function(b,c,d,e){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===d&&(d=null);
void 0===e&&(e=0);
var f=new g;
f.SetAsOrientedBox(b,c,d,e);
return f
};
g.prototype.SetAsEdge=function(b,c){
this.m_vertexCount=2;
this.Reserve(2);
this.m_vertices[0].SetV(b);
this.m_vertices[1].SetV(c);
this.m_centroid.x=0.5*(b.x+c.x);

this.m_centroid.y=0.5*(b.y+c.y);
this.m_normals[0]=j.CrossVF(j.SubtractVV(c,b),1);
this.m_normals[0].Normalize();
this.m_normals[1].x=-this.m_normals[0].x;
this.m_normals[1].y=-this.m_normals[0].y
};
g.AsEdge=function(b,c){
var d=new g;
d.SetAsEdge(b,c);
return d
};
g.prototype.TestPoint=function(b,c){
var d;
d=b.R;
for(var e=c.x-b.position.x,f=c.y-b.position.y,j=e*d.col1.x+f*d.col1.y,g=e*d.col2.x+f*d.col2.y,l=0;
l<this.m_vertexCount;
++l)if(d=this.m_vertices[l],e=j-d.x,f=g-d.y,d=this.m_normals[l],0<d.x*e+d.y*f)return!1;

return!0
};
g.prototype.RayCast=function(b,c,d){
var e=0,f=c.maxFraction,j=0,g=0,l,m,j=c.p1.x-d.position.x,g=c.p1.y-d.position.y;
l=d.R;
var q=j*l.col1.x+g*l.col1.y,s=j*l.col2.x+g*l.col2.y,j=c.p2.x-d.position.x,g=c.p2.y-d.position.y;
l=d.R;
c=j*l.col1.x+g*l.col1.y-q;
l=j*l.col2.x+g*l.col2.y-s;
for(var z=-1,r=0;
r<this.m_vertexCount;
++r){
m=this.m_vertices[r];
j=m.x-q;
g=m.y-s;
m=this.m_normals[r];
j=m.x*j+m.y*g;
g=m.x*c+m.y*l;
if(0==g){
if(0>j)return!1
}else 0>g&&j<e*g?(e=j/g,z=r):0<g&&j<f*g&&(f=j/g);
if(f<e-Number.MIN_VALUE)return!1
}return 0<=
z?(b.fraction=e,l=d.R,m=this.m_normals[z],b.normal.x=l.col1.x*m.x+l.col2.x*m.y,b.normal.y=l.col1.y*m.x+l.col2.y*m.y,!0):!1
};
g.prototype.ComputeAABB=function(b,c){
for(var d=c.R,e=this.m_vertices[0],f=c.position.x+(d.col1.x*e.x+d.col2.x*e.y),j=c.position.y+(d.col1.y*e.x+d.col2.y*e.y),g=f,l=j,m=1;
m<this.m_vertexCount;
++m)var e=this.m_vertices[m],q=c.position.x+(d.col1.x*e.x+d.col2.x*e.y),e=c.position.y+(d.col1.y*e.x+d.col2.y*e.y),f=f<q?f:q,j=j<e?j:e,g=g>q?g:q,l=l>e?l:e;
b.lowerBound.x=f-this.m_radius;

b.lowerBound.y=j-this.m_radius;
b.upperBound.x=g+this.m_radius;
b.upperBound.y=l+this.m_radius
};
g.prototype.ComputeMass=function(b,c){
void 0===c&&(c=0);
if(2==this.m_vertexCount)b.center.x=0.5*(this.m_vertices[0].x+this.m_vertices[1].x),b.center.y=0.5*(this.m_vertices[0].y+this.m_vertices[1].y),b.mass=0,b.I=0;
else{
for(var d=0,e=0,f=0,j=0,g=1/3,l=0;
l<this.m_vertexCount;
++l)var m=this.m_vertices[l],q=l+1<this.m_vertexCount?this.m_vertices[parseInt(l+1)]:this.m_vertices[0],s=m.x-0,z=m.y-0,r=q.x-0,y=q.y-
0,G=s*y-z*r,F=0.5*G,f=f+F,d=d+F*g*(0+m.x+q.x),e=e+F*g*(0+m.y+q.y),m=s,j=j+G*(g*(0.25*(m*m+r*m+r*r)+(0*m+0*r))+0+(g*(0.25*(z*z+y*z+y*y)+(0*z+0*y))+0));
b.mass=c*f;
b.center.Set(d*(1/f),e*(1/f));
b.I=c*j
}
};
g.prototype.ComputeSubmergedArea=function(b,c,d,e){
void 0===c&&(c=0);
var g=j.MulTMV(d.R,b),l=c-j.Dot(b,d.position),m=new Vector_a2j_Number,s=0,z=-1;
c=-1;
var B=!1;
for(b=b=0;
b<this.m_vertexCount;
++b){
m[b]=j.Dot(g,this.m_vertices[b])-l;
var A=m[b]<-Number.MIN_VALUE;
0<b&&(A?B||(z=b-1,s++):B&&(c=b-1,s++));

B=A
}switch(s){
case 0:return B?(b=new f,this.ComputeMass(b,1),e.SetV(j.MulX(d,b.center)),b.mass):0;
case 1:-1==z?z=this.m_vertexCount-1:c=this.m_vertexCount-1
}b=parseInt((z+1)%this.m_vertexCount);
g=parseInt((c+1)%this.m_vertexCount);
l=(0-m[z])/(m[b]-m[z]);
m=(0-m[c])/(m[g]-m[c]);
z=new q(this.m_vertices[z].x*(1-l)+this.m_vertices[b].x*l,this.m_vertices[z].y*(1-l)+this.m_vertices[b].y*l);
c=new q(this.m_vertices[c].x*(1-m)+this.m_vertices[g].x*m,this.m_vertices[c].y*(1-m)+this.m_vertices[g].y*m);
m=0;
l=
new q;
for(s=this.m_vertices[b];
b!=g;
)b=(b+1)%this.m_vertexCount,B=b==g?c:this.m_vertices[b],A=0.5*((s.x-z.x)*(B.y-z.y)-(s.y-z.y)*(B.x-z.x)),m+=A,l.x+=A*(z.x+s.x+B.x)/3,l.y+=A*(z.y+s.y+B.y)/3,s=B;
l.Multiply(1/m);
e.SetV(j.MulX(d,l));
return m
};
g.prototype.GetVertexCount=function(){
return this.m_vertexCount
};
g.prototype.GetVertices=function(){
return this.m_vertices
};
g.prototype.GetNormals=function(){
return this.m_normals
};
g.prototype.GetSupport=function(b){
for(var c=0,d=this.m_vertices[0].x*b.x+this.m_vertices[0].y*
b.y,e=1;
e<this.m_vertexCount;
++e){
var f=this.m_vertices[e].x*b.x+this.m_vertices[e].y*b.y;
f>d&&(c=e,d=f)
}return c
};
g.prototype.GetSupportVertex=function(b){
for(var c=0,d=this.m_vertices[0].x*b.x+this.m_vertices[0].y*b.y,e=1;
e<this.m_vertexCount;
++e){
var f=this.m_vertices[e].x*b.x+this.m_vertices[e].y*b.y;
f>d&&(c=e,d=f)
}return this.m_vertices[c]
};
g.prototype.Validate=function(){
return!1
};
g.prototype.b2PolygonShape=function(){
this.__super.b2Shape.call(this);
this.m_type=m.e_polygonShape;
this.m_centroid=
new q;
this.m_vertices=new Vector;
this.m_normals=new Vector
};
g.prototype.Reserve=function(b){
void 0===b&&(b=0);
for(var c=parseInt(this.m_vertices.length);
c<b;
c++)this.m_vertices[c]=new q,this.m_normals[c]=new q
};
g.ComputeCentroid=function(b,c){
void 0===c&&(c=0);
for(var d=new q,e=0,f=1/3,j=0;
j<c;
++j){
var g=b[j],l=j+1<c?b[parseInt(j+1)]:b[0],m=0.5*((g.x-0)*(l.y-0)-(g.y-0)*(l.x-0)),e=e+m;
d.x+=m*f*(0+g.x+l.x);
d.y+=m*f*(0+g.y+l.y)
}d.x*=1/e;
d.y*=1/e;
return d
};
g.ComputeOBB=function(b,c,d){
void 0===d&&(d=
0);
for(var e=0,f=new Vector(d+1),e=0;
e<d;
++e)f[e]=c[e];
f[d]=f[0];
c=Number.MAX_VALUE;
for(e=1;
e<=d;
++e){
for(var j=f[parseInt(e-1)],g=f[e].x-j.x,l=f[e].y-j.y,m=Math.sqrt(g*g+l*l),g=g/m,l=l/m,q=-l,s=g,z=m=Number.MAX_VALUE,r=-Number.MAX_VALUE,y=-Number.MAX_VALUE,G=0;
G<d;
++G){
var F=f[G].x-j.x,N=f[G].y-j.y,V=g*F+l*N,F=q*F+s*N;
V<m&&(m=V);
F<z&&(z=F);
V>r&&(r=V);
F>y&&(y=F)
}G=(r-m)*(y-z);
G<0.95*c&&(c=G,b.R.col1.x=g,b.R.col1.y=l,b.R.col2.x=q,b.R.col2.y=s,g=0.5*(m+r),l=0.5*(z+y),q=b.R,b.center.x=j.x+(q.col1.x*
g+q.col2.x*l),b.center.y=j.y+(q.col1.y*g+q.col2.y*l),b.extents.x=0.5*(r-m),b.extents.y=0.5*(y-z))
}
};
Box2D.postDefs.push(function(){
Box2D.Collision.Shapes.b2PolygonShape.s_mat=new l
});
m.b2Shape=function(){

};
m.prototype.Copy=function(){
return null
};
m.prototype.Set=function(b){
this.m_radius=b.m_radius
};
m.prototype.GetType=function(){
return this.m_type
};
m.prototype.TestPoint=function(){
return!1
};
m.prototype.RayCast=function(){
return!1
};
m.prototype.ComputeAABB=function(){

};
m.prototype.ComputeMass=function(){

};

m.prototype.ComputeSubmergedArea=function(){
return 0
};
m.TestOverlap=function(b,c,d,e){
var f=new B;
f.proxyA=new E;
f.proxyA.Set(b);
f.proxyB=new E;
f.proxyB.Set(d);
f.transformA=c;
f.transformB=e;
f.useRadii=!0;
b=new D;
b.count=0;
c=new A;
z.Distance(c,b,f);
return c.distance<10*Number.MIN_VALUE
};
m.prototype.b2Shape=function(){
this.m_type=m.e_unknownShape;
this.m_radius=b.b2_linearSlop
};
Box2D.postDefs.push(function(){
Box2D.Collision.Shapes.b2Shape.e_unknownShape=-1;
Box2D.Collision.Shapes.b2Shape.e_circleShape=
0;
Box2D.Collision.Shapes.b2Shape.e_polygonShape=1;
Box2D.Collision.Shapes.b2Shape.e_edgeShape=2;
Box2D.Collision.Shapes.b2Shape.e_shapeTypeCount=3;
Box2D.Collision.Shapes.b2Shape.e_hitCollide=1;
Box2D.Collision.Shapes.b2Shape.e_missCollide=0;
Box2D.Collision.Shapes.b2Shape.e_startsInsideCollide=-1
})
})();

(function(){
var b=Box2D.Common.b2Color,c=Box2D.Common.b2Settings,d=Box2D.Common.Math.b2Math;
b.b2Color=function(){
this._b=this._g=this._r=0
};
b.prototype.b2Color=function(b,c,g){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===g&&(g=0);
this._r=Box2D.parseUInt(255*d.Clamp(b,0,1));
this._g=Box2D.parseUInt(255*d.Clamp(c,0,1));
this._b=Box2D.parseUInt(255*d.Clamp(g,0,1))
};
b.prototype.Set=function(b,c,g){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===g&&(g=0);
this._r=Box2D.parseUInt(255*d.Clamp(b,0,1));
this._g=
Box2D.parseUInt(255*d.Clamp(c,0,1));
this._b=Box2D.parseUInt(255*d.Clamp(g,0,1))
};
Object.defineProperty(b.prototype,"r",{
enumerable:!1,configurable:!0,set:function(b){
void 0===b&&(b=0);
this._r=Box2D.parseUInt(255*d.Clamp(b,0,1))
}
});
Object.defineProperty(b.prototype,"g",{
enumerable:!1,configurable:!0,set:function(b){
void 0===b&&(b=0);
this._g=Box2D.parseUInt(255*d.Clamp(b,0,1))
}
});
Object.defineProperty(b.prototype,"b",{
enumerable:!1,configurable:!0,set:function(b){
void 0===b&&(b=0);
this._b=Box2D.parseUInt(255*
d.Clamp(b,0,1))
}
});
Object.defineProperty(b.prototype,"color",{
enumerable:!1,configurable:!0,get:function(){
return this._r<<16|this._g<<8|this._b
}
});
c.b2Settings=function(){

};
c.b2MixFriction=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
return Math.sqrt(b*c)
};
c.b2MixRestitution=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
return b>c?b:c
};
c.b2Assert=function(b){
if(!b)throw"Assertion Failed";

};
Box2D.postDefs.push(function(){
Box2D.Common.b2Settings.VERSION="2.1alpha";
Box2D.Common.b2Settings.USHRT_MAX=
65535;
Box2D.Common.b2Settings.b2_pi=Math.PI;
Box2D.Common.b2Settings.b2_maxManifoldPoints=2;
Box2D.Common.b2Settings.b2_aabbExtension=0.1;
Box2D.Common.b2Settings.b2_aabbMultiplier=2;
Box2D.Common.b2Settings.b2_polygonRadius=2*c.b2_linearSlop;
Box2D.Common.b2Settings.b2_linearSlop=0.005;
Box2D.Common.b2Settings.b2_angularSlop=2/180*c.b2_pi;
Box2D.Common.b2Settings.b2_toiSlop=8*c.b2_linearSlop;
Box2D.Common.b2Settings.b2_maxTOIContactsPerIsland=32;
Box2D.Common.b2Settings.b2_maxTOIJointsPerIsland=32;
Box2D.Common.b2Settings.b2_velocityThreshold=
1;
Box2D.Common.b2Settings.b2_maxLinearCorrection=0.2;
Box2D.Common.b2Settings.b2_maxAngularCorrection=8/180*c.b2_pi;
Box2D.Common.b2Settings.b2_maxTranslation=2;
Box2D.Common.b2Settings.b2_maxTranslationSquared=c.b2_maxTranslation*c.b2_maxTranslation;
Box2D.Common.b2Settings.b2_maxRotation=0.5*c.b2_pi;
Box2D.Common.b2Settings.b2_maxRotationSquared=c.b2_maxRotation*c.b2_maxRotation;
Box2D.Common.b2Settings.b2_contactBaumgarte=0.2;
Box2D.Common.b2Settings.b2_timeToSleep=0.5;
Box2D.Common.b2Settings.b2_linearSleepTolerance=
0.01;
Box2D.Common.b2Settings.b2_angularSleepTolerance=2/180*c.b2_pi
})
})();

(function(){
var b=Box2D.Common.Math.b2Mat22,c=Box2D.Common.Math.b2Mat33,d=Box2D.Common.Math.b2Math,e=Box2D.Common.Math.b2Sweep,f=Box2D.Common.Math.b2Transform,g=Box2D.Common.Math.b2Vec2,m=Box2D.Common.Math.b2Vec3;
b.b2Mat22=function(){
this.col1=new g;
this.col2=new g
};
b.prototype.b2Mat22=function(){
this.SetIdentity()
};
b.FromAngle=function(c){
void 0===c&&(c=0);
var d=new b;
d.Set(c);
return d
};
b.FromVV=function(c,d){
var e=new b;
e.SetVV(c,d);
return e
};
b.prototype.Set=function(b){
void 0===b&&(b=0);
var c=
Math.cos(b);
b=Math.sin(b);
this.col1.x=c;
this.col2.x=-b;
this.col1.y=b;
this.col2.y=c
};
b.prototype.SetVV=function(b,c){
this.col1.SetV(b);
this.col2.SetV(c)
};
b.prototype.Copy=function(){
var c=new b;
c.SetM(this);
return c
};
b.prototype.SetM=function(b){
this.col1.SetV(b.col1);
this.col2.SetV(b.col2)
};
b.prototype.AddM=function(b){
this.col1.x+=b.col1.x;
this.col1.y+=b.col1.y;
this.col2.x+=b.col2.x;
this.col2.y+=b.col2.y
};
b.prototype.SetIdentity=function(){
this.col1.x=1;
this.col2.x=0;
this.col1.y=0;
this.col2.y=1
};

b.prototype.SetZero=function(){
this.col1.x=0;
this.col2.x=0;
this.col1.y=0;
this.col2.y=0
};
b.prototype.GetAngle=function(){
return Math.atan2(this.col1.y,this.col1.x)
};
b.prototype.GetInverse=function(b){
var c=this.col1.x,d=this.col2.x,e=this.col1.y,f=this.col2.y,g=c*f-d*e;
0!=g&&(g=1/g);
b.col1.x=g*f;
b.col2.x=-g*d;
b.col1.y=-g*e;
b.col2.y=g*c;
return b
};
b.prototype.Solve=function(b,c,d){
void 0===c&&(c=0);
void 0===d&&(d=0);
var e=this.col1.x,f=this.col2.x,g=this.col1.y,m=this.col2.y,E=e*m-f*g;
0!=E&&(E=1/E);

b.x=E*(m*c-f*d);
b.y=E*(e*d-g*c);
return b
};
b.prototype.Abs=function(){
this.col1.Abs();
this.col2.Abs()
};
c.b2Mat33=function(){
this.col1=new m;
this.col2=new m;
this.col3=new m
};
c.prototype.b2Mat33=function(b,c,d){
void 0===b&&(b=null);
void 0===c&&(c=null);
void 0===d&&(d=null);
!b&&!c&&!d?(this.col1.SetZero(),this.col2.SetZero(),this.col3.SetZero()):(this.col1.SetV(b),this.col2.SetV(c),this.col3.SetV(d))
};
c.prototype.SetVVV=function(b,c,d){
this.col1.SetV(b);
this.col2.SetV(c);
this.col3.SetV(d)
};
c.prototype.Copy=
function(){
return new c(this.col1,this.col2,this.col3)
};
c.prototype.SetM=function(b){
this.col1.SetV(b.col1);
this.col2.SetV(b.col2);
this.col3.SetV(b.col3)
};
c.prototype.AddM=function(b){
this.col1.x+=b.col1.x;
this.col1.y+=b.col1.y;
this.col1.z+=b.col1.z;
this.col2.x+=b.col2.x;
this.col2.y+=b.col2.y;
this.col2.z+=b.col2.z;
this.col3.x+=b.col3.x;
this.col3.y+=b.col3.y;
this.col3.z+=b.col3.z
};
c.prototype.SetIdentity=function(){
this.col1.x=1;
this.col2.x=0;
this.col3.x=0;
this.col1.y=0;
this.col2.y=1;
this.col3.y=0;

this.col1.z=0;
this.col2.z=0;
this.col3.z=1
};
c.prototype.SetZero=function(){
this.col1.x=0;
this.col2.x=0;
this.col3.x=0;
this.col1.y=0;
this.col2.y=0;
this.col3.y=0;
this.col1.z=0;
this.col2.z=0;
this.col3.z=0
};
c.prototype.Solve22=function(b,c,d){
void 0===c&&(c=0);
void 0===d&&(d=0);
var e=this.col1.x,f=this.col2.x,g=this.col1.y,m=this.col2.y,E=e*m-f*g;
0!=E&&(E=1/E);
b.x=E*(m*c-f*d);
b.y=E*(e*d-g*c);
return b
};
c.prototype.Solve33=function(b,c,d,e){
void 0===c&&(c=0);
void 0===d&&(d=0);
void 0===e&&(e=0);
var f=this.col1.x,
g=this.col1.y,m=this.col1.z,E=this.col2.x,D=this.col2.y,x=this.col2.z,J=this.col3.x,H=this.col3.y,O=this.col3.z,P=f*(D*O-x*H)+g*(x*J-E*O)+m*(E*H-D*J);
0!=P&&(P=1/P);
b.x=P*(c*(D*O-x*H)+d*(x*J-E*O)+e*(E*H-D*J));
b.y=P*(f*(d*O-e*H)+g*(e*J-c*O)+m*(c*H-d*J));
b.z=P*(f*(D*e-x*d)+g*(x*c-E*e)+m*(E*d-D*c));
return b
};
d.b2Math=function(){

};
d.IsValid=function(b){
void 0===b&&(b=0);
return isFinite(b)
};
d.Dot=function(b,c){
return b.x*c.x+b.y*c.y
};
d.CrossVV=function(b,c){
return b.x*c.y-b.y*c.x
};
d.CrossVF=function(b,
c){
void 0===c&&(c=0);
return new g(c*b.y,-c*b.x)
};
d.CrossFV=function(b,c){
void 0===b&&(b=0);
return new g(-b*c.y,b*c.x)
};
d.MulMV=function(b,c){
return new g(b.col1.x*c.x+b.col2.x*c.y,b.col1.y*c.x+b.col2.y*c.y)
};
d.MulTMV=function(b,c){
return new g(d.Dot(c,b.col1),d.Dot(c,b.col2))
};
d.MulX=function(b,c){
var e=d.MulMV(b.R,c);
e.x+=b.position.x;
e.y+=b.position.y;
return e
};
d.MulXT=function(b,c){
var e=d.SubtractVV(c,b.position),f=e.x*b.R.col1.x+e.y*b.R.col1.y;
e.y=e.x*b.R.col2.x+e.y*b.R.col2.y;
e.x=f;
return e
};

d.AddVV=function(b,c){
return new g(b.x+c.x,b.y+c.y)
};
d.SubtractVV=function(b,c){
return new g(b.x-c.x,b.y-c.y)
};
d.Distance=function(b,c){
var d=b.x-c.x,e=b.y-c.y;
return Math.sqrt(d*d+e*e)
};
d.DistanceSquared=function(b,c){
var d=b.x-c.x,e=b.y-c.y;
return d*d+e*e
};
d.MulFV=function(b,c){
void 0===b&&(b=0);
return new g(b*c.x,b*c.y)
};
d.AddMM=function(c,e){
return b.FromVV(d.AddVV(c.col1,e.col1),d.AddVV(c.col2,e.col2))
};
d.MulMM=function(c,e){
return b.FromVV(d.MulMV(c,e.col1),d.MulMV(c,e.col2))
};
d.MulTMM=function(c,
e){
var f=new g(d.Dot(c.col1,e.col1),d.Dot(c.col2,e.col1)),m=new g(d.Dot(c.col1,e.col2),d.Dot(c.col2,e.col2));
return b.FromVV(f,m)
};
d.Abs=function(b){
void 0===b&&(b=0);
return 0<b?b:-b
};
d.AbsV=function(b){
return new g(d.Abs(b.x),d.Abs(b.y))
};
d.AbsM=function(c){
return b.FromVV(d.AbsV(c.col1),d.AbsV(c.col2))
};
d.Min=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
return b<c?b:c
};
d.MinV=function(b,c){
return new g(d.Min(b.x,c.x),d.Min(b.y,c.y))
};
d.Max=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);

return b>c?b:c
};
d.MaxV=function(b,c){
return new g(d.Max(b.x,c.x),d.Max(b.y,c.y))
};
d.Clamp=function(b,c,d){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===d&&(d=0);
return b<c?c:b>d?d:b
};
d.ClampV=function(b,c,e){
return d.MaxV(c,d.MinV(b,e))
};
d.Swap=function(b,c){
var d=b[0];
b[0]=c[0];
c[0]=d
};
d.Random=function(){
return 2*Math.random()-1
};
d.RandomRange=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
var d=Math.random();
return(c-b)*d+b
};
d.NextPowerOfTwo=function(b){
void 0===b&&(b=0);
b|=b>>1&2147483647;
b|=
b>>2&1073741823;
b|=b>>4&268435455;
b|=b>>8&16777215;
return(b|b>>16&65535)+1
};
d.IsPowerOfTwo=function(b){
void 0===b&&(b=0);
return 0<b&&0==(b&b-1)
};
Box2D.postDefs.push(function(){
Box2D.Common.Math.b2Math.b2Vec2_zero=new g(0,0);
Box2D.Common.Math.b2Math.b2Mat22_identity=b.FromVV(new g(1,0),new g(0,1));
Box2D.Common.Math.b2Math.b2Transform_identity=new f(d.b2Vec2_zero,d.b2Mat22_identity)
});
e.b2Sweep=function(){
this.localCenter=new g;
this.c0=new g;
this.c=new g
};
e.prototype.Set=function(b){
this.localCenter.SetV(b.localCenter);

this.c0.SetV(b.c0);
this.c.SetV(b.c);
this.a0=b.a0;
this.a=b.a;
this.t0=b.t0
};
e.prototype.Copy=function(){
var b=new e;
b.localCenter.SetV(this.localCenter);
b.c0.SetV(this.c0);
b.c.SetV(this.c);
b.a0=this.a0;
b.a=this.a;
b.t0=this.t0;
return b
};
e.prototype.GetTransform=function(b,c){
void 0===c&&(c=0);
b.position.x=(1-c)*this.c0.x+c*this.c.x;
b.position.y=(1-c)*this.c0.y+c*this.c.y;
b.R.Set((1-c)*this.a0+c*this.a);
var d=b.R;
b.position.x-=d.col1.x*this.localCenter.x+d.col2.x*this.localCenter.y;
b.position.y-=d.col1.y*
this.localCenter.x+d.col2.y*this.localCenter.y
};
e.prototype.Advance=function(b){
void 0===b&&(b=0);
if(this.t0<b&&1-this.t0>Number.MIN_VALUE){
var c=(b-this.t0)/(1-this.t0);
this.c0.x=(1-c)*this.c0.x+c*this.c.x;
this.c0.y=(1-c)*this.c0.y+c*this.c.y;
this.a0=(1-c)*this.a0+c*this.a;
this.t0=b
}
};
f.b2Transform=function(){
this.position=new g;
this.R=new b
};
f.prototype.b2Transform=function(b,c){
void 0===b&&(b=null);
void 0===c&&(c=null);
b&&(this.position.SetV(b),this.R.SetM(c))
};
f.prototype.Initialize=function(b,
c){
this.position.SetV(b);
this.R.SetM(c)
};
f.prototype.SetIdentity=function(){
this.position.SetZero();
this.R.SetIdentity()
};
f.prototype.Set=function(b){
this.position.SetV(b.position);
this.R.SetM(b.R)
};
f.prototype.GetAngle=function(){
return Math.atan2(this.R.col1.y,this.R.col1.x)
};
g.b2Vec2=function(){

};
g.prototype.b2Vec2=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
this.x=b;
this.y=c
};
g.prototype.SetZero=function(){
this.y=this.x=0
};
g.prototype.Set=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);

this.x=b;
this.y=c
};
g.prototype.SetV=function(b){
this.x=b.x;
this.y=b.y
};
g.prototype.GetNegative=function(){
return new g(-this.x,-this.y)
};
g.prototype.NegativeSelf=function(){
this.x=-this.x;
this.y=-this.y
};
g.Make=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
return new g(b,c)
};
g.prototype.Copy=function(){
return new g(this.x,this.y)
};
g.prototype.Add=function(b){
this.x+=b.x;
this.y+=b.y
};
g.prototype.Subtract=function(b){
this.x-=b.x;
this.y-=b.y
};
g.prototype.Multiply=function(b){
void 0===b&&(b=0);
this.x*=
b;
this.y*=b
};
g.prototype.MulM=function(b){
var c=this.x;
this.x=b.col1.x*c+b.col2.x*this.y;
this.y=b.col1.y*c+b.col2.y*this.y
};
g.prototype.MulTM=function(b){
var c=d.Dot(this,b.col1);
this.y=d.Dot(this,b.col2);
this.x=c
};
g.prototype.CrossVF=function(b){
void 0===b&&(b=0);
var c=this.x;
this.x=b*this.y;
this.y=-b*c
};
g.prototype.CrossFV=function(b){
void 0===b&&(b=0);
var c=this.x;
this.x=-b*this.y;
this.y=b*c
};
g.prototype.MinV=function(b){
this.x=this.x<b.x?this.x:b.x;
this.y=this.y<b.y?this.y:b.y
};
g.prototype.MaxV=
function(b){
this.x=this.x>b.x?this.x:b.x;
this.y=this.y>b.y?this.y:b.y
};
g.prototype.Abs=function(){
0>this.x&&(this.x=-this.x);
0>this.y&&(this.y=-this.y)
};
g.prototype.Length=function(){
return Math.sqrt(this.x*this.x+this.y*this.y)
};
g.prototype.LengthSquared=function(){
return this.x*this.x+this.y*this.y
};
g.prototype.Normalize=function(){
var b=Math.sqrt(this.x*this.x+this.y*this.y);
if(b<Number.MIN_VALUE)return 0;
var c=1/b;
this.x*=c;
this.y*=c;
return b
};
g.prototype.IsValid=function(){
return d.IsValid(this.x)&&
d.IsValid(this.y)
};
m.b2Vec3=function(){

};
m.prototype.b2Vec3=function(b,c,d){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===d&&(d=0);
this.x=b;
this.y=c;
this.z=d
};
m.prototype.SetZero=function(){
this.x=this.y=this.z=0
};
m.prototype.Set=function(b,c,d){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===d&&(d=0);
this.x=b;
this.y=c;
this.z=d
};
m.prototype.SetV=function(b){
this.x=b.x;
this.y=b.y;
this.z=b.z
};
m.prototype.GetNegative=function(){
return new m(-this.x,-this.y,-this.z)
};
m.prototype.NegativeSelf=function(){
this.x=
-this.x;
this.y=-this.y;
this.z=-this.z
};
m.prototype.Copy=function(){
return new m(this.x,this.y,this.z)
};
m.prototype.Add=function(b){
this.x+=b.x;
this.y+=b.y;
this.z+=b.z
};
m.prototype.Subtract=function(b){
this.x-=b.x;
this.y-=b.y;
this.z-=b.z
};
m.prototype.Multiply=function(b){
void 0===b&&(b=0);
this.x*=b;
this.y*=b;
this.z*=b
}
})();

(function(){
var b=Box2D.Common.Math.b2Math,c=Box2D.Common.Math.b2Sweep,d=Box2D.Common.Math.b2Transform,e=Box2D.Common.Math.b2Vec2,f=Box2D.Common.b2Color,g=Box2D.Common.b2Settings,m=Box2D.Collision.b2AABB,l=Box2D.Collision.b2ContactPoint,j=Box2D.Collision.b2DynamicTreeBroadPhase,s=Box2D.Collision.b2RayCastInput,q=Box2D.Collision.b2RayCastOutput,z=Box2D.Collision.Shapes.b2CircleShape,B=Box2D.Collision.Shapes.b2EdgeShape,A=Box2D.Collision.Shapes.b2MassData,E=Box2D.Collision.Shapes.b2PolygonShape,D=Box2D.Collision.Shapes.b2Shape,
x=Box2D.Dynamics.b2Body,J=Box2D.Dynamics.b2BodyDef,H=Box2D.Dynamics.b2ContactFilter,O=Box2D.Dynamics.b2ContactImpulse,P=Box2D.Dynamics.b2ContactListener,R=Box2D.Dynamics.b2ContactManager,C=Box2D.Dynamics.b2DebugDraw,ba=Box2D.Dynamics.b2DestructionListener,M=Box2D.Dynamics.b2FilterData,Q=Box2D.Dynamics.b2Fixture,Z=Box2D.Dynamics.b2FixtureDef,T=Box2D.Dynamics.b2Island,r=Box2D.Dynamics.b2TimeStep,y=Box2D.Dynamics.b2World,G=Box2D.Dynamics.Contacts.b2Contact,F=Box2D.Dynamics.Contacts.b2ContactFactory,
N=Box2D.Dynamics.Contacts.b2ContactSolver,V=Box2D.Dynamics.Joints.b2Joint,I=Box2D.Dynamics.Joints.b2PulleyJoint;
x.b2Body=function(){
this.m_xf=new d;
this.m_sweep=new c;
this.m_linearVelocity=new e;
this.m_force=new e
};
x.prototype.connectEdges=function(c,d,e){
void 0===e&&(e=0);
var f=Math.atan2(d.GetDirectionVector().y,d.GetDirectionVector().x);
e=b.MulFV(Math.tan(0.5*(f-e)),d.GetDirectionVector());
e=b.SubtractVV(e,d.GetNormalVector());
e=b.MulFV(g.b2_toiSlop,e);
e=b.AddVV(e,d.GetVertex1());
var j=b.AddVV(c.GetDirectionVector(),
d.GetDirectionVector());
j.Normalize();
var r=0<b.Dot(c.GetDirectionVector(),d.GetNormalVector());
c.SetNextEdge(d,e,j,r);
d.SetPrevEdge(c,e,j,r);
return f
};
x.prototype.CreateFixture=function(b){
if(!0==this.m_world.IsLocked())return null;
var c=new Q;
c.Create(this,this.m_xf,b);
this.m_flags&x.e_activeFlag&&c.CreateProxy(this.m_world.m_contactManager.m_broadPhase,this.m_xf);
c.m_next=this.m_fixtureList;
this.m_fixtureList=c;
++this.m_fixtureCount;
c.m_body=this;
0<c.m_density&&this.ResetMassData();
this.m_world.m_flags|=
y.e_newFixture;
return c
};
x.prototype.CreateFixture2=function(b,c){
void 0===c&&(c=0);
var d=new Z;
d.shape=b;
d.density=c;
return this.CreateFixture(d)
};
x.prototype.DestroyFixture=function(b){
if(!0!=this.m_world.IsLocked()){
for(var c=this.m_fixtureList,d=null;
null!=c;
){
if(c==b){
d?d.m_next=b.m_next:this.m_fixtureList=b.m_next;
break
}d=c;
c=c.m_next
}for(c=this.m_contactList;
c;
){
var d=c.contact,c=c.next,e=d.GetFixtureA(),f=d.GetFixtureB();
(b==e||b==f)&&this.m_world.m_contactManager.Destroy(d)
}this.m_flags&
x.e_activeFlag&&b.DestroyProxy(this.m_world.m_contactManager.m_broadPhase);
b.Destroy();
b.m_body=null;
b.m_next=null;
--this.m_fixtureCount;
this.ResetMassData()
}
};
x.prototype.SetPositionAndAngle=function(b,c){
void 0===c&&(c=0);
var d;
if(!0!=this.m_world.IsLocked()){
this.m_xf.R.Set(c);
this.m_xf.position.SetV(b);
d=this.m_xf.R;
var e=this.m_sweep.localCenter;
this.m_sweep.c.x=d.col1.x*e.x+d.col2.x*e.y;
this.m_sweep.c.y=d.col1.y*e.x+d.col2.y*e.y;
this.m_sweep.c.x+=this.m_xf.position.x;
this.m_sweep.c.y+=this.m_xf.position.y;

this.m_sweep.c0.SetV(this.m_sweep.c);
this.m_sweep.a0=this.m_sweep.a=c;
e=this.m_world.m_contactManager.m_broadPhase;
for(d=this.m_fixtureList;
d;
d=d.m_next)d.Synchronize(e,this.m_xf,this.m_xf);
this.m_world.m_contactManager.FindNewContacts()
}
};
x.prototype.SetTransform=function(b){
this.SetPositionAndAngle(b.position,b.GetAngle())
};
x.prototype.GetTransform=function(){
return this.m_xf
};
x.prototype.GetPosition=function(){
return this.m_xf.position
};
x.prototype.SetPosition=function(b){
this.SetPositionAndAngle(b,
this.GetAngle())
};
x.prototype.GetAngle=function(){
return this.m_sweep.a
};
x.prototype.SetAngle=function(b){
void 0===b&&(b=0);
this.SetPositionAndAngle(this.GetPosition(),b)
};
x.prototype.GetWorldCenter=function(){
return this.m_sweep.c
};
x.prototype.GetLocalCenter=function(){
return this.m_sweep.localCenter
};
x.prototype.SetLinearVelocity=function(b){
this.m_type!=x.b2_staticBody&&this.m_linearVelocity.SetV(b)
};
x.prototype.GetLinearVelocity=function(){
return this.m_linearVelocity
};
x.prototype.SetAngularVelocity=
function(b){
void 0===b&&(b=0);
this.m_type!=x.b2_staticBody&&(this.m_angularVelocity=b)
};
x.prototype.GetAngularVelocity=function(){
return this.m_angularVelocity
};
x.prototype.GetDefinition=function(){
var b=new J;
b.type=this.GetType();
b.allowSleep=(this.m_flags&x.e_allowSleepFlag)==x.e_allowSleepFlag;
b.angle=this.GetAngle();
b.angularDamping=this.m_angularDamping;
b.angularVelocity=this.m_angularVelocity;
b.fixedRotation=(this.m_flags&x.e_fixedRotationFlag)==x.e_fixedRotationFlag;
b.bullet=(this.m_flags&
x.e_bulletFlag)==x.e_bulletFlag;
b.awake=(this.m_flags&x.e_awakeFlag)==x.e_awakeFlag;
b.linearDamping=this.m_linearDamping;
b.linearVelocity.SetV(this.GetLinearVelocity());
b.position=this.GetPosition();
b.userData=this.GetUserData();
return b
};
x.prototype.ApplyForce=function(b,c){
this.m_type==x.b2_dynamicBody&&(!1==this.IsAwake()&&this.SetAwake(!0),this.m_force.x+=b.x,this.m_force.y+=b.y,this.m_torque+=(c.x-this.m_sweep.c.x)*b.y-(c.y-this.m_sweep.c.y)*b.x)
};
x.prototype.ApplyTorque=function(b){
void 0===
b&&(b=0);
this.m_type==x.b2_dynamicBody&&(!1==this.IsAwake()&&this.SetAwake(!0),this.m_torque+=b)
};
x.prototype.ApplyImpulse=function(b,c){
this.m_type==x.b2_dynamicBody&&(!1==this.IsAwake()&&this.SetAwake(!0),this.m_linearVelocity.x+=this.m_invMass*b.x,this.m_linearVelocity.y+=this.m_invMass*b.y,this.m_angularVelocity+=this.m_invI*((c.x-this.m_sweep.c.x)*b.y-(c.y-this.m_sweep.c.y)*b.x))
};
x.prototype.Split=function(c){
for(var d=this.GetLinearVelocity().Copy(),e=this.GetAngularVelocity(),f=this.GetWorldCenter(),
g=this.m_world.CreateBody(this.GetDefinition()),j,r=this.m_fixtureList;
r;
)if(c(r)){
var l=r.m_next;
j?j.m_next=l:this.m_fixtureList=l;
this.m_fixtureCount--;
r.m_next=g.m_fixtureList;
g.m_fixtureList=r;
g.m_fixtureCount++;
r.m_body=g;
r=l
}else j=r,r=r.m_next;
this.ResetMassData();
g.ResetMassData();
j=this.GetWorldCenter();
c=g.GetWorldCenter();
j=b.AddVV(d,b.CrossFV(e,b.SubtractVV(j,f)));
d=b.AddVV(d,b.CrossFV(e,b.SubtractVV(c,f)));
this.SetLinearVelocity(j);
g.SetLinearVelocity(d);
this.SetAngularVelocity(e);
g.SetAngularVelocity(e);

this.SynchronizeFixtures();
g.SynchronizeFixtures();
return g
};
x.prototype.Merge=function(b){
var c;
for(c=b.m_fixtureList;
c;
){
var d=c.m_next;
b.m_fixtureCount--;
c.m_next=this.m_fixtureList;
this.m_fixtureList=c;
this.m_fixtureCount++;
c.m_body=f;
c=d
}e.m_fixtureCount=0;
var e=this,f=b;
e.GetWorldCenter();
f.GetWorldCenter();
e.GetLinearVelocity().Copy();
f.GetLinearVelocity().Copy();
e.GetAngularVelocity();
f.GetAngularVelocity();
e.ResetMassData();
this.SynchronizeFixtures()
};
x.prototype.GetMass=function(){
return this.m_mass
};

x.prototype.GetInertia=function(){
return this.m_I
};
x.prototype.GetMassData=function(b){
b.mass=this.m_mass;
b.I=this.m_I;
b.center.SetV(this.m_sweep.localCenter)
};
x.prototype.SetMassData=function(c){
g.b2Assert(!1==this.m_world.IsLocked());
if(!0!=this.m_world.IsLocked()&&this.m_type==x.b2_dynamicBody){
this.m_invI=this.m_I=this.m_invMass=0;
this.m_mass=c.mass;
0>=this.m_mass&&(this.m_mass=1);
this.m_invMass=1/this.m_mass;
0<c.I&&0==(this.m_flags&x.e_fixedRotationFlag)&&(this.m_I=c.I-this.m_mass*(c.center.x*
c.center.x+c.center.y*c.center.y),this.m_invI=1/this.m_I);
var d=this.m_sweep.c.Copy();
this.m_sweep.localCenter.SetV(c.center);
this.m_sweep.c0.SetV(b.MulX(this.m_xf,this.m_sweep.localCenter));
this.m_sweep.c.SetV(this.m_sweep.c0);
this.m_linearVelocity.x+=this.m_angularVelocity*-(this.m_sweep.c.y-d.y);
this.m_linearVelocity.y+=this.m_angularVelocity*+(this.m_sweep.c.x-d.x)
}
};
x.prototype.ResetMassData=function(){
this.m_invI=this.m_I=this.m_invMass=this.m_mass=0;
this.m_sweep.localCenter.SetZero();
if(!(this.m_type==
x.b2_staticBody||this.m_type==x.b2_kinematicBody)){
for(var c=e.Make(0,0),d=this.m_fixtureList;
d;
d=d.m_next)if(0!=d.m_density){
var f=d.GetMassData();
this.m_mass+=f.mass;
c.x+=f.center.x*f.mass;
c.y+=f.center.y*f.mass;
this.m_I+=f.I
}0<this.m_mass?(this.m_invMass=1/this.m_mass,c.x*=this.m_invMass,c.y*=this.m_invMass):this.m_invMass=this.m_mass=1;
0<this.m_I&&0==(this.m_flags&x.e_fixedRotationFlag)?(this.m_I-=this.m_mass*(c.x*c.x+c.y*c.y),this.m_I*=this.m_inertiaScale,g.b2Assert(0<this.m_I),this.m_invI=1/
this.m_I):this.m_invI=this.m_I=0;
d=this.m_sweep.c.Copy();
this.m_sweep.localCenter.SetV(c);
this.m_sweep.c0.SetV(b.MulX(this.m_xf,this.m_sweep.localCenter));
this.m_sweep.c.SetV(this.m_sweep.c0);
this.m_linearVelocity.x+=this.m_angularVelocity*-(this.m_sweep.c.y-d.y);
this.m_linearVelocity.y+=this.m_angularVelocity*+(this.m_sweep.c.x-d.x)
}
};
x.prototype.GetWorldPoint=function(b){
var c=this.m_xf.R;
b=new e(c.col1.x*b.x+c.col2.x*b.y,c.col1.y*b.x+c.col2.y*b.y);
b.x+=this.m_xf.position.x;
b.y+=this.m_xf.position.y;

return b
};
x.prototype.GetWorldVector=function(c){
return b.MulMV(this.m_xf.R,c)
};
x.prototype.GetLocalPoint=function(c){
return b.MulXT(this.m_xf,c)
};
x.prototype.GetLocalVector=function(c){
return b.MulTMV(this.m_xf.R,c)
};
x.prototype.GetLinearVelocityFromWorldPoint=function(b){
return new e(this.m_linearVelocity.x-this.m_angularVelocity*(b.y-this.m_sweep.c.y),this.m_linearVelocity.y+this.m_angularVelocity*(b.x-this.m_sweep.c.x))
};
x.prototype.GetLinearVelocityFromLocalPoint=function(b){
var c=this.m_xf.R;

b=new e(c.col1.x*b.x+c.col2.x*b.y,c.col1.y*b.x+c.col2.y*b.y);
b.x+=this.m_xf.position.x;
b.y+=this.m_xf.position.y;
return new e(this.m_linearVelocity.x-this.m_angularVelocity*(b.y-this.m_sweep.c.y),this.m_linearVelocity.y+this.m_angularVelocity*(b.x-this.m_sweep.c.x))
};
x.prototype.GetLinearDamping=function(){
return this.m_linearDamping
};
x.prototype.SetLinearDamping=function(b){
void 0===b&&(b=0);
this.m_linearDamping=b
};
x.prototype.GetAngularDamping=function(){
return this.m_angularDamping
};
x.prototype.SetAngularDamping=
function(b){
void 0===b&&(b=0);
this.m_angularDamping=b
};
x.prototype.SetType=function(b){
void 0===b&&(b=0);
if(this.m_type!=b){
this.m_type=b;
this.ResetMassData();
this.m_type==x.b2_staticBody&&(this.m_linearVelocity.SetZero(),this.m_angularVelocity=0);
this.SetAwake(!0);
this.m_force.SetZero();
this.m_torque=0;
for(b=this.m_contactList;
b;
b=b.next)b.contact.FlagForFiltering()
}
};
x.prototype.GetType=function(){
return this.m_type
};
x.prototype.SetBullet=function(b){
this.m_flags=b?this.m_flags|x.e_bulletFlag:this.m_flags&
~x.e_bulletFlag
};
x.prototype.IsBullet=function(){
return(this.m_flags&x.e_bulletFlag)==x.e_bulletFlag
};
x.prototype.SetSleepingAllowed=function(b){
b?this.m_flags|=x.e_allowSleepFlag:(this.m_flags&=~x.e_allowSleepFlag,this.SetAwake(!0))
};
x.prototype.SetAwake=function(b){
b?(this.m_flags|=x.e_awakeFlag,this.m_sleepTime=0):(this.m_flags&=~x.e_awakeFlag,this.m_sleepTime=0,this.m_linearVelocity.SetZero(),this.m_angularVelocity=0,this.m_force.SetZero(),this.m_torque=0)
};
x.prototype.IsAwake=function(){
return(this.m_flags&
x.e_awakeFlag)==x.e_awakeFlag
};
x.prototype.SetFixedRotation=function(b){
this.m_flags=b?this.m_flags|x.e_fixedRotationFlag:this.m_flags&~x.e_fixedRotationFlag;
this.ResetMassData()
};
x.prototype.IsFixedRotation=function(){
return(this.m_flags&x.e_fixedRotationFlag)==x.e_fixedRotationFlag
};
x.prototype.SetActive=function(b){
if(b!=this.IsActive()){
var c;
if(b){
this.m_flags|=x.e_activeFlag;
b=this.m_world.m_contactManager.m_broadPhase;
for(c=this.m_fixtureList;
c;
c=c.m_next)c.CreateProxy(b,this.m_xf)
}else{
this.m_flags&=
~x.e_activeFlag;
b=this.m_world.m_contactManager.m_broadPhase;
for(c=this.m_fixtureList;
c;
c=c.m_next)c.DestroyProxy(b);
for(b=this.m_contactList;
b;
)c=b,b=b.next,this.m_world.m_contactManager.Destroy(c.contact);
this.m_contactList=null
}
}
};
x.prototype.IsActive=function(){
return(this.m_flags&x.e_activeFlag)==x.e_activeFlag
};
x.prototype.IsSleepingAllowed=function(){
return(this.m_flags&x.e_allowSleepFlag)==x.e_allowSleepFlag
};
x.prototype.GetFixtureList=function(){
return this.m_fixtureList
};
x.prototype.GetJointList=
function(){
return this.m_jointList
};
x.prototype.GetControllerList=function(){
return this.m_controllerList
};
x.prototype.GetContactList=function(){
return this.m_contactList
};
x.prototype.GetNext=function(){
return this.m_next
};
x.prototype.GetUserData=function(){
return this.m_userData
};
x.prototype.SetUserData=function(b){
this.m_userData=b
};
x.prototype.GetWorld=function(){
return this.m_world
};
x.prototype.b2Body=function(b,c){
this.m_flags=0;
b.bullet&&(this.m_flags|=x.e_bulletFlag);
b.fixedRotation&&(this.m_flags|=
x.e_fixedRotationFlag);
b.allowSleep&&(this.m_flags|=x.e_allowSleepFlag);
b.awake&&(this.m_flags|=x.e_awakeFlag);
b.active&&(this.m_flags|=x.e_activeFlag);
this.m_world=c;
this.m_xf.position.SetV(b.position);
this.m_xf.R.Set(b.angle);
this.m_sweep.localCenter.SetZero();
this.m_sweep.t0=1;
this.m_sweep.a0=this.m_sweep.a=b.angle;
var d=this.m_xf.R,e=this.m_sweep.localCenter;
this.m_sweep.c.x=d.col1.x*e.x+d.col2.x*e.y;
this.m_sweep.c.y=d.col1.y*e.x+d.col2.y*e.y;
this.m_sweep.c.x+=this.m_xf.position.x;
this.m_sweep.c.y+=
this.m_xf.position.y;
this.m_sweep.c0.SetV(this.m_sweep.c);
this.m_contactList=this.m_controllerList=this.m_jointList=null;
this.m_controllerCount=0;
this.m_next=this.m_prev=null;
this.m_linearVelocity.SetV(b.linearVelocity);
this.m_angularVelocity=b.angularVelocity;
this.m_linearDamping=b.linearDamping;
this.m_angularDamping=b.angularDamping;
this.m_force.Set(0,0);
this.m_sleepTime=this.m_torque=0;
this.m_type=b.type;
this.m_invMass=this.m_type==x.b2_dynamicBody?this.m_mass=1:this.m_mass=0;
this.m_invI=this.m_I=
0;
this.m_inertiaScale=b.inertiaScale;
this.m_userData=b.userData;
this.m_fixtureList=null;
this.m_fixtureCount=0
};
x.prototype.SynchronizeFixtures=function(){
var b=x.s_xf1;
b.R.Set(this.m_sweep.a0);
var c=b.R,d=this.m_sweep.localCenter;
b.position.x=this.m_sweep.c0.x-(c.col1.x*d.x+c.col2.x*d.y);
b.position.y=this.m_sweep.c0.y-(c.col1.y*d.x+c.col2.y*d.y);
d=this.m_world.m_contactManager.m_broadPhase;
for(c=this.m_fixtureList;
c;
c=c.m_next)c.Synchronize(d,b,this.m_xf)
};
x.prototype.SynchronizeTransform=function(){
this.m_xf.R.Set(this.m_sweep.a);

var b=this.m_xf.R,c=this.m_sweep.localCenter;
this.m_xf.position.x=this.m_sweep.c.x-(b.col1.x*c.x+b.col2.x*c.y);
this.m_xf.position.y=this.m_sweep.c.y-(b.col1.y*c.x+b.col2.y*c.y)
};
x.prototype.ShouldCollide=function(b){
if(this.m_type!=x.b2_dynamicBody&&b.m_type!=x.b2_dynamicBody)return!1;
for(var c=this.m_jointList;
c;
c=c.next)if(c.other==b&&!1==c.joint.m_collideConnected)return!1;
return!0
};
x.prototype.Advance=function(b){
void 0===b&&(b=0);
this.m_sweep.Advance(b);
this.m_sweep.c.SetV(this.m_sweep.c0);
this.m_sweep.a=
this.m_sweep.a0;
this.SynchronizeTransform()
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.b2Body.s_xf1=new d;
Box2D.Dynamics.b2Body.e_islandFlag=1;
Box2D.Dynamics.b2Body.e_awakeFlag=2;
Box2D.Dynamics.b2Body.e_allowSleepFlag=4;
Box2D.Dynamics.b2Body.e_bulletFlag=8;
Box2D.Dynamics.b2Body.e_fixedRotationFlag=16;
Box2D.Dynamics.b2Body.e_activeFlag=32;
Box2D.Dynamics.b2Body.b2_staticBody=0;
Box2D.Dynamics.b2Body.b2_kinematicBody=1;
Box2D.Dynamics.b2Body.b2_dynamicBody=2
});
J.b2BodyDef=function(){
this.position=
new e;
this.linearVelocity=new e
};
J.prototype.b2BodyDef=function(){
this.userData=null;
this.position.Set(0,0);
this.angle=0;
this.linearVelocity.Set(0,0);
this.angularDamping=this.linearDamping=this.angularVelocity=0;
this.awake=this.allowSleep=!0;
this.bullet=this.fixedRotation=!1;
this.type=x.b2_staticBody;
this.active=!0;
this.inertiaScale=1
};
H.b2ContactFilter=function(){

};
H.prototype.ShouldCollide=function(b,c){
var d=b.GetFilterData(),e=c.GetFilterData();
return d.groupIndex==e.groupIndex&&0!=d.groupIndex?
0<d.groupIndex:0!=(d.maskBits&e.categoryBits)&&0!=(d.categoryBits&e.maskBits)
};
H.prototype.RayCollide=function(b,c){
return!b?!0:this.ShouldCollide(b instanceof Q?b:null,c)
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.b2ContactFilter.b2_defaultFilter=new H
});
O.b2ContactImpulse=function(){
this.normalImpulses=new Vector_a2j_Number(g.b2_maxManifoldPoints);
this.tangentImpulses=new Vector_a2j_Number(g.b2_maxManifoldPoints)
};
P.b2ContactListener=function(){

};
P.prototype.BeginContact=function(){

};
P.prototype.EndContact=
function(){

};
P.prototype.PreSolve=function(){

};
P.prototype.PostSolve=function(){

};
Box2D.postDefs.push(function(){
Box2D.Dynamics.b2ContactListener.b2_defaultListener=new P
});
R.b2ContactManager=function(){

};
R.prototype.b2ContactManager=function(){
this.m_world=null;
this.m_contactCount=0;
this.m_contactFilter=H.b2_defaultFilter;
this.m_contactListener=P.b2_defaultListener;
this.m_contactFactory=new F(this.m_allocator);
this.m_broadPhase=new j
};
R.prototype.AddPair=function(b,c){
var d=b instanceof Q?b:null,
e=c instanceof Q?c:null,f=d.GetBody(),g=e.GetBody();
if(f!=g){
for(var j=g.GetContactList();
j;
){
if(j.other==f){
var r=j.contact.GetFixtureA(),l=j.contact.GetFixtureB();
if(r==d&&l==e||r==e&&l==d)return
}j=j.next
}!1!=g.ShouldCollide(f)&&!1!=this.m_contactFilter.ShouldCollide(d,e)&&(j=this.m_contactFactory.Create(d,e),d=j.GetFixtureA(),e=j.GetFixtureB(),f=d.m_body,g=e.m_body,j.m_prev=null,j.m_next=this.m_world.m_contactList,null!=this.m_world.m_contactList&&(this.m_world.m_contactList.m_prev=j),this.m_world.m_contactList=
j,j.m_nodeA.contact=j,j.m_nodeA.other=g,j.m_nodeA.prev=null,j.m_nodeA.next=f.m_contactList,null!=f.m_contactList&&(f.m_contactList.prev=j.m_nodeA),f.m_contactList=j.m_nodeA,j.m_nodeB.contact=j,j.m_nodeB.other=f,j.m_nodeB.prev=null,j.m_nodeB.next=g.m_contactList,null!=g.m_contactList&&(g.m_contactList.prev=j.m_nodeB),g.m_contactList=j.m_nodeB,++this.m_world.m_contactCount)
}
};
R.prototype.FindNewContacts=function(){
this.m_broadPhase.UpdatePairs(Box2D.generateCallback(this,this.AddPair))
};
R.prototype.Destroy=
function(b){
var c=b.GetFixtureA(),d=b.GetFixtureB(),c=c.GetBody(),d=d.GetBody();
b.IsTouching()&&this.m_contactListener.EndContact(b);
b.m_prev&&(b.m_prev.m_next=b.m_next);
b.m_next&&(b.m_next.m_prev=b.m_prev);
b==this.m_world.m_contactList&&(this.m_world.m_contactList=b.m_next);
b.m_nodeA.prev&&(b.m_nodeA.prev.next=b.m_nodeA.next);
b.m_nodeA.next&&(b.m_nodeA.next.prev=b.m_nodeA.prev);
b.m_nodeA==c.m_contactList&&(c.m_contactList=b.m_nodeA.next);
b.m_nodeB.prev&&(b.m_nodeB.prev.next=b.m_nodeB.next);
b.m_nodeB.next&&
(b.m_nodeB.next.prev=b.m_nodeB.prev);
b.m_nodeB==d.m_contactList&&(d.m_contactList=b.m_nodeB.next);
this.m_contactFactory.Destroy(b);
--this.m_contactCount
};
R.prototype.Collide=function(){
for(var b=this.m_world.m_contactList;
b;
){
var c=b.GetFixtureA(),d=b.GetFixtureB(),e=c.GetBody(),f=d.GetBody();
if(!1==e.IsAwake()&&!1==f.IsAwake())b=b.GetNext();
else{
if(b.m_flags&G.e_filterFlag){
if(!1==f.ShouldCollide(e)){
c=b;
b=c.GetNext();
this.Destroy(c);
continue
}if(!1==this.m_contactFilter.ShouldCollide(c,d)){
c=b;
b=
c.GetNext();
this.Destroy(c);
continue
}b.m_flags&=~G.e_filterFlag
}!1==this.m_broadPhase.TestOverlap(c.m_proxy,d.m_proxy)?(c=b,b=c.GetNext(),this.Destroy(c)):(b.Update(this.m_contactListener),b=b.GetNext())
}
}
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.b2ContactManager.s_evalCP=new l
});
C.b2DebugDraw=function(){

};
C.prototype.b2DebugDraw=function(){

};
C.prototype.SetFlags=function(){

};
C.prototype.GetFlags=function(){

};
C.prototype.AppendFlags=function(){

};
C.prototype.ClearFlags=function(){

};
C.prototype.SetSprite=
function(){

};
C.prototype.GetSprite=function(){

};
C.prototype.SetDrawScale=function(){

};
C.prototype.GetDrawScale=function(){

};
C.prototype.SetLineThickness=function(){

};
C.prototype.GetLineThickness=function(){

};
C.prototype.SetAlpha=function(){

};
C.prototype.GetAlpha=function(){

};
C.prototype.SetFillAlpha=function(){

};
C.prototype.GetFillAlpha=function(){

};
C.prototype.SetXFormScale=function(){

};
C.prototype.GetXFormScale=function(){

};
C.prototype.DrawPolygon=function(){

};
C.prototype.DrawSolidPolygon=function(){

};

C.prototype.DrawCircle=function(){

};
C.prototype.DrawSolidCircle=function(){

};
C.prototype.DrawSegment=function(){

};
C.prototype.DrawTransform=function(){

};
Box2D.postDefs.push(function(){
Box2D.Dynamics.b2DebugDraw.e_shapeBit=1;
Box2D.Dynamics.b2DebugDraw.e_jointBit=2;
Box2D.Dynamics.b2DebugDraw.e_aabbBit=4;
Box2D.Dynamics.b2DebugDraw.e_pairBit=8;
Box2D.Dynamics.b2DebugDraw.e_centerOfMassBit=16;
Box2D.Dynamics.b2DebugDraw.e_controllerBit=32
});
ba.b2DestructionListener=function(){

};
ba.prototype.SayGoodbyeJoint=
function(){

};
ba.prototype.SayGoodbyeFixture=function(){

};
M.b2FilterData=function(){
this.categoryBits=1;
this.maskBits=65535;
this.groupIndex=0
};
M.prototype.Copy=function(){
var b=new M;
b.categoryBits=this.categoryBits;
b.maskBits=this.maskBits;
b.groupIndex=this.groupIndex;
return b
};
Q.b2Fixture=function(){
this.m_filter=new M
};
Q.prototype.GetType=function(){
return this.m_shape.GetType()
};
Q.prototype.GetShape=function(){
return this.m_shape
};
Q.prototype.SetSensor=function(b){
if(this.m_isSensor!=b&&(this.m_isSensor=
b,null!=this.m_body))for(b=this.m_body.GetContactList();
b;
){
var c=b.contact,d=c.GetFixtureA(),e=c.GetFixtureB();
if(d==this||e==this)c.SetSensor(d.IsSensor()||e.IsSensor());
b=b.next
}
};
Q.prototype.IsSensor=function(){
return this.m_isSensor
};
Q.prototype.SetFilterData=function(b){
this.m_filter=b.Copy();
if(!this.m_body)for(b=this.m_body.GetContactList();
b;
){
var c=b.contact,d=c.GetFixtureA(),e=c.GetFixtureB();
(d==this||e==this)&&c.FlagForFiltering();
b=b.next
}
};
Q.prototype.GetFilterData=function(){
return this.m_filter.Copy()
};

Q.prototype.GetBody=function(){
return this.m_body
};
Q.prototype.GetNext=function(){
return this.m_next
};
Q.prototype.GetUserData=function(){
return this.m_userData
};
Q.prototype.SetUserData=function(b){
this.m_userData=b
};
Q.prototype.TestPoint=function(b){
return this.m_shape.TestPoint(this.m_body.GetTransform(),b)
};
Q.prototype.RayCast=function(b,c){
return this.m_shape.RayCast(b,c,this.m_body.GetTransform())
};
Q.prototype.GetMassData=function(b){
void 0===b&&(b=null);
null==b&&(b=new A);
this.m_shape.ComputeMass(b,
this.m_density);
return b
};
Q.prototype.SetDensity=function(b){
void 0===b&&(b=0);
this.m_density=b
};
Q.prototype.GetDensity=function(){
return this.m_density
};
Q.prototype.GetFriction=function(){
return this.m_friction
};
Q.prototype.SetFriction=function(b){
void 0===b&&(b=0);
this.m_friction=b
};
Q.prototype.GetRestitution=function(){
return this.m_restitution
};
Q.prototype.SetRestitution=function(b){
void 0===b&&(b=0);
this.m_restitution=b
};
Q.prototype.GetAABB=function(){
return this.m_aabb
};
Q.prototype.b2Fixture=
function(){
this.m_aabb=new m;
this.m_shape=this.m_next=this.m_body=this.m_userData=null;
this.m_restitution=this.m_friction=this.m_density=0
};
Q.prototype.Create=function(b,c,d){
this.m_userData=d.userData;
this.m_friction=d.friction;
this.m_restitution=d.restitution;
this.m_body=b;
this.m_next=null;
this.m_filter=d.filter.Copy();
this.m_isSensor=d.isSensor;
this.m_shape=d.shape.Copy();
this.m_density=d.density
};
Q.prototype.Destroy=function(){
this.m_shape=null
};
Q.prototype.CreateProxy=function(b,c){
this.m_shape.ComputeAABB(this.m_aabb,
c);
this.m_proxy=b.CreateProxy(this.m_aabb,this)
};
Q.prototype.DestroyProxy=function(b){
null!=this.m_proxy&&(b.DestroyProxy(this.m_proxy),this.m_proxy=null)
};
Q.prototype.Synchronize=function(c,d,e){
if(this.m_proxy){
var f=new m,g=new m;
this.m_shape.ComputeAABB(f,d);
this.m_shape.ComputeAABB(g,e);
this.m_aabb.Combine(f,g);
d=b.SubtractVV(e.position,d.position);
c.MoveProxy(this.m_proxy,this.m_aabb,d)
}
};
Z.b2FixtureDef=function(){
this.filter=new M
};
Z.prototype.b2FixtureDef=function(){
this.userData=this.shape=
null;
this.friction=0.2;
this.density=this.restitution=0;
this.filter.categoryBits=1;
this.filter.maskBits=65535;
this.filter.groupIndex=0;
this.isSensor=!1
};
T.b2Island=function(){

};
T.prototype.b2Island=function(){
this.m_bodies=new Vector;
this.m_contacts=new Vector;
this.m_joints=new Vector
};
T.prototype.Initialize=function(b,c,d,e,f,g){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===d&&(d=0);
var j=0;
this.m_bodyCapacity=b;
this.m_contactCapacity=c;
this.m_jointCapacity=d;
this.m_jointCount=this.m_contactCount=
this.m_bodyCount=0;
this.m_allocator=e;
this.m_listener=f;
this.m_contactSolver=g;
for(j=this.m_bodies.length;
j<b;
j++)this.m_bodies[j]=null;
for(j=this.m_contacts.length;
j<c;
j++)this.m_contacts[j]=null;
for(j=this.m_joints.length;
j<d;
j++)this.m_joints[j]=null
};
T.prototype.Clear=function(){
this.m_jointCount=this.m_contactCount=this.m_bodyCount=0
};
T.prototype.Solve=function(c,d,e){
for(var f=0,j=0,r,f=0;
f<this.m_bodyCount;
++f)j=this.m_bodies[f],j.GetType()==x.b2_dynamicBody&&(j.m_linearVelocity.x+=c.dt*(d.x+
j.m_invMass*j.m_force.x),j.m_linearVelocity.y+=c.dt*(d.y+j.m_invMass*j.m_force.y),j.m_angularVelocity+=c.dt*j.m_invI*j.m_torque,j.m_linearVelocity.Multiply(b.Clamp(1-c.dt*j.m_linearDamping,0,1)),j.m_angularVelocity*=b.Clamp(1-c.dt*j.m_angularDamping,0,1));
this.m_contactSolver.Initialize(c,this.m_contacts,this.m_contactCount,this.m_allocator);
d=this.m_contactSolver;
d.InitVelocityConstraints(c);
for(f=0;
f<this.m_jointCount;
++f)r=this.m_joints[f],r.InitVelocityConstraints(c);
for(f=0;
f<c.velocityIterations;
++f){
for(j=
0;
j<this.m_jointCount;
++j)r=this.m_joints[j],r.SolveVelocityConstraints(c);
d.SolveVelocityConstraints()
}for(f=0;
f<this.m_jointCount;
++f)r=this.m_joints[f],r.FinalizeVelocityConstraints();
d.FinalizeVelocityConstraints();
for(f=0;
f<this.m_bodyCount;
++f)if(j=this.m_bodies[f],j.GetType()!=x.b2_staticBody){
var l=c.dt*j.m_linearVelocity.x,y=c.dt*j.m_linearVelocity.y;
l*l+y*y>g.b2_maxTranslationSquared&&(j.m_linearVelocity.Normalize(),j.m_linearVelocity.x*=g.b2_maxTranslation*c.inv_dt,j.m_linearVelocity.y*=
g.b2_maxTranslation*c.inv_dt);
l=c.dt*j.m_angularVelocity;
l*l>g.b2_maxRotationSquared&&(j.m_angularVelocity=0>j.m_angularVelocity?-g.b2_maxRotation*c.inv_dt:g.b2_maxRotation*c.inv_dt);
j.m_sweep.c0.SetV(j.m_sweep.c);
j.m_sweep.a0=j.m_sweep.a;
j.m_sweep.c.x+=c.dt*j.m_linearVelocity.x;
j.m_sweep.c.y+=c.dt*j.m_linearVelocity.y;
j.m_sweep.a+=c.dt*j.m_angularVelocity;
j.SynchronizeTransform()
}for(f=0;
f<c.positionIterations;
++f){
l=d.SolvePositionConstraints(g.b2_contactBaumgarte);
y=!0;
for(j=0;
j<this.m_jointCount;
++j)r=
this.m_joints[j],r=r.SolvePositionConstraints(g.b2_contactBaumgarte),y=y&&r;
if(l&&y)break
}this.Report(d.m_constraints);
if(e){
e=Number.MAX_VALUE;
d=g.b2_linearSleepTolerance*g.b2_linearSleepTolerance;
l=g.b2_angularSleepTolerance*g.b2_angularSleepTolerance;
for(f=0;
f<this.m_bodyCount;
++f)j=this.m_bodies[f],j.GetType()!=x.b2_staticBody&&(0==(j.m_flags&x.e_allowSleepFlag)&&(e=j.m_sleepTime=0),0==(j.m_flags&x.e_allowSleepFlag)||j.m_angularVelocity*j.m_angularVelocity>l||b.Dot(j.m_linearVelocity,j.m_linearVelocity)>
d?e=j.m_sleepTime=0:(j.m_sleepTime+=c.dt,e=b.Min(e,j.m_sleepTime)));
if(e>=g.b2_timeToSleep)for(f=0;
f<this.m_bodyCount;
++f)j=this.m_bodies[f],j.SetAwake(!1)
}
};
T.prototype.SolveTOI=function(b){
var c=0,d=0;
this.m_contactSolver.Initialize(b,this.m_contacts,this.m_contactCount,this.m_allocator);
for(var e=this.m_contactSolver,c=0;
c<this.m_jointCount;
++c)this.m_joints[c].InitVelocityConstraints(b);
for(c=0;
c<b.velocityIterations;
++c){
e.SolveVelocityConstraints();
for(d=0;
d<this.m_jointCount;
++d)this.m_joints[d].SolveVelocityConstraints(b)
}for(c=
0;
c<this.m_bodyCount;
++c)if(d=this.m_bodies[c],d.GetType()!=x.b2_staticBody){
var f=b.dt*d.m_linearVelocity.x,j=b.dt*d.m_linearVelocity.y;
f*f+j*j>g.b2_maxTranslationSquared&&(d.m_linearVelocity.Normalize(),d.m_linearVelocity.x*=g.b2_maxTranslation*b.inv_dt,d.m_linearVelocity.y*=g.b2_maxTranslation*b.inv_dt);
f=b.dt*d.m_angularVelocity;
f*f>g.b2_maxRotationSquared&&(d.m_angularVelocity=0>d.m_angularVelocity?-g.b2_maxRotation*b.inv_dt:g.b2_maxRotation*b.inv_dt);
d.m_sweep.c0.SetV(d.m_sweep.c);
d.m_sweep.a0=
d.m_sweep.a;
d.m_sweep.c.x+=b.dt*d.m_linearVelocity.x;
d.m_sweep.c.y+=b.dt*d.m_linearVelocity.y;
d.m_sweep.a+=b.dt*d.m_angularVelocity;
d.SynchronizeTransform()
}for(c=0;
c<b.positionIterations;
++c){
f=e.SolvePositionConstraints(0.75);
j=!0;
for(d=0;
d<this.m_jointCount;
++d)var r=this.m_joints[d].SolvePositionConstraints(g.b2_contactBaumgarte),j=j&&r;
if(f&&j)break
}this.Report(e.m_constraints)
};
T.prototype.Report=function(b){
if(null!=this.m_listener)for(var c=0;
c<this.m_contactCount;
++c){
for(var d=this.m_contacts[c],
e=b[c],f=0;
f<e.pointCount;
++f)T.s_impulse.normalImpulses[f]=e.points[f].normalImpulse,T.s_impulse.tangentImpulses[f]=e.points[f].tangentImpulse;
this.m_listener.PostSolve(d,T.s_impulse)
}
};
T.prototype.AddBody=function(b){
b.m_islandIndex=this.m_bodyCount;
this.m_bodies[this.m_bodyCount++]=b
};
T.prototype.AddContact=function(b){
this.m_contacts[this.m_contactCount++]=b
};
T.prototype.AddJoint=function(b){
this.m_joints[this.m_jointCount++]=b
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.b2Island.s_impulse=
new O
});
r.b2TimeStep=function(){

};
r.prototype.Set=function(b){
this.dt=b.dt;
this.inv_dt=b.inv_dt;
this.positionIterations=b.positionIterations;
this.velocityIterations=b.velocityIterations;
this.warmStarting=b.warmStarting
};
y.b2World=function(){
this.s_stack=new Vector;
this.m_contactManager=new R;
this.m_contactSolver=new N;
this.m_island=new T
};
y.prototype.b2World=function(b,c){
this.m_controllerList=this.m_jointList=this.m_contactList=this.m_bodyList=this.m_debugDraw=this.m_destructionListener=null;
this.m_controllerCount=
this.m_jointCount=this.m_contactCount=this.m_bodyCount=0;
y.m_warmStarting=!0;
y.m_continuousPhysics=!0;
this.m_allowSleep=c;
this.m_gravity=b;
this.m_inv_dt0=0;
this.m_contactManager.m_world=this;
this.m_groundBody=this.CreateBody(new J)
};
y.prototype.SetDestructionListener=function(b){
this.m_destructionListener=b
};
y.prototype.SetContactFilter=function(b){
this.m_contactManager.m_contactFilter=b
};
y.prototype.SetContactListener=function(b){
this.m_contactManager.m_contactListener=b
};
y.prototype.SetDebugDraw=
function(b){
this.m_debugDraw=b
};
y.prototype.SetBroadPhase=function(b){
var c=this.m_contactManager.m_broadPhase;
this.m_contactManager.m_broadPhase=b;
for(var d=this.m_bodyList;
d;
d=d.m_next)for(var e=d.m_fixtureList;
e;
e=e.m_next)e.m_proxy=b.CreateProxy(c.GetFatAABB(e.m_proxy),e)
};
y.prototype.Validate=function(){
this.m_contactManager.m_broadPhase.Validate()
};
y.prototype.GetProxyCount=function(){
return this.m_contactManager.m_broadPhase.GetProxyCount()
};
y.prototype.CreateBody=function(b){
if(!0==this.IsLocked())return null;

b=new x(b,this);
b.m_prev=null;
if(b.m_next=this.m_bodyList)this.m_bodyList.m_prev=b;
this.m_bodyList=b;
++this.m_bodyCount;
return b
};
y.prototype.DestroyBody=function(b){
if(!0!=this.IsLocked()){
for(var c=b.m_jointList;
c;
){
var d=c,c=c.next;
this.m_destructionListener&&this.m_destructionListener.SayGoodbyeJoint(d.joint);
this.DestroyJoint(d.joint)
}for(c=b.m_controllerList;
c;
)d=c,c=c.nextController,d.controller.RemoveBody(b);
for(c=b.m_contactList;
c;
)d=c,c=c.next,this.m_contactManager.Destroy(d.contact);
b.m_contactList=
null;
for(c=b.m_fixtureList;
c;
)d=c,c=c.m_next,this.m_destructionListener&&this.m_destructionListener.SayGoodbyeFixture(d),d.DestroyProxy(this.m_contactManager.m_broadPhase),d.Destroy();
b.m_fixtureList=null;
b.m_fixtureCount=0;
b.m_prev&&(b.m_prev.m_next=b.m_next);
b.m_next&&(b.m_next.m_prev=b.m_prev);
b==this.m_bodyList&&(this.m_bodyList=b.m_next);
--this.m_bodyCount
}
};
y.prototype.CreateJoint=function(b){
var c=V.Create(b,null);
c.m_prev=null;
if(c.m_next=this.m_jointList)this.m_jointList.m_prev=c;
this.m_jointList=
c;
++this.m_jointCount;
c.m_edgeA.joint=c;
c.m_edgeA.other=c.m_bodyB;
c.m_edgeA.prev=null;
if(c.m_edgeA.next=c.m_bodyA.m_jointList)c.m_bodyA.m_jointList.prev=c.m_edgeA;
c.m_bodyA.m_jointList=c.m_edgeA;
c.m_edgeB.joint=c;
c.m_edgeB.other=c.m_bodyA;
c.m_edgeB.prev=null;
if(c.m_edgeB.next=c.m_bodyB.m_jointList)c.m_bodyB.m_jointList.prev=c.m_edgeB;
c.m_bodyB.m_jointList=c.m_edgeB;
var d=b.bodyA,e=b.bodyB;
if(!1==b.collideConnected)for(b=e.GetContactList();
b;
)b.other==d&&b.contact.FlagForFiltering(),b=b.next;
return c
};

y.prototype.DestroyJoint=function(b){
var c=b.m_collideConnected;
b.m_prev&&(b.m_prev.m_next=b.m_next);
b.m_next&&(b.m_next.m_prev=b.m_prev);
b==this.m_jointList&&(this.m_jointList=b.m_next);
var d=b.m_bodyA,e=b.m_bodyB;
d.SetAwake(!0);
e.SetAwake(!0);
b.m_edgeA.prev&&(b.m_edgeA.prev.next=b.m_edgeA.next);
b.m_edgeA.next&&(b.m_edgeA.next.prev=b.m_edgeA.prev);
b.m_edgeA==d.m_jointList&&(d.m_jointList=b.m_edgeA.next);
b.m_edgeA.prev=null;
b.m_edgeA.next=null;
b.m_edgeB.prev&&(b.m_edgeB.prev.next=b.m_edgeB.next);

b.m_edgeB.next&&(b.m_edgeB.next.prev=b.m_edgeB.prev);
b.m_edgeB==e.m_jointList&&(e.m_jointList=b.m_edgeB.next);
b.m_edgeB.prev=null;
b.m_edgeB.next=null;
V.Destroy(b,null);
--this.m_jointCount;
if(!1==c)for(b=e.GetContactList();
b;
)b.other==d&&b.contact.FlagForFiltering(),b=b.next
};
y.prototype.AddController=function(b){
b.m_next=this.m_controllerList;
b.m_prev=null;
this.m_controllerList=b;
b.m_world=this;
this.m_controllerCount++;
return b
};
y.prototype.RemoveController=function(b){
b.m_prev&&(b.m_prev.m_next=
b.m_next);
b.m_next&&(b.m_next.m_prev=b.m_prev);
this.m_controllerList==b&&(this.m_controllerList=b.m_next);
this.m_controllerCount--
};
y.prototype.CreateController=function(b){
if(b.m_world!=this)throw Error("Controller can only be a member of one world");
b.m_next=this.m_controllerList;
b.m_prev=null;
this.m_controllerList&&(this.m_controllerList.m_prev=b);
this.m_controllerList=b;
++this.m_controllerCount;
b.m_world=this;
return b
};
y.prototype.DestroyController=function(b){
b.Clear();
b.m_next&&(b.m_next.m_prev=
b.m_prev);
b.m_prev&&(b.m_prev.m_next=b.m_next);
b==this.m_controllerList&&(this.m_controllerList=b.m_next);
--this.m_controllerCount
};
y.prototype.SetWarmStarting=function(b){
y.m_warmStarting=b
};
y.prototype.SetContinuousPhysics=function(b){
y.m_continuousPhysics=b
};
y.prototype.GetBodyCount=function(){
return this.m_bodyCount
};
y.prototype.GetJointCount=function(){
return this.m_jointCount
};
y.prototype.GetContactCount=function(){
return this.m_contactCount
};
y.prototype.SetGravity=function(b){
this.m_gravity=
b
};
y.prototype.GetGravity=function(){
return this.m_gravity
};
y.prototype.GetGroundBody=function(){
return this.m_groundBody
};
y.prototype.Step=function(b,c,d){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===d&&(d=0);
this.m_flags&y.e_newFixture&&(this.m_contactManager.FindNewContacts(),this.m_flags&=~y.e_newFixture);
this.m_flags|=y.e_locked;
var e=y.s_timestep2;
e.dt=b;
e.velocityIterations=c;
e.positionIterations=d;
e.inv_dt=0<b?1/b:0;
e.dtRatio=this.m_inv_dt0*b;
e.warmStarting=y.m_warmStarting;
this.m_contactManager.Collide();

0<e.dt&&this.Solve(e);
y.m_continuousPhysics&&0<e.dt&&this.SolveTOI(e);
0<e.dt&&(this.m_inv_dt0=e.inv_dt);
this.m_flags&=~y.e_locked
};
y.prototype.ClearForces=function(){
for(var b=this.m_bodyList;
b;
b=b.m_next)b.m_force.SetZero(),b.m_torque=0
};
y.prototype.DrawDebugData=function(){
if(null!=this.m_debugDraw){
this.m_debugDraw.m_sprite.graphics.clear();
var b=this.m_debugDraw.GetFlags(),c,d,g;
new e;
new e;
new e;
var j;
new m;
new m;
new e;
new e;
new e;
new e;
var r=new f(0,0,0);
if(b&C.e_shapeBit)for(c=this.m_bodyList;
c;
c=
c.m_next){
j=c.m_xf;
for(d=c.GetFixtureList();
d;
d=d.m_next)g=d.GetShape(),!1==c.IsActive()?r.Set(0.5,0.5,0.3):c.GetType()==x.b2_staticBody?r.Set(0.5,0.9,0.5):c.GetType()==x.b2_kinematicBody?r.Set(0.5,0.5,0.9):!1==c.IsAwake()?r.Set(0.6,0.6,0.6):r.Set(0.9,0.7,0.7),this.DrawShape(g,j,r)
}if(b&C.e_jointBit)for(c=this.m_jointList;
c;
c=c.m_next)this.DrawJoint(c);
if(b&C.e_controllerBit)for(c=this.m_controllerList;
c;
c=c.m_next)c.Draw(this.m_debugDraw);
if(b&C.e_pairBit){
r.Set(0.3,0.9,0.9);
for(c=this.m_contactManager.m_contactList;
c;
c=
c.GetNext())g=c.GetFixtureA(),d=c.GetFixtureB(),g=g.GetAABB().GetCenter(),d=d.GetAABB().GetCenter(),this.m_debugDraw.DrawSegment(g,d,r)
}if(b&C.e_aabbBit){
g=this.m_contactManager.m_broadPhase;
j=[new e,new e,new e,new e];
for(c=this.m_bodyList;
c;
c=c.GetNext())if(!1!=c.IsActive())for(d=c.GetFixtureList();
d;
d=d.GetNext()){
var l=g.GetFatAABB(d.m_proxy);
j[0].Set(l.lowerBound.x,l.lowerBound.y);
j[1].Set(l.upperBound.x,l.lowerBound.y);
j[2].Set(l.upperBound.x,l.upperBound.y);
j[3].Set(l.lowerBound.x,l.upperBound.y);

this.m_debugDraw.DrawPolygon(j,4,r)
}
}if(b&C.e_centerOfMassBit)for(c=this.m_bodyList;
c;
c=c.m_next)j=y.s_xf,j.R=c.m_xf.R,j.position=c.GetWorldCenter(),this.m_debugDraw.DrawTransform(j)
}
};
y.prototype.QueryAABB=function(b,c){
var d=this.m_contactManager.m_broadPhase;
d.Query(function(c){
return b(d.GetUserData(c))
},c)
};
y.prototype.QueryShape=function(b,c,e){
void 0===e&&(e=null);
null==e&&(e=new d,e.SetIdentity());
var f=this.m_contactManager.m_broadPhase,g=new m;
c.ComputeAABB(g,e);
f.Query(function(d){
d=f.GetUserData(d)instanceof
Q?f.GetUserData(d):null;
return D.TestOverlap(c,e,d.GetShape(),d.GetBody().GetTransform())?b(d):!0
},g)
};
y.prototype.QueryPoint=function(b,c){
var d=this.m_contactManager.m_broadPhase,e=new m;
e.lowerBound.Set(c.x-g.b2_linearSlop,c.y-g.b2_linearSlop);
e.upperBound.Set(c.x+g.b2_linearSlop,c.y+g.b2_linearSlop);
d.Query(function(e){
e=d.GetUserData(e)instanceof Q?d.GetUserData(e):null;
return e.TestPoint(c)?b(e):!0
},e)
};
y.prototype.RayCast=function(b,c,d){
var f=this.m_contactManager.m_broadPhase,g=new q,j=new s(c,
d);
f.RayCast(function(j,r){
var l=f.GetUserData(r),l=l instanceof Q?l:null;
if(l.RayCast(g,j)){
var y=g.fraction,m=new e((1-y)*c.x+y*d.x,(1-y)*c.y+y*d.y);
return b(l,m,g.normal,y)
}return j.maxFraction
},j)
};
y.prototype.RayCastOne=function(b,c){
var d;
this.RayCast(function(b,c,e,f){
void 0===f&&(f=0);
d=b;
return f
},b,c);
return d
};
y.prototype.RayCastAll=function(b,c){
var d=new Vector;
this.RayCast(function(b){
d[d.length]=b;
return 1
},b,c);
return d
};
y.prototype.GetBodyList=function(){
return this.m_bodyList
};
y.prototype.GetJointList=
function(){
return this.m_jointList
};
y.prototype.GetContactList=function(){
return this.m_contactList
};
y.prototype.IsLocked=function(){
return 0<(this.m_flags&y.e_locked)
};
y.prototype.Solve=function(b){
for(var c,d=this.m_controllerList;
d;
d=d.m_next)d.Step(b);
d=this.m_island;
d.Initialize(this.m_bodyCount,this.m_contactCount,this.m_jointCount,null,this.m_contactManager.m_contactListener,this.m_contactSolver);
for(c=this.m_bodyList;
c;
c=c.m_next)c.m_flags&=~x.e_islandFlag;
for(var e=this.m_contactList;
e;
e=
e.m_next)e.m_flags&=~G.e_islandFlag;
for(e=this.m_jointList;
e;
e=e.m_next)e.m_islandFlag=!1;
parseInt(this.m_bodyCount);
for(var e=this.s_stack,f=this.m_bodyList;
f;
f=f.m_next)if(!(f.m_flags&x.e_islandFlag)&&!(!1==f.IsAwake()||!1==f.IsActive())&&f.GetType()!=x.b2_staticBody){
d.Clear();
var g=0;
e[g++]=f;
for(f.m_flags|=x.e_islandFlag;
0<g;
)if(c=e[--g],d.AddBody(c),!1==c.IsAwake()&&c.SetAwake(!0),c.GetType()!=x.b2_staticBody){
for(var j,r=c.m_contactList;
r;
r=r.next)if(!(r.contact.m_flags&G.e_islandFlag)&&!(!0==
r.contact.IsSensor()||!1==r.contact.IsEnabled()||!1==r.contact.IsTouching()))d.AddContact(r.contact),r.contact.m_flags|=G.e_islandFlag,j=r.other,j.m_flags&x.e_islandFlag||(e[g++]=j,j.m_flags|=x.e_islandFlag);
for(c=c.m_jointList;
c;
c=c.next)!0!=c.joint.m_islandFlag&&(j=c.other,!1!=j.IsActive()&&(d.AddJoint(c.joint),c.joint.m_islandFlag=!0,j.m_flags&x.e_islandFlag||(e[g++]=j,j.m_flags|=x.e_islandFlag)))
}d.Solve(b,this.m_gravity,this.m_allowSleep);
for(g=0;
g<d.m_bodyCount;
++g)c=d.m_bodies[g],c.GetType()==
x.b2_staticBody&&(c.m_flags&=~x.e_islandFlag)
}for(g=0;
g<e.length&&e[g];
++g)e[g]=null;
for(c=this.m_bodyList;
c;
c=c.m_next)!1==c.IsAwake()||!1==c.IsActive()||c.GetType()!=x.b2_staticBody&&c.SynchronizeFixtures();
this.m_contactManager.FindNewContacts()
};
y.prototype.SolveTOI=function(b){
var c,d,e,f=this.m_island;
f.Initialize(this.m_bodyCount,g.b2_maxTOIContactsPerIsland,g.b2_maxTOIJointsPerIsland,null,this.m_contactManager.m_contactListener,this.m_contactSolver);
var j=y.s_queue;
for(c=this.m_bodyList;
c;
c=
c.m_next)c.m_flags&=~x.e_islandFlag,c.m_sweep.t0=0;
for(e=this.m_contactList;
e;
e=e.m_next)e.m_flags&=~(G.e_toiFlag|G.e_islandFlag);
for(e=this.m_jointList;
e;
e=e.m_next)e.m_islandFlag=!1;
for(;
){
var r=null,l=1;
for(e=this.m_contactList;
e;
e=e.m_next)if(!(!0==e.IsSensor()||!1==e.IsEnabled()||!1==e.IsContinuous())){
if(e.m_flags&G.e_toiFlag)c=e.m_toi;
else{
c=e.m_fixtureA;
d=e.m_fixtureB;
c=c.m_body;
d=d.m_body;
if((c.GetType()!=x.b2_dynamicBody||!1==c.IsAwake())&&(d.GetType()!=x.b2_dynamicBody||!1==d.IsAwake()))continue;

var m=c.m_sweep.t0;
c.m_sweep.t0<d.m_sweep.t0?(m=d.m_sweep.t0,c.m_sweep.Advance(m)):d.m_sweep.t0<c.m_sweep.t0&&(m=c.m_sweep.t0,d.m_sweep.Advance(m));
c=e.ComputeTOI(c.m_sweep,d.m_sweep);
g.b2Assert(0<=c&&1>=c);
0<c&&1>c&&(c=(1-c)*m+c,1<c&&(c=1));
e.m_toi=c;
e.m_flags|=G.e_toiFlag
}Number.MIN_VALUE<c&&c<l&&(r=e,l=c)
}if(null==r||1-100*Number.MIN_VALUE<l)break;
c=r.m_fixtureA;
d=r.m_fixtureB;
c=c.m_body;
d=d.m_body;
y.s_backupA.Set(c.m_sweep);
y.s_backupB.Set(d.m_sweep);
c.Advance(l);
d.Advance(l);
r.Update(this.m_contactManager.m_contactListener);

r.m_flags&=~G.e_toiFlag;
if(!0==r.IsSensor()||!1==r.IsEnabled())c.m_sweep.Set(y.s_backupA),d.m_sweep.Set(y.s_backupB),c.SynchronizeTransform(),d.SynchronizeTransform();
else if(!1!=r.IsTouching()){
c.GetType()!=x.b2_dynamicBody&&(c=d);
f.Clear();
r=e=0;
j[e+r++]=c;
for(c.m_flags|=x.e_islandFlag;
0<r;
)if(c=j[e++],--r,f.AddBody(c),!1==c.IsAwake()&&c.SetAwake(!0),c.GetType()==x.b2_dynamicBody){
for(d=c.m_contactList;
d&&f.m_contactCount!=f.m_contactCapacity;
d=d.next)if(!(d.contact.m_flags&G.e_islandFlag)&&!(!0==
d.contact.IsSensor()||!1==d.contact.IsEnabled()||!1==d.contact.IsTouching()))f.AddContact(d.contact),d.contact.m_flags|=G.e_islandFlag,m=d.other,m.m_flags&x.e_islandFlag||(m.GetType()!=x.b2_staticBody&&(m.Advance(l),m.SetAwake(!0)),j[e+r]=m,++r,m.m_flags|=x.e_islandFlag);
for(c=c.m_jointList;
c;
c=c.next)f.m_jointCount!=f.m_jointCapacity&&!0!=c.joint.m_islandFlag&&(m=c.other,!1!=m.IsActive()&&(f.AddJoint(c.joint),c.joint.m_islandFlag=!0,m.m_flags&x.e_islandFlag||(m.GetType()!=x.b2_staticBody&&(m.Advance(l),
m.SetAwake(!0)),j[e+r]=m,++r,m.m_flags|=x.e_islandFlag)))
}e=y.s_timestep;
e.warmStarting=!1;
e.dt=(1-l)*b.dt;
e.inv_dt=1/e.dt;
e.dtRatio=0;
e.velocityIterations=b.velocityIterations;
e.positionIterations=b.positionIterations;
f.SolveTOI(e);
for(l=l=0;
l<f.m_bodyCount;
++l)if(c=f.m_bodies[l],c.m_flags&=~x.e_islandFlag,!1!=c.IsAwake()&&c.GetType()==x.b2_dynamicBody){
c.SynchronizeFixtures();
for(d=c.m_contactList;
d;
d=d.next)d.contact.m_flags&=~G.e_toiFlag
}for(l=0;
l<f.m_contactCount;
++l)e=f.m_contacts[l],e.m_flags&=
~(G.e_toiFlag|G.e_islandFlag);
for(l=0;
l<f.m_jointCount;
++l)e=f.m_joints[l],e.m_islandFlag=!1;
this.m_contactManager.FindNewContacts()
}
}
};
y.prototype.DrawJoint=function(b){
var c=b.GetBodyA(),d=b.GetBodyB(),e=c.m_xf.position,f=d.m_xf.position,g=b.GetAnchorA(),j=b.GetAnchorB(),r=y.s_jointColor;
switch(b.m_type){
case V.e_distanceJoint:this.m_debugDraw.DrawSegment(g,j,r);
break;
case V.e_pulleyJoint:c=b instanceof I?b:null;
b=c.GetGroundAnchorA();
c=c.GetGroundAnchorB();
this.m_debugDraw.DrawSegment(b,g,r);
this.m_debugDraw.DrawSegment(c,
j,r);
this.m_debugDraw.DrawSegment(b,c,r);
break;
case V.e_mouseJoint:this.m_debugDraw.DrawSegment(g,j,r);
break;
default:c!=this.m_groundBody&&this.m_debugDraw.DrawSegment(e,g,r),this.m_debugDraw.DrawSegment(g,j,r),d!=this.m_groundBody&&this.m_debugDraw.DrawSegment(f,j,r)
}
};
y.prototype.DrawShape=function(c,d,e){
switch(c.m_type){
case D.e_circleShape:var f=c instanceof z?c:null;
this.m_debugDraw.DrawSolidCircle(b.MulX(d,f.m_p),f.m_radius,d.R.col1,e);
break;
case D.e_polygonShape:f=c instanceof E?c:null;
c=
parseInt(f.GetVertexCount());
for(var g=f.GetVertices(),j=new Vector(c),f=0;
f<c;
++f)j[f]=b.MulX(d,g[f]);
this.m_debugDraw.DrawSolidPolygon(j,c,e);
break;
case D.e_edgeShape:f=c instanceof B?c:null,this.m_debugDraw.DrawSegment(b.MulX(d,f.GetVertex1()),b.MulX(d,f.GetVertex2()),e)
}
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.b2World.s_timestep2=new r;
Box2D.Dynamics.b2World.s_xf=new d;
Box2D.Dynamics.b2World.s_backupA=new c;
Box2D.Dynamics.b2World.s_backupB=new c;
Box2D.Dynamics.b2World.s_timestep=new r;

Box2D.Dynamics.b2World.s_queue=new Vector;
Box2D.Dynamics.b2World.s_jointColor=new f(0.5,0.8,0.8);
Box2D.Dynamics.b2World.e_newFixture=1;
Box2D.Dynamics.b2World.e_locked=2
})
})();

(function(){
var b=Box2D.Collision.Shapes.b2CircleShape,c=Box2D.Collision.Shapes.b2EdgeShape,d=Box2D.Collision.Shapes.b2PolygonShape,e=Box2D.Collision.Shapes.b2Shape,f=Box2D.Dynamics.Contacts.b2CircleContact,g=Box2D.Dynamics.Contacts.b2Contact,m=Box2D.Dynamics.Contacts.b2ContactConstraint,l=Box2D.Dynamics.Contacts.b2ContactConstraintPoint,j=Box2D.Dynamics.Contacts.b2ContactEdge,s=Box2D.Dynamics.Contacts.b2ContactFactory,q=Box2D.Dynamics.Contacts.b2ContactRegister,z=Box2D.Dynamics.Contacts.b2ContactResult,
B=Box2D.Dynamics.Contacts.b2ContactSolver,A=Box2D.Dynamics.Contacts.b2EdgeAndCircleContact,E=Box2D.Dynamics.Contacts.b2NullContact,D=Box2D.Dynamics.Contacts.b2PolyAndCircleContact,x=Box2D.Dynamics.Contacts.b2PolyAndEdgeContact,J=Box2D.Dynamics.Contacts.b2PolygonContact,H=Box2D.Dynamics.Contacts.b2PositionSolverManifold,O=Box2D.Dynamics.b2Body,P=Box2D.Dynamics.b2TimeStep,R=Box2D.Common.b2Settings,C=Box2D.Common.Math.b2Mat22,ba=Box2D.Common.Math.b2Math,M=Box2D.Common.Math.b2Vec2,Q=Box2D.Collision.b2Collision,
Z=Box2D.Collision.b2ContactID,T=Box2D.Collision.b2Manifold,r=Box2D.Collision.b2TimeOfImpact,y=Box2D.Collision.b2TOIInput,G=Box2D.Collision.b2WorldManifold;
Box2D.inherit(f,Box2D.Dynamics.Contacts.b2Contact);
f.prototype.__super=Box2D.Dynamics.Contacts.b2Contact.prototype;
f.b2CircleContact=function(){
Box2D.Dynamics.Contacts.b2Contact.b2Contact.apply(this,arguments)
};
f.Create=function(){
return new f
};
f.Destroy=function(){

};
f.prototype.Reset=function(b,c){
this.__super.Reset.call(this,b,c)
};
f.prototype.Evaluate=
function(){
var c=this.m_fixtureA.GetBody(),d=this.m_fixtureB.GetBody();
Q.CollideCircles(this.m_manifold,this.m_fixtureA.GetShape()instanceof b?this.m_fixtureA.GetShape():null,c.m_xf,this.m_fixtureB.GetShape()instanceof b?this.m_fixtureB.GetShape():null,d.m_xf)
};
g.b2Contact=function(){
this.m_nodeA=new j;
this.m_nodeB=new j;
this.m_manifold=new T;
this.m_oldManifold=new T
};
g.prototype.GetManifold=function(){
return this.m_manifold
};
g.prototype.GetWorldManifold=function(b){
var c=this.m_fixtureA.GetBody(),
d=this.m_fixtureB.GetBody(),e=this.m_fixtureA.GetShape(),f=this.m_fixtureB.GetShape();
b.Initialize(this.m_manifold,c.GetTransform(),e.m_radius,d.GetTransform(),f.m_radius)
};
g.prototype.IsTouching=function(){
return(this.m_flags&g.e_touchingFlag)==g.e_touchingFlag
};
g.prototype.IsContinuous=function(){
return(this.m_flags&g.e_continuousFlag)==g.e_continuousFlag
};
g.prototype.SetSensor=function(b){
this.m_flags=b?this.m_flags|g.e_sensorFlag:this.m_flags&~g.e_sensorFlag
};
g.prototype.IsSensor=function(){
return(this.m_flags&
g.e_sensorFlag)==g.e_sensorFlag
};
g.prototype.SetEnabled=function(b){
this.m_flags=b?this.m_flags|g.e_enabledFlag:this.m_flags&~g.e_enabledFlag
};
g.prototype.IsEnabled=function(){
return(this.m_flags&g.e_enabledFlag)==g.e_enabledFlag
};
g.prototype.GetNext=function(){
return this.m_next
};
g.prototype.GetFixtureA=function(){
return this.m_fixtureA
};
g.prototype.GetFixtureB=function(){
return this.m_fixtureB
};
g.prototype.FlagForFiltering=function(){
this.m_flags|=g.e_filterFlag
};
g.prototype.b2Contact=function(){

};

g.prototype.Reset=function(b,c){
void 0===b&&(b=null);
void 0===c&&(c=null);
this.m_flags=g.e_enabledFlag;
if(!b||!c)this.m_fixtureB=this.m_fixtureA=null;
else{
if(b.IsSensor()||c.IsSensor())this.m_flags|=g.e_sensorFlag;
var d=b.GetBody(),e=c.GetBody();
if(d.GetType()!=O.b2_dynamicBody||d.IsBullet()||e.GetType()!=O.b2_dynamicBody||e.IsBullet())this.m_flags|=g.e_continuousFlag;
this.m_fixtureA=b;
this.m_fixtureB=c;
this.m_manifold.m_pointCount=0;
this.m_next=this.m_prev=null;
this.m_nodeA.contact=null;
this.m_nodeA.prev=
null;
this.m_nodeA.next=null;
this.m_nodeA.other=null;
this.m_nodeB.contact=null;
this.m_nodeB.prev=null;
this.m_nodeB.next=null;
this.m_nodeB.other=null
}
};
g.prototype.Update=function(b){
var c=this.m_oldManifold;
this.m_oldManifold=this.m_manifold;
this.m_manifold=c;
this.m_flags|=g.e_enabledFlag;
var d=!1,c=(this.m_flags&g.e_touchingFlag)==g.e_touchingFlag,f=this.m_fixtureA.m_body,j=this.m_fixtureB.m_body,r=this.m_fixtureA.m_aabb.TestOverlap(this.m_fixtureB.m_aabb);
if(this.m_flags&g.e_sensorFlag)r&&(d=this.m_fixtureA.GetShape(),
r=this.m_fixtureB.GetShape(),f=f.GetTransform(),j=j.GetTransform(),d=e.TestOverlap(d,f,r,j)),this.m_manifold.m_pointCount=0;
else{
this.m_flags=f.GetType()!=O.b2_dynamicBody||f.IsBullet()||j.GetType()!=O.b2_dynamicBody||j.IsBullet()?this.m_flags|g.e_continuousFlag:this.m_flags&~g.e_continuousFlag;
if(r){
this.Evaluate();
d=0<this.m_manifold.m_pointCount;
for(r=0;
r<this.m_manifold.m_pointCount;
++r){
var l=this.m_manifold.m_points[r];
l.m_normalImpulse=0;
l.m_tangentImpulse=0;
for(var y=l.m_id,m=0;
m<this.m_oldManifold.m_pointCount;
++m){
var G=
this.m_oldManifold.m_points[m];
if(G.m_id.key==y.key){
l.m_normalImpulse=G.m_normalImpulse;
l.m_tangentImpulse=G.m_tangentImpulse;
break
}
}
}
}else this.m_manifold.m_pointCount=0;
d!=c&&(f.SetAwake(!0),j.SetAwake(!0))
}this.m_flags=d?this.m_flags|g.e_touchingFlag:this.m_flags&~g.e_touchingFlag;
!1==c&&!0==d&&b.BeginContact(this);
!0==c&&!1==d&&b.EndContact(this);
0==(this.m_flags&g.e_sensorFlag)&&b.PreSolve(this,this.m_oldManifold)
};
g.prototype.Evaluate=function(){

};
g.prototype.ComputeTOI=function(b,c){
g.s_input.proxyA.Set(this.m_fixtureA.GetShape());

g.s_input.proxyB.Set(this.m_fixtureB.GetShape());
g.s_input.sweepA=b;
g.s_input.sweepB=c;
g.s_input.tolerance=R.b2_linearSlop;
return r.TimeOfImpact(g.s_input)
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.Contacts.b2Contact.e_sensorFlag=1;
Box2D.Dynamics.Contacts.b2Contact.e_continuousFlag=2;
Box2D.Dynamics.Contacts.b2Contact.e_islandFlag=4;
Box2D.Dynamics.Contacts.b2Contact.e_toiFlag=8;
Box2D.Dynamics.Contacts.b2Contact.e_touchingFlag=16;
Box2D.Dynamics.Contacts.b2Contact.e_enabledFlag=32;
Box2D.Dynamics.Contacts.b2Contact.e_filterFlag=
64;
Box2D.Dynamics.Contacts.b2Contact.s_input=new y
});
m.b2ContactConstraint=function(){
this.localPlaneNormal=new M;
this.localPoint=new M;
this.normal=new M;
this.normalMass=new C;
this.K=new C
};
m.prototype.b2ContactConstraint=function(){
this.points=new Vector(R.b2_maxManifoldPoints);
for(var b=0;
b<R.b2_maxManifoldPoints;
b++)this.points[b]=new l
};
l.b2ContactConstraintPoint=function(){
this.localPoint=new M;
this.rA=new M;
this.rB=new M
};
j.b2ContactEdge=function(){

};
s.b2ContactFactory=function(){

};
s.prototype.b2ContactFactory=
function(b){
this.m_allocator=b;
this.InitializeRegisters()
};
s.prototype.AddType=function(b,c,d,e){
void 0===d&&(d=0);
void 0===e&&(e=0);
this.m_registers[d][e].createFcn=b;
this.m_registers[d][e].destroyFcn=c;
this.m_registers[d][e].primary=!0;
d!=e&&(this.m_registers[e][d].createFcn=b,this.m_registers[e][d].destroyFcn=c,this.m_registers[e][d].primary=!1)
};
s.prototype.InitializeRegisters=function(){
this.m_registers=new Vector(e.e_shapeTypeCount);
for(var b=0;
b<e.e_shapeTypeCount;
b++){
this.m_registers[b]=
new Vector(e.e_shapeTypeCount);
for(var c=0;
c<e.e_shapeTypeCount;
c++)this.m_registers[b][c]=new q
}this.AddType(f.Create,f.Destroy,e.e_circleShape,e.e_circleShape);
this.AddType(D.Create,D.Destroy,e.e_polygonShape,e.e_circleShape);
this.AddType(J.Create,J.Destroy,e.e_polygonShape,e.e_polygonShape);
this.AddType(A.Create,A.Destroy,e.e_edgeShape,e.e_circleShape);
this.AddType(x.Create,x.Destroy,e.e_polygonShape,e.e_edgeShape)
};
s.prototype.Create=function(b,c){
var d=parseInt(b.GetType()),e=parseInt(c.GetType()),
d=this.m_registers[d][e];
if(d.pool)return e=d.pool,d.pool=e.m_next,d.poolCount--,e.Reset(b,c),e;
e=d.createFcn;
return null!=e?(d.primary?(e=e(this.m_allocator),e.Reset(b,c)):(e=e(this.m_allocator),e.Reset(c,b)),e):null
};
s.prototype.Destroy=function(b){
0<b.m_manifold.m_pointCount&&(b.m_fixtureA.m_body.SetAwake(!0),b.m_fixtureB.m_body.SetAwake(!0));
var c=parseInt(b.m_fixtureA.GetType()),d=parseInt(b.m_fixtureB.GetType()),c=this.m_registers[c][d];
c.poolCount++;
b.m_next=c.pool;
c.pool=b;
c=c.destroyFcn;

c(b,this.m_allocator)
};
q.b2ContactRegister=function(){

};
z.b2ContactResult=function(){
this.position=new M;
this.normal=new M;
this.id=new Z
};
B.b2ContactSolver=function(){
this.m_step=new P;
this.m_constraints=new Vector
};
B.prototype.b2ContactSolver=function(){

};
B.prototype.Initialize=function(b,c,d,e){
void 0===d&&(d=0);
var f;
this.m_step.Set(b);
this.m_allocator=e;
for(this.m_constraintCount=d;
this.m_constraints.length<this.m_constraintCount;
)this.m_constraints[this.m_constraints.length]=new m;
for(b=0;
b<
d;
++b){
f=c[b];
e=f.m_fixtureA;
var g=f.m_fixtureB,j=e.m_shape.m_radius,r=g.m_shape.m_radius,l=e.m_body,y=g.m_body,G=f.GetManifold(),q=R.b2MixFriction(e.GetFriction(),g.GetFriction()),s=R.b2MixRestitution(e.GetRestitution(),g.GetRestitution()),x=l.m_linearVelocity.x,z=l.m_linearVelocity.y,A=y.m_linearVelocity.x,E=y.m_linearVelocity.y,D=l.m_angularVelocity,H=y.m_angularVelocity;
R.b2Assert(0<G.m_pointCount);
B.s_worldManifold.Initialize(G,l.m_xf,j,y.m_xf,r);
g=B.s_worldManifold.m_normal.x;
f=B.s_worldManifold.m_normal.y;

e=this.m_constraints[b];
e.bodyA=l;
e.bodyB=y;
e.manifold=G;
e.normal.x=g;
e.normal.y=f;
e.pointCount=G.m_pointCount;
e.friction=q;
e.restitution=s;
e.localPlaneNormal.x=G.m_localPlaneNormal.x;
e.localPlaneNormal.y=G.m_localPlaneNormal.y;
e.localPoint.x=G.m_localPoint.x;
e.localPoint.y=G.m_localPoint.y;
e.radius=j+r;
e.type=G.m_type;
for(j=0;
j<e.pointCount;
++j){
q=G.m_points[j];
r=e.points[j];
r.normalImpulse=q.m_normalImpulse;
r.tangentImpulse=q.m_tangentImpulse;
r.localPoint.SetV(q.m_localPoint);
var q=r.rA.x=B.s_worldManifold.m_points[j].x-
l.m_sweep.c.x,s=r.rA.y=B.s_worldManifold.m_points[j].y-l.m_sweep.c.y,C=r.rB.x=B.s_worldManifold.m_points[j].x-y.m_sweep.c.x,J=r.rB.y=B.s_worldManifold.m_points[j].y-y.m_sweep.c.y,P=q*f-s*g,O=C*f-J*g,P=P*P,O=O*O;
r.normalMass=1/(l.m_invMass+y.m_invMass+l.m_invI*P+y.m_invI*O);
var M=l.m_mass*l.m_invMass+y.m_mass*y.m_invMass,M=M+(l.m_mass*l.m_invI*P+y.m_mass*y.m_invI*O);
r.equalizedMass=1/M;
O=f;
M=-g;
P=q*M-s*O;
O=C*M-J*O;
P*=P;
O*=O;
r.tangentMass=1/(l.m_invMass+y.m_invMass+l.m_invI*P+y.m_invI*O);
r.velocityBias=
0;
q=e.normal.x*(A+-H*J-x- -D*s)+e.normal.y*(E+H*C-z-D*q);
q<-R.b2_velocityThreshold&&(r.velocityBias+=-e.restitution*q)
}2==e.pointCount&&(E=e.points[0],A=e.points[1],G=l.m_invMass,l=l.m_invI,x=y.m_invMass,y=y.m_invI,z=E.rA.x*f-E.rA.y*g,E=E.rB.x*f-E.rB.y*g,D=A.rA.x*f-A.rA.y*g,A=A.rB.x*f-A.rB.y*g,g=G+x+l*z*z+y*E*E,f=G+x+l*D*D+y*A*A,y=G+x+l*z*D+y*E*A,g*g<100*(g*f-y*y)?(e.K.col1.Set(g,y),e.K.col2.Set(y,f),e.K.GetInverse(e.normalMass)):e.pointCount=1)
}
};
B.prototype.InitVelocityConstraints=function(b){
for(var c=
0;
c<this.m_constraintCount;
++c){
var d=this.m_constraints[c],e=d.bodyA,f=d.bodyB,g=e.m_invMass,j=e.m_invI,r=f.m_invMass,l=f.m_invI,y=d.normal.x,m=d.normal.y,G=m,q=-y,s=0,x=0;
if(b.warmStarting){
x=d.pointCount;
for(s=0;
s<x;
++s){
var z=d.points[s];
z.normalImpulse*=b.dtRatio;
z.tangentImpulse*=b.dtRatio;
var A=z.normalImpulse*y+z.tangentImpulse*G,B=z.normalImpulse*m+z.tangentImpulse*q;
e.m_angularVelocity-=j*(z.rA.x*B-z.rA.y*A);
e.m_linearVelocity.x-=g*A;
e.m_linearVelocity.y-=g*B;
f.m_angularVelocity+=l*(z.rB.x*
B-z.rB.y*A);
f.m_linearVelocity.x+=r*A;
f.m_linearVelocity.y+=r*B
}
}else{
x=d.pointCount;
for(s=0;
s<x;
++s)e=d.points[s],e.normalImpulse=0,e.tangentImpulse=0
}
}
};
B.prototype.SolveVelocityConstraints=function(){
for(var b=0,c,d=0,e=0,f=0,g=0,j=0,r=0,l=0,y,m=0;
m<this.m_constraintCount;
++m){
var f=this.m_constraints[m],G=f.bodyA,q=f.bodyB,s=G.m_angularVelocity,x=q.m_angularVelocity,z=G.m_linearVelocity,A=q.m_linearVelocity,B=G.m_invMass,E=G.m_invI,D=q.m_invMass,H=q.m_invI,r=f.normal.x,C=l=f.normal.y;
y=-r;
j=f.friction;

for(b=0;
b<f.pointCount;
b++)c=f.points[b],d=A.x-x*c.rB.y-z.x+s*c.rA.y,e=A.y+x*c.rB.x-z.y-s*c.rA.x,d=d*C+e*y,d=c.tangentMass*-d,e=j*c.normalImpulse,e=ba.Clamp(c.tangentImpulse+d,-e,e),d=e-c.tangentImpulse,g=d*C,d*=y,z.x-=B*g,z.y-=B*d,s-=E*(c.rA.x*d-c.rA.y*g),A.x+=D*g,A.y+=D*d,x+=H*(c.rB.x*d-c.rB.y*g),c.tangentImpulse=e;
parseInt(f.pointCount);
if(1==f.pointCount)c=f.points[0],d=A.x+-x*c.rB.y-z.x- -s*c.rA.y,e=A.y+x*c.rB.x-z.y-s*c.rA.x,f=d*r+e*l,d=-c.normalMass*(f-c.velocityBias),e=c.normalImpulse+d,e=
0<e?e:0,d=e-c.normalImpulse,g=d*r,d*=l,z.x-=B*g,z.y-=B*d,s-=E*(c.rA.x*d-c.rA.y*g),A.x+=D*g,A.y+=D*d,x+=H*(c.rB.x*d-c.rB.y*g),c.normalImpulse=e;
else{
c=f.points[0];
var b=f.points[1],d=c.normalImpulse,j=b.normalImpulse,J=(A.x-x*c.rB.y-z.x+s*c.rA.y)*r+(A.y+x*c.rB.x-z.y-s*c.rA.x)*l,O=(A.x-x*b.rB.y-z.x+s*b.rA.y)*r+(A.y+x*b.rB.x-z.y-s*b.rA.x)*l,e=J-c.velocityBias,g=O-b.velocityBias;
y=f.K;
e-=y.col1.x*d+y.col2.x*j;
for(g-=y.col1.y*d+y.col2.y*j;
){
y=f.normalMass;
C=-(y.col1.x*e+y.col2.x*g);
y=-(y.col1.y*e+y.col2.y*
g);
if(0<=C&&0<=y){
d=C-d;
j=y-j;
f=d*r;
d*=l;
r*=j;
l*=j;
z.x-=B*(f+r);
z.y-=B*(d+l);
s-=E*(c.rA.x*d-c.rA.y*f+b.rA.x*l-b.rA.y*r);
A.x+=D*(f+r);
A.y+=D*(d+l);
x+=H*(c.rB.x*d-c.rB.y*f+b.rB.x*l-b.rB.y*r);
c.normalImpulse=C;
b.normalImpulse=y;
break
}C=-c.normalMass*e;
y=0;
O=f.K.col1.y*C+g;
if(0<=C&&0<=O){
d=C-d;
j=y-j;
f=d*r;
d*=l;
r*=j;
l*=j;
z.x-=B*(f+r);
z.y-=B*(d+l);
s-=E*(c.rA.x*d-c.rA.y*f+b.rA.x*l-b.rA.y*r);
A.x+=D*(f+r);
A.y+=D*(d+l);
x+=H*(c.rB.x*d-c.rB.y*f+b.rB.x*l-b.rB.y*r);
c.normalImpulse=C;
b.normalImpulse=y;
break
}C=0;

y=-b.normalMass*g;
J=f.K.col2.x*y+e;
if(0<=y&&0<=J){
d=C-d;
j=y-j;
f=d*r;
d*=l;
r*=j;
l*=j;
z.x-=B*(f+r);
z.y-=B*(d+l);
s-=E*(c.rA.x*d-c.rA.y*f+b.rA.x*l-b.rA.y*r);
A.x+=D*(f+r);
A.y+=D*(d+l);
x+=H*(c.rB.x*d-c.rB.y*f+b.rB.x*l-b.rB.y*r);
c.normalImpulse=C;
b.normalImpulse=y;
break
}y=C=0;
J=e;
O=g;
if(0<=J&&0<=O){
d=C-d;
j=y-j;
f=d*r;
d*=l;
r*=j;
l*=j;
z.x-=B*(f+r);
z.y-=B*(d+l);
s-=E*(c.rA.x*d-c.rA.y*f+b.rA.x*l-b.rA.y*r);
A.x+=D*(f+r);
A.y+=D*(d+l);
x+=H*(c.rB.x*d-c.rB.y*f+b.rB.x*l-b.rB.y*r);
c.normalImpulse=C;
b.normalImpulse=y;
break
}break
}
}G.m_angularVelocity=
s;
q.m_angularVelocity=x
}
};
B.prototype.FinalizeVelocityConstraints=function(){
for(var b=0;
b<this.m_constraintCount;
++b)for(var c=this.m_constraints[b],d=c.manifold,e=0;
e<c.pointCount;
++e){
var f=d.m_points[e],g=c.points[e];
f.m_normalImpulse=g.normalImpulse;
f.m_tangentImpulse=g.tangentImpulse
}
};
B.prototype.SolvePositionConstraints=function(b){
void 0===b&&(b=0);
for(var c=0,d=0;
d<this.m_constraintCount;
d++){
var e=this.m_constraints[d],f=e.bodyA,g=e.bodyB,j=f.m_mass*f.m_invMass,r=f.m_mass*f.m_invI,l=g.m_mass*
g.m_invMass,y=g.m_mass*g.m_invI;
B.s_psm.Initialize(e);
for(var m=B.s_psm.m_normal,G=0;
G<e.pointCount;
G++){
var q=e.points[G],s=B.s_psm.m_points[G],z=B.s_psm.m_separations[G],x=s.x-f.m_sweep.c.x,A=s.y-f.m_sweep.c.y,E=s.x-g.m_sweep.c.x,s=s.y-g.m_sweep.c.y,c=c<z?c:z,z=ba.Clamp(b*(z+R.b2_linearSlop),-R.b2_maxLinearCorrection,0),z=-q.equalizedMass*z,q=z*m.x,z=z*m.y;
f.m_sweep.c.x-=j*q;
f.m_sweep.c.y-=j*z;
f.m_sweep.a-=r*(x*z-A*q);
f.SynchronizeTransform();
g.m_sweep.c.x+=l*q;
g.m_sweep.c.y+=l*z;
g.m_sweep.a+=y*
(E*z-s*q);
g.SynchronizeTransform()
}
}return c>-1.5*R.b2_linearSlop
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.Contacts.b2ContactSolver.s_worldManifold=new G;
Box2D.Dynamics.Contacts.b2ContactSolver.s_psm=new H
});
Box2D.inherit(A,Box2D.Dynamics.Contacts.b2Contact);
A.prototype.__super=Box2D.Dynamics.Contacts.b2Contact.prototype;
A.b2EdgeAndCircleContact=function(){
Box2D.Dynamics.Contacts.b2Contact.b2Contact.apply(this,arguments)
};
A.Create=function(){
return new A
};
A.Destroy=function(){

};
A.prototype.Reset=
function(b,c){
this.__super.Reset.call(this,b,c)
};
A.prototype.Evaluate=function(){
var d=this.m_fixtureA.GetBody(),e=this.m_fixtureB.GetBody();
this.b2CollideEdgeAndCircle(this.m_manifold,this.m_fixtureA.GetShape()instanceof c?this.m_fixtureA.GetShape():null,d.m_xf,this.m_fixtureB.GetShape()instanceof b?this.m_fixtureB.GetShape():null,e.m_xf)
};
A.prototype.b2CollideEdgeAndCircle=function(){

};
Box2D.inherit(E,Box2D.Dynamics.Contacts.b2Contact);
E.prototype.__super=Box2D.Dynamics.Contacts.b2Contact.prototype;

E.b2NullContact=function(){
Box2D.Dynamics.Contacts.b2Contact.b2Contact.apply(this,arguments)
};
E.prototype.b2NullContact=function(){
this.__super.b2Contact.call(this)
};
E.prototype.Evaluate=function(){

};
Box2D.inherit(D,Box2D.Dynamics.Contacts.b2Contact);
D.prototype.__super=Box2D.Dynamics.Contacts.b2Contact.prototype;
D.b2PolyAndCircleContact=function(){
Box2D.Dynamics.Contacts.b2Contact.b2Contact.apply(this,arguments)
};
D.Create=function(){
return new D
};
D.Destroy=function(){

};
D.prototype.Reset=function(b,
c){
this.__super.Reset.call(this,b,c);
R.b2Assert(b.GetType()==e.e_polygonShape);
R.b2Assert(c.GetType()==e.e_circleShape)
};
D.prototype.Evaluate=function(){
var c=this.m_fixtureA.m_body,e=this.m_fixtureB.m_body;
Q.CollidePolygonAndCircle(this.m_manifold,this.m_fixtureA.GetShape()instanceof d?this.m_fixtureA.GetShape():null,c.m_xf,this.m_fixtureB.GetShape()instanceof b?this.m_fixtureB.GetShape():null,e.m_xf)
};
Box2D.inherit(x,Box2D.Dynamics.Contacts.b2Contact);
x.prototype.__super=Box2D.Dynamics.Contacts.b2Contact.prototype;

x.b2PolyAndEdgeContact=function(){
Box2D.Dynamics.Contacts.b2Contact.b2Contact.apply(this,arguments)
};
x.Create=function(){
return new x
};
x.Destroy=function(){

};
x.prototype.Reset=function(b,c){
this.__super.Reset.call(this,b,c);
R.b2Assert(b.GetType()==e.e_polygonShape);
R.b2Assert(c.GetType()==e.e_edgeShape)
};
x.prototype.Evaluate=function(){
var b=this.m_fixtureA.GetBody(),e=this.m_fixtureB.GetBody();
this.b2CollidePolyAndEdge(this.m_manifold,this.m_fixtureA.GetShape()instanceof d?this.m_fixtureA.GetShape():
null,b.m_xf,this.m_fixtureB.GetShape()instanceof c?this.m_fixtureB.GetShape():null,e.m_xf)
};
x.prototype.b2CollidePolyAndEdge=function(){

};
Box2D.inherit(J,Box2D.Dynamics.Contacts.b2Contact);
J.prototype.__super=Box2D.Dynamics.Contacts.b2Contact.prototype;
J.b2PolygonContact=function(){
Box2D.Dynamics.Contacts.b2Contact.b2Contact.apply(this,arguments)
};
J.Create=function(){
return new J
};
J.Destroy=function(){

};
J.prototype.Reset=function(b,c){
this.__super.Reset.call(this,b,c)
};
J.prototype.Evaluate=function(){
var b=
this.m_fixtureA.GetBody(),c=this.m_fixtureB.GetBody();
Q.CollidePolygons(this.m_manifold,this.m_fixtureA.GetShape()instanceof d?this.m_fixtureA.GetShape():null,b.m_xf,this.m_fixtureB.GetShape()instanceof d?this.m_fixtureB.GetShape():null,c.m_xf)
};
H.b2PositionSolverManifold=function(){

};
H.prototype.b2PositionSolverManifold=function(){
this.m_normal=new M;
this.m_separations=new Vector_a2j_Number(R.b2_maxManifoldPoints);
this.m_points=new Vector(R.b2_maxManifoldPoints);
for(var b=0;
b<R.b2_maxManifoldPoints;
b++)this.m_points[b]=
new M
};
H.prototype.Initialize=function(b){
R.b2Assert(0<b.pointCount);
var c=0,d=0,e=0,f,g=0,j=0;
switch(b.type){
case T.e_circles:f=b.bodyA.m_xf.R;
e=b.localPoint;
c=b.bodyA.m_xf.position.x+(f.col1.x*e.x+f.col2.x*e.y);
d=b.bodyA.m_xf.position.y+(f.col1.y*e.x+f.col2.y*e.y);
f=b.bodyB.m_xf.R;
e=b.points[0].localPoint;
g=b.bodyB.m_xf.position.x+(f.col1.x*e.x+f.col2.x*e.y);
f=b.bodyB.m_xf.position.y+(f.col1.y*e.x+f.col2.y*e.y);
var e=g-c,j=f-d,r=e*e+j*j;
r>Number.MIN_VALUE*Number.MIN_VALUE?(r=Math.sqrt(r),this.m_normal.x=
e/r,this.m_normal.y=j/r):(this.m_normal.x=1,this.m_normal.y=0);
this.m_points[0].x=0.5*(c+g);
this.m_points[0].y=0.5*(d+f);
this.m_separations[0]=e*this.m_normal.x+j*this.m_normal.y-b.radius;
break;
case T.e_faceA:f=b.bodyA.m_xf.R;
e=b.localPlaneNormal;
this.m_normal.x=f.col1.x*e.x+f.col2.x*e.y;
this.m_normal.y=f.col1.y*e.x+f.col2.y*e.y;
f=b.bodyA.m_xf.R;
e=b.localPoint;
g=b.bodyA.m_xf.position.x+(f.col1.x*e.x+f.col2.x*e.y);
j=b.bodyA.m_xf.position.y+(f.col1.y*e.x+f.col2.y*e.y);
f=b.bodyB.m_xf.R;
for(c=0;
c<b.pointCount;
++c)e=
b.points[c].localPoint,d=b.bodyB.m_xf.position.x+(f.col1.x*e.x+f.col2.x*e.y),e=b.bodyB.m_xf.position.y+(f.col1.y*e.x+f.col2.y*e.y),this.m_separations[c]=(d-g)*this.m_normal.x+(e-j)*this.m_normal.y-b.radius,this.m_points[c].x=d,this.m_points[c].y=e;
break;
case T.e_faceB:f=b.bodyB.m_xf.R;
e=b.localPlaneNormal;
this.m_normal.x=f.col1.x*e.x+f.col2.x*e.y;
this.m_normal.y=f.col1.y*e.x+f.col2.y*e.y;
f=b.bodyB.m_xf.R;
e=b.localPoint;
g=b.bodyB.m_xf.position.x+(f.col1.x*e.x+f.col2.x*e.y);
j=b.bodyB.m_xf.position.y+
(f.col1.y*e.x+f.col2.y*e.y);
f=b.bodyA.m_xf.R;
for(c=0;
c<b.pointCount;
++c)e=b.points[c].localPoint,d=b.bodyA.m_xf.position.x+(f.col1.x*e.x+f.col2.x*e.y),e=b.bodyA.m_xf.position.y+(f.col1.y*e.x+f.col2.y*e.y),this.m_separations[c]=(d-g)*this.m_normal.x+(e-j)*this.m_normal.y-b.radius,this.m_points[c].Set(d,e);
this.m_normal.x*=-1;
this.m_normal.y*=-1
}
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.Contacts.b2PositionSolverManifold.circlePointA=new M;
Box2D.Dynamics.Contacts.b2PositionSolverManifold.circlePointB=
new M
})
})();

(function(){
var b=Box2D.Common.Math.b2Mat22,c=Box2D.Common.Math.b2Math,d=Box2D.Common.Math.b2Vec2,e=Box2D.Common.b2Color,f=Box2D.Dynamics.Controllers.b2BuoyancyController,g=Box2D.Dynamics.Controllers.b2ConstantAccelController,m=Box2D.Dynamics.Controllers.b2ConstantForceController,l=Box2D.Dynamics.Controllers.b2Controller,j=Box2D.Dynamics.Controllers.b2ControllerEdge,s=Box2D.Dynamics.Controllers.b2GravityController,q=Box2D.Dynamics.Controllers.b2TensorDampingController;
Box2D.inherit(f,Box2D.Dynamics.Controllers.b2Controller);

f.prototype.__super=Box2D.Dynamics.Controllers.b2Controller.prototype;
f.b2BuoyancyController=function(){
Box2D.Dynamics.Controllers.b2Controller.b2Controller.apply(this,arguments);
this.normal=new d(0,-1);
this.density=this.offset=0;
this.velocity=new d(0,0);
this.linearDrag=2;
this.angularDrag=1;
this.useDensity=!1;
this.useWorldGravity=!0;
this.gravity=null
};
f.prototype.Step=function(){
if(this.m_bodyList){
this.useWorldGravity&&(this.gravity=this.GetWorld().GetGravity().Copy());
for(var b=this.m_bodyList;
b;
b=
b.nextBody){
var c=b.body;
if(!1!=c.IsAwake()){
for(var e=new d,f=new d,g=0,j=0,l=c.GetFixtureList();
l;
l=l.GetNext()){
var m=new d,q=l.GetShape().ComputeSubmergedArea(this.normal,this.offset,c.GetTransform(),m),g=g+q;
e.x+=q*m.x;
e.y+=q*m.y;
var s=0,s=1,j=j+q*s;
f.x+=q*m.x*s;
f.y+=q*m.y*s
}e.x/=g;
e.y/=g;
f.x/=j;
f.y/=j;
g<Number.MIN_VALUE||(j=this.gravity.GetNegative(),j.Multiply(this.density*g),c.ApplyForce(j,f),f=c.GetLinearVelocityFromWorldPoint(e),f.Subtract(this.velocity),f.Multiply(-this.linearDrag*g),c.ApplyForce(f,
e),c.ApplyTorque(-c.GetInertia()/c.GetMass()*g*c.GetAngularVelocity()*this.angularDrag))
}
}
}
};
f.prototype.Draw=function(b){
var c=new d,f=new d;
c.x=this.normal.x*this.offset+1E3*this.normal.y;
c.y=this.normal.y*this.offset-1E3*this.normal.x;
f.x=this.normal.x*this.offset-1E3*this.normal.y;
f.y=this.normal.y*this.offset+1E3*this.normal.x;
var g=new e(0,0,1);
b.DrawSegment(c,f,g)
};
Box2D.inherit(g,Box2D.Dynamics.Controllers.b2Controller);
g.prototype.__super=Box2D.Dynamics.Controllers.b2Controller.prototype;

g.b2ConstantAccelController=function(){
Box2D.Dynamics.Controllers.b2Controller.b2Controller.apply(this,arguments);
this.A=new d(0,0)
};
g.prototype.Step=function(b){
b=new d(this.A.x*b.dt,this.A.y*b.dt);
for(var c=this.m_bodyList;
c;
c=c.nextBody){
var e=c.body;
e.IsAwake()&&e.SetLinearVelocity(new d(e.GetLinearVelocity().x+b.x,e.GetLinearVelocity().y+b.y))
}
};
Box2D.inherit(m,Box2D.Dynamics.Controllers.b2Controller);
m.prototype.__super=Box2D.Dynamics.Controllers.b2Controller.prototype;
m.b2ConstantForceController=
function(){
Box2D.Dynamics.Controllers.b2Controller.b2Controller.apply(this,arguments);
this.F=new d(0,0)
};
m.prototype.Step=function(){
for(var b=this.m_bodyList;
b;
b=b.nextBody){
var c=b.body;
c.IsAwake()&&c.ApplyForce(this.F,c.GetWorldCenter())
}
};
l.b2Controller=function(){

};
l.prototype.Step=function(){

};
l.prototype.Draw=function(){

};
l.prototype.AddBody=function(b){
var c=new j;
c.controller=this;
c.body=b;
c.nextBody=this.m_bodyList;
c.prevBody=null;
this.m_bodyList=c;
c.nextBody&&(c.nextBody.prevBody=c);
this.m_bodyCount++;

c.nextController=b.m_controllerList;
c.prevController=null;
b.m_controllerList=c;
c.nextController&&(c.nextController.prevController=c);
b.m_controllerCount++
};
l.prototype.RemoveBody=function(b){
for(var c=b.m_controllerList;
c&&c.controller!=this;
)c=c.nextController;
c.prevBody&&(c.prevBody.nextBody=c.nextBody);
c.nextBody&&(c.nextBody.prevBody=c.prevBody);
c.nextController&&(c.nextController.prevController=c.prevController);
c.prevController&&(c.prevController.nextController=c.nextController);
this.m_bodyList==
c&&(this.m_bodyList=c.nextBody);
b.m_controllerList==c&&(b.m_controllerList=c.nextController);
b.m_controllerCount--;
this.m_bodyCount--
};
l.prototype.Clear=function(){
for(;
this.m_bodyList;
)this.RemoveBody(this.m_bodyList.body)
};
l.prototype.GetNext=function(){
return this.m_next
};
l.prototype.GetWorld=function(){
return this.m_world
};
l.prototype.GetBodyList=function(){
return this.m_bodyList
};
j.b2ControllerEdge=function(){

};
Box2D.inherit(s,Box2D.Dynamics.Controllers.b2Controller);
s.prototype.__super=Box2D.Dynamics.Controllers.b2Controller.prototype;

s.b2GravityController=function(){
Box2D.Dynamics.Controllers.b2Controller.b2Controller.apply(this,arguments);
this.G=1;
this.invSqr=!0
};
s.prototype.Step=function(){
var b=null,c=null,e=null,f=0,g=null,j=null,l=null,m=0,q=0,s=0;
if(this.invSqr)for(b=this.m_bodyList;
b;
b=b.nextBody){
c=b.body;
e=c.GetWorldCenter();
f=c.GetMass();
for(g=this.m_bodyList;
g!=b;
g=g.nextBody)j=g.body,l=j.GetWorldCenter(),m=l.x-e.x,q=l.y-e.y,s=m*m+q*q,s<Number.MIN_VALUE||(m=new d(m,q),m.Multiply(this.G/s/Math.sqrt(s)*f*j.GetMass()),
c.IsAwake()&&c.ApplyForce(m,e),m.Multiply(-1),j.IsAwake()&&j.ApplyForce(m,l))
}else for(b=this.m_bodyList;
b;
b=b.nextBody){
c=b.body;
e=c.GetWorldCenter();
f=c.GetMass();
for(g=this.m_bodyList;
g!=b;
g=g.nextBody)j=g.body,l=j.GetWorldCenter(),m=l.x-e.x,q=l.y-e.y,s=m*m+q*q,s<Number.MIN_VALUE||(m=new d(m,q),m.Multiply(this.G/s*f*j.GetMass()),c.IsAwake()&&c.ApplyForce(m,e),m.Multiply(-1),j.IsAwake()&&j.ApplyForce(m,l))
}
};
Box2D.inherit(q,Box2D.Dynamics.Controllers.b2Controller);
q.prototype.__super=Box2D.Dynamics.Controllers.b2Controller.prototype;

q.b2TensorDampingController=function(){
Box2D.Dynamics.Controllers.b2Controller.b2Controller.apply(this,arguments);
this.T=new b;
this.maxTimestep=0
};
q.prototype.SetAxisAligned=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
this.T.col1.x=-b;
this.T.col1.y=0;
this.T.col2.x=0;
this.T.col2.y=-c;
this.maxTimestep=0<b||0<c?1/Math.max(b,c):0
};
q.prototype.Step=function(b){
b=b.dt;
if(!(b<=Number.MIN_VALUE)){
b>this.maxTimestep&&0<this.maxTimestep&&(b=this.maxTimestep);
for(var e=this.m_bodyList;
e;
e=e.nextBody){
var f=
e.body;
if(f.IsAwake()){
var g=f.GetWorldVector(c.MulMV(this.T,f.GetLocalVector(f.GetLinearVelocity())));
f.SetLinearVelocity(new d(f.GetLinearVelocity().x+g.x*b,f.GetLinearVelocity().y+g.y*b))
}
}
}
}
})();

(function(){
var b=Box2D.Common.b2Settings,c=Box2D.Common.Math.b2Mat22,d=Box2D.Common.Math.b2Mat33,e=Box2D.Common.Math.b2Math,f=Box2D.Common.Math.b2Vec2,g=Box2D.Common.Math.b2Vec3,m=Box2D.Dynamics.Joints.b2DistanceJoint,l=Box2D.Dynamics.Joints.b2DistanceJointDef,j=Box2D.Dynamics.Joints.b2FrictionJoint,s=Box2D.Dynamics.Joints.b2FrictionJointDef,q=Box2D.Dynamics.Joints.b2GearJoint,z=Box2D.Dynamics.Joints.b2GearJointDef,B=Box2D.Dynamics.Joints.b2Jacobian,A=Box2D.Dynamics.Joints.b2Joint,E=Box2D.Dynamics.Joints.b2JointDef,
D=Box2D.Dynamics.Joints.b2JointEdge,x=Box2D.Dynamics.Joints.b2LineJoint,J=Box2D.Dynamics.Joints.b2LineJointDef,H=Box2D.Dynamics.Joints.b2MouseJoint,O=Box2D.Dynamics.Joints.b2MouseJointDef,P=Box2D.Dynamics.Joints.b2PrismaticJoint,R=Box2D.Dynamics.Joints.b2PrismaticJointDef,C=Box2D.Dynamics.Joints.b2PulleyJoint,ba=Box2D.Dynamics.Joints.b2PulleyJointDef,M=Box2D.Dynamics.Joints.b2RevoluteJoint,Q=Box2D.Dynamics.Joints.b2RevoluteJointDef,Z=Box2D.Dynamics.Joints.b2WeldJoint,T=Box2D.Dynamics.Joints.b2WeldJointDef;

Box2D.inherit(m,Box2D.Dynamics.Joints.b2Joint);
m.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
m.b2DistanceJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.m_localAnchor1=new f;
this.m_localAnchor2=new f;
this.m_u=new f
};
m.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchor1)
};
m.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor2)
};
m.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);

return new f(b*this.m_impulse*this.m_u.x,b*this.m_impulse*this.m_u.y)
};
m.prototype.GetReactionTorque=function(){
return 0
};
m.prototype.GetLength=function(){
return this.m_length
};
m.prototype.SetLength=function(b){
void 0===b&&(b=0);
this.m_length=b
};
m.prototype.GetFrequency=function(){
return this.m_frequencyHz
};
m.prototype.SetFrequency=function(b){
void 0===b&&(b=0);
this.m_frequencyHz=b
};
m.prototype.GetDampingRatio=function(){
return this.m_dampingRatio
};
m.prototype.SetDampingRatio=function(b){
void 0===
b&&(b=0);
this.m_dampingRatio=b
};
m.prototype.b2DistanceJoint=function(b){
this.__super.b2Joint.call(this,b);
this.m_localAnchor1.SetV(b.localAnchorA);
this.m_localAnchor2.SetV(b.localAnchorB);
this.m_length=b.length;
this.m_frequencyHz=b.frequencyHz;
this.m_dampingRatio=b.dampingRatio;
this.m_bias=this.m_gamma=this.m_impulse=0
};
m.prototype.InitVelocityConstraints=function(c){
var d,e=0,f=this.m_bodyA,g=this.m_bodyB;
d=f.m_xf.R;
var j=this.m_localAnchor1.x-f.m_sweep.localCenter.x,l=this.m_localAnchor1.y-f.m_sweep.localCenter.y,
e=d.col1.x*j+d.col2.x*l,l=d.col1.y*j+d.col2.y*l,j=e;
d=g.m_xf.R;
var n=this.m_localAnchor2.x-g.m_sweep.localCenter.x,m=this.m_localAnchor2.y-g.m_sweep.localCenter.y,e=d.col1.x*n+d.col2.x*m,m=d.col1.y*n+d.col2.y*m,n=e;
this.m_u.x=g.m_sweep.c.x+n-f.m_sweep.c.x-j;
this.m_u.y=g.m_sweep.c.y+m-f.m_sweep.c.y-l;
e=Math.sqrt(this.m_u.x*this.m_u.x+this.m_u.y*this.m_u.y);
e>b.b2_linearSlop?this.m_u.Multiply(1/e):this.m_u.SetZero();
d=j*this.m_u.y-l*this.m_u.x;
var q=n*this.m_u.y-m*this.m_u.x;
d=f.m_invMass+f.m_invI*
d*d+g.m_invMass+g.m_invI*q*q;
this.m_mass=0!=d?1/d:0;
if(0<this.m_frequencyHz){
var e=e-this.m_length,q=2*Math.PI*this.m_frequencyHz,u=this.m_mass*q*q;
this.m_gamma=c.dt*(2*this.m_mass*this.m_dampingRatio*q+c.dt*u);
this.m_gamma=0!=this.m_gamma?1/this.m_gamma:0;
this.m_bias=e*c.dt*u*this.m_gamma;
this.m_mass=d+this.m_gamma;
this.m_mass=0!=this.m_mass?1/this.m_mass:0
}c.warmStarting?(this.m_impulse*=c.dtRatio,c=this.m_impulse*this.m_u.x,d=this.m_impulse*this.m_u.y,f.m_linearVelocity.x-=f.m_invMass*c,f.m_linearVelocity.y-=
f.m_invMass*d,f.m_angularVelocity-=f.m_invI*(j*d-l*c),g.m_linearVelocity.x+=g.m_invMass*c,g.m_linearVelocity.y+=g.m_invMass*d,g.m_angularVelocity+=g.m_invI*(n*d-m*c)):this.m_impulse=0
};
m.prototype.SolveVelocityConstraints=function(){
var b,c=this.m_bodyA,d=this.m_bodyB;
b=c.m_xf.R;
var e=this.m_localAnchor1.x-c.m_sweep.localCenter.x,f=this.m_localAnchor1.y-c.m_sweep.localCenter.y,g=b.col1.x*e+b.col2.x*f,f=b.col1.y*e+b.col2.y*f,e=g;
b=d.m_xf.R;
var j=this.m_localAnchor2.x-d.m_sweep.localCenter.x,l=this.m_localAnchor2.y-
d.m_sweep.localCenter.y,g=b.col1.x*j+b.col2.x*l,l=b.col1.y*j+b.col2.y*l,j=g,g=-this.m_mass*(this.m_u.x*(d.m_linearVelocity.x+-d.m_angularVelocity*l-(c.m_linearVelocity.x+-c.m_angularVelocity*f))+this.m_u.y*(d.m_linearVelocity.y+d.m_angularVelocity*j-(c.m_linearVelocity.y+c.m_angularVelocity*e))+this.m_bias+this.m_gamma*this.m_impulse);
this.m_impulse+=g;
b=g*this.m_u.x;
g*=this.m_u.y;
c.m_linearVelocity.x-=c.m_invMass*b;
c.m_linearVelocity.y-=c.m_invMass*g;
c.m_angularVelocity-=c.m_invI*(e*g-f*b);
d.m_linearVelocity.x+=
d.m_invMass*b;
d.m_linearVelocity.y+=d.m_invMass*g;
d.m_angularVelocity+=d.m_invI*(j*g-l*b)
};
m.prototype.SolvePositionConstraints=function(){
var c;
if(0<this.m_frequencyHz)return!0;
var d=this.m_bodyA,f=this.m_bodyB;
c=d.m_xf.R;
var g=this.m_localAnchor1.x-d.m_sweep.localCenter.x,j=this.m_localAnchor1.y-d.m_sweep.localCenter.y,l=c.col1.x*g+c.col2.x*j,j=c.col1.y*g+c.col2.y*j,g=l;
c=f.m_xf.R;
var m=this.m_localAnchor2.x-f.m_sweep.localCenter.x,n=this.m_localAnchor2.y-f.m_sweep.localCenter.y,l=c.col1.x*m+c.col2.x*
n,n=c.col1.y*m+c.col2.y*n,m=l,l=f.m_sweep.c.x+m-d.m_sweep.c.x-g,t=f.m_sweep.c.y+n-d.m_sweep.c.y-j;
c=Math.sqrt(l*l+t*t);
l/=c;
t/=c;
c-=this.m_length;
c=e.Clamp(c,-b.b2_maxLinearCorrection,b.b2_maxLinearCorrection);
var q=-this.m_mass*c;
this.m_u.Set(l,t);
l=q*this.m_u.x;
t=q*this.m_u.y;
d.m_sweep.c.x-=d.m_invMass*l;
d.m_sweep.c.y-=d.m_invMass*t;
d.m_sweep.a-=d.m_invI*(g*t-j*l);
f.m_sweep.c.x+=f.m_invMass*l;
f.m_sweep.c.y+=f.m_invMass*t;
f.m_sweep.a+=f.m_invI*(m*t-n*l);
d.SynchronizeTransform();
f.SynchronizeTransform();

return e.Abs(c)<b.b2_linearSlop
};
Box2D.inherit(l,Box2D.Dynamics.Joints.b2JointDef);
l.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
l.b2DistanceJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,arguments);
this.localAnchorA=new f;
this.localAnchorB=new f
};
l.prototype.b2DistanceJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=A.e_distanceJoint;
this.length=1;
this.dampingRatio=this.frequencyHz=0
};
l.prototype.Initialize=function(b,c,d,e){
this.bodyA=
b;
this.bodyB=c;
this.localAnchorA.SetV(this.bodyA.GetLocalPoint(d));
this.localAnchorB.SetV(this.bodyB.GetLocalPoint(e));
b=e.x-d.x;
d=e.y-d.y;
this.length=Math.sqrt(b*b+d*d);
this.dampingRatio=this.frequencyHz=0
};
Box2D.inherit(j,Box2D.Dynamics.Joints.b2Joint);
j.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
j.b2FrictionJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.m_localAnchorA=new f;
this.m_localAnchorB=new f;
this.m_linearMass=new c;
this.m_linearImpulse=
new f
};
j.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchorA)
};
j.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchorB)
};
j.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);
return new f(b*this.m_linearImpulse.x,b*this.m_linearImpulse.y)
};
j.prototype.GetReactionTorque=function(b){
void 0===b&&(b=0);
return b*this.m_angularImpulse
};
j.prototype.SetMaxForce=function(b){
void 0===b&&(b=0);
this.m_maxForce=b
};
j.prototype.GetMaxForce=function(){
return this.m_maxForce
};

j.prototype.SetMaxTorque=function(b){
void 0===b&&(b=0);
this.m_maxTorque=b
};
j.prototype.GetMaxTorque=function(){
return this.m_maxTorque
};
j.prototype.b2FrictionJoint=function(b){
this.__super.b2Joint.call(this,b);
this.m_localAnchorA.SetV(b.localAnchorA);
this.m_localAnchorB.SetV(b.localAnchorB);
this.m_linearMass.SetZero();
this.m_angularMass=0;
this.m_linearImpulse.SetZero();
this.m_angularImpulse=0;
this.m_maxForce=b.maxForce;
this.m_maxTorque=b.maxTorque
};
j.prototype.InitVelocityConstraints=function(b){
var d,
e=0,f=this.m_bodyA,g=this.m_bodyB;
d=f.m_xf.R;
var j=this.m_localAnchorA.x-f.m_sweep.localCenter.x,l=this.m_localAnchorA.y-f.m_sweep.localCenter.y,e=d.col1.x*j+d.col2.x*l,l=d.col1.y*j+d.col2.y*l,j=e;
d=g.m_xf.R;
var n=this.m_localAnchorB.x-g.m_sweep.localCenter.x,m=this.m_localAnchorB.y-g.m_sweep.localCenter.y,e=d.col1.x*n+d.col2.x*m,m=d.col1.y*n+d.col2.y*m,n=e;
d=f.m_invMass;
var e=g.m_invMass,q=f.m_invI,u=g.m_invI,s=new c;
s.col1.x=d+e;
s.col2.x=0;
s.col1.y=0;
s.col2.y=d+e;
s.col1.x+=q*l*l;
s.col2.x+=-q*j*
l;
s.col1.y+=-q*j*l;
s.col2.y+=q*j*j;
s.col1.x+=u*m*m;
s.col2.x+=-u*n*m;
s.col1.y+=-u*n*m;
s.col2.y+=u*n*n;
s.GetInverse(this.m_linearMass);
this.m_angularMass=q+u;
0<this.m_angularMass&&(this.m_angularMass=1/this.m_angularMass);
b.warmStarting?(this.m_linearImpulse.x*=b.dtRatio,this.m_linearImpulse.y*=b.dtRatio,this.m_angularImpulse*=b.dtRatio,b=this.m_linearImpulse,f.m_linearVelocity.x-=d*b.x,f.m_linearVelocity.y-=d*b.y,f.m_angularVelocity-=q*(j*b.y-l*b.x+this.m_angularImpulse),g.m_linearVelocity.x+=e*b.x,
g.m_linearVelocity.y+=e*b.y,g.m_angularVelocity+=u*(n*b.y-m*b.x+this.m_angularImpulse)):(this.m_linearImpulse.SetZero(),this.m_angularImpulse=0)
};
j.prototype.SolveVelocityConstraints=function(b){
var c,d=0,g=this.m_bodyA,j=this.m_bodyB,l=g.m_linearVelocity,m=g.m_angularVelocity,n=j.m_linearVelocity,t=j.m_angularVelocity,q=g.m_invMass,u=j.m_invMass,s=g.m_invI,x=j.m_invI;
c=g.m_xf.R;
var z=this.m_localAnchorA.x-g.m_sweep.localCenter.x,A=this.m_localAnchorA.y-g.m_sweep.localCenter.y,d=c.col1.x*z+c.col2.x*
A,A=c.col1.y*z+c.col2.y*A,z=d;
c=j.m_xf.R;
var B=this.m_localAnchorB.x-j.m_sweep.localCenter.x,C=this.m_localAnchorB.y-j.m_sweep.localCenter.y,d=c.col1.x*B+c.col2.x*C,C=c.col1.y*B+c.col2.y*C,B=d,d=-this.m_angularMass*(t-m),E=this.m_angularImpulse;
c=b.dt*this.m_maxTorque;
this.m_angularImpulse=e.Clamp(this.m_angularImpulse+d,-c,c);
d=this.m_angularImpulse-E;
m-=s*d;
t+=x*d;
c=e.MulMV(this.m_linearMass,new f(-(n.x-t*C-l.x+m*A),-(n.y+t*B-l.y-m*z)));
d=this.m_linearImpulse.Copy();
this.m_linearImpulse.Add(c);

c=b.dt*this.m_maxForce;
this.m_linearImpulse.LengthSquared()>c*c&&(this.m_linearImpulse.Normalize(),this.m_linearImpulse.Multiply(c));
c=e.SubtractVV(this.m_linearImpulse,d);
l.x-=q*c.x;
l.y-=q*c.y;
m-=s*(z*c.y-A*c.x);
n.x+=u*c.x;
n.y+=u*c.y;
t+=x*(B*c.y-C*c.x);
g.m_angularVelocity=m;
j.m_angularVelocity=t
};
j.prototype.SolvePositionConstraints=function(){
return!0
};
Box2D.inherit(s,Box2D.Dynamics.Joints.b2JointDef);
s.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
s.b2FrictionJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,
arguments);
this.localAnchorA=new f;
this.localAnchorB=new f
};
s.prototype.b2FrictionJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=A.e_frictionJoint;
this.maxTorque=this.maxForce=0
};
s.prototype.Initialize=function(b,c,d){
this.bodyA=b;
this.bodyB=c;
this.localAnchorA.SetV(this.bodyA.GetLocalPoint(d));
this.localAnchorB.SetV(this.bodyB.GetLocalPoint(d))
};
Box2D.inherit(q,Box2D.Dynamics.Joints.b2Joint);
q.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
q.b2GearJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,
arguments);
this.m_groundAnchor1=new f;
this.m_groundAnchor2=new f;
this.m_localAnchor1=new f;
this.m_localAnchor2=new f;
this.m_J=new B
};
q.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchor1)
};
q.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor2)
};
q.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);
return new f(b*this.m_impulse*this.m_J.linearB.x,b*this.m_impulse*this.m_J.linearB.y)
};
q.prototype.GetReactionTorque=function(b){
void 0===
b&&(b=0);
var c=this.m_bodyB.m_xf.R,d=this.m_localAnchor1.x-this.m_bodyB.m_sweep.localCenter.x,e=this.m_localAnchor1.y-this.m_bodyB.m_sweep.localCenter.y,f=c.col1.x*d+c.col2.x*e,e=c.col1.y*d+c.col2.y*e;
return b*(this.m_impulse*this.m_J.angularB-f*this.m_impulse*this.m_J.linearB.y+e*this.m_impulse*this.m_J.linearB.x)
};
q.prototype.GetRatio=function(){
return this.m_ratio
};
q.prototype.SetRatio=function(b){
void 0===b&&(b=0);
this.m_ratio=b
};
q.prototype.b2GearJoint=function(b){
this.__super.b2Joint.call(this,
b);
var c=parseInt(b.joint1.m_type),d=parseInt(b.joint2.m_type);
this.m_prismatic2=this.m_revolute2=this.m_prismatic1=this.m_revolute1=null;
var e=0,f=0;
this.m_ground1=b.joint1.GetBodyA();
this.m_bodyA=b.joint1.GetBodyB();
c==A.e_revoluteJoint?(this.m_revolute1=b.joint1 instanceof M?b.joint1:null,this.m_groundAnchor1.SetV(this.m_revolute1.m_localAnchor1),this.m_localAnchor1.SetV(this.m_revolute1.m_localAnchor2),e=this.m_revolute1.GetJointAngle()):(this.m_prismatic1=b.joint1 instanceof P?b.joint1:null,
this.m_groundAnchor1.SetV(this.m_prismatic1.m_localAnchor1),this.m_localAnchor1.SetV(this.m_prismatic1.m_localAnchor2),e=this.m_prismatic1.GetJointTranslation());
this.m_ground2=b.joint2.GetBodyA();
this.m_bodyB=b.joint2.GetBodyB();
d==A.e_revoluteJoint?(this.m_revolute2=b.joint2 instanceof M?b.joint2:null,this.m_groundAnchor2.SetV(this.m_revolute2.m_localAnchor1),this.m_localAnchor2.SetV(this.m_revolute2.m_localAnchor2),f=this.m_revolute2.GetJointAngle()):(this.m_prismatic2=b.joint2 instanceof P?b.joint2:
null,this.m_groundAnchor2.SetV(this.m_prismatic2.m_localAnchor1),this.m_localAnchor2.SetV(this.m_prismatic2.m_localAnchor2),f=this.m_prismatic2.GetJointTranslation());
this.m_ratio=b.ratio;
this.m_constant=e+this.m_ratio*f;
this.m_impulse=0
};
q.prototype.InitVelocityConstraints=function(b){
var c=this.m_ground1,d=this.m_ground2,e=this.m_bodyA,f=this.m_bodyB,g=0,j=0,l=0,m=0,q=0,u=0;
this.m_J.SetZero();
this.m_revolute1?(this.m_J.angularA=-1,u+=e.m_invI):(c=c.m_xf.R,j=this.m_prismatic1.m_localXAxis1,g=c.col1.x*
j.x+c.col2.x*j.y,j=c.col1.y*j.x+c.col2.y*j.y,c=e.m_xf.R,l=this.m_localAnchor1.x-e.m_sweep.localCenter.x,m=this.m_localAnchor1.y-e.m_sweep.localCenter.y,q=c.col1.x*l+c.col2.x*m,m=c.col1.y*l+c.col2.y*m,l=q*j-m*g,this.m_J.linearA.Set(-g,-j),this.m_J.angularA=-l,u+=e.m_invMass+e.m_invI*l*l);
this.m_revolute2?(this.m_J.angularB=-this.m_ratio,u+=this.m_ratio*this.m_ratio*f.m_invI):(c=d.m_xf.R,j=this.m_prismatic2.m_localXAxis1,g=c.col1.x*j.x+c.col2.x*j.y,j=c.col1.y*j.x+c.col2.y*j.y,c=f.m_xf.R,l=this.m_localAnchor2.x-
f.m_sweep.localCenter.x,m=this.m_localAnchor2.y-f.m_sweep.localCenter.y,q=c.col1.x*l+c.col2.x*m,m=c.col1.y*l+c.col2.y*m,l=q*j-m*g,this.m_J.linearB.Set(-this.m_ratio*g,-this.m_ratio*j),this.m_J.angularB=-this.m_ratio*l,u+=this.m_ratio*this.m_ratio*(f.m_invMass+f.m_invI*l*l));
this.m_mass=0<u?1/u:0;
b.warmStarting?(e.m_linearVelocity.x+=e.m_invMass*this.m_impulse*this.m_J.linearA.x,e.m_linearVelocity.y+=e.m_invMass*this.m_impulse*this.m_J.linearA.y,e.m_angularVelocity+=e.m_invI*this.m_impulse*this.m_J.angularA,
f.m_linearVelocity.x+=f.m_invMass*this.m_impulse*this.m_J.linearB.x,f.m_linearVelocity.y+=f.m_invMass*this.m_impulse*this.m_J.linearB.y,f.m_angularVelocity+=f.m_invI*this.m_impulse*this.m_J.angularB):this.m_impulse=0
};
q.prototype.SolveVelocityConstraints=function(){
var b=this.m_bodyA,c=this.m_bodyB,d=-this.m_mass*this.m_J.Compute(b.m_linearVelocity,b.m_angularVelocity,c.m_linearVelocity,c.m_angularVelocity);
this.m_impulse+=d;
b.m_linearVelocity.x+=b.m_invMass*d*this.m_J.linearA.x;
b.m_linearVelocity.y+=
b.m_invMass*d*this.m_J.linearA.y;
b.m_angularVelocity+=b.m_invI*d*this.m_J.angularA;
c.m_linearVelocity.x+=c.m_invMass*d*this.m_J.linearB.x;
c.m_linearVelocity.y+=c.m_invMass*d*this.m_J.linearB.y;
c.m_angularVelocity+=c.m_invI*d*this.m_J.angularB
};
q.prototype.SolvePositionConstraints=function(){
var c=this.m_bodyA,d=this.m_bodyB,e=0,f=0,e=this.m_revolute1?this.m_revolute1.GetJointAngle():this.m_prismatic1.GetJointTranslation(),f=this.m_revolute2?this.m_revolute2.GetJointAngle():this.m_prismatic2.GetJointTranslation(),
e=-this.m_mass*(this.m_constant-(e+this.m_ratio*f));
c.m_sweep.c.x+=c.m_invMass*e*this.m_J.linearA.x;
c.m_sweep.c.y+=c.m_invMass*e*this.m_J.linearA.y;
c.m_sweep.a+=c.m_invI*e*this.m_J.angularA;
d.m_sweep.c.x+=d.m_invMass*e*this.m_J.linearB.x;
d.m_sweep.c.y+=d.m_invMass*e*this.m_J.linearB.y;
d.m_sweep.a+=d.m_invI*e*this.m_J.angularB;
c.SynchronizeTransform();
d.SynchronizeTransform();
return 0<b.b2_linearSlop
};
Box2D.inherit(z,Box2D.Dynamics.Joints.b2JointDef);
z.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;

z.b2GearJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,arguments)
};
z.prototype.b2GearJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=A.e_gearJoint;
this.joint2=this.joint1=null;
this.ratio=1
};
B.b2Jacobian=function(){
this.linearA=new f;
this.linearB=new f
};
B.prototype.SetZero=function(){
this.linearA.SetZero();
this.angularA=0;
this.linearB.SetZero();
this.angularB=0
};
B.prototype.Set=function(b,c,d,e){
void 0===c&&(c=0);
void 0===e&&(e=0);
this.linearA.SetV(b);
this.angularA=
c;
this.linearB.SetV(d);
this.angularB=e
};
B.prototype.Compute=function(b,c,d,e){
void 0===c&&(c=0);
void 0===e&&(e=0);
return this.linearA.x*b.x+this.linearA.y*b.y+this.angularA*c+(this.linearB.x*d.x+this.linearB.y*d.y)+this.angularB*e
};
A.b2Joint=function(){
this.m_edgeA=new D;
this.m_edgeB=new D;
this.m_localCenterA=new f;
this.m_localCenterB=new f
};
A.prototype.GetType=function(){
return this.m_type
};
A.prototype.GetAnchorA=function(){
return null
};
A.prototype.GetAnchorB=function(){
return null
};
A.prototype.GetReactionForce=
function(){
return null
};
A.prototype.GetReactionTorque=function(){
return 0
};
A.prototype.GetBodyA=function(){
return this.m_bodyA
};
A.prototype.GetBodyB=function(){
return this.m_bodyB
};
A.prototype.GetNext=function(){
return this.m_next
};
A.prototype.GetUserData=function(){
return this.m_userData
};
A.prototype.SetUserData=function(b){
this.m_userData=b
};
A.prototype.IsActive=function(){
return this.m_bodyA.IsActive()&&this.m_bodyB.IsActive()
};
A.Create=function(b){
var c=null;
switch(b.type){
case A.e_distanceJoint:c=
new m(b instanceof l?b:null);
break;
case A.e_mouseJoint:c=new H(b instanceof O?b:null);
break;
case A.e_prismaticJoint:c=new P(b instanceof R?b:null);
break;
case A.e_revoluteJoint:c=new M(b instanceof Q?b:null);
break;
case A.e_pulleyJoint:c=new C(b instanceof ba?b:null);
break;
case A.e_gearJoint:c=new q(b instanceof z?b:null);
break;
case A.e_lineJoint:c=new x(b instanceof J?b:null);
break;
case A.e_weldJoint:c=new Z(b instanceof T?b:null);
break;
case A.e_frictionJoint:c=new j(b instanceof s?b:null)
}return c
};

A.Destroy=function(){

};
A.prototype.b2Joint=function(c){
b.b2Assert(c.bodyA!=c.bodyB);
this.m_type=c.type;
this.m_next=this.m_prev=null;
this.m_bodyA=c.bodyA;
this.m_bodyB=c.bodyB;
this.m_collideConnected=c.collideConnected;
this.m_islandFlag=!1;
this.m_userData=c.userData
};
A.prototype.InitVelocityConstraints=function(){

};
A.prototype.SolveVelocityConstraints=function(){

};
A.prototype.FinalizeVelocityConstraints=function(){

};
A.prototype.SolvePositionConstraints=function(){
return!1
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.Joints.b2Joint.e_unknownJoint=
0;
Box2D.Dynamics.Joints.b2Joint.e_revoluteJoint=1;
Box2D.Dynamics.Joints.b2Joint.e_prismaticJoint=2;
Box2D.Dynamics.Joints.b2Joint.e_distanceJoint=3;
Box2D.Dynamics.Joints.b2Joint.e_pulleyJoint=4;
Box2D.Dynamics.Joints.b2Joint.e_mouseJoint=5;
Box2D.Dynamics.Joints.b2Joint.e_gearJoint=6;
Box2D.Dynamics.Joints.b2Joint.e_lineJoint=7;
Box2D.Dynamics.Joints.b2Joint.e_weldJoint=8;
Box2D.Dynamics.Joints.b2Joint.e_frictionJoint=9;
Box2D.Dynamics.Joints.b2Joint.e_inactiveLimit=0;
Box2D.Dynamics.Joints.b2Joint.e_atLowerLimit=
1;
Box2D.Dynamics.Joints.b2Joint.e_atUpperLimit=2;
Box2D.Dynamics.Joints.b2Joint.e_equalLimits=3
});
E.b2JointDef=function(){

};
E.prototype.b2JointDef=function(){
this.type=A.e_unknownJoint;
this.bodyB=this.bodyA=this.userData=null;
this.collideConnected=!1
};
D.b2JointEdge=function(){

};
Box2D.inherit(x,Box2D.Dynamics.Joints.b2Joint);
x.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
x.b2LineJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.m_localAnchor1=new f;
this.m_localAnchor2=
new f;
this.m_localXAxis1=new f;
this.m_localYAxis1=new f;
this.m_axis=new f;
this.m_perp=new f;
this.m_K=new c;
this.m_impulse=new f
};
x.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchor1)
};
x.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor2)
};
x.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);
return new f(b*(this.m_impulse.x*this.m_perp.x+(this.m_motorImpulse+this.m_impulse.y)*this.m_axis.x),b*(this.m_impulse.x*this.m_perp.y+
(this.m_motorImpulse+this.m_impulse.y)*this.m_axis.y))
};
x.prototype.GetReactionTorque=function(b){
void 0===b&&(b=0);
return b*this.m_impulse.y
};
x.prototype.GetJointTranslation=function(){
var b=this.m_bodyA,c=this.m_bodyB,d=b.GetWorldPoint(this.m_localAnchor1),e=c.GetWorldPoint(this.m_localAnchor2),c=e.x-d.x,d=e.y-d.y,b=b.GetWorldVector(this.m_localXAxis1);
return b.x*c+b.y*d
};
x.prototype.GetJointSpeed=function(){
var b=this.m_bodyA,c=this.m_bodyB,d;
d=b.m_xf.R;
var e=this.m_localAnchor1.x-b.m_sweep.localCenter.x,
f=this.m_localAnchor1.y-b.m_sweep.localCenter.y,g=d.col1.x*e+d.col2.x*f,f=d.col1.y*e+d.col2.y*f,e=g;
d=c.m_xf.R;
var j=this.m_localAnchor2.x-c.m_sweep.localCenter.x,l=this.m_localAnchor2.y-c.m_sweep.localCenter.y,g=d.col1.x*j+d.col2.x*l,l=d.col1.y*j+d.col2.y*l,j=g;
d=c.m_sweep.c.x+j-(b.m_sweep.c.x+e);
var g=c.m_sweep.c.y+l-(b.m_sweep.c.y+f),m=b.GetWorldVector(this.m_localXAxis1),q=b.m_linearVelocity,u=c.m_linearVelocity,b=b.m_angularVelocity,c=c.m_angularVelocity;
return d*-b*m.y+g*b*m.x+(m.x*(u.x+-c*
l-q.x- -b*f)+m.y*(u.y+c*j-q.y-b*e))
};
x.prototype.IsLimitEnabled=function(){
return this.m_enableLimit
};
x.prototype.EnableLimit=function(b){
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_enableLimit=b
};
x.prototype.GetLowerLimit=function(){
return this.m_lowerTranslation
};
x.prototype.GetUpperLimit=function(){
return this.m_upperTranslation
};
x.prototype.SetLimits=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_lowerTranslation=b;
this.m_upperTranslation=
c
};
x.prototype.IsMotorEnabled=function(){
return this.m_enableMotor
};
x.prototype.EnableMotor=function(b){
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_enableMotor=b
};
x.prototype.SetMotorSpeed=function(b){
void 0===b&&(b=0);
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_motorSpeed=b
};
x.prototype.GetMotorSpeed=function(){
return this.m_motorSpeed
};
x.prototype.SetMaxMotorForce=function(b){
void 0===b&&(b=0);
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_maxMotorForce=
b
};
x.prototype.GetMaxMotorForce=function(){
return this.m_maxMotorForce
};
x.prototype.GetMotorForce=function(){
return this.m_motorImpulse
};
x.prototype.b2LineJoint=function(b){
this.__super.b2Joint.call(this,b);
this.m_localAnchor1.SetV(b.localAnchorA);
this.m_localAnchor2.SetV(b.localAnchorB);
this.m_localXAxis1.SetV(b.localAxisA);
this.m_localYAxis1.x=-this.m_localXAxis1.y;
this.m_localYAxis1.y=this.m_localXAxis1.x;
this.m_impulse.SetZero();
this.m_motorImpulse=this.m_motorMass=0;
this.m_lowerTranslation=b.lowerTranslation;

this.m_upperTranslation=b.upperTranslation;
this.m_maxMotorForce=b.maxMotorForce;
this.m_motorSpeed=b.motorSpeed;
this.m_enableLimit=b.enableLimit;
this.m_enableMotor=b.enableMotor;
this.m_limitState=A.e_inactiveLimit;
this.m_axis.SetZero();
this.m_perp.SetZero()
};
x.prototype.InitVelocityConstraints=function(c){
var d=this.m_bodyA,f=this.m_bodyB,g,j=0;
this.m_localCenterA.SetV(d.GetLocalCenter());
this.m_localCenterB.SetV(f.GetLocalCenter());
var l=d.GetTransform();
f.GetTransform();
g=d.m_xf.R;
var m=this.m_localAnchor1.x-
this.m_localCenterA.x,n=this.m_localAnchor1.y-this.m_localCenterA.y,j=g.col1.x*m+g.col2.x*n,n=g.col1.y*m+g.col2.y*n,m=j;
g=f.m_xf.R;
var t=this.m_localAnchor2.x-this.m_localCenterB.x,q=this.m_localAnchor2.y-this.m_localCenterB.y,j=g.col1.x*t+g.col2.x*q,q=g.col1.y*t+g.col2.y*q,t=j;
g=f.m_sweep.c.x+t-d.m_sweep.c.x-m;
j=f.m_sweep.c.y+q-d.m_sweep.c.y-n;
this.m_invMassA=d.m_invMass;
this.m_invMassB=f.m_invMass;
this.m_invIA=d.m_invI;
this.m_invIB=f.m_invI;
this.m_axis.SetV(e.MulMV(l.R,this.m_localXAxis1));
this.m_a1=
(g+m)*this.m_axis.y-(j+n)*this.m_axis.x;
this.m_a2=t*this.m_axis.y-q*this.m_axis.x;
this.m_motorMass=this.m_invMassA+this.m_invMassB+this.m_invIA*this.m_a1*this.m_a1+this.m_invIB*this.m_a2*this.m_a2;
this.m_motorMass=this.m_motorMass>Number.MIN_VALUE?1/this.m_motorMass:0;
this.m_perp.SetV(e.MulMV(l.R,this.m_localYAxis1));
this.m_s1=(g+m)*this.m_perp.y-(j+n)*this.m_perp.x;
this.m_s2=t*this.m_perp.y-q*this.m_perp.x;
l=this.m_invMassA;
m=this.m_invMassB;
n=this.m_invIA;
t=this.m_invIB;
this.m_K.col1.x=l+m+n*this.m_s1*
this.m_s1+t*this.m_s2*this.m_s2;
this.m_K.col1.y=n*this.m_s1*this.m_a1+t*this.m_s2*this.m_a2;
this.m_K.col2.x=this.m_K.col1.y;
this.m_K.col2.y=l+m+n*this.m_a1*this.m_a1+t*this.m_a2*this.m_a2;
this.m_enableLimit?(g=this.m_axis.x*g+this.m_axis.y*j,e.Abs(this.m_upperTranslation-this.m_lowerTranslation)<2*b.b2_linearSlop?this.m_limitState=A.e_equalLimits:g<=this.m_lowerTranslation?this.m_limitState!=A.e_atLowerLimit&&(this.m_limitState=A.e_atLowerLimit,this.m_impulse.y=0):g>=this.m_upperTranslation?this.m_limitState!=
A.e_atUpperLimit&&(this.m_limitState=A.e_atUpperLimit,this.m_impulse.y=0):(this.m_limitState=A.e_inactiveLimit,this.m_impulse.y=0)):this.m_limitState=A.e_inactiveLimit;
!1==this.m_enableMotor&&(this.m_motorImpulse=0);
c.warmStarting?(this.m_impulse.x*=c.dtRatio,this.m_impulse.y*=c.dtRatio,this.m_motorImpulse*=c.dtRatio,c=this.m_impulse.x*this.m_perp.x+(this.m_motorImpulse+this.m_impulse.y)*this.m_axis.x,g=this.m_impulse.x*this.m_perp.y+(this.m_motorImpulse+this.m_impulse.y)*this.m_axis.y,j=this.m_impulse.x*
this.m_s1+(this.m_motorImpulse+this.m_impulse.y)*this.m_a1,l=this.m_impulse.x*this.m_s2+(this.m_motorImpulse+this.m_impulse.y)*this.m_a2,d.m_linearVelocity.x-=this.m_invMassA*c,d.m_linearVelocity.y-=this.m_invMassA*g,d.m_angularVelocity-=this.m_invIA*j,f.m_linearVelocity.x+=this.m_invMassB*c,f.m_linearVelocity.y+=this.m_invMassB*g,f.m_angularVelocity+=this.m_invIB*l):(this.m_impulse.SetZero(),this.m_motorImpulse=0)
};
x.prototype.SolveVelocityConstraints=function(b){
var c=this.m_bodyA,d=this.m_bodyB,
g=c.m_linearVelocity,j=c.m_angularVelocity,l=d.m_linearVelocity,m=d.m_angularVelocity,n=0,t=0,q=0,u=0;
this.m_enableMotor&&this.m_limitState!=A.e_equalLimits&&(u=this.m_motorMass*(this.m_motorSpeed-(this.m_axis.x*(l.x-g.x)+this.m_axis.y*(l.y-g.y)+this.m_a2*m-this.m_a1*j)),n=this.m_motorImpulse,t=b.dt*this.m_maxMotorForce,this.m_motorImpulse=e.Clamp(this.m_motorImpulse+u,-t,t),u=this.m_motorImpulse-n,n=u*this.m_axis.x,t=u*this.m_axis.y,q=u*this.m_a1,u*=this.m_a2,g.x-=this.m_invMassA*n,g.y-=this.m_invMassA*
t,j-=this.m_invIA*q,l.x+=this.m_invMassB*n,l.y+=this.m_invMassB*t,m+=this.m_invIB*u);
t=this.m_perp.x*(l.x-g.x)+this.m_perp.y*(l.y-g.y)+this.m_s2*m-this.m_s1*j;
this.m_enableLimit&&this.m_limitState!=A.e_inactiveLimit?(q=this.m_axis.x*(l.x-g.x)+this.m_axis.y*(l.y-g.y)+this.m_a2*m-this.m_a1*j,n=this.m_impulse.Copy(),b=this.m_K.Solve(new f,-t,-q),this.m_impulse.Add(b),this.m_limitState==A.e_atLowerLimit?this.m_impulse.y=e.Max(this.m_impulse.y,0):this.m_limitState==A.e_atUpperLimit&&(this.m_impulse.y=
e.Min(this.m_impulse.y,0)),t=-t-(this.m_impulse.y-n.y)*this.m_K.col2.x,q=0!=this.m_K.col1.x?t/this.m_K.col1.x+n.x:n.x,this.m_impulse.x=q,b.x=this.m_impulse.x-n.x,b.y=this.m_impulse.y-n.y,n=b.x*this.m_perp.x+b.y*this.m_axis.x,t=b.x*this.m_perp.y+b.y*this.m_axis.y,q=b.x*this.m_s1+b.y*this.m_a1,u=b.x*this.m_s2+b.y*this.m_a2):(b=0!=this.m_K.col1.x?-t/this.m_K.col1.x:0,this.m_impulse.x+=b,n=b*this.m_perp.x,t=b*this.m_perp.y,q=b*this.m_s1,u=b*this.m_s2);
g.x-=this.m_invMassA*n;
g.y-=this.m_invMassA*t;
j-=
this.m_invIA*q;
l.x+=this.m_invMassB*n;
l.y+=this.m_invMassB*t;
m+=this.m_invIB*u;
c.m_linearVelocity.SetV(g);
c.m_angularVelocity=j;
d.m_linearVelocity.SetV(l);
d.m_angularVelocity=m
};
x.prototype.SolvePositionConstraints=function(){
var d=this.m_bodyA,g=this.m_bodyB,j=d.m_sweep.c,l=d.m_sweep.a,m=g.m_sweep.c,q=g.m_sweep.a,s,n=0,t=0,x=0,u=0,z=0,A=0,t=!1,B=0,C=c.FromAngle(l),x=c.FromAngle(q);
s=C;
var A=this.m_localAnchor1.x-this.m_localCenterA.x,E=this.m_localAnchor1.y-this.m_localCenterA.y,n=s.col1.x*A+s.col2.x*
E,E=s.col1.y*A+s.col2.y*E,A=n;
s=x;
x=this.m_localAnchor2.x-this.m_localCenterB.x;
u=this.m_localAnchor2.y-this.m_localCenterB.y;
n=s.col1.x*x+s.col2.x*u;
u=s.col1.y*x+s.col2.y*u;
x=n;
s=m.x+x-j.x-A;
n=m.y+u-j.y-E;
if(this.m_enableLimit){
this.m_axis=e.MulMV(C,this.m_localXAxis1);
this.m_a1=(s+A)*this.m_axis.y-(n+E)*this.m_axis.x;
this.m_a2=x*this.m_axis.y-u*this.m_axis.x;
var D=this.m_axis.x*s+this.m_axis.y*n;
e.Abs(this.m_upperTranslation-this.m_lowerTranslation)<2*b.b2_linearSlop?(B=e.Clamp(D,-b.b2_maxLinearCorrection,
b.b2_maxLinearCorrection),z=e.Abs(D),t=!0):D<=this.m_lowerTranslation?(B=e.Clamp(D-this.m_lowerTranslation+b.b2_linearSlop,-b.b2_maxLinearCorrection,0),z=this.m_lowerTranslation-D,t=!0):D>=this.m_upperTranslation&&(B=e.Clamp(D-this.m_upperTranslation+b.b2_linearSlop,0,b.b2_maxLinearCorrection),z=D-this.m_upperTranslation,t=!0)
}this.m_perp=e.MulMV(C,this.m_localYAxis1);
this.m_s1=(s+A)*this.m_perp.y-(n+E)*this.m_perp.x;
this.m_s2=x*this.m_perp.y-u*this.m_perp.x;
C=new f;
E=this.m_perp.x*s+this.m_perp.y*
n;
z=e.Max(z,e.Abs(E));
A=0;
t?(t=this.m_invMassA,x=this.m_invMassB,u=this.m_invIA,s=this.m_invIB,this.m_K.col1.x=t+x+u*this.m_s1*this.m_s1+s*this.m_s2*this.m_s2,this.m_K.col1.y=u*this.m_s1*this.m_a1+s*this.m_s2*this.m_a2,this.m_K.col2.x=this.m_K.col1.y,this.m_K.col2.y=t+x+u*this.m_a1*this.m_a1+s*this.m_a2*this.m_a2,this.m_K.Solve(C,-E,-B)):(t=this.m_invMassA,x=this.m_invMassB,u=this.m_invIA,s=this.m_invIB,B=t+x+u*this.m_s1*this.m_s1+s*this.m_s2*this.m_s2,C.x=0!=B?-E/B:0,C.y=0);
B=C.x*this.m_perp.x+C.y*
this.m_axis.x;
t=C.x*this.m_perp.y+C.y*this.m_axis.y;
E=C.x*this.m_s1+C.y*this.m_a1;
C=C.x*this.m_s2+C.y*this.m_a2;
j.x-=this.m_invMassA*B;
j.y-=this.m_invMassA*t;
l-=this.m_invIA*E;
m.x+=this.m_invMassB*B;
m.y+=this.m_invMassB*t;
q+=this.m_invIB*C;
d.m_sweep.a=l;
g.m_sweep.a=q;
d.SynchronizeTransform();
g.SynchronizeTransform();
return z<=b.b2_linearSlop&&A<=b.b2_angularSlop
};
Box2D.inherit(J,Box2D.Dynamics.Joints.b2JointDef);
J.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
J.b2LineJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,
arguments);
this.localAnchorA=new f;
this.localAnchorB=new f;
this.localAxisA=new f
};
J.prototype.b2LineJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=A.e_lineJoint;
this.localAxisA.Set(1,0);
this.enableLimit=!1;
this.upperTranslation=this.lowerTranslation=0;
this.enableMotor=!1;
this.motorSpeed=this.maxMotorForce=0
};
J.prototype.Initialize=function(b,c,d,e){
this.bodyA=b;
this.bodyB=c;
this.localAnchorA=this.bodyA.GetLocalPoint(d);
this.localAnchorB=this.bodyB.GetLocalPoint(d);
this.localAxisA=
this.bodyA.GetLocalVector(e)
};
Box2D.inherit(H,Box2D.Dynamics.Joints.b2Joint);
H.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
H.b2MouseJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.K=new c;
this.K1=new c;
this.K2=new c;
this.m_localAnchor=new f;
this.m_target=new f;
this.m_impulse=new f;
this.m_mass=new c;
this.m_C=new f
};
H.prototype.GetAnchorA=function(){
return this.m_target
};
H.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor)
};

H.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);
return new f(b*this.m_impulse.x,b*this.m_impulse.y)
};
H.prototype.GetReactionTorque=function(){
return 0
};
H.prototype.GetTarget=function(){
return this.m_target
};
H.prototype.SetTarget=function(b){
!1==this.m_bodyB.IsAwake()&&this.m_bodyB.SetAwake(!0);
this.m_target=b
};
H.prototype.GetMaxForce=function(){
return this.m_maxForce
};
H.prototype.SetMaxForce=function(b){
void 0===b&&(b=0);
this.m_maxForce=b
};
H.prototype.GetFrequency=function(){
return this.m_frequencyHz
};

H.prototype.SetFrequency=function(b){
void 0===b&&(b=0);
this.m_frequencyHz=b
};
H.prototype.GetDampingRatio=function(){
return this.m_dampingRatio
};
H.prototype.SetDampingRatio=function(b){
void 0===b&&(b=0);
this.m_dampingRatio=b
};
H.prototype.b2MouseJoint=function(b){
this.__super.b2Joint.call(this,b);
this.m_target.SetV(b.target);
var c=this.m_target.x-this.m_bodyB.m_xf.position.x,d=this.m_target.y-this.m_bodyB.m_xf.position.y,e=this.m_bodyB.m_xf.R;
this.m_localAnchor.x=c*e.col1.x+d*e.col1.y;
this.m_localAnchor.y=
c*e.col2.x+d*e.col2.y;
this.m_maxForce=b.maxForce;
this.m_impulse.SetZero();
this.m_frequencyHz=b.frequencyHz;
this.m_dampingRatio=b.dampingRatio;
this.m_gamma=this.m_beta=0
};
H.prototype.InitVelocityConstraints=function(b){
var c=this.m_bodyB,d=c.GetMass(),e=2*Math.PI*this.m_frequencyHz,f=d*e*e;
this.m_gamma=b.dt*(2*d*this.m_dampingRatio*e+b.dt*f);
this.m_gamma=0!=this.m_gamma?1/this.m_gamma:0;
this.m_beta=b.dt*f*this.m_gamma;
var f=c.m_xf.R,d=this.m_localAnchor.x-c.m_sweep.localCenter.x,e=this.m_localAnchor.y-
c.m_sweep.localCenter.y,g=f.col1.x*d+f.col2.x*e,e=f.col1.y*d+f.col2.y*e,d=g,f=c.m_invMass,g=c.m_invI;
this.K1.col1.x=f;
this.K1.col2.x=0;
this.K1.col1.y=0;
this.K1.col2.y=f;
this.K2.col1.x=g*e*e;
this.K2.col2.x=-g*d*e;
this.K2.col1.y=-g*d*e;
this.K2.col2.y=g*d*d;
this.K.SetM(this.K1);
this.K.AddM(this.K2);
this.K.col1.x+=this.m_gamma;
this.K.col2.y+=this.m_gamma;
this.K.GetInverse(this.m_mass);
this.m_C.x=c.m_sweep.c.x+d-this.m_target.x;
this.m_C.y=c.m_sweep.c.y+e-this.m_target.y;
c.m_angularVelocity*=0.98;
this.m_impulse.x*=
b.dtRatio;
this.m_impulse.y*=b.dtRatio;
c.m_linearVelocity.x+=f*this.m_impulse.x;
c.m_linearVelocity.y+=f*this.m_impulse.y;
c.m_angularVelocity+=g*(d*this.m_impulse.y-e*this.m_impulse.x)
};
H.prototype.SolveVelocityConstraints=function(b){
var c=this.m_bodyB,d,e=0,f=0;
d=c.m_xf.R;
var g=this.m_localAnchor.x-c.m_sweep.localCenter.x,j=this.m_localAnchor.y-c.m_sweep.localCenter.y,e=d.col1.x*g+d.col2.x*j,j=d.col1.y*g+d.col2.y*j,g=e,e=c.m_linearVelocity.x+-c.m_angularVelocity*j,l=c.m_linearVelocity.y+c.m_angularVelocity*
g;
d=this.m_mass;
e=e+this.m_beta*this.m_C.x+this.m_gamma*this.m_impulse.x;
f=l+this.m_beta*this.m_C.y+this.m_gamma*this.m_impulse.y;
l=-(d.col1.x*e+d.col2.x*f);
f=-(d.col1.y*e+d.col2.y*f);
d=this.m_impulse.x;
e=this.m_impulse.y;
this.m_impulse.x+=l;
this.m_impulse.y+=f;
b=b.dt*this.m_maxForce;
this.m_impulse.LengthSquared()>b*b&&this.m_impulse.Multiply(b/this.m_impulse.Length());
l=this.m_impulse.x-d;
f=this.m_impulse.y-e;
c.m_linearVelocity.x+=c.m_invMass*l;
c.m_linearVelocity.y+=c.m_invMass*f;
c.m_angularVelocity+=
c.m_invI*(g*f-j*l)
};
H.prototype.SolvePositionConstraints=function(){
return!0
};
Box2D.inherit(O,Box2D.Dynamics.Joints.b2JointDef);
O.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
O.b2MouseJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,arguments);
this.target=new f
};
O.prototype.b2MouseJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=A.e_mouseJoint;
this.maxForce=0;
this.frequencyHz=5;
this.dampingRatio=0.7
};
Box2D.inherit(P,Box2D.Dynamics.Joints.b2Joint);

P.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
P.b2PrismaticJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.m_localAnchor1=new f;
this.m_localAnchor2=new f;
this.m_localXAxis1=new f;
this.m_localYAxis1=new f;
this.m_axis=new f;
this.m_perp=new f;
this.m_K=new d;
this.m_impulse=new g
};
P.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchor1)
};
P.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor2)
};

P.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);
return new f(b*(this.m_impulse.x*this.m_perp.x+(this.m_motorImpulse+this.m_impulse.z)*this.m_axis.x),b*(this.m_impulse.x*this.m_perp.y+(this.m_motorImpulse+this.m_impulse.z)*this.m_axis.y))
};
P.prototype.GetReactionTorque=function(b){
void 0===b&&(b=0);
return b*this.m_impulse.y
};
P.prototype.GetJointTranslation=function(){
var b=this.m_bodyA,c=this.m_bodyB,d=b.GetWorldPoint(this.m_localAnchor1),e=c.GetWorldPoint(this.m_localAnchor2),c=e.x-d.x,
d=e.y-d.y,b=b.GetWorldVector(this.m_localXAxis1);
return b.x*c+b.y*d
};
P.prototype.GetJointSpeed=function(){
var b=this.m_bodyA,c=this.m_bodyB,d;
d=b.m_xf.R;
var e=this.m_localAnchor1.x-b.m_sweep.localCenter.x,f=this.m_localAnchor1.y-b.m_sweep.localCenter.y,g=d.col1.x*e+d.col2.x*f,f=d.col1.y*e+d.col2.y*f,e=g;
d=c.m_xf.R;
var j=this.m_localAnchor2.x-c.m_sweep.localCenter.x,l=this.m_localAnchor2.y-c.m_sweep.localCenter.y,g=d.col1.x*j+d.col2.x*l,l=d.col1.y*j+d.col2.y*l,j=g;
d=c.m_sweep.c.x+j-(b.m_sweep.c.x+
e);
var g=c.m_sweep.c.y+l-(b.m_sweep.c.y+f),m=b.GetWorldVector(this.m_localXAxis1),q=b.m_linearVelocity,u=c.m_linearVelocity,b=b.m_angularVelocity,c=c.m_angularVelocity;
return d*-b*m.y+g*b*m.x+(m.x*(u.x+-c*l-q.x- -b*f)+m.y*(u.y+c*j-q.y-b*e))
};
P.prototype.IsLimitEnabled=function(){
return this.m_enableLimit
};
P.prototype.EnableLimit=function(b){
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_enableLimit=b
};
P.prototype.GetLowerLimit=function(){
return this.m_lowerTranslation
};
P.prototype.GetUpperLimit=
function(){
return this.m_upperTranslation
};
P.prototype.SetLimits=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_lowerTranslation=b;
this.m_upperTranslation=c
};
P.prototype.IsMotorEnabled=function(){
return this.m_enableMotor
};
P.prototype.EnableMotor=function(b){
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_enableMotor=b
};
P.prototype.SetMotorSpeed=function(b){
void 0===b&&(b=0);
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);

this.m_motorSpeed=b
};
P.prototype.GetMotorSpeed=function(){
return this.m_motorSpeed
};
P.prototype.SetMaxMotorForce=function(b){
void 0===b&&(b=0);
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_maxMotorForce=b
};
P.prototype.GetMotorForce=function(){
return this.m_motorImpulse
};
P.prototype.b2PrismaticJoint=function(b){
this.__super.b2Joint.call(this,b);
this.m_localAnchor1.SetV(b.localAnchorA);
this.m_localAnchor2.SetV(b.localAnchorB);
this.m_localXAxis1.SetV(b.localAxisA);
this.m_localYAxis1.x=-this.m_localXAxis1.y;

this.m_localYAxis1.y=this.m_localXAxis1.x;
this.m_refAngle=b.referenceAngle;
this.m_impulse.SetZero();
this.m_motorImpulse=this.m_motorMass=0;
this.m_lowerTranslation=b.lowerTranslation;
this.m_upperTranslation=b.upperTranslation;
this.m_maxMotorForce=b.maxMotorForce;
this.m_motorSpeed=b.motorSpeed;
this.m_enableLimit=b.enableLimit;
this.m_enableMotor=b.enableMotor;
this.m_limitState=A.e_inactiveLimit;
this.m_axis.SetZero();
this.m_perp.SetZero()
};
P.prototype.InitVelocityConstraints=function(c){
var d=this.m_bodyA,
f=this.m_bodyB,g,j=0;
this.m_localCenterA.SetV(d.GetLocalCenter());
this.m_localCenterB.SetV(f.GetLocalCenter());
var l=d.GetTransform();
f.GetTransform();
g=d.m_xf.R;
var m=this.m_localAnchor1.x-this.m_localCenterA.x,n=this.m_localAnchor1.y-this.m_localCenterA.y,j=g.col1.x*m+g.col2.x*n,n=g.col1.y*m+g.col2.y*n,m=j;
g=f.m_xf.R;
var t=this.m_localAnchor2.x-this.m_localCenterB.x,q=this.m_localAnchor2.y-this.m_localCenterB.y,j=g.col1.x*t+g.col2.x*q,q=g.col1.y*t+g.col2.y*q,t=j;
g=f.m_sweep.c.x+t-d.m_sweep.c.x-
m;
j=f.m_sweep.c.y+q-d.m_sweep.c.y-n;
this.m_invMassA=d.m_invMass;
this.m_invMassB=f.m_invMass;
this.m_invIA=d.m_invI;
this.m_invIB=f.m_invI;
this.m_axis.SetV(e.MulMV(l.R,this.m_localXAxis1));
this.m_a1=(g+m)*this.m_axis.y-(j+n)*this.m_axis.x;
this.m_a2=t*this.m_axis.y-q*this.m_axis.x;
this.m_motorMass=this.m_invMassA+this.m_invMassB+this.m_invIA*this.m_a1*this.m_a1+this.m_invIB*this.m_a2*this.m_a2;
this.m_motorMass>Number.MIN_VALUE&&(this.m_motorMass=1/this.m_motorMass);
this.m_perp.SetV(e.MulMV(l.R,this.m_localYAxis1));

this.m_s1=(g+m)*this.m_perp.y-(j+n)*this.m_perp.x;
this.m_s2=t*this.m_perp.y-q*this.m_perp.x;
l=this.m_invMassA;
m=this.m_invMassB;
n=this.m_invIA;
t=this.m_invIB;
this.m_K.col1.x=l+m+n*this.m_s1*this.m_s1+t*this.m_s2*this.m_s2;
this.m_K.col1.y=n*this.m_s1+t*this.m_s2;
this.m_K.col1.z=n*this.m_s1*this.m_a1+t*this.m_s2*this.m_a2;
this.m_K.col2.x=this.m_K.col1.y;
this.m_K.col2.y=n+t;
this.m_K.col2.z=n*this.m_a1+t*this.m_a2;
this.m_K.col3.x=this.m_K.col1.z;
this.m_K.col3.y=this.m_K.col2.z;
this.m_K.col3.z=l+m+n*this.m_a1*
this.m_a1+t*this.m_a2*this.m_a2;
this.m_enableLimit?(g=this.m_axis.x*g+this.m_axis.y*j,e.Abs(this.m_upperTranslation-this.m_lowerTranslation)<2*b.b2_linearSlop?this.m_limitState=A.e_equalLimits:g<=this.m_lowerTranslation?this.m_limitState!=A.e_atLowerLimit&&(this.m_limitState=A.e_atLowerLimit,this.m_impulse.z=0):g>=this.m_upperTranslation?this.m_limitState!=A.e_atUpperLimit&&(this.m_limitState=A.e_atUpperLimit,this.m_impulse.z=0):(this.m_limitState=A.e_inactiveLimit,this.m_impulse.z=0)):this.m_limitState=
A.e_inactiveLimit;
!1==this.m_enableMotor&&(this.m_motorImpulse=0);
c.warmStarting?(this.m_impulse.x*=c.dtRatio,this.m_impulse.y*=c.dtRatio,this.m_motorImpulse*=c.dtRatio,c=this.m_impulse.x*this.m_perp.x+(this.m_motorImpulse+this.m_impulse.z)*this.m_axis.x,g=this.m_impulse.x*this.m_perp.y+(this.m_motorImpulse+this.m_impulse.z)*this.m_axis.y,j=this.m_impulse.x*this.m_s1+this.m_impulse.y+(this.m_motorImpulse+this.m_impulse.z)*this.m_a1,l=this.m_impulse.x*this.m_s2+this.m_impulse.y+(this.m_motorImpulse+
this.m_impulse.z)*this.m_a2,d.m_linearVelocity.x-=this.m_invMassA*c,d.m_linearVelocity.y-=this.m_invMassA*g,d.m_angularVelocity-=this.m_invIA*j,f.m_linearVelocity.x+=this.m_invMassB*c,f.m_linearVelocity.y+=this.m_invMassB*g,f.m_angularVelocity+=this.m_invIB*l):(this.m_impulse.SetZero(),this.m_motorImpulse=0)
};
P.prototype.SolveVelocityConstraints=function(b){
var c=this.m_bodyA,d=this.m_bodyB,j=c.m_linearVelocity,l=c.m_angularVelocity,m=d.m_linearVelocity,q=d.m_angularVelocity,n=0,t=0,s=0,u=0;
this.m_enableMotor&&
this.m_limitState!=A.e_equalLimits&&(u=this.m_motorMass*(this.m_motorSpeed-(this.m_axis.x*(m.x-j.x)+this.m_axis.y*(m.y-j.y)+this.m_a2*q-this.m_a1*l)),n=this.m_motorImpulse,b=b.dt*this.m_maxMotorForce,this.m_motorImpulse=e.Clamp(this.m_motorImpulse+u,-b,b),u=this.m_motorImpulse-n,n=u*this.m_axis.x,t=u*this.m_axis.y,s=u*this.m_a1,u*=this.m_a2,j.x-=this.m_invMassA*n,j.y-=this.m_invMassA*t,l-=this.m_invIA*s,m.x+=this.m_invMassB*n,m.y+=this.m_invMassB*t,q+=this.m_invIB*u);
s=this.m_perp.x*(m.x-j.x)+this.m_perp.y*
(m.y-j.y)+this.m_s2*q-this.m_s1*l;
t=q-l;
this.m_enableLimit&&this.m_limitState!=A.e_inactiveLimit?(b=this.m_axis.x*(m.x-j.x)+this.m_axis.y*(m.y-j.y)+this.m_a2*q-this.m_a1*l,n=this.m_impulse.Copy(),b=this.m_K.Solve33(new g,-s,-t,-b),this.m_impulse.Add(b),this.m_limitState==A.e_atLowerLimit?this.m_impulse.z=e.Max(this.m_impulse.z,0):this.m_limitState==A.e_atUpperLimit&&(this.m_impulse.z=e.Min(this.m_impulse.z,0)),s=-s-(this.m_impulse.z-n.z)*this.m_K.col3.x,t=-t-(this.m_impulse.z-n.z)*this.m_K.col3.y,
t=this.m_K.Solve22(new f,s,t),t.x+=n.x,t.y+=n.y,this.m_impulse.x=t.x,this.m_impulse.y=t.y,b.x=this.m_impulse.x-n.x,b.y=this.m_impulse.y-n.y,b.z=this.m_impulse.z-n.z,n=b.x*this.m_perp.x+b.z*this.m_axis.x,t=b.x*this.m_perp.y+b.z*this.m_axis.y,s=b.x*this.m_s1+b.y+b.z*this.m_a1,u=b.x*this.m_s2+b.y+b.z*this.m_a2):(b=this.m_K.Solve22(new f,-s,-t),this.m_impulse.x+=b.x,this.m_impulse.y+=b.y,n=b.x*this.m_perp.x,t=b.x*this.m_perp.y,s=b.x*this.m_s1+b.y,u=b.x*this.m_s2+b.y);
j.x-=this.m_invMassA*n;
j.y-=this.m_invMassA*
t;
l-=this.m_invIA*s;
m.x+=this.m_invMassB*n;
m.y+=this.m_invMassB*t;
q+=this.m_invIB*u;
c.m_linearVelocity.SetV(j);
c.m_angularVelocity=l;
d.m_linearVelocity.SetV(m);
d.m_angularVelocity=q
};
P.prototype.SolvePositionConstraints=function(){
var d=this.m_bodyA,j=this.m_bodyB,l=d.m_sweep.c,m=d.m_sweep.a,q=j.m_sweep.c,s=j.m_sweep.a,x,n=0,t=0,z=0,u=0,A=0,t=!1,B=0,C=c.FromAngle(m),E=c.FromAngle(s);
x=C;
var A=this.m_localAnchor1.x-this.m_localCenterA.x,D=this.m_localAnchor1.y-this.m_localCenterA.y,n=x.col1.x*A+x.col2.x*
D,D=x.col1.y*A+x.col2.y*D,A=n;
x=E;
E=this.m_localAnchor2.x-this.m_localCenterB.x;
z=this.m_localAnchor2.y-this.m_localCenterB.y;
n=x.col1.x*E+x.col2.x*z;
z=x.col1.y*E+x.col2.y*z;
E=n;
x=q.x+E-l.x-A;
n=q.y+z-l.y-D;
if(this.m_enableLimit){
this.m_axis=e.MulMV(C,this.m_localXAxis1);
this.m_a1=(x+A)*this.m_axis.y-(n+D)*this.m_axis.x;
this.m_a2=E*this.m_axis.y-z*this.m_axis.x;
var H=this.m_axis.x*x+this.m_axis.y*n;
e.Abs(this.m_upperTranslation-this.m_lowerTranslation)<2*b.b2_linearSlop?(B=e.Clamp(H,-b.b2_maxLinearCorrection,
b.b2_maxLinearCorrection),u=e.Abs(H),t=!0):H<=this.m_lowerTranslation?(B=e.Clamp(H-this.m_lowerTranslation+b.b2_linearSlop,-b.b2_maxLinearCorrection,0),u=this.m_lowerTranslation-H,t=!0):H>=this.m_upperTranslation&&(B=e.Clamp(H-this.m_upperTranslation+b.b2_linearSlop,0,b.b2_maxLinearCorrection),u=H-this.m_upperTranslation,t=!0)
}this.m_perp=e.MulMV(C,this.m_localYAxis1);
this.m_s1=(x+A)*this.m_perp.y-(n+D)*this.m_perp.x;
this.m_s2=E*this.m_perp.y-z*this.m_perp.x;
C=new g;
D=this.m_perp.x*x+this.m_perp.y*
n;
E=s-m-this.m_refAngle;
u=e.Max(u,e.Abs(D));
A=e.Abs(E);
t?(t=this.m_invMassA,z=this.m_invMassB,x=this.m_invIA,n=this.m_invIB,this.m_K.col1.x=t+z+x*this.m_s1*this.m_s1+n*this.m_s2*this.m_s2,this.m_K.col1.y=x*this.m_s1+n*this.m_s2,this.m_K.col1.z=x*this.m_s1*this.m_a1+n*this.m_s2*this.m_a2,this.m_K.col2.x=this.m_K.col1.y,this.m_K.col2.y=x+n,this.m_K.col2.z=x*this.m_a1+n*this.m_a2,this.m_K.col3.x=this.m_K.col1.z,this.m_K.col3.y=this.m_K.col2.z,this.m_K.col3.z=t+z+x*this.m_a1*this.m_a1+n*this.m_a2*this.m_a2,
this.m_K.Solve33(C,-D,-E,-B)):(t=this.m_invMassA,z=this.m_invMassB,x=this.m_invIA,n=this.m_invIB,B=x*this.m_s1+n*this.m_s2,H=x+n,this.m_K.col1.Set(t+z+x*this.m_s1*this.m_s1+n*this.m_s2*this.m_s2,B,0),this.m_K.col2.Set(B,H,0),B=this.m_K.Solve22(new f,-D,-E),C.x=B.x,C.y=B.y,C.z=0);
B=C.x*this.m_perp.x+C.z*this.m_axis.x;
t=C.x*this.m_perp.y+C.z*this.m_axis.y;
D=C.x*this.m_s1+C.y+C.z*this.m_a1;
C=C.x*this.m_s2+C.y+C.z*this.m_a2;
l.x-=this.m_invMassA*B;
l.y-=this.m_invMassA*t;
m-=this.m_invIA*D;
q.x+=this.m_invMassB*
B;
q.y+=this.m_invMassB*t;
s+=this.m_invIB*C;
d.m_sweep.a=m;
j.m_sweep.a=s;
d.SynchronizeTransform();
j.SynchronizeTransform();
return u<=b.b2_linearSlop&&A<=b.b2_angularSlop
};
Box2D.inherit(R,Box2D.Dynamics.Joints.b2JointDef);
R.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
R.b2PrismaticJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,arguments);
this.localAnchorA=new f;
this.localAnchorB=new f;
this.localAxisA=new f
};
R.prototype.b2PrismaticJointDef=function(){
this.__super.b2JointDef.call(this);

this.type=A.e_prismaticJoint;
this.localAxisA.Set(1,0);
this.referenceAngle=0;
this.enableLimit=!1;
this.upperTranslation=this.lowerTranslation=0;
this.enableMotor=!1;
this.motorSpeed=this.maxMotorForce=0
};
R.prototype.Initialize=function(b,c,d,e){
this.bodyA=b;
this.bodyB=c;
this.localAnchorA=this.bodyA.GetLocalPoint(d);
this.localAnchorB=this.bodyB.GetLocalPoint(d);
this.localAxisA=this.bodyA.GetLocalVector(e);
this.referenceAngle=this.bodyB.GetAngle()-this.bodyA.GetAngle()
};
Box2D.inherit(C,Box2D.Dynamics.Joints.b2Joint);

C.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
C.b2PulleyJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.m_groundAnchor1=new f;
this.m_groundAnchor2=new f;
this.m_localAnchor1=new f;
this.m_localAnchor2=new f;
this.m_u1=new f;
this.m_u2=new f
};
C.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchor1)
};
C.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor2)
};
C.prototype.GetReactionForce=function(b){
void 0===
b&&(b=0);
return new f(b*this.m_impulse*this.m_u2.x,b*this.m_impulse*this.m_u2.y)
};
C.prototype.GetReactionTorque=function(){
return 0
};
C.prototype.GetGroundAnchorA=function(){
var b=this.m_ground.m_xf.position.Copy();
b.Add(this.m_groundAnchor1);
return b
};
C.prototype.GetGroundAnchorB=function(){
var b=this.m_ground.m_xf.position.Copy();
b.Add(this.m_groundAnchor2);
return b
};
C.prototype.GetLength1=function(){
var b=this.m_bodyA.GetWorldPoint(this.m_localAnchor1),c=b.x-(this.m_ground.m_xf.position.x+this.m_groundAnchor1.x),
b=b.y-(this.m_ground.m_xf.position.y+this.m_groundAnchor1.y);
return Math.sqrt(c*c+b*b)
};
C.prototype.GetLength2=function(){
var b=this.m_bodyB.GetWorldPoint(this.m_localAnchor2),c=b.x-(this.m_ground.m_xf.position.x+this.m_groundAnchor2.x),b=b.y-(this.m_ground.m_xf.position.y+this.m_groundAnchor2.y);
return Math.sqrt(c*c+b*b)
};
C.prototype.GetRatio=function(){
return this.m_ratio
};
C.prototype.b2PulleyJoint=function(b){
this.__super.b2Joint.call(this,b);
this.m_ground=this.m_bodyA.m_world.m_groundBody;
this.m_groundAnchor1.x=
b.groundAnchorA.x-this.m_ground.m_xf.position.x;
this.m_groundAnchor1.y=b.groundAnchorA.y-this.m_ground.m_xf.position.y;
this.m_groundAnchor2.x=b.groundAnchorB.x-this.m_ground.m_xf.position.x;
this.m_groundAnchor2.y=b.groundAnchorB.y-this.m_ground.m_xf.position.y;
this.m_localAnchor1.SetV(b.localAnchorA);
this.m_localAnchor2.SetV(b.localAnchorB);
this.m_ratio=b.ratio;
this.m_constant=b.lengthA+this.m_ratio*b.lengthB;
this.m_maxLength1=e.Min(b.maxLengthA,this.m_constant-this.m_ratio*C.b2_minPulleyLength);

this.m_maxLength2=e.Min(b.maxLengthB,(this.m_constant-C.b2_minPulleyLength)/this.m_ratio);
this.m_limitImpulse2=this.m_limitImpulse1=this.m_impulse=0
};
C.prototype.InitVelocityConstraints=function(c){
var d=this.m_bodyA,e=this.m_bodyB,f;
f=d.m_xf.R;
var g=this.m_localAnchor1.x-d.m_sweep.localCenter.x,j=this.m_localAnchor1.y-d.m_sweep.localCenter.y,l=f.col1.x*g+f.col2.x*j,j=f.col1.y*g+f.col2.y*j,g=l;
f=e.m_xf.R;
var m=this.m_localAnchor2.x-e.m_sweep.localCenter.x,t=this.m_localAnchor2.y-e.m_sweep.localCenter.y,
l=f.col1.x*m+f.col2.x*t,t=f.col1.y*m+f.col2.y*t,m=l;
f=e.m_sweep.c.x+m;
var l=e.m_sweep.c.y+t,q=this.m_ground.m_xf.position.x+this.m_groundAnchor2.x,u=this.m_ground.m_xf.position.y+this.m_groundAnchor2.y;
this.m_u1.Set(d.m_sweep.c.x+g-(this.m_ground.m_xf.position.x+this.m_groundAnchor1.x),d.m_sweep.c.y+j-(this.m_ground.m_xf.position.y+this.m_groundAnchor1.y));
this.m_u2.Set(f-q,l-u);
f=this.m_u1.Length();
l=this.m_u2.Length();
f>b.b2_linearSlop?this.m_u1.Multiply(1/f):this.m_u1.SetZero();
l>b.b2_linearSlop?
this.m_u2.Multiply(1/l):this.m_u2.SetZero();
0<this.m_constant-f-this.m_ratio*l?(this.m_state=A.e_inactiveLimit,this.m_impulse=0):this.m_state=A.e_atUpperLimit;
f<this.m_maxLength1?(this.m_limitState1=A.e_inactiveLimit,this.m_limitImpulse1=0):this.m_limitState1=A.e_atUpperLimit;
l<this.m_maxLength2?(this.m_limitState2=A.e_inactiveLimit,this.m_limitImpulse2=0):this.m_limitState2=A.e_atUpperLimit;
f=g*this.m_u1.y-j*this.m_u1.x;
l=m*this.m_u2.y-t*this.m_u2.x;
this.m_limitMass1=d.m_invMass+d.m_invI*f*f;
this.m_limitMass2=
e.m_invMass+e.m_invI*l*l;
this.m_pulleyMass=this.m_limitMass1+this.m_ratio*this.m_ratio*this.m_limitMass2;
this.m_limitMass1=1/this.m_limitMass1;
this.m_limitMass2=1/this.m_limitMass2;
this.m_pulleyMass=1/this.m_pulleyMass;
c.warmStarting?(this.m_impulse*=c.dtRatio,this.m_limitImpulse1*=c.dtRatio,this.m_limitImpulse2*=c.dtRatio,c=(-this.m_impulse-this.m_limitImpulse1)*this.m_u1.x,f=(-this.m_impulse-this.m_limitImpulse1)*this.m_u1.y,l=(-this.m_ratio*this.m_impulse-this.m_limitImpulse2)*this.m_u2.x,q=(-this.m_ratio*
this.m_impulse-this.m_limitImpulse2)*this.m_u2.y,d.m_linearVelocity.x+=d.m_invMass*c,d.m_linearVelocity.y+=d.m_invMass*f,d.m_angularVelocity+=d.m_invI*(g*f-j*c),e.m_linearVelocity.x+=e.m_invMass*l,e.m_linearVelocity.y+=e.m_invMass*q,e.m_angularVelocity+=e.m_invI*(m*q-t*l)):this.m_limitImpulse2=this.m_limitImpulse1=this.m_impulse=0
};
C.prototype.SolveVelocityConstraints=function(){
var b=this.m_bodyA,c=this.m_bodyB,d;
d=b.m_xf.R;
var f=this.m_localAnchor1.x-b.m_sweep.localCenter.x,g=this.m_localAnchor1.y-
b.m_sweep.localCenter.y,j=d.col1.x*f+d.col2.x*g,g=d.col1.y*f+d.col2.y*g,f=j;
d=c.m_xf.R;
var l=this.m_localAnchor2.x-c.m_sweep.localCenter.x,m=this.m_localAnchor2.y-c.m_sweep.localCenter.y,j=d.col1.x*l+d.col2.x*m,m=d.col1.y*l+d.col2.y*m,l=j,t=0,q=0;
this.m_state==A.e_atUpperLimit&&(d=b.m_linearVelocity.x+-b.m_angularVelocity*g,j=b.m_linearVelocity.y+b.m_angularVelocity*f,t=c.m_linearVelocity.x+-c.m_angularVelocity*m,q=c.m_linearVelocity.y+c.m_angularVelocity*l,d=-(this.m_u1.x*d+this.m_u1.y*j)-this.m_ratio*
(this.m_u2.x*t+this.m_u2.y*q),q=this.m_pulleyMass*-d,d=this.m_impulse,this.m_impulse=e.Max(0,this.m_impulse+q),q=this.m_impulse-d,d=-q*this.m_u1.x,j=-q*this.m_u1.y,t=-this.m_ratio*q*this.m_u2.x,q=-this.m_ratio*q*this.m_u2.y,b.m_linearVelocity.x+=b.m_invMass*d,b.m_linearVelocity.y+=b.m_invMass*j,b.m_angularVelocity+=b.m_invI*(f*j-g*d),c.m_linearVelocity.x+=c.m_invMass*t,c.m_linearVelocity.y+=c.m_invMass*q,c.m_angularVelocity+=c.m_invI*(l*q-m*t));
this.m_limitState1==A.e_atUpperLimit&&(d=b.m_linearVelocity.x+
-b.m_angularVelocity*g,j=b.m_linearVelocity.y+b.m_angularVelocity*f,d=-(this.m_u1.x*d+this.m_u1.y*j),q=-this.m_limitMass1*d,d=this.m_limitImpulse1,this.m_limitImpulse1=e.Max(0,this.m_limitImpulse1+q),q=this.m_limitImpulse1-d,d=-q*this.m_u1.x,j=-q*this.m_u1.y,b.m_linearVelocity.x+=b.m_invMass*d,b.m_linearVelocity.y+=b.m_invMass*j,b.m_angularVelocity+=b.m_invI*(f*j-g*d));
this.m_limitState2==A.e_atUpperLimit&&(t=c.m_linearVelocity.x+-c.m_angularVelocity*m,q=c.m_linearVelocity.y+c.m_angularVelocity*l,
d=-(this.m_u2.x*t+this.m_u2.y*q),q=-this.m_limitMass2*d,d=this.m_limitImpulse2,this.m_limitImpulse2=e.Max(0,this.m_limitImpulse2+q),q=this.m_limitImpulse2-d,t=-q*this.m_u2.x,q=-q*this.m_u2.y,c.m_linearVelocity.x+=c.m_invMass*t,c.m_linearVelocity.y+=c.m_invMass*q,c.m_angularVelocity+=c.m_invI*(l*q-m*t))
};
C.prototype.SolvePositionConstraints=function(){
var c=this.m_bodyA,d=this.m_bodyB,f,g=this.m_ground.m_xf.position.x+this.m_groundAnchor1.x,j=this.m_ground.m_xf.position.y+this.m_groundAnchor1.y,l=
this.m_ground.m_xf.position.x+this.m_groundAnchor2.x,m=this.m_ground.m_xf.position.y+this.m_groundAnchor2.y,n=0,q=0,s=0,u=0,x=0,z=0,B=0,C=0;
this.m_state==A.e_atUpperLimit&&(f=c.m_xf.R,n=this.m_localAnchor1.x-c.m_sweep.localCenter.x,q=this.m_localAnchor1.y-c.m_sweep.localCenter.y,x=f.col1.x*n+f.col2.x*q,q=f.col1.y*n+f.col2.y*q,n=x,f=d.m_xf.R,s=this.m_localAnchor2.x-d.m_sweep.localCenter.x,u=this.m_localAnchor2.y-d.m_sweep.localCenter.y,x=f.col1.x*s+f.col2.x*u,u=f.col1.y*s+f.col2.y*u,s=x,f=c.m_sweep.c.x+
n,x=c.m_sweep.c.y+q,z=d.m_sweep.c.x+s,B=d.m_sweep.c.y+u,this.m_u1.Set(f-g,x-j),this.m_u2.Set(z-l,B-m),f=this.m_u1.Length(),x=this.m_u2.Length(),f>b.b2_linearSlop?this.m_u1.Multiply(1/f):this.m_u1.SetZero(),x>b.b2_linearSlop?this.m_u2.Multiply(1/x):this.m_u2.SetZero(),f=this.m_constant-f-this.m_ratio*x,C=e.Max(C,-f),f=e.Clamp(f+b.b2_linearSlop,-b.b2_maxLinearCorrection,0),B=-this.m_pulleyMass*f,f=-B*this.m_u1.x,x=-B*this.m_u1.y,z=-this.m_ratio*B*this.m_u2.x,B=-this.m_ratio*B*this.m_u2.y,c.m_sweep.c.x+=
c.m_invMass*f,c.m_sweep.c.y+=c.m_invMass*x,c.m_sweep.a+=c.m_invI*(n*x-q*f),d.m_sweep.c.x+=d.m_invMass*z,d.m_sweep.c.y+=d.m_invMass*B,d.m_sweep.a+=d.m_invI*(s*B-u*z),c.SynchronizeTransform(),d.SynchronizeTransform());
this.m_limitState1==A.e_atUpperLimit&&(f=c.m_xf.R,n=this.m_localAnchor1.x-c.m_sweep.localCenter.x,q=this.m_localAnchor1.y-c.m_sweep.localCenter.y,x=f.col1.x*n+f.col2.x*q,q=f.col1.y*n+f.col2.y*q,n=x,f=c.m_sweep.c.x+n,x=c.m_sweep.c.y+q,this.m_u1.Set(f-g,x-j),f=this.m_u1.Length(),f>b.b2_linearSlop?
(this.m_u1.x*=1/f,this.m_u1.y*=1/f):this.m_u1.SetZero(),f=this.m_maxLength1-f,C=e.Max(C,-f),f=e.Clamp(f+b.b2_linearSlop,-b.b2_maxLinearCorrection,0),B=-this.m_limitMass1*f,f=-B*this.m_u1.x,x=-B*this.m_u1.y,c.m_sweep.c.x+=c.m_invMass*f,c.m_sweep.c.y+=c.m_invMass*x,c.m_sweep.a+=c.m_invI*(n*x-q*f),c.SynchronizeTransform());
this.m_limitState2==A.e_atUpperLimit&&(f=d.m_xf.R,s=this.m_localAnchor2.x-d.m_sweep.localCenter.x,u=this.m_localAnchor2.y-d.m_sweep.localCenter.y,x=f.col1.x*s+f.col2.x*u,u=f.col1.y*
s+f.col2.y*u,s=x,z=d.m_sweep.c.x+s,B=d.m_sweep.c.y+u,this.m_u2.Set(z-l,B-m),x=this.m_u2.Length(),x>b.b2_linearSlop?(this.m_u2.x*=1/x,this.m_u2.y*=1/x):this.m_u2.SetZero(),f=this.m_maxLength2-x,C=e.Max(C,-f),f=e.Clamp(f+b.b2_linearSlop,-b.b2_maxLinearCorrection,0),B=-this.m_limitMass2*f,z=-B*this.m_u2.x,B=-B*this.m_u2.y,d.m_sweep.c.x+=d.m_invMass*z,d.m_sweep.c.y+=d.m_invMass*B,d.m_sweep.a+=d.m_invI*(s*B-u*z),d.SynchronizeTransform());
return C<b.b2_linearSlop
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.Joints.b2PulleyJoint.b2_minPulleyLength=
2
});
Box2D.inherit(ba,Box2D.Dynamics.Joints.b2JointDef);
ba.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
ba.b2PulleyJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,arguments);
this.groundAnchorA=new f;
this.groundAnchorB=new f;
this.localAnchorA=new f;
this.localAnchorB=new f
};
ba.prototype.b2PulleyJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=A.e_pulleyJoint;
this.groundAnchorA.Set(-1,1);
this.groundAnchorB.Set(1,1);
this.localAnchorA.Set(-1,0);

this.localAnchorB.Set(1,0);
this.maxLengthB=this.lengthB=this.maxLengthA=this.lengthA=0;
this.ratio=1;
this.collideConnected=!0
};
ba.prototype.Initialize=function(b,c,d,e,f,g,j){
void 0===j&&(j=0);
this.bodyA=b;
this.bodyB=c;
this.groundAnchorA.SetV(d);
this.groundAnchorB.SetV(e);
this.localAnchorA=this.bodyA.GetLocalPoint(f);
this.localAnchorB=this.bodyB.GetLocalPoint(g);
b=f.x-d.x;
d=f.y-d.y;
this.lengthA=Math.sqrt(b*b+d*d);
d=g.x-e.x;
e=g.y-e.y;
this.lengthB=Math.sqrt(d*d+e*e);
this.ratio=j;
j=this.lengthA+this.ratio*
this.lengthB;
this.maxLengthA=j-this.ratio*C.b2_minPulleyLength;
this.maxLengthB=(j-C.b2_minPulleyLength)/this.ratio
};
Box2D.inherit(M,Box2D.Dynamics.Joints.b2Joint);
M.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
M.b2RevoluteJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.K=new c;
this.K1=new c;
this.K2=new c;
this.K3=new c;
this.impulse3=new g;
this.impulse2=new f;
this.reduced=new f;
this.m_localAnchor1=new f;
this.m_localAnchor2=new f;
this.m_impulse=new g;
this.m_mass=
new d
};
M.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchor1)
};
M.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor2)
};
M.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);
return new f(b*this.m_impulse.x,b*this.m_impulse.y)
};
M.prototype.GetReactionTorque=function(b){
void 0===b&&(b=0);
return b*this.m_impulse.z
};
M.prototype.GetJointAngle=function(){
return this.m_bodyB.m_sweep.a-this.m_bodyA.m_sweep.a-this.m_referenceAngle
};
M.prototype.GetJointSpeed=
function(){
return this.m_bodyB.m_angularVelocity-this.m_bodyA.m_angularVelocity
};
M.prototype.IsLimitEnabled=function(){
return this.m_enableLimit
};
M.prototype.EnableLimit=function(b){
this.m_enableLimit=b
};
M.prototype.GetLowerLimit=function(){
return this.m_lowerAngle
};
M.prototype.GetUpperLimit=function(){
return this.m_upperAngle
};
M.prototype.SetLimits=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
this.m_lowerAngle=b;
this.m_upperAngle=c
};
M.prototype.IsMotorEnabled=function(){
this.m_bodyA.SetAwake(!0);

this.m_bodyB.SetAwake(!0);
return this.m_enableMotor
};
M.prototype.EnableMotor=function(b){
this.m_enableMotor=b
};
M.prototype.SetMotorSpeed=function(b){
void 0===b&&(b=0);
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_motorSpeed=b
};
M.prototype.GetMotorSpeed=function(){
return this.m_motorSpeed
};
M.prototype.SetMaxMotorTorque=function(b){
void 0===b&&(b=0);
this.m_maxMotorTorque=b
};
M.prototype.GetMotorTorque=function(){
return this.m_maxMotorTorque
};
M.prototype.b2RevoluteJoint=function(b){
this.__super.b2Joint.call(this,
b);
this.m_localAnchor1.SetV(b.localAnchorA);
this.m_localAnchor2.SetV(b.localAnchorB);
this.m_referenceAngle=b.referenceAngle;
this.m_impulse.SetZero();
this.m_motorImpulse=0;
this.m_lowerAngle=b.lowerAngle;
this.m_upperAngle=b.upperAngle;
this.m_maxMotorTorque=b.maxMotorTorque;
this.m_motorSpeed=b.motorSpeed;
this.m_enableLimit=b.enableLimit;
this.m_enableMotor=b.enableMotor;
this.m_limitState=A.e_inactiveLimit
};
M.prototype.InitVelocityConstraints=function(c){
var d=this.m_bodyA,f=this.m_bodyB,g,j=0;
g=d.m_xf.R;

var l=this.m_localAnchor1.x-d.m_sweep.localCenter.x,m=this.m_localAnchor1.y-d.m_sweep.localCenter.y,j=g.col1.x*l+g.col2.x*m,m=g.col1.y*l+g.col2.y*m,l=j;
g=f.m_xf.R;
var n=this.m_localAnchor2.x-f.m_sweep.localCenter.x,q=this.m_localAnchor2.y-f.m_sweep.localCenter.y,j=g.col1.x*n+g.col2.x*q,q=g.col1.y*n+g.col2.y*q,n=j;
g=d.m_invMass;
var j=f.m_invMass,s=d.m_invI,u=f.m_invI;
this.m_mass.col1.x=g+j+m*m*s+q*q*u;
this.m_mass.col2.x=-m*l*s-q*n*u;
this.m_mass.col3.x=-m*s-q*u;
this.m_mass.col1.y=this.m_mass.col2.x;

this.m_mass.col2.y=g+j+l*l*s+n*n*u;
this.m_mass.col3.y=l*s+n*u;
this.m_mass.col1.z=this.m_mass.col3.x;
this.m_mass.col2.z=this.m_mass.col3.y;
this.m_mass.col3.z=s+u;
this.m_motorMass=1/(s+u);
!1==this.m_enableMotor&&(this.m_motorImpulse=0);
if(this.m_enableLimit){
var x=f.m_sweep.a-d.m_sweep.a-this.m_referenceAngle;
e.Abs(this.m_upperAngle-this.m_lowerAngle)<2*b.b2_angularSlop?this.m_limitState=A.e_equalLimits:x<=this.m_lowerAngle?(this.m_limitState!=A.e_atLowerLimit&&(this.m_impulse.z=0),this.m_limitState=
A.e_atLowerLimit):x>=this.m_upperAngle?(this.m_limitState!=A.e_atUpperLimit&&(this.m_impulse.z=0),this.m_limitState=A.e_atUpperLimit):(this.m_limitState=A.e_inactiveLimit,this.m_impulse.z=0)
}else this.m_limitState=A.e_inactiveLimit;
c.warmStarting?(this.m_impulse.x*=c.dtRatio,this.m_impulse.y*=c.dtRatio,this.m_motorImpulse*=c.dtRatio,c=this.m_impulse.x,x=this.m_impulse.y,d.m_linearVelocity.x-=g*c,d.m_linearVelocity.y-=g*x,d.m_angularVelocity-=s*(l*x-m*c+this.m_motorImpulse+this.m_impulse.z),f.m_linearVelocity.x+=
j*c,f.m_linearVelocity.y+=j*x,f.m_angularVelocity+=u*(n*x-q*c+this.m_motorImpulse+this.m_impulse.z)):(this.m_impulse.SetZero(),this.m_motorImpulse=0)
};
M.prototype.SolveVelocityConstraints=function(b){
var c=this.m_bodyA,d=this.m_bodyB,f=0,g=0,j=0,l=0,m=0,q=c.m_linearVelocity,s=c.m_angularVelocity,u=d.m_linearVelocity,x=d.m_angularVelocity,z=c.m_invMass,B=d.m_invMass,C=c.m_invI,E=d.m_invI;
this.m_enableMotor&&this.m_limitState!=A.e_equalLimits&&(g=this.m_motorMass*-(x-s-this.m_motorSpeed),j=this.m_motorImpulse,
l=b.dt*this.m_maxMotorTorque,this.m_motorImpulse=e.Clamp(this.m_motorImpulse+g,-l,l),g=this.m_motorImpulse-j,s-=C*g,x+=E*g);
if(this.m_enableLimit&&this.m_limitState!=A.e_inactiveLimit){
b=c.m_xf.R;
g=this.m_localAnchor1.x-c.m_sweep.localCenter.x;
j=this.m_localAnchor1.y-c.m_sweep.localCenter.y;
f=b.col1.x*g+b.col2.x*j;
j=b.col1.y*g+b.col2.y*j;
g=f;
b=d.m_xf.R;
l=this.m_localAnchor2.x-d.m_sweep.localCenter.x;
m=this.m_localAnchor2.y-d.m_sweep.localCenter.y;
f=b.col1.x*l+b.col2.x*m;
m=b.col1.y*l+b.col2.y*m;
l=
f;
b=u.x+-x*m-q.x- -s*j;
var D=u.y+x*l-q.y-s*g;
this.m_mass.Solve33(this.impulse3,-b,-D,-(x-s));
this.m_limitState==A.e_equalLimits?this.m_impulse.Add(this.impulse3):this.m_limitState==A.e_atLowerLimit?(f=this.m_impulse.z+this.impulse3.z,0>f&&(this.m_mass.Solve22(this.reduced,-b,-D),this.impulse3.x=this.reduced.x,this.impulse3.y=this.reduced.y,this.impulse3.z=-this.m_impulse.z,this.m_impulse.x+=this.reduced.x,this.m_impulse.y+=this.reduced.y,this.m_impulse.z=0)):this.m_limitState==A.e_atUpperLimit&&(f=
this.m_impulse.z+this.impulse3.z,0<f&&(this.m_mass.Solve22(this.reduced,-b,-D),this.impulse3.x=this.reduced.x,this.impulse3.y=this.reduced.y,this.impulse3.z=-this.m_impulse.z,this.m_impulse.x+=this.reduced.x,this.m_impulse.y+=this.reduced.y,this.m_impulse.z=0));
q.x-=z*this.impulse3.x;
q.y-=z*this.impulse3.y;
s-=C*(g*this.impulse3.y-j*this.impulse3.x+this.impulse3.z);
u.x+=B*this.impulse3.x;
u.y+=B*this.impulse3.y;
x+=E*(l*this.impulse3.y-m*this.impulse3.x+this.impulse3.z)
}else b=c.m_xf.R,g=this.m_localAnchor1.x-
c.m_sweep.localCenter.x,j=this.m_localAnchor1.y-c.m_sweep.localCenter.y,f=b.col1.x*g+b.col2.x*j,j=b.col1.y*g+b.col2.y*j,g=f,b=d.m_xf.R,l=this.m_localAnchor2.x-d.m_sweep.localCenter.x,m=this.m_localAnchor2.y-d.m_sweep.localCenter.y,f=b.col1.x*l+b.col2.x*m,m=b.col1.y*l+b.col2.y*m,l=f,this.m_mass.Solve22(this.impulse2,-(u.x+-x*m-q.x- -s*j),-(u.y+x*l-q.y-s*g)),this.m_impulse.x+=this.impulse2.x,this.m_impulse.y+=this.impulse2.y,q.x-=z*this.impulse2.x,q.y-=z*this.impulse2.y,s-=C*(g*this.impulse2.y-j*this.impulse2.x),
u.x+=B*this.impulse2.x,u.y+=B*this.impulse2.y,x+=E*(l*this.impulse2.y-m*this.impulse2.x);
c.m_linearVelocity.SetV(q);
c.m_angularVelocity=s;
d.m_linearVelocity.SetV(u);
d.m_angularVelocity=x
};
M.prototype.SolvePositionConstraints=function(){
var c=0,d,f=this.m_bodyA,g=this.m_bodyB,j=0,l=0,m=0,n=0;
if(this.m_enableLimit&&this.m_limitState!=A.e_inactiveLimit){
var c=g.m_sweep.a-f.m_sweep.a-this.m_referenceAngle,q=0;
this.m_limitState==A.e_equalLimits?(c=e.Clamp(c-this.m_lowerAngle,-b.b2_maxAngularCorrection,
b.b2_maxAngularCorrection),q=-this.m_motorMass*c,j=e.Abs(c)):this.m_limitState==A.e_atLowerLimit?(c-=this.m_lowerAngle,j=-c,c=e.Clamp(c+b.b2_angularSlop,-b.b2_maxAngularCorrection,0),q=-this.m_motorMass*c):this.m_limitState==A.e_atUpperLimit&&(j=c-=this.m_upperAngle,c=e.Clamp(c-b.b2_angularSlop,0,b.b2_maxAngularCorrection),q=-this.m_motorMass*c);
f.m_sweep.a-=f.m_invI*q;
g.m_sweep.a+=g.m_invI*q;
f.SynchronizeTransform();
g.SynchronizeTransform()
}d=f.m_xf.R;
q=this.m_localAnchor1.x-f.m_sweep.localCenter.x;

c=this.m_localAnchor1.y-f.m_sweep.localCenter.y;
l=d.col1.x*q+d.col2.x*c;
c=d.col1.y*q+d.col2.y*c;
q=l;
d=g.m_xf.R;
var s=this.m_localAnchor2.x-g.m_sweep.localCenter.x,u=this.m_localAnchor2.y-g.m_sweep.localCenter.y,l=d.col1.x*s+d.col2.x*u,u=d.col1.y*s+d.col2.y*u,s=l,m=g.m_sweep.c.x+s-f.m_sweep.c.x-q,n=g.m_sweep.c.y+u-f.m_sweep.c.y-c,x=m*m+n*n;
d=Math.sqrt(x);
var l=f.m_invMass,z=g.m_invMass,B=f.m_invI,C=g.m_invI,E=10*b.b2_linearSlop;
x>E*E&&(x=1/(l+z),m=x*-m,n=x*-n,f.m_sweep.c.x-=0.5*l*m,f.m_sweep.c.y-=
0.5*l*n,g.m_sweep.c.x+=0.5*z*m,g.m_sweep.c.y+=0.5*z*n,m=g.m_sweep.c.x+s-f.m_sweep.c.x-q,n=g.m_sweep.c.y+u-f.m_sweep.c.y-c);
this.K1.col1.x=l+z;
this.K1.col2.x=0;
this.K1.col1.y=0;
this.K1.col2.y=l+z;
this.K2.col1.x=B*c*c;
this.K2.col2.x=-B*q*c;
this.K2.col1.y=-B*q*c;
this.K2.col2.y=B*q*q;
this.K3.col1.x=C*u*u;
this.K3.col2.x=-C*s*u;
this.K3.col1.y=-C*s*u;
this.K3.col2.y=C*s*s;
this.K.SetM(this.K1);
this.K.AddM(this.K2);
this.K.AddM(this.K3);
this.K.Solve(M.tImpulse,-m,-n);
m=M.tImpulse.x;
n=M.tImpulse.y;
f.m_sweep.c.x-=
f.m_invMass*m;
f.m_sweep.c.y-=f.m_invMass*n;
f.m_sweep.a-=f.m_invI*(q*n-c*m);
g.m_sweep.c.x+=g.m_invMass*m;
g.m_sweep.c.y+=g.m_invMass*n;
g.m_sweep.a+=g.m_invI*(s*n-u*m);
f.SynchronizeTransform();
g.SynchronizeTransform();
return d<=b.b2_linearSlop&&j<=b.b2_angularSlop
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.Joints.b2RevoluteJoint.tImpulse=new f
});
Box2D.inherit(Q,Box2D.Dynamics.Joints.b2JointDef);
Q.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
Q.b2RevoluteJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,
arguments);
this.localAnchorA=new f;
this.localAnchorB=new f
};
Q.prototype.b2RevoluteJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=A.e_revoluteJoint;
this.localAnchorA.Set(0,0);
this.localAnchorB.Set(0,0);
this.motorSpeed=this.maxMotorTorque=this.upperAngle=this.lowerAngle=this.referenceAngle=0;
this.enableMotor=this.enableLimit=!1
};
Q.prototype.Initialize=function(b,c,d){
this.bodyA=b;
this.bodyB=c;
this.localAnchorA=this.bodyA.GetLocalPoint(d);
this.localAnchorB=this.bodyB.GetLocalPoint(d);

this.referenceAngle=this.bodyB.GetAngle()-this.bodyA.GetAngle()
};
Box2D.inherit(Z,Box2D.Dynamics.Joints.b2Joint);
Z.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
Z.b2WeldJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.m_localAnchorA=new f;
this.m_localAnchorB=new f;
this.m_impulse=new g;
this.m_mass=new d
};
Z.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchorA)
};
Z.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchorB)
};

Z.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);
return new f(b*this.m_impulse.x,b*this.m_impulse.y)
};
Z.prototype.GetReactionTorque=function(b){
void 0===b&&(b=0);
return b*this.m_impulse.z
};
Z.prototype.b2WeldJoint=function(b){
this.__super.b2Joint.call(this,b);
this.m_localAnchorA.SetV(b.localAnchorA);
this.m_localAnchorB.SetV(b.localAnchorB);
this.m_referenceAngle=b.referenceAngle;
this.m_impulse.SetZero();
this.m_mass=new d
};
Z.prototype.InitVelocityConstraints=function(b){
var c,d=0,e=this.m_bodyA,
f=this.m_bodyB;
c=e.m_xf.R;
var g=this.m_localAnchorA.x-e.m_sweep.localCenter.x,j=this.m_localAnchorA.y-e.m_sweep.localCenter.y,d=c.col1.x*g+c.col2.x*j,j=c.col1.y*g+c.col2.y*j,g=d;
c=f.m_xf.R;
var l=this.m_localAnchorB.x-f.m_sweep.localCenter.x,m=this.m_localAnchorB.y-f.m_sweep.localCenter.y,d=c.col1.x*l+c.col2.x*m,m=c.col1.y*l+c.col2.y*m,l=d;
c=e.m_invMass;
var d=f.m_invMass,q=e.m_invI,s=f.m_invI;
this.m_mass.col1.x=c+d+j*j*q+m*m*s;
this.m_mass.col2.x=-j*g*q-m*l*s;
this.m_mass.col3.x=-j*q-m*s;
this.m_mass.col1.y=
this.m_mass.col2.x;
this.m_mass.col2.y=c+d+g*g*q+l*l*s;
this.m_mass.col3.y=g*q+l*s;
this.m_mass.col1.z=this.m_mass.col3.x;
this.m_mass.col2.z=this.m_mass.col3.y;
this.m_mass.col3.z=q+s;
b.warmStarting?(this.m_impulse.x*=b.dtRatio,this.m_impulse.y*=b.dtRatio,this.m_impulse.z*=b.dtRatio,e.m_linearVelocity.x-=c*this.m_impulse.x,e.m_linearVelocity.y-=c*this.m_impulse.y,e.m_angularVelocity-=q*(g*this.m_impulse.y-j*this.m_impulse.x+this.m_impulse.z),f.m_linearVelocity.x+=d*this.m_impulse.x,f.m_linearVelocity.y+=
d*this.m_impulse.y,f.m_angularVelocity+=s*(l*this.m_impulse.y-m*this.m_impulse.x+this.m_impulse.z)):this.m_impulse.SetZero()
};
Z.prototype.SolveVelocityConstraints=function(){
var b,c=0,d=this.m_bodyA,e=this.m_bodyB,f=d.m_linearVelocity,j=d.m_angularVelocity,l=e.m_linearVelocity,m=e.m_angularVelocity,q=d.m_invMass,s=e.m_invMass,u=d.m_invI,x=e.m_invI;
b=d.m_xf.R;
var z=this.m_localAnchorA.x-d.m_sweep.localCenter.x,A=this.m_localAnchorA.y-d.m_sweep.localCenter.y,c=b.col1.x*z+b.col2.x*A,A=b.col1.y*z+b.col2.y*
A,z=c;
b=e.m_xf.R;
var B=this.m_localAnchorB.x-e.m_sweep.localCenter.x,C=this.m_localAnchorB.y-e.m_sweep.localCenter.y,c=b.col1.x*B+b.col2.x*C,C=b.col1.y*B+b.col2.y*C,B=c;
b=l.x-m*C-f.x+j*A;
var c=l.y+m*B-f.y-j*z,E=m-j,D=new g;
this.m_mass.Solve33(D,-b,-c,-E);
this.m_impulse.Add(D);
f.x-=q*D.x;
f.y-=q*D.y;
j-=u*(z*D.y-A*D.x+D.z);
l.x+=s*D.x;
l.y+=s*D.y;
m+=x*(B*D.y-C*D.x+D.z);
d.m_angularVelocity=j;
e.m_angularVelocity=m
};
Z.prototype.SolvePositionConstraints=function(){
var c,d=0,f=this.m_bodyA,j=this.m_bodyB;
c=
f.m_xf.R;
var l=this.m_localAnchorA.x-f.m_sweep.localCenter.x,m=this.m_localAnchorA.y-f.m_sweep.localCenter.y,d=c.col1.x*l+c.col2.x*m,m=c.col1.y*l+c.col2.y*m,l=d;
c=j.m_xf.R;
var q=this.m_localAnchorB.x-j.m_sweep.localCenter.x,n=this.m_localAnchorB.y-j.m_sweep.localCenter.y,d=c.col1.x*q+c.col2.x*n,n=c.col1.y*q+c.col2.y*n,q=d;
c=f.m_invMass;
var d=j.m_invMass,s=f.m_invI,x=j.m_invI,u=j.m_sweep.c.x+q-f.m_sweep.c.x-l,z=j.m_sweep.c.y+n-f.m_sweep.c.y-m,A=j.m_sweep.a-f.m_sweep.a-this.m_referenceAngle,B=10*b.b2_linearSlop,
C=Math.sqrt(u*u+z*z),D=e.Abs(A);
C>B&&(s*=1,x*=1);
this.m_mass.col1.x=c+d+m*m*s+n*n*x;
this.m_mass.col2.x=-m*l*s-n*q*x;
this.m_mass.col3.x=-m*s-n*x;
this.m_mass.col1.y=this.m_mass.col2.x;
this.m_mass.col2.y=c+d+l*l*s+q*q*x;
this.m_mass.col3.y=l*s+q*x;
this.m_mass.col1.z=this.m_mass.col3.x;
this.m_mass.col2.z=this.m_mass.col3.y;
this.m_mass.col3.z=s+x;
B=new g;
this.m_mass.Solve33(B,-u,-z,-A);
f.m_sweep.c.x-=c*B.x;
f.m_sweep.c.y-=c*B.y;
f.m_sweep.a-=s*(l*B.y-m*B.x+B.z);
j.m_sweep.c.x+=d*B.x;
j.m_sweep.c.y+=d*B.y;
j.m_sweep.a+=
x*(q*B.y-n*B.x+B.z);
f.SynchronizeTransform();
j.SynchronizeTransform();
return C<=b.b2_linearSlop&&D<=b.b2_angularSlop
};
Box2D.inherit(T,Box2D.Dynamics.Joints.b2JointDef);
T.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
T.b2WeldJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,arguments);
this.localAnchorA=new f;
this.localAnchorB=new f
};
T.prototype.b2WeldJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=A.e_weldJoint;
this.referenceAngle=0
};
T.prototype.Initialize=
function(b,c,d){
this.bodyA=b;
this.bodyB=c;
this.localAnchorA.SetV(this.bodyA.GetLocalPoint(d));
this.localAnchorB.SetV(this.bodyB.GetLocalPoint(d));
this.referenceAngle=this.bodyB.GetAngle()-this.bodyA.GetAngle()
}
})();

(function(){
var b=Box2D.Dynamics.b2DebugDraw;
b.b2DebugDraw=function(){
this.m_xformScale=this.m_fillAlpha=this.m_alpha=this.m_lineThickness=this.m_drawScale=1;
var b=this;
this.m_sprite={
graphics:{
clear:function(){
b.m_ctx.clearRect(0,0,b.m_ctx.canvas.width,b.m_ctx.canvas.height)
}
}
}
};
b.prototype._color=function(b,d){
return"rgba("+((b&16711680)>>16)+","+((b&65280)>>8)+","+(b&255)+","+d+")"
};
b.prototype.b2DebugDraw=function(){
this.m_drawFlags=0
};
b.prototype.SetFlags=function(b){
void 0===b&&(b=0);
this.m_drawFlags=
b
};
b.prototype.GetFlags=function(){
return this.m_drawFlags
};
b.prototype.AppendFlags=function(b){
void 0===b&&(b=0);
this.m_drawFlags|=b
};
b.prototype.ClearFlags=function(b){
void 0===b&&(b=0);
this.m_drawFlags&=~b
};
b.prototype.SetSprite=function(b){
this.m_ctx=b
};
b.prototype.GetSprite=function(){
return this.m_ctx
};
b.prototype.SetDrawScale=function(b){
void 0===b&&(b=0);
this.m_drawScale=b
};
b.prototype.GetDrawScale=function(){
return this.m_drawScale
};
b.prototype.SetLineThickness=function(b){
void 0===b&&(b=
0);
this.m_lineThickness=b;
this.m_ctx.strokeWidth=b
};
b.prototype.GetLineThickness=function(){
return this.m_lineThickness
};
b.prototype.SetAlpha=function(b){
void 0===b&&(b=0);
this.m_alpha=b
};
b.prototype.GetAlpha=function(){
return this.m_alpha
};
b.prototype.SetFillAlpha=function(b){
void 0===b&&(b=0);
this.m_fillAlpha=b
};
b.prototype.GetFillAlpha=function(){
return this.m_fillAlpha
};
b.prototype.SetXFormScale=function(b){
void 0===b&&(b=0);
this.m_xformScale=b
};
b.prototype.GetXFormScale=function(){
return this.m_xformScale
};

b.prototype.DrawPolygon=function(b,d,e){
if(d){
var f=this.m_ctx,g=this.m_drawScale;
f.beginPath();
f.strokeStyle=this._color(e.color,this.m_alpha);
f.moveTo(b[0].x*g,b[0].y*g);
for(e=1;
e<d;
e++)f.lineTo(b[e].x*g,b[e].y*g);
f.lineTo(b[0].x*g,b[0].y*g);
f.closePath();
f.stroke()
}
};
b.prototype.DrawSolidPolygon=function(b,d,e){
if(d){
var f=this.m_ctx,g=this.m_drawScale;
f.beginPath();
f.strokeStyle=this._color(e.color,this.m_alpha);
f.fillStyle=this._color(e.color,this.m_fillAlpha);
f.moveTo(b[0].x*g,b[0].y*g);
for(e=
1;
e<d;
e++)f.lineTo(b[e].x*g,b[e].y*g);
f.lineTo(b[0].x*g,b[0].y*g);
f.closePath();
f.fill();
f.stroke()
}
};
b.prototype.DrawCircle=function(b,d,e){
if(d){
var f=this.m_ctx,g=this.m_drawScale;
f.beginPath();
f.strokeStyle=this._color(e.color,this.m_alpha);
f.arc(b.x*g,b.y*g,d*g,0,2*Math.PI,!0);
f.closePath();
f.stroke()
}
};
b.prototype.DrawSolidCircle=function(b,d,e,f){
if(d){
var g=this.m_ctx,m=this.m_drawScale,l=b.x*m,j=b.y*m;
g.moveTo(0,0);
g.beginPath();
g.strokeStyle=this._color(f.color,this.m_alpha);
g.fillStyle=
this._color(f.color,this.m_fillAlpha);
g.arc(l,j,d*m,0,2*Math.PI,!0);
g.moveTo(l,j);
g.lineTo((b.x+e.x*d)*m,(b.y+e.y*d)*m);
g.closePath();
g.fill();
g.stroke()
}
};
b.prototype.DrawSegment=function(b,d,e){
var f=this.m_ctx,g=this.m_drawScale;
f.strokeStyle=this._color(e.color,this.m_alpha);
f.beginPath();
f.moveTo(b.x*g,b.y*g);
f.lineTo(d.x*g,d.y*g);
f.closePath();
f.stroke()
};
b.prototype.DrawTransform=function(b){
var d=this.m_ctx,e=this.m_drawScale;
d.beginPath();
d.strokeStyle=this._color(16711680,this.m_alpha);

d.moveTo(b.position.x*e,b.position.y*e);
d.lineTo((b.position.x+this.m_xformScale*b.R.col1.x)*e,(b.position.y+this.m_xformScale*b.R.col1.y)*e);
d.strokeStyle=this._color(65280,this.m_alpha);
d.moveTo(b.position.x*e,b.position.y*e);
d.lineTo((b.position.x+this.m_xformScale*b.R.col2.x)*e,(b.position.y+this.m_xformScale*b.R.col2.y)*e);
d.closePath();
d.stroke()
}
})();
var i;
for(i=0;
i<Box2D.postDefs.length;
++i)Box2D.postDefs[i]();
delete Box2D.postDefs;
"undefined"!=typeof global&&(global.Box2D=Box2D);

ig.baked=!0;
ig.module("plugins.box2d.lib").defines(function(){

});
ig.baked=!0;

ig.module("plugins.box2d.game").requires("plugins.box2d.lib","impact.game").defines(function(){
ig.Box2DGame=ig.Game.extend({
collisionRects:[],debugCollisionRects:!1,worldVelocityIterations:6,worldPositionIterations:6,updateTimestep:1/60,updateTimestepAccumulator:0,updateTimestepAccumulatorRatio:0,lastUpdateTime:-1,nWorldSteps:0,bodyDestroyQueue:[],defaultTileSegmentsDef:{

},defaultTileVerticesDef:{

},loadLevel:function(b){
this.collisionMap=ig.CollisionMap.staticNoCollision;
for(var c=0;
c<b.layer.length;
c++){
var d=
b.layer[c];
"collision"==d.name&&(this.collisionMap=new ig.CollisionMap(d.tilesize,d.data))
}this.mergedShape=this.mergeRectangles(this.collisionMap);
ig.world=this.createWorldFromCollisionMap(this.collisionMap,this.mergedShape);
this.setupContactListener();
this.parent(b)
},createWorldFromMap:function(b,c,d,e){
var f=new Box2D.Collision.b2AABB;
f.lowerBound.Set(0,0);
f.upperBound.Set((c+1)*e*Box2D.SCALE,(d+1)*e*Box2D.SCALE);
f=new Box2D.Common.Math.b2Vec2(0,ig.game.gravity*Box2D.SCALE);
world=new Box2D.Dynamics.b2World(f,
!0);
b=ig.copy(b);
this.collisionRects=[];
for(f=0;
f<d;
f++)for(var g=0;
g<c;
g++)if(b[f][g]){
var m=this._extractRectFromMap(b,c,d,g,f);
this.collisionRects.push(m)
}for(c=0;
c<this.collisionRects.length;
c++)d=this.collisionRects[c],b=new Box2D.Dynamics.b2BodyDef,b.position.Set(d.x*e*Box2D.SCALE+d.width*e/2*Box2D.SCALE,d.y*e*Box2D.SCALE+d.height*e/2*Box2D.SCALE),b=world.CreateBody(b),f=new Box2D.Collision.Shapes.b2PolygonShape,f.SetAsBox(d.width*e/2*Box2D.SCALE,d.height*e/2*Box2D.SCALE),b.CreateFixture2(f);

return world
},_extractRectFromMap:function(b,c,d,e,f){
for(var g={
x:e,y:f,width:1,height:1
},m=e+1;
m<c&&b[f][m];
m++)g.width++,b[f][m]=0;
for(c=f+1;
c<d;
c++){
f=0;
for(m=e;
m<e+g.width&&b[c][m];
m++)f++;
if(f==g.width){
g.height++;
for(m=e;
m<e+g.width;
m++)b[c][m]=0
}else break
}return g
},update:function(){
if(!ig.game.box2dPaused&&ig.world){
var b=ig.system.clock.delta()-this.lastUpdateTime;
this.lastUpdateTime=ig.system.clock.delta();
this.updateTimestepAccumulator+=b;
this.nWorldSteps=Math.floor(this.updateTimestepAccumulator/
this.updateTimestep);
0<this.nWorldSteps&&(this.updateTimestepAccumulator-=this.nWorldSteps*this.updateTimestep);
this.updateTimestepAccumulatorRatio=this.updateTimestepAccumulator/this.updateTimestep;
for(var b=Math.min(this.nWorldSteps,5),c=0;
c<b;
c++){
this.resetSmoothStates();
ig.world.Step(this.updateTimestep,this.worldVelocityIterations,this.worldPositionIterations);
for(var d=ig.world.GetBodyList();
d;
d=d.m_next)if(d.IsAwake()){
var e=d.GetFixtureList();
if(!e||!e.IsSensor()){
var e=0.6>Math.abs(d.GetAngularVelocity()),
f=0.6>Math.abs(d.GetLinearVelocity().Length());
e&&f?30<d.slowTime?(d.slowTime=0,d.SetAwake(!1)):d.slowTime+=1:d.slowTime=0
}
}
}ig.world.ClearForces();
this.smoothStates()
}this.parent();
if(0<this.bodyDestroyQueue.length){
for(c=0;
c<this.bodyDestroyQueue.length;
c++)ig.world.DestroyBody(this.bodyDestroyQueue[c]);
this.bodyDestroyQueue=[]
}
},smoothStates:function(){
for(var b=1-this.updateTimestepAccumulatorRatio,c=0;
c<this.entities.length;
c++){
var d=this.entities[c];
null!=d.body&&d.dynamicType!=Box2D.Dynamics.b2Body.b2_staticBody&&
(d.pos.x=this.updateTimestepAccumulatorRatio*d.body.GetPosition().x+b*d.previousBodyPosition.x,d.pos.y=this.updateTimestepAccumulatorRatio*d.body.GetPosition().y+b*d.previousBodyPosition.y,d.angle=this.updateTimestepAccumulatorRatio*d.body.GetAngle()+b*d.previousBodyAngle,d.currentAnim&&(d.currentAnim.update(),d.currentAnim.angle=d.angle))
}
},resetSmoothStates:function(){
for(var b=0;
b<this.entities.length;
b++){
var c=this.entities[b];
null!=c.body&&c.dynamicType!=Box2D.Dynamics.b2Body.b2_staticBody&&
(c.pos.x=c.body.GetPosition().x,c.previousBodyPosition.x=c.pos.x,c.pos.y=c.body.GetPosition().y,c.previousBodyPosition.y=c.pos.y,c.angle=c.body.GetAngle(),c.previousBodyAngle=c.body.GetAngle(),c.currentAnim&&(c.currentAnim.update(),c.currentAnim.angle=c.angle))
}
},draw:function(){
this.parent();
if(this.debugCollisionRects)for(var b=this.collisionMap.tilesize,c=0;
c<this.collisionRects.length;
c++){
var d=this.collisionRects[c];
ig.system.context.strokeStyle="#00ff00";
ig.system.context.strokeRect(ig.system.getDrawPos(d.x*
b-this.screen.x),ig.system.getDrawPos(d.y*b-this.screen.y),ig.system.getDrawPos(d.width*b),ig.system.getDrawPos(d.height*b))
}
},queueDestroyBody:function(b){
this.bodyDestroyQueue.push(b)
},mergeRectangles:function(b){
if(void 0!=b.data){
for(var c=ig.copy(b.data),d=[],e=0;
e<c.length;
e++){
void 0==d[e]&&(d[e]=[]);
for(var f=0;
f<c[0].length;
f++)d[e].push(0)
}c=this._shapesFromCollisionMap(b);
b=[];
f=[];
for(e=0;
e<c.length;
e++)1==c[e].id?(f.push(c[e]),d[c[e].tile.y][c[e].tile.x]=f[f.length-1]):b.push(c[e]);
for(e=
f.length-1;
0<=e;
e--)1==f[e].id&&(f[e].neighbours=this.checkNeighbour(d,f[e].tile.x,f[e].tile.y));
d=this.linkSquares(f,d);
return b.concat(d)
}
},sideAbleCheck:function(b,c,d,e){
return b?b[d]?b[d][c]?b[d][c].neighbours?-1<b[d][c].neighbours.indexOf(e)?!0:!1:!1:!1:!1:!1
},linkSquares:function(b,c){
for(var d=[],e=[],f=0;
f<b.length;
f++){
var g=b[f],m=g.tile.x,l=g.tile.y;
if(!(-1<d.indexOf(g)))if(d.push(g),-1<g.neighbours.indexOf("right")){
for(var j=1;
!0==this.sideAbleCheck(c,g.tile.x+j,g.tile.y,"right");
)g.tile.x+
j<m&&(m=g.tile.x+j),d.push(c[g.tile.y][g.tile.x+j]),j++;
c[g.tile.y][m].settings.size.x*=j+1;
for(var s=c[g.tile.y][m].settings.vertices,q=0;
q<s.length;
q++)s[q].x*=j+1;
d.push(c[g.tile.y][g.tile.x+j+1]);
e.push(c[g.tile.y][m])
}else if(-1<g.neighbours.indexOf("down")&&-1==g.neighbours.indexOf("right")&&-1==g.neighbours.indexOf("left")){
g.tile.y+j<l&&(l=g.tile.y+j);
s=0;
for(m=1;
!0==this.sideAbleCheck(c,g.tile.x,g.tile.y+m,"down")&&!1==this.sideAbleCheck(c,g.tile.x,g.tile.y+m,"right")&&!1==this.sideAbleCheck(c,
g.tile.x,g.tile.y+m,"left");
)s=1,d.push(c[g.tile.y+m][g.tile.x]),m++;
!0==this.sideAbleCheck(c,g.tile.x,g.tile.y+m,"up")&&!1==this.sideAbleCheck(c,g.tile.x,g.tile.y+m,"right")&&!1==this.sideAbleCheck(c,g.tile.x,g.tile.y+m,"left")?s=1:!0==this.sideAbleCheck(c,g.tile.x,g.tile.y+m,"up")&&!0==this.sideAbleCheck(c,g.tile.x,g.tile.y+m,"right")?(d.splice(d.indexOf(c[g.tile.y+m][g.tile.x]),1),m--):!0==this.sideAbleCheck(c,g.tile.x,g.tile.y+m,"up")&&!0==this.sideAbleCheck(c,g.tile.x,g.tile.y+m,"left")&&(d.splice(d.indexOf(c[g.tile.y+
m][g.tile.x]),1),m--);
if(1==s){
c[l][g.tile.x].settings.size.y*=m+1;
s=c[l][g.tile.x].settings.vertices;
for(q=0;
q<s.length;
q++)s[q].y*=m+1;
c[g.tile.y+m]&&d.push(c[g.tile.y+m][g.tile.x])
}e.push(c[l][g.tile.x])
}else if(!(-1<g.neighbours.indexOf("left")))if(-1<g.neighbours.indexOf("up")){
if(!0==this.sideAbleCheck(c,g.tile.x,g.tile.y-1,"down")&&(!0==this.sideAbleCheck(c,g.tile.x,g.tile.y-1,"right")||!0==this.sideAbleCheck(c,g.tile.x,g.tile.y-1,"left")))d.push(c[g.tile.y][g.tile.x]),e.push(c[g.tile.y][g.tile.x])
}else d.push(c[g.tile.y][g.tile.x]),
e.push(c[g.tile.y][g.tile.x])
}return e
},getNeighbourTiles:function(b,c,d,e){
switch(e){
case "left":return[{
x:c-1,y:d
}];
case "right":return[{
x:c+1,y:d
}];
case "up":return[{
x:c,y:d-1
}];
case "down":return[{
x:c,y:d+1
}];
case "topL":return[{
x:c,y:d-1
},{
x:c-1,y:d
},{
x:c-1,y:d-1
}];
case "topR":return[{
x:c,y:d-1
},{
x:c+1,y:d
},{
x:c+1,y:d-1
}];
case "bottomL":return[{
x:c,y:d+1
},{
x:c-1,y:d
},{
x:c-1,y:d+1
}];
case "bottomR":return[{
x:c,y:d+1
},{
x:c+1,y:d
},{
x:c+1,y:d+1
}]
}
},checkNeighbour:function(b,c,d){
var e=[];
0!=this.checkArr(b,
c-1,d)&&e.push("left");
0!=this.checkArr(b,c,d+1)&&e.push("down");
0!=this.checkArr(b,c+1,d)&&e.push("right");
0!=this.checkArr(b,c,d-1)&&e.push("up");
return e
},checkArr:function(b,c,d){
return void 0==b[d]?0:void 0==b[d][c]?0:b[d][c]
},createWorldFromCollisionMap:function(b,c){
var d=new Box2D.Common.Math.b2Vec2(0,0),d=new Box2D.Common.Math.b2Vec2(0,ig.game.gravity*Box2D.SCALE);
world=new Box2D.Dynamics.b2World(d,!0);
for(var d=void 0!=c?c:this._shapesFromCollisionMap(this.collisionMap),e=0;
e<d.length;
e++){
var f=
d[e],g=f.settings.size.x,m=f.settings.size.y,l=f.settings.vertices,j=new Box2D.Dynamics.b2BodyDef;
j.position.Set(f.x*Box2D.SCALE+g/2*Box2D.SCALE,f.y*Box2D.SCALE+m/2*Box2D.SCALE);
g=world.CreateBody(j);
f=new Box2D.Collision.Shapes.b2PolygonShape;
f.SetAsArray(l,l.length);
g.CreateFixture2(f)
}return world
},setupContactListener:function(){
var b=function(b,c,f){
var g=c.GetFixtureA().GetBody().entity,m=c.GetFixtureB().GetBody().entity;
if(g&&m)g[b](m,c,f),m[b](g,c,f);
else if(g&&!m)g[b](null,c,f);
else if(m&&
!g)m[b](null,c,f)
},c=new Box2D.Dynamics.b2ContactListener;
c.BeginContact=function(c){
b("beginContact",c)
};
c.EndContact=function(c){
b("endContact",c)
};
c.PostSolve=function(c,e){
b("postSolve",c,e)
};
c.PreSolve=function(c,e){
b("preSolve",c,e)
};
ig.world.SetContactListener(c)
},_shapesFromCollisionMap:function(b){
var c=[];
if(b instanceof ig.CollisionMap){
var d=ig.copy(b.data),e=b.tilesize,f=b.width,g=b.height,m,l,j,s,q,z,B,A,E,D;
for(z=0;
z<g;
z++)for(q=0;
q<f;
q++){
D=this._shapeFromTile(b,q,z);
E={
id:b.data[z][q],
ix:q,iy:z,x:q*e,y:z*e,width:e,height:e,shape:D
};
if(0<D.vertices.length){
l=[];
m=D.vertices;
j=D.segments;
B=0;
for(A=j.length;
B<A;
B++){
s=j[B];
var x=m[s.a],J=E.width/20,H=E.height/20;
l[s.a]={
x:x.x.map(0,1,-J,J),y:x.y.map(0,1,-H,H)
}
}D.vertices=l;
D.vertices[D.vertices.length-1].x===D.vertices[0].x&&D.vertices[D.vertices.length-1].y===D.vertices[0].y&&D.vertices.pop();
m={
id:E.id,settings:{
size:{
x:E.width,y:E.height
},vertices:ig.copy(D.vertices)
},x:E.x,y:E.y,tile:{
x:q,y:z
}
};
c.push(m)
}d[z][q]=E
}
}return c
},
_shapeFromTile:function(b,c,d){
var e;
e=b.data[d][c];
b=this._verticesFromTile(b,c,d);
var f;
if(b)if(this.defaultTileSegmentsDef[e])f=this.defaultTileSegmentsDef[e];
else{
this.defaultTileSegmentsDef[e]=f=[];
e=0;
for(c=b.length;
e<c;
e++){
var g=b[e];
d=e===c-1?0:e+1;
var m=b[d],l=m.x-g.x,g=m.y-g.y,m=Math.sqrt(l*l+g*g);
f.push({
a:e,b:d,normal:{
x:g/m,y:-l/m
}
})
}
}return{
vertices:b,segments:f||[]
}
},_verticesFromTile:function(b,c,d){
c=b.data[d][c];
if(this.defaultTileVerticesDef[c])d=this.defaultTileVerticesDef[c];

else if(1===c)d=[{
x:0,y:0
},{
x:1,y:0
},{
x:1,y:1
},{
x:0,y:1
}];
else{
d=[];
if(b=b.tiledef[c]){
var e=d[0]={
x:b[0],y:b[1]
},f=d[1]={
x:b[2],y:b[3]
};
b=e.x;
var e=e.y,g=f.x,f=f.y,m=g-b,l=f-e,j=d[2]={
x:0>l?1:0,y:0<m?1:0
},s=j.x,j=j.y,q;
q=!1;
if(1>Math.abs(m)&&1>Math.abs(l)){
var m=_utv2.pointQuadrant(b,e,0.5,0.5),l=_utv2.pointQuadrant(g,f,0.5,0.5),z=_utv2.pointQuadrant(s,j,0.5,0.5);
!(m&z)&&!(l&z)&&(q=!0)
}!0===q?(s!==j?(q=s,l=j,1==s?(j=1,m=0):(j=0,m=1)):(m=s,l=1==s?q=0:q=1),d[3]={
x:q,y:j
},d[4]={
x:m,y:l
}):(s!==j?(q=
s,l=j,1==s?(j=Math.max(e,f),m=Math.min(b,g)):(j=Math.min(e,f),m=Math.max(b,g))):(m=s,1==s?(q=Math.min(b,g),l=Math.min(e,f)):(q=Math.max(b,g),l=Math.max(e,f))),q===b&&j===e||q===g&&j===f?m===b&&l===e||m===g&&l===f||(d[3]={
x:m,y:l
}):d[3]={
x:q,y:j
});
d=this._pointsToConvexHull(d)
}this.defaultTileVerticesDef[c]=d
}return d
},_pointsToConvexHull:function(b){
if(3>b.length)return b;
var c,d,e=0,f=b[e],g;
c=1;
for(d=b.length;
c<d;
c++)g=b[c],g.y===f.y?g.x<f.x&&(e=c,f=g):g.y<f.y&&(e=c,f=g);
var m=[],l;
c=0;
for(d=b.length;
c<
d;
c++)c!==e&&(g=b[c],l={
x:g.x,y:g.y
},l.angle=Math.atan((g.y-f.y)/(g.x-f.x)),0>l.angle&&(l.angle+=Math.PI),l.distance=(g.x-f.x)*(g.x-f.x)+(g.y-f.y)*(g.y-f.y),l.index=c,m.push(l));
m.sort(function(b,c){
return b.angle<c.angle?-1:b.angle>c.angle?1:b.distance<c.distance?-1:b.distance>c.distance?1:0
});
m.unshift(m[m.length-1],{
x:f.x,y:f.y,index:e
});
e=2;
c=3;
for(d=b.length;
c<=d;
c++){
for(;
0>=this._pointsCW(m[e-1],m[e],m[c]);
)e--;
e++;
f=m[c];
m[c]=m[e];
m[e]=f
}d=[];
for(c=0;
c<=e;
c++)d[c]=b[m[c].index];
return d
},
_pointsCW:function(b,c,d){
return(c.x-b.x)*(d.y-b.y)-(c.y-b.y)*(d.x-b.x)
}
});
Box2D.Common.b2Settings.b2_maxTranslation=10;
Box2D.Common.b2Settings.b2_maxTranslationSquared=100;
Box2D.Common.b2Settings.b2_velocityThreshold=1
});
ig.baked=!0;

ig.module("plugins.box2d.entity").requires("impact.entity","plugins.box2d.game").defines(function(){
ig.Box2DEntity=ig.Entity.extend({
body:null,angle:0,box2dType:null,dynamicType:null,density:null,friction:null,restitution:null,rotate:0,previousBodyPosition:{
x:0,y:0
},previousBodyAngle:0,slowTime:0,init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
ig.global.wm||this.createBody();
0<this.rotate&&(this.angle=this.rotate*Math.PI/180)
},createBody:function(){
if(this.body){
var b=this.body.GetPosition();

this.pos={
x:b.x/Box2D.SCALE-this.size.x/2,y:b.y/Box2D.SCALE-this.size.y/2
}
}b=new Box2D.Dynamics.b2BodyDef;
b.position=new Box2D.Common.Math.b2Vec2((this.pos.x+this.size.x/2)*Box2D.SCALE,(this.pos.y+this.size.y/2)*Box2D.SCALE);
this.previousBodyPosition={
x:b.position.x,y:b.position.y
};
this.rotate&&(b.angle=this.rotate*Math.PI/180);
this.previousBodyAngle=b.angle;
null==this.dynamicType||0==this.dynamicType?b.type=Box2D.Dynamics.b2Body.b2_dynamicBody:1==this.dynamicType?b.type=Box2D.Dynamics.b2Body.b2_kinematicBody:
2==this.dynamicType&&(b.type=Box2D.Dynamics.b2Body.b2_staticBody);
this.body=ig.world.CreateBody(b);
null==this.body&&(ig.world.Step(),this.body=ig.world.CreateBody(b));
this.body.entity=this;
b=this.fixture=new Box2D.Dynamics.b2FixtureDef;
null==this.box2dType||0==this.box2dType?(b.shape=new Box2D.Collision.Shapes.b2PolygonShape,b.shape.SetAsBox(this.size.x/2*Box2D.SCALE,this.size.y/2*Box2D.SCALE)):1==this.box2dType?(b.shape=new Box2D.Collision.Shapes.b2CircleShape,b.shape.SetRadius(this.size.x/2*Box2D.SCALE)):
2==this.box2dType&&(b.shape=new Box2D.Collision.Shapes.b2PolygonShape,b.shape.SetAsArray(this.vertices,this.vertices.length));
this.density&&(b.density=this.density);
this.friction&&(b.friction=this.friction);
this.restitution&&(b.restitution=this.restitution);
this.body.CreateFixture(b);
this.body.SetUserData(this)
},update:function(){
var b=this.body.GetPosition();
this.previousBodyPosition={
x:this.pos.x,y:this.pos.y
};
this.pos={
x:b.x/Box2D.SCALE-this.size.x/2,y:b.y/Box2D.SCALE-this.size.y/2
};
this.previousBodyAngle=
this.angle;
this.angle=this.body.GetAngle().round(2);
this.currentAnim&&(this.currentAnim.update(),this.currentAnim.angle=this.angle);
if(0<this.tweens.length){
for(var b=[],c=0;
c<this.tweens.length;
c++)this.tweens[c].update(),this.tweens[c].complete||b.push(this.tweens[c]);
this.tweens=b
}
},beginContact:function(){

},endContact:function(){

},postSolve:function(){

},preSolve:function(){

},processCollisionQueues:function(){
for(var b in this.checkQueue){
var c=this.checkQueue[b];
0<this.entityContactCount[b]?this.check(c):
delete this.checkQueue[b]
}for(var d in this.collideQueue)for(b in this.collideQueue[d])c=this.collideQueue[d][b],this.collideWith(c,d),delete this.collideQueue[d][b]
},kill:function(){
this.body&&ig.game.queueDestroyBody(this.body);
this.parent()
},setScale:function(b,c){
this.parent(b,c);
null!=this.body&&this.scaleChange&&(ig.world.DestroyBody(this.body),this.createBody(),this.scaleChange=!1)
}
})
});
ig.baked=!0;

ig.module("game.entities.games.shadow").requires("impact.entity").defines(function(){
EntityShadow=ig.Entity.extend({
manager:null,image:null,ctx:null,isFallSet:!1,isFallDstAt:0,init:function(b,c,d){
this.parent(b,c,d);
this.zIndex=this.manager.manager.bin.zIndex-1;
ig.game.sortEntitiesDeferred();
this.ctx=ig.system.context;
this.size.x=this.image.width;
this.size.y=this.image.height
},draw:function(){
this.parent();
var b=3*this.size.y/4,c=1.08*this.manager.scale.x;
if(this.manager.killed)b=5,c=this.manager.scale.x;

else if(this.manager.isFall){
this.isFallSet||(this.isFallSet=!0,this.pos.y=this.manager.manager.bin.pos.y+this.manager.manager.bin.size.y-this.size.y*c,this.isFallDstAt=this.pos.y-this.manager.fallPosY);
var b=this.manager.manager.bin.pos.y+this.manager.manager.bin.size.y-this.manager.size.y-this.manager.fallPosY,d=this.manager.pos.y-this.manager.fallPosY,c=this.manager.scale.x*(1.08+-0.08*d/b),b=this.isFallDstAt*(1-d/b)
}this.pos.x=this.manager.pos.x+this.manager.size.x/2-this.size.x/2;
this.pos.y=
this.manager.pos.y+this.manager.size.y/2-this.size.y/2+b;
!this.manager.killed&&this.pos.y<this.manager.manager.bin.pos.y+this.manager.manager.bin.size.y-this.size.y*c&&(this.pos.y=this.manager.manager.bin.pos.y+this.manager.manager.bin.size.y-this.size.y*c);
this.manager.manager.bin.hideItemShadow||(this.ctx.save(),this.ctx.translate(this.pos.x-ig.game.screen.x+this.size.x/2,this.pos.y-ig.game.screen.y+this.size.y/2),this.ctx.scale(c,c),this.ctx.rotate(this.manager.body.GetAngle()),this.image.draw(-this.size.x/
2,-this.size.y/2),this.ctx.restore())
}
})
});
ig.baked=!0;

ig.module("game.entities.games.hit-ball").requires("impact.entity").defines(function(){
EntityHitBall=ig.Entity.extend({
type:ig.Entity.TYPE.A,manager:null,init:function(b,c,d){
this.parent(b,c,d);
this.zIndex=this.manager.zIndex;
ig.game.sortEntitiesDeferred();
b=this.manager.image.width;
c=this.manager.image.height;
this.size.x=b;
this.size.y=b;
this.size.x<c&&(this.size.x=c,this.size.y=c)
},update:function(){
this.parent();
this.pos.x=this.manager.pos.x+this.manager.size.x/2-this.size.x/2;
this.pos.y=this.manager.pos.y+
this.manager.size.y/2-this.size.y/2
},draw:function(){
this.parent()
},clicked:function(){
this.manager.clicked()
}
})
});
ig.baked=!0;

ig.module("game.entities.games.ball").requires("plugins.box2d.entity","game.entities.games.shadow","game.entities.games.hit-ball").defines(function(){
EntityBall=ig.Box2DEntity.extend({
name:"ball",box2dType:1,dynamicType:0,density:5,friction:0,restitution:0.3,size:{
x:80,y:80
},scale:{
x:1,y:1
},ctx:null,type:ig.Entity.TYPE.NONE,isThrowed:!1,fixedPos:null,clickPos:null,isClicked:!1,clickTime:0,isReady:!0,isFall:!1,originalPos:null,ctx:null,killed:!1,isNextLevel:!1,isSetAngle:!0,shadowImage:null,shadow:null,
fallPosY:0,hitBall:null,hitGroundSound:"",isDoKill:!1,isFastScale:!1,fastScaleY:0,limitAngle:!1,beginScaleDown:!1,oldScale:1,init:function(b,c,d){
this.size.x=this.image.width;
this.size.y=this.image.height;
this.parent(b,c,d);
this.pos.x=ig.responsive.halfWidth-this.size.x/2+ig.game.screen.x;
this.pos.y=ig.responsive.halfHeight+480-this.size.y-20+ig.game.screen.y;
this.ctx=ig.system.context;
this.speed=220;
this.originalPos={

};
this.originalPos.x=this.pos.x;
this.originalPos.y=this.pos.y;
this.ctx=ig.system.context;

this.zIndex=this.manager.bin.zIndex+1;
ig.game.sortEntitiesDeferred();
this.shadow=ig.game.spawnEntity(EntityShadow,0,0,{
manager:this,image:this.shadowImage
});
this.hitBall=ig.game.spawnEntity(EntityHitBall,0,0,{
manager:this
})
},draw:function(){
this.parent();
this.manager.bin.isItemIn||(this.ctx.save(),this.ctx.translate(this.pos.x-ig.game.screen.x+this.size.x/2,this.pos.y-ig.game.screen.y+this.size.y/2),this.ctx.scale(this.scale.x,this.scale.y),this.ctx.rotate(this.body.GetAngle()),this.image.draw(-this.size.x/
this.scale.x/2,-this.size.y/this.scale.x/2),this.ctx.restore())
},update:function(){
this.parent();
this.isDoKill&&(this.isDoKill=!1,this.kill());
this.isReset&&this.reset();
if(!this.killed){
if(this.isSetAngle){
var b=2*Math.random()*Math.PI;
this.limitAngle&&(b>Math.PI?b<Math.PI+0.75*Math.PI&&(b=Math.PI+0.75*Math.PI):b>0.25*Math.PI&&(b=0.25*Math.PI));
this.body.SetAngle(b);
this.isSetAngle=!1
}!this.killed&&this.isFall&&(!this.manager.isGameOver&&!this.manager.bin.isItemIn&&this.pos.y+this.size.y/2>this.manager.bin.pos.y+
this.manager.bin.size.y)&&(this.body.SetAngularVelocity(0),this.body.SetLinearVelocity(new Box2D.Common.Math.b2Vec2(0,0)),this.killed=!0,ig.world.DestroyBody(this.body),this.tween({

},1,{
onComplete:function(){
this.manager.fail()
}.bind(this)
}).start(),ig.game.playSfx(this.hitGroundSound));
this.isThrowed?0<this.body.m_linearVelocity.y&&(this.isFall||(this.fallPosY=this.pos.y),this.isFall=!0,this.manager.bin.isNotEvenReachAboveBin||(this.zIndex=this.manager.bin.zIndex-1),ig.game.sortEntitiesDeferred()):
this.body.SetAwake(!1);
if(this.isClicked&&ig.input.released("click")){
if(1.4<ig.system.clock.delta()-this.clickTime)return;
this.isReady=this.isClicked=!1;
var b=ig.game.io.getClickPos(),c=b.y-this.clickPos.y;
if(-100<c){
this.isReady=!0;
return
}b=b.x-this.clickPos.x;
30>Math.abs(b)&&(b=0);
var d,e;
e=this.speed+2*(this.manager.arena.mapHeight-this.manager.arena.mapOriHeight)*Box2D.SCALE;
d=this.speed;
0==b?(d=0,e=-e):(c=Math.atan(c/b),e=-Math.abs(e*Math.sin(c)),d=0.5*d*Math.cos(c),d=0>b?-d:d);
b=new Box2D.Common.Math.b2Vec2(d,
e);
this.body.SetAwake(!0);
this.body.SetLinearVelocity(b);
this.body.SetAngularVelocity(0.15*d);
this.isThrowed=!0;
ig.game.playSfx("swoosh");
this.manager.tutorial&&(this.manager.tutorial.kill(),this.manager.tutorial=null,ig.game.save("showTutorial",!1));
this.hitBall&&(this.hitBall.kill(),this.hitBall=null)
}if(this.isThrowed&&!this.isFall){
e=0;
e=3*(this.originalPos.y-this.manager.bin.pos.y)/4;
if(this.originalPos.y-this.pos.y<e){
this.isFastScale=!1;
b=1;
d=this.originalPos.y;
var c=this.originalPos.y-e,f=
this.pos.y;
e=b+(f-d)*(0.725-b)/(c-d);
1<e&&(e=this.oldScale);
e>this.oldScale&&(e+=this.oldScale-e)
}else this.isFastScale||(this.fastScaleY=this.pos.y),this.isFastScale=!0,b=0.725,e=0.7,d=this.image.width,this.image.height>d&&(d=this.image.height),296<e*d&&(e=296/d),this.pos.y<this.manager.bin.pos.y||(d=this.fastScaleY,c=this.manager.bin.pos.y,f=this.pos.y,e=b+(f-d)*(e-b)/(c-d),e>this.oldScale&&(e-=Math.abs(this.oldScale-e)),this.oldScale=e);
this.scale.x=e;
this.scale.y=e;
b=this.body.GetLinearVelocity();

d=this.body.GetAngle();
c=this.body.GetAngularVelocity();
ig.world.DestroyBody(this.body);
this.setScale(e,e);
this.size.x=this.image.width*e;
this.size.y=this.image.height*e;
this.createBody();
this.body.SetAngle(d);
this.body.SetLinearVelocity(b);
this.body.SetAngularVelocity(c)
}this.isThrowed||(this.pos.x=ig.responsive.halfWidth-this.size.x/2+ig.game.screen.x,this.pos.y=ig.responsive.halfHeight+480-this.size.y-20+ig.game.screen.y,b=new Box2D.Common.Math.b2Vec2((this.pos.x+this.size.x/2)*Box2D.SCALE,(this.pos.y+
this.size.y/2)*Box2D.SCALE),this.body.SetPosition(b))
}
},clicked:function(){
this.isReady&&(this.fixedPos=this.body.GetPosition(),this.clickPos=JSON.parse(JSON.stringify(ig.game.io.getClickPos())),this.isClicked=!0,this.clickTime=ig.system.clock.delta(),this.manager.bin.isItemIn=!1,this.manager.bin.hideItemShadow=!1)
},doResetSameLevel:function(){
this.isReset=!0;
this.isNextLevel=!1
},doResetNextLevel:function(){
this.isNextLevel=this.isReset=!0
},reset:function(){
this.doKill()
},doKill:function(){
this.isDoKill=
!0
},kill:function(){
ig.world.DestroyBody(this.body);
this.shadow.kill();
this.parent();
this.isNextLevel?this.manager.nextLevel():this.manager.doSpawnNewItem();
this.manager.bin.isItemIn=!1;
this.manager.bin.hideItemShadow=!1
}
})
});
ig.baked=!0;

ig.module("game.entities.games.bin-part").requires("plugins.box2d.entity").defines(function(){
EntityBinPart=ig.Box2DEntity.extend({
box2dType:0,dynamicType:1,density:5,friction:0,restitution:0.3,size:{
x:0,y:0
},scale:{
x:1,y:1
},ctx:null,binOffset:{
x:0,y:0
},manager:null,isDoActivate:!1,isDoDeactivate:!1,isActive:!1,init:function(b,c,d){
this.parent(b,c,d)
},draw:function(){
this.parent();
ig.system.context.save();
ig.system.context.fillRect(this.pos.x-ig.game.screen.x,this.pos.y-ig.game.screen.y,this.size.x,
this.size.y);
ig.system.context.restore()
},update:function(){
this.parent();
this.pos.x=this.manager.pos.x+this.binOffset.x;
this.pos.y=this.manager.pos.y+this.binOffset.y;
var b=new Box2D.Common.Math.b2Vec2((this.pos.x+this.size.x/2)*Box2D.SCALE,(this.pos.y+this.size.y/2)*Box2D.SCALE);
this.body.SetPosition(b);
this.isDoActivate&&(this.isDoActivate=!1,this.body.SetActive(!0),this.isActive=!0);
this.isDoDeactivate&&(this.isDoDeactivate=!1,this.body.SetActive(!1),this.isActive=!1)
},activate:function(){
this.isDoActivate=
!0
},deactivate:function(){
this.isDoDeactivate=!0
}
})
});
ig.baked=!0;
ig.module("game.entities.games.bin-lid").requires("impact.entity").defines(function(){
EntityBinLid=ig.Entity.extend({
image:new ig.Image("media/graphics/games/paper-bag-bg.png"),manager:null,init:function(b,c,d){
this.parent(b,c,d);
this.zIndex=this.manager.zIndex-2;
ig.game.sortEntitiesDeferred()
},draw:function(){
this.parent();
this.manager.animDone&&this.image.draw(this.pos.x,this.pos.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.games.bin-part-circle").requires("game.entities.games.bin-part").defines(function(){
EntityBinPartCircle=EntityBinPart.extend({
box2dType:1
})
});
ig.baked=!0;

ig.module("game.entities.games.bin").requires("impact.entity","game.entities.games.bin-part","game.entities.games.bin-lid","game.entities.games.bin-part-circle").defines(function(){
EntityBin=ig.Entity.extend({
manager:null,isContacted:!1,pos:{
x:0,y:0
},size:{
x:0,y:0
},mSpeed:0,mMoveDir:1,mRadius:{
x:0,y:0
},mAngularSpeed:0,mAngle:0,mZigZagBoundary:{
min:0,max:0
},mZigZagMoveDir:1,mPoint1:{

},mPoint2:{

},currentPattern:0,isItemIn:!1,hideItemShadow:!1,image:new ig.Image("media/graphics/games/paper-bag-fg.png"),
binLid:null,isMovingNextLevel:!1,animDone:!1,isIdleAnim:!0,isOpeningAnim:!1,sfx:["item1","item2","item3","item4","item5"],tmpSfx:[],sfxIndex:0,lastHitId:-1,isNotEvenReachAboveBin:!1,init:function(b,c,d){
this.parent(b,c,d);
b=414/242;
this.isIdleAnim=!1;
this.animDone=this.isOpeningAnim=!0;
this.tween({

},0.1,{
onComplete:function(){
this.manager.resetLevel()
}.bind(this)
});
this.size.x=336;
this.size.y=414;
this.pos.x=ig.responsive.halfWidth-this.size.x/2+ig.game.screen.x;
this.pos.y=ig.responsive.halfHeight-
this.size.y/2+ig.game.screen.y;
this.binLeft=ig.game.spawnEntity(EntityBinPart,0,0,{
size:{
x:20,y:404
},binOffset:{
x:0,y:10
},manager:this
});
this.binLeftCircle=ig.game.spawnEntity(EntityBinPartCircle,0,0,{
size:{
x:20,y:20
},binOffset:{
x:0,y:0
},manager:this
});
this.binRight=ig.game.spawnEntity(EntityBinPart,0,0,{
size:{
x:20,y:404
},binOffset:{
x:316,y:10
},manager:this
});
this.binRightCircle=ig.game.spawnEntity(EntityBinPartCircle,0,0,{
size:{
x:20,y:20
},binOffset:{
x:316,y:0
},manager:this
});
this.binCenter=ig.game.spawnEntity(EntityBinPart,
0,0,{
size:{
x:296,y:414-20*b
},binOffset:{
x:20,y:20*b
},manager:this,restitution:0
});
this.binBottom=ig.game.spawnEntity(EntityBinPart,0,0,{
size:{
x:296,y:414-170*b
},binOffset:{
x:20,y:170*b
},manager:this
});
this.setSideContact(this.binLeft);
this.setSideContact(this.binLeftCircle);
this.setSideContact(this.binRight);
this.setSideContact(this.binRightCircle);
this.setCenterContact(this.binCenter);
this.setBottomContact(this.binBottom);
this.zIndex=this.manager.zIndex+4;
ig.game.sortEntitiesDeferred();
this.binLid=
ig.game.spawnEntity(EntityBinLid,0,0,{
manager:this
})
},draw:function(){
this.parent();
this.image.draw(this.pos.x-ig.game.screen.x,this.pos.y+this.size.y-this.image.height+40-ig.game.screen.y)
},update:function(){
this.parent();
this.binLid.pos.x=this.pos.x-ig.game.screen.x;
this.binLid.pos.y=this.pos.y+this.size.y-this.image.height+40-this.binLid.image.height-ig.game.screen.y;
if(!this.manager.isGameOver&&!ig.game.box2dPaused&&(!this.isNotEvenReachAboveBin&&this.manager.ball.isFall&&this.manager.ball.fallPosY>
this.pos.y&&(this.isNotEvenReachAboveBin=!0,this.manager.ball.zIndex=this.zIndex+1,ig.game.sortEntitiesDeferred()),!this.isNotEvenReachAboveBin&&(null!=this.manager.ball&&!this.manager.ball.isFall?(this.binLeft.deactivate(),this.binLeftCircle.deactivate(),this.binRight.deactivate(),this.binRightCircle.deactivate(),this.binCenter.deactivate(),this.binBottom.deactivate()):this.isContacted||(this.binLeft.activate(),this.binLeftCircle.activate(),this.binRight.activate(),this.binRightCircle.activate(),
this.binCenter.activate(),this.binBottom.activate()),!this.isMovingNextLevel)))if(2==this.currentPattern){
this.pos.y+=this.mSpeed*ig.system.tick*this.mMoveDir;
var b=this.manager.arena.getY(this.pos.x-ig.game.screen.x-(this.manager.arena.posX+this.manager.arena.mapWidth/2))+ig.game.screen.y,c=this.manager.arena.posY+this.manager.arena.mapHeight-this.size.y+ig.game.screen.y;
if(1==this.mMoveDir&&this.pos.y>c||-1==this.mMoveDir&&this.pos.y<b)this.mMoveDir*=-1
}else if(3==this.currentPattern){
if(this.pos.x+=
this.mSpeed*ig.system.tick*this.mMoveDir,c=this.manager.arena.getX(this.manager.arena.posY+this.manager.arena.mapHeight-this.pos.y+ig.game.screen.y),b=this.manager.arena.posX+this.manager.arena.mapWidth/2-c+ig.game.screen.x,c=this.manager.arena.posX+this.manager.arena.mapWidth/2+c-this.size.x+ig.game.screen.x,1==this.mMoveDir&&this.pos.x>c||-1==this.mMoveDir&&this.pos.x<b)this.mMoveDir*=-1
}else if(4==this.currentPattern){
if(b=ig.system.width/2+ig.game.screen.x,c=ig.system.height/2+ig.game.screen.y,
this.mAngle+=this.mAngularSpeed*ig.system.tick*this.mMoveDir,this.pos.x=b-this.mRadius.x*Math.cos(this.mAngle)-this.size.x/2,this.pos.y=c+this.mRadius.y*Math.sin(this.mAngle),1==this.mMoveDir&&0<this.mAngle||-1==this.mMoveDir&&this.mAngle<-Math.PI)this.mMoveDir*=-1
}else if(5==this.currentPattern){
this.pos.y+=this.mSpeed*ig.system.tick*this.mMoveDir;
b=this.manager.arena.getY(this.pos.x-ig.game.screen.x-(this.manager.arena.posX+this.manager.arena.mapWidth/2))+ig.game.screen.y;
c=this.manager.arena.posY+
this.manager.arena.mapHeight-this.size.y+ig.game.screen.y;
if(1==this.mMoveDir&&this.pos.y>c||-1==this.mMoveDir&&this.pos.y<b)this.mMoveDir*=-1;
this.pos.x+=this.mSpeed*ig.system.tick*this.mZigZagMoveDir;
if(1==this.mZigZagMoveDir&&this.pos.x>this.mZigZagBoundary.max||-1==this.mZigZagMoveDir&&this.pos.x<this.mZigZagBoundary.min)this.mZigZagMoveDir*=-1
}else if(6==this.currentPattern){
if(this.pos.x+=this.mSpeed*ig.system.tick*this.mMoveDir,c=this.manager.arena.getX(this.manager.arena.posY+this.manager.arena.mapHeight-
this.pos.y+ig.game.screen.y),b=this.manager.arena.posX+this.manager.arena.mapWidth/2-c+ig.game.screen.x,c=this.manager.arena.posX+this.manager.arena.mapWidth/2+c-this.size.x+ig.game.screen.x,1==this.mMoveDir&&this.pos.x>c||-1==this.mMoveDir&&this.pos.x<b)this.mMoveDir*=-1
}else if(7==this.currentPattern||8==this.currentPattern){
b=this.manager.arena.posX+this.manager.arena.mapWidth/2+ig.game.screen.x;
c=this.manager.arena.posY+this.manager.arena.mapHeight/2+ig.game.screen.y;
this.mAngle+=this.mAngularSpeed*
ig.system.tick*this.mMoveDir;
var d=this.mRadius.x;
8==this.currentPattern&&(d=this.mRadius.x-this.size.x,d+=Math.cos(2*this.mAngle)*this.size.x);
this.pos.x=b-Math.sin(this.mAngle)*d-this.size.x/2;
this.pos.y=c+Math.cos(this.mAngle)*d-this.size.y/2
}else if(9==this.currentPattern&&(this.pos.x+=this.mSpeed.x*ig.system.tick*this.mMoveDir.x,this.pos.y+=this.mSpeed.y*ig.system.tick*this.mMoveDir.y,1==this.mMoveDir.x&&this.pos.x>this.mPoint2.x||-1==this.mMoveDir.x&&this.pos.x<this.mPoint2.x))this.mMoveDir.x*=
-1,this.mMoveDir.y*=-1,c=this.mPoint2.x,this.mPoint2.x=this.mPoint1.x,this.mPoint1.x=c
},setSideContact:function(b){
var c=this;
b.beginContact=function(b){
"ball"===b.name&&b.isFall&&!c.isItemIn&&(c.isContacted=!0,c.playSfx(this.id))
}.bind(b)
},setCenterContact:function(b){
var c=this;
b.beginContact=function(b){
"ball"===b.name&&b.isFall&&!c.isItemIn&&(c.hideItemShadow=!0,c.isContacted=!0,c.binCenter.deactivate(),c.playSfx(this.id))
}.bind(b);
b.preSolve=function(b,c){
"ball"===b.name&&c.SetEnabled(!1)
}
},
setBottomContact:function(b){
var c=this;
b.beginContact=function(b){
!c.isItemIn&&"ball"===b.name&&b.isFall&&!c.isItemIn&&(c.isItemIn=!0,c.manager.addScore(),setTimeout(function(){
b.doResetNextLevel();
c.reset()
},1E3),ig.game.playSfx("ding"))
}.bind(b)
},reset:function(){
this.isContacted=!1;
this.binLeft.deactivate();
this.binLeftCircle.deactivate();
this.binRight.deactivate();
this.binRightCircle.deactivate();
this.binCenter.deactivate();
this.binBottom.deactivate();
this.lastHitId=-1;
this.isNotEvenReachAboveBin=
!1
},playSfx:function(b){
this.lastHitId!=b&&(this.lastHitId=b,0==this.tmpSfx.length&&(this.tmpSfx=JSON.parse(JSON.stringify(this.sfx))),this.sfxIndex=Math.floor(Math.random()*this.tmpSfx.length),b=this.tmpSfx[this.sfxIndex],this.tmpSfx.splice(this.sfxIndex,1),ig.game.playSfx(b))
},moveTo:function(b,c,d){
this.isMovingNextLevel=!0;
this.tween({
pos:{
x:b,y:c
}
},1,{
easing:ig.Tween.Easing.Quadratic.EaseInOut,onComplete:function(){
this.isMovingNextLevel=!1;
d&&d()
}.bind(this)
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.games.arena-size").requires("impact.entity").defines(function(){
EntityArenaSize=ig.Entity.extend({
mapOriWidth:1100,mapOriHeight:550,mapWidth:1100,mapHeight:550,posX:0,posY:0,ctx:null,ballSize:120,manager:null,init:function(b,c,d){
this.parent(b,c,d);
this.ctx=ig.system.context;
this.posX=ig.responsive.halfWidth-this.mapWidth/2;
this.posY=ig.responsive.halfHeight-this.mapHeight+150;
this.zIndex=this.manager.zIndex+1;
ig.game.sortEntitiesDeferred()
},draw:function(){
this.parent();

this.ctx.save();
this.ctx.strokeStyle="rgba(0,255,0,1)";
this.ctx.beginPath();
this.mapWidth=ig.responsive.width>this.mapOriWidth?this.mapOriWidth:ig.responsive.width;
this.posX=ig.responsive.halfWidth-this.mapWidth/2;
this.posY=ig.responsive.halfHeight-this.mapHeight+150;
this.ctx.rect(this.posX,this.posY,this.mapWidth,this.mapHeight);
this.ctx.moveTo(this.posX,this.posY+this.mapHeight);
for(var b=this.mapWidth/20,c=0,d=0;
20>=d;
d++){
var c=this.posX+d*b,e=c-ig.responsive.halfWidth,e=this.getY(e);
this.ctx.lineTo(c,
e)
}this.ctx.closePath();
this.ctx.beginPath();
this.ctx.fillStyle="rgba(0,0,255,1)";
for(d=0;
20>=d;
d++)c=this.posX+d*b,e=c-ig.responsive.halfWidth,this.getY(e),this.ctx.arc(c,this.posY+this.mapHeight,4,0,2*Math.PI);
this.ctx.restore()
},getY:function(b){
b=this.mapHeight*Math.sin(Math.acos(b/(this.mapWidth/2)))-this.ballSize;
b=this.posY+this.mapHeight-b;
b>this.posY+this.mapHeight&&(b=this.posY+this.mapHeight);
return b
},getX:function(b){
var c=this.mapWidth/2;
b=(b+this.ballSize)/this.mapHeight;
1<b&&(b=1);

c*=Math.cos(Math.asin(b));
return Math.abs(c)
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-hover-clicked").requires("impact.entity","game.entities.buttons.button").defines(function(){
EntityButtonHoverClicked=EntityButton.extend({
btnId:"",manager:null,image:null,disabledImage:null,context:null,align:"CENTER",visible:!1,scale:0,autoShow:!0,autoShowCountDown:0,autoShowDoCount:!1,centerDst:{
x:0,y:0
},isPopUp:!1,oldZIndex:-1,pressed:!1,disabled:!1,forceDisabled:!1,parentOffset:{
x:0,y:0
},targetScale:1,tweening:!1,anchor:"top-left",initSize:{

},initPos:{

},
setAnchor:!0,clickable:!0,isClicking:!1,tweenIn:null,alpha:1,init:function(b,c,d){
this.parent(b,c,d);
this.btnId=d.btnId;
this.manager=d.manager;
this.size.x=this.image.width;
this.size.y=this.image.height;
this.initSize.x=this.size.x;
this.initSize.y=this.size.y;
this.initPos.x=this.pos.x;
this.initPos.y=this.pos.y;
this.setAlign();
this.parentOffset.x=this.manager.pos.x-this.pos.x;
this.parentOffset.y=this.manager.pos.y-this.pos.y;
this.context=ig.system.context;
this.oldZIndex=this.zIndex=this.manager.zIndex+
1;
this.autoShow?this.autoShowDoCount=!0:this.zIndex=-1;
ig.game.sortEntitiesDeferred();
this.targetScale=ig.game.tmpScale
},setAlign:function(){
switch(this.align){
case "CENTER":this.pos.x-=this.getWidth()/2;
this.pos.y-=this.getHeight()/2;
break;
case "TOP_RIGHT":this.pos.x-=this.getWidth();
break;
case "TOP_MIDDLE":this.pos.x-=this.getWidth()/2;
break;
case "CENTER_RIGHT":this.pos.x-=this.getWidth();
this.pos.y-=this.getHeight()/2;
break;
case "CENTER_LEFT":this.pos.y-=this.getHeight()/2
}"function"==typeof this.manager.getCenter&&
(this.centerDst.x=this.pos.x+this.size.x/2-this.manager.getCenter().x,this.centerDst.y=this.pos.y+this.size.y/2-this.manager.getCenter().y,this.isPopUp=!0)
},checkRelease:function(){
ig.input.released("click")&&(this.targetScale=ig.game.tmpScale)
},clicked:function(){
this.clickable&&!this.disabled&&(this.targetScale=0.85*ig.game.tmpScale,!this.pressed&&this.visible&&(this.pressed=!0))
},clicking:function(){
this.isClicking=!0
},released:function(){
if(this.pressed&&(this.pressed=this.isClicking=!1,this.targetScale=
ig.game.tmpScale,this.visible&&"function"===typeof this.manager.onButtonReleased))this.manager.onButtonReleased(this.btnId)
},over:function(){

},leave:function(){

},draw:function(){
this.visible||(this.autoShowDoCount&&this.autoShowCountDown++,this.autoShow&&5<this.autoShowCountDown&&(this.show(),this.autoShowCountDown=0,this.autoShowDoCount=!1),this.doShow&&(this.doShow=!1,this.showing()));
if(this.visible){
this.parent();
this.size.x=this.initSize.x*ig.game.tmpScale;
this.size.y=this.initSize.y*ig.game.tmpScale;

if(this.setAnchor){
var b=ig.responsive.toAnchor(this.initPos.x*ig.game.tmpScale,this.initPos.y*ig.game.tmpScale,this.anchor);
this.pos.x=b.x+ig.game.screen.x;
this.pos.y=b.y+ig.game.screen.y
}else this.pos.x=this.initPos.x+ig.game.screen.x,this.pos.y=this.initPos.y+ig.game.screen.y;
this.setAlign();
this.context.save();
this.context.globalAlpha=this.alpha;
this.context.scale(this.scale,this.scale);
b=this.image;
this.disabled&&null!=this.disabledImage&&(b=this.disabledImage);
if(this.isPopUp){
var c=(this.pos.x-
ig.game.screen.x+0.5*b.width*(ig.game.tmpScale-this.scale))/this.scale,d=(this.pos.y-ig.game.screen.y+0.5*b.height*(ig.game.tmpScale-this.scale))/this.scale,c=c-this.centerDst.x*(ig.game.tmpScale-this.manager.scale)/this.scale,d=d-this.centerDst.y*(ig.game.tmpScale-this.manager.scale)/this.scale;
b.drawImage(0,0,b.width,b.height,c,d,b.width,b.height)
}else b.drawImage(0,0,b.width,b.height,(this.pos.x-ig.game.screen.x+0.5*b.width*(ig.game.tmpScale-this.scale))/this.scale,(this.pos.y-ig.game.screen.y+
0.5*b.height*(ig.game.tmpScale-this.scale))/this.scale,b.width,b.height);
this.context.restore();
this.checkRelease();
this.tweening||(this.scale+=(this.targetScale-this.scale)/5);
this.isClicking||(this.targetScale=ig.game.tmpScale)
}
},setImage:function(b){
this.image=b
},hide:function(b){
this.visible&&(this.disabled=this.tweening=!0,this.tween({
scale:0
},0.5,{
easing:ig.Tween.Easing.Exponential.EaseIn,onComplete:function(){
this.tweening=this.visible=!1;
this.zIndex=-1;
b&&b();
ig.game.sortEntitiesDeferred()
}.bind(this)
}).start())
},
show:function(b){
this.visible||(this.doShow=!0,this.showCallback=b)
},showing:function(){
this.scale=0.01;
this.targetScale=ig.game.tmpScale;
this.zIndex=this.oldZIndex;
this.tweening=this.visible=!0;
var b=this.showCallback;
ig.game.sortEntitiesDeferred();
this.tweenIn=this.tween({
scale:ig.game.tmpScale
},0.5,{
easing:ig.Tween.Easing.Exponential.EaseOut,onComplete:function(){
this.tweening=!1;
b&&b()
}.bind(this)
});
this.tweenIn.start()
},updatePosition:function(){
this.initPos.x=this.manager.pos.x-this.parentOffset.x;

this.initPos.y=this.manager.pos.y-this.parentOffset.y
},getWidth:function(){
return this.image.width*ig.game.tmpScale
},getHeight:function(){
return this.image.height*ig.game.tmpScale
},fastShow:function(){
this.zIndex=this.oldZIndex;
ig.game.sortEntitiesDeferred();
this.visible=!0
},fastHide:function(){
this.zIndex=-1;
ig.game.sortEntitiesDeferred();
this.visible=!1
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-hover-clicked-text").requires("game.entities.buttons.button-hover-clicked").defines(function(){
EntityButtonHoverClickedText=EntityButtonHoverClicked.extend({
imageEnabled:null,imageDisabled:null,text:"",font:37,alternativeFontSize:[],textColor:"#fff7be",textColorEnabled:"#fff7be",textColorDisabled:"#fff7be",padding:0,init:function(b,c,d){
null==d.image&&(d.image=d.imageEnabled);
this.parent(b,c,d);
null==this.imageEnabled&&(this.imageEnabled=this.image);
null==this.imageDisabled&&
(this.imageDisabled=this.image);
this.textColor=this.textColorEnabled;
this.setText(this.text)
},draw:function(){
this.disabled?(null!=this.imageDisabled&&(this.image=this.imageDisabled),this.textColor=this.textColorDisabled):(this.image=this.imageEnabled,this.textColor=this.textColorEnabled);
this.parent();
this.ctx.save();
this.ctx.globalAlpha=this.alpha;
this.ctx.scale(this.scale,this.scale);
this.ctx.font=this.font+"px nexabold,sans-serif";
this.ctx.fillStyle=this.textColor;
this.ctx.textAlign="center";

this.ctx.textBaseline="middle";
if(0<this.text.indexOf("\n"))for(var b=this.text.split("\n"),c=(this.size.y-b.length*this.font)/(b.length+1),d=0;
d<b.length;
d++)this.ctx.fillText(b[d],(this.pos.x-ig.game.screen.x+this.size.x/2)/this.scale,(this.pos.y-ig.game.screen.y+(d*this.font+c*(d+1)+this.font/2)+2)/this.scale);
else this.ctx.fillText(this.text,(this.pos.x-ig.game.screen.x+this.size.x/2)/this.scale,(this.pos.y-ig.game.screen.y+this.size.y/2+5)/this.scale);
this.ctx.restore()
},setText:function(b){
this.text=
b;
b=[];
for(var c=0;
c<this.text.length;
c++)" "==this.text[c]&&b.push(c);
this.ctx=ig.system.context;
c=this.size.x;
0!=this.padding&&(c-=2*this.padding);
this.ctx.font=this.font+"px nexabold,sans-serif";
var d=ig.game.measureText(this.ctx,this.text,this.font);
if(d.x>c)for(0<b.length&&(b=b[parseInt(b.length/2)],this.text=ig.game.replaceStringAt(this.text,b,"\n"),d=ig.game.measureText(this.ctx,this.text,this.font));
d.x>c&&0<this.alternativeFontSize.length;
)this.font=this.alternativeFontSize.shift(),this.ctx.font=
this.font+"px nexabold,sans-serif",d=ig.game.measureText(this.ctx,this.text,this.font)
}
})
});
ig.baked=!0;

ig.module("game.entities.games.popup-game-over").requires("impact.entity","game.entities.buttons.button-hover-clicked-text").defines(function(){
EntityPopupGameOver=ig.Entity.extend({
collides:ig.Entity.COLLIDES.NEVER,type:ig.Entity.TYPE.A,bgPopup:new ig.Image("media/graphics/games/bg-popup.png"),imageButtonHome:new ig.Image("media/graphics/games/button-home.png"),imageButtonRestart:new ig.Image("media/graphics/games/button-restart.png"),bgScore:new ig.Image("media/graphics/games/bg-score.png"),bgBest:new ig.Image("media/graphics/games/bg-best.png"),
ctx:null,manager:null,alpha:0,visible:!1,offsetX:0,init:function(b,c,d){
this.parent(b,c,d);
this.ctx=ig.system.context;
this.pos.x=0;
this.pos.y=0;
this.zIndex=-1;
ig.game.sortEntitiesDeferred();
this.btnHome=ig.game.spawnEntity(EntityButtonHoverClicked,0,0,{
manager:this,image:this.imageButtonHome,btnId:"home",align:"TOP_LEFT",anchor:"center",setAnchor:!1,autoShow:!1
});
this.btnRestart=ig.game.spawnEntity(EntityButtonHoverClicked,0,0,{
manager:this,image:this.imageButtonRestart,btnId:"restart",align:"TOP_LEFT",
anchor:"center",setAnchor:!1,autoShow:!1
});
this.btnHome.alpha=this.alpha;
this.btnRestart.alpha=this.alpha
},draw:function(){
if(this.visible){
this.parent();
this.btnHome.alpha=this.alpha;
this.btnRestart.alpha=this.alpha;
this.ctx.save();
this.ctx.globalAlpha=this.alpha;
this.ctx.fillStyle="rgba(0,0,0,0.5)";
this.ctx.fillRect(0,0,this.size.x,this.size.y);
this.ctx.scale(ig.game.tmpScale,ig.game.tmpScale);
var b=ig.responsive.toAnchor(-this.bgPopup.width/2*ig.game.tmpScale,-this.bgPopup.height/2*ig.game.tmpScale,
"center");
this.bgPopup.draw(b.x/ig.game.tmpScale-this.offsetX,b.y/ig.game.tmpScale);
var c=_STRINGS.Game.GameOver;
this.ctx.font="90px nexabold,sans-serif";
this.ctx.fillStyle="#4f4f4f";
this.ctx.textAlign="center";
this.ctx.textBaseline="top";
var d=b.x+this.bgPopup.width/2*ig.game.tmpScale,e=b.y+37*ig.game.tmpScale;
this.ctx.fillText(c,d/ig.game.tmpScale-this.offsetX,e/ig.game.tmpScale);
e=b.y+152*ig.game.tmpScale;
this.ctx.fillStyle="#4f4f4f";
this.ctx.font="56px nexabold,arial";
this.ctx.textAlign="center";

this.ctx.textBaseline="top";
this.ctx.fillText(_STRINGS.Game.Score,d/ig.game.tmpScale-this.offsetX,e/ig.game.tmpScale);
this.bgScore.draw((b.x+340-159*ig.game.tmpScale)/ig.game.tmpScale-this.offsetX,(b.y+211*ig.game.tmpScale)/ig.game.tmpScale);
e=b.y+219*ig.game.tmpScale;
this.ctx.fillStyle="#ffffff";
this.ctx.font="80px nexabold,arial";
this.ctx.fillText(this.manager.score,d/ig.game.tmpScale-this.offsetX,e/ig.game.tmpScale);
e=b.y+321*ig.game.tmpScale;
this.ctx.fillStyle="#4f4f4f";
this.ctx.font="46px nexabold,arial";

this.ctx.fillText(_STRINGS.Game.Best,d/ig.game.tmpScale-this.offsetX,e/ig.game.tmpScale);
this.bgBest.draw((b.x+340-159*ig.game.tmpScale)/ig.game.tmpScale-this.offsetX,(b.y+371*ig.game.tmpScale)/ig.game.tmpScale);
e=b.y+390*ig.game.tmpScale;
this.ctx.fillStyle="#ffffff";
this.ctx.font="56px nexabold,arial";
this.ctx.fillText(ig.game.sessionData.bestScore,d/ig.game.tmpScale-this.offsetX,e/ig.game.tmpScale);
d=b.x+340-106-50*ig.game.tmpScale;
e=b.y+483*ig.game.tmpScale;
this.btnHome.initPos.x=d-this.offsetX;

this.btnHome.initPos.y=e;
d=b.x+340+50*ig.game.tmpScale;
this.btnRestart.initPos.x=d-this.offsetX;
this.btnRestart.initPos.y=e;
this.ctx.restore()
}
},update:function(){
this.visible&&(this.parent(),this.size.x=ig.responsive.width,this.size.y=ig.responsive.height)
},show:function(){
this.visible=!0;
this.zIndex=31;
this.btnHome.zIndex=this.zIndex+1;
this.btnHome.oldZIndex=this.zIndex+1;
this.btnHome.fastShow();
this.btnRestart.zIndex=this.zIndex+1;
this.btnRestart.oldZIndex=this.zIndex+1;
this.btnRestart.fastShow();

ig.game.sortEntitiesDeferred();
this.offsetX=ig.system.width/2+this.bgPopup.width/2;
this.tween({
alpha:1,offsetX:0
},0.3,{
easing:ig.Tween.Easing.Cubic.EaseIn,onComplete:function(){
ig.game.playSfx("popup")
}
}).start()
},hide:function(b){
this.tween({
alpha:0,offsetX:-ig.system.width/2-this.bgPopup.width/2
},0.3,{
easing:ig.Tween.Easing.Cubic.EaseIn,onComplete:function(){
this.zIndex=-1;
ig.game.sortEntitiesDeferred();
this.visible=!1;
this.btnHome.fastHide();
this.btnRestart.fastHide();
ig.game.playSfx("popup");

b&&b()
}.bind(this)
}).start()
},onButtonReleased:function(b){
switch(b){
case "home":this.hide(function(){
ig.game.director.jumpTo(LevelHome);
this.btnHome.clickable=!1
}.bind(this));
ig.game.playSfx("click");
break;
case "restart":this.hide(function(){
ig.game.director.reloadLevel();
this.btnRestart.clickable=!1
}.bind(this)),ig.game.playSfx("click")
}
}
})
});
ig.baked=!0;

ig.module("game.entities.games.items.apple").requires("game.entities.games.ball").defines(function(){
EntityApple=EntityBall.extend({
box2dType:0,image:new ig.Image("media/graphics/games/items/apple.png"),shadowImage:new ig.Image("media/graphics/games/items/apple-shadow.png"),hitGroundSound:"hitBook"
})
});
ig.baked=!0;

ig.module("game.entities.games.items.bread").requires("game.entities.games.ball").defines(function(){
EntityBread=EntityBall.extend({
box2dType:0,image:new ig.Image("media/graphics/games/items/bread.png"),shadowImage:new ig.Image("media/graphics/games/items/bread-shadow.png"),hitGroundSound:"hitBook"
})
});
ig.baked=!0;

ig.module("game.entities.games.items.canned-corn").requires("game.entities.games.ball").defines(function(){
EntityCannedCorn=EntityBall.extend({
box2dType:0,image:new ig.Image("media/graphics/games/items/canned-corn.png"),shadowImage:new ig.Image("media/graphics/games/items/canned-corn-shadow.png"),hitGroundSound:"hitMetal",limitAngle:!0
})
});
ig.baked=!0;

ig.module("game.entities.games.items.canned-tuna").requires("game.entities.games.ball").defines(function(){
EntityCannedTuna=EntityBall.extend({
box2dType:0,image:new ig.Image("media/graphics/games/items/canned-tuna.png"),shadowImage:new ig.Image("media/graphics/games/items/canned-tuna-shadow.png"),hitGroundSound:"hitMetal",limitAngle:!0
})
});
ig.baked=!0;

ig.module("game.entities.games.items.chinese-cabbage").requires("game.entities.games.ball").defines(function(){
EntityChineseCabbage=EntityBall.extend({
box2dType:0,image:new ig.Image("media/graphics/games/items/chinese-cabbage.png"),shadowImage:new ig.Image("media/graphics/games/items/chinese-cabbage-shadow.png"),hitGroundSound:"hitBook"
})
});
ig.baked=!0;

ig.module("game.entities.games.items.chocolate-bar").requires("game.entities.games.ball").defines(function(){
EntityChocolateBar=EntityBall.extend({
box2dType:0,image:new ig.Image("media/graphics/games/items/chocolate-bar.png"),shadowImage:new ig.Image("media/graphics/games/items/chocolate-bar-shadow.png"),hitGroundSound:"hitBook",limitAngle:!0
})
});
ig.baked=!0;

ig.module("game.entities.games.items.egg-carton").requires("game.entities.games.ball").defines(function(){
EntityEggCarton=EntityBall.extend({
box2dType:0,image:new ig.Image("media/graphics/games/items/egg-carton.png"),shadowImage:new ig.Image("media/graphics/games/items/egg-carton-shadow.png"),hitGroundSound:"hitBook"
})
});
ig.baked=!0;

ig.module("game.entities.games.items.milk").requires("game.entities.games.ball").defines(function(){
EntityMilk=EntityBall.extend({
box2dType:0,image:new ig.Image("media/graphics/games/items/milk.png"),shadowImage:new ig.Image("media/graphics/games/items/milk-shadow.png"),hitGroundSound:"hitBook",limitAngle:!0
})
});
ig.baked=!0;

ig.module("game.entities.games.items.water-bottle").requires("game.entities.games.ball").defines(function(){
EntityWaterBottle=EntityBall.extend({
box2dType:0,image:new ig.Image("media/graphics/games/items/water-bottle.png"),shadowImage:new ig.Image("media/graphics/games/items/water-bottle-shadow.png"),hitGroundSound:"hitPlastic",limitAngle:!0
})
});
ig.baked=!0;

ig.module("game.entities.games.score-text").requires("impact.entity").defines(function(){
EntityScoreText=ig.Entity.extend({
manager:null,ctx:null,bg:new ig.Image("media/graphics/games/game-score-bg.png"),init:function(b,c,d){
this.parent(b,c,d);
this.zIndex=this.manager.zIndex+6;
ig.game.sortEntitiesDeferred();
this.ctx=ig.system.context
},draw:function(){
this.parent();
var b=ig.responsive.toAnchor(0,30,"top");
this.bg.draw(b.x-136,b.y);
this.ctx.save();
this.ctx.fillStyle="#ffffff";
this.ctx.font="84px nexabold,arial";

this.ctx.textAlign="center";
this.ctx.textBaseline="middle";
this.ctx.fillText(this.manager.score,b.x,b.y+68);
this.ctx.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.games.hearth").requires("impact.entity").defines(function(){
EntityHearth=ig.Entity.extend({
image:new ig.Image("media/graphics/games/hearth.png"),bg:new ig.Image("media/graphics/games/life-score-bg.png"),mScale:1,ctx:null,manager:null,init:function(b,c,d){
this.parent(b,c,d);
this.ctx=ig.system.context;
this.size.x=this.image.width;
this.size.y=this.image.height;
this.zIndex=this.manager.zIndex+1;
ig.game.sortEntitiesDeferred()
},draw:function(){
this.parent();
this.ctx.save();
this.ctx.translate(this.pos.x+
this.size.x/2,this.pos.y+this.size.y/2);
this.ctx.scale(this.mScale,this.mScale);
this.bg.draw(this.pos.x-30,this.pos.y-52);
this.image.draw(-this.size.x/2,-this.size.y/2);
this.ctx.restore();
this.ctx.save();
this.ctx.fillStyle="#ffffff";
this.ctx.textAlign="left";
this.ctx.textBaseline="middle";
this.ctx.font="65px nexabold,arial";
this.ctx.fillText(this.manager.lives,this.pos.x+this.size.x+40,this.pos.y+this.size.y/2+10);
this.ctx.restore()
},hide:function(b){
this.tween({
mScale:0
},0.3,{
easing:ig.Tween.Easing.Exponential.EaseOut,
onComplete:function(){
b&&b()
}.bind(this)
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.games.finger").requires("impact.entity").defines(function(){
EntityFinger=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/games/hand.png",120,151),type:ig.Entity.TYPE.NONE,alpha:1,manager:null,delta:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.2,[0],!0);
this.addAnim("hover",0.2,[1],!0);
this.currentAnim=this.anims.idle;
this.size.x=this.animSheet.width;
this.size.y=this.animSheet.height;
this.pos.x=this.manager.ball.pos.x+this.manager.ball.size.x/
2-this.size.x/2+0.2*this.size.x;
this.pos.y=this.manager.ball.pos.y+this.manager.ball.size.y/2;
this.zIndex=this.manager.ball.zIndex+1;
ig.game.sortEntitiesDeferred();
this.tweensFinger()
},update:function(){
this.parent();
this.pos.y=this.manager.ball.pos.y+this.manager.ball.size.y/2-this.size.y/2-this.delta
},tweensFinger:function(){
this.delta=0;
this.tween({
delta:150
},0.5,{
onComplete:function(){
this.tween({

},0,{
onComplete:function(){
this.currentAnim=this.anims.hover
}.bind(this)
}).start();
this.tween({
currentAnim:{
alpha:0
}
},
0.5,{
onComplete:function(){
this.resetFinger()
}.bind(this)
}).start()
}.bind(this)
}).start()
},resetFinger:function(){
this.currentAnim=this.anims.idle;
this.currentAnim.alpha=1;
this.tweensFinger()
},kill:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("plugins.notification").requires("impact.entity").defines(function(){
EntityNotification=ig.Entity.extend({
checkAgainst:ig.Entity.TYPE.NONE,zIndex:30,size:new Vector2(0,0),scale:new Vector2(0,1),notifImage:new ig.Image("media/graphics/sprites/ui/notification.png"),alpha:0,parentEntity:null,isAnchorCenter:!0,delayTimer:null,text:"",delayedFunction:null,init:function(b,c,d){
this.parent(b,c,d);
this.size.x=this.notifImage.width;
this.size.y=this.notifImage.height;
this.isAnchorCenter&&this.anchorCenter();

if(0<this.parentEntity.notificationArr.length)for(b=0;
b<this.parentEntity.notificationArr.length;
b++)this.parentEntity.notificationArr[b].tweenMoveUp();
this.parentEntity.notificationArr.push(this);
this.tweenIn()
},anchorCenter:function(){
this.pos.x+=-0.5*this.notifImage.width;
this.pos.y+=-0.5*this.notifImage.height
},handleDelayTimer:function(){
this.delayTimer&&0<this.delayTimer.delta()&&(this.delayTimer=null,this.delayedFunction(),this.delayedFunction=null)
},tweenIn:function(){
this.tween({
alpha:1,
scale:{
x:1
}
},0.1,{
onComplete:function(){
this.delayTimer=new ig.Timer(1);
this.delayedFunction=this.tweenFadeOut
}.bind(this)
}).start()
},tweenFadeOut:function(){
this.tween({
alpha:0
},0.5,{
onComplete:function(){
this.kill();
this.parentEntity.notificationArr.shift()
}.bind(this)
}).start()
},tweenMoveUp:function(){
this.tween({
pos:{
y:this.pos.y-1.2*this.notifImage.height
}
},0.1).start()
},draw:function(){
this.parent();
var b=ig.system.context;
b.save();
b.globalAlpha=this.alpha;
b.translate(this.pos.x+0.5*this.notifImage.width,
this.pos.y+0.5*this.notifImage.height);
b.scale(this.scale.x,this.scale.y);
this.notifImage.draw(-0.5*this.notifImage.width,-0.5*this.notifImage.height);
b.font="34px nexabold";
b.textAlign="center";
b.textBaseline="middle";
b.fillStyle="#fff";
b.fillText(this.text,0,0);
b.restore()
},update:function(){
this.parent();
this.handleDelayTimer()
}
})
});
ig.baked=!0;

ig.module("game.entities.controllers.game-controller").requires("impact.entity","game.entities.games.ball","game.entities.games.bin","game.entities.games.arena-size","game.entities.games.popup-game-over","game.entities.buttons.button-hover-clicked","game.entities.games.items.apple","game.entities.games.items.bread","game.entities.games.items.canned-corn","game.entities.games.items.canned-tuna","game.entities.games.items.chinese-cabbage","game.entities.games.items.chocolate-bar","game.entities.games.items.egg-carton",
"game.entities.games.items.milk","game.entities.games.items.water-bottle","game.entities.games.score-text","game.entities.games.hearth","game.entities.games.finger","plugins.notification").defines(function(){
EntityGameController=ig.Entity.extend({
currentPattern:0,currentSpeed:0,currAngularSpeed:0,currLevel:1,score:0,imageBtnPause:new ig.Image("media/graphics/games/button-pause.png"),popupPaused:null,popupGameover:null,isGameOver:!1,ctx:null,topWall:new ig.Image("media/graphics/games/arena/top-wall2.png"),
floor:new ig.Image("media/graphics/games/arena/floor2.png"),itemType:[EntityApple,EntityBread,EntityCannedCorn,EntityCannedTuna,EntityChineseCabbage,EntityChocolateBar,EntityEggCarton,EntityMilk,EntityWaterBottle],isSpawningNewItem:!1,scoreText:null,hearths:[],lives:3,bonusAfter:5,bonusAfterCounter:0,init:function(b,c,d){
this.parent(b,c,d);
if(!ig.global.wm){
this.ctx=ig.system.context;
ig.game.box2dPaused=!1;
this.btnPause=ig.game.spawnEntity(EntityButtonHoverClicked,-20,20,{
manager:this,image:this.imageBtnPause,
btnId:"pause",align:"TOP_RIGHT",anchor:"top-right",setAnchor:!0
});
this.popupPaused=ig.game.spawnEntity(EntityPopupPausedSettings,0,0,{
manager:this,isSettings:!1
});
this.popupGameover=ig.game.spawnEntity(EntityPopupGameOver,0,0,{
manager:this
});
this.arena=ig.game.spawnEntity(EntityArenaSize,0,0,{
manager:this
});
this.bin=ig.game.spawnEntity(EntityBin,0,0,{
manager:this
});
this.resetLevel();
this.scoreText=ig.game.spawnEntity(EntityScoreText,0,0,{
manager:this
});
ig.game.sortEntitiesDeferred();
for(b=0;
1>b;
b++)c=
ig.game.spawnEntity(EntityHearth,0,0,{
manager:this
}),this.hearths.push(c);
this.notificationArr=[]
}
},update:function(){
this.parent();
this.isSpawningNewItem&&this.spawnNewItem();
this.updateHearths()
},draw:function(){
this.parent();
this.drawArena()
},drawArena:function(){
if(ig.responsive.height<ig.responsive.width)this.ctx.save(),this.floor.drawImage(0,this.arena.getY(0),ig.responsive.width,ig.responsive.height-this.arena.posY);
else{
var b=ig.responsive.height-this.arena.getY(0),c=b/this.floor.height*this.floor.width;

c<ig.responsive.width&&(c=ig.responsive.width);
this.ctx.save();
this.floor.drawImage(ig.responsive.width/2-c/2,this.arena.getY(0),c,b)
}this.ctx.restore();
var b=this.topWall.height,c=this.topWall.width,d=this.arena.getY(0);
d>b&&(b=d,c=d/this.topWall.height*this.topWall.width);
for(var e=0;
e<ig.responsive.width;
)this.topWall.drawImage(e,d-b,c,b),e+=c
},resetLevel:function(){
this.createLevel(1)
},nextLevel:function(){
null==this.currLevel&&(this.currLevel=0);
this.createLevel(this.currLevel+1)
},createLevel:function(b){
this.currLevel=
b;
var c=0,d=40,e=0.25;
if(33>=b)3>=b?this.currentSpeed=this.currentPattern=0:9>=b?(this.currentPattern=1,this.currentSpeed=0):12>=b?(this.currentPattern=2,this.currentSpeed=d):15>=b?(this.currentPattern=3,this.currentSpeed=d):18>=b?(this.currentPattern=4,this.currentSpeed=e):21>=b?(this.currentPattern=5,this.currentSpeed=d):24>=b?(this.currentPattern=6,this.currentSpeed=d):27>=b?(this.currentPattern=7,this.currentSpeed=e):30>=b?(this.currentPattern=8,this.currentSpeed=e):33>=b&&(this.currentPattern=
9,this.currentSpeed=d);
else{
for(var f=0;
f<b-30;
f++)c++,9<c&&(c=1,d+=2,e+=0.015);
this.currentSpeed=d;
this.currentPattern=c;
if(4==c||7==c||8==c)this.currentSpeed=e
}eval("this.createPattern"+this.currentPattern+"("+this.currentSpeed+")")
},createPattern0:function(){
this.bin.currentPattern=0;
this.bin.pos.x=ig.system.width/2-this.bin.size.x/2+ig.game.screen.x;
this.bin.pos.y=ig.system.height/2-this.bin.size.y/2+ig.game.screen.y;
this.doSpawnNewItem()
},createPattern1:function(){
var b=ig.game.screen.x,c=ig.game.screen.y,
d=this.random(this.arena.posX,this.arena.posX+this.arena.mapWidth-this.bin.size.x),e=this.arena.getY(d-ig.responsive.halfWidth),f=this.random(e,this.arena.posY+this.arena.mapHeight-this.bin.size.y),e=function(){
this.bin.currentPattern=1;
this.bin.pos.x=d+b;
this.bin.pos.y=f+c;
this.doSpawnNewItem()
}.bind(this);
this.bin.moveTo(d+b,f+c,e)
},createPattern2:function(b){
var c=ig.game.screen.x,d=ig.game.screen.y,e=this.random(this.arena.posX,this.arena.posX+this.arena.mapWidth-this.bin.size.x),f=this.arena.getY(e-
(this.arena.posX+this.arena.mapWidth/2)),g=this.arena.posY+this.arena.mapHeight-this.bin.size.y,m=this.random(f,g),f=100>=Math.abs(g-f)?function(){
this.bin.currentPattern=1;
this.bin.pos.x=e+c;
this.bin.pos.y=m+d;
this.doSpawnNewItem()
}.bind(this):function(){
this.bin.currentPattern=2;
this.bin.pos.x=e+c;
this.bin.pos.y=m+d;
this.bin.mMoveDir=0.5<Math.random()?1:-1;
this.bin.mSpeed=b;
this.doSpawnNewItem()
}.bind(this);
this.bin.moveTo(e+c,m+d,f)
},createPattern3:function(b){
var c=ig.game.screen.x,d=ig.game.screen.y,
e=this.random(this.bin.size.y,this.arena.mapHeight-100),f=this.arena.getX(e),g=this.arena.posX+this.arena.mapWidth/2-f,f=this.arena.posX+this.arena.mapWidth/2-this.bin.size.x+f,m=this.random(g,f)+c,l=this.arena.posY+this.arena.mapHeight-e+d,c=100>=Math.abs(f-g)?function(){
this.bin.currentPattern=1;
this.bin.pos.x=m;
this.bin.pos.y=l;
this.doSpawnNewItem()
}.bind(this):function(){
this.bin.currentPattern=3;
this.bin.pos.x=m;
this.bin.pos.y=l;
this.bin.mMoveDir=0.5<Math.random()?1:-1;
this.bin.mSpeed=b;
this.doSpawnNewItem()
}.bind(this);

this.bin.moveTo(m,l,c)
},createPattern4:function(b){
var c=ig.game.screen.x,d=ig.game.screen.y,e=this.bin.size.y,f=this.arena.mapHeight-this.bin.size.y,g=this.random(this.bin.size.x,this.arena.mapWidth/2),m=this.random(e,f),l=0.5<Math.random()?1:-1,j=this.random(-Math.PI,0),e=function(){
this.bin.currentPattern=4;
this.bin.mRadius.x=g;
this.bin.mRadius.y=m;
this.bin.mMoveDir=l;
this.bin.mAngularSpeed=b;
this.bin.mAngle=j;
this.doSpawnNewItem()
}.bind(this),c=ig.system.width/2+c,d=ig.system.height/2+d,j=j+b*
ig.system.tick*l,c=c-g*Math.cos(j)-this.bin.size.x/2,d=d+m*Math.sin(j);
this.bin.moveTo(c,d,e)
},createPattern5:function(b){
var c=ig.game.screen.x,d=ig.game.screen.y,e=this.random(0.5*this.bin.size.x,1*this.bin.size.x),f=this.random(this.arena.posX+e/2,this.arena.posX+this.arena.mapWidth-e/2-this.bin.size.x),g=this.arena.getY(f-(this.arena.posX+this.arena.mapWidth/2)),m=this.arena.posY+this.arena.mapHeight-this.bin.size.y,l=this.random(g,m),g=100>=Math.abs(m-g)?function(){
this.bin.currentPattern=1;

this.bin.pos.x=f+c;
this.bin.pos.y=l+d;
this.doSpawnNewItem()
}.bind(this):function(){
this.bin.currentPattern=5;
this.bin.pos.x=f+c;
this.bin.pos.y=l+d;
this.bin.mMoveDir=0.5<Math.random()?1:-1;
this.bin.mZigZagMoveDir=0.5<Math.random()?1:-1;
this.bin.mZigZagBoundary.min=f-e/2+c;
this.bin.mZigZagBoundary.max=f+e/2+c;
this.bin.mSpeed=b;
this.doSpawnNewItem()
}.bind(this);
this.bin.moveTo(f+c,l+d,g)
},createPattern6:function(b){
var c=ig.game.screen.x,d=ig.game.screen.y,e=this.random(0.5*this.bin.size.y,1*this.bin.size.y),
f=this.random(this.bin.size.y+e/2,this.arena.mapHeight-e/2),g=this.arena.getX(f),m=this.arena.posX+this.arena.mapWidth/2-g,g=this.arena.posX+this.arena.mapWidth/2-this.bin.size.x+g,l=this.random(m,g)+c,j=this.arena.posY+this.arena.mapHeight-f+d,c=100>=Math.abs(g-m)?function(){
this.bin.currentPattern=1;
this.bin.pos.x=l;
this.bin.pos.y=j;
this.doSpawnNewItem()
}.bind(this):function(){
this.bin.currentPattern=6;
this.bin.pos.x=l;
this.bin.pos.y=j;
this.bin.pattern6y=j;
this.bin.mMoveDir=0.5<Math.random()?1:
-1;
this.bin.mZigZagMoveDir=0.5<Math.random()?1:-1;
this.bin.mZigZagBoundary.min=j-e/2;
this.bin.mZigZagBoundary.max=j+e/2;
this.bin.mSpeed=b;
this.doSpawnNewItem()
}.bind(this);
this.bin.moveTo(l,j,c)
},createPattern7:function(b){
var c=ig.game.screen.x,d=ig.game.screen.y,e=0,e=this.arena.getY(0);
e<this.bin.size.y&&(e=this.bin.size.y);
var e=this.random(this.bin.size.x,e),f=0.5<Math.random()?1:-1,g=this.random(-Math.PI,0),m=function(){
this.bin.currentPattern=7;
this.bin.mRadius.x=e;
this.bin.mRadius.y=e;
this.bin.mMoveDir=
f;
this.bin.mAngularSpeed=b;
this.bin.mAngle=g;
this.doSpawnNewItem()
}.bind(this),c=this.arena.posX+this.arena.mapWidth/2+c,d=this.arena.posY+this.arena.mapHeight/2+d,g=g+b*ig.system.tick*f,l=e,c=c-Math.sin(g)*l-this.bin.size.x/2,d=d+Math.cos(g)*l-this.bin.size.y/2;
this.bin.moveTo(c,d,m)
},createPattern8:function(b){
var c=ig.game.screen.x,d=ig.game.screen.y,e=0,e=this.arena.getY(0);
e<this.bin.size.y&&(e=this.bin.size.y);
var e=this.random(this.bin.size.x,e),f=0.5<Math.random()?1:-1,g=this.random(-Math.PI,
0),m=function(){
this.bin.currentPattern=8;
this.bin.mRadius.x=e;
this.bin.mRadius.y=e;
this.bin.mMoveDir=f;
this.bin.mAngularSpeed=b;
this.bin.mAngle=g;
this.doSpawnNewItem()
}.bind(this),c=this.arena.posX+this.arena.mapWidth/2+c,d=this.arena.posY+this.arena.mapHeight/2+d,g=g+b*ig.system.tick*f,l=e,l=e-this.bin.size.x,l=l+Math.cos(2*g)*this.bin.size.x,c=c-Math.sin(g)*l-this.bin.size.x/2,d=d+Math.cos(g)*l-this.bin.size.y/2;
this.bin.moveTo(c,d,m)
},createPattern9:function(b){
var c=ig.game.screen.x,d=ig.game.screen.y,
e=this.arena.posX,f=this.arena.posX+this.arena.mapWidth-this.bin.size.x,e=this.random(e,f),f=this.arena.getY(e-ig.responsive.halfWidth),g=this.arena.posY+this.arena.mapHeight-this.bin.size.y,f=this.random(f,g),m={
x:e+c,y:f+d
},e=this.arena.posX,f=this.arena.posX+this.arena.mapWidth-this.bin.size.x,e=this.random(e,f),f=this.arena.getY(e-ig.responsive.halfWidth),g=this.arena.posY+this.arena.mapHeight-this.bin.size.y,f=this.random(f,g),l={
x:e+c,y:f+d
},c=function(){
this.bin.currentPattern=9;
this.bin.pos.x=
m.x;
this.bin.pos.y=m.y;
this.bin.mPoint1=m;
this.bin.mPoint2=l;
this.bin.mMoveDir={

};
this.bin.mMoveDir.x=m.x>l.x?-1:1;
this.bin.mMoveDir.y=m.y>l.y?-1:1;
this.bin.mSpeed={

};
var c=Math.abs(m.x-l.x),d=Math.abs(m.y-l.y);
c<d?(this.bin.mSpeed.y=b,this.bin.mSpeed.x=b/d*c):(this.bin.mSpeed.x=b,this.bin.mSpeed.y=b/c*d);
this.doSpawnNewItem()
}.bind(this);
this.bin.moveTo(m.x,m.y,c)
},random:function(b,c){
return b+(c-b)*Math.random()
},onButtonReleased:function(b){
switch(b){
case "pause":ig.game.box2dPaused=!0;
this.popupPaused.show();

this.popupPaused.enableButtons();
this.btnPause.clickable=!1;
ig.game.playSfx("click");
break;
case "resume":ig.game.box2dPaused=!1;
break;
case "restart":this.ball.doReset(),this.bin.reset()
}
},doSpawnNewItem:function(){
this.isSpawningNewItem=!0
},spawnNewItem:function(){
this.isSpawningNewItem=!1;
this.ball=ig.game.spawnEntity(this.itemType[Math.floor(Math.random()*this.itemType.length)],0,0,{
manager:this
});
this.ball.createBody();
ig.game.sessionData.showTutorial&&(this.tutorial=ig.game.spawnEntity(EntityFinger,
0,0,{
manager:this
}))
},addScore:function(){
this.score++;
this.bonusAfterCounter++;
this.bonusAfterCounter>=this.bonusAfter&&(this.lives++,this.bonusAfter=5,this.bonusAfterCounter=0,ig.game.spawnEntity(EntityNotification,0.5*ig.system.width,0.5*ig.system.height,{
text:_STRINGS.Game.Bonus,parentEntity:this
}))
},fail:function(){
this.lives--;
0!=this.lives&&(this.ball.doResetSameLevel(),this.bin.reset());
0==this.lives&&this.gameOver()
},gameOver:function(){
this.isGameOver=!0;
ig.game.box2dPaused=!0;
this.btnPause.hide();

this.popupGameover.show();
var b=ig.game.sessionData.bestScore;
b<this.score&&(b=this.score);
ig.game.save("bestScore",b);
ig.game.save("score",this.score)
},updateHearths:function(){
for(var b=ig.responsive.toAnchor(20,20,"top-left"),c=0;
c<this.hearths.length;
c++)this.hearths[c].pos.x=b.x+c*(this.hearths[0].size.x+10),this.hearths[c].pos.y=b.y
}
})
});
ig.baked=!0;

ig.module("game.levels.game").requires("impact.image","game.entities.controllers.game-controller","game.entities.pointer").defines(function(){
LevelGame={
entities:[{
type:"EntityGameController",x:356,y:224
},{
type:"EntityPointer",x:448,y:400
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.games.popup-paused-settings").requires("impact.entity","game.entities.buttons.button-hover-clicked-text").defines(function(){
EntityPopupPausedSettings=ig.Entity.extend({
collides:ig.Entity.COLLIDES.NEVER,type:ig.Entity.TYPE.A,bgPopup:new ig.Image("media/graphics/games/bg-popup.png"),imageBtnOn:new ig.Image("media/graphics/games/btn-on.png"),imageBtnOff:new ig.Image("media/graphics/games/btn-off.png"),imageButtonHome:new ig.Image("media/graphics/games/button-home.png"),imageButtonPlay:new ig.Image("media/graphics/games/button-continue.png"),
imageButtonRestart:new ig.Image("media/graphics/games/button-restart.png"),ctx:null,manager:null,alpha:0,visible:!1,isSettings:!0,offsetX:0,init:function(b,c,d){
this.parent(b,c,d);
this.ctx=ig.system.context;
this.pos.x=0;
this.pos.y=0;
this.zIndex=-1;
ig.game.sortEntitiesDeferred();
b=_STRINGS.Game.OFF;
c=this.imageBtnOff;
0!=ig.game.sessionData.music&&(b=_STRINGS.Game.ON,c=this.imageBtnOn);
d=_STRINGS.Game.OFF;
var e=this.imageBtnOff;
0!=ig.game.sessionData.sound&&(d=_STRINGS.Game.ON,e=this.imageBtnOn);
this.btnBGM=
ig.game.spawnEntity(EntityButtonHoverClickedText,0,0,{
manager:this,image:c,btnId:"bgm",align:"TOP_LEFT",setAnchor:!1,anchor:"center",font:52,text:b,textColorEnabled:"#ffffff",textColorDisabled:"#ffffff",autoShow:!1
});
this.btnSFX=ig.game.spawnEntity(EntityButtonHoverClickedText,0,0,{
manager:this,image:e,btnId:"sfx",align:"TOP_LEFT",setAnchor:!1,anchor:"center",font:52,text:d,textColorEnabled:"#ffffff",textColorDisabled:"#ffffff",autoShow:!1
});
this.btnHome=ig.game.spawnEntity(EntityButtonHoverClicked,
0,0,{
manager:this,image:this.imageButtonHome,btnId:"home",align:"TOP_LEFT",anchor:"center",setAnchor:!1,autoShow:!1
});
this.isSettings||(this.btnPlay=ig.game.spawnEntity(EntityButtonHoverClicked,0,0,{
manager:this,image:this.imageButtonPlay,btnId:"resume",align:"TOP_LEFT",anchor:"center",setAnchor:!1,autoShow:!1
}),this.btnRestart=ig.game.spawnEntity(EntityButtonHoverClicked,0,0,{
manager:this,image:this.imageButtonRestart,btnId:"restart",align:"TOP_LEFT",anchor:"center",setAnchor:!1,autoShow:!1
}));
this.btnBGM.alpha=
this.alpha;
this.btnSFX.alpha=this.alpha;
this.btnHome.alpha=this.alpha;
this.isSettings||(this.btnPlay.alpha=this.alpha,this.btnRestart.alpha=this.alpha)
},draw:function(){
if(this.visible){
this.parent();
this.btnBGM.alpha=this.alpha;
this.btnSFX.alpha=this.alpha;
this.btnHome.alpha=this.alpha;
this.isSettings||(this.btnPlay.alpha=this.alpha,this.btnRestart.alpha=this.alpha);
this.ctx.save();
this.ctx.globalAlpha=this.alpha;
this.ctx.fillStyle="rgba(0,0,0,0.65)";
this.ctx.fillRect(0,0,this.size.x,this.size.y);

this.ctx.scale(ig.game.tmpScale,ig.game.tmpScale);
var b=ig.responsive.toAnchor(-this.bgPopup.width/2*ig.game.tmpScale,-this.bgPopup.height/2*ig.game.tmpScale,"center");
this.bgPopup.draw(b.x/ig.game.tmpScale-this.offsetX,b.y/ig.game.tmpScale);
var c="",c=this.isSettings?_STRINGS.Game.Settings:_STRINGS.Game.Paused;
this.ctx.font="104px nexabold,sans-serif";
this.ctx.fillStyle="#2080f8";
this.ctx.textAlign="center";
this.ctx.textBaseline="top";
var d=b.x+this.bgPopup.width/2*ig.game.tmpScale,e=b.y+35*ig.game.tmpScale;

this.ctx.fillText(c,d/ig.game.tmpScale-this.offsetX,e/ig.game.tmpScale);
this.ctx.textAlign="left";
this.ctx.font="69px nexabold,sans-serif";
this.ctx.fillStyle="#2080f8";
this.ctx.textBaseline="middle";
c=this.ctx.measureText(_STRINGS.Game.BGM).width;
d=b.x+this.bgPopup.width/2*ig.game.tmpScale-(c+40+this.imageBtnOn.width)*ig.game.tmpScale/2;
e=b.y+200*ig.game.tmpScale;
this.ctx.fillText(_STRINGS.Game.BGM,d/ig.game.tmpScale-this.offsetX,e/ig.game.tmpScale+this.btnBGM.size.y/2+5);
this.btnBGM.initPos.x=d+
(c+40)*ig.game.tmpScale-this.offsetX;
this.btnBGM.initPos.y=e;
e+=(this.btnBGM.size.y+75)*ig.game.tmpScale;
this.ctx.fillText(_STRINGS.Game.SFX,d/ig.game.tmpScale-this.offsetX,e/ig.game.tmpScale+this.btnSFX.size.y/2+5);
this.btnSFX.initPos.x=d+(c+40)*ig.game.tmpScale-this.offsetX;
this.btnSFX.initPos.y=e;
this.isSettings?(d=b.x+(this.bgPopup.width/2-this.imageButtonHome.width/2)*ig.game.tmpScale,e=b.y+(this.bgPopup.height-45-this.imageButtonHome.height)*ig.game.tmpScale,this.btnHome.initPos.x=d-this.offsetX,
this.btnHome.initPos.y=e):(d=b.x+(this.bgPopup.width/2-this.imageButtonPlay.width/2-this.imageButtonHome.width-40)*ig.game.tmpScale,e=b.y+(this.bgPopup.height-45-this.imageButtonPlay.height)*ig.game.tmpScale,this.btnHome.initPos.x=d-this.offsetX,this.btnHome.initPos.y=e+this.imageButtonPlay.height-this.imageButtonHome.height,d=b.x+(this.bgPopup.width/2-this.imageButtonPlay.width/2)*ig.game.tmpScale,this.btnPlay.initPos.x=d-this.offsetX,this.btnPlay.initPos.y=e,d=b.x+(this.bgPopup.width/2+this.imageButtonPlay.width/
2+40)*ig.game.tmpScale,this.btnRestart.initPos.x=d-this.offsetX,this.btnRestart.initPos.y=e+this.imageButtonPlay.height-this.imageButtonHome.height);
this.ctx.restore()
}
},update:function(){
this.parent();
this.size.x=ig.responsive.width;
this.size.y=ig.responsive.height
},show:function(){
this.visible=!0;
this.zIndex=31;
this.btnBGM.zIndex=this.zIndex+1;
this.btnBGM.oldZIndex=this.zIndex+1;
this.btnBGM.fastShow();
this.btnSFX.zIndex=this.zIndex+1;
this.btnSFX.oldZIndex=this.zIndex+1;
this.btnSFX.fastShow();
this.btnHome.zIndex=
this.zIndex+1;
this.btnHome.oldZIndex=this.zIndex+1;
this.btnHome.fastShow();
this.isSettings||(this.btnPlay.zIndex=this.zIndex+1,this.btnPlay.oldZIndex=this.zIndex+1,this.btnPlay.fastShow(),this.btnRestart.zIndex=this.zIndex+1,this.btnRestart.oldZIndex=this.zIndex+1,this.btnRestart.fastShow());
ig.game.sortEntitiesDeferred();
this.offsetX=ig.system.width/2+this.bgPopup.width/2;
this.tween({
alpha:1,offsetX:0
},0.3,{
easing:ig.Tween.Easing.Cubic.EaseIn,onComplete:function(){
ig.game.playSfx("popup")
}
}).start()
},
hide:function(b){
this.tween({
alpha:0,offsetX:-ig.system.width/2-this.bgPopup.width/2
},0.3,{
easing:ig.Tween.Easing.Cubic.EaseIn,onComplete:function(){
this.zIndex=-1;
ig.game.sortEntitiesDeferred();
this.visible=!1;
this.btnBGM.fastHide();
this.btnSFX.fastHide();
this.btnHome.fastHide();
this.isSettings||(this.btnPlay.fastHide(),this.btnRestart.fastHide());
ig.game.playSfx("popup");
b&&b()
}.bind(this)
}).start()
},onButtonReleased:function(b){
switch(b){
case "home":this.isSettings?(this.hide(),this.manager.clickableLayer&&
this.manager.clickableLayer.show()):this.hide(function(){
this.btnPlay.clickable=!1;
this.btnRestart.clickable=!1;
ig.game.director.jumpTo(LevelHome)
}.bind(this));
this.btnHome.clickable=!1;
ig.game.playSfx("click");
break;
case "resume":this.hide();
ig.game.playSfx("click");
this.btnHome.clickable=!1;
this.btnPlay.clickable=!1;
this.btnRestart.clickable=!1;
this.manager.btnPause.clickable=!0;
this.manager.onButtonReleased(b);
break;
case "restart":this.hide(function(){
this.btnHome.clickable=!1;
this.btnPlay.clickable=
!1;
this.btnRestart.clickable=!1;
ig.game.director.reloadLevel()
}.bind(this));
ig.game.playSfx("click");
break;
case "bgm":0==ig.game.sessionData.music?(ig.soundHandler.bgmPlayer.volume(ig.game.musicOn),ig.game.save("music",ig.game.musicOn)):(ig.soundHandler.bgmPlayer.volume(0),ig.game.save("music",0));
b=_STRINGS.Game.OFF;
var c=this.imageBtnOff;
0!=ig.game.sessionData.music&&(b=_STRINGS.Game.ON,c=this.imageBtnOn);
this.btnBGM.setText(b);
this.btnBGM.imageEnabled=c;
ig.game.playSfx("click");
break;
case "sfx":0==
ig.game.sessionData.sound?(ig.game.playSfx("click"),ig.soundHandler.sfxPlayer.volume(ig.game.soundOn),ig.game.save("sound",ig.game.soundOn)):(ig.soundHandler.sfxPlayer.volume(0),ig.game.save("sound",0)),b=_STRINGS.Game.OFF,c=this.imageBtnOff,0!=ig.game.sessionData.sound&&(b=_STRINGS.Game.ON,c=this.imageBtnOn),this.btnSFX.setText(b),this.btnSFX.imageEnabled=c
}
},enableButtons:function(){
this.isSettings||(this.btnPlay.clickable=!0,this.btnRestart.clickable=!0);
this.btnHome.clickable=!0
}
})
});

ig.baked=!0;

ig.module("game.entities.controllers.home-controller").requires("impact.entity","game.entities.buttons.button-hover-clicked","game.entities.games.popup-paused-settings").defines(function(){
EntityHomeController=ig.Entity.extend({
bgImg:new ig.Image("media/graphics/games/bg-menu.png"),title:new ig.Image("media/graphics/games/title.png"),imageButtonExpand:new ig.Image("media/graphics/games/button-maximize.png"),imageButtonShrink:new ig.Image("media/graphics/games/button-minimize.png"),imageBtnPlay:new ig.Image("media/graphics/games/play.png"),imageBtnMoreGames:new ig.Image("media/graphics/games/more-games.png"),
imageBtnSettings:new ig.Image("media/graphics/games/settings.png"),popupSettings:null,init:function(b,c,d){
this.parent(b,c,d);
this.ctx=ig.system.context;
this.fullscreenButton=ig.game.spawnEntity(ig.FullscreenButton,20,20,{
enterImage:this.imageButtonExpand,exitImage:this.imageButtonShrink
});
this.btnPlay=ig.game.spawnEntity(EntityButtonHoverClicked,0,170,{
manager:this,image:this.imageBtnPlay,btnId:"start",align:"TOP_MIDDLE",anchor:"center",setAnchor:!0
});
this.btnSettings=ig.game.spawnEntity(EntityButtonHoverClicked,
150,280,{
manager:this,image:this.imageBtnSettings,btnId:"settings",align:"TOP_LEFT",anchor:"center",setAnchor:!0
});
this.btnMoreGames=ig.game.spawnEntity(EntityButtonHoverClicked,-150,280,{
manager:this,image:this.imageBtnMoreGames,btnId:"moreGames",align:"TOP_RIGHT",anchor:"center",setAnchor:!0
});
_SETTINGS.MoreGames.Enabled?(_SETTINGS.MoreGames.Link&&(this.btnMoreGames.link=_SETTINGS.MoreGames.Link),_SETTINGS.MoreGames.NewWindow&&(this.btnMoreGames.newWindow=_SETTINGS.MoreGames.NewWindow),this.clickableLayer=
new ClickableDivLayer(this.btnMoreGames)):(this.btnMoreGames.kill(),this.btnSettings.align="TOP_RIGHT",this.btnSettings.anchor="top-right",this.btnSettings.initPos.x=-20,this.btnSettings.initPos.y=20);
this.popupSettings=ig.game.spawnEntity(EntityPopupPausedSettings,0,0,{
manager:this
});
ig.game.sortEntitiesDeferred()
},draw:function(){
this.parent();
this.drawBg()
},update:function(){
this.parent();
this.clickableLayer&&this.clickableLayer.update2(this.btnMoreGames.pos.x-ig.game.screen.x,this.btnMoreGames.pos.y-
ig.game.screen.y,this.btnMoreGames.size.x,this.btnMoreGames.size.y)
},drawBg:function(){
var b=this.bgImg.width,c=this.bgImg.height;
this.bgImg.width<ig.responsive.width&&(b=ig.responsive.width,c=ig.responsive.width/this.bgImg.width*this.bgImg.height);
c<ig.responsive.height&&(b*=ig.responsive.height/c,c=ig.responsive.height);
this.ctx.save();
this.bgImg.drawImage((ig.responsive.width-b)/2,(ig.responsive.height-c)/2,b,c);
this.ctx.restore();
this.ctx.save();
this.ctx.scale(ig.game.tmpScale,ig.game.tmpScale);

b=ig.responsive.toAnchor(0,0,"center");
this.title.draw(b.x-this.title.width/2,b.y-this.title.height+100);
this.ctx.restore()
},onButtonReleased:function(b){
switch(b){
case "start":ig.game.director.jumpTo(LevelGame);
ig.game.playSfx("click");
break;
case "fullscreen":this.toggleFullscreen();
ig.game.playSfx("click");
break;
case "settings":this.popupSettings.show(),this.popupSettings.enableButtons(),ig.game.playSfx("click"),this.clickableLayer&&this.clickableLayer.hide()
}
},toggleFullscreen:function(){
var b=
this.imageButtonExpand;
ig.Fullscreen.isFullscreen()||(b=this.imageButtonShrink);
this.buttons.fullScreen.setImage(b);
ig.Fullscreen.toggleFullscreen()
}
})
});
ig.baked=!0;
ig.module("game.levels.home").requires("impact.image","game.entities.controllers.home-controller","game.entities.pointer").defines(function(){
LevelHome={
entities:[{
type:"EntityHomeController",x:304,y:204
},{
type:"EntityPointer",x:360,y:296
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","plugins.packer.packer-plugin","plugins.patches.user-agent-patch","plugins.patches.webkit-image-smoothing-patch","plugins.patches.windowfocus-onMouseDown-patch","plugins.patches.input-patch","plugins.font.font-loader","plugins.handlers.dom-handler","plugins.handlers.size-handler","plugins.handlers.api-handler","plugins.handlers.visibility-handler","plugins.audio.sound-handler","plugins.io.io-manager","plugins.io.storage-manager","plugins.splash-loader",
"plugins.tween","plugins.tweens-handler","plugins.url-parameters","plugins.director","plugins.impact-storage","plugins.fullscreen","plugins.responsive.responsive-plugin","plugins.data.vector","plugins.data.color-rgb","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.buttons.button-more-games","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.levels.opening","game.levels.game","game.levels.home","plugins.box2d.entity","plugins.box2d.game").defines(function(){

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

	MyGame = ig.Box2DGame.extend({

        name: "MJS-flick-the-groceries",
        version: "1.0.0",
        frameworkVersion: "1.0.13",
        sessionData: {

},
		io: null,
		paused: false,
		tweens: null,
		gravity: 3000,
		tmpScale: 1,

		soundOn: 0.85,
		musicOn: 0.1,
		init: function() {

			this.tweens = new ig.TweensHandler();

			// SERVER-SIDE INTEGRATIONS
			
			//The io manager so you can access ig.game.io.mouse
			this.io = new IoManager();

			this.setupUrlParams = new ig.UrlParameters();

			this.removeLoadingWheel();

            this.setupStorageManager();
 // Uncomment to use Storage Manager

            // apply settings
            ig.soundHandler.sfxPlayer.volume(ig.game.sessionData.sound);

            ig.soundHandler.bgmPlayer.volume(ig.game.sessionData.music);


			this.finalize();


			// this.showDebugMenu();

		
},
        initData: function(){

            // Properties of ig.game to save & load
            return this.sessionData = {

                sound: 0.85,
                music: 0.1,
                level: 1,
                score: 0,
                bestScore: 0,
                showTutorial: true
            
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
			if(ig.ua.mobile) {

				this.director = new ig.Director(this, [
					LevelOpening,
					LevelHome,
					LevelGame
				]);

			
} else {

				this.director = new ig.Director(this, [
					LevelOpening,
					LevelHome,
					LevelGame
				]);

			
}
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
			//ig.soundHandler.bgmPlayer.play(ig.soundHandler.bgmPlayer.soundList.background);

		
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
_.$(_.$(_.$$+"\""+"\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+".\\"+_.__$+_.$$_+_._$$+_.$_$_+"\\"+_.__$+_.$$_+_.$$_+_.$$$_+"(),\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"."+_.$$$$+"\\"+_.__$+_.$_$+_.__$+(![]+"")[_._$_]+(![]+"")[_._$_]+"\\"+_.__$+_._$_+_._$$+_.__+"\\"+_.__$+_.$$$+_.__$+(![]+"")[_._$_]+_.$$$_+"=\\\"#"+_.___+_.___+_.___+_.___+_.___+_.___+"\\\",\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"."+_.$$$$+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+"=\\\""+_._$_+_.$___+"\\"+_.__$+_.$$_+_.___+"\\"+_.__$+_.$$$+_.___+"\\"+_.$__+_.___+"\\"+_.__$+_.___+_.__$+"\\"+_.__$+_.$$_+_._$_+"\\"+_.__$+_.$_$+_.__$+_.$_$_+(![]+"")[_._$_]+"\\\",\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"."+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"\\"+_.__$+_.___+_._$_+_.$_$_+"\\"+_.__$+_.$$_+_._$$+_.$$$_+(![]+"")[_._$_]+"\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$_$+_.$$_+_.$$$_+"=\\\""+_.$_$$+_._$+_.__+_.__+_._$+"\\"+_.__$+_.$_$+_.$_$+"\\\",\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"."+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"\\"+_.__$+_.___+_.__$+(![]+"")[_._$_]+"\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+"\\"+_.__$+_.$_$+_.$$_+"=\\\"\\"+_.__$+_.$$_+_._$_+"\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+"\\"+_.__$+_.$_$+_.___+_.__+"\\\",\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"."+_.$$$$+"\\"+_.__$+_.$_$+_.__$+(![]+"")[_._$_]+(![]+"")[_._$_]+"\\"+_.__$+_._$_+_.$__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"(\\\"\\"+_.__$+_.___+_.$$_+_._$+"\\"+_.__$+_.$$_+_._$_+"\\"+_.$__+_.___+_.$$_$+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+_._$+"\\"+_.$__+_.___+"\\"+_.__$+_.$$_+_.___+_._+"\\"+_.__$+_.$$_+_._$_+"\\"+_.__$+_.$$_+_.___+_._$+"\\"+_.__$+_.$$_+_._$$+_.$$$_+"\\"+_.__$+_.$$_+_._$$+"\\"+_.$__+_.___+_._$+"\\"+_.__$+_.$_$+_.$$_+(![]+"")[_._$_]+"\\"+_.__$+_.$$$+_.__$+".\\"+_.$__+_.___+"\\"+_.__$+_.___+_._$$+_._$+"\\"+_.__$+_.$$_+_.___+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$_+"\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+"\\"+_.__$+_.$_$+_.___+_.__+"\\"+_.$__+_.___+"\\"+_.__$+_.__$+_.$_$+_.$_$_+"\\"+_.__$+_.$$_+_._$_+"\\"+_.__$+_.$_$+_._$$+_.$$$_+_.__+"\\"+_.__$+_.__$+_._$_+"\\"+_.__$+_._$_+_._$$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$_$+"\\\",\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+".\\"+_.__$+_.$$_+_.$$$+"\\"+_.__$+_.$_$+_.__$+_.$$_$+_.__+"\\"+_.__$+_.$_$+_.___+"-"+_.__$+",\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+".\\"+_.__$+_.$_$+_.___+_.$$$_+"\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+"\\"+_.__$+_.$_$+_.___+_.__+"-"+_.__$+"),\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+".\\"+_.__$+_.$$_+_._$_+_.$$$_+"\\"+_.__$+_.$$_+_._$$+_.__+_._$+"\\"+_.__$+_.$$_+_._$_+_.$$$_+"();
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

		measureText: function(ctx, text, size) {

            var height = 0;

            var width = 0;

            var textSplit = text.split("\n");


            for (var i = 0;
 i < textSplit.length;
 i++) {

                var tempText = textSplit[i]

                var measure = ctx.measureText(tempText);
 // TextMetrics object

                if (measure.width > width) {

                    width = measure.width;

                
}

                height += size;

            
}
            return {

                x: width,
                y: height
            
};

        
},
        playSfx: function(id){

			ig.soundHandler.sfxPlayer.play(id);

		
},
		stopSfx: function(id){

			ig.soundHandler.sfxPlayer.stop(id);

		
},
	
});

	

    ig.packer.initPacker(function() {

        /* Some main section code here */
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

    
}.bind(this));

    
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

