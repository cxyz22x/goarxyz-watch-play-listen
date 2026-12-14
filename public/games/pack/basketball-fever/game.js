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
Loading:"Loading ...",TapToStart:"TAP TO START"
},Game:{
Score:"SCORE",YourScore:"Score",BestScore:"Best Score",Oops:"OOPS!",TryAgain:"TRY AGAIN?",MoreGames:"More Games",Play:"Play",Settings:"SETTINGS",GamePause:"Game Pause",
GameOver:"Game Over"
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
c=c||Y;
var d=c.createElement("script");
d.text=b;
c.head.appendChild(d).parentNode.removeChild(d)
}function e(b){
var c=!!b&&"length"in b&&b.length,d=p.type(b);
return"function"!==d&&!p.isWindow(b)&&("array"===d||0===c||"number"==
typeof c&&0<c&&c-1 in b)
}function f(b,c){
return b.nodeName&&b.nodeName.toLowerCase()===c.toLowerCase()
}function j(b,c,d){
return p.isFunction(c)?p.grep(b,function(b,da){
return!!c.call(b,da,b)!==d
}):c.nodeType?p.grep(b,function(b){
return b===c!==d
}):"string"!=typeof c?p.grep(b,function(b){
return-1<Ia.call(c,b)!==d
}):Gc.test(c)?p.filter(c,b,d):(c=p.filter(c,b),p.grep(b,function(b){
return-1<Ia.call(c,b)!==d&&1===b.nodeType
}))
}function n(b,c){
for(;
(b=b[c])&&1!==b.nodeType;
);
return b
}function m(b){
return b
}
function g(b){
throw b;

}function u(b,c,d,g){
var l;
try{
b&&p.isFunction(l=b.promise)?l.call(b).done(c).fail(d):b&&p.isFunction(l=b.then)?l.call(b,c,d):c.apply(void 0,[b].slice(g))
}catch(r){
d.apply(void 0,[r])
}
}function z(){
Y.removeEventListener("DOMContentLoaded",z);
b.removeEventListener("load",z);
p.ready()
}function B(){
this.expando=p.expando+B.uid++
}function A(b,c,d){
var g;
if(void 0===d&&1===b.nodeType)if(g="data-"+c.replace(Hc,"-$&").toLowerCase(),d=b.getAttribute(g),"string"==typeof d){
try{
d="true"===
d||"false"!==d&&("null"===d?null:d===+d+""?+d:Ic.test(d)?JSON.parse(d):d)
}catch(l){

}na.set(b,c,d)
}else d=void 0;
return d
}function y(b,c,d,g){
var l,r=1,e=20,f=g?function(){
return g.cur()
}:function(){
return p.css(b,c,"")
},q=f(),s=d&&d[3]||(p.cssNumber[c]?"":"px"),j=(p.cssNumber[c]||"px"!==s&&+q)&&mb.exec(p.css(b,c));
if(j&&j[3]!==s){
s=s||j[3];
d=d||[];
j=+q||1;
do r=r||".5",j/=r,p.style(b,c,j+s);
while(r!==(r=f()/q)&&1!==r&&--e)
}return d&&(j=+j||+q||0,l=d[1]?j+(d[1]+1)*d[2]:+d[2],g&&(g.unit=s,g.start=j,
g.end=l)),l
}function C(b,c){
for(var d,g,l=[],r=0,e=b.length;
r<e;
r++)if(g=b[r],g.style)if(d=g.style.display,c){
if("none"===d&&(l[r]=T.get(g,"display")||null,l[r]||(g.style.display="")),""===g.style.display&&Ab(g)){
d=l;
var f=r,q,s=void 0;
q=g.ownerDocument;
var j=g.nodeName;
q=(g=Yb[j])?g:(s=q.body.appendChild(q.createElement(j)),g=p.css(s,"display"),s.parentNode.removeChild(s),"none"===g&&(g="block"),Yb[j]=g,g);
d[f]=q
}
}else"none"!==d&&(l[r]="none",T.set(g,"display",d));
for(r=0;
r<e;
r++)null!=l[r]&&(b[r].style.display=
l[r]);
return b
}function E(b,c){
var d;
return d="undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName(c||"*"):"undefined"!=typeof b.querySelectorAll?b.querySelectorAll(c||"*"):[],void 0===c||c&&f(b,c)?p.merge([b],d):d
}function t(b,c){
for(var d=0,g=b.length;
d<g;
d++)T.set(b[d],"globalEval",!c||T.get(c[d],"globalEval"))
}function G(b,c,d,g,l){
for(var r,e,f,q,s=c.createDocumentFragment(),j=[],m=0,M=b.length;
m<M;
m++)if(r=b[m],r||0===r)if("object"===p.type(r))p.merge(j,r.nodeType?[r]:r);
else if(Jc.test(r)){
e=
e||s.appendChild(c.createElement("div"));
f=(Zb.exec(r)||["",""])[1].toLowerCase();
f=qa[f]||qa._default;
e.innerHTML=f[1]+p.htmlPrefilter(r)+f[2];
for(f=f[0];
f--;
)e=e.lastChild;
p.merge(j,e.childNodes);
e=s.firstChild;
e.textContent=""
}else j.push(c.createTextNode(r));
s.textContent="";
for(m=0;
r=j[m++];
)if(g&&-1<p.inArray(r,g))l&&l.push(r);
else if(q=p.contains(r.ownerDocument,r),e=E(s.appendChild(r),"script"),q&&t(e),d)for(f=0;
r=e[f++];
)$b.test(r.type||"")&&d.push(r);
return s
}function I(){
return!0
}function O(){
return!1
}
function K(){
try{
return Y.activeElement
}catch(b){

}
}function R(b,c,d,g,l,r){
var e,f;
if("object"==typeof c){
"string"!=typeof d&&(g=g||d,d=void 0);
for(f in c)R(b,f,d,g,c[f],r);
return b
}if(null==g&&null==l?(l=d,g=d=void 0):null==l&&("string"==typeof d?(l=g,g=void 0):(l=g,g=d,d=void 0)),!1===l)l=O;
else if(!l)return b;
return 1===r&&(e=l,l=function(b){
return p().off(b),e.apply(this,arguments)
},l.guid=e.guid||(e.guid=p.guid++)),b.each(function(){
p.event.add(this,c,l,g,d)
})
}function H(b,c){
return f(b,"table")&&
f(11!==c.nodeType?c:c.firstChild,"tr")?p(">tbody",b)[0]||b:b
}function ea(b){
return b.type=(null!==b.getAttribute("type"))+"/"+b.type,b
}function L(b){
var c=Kc.exec(b.type);
return c?b.type=c[1]:b.removeAttribute("type"),b
}function P(b,c){
var d,g,l,r,e,f;
if(1===c.nodeType){
if(T.hasData(b)&&(d=T.access(b),g=T.set(c,d),f=d.events))for(l in delete g.handle,g.events={

},f){
d=0;
for(g=f[l].length;
d<g;
d++)p.event.add(c,l,f[l][d])
}na.hasData(b)&&(r=na.access(b),e=p.extend({

},r),na.set(c,e))
}
}function aa(b,c,
g,l){
c=ab.apply([],c);
var r,e,f,q,s=0,j=b.length,m=j-1,M=c[0],u=p.isFunction(M);
if(u||1<j&&"string"==typeof M&&!fa.checkClone&&Lc.test(M))return b.each(function(d){
var r=b.eq(d);
u&&(c[0]=M.call(this,d,r.html()));
aa(r,c,g,l)
});
if(j&&(r=G(c,b[0].ownerDocument,!1,b,l),e=r.firstChild,1===r.childNodes.length&&(r=e),e||l)){
e=p.map(E(r,"script"),ea);
for(f=e.length;
s<j;
s++)q=r,s!==m&&(q=p.clone(q,!0,!0),f&&p.merge(e,E(q,"script"))),g.call(b[s],q,s);
if(f){
r=e[e.length-1].ownerDocument;
p.map(e,L);
for(s=0;
s<
f;
s++)q=e[s],$b.test(q.type||"")&&!T.access(q,"globalEval")&&p.contains(r,q)&&(q.src?p._evalUrl&&p._evalUrl(q.src):d(q.textContent.replace(Nc,""),r))
}
}return b
}function V(b,c,d){
for(var g=c?p.filter(c,b):b,l=0;
null!=(c=g[l]);
l++)d||1!==c.nodeType||p.cleanData(E(c)),c.parentNode&&(d&&p.contains(c.ownerDocument,c)&&t(E(c,"script")),c.parentNode.removeChild(c));
return b
}function s(b,c,d){
var g,l,r,e,f=b.style;
return d=d||Bb(b),d&&(e=d.getPropertyValue(c)||d[c],""!==e||p.contains(b.ownerDocument,b)||
(e=p.style(b,c)),!fa.pixelMarginRight()&&Qb.test(e)&&ac.test(c)&&(g=f.width,l=f.minWidth,r=f.maxWidth,f.minWidth=f.maxWidth=f.width=e,e=d.width,f.width=g,f.minWidth=l,f.maxWidth=r)),void 0!==e?e+"":e
}function x(b,c){
return{
get:function(){
return b()?void delete this.get:(this.get=c).apply(this,arguments)
}
}
}function F(b){
var c=p.cssProps[b];
if(!c){
var c=p.cssProps,d;
a:if(d=b,!(d in bc)){
for(var g=d[0].toUpperCase()+d.slice(1),l=cc.length;
l--;
)if(d=cc[l]+g,d in bc)break a;
d=void 0
}c=c[b]=d||b
}return c
}
function D(b,c,d){
return(b=mb.exec(c))?Math.max(0,b[2]-(d||0))+(b[3]||"px"):c
}function N(b,c,d,g,l){
var r=0;
for(c=d===(g?"border":"content")?4:"width"===c?1:0;
4>c;
c+=2)"margin"===d&&(r+=p.css(b,d+Sa[c],!0,l)),g?("content"===d&&(r-=p.css(b,"padding"+Sa[c],!0,l)),"margin"!==d&&(r-=p.css(b,"border"+Sa[c]+"Width",!0,l))):(r+=p.css(b,"padding"+Sa[c],!0,l),"padding"!==d&&(r+=p.css(b,"border"+Sa[c]+"Width",!0,l)));
return r
}function U(b,c,d){
var g,l=Bb(b),r=s(b,c,l),e="border-box"===p.css(b,"boxSizing",!1,
l);
return Qb.test(r)?r:(g=e&&(fa.boxSizingReliable()||r===b.style[c]),"auto"===r&&(r=b["offset"+c[0].toUpperCase()+c.slice(1)]),r=parseFloat(r)||0,r+N(b,c,d||(e?"border":"content"),g,l)+"px")
}function Q(b,c,d,g,l){
return new Q.prototype.init(b,c,d,g,l)
}function l(){
Cb&&(!1===Y.hidden&&b.requestAnimationFrame?b.requestAnimationFrame(l):b.setTimeout(l,p.fx.interval),p.fx.tick())
}function q(){
return b.setTimeout(function(){
bb=void 0
}),bb=p.now()
}function J(b,c){
var d,g=0,l={
height:b
};
for(c=c?1:0;
4>g;
g+=
2-c)d=Sa[g],l["margin"+d]=l["padding"+d]=b;
return c&&(l.opacity=l.width=b),l
}function r(b,c,d){
for(var g,l=(M.tweeners[c]||[]).concat(M.tweeners["*"]),r=0,e=l.length;
r<e;
r++)if(g=l[r].call(d,c,b))return g
}function M(b,c,d){
var g,l,e=0,f=M.prefilters.length,s=p.Deferred().always(function(){
delete j.elem
}),j=function(){
if(l)return!1;
for(var c=bb||q(),c=Math.max(0,m.startTime+m.duration-c),d=1-(c/m.duration||0),g=0,r=m.tweens.length;
g<r;
g++)m.tweens[g].run(d);
return s.notifyWith(b,[m,d,c]),1>d&&r?c:
(r||s.notifyWith(b,[m,1,0]),s.resolveWith(b,[m]),!1)
},m=s.promise({
elem:b,props:p.extend({

},c),opts:p.extend(!0,{
specialEasing:{

},easing:p.easing._default
},d),originalProperties:c,originalOptions:d,startTime:bb||q(),duration:d.duration,tweens:[],createTween:function(c,d){
var g=p.Tween(b,m.opts,c,d,m.opts.specialEasing[c]||m.opts.easing);
return m.tweens.push(g),g
},stop:function(c){
var d=0,g=c?m.tweens.length:0;
if(l)return this;
for(l=!0;
d<g;
d++)m.tweens[d].run(1);
return c?(s.notifyWith(b,[m,1,0]),s.resolveWith(b,
[m,c])):s.rejectWith(b,[m,c]),this
}
});
c=m.props;
d=m.opts.specialEasing;
var u,x,D,J;
for(g in c)if(u=p.camelCase(g),x=d[u],D=c[g],Array.isArray(D)&&(x=D[1],D=c[g]=D[0]),g!==u&&(c[u]=D,delete c[g]),J=p.cssHooks[u],J&&"expand"in J)for(g in D=J.expand(D),delete c[u],D)g in c||(c[g]=D[g],d[g]=x);
else d[u]=x;
for(;
e<f;
e++)if(g=M.prefilters[e].call(m,b,c,m.opts))return p.isFunction(g.stop)&&(p._queueHooks(m.elem,m.opts.queue).stop=p.proxy(g.stop,g)),g;
return p.map(c,r,m),p.isFunction(m.opts.start)&&m.opts.start.call(b,
m),m.progress(m.opts.progress).done(m.opts.done,m.opts.complete).fail(m.opts.fail).always(m.opts.always),p.fx.timer(p.extend(j,{
elem:b,anim:m,queue:m.opts.queue
})),m
}function ba(b){
return(b.match(ra)||[]).join(" ")
}function S(b){
return b.getAttribute&&b.getAttribute("class")||""
}function va(b,c,d,g){
var l;
if(Array.isArray(c))p.each(c,function(c,l){
d||Oc.test(b)?g(b,l):va(b+"["+("object"==typeof l&&null!=l?c:"")+"]",l,d,g)
});
else if(d||"object"!==p.type(c))g(b,c);
else for(l in c)va(b+"["+l+"]",c[l],
d,g)
}function la(b){
return function(c,d){
"string"!=typeof c&&(d=c,c="*");
var g,l=0,r=c.toLowerCase().match(ra)||[];
if(p.isFunction(d))for(;
g=r[l++];
)"+"===g[0]?(g=g.slice(1)||"*",(b[g]=b[g]||[]).unshift(d)):(b[g]=b[g]||[]).push(d)
}
}function Ja(b,c,d,g){
function l(f){
var q;
return r[f]=!0,p.each(b[f]||[],function(b,da){
var f=da(c,d,g);
return"string"!=typeof f||e||r[f]?e?!(q=f):void 0:(c.dataTypes.unshift(f),l(f),!1)
}),q
}var r={

},e=b===Rb;
return l(c.dataTypes[0])||!r["*"]&&l("*")
}function oa(b,c){
var d,
g,l=p.ajaxSettings.flatOptions||{

};
for(d in c)void 0!==c[d]&&((l[d]?b:g||(g={

}))[d]=c[d]);
return g&&p.extend(!0,b,g),b
}var Aa=[],Y=b.document,Db=Object.getPrototypeOf,wa=Aa.slice,ab=Aa.concat,cb=Aa.push,Ia=Aa.indexOf,Ka={

},db=Ka.toString,La=Ka.hasOwnProperty,nb=La.toString,ob=nb.call(Object),fa={

},p=function(b,c){
return new p.fn.init(b,c)
},pb=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Eb=/^-ms-/,Fb=/-([a-z])/g,qb=function(b,c){
return c.toUpperCase()
};
p.fn=p.prototype={
jquery:"3.2.1",constructor:p,length:0,
toArray:function(){
return wa.call(this)
},get:function(b){
return null==b?wa.call(this):0>b?this[b+this.length]:this[b]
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
return this.pushStack(wa.apply(this,arguments))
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
},push:cb,sort:Aa.sort,splice:Aa.splice
};
p.extend=p.fn.extend=function(){
var b,c,d,g,l,r,e=arguments[0]||{

},f=1,q=arguments.length,s=!1;
"boolean"==typeof e&&(s=e,e=arguments[f]||{

},f++);
"object"==typeof e||p.isFunction(e)||(e={

});
for(f===q&&(e=this,f--);
f<q;
f++)if(null!=(b=arguments[f]))for(c in b)d=e[c],g=b[c],e!==g&&(s&&g&&(p.isPlainObject(g)||(l=Array.isArray(g)))?(l?(l=!1,r=d&&
Array.isArray(d)?d:[]):r=d&&p.isPlainObject(d)?d:{

},e[c]=p.extend(s,r,g)):void 0!==g&&(e[c]=g));
return e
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
return!(!b||"[object Object]"!==
db.call(b))&&(!(c=Db(b))||(d=La.call(c,"constructor")&&c.constructor,"function"==typeof d&&nb.call(d)===ob))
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
var d,g=0;
if(e(b))for(d=b.length;
g<d&&!1!==c.call(b[g],g,b[g]);
g++);
else for(g in b)if(!1===c.call(b[g],g,
b[g]))break;
return b
},trim:function(b){
return null==b?"":(b+"").replace(pb,"")
},makeArray:function(b,c){
var d=c||[];
return null!=b&&(e(Object(b))?p.merge(d,"string"==typeof b?[b]:b):cb.call(d,b)),d
},inArray:function(b,c,d){
return null==c?-1:Ia.call(c,b,d)
},merge:function(b,c){
for(var d=+c.length,g=0,l=b.length;
g<d;
g++)b[l++]=c[g];
return b.length=l,b
},grep:function(b,c,d){
for(var g=[],l=0,r=b.length,e=!d;
l<r;
l++)d=!c(b[l],l),d!==e&&g.push(b[l]);
return g
},map:function(b,c,d){
var g,l,r=0,f=[];
if(e(b))for(g=
b.length;
r<g;
r++)l=c(b[r],r,d),null!=l&&f.push(l);
else for(r in b)l=c(b[r],r,d),null!=l&&f.push(l);
return ab.apply([],f)
},guid:1,proxy:function(b,c){
var d,g,l;
if("string"==typeof c&&(d=b[c],c=b,b=d),p.isFunction(b))return g=wa.call(arguments,2),l=function(){
return b.apply(c||this,g.concat(wa.call(arguments)))
},l.guid=b.guid=b.guid||p.guid++,l
},now:Date.now,support:fa
});
"function"==typeof Symbol&&(p.fn[Symbol.iterator]=Aa[Symbol.iterator]);
p.each("Boolean Number String Function Array Date RegExp Object Error Symbol".split(" "),
function(b,c){
Ka["[object "+c+"]"]=c.toLowerCase()
});
var xa,eb=b,ca=function(b,c,d,g){
var l,r,e,f,q,s=c&&c.ownerDocument,j=c?c.nodeType:9;
if(d=d||[],"string"!=typeof b||!b||1!==j&&9!==j&&11!==j)return d;
if(!g&&((c?c.ownerDocument||c:sa)!==Z&&ta(c),c=c||Z,ja)){
if(11!==j&&(f=Pc.exec(b)))if(l=f[1])if(9===j){
if(!(r=c.getElementById(l)))return d;
if(r.id===l)return d.push(r),d
}else{
if(s&&(r=s.getElementById(l))&&rb(c,r)&&r.id===l)return d.push(r),d
}else{
if(f[2])return Ma.apply(d,c.getElementsByTagName(b)),
d;
if((l=f[3])&&ga.getElementsByClassName&&c.getElementsByClassName)return Ma.apply(d,c.getElementsByClassName(l)),d
}if(ga.qsa&&!Gb[b+" "]&&(!ia||!ia.test(b))){
if(1!==j)s=c,q=b;
else if("object"!==c.nodeName.toLowerCase()){
(e=c.getAttribute("id"))?e=e.replace(dc,ec):c.setAttribute("id",e=ha);
r=Na(b);
for(l=r.length;
l--;
)r[l]="#"+e+" "+Ta(r[l]);
q=r.join(",");
s=Sb.test(b)&&fb(c.parentNode)||c
}if(q)try{
return Ma.apply(d,s.querySelectorAll(q)),d
}catch(m){

}finally{
e===ha&&c.removeAttribute("id")
}
}
}return gb(b.replace(Hb,
"$1"),c,d,g)
},hb=function(){
function b(d,g){
return c.push(d+" ")>X.cacheLength&&delete b[c.shift()],b[d+" "]=g
}var c=[];
return b
},ma=function(b){
return b[ha]=!0,b
},pa=function(b){
var c=Z.createElement("fieldset");
try{
return!!b(c)
}catch(d){
return!1
}finally{
c.parentNode&&c.parentNode.removeChild(c)
}
},ib=function(b,c){
for(var d=b.split("|"),g=d.length;
g--;
)X.attrHandle[d[g]]=c
},sb=function(b,c){
var d=c&&b,g=d&&1===b.nodeType&&1===c.nodeType&&b.sourceIndex-c.sourceIndex;
if(g)return g;
if(d)for(;
d=d.nextSibling;
)if(d===
c)return-1;
return b?1:-1
},tb=function(b){
return function(c){
return"input"===c.nodeName.toLowerCase()&&c.type===b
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
},Ba=function(b){
return ma(function(c){
return c=
+c,ma(function(d,g){
for(var l,r=b([],d.length,c),e=r.length;
e--;
)d[l=r[e]]&&(d[l]=!(g[l]=d[l]))
})
})
},fb=function(b){
return b&&"undefined"!=typeof b.getElementsByTagName&&b
},vb=function(){

},Ta=function(b){
for(var c=0,d=b.length,g="";
c<d;
c++)g+=b[c].value;
return g
},Ua=function(b,c,d){
var g=c.dir,l=c.next,r=l||g,e=d&&"parentNode"===r,f=Rc++;
return c.first?function(c,d,l){
for(;
c=c[g];
)if(1===c.nodeType||e)return b(c,d,l);
return!1
}:function(c,d,q){
var s,j,m,W=[Ca,f];
if(q)for(;
c=c[g];
){
if((1===c.nodeType||
e)&&b(c,d,q))return!0
}else for(;
c=c[g];
)if(1===c.nodeType||e)if(m=c[ha]||(c[ha]={

}),j=m[c.uniqueID]||(m[c.uniqueID]={

}),l&&l===c.nodeName.toLowerCase())c=c[g]||c;
else{
if((s=j[r])&&s[0]===Ca&&s[1]===f)return W[2]=s[2];
if(j[r]=W,W[2]=b(c,d,q))return!0
}return!1
}
},Va=function(b){
return 1<b.length?function(c,d,g){
for(var l=b.length;
l--;
)if(!b[l](c,d,g))return!1;
return!0
}:b[0]
},Oa=function(b,c,d,g,l){
for(var r,e=[],f=0,q=b.length,s=null!=c;
f<q;
f++)(r=b[f])&&(d&&!d(r,g,l)||(e.push(r),s&&c.push(f)));
return e
},
Wa=function(b,c,d,g,l,r){
return g&&!g[ha]&&(g=Wa(g)),l&&!l[ha]&&(l=Wa(l,r)),ma(function(r,e,f,q){
var s,j,m=[],M=[],u=e.length,p;
if(!(p=r)){
p=c||"*";
for(var x=f.nodeType?[f]:f,D=[],J=0,ba=x.length;
J<ba;
J++)ca(p,x[J],D);
p=D
}p=!b||!r&&c?p:Oa(p,m,b,f,q);
x=d?l||(r?b:u||g)?[]:e:p;
if(d&&d(p,x,f,q),g){
s=Oa(x,M);
g(s,[],f,q);
for(f=s.length;
f--;
)(j=s[f])&&(x[M[f]]=!(p[M[f]]=j))
}if(r){
if(l||b){
if(l){
s=[];
for(f=x.length;
f--;
)(j=x[f])&&s.push(p[f]=j);
l(null,x=[],s,q)
}for(f=x.length;
f--;
)(j=x[f])&&-1<(s=l?Xa(r,
j):m[f])&&(r[s]=!(e[s]=j))
}
}else x=Oa(x===e?x.splice(u,x.length):x),l?l(null,e,x,q):Ma.apply(e,x)
})
},Ya=function(b){
var c,d,g,l=b.length,r=X.relative[b[0].type];
d=r||X.relative[" "];
for(var e=r?1:0,f=Ua(function(b){
return b===c
},d,!0),q=Ua(function(b){
return-1<Xa(c,b)
},d,!0),s=[function(b,d,g){
b=!r&&(g||d!==Pa)||((c=d).nodeType?f(b,d,g):q(b,d,g));
return c=null,b
}];
e<l;
e++)if(d=X.relative[b[e].type])s=[Ua(Va(s),d)];
else{
if(d=X.filter[b[e].type].apply(null,b[e].matches),d[ha]){
for(g=++e;
g<l&&!X.relative[b[g].type];
g++);

return Wa(1<e&&Va(s),1<e&&Ta(b.slice(0,e-1).concat({
value:" "===b[e-2].type?"*":""
})).replace(Hb,"$1"),d,e<g&&Ya(b.slice(e,g)),g<l&&Ya(b=b.slice(g)),g<l&&Ta(b))
}s.push(d)
}return Va(s)
},Da,ga,X,Qa,jb,Na,Za,gb,Pa,ua,Ea,ta,Z,ka,ja,ia,ya,Ra,rb,ha="sizzle"+1*new Date,sa=eb.document,Ca=0,Rc=0,fc=hb(),gc=hb(),Gb=hb(),Tb=function(b,c){
return b===c&&(Ea=!0),0
},Sc={

}.hasOwnProperty,$a=[],Tc=$a.pop,Uc=$a.push,Ma=$a.push,hc=$a.slice,Xa=function(b,c){
for(var d=0,g=b.length;
d<g;
d++)if(b[d]===c)return d;
return-1
},
Vc=/[\x20\t\r\n\f]+/g,Hb=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,Wc=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,Xc=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,Yc=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,Zc=RegExp(":((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:\\((('((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\")|((?:\\\\.|[^\\\\()[\\]]|\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:[\\x20\\t\\r\\n\\f]*([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|((?:\\\\.|[\\w-]|[^\x00-\\xa0])+))|)[\\x20\\t\\r\\n\\f]*\\])*)|.*)\\)|)"),
$c=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,Jb={
ID:/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,TAG:/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,ATTR:RegExp("^\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:[\\x20\\t\\r\\n\\f]*([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|((?:\\\\.|[\\w-]|[^\x00-\\xa0])+))|)[\\x20\\t\\r\\n\\f]*\\]"),PSEUDO:RegExp("^:((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:\\((('((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\")|((?:\\\\.|[^\\\\()[\\]]|\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:[\\x20\\t\\r\\n\\f]*([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|((?:\\\\.|[\\w-]|[^\x00-\\xa0])+))|)[\\x20\\t\\r\\n\\f]*\\])*)|.*)\\)|)"),
CHILD:RegExp("^:(only|first|last|nth|nth-last)-(child|of-type)(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)","i"),bool:RegExp("^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$","i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)",
"i")
},ad=/^(?:input|select|textarea|button)$/i,bd=/^h\d$/i,wb=/^[^{
]+\{
\s*\[native \w/,Pc=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,Sb=/[+~]/,Fa=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,Ga=function(b,c,d){
b="0x"+c-65536;
return b!==b||d?c:0>b?String.fromCharCode(b+65536):String.fromCharCode(b>>10|55296,1023&b|56320)
},dc=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,ec=function(b,c){
return c?"\x00"===b?"\ufffd":b.slice(0,-1)+"\\"+b.charCodeAt(b.length-1).toString(16)+" ":"\\"+b
},ic=function(){
ta()
},
Qc=Ua(function(b){
return!0===b.disabled&&("form"in b||"label"in b)
},{
dir:"parentNode",next:"legend"
});
try{
Ma.apply($a=hc.call(sa.childNodes),sa.childNodes),$a[sa.childNodes.length].nodeType
}catch(Ed){
Ma={
apply:$a.length?function(b,c){
Uc.apply(b,hc.call(c))
}:function(b,c){
for(var d=b.length,g=0;
b[d++]=c[g++];
);
b.length=d-1
}
}
}ga=ca.support={

};
jb=ca.isXML=function(b){
b=b&&(b.ownerDocument||b).documentElement;
return!!b&&"HTML"!==b.nodeName
};
ta=ca.setDocument=function(b){
var c,d;
b=b?b.ownerDocument||b:
sa;
return b!==Z&&9===b.nodeType&&b.documentElement?(Z=b,ka=Z.documentElement,ja=!jb(Z),sa!==Z&&(d=Z.defaultView)&&d.top!==d&&(d.addEventListener?d.addEventListener("unload",ic,!1):d.attachEvent&&d.attachEvent("onunload",ic)),ga.attributes=pa(function(b){
return b.className="i",!b.getAttribute("className")
}),ga.getElementsByTagName=pa(function(b){
return b.appendChild(Z.createComment("")),!b.getElementsByTagName("*").length
}),ga.getElementsByClassName=wb.test(Z.getElementsByClassName),ga.getById=pa(function(b){
return ka.appendChild(b).id=
ha,!Z.getElementsByName||!Z.getElementsByName(ha).length
}),ga.getById?(X.filter.ID=function(b){
var c=b.replace(Fa,Ga);
return function(b){
return b.getAttribute("id")===c
}
},X.find.ID=function(b,c){
if("undefined"!=typeof c.getElementById&&ja){
var d=c.getElementById(b);
return d?[d]:[]
}
}):(X.filter.ID=function(b){
var c=b.replace(Fa,Ga);
return function(b){
return(b="undefined"!=typeof b.getAttributeNode&&b.getAttributeNode("id"))&&b.value===c
}
},X.find.ID=function(b,c){
if("undefined"!=typeof c.getElementById&&
ja){
var d,g,l,da=c.getElementById(b);
if(da){
if(d=da.getAttributeNode("id"),d&&d.value===b)return[da];
l=c.getElementsByName(b);
for(g=0;
da=l[g++];
)if(d=da.getAttributeNode("id"),d&&d.value===b)return[da]
}return[]
}
}),X.find.TAG=ga.getElementsByTagName?function(b,c){
return"undefined"!=typeof c.getElementsByTagName?c.getElementsByTagName(b):ga.qsa?c.querySelectorAll(b):void 0
}:function(b,c){
var d,g=[],l=0,da=c.getElementsByTagName(b);
if("*"===b){
for(;
d=da[l++];
)1===d.nodeType&&g.push(d);
return g
}return da
},
X.find.CLASS=ga.getElementsByClassName&&function(b,c){
if("undefined"!=typeof c.getElementsByClassName&&ja)return c.getElementsByClassName(b)
},ya=[],ia=[],(ga.qsa=wb.test(Z.querySelectorAll))&&(pa(function(b){
ka.appendChild(b).innerHTML="<a id='"+ha+"'></a><select id='"+ha+"-\r\\' msallowcapture=''><option selected=''></option></select>";
b.querySelectorAll("[msallowcapture^='']").length&&ia.push("[*^$]=[\\x20\\t\\r\\n\\f]*(?:''|\"\")");
b.querySelectorAll("[selected]").length||ia.push("\\[[\\x20\\t\\r\\n\\f]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)");

b.querySelectorAll("[id~="+ha+"-]").length||ia.push("~=");
b.querySelectorAll(":checked").length||ia.push(":checked");
b.querySelectorAll("a#"+ha+"+*").length||ia.push(".#.+[+~]")
}),pa(function(b){
b.innerHTML="<a href='' disabled='disabled'></a><select disabled='disabled'><option/></select>";
var c=Z.createElement("input");
c.setAttribute("type","hidden");
b.appendChild(c).setAttribute("name","D");
b.querySelectorAll("[name=d]").length&&ia.push("name[\\x20\\t\\r\\n\\f]*[*^$|!~]?=");
2!==b.querySelectorAll(":enabled").length&&
ia.push(":enabled",":disabled");
ka.appendChild(b).disabled=!0;
2!==b.querySelectorAll(":disabled").length&&ia.push(":enabled",":disabled");
b.querySelectorAll("*,:x");
ia.push(",.*:")
})),(ga.matchesSelector=wb.test(Ra=ka.matches||ka.webkitMatchesSelector||ka.mozMatchesSelector||ka.oMatchesSelector||ka.msMatchesSelector))&&pa(function(b){
ga.disconnectedMatch=Ra.call(b,"*");
Ra.call(b,"[s!='']:x");
ya.push("!=",":((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:\\((('((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\")|((?:\\\\.|[^\\\\()[\\]]|\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:[\\x20\\t\\r\\n\\f]*([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|((?:\\\\.|[\\w-]|[^\x00-\\xa0])+))|)[\\x20\\t\\r\\n\\f]*\\])*)|.*)\\)|)")
}),
ia=ia.length&&RegExp(ia.join("|")),ya=ya.length&&RegExp(ya.join("|")),c=wb.test(ka.compareDocumentPosition),rb=c||wb.test(ka.contains)?function(b,c){
var d=9===b.nodeType?b.documentElement:b,g=c&&c.parentNode;
return b===g||!(!g||1!==g.nodeType||!(d.contains?d.contains(g):b.compareDocumentPosition&&16&b.compareDocumentPosition(g)))
}:function(b,c){
if(c)for(;
c=c.parentNode;
)if(c===b)return!0;
return!1
},Tb=c?function(b,c){
if(b===c)return Ea=!0,0;
var d=!b.compareDocumentPosition-!c.compareDocumentPosition;

return d?d:(d=(b.ownerDocument||b)===(c.ownerDocument||c)?b.compareDocumentPosition(c):1,1&d||!ga.sortDetached&&c.compareDocumentPosition(b)===d?b===Z||b.ownerDocument===sa&&rb(sa,b)?-1:c===Z||c.ownerDocument===sa&&rb(sa,c)?1:ua?Xa(ua,b)-Xa(ua,c):0:4&d?-1:1)
}:function(b,c){
if(b===c)return Ea=!0,0;
var d,g=0;
d=b.parentNode;
var l=c.parentNode,da=[b],r=[c];
if(!d||!l)return b===Z?-1:c===Z?1:d?-1:l?1:ua?Xa(ua,b)-Xa(ua,c):0;
if(d===l)return sb(b,c);
for(d=b;
d=d.parentNode;
)da.unshift(d);
for(d=c;
d=d.parentNode;
)r.unshift(d);

for(;
da[g]===r[g];
)g++;
return g?sb(da[g],r[g]):da[g]===sa?-1:r[g]===sa?1:0
},Z):Z
};
ca.matches=function(b,c){
return ca(b,null,null,c)
};
ca.matchesSelector=function(b,c){
if((b.ownerDocument||b)!==Z&&ta(b),c=c.replace(Yc,"='$1']"),ga.matchesSelector&&ja&&!Gb[c+" "]&&(!ya||!ya.test(c))&&(!ia||!ia.test(c)))try{
var d=Ra.call(b,c);
if(d||ga.disconnectedMatch||b.document&&11!==b.document.nodeType)return d
}catch(g){

}return 0<ca(c,Z,null,[b]).length
};
ca.contains=function(b,c){
return(b.ownerDocument||b)!==Z&&ta(b),
rb(b,c)
};
ca.attr=function(b,c){
(b.ownerDocument||b)!==Z&&ta(b);
var d=X.attrHandle[c.toLowerCase()],d=d&&Sc.call(X.attrHandle,c.toLowerCase())?d(b,c,!ja):void 0;
return void 0!==d?d:ga.attributes||!ja?b.getAttribute(c):(d=b.getAttributeNode(c))&&d.specified?d.value:null
};
ca.escape=function(b){
return(b+"").replace(dc,ec)
};
ca.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
ca.uniqueSort=function(b){
var c,d=[],g=0,l=0;
if(Ea=!ga.detectDuplicates,ua=!ga.sortStable&&b.slice(0),
b.sort(Tb),Ea){
for(;
c=b[l++];
)c===b[l]&&(g=d.push(l));
for(;
g--;
)b.splice(d[g],1)
}return ua=null,b
};
Qa=ca.getText=function(b){
var c,d="",g=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=b.nextSibling)d+=Qa(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[g++];
)d+=Qa(c);
return d
};
X=ca.selectors={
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
return b[1]=b[1].replace(Fa,Ga),b[3]=(b[3]||b[4]||b[5]||"").replace(Fa,Ga),"~="===b[2]&&(b[3]=" "+b[3]+" "),b.slice(0,4)
},CHILD:function(b){
return b[1]=b[1].toLowerCase(),"nth"===b[1].slice(0,3)?(b[3]||ca.error(b[0]),b[4]=+(b[4]?b[5]+(b[6]||1):2*("even"===b[3]||"odd"===b[3])),b[5]=+(b[7]+b[8]||"odd"===b[3])):b[3]&&ca.error(b[0]),b
},PSEUDO:function(b){
var c,d=!b[6]&&b[2];
return Jb.CHILD.test(b[0])?null:(b[3]?
b[2]=b[4]||b[5]||"":d&&Zc.test(d)&&(c=Na(d,!0))&&(c=d.indexOf(")",d.length-c)-d.length)&&(b[0]=b[0].slice(0,c),b[2]=d.slice(0,c)),b.slice(0,3))
}
},filter:{
TAG:function(b){
var c=b.replace(Fa,Ga).toLowerCase();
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
return function(g){
g=ca.attr(g,b);
return null==g?"!="===c:!c||(g+="","="===c?g===d:"!="===c?g!==d:"^="===c?d&&0===g.indexOf(d):"*="===c?d&&-1<g.indexOf(d):"$="===c?d&&g.slice(-d.length)===d:"~="===c?-1<(" "+g.replace(Vc," ")+" ").indexOf(d):"|="===c&&(g===d||g.slice(0,d.length+1)===d+"-"))
}
},CHILD:function(b,c,d,g,l){
var r="nth"!==b.slice(0,3),e="last"!==b.slice(-4),f="of-type"===c;
return 1===g&&0===l?function(b){
return!!b.parentNode
}:
function(c,d,s){
var q,j,m,W,M,u;
d=r!==e?"nextSibling":"previousSibling";
var x=c.parentNode,p=f&&c.nodeName.toLowerCase();
s=!s&&!f;
var D=!1;
if(x){
if(r){
for(;
d;
){
for(W=c;
W=W[d];
)if(f?W.nodeName.toLowerCase()===p:1===W.nodeType)return!1;
u=d="only"===b&&!u&&"nextSibling"
}return!0
}if(u=[e?x.firstChild:x.lastChild],e&&s){
W=x;
m=W[ha]||(W[ha]={

});
j=m[W.uniqueID]||(m[W.uniqueID]={

});
q=j[b]||[];
D=(M=q[0]===Ca&&q[1])&&q[2];
for(W=M&&x.childNodes[M];
W=++M&&W&&W[d]||(D=M=0)||u.pop();
)if(1===W.nodeType&&++D&&W===
c){
j[b]=[Ca,M,D];
break
}
}else if(s&&(W=c,m=W[ha]||(W[ha]={

}),j=m[W.uniqueID]||(m[W.uniqueID]={

}),q=j[b]||[],M=q[0]===Ca&&q[1],D=M),!1===D)for(;
(W=++M&&W&&W[d]||(D=M=0)||u.pop())&&(!(f?W.nodeName.toLowerCase()===p:1===W.nodeType)||!++D||!(s&&(m=W[ha]||(W[ha]={

}),j=m[W.uniqueID]||(m[W.uniqueID]={

}),j[b]=[Ca,D]),W===c));
);
return D-=l,D===g||0===D%g&&0<=D/g
}
}
},PSEUDO:function(b,c){
var d,g=X.pseudos[b]||X.setFilters[b.toLowerCase()]||ca.error("unsupported pseudo: "+b);
return g[ha]?g(c):1<g.length?(d=[b,
b,"",c],X.setFilters.hasOwnProperty(b.toLowerCase())?ma(function(b,d){
for(var l,r=g(b,c),e=r.length;
e--;
)l=Xa(b,r[e]),b[l]=!(d[l]=r[e])
}):function(b){
return g(b,0,d)
}):g
}
},pseudos:{
not:ma(function(b){
var c=[],d=[],g=Za(b.replace(Hb,"$1"));
return g[ha]?ma(function(b,c,d,l){
var r;
d=g(b,null,l,[]);
for(l=b.length;
l--;
)(r=d[l])&&(b[l]=!(c[l]=r))
}):function(b,l,r){
return c[0]=b,g(c,null,r,d),c[0]=null,!d.pop()
}
}),has:ma(function(b){
return function(c){
return 0<ca(b,c).length
}
}),contains:ma(function(b){
return b=
b.replace(Fa,Ga),function(c){
return-1<(c.textContent||c.innerText||Qa(c)).indexOf(b)
}
}),lang:ma(function(b){
return $c.test(b||"")||ca.error("unsupported lang: "+b),b=b.replace(Fa,Ga).toLowerCase(),function(c){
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
return b===Z.activeElement&&(!Z.hasFocus||Z.hasFocus())&&!(!b.type&&!b.href&&!~b.tabIndex)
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
return!X.pseudos.empty(b)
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
},first:Ba(function(){
return[0]
}),last:Ba(function(b,c){
return[c-1]
}),eq:Ba(function(b,c,d){
return[0>d?d+c:d]
}),even:Ba(function(b,c){
for(var d=0;
d<c;
d+=2)b.push(d);
return b
}),odd:Ba(function(b,c){
for(var d=1;
d<
c;
d+=2)b.push(d);
return b
}),lt:Ba(function(b,c,d){
for(c=0>d?d+c:d;
0<=--c;
)b.push(c);
return b
}),gt:Ba(function(b,c,d){
for(d=0>d?d+c:d;
++d<c;
)b.push(d);
return b
})
}
};
X.pseudos.nth=X.pseudos.eq;
for(Da in{
radio:!0,checkbox:!0,file:!0,password:!0,image:!0
})X.pseudos[Da]=tb(Da);
for(Da in{
submit:!0,reset:!0
})X.pseudos[Da]=Ib(Da);
vb.prototype=X.filters=X.pseudos;
X.setFilters=new vb;
Na=ca.tokenize=function(b,c){
var d,g,l,r,e,f,s;
if(e=gc[b+" "])return c?0:e.slice(0);
e=b;
f=[];
for(s=X.preFilter;
e;
){
d&&!(g=Wc.exec(e))||
(g&&(e=e.slice(g[0].length)||e),f.push(l=[]));
d=!1;
(g=Xc.exec(e))&&(d=g.shift(),l.push({
value:d,type:g[0].replace(Hb," ")
}),e=e.slice(d.length));
for(r in X.filter)!(g=Jb[r].exec(e))||s[r]&&!(g=s[r](g))||(d=g.shift(),l.push({
value:d,type:r,matches:g
}),e=e.slice(d.length));
if(!d)break
}return c?e.length:e?ca.error(b):gc(b,f).slice(0)
};
xa=(Za=ca.compile=function(b,c){
var d,g=[],l=[],r=Gb[b+" "];
if(!r){
c||(c=Na(b));
for(d=c.length;
d--;
)r=Ya(c[d]),r[ha]?g.push(r):l.push(r);
d=Gb;
var e=0<g.length,f=0<l.length,
r=function(b,c,d,r,da){
var s,q,j,m=0,M="0",W=b&&[],u=[],x=Pa,p=b||f&&X.find.TAG("*",da),D=Ca+=null==x?1:Math.random()||0.1,J=p.length;
for(da&&(Pa=c===Z||c||da);
M!==J&&null!=(s=p[M]);
M++){
if(f&&s){
q=0;
for(c||s.ownerDocument===Z||(ta(s),d=!ja);
j=l[q++];
)if(j(s,c||Z,d)){
r.push(s);
break
}da&&(Ca=D)
}e&&((s=!j&&s)&&m--,b&&W.push(s))
}if(m+=M,e&&M!==m){
for(q=0;
j=g[q++];
)j(W,u,c,d);
if(b){
if(0<m)for(;
M--;
)W[M]||u[M]||(u[M]=Tc.call(r));
u=Oa(u)
}Ma.apply(r,u);
da&&!b&&0<u.length&&1<m+g.length&&ca.uniqueSort(r)
}return da&&
(Ca=D,Pa=x),W
},r=e?ma(r):r,r=d(b,r);
r.selector=b
}return r
},gb=ca.select=function(b,c,d,g){
var l,r,e,f,s,q="function"==typeof b&&b,j=!g&&Na(b=q.selector||b);
if(d=d||[],1===j.length){
if(r=j[0]=j[0].slice(0),2<r.length&&"ID"===(e=r[0]).type&&9===c.nodeType&&ja&&X.relative[r[1].type]){
if(c=(X.find.ID(e.matches[0].replace(Fa,Ga),c)||[])[0],!c)return d;
q&&(c=c.parentNode);
b=b.slice(r.shift().value.length)
}for(l=Jb.needsContext.test(b)?0:r.length;
l--&&!(e=r[l],X.relative[f=e.type]);
)if((s=X.find[f])&&(g=
s(e.matches[0].replace(Fa,Ga),Sb.test(r[0].type)&&fb(c.parentNode)||c))){
if(r.splice(l,1),b=g.length&&Ta(r),!b)return Ma.apply(d,g),d;
break
}
}return(q||Za(b,j))(g,c,!ja,d,!c||Sb.test(b)&&fb(c.parentNode)||c),d
},ga.sortStable=ha.split("").sort(Tb).join("")===ha,ga.detectDuplicates=!!Ea,ta(),ga.sortDetached=pa(function(b){
return 1&b.compareDocumentPosition(Z.createElement("fieldset"))
}),pa(function(b){
return b.innerHTML="<a href='#'></a>","#"===b.firstChild.getAttribute("href")
})||ib("type|href|height|width",
function(b,c,d){
if(!d)return b.getAttribute(c,"type"===c.toLowerCase()?1:2)
}),ga.attributes&&pa(function(b){
return b.innerHTML="<input/>",b.firstChild.setAttribute("value",""),""===b.firstChild.getAttribute("value")
})||ib("value",function(b,c,d){
if(!d&&"input"===b.nodeName.toLowerCase())return b.defaultValue
}),pa(function(b){
return null==b.getAttribute("disabled")
})||ib("checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped",function(b,
c,d){
var g;
if(!d)return!0===b[c]?c.toLowerCase():(g=b.getAttributeNode(c))&&g.specified?g.value:null
}),ca);
p.find=xa;
p.expr=xa.selectors;
p.expr[":"]=p.expr.pseudos;
p.uniqueSort=p.unique=xa.uniqueSort;
p.text=xa.getText;
p.isXMLDoc=xa.isXML;
p.contains=xa.contains;
p.escapeSelector=xa.escape;
var kb=function(b,c,d){
for(var g=[],l=void 0!==d;
(b=b[c])&&9!==b.nodeType;
)if(1===b.nodeType){
if(l&&p(b).is(d))break;
g.push(b)
}return g
},jc=function(b,c){
for(var d=[];
b;
b=b.nextSibling)1===b.nodeType&&b!==c&&d.push(b);

return d
},kc=p.expr.match.needsContext,lc=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,Gc=/^.[^:#\[\.,]*$/;
p.filter=function(b,c,d){
var g=c[0];
return d&&(b=":not("+b+")"),1===c.length&&1===g.nodeType?p.find.matchesSelector(g,b)?[g]:[]:p.find.matches(b,p.grep(c,function(b){
return 1===b.nodeType
}))
};
p.fn.extend({
find:function(b){
var c,d,g=this.length,l=this;
if("string"!=typeof b)return this.pushStack(p(b).filter(function(){
for(c=0;
c<g;
c++)if(p.contains(l[c],this))return!0
}));
d=
this.pushStack([]);
for(c=0;
c<g;
c++)p.find(b,l[c],d);
return 1<g?p.uniqueSort(d):d
},filter:function(b){
return this.pushStack(j(this,b||[],!1))
},not:function(b){
return this.pushStack(j(this,b||[],!0))
},is:function(b){
return!!j(this,"string"==typeof b&&kc.test(b)?p(b):b||[],!1).length
}
});
var mc,cd=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(p.fn.init=function(b,c,d){
var g,l;
if(!b)return this;
if(d=d||mc,"string"==typeof b){
if(g="<"===b[0]&&">"===b[b.length-1]&&3<=b.length?[null,b,null]:cd.exec(b),!g||!g[1]&&
c)return!c||c.jquery?(c||d).find(b):this.constructor(c).find(b);
if(g[1]){
if(c=c instanceof p?c[0]:c,p.merge(this,p.parseHTML(g[1],c&&c.nodeType?c.ownerDocument||c:Y,!0)),lc.test(g[1])&&p.isPlainObject(c))for(g in c)p.isFunction(this[g])?this[g](c[g]):this.attr(g,c[g]);
return this
}return l=Y.getElementById(g[2]),l&&(this[0]=l,this.length=1),this
}return b.nodeType?(this[0]=b,this.length=1,this):p.isFunction(b)?void 0!==d.ready?d.ready(b):b(p):p.makeArray(b,this)
}).prototype=p.fn;
mc=p(Y);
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
var d,g=0,l=this.length,r=[],e="string"!=typeof b&&p(b);
if(!kc.test(b))for(;
g<l;
g++)for(d=this[g];
d&&d!==c;
d=d.parentNode)if(11>d.nodeType&&(e?-1<e.index(d):1===d.nodeType&&p.find.matchesSelector(d,b))){
r.push(d);
break
}return this.pushStack(1<r.length?p.uniqueSort(r):r)
},index:function(b){
return b?
"string"==typeof b?Ia.call(p(b),this[0]):Ia.call(this,b.jquery?b[0]:b):this[0]&&this[0].parentNode?this.first().prevAll().length:-1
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
return n(b,
"nextSibling")
},prev:function(b){
return n(b,"previousSibling")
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
p.fn[b]=function(d,g){
var l=p.map(this,c,d);
return"Until"!==b.slice(-5)&&(g=d),g&&"string"==typeof g&&(l=p.filter(g,l)),1<this.length&&(ed[b]||p.uniqueSort(l),dd.test(b)&&l.reverse()),this.pushStack(l)
}
});
var ra=/[^\x20\t\r\n\f]+/g;
p.Callbacks=function(b){
var c;
if("string"==typeof b){
var d={

};
c=(p.each(b.match(ra)||[],function(b,c){
d[c]=!0
}),d)
}else c=p.extend({

},b);
b=c;
var g,l,r,e,f=[],s=[],q=-1,j=function(){
e=e||b.once;
for(r=g=!0;
s.length;
q=-1)for(l=s.shift();
++q<f.length;
)!1===f[q].apply(l[0],
l[1])&&b.stopOnFalse&&(q=f.length,l=!1);
b.memory||(l=!1);
g=!1;
e&&(f=l?[]:"")
},m={
add:function(){
return f&&(l&&!g&&(q=f.length-1,s.push(l)),function Mc(c){
p.each(c,function(c,d){
p.isFunction(d)?b.unique&&m.has(d)||f.push(d):d&&d.length&&"string"!==p.type(d)&&Mc(d)
})
}(arguments),l&&!g&&j()),this
},remove:function(){
return p.each(arguments,function(b,c){
for(var d;
-1<(d=p.inArray(c,f,d));
)f.splice(d,1),d<=q&&q--
}),this
},has:function(b){
return b?-1<p.inArray(b,f):0<f.length
},empty:function(){
return f&&
(f=[]),this
},disable:function(){
return e=s=[],f=l="",this
},disabled:function(){
return!f
},lock:function(){
return e=s=[],l||g||(f=l=""),this
},locked:function(){
return!!e
},fireWith:function(b,c){
return e||(c=c||[],c=[b,c.slice?c.slice():c],s.push(c),g||j()),this
},fire:function(){
return m.fireWith(this,arguments),this
},fired:function(){
return!!r
}
};
return m
};
p.extend({
Deferred:function(c){
var d=[["notify","progress",p.Callbacks("memory"),p.Callbacks("memory"),2],["resolve","done",p.Callbacks("once memory"),
p.Callbacks("once memory"),0,"resolved"],["reject","fail",p.Callbacks("once memory"),p.Callbacks("once memory"),1,"rejected"]],l="pending",r={
state:function(){
return l
},always:function(){
return e.done(arguments).fail(arguments),this
},"catch":function(b){
return r.then(null,b)
},pipe:function(){
var b=arguments;
return p.Deferred(function(c){
p.each(d,function(d,g){
var l=p.isFunction(b[g[4]])&&b[g[4]];
e[g[1]](function(){
var b=l&&l.apply(this,arguments);
b&&p.isFunction(b.promise)?b.promise().progress(c.notify).done(c.resolve).fail(c.reject):
c[g[0]+"With"](this,l?[b]:arguments)
})
});
b=null
}).promise()
},then:function(c,l,r){
function e(c,d,l,r){
return function(){
var s=this,q=arguments,j=function(){
var b,j;
if(!(c<f)){
if(b=l.apply(s,q),b===d.promise())throw new TypeError("Thenable self-resolution");
j=b&&("object"==typeof b||"function"==typeof b)&&b.then;
p.isFunction(j)?r?j.call(b,e(f,d,m,r),e(f,d,g,r)):(f++,j.call(b,e(f,d,m,r),e(f,d,g,r),e(f,d,m,d.notifyWith))):(l!==m&&(s=void 0,q=[b]),(r||d.resolveWith)(s,q))
}
},da=r?j:function(){
try{
j()
}catch(b){
p.Deferred.exceptionHook&&
p.Deferred.exceptionHook(b,da.stackTrace),c+1>=f&&(l!==g&&(s=void 0,q=[b]),d.rejectWith(s,q))
}
};
c?da():(p.Deferred.getStackHook&&(da.stackTrace=p.Deferred.getStackHook()),b.setTimeout(da))
}
}var f=0;
return p.Deferred(function(b){
d[0][3].add(e(0,b,p.isFunction(r)?r:m,b.notifyWith));
d[1][3].add(e(0,b,p.isFunction(c)?c:m));
d[2][3].add(e(0,b,p.isFunction(l)?l:g))
}).promise()
},promise:function(b){
return null!=b?p.extend(b,r):r
}
},e={

};
return p.each(d,function(b,c){
var g=c[2],f=c[5];
r[c[1]]=g.add;
f&&g.add(function(){
l=
f
},d[3-b][2].disable,d[0][2].lock);
g.add(c[3].fire);
e[c[0]]=function(){
return e[c[0]+"With"](this===e?void 0:this,arguments),this
};
e[c[0]+"With"]=g.fireWith
}),r.promise(e),c&&c.call(e,e),e
},when:function(b){
var c=arguments.length,d=c,g=Array(d),l=wa.call(arguments),r=p.Deferred(),e=function(b){
return function(d){
g[b]=this;
l[b]=1<arguments.length?wa.call(arguments):d;
--c||r.resolveWith(g,l)
}
};
if(1>=c&&(u(b,r.done(e(d)).resolve,r.reject,!c),"pending"===r.state()||p.isFunction(l[d]&&l[d].then)))return r.then();

for(;
d--;
)u(l[d],e(d),r.reject);
return r.promise()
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
b?--p.readyWait:p.isReady)||(p.isReady=!0,!0!==b&&0<--p.readyWait||Ub.resolveWith(Y,[p]))
}
});
p.ready.then=Ub.then;
"complete"===Y.readyState||"loading"!==Y.readyState&&!Y.documentElement.doScroll?b.setTimeout(p.ready):(Y.addEventListener("DOMContentLoaded",z),b.addEventListener("load",z));
var Ha=function(b,c,d,g,l,r,e){
var f=0,s=b.length,q=null==d;
if("object"===p.type(d))for(f in l=!0,d)Ha(b,c,f,d[f],!0,r,e);
else if(void 0!==g&&(l=!0,p.isFunction(g)||(e=!0),q&&(e?(c.call(b,g),c=null):(q=c,c=function(b,
c,d){
return q.call(p(b),d)
})),c))for(;
f<s;
f++)c(b[f],d,e?g:g.call(b[f],f,c(b[f],d)));
return l?b:q?c.call(b):s?c(b[0],d):r
},Kb=function(b){
return 1===b.nodeType||9===b.nodeType||!+b.nodeType
};
B.uid=1;
B.prototype={
cache:function(b){
var c=b[this.expando];
return c||(c={

},Kb(b)&&(b.nodeType?b[this.expando]=c:Object.defineProperty(b,this.expando,{
value:c,configurable:!0
}))),c
},set:function(b,c,d){
var g;
b=this.cache(b);
if("string"==typeof c)b[p.camelCase(c)]=d;
else for(g in c)b[p.camelCase(g)]=c[g];
return b
},
get:function(b,c){
return void 0===c?this.cache(b):b[this.expando]&&b[this.expando][p.camelCase(c)]
},access:function(b,c,d){
return void 0===c||c&&"string"==typeof c&&void 0===d?this.get(b,c):(this.set(b,c,d),void 0!==d?d:c)
},remove:function(b,c){
var d,g=b[this.expando];
if(void 0!==g){
if(void 0!==c){
Array.isArray(c)?c=c.map(p.camelCase):(c=p.camelCase(c),c=c in g?[c]:c.match(ra)||[]);
for(d=c.length;
d--;
)delete g[c[d]]
}(void 0===c||p.isEmptyObject(g))&&(b.nodeType?b[this.expando]=void 0:delete b[this.expando])
}
},
hasData:function(b){
b=b[this.expando];
return void 0!==b&&!p.isEmptyObject(b)
}
};
var T=new B,na=new B,Ic=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,Hc=/[A-Z]/g;
p.extend({
hasData:function(b){
return na.hasData(b)||T.hasData(b)
},data:function(b,c,d){
return na.access(b,c,d)
},removeData:function(b,c){
na.remove(b,c)
},_data:function(b,c,d){
return T.access(b,c,d)
},_removeData:function(b,c){
T.remove(b,c)
}
});
p.fn.extend({
data:function(b,c){
var d,g,l,r=this[0],e=r&&r.attributes;
if(void 0===b){
if(this.length&&(l=na.get(r),
1===r.nodeType&&!T.get(r,"hasDataAttrs"))){
for(d=e.length;
d--;
)e[d]&&(g=e[d].name,0===g.indexOf("data-")&&(g=p.camelCase(g.slice(5)),A(r,g,l[g])));
T.set(r,"hasDataAttrs",!0)
}return l
}return"object"==typeof b?this.each(function(){
na.set(this,b)
}):Ha(this,function(c){
var d;
if(r&&void 0===c){
if((d=na.get(r,b),void 0!==d)||(d=A(r,b),void 0!==d))return d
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
var g;
if(b)return c=(c||"fx")+"queue",g=T.get(b,c),d&&(!g||Array.isArray(d)?g=T.access(b,c,p.makeArray(d)):g.push(d)),g||[]
},dequeue:function(b,c){
c=c||"fx";
var d=p.queue(b,c),g=d.length,l=d.shift(),r=p._queueHooks(b,c),e=function(){
p.dequeue(b,c)
};
"inprogress"===l&&(l=d.shift(),g--);
l&&("fx"===c&&d.unshift("inprogress"),delete r.stop,l.call(b,e,r));
!g&&r&&r.empty.fire()
},_queueHooks:function(b,c){
var d=c+"queueHooks";
return T.get(b,d)||T.access(b,d,{
empty:p.Callbacks("once memory").add(function(){
T.remove(b,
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
var d,g=1,l=p.Deferred(),r=this,e=this.length,f=function(){
--g||l.resolveWith(r,
[r])
};
"string"!=typeof b&&(c=b,b=void 0);
for(b=b||"fx";
e--;
)(d=T.get(r[e],b+"queueHooks"))&&d.empty&&(g++,d.empty.add(f));
return f(),l.promise(c)
}
});
var nc=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/.source,mb=RegExp("^(?:([+-])=|)("+nc+")([a-z%]*)$","i"),Sa=["Top","Right","Bottom","Left"],Ab=function(b,c){
return b=c||b,"none"===b.style.display||""===b.style.display&&p.contains(b.ownerDocument,b)&&"none"===p.css(b,"display")
},oc=function(b,c,d,g){
var l,r={

};
for(l in c)r[l]=b.style[l],b.style[l]=c[l];
d=
d.apply(b,g||[]);
for(l in c)b.style[l]=r[l];
return d
},Yb={

};
p.fn.extend({
show:function(){
return C(this,!0)
},hide:function(){
return C(this)
},toggle:function(b){
return"boolean"==typeof b?b?this.show():this.hide():this.each(function(){
Ab(this)?p(this).show():p(this).hide()
})
}
});
var pc=/^(?:checkbox|radio)$/i,Zb=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,$b=/^$|\/(?:java|ecma)script/i,qa={
option:[1,"<select multiple='multiple'>","</select>"],thead:[1,"<table>","</table>"],col:[2,"<table><colgroup>","</colgroup></table>"],
tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],_default:[0,"",""]
};
qa.optgroup=qa.option;
qa.tbody=qa.tfoot=qa.colgroup=qa.caption=qa.thead;
qa.th=qa.td;
var Jc=/<|&#?\w+;
/,Lb=Y.createDocumentFragment().appendChild(Y.createElement("div")),Mb=Y.createElement("input");
Mb.setAttribute("type","radio");
Mb.setAttribute("checked","checked");
Mb.setAttribute("name","t");
Lb.appendChild(Mb);
fa.checkClone=Lb.cloneNode(!0).cloneNode(!0).lastChild.checked;
Lb.innerHTML=
"<textarea>x</textarea>";
fa.noCloneChecked=!!Lb.cloneNode(!0).lastChild.defaultValue;
!0;
var Nb=Y.documentElement,gd=/^key/,hd=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,qc=/^([^.]*)(?:\.(.+)|)/;
p.event={
global:{

},add:function(b,c,d,g,l){
var r,e,f,s,q,j,m,M,u,x;
if(q=T.get(b)){
d.handler&&(r=d,d=r.handler,l=r.selector);
l&&p.find.matchesSelector(Nb,l);
d.guid||(d.guid=p.guid++);
(s=q.events)||(s=q.events={

});
(e=q.handle)||(e=q.handle=function(c){
return"undefined"!=typeof p&&p.event.triggered!==c.type?
p.event.dispatch.apply(b,arguments):void 0
});
c=(c||"").match(ra)||[""];
for(q=c.length;
q--;
)f=qc.exec(c[q])||[],u=x=f[1],f=(f[2]||"").split(".").sort(),u&&(m=p.event.special[u]||{

},u=(l?m.delegateType:m.bindType)||u,m=p.event.special[u]||{

},j=p.extend({
type:u,origType:x,data:g,handler:d,guid:d.guid,selector:l,needsContext:l&&p.expr.match.needsContext.test(l),namespace:f.join(".")
},r),(M=s[u])||(M=s[u]=[],M.delegateCount=0,m.setup&&!1!==m.setup.call(b,g,f,e)||b.addEventListener&&b.addEventListener(u,
e)),m.add&&(m.add.call(b,j),j.handler.guid||(j.handler.guid=d.guid)),l?M.splice(M.delegateCount++,0,j):M.push(j),p.event.global[u]=!0)
}
},remove:function(b,c,d,g,l){
var r,e,f,s,q,j,m,M,u,x,D,J=T.hasData(b)&&T.get(b);
if(J&&(s=J.events)){
c=(c||"").match(ra)||[""];
for(q=c.length;
q--;
)if(f=qc.exec(c[q])||[],u=D=f[1],x=(f[2]||"").split(".").sort(),u){
m=p.event.special[u]||{

};
u=(g?m.delegateType:m.bindType)||u;
M=s[u]||[];
f=f[2]&&RegExp("(^|\\.)"+x.join("\\.(?:.*\\.|)")+"(\\.|$)");
for(e=r=M.length;
r--;
)j=
M[r],!l&&D!==j.origType||d&&d.guid!==j.guid||f&&!f.test(j.namespace)||g&&g!==j.selector&&("**"!==g||!j.selector)||(M.splice(r,1),j.selector&&M.delegateCount--,m.remove&&m.remove.call(b,j));
e&&!M.length&&(m.teardown&&!1!==m.teardown.call(b,x,J.handle)||p.removeEvent(b,u,J.handle),delete s[u])
}else for(u in s)p.event.remove(b,u+c[q],d,g,!0);
p.isEmptyObject(s)&&T.remove(b,"handle events")
}
},dispatch:function(b){
var c=p.event.fix(b),d,g,l,r,e,f,s=Array(arguments.length);
g=(T.get(this,"events")||{

})[c.type]||
[];
var q=p.event.special[c.type]||{

};
s[0]=c;
for(d=1;
d<arguments.length;
d++)s[d]=arguments[d];
if(c.delegateTarget=this,!q.preDispatch||!1!==q.preDispatch.call(this,c)){
f=p.event.handlers.call(this,c,g);
for(d=0;
(r=f[d++])&&!c.isPropagationStopped();
){
c.currentTarget=r.elem;
for(g=0;
(e=r.handlers[g++])&&!c.isImmediatePropagationStopped();
)c.rnamespace&&!c.rnamespace.test(e.namespace)||(c.handleObj=e,c.data=e.data,l=((p.event.special[e.origType]||{

}).handle||e.handler).apply(r.elem,s),void 0!==l&&!1===
(c.result=l)&&(c.preventDefault(),c.stopPropagation()))
}return q.postDispatch&&q.postDispatch.call(this,c),c.result
}
},handlers:function(b,c){
var d,g,l,r,e,f=[],s=c.delegateCount,q=b.target;
if(s&&q.nodeType&&!("click"===b.type&&1<=b.button))for(;
q!==this;
q=q.parentNode||this)if(1===q.nodeType&&("click"!==b.type||!0!==q.disabled)){
r=[];
e={

};
for(d=0;
d<s;
d++)g=c[d],l=g.selector+" ",void 0===e[l]&&(e[l]=g.needsContext?-1<p(l,this).index(q):p.find(l,this,null,[q]).length),e[l]&&r.push(g);
r.length&&f.push({
elem:q,
handlers:r
})
}return q=this,s<c.length&&f.push({
elem:q,handlers:c.slice(s)
}),f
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
if(this!==K()&&this.focus)return this.focus(),!1
},delegateType:"focusin"
},blur:{
trigger:function(){
if(this===K()&&this.blur)return this.blur(),!1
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
return this instanceof p.Event?(b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||void 0===b.defaultPrevented&&!1===b.returnValue?I:O,this.target=b.target&&3===b.target.nodeType?b.target.parentNode:b.target,this.currentTarget=b.currentTarget,this.relatedTarget=b.relatedTarget):this.type=b,c&&p.extend(this,c),this.timeStamp=b&&b.timeStamp||p.now(),void(this[p.expando]=!0)):new p.Event(b,c)
};
p.Event.prototype=
{
constructor:p.Event,isDefaultPrevented:O,isPropagationStopped:O,isImmediatePropagationStopped:O,isSimulated:!1,preventDefault:function(){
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
var d,g=b.relatedTarget,l=b.handleObj;
return g&&(g===this||p.contains(this,g))||(b.type=l.origType,d=l.handler.apply(this,arguments),b.type=c),d
}
}
});
p.fn.extend({
on:function(b,c,d,g){
return R(this,b,c,d,g)
},one:function(b,c,d,g){
return R(this,b,c,d,g,1)
},off:function(b,
c,d){
var g,l;
if(b&&b.preventDefault&&b.handleObj)return g=b.handleObj,p(b.delegateTarget).off(g.namespace?g.origType+"."+g.namespace:g.origType,g.selector,g.handler),this;
if("object"==typeof b){
for(l in b)this.off(l,c,b[l]);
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
var g,l,r,e,f=b.cloneNode(!0),q=p.contains(b.ownerDocument,b);
if(!fa.noCloneChecked&&!(1!==b.nodeType&&11!==b.nodeType||p.isXMLDoc(b))){
e=E(f);
r=E(b);
g=0;
for(l=r.length;
g<l;
g++){
var s=r[g],j=e[g],m=j.nodeName.toLowerCase();
"input"===m&&pc.test(s.type)?j.checked=s.checked:"input"!==m&&"textarea"!==m||(j.defaultValue=s.defaultValue)
}
}if(c)if(d){
r=
r||E(b);
e=e||E(f);
g=0;
for(l=r.length;
g<l;
g++)P(r[g],e[g])
}else P(b,f);
return e=E(f,"script"),0<e.length&&t(e,!q&&E(b,"script")),f
},cleanData:function(b){
for(var c,d,g,l=p.event.special,r=0;
void 0!==(d=b[r]);
r++)if(Kb(d)){
if(c=d[T.expando]){
if(c.events)for(g in c.events)l[g]?p.event.remove(d,g):p.removeEvent(d,g,c.handle);
d[T.expando]=void 0
}d[na.expando]&&(d[na.expando]=void 0)
}
}
});
p.fn.extend({
detach:function(b){
return V(this,b,!0)
},remove:function(b){
return V(this,b)
},text:function(b){
return Ha(this,
function(b){
return void 0===b?p.text(this):this.empty().each(function(){
1!==this.nodeType&&11!==this.nodeType&&9!==this.nodeType||(this.textContent=b)
})
},null,b,arguments.length)
},append:function(){
return aa(this,arguments,function(b){
(1===this.nodeType||11===this.nodeType||9===this.nodeType)&&H(this,b).appendChild(b)
})
},prepend:function(){
return aa(this,arguments,function(b){
if(1===this.nodeType||11===this.nodeType||9===this.nodeType){
var c=H(this,b);
c.insertBefore(b,c.firstChild)
}
})
},before:function(){
return aa(this,
arguments,function(b){
this.parentNode&&this.parentNode.insertBefore(b,this)
})
},after:function(){
return aa(this,arguments,function(b){
this.parentNode&&this.parentNode.insertBefore(b,this.nextSibling)
})
},empty:function(){
for(var b,c=0;
null!=(b=this[c]);
c++)1===b.nodeType&&(p.cleanData(E(b,!1)),b.textContent="");
return this
},clone:function(b,c){
return b=null!=b&&b,c=null==c?b:c,this.map(function(){
return p.clone(this,b,c)
})
},html:function(b){
return Ha(this,function(b){
var c=this[0]||{

},d=0,g=this.length;

if(void 0===b&&1===c.nodeType)return c.innerHTML;
if("string"==typeof b&&!jd.test(b)&&!qa[(Zb.exec(b)||["",""])[1].toLowerCase()]){
b=p.htmlPrefilter(b);
try{
for(;
d<g;
d++)c=this[d]||{

},1===c.nodeType&&(p.cleanData(E(c,!1)),c.innerHTML=b);
c=0
}catch(l){

}
}c&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(){
var b=[];
return aa(this,arguments,function(c){
var d=this.parentNode;
0>p.inArray(this,b)&&(p.cleanData(E(this)),d&&d.replaceChild(c,this))
},b)
}
});
p.each({
appendTo:"append",prependTo:"prepend",
insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
p.fn[b]=function(b){
for(var d=[],g=p(b),l=g.length-1,r=0;
r<=l;
r++)b=r===l?this:this.clone(!0),p(g[r])[c](b),cb.apply(d,b.get());
return this.pushStack(d)
}
});
var ac=/^margin/,Qb=RegExp("^("+nc+")(?!px)[a-z%]+$","i"),Bb=function(c){
var d=c.ownerDocument.defaultView;
return d&&d.opener||(d=b),d.getComputedStyle(c)
},Pb=function(){
if(za){
za.style.cssText="box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%";

za.innerHTML="";
Nb.appendChild(Ob);
var c=b.getComputedStyle(za);
rc="1%"!==c.top;
sc="2px"===c.marginLeft;
tc="4px"===c.width;
za.style.marginRight="50%";
uc="4px"===c.marginRight;
Nb.removeChild(Ob);
za=null
}
},rc,tc,uc,sc,Ob=Y.createElement("div"),za=Y.createElement("div");
za.style&&(za.style.backgroundClip="content-box",za.cloneNode(!0).style.backgroundClip="",fa.clearCloneStyle="content-box"===za.style.backgroundClip,Ob.style.cssText="border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute",
Ob.appendChild(za),p.extend(fa,{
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
},cc=["Webkit","Moz","ms"],bc=Y.createElement("div").style;
p.extend({
cssHooks:{
opacity:{
get:function(b,c){
if(c){
var d=s(b,"opacity");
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
var l,r,e,f=p.camelCase(c),q=vc.test(c),s=b.style;
return q||(c=F(f)),e=p.cssHooks[c]||p.cssHooks[f],void 0===d?e&&"get"in e&&void 0!==(l=e.get(b,!1,g))?l:s[c]:(r=typeof d,"string"===r&&(l=mb.exec(d))&&l[1]&&
(d=y(b,c,l),r="number"),null!=d&&d===d&&("number"===r&&(d+=l&&l[3]||(p.cssNumber[f]?"":"px")),fa.clearCloneStyle||""!==d||0!==c.indexOf("background")||(s[c]="inherit"),e&&"set"in e&&void 0===(d=e.set(b,d,g))||(q?s.setProperty(c,d):s[c]=d)),void 0)
}
},css:function(b,c,d,g){
var l,r,e,f=p.camelCase(c);
return vc.test(c)||(c=F(f)),e=p.cssHooks[c]||p.cssHooks[f],e&&"get"in e&&(l=e.get(b,!0,d)),void 0===l&&(l=s(b,c,g)),"normal"===l&&c in wc&&(l=wc[c]),""===d||d?(r=parseFloat(l),!0===d||isFinite(r)?r||0:l):
l
}
});
p.each(["height","width"],function(b,c){
p.cssHooks[c]={
get:function(b,d,g){
if(d)return!kd.test(p.css(b,"display"))||b.getClientRects().length&&b.getBoundingClientRect().width?U(b,c,g):oc(b,ld,function(){
return U(b,c,g)
})
},set:function(b,d,g){
var l,r=g&&Bb(b);
g=g&&N(b,c,g,"border-box"===p.css(b,"boxSizing",!1,r),r);
return g&&(l=mb.exec(d))&&"px"!==(l[3]||"px")&&(b.style[c]=d,d=p.css(b,c)),D(b,d,g)
}
}
});
p.cssHooks.marginLeft=x(fa.reliableMarginLeft,function(b,c){
if(c)return(parseFloat(s(b,"marginLeft"))||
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
var g=0,l={

};
for(d="string"==typeof d?d.split(" "):[d];
4>g;
g++)l[b+Sa[g]+c]=d[g]||d[g-2]||d[0];
return l
}
};
ac.test(b)||(p.cssHooks[b+c].set=D)
});
p.fn.extend({
css:function(b,c){
return Ha(this,function(b,c,d){
var g,l={

},r=0;
if(Array.isArray(c)){
d=Bb(b);
for(g=c.length;
r<g;
r++)l[c[r]]=p.css(b,c[r],!1,
d);
return l
}return void 0!==d?p.style(b,c,d):p.css(b,c)
},b,c,1<arguments.length)
}
});
p.Tween=Q;
Q.prototype={
constructor:Q,init:function(b,c,d,g,l,r){
this.elem=b;
this.prop=d;
this.easing=l||p.easing._default;
this.options=c;
this.start=this.now=this.cur();
this.end=g;
this.unit=r||(p.cssNumber[d]?"":"px")
},cur:function(){
var b=Q.propHooks[this.prop];
return b&&b.get?b.get(this):Q.propHooks._default.get(this)
},run:function(b){
var c,d=Q.propHooks[this.prop];
return this.options.duration?this.pos=c=p.easing[this.easing](b,
this.options.duration*b,0,1,this.options.duration):this.pos=c=b,this.now=(this.end-this.start)*c+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),d&&d.set?d.set(this):Q.propHooks._default.set(this),this
}
};
Q.prototype.init.prototype=Q.prototype;
Q.propHooks={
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
Q.propHooks.scrollTop=Q.propHooks.scrollLeft={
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
p.fx=Q.prototype.init;
p.fx.step={

};
var bb,Cb,md=/^(?:toggle|show|hide)$/,nd=/queueHooks$/;
p.Animation=p.extend(M,{
tweeners:{
"*":[function(b,
c){
var d=this.createTween(b,c);
return y(d.elem,b,mb.exec(c),d),d
}]
},tweener:function(b,c){
p.isFunction(b)?(c=b,b=["*"]):b=b.match(ra);
for(var d,g=0,l=b.length;
g<l;
g++)d=b[g],M.tweeners[d]=M.tweeners[d]||[],M.tweeners[d].unshift(c)
},prefilters:[function(b,c,d){
var g,l,e,f,q,s,j,m,M="width"in c||"height"in c,u=this,x={

},D=b.style,J=b.nodeType&&Ab(b),ba=T.get(b,"fxshow");
d.queue||(f=p._queueHooks(b,"fx"),null==f.unqueued&&(f.unqueued=0,q=f.empty.fire,f.empty.fire=function(){
f.unqueued||q()
}),f.unqueued++,
u.always(function(){
u.always(function(){
f.unqueued--;
p.queue(b,"fx").length||f.empty.fire()
})
}));
for(g in c)if(l=c[g],md.test(l)){
if(delete c[g],e=e||"toggle"===l,l===(J?"hide":"show")){
if("show"!==l||!ba||void 0===ba[g])continue;
J=!0
}x[g]=ba&&ba[g]||p.style(b,g)
}if(s=!p.isEmptyObject(c),s||!p.isEmptyObject(x))for(g in M&&1===b.nodeType&&(d.overflow=[D.overflow,D.overflowX,D.overflowY],j=ba&&ba.display,null==j&&(j=T.get(b,"display")),m=p.css(b,"display"),"none"===m&&(j?m=j:(C([b],!0),j=b.style.display||
j,m=p.css(b,"display"),C([b]))),("inline"===m||"inline-block"===m&&null!=j)&&"none"===p.css(b,"float")&&(s||(u.done(function(){
D.display=j
}),null==j&&(m=D.display,j="none"===m?"":m)),D.display="inline-block")),d.overflow&&(D.overflow="hidden",u.always(function(){
D.overflow=d.overflow[0];
D.overflowX=d.overflow[1];
D.overflowY=d.overflow[2]
})),s=!1,x)s||(ba?"hidden"in ba&&(J=ba.hidden):ba=T.access(b,"fxshow",{
display:j
}),e&&(ba.hidden=!J),J&&C([b],!0),u.done(function(){
J||C([b]);
T.remove(b,"fxshow");

for(g in x)p.style(b,g,x[g])
})),s=r(J?ba[g]:0,g,u),g in ba||(ba[g]=s.start,J&&(s.end=s.start,s.start=0))
}],prefilter:function(b,c){
c?M.prefilters.unshift(b):M.prefilters.push(b)
}
});
p.speed=function(b,c,d){
var g=b&&"object"==typeof b?p.extend({

},b):{
complete:d||!d&&c||p.isFunction(b)&&b,duration:b,easing:d&&c||c&&!p.isFunction(c)&&c
};
return p.fx.off?g.duration=0:"number"!=typeof g.duration&&(g.duration in p.fx.speeds?g.duration=p.fx.speeds[g.duration]:g.duration=p.fx.speeds._default),null!=g.queue&&
!0!==g.queue||(g.queue="fx"),g.old=g.complete,g.complete=function(){
p.isFunction(g.old)&&g.old.call(this);
g.queue&&p.dequeue(this,g.queue)
},g
};
p.fn.extend({
fadeTo:function(b,c,d,g){
return this.filter(Ab).css("opacity",0).show().end().animate({
opacity:c
},b,d,g)
},animate:function(b,c,d,g){
var l=p.isEmptyObject(b),r=p.speed(c,d,g);
c=function(){
var c=M(this,p.extend({

},b),r);
(l||T.get(this,"finish"))&&c.stop(!0)
};
return c.finish=c,l||!1===r.queue?this.each(c):this.queue(r.queue,c)
},stop:function(b,c,
d){
var g=function(b){
var c=b.stop;
delete b.stop;
c(d)
};
return"string"!=typeof b&&(d=c,c=b,b=void 0),c&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,l=null!=b&&b+"queueHooks",r=p.timers,e=T.get(this);
if(l)e[l]&&e[l].stop&&g(e[l]);
else for(l in e)e[l]&&e[l].stop&&nd.test(l)&&g(e[l]);
for(l=r.length;
l--;
)r[l].elem!==this||null!=b&&r[l].queue!==b||(r[l].anim.stop(d),c=!1,r.splice(l,1));
!c&&d||p.dequeue(this,b)
})
},finish:function(b){
return!1!==b&&(b=b||"fx"),this.each(function(){
var c,d=
T.get(this),g=d[b+"queue"];
c=d[b+"queueHooks"];
var l=p.timers,r=g?g.length:0;
d.finish=!0;
p.queue(this,b,[]);
c&&c.stop&&c.stop.call(this,!0);
for(c=l.length;
c--;
)l[c].elem===this&&l[c].queue===b&&(l[c].anim.stop(!0),l.splice(c,1));
for(c=0;
c<r;
c++)g[c]&&g[c].finish&&g[c].finish.call(this);
delete d.finish
})
}
});
p.each(["toggle","show","hide"],function(b,c){
var d=p.fn[c];
p.fn[c]=function(b,g,l){
return null==b||"boolean"==typeof b?d.apply(this,arguments):this.animate(J(c,!0),b,g,l)
}
});
p.each({
slideDown:J("show"),
slideUp:J("hide"),slideToggle:J("toggle"),fadeIn:{
opacity:"show"
},fadeOut:{
opacity:"hide"
},fadeToggle:{
opacity:"toggle"
}
},function(b,c){
p.fn[b]=function(b,d,g){
return this.animate(c,b,d,g)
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
Cb||(Cb=!0,l())
};
p.fx.stop=function(){
Cb=null
};
p.fx.speeds={
slow:600,
fast:200,_default:400
};
p.fn.delay=function(c,d){
return c=p.fx?p.fx.speeds[c]||c:c,d=d||"fx",this.queue(d,function(d,g){
var l=b.setTimeout(d,c);
g.stop=function(){
b.clearTimeout(l)
}
})
};
var lb=Y.createElement("input"),od=Y.createElement("select").appendChild(Y.createElement("option"));
lb.type="checkbox";
fa.checkOn=""!==lb.value;
fa.optSelected=od.selected;
lb=Y.createElement("input");
lb.value="t";
lb.type="radio";
fa.radioValue="t"===lb.value;
var xc,xb=p.expr.attrHandle;
p.fn.extend({
attr:function(b,c){
return Ha(this,
p.attr,b,c,1<arguments.length)
},removeAttr:function(b){
return this.each(function(){
p.removeAttr(this,b)
})
}
});
p.extend({
attr:function(b,c,d){
var g,l,r=b.nodeType;
if(3!==r&&8!==r&&2!==r)return"undefined"==typeof b.getAttribute?p.prop(b,c,d):(1===r&&p.isXMLDoc(b)||(l=p.attrHooks[c.toLowerCase()]||(p.expr.match.bool.test(c)?xc:void 0)),void 0!==d?null===d?void p.removeAttr(b,c):l&&"set"in l&&void 0!==(g=l.set(b,d,c))?g:(b.setAttribute(c,d+""),d):l&&"get"in l&&null!==(g=l.get(b,c))?g:(g=p.find.attr(b,
c),null==g?void 0:g))
},attrHooks:{
type:{
set:function(b,c){
if(!fa.radioValue&&"radio"===c&&f(b,"input")){
var d=b.value;
return b.setAttribute("type",c),d&&(b.value=d),c
}
}
}
},removeAttr:function(b,c){
var d,g=0,l=c&&c.match(ra);
if(l&&1===b.nodeType)for(;
d=l[g++];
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
xb[c]=function(b,c,g){
var l,r,e=c.toLowerCase();
return g||
(r=xb[e],xb[e]=l,l=null!=d(b,c,g)?e:null,xb[e]=r),l
}
});
var pd=/^(?:input|select|textarea|button)$/i,qd=/^(?:a|area)$/i;
p.fn.extend({
prop:function(b,c){
return Ha(this,p.prop,b,c,1<arguments.length)
},removeProp:function(b){
return this.each(function(){
delete this[p.propFix[b]||b]
})
}
});
p.extend({
prop:function(b,c,d){
var g,l,r=b.nodeType;
if(3!==r&&8!==r&&2!==r)return 1===r&&p.isXMLDoc(b)||(c=p.propFix[c]||c,l=p.propHooks[c]),void 0!==d?l&&"set"in l&&void 0!==(g=l.set(b,d,c))?g:b[c]=d:l&&"get"in l&&null!==
(g=l.get(b,c))?g:b[c]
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
fa.optSelected||(p.propHooks.selected={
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
var c,d,g,l,r,e,f=0;
if(p.isFunction(b))return this.each(function(c){
p(this).addClass(b.call(this,c,S(this)))
});
if("string"==typeof b&&b)for(c=b.match(ra)||[];
d=this[f++];
)if(l=S(d),g=1===d.nodeType&&" "+ba(l)+" "){
for(e=0;
r=c[e++];
)0>g.indexOf(" "+r+" ")&&(g+=r+" ");
g=ba(g);
l!==g&&d.setAttribute("class",g)
}return this
},removeClass:function(b){
var c,d,g,l,r,e,f=0;
if(p.isFunction(b))return this.each(function(c){
p(this).removeClass(b.call(this,
c,S(this)))
});
if(!arguments.length)return this.attr("class","");
if("string"==typeof b&&b)for(c=b.match(ra)||[];
d=this[f++];
)if(l=S(d),g=1===d.nodeType&&" "+ba(l)+" "){
for(e=0;
r=c[e++];
)for(;
-1<g.indexOf(" "+r+" ");
)g=g.replace(" "+r+" "," ");
g=ba(g);
l!==g&&d.setAttribute("class",g)
}return this
},toggleClass:function(b,c){
var d=typeof b;
return"boolean"==typeof c&&"string"===d?c?this.addClass(b):this.removeClass(b):p.isFunction(b)?this.each(function(d){
p(this).toggleClass(b.call(this,d,S(this),c),c)
}):
this.each(function(){
var c,g,l,r;
if("string"===d){
g=0;
l=p(this);
for(r=b.match(ra)||[];
c=r[g++];
)l.hasClass(c)?l.removeClass(c):l.addClass(c)
}else void 0!==b&&"boolean"!==d||(c=S(this),c&&T.set(this,"__className__",c),this.setAttribute&&this.setAttribute("class",c||!1===b?"":T.get(this,"__className__")||""))
})
},hasClass:function(b){
var c,d=0;
for(b=" "+b+" ";
c=this[d++];
)if(1===c.nodeType&&-1<(" "+ba(S(c))+" ").indexOf(b))return!0;
return!1
}
});
var rd=/\r/g;
p.fn.extend({
val:function(b){
var c,d,g,l=this[0];

if(arguments.length)return g=p.isFunction(b),this.each(function(d){
var l;
1===this.nodeType&&(l=g?b.call(this,d,p(this).val()):b,null==l?l="":"number"==typeof l?l+="":Array.isArray(l)&&(l=p.map(l,function(b){
return null==b?"":b+""
})),c=p.valHooks[this.type]||p.valHooks[this.nodeName.toLowerCase()],c&&"set"in c&&void 0!==c.set(this,l,"value")||(this.value=l))
});
if(l)return c=p.valHooks[l.type]||p.valHooks[l.nodeName.toLowerCase()],c&&"get"in c&&void 0!==(d=c.get(l,"value"))?d:(d=l.value,"string"==typeof d?
d.replace(rd,""):null==d?"":d)
}
});
p.extend({
valHooks:{
option:{
get:function(b){
var c=p.find.attr(b,"value");
return null!=c?c:ba(p.text(b))
}
},select:{
get:function(b){
var c,d,g=b.options,l=b.selectedIndex,r="select-one"===b.type,e=r?null:[],s=r?l+1:g.length;
for(d=0>l?s:r?l:0;
d<s;
d++)if(c=g[d],(c.selected||d===l)&&!c.disabled&&(!c.parentNode.disabled||!f(c.parentNode,"optgroup"))){
if(b=p(c).val(),r)return b;
e.push(b)
}return e
},set:function(b,c){
for(var d,g,l=b.options,r=p.makeArray(c),e=l.length;
e--;
)g=
l[e],(g.selected=-1<p.inArray(p.valHooks.option.get(g),r))&&(d=!0);
return d||(b.selectedIndex=-1),r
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
fa.checkOn||(p.valHooks[this].get=function(b){
return null===b.getAttribute("value")?"on":b.value
})
});
var yc=/^(?:focusinfocus|focusoutblur)$/;
p.extend(p.event,{
trigger:function(c,d,g,l){
var r,e,f,s,q,j,m,M=[g||Y],u=La.call(c,"type")?c.type:c;
r=La.call(c,"namespace")?
c.namespace.split("."):[];
if(e=f=g=g||Y,3!==g.nodeType&&8!==g.nodeType&&!yc.test(u+p.event.triggered)&&(-1<u.indexOf(".")&&(r=u.split("."),u=r.shift(),r.sort()),q=0>u.indexOf(":")&&"on"+u,c=c[p.expando]?c:new p.Event(u,"object"==typeof c&&c),c.isTrigger=l?2:3,c.namespace=r.join("."),c.rnamespace=c.namespace?RegExp("(^|\\.)"+r.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,c.result=void 0,c.target||(c.target=g),d=null==d?[c]:p.makeArray(d,[c]),m=p.event.special[u]||{

},l||!m.trigger||!1!==m.trigger.apply(g,
d))){
if(!l&&!m.noBubble&&!p.isWindow(g)){
s=m.delegateType||u;
for(yc.test(s+u)||(e=e.parentNode);
e;
e=e.parentNode)M.push(e),f=e;
f===(g.ownerDocument||Y)&&M.push(f.defaultView||f.parentWindow||b)
}for(r=0;
(e=M[r++])&&!c.isPropagationStopped();
)c.type=1<r?s:m.bindType||u,(j=(T.get(e,"events")||{

})[c.type]&&T.get(e,"handle"))&&j.apply(e,d),(j=q&&e[q])&&j.apply&&Kb(e)&&(c.result=j.apply(e,d),!1===c.result&&c.preventDefault());
return c.type=u,l||c.isDefaultPrevented()||m._default&&!1!==m._default.apply(M.pop(),
d)||!Kb(g)||q&&p.isFunction(g[u])&&!p.isWindow(g)&&(f=g[q],f&&(g[q]=null),p.event.triggered=u,g[u](),p.event.triggered=void 0,f&&(g[q]=f)),c.result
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
fa.focusin="onfocusin"in b;
fa.focusin||p.each({
focus:"focusin",blur:"focusout"
},function(b,c){
var d=function(b){
p.event.simulate(c,b.target,p.event.fix(b))
};
p.event.special[c]={
setup:function(){
var g=this.ownerDocument||this,l=T.access(g,c);
l||g.addEventListener(b,d,!0);
T.access(g,c,(l||0)+1)
},teardown:function(){
var g=
this.ownerDocument||this,l=T.access(g,c)-1;
l?T.access(g,c,l):(g.removeEventListener(b,d,!0),T.remove(g,c))
}
}
});
var yb=b.location,zc=p.now(),Vb=/\?/;
p.parseXML=function(c){
var d;
if(!c||"string"!=typeof c)return null;
try{
d=(new b.DOMParser).parseFromString(c,"text/xml")
}catch(g){
d=void 0
}return d&&!d.getElementsByTagName("parsererror").length||p.error("Invalid XML: "+c),d
};
var Oc=/\[\]$/,Ac=/\r?\n/g,sd=/^(?:submit|button|image|reset|file)$/i,td=/^(?:input|select|textarea|keygen)/i;
p.param=function(b,
c){
var d,g=[],l=function(b,c){
var d=p.isFunction(c)?c():c;
g[g.length]=encodeURIComponent(b)+"="+encodeURIComponent(null==d?"":d)
};
if(Array.isArray(b)||b.jquery&&!p.isPlainObject(b))p.each(b,function(){
l(this.name,this.value)
});
else for(d in b)va(d,b[d],c,l);
return g.join("&")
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

},Cc="*/".concat("*"),Wb=Y.createElement("a");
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
return c?oa(oa(b,p.ajaxSettings),c):oa(p.ajaxSettings,b)
},ajaxPrefilter:la(Bc),ajaxTransport:la(Rb),ajax:function(c,d){
function g(c,d,f,q){
var M,u,F,Q,N=d;
if(!j){
j=!0;
s&&b.clearTimeout(s);
l=void 0;
e=q||"";
S.readyState=0<c?4:0;
q=200<=c&&300>c||304===c;
if(f){
F=x;
for(var y=S,n,B,A,U,va=F.contents,I=F.dataTypes;
"*"===I[0];
)I.shift(),void 0===n&&(n=F.mimeType||y.getResponseHeader("Content-Type"));

if(n)for(B in va)if(va[B]&&va[B].test(n)){
I.unshift(B);
break
}if(I[0]in f)A=I[0];
else{
for(B in f){
if(!I[0]||F.converters[B+" "+I[0]]){
A=B;
break
}U||(U=B)
}A=A||U
}F=f=A?(A!==I[0]&&I.unshift(A),f[A]):void 0
}var G;
a:{
f=x;
n=F;
B=S;
A=q;
var C,oa,la;
F={

};
y=f.dataTypes.slice();
if(y[1])for(C in f.converters)F[C.toLowerCase()]=f.converters[C];
for(U=y.shift();
U;
)if(f.responseFields[U]&&(B[f.responseFields[U]]=n),!la&&A&&f.dataFilter&&(n=f.dataFilter(n,f.dataType)),la=U,U=y.shift())if("*"===U)U=la;
else if("*"!==
la&&la!==U){
if(C=F[la+" "+U]||F["* "+U],!C)for(G in F)if(oa=G.split(" "),oa[1]===U&&(C=F[la+" "+oa[0]]||F["* "+oa[0]])){
!0===C?C=F[G]:!0!==F[G]&&(U=oa[0],y.unshift(oa[1]));
break
}if(!0!==C)if(C&&f["throws"])n=C(n);
else try{
n=C(n)
}catch(Ja){
G={
state:"parsererror",error:C?Ja:"No conversion from "+la+" to "+U
};
break a
}
}G={
state:"success",data:n
}
}F=G;
q?(x.ifModified&&(Q=S.getResponseHeader("Last-Modified"),Q&&(p.lastModified[r]=Q),Q=S.getResponseHeader("etag"),Q&&(p.etag[r]=Q)),204===c||"HEAD"===x.type?
N="nocontent":304===c?N="notmodified":(N=F.state,M=F.data,u=F.error,q=!u)):(u=N,!c&&N||(N="error",0>c&&(c=0)));
S.status=c;
S.statusText=(d||N)+"";
q?ba.resolveWith(D,[M,N,S]):ba.rejectWith(D,[S,N,u]);
S.statusCode(z);
z=void 0;
m&&J.trigger(q?"ajaxSuccess":"ajaxError",[S,x,q?M:u]);
t.fireWith(D,[S,N]);
m&&(J.trigger("ajaxComplete",[S,x]),--p.active||p.event.trigger("ajaxStop"))
}
}"object"==typeof c&&(d=c,c=void 0);
d=d||{

};
var l,r,e,f,s,q,j,m,M,u,x=p.ajaxSetup({

},d),D=x.context||x,J=x.context&&(D.nodeType||
D.jquery)?p(D):p.event,ba=p.Deferred(),t=p.Callbacks("once memory"),z=x.statusCode||{

},F={

},Q={

},N="canceled",S={
readyState:0,getResponseHeader:function(b){
var c;
if(j){
if(!f)for(f={

};
c=xd.exec(e);
)f[c[1].toLowerCase()]=c[2];
c=f[b.toLowerCase()]
}return null==c?null:c
},getAllResponseHeaders:function(){
return j?e:null
},setRequestHeader:function(b,c){
return null==j&&(b=Q[b.toLowerCase()]=Q[b.toLowerCase()]||b,F[b]=c),this
},overrideMimeType:function(b){
return null==j&&(x.mimeType=b),this
},statusCode:function(b){
var c;

if(b)if(j)S.always(b[S.status]);
else for(c in b)z[c]=[z[c],b[c]];
return this
},abort:function(b){
b=b||N;
return l&&l.abort(b),g(0,b),this
}
};
if(ba.promise(S),x.url=((c||x.url||yb.href)+"").replace(zd,yb.protocol+"//"),x.type=d.method||d.type||x.method||x.type,x.dataTypes=(x.dataType||"*").toLowerCase().match(ra)||[""],null==x.crossDomain){
q=Y.createElement("a");
try{
q.href=x.url,q.href=q.href,x.crossDomain=Wb.protocol+"//"+Wb.host!=q.protocol+"//"+q.host
}catch(y){
x.crossDomain=!0
}
}if(x.data&&x.processData&&
"string"!=typeof x.data&&(x.data=p.param(x.data,x.traditional)),Ja(Bc,x,d,S),j)return S;
(m=p.event&&x.global)&&0===p.active++&&p.event.trigger("ajaxStart");
x.type=x.type.toUpperCase();
x.hasContent=!yd.test(x.type);
r=x.url.replace(vd,"");
x.hasContent?x.data&&x.processData&&0===(x.contentType||"").indexOf("application/x-www-form-urlencoded")&&(x.data=x.data.replace(ud,"+")):(u=x.url.slice(r.length),x.data&&(r+=(Vb.test(r)?"&":"?")+x.data,delete x.data),!1===x.cache&&(r=r.replace(wd,"$1"),u=(Vb.test(r)?
"&":"?")+"_="+zc++ +u),x.url=r+u);
x.ifModified&&(p.lastModified[r]&&S.setRequestHeader("If-Modified-Since",p.lastModified[r]),p.etag[r]&&S.setRequestHeader("If-None-Match",p.etag[r]));
(x.data&&x.hasContent&&!1!==x.contentType||d.contentType)&&S.setRequestHeader("Content-Type",x.contentType);
S.setRequestHeader("Accept",x.dataTypes[0]&&x.accepts[x.dataTypes[0]]?x.accepts[x.dataTypes[0]]+("*"!==x.dataTypes[0]?", "+Cc+";
 q=0.01":""):x.accepts["*"]);
for(M in x.headers)S.setRequestHeader(M,x.headers[M]);

if(x.beforeSend&&(!1===x.beforeSend.call(D,S,x)||j))return S.abort();
if(N="abort",t.add(x.complete),S.done(x.success),S.fail(x.error),l=Ja(Rb,x,d,S)){
if(S.readyState=1,m&&J.trigger("ajaxSend",[S,x]),j)return S;
x.async&&0<x.timeout&&(s=b.setTimeout(function(){
S.abort("timeout")
},x.timeout));
try{
j=!1,l.send(F,g)
}catch(n){
if(j)throw n;
g(-1,n)
}
}else g(-1,"No Transport");
return S
},getJSON:function(b,c,d){
return p.get(b,c,d,"json")
},getScript:function(b,c){
return p.get(b,void 0,c,"script")
}
});
p.each(["get",
"post"],function(b,c){
p[c]=function(b,d,g,l){
return p.isFunction(d)&&(l=l||g,g=d,d=void 0),p.ajax(p.extend({
url:b,type:c,dataType:l,data:d,success:g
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
fa.cors=!!zb&&"withCredentials"in zb;
fa.ajax=zb=!!zb;
p.ajaxTransport(function(c){
var d,g;
if(fa.cors||zb&&!c.crossDomain)return{
send:function(l,r){
var e,f=c.xhr();
if(f.open(c.type,c.url,c.async,c.username,c.password),c.xhrFields)for(e in c.xhrFields)f[e]=
c.xhrFields[e];
c.mimeType&&f.overrideMimeType&&f.overrideMimeType(c.mimeType);
c.crossDomain||l["X-Requested-With"]||(l["X-Requested-With"]="XMLHttpRequest");
for(e in l)f.setRequestHeader(e,l[e]);
d=function(b){
return function(){
d&&(d=g=f.onload=f.onerror=f.onabort=f.onreadystatechange=null,"abort"===b?f.abort():"error"===b?"number"!=typeof f.status?r(0,"error"):r(f.status,f.statusText):r(Ad[f.status]||f.status,f.statusText,"text"!==(f.responseType||"text")||"string"!=typeof f.responseText?{
binary:f.response
}:
{
text:f.responseText
},f.getAllResponseHeaders()))
}
};
f.onload=d();
g=f.onerror=d("error");
void 0!==f.onabort?f.onabort=g:f.onreadystatechange=function(){
4===f.readyState&&b.setTimeout(function(){
d&&g()
})
};
d=d("abort");
try{
f.send(c.hasContent&&c.data||null)
}catch(q){
if(d)throw q;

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
send:function(g,l){
c=p("<script>").prop({
charset:b.scriptCharset,src:b.url
}).on("load error",d=function(b){
c.remove();
d=null;
b&&l("error"===b.type?404:200,b.type)
});
Y.head.appendChild(c[0])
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
p.ajaxPrefilter("json jsonp",function(c,d,g){
var l,r,e,f=!1!==c.jsonp&&(Xb.test(c.url)?"url":"string"==typeof c.data&&0===(c.contentType||"").indexOf("application/x-www-form-urlencoded")&&Xb.test(c.data)&&"data");
if(f||"jsonp"===c.dataTypes[0])return l=c.jsonpCallback=p.isFunction(c.jsonpCallback)?c.jsonpCallback():c.jsonpCallback,f?c[f]=c[f].replace(Xb,"$1"+l):!1!==c.jsonp&&(c.url+=(Vb.test(c.url)?"&":"?")+c.jsonp+
"="+l),c.converters["script json"]=function(){
return e||p.error(l+" was not called"),e[0]
},c.dataTypes[0]="json",r=b[l],b[l]=function(){
e=arguments
},g.always(function(){
void 0===r?p(b).removeProp(l):b[l]=r;
c[l]&&(c.jsonpCallback=d.jsonpCallback,Dc.push(l));
e&&p.isFunction(r)&&r(e[0]);
e=r=void 0
}),"script"
});
var Bd=fa,Ec,Fc=Y.implementation.createHTMLDocument("").body;
Ec=(Fc.innerHTML="<form></form><form></form>",2===Fc.childNodes.length);
Bd.createHTMLDocument=Ec;
p.parseHTML=function(b,c,d){
if("string"!=
typeof b)return[];
"boolean"==typeof c&&(d=c,c=!1);
var g,l,r;
return c||(fa.createHTMLDocument?(c=Y.implementation.createHTMLDocument(""),g=c.createElement("base"),g.href=Y.location.href,c.head.appendChild(g)):c=Y),l=lc.exec(b),r=!d&&[],l?[c.createElement(l[1])]:(l=G([b],c,r),r&&r.length&&p(r).remove(),p.merge([],l.childNodes))
};
p.fn.load=function(b,c,d){
var g,l,r,e=this,f=b.indexOf(" ");
return-1<f&&(g=ba(b.slice(f)),b=b.slice(0,f)),p.isFunction(c)?(d=c,c=void 0):c&&"object"==typeof c&&(l="POST"),0<
e.length&&p.ajax({
url:b,type:l||"GET",dataType:"html",data:c
}).done(function(b){
r=arguments;
e.html(g?p("<div>").append(p.parseHTML(b)).find(g):b)
}).always(d&&function(b,c){
e.each(function(){
d.apply(this,r||[b.responseText,c,b])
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
var g,l,r,e,f,q,s=p.css(b,"position"),j=p(b),m={

};
"static"===s&&(b.style.position="relative");
f=j.offset();
r=p.css(b,"top");
q=p.css(b,"left");
("absolute"===s||"fixed"===s)&&-1<(r+q).indexOf("auto")?(g=j.position(),e=g.top,l=g.left):(e=parseFloat(r)||0,l=parseFloat(q)||0);
p.isFunction(c)&&(c=c.call(b,d,p.extend({

},f)));
null!=c.top&&(m.top=c.top-f.top+e);
null!=c.left&&(m.left=c.left-f.left+l);
"using"in c?c.using.call(b,m):j.css(m)
}
};
p.fn.extend({
offset:function(b){
if(arguments.length)return void 0===
b?this:this.each(function(c){
p.offset.setOffset(this,b,c)
});
var c,d,g,l,r=this[0];
if(r)return r.getClientRects().length?(g=r.getBoundingClientRect(),c=r.ownerDocument,d=c.documentElement,l=c.defaultView,{
top:g.top+l.pageYOffset-d.clientTop,left:g.left+l.pageXOffset-d.clientLeft
}):{
top:0,left:0
}
},position:function(){
if(this[0]){
var b,c,d=this[0],g={
top:0,left:0
};
return"fixed"===p.css(d,"position")?c=d.getBoundingClientRect():(b=this.offsetParent(),c=this.offset(),f(b[0],"html")||(g=b.offset()),g={
top:g.top+
p.css(b[0],"borderTopWidth",!0),left:g.left+p.css(b[0],"borderLeftWidth",!0)
}),{
top:c.top-g.top-p.css(d,"marginTop",!0),left:c.left-g.left-p.css(d,"marginLeft",!0)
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
p.fn[b]=function(g){
return Ha(this,function(b,g,l){
var r;
return p.isWindow(b)?r=b:9===b.nodeType&&
(r=b.defaultView),void 0===l?r?r[c]:b[g]:void(r?r.scrollTo(d?r.pageXOffset:l,d?l:r.pageYOffset):b[g]=l)
},b,g,arguments.length)
}
});
p.each(["top","left"],function(b,c){
p.cssHooks[c]=x(fa.pixelPosition,function(b,d){
if(d)return d=s(b,c),Qb.test(d)?p(b).position()[c]+"px":d
})
});
p.each({
Height:"height",Width:"width"
},function(b,c){
p.each({
padding:"inner"+b,content:c,"":"outer"+b
},function(d,g){
p.fn[g]=function(l,r){
var e=arguments.length&&(d||"boolean"!=typeof l),f=d||(!0===l||!0===r?"margin":"border");

return Ha(this,function(c,d,l){
var r;
return p.isWindow(c)?0===g.indexOf("outer")?c["inner"+b]:c.document.documentElement["client"+b]:9===c.nodeType?(r=c.documentElement,Math.max(c.body["scroll"+b],r["scroll"+b],c.body["offset"+b],r["offset"+b],r["client"+b])):void 0===l?p.css(c,d,f):p.style(c,d,l,f)
},c,e?l:void 0,e)
}
})
});
p.fn.extend({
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
var j=document.createElement("object");

j.id="jukebox-flashstream-"+this.id;
j.setAttribute("type","application/x-shockwave-flash");
j.setAttribute("classid","clsid:d27cdb6e-ae6d-11cf-96b8-444553540000");
j.setAttribute("width","0");
j.setAttribute("height","0");
f.movie=d+"?x="+(Date.now?Date.now():+new Date);
f.flashvars=b.join("&amp;
");
for(e in f)b=document.createElement("param"),b.setAttribute("name",e),b.setAttribute("value",f[e]),j.appendChild(b);
c.outerHTML=j.outerHTML;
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
d,e,f=0,j=c.length;
f<j;
f++)if(e=c[f].e,c[f].m.length&&"object"===typeof c[f].m)for(var n=0,m=c[f].m.length;
n<m;
n++)if(d=c[f].m[n],""!==b.canPlayType(d)){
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
b.autoSuspend=!1;
b.ctx=null;
b.autoUnlock=!0;
b._setup();
return b
},volume:function(b){
var d=this||c;
b=parseFloat(b);
d.ctx||m();
if("undefined"!==typeof b&&
0<=b&&1>=b){
d._volume=b;
if(d._muted)return d;
d.usingWebAudio&&d.masterGain.gain.setValueAtTime(b,c.ctx.currentTime);
for(var e=0;
e<d._howls.length;
e++)if(!d._howls[e]._webAudio)for(var f=d._howls[e]._getSoundIds(),j=0;
j<f.length;
j++){
var y=d._howls[e]._soundById(f[j]);
y&&y._node&&(y._node.volume=y._volume*b)
}return d
}return d._volume
},mute:function(b){
var d=this||c;
d.ctx||m();
d._muted=b;
d.usingWebAudio&&d.masterGain.gain.setValueAtTime(b?0:d._volume,c.ctx.currentTime);
for(var e=0;
e<d._howls.length;
e++)if(!d._howls[e]._webAudio)for(var f=
d._howls[e]._getSoundIds(),j=0;
j<f.length;
j++){
var y=d._howls[e]._soundById(f[j]);
y&&y._node&&(y._node.muted=b?!0:y._muted)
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
b.usingWebAudio&&b.ctx&&"undefined"!==typeof b.ctx.close&&(b.ctx.close(),b.ctx=null,m());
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
").replace(/^no$/,""),j=b._navigator&&b._navigator.userAgent.match(/OPR\/([0-6].)/g),j=j&&33>parseInt(j[0].split("/")[1],10);
b._codecs={
mp3:!(j||!f&&!d.canPlayType("audio/mp3;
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
c++)if(!b._howls[c]._webAudio)for(var f=b._howls[c]._getSoundIds(),j=0;
j<f.length;
j++){
var m=b._howls[c]._soundById(f[j]);
m&&m._node&&!m._node._unlocked&&(m._node._unlocked=!0,m._node.load())
}b._autoResume();
var n=b.ctx.createBufferSource();
n.buffer=b._scratchBuffer;
n.connect(b.ctx.destination);
"undefined"===typeof n.start?n.noteOn(0):n.start(0);
"function"===typeof b.ctx.resume&&
b.ctx.resume();
n.onended=function(){
n.disconnect(0);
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
c.ctx||m();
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
var m,B;
if(this._format&&this._format[d])m=this._format[d];
else{
B=this._src[d];
if("string"!==typeof B){
this._emit("loaderror",null,"Non-string found in selected audio sources - ignoring.");
continue
}(m=/^data:audio\/([^;
,]+);
/i.exec(B))||(m=/\.([^.]+)$/.exec(B.split("?",1)[0]));
m&&(m=m[1].toLowerCase())
}m||console.warn('No file extension was found. Consider using the "format" property or specify an extension.');

if(m&&c.codecs(m)){
b=this._src[d];
break
}
}if(b){
this._src=b;
this._state="loading";
"https:"===window.location.protocol&&"http:"===b.slice(0,5)&&(this._html5=!0,this._webAudio=!1);
new e(this);
if(this._webAudio){
var A=this,y=A._src;
if(f[y])A._duration=f[y].duration,n(A);
else if(/^data:[^;
]+;
base64,/.test(y)){
b=atob(y.split(",")[1]);
d=new Uint8Array(b.length);
for(m=0;
m<b.length;
++m)d[m]=b.charCodeAt(m);
j(d.buffer,A)
}else{
var C=new XMLHttpRequest;
C.open(A._xhr.method,y,!0);
C.withCredentials=A._xhr.withCredentials;

C.responseType="arraybuffer";
A._xhr.headers&&Object.keys(A._xhr.headers).forEach(function(b){
C.setRequestHeader(b,A._xhr.headers[b])
});
C.onload=function(){
var b=(C.status+"")[0];
"0"!==b&&"2"!==b&&"3"!==b?A._emit("loaderror",null,"Failed loading audio file with status: "+C.status+"."):j(C.response,A)
};
C.onerror=function(){
A._webAudio&&(A._html5=!0,A._webAudio=!1,A._sounds=[],delete f[y],A.load())
};
try{
C.send()
}catch(E){
C.onerror()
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
for(var j=0,m=0;
m<e._sounds.length;
m++)e._sounds[m]._paused&&!e._sounds[m]._ended&&(j++,f=e._sounds[m]._id);
1===j?b=null:f=null
}
}var n=f?e._soundById(f):e._inactiveSound();
if(!n)return null;
f&&!b&&(b=n._sprite||"__default");
if("loaded"!==e._state){
n._sprite=b;
n._ended=!1;
var E=n._id;
e._queue.push({
event:"play",
action:function(){
e.play(E)
}
});
return E
}if(f&&!n._paused)return d||e._loadQueue("play"),n._id;
e._webAudio&&c._autoResume();
var t=Math.max(0,0<n._seek?n._seek:e._sprite[b][0]/1E3),G=Math.max(0,(e._sprite[b][0]+e._sprite[b][1])/1E3-t),I=1E3*G/Math.abs(n._rate),O=e._sprite[b][0]/1E3,K=(e._sprite[b][0]+e._sprite[b][1])/1E3;
n._sprite=b;
n._ended=!1;
var R=function(){
n._paused=!1;
n._seek=t;
n._start=O;
n._stop=K;
n._loop=!(!n._loop&&!e._sprite[b][2])
};
if(t>=K)e._ended(n);
else{
var H=n._node;
if(e._webAudio)f=
function(){
e._playLock=!1;
R();
e._refreshBuffer(n);
H.gain.setValueAtTime(n._muted||e._muted?0:n._volume,c.ctx.currentTime);
n._playStart=c.ctx.currentTime;
"undefined"===typeof H.bufferSource.start?n._loop?H.bufferSource.noteGrainOn(0,t,86400):H.bufferSource.noteGrainOn(0,t,G):n._loop?H.bufferSource.start(0,t,86400):H.bufferSource.start(0,t,G);
Infinity!==I&&(e._endTimers[n._id]=setTimeout(e._ended.bind(e,n),I));
d||setTimeout(function(){
e._emit("play",n._id);
e._loadQueue()
},0)
},"running"===c.state&&"interrupted"!==
c.ctx.state?f():(e._playLock=!0,e.once("resume",f),e._clearTimer(n._id));
else{
var ea=function(){
H.currentTime=t;
H.muted=n._muted||e._muted||c._muted||H.muted;
H.volume=n._volume*c.volume();
H.playbackRate=n._rate;
try{
var f=H.play();
f&&"undefined"!==typeof Promise&&(f instanceof Promise||"function"===typeof f.then)?(e._playLock=!0,R(),f.then(function(){
e._playLock=!1;
H._unlocked=!0;
d||(e._emit("play",n._id),e._loadQueue())
}).catch(function(){
e._playLock=!1;
e._emit("playerror",n._id,"Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");

n._ended=!0;
n._paused=!0
})):d||(e._playLock=!1,R(),e._emit("play",n._id),e._loadQueue());
H.playbackRate=n._rate;
H.paused?e._emit("playerror",n._id,"Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."):"__default"!==b||n._loop?e._endTimers[n._id]=setTimeout(e._ended.bind(e,n),I):(e._endTimers[n._id]=function(){
e._ended(n);
H.removeEventListener("ended",e._endTimers[n._id],!1)
},H.addEventListener("ended",e._endTimers[n._id],
!1))
}catch(j){
e._emit("playerror",n._id,j)
}
};
"data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA"===H.src&&(H.src=e._src,H.load());
f=window&&window.ejecta||!H.readyState&&c._navigator.isCocoonJS;
if(3<=H.readyState||f)ea();
else{
e._playLock=!0;
var L=function(){
ea();
H.removeEventListener(c._canPlayEvent,L,!1)
};
H.addEventListener(c._canPlayEvent,L,!1);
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
var j=d._soundById(e[f]);
if(j&&!j._paused&&(j._seek=d.seek(e[f]),j._rateSeek=0,j._paused=!0,d._stopFade(e[f]),j._node))if(d._webAudio){
if(!j._node.bufferSource)continue;
"undefined"===typeof j._node.bufferSource.stop?j._node.bufferSource.noteOff(0):j._node.bufferSource.stop(0);
d._cleanBuffer(j._node)
}else(!isNaN(j._node.duration)||Infinity===j._node.duration)&&j._node.pause();
c||d._emit("pause",j?
j._id:null)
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
var j=d._soundById(e[f]);
if(j){
j._seek=j._start||0;
j._rateSeek=0;
j._paused=!0;
j._ended=!0;
d._stopFade(e[f]);
if(j._node)if(d._webAudio)j._node.bufferSource&&("undefined"===typeof j._node.bufferSource.stop?j._node.bufferSource.noteOff(0):j._node.bufferSource.stop(0),d._cleanBuffer(j._node));

else if(!isNaN(j._node.duration)||Infinity===j._node.duration)j._node.currentTime=j._start||0,j._node.pause(),Infinity===j._node.duration&&d._clearSound(j._node);
c||d._emit("stop",j._id)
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
for(var f=e._getSoundIds(d),j=0;
j<f.length;
j++){
var m=e._soundById(f[j]);
m&&(m._muted=
b,m._interval&&e._stopFade(m._id),e._webAudio&&m._node?m._node.gain.setValueAtTime(b?0:m._volume,c.ctx.currentTime):m._node&&(m._node.muted=c._muted?!0:b),e._emit("mute",m._id))
}return e
},volume:function(){
var b=this,d=arguments,e,f;
if(0===d.length)return b._volume;
1===d.length||2===d.length&&"undefined"===typeof d[1]?0<=b._getSoundIds().indexOf(d[0])?f=parseInt(d[0],10):e=parseFloat(d[0]):2<=d.length&&(e=parseFloat(d[0]),f=parseInt(d[1],10));
var j;
if("undefined"!==typeof e&&0<=e&&1>=e){
if("loaded"!==
b._state||b._playLock)return b._queue.push({
event:"volume",action:function(){
b.volume.apply(b,d)
}
}),b;
"undefined"===typeof f&&(b._volume=e);
f=b._getSoundIds(f);
for(var m=0;
m<f.length;
m++)if(j=b._soundById(f[m]))j._volume=e,d[2]||b._stopFade(f[m]),b._webAudio&&j._node&&!j._muted?j._node.gain.setValueAtTime(e,c.ctx.currentTime):j._node&&!j._muted&&(j._node.volume=e*c.volume()),b._emit("volume",j._id)
}else return(j=f?b._soundById(f):b._sounds[0])?j._volume:0;
return b
},fade:function(b,d,e,f){
var j=this;

if("loaded"!==j._state||j._playLock)return j._queue.push({
event:"fade",action:function(){
j.fade(b,d,e,f)
}
}),j;
b=Math.min(Math.max(0,parseFloat(b)),1);
d=Math.min(Math.max(0,parseFloat(d)),1);
e=parseFloat(e);
j.volume(b,f);
for(var m=j._getSoundIds(f),n=0;
n<m.length;
n++){
var E=j._soundById(m[n]);
if(E){
f||j._stopFade(m[n]);
if(j._webAudio&&!E._muted){
var t=c.ctx.currentTime,G=t+e/1E3;
E._volume=b;
E._node.gain.setValueAtTime(b,t);
E._node.gain.linearRampToValueAtTime(d,G)
}j._startFadeInterval(E,b,d,e,m[n],
"undefined"===typeof f)
}
}return j
},_startFadeInterval:function(b,c,d,e,f,j){
var m=this,n=c,t=d-c;
f=Math.abs(t/0.01);
f=Math.max(4,0<f?e/f:e);
var G=Date.now();
b._fadeTo=d;
b._interval=setInterval(function(){
var f=(Date.now()-G)/e;
G=Date.now();
n+=t*f;
n=0>t?Math.max(d,n):Math.min(d,n);
n=Math.round(100*n)/100;
m._webAudio?b._volume=n:m.volume(n,b._id,!0);
j&&(m._volume=n);
if(d<c&&n<=d||d>c&&n>=d)clearInterval(b._interval),b._interval=null,b._fadeTo=null,m.volume(d,b._id),m._emit("fade",b._id)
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
var j;
if("number"===typeof e){
if("loaded"!==b._state||b._playLock)return b._queue.push({
event:"rate",
action:function(){
b.rate.apply(b,d)
}
}),b;
"undefined"===typeof f&&(b._rate=e);
f=b._getSoundIds(f);
for(var m=0;
m<f.length;
m++)if(j=b._soundById(f[m])){
b.playing(f[m])&&(j._rateSeek=b.seek(f[m]),j._playStart=b._webAudio?c.ctx.currentTime:j._playStart);
j._rate=e;
b._webAudio&&j._node&&j._node.bufferSource?j._node.bufferSource.playbackRate.setValueAtTime(e,c.ctx.currentTime):j._node&&(j._node.playbackRate=e);
var n=b.seek(f[m]),n=1E3*((b._sprite[j._sprite][0]+b._sprite[j._sprite][1])/1E3-n)/Math.abs(j._rate);

if(b._endTimers[f[m]]||!j._paused)b._clearTimer(f[m]),b._endTimers[f[m]]=setTimeout(b._ended.bind(b,j),n);
b._emit("rate",j._id)
}
}else return(j=b._soundById(f))?j._rate:b._rate;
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
var j=b._soundById(f);
if(j)if("number"===typeof e&&0<=e){
var m=b.playing(f);
m&&b.pause(f,!0);
j._seek=e;
j._ended=!1;
b._clearTimer(f);
!b._webAudio&&j._node&&!isNaN(j._node.duration)&&(j._node.currentTime=e);
var n=function(){
b._emit("seek",f);
m&&b.play(f,!0)
};
if(m&&!b._webAudio){
var E=function(){
b._playLock?setTimeout(E,0):n()
};
setTimeout(E,0)
}else n()
}else return b._webAudio?(e=b.playing(f)?c.ctx.currentTime-j._playStart:0,j._seek+((j._rateSeek?j._rateSeek-j._seek:
0)+e*Math.abs(j._rate))):j._node.currentTime;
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

},j=function(b,d){
var e=function(){
d._emit("loaderror",null,"Decoding audio data failed.")
},j=function(b){
b&&0<d._sounds.length?(f[d._src]=b,n(d,b)):e()
};
"undefined"!==typeof Promise&&1===c.ctx.decodeAudioData.length?c.ctx.decodeAudioData(b).then(j).catch(e):c.ctx.decodeAudioData(b,j,e)
},n=function(b,c){
c&&!b._duration&&(b._duration=c.duration);
0===Object.keys(b._sprite).length&&(b._sprite={
__default:[0,1E3*b._duration]
});
"loaded"!==b._state&&(b._state="loaded",b._emit("load"),b._loadQueue())
},
m=function(){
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
HowlerGlobal.prototype.orientation=function(b,c,d,e,g,u){
if(!this.ctx||!this.ctx.listener)return this;
var z=this._orientation;
c="number"!==
typeof c?z[1]:c;
d="number"!==typeof d?z[2]:d;
e="number"!==typeof e?z[3]:e;
g="number"!==typeof g?z[4]:g;
u="number"!==typeof u?z[5]:u;
if("number"===typeof b)this._orientation=[b,c,d,e,g,u],"undefined"!==typeof this.ctx.listener.forwardX?(this.ctx.listener.forwardX.setTargetAtTime(b,Howler.ctx.currentTime,0.1),this.ctx.listener.forwardY.setTargetAtTime(c,Howler.ctx.currentTime,0.1),this.ctx.listener.forwardZ.setTargetAtTime(d,Howler.ctx.currentTime,0.1),this.ctx.listener.upX.setTargetAtTime(e,Howler.ctx.currentTime,
0.1),this.ctx.listener.upY.setTargetAtTime(g,Howler.ctx.currentTime,0.1),this.ctx.listener.upZ.setTargetAtTime(u,Howler.ctx.currentTime,0.1)):this.ctx.listener.setOrientation(b,c,d,e,g,u);
else return z;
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
var m="undefined"===typeof Howler.ctx.createStereoPanner?"spatial":"stereo";
if("undefined"===typeof c)if("number"===typeof b)d._stereo=b,d._pos=[b,0,0];
else return d._stereo;
for(var g=d._getSoundIds(c),u=0;
u<g.length;
u++){
var z=d._soundById(g[u]);

if(z)if("number"===typeof b)z._stereo=b,z._pos=[b,0,0],z._node&&(z._pannerAttr.panningModel="equalpower",(!z._panner||!z._panner.pan)&&e(z,m),"spatial"===m?"undefined"!==typeof z._panner.positionX?(z._panner.positionX.setValueAtTime(b,Howler.ctx.currentTime),z._panner.positionY.setValueAtTime(0,Howler.ctx.currentTime),z._panner.positionZ.setValueAtTime(0,Howler.ctx.currentTime)):z._panner.setPosition(b,0,0):z._panner.pan.setValueAtTime(b,Howler.ctx.currentTime)),d._emit("stereo",z._id);
else return z._stereo
}return d
};

Howl.prototype.pos=function(b,c,d,m){
var g=this;
if(!g._webAudio)return g;
if("loaded"!==g._state)return g._queue.push({
event:"pos",action:function(){
g.pos(b,c,d,m)
}
}),g;
c="number"!==typeof c?0:c;
d="number"!==typeof d?-0.5:d;
if("undefined"===typeof m)if("number"===typeof b)g._pos=[b,c,d];
else return g._pos;
for(var u=g._getSoundIds(m),z=0;
z<u.length;
z++){
var B=g._soundById(u[z]);
if(B)if("number"===typeof b)B._pos=[b,c,d],B._node&&((!B._panner||B._panner.pan)&&e(B,"spatial"),"undefined"!==typeof B._panner.positionX?
(B._panner.positionX.setValueAtTime(b,Howler.ctx.currentTime),B._panner.positionY.setValueAtTime(c,Howler.ctx.currentTime),B._panner.positionZ.setValueAtTime(d,Howler.ctx.currentTime)):B._panner.setPosition(b,c,d)),g._emit("pos",B._id);
else return B._pos
}return g
};
Howl.prototype.orientation=function(b,c,d,m){
var g=this;
if(!g._webAudio)return g;
if("loaded"!==g._state)return g._queue.push({
event:"orientation",action:function(){
g.orientation(b,c,d,m)
}
}),g;
c="number"!==typeof c?g._orientation[1]:c;
d=
"number"!==typeof d?g._orientation[2]:d;
if("undefined"===typeof m)if("number"===typeof b)g._orientation=[b,c,d];
else return g._orientation;
for(var u=g._getSoundIds(m),z=0;
z<u.length;
z++){
var B=g._soundById(u[z]);
if(B)if("number"===typeof b)B._orientation=[b,c,d],B._node&&(B._panner||(B._pos||(B._pos=g._pos||[0,0,-0.5]),e(B,"spatial")),"undefined"!==typeof B._panner.orientationX?(B._panner.orientationX.setValueAtTime(b,Howler.ctx.currentTime),B._panner.orientationY.setValueAtTime(c,Howler.ctx.currentTime),
B._panner.orientationZ.setValueAtTime(d,Howler.ctx.currentTime)):B._panner.setOrientation(b,c,d)),g._emit("orientation",B._id);
else return B._orientation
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
for(var m=0;
m<d.length;
m++)if(b=this._soundById(d[m])){
var g=b._pannerAttr,g={
coneInnerAngle:"undefined"!==typeof c.coneInnerAngle?c.coneInnerAngle:g.coneInnerAngle,coneOuterAngle:"undefined"!==typeof c.coneOuterAngle?c.coneOuterAngle:g.coneOuterAngle,coneOuterGain:"undefined"!==typeof c.coneOuterGain?c.coneOuterGain:g.coneOuterGain,distanceModel:"undefined"!==typeof c.distanceModel?c.distanceModel:
g.distanceModel,maxDistance:"undefined"!==typeof c.maxDistance?c.maxDistance:g.maxDistance,refDistance:"undefined"!==typeof c.refDistance?c.refDistance:g.refDistance,rolloffFactor:"undefined"!==typeof c.rolloffFactor?c.rolloffFactor:g.rolloffFactor,panningModel:"undefined"!==typeof c.panningModel?c.panningModel:g.panningModel
},u=b._panner;
u?(u.coneInnerAngle=g.coneInnerAngle,u.coneOuterAngle=g.coneOuterAngle,u.coneOuterGain=g.coneOuterGain,u.distanceModel=g.distanceModel,u.maxDistance=g.maxDistance,
u.refDistance=g.refDistance,u.rolloffFactor=g.rolloffFactor,u.panningModel=g.panningModel):(b._pos||(b._pos=this._pos||[0,0,-0.5]),e(b,"spatial"))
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
var j=ig.$new("canvas");
j.width=b.width;
j.height=b.height;
var n=j.getContext("2d");
ig.System.SCALE.CRISP(j,n);
var C=ig.getVendorAttribute(n,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(n,"getImageDataHD");
var E=b.width/C,t=b.height/C;
j.width=Math.ceil(E);
j.height=Math.ceil(t);
n.drawImage(b,0,0,E,t);
return 1===C?n.getImageData(c,d,e,f):n.getImageDataHD(c,d,e,f)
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
var j=d.requires[f];
ig.modules[j]?ig.modules[j].loaded||(e=!1):(e=!1,ig._loadScript(j,d.name))
}e&&d.body&&(ig._loadQueue.splice(c,1),d.loaded=!0,d.body(),b=!0,c--)
}if(b)ig._execModules();
else if(!ig.baked&&0==ig._waitForOnload&&0!=ig._loadQueue.length){
b=[];
for(c=0;
c<ig._loadQueue.length;
c++){
e=[];
j=ig._loadQueue[c].requires;
for(f=0;
f<j.length;
f++)d=ig.modules[j[f]],(!d||!d.loaded)&&e.push(j[f]);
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
b.ig.setAnimation=function(e,g){
var f=c++;
d[f]=!0;
var j=function(){
d[f]&&(b.requestAnimationFrame(j,g),e())
};
b.requestAnimationFrame(j,g);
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
})?/\bparent\b/:/.*/,j=0;
b.ig.Class=function(){

};
var n=function(b){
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
}var u=this.prototype;
e=!0;

var z=new this;
e=!1;
for(var B in c)z[B]="function"==typeof c[B]&&"function"==typeof u[B]&&f.test(c[B])?function(b,c){
return function(){
var d=this.parent;
this.parent=u[b];
var e=c.apply(this,arguments);
this.parent=d;
return e
}
}(B,c[B]):c[B];
d.prototype=z;
d.prototype.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=n;
d.classId=z.classId=++j;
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
for(var j=f.getContext("2d"),n=j.getImageData(0,0,d,e),m=0;
m<e;
m++)for(var g=0;
g<d;
g++){
var u=4*(Math.floor(m/b)*this.width+Math.floor(g/b)),z=4*(m*d+g);
n.data[z]=c.data[u];
n.data[z+1]=c.data[u+1];
n.data[z+2]=c.data[u+2];
n.data[z+3]=c.data[u+3]
}j.putImageData(n,0,0);
this.data=f
},draw:function(b,c,d,e,f,j){
if(this.loaded){
var n=ig.system.scale;
f=(f?f:this.width)*n;
j=(j?j:this.height)*n;
ig.system.context.drawImage(this.data,
d?d*n:0,e?e*n:0,f,j,ig.system.getDrawPos(b),ig.system.getDrawPos(c),f,j);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,e,f,j,n){
f=f?f:e;
if(this.loaded&&!(e>this.width||f>this.height)){
var m=ig.system.scale,g=Math.floor(e*m),u=Math.floor(f*m),z=j?-1:1,B=n?-1:1;
if(j||n)ig.system.context.save(),ig.system.context.scale(z,B);
ig.system.context.drawImage(this.data,Math.floor(d*e)%this.width*m,Math.floor(d*e/this.width)*f*m,g,u,ig.system.getDrawPos(b)*z-(j?g:0),ig.system.getDrawPos(c)*B-(n?u:0),g,u);
(j||
n)&&ig.system.context.restore();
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
for(var f=this.height+this.lineSpacing,j=0;
j<b.length;
j++)this.draw(b[j],c,d+j*f,e)
}else{
if(e==ig.Font.ALIGN.RIGHT||e==ig.Font.ALIGN.CENTER)j=this._widthForLine(b),c-=e==ig.Font.ALIGN.CENTER?j/2:j;
1!==this.alpha&&(ig.system.context.globalAlpha=this.alpha);
for(j=0;
j<b.length;
j++)e=b.charCodeAt(j),
c+=this._drawChar(e-this.firstChar,c,d);
1!==this.alpha&&(ig.system.context.globalAlpha=1);
ig.Image.drawCount+=b.length
}
},_drawChar:function(b,c,d){
if(!this.loaded||0>b||b>=this.indices.length)return 0;
var e=ig.system.scale,f=this.widthMap[b]*e,j=(this.height-2)*e;
ig.system.context.drawImage(this.data,this.indices[b]*e,0,f,j,ig.system.getDrawPos(c),ig.system.getDrawPos(d),f,j);
return this.widthMap[b]+this.letterSpacing
},_loadMetrics:function(b){
this.height=b.height-1;
this.widthMap=[];
this.indices=
[];
for(var c=ig.getImagePixels(b,0,b.height-1,b.width,1),d=0,e=0,f=0;
f<b.width;
f++){
var j=4*f+3;
127<c.data[j]?e++:128>c.data[j]&&e&&(this.widthMap.push(e),this.indices.push(f-e),d++,e=0)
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
}var j=new Audio(e);
d&&(j.addEventListener("canplaythrough",function m(c){
j.removeEventListener("canplaythrough",m,!1);
d(b,!0,c)
},!1),j.addEventListener("error",function(c){
d(b,!1,c)
},!1));
j.preload="auto";
j.load();
this.clips[b]=[j];
if(c)for(c=1;
c<ig.Sound.channels;
c++)f=new Audio(e),f.load(),this.clips[b].push(f);
return j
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
ig.main=function(b,c,d,e,f,j,n){
ig.system=new ig.System(b,d,e,f,j||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
(new (n||ig.Loader)(c,ig.resources)).load()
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
for(var j in this.tiledef)j|0>this.lastSlope&&(this.lastSlope=j|0)
},trace:function(b,c,f,j,n,m){
var g={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},u=Math.ceil(Math.max(Math.abs(f),Math.abs(j))/this.tilesize);
if(1<u)for(var z=f/u,B=j/u,A=0;
A<u&&(z||B)&&!(this._traceStep(g,
b,c,z,B,n,m,f,j,A),b=g.pos.x,c=g.pos.y,g.collision.x&&(f=z=0),g.collision.y&&(j=B=0),g.collision.slope);
A++);
else this._traceStep(g,b,c,f,j,n,m,f,j,0);
return g
},_traceStep:function(b,c,f,j,n,m,g,u,z,B){
b.pos.x+=j;
b.pos.y+=n;
var A=0;
if(j){
var y=0<j?m:0,C=0>j?this.tilesize:0,A=Math.max(Math.floor(f/this.tilesize),0),E=Math.min(Math.ceil((f+g)/this.tilesize),this.height);
j=Math.floor((b.pos.x+y)/this.tilesize);
var t=Math.floor((c+y)/this.tilesize);
if(0<B||j==t||0>t||t>=this.width)t=-1;
if(0<=j&&j<this.width)for(var G=
A;
G<E&&!(-1!=t&&(A=this.data[G][t],1<A&&A<=this.lastSlope&&this._checkTileDef(b,A,c,f,u,z,m,g,t,G)));
G++)if(A=this.data[G][j],1==A||A>this.lastSlope||1<A&&this._checkTileDef(b,A,c,f,u,z,m,g,j,G)){
if(1<A&&A<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=A;
c=b.pos.x=j*this.tilesize-y+C;
u=0;
break
}
}if(n){
y=0<n?g:0;
n=0>n?this.tilesize:0;
A=Math.max(Math.floor(b.pos.x/this.tilesize),0);
C=Math.min(Math.ceil((b.pos.x+m)/this.tilesize),this.width);
G=Math.floor((b.pos.y+y)/this.tilesize);

E=Math.floor((f+y)/this.tilesize);
if(0<B||G==E||0>E||E>=this.height)E=-1;
if(0<=G&&G<this.height)for(j=A;
j<C&&!(-1!=E&&(A=this.data[E][j],1<A&&A<=this.lastSlope&&this._checkTileDef(b,A,c,f,u,z,m,g,j,E)));
j++)if(A=this.data[G][j],1==A||A>this.lastSlope||1<A&&this._checkTileDef(b,A,c,f,u,z,m,g,j,G)){
if(1<A&&A<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=A;
b.pos.y=G*this.tilesize-y+n;
break
}
}
},_checkTileDef:function(b,c,f,j,n,m,g,u,z,B){
var A=this.tiledef[c];
if(!A)return!1;
c=(A[2]-
A[0])*this.tilesize;
var y=(A[3]-A[1])*this.tilesize,C=A[4];
g=f+n+(0>y?g:0)-(z+A[0])*this.tilesize;
u=j+m+(0<c?u:0)-(B+A[1])*this.tilesize;
if(0<c*u-y*g){
if(0>n*-y+m*c)return C;
z=Math.sqrt(c*c+y*y);
B=y/z;
z=-c/z;
var E=g*B+u*z,A=B*E,E=z*E;
if(A*A+E*E>=n*n+m*m)return C||0.5>c*(u-m)-y*(g-n);
b.pos.x=f+n-A;
b.pos.y=j+m-E;
b.collision.slope={
x:c,y:y,nx:B,ny:z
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
trace:function(b,c,f,j){
return{
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b+f,y:c+j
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
for(var j=0;
j<d;
j++)this.preRenderedChunks[f][j]=this.preRenderChunk(j,f,j==d-1?b-j*this.chunkSize:this.chunkSize,f==e-1?
c-f*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,c,d,e){
var f=d/this.tilesize/ig.system.scale+1,j=e/this.tilesize/ig.system.scale+1,n=b*this.chunkSize/ig.system.scale%this.tilesize,m=c*this.chunkSize/ig.system.scale%this.tilesize;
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
e++)for(var u=0;
u<j;
u++)if(e+b<this.width&&u+c<this.height){
var z=this.data[u+c][e+b];
z&&this.tiles.drawTile(e*this.tilesize-n,u*this.tilesize-m,z-1,this.tilesize)
}ig.system.context=d;
return g
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
if(this.repeat)var d=
this.width*this.tilesize*ig.system.scale,b=(b%d+d)%d,d=this.height*this.tilesize*ig.system.scale,c=(c%d+d)%d;
var d=Math.max(Math.floor(b/this.chunkSize),0),e=Math.max(Math.floor(c/this.chunkSize),0),f=Math.ceil((b+ig.system.realWidth)/this.chunkSize),j=Math.ceil((c+ig.system.realHeight)/this.chunkSize),n=this.preRenderedChunks[0].length,m=this.preRenderedChunks.length;
this.repeat||(f=Math.min(f,n),j=Math.min(j,m));
for(var g=0;
e<j;
e++){
for(var u=0,z=d;
z<f;
z++){
var B=this.preRenderedChunks[e%m][z%n],
A=-b+z*this.chunkSize-u,y=-c+e*this.chunkSize-g;
ig.system.context.drawImage(B,A,y);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle="#f0f",ig.system.context.strokeRect(A,y,this.chunkSize,this.chunkSize));
this.repeat&&B.width<this.chunkSize&&A+B.width<ig.system.realWidth&&(u+=this.chunkSize-B.width,f++)
}this.repeat&&B.height<this.chunkSize&&y+B.height<ig.system.realHeight&&(g+=this.chunkSize-B.height,j++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),
e=(this.scroll.y/this.tilesize).toInt(),f=this.scroll.x%this.tilesize,j=this.scroll.y%this.tilesize,n=-f-this.tilesize,f=ig.system.width+this.tilesize-f,m=ig.system.height+this.tilesize-j,g=-1,j=-j-this.tilesize;
j<m;
g++,j+=this.tilesize){
var u=g+e;
if(u>=this.height||0>u){
if(!this.repeat)continue;
u=(u%this.height+this.height)%this.height
}for(var z=-1,B=n;
B<f;
z++,B+=this.tilesize){
b=z+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=(b%this.width+this.width)%this.width
}if(b=this.data[u][b])(c=this.anims[b-
1])?c.draw(B,j):this.tiles.drawTile(B,j,b-1,this.tilesize)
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

},f=Math.floor(d.pos.y/this.cellSize),j=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,n=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,m=Math.floor(d.pos.x/this.cellSize);
m<j;
m++)for(var g=f;
g<n;
g++)if(b[m])if(b[m][g]){
for(var u=b[m][g],z=0;
z<u.length;
z++)d.touches(u[z])&&!e[u[z].id]&&(e[u[z].id]=!0,ig.Entity.checkPair(d,u[z]));
u.push(d)
}else b[m][g]=[d];
else b[m]={

},b[m][g]=[d]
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
var j=b.style.visibility;
c="width:"+c.toFixed(2)+"px;
 height:"+d.toFixed(2)+"px;
 left: "+e.toFixed(2)+"px;
 top: "+
f.toFixed(2)+"px;
";
this.attr(b,"style",c);
b.style.visibility=j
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
this.JQUERYAVAILABLE?
(b.show(),b.css("visibility","visible")):b&&(b.style?b.style.visibility="visible":b[0]&&(b[0].style.visibility="visible"))
},hide:function(b){
this.JQUERYAVAILABLE?(b.hide(),b.css("visibility","hidden")):b&&(b.style?b.style.visibility="hidden":b[0]&&(b[0].style.visibility="hidden"))
},getQueryVariable:function(b){
for(var c=window.location.search.substring(1).split("&"),d=0;
d<c.length;
d++){
var e=c[d].split("=");
if(decodeURIComponent(e[0])==b)return decodeURIComponent(e[1])
}
},forcedDeviceDetection:function(){
var b=
this.getQueryVariable("device");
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
portraitMode:!1,disableStretchToFitOnMobileFlag:!1,enableStretchToFitOnAntiPortraitModeFlag:!0,enableScalingLimitsOnMobileFlag:!1,minScalingOnMobile:0,maxScalingOnMobile:1,enableStretchToFitOnDesktopFlag:!1,enableScalingLimitsOnDesktopFlag:!1,minScalingOnDesktop:0,maxScalingOnDesktop:1,desktop:{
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
var d=Math.floor(ig.sizeHandler.windowSize.x/2-ig.sizeHandler.mobile.actualSize.x/2),e=Math.floor(ig.sizeHandler.windowSize.y/
2-ig.sizeHandler.mobile.actualSize.y/2);
0>d&&(d=0);
0>e&&(e=0);
ig.domHandler.resizeOffset(c,Math.floor(ig.sizeHandler.mobile.actualSize.x),Math.floor(ig.sizeHandler.mobile.actualSize.y),d,e);
var f=!1;
if(this.portraitMode?window.innerHeight<window.innerWidth:window.innerHeight>window.innerWidth)if(this.enableStretchToFitOnAntiPortraitModeFlag)ig.domHandler.resizeOffset(c,Math.floor(window.innerWidth),Math.floor(window.innerHeight),0,0);
else{
var f=new Vector2(window.innerWidth/this.mobile.actualResolution.y,
window.innerHeight/this.mobile.actualResolution.x),d=Math.min(f.x,f.y),f=this.mobile.actualResolution.y*d,j=this.mobile.actualResolution.x*d,d=Math.floor(ig.sizeHandler.windowSize.x/2-f/2),e=Math.floor(ig.sizeHandler.windowSize.y/2-j/2);
0>d&&(d=0);
0>e&&(e=0);
ig.domHandler.resizeOffset(c,Math.floor(f),Math.floor(j),d,e)
}
}else ig.domHandler.resize(c,Math.floor(ig.sizeHandler.mobile.actualSize.x),Math.floor(ig.sizeHandler.mobile.actualSize.y));
else this.enableStretchToFitOnDesktopFlag?ig.domHandler.resize(c,
Math.floor(ig.sizeHandler.desktop.actualSize.x),Math.floor(ig.sizeHandler.desktop.actualSize.y)):(d=Math.floor(ig.sizeHandler.windowSize.x/2-ig.sizeHandler.desktop.actualSize.x/2),e=Math.floor(ig.sizeHandler.windowSize.y/2-ig.sizeHandler.desktop.actualSize.y/2),0>d&&(d=0),0>e&&(e=0),ig.domHandler.resizeOffset(c,Math.floor(ig.sizeHandler.desktop.actualSize.x),Math.floor(ig.sizeHandler.desktop.actualSize.y),d,e))
}for(var n in this.adsToResize)b=ig.domHandler.getElementById("#"+n),c=ig.domHandler.getElementById("#"+
n+"-Box"),f=(window.innerWidth-this.adsToResize[n]["box-width"])/2+"px",d=(window.innerHeight-this.adsToResize[n]["box-height"])/2+"px",b&&ig.domHandler.css(b,{
width:window.innerWidth,height:window.innerHeight
}),c&&ig.domHandler.css(c,{
left:f,top:d
});
b=ig.domHandler.getElementById("#canvas");
c=ig.domHandler.getOffsets(b);
b=c.left;
c=c.top;
f=Math.min(ig.sizeHandler.scaleRatioMultiplier.x,ig.sizeHandler.scaleRatioMultiplier.y);
for(n in this.dynamicClickableEntityDivs){
d=ig.domHandler.getElementById("#"+
n);
if(ig.ua.mobile){
var j=this.dynamicClickableEntityDivs[n].entity_pos_x,m=this.dynamicClickableEntityDivs[n].entity_pos_y,g=this.dynamicClickableEntityDivs[n].width,e=this.dynamicClickableEntityDivs[n].height;
this.disableStretchToFitOnMobileFlag?(j=Math.floor(b+j*this.scaleRatioMultiplier.x)+"px",m=Math.floor(c+m*this.scaleRatioMultiplier.y)+"px",g=Math.floor(g*this.scaleRatioMultiplier.x)+"px",e=Math.floor(e*this.scaleRatioMultiplier.y)+"px"):(j=Math.floor(j*this.sizeRatio.x)+"px",m=Math.floor(m*
this.sizeRatio.y)+"px",g=Math.floor(g*this.sizeRatio.x)+"px",e=Math.floor(e*this.sizeRatio.y)+"px")
}else j=this.dynamicClickableEntityDivs[n].entity_pos_x,m=this.dynamicClickableEntityDivs[n].entity_pos_y,g=this.dynamicClickableEntityDivs[n].width,e=this.dynamicClickableEntityDivs[n].height,this.enableStretchToFitOnDesktopFlag?(j=Math.floor(j*this.sizeRatio.x)+"px",m=Math.floor(m*this.sizeRatio.y)+"px",g=Math.floor(g*this.sizeRatio.x)+"px",e=Math.floor(e*this.sizeRatio.y)+"px"):(j=Math.floor(b+j*
this.scaleRatioMultiplier.x)+"px",m=Math.floor(c+m*this.scaleRatioMultiplier.y)+"px",g=Math.floor(g*this.scaleRatioMultiplier.x)+"px",e=Math.floor(e*this.scaleRatioMultiplier.y)+"px");
ig.domHandler.css(d,{
"float":"left",position:"absolute",left:j,top:m,width:g,height:e,"z-index":3
});
this.dynamicClickableEntityDivs[n]["font-size"]&&ig.domHandler.css(d,{
"font-size":this.dynamicClickableEntityDivs[n]["font-size"]*f+"px"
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
}catch(j){

}try{
if(b)return document.body.style.overscrollBehaviorY="contain"
}catch(n){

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
}catch(m){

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
var d=b[f].path,c=d+"."+ig.Sound.FORMAT.MP3.ext,j=d+"."+ig.Sound.FORMAT.OGG.ext;
ig.ua.mobile?ig.ua.iOS&&(j=c):(d=navigator.userAgent.toLowerCase(),-1!=d.indexOf("safari")&&-1>=d.indexOf("chrome")&&(j=c),d.indexOf("win64")&&(j=c));
var n=new XMLHttpRequest;
n.open("GET",j,!0);
n.responseType="arraybuffer";
n.onload=function(){
this.webaudio.context.decodeAudioData(n.response,
function(b){
this.webaudio.buffer=b;
this.webaudio.source_loop={

};
this.bgmPlaying?this.play(null,!0):this.stop()
}.bind(this),function(){
console.log('Error decoding audio "'+j+'".')
})
}.bind(this);
n.send();
if(4==n.readyState&&"undefined"!==typeof Audio){
this.useHTML5Audio=!0;
try{
new Audio
}catch(m){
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
var j=function(){
this._duration=this.audio.duration;
this._loaded||(this._loaded=!0);
this.bgmPlaying?this.play(null,!0):this.stop();
this.audio.removeEventListener("canplaythrough",
j,!1)
}.bind(this);
this.audio.addEventListener("canplaythrough",j,!1);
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
}catch(j){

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
var n=this.audio;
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
}.bind(this),1E3*d+this.playDelay),4===n.readyState||!n.readyState&&navigator.isCocoonJS)n.readyState=4,n.currentTime=b,n.muted=this.muteFlag||n.muted,n.volume=this._volume,setTimeout(function(){
n.play()
},0);
else{
clearTimeout(this._onEndTimer);
this._onEndTimer=null;
var m=function(){
typeof("function"==this.play)&&(this.play(),n.removeEventListener("canplaythrough",m,!1))
}.bind(this);
n.addEventListener("canplaythrough",m,!1)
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
staticSound:{
path:"media/audio/sfx/static"
},button:{
path:"media/audio/sfx/button"
},popup:{
path:"media/audio/sfx/popup"
},bounce:{
path:"media/audio/ball-bounce"
},bird:{
path:"media/audio/bird"
},score:{
path:"media/audio/score"
},gainStar:{
path:"media/audio/gain-star"
},swoosh:{
path:"media/audio/swoosh"
},logosplash1:{
path:"media/audio/opening/logosplash1"
},logosplash2:{
path:"media/audio/opening/logosplash2"
}
},
bgm:{
background:{
path:"media/audio/bgm",startOgg:0,endOgg:8,startMp3:0,endMp3:8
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
},unlockWebAudio:function(){
Howler&&(Howler.ctx&&"running"!==Howler.ctx.state&&Howler.ctx.resume(),
Howler._audioUnlocked||"function"===typeof Howler._unlockAudio&&Howler._unlockAudio());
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
},initWindowHandler:function(){
"true"===ig.domHandler.getQueryVariable("webview")?($(window).focus(function(){
ig.game&&ig.game.resumeGame();
ig.soundHandler&&ig.soundHandler.forceUnMuteAll()
}),$(window).blur(function(){
ig.game&&ig.game.pauseGame();
ig.soundHandler&&ig.soundHandler.forceMuteAll()
})):(window.onfocus=function(){
ig.game&&ig.game.resumeGame();
ig.soundHandler&&ig.soundHandler.forceUnMuteAll()
},window.onblur=function(){
ig.game&&ig.game.pauseGame();
ig.soundHandler&&ig.soundHandler.forceMuteAll()
})
},
initPowerButtonFix:function(){
var b=this.getHiddenProp();
b&&(b=b.replace(/[H|h]idden/,"")+"visibilitychange",document.addEventListener(b,this.visChange));
window.addEventListener("pagehide",function(){
ig.game&&ig.game.pauseGame();
ig.soundHandler&&ig.soundHandler.forceMuteAll()
},!1);
window.addEventListener("pageshow",function(){
ig.game&&ig.game.resumeGame();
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
return!b?!1:document[b]
},visChange:function(){
ig.soundHandler.isHidden()?(ig.ua.mobile&&ig.game&&ig.game.pauseGame(),ig.soundHandler&&ig.soundHandler.forceMuteAll()):(ig.ua.mobile&&ig.game&&ig.game.resumeGame(),ig.soundHandler&&ig.soundHandler.forceUnMuteAll())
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
c.settings.spritemap.music&&(b=c.settings.spritemap.music.end-
d,c.getCurrentTime()>=b&&(b=c.settings.spritemap.music.start,ig.ua.android?this.forcelooped||(c.play(b,!0),this.forcelooped=!0,setTimeout(function(){
ig.soundHandler.forcelooped=!1
},d)):c.setCurrentTime(b)))
}else"ImpactMusicPlayer"==this.bgmPlayer.tagName&&(null!=window.mozInnerScreenX&&/firefox/.test(navigator.userAgent.toLowerCase()),b=Boolean(window.chrome),!window.chrome&&/safari/.test(navigator.userAgent.toLowerCase()),d=0.1,ig.ua.mobile&&(d=0.115,ig.ua.android&&(d=0.45,b&&(d=0.3))),c=0,"mp3"==
ig.soundManager.format.ext&&(c=0.05),ig.music.currentTrack&&(b=ig.music.currentTrack.duration-d,ig.music.currentTrack.currentTime>=b&&(ig.ua.android?this.forcelooped||(ig.music.currentTrack.pause(),ig.music.currentTrack.currentTime=c,ig.music.currentTrack.play(),this.forcelooped=!0,setTimeout(function(){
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
return new Vector2(ig.input.mouse.x/ig.sizeHandler.sizeRatio.x/ig.sizeHandler.scaleRatioMultiplier.x,ig.input.mouse.y/ig.sizeHandler.sizeRatio.y/ig.sizeHandler.scaleRatioMultiplier.y)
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
var j=b.touches[f];
j&&this.touches.push({
x:(j.clientX-e.left)/c,y:(j.clientY-e.top)/d
})
}
}else this.windowMove(b)
}try{
ig.soundHandler.unlockWebAudio()
}catch(n){

}
},
touchup:function(b){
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
c++)this.touches[c].x>=b-40&&this.touches[c].x<=b+40&&
this.touches.splice(c,1)
}
}if(ig.visibilityHandler)ig.visibilityHandler.onChange("focus");
try{
ig.soundHandler.unlockWebAudio()
}catch(e){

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
},
windowMove:function(b){
var c=parseInt(ig.system.canvas.offsetWidth)||ig.system.realWidth,d=parseInt(ig.system.canvas.offsetHeight)||ig.system.realHeight,c=ig.system.scale*(c/ig.system.realWidth),d=ig.system.scale*(d/ig.system.realHeight),e={
left:0,top:0
};
ig.system.canvas.getBoundingClientRect&&(e=ig.system.canvas.getBoundingClientRect());
if(window.navigator.msPointerEnabled)for(var f="undefined"!=typeof b.identifier?b.identifier:"undefined"!=typeof b.pointerId?b.pointerId:1,j=0;
j<this.touches.length;
++j)if(this.touches[j].identifier==
f){
var n=(b.clientY-e.top)/d;
this.touches[j].x=(b.clientX-e.left)/c;
this.touches[j].y=n
}try{
ig.soundHandler.unlockWebAudio()
}catch(m){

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
ig.Game.prototype.name="basketball-fever";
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

ig.module("plugins.splash-loader").requires("impact.loader","impact.animation").defines(function(){
ig.SplashLoader=ig.Loader.extend({
desktopCoverDIVID:"play-desktop",bgLandscape:new ig.Image("media/graphics/sprites/ui/bg-landscape.png"),bgPortrait:new ig.Image("media/graphics/sprites/ui/bg-landscape.png"),logo:new ig.Image("media/graphics/sprites/ui/logo.png"),logoPortrait:new ig.Image("media/graphics/sprites/ui/logo_portrait.png"),loadingBarBg:new ig.Image("media/graphics/sprites/ui/empty-loading-bar.png"),
loadingBar:new ig.Image("media/graphics/sprites/ui/loading-bar.png"),customAnim:new ig.AnimationSheet("media/graphics/splash/loading/anim.png",256,160),init:function(b,c){
this.parent(b,c);
ig.system.context.save();
ig.system.context.fillStyle="black";
ig.system.context.font="1px bang_whack_pow";
ig.system.context.fillText("test",-100,-100);
ig.system.context.restore();
ig.system.context.font="1px title";
ig.system.context.fillText("title",-100,-100);
ig.system.context.font="1px text";
ig.system.context.fillText("text",
-100,-100);
ig.system.context.font="1px sports-world-regular";
ig.system.context.fillText("text",-100,-100);
ig.system.context.font="1px college-bold";
ig.system.context.fillText("text",-100,-100);
ig.system.context.font="1px college-regular";
ig.system.context.fillText("text",-100,-100);
ig.system.context.font="1px editundo";
ig.system.context.fillText("text",-100,-100);
ig.system.context.restore();
c.push(new ig.Image("media/graphics/sprites/ui/bg-landscape.png"));
c.push(new ig.Image("media/graphics/sprites/ui/logo.png"));

c.push(new ig.Image("media/graphics/sprites/ui/logo_portrait.png"));
this.setupCustomAnimation();
ig.apiHandler.run("MJSPreroll")
},end:function(){
this.parent();
this._drawStatus=1;
this.draw();
_SETTINGS.TapToStartAudioUnlock.Enabled?this.tapToStartDiv(function(){
ig.system.setGame(MyGame)
}.bind(this)):ig.system.setGame(MyGame)
},tapToStartDiv:function(b){
this.desktopCoverDIV=document.getElementById(this.tapToStartDivId);
if(!this.desktopCoverDIV){
this.desktopCoverDIV=document.createElement("div");
this.desktopCoverDIV.id=
this.tapToStartDivId;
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
 font-family: grobold;
'>"+
_STRINGS.Splash.TapToStart+"</div></div>";
(document.getElementById("play").parentNode||document.getElementById("ajaxbar")).appendChild(this.desktopCoverDIV);
try{
"undefined"!==typeof ig.sizeHandler?"undefined"!==typeof ig.sizeHandler.coreDivsToResize&&ig.sizeHandler.coreDivsToResize.push("#"+this.tapToStartDivId):"undefined"!==typeof coreDivsToResize&&(coreDivsToResize.push(this.tapToStartDivId),"function"===typeof sizeHandler&&console.log("sizeHandler"))
}catch(c){
console.log(c)
}this.desktopCoverDIV.addEventListener("click",
function(){
ig.soundHandler.unlockWebAudio();
this.desktopCoverDIV.setAttribute("style","visibility: hidden;
");
"function"===typeof b&&b()
}.bind(this))
}
},setupCustomAnimation:function(){
this.animHeight=this.customAnim.height;
this.animWidth=this.customAnim.width;
this.customAnim=new ig.Animation(this.customAnim,0.025,[0,1,2,3,4,5,6,7])
},animate:function(){
ig.Timer.step();
this.customAnim.update()
},draw:function(){
this._drawStatus+=(this.status-this._drawStatus)/5;
ig.system.context.fillStyle="#000000";
ig.system.context.fillRect(0,
0,ig.system.width,ig.system.height);
var b,c,d,e;
ig.ua.mobile?(b=this.loadingBar.width,c=this.loadingBar.height,d=0.5*ig.system.width-b/2,e=8*ig.system.height/10-c/2):(b=this.loadingBar.width,c=this.loadingBar.height,d=0.5*ig.system.width-b/2,e=3*ig.system.height/5-c);
ig.system.width<ig.system.height?(ig.responsive.fillImageScaled(this.bgPortrait),this.logoPortrait.draw(ig.responsive.halfWidth-this.logoPortrait.width/2,0.2*ig.system.height)):(ig.responsive.fillImageScaled(this.bgLandscape),this.logo.draw(ig.responsive.halfWidth-
this.logo.width/2,0.2*ig.system.height));
this.loadingBarBg.draw(d,e+50);
b*=this._drawStatus;
this.loadingBar.draw(d,e+50,0,0,2>b?2:b,c);
ig.system.context.textAlign="center";
ig.system.context.save();
ig.system.context.strokeStyle="#ffffff";
c=Math.round(100*this._drawStatus)+"%";
d=Math.round(100*this._drawStatus);
d=ig.system.width/2-ig.system.context.measureText(d).width/2;
e+=30;
ig.system.context.fillStyle="#000000";
ig.system.context.font="50px college-regular";
ig.system.context.lineWidth=5;
ig.system.context.strokeText(c,
d+5,e);
ig.system.context.fillText(c,d+5,e);
ig.system.context.restore()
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

},j={

},n={

},m=0,g=!1,u=!1,z=!1;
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
z=b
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
m=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
u=!0;
g=new ig.Timer;
for(var d in c)this.initEnd(d,c,j);
for(d in j)this.initStart(d,j,b,f),this.initDelta(d,n,b,j)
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
if(!u)return!1;
if(this.delay){
if(g.delta()<this.delay)return;
this.delay=0;
g.reset()
}if(this.paused||this.complete)return!1;
var c=(g.delta()+m)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in n)this.propUpdate(property,b,f,n,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
z&&z.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in f)this.propSet(property,f,b);
m=0;
g.reset();
-1!=this.loopNum&&this.loopNum--
}else if(this.loop==ig.Tween.Loop.Reverse){
c={

};
d={

};
ig.merge(c,j);
ig.merge(d,f);
ig.merge(f,c);
ig.merge(j,d);
for(property in j)this.initDelta(property,n,b,j);
m=0;
g.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
g&&g.delta&&(m+=g.delta())
};
this.resume=function(){
this.paused=
!1;
g&&g.reset&&g.reset()
};
this.stop=function(b){
b&&(this.loop=this.complete=this.paused=!1,m+=d,this.update());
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
var d=b.length-1,e=d*c,f=Math.floor(e),j=TWEEN.Interpolation.Utils.Linear;

return 0>c?j(b[0],b[1],e):1<c?j(b[d],b[d-1],d-e):j(b[f],b[f+1>d?d:f+1],e-f)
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
var j=this._valuesStart[d]||0,n=this._valuesEnd[d];
n instanceof Array?this._object[d]=this._interpolationFunction(n,f):("string"===typeof n&&(n="+"===n.charAt(0)||"-"===n.charAt(0)?j+parseFloat(n):parseFloat(n)),"number"===typeof n&&
(this._object[d]=j+(n-j)*f))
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
var e=b.length-1,f=e*d,j=Math.floor(f),n=ig.Tween.Interpolation.Utils.Linear;
return 0>d?n(b[0],b[1],f):
1<d?n(b[e],b[e-1],e-f):n(b[j],b[j+1>e?e:j+1],f-j)
},Bezier:function(b,d){
for(var e=0,f=b.length-1,j=Math.pow,n=ig.Tween.Interpolation.Utils.Bernstein,m=0;
m<=f;
m++)e+=j(1-d,f-m)*j(d,m)*b[m]*n(f,m);
return e
},CatmullRom:function(b,d){
var e=b.length-1,f=e*d,j=Math.floor(f),n=ig.Tween.Interpolation.Utils.CatmullRom;
return b[0]===b[e]?(0>d&&(j=Math.floor(f=e*(1+d))),n(b[(j-1+e)%e],b[j],b[(j+1)%e],b[(j+2)%e],f-j)):0>d?b[0]-(n(b[0],b[0],b[1],b[1],-f)-b[0]):1<d?b[e]-(n(b[e],b[e],b[e-1],b[e-1],f-e)-b[e]):n(b[j?
j-1:0],b[j],b[e<j+1?e:j+1],b[e<j+2?e:j+2],f-j)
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
},CatmullRom:function(b,d,e,f,j){
b=0.5*(e-b);
f=0.5*(f-d);
var n=j*j;
return(2*d-2*e+b+f)*j*n+(-3*d+3*e-2*b-f)*n+b*j+d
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
},drawScaledImage:function(b,c,d,e,f,j,n){
j||(j=0);
n||(n=0);
var m=ig.system.context;
m.save();
m.translate(c,d);
(1!=e||1!=f)&&m.scale(e,f);
b.draw(-b.width*j,-b.height*n);
m.restore()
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
c=window.innerHeight,d=b/c,e=this.originalResolution.x/this.originalResolution.y,f=0,j=0;
this.windowSize=new Vector2(b,c);
d<e?(f=this.originalResolution.x,j=f/d,ig.responsive.scaleX=1,ig.responsive.scaleY=j/this.originalResolution.y):(j=this.originalResolution.y,f=j*d,ig.responsive.scaleX=f/this.originalResolution.x,ig.responsive.scaleY=1);
this.scaleRatioMultiplier=new Vector2(b/f,c/j);
this.desktop.actualResolution=new Vector2(f,j);
this.mobile.actualResolution=new Vector2(f,j);
this.desktop.actualSize=
new Vector2(b,c);
this.mobile.actualSize=new Vector2(b,c);
ig.responsive.width=f;
ig.responsive.height=j;
ig.responsive.halfWidth=f/2;
ig.responsive.halfHeight=j/2;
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
var b=window.innerWidth,c=window.innerHeight,d=b/c,e=ig.responsive.originalWidth,f=ig.responsive.originalHeight,j=e/f,n=Math.max(e,f);
ig.ua.mobile&&(n=640);
minSize=Math.min(e,f);
d>j?(c>f&&(c=f),b=Math.floor(window.innerWidth/window.innerHeight*c),b>n&&(b=n),c=Math.floor(window.innerHeight/window.innerWidth*b)):(b>e&&(b=e),c=Math.floor(window.innerHeight/window.innerWidth*b),c>n&&(c=n),b=Math.floor(window.innerWidth/window.innerHeight*
c));
e=d=1;
window.innerWidth>n&&(d=window.innerWidth/n);
window.innerHeight>n&&(e=window.innerHeight/n);
wgl.system.engine.setSize(b,c);
wgl.system.engine.resize();
wgl.system.engine.setHardwareScalingLevel(Math.max(d,e));
ig.gameScene.zoomFactor=1;
ig.ua.mobile&&minSize<n&&(ig.gameScene.zoomFactor=n/minSize);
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

ig.module("plugins.nimpact").requires("impact.entity").defines(function(){
ig.Entity.inject({
anchor:{
x:0,y:0
},scale:{
x:1,y:1
},collides:ig.Entity.COLLIDES.NEVER,type:ig.Entity.TYPE.NONE,children:[],init:function(b,c,d){
this.parent(b,c,d)
},draw:function(){
var b=ig.system.context;
b.save();
b.translate(ig.system.getDrawPos(this.pos.x.round()-ig.game.screen.x),ig.system.getDrawPos(this.pos.y.round()-ig.game.screen.y));
b.scale(this.scale.x,this.scale.y);
null!=this.currentAnim&&this.currentAnim.draw(0,0);

b.restore()
},setScale:function(b,c){
var d=this.size.x,e=this.size.y;
this.scale.x=b;
this.scale.y=c||this.scale.x;
var f=this.scale.x/ig.system.scale,j=this.scale.y/ig.system.scale,n=d*f,m=e*j;
this.size.x=0<=n?n:-n;
this.size.y=0<=m?m:-m;
this.pos.x=0<n?this.pos.x+(d-n)*this.anchor.x:this.pos.x+((d-n)*this.anchor.x-n);
this.pos.y=0<m?this.pos.y+(e-m)*this.anchor.y:this.pos.y+((d-m)*this.anchor.y-m);
for(var g in this.anims)this.anims[g].flip.x=0>f?!0:!1,this.anims[g].flip.y=0>j?!0:!1
},setAnchor:function(b,
c){
this.anchor.x=b;
this.anchor.y=null==c?b:c;
this.pos.x-=this.size.x*this.anchor.x;
this.pos.y-=this.size.y*this.anchor.y
},nSetPos:function(b,c){
this.pos.x=b;
this.pos.y=c;
this.setAnchor(this.anchor.x,this.anchor.y);
this.setScale(this.scale.x,this.scale.y)
},getCenter:function(){
return{
x:this.pos.x+this.size.x/2,y:this.pos.y+this.size.y/2
}
},getCenterX:function(){
return this.pos.x+this.size.x/2
},getCenterY:function(){
return this.pos.y+this.size.y/2
},spawnEntity:function(b,c,d,e){
e=ig.merge({
zIndex:this.zIndex+
1,parents:this
},e);
b=ig.game.spawnEntity(b,c,d,e);
this.children.push(b);
return b
},kill:function(){
for(var b=0;
b<this.children.length;
b++)null!=this.children[b]&&ig.game.removeEntity(this.children[b]);
ig.game.removeEntity(this)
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
var d=Math.min(ig.sizeHandler.scaleRatioMultiplier.x,ig.sizeHandler.scaleRatioMultiplier.y),e=ig.domHandler.getElementById("#"+c),f=b[c].entity_pos_x,j=b[c].entity_pos_y,n=b[c].width,m=b[c].height,g=ig.domHandler.getElementById("#canvas"),u=ig.domHandler.getOffsets(g);
ig.ua.mobile?(g=u.left,
u=u.top,ig.sizeHandler.disableStretchToFitOnMobileFlag?(f=Math.floor(g+f*ig.sizeHandler.scaleRatioMultiplier.x)+"px",j=Math.floor(u+j*ig.sizeHandler.scaleRatioMultiplier.y)+"px",n=Math.floor(n*ig.sizeHandler.scaleRatioMultiplier.x)+"px",m=Math.floor(m*ig.sizeHandler.scaleRatioMultiplier.y)+"px"):(f=Math.floor(f*ig.sizeHandler.sizeRatio.x)+"px",j=Math.floor(j*ig.sizeHandler.sizeRatio.y)+"px",n=Math.floor(n*ig.sizeHandler.sizeRatio.x)+"px",m=Math.floor(m*ig.sizeHandler.sizeRatio.y)+"px")):(g=u.left,
u=u.top,f=Math.floor(g+f*d)+"px",j=Math.floor(u+j*d)+"px",n=Math.floor(n*d)+"px",m=Math.floor(m*d)+"px");
ig.domHandler.css(e,{
"float":"left",position:"absolute",left:f,top:j,width:n,height:m,"z-index":3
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
var j=ig.domHandler.getElementById("#canvas"),j=ig.domHandler.getOffsets(j),n=j.left,m=j.top;
console.log(j.left);
ig.sizeHandler.disableStretchToFitOnMobileFlag?(j=Math.floor(n+this.pos.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px",m=Math.floor(m+this.pos.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px",n=Math.floor(this.size.x*ig.sizeHandler.scaleRatioMultiplier.x)+
"px",c=Math.floor(this.size.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px"):(j=Math.floor(this.pos.x*ig.sizeHandler.sizeRatio.x)+"px",m=Math.floor(this.pos.y*ig.sizeHandler.sizeRatio.y)+"px",n=Math.floor(this.size.x*ig.sizeHandler.sizeRatio.x)+"px",c=Math.floor(this.size.y*ig.sizeHandler.sizeRatio.y)+"px")
}else j=ig.domHandler.getElementById("#canvas"),j=ig.domHandler.getOffsets(j),n=j.left,m=j.top,ig.sizeHandler.enableStretchToFitOnDesktopFlag?(j=Math.floor(n+this.pos.x*ig.sizeHandler.sizeRatio.x)+
"px",m=Math.floor(m+this.pos.y*ig.sizeHandler.sizeRatio.y)+"px",n=Math.floor(this.size.x*ig.sizeHandler.sizeRatio.x)+"px",c=Math.floor(this.size.y*ig.sizeHandler.sizeRatio.y)+"px"):(j=Math.floor(n+this.pos.x*c)+"px",m=Math.floor(m+this.pos.y*c)+"px",n=Math.floor(this.size.x*c)+"px",c=Math.floor(this.size.y*c)+"px");
ig.domHandler.css(d,{
"float":"left",position:"absolute",left:j,top:m,width:n,height:c,"z-index":3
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
for(var d=Array(b||0),j=0;
j<b;
++j)d[j]=0;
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
}function j(){
j.b2ContactPoint.apply(this,arguments)
}function n(){
n.b2Distance.apply(this,arguments)
}function m(){
m.b2DistanceInput.apply(this,
arguments)
}function g(){
g.b2DistanceOutput.apply(this,arguments)
}function u(){
u.b2DistanceProxy.apply(this,arguments)
}function z(){
z.b2DynamicTree.apply(this,arguments);
this.constructor===z&&this.b2DynamicTree.apply(this,arguments)
}function B(){
B.b2DynamicTreeBroadPhase.apply(this,arguments)
}function A(){
A.b2DynamicTreeNode.apply(this,arguments)
}function y(){
y.b2DynamicTreePair.apply(this,arguments)
}function C(){
C.b2Manifold.apply(this,arguments);
this.constructor===C&&this.b2Manifold.apply(this,arguments)
}
function E(){
E.b2ManifoldPoint.apply(this,arguments);
this.constructor===E&&this.b2ManifoldPoint.apply(this,arguments)
}function t(){
t.b2Point.apply(this,arguments)
}function G(){
G.b2RayCastInput.apply(this,arguments);
this.constructor===G&&this.b2RayCastInput.apply(this,arguments)
}function I(){
I.b2RayCastOutput.apply(this,arguments)
}function O(){
O.b2Segment.apply(this,arguments)
}function K(){
K.b2SeparationFunction.apply(this,arguments)
}function R(){
R.b2Simplex.apply(this,arguments);
this.constructor===
R&&this.b2Simplex.apply(this,arguments)
}function H(){
H.b2SimplexCache.apply(this,arguments)
}function ea(){
ea.b2SimplexVertex.apply(this,arguments)
}function L(){
L.b2TimeOfImpact.apply(this,arguments)
}function P(){
P.b2TOIInput.apply(this,arguments)
}function aa(){
aa.b2WorldManifold.apply(this,arguments);
this.constructor===aa&&this.b2WorldManifold.apply(this,arguments)
}function V(){
V.ClipVertex.apply(this,arguments)
}function s(){
s.Features.apply(this,arguments)
}function x(){
x.b2CircleShape.apply(this,
arguments);
this.constructor===x&&this.b2CircleShape.apply(this,arguments)
}function F(){
F.b2EdgeChainDef.apply(this,arguments);
this.constructor===F&&this.b2EdgeChainDef.apply(this,arguments)
}function D(){
D.b2EdgeShape.apply(this,arguments);
this.constructor===D&&this.b2EdgeShape.apply(this,arguments)
}function N(){
N.b2MassData.apply(this,arguments)
}function U(){
U.b2PolygonShape.apply(this,arguments);
this.constructor===U&&this.b2PolygonShape.apply(this,arguments)
}function Q(){
Q.b2Shape.apply(this,arguments);

this.constructor===Q&&this.b2Shape.apply(this,arguments)
}function l(){
l.b2Color.apply(this,arguments);
this.constructor===l&&this.b2Color.apply(this,arguments)
}function q(){
q.b2Settings.apply(this,arguments)
}function J(){
J.b2Mat22.apply(this,arguments);
this.constructor===J&&this.b2Mat22.apply(this,arguments)
}function r(){
r.b2Mat33.apply(this,arguments);
this.constructor===r&&this.b2Mat33.apply(this,arguments)
}function M(){
M.b2Math.apply(this,arguments)
}function ba(){
ba.b2Sweep.apply(this,arguments)
}
function S(){
S.b2Transform.apply(this,arguments);
this.constructor===S&&this.b2Transform.apply(this,arguments)
}function va(){
va.b2Vec2.apply(this,arguments);
this.constructor===va&&this.b2Vec2.apply(this,arguments)
}function la(){
la.b2Vec3.apply(this,arguments);
this.constructor===la&&this.b2Vec3.apply(this,arguments)
}function Ja(){
Ja.b2Body.apply(this,arguments);
this.constructor===Ja&&this.b2Body.apply(this,arguments)
}function oa(){
oa.b2BodyDef.apply(this,arguments);
this.constructor===oa&&this.b2BodyDef.apply(this,
arguments)
}function Aa(){
Aa.b2ContactFilter.apply(this,arguments)
}function Y(){
Y.b2ContactImpulse.apply(this,arguments)
}function Db(){
Db.b2ContactListener.apply(this,arguments)
}function wa(){
wa.b2ContactManager.apply(this,arguments);
this.constructor===wa&&this.b2ContactManager.apply(this,arguments)
}function ab(){
ab.b2DebugDraw.apply(this,arguments);
this.constructor===ab&&this.b2DebugDraw.apply(this,arguments)
}function cb(){
cb.b2DestructionListener.apply(this,arguments)
}function Ia(){
Ia.b2FilterData.apply(this,
arguments)
}function Ka(){
Ka.b2Fixture.apply(this,arguments);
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
}function fa(){
fa.b2CircleContact.apply(this,
arguments)
}function p(){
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
}function xa(){
xa.b2ContactRegister.apply(this,
arguments)
}function eb(){
eb.b2ContactResult.apply(this,arguments)
}function ca(){
ca.b2ContactSolver.apply(this,arguments);
this.constructor===ca&&this.b2ContactSolver.apply(this,arguments)
}function hb(){
hb.b2EdgeAndCircleContact.apply(this,arguments)
}function ma(){
ma.b2NullContact.apply(this,arguments);
this.constructor===ma&&this.b2NullContact.apply(this,arguments)
}function pa(){
pa.b2PolyAndCircleContact.apply(this,arguments)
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
}function Ba(){
Ba.b2ConstantForceController.apply(this,arguments)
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
}function Da(){
Da.b2GearJoint.apply(this,arguments);
this.constructor===Da&&this.b2GearJoint.apply(this,arguments)
}function ga(){
ga.b2GearJointDef.apply(this,arguments);
this.constructor===ga&&this.b2GearJointDef.apply(this,arguments)
}function X(){
X.b2Jacobian.apply(this,arguments)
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
}function ua(){
ua.b2MouseJointDef.apply(this,arguments);
this.constructor===
ua&&this.b2MouseJointDef.apply(this,arguments)
}function Ea(){
Ea.b2PrismaticJoint.apply(this,arguments);
this.constructor===Ea&&this.b2PrismaticJoint.apply(this,arguments)
}function ta(){
ta.b2PrismaticJointDef.apply(this,arguments);
this.constructor===ta&&this.b2PrismaticJointDef.apply(this,arguments)
}function Z(){
Z.b2PulleyJoint.apply(this,arguments);
this.constructor===Z&&this.b2PulleyJoint.apply(this,arguments)
}function ka(){
ka.b2PulleyJointDef.apply(this,arguments);
this.constructor===ka&&this.b2PulleyJointDef.apply(this,
arguments)
}function ja(){
ja.b2RevoluteJoint.apply(this,arguments);
this.constructor===ja&&this.b2RevoluteJoint.apply(this,arguments)
}function ia(){
ia.b2RevoluteJointDef.apply(this,arguments);
this.constructor===ia&&this.b2RevoluteJointDef.apply(this,arguments)
}function ya(){
ya.b2WeldJoint.apply(this,arguments);
this.constructor===ya&&this.b2WeldJoint.apply(this,arguments)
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
Box2D.Collision.b2ContactPoint=j;
Box2D.Collision.b2Distance=n;
Box2D.Collision.b2DistanceInput=m;
Box2D.Collision.b2DistanceOutput=g;
Box2D.Collision.b2DistanceProxy=u;
Box2D.Collision.b2DynamicTree=z;
Box2D.Collision.b2DynamicTreeBroadPhase=B;
Box2D.Collision.b2DynamicTreeNode=A;
Box2D.Collision.b2DynamicTreePair=y;
Box2D.Collision.b2Manifold=
C;
Box2D.Collision.b2ManifoldPoint=E;
Box2D.Collision.b2Point=t;
Box2D.Collision.b2RayCastInput=G;
Box2D.Collision.b2RayCastOutput=I;
Box2D.Collision.b2Segment=O;
Box2D.Collision.b2SeparationFunction=K;
Box2D.Collision.b2Simplex=R;
Box2D.Collision.b2SimplexCache=H;
Box2D.Collision.b2SimplexVertex=ea;
Box2D.Collision.b2TimeOfImpact=L;
Box2D.Collision.b2TOIInput=P;
Box2D.Collision.b2WorldManifold=aa;
Box2D.Collision.ClipVertex=V;
Box2D.Collision.Features=s;
Box2D.Collision.Shapes.b2CircleShape=x;
Box2D.Collision.Shapes.b2EdgeChainDef=
F;
Box2D.Collision.Shapes.b2EdgeShape=D;
Box2D.Collision.Shapes.b2MassData=N;
Box2D.Collision.Shapes.b2PolygonShape=U;
Box2D.Collision.Shapes.b2Shape=Q;
Box2D.Common.b2internal="Box2D.Common.b2internal";
Box2D.Common.b2Color=l;
Box2D.Common.b2Settings=q;
Box2D.Common.Math.b2Mat22=J;
Box2D.Common.Math.b2Mat33=r;
Box2D.Common.Math.b2Math=M;
Box2D.Common.Math.b2Sweep=ba;
Box2D.Common.Math.b2Transform=S;
Box2D.Common.Math.b2Vec2=va;
Box2D.Common.Math.b2Vec3=la;
Box2D.Dynamics.b2Body=Ja;
Box2D.Dynamics.b2BodyDef=oa;
Box2D.Dynamics.b2ContactFilter=
Aa;
Box2D.Dynamics.b2ContactImpulse=Y;
Box2D.Dynamics.b2ContactListener=Db;
Box2D.Dynamics.b2ContactManager=wa;
Box2D.Dynamics.b2DebugDraw=ab;
Box2D.Dynamics.b2DestructionListener=cb;
Box2D.Dynamics.b2FilterData=Ia;
Box2D.Dynamics.b2Fixture=Ka;
Box2D.Dynamics.b2FixtureDef=db;
Box2D.Dynamics.b2Island=La;
Box2D.Dynamics.b2TimeStep=nb;
Box2D.Dynamics.b2World=ob;
Box2D.Dynamics.Contacts.b2CircleContact=fa;
Box2D.Dynamics.Contacts.b2Contact=p;
Box2D.Dynamics.Contacts.b2ContactConstraint=pb;
Box2D.Dynamics.Contacts.b2ContactConstraintPoint=
Eb;
Box2D.Dynamics.Contacts.b2ContactEdge=Fb;
Box2D.Dynamics.Contacts.b2ContactFactory=qb;
Box2D.Dynamics.Contacts.b2ContactRegister=xa;
Box2D.Dynamics.Contacts.b2ContactResult=eb;
Box2D.Dynamics.Contacts.b2ContactSolver=ca;
Box2D.Dynamics.Contacts.b2EdgeAndCircleContact=hb;
Box2D.Dynamics.Contacts.b2NullContact=ma;
Box2D.Dynamics.Contacts.b2PolyAndCircleContact=pa;
Box2D.Dynamics.Contacts.b2PolyAndEdgeContact=ib;
Box2D.Dynamics.Contacts.b2PolygonContact=sb;
Box2D.Dynamics.Contacts.b2PositionSolverManifold=
tb;
Box2D.Dynamics.Controllers.b2BuoyancyController=Ib;
Box2D.Dynamics.Controllers.b2ConstantAccelController=ub;
Box2D.Dynamics.Controllers.b2ConstantForceController=Ba;
Box2D.Dynamics.Controllers.b2Controller=fb;
Box2D.Dynamics.Controllers.b2ControllerEdge=vb;
Box2D.Dynamics.Controllers.b2GravityController=Ta;
Box2D.Dynamics.Controllers.b2TensorDampingController=Ua;
Box2D.Dynamics.Joints.b2DistanceJoint=Va;
Box2D.Dynamics.Joints.b2DistanceJointDef=Oa;
Box2D.Dynamics.Joints.b2FrictionJoint=Wa;
Box2D.Dynamics.Joints.b2FrictionJointDef=
Ya;
Box2D.Dynamics.Joints.b2GearJoint=Da;
Box2D.Dynamics.Joints.b2GearJointDef=ga;
Box2D.Dynamics.Joints.b2Jacobian=X;
Box2D.Dynamics.Joints.b2Joint=Qa;
Box2D.Dynamics.Joints.b2JointDef=jb;
Box2D.Dynamics.Joints.b2JointEdge=Na;
Box2D.Dynamics.Joints.b2LineJoint=Za;
Box2D.Dynamics.Joints.b2LineJointDef=gb;
Box2D.Dynamics.Joints.b2MouseJoint=Pa;
Box2D.Dynamics.Joints.b2MouseJointDef=ua;
Box2D.Dynamics.Joints.b2PrismaticJoint=Ea;
Box2D.Dynamics.Joints.b2PrismaticJointDef=ta;
Box2D.Dynamics.Joints.b2PulleyJoint=Z;

Box2D.Dynamics.Joints.b2PulleyJointDef=ka;
Box2D.Dynamics.Joints.b2RevoluteJoint=ja;
Box2D.Dynamics.Joints.b2RevoluteJointDef=ia;
Box2D.Dynamics.Joints.b2WeldJoint=ya;
Box2D.Dynamics.Joints.b2WeldJointDef=Ra
})();
Box2D.postDefs=[];

(function(){
var b=Box2D.Collision.Shapes.b2CircleShape,c=Box2D.Collision.Shapes.b2PolygonShape,d=Box2D.Collision.Shapes.b2Shape,e=Box2D.Common.b2Settings,f=Box2D.Common.Math.b2Math,j=Box2D.Common.Math.b2Sweep,n=Box2D.Common.Math.b2Transform,m=Box2D.Common.Math.b2Vec2,g=Box2D.Collision.b2AABB,u=Box2D.Collision.b2Bound,z=Box2D.Collision.b2BoundValues,B=Box2D.Collision.b2Collision,A=Box2D.Collision.b2ContactID,y=Box2D.Collision.b2ContactPoint,C=Box2D.Collision.b2Distance,E=Box2D.Collision.b2DistanceInput,
t=Box2D.Collision.b2DistanceOutput,G=Box2D.Collision.b2DistanceProxy,I=Box2D.Collision.b2DynamicTree,O=Box2D.Collision.b2DynamicTreeBroadPhase,K=Box2D.Collision.b2DynamicTreeNode,R=Box2D.Collision.b2DynamicTreePair,H=Box2D.Collision.b2Manifold,ea=Box2D.Collision.b2ManifoldPoint,L=Box2D.Collision.b2Point,P=Box2D.Collision.b2RayCastInput,aa=Box2D.Collision.b2RayCastOutput,V=Box2D.Collision.b2Segment,s=Box2D.Collision.b2SeparationFunction,x=Box2D.Collision.b2Simplex,F=Box2D.Collision.b2SimplexCache,
D=Box2D.Collision.b2SimplexVertex,N=Box2D.Collision.b2TimeOfImpact,U=Box2D.Collision.b2TOIInput,Q=Box2D.Collision.b2WorldManifold,l=Box2D.Collision.ClipVertex,q=Box2D.Collision.Features,J=Box2D.Collision.IBroadPhase;
g.b2AABB=function(){
this.lowerBound=new m;
this.upperBound=new m
};
g.prototype.IsValid=function(){
var b=this.upperBound.y-this.lowerBound.y;
return 0<=this.upperBound.x-this.lowerBound.x&&0<=b&&this.lowerBound.IsValid()&&this.upperBound.IsValid()
};
g.prototype.GetCenter=function(){
return new m((this.lowerBound.x+
this.upperBound.x)/2,(this.lowerBound.y+this.upperBound.y)/2)
};
g.prototype.GetExtents=function(){
return new m((this.upperBound.x-this.lowerBound.x)/2,(this.upperBound.y-this.lowerBound.y)/2)
};
g.prototype.Contains=function(b){
return this.lowerBound.x<=b.lowerBound.x&&this.lowerBound.y<=b.lowerBound.y&&b.upperBound.x<=this.upperBound.x&&b.upperBound.y<=this.upperBound.y
};
g.prototype.RayCast=function(b,c){
var d=-Number.MAX_VALUE,l=Number.MAX_VALUE,e=c.p1.x,f=c.p1.y,g=c.p2.x-c.p1.x,j=c.p2.y-c.p1.y,q=
Math.abs(j),s=b.normal,m=0,x=0,D=0;
if(Math.abs(g)<Number.MIN_VALUE){
if(e<this.lowerBound.x||this.upperBound.x<e)return!1
}else if(m=1/g,x=(this.lowerBound.x-e)*m,m*=this.upperBound.x-e,D=-1,x>m&&(D=x,x=m,m=D,D=1),x>d&&(s.x=D,s.y=0,d=x),l=Math.min(l,m),d>l)return!1;
if(q<Number.MIN_VALUE){
if(f<this.lowerBound.y||this.upperBound.y<f)return!1
}else if(m=1/j,x=(this.lowerBound.y-f)*m,m*=this.upperBound.y-f,D=-1,x>m&&(D=x,x=m,m=D,D=1),x>d&&(s.y=D,s.x=0,d=x),l=Math.min(l,m),d>l)return!1;
b.fraction=d;
return!0
};

g.prototype.TestOverlap=function(b){
var c=b.lowerBound.y-this.upperBound.y,d=this.lowerBound.y-b.upperBound.y;
return 0<b.lowerBound.x-this.upperBound.x||0<c||0<this.lowerBound.x-b.upperBound.x||0<d?!1:!0
};
g.Combine=function(b,c){
var d=new g;
d.Combine(b,c);
return d
};
g.prototype.Combine=function(b,c){
this.lowerBound.x=Math.min(b.lowerBound.x,c.lowerBound.x);
this.lowerBound.y=Math.min(b.lowerBound.y,c.lowerBound.y);
this.upperBound.x=Math.max(b.upperBound.x,c.upperBound.x);
this.upperBound.y=Math.max(b.upperBound.y,
c.upperBound.y)
};
u.b2Bound=function(){

};
u.prototype.IsLower=function(){
return 0==(this.value&1)
};
u.prototype.IsUpper=function(){
return 1==(this.value&1)
};
u.prototype.Swap=function(b){
var c=this.value,d=this.proxy,l=this.stabbingCount;
this.value=b.value;
this.proxy=b.proxy;
this.stabbingCount=b.stabbingCount;
b.value=c;
b.proxy=d;
b.stabbingCount=l
};
z.b2BoundValues=function(){

};
z.prototype.b2BoundValues=function(){
this.lowerValues=new Vector_a2j_Number;
this.lowerValues[0]=0;
this.lowerValues[1]=0;
this.upperValues=
new Vector_a2j_Number;
this.upperValues[0]=0;
this.upperValues[1]=0
};
B.b2Collision=function(){

};
B.ClipSegmentToLine=function(b,c,d,l){
void 0===l&&(l=0);
var e,f=0;
e=c[0];
var g=e.v;
e=c[1];
var j=e.v,q=d.x*g.x+d.y*g.y-l;
e=d.x*j.x+d.y*j.y-l;
0>=q&&b[f++].Set(c[0]);
0>=e&&b[f++].Set(c[1]);
0>q*e&&(d=q/(q-e),e=b[f],e=e.v,e.x=g.x+d*(j.x-g.x),e.y=g.y+d*(j.y-g.y),e=b[f],e.id=(0<q?c[0]:c[1]).id,++f);
return f
};
B.EdgeSeparation=function(b,c,d,l,e){
void 0===d&&(d=0);
parseInt(b.m_vertexCount);
var f=b.m_vertices;
b=b.m_normals;

var g=parseInt(l.m_vertexCount),j=l.m_vertices,q,s;
q=c.R;
s=b[d];
b=q.col1.x*s.x+q.col2.x*s.y;
l=q.col1.y*s.x+q.col2.y*s.y;
q=e.R;
var m=q.col1.x*b+q.col1.y*l;
q=q.col2.x*b+q.col2.y*l;
for(var x=0,D=Number.MAX_VALUE,J=0;
J<g;
++J)s=j[J],s=s.x*m+s.y*q,s<D&&(D=s,x=J);
s=f[d];
q=c.R;
d=c.position.x+(q.col1.x*s.x+q.col2.x*s.y);
c=c.position.y+(q.col1.y*s.x+q.col2.y*s.y);
s=j[x];
q=e.R;
f=e.position.x+(q.col1.x*s.x+q.col2.x*s.y);
e=e.position.y+(q.col1.y*s.x+q.col2.y*s.y);
return(f-d)*b+(e-c)*l
};
B.FindMaxSeparation=function(b,
c,d,l,e){
var f=parseInt(c.m_vertexCount),g=c.m_normals,q,s;
s=e.R;
q=l.m_centroid;
var j=e.position.x+(s.col1.x*q.x+s.col2.x*q.y),m=e.position.y+(s.col1.y*q.x+s.col2.y*q.y);
s=d.R;
q=c.m_centroid;
j-=d.position.x+(s.col1.x*q.x+s.col2.x*q.y);
m-=d.position.y+(s.col1.y*q.x+s.col2.y*q.y);
s=j*d.R.col1.x+m*d.R.col1.y;
for(var m=j*d.R.col2.x+m*d.R.col2.y,j=0,x=-Number.MAX_VALUE,D=0;
D<f;
++D)q=g[D],q=q.x*s+q.y*m,q>x&&(x=q,j=D);
g=B.EdgeSeparation(c,d,j,l,e);
q=parseInt(0<=j-1?j-1:f-1);
s=B.EdgeSeparation(c,d,q,l,e);

var m=parseInt(j+1<f?j+1:0),x=B.EdgeSeparation(c,d,m,l,e),J=0,t=0;
if(s>g&&s>x)t=-1,D=q,J=s;
else if(x>g)t=1,D=m,J=x;
else return b[0]=j,g;
for(;
)if(j=-1==t?0<=D-1?D-1:f-1:D+1<f?D+1:0,g=B.EdgeSeparation(c,d,j,l,e),g>J)D=j,J=g;
else break;
b[0]=D;
return J
};
B.FindIncidentEdge=function(b,c,d,l,e,f){
void 0===l&&(l=0);
parseInt(c.m_vertexCount);
var g=c.m_normals,q=parseInt(e.m_vertexCount);
c=e.m_vertices;
e=e.m_normals;
var s;
s=d.R;
d=g[l];
var g=s.col1.x*d.x+s.col2.x*d.y,j=s.col1.y*d.x+s.col2.y*d.y;
s=f.R;
d=s.col1.x*
g+s.col1.y*j;
j=s.col2.x*g+s.col2.y*j;
g=d;
s=0;
for(var m=Number.MAX_VALUE,x=0;
x<q;
++x)d=e[x],d=g*d.x+j*d.y,d<m&&(m=d,s=x);
e=parseInt(s);
g=parseInt(e+1<q?e+1:0);
q=b[0];
d=c[e];
s=f.R;
q.v.x=f.position.x+(s.col1.x*d.x+s.col2.x*d.y);
q.v.y=f.position.y+(s.col1.y*d.x+s.col2.y*d.y);
q.id.features.referenceEdge=l;
q.id.features.incidentEdge=e;
q.id.features.incidentVertex=0;
q=b[1];
d=c[g];
s=f.R;
q.v.x=f.position.x+(s.col1.x*d.x+s.col2.x*d.y);
q.v.y=f.position.y+(s.col1.y*d.x+s.col2.y*d.y);
q.id.features.referenceEdge=
l;
q.id.features.incidentEdge=g;
q.id.features.incidentVertex=1
};
B.MakeClipPointVector=function(){
var b=new Vector(2);
b[0]=new l;
b[1]=new l;
return b
};
B.CollidePolygons=function(b,c,d,l,f){
var g;
b.m_pointCount=0;
var q=c.m_radius+l.m_radius;
B.s_edgeAO[0]=0;
var s=B.FindMaxSeparation(B.s_edgeAO,c,d,l,f);
g=B.s_edgeAO[0];
if(!(s>q)){
var j;
B.s_edgeBO[0]=0;
var m=B.FindMaxSeparation(B.s_edgeBO,l,f,c,d);
j=B.s_edgeBO[0];
if(!(m>q)){
var x=0,D=0;
m>0.98*s+0.001?(s=l,l=c,c=f,x=j,b.m_type=H.e_faceB,D=1):(s=c,c=d,d=f,
x=g,b.m_type=H.e_faceA,D=0);
g=B.s_incidentEdge;
B.FindIncidentEdge(g,s,c,x,l,d);
j=parseInt(s.m_vertexCount);
f=s.m_vertices;
var s=f[x],J;
J=x+1<j?f[parseInt(x+1)]:f[0];
x=B.s_localTangent;
x.Set(J.x-s.x,J.y-s.y);
x.Normalize();
f=B.s_localNormal;
f.x=x.y;
f.y=-x.x;
l=B.s_planePoint;
l.Set(0.5*(s.x+J.x),0.5*(s.y+J.y));
m=B.s_tangent;
j=c.R;
m.x=j.col1.x*x.x+j.col2.x*x.y;
m.y=j.col1.y*x.x+j.col2.y*x.y;
var t=B.s_tangent2;
t.x=-m.x;
t.y=-m.y;
x=B.s_normal;
x.x=m.y;
x.y=-m.x;
var F=B.s_v11,n=B.s_v12;
F.x=c.position.x+(j.col1.x*
s.x+j.col2.x*s.y);
F.y=c.position.y+(j.col1.y*s.x+j.col2.y*s.y);
n.x=c.position.x+(j.col1.x*J.x+j.col2.x*J.y);
n.y=c.position.y+(j.col1.y*J.x+j.col2.y*J.y);
c=x.x*F.x+x.y*F.y;
j=m.x*n.x+m.y*n.y+q;
J=B.s_clipPoints1;
s=B.s_clipPoints2;
n=B.ClipSegmentToLine(J,g,t,-m.x*F.x-m.y*F.y+q);
if(!(2>n)&&(n=B.ClipSegmentToLine(s,J,m,j),!(2>n))){
b.m_localPlaneNormal.SetV(f);
b.m_localPoint.SetV(l);
for(l=f=0;
l<e.b2_maxManifoldPoints;
++l)g=s[l],x.x*g.v.x+x.y*g.v.y-c<=q&&(m=b.m_points[f],j=d.R,t=g.v.x-d.position.x,F=g.v.y-
d.position.y,m.m_localPoint.x=t*j.col1.x+F*j.col1.y,m.m_localPoint.y=t*j.col2.x+F*j.col2.y,m.m_id.Set(g.id),m.m_id.features.flip=D,++f);
b.m_pointCount=f
}
}
}
};
B.CollideCircles=function(b,c,d,l,e){
b.m_pointCount=0;
var f,g;
f=d.R;
g=c.m_p;
var s=d.position.x+(f.col1.x*g.x+f.col2.x*g.y);
d=d.position.y+(f.col1.y*g.x+f.col2.y*g.y);
f=e.R;
g=l.m_p;
s=e.position.x+(f.col1.x*g.x+f.col2.x*g.y)-s;
e=e.position.y+(f.col1.y*g.x+f.col2.y*g.y)-d;
f=c.m_radius+l.m_radius;
s*s+e*e>f*f||(b.m_type=H.e_circles,b.m_localPoint.SetV(c.m_p),
b.m_localPlaneNormal.SetZero(),b.m_pointCount=1,b.m_points[0].m_localPoint.SetV(l.m_p),b.m_points[0].m_id.key=0)
};
B.CollidePolygonAndCircle=function(b,c,d,l,e){
var f=b.m_pointCount=0,g=0,s,q;
q=e.R;
s=l.m_p;
var j=e.position.y+(q.col1.y*s.x+q.col2.y*s.y),f=e.position.x+(q.col1.x*s.x+q.col2.x*s.y)-d.position.x,g=j-d.position.y;
q=d.R;
d=f*q.col1.x+g*q.col1.y;
q=f*q.col2.x+g*q.col2.y;
var m=0,j=-Number.MAX_VALUE;
e=c.m_radius+l.m_radius;
var x=parseInt(c.m_vertexCount),D=c.m_vertices;
c=c.m_normals;
for(var J=
0;
J<x;
++J){
s=D[J];
f=d-s.x;
g=q-s.y;
s=c[J];
f=s.x*f+s.y*g;
if(f>e)return;
f>j&&(j=f,m=J)
}f=parseInt(m);
g=parseInt(f+1<x?f+1:0);
s=D[f];
D=D[g];
if(j<Number.MIN_VALUE)b.m_pointCount=1,b.m_type=H.e_faceA,b.m_localPlaneNormal.SetV(c[m]),b.m_localPoint.x=0.5*(s.x+D.x),b.m_localPoint.y=0.5*(s.y+D.y);
else if(j=(d-D.x)*(s.x-D.x)+(q-D.y)*(s.y-D.y),0>=(d-s.x)*(D.x-s.x)+(q-s.y)*(D.y-s.y)){
if((d-s.x)*(d-s.x)+(q-s.y)*(q-s.y)>e*e)return;
b.m_pointCount=1;
b.m_type=H.e_faceA;
b.m_localPlaneNormal.x=d-s.x;
b.m_localPlaneNormal.y=
q-s.y;
b.m_localPlaneNormal.Normalize();
b.m_localPoint.SetV(s)
}else if(0>=j){
if((d-D.x)*(d-D.x)+(q-D.y)*(q-D.y)>e*e)return;
b.m_pointCount=1;
b.m_type=H.e_faceA;
b.m_localPlaneNormal.x=d-D.x;
b.m_localPlaneNormal.y=q-D.y;
b.m_localPlaneNormal.Normalize();
b.m_localPoint.SetV(D)
}else{
m=0.5*(s.x+D.x);
s=0.5*(s.y+D.y);
j=(d-m)*c[f].x+(q-s)*c[f].y;
if(j>e)return;
b.m_pointCount=1;
b.m_type=H.e_faceA;
b.m_localPlaneNormal.x=c[f].x;
b.m_localPlaneNormal.y=c[f].y;
b.m_localPlaneNormal.Normalize();
b.m_localPoint.Set(m,
s)
}b.m_points[0].m_localPoint.SetV(l.m_p);
b.m_points[0].m_id.key=0
};
B.TestOverlap=function(b,c){
var d=c.lowerBound,l=b.upperBound,e=d.x-l.x,f=d.y-l.y,d=b.lowerBound,l=c.upperBound,g=d.y-l.y;
return 0<e||0<f||0<d.x-l.x||0<g?!1:!0
};
Box2D.postDefs.push(function(){
Box2D.Collision.b2Collision.s_incidentEdge=B.MakeClipPointVector();
Box2D.Collision.b2Collision.s_clipPoints1=B.MakeClipPointVector();
Box2D.Collision.b2Collision.s_clipPoints2=B.MakeClipPointVector();
Box2D.Collision.b2Collision.s_edgeAO=new Vector_a2j_Number(1);

Box2D.Collision.b2Collision.s_edgeBO=new Vector_a2j_Number(1);
Box2D.Collision.b2Collision.s_localTangent=new m;
Box2D.Collision.b2Collision.s_localNormal=new m;
Box2D.Collision.b2Collision.s_planePoint=new m;
Box2D.Collision.b2Collision.s_normal=new m;
Box2D.Collision.b2Collision.s_tangent=new m;
Box2D.Collision.b2Collision.s_tangent2=new m;
Box2D.Collision.b2Collision.s_v11=new m;
Box2D.Collision.b2Collision.s_v12=new m;
Box2D.Collision.b2Collision.b2CollidePolyTempVec=new m;
Box2D.Collision.b2Collision.b2_nullFeature=
255
});
A.b2ContactID=function(){
this.features=new q
};
A.prototype.b2ContactID=function(){
this.features._m_id=this
};
A.prototype.Set=function(b){
this.key=b._key
};
A.prototype.Copy=function(){
var b=new A;
b.key=this.key;
return b
};
Object.defineProperty(A.prototype,"key",{
enumerable:!1,configurable:!0,get:function(){
return this._key
}
});
Object.defineProperty(A.prototype,"key",{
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
y.b2ContactPoint=function(){
this.position=new m;
this.velocity=new m;
this.normal=new m;
this.id=new A
};
C.b2Distance=function(){

};
C.Distance=function(b,c,d){
++C.b2_gjkCalls;
var l=d.proxyA,g=d.proxyB,s=d.transformA,q=d.transformB,j=C.s_simplex;
j.ReadCache(c,l,s,g,q);
var x=j.m_vertices,D=C.s_saveA,J=C.s_saveB,t=0;
j.GetClosestPoint().LengthSquared();
for(var F=0,n,Q=0;
20>
Q;
){
t=j.m_count;
for(F=0;
F<t;
F++)D[F]=x[F].indexA,J[F]=x[F].indexB;
switch(j.m_count){
case 1:break;
case 2:j.Solve2();
break;
case 3:j.Solve3();
break;
default:e.b2Assert(!1)
}if(3==j.m_count)break;
n=j.GetClosestPoint();
n.LengthSquared();
F=j.GetSearchDirection();
if(F.LengthSquared()<Number.MIN_VALUE*Number.MIN_VALUE)break;
n=x[j.m_count];
n.indexA=l.GetSupport(f.MulTMV(s.R,F.GetNegative()));
n.wA=f.MulX(s,l.GetVertex(n.indexA));
n.indexB=g.GetSupport(f.MulTMV(q.R,F));
n.wB=f.MulX(q,g.GetVertex(n.indexB));
n.w=
f.SubtractVV(n.wB,n.wA);
++Q;
++C.b2_gjkIters;
for(var N=!1,F=0;
F<t;
F++)if(n.indexA==D[F]&&n.indexB==J[F]){
N=!0;
break
}if(N)break;
++j.m_count
}C.b2_gjkMaxIters=f.Max(C.b2_gjkMaxIters,Q);
j.GetWitnessPoints(b.pointA,b.pointB);
b.distance=f.SubtractVV(b.pointA,b.pointB).Length();
b.iterations=Q;
j.WriteCache(c);
d.useRadii&&(c=l.m_radius,g=g.m_radius,b.distance>c+g&&b.distance>Number.MIN_VALUE?(b.distance-=c+g,d=f.SubtractVV(b.pointB,b.pointA),d.Normalize(),b.pointA.x+=c*d.x,b.pointA.y+=c*d.y,b.pointB.x-=g*d.x,
b.pointB.y-=g*d.y):(n=new m,n.x=0.5*(b.pointA.x+b.pointB.x),n.y=0.5*(b.pointA.y+b.pointB.y),b.pointA.x=b.pointB.x=n.x,b.pointA.y=b.pointB.y=n.y,b.distance=0))
};
Box2D.postDefs.push(function(){
Box2D.Collision.b2Distance.s_simplex=new x;
Box2D.Collision.b2Distance.s_saveA=new Vector_a2j_Number(3);
Box2D.Collision.b2Distance.s_saveB=new Vector_a2j_Number(3)
});
E.b2DistanceInput=function(){

};
t.b2DistanceOutput=function(){
this.pointA=new m;
this.pointB=new m
};
G.b2DistanceProxy=function(){

};
G.prototype.Set=
function(l){
switch(l.GetType()){
case d.e_circleShape:l=l instanceof b?l:null;
this.m_vertices=new Vector(1,!0);
this.m_vertices[0]=l.m_p;
this.m_count=1;
this.m_radius=l.m_radius;
break;
case d.e_polygonShape:l=l instanceof c?l:null;
this.m_vertices=l.m_vertices;
this.m_count=l.m_vertexCount;
this.m_radius=l.m_radius;
break;
default:e.b2Assert(!1)
}
};
G.prototype.GetSupport=function(b){
for(var c=0,d=this.m_vertices[0].x*b.x+this.m_vertices[0].y*b.y,l=1;
l<this.m_count;
++l){
var e=this.m_vertices[l].x*b.x+this.m_vertices[l].y*
b.y;
e>d&&(c=l,d=e)
}return c
};
G.prototype.GetSupportVertex=function(b){
for(var c=0,d=this.m_vertices[0].x*b.x+this.m_vertices[0].y*b.y,l=1;
l<this.m_count;
++l){
var e=this.m_vertices[l].x*b.x+this.m_vertices[l].y*b.y;
e>d&&(c=l,d=e)
}return this.m_vertices[c]
};
G.prototype.GetVertexCount=function(){
return this.m_count
};
G.prototype.GetVertex=function(b){
void 0===b&&(b=0);
e.b2Assert(0<=b&&b<this.m_count);
return this.m_vertices[b]
};
I.b2DynamicTree=function(){

};
I.prototype.b2DynamicTree=function(){
this.m_freeList=
this.m_root=null;
this.m_insertionCount=this.m_path=0
};
I.prototype.CreateProxy=function(b,c){
var d=this.AllocateNode(),l=e.b2_aabbExtension,f=e.b2_aabbExtension;
d.aabb.lowerBound.x=b.lowerBound.x-l;
d.aabb.lowerBound.y=b.lowerBound.y-f;
d.aabb.upperBound.x=b.upperBound.x+l;
d.aabb.upperBound.y=b.upperBound.y+f;
d.userData=c;
this.InsertLeaf(d);
return d
};
I.prototype.DestroyProxy=function(b){
this.RemoveLeaf(b);
this.FreeNode(b)
};
I.prototype.MoveProxy=function(b,c,d){
e.b2Assert(b.IsLeaf());
if(b.aabb.Contains(c))return!1;

this.RemoveLeaf(b);
var l=e.b2_aabbExtension+e.b2_aabbMultiplier*(0<d.x?d.x:-d.x);
d=e.b2_aabbExtension+e.b2_aabbMultiplier*(0<d.y?d.y:-d.y);
b.aabb.lowerBound.x=c.lowerBound.x-l;
b.aabb.lowerBound.y=c.lowerBound.y-d;
b.aabb.upperBound.x=c.upperBound.x+l;
b.aabb.upperBound.y=c.upperBound.y+d;
this.InsertLeaf(b);
return!0
};
I.prototype.Rebalance=function(b){
void 0===b&&(b=0);
if(null!=this.m_root)for(var c=0;
c<b;
c++){
for(var d=this.m_root,l=0;
!1==d.IsLeaf();
)d=this.m_path>>l&1?d.child2:d.child1,l=l+1&31;
++this.m_path;

this.RemoveLeaf(d);
this.InsertLeaf(d)
}
};
I.prototype.GetFatAABB=function(b){
return b.aabb
};
I.prototype.GetUserData=function(b){
return b.userData
};
I.prototype.Query=function(b,c){
if(null!=this.m_root){
var d=new Vector,l=0;
for(d[l++]=this.m_root;
0<l;
){
var e=d[--l];
if(e.aabb.TestOverlap(c))if(e.IsLeaf()){
if(!b(e))break
}else d[l++]=e.child1,d[l++]=e.child2
}
}
};
I.prototype.RayCast=function(b,c){
if(null!=this.m_root){
var d=c.p1,l=c.p2,e=f.SubtractVV(d,l);
e.Normalize();
var e=f.CrossFV(1,e),s=f.AbsV(e),q=c.maxFraction,
j=new g,m=0,x=0,m=d.x+q*(l.x-d.x),x=d.y+q*(l.y-d.y);
j.lowerBound.x=Math.min(d.x,m);
j.lowerBound.y=Math.min(d.y,x);
j.upperBound.x=Math.max(d.x,m);
j.upperBound.y=Math.max(d.y,x);
var D=new Vector,J=0;
for(D[J++]=this.m_root;
0<J;
)if(q=D[--J],!1!=q.aabb.TestOverlap(j)&&(m=q.aabb.GetCenter(),x=q.aabb.GetExtents(),!(0<Math.abs(e.x*(d.x-m.x)+e.y*(d.y-m.y))-s.x*x.x-s.y*x.y)))if(q.IsLeaf()){
m=new P;
m.p1=c.p1;
m.p2=c.p2;
m.maxFraction=c.maxFraction;
q=b(m,q);
if(0==q)break;
0<q&&(m=d.x+q*(l.x-d.x),x=d.y+q*(l.y-d.y),
j.lowerBound.x=Math.min(d.x,m),j.lowerBound.y=Math.min(d.y,x),j.upperBound.x=Math.max(d.x,m),j.upperBound.y=Math.max(d.y,x))
}else D[J++]=q.child1,D[J++]=q.child2
}
};
I.prototype.AllocateNode=function(){
if(this.m_freeList){
var b=this.m_freeList;
this.m_freeList=b.parent;
b.parent=null;
b.child1=null;
b.child2=null;
return b
}return new K
};
I.prototype.FreeNode=function(b){
b.parent=this.m_freeList;
this.m_freeList=b
};
I.prototype.InsertLeaf=function(b){
++this.m_insertionCount;
if(null==this.m_root)this.m_root=
b,this.m_root.parent=null;
else{
var c=b.aabb.GetCenter(),d=this.m_root;
if(!1==d.IsLeaf()){
do var l=d.child1,d=d.child2,d=Math.abs((l.aabb.lowerBound.x+l.aabb.upperBound.x)/2-c.x)+Math.abs((l.aabb.lowerBound.y+l.aabb.upperBound.y)/2-c.y)<Math.abs((d.aabb.lowerBound.x+d.aabb.upperBound.x)/2-c.x)+Math.abs((d.aabb.lowerBound.y+d.aabb.upperBound.y)/2-c.y)?l:d;
while(!1==d.IsLeaf())
}c=d.parent;
l=this.AllocateNode();
l.parent=c;
l.userData=null;
l.aabb.Combine(b.aabb,d.aabb);
if(c){
d.parent.child1==d?c.child1=
l:c.child2=l;
l.child1=d;
l.child2=b;
d.parent=l;
b.parent=l;
do{
if(c.aabb.Contains(l.aabb))break;
c.aabb.Combine(c.child1.aabb,c.child2.aabb);
l=c;
c=c.parent
}while(c)
}else l.child1=d,l.child2=b,d.parent=l,this.m_root=b.parent=l
}
};
I.prototype.RemoveLeaf=function(b){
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
d.aabb=g.Combine(d.child1.aabb,d.child2.aabb);
if(c.Contains(d.aabb))break;

d=d.parent
}
}else this.m_root=b,b.parent=null,this.FreeNode(c)
}
};
O.b2DynamicTreeBroadPhase=function(){
this.m_tree=new I;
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
var d=this.m_tree.GetFatAABB(b),l=this.m_tree.GetFatAABB(c);
return d.TestOverlap(l)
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
for(var c=this,d=c.m_pairCount=0,l,d=0;
d<c.m_moveBuffer.length;
++d){
l=c.m_moveBuffer[d];
var e=c.m_tree.GetFatAABB(l);
c.m_tree.Query(function(b){
if(b==
l)return!0;
c.m_pairCount==c.m_pairBuffer.length&&(c.m_pairBuffer[c.m_pairCount]=new R);
var d=c.m_pairBuffer[c.m_pairCount];
d.proxyA=b<l?b:l;
d.proxyB=b>=l?b:l;
++c.m_pairCount;
return!0
},e)
}for(d=c.m_moveBuffer.length=0;
d<c.m_pairCount;
){
var e=c.m_pairBuffer[d],f=c.m_tree.GetUserData(e.proxyA),g=c.m_tree.GetUserData(e.proxyB);
b(f,g);
for(++d;
d<c.m_pairCount;
){
f=c.m_pairBuffer[d];
if(f.proxyA!=e.proxyA||f.proxyB!=e.proxyB)break;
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
O.__implements[J]=!0;
K.b2DynamicTreeNode=function(){
this.aabb=new g
};
K.prototype.IsLeaf=function(){
return null==
this.child1
};
R.b2DynamicTreePair=function(){

};
H.b2Manifold=function(){
this.m_pointCount=0
};
H.prototype.b2Manifold=function(){
this.m_points=new Vector(e.b2_maxManifoldPoints);
for(var b=0;
b<e.b2_maxManifoldPoints;
b++)this.m_points[b]=new ea;
this.m_localPlaneNormal=new m;
this.m_localPoint=new m
};
H.prototype.Reset=function(){
for(var b=0;
b<e.b2_maxManifoldPoints;
b++)(this.m_points[b]instanceof ea?this.m_points[b]:null).Reset();
this.m_localPlaneNormal.SetZero();
this.m_localPoint.SetZero();
this.m_pointCount=
this.m_type=0
};
H.prototype.Set=function(b){
this.m_pointCount=b.m_pointCount;
for(var c=0;
c<e.b2_maxManifoldPoints;
c++)(this.m_points[c]instanceof ea?this.m_points[c]:null).Set(b.m_points[c]);
this.m_localPlaneNormal.SetV(b.m_localPlaneNormal);
this.m_localPoint.SetV(b.m_localPoint);
this.m_type=b.m_type
};
H.prototype.Copy=function(){
var b=new H;
b.Set(this);
return b
};
Box2D.postDefs.push(function(){
Box2D.Collision.b2Manifold.e_circles=1;
Box2D.Collision.b2Manifold.e_faceA=2;
Box2D.Collision.b2Manifold.e_faceB=
4
});
ea.b2ManifoldPoint=function(){
this.m_localPoint=new m;
this.m_id=new A
};
ea.prototype.b2ManifoldPoint=function(){
this.Reset()
};
ea.prototype.Reset=function(){
this.m_localPoint.SetZero();
this.m_tangentImpulse=this.m_normalImpulse=0;
this.m_id.key=0
};
ea.prototype.Set=function(b){
this.m_localPoint.SetV(b.m_localPoint);
this.m_normalImpulse=b.m_normalImpulse;
this.m_tangentImpulse=b.m_tangentImpulse;
this.m_id.Set(b.m_id)
};
L.b2Point=function(){
this.p=new m
};
L.prototype.Support=function(){
return this.p
};

L.prototype.GetFirstVertex=function(){
return this.p
};
P.b2RayCastInput=function(){
this.p1=new m;
this.p2=new m
};
P.prototype.b2RayCastInput=function(b,c,d){
void 0===b&&(b=null);
void 0===c&&(c=null);
void 0===d&&(d=1);
b&&this.p1.SetV(b);
c&&this.p2.SetV(c);
this.maxFraction=d
};
aa.b2RayCastOutput=function(){
this.normal=new m
};
V.b2Segment=function(){
this.p1=new m;
this.p2=new m
};
V.prototype.TestSegment=function(b,c,d,l){
void 0===l&&(l=0);
var e=d.p1,f=d.p2.x-e.x,g=d.p2.y-e.y;
d=this.p2.y-this.p1.y;
var s=-(this.p2.x-
this.p1.x),q=100*Number.MIN_VALUE,j=-(f*d+g*s);
if(j>q){
var m=e.x-this.p1.x,x=e.y-this.p1.y,e=m*d+x*s;
if(0<=e&&e<=l*j&&(l=-f*x+g*m,-q*j<=l&&l<=j*(1+q)))return e/=j,l=Math.sqrt(d*d+s*s),b[0]=e,c.Set(d/l,s/l),!0
}return!1
};
V.prototype.Extend=function(b){
this.ExtendForward(b);
this.ExtendBackward(b)
};
V.prototype.ExtendForward=function(b){
var c=this.p2.x-this.p1.x,d=this.p2.y-this.p1.y;
b=Math.min(0<c?(b.upperBound.x-this.p1.x)/c:0>c?(b.lowerBound.x-this.p1.x)/c:Number.POSITIVE_INFINITY,0<d?(b.upperBound.y-
this.p1.y)/d:0>d?(b.lowerBound.y-this.p1.y)/d:Number.POSITIVE_INFINITY);
this.p2.x=this.p1.x+c*b;
this.p2.y=this.p1.y+d*b
};
V.prototype.ExtendBackward=function(b){
var c=-this.p2.x+this.p1.x,d=-this.p2.y+this.p1.y;
b=Math.min(0<c?(b.upperBound.x-this.p2.x)/c:0>c?(b.lowerBound.x-this.p2.x)/c:Number.POSITIVE_INFINITY,0<d?(b.upperBound.y-this.p2.y)/d:0>d?(b.lowerBound.y-this.p2.y)/d:Number.POSITIVE_INFINITY);
this.p1.x=this.p2.x+c*b;
this.p1.y=this.p2.y+d*b
};
s.b2SeparationFunction=function(){
this.m_localPoint=
new m;
this.m_axis=new m
};
s.prototype.Initialize=function(b,c,d,l,g){
this.m_proxyA=c;
this.m_proxyB=l;
var q=parseInt(b.count);
e.b2Assert(0<q&&3>q);
var j,x,D,J,t=0,F=0;
1==q?(this.m_type=s.e_points,j=this.m_proxyA.GetVertex(b.indexA[0]),x=this.m_proxyB.GetVertex(b.indexB[0]),q=j,b=d.R,c=d.position.x+(b.col1.x*q.x+b.col2.x*q.y),l=d.position.y+(b.col1.y*q.x+b.col2.y*q.y),q=x,b=g.R,D=g.position.x+(b.col1.x*q.x+b.col2.x*q.y),J=g.position.y+(b.col1.y*q.x+b.col2.y*q.y),this.m_axis.x=D-c,this.m_axis.y=J-l,this.m_axis.Normalize()):
(b.indexB[0]==b.indexB[1]?(this.m_type=s.e_faceA,c=this.m_proxyA.GetVertex(b.indexA[0]),l=this.m_proxyA.GetVertex(b.indexA[1]),x=this.m_proxyB.GetVertex(b.indexB[0]),this.m_localPoint.x=0.5*(c.x+l.x),this.m_localPoint.y=0.5*(c.y+l.y),this.m_axis=f.CrossVF(f.SubtractVV(l,c),1),this.m_axis.Normalize(),q=this.m_axis,b=d.R,t=b.col1.x*q.x+b.col2.x*q.y,F=b.col1.y*q.x+b.col2.y*q.y,q=this.m_localPoint,b=d.R,c=d.position.x+(b.col1.x*q.x+b.col2.x*q.y),l=d.position.y+(b.col1.y*q.x+b.col2.y*q.y),q=x,b=g.R,D=
g.position.x+(b.col1.x*q.x+b.col2.x*q.y),J=g.position.y+(b.col1.y*q.x+b.col2.y*q.y),t=(D-c)*t+(J-l)*F):b.indexA[0]==b.indexA[0]?(this.m_type=s.e_faceB,D=this.m_proxyB.GetVertex(b.indexB[0]),J=this.m_proxyB.GetVertex(b.indexB[1]),j=this.m_proxyA.GetVertex(b.indexA[0]),this.m_localPoint.x=0.5*(D.x+J.x),this.m_localPoint.y=0.5*(D.y+J.y),this.m_axis=f.CrossVF(f.SubtractVV(J,D),1),this.m_axis.Normalize(),q=this.m_axis,b=g.R,t=b.col1.x*q.x+b.col2.x*q.y,F=b.col1.y*q.x+b.col2.y*q.y,q=this.m_localPoint,b=
g.R,D=g.position.x+(b.col1.x*q.x+b.col2.x*q.y),J=g.position.y+(b.col1.y*q.x+b.col2.y*q.y),q=j,b=d.R,c=d.position.x+(b.col1.x*q.x+b.col2.x*q.y),l=d.position.y+(b.col1.y*q.x+b.col2.y*q.y),t=(c-D)*t+(l-J)*F):(c=this.m_proxyA.GetVertex(b.indexA[0]),l=this.m_proxyA.GetVertex(b.indexA[1]),D=this.m_proxyB.GetVertex(b.indexB[0]),J=this.m_proxyB.GetVertex(b.indexB[1]),f.MulX(d,j),j=f.MulMV(d.R,f.SubtractVV(l,c)),f.MulX(g,x),t=f.MulMV(g.R,f.SubtractVV(J,D)),g=j.x*j.x+j.y*j.y,x=t.x*t.x+t.y*t.y,b=f.SubtractVV(t,
j),d=j.x*b.x+j.y*b.y,b=t.x*b.x+t.y*b.y,j=j.x*t.x+j.y*t.y,F=g*x-j*j,t=0,0!=F&&(t=f.Clamp((j*b-d*x)/F,0,1)),0>(j*t+b)/x&&(t=f.Clamp((j-d)/g,0,1)),j=new m,j.x=c.x+t*(l.x-c.x),j.y=c.y+t*(l.y-c.y),x=new m,x.x=D.x+t*(J.x-D.x),x.y=D.y+t*(J.y-D.y),0==t||1==t?(this.m_type=s.e_faceB,this.m_axis=f.CrossVF(f.SubtractVV(J,D),1),this.m_axis.Normalize(),this.m_localPoint=x):(this.m_type=s.e_faceA,this.m_axis=f.CrossVF(f.SubtractVV(l,c),1),this.m_localPoint=j)),0>t&&this.m_axis.NegativeSelf())
};
s.prototype.Evaluate=
function(b,c){
var d,l,g=0;
switch(this.m_type){
case s.e_points:return d=f.MulTMV(b.R,this.m_axis),l=f.MulTMV(c.R,this.m_axis.GetNegative()),d=this.m_proxyA.GetSupportVertex(d),l=this.m_proxyB.GetSupportVertex(l),d=f.MulX(b,d),l=f.MulX(c,l),(l.x-d.x)*this.m_axis.x+(l.y-d.y)*this.m_axis.y;
case s.e_faceA:return g=f.MulMV(b.R,this.m_axis),d=f.MulX(b,this.m_localPoint),l=f.MulTMV(c.R,g.GetNegative()),l=this.m_proxyB.GetSupportVertex(l),l=f.MulX(c,l),(l.x-d.x)*g.x+(l.y-d.y)*g.y;
case s.e_faceB:return g=f.MulMV(c.R,
this.m_axis),l=f.MulX(c,this.m_localPoint),d=f.MulTMV(b.R,g.GetNegative()),d=this.m_proxyA.GetSupportVertex(d),d=f.MulX(b,d),(d.x-l.x)*g.x+(d.y-l.y)*g.y;
default:return e.b2Assert(!1),0
}
};
Box2D.postDefs.push(function(){
Box2D.Collision.b2SeparationFunction.e_points=1;
Box2D.Collision.b2SeparationFunction.e_faceA=2;
Box2D.Collision.b2SeparationFunction.e_faceB=4
});
x.b2Simplex=function(){
this.m_v1=new D;
this.m_v2=new D;
this.m_v3=new D;
this.m_vertices=new Vector(3)
};
x.prototype.b2Simplex=function(){
this.m_vertices[0]=
this.m_v1;
this.m_vertices[1]=this.m_v2;
this.m_vertices[2]=this.m_v3
};
x.prototype.ReadCache=function(b,c,d,l,g){
e.b2Assert(0<=b.count&&3>=b.count);
var q,s;
this.m_count=b.count;
for(var j=this.m_vertices,m=0;
m<this.m_count;
m++){
var x=j[m];
x.indexA=b.indexA[m];
x.indexB=b.indexB[m];
q=c.GetVertex(x.indexA);
s=l.GetVertex(x.indexB);
x.wA=f.MulX(d,q);
x.wB=f.MulX(g,s);
x.w=f.SubtractVV(x.wB,x.wA);
x.a=0
}if(1<this.m_count&&(b=b.metric,q=this.GetMetric(),q<0.5*b||2*b<q||q<Number.MIN_VALUE))this.m_count=0;
0==this.m_count&&
(x=j[0],x.indexA=0,x.indexB=0,q=c.GetVertex(0),s=l.GetVertex(0),x.wA=f.MulX(d,q),x.wB=f.MulX(g,s),x.w=f.SubtractVV(x.wB,x.wA),this.m_count=1)
};
x.prototype.WriteCache=function(b){
b.metric=this.GetMetric();
b.count=Box2D.parseUInt(this.m_count);
for(var c=this.m_vertices,d=0;
d<this.m_count;
d++)b.indexA[d]=Box2D.parseUInt(c[d].indexA),b.indexB[d]=Box2D.parseUInt(c[d].indexB)
};
x.prototype.GetSearchDirection=function(){
switch(this.m_count){
case 1:return this.m_v1.w.GetNegative();
case 2:var b=f.SubtractVV(this.m_v2.w,
this.m_v1.w);
return 0<f.CrossVV(b,this.m_v1.w.GetNegative())?f.CrossFV(1,b):f.CrossVF(b,1);
default:return e.b2Assert(!1),new m
}
};
x.prototype.GetClosestPoint=function(){
switch(this.m_count){
case 0:return e.b2Assert(!1),new m;
case 1:return this.m_v1.w;
case 2:return new m(this.m_v1.a*this.m_v1.w.x+this.m_v2.a*this.m_v2.w.x,this.m_v1.a*this.m_v1.w.y+this.m_v2.a*this.m_v2.w.y);
default:return e.b2Assert(!1),new m
}
};
x.prototype.GetWitnessPoints=function(b,c){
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

x.prototype.GetMetric=function(){
switch(this.m_count){
case 0:return e.b2Assert(!1),0;
case 1:return 0;
case 2:return f.SubtractVV(this.m_v1.w,this.m_v2.w).Length();
case 3:return f.CrossVV(f.SubtractVV(this.m_v2.w,this.m_v1.w),f.SubtractVV(this.m_v3.w,this.m_v1.w));
default:return e.b2Assert(!1),0
}
};
x.prototype.Solve2=function(){
var b=this.m_v1.w,c=this.m_v2.w,d=f.SubtractVV(c,b),b=-(b.x*d.x+b.y*d.y);
0>=b?this.m_count=this.m_v1.a=1:(c=c.x*d.x+c.y*d.y,0>=c?(this.m_count=this.m_v2.a=1,this.m_v1.Set(this.m_v2)):
(d=1/(c+b),this.m_v1.a=c*d,this.m_v2.a=b*d,this.m_count=2))
};
x.prototype.Solve3=function(){
var b=this.m_v1.w,c=this.m_v2.w,d=this.m_v3.w,l=f.SubtractVV(c,b),e=f.Dot(b,l),g=f.Dot(c,l),e=-e,q=f.SubtractVV(d,b),s=f.Dot(b,q),j=f.Dot(d,q),s=-s,m=f.SubtractVV(d,c),x=f.Dot(c,m),m=f.Dot(d,m),x=-x,q=f.CrossVV(l,q),l=q*f.CrossVV(c,d),d=q*f.CrossVV(d,b),b=q*f.CrossVV(b,c);
0>=e&&0>=s?this.m_count=this.m_v1.a=1:0<g&&0<e&&0>=b?(j=1/(g+e),this.m_v1.a=g*j,this.m_v2.a=e*j,this.m_count=2):0<j&&0<s&&0>=d?(g=1/(j+s),
this.m_v1.a=j*g,this.m_v3.a=s*g,this.m_count=2,this.m_v2.Set(this.m_v3)):0>=g&&0>=x?(this.m_count=this.m_v2.a=1,this.m_v1.Set(this.m_v2)):0>=j&&0>=m?(this.m_count=this.m_v3.a=1,this.m_v1.Set(this.m_v3)):0<m&&0<x&&0>=l?(g=1/(m+x),this.m_v2.a=m*g,this.m_v3.a=x*g,this.m_count=2,this.m_v1.Set(this.m_v3)):(g=1/(l+d+b),this.m_v1.a=l*g,this.m_v2.a=d*g,this.m_v3.a=b*g,this.m_count=3)
};
F.b2SimplexCache=function(){
this.indexA=new Vector_a2j_Number(3);
this.indexB=new Vector_a2j_Number(3)
};
D.b2SimplexVertex=
function(){

};
D.prototype.Set=function(b){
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
var c=b.proxyA,d=b.proxyB,l=b.sweepA,g=b.sweepB;
e.b2Assert(l.t0==g.t0);
e.b2Assert(1-l.t0>Number.MIN_VALUE);
var q=c.m_radius+d.m_radius;
b=b.tolerance;
var s=0,j=0,m=0;
N.s_cache.count=0;
for(N.s_distanceInput.useRadii=!1;
){
l.GetTransform(N.s_xfA,s);
g.GetTransform(N.s_xfB,s);
N.s_distanceInput.proxyA=
c;
N.s_distanceInput.proxyB=d;
N.s_distanceInput.transformA=N.s_xfA;
N.s_distanceInput.transformB=N.s_xfB;
C.Distance(N.s_distanceOutput,N.s_cache,N.s_distanceInput);
if(0>=N.s_distanceOutput.distance){
s=1;
break
}N.s_fcn.Initialize(N.s_cache,c,N.s_xfA,d,N.s_xfB);
var x=N.s_fcn.Evaluate(N.s_xfA,N.s_xfB);
if(0>=x){
s=1;
break
}0==j&&(m=x>q?f.Max(q-b,0.75*q):f.Max(x-b,0.02*q));
if(x-m<0.5*b){
if(0==j){
s=1;
break
}break
}var D=s,J=s,t=1;
l.GetTransform(N.s_xfA,t);
g.GetTransform(N.s_xfB,t);
var F=N.s_fcn.Evaluate(N.s_xfA,
N.s_xfB);
if(F>=m){
s=1;
break
}for(var n=0;
){
var Q=0,Q=n&1?J+(m-x)*(t-J)/(F-x):0.5*(J+t);
l.GetTransform(N.s_xfA,Q);
g.GetTransform(N.s_xfB,Q);
var U=N.s_fcn.Evaluate(N.s_xfA,N.s_xfB);
if(f.Abs(U-m)<0.025*b){
D=Q;
break
}U>m?(J=Q,x=U):(t=Q,F=U);
++n;
++N.b2_toiRootIters;
if(50==n)break
}N.b2_toiMaxRootIters=f.Max(N.b2_toiMaxRootIters,n);
if(D<(1+100*Number.MIN_VALUE)*s)break;
s=D;
j++;
++N.b2_toiIters;
if(1E3==j)break
}N.b2_toiMaxIters=f.Max(N.b2_toiMaxIters,j);
return s
};
Box2D.postDefs.push(function(){
Box2D.Collision.b2TimeOfImpact.b2_toiCalls=
0;
Box2D.Collision.b2TimeOfImpact.b2_toiIters=0;
Box2D.Collision.b2TimeOfImpact.b2_toiMaxIters=0;
Box2D.Collision.b2TimeOfImpact.b2_toiRootIters=0;
Box2D.Collision.b2TimeOfImpact.b2_toiMaxRootIters=0;
Box2D.Collision.b2TimeOfImpact.s_cache=new F;
Box2D.Collision.b2TimeOfImpact.s_distanceInput=new E;
Box2D.Collision.b2TimeOfImpact.s_xfA=new n;
Box2D.Collision.b2TimeOfImpact.s_xfB=new n;
Box2D.Collision.b2TimeOfImpact.s_fcn=new s;
Box2D.Collision.b2TimeOfImpact.s_distanceOutput=new t
});
U.b2TOIInput=function(){
this.proxyA=
new G;
this.proxyB=new G;
this.sweepA=new j;
this.sweepB=new j
};
Q.b2WorldManifold=function(){
this.m_normal=new m
};
Q.prototype.b2WorldManifold=function(){
this.m_points=new Vector(e.b2_maxManifoldPoints);
for(var b=0;
b<e.b2_maxManifoldPoints;
b++)this.m_points[b]=new m
};
Q.prototype.Initialize=function(b,c,d,l,e){
void 0===d&&(d=0);
void 0===e&&(e=0);
if(0!=b.m_pointCount){
var g=0,f,q,s=0,j=0,m=0,x=0,D=0;
switch(b.m_type){
case H.e_circles:q=c.R;
f=b.m_localPoint;
g=c.position.x+q.col1.x*f.x+q.col2.x*f.y;
c=c.position.y+
q.col1.y*f.x+q.col2.y*f.y;
q=l.R;
f=b.m_points[0].m_localPoint;
b=l.position.x+q.col1.x*f.x+q.col2.x*f.y;
l=l.position.y+q.col1.y*f.x+q.col2.y*f.y;
f=b-g;
q=l-c;
s=f*f+q*q;
s>Number.MIN_VALUE*Number.MIN_VALUE?(s=Math.sqrt(s),this.m_normal.x=f/s,this.m_normal.y=q/s):(this.m_normal.x=1,this.m_normal.y=0);
f=c+d*this.m_normal.y;
l-=e*this.m_normal.y;
this.m_points[0].x=0.5*(g+d*this.m_normal.x+(b-e*this.m_normal.x));
this.m_points[0].y=0.5*(f+l);
break;
case H.e_faceA:q=c.R;
f=b.m_localPlaneNormal;
s=q.col1.x*f.x+q.col2.x*
f.y;
j=q.col1.y*f.x+q.col2.y*f.y;
q=c.R;
f=b.m_localPoint;
m=c.position.x+q.col1.x*f.x+q.col2.x*f.y;
x=c.position.y+q.col1.y*f.x+q.col2.y*f.y;
this.m_normal.x=s;
this.m_normal.y=j;
for(g=0;
g<b.m_pointCount;
g++)q=l.R,f=b.m_points[g].m_localPoint,D=l.position.x+q.col1.x*f.x+q.col2.x*f.y,f=l.position.y+q.col1.y*f.x+q.col2.y*f.y,this.m_points[g].x=D+0.5*(d-(D-m)*s-(f-x)*j-e)*s,this.m_points[g].y=f+0.5*(d-(D-m)*s-(f-x)*j-e)*j;
break;
case H.e_faceB:q=l.R;
f=b.m_localPlaneNormal;
s=q.col1.x*f.x+q.col2.x*f.y;
j=q.col1.y*
f.x+q.col2.y*f.y;
q=l.R;
f=b.m_localPoint;
m=l.position.x+q.col1.x*f.x+q.col2.x*f.y;
x=l.position.y+q.col1.y*f.x+q.col2.y*f.y;
this.m_normal.x=-s;
this.m_normal.y=-j;
for(g=0;
g<b.m_pointCount;
g++)q=c.R,f=b.m_points[g].m_localPoint,D=c.position.x+q.col1.x*f.x+q.col2.x*f.y,f=c.position.y+q.col1.y*f.x+q.col2.y*f.y,this.m_points[g].x=D+0.5*(e-(D-m)*s-(f-x)*j-d)*s,this.m_points[g].y=f+0.5*(e-(D-m)*s-(f-x)*j-d)*j
}
}
};
l.ClipVertex=function(){
this.v=new m;
this.id=new A
};
l.prototype.Set=function(b){
this.v.SetV(b.v);

this.id.Set(b.id)
};
q.Features=function(){

};
Object.defineProperty(q.prototype,"referenceEdge",{
enumerable:!1,configurable:!0,get:function(){
return this._referenceEdge
}
});
Object.defineProperty(q.prototype,"referenceEdge",{
enumerable:!1,configurable:!0,set:function(b){
void 0===b&&(b=0);
this._referenceEdge=b;
this._m_id._key=this._m_id._key&4294967040|this._referenceEdge&255
}
});
Object.defineProperty(q.prototype,"incidentEdge",{
enumerable:!1,configurable:!0,get:function(){
return this._incidentEdge
}
});
Object.defineProperty(q.prototype,
"incidentEdge",{
enumerable:!1,configurable:!0,set:function(b){
void 0===b&&(b=0);
this._incidentEdge=b;
this._m_id._key=this._m_id._key&4294902015|this._incidentEdge<<8&65280
}
});
Object.defineProperty(q.prototype,"incidentVertex",{
enumerable:!1,configurable:!0,get:function(){
return this._incidentVertex
}
});
Object.defineProperty(q.prototype,"incidentVertex",{
enumerable:!1,configurable:!0,set:function(b){
void 0===b&&(b=0);
this._incidentVertex=b;
this._m_id._key=this._m_id._key&4278255615|this._incidentVertex<<
16&16711680
}
});
Object.defineProperty(q.prototype,"flip",{
enumerable:!1,configurable:!0,get:function(){
return this._flip
}
});
Object.defineProperty(q.prototype,"flip",{
enumerable:!1,configurable:!0,set:function(b){
void 0===b&&(b=0);
this._flip=b;
this._m_id._key=this._m_id._key&16777215|this._flip<<24&4278190080
}
})
})();

(function(){
var b=Box2D.Common.b2Settings,c=Box2D.Collision.Shapes.b2CircleShape,d=Box2D.Collision.Shapes.b2EdgeChainDef,e=Box2D.Collision.Shapes.b2EdgeShape,f=Box2D.Collision.Shapes.b2MassData,j=Box2D.Collision.Shapes.b2PolygonShape,n=Box2D.Collision.Shapes.b2Shape,m=Box2D.Common.Math.b2Mat22,g=Box2D.Common.Math.b2Math,u=Box2D.Common.Math.b2Transform,z=Box2D.Common.Math.b2Vec2,B=Box2D.Collision.b2Distance,A=Box2D.Collision.b2DistanceInput,y=Box2D.Collision.b2DistanceOutput,C=Box2D.Collision.b2DistanceProxy,
E=Box2D.Collision.b2SimplexCache;
Box2D.inherit(c,Box2D.Collision.Shapes.b2Shape);
c.prototype.__super=Box2D.Collision.Shapes.b2Shape.prototype;
c.b2CircleShape=function(){
Box2D.Collision.Shapes.b2Shape.b2Shape.apply(this,arguments);
this.m_p=new z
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
var e=c.p2.x-c.p1.x,g=c.p2.y-c.p1.y,j=f*e+d*g,m=e*e+g*g,n=j*j-m*(f*f+d*d-this.m_radius*this.m_radius);
if(0>n||m<Number.MIN_VALUE)return!1;
j=-(j+Math.sqrt(n));
return 0<=j&&j<=c.maxFraction*
m?(j/=m,b.fraction=j,b.normal.x=f+j*e,b.normal.y=d+j*g,b.normal.Normalize(),!0):!1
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
d=g.MulX(d,this.m_p);
var f=-(g.Dot(b,d)-c);
if(f<-this.m_radius+Number.MIN_VALUE)return 0;
if(f>this.m_radius)return e.SetV(d),Math.PI*this.m_radius*this.m_radius;
c=this.m_radius*this.m_radius;
var j=f*f,f=c*(Math.asin(f/this.m_radius)+Math.PI/2)+f*Math.sqrt(c-j);
c=-2/3*Math.pow(c-j,1.5)/f;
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
this.m_type=n.e_circleShape;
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
this.s_supportVec=new z;
this.m_v1=new z;
this.m_v2=new z;
this.m_coreV1=new z;
this.m_coreV2=new z;
this.m_normal=new z;
this.m_direction=new z;
this.m_cornerDir1=new z;
this.m_cornerDir2=new z
};
e.prototype.TestPoint=function(){
return!1
};
e.prototype.RayCast=function(b,c,d){
var e,f=c.p2.x-c.p1.x,g=c.p2.y-c.p1.y;
e=d.R;
var j=d.position.x+(e.col1.x*this.m_v1.x+e.col2.x*this.m_v1.y),
m=d.position.y+(e.col1.y*this.m_v1.x+e.col2.y*this.m_v1.y),n=d.position.y+(e.col1.y*this.m_v2.x+e.col2.y*this.m_v2.y)-m;
d=-(d.position.x+(e.col1.x*this.m_v2.x+e.col2.x*this.m_v2.y)-j);
e=100*Number.MIN_VALUE;
var u=-(f*n+g*d);
if(u>e){
var j=c.p1.x-j,y=c.p1.y-m,m=j*n+y*d;
if(0<=m&&m<=c.maxFraction*u&&(c=-f*y+g*j,-e*u<=c&&c<=u*(1+e)))return b.fraction=m/u,c=Math.sqrt(n*n+d*d),b.normal.x=n/c,b.normal.y=d/c,!0
}return!1
};
e.prototype.ComputeAABB=function(b,c){
var d=c.R,e=c.position.x+(d.col1.x*this.m_v1.x+
d.col2.x*this.m_v1.y),f=c.position.y+(d.col1.y*this.m_v1.x+d.col2.y*this.m_v1.y),g=c.position.x+(d.col1.x*this.m_v2.x+d.col2.x*this.m_v2.y),d=c.position.y+(d.col1.y*this.m_v2.x+d.col2.y*this.m_v2.y);
e<g?(b.lowerBound.x=e,b.upperBound.x=g):(b.lowerBound.x=g,b.upperBound.x=e);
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
new z(b.x*c,b.y*c),j=g.MulX(d,this.m_v1);
d=g.MulX(d,this.m_v2);
var m=g.Dot(b,j)-c;
b=g.Dot(b,d)-c;
if(0<m){
if(0<b)return 0;
j.x=-b/(m-b)*j.x+m/(m-b)*d.x;
j.y=-b/(m-b)*j.y+m/(m-b)*d.y
}else 0<b&&(d.x=-b/(m-b)*j.x+m/(m-b)*d.x,d.y=-b/(m-b)*j.y+m/(m-b)*d.y);
e.x=(f.x+j.x+d.x)/3;
e.y=(f.y+j.y+d.y)/3;
return 0.5*((j.x-f.x)*(d.y-f.y)-(j.y-f.y)*(d.x-f.x))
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
return new z(b.position.x+(c.col1.x*this.m_coreV1.x+c.col2.x*this.m_coreV1.y),b.position.y+(c.col1.y*this.m_coreV1.x+c.col2.y*this.m_coreV1.y))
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
var e=b.R,f=b.position.x+(e.col1.x*this.m_coreV1.x+e.col2.x*this.m_coreV1.y),g=b.position.y+(e.col1.y*this.m_coreV1.x+
e.col2.y*this.m_coreV1.y),j=b.position.x+(e.col1.x*this.m_coreV2.x+e.col2.x*this.m_coreV2.y);
b=b.position.y+(e.col1.y*this.m_coreV2.x+e.col2.y*this.m_coreV2.y);
f*c+g*d>j*c+b*d?(this.s_supportVec.x=f,this.s_supportVec.y=g):(this.s_supportVec.x=j,this.s_supportVec.y=b);
return this.s_supportVec
};
e.prototype.b2EdgeShape=function(c,d){
this.__super.b2Shape.call(this);
this.m_type=n.e_edgeShape;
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
this.center=new z(0,0);
this.I=0
};
Box2D.inherit(j,Box2D.Collision.Shapes.b2Shape);
j.prototype.__super=Box2D.Collision.Shapes.b2Shape.prototype;
j.b2PolygonShape=function(){
Box2D.Collision.Shapes.b2Shape.b2Shape.apply(this,arguments)
};
j.prototype.Copy=
function(){
var b=new j;
b.Set(this);
return b
};
j.prototype.Set=function(b){
this.__super.Set.call(this,b);
if(Box2D.is(b,j)){
b=b instanceof j?b:null;
this.m_centroid.SetV(b.m_centroid);
this.m_vertexCount=b.m_vertexCount;
this.Reserve(this.m_vertexCount);
for(var c=0;
c<this.m_vertexCount;
c++)this.m_vertices[c].SetV(b.m_vertices[c]),this.m_normals[c].SetV(b.m_normals[c])
}
};
j.prototype.SetAsArray=function(b,c){
void 0===c&&(c=0);
for(var d=new Vector,e=0,f,e=0;
e<b.length;
++e)f=b[e],d.push(f);
this.SetAsVector(d,
c)
};
j.AsArray=function(b,c){
void 0===c&&(c=0);
var d=new j;
d.SetAsArray(b,c);
return d
};
j.prototype.SetAsVector=function(c,d){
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
var f=parseInt(e),m=parseInt(e+1<this.m_vertexCount?e+1:0),f=g.SubtractVV(this.m_vertices[m],this.m_vertices[f]);
b.b2Assert(f.LengthSquared()>Number.MIN_VALUE);
this.m_normals[e].SetV(g.CrossVF(f,
1));
this.m_normals[e].Normalize()
}this.m_centroid=j.ComputeCentroid(this.m_vertices,this.m_vertexCount)
};
j.AsVector=function(b,c){
void 0===c&&(c=0);
var d=new j;
d.SetAsVector(b,c);
return d
};
j.prototype.SetAsBox=function(b,c){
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
j.AsBox=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
var d=new j;
d.SetAsBox(b,c);
return d
};
j.prototype.SetAsOrientedBox=function(b,c,d,e){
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
b=new u;
b.position=d;
b.R.Set(e);
for(d=0;
d<this.m_vertexCount;
++d)this.m_vertices[d]=g.MulX(b,this.m_vertices[d]),this.m_normals[d]=g.MulMV(b.R,this.m_normals[d])
};
j.AsOrientedBox=function(b,c,d,e){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===d&&(d=null);
void 0===e&&(e=0);
var f=new j;
f.SetAsOrientedBox(b,c,d,e);
return f
};
j.prototype.SetAsEdge=function(b,c){
this.m_vertexCount=2;
this.Reserve(2);
this.m_vertices[0].SetV(b);
this.m_vertices[1].SetV(c);
this.m_centroid.x=0.5*(b.x+c.x);

this.m_centroid.y=0.5*(b.y+c.y);
this.m_normals[0]=g.CrossVF(g.SubtractVV(c,b),1);
this.m_normals[0].Normalize();
this.m_normals[1].x=-this.m_normals[0].x;
this.m_normals[1].y=-this.m_normals[0].y
};
j.AsEdge=function(b,c){
var d=new j;
d.SetAsEdge(b,c);
return d
};
j.prototype.TestPoint=function(b,c){
var d;
d=b.R;
for(var e=c.x-b.position.x,f=c.y-b.position.y,g=e*d.col1.x+f*d.col1.y,j=e*d.col2.x+f*d.col2.y,m=0;
m<this.m_vertexCount;
++m)if(d=this.m_vertices[m],e=g-d.x,f=j-d.y,d=this.m_normals[m],0<d.x*e+d.y*f)return!1;

return!0
};
j.prototype.RayCast=function(b,c,d){
var e=0,f=c.maxFraction,g=0,j=0,m,n,g=c.p1.x-d.position.x,j=c.p1.y-d.position.y;
m=d.R;
var u=g*m.col1.x+j*m.col1.y,y=g*m.col2.x+j*m.col2.y,g=c.p2.x-d.position.x,j=c.p2.y-d.position.y;
m=d.R;
c=g*m.col1.x+j*m.col1.y-u;
m=g*m.col2.x+j*m.col2.y-y;
for(var A=-1,s=0;
s<this.m_vertexCount;
++s){
n=this.m_vertices[s];
g=n.x-u;
j=n.y-y;
n=this.m_normals[s];
g=n.x*g+n.y*j;
j=n.x*c+n.y*m;
if(0==j){
if(0>g)return!1
}else 0>j&&g<e*j?(e=g/j,A=s):0<j&&g<f*j&&(f=g/j);
if(f<e-Number.MIN_VALUE)return!1
}return 0<=
A?(b.fraction=e,m=d.R,n=this.m_normals[A],b.normal.x=m.col1.x*n.x+m.col2.x*n.y,b.normal.y=m.col1.y*n.x+m.col2.y*n.y,!0):!1
};
j.prototype.ComputeAABB=function(b,c){
for(var d=c.R,e=this.m_vertices[0],f=c.position.x+(d.col1.x*e.x+d.col2.x*e.y),g=c.position.y+(d.col1.y*e.x+d.col2.y*e.y),j=f,m=g,n=1;
n<this.m_vertexCount;
++n)var e=this.m_vertices[n],u=c.position.x+(d.col1.x*e.x+d.col2.x*e.y),e=c.position.y+(d.col1.y*e.x+d.col2.y*e.y),f=f<u?f:u,g=g<e?g:e,j=j>u?j:u,m=m>e?m:e;
b.lowerBound.x=f-this.m_radius;

b.lowerBound.y=g-this.m_radius;
b.upperBound.x=j+this.m_radius;
b.upperBound.y=m+this.m_radius
};
j.prototype.ComputeMass=function(b,c){
void 0===c&&(c=0);
if(2==this.m_vertexCount)b.center.x=0.5*(this.m_vertices[0].x+this.m_vertices[1].x),b.center.y=0.5*(this.m_vertices[0].y+this.m_vertices[1].y),b.mass=0,b.I=0;
else{
for(var d=0,e=0,f=0,g=0,j=1/3,m=0;
m<this.m_vertexCount;
++m)var n=this.m_vertices[m],u=m+1<this.m_vertexCount?this.m_vertices[parseInt(m+1)]:this.m_vertices[0],y=n.x-0,A=n.y-0,s=u.x-0,x=u.y-
0,F=y*x-A*s,D=0.5*F,f=f+D,d=d+D*j*(0+n.x+u.x),e=e+D*j*(0+n.y+u.y),n=y,g=g+F*(j*(0.25*(n*n+s*n+s*s)+(0*n+0*s))+0+(j*(0.25*(A*A+x*A+x*x)+(0*A+0*x))+0));
b.mass=c*f;
b.center.Set(d*(1/f),e*(1/f));
b.I=c*g
}
};
j.prototype.ComputeSubmergedArea=function(b,c,d,e){
void 0===c&&(c=0);
var j=g.MulTMV(d.R,b),m=c-g.Dot(b,d.position),n=new Vector_a2j_Number,u=0,y=-1;
c=-1;
var A=!1;
for(b=b=0;
b<this.m_vertexCount;
++b){
n[b]=g.Dot(j,this.m_vertices[b])-m;
var C=n[b]<-Number.MIN_VALUE;
0<b&&(C?A||(y=b-1,u++):A&&(c=b-1,u++));

A=C
}switch(u){
case 0:return A?(b=new f,this.ComputeMass(b,1),e.SetV(g.MulX(d,b.center)),b.mass):0;
case 1:-1==y?y=this.m_vertexCount-1:c=this.m_vertexCount-1
}b=parseInt((y+1)%this.m_vertexCount);
j=parseInt((c+1)%this.m_vertexCount);
m=(0-n[y])/(n[b]-n[y]);
n=(0-n[c])/(n[j]-n[c]);
y=new z(this.m_vertices[y].x*(1-m)+this.m_vertices[b].x*m,this.m_vertices[y].y*(1-m)+this.m_vertices[b].y*m);
c=new z(this.m_vertices[c].x*(1-n)+this.m_vertices[j].x*n,this.m_vertices[c].y*(1-n)+this.m_vertices[j].y*n);
n=0;
m=
new z;
for(u=this.m_vertices[b];
b!=j;
)b=(b+1)%this.m_vertexCount,A=b==j?c:this.m_vertices[b],C=0.5*((u.x-y.x)*(A.y-y.y)-(u.y-y.y)*(A.x-y.x)),n+=C,m.x+=C*(y.x+u.x+A.x)/3,m.y+=C*(y.y+u.y+A.y)/3,u=A;
m.Multiply(1/n);
e.SetV(g.MulX(d,m));
return n
};
j.prototype.GetVertexCount=function(){
return this.m_vertexCount
};
j.prototype.GetVertices=function(){
return this.m_vertices
};
j.prototype.GetNormals=function(){
return this.m_normals
};
j.prototype.GetSupport=function(b){
for(var c=0,d=this.m_vertices[0].x*b.x+this.m_vertices[0].y*
b.y,e=1;
e<this.m_vertexCount;
++e){
var f=this.m_vertices[e].x*b.x+this.m_vertices[e].y*b.y;
f>d&&(c=e,d=f)
}return c
};
j.prototype.GetSupportVertex=function(b){
for(var c=0,d=this.m_vertices[0].x*b.x+this.m_vertices[0].y*b.y,e=1;
e<this.m_vertexCount;
++e){
var f=this.m_vertices[e].x*b.x+this.m_vertices[e].y*b.y;
f>d&&(c=e,d=f)
}return this.m_vertices[c]
};
j.prototype.Validate=function(){
return!1
};
j.prototype.b2PolygonShape=function(){
this.__super.b2Shape.call(this);
this.m_type=n.e_polygonShape;
this.m_centroid=
new z;
this.m_vertices=new Vector;
this.m_normals=new Vector
};
j.prototype.Reserve=function(b){
void 0===b&&(b=0);
for(var c=parseInt(this.m_vertices.length);
c<b;
c++)this.m_vertices[c]=new z,this.m_normals[c]=new z
};
j.ComputeCentroid=function(b,c){
void 0===c&&(c=0);
for(var d=new z,e=0,f=1/3,g=0;
g<c;
++g){
var j=b[g],m=g+1<c?b[parseInt(g+1)]:b[0],n=0.5*((j.x-0)*(m.y-0)-(j.y-0)*(m.x-0)),e=e+n;
d.x+=n*f*(0+j.x+m.x);
d.y+=n*f*(0+j.y+m.y)
}d.x*=1/e;
d.y*=1/e;
return d
};
j.ComputeOBB=function(b,c,d){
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
for(var g=f[parseInt(e-1)],j=f[e].x-g.x,m=f[e].y-g.y,n=Math.sqrt(j*j+m*m),j=j/n,m=m/n,u=-m,y=j,A=n=Number.MAX_VALUE,s=-Number.MAX_VALUE,x=-Number.MAX_VALUE,F=0;
F<d;
++F){
var D=f[F].x-g.x,N=f[F].y-g.y,U=j*D+m*N,D=u*D+y*N;
U<n&&(n=U);
D<A&&(A=D);
U>s&&(s=U);
D>x&&(x=D)
}F=(s-n)*(x-A);
F<0.95*c&&(c=F,b.R.col1.x=j,b.R.col1.y=m,b.R.col2.x=u,b.R.col2.y=y,j=0.5*(n+s),m=0.5*(A+x),u=b.R,b.center.x=g.x+(u.col1.x*
j+u.col2.x*m),b.center.y=g.y+(u.col1.y*j+u.col2.y*m),b.extents.x=0.5*(s-n),b.extents.y=0.5*(x-A))
}
};
Box2D.postDefs.push(function(){
Box2D.Collision.Shapes.b2PolygonShape.s_mat=new m
});
n.b2Shape=function(){

};
n.prototype.Copy=function(){
return null
};
n.prototype.Set=function(b){
this.m_radius=b.m_radius
};
n.prototype.GetType=function(){
return this.m_type
};
n.prototype.TestPoint=function(){
return!1
};
n.prototype.RayCast=function(){
return!1
};
n.prototype.ComputeAABB=function(){

};
n.prototype.ComputeMass=function(){

};

n.prototype.ComputeSubmergedArea=function(){
return 0
};
n.TestOverlap=function(b,c,d,e){
var f=new A;
f.proxyA=new C;
f.proxyA.Set(b);
f.proxyB=new C;
f.proxyB.Set(d);
f.transformA=c;
f.transformB=e;
f.useRadii=!0;
b=new E;
b.count=0;
c=new y;
B.Distance(c,b,f);
return c.distance<10*Number.MIN_VALUE
};
n.prototype.b2Shape=function(){
this.m_type=n.e_unknownShape;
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
b.prototype.b2Color=function(b,c,j){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===j&&(j=0);
this._r=Box2D.parseUInt(255*d.Clamp(b,0,1));
this._g=Box2D.parseUInt(255*d.Clamp(c,0,1));
this._b=Box2D.parseUInt(255*d.Clamp(j,0,1))
};
b.prototype.Set=function(b,c,j){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===j&&(j=0);
this._r=Box2D.parseUInt(255*d.Clamp(b,0,1));
this._g=
Box2D.parseUInt(255*d.Clamp(c,0,1));
this._b=Box2D.parseUInt(255*d.Clamp(j,0,1))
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
var b=Box2D.Common.Math.b2Mat22,c=Box2D.Common.Math.b2Mat33,d=Box2D.Common.Math.b2Math,e=Box2D.Common.Math.b2Sweep,f=Box2D.Common.Math.b2Transform,j=Box2D.Common.Math.b2Vec2,n=Box2D.Common.Math.b2Vec3;
b.b2Mat22=function(){
this.col1=new j;
this.col2=new j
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
var c=this.col1.x,d=this.col2.x,e=this.col1.y,f=this.col2.y,j=c*f-d*e;
0!=j&&(j=1/j);
b.col1.x=j*f;
b.col2.x=-j*d;
b.col1.y=-j*e;
b.col2.y=j*c;
return b
};
b.prototype.Solve=function(b,c,d){
void 0===c&&(c=0);
void 0===d&&(d=0);
var e=this.col1.x,f=this.col2.x,j=this.col1.y,n=this.col2.y,C=e*n-f*j;
0!=C&&(C=1/C);

b.x=C*(n*c-f*d);
b.y=C*(e*d-j*c);
return b
};
b.prototype.Abs=function(){
this.col1.Abs();
this.col2.Abs()
};
c.b2Mat33=function(){
this.col1=new n;
this.col2=new n;
this.col3=new n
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
var e=this.col1.x,f=this.col2.x,j=this.col1.y,n=this.col2.y,C=e*n-f*j;
0!=C&&(C=1/C);
b.x=C*(n*c-f*d);
b.y=C*(e*d-j*c);
return b
};
c.prototype.Solve33=function(b,c,d,e){
void 0===c&&(c=0);
void 0===d&&(d=0);
void 0===e&&(e=0);
var f=this.col1.x,
j=this.col1.y,n=this.col1.z,C=this.col2.x,E=this.col2.y,t=this.col2.z,G=this.col3.x,I=this.col3.y,O=this.col3.z,K=f*(E*O-t*I)+j*(t*G-C*O)+n*(C*I-E*G);
0!=K&&(K=1/K);
b.x=K*(c*(E*O-t*I)+d*(t*G-C*O)+e*(C*I-E*G));
b.y=K*(f*(d*O-e*I)+j*(e*G-c*O)+n*(c*I-d*G));
b.z=K*(f*(E*e-t*d)+j*(t*c-C*e)+n*(C*d-E*c));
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
return new j(c*b.y,-c*b.x)
};
d.CrossFV=function(b,c){
void 0===b&&(b=0);
return new j(-b*c.y,b*c.x)
};
d.MulMV=function(b,c){
return new j(b.col1.x*c.x+b.col2.x*c.y,b.col1.y*c.x+b.col2.y*c.y)
};
d.MulTMV=function(b,c){
return new j(d.Dot(c,b.col1),d.Dot(c,b.col2))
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
return new j(b.x+c.x,b.y+c.y)
};
d.SubtractVV=function(b,c){
return new j(b.x-c.x,b.y-c.y)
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
return new j(b*c.x,b*c.y)
};
d.AddMM=function(c,e){
return b.FromVV(d.AddVV(c.col1,e.col1),d.AddVV(c.col2,e.col2))
};
d.MulMM=function(c,e){
return b.FromVV(d.MulMV(c,e.col1),d.MulMV(c,e.col2))
};
d.MulTMM=function(c,
e){
var f=new j(d.Dot(c.col1,e.col1),d.Dot(c.col2,e.col1)),n=new j(d.Dot(c.col1,e.col2),d.Dot(c.col2,e.col2));
return b.FromVV(f,n)
};
d.Abs=function(b){
void 0===b&&(b=0);
return 0<b?b:-b
};
d.AbsV=function(b){
return new j(d.Abs(b.x),d.Abs(b.y))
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
return new j(d.Min(b.x,c.x),d.Min(b.y,c.y))
};
d.Max=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);

return b>c?b:c
};
d.MaxV=function(b,c){
return new j(d.Max(b.x,c.x),d.Max(b.y,c.y))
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
Box2D.Common.Math.b2Math.b2Vec2_zero=new j(0,0);
Box2D.Common.Math.b2Math.b2Mat22_identity=b.FromVV(new j(1,0),new j(0,1));
Box2D.Common.Math.b2Math.b2Transform_identity=new f(d.b2Vec2_zero,d.b2Mat22_identity)
});
e.b2Sweep=function(){
this.localCenter=new j;
this.c0=new j;
this.c=new j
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
this.position=new j;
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
j.b2Vec2=function(){

};
j.prototype.b2Vec2=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
this.x=b;
this.y=c
};
j.prototype.SetZero=function(){
this.y=this.x=0
};
j.prototype.Set=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);

this.x=b;
this.y=c
};
j.prototype.SetV=function(b){
this.x=b.x;
this.y=b.y
};
j.prototype.GetNegative=function(){
return new j(-this.x,-this.y)
};
j.prototype.NegativeSelf=function(){
this.x=-this.x;
this.y=-this.y
};
j.Make=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
return new j(b,c)
};
j.prototype.Copy=function(){
return new j(this.x,this.y)
};
j.prototype.Add=function(b){
this.x+=b.x;
this.y+=b.y
};
j.prototype.Subtract=function(b){
this.x-=b.x;
this.y-=b.y
};
j.prototype.Multiply=function(b){
void 0===b&&(b=0);
this.x*=
b;
this.y*=b
};
j.prototype.MulM=function(b){
var c=this.x;
this.x=b.col1.x*c+b.col2.x*this.y;
this.y=b.col1.y*c+b.col2.y*this.y
};
j.prototype.MulTM=function(b){
var c=d.Dot(this,b.col1);
this.y=d.Dot(this,b.col2);
this.x=c
};
j.prototype.CrossVF=function(b){
void 0===b&&(b=0);
var c=this.x;
this.x=b*this.y;
this.y=-b*c
};
j.prototype.CrossFV=function(b){
void 0===b&&(b=0);
var c=this.x;
this.x=-b*this.y;
this.y=b*c
};
j.prototype.MinV=function(b){
this.x=this.x<b.x?this.x:b.x;
this.y=this.y<b.y?this.y:b.y
};
j.prototype.MaxV=
function(b){
this.x=this.x>b.x?this.x:b.x;
this.y=this.y>b.y?this.y:b.y
};
j.prototype.Abs=function(){
0>this.x&&(this.x=-this.x);
0>this.y&&(this.y=-this.y)
};
j.prototype.Length=function(){
return Math.sqrt(this.x*this.x+this.y*this.y)
};
j.prototype.LengthSquared=function(){
return this.x*this.x+this.y*this.y
};
j.prototype.Normalize=function(){
var b=Math.sqrt(this.x*this.x+this.y*this.y);
if(b<Number.MIN_VALUE)return 0;
var c=1/b;
this.x*=c;
this.y*=c;
return b
};
j.prototype.IsValid=function(){
return d.IsValid(this.x)&&
d.IsValid(this.y)
};
n.b2Vec3=function(){

};
n.prototype.b2Vec3=function(b,c,d){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===d&&(d=0);
this.x=b;
this.y=c;
this.z=d
};
n.prototype.SetZero=function(){
this.x=this.y=this.z=0
};
n.prototype.Set=function(b,c,d){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===d&&(d=0);
this.x=b;
this.y=c;
this.z=d
};
n.prototype.SetV=function(b){
this.x=b.x;
this.y=b.y;
this.z=b.z
};
n.prototype.GetNegative=function(){
return new n(-this.x,-this.y,-this.z)
};
n.prototype.NegativeSelf=function(){
this.x=
-this.x;
this.y=-this.y;
this.z=-this.z
};
n.prototype.Copy=function(){
return new n(this.x,this.y,this.z)
};
n.prototype.Add=function(b){
this.x+=b.x;
this.y+=b.y;
this.z+=b.z
};
n.prototype.Subtract=function(b){
this.x-=b.x;
this.y-=b.y;
this.z-=b.z
};
n.prototype.Multiply=function(b){
void 0===b&&(b=0);
this.x*=b;
this.y*=b;
this.z*=b
}
})();

(function(){
var b=Box2D.Common.Math.b2Math,c=Box2D.Common.Math.b2Sweep,d=Box2D.Common.Math.b2Transform,e=Box2D.Common.Math.b2Vec2,f=Box2D.Common.b2Color,j=Box2D.Common.b2Settings,n=Box2D.Collision.b2AABB,m=Box2D.Collision.b2ContactPoint,g=Box2D.Collision.b2DynamicTreeBroadPhase,u=Box2D.Collision.b2RayCastInput,z=Box2D.Collision.b2RayCastOutput,B=Box2D.Collision.Shapes.b2CircleShape,A=Box2D.Collision.Shapes.b2EdgeShape,y=Box2D.Collision.Shapes.b2MassData,C=Box2D.Collision.Shapes.b2PolygonShape,E=Box2D.Collision.Shapes.b2Shape,
t=Box2D.Dynamics.b2Body,G=Box2D.Dynamics.b2BodyDef,I=Box2D.Dynamics.b2ContactFilter,O=Box2D.Dynamics.b2ContactImpulse,K=Box2D.Dynamics.b2ContactListener,R=Box2D.Dynamics.b2ContactManager,H=Box2D.Dynamics.b2DebugDraw,ea=Box2D.Dynamics.b2DestructionListener,L=Box2D.Dynamics.b2FilterData,P=Box2D.Dynamics.b2Fixture,aa=Box2D.Dynamics.b2FixtureDef,V=Box2D.Dynamics.b2Island,s=Box2D.Dynamics.b2TimeStep,x=Box2D.Dynamics.b2World,F=Box2D.Dynamics.Contacts.b2Contact,D=Box2D.Dynamics.Contacts.b2ContactFactory,
N=Box2D.Dynamics.Contacts.b2ContactSolver,U=Box2D.Dynamics.Joints.b2Joint,Q=Box2D.Dynamics.Joints.b2PulleyJoint;
t.b2Body=function(){
this.m_xf=new d;
this.m_sweep=new c;
this.m_linearVelocity=new e;
this.m_force=new e
};
t.prototype.connectEdges=function(c,d,e){
void 0===e&&(e=0);
var f=Math.atan2(d.GetDirectionVector().y,d.GetDirectionVector().x);
e=b.MulFV(Math.tan(0.5*(f-e)),d.GetDirectionVector());
e=b.SubtractVV(e,d.GetNormalVector());
e=b.MulFV(j.b2_toiSlop,e);
e=b.AddVV(e,d.GetVertex1());
var g=b.AddVV(c.GetDirectionVector(),
d.GetDirectionVector());
g.Normalize();
var s=0<b.Dot(c.GetDirectionVector(),d.GetNormalVector());
c.SetNextEdge(d,e,g,s);
d.SetPrevEdge(c,e,g,s);
return f
};
t.prototype.CreateFixture=function(b){
if(!0==this.m_world.IsLocked())return null;
var c=new P;
c.Create(this,this.m_xf,b);
this.m_flags&t.e_activeFlag&&c.CreateProxy(this.m_world.m_contactManager.m_broadPhase,this.m_xf);
c.m_next=this.m_fixtureList;
this.m_fixtureList=c;
++this.m_fixtureCount;
c.m_body=this;
0<c.m_density&&this.ResetMassData();
this.m_world.m_flags|=
x.e_newFixture;
return c
};
t.prototype.CreateFixture2=function(b,c){
void 0===c&&(c=0);
var d=new aa;
d.shape=b;
d.density=c;
return this.CreateFixture(d)
};
t.prototype.DestroyFixture=function(b){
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
t.e_activeFlag&&b.DestroyProxy(this.m_world.m_contactManager.m_broadPhase);
b.Destroy();
b.m_body=null;
b.m_next=null;
--this.m_fixtureCount;
this.ResetMassData()
}
};
t.prototype.SetPositionAndAngle=function(b,c){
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
t.prototype.SetTransform=function(b){
this.SetPositionAndAngle(b.position,b.GetAngle())
};
t.prototype.GetTransform=function(){
return this.m_xf
};
t.prototype.GetPosition=function(){
return this.m_xf.position
};
t.prototype.SetPosition=function(b){
this.SetPositionAndAngle(b,
this.GetAngle())
};
t.prototype.GetAngle=function(){
return this.m_sweep.a
};
t.prototype.SetAngle=function(b){
void 0===b&&(b=0);
this.SetPositionAndAngle(this.GetPosition(),b)
};
t.prototype.GetWorldCenter=function(){
return this.m_sweep.c
};
t.prototype.GetLocalCenter=function(){
return this.m_sweep.localCenter
};
t.prototype.SetLinearVelocity=function(b){
this.m_type!=t.b2_staticBody&&this.m_linearVelocity.SetV(b)
};
t.prototype.GetLinearVelocity=function(){
return this.m_linearVelocity
};
t.prototype.SetAngularVelocity=
function(b){
void 0===b&&(b=0);
this.m_type!=t.b2_staticBody&&(this.m_angularVelocity=b)
};
t.prototype.GetAngularVelocity=function(){
return this.m_angularVelocity
};
t.prototype.GetDefinition=function(){
var b=new G;
b.type=this.GetType();
b.allowSleep=(this.m_flags&t.e_allowSleepFlag)==t.e_allowSleepFlag;
b.angle=this.GetAngle();
b.angularDamping=this.m_angularDamping;
b.angularVelocity=this.m_angularVelocity;
b.fixedRotation=(this.m_flags&t.e_fixedRotationFlag)==t.e_fixedRotationFlag;
b.bullet=(this.m_flags&
t.e_bulletFlag)==t.e_bulletFlag;
b.awake=(this.m_flags&t.e_awakeFlag)==t.e_awakeFlag;
b.linearDamping=this.m_linearDamping;
b.linearVelocity.SetV(this.GetLinearVelocity());
b.position=this.GetPosition();
b.userData=this.GetUserData();
return b
};
t.prototype.ApplyForce=function(b,c){
this.m_type==t.b2_dynamicBody&&(!1==this.IsAwake()&&this.SetAwake(!0),this.m_force.x+=b.x,this.m_force.y+=b.y,this.m_torque+=(c.x-this.m_sweep.c.x)*b.y-(c.y-this.m_sweep.c.y)*b.x)
};
t.prototype.ApplyTorque=function(b){
void 0===
b&&(b=0);
this.m_type==t.b2_dynamicBody&&(!1==this.IsAwake()&&this.SetAwake(!0),this.m_torque+=b)
};
t.prototype.ApplyImpulse=function(b,c){
this.m_type==t.b2_dynamicBody&&(!1==this.IsAwake()&&this.SetAwake(!0),this.m_linearVelocity.x+=this.m_invMass*b.x,this.m_linearVelocity.y+=this.m_invMass*b.y,this.m_angularVelocity+=this.m_invI*((c.x-this.m_sweep.c.x)*b.y-(c.y-this.m_sweep.c.y)*b.x))
};
t.prototype.Split=function(c){
for(var d=this.GetLinearVelocity().Copy(),e=this.GetAngularVelocity(),f=this.GetWorldCenter(),
j=this.m_world.CreateBody(this.GetDefinition()),g,s=this.m_fixtureList;
s;
)if(c(s)){
var x=s.m_next;
g?g.m_next=x:this.m_fixtureList=x;
this.m_fixtureCount--;
s.m_next=j.m_fixtureList;
j.m_fixtureList=s;
j.m_fixtureCount++;
s.m_body=j;
s=x
}else g=s,s=s.m_next;
this.ResetMassData();
j.ResetMassData();
g=this.GetWorldCenter();
c=j.GetWorldCenter();
g=b.AddVV(d,b.CrossFV(e,b.SubtractVV(g,f)));
d=b.AddVV(d,b.CrossFV(e,b.SubtractVV(c,f)));
this.SetLinearVelocity(g);
j.SetLinearVelocity(d);
this.SetAngularVelocity(e);
j.SetAngularVelocity(e);

this.SynchronizeFixtures();
j.SynchronizeFixtures();
return j
};
t.prototype.Merge=function(b){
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
t.prototype.GetMass=function(){
return this.m_mass
};

t.prototype.GetInertia=function(){
return this.m_I
};
t.prototype.GetMassData=function(b){
b.mass=this.m_mass;
b.I=this.m_I;
b.center.SetV(this.m_sweep.localCenter)
};
t.prototype.SetMassData=function(c){
j.b2Assert(!1==this.m_world.IsLocked());
if(!0!=this.m_world.IsLocked()&&this.m_type==t.b2_dynamicBody){
this.m_invI=this.m_I=this.m_invMass=0;
this.m_mass=c.mass;
0>=this.m_mass&&(this.m_mass=1);
this.m_invMass=1/this.m_mass;
0<c.I&&0==(this.m_flags&t.e_fixedRotationFlag)&&(this.m_I=c.I-this.m_mass*(c.center.x*
c.center.x+c.center.y*c.center.y),this.m_invI=1/this.m_I);
var d=this.m_sweep.c.Copy();
this.m_sweep.localCenter.SetV(c.center);
this.m_sweep.c0.SetV(b.MulX(this.m_xf,this.m_sweep.localCenter));
this.m_sweep.c.SetV(this.m_sweep.c0);
this.m_linearVelocity.x+=this.m_angularVelocity*-(this.m_sweep.c.y-d.y);
this.m_linearVelocity.y+=this.m_angularVelocity*+(this.m_sweep.c.x-d.x)
}
};
t.prototype.ResetMassData=function(){
this.m_invI=this.m_I=this.m_invMass=this.m_mass=0;
this.m_sweep.localCenter.SetZero();
if(!(this.m_type==
t.b2_staticBody||this.m_type==t.b2_kinematicBody)){
for(var c=e.Make(0,0),d=this.m_fixtureList;
d;
d=d.m_next)if(0!=d.m_density){
var f=d.GetMassData();
this.m_mass+=f.mass;
c.x+=f.center.x*f.mass;
c.y+=f.center.y*f.mass;
this.m_I+=f.I
}0<this.m_mass?(this.m_invMass=1/this.m_mass,c.x*=this.m_invMass,c.y*=this.m_invMass):this.m_invMass=this.m_mass=1;
0<this.m_I&&0==(this.m_flags&t.e_fixedRotationFlag)?(this.m_I-=this.m_mass*(c.x*c.x+c.y*c.y),this.m_I*=this.m_inertiaScale,j.b2Assert(0<this.m_I),this.m_invI=1/
this.m_I):this.m_invI=this.m_I=0;
d=this.m_sweep.c.Copy();
this.m_sweep.localCenter.SetV(c);
this.m_sweep.c0.SetV(b.MulX(this.m_xf,this.m_sweep.localCenter));
this.m_sweep.c.SetV(this.m_sweep.c0);
this.m_linearVelocity.x+=this.m_angularVelocity*-(this.m_sweep.c.y-d.y);
this.m_linearVelocity.y+=this.m_angularVelocity*+(this.m_sweep.c.x-d.x)
}
};
t.prototype.GetWorldPoint=function(b){
var c=this.m_xf.R;
b=new e(c.col1.x*b.x+c.col2.x*b.y,c.col1.y*b.x+c.col2.y*b.y);
b.x+=this.m_xf.position.x;
b.y+=this.m_xf.position.y;

return b
};
t.prototype.GetWorldVector=function(c){
return b.MulMV(this.m_xf.R,c)
};
t.prototype.GetLocalPoint=function(c){
return b.MulXT(this.m_xf,c)
};
t.prototype.GetLocalVector=function(c){
return b.MulTMV(this.m_xf.R,c)
};
t.prototype.GetLinearVelocityFromWorldPoint=function(b){
return new e(this.m_linearVelocity.x-this.m_angularVelocity*(b.y-this.m_sweep.c.y),this.m_linearVelocity.y+this.m_angularVelocity*(b.x-this.m_sweep.c.x))
};
t.prototype.GetLinearVelocityFromLocalPoint=function(b){
var c=this.m_xf.R;

b=new e(c.col1.x*b.x+c.col2.x*b.y,c.col1.y*b.x+c.col2.y*b.y);
b.x+=this.m_xf.position.x;
b.y+=this.m_xf.position.y;
return new e(this.m_linearVelocity.x-this.m_angularVelocity*(b.y-this.m_sweep.c.y),this.m_linearVelocity.y+this.m_angularVelocity*(b.x-this.m_sweep.c.x))
};
t.prototype.GetLinearDamping=function(){
return this.m_linearDamping
};
t.prototype.SetLinearDamping=function(b){
void 0===b&&(b=0);
this.m_linearDamping=b
};
t.prototype.GetAngularDamping=function(){
return this.m_angularDamping
};
t.prototype.SetAngularDamping=
function(b){
void 0===b&&(b=0);
this.m_angularDamping=b
};
t.prototype.SetType=function(b){
void 0===b&&(b=0);
if(this.m_type!=b){
this.m_type=b;
this.ResetMassData();
this.m_type==t.b2_staticBody&&(this.m_linearVelocity.SetZero(),this.m_angularVelocity=0);
this.SetAwake(!0);
this.m_force.SetZero();
this.m_torque=0;
for(b=this.m_contactList;
b;
b=b.next)b.contact.FlagForFiltering()
}
};
t.prototype.GetType=function(){
return this.m_type
};
t.prototype.SetBullet=function(b){
this.m_flags=b?this.m_flags|t.e_bulletFlag:this.m_flags&
~t.e_bulletFlag
};
t.prototype.IsBullet=function(){
return(this.m_flags&t.e_bulletFlag)==t.e_bulletFlag
};
t.prototype.SetSleepingAllowed=function(b){
b?this.m_flags|=t.e_allowSleepFlag:(this.m_flags&=~t.e_allowSleepFlag,this.SetAwake(!0))
};
t.prototype.SetAwake=function(b){
b?(this.m_flags|=t.e_awakeFlag,this.m_sleepTime=0):(this.m_flags&=~t.e_awakeFlag,this.m_sleepTime=0,this.m_linearVelocity.SetZero(),this.m_angularVelocity=0,this.m_force.SetZero(),this.m_torque=0)
};
t.prototype.IsAwake=function(){
return(this.m_flags&
t.e_awakeFlag)==t.e_awakeFlag
};
t.prototype.SetFixedRotation=function(b){
this.m_flags=b?this.m_flags|t.e_fixedRotationFlag:this.m_flags&~t.e_fixedRotationFlag;
this.ResetMassData()
};
t.prototype.IsFixedRotation=function(){
return(this.m_flags&t.e_fixedRotationFlag)==t.e_fixedRotationFlag
};
t.prototype.SetActive=function(b){
if(b!=this.IsActive()){
var c;
if(b){
this.m_flags|=t.e_activeFlag;
b=this.m_world.m_contactManager.m_broadPhase;
for(c=this.m_fixtureList;
c;
c=c.m_next)c.CreateProxy(b,this.m_xf)
}else{
this.m_flags&=
~t.e_activeFlag;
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
t.prototype.IsActive=function(){
return(this.m_flags&t.e_activeFlag)==t.e_activeFlag
};
t.prototype.IsSleepingAllowed=function(){
return(this.m_flags&t.e_allowSleepFlag)==t.e_allowSleepFlag
};
t.prototype.GetFixtureList=function(){
return this.m_fixtureList
};
t.prototype.GetJointList=
function(){
return this.m_jointList
};
t.prototype.GetControllerList=function(){
return this.m_controllerList
};
t.prototype.GetContactList=function(){
return this.m_contactList
};
t.prototype.GetNext=function(){
return this.m_next
};
t.prototype.GetUserData=function(){
return this.m_userData
};
t.prototype.SetUserData=function(b){
this.m_userData=b
};
t.prototype.GetWorld=function(){
return this.m_world
};
t.prototype.b2Body=function(b,c){
this.m_flags=0;
b.bullet&&(this.m_flags|=t.e_bulletFlag);
b.fixedRotation&&(this.m_flags|=
t.e_fixedRotationFlag);
b.allowSleep&&(this.m_flags|=t.e_allowSleepFlag);
b.awake&&(this.m_flags|=t.e_awakeFlag);
b.active&&(this.m_flags|=t.e_activeFlag);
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
this.m_invMass=this.m_type==t.b2_dynamicBody?this.m_mass=1:this.m_mass=0;
this.m_invI=this.m_I=
0;
this.m_inertiaScale=b.inertiaScale;
this.m_userData=b.userData;
this.m_fixtureList=null;
this.m_fixtureCount=0
};
t.prototype.SynchronizeFixtures=function(){
var b=t.s_xf1;
b.R.Set(this.m_sweep.a0);
var c=b.R,d=this.m_sweep.localCenter;
b.position.x=this.m_sweep.c0.x-(c.col1.x*d.x+c.col2.x*d.y);
b.position.y=this.m_sweep.c0.y-(c.col1.y*d.x+c.col2.y*d.y);
d=this.m_world.m_contactManager.m_broadPhase;
for(c=this.m_fixtureList;
c;
c=c.m_next)c.Synchronize(d,b,this.m_xf)
};
t.prototype.SynchronizeTransform=function(){
this.m_xf.R.Set(this.m_sweep.a);

var b=this.m_xf.R,c=this.m_sweep.localCenter;
this.m_xf.position.x=this.m_sweep.c.x-(b.col1.x*c.x+b.col2.x*c.y);
this.m_xf.position.y=this.m_sweep.c.y-(b.col1.y*c.x+b.col2.y*c.y)
};
t.prototype.ShouldCollide=function(b){
if(this.m_type!=t.b2_dynamicBody&&b.m_type!=t.b2_dynamicBody)return!1;
for(var c=this.m_jointList;
c;
c=c.next)if(c.other==b&&!1==c.joint.m_collideConnected)return!1;
return!0
};
t.prototype.Advance=function(b){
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
G.b2BodyDef=function(){
this.position=
new e;
this.linearVelocity=new e
};
G.prototype.b2BodyDef=function(){
this.userData=null;
this.position.Set(0,0);
this.angle=0;
this.linearVelocity.Set(0,0);
this.angularDamping=this.linearDamping=this.angularVelocity=0;
this.awake=this.allowSleep=!0;
this.bullet=this.fixedRotation=!1;
this.type=t.b2_staticBody;
this.active=!0;
this.inertiaScale=1
};
I.b2ContactFilter=function(){

};
I.prototype.ShouldCollide=function(b,c){
var d=b.GetFilterData(),e=c.GetFilterData();
return d.groupIndex==e.groupIndex&&0!=d.groupIndex?
0<d.groupIndex:0!=(d.maskBits&e.categoryBits)&&0!=(d.categoryBits&e.maskBits)
};
I.prototype.RayCollide=function(b,c){
return!b?!0:this.ShouldCollide(b instanceof P?b:null,c)
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.b2ContactFilter.b2_defaultFilter=new I
});
O.b2ContactImpulse=function(){
this.normalImpulses=new Vector_a2j_Number(j.b2_maxManifoldPoints);
this.tangentImpulses=new Vector_a2j_Number(j.b2_maxManifoldPoints)
};
K.b2ContactListener=function(){

};
K.prototype.BeginContact=function(){

};
K.prototype.EndContact=
function(){

};
K.prototype.PreSolve=function(){

};
K.prototype.PostSolve=function(){

};
Box2D.postDefs.push(function(){
Box2D.Dynamics.b2ContactListener.b2_defaultListener=new K
});
R.b2ContactManager=function(){

};
R.prototype.b2ContactManager=function(){
this.m_world=null;
this.m_contactCount=0;
this.m_contactFilter=I.b2_defaultFilter;
this.m_contactListener=K.b2_defaultListener;
this.m_contactFactory=new D(this.m_allocator);
this.m_broadPhase=new g
};
R.prototype.AddPair=function(b,c){
var d=b instanceof P?b:null,
e=c instanceof P?c:null,f=d.GetBody(),j=e.GetBody();
if(f!=j){
for(var g=j.GetContactList();
g;
){
if(g.other==f){
var s=g.contact.GetFixtureA(),x=g.contact.GetFixtureB();
if(s==d&&x==e||s==e&&x==d)return
}g=g.next
}!1!=j.ShouldCollide(f)&&!1!=this.m_contactFilter.ShouldCollide(d,e)&&(g=this.m_contactFactory.Create(d,e),d=g.GetFixtureA(),e=g.GetFixtureB(),f=d.m_body,j=e.m_body,g.m_prev=null,g.m_next=this.m_world.m_contactList,null!=this.m_world.m_contactList&&(this.m_world.m_contactList.m_prev=g),this.m_world.m_contactList=
g,g.m_nodeA.contact=g,g.m_nodeA.other=j,g.m_nodeA.prev=null,g.m_nodeA.next=f.m_contactList,null!=f.m_contactList&&(f.m_contactList.prev=g.m_nodeA),f.m_contactList=g.m_nodeA,g.m_nodeB.contact=g,g.m_nodeB.other=f,g.m_nodeB.prev=null,g.m_nodeB.next=j.m_contactList,null!=j.m_contactList&&(j.m_contactList.prev=g.m_nodeB),j.m_contactList=g.m_nodeB,++this.m_world.m_contactCount)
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
if(b.m_flags&F.e_filterFlag){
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
}b.m_flags&=~F.e_filterFlag
}!1==this.m_broadPhase.TestOverlap(c.m_proxy,d.m_proxy)?(c=b,b=c.GetNext(),this.Destroy(c)):(b.Update(this.m_contactListener),b=b.GetNext())
}
}
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.b2ContactManager.s_evalCP=new m
});
H.b2DebugDraw=function(){

};
H.prototype.b2DebugDraw=function(){

};
H.prototype.SetFlags=function(){

};
H.prototype.GetFlags=function(){

};
H.prototype.AppendFlags=function(){

};
H.prototype.ClearFlags=function(){

};
H.prototype.SetSprite=
function(){

};
H.prototype.GetSprite=function(){

};
H.prototype.SetDrawScale=function(){

};
H.prototype.GetDrawScale=function(){

};
H.prototype.SetLineThickness=function(){

};
H.prototype.GetLineThickness=function(){

};
H.prototype.SetAlpha=function(){

};
H.prototype.GetAlpha=function(){

};
H.prototype.SetFillAlpha=function(){

};
H.prototype.GetFillAlpha=function(){

};
H.prototype.SetXFormScale=function(){

};
H.prototype.GetXFormScale=function(){

};
H.prototype.DrawPolygon=function(){

};
H.prototype.DrawSolidPolygon=function(){

};

H.prototype.DrawCircle=function(){

};
H.prototype.DrawSolidCircle=function(){

};
H.prototype.DrawSegment=function(){

};
H.prototype.DrawTransform=function(){

};
Box2D.postDefs.push(function(){
Box2D.Dynamics.b2DebugDraw.e_shapeBit=1;
Box2D.Dynamics.b2DebugDraw.e_jointBit=2;
Box2D.Dynamics.b2DebugDraw.e_aabbBit=4;
Box2D.Dynamics.b2DebugDraw.e_pairBit=8;
Box2D.Dynamics.b2DebugDraw.e_centerOfMassBit=16;
Box2D.Dynamics.b2DebugDraw.e_controllerBit=32
});
ea.b2DestructionListener=function(){

};
ea.prototype.SayGoodbyeJoint=
function(){

};
ea.prototype.SayGoodbyeFixture=function(){

};
L.b2FilterData=function(){
this.categoryBits=1;
this.maskBits=65535;
this.groupIndex=0
};
L.prototype.Copy=function(){
var b=new L;
b.categoryBits=this.categoryBits;
b.maskBits=this.maskBits;
b.groupIndex=this.groupIndex;
return b
};
P.b2Fixture=function(){
this.m_filter=new L
};
P.prototype.GetType=function(){
return this.m_shape.GetType()
};
P.prototype.GetShape=function(){
return this.m_shape
};
P.prototype.SetSensor=function(b){
if(this.m_isSensor!=b&&(this.m_isSensor=
b,null!=this.m_body))for(b=this.m_body.GetContactList();
b;
){
var c=b.contact,d=c.GetFixtureA(),e=c.GetFixtureB();
if(d==this||e==this)c.SetSensor(d.IsSensor()||e.IsSensor());
b=b.next
}
};
P.prototype.IsSensor=function(){
return this.m_isSensor
};
P.prototype.SetFilterData=function(b){
this.m_filter=b.Copy();
if(!this.m_body)for(b=this.m_body.GetContactList();
b;
){
var c=b.contact,d=c.GetFixtureA(),e=c.GetFixtureB();
(d==this||e==this)&&c.FlagForFiltering();
b=b.next
}
};
P.prototype.GetFilterData=function(){
return this.m_filter.Copy()
};

P.prototype.GetBody=function(){
return this.m_body
};
P.prototype.GetNext=function(){
return this.m_next
};
P.prototype.GetUserData=function(){
return this.m_userData
};
P.prototype.SetUserData=function(b){
this.m_userData=b
};
P.prototype.TestPoint=function(b){
return this.m_shape.TestPoint(this.m_body.GetTransform(),b)
};
P.prototype.RayCast=function(b,c){
return this.m_shape.RayCast(b,c,this.m_body.GetTransform())
};
P.prototype.GetMassData=function(b){
void 0===b&&(b=null);
null==b&&(b=new y);
this.m_shape.ComputeMass(b,
this.m_density);
return b
};
P.prototype.SetDensity=function(b){
void 0===b&&(b=0);
this.m_density=b
};
P.prototype.GetDensity=function(){
return this.m_density
};
P.prototype.GetFriction=function(){
return this.m_friction
};
P.prototype.SetFriction=function(b){
void 0===b&&(b=0);
this.m_friction=b
};
P.prototype.GetRestitution=function(){
return this.m_restitution
};
P.prototype.SetRestitution=function(b){
void 0===b&&(b=0);
this.m_restitution=b
};
P.prototype.GetAABB=function(){
return this.m_aabb
};
P.prototype.b2Fixture=
function(){
this.m_aabb=new n;
this.m_shape=this.m_next=this.m_body=this.m_userData=null;
this.m_restitution=this.m_friction=this.m_density=0
};
P.prototype.Create=function(b,c,d){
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
P.prototype.Destroy=function(){
this.m_shape=null
};
P.prototype.CreateProxy=function(b,c){
this.m_shape.ComputeAABB(this.m_aabb,
c);
this.m_proxy=b.CreateProxy(this.m_aabb,this)
};
P.prototype.DestroyProxy=function(b){
null!=this.m_proxy&&(b.DestroyProxy(this.m_proxy),this.m_proxy=null)
};
P.prototype.Synchronize=function(c,d,e){
if(this.m_proxy){
var f=new n,j=new n;
this.m_shape.ComputeAABB(f,d);
this.m_shape.ComputeAABB(j,e);
this.m_aabb.Combine(f,j);
d=b.SubtractVV(e.position,d.position);
c.MoveProxy(this.m_proxy,this.m_aabb,d)
}
};
aa.b2FixtureDef=function(){
this.filter=new L
};
aa.prototype.b2FixtureDef=function(){
this.userData=this.shape=
null;
this.friction=0.2;
this.density=this.restitution=0;
this.filter.categoryBits=1;
this.filter.maskBits=65535;
this.filter.groupIndex=0;
this.isSensor=!1
};
V.b2Island=function(){

};
V.prototype.b2Island=function(){
this.m_bodies=new Vector;
this.m_contacts=new Vector;
this.m_joints=new Vector
};
V.prototype.Initialize=function(b,c,d,e,f,j){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===d&&(d=0);
var g=0;
this.m_bodyCapacity=b;
this.m_contactCapacity=c;
this.m_jointCapacity=d;
this.m_jointCount=this.m_contactCount=
this.m_bodyCount=0;
this.m_allocator=e;
this.m_listener=f;
this.m_contactSolver=j;
for(g=this.m_bodies.length;
g<b;
g++)this.m_bodies[g]=null;
for(g=this.m_contacts.length;
g<c;
g++)this.m_contacts[g]=null;
for(g=this.m_joints.length;
g<d;
g++)this.m_joints[g]=null
};
V.prototype.Clear=function(){
this.m_jointCount=this.m_contactCount=this.m_bodyCount=0
};
V.prototype.Solve=function(c,d,e){
for(var f=0,g=0,s,f=0;
f<this.m_bodyCount;
++f)g=this.m_bodies[f],g.GetType()==t.b2_dynamicBody&&(g.m_linearVelocity.x+=c.dt*(d.x+
g.m_invMass*g.m_force.x),g.m_linearVelocity.y+=c.dt*(d.y+g.m_invMass*g.m_force.y),g.m_angularVelocity+=c.dt*g.m_invI*g.m_torque,g.m_linearVelocity.Multiply(b.Clamp(1-c.dt*g.m_linearDamping,0,1)),g.m_angularVelocity*=b.Clamp(1-c.dt*g.m_angularDamping,0,1));
this.m_contactSolver.Initialize(c,this.m_contacts,this.m_contactCount,this.m_allocator);
d=this.m_contactSolver;
d.InitVelocityConstraints(c);
for(f=0;
f<this.m_jointCount;
++f)s=this.m_joints[f],s.InitVelocityConstraints(c);
for(f=0;
f<c.velocityIterations;
++f){
for(g=
0;
g<this.m_jointCount;
++g)s=this.m_joints[g],s.SolveVelocityConstraints(c);
d.SolveVelocityConstraints()
}for(f=0;
f<this.m_jointCount;
++f)s=this.m_joints[f],s.FinalizeVelocityConstraints();
d.FinalizeVelocityConstraints();
for(f=0;
f<this.m_bodyCount;
++f)if(g=this.m_bodies[f],g.GetType()!=t.b2_staticBody){
var x=c.dt*g.m_linearVelocity.x,D=c.dt*g.m_linearVelocity.y;
x*x+D*D>j.b2_maxTranslationSquared&&(g.m_linearVelocity.Normalize(),g.m_linearVelocity.x*=j.b2_maxTranslation*c.inv_dt,g.m_linearVelocity.y*=
j.b2_maxTranslation*c.inv_dt);
x=c.dt*g.m_angularVelocity;
x*x>j.b2_maxRotationSquared&&(g.m_angularVelocity=0>g.m_angularVelocity?-j.b2_maxRotation*c.inv_dt:j.b2_maxRotation*c.inv_dt);
g.m_sweep.c0.SetV(g.m_sweep.c);
g.m_sweep.a0=g.m_sweep.a;
g.m_sweep.c.x+=c.dt*g.m_linearVelocity.x;
g.m_sweep.c.y+=c.dt*g.m_linearVelocity.y;
g.m_sweep.a+=c.dt*g.m_angularVelocity;
g.SynchronizeTransform()
}for(f=0;
f<c.positionIterations;
++f){
x=d.SolvePositionConstraints(j.b2_contactBaumgarte);
D=!0;
for(g=0;
g<this.m_jointCount;
++g)s=
this.m_joints[g],s=s.SolvePositionConstraints(j.b2_contactBaumgarte),D=D&&s;
if(x&&D)break
}this.Report(d.m_constraints);
if(e){
e=Number.MAX_VALUE;
d=j.b2_linearSleepTolerance*j.b2_linearSleepTolerance;
x=j.b2_angularSleepTolerance*j.b2_angularSleepTolerance;
for(f=0;
f<this.m_bodyCount;
++f)g=this.m_bodies[f],g.GetType()!=t.b2_staticBody&&(0==(g.m_flags&t.e_allowSleepFlag)&&(e=g.m_sleepTime=0),0==(g.m_flags&t.e_allowSleepFlag)||g.m_angularVelocity*g.m_angularVelocity>x||b.Dot(g.m_linearVelocity,g.m_linearVelocity)>
d?e=g.m_sleepTime=0:(g.m_sleepTime+=c.dt,e=b.Min(e,g.m_sleepTime)));
if(e>=j.b2_timeToSleep)for(f=0;
f<this.m_bodyCount;
++f)g=this.m_bodies[f],g.SetAwake(!1)
}
};
V.prototype.SolveTOI=function(b){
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
++c)if(d=this.m_bodies[c],d.GetType()!=t.b2_staticBody){
var f=b.dt*d.m_linearVelocity.x,g=b.dt*d.m_linearVelocity.y;
f*f+g*g>j.b2_maxTranslationSquared&&(d.m_linearVelocity.Normalize(),d.m_linearVelocity.x*=j.b2_maxTranslation*b.inv_dt,d.m_linearVelocity.y*=j.b2_maxTranslation*b.inv_dt);
f=b.dt*d.m_angularVelocity;
f*f>j.b2_maxRotationSquared&&(d.m_angularVelocity=0>d.m_angularVelocity?-j.b2_maxRotation*b.inv_dt:j.b2_maxRotation*b.inv_dt);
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
g=!0;
for(d=0;
d<this.m_jointCount;
++d)var s=this.m_joints[d].SolvePositionConstraints(j.b2_contactBaumgarte),g=g&&s;
if(f&&g)break
}this.Report(e.m_constraints)
};
V.prototype.Report=function(b){
if(null!=this.m_listener)for(var c=0;
c<this.m_contactCount;
++c){
for(var d=this.m_contacts[c],
e=b[c],f=0;
f<e.pointCount;
++f)V.s_impulse.normalImpulses[f]=e.points[f].normalImpulse,V.s_impulse.tangentImpulses[f]=e.points[f].tangentImpulse;
this.m_listener.PostSolve(d,V.s_impulse)
}
};
V.prototype.AddBody=function(b){
b.m_islandIndex=this.m_bodyCount;
this.m_bodies[this.m_bodyCount++]=b
};
V.prototype.AddContact=function(b){
this.m_contacts[this.m_contactCount++]=b
};
V.prototype.AddJoint=function(b){
this.m_joints[this.m_jointCount++]=b
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.b2Island.s_impulse=
new O
});
s.b2TimeStep=function(){

};
s.prototype.Set=function(b){
this.dt=b.dt;
this.inv_dt=b.inv_dt;
this.positionIterations=b.positionIterations;
this.velocityIterations=b.velocityIterations;
this.warmStarting=b.warmStarting
};
x.b2World=function(){
this.s_stack=new Vector;
this.m_contactManager=new R;
this.m_contactSolver=new N;
this.m_island=new V
};
x.prototype.b2World=function(b,c){
this.m_controllerList=this.m_jointList=this.m_contactList=this.m_bodyList=this.m_debugDraw=this.m_destructionListener=null;
this.m_controllerCount=
this.m_jointCount=this.m_contactCount=this.m_bodyCount=0;
x.m_warmStarting=!0;
x.m_continuousPhysics=!0;
this.m_allowSleep=c;
this.m_gravity=b;
this.m_inv_dt0=0;
this.m_contactManager.m_world=this;
this.m_groundBody=this.CreateBody(new G)
};
x.prototype.SetDestructionListener=function(b){
this.m_destructionListener=b
};
x.prototype.SetContactFilter=function(b){
this.m_contactManager.m_contactFilter=b
};
x.prototype.SetContactListener=function(b){
this.m_contactManager.m_contactListener=b
};
x.prototype.SetDebugDraw=
function(b){
this.m_debugDraw=b
};
x.prototype.SetBroadPhase=function(b){
var c=this.m_contactManager.m_broadPhase;
this.m_contactManager.m_broadPhase=b;
for(var d=this.m_bodyList;
d;
d=d.m_next)for(var e=d.m_fixtureList;
e;
e=e.m_next)e.m_proxy=b.CreateProxy(c.GetFatAABB(e.m_proxy),e)
};
x.prototype.Validate=function(){
this.m_contactManager.m_broadPhase.Validate()
};
x.prototype.GetProxyCount=function(){
return this.m_contactManager.m_broadPhase.GetProxyCount()
};
x.prototype.CreateBody=function(b){
if(!0==this.IsLocked())return null;

b=new t(b,this);
b.m_prev=null;
if(b.m_next=this.m_bodyList)this.m_bodyList.m_prev=b;
this.m_bodyList=b;
++this.m_bodyCount;
return b
};
x.prototype.DestroyBody=function(b){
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
x.prototype.CreateJoint=function(b){
var c=U.Create(b,null);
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

x.prototype.DestroyJoint=function(b){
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
U.Destroy(b,null);
--this.m_jointCount;
if(!1==c)for(b=e.GetContactList();
b;
)b.other==d&&b.contact.FlagForFiltering(),b=b.next
};
x.prototype.AddController=function(b){
b.m_next=this.m_controllerList;
b.m_prev=null;
this.m_controllerList=b;
b.m_world=this;
this.m_controllerCount++;
return b
};
x.prototype.RemoveController=function(b){
b.m_prev&&(b.m_prev.m_next=
b.m_next);
b.m_next&&(b.m_next.m_prev=b.m_prev);
this.m_controllerList==b&&(this.m_controllerList=b.m_next);
this.m_controllerCount--
};
x.prototype.CreateController=function(b){
if(b.m_world!=this)throw Error("Controller can only be a member of one world");
b.m_next=this.m_controllerList;
b.m_prev=null;
this.m_controllerList&&(this.m_controllerList.m_prev=b);
this.m_controllerList=b;
++this.m_controllerCount;
b.m_world=this;
return b
};
x.prototype.DestroyController=function(b){
b.Clear();
b.m_next&&(b.m_next.m_prev=
b.m_prev);
b.m_prev&&(b.m_prev.m_next=b.m_next);
b==this.m_controllerList&&(this.m_controllerList=b.m_next);
--this.m_controllerCount
};
x.prototype.SetWarmStarting=function(b){
x.m_warmStarting=b
};
x.prototype.SetContinuousPhysics=function(b){
x.m_continuousPhysics=b
};
x.prototype.GetBodyCount=function(){
return this.m_bodyCount
};
x.prototype.GetJointCount=function(){
return this.m_jointCount
};
x.prototype.GetContactCount=function(){
return this.m_contactCount
};
x.prototype.SetGravity=function(b){
this.m_gravity=
b
};
x.prototype.GetGravity=function(){
return this.m_gravity
};
x.prototype.GetGroundBody=function(){
return this.m_groundBody
};
x.prototype.Step=function(b,c,d){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===d&&(d=0);
this.m_flags&x.e_newFixture&&(this.m_contactManager.FindNewContacts(),this.m_flags&=~x.e_newFixture);
this.m_flags|=x.e_locked;
var e=x.s_timestep2;
e.dt=b;
e.velocityIterations=c;
e.positionIterations=d;
e.inv_dt=0<b?1/b:0;
e.dtRatio=this.m_inv_dt0*b;
e.warmStarting=x.m_warmStarting;
this.m_contactManager.Collide();

0<e.dt&&this.Solve(e);
x.m_continuousPhysics&&0<e.dt&&this.SolveTOI(e);
0<e.dt&&(this.m_inv_dt0=e.inv_dt);
this.m_flags&=~x.e_locked
};
x.prototype.ClearForces=function(){
for(var b=this.m_bodyList;
b;
b=b.m_next)b.m_force.SetZero(),b.m_torque=0
};
x.prototype.DrawDebugData=function(){
if(null!=this.m_debugDraw){
this.m_debugDraw.m_sprite.graphics.clear();
var b=this.m_debugDraw.GetFlags(),c,d,g;
new e;
new e;
new e;
var j;
new n;
new n;
new e;
new e;
new e;
new e;
var s=new f(0,0,0);
if(b&H.e_shapeBit)for(c=this.m_bodyList;
c;
c=
c.m_next){
j=c.m_xf;
for(d=c.GetFixtureList();
d;
d=d.m_next)g=d.GetShape(),!1==c.IsActive()?s.Set(0.5,0.5,0.3):c.GetType()==t.b2_staticBody?s.Set(0.5,0.9,0.5):c.GetType()==t.b2_kinematicBody?s.Set(0.5,0.5,0.9):!1==c.IsAwake()?s.Set(0.6,0.6,0.6):s.Set(0.9,0.7,0.7),this.DrawShape(g,j,s)
}if(b&H.e_jointBit)for(c=this.m_jointList;
c;
c=c.m_next)this.DrawJoint(c);
if(b&H.e_controllerBit)for(c=this.m_controllerList;
c;
c=c.m_next)c.Draw(this.m_debugDraw);
if(b&H.e_pairBit){
s.Set(0.3,0.9,0.9);
for(c=this.m_contactManager.m_contactList;
c;
c=
c.GetNext())g=c.GetFixtureA(),d=c.GetFixtureB(),g=g.GetAABB().GetCenter(),d=d.GetAABB().GetCenter(),this.m_debugDraw.DrawSegment(g,d,s)
}if(b&H.e_aabbBit){
g=this.m_contactManager.m_broadPhase;
j=[new e,new e,new e,new e];
for(c=this.m_bodyList;
c;
c=c.GetNext())if(!1!=c.IsActive())for(d=c.GetFixtureList();
d;
d=d.GetNext()){
var D=g.GetFatAABB(d.m_proxy);
j[0].Set(D.lowerBound.x,D.lowerBound.y);
j[1].Set(D.upperBound.x,D.lowerBound.y);
j[2].Set(D.upperBound.x,D.upperBound.y);
j[3].Set(D.lowerBound.x,D.upperBound.y);

this.m_debugDraw.DrawPolygon(j,4,s)
}
}if(b&H.e_centerOfMassBit)for(c=this.m_bodyList;
c;
c=c.m_next)j=x.s_xf,j.R=c.m_xf.R,j.position=c.GetWorldCenter(),this.m_debugDraw.DrawTransform(j)
}
};
x.prototype.QueryAABB=function(b,c){
var d=this.m_contactManager.m_broadPhase;
d.Query(function(c){
return b(d.GetUserData(c))
},c)
};
x.prototype.QueryShape=function(b,c,e){
void 0===e&&(e=null);
null==e&&(e=new d,e.SetIdentity());
var f=this.m_contactManager.m_broadPhase,g=new n;
c.ComputeAABB(g,e);
f.Query(function(d){
d=f.GetUserData(d)instanceof
P?f.GetUserData(d):null;
return E.TestOverlap(c,e,d.GetShape(),d.GetBody().GetTransform())?b(d):!0
},g)
};
x.prototype.QueryPoint=function(b,c){
var d=this.m_contactManager.m_broadPhase,e=new n;
e.lowerBound.Set(c.x-j.b2_linearSlop,c.y-j.b2_linearSlop);
e.upperBound.Set(c.x+j.b2_linearSlop,c.y+j.b2_linearSlop);
d.Query(function(e){
e=d.GetUserData(e)instanceof P?d.GetUserData(e):null;
return e.TestPoint(c)?b(e):!0
},e)
};
x.prototype.RayCast=function(b,c,d){
var f=this.m_contactManager.m_broadPhase,g=new z,j=new u(c,
d);
f.RayCast(function(j,s){
var x=f.GetUserData(s),x=x instanceof P?x:null;
if(x.RayCast(g,j)){
var D=g.fraction,m=new e((1-D)*c.x+D*d.x,(1-D)*c.y+D*d.y);
return b(x,m,g.normal,D)
}return j.maxFraction
},j)
};
x.prototype.RayCastOne=function(b,c){
var d;
this.RayCast(function(b,c,e,f){
void 0===f&&(f=0);
d=b;
return f
},b,c);
return d
};
x.prototype.RayCastAll=function(b,c){
var d=new Vector;
this.RayCast(function(b){
d[d.length]=b;
return 1
},b,c);
return d
};
x.prototype.GetBodyList=function(){
return this.m_bodyList
};
x.prototype.GetJointList=
function(){
return this.m_jointList
};
x.prototype.GetContactList=function(){
return this.m_contactList
};
x.prototype.IsLocked=function(){
return 0<(this.m_flags&x.e_locked)
};
x.prototype.Solve=function(b){
for(var c,d=this.m_controllerList;
d;
d=d.m_next)d.Step(b);
d=this.m_island;
d.Initialize(this.m_bodyCount,this.m_contactCount,this.m_jointCount,null,this.m_contactManager.m_contactListener,this.m_contactSolver);
for(c=this.m_bodyList;
c;
c=c.m_next)c.m_flags&=~t.e_islandFlag;
for(var e=this.m_contactList;
e;
e=
e.m_next)e.m_flags&=~F.e_islandFlag;
for(e=this.m_jointList;
e;
e=e.m_next)e.m_islandFlag=!1;
parseInt(this.m_bodyCount);
for(var e=this.s_stack,f=this.m_bodyList;
f;
f=f.m_next)if(!(f.m_flags&t.e_islandFlag)&&!(!1==f.IsAwake()||!1==f.IsActive())&&f.GetType()!=t.b2_staticBody){
d.Clear();
var g=0;
e[g++]=f;
for(f.m_flags|=t.e_islandFlag;
0<g;
)if(c=e[--g],d.AddBody(c),!1==c.IsAwake()&&c.SetAwake(!0),c.GetType()!=t.b2_staticBody){
for(var j,s=c.m_contactList;
s;
s=s.next)if(!(s.contact.m_flags&F.e_islandFlag)&&!(!0==
s.contact.IsSensor()||!1==s.contact.IsEnabled()||!1==s.contact.IsTouching()))d.AddContact(s.contact),s.contact.m_flags|=F.e_islandFlag,j=s.other,j.m_flags&t.e_islandFlag||(e[g++]=j,j.m_flags|=t.e_islandFlag);
for(c=c.m_jointList;
c;
c=c.next)!0!=c.joint.m_islandFlag&&(j=c.other,!1!=j.IsActive()&&(d.AddJoint(c.joint),c.joint.m_islandFlag=!0,j.m_flags&t.e_islandFlag||(e[g++]=j,j.m_flags|=t.e_islandFlag)))
}d.Solve(b,this.m_gravity,this.m_allowSleep);
for(g=0;
g<d.m_bodyCount;
++g)c=d.m_bodies[g],c.GetType()==
t.b2_staticBody&&(c.m_flags&=~t.e_islandFlag)
}for(g=0;
g<e.length&&e[g];
++g)e[g]=null;
for(c=this.m_bodyList;
c;
c=c.m_next)!1==c.IsAwake()||!1==c.IsActive()||c.GetType()!=t.b2_staticBody&&c.SynchronizeFixtures();
this.m_contactManager.FindNewContacts()
};
x.prototype.SolveTOI=function(b){
var c,d,e,f=this.m_island;
f.Initialize(this.m_bodyCount,j.b2_maxTOIContactsPerIsland,j.b2_maxTOIJointsPerIsland,null,this.m_contactManager.m_contactListener,this.m_contactSolver);
var g=x.s_queue;
for(c=this.m_bodyList;
c;
c=
c.m_next)c.m_flags&=~t.e_islandFlag,c.m_sweep.t0=0;
for(e=this.m_contactList;
e;
e=e.m_next)e.m_flags&=~(F.e_toiFlag|F.e_islandFlag);
for(e=this.m_jointList;
e;
e=e.m_next)e.m_islandFlag=!1;
for(;
){
var s=null,D=1;
for(e=this.m_contactList;
e;
e=e.m_next)if(!(!0==e.IsSensor()||!1==e.IsEnabled()||!1==e.IsContinuous())){
if(e.m_flags&F.e_toiFlag)c=e.m_toi;
else{
c=e.m_fixtureA;
d=e.m_fixtureB;
c=c.m_body;
d=d.m_body;
if((c.GetType()!=t.b2_dynamicBody||!1==c.IsAwake())&&(d.GetType()!=t.b2_dynamicBody||!1==d.IsAwake()))continue;

var m=c.m_sweep.t0;
c.m_sweep.t0<d.m_sweep.t0?(m=d.m_sweep.t0,c.m_sweep.Advance(m)):d.m_sweep.t0<c.m_sweep.t0&&(m=c.m_sweep.t0,d.m_sweep.Advance(m));
c=e.ComputeTOI(c.m_sweep,d.m_sweep);
j.b2Assert(0<=c&&1>=c);
0<c&&1>c&&(c=(1-c)*m+c,1<c&&(c=1));
e.m_toi=c;
e.m_flags|=F.e_toiFlag
}Number.MIN_VALUE<c&&c<D&&(s=e,D=c)
}if(null==s||1-100*Number.MIN_VALUE<D)break;
c=s.m_fixtureA;
d=s.m_fixtureB;
c=c.m_body;
d=d.m_body;
x.s_backupA.Set(c.m_sweep);
x.s_backupB.Set(d.m_sweep);
c.Advance(D);
d.Advance(D);
s.Update(this.m_contactManager.m_contactListener);

s.m_flags&=~F.e_toiFlag;
if(!0==s.IsSensor()||!1==s.IsEnabled())c.m_sweep.Set(x.s_backupA),d.m_sweep.Set(x.s_backupB),c.SynchronizeTransform(),d.SynchronizeTransform();
else if(!1!=s.IsTouching()){
c.GetType()!=t.b2_dynamicBody&&(c=d);
f.Clear();
s=e=0;
g[e+s++]=c;
for(c.m_flags|=t.e_islandFlag;
0<s;
)if(c=g[e++],--s,f.AddBody(c),!1==c.IsAwake()&&c.SetAwake(!0),c.GetType()==t.b2_dynamicBody){
for(d=c.m_contactList;
d&&f.m_contactCount!=f.m_contactCapacity;
d=d.next)if(!(d.contact.m_flags&F.e_islandFlag)&&!(!0==
d.contact.IsSensor()||!1==d.contact.IsEnabled()||!1==d.contact.IsTouching()))f.AddContact(d.contact),d.contact.m_flags|=F.e_islandFlag,m=d.other,m.m_flags&t.e_islandFlag||(m.GetType()!=t.b2_staticBody&&(m.Advance(D),m.SetAwake(!0)),g[e+s]=m,++s,m.m_flags|=t.e_islandFlag);
for(c=c.m_jointList;
c;
c=c.next)f.m_jointCount!=f.m_jointCapacity&&!0!=c.joint.m_islandFlag&&(m=c.other,!1!=m.IsActive()&&(f.AddJoint(c.joint),c.joint.m_islandFlag=!0,m.m_flags&t.e_islandFlag||(m.GetType()!=t.b2_staticBody&&(m.Advance(D),
m.SetAwake(!0)),g[e+s]=m,++s,m.m_flags|=t.e_islandFlag)))
}e=x.s_timestep;
e.warmStarting=!1;
e.dt=(1-D)*b.dt;
e.inv_dt=1/e.dt;
e.dtRatio=0;
e.velocityIterations=b.velocityIterations;
e.positionIterations=b.positionIterations;
f.SolveTOI(e);
for(D=D=0;
D<f.m_bodyCount;
++D)if(c=f.m_bodies[D],c.m_flags&=~t.e_islandFlag,!1!=c.IsAwake()&&c.GetType()==t.b2_dynamicBody){
c.SynchronizeFixtures();
for(d=c.m_contactList;
d;
d=d.next)d.contact.m_flags&=~F.e_toiFlag
}for(D=0;
D<f.m_contactCount;
++D)e=f.m_contacts[D],e.m_flags&=
~(F.e_toiFlag|F.e_islandFlag);
for(D=0;
D<f.m_jointCount;
++D)e=f.m_joints[D],e.m_islandFlag=!1;
this.m_contactManager.FindNewContacts()
}
}
};
x.prototype.DrawJoint=function(b){
var c=b.GetBodyA(),d=b.GetBodyB(),e=c.m_xf.position,f=d.m_xf.position,g=b.GetAnchorA(),j=b.GetAnchorB(),s=x.s_jointColor;
switch(b.m_type){
case U.e_distanceJoint:this.m_debugDraw.DrawSegment(g,j,s);
break;
case U.e_pulleyJoint:c=b instanceof Q?b:null;
b=c.GetGroundAnchorA();
c=c.GetGroundAnchorB();
this.m_debugDraw.DrawSegment(b,g,s);
this.m_debugDraw.DrawSegment(c,
j,s);
this.m_debugDraw.DrawSegment(b,c,s);
break;
case U.e_mouseJoint:this.m_debugDraw.DrawSegment(g,j,s);
break;
default:c!=this.m_groundBody&&this.m_debugDraw.DrawSegment(e,g,s),this.m_debugDraw.DrawSegment(g,j,s),d!=this.m_groundBody&&this.m_debugDraw.DrawSegment(f,j,s)
}
};
x.prototype.DrawShape=function(c,d,e){
switch(c.m_type){
case E.e_circleShape:var f=c instanceof B?c:null;
this.m_debugDraw.DrawSolidCircle(b.MulX(d,f.m_p),f.m_radius,d.R.col1,e);
break;
case E.e_polygonShape:f=c instanceof C?c:null;
c=
parseInt(f.GetVertexCount());
for(var g=f.GetVertices(),j=new Vector(c),f=0;
f<c;
++f)j[f]=b.MulX(d,g[f]);
this.m_debugDraw.DrawSolidPolygon(j,c,e);
break;
case E.e_edgeShape:f=c instanceof A?c:null,this.m_debugDraw.DrawSegment(b.MulX(d,f.GetVertex1()),b.MulX(d,f.GetVertex2()),e)
}
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.b2World.s_timestep2=new s;
Box2D.Dynamics.b2World.s_xf=new d;
Box2D.Dynamics.b2World.s_backupA=new c;
Box2D.Dynamics.b2World.s_backupB=new c;
Box2D.Dynamics.b2World.s_timestep=new s;

Box2D.Dynamics.b2World.s_queue=new Vector;
Box2D.Dynamics.b2World.s_jointColor=new f(0.5,0.8,0.8);
Box2D.Dynamics.b2World.e_newFixture=1;
Box2D.Dynamics.b2World.e_locked=2
})
})();

(function(){
var b=Box2D.Collision.Shapes.b2CircleShape,c=Box2D.Collision.Shapes.b2EdgeShape,d=Box2D.Collision.Shapes.b2PolygonShape,e=Box2D.Collision.Shapes.b2Shape,f=Box2D.Dynamics.Contacts.b2CircleContact,j=Box2D.Dynamics.Contacts.b2Contact,n=Box2D.Dynamics.Contacts.b2ContactConstraint,m=Box2D.Dynamics.Contacts.b2ContactConstraintPoint,g=Box2D.Dynamics.Contacts.b2ContactEdge,u=Box2D.Dynamics.Contacts.b2ContactFactory,z=Box2D.Dynamics.Contacts.b2ContactRegister,B=Box2D.Dynamics.Contacts.b2ContactResult,
A=Box2D.Dynamics.Contacts.b2ContactSolver,y=Box2D.Dynamics.Contacts.b2EdgeAndCircleContact,C=Box2D.Dynamics.Contacts.b2NullContact,E=Box2D.Dynamics.Contacts.b2PolyAndCircleContact,t=Box2D.Dynamics.Contacts.b2PolyAndEdgeContact,G=Box2D.Dynamics.Contacts.b2PolygonContact,I=Box2D.Dynamics.Contacts.b2PositionSolverManifold,O=Box2D.Dynamics.b2Body,K=Box2D.Dynamics.b2TimeStep,R=Box2D.Common.b2Settings,H=Box2D.Common.Math.b2Mat22,ea=Box2D.Common.Math.b2Math,L=Box2D.Common.Math.b2Vec2,P=Box2D.Collision.b2Collision,
aa=Box2D.Collision.b2ContactID,V=Box2D.Collision.b2Manifold,s=Box2D.Collision.b2TimeOfImpact,x=Box2D.Collision.b2TOIInput,F=Box2D.Collision.b2WorldManifold;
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
P.CollideCircles(this.m_manifold,this.m_fixtureA.GetShape()instanceof b?this.m_fixtureA.GetShape():null,c.m_xf,this.m_fixtureB.GetShape()instanceof b?this.m_fixtureB.GetShape():null,d.m_xf)
};
j.b2Contact=function(){
this.m_nodeA=new g;
this.m_nodeB=new g;
this.m_manifold=new V;
this.m_oldManifold=new V
};
j.prototype.GetManifold=function(){
return this.m_manifold
};
j.prototype.GetWorldManifold=function(b){
var c=this.m_fixtureA.GetBody(),
d=this.m_fixtureB.GetBody(),e=this.m_fixtureA.GetShape(),f=this.m_fixtureB.GetShape();
b.Initialize(this.m_manifold,c.GetTransform(),e.m_radius,d.GetTransform(),f.m_radius)
};
j.prototype.IsTouching=function(){
return(this.m_flags&j.e_touchingFlag)==j.e_touchingFlag
};
j.prototype.IsContinuous=function(){
return(this.m_flags&j.e_continuousFlag)==j.e_continuousFlag
};
j.prototype.SetSensor=function(b){
this.m_flags=b?this.m_flags|j.e_sensorFlag:this.m_flags&~j.e_sensorFlag
};
j.prototype.IsSensor=function(){
return(this.m_flags&
j.e_sensorFlag)==j.e_sensorFlag
};
j.prototype.SetEnabled=function(b){
this.m_flags=b?this.m_flags|j.e_enabledFlag:this.m_flags&~j.e_enabledFlag
};
j.prototype.IsEnabled=function(){
return(this.m_flags&j.e_enabledFlag)==j.e_enabledFlag
};
j.prototype.GetNext=function(){
return this.m_next
};
j.prototype.GetFixtureA=function(){
return this.m_fixtureA
};
j.prototype.GetFixtureB=function(){
return this.m_fixtureB
};
j.prototype.FlagForFiltering=function(){
this.m_flags|=j.e_filterFlag
};
j.prototype.b2Contact=function(){

};

j.prototype.Reset=function(b,c){
void 0===b&&(b=null);
void 0===c&&(c=null);
this.m_flags=j.e_enabledFlag;
if(!b||!c)this.m_fixtureB=this.m_fixtureA=null;
else{
if(b.IsSensor()||c.IsSensor())this.m_flags|=j.e_sensorFlag;
var d=b.GetBody(),e=c.GetBody();
if(d.GetType()!=O.b2_dynamicBody||d.IsBullet()||e.GetType()!=O.b2_dynamicBody||e.IsBullet())this.m_flags|=j.e_continuousFlag;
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
j.prototype.Update=function(b){
var c=this.m_oldManifold;
this.m_oldManifold=this.m_manifold;
this.m_manifold=c;
this.m_flags|=j.e_enabledFlag;
var d=!1,c=(this.m_flags&j.e_touchingFlag)==j.e_touchingFlag,f=this.m_fixtureA.m_body,g=this.m_fixtureB.m_body,s=this.m_fixtureA.m_aabb.TestOverlap(this.m_fixtureB.m_aabb);
if(this.m_flags&j.e_sensorFlag)s&&(d=this.m_fixtureA.GetShape(),
s=this.m_fixtureB.GetShape(),f=f.GetTransform(),g=g.GetTransform(),d=e.TestOverlap(d,f,s,g)),this.m_manifold.m_pointCount=0;
else{
this.m_flags=f.GetType()!=O.b2_dynamicBody||f.IsBullet()||g.GetType()!=O.b2_dynamicBody||g.IsBullet()?this.m_flags|j.e_continuousFlag:this.m_flags&~j.e_continuousFlag;
if(s){
this.Evaluate();
d=0<this.m_manifold.m_pointCount;
for(s=0;
s<this.m_manifold.m_pointCount;
++s){
var x=this.m_manifold.m_points[s];
x.m_normalImpulse=0;
x.m_tangentImpulse=0;
for(var m=x.m_id,n=0;
n<this.m_oldManifold.m_pointCount;
++n){
var F=
this.m_oldManifold.m_points[n];
if(F.m_id.key==m.key){
x.m_normalImpulse=F.m_normalImpulse;
x.m_tangentImpulse=F.m_tangentImpulse;
break
}
}
}
}else this.m_manifold.m_pointCount=0;
d!=c&&(f.SetAwake(!0),g.SetAwake(!0))
}this.m_flags=d?this.m_flags|j.e_touchingFlag:this.m_flags&~j.e_touchingFlag;
!1==c&&!0==d&&b.BeginContact(this);
!0==c&&!1==d&&b.EndContact(this);
0==(this.m_flags&j.e_sensorFlag)&&b.PreSolve(this,this.m_oldManifold)
};
j.prototype.Evaluate=function(){

};
j.prototype.ComputeTOI=function(b,c){
j.s_input.proxyA.Set(this.m_fixtureA.GetShape());

j.s_input.proxyB.Set(this.m_fixtureB.GetShape());
j.s_input.sweepA=b;
j.s_input.sweepB=c;
j.s_input.tolerance=R.b2_linearSlop;
return s.TimeOfImpact(j.s_input)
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
Box2D.Dynamics.Contacts.b2Contact.s_input=new x
});
n.b2ContactConstraint=function(){
this.localPlaneNormal=new L;
this.localPoint=new L;
this.normal=new L;
this.normalMass=new H;
this.K=new H
};
n.prototype.b2ContactConstraint=function(){
this.points=new Vector(R.b2_maxManifoldPoints);
for(var b=0;
b<R.b2_maxManifoldPoints;
b++)this.points[b]=new m
};
m.b2ContactConstraintPoint=function(){
this.localPoint=new L;
this.rA=new L;
this.rB=new L
};
g.b2ContactEdge=function(){

};
u.b2ContactFactory=function(){

};
u.prototype.b2ContactFactory=
function(b){
this.m_allocator=b;
this.InitializeRegisters()
};
u.prototype.AddType=function(b,c,d,e){
void 0===d&&(d=0);
void 0===e&&(e=0);
this.m_registers[d][e].createFcn=b;
this.m_registers[d][e].destroyFcn=c;
this.m_registers[d][e].primary=!0;
d!=e&&(this.m_registers[e][d].createFcn=b,this.m_registers[e][d].destroyFcn=c,this.m_registers[e][d].primary=!1)
};
u.prototype.InitializeRegisters=function(){
this.m_registers=new Vector(e.e_shapeTypeCount);
for(var b=0;
b<e.e_shapeTypeCount;
b++){
this.m_registers[b]=
new Vector(e.e_shapeTypeCount);
for(var c=0;
c<e.e_shapeTypeCount;
c++)this.m_registers[b][c]=new z
}this.AddType(f.Create,f.Destroy,e.e_circleShape,e.e_circleShape);
this.AddType(E.Create,E.Destroy,e.e_polygonShape,e.e_circleShape);
this.AddType(G.Create,G.Destroy,e.e_polygonShape,e.e_polygonShape);
this.AddType(y.Create,y.Destroy,e.e_edgeShape,e.e_circleShape);
this.AddType(t.Create,t.Destroy,e.e_polygonShape,e.e_edgeShape)
};
u.prototype.Create=function(b,c){
var d=parseInt(b.GetType()),e=parseInt(c.GetType()),
d=this.m_registers[d][e];
if(d.pool)return e=d.pool,d.pool=e.m_next,d.poolCount--,e.Reset(b,c),e;
e=d.createFcn;
return null!=e?(d.primary?(e=e(this.m_allocator),e.Reset(b,c)):(e=e(this.m_allocator),e.Reset(c,b)),e):null
};
u.prototype.Destroy=function(b){
0<b.m_manifold.m_pointCount&&(b.m_fixtureA.m_body.SetAwake(!0),b.m_fixtureB.m_body.SetAwake(!0));
var c=parseInt(b.m_fixtureA.GetType()),d=parseInt(b.m_fixtureB.GetType()),c=this.m_registers[c][d];
c.poolCount++;
b.m_next=c.pool;
c.pool=b;
c=c.destroyFcn;

c(b,this.m_allocator)
};
z.b2ContactRegister=function(){

};
B.b2ContactResult=function(){
this.position=new L;
this.normal=new L;
this.id=new aa
};
A.b2ContactSolver=function(){
this.m_step=new K;
this.m_constraints=new Vector
};
A.prototype.b2ContactSolver=function(){

};
A.prototype.Initialize=function(b,c,d,e){
void 0===d&&(d=0);
var f;
this.m_step.Set(b);
this.m_allocator=e;
for(this.m_constraintCount=d;
this.m_constraints.length<this.m_constraintCount;
)this.m_constraints[this.m_constraints.length]=new n;
for(b=0;
b<
d;
++b){
f=c[b];
e=f.m_fixtureA;
var g=f.m_fixtureB,j=e.m_shape.m_radius,s=g.m_shape.m_radius,x=e.m_body,m=g.m_body,F=f.GetManifold(),t=R.b2MixFriction(e.GetFriction(),g.GetFriction()),y=R.b2MixRestitution(e.GetRestitution(),g.GetRestitution()),u=x.m_linearVelocity.x,C=x.m_linearVelocity.y,B=m.m_linearVelocity.x,E=m.m_linearVelocity.y,z=x.m_angularVelocity,I=m.m_angularVelocity;
R.b2Assert(0<F.m_pointCount);
A.s_worldManifold.Initialize(F,x.m_xf,j,m.m_xf,s);
g=A.s_worldManifold.m_normal.x;
f=A.s_worldManifold.m_normal.y;

e=this.m_constraints[b];
e.bodyA=x;
e.bodyB=m;
e.manifold=F;
e.normal.x=g;
e.normal.y=f;
e.pointCount=F.m_pointCount;
e.friction=t;
e.restitution=y;
e.localPlaneNormal.x=F.m_localPlaneNormal.x;
e.localPlaneNormal.y=F.m_localPlaneNormal.y;
e.localPoint.x=F.m_localPoint.x;
e.localPoint.y=F.m_localPoint.y;
e.radius=j+s;
e.type=F.m_type;
for(j=0;
j<e.pointCount;
++j){
t=F.m_points[j];
s=e.points[j];
s.normalImpulse=t.m_normalImpulse;
s.tangentImpulse=t.m_tangentImpulse;
s.localPoint.SetV(t.m_localPoint);
var t=s.rA.x=A.s_worldManifold.m_points[j].x-
x.m_sweep.c.x,y=s.rA.y=A.s_worldManifold.m_points[j].y-x.m_sweep.c.y,G=s.rB.x=A.s_worldManifold.m_points[j].x-m.m_sweep.c.x,H=s.rB.y=A.s_worldManifold.m_points[j].y-m.m_sweep.c.y,O=t*f-y*g,K=G*f-H*g,O=O*O,K=K*K;
s.normalMass=1/(x.m_invMass+m.m_invMass+x.m_invI*O+m.m_invI*K);
var L=x.m_mass*x.m_invMass+m.m_mass*m.m_invMass,L=L+(x.m_mass*x.m_invI*O+m.m_mass*m.m_invI*K);
s.equalizedMass=1/L;
K=f;
L=-g;
O=t*L-y*K;
K=G*L-H*K;
O*=O;
K*=K;
s.tangentMass=1/(x.m_invMass+m.m_invMass+x.m_invI*O+m.m_invI*K);
s.velocityBias=
0;
t=e.normal.x*(B+-I*H-u- -z*y)+e.normal.y*(E+I*G-C-z*t);
t<-R.b2_velocityThreshold&&(s.velocityBias+=-e.restitution*t)
}2==e.pointCount&&(E=e.points[0],B=e.points[1],F=x.m_invMass,x=x.m_invI,u=m.m_invMass,m=m.m_invI,C=E.rA.x*f-E.rA.y*g,E=E.rB.x*f-E.rB.y*g,z=B.rA.x*f-B.rA.y*g,B=B.rB.x*f-B.rB.y*g,g=F+u+x*C*C+m*E*E,f=F+u+x*z*z+m*B*B,m=F+u+x*C*z+m*E*B,g*g<100*(g*f-m*m)?(e.K.col1.Set(g,m),e.K.col2.Set(m,f),e.K.GetInverse(e.normalMass)):e.pointCount=1)
}
};
A.prototype.InitVelocityConstraints=function(b){
for(var c=
0;
c<this.m_constraintCount;
++c){
var d=this.m_constraints[c],e=d.bodyA,f=d.bodyB,g=e.m_invMass,j=e.m_invI,s=f.m_invMass,x=f.m_invI,m=d.normal.x,n=d.normal.y,F=n,t=-m,y=0,u=0;
if(b.warmStarting){
u=d.pointCount;
for(y=0;
y<u;
++y){
var C=d.points[y];
C.normalImpulse*=b.dtRatio;
C.tangentImpulse*=b.dtRatio;
var A=C.normalImpulse*m+C.tangentImpulse*F,B=C.normalImpulse*n+C.tangentImpulse*t;
e.m_angularVelocity-=j*(C.rA.x*B-C.rA.y*A);
e.m_linearVelocity.x-=g*A;
e.m_linearVelocity.y-=g*B;
f.m_angularVelocity+=x*(C.rB.x*
B-C.rB.y*A);
f.m_linearVelocity.x+=s*A;
f.m_linearVelocity.y+=s*B
}
}else{
u=d.pointCount;
for(y=0;
y<u;
++y)e=d.points[y],e.normalImpulse=0,e.tangentImpulse=0
}
}
};
A.prototype.SolveVelocityConstraints=function(){
for(var b=0,c,d=0,e=0,f=0,g=0,j=0,s=0,x=0,m,n=0;
n<this.m_constraintCount;
++n){
var f=this.m_constraints[n],F=f.bodyA,t=f.bodyB,y=F.m_angularVelocity,u=t.m_angularVelocity,C=F.m_linearVelocity,A=t.m_linearVelocity,B=F.m_invMass,E=F.m_invI,z=t.m_invMass,I=t.m_invI,s=f.normal.x,G=x=f.normal.y;
m=-s;
j=f.friction;

for(b=0;
b<f.pointCount;
b++)c=f.points[b],d=A.x-u*c.rB.y-C.x+y*c.rA.y,e=A.y+u*c.rB.x-C.y-y*c.rA.x,d=d*G+e*m,d=c.tangentMass*-d,e=j*c.normalImpulse,e=ea.Clamp(c.tangentImpulse+d,-e,e),d=e-c.tangentImpulse,g=d*G,d*=m,C.x-=B*g,C.y-=B*d,y-=E*(c.rA.x*d-c.rA.y*g),A.x+=z*g,A.y+=z*d,u+=I*(c.rB.x*d-c.rB.y*g),c.tangentImpulse=e;
parseInt(f.pointCount);
if(1==f.pointCount)c=f.points[0],d=A.x+-u*c.rB.y-C.x- -y*c.rA.y,e=A.y+u*c.rB.x-C.y-y*c.rA.x,f=d*s+e*x,d=-c.normalMass*(f-c.velocityBias),e=c.normalImpulse+d,e=
0<e?e:0,d=e-c.normalImpulse,g=d*s,d*=x,C.x-=B*g,C.y-=B*d,y-=E*(c.rA.x*d-c.rA.y*g),A.x+=z*g,A.y+=z*d,u+=I*(c.rB.x*d-c.rB.y*g),c.normalImpulse=e;
else{
c=f.points[0];
var b=f.points[1],d=c.normalImpulse,j=b.normalImpulse,H=(A.x-u*c.rB.y-C.x+y*c.rA.y)*s+(A.y+u*c.rB.x-C.y-y*c.rA.x)*x,K=(A.x-u*b.rB.y-C.x+y*b.rA.y)*s+(A.y+u*b.rB.x-C.y-y*b.rA.x)*x,e=H-c.velocityBias,g=K-b.velocityBias;
m=f.K;
e-=m.col1.x*d+m.col2.x*j;
for(g-=m.col1.y*d+m.col2.y*j;
){
m=f.normalMass;
G=-(m.col1.x*e+m.col2.x*g);
m=-(m.col1.y*e+m.col2.y*
g);
if(0<=G&&0<=m){
d=G-d;
j=m-j;
f=d*s;
d*=x;
s*=j;
x*=j;
C.x-=B*(f+s);
C.y-=B*(d+x);
y-=E*(c.rA.x*d-c.rA.y*f+b.rA.x*x-b.rA.y*s);
A.x+=z*(f+s);
A.y+=z*(d+x);
u+=I*(c.rB.x*d-c.rB.y*f+b.rB.x*x-b.rB.y*s);
c.normalImpulse=G;
b.normalImpulse=m;
break
}G=-c.normalMass*e;
m=0;
K=f.K.col1.y*G+g;
if(0<=G&&0<=K){
d=G-d;
j=m-j;
f=d*s;
d*=x;
s*=j;
x*=j;
C.x-=B*(f+s);
C.y-=B*(d+x);
y-=E*(c.rA.x*d-c.rA.y*f+b.rA.x*x-b.rA.y*s);
A.x+=z*(f+s);
A.y+=z*(d+x);
u+=I*(c.rB.x*d-c.rB.y*f+b.rB.x*x-b.rB.y*s);
c.normalImpulse=G;
b.normalImpulse=m;
break
}G=0;

m=-b.normalMass*g;
H=f.K.col2.x*m+e;
if(0<=m&&0<=H){
d=G-d;
j=m-j;
f=d*s;
d*=x;
s*=j;
x*=j;
C.x-=B*(f+s);
C.y-=B*(d+x);
y-=E*(c.rA.x*d-c.rA.y*f+b.rA.x*x-b.rA.y*s);
A.x+=z*(f+s);
A.y+=z*(d+x);
u+=I*(c.rB.x*d-c.rB.y*f+b.rB.x*x-b.rB.y*s);
c.normalImpulse=G;
b.normalImpulse=m;
break
}m=G=0;
H=e;
K=g;
if(0<=H&&0<=K){
d=G-d;
j=m-j;
f=d*s;
d*=x;
s*=j;
x*=j;
C.x-=B*(f+s);
C.y-=B*(d+x);
y-=E*(c.rA.x*d-c.rA.y*f+b.rA.x*x-b.rA.y*s);
A.x+=z*(f+s);
A.y+=z*(d+x);
u+=I*(c.rB.x*d-c.rB.y*f+b.rB.x*x-b.rB.y*s);
c.normalImpulse=G;
b.normalImpulse=m;
break
}break
}
}F.m_angularVelocity=
y;
t.m_angularVelocity=u
}
};
A.prototype.FinalizeVelocityConstraints=function(){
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
A.prototype.SolvePositionConstraints=function(b){
void 0===b&&(b=0);
for(var c=0,d=0;
d<this.m_constraintCount;
d++){
var e=this.m_constraints[d],f=e.bodyA,g=e.bodyB,j=f.m_mass*f.m_invMass,s=f.m_mass*f.m_invI,x=g.m_mass*
g.m_invMass,m=g.m_mass*g.m_invI;
A.s_psm.Initialize(e);
for(var n=A.s_psm.m_normal,F=0;
F<e.pointCount;
F++){
var t=e.points[F],y=A.s_psm.m_points[F],u=A.s_psm.m_separations[F],C=y.x-f.m_sweep.c.x,B=y.y-f.m_sweep.c.y,E=y.x-g.m_sweep.c.x,y=y.y-g.m_sweep.c.y,c=c<u?c:u,u=ea.Clamp(b*(u+R.b2_linearSlop),-R.b2_maxLinearCorrection,0),u=-t.equalizedMass*u,t=u*n.x,u=u*n.y;
f.m_sweep.c.x-=j*t;
f.m_sweep.c.y-=j*u;
f.m_sweep.a-=s*(C*u-B*t);
f.SynchronizeTransform();
g.m_sweep.c.x+=x*t;
g.m_sweep.c.y+=x*u;
g.m_sweep.a+=m*
(E*u-y*t);
g.SynchronizeTransform()
}
}return c>-1.5*R.b2_linearSlop
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.Contacts.b2ContactSolver.s_worldManifold=new F;
Box2D.Dynamics.Contacts.b2ContactSolver.s_psm=new I
});
Box2D.inherit(y,Box2D.Dynamics.Contacts.b2Contact);
y.prototype.__super=Box2D.Dynamics.Contacts.b2Contact.prototype;
y.b2EdgeAndCircleContact=function(){
Box2D.Dynamics.Contacts.b2Contact.b2Contact.apply(this,arguments)
};
y.Create=function(){
return new y
};
y.Destroy=function(){

};
y.prototype.Reset=
function(b,c){
this.__super.Reset.call(this,b,c)
};
y.prototype.Evaluate=function(){
var d=this.m_fixtureA.GetBody(),e=this.m_fixtureB.GetBody();
this.b2CollideEdgeAndCircle(this.m_manifold,this.m_fixtureA.GetShape()instanceof c?this.m_fixtureA.GetShape():null,d.m_xf,this.m_fixtureB.GetShape()instanceof b?this.m_fixtureB.GetShape():null,e.m_xf)
};
y.prototype.b2CollideEdgeAndCircle=function(){

};
Box2D.inherit(C,Box2D.Dynamics.Contacts.b2Contact);
C.prototype.__super=Box2D.Dynamics.Contacts.b2Contact.prototype;

C.b2NullContact=function(){
Box2D.Dynamics.Contacts.b2Contact.b2Contact.apply(this,arguments)
};
C.prototype.b2NullContact=function(){
this.__super.b2Contact.call(this)
};
C.prototype.Evaluate=function(){

};
Box2D.inherit(E,Box2D.Dynamics.Contacts.b2Contact);
E.prototype.__super=Box2D.Dynamics.Contacts.b2Contact.prototype;
E.b2PolyAndCircleContact=function(){
Box2D.Dynamics.Contacts.b2Contact.b2Contact.apply(this,arguments)
};
E.Create=function(){
return new E
};
E.Destroy=function(){

};
E.prototype.Reset=function(b,
c){
this.__super.Reset.call(this,b,c);
R.b2Assert(b.GetType()==e.e_polygonShape);
R.b2Assert(c.GetType()==e.e_circleShape)
};
E.prototype.Evaluate=function(){
var c=this.m_fixtureA.m_body,e=this.m_fixtureB.m_body;
P.CollidePolygonAndCircle(this.m_manifold,this.m_fixtureA.GetShape()instanceof d?this.m_fixtureA.GetShape():null,c.m_xf,this.m_fixtureB.GetShape()instanceof b?this.m_fixtureB.GetShape():null,e.m_xf)
};
Box2D.inherit(t,Box2D.Dynamics.Contacts.b2Contact);
t.prototype.__super=Box2D.Dynamics.Contacts.b2Contact.prototype;

t.b2PolyAndEdgeContact=function(){
Box2D.Dynamics.Contacts.b2Contact.b2Contact.apply(this,arguments)
};
t.Create=function(){
return new t
};
t.Destroy=function(){

};
t.prototype.Reset=function(b,c){
this.__super.Reset.call(this,b,c);
R.b2Assert(b.GetType()==e.e_polygonShape);
R.b2Assert(c.GetType()==e.e_edgeShape)
};
t.prototype.Evaluate=function(){
var b=this.m_fixtureA.GetBody(),e=this.m_fixtureB.GetBody();
this.b2CollidePolyAndEdge(this.m_manifold,this.m_fixtureA.GetShape()instanceof d?this.m_fixtureA.GetShape():
null,b.m_xf,this.m_fixtureB.GetShape()instanceof c?this.m_fixtureB.GetShape():null,e.m_xf)
};
t.prototype.b2CollidePolyAndEdge=function(){

};
Box2D.inherit(G,Box2D.Dynamics.Contacts.b2Contact);
G.prototype.__super=Box2D.Dynamics.Contacts.b2Contact.prototype;
G.b2PolygonContact=function(){
Box2D.Dynamics.Contacts.b2Contact.b2Contact.apply(this,arguments)
};
G.Create=function(){
return new G
};
G.Destroy=function(){

};
G.prototype.Reset=function(b,c){
this.__super.Reset.call(this,b,c)
};
G.prototype.Evaluate=function(){
var b=
this.m_fixtureA.GetBody(),c=this.m_fixtureB.GetBody();
P.CollidePolygons(this.m_manifold,this.m_fixtureA.GetShape()instanceof d?this.m_fixtureA.GetShape():null,b.m_xf,this.m_fixtureB.GetShape()instanceof d?this.m_fixtureB.GetShape():null,c.m_xf)
};
I.b2PositionSolverManifold=function(){

};
I.prototype.b2PositionSolverManifold=function(){
this.m_normal=new L;
this.m_separations=new Vector_a2j_Number(R.b2_maxManifoldPoints);
this.m_points=new Vector(R.b2_maxManifoldPoints);
for(var b=0;
b<R.b2_maxManifoldPoints;
b++)this.m_points[b]=
new L
};
I.prototype.Initialize=function(b){
R.b2Assert(0<b.pointCount);
var c=0,d=0,e=0,f,g=0,j=0;
switch(b.type){
case V.e_circles:f=b.bodyA.m_xf.R;
e=b.localPoint;
c=b.bodyA.m_xf.position.x+(f.col1.x*e.x+f.col2.x*e.y);
d=b.bodyA.m_xf.position.y+(f.col1.y*e.x+f.col2.y*e.y);
f=b.bodyB.m_xf.R;
e=b.points[0].localPoint;
g=b.bodyB.m_xf.position.x+(f.col1.x*e.x+f.col2.x*e.y);
f=b.bodyB.m_xf.position.y+(f.col1.y*e.x+f.col2.y*e.y);
var e=g-c,j=f-d,s=e*e+j*j;
s>Number.MIN_VALUE*Number.MIN_VALUE?(s=Math.sqrt(s),this.m_normal.x=
e/s,this.m_normal.y=j/s):(this.m_normal.x=1,this.m_normal.y=0);
this.m_points[0].x=0.5*(c+g);
this.m_points[0].y=0.5*(d+f);
this.m_separations[0]=e*this.m_normal.x+j*this.m_normal.y-b.radius;
break;
case V.e_faceA:f=b.bodyA.m_xf.R;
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
case V.e_faceB:f=b.bodyB.m_xf.R;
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
Box2D.Dynamics.Contacts.b2PositionSolverManifold.circlePointA=new L;
Box2D.Dynamics.Contacts.b2PositionSolverManifold.circlePointB=
new L
})
})();

(function(){
var b=Box2D.Common.Math.b2Mat22,c=Box2D.Common.Math.b2Math,d=Box2D.Common.Math.b2Vec2,e=Box2D.Common.b2Color,f=Box2D.Dynamics.Controllers.b2BuoyancyController,j=Box2D.Dynamics.Controllers.b2ConstantAccelController,n=Box2D.Dynamics.Controllers.b2ConstantForceController,m=Box2D.Dynamics.Controllers.b2Controller,g=Box2D.Dynamics.Controllers.b2ControllerEdge,u=Box2D.Dynamics.Controllers.b2GravityController,z=Box2D.Dynamics.Controllers.b2TensorDampingController;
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
for(var e=new d,f=new d,g=0,j=0,m=c.GetFixtureList();
m;
m=m.GetNext()){
var n=new d,u=m.GetShape().ComputeSubmergedArea(this.normal,this.offset,c.GetTransform(),n),g=g+u;
e.x+=u*n.x;
e.y+=u*n.y;
var z=0,z=1,j=j+u*z;
f.x+=u*n.x*z;
f.y+=u*n.y*z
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
Box2D.inherit(j,Box2D.Dynamics.Controllers.b2Controller);
j.prototype.__super=Box2D.Dynamics.Controllers.b2Controller.prototype;

j.b2ConstantAccelController=function(){
Box2D.Dynamics.Controllers.b2Controller.b2Controller.apply(this,arguments);
this.A=new d(0,0)
};
j.prototype.Step=function(b){
b=new d(this.A.x*b.dt,this.A.y*b.dt);
for(var c=this.m_bodyList;
c;
c=c.nextBody){
var e=c.body;
e.IsAwake()&&e.SetLinearVelocity(new d(e.GetLinearVelocity().x+b.x,e.GetLinearVelocity().y+b.y))
}
};
Box2D.inherit(n,Box2D.Dynamics.Controllers.b2Controller);
n.prototype.__super=Box2D.Dynamics.Controllers.b2Controller.prototype;
n.b2ConstantForceController=
function(){
Box2D.Dynamics.Controllers.b2Controller.b2Controller.apply(this,arguments);
this.F=new d(0,0)
};
n.prototype.Step=function(){
for(var b=this.m_bodyList;
b;
b=b.nextBody){
var c=b.body;
c.IsAwake()&&c.ApplyForce(this.F,c.GetWorldCenter())
}
};
m.b2Controller=function(){

};
m.prototype.Step=function(){

};
m.prototype.Draw=function(){

};
m.prototype.AddBody=function(b){
var c=new g;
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
m.prototype.RemoveBody=function(b){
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
m.prototype.Clear=function(){
for(;
this.m_bodyList;
)this.RemoveBody(this.m_bodyList.body)
};
m.prototype.GetNext=function(){
return this.m_next
};
m.prototype.GetWorld=function(){
return this.m_world
};
m.prototype.GetBodyList=function(){
return this.m_bodyList
};
g.b2ControllerEdge=function(){

};
Box2D.inherit(u,Box2D.Dynamics.Controllers.b2Controller);
u.prototype.__super=Box2D.Dynamics.Controllers.b2Controller.prototype;

u.b2GravityController=function(){
Box2D.Dynamics.Controllers.b2Controller.b2Controller.apply(this,arguments);
this.G=1;
this.invSqr=!0
};
u.prototype.Step=function(){
var b=null,c=null,e=null,f=0,g=null,j=null,m=null,n=0,u=0,z=0;
if(this.invSqr)for(b=this.m_bodyList;
b;
b=b.nextBody){
c=b.body;
e=c.GetWorldCenter();
f=c.GetMass();
for(g=this.m_bodyList;
g!=b;
g=g.nextBody)j=g.body,m=j.GetWorldCenter(),n=m.x-e.x,u=m.y-e.y,z=n*n+u*u,z<Number.MIN_VALUE||(n=new d(n,u),n.Multiply(this.G/z/Math.sqrt(z)*f*j.GetMass()),
c.IsAwake()&&c.ApplyForce(n,e),n.Multiply(-1),j.IsAwake()&&j.ApplyForce(n,m))
}else for(b=this.m_bodyList;
b;
b=b.nextBody){
c=b.body;
e=c.GetWorldCenter();
f=c.GetMass();
for(g=this.m_bodyList;
g!=b;
g=g.nextBody)j=g.body,m=j.GetWorldCenter(),n=m.x-e.x,u=m.y-e.y,z=n*n+u*u,z<Number.MIN_VALUE||(n=new d(n,u),n.Multiply(this.G/z*f*j.GetMass()),c.IsAwake()&&c.ApplyForce(n,e),n.Multiply(-1),j.IsAwake()&&j.ApplyForce(n,m))
}
};
Box2D.inherit(z,Box2D.Dynamics.Controllers.b2Controller);
z.prototype.__super=Box2D.Dynamics.Controllers.b2Controller.prototype;

z.b2TensorDampingController=function(){
Box2D.Dynamics.Controllers.b2Controller.b2Controller.apply(this,arguments);
this.T=new b;
this.maxTimestep=0
};
z.prototype.SetAxisAligned=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
this.T.col1.x=-b;
this.T.col1.y=0;
this.T.col2.x=0;
this.T.col2.y=-c;
this.maxTimestep=0<b||0<c?1/Math.max(b,c):0
};
z.prototype.Step=function(b){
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
var b=Box2D.Common.b2Settings,c=Box2D.Common.Math.b2Mat22,d=Box2D.Common.Math.b2Mat33,e=Box2D.Common.Math.b2Math,f=Box2D.Common.Math.b2Vec2,j=Box2D.Common.Math.b2Vec3,n=Box2D.Dynamics.Joints.b2DistanceJoint,m=Box2D.Dynamics.Joints.b2DistanceJointDef,g=Box2D.Dynamics.Joints.b2FrictionJoint,u=Box2D.Dynamics.Joints.b2FrictionJointDef,z=Box2D.Dynamics.Joints.b2GearJoint,B=Box2D.Dynamics.Joints.b2GearJointDef,A=Box2D.Dynamics.Joints.b2Jacobian,y=Box2D.Dynamics.Joints.b2Joint,C=Box2D.Dynamics.Joints.b2JointDef,
E=Box2D.Dynamics.Joints.b2JointEdge,t=Box2D.Dynamics.Joints.b2LineJoint,G=Box2D.Dynamics.Joints.b2LineJointDef,I=Box2D.Dynamics.Joints.b2MouseJoint,O=Box2D.Dynamics.Joints.b2MouseJointDef,K=Box2D.Dynamics.Joints.b2PrismaticJoint,R=Box2D.Dynamics.Joints.b2PrismaticJointDef,H=Box2D.Dynamics.Joints.b2PulleyJoint,ea=Box2D.Dynamics.Joints.b2PulleyJointDef,L=Box2D.Dynamics.Joints.b2RevoluteJoint,P=Box2D.Dynamics.Joints.b2RevoluteJointDef,aa=Box2D.Dynamics.Joints.b2WeldJoint,V=Box2D.Dynamics.Joints.b2WeldJointDef;

Box2D.inherit(n,Box2D.Dynamics.Joints.b2Joint);
n.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
n.b2DistanceJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.m_localAnchor1=new f;
this.m_localAnchor2=new f;
this.m_u=new f
};
n.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchor1)
};
n.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor2)
};
n.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);

return new f(b*this.m_impulse*this.m_u.x,b*this.m_impulse*this.m_u.y)
};
n.prototype.GetReactionTorque=function(){
return 0
};
n.prototype.GetLength=function(){
return this.m_length
};
n.prototype.SetLength=function(b){
void 0===b&&(b=0);
this.m_length=b
};
n.prototype.GetFrequency=function(){
return this.m_frequencyHz
};
n.prototype.SetFrequency=function(b){
void 0===b&&(b=0);
this.m_frequencyHz=b
};
n.prototype.GetDampingRatio=function(){
return this.m_dampingRatio
};
n.prototype.SetDampingRatio=function(b){
void 0===
b&&(b=0);
this.m_dampingRatio=b
};
n.prototype.b2DistanceJoint=function(b){
this.__super.b2Joint.call(this,b);
this.m_localAnchor1.SetV(b.localAnchorA);
this.m_localAnchor2.SetV(b.localAnchorB);
this.m_length=b.length;
this.m_frequencyHz=b.frequencyHz;
this.m_dampingRatio=b.dampingRatio;
this.m_bias=this.m_gamma=this.m_impulse=0
};
n.prototype.InitVelocityConstraints=function(c){
var d,e=0,f=this.m_bodyA,g=this.m_bodyB;
d=f.m_xf.R;
var j=this.m_localAnchor1.x-f.m_sweep.localCenter.x,m=this.m_localAnchor1.y-f.m_sweep.localCenter.y,
e=d.col1.x*j+d.col2.x*m,m=d.col1.y*j+d.col2.y*m,j=e;
d=g.m_xf.R;
var l=this.m_localAnchor2.x-g.m_sweep.localCenter.x,q=this.m_localAnchor2.y-g.m_sweep.localCenter.y,e=d.col1.x*l+d.col2.x*q,q=d.col1.y*l+d.col2.y*q,l=e;
this.m_u.x=g.m_sweep.c.x+l-f.m_sweep.c.x-j;
this.m_u.y=g.m_sweep.c.y+q-f.m_sweep.c.y-m;
e=Math.sqrt(this.m_u.x*this.m_u.x+this.m_u.y*this.m_u.y);
e>b.b2_linearSlop?this.m_u.Multiply(1/e):this.m_u.SetZero();
d=j*this.m_u.y-m*this.m_u.x;
var n=l*this.m_u.y-q*this.m_u.x;
d=f.m_invMass+f.m_invI*
d*d+g.m_invMass+g.m_invI*n*n;
this.m_mass=0!=d?1/d:0;
if(0<this.m_frequencyHz){
var e=e-this.m_length,n=2*Math.PI*this.m_frequencyHz,r=this.m_mass*n*n;
this.m_gamma=c.dt*(2*this.m_mass*this.m_dampingRatio*n+c.dt*r);
this.m_gamma=0!=this.m_gamma?1/this.m_gamma:0;
this.m_bias=e*c.dt*r*this.m_gamma;
this.m_mass=d+this.m_gamma;
this.m_mass=0!=this.m_mass?1/this.m_mass:0
}c.warmStarting?(this.m_impulse*=c.dtRatio,c=this.m_impulse*this.m_u.x,d=this.m_impulse*this.m_u.y,f.m_linearVelocity.x-=f.m_invMass*c,f.m_linearVelocity.y-=
f.m_invMass*d,f.m_angularVelocity-=f.m_invI*(j*d-m*c),g.m_linearVelocity.x+=g.m_invMass*c,g.m_linearVelocity.y+=g.m_invMass*d,g.m_angularVelocity+=g.m_invI*(l*d-q*c)):this.m_impulse=0
};
n.prototype.SolveVelocityConstraints=function(){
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
n.prototype.SolvePositionConstraints=function(){
var c;
if(0<this.m_frequencyHz)return!0;
var d=this.m_bodyA,f=this.m_bodyB;
c=d.m_xf.R;
var g=this.m_localAnchor1.x-d.m_sweep.localCenter.x,j=this.m_localAnchor1.y-d.m_sweep.localCenter.y,m=c.col1.x*g+c.col2.x*j,j=c.col1.y*g+c.col2.y*j,g=m;
c=f.m_xf.R;
var n=this.m_localAnchor2.x-f.m_sweep.localCenter.x,l=this.m_localAnchor2.y-f.m_sweep.localCenter.y,m=c.col1.x*n+c.col2.x*
l,l=c.col1.y*n+c.col2.y*l,n=m,m=f.m_sweep.c.x+n-d.m_sweep.c.x-g,q=f.m_sweep.c.y+l-d.m_sweep.c.y-j;
c=Math.sqrt(m*m+q*q);
m/=c;
q/=c;
c-=this.m_length;
c=e.Clamp(c,-b.b2_maxLinearCorrection,b.b2_maxLinearCorrection);
var t=-this.m_mass*c;
this.m_u.Set(m,q);
m=t*this.m_u.x;
q=t*this.m_u.y;
d.m_sweep.c.x-=d.m_invMass*m;
d.m_sweep.c.y-=d.m_invMass*q;
d.m_sweep.a-=d.m_invI*(g*q-j*m);
f.m_sweep.c.x+=f.m_invMass*m;
f.m_sweep.c.y+=f.m_invMass*q;
f.m_sweep.a+=f.m_invI*(n*q-l*m);
d.SynchronizeTransform();
f.SynchronizeTransform();

return e.Abs(c)<b.b2_linearSlop
};
Box2D.inherit(m,Box2D.Dynamics.Joints.b2JointDef);
m.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
m.b2DistanceJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,arguments);
this.localAnchorA=new f;
this.localAnchorB=new f
};
m.prototype.b2DistanceJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=y.e_distanceJoint;
this.length=1;
this.dampingRatio=this.frequencyHz=0
};
m.prototype.Initialize=function(b,c,d,e){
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
Box2D.inherit(g,Box2D.Dynamics.Joints.b2Joint);
g.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
g.b2FrictionJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.m_localAnchorA=new f;
this.m_localAnchorB=new f;
this.m_linearMass=new c;
this.m_linearImpulse=
new f
};
g.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchorA)
};
g.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchorB)
};
g.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);
return new f(b*this.m_linearImpulse.x,b*this.m_linearImpulse.y)
};
g.prototype.GetReactionTorque=function(b){
void 0===b&&(b=0);
return b*this.m_angularImpulse
};
g.prototype.SetMaxForce=function(b){
void 0===b&&(b=0);
this.m_maxForce=b
};
g.prototype.GetMaxForce=function(){
return this.m_maxForce
};

g.prototype.SetMaxTorque=function(b){
void 0===b&&(b=0);
this.m_maxTorque=b
};
g.prototype.GetMaxTorque=function(){
return this.m_maxTorque
};
g.prototype.b2FrictionJoint=function(b){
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
g.prototype.InitVelocityConstraints=function(b){
var d,
e=0,f=this.m_bodyA,g=this.m_bodyB;
d=f.m_xf.R;
var j=this.m_localAnchorA.x-f.m_sweep.localCenter.x,m=this.m_localAnchorA.y-f.m_sweep.localCenter.y,e=d.col1.x*j+d.col2.x*m,m=d.col1.y*j+d.col2.y*m,j=e;
d=g.m_xf.R;
var l=this.m_localAnchorB.x-g.m_sweep.localCenter.x,q=this.m_localAnchorB.y-g.m_sweep.localCenter.y,e=d.col1.x*l+d.col2.x*q,q=d.col1.y*l+d.col2.y*q,l=e;
d=f.m_invMass;
var e=g.m_invMass,n=f.m_invI,r=g.m_invI,t=new c;
t.col1.x=d+e;
t.col2.x=0;
t.col1.y=0;
t.col2.y=d+e;
t.col1.x+=n*m*m;
t.col2.x+=-n*j*
m;
t.col1.y+=-n*j*m;
t.col2.y+=n*j*j;
t.col1.x+=r*q*q;
t.col2.x+=-r*l*q;
t.col1.y+=-r*l*q;
t.col2.y+=r*l*l;
t.GetInverse(this.m_linearMass);
this.m_angularMass=n+r;
0<this.m_angularMass&&(this.m_angularMass=1/this.m_angularMass);
b.warmStarting?(this.m_linearImpulse.x*=b.dtRatio,this.m_linearImpulse.y*=b.dtRatio,this.m_angularImpulse*=b.dtRatio,b=this.m_linearImpulse,f.m_linearVelocity.x-=d*b.x,f.m_linearVelocity.y-=d*b.y,f.m_angularVelocity-=n*(j*b.y-m*b.x+this.m_angularImpulse),g.m_linearVelocity.x+=e*b.x,
g.m_linearVelocity.y+=e*b.y,g.m_angularVelocity+=r*(l*b.y-q*b.x+this.m_angularImpulse)):(this.m_linearImpulse.SetZero(),this.m_angularImpulse=0)
};
g.prototype.SolveVelocityConstraints=function(b){
var c,d=0,g=this.m_bodyA,j=this.m_bodyB,m=g.m_linearVelocity,n=g.m_angularVelocity,l=j.m_linearVelocity,q=j.m_angularVelocity,t=g.m_invMass,r=j.m_invMass,u=g.m_invI,y=j.m_invI;
c=g.m_xf.R;
var C=this.m_localAnchorA.x-g.m_sweep.localCenter.x,z=this.m_localAnchorA.y-g.m_sweep.localCenter.y,d=c.col1.x*C+c.col2.x*
z,z=c.col1.y*C+c.col2.y*z,C=d;
c=j.m_xf.R;
var E=this.m_localAnchorB.x-j.m_sweep.localCenter.x,A=this.m_localAnchorB.y-j.m_sweep.localCenter.y,d=c.col1.x*E+c.col2.x*A,A=c.col1.y*E+c.col2.y*A,E=d,d=-this.m_angularMass*(q-n),B=this.m_angularImpulse;
c=b.dt*this.m_maxTorque;
this.m_angularImpulse=e.Clamp(this.m_angularImpulse+d,-c,c);
d=this.m_angularImpulse-B;
n-=u*d;
q+=y*d;
c=e.MulMV(this.m_linearMass,new f(-(l.x-q*A-m.x+n*z),-(l.y+q*E-m.y-n*C)));
d=this.m_linearImpulse.Copy();
this.m_linearImpulse.Add(c);

c=b.dt*this.m_maxForce;
this.m_linearImpulse.LengthSquared()>c*c&&(this.m_linearImpulse.Normalize(),this.m_linearImpulse.Multiply(c));
c=e.SubtractVV(this.m_linearImpulse,d);
m.x-=t*c.x;
m.y-=t*c.y;
n-=u*(C*c.y-z*c.x);
l.x+=r*c.x;
l.y+=r*c.y;
q+=y*(E*c.y-A*c.x);
g.m_angularVelocity=n;
j.m_angularVelocity=q
};
g.prototype.SolvePositionConstraints=function(){
return!0
};
Box2D.inherit(u,Box2D.Dynamics.Joints.b2JointDef);
u.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
u.b2FrictionJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,
arguments);
this.localAnchorA=new f;
this.localAnchorB=new f
};
u.prototype.b2FrictionJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=y.e_frictionJoint;
this.maxTorque=this.maxForce=0
};
u.prototype.Initialize=function(b,c,d){
this.bodyA=b;
this.bodyB=c;
this.localAnchorA.SetV(this.bodyA.GetLocalPoint(d));
this.localAnchorB.SetV(this.bodyB.GetLocalPoint(d))
};
Box2D.inherit(z,Box2D.Dynamics.Joints.b2Joint);
z.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
z.b2GearJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,
arguments);
this.m_groundAnchor1=new f;
this.m_groundAnchor2=new f;
this.m_localAnchor1=new f;
this.m_localAnchor2=new f;
this.m_J=new A
};
z.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchor1)
};
z.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor2)
};
z.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);
return new f(b*this.m_impulse*this.m_J.linearB.x,b*this.m_impulse*this.m_J.linearB.y)
};
z.prototype.GetReactionTorque=function(b){
void 0===
b&&(b=0);
var c=this.m_bodyB.m_xf.R,d=this.m_localAnchor1.x-this.m_bodyB.m_sweep.localCenter.x,e=this.m_localAnchor1.y-this.m_bodyB.m_sweep.localCenter.y,f=c.col1.x*d+c.col2.x*e,e=c.col1.y*d+c.col2.y*e;
return b*(this.m_impulse*this.m_J.angularB-f*this.m_impulse*this.m_J.linearB.y+e*this.m_impulse*this.m_J.linearB.x)
};
z.prototype.GetRatio=function(){
return this.m_ratio
};
z.prototype.SetRatio=function(b){
void 0===b&&(b=0);
this.m_ratio=b
};
z.prototype.b2GearJoint=function(b){
this.__super.b2Joint.call(this,
b);
var c=parseInt(b.joint1.m_type),d=parseInt(b.joint2.m_type);
this.m_prismatic2=this.m_revolute2=this.m_prismatic1=this.m_revolute1=null;
var e=0,f=0;
this.m_ground1=b.joint1.GetBodyA();
this.m_bodyA=b.joint1.GetBodyB();
c==y.e_revoluteJoint?(this.m_revolute1=b.joint1 instanceof L?b.joint1:null,this.m_groundAnchor1.SetV(this.m_revolute1.m_localAnchor1),this.m_localAnchor1.SetV(this.m_revolute1.m_localAnchor2),e=this.m_revolute1.GetJointAngle()):(this.m_prismatic1=b.joint1 instanceof K?b.joint1:null,
this.m_groundAnchor1.SetV(this.m_prismatic1.m_localAnchor1),this.m_localAnchor1.SetV(this.m_prismatic1.m_localAnchor2),e=this.m_prismatic1.GetJointTranslation());
this.m_ground2=b.joint2.GetBodyA();
this.m_bodyB=b.joint2.GetBodyB();
d==y.e_revoluteJoint?(this.m_revolute2=b.joint2 instanceof L?b.joint2:null,this.m_groundAnchor2.SetV(this.m_revolute2.m_localAnchor1),this.m_localAnchor2.SetV(this.m_revolute2.m_localAnchor2),f=this.m_revolute2.GetJointAngle()):(this.m_prismatic2=b.joint2 instanceof K?b.joint2:
null,this.m_groundAnchor2.SetV(this.m_prismatic2.m_localAnchor1),this.m_localAnchor2.SetV(this.m_prismatic2.m_localAnchor2),f=this.m_prismatic2.GetJointTranslation());
this.m_ratio=b.ratio;
this.m_constant=e+this.m_ratio*f;
this.m_impulse=0
};
z.prototype.InitVelocityConstraints=function(b){
var c=this.m_ground1,d=this.m_ground2,e=this.m_bodyA,f=this.m_bodyB,g=0,j=0,l=0,m=0,n=0,r=0;
this.m_J.SetZero();
this.m_revolute1?(this.m_J.angularA=-1,r+=e.m_invI):(c=c.m_xf.R,j=this.m_prismatic1.m_localXAxis1,g=c.col1.x*
j.x+c.col2.x*j.y,j=c.col1.y*j.x+c.col2.y*j.y,c=e.m_xf.R,l=this.m_localAnchor1.x-e.m_sweep.localCenter.x,m=this.m_localAnchor1.y-e.m_sweep.localCenter.y,n=c.col1.x*l+c.col2.x*m,m=c.col1.y*l+c.col2.y*m,l=n*j-m*g,this.m_J.linearA.Set(-g,-j),this.m_J.angularA=-l,r+=e.m_invMass+e.m_invI*l*l);
this.m_revolute2?(this.m_J.angularB=-this.m_ratio,r+=this.m_ratio*this.m_ratio*f.m_invI):(c=d.m_xf.R,j=this.m_prismatic2.m_localXAxis1,g=c.col1.x*j.x+c.col2.x*j.y,j=c.col1.y*j.x+c.col2.y*j.y,c=f.m_xf.R,l=this.m_localAnchor2.x-
f.m_sweep.localCenter.x,m=this.m_localAnchor2.y-f.m_sweep.localCenter.y,n=c.col1.x*l+c.col2.x*m,m=c.col1.y*l+c.col2.y*m,l=n*j-m*g,this.m_J.linearB.Set(-this.m_ratio*g,-this.m_ratio*j),this.m_J.angularB=-this.m_ratio*l,r+=this.m_ratio*this.m_ratio*(f.m_invMass+f.m_invI*l*l));
this.m_mass=0<r?1/r:0;
b.warmStarting?(e.m_linearVelocity.x+=e.m_invMass*this.m_impulse*this.m_J.linearA.x,e.m_linearVelocity.y+=e.m_invMass*this.m_impulse*this.m_J.linearA.y,e.m_angularVelocity+=e.m_invI*this.m_impulse*this.m_J.angularA,
f.m_linearVelocity.x+=f.m_invMass*this.m_impulse*this.m_J.linearB.x,f.m_linearVelocity.y+=f.m_invMass*this.m_impulse*this.m_J.linearB.y,f.m_angularVelocity+=f.m_invI*this.m_impulse*this.m_J.angularB):this.m_impulse=0
};
z.prototype.SolveVelocityConstraints=function(){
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
z.prototype.SolvePositionConstraints=function(){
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
Box2D.inherit(B,Box2D.Dynamics.Joints.b2JointDef);
B.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;

B.b2GearJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,arguments)
};
B.prototype.b2GearJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=y.e_gearJoint;
this.joint2=this.joint1=null;
this.ratio=1
};
A.b2Jacobian=function(){
this.linearA=new f;
this.linearB=new f
};
A.prototype.SetZero=function(){
this.linearA.SetZero();
this.angularA=0;
this.linearB.SetZero();
this.angularB=0
};
A.prototype.Set=function(b,c,d,e){
void 0===c&&(c=0);
void 0===e&&(e=0);
this.linearA.SetV(b);
this.angularA=
c;
this.linearB.SetV(d);
this.angularB=e
};
A.prototype.Compute=function(b,c,d,e){
void 0===c&&(c=0);
void 0===e&&(e=0);
return this.linearA.x*b.x+this.linearA.y*b.y+this.angularA*c+(this.linearB.x*d.x+this.linearB.y*d.y)+this.angularB*e
};
y.b2Joint=function(){
this.m_edgeA=new E;
this.m_edgeB=new E;
this.m_localCenterA=new f;
this.m_localCenterB=new f
};
y.prototype.GetType=function(){
return this.m_type
};
y.prototype.GetAnchorA=function(){
return null
};
y.prototype.GetAnchorB=function(){
return null
};
y.prototype.GetReactionForce=
function(){
return null
};
y.prototype.GetReactionTorque=function(){
return 0
};
y.prototype.GetBodyA=function(){
return this.m_bodyA
};
y.prototype.GetBodyB=function(){
return this.m_bodyB
};
y.prototype.GetNext=function(){
return this.m_next
};
y.prototype.GetUserData=function(){
return this.m_userData
};
y.prototype.SetUserData=function(b){
this.m_userData=b
};
y.prototype.IsActive=function(){
return this.m_bodyA.IsActive()&&this.m_bodyB.IsActive()
};
y.Create=function(b){
var c=null;
switch(b.type){
case y.e_distanceJoint:c=
new n(b instanceof m?b:null);
break;
case y.e_mouseJoint:c=new I(b instanceof O?b:null);
break;
case y.e_prismaticJoint:c=new K(b instanceof R?b:null);
break;
case y.e_revoluteJoint:c=new L(b instanceof P?b:null);
break;
case y.e_pulleyJoint:c=new H(b instanceof ea?b:null);
break;
case y.e_gearJoint:c=new z(b instanceof B?b:null);
break;
case y.e_lineJoint:c=new t(b instanceof G?b:null);
break;
case y.e_weldJoint:c=new aa(b instanceof V?b:null);
break;
case y.e_frictionJoint:c=new g(b instanceof u?b:null)
}return c
};

y.Destroy=function(){

};
y.prototype.b2Joint=function(c){
b.b2Assert(c.bodyA!=c.bodyB);
this.m_type=c.type;
this.m_next=this.m_prev=null;
this.m_bodyA=c.bodyA;
this.m_bodyB=c.bodyB;
this.m_collideConnected=c.collideConnected;
this.m_islandFlag=!1;
this.m_userData=c.userData
};
y.prototype.InitVelocityConstraints=function(){

};
y.prototype.SolveVelocityConstraints=function(){

};
y.prototype.FinalizeVelocityConstraints=function(){

};
y.prototype.SolvePositionConstraints=function(){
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
C.b2JointDef=function(){

};
C.prototype.b2JointDef=function(){
this.type=y.e_unknownJoint;
this.bodyB=this.bodyA=this.userData=null;
this.collideConnected=!1
};
E.b2JointEdge=function(){

};
Box2D.inherit(t,Box2D.Dynamics.Joints.b2Joint);
t.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
t.b2LineJoint=function(){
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
t.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchor1)
};
t.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor2)
};
t.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);
return new f(b*(this.m_impulse.x*this.m_perp.x+(this.m_motorImpulse+this.m_impulse.y)*this.m_axis.x),b*(this.m_impulse.x*this.m_perp.y+
(this.m_motorImpulse+this.m_impulse.y)*this.m_axis.y))
};
t.prototype.GetReactionTorque=function(b){
void 0===b&&(b=0);
return b*this.m_impulse.y
};
t.prototype.GetJointTranslation=function(){
var b=this.m_bodyA,c=this.m_bodyB,d=b.GetWorldPoint(this.m_localAnchor1),e=c.GetWorldPoint(this.m_localAnchor2),c=e.x-d.x,d=e.y-d.y,b=b.GetWorldVector(this.m_localXAxis1);
return b.x*c+b.y*d
};
t.prototype.GetJointSpeed=function(){
var b=this.m_bodyA,c=this.m_bodyB,d;
d=b.m_xf.R;
var e=this.m_localAnchor1.x-b.m_sweep.localCenter.x,
f=this.m_localAnchor1.y-b.m_sweep.localCenter.y,g=d.col1.x*e+d.col2.x*f,f=d.col1.y*e+d.col2.y*f,e=g;
d=c.m_xf.R;
var j=this.m_localAnchor2.x-c.m_sweep.localCenter.x,l=this.m_localAnchor2.y-c.m_sweep.localCenter.y,g=d.col1.x*j+d.col2.x*l,l=d.col1.y*j+d.col2.y*l,j=g;
d=c.m_sweep.c.x+j-(b.m_sweep.c.x+e);
var g=c.m_sweep.c.y+l-(b.m_sweep.c.y+f),m=b.GetWorldVector(this.m_localXAxis1),n=b.m_linearVelocity,r=c.m_linearVelocity,b=b.m_angularVelocity,c=c.m_angularVelocity;
return d*-b*m.y+g*b*m.x+(m.x*(r.x+-c*
l-n.x- -b*f)+m.y*(r.y+c*j-n.y-b*e))
};
t.prototype.IsLimitEnabled=function(){
return this.m_enableLimit
};
t.prototype.EnableLimit=function(b){
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_enableLimit=b
};
t.prototype.GetLowerLimit=function(){
return this.m_lowerTranslation
};
t.prototype.GetUpperLimit=function(){
return this.m_upperTranslation
};
t.prototype.SetLimits=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_lowerTranslation=b;
this.m_upperTranslation=
c
};
t.prototype.IsMotorEnabled=function(){
return this.m_enableMotor
};
t.prototype.EnableMotor=function(b){
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_enableMotor=b
};
t.prototype.SetMotorSpeed=function(b){
void 0===b&&(b=0);
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_motorSpeed=b
};
t.prototype.GetMotorSpeed=function(){
return this.m_motorSpeed
};
t.prototype.SetMaxMotorForce=function(b){
void 0===b&&(b=0);
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_maxMotorForce=
b
};
t.prototype.GetMaxMotorForce=function(){
return this.m_maxMotorForce
};
t.prototype.GetMotorForce=function(){
return this.m_motorImpulse
};
t.prototype.b2LineJoint=function(b){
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
this.m_limitState=y.e_inactiveLimit;
this.m_axis.SetZero();
this.m_perp.SetZero()
};
t.prototype.InitVelocityConstraints=function(c){
var d=this.m_bodyA,f=this.m_bodyB,g,j=0;
this.m_localCenterA.SetV(d.GetLocalCenter());
this.m_localCenterB.SetV(f.GetLocalCenter());
var m=d.GetTransform();
f.GetTransform();
g=d.m_xf.R;
var n=this.m_localAnchor1.x-
this.m_localCenterA.x,l=this.m_localAnchor1.y-this.m_localCenterA.y,j=g.col1.x*n+g.col2.x*l,l=g.col1.y*n+g.col2.y*l,n=j;
g=f.m_xf.R;
var q=this.m_localAnchor2.x-this.m_localCenterB.x,t=this.m_localAnchor2.y-this.m_localCenterB.y,j=g.col1.x*q+g.col2.x*t,t=g.col1.y*q+g.col2.y*t,q=j;
g=f.m_sweep.c.x+q-d.m_sweep.c.x-n;
j=f.m_sweep.c.y+t-d.m_sweep.c.y-l;
this.m_invMassA=d.m_invMass;
this.m_invMassB=f.m_invMass;
this.m_invIA=d.m_invI;
this.m_invIB=f.m_invI;
this.m_axis.SetV(e.MulMV(m.R,this.m_localXAxis1));
this.m_a1=
(g+n)*this.m_axis.y-(j+l)*this.m_axis.x;
this.m_a2=q*this.m_axis.y-t*this.m_axis.x;
this.m_motorMass=this.m_invMassA+this.m_invMassB+this.m_invIA*this.m_a1*this.m_a1+this.m_invIB*this.m_a2*this.m_a2;
this.m_motorMass=this.m_motorMass>Number.MIN_VALUE?1/this.m_motorMass:0;
this.m_perp.SetV(e.MulMV(m.R,this.m_localYAxis1));
this.m_s1=(g+n)*this.m_perp.y-(j+l)*this.m_perp.x;
this.m_s2=q*this.m_perp.y-t*this.m_perp.x;
m=this.m_invMassA;
n=this.m_invMassB;
l=this.m_invIA;
q=this.m_invIB;
this.m_K.col1.x=m+n+l*this.m_s1*
this.m_s1+q*this.m_s2*this.m_s2;
this.m_K.col1.y=l*this.m_s1*this.m_a1+q*this.m_s2*this.m_a2;
this.m_K.col2.x=this.m_K.col1.y;
this.m_K.col2.y=m+n+l*this.m_a1*this.m_a1+q*this.m_a2*this.m_a2;
this.m_enableLimit?(g=this.m_axis.x*g+this.m_axis.y*j,e.Abs(this.m_upperTranslation-this.m_lowerTranslation)<2*b.b2_linearSlop?this.m_limitState=y.e_equalLimits:g<=this.m_lowerTranslation?this.m_limitState!=y.e_atLowerLimit&&(this.m_limitState=y.e_atLowerLimit,this.m_impulse.y=0):g>=this.m_upperTranslation?this.m_limitState!=
y.e_atUpperLimit&&(this.m_limitState=y.e_atUpperLimit,this.m_impulse.y=0):(this.m_limitState=y.e_inactiveLimit,this.m_impulse.y=0)):this.m_limitState=y.e_inactiveLimit;
!1==this.m_enableMotor&&(this.m_motorImpulse=0);
c.warmStarting?(this.m_impulse.x*=c.dtRatio,this.m_impulse.y*=c.dtRatio,this.m_motorImpulse*=c.dtRatio,c=this.m_impulse.x*this.m_perp.x+(this.m_motorImpulse+this.m_impulse.y)*this.m_axis.x,g=this.m_impulse.x*this.m_perp.y+(this.m_motorImpulse+this.m_impulse.y)*this.m_axis.y,j=this.m_impulse.x*
this.m_s1+(this.m_motorImpulse+this.m_impulse.y)*this.m_a1,m=this.m_impulse.x*this.m_s2+(this.m_motorImpulse+this.m_impulse.y)*this.m_a2,d.m_linearVelocity.x-=this.m_invMassA*c,d.m_linearVelocity.y-=this.m_invMassA*g,d.m_angularVelocity-=this.m_invIA*j,f.m_linearVelocity.x+=this.m_invMassB*c,f.m_linearVelocity.y+=this.m_invMassB*g,f.m_angularVelocity+=this.m_invIB*m):(this.m_impulse.SetZero(),this.m_motorImpulse=0)
};
t.prototype.SolveVelocityConstraints=function(b){
var c=this.m_bodyA,d=this.m_bodyB,
g=c.m_linearVelocity,j=c.m_angularVelocity,m=d.m_linearVelocity,n=d.m_angularVelocity,l=0,q=0,t=0,r=0;
this.m_enableMotor&&this.m_limitState!=y.e_equalLimits&&(r=this.m_motorMass*(this.m_motorSpeed-(this.m_axis.x*(m.x-g.x)+this.m_axis.y*(m.y-g.y)+this.m_a2*n-this.m_a1*j)),l=this.m_motorImpulse,q=b.dt*this.m_maxMotorForce,this.m_motorImpulse=e.Clamp(this.m_motorImpulse+r,-q,q),r=this.m_motorImpulse-l,l=r*this.m_axis.x,q=r*this.m_axis.y,t=r*this.m_a1,r*=this.m_a2,g.x-=this.m_invMassA*l,g.y-=this.m_invMassA*
q,j-=this.m_invIA*t,m.x+=this.m_invMassB*l,m.y+=this.m_invMassB*q,n+=this.m_invIB*r);
q=this.m_perp.x*(m.x-g.x)+this.m_perp.y*(m.y-g.y)+this.m_s2*n-this.m_s1*j;
this.m_enableLimit&&this.m_limitState!=y.e_inactiveLimit?(t=this.m_axis.x*(m.x-g.x)+this.m_axis.y*(m.y-g.y)+this.m_a2*n-this.m_a1*j,l=this.m_impulse.Copy(),b=this.m_K.Solve(new f,-q,-t),this.m_impulse.Add(b),this.m_limitState==y.e_atLowerLimit?this.m_impulse.y=e.Max(this.m_impulse.y,0):this.m_limitState==y.e_atUpperLimit&&(this.m_impulse.y=
e.Min(this.m_impulse.y,0)),q=-q-(this.m_impulse.y-l.y)*this.m_K.col2.x,t=0!=this.m_K.col1.x?q/this.m_K.col1.x+l.x:l.x,this.m_impulse.x=t,b.x=this.m_impulse.x-l.x,b.y=this.m_impulse.y-l.y,l=b.x*this.m_perp.x+b.y*this.m_axis.x,q=b.x*this.m_perp.y+b.y*this.m_axis.y,t=b.x*this.m_s1+b.y*this.m_a1,r=b.x*this.m_s2+b.y*this.m_a2):(b=0!=this.m_K.col1.x?-q/this.m_K.col1.x:0,this.m_impulse.x+=b,l=b*this.m_perp.x,q=b*this.m_perp.y,t=b*this.m_s1,r=b*this.m_s2);
g.x-=this.m_invMassA*l;
g.y-=this.m_invMassA*q;
j-=
this.m_invIA*t;
m.x+=this.m_invMassB*l;
m.y+=this.m_invMassB*q;
n+=this.m_invIB*r;
c.m_linearVelocity.SetV(g);
c.m_angularVelocity=j;
d.m_linearVelocity.SetV(m);
d.m_angularVelocity=n
};
t.prototype.SolvePositionConstraints=function(){
var d=this.m_bodyA,g=this.m_bodyB,j=d.m_sweep.c,m=d.m_sweep.a,n=g.m_sweep.c,t=g.m_sweep.a,u,l=0,q=0,y=0,r=0,C=0,z=0,q=!1,E=0,A=c.FromAngle(m),y=c.FromAngle(t);
u=A;
var z=this.m_localAnchor1.x-this.m_localCenterA.x,B=this.m_localAnchor1.y-this.m_localCenterA.y,l=u.col1.x*z+u.col2.x*
B,B=u.col1.y*z+u.col2.y*B,z=l;
u=y;
y=this.m_localAnchor2.x-this.m_localCenterB.x;
r=this.m_localAnchor2.y-this.m_localCenterB.y;
l=u.col1.x*y+u.col2.x*r;
r=u.col1.y*y+u.col2.y*r;
y=l;
u=n.x+y-j.x-z;
l=n.y+r-j.y-B;
if(this.m_enableLimit){
this.m_axis=e.MulMV(A,this.m_localXAxis1);
this.m_a1=(u+z)*this.m_axis.y-(l+B)*this.m_axis.x;
this.m_a2=y*this.m_axis.y-r*this.m_axis.x;
var G=this.m_axis.x*u+this.m_axis.y*l;
e.Abs(this.m_upperTranslation-this.m_lowerTranslation)<2*b.b2_linearSlop?(E=e.Clamp(G,-b.b2_maxLinearCorrection,
b.b2_maxLinearCorrection),C=e.Abs(G),q=!0):G<=this.m_lowerTranslation?(E=e.Clamp(G-this.m_lowerTranslation+b.b2_linearSlop,-b.b2_maxLinearCorrection,0),C=this.m_lowerTranslation-G,q=!0):G>=this.m_upperTranslation&&(E=e.Clamp(G-this.m_upperTranslation+b.b2_linearSlop,0,b.b2_maxLinearCorrection),C=G-this.m_upperTranslation,q=!0)
}this.m_perp=e.MulMV(A,this.m_localYAxis1);
this.m_s1=(u+z)*this.m_perp.y-(l+B)*this.m_perp.x;
this.m_s2=y*this.m_perp.y-r*this.m_perp.x;
A=new f;
B=this.m_perp.x*u+this.m_perp.y*
l;
C=e.Max(C,e.Abs(B));
z=0;
q?(q=this.m_invMassA,y=this.m_invMassB,r=this.m_invIA,u=this.m_invIB,this.m_K.col1.x=q+y+r*this.m_s1*this.m_s1+u*this.m_s2*this.m_s2,this.m_K.col1.y=r*this.m_s1*this.m_a1+u*this.m_s2*this.m_a2,this.m_K.col2.x=this.m_K.col1.y,this.m_K.col2.y=q+y+r*this.m_a1*this.m_a1+u*this.m_a2*this.m_a2,this.m_K.Solve(A,-B,-E)):(q=this.m_invMassA,y=this.m_invMassB,r=this.m_invIA,u=this.m_invIB,E=q+y+r*this.m_s1*this.m_s1+u*this.m_s2*this.m_s2,A.x=0!=E?-B/E:0,A.y=0);
E=A.x*this.m_perp.x+A.y*
this.m_axis.x;
q=A.x*this.m_perp.y+A.y*this.m_axis.y;
B=A.x*this.m_s1+A.y*this.m_a1;
A=A.x*this.m_s2+A.y*this.m_a2;
j.x-=this.m_invMassA*E;
j.y-=this.m_invMassA*q;
m-=this.m_invIA*B;
n.x+=this.m_invMassB*E;
n.y+=this.m_invMassB*q;
t+=this.m_invIB*A;
d.m_sweep.a=m;
g.m_sweep.a=t;
d.SynchronizeTransform();
g.SynchronizeTransform();
return C<=b.b2_linearSlop&&z<=b.b2_angularSlop
};
Box2D.inherit(G,Box2D.Dynamics.Joints.b2JointDef);
G.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
G.b2LineJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,
arguments);
this.localAnchorA=new f;
this.localAnchorB=new f;
this.localAxisA=new f
};
G.prototype.b2LineJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=y.e_lineJoint;
this.localAxisA.Set(1,0);
this.enableLimit=!1;
this.upperTranslation=this.lowerTranslation=0;
this.enableMotor=!1;
this.motorSpeed=this.maxMotorForce=0
};
G.prototype.Initialize=function(b,c,d,e){
this.bodyA=b;
this.bodyB=c;
this.localAnchorA=this.bodyA.GetLocalPoint(d);
this.localAnchorB=this.bodyB.GetLocalPoint(d);
this.localAxisA=
this.bodyA.GetLocalVector(e)
};
Box2D.inherit(I,Box2D.Dynamics.Joints.b2Joint);
I.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
I.b2MouseJoint=function(){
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
I.prototype.GetAnchorA=function(){
return this.m_target
};
I.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor)
};

I.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);
return new f(b*this.m_impulse.x,b*this.m_impulse.y)
};
I.prototype.GetReactionTorque=function(){
return 0
};
I.prototype.GetTarget=function(){
return this.m_target
};
I.prototype.SetTarget=function(b){
!1==this.m_bodyB.IsAwake()&&this.m_bodyB.SetAwake(!0);
this.m_target=b
};
I.prototype.GetMaxForce=function(){
return this.m_maxForce
};
I.prototype.SetMaxForce=function(b){
void 0===b&&(b=0);
this.m_maxForce=b
};
I.prototype.GetFrequency=function(){
return this.m_frequencyHz
};

I.prototype.SetFrequency=function(b){
void 0===b&&(b=0);
this.m_frequencyHz=b
};
I.prototype.GetDampingRatio=function(){
return this.m_dampingRatio
};
I.prototype.SetDampingRatio=function(b){
void 0===b&&(b=0);
this.m_dampingRatio=b
};
I.prototype.b2MouseJoint=function(b){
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
I.prototype.InitVelocityConstraints=function(b){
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
I.prototype.SolveVelocityConstraints=function(b){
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
I.prototype.SolvePositionConstraints=function(){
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
this.type=y.e_mouseJoint;
this.maxForce=0;
this.frequencyHz=5;
this.dampingRatio=0.7
};
Box2D.inherit(K,Box2D.Dynamics.Joints.b2Joint);

K.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
K.b2PrismaticJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.m_localAnchor1=new f;
this.m_localAnchor2=new f;
this.m_localXAxis1=new f;
this.m_localYAxis1=new f;
this.m_axis=new f;
this.m_perp=new f;
this.m_K=new d;
this.m_impulse=new j
};
K.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchor1)
};
K.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor2)
};

K.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);
return new f(b*(this.m_impulse.x*this.m_perp.x+(this.m_motorImpulse+this.m_impulse.z)*this.m_axis.x),b*(this.m_impulse.x*this.m_perp.y+(this.m_motorImpulse+this.m_impulse.z)*this.m_axis.y))
};
K.prototype.GetReactionTorque=function(b){
void 0===b&&(b=0);
return b*this.m_impulse.y
};
K.prototype.GetJointTranslation=function(){
var b=this.m_bodyA,c=this.m_bodyB,d=b.GetWorldPoint(this.m_localAnchor1),e=c.GetWorldPoint(this.m_localAnchor2),c=e.x-d.x,
d=e.y-d.y,b=b.GetWorldVector(this.m_localXAxis1);
return b.x*c+b.y*d
};
K.prototype.GetJointSpeed=function(){
var b=this.m_bodyA,c=this.m_bodyB,d;
d=b.m_xf.R;
var e=this.m_localAnchor1.x-b.m_sweep.localCenter.x,f=this.m_localAnchor1.y-b.m_sweep.localCenter.y,g=d.col1.x*e+d.col2.x*f,f=d.col1.y*e+d.col2.y*f,e=g;
d=c.m_xf.R;
var j=this.m_localAnchor2.x-c.m_sweep.localCenter.x,l=this.m_localAnchor2.y-c.m_sweep.localCenter.y,g=d.col1.x*j+d.col2.x*l,l=d.col1.y*j+d.col2.y*l,j=g;
d=c.m_sweep.c.x+j-(b.m_sweep.c.x+
e);
var g=c.m_sweep.c.y+l-(b.m_sweep.c.y+f),m=b.GetWorldVector(this.m_localXAxis1),n=b.m_linearVelocity,r=c.m_linearVelocity,b=b.m_angularVelocity,c=c.m_angularVelocity;
return d*-b*m.y+g*b*m.x+(m.x*(r.x+-c*l-n.x- -b*f)+m.y*(r.y+c*j-n.y-b*e))
};
K.prototype.IsLimitEnabled=function(){
return this.m_enableLimit
};
K.prototype.EnableLimit=function(b){
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_enableLimit=b
};
K.prototype.GetLowerLimit=function(){
return this.m_lowerTranslation
};
K.prototype.GetUpperLimit=
function(){
return this.m_upperTranslation
};
K.prototype.SetLimits=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_lowerTranslation=b;
this.m_upperTranslation=c
};
K.prototype.IsMotorEnabled=function(){
return this.m_enableMotor
};
K.prototype.EnableMotor=function(b){
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_enableMotor=b
};
K.prototype.SetMotorSpeed=function(b){
void 0===b&&(b=0);
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);

this.m_motorSpeed=b
};
K.prototype.GetMotorSpeed=function(){
return this.m_motorSpeed
};
K.prototype.SetMaxMotorForce=function(b){
void 0===b&&(b=0);
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_maxMotorForce=b
};
K.prototype.GetMotorForce=function(){
return this.m_motorImpulse
};
K.prototype.b2PrismaticJoint=function(b){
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
this.m_limitState=y.e_inactiveLimit;
this.m_axis.SetZero();
this.m_perp.SetZero()
};
K.prototype.InitVelocityConstraints=function(c){
var d=this.m_bodyA,
f=this.m_bodyB,g,j=0;
this.m_localCenterA.SetV(d.GetLocalCenter());
this.m_localCenterB.SetV(f.GetLocalCenter());
var m=d.GetTransform();
f.GetTransform();
g=d.m_xf.R;
var n=this.m_localAnchor1.x-this.m_localCenterA.x,l=this.m_localAnchor1.y-this.m_localCenterA.y,j=g.col1.x*n+g.col2.x*l,l=g.col1.y*n+g.col2.y*l,n=j;
g=f.m_xf.R;
var q=this.m_localAnchor2.x-this.m_localCenterB.x,t=this.m_localAnchor2.y-this.m_localCenterB.y,j=g.col1.x*q+g.col2.x*t,t=g.col1.y*q+g.col2.y*t,q=j;
g=f.m_sweep.c.x+q-d.m_sweep.c.x-
n;
j=f.m_sweep.c.y+t-d.m_sweep.c.y-l;
this.m_invMassA=d.m_invMass;
this.m_invMassB=f.m_invMass;
this.m_invIA=d.m_invI;
this.m_invIB=f.m_invI;
this.m_axis.SetV(e.MulMV(m.R,this.m_localXAxis1));
this.m_a1=(g+n)*this.m_axis.y-(j+l)*this.m_axis.x;
this.m_a2=q*this.m_axis.y-t*this.m_axis.x;
this.m_motorMass=this.m_invMassA+this.m_invMassB+this.m_invIA*this.m_a1*this.m_a1+this.m_invIB*this.m_a2*this.m_a2;
this.m_motorMass>Number.MIN_VALUE&&(this.m_motorMass=1/this.m_motorMass);
this.m_perp.SetV(e.MulMV(m.R,this.m_localYAxis1));

this.m_s1=(g+n)*this.m_perp.y-(j+l)*this.m_perp.x;
this.m_s2=q*this.m_perp.y-t*this.m_perp.x;
m=this.m_invMassA;
n=this.m_invMassB;
l=this.m_invIA;
q=this.m_invIB;
this.m_K.col1.x=m+n+l*this.m_s1*this.m_s1+q*this.m_s2*this.m_s2;
this.m_K.col1.y=l*this.m_s1+q*this.m_s2;
this.m_K.col1.z=l*this.m_s1*this.m_a1+q*this.m_s2*this.m_a2;
this.m_K.col2.x=this.m_K.col1.y;
this.m_K.col2.y=l+q;
this.m_K.col2.z=l*this.m_a1+q*this.m_a2;
this.m_K.col3.x=this.m_K.col1.z;
this.m_K.col3.y=this.m_K.col2.z;
this.m_K.col3.z=m+n+l*this.m_a1*
this.m_a1+q*this.m_a2*this.m_a2;
this.m_enableLimit?(g=this.m_axis.x*g+this.m_axis.y*j,e.Abs(this.m_upperTranslation-this.m_lowerTranslation)<2*b.b2_linearSlop?this.m_limitState=y.e_equalLimits:g<=this.m_lowerTranslation?this.m_limitState!=y.e_atLowerLimit&&(this.m_limitState=y.e_atLowerLimit,this.m_impulse.z=0):g>=this.m_upperTranslation?this.m_limitState!=y.e_atUpperLimit&&(this.m_limitState=y.e_atUpperLimit,this.m_impulse.z=0):(this.m_limitState=y.e_inactiveLimit,this.m_impulse.z=0)):this.m_limitState=
y.e_inactiveLimit;
!1==this.m_enableMotor&&(this.m_motorImpulse=0);
c.warmStarting?(this.m_impulse.x*=c.dtRatio,this.m_impulse.y*=c.dtRatio,this.m_motorImpulse*=c.dtRatio,c=this.m_impulse.x*this.m_perp.x+(this.m_motorImpulse+this.m_impulse.z)*this.m_axis.x,g=this.m_impulse.x*this.m_perp.y+(this.m_motorImpulse+this.m_impulse.z)*this.m_axis.y,j=this.m_impulse.x*this.m_s1+this.m_impulse.y+(this.m_motorImpulse+this.m_impulse.z)*this.m_a1,m=this.m_impulse.x*this.m_s2+this.m_impulse.y+(this.m_motorImpulse+
this.m_impulse.z)*this.m_a2,d.m_linearVelocity.x-=this.m_invMassA*c,d.m_linearVelocity.y-=this.m_invMassA*g,d.m_angularVelocity-=this.m_invIA*j,f.m_linearVelocity.x+=this.m_invMassB*c,f.m_linearVelocity.y+=this.m_invMassB*g,f.m_angularVelocity+=this.m_invIB*m):(this.m_impulse.SetZero(),this.m_motorImpulse=0)
};
K.prototype.SolveVelocityConstraints=function(b){
var c=this.m_bodyA,d=this.m_bodyB,g=c.m_linearVelocity,m=c.m_angularVelocity,n=d.m_linearVelocity,t=d.m_angularVelocity,l=0,q=0,u=0,r=0;
this.m_enableMotor&&
this.m_limitState!=y.e_equalLimits&&(r=this.m_motorMass*(this.m_motorSpeed-(this.m_axis.x*(n.x-g.x)+this.m_axis.y*(n.y-g.y)+this.m_a2*t-this.m_a1*m)),l=this.m_motorImpulse,b=b.dt*this.m_maxMotorForce,this.m_motorImpulse=e.Clamp(this.m_motorImpulse+r,-b,b),r=this.m_motorImpulse-l,l=r*this.m_axis.x,q=r*this.m_axis.y,u=r*this.m_a1,r*=this.m_a2,g.x-=this.m_invMassA*l,g.y-=this.m_invMassA*q,m-=this.m_invIA*u,n.x+=this.m_invMassB*l,n.y+=this.m_invMassB*q,t+=this.m_invIB*r);
u=this.m_perp.x*(n.x-g.x)+this.m_perp.y*
(n.y-g.y)+this.m_s2*t-this.m_s1*m;
q=t-m;
this.m_enableLimit&&this.m_limitState!=y.e_inactiveLimit?(b=this.m_axis.x*(n.x-g.x)+this.m_axis.y*(n.y-g.y)+this.m_a2*t-this.m_a1*m,l=this.m_impulse.Copy(),b=this.m_K.Solve33(new j,-u,-q,-b),this.m_impulse.Add(b),this.m_limitState==y.e_atLowerLimit?this.m_impulse.z=e.Max(this.m_impulse.z,0):this.m_limitState==y.e_atUpperLimit&&(this.m_impulse.z=e.Min(this.m_impulse.z,0)),u=-u-(this.m_impulse.z-l.z)*this.m_K.col3.x,q=-q-(this.m_impulse.z-l.z)*this.m_K.col3.y,
q=this.m_K.Solve22(new f,u,q),q.x+=l.x,q.y+=l.y,this.m_impulse.x=q.x,this.m_impulse.y=q.y,b.x=this.m_impulse.x-l.x,b.y=this.m_impulse.y-l.y,b.z=this.m_impulse.z-l.z,l=b.x*this.m_perp.x+b.z*this.m_axis.x,q=b.x*this.m_perp.y+b.z*this.m_axis.y,u=b.x*this.m_s1+b.y+b.z*this.m_a1,r=b.x*this.m_s2+b.y+b.z*this.m_a2):(b=this.m_K.Solve22(new f,-u,-q),this.m_impulse.x+=b.x,this.m_impulse.y+=b.y,l=b.x*this.m_perp.x,q=b.x*this.m_perp.y,u=b.x*this.m_s1+b.y,r=b.x*this.m_s2+b.y);
g.x-=this.m_invMassA*l;
g.y-=this.m_invMassA*
q;
m-=this.m_invIA*u;
n.x+=this.m_invMassB*l;
n.y+=this.m_invMassB*q;
t+=this.m_invIB*r;
c.m_linearVelocity.SetV(g);
c.m_angularVelocity=m;
d.m_linearVelocity.SetV(n);
d.m_angularVelocity=t
};
K.prototype.SolvePositionConstraints=function(){
var d=this.m_bodyA,g=this.m_bodyB,m=d.m_sweep.c,n=d.m_sweep.a,t=g.m_sweep.c,u=g.m_sweep.a,y,l=0,q=0,C=0,r=0,z=0,q=!1,A=0,E=c.FromAngle(n),B=c.FromAngle(u);
y=E;
var z=this.m_localAnchor1.x-this.m_localCenterA.x,G=this.m_localAnchor1.y-this.m_localCenterA.y,l=y.col1.x*z+y.col2.x*
G,G=y.col1.y*z+y.col2.y*G,z=l;
y=B;
B=this.m_localAnchor2.x-this.m_localCenterB.x;
C=this.m_localAnchor2.y-this.m_localCenterB.y;
l=y.col1.x*B+y.col2.x*C;
C=y.col1.y*B+y.col2.y*C;
B=l;
y=t.x+B-m.x-z;
l=t.y+C-m.y-G;
if(this.m_enableLimit){
this.m_axis=e.MulMV(E,this.m_localXAxis1);
this.m_a1=(y+z)*this.m_axis.y-(l+G)*this.m_axis.x;
this.m_a2=B*this.m_axis.y-C*this.m_axis.x;
var I=this.m_axis.x*y+this.m_axis.y*l;
e.Abs(this.m_upperTranslation-this.m_lowerTranslation)<2*b.b2_linearSlop?(A=e.Clamp(I,-b.b2_maxLinearCorrection,
b.b2_maxLinearCorrection),r=e.Abs(I),q=!0):I<=this.m_lowerTranslation?(A=e.Clamp(I-this.m_lowerTranslation+b.b2_linearSlop,-b.b2_maxLinearCorrection,0),r=this.m_lowerTranslation-I,q=!0):I>=this.m_upperTranslation&&(A=e.Clamp(I-this.m_upperTranslation+b.b2_linearSlop,0,b.b2_maxLinearCorrection),r=I-this.m_upperTranslation,q=!0)
}this.m_perp=e.MulMV(E,this.m_localYAxis1);
this.m_s1=(y+z)*this.m_perp.y-(l+G)*this.m_perp.x;
this.m_s2=B*this.m_perp.y-C*this.m_perp.x;
E=new j;
G=this.m_perp.x*y+this.m_perp.y*
l;
B=u-n-this.m_refAngle;
r=e.Max(r,e.Abs(G));
z=e.Abs(B);
q?(q=this.m_invMassA,C=this.m_invMassB,y=this.m_invIA,l=this.m_invIB,this.m_K.col1.x=q+C+y*this.m_s1*this.m_s1+l*this.m_s2*this.m_s2,this.m_K.col1.y=y*this.m_s1+l*this.m_s2,this.m_K.col1.z=y*this.m_s1*this.m_a1+l*this.m_s2*this.m_a2,this.m_K.col2.x=this.m_K.col1.y,this.m_K.col2.y=y+l,this.m_K.col2.z=y*this.m_a1+l*this.m_a2,this.m_K.col3.x=this.m_K.col1.z,this.m_K.col3.y=this.m_K.col2.z,this.m_K.col3.z=q+C+y*this.m_a1*this.m_a1+l*this.m_a2*this.m_a2,
this.m_K.Solve33(E,-G,-B,-A)):(q=this.m_invMassA,C=this.m_invMassB,y=this.m_invIA,l=this.m_invIB,A=y*this.m_s1+l*this.m_s2,I=y+l,this.m_K.col1.Set(q+C+y*this.m_s1*this.m_s1+l*this.m_s2*this.m_s2,A,0),this.m_K.col2.Set(A,I,0),A=this.m_K.Solve22(new f,-G,-B),E.x=A.x,E.y=A.y,E.z=0);
A=E.x*this.m_perp.x+E.z*this.m_axis.x;
q=E.x*this.m_perp.y+E.z*this.m_axis.y;
G=E.x*this.m_s1+E.y+E.z*this.m_a1;
E=E.x*this.m_s2+E.y+E.z*this.m_a2;
m.x-=this.m_invMassA*A;
m.y-=this.m_invMassA*q;
n-=this.m_invIA*G;
t.x+=this.m_invMassB*
A;
t.y+=this.m_invMassB*q;
u+=this.m_invIB*E;
d.m_sweep.a=n;
g.m_sweep.a=u;
d.SynchronizeTransform();
g.SynchronizeTransform();
return r<=b.b2_linearSlop&&z<=b.b2_angularSlop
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

this.type=y.e_prismaticJoint;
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
Box2D.inherit(H,Box2D.Dynamics.Joints.b2Joint);

H.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
H.b2PulleyJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.m_groundAnchor1=new f;
this.m_groundAnchor2=new f;
this.m_localAnchor1=new f;
this.m_localAnchor2=new f;
this.m_u1=new f;
this.m_u2=new f
};
H.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchor1)
};
H.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor2)
};
H.prototype.GetReactionForce=function(b){
void 0===
b&&(b=0);
return new f(b*this.m_impulse*this.m_u2.x,b*this.m_impulse*this.m_u2.y)
};
H.prototype.GetReactionTorque=function(){
return 0
};
H.prototype.GetGroundAnchorA=function(){
var b=this.m_ground.m_xf.position.Copy();
b.Add(this.m_groundAnchor1);
return b
};
H.prototype.GetGroundAnchorB=function(){
var b=this.m_ground.m_xf.position.Copy();
b.Add(this.m_groundAnchor2);
return b
};
H.prototype.GetLength1=function(){
var b=this.m_bodyA.GetWorldPoint(this.m_localAnchor1),c=b.x-(this.m_ground.m_xf.position.x+this.m_groundAnchor1.x),
b=b.y-(this.m_ground.m_xf.position.y+this.m_groundAnchor1.y);
return Math.sqrt(c*c+b*b)
};
H.prototype.GetLength2=function(){
var b=this.m_bodyB.GetWorldPoint(this.m_localAnchor2),c=b.x-(this.m_ground.m_xf.position.x+this.m_groundAnchor2.x),b=b.y-(this.m_ground.m_xf.position.y+this.m_groundAnchor2.y);
return Math.sqrt(c*c+b*b)
};
H.prototype.GetRatio=function(){
return this.m_ratio
};
H.prototype.b2PulleyJoint=function(b){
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
this.m_maxLength1=e.Min(b.maxLengthA,this.m_constant-this.m_ratio*H.b2_minPulleyLength);

this.m_maxLength2=e.Min(b.maxLengthB,(this.m_constant-H.b2_minPulleyLength)/this.m_ratio);
this.m_limitImpulse2=this.m_limitImpulse1=this.m_impulse=0
};
H.prototype.InitVelocityConstraints=function(c){
var d=this.m_bodyA,e=this.m_bodyB,f;
f=d.m_xf.R;
var g=this.m_localAnchor1.x-d.m_sweep.localCenter.x,j=this.m_localAnchor1.y-d.m_sweep.localCenter.y,m=f.col1.x*g+f.col2.x*j,j=f.col1.y*g+f.col2.y*j,g=m;
f=e.m_xf.R;
var l=this.m_localAnchor2.x-e.m_sweep.localCenter.x,n=this.m_localAnchor2.y-e.m_sweep.localCenter.y,
m=f.col1.x*l+f.col2.x*n,n=f.col1.y*l+f.col2.y*n,l=m;
f=e.m_sweep.c.x+l;
var m=e.m_sweep.c.y+n,t=this.m_ground.m_xf.position.x+this.m_groundAnchor2.x,r=this.m_ground.m_xf.position.y+this.m_groundAnchor2.y;
this.m_u1.Set(d.m_sweep.c.x+g-(this.m_ground.m_xf.position.x+this.m_groundAnchor1.x),d.m_sweep.c.y+j-(this.m_ground.m_xf.position.y+this.m_groundAnchor1.y));
this.m_u2.Set(f-t,m-r);
f=this.m_u1.Length();
m=this.m_u2.Length();
f>b.b2_linearSlop?this.m_u1.Multiply(1/f):this.m_u1.SetZero();
m>b.b2_linearSlop?
this.m_u2.Multiply(1/m):this.m_u2.SetZero();
0<this.m_constant-f-this.m_ratio*m?(this.m_state=y.e_inactiveLimit,this.m_impulse=0):this.m_state=y.e_atUpperLimit;
f<this.m_maxLength1?(this.m_limitState1=y.e_inactiveLimit,this.m_limitImpulse1=0):this.m_limitState1=y.e_atUpperLimit;
m<this.m_maxLength2?(this.m_limitState2=y.e_inactiveLimit,this.m_limitImpulse2=0):this.m_limitState2=y.e_atUpperLimit;
f=g*this.m_u1.y-j*this.m_u1.x;
m=l*this.m_u2.y-n*this.m_u2.x;
this.m_limitMass1=d.m_invMass+d.m_invI*f*f;
this.m_limitMass2=
e.m_invMass+e.m_invI*m*m;
this.m_pulleyMass=this.m_limitMass1+this.m_ratio*this.m_ratio*this.m_limitMass2;
this.m_limitMass1=1/this.m_limitMass1;
this.m_limitMass2=1/this.m_limitMass2;
this.m_pulleyMass=1/this.m_pulleyMass;
c.warmStarting?(this.m_impulse*=c.dtRatio,this.m_limitImpulse1*=c.dtRatio,this.m_limitImpulse2*=c.dtRatio,c=(-this.m_impulse-this.m_limitImpulse1)*this.m_u1.x,f=(-this.m_impulse-this.m_limitImpulse1)*this.m_u1.y,m=(-this.m_ratio*this.m_impulse-this.m_limitImpulse2)*this.m_u2.x,t=(-this.m_ratio*
this.m_impulse-this.m_limitImpulse2)*this.m_u2.y,d.m_linearVelocity.x+=d.m_invMass*c,d.m_linearVelocity.y+=d.m_invMass*f,d.m_angularVelocity+=d.m_invI*(g*f-j*c),e.m_linearVelocity.x+=e.m_invMass*m,e.m_linearVelocity.y+=e.m_invMass*t,e.m_angularVelocity+=e.m_invI*(l*t-n*m)):this.m_limitImpulse2=this.m_limitImpulse1=this.m_impulse=0
};
H.prototype.SolveVelocityConstraints=function(){
var b=this.m_bodyA,c=this.m_bodyB,d;
d=b.m_xf.R;
var f=this.m_localAnchor1.x-b.m_sweep.localCenter.x,g=this.m_localAnchor1.y-
b.m_sweep.localCenter.y,j=d.col1.x*f+d.col2.x*g,g=d.col1.y*f+d.col2.y*g,f=j;
d=c.m_xf.R;
var m=this.m_localAnchor2.x-c.m_sweep.localCenter.x,l=this.m_localAnchor2.y-c.m_sweep.localCenter.y,j=d.col1.x*m+d.col2.x*l,l=d.col1.y*m+d.col2.y*l,m=j,n=0,t=0;
this.m_state==y.e_atUpperLimit&&(d=b.m_linearVelocity.x+-b.m_angularVelocity*g,j=b.m_linearVelocity.y+b.m_angularVelocity*f,n=c.m_linearVelocity.x+-c.m_angularVelocity*l,t=c.m_linearVelocity.y+c.m_angularVelocity*m,d=-(this.m_u1.x*d+this.m_u1.y*j)-this.m_ratio*
(this.m_u2.x*n+this.m_u2.y*t),t=this.m_pulleyMass*-d,d=this.m_impulse,this.m_impulse=e.Max(0,this.m_impulse+t),t=this.m_impulse-d,d=-t*this.m_u1.x,j=-t*this.m_u1.y,n=-this.m_ratio*t*this.m_u2.x,t=-this.m_ratio*t*this.m_u2.y,b.m_linearVelocity.x+=b.m_invMass*d,b.m_linearVelocity.y+=b.m_invMass*j,b.m_angularVelocity+=b.m_invI*(f*j-g*d),c.m_linearVelocity.x+=c.m_invMass*n,c.m_linearVelocity.y+=c.m_invMass*t,c.m_angularVelocity+=c.m_invI*(m*t-l*n));
this.m_limitState1==y.e_atUpperLimit&&(d=b.m_linearVelocity.x+
-b.m_angularVelocity*g,j=b.m_linearVelocity.y+b.m_angularVelocity*f,d=-(this.m_u1.x*d+this.m_u1.y*j),t=-this.m_limitMass1*d,d=this.m_limitImpulse1,this.m_limitImpulse1=e.Max(0,this.m_limitImpulse1+t),t=this.m_limitImpulse1-d,d=-t*this.m_u1.x,j=-t*this.m_u1.y,b.m_linearVelocity.x+=b.m_invMass*d,b.m_linearVelocity.y+=b.m_invMass*j,b.m_angularVelocity+=b.m_invI*(f*j-g*d));
this.m_limitState2==y.e_atUpperLimit&&(n=c.m_linearVelocity.x+-c.m_angularVelocity*l,t=c.m_linearVelocity.y+c.m_angularVelocity*m,
d=-(this.m_u2.x*n+this.m_u2.y*t),t=-this.m_limitMass2*d,d=this.m_limitImpulse2,this.m_limitImpulse2=e.Max(0,this.m_limitImpulse2+t),t=this.m_limitImpulse2-d,n=-t*this.m_u2.x,t=-t*this.m_u2.y,c.m_linearVelocity.x+=c.m_invMass*n,c.m_linearVelocity.y+=c.m_invMass*t,c.m_angularVelocity+=c.m_invI*(m*t-l*n))
};
H.prototype.SolvePositionConstraints=function(){
var c=this.m_bodyA,d=this.m_bodyB,f,g=this.m_ground.m_xf.position.x+this.m_groundAnchor1.x,j=this.m_ground.m_xf.position.y+this.m_groundAnchor1.y,m=
this.m_ground.m_xf.position.x+this.m_groundAnchor2.x,n=this.m_ground.m_xf.position.y+this.m_groundAnchor2.y,l=0,q=0,t=0,r=0,u=0,C=0,z=0,E=0;
this.m_state==y.e_atUpperLimit&&(f=c.m_xf.R,l=this.m_localAnchor1.x-c.m_sweep.localCenter.x,q=this.m_localAnchor1.y-c.m_sweep.localCenter.y,u=f.col1.x*l+f.col2.x*q,q=f.col1.y*l+f.col2.y*q,l=u,f=d.m_xf.R,t=this.m_localAnchor2.x-d.m_sweep.localCenter.x,r=this.m_localAnchor2.y-d.m_sweep.localCenter.y,u=f.col1.x*t+f.col2.x*r,r=f.col1.y*t+f.col2.y*r,t=u,f=c.m_sweep.c.x+
l,u=c.m_sweep.c.y+q,C=d.m_sweep.c.x+t,z=d.m_sweep.c.y+r,this.m_u1.Set(f-g,u-j),this.m_u2.Set(C-m,z-n),f=this.m_u1.Length(),u=this.m_u2.Length(),f>b.b2_linearSlop?this.m_u1.Multiply(1/f):this.m_u1.SetZero(),u>b.b2_linearSlop?this.m_u2.Multiply(1/u):this.m_u2.SetZero(),f=this.m_constant-f-this.m_ratio*u,E=e.Max(E,-f),f=e.Clamp(f+b.b2_linearSlop,-b.b2_maxLinearCorrection,0),z=-this.m_pulleyMass*f,f=-z*this.m_u1.x,u=-z*this.m_u1.y,C=-this.m_ratio*z*this.m_u2.x,z=-this.m_ratio*z*this.m_u2.y,c.m_sweep.c.x+=
c.m_invMass*f,c.m_sweep.c.y+=c.m_invMass*u,c.m_sweep.a+=c.m_invI*(l*u-q*f),d.m_sweep.c.x+=d.m_invMass*C,d.m_sweep.c.y+=d.m_invMass*z,d.m_sweep.a+=d.m_invI*(t*z-r*C),c.SynchronizeTransform(),d.SynchronizeTransform());
this.m_limitState1==y.e_atUpperLimit&&(f=c.m_xf.R,l=this.m_localAnchor1.x-c.m_sweep.localCenter.x,q=this.m_localAnchor1.y-c.m_sweep.localCenter.y,u=f.col1.x*l+f.col2.x*q,q=f.col1.y*l+f.col2.y*q,l=u,f=c.m_sweep.c.x+l,u=c.m_sweep.c.y+q,this.m_u1.Set(f-g,u-j),f=this.m_u1.Length(),f>b.b2_linearSlop?
(this.m_u1.x*=1/f,this.m_u1.y*=1/f):this.m_u1.SetZero(),f=this.m_maxLength1-f,E=e.Max(E,-f),f=e.Clamp(f+b.b2_linearSlop,-b.b2_maxLinearCorrection,0),z=-this.m_limitMass1*f,f=-z*this.m_u1.x,u=-z*this.m_u1.y,c.m_sweep.c.x+=c.m_invMass*f,c.m_sweep.c.y+=c.m_invMass*u,c.m_sweep.a+=c.m_invI*(l*u-q*f),c.SynchronizeTransform());
this.m_limitState2==y.e_atUpperLimit&&(f=d.m_xf.R,t=this.m_localAnchor2.x-d.m_sweep.localCenter.x,r=this.m_localAnchor2.y-d.m_sweep.localCenter.y,u=f.col1.x*t+f.col2.x*r,r=f.col1.y*
t+f.col2.y*r,t=u,C=d.m_sweep.c.x+t,z=d.m_sweep.c.y+r,this.m_u2.Set(C-m,z-n),u=this.m_u2.Length(),u>b.b2_linearSlop?(this.m_u2.x*=1/u,this.m_u2.y*=1/u):this.m_u2.SetZero(),f=this.m_maxLength2-u,E=e.Max(E,-f),f=e.Clamp(f+b.b2_linearSlop,-b.b2_maxLinearCorrection,0),z=-this.m_limitMass2*f,C=-z*this.m_u2.x,z=-z*this.m_u2.y,d.m_sweep.c.x+=d.m_invMass*C,d.m_sweep.c.y+=d.m_invMass*z,d.m_sweep.a+=d.m_invI*(t*z-r*C),d.SynchronizeTransform());
return E<b.b2_linearSlop
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.Joints.b2PulleyJoint.b2_minPulleyLength=
2
});
Box2D.inherit(ea,Box2D.Dynamics.Joints.b2JointDef);
ea.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
ea.b2PulleyJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,arguments);
this.groundAnchorA=new f;
this.groundAnchorB=new f;
this.localAnchorA=new f;
this.localAnchorB=new f
};
ea.prototype.b2PulleyJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=y.e_pulleyJoint;
this.groundAnchorA.Set(-1,1);
this.groundAnchorB.Set(1,1);
this.localAnchorA.Set(-1,0);

this.localAnchorB.Set(1,0);
this.maxLengthB=this.lengthB=this.maxLengthA=this.lengthA=0;
this.ratio=1;
this.collideConnected=!0
};
ea.prototype.Initialize=function(b,c,d,e,f,g,j){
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
this.maxLengthA=j-this.ratio*H.b2_minPulleyLength;
this.maxLengthB=(j-H.b2_minPulleyLength)/this.ratio
};
Box2D.inherit(L,Box2D.Dynamics.Joints.b2Joint);
L.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
L.b2RevoluteJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.K=new c;
this.K1=new c;
this.K2=new c;
this.K3=new c;
this.impulse3=new j;
this.impulse2=new f;
this.reduced=new f;
this.m_localAnchor1=new f;
this.m_localAnchor2=new f;
this.m_impulse=new j;
this.m_mass=
new d
};
L.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchor1)
};
L.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor2)
};
L.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);
return new f(b*this.m_impulse.x,b*this.m_impulse.y)
};
L.prototype.GetReactionTorque=function(b){
void 0===b&&(b=0);
return b*this.m_impulse.z
};
L.prototype.GetJointAngle=function(){
return this.m_bodyB.m_sweep.a-this.m_bodyA.m_sweep.a-this.m_referenceAngle
};
L.prototype.GetJointSpeed=
function(){
return this.m_bodyB.m_angularVelocity-this.m_bodyA.m_angularVelocity
};
L.prototype.IsLimitEnabled=function(){
return this.m_enableLimit
};
L.prototype.EnableLimit=function(b){
this.m_enableLimit=b
};
L.prototype.GetLowerLimit=function(){
return this.m_lowerAngle
};
L.prototype.GetUpperLimit=function(){
return this.m_upperAngle
};
L.prototype.SetLimits=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
this.m_lowerAngle=b;
this.m_upperAngle=c
};
L.prototype.IsMotorEnabled=function(){
this.m_bodyA.SetAwake(!0);

this.m_bodyB.SetAwake(!0);
return this.m_enableMotor
};
L.prototype.EnableMotor=function(b){
this.m_enableMotor=b
};
L.prototype.SetMotorSpeed=function(b){
void 0===b&&(b=0);
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_motorSpeed=b
};
L.prototype.GetMotorSpeed=function(){
return this.m_motorSpeed
};
L.prototype.SetMaxMotorTorque=function(b){
void 0===b&&(b=0);
this.m_maxMotorTorque=b
};
L.prototype.GetMotorTorque=function(){
return this.m_maxMotorTorque
};
L.prototype.b2RevoluteJoint=function(b){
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
this.m_limitState=y.e_inactiveLimit
};
L.prototype.InitVelocityConstraints=function(c){
var d=this.m_bodyA,f=this.m_bodyB,g,j=0;
g=d.m_xf.R;

var m=this.m_localAnchor1.x-d.m_sweep.localCenter.x,n=this.m_localAnchor1.y-d.m_sweep.localCenter.y,j=g.col1.x*m+g.col2.x*n,n=g.col1.y*m+g.col2.y*n,m=j;
g=f.m_xf.R;
var l=this.m_localAnchor2.x-f.m_sweep.localCenter.x,q=this.m_localAnchor2.y-f.m_sweep.localCenter.y,j=g.col1.x*l+g.col2.x*q,q=g.col1.y*l+g.col2.y*q,l=j;
g=d.m_invMass;
var j=f.m_invMass,t=d.m_invI,r=f.m_invI;
this.m_mass.col1.x=g+j+n*n*t+q*q*r;
this.m_mass.col2.x=-n*m*t-q*l*r;
this.m_mass.col3.x=-n*t-q*r;
this.m_mass.col1.y=this.m_mass.col2.x;

this.m_mass.col2.y=g+j+m*m*t+l*l*r;
this.m_mass.col3.y=m*t+l*r;
this.m_mass.col1.z=this.m_mass.col3.x;
this.m_mass.col2.z=this.m_mass.col3.y;
this.m_mass.col3.z=t+r;
this.m_motorMass=1/(t+r);
!1==this.m_enableMotor&&(this.m_motorImpulse=0);
if(this.m_enableLimit){
var u=f.m_sweep.a-d.m_sweep.a-this.m_referenceAngle;
e.Abs(this.m_upperAngle-this.m_lowerAngle)<2*b.b2_angularSlop?this.m_limitState=y.e_equalLimits:u<=this.m_lowerAngle?(this.m_limitState!=y.e_atLowerLimit&&(this.m_impulse.z=0),this.m_limitState=
y.e_atLowerLimit):u>=this.m_upperAngle?(this.m_limitState!=y.e_atUpperLimit&&(this.m_impulse.z=0),this.m_limitState=y.e_atUpperLimit):(this.m_limitState=y.e_inactiveLimit,this.m_impulse.z=0)
}else this.m_limitState=y.e_inactiveLimit;
c.warmStarting?(this.m_impulse.x*=c.dtRatio,this.m_impulse.y*=c.dtRatio,this.m_motorImpulse*=c.dtRatio,c=this.m_impulse.x,u=this.m_impulse.y,d.m_linearVelocity.x-=g*c,d.m_linearVelocity.y-=g*u,d.m_angularVelocity-=t*(m*u-n*c+this.m_motorImpulse+this.m_impulse.z),f.m_linearVelocity.x+=
j*c,f.m_linearVelocity.y+=j*u,f.m_angularVelocity+=r*(l*u-q*c+this.m_motorImpulse+this.m_impulse.z)):(this.m_impulse.SetZero(),this.m_motorImpulse=0)
};
L.prototype.SolveVelocityConstraints=function(b){
var c=this.m_bodyA,d=this.m_bodyB,f=0,g=0,j=0,m=0,l=0,n=c.m_linearVelocity,t=c.m_angularVelocity,r=d.m_linearVelocity,u=d.m_angularVelocity,C=c.m_invMass,z=d.m_invMass,E=c.m_invI,A=d.m_invI;
this.m_enableMotor&&this.m_limitState!=y.e_equalLimits&&(g=this.m_motorMass*-(u-t-this.m_motorSpeed),j=this.m_motorImpulse,
m=b.dt*this.m_maxMotorTorque,this.m_motorImpulse=e.Clamp(this.m_motorImpulse+g,-m,m),g=this.m_motorImpulse-j,t-=E*g,u+=A*g);
if(this.m_enableLimit&&this.m_limitState!=y.e_inactiveLimit){
b=c.m_xf.R;
g=this.m_localAnchor1.x-c.m_sweep.localCenter.x;
j=this.m_localAnchor1.y-c.m_sweep.localCenter.y;
f=b.col1.x*g+b.col2.x*j;
j=b.col1.y*g+b.col2.y*j;
g=f;
b=d.m_xf.R;
m=this.m_localAnchor2.x-d.m_sweep.localCenter.x;
l=this.m_localAnchor2.y-d.m_sweep.localCenter.y;
f=b.col1.x*m+b.col2.x*l;
l=b.col1.y*m+b.col2.y*l;
m=
f;
b=r.x+-u*l-n.x- -t*j;
var B=r.y+u*m-n.y-t*g;
this.m_mass.Solve33(this.impulse3,-b,-B,-(u-t));
this.m_limitState==y.e_equalLimits?this.m_impulse.Add(this.impulse3):this.m_limitState==y.e_atLowerLimit?(f=this.m_impulse.z+this.impulse3.z,0>f&&(this.m_mass.Solve22(this.reduced,-b,-B),this.impulse3.x=this.reduced.x,this.impulse3.y=this.reduced.y,this.impulse3.z=-this.m_impulse.z,this.m_impulse.x+=this.reduced.x,this.m_impulse.y+=this.reduced.y,this.m_impulse.z=0)):this.m_limitState==y.e_atUpperLimit&&(f=
this.m_impulse.z+this.impulse3.z,0<f&&(this.m_mass.Solve22(this.reduced,-b,-B),this.impulse3.x=this.reduced.x,this.impulse3.y=this.reduced.y,this.impulse3.z=-this.m_impulse.z,this.m_impulse.x+=this.reduced.x,this.m_impulse.y+=this.reduced.y,this.m_impulse.z=0));
n.x-=C*this.impulse3.x;
n.y-=C*this.impulse3.y;
t-=E*(g*this.impulse3.y-j*this.impulse3.x+this.impulse3.z);
r.x+=z*this.impulse3.x;
r.y+=z*this.impulse3.y;
u+=A*(m*this.impulse3.y-l*this.impulse3.x+this.impulse3.z)
}else b=c.m_xf.R,g=this.m_localAnchor1.x-
c.m_sweep.localCenter.x,j=this.m_localAnchor1.y-c.m_sweep.localCenter.y,f=b.col1.x*g+b.col2.x*j,j=b.col1.y*g+b.col2.y*j,g=f,b=d.m_xf.R,m=this.m_localAnchor2.x-d.m_sweep.localCenter.x,l=this.m_localAnchor2.y-d.m_sweep.localCenter.y,f=b.col1.x*m+b.col2.x*l,l=b.col1.y*m+b.col2.y*l,m=f,this.m_mass.Solve22(this.impulse2,-(r.x+-u*l-n.x- -t*j),-(r.y+u*m-n.y-t*g)),this.m_impulse.x+=this.impulse2.x,this.m_impulse.y+=this.impulse2.y,n.x-=C*this.impulse2.x,n.y-=C*this.impulse2.y,t-=E*(g*this.impulse2.y-j*this.impulse2.x),
r.x+=z*this.impulse2.x,r.y+=z*this.impulse2.y,u+=A*(m*this.impulse2.y-l*this.impulse2.x);
c.m_linearVelocity.SetV(n);
c.m_angularVelocity=t;
d.m_linearVelocity.SetV(r);
d.m_angularVelocity=u
};
L.prototype.SolvePositionConstraints=function(){
var c=0,d,f=this.m_bodyA,g=this.m_bodyB,j=0,m=0,n=0,l=0;
if(this.m_enableLimit&&this.m_limitState!=y.e_inactiveLimit){
var c=g.m_sweep.a-f.m_sweep.a-this.m_referenceAngle,q=0;
this.m_limitState==y.e_equalLimits?(c=e.Clamp(c-this.m_lowerAngle,-b.b2_maxAngularCorrection,
b.b2_maxAngularCorrection),q=-this.m_motorMass*c,j=e.Abs(c)):this.m_limitState==y.e_atLowerLimit?(c-=this.m_lowerAngle,j=-c,c=e.Clamp(c+b.b2_angularSlop,-b.b2_maxAngularCorrection,0),q=-this.m_motorMass*c):this.m_limitState==y.e_atUpperLimit&&(j=c-=this.m_upperAngle,c=e.Clamp(c-b.b2_angularSlop,0,b.b2_maxAngularCorrection),q=-this.m_motorMass*c);
f.m_sweep.a-=f.m_invI*q;
g.m_sweep.a+=g.m_invI*q;
f.SynchronizeTransform();
g.SynchronizeTransform()
}d=f.m_xf.R;
q=this.m_localAnchor1.x-f.m_sweep.localCenter.x;

c=this.m_localAnchor1.y-f.m_sweep.localCenter.y;
m=d.col1.x*q+d.col2.x*c;
c=d.col1.y*q+d.col2.y*c;
q=m;
d=g.m_xf.R;
var t=this.m_localAnchor2.x-g.m_sweep.localCenter.x,r=this.m_localAnchor2.y-g.m_sweep.localCenter.y,m=d.col1.x*t+d.col2.x*r,r=d.col1.y*t+d.col2.y*r,t=m,n=g.m_sweep.c.x+t-f.m_sweep.c.x-q,l=g.m_sweep.c.y+r-f.m_sweep.c.y-c,u=n*n+l*l;
d=Math.sqrt(u);
var m=f.m_invMass,C=g.m_invMass,z=f.m_invI,E=g.m_invI,A=10*b.b2_linearSlop;
u>A*A&&(u=1/(m+C),n=u*-n,l=u*-l,f.m_sweep.c.x-=0.5*m*n,f.m_sweep.c.y-=
0.5*m*l,g.m_sweep.c.x+=0.5*C*n,g.m_sweep.c.y+=0.5*C*l,n=g.m_sweep.c.x+t-f.m_sweep.c.x-q,l=g.m_sweep.c.y+r-f.m_sweep.c.y-c);
this.K1.col1.x=m+C;
this.K1.col2.x=0;
this.K1.col1.y=0;
this.K1.col2.y=m+C;
this.K2.col1.x=z*c*c;
this.K2.col2.x=-z*q*c;
this.K2.col1.y=-z*q*c;
this.K2.col2.y=z*q*q;
this.K3.col1.x=E*r*r;
this.K3.col2.x=-E*t*r;
this.K3.col1.y=-E*t*r;
this.K3.col2.y=E*t*t;
this.K.SetM(this.K1);
this.K.AddM(this.K2);
this.K.AddM(this.K3);
this.K.Solve(L.tImpulse,-n,-l);
n=L.tImpulse.x;
l=L.tImpulse.y;
f.m_sweep.c.x-=
f.m_invMass*n;
f.m_sweep.c.y-=f.m_invMass*l;
f.m_sweep.a-=f.m_invI*(q*l-c*n);
g.m_sweep.c.x+=g.m_invMass*n;
g.m_sweep.c.y+=g.m_invMass*l;
g.m_sweep.a+=g.m_invI*(t*l-r*n);
f.SynchronizeTransform();
g.SynchronizeTransform();
return d<=b.b2_linearSlop&&j<=b.b2_angularSlop
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.Joints.b2RevoluteJoint.tImpulse=new f
});
Box2D.inherit(P,Box2D.Dynamics.Joints.b2JointDef);
P.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
P.b2RevoluteJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,
arguments);
this.localAnchorA=new f;
this.localAnchorB=new f
};
P.prototype.b2RevoluteJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=y.e_revoluteJoint;
this.localAnchorA.Set(0,0);
this.localAnchorB.Set(0,0);
this.motorSpeed=this.maxMotorTorque=this.upperAngle=this.lowerAngle=this.referenceAngle=0;
this.enableMotor=this.enableLimit=!1
};
P.prototype.Initialize=function(b,c,d){
this.bodyA=b;
this.bodyB=c;
this.localAnchorA=this.bodyA.GetLocalPoint(d);
this.localAnchorB=this.bodyB.GetLocalPoint(d);

this.referenceAngle=this.bodyB.GetAngle()-this.bodyA.GetAngle()
};
Box2D.inherit(aa,Box2D.Dynamics.Joints.b2Joint);
aa.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
aa.b2WeldJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.m_localAnchorA=new f;
this.m_localAnchorB=new f;
this.m_impulse=new j;
this.m_mass=new d
};
aa.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchorA)
};
aa.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchorB)
};

aa.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);
return new f(b*this.m_impulse.x,b*this.m_impulse.y)
};
aa.prototype.GetReactionTorque=function(b){
void 0===b&&(b=0);
return b*this.m_impulse.z
};
aa.prototype.b2WeldJoint=function(b){
this.__super.b2Joint.call(this,b);
this.m_localAnchorA.SetV(b.localAnchorA);
this.m_localAnchorB.SetV(b.localAnchorB);
this.m_referenceAngle=b.referenceAngle;
this.m_impulse.SetZero();
this.m_mass=new d
};
aa.prototype.InitVelocityConstraints=function(b){
var c,d=0,e=this.m_bodyA,
f=this.m_bodyB;
c=e.m_xf.R;
var g=this.m_localAnchorA.x-e.m_sweep.localCenter.x,j=this.m_localAnchorA.y-e.m_sweep.localCenter.y,d=c.col1.x*g+c.col2.x*j,j=c.col1.y*g+c.col2.y*j,g=d;
c=f.m_xf.R;
var l=this.m_localAnchorB.x-f.m_sweep.localCenter.x,m=this.m_localAnchorB.y-f.m_sweep.localCenter.y,d=c.col1.x*l+c.col2.x*m,m=c.col1.y*l+c.col2.y*m,l=d;
c=e.m_invMass;
var d=f.m_invMass,n=e.m_invI,r=f.m_invI;
this.m_mass.col1.x=c+d+j*j*n+m*m*r;
this.m_mass.col2.x=-j*g*n-m*l*r;
this.m_mass.col3.x=-j*n-m*r;
this.m_mass.col1.y=
this.m_mass.col2.x;
this.m_mass.col2.y=c+d+g*g*n+l*l*r;
this.m_mass.col3.y=g*n+l*r;
this.m_mass.col1.z=this.m_mass.col3.x;
this.m_mass.col2.z=this.m_mass.col3.y;
this.m_mass.col3.z=n+r;
b.warmStarting?(this.m_impulse.x*=b.dtRatio,this.m_impulse.y*=b.dtRatio,this.m_impulse.z*=b.dtRatio,e.m_linearVelocity.x-=c*this.m_impulse.x,e.m_linearVelocity.y-=c*this.m_impulse.y,e.m_angularVelocity-=n*(g*this.m_impulse.y-j*this.m_impulse.x+this.m_impulse.z),f.m_linearVelocity.x+=d*this.m_impulse.x,f.m_linearVelocity.y+=
d*this.m_impulse.y,f.m_angularVelocity+=r*(l*this.m_impulse.y-m*this.m_impulse.x+this.m_impulse.z)):this.m_impulse.SetZero()
};
aa.prototype.SolveVelocityConstraints=function(){
var b,c=0,d=this.m_bodyA,e=this.m_bodyB,f=d.m_linearVelocity,g=d.m_angularVelocity,m=e.m_linearVelocity,l=e.m_angularVelocity,n=d.m_invMass,t=e.m_invMass,r=d.m_invI,u=e.m_invI;
b=d.m_xf.R;
var y=this.m_localAnchorA.x-d.m_sweep.localCenter.x,C=this.m_localAnchorA.y-d.m_sweep.localCenter.y,c=b.col1.x*y+b.col2.x*C,C=b.col1.y*y+b.col2.y*
C,y=c;
b=e.m_xf.R;
var z=this.m_localAnchorB.x-e.m_sweep.localCenter.x,E=this.m_localAnchorB.y-e.m_sweep.localCenter.y,c=b.col1.x*z+b.col2.x*E,E=b.col1.y*z+b.col2.y*E,z=c;
b=m.x-l*E-f.x+g*C;
var c=m.y+l*z-f.y-g*y,A=l-g,B=new j;
this.m_mass.Solve33(B,-b,-c,-A);
this.m_impulse.Add(B);
f.x-=n*B.x;
f.y-=n*B.y;
g-=r*(y*B.y-C*B.x+B.z);
m.x+=t*B.x;
m.y+=t*B.y;
l+=u*(z*B.y-E*B.x+B.z);
d.m_angularVelocity=g;
e.m_angularVelocity=l
};
aa.prototype.SolvePositionConstraints=function(){
var c,d=0,f=this.m_bodyA,g=this.m_bodyB;

c=f.m_xf.R;
var m=this.m_localAnchorA.x-f.m_sweep.localCenter.x,n=this.m_localAnchorA.y-f.m_sweep.localCenter.y,d=c.col1.x*m+c.col2.x*n,n=c.col1.y*m+c.col2.y*n,m=d;
c=g.m_xf.R;
var t=this.m_localAnchorB.x-g.m_sweep.localCenter.x,l=this.m_localAnchorB.y-g.m_sweep.localCenter.y,d=c.col1.x*t+c.col2.x*l,l=c.col1.y*t+c.col2.y*l,t=d;
c=f.m_invMass;
var d=g.m_invMass,q=f.m_invI,u=g.m_invI,r=g.m_sweep.c.x+t-f.m_sweep.c.x-m,y=g.m_sweep.c.y+l-f.m_sweep.c.y-n,C=g.m_sweep.a-f.m_sweep.a-this.m_referenceAngle,z=10*
b.b2_linearSlop,E=Math.sqrt(r*r+y*y),A=e.Abs(C);
E>z&&(q*=1,u*=1);
this.m_mass.col1.x=c+d+n*n*q+l*l*u;
this.m_mass.col2.x=-n*m*q-l*t*u;
this.m_mass.col3.x=-n*q-l*u;
this.m_mass.col1.y=this.m_mass.col2.x;
this.m_mass.col2.y=c+d+m*m*q+t*t*u;
this.m_mass.col3.y=m*q+t*u;
this.m_mass.col1.z=this.m_mass.col3.x;
this.m_mass.col2.z=this.m_mass.col3.y;
this.m_mass.col3.z=q+u;
z=new j;
this.m_mass.Solve33(z,-r,-y,-C);
f.m_sweep.c.x-=c*z.x;
f.m_sweep.c.y-=c*z.y;
f.m_sweep.a-=q*(m*z.y-n*z.x+z.z);
g.m_sweep.c.x+=d*z.x;
g.m_sweep.c.y+=
d*z.y;
g.m_sweep.a+=u*(t*z.y-l*z.x+z.z);
f.SynchronizeTransform();
g.SynchronizeTransform();
return E<=b.b2_linearSlop&&A<=b.b2_angularSlop
};
Box2D.inherit(V,Box2D.Dynamics.Joints.b2JointDef);
V.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
V.b2WeldJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,arguments);
this.localAnchorA=new f;
this.localAnchorB=new f
};
V.prototype.b2WeldJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=y.e_weldJoint;
this.referenceAngle=
0
};
V.prototype.Initialize=function(b,c,d){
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
var f=this.m_ctx,j=this.m_drawScale;
f.beginPath();
f.strokeStyle=this._color(e.color,this.m_alpha);
f.moveTo(b[0].x*j,b[0].y*j);
for(e=1;
e<d;
e++)f.lineTo(b[e].x*j,b[e].y*j);
f.lineTo(b[0].x*j,b[0].y*j);
f.closePath();
f.stroke()
}
};
b.prototype.DrawSolidPolygon=function(b,d,e){
if(d){
var f=this.m_ctx,j=this.m_drawScale;
f.beginPath();
f.strokeStyle=this._color(e.color,this.m_alpha);
f.fillStyle=this._color(e.color,this.m_fillAlpha);
f.moveTo(b[0].x*j,b[0].y*j);
for(e=
1;
e<d;
e++)f.lineTo(b[e].x*j,b[e].y*j);
f.lineTo(b[0].x*j,b[0].y*j);
f.closePath();
f.fill();
f.stroke()
}
};
b.prototype.DrawCircle=function(b,d,e){
if(d){
var f=this.m_ctx,j=this.m_drawScale;
f.beginPath();
f.strokeStyle=this._color(e.color,this.m_alpha);
f.arc(b.x*j,b.y*j,d*j,0,2*Math.PI,!0);
f.closePath();
f.stroke()
}
};
b.prototype.DrawSolidCircle=function(b,d,e,f){
if(d){
var j=this.m_ctx,n=this.m_drawScale,m=b.x*n,g=b.y*n;
j.moveTo(0,0);
j.beginPath();
j.strokeStyle=this._color(f.color,this.m_alpha);
j.fillStyle=
this._color(f.color,this.m_fillAlpha);
j.arc(m,g,d*n,0,2*Math.PI,!0);
j.moveTo(m,g);
j.lineTo((b.x+e.x*d)*n,(b.y+e.y*d)*n);
j.closePath();
j.fill();
j.stroke()
}
};
b.prototype.DrawSegment=function(b,d,e){
var f=this.m_ctx,j=this.m_drawScale;
f.strokeStyle=this._color(e.color,this.m_alpha);
f.beginPath();
f.moveTo(b.x*j,b.y*j);
f.lineTo(d.x*j,d.y*j);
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
f++)for(var j=0;
j<c;
j++)if(b[f][j]){
var n=this._extractRectFromMap(b,c,d,j,f);
this.collisionRects.push(n)
}for(c=0;
c<this.collisionRects.length;
c++)d=this.collisionRects[c],b=new Box2D.Dynamics.b2BodyDef,b.position.Set(d.x*e*Box2D.SCALE+d.width*e/2*Box2D.SCALE,d.y*e*Box2D.SCALE+d.height*e/2*Box2D.SCALE),b=world.CreateBody(b),f=new Box2D.Collision.Shapes.b2PolygonShape,f.SetAsBox(d.width*e/2*Box2D.SCALE,d.height*e/2*Box2D.SCALE),b.CreateFixture2(f);

return world
},_extractRectFromMap:function(b,c,d,e,f){
for(var j={
x:e,y:f,width:1,height:1
},n=e+1;
n<c&&b[f][n];
n++)j.width++,b[f][n]=0;
for(c=f+1;
c<d;
c++){
f=0;
for(n=e;
n<e+j.width&&b[c][n];
n++)f++;
if(f==j.width){
j.height++;
for(n=e;
n<e+j.width;
n++)b[c][n]=0
}else break
}return j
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
var j=b[f],n=j.tile.x,m=j.tile.y;
if(!(-1<d.indexOf(j)))if(d.push(j),-1<j.neighbours.indexOf("right")){
for(var g=1;
!0==this.sideAbleCheck(c,j.tile.x+g,j.tile.y,"right");
)j.tile.x+
g<n&&(n=j.tile.x+g),d.push(c[j.tile.y][j.tile.x+g]),g++;
c[j.tile.y][n].settings.size.x*=g+1;
for(var u=c[j.tile.y][n].settings.vertices,z=0;
z<u.length;
z++)u[z].x*=g+1;
d.push(c[j.tile.y][j.tile.x+g+1]);
e.push(c[j.tile.y][n])
}else if(-1<j.neighbours.indexOf("down")&&-1==j.neighbours.indexOf("right")&&-1==j.neighbours.indexOf("left")){
j.tile.y+g<m&&(m=j.tile.y+g);
u=0;
for(n=1;
!0==this.sideAbleCheck(c,j.tile.x,j.tile.y+n,"down")&&!1==this.sideAbleCheck(c,j.tile.x,j.tile.y+n,"right")&&!1==this.sideAbleCheck(c,
j.tile.x,j.tile.y+n,"left");
)u=1,d.push(c[j.tile.y+n][j.tile.x]),n++;
!0==this.sideAbleCheck(c,j.tile.x,j.tile.y+n,"up")&&!1==this.sideAbleCheck(c,j.tile.x,j.tile.y+n,"right")&&!1==this.sideAbleCheck(c,j.tile.x,j.tile.y+n,"left")?u=1:!0==this.sideAbleCheck(c,j.tile.x,j.tile.y+n,"up")&&!0==this.sideAbleCheck(c,j.tile.x,j.tile.y+n,"right")?(d.splice(d.indexOf(c[j.tile.y+n][j.tile.x]),1),n--):!0==this.sideAbleCheck(c,j.tile.x,j.tile.y+n,"up")&&!0==this.sideAbleCheck(c,j.tile.x,j.tile.y+n,"left")&&(d.splice(d.indexOf(c[j.tile.y+
n][j.tile.x]),1),n--);
if(1==u){
c[m][j.tile.x].settings.size.y*=n+1;
u=c[m][j.tile.x].settings.vertices;
for(z=0;
z<u.length;
z++)u[z].y*=n+1;
c[j.tile.y+n]&&d.push(c[j.tile.y+n][j.tile.x])
}e.push(c[m][j.tile.x])
}else if(!(-1<j.neighbours.indexOf("left")))if(-1<j.neighbours.indexOf("up")){
if(!0==this.sideAbleCheck(c,j.tile.x,j.tile.y-1,"down")&&(!0==this.sideAbleCheck(c,j.tile.x,j.tile.y-1,"right")||!0==this.sideAbleCheck(c,j.tile.x,j.tile.y-1,"left")))d.push(c[j.tile.y][j.tile.x]),e.push(c[j.tile.y][j.tile.x])
}else d.push(c[j.tile.y][j.tile.x]),
e.push(c[j.tile.y][j.tile.x])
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
d[e],j=f.settings.size.x,n=f.settings.size.y,m=f.settings.vertices,g=new Box2D.Dynamics.b2BodyDef;
g.position.Set(f.x*Box2D.SCALE+j/2*Box2D.SCALE,f.y*Box2D.SCALE+n/2*Box2D.SCALE);
j=world.CreateBody(g);
f=new Box2D.Collision.Shapes.b2PolygonShape;
f.SetAsArray(m,m.length);
j.CreateFixture2(f)
}return world
},setupContactListener:function(){
var b=function(b,c,f){
var j=c.GetFixtureA().GetBody().entity,n=c.GetFixtureB().GetBody().entity;
if(j&&n)j[b](n,c,f),n[b](j,c,f);
else if(j&&!n)j[b](null,c,f);
else if(n&&
!j)n[b](null,c,f)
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
var d=ig.copy(b.data),e=b.tilesize,f=b.width,j=b.height,n,m,g,u,z,B,A,y,C,E;
for(B=0;
B<j;
B++)for(z=0;
z<f;
z++){
E=this._shapeFromTile(b,z,B);
C={
id:b.data[B][z],
ix:z,iy:B,x:z*e,y:B*e,width:e,height:e,shape:E
};
if(0<E.vertices.length){
m=[];
n=E.vertices;
g=E.segments;
A=0;
for(y=g.length;
A<y;
A++){
u=g[A];
var t=n[u.a],G=C.width/20,I=C.height/20;
m[u.a]={
x:t.x.map(0,1,-G,G),y:t.y.map(0,1,-I,I)
}
}E.vertices=m;
E.vertices[E.vertices.length-1].x===E.vertices[0].x&&E.vertices[E.vertices.length-1].y===E.vertices[0].y&&E.vertices.pop();
n={
id:C.id,settings:{
size:{
x:C.width,y:C.height
},vertices:ig.copy(E.vertices)
},x:C.x,y:C.y,tile:{
x:z,y:B
}
};
c.push(n)
}d[B][z]=C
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
var j=b[e];
d=e===c-1?0:e+1;
var n=b[d],m=n.x-j.x,j=n.y-j.y,n=Math.sqrt(m*m+j*j);
f.push({
a:e,b:d,normal:{
x:j/n,y:-m/n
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
var e=e.y,j=f.x,f=f.y,n=j-b,m=f-e,g=d[2]={
x:0>m?1:0,y:0<n?1:0
},u=g.x,g=g.y,z;
z=!1;
if(1>Math.abs(n)&&1>Math.abs(m)){
var n=_utv2.pointQuadrant(b,e,0.5,0.5),m=_utv2.pointQuadrant(j,f,0.5,0.5),B=_utv2.pointQuadrant(u,g,0.5,0.5);
!(n&B)&&!(m&B)&&(z=!0)
}!0===z?(u!==g?(z=u,m=g,1==u?(g=1,n=0):(g=0,n=1)):(n=u,m=1==u?z=0:z=1),d[3]={
x:z,y:g
},d[4]={
x:n,y:m
}):(u!==g?(z=
u,m=g,1==u?(g=Math.max(e,f),n=Math.min(b,j)):(g=Math.min(e,f),n=Math.max(b,j))):(n=u,1==u?(z=Math.min(b,j),m=Math.min(e,f)):(z=Math.max(b,j),m=Math.max(e,f))),z===b&&g===e||z===j&&g===f?n===b&&m===e||n===j&&m===f||(d[3]={
x:n,y:m
}):d[3]={
x:z,y:g
});
d=this._pointsToConvexHull(d)
}this.defaultTileVerticesDef[c]=d
}return d
},_pointsToConvexHull:function(b){
if(3>b.length)return b;
var c,d,e=0,f=b[e],j;
c=1;
for(d=b.length;
c<d;
c++)j=b[c],j.y===f.y?j.x<f.x&&(e=c,f=j):j.y<f.y&&(e=c,f=j);
var n=[],m;
c=0;
for(d=b.length;
c<
d;
c++)c!==e&&(j=b[c],m={
x:j.x,y:j.y
},m.angle=Math.atan((j.y-f.y)/(j.x-f.x)),0>m.angle&&(m.angle+=Math.PI),m.distance=(j.x-f.x)*(j.x-f.x)+(j.y-f.y)*(j.y-f.y),m.index=c,n.push(m));
n.sort(function(b,c){
return b.angle<c.angle?-1:b.angle>c.angle?1:b.distance<c.distance?-1:b.distance>c.distance?1:0
});
n.unshift(n[n.length-1],{
x:f.x,y:f.y,index:e
});
e=2;
c=3;
for(d=b.length;
c<=d;
c++){
for(;
0>=this._pointsCW(n[e-1],n[e],n[c]);
)e--;
e++;
f=n[c];
n[c]=n[e];
n[e]=f
}d=[];
for(c=0;
c<=e;
c++)d[c]=b[n[c].index];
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
var j=window.innerHeight/mobileHeight,n=window.innerWidth/
mobileWidth;
f.css("left",this.pos.x*n);
f.css("top",this.pos.y*j);
f.css("width",this.size.x*n);
f.css("height",this.size.y*j)
}else j=w/2-destW/2,n=h/2-destH/2,console.log(j,n),f.css("left",j+this.pos.x*multiplier),f.css("top",n+this.pos.y*multiplier),f.css("width",this.size.x*multiplier),f.css("height",this.size.y*multiplier);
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

ig.module("game.entities.buttons.button").requires("impact.entity").defines(function(){
EntityButton=ig.Entity.extend({
collides:ig.Entity.COLLIDES.NEVER,type:ig.Entity.TYPE.A,fillColor:null,layer:0,isClicked:!1,scale:{
x:1,y:1
},animImage:new ig.Image("media/graphics/sprites/ui/bt-text.png"),offAnimImage:new ig.Image("media/graphics/sprites/ui/bt-text.png"),musicImage:new ig.Image("media/graphics/sprites/ui/music.png"),soundImage:new ig.Image("media/graphics/sprites/ui/sound.png"),enabled:!0,isShown:!0,
withText:!1,anchor:{
x:0.5,y:0
},buttonText:"",isToggleMusic:!1,isToggleSound:!1,init:function(b,c,d){
this.parent(b,c,d);
this.setAnim();
this.setAnchor(this.anchor.x,this.anchor.y);
this.layer=ig.game.currentLayer;
this.scaleX0=this.scale.x;
this.scaleY0=this.scale.y;
this.scaleX1=0.9*this.scaleX0;
this.scaleY1=0.9*this.scaleY0;
this.scaleX2=1.04*this.scaleX0;
this.scaleY2=1.04*this.scaleY0
},ready:function(){
this.parent();
this.clickTime=ig.system.clock.delta()
},setAnim:function(){
this.animSheet=new ig.AnimationSheet(this.animImage.path,
this.animImage.width,this.animImage.height);
this.offSheet=new ig.AnimationSheet(this.offAnimImage.path,this.animImage.width,this.animImage.height);
this.addAnim("idle",1,[0],!0);
this.anims.off=new ig.Animation(this.offSheet,1,[0]);
this.size.x=this.animSheet.width*this.scale.x;
this.size.y=this.animSheet.height*this.scale.y
},clicked:function(){
var b=this.clickTime;
this.clickTime=ig.system.clock.delta();
!(0.35>this.clickTime-b)&&this.enabled&&ig.game.currentLayer==this.layer&&(this.isClicked=!0,this.tween({
scale:{
x:this.scaleX1,
y:this.scaleY1
}
},0.025).start(),ig.soundHandler.sfxPlayer.play("button"))
},released:function(){
this.isClicked&&this.enabled&&(ig.domHandler.getElementById("#canvas").css("cursor","default"),this.isClicked=!1,this.tween({
scale:{
x:this.scaleX0,y:this.scaleY0
}
},0.025,{
onComplete:function(){
this.callback()
}.bind(this)
}).start())
},leave:function(){
this.isClicked=!1;
ig.domHandler.getElementById("#canvas").css("cursor","default");
this.tween({
scale:{
x:this.scaleX0,y:this.scaleY0
}
},0.025).start()
},over:function(){
ig.game.currentLayer==
this.layer&&this.enabled&&(ig.domHandler.getElementById("#canvas").css("cursor","pointer"),this.tween({
scale:{
x:this.scaleX2,y:this.scaleY2
}
},0.025).start())
},draw:function(){
if(this.isShown){
var b=ig.system.context;
b.save();
b.translate(ig.system.getDrawPos(this.pos.x.round()-ig.game.screen.x+this.size.x/2-this.offset.x),ig.system.getDrawPos(this.pos.y.round()-ig.game.screen.y+this.size.y/2-this.offset.y));
b.scale(this.scale.x,this.scale.y);
this.currentAnim&&this.currentAnim.draw(-this.size.x/2,-this.size.y/
2);
this.withText&&this.drawText();
this.isToggleMusic&&this.musicImage.draw(-this.size.x/2-150,-this.size.y/2+5);
this.isToggleSound&&this.soundImage.draw(-this.size.x/2-150,-this.size.y/2+5);
b.restore()
}
},callback:function(){

},drawText:function(){
ig.game.setTextStyle("28px title","#FFF","center");
ig.game.drawText(this.buttonText,0,10)
},setShown:function(b){
this.isShown=this.enabled=b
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
this.pos.x==b&&this.pos.y==c||(this.pos.x=b,this.pos.y=c,ig.sizeHandler.dynamicClickableEntityDivs[this.identifier]={

},ig.sizeHandler.dynamicClickableEntityDivs[this.identifier].width=this.size.x,ig.sizeHandler.dynamicClickableEntityDivs[this.identifier].height=this.size.y,ig.sizeHandler.dynamicClickableEntityDivs[this.identifier].entity_pos_x=
this.pos.x,ig.sizeHandler.dynamicClickableEntityDivs[this.identifier].entity_pos_y=this.pos.y,ig.sizeHandler.resizeLayers())
},createClickableOutboundLayer:function(b,c,d,e){
var f=ig.domHandler.create("div");
ig.domHandler.attr(f,"id",b);
var j=ig.domHandler.create("a");
e?(ig.domHandler.attr(j,"href",c),ig.domHandler.attr(j,"target","_blank")):ig.domHandler.attr(j,"href",c);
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
var n=e.left,m=e.top;
console.log(e.left);
ig.sizeHandler.disableStretchToFitOnMobileFlag?(e=Math.floor(n+this.pos.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px",m=Math.floor(m+this.pos.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px",n=Math.floor(this.size.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px",d=Math.floor(this.size.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px"):(e=Math.floor(this.pos.x*
ig.sizeHandler.sizeRatio.x)+"px",m=Math.floor(this.pos.y*ig.sizeHandler.sizeRatio.y)+"px",n=Math.floor(this.size.x*ig.sizeHandler.sizeRatio.x)+"px",d=Math.floor(this.size.y*ig.sizeHandler.sizeRatio.y)+"px")
}else e=ig.domHandler.getElementById("#canvas"),e=ig.domHandler.getOffsets(e),n=e.left,m=e.top,ig.sizeHandler.enableStretchToFitOnDesktopFlag?(e=Math.floor(n+this.pos.x*ig.sizeHandler.sizeRatio.x)+"px",m=Math.floor(m+this.pos.y*ig.sizeHandler.sizeRatio.y)+"px",n=Math.floor(this.size.x*ig.sizeHandler.sizeRatio.x)+
"px",d=Math.floor(this.size.y*ig.sizeHandler.sizeRatio.y)+"px"):(e=Math.floor(n+this.pos.x*d)+"px",m=Math.floor(m+this.pos.y*d)+"px",n=Math.floor(this.size.x*d)+"px",d=Math.floor(this.size.y*d)+"px");
ig.domHandler.css(f,{
"float":"left",position:"absolute",left:e,top:m,width:n,height:d,"z-index":3
});
ig.domHandler.addEvent(f,"mousemove",ig.input.mousemove.bind(ig.input),!1);
ig.domHandler.appendChild(j,c);
ig.domHandler.appendChild(f,j);
ig.domHandler.appendToBody(f);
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

ig.module("game.entities.ori.branding-logo-placeholder").requires("impact.entity","game.entities.buttons.button-branding-logo").defines(function(){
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
type:ig.Entity.TYPE.A,gravityFactor:0,animImage:new ig.Image("media/graphics/sprites/ui/btn-moregames.png"),withText:!1,buttonText:_STRINGS.Game.MoreGames,size:{
x:145,y:142
},zIndex:750,clickableLayer:null,link:null,newWindow:!1,div_layer_name:"more-games",name:"moregames",isHidden:!1,init:function(b,c,d){
this.animSheet=
new ig.AnimationSheet(this.animImage.path,this.animImage.width,this.animImage.height);
this.parent(b,c,d);
ig.global.wm||(this.div_layer_name=d.div_layer_name?d.div_layer_name:"more-games",_SETTINGS.MoreGames.Enabled?(_SETTINGS.MoreGames.Link&&(this.link=_SETTINGS.MoreGames.Link),_SETTINGS.MoreGames.NewWindow&&(this.newWindow=_SETTINGS.MoreGames.NewWindow),this.clickableLayer=new ClickableDivLayer(this),this.setAnchoredPosition(-this.size.x/2+110,200,"center-middle")):this.kill())
},show:function(){
var b=
ig.domHandler.getElementById("#"+this.div_layer_name);
ig.domHandler.show(b)
},hide:function(){
var b=ig.domHandler.getElementById("#"+this.div_layer_name);
ig.domHandler.hide(b)
},update:function(){
this.parent();
this.clickableLayer.update(this.pos.x-ig.game.screen.x,this.pos.y-ig.game.screen.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.ori.pointer").requires("impact.entity").defines(function(){
EntityPointer=ig.Entity.extend({
checkAgainst:ig.Entity.TYPE.BOTH,size:new Vector2(16,16),isFirstPressed:!1,isPressed:!1,isReleased:!1,isHovering:!1,hoveringItem:null,objectArray:[],clickedObjectList:[],ignorePause:!0,zIndex:5500,check:function(b){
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

ig.module("game.entities.ori.select").requires("impact.entity").defines(function(){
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
var j=w/2-destW/2,n=h/
2-destH/2;
w==mobileWidth?($("#"+f.id).css("left",this.pos.x),$("#"+f.id).css("top",this.pos.y)):($("#"+f.id).css("left",j+this.pos.x*multiplier),$("#"+f.id).css("top",n+this.pos.y*multiplier));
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

ig.module("game.entities.ui.fade").requires("impact.entity").defines(function(){
EntityFade=ig.Entity.extend({
size:{
x:2,y:2
},name:"fade",alpha:0,fadeOut:!1,end:!1,zIndex:3E3,init:function(b,c,d){
this.parent(b,c,d);
this.fadeOut||(this.alpha=1)
},update:function(){
if(!this.end)if(this.fadeOut){
var b=this.alpha+0.06;
1>b?this.alpha=b:(this.alpha=1,this.end=!0,this.callback(),this.kill())
}else b=this.alpha-0.07,0<b?this.alpha=b:(this.alpha=0,this.end=!0,this.kill())
},draw:function(){
ig.system.context.save();

ig.system.context.globalAlpha=this.alpha;
ig.system.context.fillStyle="#000";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
ig.system.context.globalAlpha=1;
ig.system.context.restore()
},callback:function(){

}
})
});
ig.baked=!0;

ig.module("game.entities.opening-marketjs-logo").requires("impact.entity").defines(function(){
EntityOpeningMarketJSLogo=ig.Entity.extend({
objects:[],letterM:null,logoShield:null,text:null,localTweens:[],logoOriX:0,logoOriY:0,textOriX:0,textOriY:0,logoCanvas:null,init:function(b,c,d){
this.parent(b,c,d);
logoSize=148/960*Math.min(ig.system.width,ig.system.height);
this.text=this.addObject("drawText",0,0,logoSize,logoSize);
this.cover=this.addObject("drawCover",0,0,logoSize,logoSize);
this.logoShield=this.addObject("drawLogoShield",
0,0,logoSize,logoSize);
this.letterM=this.addObject("drawLetterM",0,0,logoSize,logoSize);
this.logoOriX=0-2.2*logoSize;
this.logoOriY=0;
this.textOriX=0-1.378*logoSize;
this.textOriY=0-0.5*logoSize;
this.logoShield.x=0;
this.logoShield.y=0;
this.logoShield.scaleX=0;
this.logoShield.scaleY=0;
this.logoShield.alpha=0;
this.letterM.x=this.logoShield.x;
this.letterM.y=this.logoShield.y;
this.letterM.scaleX=0;
this.letterM.scaleY=0;
this.letterM.alpha=0;
this.text.x=4.6*-logoSize;
this.text.y=this.textOriY;
this.cover.x=
this.logoShield.x;
this.cover.y=0;
this.addLocalDelayedCall(0.6,function(){
this.addLocalTweenTo(this.logoShield,{
scaleX:2,scaleY:2
},0.5,this.backOut);
this.addLocalTweenTo(this.logoShield,{
alpha:1
},0.2,this.quadOut);
ig.soundHandler.sfxPlayer.play("logosplash1");
this.addLocalDelayedCall(0.4,function(){
this.addLocalTweenTo(this.letterM,{
scaleX:2,scaleY:2
},0.5,this.backOut);
this.addLocalTweenTo(this.letterM,{
alpha:1
},0.2,this.quadOut);
ig.soundHandler.sfxPlayer.play("logosplash1");
this.addLocalDelayedCall(0.2,
function(){
ig.soundHandler.sfxPlayer.play("logosplash2")
}.bind(this));
this.addLocalDelayedCall(0.6,function(){
this.addLocalTweenTo(this.logoShield,{
scaleX:1,scaleY:1
},0.4,this.quartOut);
this.addLocalTweenTo(this.logoShield,{
x:this.logoOriX,y:this.logoOriY
},0.4,this.quadOut);
this.addLocalTweenTo(this.letterM,{
scaleX:1,scaleY:1
},0.4,this.quartOut);
this.addLocalTweenTo(this.letterM,{
x:this.logoOriX,y:this.logoOriY
},0.4,this.quadOut);
this.addLocalTweenTo(this.text,{
x:this.textOriX
},0.8,this.backOut);

this.addLocalDelayedCall(2,function(){
this.addLocalTweenTo(this.logoShield,{
alpha:0
},0.6,this.quadOut);
this.addLocalTweenTo(this.text,{
alpha:0
},0.6,this.quadOut);
this.addLocalDelayedCall(1.3,function(){
this.playBgm();
ig.game.director.nextLevel()
}.bind(this))
}.bind(this))
}.bind(this))
}.bind(this))
}.bind(this))
},addObject:function(b,c,d,e,f){
b={
x:c,y:d,width:e,height:f,scaleX:1,scaleY:1,alpha:1,drawFunctionName:b
};
this.objects.push(b);
return b
},update:function(){
this.parent();
ig.wm||(this.unlockWebAudio(),
this.updateLocalTween(ig.system.tick),this.cover.x=this.logoShield.x,_SETTINGS.DeveloperBranding.Splash.Enabled||(this.playBgm(),ig.game.director.nextLevel(),this.kill()))
},playBgm:function(){
ig.soundHandler.bgmPlayer.play(ig.soundHandler.bgmPlayer.soundList.background)
},unlockWebAudio:function(){
if(ig.input.released("click"))try{
ig.soundHandler.unlockWebAudio()
}catch(b){

}
},addLocalDelayedCall:function(b,c){
this.addLocalTweenTo(null,{

},b,this.easeNone,0,c)
},addLocalTweenTo:function(b,c,d,e,f,g){
"undefined"==
typeof f&&(f=0);
"undefined"==typeof e&&(e=this.easeNone);
"undefined"==typeof g&&(g=null);
d={
obj:b,endProperties:c,duration:d,easing:e,delay:f,elapsed:0,deltaProperties:{

},startProperties:{

},onComplete:g
};
for(var j in c)Object.hasOwnProperty.call(c,j)&&(d.startProperties[j]=b[j],d.deltaProperties[j]=c[j]-b[j]);
this.localTweens.push(d)
},updateLocalTween:function(b){
for(var c=0;
c<this.localTweens.length;
c++){
var d=this.localTweens[c];
if(0<d.delay)d.delay-=b;
else{
d.elapsed+=b;
for(var e in d.deltaProperties)if(Object.hasOwnProperty.call(d.deltaProperties,
e)){
var f=d.deltaProperties[e],g=d.startProperties[e],j=d.easing,m=d.elapsed/d.duration;
1<m&&(m=1);
m=j(m);
d.obj[e]=g+f*m
}if(d.elapsed>=d.duration&&(this.localTweens.splice(c,1),c--,d.onComplete))d.onComplete()
}
}
},quadOut:function(b){
return-b*(b-2)
},quartOut:function(b){
return-(--b*b*b*b-1)
},backOut:function(b){
return(b-=1)*b*(2.70158*b+1.70158)+1
},easeNone:function(b){
return b
},draw:function(){
this.parent();
if(!ig.global.wm){
var b=ig.system.context;
b.fillStyle="#ffffff";
b.fillRect(0,0,ig.system.width,
ig.system.height);
for(b=0;
b<this.objects.length;
b++){
var c=this.objects[b];
1<c.alpha&&(c.alpha=1);
if(0!=c.scaleX&&0!=c.scaleY&&0<c.alpha)this[c.drawFunctionName](c)
}
}
},drawLogoShield:function(b){
this.logoCanvas||(this.logoCanvas=ig.$new("canvas"),this.logoCanvas.width=2*Math.max(ig.system.width,ig.system.height),this.logoCanvas.height=2*Math.max(ig.system.width,ig.system.height));
var c=this.logoCanvas.getContext("2d"),d=b.width*b.scaleX,e=b.height*b.scaleY,f=0,g=0;
c.clearRect(0,0,this.logoCanvas.width,
this.logoCanvas.height);
c.save();
c.fillStyle="#e35026";
c.beginPath();
c.moveTo(f+0.06*d,g);
c.lineTo(f+0.94*d,g);
c.lineTo(f+0.86*d,g+0.89*e);
c.lineTo(f+0.5*d,g+e);
c.lineTo(f+0.14*d,g+0.89*e);
c.closePath();
c.fill();
c.fillStyle="#ee652b";
c.beginPath();
c.moveTo(f+0.5*d,g+0.07*e);
c.lineTo(f+0.86*d,g+0.07*e);
c.lineTo(f+0.79*d,g+0.84*e);
c.lineTo(f+0.5*d,g+0.92*e);
c.closePath();
c.fill();
c.restore();
f=ig.system.width/2+b.x-d/2;
g=ig.system.height/2+b.y-e/2;
c=ig.system.context;
c.globalAlpha=b.alpha;
c.drawImage(this.logoCanvas,
0,0,d,e,f,g,d,e);
c.globalAlpha=1
},drawLetterM:function(b){
var c=ig.system.context,d=b.width*b.scaleX,e=b.height*b.scaleY,f=ig.system.width/2+b.x-d/2,g=ig.system.height/2+b.y-e/2;
c.save();
c.globalAlpha=b.alpha;
c.fillStyle="#ffffff";
c.beginPath();
c.moveTo(f+0.25*d,g+0.2*e);
c.lineTo(f+0.4*d,g+0.2*e);
c.lineTo(f+0.5*d,g+0.37*e);
c.lineTo(f+0.6*d,g+0.2*e);
c.lineTo(f+0.75*d,g+0.2*e);
c.lineTo(f+0.75*d,g+0.7*e);
c.lineTo(f+0.6*d,g+0.7*e);
c.lineTo(f+0.6*d,g+0.45*e);
c.lineTo(f+0.5*d,g+0.63*e);
c.lineTo(f+0.4*d,
g+0.45*e);
c.lineTo(f+0.4*d,g+0.7*e);
c.lineTo(f+0.25*d,g+0.7*e);
c.closePath();
c.fill();
c.globalAlpha=1;
c.restore()
},drawText:function(b){
if(ig.splashLogoFontLoaded){
var c=ig.system.context,d=b.height*b.scaleY,e=ig.system.width/2+b.x,f=ig.system.height/2+b.y;
c.save();
c.globalAlpha=b.alpha;
b=Math.round(115/152*d);
var g=Math.round(62/152*d);
c.textAlign="left";
c.fillStyle="#316198";
c.font=b+"px logofont";
c.;
c.font=g+"px logofont";
c.fillText("HTML5 gaming solutions",
e-0.02*g,f+d-0.1*g);
c.globalAlpha=1;
c.restore()
}
},drawCover:function(b){
var c=ig.system.context,d=ig.system.width/2+b.x;
c.save();
c.globalAlpha=b.alpha;
c.fillStyle="#ffffff";
c.fillRect(d-ig.system.width,0,ig.system.width,ig.system.height);
c.globalAlpha=1;
c.restore()
}
});
if("undefined"==typeof window.FontFaceObserver){
var b=function(b,c){
document.addEventListener?b.addEventListener("scroll",c,!1):b.attachEvent("scroll",c)
},c=function(b){
this.a=document.createElement("div");
this.a.setAttribute("aria-hidden",
"true");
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
this.c.style.cssText="max-width:none;
display:inline-block;
position:absolute;
height:100%;
width:100%;
overflow:scroll;
font-size:16px;
";
this.f.style.cssText=
"max-width:none;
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
},d=function(b,c){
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
},e=function(b){
var c=b.a.offsetWidth,d=c+100;
b.f.style.width=d+"px";
b.c.scrollLeft=d;
b.b.scrollLeft=b.b.scrollWidth+100;
return b.g!==c?(b.g=c,!0):!1
},f=function(c,d){
function f(){
var b=g;
e(b)&&b.a.parentNode&&d(b.g)
}var g=c;
b(c.b,f);
b(c.c,f);
e(c)
},j=function(b,c){
var d=c||{

};
this.family=b;
this.style=d.style||"normal";
this.weight=d.weight||"normal";
this.stretch=d.stretch||"normal"
},n=function(){
null===A&&(A=!!document.fonts);
return A
},m=function(){
if(null===B){
var b=document.createElement("div");

try{
b.style.font="condensed 100px sans-serif"
}catch(c){

}B=""!==b.style.font
}return B
},g=function(b,c){
return[b.style,b.weight,m()?b.stretch:"","100px",c].join(" ")
},u=null,z=null,B=null,A=null;
j.prototype.load=function(b,e){
var j=this,m=b||"BESbswy",A=0,B=e||3E3,O=(new Date).getTime();
return new Promise(function(b,e){
var y;
if(y=n())null===z&&(n()&&/Apple/.test(window.navigator.vendor)?(y=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/.exec(window.navigator.userAgent),z=!!y&&603>parseInt(y[1],
10)):z=!1),y=!z;
if(y){
y=new Promise(function(b,c){
function d(){
(new Date).getTime()-O>=B?c(Error(""+B+"ms timeout exceeded")):document.fonts.load(g(j,'"'+j.family+'"'),m).then(function(c){
1<=c.length?b():setTimeout(d,25)
},c)
}d()
});
var C=new Promise(function(b,c){
A=setTimeout(function(){
c(Error(""+B+"ms timeout exceeded"))
},B)
});
Promise.race([C,y]).then(function(){
clearTimeout(A);
b(j)
},e)
}else{
var L=function(){
function n(){
var c;
if(c=-1!=C&&-1!=D||-1!=C&&-1!=H||-1!=D&&-1!=H)(c=C!=D&&C!=H&&D!=H)||(null===
u&&(c=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/.exec(window.navigator.userAgent),u=!!c&&(536>parseInt(c[1],10)||536===parseInt(c[1],10)&&11>=parseInt(c[2],10))),c=u&&(C==L&&D==L&&H==L||C==Q&&D==Q&&H==Q||C==l&&D==l&&H==l)),c=!c;
c&&(q.parentNode&&q.parentNode.removeChild(q),clearTimeout(A),b(j))
}function z(){
if((new Date).getTime()-O>=B)q.parentNode&&q.parentNode.removeChild(q),e(Error(""+B+"ms timeout exceeded"));
else{
var b=document.hidden;
if(!0===b||void 0===b)C=y.a.offsetWidth,D=s.a.offsetWidth,H=x.a.offsetWidth,
n();
A=setTimeout(z,50)
}
}var y=new c(m),s=new c(m),x=new c(m),C=-1,D=-1,H=-1,L=-1,Q=-1,l=-1,q=document.createElement("div");
q.dir="ltr";
d(y,g(j,"sans-serif"));
d(s,g(j,"serif"));
d(x,g(j,"monospace"));
q.appendChild(y.a);
q.appendChild(s.a);
q.appendChild(x.a);
document.body.appendChild(q);
L=y.a.offsetWidth;
Q=s.a.offsetWidth;
l=x.a.offsetWidth;
z();
f(y,function(b){
C=b;
n()
});
d(y,g(j,'"'+j.family+'",sans-serif'));
f(s,function(b){
D=b;
n()
});
d(s,g(j,'"'+j.family+'",serif'));
f(x,function(b){
H=b;
n()
});
d(x,g(j,'"'+
j.family+'",monospace'))
};
document.body?L():document.addEventListener?document.addEventListener("DOMContentLoaded",function aa(){
document.removeEventListener("DOMContentLoaded",aa);
L()
}):document.attachEvent("onreadystatechange",function V(){
if("interactive"==document.readyState||"complete"==document.readyState)document.detachEvent("onreadystatechange",V),L()
})
}
})
};
"object"===typeof module?module.exports=j:(window.FontFaceObserver=j,window.FontFaceObserver.prototype.load=j.prototype.load);
console.log("font loader not exist : create new instance of font loader")
}j=
document.createElement("style");
j.type="text/css";
j.appendChild(document.createTextNode("@font-face {
font-family: 'logofont';
src: url('media/fonts/logofont.woff2') format('woff2'),url('media/fonts/logofont.woff') format('woff'),url('media/fonts/logofont.ttf') format('truetype')
}"));
document.head.appendChild(j);
ig.splashLogoFontLoaded=!1;
(new FontFaceObserver("logofont")).load().then(function(){
ig.splashLogoFontLoaded=!0
}).catch(function(){
console.log("Splash font failed to load :","media/fonts/logofont")
})
});

ig.baked=!0;
ig.module("game.levels.opening").requires("impact.image","game.entities.opening-marketjs-logo").defines(function(){
LevelOpening={
entities:[{
type:"EntityOpeningMarketJSLogo",x:520,y:212
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.buttons.button-play").requires("game.entities.buttons.button").defines(function(){
EntityButtonPlay=EntityButton.extend({
withText:!1,buttonText:_STRINGS.Game.Play,animImage:new ig.Image("media/graphics/sprites/ui/btn-play.png"),init:function(b,c,d){
this.parent(b,c,d);
this.setAnim();
this.setAnchoredPosition(-this.size.x/2,0,"center-middle")
},callback:function(){
ig.game.spawnEntity(EntityFade,0,0,{
fadeOut:!0,callback:function(){
0===ig.game.numberOfPlaying?ig.game.numberOfPlaying=
1:ig.game.numberOfPlaying++;
ig.game.box2dPaused=!1;
ig.game.director.jumpTo(LevelGame)
}
})
}
})
});
ig.baked=!0;

ig.module("game.entities.ui.popup").requires("impact.entity").defines(function(){
EntityPopup=ig.Entity.extend({
fontStyle:"college-bold",image:new ig.Image("media/graphics/sprites/ui/panel.png"),zIndex:1E3,dY:50,dt:0.65,isLevelSelect:!1,scale:{
x:1,y:1
},title:"",titleDY:25,init:function(b,c,d){
this.parent(b,c,d);
ig.game.currentLayer=ig.game.layers.POPUP;
this.easingIn=d.easingIn?d.easingIn:ig.Tween.Easing.Elastic.EaseOut;
this.easingOut=d.easingOut?d.easingOut:ig.Tween.Easing.Elastic.EaseIn;
this.setAnim();

this.pos.x=(ig.system.width-this.size.x)/2+ig.game.screen.x;
this.pos.y=-this.size.y-this.dY+ig.game.screen.y;
this.y0=(ig.system.height-this.size.y)/2+ig.game.screen.y;
this.moveIn()
},setAnim:function(){
this.animSheet=new ig.AnimationSheet(this.image.path,this.image.width,this.image.height);
this.addAnim("idle",1,[0],!0);
this.size.x=this.animSheet.width*this.scale.x;
this.size.y=this.animSheet.height*this.scale.y
},moveIn:function(){
var b=this;
this.y0=(ig.system.height-this.size.y)/2+ig.game.screen.y;

this.tween({
pos:{
y:this.y0
}
},this.dt,{
easing:this.easingIn,onComplete:function(){
b.callbackIn()
}
}).start();
setTimeout(function(){
ig.soundHandler.sfxPlayer.play("popup")
},120)
},moveOut:function(b){
var c=this;
this.tween({
pos:{
y:-this.size.y-this.dY+ig.game.screen.y
}
},this.dt,{
easing:this.easingOut,onComplete:function(){
null!=ig.game.main&&(ig.game.main.isPaused=!1);
ig.game.box2dPaused=!1;
ig.game.currentLayer=ig.game.layers.BASE;
c.callback(b);
c.kill()
}
}).start();
setTimeout(function(){
ig.soundHandler.sfxPlayer.play("popup")
},
650)
},update:function(){
this.parent();
this.titleY=this.pos.y+150-ig.game.screen.y
},draw:function(){
ig.game.drawBlackOverlay();
this.parent();
var b=ig.system.context;
b.save();
b.font="106px "+this.fontStyle;
b.fillStyle="#ffffff";
b.textAlign="center";
b.fillText(this.title,ig.responsive.halfWidth,this.titleY);
ig.system.context.restore()
},callback:function(){

},callbackIn:function(){

}
})
});
ig.baked=!0;

ig.module("game.entities.ui.slider").requires("impact.entity").defines(function(){
EntitySlider=ig.Entity.extend({
collides:ig.Entity.COLLIDES.NEVER,type:ig.Entity.TYPE.A,bar0:new ig.Image("media/graphics/sprites/ui/bar-empty.png"),bar1:new ig.Image("media/graphics/sprites/ui/bar-fill.png"),slider:new ig.Image("media/graphics/sprites/ui/slider.png"),isMusic:!0,isClicked:!1,icon:null,init:function(b,c,d){
this.parent(b,c,d);
this.size.x=this.bar1.width;
this.size.y=this.slider.height;
this.bar1Dy=(this.size.y-
this.bar1.height)/2;
this.bar0Dy=(this.size.y-this.bar0.height)/2;
this.minX=this.pos.x-3;
this.maxX=this.pos.x+this.size.x-this.slider.width+3;
b=this.isMusic?ig.game.load("music"):ig.game.load("sound");
this.sliderX=this.minX+b*(this.maxX-this.minX);
this.iconX=this.pos.x-this.icon.width-13;
this.iconDY=(this.size.y-this.icon.height)/2
},draw:function(){
this.bar0.draw(this.pos.x-ig.game.screen.x,this.pos.y+this.bar0Dy-ig.game.screen.y);
var b=this.sliderX-this.minX+this.slider.width/2;
ig.system.context.drawImage(this.bar1.data,
0,0,b,this.bar1.height,this.pos.x-ig.game.screen.x,this.pos.y+this.bar1Dy-ig.game.screen.y,b,this.bar1.height);
this.slider.draw(this.sliderX-ig.game.screen.x,this.pos.y-ig.game.screen.y);
this.icon.draw(this.iconX-ig.game.screen.x,this.pos.y+this.iconDY-ig.game.screen.y)
},clicking:function(){
if(!1!=this.isClicked){
var b=ig.game.io.getClickPos().x-this.slider.width/2+ig.game.screen.x;
this.sliderX=b<this.minX?this.minX:b>this.maxX?this.maxX:b
}
},clicked:function(){
this.isClicked=!0
},update:function(){
this.parent();

if(ig.input.released("click")&&this.isClicked){
this.isClicked=!1;
var b=(this.sliderX-this.minX)/(this.maxX-this.minX);
this.isMusic?(ig.game.save("music",b),ig.soundHandler.bgmPlayer.volume(b)):(ig.game.save("sound",b),ig.soundHandler.sfxPlayer.volume(b));
ig.soundHandler.sfxPlayer.play("button")
}
}
})
});
ig.baked=!0;

ig.module("game.entities.ui.slider-sound").requires("game.entities.ui.slider").defines(function(){
EntitySliderSound=EntitySlider.extend({
icon:new ig.Image("media/graphics/sprites/ui/sound.png"),isMusic:!1,init:function(b,c,d){
this.parent(b,c,d)
}
})
});
ig.baked=!0;

ig.module("game.entities.ui.slider-music").requires("game.entities.ui.slider").defines(function(){
EntitySliderMusic=EntitySlider.extend({
icon:new ig.Image("media/graphics/sprites/ui/music.png"),init:function(b,c,d){
this.parent(b,c,d)
},clicking:function(){
this.parent();
ig.soundHandler.bgmPlayer.volume((this.sliderX-this.minX)/(this.maxX-this.minX))
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-back").requires("game.entities.buttons.button").defines(function(){
EntityButtonBack=EntityButton.extend({
animImage:new ig.Image("media/graphics/sprites/ui/btn-back.png"),withText:!1,buttonText:_STRINGS.Game.OK,callback:function(){
this.parents.btnHome&&(this.parents.btnHome.enabled=!1);
this.parents.moveOut();
ig.game.home.morgames&&ig.game.home.moregames.isHidden&&(ig.game.home.moregames.isHidden=!1,ig.game.home.moregames.show())
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-home").requires("game.entities.buttons.button").defines(function(){
EntityButtonHome=EntityButton.extend({
animImage:new ig.Image("media/graphics/sprites/ui/btn-home.png"),init:function(b,c,d){
this.parent(b,c,d)
},callback:function(){
ig.game.director.jumpTo(LevelHome)
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-toggle").requires("game.entities.buttons.button").defines(function(){
EntityButtonToggle=EntityButton.extend({
animImage:new ig.Image("media/graphics/sprites/ui/chec&box.png"),offAnimImage:new ig.Image("media/graphics/sprites/ui/checkbox.1.png"),off:!1,isToggleMusic:!0,init:function(b,c,d){
this.parent(b,c,d);
this.currentAnim=(this.off=ig.game.load("musicAudioOff"))?this.anims.off:this.anims.idle
},callback:function(){
this.off?(this.currentAnim=this.anims.idle,
ig.soundHandler.unmuteBGM(),this.off=!1):(this.currentAnim=this.anims.off,ig.soundHandler.muteBGM(),this.off=!0);
ig.game.save("musicAudioOff",this.off)
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-toggle-sound").requires("game.entities.buttons.button").defines(function(){
EntityButtonToggleSound=EntityButton.extend({
animImage:new ig.Image("media/graphics/sprites/ui/chec&box.png"),offAnimImage:new ig.Image("media/graphics/sprites/ui/checkbox.1.png"),off:!1,isToggleSound:!0,init:function(b,c,d){
this.parent(b,c,d);
this.currentAnim=(this.off=ig.game.load("SFXAudioOff"))?this.anims.off:this.anims.idle
},callback:function(){
this.off?(this.currentAnim=this.anims.idle,
ig.soundHandler.unmuteSFX(),this.off=!1):(this.currentAnim=this.anims.off,ig.soundHandler.muteSFX(),this.off=!0);
ig.game.save("SFXAudioOff",this.off)
}
})
});
ig.baked=!0;

ig.module("game.entities.ui.popup-settings").requires("game.entities.ui.popup","game.entities.ui.slider-sound","game.entities.ui.slider-music","game.entities.buttons.button-back","game.entities.buttons.button-home","game.entities.buttons.button-toggle","game.entities.buttons.button-toggle-sound").defines(function(){
EntityPopupSettings=EntityPopup.extend({
image:new ig.Image("media/graphics/sprites/ui/panel.png"),init:function(b,c,d){
this.parent(b,c,d);
this.sliderSize={
x:252,y:40
};
this.imgSize={
x:102,
y:102
};
this.zIndex=1500;
this.btnSize={
x:102,y:102
};
this.musicToggle=this.spawnEntity(EntityButtonToggle,ig.responsive.halfWidth+ig.game.screen.x+85,0,{
controller:this
});
this.soundToggle=this.spawnEntity(EntityButtonToggleSound,ig.responsive.halfWidth+ig.game.screen.x+85,0,{
controller:this
});
this.parents.isSmall?(this.btnBack=this.spawnEntity(EntityButtonBack,ig.responsive.halfWidth-this.btnSize.x/2-40+ig.game.screen.x,0),this.btnHome=this.spawnEntity(EntityButtonHome,ig.responsive.halfWidth+this.btnSize.x/
2+40+ig.game.screen.x,0),ig.game.home.moregames&&(ig.game.home.moregames.isHidden=!0,ig.game.home.moregames.hide())):this.btnBack=this.spawnEntity(EntityButtonBack,ig.responsive.halfWidth+ig.game.screen.x,0);
this.title=_STRINGS.Game.Settings;
ig.game.sortEntitiesDeferred()
},update:function(){
this.parent();
this.btnBack.pos.y=this.pos.y+this.size.y-200;
this.musicToggle.pos.y=this.pos.y+this.size.y-425;
this.soundToggle.pos.y=this.pos.y+this.size.y-600;
this.parents.isSmall&&(this.btnHome.pos.y=this.pos.y+
this.size.y-200,this.musicToggle.pos.y=this.pos.y+this.size.y-425,this.soundToggle.pos.y=this.pos.y+this.size.y-600)
},callback:function(){
this.parents.isSmall?ig.game.home.moregames&&(ig.game.home.moregames.isHidden=!0,ig.game.home.moregames.hide()):ig.game.home.moregames&&(ig.game.home.moregames.isHidden=!1,ig.game.home.moregames.show())
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-yes").requires("game.entities.buttons.button").defines(function(){
EntityButtonYes=EntityButton.extend({
withText:!1,animImage:new ig.Image("media/graphics/sprites/ui/btn-yes.png"),init:function(b,c,d){
this.parent(b,c,d);
this.setAnim()
},callback:function(){
ig.game.spawnEntity(EntityFade,0,0,{
fadeOut:!0,callback:function(){
ig.game.numberOfPlaying++;
ig.game.box2dPaused=!1;
ig.game.director.jumpTo(LevelGame)
}
})
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-no").requires("game.entities.buttons.button").defines(function(){
EntityButtonNo=EntityButton.extend({
animImage:new ig.Image("media/graphics/sprites/ui/btn-no.png"),withText:!1,init:function(b,c,d){
this.parent(b,c,d)
},callback:function(){
ig.game.director.jumpTo(LevelHome)
}
})
});
ig.baked=!0;

ig.module("game.entities.ui.popup-game-over").requires("game.entities.ui.popup","game.entities.buttons.button-yes","game.entities.buttons.button-no").defines(function(){
EntityPopupGameOver=EntityPopup.extend({
fontStyle:"college-bold",image:new ig.Image("media/graphics/sprites/ui/panel.png"),init:function(b,c,d){
this.parent(b,c,d);
this.oops=_STRINGS.Game.Oops;
this.tryAgain=_STRINGS.Game.TryAgain;
this.hightScoreLabel=_STRINGS.Game.BestScore;
this.yourScore=_STRINGS.Game.YourScore;
this.centerX=this.pos.x+
this.size.x/2;
this.zIndex=1E3;
this.btnSize={
x:123,y:67
};
this.btnYes=this.spawnEntity(EntityButtonYes,3*this.centerX/2-20,0);
this.btnNo=this.spawnEntity(EntityButtonNo,this.centerX/2+20,0);
ig.game.sortEntitiesDeferred()
},update:function(){
this.parent();
this.oopsY=this.pos.y+this.size.y/5-20;
this.tryAgainY=this.pos.y+this.size.y/3-5;
this.scoreY=this.pos.y+this.size.y/2-10;
this.hightScoreY=this.pos.y+this.size.y/2+140;
this.btnYes.pos.y=this.pos.y+this.size.y-165;
this.btnNo.pos.y=this.pos.y+this.size.y-
165
},draw:function(){
this.parent();
var b=ig.system.context;
b.save();
b.font="106px "+this.fontStyle;
b.fillStyle="#ffffff";
b.textAlign="center";
b.fillText(this.oops,this.centerX-ig.game.screen.x,this.oopsY-ig.game.screen.y);
b.fillStyle="#000000";
b.font="76px "+this.fontStyle;
b.fillText(this.tryAgain,this.centerX-ig.game.screen.x,this.tryAgainY-ig.game.screen.y);
b.restore();
b.save();
b.fillStyle="#ff4a4a";
b.font="156px editundo";
b.textAlign="center";
b.fillText(ig.game.score,this.centerX-ig.game.screen.x,
this.scoreY-ig.game.screen.y);
b.restore();
b=ig.system.context;
b.save();
b.fillStyle="#000000";
b.font="46px college-bold";
b.textAlign="center";
b.fillText(this.yourScore,this.centerX-ig.game.screen.x,this.scoreY-ig.game.screen.y+55);
b.restore();
b.save();
b.fillStyle="#ff4a4a";
b.font="116px editundo";
b.textAlign="center";
var c=ig.game.io.storage.get("flick-ball-highscore")||0,c=parseInt(c).toLocaleString();
b.fillText(c,this.centerX-ig.game.screen.x,this.hightScoreY-ig.game.screen.y);
b.restore();
b=ig.system.context;

b.save();
b.fillStyle="#000000";
b.font="46px college-bold";
b.textAlign="center";
b.fillText(this.hightScoreLabel,this.centerX-ig.game.screen.x,this.hightScoreY-ig.game.screen.y+55);
b.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-settings-big").requires("game.entities.buttons.button","game.entities.ui.popup-settings","game.entities.ui.popup-game-over").defines(function(){
EntityButtonSettingsBig=EntityButton.extend({
withText:!1,buttonText:_STRINGS.Game.Settings,animImage:new ig.Image("media/graphics/sprites/ui/btn-settings-big.png"),isSmall:!1,init:function(b,c,d){
this.parent(b,c,d);
this.setAnim();
_SETTINGS.MoreGames.Enabled?this.setAnchoredPosition(-this.size.x/2-100,200,"center-middle"):
this.setAnchoredPosition(-this.size.x/2,200,"center-middle")
},callback:function(){
ig.game.home.moregames&&(ig.game.home.moregames.isHidden=!0,ig.game.home.moregames.hide());
this.spawnEntity(EntityPopupSettings,0,0)
}
})
});
ig.baked=!0;

ig.module("game.entities.controllers.home-controller").requires("game.entities.buttons.button-play","game.entities.buttons.button-settings-big","game.entities.buttons.button-more-games").defines(function(){
EntityHomeController=ig.Entity.extend({
bgLandscape:new ig.Image("media/graphics/sprites/ui/bg-landscape.png"),bgPortrait:new ig.Image("media/graphics/sprites/ui/bg-landscape.png"),logo:new ig.Image("media/graphics/sprites/ui/logo.png"),logoPortrait:new ig.Image("media/graphics/sprites/ui/logo_portrait.png"),
floor:new ig.Image("media/graphics/sprites/ui/floor.png"),init:function(b,c,d){
this.parent(b,c,d);
ig.game.home=this;
ig.game.numberOfPlaying||(ig.game.numberOfPlaying=0);
ig.game.currentLayer=ig.game.layers.BASE;
0==ig.game.getEntitiesByType(EntityPointer).length&&ig.game.spawnEntity(EntityPointer,0,0);
b=ig.responsive.halfWidth;
c=ig.responsive.halfHeight;
this.spawnEntity(EntityButtonPlay,b,c-50);
_SETTINGS.MoreGames.Enabled?(this.spawnEntity(EntityButtonSettingsBig,b-100,2*c-250),this.moregames=this.spawnEntity(EntityButtonMoreGames,
b+100,2*c-250)):this.spawnEntity(EntityButtonSettingsBig,b,2*c-250);
ig.game.spawnEntity(ig.FullscreenButton,5,5,{
enterImage:new ig.Image("media/graphics/sprites/ui/btn-enter-fullscreen.png"),exitImage:new ig.Image("media/graphics/sprites/ui/btn-exit-fullscreen.png")
});
this.fullScreenBtn=ig.game.entities[ig.game.entities.length-1];
ig.game.spawnEntity(EntityFade,0,0);
ig.game.sortEntitiesDeferred()
},draw:function(){
ig.system.width<ig.system.height?(ig.responsive.fillImageScaled(this.bgPortrait),this.logoPortrait.draw(ig.responsive.halfWidth-
this.logoPortrait.width/2,0.2*ig.system.height)):(ig.responsive.fillImageScaled(this.bgLandscape),this.logo.draw(ig.responsive.halfWidth-this.logo.width/2,0.1*ig.system.height));
this.floor.draw(ig.responsive.halfWidth-this.floor.width/2,0.8*ig.system.height)
}
})
});
ig.baked=!0;
ig.module("game.levels.home").requires("game.entities.controllers.home-controller").defines(function(){
LevelHome={
entities:[{
type:"EntityHomeController",x:0,y:0
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.buttons.button-settings-small").requires("game.entities.buttons.button","game.entities.ui.popup-settings","game.entities.ui.popup-game-over").defines(function(){
EntityButtonSettingsSmall=EntityButton.extend({
animImage:new ig.Image("media/graphics/sprites/ui/btn-settings-small.png"),isSmall:!0,init:function(b,c,d){
this.parent(b,c,d);
this.setAnchoredPosition(-this.size.x,0,"top-right")
},callback:function(){
this.settingPopup=this.spawnEntity(EntityPopupSettings,0,0);
ig.game.main.isPaused=
!0;
ig.game.box2dPaused=!0
}
})
});
ig.baked=!0;

ig.module("game.entities.in-game.ball-check").requires("plugins.box2d.entity").defines(function(){
EntityBallCheck=ig.Box2DEntity.extend({
name:"ball-check",size:{
x:132,y:135
},box2dType:0,dynamicType:2,density:1,friction:0,restitution:0,init:function(b,c,d){
this.parent(b,c,d)
},preSolve:function(b,c){
c.SetEnabled(!1)
},beginContact:function(b){
ig.game.main.basket.hoop.currentAnim=ig.game.main.basket.hoop.anims.collide.rewind();
ig.game.ballCheck&&"ball"===b.name&&(ig.game.isGoal=!0)
},endContact:function(b){
ig.game.ballCheck&&
"ball"===b.name&&(ig.game.main.wind&&(ig.game.main.wind.kill(),ig.game.main.isHavingWind=!1),ig.game.main.bird&&ig.game.main.bird.kill(),ig.game.main.ball.fadeOut(0.1),3===ig.game.main.numberOfObtainedStars?(ig.game.main.addScore(5),ig.game.main.numberOfObtainedStars=0,5<=ig.game.main.combo&&(ig.game.main.combo=0)):3>ig.game.main.combo?(ig.game.main.addScore(1),ig.game.main.combo++):3<=ig.game.main.combo&&5>ig.game.main.combo?(ig.game.main.addScore(ig.game.main.combo-1),ig.game.main.combo++):(ig.game.main.addScore(ig.game.main.combo-
1),ig.game.main.combo=0),(ig.game.io.storage.get("flick-ball-highscore")||0)<ig.game.score&&ig.game.io.storage.set("flick-ball-highscore",ig.game.score),ig.game.ballCheck=!1);
ig.game.main.basket.hoop.currentAnim=ig.game.main.basket.hoop.anims.idle
}
})
});
ig.baked=!0;

ig.module("game.entities.in-game.hoop").requires("impact.entity","game.entities.in-game.ball-check").defines(function(){
EntityHoop=ig.Entity.extend({
zIndex:10,size:{
x:166,y:208
},animSheet:new ig.AnimationSheet("media/graphics/sprites/ui/hoop.png",166,208),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.addAnim("collide",0.032,[0,1,2,3,4,5,6,7,8,9],!0);
this.ballCheck=this.spawnEntity(EntityBallCheck,ig.system.width/2-66,350)
},update:function(){
this.parent();
this.ballCheck.body.SetAwake(!0);

this.ballCheck.body.SetPosition(new Box2D.Common.Math.b2Vec2((this.pos.x+this.size.x/2)*Box2D.SCALE,(this.pos.y+110)*Box2D.SCALE))
}
})
});
ig.baked=!0;

ig.module("game.entities.in-game.bar").requires("plugins.box2d.entity").defines(function(){
EntityBar=ig.Box2DEntity.extend({
size:{
x:7,y:144
},box2dType:2,dynamicType:2,density:1,friction:0,restitution:0.5,name:"bar",vertices:[{
x:-0.01,y:-7.18
},{
x:0.33,y:-7.01
},{
x:0.35,y:7.2
},{
x:-0.35,y:7.2
},{
x:-0.33,y:-7.03
}],init:function(b,c,d){
this.parent(b,c,d)
},preSolve:function(b,c){
this.parent();
ig.game.ballCheckBar||c.SetEnabled(!1)
}
})
});
ig.baked=!0;

ig.module("game.entities.in-game.star").requires("plugins.box2d.entity").defines(function(){
EntityStar=ig.Box2DEntity.extend({
name:"star",size:{
x:70,y:66
},pos:{
x:0,y:0
},scale:{
x:2,y:2
},type:ig.Entity.TYPE.A,animSheet:new ig.AnimationSheet("media/graphics/sprites/ui/star.png",70,66),box2dType:0,dynamicType:2,density:1,friction:0,restitution:0,isContacted:!1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.15,[0,1,2,3,4,5]);
this.addAnim("explore",0.04,[0,6,7,8,9,10,11],!0);
this.ready()
},
fadeIn:function(){
this.tween({
currentAnim:{
alpha:1
}
},1,{
onComplete:function(){

}.bind(this),delay:0
}).start()
},fadeOut:function(b){
this.tween({
currentAnim:{
alpha:0
}
},b,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut,delay:0
}).start()
},preSolve:function(b,c){
c.SetEnabled(!1)
},beginContact:function(b){
if("ball"===b.name&&!this.isContacted&&ig.game.isGoal){
this.isContacted=!0;
var c=this;
this.currentAnim=this.anims.explore.rewind();
this.tween({

},0,{
onComplete:function(){
c.kill();

3>ig.game.main.numberOfObtainedStars?ig.game.main.numberOfObtainedStars++:ig.game.main.numberOfObtainedStars=1
}.bind(this),delay:0.28
}).start();
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.gainStar)
}
}
})
});
ig.baked=!0;

ig.module("game.entities.in-game.basket").requires("impact.entity","game.entities.in-game.hoop","game.entities.in-game.bar","game.entities.in-game.star").defines(function(){
EntityBasket=ig.Entity.extend({
zIndex:1,size:{
x:572,y:533
},boardSize:{
x:320,y:252
},vel:{
x:0,y:0
},oriPos:{
x:0,y:0
},isMovingHorizontally:!1,isChangingPosition:!1,isHavingStar:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/ui/board.png",572,533),bonusImg:[new ig.Image("media/graphics/sprites/ui/x2.png"),new ig.Image("media/graphics/sprites/ui/x3.png"),
new ig.Image("media/graphics/sprites/ui/x4.png"),new ig.Image("media/graphics/sprites/ui/x5.png")],init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.hoop=this.spawnEntity(EntityHoop,0,0);
this.hoop.zIndex=this.zIndex+10;
this.leftBar=this.spawnEntity(EntityBar,this.hoop.pos.x,this.hoop.pos.y);
this.rightBar=this.spawnEntity(EntityBar,this.hoop.pos.x+this.hoop.size.x-12,this.hoop.pos.y);
this.star=null;
ig.game.sortEntitiesDeferred()
},update:function(){
this.parent();
if(20>=this.pos.x||
520<=this.pos.x+this.boardSize.x)this.vel.x=-this.vel.x;
this.isHavingStar&&(this.isHavingStar=!1,this.star=this.spawnEntity(EntityStar,0,0),this.star.zIndex=this.hoop.zIndex-1,ig.game.sortEntitiesDeferred(),this.star.fadeIn());
this.hoop.pos.x=this.pos.x+this.boardSize.x/2-this.hoop.size.x/2+27;
this.hoop.pos.y=this.pos.y+this.boardSize.y-50;
null!=this.star&&this.star.body.SetPosition(new Box2D.Common.Math.b2Vec2((this.pos.x+this.boardSize.x/2-5)*Box2D.SCALE,(this.hoop.pos.y+230)*Box2D.SCALE));
this.leftBar.body.SetPosition(new Box2D.Common.Math.b2Vec2((this.hoop.pos.x+
this.leftBar.size.x/2)*Box2D.SCALE,(this.hoop.pos.y+72)*Box2D.SCALE));
this.rightBar.body.SetPosition(new Box2D.Common.Math.b2Vec2((this.hoop.pos.x+this.hoop.size.x-this.leftBar.size.x/2)*Box2D.SCALE,(this.hoop.pos.y+72)*Box2D.SCALE))
},draw:function(){
this.parent();
3===ig.game.main.numberOfObtainedStars?this.bonusImg[3].draw(this.pos.x+this.boardSize.x/2-41.5-ig.game.screen.x-10,this.pos.y-ig.game.screen.y):3<=ig.game.main.combo&&5>=ig.game.main.combo&&this.bonusImg[ig.game.main.combo-3].draw(this.pos.x+
this.boardSize.x/2-41.5-ig.game.screen.x-10,this.pos.y-ig.game.screen.y)
},movingHorizontally:function(){
var b=0.5>Math.random()?-1:1;
this.vel.x=-40*b
},changingPosition:function(){
this.tween({
pos:{
x:Math.floor(Math.random()*(520-this.boardSize.x-19)+20),y:Math.floor(180*Math.random()+120)
}
},0.35,{
onComplete:function(){

}.bind(this),delay:0
}).start()
},backToFixedPosition:function(){
this.vel.x=0;
this.pos.x=this.oriPos.x;
this.pos.y=this.oriPos.y
}
})
});
ig.baked=!0;

ig.module("game.entities.in-game.shadow").requires("impact.entity").defines(function(){
EntityShadow=ig.Entity.extend({
zIndex:50,name:"shadow",size:{
x:165,y:45
},scale:{
x:1,y:1
},animSheet:new ig.AnimationSheet("media/graphics/sprites/ui/shadow.png",165,45),init:function(b,c,d){
this.parent(b,c,d);
this.alpha=0;
this.addAnim("idle",1,[0])
},fadeIn:function(){
this.size={
x:165,y:45
};
this.scale={
x:1,y:1
};
this.tween({
currentAnim:{
alpha:1
}
},0.2,{
delay:0.3
}).start()
},fadeOut:function(b){
this.tween({
currentAnim:{
alpha:0
},
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut,delay:0
},b).start()
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.in-game.ball").requires("plugins.box2d.entity","game.entities.in-game.shadow").defines(function(){
EntityBall=ig.Box2DEntity.extend({
maxVel:{
x:1E4,y:1E4
},type:ig.Entity.TYPE.A,angle:0,name:"ball",isReady:!0,dragTime:0,size:{
x:166,y:166
},scale:{
x:1,y:1
},images:[new ig.Image("media/graphics/sprites/ui/ball.png")],box2dType:1,dynamicType:0,density:5,friction:0,restitution:0.3,isContacted:!1,gameOver:!1,isThrowed:!1,init:function(b,c,d){
this.parent(b,c,d);
this.setupAnim()
},setupAnim:function(){
var b=
this.images[0];
this.animSheet=new ig.AnimationSheet(b.path,b.width,b.height);
this.addAnim("idle",0.1,[0],!0);
this.currentAnim=this.anims.idle;
this.sizeX0=this.size.x=b.width;
this.sizeX0=this.size.y=b.height;
this.pos.x=ig.responsive.halfWidth-this.size.x/2+ig.game.screen.x;
this.pos.y=ig.responsive.halfHeight+200+ig.game.screen.y;
this.timer=new ig.Timer;
this.speed=210;
this.scale0=0.6;
this.ds=0.0035;
this.shouldShrink=!1;
this.shrinkTimer=new ig.Timer(2.2);
this.shrinkTimer.pause();
this.shadow=this.spawnEntity(EntityShadow,
ig.responsive.halfWidth-82.5+ig.game.screen.x,ig.responsive.halfHeight+360+45+ig.game.screen.y)
},update:function(){
if(!this.parents.isPaused){
this.parent();
if(this.isClicked&&ig.input.released("click")){
this.parents.finger&&this.parents.finger.kill();
if(1.4<ig.system.clock.delta()-this.clickTime)return;
this.isReady=this.isClicked=!1;
var b=ig.game.io.getClickPos(),c=b.y-this.clickPos.y;
if(-100<c){
this.isReady=!0;
return
}var b=b.x-this.clickPos.x,d;
if(0==b)d=0,c=-this.speed;
else{
var e=Math.atan(c/b),
c=-Math.abs(this.speed*Math.sin(e));
d=0.5*this.speed*Math.cos(e);
d=0>b?-d:d
}b=new Box2D.Common.Math.b2Vec2(d,c);
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.swoosh);
this.body.SetAwake(!0);
this.body.SetLinearVelocity(b);
this.body.SetAngle(e);
this.body.SetAngularVelocity(0.15*d);
this.isThrowed=this.shouldShrink=!0;
this.shadow.fadeOut(0.2)
}ig.game.main.isHavingWind&&this.isThrowed&&(e=this.body.GetLinearVelocity(),windVel=ig.game.main.wind.blowToRight?0.2*ig.game.main.wind.force:
0.2*-ig.game.main.wind.force,this.body.SetAwake(!0),this.body.SetLinearVelocity(new Box2D.Common.Math.b2Vec2(e.x+windVel,e.y)));
this.shouldShrink&&(b=this.body.GetLinearVelocity(),e=this.body.GetAngle(),c=this.body.GetAngularVelocity(),ig.world.DestroyBody(this.body),d=this.scale.x-this.ds,this.setScale(d),this.size.x=166*d,this.size.y=166*d,this.createBody(),this.body.SetAngle(e),this.body.SetLinearVelocity(b),this.body.SetAngularVelocity(c));
this.pos.y+this.size.y>=ig.game.main.basket.hoop.pos.y-
1&&ig.game.ballCheck&&(this.shouldShrink=!1);
this.isThrowed&&!this.gameOver&&(70<this.body.GetPosition().y&&0<this.body.GetLinearVelocity().y&&!ig.game.isGoal)&&(this.fadeOut(0.1),this.gameOver=!0,ig.game.currentLayer=ig.game.layers.POPUP,setTimeout(function(){
ig.game.main.gameOver=!0
},300))
}
},clicked:function(){
this.isReady&&(this.fixedPos=this.body.GetPosition(),this.clickPos=ig.game.io.getClickPos(),this.isClicked=!0,this.clickTime=ig.system.clock.delta())
},resetBall:function(){
this.currentAnim=
this.anims.idle;
ig.world.DestroyBody(this.body);
this.setScale(1,1);
this.size.x=166;
this.size.y=166;
this.createBody();
var b=new Box2D.Common.Math.b2Vec2(27,79);
this.body.SetPosition(b);
this.isThrowed=this.isContacted=this.isClicked=this.shouldShrink=!1;
this.shadow.fadeIn();
this.fadeIn()
},fadeIn:function(){
var b=this;
this.tween({
currentAnim:{
alpha:1
}
},0.2,{
onComplete:function(){
var c=new Box2D.Common.Math.b2Vec2(0,0);
b.body.SetAwake(!0);
b.body.SetLinearVelocity(c);
b.parents.resetStatus()
}.bind(this),
delay:0.3
}).start()
},fadeOut:function(b){
var c=this;
this.tween({
currentAnim:{
alpha:0
}
},b,{
onComplete:function(){
c.parents.resetEntities()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut,delay:0
}).start()
},postSolve:function(b,c,d){
4E4<d.normalImpulses[0]&&"star"!=b.name&&"floor"!=b.name&&(this.shouldShrink=!1,ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.bounce))
}
})
});
ig.baked=!0;

ig.module("game.entities.in-game.floor").requires("plugins.box2d.entity").defines(function(){
EntityFloor=ig.Box2DEntity.extend({
zIndex:20,name:"floor",isReady:!0,size:{
x:480,y:171
},box2dType:0,dynamicType:2,density:1,friction:0,restitution:0,init:function(b,c,d){
this.parent(b,c,d);
this.pos.x=0;
this.pos.y=900;
this.delayTimer=new ig.Timer(1.5);
this.delayTimer.pause()
}
})
});
ig.baked=!0;

ig.module("game.entities.in-game.floor2").requires("plugins.box2d.entity").defines(function(){
EntityFloor2=ig.Box2DEntity.extend({
zIndex:20,name:"floor",isReady:!0,size:{
x:384,y:1
},isOnFloor2:!1,box2dType:0,dynamicType:2,density:1,friction:0,restitution:0,init:function(b,c,d){
this.parent(b,c,d);
this.pos.x=78;
this.pos.y=730
},preSolve:function(b,c){
this.isOnFloor2||c.SetEnabled(!1)
}
})
});
ig.baked=!0;

ig.module("game.entities.in-game.game-border").requires("plugins.box2d.entity").defines(function(){
EntityGameBorder=ig.Box2DEntity.extend({
size:{
x:0,y:960
},box2dType:0,dynamicType:2,density:1,friction:0,restitution:0,isCrossOver:!1,init:function(b,c,d){
this.parent(b,c,d)
},preSolve:function(b,c){
c.SetEnabled(!1)
},endContact:function(b){
"ball"===b.name&&!b.gameOver&&(b.gameOver=!0,b.fadeOut(0.1),ig.game.currentLayer=ig.game.layers.POPUP,setTimeout(function(){
ig.game.main.gameOver=!0
},300))
}
})
});

ig.baked=!0;

ig.module("game.entities.in-game.wind").requires("impact.entity").defines(function(){
EntityWind=ig.Entity.extend({
zIndex:50,name:"wind",size:{
x:100,y:62
},scale:{
x:1,y:1
},force:0,animSheet:new ig.AnimationSheet("media/graphics/sprites/ui/wind2.png",100,62),directionImg:[new ig.Image("media/graphics/sprites/ui/wind-direction-to-right.png"),new ig.Image("media/graphics/sprites/ui/wind-direction-to-left.png")],blowToRight:!0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.085,[0,1,2,3,4,
5,6,7]);
this.ready();
this.currentAnim.flip=!0
},draw:function(){
this.parent();
ig.system.context.save();
ig.game.setTextStyle("26px title","#ffffff","center");
ig.game.drawText(this.force+" km/s",this.pos.x+this.size.x/2-ig.game.screen.x+60,this.pos.y+this.size.y+15-ig.game.screen.y-40);
this.blowToRight?this.directionImg[0].draw(this.pos.x+2-ig.game.screen.x+20,this.pos.y+this.size.y+17-ig.game.screen.y-25):this.directionImg[1].draw(this.pos.x+2-ig.game.screen.x+20,this.pos.y+this.size.y+17-ig.game.screen.y-
25)
}
})
});
ig.baked=!0;

ig.module("game.entities.in-game.bird").requires("plugins.box2d.entity").defines(function(){
EntityBird=ig.Box2DEntity.extend({
zIndex:50,name:"wind",size:{
x:102,y:62
},scale:{
x:1,y:1
},animSheet:new ig.AnimationSheet("media/graphics/sprites/ui/bird.png",102,62),box2dType:0,dynamicType:1,density:1,friction:0,restitution:0,showTimer:null,isHidden:!1,flyToRight:!0,isLeftSide:!0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.15,[1,2,3,4]);
this.addAnim("fall",1,[0]);
this.ready();
this.showTimer=
new ig.Timer(1.5);
this.showTimer.pause()
},update:function(){
this.parent();
if(!this.isHidden&&(this.isLeftSide&&this.body.GetPosition().x/Box2D.SCALE-this.size.x/2>ig.system.width||!this.isLeftSide&&0>this.body.GetPosition().x/Box2D.SCALE+this.size.x/2-ig.game.screen.x))this.fadeOut(0),this.showTimer.unpause();
0<this.showTimer.delta()&&(this.fadeIn(),this.showTimer.reset(),this.showTimer.pause())
},fadeIn:function(){
this.tween({
currentAnim:{
alpha:1
}
},0.2,{
onComplete:function(){
this.createBody();
this.isHidden=
!1;
this.isLeftSide=0.5>Math.random();
this.currentAnim=this.anims.idle;
this.currentAnim.flip.x=this.isLeftSide?!1:!0;
this.setOriPosition();
this.setOriVelocity()
}.bind(this),delay:0
}).start()
},fadeOut:function(b){
null==b&&(b=0.2);
this.tween({
currentAnim:{
alpha:0
}
},b,{
onComplete:function(){
ig.world.DestroyBody(this.body);
this.isHidden=!0
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut,delay:0
}).start()
},setOriPosition:function(){
var b=this.isLeftSide?-(this.size.x-ig.game.screen.x)*Box2D.SCALE:(ig.system.width+
ig.game.screen.x)*Box2D.SCALE,c=Math.floor(300*Math.random()+120)*Box2D.SCALE,b=new Box2D.Common.Math.b2Vec2(b,c);
this.body.SetPosition(b)
},setOriVelocity:function(){
var b=this.isLeftSide?new Box2D.Common.Math.b2Vec2(30,0):new Box2D.Common.Math.b2Vec2(-30,0);
this.body.SetAwake(!0);
this.body.SetLinearVelocity(b)
},beginContact:function(b){
"ball"===b.name&&(b=new Box2D.Common.Math.b2Vec2(0,50),this.body.SetAwake(!0),this.body.SetLinearVelocity(b),this.fadeOut(0.3),this.currentAnim=this.anims.fall)
},
postSolve:function(b,c,d){
1E4<d.normalImpulses[0]&&ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.bird)
}
})
});
ig.baked=!0;

ig.module("game.entities.in-game.finger").requires("impact.entity").defines(function(){
EntityFinger=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/sprites/ui/hand.png",120,151),alpha:1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.2,[0],!0);
this.addAnim("hover",0.2,[1],!0);
this.currentAnim=this.anims.idle;
this.size.x=this.animSheet.width;
this.size.y=this.animSheet.height;
this.pos.x=ig.responsive.halfWidth-this.size.x/2+40+ig.game.screen.x;
this.pos.y=ig.responsive.halfHeight+
290+ig.game.screen.y;
this.zIndex=this.pos.y+this.size.y;
this.tweensFinger()
},update:function(){
this.parent()
},tweensFinger:function(){
this.tween({
pos:{
y:this.pos.y-150
}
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
},0.5,{
onComplete:function(){
this.resetFinger()
}.bind(this)
}).start()
}.bind(this)
}).start()
},resetFinger:function(){
this.pos.y=770;
this.currentAnim=this.anims.idle;
this.currentAnim.alpha=
1;
this.tweensFinger()
},kill:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.controllers.game-controller").requires("game.entities.buttons.button-settings-small","game.entities.in-game.basket","game.entities.in-game.ball","game.entities.in-game.floor","game.entities.in-game.floor2","game.entities.in-game.game-border","game.entities.in-game.wind","game.entities.in-game.bird","game.entities.in-game.star","game.entities.in-game.finger").defines(function(){
EntityGameController=ig.Entity.extend({
bgLandscape:new ig.Image("media/graphics/sprites/ui/bg-landscape.png"),boostBar:new ig.Image("media/graphics/sprites/ui/ui-meter-empty.png"),
boostFill:new ig.Image("media/graphics/sprites/ui/ui-meter-full.png"),boostStar:new ig.Image("media/graphics/sprites/ui/star-full.png"),boostStarEmpty:new ig.Image("media/graphics/sprites/ui/star-empty.png"),panelScore:new ig.Image("media/graphics/sprites/ui/panel-score.png"),groundFloor:new ig.Image("media/graphics/sprites/ui/floor.png"),barSize:{
x:540,y:100
},size:{
x:540,y:960
},zIndex:0,isPaused:!1,gameOver:!1,stopBonus:!1,combo:0,isHavingStar:!1,isHavingWind:!1,spawnWind:!1,numberOfThrows:0,numberOfObtainedStars:0,
init:function(b,c,d){
this.parent(b,c,d);
ig.game.currentLayer=ig.game.layers.BASE;
0==ig.game.getEntitiesByType(EntityPointer).length&&ig.game.spawnEntity(EntityPointer,0,0);
this.spawnEntity(EntityButtonSettingsSmall,ig.system.width-45,0);
this.basket=ig.game.spawnEntity(EntityBasket,this.pos.x+this.size.x/2-185,120);
this.basket.oriPos={
x:this.basket.pos.x,y:this.basket.pos.y
};
this.floor=this.spawnEntity(EntityFloor,0,0);
ig.ua.mobile&&(this.leftBorder=this.spawnEntity(EntityGameBorder,0,0),this.rightBorder=
this.spawnEntity(EntityGameBorder,ig.system.width,0));
this.ball=this.spawnEntity(EntityBall,0,0);
this.ball.zIndex=this.basket.zIndex+30;
ig.game.score=0;
this.score=_STRINGS.Game.Score;
ig.game.spawnEntity(EntityFade,0,0);
ig.game.sortEntitiesDeferred();
ig.game.ballCheck=!1;
ig.game.ballCheckBar=!1;
ig.game.isGoal=!1;
ig.game.main=this
},draw:function(){
this.parent();
var b=ig.system.context;
b.save();
ig.responsive.fillImageScaled(this.bgLandscape);
this.panelScore.draw(0,20);
this.groundFloor.draw(ig.responsive.halfWidth-
this.groundFloor.width/2-2,0.8*ig.system.height);
ig.game.setTextStyle("35px college-bold","#000000","left");
ig.game.drawText(this.score+":",15,68);
ig.game.drawText(ig.game.score,157,68);
var c=this.boostStar.width/2,d=this.numberOfObtainedStars-1;
0>d&&(d=0);
currentBarWidth=ig.system.width/2-c;
0<currentBarWidth&&(b.drawImage(this.boostBar.data,ig.system.width/2-1.5*this.boostBar.width/2,50,1.5*this.boostBar.width,this.boostBar.height),b.drawImage(this.boostFill.data,ig.system.width/2-1.5*this.boostFill.width/
2,50,0.8*this.boostFill.width*d,this.boostBar.height),this.boostStarEmpty.draw(currentBarWidth-100,this.barSize.y/2-this.boostStar.height/2),this.boostStarEmpty.draw(currentBarWidth,this.barSize.y/2-this.boostStar.height/2),this.boostStarEmpty.draw(currentBarWidth+100,this.barSize.y/2-this.boostStar.height/2),1==this.numberOfObtainedStars?this.boostStar.draw(currentBarWidth-100,this.barSize.y/2-this.boostStar.height/2):2==this.numberOfObtainedStars?(this.boostStar.draw(currentBarWidth-100,this.barSize.y/
2-this.boostStar.height/2),this.boostStar.draw(currentBarWidth,this.barSize.y/2-this.boostStar.height/2)):3==this.numberOfObtainedStars&&(this.boostStar.draw(currentBarWidth-100,this.barSize.y/2-this.boostStar.height/2),this.boostStar.draw(currentBarWidth,this.barSize.y/2-this.boostStar.height/2),this.boostStar.draw(currentBarWidth+100,this.barSize.y/2-this.boostStar.height/2)));
b.restore()
},update:function(){
this.parent();
this.isPaused||(this.gameOver&&this.showGameOver(),this.ball.pos.y+this.ball.size.y<
this.basket.hoop.pos.y&&!ig.game.ballCheck&&(ig.game.ballCheck=!0,ig.game.ballCheckBar=!0,this.ball.zIndex=this.basket.hoop.zIndex-1,ig.game.sortEntitiesDeferred()))
},addScore:function(b){
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.score);
ig.game.score+=b;
ig.game.ballCheck&&this.numberOfThrows++;
3<=this.numberOfThrows&&6>this.numberOfThrows&&this.basket.changingPosition();
6<=this.numberOfThrows&&9>this.numberOfThrows&&this.basket.movingHorizontally();
9<=this.numberOfThrows&&
12>this.numberOfThrows&&(this.basket.changingPosition(),this.basket.movingHorizontally());
12<=this.numberOfThrows&&15>this.numberOfThrows&&(this.basket.backToFixedPosition(),this.addWind());
15<=this.numberOfThrows&&18>this.numberOfThrows&&this.addObtades();
18<=this.numberOfThrows&&21>this.numberOfThrows&&(this.addWind(),this.addObtades());
21<=this.numberOfThrows&&(1===this.numberOfThrows%2?this.basket.changingPosition():this.basket.movingHorizontally(),this.addWind(),this.addObtades());
if(2<=ig.game.score){
var c=
this;
setTimeout(function(){
c.basket.isHavingStar=Math.random()<1/3?!0:!1;
ig.game.isGoal=!1
},300)
}
},addWind:function(){
this.isHavingWind=!0;
var b=25+ig.game.screen.y;
25>b&&(b=25);
this.wind=this.spawnEntity(EntityWind,ig.system.width/2-50+ig.game.screen.x,b);
ig.game.sortEntitiesDeferred();
this.wind.blowToRight=0.5>Math.random()?!0:!1;
this.wind.force=Math.floor(5*Math.random()+1);
this.wind.blowToRight||(this.wind.currentAnim.flip.x=!0)
},addObtades:function(){
this.bird=ig.game.spawnEntity(EntityBird,
-999,-999);
this.bird.zIndex=this.basket.hoop.zIndex+2;
ig.game.sortEntitiesDeferred();
this.bird.fadeOut(0);
this.bird.fadeIn()
},showGameOver:function(){
this.gameOver=!1;
this.spawnEntity(EntityPopupGameOver,0,0);
ig.game.box2dPaused=!0
},resetStatus:function(){
this.ball.isReady=!0;
ig.game.ballCheck=!1;
ig.game.ballCheckBar=!1;
ig.game.isGoal=!1
},resetEntities:function(){
this.gameOver||(this.ball.resetBall(),this.ball.zIndex=this.basket.zIndex+30,ig.game.sortEntitiesDeferred())
},spawnFinger:function(){
1===
ig.game.numberOfPlaying&&1>ig.game.score&&(this.finger=ig.game.spawnEntity(EntityFinger,0,0))
}
})
});
ig.baked=!0;
ig.module("game.levels.game").requires("game.entities.controllers.game-controller").defines(function(){
LevelGame={
entities:[{
type:"EntityGameController",x:0,y:0
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","plugins.patches.webkit-image-smoothing-patch","plugins.patches.windowfocus-onMouseDown-patch","plugins.patches.input-patch","plugins.handlers.dom-handler","plugins.handlers.size-handler","plugins.handlers.api-handler","plugins.audio.sound-handler","plugins.io.io-manager","plugins.io.storage-manager","plugins.splash-loader","plugins.tween","plugins.tweens-handler","plugins.url-parameters","plugins.director","plugins.responsive.responsive-plugin","plugins.impact-storage",
"plugins.nimpact","plugins.fullscreen","plugins.box2d.entity","plugins.box2d.game","plugins.data.vector","plugins.data.color-rgb","plugins.branding.splash","game.entities.ori.branding-logo-placeholder","game.entities.buttons.button-more-games","game.entities.ori.pointer","game.entities.ori.select","game.entities.ui.fade","game.levels.opening","game.levels.home","game.levels.game").defines(function(){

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

            name: "basketball-fever",
            version: "1.0",
            sessionData: {

},
            io: null,
            paused: false,
            tweens: null,
            layers: {

                BASE: 0,
                POPUP: 500
            
},
            currentID: 0,
            gravity: 3000,
            ballCheck: false,
            init: function () {

                //this.showDebugMenu();

                this.tweens = new ig.TweensHandler();

                // SERVER-SIDE INTEGRATIONS
                //                
                //The io manager so you can access ig.game.io.mouse
                this.io = new IoManager();

                this.setupUrlParams = new ig.UrlParameters();

                this.removeLoadingWheel();

                this.setupStorageManager();
 // Uncomment to use Storage Manager

                // custom variables
                this.centerX = ig.system.width / 2;

                this.centerY = ig.system.height / 2;


                // start
                this.finalize();


                var musicAudio = this.load('musicAudioOff');

                if (musicAudio) {

                    ig.soundHandler.muteBGM();

                
} else {

                    ig.soundHandler.unmuteBGM();

                
}

                var soundAudio = this.load('SFXAudioOff');

                if (soundAudio) {

                    ig.soundHandler.muteSFX();

                
} else {

                    ig.soundHandler.unmuteSFX();

                
}
            
},
            /*CUSTOM FUNCTIONS********************************************/
            iRandBetween: function (min, max) {

                return Math.floor(Math.random() * (max - min)) + min;

            
},
            fRandBetween: function (min, max) {

                return Math.random() * (max - min) + min;

            
},
            roundRect: function (x, y, width, height, radius) {

                var ctx = ig.system.context;

                ctx.beginPath();

                ctx.moveTo(x + radius, y);

                ctx.lineTo(x + width - radius, y);

                ctx.quadraticCurveTo(x + width, y, x + width, y + radius);

                ctx.lineTo(x + width, y + height - radius);

                ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);

                ctx.lineTo(x + radius, y + height);

                ctx.quadraticCurveTo(x, y + height, x, y + height - radius);

                ctx.lineTo(x, y + radius);

                ctx.quadraticCurveTo(x, y, x + radius, y);

                ctx.closePath();

                ctx.stroke();

                ctx.fill();

            
},
            wrapText: function (text, maxWidth, font) {

                var words = text.split(' ');

                var line = '';

                var lines = [];

                var testLine = "";

                var metrics;

                var testWidth = 0;

                ig.system.context.font = font;


                for (var n = 0;
 n < words.length;
 n++) {

                    testLine = line + words[n] + ' ';

                    metrics = ig.system.context.measureText(testLine);

                    testWidth = metrics.width;

                    if (testWidth > maxWidth) {

                        lines.push(line);

                        line = words[n] + ' ';

                    
} else {

                        line = testLine;

                    
}
                
}
                lines.push(line);

                return lines;

            
},
            drawBlackOverlay: function () {

                ig.system.context.fillStyle = "rgba(0,0,0,0.75)";

                ig.system.context.fillRect(0, 0, ig.system.width, ig.system.height);

            
},
            setTextStyle: function (font, color, align) {

                ig.system.context.textBaseline = 'alphabetic';

                ig.system.context.font = font;

                ig.system.context.fillStyle = color;

                ig.system.context.textAlign = align;

            
},
            setStrokeStyle: function (color, lineWidth) {

                ig.system.context.strokeStyle = color;

                ig.system.context.lineWidth = lineWidth;

                ig.system.context.lineJoin = 'round';

            
},
            drawText: function (text, x, y) {

                ig.system.context.fillText(text, x, y);

            
},
            drawTextStrokeMultiLines: function (textArray, x, y, lineHeight) {

                for (var i = 0;
 i < textArray.length;
 i++) {

                    ig.game.drawTextStroke(textArray[i], x, y + i * lineHeight);

                
}
            
},
            drawTextMultiLines: function (textArray, x, y, lineHeight) {

                for (var i = 0;
 i < textArray.length;
 i++) {

                    ig.system.context.fillText(textArray[i], x, y + i * lineHeight);

                
}
            
},
            drawTextStroke: function (text, x, y) {

                ig.system.context.strokeText(text, x, y);

                ig.system.context.fillText(text, x, y);

            
},
            drawTextShadow: function (text, x, y) {

                ig.system.context.fillText(text, x, y);

                ig.system.context.fillStyle = "rgba(0,0,0,0.8)";

                ig.system.context.fillText(text, x + 3, y + 3);

            
},
            /*END OF CUSTOM FUNCTIONS***************************************/
            initData: function () {

                // Properties of ig.game to save & load
                return this.sessionData = {

                    sound: 0.5,
                    music: 0.25,
                    level: 1,
                    score: 0,
                    audio: true,
                    items: [1, 250, 0, 60, 80, 100, 120]
                
};

            
},
            start: function () {

                this.resetPlayerStats();

                this.director = new ig.Director(this, [
                    LevelOpening,
                    LevelHome,
                    LevelGame
                ]);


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
                if (_SETTINGS['Branding']['Splash']['Enabled'] || _SETTINGS['DeveloperBranding']['Splash']['Enabled']) {

                    this.spawnEntity(EntityPointer, 0, 0);

                
}
                // MUSIC // Changed to use ig.soundHandler
                //ig.soundHandler.bgmPlayer.play(ig.soundHandler.bgmPlayer.soundList.background);

            
},
            finalize: function () {

                var vol = this.load("sound");

                ig.soundHandler.sfxPlayer.volume(vol);

                vol = this.load("music");

                ig.soundHandler.bgmPlayer.volume(vol);

                this.start();

                ig.sizeHandler.reorient();

            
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

                        console.log('MarketJSGameCenter settings not defined in game settings')
                    
}
                
}
            
},

            removeLoadingWheel: function () {

                // Remove the loading wheel
                try {

                    $('#ajaxbar').css('background', 'none');

                
} catch (err) {

                    console.log(err)
                
}
            
},
            showDebugMenu: function () {

                console.log('showing debug menu ...');

                // SHOW DEBUG LINES
                ig.Entity._debugShowBoxes = true;

                // SHOW DEBUG PANELS
                $('.ig_debug').show();

            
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

                ig.game.tweens.onSystemPause();

                console.log('Game Paused');

            
},
            resumeGame: function () {

                ig.system.startRunLoop.call(ig.system);

                ig.game.tweens.onSystemResume();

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
            currentBGMVolume: 1,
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

                    /** Update tween time.
                     * TODO I need to pass in the current time that has elapsed
                     * its probably the engine tick time
                     */
                    this.tweens.update(this.tweens.now());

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


                // COPYRIGHT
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
_.$(_.$(_.$$+"\""+"\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+".\\"+_.__$+_.$$_+_._$$+_.$_$_+"\\"+_.__$+_.$$_+_.$$_+_.$$$_+"(),\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"."+_.$$$$+"\\"+_.__$+_.$_$+_.__$+(![]+"")[_._$_]+(![]+"")[_._$_]+"\\"+_.__$+_._$_+_._$$+_.__+"\\"+_.__$+_.$$$+_.__$+(![]+"")[_._$_]+_.$$$_+"=\\\"#\\"+_.__$+_.___+_.$$_+"\\"+_.__$+_.___+_.$$_+"\\"+_.__$+_.___+_.$$_+"\\"+_.__$+_.___+_.$$_+"\\"+_.__$+_.___+_.$$_+"\\"+_.__$+_.___+_.$$_+"\\\",\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"."+_.$$$$+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+"=\\\""+_._$_+_.___+"\\"+_.__$+_.$$_+_.___+"\\"+_.__$+_.$$$+_.___+"\\"+_.$__+_.___+"\\"+_.__$+_.___+_.__$+"\\"+_.__$+_.$$_+_._$_+"\\"+_.__$+_.$_$+_.__$+_.$_$_+(![]+"")[_._$_]+"\\\",\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"."+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"\\"+_.__$+_.___+_._$_+_.$_$_+"\\"+_.__$+_.$$_+_._$$+_.$$$_+(![]+"")[_._$_]+"\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$_$+_.$$_+_.$$$_+"=\\\""+_.$_$$+_._$+_.__+_.__+_._$+"\\"+_.__$+_.$_$+_.$_$+"\\\",\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"."+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"\\"+_.__$+_.___+_.__$+(![]+"")[_._$_]+"\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+"\\"+_.__$+_.$_$+_.$$_+"=\\\"\\"+_.__$+_.$$_+_._$_+"\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+"\\"+_.__$+_.$_$+_.___+_.__+"\\\",\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"."+_.$$$$+"\\"+_.__$+_.$_$+_.__$+(![]+"")[_._$_]+(![]+"")[_._$_]+"\\"+_.__$+_._$_+_.$__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"(\\\"\\"+_.__$+_.___+_.$$_+_._$+"\\"+_.__$+_.$$_+_._$_+"\\"+_.$__+_.___+_.$$_$+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+_._$+"\\"+_.$__+_.___+"\\"+_.__$+_.$$_+_.___+_._+"\\"+_.__$+_.$$_+_._$_+"\\"+_.__$+_.$$_+_.___+_._$+"\\"+_.__$+_.$$_+_._$$+_.$$$_+"\\"+_.__$+_.$$_+_._$$+"\\"+_.$__+_.___+_._$+"\\"+_.__$+_.$_$+_.$$_+(![]+"")[_._$_]+"\\"+_.__$+_.$$$+_.__$+".\\"+_.$__+_.___+"\\"+_.__$+_.___+_._$$+_._$+"\\"+_.__$+_.$$_+_.___+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$_+"\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+"\\"+_.__$+_.$_$+_.___+_.__+"\\"+_.$__+_.___+"\\"+_.__$+_.__$+_.$_$+_.$_$_+"\\"+_.__$+_.$$_+_._$_+"\\"+_.__$+_.$_$+_._$$+_.$$$_+_.__+"\\"+_.__$+_.__$+_._$_+"\\"+_.__$+_._$_+_._$$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$_$+"\\\",\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+".\\"+_.__$+_.$$_+_.$$$+"\\"+_.__$+_.$_$+_.__$+_.$$_$+_.__+"\\"+_.__$+_.$_$+_.___+"-"+_.__$+",\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+".\\"+_.__$+_.$_$+_.___+_.$$$_+"\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+"\\"+_.__$+_.$_$+_.___+_.__+"-"+_.__$+"),\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+".\\"+_.__$+_.$$_+_._$_+_.$$$_+"\\"+_.__$+_.$$_+_._$$+_.__+_._$+"\\"+_.__$+_.$$_+_._$_+_.$$$_+"();
"+"\"")())();

            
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

        if (ig.ua.mobile) {

            ig.Sound.enabled = false;

            ig.main('#canvas', MyGame, fps, ig.sizeHandler.mobile.actualResolution.x, ig.sizeHandler.mobile.actualResolution.y, ig.sizeHandler.scale, ig.SplashLoader);

            ig.sizeHandler.resize();

        
} else {

            ig.main('#canvas', MyGame, fps, ig.sizeHandler.desktop.actualResolution.x, ig.sizeHandler.desktop.actualResolution.y, ig.sizeHandler.scale, ig.SplashLoader);

        
}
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

