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
SelectPlayer:"Select Player",Win:"You win!",Lose:"You lose!",Score:"Score",HighScore:"High Score",
Time:"Time",Settings:"SETTINGS",GameOver:"GAME OVER!",Paused:"PAUSED",Start:"START",tutorial:"Tap to kick the ball upwards.\nAvoid the floor."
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
return p.isFunction(c)?p.grep(b,function(b,ga){
return!!c.call(b,ga,b)!==d
}):c.nodeType?p.grep(b,function(b){
return b===c!==d
}):"string"!=typeof c?p.grep(b,function(b){
return-1<Ia.call(c,b)!==d
}):Gc.test(c)?p.filter(c,b,d):(c=p.filter(c,b),p.grep(b,function(b){
return-1<Ia.call(c,b)!==d&&1===b.nodeType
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

}function r(b,c,d,e){
var f;
try{
b&&p.isFunction(f=b.promise)?f.call(b).done(c).fail(d):b&&p.isFunction(f=b.then)?f.call(b,c,d):c.apply(void 0,[b].slice(e))
}catch(j){
d.apply(void 0,[j])
}
}function s(){
X.removeEventListener("DOMContentLoaded",s);
b.removeEventListener("load",s);
p.ready()
}function z(){
this.expando=p.expando+z.uid++
}function B(b,c,d){
var e;
if(void 0===d&&1===b.nodeType)if(e="data-"+c.replace(Hc,"-$&").toLowerCase(),d=b.getAttribute(e),"string"==typeof d){
try{
d="true"===
d||"false"!==d&&("null"===d?null:d===+d+""?+d:Ic.test(d)?JSON.parse(d):d)
}catch(f){

}ma.set(b,c,d)
}else d=void 0;
return d
}function A(b,c,d,e){
var f,j=1,n=20,y=e?function(){
return e.cur()
}:function(){
return p.css(b,c,"")
},g=y(),q=d&&d[3]||(p.cssNumber[c]?"":"px"),u=(p.cssNumber[c]||"px"!==q&&+g)&&mb.exec(p.css(b,c));
if(u&&u[3]!==q){
q=q||u[3];
d=d||[];
u=+g||1;
do j=j||".5",u/=j,p.style(b,c,u+q);
while(j!==(j=y()/g)&&1!==j&&--n)
}return d&&(u=+u||+g||0,f=d[1]?u+(d[1]+1)*d[2]:+d[2],e&&(e.unit=q,e.start=u,
e.end=f)),f
}function G(b,c){
for(var d,e,f=[],j=0,n=b.length;
j<n;
j++)if(e=b[j],e.style)if(d=e.style.display,c){
if("none"===d&&(f[j]=T.get(e,"display")||null,f[j]||(e.style.display="")),""===e.style.display&&Ab(e)){
d=f;
var y=j,g,q=void 0;
g=e.ownerDocument;
var u=e.nodeName;
g=(e=Yb[u])?e:(q=g.body.appendChild(g.createElement(u)),e=p.css(q,"display"),q.parentNode.removeChild(q),"none"===e&&(e="block"),Yb[u]=e,e);
d[y]=g
}
}else"none"!==d&&(f[j]="none",T.set(e,"display",d));
for(j=0;
j<n;
j++)null!=f[j]&&(b[j].style.display=
f[j]);
return b
}function D(b,c){
var d;
return d="undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName(c||"*"):"undefined"!=typeof b.querySelectorAll?b.querySelectorAll(c||"*"):[],void 0===c||c&&f(b,c)?p.merge([b],d):d
}function x(b,c){
for(var d=0,e=b.length;
d<e;
d++)T.set(b[d],"globalEval",!c||T.get(c[d],"globalEval"))
}function I(b,c,d,e,f){
for(var j,n,y,g,q=c.createDocumentFragment(),u=[],l=0,r=b.length;
l<r;
l++)if(j=b[l],j||0===j)if("object"===p.type(j))p.merge(u,j.nodeType?[j]:j);
else if(Jc.test(j)){
n=
n||q.appendChild(c.createElement("div"));
y=(Zb.exec(j)||["",""])[1].toLowerCase();
y=qa[y]||qa._default;
n.innerHTML=y[1]+p.htmlPrefilter(j)+y[2];
for(y=y[0];
y--;
)n=n.lastChild;
p.merge(u,n.childNodes);
n=q.firstChild;
n.textContent=""
}else u.push(c.createTextNode(j));
q.textContent="";
for(l=0;
j=u[l++];
)if(e&&-1<p.inArray(j,e))f&&f.push(j);
else if(g=p.contains(j.ownerDocument,j),n=D(q.appendChild(j),"script"),g&&x(n),d)for(y=0;
j=n[y++];
)$b.test(j.type||"")&&d.push(j);
return q
}function E(){
return!0
}function J(){
return!1
}
function M(){
try{
return X.activeElement
}catch(b){

}
}function R(b,c,d,e,f,j){
var n,y;
if("object"==typeof c){
"string"!=typeof d&&(e=e||d,d=void 0);
for(y in c)R(b,y,d,e,c[y],j);
return b
}if(null==e&&null==f?(f=d,e=d=void 0):null==f&&("string"==typeof d?(f=e,e=void 0):(f=e,e=d,d=void 0)),!1===f)f=J;
else if(!f)return b;
return 1===j&&(n=f,f=function(b){
return p().off(b),n.apply(this,arguments)
},f.guid=n.guid||(n.guid=p.guid++)),b.each(function(){
p.event.add(this,c,f,e,d)
})
}function C(b,c){
return f(b,"table")&&
f(11!==c.nodeType?c:c.firstChild,"tr")?p(">tbody",b)[0]||b:b
}function ba(b){
return b.type=(null!==b.getAttribute("type"))+"/"+b.type,b
}function O(b){
var c=Kc.exec(b.type);
return c?b.type=c[1]:b.removeAttribute("type"),b
}function Q(b,c){
var d,e,f,j,n,y;
if(1===c.nodeType){
if(T.hasData(b)&&(d=T.access(b),e=T.set(c,d),y=d.events))for(f in delete e.handle,e.events={

},y){
d=0;
for(e=y[f].length;
d<e;
d++)p.event.add(c,f,y[f][d])
}ma.hasData(b)&&(j=ma.access(b),n=p.extend({

},j),ma.set(c,n))
}
}function Z(b,c,e,
f){
c=ab.apply([],c);
var j,n,y,g,q=0,u=b.length,l=u-1,r=c[0],K=p.isFunction(r);
if(K||1<u&&"string"==typeof r&&!ca.checkClone&&Lc.test(r))return b.each(function(d){
var j=b.eq(d);
K&&(c[0]=r.call(this,d,j.html()));
Z(j,c,e,f)
});
if(u&&(j=I(c,b[0].ownerDocument,!1,b,f),n=j.firstChild,1===j.childNodes.length&&(j=n),n||f)){
n=p.map(D(j,"script"),ba);
for(y=n.length;
q<u;
q++)g=j,q!==l&&(g=p.clone(g,!0,!0),y&&p.merge(n,D(g,"script"))),e.call(b[q],g,q);
if(y){
j=n[n.length-1].ownerDocument;
p.map(n,O);
for(q=0;
q<y;
q++)g=
n[q],$b.test(g.type||"")&&!T.access(g,"globalEval")&&p.contains(j,g)&&(g.src?p._evalUrl&&p._evalUrl(g.src):d(g.textContent.replace(Nc,""),j))
}
}return b
}function U(b,c,d){
for(var e=c?p.filter(c,b):b,f=0;
null!=(c=e[f]);
f++)d||1!==c.nodeType||p.cleanData(D(c)),c.parentNode&&(d&&p.contains(c.ownerDocument,c)&&x(D(c,"script")),c.parentNode.removeChild(c));
return b
}function u(b,c,d){
var e,f,j,n,y=b.style;
return d=d||Bb(b),d&&(n=d.getPropertyValue(c)||d[c],""!==n||p.contains(b.ownerDocument,b)||(n=p.style(b,
c)),!ca.pixelMarginRight()&&Qb.test(n)&&ac.test(c)&&(e=y.width,f=y.minWidth,j=y.maxWidth,y.minWidth=y.maxWidth=y.width=n,n=d.width,y.width=e,y.minWidth=f,y.maxWidth=j)),void 0!==n?n+"":n
}function t(b,c){
return{
get:function(){
return b()?void delete this.get:(this.get=c).apply(this,arguments)
}
}
}function H(b){
var c=p.cssProps[b];
if(!c){
var c=p.cssProps,d;
a:if(d=b,!(d in bc)){
for(var e=d[0].toUpperCase()+d.slice(1),f=cc.length;
f--;
)if(d=cc[f]+e,d in bc)break a;
d=void 0
}c=c[b]=d||b
}return c
}function F(b,
c,d){
return(b=mb.exec(c))?Math.max(0,b[2]-(d||0))+(b[3]||"px"):c
}function P(b,c,d,e,f){
var j=0;
for(c=d===(e?"border":"content")?4:"width"===c?1:0;
4>c;
c+=2)"margin"===d&&(j+=p.css(b,d+Sa[c],!0,f)),e?("content"===d&&(j-=p.css(b,"padding"+Sa[c],!0,f)),"margin"!==d&&(j-=p.css(b,"border"+Sa[c]+"Width",!0,f))):(j+=p.css(b,"padding"+Sa[c],!0,f),"padding"!==d&&(j+=p.css(b,"border"+Sa[c]+"Width",!0,f)));
return j
}function S(b,c,d){
var e,f=Bb(b),j=u(b,c,f),n="border-box"===p.css(b,"boxSizing",!1,f);
return Qb.test(j)?
j:(e=n&&(ca.boxSizingReliable()||j===b.style[c]),"auto"===j&&(j=b["offset"+c[0].toUpperCase()+c.slice(1)]),j=parseFloat(j)||0,j+P(b,c,d||(n?"border":"content"),e,f)+"px")
}function N(b,c,d,e,f){
return new N.prototype.init(b,c,d,e,f)
}function n(){
Cb&&(!1===X.hidden&&b.requestAnimationFrame?b.requestAnimationFrame(n):b.setTimeout(n,p.fx.interval),p.fx.tick())
}function q(){
return b.setTimeout(function(){
bb=void 0
}),bb=p.now()
}function L(b,c){
var d,e=0,f={
height:b
};
for(c=c?1:0;
4>e;
e+=2-c)d=Sa[e],f["margin"+
d]=f["padding"+d]=b;
return c&&(f.opacity=f.width=b),f
}function y(b,c,d){
for(var e,f=(K.tweeners[c]||[]).concat(K.tweeners["*"]),j=0,n=f.length;
j<n;
j++)if(e=f[j].call(d,c,b))return e
}function K(b,c,d){
var e,f,j=0,n=K.prefilters.length,g=p.Deferred().always(function(){
delete u.elem
}),u=function(){
if(f)return!1;
for(var c=bb||q(),c=Math.max(0,l.startTime+l.duration-c),d=1-(c/l.duration||0),e=0,j=l.tweens.length;
e<j;
e++)l.tweens[e].run(d);
return g.notifyWith(b,[l,d,c]),1>d&&j?c:(j||g.notifyWith(b,[l,1,
0]),g.resolveWith(b,[l]),!1)
},l=g.promise({
elem:b,props:p.extend({

},c),opts:p.extend(!0,{
specialEasing:{

},easing:p.easing._default
},d),originalProperties:c,originalOptions:d,startTime:bb||q(),duration:d.duration,tweens:[],createTween:function(c,d){
var e=p.Tween(b,l.opts,c,d,l.opts.specialEasing[c]||l.opts.easing);
return l.tweens.push(e),e
},stop:function(c){
var d=0,e=c?l.tweens.length:0;
if(f)return this;
for(f=!0;
d<e;
d++)l.tweens[d].run(1);
return c?(g.notifyWith(b,[l,1,0]),g.resolveWith(b,[l,c])):g.rejectWith(b,
[l,c]),this
}
});
c=l.props;
d=l.opts.specialEasing;
var r,s,t,F;
for(e in c)if(r=p.camelCase(e),s=d[r],t=c[e],Array.isArray(t)&&(s=t[1],t=c[e]=t[0]),e!==r&&(c[r]=t,delete c[e]),F=p.cssHooks[r],F&&"expand"in F)for(e in t=F.expand(t),delete c[r],t)e in c||(c[e]=t[e],d[e]=s);
else d[r]=s;
for(;
j<n;
j++)if(e=K.prefilters[j].call(l,b,c,l.opts))return p.isFunction(e.stop)&&(p._queueHooks(l.elem,l.opts.queue).stop=p.proxy(e.stop,e)),e;
return p.map(c,y,l),p.isFunction(l.opts.start)&&l.opts.start.call(b,l),l.progress(l.opts.progress).done(l.opts.done,
l.opts.complete).fail(l.opts.fail).always(l.opts.always),p.fx.timer(p.extend(u,{
elem:b,anim:l,queue:l.opts.queue
})),l
}function oa(b){
return(b.match(ra)||[]).join(" ")
}function da(b){
return b.getAttribute&&b.getAttribute("class")||""
}function va(b,c,d,e){
var f;
if(Array.isArray(c))p.each(c,function(c,f){
d||Oc.test(b)?e(b,f):va(b+"["+("object"==typeof f&&null!=f?c:"")+"]",f,d,e)
});
else if(d||"object"!==p.type(c))e(b,c);
else for(f in c)va(b+"["+f+"]",c[f],d,e)
}function ka(b){
return function(c,d){
"string"!=
typeof c&&(d=c,c="*");
var e,f=0,j=c.toLowerCase().match(ra)||[];
if(p.isFunction(d))for(;
e=j[f++];
)"+"===e[0]?(e=e.slice(1)||"*",(b[e]=b[e]||[]).unshift(d)):(b[e]=b[e]||[]).push(d)
}
}function Ja(b,c,d,e){
function f(y){
var g;
return j[y]=!0,p.each(b[y]||[],function(b,ga){
var y=ga(c,d,e);
return"string"!=typeof y||n||j[y]?n?!(g=y):void 0:(c.dataTypes.unshift(y),f(y),!1)
}),g
}var j={

},n=b===Rb;
return f(c.dataTypes[0])||!j["*"]&&f("*")
}function na(b,c){
var d,e,f=p.ajaxSettings.flatOptions||{

};
for(d in c)void 0!==
c[d]&&((f[d]?b:e||(e={

}))[d]=c[d]);
return e&&p.extend(!0,b,e),b
}var Aa=[],X=b.document,Db=Object.getPrototypeOf,wa=Aa.slice,ab=Aa.concat,cb=Aa.push,Ia=Aa.indexOf,Ka={

},db=Ka.toString,La=Ka.hasOwnProperty,nb=La.toString,ob=nb.call(Object),ca={

},p=function(b,c){
return new p.fn.init(b,c)
},pb=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Eb=/^-ms-/,Fb=/-([a-z])/g,qb=function(b,c){
return c.toUpperCase()
};
p.fn=p.prototype={
jquery:"3.2.1",constructor:p,length:0,toArray:function(){
return wa.call(this)
},get:function(b){
return null==
b?wa.call(this):0>b?this[b+this.length]:this[b]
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
b=+b+(0>b?c:0);
return this.pushStack(0<=b&&b<c?[this[b]]:[])
},end:function(){
return this.prevObject||
this.constructor()
},push:cb,sort:Aa.sort,splice:Aa.splice
};
p.extend=p.fn.extend=function(){
var b,c,d,e,f,j,n=arguments[0]||{

},y=1,g=arguments.length,l=!1;
"boolean"==typeof n&&(l=n,n=arguments[y]||{

},y++);
"object"==typeof n||p.isFunction(n)||(n={

});
for(y===g&&(n=this,y--);
y<g;
y++)if(null!=(b=arguments[y]))for(c in b)d=n[c],e=b[c],n!==e&&(l&&e&&(p.isPlainObject(e)||(f=Array.isArray(e)))?(f?(f=!1,j=d&&Array.isArray(d)?d:[]):j=d&&p.isPlainObject(d)?d:{

},n[c]=p.extend(l,j,e)):void 0!==e&&(n[c]=e));
return n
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
var d,f=0;
if(e(b))for(d=b.length;
f<d&&!1!==c.call(b[f],f,b[f]);
f++);
else for(f in b)if(!1===c.call(b[f],f,b[f]))break;
return b
},trim:function(b){
return null==b?"":(b+"").replace(pb,"")
},makeArray:function(b,c){
var d=
c||[];
return null!=b&&(e(Object(b))?p.merge(d,"string"==typeof b?[b]:b):cb.call(d,b)),d
},inArray:function(b,c,d){
return null==c?-1:Ia.call(c,b,d)
},merge:function(b,c){
for(var d=+c.length,e=0,f=b.length;
e<d;
e++)b[f++]=c[e];
return b.length=f,b
},grep:function(b,c,d){
for(var e=[],f=0,j=b.length,n=!d;
f<j;
f++)d=!c(b[f],f),d!==n&&e.push(b[f]);
return e
},map:function(b,c,d){
var f,j,n=0,y=[];
if(e(b))for(f=b.length;
n<f;
n++)j=c(b[n],n,d),null!=j&&y.push(j);
else for(n in b)j=c(b[n],n,d),null!=j&&y.push(j);
return ab.apply([],
y)
},guid:1,proxy:function(b,c){
var d,e,f;
if("string"==typeof c&&(d=b[c],c=b,b=d),p.isFunction(b))return e=wa.call(arguments,2),f=function(){
return b.apply(c||this,e.concat(wa.call(arguments)))
},f.guid=b.guid=b.guid||p.guid++,f
},now:Date.now,support:ca
});
"function"==typeof Symbol&&(p.fn[Symbol.iterator]=Aa[Symbol.iterator]);
p.each("Boolean Number String Function Array Date RegExp Object Error Symbol".split(" "),function(b,c){
Ka["[object "+c+"]"]=c.toLowerCase()
});
var xa,eb=b,aa=function(b,c,d,e){
var f,
j,n,y,g,l=c&&c.ownerDocument,q=c?c.nodeType:9;
if(d=d||[],"string"!=typeof b||!b||1!==q&&9!==q&&11!==q)return d;
if(!e&&((c?c.ownerDocument||c:sa)!==Y&&ta(c),c=c||Y,ia)){
if(11!==q&&(y=Pc.exec(b)))if(f=y[1])if(9===q){
if(!(j=c.getElementById(f)))return d;
if(j.id===f)return d.push(j),d
}else{
if(l&&(j=l.getElementById(f))&&rb(c,j)&&j.id===f)return d.push(j),d
}else{
if(y[2])return Ma.apply(d,c.getElementsByTagName(b)),d;
if((f=y[3])&&ea.getElementsByClassName&&c.getElementsByClassName)return Ma.apply(d,c.getElementsByClassName(f)),
d
}if(ea.qsa&&!Gb[b+" "]&&(!ha||!ha.test(b))){
if(1!==q)l=c,g=b;
else if("object"!==c.nodeName.toLowerCase()){
(n=c.getAttribute("id"))?n=n.replace(dc,ec):c.setAttribute("id",n=fa);
j=Na(b);
for(f=j.length;
f--;
)j[f]="#"+n+" "+Ta(j[f]);
g=j.join(",");
l=Sb.test(b)&&fb(c.parentNode)||c
}if(g)try{
return Ma.apply(d,l.querySelectorAll(g)),d
}catch(u){

}finally{
n===fa&&c.removeAttribute("id")
}
}
}return gb(b.replace(Hb,"$1"),c,d,e)
},hb=function(){
function b(d,e){
return c.push(d+" ")>W.cacheLength&&delete b[c.shift()],
b[d+" "]=e
}var c=[];
return b
},la=function(b){
return b[fa]=!0,b
},pa=function(b){
var c=Y.createElement("fieldset");
try{
return!!b(c)
}catch(d){
return!1
}finally{
c.parentNode&&c.parentNode.removeChild(c)
}
},ib=function(b,c){
for(var d=b.split("|"),e=d.length;
e--;
)W.attrHandle[d[e]]=c
},sb=function(b,c){
var d=c&&b,e=d&&1===b.nodeType&&1===c.nodeType&&b.sourceIndex-c.sourceIndex;
if(e)return e;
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
},Ba=function(b){
return la(function(c){
return c=+c,la(function(d,e){
for(var f,j=b([],d.length,c),n=j.length;
n--;
)d[f=j[n]]&&(d[f]=
!(e[f]=d[f]))
})
})
},fb=function(b){
return b&&"undefined"!=typeof b.getElementsByTagName&&b
},vb=function(){

},Ta=function(b){
for(var c=0,d=b.length,e="";
c<d;
c++)e+=b[c].value;
return e
},Ua=function(b,c,d){
var e=c.dir,f=c.next,j=f||e,n=d&&"parentNode"===j,y=Rc++;
return c.first?function(c,d,f){
for(;
c=c[e];
)if(1===c.nodeType||n)return b(c,d,f);
return!1
}:function(c,d,g){
var l,q,u,V=[Ca,y];
if(g)for(;
c=c[e];
){
if((1===c.nodeType||n)&&b(c,d,g))return!0
}else for(;
c=c[e];
)if(1===c.nodeType||n)if(u=c[fa]||(c[fa]=
{

}),q=u[c.uniqueID]||(u[c.uniqueID]={

}),f&&f===c.nodeName.toLowerCase())c=c[e]||c;
else{
if((l=q[j])&&l[0]===Ca&&l[1]===y)return V[2]=l[2];
if(q[j]=V,V[2]=b(c,d,g))return!0
}return!1
}
},Va=function(b){
return 1<b.length?function(c,d,e){
for(var f=b.length;
f--;
)if(!b[f](c,d,e))return!1;
return!0
}:b[0]
},Oa=function(b,c,d,e,f){
for(var j,n=[],y=0,g=b.length,l=null!=c;
y<g;
y++)(j=b[y])&&(d&&!d(j,e,f)||(n.push(j),l&&c.push(y)));
return n
},Wa=function(b,c,d,e,f,j){
return e&&!e[fa]&&(e=Wa(e)),f&&!f[fa]&&(f=Wa(f,j)),
la(function(j,n,y,g){
var l,q,u=[],r=[],K=n.length,s;
if(!(s=j)){
s=c||"*";
for(var t=y.nodeType?[y]:y,p=[],F=0,L=t.length;
F<L;
F++)aa(s,t[F],p);
s=p
}s=!b||!j&&c?s:Oa(s,u,b,y,g);
t=d?f||(j?b:K||e)?[]:n:s;
if(d&&d(s,t,y,g),e){
l=Oa(t,r);
e(l,[],y,g);
for(y=l.length;
y--;
)(q=l[y])&&(t[r[y]]=!(s[r[y]]=q))
}if(j){
if(f||b){
if(f){
l=[];
for(y=t.length;
y--;
)(q=t[y])&&l.push(s[y]=q);
f(null,t=[],l,g)
}for(y=t.length;
y--;
)(q=t[y])&&-1<(l=f?Xa(j,q):u[y])&&(j[l]=!(n[l]=q))
}
}else t=Oa(t===n?t.splice(K,t.length):t),f?f(null,n,
t,g):Ma.apply(n,t)
})
},Ya=function(b){
var c,d,e,f=b.length,j=W.relative[b[0].type];
d=j||W.relative[" "];
for(var n=j?1:0,y=Ua(function(b){
return b===c
},d,!0),g=Ua(function(b){
return-1<Xa(c,b)
},d,!0),l=[function(b,d,e){
b=!j&&(e||d!==Pa)||((c=d).nodeType?y(b,d,e):g(b,d,e));
return c=null,b
}];
n<f;
n++)if(d=W.relative[b[n].type])l=[Ua(Va(l),d)];
else{
if(d=W.filter[b[n].type].apply(null,b[n].matches),d[fa]){
for(e=++n;
e<f&&!W.relative[b[e].type];
e++);
return Wa(1<n&&Va(l),1<n&&Ta(b.slice(0,n-1).concat({
value:" "===
b[n-2].type?"*":""
})).replace(Hb,"$1"),d,n<e&&Ya(b.slice(n,e)),e<f&&Ya(b=b.slice(e)),e<f&&Ta(b))
}l.push(d)
}return Va(l)
},Da,ea,W,Qa,jb,Na,Za,gb,Pa,ua,Ea,ta,Y,ja,ia,ha,ya,Ra,rb,fa="sizzle"+1*new Date,sa=eb.document,Ca=0,Rc=0,fc=hb(),gc=hb(),Gb=hb(),Tb=function(b,c){
return b===c&&(Ea=!0),0
},Sc={

}.hasOwnProperty,$a=[],Tc=$a.pop,Uc=$a.push,Ma=$a.push,hc=$a.slice,Xa=function(b,c){
for(var d=0,e=b.length;
d<e;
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
for(var d=b.length,e=0;
b[d++]=c[e++];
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
ta=aa.setDocument=function(b){
var c,d;
b=b?b.ownerDocument||b:
sa;
return b!==Y&&9===b.nodeType&&b.documentElement?(Y=b,ja=Y.documentElement,ia=!jb(Y),sa!==Y&&(d=Y.defaultView)&&d.top!==d&&(d.addEventListener?d.addEventListener("unload",ic,!1):d.attachEvent&&d.attachEvent("onunload",ic)),ea.attributes=pa(function(b){
return b.className="i",!b.getAttribute("className")
}),ea.getElementsByTagName=pa(function(b){
return b.appendChild(Y.createComment("")),!b.getElementsByTagName("*").length
}),ea.getElementsByClassName=wb.test(Y.getElementsByClassName),ea.getById=pa(function(b){
return ja.appendChild(b).id=
fa,!Y.getElementsByName||!Y.getElementsByName(fa).length
}),ea.getById?(W.filter.ID=function(b){
var c=b.replace(Fa,Ga);
return function(b){
return b.getAttribute("id")===c
}
},W.find.ID=function(b,c){
if("undefined"!=typeof c.getElementById&&ia){
var d=c.getElementById(b);
return d?[d]:[]
}
}):(W.filter.ID=function(b){
var c=b.replace(Fa,Ga);
return function(b){
return(b="undefined"!=typeof b.getAttributeNode&&b.getAttributeNode("id"))&&b.value===c
}
},W.find.ID=function(b,c){
if("undefined"!=typeof c.getElementById&&
ia){
var d,e,f,j=c.getElementById(b);
if(j){
if(d=j.getAttributeNode("id"),d&&d.value===b)return[j];
f=c.getElementsByName(b);
for(e=0;
j=f[e++];
)if(d=j.getAttributeNode("id"),d&&d.value===b)return[j]
}return[]
}
}),W.find.TAG=ea.getElementsByTagName?function(b,c){
return"undefined"!=typeof c.getElementsByTagName?c.getElementsByTagName(b):ea.qsa?c.querySelectorAll(b):void 0
}:function(b,c){
var d,e=[],f=0,j=c.getElementsByTagName(b);
if("*"===b){
for(;
d=j[f++];
)1===d.nodeType&&e.push(d);
return e
}return j
},W.find.CLASS=
ea.getElementsByClassName&&function(b,c){
if("undefined"!=typeof c.getElementsByClassName&&ia)return c.getElementsByClassName(b)
},ya=[],ha=[],(ea.qsa=wb.test(Y.querySelectorAll))&&(pa(function(b){
ja.appendChild(b).innerHTML="<a id='"+fa+"'></a><select id='"+fa+"-\r\\' msallowcapture=''><option selected=''></option></select>";
b.querySelectorAll("[msallowcapture^='']").length&&ha.push("[*^$]=[\\x20\\t\\r\\n\\f]*(?:''|\"\")");
b.querySelectorAll("[selected]").length||ha.push("\\[[\\x20\\t\\r\\n\\f]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)");

b.querySelectorAll("[id~="+fa+"-]").length||ha.push("~=");
b.querySelectorAll(":checked").length||ha.push(":checked");
b.querySelectorAll("a#"+fa+"+*").length||ha.push(".#.+[+~]")
}),pa(function(b){
b.innerHTML="<a href='' disabled='disabled'></a><select disabled='disabled'><option/></select>";
var c=Y.createElement("input");
c.setAttribute("type","hidden");
b.appendChild(c).setAttribute("name","D");
b.querySelectorAll("[name=d]").length&&ha.push("name[\\x20\\t\\r\\n\\f]*[*^$|!~]?=");
2!==b.querySelectorAll(":enabled").length&&
ha.push(":enabled",":disabled");
ja.appendChild(b).disabled=!0;
2!==b.querySelectorAll(":disabled").length&&ha.push(":enabled",":disabled");
b.querySelectorAll("*,:x");
ha.push(",.*:")
})),(ea.matchesSelector=wb.test(Ra=ja.matches||ja.webkitMatchesSelector||ja.mozMatchesSelector||ja.oMatchesSelector||ja.msMatchesSelector))&&pa(function(b){
ea.disconnectedMatch=Ra.call(b,"*");
Ra.call(b,"[s!='']:x");
ya.push("!=",":((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:\\((('((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\")|((?:\\\\.|[^\\\\()[\\]]|\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:[\\x20\\t\\r\\n\\f]*([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|((?:\\\\.|[\\w-]|[^\x00-\\xa0])+))|)[\\x20\\t\\r\\n\\f]*\\])*)|.*)\\)|)")
}),
ha=ha.length&&RegExp(ha.join("|")),ya=ya.length&&RegExp(ya.join("|")),c=wb.test(ja.compareDocumentPosition),rb=c||wb.test(ja.contains)?function(b,c){
var d=9===b.nodeType?b.documentElement:b,e=c&&c.parentNode;
return b===e||!(!e||1!==e.nodeType||!(d.contains?d.contains(e):b.compareDocumentPosition&&16&b.compareDocumentPosition(e)))
}:function(b,c){
if(c)for(;
c=c.parentNode;
)if(c===b)return!0;
return!1
},Tb=c?function(b,c){
if(b===c)return Ea=!0,0;
var d=!b.compareDocumentPosition-!c.compareDocumentPosition;

return d?d:(d=(b.ownerDocument||b)===(c.ownerDocument||c)?b.compareDocumentPosition(c):1,1&d||!ea.sortDetached&&c.compareDocumentPosition(b)===d?b===Y||b.ownerDocument===sa&&rb(sa,b)?-1:c===Y||c.ownerDocument===sa&&rb(sa,c)?1:ua?Xa(ua,b)-Xa(ua,c):0:4&d?-1:1)
}:function(b,c){
if(b===c)return Ea=!0,0;
var d,e=0;
d=b.parentNode;
var f=c.parentNode,j=[b],ga=[c];
if(!d||!f)return b===Y?-1:c===Y?1:d?-1:f?1:ua?Xa(ua,b)-Xa(ua,c):0;
if(d===f)return sb(b,c);
for(d=b;
d=d.parentNode;
)j.unshift(d);
for(d=c;
d=d.parentNode;
)ga.unshift(d);

for(;
j[e]===ga[e];
)e++;
return e?sb(j[e],ga[e]):j[e]===sa?-1:ga[e]===sa?1:0
},Y):Y
};
aa.matches=function(b,c){
return aa(b,null,null,c)
};
aa.matchesSelector=function(b,c){
if((b.ownerDocument||b)!==Y&&ta(b),c=c.replace(Yc,"='$1']"),ea.matchesSelector&&ia&&!Gb[c+" "]&&(!ya||!ya.test(c))&&(!ha||!ha.test(c)))try{
var d=Ra.call(b,c);
if(d||ea.disconnectedMatch||b.document&&11!==b.document.nodeType)return d
}catch(e){

}return 0<aa(c,Y,null,[b]).length
};
aa.contains=function(b,c){
return(b.ownerDocument||b)!==Y&&ta(b),
rb(b,c)
};
aa.attr=function(b,c){
(b.ownerDocument||b)!==Y&&ta(b);
var d=W.attrHandle[c.toLowerCase()],d=d&&Sc.call(W.attrHandle,c.toLowerCase())?d(b,c,!ia):void 0;
return void 0!==d?d:ea.attributes||!ia?b.getAttribute(c):(d=b.getAttributeNode(c))&&d.specified?d.value:null
};
aa.escape=function(b){
return(b+"").replace(dc,ec)
};
aa.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
aa.uniqueSort=function(b){
var c,d=[],e=0,f=0;
if(Ea=!ea.detectDuplicates,ua=!ea.sortStable&&b.slice(0),
b.sort(Tb),Ea){
for(;
c=b[f++];
)c===b[f]&&(e=d.push(f));
for(;
e--;
)b.splice(d[e],1)
}return ua=null,b
};
Qa=aa.getText=function(b){
var c,d="",e=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=b.nextSibling)d+=Qa(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[e++];
)d+=Qa(c);
return d
};
W=aa.selectors={
cacheLength:50,createPseudo:la,match:Jb,attrHandle:{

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
return b[1]=b[1].toLowerCase(),"nth"===b[1].slice(0,3)?(b[3]||aa.error(b[0]),b[4]=+(b[4]?b[5]+(b[6]||1):2*("even"===b[3]||"odd"===b[3])),b[5]=+(b[7]+b[8]||"odd"===b[3])):b[3]&&aa.error(b[0]),b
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
return function(e){
e=aa.attr(e,b);
return null==e?"!="===c:!c||(e+="","="===c?e===d:"!="===c?e!==d:"^="===c?d&&0===e.indexOf(d):"*="===c?d&&-1<e.indexOf(d):"$="===c?d&&e.slice(-d.length)===d:"~="===c?-1<(" "+e.replace(Vc," ")+" ").indexOf(d):"|="===c&&(e===d||e.slice(0,d.length+1)===d+"-"))
}
},CHILD:function(b,c,d,e,f){
var j="nth"!==b.slice(0,3),n="last"!==b.slice(-4),y="of-type"===c;
return 1===e&&0===f?function(b){
return!!b.parentNode
}:
function(c,d,g){
var l,q,u,V,r,K;
d=j!==n?"nextSibling":"previousSibling";
var t=c.parentNode,s=y&&c.nodeName.toLowerCase();
g=!g&&!y;
var p=!1;
if(t){
if(j){
for(;
d;
){
for(V=c;
V=V[d];
)if(y?V.nodeName.toLowerCase()===s:1===V.nodeType)return!1;
K=d="only"===b&&!K&&"nextSibling"
}return!0
}if(K=[n?t.firstChild:t.lastChild],n&&g){
V=t;
u=V[fa]||(V[fa]={

});
q=u[V.uniqueID]||(u[V.uniqueID]={

});
l=q[b]||[];
p=(r=l[0]===Ca&&l[1])&&l[2];
for(V=r&&t.childNodes[r];
V=++r&&V&&V[d]||(p=r=0)||K.pop();
)if(1===V.nodeType&&++p&&V===
c){
q[b]=[Ca,r,p];
break
}
}else if(g&&(V=c,u=V[fa]||(V[fa]={

}),q=u[V.uniqueID]||(u[V.uniqueID]={

}),l=q[b]||[],r=l[0]===Ca&&l[1],p=r),!1===p)for(;
(V=++r&&V&&V[d]||(p=r=0)||K.pop())&&(!(y?V.nodeName.toLowerCase()===s:1===V.nodeType)||!++p||!(g&&(u=V[fa]||(V[fa]={

}),q=u[V.uniqueID]||(u[V.uniqueID]={

}),q[b]=[Ca,p]),V===c));
);
return p-=f,p===e||0===p%e&&0<=p/e
}
}
},PSEUDO:function(b,c){
var d,e=W.pseudos[b]||W.setFilters[b.toLowerCase()]||aa.error("unsupported pseudo: "+b);
return e[fa]?e(c):1<e.length?(d=[b,
b,"",c],W.setFilters.hasOwnProperty(b.toLowerCase())?la(function(b,d){
for(var f,j=e(b,c),n=j.length;
n--;
)f=Xa(b,j[n]),b[f]=!(d[f]=j[n])
}):function(b){
return e(b,0,d)
}):e
}
},pseudos:{
not:la(function(b){
var c=[],d=[],e=Za(b.replace(Hb,"$1"));
return e[fa]?la(function(b,c,d,f){
var j;
d=e(b,null,f,[]);
for(f=b.length;
f--;
)(j=d[f])&&(b[f]=!(c[f]=j))
}):function(b,f,j){
return c[0]=b,e(c,null,j,d),c[0]=null,!d.pop()
}
}),has:la(function(b){
return function(c){
return 0<aa(b,c).length
}
}),contains:la(function(b){
return b=
b.replace(Fa,Ga),function(c){
return-1<(c.textContent||c.innerText||Qa(c)).indexOf(b)
}
}),lang:la(function(b){
return $c.test(b||"")||aa.error("unsupported lang: "+b),b=b.replace(Fa,Ga).toLowerCase(),function(c){
var d;
do if(d=ia?c.lang:c.getAttribute("xml:lang")||c.getAttribute("lang"))return d=d.toLowerCase(),d===b||0===d.indexOf(b+"-");
while((c=c.parentNode)&&1===c.nodeType);
return!1
}
}),target:function(b){
var c=eb.location&&eb.location.hash;
return c&&c.slice(1)===b.id
},root:function(b){
return b===
ja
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
W.pseudos.nth=W.pseudos.eq;
for(Da in{
radio:!0,checkbox:!0,file:!0,password:!0,image:!0
})W.pseudos[Da]=tb(Da);
for(Da in{
submit:!0,reset:!0
})W.pseudos[Da]=Ib(Da);
vb.prototype=W.filters=W.pseudos;
W.setFilters=new vb;
Na=aa.tokenize=function(b,c){
var d,e,f,j,n,y,g;
if(n=gc[b+" "])return c?0:n.slice(0);
n=b;
y=[];
for(g=W.preFilter;
n;
){
d&&!(e=Wc.exec(n))||
(e&&(n=n.slice(e[0].length)||n),y.push(f=[]));
d=!1;
(e=Xc.exec(n))&&(d=e.shift(),f.push({
value:d,type:e[0].replace(Hb," ")
}),n=n.slice(d.length));
for(j in W.filter)!(e=Jb[j].exec(n))||g[j]&&!(e=g[j](e))||(d=e.shift(),f.push({
value:d,type:j,matches:e
}),n=n.slice(d.length));
if(!d)break
}return c?n.length:n?aa.error(b):gc(b,y).slice(0)
};
xa=(Za=aa.compile=function(b,c){
var d,e=[],f=[],j=Gb[b+" "];
if(!j){
c||(c=Na(b));
for(d=c.length;
d--;
)j=Ya(c[d]),j[fa]?e.push(j):f.push(j);
d=Gb;
var n=0<e.length,y=0<f.length,
j=function(b,c,d,j,g){
var ga,l,q,u=0,r="0",V=b&&[],K=[],t=Pa,s=b||y&&W.find.TAG("*",g),p=Ca+=null==t?1:Math.random()||0.1,F=s.length;
for(g&&(Pa=c===Y||c||g);
r!==F&&null!=(ga=s[r]);
r++){
if(y&&ga){
l=0;
for(c||ga.ownerDocument===Y||(ta(ga),d=!ia);
q=f[l++];
)if(q(ga,c||Y,d)){
j.push(ga);
break
}g&&(Ca=p)
}n&&((ga=!q&&ga)&&u--,b&&V.push(ga))
}if(u+=r,n&&r!==u){
for(l=0;
q=e[l++];
)q(V,K,c,d);
if(b){
if(0<u)for(;
r--;
)V[r]||K[r]||(K[r]=Tc.call(j));
K=Oa(K)
}Ma.apply(j,K);
g&&!b&&0<K.length&&1<u+e.length&&aa.uniqueSort(j)
}return g&&
(Ca=p,Pa=t),V
},j=n?la(j):j,j=d(b,j);
j.selector=b
}return j
},gb=aa.select=function(b,c,d,e){
var f,j,n,y,g,l="function"==typeof b&&b,q=!e&&Na(b=l.selector||b);
if(d=d||[],1===q.length){
if(j=q[0]=q[0].slice(0),2<j.length&&"ID"===(n=j[0]).type&&9===c.nodeType&&ia&&W.relative[j[1].type]){
if(c=(W.find.ID(n.matches[0].replace(Fa,Ga),c)||[])[0],!c)return d;
l&&(c=c.parentNode);
b=b.slice(j.shift().value.length)
}for(f=Jb.needsContext.test(b)?0:j.length;
f--&&!(n=j[f],W.relative[y=n.type]);
)if((g=W.find[y])&&(e=
g(n.matches[0].replace(Fa,Ga),Sb.test(j[0].type)&&fb(c.parentNode)||c))){
if(j.splice(f,1),b=e.length&&Ta(j),!b)return Ma.apply(d,e),d;
break
}
}return(l||Za(b,q))(e,c,!ia,d,!c||Sb.test(b)&&fb(c.parentNode)||c),d
},ea.sortStable=fa.split("").sort(Tb).join("")===fa,ea.detectDuplicates=!!Ea,ta(),ea.sortDetached=pa(function(b){
return 1&b.compareDocumentPosition(Y.createElement("fieldset"))
}),pa(function(b){
return b.innerHTML="<a href='#'></a>","#"===b.firstChild.getAttribute("href")
})||ib("type|href|height|width",
function(b,c,d){
if(!d)return b.getAttribute(c,"type"===c.toLowerCase()?1:2)
}),ea.attributes&&pa(function(b){
return b.innerHTML="<input/>",b.firstChild.setAttribute("value",""),""===b.firstChild.getAttribute("value")
})||ib("value",function(b,c,d){
if(!d&&"input"===b.nodeName.toLowerCase())return b.defaultValue
}),pa(function(b){
return null==b.getAttribute("disabled")
})||ib("checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped",function(b,
c,d){
var e;
if(!d)return!0===b[c]?c.toLowerCase():(e=b.getAttributeNode(c))&&e.specified?e.value:null
}),aa);
p.find=xa;
p.expr=xa.selectors;
p.expr[":"]=p.expr.pseudos;
p.uniqueSort=p.unique=xa.uniqueSort;
p.text=xa.getText;
p.isXMLDoc=xa.isXML;
p.contains=xa.contains;
p.escapeSelector=xa.escape;
var kb=function(b,c,d){
for(var e=[],f=void 0!==d;
(b=b[c])&&9!==b.nodeType;
)if(1===b.nodeType){
if(f&&p(b).is(d))break;
e.push(b)
}return e
},jc=function(b,c){
for(var d=[];
b;
b=b.nextSibling)1===b.nodeType&&b!==c&&d.push(b);

return d
},kc=p.expr.match.needsContext,lc=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,Gc=/^.[^:#\[\.,]*$/;
p.filter=function(b,c,d){
var e=c[0];
return d&&(b=":not("+b+")"),1===c.length&&1===e.nodeType?p.find.matchesSelector(e,b)?[e]:[]:p.find.matches(b,p.grep(c,function(b){
return 1===b.nodeType
}))
};
p.fn.extend({
find:function(b){
var c,d,e=this.length,f=this;
if("string"!=typeof b)return this.pushStack(p(b).filter(function(){
for(c=0;
c<e;
c++)if(p.contains(f[c],this))return!0
}));
d=
this.pushStack([]);
for(c=0;
c<e;
c++)p.find(b,f[c],d);
return 1<e?p.uniqueSort(d):d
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
var e,f;
if(!b)return this;
if(d=d||mc,"string"==typeof b){
if(e="<"===b[0]&&">"===b[b.length-1]&&3<=b.length?[null,b,null]:cd.exec(b),!e||!e[1]&&
c)return!c||c.jquery?(c||d).find(b):this.constructor(c).find(b);
if(e[1]){
if(c=c instanceof p?c[0]:c,p.merge(this,p.parseHTML(e[1],c&&c.nodeType?c.ownerDocument||c:X,!0)),lc.test(e[1])&&p.isPlainObject(c))for(e in c)p.isFunction(this[e])?this[e](c[e]):this.attr(e,c[e]);
return this
}return f=X.getElementById(e[2]),f&&(this[0]=f,this.length=1),this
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
var d,e=0,f=this.length,j=[],n="string"!=typeof b&&p(b);
if(!kc.test(b))for(;
e<f;
e++)for(d=this[e];
d&&d!==c;
d=d.parentNode)if(11>d.nodeType&&(n?-1<n.index(d):1===d.nodeType&&p.find.matchesSelector(d,b))){
j.push(d);
break
}return this.pushStack(1<j.length?p.uniqueSort(j):j)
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
p.fn[b]=function(d,e){
var f=p.map(this,c,d);
return"Until"!==b.slice(-5)&&(e=d),e&&"string"==typeof e&&(f=p.filter(e,f)),1<this.length&&(ed[b]||p.uniqueSort(f),dd.test(b)&&f.reverse()),this.pushStack(f)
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
var e,f,j,n,y=[],g=[],l=-1,q=function(){
n=n||b.once;
for(j=e=!0;
g.length;
l=-1)for(f=g.shift();
++l<y.length;
)!1===y[l].apply(f[0],
f[1])&&b.stopOnFalse&&(l=y.length,f=!1);
b.memory||(f=!1);
e=!1;
n&&(y=f?[]:"")
},u={
add:function(){
return y&&(f&&!e&&(l=y.length-1,g.push(f)),function Mc(c){
p.each(c,function(c,d){
p.isFunction(d)?b.unique&&u.has(d)||y.push(d):d&&d.length&&"string"!==p.type(d)&&Mc(d)
})
}(arguments),f&&!e&&q()),this
},remove:function(){
return p.each(arguments,function(b,c){
for(var d;
-1<(d=p.inArray(c,y,d));
)y.splice(d,1),d<=l&&l--
}),this
},has:function(b){
return b?-1<p.inArray(b,y):0<y.length
},empty:function(){
return y&&
(y=[]),this
},disable:function(){
return n=g=[],y=f="",this
},disabled:function(){
return!y
},lock:function(){
return n=g=[],f||e||(y=f=""),this
},locked:function(){
return!!n
},fireWith:function(b,c){
return n||(c=c||[],c=[b,c.slice?c.slice():c],g.push(c),e||q()),this
},fire:function(){
return u.fireWith(this,arguments),this
},fired:function(){
return!!j
}
};
return u
};
p.extend({
Deferred:function(c){
var d=[["notify","progress",p.Callbacks("memory"),p.Callbacks("memory"),2],["resolve","done",p.Callbacks("once memory"),
p.Callbacks("once memory"),0,"resolved"],["reject","fail",p.Callbacks("once memory"),p.Callbacks("once memory"),1,"rejected"]],e="pending",f={
state:function(){
return e
},always:function(){
return n.done(arguments).fail(arguments),this
},"catch":function(b){
return f.then(null,b)
},pipe:function(){
var b=arguments;
return p.Deferred(function(c){
p.each(d,function(d,e){
var f=p.isFunction(b[e[4]])&&b[e[4]];
n[e[1]](function(){
var b=f&&f.apply(this,arguments);
b&&p.isFunction(b.promise)?b.promise().progress(c.notify).done(c.resolve).fail(c.reject):
c[e[0]+"With"](this,f?[b]:arguments)
})
});
b=null
}).promise()
},then:function(c,e,f){
function n(c,d,e,f){
return function(){
var g=this,q=arguments,u=function(){
var b,u;
if(!(c<y)){
if(b=e.apply(g,q),b===d.promise())throw new TypeError("Thenable self-resolution");
u=b&&("object"==typeof b||"function"==typeof b)&&b.then;
p.isFunction(u)?f?u.call(b,n(y,d,l,f),n(y,d,j,f)):(y++,u.call(b,n(y,d,l,f),n(y,d,j,f),n(y,d,l,d.notifyWith))):(e!==l&&(g=void 0,q=[b]),(f||d.resolveWith)(g,q))
}
},ga=f?u:function(){
try{
u()
}catch(b){
p.Deferred.exceptionHook&&
p.Deferred.exceptionHook(b,ga.stackTrace),c+1>=y&&(e!==j&&(g=void 0,q=[b]),d.rejectWith(g,q))
}
};
c?ga():(p.Deferred.getStackHook&&(ga.stackTrace=p.Deferred.getStackHook()),b.setTimeout(ga))
}
}var y=0;
return p.Deferred(function(b){
d[0][3].add(n(0,b,p.isFunction(f)?f:l,b.notifyWith));
d[1][3].add(n(0,b,p.isFunction(c)?c:l));
d[2][3].add(n(0,b,p.isFunction(e)?e:j))
}).promise()
},promise:function(b){
return null!=b?p.extend(b,f):f
}
},n={

};
return p.each(d,function(b,c){
var j=c[2],y=c[5];
f[c[1]]=j.add;
y&&j.add(function(){
e=
y
},d[3-b][2].disable,d[0][2].lock);
j.add(c[3].fire);
n[c[0]]=function(){
return n[c[0]+"With"](this===n?void 0:this,arguments),this
};
n[c[0]+"With"]=j.fireWith
}),f.promise(n),c&&c.call(n,n),n
},when:function(b){
var c=arguments.length,d=c,e=Array(d),f=wa.call(arguments),j=p.Deferred(),n=function(b){
return function(d){
e[b]=this;
f[b]=1<arguments.length?wa.call(arguments):d;
--c||j.resolveWith(e,f)
}
};
if(1>=c&&(r(b,j.done(n(d)).resolve,j.reject,!c),"pending"===j.state()||p.isFunction(f[d]&&f[d].then)))return j.then();

for(;
d--;
)r(f[d],n(d),j.reject);
return j.promise()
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
"complete"===X.readyState||"loading"!==X.readyState&&!X.documentElement.doScroll?b.setTimeout(p.ready):(X.addEventListener("DOMContentLoaded",s),b.addEventListener("load",s));
var Ha=function(b,c,d,e,f,j,n){
var y=0,g=b.length,l=null==d;
if("object"===p.type(d))for(y in f=!0,d)Ha(b,c,y,d[y],!0,j,n);
else if(void 0!==e&&(f=!0,p.isFunction(e)||(n=!0),l&&(n?(c.call(b,e),c=null):(l=c,c=function(b,
c,d){
return l.call(p(b),d)
})),c))for(;
y<g;
y++)c(b[y],d,n?e:e.call(b[y],y,c(b[y],d)));
return f?b:l?c.call(b):g?c(b[0],d):j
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
var e;
b=this.cache(b);
if("string"==typeof c)b[p.camelCase(c)]=d;
else for(e in c)b[p.camelCase(e)]=c[e];
return b
},
get:function(b,c){
return void 0===c?this.cache(b):b[this.expando]&&b[this.expando][p.camelCase(c)]
},access:function(b,c,d){
return void 0===c||c&&"string"==typeof c&&void 0===d?this.get(b,c):(this.set(b,c,d),void 0!==d?d:c)
},remove:function(b,c){
var d,e=b[this.expando];
if(void 0!==e){
if(void 0!==c){
Array.isArray(c)?c=c.map(p.camelCase):(c=p.camelCase(c),c=c in e?[c]:c.match(ra)||[]);
for(d=c.length;
d--;
)delete e[c[d]]
}(void 0===c||p.isEmptyObject(e))&&(b.nodeType?b[this.expando]=void 0:delete b[this.expando])
}
},
hasData:function(b){
b=b[this.expando];
return void 0!==b&&!p.isEmptyObject(b)
}
};
var T=new z,ma=new z,Ic=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,Hc=/[A-Z]/g;
p.extend({
hasData:function(b){
return ma.hasData(b)||T.hasData(b)
},data:function(b,c,d){
return ma.access(b,c,d)
},removeData:function(b,c){
ma.remove(b,c)
},_data:function(b,c,d){
return T.access(b,c,d)
},_removeData:function(b,c){
T.remove(b,c)
}
});
p.fn.extend({
data:function(b,c){
var d,e,f,j=this[0],n=j&&j.attributes;
if(void 0===b){
if(this.length&&(f=ma.get(j),
1===j.nodeType&&!T.get(j,"hasDataAttrs"))){
for(d=n.length;
d--;
)n[d]&&(e=n[d].name,0===e.indexOf("data-")&&(e=p.camelCase(e.slice(5)),B(j,e,f[e])));
T.set(j,"hasDataAttrs",!0)
}return f
}return"object"==typeof b?this.each(function(){
ma.set(this,b)
}):Ha(this,function(c){
var d;
if(j&&void 0===c){
if((d=ma.get(j,b),void 0!==d)||(d=B(j,b),void 0!==d))return d
}else this.each(function(){
ma.set(this,b,c)
})
},null,c,1<arguments.length,null,!0)
},removeData:function(b){
return this.each(function(){
ma.remove(this,b)
})
}
});

p.extend({
queue:function(b,c,d){
var e;
if(b)return c=(c||"fx")+"queue",e=T.get(b,c),d&&(!e||Array.isArray(d)?e=T.access(b,c,p.makeArray(d)):e.push(d)),e||[]
},dequeue:function(b,c){
c=c||"fx";
var d=p.queue(b,c),e=d.length,f=d.shift(),j=p._queueHooks(b,c),n=function(){
p.dequeue(b,c)
};
"inprogress"===f&&(f=d.shift(),e--);
f&&("fx"===c&&d.unshift("inprogress"),delete j.stop,f.call(b,n,j));
!e&&j&&j.empty.fire()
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
var d,e=1,f=p.Deferred(),j=this,n=this.length,y=function(){
--e||f.resolveWith(j,
[j])
};
"string"!=typeof b&&(c=b,b=void 0);
for(b=b||"fx";
n--;
)(d=T.get(j[n],b+"queueHooks"))&&d.empty&&(e++,d.empty.add(y));
return y(),f.promise(c)
}
});
var nc=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/.source,mb=RegExp("^(?:([+-])=|)("+nc+")([a-z%]*)$","i"),Sa=["Top","Right","Bottom","Left"],Ab=function(b,c){
return b=c||b,"none"===b.style.display||""===b.style.display&&p.contains(b.ownerDocument,b)&&"none"===p.css(b,"display")
},oc=function(b,c,d,e){
var f,j={

};
for(f in c)j[f]=b.style[f],b.style[f]=c[f];
d=
d.apply(b,e||[]);
for(f in c)b.style[f]=j[f];
return d
},Yb={

};
p.fn.extend({
show:function(){
return G(this,!0)
},hide:function(){
return G(this)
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

},add:function(b,c,d,e,f){
var j,n,y,g,l,q,u,r,K,t;
if(l=T.get(b)){
d.handler&&(j=d,d=j.handler,f=j.selector);
f&&p.find.matchesSelector(Nb,f);
d.guid||(d.guid=p.guid++);
(g=l.events)||(g=l.events={

});
(n=l.handle)||(n=l.handle=function(c){
return"undefined"!=typeof p&&p.event.triggered!==c.type?
p.event.dispatch.apply(b,arguments):void 0
});
c=(c||"").match(ra)||[""];
for(l=c.length;
l--;
)y=qc.exec(c[l])||[],K=t=y[1],y=(y[2]||"").split(".").sort(),K&&(u=p.event.special[K]||{

},K=(f?u.delegateType:u.bindType)||K,u=p.event.special[K]||{

},q=p.extend({
type:K,origType:t,data:e,handler:d,guid:d.guid,selector:f,needsContext:f&&p.expr.match.needsContext.test(f),namespace:y.join(".")
},j),(r=g[K])||(r=g[K]=[],r.delegateCount=0,u.setup&&!1!==u.setup.call(b,e,y,n)||b.addEventListener&&b.addEventListener(K,
n)),u.add&&(u.add.call(b,q),q.handler.guid||(q.handler.guid=d.guid)),f?r.splice(r.delegateCount++,0,q):r.push(q),p.event.global[K]=!0)
}
},remove:function(b,c,d,e,f){
var j,n,y,g,l,q,u,r,K,t,s,F=T.hasData(b)&&T.get(b);
if(F&&(g=F.events)){
c=(c||"").match(ra)||[""];
for(l=c.length;
l--;
)if(y=qc.exec(c[l])||[],K=s=y[1],t=(y[2]||"").split(".").sort(),K){
u=p.event.special[K]||{

};
K=(e?u.delegateType:u.bindType)||K;
r=g[K]||[];
y=y[2]&&RegExp("(^|\\.)"+t.join("\\.(?:.*\\.|)")+"(\\.|$)");
for(n=j=r.length;
j--;
)q=
r[j],!f&&s!==q.origType||d&&d.guid!==q.guid||y&&!y.test(q.namespace)||e&&e!==q.selector&&("**"!==e||!q.selector)||(r.splice(j,1),q.selector&&r.delegateCount--,u.remove&&u.remove.call(b,q));
n&&!r.length&&(u.teardown&&!1!==u.teardown.call(b,t,F.handle)||p.removeEvent(b,K,F.handle),delete g[K])
}else for(K in g)p.event.remove(b,K+c[l],d,e,!0);
p.isEmptyObject(g)&&T.remove(b,"handle events")
}
},dispatch:function(b){
var c=p.event.fix(b),d,e,f,j,n,y,g=Array(arguments.length);
e=(T.get(this,"events")||{

})[c.type]||
[];
var l=p.event.special[c.type]||{

};
g[0]=c;
for(d=1;
d<arguments.length;
d++)g[d]=arguments[d];
if(c.delegateTarget=this,!l.preDispatch||!1!==l.preDispatch.call(this,c)){
y=p.event.handlers.call(this,c,e);
for(d=0;
(j=y[d++])&&!c.isPropagationStopped();
){
c.currentTarget=j.elem;
for(e=0;
(n=j.handlers[e++])&&!c.isImmediatePropagationStopped();
)c.rnamespace&&!c.rnamespace.test(n.namespace)||(c.handleObj=n,c.data=n.data,f=((p.event.special[n.origType]||{

}).handle||n.handler).apply(j.elem,g),void 0!==f&&!1===
(c.result=f)&&(c.preventDefault(),c.stopPropagation()))
}return l.postDispatch&&l.postDispatch.call(this,c),c.result
}
},handlers:function(b,c){
var d,e,f,j,n,y=[],g=c.delegateCount,l=b.target;
if(g&&l.nodeType&&!("click"===b.type&&1<=b.button))for(;
l!==this;
l=l.parentNode||this)if(1===l.nodeType&&("click"!==b.type||!0!==l.disabled)){
j=[];
n={

};
for(d=0;
d<g;
d++)e=c[d],f=e.selector+" ",void 0===n[f]&&(n[f]=e.needsContext?-1<p(f,this).index(l):p.find(f,this,null,[l]).length),n[f]&&j.push(e);
j.length&&y.push({
elem:l,
handlers:j
})
}return l=this,g<c.length&&y.push({
elem:l,handlers:c.slice(g)
}),y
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
if(this!==M()&&this.focus)return this.focus(),!1
},delegateType:"focusin"
},blur:{
trigger:function(){
if(this===M()&&this.blur)return this.blur(),!1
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
return this instanceof p.Event?(b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||void 0===b.defaultPrevented&&!1===b.returnValue?E:J,this.target=b.target&&3===b.target.nodeType?b.target.parentNode:b.target,this.currentTarget=b.currentTarget,this.relatedTarget=b.relatedTarget):this.type=b,c&&p.extend(this,c),this.timeStamp=b&&b.timeStamp||p.now(),void(this[p.expando]=!0)):new p.Event(b,c)
};
p.Event.prototype=
{
constructor:p.Event,isDefaultPrevented:J,isPropagationStopped:J,isImmediatePropagationStopped:J,isSimulated:!1,preventDefault:function(){
var b=this.originalEvent;
this.isDefaultPrevented=E;
b&&!this.isSimulated&&b.preventDefault()
},stopPropagation:function(){
var b=this.originalEvent;
this.isPropagationStopped=E;
b&&!this.isSimulated&&b.stopPropagation()
},stopImmediatePropagation:function(){
var b=this.originalEvent;
this.isImmediatePropagationStopped=E;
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
var d,e=b.relatedTarget,f=b.handleObj;
return e&&(e===this||p.contains(this,e))||(b.type=f.origType,d=f.handler.apply(this,arguments),b.type=c),d
}
}
});
p.fn.extend({
on:function(b,c,d,e){
return R(this,b,c,d,e)
},one:function(b,c,d,e){
return R(this,b,c,d,e,1)
},off:function(b,
c,d){
var e,f;
if(b&&b.preventDefault&&b.handleObj)return e=b.handleObj,p(b.delegateTarget).off(e.namespace?e.origType+"."+e.namespace:e.origType,e.selector,e.handler),this;
if("object"==typeof b){
for(f in b)this.off(f,c,b[f]);
return this
}return!1!==c&&"function"!=typeof c||(d=c,c=void 0),!1===d&&(d=J),this.each(function(){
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
var e,f,j,n,y=b.cloneNode(!0),g=p.contains(b.ownerDocument,b);
if(!ca.noCloneChecked&&!(1!==b.nodeType&&11!==b.nodeType||p.isXMLDoc(b))){
n=D(y);
j=D(b);
e=0;
for(f=j.length;
e<f;
e++){
var l=j[e],q=n[e],u=q.nodeName.toLowerCase();
"input"===u&&pc.test(l.type)?q.checked=l.checked:"input"!==u&&"textarea"!==u||(q.defaultValue=l.defaultValue)
}
}if(c)if(d){
j=
j||D(b);
n=n||D(y);
e=0;
for(f=j.length;
e<f;
e++)Q(j[e],n[e])
}else Q(b,y);
return n=D(y,"script"),0<n.length&&x(n,!g&&D(b,"script")),y
},cleanData:function(b){
for(var c,d,e,f=p.event.special,j=0;
void 0!==(d=b[j]);
j++)if(Kb(d)){
if(c=d[T.expando]){
if(c.events)for(e in c.events)f[e]?p.event.remove(d,e):p.removeEvent(d,e,c.handle);
d[T.expando]=void 0
}d[ma.expando]&&(d[ma.expando]=void 0)
}
}
});
p.fn.extend({
detach:function(b){
return U(this,b,!0)
},remove:function(b){
return U(this,b)
},text:function(b){
return Ha(this,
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
return Ha(this,function(b){
var c=this[0]||{

},d=0,e=this.length;

if(void 0===b&&1===c.nodeType)return c.innerHTML;
if("string"==typeof b&&!jd.test(b)&&!qa[(Zb.exec(b)||["",""])[1].toLowerCase()]){
b=p.htmlPrefilter(b);
try{
for(;
d<e;
d++)c=this[d]||{

},1===c.nodeType&&(p.cleanData(D(c,!1)),c.innerHTML=b);
c=0
}catch(f){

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
for(var d=[],e=p(b),f=e.length-1,j=0;
j<=f;
j++)b=j===f?this:this.clone(!0),p(e[j])[c](b),cb.apply(d,b.get());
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
},rc,tc,uc,sc,Ob=X.createElement("div"),za=X.createElement("div");
za.style&&(za.style.backgroundClip="content-box",za.cloneNode(!0).style.backgroundClip="",ca.clearCloneStyle="content-box"===za.style.backgroundClip,Ob.style.cssText="border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute",
Ob.appendChild(za),p.extend(ca,{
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
var d=u(b,"opacity");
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
var f,j,n,y=p.camelCase(c),g=vc.test(c),l=b.style;
return g||(c=H(y)),n=p.cssHooks[c]||p.cssHooks[y],void 0===d?n&&"get"in n&&void 0!==(f=n.get(b,!1,e))?f:l[c]:(j=typeof d,"string"===j&&(f=mb.exec(d))&&f[1]&&
(d=A(b,c,f),j="number"),null!=d&&d===d&&("number"===j&&(d+=f&&f[3]||(p.cssNumber[y]?"":"px")),ca.clearCloneStyle||""!==d||0!==c.indexOf("background")||(l[c]="inherit"),n&&"set"in n&&void 0===(d=n.set(b,d,e))||(g?l.setProperty(c,d):l[c]=d)),void 0)
}
},css:function(b,c,d,e){
var f,j,n,y=p.camelCase(c);
return vc.test(c)||(c=H(y)),n=p.cssHooks[c]||p.cssHooks[y],n&&"get"in n&&(f=n.get(b,!0,d)),void 0===f&&(f=u(b,c,e)),"normal"===f&&c in wc&&(f=wc[c]),""===d||d?(j=parseFloat(f),!0===d||isFinite(j)?j||0:f):
f
}
});
p.each(["height","width"],function(b,c){
p.cssHooks[c]={
get:function(b,d,e){
if(d)return!kd.test(p.css(b,"display"))||b.getClientRects().length&&b.getBoundingClientRect().width?S(b,c,e):oc(b,ld,function(){
return S(b,c,e)
})
},set:function(b,d,e){
var f,j=e&&Bb(b);
e=e&&P(b,c,e,"border-box"===p.css(b,"boxSizing",!1,j),j);
return e&&(f=mb.exec(d))&&"px"!==(f[3]||"px")&&(b.style[c]=d,d=p.css(b,c)),F(b,d,e)
}
}
});
p.cssHooks.marginLeft=t(ca.reliableMarginLeft,function(b,c){
if(c)return(parseFloat(u(b,"marginLeft"))||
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
var e=0,f={

};
for(d="string"==typeof d?d.split(" "):[d];
4>e;
e++)f[b+Sa[e]+c]=d[e]||d[e-2]||d[0];
return f
}
};
ac.test(b)||(p.cssHooks[b+c].set=F)
});
p.fn.extend({
css:function(b,c){
return Ha(this,function(b,c,d){
var e,f={

},j=0;
if(Array.isArray(c)){
d=Bb(b);
for(e=c.length;
j<e;
j++)f[c[j]]=p.css(b,c[j],!1,
d);
return f
}return void 0!==d?p.style(b,c,d):p.css(b,c)
},b,c,1<arguments.length)
}
});
p.Tween=N;
N.prototype={
constructor:N,init:function(b,c,d,e,f,j){
this.elem=b;
this.prop=d;
this.easing=f||p.easing._default;
this.options=c;
this.start=this.now=this.cur();
this.end=e;
this.unit=j||(p.cssNumber[d]?"":"px")
},cur:function(){
var b=N.propHooks[this.prop];
return b&&b.get?b.get(this):N.propHooks._default.get(this)
},run:function(b){
var c,d=N.propHooks[this.prop];
return this.options.duration?this.pos=c=p.easing[this.easing](b,
this.options.duration*b,0,1,this.options.duration):this.pos=c=b,this.now=(this.end-this.start)*c+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),d&&d.set?d.set(this):N.propHooks._default.set(this),this
}
};
N.prototype.init.prototype=N.prototype;
N.propHooks={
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
N.propHooks.scrollTop=N.propHooks.scrollLeft={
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
p.fx=N.prototype.init;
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
p.isFunction(b)?(c=b,b=["*"]):b=b.match(ra);
for(var d,e=0,f=b.length;
e<f;
e++)d=b[e],K.tweeners[d]=K.tweeners[d]||[],K.tweeners[d].unshift(c)
},prefilters:[function(b,c,d){
var e,f,j,n,g,l,q,u,r="width"in c||"height"in c,K=this,t={

},s=b.style,F=b.nodeType&&Ab(b),L=T.get(b,"fxshow");
d.queue||(n=p._queueHooks(b,"fx"),null==n.unqueued&&(n.unqueued=0,g=n.empty.fire,n.empty.fire=function(){
n.unqueued||g()
}),n.unqueued++,
K.always(function(){
K.always(function(){
n.unqueued--;
p.queue(b,"fx").length||n.empty.fire()
})
}));
for(e in c)if(f=c[e],md.test(f)){
if(delete c[e],j=j||"toggle"===f,f===(F?"hide":"show")){
if("show"!==f||!L||void 0===L[e])continue;
F=!0
}t[e]=L&&L[e]||p.style(b,e)
}if(l=!p.isEmptyObject(c),l||!p.isEmptyObject(t))for(e in r&&1===b.nodeType&&(d.overflow=[s.overflow,s.overflowX,s.overflowY],q=L&&L.display,null==q&&(q=T.get(b,"display")),u=p.css(b,"display"),"none"===u&&(q?u=q:(G([b],!0),q=b.style.display||
q,u=p.css(b,"display"),G([b]))),("inline"===u||"inline-block"===u&&null!=q)&&"none"===p.css(b,"float")&&(l||(K.done(function(){
s.display=q
}),null==q&&(u=s.display,q="none"===u?"":u)),s.display="inline-block")),d.overflow&&(s.overflow="hidden",K.always(function(){
s.overflow=d.overflow[0];
s.overflowX=d.overflow[1];
s.overflowY=d.overflow[2]
})),l=!1,t)l||(L?"hidden"in L&&(F=L.hidden):L=T.access(b,"fxshow",{
display:q
}),j&&(L.hidden=!F),F&&G([b],!0),K.done(function(){
F||G([b]);
T.remove(b,"fxshow");
for(e in t)p.style(b,
e,t[e])
})),l=y(F?L[e]:0,e,K),e in L||(L[e]=l.start,F&&(l.end=l.start,l.start=0))
}],prefilter:function(b,c){
c?K.prefilters.unshift(b):K.prefilters.push(b)
}
});
p.speed=function(b,c,d){
var e=b&&"object"==typeof b?p.extend({

},b):{
complete:d||!d&&c||p.isFunction(b)&&b,duration:b,easing:d&&c||c&&!p.isFunction(c)&&c
};
return p.fx.off?e.duration=0:"number"!=typeof e.duration&&(e.duration in p.fx.speeds?e.duration=p.fx.speeds[e.duration]:e.duration=p.fx.speeds._default),null!=e.queue&&!0!==e.queue||(e.queue=
"fx"),e.old=e.complete,e.complete=function(){
p.isFunction(e.old)&&e.old.call(this);
e.queue&&p.dequeue(this,e.queue)
},e
};
p.fn.extend({
fadeTo:function(b,c,d,e){
return this.filter(Ab).css("opacity",0).show().end().animate({
opacity:c
},b,d,e)
},animate:function(b,c,d,e){
var f=p.isEmptyObject(b),j=p.speed(c,d,e);
c=function(){
var c=K(this,p.extend({

},b),j);
(f||T.get(this,"finish"))&&c.stop(!0)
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
var c=!0,f=null!=b&&b+"queueHooks",j=p.timers,n=T.get(this);
if(f)n[f]&&n[f].stop&&e(n[f]);
else for(f in n)n[f]&&n[f].stop&&nd.test(f)&&e(n[f]);
for(f=j.length;
f--;
)j[f].elem!==this||null!=b&&j[f].queue!==b||(j[f].anim.stop(d),c=!1,j.splice(f,1));
!c&&d||p.dequeue(this,b)
})
},finish:function(b){
return!1!==b&&(b=b||"fx"),this.each(function(){
var c,d=T.get(this),e=d[b+"queue"];

c=d[b+"queueHooks"];
var f=p.timers,j=e?e.length:0;
d.finish=!0;
p.queue(this,b,[]);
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
p.each(["toggle","show","hide"],function(b,c){
var d=p.fn[c];
p.fn[c]=function(b,e,f){
return null==b||"boolean"==typeof b?d.apply(this,arguments):this.animate(L(c,!0),b,e,f)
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
p.fn[b]=function(b,d,e){
return this.animate(c,b,d,e)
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
return c=p.fx?p.fx.speeds[c]||c:c,d=d||"fx",this.queue(d,function(d,e){
var f=b.setTimeout(d,c);
e.stop=function(){
b.clearTimeout(f)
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
return Ha(this,p.attr,b,
c,1<arguments.length)
},removeAttr:function(b){
return this.each(function(){
p.removeAttr(this,b)
})
}
});
p.extend({
attr:function(b,c,d){
var e,f,j=b.nodeType;
if(3!==j&&8!==j&&2!==j)return"undefined"==typeof b.getAttribute?p.prop(b,c,d):(1===j&&p.isXMLDoc(b)||(f=p.attrHooks[c.toLowerCase()]||(p.expr.match.bool.test(c)?xc:void 0)),void 0!==d?null===d?void p.removeAttr(b,c):f&&"set"in f&&void 0!==(e=f.set(b,d,c))?e:(b.setAttribute(c,d+""),d):f&&"get"in f&&null!==(e=f.get(b,c))?e:(e=p.find.attr(b,c),null==
e?void 0:e))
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
var d,e=0,f=c&&c.match(ra);
if(f&&1===b.nodeType)for(;
d=f[e++];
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
xb[c]=function(b,c,e){
var f,j,n=c.toLowerCase();
return e||(j=xb[n],
xb[n]=f,f=null!=d(b,c,e)?n:null,xb[n]=j),f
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
var e,f,j=b.nodeType;
if(3!==j&&8!==j&&2!==j)return 1===j&&p.isXMLDoc(b)||(c=p.propFix[c]||c,f=p.propHooks[c]),void 0!==d?f&&"set"in f&&void 0!==(e=f.set(b,d,c))?e:b[c]=d:f&&"get"in f&&null!==(e=f.get(b,
c))?e:b[c]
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
var c,d,e,f,j,n,y=0;
if(p.isFunction(b))return this.each(function(c){
p(this).addClass(b.call(this,c,da(this)))
});
if("string"==typeof b&&b)for(c=b.match(ra)||[];
d=this[y++];
)if(f=da(d),e=1===d.nodeType&&" "+oa(f)+" "){
for(n=0;
j=c[n++];
)0>e.indexOf(" "+j+" ")&&(e+=j+" ");
e=oa(e);
f!==e&&d.setAttribute("class",e)
}return this
},removeClass:function(b){
var c,d,e,f,j,n,y=0;
if(p.isFunction(b))return this.each(function(c){
p(this).removeClass(b.call(this,
c,da(this)))
});
if(!arguments.length)return this.attr("class","");
if("string"==typeof b&&b)for(c=b.match(ra)||[];
d=this[y++];
)if(f=da(d),e=1===d.nodeType&&" "+oa(f)+" "){
for(n=0;
j=c[n++];
)for(;
-1<e.indexOf(" "+j+" ");
)e=e.replace(" "+j+" "," ");
e=oa(e);
f!==e&&d.setAttribute("class",e)
}return this
},toggleClass:function(b,c){
var d=typeof b;
return"boolean"==typeof c&&"string"===d?c?this.addClass(b):this.removeClass(b):p.isFunction(b)?this.each(function(d){
p(this).toggleClass(b.call(this,d,da(this),c),
c)
}):this.each(function(){
var c,e,f,j;
if("string"===d){
e=0;
f=p(this);
for(j=b.match(ra)||[];
c=j[e++];
)f.hasClass(c)?f.removeClass(c):f.addClass(c)
}else void 0!==b&&"boolean"!==d||(c=da(this),c&&T.set(this,"__className__",c),this.setAttribute&&this.setAttribute("class",c||!1===b?"":T.get(this,"__className__")||""))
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
e,f=this[0];
if(arguments.length)return e=p.isFunction(b),this.each(function(d){
var f;
1===this.nodeType&&(f=e?b.call(this,d,p(this).val()):b,null==f?f="":"number"==typeof f?f+="":Array.isArray(f)&&(f=p.map(f,function(b){
return null==b?"":b+""
})),c=p.valHooks[this.type]||p.valHooks[this.nodeName.toLowerCase()],c&&"set"in c&&void 0!==c.set(this,f,"value")||(this.value=f))
});
if(f)return c=p.valHooks[f.type]||p.valHooks[f.nodeName.toLowerCase()],c&&"get"in c&&void 0!==(d=c.get(f,"value"))?d:(d=f.value,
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
var c,d,e=b.options,j=b.selectedIndex,n="select-one"===b.type,y=n?null:[],g=n?j+1:e.length;
for(d=0>j?g:n?j:0;
d<g;
d++)if(c=e[d],(c.selected||d===j)&&!c.disabled&&(!c.parentNode.disabled||!f(c.parentNode,"optgroup"))){
if(b=p(c).val(),n)return b;
y.push(b)
}return y
},set:function(b,c){
for(var d,e,f=b.options,j=p.makeArray(c),
n=f.length;
n--;
)e=f[n],(e.selected=-1<p.inArray(p.valHooks.option.get(e),j))&&(d=!0);
return d||(b.selectedIndex=-1),j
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
trigger:function(c,d,e,f){
var j,n,y,g,l,q,u,r=[e||X],K=La.call(c,"type")?c.type:
c;
j=La.call(c,"namespace")?c.namespace.split("."):[];
if(n=y=e=e||X,3!==e.nodeType&&8!==e.nodeType&&!yc.test(K+p.event.triggered)&&(-1<K.indexOf(".")&&(j=K.split("."),K=j.shift(),j.sort()),l=0>K.indexOf(":")&&"on"+K,c=c[p.expando]?c:new p.Event(K,"object"==typeof c&&c),c.isTrigger=f?2:3,c.namespace=j.join("."),c.rnamespace=c.namespace?RegExp("(^|\\.)"+j.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,c.result=void 0,c.target||(c.target=e),d=null==d?[c]:p.makeArray(d,[c]),u=p.event.special[K]||{

},f||!u.trigger||
!1!==u.trigger.apply(e,d))){
if(!f&&!u.noBubble&&!p.isWindow(e)){
g=u.delegateType||K;
for(yc.test(g+K)||(n=n.parentNode);
n;
n=n.parentNode)r.push(n),y=n;
y===(e.ownerDocument||X)&&r.push(y.defaultView||y.parentWindow||b)
}for(j=0;
(n=r[j++])&&!c.isPropagationStopped();
)c.type=1<j?g:u.bindType||K,(q=(T.get(n,"events")||{

})[c.type]&&T.get(n,"handle"))&&q.apply(n,d),(q=l&&n[l])&&q.apply&&Kb(n)&&(c.result=q.apply(n,d),!1===c.result&&c.preventDefault());
return c.type=K,f||c.isDefaultPrevented()||u._default&&
!1!==u._default.apply(r.pop(),d)||!Kb(e)||l&&p.isFunction(e[K])&&!p.isWindow(e)&&(y=e[l],y&&(e[l]=null),p.event.triggered=K,e[K](),p.event.triggered=void 0,y&&(e[l]=y)),c.result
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
var e=this.ownerDocument||this,f=T.access(e,c);
f||e.addEventListener(b,d,!0);
T.access(e,c,(f||0)+1)
},teardown:function(){
var e=
this.ownerDocument||this,f=T.access(e,c)-1;
f?T.access(e,c,f):(e.removeEventListener(b,d,!0),T.remove(e,c))
}
}
});
var yb=b.location,zc=p.now(),Vb=/\?/;
p.parseXML=function(c){
var d;
if(!c||"string"!=typeof c)return null;
try{
d=(new b.DOMParser).parseFromString(c,"text/xml")
}catch(e){
d=void 0
}return d&&!d.getElementsByTagName("parsererror").length||p.error("Invalid XML: "+c),d
};
var Oc=/\[\]$/,Ac=/\r?\n/g,sd=/^(?:submit|button|image|reset|file)$/i,td=/^(?:input|select|textarea|keygen)/i;
p.param=function(b,
c){
var d,e=[],f=function(b,c){
var d=p.isFunction(c)?c():c;
e[e.length]=encodeURIComponent(b)+"="+encodeURIComponent(null==d?"":d)
};
if(Array.isArray(b)||b.jquery&&!p.isPlainObject(b))p.each(b,function(){
f(this.name,this.value)
});
else for(d in b)va(d,b[d],c,f);
return e.join("&")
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
return c?na(na(b,p.ajaxSettings),c):na(p.ajaxSettings,b)
},ajaxPrefilter:ka(Bc),ajaxTransport:ka(Rb),ajax:function(c,d){
function e(c,d,y,l){
var K,r,m,H,z=d;
if(!q){
q=!0;
g&&b.clearTimeout(g);
f=void 0;
n=l||"";
N.readyState=0<c?4:0;
l=200<=c&&300>c||304===c;
if(y){
m=t;
for(var P=N,da,B,A,S,va=m.contents,E=m.dataTypes;
"*"===E[0];
)E.shift(),void 0===da&&(da=m.mimeType||P.getResponseHeader("Content-Type"));

if(da)for(B in va)if(va[B]&&va[B].test(da)){
E.unshift(B);
break
}if(E[0]in y)A=E[0];
else{
for(B in y){
if(!E[0]||m.converters[B+" "+E[0]]){
A=B;
break
}S||(S=B)
}A=A||S
}m=y=A?(A!==E[0]&&E.unshift(A),y[A]):void 0
}var I;
a:{
y=t;
da=m;
B=N;
A=l;
var C,na,ka;
m={

};
P=y.dataTypes.slice();
if(P[1])for(C in y.converters)m[C.toLowerCase()]=y.converters[C];
for(S=P.shift();
S;
)if(y.responseFields[S]&&(B[y.responseFields[S]]=da),!ka&&A&&y.dataFilter&&(da=y.dataFilter(da,y.dataType)),ka=S,S=P.shift())if("*"===S)S=ka;
else if("*"!==
ka&&ka!==S){
if(C=m[ka+" "+S]||m["* "+S],!C)for(I in m)if(na=I.split(" "),na[1]===S&&(C=m[ka+" "+na[0]]||m["* "+na[0]])){
!0===C?C=m[I]:!0!==m[I]&&(S=na[0],P.unshift(na[1]));
break
}if(!0!==C)if(C&&y["throws"])da=C(da);
else try{
da=C(da)
}catch(Ja){
I={
state:"parsererror",error:C?Ja:"No conversion from "+ka+" to "+S
};
break a
}
}I={
state:"success",data:da
}
}m=I;
l?(t.ifModified&&(H=N.getResponseHeader("Last-Modified"),H&&(p.lastModified[j]=H),H=N.getResponseHeader("etag"),H&&(p.etag[j]=H)),204===c||"HEAD"===
t.type?z="nocontent":304===c?z="notmodified":(z=m.state,K=m.data,r=m.error,l=!r)):(r=z,!c&&z||(z="error",0>c&&(c=0)));
N.status=c;
N.statusText=(d||z)+"";
l?L.resolveWith(s,[K,z,N]):L.rejectWith(s,[N,z,r]);
N.statusCode(x);
x=void 0;
u&&F.trigger(l?"ajaxSuccess":"ajaxError",[N,t,l?K:r]);
oa.fireWith(s,[N,z]);
u&&(F.trigger("ajaxComplete",[N,t]),--p.active||p.event.trigger("ajaxStop"))
}
}"object"==typeof c&&(d=c,c=void 0);
d=d||{

};
var f,j,n,y,g,l,q,u,K,r,t=p.ajaxSetup({

},d),s=t.context||t,F=t.context&&(s.nodeType||
s.jquery)?p(s):p.event,L=p.Deferred(),oa=p.Callbacks("once memory"),x=t.statusCode||{

},m={

},H={

},z="canceled",N={
readyState:0,getResponseHeader:function(b){
var c;
if(q){
if(!y)for(y={

};
c=xd.exec(n);
)y[c[1].toLowerCase()]=c[2];
c=y[b.toLowerCase()]
}return null==c?null:c
},getAllResponseHeaders:function(){
return q?n:null
},setRequestHeader:function(b,c){
return null==q&&(b=H[b.toLowerCase()]=H[b.toLowerCase()]||b,m[b]=c),this
},overrideMimeType:function(b){
return null==q&&(t.mimeType=b),this
},statusCode:function(b){
var c;

if(b)if(q)N.always(b[N.status]);
else for(c in b)x[c]=[x[c],b[c]];
return this
},abort:function(b){
b=b||z;
return f&&f.abort(b),e(0,b),this
}
};
if(L.promise(N),t.url=((c||t.url||yb.href)+"").replace(zd,yb.protocol+"//"),t.type=d.method||d.type||t.method||t.type,t.dataTypes=(t.dataType||"*").toLowerCase().match(ra)||[""],null==t.crossDomain){
l=X.createElement("a");
try{
l.href=t.url,l.href=l.href,t.crossDomain=Wb.protocol+"//"+Wb.host!=l.protocol+"//"+l.host
}catch(P){
t.crossDomain=!0
}
}if(t.data&&t.processData&&
"string"!=typeof t.data&&(t.data=p.param(t.data,t.traditional)),Ja(Bc,t,d,N),q)return N;
(u=p.event&&t.global)&&0===p.active++&&p.event.trigger("ajaxStart");
t.type=t.type.toUpperCase();
t.hasContent=!yd.test(t.type);
j=t.url.replace(vd,"");
t.hasContent?t.data&&t.processData&&0===(t.contentType||"").indexOf("application/x-www-form-urlencoded")&&(t.data=t.data.replace(ud,"+")):(r=t.url.slice(j.length),t.data&&(j+=(Vb.test(j)?"&":"?")+t.data,delete t.data),!1===t.cache&&(j=j.replace(wd,"$1"),r=(Vb.test(j)?
"&":"?")+"_="+zc++ +r),t.url=j+r);
t.ifModified&&(p.lastModified[j]&&N.setRequestHeader("If-Modified-Since",p.lastModified[j]),p.etag[j]&&N.setRequestHeader("If-None-Match",p.etag[j]));
(t.data&&t.hasContent&&!1!==t.contentType||d.contentType)&&N.setRequestHeader("Content-Type",t.contentType);
N.setRequestHeader("Accept",t.dataTypes[0]&&t.accepts[t.dataTypes[0]]?t.accepts[t.dataTypes[0]]+("*"!==t.dataTypes[0]?", "+Cc+";
 q=0.01":""):t.accepts["*"]);
for(K in t.headers)N.setRequestHeader(K,t.headers[K]);

if(t.beforeSend&&(!1===t.beforeSend.call(s,N,t)||q))return N.abort();
if(z="abort",oa.add(t.complete),N.done(t.success),N.fail(t.error),f=Ja(Rb,t,d,N)){
if(N.readyState=1,u&&F.trigger("ajaxSend",[N,t]),q)return N;
t.async&&0<t.timeout&&(g=b.setTimeout(function(){
N.abort("timeout")
},t.timeout));
try{
q=!1,f.send(m,e)
}catch(da){
if(q)throw da;
e(-1,da)
}
}else e(-1,"No Transport");
return N
},getJSON:function(b,c,d){
return p.get(b,c,d,"json")
},getScript:function(b,c){
return p.get(b,void 0,c,"script")
}
});
p.each(["get",
"post"],function(b,c){
p[c]=function(b,d,e,f){
return p.isFunction(d)&&(f=f||e,e=d,d=void 0),p.ajax(p.extend({
url:b,type:c,dataType:f,data:d,success:e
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
var d,e;
if(ca.cors||zb&&!c.crossDomain)return{
send:function(f,j){
var n,y=c.xhr();
if(y.open(c.type,c.url,c.async,c.username,c.password),c.xhrFields)for(n in c.xhrFields)y[n]=
c.xhrFields[n];
c.mimeType&&y.overrideMimeType&&y.overrideMimeType(c.mimeType);
c.crossDomain||f["X-Requested-With"]||(f["X-Requested-With"]="XMLHttpRequest");
for(n in f)y.setRequestHeader(n,f[n]);
d=function(b){
return function(){
d&&(d=e=y.onload=y.onerror=y.onabort=y.onreadystatechange=null,"abort"===b?y.abort():"error"===b?"number"!=typeof y.status?j(0,"error"):j(y.status,y.statusText):j(Ad[y.status]||y.status,y.statusText,"text"!==(y.responseType||"text")||"string"!=typeof y.responseText?{
binary:y.response
}:
{
text:y.responseText
},y.getAllResponseHeaders()))
}
};
y.onload=d();
e=y.onerror=d("error");
void 0!==y.onabort?y.onabort=e:y.onreadystatechange=function(){
4===y.readyState&&b.setTimeout(function(){
d&&e()
})
};
d=d("abort");
try{
y.send(c.hasContent&&c.data||null)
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
send:function(e,f){
c=p("<script>").prop({
charset:b.scriptCharset,src:b.url
}).on("load error",d=function(b){
c.remove();
d=null;
b&&f("error"===b.type?404:200,b.type)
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
p.ajaxPrefilter("json jsonp",function(c,d,e){
var f,j,n,y=!1!==c.jsonp&&(Xb.test(c.url)?"url":"string"==typeof c.data&&0===(c.contentType||"").indexOf("application/x-www-form-urlencoded")&&Xb.test(c.data)&&"data");
if(y||"jsonp"===c.dataTypes[0])return f=c.jsonpCallback=p.isFunction(c.jsonpCallback)?c.jsonpCallback():c.jsonpCallback,y?c[y]=c[y].replace(Xb,"$1"+f):!1!==c.jsonp&&(c.url+=(Vb.test(c.url)?"&":"?")+c.jsonp+
"="+f),c.converters["script json"]=function(){
return n||p.error(f+" was not called"),n[0]
},c.dataTypes[0]="json",j=b[f],b[f]=function(){
n=arguments
},e.always(function(){
void 0===j?p(b).removeProp(f):b[f]=j;
c[f]&&(c.jsonpCallback=d.jsonpCallback,Dc.push(f));
n&&p.isFunction(j)&&j(n[0]);
n=j=void 0
}),"script"
});
var Bd=ca,Ec,Fc=X.implementation.createHTMLDocument("").body;
Ec=(Fc.innerHTML="<form></form><form></form>",2===Fc.childNodes.length);
Bd.createHTMLDocument=Ec;
p.parseHTML=function(b,c,d){
if("string"!=
typeof b)return[];
"boolean"==typeof c&&(d=c,c=!1);
var e,f,j;
return c||(ca.createHTMLDocument?(c=X.implementation.createHTMLDocument(""),e=c.createElement("base"),e.href=X.location.href,c.head.appendChild(e)):c=X),f=lc.exec(b),j=!d&&[],f?[c.createElement(f[1])]:(f=I([b],c,j),j&&j.length&&p(j).remove(),p.merge([],f.childNodes))
};
p.fn.load=function(b,c,d){
var e,f,j,n=this,y=b.indexOf(" ");
return-1<y&&(e=oa(b.slice(y)),b=b.slice(0,y)),p.isFunction(c)?(d=c,c=void 0):c&&"object"==typeof c&&(f="POST"),0<
n.length&&p.ajax({
url:b,type:f||"GET",dataType:"html",data:c
}).done(function(b){
j=arguments;
n.html(e?p("<div>").append(p.parseHTML(b)).find(e):b)
}).always(d&&function(b,c){
n.each(function(){
d.apply(this,j||[b.responseText,c,b])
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
var e,f,j,n,y,g,l=p.css(b,"position"),q=p(b),u={

};
"static"===l&&(b.style.position="relative");
y=q.offset();
j=p.css(b,"top");
g=p.css(b,"left");
("absolute"===l||"fixed"===l)&&-1<(j+g).indexOf("auto")?(e=q.position(),n=e.top,f=e.left):(n=parseFloat(j)||0,f=parseFloat(g)||0);
p.isFunction(c)&&(c=c.call(b,d,p.extend({

},y)));
null!=c.top&&(u.top=c.top-y.top+n);
null!=c.left&&(u.left=c.left-y.left+f);
"using"in c?c.using.call(b,u):q.css(u)
}
};
p.fn.extend({
offset:function(b){
if(arguments.length)return void 0===
b?this:this.each(function(c){
p.offset.setOffset(this,b,c)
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
return"fixed"===p.css(d,"position")?c=d.getBoundingClientRect():(b=this.offsetParent(),c=this.offset(),f(b[0],"html")||(e=b.offset()),e={
top:e.top+
p.css(b[0],"borderTopWidth",!0),left:e.left+p.css(b[0],"borderLeftWidth",!0)
}),{
top:c.top-e.top-p.css(d,"marginTop",!0),left:c.left-e.left-p.css(d,"marginLeft",!0)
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
p.fn[b]=function(e){
return Ha(this,function(b,e,f){
var j;
return p.isWindow(b)?j=b:9===b.nodeType&&
(j=b.defaultView),void 0===f?j?j[c]:b[e]:void(j?j.scrollTo(d?j.pageXOffset:f,d?f:j.pageYOffset):b[e]=f)
},b,e,arguments.length)
}
});
p.each(["top","left"],function(b,c){
p.cssHooks[c]=t(ca.pixelPosition,function(b,d){
if(d)return d=u(b,c),Qb.test(d)?p(b).position()[c]+"px":d
})
});
p.each({
Height:"height",Width:"width"
},function(b,c){
p.each({
padding:"inner"+b,content:c,"":"outer"+b
},function(d,e){
p.fn[e]=function(f,j){
var n=arguments.length&&(d||"boolean"!=typeof f),y=d||(!0===f||!0===j?"margin":"border");

return Ha(this,function(c,d,f){
var j;
return p.isWindow(c)?0===e.indexOf("outer")?c["inner"+b]:c.document.documentElement["client"+b]:9===c.nodeType?(j=c.documentElement,Math.max(c.body["scroll"+b],j["scroll"+b],c.body["offset"+b],j["offset"+b],j["client"+b])):void 0===f?p.css(c,d,y):p.style(c,d,f,y)
},c,n?f:void 0,n)
}
})
});
p.fn.extend({
bind:function(b,c,d){
return this.on(b,null,c,d)
},unbind:function(b,c){
return this.off(b,null,c)
},delegate:function(b,c,d,e){
return this.on(c,b,d,e)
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
var G=new XMLHttpRequest;
G.open(B._xhr.method,A,!0);
G.withCredentials=B._xhr.withCredentials;

G.responseType="arraybuffer";
B._xhr.headers&&Object.keys(B._xhr.headers).forEach(function(b){
G.setRequestHeader(b,B._xhr.headers[b])
});
G.onload=function(){
var b=(G.status+"")[0];
"0"!==b&&"2"!==b&&"3"!==b?B._emit("loaderror",null,"Failed loading audio file with status: "+G.status+"."):g(G.response,B)
};
G.onerror=function(){
B._webAudio&&(B._html5=!0,B._webAudio=!1,B._sounds=[],delete f[A],B.load())
};
try{
G.send()
}catch(D){
G.onerror()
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
var x=Math.max(0,0<m._seek?m._seek:e._sprite[b][0]/1E3),I=Math.max(0,(e._sprite[b][0]+e._sprite[b][1])/1E3-x),E=1E3*I/Math.abs(m._rate),J=e._sprite[b][0]/1E3,M=(e._sprite[b][0]+e._sprite[b][1])/1E3;
m._sprite=b;
m._ended=!1;
var R=function(){
m._paused=!1;
m._seek=x;
m._start=J;
m._stop=M;
m._loop=!(!m._loop&&!e._sprite[b][2])
};
if(x>=M)e._ended(m);
else{
var C=m._node;
if(e._webAudio)f=
function(){
e._playLock=!1;
R();
e._refreshBuffer(m);
C.gain.setValueAtTime(m._muted||e._muted?0:m._volume,c.ctx.currentTime);
m._playStart=c.ctx.currentTime;
"undefined"===typeof C.bufferSource.start?m._loop?C.bufferSource.noteGrainOn(0,x,86400):C.bufferSource.noteGrainOn(0,x,I):m._loop?C.bufferSource.start(0,x,86400):C.bufferSource.start(0,x,I);
Infinity!==E&&(e._endTimers[m._id]=setTimeout(e._ended.bind(e,m),E));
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
C.paused?e._emit("playerror",m._id,"Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."):"__default"!==b||m._loop?e._endTimers[m._id]=setTimeout(e._ended.bind(e,m),E):(e._endTimers[m._id]=function(){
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
var O=function(){
ba();
C.removeEventListener(c._canPlayEvent,O,!1)
};
C.addEventListener(c._canPlayEvent,O,!1);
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
var x=c.ctx.currentTime,I=x+e/1E3;
D._volume=b;
D._node.gain.setValueAtTime(b,x);
D._node.gain.linearRampToValueAtTime(d,I)
}g._startFadeInterval(D,b,d,e,l[m],
"undefined"===typeof f)
}
}return g
},_startFadeInterval:function(b,c,d,e,f,g){
var l=this,m=c,x=d-c;
f=Math.abs(x/0.01);
f=Math.max(4,0<f?e/f:e);
var I=Date.now();
b._fadeTo=d;
b._interval=setInterval(function(){
var f=(Date.now()-I)/e;
I=Date.now();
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
HowlerGlobal.prototype.orientation=function(b,c,d,e,j,r){
if(!this.ctx||!this.ctx.listener)return this;
var s=this._orientation;
c="number"!==
typeof c?s[1]:c;
d="number"!==typeof d?s[2]:d;
e="number"!==typeof e?s[3]:e;
j="number"!==typeof j?s[4]:j;
r="number"!==typeof r?s[5]:r;
if("number"===typeof b)this._orientation=[b,c,d,e,j,r],"undefined"!==typeof this.ctx.listener.forwardX?(this.ctx.listener.forwardX.setTargetAtTime(b,Howler.ctx.currentTime,0.1),this.ctx.listener.forwardY.setTargetAtTime(c,Howler.ctx.currentTime,0.1),this.ctx.listener.forwardZ.setTargetAtTime(d,Howler.ctx.currentTime,0.1),this.ctx.listener.upX.setTargetAtTime(e,Howler.ctx.currentTime,
0.1),this.ctx.listener.upY.setTargetAtTime(j,Howler.ctx.currentTime,0.1),this.ctx.listener.upZ.setTargetAtTime(r,Howler.ctx.currentTime,0.1)):this.ctx.listener.setOrientation(b,c,d,e,j,r);
else return s;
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
for(var j=d._getSoundIds(c),r=0;
r<j.length;
r++){
var s=d._soundById(j[r]);

if(s)if("number"===typeof b)s._stereo=b,s._pos=[b,0,0],s._node&&(s._pannerAttr.panningModel="equalpower",(!s._panner||!s._panner.pan)&&e(s,l),"spatial"===l?"undefined"!==typeof s._panner.positionX?(s._panner.positionX.setValueAtTime(b,Howler.ctx.currentTime),s._panner.positionY.setValueAtTime(0,Howler.ctx.currentTime),s._panner.positionZ.setValueAtTime(0,Howler.ctx.currentTime)):s._panner.setPosition(b,0,0):s._panner.pan.setValueAtTime(b,Howler.ctx.currentTime)),d._emit("stereo",s._id);
else return s._stereo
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
for(var r=j._getSoundIds(l),s=0;
s<r.length;
s++){
var z=j._soundById(r[s]);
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
for(var r=j._getSoundIds(l),s=0;
s<r.length;
s++){
var z=j._soundById(r[s]);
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
},r=b._panner;
r?(r.coneInnerAngle=j.coneInnerAngle,r.coneOuterAngle=j.coneOuterAngle,r.coneOuterGain=j.coneOuterGain,r.distanceModel=j.distanceModel,r.maxDistance=j.maxDistance,
r.refDistance=j.refDistance,r.rolloffFactor=j.rolloffFactor,r.panningModel=j.panningModel):(b._pos||(b._pos=this._pos||[0,0,-0.5]),e(b,"spatial"))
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
}catch(m){
d(m)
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
var r=function(){
if("undefined"!=typeof self)return self;
if("undefined"!=typeof window)return window;
if("undefined"!=typeof global)return global;
throw Error("unable to locate global object");

}();
"Promise"in r?r.Promise.prototype["finally"]||
(r.Promise.prototype["finally"]=b):r.Promise=d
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
}var r=null,s=null,z=null,B=null;
g.prototype.load=function(b,e){
var g=this,l=b||"BESbswy",z=0,E=e||3E3,B=(new Date).getTime();
return new Promise(function(b,e){
var C;
if(C=m())null===s&&(m()&&/Apple/.test(window.navigator.vendor)?(C=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/.exec(window.navigator.userAgent),s=!!C&&603>parseInt(C[1],
10)):s=!1),C=!s;
if(C){
C=new Promise(function(b,c){
function d(){
(new Date).getTime()-B>=E?c(Error(""+E+"ms timeout exceeded")):document.fonts.load(j(g,'"'+g.family+'"'),l).then(function(c){
1<=c.length?b():setTimeout(d,25)
},c)
}d()
});
var A=new Promise(function(b,c){
z=setTimeout(function(){
c(Error(""+E+"ms timeout exceeded"))
},E)
});
Promise.race([A,C]).then(function(){
clearTimeout(z);
b(g)
},e)
}else{
var O=function(){
function m(){
var c;
if(c=-1!=H&&-1!=F||-1!=H&&-1!=P||-1!=F&&-1!=P)(c=H!=F&&H!=P&&F!=P)||(null===
r&&(c=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/.exec(window.navigator.userAgent),r=!!c&&(536>parseInt(c[1],10)||536===parseInt(c[1],10)&&11>=parseInt(c[2],10))),c=r&&(H==S&&F==S&&P==S||H==N&&F==N&&P==N||H==n&&F==n&&P==n)),c=!c;
c&&(q.parentNode&&q.parentNode.removeChild(q),clearTimeout(z),b(g))
}function s(){
if((new Date).getTime()-B>=E)q.parentNode&&q.parentNode.removeChild(q),e(Error(""+E+"ms timeout exceeded"));
else{
var b=document.hidden;
if(!0===b||void 0===b)H=C.a.offsetWidth,F=u.a.offsetWidth,P=t.a.offsetWidth,
m();
z=setTimeout(s,50)
}
}var C=new c(l),u=new c(l),t=new c(l),H=-1,F=-1,P=-1,S=-1,N=-1,n=-1,q=document.createElement("div");
q.dir="ltr";
d(C,j(g,"sans-serif"));
d(u,j(g,"serif"));
d(t,j(g,"monospace"));
q.appendChild(C.a);
q.appendChild(u.a);
q.appendChild(t.a);
document.body.appendChild(q);
S=C.a.offsetWidth;
N=u.a.offsetWidth;
n=t.a.offsetWidth;
s();
f(C,function(b){
H=b;
m()
});
d(C,j(g,'"'+g.family+'",sans-serif'));
f(u,function(b){
F=b;
m()
});
d(u,j(g,'"'+g.family+'",serif'));
f(t,function(b){
P=b;
m()
});
d(t,j(g,'"'+
g.family+'",monospace'))
};
document.body?O():document.addEventListener?document.addEventListener("DOMContentLoaded",function Z(){
document.removeEventListener("DOMContentLoaded",Z);
O()
}):document.attachEvent("onreadystatechange",function U(){
if("interactive"==document.readyState||"complete"==document.readyState)document.detachEvent("onreadystatechange",U),O()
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
var G=ig.getVendorAttribute(m,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(m,"getImageDataHD");
var D=b.width/G,x=b.height/G;
g.width=Math.ceil(D);
g.height=Math.ceil(x);
m.drawImage(b,0,0,D,x);
return 1===G?m.getImageData(c,d,e,f):m.getImageDataHD(c,d,e,f)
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
}var r=this.prototype;
e=!0;

var s=new this;
e=!1;
for(var z in c)s[z]="function"==typeof c[z]&&"function"==typeof r[z]&&f.test(c[z])?function(b,c){
return function(){
var d=this.parent;
this.parent=r[b];
var e=c.apply(this,arguments);
this.parent=d;
return e
}
}(z,c[z]):c[z];
d.prototype=s;
d.prototype.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=m;
d.classId=s.classId=++g;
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
var r=4*(Math.floor(l/b)*this.width+Math.floor(j/b)),s=4*(l*d+j);
m.data[s]=c.data[r];
m.data[s+1]=c.data[r+1];
m.data[s+2]=c.data[r+2];
m.data[s+3]=c.data[r+3]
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
var l=ig.system.scale,j=Math.floor(e*l),r=Math.floor(f*l),s=g?-1:1,z=m?-1:1;
if(g||m)ig.system.context.save(),ig.system.context.scale(s,z);
ig.system.context.drawImage(this.data,Math.floor(d*e)%this.width*l,Math.floor(d*e/this.width)*f*l,j,r,ig.system.getDrawPos(b)*s-(g?j:0),ig.system.getDrawPos(c)*z-(m?r:0),j,r);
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
this.offset.x-ig.game._screen.x,this.pos.y-this.offset.y-ig.game._screen.y);
ig.system.context.strokeStyle="#F00";
ig.system.context.strokeRect(this.pos.x,this.pos.y,this.size.x,this.size.y)
},kill:function(){
ig.game.removeEntity(this)
},receiveDamage:function(b){
this.health-=b;
0>=this.health&&this.kill()
},touches:function(b){
return!(this.pos.x>=b.pos.x+b.size.x||this.pos.x+this.size.x<=b.pos.x||this.pos.y>=b.pos.y+b.size.y||this.pos.y+this.size.y<=b.pos.y)
},distanceTo:function(b){
var c=this.pos.x+this.size.x/
2-(b.pos.x+b.size.x/2);
b=this.pos.y+this.size.y/2-(b.pos.y+b.size.y/2);
return Math.sqrt(c*c+b*b)
},angleTo:function(b){
return Math.atan2(b.pos.y+b.size.y/2-(this.pos.y+this.size.y/2),b.pos.x+b.size.x/2-(this.pos.x+this.size.x/2))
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
ig.Entity.solveCollision=function(b,c){
var d=null;
if(b.collides==ig.Entity.COLLIDES.LITE||c.collides==ig.Entity.COLLIDES.FIXED)d=b;
else if(c.collides==ig.Entity.COLLIDES.LITE||b.collides==ig.Entity.COLLIDES.FIXED)d=c;
b.last.x+b.size.x>c.last.x&&b.last.x<c.last.x+c.size.x?(b.last.y<c.last.y?ig.Entity.seperateOnYAxis(b,c,d):ig.Entity.seperateOnYAxis(c,b,d),b.collideWith(c,
"y"),c.collideWith(b,"y")):b.last.y+b.size.y>c.last.y&&b.last.y<c.last.y+c.size.y&&(b.last.x<c.last.x?ig.Entity.seperateOnXAxis(b,c,d):ig.Entity.seperateOnXAxis(c,b,d),b.collideWith(c,"x"),c.collideWith(b,"x"))
};
ig.Entity.seperateOnXAxis=function(b,c,d){
var e=b.pos.x+b.size.x-c.pos.x;
d?(d.vel.x=-d.vel.x*d.bounciness+(b===d?c:b).vel.x,c=ig.game.collisionMap.trace(d.pos.x,d.pos.y,d==b?-e:e,0,d.size.x,d.size.y),d.pos.x=c.pos.x):(d=(b.vel.x-c.vel.x)/2,b.vel.x=-d,c.vel.x=d,d=ig.game.collisionMap.trace(b.pos.x,
b.pos.y,-e/2,0,b.size.x,b.size.y),b.pos.x=Math.floor(d.pos.x),b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,e/2,0,c.size.x,c.size.y),c.pos.x=Math.ceil(b.pos.x))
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
}else ig.game.gravity&&
(c.standing||0<b.vel.y)?(d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,0,-(b.pos.y+b.size.y-c.pos.y),b.size.x,b.size.y),b.pos.y=d.pos.y,0<b.bounciness&&b.vel.y>b.minBounceVelocity?b.vel.y*=-b.bounciness:(b.standing=!0,b.vel.y=0)):(d=(b.vel.y-c.vel.y)/2,b.vel.y=-d,c.vel.y=d,f=c.vel.x*ig.system.tick,d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,f,-e/2,b.size.x,b.size.y),b.pos.y=d.pos.y,b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,0,e/2,c.size.x,c.size.y),c.pos.y=b.pos.y)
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
},r=Math.ceil(Math.max(Math.abs(f),Math.abs(g))/this.tilesize);
if(1<r)for(var s=f/r,z=g/r,B=0;
B<r&&(s||z)&&!(this._traceStep(j,
b,c,s,z,m,l,f,g,B),b=j.pos.x,c=j.pos.y,j.collision.x&&(f=s=0),j.collision.y&&(g=z=0),j.collision.slope);
B++);
else this._traceStep(j,b,c,f,g,m,l,f,g,0);
return j
},_traceStep:function(b,c,f,g,m,l,j,r,s,z){
b.pos.x+=g;
b.pos.y+=m;
var B=0;
if(g){
var A=0<g?l:0,G=0>g?this.tilesize:0,B=Math.max(Math.floor(f/this.tilesize),0),D=Math.min(Math.ceil((f+j)/this.tilesize),this.height);
g=Math.floor((b.pos.x+A)/this.tilesize);
var x=Math.floor((c+A)/this.tilesize);
if(0<z||g==x||0>x||x>=this.width)x=-1;
if(0<=g&&g<this.width)for(var I=
B;
I<D&&!(-1!=x&&(B=this.data[I][x],1<B&&B<=this.lastSlope&&this._checkTileDef(b,B,c,f,r,s,l,j,x,I)));
I++)if(B=this.data[I][g],1==B||B>this.lastSlope||1<B&&this._checkTileDef(b,B,c,f,r,s,l,j,g,I)){
if(1<B&&B<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=B;
c=b.pos.x=g*this.tilesize-A+G;
r=0;
break
}
}if(m){
A=0<m?j:0;
m=0>m?this.tilesize:0;
B=Math.max(Math.floor(b.pos.x/this.tilesize),0);
G=Math.min(Math.ceil((b.pos.x+l)/this.tilesize),this.width);
I=Math.floor((b.pos.y+A)/this.tilesize);

D=Math.floor((f+A)/this.tilesize);
if(0<z||I==D||0>D||D>=this.height)D=-1;
if(0<=I&&I<this.height)for(g=B;
g<G&&!(-1!=D&&(B=this.data[D][g],1<B&&B<=this.lastSlope&&this._checkTileDef(b,B,c,f,r,s,l,j,g,D)));
g++)if(B=this.data[I][g],1==B||B>this.lastSlope||1<B&&this._checkTileDef(b,B,c,f,r,s,l,j,g,I)){
if(1<B&&B<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=B;
b.pos.y=I*this.tilesize-A+m;
break
}
}
},_checkTileDef:function(b,c,f,g,m,l,j,r,s,z){
var B=this.tiledef[c];
if(!B)return!1;
c=(B[2]-
B[0])*this.tilesize;
var A=(B[3]-B[1])*this.tilesize,G=B[4];
j=f+m+(0>A?j:0)-(s+B[0])*this.tilesize;
r=g+l+(0<c?r:0)-(z+B[1])*this.tilesize;
if(0<c*r-A*j){
if(0>m*-A+l*c)return G;
s=Math.sqrt(c*c+A*A);
z=A/s;
s=-c/s;
var D=j*z+r*s,B=z*D,D=s*D;
if(B*B+D*D>=m*m+l*l)return G||0.5>c*(r-l)-A*(j-m);
b.pos.x=f+m-B;
b.pos.y=g+l-D;
b.collision.slope={
x:c,y:A,nx:z,ny:s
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
e++)for(var r=0;
r<g;
r++)if(e+b<this.width&&r+c<this.height){
var s=this.data[r+c][e+b];
s&&this.tiles.drawTile(e*this.tilesize-m,r*this.tilesize-l,s-1,this.tilesize)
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
for(var r=0,s=d;
s<f;
s++){
var z=this.preRenderedChunks[e%l][s%m],
B=-b+s*this.chunkSize-r,A=-c+e*this.chunkSize-j;
ig.system.context.drawImage(z,B,A);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle="#f0f",ig.system.context.strokeRect(B,A,this.chunkSize,this.chunkSize));
this.repeat&&z.width<this.chunkSize&&B+z.width<ig.system.realWidth&&(r+=this.chunkSize-z.width,f++)
}this.repeat&&z.height<this.chunkSize&&A+z.height<ig.system.realHeight&&(j+=this.chunkSize-z.height,g++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),
e=(this.scroll.y/this.tilesize).toInt(),f=this.scroll.x%this.tilesize,g=this.scroll.y%this.tilesize,m=-f-this.tilesize,f=ig.system.width+this.tilesize-f,l=ig.system.height+this.tilesize-g,j=-1,g=-g-this.tilesize;
g<l;
j++,g+=this.tilesize){
var r=j+e;
if(r>=this.height||0>r){
if(!this.repeat)continue;
r=(r%this.height+this.height)%this.height
}for(var s=-1,z=m;
z<f;
s++,z+=this.tilesize){
b=s+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=(b%this.width+this.width)%this.width
}if(b=this.data[r][b])(c=this.anims[b-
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
for(var r=b[l][j],s=0;
s<r.length;
s++)d.touches(r[s])&&!e[r[s].id]&&(e[r[s].id]=!0,ig.Entity.checkPair(d,r[s]));
r.push(d)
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

ig.module("plugins.patches.fps-limit-patch").requires("impact.impact").defines(function(){
ig.normalizeVendorAttribute(window,"requestAnimationFrame");
if(window.requestAnimationFrame){
var b=1,c={

};
window.ig.setAnimation=function(d){
var e=b++;
c[e]=!0;
var f=ig.system.fps||60;
performance.now();
var g=function(b){
if(c[e]){
window.requestAnimationFrame(g);
for(d();
performance.now()-b<1E3/f;
);

}
};
window.requestAnimationFrame(g);
return e
};
window.ig.clearAnimation=function(b){
delete c[b]
}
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
ig.baked=!0;

ig.module("plugins.font.font-info").requires("impact.impact").defines(function(){
ig.FontInfo=ig.Class.extend({
fonts:[{
name:"montserrat",source:"media/fonts/montserrat"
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
src: url('"+e.source+".eot?#iefix') format('embedded-opentype'),url('"+
e.source+".woff2') format('woff2'),url('"+e.source+".woff') format('woff'),url('"+e.source+".ttf') format('truetype'),url('"+e.source+".svg#svgFontName') format('svg')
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

ig.module("plugins.handlers.size-handler").requires("plugins.data.vector").defines(function(){
ig.SizeHandler=ig.Class.extend({
portraitMode:!0,disableStretchToFitOnMobileFlag:!0,enableStretchToFitOnAntiPortraitModeFlag:!1,enableScalingLimitsOnMobileFlag:!1,minScalingOnMobile:0,maxScalingOnMobile:1,enableStretchToFitOnDesktopFlag:!1,enableScalingLimitsOnDesktopFlag:!1,minScalingOnDesktop:0,maxScalingOnDesktop:1,desktop:{
actualSize:new Vector2(window.innerWidth,window.innerHeight),actualResolution:new Vector2(760,
760)
},mobile:{
actualSize:new Vector2(window.innerWidth,window.innerHeight),actualResolution:new Vector2(720,720)
},windowSize:new Vector2(window.innerWidth,window.innerHeight),scaleRatioMultiplier:new Vector2(1,1),sizeRatio:new Vector2(1,1),scale:1,domHandler:null,isPortrait:!0,dynamicClickableEntityDivs:{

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
this.resizeLayers();
if(ig.game)for(var b=0;
b<ig.game.entities.length;
b++){
var c=ig.game.entities[b];
c.resetPos1&&c.resetPos1()
}
},reorient:function(){
console.log("changing orientation ...");
if(ig.ua.mobile){
var b=!1,b=this.portraitMode?window.innerHeight<window.innerWidth:window.innerHeight>window.innerWidth,c=this.domHandler.getElementById("#orientate"),d=this.domHandler.getElementById("#game");
b?(this.domHandler.show(c),this.domHandler.hide(d),console.log("portrait"+
window.innerWidth+","+window.innerHeight)):(this.domHandler.show(d),this.domHandler.hide(c),console.log("landscape"+window.innerWidth+","+window.innerHeight))
}ig.ua.mobile?(this.resize(),this.resizeAds()):this.resize()
},resizeAds:function(){
for(var b in this.adsToResize){
var c=ig.domHandler.getElementById("#"+b),d=ig.domHandler.getElementById("#"+b+"-Box"),e=(window.innerWidth-this.adsToResize[b]["box-width"])/2+"px",f=(window.innerHeight-this.adsToResize[b]["box-height"])/2+"px";
c&&ig.domHandler.css(c,
{
width:window.innerWidth,height:window.innerHeight
});
d&&ig.domHandler.css(d,{
left:e,top:f
})
}
},samsungFix:function(){
ig.ua.android&&!(4.2>parseFloat(navigator.userAgent.slice(navigator.userAgent.indexOf("Android")+8,navigator.userAgent.indexOf("Android")+11)))&&(!(0>navigator.userAgent.indexOf("GT"))&&!(0<navigator.userAgent.indexOf("Chrome"))&&!(0<navigator.userAgent.indexOf("Firefox")))&&(document.addEventListener("touchstart",function(b){
b.preventDefault();
return!1
},!1),document.addEventListener("touchmove",
function(b){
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
null==this.orientationInterval&&(this.orientationInterval=window.setInterval(this.orientationHandler.bind(this),100));
null==this.orientationTimeout&&(this.orientationTimeout=window.setTimeout(function(){
this.clearAllIntervals()
}.bind(this),
2E3))
},clearAllIntervals:function(){
window.clearInterval(this.orientationInterval);
this.orientationInterval=null;
window.clearTimeout(this.orientationTimeout);
this.orientationTimeout=null
},eventListenerSetup:function(){
ig.ua.iOS?(window.addEventListener("orientationchange",this.orientationDelayHandler.bind(this)),window.addEventListener("resize",this.orientationDelayHandler.bind(this))):(window.addEventListener("orientationchange",this.orientationHandler.bind(this)),window.addEventListener("resize",
this.orientationHandler.bind(this)));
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
}catch(l){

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
},ball:{
path:"media/audio/games/ball"
},whistle:{
path:"media/audio/games/whistle"
},whistle2:{
path:"media/audio/games/whistle2"
},wall:{
path:"media/audio/games/wall"
},star:{
path:"media/audio/games/star"
},beep:{
path:"media/audio/games/beep"
}
},
bgm:{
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
this.pos.set(ig.input.mouse.x/ig.sizeHandler.sizeRatio.x/ig.sizeHandler.scaleRatioMultiplier.x,ig.input.mouse.y/ig.sizeHandler.sizeRatio.y/
ig.sizeHandler.scaleRatioMultiplier.y);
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
for(var g=b[f],m="undefined"!=typeof g.identifier?g.identifier:"undefined"!=typeof g.pointerId?g.pointerId:1,l=(g.clientX-e.left)/c,g=(g.clientY-e.top)/d,j=0;
j<this.touches.length;
++j)this.touches[j].identifier==m&&this.touches.splice(j,1);
this.touches.push({
x:l,y:g,
identifier:m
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
var m=(b.clientY-e.top)/d;
this.touches[g].x=(b.clientX-
e.left)/c;
this.touches[g].y=m
}try{
ig.soundHandler.unlockWebAudio()
}catch(l){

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
ig.Game.prototype.name="MJS-keepy-uppy";
ig.Game.prototype.version="1.0.3";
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
tapToStartDivId:"tap-to-start",loaderStatus:0,titleIm:new ig.Image("media/graphics/games/ingame/title.png"),splashDesktop:new ig.Image("media/graphics/games/ingame/bg-landscape.png"),splashMobile:new ig.Image("media/graphics/games/ingame/bg-portrait.png"),loadingbar0:new ig.Image("media/graphics/games/ingame/loading-frame.png"),loadingbar1:new ig.Image("media/graphics/games/ingame/loading-fill.png"),
customAnim:new ig.AnimationSheet("media/graphics/splash/loading/anim.png",256,160),init:function(b,c){
this.parent(b,c);
ig.apiHandler.run("MJSPreroll")
},end:function(){
this.parent();
this._drawStatus=1;
_SETTINGS.TapToStartAudioUnlock.Enabled?this.tapToStartDiv(function(){
this.loaderStatus=2;
ig.system.setGame(MyGame)
}):(this.loaderStatus=2,ig.system.setGame(MyGame));
this.loaderStatus=1;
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
 font-family: montserrat;
'>"+_STRINGS.Splash.TapToStart+"</div></div>";
(document.getElementById("play").parentNode||document.getElementById("ajaxbar")).appendChild(this.desktopCoverDIV);
try{
"undefined"!==typeof ig.sizeHandler?"undefined"!==typeof ig.sizeHandler.coreDivsToResize&&
(ig.sizeHandler.coreDivsToResize.push("#"+this.tapToStartDivId),"function"===typeof ig.sizeHandler.reorient&&ig.sizeHandler.reorient()):"undefined"!==typeof coreDivsToResize&&(coreDivsToResize.push(this.tapToStartDivId),"function"===typeof sizeHandler&&sizeHandler())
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
this._drawStatus+=
(this.status-this._drawStatus)/5;
if(!(0.15>this._drawStatus)){
var b,c,d,e;
b=this.loadingbar0.width;
w2=this.loadingbar1.width;
c=this.loadingbar0.height;
h2=this.loadingbar1.height;
d=0.5*ig.system.width-b/2;
b=(b-w2)/2;
e=(c-h2)/2;
ig.system.width<ig.system.height?ig.responsive.fillImage(this.splashMobile):ig.responsive.fillImage(this.splashDesktop);
this.titleIm.draw((ig.system.width-this.titleIm.width)/2,ig.responsive.halfHeight-0.65*this.titleIm.height);
c=ig.responsive.halfHeight+0.35*this.titleIm.height+
80;
this.loadingbar0.draw(d,c);
0.96<=this._drawStatus&&(this._drawStatus=1);
ig.system.context.drawImage(this.loadingbar1.data,0,0,w2*this._drawStatus,h2,d+b-1,c+e+0.5,w2*this._drawStatus,h2);
ig.system.context.fillStyle="#fff";
ig.system.context.textAlign="center";
ig.system.context.font="30pt mainfont";
ig.system.context.fillText(_STRINGS.Splash.Loading,ig.system.width/2,c-10)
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

},l=0,j=!1,r=!1,s=!1;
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
s=b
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
r=!0;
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
if(!r)return!1;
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
s&&s.start();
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
1==ig.loader.loaderStatus&&ig.loader.draw();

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
this.pos.x=b.x;
this.pos.y=
b.y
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
b.translate(ig.system.getDrawPos(this.pos.x.round()+this.offset.x-ig.game.screen.x),ig.system.getDrawPos(this.pos.y.round()+this.offset.y-ig.game.screen.y));
b.scale(this.scale.x,this.scale.y);
null!=this.currentAnim&&
this.currentAnim.draw(0,0);
b.restore()
},setScale:function(b,c){
var d=this.size.x,e=this.size.y;
this.scale.x=b;
this.scale.y=c||this.scale.x;
var f=this.scale.x/ig.system.scale,g=this.scale.y/ig.system.scale,m=d*f,l=e*g;
this.size.x=0<=m?m:-m;
this.size.y=0<=l?l:-l;
this.pos.x=0<m?this.pos.x+(d-m)*this.anchor.x:this.pos.x+((d-m)*this.anchor.x-m);
this.pos.y=0<l?this.pos.y+(e-l)*this.anchor.y:this.pos.y+((d-l)*this.anchor.y-l);
for(var j in this.anims)this.anims[j].flip.x=0>f?!0:!1,this.anims[j].flip.y=0>
g?!0:!1
},setAnchor:function(b,c){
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
},spawnEntity:function(b,
c,d,e){
e=ig.merge({
zIndex:this.zIndex+1,parents:this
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
var d=Math.min(ig.sizeHandler.scaleRatioMultiplier.x,ig.sizeHandler.scaleRatioMultiplier.y),e=ig.domHandler.getElementById("#"+c),f=b[c].entity_pos_x,g=b[c].entity_pos_y,m=b[c].width,l=b[c].height,j=ig.domHandler.getElementById("#canvas"),j=ig.domHandler.getOffsets(j);
ig.domHandler.css(e,{
"float":"left",
position:"absolute",left:Math.floor(j.left+f*d)+"px",top:Math.floor(j.top+g*d)+"px",width:Math.floor(m*d)+"px",height:Math.floor(l*d)+"px","z-index":3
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
ig.domHandler.getElementById("#canvas"),m=ig.domHandler.getOffsets(g),g=m.left,m=m.top;
if(ig.sizeHandler.disableStretchToFitOnMobileFlag)var g=Math.floor(g+this.pos.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px",m=Math.floor(m+this.pos.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px",l=Math.floor(this.size.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px",c=Math.floor(this.size.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px";
else g=Math.floor(this.pos.x*ig.sizeHandler.sizeRatio.x)+"px",m=Math.floor(this.pos.y*
ig.sizeHandler.sizeRatio.y)+"px",l=Math.floor(this.size.x*ig.sizeHandler.sizeRatio.x)+"px",c=Math.floor(this.size.y*ig.sizeHandler.sizeRatio.y)+"px"
}else g=ig.domHandler.getElementById("#canvas"),m=ig.domHandler.getOffsets(g),g=m.left,m=m.top,ig.sizeHandler.enableStretchToFitOnDesktopFlag?(g=Math.floor(g+this.pos.x*ig.sizeHandler.sizeRatio.x)+"px",m=Math.floor(m+this.pos.y*ig.sizeHandler.sizeRatio.y)+"px",l=Math.floor(this.size.x*ig.sizeHandler.sizeRatio.x)+"px",c=Math.floor(this.size.y*ig.sizeHandler.sizeRatio.y)+
"px"):(g=Math.floor(g+this.pos.x*c)+"px",m=Math.floor(m+this.pos.y*c)+"px",l=Math.floor(this.size.x*c)+"px",c=Math.floor(this.size.y*c)+"px");
ig.domHandler.css(d,{
"float":"left",position:"absolute",left:g,top:m,width:l,height:c,"z-index":3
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
var Box2D={
SCALE:0.1
};

(function(b,c){
function d(){

}var e=function(){
var b,c,d,e,j=Function.call,r=Object.prototype,s=j.bind(r.hasOwnProperty),z=j.bind(r.propertyIsEnumerable),B=j.bind(r.toString),A=s(r,"__defineGetter__");
A&&(b=j.bind(r.__defineGetter__),c=j.bind(r.__defineSetter__),d=j.bind(r.__lookupGetter__),e=j.bind(r.__lookupSetter__));
var G=function(b){
return null==b||"object"!=typeof b&&"function"!=typeof b
};
Object.getPrototypeOf||(Object.getPrototypeOf=function(b){
var c=b.__proto__;
return c||null===c?c:"[object Function]"===
B(b.constructor)?b.constructor.prototype:b instanceof Object?r:null
});
j=function(b){
try{
return b.sentinel=0,0===Object.getOwnPropertyDescriptor(b,"sentinel").value
}catch(c){
return!1
}
};
if(Object.defineProperty){
var D=j({

});
if(!("undefined"==typeof document||j(document.createElement("div")))||!D)var x=Object.getOwnPropertyDescriptor
}if(!Object.getOwnPropertyDescriptor||x)Object.getOwnPropertyDescriptor=function(b,c){
if(G(b))throw new TypeError("Object.getOwnPropertyDescriptor called on a non-object: "+
b);
if(x)try{
return x.call(Object,b,c)
}catch(f){

}var g;
if(!s(b,c))return g;
if(g={
enumerable:z(b,c),configurable:!0
},A){
var j=b.__proto__,E=b!==r;
E&&(b.__proto__=r);
var u=d(b,c),t=e(b,c);
if(E&&(b.__proto__=j),u||t)return u&&(g.get=u),t&&(g.set=t),g
}return g.value=b[c],g.writable=!0,g
};
if(Object.getOwnPropertyNames||(Object.getOwnPropertyNames=function(b){
return Object.keys(b)
}),!Object.create){
var I;
I="undefined"==typeof document?function(){
return{
__proto__:null
}
}:function(){
var b,c,d,e,f,g=function(){
if(!document.domain)return!1;

try{
return!!new ActiveXObject("htmlfile")
}catch(b){
return!1
}
}()?((f=new ActiveXObject("htmlfile")).write("<script>\x3c/script>"),f.close(),e=f.parentWindow.Object.prototype,f=null,e):(c=document.createElement("iframe"),d=document.body||document.documentElement,c.style.display="none",d.appendChild(c),c.src="javascript:",b=c.contentWindow.Object.prototype,d.removeChild(c),c=null,b);
delete g.constructor;
delete g.hasOwnProperty;
delete g.propertyIsEnumerable;
delete g.isPrototypeOf;
delete g.toLocaleString;

delete g.toString;
delete g.valueOf;
var j=function(){

};
return j.prototype=g,I=function(){
return new j
},new j
};
Object.create=function(b,c){
var d;
d=function(){

};
if(null===b)d=I();
else{
if(null!==b&&G(b))throw new TypeError("Object prototype may only be an Object or null");
d.prototype=b;
(d=new d).__proto__=b
}return void 0!==c&&Object.defineProperties(d,c),d
}
}var E,D=function(b){
try{
return Object.defineProperty(b,"sentinel",{

}),"sentinel"in b
}catch(c){
return!1
}
};
if(Object.defineProperty&&(j=D({

}),D="undefined"==
typeof document||D(document.createElement("div")),!j||!D))var J=Object.defineProperty,M=Object.defineProperties;
if(!Object.defineProperty||J)Object.defineProperty=function(j,x,E){
if(G(j))throw new TypeError("Object.defineProperty called on non-object: "+j);
if(G(E))throw new TypeError("Property description must be an object: "+E);
if(J)try{
return J.call(Object,j,x,E)
}catch(I){

}if("value"in E)if(A&&(d(j,x)||e(j,x))){
var s=j.__proto__;
j.__proto__=r;
delete j[x];
j[x]=E.value;
j.__proto__=s
}else j[x]=E.value;

else{
var s="get"in E,z="set"in E;
if(!A&&(s||z))throw new TypeError("getters & setters can not be defined on this javascript engine");
s&&b(j,x,E.get);
z&&c(j,x,E.set)
}return j
};
Object.defineProperties&&!M||(Object.defineProperties=function(b,c){
if(M)try{
return M.call(Object,b,c)
}catch(d){

}return Object.keys(c).forEach(function(d){
"__proto__"!==d&&Object.defineProperty(b,d,c[d])
}),b
});
Object.seal||(Object.seal=function(b){
if(Object(b)!==b)throw new TypeError("Object.seal can only be called on Objects.");

return b
});
Object.freeze||(Object.freeze=function(b){
if(Object(b)!==b)throw new TypeError("Object.freeze can only be called on Objects.");
return b
});
try{
Object.freeze(function(){

})
}catch(R){
Object.freeze=(E=Object.freeze,function(b){
return"function"==typeof b?b:E(b)
})
}Object.preventExtensions||(Object.preventExtensions=function(b){
if(Object(b)!==b)throw new TypeError("Object.preventExtensions can only be called on Objects.");
return b
});
Object.isSealed||(Object.isSealed=function(b){
if(Object(b)!==
b)throw new TypeError("Object.isSealed can only be called on Objects.");
return!1
});
Object.isFrozen||(Object.isFrozen=function(b){
if(Object(b)!==b)throw new TypeError("Object.isFrozen can only be called on Objects.");
return!1
});
Object.isExtensible||(Object.isExtensible=function(b){
if(Object(b)!==b)throw new TypeError("Object.isExtensible can only be called on Objects.");
for(var c="";
s(b,c);
)c+="?";
b[c]=!0;
var d=s(b,c);
return delete b[c],d
})
};
"function"==typeof define&&define.amd?define(e):"object"==
typeof exports?module.exports=e():this.returnExports=e();
!0;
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
for(var d=Array(b||0),e=0;
e<b;
++e)d[e]=0;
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
}function r(){
r.b2DistanceProxy.apply(this,arguments)
}function s(){
s.b2DynamicTree.apply(this,arguments);
this.constructor===s&&this.b2DynamicTree.apply(this,arguments)
}function z(){
z.b2DynamicTreeBroadPhase.apply(this,arguments)
}function B(){
B.b2DynamicTreeNode.apply(this,arguments)
}function A(){
A.b2DynamicTreePair.apply(this,arguments)
}function G(){
G.b2Manifold.apply(this,arguments);
this.constructor===G&&this.b2Manifold.apply(this,arguments)
}
function D(){
D.b2ManifoldPoint.apply(this,arguments);
this.constructor===D&&this.b2ManifoldPoint.apply(this,arguments)
}function x(){
x.b2Point.apply(this,arguments)
}function I(){
I.b2RayCastInput.apply(this,arguments);
this.constructor===I&&this.b2RayCastInput.apply(this,arguments)
}function E(){
E.b2RayCastOutput.apply(this,arguments)
}function J(){
J.b2Segment.apply(this,arguments)
}function M(){
M.b2SeparationFunction.apply(this,arguments)
}function R(){
R.b2Simplex.apply(this,arguments);
this.constructor===
R&&this.b2Simplex.apply(this,arguments)
}function C(){
C.b2SimplexCache.apply(this,arguments)
}function ba(){
ba.b2SimplexVertex.apply(this,arguments)
}function O(){
O.b2TimeOfImpact.apply(this,arguments)
}function Q(){
Q.b2TOIInput.apply(this,arguments)
}function Z(){
Z.b2WorldManifold.apply(this,arguments);
this.constructor===Z&&this.b2WorldManifold.apply(this,arguments)
}function U(){
U.ClipVertex.apply(this,arguments)
}function u(){
u.Features.apply(this,arguments)
}function t(){
t.b2CircleShape.apply(this,arguments);

this.constructor===t&&this.b2CircleShape.apply(this,arguments)
}function H(){
H.b2EdgeChainDef.apply(this,arguments);
this.constructor===H&&this.b2EdgeChainDef.apply(this,arguments)
}function F(){
F.b2EdgeShape.apply(this,arguments);
this.constructor===F&&this.b2EdgeShape.apply(this,arguments)
}function P(){
P.b2MassData.apply(this,arguments)
}function S(){
S.b2PolygonShape.apply(this,arguments);
this.constructor===S&&this.b2PolygonShape.apply(this,arguments)
}function N(){
N.b2Shape.apply(this,arguments);
this.constructor===
N&&this.b2Shape.apply(this,arguments)
}function n(){
n.b2Color.apply(this,arguments);
this.constructor===n&&this.b2Color.apply(this,arguments)
}function q(){
q.b2Settings.apply(this,arguments)
}function L(){
L.b2Mat22.apply(this,arguments);
this.constructor===L&&this.b2Mat22.apply(this,arguments)
}function y(){
y.b2Mat33.apply(this,arguments);
this.constructor===y&&this.b2Mat33.apply(this,arguments)
}function K(){
K.b2Math.apply(this,arguments)
}function oa(){
oa.b2Sweep.apply(this,arguments)
}function da(){
da.b2Transform.apply(this,
arguments);
this.constructor===da&&this.b2Transform.apply(this,arguments)
}function va(){
va.b2Vec2.apply(this,arguments);
this.constructor===va&&this.b2Vec2.apply(this,arguments)
}function ka(){
ka.b2Vec3.apply(this,arguments);
this.constructor===ka&&this.b2Vec3.apply(this,arguments)
}function Ja(){
Ja.b2Body.apply(this,arguments);
this.constructor===Ja&&this.b2Body.apply(this,arguments)
}function na(){
na.b2BodyDef.apply(this,arguments);
this.constructor===na&&this.b2BodyDef.apply(this,arguments)
}function Aa(){
Aa.b2ContactFilter.apply(this,
arguments)
}function X(){
X.b2ContactImpulse.apply(this,arguments)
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
Ia.b2FilterData.apply(this,arguments)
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
}function xa(){
xa.b2ContactRegister.apply(this,
arguments)
}function eb(){
eb.b2ContactResult.apply(this,arguments)
}function aa(){
aa.b2ContactSolver.apply(this,arguments);
this.constructor===aa&&this.b2ContactSolver.apply(this,arguments)
}function hb(){
hb.b2EdgeAndCircleContact.apply(this,arguments)
}function la(){
la.b2NullContact.apply(this,arguments);
this.constructor===la&&this.b2NullContact.apply(this,arguments)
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
}function Y(){
Y.b2PulleyJoint.apply(this,arguments);
this.constructor===Y&&this.b2PulleyJoint.apply(this,arguments)
}function ja(){
ja.b2PulleyJointDef.apply(this,arguments);
this.constructor===ja&&this.b2PulleyJointDef.apply(this,
arguments)
}function ia(){
ia.b2RevoluteJoint.apply(this,arguments);
this.constructor===ia&&this.b2RevoluteJoint.apply(this,arguments)
}function ha(){
ha.b2RevoluteJointDef.apply(this,arguments);
this.constructor===ha&&this.b2RevoluteJointDef.apply(this,arguments)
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
Box2D.Collision.b2ContactPoint=g;
Box2D.Collision.b2Distance=m;
Box2D.Collision.b2DistanceInput=l;
Box2D.Collision.b2DistanceOutput=j;
Box2D.Collision.b2DistanceProxy=r;
Box2D.Collision.b2DynamicTree=s;
Box2D.Collision.b2DynamicTreeBroadPhase=z;
Box2D.Collision.b2DynamicTreeNode=B;
Box2D.Collision.b2DynamicTreePair=A;
Box2D.Collision.b2Manifold=
G;
Box2D.Collision.b2ManifoldPoint=D;
Box2D.Collision.b2Point=x;
Box2D.Collision.b2RayCastInput=I;
Box2D.Collision.b2RayCastOutput=E;
Box2D.Collision.b2Segment=J;
Box2D.Collision.b2SeparationFunction=M;
Box2D.Collision.b2Simplex=R;
Box2D.Collision.b2SimplexCache=C;
Box2D.Collision.b2SimplexVertex=ba;
Box2D.Collision.b2TimeOfImpact=O;
Box2D.Collision.b2TOIInput=Q;
Box2D.Collision.b2WorldManifold=Z;
Box2D.Collision.ClipVertex=U;
Box2D.Collision.Features=u;
Box2D.Collision.Shapes.b2CircleShape=t;
Box2D.Collision.Shapes.b2EdgeChainDef=
H;
Box2D.Collision.Shapes.b2EdgeShape=F;
Box2D.Collision.Shapes.b2MassData=P;
Box2D.Collision.Shapes.b2PolygonShape=S;
Box2D.Collision.Shapes.b2Shape=N;
Box2D.Common.b2internal="Box2D.Common.b2internal";
Box2D.Common.b2Color=n;
Box2D.Common.b2Settings=q;
Box2D.Common.Math.b2Mat22=L;
Box2D.Common.Math.b2Mat33=y;
Box2D.Common.Math.b2Math=K;
Box2D.Common.Math.b2Sweep=oa;
Box2D.Common.Math.b2Transform=da;
Box2D.Common.Math.b2Vec2=va;
Box2D.Common.Math.b2Vec3=ka;
Box2D.Dynamics.b2Body=Ja;
Box2D.Dynamics.b2BodyDef=na;

Box2D.Dynamics.b2ContactFilter=Aa;
Box2D.Dynamics.b2ContactImpulse=X;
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
Box2D.Dynamics.Contacts.b2CircleContact=ca;
Box2D.Dynamics.Contacts.b2Contact=p;
Box2D.Dynamics.Contacts.b2ContactConstraint=
pb;
Box2D.Dynamics.Contacts.b2ContactConstraintPoint=Eb;
Box2D.Dynamics.Contacts.b2ContactEdge=Fb;
Box2D.Dynamics.Contacts.b2ContactFactory=qb;
Box2D.Dynamics.Contacts.b2ContactRegister=xa;
Box2D.Dynamics.Contacts.b2ContactResult=eb;
Box2D.Dynamics.Contacts.b2ContactSolver=aa;
Box2D.Dynamics.Contacts.b2EdgeAndCircleContact=hb;
Box2D.Dynamics.Contacts.b2NullContact=la;
Box2D.Dynamics.Contacts.b2PolyAndCircleContact=pa;
Box2D.Dynamics.Contacts.b2PolyAndEdgeContact=ib;
Box2D.Dynamics.Contacts.b2PolygonContact=
sb;
Box2D.Dynamics.Contacts.b2PositionSolverManifold=tb;
Box2D.Dynamics.Controllers.b2BuoyancyController=Ib;
Box2D.Dynamics.Controllers.b2ConstantAccelController=ub;
Box2D.Dynamics.Controllers.b2ConstantForceController=Ba;
Box2D.Dynamics.Controllers.b2Controller=fb;
Box2D.Dynamics.Controllers.b2ControllerEdge=vb;
Box2D.Dynamics.Controllers.b2GravityController=Ta;
Box2D.Dynamics.Controllers.b2TensorDampingController=Ua;
Box2D.Dynamics.Joints.b2DistanceJoint=Va;
Box2D.Dynamics.Joints.b2DistanceJointDef=Oa;
Box2D.Dynamics.Joints.b2FrictionJoint=
Wa;
Box2D.Dynamics.Joints.b2FrictionJointDef=Ya;
Box2D.Dynamics.Joints.b2GearJoint=Da;
Box2D.Dynamics.Joints.b2GearJointDef=ea;
Box2D.Dynamics.Joints.b2Jacobian=W;
Box2D.Dynamics.Joints.b2Joint=Qa;
Box2D.Dynamics.Joints.b2JointDef=jb;
Box2D.Dynamics.Joints.b2JointEdge=Na;
Box2D.Dynamics.Joints.b2LineJoint=Za;
Box2D.Dynamics.Joints.b2LineJointDef=gb;
Box2D.Dynamics.Joints.b2MouseJoint=Pa;
Box2D.Dynamics.Joints.b2MouseJointDef=ua;
Box2D.Dynamics.Joints.b2PrismaticJoint=Ea;
Box2D.Dynamics.Joints.b2PrismaticJointDef=
ta;
Box2D.Dynamics.Joints.b2PulleyJoint=Y;
Box2D.Dynamics.Joints.b2PulleyJointDef=ja;
Box2D.Dynamics.Joints.b2RevoluteJoint=ia;
Box2D.Dynamics.Joints.b2RevoluteJointDef=ha;
Box2D.Dynamics.Joints.b2WeldJoint=ya;
Box2D.Dynamics.Joints.b2WeldJointDef=Ra
})();
Box2D.postDefs=[];

(function(){
var b=Box2D.Collision.Shapes.b2CircleShape,c=Box2D.Collision.Shapes.b2PolygonShape,d=Box2D.Collision.Shapes.b2Shape,e=Box2D.Common.b2Settings,f=Box2D.Common.Math.b2Math,g=Box2D.Common.Math.b2Sweep,m=Box2D.Common.Math.b2Transform,l=Box2D.Common.Math.b2Vec2,j=Box2D.Collision.b2AABB,r=Box2D.Collision.b2Bound,s=Box2D.Collision.b2BoundValues,z=Box2D.Collision.b2Collision,B=Box2D.Collision.b2ContactID,A=Box2D.Collision.b2ContactPoint,G=Box2D.Collision.b2Distance,D=Box2D.Collision.b2DistanceInput,
x=Box2D.Collision.b2DistanceOutput,I=Box2D.Collision.b2DistanceProxy,E=Box2D.Collision.b2DynamicTree,J=Box2D.Collision.b2DynamicTreeBroadPhase,M=Box2D.Collision.b2DynamicTreeNode,R=Box2D.Collision.b2DynamicTreePair,C=Box2D.Collision.b2Manifold,ba=Box2D.Collision.b2ManifoldPoint,O=Box2D.Collision.b2Point,Q=Box2D.Collision.b2RayCastInput,Z=Box2D.Collision.b2RayCastOutput,U=Box2D.Collision.b2Segment,u=Box2D.Collision.b2SeparationFunction,t=Box2D.Collision.b2Simplex,H=Box2D.Collision.b2SimplexCache,F=
Box2D.Collision.b2SimplexVertex,P=Box2D.Collision.b2TimeOfImpact,S=Box2D.Collision.b2TOIInput,N=Box2D.Collision.b2WorldManifold,n=Box2D.Collision.ClipVertex,q=Box2D.Collision.Features,L=Box2D.Collision.IBroadPhase;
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
var d=-Number.MAX_VALUE,e=Number.MAX_VALUE,f=c.p1.x,n=c.p1.y,g=c.p2.x-c.p1.x,j=c.p2.y-c.p1.y,q=
Math.abs(j),l=b.normal,u=0,t=0,F=0;
if(Math.abs(g)<Number.MIN_VALUE){
if(f<this.lowerBound.x||this.upperBound.x<f)return!1
}else if(u=1/g,t=(this.lowerBound.x-f)*u,u*=this.upperBound.x-f,F=-1,t>u&&(F=t,t=u,u=F,F=1),t>d&&(l.x=F,l.y=0,d=t),e=Math.min(e,u),d>e)return!1;
if(q<Number.MIN_VALUE){
if(n<this.lowerBound.y||this.upperBound.y<n)return!1
}else if(u=1/j,t=(this.lowerBound.y-n)*u,u*=this.upperBound.y-n,F=-1,t>u&&(F=t,t=u,u=F,F=1),t>d&&(l.y=F,l.x=0,d=t),e=Math.min(e,u),d>e)return!1;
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
r.b2Bound=function(){

};
r.prototype.IsLower=function(){
return 0==(this.value&1)
};
r.prototype.IsUpper=function(){
return 1==(this.value&1)
};
r.prototype.Swap=function(b){
var c=this.value,d=this.proxy,e=this.stabbingCount;
this.value=b.value;
this.proxy=b.proxy;
this.stabbingCount=b.stabbingCount;
b.value=c;
b.proxy=d;
b.stabbingCount=e
};
s.b2BoundValues=function(){

};
s.prototype.b2BoundValues=function(){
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
var f,n=0;
f=c[0];
var g=f.v;
f=c[1];
var j=f.v,q=d.x*g.x+d.y*g.y-e;
f=d.x*j.x+d.y*j.y-e;
0>=q&&b[n++].Set(c[0]);
0>=f&&b[n++].Set(c[1]);
0>q*f&&(d=q/(q-f),f=b[n],f=f.v,f.x=g.x+d*(j.x-g.x),f.y=g.y+d*(j.y-g.y),f=b[n],f.id=(0<q?c[0]:c[1]).id,++n);
return n
};
z.EdgeSeparation=function(b,c,d,e,f){
void 0===d&&(d=0);
parseInt(b.m_vertexCount);
var n=b.m_vertices;
b=b.m_normals;

var g=parseInt(e.m_vertexCount),j=e.m_vertices,q,l;
q=c.R;
l=b[d];
b=q.col1.x*l.x+q.col2.x*l.y;
e=q.col1.y*l.x+q.col2.y*l.y;
q=f.R;
var u=q.col1.x*b+q.col1.y*e;
q=q.col2.x*b+q.col2.y*e;
for(var t=0,F=Number.MAX_VALUE,m=0;
m<g;
++m)l=j[m],l=l.x*u+l.y*q,l<F&&(F=l,t=m);
l=n[d];
q=c.R;
d=c.position.x+(q.col1.x*l.x+q.col2.x*l.y);
c=c.position.y+(q.col1.y*l.x+q.col2.y*l.y);
l=j[t];
q=f.R;
n=f.position.x+(q.col1.x*l.x+q.col2.x*l.y);
f=f.position.y+(q.col1.y*l.x+q.col2.y*l.y);
return(n-d)*b+(f-c)*e
};
z.FindMaxSeparation=function(b,
c,d,e,f){
var n=parseInt(c.m_vertexCount),g=c.m_normals,j,q;
q=f.R;
j=e.m_centroid;
var l=f.position.x+(q.col1.x*j.x+q.col2.x*j.y),u=f.position.y+(q.col1.y*j.x+q.col2.y*j.y);
q=d.R;
j=c.m_centroid;
l-=d.position.x+(q.col1.x*j.x+q.col2.x*j.y);
u-=d.position.y+(q.col1.y*j.x+q.col2.y*j.y);
q=l*d.R.col1.x+u*d.R.col1.y;
for(var u=l*d.R.col2.x+u*d.R.col2.y,l=0,t=-Number.MAX_VALUE,F=0;
F<n;
++F)j=g[F],j=j.x*q+j.y*u,j>t&&(t=j,l=F);
g=z.EdgeSeparation(c,d,l,e,f);
j=parseInt(0<=l-1?l-1:n-1);
q=z.EdgeSeparation(c,d,j,e,f);

var u=parseInt(l+1<n?l+1:0),t=z.EdgeSeparation(c,d,u,e,f),m=0,L=0;
if(q>g&&q>t)L=-1,F=j,m=q;
else if(t>g)L=1,F=u,m=t;
else return b[0]=l,g;
for(;
)if(l=-1==L?0<=F-1?F-1:n-1:F+1<n?F+1:0,g=z.EdgeSeparation(c,d,l,e,f),g>m)F=l,m=g;
else break;
b[0]=F;
return m
};
z.FindIncidentEdge=function(b,c,d,e,f,n){
void 0===e&&(e=0);
parseInt(c.m_vertexCount);
var g=c.m_normals,j=parseInt(f.m_vertexCount);
c=f.m_vertices;
f=f.m_normals;
var q;
q=d.R;
d=g[e];
var g=q.col1.x*d.x+q.col2.x*d.y,l=q.col1.y*d.x+q.col2.y*d.y;
q=n.R;
d=q.col1.x*
g+q.col1.y*l;
l=q.col2.x*g+q.col2.y*l;
g=d;
q=0;
for(var u=Number.MAX_VALUE,t=0;
t<j;
++t)d=f[t],d=g*d.x+l*d.y,d<u&&(u=d,q=t);
f=parseInt(q);
g=parseInt(f+1<j?f+1:0);
j=b[0];
d=c[f];
q=n.R;
j.v.x=n.position.x+(q.col1.x*d.x+q.col2.x*d.y);
j.v.y=n.position.y+(q.col1.y*d.x+q.col2.y*d.y);
j.id.features.referenceEdge=e;
j.id.features.incidentEdge=f;
j.id.features.incidentVertex=0;
j=b[1];
d=c[g];
q=n.R;
j.v.x=n.position.x+(q.col1.x*d.x+q.col2.x*d.y);
j.v.y=n.position.y+(q.col1.y*d.x+q.col2.y*d.y);
j.id.features.referenceEdge=
e;
j.id.features.incidentEdge=g;
j.id.features.incidentVertex=1
};
z.MakeClipPointVector=function(){
var b=new Vector(2);
b[0]=new n;
b[1]=new n;
return b
};
z.CollidePolygons=function(b,c,d,f,n){
var g;
b.m_pointCount=0;
var j=c.m_radius+f.m_radius;
z.s_edgeAO[0]=0;
var q=z.FindMaxSeparation(z.s_edgeAO,c,d,f,n);
g=z.s_edgeAO[0];
if(!(q>j)){
var l;
z.s_edgeBO[0]=0;
var u=z.FindMaxSeparation(z.s_edgeBO,f,n,c,d);
l=z.s_edgeBO[0];
if(!(u>j)){
var t=0,F=0;
u>0.98*q+0.001?(q=f,f=c,c=n,t=l,b.m_type=C.e_faceB,F=1):(q=c,c=d,d=n,
t=g,b.m_type=C.e_faceA,F=0);
g=z.s_incidentEdge;
z.FindIncidentEdge(g,q,c,t,f,d);
l=parseInt(q.m_vertexCount);
n=q.m_vertices;
var q=n[t],m;
m=t+1<l?n[parseInt(t+1)]:n[0];
t=z.s_localTangent;
t.Set(m.x-q.x,m.y-q.y);
t.Normalize();
n=z.s_localNormal;
n.x=t.y;
n.y=-t.x;
f=z.s_planePoint;
f.Set(0.5*(q.x+m.x),0.5*(q.y+m.y));
u=z.s_tangent;
l=c.R;
u.x=l.col1.x*t.x+l.col2.x*t.y;
u.y=l.col1.y*t.x+l.col2.y*t.y;
var L=z.s_tangent2;
L.x=-u.x;
L.y=-u.y;
t=z.s_normal;
t.x=u.y;
t.y=-u.x;
var x=z.s_v11,H=z.s_v12;
x.x=c.position.x+(l.col1.x*
q.x+l.col2.x*q.y);
x.y=c.position.y+(l.col1.y*q.x+l.col2.y*q.y);
H.x=c.position.x+(l.col1.x*m.x+l.col2.x*m.y);
H.y=c.position.y+(l.col1.y*m.x+l.col2.y*m.y);
c=t.x*x.x+t.y*x.y;
l=u.x*H.x+u.y*H.y+j;
m=z.s_clipPoints1;
q=z.s_clipPoints2;
H=z.ClipSegmentToLine(m,g,L,-u.x*x.x-u.y*x.y+j);
if(!(2>H)&&(H=z.ClipSegmentToLine(q,m,u,l),!(2>H))){
b.m_localPlaneNormal.SetV(n);
b.m_localPoint.SetV(f);
for(f=n=0;
f<e.b2_maxManifoldPoints;
++f)g=q[f],t.x*g.v.x+t.y*g.v.y-c<=j&&(u=b.m_points[n],l=d.R,L=g.v.x-d.position.x,x=g.v.y-
d.position.y,u.m_localPoint.x=L*l.col1.x+x*l.col1.y,u.m_localPoint.y=L*l.col2.x+x*l.col2.y,u.m_id.Set(g.id),u.m_id.features.flip=F,++n);
b.m_pointCount=n
}
}
}
};
z.CollideCircles=function(b,c,d,e,f){
b.m_pointCount=0;
var n,g;
n=d.R;
g=c.m_p;
var j=d.position.x+(n.col1.x*g.x+n.col2.x*g.y);
d=d.position.y+(n.col1.y*g.x+n.col2.y*g.y);
n=f.R;
g=e.m_p;
j=f.position.x+(n.col1.x*g.x+n.col2.x*g.y)-j;
f=f.position.y+(n.col1.y*g.x+n.col2.y*g.y)-d;
n=c.m_radius+e.m_radius;
j*j+f*f>n*n||(b.m_type=C.e_circles,b.m_localPoint.SetV(c.m_p),
b.m_localPlaneNormal.SetZero(),b.m_pointCount=1,b.m_points[0].m_localPoint.SetV(e.m_p),b.m_points[0].m_id.key=0)
};
z.CollidePolygonAndCircle=function(b,c,d,e,f){
var n=b.m_pointCount=0,g=0,j,q;
q=f.R;
j=e.m_p;
var l=f.position.y+(q.col1.y*j.x+q.col2.y*j.y),n=f.position.x+(q.col1.x*j.x+q.col2.x*j.y)-d.position.x,g=l-d.position.y;
q=d.R;
d=n*q.col1.x+g*q.col1.y;
q=n*q.col2.x+g*q.col2.y;
var u=0,l=-Number.MAX_VALUE;
f=c.m_radius+e.m_radius;
var t=parseInt(c.m_vertexCount),F=c.m_vertices;
c=c.m_normals;
for(var m=
0;
m<t;
++m){
j=F[m];
n=d-j.x;
g=q-j.y;
j=c[m];
n=j.x*n+j.y*g;
if(n>f)return;
n>l&&(l=n,u=m)
}n=parseInt(u);
g=parseInt(n+1<t?n+1:0);
j=F[n];
F=F[g];
if(l<Number.MIN_VALUE)b.m_pointCount=1,b.m_type=C.e_faceA,b.m_localPlaneNormal.SetV(c[u]),b.m_localPoint.x=0.5*(j.x+F.x),b.m_localPoint.y=0.5*(j.y+F.y);
else if(l=(d-F.x)*(j.x-F.x)+(q-F.y)*(j.y-F.y),0>=(d-j.x)*(F.x-j.x)+(q-j.y)*(F.y-j.y)){
if((d-j.x)*(d-j.x)+(q-j.y)*(q-j.y)>f*f)return;
b.m_pointCount=1;
b.m_type=C.e_faceA;
b.m_localPlaneNormal.x=d-j.x;
b.m_localPlaneNormal.y=
q-j.y;
b.m_localPlaneNormal.Normalize();
b.m_localPoint.SetV(j)
}else if(0>=l){
if((d-F.x)*(d-F.x)+(q-F.y)*(q-F.y)>f*f)return;
b.m_pointCount=1;
b.m_type=C.e_faceA;
b.m_localPlaneNormal.x=d-F.x;
b.m_localPlaneNormal.y=q-F.y;
b.m_localPlaneNormal.Normalize();
b.m_localPoint.SetV(F)
}else{
u=0.5*(j.x+F.x);
j=0.5*(j.y+F.y);
l=(d-u)*c[n].x+(q-j)*c[n].y;
if(l>f)return;
b.m_pointCount=1;
b.m_type=C.e_faceA;
b.m_localPlaneNormal.x=c[n].x;
b.m_localPlaneNormal.y=c[n].y;
b.m_localPlaneNormal.Normalize();
b.m_localPoint.Set(u,
j)
}b.m_points[0].m_localPoint.SetV(e.m_p);
b.m_points[0].m_id.key=0
};
z.TestOverlap=function(b,c){
var d=c.lowerBound,e=b.upperBound,f=d.x-e.x,n=d.y-e.y,d=b.lowerBound,e=c.upperBound,g=d.y-e.y;
return 0<f||0<n||0<d.x-e.x||0<g?!1:!0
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
this.features=new q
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
G.b2Distance=function(){

};
G.Distance=function(b,c,d){
++G.b2_gjkCalls;
var n=d.proxyA,g=d.proxyB,j=d.transformA,q=d.transformB,u=G.s_simplex;
u.ReadCache(c,n,j,g,q);
var t=u.m_vertices,F=G.s_saveA,m=G.s_saveB,L=0;
u.GetClosestPoint().LengthSquared();
for(var x=0,H,N=0;
20>
N;
){
L=u.m_count;
for(x=0;
x<L;
x++)F[x]=t[x].indexA,m[x]=t[x].indexB;
switch(u.m_count){
case 1:break;
case 2:u.Solve2();
break;
case 3:u.Solve3();
break;
default:e.b2Assert(!1)
}if(3==u.m_count)break;
H=u.GetClosestPoint();
H.LengthSquared();
x=u.GetSearchDirection();
if(x.LengthSquared()<Number.MIN_VALUE*Number.MIN_VALUE)break;
H=t[u.m_count];
H.indexA=n.GetSupport(f.MulTMV(j.R,x.GetNegative()));
H.wA=f.MulX(j,n.GetVertex(H.indexA));
H.indexB=g.GetSupport(f.MulTMV(q.R,x));
H.wB=f.MulX(q,g.GetVertex(H.indexB));
H.w=
f.SubtractVV(H.wB,H.wA);
++N;
++G.b2_gjkIters;
for(var P=!1,x=0;
x<L;
x++)if(H.indexA==F[x]&&H.indexB==m[x]){
P=!0;
break
}if(P)break;
++u.m_count
}G.b2_gjkMaxIters=f.Max(G.b2_gjkMaxIters,N);
u.GetWitnessPoints(b.pointA,b.pointB);
b.distance=f.SubtractVV(b.pointA,b.pointB).Length();
b.iterations=N;
u.WriteCache(c);
d.useRadii&&(c=n.m_radius,g=g.m_radius,b.distance>c+g&&b.distance>Number.MIN_VALUE?(b.distance-=c+g,d=f.SubtractVV(b.pointB,b.pointA),d.Normalize(),b.pointA.x+=c*d.x,b.pointA.y+=c*d.y,b.pointB.x-=g*d.x,
b.pointB.y-=g*d.y):(H=new l,H.x=0.5*(b.pointA.x+b.pointB.x),H.y=0.5*(b.pointA.y+b.pointB.y),b.pointA.x=b.pointB.x=H.x,b.pointA.y=b.pointB.y=H.y,b.distance=0))
};
Box2D.postDefs.push(function(){
Box2D.Collision.b2Distance.s_simplex=new t;
Box2D.Collision.b2Distance.s_saveA=new Vector_a2j_Number(3);
Box2D.Collision.b2Distance.s_saveB=new Vector_a2j_Number(3)
});
D.b2DistanceInput=function(){

};
x.b2DistanceOutput=function(){
this.pointA=new l;
this.pointB=new l
};
I.b2DistanceProxy=function(){

};
I.prototype.Set=
function(f){
switch(f.GetType()){
case d.e_circleShape:f=f instanceof b?f:null;
this.m_vertices=new Vector(1,!0);
this.m_vertices[0]=f.m_p;
this.m_count=1;
this.m_radius=f.m_radius;
break;
case d.e_polygonShape:f=f instanceof c?f:null;
this.m_vertices=f.m_vertices;
this.m_count=f.m_vertexCount;
this.m_radius=f.m_radius;
break;
default:e.b2Assert(!1)
}
};
I.prototype.GetSupport=function(b){
for(var c=0,d=this.m_vertices[0].x*b.x+this.m_vertices[0].y*b.y,e=1;
e<this.m_count;
++e){
var f=this.m_vertices[e].x*b.x+this.m_vertices[e].y*
b.y;
f>d&&(c=e,d=f)
}return c
};
I.prototype.GetSupportVertex=function(b){
for(var c=0,d=this.m_vertices[0].x*b.x+this.m_vertices[0].y*b.y,e=1;
e<this.m_count;
++e){
var f=this.m_vertices[e].x*b.x+this.m_vertices[e].y*b.y;
f>d&&(c=e,d=f)
}return this.m_vertices[c]
};
I.prototype.GetVertexCount=function(){
return this.m_count
};
I.prototype.GetVertex=function(b){
void 0===b&&(b=0);
e.b2Assert(0<=b&&b<this.m_count);
return this.m_vertices[b]
};
E.b2DynamicTree=function(){

};
E.prototype.b2DynamicTree=function(){
this.m_freeList=
this.m_root=null;
this.m_insertionCount=this.m_path=0
};
E.prototype.CreateProxy=function(b,c){
var d=this.AllocateNode(),f=e.b2_aabbExtension,n=e.b2_aabbExtension;
d.aabb.lowerBound.x=b.lowerBound.x-f;
d.aabb.lowerBound.y=b.lowerBound.y-n;
d.aabb.upperBound.x=b.upperBound.x+f;
d.aabb.upperBound.y=b.upperBound.y+n;
d.userData=c;
this.InsertLeaf(d);
return d
};
E.prototype.DestroyProxy=function(b){
this.RemoveLeaf(b);
this.FreeNode(b)
};
E.prototype.MoveProxy=function(b,c,d){
e.b2Assert(b.IsLeaf());
if(b.aabb.Contains(c))return!1;

this.RemoveLeaf(b);
var f=e.b2_aabbExtension+e.b2_aabbMultiplier*(0<d.x?d.x:-d.x);
d=e.b2_aabbExtension+e.b2_aabbMultiplier*(0<d.y?d.y:-d.y);
b.aabb.lowerBound.x=c.lowerBound.x-f;
b.aabb.lowerBound.y=c.lowerBound.y-d;
b.aabb.upperBound.x=c.upperBound.x+f;
b.aabb.upperBound.y=c.upperBound.y+d;
this.InsertLeaf(b);
return!0
};
E.prototype.Rebalance=function(b){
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
E.prototype.GetFatAABB=function(b){
return b.aabb
};
E.prototype.GetUserData=function(b){
return b.userData
};
E.prototype.Query=function(b,c){
if(null!=this.m_root){
var d=new Vector,e=0;
for(d[e++]=this.m_root;
0<e;
){
var f=d[--e];
if(f.aabb.TestOverlap(c))if(f.IsLeaf()){
if(!b(f))break
}else d[e++]=f.child1,d[e++]=f.child2
}
}
};
E.prototype.RayCast=function(b,c){
if(null!=this.m_root){
var d=c.p1,e=c.p2,n=f.SubtractVV(d,e);
n.Normalize();
var n=f.CrossFV(1,n),g=f.AbsV(n),q=c.maxFraction,
l=new j,u=0,t=0,u=d.x+q*(e.x-d.x),t=d.y+q*(e.y-d.y);
l.lowerBound.x=Math.min(d.x,u);
l.lowerBound.y=Math.min(d.y,t);
l.upperBound.x=Math.max(d.x,u);
l.upperBound.y=Math.max(d.y,t);
var F=new Vector,m=0;
for(F[m++]=this.m_root;
0<m;
)if(q=F[--m],!1!=q.aabb.TestOverlap(l)&&(u=q.aabb.GetCenter(),t=q.aabb.GetExtents(),!(0<Math.abs(n.x*(d.x-u.x)+n.y*(d.y-u.y))-g.x*t.x-g.y*t.y)))if(q.IsLeaf()){
u=new Q;
u.p1=c.p1;
u.p2=c.p2;
u.maxFraction=c.maxFraction;
q=b(u,q);
if(0==q)break;
0<q&&(u=d.x+q*(e.x-d.x),t=d.y+q*(e.y-d.y),
l.lowerBound.x=Math.min(d.x,u),l.lowerBound.y=Math.min(d.y,t),l.upperBound.x=Math.max(d.x,u),l.upperBound.y=Math.max(d.y,t))
}else F[m++]=q.child1,F[m++]=q.child2
}
};
E.prototype.AllocateNode=function(){
if(this.m_freeList){
var b=this.m_freeList;
this.m_freeList=b.parent;
b.parent=null;
b.child1=null;
b.child2=null;
return b
}return new M
};
E.prototype.FreeNode=function(b){
b.parent=this.m_freeList;
this.m_freeList=b
};
E.prototype.InsertLeaf=function(b){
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
E.prototype.RemoveLeaf=function(b){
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
J.b2DynamicTreeBroadPhase=function(){
this.m_tree=new E;
this.m_moveBuffer=new Vector;
this.m_pairBuffer=new Vector;
this.m_pairCount=0
};
J.prototype.CreateProxy=function(b,c){
var d=this.m_tree.CreateProxy(b,c);
++this.m_proxyCount;
this.BufferMove(d);
return d
};
J.prototype.DestroyProxy=function(b){
this.UnBufferMove(b);
--this.m_proxyCount;
this.m_tree.DestroyProxy(b)
};
J.prototype.MoveProxy=function(b,c,d){
this.m_tree.MoveProxy(b,c,d)&&this.BufferMove(b)
};

J.prototype.TestOverlap=function(b,c){
var d=this.m_tree.GetFatAABB(b),e=this.m_tree.GetFatAABB(c);
return d.TestOverlap(e)
};
J.prototype.GetUserData=function(b){
return this.m_tree.GetUserData(b)
};
J.prototype.GetFatAABB=function(b){
return this.m_tree.GetFatAABB(b)
};
J.prototype.GetProxyCount=function(){
return this.m_proxyCount
};
J.prototype.UpdatePairs=function(b){
for(var c=this,d=c.m_pairCount=0,e,d=0;
d<c.m_moveBuffer.length;
++d){
e=c.m_moveBuffer[d];
var f=c.m_tree.GetFatAABB(e);
c.m_tree.Query(function(b){
if(b==
e)return!0;
c.m_pairCount==c.m_pairBuffer.length&&(c.m_pairBuffer[c.m_pairCount]=new R);
var d=c.m_pairBuffer[c.m_pairCount];
d.proxyA=b<e?b:e;
d.proxyB=b>=e?b:e;
++c.m_pairCount;
return!0
},f)
}for(d=c.m_moveBuffer.length=0;
d<c.m_pairCount;
){
var f=c.m_pairBuffer[d],n=c.m_tree.GetUserData(f.proxyA),g=c.m_tree.GetUserData(f.proxyB);
b(n,g);
for(++d;
d<c.m_pairCount;
){
n=c.m_pairBuffer[d];
if(n.proxyA!=f.proxyA||n.proxyB!=f.proxyB)break;
++d
}
}
};
J.prototype.Query=function(b,c){
this.m_tree.Query(b,c)
};
J.prototype.RayCast=
function(b,c){
this.m_tree.RayCast(b,c)
};
J.prototype.Validate=function(){

};
J.prototype.Rebalance=function(b){
void 0===b&&(b=0);
this.m_tree.Rebalance(b)
};
J.prototype.BufferMove=function(b){
this.m_moveBuffer[this.m_moveBuffer.length]=b
};
J.prototype.UnBufferMove=function(b){
this.m_moveBuffer.splice(parseInt(this.m_moveBuffer.indexOf(b)),1)
};
J.prototype.ComparePairs=function(){
return 0
};
J.__implements={

};
J.__implements[L]=!0;
M.b2DynamicTreeNode=function(){
this.aabb=new j
};
M.prototype.IsLeaf=function(){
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
O.b2Point=function(){
this.p=new l
};
O.prototype.Support=function(){
return this.p
};

O.prototype.GetFirstVertex=function(){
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
U.b2Segment=function(){
this.p1=new l;
this.p2=new l
};
U.prototype.TestSegment=function(b,c,d,e){
void 0===e&&(e=0);
var f=d.p1,n=d.p2.x-f.x,g=d.p2.y-f.y;
d=this.p2.y-this.p1.y;
var j=-(this.p2.x-
this.p1.x),q=100*Number.MIN_VALUE,l=-(n*d+g*j);
if(l>q){
var u=f.x-this.p1.x,t=f.y-this.p1.y,f=u*d+t*j;
if(0<=f&&f<=e*l&&(e=-n*t+g*u,-q*l<=e&&e<=l*(1+q)))return f/=l,e=Math.sqrt(d*d+j*j),b[0]=f,c.Set(d/e,j/e),!0
}return!1
};
U.prototype.Extend=function(b){
this.ExtendForward(b);
this.ExtendBackward(b)
};
U.prototype.ExtendForward=function(b){
var c=this.p2.x-this.p1.x,d=this.p2.y-this.p1.y;
b=Math.min(0<c?(b.upperBound.x-this.p1.x)/c:0>c?(b.lowerBound.x-this.p1.x)/c:Number.POSITIVE_INFINITY,0<d?(b.upperBound.y-
this.p1.y)/d:0>d?(b.lowerBound.y-this.p1.y)/d:Number.POSITIVE_INFINITY);
this.p2.x=this.p1.x+c*b;
this.p2.y=this.p1.y+d*b
};
U.prototype.ExtendBackward=function(b){
var c=-this.p2.x+this.p1.x,d=-this.p2.y+this.p1.y;
b=Math.min(0<c?(b.upperBound.x-this.p2.x)/c:0>c?(b.lowerBound.x-this.p2.x)/c:Number.POSITIVE_INFINITY,0<d?(b.upperBound.y-this.p2.y)/d:0>d?(b.lowerBound.y-this.p2.y)/d:Number.POSITIVE_INFINITY);
this.p1.x=this.p2.x+c*b;
this.p1.y=this.p2.y+d*b
};
u.b2SeparationFunction=function(){
this.m_localPoint=
new l;
this.m_axis=new l
};
u.prototype.Initialize=function(b,c,d,n,g){
this.m_proxyA=c;
this.m_proxyB=n;
var j=parseInt(b.count);
e.b2Assert(0<j&&3>j);
var q,t,F,m,L=0,x=0;
1==j?(this.m_type=u.e_points,q=this.m_proxyA.GetVertex(b.indexA[0]),t=this.m_proxyB.GetVertex(b.indexB[0]),j=q,b=d.R,c=d.position.x+(b.col1.x*j.x+b.col2.x*j.y),n=d.position.y+(b.col1.y*j.x+b.col2.y*j.y),j=t,b=g.R,F=g.position.x+(b.col1.x*j.x+b.col2.x*j.y),m=g.position.y+(b.col1.y*j.x+b.col2.y*j.y),this.m_axis.x=F-c,this.m_axis.y=m-n,this.m_axis.Normalize()):
(b.indexB[0]==b.indexB[1]?(this.m_type=u.e_faceA,c=this.m_proxyA.GetVertex(b.indexA[0]),n=this.m_proxyA.GetVertex(b.indexA[1]),t=this.m_proxyB.GetVertex(b.indexB[0]),this.m_localPoint.x=0.5*(c.x+n.x),this.m_localPoint.y=0.5*(c.y+n.y),this.m_axis=f.CrossVF(f.SubtractVV(n,c),1),this.m_axis.Normalize(),j=this.m_axis,b=d.R,L=b.col1.x*j.x+b.col2.x*j.y,x=b.col1.y*j.x+b.col2.y*j.y,j=this.m_localPoint,b=d.R,c=d.position.x+(b.col1.x*j.x+b.col2.x*j.y),n=d.position.y+(b.col1.y*j.x+b.col2.y*j.y),j=t,b=g.R,F=
g.position.x+(b.col1.x*j.x+b.col2.x*j.y),m=g.position.y+(b.col1.y*j.x+b.col2.y*j.y),L=(F-c)*L+(m-n)*x):b.indexA[0]==b.indexA[0]?(this.m_type=u.e_faceB,F=this.m_proxyB.GetVertex(b.indexB[0]),m=this.m_proxyB.GetVertex(b.indexB[1]),q=this.m_proxyA.GetVertex(b.indexA[0]),this.m_localPoint.x=0.5*(F.x+m.x),this.m_localPoint.y=0.5*(F.y+m.y),this.m_axis=f.CrossVF(f.SubtractVV(m,F),1),this.m_axis.Normalize(),j=this.m_axis,b=g.R,L=b.col1.x*j.x+b.col2.x*j.y,x=b.col1.y*j.x+b.col2.y*j.y,j=this.m_localPoint,b=
g.R,F=g.position.x+(b.col1.x*j.x+b.col2.x*j.y),m=g.position.y+(b.col1.y*j.x+b.col2.y*j.y),j=q,b=d.R,c=d.position.x+(b.col1.x*j.x+b.col2.x*j.y),n=d.position.y+(b.col1.y*j.x+b.col2.y*j.y),L=(c-F)*L+(n-m)*x):(c=this.m_proxyA.GetVertex(b.indexA[0]),n=this.m_proxyA.GetVertex(b.indexA[1]),F=this.m_proxyB.GetVertex(b.indexB[0]),m=this.m_proxyB.GetVertex(b.indexB[1]),f.MulX(d,q),q=f.MulMV(d.R,f.SubtractVV(n,c)),f.MulX(g,t),L=f.MulMV(g.R,f.SubtractVV(m,F)),g=q.x*q.x+q.y*q.y,t=L.x*L.x+L.y*L.y,b=f.SubtractVV(L,
q),d=q.x*b.x+q.y*b.y,b=L.x*b.x+L.y*b.y,q=q.x*L.x+q.y*L.y,x=g*t-q*q,L=0,0!=x&&(L=f.Clamp((q*b-d*t)/x,0,1)),0>(q*L+b)/t&&(L=f.Clamp((q-d)/g,0,1)),q=new l,q.x=c.x+L*(n.x-c.x),q.y=c.y+L*(n.y-c.y),t=new l,t.x=F.x+L*(m.x-F.x),t.y=F.y+L*(m.y-F.y),0==L||1==L?(this.m_type=u.e_faceB,this.m_axis=f.CrossVF(f.SubtractVV(m,F),1),this.m_axis.Normalize(),this.m_localPoint=t):(this.m_type=u.e_faceA,this.m_axis=f.CrossVF(f.SubtractVV(n,c),1),this.m_localPoint=q)),0>L&&this.m_axis.NegativeSelf())
};
u.prototype.Evaluate=
function(b,c){
var d,n,g=0;
switch(this.m_type){
case u.e_points:return d=f.MulTMV(b.R,this.m_axis),n=f.MulTMV(c.R,this.m_axis.GetNegative()),d=this.m_proxyA.GetSupportVertex(d),n=this.m_proxyB.GetSupportVertex(n),d=f.MulX(b,d),n=f.MulX(c,n),(n.x-d.x)*this.m_axis.x+(n.y-d.y)*this.m_axis.y;
case u.e_faceA:return g=f.MulMV(b.R,this.m_axis),d=f.MulX(b,this.m_localPoint),n=f.MulTMV(c.R,g.GetNegative()),n=this.m_proxyB.GetSupportVertex(n),n=f.MulX(c,n),(n.x-d.x)*g.x+(n.y-d.y)*g.y;
case u.e_faceB:return g=f.MulMV(c.R,
this.m_axis),n=f.MulX(c,this.m_localPoint),d=f.MulTMV(b.R,g.GetNegative()),d=this.m_proxyA.GetSupportVertex(d),d=f.MulX(b,d),(d.x-n.x)*g.x+(d.y-n.y)*g.y;
default:return e.b2Assert(!1),0
}
};
Box2D.postDefs.push(function(){
Box2D.Collision.b2SeparationFunction.e_points=1;
Box2D.Collision.b2SeparationFunction.e_faceA=2;
Box2D.Collision.b2SeparationFunction.e_faceB=4
});
t.b2Simplex=function(){
this.m_v1=new F;
this.m_v2=new F;
this.m_v3=new F;
this.m_vertices=new Vector(3)
};
t.prototype.b2Simplex=function(){
this.m_vertices[0]=
this.m_v1;
this.m_vertices[1]=this.m_v2;
this.m_vertices[2]=this.m_v3
};
t.prototype.ReadCache=function(b,c,d,n,g){
e.b2Assert(0<=b.count&&3>=b.count);
var j,q;
this.m_count=b.count;
for(var l=this.m_vertices,u=0;
u<this.m_count;
u++){
var t=l[u];
t.indexA=b.indexA[u];
t.indexB=b.indexB[u];
j=c.GetVertex(t.indexA);
q=n.GetVertex(t.indexB);
t.wA=f.MulX(d,j);
t.wB=f.MulX(g,q);
t.w=f.SubtractVV(t.wB,t.wA);
t.a=0
}if(1<this.m_count&&(b=b.metric,j=this.GetMetric(),j<0.5*b||2*b<j||j<Number.MIN_VALUE))this.m_count=0;
0==this.m_count&&
(t=l[0],t.indexA=0,t.indexB=0,j=c.GetVertex(0),q=n.GetVertex(0),t.wA=f.MulX(d,j),t.wB=f.MulX(g,q),t.w=f.SubtractVV(t.wB,t.wA),this.m_count=1)
};
t.prototype.WriteCache=function(b){
b.metric=this.GetMetric();
b.count=Box2D.parseUInt(this.m_count);
for(var c=this.m_vertices,d=0;
d<this.m_count;
d++)b.indexA[d]=Box2D.parseUInt(c[d].indexA),b.indexB[d]=Box2D.parseUInt(c[d].indexB)
};
t.prototype.GetSearchDirection=function(){
switch(this.m_count){
case 1:return this.m_v1.w.GetNegative();
case 2:var b=f.SubtractVV(this.m_v2.w,
this.m_v1.w);
return 0<f.CrossVV(b,this.m_v1.w.GetNegative())?f.CrossFV(1,b):f.CrossVF(b,1);
default:return e.b2Assert(!1),new l
}
};
t.prototype.GetClosestPoint=function(){
switch(this.m_count){
case 0:return e.b2Assert(!1),new l;
case 1:return this.m_v1.w;
case 2:return new l(this.m_v1.a*this.m_v1.w.x+this.m_v2.a*this.m_v2.w.x,this.m_v1.a*this.m_v1.w.y+this.m_v2.a*this.m_v2.w.y);
default:return e.b2Assert(!1),new l
}
};
t.prototype.GetWitnessPoints=function(b,c){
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

t.prototype.GetMetric=function(){
switch(this.m_count){
case 0:return e.b2Assert(!1),0;
case 1:return 0;
case 2:return f.SubtractVV(this.m_v1.w,this.m_v2.w).Length();
case 3:return f.CrossVV(f.SubtractVV(this.m_v2.w,this.m_v1.w),f.SubtractVV(this.m_v3.w,this.m_v1.w));
default:return e.b2Assert(!1),0
}
};
t.prototype.Solve2=function(){
var b=this.m_v1.w,c=this.m_v2.w,d=f.SubtractVV(c,b),b=-(b.x*d.x+b.y*d.y);
0>=b?this.m_count=this.m_v1.a=1:(c=c.x*d.x+c.y*d.y,0>=c?(this.m_count=this.m_v2.a=1,this.m_v1.Set(this.m_v2)):
(d=1/(c+b),this.m_v1.a=c*d,this.m_v2.a=b*d,this.m_count=2))
};
t.prototype.Solve3=function(){
var b=this.m_v1.w,c=this.m_v2.w,d=this.m_v3.w,e=f.SubtractVV(c,b),n=f.Dot(b,e),g=f.Dot(c,e),n=-n,j=f.SubtractVV(d,b),q=f.Dot(b,j),l=f.Dot(d,j),q=-q,u=f.SubtractVV(d,c),t=f.Dot(c,u),u=f.Dot(d,u),t=-t,j=f.CrossVV(e,j),e=j*f.CrossVV(c,d),d=j*f.CrossVV(d,b),b=j*f.CrossVV(b,c);
0>=n&&0>=q?this.m_count=this.m_v1.a=1:0<g&&0<n&&0>=b?(l=1/(g+n),this.m_v1.a=g*l,this.m_v2.a=n*l,this.m_count=2):0<l&&0<q&&0>=d?(g=1/(l+q),
this.m_v1.a=l*g,this.m_v3.a=q*g,this.m_count=2,this.m_v2.Set(this.m_v3)):0>=g&&0>=t?(this.m_count=this.m_v2.a=1,this.m_v1.Set(this.m_v2)):0>=l&&0>=u?(this.m_count=this.m_v3.a=1,this.m_v1.Set(this.m_v3)):0<u&&0<t&&0>=e?(g=1/(u+t),this.m_v2.a=u*g,this.m_v3.a=t*g,this.m_count=2,this.m_v1.Set(this.m_v3)):(g=1/(e+d+b),this.m_v1.a=e*g,this.m_v2.a=d*g,this.m_v3.a=b*g,this.m_count=3)
};
H.b2SimplexCache=function(){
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
P.b2TimeOfImpact=function(){

};
P.TimeOfImpact=function(b){
++P.b2_toiCalls;
var c=b.proxyA,d=b.proxyB,n=b.sweepA,g=b.sweepB;
e.b2Assert(n.t0==g.t0);
e.b2Assert(1-n.t0>Number.MIN_VALUE);
var j=c.m_radius+d.m_radius;
b=b.tolerance;
var q=0,l=0,u=0;
P.s_cache.count=0;
for(P.s_distanceInput.useRadii=!1;
){
n.GetTransform(P.s_xfA,q);
g.GetTransform(P.s_xfB,q);
P.s_distanceInput.proxyA=
c;
P.s_distanceInput.proxyB=d;
P.s_distanceInput.transformA=P.s_xfA;
P.s_distanceInput.transformB=P.s_xfB;
G.Distance(P.s_distanceOutput,P.s_cache,P.s_distanceInput);
if(0>=P.s_distanceOutput.distance){
q=1;
break
}P.s_fcn.Initialize(P.s_cache,c,P.s_xfA,d,P.s_xfB);
var t=P.s_fcn.Evaluate(P.s_xfA,P.s_xfB);
if(0>=t){
q=1;
break
}0==l&&(u=t>j?f.Max(j-b,0.75*j):f.Max(t-b,0.02*j));
if(t-u<0.5*b){
if(0==l){
q=1;
break
}break
}var F=q,m=q,L=1;
n.GetTransform(P.s_xfA,L);
g.GetTransform(P.s_xfB,L);
var x=P.s_fcn.Evaluate(P.s_xfA,
P.s_xfB);
if(x>=u){
q=1;
break
}for(var H=0;
){
var N=0,N=H&1?m+(u-t)*(L-m)/(x-t):0.5*(m+L);
n.GetTransform(P.s_xfA,N);
g.GetTransform(P.s_xfB,N);
var S=P.s_fcn.Evaluate(P.s_xfA,P.s_xfB);
if(f.Abs(S-u)<0.025*b){
F=N;
break
}S>u?(m=N,t=S):(L=N,x=S);
++H;
++P.b2_toiRootIters;
if(50==H)break
}P.b2_toiMaxRootIters=f.Max(P.b2_toiMaxRootIters,H);
if(F<(1+100*Number.MIN_VALUE)*q)break;
q=F;
l++;
++P.b2_toiIters;
if(1E3==l)break
}P.b2_toiMaxIters=f.Max(P.b2_toiMaxIters,l);
return q
};
Box2D.postDefs.push(function(){
Box2D.Collision.b2TimeOfImpact.b2_toiCalls=
0;
Box2D.Collision.b2TimeOfImpact.b2_toiIters=0;
Box2D.Collision.b2TimeOfImpact.b2_toiMaxIters=0;
Box2D.Collision.b2TimeOfImpact.b2_toiRootIters=0;
Box2D.Collision.b2TimeOfImpact.b2_toiMaxRootIters=0;
Box2D.Collision.b2TimeOfImpact.s_cache=new H;
Box2D.Collision.b2TimeOfImpact.s_distanceInput=new D;
Box2D.Collision.b2TimeOfImpact.s_xfA=new m;
Box2D.Collision.b2TimeOfImpact.s_xfB=new m;
Box2D.Collision.b2TimeOfImpact.s_fcn=new u;
Box2D.Collision.b2TimeOfImpact.s_distanceOutput=new x
});
S.b2TOIInput=function(){
this.proxyA=
new I;
this.proxyB=new I;
this.sweepA=new g;
this.sweepB=new g
};
N.b2WorldManifold=function(){
this.m_normal=new l
};
N.prototype.b2WorldManifold=function(){
this.m_points=new Vector(e.b2_maxManifoldPoints);
for(var b=0;
b<e.b2_maxManifoldPoints;
b++)this.m_points[b]=new l
};
N.prototype.Initialize=function(b,c,d,e,f){
void 0===d&&(d=0);
void 0===f&&(f=0);
if(0!=b.m_pointCount){
var n=0,g,j,q=0,l=0,u=0,t=0,F=0;
switch(b.m_type){
case C.e_circles:j=c.R;
g=b.m_localPoint;
n=c.position.x+j.col1.x*g.x+j.col2.x*g.y;
c=c.position.y+
j.col1.y*g.x+j.col2.y*g.y;
j=e.R;
g=b.m_points[0].m_localPoint;
b=e.position.x+j.col1.x*g.x+j.col2.x*g.y;
e=e.position.y+j.col1.y*g.x+j.col2.y*g.y;
g=b-n;
j=e-c;
q=g*g+j*j;
q>Number.MIN_VALUE*Number.MIN_VALUE?(q=Math.sqrt(q),this.m_normal.x=g/q,this.m_normal.y=j/q):(this.m_normal.x=1,this.m_normal.y=0);
g=c+d*this.m_normal.y;
e-=f*this.m_normal.y;
this.m_points[0].x=0.5*(n+d*this.m_normal.x+(b-f*this.m_normal.x));
this.m_points[0].y=0.5*(g+e);
break;
case C.e_faceA:j=c.R;
g=b.m_localPlaneNormal;
q=j.col1.x*g.x+j.col2.x*
g.y;
l=j.col1.y*g.x+j.col2.y*g.y;
j=c.R;
g=b.m_localPoint;
u=c.position.x+j.col1.x*g.x+j.col2.x*g.y;
t=c.position.y+j.col1.y*g.x+j.col2.y*g.y;
this.m_normal.x=q;
this.m_normal.y=l;
for(n=0;
n<b.m_pointCount;
n++)j=e.R,g=b.m_points[n].m_localPoint,F=e.position.x+j.col1.x*g.x+j.col2.x*g.y,g=e.position.y+j.col1.y*g.x+j.col2.y*g.y,this.m_points[n].x=F+0.5*(d-(F-u)*q-(g-t)*l-f)*q,this.m_points[n].y=g+0.5*(d-(F-u)*q-(g-t)*l-f)*l;
break;
case C.e_faceB:j=e.R;
g=b.m_localPlaneNormal;
q=j.col1.x*g.x+j.col2.x*g.y;
l=j.col1.y*
g.x+j.col2.y*g.y;
j=e.R;
g=b.m_localPoint;
u=e.position.x+j.col1.x*g.x+j.col2.x*g.y;
t=e.position.y+j.col1.y*g.x+j.col2.y*g.y;
this.m_normal.x=-q;
this.m_normal.y=-l;
for(n=0;
n<b.m_pointCount;
n++)j=c.R,g=b.m_points[n].m_localPoint,F=c.position.x+j.col1.x*g.x+j.col2.x*g.y,g=c.position.y+j.col1.y*g.x+j.col2.y*g.y,this.m_points[n].x=F+0.5*(f-(F-u)*q-(g-t)*l-d)*q,this.m_points[n].y=g+0.5*(f-(F-u)*q-(g-t)*l-d)*l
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
var b=Box2D.Common.b2Settings,c=Box2D.Collision.Shapes.b2CircleShape,d=Box2D.Collision.Shapes.b2EdgeChainDef,e=Box2D.Collision.Shapes.b2EdgeShape,f=Box2D.Collision.Shapes.b2MassData,g=Box2D.Collision.Shapes.b2PolygonShape,m=Box2D.Collision.Shapes.b2Shape,l=Box2D.Common.Math.b2Mat22,j=Box2D.Common.Math.b2Math,r=Box2D.Common.Math.b2Transform,s=Box2D.Common.Math.b2Vec2,z=Box2D.Collision.b2Distance,B=Box2D.Collision.b2DistanceInput,A=Box2D.Collision.b2DistanceOutput,G=Box2D.Collision.b2DistanceProxy,
D=Box2D.Collision.b2SimplexCache;
Box2D.inherit(c,Box2D.Collision.Shapes.b2Shape);
c.prototype.__super=Box2D.Collision.Shapes.b2Shape.prototype;
c.b2CircleShape=function(){
Box2D.Collision.Shapes.b2Shape.b2Shape.apply(this,arguments);
this.m_p=new s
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
var e=c.p2.x-c.p1.x,g=c.p2.y-c.p1.y,j=f*e+d*g,l=e*e+g*g,m=j*j-l*(f*f+d*d-this.m_radius*this.m_radius);
if(0>m||l<Number.MIN_VALUE)return!1;
j=-(j+Math.sqrt(m));
return 0<=j&&j<=c.maxFraction*
l?(j/=l,b.fraction=j,b.normal.x=f+j*e,b.normal.y=d+j*g,b.normal.Normalize(),!0):!1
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
this.s_supportVec=new s;
this.m_v1=new s;
this.m_v2=new s;
this.m_coreV1=new s;
this.m_coreV2=new s;
this.m_normal=new s;
this.m_direction=new s;
this.m_cornerDir1=new s;
this.m_cornerDir2=new s
};
e.prototype.TestPoint=function(){
return!1
};
e.prototype.RayCast=function(b,c,d){
var e,f=c.p2.x-c.p1.x,g=c.p2.y-c.p1.y;
e=d.R;
var j=d.position.x+(e.col1.x*this.m_v1.x+e.col2.x*this.m_v1.y),
l=d.position.y+(e.col1.y*this.m_v1.x+e.col2.y*this.m_v1.y),m=d.position.y+(e.col1.y*this.m_v2.x+e.col2.y*this.m_v2.y)-l;
d=-(d.position.x+(e.col1.x*this.m_v2.x+e.col2.x*this.m_v2.y)-j);
e=100*Number.MIN_VALUE;
var r=-(f*m+g*d);
if(r>e){
var j=c.p1.x-j,s=c.p1.y-l,l=j*m+s*d;
if(0<=l&&l<=c.maxFraction*r&&(c=-f*s+g*j,-e*r<=c&&c<=r*(1+e)))return b.fraction=l/r,c=Math.sqrt(m*m+d*d),b.normal.x=m/c,b.normal.y=d/c,!0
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
new s(b.x*c,b.y*c),g=j.MulX(d,this.m_v1);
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
return new s(b.position.x+(c.col1.x*this.m_coreV1.x+c.col2.x*this.m_coreV1.y),b.position.y+(c.col1.y*this.m_coreV1.x+c.col2.y*this.m_coreV1.y))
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
this.center=new s(0,0);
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
b=new r;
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
for(var e=c.x-b.position.x,f=c.y-b.position.y,g=e*d.col1.x+f*d.col1.y,j=e*d.col2.x+f*d.col2.y,l=0;
l<this.m_vertexCount;
++l)if(d=this.m_vertices[l],e=g-d.x,f=j-d.y,d=this.m_normals[l],0<d.x*e+d.y*f)return!1;

return!0
};
g.prototype.RayCast=function(b,c,d){
var e=0,f=c.maxFraction,g=0,j=0,l,m,g=c.p1.x-d.position.x,j=c.p1.y-d.position.y;
l=d.R;
var r=g*l.col1.x+j*l.col1.y,s=g*l.col2.x+j*l.col2.y,g=c.p2.x-d.position.x,j=c.p2.y-d.position.y;
l=d.R;
c=g*l.col1.x+j*l.col1.y-r;
l=g*l.col2.x+j*l.col2.y-s;
for(var z=-1,u=0;
u<this.m_vertexCount;
++u){
m=this.m_vertices[u];
g=m.x-r;
j=m.y-s;
m=this.m_normals[u];
g=m.x*g+m.y*j;
j=m.x*c+m.y*l;
if(0==j){
if(0>g)return!1
}else 0>j&&g<e*j?(e=g/j,z=u):0<j&&g<f*j&&(f=g/j);
if(f<e-Number.MIN_VALUE)return!1
}return 0<=
z?(b.fraction=e,l=d.R,m=this.m_normals[z],b.normal.x=l.col1.x*m.x+l.col2.x*m.y,b.normal.y=l.col1.y*m.x+l.col2.y*m.y,!0):!1
};
g.prototype.ComputeAABB=function(b,c){
for(var d=c.R,e=this.m_vertices[0],f=c.position.x+(d.col1.x*e.x+d.col2.x*e.y),g=c.position.y+(d.col1.y*e.x+d.col2.y*e.y),j=f,l=g,m=1;
m<this.m_vertexCount;
++m)var e=this.m_vertices[m],r=c.position.x+(d.col1.x*e.x+d.col2.x*e.y),e=c.position.y+(d.col1.y*e.x+d.col2.y*e.y),f=f<r?f:r,g=g<e?g:e,j=j>r?j:r,l=l>e?l:e;
b.lowerBound.x=f-this.m_radius;

b.lowerBound.y=g-this.m_radius;
b.upperBound.x=j+this.m_radius;
b.upperBound.y=l+this.m_radius
};
g.prototype.ComputeMass=function(b,c){
void 0===c&&(c=0);
if(2==this.m_vertexCount)b.center.x=0.5*(this.m_vertices[0].x+this.m_vertices[1].x),b.center.y=0.5*(this.m_vertices[0].y+this.m_vertices[1].y),b.mass=0,b.I=0;
else{
for(var d=0,e=0,f=0,g=0,j=1/3,l=0;
l<this.m_vertexCount;
++l)var m=this.m_vertices[l],r=l+1<this.m_vertexCount?this.m_vertices[parseInt(l+1)]:this.m_vertices[0],s=m.x-0,z=m.y-0,u=r.x-0,t=r.y-
0,H=s*t-z*u,F=0.5*H,f=f+F,d=d+F*j*(0+m.x+r.x),e=e+F*j*(0+m.y+r.y),m=s,g=g+H*(j*(0.25*(m*m+u*m+u*u)+(0*m+0*u))+0+(j*(0.25*(z*z+t*z+t*t)+(0*z+0*t))+0));
b.mass=c*f;
b.center.Set(d*(1/f),e*(1/f));
b.I=c*g
}
};
g.prototype.ComputeSubmergedArea=function(b,c,d,e){
void 0===c&&(c=0);
var g=j.MulTMV(d.R,b),l=c-j.Dot(b,d.position),m=new Vector_a2j_Number,r=0,z=-1;
c=-1;
var B=!1;
for(b=b=0;
b<this.m_vertexCount;
++b){
m[b]=j.Dot(g,this.m_vertices[b])-l;
var A=m[b]<-Number.MIN_VALUE;
0<b&&(A?B||(z=b-1,r++):B&&(c=b-1,r++));

B=A
}switch(r){
case 0:return B?(b=new f,this.ComputeMass(b,1),e.SetV(j.MulX(d,b.center)),b.mass):0;
case 1:-1==z?z=this.m_vertexCount-1:c=this.m_vertexCount-1
}b=parseInt((z+1)%this.m_vertexCount);
g=parseInt((c+1)%this.m_vertexCount);
l=(0-m[z])/(m[b]-m[z]);
m=(0-m[c])/(m[g]-m[c]);
z=new s(this.m_vertices[z].x*(1-l)+this.m_vertices[b].x*l,this.m_vertices[z].y*(1-l)+this.m_vertices[b].y*l);
c=new s(this.m_vertices[c].x*(1-m)+this.m_vertices[g].x*m,this.m_vertices[c].y*(1-m)+this.m_vertices[g].y*m);
m=0;
l=
new s;
for(r=this.m_vertices[b];
b!=g;
)b=(b+1)%this.m_vertexCount,B=b==g?c:this.m_vertices[b],A=0.5*((r.x-z.x)*(B.y-z.y)-(r.y-z.y)*(B.x-z.x)),m+=A,l.x+=A*(z.x+r.x+B.x)/3,l.y+=A*(z.y+r.y+B.y)/3,r=B;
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
new s;
this.m_vertices=new Vector;
this.m_normals=new Vector
};
g.prototype.Reserve=function(b){
void 0===b&&(b=0);
for(var c=parseInt(this.m_vertices.length);
c<b;
c++)this.m_vertices[c]=new s,this.m_normals[c]=new s
};
g.ComputeCentroid=function(b,c){
void 0===c&&(c=0);
for(var d=new s,e=0,f=1/3,g=0;
g<c;
++g){
var j=b[g],l=g+1<c?b[parseInt(g+1)]:b[0],m=0.5*((j.x-0)*(l.y-0)-(j.y-0)*(l.x-0)),e=e+m;
d.x+=m*f*(0+j.x+l.x);
d.y+=m*f*(0+j.y+l.y)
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
for(var g=f[parseInt(e-1)],j=f[e].x-g.x,l=f[e].y-g.y,m=Math.sqrt(j*j+l*l),j=j/m,l=l/m,r=-l,s=j,z=m=Number.MAX_VALUE,u=-Number.MAX_VALUE,t=-Number.MAX_VALUE,H=0;
H<d;
++H){
var F=f[H].x-g.x,P=f[H].y-g.y,S=j*F+l*P,F=r*F+s*P;
S<m&&(m=S);
F<z&&(z=F);
S>u&&(u=S);
F>t&&(t=F)
}H=(u-m)*(t-z);
H<0.95*c&&(c=H,b.R.col1.x=j,b.R.col1.y=l,b.R.col2.x=r,b.R.col2.y=s,j=0.5*(m+u),l=0.5*(z+t),r=b.R,b.center.x=g.x+(r.col1.x*
j+r.col2.x*l),b.center.y=g.y+(r.col1.y*j+r.col2.y*l),b.extents.x=0.5*(u-m),b.extents.y=0.5*(t-z))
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
f.proxyA=new G;
f.proxyA.Set(b);
f.proxyB=new G;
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
var e=this.col1.x,f=this.col2.x,g=this.col1.y,m=this.col2.y,G=e*m-f*g;
0!=G&&(G=1/G);

b.x=G*(m*c-f*d);
b.y=G*(e*d-g*c);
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
var e=this.col1.x,f=this.col2.x,g=this.col1.y,m=this.col2.y,G=e*m-f*g;
0!=G&&(G=1/G);
b.x=G*(m*c-f*d);
b.y=G*(e*d-g*c);
return b
};
c.prototype.Solve33=function(b,c,d,e){
void 0===c&&(c=0);
void 0===d&&(d=0);
void 0===e&&(e=0);
var f=this.col1.x,
g=this.col1.y,m=this.col1.z,G=this.col2.x,D=this.col2.y,x=this.col2.z,I=this.col3.x,E=this.col3.y,J=this.col3.z,M=f*(D*J-x*E)+g*(x*I-G*J)+m*(G*E-D*I);
0!=M&&(M=1/M);
b.x=M*(c*(D*J-x*E)+d*(x*I-G*J)+e*(G*E-D*I));
b.y=M*(f*(d*J-e*E)+g*(e*I-c*J)+m*(c*E-d*I));
b.z=M*(f*(D*e-x*d)+g*(x*c-G*e)+m*(G*d-D*c));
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
var b=Box2D.Common.Math.b2Math,c=Box2D.Common.Math.b2Sweep,d=Box2D.Common.Math.b2Transform,e=Box2D.Common.Math.b2Vec2,f=Box2D.Common.b2Color,g=Box2D.Common.b2Settings,m=Box2D.Collision.b2AABB,l=Box2D.Collision.b2ContactPoint,j=Box2D.Collision.b2DynamicTreeBroadPhase,r=Box2D.Collision.b2RayCastInput,s=Box2D.Collision.b2RayCastOutput,z=Box2D.Collision.Shapes.b2CircleShape,B=Box2D.Collision.Shapes.b2EdgeShape,A=Box2D.Collision.Shapes.b2MassData,G=Box2D.Collision.Shapes.b2PolygonShape,D=Box2D.Collision.Shapes.b2Shape,
x=Box2D.Dynamics.b2Body,I=Box2D.Dynamics.b2BodyDef,E=Box2D.Dynamics.b2ContactFilter,J=Box2D.Dynamics.b2ContactImpulse,M=Box2D.Dynamics.b2ContactListener,R=Box2D.Dynamics.b2ContactManager,C=Box2D.Dynamics.b2DebugDraw,ba=Box2D.Dynamics.b2DestructionListener,O=Box2D.Dynamics.b2FilterData,Q=Box2D.Dynamics.b2Fixture,Z=Box2D.Dynamics.b2FixtureDef,U=Box2D.Dynamics.b2Island,u=Box2D.Dynamics.b2TimeStep,t=Box2D.Dynamics.b2World,H=Box2D.Dynamics.Contacts.b2Contact,F=Box2D.Dynamics.Contacts.b2ContactFactory,
P=Box2D.Dynamics.Contacts.b2ContactSolver,S=Box2D.Dynamics.Joints.b2Joint,N=Box2D.Dynamics.Joints.b2PulleyJoint;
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
var u=0<b.Dot(c.GetDirectionVector(),d.GetNormalVector());
c.SetNextEdge(d,e,j,u);
d.SetPrevEdge(c,e,j,u);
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
t.e_newFixture;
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
var b=new I;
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
g=this.m_world.CreateBody(this.GetDefinition()),j,u=this.m_fixtureList;
u;
)if(c(u)){
var t=u.m_next;
j?j.m_next=t:this.m_fixtureList=t;
this.m_fixtureCount--;
u.m_next=g.m_fixtureList;
g.m_fixtureList=u;
g.m_fixtureCount++;
u.m_body=g;
u=t
}else j=u,u=u.m_next;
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
I.b2BodyDef=function(){
this.position=
new e;
this.linearVelocity=new e
};
I.prototype.b2BodyDef=function(){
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
E.b2ContactFilter=function(){

};
E.prototype.ShouldCollide=function(b,c){
var d=b.GetFilterData(),e=c.GetFilterData();
return d.groupIndex==e.groupIndex&&0!=d.groupIndex?
0<d.groupIndex:0!=(d.maskBits&e.categoryBits)&&0!=(d.categoryBits&e.maskBits)
};
E.prototype.RayCollide=function(b,c){
return!b?!0:this.ShouldCollide(b instanceof Q?b:null,c)
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.b2ContactFilter.b2_defaultFilter=new E
});
J.b2ContactImpulse=function(){
this.normalImpulses=new Vector_a2j_Number(g.b2_maxManifoldPoints);
this.tangentImpulses=new Vector_a2j_Number(g.b2_maxManifoldPoints)
};
M.b2ContactListener=function(){

};
M.prototype.BeginContact=function(){

};
M.prototype.EndContact=
function(){

};
M.prototype.PreSolve=function(){

};
M.prototype.PostSolve=function(){

};
Box2D.postDefs.push(function(){
Box2D.Dynamics.b2ContactListener.b2_defaultListener=new M
});
R.b2ContactManager=function(){

};
R.prototype.b2ContactManager=function(){
this.m_world=null;
this.m_contactCount=0;
this.m_contactFilter=E.b2_defaultFilter;
this.m_contactListener=M.b2_defaultListener;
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
var u=j.contact.GetFixtureA(),t=j.contact.GetFixtureB();
if(u==d&&t==e||u==e&&t==d)return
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
if(b.m_flags&H.e_filterFlag){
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
}b.m_flags&=~H.e_filterFlag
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
O.b2FilterData=function(){
this.categoryBits=1;
this.maskBits=65535;
this.groupIndex=0
};
O.prototype.Copy=function(){
var b=new O;
b.categoryBits=this.categoryBits;
b.maskBits=this.maskBits;
b.groupIndex=this.groupIndex;
return b
};
Q.b2Fixture=function(){
this.m_filter=new O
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
this.filter=new O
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
U.b2Island=function(){

};
U.prototype.b2Island=function(){
this.m_bodies=new Vector;
this.m_contacts=new Vector;
this.m_joints=new Vector
};
U.prototype.Initialize=function(b,c,d,e,f,g){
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
U.prototype.Clear=function(){
this.m_jointCount=this.m_contactCount=this.m_bodyCount=0
};
U.prototype.Solve=function(c,d,e){
for(var f=0,j=0,u,f=0;
f<this.m_bodyCount;
++f)j=this.m_bodies[f],j.GetType()==x.b2_dynamicBody&&(j.m_linearVelocity.x+=c.dt*(d.x+
j.m_invMass*j.m_force.x),j.m_linearVelocity.y+=c.dt*(d.y+j.m_invMass*j.m_force.y),j.m_angularVelocity+=c.dt*j.m_invI*j.m_torque,j.m_linearVelocity.Multiply(b.Clamp(1-c.dt*j.m_linearDamping,0,1)),j.m_angularVelocity*=b.Clamp(1-c.dt*j.m_angularDamping,0,1));
this.m_contactSolver.Initialize(c,this.m_contacts,this.m_contactCount,this.m_allocator);
d=this.m_contactSolver;
d.InitVelocityConstraints(c);
for(f=0;
f<this.m_jointCount;
++f)u=this.m_joints[f],u.InitVelocityConstraints(c);
for(f=0;
f<c.velocityIterations;
++f){
for(j=
0;
j<this.m_jointCount;
++j)u=this.m_joints[j],u.SolveVelocityConstraints(c);
d.SolveVelocityConstraints()
}for(f=0;
f<this.m_jointCount;
++f)u=this.m_joints[f],u.FinalizeVelocityConstraints();
d.FinalizeVelocityConstraints();
for(f=0;
f<this.m_bodyCount;
++f)if(j=this.m_bodies[f],j.GetType()!=x.b2_staticBody){
var t=c.dt*j.m_linearVelocity.x,l=c.dt*j.m_linearVelocity.y;
t*t+l*l>g.b2_maxTranslationSquared&&(j.m_linearVelocity.Normalize(),j.m_linearVelocity.x*=g.b2_maxTranslation*c.inv_dt,j.m_linearVelocity.y*=
g.b2_maxTranslation*c.inv_dt);
t=c.dt*j.m_angularVelocity;
t*t>g.b2_maxRotationSquared&&(j.m_angularVelocity=0>j.m_angularVelocity?-g.b2_maxRotation*c.inv_dt:g.b2_maxRotation*c.inv_dt);
j.m_sweep.c0.SetV(j.m_sweep.c);
j.m_sweep.a0=j.m_sweep.a;
j.m_sweep.c.x+=c.dt*j.m_linearVelocity.x;
j.m_sweep.c.y+=c.dt*j.m_linearVelocity.y;
j.m_sweep.a+=c.dt*j.m_angularVelocity;
j.SynchronizeTransform()
}for(f=0;
f<c.positionIterations;
++f){
t=d.SolvePositionConstraints(g.b2_contactBaumgarte);
l=!0;
for(j=0;
j<this.m_jointCount;
++j)u=
this.m_joints[j],u=u.SolvePositionConstraints(g.b2_contactBaumgarte),l=l&&u;
if(t&&l)break
}this.Report(d.m_constraints);
if(e){
e=Number.MAX_VALUE;
d=g.b2_linearSleepTolerance*g.b2_linearSleepTolerance;
t=g.b2_angularSleepTolerance*g.b2_angularSleepTolerance;
for(f=0;
f<this.m_bodyCount;
++f)j=this.m_bodies[f],j.GetType()!=x.b2_staticBody&&(0==(j.m_flags&x.e_allowSleepFlag)&&(e=j.m_sleepTime=0),0==(j.m_flags&x.e_allowSleepFlag)||j.m_angularVelocity*j.m_angularVelocity>t||b.Dot(j.m_linearVelocity,j.m_linearVelocity)>
d?e=j.m_sleepTime=0:(j.m_sleepTime+=c.dt,e=b.Min(e,j.m_sleepTime)));
if(e>=g.b2_timeToSleep)for(f=0;
f<this.m_bodyCount;
++f)j=this.m_bodies[f],j.SetAwake(!1)
}
};
U.prototype.SolveTOI=function(b){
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
++d)var u=this.m_joints[d].SolvePositionConstraints(g.b2_contactBaumgarte),j=j&&u;
if(f&&j)break
}this.Report(e.m_constraints)
};
U.prototype.Report=function(b){
if(null!=this.m_listener)for(var c=0;
c<this.m_contactCount;
++c){
for(var d=this.m_contacts[c],
e=b[c],f=0;
f<e.pointCount;
++f)U.s_impulse.normalImpulses[f]=e.points[f].normalImpulse,U.s_impulse.tangentImpulses[f]=e.points[f].tangentImpulse;
this.m_listener.PostSolve(d,U.s_impulse)
}
};
U.prototype.AddBody=function(b){
b.m_islandIndex=this.m_bodyCount;
this.m_bodies[this.m_bodyCount++]=b
};
U.prototype.AddContact=function(b){
this.m_contacts[this.m_contactCount++]=b
};
U.prototype.AddJoint=function(b){
this.m_joints[this.m_jointCount++]=b
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.b2Island.s_impulse=
new J
});
u.b2TimeStep=function(){

};
u.prototype.Set=function(b){
this.dt=b.dt;
this.inv_dt=b.inv_dt;
this.positionIterations=b.positionIterations;
this.velocityIterations=b.velocityIterations;
this.warmStarting=b.warmStarting
};
t.b2World=function(){
this.s_stack=new Vector;
this.m_contactManager=new R;
this.m_contactSolver=new P;
this.m_island=new U
};
t.prototype.b2World=function(b,c){
this.m_controllerList=this.m_jointList=this.m_contactList=this.m_bodyList=this.m_debugDraw=this.m_destructionListener=null;
this.m_controllerCount=
this.m_jointCount=this.m_contactCount=this.m_bodyCount=0;
t.m_warmStarting=!0;
t.m_continuousPhysics=!0;
this.m_allowSleep=c;
this.m_gravity=b;
this.m_inv_dt0=0;
this.m_contactManager.m_world=this;
this.m_groundBody=this.CreateBody(new I)
};
t.prototype.SetDestructionListener=function(b){
this.m_destructionListener=b
};
t.prototype.SetContactFilter=function(b){
this.m_contactManager.m_contactFilter=b
};
t.prototype.SetContactListener=function(b){
this.m_contactManager.m_contactListener=b
};
t.prototype.SetDebugDraw=
function(b){
this.m_debugDraw=b
};
t.prototype.SetBroadPhase=function(b){
var c=this.m_contactManager.m_broadPhase;
this.m_contactManager.m_broadPhase=b;
for(var d=this.m_bodyList;
d;
d=d.m_next)for(var e=d.m_fixtureList;
e;
e=e.m_next)e.m_proxy=b.CreateProxy(c.GetFatAABB(e.m_proxy),e)
};
t.prototype.Validate=function(){
this.m_contactManager.m_broadPhase.Validate()
};
t.prototype.GetProxyCount=function(){
return this.m_contactManager.m_broadPhase.GetProxyCount()
};
t.prototype.CreateBody=function(b){
if(!0==this.IsLocked())return null;

b=new x(b,this);
b.m_prev=null;
if(b.m_next=this.m_bodyList)this.m_bodyList.m_prev=b;
this.m_bodyList=b;
++this.m_bodyCount;
return b
};
t.prototype.DestroyBody=function(b){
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
t.prototype.CreateJoint=function(b){
var c=S.Create(b,null);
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

t.prototype.DestroyJoint=function(b){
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
S.Destroy(b,null);
--this.m_jointCount;
if(!1==c)for(b=e.GetContactList();
b;
)b.other==d&&b.contact.FlagForFiltering(),b=b.next
};
t.prototype.AddController=function(b){
b.m_next=this.m_controllerList;
b.m_prev=null;
this.m_controllerList=b;
b.m_world=this;
this.m_controllerCount++;
return b
};
t.prototype.RemoveController=function(b){
b.m_prev&&(b.m_prev.m_next=
b.m_next);
b.m_next&&(b.m_next.m_prev=b.m_prev);
this.m_controllerList==b&&(this.m_controllerList=b.m_next);
this.m_controllerCount--
};
t.prototype.CreateController=function(b){
if(b.m_world!=this)throw Error("Controller can only be a member of one world");
b.m_next=this.m_controllerList;
b.m_prev=null;
this.m_controllerList&&(this.m_controllerList.m_prev=b);
this.m_controllerList=b;
++this.m_controllerCount;
b.m_world=this;
return b
};
t.prototype.DestroyController=function(b){
b.Clear();
b.m_next&&(b.m_next.m_prev=
b.m_prev);
b.m_prev&&(b.m_prev.m_next=b.m_next);
b==this.m_controllerList&&(this.m_controllerList=b.m_next);
--this.m_controllerCount
};
t.prototype.SetWarmStarting=function(b){
t.m_warmStarting=b
};
t.prototype.SetContinuousPhysics=function(b){
t.m_continuousPhysics=b
};
t.prototype.GetBodyCount=function(){
return this.m_bodyCount
};
t.prototype.GetJointCount=function(){
return this.m_jointCount
};
t.prototype.GetContactCount=function(){
return this.m_contactCount
};
t.prototype.SetGravity=function(b){
this.m_gravity=
b
};
t.prototype.GetGravity=function(){
return this.m_gravity
};
t.prototype.GetGroundBody=function(){
return this.m_groundBody
};
t.prototype.Step=function(b,c,d){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===d&&(d=0);
this.m_flags&t.e_newFixture&&(this.m_contactManager.FindNewContacts(),this.m_flags&=~t.e_newFixture);
this.m_flags|=t.e_locked;
var e=t.s_timestep2;
e.dt=b;
e.velocityIterations=c;
e.positionIterations=d;
e.inv_dt=0<b?1/b:0;
e.dtRatio=this.m_inv_dt0*b;
e.warmStarting=t.m_warmStarting;
this.m_contactManager.Collide();

0<e.dt&&this.Solve(e);
t.m_continuousPhysics&&0<e.dt&&this.SolveTOI(e);
0<e.dt&&(this.m_inv_dt0=e.inv_dt);
this.m_flags&=~t.e_locked
};
t.prototype.ClearForces=function(){
for(var b=this.m_bodyList;
b;
b=b.m_next)b.m_force.SetZero(),b.m_torque=0
};
t.prototype.DrawDebugData=function(){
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
var u=new f(0,0,0);
if(b&C.e_shapeBit)for(c=this.m_bodyList;
c;
c=
c.m_next){
j=c.m_xf;
for(d=c.GetFixtureList();
d;
d=d.m_next)g=d.GetShape(),!1==c.IsActive()?u.Set(0.5,0.5,0.3):c.GetType()==x.b2_staticBody?u.Set(0.5,0.9,0.5):c.GetType()==x.b2_kinematicBody?u.Set(0.5,0.5,0.9):!1==c.IsAwake()?u.Set(0.6,0.6,0.6):u.Set(0.9,0.7,0.7),this.DrawShape(g,j,u)
}if(b&C.e_jointBit)for(c=this.m_jointList;
c;
c=c.m_next)this.DrawJoint(c);
if(b&C.e_controllerBit)for(c=this.m_controllerList;
c;
c=c.m_next)c.Draw(this.m_debugDraw);
if(b&C.e_pairBit){
u.Set(0.3,0.9,0.9);
for(c=this.m_contactManager.m_contactList;
c;
c=
c.GetNext())g=c.GetFixtureA(),d=c.GetFixtureB(),g=g.GetAABB().GetCenter(),d=d.GetAABB().GetCenter(),this.m_debugDraw.DrawSegment(g,d,u)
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

this.m_debugDraw.DrawPolygon(j,4,u)
}
}if(b&C.e_centerOfMassBit)for(c=this.m_bodyList;
c;
c=c.m_next)j=t.s_xf,j.R=c.m_xf.R,j.position=c.GetWorldCenter(),this.m_debugDraw.DrawTransform(j)
}
};
t.prototype.QueryAABB=function(b,c){
var d=this.m_contactManager.m_broadPhase;
d.Query(function(c){
return b(d.GetUserData(c))
},c)
};
t.prototype.QueryShape=function(b,c,e){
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
t.prototype.QueryPoint=function(b,c){
var d=this.m_contactManager.m_broadPhase,e=new m;
e.lowerBound.Set(c.x-g.b2_linearSlop,c.y-g.b2_linearSlop);
e.upperBound.Set(c.x+g.b2_linearSlop,c.y+g.b2_linearSlop);
d.Query(function(e){
e=d.GetUserData(e)instanceof Q?d.GetUserData(e):null;
return e.TestPoint(c)?b(e):!0
},e)
};
t.prototype.RayCast=function(b,c,d){
var f=this.m_contactManager.m_broadPhase,g=new s,j=new r(c,
d);
f.RayCast(function(j,u){
var t=f.GetUserData(u),t=t instanceof Q?t:null;
if(t.RayCast(g,j)){
var l=g.fraction,m=new e((1-l)*c.x+l*d.x,(1-l)*c.y+l*d.y);
return b(t,m,g.normal,l)
}return j.maxFraction
},j)
};
t.prototype.RayCastOne=function(b,c){
var d;
this.RayCast(function(b,c,e,f){
void 0===f&&(f=0);
d=b;
return f
},b,c);
return d
};
t.prototype.RayCastAll=function(b,c){
var d=new Vector;
this.RayCast(function(b){
d[d.length]=b;
return 1
},b,c);
return d
};
t.prototype.GetBodyList=function(){
return this.m_bodyList
};
t.prototype.GetJointList=
function(){
return this.m_jointList
};
t.prototype.GetContactList=function(){
return this.m_contactList
};
t.prototype.IsLocked=function(){
return 0<(this.m_flags&t.e_locked)
};
t.prototype.Solve=function(b){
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
e.m_next)e.m_flags&=~H.e_islandFlag;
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
for(var j,u=c.m_contactList;
u;
u=u.next)if(!(u.contact.m_flags&H.e_islandFlag)&&!(!0==
u.contact.IsSensor()||!1==u.contact.IsEnabled()||!1==u.contact.IsTouching()))d.AddContact(u.contact),u.contact.m_flags|=H.e_islandFlag,j=u.other,j.m_flags&x.e_islandFlag||(e[g++]=j,j.m_flags|=x.e_islandFlag);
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
t.prototype.SolveTOI=function(b){
var c,d,e,f=this.m_island;
f.Initialize(this.m_bodyCount,g.b2_maxTOIContactsPerIsland,g.b2_maxTOIJointsPerIsland,null,this.m_contactManager.m_contactListener,this.m_contactSolver);
var j=t.s_queue;
for(c=this.m_bodyList;
c;
c=
c.m_next)c.m_flags&=~x.e_islandFlag,c.m_sweep.t0=0;
for(e=this.m_contactList;
e;
e=e.m_next)e.m_flags&=~(H.e_toiFlag|H.e_islandFlag);
for(e=this.m_jointList;
e;
e=e.m_next)e.m_islandFlag=!1;
for(;
){
var u=null,l=1;
for(e=this.m_contactList;
e;
e=e.m_next)if(!(!0==e.IsSensor()||!1==e.IsEnabled()||!1==e.IsContinuous())){
if(e.m_flags&H.e_toiFlag)c=e.m_toi;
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
e.m_flags|=H.e_toiFlag
}Number.MIN_VALUE<c&&c<l&&(u=e,l=c)
}if(null==u||1-100*Number.MIN_VALUE<l)break;
c=u.m_fixtureA;
d=u.m_fixtureB;
c=c.m_body;
d=d.m_body;
t.s_backupA.Set(c.m_sweep);
t.s_backupB.Set(d.m_sweep);
c.Advance(l);
d.Advance(l);
u.Update(this.m_contactManager.m_contactListener);

u.m_flags&=~H.e_toiFlag;
if(!0==u.IsSensor()||!1==u.IsEnabled())c.m_sweep.Set(t.s_backupA),d.m_sweep.Set(t.s_backupB),c.SynchronizeTransform(),d.SynchronizeTransform();
else if(!1!=u.IsTouching()){
c.GetType()!=x.b2_dynamicBody&&(c=d);
f.Clear();
u=e=0;
j[e+u++]=c;
for(c.m_flags|=x.e_islandFlag;
0<u;
)if(c=j[e++],--u,f.AddBody(c),!1==c.IsAwake()&&c.SetAwake(!0),c.GetType()==x.b2_dynamicBody){
for(d=c.m_contactList;
d&&f.m_contactCount!=f.m_contactCapacity;
d=d.next)if(!(d.contact.m_flags&H.e_islandFlag)&&!(!0==
d.contact.IsSensor()||!1==d.contact.IsEnabled()||!1==d.contact.IsTouching()))f.AddContact(d.contact),d.contact.m_flags|=H.e_islandFlag,m=d.other,m.m_flags&x.e_islandFlag||(m.GetType()!=x.b2_staticBody&&(m.Advance(l),m.SetAwake(!0)),j[e+u]=m,++u,m.m_flags|=x.e_islandFlag);
for(c=c.m_jointList;
c;
c=c.next)f.m_jointCount!=f.m_jointCapacity&&!0!=c.joint.m_islandFlag&&(m=c.other,!1!=m.IsActive()&&(f.AddJoint(c.joint),c.joint.m_islandFlag=!0,m.m_flags&x.e_islandFlag||(m.GetType()!=x.b2_staticBody&&(m.Advance(l),
m.SetAwake(!0)),j[e+u]=m,++u,m.m_flags|=x.e_islandFlag)))
}e=t.s_timestep;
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
d=d.next)d.contact.m_flags&=~H.e_toiFlag
}for(l=0;
l<f.m_contactCount;
++l)e=f.m_contacts[l],e.m_flags&=
~(H.e_toiFlag|H.e_islandFlag);
for(l=0;
l<f.m_jointCount;
++l)e=f.m_joints[l],e.m_islandFlag=!1;
this.m_contactManager.FindNewContacts()
}
}
};
t.prototype.DrawJoint=function(b){
var c=b.GetBodyA(),d=b.GetBodyB(),e=c.m_xf.position,f=d.m_xf.position,g=b.GetAnchorA(),j=b.GetAnchorB(),u=t.s_jointColor;
switch(b.m_type){
case S.e_distanceJoint:this.m_debugDraw.DrawSegment(g,j,u);
break;
case S.e_pulleyJoint:c=b instanceof N?b:null;
b=c.GetGroundAnchorA();
c=c.GetGroundAnchorB();
this.m_debugDraw.DrawSegment(b,g,u);
this.m_debugDraw.DrawSegment(c,
j,u);
this.m_debugDraw.DrawSegment(b,c,u);
break;
case S.e_mouseJoint:this.m_debugDraw.DrawSegment(g,j,u);
break;
default:c!=this.m_groundBody&&this.m_debugDraw.DrawSegment(e,g,u),this.m_debugDraw.DrawSegment(g,j,u),d!=this.m_groundBody&&this.m_debugDraw.DrawSegment(f,j,u)
}
};
t.prototype.DrawShape=function(c,d,e){
switch(c.m_type){
case D.e_circleShape:var f=c instanceof z?c:null;
this.m_debugDraw.DrawSolidCircle(b.MulX(d,f.m_p),f.m_radius,d.R.col1,e);
break;
case D.e_polygonShape:f=c instanceof G?c:null;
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
Box2D.Dynamics.b2World.s_timestep2=new u;
Box2D.Dynamics.b2World.s_xf=new d;
Box2D.Dynamics.b2World.s_backupA=new c;
Box2D.Dynamics.b2World.s_backupB=new c;
Box2D.Dynamics.b2World.s_timestep=new u;

Box2D.Dynamics.b2World.s_queue=new Vector;
Box2D.Dynamics.b2World.s_jointColor=new f(0.5,0.8,0.8);
Box2D.Dynamics.b2World.e_newFixture=1;
Box2D.Dynamics.b2World.e_locked=2
})
})();

(function(){
var b=Box2D.Collision.Shapes.b2CircleShape,c=Box2D.Collision.Shapes.b2EdgeShape,d=Box2D.Collision.Shapes.b2PolygonShape,e=Box2D.Collision.Shapes.b2Shape,f=Box2D.Dynamics.Contacts.b2CircleContact,g=Box2D.Dynamics.Contacts.b2Contact,m=Box2D.Dynamics.Contacts.b2ContactConstraint,l=Box2D.Dynamics.Contacts.b2ContactConstraintPoint,j=Box2D.Dynamics.Contacts.b2ContactEdge,r=Box2D.Dynamics.Contacts.b2ContactFactory,s=Box2D.Dynamics.Contacts.b2ContactRegister,z=Box2D.Dynamics.Contacts.b2ContactResult,
B=Box2D.Dynamics.Contacts.b2ContactSolver,A=Box2D.Dynamics.Contacts.b2EdgeAndCircleContact,G=Box2D.Dynamics.Contacts.b2NullContact,D=Box2D.Dynamics.Contacts.b2PolyAndCircleContact,x=Box2D.Dynamics.Contacts.b2PolyAndEdgeContact,I=Box2D.Dynamics.Contacts.b2PolygonContact,E=Box2D.Dynamics.Contacts.b2PositionSolverManifold,J=Box2D.Dynamics.b2Body,M=Box2D.Dynamics.b2TimeStep,R=Box2D.Common.b2Settings,C=Box2D.Common.Math.b2Mat22,ba=Box2D.Common.Math.b2Math,O=Box2D.Common.Math.b2Vec2,Q=Box2D.Collision.b2Collision,
Z=Box2D.Collision.b2ContactID,U=Box2D.Collision.b2Manifold,u=Box2D.Collision.b2TimeOfImpact,t=Box2D.Collision.b2TOIInput,H=Box2D.Collision.b2WorldManifold;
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
this.m_manifold=new U;
this.m_oldManifold=new U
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
if(d.GetType()!=J.b2_dynamicBody||d.IsBullet()||e.GetType()!=J.b2_dynamicBody||e.IsBullet())this.m_flags|=g.e_continuousFlag;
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
var d=!1,c=(this.m_flags&g.e_touchingFlag)==g.e_touchingFlag,f=this.m_fixtureA.m_body,j=this.m_fixtureB.m_body,u=this.m_fixtureA.m_aabb.TestOverlap(this.m_fixtureB.m_aabb);
if(this.m_flags&g.e_sensorFlag)u&&(d=this.m_fixtureA.GetShape(),
u=this.m_fixtureB.GetShape(),f=f.GetTransform(),j=j.GetTransform(),d=e.TestOverlap(d,f,u,j)),this.m_manifold.m_pointCount=0;
else{
this.m_flags=f.GetType()!=J.b2_dynamicBody||f.IsBullet()||j.GetType()!=J.b2_dynamicBody||j.IsBullet()?this.m_flags|g.e_continuousFlag:this.m_flags&~g.e_continuousFlag;
if(u){
this.Evaluate();
d=0<this.m_manifold.m_pointCount;
for(u=0;
u<this.m_manifold.m_pointCount;
++u){
var t=this.m_manifold.m_points[u];
t.m_normalImpulse=0;
t.m_tangentImpulse=0;
for(var l=t.m_id,m=0;
m<this.m_oldManifold.m_pointCount;
++m){
var H=
this.m_oldManifold.m_points[m];
if(H.m_id.key==l.key){
t.m_normalImpulse=H.m_normalImpulse;
t.m_tangentImpulse=H.m_tangentImpulse;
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
return u.TimeOfImpact(g.s_input)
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
Box2D.Dynamics.Contacts.b2Contact.s_input=new t
});
m.b2ContactConstraint=function(){
this.localPlaneNormal=new O;
this.localPoint=new O;
this.normal=new O;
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
this.localPoint=new O;
this.rA=new O;
this.rB=new O
};
j.b2ContactEdge=function(){

};
r.b2ContactFactory=function(){

};
r.prototype.b2ContactFactory=
function(b){
this.m_allocator=b;
this.InitializeRegisters()
};
r.prototype.AddType=function(b,c,d,e){
void 0===d&&(d=0);
void 0===e&&(e=0);
this.m_registers[d][e].createFcn=b;
this.m_registers[d][e].destroyFcn=c;
this.m_registers[d][e].primary=!0;
d!=e&&(this.m_registers[e][d].createFcn=b,this.m_registers[e][d].destroyFcn=c,this.m_registers[e][d].primary=!1)
};
r.prototype.InitializeRegisters=function(){
this.m_registers=new Vector(e.e_shapeTypeCount);
for(var b=0;
b<e.e_shapeTypeCount;
b++){
this.m_registers[b]=
new Vector(e.e_shapeTypeCount);
for(var c=0;
c<e.e_shapeTypeCount;
c++)this.m_registers[b][c]=new s
}this.AddType(f.Create,f.Destroy,e.e_circleShape,e.e_circleShape);
this.AddType(D.Create,D.Destroy,e.e_polygonShape,e.e_circleShape);
this.AddType(I.Create,I.Destroy,e.e_polygonShape,e.e_polygonShape);
this.AddType(A.Create,A.Destroy,e.e_edgeShape,e.e_circleShape);
this.AddType(x.Create,x.Destroy,e.e_polygonShape,e.e_edgeShape)
};
r.prototype.Create=function(b,c){
var d=parseInt(b.GetType()),e=parseInt(c.GetType()),
d=this.m_registers[d][e];
if(d.pool)return e=d.pool,d.pool=e.m_next,d.poolCount--,e.Reset(b,c),e;
e=d.createFcn;
return null!=e?(d.primary?(e=e(this.m_allocator),e.Reset(b,c)):(e=e(this.m_allocator),e.Reset(c,b)),e):null
};
r.prototype.Destroy=function(b){
0<b.m_manifold.m_pointCount&&(b.m_fixtureA.m_body.SetAwake(!0),b.m_fixtureB.m_body.SetAwake(!0));
var c=parseInt(b.m_fixtureA.GetType()),d=parseInt(b.m_fixtureB.GetType()),c=this.m_registers[c][d];
c.poolCount++;
b.m_next=c.pool;
c.pool=b;
c=c.destroyFcn;

c(b,this.m_allocator)
};
s.b2ContactRegister=function(){

};
z.b2ContactResult=function(){
this.position=new O;
this.normal=new O;
this.id=new Z
};
B.b2ContactSolver=function(){
this.m_step=new M;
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
var g=f.m_fixtureB,j=e.m_shape.m_radius,u=g.m_shape.m_radius,t=e.m_body,l=g.m_body,H=f.GetManifold(),x=R.b2MixFriction(e.GetFriction(),g.GetFriction()),r=R.b2MixRestitution(e.GetRestitution(),g.GetRestitution()),z=t.m_linearVelocity.x,s=t.m_linearVelocity.y,A=l.m_linearVelocity.x,D=l.m_linearVelocity.y,E=t.m_angularVelocity,C=l.m_angularVelocity;
R.b2Assert(0<H.m_pointCount);
B.s_worldManifold.Initialize(H,t.m_xf,j,l.m_xf,u);
g=B.s_worldManifold.m_normal.x;
f=B.s_worldManifold.m_normal.y;

e=this.m_constraints[b];
e.bodyA=t;
e.bodyB=l;
e.manifold=H;
e.normal.x=g;
e.normal.y=f;
e.pointCount=H.m_pointCount;
e.friction=x;
e.restitution=r;
e.localPlaneNormal.x=H.m_localPlaneNormal.x;
e.localPlaneNormal.y=H.m_localPlaneNormal.y;
e.localPoint.x=H.m_localPoint.x;
e.localPoint.y=H.m_localPoint.y;
e.radius=j+u;
e.type=H.m_type;
for(j=0;
j<e.pointCount;
++j){
x=H.m_points[j];
u=e.points[j];
u.normalImpulse=x.m_normalImpulse;
u.tangentImpulse=x.m_tangentImpulse;
u.localPoint.SetV(x.m_localPoint);
var x=u.rA.x=B.s_worldManifold.m_points[j].x-
t.m_sweep.c.x,r=u.rA.y=B.s_worldManifold.m_points[j].y-t.m_sweep.c.y,G=u.rB.x=B.s_worldManifold.m_points[j].x-l.m_sweep.c.x,I=u.rB.y=B.s_worldManifold.m_points[j].y-l.m_sweep.c.y,J=x*f-r*g,M=G*f-I*g,J=J*J,M=M*M;
u.normalMass=1/(t.m_invMass+l.m_invMass+t.m_invI*J+l.m_invI*M);
var O=t.m_mass*t.m_invMass+l.m_mass*l.m_invMass,O=O+(t.m_mass*t.m_invI*J+l.m_mass*l.m_invI*M);
u.equalizedMass=1/O;
M=f;
O=-g;
J=x*O-r*M;
M=G*O-I*M;
J*=J;
M*=M;
u.tangentMass=1/(t.m_invMass+l.m_invMass+t.m_invI*J+l.m_invI*M);
u.velocityBias=
0;
x=e.normal.x*(A+-C*I-z- -E*r)+e.normal.y*(D+C*G-s-E*x);
x<-R.b2_velocityThreshold&&(u.velocityBias+=-e.restitution*x)
}2==e.pointCount&&(D=e.points[0],A=e.points[1],H=t.m_invMass,t=t.m_invI,z=l.m_invMass,l=l.m_invI,s=D.rA.x*f-D.rA.y*g,D=D.rB.x*f-D.rB.y*g,E=A.rA.x*f-A.rA.y*g,A=A.rB.x*f-A.rB.y*g,g=H+z+t*s*s+l*D*D,f=H+z+t*E*E+l*A*A,l=H+z+t*s*E+l*D*A,g*g<100*(g*f-l*l)?(e.K.col1.Set(g,l),e.K.col2.Set(l,f),e.K.GetInverse(e.normalMass)):e.pointCount=1)
}
};
B.prototype.InitVelocityConstraints=function(b){
for(var c=
0;
c<this.m_constraintCount;
++c){
var d=this.m_constraints[c],e=d.bodyA,f=d.bodyB,g=e.m_invMass,j=e.m_invI,u=f.m_invMass,t=f.m_invI,l=d.normal.x,m=d.normal.y,H=m,x=-l,r=0,z=0;
if(b.warmStarting){
z=d.pointCount;
for(r=0;
r<z;
++r){
var s=d.points[r];
s.normalImpulse*=b.dtRatio;
s.tangentImpulse*=b.dtRatio;
var B=s.normalImpulse*l+s.tangentImpulse*H,A=s.normalImpulse*m+s.tangentImpulse*x;
e.m_angularVelocity-=j*(s.rA.x*A-s.rA.y*B);
e.m_linearVelocity.x-=g*B;
e.m_linearVelocity.y-=g*A;
f.m_angularVelocity+=t*(s.rB.x*
A-s.rB.y*B);
f.m_linearVelocity.x+=u*B;
f.m_linearVelocity.y+=u*A
}
}else{
z=d.pointCount;
for(r=0;
r<z;
++r)e=d.points[r],e.normalImpulse=0,e.tangentImpulse=0
}
}
};
B.prototype.SolveVelocityConstraints=function(){
for(var b=0,c,d=0,e=0,f=0,g=0,j=0,u=0,t=0,l,m=0;
m<this.m_constraintCount;
++m){
var f=this.m_constraints[m],H=f.bodyA,x=f.bodyB,r=H.m_angularVelocity,z=x.m_angularVelocity,s=H.m_linearVelocity,B=x.m_linearVelocity,A=H.m_invMass,D=H.m_invI,E=x.m_invMass,C=x.m_invI,u=f.normal.x,G=t=f.normal.y;
l=-u;
j=f.friction;

for(b=0;
b<f.pointCount;
b++)c=f.points[b],d=B.x-z*c.rB.y-s.x+r*c.rA.y,e=B.y+z*c.rB.x-s.y-r*c.rA.x,d=d*G+e*l,d=c.tangentMass*-d,e=j*c.normalImpulse,e=ba.Clamp(c.tangentImpulse+d,-e,e),d=e-c.tangentImpulse,g=d*G,d*=l,s.x-=A*g,s.y-=A*d,r-=D*(c.rA.x*d-c.rA.y*g),B.x+=E*g,B.y+=E*d,z+=C*(c.rB.x*d-c.rB.y*g),c.tangentImpulse=e;
parseInt(f.pointCount);
if(1==f.pointCount)c=f.points[0],d=B.x+-z*c.rB.y-s.x- -r*c.rA.y,e=B.y+z*c.rB.x-s.y-r*c.rA.x,f=d*u+e*t,d=-c.normalMass*(f-c.velocityBias),e=c.normalImpulse+d,e=
0<e?e:0,d=e-c.normalImpulse,g=d*u,d*=t,s.x-=A*g,s.y-=A*d,r-=D*(c.rA.x*d-c.rA.y*g),B.x+=E*g,B.y+=E*d,z+=C*(c.rB.x*d-c.rB.y*g),c.normalImpulse=e;
else{
c=f.points[0];
var b=f.points[1],d=c.normalImpulse,j=b.normalImpulse,I=(B.x-z*c.rB.y-s.x+r*c.rA.y)*u+(B.y+z*c.rB.x-s.y-r*c.rA.x)*t,J=(B.x-z*b.rB.y-s.x+r*b.rA.y)*u+(B.y+z*b.rB.x-s.y-r*b.rA.x)*t,e=I-c.velocityBias,g=J-b.velocityBias;
l=f.K;
e-=l.col1.x*d+l.col2.x*j;
for(g-=l.col1.y*d+l.col2.y*j;
){
l=f.normalMass;
G=-(l.col1.x*e+l.col2.x*g);
l=-(l.col1.y*e+l.col2.y*
g);
if(0<=G&&0<=l){
d=G-d;
j=l-j;
f=d*u;
d*=t;
u*=j;
t*=j;
s.x-=A*(f+u);
s.y-=A*(d+t);
r-=D*(c.rA.x*d-c.rA.y*f+b.rA.x*t-b.rA.y*u);
B.x+=E*(f+u);
B.y+=E*(d+t);
z+=C*(c.rB.x*d-c.rB.y*f+b.rB.x*t-b.rB.y*u);
c.normalImpulse=G;
b.normalImpulse=l;
break
}G=-c.normalMass*e;
l=0;
J=f.K.col1.y*G+g;
if(0<=G&&0<=J){
d=G-d;
j=l-j;
f=d*u;
d*=t;
u*=j;
t*=j;
s.x-=A*(f+u);
s.y-=A*(d+t);
r-=D*(c.rA.x*d-c.rA.y*f+b.rA.x*t-b.rA.y*u);
B.x+=E*(f+u);
B.y+=E*(d+t);
z+=C*(c.rB.x*d-c.rB.y*f+b.rB.x*t-b.rB.y*u);
c.normalImpulse=G;
b.normalImpulse=l;
break
}G=0;

l=-b.normalMass*g;
I=f.K.col2.x*l+e;
if(0<=l&&0<=I){
d=G-d;
j=l-j;
f=d*u;
d*=t;
u*=j;
t*=j;
s.x-=A*(f+u);
s.y-=A*(d+t);
r-=D*(c.rA.x*d-c.rA.y*f+b.rA.x*t-b.rA.y*u);
B.x+=E*(f+u);
B.y+=E*(d+t);
z+=C*(c.rB.x*d-c.rB.y*f+b.rB.x*t-b.rB.y*u);
c.normalImpulse=G;
b.normalImpulse=l;
break
}l=G=0;
I=e;
J=g;
if(0<=I&&0<=J){
d=G-d;
j=l-j;
f=d*u;
d*=t;
u*=j;
t*=j;
s.x-=A*(f+u);
s.y-=A*(d+t);
r-=D*(c.rA.x*d-c.rA.y*f+b.rA.x*t-b.rA.y*u);
B.x+=E*(f+u);
B.y+=E*(d+t);
z+=C*(c.rB.x*d-c.rB.y*f+b.rB.x*t-b.rB.y*u);
c.normalImpulse=G;
b.normalImpulse=l;
break
}break
}
}H.m_angularVelocity=
r;
x.m_angularVelocity=z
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
var e=this.m_constraints[d],f=e.bodyA,g=e.bodyB,j=f.m_mass*f.m_invMass,u=f.m_mass*f.m_invI,t=g.m_mass*
g.m_invMass,l=g.m_mass*g.m_invI;
B.s_psm.Initialize(e);
for(var m=B.s_psm.m_normal,H=0;
H<e.pointCount;
H++){
var x=e.points[H],r=B.s_psm.m_points[H],s=B.s_psm.m_separations[H],z=r.x-f.m_sweep.c.x,A=r.y-f.m_sweep.c.y,D=r.x-g.m_sweep.c.x,r=r.y-g.m_sweep.c.y,c=c<s?c:s,s=ba.Clamp(b*(s+R.b2_linearSlop),-R.b2_maxLinearCorrection,0),s=-x.equalizedMass*s,x=s*m.x,s=s*m.y;
f.m_sweep.c.x-=j*x;
f.m_sweep.c.y-=j*s;
f.m_sweep.a-=u*(z*s-A*x);
f.SynchronizeTransform();
g.m_sweep.c.x+=t*x;
g.m_sweep.c.y+=t*s;
g.m_sweep.a+=l*
(D*s-r*x);
g.SynchronizeTransform()
}
}return c>-1.5*R.b2_linearSlop
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.Contacts.b2ContactSolver.s_worldManifold=new H;
Box2D.Dynamics.Contacts.b2ContactSolver.s_psm=new E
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
Box2D.inherit(G,Box2D.Dynamics.Contacts.b2Contact);
G.prototype.__super=Box2D.Dynamics.Contacts.b2Contact.prototype;

G.b2NullContact=function(){
Box2D.Dynamics.Contacts.b2Contact.b2Contact.apply(this,arguments)
};
G.prototype.b2NullContact=function(){
this.__super.b2Contact.call(this)
};
G.prototype.Evaluate=function(){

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
Box2D.inherit(I,Box2D.Dynamics.Contacts.b2Contact);
I.prototype.__super=Box2D.Dynamics.Contacts.b2Contact.prototype;
I.b2PolygonContact=function(){
Box2D.Dynamics.Contacts.b2Contact.b2Contact.apply(this,arguments)
};
I.Create=function(){
return new I
};
I.Destroy=function(){

};
I.prototype.Reset=function(b,c){
this.__super.Reset.call(this,b,c)
};
I.prototype.Evaluate=function(){
var b=
this.m_fixtureA.GetBody(),c=this.m_fixtureB.GetBody();
Q.CollidePolygons(this.m_manifold,this.m_fixtureA.GetShape()instanceof d?this.m_fixtureA.GetShape():null,b.m_xf,this.m_fixtureB.GetShape()instanceof d?this.m_fixtureB.GetShape():null,c.m_xf)
};
E.b2PositionSolverManifold=function(){

};
E.prototype.b2PositionSolverManifold=function(){
this.m_normal=new O;
this.m_separations=new Vector_a2j_Number(R.b2_maxManifoldPoints);
this.m_points=new Vector(R.b2_maxManifoldPoints);
for(var b=0;
b<R.b2_maxManifoldPoints;
b++)this.m_points[b]=
new O
};
E.prototype.Initialize=function(b){
R.b2Assert(0<b.pointCount);
var c=0,d=0,e=0,f,g=0,j=0;
switch(b.type){
case U.e_circles:f=b.bodyA.m_xf.R;
e=b.localPoint;
c=b.bodyA.m_xf.position.x+(f.col1.x*e.x+f.col2.x*e.y);
d=b.bodyA.m_xf.position.y+(f.col1.y*e.x+f.col2.y*e.y);
f=b.bodyB.m_xf.R;
e=b.points[0].localPoint;
g=b.bodyB.m_xf.position.x+(f.col1.x*e.x+f.col2.x*e.y);
f=b.bodyB.m_xf.position.y+(f.col1.y*e.x+f.col2.y*e.y);
var e=g-c,j=f-d,u=e*e+j*j;
u>Number.MIN_VALUE*Number.MIN_VALUE?(u=Math.sqrt(u),this.m_normal.x=
e/u,this.m_normal.y=j/u):(this.m_normal.x=1,this.m_normal.y=0);
this.m_points[0].x=0.5*(c+g);
this.m_points[0].y=0.5*(d+f);
this.m_separations[0]=e*this.m_normal.x+j*this.m_normal.y-b.radius;
break;
case U.e_faceA:f=b.bodyA.m_xf.R;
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
case U.e_faceB:f=b.bodyB.m_xf.R;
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
Box2D.Dynamics.Contacts.b2PositionSolverManifold.circlePointA=new O;
Box2D.Dynamics.Contacts.b2PositionSolverManifold.circlePointB=
new O
})
})();

(function(){
var b=Box2D.Common.Math.b2Mat22,c=Box2D.Common.Math.b2Math,d=Box2D.Common.Math.b2Vec2,e=Box2D.Common.b2Color,f=Box2D.Dynamics.Controllers.b2BuoyancyController,g=Box2D.Dynamics.Controllers.b2ConstantAccelController,m=Box2D.Dynamics.Controllers.b2ConstantForceController,l=Box2D.Dynamics.Controllers.b2Controller,j=Box2D.Dynamics.Controllers.b2ControllerEdge,r=Box2D.Dynamics.Controllers.b2GravityController,s=Box2D.Dynamics.Controllers.b2TensorDampingController;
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
var m=new d,r=l.GetShape().ComputeSubmergedArea(this.normal,this.offset,c.GetTransform(),m),g=g+r;
e.x+=r*m.x;
e.y+=r*m.y;
var s=0,s=1,j=j+r*s;
f.x+=r*m.x*s;
f.y+=r*m.y*s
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
Box2D.inherit(r,Box2D.Dynamics.Controllers.b2Controller);
r.prototype.__super=Box2D.Dynamics.Controllers.b2Controller.prototype;

r.b2GravityController=function(){
Box2D.Dynamics.Controllers.b2Controller.b2Controller.apply(this,arguments);
this.G=1;
this.invSqr=!0
};
r.prototype.Step=function(){
var b=null,c=null,e=null,f=0,g=null,j=null,l=null,m=0,r=0,s=0;
if(this.invSqr)for(b=this.m_bodyList;
b;
b=b.nextBody){
c=b.body;
e=c.GetWorldCenter();
f=c.GetMass();
for(g=this.m_bodyList;
g!=b;
g=g.nextBody)j=g.body,l=j.GetWorldCenter(),m=l.x-e.x,r=l.y-e.y,s=m*m+r*r,s<Number.MIN_VALUE||(m=new d(m,r),m.Multiply(this.G/s/Math.sqrt(s)*f*j.GetMass()),
c.IsAwake()&&c.ApplyForce(m,e),m.Multiply(-1),j.IsAwake()&&j.ApplyForce(m,l))
}else for(b=this.m_bodyList;
b;
b=b.nextBody){
c=b.body;
e=c.GetWorldCenter();
f=c.GetMass();
for(g=this.m_bodyList;
g!=b;
g=g.nextBody)j=g.body,l=j.GetWorldCenter(),m=l.x-e.x,r=l.y-e.y,s=m*m+r*r,s<Number.MIN_VALUE||(m=new d(m,r),m.Multiply(this.G/s*f*j.GetMass()),c.IsAwake()&&c.ApplyForce(m,e),m.Multiply(-1),j.IsAwake()&&j.ApplyForce(m,l))
}
};
Box2D.inherit(s,Box2D.Dynamics.Controllers.b2Controller);
s.prototype.__super=Box2D.Dynamics.Controllers.b2Controller.prototype;

s.b2TensorDampingController=function(){
Box2D.Dynamics.Controllers.b2Controller.b2Controller.apply(this,arguments);
this.T=new b;
this.maxTimestep=0
};
s.prototype.SetAxisAligned=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
this.T.col1.x=-b;
this.T.col1.y=0;
this.T.col2.x=0;
this.T.col2.y=-c;
this.maxTimestep=0<b||0<c?1/Math.max(b,c):0
};
s.prototype.Step=function(b){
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
var b=Box2D.Common.b2Settings,c=Box2D.Common.Math.b2Mat22,d=Box2D.Common.Math.b2Mat33,e=Box2D.Common.Math.b2Math,f=Box2D.Common.Math.b2Vec2,g=Box2D.Common.Math.b2Vec3,m=Box2D.Dynamics.Joints.b2DistanceJoint,l=Box2D.Dynamics.Joints.b2DistanceJointDef,j=Box2D.Dynamics.Joints.b2FrictionJoint,r=Box2D.Dynamics.Joints.b2FrictionJointDef,s=Box2D.Dynamics.Joints.b2GearJoint,z=Box2D.Dynamics.Joints.b2GearJointDef,B=Box2D.Dynamics.Joints.b2Jacobian,A=Box2D.Dynamics.Joints.b2Joint,G=Box2D.Dynamics.Joints.b2JointDef,
D=Box2D.Dynamics.Joints.b2JointEdge,x=Box2D.Dynamics.Joints.b2LineJoint,I=Box2D.Dynamics.Joints.b2LineJointDef,E=Box2D.Dynamics.Joints.b2MouseJoint,J=Box2D.Dynamics.Joints.b2MouseJointDef,M=Box2D.Dynamics.Joints.b2PrismaticJoint,R=Box2D.Dynamics.Joints.b2PrismaticJointDef,C=Box2D.Dynamics.Joints.b2PulleyJoint,ba=Box2D.Dynamics.Joints.b2PulleyJointDef,O=Box2D.Dynamics.Joints.b2RevoluteJoint,Q=Box2D.Dynamics.Joints.b2RevoluteJointDef,Z=Box2D.Dynamics.Joints.b2WeldJoint,U=Box2D.Dynamics.Joints.b2WeldJointDef;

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
var m=this.m_localAnchor2.x-g.m_sweep.localCenter.x,q=this.m_localAnchor2.y-g.m_sweep.localCenter.y,e=d.col1.x*m+d.col2.x*q,q=d.col1.y*m+d.col2.y*q,m=e;
this.m_u.x=g.m_sweep.c.x+m-f.m_sweep.c.x-j;
this.m_u.y=g.m_sweep.c.y+q-f.m_sweep.c.y-l;
e=Math.sqrt(this.m_u.x*this.m_u.x+this.m_u.y*this.m_u.y);
e>b.b2_linearSlop?this.m_u.Multiply(1/e):this.m_u.SetZero();
d=j*this.m_u.y-l*this.m_u.x;
var r=m*this.m_u.y-q*this.m_u.x;
d=f.m_invMass+f.m_invI*
d*d+g.m_invMass+g.m_invI*r*r;
this.m_mass=0!=d?1/d:0;
if(0<this.m_frequencyHz){
var e=e-this.m_length,r=2*Math.PI*this.m_frequencyHz,y=this.m_mass*r*r;
this.m_gamma=c.dt*(2*this.m_mass*this.m_dampingRatio*r+c.dt*y);
this.m_gamma=0!=this.m_gamma?1/this.m_gamma:0;
this.m_bias=e*c.dt*y*this.m_gamma;
this.m_mass=d+this.m_gamma;
this.m_mass=0!=this.m_mass?1/this.m_mass:0
}c.warmStarting?(this.m_impulse*=c.dtRatio,c=this.m_impulse*this.m_u.x,d=this.m_impulse*this.m_u.y,f.m_linearVelocity.x-=f.m_invMass*c,f.m_linearVelocity.y-=
f.m_invMass*d,f.m_angularVelocity-=f.m_invI*(j*d-l*c),g.m_linearVelocity.x+=g.m_invMass*c,g.m_linearVelocity.y+=g.m_invMass*d,g.m_angularVelocity+=g.m_invI*(m*d-q*c)):this.m_impulse=0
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
n,n=c.col1.y*m+c.col2.y*n,m=l,l=f.m_sweep.c.x+m-d.m_sweep.c.x-g,q=f.m_sweep.c.y+n-d.m_sweep.c.y-j;
c=Math.sqrt(l*l+q*q);
l/=c;
q/=c;
c-=this.m_length;
c=e.Clamp(c,-b.b2_maxLinearCorrection,b.b2_maxLinearCorrection);
var r=-this.m_mass*c;
this.m_u.Set(l,q);
l=r*this.m_u.x;
q=r*this.m_u.y;
d.m_sweep.c.x-=d.m_invMass*l;
d.m_sweep.c.y-=d.m_invMass*q;
d.m_sweep.a-=d.m_invI*(g*q-j*l);
f.m_sweep.c.x+=f.m_invMass*l;
f.m_sweep.c.y+=f.m_invMass*q;
f.m_sweep.a+=f.m_invI*(m*q-n*l);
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
var m=this.m_localAnchorB.x-g.m_sweep.localCenter.x,q=this.m_localAnchorB.y-g.m_sweep.localCenter.y,e=d.col1.x*m+d.col2.x*q,q=d.col1.y*m+d.col2.y*q,m=e;
d=f.m_invMass;
var e=g.m_invMass,r=f.m_invI,y=g.m_invI,s=new c;
s.col1.x=d+e;
s.col2.x=0;
s.col1.y=0;
s.col2.y=d+e;
s.col1.x+=r*l*l;
s.col2.x+=-r*j*
l;
s.col1.y+=-r*j*l;
s.col2.y+=r*j*j;
s.col1.x+=y*q*q;
s.col2.x+=-y*m*q;
s.col1.y+=-y*m*q;
s.col2.y+=y*m*m;
s.GetInverse(this.m_linearMass);
this.m_angularMass=r+y;
0<this.m_angularMass&&(this.m_angularMass=1/this.m_angularMass);
b.warmStarting?(this.m_linearImpulse.x*=b.dtRatio,this.m_linearImpulse.y*=b.dtRatio,this.m_angularImpulse*=b.dtRatio,b=this.m_linearImpulse,f.m_linearVelocity.x-=d*b.x,f.m_linearVelocity.y-=d*b.y,f.m_angularVelocity-=r*(j*b.y-l*b.x+this.m_angularImpulse),g.m_linearVelocity.x+=e*b.x,
g.m_linearVelocity.y+=e*b.y,g.m_angularVelocity+=y*(m*b.y-q*b.x+this.m_angularImpulse)):(this.m_linearImpulse.SetZero(),this.m_angularImpulse=0)
};
j.prototype.SolveVelocityConstraints=function(b){
var c,d=0,g=this.m_bodyA,j=this.m_bodyB,l=g.m_linearVelocity,m=g.m_angularVelocity,n=j.m_linearVelocity,q=j.m_angularVelocity,r=g.m_invMass,y=j.m_invMass,s=g.m_invI,x=j.m_invI;
c=g.m_xf.R;
var z=this.m_localAnchorA.x-g.m_sweep.localCenter.x,A=this.m_localAnchorA.y-g.m_sweep.localCenter.y,d=c.col1.x*z+c.col2.x*
A,A=c.col1.y*z+c.col2.y*A,z=d;
c=j.m_xf.R;
var B=this.m_localAnchorB.x-j.m_sweep.localCenter.x,C=this.m_localAnchorB.y-j.m_sweep.localCenter.y,d=c.col1.x*B+c.col2.x*C,C=c.col1.y*B+c.col2.y*C,B=d,d=-this.m_angularMass*(q-m),D=this.m_angularImpulse;
c=b.dt*this.m_maxTorque;
this.m_angularImpulse=e.Clamp(this.m_angularImpulse+d,-c,c);
d=this.m_angularImpulse-D;
m-=s*d;
q+=x*d;
c=e.MulMV(this.m_linearMass,new f(-(n.x-q*C-l.x+m*A),-(n.y+q*B-l.y-m*z)));
d=this.m_linearImpulse.Copy();
this.m_linearImpulse.Add(c);

c=b.dt*this.m_maxForce;
this.m_linearImpulse.LengthSquared()>c*c&&(this.m_linearImpulse.Normalize(),this.m_linearImpulse.Multiply(c));
c=e.SubtractVV(this.m_linearImpulse,d);
l.x-=r*c.x;
l.y-=r*c.y;
m-=s*(z*c.y-A*c.x);
n.x+=y*c.x;
n.y+=y*c.y;
q+=x*(B*c.y-C*c.x);
g.m_angularVelocity=m;
j.m_angularVelocity=q
};
j.prototype.SolvePositionConstraints=function(){
return!0
};
Box2D.inherit(r,Box2D.Dynamics.Joints.b2JointDef);
r.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
r.b2FrictionJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,
arguments);
this.localAnchorA=new f;
this.localAnchorB=new f
};
r.prototype.b2FrictionJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=A.e_frictionJoint;
this.maxTorque=this.maxForce=0
};
r.prototype.Initialize=function(b,c,d){
this.bodyA=b;
this.bodyB=c;
this.localAnchorA.SetV(this.bodyA.GetLocalPoint(d));
this.localAnchorB.SetV(this.bodyB.GetLocalPoint(d))
};
Box2D.inherit(s,Box2D.Dynamics.Joints.b2Joint);
s.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
s.b2GearJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,
arguments);
this.m_groundAnchor1=new f;
this.m_groundAnchor2=new f;
this.m_localAnchor1=new f;
this.m_localAnchor2=new f;
this.m_J=new B
};
s.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchor1)
};
s.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor2)
};
s.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);
return new f(b*this.m_impulse*this.m_J.linearB.x,b*this.m_impulse*this.m_J.linearB.y)
};
s.prototype.GetReactionTorque=function(b){
void 0===
b&&(b=0);
var c=this.m_bodyB.m_xf.R,d=this.m_localAnchor1.x-this.m_bodyB.m_sweep.localCenter.x,e=this.m_localAnchor1.y-this.m_bodyB.m_sweep.localCenter.y,f=c.col1.x*d+c.col2.x*e,e=c.col1.y*d+c.col2.y*e;
return b*(this.m_impulse*this.m_J.angularB-f*this.m_impulse*this.m_J.linearB.y+e*this.m_impulse*this.m_J.linearB.x)
};
s.prototype.GetRatio=function(){
return this.m_ratio
};
s.prototype.SetRatio=function(b){
void 0===b&&(b=0);
this.m_ratio=b
};
s.prototype.b2GearJoint=function(b){
this.__super.b2Joint.call(this,
b);
var c=parseInt(b.joint1.m_type),d=parseInt(b.joint2.m_type);
this.m_prismatic2=this.m_revolute2=this.m_prismatic1=this.m_revolute1=null;
var e=0,f=0;
this.m_ground1=b.joint1.GetBodyA();
this.m_bodyA=b.joint1.GetBodyB();
c==A.e_revoluteJoint?(this.m_revolute1=b.joint1 instanceof O?b.joint1:null,this.m_groundAnchor1.SetV(this.m_revolute1.m_localAnchor1),this.m_localAnchor1.SetV(this.m_revolute1.m_localAnchor2),e=this.m_revolute1.GetJointAngle()):(this.m_prismatic1=b.joint1 instanceof M?b.joint1:null,
this.m_groundAnchor1.SetV(this.m_prismatic1.m_localAnchor1),this.m_localAnchor1.SetV(this.m_prismatic1.m_localAnchor2),e=this.m_prismatic1.GetJointTranslation());
this.m_ground2=b.joint2.GetBodyA();
this.m_bodyB=b.joint2.GetBodyB();
d==A.e_revoluteJoint?(this.m_revolute2=b.joint2 instanceof O?b.joint2:null,this.m_groundAnchor2.SetV(this.m_revolute2.m_localAnchor1),this.m_localAnchor2.SetV(this.m_revolute2.m_localAnchor2),f=this.m_revolute2.GetJointAngle()):(this.m_prismatic2=b.joint2 instanceof M?b.joint2:
null,this.m_groundAnchor2.SetV(this.m_prismatic2.m_localAnchor1),this.m_localAnchor2.SetV(this.m_prismatic2.m_localAnchor2),f=this.m_prismatic2.GetJointTranslation());
this.m_ratio=b.ratio;
this.m_constant=e+this.m_ratio*f;
this.m_impulse=0
};
s.prototype.InitVelocityConstraints=function(b){
var c=this.m_ground1,d=this.m_ground2,e=this.m_bodyA,f=this.m_bodyB,g=0,j=0,l=0,m=0,r=0,y=0;
this.m_J.SetZero();
this.m_revolute1?(this.m_J.angularA=-1,y+=e.m_invI):(c=c.m_xf.R,j=this.m_prismatic1.m_localXAxis1,g=c.col1.x*
j.x+c.col2.x*j.y,j=c.col1.y*j.x+c.col2.y*j.y,c=e.m_xf.R,l=this.m_localAnchor1.x-e.m_sweep.localCenter.x,m=this.m_localAnchor1.y-e.m_sweep.localCenter.y,r=c.col1.x*l+c.col2.x*m,m=c.col1.y*l+c.col2.y*m,l=r*j-m*g,this.m_J.linearA.Set(-g,-j),this.m_J.angularA=-l,y+=e.m_invMass+e.m_invI*l*l);
this.m_revolute2?(this.m_J.angularB=-this.m_ratio,y+=this.m_ratio*this.m_ratio*f.m_invI):(c=d.m_xf.R,j=this.m_prismatic2.m_localXAxis1,g=c.col1.x*j.x+c.col2.x*j.y,j=c.col1.y*j.x+c.col2.y*j.y,c=f.m_xf.R,l=this.m_localAnchor2.x-
f.m_sweep.localCenter.x,m=this.m_localAnchor2.y-f.m_sweep.localCenter.y,r=c.col1.x*l+c.col2.x*m,m=c.col1.y*l+c.col2.y*m,l=r*j-m*g,this.m_J.linearB.Set(-this.m_ratio*g,-this.m_ratio*j),this.m_J.angularB=-this.m_ratio*l,y+=this.m_ratio*this.m_ratio*(f.m_invMass+f.m_invI*l*l));
this.m_mass=0<y?1/y:0;
b.warmStarting?(e.m_linearVelocity.x+=e.m_invMass*this.m_impulse*this.m_J.linearA.x,e.m_linearVelocity.y+=e.m_invMass*this.m_impulse*this.m_J.linearA.y,e.m_angularVelocity+=e.m_invI*this.m_impulse*this.m_J.angularA,
f.m_linearVelocity.x+=f.m_invMass*this.m_impulse*this.m_J.linearB.x,f.m_linearVelocity.y+=f.m_invMass*this.m_impulse*this.m_J.linearB.y,f.m_angularVelocity+=f.m_invI*this.m_impulse*this.m_J.angularB):this.m_impulse=0
};
s.prototype.SolveVelocityConstraints=function(){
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
s.prototype.SolvePositionConstraints=function(){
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
case A.e_mouseJoint:c=new E(b instanceof J?b:null);
break;
case A.e_prismaticJoint:c=new M(b instanceof R?b:null);
break;
case A.e_revoluteJoint:c=new O(b instanceof Q?b:null);
break;
case A.e_pulleyJoint:c=new C(b instanceof ba?b:null);
break;
case A.e_gearJoint:c=new s(b instanceof z?b:null);
break;
case A.e_lineJoint:c=new x(b instanceof I?b:null);
break;
case A.e_weldJoint:c=new Z(b instanceof U?b:null);
break;
case A.e_frictionJoint:c=new j(b instanceof r?b:null)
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
G.b2JointDef=function(){

};
G.prototype.b2JointDef=function(){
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
var g=c.m_sweep.c.y+l-(b.m_sweep.c.y+f),m=b.GetWorldVector(this.m_localXAxis1),r=b.m_linearVelocity,y=c.m_linearVelocity,b=b.m_angularVelocity,c=c.m_angularVelocity;
return d*-b*m.y+g*b*m.x+(m.x*(y.x+-c*
l-r.x- -b*f)+m.y*(y.y+c*j-r.y-b*e))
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
var q=this.m_localAnchor2.x-this.m_localCenterB.x,r=this.m_localAnchor2.y-this.m_localCenterB.y,j=g.col1.x*q+g.col2.x*r,r=g.col1.y*q+g.col2.y*r,q=j;
g=f.m_sweep.c.x+q-d.m_sweep.c.x-m;
j=f.m_sweep.c.y+r-d.m_sweep.c.y-n;
this.m_invMassA=d.m_invMass;
this.m_invMassB=f.m_invMass;
this.m_invIA=d.m_invI;
this.m_invIB=f.m_invI;
this.m_axis.SetV(e.MulMV(l.R,this.m_localXAxis1));
this.m_a1=
(g+m)*this.m_axis.y-(j+n)*this.m_axis.x;
this.m_a2=q*this.m_axis.y-r*this.m_axis.x;
this.m_motorMass=this.m_invMassA+this.m_invMassB+this.m_invIA*this.m_a1*this.m_a1+this.m_invIB*this.m_a2*this.m_a2;
this.m_motorMass=this.m_motorMass>Number.MIN_VALUE?1/this.m_motorMass:0;
this.m_perp.SetV(e.MulMV(l.R,this.m_localYAxis1));
this.m_s1=(g+m)*this.m_perp.y-(j+n)*this.m_perp.x;
this.m_s2=q*this.m_perp.y-r*this.m_perp.x;
l=this.m_invMassA;
m=this.m_invMassB;
n=this.m_invIA;
q=this.m_invIB;
this.m_K.col1.x=l+m+n*this.m_s1*
this.m_s1+q*this.m_s2*this.m_s2;
this.m_K.col1.y=n*this.m_s1*this.m_a1+q*this.m_s2*this.m_a2;
this.m_K.col2.x=this.m_K.col1.y;
this.m_K.col2.y=l+m+n*this.m_a1*this.m_a1+q*this.m_a2*this.m_a2;
this.m_enableLimit?(g=this.m_axis.x*g+this.m_axis.y*j,e.Abs(this.m_upperTranslation-this.m_lowerTranslation)<2*b.b2_linearSlop?this.m_limitState=A.e_equalLimits:g<=this.m_lowerTranslation?this.m_limitState!=A.e_atLowerLimit&&(this.m_limitState=A.e_atLowerLimit,this.m_impulse.y=0):g>=this.m_upperTranslation?this.m_limitState!=
A.e_atUpperLimit&&(this.m_limitState=A.e_atUpperLimit,this.m_impulse.y=0):(this.m_limitState=A.e_inactiveLimit,this.m_impulse.y=0)):this.m_limitState=A.e_inactiveLimit;
!1==this.m_enableMotor&&(this.m_motorImpulse=0);
c.warmStarting?(this.m_impulse.x*=c.dtRatio,this.m_impulse.y*=c.dtRatio,this.m_motorImpulse*=c.dtRatio,c=this.m_impulse.x*this.m_perp.x+(this.m_motorImpulse+this.m_impulse.y)*this.m_axis.x,g=this.m_impulse.x*this.m_perp.y+(this.m_motorImpulse+this.m_impulse.y)*this.m_axis.y,j=this.m_impulse.x*
this.m_s1+(this.m_motorImpulse+this.m_impulse.y)*this.m_a1,l=this.m_impulse.x*this.m_s2+(this.m_motorImpulse+this.m_impulse.y)*this.m_a2,d.m_linearVelocity.x-=this.m_invMassA*c,d.m_linearVelocity.y-=this.m_invMassA*g,d.m_angularVelocity-=this.m_invIA*j,f.m_linearVelocity.x+=this.m_invMassB*c,f.m_linearVelocity.y+=this.m_invMassB*g,f.m_angularVelocity+=this.m_invIB*l):(this.m_impulse.SetZero(),this.m_motorImpulse=0)
};
x.prototype.SolveVelocityConstraints=function(b){
var c=this.m_bodyA,d=this.m_bodyB,
g=c.m_linearVelocity,j=c.m_angularVelocity,l=d.m_linearVelocity,m=d.m_angularVelocity,n=0,q=0,r=0,y=0;
this.m_enableMotor&&this.m_limitState!=A.e_equalLimits&&(y=this.m_motorMass*(this.m_motorSpeed-(this.m_axis.x*(l.x-g.x)+this.m_axis.y*(l.y-g.y)+this.m_a2*m-this.m_a1*j)),n=this.m_motorImpulse,q=b.dt*this.m_maxMotorForce,this.m_motorImpulse=e.Clamp(this.m_motorImpulse+y,-q,q),y=this.m_motorImpulse-n,n=y*this.m_axis.x,q=y*this.m_axis.y,r=y*this.m_a1,y*=this.m_a2,g.x-=this.m_invMassA*n,g.y-=this.m_invMassA*
q,j-=this.m_invIA*r,l.x+=this.m_invMassB*n,l.y+=this.m_invMassB*q,m+=this.m_invIB*y);
q=this.m_perp.x*(l.x-g.x)+this.m_perp.y*(l.y-g.y)+this.m_s2*m-this.m_s1*j;
this.m_enableLimit&&this.m_limitState!=A.e_inactiveLimit?(r=this.m_axis.x*(l.x-g.x)+this.m_axis.y*(l.y-g.y)+this.m_a2*m-this.m_a1*j,n=this.m_impulse.Copy(),b=this.m_K.Solve(new f,-q,-r),this.m_impulse.Add(b),this.m_limitState==A.e_atLowerLimit?this.m_impulse.y=e.Max(this.m_impulse.y,0):this.m_limitState==A.e_atUpperLimit&&(this.m_impulse.y=
e.Min(this.m_impulse.y,0)),q=-q-(this.m_impulse.y-n.y)*this.m_K.col2.x,r=0!=this.m_K.col1.x?q/this.m_K.col1.x+n.x:n.x,this.m_impulse.x=r,b.x=this.m_impulse.x-n.x,b.y=this.m_impulse.y-n.y,n=b.x*this.m_perp.x+b.y*this.m_axis.x,q=b.x*this.m_perp.y+b.y*this.m_axis.y,r=b.x*this.m_s1+b.y*this.m_a1,y=b.x*this.m_s2+b.y*this.m_a2):(b=0!=this.m_K.col1.x?-q/this.m_K.col1.x:0,this.m_impulse.x+=b,n=b*this.m_perp.x,q=b*this.m_perp.y,r=b*this.m_s1,y=b*this.m_s2);
g.x-=this.m_invMassA*n;
g.y-=this.m_invMassA*q;
j-=
this.m_invIA*r;
l.x+=this.m_invMassB*n;
l.y+=this.m_invMassB*q;
m+=this.m_invIB*y;
c.m_linearVelocity.SetV(g);
c.m_angularVelocity=j;
d.m_linearVelocity.SetV(l);
d.m_angularVelocity=m
};
x.prototype.SolvePositionConstraints=function(){
var d=this.m_bodyA,g=this.m_bodyB,j=d.m_sweep.c,l=d.m_sweep.a,m=g.m_sweep.c,r=g.m_sweep.a,s,n=0,q=0,x=0,y=0,z=0,A=0,q=!1,B=0,C=c.FromAngle(l),x=c.FromAngle(r);
s=C;
var A=this.m_localAnchor1.x-this.m_localCenterA.x,D=this.m_localAnchor1.y-this.m_localCenterA.y,n=s.col1.x*A+s.col2.x*
D,D=s.col1.y*A+s.col2.y*D,A=n;
s=x;
x=this.m_localAnchor2.x-this.m_localCenterB.x;
y=this.m_localAnchor2.y-this.m_localCenterB.y;
n=s.col1.x*x+s.col2.x*y;
y=s.col1.y*x+s.col2.y*y;
x=n;
s=m.x+x-j.x-A;
n=m.y+y-j.y-D;
if(this.m_enableLimit){
this.m_axis=e.MulMV(C,this.m_localXAxis1);
this.m_a1=(s+A)*this.m_axis.y-(n+D)*this.m_axis.x;
this.m_a2=x*this.m_axis.y-y*this.m_axis.x;
var E=this.m_axis.x*s+this.m_axis.y*n;
e.Abs(this.m_upperTranslation-this.m_lowerTranslation)<2*b.b2_linearSlop?(B=e.Clamp(E,-b.b2_maxLinearCorrection,
b.b2_maxLinearCorrection),z=e.Abs(E),q=!0):E<=this.m_lowerTranslation?(B=e.Clamp(E-this.m_lowerTranslation+b.b2_linearSlop,-b.b2_maxLinearCorrection,0),z=this.m_lowerTranslation-E,q=!0):E>=this.m_upperTranslation&&(B=e.Clamp(E-this.m_upperTranslation+b.b2_linearSlop,0,b.b2_maxLinearCorrection),z=E-this.m_upperTranslation,q=!0)
}this.m_perp=e.MulMV(C,this.m_localYAxis1);
this.m_s1=(s+A)*this.m_perp.y-(n+D)*this.m_perp.x;
this.m_s2=x*this.m_perp.y-y*this.m_perp.x;
C=new f;
D=this.m_perp.x*s+this.m_perp.y*
n;
z=e.Max(z,e.Abs(D));
A=0;
q?(q=this.m_invMassA,x=this.m_invMassB,y=this.m_invIA,s=this.m_invIB,this.m_K.col1.x=q+x+y*this.m_s1*this.m_s1+s*this.m_s2*this.m_s2,this.m_K.col1.y=y*this.m_s1*this.m_a1+s*this.m_s2*this.m_a2,this.m_K.col2.x=this.m_K.col1.y,this.m_K.col2.y=q+x+y*this.m_a1*this.m_a1+s*this.m_a2*this.m_a2,this.m_K.Solve(C,-D,-B)):(q=this.m_invMassA,x=this.m_invMassB,y=this.m_invIA,s=this.m_invIB,B=q+x+y*this.m_s1*this.m_s1+s*this.m_s2*this.m_s2,C.x=0!=B?-D/B:0,C.y=0);
B=C.x*this.m_perp.x+C.y*
this.m_axis.x;
q=C.x*this.m_perp.y+C.y*this.m_axis.y;
D=C.x*this.m_s1+C.y*this.m_a1;
C=C.x*this.m_s2+C.y*this.m_a2;
j.x-=this.m_invMassA*B;
j.y-=this.m_invMassA*q;
l-=this.m_invIA*D;
m.x+=this.m_invMassB*B;
m.y+=this.m_invMassB*q;
r+=this.m_invIB*C;
d.m_sweep.a=l;
g.m_sweep.a=r;
d.SynchronizeTransform();
g.SynchronizeTransform();
return z<=b.b2_linearSlop&&A<=b.b2_angularSlop
};
Box2D.inherit(I,Box2D.Dynamics.Joints.b2JointDef);
I.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
I.b2LineJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,
arguments);
this.localAnchorA=new f;
this.localAnchorB=new f;
this.localAxisA=new f
};
I.prototype.b2LineJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=A.e_lineJoint;
this.localAxisA.Set(1,0);
this.enableLimit=!1;
this.upperTranslation=this.lowerTranslation=0;
this.enableMotor=!1;
this.motorSpeed=this.maxMotorForce=0
};
I.prototype.Initialize=function(b,c,d,e){
this.bodyA=b;
this.bodyB=c;
this.localAnchorA=this.bodyA.GetLocalPoint(d);
this.localAnchorB=this.bodyB.GetLocalPoint(d);
this.localAxisA=
this.bodyA.GetLocalVector(e)
};
Box2D.inherit(E,Box2D.Dynamics.Joints.b2Joint);
E.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
E.b2MouseJoint=function(){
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
E.prototype.GetAnchorA=function(){
return this.m_target
};
E.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor)
};

E.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);
return new f(b*this.m_impulse.x,b*this.m_impulse.y)
};
E.prototype.GetReactionTorque=function(){
return 0
};
E.prototype.GetTarget=function(){
return this.m_target
};
E.prototype.SetTarget=function(b){
!1==this.m_bodyB.IsAwake()&&this.m_bodyB.SetAwake(!0);
this.m_target=b
};
E.prototype.GetMaxForce=function(){
return this.m_maxForce
};
E.prototype.SetMaxForce=function(b){
void 0===b&&(b=0);
this.m_maxForce=b
};
E.prototype.GetFrequency=function(){
return this.m_frequencyHz
};

E.prototype.SetFrequency=function(b){
void 0===b&&(b=0);
this.m_frequencyHz=b
};
E.prototype.GetDampingRatio=function(){
return this.m_dampingRatio
};
E.prototype.SetDampingRatio=function(b){
void 0===b&&(b=0);
this.m_dampingRatio=b
};
E.prototype.b2MouseJoint=function(b){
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
E.prototype.InitVelocityConstraints=function(b){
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
E.prototype.SolveVelocityConstraints=function(b){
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
E.prototype.SolvePositionConstraints=function(){
return!0
};
Box2D.inherit(J,Box2D.Dynamics.Joints.b2JointDef);
J.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
J.b2MouseJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,arguments);
this.target=new f
};
J.prototype.b2MouseJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=A.e_mouseJoint;
this.maxForce=0;
this.frequencyHz=5;
this.dampingRatio=0.7
};
Box2D.inherit(M,Box2D.Dynamics.Joints.b2Joint);

M.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
M.b2PrismaticJoint=function(){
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
M.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchor1)
};
M.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor2)
};

M.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);
return new f(b*(this.m_impulse.x*this.m_perp.x+(this.m_motorImpulse+this.m_impulse.z)*this.m_axis.x),b*(this.m_impulse.x*this.m_perp.y+(this.m_motorImpulse+this.m_impulse.z)*this.m_axis.y))
};
M.prototype.GetReactionTorque=function(b){
void 0===b&&(b=0);
return b*this.m_impulse.y
};
M.prototype.GetJointTranslation=function(){
var b=this.m_bodyA,c=this.m_bodyB,d=b.GetWorldPoint(this.m_localAnchor1),e=c.GetWorldPoint(this.m_localAnchor2),c=e.x-d.x,
d=e.y-d.y,b=b.GetWorldVector(this.m_localXAxis1);
return b.x*c+b.y*d
};
M.prototype.GetJointSpeed=function(){
var b=this.m_bodyA,c=this.m_bodyB,d;
d=b.m_xf.R;
var e=this.m_localAnchor1.x-b.m_sweep.localCenter.x,f=this.m_localAnchor1.y-b.m_sweep.localCenter.y,g=d.col1.x*e+d.col2.x*f,f=d.col1.y*e+d.col2.y*f,e=g;
d=c.m_xf.R;
var j=this.m_localAnchor2.x-c.m_sweep.localCenter.x,l=this.m_localAnchor2.y-c.m_sweep.localCenter.y,g=d.col1.x*j+d.col2.x*l,l=d.col1.y*j+d.col2.y*l,j=g;
d=c.m_sweep.c.x+j-(b.m_sweep.c.x+
e);
var g=c.m_sweep.c.y+l-(b.m_sweep.c.y+f),m=b.GetWorldVector(this.m_localXAxis1),r=b.m_linearVelocity,y=c.m_linearVelocity,b=b.m_angularVelocity,c=c.m_angularVelocity;
return d*-b*m.y+g*b*m.x+(m.x*(y.x+-c*l-r.x- -b*f)+m.y*(y.y+c*j-r.y-b*e))
};
M.prototype.IsLimitEnabled=function(){
return this.m_enableLimit
};
M.prototype.EnableLimit=function(b){
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_enableLimit=b
};
M.prototype.GetLowerLimit=function(){
return this.m_lowerTranslation
};
M.prototype.GetUpperLimit=
function(){
return this.m_upperTranslation
};
M.prototype.SetLimits=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_lowerTranslation=b;
this.m_upperTranslation=c
};
M.prototype.IsMotorEnabled=function(){
return this.m_enableMotor
};
M.prototype.EnableMotor=function(b){
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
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
M.prototype.SetMaxMotorForce=function(b){
void 0===b&&(b=0);
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_maxMotorForce=b
};
M.prototype.GetMotorForce=function(){
return this.m_motorImpulse
};
M.prototype.b2PrismaticJoint=function(b){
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
M.prototype.InitVelocityConstraints=function(c){
var d=this.m_bodyA,
f=this.m_bodyB,g,j=0;
this.m_localCenterA.SetV(d.GetLocalCenter());
this.m_localCenterB.SetV(f.GetLocalCenter());
var l=d.GetTransform();
f.GetTransform();
g=d.m_xf.R;
var m=this.m_localAnchor1.x-this.m_localCenterA.x,n=this.m_localAnchor1.y-this.m_localCenterA.y,j=g.col1.x*m+g.col2.x*n,n=g.col1.y*m+g.col2.y*n,m=j;
g=f.m_xf.R;
var q=this.m_localAnchor2.x-this.m_localCenterB.x,r=this.m_localAnchor2.y-this.m_localCenterB.y,j=g.col1.x*q+g.col2.x*r,r=g.col1.y*q+g.col2.y*r,q=j;
g=f.m_sweep.c.x+q-d.m_sweep.c.x-
m;
j=f.m_sweep.c.y+r-d.m_sweep.c.y-n;
this.m_invMassA=d.m_invMass;
this.m_invMassB=f.m_invMass;
this.m_invIA=d.m_invI;
this.m_invIB=f.m_invI;
this.m_axis.SetV(e.MulMV(l.R,this.m_localXAxis1));
this.m_a1=(g+m)*this.m_axis.y-(j+n)*this.m_axis.x;
this.m_a2=q*this.m_axis.y-r*this.m_axis.x;
this.m_motorMass=this.m_invMassA+this.m_invMassB+this.m_invIA*this.m_a1*this.m_a1+this.m_invIB*this.m_a2*this.m_a2;
this.m_motorMass>Number.MIN_VALUE&&(this.m_motorMass=1/this.m_motorMass);
this.m_perp.SetV(e.MulMV(l.R,this.m_localYAxis1));

this.m_s1=(g+m)*this.m_perp.y-(j+n)*this.m_perp.x;
this.m_s2=q*this.m_perp.y-r*this.m_perp.x;
l=this.m_invMassA;
m=this.m_invMassB;
n=this.m_invIA;
q=this.m_invIB;
this.m_K.col1.x=l+m+n*this.m_s1*this.m_s1+q*this.m_s2*this.m_s2;
this.m_K.col1.y=n*this.m_s1+q*this.m_s2;
this.m_K.col1.z=n*this.m_s1*this.m_a1+q*this.m_s2*this.m_a2;
this.m_K.col2.x=this.m_K.col1.y;
this.m_K.col2.y=n+q;
this.m_K.col2.z=n*this.m_a1+q*this.m_a2;
this.m_K.col3.x=this.m_K.col1.z;
this.m_K.col3.y=this.m_K.col2.z;
this.m_K.col3.z=l+m+n*this.m_a1*
this.m_a1+q*this.m_a2*this.m_a2;
this.m_enableLimit?(g=this.m_axis.x*g+this.m_axis.y*j,e.Abs(this.m_upperTranslation-this.m_lowerTranslation)<2*b.b2_linearSlop?this.m_limitState=A.e_equalLimits:g<=this.m_lowerTranslation?this.m_limitState!=A.e_atLowerLimit&&(this.m_limitState=A.e_atLowerLimit,this.m_impulse.z=0):g>=this.m_upperTranslation?this.m_limitState!=A.e_atUpperLimit&&(this.m_limitState=A.e_atUpperLimit,this.m_impulse.z=0):(this.m_limitState=A.e_inactiveLimit,this.m_impulse.z=0)):this.m_limitState=
A.e_inactiveLimit;
!1==this.m_enableMotor&&(this.m_motorImpulse=0);
c.warmStarting?(this.m_impulse.x*=c.dtRatio,this.m_impulse.y*=c.dtRatio,this.m_motorImpulse*=c.dtRatio,c=this.m_impulse.x*this.m_perp.x+(this.m_motorImpulse+this.m_impulse.z)*this.m_axis.x,g=this.m_impulse.x*this.m_perp.y+(this.m_motorImpulse+this.m_impulse.z)*this.m_axis.y,j=this.m_impulse.x*this.m_s1+this.m_impulse.y+(this.m_motorImpulse+this.m_impulse.z)*this.m_a1,l=this.m_impulse.x*this.m_s2+this.m_impulse.y+(this.m_motorImpulse+
this.m_impulse.z)*this.m_a2,d.m_linearVelocity.x-=this.m_invMassA*c,d.m_linearVelocity.y-=this.m_invMassA*g,d.m_angularVelocity-=this.m_invIA*j,f.m_linearVelocity.x+=this.m_invMassB*c,f.m_linearVelocity.y+=this.m_invMassB*g,f.m_angularVelocity+=this.m_invIB*l):(this.m_impulse.SetZero(),this.m_motorImpulse=0)
};
M.prototype.SolveVelocityConstraints=function(b){
var c=this.m_bodyA,d=this.m_bodyB,j=c.m_linearVelocity,l=c.m_angularVelocity,m=d.m_linearVelocity,r=d.m_angularVelocity,n=0,q=0,s=0,y=0;
this.m_enableMotor&&
this.m_limitState!=A.e_equalLimits&&(y=this.m_motorMass*(this.m_motorSpeed-(this.m_axis.x*(m.x-j.x)+this.m_axis.y*(m.y-j.y)+this.m_a2*r-this.m_a1*l)),n=this.m_motorImpulse,b=b.dt*this.m_maxMotorForce,this.m_motorImpulse=e.Clamp(this.m_motorImpulse+y,-b,b),y=this.m_motorImpulse-n,n=y*this.m_axis.x,q=y*this.m_axis.y,s=y*this.m_a1,y*=this.m_a2,j.x-=this.m_invMassA*n,j.y-=this.m_invMassA*q,l-=this.m_invIA*s,m.x+=this.m_invMassB*n,m.y+=this.m_invMassB*q,r+=this.m_invIB*y);
s=this.m_perp.x*(m.x-j.x)+this.m_perp.y*
(m.y-j.y)+this.m_s2*r-this.m_s1*l;
q=r-l;
this.m_enableLimit&&this.m_limitState!=A.e_inactiveLimit?(b=this.m_axis.x*(m.x-j.x)+this.m_axis.y*(m.y-j.y)+this.m_a2*r-this.m_a1*l,n=this.m_impulse.Copy(),b=this.m_K.Solve33(new g,-s,-q,-b),this.m_impulse.Add(b),this.m_limitState==A.e_atLowerLimit?this.m_impulse.z=e.Max(this.m_impulse.z,0):this.m_limitState==A.e_atUpperLimit&&(this.m_impulse.z=e.Min(this.m_impulse.z,0)),s=-s-(this.m_impulse.z-n.z)*this.m_K.col3.x,q=-q-(this.m_impulse.z-n.z)*this.m_K.col3.y,
q=this.m_K.Solve22(new f,s,q),q.x+=n.x,q.y+=n.y,this.m_impulse.x=q.x,this.m_impulse.y=q.y,b.x=this.m_impulse.x-n.x,b.y=this.m_impulse.y-n.y,b.z=this.m_impulse.z-n.z,n=b.x*this.m_perp.x+b.z*this.m_axis.x,q=b.x*this.m_perp.y+b.z*this.m_axis.y,s=b.x*this.m_s1+b.y+b.z*this.m_a1,y=b.x*this.m_s2+b.y+b.z*this.m_a2):(b=this.m_K.Solve22(new f,-s,-q),this.m_impulse.x+=b.x,this.m_impulse.y+=b.y,n=b.x*this.m_perp.x,q=b.x*this.m_perp.y,s=b.x*this.m_s1+b.y,y=b.x*this.m_s2+b.y);
j.x-=this.m_invMassA*n;
j.y-=this.m_invMassA*
q;
l-=this.m_invIA*s;
m.x+=this.m_invMassB*n;
m.y+=this.m_invMassB*q;
r+=this.m_invIB*y;
c.m_linearVelocity.SetV(j);
c.m_angularVelocity=l;
d.m_linearVelocity.SetV(m);
d.m_angularVelocity=r
};
M.prototype.SolvePositionConstraints=function(){
var d=this.m_bodyA,j=this.m_bodyB,l=d.m_sweep.c,m=d.m_sweep.a,r=j.m_sweep.c,s=j.m_sweep.a,x,n=0,q=0,z=0,y=0,A=0,q=!1,B=0,C=c.FromAngle(m),D=c.FromAngle(s);
x=C;
var A=this.m_localAnchor1.x-this.m_localCenterA.x,E=this.m_localAnchor1.y-this.m_localCenterA.y,n=x.col1.x*A+x.col2.x*
E,E=x.col1.y*A+x.col2.y*E,A=n;
x=D;
D=this.m_localAnchor2.x-this.m_localCenterB.x;
z=this.m_localAnchor2.y-this.m_localCenterB.y;
n=x.col1.x*D+x.col2.x*z;
z=x.col1.y*D+x.col2.y*z;
D=n;
x=r.x+D-l.x-A;
n=r.y+z-l.y-E;
if(this.m_enableLimit){
this.m_axis=e.MulMV(C,this.m_localXAxis1);
this.m_a1=(x+A)*this.m_axis.y-(n+E)*this.m_axis.x;
this.m_a2=D*this.m_axis.y-z*this.m_axis.x;
var G=this.m_axis.x*x+this.m_axis.y*n;
e.Abs(this.m_upperTranslation-this.m_lowerTranslation)<2*b.b2_linearSlop?(B=e.Clamp(G,-b.b2_maxLinearCorrection,
b.b2_maxLinearCorrection),y=e.Abs(G),q=!0):G<=this.m_lowerTranslation?(B=e.Clamp(G-this.m_lowerTranslation+b.b2_linearSlop,-b.b2_maxLinearCorrection,0),y=this.m_lowerTranslation-G,q=!0):G>=this.m_upperTranslation&&(B=e.Clamp(G-this.m_upperTranslation+b.b2_linearSlop,0,b.b2_maxLinearCorrection),y=G-this.m_upperTranslation,q=!0)
}this.m_perp=e.MulMV(C,this.m_localYAxis1);
this.m_s1=(x+A)*this.m_perp.y-(n+E)*this.m_perp.x;
this.m_s2=D*this.m_perp.y-z*this.m_perp.x;
C=new g;
E=this.m_perp.x*x+this.m_perp.y*
n;
D=s-m-this.m_refAngle;
y=e.Max(y,e.Abs(E));
A=e.Abs(D);
q?(q=this.m_invMassA,z=this.m_invMassB,x=this.m_invIA,n=this.m_invIB,this.m_K.col1.x=q+z+x*this.m_s1*this.m_s1+n*this.m_s2*this.m_s2,this.m_K.col1.y=x*this.m_s1+n*this.m_s2,this.m_K.col1.z=x*this.m_s1*this.m_a1+n*this.m_s2*this.m_a2,this.m_K.col2.x=this.m_K.col1.y,this.m_K.col2.y=x+n,this.m_K.col2.z=x*this.m_a1+n*this.m_a2,this.m_K.col3.x=this.m_K.col1.z,this.m_K.col3.y=this.m_K.col2.z,this.m_K.col3.z=q+z+x*this.m_a1*this.m_a1+n*this.m_a2*this.m_a2,
this.m_K.Solve33(C,-E,-D,-B)):(q=this.m_invMassA,z=this.m_invMassB,x=this.m_invIA,n=this.m_invIB,B=x*this.m_s1+n*this.m_s2,G=x+n,this.m_K.col1.Set(q+z+x*this.m_s1*this.m_s1+n*this.m_s2*this.m_s2,B,0),this.m_K.col2.Set(B,G,0),B=this.m_K.Solve22(new f,-E,-D),C.x=B.x,C.y=B.y,C.z=0);
B=C.x*this.m_perp.x+C.z*this.m_axis.x;
q=C.x*this.m_perp.y+C.z*this.m_axis.y;
E=C.x*this.m_s1+C.y+C.z*this.m_a1;
C=C.x*this.m_s2+C.y+C.z*this.m_a2;
l.x-=this.m_invMassA*B;
l.y-=this.m_invMassA*q;
m-=this.m_invIA*E;
r.x+=this.m_invMassB*
B;
r.y+=this.m_invMassB*q;
s+=this.m_invIB*C;
d.m_sweep.a=m;
j.m_sweep.a=s;
d.SynchronizeTransform();
j.SynchronizeTransform();
return y<=b.b2_linearSlop&&A<=b.b2_angularSlop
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
var m=this.m_localAnchor2.x-e.m_sweep.localCenter.x,q=this.m_localAnchor2.y-e.m_sweep.localCenter.y,
l=f.col1.x*m+f.col2.x*q,q=f.col1.y*m+f.col2.y*q,m=l;
f=e.m_sweep.c.x+m;
var l=e.m_sweep.c.y+q,r=this.m_ground.m_xf.position.x+this.m_groundAnchor2.x,y=this.m_ground.m_xf.position.y+this.m_groundAnchor2.y;
this.m_u1.Set(d.m_sweep.c.x+g-(this.m_ground.m_xf.position.x+this.m_groundAnchor1.x),d.m_sweep.c.y+j-(this.m_ground.m_xf.position.y+this.m_groundAnchor1.y));
this.m_u2.Set(f-r,l-y);
f=this.m_u1.Length();
l=this.m_u2.Length();
f>b.b2_linearSlop?this.m_u1.Multiply(1/f):this.m_u1.SetZero();
l>b.b2_linearSlop?
this.m_u2.Multiply(1/l):this.m_u2.SetZero();
0<this.m_constant-f-this.m_ratio*l?(this.m_state=A.e_inactiveLimit,this.m_impulse=0):this.m_state=A.e_atUpperLimit;
f<this.m_maxLength1?(this.m_limitState1=A.e_inactiveLimit,this.m_limitImpulse1=0):this.m_limitState1=A.e_atUpperLimit;
l<this.m_maxLength2?(this.m_limitState2=A.e_inactiveLimit,this.m_limitImpulse2=0):this.m_limitState2=A.e_atUpperLimit;
f=g*this.m_u1.y-j*this.m_u1.x;
l=m*this.m_u2.y-q*this.m_u2.x;
this.m_limitMass1=d.m_invMass+d.m_invI*f*f;
this.m_limitMass2=
e.m_invMass+e.m_invI*l*l;
this.m_pulleyMass=this.m_limitMass1+this.m_ratio*this.m_ratio*this.m_limitMass2;
this.m_limitMass1=1/this.m_limitMass1;
this.m_limitMass2=1/this.m_limitMass2;
this.m_pulleyMass=1/this.m_pulleyMass;
c.warmStarting?(this.m_impulse*=c.dtRatio,this.m_limitImpulse1*=c.dtRatio,this.m_limitImpulse2*=c.dtRatio,c=(-this.m_impulse-this.m_limitImpulse1)*this.m_u1.x,f=(-this.m_impulse-this.m_limitImpulse1)*this.m_u1.y,l=(-this.m_ratio*this.m_impulse-this.m_limitImpulse2)*this.m_u2.x,r=(-this.m_ratio*
this.m_impulse-this.m_limitImpulse2)*this.m_u2.y,d.m_linearVelocity.x+=d.m_invMass*c,d.m_linearVelocity.y+=d.m_invMass*f,d.m_angularVelocity+=d.m_invI*(g*f-j*c),e.m_linearVelocity.x+=e.m_invMass*l,e.m_linearVelocity.y+=e.m_invMass*r,e.m_angularVelocity+=e.m_invI*(m*r-q*l)):this.m_limitImpulse2=this.m_limitImpulse1=this.m_impulse=0
};
C.prototype.SolveVelocityConstraints=function(){
var b=this.m_bodyA,c=this.m_bodyB,d;
d=b.m_xf.R;
var f=this.m_localAnchor1.x-b.m_sweep.localCenter.x,g=this.m_localAnchor1.y-
b.m_sweep.localCenter.y,j=d.col1.x*f+d.col2.x*g,g=d.col1.y*f+d.col2.y*g,f=j;
d=c.m_xf.R;
var l=this.m_localAnchor2.x-c.m_sweep.localCenter.x,m=this.m_localAnchor2.y-c.m_sweep.localCenter.y,j=d.col1.x*l+d.col2.x*m,m=d.col1.y*l+d.col2.y*m,l=j,q=0,r=0;
this.m_state==A.e_atUpperLimit&&(d=b.m_linearVelocity.x+-b.m_angularVelocity*g,j=b.m_linearVelocity.y+b.m_angularVelocity*f,q=c.m_linearVelocity.x+-c.m_angularVelocity*m,r=c.m_linearVelocity.y+c.m_angularVelocity*l,d=-(this.m_u1.x*d+this.m_u1.y*j)-this.m_ratio*
(this.m_u2.x*q+this.m_u2.y*r),r=this.m_pulleyMass*-d,d=this.m_impulse,this.m_impulse=e.Max(0,this.m_impulse+r),r=this.m_impulse-d,d=-r*this.m_u1.x,j=-r*this.m_u1.y,q=-this.m_ratio*r*this.m_u2.x,r=-this.m_ratio*r*this.m_u2.y,b.m_linearVelocity.x+=b.m_invMass*d,b.m_linearVelocity.y+=b.m_invMass*j,b.m_angularVelocity+=b.m_invI*(f*j-g*d),c.m_linearVelocity.x+=c.m_invMass*q,c.m_linearVelocity.y+=c.m_invMass*r,c.m_angularVelocity+=c.m_invI*(l*r-m*q));
this.m_limitState1==A.e_atUpperLimit&&(d=b.m_linearVelocity.x+
-b.m_angularVelocity*g,j=b.m_linearVelocity.y+b.m_angularVelocity*f,d=-(this.m_u1.x*d+this.m_u1.y*j),r=-this.m_limitMass1*d,d=this.m_limitImpulse1,this.m_limitImpulse1=e.Max(0,this.m_limitImpulse1+r),r=this.m_limitImpulse1-d,d=-r*this.m_u1.x,j=-r*this.m_u1.y,b.m_linearVelocity.x+=b.m_invMass*d,b.m_linearVelocity.y+=b.m_invMass*j,b.m_angularVelocity+=b.m_invI*(f*j-g*d));
this.m_limitState2==A.e_atUpperLimit&&(q=c.m_linearVelocity.x+-c.m_angularVelocity*m,r=c.m_linearVelocity.y+c.m_angularVelocity*l,
d=-(this.m_u2.x*q+this.m_u2.y*r),r=-this.m_limitMass2*d,d=this.m_limitImpulse2,this.m_limitImpulse2=e.Max(0,this.m_limitImpulse2+r),r=this.m_limitImpulse2-d,q=-r*this.m_u2.x,r=-r*this.m_u2.y,c.m_linearVelocity.x+=c.m_invMass*q,c.m_linearVelocity.y+=c.m_invMass*r,c.m_angularVelocity+=c.m_invI*(l*r-m*q))
};
C.prototype.SolvePositionConstraints=function(){
var c=this.m_bodyA,d=this.m_bodyB,f,g=this.m_ground.m_xf.position.x+this.m_groundAnchor1.x,j=this.m_ground.m_xf.position.y+this.m_groundAnchor1.y,l=
this.m_ground.m_xf.position.x+this.m_groundAnchor2.x,m=this.m_ground.m_xf.position.y+this.m_groundAnchor2.y,n=0,q=0,r=0,y=0,s=0,x=0,z=0,B=0;
this.m_state==A.e_atUpperLimit&&(f=c.m_xf.R,n=this.m_localAnchor1.x-c.m_sweep.localCenter.x,q=this.m_localAnchor1.y-c.m_sweep.localCenter.y,s=f.col1.x*n+f.col2.x*q,q=f.col1.y*n+f.col2.y*q,n=s,f=d.m_xf.R,r=this.m_localAnchor2.x-d.m_sweep.localCenter.x,y=this.m_localAnchor2.y-d.m_sweep.localCenter.y,s=f.col1.x*r+f.col2.x*y,y=f.col1.y*r+f.col2.y*y,r=s,f=c.m_sweep.c.x+
n,s=c.m_sweep.c.y+q,x=d.m_sweep.c.x+r,z=d.m_sweep.c.y+y,this.m_u1.Set(f-g,s-j),this.m_u2.Set(x-l,z-m),f=this.m_u1.Length(),s=this.m_u2.Length(),f>b.b2_linearSlop?this.m_u1.Multiply(1/f):this.m_u1.SetZero(),s>b.b2_linearSlop?this.m_u2.Multiply(1/s):this.m_u2.SetZero(),f=this.m_constant-f-this.m_ratio*s,B=e.Max(B,-f),f=e.Clamp(f+b.b2_linearSlop,-b.b2_maxLinearCorrection,0),z=-this.m_pulleyMass*f,f=-z*this.m_u1.x,s=-z*this.m_u1.y,x=-this.m_ratio*z*this.m_u2.x,z=-this.m_ratio*z*this.m_u2.y,c.m_sweep.c.x+=
c.m_invMass*f,c.m_sweep.c.y+=c.m_invMass*s,c.m_sweep.a+=c.m_invI*(n*s-q*f),d.m_sweep.c.x+=d.m_invMass*x,d.m_sweep.c.y+=d.m_invMass*z,d.m_sweep.a+=d.m_invI*(r*z-y*x),c.SynchronizeTransform(),d.SynchronizeTransform());
this.m_limitState1==A.e_atUpperLimit&&(f=c.m_xf.R,n=this.m_localAnchor1.x-c.m_sweep.localCenter.x,q=this.m_localAnchor1.y-c.m_sweep.localCenter.y,s=f.col1.x*n+f.col2.x*q,q=f.col1.y*n+f.col2.y*q,n=s,f=c.m_sweep.c.x+n,s=c.m_sweep.c.y+q,this.m_u1.Set(f-g,s-j),f=this.m_u1.Length(),f>b.b2_linearSlop?
(this.m_u1.x*=1/f,this.m_u1.y*=1/f):this.m_u1.SetZero(),f=this.m_maxLength1-f,B=e.Max(B,-f),f=e.Clamp(f+b.b2_linearSlop,-b.b2_maxLinearCorrection,0),z=-this.m_limitMass1*f,f=-z*this.m_u1.x,s=-z*this.m_u1.y,c.m_sweep.c.x+=c.m_invMass*f,c.m_sweep.c.y+=c.m_invMass*s,c.m_sweep.a+=c.m_invI*(n*s-q*f),c.SynchronizeTransform());
this.m_limitState2==A.e_atUpperLimit&&(f=d.m_xf.R,r=this.m_localAnchor2.x-d.m_sweep.localCenter.x,y=this.m_localAnchor2.y-d.m_sweep.localCenter.y,s=f.col1.x*r+f.col2.x*y,y=f.col1.y*
r+f.col2.y*y,r=s,x=d.m_sweep.c.x+r,z=d.m_sweep.c.y+y,this.m_u2.Set(x-l,z-m),s=this.m_u2.Length(),s>b.b2_linearSlop?(this.m_u2.x*=1/s,this.m_u2.y*=1/s):this.m_u2.SetZero(),f=this.m_maxLength2-s,B=e.Max(B,-f),f=e.Clamp(f+b.b2_linearSlop,-b.b2_maxLinearCorrection,0),z=-this.m_limitMass2*f,x=-z*this.m_u2.x,z=-z*this.m_u2.y,d.m_sweep.c.x+=d.m_invMass*x,d.m_sweep.c.y+=d.m_invMass*z,d.m_sweep.a+=d.m_invI*(r*z-y*x),d.SynchronizeTransform());
return B<b.b2_linearSlop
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
Box2D.inherit(O,Box2D.Dynamics.Joints.b2Joint);
O.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
O.b2RevoluteJoint=function(){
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
O.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchor1)
};
O.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor2)
};
O.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);
return new f(b*this.m_impulse.x,b*this.m_impulse.y)
};
O.prototype.GetReactionTorque=function(b){
void 0===b&&(b=0);
return b*this.m_impulse.z
};
O.prototype.GetJointAngle=function(){
return this.m_bodyB.m_sweep.a-this.m_bodyA.m_sweep.a-this.m_referenceAngle
};
O.prototype.GetJointSpeed=
function(){
return this.m_bodyB.m_angularVelocity-this.m_bodyA.m_angularVelocity
};
O.prototype.IsLimitEnabled=function(){
return this.m_enableLimit
};
O.prototype.EnableLimit=function(b){
this.m_enableLimit=b
};
O.prototype.GetLowerLimit=function(){
return this.m_lowerAngle
};
O.prototype.GetUpperLimit=function(){
return this.m_upperAngle
};
O.prototype.SetLimits=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
this.m_lowerAngle=b;
this.m_upperAngle=c
};
O.prototype.IsMotorEnabled=function(){
this.m_bodyA.SetAwake(!0);

this.m_bodyB.SetAwake(!0);
return this.m_enableMotor
};
O.prototype.EnableMotor=function(b){
this.m_enableMotor=b
};
O.prototype.SetMotorSpeed=function(b){
void 0===b&&(b=0);
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_motorSpeed=b
};
O.prototype.GetMotorSpeed=function(){
return this.m_motorSpeed
};
O.prototype.SetMaxMotorTorque=function(b){
void 0===b&&(b=0);
this.m_maxMotorTorque=b
};
O.prototype.GetMotorTorque=function(){
return this.m_maxMotorTorque
};
O.prototype.b2RevoluteJoint=function(b){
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
O.prototype.InitVelocityConstraints=function(c){
var d=this.m_bodyA,f=this.m_bodyB,g,j=0;
g=d.m_xf.R;

var l=this.m_localAnchor1.x-d.m_sweep.localCenter.x,m=this.m_localAnchor1.y-d.m_sweep.localCenter.y,j=g.col1.x*l+g.col2.x*m,m=g.col1.y*l+g.col2.y*m,l=j;
g=f.m_xf.R;
var n=this.m_localAnchor2.x-f.m_sweep.localCenter.x,q=this.m_localAnchor2.y-f.m_sweep.localCenter.y,j=g.col1.x*n+g.col2.x*q,q=g.col1.y*n+g.col2.y*q,n=j;
g=d.m_invMass;
var j=f.m_invMass,r=d.m_invI,s=f.m_invI;
this.m_mass.col1.x=g+j+m*m*r+q*q*s;
this.m_mass.col2.x=-m*l*r-q*n*s;
this.m_mass.col3.x=-m*r-q*s;
this.m_mass.col1.y=this.m_mass.col2.x;

this.m_mass.col2.y=g+j+l*l*r+n*n*s;
this.m_mass.col3.y=l*r+n*s;
this.m_mass.col1.z=this.m_mass.col3.x;
this.m_mass.col2.z=this.m_mass.col3.y;
this.m_mass.col3.z=r+s;
this.m_motorMass=1/(r+s);
!1==this.m_enableMotor&&(this.m_motorImpulse=0);
if(this.m_enableLimit){
var x=f.m_sweep.a-d.m_sweep.a-this.m_referenceAngle;
e.Abs(this.m_upperAngle-this.m_lowerAngle)<2*b.b2_angularSlop?this.m_limitState=A.e_equalLimits:x<=this.m_lowerAngle?(this.m_limitState!=A.e_atLowerLimit&&(this.m_impulse.z=0),this.m_limitState=
A.e_atLowerLimit):x>=this.m_upperAngle?(this.m_limitState!=A.e_atUpperLimit&&(this.m_impulse.z=0),this.m_limitState=A.e_atUpperLimit):(this.m_limitState=A.e_inactiveLimit,this.m_impulse.z=0)
}else this.m_limitState=A.e_inactiveLimit;
c.warmStarting?(this.m_impulse.x*=c.dtRatio,this.m_impulse.y*=c.dtRatio,this.m_motorImpulse*=c.dtRatio,c=this.m_impulse.x,x=this.m_impulse.y,d.m_linearVelocity.x-=g*c,d.m_linearVelocity.y-=g*x,d.m_angularVelocity-=r*(l*x-m*c+this.m_motorImpulse+this.m_impulse.z),f.m_linearVelocity.x+=
j*c,f.m_linearVelocity.y+=j*x,f.m_angularVelocity+=s*(n*x-q*c+this.m_motorImpulse+this.m_impulse.z)):(this.m_impulse.SetZero(),this.m_motorImpulse=0)
};
O.prototype.SolveVelocityConstraints=function(b){
var c=this.m_bodyA,d=this.m_bodyB,f=0,g=0,j=0,l=0,m=0,q=c.m_linearVelocity,r=c.m_angularVelocity,s=d.m_linearVelocity,x=d.m_angularVelocity,z=c.m_invMass,B=d.m_invMass,C=c.m_invI,D=d.m_invI;
this.m_enableMotor&&this.m_limitState!=A.e_equalLimits&&(g=this.m_motorMass*-(x-r-this.m_motorSpeed),j=this.m_motorImpulse,
l=b.dt*this.m_maxMotorTorque,this.m_motorImpulse=e.Clamp(this.m_motorImpulse+g,-l,l),g=this.m_motorImpulse-j,r-=C*g,x+=D*g);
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
b=s.x+-x*m-q.x- -r*j;
var E=s.y+x*l-q.y-r*g;
this.m_mass.Solve33(this.impulse3,-b,-E,-(x-r));
this.m_limitState==A.e_equalLimits?this.m_impulse.Add(this.impulse3):this.m_limitState==A.e_atLowerLimit?(f=this.m_impulse.z+this.impulse3.z,0>f&&(this.m_mass.Solve22(this.reduced,-b,-E),this.impulse3.x=this.reduced.x,this.impulse3.y=this.reduced.y,this.impulse3.z=-this.m_impulse.z,this.m_impulse.x+=this.reduced.x,this.m_impulse.y+=this.reduced.y,this.m_impulse.z=0)):this.m_limitState==A.e_atUpperLimit&&(f=
this.m_impulse.z+this.impulse3.z,0<f&&(this.m_mass.Solve22(this.reduced,-b,-E),this.impulse3.x=this.reduced.x,this.impulse3.y=this.reduced.y,this.impulse3.z=-this.m_impulse.z,this.m_impulse.x+=this.reduced.x,this.m_impulse.y+=this.reduced.y,this.m_impulse.z=0));
q.x-=z*this.impulse3.x;
q.y-=z*this.impulse3.y;
r-=C*(g*this.impulse3.y-j*this.impulse3.x+this.impulse3.z);
s.x+=B*this.impulse3.x;
s.y+=B*this.impulse3.y;
x+=D*(l*this.impulse3.y-m*this.impulse3.x+this.impulse3.z)
}else b=c.m_xf.R,g=this.m_localAnchor1.x-
c.m_sweep.localCenter.x,j=this.m_localAnchor1.y-c.m_sweep.localCenter.y,f=b.col1.x*g+b.col2.x*j,j=b.col1.y*g+b.col2.y*j,g=f,b=d.m_xf.R,l=this.m_localAnchor2.x-d.m_sweep.localCenter.x,m=this.m_localAnchor2.y-d.m_sweep.localCenter.y,f=b.col1.x*l+b.col2.x*m,m=b.col1.y*l+b.col2.y*m,l=f,this.m_mass.Solve22(this.impulse2,-(s.x+-x*m-q.x- -r*j),-(s.y+x*l-q.y-r*g)),this.m_impulse.x+=this.impulse2.x,this.m_impulse.y+=this.impulse2.y,q.x-=z*this.impulse2.x,q.y-=z*this.impulse2.y,r-=C*(g*this.impulse2.y-j*this.impulse2.x),
s.x+=B*this.impulse2.x,s.y+=B*this.impulse2.y,x+=D*(l*this.impulse2.y-m*this.impulse2.x);
c.m_linearVelocity.SetV(q);
c.m_angularVelocity=r;
d.m_linearVelocity.SetV(s);
d.m_angularVelocity=x
};
O.prototype.SolvePositionConstraints=function(){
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
var r=this.m_localAnchor2.x-g.m_sweep.localCenter.x,s=this.m_localAnchor2.y-g.m_sweep.localCenter.y,l=d.col1.x*r+d.col2.x*s,s=d.col1.y*r+d.col2.y*s,r=l,m=g.m_sweep.c.x+r-f.m_sweep.c.x-q,n=g.m_sweep.c.y+s-f.m_sweep.c.y-c,x=m*m+n*n;
d=Math.sqrt(x);
var l=f.m_invMass,z=g.m_invMass,B=f.m_invI,C=g.m_invI,D=10*b.b2_linearSlop;
x>D*D&&(x=1/(l+z),m=x*-m,n=x*-n,f.m_sweep.c.x-=0.5*l*m,f.m_sweep.c.y-=
0.5*l*n,g.m_sweep.c.x+=0.5*z*m,g.m_sweep.c.y+=0.5*z*n,m=g.m_sweep.c.x+r-f.m_sweep.c.x-q,n=g.m_sweep.c.y+s-f.m_sweep.c.y-c);
this.K1.col1.x=l+z;
this.K1.col2.x=0;
this.K1.col1.y=0;
this.K1.col2.y=l+z;
this.K2.col1.x=B*c*c;
this.K2.col2.x=-B*q*c;
this.K2.col1.y=-B*q*c;
this.K2.col2.y=B*q*q;
this.K3.col1.x=C*s*s;
this.K3.col2.x=-C*r*s;
this.K3.col1.y=-C*r*s;
this.K3.col2.y=C*r*r;
this.K.SetM(this.K1);
this.K.AddM(this.K2);
this.K.AddM(this.K3);
this.K.Solve(O.tImpulse,-m,-n);
m=O.tImpulse.x;
n=O.tImpulse.y;
f.m_sweep.c.x-=
f.m_invMass*m;
f.m_sweep.c.y-=f.m_invMass*n;
f.m_sweep.a-=f.m_invI*(q*n-c*m);
g.m_sweep.c.x+=g.m_invMass*m;
g.m_sweep.c.y+=g.m_invMass*n;
g.m_sweep.a+=g.m_invI*(r*n-s*m);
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
var d=f.m_invMass,r=e.m_invI,s=f.m_invI;
this.m_mass.col1.x=c+d+j*j*r+m*m*s;
this.m_mass.col2.x=-j*g*r-m*l*s;
this.m_mass.col3.x=-j*r-m*s;
this.m_mass.col1.y=
this.m_mass.col2.x;
this.m_mass.col2.y=c+d+g*g*r+l*l*s;
this.m_mass.col3.y=g*r+l*s;
this.m_mass.col1.z=this.m_mass.col3.x;
this.m_mass.col2.z=this.m_mass.col3.y;
this.m_mass.col3.z=r+s;
b.warmStarting?(this.m_impulse.x*=b.dtRatio,this.m_impulse.y*=b.dtRatio,this.m_impulse.z*=b.dtRatio,e.m_linearVelocity.x-=c*this.m_impulse.x,e.m_linearVelocity.y-=c*this.m_impulse.y,e.m_angularVelocity-=r*(g*this.m_impulse.y-j*this.m_impulse.x+this.m_impulse.z),f.m_linearVelocity.x+=d*this.m_impulse.x,f.m_linearVelocity.y+=
d*this.m_impulse.y,f.m_angularVelocity+=s*(l*this.m_impulse.y-m*this.m_impulse.x+this.m_impulse.z)):this.m_impulse.SetZero()
};
Z.prototype.SolveVelocityConstraints=function(){
var b,c=0,d=this.m_bodyA,e=this.m_bodyB,f=d.m_linearVelocity,j=d.m_angularVelocity,l=e.m_linearVelocity,m=e.m_angularVelocity,q=d.m_invMass,r=e.m_invMass,s=d.m_invI,x=e.m_invI;
b=d.m_xf.R;
var z=this.m_localAnchorA.x-d.m_sweep.localCenter.x,B=this.m_localAnchorA.y-d.m_sweep.localCenter.y,c=b.col1.x*z+b.col2.x*B,B=b.col1.y*z+b.col2.y*
B,z=c;
b=e.m_xf.R;
var A=this.m_localAnchorB.x-e.m_sweep.localCenter.x,C=this.m_localAnchorB.y-e.m_sweep.localCenter.y,c=b.col1.x*A+b.col2.x*C,C=b.col1.y*A+b.col2.y*C,A=c;
b=l.x-m*C-f.x+j*B;
var c=l.y+m*A-f.y-j*z,D=m-j,E=new g;
this.m_mass.Solve33(E,-b,-c,-D);
this.m_impulse.Add(E);
f.x-=q*E.x;
f.y-=q*E.y;
j-=s*(z*E.y-B*E.x+E.z);
l.x+=r*E.x;
l.y+=r*E.y;
m+=x*(A*E.y-C*E.x+E.z);
d.m_angularVelocity=j;
e.m_angularVelocity=m
};
Z.prototype.SolvePositionConstraints=function(){
var c,d=0,f=this.m_bodyA,j=this.m_bodyB;
c=
f.m_xf.R;
var l=this.m_localAnchorA.x-f.m_sweep.localCenter.x,m=this.m_localAnchorA.y-f.m_sweep.localCenter.y,d=c.col1.x*l+c.col2.x*m,m=c.col1.y*l+c.col2.y*m,l=d;
c=j.m_xf.R;
var r=this.m_localAnchorB.x-j.m_sweep.localCenter.x,n=this.m_localAnchorB.y-j.m_sweep.localCenter.y,d=c.col1.x*r+c.col2.x*n,n=c.col1.y*r+c.col2.y*n,r=d;
c=f.m_invMass;
var d=j.m_invMass,q=f.m_invI,s=j.m_invI,x=j.m_sweep.c.x+r-f.m_sweep.c.x-l,z=j.m_sweep.c.y+n-f.m_sweep.c.y-m,B=j.m_sweep.a-f.m_sweep.a-this.m_referenceAngle,A=10*b.b2_linearSlop,
C=Math.sqrt(x*x+z*z),D=e.Abs(B);
C>A&&(q*=1,s*=1);
this.m_mass.col1.x=c+d+m*m*q+n*n*s;
this.m_mass.col2.x=-m*l*q-n*r*s;
this.m_mass.col3.x=-m*q-n*s;
this.m_mass.col1.y=this.m_mass.col2.x;
this.m_mass.col2.y=c+d+l*l*q+r*r*s;
this.m_mass.col3.y=l*q+r*s;
this.m_mass.col1.z=this.m_mass.col3.x;
this.m_mass.col2.z=this.m_mass.col3.y;
this.m_mass.col3.z=q+s;
A=new g;
this.m_mass.Solve33(A,-x,-z,-B);
f.m_sweep.c.x-=c*A.x;
f.m_sweep.c.y-=c*A.y;
f.m_sweep.a-=q*(l*A.y-m*A.x+A.z);
j.m_sweep.c.x+=d*A.x;
j.m_sweep.c.y+=d*A.y;
j.m_sweep.a+=
s*(r*A.y-n*A.x+A.z);
f.SynchronizeTransform();
j.SynchronizeTransform();
return C<=b.b2_linearSlop&&D<=b.b2_angularSlop
};
Box2D.inherit(U,Box2D.Dynamics.Joints.b2JointDef);
U.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
U.b2WeldJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,arguments);
this.localAnchorA=new f;
this.localAnchorB=new f
};
U.prototype.b2WeldJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=A.e_weldJoint;
this.referenceAngle=0
};
U.prototype.Initialize=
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
for(var r=c[g.tile.y][m].settings.vertices,s=0;
s<r.length;
s++)r[s].x*=j+1;
d.push(c[g.tile.y][g.tile.x+j+1]);
e.push(c[g.tile.y][m])
}else if(-1<g.neighbours.indexOf("down")&&-1==g.neighbours.indexOf("right")&&-1==g.neighbours.indexOf("left")){
g.tile.y+j<l&&(l=g.tile.y+j);
r=0;
for(m=1;
!0==this.sideAbleCheck(c,g.tile.x,g.tile.y+m,"down")&&!1==this.sideAbleCheck(c,g.tile.x,g.tile.y+m,"right")&&!1==this.sideAbleCheck(c,
g.tile.x,g.tile.y+m,"left");
)r=1,d.push(c[g.tile.y+m][g.tile.x]),m++;
!0==this.sideAbleCheck(c,g.tile.x,g.tile.y+m,"up")&&!1==this.sideAbleCheck(c,g.tile.x,g.tile.y+m,"right")&&!1==this.sideAbleCheck(c,g.tile.x,g.tile.y+m,"left")?r=1:!0==this.sideAbleCheck(c,g.tile.x,g.tile.y+m,"up")&&!0==this.sideAbleCheck(c,g.tile.x,g.tile.y+m,"right")?(d.splice(d.indexOf(c[g.tile.y+m][g.tile.x]),1),m--):!0==this.sideAbleCheck(c,g.tile.x,g.tile.y+m,"up")&&!0==this.sideAbleCheck(c,g.tile.x,g.tile.y+m,"left")&&(d.splice(d.indexOf(c[g.tile.y+
m][g.tile.x]),1),m--);
if(1==r){
c[l][g.tile.x].settings.size.y*=m+1;
r=c[l][g.tile.x].settings.vertices;
for(s=0;
s<r.length;
s++)r[s].y*=m+1;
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
var d=ig.copy(b.data),e=b.tilesize,f=b.width,g=b.height,m,l,j,r,s,z,B,A,G,D;
for(z=0;
z<g;
z++)for(s=0;
s<f;
s++){
D=this._shapeFromTile(b,s,z);
G={
id:b.data[z][s],
ix:s,iy:z,x:s*e,y:z*e,width:e,height:e,shape:D
};
if(0<D.vertices.length){
l=[];
m=D.vertices;
j=D.segments;
B=0;
for(A=j.length;
B<A;
B++){
r=j[B];
var x=m[r.a],I=G.width/20,E=G.height/20;
l[r.a]={
x:x.x.map(0,1,-I,I),y:x.y.map(0,1,-E,E)
}
}D.vertices=l;
D.vertices[D.vertices.length-1].x===D.vertices[0].x&&D.vertices[D.vertices.length-1].y===D.vertices[0].y&&D.vertices.pop();
m={
id:G.id,settings:{
size:{
x:G.width,y:G.height
},vertices:ig.copy(D.vertices)
},x:G.x,y:G.y,tile:{
x:s,y:z
}
};
c.push(m)
}d[z][s]=G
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
},r=j.x,j=j.y,s;
s=!1;
if(1>Math.abs(m)&&1>Math.abs(l)){
var m=_utv2.pointQuadrant(b,e,0.5,0.5),l=_utv2.pointQuadrant(g,f,0.5,0.5),z=_utv2.pointQuadrant(r,j,0.5,0.5);
!(m&z)&&!(l&z)&&(s=!0)
}!0===s?(r!==j?(s=r,l=j,1==r?(j=1,m=0):(j=0,m=1)):(m=r,l=1==r?s=0:s=1),d[3]={
x:s,y:j
},d[4]={
x:m,y:l
}):(r!==j?(s=
r,l=j,1==r?(j=Math.max(e,f),m=Math.min(b,g)):(j=Math.min(e,f),m=Math.max(b,g))):(m=r,1==r?(s=Math.min(b,g),l=Math.min(e,f)):(s=Math.max(b,g),l=Math.max(e,f))),s===b&&j===e||s===g&&j===f?m===b&&l===e||m===g&&l===f||(d[3]={
x:m,y:l
}):d[3]={
x:s,y:j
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
if(this.body){
var b=this.body.GetPosition();
this.previousBodyPosition={
x:this.pos.x,y:this.pos.y
};
this.pos={
x:b.x/Box2D.SCALE-this.size.x/2,y:b.y/Box2D.SCALE-this.size.y/
2
};
this.previousBodyAngle=this.angle;
this.angle=this.body.GetAngle().round(2);
this.currentAnim&&(this.currentAnim.update(),this.currentAnim.angle=this.angle);
if(0<this.tweens.length){
for(var b=[],c=0;
c<this.tweens.length;
c++)this.tweens[c].update(),this.tweens[c].complete||b.push(this.tweens[c]);
this.tweens=b
}
}
},beginContact:function(){

},endContact:function(){

},postSolve:function(){

},preSolve:function(){

},processCollisionQueues:function(){
for(var b in this.checkQueue){
var c=this.checkQueue[b];
0<this.entityContactCount[b]?
this.check(c):delete this.checkQueue[b]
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
autoUpdateScale:!1,gravityFactor:0,size:{
x:32,y:32
},splash:new ig.Image("branding/splash1.png"),init:function(b,c,d){
this.parent(b,c,d);
320>=ig.system.width?(this.size.x=320,this.size.y=200):(this.size.x=480,this.size.y=240);
this.pos.x=(ig.system.width-
this.size.x)/2;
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
},
doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==b)return!0;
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
var g=window.innerHeight/mobileHeight,m=window.innerWidth/mobileWidth;
f.css("left",this.pos.x*m);
f.css("top",this.pos.y*g);
f.css("width",this.size.x*m);
f.css("height",this.size.y*g)
}else g=w/2-destW/2,m=h/2-destH/2,console.log(g,m),f.css("left",g+this.pos.x*multiplier),f.css("top",m+this.pos.y*multiplier),f.css("width",this.size.x*multiplier),f.css("height",this.size.y*multiplier);
e?f.html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):f.html("<a href='"+
c+"'><img style='width:100%;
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
320>=ig.system.width?ig.system.context.this.parent();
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
},animImage:new ig.Image("media/graphics/games/ui/play-btn.png"),enabled:!0,isShown:!0,withText:!1,anchor:{
x:0.5,y:0
},buttonText:"",init:function(b,c,d){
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
this.animSheet=new ig.AnimationSheet(this.animImage.path,this.animImage.width,this.animImage.height);
this.addAnim("idle",1,[0],!0);
this.size.x=this.animSheet.width*this.scale.x;
this.size.y=this.animSheet.height*this.scale.y
},clicked:function(){
var b=this.clickTime;

this.clickTime=ig.system.clock.delta();
!(0.35>this.clickTime-b)&&this.enabled&&ig.game.currentLayer==this.layer&&(this.isClicked=!0,this.tween({
scale:{
x:this.scaleX1,y:this.scaleY1
}
},0.025).start(),ig.soundHandler.sfxPlayer.play("ball"))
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
this.isClicked=
!1;
ig.domHandler.getElementById("#canvas").css("cursor","default");
this.tween({
scale:{
x:this.scaleX0,y:this.scaleY0
}
},0.025).start()
},over:function(){
ig.game.currentLayer==this.layer&&this.enabled&&(ig.domHandler.getElementById("#canvas").css("cursor","pointer"),this.tween({
scale:{
x:this.scaleX2,y:this.scaleY2
}
},0.025).start())
},draw:function(){
if(this.isShown){
var b=ig.system.context;
b.save();
b.translate(ig.system.getDrawPos(this.pos.x.round()+this.size.x/2-this.offset.x),ig.system.getDrawPos(this.pos.y.round()+
this.size.y/2-this.offset.y));
b.scale(this.scale.x,this.scale.y);
this.currentAnim&&this.currentAnim.draw(-this.size.x/2,-this.size.y/2);
this.withText&&this.drawText();
b.restore()
}
},callback:function(){

},drawText:function(){
ig.game.drawText(this.buttonText,0,10,28,"#FFF","center")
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
var g=ig.domHandler.create("a");
ig.domHandler.addEvent(f,"mousedown",function(b){
b.preventDefault()
});
e?(ig.domHandler.attr(g,"href",c),ig.domHandler.attr(g,"target","_blank")):ig.domHandler.attr(g,"href",c);
c=ig.domHandler.create("img");
ig.domHandler.css(c,{
width:"100%",
height:"100%"
});
ig.domHandler.attr(c,"src",d);
d=Math.min(ig.sizeHandler.scaleRatioMultiplier.x,ig.sizeHandler.scaleRatioMultiplier.y);
if(ig.ua.mobile){
e=ig.domHandler.getElementById("#canvas");
var m=ig.domHandler.getOffsets(e);
e=m.left;
m=m.top;
if(ig.sizeHandler.disableStretchToFitOnMobileFlag){
e=Math.floor(e+this.pos.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px";
var m=Math.floor(m+this.pos.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px",l=Math.floor(this.size.x*ig.sizeHandler.scaleRatioMultiplier.x)+
"px";
d=Math.floor(this.size.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px"
}else e=Math.floor(this.pos.x*ig.sizeHandler.sizeRatio.x)+"px",m=Math.floor(this.pos.y*ig.sizeHandler.sizeRatio.y)+"px",l=Math.floor(this.size.x*ig.sizeHandler.sizeRatio.x)+"px",d=Math.floor(this.size.y*ig.sizeHandler.sizeRatio.y)+"px"
}else e=ig.domHandler.getElementById("#canvas"),m=ig.domHandler.getOffsets(e),e=m.left,m=m.top,ig.sizeHandler.enableStretchToFitOnDesktopFlag?(e=Math.floor(e+this.pos.x*ig.sizeHandler.sizeRatio.x)+
"px",m=Math.floor(m+this.pos.y*ig.sizeHandler.sizeRatio.y)+"px",l=Math.floor(this.size.x*ig.sizeHandler.sizeRatio.x)+"px",d=Math.floor(this.size.y*ig.sizeHandler.sizeRatio.y)+"px"):(e=Math.floor(e+this.pos.x*d)+"px",m=Math.floor(m+this.pos.y*d)+"px",l=Math.floor(this.size.x*d)+"px",d=Math.floor(this.size.y*d)+"px");
ig.domHandler.css(f,{
"float":"left",position:"absolute",left:e,top:m,width:l,height:d,"z-index":3
});
ig.domHandler.addEvent(f,"mousemove",ig.input.mousemove.bind(ig.input),!1);
ig.domHandler.appendChild(g,
c);
ig.domHandler.appendChild(f,g);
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
type:ig.Entity.TYPE.A,gravityFactor:0,animImage:new ig.Image("media/graphics/games/ui/moregames-btn.png"),size:{
x:64,y:64
},zIndex:1E3,alpha:1,clickableLayer:null,link:null,newWindow:!1,div_layer_name:"more-games",name:"moregames",init:function(b,c,d){
this.animSheet=new ig.AnimationSheet(this.animImage.path,this.animImage.width,
this.animImage.height);
this.parent(b,c,d);
ig.global.wm||(this.pos.x=ig.ua.mobile?ig.game.centerX-this.animImage.width/2+140:ig.game.centerX-this.animImage.width/2+200,this.pos.y=ig.game.centerY+180,this.div_layer_name=d.div_layer_name?d.div_layer_name:"more-games",_SETTINGS.MoreGames.Enabled?(_SETTINGS.MoreGames.Link&&(this.link=_SETTINGS.MoreGames.Link),_SETTINGS.MoreGames.NewWindow&&(this.newWindow=_SETTINGS.MoreGames.NewWindow),this.clickableLayer=new ClickableDivLayer(this),this.setAnchoredPosition(140,
194,"center-middle")):this.kill())
},fadeIn:function(){
this.tween({
alpha:1
},0.7).start()
},show:function(){
var b=ig.domHandler.getElementById("#"+this.div_layer_name);
ig.domHandler.show(b)
},hide:function(){
var b=ig.domHandler.getElementById("#"+this.div_layer_name);
ig.domHandler.hide(b)
},draw:function(){
ig.system.context.save();
ig.system.context.globalAlpha=this.alpha;
this.parent();
ig.system.context.restore()
},update:function(b,c){
this.pos.x==b&&this.pos.y==c||(this.pos.x=b,this.pos.y=c,ig.sizeHandler.dynamicClickableEntityDivs[this.identifier]=
{

},ig.sizeHandler.dynamicClickableEntityDivs[this.identifier].width=this.size.x,ig.sizeHandler.dynamicClickableEntityDivs[this.identifier].height=this.size.y,ig.sizeHandler.dynamicClickableEntityDivs[this.identifier].entity_pos_x=this.pos.x,ig.sizeHandler.dynamicClickableEntityDivs[this.identifier].entity_pos_y=this.pos.y,ig.sizeHandler.resizeLayers())
},update:function(){
this.parent();
this.clickableLayer.update(this.pos.x,this.pos.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.pointer").requires("impact.entity").defines(function(){
EntityPointer=ig.Entity.extend({
checkAgainst:ig.Entity.TYPE.BOTH,size:new Vector2(1,1),name:"pointer",isFirstPressed:!1,isPressed:!1,isReleased:!1,isHovering:!1,hoveringItem:null,objectArray:[],clickedObjectList:[],ignorePause:!0,zIndex:5500,check:function(b){
this.objectArray.push(b)
},clickObject:function(b){
this.isFirstPressed&&"function"==typeof b.clicked&&(b.clicked(),this.addToClickedObjectList(b));
this.isPressed&&
!this.isReleased&&"function"==typeof b.clicking&&b.clicking();
this.isReleased&&"function"==typeof b.released&&(b.released(),this.removeFromClickedObjectList(b))
},refreshPos:function(){
ig.game.npaused||(this.pos=ig.game.io.getClickPos())
},update:function(){
this.parent();
this.refreshPos();
var b=null,c=-1;
for(a=this.objectArray.length-1;
-1<a;
a--)this.objectArray[a].zIndex>c&&(c=this.objectArray[a].zIndex,b=this.objectArray[a]);
if(null!=b)null!=this.hoveringItem?this.hoveringItem!=b&&("function"==typeof this.hoveringItem.leave&&
this.hoveringItem.leave(),"function"==typeof b.over&&b.over()):"function"==typeof b.over&&b.over(),this.hoveringItem=b,this.clickObject(b),this.objectArray=[];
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
ig.baked=!0;

ig.module("game.entities.buttons.button-switch").requires("game.entities.buttons.button").defines(function(){
EntityButtonSwitch=EntityButton.extend({
isOn:!0,animImageON:null,animImageOFF:null,init:function(b,c,d){
this.parent(b,c,d)
},setAnim:function(){
var b=new ig.AnimationSheet(this.animImageON.path,this.animImageON.width,this.animImageON.height);
this.anims.on=new ig.Animation(b,1,[0],!0);
b=new ig.AnimationSheet(this.animImageOFF.path,this.animImageOFF.width,this.animImageOFF.height);
this.anims.off=
new ig.Animation(b,1,[0],!0);
this.getStatus();
this.setStatus();
this.size.x=this.animImageON.width*this.scale.x;
this.size.y=this.animImageON.height*this.scale.y
},getStatus:function(){

},setStatus:function(){
this.currentAnim=this.isOn?this.anims.on:this.anims.off
},released:function(){
this.isClicked&&this.enabled&&(this.isClicked=!1,this.tween({
scale:{
x:this.scaleX0,y:this.scaleY0
}
},0.025,{
onComplete:function(){
this.isOn=!this.isOn;
this.setStatus();
this.callback()
}.bind(this)
}).start())
}
})
});

ig.baked=!0;
ig.module("game.entities.buttons.button-sound").requires("game.entities.buttons.button-switch").defines(function(){
EntityButtonSound=EntityButtonSwitch.extend({
animImageON:new ig.Image("media/graphics/games/ui/on-btn.png"),animImageOFF:new ig.Image("media/graphics/games/ui/off-btn.png"),getStatus:function(){
this.isOn=ig.game.load("soundAudio")
},callback:function(){
this.isOn?ig.soundHandler.unmuteSFX():ig.soundHandler.muteSFX();
ig.game.save("soundAudio",this.isOn)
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

ig.module("game.ui.fade").requires("impact.entity").defines(function(){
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
ig.system.context.globalAlpha=
this.alpha;
ig.system.context.fillStyle="#000";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
ig.system.context.globalAlpha=1;
ig.system.context.restore()
},callback:function(){

}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-play").requires("game.entities.buttons.button").defines(function(){
EntityButtonPlay=EntityButton.extend({
animImage:new ig.Image("media/graphics/games/ui/play-btn.png"),zIndex:10,init:function(b,c,d){
this.parent(b,c,d);
this.setAnchoredPosition(-this.animImage.width/2,150,"center-middle")
},callback:function(){
ig.game.spawnEntity(EntityFade,0,0,{
fadeOut:!0,callback:function(){
ig.game.director.jumpTo(LevelGame)
}
})
},repos:function(){

}
})
});
ig.baked=!0;

ig.module("game.ui.popup").requires("impact.entity").defines(function(){
EntityPopup=ig.Entity.extend({
zIndex:1E4,dY:150,dt:0.5,isLevelSelect:!1,scale:{
x:1,y:1
},title:"",titleDY:25,init:function(b,c,d){
this.parent(b,c,d);
ig.game.currentLayer=ig.game.layers.POPUP;
this.easingIn=d.easingIn?d.easingIn:ig.Tween.Easing.Elastic.EaseOut;
this.easingOut=d.easingOut?d.easingOut:ig.Tween.Easing.Elastic.EaseIn;
this.setAnim();
this.pos.x=(ig.system.width-this.size.x)/2+ig.game.screen.x;
this.pos.y=-this.size.y-this.dY+
ig.game.screen.y;
this.y0=ig.responsive.halfHeight-2*this.size.y/3+ig.game.screen.y;
this.titleX=ig.game.centerX;
this.moveIn()
},setAnim:function(){
this.animSheet=new ig.AnimationSheet(this.image.path,this.image.width,this.image.height);
this.addAnim("idle",1,[0],!0);
this.size.x=this.animSheet.width*this.scale.x;
this.size.y=this.animSheet.height*this.scale.y;
this.zIndex=this.pos.y+this.size.y+1E3
},moveIn:function(){
var b=this;
this.tween({
pos:{
y:this.y0
}
},this.dt,{
easing:this.easingIn,onComplete:function(){
b.callbackIn()
}
}).start()
},
moveOut:function(b){
var c=this;
this.tween({
pos:{
y:-this.size.y-this.dY
}
},this.dt,{
easing:this.easingOut,onComplete:function(){
ig.game.currentLayer=ig.game.layers.BASE;
c.callback(b);
c.kill()
}
}).start()
},update:function(){
this.parent();
this.titleY=this.pos.y-this.titleDY
},draw:function(){
this.parent();
ig.game.setTextStyle("60px mainfont","#fff","center");
ig.game.drawText(this.title,this.titleX,this.titleY)
},callback:function(){

},callbackIn:function(){

}
})
});
ig.baked=!0;

ig.module("game.ui.slider").requires("impact.entity").defines(function(){
EntitySlider=ig.Entity.extend({
collides:ig.Entity.COLLIDES.NEVER,type:ig.Entity.TYPE.A,bar0:new ig.Image("media/graphics/games/ui/slider-bar0.png"),bar1:new ig.Image("media/graphics/games/ui/slider-bar1.png"),slider:new ig.Image("media/graphics/games/ui/slider-btn.png"),isMusic:!0,isClicked:!1,icon:null,init:function(b,c,d){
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
this.bar0.draw(this.pos.x,this.pos.y+this.bar0Dy);
var b=this.sliderX-this.minX+this.slider.width/2;
ig.system.context.drawImage(this.bar1.data,0,0,b,this.bar1.height,
this.pos.x,this.pos.y+this.bar1Dy,b,this.bar1.height);
this.slider.draw(this.sliderX,this.pos.y);
this.icon.draw(this.iconX,this.pos.y+this.iconDY)
},clicking:function(){
if(!1!=this.isClicked){
var b=ig.game.io.getClickPos().x-this.slider.width/2;
this.sliderX=b<this.minX?this.minX:b>this.maxX?this.maxX:b
}
},clicked:function(){
this.isClicked=!0
},update:function(){
this.parent();
if(ig.input.released("click")&&this.isClicked){
this.isClicked=!1;
var b=(this.sliderX-this.minX)/(this.maxX-this.minX);
this.isMusic?
(ig.game.save("music",b),ig.soundHandler.bgmPlayer.volume(b)):(ig.game.save("sound",b),ig.soundHandler.sfxPlayer.volume(b));
ig.soundHandler.sfxPlayer.play("button")
}
}
})
});
ig.baked=!0;
ig.module("game.ui.slider-sound").requires("game.ui.slider").defines(function(){
EntitySliderSound=EntitySlider.extend({
icon:new ig.Image("media/graphics/games/ui/soudn-icon.png"),isMusic:!1,init:function(b,c,d){
this.parent(b,c,d)
}
})
});
ig.baked=!0;

ig.module("game.ui.slider-music").requires("game.ui.slider").defines(function(){
EntitySliderMusic=EntitySlider.extend({
icon:new ig.Image("media/graphics/games/ui/music-icon.png"),init:function(b,c,d){
this.parent(b,c,d)
},clicking:function(){
this.parent();
ig.soundHandler.bgmPlayer.volume((this.sliderX-this.minX)/(this.maxX-this.minX))
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-ok").requires("game.entities.buttons.button").defines(function(){
EntityButtonOK=EntityButton.extend({
animImage:new ig.Image("media/graphics/games/ui/home-btn.png"),init:function(b,c,d){
this.parent(b,c,d)
},callback:function(){
this.parents.moveOut()
}
})
});
ig.baked=!0;

ig.module("game.ui.audio").requires("impact.entity").defines(function(){
EntityAudio=ig.Entity.extend({
iconMusic:new ig.Image("media/graphics/games/ui/music-icon.png"),iconSound:new ig.Image("media/graphics/games/ui/soudn-icon.png"),init:function(b,c,d){
this.parent(b,c,d);
this.iconMusicDY=(this.size.y-this.iconMusic.height)/2+170;
this.iconSoundDY=(this.size.y-this.iconSound.height)/2
},draw:function(){
this.parent();
this.iconMusic.draw(this.pos.x,this.pos.y+this.iconMusicDY);
this.iconSound.draw(this.pos.x,
this.pos.y+this.iconSoundDY)
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-music").requires("game.entities.buttons.button-switch").defines(function(){
EntityButtonMusic=EntityButtonSwitch.extend({
animImageON:new ig.Image("media/graphics/games/ui/on-btn.png"),animImageOFF:new ig.Image("media/graphics/games/ui/off-btn.png"),getStatus:function(){
this.isOn=ig.game.load("musicAudio")
},callback:function(){
this.isOn?ig.soundHandler.unmuteBGM():ig.soundHandler.muteBGM();
ig.game.save("musicAudio",this.isOn)
}
})
});
ig.baked=!0;

ig.module("game.ui.popup-settings").requires("game.ui.popup","game.ui.slider-sound","game.ui.slider-music","game.entities.buttons.button-ok","game.ui.audio","game.entities.buttons.button-music","game.entities.buttons.button-sound").defines(function(){
EntityPopupSettings=EntityPopup.extend({
image:new ig.Image("media/graphics/games/ui/panel.png"),init:function(b,c,d){
this.parent(b,c,d);
this.buttonSound=this.spawnEntity(EntityButtonSound,this.pos.x+137,0);
this.buttonMusic=this.spawnEntity(EntityButtonMusic,
this.pos.x+137,0);
this.title=_STRINGS.Game.Settings;
this.btOK=this.spawnEntity(EntityButtonOK,ig.system.width/2,0,{
anchor:{
x:0.5
}
});
this.entityAudio=this.spawnEntity(EntityAudio,ig.system.width/2,0);
_SETTINGS.MoreGames.Enabled&&(this.btMoreGames=ig.game.getEntitiesByType(EntityButtonMoreGames)[0],this.btMoreGames.hide());
ig.game.sortEntitiesDeferred()
},update:function(){
this.parent();
this.entityAudio.pos.x=this.pos.x+120-ig.game.screen.x;
this.entityAudio.pos.y=this.pos.y+225-ig.game.screen.y;
this.buttonSound.pos.x=
this.buttonMusic.pos.x=this.pos.x+300-ig.game.screen.x;
this.buttonSound.pos.y=this.pos.y+175-ig.game.screen.y;
this.buttonMusic.pos.y=this.pos.y+330-ig.game.screen.y;
this.btOK.pos.x=this.pos.x+this.size.x/2-64-ig.game.screen.x;
this.btOK.pos.y=this.pos.y+550-ig.game.screen.y;
this.titleX=this.pos.x+this.size.x/2-ig.game.screen.x;
this.titleY=this.pos.y+90-ig.game.screen.y
},callback:function(){
_SETTINGS.MoreGames.Enabled&&this.btMoreGames.show()
},draw:function(){
ig.game.drawBlackOverlay();
this.parent()
}
})
});

ig.baked=!0;

ig.module("game.entities.buttons.button-settings").requires("game.entities.buttons.button","game.ui.popup-settings").defines(function(){
EntityButtonSettings=EntityButton.extend({
animImage:new ig.Image("media/graphics/games/ui/setting-btn.png"),init:function(b,c,d){
this.parent(b,c,d);
_SETTINGS.MoreGames.Enabled?this.setAnchoredPosition(-this.animImage.width-140,194,"center-middle"):this.setAnchoredPosition(-this.animImage.width-12,12,"top-right")
},callback:function(){
ig.game.spawnEntity(EntityPopupSettings,0,
0)
}
})
});
ig.baked=!0;

ig.module("game.entities.controllers.home").requires("impact.entity","game.ui.fade","game.entities.buttons.button-play","game.entities.buttons.button-settings","game.entities.buttons.button-more-games").defines(function(){
EntityHomeController=ig.Entity.extend({
titleIm:new ig.Image("media/graphics/games/ingame/title.png"),imDesktop:new ig.Image("media/graphics/games/ingame/bg-landscape.png"),imMobile:new ig.Image("media/graphics/games/ingame/bg-portrait.png"),init:function(b,c,d){
this.parent(b,c,d);

ig.game.currentLayer=ig.game.layers.BASE;
0==ig.game.getEntitiesByType(EntityPointer).length&&ig.game.spawnEntity(EntityPointer,0,0);
this.spawnEntity(EntityButtonPlay,0,0);
this.spawnEntity(EntityButtonSettings,0,0);
this.spawnEntity(EntityButtonMoreGames,0,0);
ig.game.spawnEntity(ig.FullscreenButton,10,10,{
enterImage:new ig.Image("media/graphics/games/ui/button-fullscreenout.png"),exitImage:new ig.Image("media/graphics/games/ui/button-fullscreenin.png")
});
ig.game.spawnEntity(EntityFade,0,0);
ig.game.sortEntitiesDeferred()
},
draw:function(){
this.parent();
ig.system.width<ig.system.height?ig.responsive.fillImage(this.imMobile):ig.responsive.fillImage(this.imDesktop);
this.titleIm.draw((ig.system.width-this.titleIm.width)/2,ig.responsive.halfHeight-0.72*this.titleIm.height)
}
})
});
ig.baked=!0;
ig.module("game.levels.home").requires("game.entities.controllers.home").defines(function(){
LevelHome={
entities:[{
type:"EntityHomeController",x:0,y:0
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.buttons.button-home").requires("game.entities.buttons.button").defines(function(){
EntityButtonHome=EntityButton.extend({
animImage:new ig.Image("media/graphics/games/ui/home-btn.png"),init:function(b,c,d){
this.parent(b,c,d)
},callback:function(){
ig.game.director.jumpTo(LevelHome)
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-replay").requires("game.entities.buttons.button").defines(function(){
EntityButtonReplay=EntityButton.extend({
animImage:new ig.Image("media/graphics/games/ui/restart-btn.png"),init:function(b,c,d){
this.parent(b,c,d)
},callback:function(){
this.parents.moveOut();
ig.game.director.jumpTo(LevelGame)
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-continue").requires("game.entities.buttons.button").defines(function(){
EntityButtonContinue=EntityButton.extend({
animImage:new ig.Image("media/graphics/games/ui/continue-btn.png"),init:function(b,c,d){
this.parent(b,c,d)
},callback:function(){
this.parents.moveOut()
}
})
});
ig.baked=!0;

ig.module("game.entities.gentities.countdown").requires("impact.entity").defines(function(){
EntityCountdown=ig.Entity.extend({
zIndex:1,anchorPivot:{
x:0.5,y:0.5
},fontSize:96,fontScale:1,fontColor:"#ffffff",fontShadow:"rgba(0,0,0,0.5)",duration:3,tickTimer:0,tickSound:"tick",timeupSound:"start",text:"",update:function(){
this.parent();
!ig.game.gameController.paused&&!ig.game.box2dPaused&&!ig.game.isGameOver&&(this.tickTimer-=ig.system.tick,0>=this.tickTimer&&(this.tickTimer=1,this.countdown()))
},draw:function(){
var b=
ig.system.context;
b.save();
b.font="bold "+this.fontSize*this.fontScale+"px mainfont";
b.textAlign="center";
b.textBaseline="middle";
b.fillStyle=this.fontShadow;
b.fillText(this.text,ig.responsive.halfWidth+2,ig.responsive.halfHeight-200+2);
b.fillStyle=this.fontColor;
b.fillText(this.text,ig.responsive.halfWidth,ig.responsive.halfHeight-200);
b.restore()
},countdown:function(){
0<=this.duration?(this.fontScale=2,this.text=0<this.duration?this.duration:_STRINGS.Game.Start,this.duration--,this.tween({
fontScale:1
},
0.35,{
easing:ig.Tween.Easing.Back.EaseOut
}).start(),0<=this.duration?ig.soundHandler.sfxPlayer.play("beep"):ig.soundHandler.sfxPlayer.play("whistle")):(ig.game.isScreenGame.tweenIn(),ig.game.gameController.stopTimer=!0,ig.game.isDrawTime&&ig.game.isBall.createBody(),setTimeout(function(){
ig.game.isDrawTime=!1
}.bind(this),100),this.kill())
}
})
});
ig.baked=!0;

ig.module("game.ui.popup-pause").requires("game.ui.popup","game.ui.slider-sound","game.ui.slider-music","game.entities.buttons.button-home","game.entities.buttons.button-replay","game.entities.buttons.button-continue","game.ui.audio","game.entities.buttons.button-music","game.entities.buttons.button-sound","game.entities.gentities.countdown").defines(function(){
EntityPopupPause=EntityPopup.extend({
image:new ig.Image("media/graphics/games/ui/panel.png"),init:function(b,c,d){
this.parent(b,c,d);
this.y0=
(ig.system.height-this.size.y)/2-38;
this.entityAudio=this.spawnEntity(EntityAudio,ig.system.width/2,0);
this.buttonSound=this.spawnEntity(EntityButtonSound,this.pos.x+137,0);
this.buttonMusic=this.spawnEntity(EntityButtonMusic,this.pos.x+137,0);
this.btHome=this.spawnEntity(EntityButtonHome,ig.game.centerX+80,0);
this.btReplay=this.spawnEntity(EntityButtonReplay,ig.game.centerX-80,0);
this.btContinue=this.spawnEntity(EntityButtonContinue,ig.game.centerX,0);
this.title=_STRINGS.Game.Paused;
ig.game.sortEntitiesDeferred()
},
update:function(){
this.parent();
this.entityAudio.pos.x=this.pos.x+120-ig.game.screen.x;
this.entityAudio.pos.y=this.pos.y+225-ig.game.screen.y;
this.buttonSound.pos.x=this.buttonMusic.pos.x=this.pos.x+300-ig.game.screen.x;
this.buttonSound.pos.y=this.pos.y+175-ig.game.screen.y;
this.buttonMusic.pos.y=this.pos.y+330-ig.game.screen.y;
var b=this.pos.x+this.size.x/2-ig.game.screen.x,c=this.btReplay.size.x/2;
this.btHome.pos.x=b-3*c-50;
this.btReplay.pos.x=b-c;
this.btContinue.pos.x=b+c+50;
this.btHome.pos.y=
this.btReplay.pos.y=this.btContinue.pos.y=this.pos.y+550-ig.game.screen.y;
this.titleX=this.pos.x+this.size.x/2-ig.game.screen.x;
this.titleY=this.pos.y+90-ig.game.screen.y
},moveOut:function(){
var b=this;
this.tween({
pos:{
y:-this.size.y-this.dY
}
},this.dt,{
easing:this.easingOut,onComplete:function(){
ig.game.currentLayer=ig.game.layers.BASE;
b.kill();
b.callbackmoveOut()
}
}).start()
},callbackmoveOut:function(){
ig.game.gameController.stopTimer?(ig.game.isDrawTime=!0,ig.world.DestroyBody(ig.game.isBall.body),
ig.game.gameController.paused=!1,ig.game.box2dPaused=!1,0===ig.game.getEntitiesByType(EntityCountdown).length&&ig.game.spawnEntity(EntityCountdown,ig.game.centerX,ig.game.centerY-200)):(ig.game.gameController.paused=!1,ig.game.box2dPaused=!1,ig.game.isDrawTime=!1)
},draw:function(){
ig.game.drawBlackOverlay();
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-pause").requires("game.entities.buttons.button","game.ui.popup-pause").defines(function(){
EntityButtonPause=EntityButton.extend({
animImage:new ig.Image("media/graphics/games/ui/pause-btn.png"),init:function(b,c,d){
this.parent(b,c,d);
ig.game.isButtonPause=this;
this.setAnchoredPosition(-this.animImage.width-15,15,"top-right")
},clicked:function(){
var b=this.clickTime;
this.clickTime=ig.system.clock.delta();
!(0.35>this.clickTime-b)&&this.enabled&&ig.game.currentLayer==
this.layer&&(this.isClicked=!0,this.tween({
scale:{
x:this.scaleX1,y:this.scaleY1
}
},0.025).start())
},callback:function(){
ig.game.isGameOver||(ig.game.isScreenGame.tweenOut(),ig.game.spawnEntity(EntityPopupPause,0,0),ig.game.gameController.paused=!0,ig.game.box2dPaused=!0)
}
})
});
ig.baked=!0;

ig.module("impact.entity-pool").requires("impact.game").defines(function(){
ig.EntityPool={
pools:{

},mixin:{
staticInstantiate:function(b,c,d){
return ig.EntityPool.getFromPool(this.classId,b,c,d)
},erase:function(){
ig.EntityPool.putInPool(this)
}
},enableFor:function(b){
b.inject(this.mixin)
},getFromPool:function(b,c,d,e){
b=this.pools[b];
if(!b||!b.length)return null;
b=b.pop();
b.reset(c,d,e);
return b
},putInPool:function(b){
this.pools[b.classId]?this.pools[b.classId].push(b):this.pools[b.classId]=[b]
},drainPool:function(b){
delete this.pools[b]
},
drainAllPools:function(){
this.pools={

}
}
};
ig.Game.inject({
loadLevel:function(b){
ig.EntityPool.drainAllPools();
this.parent(b)
}
})
});
ig.baked=!0;

ig.module("game.entities.plain").requires("impact.entity").defines(function(){
EntityPlain=ig.Entity.extend({
sc:1,sheetX:1,sheetY:1,gravityFactor:0,clearColor:null,tweening:!1,soloLayer:!1,targetPointIndex:0,layerIndex:0,which:0,size:{
x:50,y:50
},halfSize:{
x:50,y:50
},oriPos:{
x:0,y:0
},center:{
x:0,y:0
},ctxRef:null,angle:0,zIndex:1,editable:!1,zIndex:5,halfWidth:270,halfHeight:480,init:function(b,c,d){
var e=this.preStat(b,c,d);
e&&(b=e.x,c=e.y);
this.parent(b,c,d);
this.postStat(b,c,d)
},starPattern:function(b,
c,d,e,f){
this.drawShape(b,c,d,e,f,this.starShape)
},drawShape:function(b,c,d,e,f,g){
b.save();
this.translate(c,d);
b.rotate(f);
c=0.5*-e;
d=0.5*-e;
b.beginPath();
for(f=0;
f<g.length;
f++)0==f?b.moveTo(Math.floor(c+g[f][0]*e),Math.floor(d+g[f][1]*e)):b.lineTo(Math.floor(c+g[f][0]*e),Math.floor(d+g[f][1]*e));
b.fill();
b.closePath();
b.restore()
},preStat:function(b,c,d){
ig.merge(this,d);
this.im&&(this.size.x=this.im.width/this.sheetX,this.size.y=this.im.height/this.sheetY);
!0==d.centerize&&(b-=0.5*this.size.x,
c-=0.5*this.size.y);
d.rot&&(this.angle=d.rot/180*Math.PI);
!0==this.editable&&(this.im&&(void 0==d.size&&(d.size={

}),d.size.x=this.im.width/this.sheetX,d.size.y=this.im.height/this.sheetY,this.size.x=this.im.width/this.sheetX,this.size.y=this.im.height/this.sheetY,this.pos.x=b,this.pos.y=c),ig.global.wm?this.convertToPointFormat(this,d):this.convertToBox2DFormat(this,d));
return{
x:b,y:c
}
},postStat:function(b,c){
!0==this.editable&&(this.getBorder(),this.oriPos.x=b,this.oriPos.y=c);
this.ctx=ig.system.context
},
ReportFixture:function(b){
this.mouseBody=b.body
},getBodyAt:function(b,c){
new b2Vec2(b,c);
var d=new b2AABB;
d.lowerBound.Set(b-0.001,c-0.001);
d.upperBound.Set(b+0.001,c+0.001);
return ig.world.QueryAABB(this,d)
},convertToBox2DFormat:function(b,c){
if(!1!=this.editable){
this.vertices=[];
this.convertToPointFormat(this,c);
this.getBorder();
this.center={
x:Math.floor(this.pos.x+0.5*this.size.x),y:Math.floor(this.pos.y+0.5*this.size.y)
};
for(var d=0;
d<this.points.length;
d++){
var e=this.points[d];
this.vertices[d]=
[];
for(var f=0;
f<e.length;
f++){
var g=e[f];
this.vertices[d].push({
x:(g.x-this.center.x)*Box2D.SCALE*this.sc,y:(g.y-this.center.y)*Box2D.SCALE*this.sc
})
}
}
}
},convertToPointFormat:function(b,c){
if(!1!=this.editable&&(this.getBorder(),c.wmPoints)){
for(var d=c.wmPoints+"";
-1<d.indexOf("'");
)d=d.replace("'",'"');
b.points=JSON.parse(d)
}
},convertToWmFormat:function(b,c){
if(c){
for(b._wmSettings.wmPoints=JSON.stringify(c);
-1<b._wmSettings.wmPoints.indexOf('"');
)b._wmSettings.wmPoints=b._wmSettings.wmPoints.replace('"',
"'");
ig.game.entities.loadEntitySettings()
}
},checkTutorial:function(b){
!ig.global.wm&&!1==ig.game.sessionData.tutorial[b]&&(ig.game.sessionData.tutorial[b]=!0,ig.game.saveAll(),this.showTut=b,ig.game.showTut=!0)
},getBorder:function(b,c,d){
if(this.im)b&&c&&(this.pos.x=b,this.pos.y=c,this.oriPos.x=b,this.oriPos.y=c),this.size.x=this.im.width/this.sheetX,this.size.y=this.im.height/this.sheetY,this._wmSettings&&(this._wmSettings.size={
x:this.size.x,y:this.size.y
}),d&&(d.size={
x:this.size.x,y:this.size.y
});

else if(0==this.points.length)this.size.x=50,this.size.y=50;
else{
b=960;
c=0;
for(var e=540,f=0,g=0;
g<this.points.length;
g++){
var m=this.points[g];
if(m)for(var l=0;
l<m.length;
l++){
var j=this.points[g][l];
j.x<b&&(b=Math.floor(j.x));
j.x>c&&(c=Math.floor(j.x));
j.y<e&&(e=Math.floor(j.y));
j.y>f&&(f=Math.floor(j.y))
}
}this.pos.x=b;
this.size.x=c-b;
this.pos.y=e;
this.size.y=f-e;
this._wmSettings&&(this._wmSettings.size={
x:this.size.x,y:this.size.y
});
d&&(d.size={
x:this.size.x,y:this.size.y
})
}
},rotatePoint:function(b,
c,d,e,f){
var g=f*Math.PI/180;
Math.sqrt(d*d+e*e);
f=Math.cos(g);
g=Math.sin(g);
return{
x:d*f-e*g+b,y:d*g+e*f+c
}
},wmClick:function(){
if(!1!=this.editable){
this.holder={
x:ig.game.entities.selector.pos.x+0,y:ig.game.entities.selector.pos.y+0,points:[]
};
this.holder.points=this.deepCopy(this.points);
var b=this.targetPointIndex+0;
ig.game.editor.target=this;
var c=ig.game.editor.getPoint();
c&&(this.layerIndex=c.layer,this.targetPointIndex=c.index);
"rect"!=ig.game.editor.editMode&&(void 0==this.targetPointIndex?
(this.targetPointIndex=this.points[this.layerIndex].length-1,ig.game.editor.setModeIndex(0)):"vertices"!=ig.game.editor.editMode||b!=this.targetPointIndex?ig.game.editor.setMode("vertices"):ig.game.editor.setModeIndex(0))
}
},moveTo:function(b,c){
this.ctx.moveTo((b-ig.game.screen.x)*ig.system.scale,(c-ig.game.screen.y)*ig.system.scale)
},lineTo:function(b,c){
this.ctx.lineTo((b-ig.game.screen.x)*ig.system.scale,(c-ig.game.screen.y)*ig.system.scale)
},arc:function(b,c,d,e,f){
this.ctx.arc((b-ig.game.screen.x)*
ig.system.scale,(c-ig.game.screen.y)*ig.system.scale,d*ig.system.scale,e,f)
},bezierCurveTo:function(b,c,d,e,f,g,m){
void 0==m&&(m=this.ctx);
var l=ig.game.screen.x,j=ig.game.screen.y,r=ig.system.scale;
m.bezierCurveTo((b-l)*r,(c-j)*r,(d-l)*r,(e-j)*r,(f-l)*r,(g-j)*r)
},quadraticCurveTo:function(b,c,d,e,f){
void 0==f&&(f=this.ctx);
var g=ig.game.screen.x,m=ig.game.screen.y,l=ig.system.scale;
f.quadraticCurveTo((b-g)*l,(c-m)*l,(d-g)*l,(e-m)*l)
},circle:function(b,c,d){
this.arc(b,c,d,0,2*Math.PI)
},strokeRect:function(b,
c,d,e){
this.ctx.strokeRect((b-ig.game.screen.x)*ig.system.scale,(c-ig.game.screen.y)*ig.system.scale,d*ig.system.scale,e*ig.system.scale)
},fillRect:function(b,c,d,e){
this.ctx.fillRect((b-ig.game.screen.x)*ig.system.scale,(c-ig.game.screen.y)*ig.system.scale,d*ig.system.scale,e*ig.system.scale)
},drawImage:function(b,c,d,e,f,g,m,l,j){
this.ctx.drawImage(b.data,c*ig.system.scale,d*ig.system.scale,e*ig.system.scale,f*ig.system.scale,g*ig.system.scale,m*ig.system.scale,l*ig.system.scale,j*ig.system.scale)
},
translate:function(b,c){
this.ctx.translate(b*ig.system.scale,c*ig.system.scale)
},wmMovePoint:function(){
!1!=this.editable&&ig.game.editor.target==this&&"vertices"==ig.game.editor.editMode&&(this.points[this.layerIndex]&&this.points[this.layerIndex][this.targetPointIndex]&&(this.points[this.layerIndex][this.targetPointIndex].x=this.pos.x,this.points[this.layerIndex][this.targetPointIndex].y=this.pos.y),this.convertToWmFormat(this,this.points))
},wmDrag:function(){
if(!1!=this.editable){
var b=ig.input.mouse.x+
ig.game.screen.x-this.holder.x,c=ig.input.mouse.y+ig.game.screen.y-this.holder.y;
"vertices"==ig.game.editor.editMode&&this.wmMovePoint();
"rect"==ig.game.editor.editMode&&this.wmMoveRect(b,c);
this.convertToWmFormat(this,this.points)
}
},drawSelectorPoints:function(b){
var c=this.points[b];
if(c)for(var d=0;
d<c.length;
d++){
var e=this.points[b][d];
ig.game.editor.target==this?d==this.targetPointIndex&&b==this.layerIndex?(this.ctx.fillStyle="lime",this.ctx.strokeStyle="lime"):b==this.layerIndex?(this.ctx.fillStyle=
"cyan",this.ctx.strokeStyle="cyan"):(this.ctx.fillStyle="yellow",this.ctx.strokeStyle="yellow"):(this.ctx.fillStyle="white",this.ctx.strokeStyle="white");
this.fillRect(e.x-2,e.y-2,4,4);
this.strokeRect(e.x-5,e.y-5,10,10)
}
},drawEditorLines:function(b){
var c=this.points[b];
if(c&&1<c.length){
for(var d=0;
d<c.length;
d++){
var e=c[d];
0==d?this.moveTo(e.x,e.y):this.lineTo(e.x,e.y)
}b==this.layerIndex?(this.ctx.fillStyle="cyan",this.ctx.strokeStyle="cyan"):(this.ctx.fillStyle="yellow",this.ctx.strokeStyle="yellow");

this.ctx.closePath();
this.ctx.stroke()
}
},drawEditorPoints:function(){
if(!1!=this.editable){
this.ctx.save();
if(ig.game.editor&&ig.game.editor.target==this)if(!0==this.soloLayer){
var b=this.layerIndex;
this.drawSelectorPoints(b)
}else for(b=0;
b<this.points.length;
b++)this.drawSelectorPoints(b);
this.ctx.beginPath();
if(!0==this.soloLayer)b=this.layerIndex,this.drawEditorLines(b);
else for(b=0;
b<this.points.length;
b++)this.drawEditorLines(b);
this.ctx.fillStyle="white";
this.ctx.strokeStyle="white";
this.strokeRect(this.pos.x,
this.pos.y,this.size.x,this.size.y);
this.center.x=this.pos.x+0.5*this.size.x;
this.center.y=this.pos.y+0.5*this.size.y;
this.ctx.fillStyle="hotpink";
this.ctx.strokeStyle="hotpink";
this.fillRect(this.center.x-2,this.center.y-2,4,4);
this.strokeRect(this.center.x-10,this.center.y-10,20,20);
this.textDraw({
tx:this.layerIndex,px:20*ig.system.scale,x:(this.center.x-ig.game.screen.x)*ig.system.scale,y:(this.center.y-ig.game.screen.y)*ig.system.scale,col:"white"
});
this.ctx.restore()
}
},wmMoveRect:function(b,
c){
if(ig.game.entities.selectedEntity==this&&ig.game.editor.target==this&&"rect"==ig.game.editor.editMode&&this.holder.x&&this.holder.y)for(var d=0;
d<this.points.length;
d++){
var e=this.points[d];
if(e)for(var f=0;
f<e.length;
f++){
var g=e[f];
g.x=this.holder.points[d][f].x+b;
g.y=this.holder.points[d][f].y+c
}
}this.oriPos.x=this.pos.x;
this.oriPos.y=this.pos.y
},aabbCheck:function(b,c){
void 0==c.w&&(c.w=2);
void 0==c.h&&(c.h=2);
return b.x+b.w>c.x&&b.x<c.x+c.w&&b.y+b.h>c.y&&b.y<c.y+c.h?!0:!1
},pointCheck:function(b,
c){
return b.x>=c.pos.x&&b.x<=c.pos.x+c.size.x&&b.y>=c.pos.y&&b.y<=c.pos.y+c.size.y?!0:!1
},drawTutorial:function(b,c,d,e,f){
if(!ig.global.wm&&!1!=ig.game.showTut){
var g=ig.game.getEntitiesByType(EntityGameControl)[0];
e=23;
if(!ig.global.wm&&null!=this.showTut){
this.textSet(e);
var m=0.95*this.ctx.measureText("WW").width;
b=_STRINGS.Tutorial[b];
b=b.desktop?ig.ua.mobile?b.mobile.split("\n"):b.desktop.split("\n"):b.split("\n");
for(var l=0;
l<b.length;
l++)this.textDraw({
tx:b[l],x:c,y:d+l*m,align:f,col:"#fff22f",
stroke:!0,alp:g.tutAlp,strokeAlp:g.tutAlp,strokeColour:"#7c2620",strokeLine:6,px:e
})
}
}
},checkDirection:function(b,c){
var d={
x:0,y:0
},e=this.vec(d,c),d=this.vec(d,{
x:b.x,y:b.y
});
return this.dot(this.normalize(e),this.normalize(d))
},placeEvenly:function(b,c,d,e,f){
var g=c+c*d;
return b-0.5*(g*e-c*d)+f*g
},createRotateJoint:function(b,c,d){
var e=new b2RevoluteJointDef;
e.bodyA=this.body;
e.bodyB=b.body;
e.collideConnected=!1;
c&&(e.localAnchorA=new b2Vec2(c.x,c.y));
d&&(e.localAnchorB=new b2Vec2(d.x,d.y));

e.referenceAngle=0;
return ig.world.CreateJoint(e)
},createRotateJoint2:function(b,c,d,e){
c=new b2RevoluteJointDef;
c.collideConnected=!1;
c.bodyA=b.body;
c.bodyB=this.body;
c.localAnchorA=new b2Vec2(0,0);
c.localAnchorB=new b2Vec2(0,0);
d&&(c.localAnchorA=new b2Vec2(d.x,d.y));
e&&(c.localAnchorB=new b2Vec2(e.x,e.y));
return ig.world.CreateJoint(c)
},createMotorRotateJoint:function(b,c,d,e){
var f=new b2RevoluteJointDef;
f.collideConnected=!1;
f.bodyA=b.body;
f.bodyB=this.body;
f.localAnchorA=new b2Vec2(0,0);
f.localAnchorB=
new b2Vec2(0,0);
d&&(f.localAnchorA=new b2Vec2(d.x,d.y));
e&&(f.localAnchorB=new b2Vec2(e.x,e.y));
f.motorSpeed=c;
f.maxMotorTorque=1E13;
f.enableMotor=!0;
return ig.world.CreateJoint(f)
},getCenter:function(){
null==this.center&&(this.center={

});
this.center.x=this.pos.x+0.5*this.size.x;
this.center.y=this.pos.y+0.5*this.size.y;
return this.center
},checkLastFrame:function(b,c){
void 0==c&&(c=1);
return this.currentAnim===this.anims[b]&&this.currentAnim.frame==this.anims[b].sequence.length-c?!0:!1
},checkFlip:function(){
this.flip!=
this.currentAnim.flip.x&&(this.currentAnim.flip.x=this.flip)
},move:function(){
if(this.targetX)if(this.targetPos.x!=Math.round(this.pos.x)||this.targetPos.y!=Math.round(this.pos.y)){
var b=this.targetPos.x-this.pos.x,c=this.targetPos.y-this.pos.y;
Math.abs(b)>this.maxSpeed&&(b=b/Math.abs(b)*this.maxSpeed);
Math.abs(c)>this.maxSpeed&&(c=c/Math.abs(c)*this.maxSpeed);
this.pos.x+=b;
this.pos.y+=c
}else this.toggleTarget()
},setHitArea:function(){
this.hitArea={

};
this.hitArea.w=(this.hitAreaPercent.maxX-this.hitAreaPercent.minX)*
this.size.x;
this.hitArea.h=(this.hitAreaPercent.maxY-this.hitAreaPercent.minY)*this.size.y;
this.hitArea.minY=this.hitAreaPercent.minY*this.size.y;
this.hitArea.maxY=this.hitAreaPercent.maxY*this.size.y;
!0==this.flip?(this.hitArea.minX=this.hitAreaPercent.minX*this.size.x,this.hitArea.maxX=this.hitAreaPercent.maxX*this.size.x):(this.hitArea.minX=(1-this.hitAreaPercent.maxX)*this.size.x,this.hitArea.maxX=(1-this.hitAreaPercent.minX)*this.size.x)
},drawLine:function(b,c,d){
void 0==d&&(d="pink");
this.ctx.save();

this.ctx.strokeStyle=d;
this.ctx.lineWidth=3;
this.ctx.beginPath();
this.ctx.moveTo(b.x,b.y);
this.ctx.lineTo(c.x,c.y);
this.ctx.stroke();
this.ctx.restore()
},update:function(){
ig.global.wm||(this.parent(),this.getCenter())
},normalize:function(b){
var c=this.mag(b);
return{
x:b.x/c,y:b.y/c
}
},getLineWidth:function(b,c){
var d=this.vec(b,c);
return this.mag(d)
},getLine:function(){
this.getCenter();
this.startPoint={
x:this.center.x+0.5*Math.cos(this.currentAnim.angle+0.5*Math.PI)*this.size.y,y:this.center.y+0.5*
Math.sin(this.currentAnim.angle+0.5*Math.PI)*this.size.y
};
this.endPoint={
x:this.center.x+0.5*Math.cos(this.currentAnim.angle+1.5*Math.PI)*this.size.y,y:this.center.y+0.5*Math.sin(this.currentAnim.angle+1.5*Math.PI)*this.size.y
};
this.lineWidth=this.getLineWidth(this.startPoint,this.endPoint);
this.lineVector=this.vec(this.startPoint,this.endPoint)
},closestPointOnLine:function(b,c,d){
d={
x:d.x-b.x,y:d.y-b.y
};
c={
x:c.x-b.x,y:c.y-b.y
};
return{
x:b.x+this.dot(d,c)/this.dot(c,c)*c.x,y:b.y+this.dot(d,c)/this.dot(c,
c)*c.y
}
},offsetRotatePoint:function(b,c,d,e){
var f=c.x-b.x,g=c.y-b.y;
c=this.dist(b,c);
d/=c;
e=this.rotateVector({
x:f*d,y:g*d
},e);
return{
x:b.x+e.x,y:b.y+e.y
}
},getLinePercent:function(b,c,d){
return{
x:b.x+(c.x-b.x)*d,y:b.y+(c.y-b.y)*d
}
},project:function(b,c,d){
var e=d.x-c.x,f=d.y-c.y,g=(b.x-c.x)*e+(b.y-c.y)*f,m=g/(e*e+f*f),g=(d.x-c.x)*(b.y-c.y)-(d.y-c.y)*(b.x-c.x);
return{
point:{
x:c.x+e*m,y:c.y+f*m
},left:1>g,dot:g,t:m
}
},rotateVector:function(b,c){
var d=Math.cos(c),e=Math.sin(c);
return{
x:b.x*d-b.y*e,y:b.x*
e+b.y*d
}
},dist:function(b,c){
var d=b.x-c.x,e=b.y-c.y;
return Math.sqrt(d*d+e*e)
},getTargetPercent:function(b,c){
return c/b
},mag:function(b){
return Math.sqrt(b.x*b.x+b.y*b.y)
},vec:function(b,c){
return{
x:c.x-b.x,y:c.y-b.y
}
},dot:function(b,c){
return b.x*c.x+b.y*c.y
},deepCopy:function(b){
return JSON.parse(JSON.stringify(b))
},soundCheck:function(b){
if(11!=ig.soundHandler.ie&&ig.soundHandler.sfxPlayer.soundList[b])try{
return ig.soundHandler.sfxPlayer.soundList[b]._sounds[0]._ended
}catch(c){
console.log(c)
}
},
sounder:function(b){
if(11!=ig.soundHandler.ie)try{
ig.soundHandler.sfxPlayer.play(b)
}catch(c){

}
},stopSound:function(b){
if(11!=ig.soundHandler.ie)try{
ig.soundHandler.sfxPlayer.stop(b)
}catch(c){
console.log(c)
}
},setSheet:function(){
this.animSheet=new ig.AnimationSheet(this.im.path,this.im.width/this.sheetX,this.im.height/this.sheetY)
},setIdle:function(){
this.animSheet=new ig.AnimationSheet(this.im.path,this.im.width/this.sheetX,this.im.height/this.sheetY);
this.addAnim("idle",0.03,[0],!0);
this.currentAnim=
this.anims.idle
},abCheck:function(b){
var c=ig.game.getEntitiesByType(EntityPointer)[0];
return c.pos.x>b.pos.x&&c.pos.y>b.pos.y&&c.pos.x<b.pos.x+b.size.x&&c.pos.y<b.pos.y+b.size.y?!0:!1
},setSize:function(){
this.size.x=this.im.width/this.sheetX;
this.size.y=this.im.height/this.sheetY;
this.halfSize.x=0.5*this.size.x;
this.halfSize.y=0.5*this.size.y
},setAnim:function(){
var b=0,c;
for(c in this.sheets){
var d=this.sheets[c];
d.startFrame=b;
null==d.time&&(d.time=0.05);
null==d.stop&&(d.stop=!1);
null==d.totalF&&
(d.totalF=1);
for(var e=[],f=0;
f<d.totalF;
f++)e.push(b+f);
b+=d.totalF;
this.addAnim(c,d.time,e,d.stop);
!0==this.flip&&(this.anims[c].flip.x=!0);
this.rot&&(this.anims[c].angle=this.rot)
}
},setSheet:function(){
this.size.x=this.im.width/this.sheetX;
this.size.y=this.im.height/this.sheetY;
this.animSheet=new ig.AnimationSheet(this.im.path,this.size.x,this.size.y)
},getDistance:function(b,c){
var d=b.x-c.x,e=b.y-c.y;
return Math.sqrt(d*d+e*e)
},getPos:function(){
console.log(this.pointer.pos.x,this.pointer.pos.y)
},
setPulleyJoint:function(b,c,d,e){
d=new Box2D.Common.Math.b2Vec2(d.x,d.y);
e=new Box2D.Common.Math.b2Vec2(e.x,e.y);
var f=new Box2D.Dynamics.Joints.b2PulleyJointDef;
f.Initialize(b,c,d,e,b.GetWorldCenter(),c.GetWorldCenter(),1);
this.world.CreateJoint(f)
},posXY:function(b){
b.pos.x=this.pointer.pos.x;
b.pos.y=this.pointer.pos.y;
console.log(this.pos.x,this.pos.y)
},resetFrame:function(b){
this[b].ended=!1;
this[b].frame=0
},runAnim:function(b){
void 0==this[b]&&(this[b]={

});
this[b].ended=this[b].ended||!1;
this[b].loop=
this[b].loop||!1;
this[b].frame=this[b].frame||0;
this[b].frameTimer=this[b].frameTimer||new ig.Timer;
this[b].frameTime=this[b].frameTime||0.03;
!0!=this[b].ended&&(!1==this[b].loop&&this[b].frame==this[b].frames.length-1?(this[b].ended=!0,this.done&&this.done(b)):1<this[b].frames.length&&this[b].frameTimer.delta()>this[b].frameTime&&(this[b].frameTimer.reset(),this[b].frame=(this[b].frame+1)%this[b].frames.length))
},bodyFollowTween:function(){
if(!0==this.onTrack){
var b=this.body.GetPosition();
b.x=this.knotPos.x*
Box2D.SCALE;
b.y=this.knotPos.y*Box2D.SCALE;
this.body.SetTransform(b,this.body.GetAngle());
b=this.body.GetPosition();
this.pos={
x:b.x/Box2D.SCALE-this.size.x/2,y:b.y/Box2D.SCALE-this.size.y/2
};
this.angle=this.body.GetAngle().round(2)
}
},tweener:function(b,c,d,e,f,g){
var m={

};
m[b]=c;
null==f&&(f=0);
null==e&&(e="none");
this.tween("this"==b?c:m,d,{
delay:f,targ:b,seq:e,onComplete:function(){
null!=e&&this.tweenF(e,b,g)
}.bind(this),easing:ig.Tween.Easing.Sinusoidal.EaseOut
}).start()
},tweener2:function(b,c,
d,e,f){
var g={

};
g[b]=c;
null==f&&(f=0);
null==e&&(e="none");
this.tween("this"==b?c:g,d,{
delay:f,targ:b,seq:e,onComplete:function(){
null!=e&&this.tweenF(e,b)
}.bind(this),easing:ig.Tween.Easing.Linear.EaseNone
}).start()
},tweener3:function(b,c,d,e,f,g){
var m={

};
m[b]=c;
null==f&&(f=0);
null==e&&(e="none");
this.tween("this"==b?c:m,d,{
delay:f,targ:b,seq:e,onComplete:function(){
null!=e&&this.tweenF(e,b)
}.bind(this),easing:g
}).start()
},sizer:function(b,c,d,e,f,g,m,l){
this.size.x=b.width/c*this.base.oriSc+(m||
0);
this.size.y=b.height/d*this.base.oriSc+(l||0);
!0==g?(this.pos.x=e-this.size.x/2,this.pos.y=f-this.size.y/2):(this.pos.x=e,this.pos.y=f)
},ctxDrawer:function(b){
var c=b.ctx||ig.system.context,d=b.offX||0,e=b.offY||0,f=b.cent||!1,g=null==b.scX?1:b.scX,m=null==b.flipX?1:b.flipX,l=null==b.flipY?1:b.flipY,j=null==b.scY?1:b.scY,r=null==b.alp&&0!=b.alp?1:b.alp,s=null==b.rot?0:b.rot,z=b.sx,B=b.sy,A=b.sw,G=b.sh,D=A*g,x=G*j;
if(!(0>=r))if(0<s||0>g||0>j){
var I=b.x,E=b.y,d=f?-A/2+d:d||0,e=f?-G/2+e:e||0;
0<A&&
0<G&&(c.save(),c.translate(I,E),c.scale(g*m,j*l),c.rotate(2*Math.PI/360*s),c.globalAlpha=r,c.drawImage(b.pic,z,B,A,G,d,e,A,G),c.restore())
}else I=f?b.x-D/2+d:b.x+d,E=f?b.y-x/2+e:b.y+e,0<A&&0<G&&(c.globalAlpha=r,c.drawImage(b.pic,z,B,A,G,I,E,D,x),c.globalAlpha=1)
},scaleVertices:function(b){
for(var c=0;
c<b.length;
c++)for(var d=0;
d<b[c].length;
d++)b[c][d].x*=this.sc,b[c][d].y*=this.sc
},frameDrawer:function(b){
var c=b.ctx||ig.system.context,d=b.offX||0,e=b.offY||0,f=b.cent||!1,g=null==b.scX?1:b.scX,m=
null==b.scY?1:b.scY,l=null==b.alp&&0!=b.alp?1:b.alp,j=null==b.rot?0:b.rot,r=b.frame.x,s=b.frame.y,z=b.frame.w,B=b.frame.h,A=z*g,G=B*m;
if(!(0>=l))if(0<j||0>g||0>m){
var D=b.x,x=b.y,d=f?-z/2+d:d||0,e=f?-B/2+e:e||0;
0<z&&0<B&&(c.save(),c.translate(D,x),c.scale(g,m),c.rotate(2*Math.PI/360*j),c.globalAlpha=l,c.drawImage(b.pic,r,s,z,B,d,e,z,B),c.restore())
}else D=f?b.x-A/2+d:b.x+d,x=f?b.y-G/2+e:b.y+e,0<z&&0<B&&(c.globalAlpha=l,c.drawImage(b.pic,r,s,z,B,D,x,A,G),c.globalAlpha=1)
},quickDraw:function(b){
!0==
this[b].animate&&!1==this.main.gamePaused&&this.runAnim(b);
this.drawer({
pic:this[b].im,x:this[b].x,y:this[b].y,frameX:this[b].frameX,frameY:this[b].frameY,frame:!1==this.checkFrame(b)?0:this[b].frames[this[b].frame],cent:this[b].cent,rot:void 0==this[b].rot?this.rot:this[b].rot,offX:this[b].off.x,offY:this[b].off.y,scX:this.scX*this[b].scX,scY:this.scY*this[b].scY
})
},drawer:function(b){
var c=null==b.alp&&0!=b.alp?1:b.alp,d=null==b.scX?1:b.scX,e=null==b.scY?1:b.scY,f=null==b.flipX?1:b.flipX,g=null==
b.flipY?1:b.flipY;
if(!(0==c||0==d||0==e)){
var m=b.ctx||ig.system.context,l=b.offX||0,j=b.offY||0,r=b.cent||!1,s=null==b.rot?0:b.rot,z=b.frameX||1,B=b.frameY||1,A=b.frame||0,G=b.pic.width/z*(A%z),A=b.pic.height/B*Math.floor(A/z),D=b.pic.width/z,x=b.pic.height/B,z=b.pic.width/z*d,B=b.pic.height/B*e,l=l*D,j=j*x;
0>=c||(z=r?b.x-z/2+l:b.x+l,r=r?b.y-B/2+j:b.y+j,0!=l&&(l=-l),0!=j&&(j=-j),0<D&&0<x&&(m.save(),m.translate((z-ig.game.screen.x)*ig.system.scale,(r-ig.game.screen.y)*ig.system.scale),m.scale(d,e),
m.rotate(b.rad?b.rad:2*Math.PI/360*s),m.scale(f,g),m.globalAlpha=c,m.drawImage(b.pic.data,Math.floor(G)*ig.system.scale,Math.floor(A)*ig.system.scale,Math.floor(D)*ig.system.scale,Math.floor(x)*ig.system.scale,Math.floor(l)*ig.system.scale,Math.floor(j)*ig.system.scale,Math.floor(D)*ig.system.scale,Math.floor(x)*ig.system.scale),m.restore()))
}
},textSet:function(b,c,d,e){
void 0!=b&&(this.ctxRef=e=e||ig.system.context,e.font=b+"px "+(d||"fire"),c&&(e.fillStyle=c))
},textW:function(b,c){
this.textSet(c);

var d=d||ig.system.context;
return Math.floor(d.measureText(b).width)
},textMax:function(b){
this.textSet(b.px,"white");
return this.textW(b.tx)>b.maxWidth?b.maxWidth/this.textW(b.tx):1
},textDraw:function(b){
var c=b.rot?b.rot:0,d=b.tx?b.tx:0,e=b.x?b.x:0,f=b.y?b.y:0,g=void 0==b.scX?1:b.scX,m=void 0==b.scY?1:b.scY,l=void 0==b.scX?1:b.scX,j=void 0==b.scY?1:b.scY,r=b.stroke?b.stroke:!1,s=void 0==b.strokeAlp?1:b.strokeAlp,z=b.strokeColour?b.strokeColour:"black",B=void 0==b.alp?1:b.alp,A=b.col?b.col:this.ctx.fillStyle,
G=b.font||"fire",D=b.px||10,x=b.strokeLine||3,I=b.followScreen||!0,E=b.align||"center";
if(0!=B){
var J=b.ctx||ig.system.context;
this.ctxRef=b.ctx||ig.system.context;
J.font=D+"px "+G;
void 0!=b.maxWidth&&this.textW(d)*g>b.maxWidth&&(l=b.maxWidth/this.textW(d),j=m/g*l);
"left"==E?e+=0.5*this.textW(d)*l:"right"==E&&(e-=0.5*this.textW(d)*l);
J.save();
b=J.measureText("M").width*j;
!0==I?J.translate((e-ig.game.screen.x)*ig.system.scale,(f-ig.game.screen.y)*ig.system.scale):J.translate(e,f);
J.scale(l,j);
J.rotate(c?
2*Math.PI/360*c:0);
c=0.4*b;
J.textBaseline="alphabetic";
!0==r&&(J.fillStyle=z,J.globalAlpha=s,J.lineWidth=x,J.lineCap="round",J.lineJoin="round",J.strokeStyle=z,J.strokeText(d,-this.textW(d)/2,c+0.05*D),J.fillText(d,-this.textW(d)/2,c+0.05*D),J.strokeText(d,-this.textW(d)/2,c),J.fillText(d,-this.textW(d)/2,c));
J.fillStyle=A;
J.globalAlpha=B;
J.fillText(d,-this.textW(d)/2,c);
J.restore()
}
},checkStorage:function(){
try{
return localStorage.setItem("test","test"),localStorage.removeItem("test"),"localStorage"in
window&&null!==window.localStorage
}catch(b){
return!1
}
},shuffleArray:function(b){
for(var c=b.length,d,e;
0<c;
)e=Math.floor(Math.random()*c),c--,d=b[c],b[c]=b[e],b[e]=d;
return b
}
})
});
ig.baked=!0;

ig.module("game.entities.gentities.smoke").requires("impact.entity","game.entities.pointer","impact.entity-pool","game.entities.plain").defines(function(){
EntitySmoke=EntityPlain.extend({
size:{
x:50,y:50
},zIndex:1E3,im:new ig.Image("media/graphics/games/ingame/smoke.png"),particles:[],sc:1,alp:1,total:5,percent:0.2,init:function(b,c,d){
this.parent(b,c,d);
this.ctx=ig.system.context;
ig.global.wm||(this.getCenter(),this.alp=this.sc=1,this.total=5,this.percent=0.2,this.createParticle(),this.tweenF("grow"),
ig.game.sortEntitiesDeferred())
},tweenF:function(b){
switch(b){
case "grow":this.tweener("this",{
percent:1
},1,"die");
this.tweener("this",{
sc:0
},0.4,"",0.6);
break;
case "die":this.kill()
}
},createParticle:function(){
if(!(this.particles.length>=this.total))for(var b=0;
b<this.total;
b++){
var c={
oriSc:0.2+0.3*Math.random(),dir:b*(2*Math.PI/this.total)+Math.PI*Math.random(),alp:1,h:33+20*Math.random(),l:80+20*Math.random(),angle:2*Math.PI*Math.random(),rotSpeed:0.1*Math.PI*Math.random(),percent:0,moveDistance:35+
20*Math.random()
};
!0==this.big&&(c.oriSc*=2);
this.particles.push(c)
}
},drawSmoke:function(){
for(var b=this.ctx,c=0;
c<this.particles.length;
c++){
var d=this.particles[c];
d.angle+=d.rotSpeed;
b.save();
this.ctx.translate(this.center.x+Math.cos(d.dir)*d.moveDistance*this.percent-2*ig.game.screen.x,this.center.y+Math.sin(d.dir)*d.moveDistance*this.percent-2*ig.game.screen.y);
b.scale(this.sc*d.oriSc,this.sc*d.oriSc);
b.rotate(d.angle);
b.drawImage(this.im.data,0.5*-this.im.width,0.5*-this.im.height);
b.restore()
}
},
draw:function(){
this.parent();
this.ctx.globalAlpha=this.alp;
this.drawSmoke();
this.ctx.globalAlpha=1
},update:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.ball-trail").requires("impact.entity").defines(function(){
GameTrailNode=ig.Class.extend({
x:0,y:0,time:0,remainder:0,prev:null,next:null,l:0,w:1,dx:0,dy:0,adx:0,ady:0,ndx:0,ndy:0,init:function(b,c,d,e){
this.x=b;
this.y=c;
this.time=d;
this.remainder=e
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
this.prev?(this.adx=
(this.dx+this.next.dx)/2,this.ady=(this.dy+this.next.dy)/2,this.ndx=-this.ady,this.ndy=this.adx):(this.adx=this.next.dx,this.ady=this.next.dy,this.ndx=-this.ady,this.ndy=this.adx,this.dx=this.next.dx,this.dy=this.next.dy)
},setPrev:function(b){
this.prev=b
}
});
EntityBallTrail=ig.Entity.extend({
zIndex:90,nodeList:[],lineList:[],pollInterval:0.01,pollMaxDuration:0.15,maxPollInterval:0.1,nodeMinDistance:16,chains:[],enabled:!1,ball:null,init:function(b,c,d){
this.parent(b,c,d)
},draw:function(){
var b=ig.system.context;

b.save();
for(var c=0;
c<this.lineList.length;
c++)this.drawLineFromNodeList(this.lineList[c]);
this.drawLineFromNodeList(this.nodeList);
b.restore()
},update:function(){
if(null!=ig.game.isBall.body){
for(var b=ig.system.clock.delta(),c=b%this.pollInterval;
0<this.nodeList.length;
){
var d=this.nodeList[0];
if(b-c-(d.time-d.remainder)>=this.pollMaxDuration)this.nodeList.splice(0,1),0<this.nodeList.length&&this.nodeList[0].setPrev(null);
else break
}for(var e=0;
e<this.lineList.length;
){
for(var f=this.lineList[e];
0<
f.length;
)if(d=f[0],b-c-(d.time-d.remainder)>=this.pollMaxDuration)f.splice(0,1),0<f.length&&f[0].setPrev(null);
else break;
0==f.length?this.lineList.splice(0,1):e++
}if(!(0<this.nodeList.length&&(e=this.nodeList[this.nodeList.length-1],b-(e.time-e.remainder)<this.pollInterval))){
e=ig.game.isBall.body.GetPosition();
d=e.x/Box2D.SCALE;
f=e.y/Box2D.SCALE;
if(0<this.nodeList.length){
var e=this.nodeList[this.nodeList.length-1],g=d-e.x,e=f-e.y;
if(g*g+e*e<this.nodeMinDistance)return
}b=new GameTrailNode(d,f,
b,c);
0<this.nodeList.length&&(e=this.nodeList[this.nodeList.length-1],e.setNext(b),b.setPrev(e));
this.nodeList.push(b)
}
}
},drawLineFromNodeList:function(b){
if(b&&!(1>=b.length)){
var c=ig.system.context;
c.save();
c.lineWidth=3;
c.strokeStyle="rgba(179,140,60,0.5)";
for(var d=25,e=0;
e<b.length;
e++){
var f=b[e],g=ig.system.clock.delta()-f.time,g=g/this.pollMaxDuration;
1<g&&(g=1);
g=1-g;
f.t=g;
f.w=d*g
}c.beginPath();
f=b[0];
g=f.x-f.dx*f.w-ig.game.screen.x;
f=f.y-f.dy*f.w-ig.game.screen.y;
c.moveTo(g,f);
for(e=0;
e<
b.length-1;
e++)f=b[e],g=f.x+f.ndx*f.w-ig.game.screen.x,f=f.y+f.ndy*f.w-ig.game.screen.y,c.lineTo(g,f);
f=b[b.length-1];
d>f.l&&(d=f.l);
g=f.x+f.ndx*f.w-f.dx*d-ig.game.screen.x;
f=f.y+f.ndy*f.w-f.dy*d-ig.game.screen.y;
c.lineTo(g,f);
f=b[b.length-1];
g=f.x+f.dx*f.w-ig.game.screen.x;
f=f.y+f.dy*f.w-ig.game.screen.y;
c.lineTo(g,f);
f=b[b.length-1];
g=f.x-f.ndx*f.w-f.dx*d-ig.game.screen.x;
f=f.y-f.ndy*f.w-f.dy*d-ig.game.screen.y;
c.lineTo(g,f);
for(e=b.length-2;
0<=e;
e--)f=b[e],g=f.x-f.ndx*f.w-ig.game.screen.x,f=f.y-
f.ndy*f.w-ig.game.screen.y,c.lineTo(g,f);
c.closePath();
c.fillStyle="rgba(179,212,79,0.75)";
c.fill();
d=25;
for(e=0;
e<b.length;
e++)f=b[e],g=ig.system.clock.delta()-f.time,g/=this.pollMaxDuration,1<g&&(g=1),g-=1,f.t=g,f.w=d*g*g;
c.beginPath();
f=b[0];
g=f.x-f.dx*f.w-ig.game.screen.x;
f=f.y-f.dy*f.w-ig.game.screen.y;
c.moveTo(g,f);
for(e=0;
e<b.length-1;
e++)f=b[e],g=f.x+f.ndx*f.w-ig.game.screen.x,f=f.y+f.ndy*f.w-ig.game.screen.y,c.lineTo(g,f);
f=b[b.length-1];
d>f.l&&(d=f.l);
g=f.x+f.ndx*f.w-f.dx*d-ig.game.screen.x;

f=f.y+f.ndy*f.w-f.dy*d-ig.game.screen.y;
c.lineTo(g,f);
f=b[b.length-1];
g=f.x+f.dx*f.w-ig.game.screen.x;
f=f.y+f.dy*f.w-ig.game.screen.y;
c.lineTo(g,f);
f=b[b.length-1];
g=f.x-f.ndx*f.w-f.dx*d-ig.game.screen.x;
f=f.y-f.ndy*f.w-f.dy*d-ig.game.screen.y;
c.lineTo(g,f);
for(e=b.length-2;
0<=e;
e--)f=b[e],g=f.x-f.ndx*f.w-ig.game.screen.x,f=f.y-f.ndy*f.w-ig.game.screen.y,c.lineTo(g,f);
c.closePath();
c.fillStyle="rgb(179,212,79)";
c.fill();
c.restore()
}
}
})
});
ig.baked=!0;

ig.module("game.entities.ring").requires("impact.entity","game.entities.plain").defines(function(){
EntityRing=EntityPlain.extend({
size:{
x:50,y:50
},scX:0,scY:0,alp:1,growSize:1.52,im:new ig.Image("media/graphics/games/ingame/ring.png"),init:function(b,c,d){
this.parent(b,c,d);
this.ctx=ig.system.context;
ig.global.wm||(this.tweenF("grow"),ig.game.sortEntitiesDeferred())
},tweenF:function(b){
switch(b){
case "grow":this.tweener("this",{
scX:this.growSize,scY:this.growSize,alp:0
},0.3,"die");
break;
case "die":this.kill()
}
},
draw:function(){
this.parent();
this.drawer({
pic:this.im,x:this.pos.x,y:this.pos.y,scX:this.scX,scY:this.scY,frameX:this.sheetX,frame:this.frame,offX:0.5,offY:0.5,alp:this.alp
})
},update:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.gentities.ball").requires("plugins.box2d.entity","game.entities.gentities.smoke","game.entities.ball-trail","game.entities.ring").defines(function(){
EntityBall=ig.Box2DEntity.extend({
type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,ballIm:new ig.Image("media/graphics/games/ingame/soccer-ball.png"),zIndex:1E3,box2dType:1,dynamicType:0,density:0.1,friction:0.3,restitution:0.3,isClicked:!1,spawnedSmoke:!1,checkWall:!1,checkWall2:!1,isGameOver:!1,countTouch:0,stopCheck:!1,
createBodyBall:!1,checkWall1:!1,name:"ball",init:function(){
this.setupAnim();
this.parents=ig.game.gameController;
ig.game.isBall=this;
ig.game.spawnEntity(EntityBallTrail,this.getCenterX(),this.getCenterY(),{
zIndex:this.zIndex-1
});
this.timerSpawned=new ig.Timer(0.5);
this.timerCheckSound=new ig.Timer(1);
ig.game.sortEntitiesDeferred()
},ready:function(){
0<this.rotate&&(this.angle=this.rotate*Math.PI/180)
},clickedBall:function(){
if(this.body){
var b=ig.game.io.getClickPos(),c=this.getCenter();
c.x-=ig.game.screen.x;

c.y-=ig.game.screen.y;
var d=c.x-b.x,b=c.y-b.y,c=Math.sqrt(Math.pow(d,2)+Math.pow(b,2)),e=this.size.x/2;
if(!(c>e+(ig.ua.mobile?1.5*e:this.size.x/2)))ig.soundHandler.sfxPlayer.play("ball"),d*=200,b=500*(b-this.size.y/4),-33E3>b&&(b=-33E3),0>b&&-25E3<b&&(b=-25E3),this.body.SetLinearVelocity(new Box2D.Common.Math.b2Vec2(0,0)),d=new Box2D.Common.Math.b2Vec2(d,b),this.body.ApplyForce(d,this.body.GetPosition()),this.stopCheck=this.checkWall=!1,this.countTouch=0,this.parents.addScore(),this.spawnEntity(EntityRing,
this.getCenterX()-50,this.getCenterY()-50)
}
},setupAnim:function(){
var b=this.ballIm;
this.animSheet=new ig.AnimationSheet(b.path,b.width,b.height);
this.addAnim("idle",0.1,[0],!0);
this.currentAnim=this.anims.idle;
this.size.x=this.animSheet.width;
this.size.y=this.animSheet.height;
this.pos.x=ig.responsive.halfWidth-this.size.x/2+ig.game.screen.x;
this.pos.y=ig.responsive.halfHeight-this.size.y/2+ig.game.screen.y
},update:function(){
!ig.game.gameController.paused&&!ig.game.box2dPaused&&(this.parent(),ig.game.isGameOver||
(ig.game.gameController.stopTimer&&!this.createBodyBall&&(this.createBodyBall=this.isClicked=!0,this.createBody(),ig.game.gameController.tutorial&&(ig.game.tutorial=!1,ig.game.save("tutorial",ig.game.tutorial),ig.game.gameController.tutorial.kill())),0<this.timerSpawned.delta()&&(this.spawnedSmoke=!1,this.timerSpawned.reset()),0>=ig.game.lives&&(ig.game.lives=0,this.spawnGameover())))
},beginContact:function(b){
!ig.game.isGameOver&&!this.stopCheck&&(b&&!this.spawnedSmoke&&(ig.game.spawnEntity(EntitySmoke,
this.pos.x+this.size.x/2+ig.game.screen.x-30,this.pos.y+this.size.y/2+ig.game.screen.y),this.spawnedSmoke=!0),b&&"wall1"===b.name&&(this.countTouch++,6<this.countTouch&&(this.countTouch=6,this.stopCheck=!0),this.checkWall||(this.checkWall1=this.checkWall=!0,this.parents.resetAll(),ig.game.lives--),ig.soundHandler.sfxPlayer.play("wall")),b&&"wall2"===b.name&&ig.soundHandler.sfxPlayer.play("wall"))
},spawnGameover:function(){
ig.game.isGameOver||(ig.game.isGameOver=!0,setTimeout(function(){
this.spawnEntity(EntityPopupGameOver,
0,0)
}.bind(this),2E3),ig.soundHandler.sfxPlayer.play("whistle2"))
},getArea:function(b){
return{
left:this.pos.x-b,right:this.pos.x+this.size.x+b,top:this.pos.y-b,bottom:this.pos.y+this.size.y+b
}
}
})
});
ig.baked=!0;

ig.module("game.entities.gentities.wall").requires("plugins.box2d.entity").defines(function(){
EntityWall=ig.Box2DEntity.extend({
zIndex:800,box2dType:0,dynamicType:2,density:1,friction:0.5,restitution:0.8,name:"wall1",anchorType:"none",init:function(b,c,d){
this.name=d.name;
this.setupSizePos();
ig.game.sortEntitiesDeferred()
},setupSizePos:function(){
switch(this.name){
case "wall1":this.size.x=685;
this.size.y=26;
this.pos.x=ig.responsive.halfWidth-342.5;
this.pos.y=ig.responsive.halfHeight+342.5-26;
break;

case "wall2":this.size.x=685;
this.size.y=26;
this.pos.x=ig.responsive.halfWidth-342.5;
this.pos.y=ig.responsive.halfHeight-342.5;
break;
case "wall3":this.size.x=26;
this.size.y=685;
this.pos.x=ig.responsive.halfWidth-342.5-26;
this.pos.y=ig.responsive.halfHeight-342.5;
break;
case "wall4":this.size.x=26,this.size.y=685,this.pos.x=ig.responsive.halfWidth+342.5,this.pos.y=ig.responsive.halfHeight-342.5
}this.pos.x+=ig.game.screen.x;
this.pos.y+=ig.game.screen.y
},draw:function(){
var b=ig.system.context;
b.fillStyle=
"white";
b.fillRect(this.pos.x-ig.game.screen.x,this.pos.y-ig.game.screen.y,this.size.x,this.size.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.gentities.football-shoes").requires("impact.entity").defines(function(){
EntityFootballShoes=ig.Entity.extend({
ShoesIm:new ig.Image("media/graphics/games/ingame/football-shoes.png"),type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,zIndex:2E3,init:function(b,c,d){
this.parent(b,c,d);
ig.game.isShoes=this;
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
this.setupAnim();
ig.game.sortEntitiesDeferred()
},setupAnim:function(){
var b=this.ShoesIm;
this.animSheet=new ig.AnimationSheet(b.path,
b.width,b.height);
this.addAnim("idle",0.1,[0],!0);
this.currentAnim=this.anims.idle;
this.size.x=60;
this.size.y=30;
this.offset.x-=110;
this.offset.y-=35;
this.pos.x=this.pointer.pos.x-this.size.x/2-30+ig.game.screen.x;
this.pos.y=this.pointer.pos.y-15+ig.game.screen.y
},update:function(){
!ig.game.gameController.paused&&!ig.game.box2dPaused&&!ig.game.isGameOver&&(this.parent(),ig.game.npaused||(this.pos.x=this.pointer.pos.x-this.size.x/2-30+ig.game.screen.x,this.pos.y=this.pointer.pos.y-15+ig.game.screen.y))
},
changeAngle:function(){
!ig.game.gameController.paused&&!ig.game.box2dPaused&&!ig.game.isGameOver&&this.tween({
currentAnim:{
angle:-Math.PI/5
}
},0.1,{
easing:ig.Tween.Easing.Elastic.EaseOut,onComplete:function(){
this.tween({
currentAnim:{
angle:0
}
},0.1).start()
}.bind(this)
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.gentities.screen-game").requires("impact.entity").defines(function(){
EntityScreenGame=ig.Entity.extend({
scoreLiveIm:new ig.Image("media/graphics/games/ingame/score-live.png"),zIndex:1E4,stopTimer:!1,init:function(b,c,d){
this.parent(b,c,d);
ig.game.isScreenGame=this;
this.pos.x=ig.responsive.halfWidth;
this.pos.y=-130+ig.game.screen.y;
ig.game.sortEntitiesDeferred()
},tweenIn:function(){
this.y0=1.1<ig.system.height/ig.system.width?ig.responsive.halfHeight-360+ig.game.screen.y:ig.responsive.halfHeight-
250+ig.game.screen.y;
this.tween({
pos:{
x:ig.responsive.halfWidth,y:this.y0
}
},0.3).start()
},tweenOut:function(){
this.tween({
pos:{
x:ig.responsive.halfWidth,y:-130+ig.game.screen.y
}
},0.1).start()
},draw:function(){
this.parent();
ig.game.gameController.stopTimer&&!ig.game.isDrawTime&&(ig.game.setTextStyle("70px mainfont","#fff","center"),ig.game.setStrokeStyle("orange",8),ig.game.drawTextStroke(ig.game.score,ig.responsive.halfWidth,this.pos.y-ig.game.screen.y))
},repos:function(){
this.pos.y=1.1<window.innerHeight/
window.innerWidth?this.y0=ig.responsive.halfHeight-360+ig.game.screen.y:this.y0=ig.responsive.halfHeight-250+ig.game.screen.y
}
})
});
ig.baked=!0;

ig.module("game.entities.gentities.star-effect").requires("plugins.box2d.entity").defines(function(){
EntityStarEffect=ig.Entity.extend({
zIndex:1E6,init:function(b,c,d){
this.parent(b,c,d);
for(b=0;
15>b;
b++)this.spawnEntity(EntityEffect,this.pos.x,this.pos.y);
ig.game.sortEntitiesDeferred()
}
});
EntityEffect=ig.Entity.extend({
image:new ig.Image("media/graphics/games/ingame/star.png"),lifeTime:1,maxVel:{
x:1E3,y:1E3
},alpha:1,init:function(b,c,d){
this.parent(b,c,d);
this.halfHeight=this.halfWidth=25;
this.scale=
0.5*Math.random()+0.4;
b=2*-Math.random()*Math.PI;
c=500*Math.random()+70;
this.vel.x=c*Math.cos(b);
this.vel.y=c*Math.sin(b);
this.timer=new ig.Timer(this.lifeTime);
this.tween({
alpha:0
},this.lifeTime,{
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
},update:function(){
this.parent();
0<this.timer.delta()&&this.kill()
},draw:function(){
var b=ig.system.context;
b.save();
b.globalAlpha=this.alpha;
b.translate(this.getCenterX(),this.getCenterY());
b.scale(this.scale,this.scale);
this.image.draw(-this.halfWidth,
-this.halfHeight);
b.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.gentities.star").requires("impact.entity","game.entities.gentities.star-effect").defines(function(){
EntityStar=ig.Entity.extend({
type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,starIm:new ig.Image("media/graphics/games/ingame/star.png"),zIndex:1E3,name:"star",alpha:1,isChecked:!1,vAlpha:0,oriPos:{
x:0,y:0
},init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.setupAnim(),ig.game.sortEntitiesDeferred())
},setupAnim:function(){
var b=this.starIm;
this.animSheet=new ig.AnimationSheet(b.path,
b.width,b.height);
this.size.x=this.animSheet.width;
this.size.y=this.animSheet.height;
this.minDist=(ig.game.isBall.size.x+this.size.x)/2;
this.timer=new ig.Timer;
this.timerReset=new ig.Timer(6);
this.fadeOut()
},fadeOut:function(){
this.isChecked=!1;
this.timerReset.reset();
this.tween({
vAlpha:0
},0.25,{
onComplete:function(){
this.setPos();
this.tween({
vAlpha:1
},0.4,{
onComplete:function(){
this.isChecked=!0;
this.timerReset.reset()
}.bind(this),delay:5
}).start()
}.bind(this)
}).start()
},update:function(){
!ig.game.gameController.paused&&
!ig.game.box2dPaused&&!ig.game.isGameOver&&(this.parent(),this.checkBall(),0<this.timerReset.delta()&&this.fadeOut())
},setPos:function(){
var b=ig.responsive.halfWidth-342.5+50-26,c=ig.responsive.halfWidth+342.5-50-26-this.size.x,d=ig.responsive.halfHeight-342.5+50,e=ig.responsive.halfHeight+342.5-50-this.size.y-150;
this.pos.x=ig.game.randomInt(b,c);
this.pos.y=ig.game.randomInt(d,e);
for(var f=ig.game.isBall.getArea(100);
this.pos.x>f.left&&this.pos.x<f.right&&this.pos.y>f.top&&this.pos.y<f.bottom;
)this.pos.x=
ig.game.randomInt(b,c),this.pos.y=ig.game.randomInt(d,e);
this.oriPos.x=this.pos.x+ig.game.screen.x;
this.oriPos.y=this.pos.y+ig.game.screen.y
},draw:function(){
this.parent();
var b=ig.system.context;
b.save();
b.globalAlpha=this.vAlpha;
this.starIm.draw(this.pos.x,this.pos.y+10*Math.sin(2*this.timer.delta()));
b.restore()
},checkBall:function(){
if(this.isChecked){
var b=ig.game.isBall.getCenter();
b.x-=ig.game.screen.x;
b.y-=ig.game.screen.y;
var c=this.getCenter();
Math.sqrt(Math.pow(b.x-c.x,2)+Math.pow(b.y-
c.y,2))<this.minDist&&(this.fadeOut(),ig.soundHandler.sfxPlayer.play("star"),this.spawnEntity(EntityStarEffect,c.x,c.y),ig.game.score+=20)
}
},repos:function(){
this.pos.x=this.oriPos.x-ig.game.screen.x;
this.pos.y=this.oriPos.y-ig.game.screen.y
}
})
});
ig.baked=!0;

ig.module("game.entities.confetti").requires("impact.entity").defines(function(){
EntityConfetti=ig.Entity.extend({
size:{
x:0,y:0
},confettiArea:{
x:1280,y:720
},particles:[],maxParticles:0,particleLimit:70,W:1280,H:720,anglex:0,zIndex:1E8,init:function(b,c,d){
this.parent(b,c,d);
ig.ua.mobile&&(this.confettiArea.x=720,this.confettiArea.y=1280,this.W=720,this.H=1280);
this.maxParticles=ig.game.valMax(53,this.particleLimit);
b="30,144,255 107,142,35 255,215,0 255,192,203 106,90,205 173,216,230 238,130,238 152,251,152 70,130,180 244,164,96 210,105,30 255,0,0".split(" ");

d.hp&&b.push("250,202,23");
for(d=0;
d<this.maxParticles;
d++)this.particles.push({
x:Math.random()*this.W,y:Math.random()*this.H,r:ig.game.randomInt(5,30),d:Math.random()*this.maxParticles+10,color:"rgba("+b[ig.game.randomInt(0,b.length-1)]+", 0.7)",tilt:Math.floor(10*Math.random())-10,tiltAngleIncremental:0.07*Math.random()+0.05,tiltAngle:0
})
},update:function(){
this.anglex+=0.01;
for(var b=0;
b<this.maxParticles;
b++){
var c=this.particles[b];
c.tiltAngle+=c.tiltAngleIncremental;
c.y+=(Math.cos(this.anglex+
c.d)+1+c.r/2)/2;
c.x+=Math.sin(this.anglex);
c.tilt=15*Math.sin(c.tiltAngle-b/3);
if(c.x>this.W+5||-5>c.x||c.y>this.H)this.particles[b]=0<b%5||0==b%2?{
x:Math.random()*this.W,y:-10,r:c.r,d:c.d,color:c.color,tilt:Math.floor(10*Math.random())-10,tiltAngle:c.tiltAngle,tiltAngleIncremental:c.tiltAngleIncremental
}:0<Math.sin(this.anglex)?{
x:-5,y:Math.random()*this.H,r:c.r,d:c.d,color:c.color,tilt:Math.floor(10*Math.random())-10,tiltAngleIncremental:c.tiltAngleIncremental
}:{
x:this.W+5,y:Math.random()*this.H,
r:c.r,d:c.d,color:c.color,tilt:Math.floor(10*Math.random())-10,tiltAngleIncremental:c.tiltAngleIncremental
}
}this.parent()
},draw:function(){
var b=ig.system.context;
ig.system.context.save();
ig.system.context.globalAlpha=0.3;
ig.system.context.fillStyle="#000";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
ig.system.context.restore();
b.save();
for(var c=0;
c<this.maxParticles;
c++){
var d=this.particles[c];
b.beginPath();
b.lineWidth=d.r/2;
b.strokeStyle=d.color;
b.moveTo(d.x+d.tilt+d.r/4,d.y);

b.lineTo(d.x+d.tilt,d.y+d.tilt+d.r/4);
b.stroke()
}b.restore()
}
})
});
ig.baked=!0;

ig.module("game.ui.popup-gameover").requires("game.ui.popup","game.entities.buttons.button-home","game.entities.buttons.button-replay","game.entities.confetti").defines(function(){
EntityPopupGameOver=EntityPopup.extend({
alpha:0.7,image:new ig.Image("media/graphics/games/ui/panel.png"),init:function(b,c,d){
this.parent(b,c,d);
this.title=_STRINGS.Game.GameOver;
this.y0=(ig.system.height-this.size.y)/2-45-ig.game.screen.x;
this.btDY=this.size.y+15;
this.spawnEntity(EntityConfetti,ig.game.centerX+50,0,{
zIndex:this.zIndex-
1
});
this.btHome=this.spawnEntity(EntityButtonHome,ig.game.centerX-50,0);
this.btReplay=this.spawnEntity(EntityButtonReplay,ig.game.centerX+50,0);
ig.game.sortEntitiesDeferred();
ig.game.score=this.getMaxOfArray(ig.game.gameController.arrayScore);
this.highscore=ig.game.load("highscore");
ig.game.score>this.highscore?(ig.game.save("highscore",ig.game.score),this.isHighscore=!0):this.isHighscore=!1;
this.textDY=242;
this.textDY2=410
},getMaxOfArray:function(b){
return Math.max.apply(null,b)
},update:function(){
this.parent();

var b=this.pos.x+this.size.x/2-ig.game.screen.x;
this.btHome.pos.x=b-this.btHome.size.x-30;
this.btReplay.pos.x=b+30;
this.btHome.pos.y=this.btReplay.pos.y=this.pos.y+550-ig.game.screen.y;
this.titleX=b;
this.titleY=this.pos.y+90-ig.game.screen.y
},moveIn:function(){
this.tween({
pos:{
y:this.y0
},alpha:0.7
},0.5,{
easing:this.easingIn,onComplete:function(){
this.callbackIn()
}.bind(this)
}).start()
},draw:function(){
this.parent();
ig.game.setTextStyle("100px mainfont","#fff","center");
ig.game.setStrokeStyle("#fff",
2);
var b=this.pos.x+this.size.x/2-ig.game.screen.x;
this.isHighscore?(ig.game.drawText(ig.game.score,b,this.pos.y+this.textDY+55-ig.game.screen.y),ig.game.drawText(ig.game.score,b,this.pos.y+this.textDY2+55-ig.game.screen.y)):(ig.game.drawText(ig.game.score,b,this.pos.y+this.textDY+55-ig.game.screen.y),ig.game.drawText(this.highscore,b,this.pos.y+this.textDY2+55-ig.game.screen.y));
ig.game.setTextStyle("60px mainfont","#FFDE17","center");
ig.game.drawText(_STRINGS.Game.HighScore,b,this.pos.y+this.textDY2-
42-ig.game.screen.y);
ig.game.drawText(_STRINGS.Game.Score,b,this.pos.y+this.textDY-42-ig.game.screen.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.gentities.tutorial").requires("impact.entity").defines(function(){
EntityTutorial=ig.Entity.extend({
zIndex:1E3,vAlpha:0,impact:0,autoFadeOut:!0,init:function(b,c,d){
this.parent(b,c,d);
this.maxWidth=450;
this.lineHeight=28;
this.font="25px mainfont";
this.centerX=ig.system.width/2;
this.fontColor="yellow";
b=_STRINGS.Game.tutorial.split("\n");
this.text=[];
for(c=0;
c<b.length;
c++)d=this.wrapText(b[c],this.maxWidth-20,this.font),this.text=this.text.concat(d);
this.rectHeight=this.text.length*
this.lineHeight+20;
ig.game.sortEntitiesDeferred();
this.tween({
vAlpha:1
},0.4,{
onComplete:function(){
this.autoFadeOut&&this.fadeOut(3)
}.bind(this)
}).start()
},fadeOut:function(b,c){
this.tween({
vAlpha:0
},0.7,{
delay:b,onComplete:function(){
"function"==typeof c&&c();
this.kill()
}.bind(this)
}).start()
},draw:function(){
this.parent();
var b=ig.system.context;
b.save();
b.globalAlpha=this.vAlpha;
b.fillStyle="rgba(36,36,36,0.8)";
b.strokeStyle="#FFF";
b.lineWidth=2;
var c=ig.responsive.halfHeight-110-this.rectHeight/
2,d=c+1.1*this.lineHeight;
this.roundRect(ig.responsive.halfWidth-this.maxWidth/2,c,this.maxWidth,this.rectHeight,8);
b.fillStyle="rgba(255,255,255,1)";
b.textAlign="center";
b.font=this.font;
b.fillStyle=this.fontColor;
this.drawTextMultiLines(this.text,ig.responsive.halfWidth,d,this.lineHeight);
b.restore()
},roundRect:function(b,c,d,e,f){
var g=ig.system.context;
g.beginPath();
g.moveTo(b+f,c);
g.lineTo(b+d-f,c);
g.quadraticCurveTo(b+d,c,b+d,c+f);
g.lineTo(b+d,c+e-f);
g.quadraticCurveTo(b+d,c+e,b+d-f,c+e);
g.lineTo(b+
f,c+e);
g.quadraticCurveTo(b,c+e,b,c+e-f);
g.lineTo(b,c+f);
g.quadraticCurveTo(b,c,b+f,c);
g.closePath();
g.fill();
g.stroke()
},wrapText:function(b,c,d){
b=b.split(" ");
var e="",f=[],g="",m;
ig.system.context.font=d;
for(d=0;
d<b.length;
d++)g=e+b[d]+" ",m=ig.system.context.measureText(g),m=m.width,m>c?(f.push(e),e=b[d]+" "):e=g;
f.push(e);
return f
},drawTextMultiLines:function(b,c,d,e){
for(var f=0;
f<b.length;
f++)ig.system.context.fillText(b[f],c,d+f*e)
}
})
});
ig.baked=!0;

ig.module("game.entities.controllers.game").requires("impact.entity","game.entities.buttons.button-pause","game.entities.gentities.ball","game.entities.gentities.wall","game.entities.gentities.football-shoes","game.entities.gentities.screen-game","game.entities.gentities.star","game.ui.popup-gameover","game.entities.gentities.countdown","game.entities.gentities.tutorial").defines(function(){
EntityGameController=ig.Entity.extend({
zIndex:0,arrayScore:[],pushScore:0,paused:!1,isStar:!1,isClicked:!1,
timeReady:3,stopTimer:!1,isDrawTime:!1,imDesktop:new ig.Image("media/graphics/games/ingame/bg-landscape.png"),imMobile:new ig.Image("media/graphics/games/ingame/bg-portrait.png"),landscapeWall:new ig.Image("media/graphics/games/ingame/landscape-wall.png"),portraitWall:new ig.Image("media/graphics/games/ingame/portrait-wall.png"),init:function(b,c,d){
this.parent(b,c,d);
ig.game.currentLayer=ig.game.layers.BASE;
b=ig.game.getEntitiesByType(EntityPointer);
this.pointer=0==b.length?ig.game.spawnEntity(EntityPointer,
0,0):b[0];
ig.game.gameController=this;
this.spawnEntity(EntityButtonPause,ig.system.width-80,10);
this.wall1=this.spawnEntity(EntityWall,0,0,{
name:"wall1"
});
this.wall2=this.spawnEntity(EntityWall,0,0,{
name:"wall2"
});
this.wall3=this.spawnEntity(EntityWall,0,0,{
name:"wall3"
});
this.wall4=this.spawnEntity(EntityWall,0,0,{
name:"wall4"
});
this.spawnEntity(EntityScreenGame,0,0);
this.footballShoes=this.spawnEntity(EntityFootballShoes,0,0,{
zIndex:this.zIndex+3
});
this.ball=this.spawnEntity(EntityBall,0,0,{
zIndex:this.zIndex+
2
});
this.spawnEntity(EntityCountdown,ig.responsive.halfWidth,ig.responsive.halfHeight-200,{
zIndex:this.zIndex+2
});
this.initGame();
ig.ua.mobile?(this.posX=(ig.system.width-this.portraitWall.width)/2,this.posY=(ig.system.height-this.portraitWall.height)/2):(this.posX=(ig.system.width-this.landscapeWall.width)/2,this.posY=(ig.system.height-this.landscapeWall.height)/2);
ig.game.tutorial&&(this.tutorial=this.spawnEntity(EntityTutorial,0,0,{
zIndex:this.zIndex+3
}));
this.timerCountDown=new ig.Timer(1);
ig.game.sortEntitiesDeferred()
},
spawnStar:function(){
0<ig.game.score&&!this.isStar&&(this.isStar=!0,this.star=this.spawnEntity(EntityStar,-1E3,-1E3))
},addScore:function(){
ig.game.score+=10;
this.pushScore=ig.game.score
},initGame:function(){
ig.game.isGameOver=!1;
ig.game.gameController.paused=!1;
ig.game.box2dPaused=!1;
ig.game.isDrawTime=!1;
ig.game.lives=1;
ig.game.score=0;
this.arrayScore=[];
this.resetAll()
},resetAll:function(){
this.arrayScore.push(this.pushScore)
},update:function(){
this.parent();
!this.paused&&!ig.game.box2dPaused&&
(!ig.game.isGameOver&&!ig.game.isBall.checkWall1&&!this.isClicked)&&(ig.input.pressed("click")&&(this.footballShoes.changeAngle(),ig.game.isBall.clickedBall(),this.isClicked=!0,setTimeout(function(){
this.isClicked=!1
}.bind(this),200)),this.spawnStar())
},draw:function(){
this.parent();
ig.system.width<ig.system.height?ig.responsive.fillImage(this.imMobile):ig.responsive.fillImage(this.imDesktop)
}
})
});
ig.baked=!0;

ig.module("game.levels.game").requires("game.entities.controllers.game").defines(function(){
LevelGame={
entities:[{
type:"EntityGameController",x:0,y:0
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","plugins.patches.fps-limit-patch","plugins.patches.timer-patch","plugins.patches.user-agent-patch","plugins.patches.webkit-image-smoothing-patch","plugins.patches.windowfocus-onMouseDown-patch","plugins.patches.input-patch","plugins.data.vector","plugins.data.color-rgb","plugins.font.font-loader","plugins.handlers.dom-handler","plugins.handlers.size-handler","plugins.handlers.api-handler","plugins.handlers.visibility-handler","plugins.audio.sound-handler",
"plugins.io.io-manager","plugins.io.storage-manager","plugins.splash-loader","plugins.tween","plugins.tweens-handler","plugins.url-parameters","plugins.director","plugins.responsive.responsive-plugin","plugins.impact-storage","plugins.nimpact","plugins.fullscreen","plugins.box2d.entity","plugins.box2d.game","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.buttons.button-more-games","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.levels.opening",
"game.levels.test-desktop","game.levels.test-mobile","game.levels.home","game.levels.game").defines(function(){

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

			name: "MJS-keepy-uppy",
			version: "1.0.9",
			frameworkVersion: "1.0.8",
			sessionData: {

},
			io: null,
			paused: false,
			npaused: false,
			tweens: null,
			layers: {

				BASE: 0,
				POPUP: 2000
			
},
			currentLayer: 0,
			gravity: 560,
			lives: 1,
			score: 0,
			isGameOver: false,
			init: function () {

				this.tweens = new ig.TweensHandler();

				// SERVER-SIDE INTEGRATIONS
				
				//The io manager so you can access ig.game.io.mouse
				this.io = new IoManager();

				this.setupUrlParams = new ig.UrlParameters();

				this.removeLoadingWheel();

				this.setupStorageManager();
 // Uncomment to use Storage Manager
				// custom variables
				this.centerX = ig.system.width / 2;

				this.centerY = ig.system.height / 2;


				var musicAudio = this.load('musicAudio');

				if (musicAudio) {

					ig.soundHandler.unmuteBGM();

				
} else {

					ig.soundHandler.muteBGM();

				
}

				var soundAudio = this.load('soundAudio');

				if (soundAudio) {

					ig.soundHandler.unmuteSFX();

				
} else {

					ig.soundHandler.muteSFX();

				
}

				ig.game.tutorial = this.load('tutorial');

                ig.sizeHandler.canvasPosCal();

				this.finalize();

			
},
			initData: function () {

				// Properties of ig.game to save & load
				return this.sessionData = {

					sound: 0.8,
					music: 0.6,
					level: 1,
					score: 0,
					highscore: 0,
					audio: true,
					musicAudio: true,
					soundAudio: true,
					tutorial: true,
				
};

			
},

			distanceBetween: function (p1, p2) {

				return Math.sqrt(Math.pow(p1.y - p2.y, 2) + Math.pow(p1.x - p2.x, 2));

			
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

			valMax: function (val, max) {

				if (val >= max)
					return max;

				else
					return val;

			
},

			randomInt: function (min, max) {

				return min + Math.floor(Math.random() * (max - min + 1));

			
},

			randomFloat: function (min, max) {

				return min + Math.random() * (max - min);

			
},

			finalize: function () {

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

					this.spawnEntity(EntityPointerSelector, 50, 50);

				
}
				// MUSIC // Changed to use ig.soundHandler
				// ig.soundHandler.bgmPlayer.play(ig.soundHandler.bgmPlayer.soundList.background);

			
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
			pauseGame: function () {

				ig.system.stopRunLoop.call(ig.system);

				ig.game.tweens.onSystemPause();

				ig.game.npaused=true;

				console.log('Game Paused');

			
},
			resumeGame: function () {

				ig.system.startRunLoop.call(ig.system);

				ig.game.tweens.onSystemResume();

				ig.game.npaused=false;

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

