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
Shots:"Shots",Chain:"Chain",Result:"Results",Setting:"Settings",BACKWARDBALL:"BACKWARD BALL",PAUSEBALL:"PAUSE BALL ",CHAPTERSELECT:"SELECT CHAPTER",LEVELSELECT:"SELECT LEVEL",Chapter:"Chapter"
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
!function(b,c){
"object"==typeof module&&"object"==typeof module.exports?module.exports=b.document?c(b,!0):function(b){
if(!b.document)throw Error("jQuery requires a window with a document");
return c(b)
}:c(b)
}("undefined"!=typeof window?window:this,function(b,c){
function d(b,c){
c=c||z;
var d=c.createElement("script");
d.text=b;
c.head.appendChild(d).parentNode.removeChild(d)
}function e(b){
var c=!!b&&"length"in b&&b.length,d=l.type(b);
return"function"!==d&&!l.isWindow(b)&&("array"===d||0===c||"number"==
typeof c&&0<c&&c-1 in b)
}function f(b,c){
return b.nodeName&&b.nodeName.toLowerCase()===c.toLowerCase()
}function g(b,c,d){
return l.isFunction(c)?l.grep(b,function(b,x){
return!!c.call(b,x,b)!==d
}):c.nodeType?l.grep(b,function(b){
return b===c!==d
}):"string"!=typeof c?l.grep(b,function(b){
return-1<Ba.call(c,b)!==d
}):Bc.test(c)?l.filter(c,b,d):(c=l.filter(c,b),l.grep(b,function(b){
return-1<Ba.call(c,b)!==d&&1===b.nodeType
}))
}function n(b,c){
for(;
(b=b[c])&&1!==b.nodeType;
);
return b
}function m(b){
return b
}
function j(b){
throw b;

}function p(b,c,d,e){
var j;
try{
b&&l.isFunction(j=b.promise)?j.call(b).done(c).fail(d):b&&l.isFunction(j=b.then)?j.call(b,c,d):c.apply(void 0,[b].slice(e))
}catch(f){
d.apply(void 0,[f])
}
}function q(){
z.removeEventListener("DOMContentLoaded",q);
b.removeEventListener("load",q);
l.ready()
}function r(){
this.expando=l.expando+r.uid++
}function s(b,c,d){
var e;
if(void 0===d&&1===b.nodeType)if(e="data-"+c.replace(Cc,"-$&").toLowerCase(),d=b.getAttribute(e),"string"==typeof d){
try{
d="true"===
d||"false"!==d&&("null"===d?null:d===+d+""?+d:Dc.test(d)?JSON.parse(d):d)
}catch(j){

}O.set(b,c,d)
}else d=void 0;
return d
}function u(b,c,d,e){
var j,f=1,g=20,p=e?function(){
return e.cur()
}:function(){
return l.css(b,c,"")
},m=p(),q=d&&d[3]||(l.cssNumber[c]?"":"px"),n=(l.cssNumber[c]||"px"!==q&&+m)&&Ca.exec(l.css(b,c));
if(n&&n[3]!==q){
q=q||n[3];
d=d||[];
n=+m||1;
do f=f||".5",n/=f,l.style(b,c,n+q);
while(f!==(f=p()/m)&&1!==f&&--g)
}return d&&(n=+n||+m||0,j=d[1]?n+(d[1]+1)*d[2]:+d[2],e&&(e.unit=q,e.start=n,e.end=
j)),j
}function t(b,c){
for(var d,e,j=[],f=0,g=b.length;
f<g;
f++)if(e=b[f],e.style)if(d=e.style.display,c){
if("none"===d&&(j[f]=B.get(e,"display")||null,j[f]||(e.style.display="")),""===e.style.display&&La(e)){
d=j;
var p=f,m,q=void 0;
m=e.ownerDocument;
var n=e.nodeName;
m=(e=zb[n])?e:(q=m.body.appendChild(m.createElement(n)),e=l.css(q,"display"),q.parentNode.removeChild(q),"none"===e&&(e="block"),zb[n]=e,e);
d[p]=m
}
}else"none"!==d&&(j[f]="none",B.set(e,"display",d));
for(f=0;
f<g;
f++)null!=j[f]&&(b[f].style.display=
j[f]);
return b
}function y(b,c){
var d;
return d="undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName(c||"*"):"undefined"!=typeof b.querySelectorAll?b.querySelectorAll(c||"*"):[],void 0===c||c&&f(b,c)?l.merge([b],d):d
}function K(b,c){
for(var d=0,e=b.length;
d<e;
d++)B.set(b[d],"globalEval",!c||B.get(c[d],"globalEval"))
}function C(b,c,d,e,j){
for(var f,g,p,m,q=c.createDocumentFragment(),n=[],r=0,s=b.length;
r<s;
r++)if(f=b[r],f||0===f)if("object"===l.type(f))l.merge(n,f.nodeType?[f]:f);
else if(Ec.test(f)){
g=
g||q.appendChild(c.createElement("div"));
p=(Ab.exec(f)||["",""])[1].toLowerCase();
p=R[p]||R._default;
g.innerHTML=p[1]+l.htmlPrefilter(f)+p[2];
for(p=p[0];
p--;
)g=g.lastChild;
l.merge(n,g.childNodes);
g=q.firstChild;
g.textContent=""
}else n.push(c.createTextNode(f));
q.textContent="";
for(r=0;
f=n[r++];
)if(e&&-1<l.inArray(f,e))j&&j.push(f);
else if(m=l.contains(f.ownerDocument,f),g=y(q.appendChild(f),"script"),m&&K(g),d)for(p=0;
f=g[p++];
)Bb.test(f.type||"")&&d.push(f);
return q
}function ea(){
return!0
}function E(){
return!1
}
function Da(){
try{
return z.activeElement
}catch(b){

}
}function ua(b,c,d,e,j,f){
var g,p;
if("object"==typeof c){
"string"!=typeof d&&(e=e||d,d=void 0);
for(p in c)ua(b,p,d,e,c[p],f);
return b
}if(null==e&&null==j?(j=d,e=d=void 0):null==j&&("string"==typeof d?(j=e,e=void 0):(j=e,e=d,d=void 0)),!1===j)j=E;
else if(!j)return b;
return 1===f&&(g=j,j=function(b){
return l().off(b),g.apply(this,arguments)
},j.guid=g.guid||(g.guid=l.guid++)),b.each(function(){
l.event.add(this,c,j,e,d)
})
}function Cb(b,c){
return f(b,
"table")&&f(11!==c.nodeType?c:c.firstChild,"tr")?l(">tbody",b)[0]||b:b
}function Fc(b){
return b.type=(null!==b.getAttribute("type"))+"/"+b.type,b
}function Gc(b){
var c=Hc.exec(b.type);
return c?b.type=c[1]:b.removeAttribute("type"),b
}function Db(b,c){
var d,e,j,f,g,p;
if(1===c.nodeType){
if(B.hasData(b)&&(d=B.access(b),e=B.set(c,d),p=d.events))for(j in delete e.handle,e.events={

},p){
d=0;
for(e=p[j].length;
d<e;
d++)l.event.add(c,j,p[j][d])
}O.hasData(b)&&(f=O.access(b),g=l.extend({

},f),O.set(c,g))
}
}function va(b,
c,e,j){
c=Eb.apply([],c);
var f,g,p,m,q=0,n=b.length,r=n-1,s=c[0],u=l.isFunction(s);
if(u||1<n&&"string"==typeof s&&!I.checkClone&&Ic.test(s))return b.each(function(d){
var f=b.eq(d);
u&&(c[0]=s.call(this,d,f.html()));
va(f,c,e,j)
});
if(n&&(f=C(c,b[0].ownerDocument,!1,b,j),g=f.firstChild,1===f.childNodes.length&&(f=g),g||j)){
g=l.map(y(f,"script"),Fc);
for(p=g.length;
q<n;
q++)m=f,q!==r&&(m=l.clone(m,!0,!0),p&&l.merge(g,y(m,"script"))),e.call(b[q],m,q);
if(p){
f=g[g.length-1].ownerDocument;
l.map(g,Gc);
for(q=0;
q<
p;
q++)m=g[q],Bb.test(m.type||"")&&!B.access(m,"globalEval")&&l.contains(f,m)&&(m.src?l._evalUrl&&l._evalUrl(m.src):d(m.textContent.replace(Kc,""),f))
}
}return b
}function Fb(b,c,d){
for(var e=c?l.filter(c,b):b,j=0;
null!=(c=e[j]);
j++)d||1!==c.nodeType||l.cleanData(y(c)),c.parentNode&&(d&&l.contains(c.ownerDocument,c)&&K(y(c,"script")),c.parentNode.removeChild(c));
return b
}function Ea(b,c,d){
var e,j,f,g,p=b.style;
return d=d||Ma(b),d&&(g=d.getPropertyValue(c)||d[c],""!==g||l.contains(b.ownerDocument,b)||
(g=l.style(b,c)),!I.pixelMarginRight()&&fb.test(g)&&Gb.test(c)&&(e=p.width,j=p.minWidth,f=p.maxWidth,p.minWidth=p.maxWidth=p.width=g,g=d.width,p.width=e,p.minWidth=j,p.maxWidth=f)),void 0!==g?g+"":g
}function Hb(b,c){
return{
get:function(){
return b()?void delete this.get:(this.get=c).apply(this,arguments)
}
}
}function Ib(b){
var c=l.cssProps[b];
if(!c){
var c=l.cssProps,d;
a:if(d=b,!(d in Jb)){
for(var e=d[0].toUpperCase()+d.slice(1),j=Kb.length;
j--;
)if(d=Kb[j]+e,d in Jb)break a;
d=void 0
}c=c[b]=d||b
}return c
}
function Lb(b,c,d){
return(b=Ca.exec(c))?Math.max(0,b[2]-(d||0))+(b[3]||"px"):c
}function Mb(b,c,d,e,j){
var f=0;
for(c=d===(e?"border":"content")?4:"width"===c?1:0;
4>c;
c+=2)"margin"===d&&(f+=l.css(b,d+ja[c],!0,j)),e?("content"===d&&(f-=l.css(b,"padding"+ja[c],!0,j)),"margin"!==d&&(f-=l.css(b,"border"+ja[c]+"Width",!0,j))):(f+=l.css(b,"padding"+ja[c],!0,j),"padding"!==d&&(f+=l.css(b,"border"+ja[c]+"Width",!0,j)));
return f
}function Nb(b,c,d){
var e,j=Ma(b),f=Ea(b,c,j),g="border-box"===l.css(b,"boxSizing",
!1,j);
return fb.test(f)?f:(e=g&&(I.boxSizingReliable()||f===b.style[c]),"auto"===f&&(f=b["offset"+c[0].toUpperCase()+c.slice(1)]),f=parseFloat(f)||0,f+Mb(b,c,d||(g?"border":"content"),e,j)+"px")
}function P(b,c,d,e,j){
return new P.prototype.init(b,c,d,e,j)
}function gb(){
Na&&(!1===z.hidden&&b.requestAnimationFrame?b.requestAnimationFrame(gb):b.setTimeout(gb,l.fx.interval),l.fx.tick())
}function Ob(){
return b.setTimeout(function(){
wa=void 0
}),wa=l.now()
}function Oa(b,c){
var d,e=0,j={
height:b
};
for(c=c?
1:0;
4>e;
e+=2-c)d=ja[e],j["margin"+d]=j["padding"+d]=b;
return c&&(j.opacity=j.width=b),j
}function Pb(b,c,d){
for(var e,j=(W.tweeners[c]||[]).concat(W.tweeners["*"]),f=0,g=j.length;
f<g;
f++)if(e=j[f].call(d,c,b))return e
}function W(b,c,d){
var e,j,f=0,g=W.prefilters.length,p=l.Deferred().always(function(){
delete m.elem
}),m=function(){
if(j)return!1;
for(var c=wa||Ob(),c=Math.max(0,q.startTime+q.duration-c),d=1-(c/q.duration||0),e=0,D=q.tweens.length;
e<D;
e++)q.tweens[e].run(d);
return p.notifyWith(b,[q,d,
c]),1>d&&D?c:(D||p.notifyWith(b,[q,1,0]),p.resolveWith(b,[q]),!1)
},q=p.promise({
elem:b,props:l.extend({

},c),opts:l.extend(!0,{
specialEasing:{

},easing:l.easing._default
},d),originalProperties:c,originalOptions:d,startTime:wa||Ob(),duration:d.duration,tweens:[],createTween:function(c,d){
var e=l.Tween(b,q.opts,c,d,q.opts.specialEasing[c]||q.opts.easing);
return q.tweens.push(e),e
},stop:function(c){
var d=0,e=c?q.tweens.length:0;
if(j)return this;
for(j=!0;
d<e;
d++)q.tweens[d].run(1);
return c?(p.notifyWith(b,
[q,1,0]),p.resolveWith(b,[q,c])):p.rejectWith(b,[q,c]),this
}
});
c=q.props;
d=q.opts.specialEasing;
var n,r,s,u;
for(e in c)if(n=l.camelCase(e),r=d[n],s=c[e],Array.isArray(s)&&(r=s[1],s=c[e]=s[0]),e!==n&&(c[n]=s,delete c[e]),u=l.cssHooks[n],u&&"expand"in u)for(e in s=u.expand(s),delete c[n],s)e in c||(c[e]=s[e],d[e]=r);
else d[n]=r;
for(;
f<g;
f++)if(e=W.prefilters[f].call(q,b,c,q.opts))return l.isFunction(e.stop)&&(l._queueHooks(q.elem,q.opts.queue).stop=l.proxy(e.stop,e)),e;
return l.map(c,Pb,q),l.isFunction(q.opts.start)&&
q.opts.start.call(b,q),q.progress(q.opts.progress).done(q.opts.done,q.opts.complete).fail(q.opts.fail).always(q.opts.always),l.fx.timer(l.extend(m,{
elem:b,anim:q,queue:q.opts.queue
})),q
}function ka(b){
return(b.match(S)||[]).join(" ")
}function la(b){
return b.getAttribute&&b.getAttribute("class")||""
}function hb(b,c,d,e){
var j;
if(Array.isArray(c))l.each(c,function(c,D){
d||Lc.test(b)?e(b,D):hb(b+"["+("object"==typeof D&&null!=D?c:"")+"]",D,d,e)
});
else if(d||"object"!==l.type(c))e(b,c);
else for(j in c)hb(b+
"["+j+"]",c[j],d,e)
}function Qb(b){
return function(c,d){
"string"!=typeof c&&(d=c,c="*");
var e,j=0,f=c.toLowerCase().match(S)||[];
if(l.isFunction(d))for(;
e=f[j++];
)"+"===e[0]?(e=e.slice(1)||"*",(b[e]=b[e]||[]).unshift(d)):(b[e]=b[e]||[]).push(d)
}
}function Rb(b,c,d,e){
function j(p){
var q;
return f[p]=!0,l.each(b[p]||[],function(b,x){
var l=x(c,d,e);
return"string"!=typeof l||g||f[l]?g?!(q=l):void 0:(c.dataTypes.unshift(l),j(l),!1)
}),q
}var f={

},g=b===ib;
return j(c.dataTypes[0])||!f["*"]&&j("*")
}function jb(b,
c){
var d,e,j=l.ajaxSettings.flatOptions||{

};
for(d in c)void 0!==c[d]&&((j[d]?b:e||(e={

}))[d]=c[d]);
return e&&l.extend(!0,b,e),b
}var ma=[],z=b.document,Mc=Object.getPrototypeOf,na=ma.slice,Eb=ma.concat,kb=ma.push,Ba=ma.indexOf,Pa={

},Sb=Pa.toString,Qa=Pa.hasOwnProperty,Tb=Qa.toString,Nc=Tb.call(Object),I={

},l=function(b,c){
return new l.fn.init(b,c)
},Oc=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Pc=/^-ms-/,Qc=/-([a-z])/g,Rc=function(b,c){
return c.toUpperCase()
};
l.fn=l.prototype={
jquery:"3.2.1",constructor:l,
length:0,toArray:function(){
return na.call(this)
},get:function(b){
return null==b?na.call(this):0>b?this[b+this.length]:this[b]
},pushStack:function(b){
b=l.merge(this.constructor(),b);
return b.prevObject=this,b
},each:function(b){
return l.each(this,b)
},map:function(b){
return this.pushStack(l.map(this,function(c,d){
return b.call(c,d,c)
}))
},slice:function(){
return this.pushStack(na.apply(this,arguments))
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
},push:kb,sort:ma.sort,splice:ma.splice
};
l.extend=l.fn.extend=function(){
var b,c,d,e,j,f,g=arguments[0]||{

},p=1,q=arguments.length,m=!1;
"boolean"==typeof g&&(m=g,g=arguments[p]||{

},p++);
"object"==typeof g||l.isFunction(g)||(g={

});
for(p===q&&(g=this,p--);
p<q;
p++)if(null!=(b=arguments[p]))for(c in b)d=g[c],e=b[c],g!==e&&(m&&e&&(l.isPlainObject(e)||(j=Array.isArray(e)))?(j?(j=!1,f=d&&
Array.isArray(d)?d:[]):f=d&&l.isPlainObject(d)?d:{

},g[c]=l.extend(m,f,e)):void 0!==e&&(g[c]=e));
return g
};
l.extend({
expando:"jQuery"+("3.2.1"+Math.random()).replace(/\D/g,""),isReady:!0,error:function(b){
throw Error(b);

},noop:function(){

},isFunction:function(b){
return"function"===l.type(b)
},isWindow:function(b){
return null!=b&&b===b.window
},isNumeric:function(b){
var c=l.type(b);
return("number"===c||"string"===c)&&!isNaN(b-parseFloat(b))
},isPlainObject:function(b){
var c,d;
return!(!b||"[object Object]"!==
Sb.call(b))&&(!(c=Mc(b))||(d=Qa.call(c,"constructor")&&c.constructor,"function"==typeof d&&Tb.call(d)===Nc))
},isEmptyObject:function(b){
for(var c in b)return!1;
return!0
},type:function(b){
return null==b?b+"":"object"==typeof b||"function"==typeof b?Pa[Sb.call(b)]||"object":typeof b
},globalEval:function(b){
d(b)
},camelCase:function(b){
return b.replace(Pc,"ms-").replace(Qc,Rc)
},each:function(b,c){
var d,j=0;
if(e(b))for(d=b.length;
j<d&&!1!==c.call(b[j],j,b[j]);
j++);
else for(j in b)if(!1===c.call(b[j],j,
b[j]))break;
return b
},trim:function(b){
return null==b?"":(b+"").replace(Oc,"")
},makeArray:function(b,c){
var d=c||[];
return null!=b&&(e(Object(b))?l.merge(d,"string"==typeof b?[b]:b):kb.call(d,b)),d
},inArray:function(b,c,d){
return null==c?-1:Ba.call(c,b,d)
},merge:function(b,c){
for(var d=+c.length,e=0,j=b.length;
e<d;
e++)b[j++]=c[e];
return b.length=j,b
},grep:function(b,c,d){
for(var e=[],j=0,f=b.length,g=!d;
j<f;
j++)d=!c(b[j],j),d!==g&&e.push(b[j]);
return e
},map:function(b,c,d){
var j,f,g=0,l=[];
if(e(b))for(j=
b.length;
g<j;
g++)f=c(b[g],g,d),null!=f&&l.push(f);
else for(g in b)f=c(b[g],g,d),null!=f&&l.push(f);
return Eb.apply([],l)
},guid:1,proxy:function(b,c){
var d,e,j;
if("string"==typeof c&&(d=b[c],c=b,b=d),l.isFunction(b))return e=na.call(arguments,2),j=function(){
return b.apply(c||this,e.concat(na.call(arguments)))
},j.guid=b.guid=b.guid||l.guid++,j
},now:Date.now,support:I
});
"function"==typeof Symbol&&(l.fn[Symbol.iterator]=ma[Symbol.iterator]);
l.each("Boolean Number String Function Array Date RegExp Object Error Symbol".split(" "),
function(b,c){
Pa["[object "+c+"]"]=c.toLowerCase()
});
var fa,lb=b,F=function(b,c,d,e){
var j,f,g,l,p,q=c&&c.ownerDocument,m=c?c.nodeType:9;
if(d=d||[],"string"!=typeof b||!b||1!==m&&9!==m&&11!==m)return d;
if(!e&&((c?c.ownerDocument||c:T)!==H&&ga(c),c=c||H,U)){
if(11!==m&&(l=Sc.exec(b)))if(j=l[1])if(9===m){
if(!(f=c.getElementById(j)))return d;
if(f.id===j)return d.push(f),d
}else{
if(q&&(f=q.getElementById(j))&&Fa(c,f)&&f.id===j)return d.push(f),d
}else{
if(l[2])return ha.apply(d,c.getElementsByTagName(b)),
d;
if((j=l[3])&&L.getElementsByClassName&&c.getElementsByClassName)return ha.apply(d,c.getElementsByClassName(j)),d
}if(L.qsa&&!Ra[b+" "]&&(!N||!N.test(b))){
if(1!==m)q=c,p=b;
else if("object"!==c.nodeName.toLowerCase()){
(g=c.getAttribute("id"))?g=g.replace(Ub,Vb):c.setAttribute("id",g=M);
f=Ga(b);
for(j=f.length;
j--;
)f[j]="#"+g+" "+Sa(f[j]);
p=f.join(",");
q=mb.test(b)&&nb(c.parentNode)||c
}if(p)try{
return ha.apply(d,q.querySelectorAll(p)),d
}catch(n){

}finally{
g===M&&c.removeAttribute("id")
}
}
}return Wb(b.replace(Ta,
"$1"),c,d,e)
},ob=function(){
function b(d,e){
return c.push(d+" ")>A.cacheLength&&delete b[c.shift()],b[d+" "]=e
}var c=[];
return b
},X=function(b){
return b[M]=!0,b
},Z=function(b){
var c=H.createElement("fieldset");
try{
return!!b(c)
}catch(d){
return!1
}finally{
c.parentNode&&c.parentNode.removeChild(c)
}
},pb=function(b,c){
for(var d=b.split("|"),e=d.length;
e--;
)A.attrHandle[d[e]]=c
},Xb=function(b,c){
var d=c&&b,e=d&&1===b.nodeType&&1===c.nodeType&&b.sourceIndex-c.sourceIndex;
if(e)return e;
if(d)for(;
d=d.nextSibling;
)if(d===
c)return-1;
return b?1:-1
},Tc=function(b){
return function(c){
return"input"===c.nodeName.toLowerCase()&&c.type===b
}
},Uc=function(b){
return function(c){
var d=c.nodeName.toLowerCase();
return("input"===d||"button"===d)&&c.type===b
}
},Yb=function(b){
return function(c){
return"form"in c?c.parentNode&&!1===c.disabled?"label"in c?"label"in c.parentNode?c.parentNode.disabled===b:c.disabled===b:c.isDisabled===b||c.isDisabled!==!b&&Vc(c)===b:c.disabled===b:"label"in c&&c.disabled===b
}
},oa=function(b){
return X(function(c){
return c=
+c,X(function(d,e){
for(var j,f=b([],d.length,c),g=f.length;
g--;
)d[j=f[g]]&&(d[j]=!(e[j]=d[j]))
})
})
},nb=function(b){
return b&&"undefined"!=typeof b.getElementsByTagName&&b
},Zb=function(){

},Sa=function(b){
for(var c=0,d=b.length,e="";
c<d;
c++)e+=b[c].value;
return e
},Ua=function(b,c,d){
var e=c.dir,j=c.next,f=j||e,g=d&&"parentNode"===f,l=Wc++;
return c.first?function(c,d,j){
for(;
c=c[e];
)if(1===c.nodeType||g)return b(c,d,j);
return!1
}:function(c,d,D){
var G,p,q,m=[aa,l];
if(D)for(;
c=c[e];
){
if((1===c.nodeType||
g)&&b(c,d,D))return!0
}else for(;
c=c[e];
)if(1===c.nodeType||g)if(q=c[M]||(c[M]={

}),p=q[c.uniqueID]||(q[c.uniqueID]={

}),j&&j===c.nodeName.toLowerCase())c=c[e]||c;
else{
if((G=p[f])&&G[0]===aa&&G[1]===l)return m[2]=G[2];
if(p[f]=m,m[2]=b(c,d,D))return!0
}return!1
}
},qb=function(b){
return 1<b.length?function(c,d,e){
for(var j=b.length;
j--;
)if(!b[j](c,d,e))return!1;
return!0
}:b[0]
},Va=function(b,c,d,e,j){
for(var f,g=[],l=0,p=b.length,q=null!=c;
l<p;
l++)(f=b[l])&&(d&&!d(f,e,j)||(g.push(f),q&&c.push(l)));
return g
},
rb=function(b,c,d,e,j,f){
return e&&!e[M]&&(e=rb(e)),j&&!j[M]&&(j=rb(j,f)),X(function(f,g,l,p){
var q,m,n=[],sa=[],r=g.length,s;
if(!(s=f)){
s=c||"*";
for(var u=l.nodeType?[l]:l,t=[],y=0,B=u.length;
y<B;
y++)F(s,u[y],t);
s=t
}s=!b||!f&&c?s:Va(s,n,b,l,p);
u=d?j||(f?b:r||e)?[]:g:s;
if(d&&d(s,u,l,p),e){
q=Va(u,sa);
e(q,[],l,p);
for(l=q.length;
l--;
)(m=q[l])&&(u[sa[l]]=!(s[sa[l]]=m))
}if(f){
if(j||b){
if(j){
q=[];
for(l=u.length;
l--;
)(m=u[l])&&q.push(s[l]=m);
j(null,u=[],q,p)
}for(l=u.length;
l--;
)(m=u[l])&&-1<(q=j?pa(f,m):
n[l])&&(f[q]=!(g[q]=m))
}
}else u=Va(u===g?u.splice(r,u.length):u),j?j(null,g,u,p):ha.apply(g,u)
})
},sb=function(b){
var c,d,e,j=b.length,f=A.relative[b[0].type];
d=f||A.relative[" "];
for(var g=f?1:0,l=Ua(function(b){
return b===c
},d,!0),p=Ua(function(b){
return-1<pa(c,b)
},d,!0),q=[function(b,d,x){
b=!f&&(x||d!==Wa)||((c=d).nodeType?l(b,d,x):p(b,d,x));
return c=null,b
}];
g<j;
g++)if(d=A.relative[b[g].type])q=[Ua(qb(q),d)];
else{
if(d=A.filter[b[g].type].apply(null,b[g].matches),d[M]){
for(e=++g;
e<j&&!A.relative[b[e].type];
e++);

return rb(1<g&&qb(q),1<g&&Sa(b.slice(0,g-1).concat({
value:" "===b[g-2].type?"*":""
})).replace(Ta,"$1"),d,g<e&&sb(b.slice(g,e)),e<j&&sb(b=b.slice(e)),e<j&&Sa(b))
}q.push(d)
}return qb(q)
},xa,L,A,Xa,$b,Ga,tb,Wb,Wa,ia,ya,ga,H,V,U,N,qa,Ya,Fa,M="sizzle"+1*new Date,T=lb.document,aa=0,Wc=0,ac=ob(),bc=ob(),Ra=ob(),ub=function(b,c){
return b===c&&(ya=!0),0
},Xc={

}.hasOwnProperty,ra=[],Yc=ra.pop,Zc=ra.push,ha=ra.push,cc=ra.slice,pa=function(b,c){
for(var d=0,e=b.length;
d<e;
d++)if(b[d]===c)return d;
return-1
},$c=
/[\x20\t\r\n\f]+/g,Ta=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,ad=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,bd=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,cd=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,dd=RegExp(":((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:\\((('((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\")|((?:\\\\.|[^\\\\()[\\]]|\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:[\\x20\\t\\r\\n\\f]*([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|((?:\\\\.|[\\w-]|[^\x00-\\xa0])+))|)[\\x20\\t\\r\\n\\f]*\\])*)|.*)\\)|)"),
ed=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,Za={
ID:/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,TAG:/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,ATTR:RegExp("^\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:[\\x20\\t\\r\\n\\f]*([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|((?:\\\\.|[\\w-]|[^\x00-\\xa0])+))|)[\\x20\\t\\r\\n\\f]*\\]"),PSEUDO:RegExp("^:((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:\\((('((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\")|((?:\\\\.|[^\\\\()[\\]]|\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:[\\x20\\t\\r\\n\\f]*([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|((?:\\\\.|[\\w-]|[^\x00-\\xa0])+))|)[\\x20\\t\\r\\n\\f]*\\])*)|.*)\\)|)"),
CHILD:RegExp("^:(only|first|last|nth|nth-last)-(child|of-type)(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)","i"),bool:RegExp("^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$","i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)",
"i")
},fd=/^(?:input|select|textarea|button)$/i,gd=/^h\d$/i,Ha=/^[^{
]+\{
\s*\[native \w/,Sc=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,mb=/[+~]/,ba=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,ca=function(b,c,d){
b="0x"+c-65536;
return b!==b||d?c:0>b?String.fromCharCode(b+65536):String.fromCharCode(b>>10|55296,1023&b|56320)
},Ub=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,Vb=function(b,c){
return c?"\x00"===b?"\ufffd":b.slice(0,-1)+"\\"+b.charCodeAt(b.length-1).toString(16)+" ":"\\"+b
},dc=function(){
ga()
},
Vc=Ua(function(b){
return!0===b.disabled&&("form"in b||"label"in b)
},{
dir:"parentNode",next:"legend"
});
try{
ha.apply(ra=cc.call(T.childNodes),T.childNodes),ra[T.childNodes.length].nodeType
}catch(Jd){
ha={
apply:ra.length?function(b,c){
Zc.apply(b,cc.call(c))
}:function(b,c){
for(var d=b.length,e=0;
b[d++]=c[e++];
);
b.length=d-1
}
}
}L=F.support={

};
$b=F.isXML=function(b){
b=b&&(b.ownerDocument||b).documentElement;
return!!b&&"HTML"!==b.nodeName
};
ga=F.setDocument=function(b){
var c,d;
b=b?b.ownerDocument||b:T;
return b!==
H&&9===b.nodeType&&b.documentElement?(H=b,V=H.documentElement,U=!$b(H),T!==H&&(d=H.defaultView)&&d.top!==d&&(d.addEventListener?d.addEventListener("unload",dc,!1):d.attachEvent&&d.attachEvent("onunload",dc)),L.attributes=Z(function(b){
return b.className="i",!b.getAttribute("className")
}),L.getElementsByTagName=Z(function(b){
return b.appendChild(H.createComment("")),!b.getElementsByTagName("*").length
}),L.getElementsByClassName=Ha.test(H.getElementsByClassName),L.getById=Z(function(b){
return V.appendChild(b).id=
M,!H.getElementsByName||!H.getElementsByName(M).length
}),L.getById?(A.filter.ID=function(b){
var c=b.replace(ba,ca);
return function(b){
return b.getAttribute("id")===c
}
},A.find.ID=function(b,c){
if("undefined"!=typeof c.getElementById&&U){
var d=c.getElementById(b);
return d?[d]:[]
}
}):(A.filter.ID=function(b){
var c=b.replace(ba,ca);
return function(b){
return(b="undefined"!=typeof b.getAttributeNode&&b.getAttributeNode("id"))&&b.value===c
}
},A.find.ID=function(b,c){
if("undefined"!=typeof c.getElementById&&
U){
var d,x,e,j=c.getElementById(b);
if(j){
if(d=j.getAttributeNode("id"),d&&d.value===b)return[j];
e=c.getElementsByName(b);
for(x=0;
j=e[x++];
)if(d=j.getAttributeNode("id"),d&&d.value===b)return[j]
}return[]
}
}),A.find.TAG=L.getElementsByTagName?function(b,c){
return"undefined"!=typeof c.getElementsByTagName?c.getElementsByTagName(b):L.qsa?c.querySelectorAll(b):void 0
}:function(b,c){
var d,x=[],e=0,j=c.getElementsByTagName(b);
if("*"===b){
for(;
d=j[e++];
)1===d.nodeType&&x.push(d);
return x
}return j
},A.find.CLASS=
L.getElementsByClassName&&function(b,c){
if("undefined"!=typeof c.getElementsByClassName&&U)return c.getElementsByClassName(b)
},qa=[],N=[],(L.qsa=Ha.test(H.querySelectorAll))&&(Z(function(b){
V.appendChild(b).innerHTML="<a id='"+M+"'></a><select id='"+M+"-\r\\' msallowcapture=''><option selected=''></option></select>";
b.querySelectorAll("[msallowcapture^='']").length&&N.push("[*^$]=[\\x20\\t\\r\\n\\f]*(?:''|\"\")");
b.querySelectorAll("[selected]").length||N.push("\\[[\\x20\\t\\r\\n\\f]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)");

b.querySelectorAll("[id~="+M+"-]").length||N.push("~=");
b.querySelectorAll(":checked").length||N.push(":checked");
b.querySelectorAll("a#"+M+"+*").length||N.push(".#.+[+~]")
}),Z(function(b){
b.innerHTML="<a href='' disabled='disabled'></a><select disabled='disabled'><option/></select>";
var c=H.createElement("input");
c.setAttribute("type","hidden");
b.appendChild(c).setAttribute("name","D");
b.querySelectorAll("[name=d]").length&&N.push("name[\\x20\\t\\r\\n\\f]*[*^$|!~]?=");
2!==b.querySelectorAll(":enabled").length&&
N.push(":enabled",":disabled");
V.appendChild(b).disabled=!0;
2!==b.querySelectorAll(":disabled").length&&N.push(":enabled",":disabled");
b.querySelectorAll("*,:x");
N.push(",.*:")
})),(L.matchesSelector=Ha.test(Ya=V.matches||V.webkitMatchesSelector||V.mozMatchesSelector||V.oMatchesSelector||V.msMatchesSelector))&&Z(function(b){
L.disconnectedMatch=Ya.call(b,"*");
Ya.call(b,"[s!='']:x");
qa.push("!=",":((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:\\((('((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\")|((?:\\\\.|[^\\\\()[\\]]|\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:[\\x20\\t\\r\\n\\f]*([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|((?:\\\\.|[\\w-]|[^\x00-\\xa0])+))|)[\\x20\\t\\r\\n\\f]*\\])*)|.*)\\)|)")
}),
N=N.length&&RegExp(N.join("|")),qa=qa.length&&RegExp(qa.join("|")),c=Ha.test(V.compareDocumentPosition),Fa=c||Ha.test(V.contains)?function(b,c){
var d=9===b.nodeType?b.documentElement:b,x=c&&c.parentNode;
return b===x||!(!x||1!==x.nodeType||!(d.contains?d.contains(x):b.compareDocumentPosition&&16&b.compareDocumentPosition(x)))
}:function(b,c){
if(c)for(;
c=c.parentNode;
)if(c===b)return!0;
return!1
},ub=c?function(b,c){
if(b===c)return ya=!0,0;
var d=!b.compareDocumentPosition-!c.compareDocumentPosition;
return d?
d:(d=(b.ownerDocument||b)===(c.ownerDocument||c)?b.compareDocumentPosition(c):1,1&d||!L.sortDetached&&c.compareDocumentPosition(b)===d?b===H||b.ownerDocument===T&&Fa(T,b)?-1:c===H||c.ownerDocument===T&&Fa(T,c)?1:ia?pa(ia,b)-pa(ia,c):0:4&d?-1:1)
}:function(b,c){
if(b===c)return ya=!0,0;
var d,x=0;
d=b.parentNode;
var e=c.parentNode,j=[b],f=[c];
if(!d||!e)return b===H?-1:c===H?1:d?-1:e?1:ia?pa(ia,b)-pa(ia,c):0;
if(d===e)return Xb(b,c);
for(d=b;
d=d.parentNode;
)j.unshift(d);
for(d=c;
d=d.parentNode;
)f.unshift(d);

for(;
j[x]===f[x];
)x++;
return x?Xb(j[x],f[x]):j[x]===T?-1:f[x]===T?1:0
},H):H
};
F.matches=function(b,c){
return F(b,null,null,c)
};
F.matchesSelector=function(b,c){
if((b.ownerDocument||b)!==H&&ga(b),c=c.replace(cd,"='$1']"),L.matchesSelector&&U&&!Ra[c+" "]&&(!qa||!qa.test(c))&&(!N||!N.test(c)))try{
var d=Ya.call(b,c);
if(d||L.disconnectedMatch||b.document&&11!==b.document.nodeType)return d
}catch(e){

}return 0<F(c,H,null,[b]).length
};
F.contains=function(b,c){
return(b.ownerDocument||b)!==H&&ga(b),Fa(b,c)
};
F.attr=
function(b,c){
(b.ownerDocument||b)!==H&&ga(b);
var d=A.attrHandle[c.toLowerCase()],d=d&&Xc.call(A.attrHandle,c.toLowerCase())?d(b,c,!U):void 0;
return void 0!==d?d:L.attributes||!U?b.getAttribute(c):(d=b.getAttributeNode(c))&&d.specified?d.value:null
};
F.escape=function(b){
return(b+"").replace(Ub,Vb)
};
F.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
F.uniqueSort=function(b){
var c,d=[],e=0,j=0;
if(ya=!L.detectDuplicates,ia=!L.sortStable&&b.slice(0),b.sort(ub),ya){
for(;
c=b[j++];
)c===
b[j]&&(e=d.push(j));
for(;
e--;
)b.splice(d[e],1)
}return ia=null,b
};
Xa=F.getText=function(b){
var c,d="",e=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=b.nextSibling)d+=Xa(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[e++];
)d+=Xa(c);
return d
};
A=F.selectors={
cacheLength:50,createPseudo:X,match:Za,attrHandle:{

},find:{

},relative:{
">":{
dir:"parentNode",first:!0
}," ":{
dir:"parentNode"
},"+":{
dir:"previousSibling",first:!0
},
"~":{
dir:"previousSibling"
}
},preFilter:{
ATTR:function(b){
return b[1]=b[1].replace(ba,ca),b[3]=(b[3]||b[4]||b[5]||"").replace(ba,ca),"~="===b[2]&&(b[3]=" "+b[3]+" "),b.slice(0,4)
},CHILD:function(b){
return b[1]=b[1].toLowerCase(),"nth"===b[1].slice(0,3)?(b[3]||F.error(b[0]),b[4]=+(b[4]?b[5]+(b[6]||1):2*("even"===b[3]||"odd"===b[3])),b[5]=+(b[7]+b[8]||"odd"===b[3])):b[3]&&F.error(b[0]),b
},PSEUDO:function(b){
var c,d=!b[6]&&b[2];
return Za.CHILD.test(b[0])?null:(b[3]?b[2]=b[4]||b[5]||"":d&&dd.test(d)&&
(c=Ga(d,!0))&&(c=d.indexOf(")",d.length-c)-d.length)&&(b[0]=b[0].slice(0,c),b[2]=d.slice(0,c)),b.slice(0,3))
}
},filter:{
TAG:function(b){
var c=b.replace(ba,ca).toLowerCase();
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
e=F.attr(e,b);
return null==e?"!="===c:!c||(e+="","="===c?e===d:"!="===c?e!==d:"^="===c?d&&0===e.indexOf(d):"*="===c?d&&-1<e.indexOf(d):"$="===c?d&&e.slice(-d.length)===d:"~="===c?-1<(" "+e.replace($c," ")+" ").indexOf(d):"|="===c&&(e===d||e.slice(0,d.length+1)===d+"-"))
}
},CHILD:function(b,c,d,e,j){
var f="nth"!==b.slice(0,3),g="last"!==b.slice(-4),l="of-type"===c;
return 1===e&&0===j?function(b){
return!!b.parentNode
}:function(c,d,D){
var p,G,q,m,n,r;
d=f!==
g?"nextSibling":"previousSibling";
var s=c.parentNode,u=l&&c.nodeName.toLowerCase();
D=!D&&!l;
var t=!1;
if(s){
if(f){
for(;
d;
){
for(m=c;
m=m[d];
)if(l?m.nodeName.toLowerCase()===u:1===m.nodeType)return!1;
r=d="only"===b&&!r&&"nextSibling"
}return!0
}if(r=[g?s.firstChild:s.lastChild],g&&D){
m=s;
q=m[M]||(m[M]={

});
G=q[m.uniqueID]||(q[m.uniqueID]={

});
p=G[b]||[];
t=(n=p[0]===aa&&p[1])&&p[2];
for(m=n&&s.childNodes[n];
m=++n&&m&&m[d]||(t=n=0)||r.pop();
)if(1===m.nodeType&&++t&&m===c){
G[b]=[aa,n,t];
break
}
}else if(D&&(m=
c,q=m[M]||(m[M]={

}),G=q[m.uniqueID]||(q[m.uniqueID]={

}),p=G[b]||[],n=p[0]===aa&&p[1],t=n),!1===t)for(;
(m=++n&&m&&m[d]||(t=n=0)||r.pop())&&(!(l?m.nodeName.toLowerCase()===u:1===m.nodeType)||!++t||!(D&&(q=m[M]||(m[M]={

}),G=q[m.uniqueID]||(q[m.uniqueID]={

}),G[b]=[aa,t]),m===c));
);
return t-=j,t===e||0===t%e&&0<=t/e
}
}
},PSEUDO:function(b,c){
var d,e=A.pseudos[b]||A.setFilters[b.toLowerCase()]||F.error("unsupported pseudo: "+b);
return e[M]?e(c):1<e.length?(d=[b,b,"",c],A.setFilters.hasOwnProperty(b.toLowerCase())?
X(function(b,d){
for(var x,j=e(b,c),f=j.length;
f--;
)x=pa(b,j[f]),b[x]=!(d[x]=j[f])
}):function(b){
return e(b,0,d)
}):e
}
},pseudos:{
not:X(function(b){
var c=[],d=[],e=tb(b.replace(Ta,"$1"));
return e[M]?X(function(b,c,d,x){
var j;
d=e(b,null,x,[]);
for(x=b.length;
x--;
)(j=d[x])&&(b[x]=!(c[x]=j))
}):function(b,x,j){
return c[0]=b,e(c,null,j,d),c[0]=null,!d.pop()
}
}),has:X(function(b){
return function(c){
return 0<F(b,c).length
}
}),contains:X(function(b){
return b=b.replace(ba,ca),function(c){
return-1<(c.textContent||
c.innerText||Xa(c)).indexOf(b)
}
}),lang:X(function(b){
return ed.test(b||"")||F.error("unsupported lang: "+b),b=b.replace(ba,ca).toLowerCase(),function(c){
var d;
do if(d=U?c.lang:c.getAttribute("xml:lang")||c.getAttribute("lang"))return d=d.toLowerCase(),d===b||0===d.indexOf(b+"-");
while((c=c.parentNode)&&1===c.nodeType);
return!1
}
}),target:function(b){
var c=lb.location&&lb.location.hash;
return c&&c.slice(1)===b.id
},root:function(b){
return b===V
},focus:function(b){
return b===H.activeElement&&(!H.hasFocus||
H.hasFocus())&&!(!b.type&&!b.href&&!~b.tabIndex)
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
return!A.pseudos.empty(b)
},header:function(b){
return gd.test(b.nodeName)
},input:function(b){
return fd.test(b.nodeName)
},
button:function(b){
var c=b.nodeName.toLowerCase();
return"input"===c&&"button"===b.type||"button"===c
},text:function(b){
var c;
return"input"===b.nodeName.toLowerCase()&&"text"===b.type&&(null==(c=b.getAttribute("type"))||"text"===c.toLowerCase())
},first:oa(function(){
return[0]
}),last:oa(function(b,c){
return[c-1]
}),eq:oa(function(b,c,d){
return[0>d?d+c:d]
}),even:oa(function(b,c){
for(var d=0;
d<c;
d+=2)b.push(d);
return b
}),odd:oa(function(b,c){
for(var d=1;
d<c;
d+=2)b.push(d);
return b
}),lt:oa(function(b,c,
d){
for(c=0>d?d+c:d;
0<=--c;
)b.push(c);
return b
}),gt:oa(function(b,c,d){
for(d=0>d?d+c:d;
++d<c;
)b.push(d);
return b
})
}
};
A.pseudos.nth=A.pseudos.eq;
for(xa in{
radio:!0,checkbox:!0,file:!0,password:!0,image:!0
})A.pseudos[xa]=Tc(xa);
for(xa in{
submit:!0,reset:!0
})A.pseudos[xa]=Uc(xa);
Zb.prototype=A.filters=A.pseudos;
A.setFilters=new Zb;
Ga=F.tokenize=function(b,c){
var d,e,j,f,g,l,p;
if(g=bc[b+" "])return c?0:g.slice(0);
g=b;
l=[];
for(p=A.preFilter;
g;
){
d&&!(e=ad.exec(g))||(e&&(g=g.slice(e[0].length)||g),l.push(j=
[]));
d=!1;
(e=bd.exec(g))&&(d=e.shift(),j.push({
value:d,type:e[0].replace(Ta," ")
}),g=g.slice(d.length));
for(f in A.filter)!(e=Za[f].exec(g))||p[f]&&!(e=p[f](e))||(d=e.shift(),j.push({
value:d,type:f,matches:e
}),g=g.slice(d.length));
if(!d)break
}return c?g.length:g?F.error(b):bc(b,l).slice(0)
};
fa=(tb=F.compile=function(b,c){
var d,e=[],j=[],f=Ra[b+" "];
if(!f){
c||(c=Ga(b));
for(d=c.length;
d--;
)f=sb(c[d]),f[M]?e.push(f):j.push(f);
d=Ra;
var g=0<e.length,l=0<j.length,f=function(b,c,d,x,f){
var D,p,q,m=0,G="0",
n=b&&[],r=[],s=Wa,sa=b||l&&A.find.TAG("*",f),u=aa+=null==s?1:Math.random()||0.1,t=sa.length;
for(f&&(Wa=c===H||c||f);
G!==t&&null!=(D=sa[G]);
G++){
if(l&&D){
p=0;
for(c||D.ownerDocument===H||(ga(D),d=!U);
q=j[p++];
)if(q(D,c||H,d)){
x.push(D);
break
}f&&(aa=u)
}g&&((D=!q&&D)&&m--,b&&n.push(D))
}if(m+=G,g&&G!==m){
for(p=0;
q=e[p++];
)q(n,r,c,d);
if(b){
if(0<m)for(;
G--;
)n[G]||r[G]||(r[G]=Yc.call(x));
r=Va(r)
}ha.apply(x,r);
f&&!b&&0<r.length&&1<m+e.length&&F.uniqueSort(x)
}return f&&(aa=u,Wa=s),n
},f=g?X(f):f,f=d(b,f);
f.selector=
b
}return f
},Wb=F.select=function(b,c,d,e){
var j,f,g,l,p,q="function"==typeof b&&b,m=!e&&Ga(b=q.selector||b);
if(d=d||[],1===m.length){
if(f=m[0]=m[0].slice(0),2<f.length&&"ID"===(g=f[0]).type&&9===c.nodeType&&U&&A.relative[f[1].type]){
if(c=(A.find.ID(g.matches[0].replace(ba,ca),c)||[])[0],!c)return d;
q&&(c=c.parentNode);
b=b.slice(f.shift().value.length)
}for(j=Za.needsContext.test(b)?0:f.length;
j--&&!(g=f[j],A.relative[l=g.type]);
)if((p=A.find[l])&&(e=p(g.matches[0].replace(ba,ca),mb.test(f[0].type)&&
nb(c.parentNode)||c))){
if(f.splice(j,1),b=e.length&&Sa(f),!b)return ha.apply(d,e),d;
break
}
}return(q||tb(b,m))(e,c,!U,d,!c||mb.test(b)&&nb(c.parentNode)||c),d
},L.sortStable=M.split("").sort(ub).join("")===M,L.detectDuplicates=!!ya,ga(),L.sortDetached=Z(function(b){
return 1&b.compareDocumentPosition(H.createElement("fieldset"))
}),Z(function(b){
return b.innerHTML="<a href='#'></a>","#"===b.firstChild.getAttribute("href")
})||pb("type|href|height|width",function(b,c,d){
if(!d)return b.getAttribute(c,"type"===
c.toLowerCase()?1:2)
}),L.attributes&&Z(function(b){
return b.innerHTML="<input/>",b.firstChild.setAttribute("value",""),""===b.firstChild.getAttribute("value")
})||pb("value",function(b,c,d){
if(!d&&"input"===b.nodeName.toLowerCase())return b.defaultValue
}),Z(function(b){
return null==b.getAttribute("disabled")
})||pb("checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped",function(b,c,d){
var e;
if(!d)return!0===b[c]?c.toLowerCase():(e=
b.getAttributeNode(c))&&e.specified?e.value:null
}),F);
l.find=fa;
l.expr=fa.selectors;
l.expr[":"]=l.expr.pseudos;
l.uniqueSort=l.unique=fa.uniqueSort;
l.text=fa.getText;
l.isXMLDoc=fa.isXML;
l.contains=fa.contains;
l.escapeSelector=fa.escape;
var za=function(b,c,d){
for(var e=[],j=void 0!==d;
(b=b[c])&&9!==b.nodeType;
)if(1===b.nodeType){
if(j&&l(b).is(d))break;
e.push(b)
}return e
},ec=function(b,c){
for(var d=[];
b;
b=b.nextSibling)1===b.nodeType&&b!==c&&d.push(b);
return d
},fc=l.expr.match.needsContext,gc=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,
Bc=/^.[^:#\[\.,]*$/;
l.filter=function(b,c,d){
var e=c[0];
return d&&(b=":not("+b+")"),1===c.length&&1===e.nodeType?l.find.matchesSelector(e,b)?[e]:[]:l.find.matches(b,l.grep(c,function(b){
return 1===b.nodeType
}))
};
l.fn.extend({
find:function(b){
var c,d,e=this.length,j=this;
if("string"!=typeof b)return this.pushStack(l(b).filter(function(){
for(c=0;
c<e;
c++)if(l.contains(j[c],this))return!0
}));
d=this.pushStack([]);
for(c=0;
c<e;
c++)l.find(b,j[c],d);
return 1<e?l.uniqueSort(d):d
},filter:function(b){
return this.pushStack(g(this,
b||[],!1))
},not:function(b){
return this.pushStack(g(this,b||[],!0))
},is:function(b){
return!!g(this,"string"==typeof b&&fc.test(b)?l(b):b||[],!1).length
}
});
var hc,hd=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(l.fn.init=function(b,c,d){
var e,j;
if(!b)return this;
if(d=d||hc,"string"==typeof b){
if(e="<"===b[0]&&">"===b[b.length-1]&&3<=b.length?[null,b,null]:hd.exec(b),!e||!e[1]&&c)return!c||c.jquery?(c||d).find(b):this.constructor(c).find(b);
if(e[1]){
if(c=c instanceof l?c[0]:c,l.merge(this,l.parseHTML(e[1],
c&&c.nodeType?c.ownerDocument||c:z,!0)),gc.test(e[1])&&l.isPlainObject(c))for(e in c)l.isFunction(this[e])?this[e](c[e]):this.attr(e,c[e]);
return this
}return j=z.getElementById(e[2]),j&&(this[0]=j,this.length=1),this
}return b.nodeType?(this[0]=b,this.length=1,this):l.isFunction(b)?void 0!==d.ready?d.ready(b):b(l):l.makeArray(b,this)
}).prototype=l.fn;
hc=l(z);
var id=/^(?:parents|prev(?:Until|All))/,jd={
children:!0,contents:!0,next:!0,prev:!0
};
l.fn.extend({
has:function(b){
var c=l(b,this),d=c.length;

return this.filter(function(){
for(var b=0;
b<d;
b++)if(l.contains(this,c[b]))return!0
})
},closest:function(b,c){
var d,e=0,j=this.length,f=[],g="string"!=typeof b&&l(b);
if(!fc.test(b))for(;
e<j;
e++)for(d=this[e];
d&&d!==c;
d=d.parentNode)if(11>d.nodeType&&(g?-1<g.index(d):1===d.nodeType&&l.find.matchesSelector(d,b))){
f.push(d);
break
}return this.pushStack(1<f.length?l.uniqueSort(f):f)
},index:function(b){
return b?"string"==typeof b?Ba.call(l(b),this[0]):Ba.call(this,b.jquery?b[0]:b):this[0]&&this[0].parentNode?
this.first().prevAll().length:-1
},add:function(b,c){
return this.pushStack(l.uniqueSort(l.merge(this.get(),l(b,c))))
},addBack:function(b){
return this.add(null==b?this.prevObject:this.prevObject.filter(b))
}
});
l.each({
parent:function(b){
return(b=b.parentNode)&&11!==b.nodeType?b:null
},parents:function(b){
return za(b,"parentNode")
},parentsUntil:function(b,c,d){
return za(b,"parentNode",d)
},next:function(b){
return n(b,"nextSibling")
},prev:function(b){
return n(b,"previousSibling")
},nextAll:function(b){
return za(b,
"nextSibling")
},prevAll:function(b){
return za(b,"previousSibling")
},nextUntil:function(b,c,d){
return za(b,"nextSibling",d)
},prevUntil:function(b,c,d){
return za(b,"previousSibling",d)
},siblings:function(b){
return ec((b.parentNode||{

}).firstChild,b)
},children:function(b){
return ec(b.firstChild)
},contents:function(b){
return f(b,"iframe")?b.contentDocument:(f(b,"template")&&(b=b.content||b),l.merge([],b.childNodes))
}
},function(b,c){
l.fn[b]=function(d,e){
var j=l.map(this,c,d);
return"Until"!==b.slice(-5)&&
(e=d),e&&"string"==typeof e&&(j=l.filter(e,j)),1<this.length&&(jd[b]||l.uniqueSort(j),id.test(b)&&j.reverse()),this.pushStack(j)
}
});
var S=/[^\x20\t\r\n\f]+/g;
l.Callbacks=function(b){
var c;
if("string"==typeof b){
var d={

};
c=(l.each(b.match(S)||[],function(b,c){
d[c]=!0
}),d)
}else c=l.extend({

},b);
b=c;
var e,j,f,g,p=[],q=[],m=-1,n=function(){
g=g||b.once;
for(f=e=!0;
q.length;
m=-1)for(j=q.shift();
++m<p.length;
)!1===p[m].apply(j[0],j[1])&&b.stopOnFalse&&(m=p.length,j=!1);
b.memory||(j=!1);
e=!1;
g&&(p=j?[]:"")
},
r={
add:function(){
return p&&(j&&!e&&(m=p.length-1,q.push(j)),function Jc(c){
l.each(c,function(c,d){
l.isFunction(d)?b.unique&&r.has(d)||p.push(d):d&&d.length&&"string"!==l.type(d)&&Jc(d)
})
}(arguments),j&&!e&&n()),this
},remove:function(){
return l.each(arguments,function(b,c){
for(var d;
-1<(d=l.inArray(c,p,d));
)p.splice(d,1),d<=m&&m--
}),this
},has:function(b){
return b?-1<l.inArray(b,p):0<p.length
},empty:function(){
return p&&(p=[]),this
},disable:function(){
return g=q=[],p=j="",this
},disabled:function(){
return!p
},
lock:function(){
return g=q=[],j||e||(p=j=""),this
},locked:function(){
return!!g
},fireWith:function(b,c){
return g||(c=c||[],c=[b,c.slice?c.slice():c],q.push(c),e||n()),this
},fire:function(){
return r.fireWith(this,arguments),this
},fired:function(){
return!!f
}
};
return r
};
l.extend({
Deferred:function(c){
var d=[["notify","progress",l.Callbacks("memory"),l.Callbacks("memory"),2],["resolve","done",l.Callbacks("once memory"),l.Callbacks("once memory"),0,"resolved"],["reject","fail",l.Callbacks("once memory"),
l.Callbacks("once memory"),1,"rejected"]],e="pending",f={
state:function(){
return e
},always:function(){
return g.done(arguments).fail(arguments),this
},"catch":function(b){
return f.then(null,b)
},pipe:function(){
var b=arguments;
return l.Deferred(function(c){
l.each(d,function(d,e){
var j=l.isFunction(b[e[4]])&&b[e[4]];
g[e[1]](function(){
var b=j&&j.apply(this,arguments);
b&&l.isFunction(b.promise)?b.promise().progress(c.notify).done(c.resolve).fail(c.reject):c[e[0]+"With"](this,j?[b]:arguments)
})
});
b=null
}).promise()
},
then:function(c,e,f){
function x(c,d,e,f){
return function(){
var p=this,D=arguments,q=function(){
var b,q;
if(!(c<g)){
if(b=e.apply(p,D),b===d.promise())throw new TypeError("Thenable self-resolution");
q=b&&("object"==typeof b||"function"==typeof b)&&b.then;
l.isFunction(q)?f?q.call(b,x(g,d,m,f),x(g,d,j,f)):(g++,q.call(b,x(g,d,m,f),x(g,d,j,f),x(g,d,m,d.notifyWith))):(e!==m&&(p=void 0,D=[b]),(f||d.resolveWith)(p,D))
}
},G=f?q:function(){
try{
q()
}catch(b){
l.Deferred.exceptionHook&&l.Deferred.exceptionHook(b,
G.stackTrace),c+1>=g&&(e!==j&&(p=void 0,D=[b]),d.rejectWith(p,D))
}
};
c?G():(l.Deferred.getStackHook&&(G.stackTrace=l.Deferred.getStackHook()),b.setTimeout(G))
}
}var g=0;
return l.Deferred(function(b){
d[0][3].add(x(0,b,l.isFunction(f)?f:m,b.notifyWith));
d[1][3].add(x(0,b,l.isFunction(c)?c:m));
d[2][3].add(x(0,b,l.isFunction(e)?e:j))
}).promise()
},promise:function(b){
return null!=b?l.extend(b,f):f
}
},g={

};
return l.each(d,function(b,c){
var j=c[2],x=c[5];
f[c[1]]=j.add;
x&&j.add(function(){
e=x
},d[3-b][2].disable,
d[0][2].lock);
j.add(c[3].fire);
g[c[0]]=function(){
return g[c[0]+"With"](this===g?void 0:this,arguments),this
};
g[c[0]+"With"]=j.fireWith
}),f.promise(g),c&&c.call(g,g),g
},when:function(b){
var c=arguments.length,d=c,e=Array(d),j=na.call(arguments),f=l.Deferred(),g=function(b){
return function(d){
e[b]=this;
j[b]=1<arguments.length?na.call(arguments):d;
--c||f.resolveWith(e,j)
}
};
if(1>=c&&(p(b,f.done(g(d)).resolve,f.reject,!c),"pending"===f.state()||l.isFunction(j[d]&&j[d].then)))return f.then();
for(;
d--;
)p(j[d],
g(d),f.reject);
return f.promise()
}
});
var kd=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
l.Deferred.exceptionHook=function(c,d){
b.console&&b.console.warn&&c&&kd.test(c.name)&&b.console.warn("jQuery.Deferred exception: "+c.message,c.stack,d)
};
l.readyException=function(c){
b.setTimeout(function(){
throw c;

})
};
var vb=l.Deferred();
l.fn.ready=function(b){
return vb.then(b)["catch"](function(b){
l.readyException(b)
}),this
};
l.extend({
isReady:!1,readyWait:1,ready:function(b){
(!0===b?--l.readyWait:
l.isReady)||(l.isReady=!0,!0!==b&&0<--l.readyWait||vb.resolveWith(z,[l]))
}
});
l.ready.then=vb.then;
"complete"===z.readyState||"loading"!==z.readyState&&!z.documentElement.doScroll?b.setTimeout(l.ready):(z.addEventListener("DOMContentLoaded",q),b.addEventListener("load",q));
var da=function(b,c,d,e,j,f,g){
var p=0,q=b.length,m=null==d;
if("object"===l.type(d))for(p in j=!0,d)da(b,c,p,d[p],!0,f,g);
else if(void 0!==e&&(j=!0,l.isFunction(e)||(g=!0),m&&(g?(c.call(b,e),c=null):(m=c,c=function(b,c,d){
return m.call(l(b),
d)
})),c))for(;
p<q;
p++)c(b[p],d,g?e:e.call(b[p],p,c(b[p],d)));
return j?b:m?c.call(b):q?c(b[0],d):f
},$a=function(b){
return 1===b.nodeType||9===b.nodeType||!+b.nodeType
};
r.uid=1;
r.prototype={
cache:function(b){
var c=b[this.expando];
return c||(c={

},$a(b)&&(b.nodeType?b[this.expando]=c:Object.defineProperty(b,this.expando,{
value:c,configurable:!0
}))),c
},set:function(b,c,d){
var e;
b=this.cache(b);
if("string"==typeof c)b[l.camelCase(c)]=d;
else for(e in c)b[l.camelCase(e)]=c[e];
return b
},get:function(b,c){
return void 0===
c?this.cache(b):b[this.expando]&&b[this.expando][l.camelCase(c)]
},access:function(b,c,d){
return void 0===c||c&&"string"==typeof c&&void 0===d?this.get(b,c):(this.set(b,c,d),void 0!==d?d:c)
},remove:function(b,c){
var d,e=b[this.expando];
if(void 0!==e){
if(void 0!==c){
Array.isArray(c)?c=c.map(l.camelCase):(c=l.camelCase(c),c=c in e?[c]:c.match(S)||[]);
for(d=c.length;
d--;
)delete e[c[d]]
}(void 0===c||l.isEmptyObject(e))&&(b.nodeType?b[this.expando]=void 0:delete b[this.expando])
}
},hasData:function(b){
b=
b[this.expando];
return void 0!==b&&!l.isEmptyObject(b)
}
};
var B=new r,O=new r,Dc=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,Cc=/[A-Z]/g;
l.extend({
hasData:function(b){
return O.hasData(b)||B.hasData(b)
},data:function(b,c,d){
return O.access(b,c,d)
},removeData:function(b,c){
O.remove(b,c)
},_data:function(b,c,d){
return B.access(b,c,d)
},_removeData:function(b,c){
B.remove(b,c)
}
});
l.fn.extend({
data:function(b,c){
var d,e,j,f=this[0],g=f&&f.attributes;
if(void 0===b){
if(this.length&&(j=O.get(f),1===f.nodeType&&!B.get(f,
"hasDataAttrs"))){
for(d=g.length;
d--;
)g[d]&&(e=g[d].name,0===e.indexOf("data-")&&(e=l.camelCase(e.slice(5)),s(f,e,j[e])));
B.set(f,"hasDataAttrs",!0)
}return j
}return"object"==typeof b?this.each(function(){
O.set(this,b)
}):da(this,function(c){
var d;
if(f&&void 0===c){
if((d=O.get(f,b),void 0!==d)||(d=s(f,b),void 0!==d))return d
}else this.each(function(){
O.set(this,b,c)
})
},null,c,1<arguments.length,null,!0)
},removeData:function(b){
return this.each(function(){
O.remove(this,b)
})
}
});
l.extend({
queue:function(b,
c,d){
var e;
if(b)return c=(c||"fx")+"queue",e=B.get(b,c),d&&(!e||Array.isArray(d)?e=B.access(b,c,l.makeArray(d)):e.push(d)),e||[]
},dequeue:function(b,c){
c=c||"fx";
var d=l.queue(b,c),e=d.length,j=d.shift(),f=l._queueHooks(b,c),g=function(){
l.dequeue(b,c)
};
"inprogress"===j&&(j=d.shift(),e--);
j&&("fx"===c&&d.unshift("inprogress"),delete f.stop,j.call(b,g,f));
!e&&f&&f.empty.fire()
},_queueHooks:function(b,c){
var d=c+"queueHooks";
return B.get(b,d)||B.access(b,d,{
empty:l.Callbacks("once memory").add(function(){
B.remove(b,
[c+"queue",d])
})
})
}
});
l.fn.extend({
queue:function(b,c){
var d=2;
return"string"!=typeof b&&(c=b,b="fx",d--),arguments.length<d?l.queue(this[0],b):void 0===c?this:this.each(function(){
var d=l.queue(this,b,c);
l._queueHooks(this,b);
"fx"===b&&"inprogress"!==d[0]&&l.dequeue(this,b)
})
},dequeue:function(b){
return this.each(function(){
l.dequeue(this,b)
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,c){
var d,e=1,j=l.Deferred(),f=this,g=this.length,p=function(){
--e||j.resolveWith(f,
[f])
};
"string"!=typeof b&&(c=b,b=void 0);
for(b=b||"fx";
g--;
)(d=B.get(f[g],b+"queueHooks"))&&d.empty&&(e++,d.empty.add(p));
return p(),j.promise(c)
}
});
var ic=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/.source,Ca=RegExp("^(?:([+-])=|)("+ic+")([a-z%]*)$","i"),ja=["Top","Right","Bottom","Left"],La=function(b,c){
return b=c||b,"none"===b.style.display||""===b.style.display&&l.contains(b.ownerDocument,b)&&"none"===l.css(b,"display")
},jc=function(b,c,d,e){
var j,f={

};
for(j in c)f[j]=b.style[j],b.style[j]=c[j];
d=
d.apply(b,e||[]);
for(j in c)b.style[j]=f[j];
return d
},zb={

};
l.fn.extend({
show:function(){
return t(this,!0)
},hide:function(){
return t(this)
},toggle:function(b){
return"boolean"==typeof b?b?this.show():this.hide():this.each(function(){
La(this)?l(this).show():l(this).hide()
})
}
});
var kc=/^(?:checkbox|radio)$/i,Ab=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,Bb=/^$|\/(?:java|ecma)script/i,R={
option:[1,"<select multiple='multiple'>","</select>"],thead:[1,"<table>","</table>"],col:[2,"<table><colgroup>","</colgroup></table>"],
tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],_default:[0,"",""]
};
R.optgroup=R.option;
R.tbody=R.tfoot=R.colgroup=R.caption=R.thead;
R.th=R.td;
var Ec=/<|&#?\w+;
/,ab=z.createDocumentFragment().appendChild(z.createElement("div")),bb=z.createElement("input");
bb.setAttribute("type","radio");
bb.setAttribute("checked","checked");
bb.setAttribute("name","t");
ab.appendChild(bb);
I.checkClone=ab.cloneNode(!0).cloneNode(!0).lastChild.checked;
ab.innerHTML="<textarea>x</textarea>";

I.noCloneChecked=!!ab.cloneNode(!0).lastChild.defaultValue;
!0;
var cb=z.documentElement,ld=/^key/,md=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,lc=/^([^.]*)(?:\.(.+)|)/;
l.event={
global:{

},add:function(b,c,d,e,j){
var f,g,p,q,m,n,r,s,u,t;
if(m=B.get(b)){
d.handler&&(f=d,d=f.handler,j=f.selector);
j&&l.find.matchesSelector(cb,j);
d.guid||(d.guid=l.guid++);
(q=m.events)||(q=m.events={

});
(g=m.handle)||(g=m.handle=function(c){
return"undefined"!=typeof l&&l.event.triggered!==c.type?l.event.dispatch.apply(b,
arguments):void 0
});
c=(c||"").match(S)||[""];
for(m=c.length;
m--;
)p=lc.exec(c[m])||[],u=t=p[1],p=(p[2]||"").split(".").sort(),u&&(r=l.event.special[u]||{

},u=(j?r.delegateType:r.bindType)||u,r=l.event.special[u]||{

},n=l.extend({
type:u,origType:t,data:e,handler:d,guid:d.guid,selector:j,needsContext:j&&l.expr.match.needsContext.test(j),namespace:p.join(".")
},f),(s=q[u])||(s=q[u]=[],s.delegateCount=0,r.setup&&!1!==r.setup.call(b,e,p,g)||b.addEventListener&&b.addEventListener(u,g)),r.add&&(r.add.call(b,
n),n.handler.guid||(n.handler.guid=d.guid)),j?s.splice(s.delegateCount++,0,n):s.push(n),l.event.global[u]=!0)
}
},remove:function(b,c,d,e,j){
var f,g,p,q,m,n,r,s,u,t,y,A=B.hasData(b)&&B.get(b);
if(A&&(q=A.events)){
c=(c||"").match(S)||[""];
for(m=c.length;
m--;
)if(p=lc.exec(c[m])||[],u=y=p[1],t=(p[2]||"").split(".").sort(),u){
r=l.event.special[u]||{

};
u=(e?r.delegateType:r.bindType)||u;
s=q[u]||[];
p=p[2]&&RegExp("(^|\\.)"+t.join("\\.(?:.*\\.|)")+"(\\.|$)");
for(g=f=s.length;
f--;
)n=s[f],!j&&y!==n.origType||
d&&d.guid!==n.guid||p&&!p.test(n.namespace)||e&&e!==n.selector&&("**"!==e||!n.selector)||(s.splice(f,1),n.selector&&s.delegateCount--,r.remove&&r.remove.call(b,n));
g&&!s.length&&(r.teardown&&!1!==r.teardown.call(b,t,A.handle)||l.removeEvent(b,u,A.handle),delete q[u])
}else for(u in q)l.event.remove(b,u+c[m],d,e,!0);
l.isEmptyObject(q)&&B.remove(b,"handle events")
}
},dispatch:function(b){
var c=l.event.fix(b),d,e,j,f,g,p,q=Array(arguments.length);
e=(B.get(this,"events")||{

})[c.type]||[];
var m=l.event.special[c.type]||
{

};
q[0]=c;
for(d=1;
d<arguments.length;
d++)q[d]=arguments[d];
if(c.delegateTarget=this,!m.preDispatch||!1!==m.preDispatch.call(this,c)){
p=l.event.handlers.call(this,c,e);
for(d=0;
(f=p[d++])&&!c.isPropagationStopped();
){
c.currentTarget=f.elem;
for(e=0;
(g=f.handlers[e++])&&!c.isImmediatePropagationStopped();
)c.rnamespace&&!c.rnamespace.test(g.namespace)||(c.handleObj=g,c.data=g.data,j=((l.event.special[g.origType]||{

}).handle||g.handler).apply(f.elem,q),void 0!==j&&!1===(c.result=j)&&(c.preventDefault(),
c.stopPropagation()))
}return m.postDispatch&&m.postDispatch.call(this,c),c.result
}
},handlers:function(b,c){
var d,e,j,f,g,p=[],q=c.delegateCount,m=b.target;
if(q&&m.nodeType&&!("click"===b.type&&1<=b.button))for(;
m!==this;
m=m.parentNode||this)if(1===m.nodeType&&("click"!==b.type||!0!==m.disabled)){
f=[];
g={

};
for(d=0;
d<q;
d++)e=c[d],j=e.selector+" ",void 0===g[j]&&(g[j]=e.needsContext?-1<l(j,this).index(m):l.find(j,this,null,[m]).length),g[j]&&f.push(e);
f.length&&p.push({
elem:m,handlers:f
})
}return m=this,
q<c.length&&p.push({
elem:m,handlers:c.slice(q)
}),p
},addProp:function(b,c){
Object.defineProperty(l.Event.prototype,b,{
enumerable:!0,configurable:!0,get:l.isFunction(c)?function(){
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
return b[l.expando]?b:new l.Event(b)
},special:{
load:{
noBubble:!0
},focus:{
trigger:function(){
if(this!==
Da()&&this.focus)return this.focus(),!1
},delegateType:"focusin"
},blur:{
trigger:function(){
if(this===Da()&&this.blur)return this.blur(),!1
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
l.removeEvent=function(b,c,d){
b.removeEventListener&&b.removeEventListener(c,
d)
};
l.Event=function(b,c){
return this instanceof l.Event?(b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||void 0===b.defaultPrevented&&!1===b.returnValue?ea:E,this.target=b.target&&3===b.target.nodeType?b.target.parentNode:b.target,this.currentTarget=b.currentTarget,this.relatedTarget=b.relatedTarget):this.type=b,c&&l.extend(this,c),this.timeStamp=b&&b.timeStamp||l.now(),void(this[l.expando]=!0)):new l.Event(b,c)
};
l.Event.prototype={
constructor:l.Event,
isDefaultPrevented:E,isPropagationStopped:E,isImmediatePropagationStopped:E,isSimulated:!1,preventDefault:function(){
var b=this.originalEvent;
this.isDefaultPrevented=ea;
b&&!this.isSimulated&&b.preventDefault()
},stopPropagation:function(){
var b=this.originalEvent;
this.isPropagationStopped=ea;
b&&!this.isSimulated&&b.stopPropagation()
},stopImmediatePropagation:function(){
var b=this.originalEvent;
this.isImmediatePropagationStopped=ea;
b&&!this.isSimulated&&b.stopImmediatePropagation();
this.stopPropagation()
}
};

l.each({
altKey:!0,bubbles:!0,cancelable:!0,changedTouches:!0,ctrlKey:!0,detail:!0,eventPhase:!0,metaKey:!0,pageX:!0,pageY:!0,shiftKey:!0,view:!0,"char":!0,charCode:!0,key:!0,keyCode:!0,button:!0,buttons:!0,clientX:!0,clientY:!0,offsetX:!0,offsetY:!0,pointerId:!0,pointerType:!0,screenX:!0,screenY:!0,targetTouches:!0,toElement:!0,touches:!0,which:function(b){
var c=b.button;
return null==b.which&&ld.test(b.type)?null!=b.charCode?b.charCode:b.keyCode:!b.which&&void 0!==c&&md.test(b.type)?1&c?1:2&c?3:4&
c?2:0:b.which
}
},l.event.addProp);
l.each({
mouseenter:"mouseover",mouseleave:"mouseout",pointerenter:"pointerover",pointerleave:"pointerout"
},function(b,c){
l.event.special[b]={
delegateType:c,bindType:c,handle:function(b){
var d,e=b.relatedTarget,j=b.handleObj;
return e&&(e===this||l.contains(this,e))||(b.type=j.origType,d=j.handler.apply(this,arguments),b.type=c),d
}
}
});
l.fn.extend({
on:function(b,c,d,e){
return ua(this,b,c,d,e)
},one:function(b,c,d,e){
return ua(this,b,c,d,e,1)
},off:function(b,c,d){
var e,
j;
if(b&&b.preventDefault&&b.handleObj)return e=b.handleObj,l(b.delegateTarget).off(e.namespace?e.origType+"."+e.namespace:e.origType,e.selector,e.handler),this;
if("object"==typeof b){
for(j in b)this.off(j,c,b[j]);
return this
}return!1!==c&&"function"!=typeof c||(d=c,c=void 0),!1===d&&(d=E),this.each(function(){
l.event.remove(this,b,d,c)
})
}
});
var nd=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,od=/<script|<style|<link/i,Ic=/checked\s*(?:[^=]|=\s*.checked.)/i,
Hc=/^true\/(.*)/,Kc=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
l.extend({
htmlPrefilter:function(b){
return b.replace(nd,"<$1></$2>")
},clone:function(b,c,d){
var e,j,f,g,p=b.cloneNode(!0),q=l.contains(b.ownerDocument,b);
if(!I.noCloneChecked&&!(1!==b.nodeType&&11!==b.nodeType||l.isXMLDoc(b))){
g=y(p);
f=y(b);
e=0;
for(j=f.length;
e<j;
e++){
var m=f[e],n=g[e],r=n.nodeName.toLowerCase();
"input"===r&&kc.test(m.type)?n.checked=m.checked:"input"!==r&&"textarea"!==r||(n.defaultValue=m.defaultValue)
}
}if(c)if(d){
f=
f||y(b);
g=g||y(p);
e=0;
for(j=f.length;
e<j;
e++)Db(f[e],g[e])
}else Db(b,p);
return g=y(p,"script"),0<g.length&&K(g,!q&&y(b,"script")),p
},cleanData:function(b){
for(var c,d,e,j=l.event.special,f=0;
void 0!==(d=b[f]);
f++)if($a(d)){
if(c=d[B.expando]){
if(c.events)for(e in c.events)j[e]?l.event.remove(d,e):l.removeEvent(d,e,c.handle);
d[B.expando]=void 0
}d[O.expando]&&(d[O.expando]=void 0)
}
}
});
l.fn.extend({
detach:function(b){
return Fb(this,b,!0)
},remove:function(b){
return Fb(this,b)
},text:function(b){
return da(this,
function(b){
return void 0===b?l.text(this):this.empty().each(function(){
1!==this.nodeType&&11!==this.nodeType&&9!==this.nodeType||(this.textContent=b)
})
},null,b,arguments.length)
},append:function(){
return va(this,arguments,function(b){
(1===this.nodeType||11===this.nodeType||9===this.nodeType)&&Cb(this,b).appendChild(b)
})
},prepend:function(){
return va(this,arguments,function(b){
if(1===this.nodeType||11===this.nodeType||9===this.nodeType){
var c=Cb(this,b);
c.insertBefore(b,c.firstChild)
}
})
},before:function(){
return va(this,
arguments,function(b){
this.parentNode&&this.parentNode.insertBefore(b,this)
})
},after:function(){
return va(this,arguments,function(b){
this.parentNode&&this.parentNode.insertBefore(b,this.nextSibling)
})
},empty:function(){
for(var b,c=0;
null!=(b=this[c]);
c++)1===b.nodeType&&(l.cleanData(y(b,!1)),b.textContent="");
return this
},clone:function(b,c){
return b=null!=b&&b,c=null==c?b:c,this.map(function(){
return l.clone(this,b,c)
})
},html:function(b){
return da(this,function(b){
var c=this[0]||{

},d=0,e=this.length;

if(void 0===b&&1===c.nodeType)return c.innerHTML;
if("string"==typeof b&&!od.test(b)&&!R[(Ab.exec(b)||["",""])[1].toLowerCase()]){
b=l.htmlPrefilter(b);
try{
for(;
d<e;
d++)c=this[d]||{

},1===c.nodeType&&(l.cleanData(y(c,!1)),c.innerHTML=b);
c=0
}catch(j){

}
}c&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(){
var b=[];
return va(this,arguments,function(c){
var d=this.parentNode;
0>l.inArray(this,b)&&(l.cleanData(y(this)),d&&d.replaceChild(c,this))
},b)
}
});
l.each({
appendTo:"append",prependTo:"prepend",
insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
l.fn[b]=function(b){
for(var d=[],e=l(b),j=e.length-1,f=0;
f<=j;
f++)b=f===j?this:this.clone(!0),l(e[f])[c](b),kb.apply(d,b.get());
return this.pushStack(d)
}
});
var Gb=/^margin/,fb=RegExp("^("+ic+")(?!px)[a-z%]+$","i"),Ma=function(c){
var d=c.ownerDocument.defaultView;
return d&&d.opener||(d=b),d.getComputedStyle(c)
},eb=function(){
if(Y){
Y.style.cssText="box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%";

Y.innerHTML="";
cb.appendChild(db);
var c=b.getComputedStyle(Y);
mc="1%"!==c.top;
nc="2px"===c.marginLeft;
oc="4px"===c.width;
Y.style.marginRight="50%";
pc="4px"===c.marginRight;
cb.removeChild(db);
Y=null
}
},mc,oc,pc,nc,db=z.createElement("div"),Y=z.createElement("div");
Y.style&&(Y.style.backgroundClip="content-box",Y.cloneNode(!0).style.backgroundClip="",I.clearCloneStyle="content-box"===Y.style.backgroundClip,db.style.cssText="border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute",
db.appendChild(Y),l.extend(I,{
pixelPosition:function(){
return eb(),mc
},boxSizingReliable:function(){
return eb(),oc
},pixelMarginRight:function(){
return eb(),pc
},reliableMarginLeft:function(){
return eb(),nc
}
}));
!0;
var pd=/^(none|table(?!-c[ea]).+)/,qc=/^--/,qd={
position:"absolute",visibility:"hidden",display:"block"
},rc={
letterSpacing:"0",fontWeight:"400"
},Kb=["Webkit","Moz","ms"],Jb=z.createElement("div").style;
l.extend({
cssHooks:{
opacity:{
get:function(b,c){
if(c){
var d=Ea(b,"opacity");
return""===d?
"1":d
}
}
}
},cssNumber:{
animationIterationCount:!0,columnCount:!0,fillOpacity:!0,flexGrow:!0,flexShrink:!0,fontWeight:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,widows:!0,zIndex:!0,zoom:!0
},cssProps:{
"float":"cssFloat"
},style:function(b,c,d,e){
if(b&&3!==b.nodeType&&8!==b.nodeType&&b.style){
var j,f,g,p=l.camelCase(c),q=qc.test(c),m=b.style;
return q||(c=Ib(p)),g=l.cssHooks[c]||l.cssHooks[p],void 0===d?g&&"get"in g&&void 0!==(j=g.get(b,!1,e))?j:m[c]:(f=typeof d,"string"===f&&(j=Ca.exec(d))&&j[1]&&
(d=u(b,c,j),f="number"),null!=d&&d===d&&("number"===f&&(d+=j&&j[3]||(l.cssNumber[p]?"":"px")),I.clearCloneStyle||""!==d||0!==c.indexOf("background")||(m[c]="inherit"),g&&"set"in g&&void 0===(d=g.set(b,d,e))||(q?m.setProperty(c,d):m[c]=d)),void 0)
}
},css:function(b,c,d,e){
var j,f,g,p=l.camelCase(c);
return qc.test(c)||(c=Ib(p)),g=l.cssHooks[c]||l.cssHooks[p],g&&"get"in g&&(j=g.get(b,!0,d)),void 0===j&&(j=Ea(b,c,e)),"normal"===j&&c in rc&&(j=rc[c]),""===d||d?(f=parseFloat(j),!0===d||isFinite(f)?f||0:
j):j
}
});
l.each(["height","width"],function(b,c){
l.cssHooks[c]={
get:function(b,d,e){
if(d)return!pd.test(l.css(b,"display"))||b.getClientRects().length&&b.getBoundingClientRect().width?Nb(b,c,e):jc(b,qd,function(){
return Nb(b,c,e)
})
},set:function(b,d,e){
var j,f=e&&Ma(b);
e=e&&Mb(b,c,e,"border-box"===l.css(b,"boxSizing",!1,f),f);
return e&&(j=Ca.exec(d))&&"px"!==(j[3]||"px")&&(b.style[c]=d,d=l.css(b,c)),Lb(b,d,e)
}
}
});
l.cssHooks.marginLeft=Hb(I.reliableMarginLeft,function(b,c){
if(c)return(parseFloat(Ea(b,
"marginLeft"))||b.getBoundingClientRect().left-jc(b,{
marginLeft:0
},function(){
return b.getBoundingClientRect().left
}))+"px"
});
l.each({
margin:"",padding:"",border:"Width"
},function(b,c){
l.cssHooks[b+c]={
expand:function(d){
var e=0,j={

};
for(d="string"==typeof d?d.split(" "):[d];
4>e;
e++)j[b+ja[e]+c]=d[e]||d[e-2]||d[0];
return j
}
};
Gb.test(b)||(l.cssHooks[b+c].set=Lb)
});
l.fn.extend({
css:function(b,c){
return da(this,function(b,c,d){
var e,j={

},f=0;
if(Array.isArray(c)){
d=Ma(b);
for(e=c.length;
f<e;
f++)j[c[f]]=
l.css(b,c[f],!1,d);
return j
}return void 0!==d?l.style(b,c,d):l.css(b,c)
},b,c,1<arguments.length)
}
});
l.Tween=P;
P.prototype={
constructor:P,init:function(b,c,d,e,j,f){
this.elem=b;
this.prop=d;
this.easing=j||l.easing._default;
this.options=c;
this.start=this.now=this.cur();
this.end=e;
this.unit=f||(l.cssNumber[d]?"":"px")
},cur:function(){
var b=P.propHooks[this.prop];
return b&&b.get?b.get(this):P.propHooks._default.get(this)
},run:function(b){
var c,d=P.propHooks[this.prop];
return this.options.duration?this.pos=
c=l.easing[this.easing](b,this.options.duration*b,0,1,this.options.duration):this.pos=c=b,this.now=(this.end-this.start)*c+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),d&&d.set?d.set(this):P.propHooks._default.set(this),this
}
};
P.prototype.init.prototype=P.prototype;
P.propHooks={
_default:{
get:function(b){
var c;
return 1!==b.elem.nodeType||null!=b.elem[b.prop]&&null==b.elem.style[b.prop]?b.elem[b.prop]:(c=l.css(b.elem,b.prop,""),c&&"auto"!==c?c:0)
},set:function(b){
l.fx.step[b.prop]?
l.fx.step[b.prop](b):1!==b.elem.nodeType||null==b.elem.style[l.cssProps[b.prop]]&&!l.cssHooks[b.prop]?b.elem[b.prop]=b.now:l.style(b.elem,b.prop,b.now+b.unit)
}
}
};
P.propHooks.scrollTop=P.propHooks.scrollLeft={
set:function(b){
b.elem.nodeType&&b.elem.parentNode&&(b.elem[b.prop]=b.now)
}
};
l.easing={
linear:function(b){
return b
},swing:function(b){
return 0.5-Math.cos(b*Math.PI)/2
},_default:"swing"
};
l.fx=P.prototype.init;
l.fx.step={

};
var wa,Na,rd=/^(?:toggle|show|hide)$/,sd=/queueHooks$/;
l.Animation=l.extend(W,
{
tweeners:{
"*":[function(b,c){
var d=this.createTween(b,c);
return u(d.elem,b,Ca.exec(c),d),d
}]
},tweener:function(b,c){
l.isFunction(b)?(c=b,b=["*"]):b=b.match(S);
for(var d,e=0,j=b.length;
e<j;
e++)d=b[e],W.tweeners[d]=W.tweeners[d]||[],W.tweeners[d].unshift(c)
},prefilters:[function(b,c,d){
var e,j,f,g,p,q,m,n,r="width"in c||"height"in c,s=this,u={

},y=b.style,A=b.nodeType&&La(b),z=B.get(b,"fxshow");
d.queue||(g=l._queueHooks(b,"fx"),null==g.unqueued&&(g.unqueued=0,p=g.empty.fire,g.empty.fire=function(){
g.unqueued||
p()
}),g.unqueued++,s.always(function(){
s.always(function(){
g.unqueued--;
l.queue(b,"fx").length||g.empty.fire()
})
}));
for(e in c)if(j=c[e],rd.test(j)){
if(delete c[e],f=f||"toggle"===j,j===(A?"hide":"show")){
if("show"!==j||!z||void 0===z[e])continue;
A=!0
}u[e]=z&&z[e]||l.style(b,e)
}if(q=!l.isEmptyObject(c),q||!l.isEmptyObject(u))for(e in r&&1===b.nodeType&&(d.overflow=[y.overflow,y.overflowX,y.overflowY],m=z&&z.display,null==m&&(m=B.get(b,"display")),n=l.css(b,"display"),"none"===n&&(m?n=m:(t([b],!0),
m=b.style.display||m,n=l.css(b,"display"),t([b]))),("inline"===n||"inline-block"===n&&null!=m)&&"none"===l.css(b,"float")&&(q||(s.done(function(){
y.display=m
}),null==m&&(n=y.display,m="none"===n?"":n)),y.display="inline-block")),d.overflow&&(y.overflow="hidden",s.always(function(){
y.overflow=d.overflow[0];
y.overflowX=d.overflow[1];
y.overflowY=d.overflow[2]
})),q=!1,u)q||(z?"hidden"in z&&(A=z.hidden):z=B.access(b,"fxshow",{
display:m
}),f&&(z.hidden=!A),A&&t([b],!0),s.done(function(){
A||t([b]);
B.remove(b,
"fxshow");
for(e in u)l.style(b,e,u[e])
})),q=Pb(A?z[e]:0,e,s),e in z||(z[e]=q.start,A&&(q.end=q.start,q.start=0))
}],prefilter:function(b,c){
c?W.prefilters.unshift(b):W.prefilters.push(b)
}
});
l.speed=function(b,c,d){
var e=b&&"object"==typeof b?l.extend({

},b):{
complete:d||!d&&c||l.isFunction(b)&&b,duration:b,easing:d&&c||c&&!l.isFunction(c)&&c
};
return l.fx.off?e.duration=0:"number"!=typeof e.duration&&(e.duration in l.fx.speeds?e.duration=l.fx.speeds[e.duration]:e.duration=l.fx.speeds._default),null!=
e.queue&&!0!==e.queue||(e.queue="fx"),e.old=e.complete,e.complete=function(){
l.isFunction(e.old)&&e.old.call(this);
e.queue&&l.dequeue(this,e.queue)
},e
};
l.fn.extend({
fadeTo:function(b,c,d,e){
return this.filter(La).css("opacity",0).show().end().animate({
opacity:c
},b,d,e)
},animate:function(b,c,d,e){
var j=l.isEmptyObject(b),f=l.speed(c,d,e);
c=function(){
var c=W(this,l.extend({

},b),f);
(j||B.get(this,"finish"))&&c.stop(!0)
};
return c.finish=c,j||!1===f.queue?this.each(c):this.queue(f.queue,c)
},stop:function(b,
c,d){
var e=function(b){
var c=b.stop;
delete b.stop;
c(d)
};
return"string"!=typeof b&&(d=c,c=b,b=void 0),c&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,j=null!=b&&b+"queueHooks",f=l.timers,g=B.get(this);
if(j)g[j]&&g[j].stop&&e(g[j]);
else for(j in g)g[j]&&g[j].stop&&sd.test(j)&&e(g[j]);
for(j=f.length;
j--;
)f[j].elem!==this||null!=b&&f[j].queue!==b||(f[j].anim.stop(d),c=!1,f.splice(j,1));
!c&&d||l.dequeue(this,b)
})
},finish:function(b){
return!1!==b&&(b=b||"fx"),this.each(function(){
var c,
d=B.get(this),e=d[b+"queue"];
c=d[b+"queueHooks"];
var j=l.timers,f=e?e.length:0;
d.finish=!0;
l.queue(this,b,[]);
c&&c.stop&&c.stop.call(this,!0);
for(c=j.length;
c--;
)j[c].elem===this&&j[c].queue===b&&(j[c].anim.stop(!0),j.splice(c,1));
for(c=0;
c<f;
c++)e[c]&&e[c].finish&&e[c].finish.call(this);
delete d.finish
})
}
});
l.each(["toggle","show","hide"],function(b,c){
var d=l.fn[c];
l.fn[c]=function(b,e,j){
return null==b||"boolean"==typeof b?d.apply(this,arguments):this.animate(Oa(c,!0),b,e,j)
}
});
l.each({
slideDown:Oa("show"),
slideUp:Oa("hide"),slideToggle:Oa("toggle"),fadeIn:{
opacity:"show"
},fadeOut:{
opacity:"hide"
},fadeToggle:{
opacity:"toggle"
}
},function(b,c){
l.fn[b]=function(b,d,e){
return this.animate(c,b,d,e)
}
});
l.timers=[];
l.fx.tick=function(){
var b,c=0,d=l.timers;
for(wa=l.now();
c<d.length;
c++)b=d[c],b()||d[c]!==b||d.splice(c--,1);
d.length||l.fx.stop();
wa=void 0
};
l.fx.timer=function(b){
l.timers.push(b);
l.fx.start()
};
l.fx.interval=13;
l.fx.start=function(){
Na||(Na=!0,gb())
};
l.fx.stop=function(){
Na=null
};
l.fx.speeds=
{
slow:600,fast:200,_default:400
};
l.fn.delay=function(c,d){
return c=l.fx?l.fx.speeds[c]||c:c,d=d||"fx",this.queue(d,function(d,e){
var j=b.setTimeout(d,c);
e.stop=function(){
b.clearTimeout(j)
}
})
};
var Aa=z.createElement("input"),td=z.createElement("select").appendChild(z.createElement("option"));
Aa.type="checkbox";
I.checkOn=""!==Aa.value;
I.optSelected=td.selected;
Aa=z.createElement("input");
Aa.value="t";
Aa.type="radio";
I.radioValue="t"===Aa.value;
var sc,Ia=l.expr.attrHandle;
l.fn.extend({
attr:function(b,
c){
return da(this,l.attr,b,c,1<arguments.length)
},removeAttr:function(b){
return this.each(function(){
l.removeAttr(this,b)
})
}
});
l.extend({
attr:function(b,c,d){
var e,j,f=b.nodeType;
if(3!==f&&8!==f&&2!==f)return"undefined"==typeof b.getAttribute?l.prop(b,c,d):(1===f&&l.isXMLDoc(b)||(j=l.attrHooks[c.toLowerCase()]||(l.expr.match.bool.test(c)?sc:void 0)),void 0!==d?null===d?void l.removeAttr(b,c):j&&"set"in j&&void 0!==(e=j.set(b,d,c))?e:(b.setAttribute(c,d+""),d):j&&"get"in j&&null!==(e=j.get(b,c))?e:
(e=l.find.attr(b,c),null==e?void 0:e))
},attrHooks:{
type:{
set:function(b,c){
if(!I.radioValue&&"radio"===c&&f(b,"input")){
var d=b.value;
return b.setAttribute("type",c),d&&(b.value=d),c
}
}
}
},removeAttr:function(b,c){
var d,e=0,j=c&&c.match(S);
if(j&&1===b.nodeType)for(;
d=j[e++];
)b.removeAttribute(d)
}
});
sc={
set:function(b,c,d){
return!1===c?l.removeAttr(b,d):b.setAttribute(d,d),d
}
};
l.each(l.expr.match.bool.source.match(/\w+/g),function(b,c){
var d=Ia[c]||l.find.attr;
Ia[c]=function(b,c,e){
var j,f,g=c.toLowerCase();

return e||(f=Ia[g],Ia[g]=j,j=null!=d(b,c,e)?g:null,Ia[g]=f),j
}
});
var ud=/^(?:input|select|textarea|button)$/i,vd=/^(?:a|area)$/i;
l.fn.extend({
prop:function(b,c){
return da(this,l.prop,b,c,1<arguments.length)
},removeProp:function(b){
return this.each(function(){
delete this[l.propFix[b]||b]
})
}
});
l.extend({
prop:function(b,c,d){
var e,j,f=b.nodeType;
if(3!==f&&8!==f&&2!==f)return 1===f&&l.isXMLDoc(b)||(c=l.propFix[c]||c,j=l.propHooks[c]),void 0!==d?j&&"set"in j&&void 0!==(e=j.set(b,d,c))?e:b[c]=d:j&&"get"in
j&&null!==(e=j.get(b,c))?e:b[c]
},propHooks:{
tabIndex:{
get:function(b){
var c=l.find.attr(b,"tabindex");
return c?parseInt(c,10):ud.test(b.nodeName)||vd.test(b.nodeName)&&b.href?0:-1
}
}
},propFix:{
"for":"htmlFor","class":"className"
}
});
I.optSelected||(l.propHooks.selected={
get:function(b){
b=b.parentNode;
return b&&b.parentNode&&b.parentNode.selectedIndex,null
},set:function(b){
b=b.parentNode;
b&&(b.selectedIndex,b.parentNode&&b.parentNode.selectedIndex)
}
});
l.each("tabIndex readOnly maxLength cellSpacing cellPadding rowSpan colSpan useMap frameBorder contentEditable".split(" "),
function(){
l.propFix[this.toLowerCase()]=this
});
l.fn.extend({
addClass:function(b){
var c,d,e,j,f,g,p=0;
if(l.isFunction(b))return this.each(function(c){
l(this).addClass(b.call(this,c,la(this)))
});
if("string"==typeof b&&b)for(c=b.match(S)||[];
d=this[p++];
)if(j=la(d),e=1===d.nodeType&&" "+ka(j)+" "){
for(g=0;
f=c[g++];
)0>e.indexOf(" "+f+" ")&&(e+=f+" ");
e=ka(e);
j!==e&&d.setAttribute("class",e)
}return this
},removeClass:function(b){
var c,d,e,j,f,g,p=0;
if(l.isFunction(b))return this.each(function(c){
l(this).removeClass(b.call(this,
c,la(this)))
});
if(!arguments.length)return this.attr("class","");
if("string"==typeof b&&b)for(c=b.match(S)||[];
d=this[p++];
)if(j=la(d),e=1===d.nodeType&&" "+ka(j)+" "){
for(g=0;
f=c[g++];
)for(;
-1<e.indexOf(" "+f+" ");
)e=e.replace(" "+f+" "," ");
e=ka(e);
j!==e&&d.setAttribute("class",e)
}return this
},toggleClass:function(b,c){
var d=typeof b;
return"boolean"==typeof c&&"string"===d?c?this.addClass(b):this.removeClass(b):l.isFunction(b)?this.each(function(d){
l(this).toggleClass(b.call(this,d,la(this),c),
c)
}):this.each(function(){
var c,e,j,f;
if("string"===d){
e=0;
j=l(this);
for(f=b.match(S)||[];
c=f[e++];
)j.hasClass(c)?j.removeClass(c):j.addClass(c)
}else void 0!==b&&"boolean"!==d||(c=la(this),c&&B.set(this,"__className__",c),this.setAttribute&&this.setAttribute("class",c||!1===b?"":B.get(this,"__className__")||""))
})
},hasClass:function(b){
var c,d=0;
for(b=" "+b+" ";
c=this[d++];
)if(1===c.nodeType&&-1<(" "+ka(la(c))+" ").indexOf(b))return!0;
return!1
}
});
var wd=/\r/g;
l.fn.extend({
val:function(b){
var c,d,
e,j=this[0];
if(arguments.length)return e=l.isFunction(b),this.each(function(d){
var j;
1===this.nodeType&&(j=e?b.call(this,d,l(this).val()):b,null==j?j="":"number"==typeof j?j+="":Array.isArray(j)&&(j=l.map(j,function(b){
return null==b?"":b+""
})),c=l.valHooks[this.type]||l.valHooks[this.nodeName.toLowerCase()],c&&"set"in c&&void 0!==c.set(this,j,"value")||(this.value=j))
});
if(j)return c=l.valHooks[j.type]||l.valHooks[j.nodeName.toLowerCase()],c&&"get"in c&&void 0!==(d=c.get(j,"value"))?d:(d=j.value,
"string"==typeof d?d.replace(wd,""):null==d?"":d)
}
});
l.extend({
valHooks:{
option:{
get:function(b){
var c=l.find.attr(b,"value");
return null!=c?c:ka(l.text(b))
}
},select:{
get:function(b){
var c,d,e=b.options,j=b.selectedIndex,g="select-one"===b.type,p=g?null:[],q=g?j+1:e.length;
for(d=0>j?q:g?j:0;
d<q;
d++)if(c=e[d],(c.selected||d===j)&&!c.disabled&&(!c.parentNode.disabled||!f(c.parentNode,"optgroup"))){
if(b=l(c).val(),g)return b;
p.push(b)
}return p
},set:function(b,c){
for(var d,e,j=b.options,f=l.makeArray(c),
g=j.length;
g--;
)e=j[g],(e.selected=-1<l.inArray(l.valHooks.option.get(e),f))&&(d=!0);
return d||(b.selectedIndex=-1),f
}
}
}
});
l.each(["radio","checkbox"],function(){
l.valHooks[this]={
set:function(b,c){
if(Array.isArray(c))return b.checked=-1<l.inArray(l(b).val(),c)
}
};
I.checkOn||(l.valHooks[this].get=function(b){
return null===b.getAttribute("value")?"on":b.value
})
});
var tc=/^(?:focusinfocus|focusoutblur)$/;
l.extend(l.event,{
trigger:function(c,d,e,j){
var f,g,p,q,m,n,r,s=[e||z],u=Qa.call(c,"type")?c.type:
c;
f=Qa.call(c,"namespace")?c.namespace.split("."):[];
if(g=p=e=e||z,3!==e.nodeType&&8!==e.nodeType&&!tc.test(u+l.event.triggered)&&(-1<u.indexOf(".")&&(f=u.split("."),u=f.shift(),f.sort()),m=0>u.indexOf(":")&&"on"+u,c=c[l.expando]?c:new l.Event(u,"object"==typeof c&&c),c.isTrigger=j?2:3,c.namespace=f.join("."),c.rnamespace=c.namespace?RegExp("(^|\\.)"+f.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,c.result=void 0,c.target||(c.target=e),d=null==d?[c]:l.makeArray(d,[c]),r=l.event.special[u]||{

},j||!r.trigger||
!1!==r.trigger.apply(e,d))){
if(!j&&!r.noBubble&&!l.isWindow(e)){
q=r.delegateType||u;
for(tc.test(q+u)||(g=g.parentNode);
g;
g=g.parentNode)s.push(g),p=g;
p===(e.ownerDocument||z)&&s.push(p.defaultView||p.parentWindow||b)
}for(f=0;
(g=s[f++])&&!c.isPropagationStopped();
)c.type=1<f?q:r.bindType||u,(n=(B.get(g,"events")||{

})[c.type]&&B.get(g,"handle"))&&n.apply(g,d),(n=m&&g[m])&&n.apply&&$a(g)&&(c.result=n.apply(g,d),!1===c.result&&c.preventDefault());
return c.type=u,j||c.isDefaultPrevented()||r._default&&
!1!==r._default.apply(s.pop(),d)||!$a(e)||m&&l.isFunction(e[u])&&!l.isWindow(e)&&(p=e[m],p&&(e[m]=null),l.event.triggered=u,e[u](),l.event.triggered=void 0,p&&(e[m]=p)),c.result
}
},simulate:function(b,c,d){
b=l.extend(new l.Event,d,{
type:b,isSimulated:!0
});
l.event.trigger(b,null,c)
}
});
l.fn.extend({
trigger:function(b,c){
return this.each(function(){
l.event.trigger(b,c,this)
})
},triggerHandler:function(b,c){
var d=this[0];
if(d)return l.event.trigger(b,c,d,!0)
}
});
l.each("blur focus focusin focusout resize scroll click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup contextmenu".split(" "),
function(b,c){
l.fn[c]=function(b,d){
return 0<arguments.length?this.on(c,null,b,d):this.trigger(c)
}
});
l.fn.extend({
hover:function(b,c){
return this.mouseenter(b).mouseleave(c||b)
}
});
I.focusin="onfocusin"in b;
I.focusin||l.each({
focus:"focusin",blur:"focusout"
},function(b,c){
var d=function(b){
l.event.simulate(c,b.target,l.event.fix(b))
};
l.event.special[c]={
setup:function(){
var e=this.ownerDocument||this,j=B.access(e,c);
j||e.addEventListener(b,d,!0);
B.access(e,c,(j||0)+1)
},teardown:function(){
var e=this.ownerDocument||
this,j=B.access(e,c)-1;
j?B.access(e,c,j):(e.removeEventListener(b,d,!0),B.remove(e,c))
}
}
});
var Ja=b.location,uc=l.now(),wb=/\?/;
l.parseXML=function(c){
var d;
if(!c||"string"!=typeof c)return null;
try{
d=(new b.DOMParser).parseFromString(c,"text/xml")
}catch(e){
d=void 0
}return d&&!d.getElementsByTagName("parsererror").length||l.error("Invalid XML: "+c),d
};
var Lc=/\[\]$/,vc=/\r?\n/g,xd=/^(?:submit|button|image|reset|file)$/i,yd=/^(?:input|select|textarea|keygen)/i;
l.param=function(b,c){
var d,e=[],j=function(b,
c){
var d=l.isFunction(c)?c():c;
e[e.length]=encodeURIComponent(b)+"="+encodeURIComponent(null==d?"":d)
};
if(Array.isArray(b)||b.jquery&&!l.isPlainObject(b))l.each(b,function(){
j(this.name,this.value)
});
else for(d in b)hb(d,b[d],c,j);
return e.join("&")
};
l.fn.extend({
serialize:function(){
return l.param(this.serializeArray())
},serializeArray:function(){
return this.map(function(){
var b=l.prop(this,"elements");
return b?l.makeArray(b):this
}).filter(function(){
var b=this.type;
return this.name&&!l(this).is(":disabled")&&
yd.test(this.nodeName)&&!xd.test(b)&&(this.checked||!kc.test(b))
}).map(function(b,c){
var d=l(this).val();
return null==d?null:Array.isArray(d)?l.map(d,function(b){
return{
name:c.name,value:b.replace(vc,"\r\n")
}
}):{
name:c.name,value:d.replace(vc,"\r\n")
}
}).get()
}
});
var zd=/%20/g,Ad=/#.*$/,Bd=/([?&])_=[^&]*/,Cd=/^(.*?):[ \t]*([^\r\n]*)$/gm,Dd=/^(?:GET|HEAD)$/,Ed=/^\/\//,wc={

},ib={

},xc="*/".concat("*"),xb=z.createElement("a");
xb.href=Ja.href;
l.extend({
active:0,lastModified:{

},etag:{

},ajaxSettings:{
url:Ja.href,
type:"GET",isLocal:/^(?:about|app|app-storage|.+-extension|file|res|widget):$/.test(Ja.protocol),global:!0,processData:!0,async:!0,contentType:"application/x-www-form-urlencoded;
 charset=UTF-8",accepts:{
"*":xc,text:"text/plain",html:"text/html",xml:"application/xml, text/xml",json:"application/json, text/javascript"
},contents:{
xml:/\bxml\b/,html:/\bhtml/,json:/\bjson\b/
},responseFields:{
xml:"responseXML",text:"responseText",json:"responseJSON"
},converters:{
"* text":String,"text html":!0,"text json":JSON.parse,
"text xml":l.parseXML
},flatOptions:{
url:!0,context:!0
}
},ajaxSetup:function(b,c){
return c?jb(jb(b,l.ajaxSettings),c):jb(l.ajaxSettings,b)
},ajaxPrefilter:Qb(wc),ajaxTransport:Qb(ib),ajax:function(c,d){
function e(c,d,p,m){
var s,u,x,D,G=d;
if(!n){
n=!0;
q&&b.clearTimeout(q);
j=void 0;
g=m||"";
J.readyState=0<c?4:0;
m=200<=c&&300>c||304===c;
if(p){
x=t;
for(var ta=J,z,E,F,C,M=x.contents,I=x.dataTypes;
"*"===I[0];
)I.shift(),void 0===z&&(z=x.mimeType||ta.getResponseHeader("Content-Type"));
if(z)for(E in M)if(M[E]&&
M[E].test(z)){
I.unshift(E);
break
}if(I[0]in p)F=I[0];
else{
for(E in p){
if(!I[0]||x.converters[E+" "+I[0]]){
F=E;
break
}C||(C=E)
}F=F||C
}x=p=F?(F!==I[0]&&I.unshift(F),p[F]):void 0
}var L;
a:{
p=t;
z=x;
E=J;
F=m;
var Q,N,O;
x={

};
ta=p.dataTypes.slice();
if(ta[1])for(Q in p.converters)x[Q.toLowerCase()]=p.converters[Q];
for(C=ta.shift();
C;
)if(p.responseFields[C]&&(E[p.responseFields[C]]=z),!O&&F&&p.dataFilter&&(z=p.dataFilter(z,p.dataType)),O=C,C=ta.shift())if("*"===C)C=O;
else if("*"!==O&&O!==C){
if(Q=x[O+" "+C]||x["* "+
C],!Q)for(L in x)if(N=L.split(" "),N[1]===C&&(Q=x[O+" "+N[0]]||x["* "+N[0]])){
!0===Q?Q=x[L]:!0!==x[L]&&(C=N[0],ta.unshift(N[1]));
break
}if(!0!==Q)if(Q&&p["throws"])z=Q(z);
else try{
z=Q(z)
}catch(P){
L={
state:"parsererror",error:Q?P:"No conversion from "+O+" to "+C
};
break a
}
}L={
state:"success",data:z
}
}x=L;
m?(t.ifModified&&(D=J.getResponseHeader("Last-Modified"),D&&(l.lastModified[f]=D),D=J.getResponseHeader("etag"),D&&(l.etag[f]=D)),204===c||"HEAD"===t.type?G="nocontent":304===c?G="notmodified":(G=x.state,
s=x.data,u=x.error,m=!u)):(u=G,!c&&G||(G="error",0>c&&(c=0)));
J.status=c;
J.statusText=(d||G)+"";
m?B.resolveWith(y,[s,G,J]):B.rejectWith(y,[J,G,u]);
J.statusCode(H);
H=void 0;
r&&A.trigger(m?"ajaxSuccess":"ajaxError",[J,t,m?s:u]);
K.fireWith(y,[J,G]);
r&&(A.trigger("ajaxComplete",[J,t]),--l.active||l.event.trigger("ajaxStop"))
}
}"object"==typeof c&&(d=c,c=void 0);
d=d||{

};
var j,f,g,p,q,m,n,r,s,u,t=l.ajaxSetup({

},d),y=t.context||t,A=t.context&&(y.nodeType||y.jquery)?l(y):l.event,B=l.Deferred(),K=l.Callbacks("once memory"),
H=t.statusCode||{

},E={

},F={

},C="canceled",J={
readyState:0,getResponseHeader:function(b){
var c;
if(n){
if(!p)for(p={

};
c=Cd.exec(g);
)p[c[1].toLowerCase()]=c[2];
c=p[b.toLowerCase()]
}return null==c?null:c
},getAllResponseHeaders:function(){
return n?g:null
},setRequestHeader:function(b,c){
return null==n&&(b=F[b.toLowerCase()]=F[b.toLowerCase()]||b,E[b]=c),this
},overrideMimeType:function(b){
return null==n&&(t.mimeType=b),this
},statusCode:function(b){
var c;
if(b)if(n)J.always(b[J.status]);
else for(c in b)H[c]=
[H[c],b[c]];
return this
},abort:function(b){
b=b||C;
return j&&j.abort(b),e(0,b),this
}
};
if(B.promise(J),t.url=((c||t.url||Ja.href)+"").replace(Ed,Ja.protocol+"//"),t.type=d.method||d.type||t.method||t.type,t.dataTypes=(t.dataType||"*").toLowerCase().match(S)||[""],null==t.crossDomain){
m=z.createElement("a");
try{
m.href=t.url,m.href=m.href,t.crossDomain=xb.protocol+"//"+xb.host!=m.protocol+"//"+m.host
}catch(I){
t.crossDomain=!0
}
}if(t.data&&t.processData&&"string"!=typeof t.data&&(t.data=l.param(t.data,
t.traditional)),Rb(wc,t,d,J),n)return J;
(r=l.event&&t.global)&&0===l.active++&&l.event.trigger("ajaxStart");
t.type=t.type.toUpperCase();
t.hasContent=!Dd.test(t.type);
f=t.url.replace(Ad,"");
t.hasContent?t.data&&t.processData&&0===(t.contentType||"").indexOf("application/x-www-form-urlencoded")&&(t.data=t.data.replace(zd,"+")):(u=t.url.slice(f.length),t.data&&(f+=(wb.test(f)?"&":"?")+t.data,delete t.data),!1===t.cache&&(f=f.replace(Bd,"$1"),u=(wb.test(f)?"&":"?")+"_="+uc++ +u),t.url=f+u);
t.ifModified&&
(l.lastModified[f]&&J.setRequestHeader("If-Modified-Since",l.lastModified[f]),l.etag[f]&&J.setRequestHeader("If-None-Match",l.etag[f]));
(t.data&&t.hasContent&&!1!==t.contentType||d.contentType)&&J.setRequestHeader("Content-Type",t.contentType);
J.setRequestHeader("Accept",t.dataTypes[0]&&t.accepts[t.dataTypes[0]]?t.accepts[t.dataTypes[0]]+("*"!==t.dataTypes[0]?", "+xc+";
 q=0.01":""):t.accepts["*"]);
for(s in t.headers)J.setRequestHeader(s,t.headers[s]);
if(t.beforeSend&&(!1===t.beforeSend.call(y,J,t)||
n))return J.abort();
if(C="abort",K.add(t.complete),J.done(t.success),J.fail(t.error),j=Rb(ib,t,d,J)){
if(J.readyState=1,r&&A.trigger("ajaxSend",[J,t]),n)return J;
t.async&&0<t.timeout&&(q=b.setTimeout(function(){
J.abort("timeout")
},t.timeout));
try{
n=!1,j.send(E,e)
}catch(M){
if(n)throw M;
e(-1,M)
}
}else e(-1,"No Transport");
return J
},getJSON:function(b,c,d){
return l.get(b,c,d,"json")
},getScript:function(b,c){
return l.get(b,void 0,c,"script")
}
});
l.each(["get","post"],function(b,c){
l[c]=function(b,d,e,j){
return l.isFunction(d)&&
(j=j||e,e=d,d=void 0),l.ajax(l.extend({
url:b,type:c,dataType:j,data:d,success:e
},l.isPlainObject(b)&&b))
}
});
l._evalUrl=function(b){
return l.ajax({
url:b,type:"GET",dataType:"script",cache:!0,async:!1,global:!1,"throws":!0
})
};
l.fn.extend({
wrapAll:function(b){
var c;
return this[0]&&(l.isFunction(b)&&(b=b.call(this[0])),c=l(b,this[0].ownerDocument).eq(0).clone(!0),this[0].parentNode&&c.insertBefore(this[0]),c.map(function(){
for(var b=this;
b.firstElementChild;
)b=b.firstElementChild;
return b
}).append(this)),
this
},wrapInner:function(b){
return l.isFunction(b)?this.each(function(c){
l(this).wrapInner(b.call(this,c))
}):this.each(function(){
var c=l(this),d=c.contents();
d.length?d.wrapAll(b):c.append(b)
})
},wrap:function(b){
var c=l.isFunction(b);
return this.each(function(d){
l(this).wrapAll(c?b.call(this,d):b)
})
},unwrap:function(b){
return this.parent(b).not("body").each(function(){
l(this).replaceWith(this.childNodes)
}),this
}
});
l.expr.pseudos.hidden=function(b){
return!l.expr.pseudos.visible(b)
};
l.expr.pseudos.visible=
function(b){
return!(!b.offsetWidth&&!b.offsetHeight&&!b.getClientRects().length)
};
l.ajaxSettings.xhr=function(){
try{
return new b.XMLHttpRequest
}catch(c){

}
};
var Fd={
"0":200,1223:204
},Ka=l.ajaxSettings.xhr();
I.cors=!!Ka&&"withCredentials"in Ka;
I.ajax=Ka=!!Ka;
l.ajaxTransport(function(c){
var d,e;
if(I.cors||Ka&&!c.crossDomain)return{
send:function(j,f){
var g,p=c.xhr();
if(p.open(c.type,c.url,c.async,c.username,c.password),c.xhrFields)for(g in c.xhrFields)p[g]=c.xhrFields[g];
c.mimeType&&p.overrideMimeType&&
p.overrideMimeType(c.mimeType);
c.crossDomain||j["X-Requested-With"]||(j["X-Requested-With"]="XMLHttpRequest");
for(g in j)p.setRequestHeader(g,j[g]);
d=function(b){
return function(){
d&&(d=e=p.onload=p.onerror=p.onabort=p.onreadystatechange=null,"abort"===b?p.abort():"error"===b?"number"!=typeof p.status?f(0,"error"):f(p.status,p.statusText):f(Fd[p.status]||p.status,p.statusText,"text"!==(p.responseType||"text")||"string"!=typeof p.responseText?{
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
l.ajaxPrefilter(function(b){
b.crossDomain&&(b.contents.script=!1)
});
l.ajaxSetup({
accepts:{
script:"text/javascript, application/javascript, application/ecmascript, application/x-ecmascript"
},contents:{
script:/\b(?:java|ecma)script\b/
},converters:{
"text script":function(b){
return l.globalEval(b),
b
}
}
});
l.ajaxPrefilter("script",function(b){
void 0===b.cache&&(b.cache=!1);
b.crossDomain&&(b.type="GET")
});
l.ajaxTransport("script",function(b){
if(b.crossDomain){
var c,d;
return{
send:function(e,j){
c=l("<script>").prop({
charset:b.scriptCharset,src:b.url
}).on("load error",d=function(b){
c.remove();
d=null;
b&&j("error"===b.type?404:200,b.type)
});
z.head.appendChild(c[0])
},abort:function(){
d&&d()
}
}
}
});
var yc=[],yb=/(=)\?(?=&|$)|\?\?/;
l.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var b=yc.pop()||l.expando+
"_"+uc++;
return this[b]=!0,b
}
});
l.ajaxPrefilter("json jsonp",function(c,d,e){
var j,f,g,p=!1!==c.jsonp&&(yb.test(c.url)?"url":"string"==typeof c.data&&0===(c.contentType||"").indexOf("application/x-www-form-urlencoded")&&yb.test(c.data)&&"data");
if(p||"jsonp"===c.dataTypes[0])return j=c.jsonpCallback=l.isFunction(c.jsonpCallback)?c.jsonpCallback():c.jsonpCallback,p?c[p]=c[p].replace(yb,"$1"+j):!1!==c.jsonp&&(c.url+=(wb.test(c.url)?"&":"?")+c.jsonp+"="+j),c.converters["script json"]=function(){
return g||
l.error(j+" was not called"),g[0]
},c.dataTypes[0]="json",f=b[j],b[j]=function(){
g=arguments
},e.always(function(){
void 0===f?l(b).removeProp(j):b[j]=f;
c[j]&&(c.jsonpCallback=d.jsonpCallback,yc.push(j));
g&&l.isFunction(f)&&f(g[0]);
g=f=void 0
}),"script"
});
var Gd=I,zc,Ac=z.implementation.createHTMLDocument("").body;
zc=(Ac.innerHTML="<form></form><form></form>",2===Ac.childNodes.length);
Gd.createHTMLDocument=zc;
l.parseHTML=function(b,c,d){
if("string"!=typeof b)return[];
"boolean"==typeof c&&(d=c,c=!1);

var e,j,f;
return c||(I.createHTMLDocument?(c=z.implementation.createHTMLDocument(""),e=c.createElement("base"),e.href=z.location.href,c.head.appendChild(e)):c=z),j=gc.exec(b),f=!d&&[],j?[c.createElement(j[1])]:(j=C([b],c,f),f&&f.length&&l(f).remove(),l.merge([],j.childNodes))
};
l.fn.load=function(b,c,d){
var e,j,f,g=this,p=b.indexOf(" ");
return-1<p&&(e=ka(b.slice(p)),b=b.slice(0,p)),l.isFunction(c)?(d=c,c=void 0):c&&"object"==typeof c&&(j="POST"),0<g.length&&l.ajax({
url:b,type:j||"GET",dataType:"html",
data:c
}).done(function(b){
f=arguments;
g.html(e?l("<div>").append(l.parseHTML(b)).find(e):b)
}).always(d&&function(b,c){
g.each(function(){
d.apply(this,f||[b.responseText,c,b])
})
}),this
};
l.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
l.fn[c]=function(b){
return this.on(c,b)
}
});
l.expr.pseudos.animated=function(b){
return l.grep(l.timers,function(c){
return b===c.elem
}).length
};
l.offset={
setOffset:function(b,c,d){
var e,j,f,g,p,m,q=l.css(b,"position"),n=l(b),
r={

};
"static"===q&&(b.style.position="relative");
p=n.offset();
f=l.css(b,"top");
m=l.css(b,"left");
("absolute"===q||"fixed"===q)&&-1<(f+m).indexOf("auto")?(e=n.position(),g=e.top,j=e.left):(g=parseFloat(f)||0,j=parseFloat(m)||0);
l.isFunction(c)&&(c=c.call(b,d,l.extend({

},p)));
null!=c.top&&(r.top=c.top-p.top+g);
null!=c.left&&(r.left=c.left-p.left+j);
"using"in c?c.using.call(b,r):n.css(r)
}
};
l.fn.extend({
offset:function(b){
if(arguments.length)return void 0===b?this:this.each(function(c){
l.offset.setOffset(this,
b,c)
});
var c,d,e,j,f=this[0];
if(f)return f.getClientRects().length?(e=f.getBoundingClientRect(),c=f.ownerDocument,d=c.documentElement,j=c.defaultView,{
top:e.top+j.pageYOffset-d.clientTop,left:e.left+j.pageXOffset-d.clientLeft
}):{
top:0,left:0
}
},position:function(){
if(this[0]){
var b,c,d=this[0],e={
top:0,left:0
};
return"fixed"===l.css(d,"position")?c=d.getBoundingClientRect():(b=this.offsetParent(),c=this.offset(),f(b[0],"html")||(e=b.offset()),e={
top:e.top+l.css(b[0],"borderTopWidth",!0),left:e.left+
l.css(b[0],"borderLeftWidth",!0)
}),{
top:c.top-e.top-l.css(d,"marginTop",!0),left:c.left-e.left-l.css(d,"marginLeft",!0)
}
}
},offsetParent:function(){
return this.map(function(){
for(var b=this.offsetParent;
b&&"static"===l.css(b,"position");
)b=b.offsetParent;
return b||cb
})
}
});
l.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,c){
var d="pageYOffset"===c;
l.fn[b]=function(e){
return da(this,function(b,e,j){
var f;
return l.isWindow(b)?f=b:9===b.nodeType&&(f=b.defaultView),void 0===j?f?f[c]:
b[e]:void(f?f.scrollTo(d?f.pageXOffset:j,d?j:f.pageYOffset):b[e]=j)
},b,e,arguments.length)
}
});
l.each(["top","left"],function(b,c){
l.cssHooks[c]=Hb(I.pixelPosition,function(b,d){
if(d)return d=Ea(b,c),fb.test(d)?l(b).position()[c]+"px":d
})
});
l.each({
Height:"height",Width:"width"
},function(b,c){
l.each({
padding:"inner"+b,content:c,"":"outer"+b
},function(d,e){
l.fn[e]=function(j,f){
var g=arguments.length&&(d||"boolean"!=typeof j),p=d||(!0===j||!0===f?"margin":"border");
return da(this,function(c,d,j){
var f;

return l.isWindow(c)?0===e.indexOf("outer")?c["inner"+b]:c.document.documentElement["client"+b]:9===c.nodeType?(f=c.documentElement,Math.max(c.body["scroll"+b],f["scroll"+b],c.body["offset"+b],f["offset"+b],f["client"+b])):void 0===j?l.css(c,d,p):l.style(c,d,j,p)
},c,g?j:void 0,g)
}
})
});
l.fn.extend({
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
l.holdReady=function(b){
b?l.readyWait++:l.ready(!0)
};
l.isArray=Array.isArray;
l.parseJSON=JSON.parse;
l.nodeName=f;
"function"==typeof define&&define.amd&&define("jquery",[],function(){
return l
});
var Hd=b.jQuery,Id=b.$;
return l.noConflict=function(c){
return b.$===l&&(b.$=Id),c&&b.jQuery===l&&(b.jQuery=Hd),l
},c||(b.jQuery=b.$=l),l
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
d.ctx||m();
if("undefined"!==typeof b&&0<=b&&1>=b){
d._volume=b;
if(d._muted)return d;

d.usingWebAudio&&d.masterGain.gain.setValueAtTime(b,c.ctx.currentTime);
for(var e=0;
e<d._howls.length;
e++)if(!d._howls[e]._webAudio)for(var f=d._howls[e]._getSoundIds(),g=0;
g<f.length;
g++){
var n=d._howls[e]._soundById(f[g]);
n&&n._node&&(n._node.volume=n._volume*b)
}return d
}return d._volume
},mute:function(b){
var d=this||c;
d.ctx||m();
d._muted=b;
d.usingWebAudio&&d.masterGain.gain.setValueAtTime(b?0:d._volume,c.ctx.currentTime);
for(var e=0;
e<d._howls.length;
e++)if(!d._howls[e]._webAudio)for(var f=d._howls[e]._getSoundIds(),
g=0;
g<f.length;
g++){
var n=d._howls[e]._soundById(f[g]);
n&&n._node&&(n._node.muted=b?!0:n._muted)
}return d
},unload:function(){
for(var b=this||c,d=b._howls.length-1;
0<=d;
d--)b._howls[d].unload();
b.usingWebAudio&&b.ctx&&"undefined"!==typeof b.ctx.close&&(b.ctx.close(),b.ctx=null,m());
return b
},codecs:function(b){
return(this||c)._codecs[b.replace(/^x-/,"")]
},_setup:function(){
var b=this||c;
b.state=b.ctx?b.ctx.state||"running":"running";
b._autoSuspend();
if(!b.usingWebAudio)if("undefined"!==typeof Audio)try{
var d=
new Audio;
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
").replace(/^no$/,""),g=b._navigator&&b._navigator.userAgent.match(/OPR\/([0-6].)/g),g=g&&33>parseInt(g[0].split("/")[1],
10);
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
_enableMobileAudio:function(){
var b=this||c,d=/iPhone|iPad|iPod|Android|BlackBerry|BB10|Silk|Mobi/i.test(b._navigator&&b._navigator.userAgent),e=!!("ontouchend"in window||b._navigator&&0<b._navigator.maxTouchPoints||b._navigator&&0<b._navigator.msMaxTouchPoints);
if(!b._mobileEnabled&&b.ctx&&(d||e)){
b._mobileEnabled=!1;
!b._mobileUnloaded&&44100!==b.ctx.sampleRate&&(b._mobileUnloaded=!0,b.unload());
b._scratchBuffer=b.ctx.createBuffer(1,1,22050);
var f=function(){
c._autoResume();
var d=b.ctx.createBufferSource();

d.buffer=b._scratchBuffer;
d.connect(b.ctx.destination);
"undefined"===typeof d.start?d.noteOn(0):d.start(0);
"function"===typeof b.ctx.resume&&b.ctx.resume();
d.onended=function(){
d.disconnect(0);
b._mobileEnabled=!0;
b.mobileAutoEnable=!1;
document.removeEventListener("touchstart",f,!0);
document.removeEventListener("touchend",f,!0)
}
};
document.addEventListener("touchstart",f,!0);
document.addEventListener("touchend",f,!0);
return b
}
},_autoSuspend:function(){
var b=this;
if(b.autoSuspend&&b.ctx&&"undefined"!==
typeof b.ctx.suspend&&c.usingWebAudio){
for(var d=0;
d<b._howls.length;
d++)if(b._howls[d]._webAudio)for(var e=0;
e<b._howls[d]._sounds.length;
e++)if(!b._howls[d]._sounds[e]._paused)return b;
b._suspendTimer&&clearTimeout(b._suspendTimer);
b._suspendTimer=setTimeout(function(){
b.autoSuspend&&(b._suspendTimer=null,b.state="suspending",b.ctx.suspend().then(function(){
b.state="suspended";
b._resumeAfterSuspend&&(delete b._resumeAfterSuspend,b._autoResume())
}))
},3E4);
return b
}
},_autoResume:function(){
var b=
this;
if(b.ctx&&"undefined"!==typeof b.ctx.resume&&c.usingWebAudio)return"running"===b.state&&b._suspendTimer?(clearTimeout(b._suspendTimer),b._suspendTimer=null):"suspended"===b.state?(b.ctx.resume().then(function(){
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
d._preload="boolean"===typeof b.preload?b.preload:!0;
d._rate=b.rate||1;
d._sprite=b.sprite||{

};
d._src="string"!==typeof b.src?b.src:[b.src];
d._volume=void 0!==b.volume?b.volume:1;
d._xhrWithCredentials=b.xhrWithCredentials||!1;
d._duration=0;
d._state="unloaded";
d._sounds=[];
d._endTimers=
{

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
d._onseek=b.onseek?
[{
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
}m||console.warn('No file extension was found. Consider using the "format" property or specify an extension.');
if(m&&c.codecs(m)){
b=this._src[d];
break
}
}if(b){
this._src=b;
this._state="loading";
"https:"===window.location.protocol&&"http:"===b.slice(0,5)&&(this._html5=
!0,this._webAudio=!1);
new e(this);
if(this._webAudio){
var s=this,u=s._src;
if(f[u])s._duration=f[u].duration,n(s);
else if(/^data:[^;
]+;
base64,/.test(u)){
b=atob(u.split(",")[1]);
d=new Uint8Array(b.length);
for(m=0;
m<b.length;
++m)d[m]=b.charCodeAt(m);
g(d.buffer,s)
}else{
var t=new XMLHttpRequest;
t.open("GET",u,!0);
t.withCredentials=s._xhrWithCredentials;
t.responseType="arraybuffer";
t.onload=function(){
var b=(t.status+"")[0];
"0"!==b&&"2"!==b&&"3"!==b?s._emit("loaderror",null,"Failed loading audio file with status: "+
t.status+"."):g(t.response,s)
};
t.onerror=function(){
s._webAudio&&(s._html5=!0,s._webAudio=!1,s._sounds=[],delete f[u],s.load())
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
},play:function(b,d){
var e=this,f=null;
if("number"===typeof b)f=b,b=null;
else{
if("string"===typeof b&&"loaded"===e._state&&!e._sprite[b])return null;
if("undefined"===typeof b){
b="__default";
for(var g=0,m=0;
m<e._sounds.length;
m++)e._sounds[m]._paused&&
!e._sounds[m]._ended&&(g++,f=e._sounds[m]._id);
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
event:"play",action:function(){
e.play(y)
}
});
return y
}if(f&&!n._paused)return d||e._loadQueue("play"),n._id;
e._webAudio&&c._autoResume();
var K=Math.max(0,0<n._seek?n._seek:e._sprite[b][0]/1E3),C=Math.max(0,(e._sprite[b][0]+e._sprite[b][1])/1E3-K),ea=1E3*C/Math.abs(n._rate);

n._paused=!1;
n._ended=!1;
n._sprite=b;
n._seek=K;
n._start=e._sprite[b][0]/1E3;
n._stop=(e._sprite[b][0]+e._sprite[b][1])/1E3;
n._loop=!(!n._loop&&!e._sprite[b][2]);
var E=n._node;
if(e._webAudio)f=function(){
e._refreshBuffer(n);
E.gain.setValueAtTime(n._muted||e._muted?0:n._volume,c.ctx.currentTime);
n._playStart=c.ctx.currentTime;
"undefined"===typeof E.bufferSource.start?n._loop?E.bufferSource.noteGrainOn(0,K,86400):E.bufferSource.noteGrainOn(0,K,C):n._loop?E.bufferSource.start(0,K,86400):E.bufferSource.start(0,
K,C);
Infinity!==ea&&(e._endTimers[n._id]=setTimeout(e._ended.bind(e,n),ea));
d||setTimeout(function(){
e._emit("play",n._id)
},0)
},"running"===c.state?f():(e.once("resume",f),e._clearTimer(n._id));
else{
var Da=function(){
E.currentTime=K;
E.muted=n._muted||e._muted||c._muted||E.muted;
E.volume=n._volume*c.volume();
E.playbackRate=n._rate;
try{
var f=E.play();
if("undefined"!==typeof Promise&&f instanceof Promise){
e._playLock=!0;
var g=function(){
e._playLock=!1;
d||e._emit("play",n._id)
};
f.then(g,g)
}else d||e._emit("play",
n._id);
E.playbackRate=n._rate;
E.paused?e._emit("playerror",n._id,"Playback was unable to start. This is most commonly an issue on mobile devices where playback was not within a user interaction."):"__default"!==b||n._loop?e._endTimers[n._id]=setTimeout(e._ended.bind(e,n),ea):(e._endTimers[n._id]=function(){
e._ended(n);
E.removeEventListener("ended",e._endTimers[n._id],!1)
},E.addEventListener("ended",e._endTimers[n._id],!1))
}catch(m){
e._emit("playerror",n._id,m)
}
},f=window&&window.ejecta||!E.readyState&&
c._navigator.isCocoonJS;
if(3<=E.readyState||f)Da();
else{
var ua=function(){
Da();
E.removeEventListener(c._canPlayEvent,ua,!1)
};
E.addEventListener(c._canPlayEvent,ua,!1);
e._clearTimer(n._id)
}
}return n._id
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
if(g&&!g._paused&&(g._seek=d.seek(e[f]),g._rateSeek=0,g._paused=!0,d._stopFade(e[f]),
g._node))if(d._webAudio){
if(!g._node.bufferSource)continue;
"undefined"===typeof g._node.bufferSource.stop?g._node.bufferSource.noteOff(0):g._node.bufferSource.stop(0);
d._cleanBuffer(g._node)
}else(!isNaN(g._node.duration)||Infinity===g._node.duration)&&g._node.pause();
c||d._emit("pause",g?g._id:null)
}return d
},stop:function(b,c){
var d=this;
if("loaded"!==d._state)return d._queue.push({
event:"stop",action:function(){
d.stop(b)
}
}),d;
for(var e=d._getSoundIds(b),f=0;
f<e.length;
f++){
d._clearTimer(e[f]);
var g=
d._soundById(e[f]);
if(g){
g._seek=g._start||0;
g._rateSeek=0;
g._paused=!0;
g._ended=!0;
d._stopFade(e[f]);
if(g._node)if(d._webAudio)g._node.bufferSource&&("undefined"===typeof g._node.bufferSource.stop?g._node.bufferSource.noteOff(0):g._node.bufferSource.stop(0),d._cleanBuffer(g._node));
else if(!isNaN(g._node.duration)||Infinity===g._node.duration)g._node.currentTime=g._start||0,g._node.pause();
c||d._emit("stop",g._id)
}
}return d
},mute:function(b,d){
var e=this;
if("loaded"!==e._state)return e._queue.push({
event:"mute",
action:function(){
e.mute(b,d)
}
}),e;
if("undefined"===typeof d)if("boolean"===typeof b)e._muted=b;
else return e._muted;
for(var f=e._getSoundIds(d),g=0;
g<f.length;
g++){
var m=e._soundById(f[g]);
m&&(m._muted=b,m._interval&&e._stopFade(m._id),e._webAudio&&m._node?m._node.gain.setValueAtTime(b?0:m._volume,c.ctx.currentTime):m._node&&(m._node.muted=c._muted?!0:b),e._emit("mute",m._id))
}return e
},volume:function(){
var b=this,d=arguments,e,f;
if(0===d.length)return b._volume;
1===d.length||2===d.length&&"undefined"===
typeof d[1]?0<=b._getSoundIds().indexOf(d[0])?f=parseInt(d[0],10):e=parseFloat(d[0]):2<=d.length&&(e=parseFloat(d[0]),f=parseInt(d[1],10));
var g;
if("undefined"!==typeof e&&0<=e&&1>=e){
if("loaded"!==b._state)return b._queue.push({
event:"volume",action:function(){
b.volume.apply(b,d)
}
}),b;
"undefined"===typeof f&&(b._volume=e);
f=b._getSoundIds(f);
for(var m=0;
m<f.length;
m++)if(g=b._soundById(f[m]))g._volume=e,d[2]||b._stopFade(f[m]),b._webAudio&&g._node&&!g._muted?g._node.gain.setValueAtTime(e,c.ctx.currentTime):
g._node&&!g._muted&&(g._node.volume=e*c.volume()),b._emit("volume",g._id)
}else return(g=f?b._soundById(f):b._sounds[0])?g._volume:0;
return b
},fade:function(b,d,e,f){
var g=this;
if("loaded"!==g._state)return g._queue.push({
event:"fade",action:function(){
g.fade(b,d,e,f)
}
}),g;
g.volume(b,f);
for(var m=g._getSoundIds(f),n=0;
n<m.length;
n++){
var y=g._soundById(m[n]);
if(y){
f||g._stopFade(m[n]);
if(g._webAudio&&!y._muted){
var K=c.ctx.currentTime,C=K+e/1E3;
y._volume=b;
y._node.gain.setValueAtTime(b,K);
y._node.gain.linearRampToValueAtTime(d,
C)
}g._startFadeInterval(y,b,d,e,m[n],"undefined"===typeof f)
}
}return g
},_startFadeInterval:function(b,c,d,e,f,g){
var m=this,n=c,K=d-c;
f=Math.abs(K/0.01);
f=Math.max(4,0<f?e/f:e);
var C=Date.now();
b._fadeTo=d;
b._interval=setInterval(function(){
var f=(Date.now()-C)/e;
C=Date.now();
n+=K*f;
n=Math.max(0,n);
n=Math.min(1,n);
n=Math.round(100*n)/100;
m._webAudio?b._volume=n:m.volume(n,b._id,!0);
g&&(m._volume=n);
if(d<c&&n<=d||d>c&&n>=d)clearInterval(b._interval),b._interval=null,b._fadeTo=null,m.volume(d,b._id),
m._emit("fade",b._id)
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
else 2===b.length&&(c=b[0],d=
parseInt(b[1],10));
d=this._getSoundIds(d);
for(var e=0;
e<d.length;
e++)if(b=this._soundById(d[e]))if(b._loop=c,this._webAudio&&b._node&&b._node.bufferSource&&(b._node.bufferSource.loop=c))b._node.bufferSource.loopStart=b._start||0,b._node.bufferSource.loopEnd=b._stop;
return this
},rate:function(){
var b=this,d=arguments,e,f;
0===d.length?f=b._sounds[0]._id:1===d.length?0<=b._getSoundIds().indexOf(d[0])?f=parseInt(d[0],10):e=parseFloat(d[0]):2===d.length&&(e=parseFloat(d[0]),f=parseInt(d[1],10));
var g;

if("number"===typeof e){
if("loaded"!==b._state)return b._queue.push({
event:"rate",action:function(){
b.rate.apply(b,d)
}
}),b;
"undefined"===typeof f&&(b._rate=e);
f=b._getSoundIds(f);
for(var m=0;
m<f.length;
m++)if(g=b._soundById(f[m])){
g._rateSeek=b.seek(f[m]);
g._playStart=b._webAudio?c.ctx.currentTime:g._playStart;
g._rate=e;
b._webAudio&&g._node&&g._node.bufferSource?g._node.bufferSource.playbackRate.setValueAtTime(e,c.ctx.currentTime):g._node&&(g._node.playbackRate=e);
var n=b.seek(f[m]),n=1E3*((b._sprite[g._sprite][0]+
b._sprite[g._sprite][1])/1E3-n)/Math.abs(g._rate);
if(b._endTimers[f[m]]||!g._paused)b._clearTimer(f[m]),b._endTimers[f[m]]=setTimeout(b._ended.bind(b,g),n);
b._emit("rate",g._id)
}
}else return(g=b._soundById(f))?g._rate:b._rate;
return b
},seek:function(){
var b=this,d=arguments,e,f;
0===d.length?f=b._sounds[0]._id:1===d.length?0<=b._getSoundIds().indexOf(d[0])?f=parseInt(d[0],10):b._sounds.length&&(f=b._sounds[0]._id,e=parseFloat(d[0])):2===d.length&&(e=parseFloat(d[0]),f=parseInt(d[1],10));
if("undefined"===
typeof f)return b;
if("loaded"!==b._state)return b._queue.push({
event:"seek",action:function(){
b.seek.apply(b,d)
}
}),b;
var g=b._soundById(f);
if(g)if("number"===typeof e&&0<=e){
var m=b.playing(f);
m&&b.pause(f,!0);
g._seek=e;
g._ended=!1;
b._clearTimer(f);
m&&b.play(f,!0);
!b._webAudio&&g._node&&(g._node.currentTime=e);
if(m&&!b._webAudio){
var n=function(){
b._playLock?setTimeout(n,0):b._emit("seek",f)
};
setTimeout(n,0)
}else b._emit("seek",f)
}else return b._webAudio?(e=b.playing(f)?c.ctx.currentTime-g._playStart:
0,g._seek+((g._rateSeek?g._rateSeek-g._seek:0)+e*Math.abs(g._rate))):g._node.currentTime;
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
b[d]._paused||this.stop(b[d]._id);

this._webAudio||(/MSIE |Trident\//.test(c._navigator&&c._navigator.userAgent)||(b[d]._node.src="data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA"),b[d]._node.removeEventListener("error",b[d]._errorFn,!1),b[d]._node.removeEventListener(c._canPlayEvent,b[d]._loadFn,!1));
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
},
once:function(b,c,d){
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
},_ended:function(b){
var d=b._sprite;
if(!this._webAudio&&b._node&&
!b._node.paused&&!b._node.ended&&b._node.currentTime<b._stop)return setTimeout(this._ended.bind(this,b),100),this;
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
}this._webAudio&&!d&&(b._paused=!0,b._ended=!0,b._seek=b._start||
0,b._rateSeek=0,this._clearTimer(b._id),this._cleanBuffer(b._node),c._autoSuspend());
!this._webAudio&&!d&&this.stop(b._id);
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
if("undefined"===
typeof b){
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
if(b._node.bufferSource.loop=b._loop)b._node.bufferSource.loopStart=b._start||0,b._node.bufferSource.loopEnd=b._stop;
b._node.bufferSource.playbackRate.setValueAtTime(b._rate,c.ctx.currentTime);
return this
},
_cleanBuffer:function(b){
if(c._scratchBuffer){
b.bufferSource.onended=null;
b.bufferSource.disconnect(0);
try{
b.bufferSource.buffer=c._scratchBuffer
}catch(d){

}
}b.bufferSource=null;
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
b._webAudio?(this._node="undefined"===typeof c.ctx.createGain?c.ctx.createGainNode():c.ctx.createGain(),this._node.gain.setValueAtTime(d,c.ctx.currentTime),this._node.paused=!0,this._node.connect(c.masterGain)):(this._node=new Audio,this._errorFn=this._errorListener.bind(this),this._node.addEventListener("error",this._errorFn,!1),this._loadFn=this._loadListener.bind(this),this._node.addEventListener(c._canPlayEvent,
this._loadFn,!1),this._node.src=b._src,this._node.preload="auto",this._node.volume=d*c.volume(),this._node.load());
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
this._parent._emit("loaderror",this._id,this._node.error?this._node.error.code:0);
this._node.removeEventListener("error",
this._errorFn,!1)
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
c.ctx.decodeAudioData(b,function(b){
b&&0<d._sounds.length&&(f[d._src]=b,n(d,b))
},function(){
d._emit("loaderror",null,"Decoding audio data failed.")
})
},
n=function(b,c){
c&&!b._duration&&(b._duration=c.duration);
0===Object.keys(b._sprite).length&&(b._sprite={
__default:[0,1E3*b._duration]
});
"loaded"!==b._state&&(b._state="loaded",b._emit("load"),b._loadQueue())
},m=function(){
try{
"undefined"!==typeof AudioContext?c.ctx=new AudioContext:"undefined"!==typeof webkitAudioContext?c.ctx=new webkitAudioContext:c.usingWebAudio=!1
}catch(b){
c.usingWebAudio=!1
}var d=/iP(hone|od|ad)/.test(c._navigator&&c._navigator.platform),e=c._navigator&&c._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
e=e?parseInt(e[1],10):null;
if(d&&e&&9>e&&(d=/safari/.test(c._navigator&&c._navigator.userAgent.toLowerCase()),c._navigator&&c._navigator.standalone&&!d||c._navigator&&!c._navigator.standalone&&!d))c.usingWebAudio=!1;
c.usingWebAudio&&(c.masterGain="undefined"===typeof c.ctx.createGain?c.ctx.createGainNode():c.ctx.createGain(),c.masterGain.gain.setValueAtTime(c._muted?0:1,c.ctx.currentTime),c.masterGain.connect(c.ctx.destination));
c._setup()
};
"function"===typeof define&&define.amd&&define([],function(){
return{
Howler:c,
Howl:d
}
});
"undefined"!==typeof exports&&(exports.Howler=c,exports.Howl=d);
"undefined"!==typeof window?(window.HowlerGlobal=b,window.Howler=c,window.Howl=d,window.Sound=e):"undefined"!==typeof global&&(global.HowlerGlobal=b,global.Howler=c,global.Howl=d,global.Sound=e)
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
HowlerGlobal.prototype.orientation=function(b,c,d,e,j,p){
if(!this.ctx||!this.ctx.listener)return this;
var q=this._orientation;
c="number"!==
typeof c?q[1]:c;
d="number"!==typeof d?q[2]:d;
e="number"!==typeof e?q[3]:e;
j="number"!==typeof j?q[4]:j;
p="number"!==typeof p?q[5]:p;
if("number"===typeof b)this._orientation=[b,c,d,e,j,p],"undefined"!==typeof this.ctx.listener.forwardX?(this.ctx.listener.forwardX.setTargetAtTime(b,Howler.ctx.currentTime,0.1),this.ctx.listener.forwardY.setTargetAtTime(c,Howler.ctx.currentTime,0.1),this.ctx.listener.forwardZ.setTargetAtTime(d,Howler.ctx.currentTime,0.1),this.ctx.listener.upX.setTargetAtTime(b,Howler.ctx.currentTime,
0.1),this.ctx.listener.upY.setTargetAtTime(c,Howler.ctx.currentTime,0.1),this.ctx.listener.upZ.setTargetAtTime(d,Howler.ctx.currentTime,0.1)):this.ctx.listener.setOrientation(b,c,d,e,j,p);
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
var m="undefined"===typeof Howler.ctx.createStereoPanner?"spatial":"stereo";
if("undefined"===typeof c)if("number"===typeof b)d._stereo=b,d._pos=[b,0,0];
else return d._stereo;
for(var j=d._getSoundIds(c),p=0;
p<j.length;
p++){
var q=d._soundById(j[p]);

if(q)if("number"===typeof b)q._stereo=b,q._pos=[b,0,0],q._node&&(q._pannerAttr.panningModel="equalpower",(!q._panner||!q._panner.pan)&&e(q,m),"spatial"===m?(q._panner.positionX.setValueAtTime(b,Howler.ctx.currentTime),q._panner.positionY.setValueAtTime(0,Howler.ctx.currentTime),q._panner.positionZ.setValueAtTime(0,Howler.ctx.currentTime)):q._panner.pan.setValueAtTime(b,Howler.ctx.currentTime)),d._emit("stereo",q._id);
else return q._stereo
}return d
};
Howl.prototype.pos=function(b,c,d,m){
var j=this;

if(!j._webAudio)return j;
if("loaded"!==j._state)return j._queue.push({
event:"pos",action:function(){
j.pos(b,c,d,m)
}
}),j;
c="number"!==typeof c?0:c;
d="number"!==typeof d?-0.5:d;
if("undefined"===typeof m)if("number"===typeof b)j._pos=[b,c,d];
else return j._pos;
for(var p=j._getSoundIds(m),q=0;
q<p.length;
q++){
var r=j._soundById(p[q]);
if(r)if("number"===typeof b)r._pos=[b,c,d],r._node&&((!r._panner||r._panner.pan)&&e(r,"spatial"),r._panner.positionX.setValueAtTime(b,Howler.ctx.currentTime),r._panner.positionY.setValueAtTime(c,
Howler.ctx.currentTime),r._panner.positionZ.setValueAtTime(d,Howler.ctx.currentTime)),j._emit("pos",r._id);
else return r._pos
}return j
};
Howl.prototype.orientation=function(b,c,d,m){
var j=this;
if(!j._webAudio)return j;
if("loaded"!==j._state)return j._queue.push({
event:"orientation",action:function(){
j.orientation(b,c,d,m)
}
}),j;
c="number"!==typeof c?j._orientation[1]:c;
d="number"!==typeof d?j._orientation[2]:d;
if("undefined"===typeof m)if("number"===typeof b)j._orientation=[b,c,d];
else return j._orientation;

for(var p=j._getSoundIds(m),q=0;
q<p.length;
q++){
var r=j._soundById(p[q]);
if(r)if("number"===typeof b)r._orientation=[b,c,d],r._node&&(r._panner||(r._pos||(r._pos=j._pos||[0,0,-0.5]),e(r,"spatial")),r._panner.orientationX.setValueAtTime(b,Howler.ctx.currentTime),r._panner.orientationY.setValueAtTime(c,Howler.ctx.currentTime),r._panner.orientationZ.setValueAtTime(d,Howler.ctx.currentTime)),j._emit("orientation",r._id);
else return r._orientation
}return j
};
Howl.prototype.pannerAttr=function(){
var b=arguments,
c,d;
if(!this._webAudio)return this;
if(0===b.length)return this._pannerAttr;
if(1===b.length)if("object"===typeof b[0])c=b[0],"undefined"===typeof d&&(c.pannerAttr||(c.pannerAttr={
coneInnerAngle:c.coneInnerAngle,coneOuterAngle:c.coneOuterAngle,coneOuterGain:c.coneOuterGain,distanceModel:c.distanceModel,maxDistance:c.maxDistance,refDistance:c.refDistance,rolloffFactor:c.rolloffFactor,panningModel:c.panningModel
}),this._pannerAttr={
coneInnerAngle:"undefined"!==typeof c.pannerAttr.coneInnerAngle?c.pannerAttr.coneInnerAngle:
this._coneInnerAngle,coneOuterAngle:"undefined"!==typeof c.pannerAttr.coneOuterAngle?c.pannerAttr.coneOuterAngle:this._coneOuterAngle,coneOuterGain:"undefined"!==typeof c.pannerAttr.coneOuterGain?c.pannerAttr.coneOuterGain:this._coneOuterGain,distanceModel:"undefined"!==typeof c.pannerAttr.distanceModel?c.pannerAttr.distanceModel:this._distanceModel,maxDistance:"undefined"!==typeof c.pannerAttr.maxDistance?c.pannerAttr.maxDistance:this._maxDistance,refDistance:"undefined"!==typeof c.pannerAttr.refDistance?
c.pannerAttr.refDistance:this._refDistance,rolloffFactor:"undefined"!==typeof c.pannerAttr.rolloffFactor?c.pannerAttr.rolloffFactor:this._rolloffFactor,panningModel:"undefined"!==typeof c.pannerAttr.panningModel?c.pannerAttr.panningModel:this._panningModel
});
else return(b=this._soundById(parseInt(b[0],10)))?b._pannerAttr:this._pannerAttr;
else 2===b.length&&(c=b[0],d=parseInt(b[1],10));
d=this._getSoundIds(d);
for(var m=0;
m<d.length;
m++)if(b=this._soundById(d[m])){
var j=b._pannerAttr,j={
coneInnerAngle:"undefined"!==
typeof c.coneInnerAngle?c.coneInnerAngle:j.coneInnerAngle,coneOuterAngle:"undefined"!==typeof c.coneOuterAngle?c.coneOuterAngle:j.coneOuterAngle,coneOuterGain:"undefined"!==typeof c.coneOuterGain?c.coneOuterGain:j.coneOuterGain,distanceModel:"undefined"!==typeof c.distanceModel?c.distanceModel:j.distanceModel,maxDistance:"undefined"!==typeof c.maxDistance?c.maxDistance:j.maxDistance,refDistance:"undefined"!==typeof c.refDistance?c.refDistance:j.refDistance,rolloffFactor:"undefined"!==typeof c.rolloffFactor?
c.rolloffFactor:j.rolloffFactor,panningModel:"undefined"!==typeof c.panningModel?c.panningModel:j.panningModel
},p=b._panner;
p?(p.coneInnerAngle=j.coneInnerAngle,p.coneOuterAngle=j.coneOuterAngle,p.coneOuterGain=j.coneOuterGain,p.distanceModel=j.distanceModel,p.maxDistance=j.maxDistance,p.refDistance=j.refDistance,p.rolloffFactor=j.rolloffFactor,p.panningModel=j.panningModel):(b._pos||(b._pos=this._pos||[0,0,-0.5]),e(b,"spatial"))
}return this
};
var c=Sound.prototype.init;
Sound.prototype.init=function(){
var b=
this._parent;
this._orientation=b._orientation;
this._stereo=b._stereo;
this._pos=b._pos;
this._pannerAttr=b._pannerAttr;
c.call(this);
this._stereo?b.stereo(this._stereo):this._pos&&b.pos(this._pos[0],this._pos[1],this._pos[2],this._id)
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
"spatial"===(c||"spatial")?(b._panner=Howler.ctx.createPanner(),b._panner.coneInnerAngle=
b._pannerAttr.coneInnerAngle,b._panner.coneOuterAngle=b._pannerAttr.coneOuterAngle,b._panner.coneOuterGain=b._pannerAttr.coneOuterGain,b._panner.distanceModel=b._pannerAttr.distanceModel,b._panner.maxDistance=b._pannerAttr.maxDistance,b._panner.refDistance=b._pannerAttr.refDistance,b._panner.rolloffFactor=b._pannerAttr.rolloffFactor,b._panner.panningModel=b._pannerAttr.panningModel,b._panner.positionX.setValueAtTime(b._pos[0],Howler.ctx.currentTime),b._panner.positionY.setValueAtTime(b._pos[1],Howler.ctx.currentTime),
b._panner.positionZ.setValueAtTime(b._pos[2],Howler.ctx.currentTime),b._panner.orientationX.setValueAtTime(b._orientation[0],Howler.ctx.currentTime),b._panner.orientationY.setValueAtTime(b._orientation[1],Howler.ctx.currentTime),b._panner.orientationZ.setValueAtTime(b._orientation[2],Howler.ctx.currentTime)):(b._panner=Howler.ctx.createStereoPanner(),b._panner.pan.setValueAtTime(b._stereo,Howler.ctx.currentTime));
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
var g=ig.$new("canvas");
g.width=b.width;
g.height=b.height;
var n=g.getContext("2d");
ig.System.SCALE.CRISP(g,n);
var t=ig.getVendorAttribute(n,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(n,"getImageDataHD");
var y=b.width/t,K=b.height/t;
g.width=Math.ceil(y);
g.height=Math.ceil(K);
n.drawImage(b,0,0,y,K);
return 1===t?n.getImageData(c,d,e,f):n.getImageDataHD(c,d,e,f)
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
var n=function(){
d[g]&&(b.requestAnimationFrame(n,f),e())
};
b.requestAnimationFrame(n,f);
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
}var p=this.prototype;
e=!0;

var q=new this;
e=!1;
for(var r in c)q[r]="function"==typeof c[r]&&"function"==typeof p[r]&&f.test(c[r])?function(b,c){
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
d.inject=n;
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
for(var g=f.getContext("2d"),n=g.getImageData(0,0,d,e),m=0;
m<e;
m++)for(var j=0;
j<d;
j++){
var p=4*(Math.floor(m/b)*this.width+Math.floor(j/b)),q=4*(m*d+j);
n.data[q]=c.data[p];
n.data[q+1]=c.data[p+1];
n.data[q+2]=c.data[p+2];
n.data[q+3]=c.data[p+3]
}g.putImageData(n,0,0);
this.data=f
},draw:function(b,c,d,e,f,g){
if(this.loaded){
var n=ig.system.scale;
f=(f?f:this.width)*n;
g=(g?g:this.height)*n;
ig.system.context.drawImage(this.data,
d?d*n:0,e?e*n:0,f,g,ig.system.getDrawPos(b),ig.system.getDrawPos(c),f,g);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,e,f,g,n){
f=f?f:e;
if(this.loaded&&!(e>this.width||f>this.height)){
var m=ig.system.scale,j=Math.floor(e*m),p=Math.floor(f*m),q=g?-1:1,r=n?-1:1;
if(g||n)ig.system.context.save(),ig.system.context.scale(q,r);
ig.system.context.drawImage(this.data,Math.floor(d*e)%this.width*m,Math.floor(d*e/this.width)*f*m,j,p,ig.system.getDrawPos(b)*q-(g?j:0),ig.system.getDrawPos(c)*r-(n?p:0),j,p);
(g||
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
d&&(g.addEventListener("canplaythrough",function m(c){
g.removeEventListener("canplaythrough",m,!1);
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
ig.main=function(b,c,d,e,f,g,n){
ig.system=new ig.System(b,d,e,f,g||1);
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
},trace:function(b,c,f,g,n,m){
var j={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},p=Math.ceil(Math.max(Math.abs(f),Math.abs(g))/this.tilesize);
if(1<p)for(var q=f/p,r=g/p,s=0;
s<p&&(q||r)&&!(this._traceStep(j,
b,c,q,r,n,m,f,g,s),b=j.pos.x,c=j.pos.y,j.collision.x&&(f=q=0),j.collision.y&&(g=r=0),j.collision.slope);
s++);
else this._traceStep(j,b,c,f,g,n,m,f,g,0);
return j
},_traceStep:function(b,c,f,g,n,m,j,p,q,r){
b.pos.x+=g;
b.pos.y+=n;
var s=0;
if(g){
var u=0<g?m:0,t=0>g?this.tilesize:0,s=Math.max(Math.floor(f/this.tilesize),0),y=Math.min(Math.ceil((f+j)/this.tilesize),this.height);
g=Math.floor((b.pos.x+u)/this.tilesize);
var K=Math.floor((c+u)/this.tilesize);
if(0<r||g==K||0>K||K>=this.width)K=-1;
if(0<=g&&g<this.width)for(var C=
s;
C<y&&!(-1!=K&&(s=this.data[C][K],1<s&&s<=this.lastSlope&&this._checkTileDef(b,s,c,f,p,q,m,j,K,C)));
C++)if(s=this.data[C][g],1==s||s>this.lastSlope||1<s&&this._checkTileDef(b,s,c,f,p,q,m,j,g,C)){
if(1<s&&s<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=s;
c=b.pos.x=g*this.tilesize-u+t;
p=0;
break
}
}if(n){
u=0<n?j:0;
n=0>n?this.tilesize:0;
s=Math.max(Math.floor(b.pos.x/this.tilesize),0);
t=Math.min(Math.ceil((b.pos.x+m)/this.tilesize),this.width);
C=Math.floor((b.pos.y+u)/this.tilesize);

y=Math.floor((f+u)/this.tilesize);
if(0<r||C==y||0>y||y>=this.height)y=-1;
if(0<=C&&C<this.height)for(g=s;
g<t&&!(-1!=y&&(s=this.data[y][g],1<s&&s<=this.lastSlope&&this._checkTileDef(b,s,c,f,p,q,m,j,g,y)));
g++)if(s=this.data[C][g],1==s||s>this.lastSlope||1<s&&this._checkTileDef(b,s,c,f,p,q,m,j,g,C)){
if(1<s&&s<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=s;
b.pos.y=C*this.tilesize-u+n;
break
}
}
},_checkTileDef:function(b,c,f,g,n,m,j,p,q,r){
var s=this.tiledef[c];
if(!s)return!1;
c=(s[2]-
s[0])*this.tilesize;
var u=(s[3]-s[1])*this.tilesize,t=s[4];
j=f+n+(0>u?j:0)-(q+s[0])*this.tilesize;
p=g+m+(0<c?p:0)-(r+s[1])*this.tilesize;
if(0<c*p-u*j){
if(0>n*-u+m*c)return t;
q=Math.sqrt(c*c+u*u);
r=u/q;
q=-c/q;
var y=j*r+p*q,s=r*y,y=q*y;
if(s*s+y*y>=n*n+m*m)return t||0.5>c*(p-m)-u*(j-n);
b.pos.x=f+n-s;
b.pos.y=g+m-y;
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
var f=d/this.tilesize/ig.system.scale+1,g=e/this.tilesize/ig.system.scale+1,n=b*this.chunkSize/ig.system.scale%this.tilesize,m=c*this.chunkSize/ig.system.scale%this.tilesize;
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
e++)for(var p=0;
p<g;
p++)if(e+b<this.width&&p+c<this.height){
var q=this.data[p+c][e+b];
q&&this.tiles.drawTile(e*this.tilesize-n,p*this.tilesize-m,q-1,this.tilesize)
}ig.system.context=d;
return j
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
if(this.repeat)var d=
this.width*this.tilesize*ig.system.scale,b=(b%d+d)%d,d=this.height*this.tilesize*ig.system.scale,c=(c%d+d)%d;
var d=Math.max(Math.floor(b/this.chunkSize),0),e=Math.max(Math.floor(c/this.chunkSize),0),f=Math.ceil((b+ig.system.realWidth)/this.chunkSize),g=Math.ceil((c+ig.system.realHeight)/this.chunkSize),n=this.preRenderedChunks[0].length,m=this.preRenderedChunks.length;
this.repeat||(f=Math.min(f,n),g=Math.min(g,m));
for(var j=0;
e<g;
e++){
for(var p=0,q=d;
q<f;
q++){
var r=this.preRenderedChunks[e%m][q%n],
s=-b+q*this.chunkSize-p,u=-c+e*this.chunkSize-j;
ig.system.context.drawImage(r,s,u);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle="#f0f",ig.system.context.strokeRect(s,u,this.chunkSize,this.chunkSize));
this.repeat&&r.width<this.chunkSize&&s+r.width<ig.system.realWidth&&(p+=this.chunkSize-r.width,f++)
}this.repeat&&r.height<this.chunkSize&&u+r.height<ig.system.realHeight&&(j+=this.chunkSize-r.height,g++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),
e=(this.scroll.y/this.tilesize).toInt(),f=this.scroll.x%this.tilesize,g=this.scroll.y%this.tilesize,n=-f-this.tilesize,f=ig.system.width+this.tilesize-f,m=ig.system.height+this.tilesize-g,j=-1,g=-g-this.tilesize;
g<m;
j++,g+=this.tilesize){
var p=j+e;
if(p>=this.height||0>p){
if(!this.repeat)continue;
p=(p%this.height+this.height)%this.height
}for(var q=-1,r=n;
r<f;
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

},f=Math.floor(d.pos.y/this.cellSize),g=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,n=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,m=Math.floor(d.pos.x/this.cellSize);
m<g;
m++)for(var j=f;
j<n;
j++)if(b[m])if(b[m][j]){
for(var p=b[m][j],q=0;
q<p.length;
q++)d.touches(p[q])&&!e[p[q].id]&&(e[p[q].id]=!0,ig.Entity.checkPair(d,p[q]));
p.push(d)
}else b[m][j]=[d];
else b[m]={

},b[m][j]=[d]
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
actualSize:new Vector2(window.innerWidth,window.innerHeight),actualResolution:new Vector2(960,
540)
},mobile:{
actualSize:new Vector2(window.innerWidth,window.innerHeight),actualResolution:new Vector2(960,540)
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
var g=this.dynamicClickableEntityDivs[n].entity_pos_x,m=this.dynamicClickableEntityDivs[n].entity_pos_y,j=this.dynamicClickableEntityDivs[n].width,e=this.dynamicClickableEntityDivs[n].height;
this.disableStretchToFitOnMobileFlag?(g=Math.floor(b+g*this.scaleRatioMultiplier.x)+"px",m=Math.floor(c+m*this.scaleRatioMultiplier.y)+"px",j=Math.floor(j*this.scaleRatioMultiplier.x)+"px",e=Math.floor(e*this.scaleRatioMultiplier.y)+"px"):(g=Math.floor(g*this.sizeRatio.x)+"px",m=Math.floor(m*
this.sizeRatio.y)+"px",j=Math.floor(j*this.sizeRatio.x)+"px",e=Math.floor(e*this.sizeRatio.y)+"px")
}else g=this.dynamicClickableEntityDivs[n].entity_pos_x,m=this.dynamicClickableEntityDivs[n].entity_pos_y,j=this.dynamicClickableEntityDivs[n].width,e=this.dynamicClickableEntityDivs[n].height,this.enableStretchToFitOnDesktopFlag?(g=Math.floor(g*this.sizeRatio.x)+"px",m=Math.floor(m*this.sizeRatio.y)+"px",j=Math.floor(j*this.sizeRatio.x)+"px",e=Math.floor(e*this.sizeRatio.y)+"px"):(g=Math.floor(b+g*
this.scaleRatioMultiplier.x)+"px",m=Math.floor(c+m*this.scaleRatioMultiplier.y)+"px",j=Math.floor(j*this.scaleRatioMultiplier.x)+"px",e=Math.floor(e*this.scaleRatioMultiplier.y)+"px");
ig.domHandler.css(d,{
"float":"left",position:"absolute",left:g,top:m,width:j,height:e,"z-index":3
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
}catch(g){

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
var d=b[f].path,c=d+"."+ig.Sound.FORMAT.MP3.ext,g=d+"."+ig.Sound.FORMAT.OGG.ext;
ig.ua.mobile?ig.ua.iOS&&(g=c):(d=navigator.userAgent.toLowerCase(),-1!=d.indexOf("safari")&&-1>=d.indexOf("chrome")&&(g=c),d.indexOf("win64")&&(g=c));
var n=new XMLHttpRequest;
n.open("GET",g,!0);
n.responseType="arraybuffer";
n.onload=function(){
this.webaudio.context.decodeAudioData(n.response,
function(b){
this.webaudio.buffer=b;
this.webaudio.source_loop={

};
this.bgmPlaying?this.play(null,!0):this.stop()
}.bind(this),function(){
console.log('Error decoding audio "'+g+'".')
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
var g=function(){
this._duration=this.audio.duration;
this._loaded||(this._loaded=!0);
this.bgmPlaying?this.play(null,!0):this.stop();
this.audio.removeEventListener("canplaythrough",
g,!1)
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
}catch(g){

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
kittyopeningSound:{
path:"media/audio/opening/kittyopening"
},staticSound:{
path:"media/audio/play/static"
},openingSound:{
path:"media/audio/opening/opening"
},buttonSound:{
path:"media/audio/button"
},hitSound:{
path:"media/audio/hit2"
},winSound:{
path:"media/audio/victory"
},crackSound:{
path:"media/audio/crack"
},shootSound:{
path:"media/audio/shoot"
},star1:{
path:"media/audio/star1"
},star2:{
path:"media/audio/star2"
},
star3:{
path:"media/audio/star3"
}
},bgm:{
background:{
path:"media/audio/bgm",startOgg:0,endOgg:7.837,startMp3:0,endMp3:7.837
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
if(ig.ua.mobile){
var b=ig.input.mouse.x/ig.sizeHandler.sizeRatio.x,c=ig.input.mouse.y/ig.sizeHandler.sizeRatio.y;
return new Vector2(b/ig.sizeHandler.scaleRatioMultiplier.x,c/ig.sizeHandler.scaleRatioMultiplier.y)
}b=ig.input.mouse.x/
ig.sizeHandler.sizeRatio.x;
c=ig.input.mouse.y/ig.sizeHandler.sizeRatio.y;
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
var g=b.touches[f];
g&&this.touches.push({
x:(g.clientX-e.left)/c,y:(g.clientY-e.top)/d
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
for(var g=b[f],n="undefined"!=typeof g.identifier?g.identifier:"undefined"!=typeof g.pointerId?g.pointerId:1,m=(g.clientX-e.left)/c,g=(g.clientY-e.top)/d,j=0;
j<this.touches.length;
++j)this.touches[j].identifier==n&&this.touches.splice(j,1);
this.touches.push({
x:m,y:g,identifier:n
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
"undefined"!=typeof b.identifier?b.identifier:"undefined"!=typeof b.pointerId?b.pointerId:1,g=0;
g<this.touches.length;
++g)if(this.touches[g].identifier==f){
var n=(b.clientY-e.top)/d;
this.touches[g].x=(b.clientX-e.left)/c;
this.touches[g].y=n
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

ig.module("plugins.splash-loader").requires("impact.loader","impact.animation").defines(function(){
ig.SplashLoader=ig.Loader.extend({
desktopCoverDIVID:"play-desktop",splashDesktop:new ig.Image("media/graphics/splash/desktop/cover.jpg"),splashMobile:new ig.Image("media/graphics/splash/mobile/cover.jpg"),customAnim:new ig.AnimationSheet("media/graphics/splash/loading/anim.png",256,160),splashBarBg:new ig.Image("media/graphics/splash/loading/slider-off.png"),splashBar:new ig.Image("media/graphics/splash/loading/slider-on.png"),
titleImg:new ig.Image("media/graphics/game/title-logo.png"),init:function(b,c){
this.parent(b,c);
this.setupCustomAnimation();
ig.apiHandler.run("MJSPreroll")
},end:function(){
this.parent();
this._drawStatus=1;
this.draw();
if(ig.ua.mobile){
var b=ig.domHandler.getElementById("#play");
ig.domHandler.show(b);
ig.system.setGame(MyGame)
}else this.tapToStartDiv()
},tapToStartDiv:function(b){
this.desktopCoverDIV=document.createElement("div");
this.desktopCoverDIV.id=this.desktopCoverDIVID;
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
"undefined"!==typeof ig.sizeHandler?"undefined"!==typeof ig.sizeHandler.coreDivsToResize&&(ig.sizeHandler.coreDivsToResize.push("#"+this.desktopCoverDIVID),"function"===typeof ig.sizeHandler.reorient&&ig.sizeHandler.reorient()):"undefined"!==typeof coreDivsToResize&&(coreDivsToResize.push(this.desktopCoverDIVID),"function"===typeof sizeHandler&&
sizeHandler())
}catch(c){
console.log(c)
}this.desktopCoverDIV.addEventListener("click",function(){
try{
"undefined"!==typeof ig.soundHandler?("undefined"!==typeof ig.soundHandler.bgmPlayer?"undefined"!==typeof ig.soundHandler.bgmPlayer.webaudio&&"undefined"!==typeof ig.soundHandler.bgmPlayer.webaudio.context&&ig.soundHandler.bgmPlayer.webaudio.context.resume():(ig.soundHandler=null,ig.soundHandler="undefined"!==typeof ig.soundList?new ig.SoundHandler(ig.soundList):new ig.SoundHandler),"undefined"!==typeof ig.soundHandler.sfxPlayer?
"function"===typeof ig.soundHandler.sfxPlayer.play&&ig.soundHandler.sfxPlayer.play("staticSound"):"undefined"!==typeof ig.soundHandler.staticSound?"function"===typeof ig.soundHandler.staticSound.play&&ig.soundHandler.staticSound.play():"function"===typeof ig.soundHandler.playSound&&ig.soundHandler.playSound("staticSound")):"undefined"!==typeof Howl?(ig.global.staticSound=new Howl({
src:["media/audio/play/static.ogg","media/audio/play/static.mp3"]
}),ig.global.staticSound.play()):"undefined"!==typeof createjs&&
"undefined"!==typeof createjs.Sound&&"function"===typeof createjs.Sound.play&&createjs.Sound.play("opening")
}catch(c){
console.log(c)
}this.setAttribute("style","visibility: hidden;
");
"function"===typeof b&&b();
ig.system.setGame(MyGame)
})
},setupCustomAnimation:function(){
this.animHeight=this.customAnim.height;
this.animWidth=this.customAnim.width;
this.customAnim=new ig.Animation(this.customAnim,0.025,[0,1,2,3,4,5,6,7])
},animate:function(){
ig.Timer.step();
this.customAnim.update()
},draw:function(){
this._drawStatus+=
(this.status-this._drawStatus)/5;
ig.system.context.fillStyle="#000";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
var b=ig.system.scale,c,d;
ig.ua.mobile?(d=0.67*ig.system.height,this.splashMobile.draw(0,0)):(d=0.67*ig.system.height,this.splashDesktop.draw(0,0));
c=0.5*ig.system.width-0.5*this.splashBar.width;
this.splashBarBg.draw(c*b,d*b,0,0,402*b,57*b);
this.splashBar.draw(c*b,d*b,0,0,402*b*this._drawStatus,57*b);
this.titleImg.draw(ig.system.width/2.115-this.titleImg.width/2,40);

ig.system.context.font="27px soup";
ig.system.context.fillText("soup",-100,-100)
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

},n={

},m=0,j=!1,p=!1,q=!1;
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
m=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
p=!0;
j=new ig.Timer;
for(var d in c)this.initEnd(d,c,g);
for(d in g)this.initStart(d,g,b,f),this.initDelta(d,n,b,g)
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
var c=(j.delta()+m)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in n)this.propUpdate(property,b,f,n,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
q&&q.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in f)this.propSet(property,f,b);
m=0;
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
for(property in g)this.initDelta(property,n,b,g);
m=0;
j.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
j&&j.delta&&(m+=j.delta())
};
this.resume=function(){
this.paused=
!1;
j&&j.reset&&j.reset()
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
var g=this._valuesStart[d]||0,n=this._valuesEnd[d];
n instanceof Array?this._object[d]=this._interpolationFunction(n,f):("string"===typeof n&&(n="+"===n.charAt(0)||"-"===n.charAt(0)?g+parseFloat(n):parseFloat(n)),"number"===typeof n&&
(this._object[d]=g+(n-g)*f))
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
var e=b.length-1,f=e*d,g=Math.floor(f),n=ig.Tween.Interpolation.Utils.Linear;
return 0>d?n(b[0],b[1],f):
1<d?n(b[e],b[e-1],e-f):n(b[g],b[g+1>e?e:g+1],f-g)
},Bezier:function(b,d){
for(var e=0,f=b.length-1,g=Math.pow,n=ig.Tween.Interpolation.Utils.Bernstein,m=0;
m<=f;
m++)e+=g(1-d,f-m)*g(d,m)*b[m]*n(f,m);
return e
},CatmullRom:function(b,d){
var e=b.length-1,f=e*d,g=Math.floor(f),n=ig.Tween.Interpolation.Utils.CatmullRom;
return b[0]===b[e]?(0>d&&(g=Math.floor(f=e*(1+d))),n(b[(g-1+e)%e],b[g],b[(g+1)%e],b[(g+2)%e],f-g)):0>d?b[0]-(n(b[0],b[0],b[1],b[1],-f)-b[0]):1<d?b[e]-(n(b[e],b[e],b[e-1],b[e-1],f-e)-b[e]):n(b[g?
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
var n=g*g;
return(2*d-2*e+b+f)*g*n+(-3*d+3*e-2*b-f)*n+b*g+d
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
var d=Math.min(ig.sizeHandler.scaleRatioMultiplier.x,ig.sizeHandler.scaleRatioMultiplier.y),e=ig.domHandler.getElementById("#"+c),f=b[c].entity_pos_x,g=b[c].entity_pos_y,n=b[c].width,m=b[c].height,j=ig.domHandler.getElementById("#canvas"),p=ig.domHandler.getOffsets(j);
ig.ua.mobile?(j=p.left,
p=p.top,ig.sizeHandler.disableStretchToFitOnMobileFlag?(f=Math.floor(j+f*ig.sizeHandler.scaleRatioMultiplier.x)+"px",g=Math.floor(p+g*ig.sizeHandler.scaleRatioMultiplier.y)+"px",n=Math.floor(n*ig.sizeHandler.scaleRatioMultiplier.x)+"px",m=Math.floor(m*ig.sizeHandler.scaleRatioMultiplier.y)+"px"):(f=Math.floor(f*ig.sizeHandler.sizeRatio.x)+"px",g=Math.floor(g*ig.sizeHandler.sizeRatio.y)+"px",n=Math.floor(n*ig.sizeHandler.sizeRatio.x)+"px",m=Math.floor(m*ig.sizeHandler.sizeRatio.y)+"px")):(j=p.left,
p=p.top,f=Math.floor(j+f*d)+"px",g=Math.floor(p+g*d)+"px",n=Math.floor(n*d)+"px",m=Math.floor(m*d)+"px");
ig.domHandler.css(e,{
"float":"left",position:"absolute",left:f,top:g,width:n,height:m,"z-index":3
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
var g=ig.domHandler.getElementById("#canvas"),g=ig.domHandler.getOffsets(g),n=g.left,m=g.top;
console.log(g.left);
ig.sizeHandler.disableStretchToFitOnMobileFlag?(g=Math.floor(n+this.pos.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px",m=Math.floor(m+this.pos.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px",n=Math.floor(this.size.x*ig.sizeHandler.scaleRatioMultiplier.x)+
"px",c=Math.floor(this.size.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px"):(g=Math.floor(this.pos.x*ig.sizeHandler.sizeRatio.x)+"px",m=Math.floor(this.pos.y*ig.sizeHandler.sizeRatio.y)+"px",n=Math.floor(this.size.x*ig.sizeHandler.sizeRatio.x)+"px",c=Math.floor(this.size.y*ig.sizeHandler.sizeRatio.y)+"px")
}else g=ig.domHandler.getElementById("#canvas"),g=ig.domHandler.getOffsets(g),n=g.left,m=g.top,ig.sizeHandler.enableStretchToFitOnDesktopFlag?(g=Math.floor(n+this.pos.x*ig.sizeHandler.sizeRatio.x)+
"px",m=Math.floor(m+this.pos.y*ig.sizeHandler.sizeRatio.y)+"px",n=Math.floor(this.size.x*ig.sizeHandler.sizeRatio.x)+"px",c=Math.floor(this.size.y*ig.sizeHandler.sizeRatio.y)+"px"):(g=Math.floor(n+this.pos.x*c)+"px",m=Math.floor(m+this.pos.y*c)+"px",n=Math.floor(this.size.x*c)+"px",c=Math.floor(this.size.y*c)+"px");
ig.domHandler.css(d,{
"float":"left",position:"absolute",left:g,top:m,width:n,height:c,"z-index":3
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
var g=window.innerHeight/mobileHeight,n=window.innerWidth/
mobileWidth;
f.css("left",this.pos.x*n);
f.css("top",this.pos.y*g);
f.css("width",this.size.x*n);
f.css("height",this.size.y*g)
}else g=w/2-destW/2,n=h/2-destH/2,console.log(g,n),f.css("left",g+this.pos.x*multiplier),f.css("top",n+this.pos.y*multiplier),f.css("width",this.size.x*multiplier),f.css("height",this.size.y*multiplier);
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
var g=ig.domHandler.create("a");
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
type:ig.Entity.TYPE.A,gravityFactor:0,logo:new ig.AnimationSheet("media/graphics/sprites/btn_more_games.png",242,77),size:{
x:242,y:77
},zIndex:1700,clickableLayer:null,link:null,newWindow:!1,div_layer_name:"more-games",name:"moregames",scale:{
x:1,y:1
},_offset:{
x:0,y:0
},_scale:{
x:1,y:1
},_size:{
x:0,y:0
},init:function(b,
c,d){
this.parent(b,c,d);
ig.global.wm||(this.div_layer_name=d.div_layer_name?d.div_layer_name:"more-games",_SETTINGS.MoreGames.Enabled?(this.anims.idle=new ig.Animation(this.logo,0,[0],!0),this.currentAnim=this.anims.idle,_SETTINGS.MoreGames.Link&&(this.link=_SETTINGS.MoreGames.Link),_SETTINGS.MoreGames.NewWindow&&(this.newWindow=_SETTINGS.MoreGames.NewWindow),this.clickableLayer=new ClickableDivLayer(this)):this.kill(),this._offset.x=this.offset.x,this._offset.y=this.offset.y,this._size.x=this.size.x,
this._size.y=this.size.y,this.setScale(0,0),this.sst=0.01,this.tweenScale=(new ig.TweenDef(this)).to({
sst:1
},300).easing(ig.Tween.Easing.Cubic.EaseOut),this.tweenScale.start())
},show:function(){
var b=ig.domHandler.getElementById("#"+this.div_layer_name);
ig.domHandler.show(b)
},hide:function(){
var b=ig.domHandler.getElementById("#"+this.div_layer_name);
ig.domHandler.hide(b)
},clicked:function(){

},clicking:function(){

},released:function(){

},draw:function(){
this.setScale(this.sst,this.sst);
var b=ig.system.context;

b.save();
b.translate(ig.system.getDrawPos(this.pos.x.round()-this.offset.x-ig.game.screen.x),ig.system.getDrawPos(this.pos.y.round()-this.offset.y-ig.game.screen.y));
b.scale(this._scale.x,this._scale.y);
this.currentAnim.draw(0,0);
b.restore()
},setScale:function(b,c){
var d=this.size.x,e=this.size.y;
this.scale.x=b||this.scale.x;
this.scale.y=c||this.scale.y;
this._scale.x=this.scale.x/ig.system.scale;
this._scale.y=this.scale.y/ig.system.scale;
this.offset.x=this._offset.x*this._scale.x;
this.offset.y=this._offset.y*
this._scale.y;
this.size.x=this._size.x*this._scale.x;
this.size.y=this._size.y*this._scale.y;
this.pos.x+=(d-this.size.x)/2;
this.pos.y+=(e-this.size.y)/2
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
else if(null!=this.hoveringItem&&(this.hoveringItem=null),this.isReleased){
for(b=0;
b<this.clickedObjectList.length;
b++)c=this.clickedObjectList[b],"function"==typeof c.releasedOutside&&c.releasedOutside();
this.clickedObjectList=[]
}this.isFirstPressed=ig.input.pressed("click");
this.isReleased=ig.input.released("click");
this.isPressed=ig.input.state("click")
},addToClickedObjectList:function(b){
this.clickedObjectList.push(b)
},
removeFromClickedObjectList:function(b){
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
var g=w/2-destW/2,n=h/
2-destH/2;
w==mobileWidth?($("#"+f.id).css("left",this.pos.x),$("#"+f.id).css("top",this.pos.y)):($("#"+f.id).css("left",g+this.pos.x*multiplier),$("#"+f.id).css("top",n+this.pos.y*multiplier));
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

ig.module("game.entities.game-control").requires("impact.entity").defines(function(){
EntityGameControl=ig.Entity.extend({
zIndex:1500,pos:new Vector2(0,0),size:new Vector2(20,20),color:new ColorRGB(125,255,125,1),bgImg1:new ig.Image("media/graphics/game/bg-1.png"),bgImg2:new ig.Image("media/graphics/game/bg-2.png"),bgImg3:new ig.Image("media/graphics/game/bg-3.png"),bgImg4:new ig.Image("media/graphics/game/bg-4.png"),globalSpeedRate:1,init:function(b,c,d){
this.parent(b,c,d);
this.pos=new Vector2(0,
0);
this.scoreText=ig.game.spawnEntity(EntityScoreText,0,0,{
control:this
});
ig.game.isEditor?this.marblePathEditor=ig.game.spawnEntity(EntityGameMarblePathEditor,50,50,{
control:this
}):this.marblePath=ig.game.spawnEntity(EntityGameMarblePath,50,50,{
control:this
});
this.speedButton=ig.game.spawnEntity(EntitySpeedToggleButton,850,450,{
control:this
});
this.soundButton=ig.game.spawnEntity(EntityGameUiSetting,850,20,{
isMenu:!1
});
ig.game.sortEntitiesDeferred();
ig.game.score=0;
ig.game.time=0;
ig.game.shots=0;

switch(ig.game.map){
case "mountain":this.map=this.bgImg1;
break;
case "lake":this.map=this.bgImg3;
break;
case "rock":this.map=this.bgImg2;
break;
case "sand":this.map=this.bgImg4
}
},update:function(){
this.parent()
},draw:function(){
this.parent();
var b=ig.system.context;
b.fillStyle=this.color.getHex();
b.fillRect(this.pos.x,this.pos.y,this.size.x,this.size.y);
this.map.draw(0,0)
}
});
EntitySpeedToggleButton=ig.Entity.extend({
type:ig.Entity.TYPE.A,zIndex:2100,size:{
x:70,y:72
},button:new ig.Image("media/graphics/game/blank-button.png"),
isButton:!0,init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent()
},draw:function(){
this.parent();
this.drawBox()
},drawBox:function(){
var b=ig.system.context;
this.button.draw(this.pos.x,this.pos.y);
b.font="27px soup";
b.textAlign="center";
b.fillStyle="white";
b.fillText("x "+this.control.globalSpeedRate,this.pos.x+this.size.x/2,this.pos.y+this.size.y/2+9)
},clicked:function(){
this.control.globalSpeedRate=1==this.control.globalSpeedRate?2:1
}
});
EntityScoreText=ig.Entity.extend({
type:ig.Entity.TYPE.A,
zIndex:3100,init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent()
},scoreText:"300",scoreTextPos:{
x:0,y:0
},scoreTextAlpha:1,isTweenScore:!1,scoreTween:function(b,c,d,e){
this.isTweenScore=!0;
this.scoreTextPos={
x:c.pos.x,y:c.pos.y
};
this.scoreText=b;
this.powerText="";
this.chainNum=e;
switch(d){
case "backward":this.powerText=_STRINGS.Game.BACKWARDBALL;
break;
case "pause":this.powerText=_STRINGS.Game.PAUSEBALL
}this.chainText=0<this.chainNum?_STRINGS.Game.Chain+" +"+this.chainNum:"";
var f=
this;
this.tweenScoreText=(new ig.TweenDef(this.scoreTextPos)).to({
y:c.pos.y-60
},900).onComplete(function(){
f.isTweenScore=!1
}).easing(ig.Tween.Easing.Linear.EaseNone);
this.tweenScoreText.start();
this.scoreTextAlpha=1;
this.tweenScoreAlpha=(new ig.TweenDef(this)).to({
scoreTextAlpha:0
},900).onComplete(function(){

}).easing(ig.Tween.Easing.Linear.EaseNone);
this.tweenScoreAlpha.start()
},draw:function(){
this.parent();
var b=ig.system.context;
b.font="35px soup";
b.fillStyle="white";
this.isTweenScore&&(b.globalAlpha=
this.scoreTextAlpha,b.fillText(this.scoreText,this.scoreTextPos.x,this.scoreTextPos.y),b.fillText(this.powerText,this.scoreTextPos.x,this.scoreTextPos.y+30),this.chainText&&b.fillText(this.chainText,this.scoreTextPos.x,this.scoreTextPos.y-30));
b.globalAlpha=1
}
})
});
ig.baked=!0;

ig.module("game.entities.game-marble-path").requires("impact.entity").defines(function(){
EntityGameMarblePath=ig.Entity.extend({
zIndex:1600,pos:new Vector2(0,0),size:new Vector2(20,20),color:new ColorRGB(125,255,125,1),marbleArray:[],lineArray:[],lineConfig:[],lengthArray:[],killCount:0,isEndGame:!1,isEndMable:!1,pathImage:null,isCapture:!1,isStartBoost:!0,boostSpeed:0.018,holeImg:new ig.Image("media/graphics/game/hole-greenland.png"),holeImg2:new ig.Image("media/graphics/game/hole-lava.png"),holeImg3:new ig.Image("media/graphics/game/hole-bush.png"),
init:function(b,c,d){
this.parent(b,c,d);
this.pos=new Vector2(0,0);
this.circle={
centerX:250,centerY:250,radius:125,angle:0
};
this.radiusInc=2;
this.curveArray=[];
this.curveCounter=0;
this.contantSpeed=0.001;
this.ball={
x:0,y:0,speed:this.contantSpeed,t:0
};
this.isStopSpeed=this.isReversed=!1;
this.level=ig.game.level;
ig.game.map=12<this.level?"sand":8<this.level?"rock":4<this.level?"lake":"mountain";
this.themes=ig.game.map;
this.initConfig();
this.initDeco();
b="level"+this.level;
this.projectile=ig.game.spawnEntity(EntityProjectile,
this.uiConfig[b].projectile.x,this.uiConfig[b].projectile.y,{
marbleControl:this,rockPos:{
x:this.uiConfig[b].projectile.x,y:this.uiConfig[b].projectile.y
}
});
this.isSpawnMarable=!1;
this.initCurve();
this.spawnTimer=new ig.Timer(5);
this.startBoostTimer=new ig.Timer(3);
switch(ig.game.map){
case "mountain":this.holeImgSet=this.holeImg;
break;
case "lake":this.holeImgSet=this.holeImg2;
break;
case "rock":this.holeImgSet=this.holeImg;
break;
case "sand":this.holeImgSet=this.holeImg2
}ig.game.isWin=!1;
this.endTextPos=
{
x:ig.system.width/2,y:-500
};
this.endTextString="";
this.endText=ig.game.spawnEntity(EntityEndText,this.uiConfig[b].projectile.x,this.uiConfig[b].projectile.y,{
control:this
})
},spawnMarble:function(){
var b=20;
this.isSpawnMarable=!0;
switch(this.level){
case 1:b=15;
break;
case 2:b=16;
break;
case 3:b=16;
break;
case 4:b=16;
break;
case 5:case 6:case 7:case 8:b=22;
break;
case 9:case 10:b=19;
break;
case 11:case 12:b=24;
break;
case 13:case 14:b=22;
break;
case 14:b=24;
break;
case 15:case 16:b=18
}this.lineArray.push([]);

this.lineConfig.push({
num:0,t:0,isStop:!1,isEffect:!1
});
for(var c=this.colorGenerator(b),d=0;
d<b;
d++)this.lineArray[0].push(ig.game.spawnEntity(EntityGameMarble,0,0,{
control:this,line:0,num:d,isProjectile:!1,color:c[d]
}));
this.refreshLineIndex()
},refreshLineIndex:function(){
for(var b=0;
b<this.lineArray.length;
b++)for(var c=0;
c<this.lineArray[b].length;
c++)this.lineArray[b][c].arrIndex=c
},refreshMarbleNum:function(){
for(var b=0;
b<this.lineArray.length;
b++)for(var c=0;
c<this.lineArray[b].length;
c++)this.lineArray[b][c].num=
c
},spawn2Marble:function(){
this.isSpawnMarable=!0;
this.lineArray.push([]);
this.lineConfig.push({
num:1,t:0,isStop:!1,isEffect:!1
});
for(var b=this.colorGenerator(3),c=0;
3>c;
c++)this.lineArray[1].push(ig.game.spawnEntity(EntityGameMarble,0,0,{
control:this,line:1,num:c,isProjectile:!1,color:b[c]
}))
},colorGenerator:function(b){
switch(this.level){
case 1:case 2:case 3:case 4:this.setColor=["red","blue","green"];
break;
case 5:case 6:case 7:case 8:this.setColor=["red","blue","green","purple"];
break;
case 9:case 10:case 11:case 12:this.setColor=
["red","blue","green","purple","yellow"];
break;
case 13:case 14:case 15:case 16:this.setColor=["red","blue","green","purple","yellow"];
break;
default:this.setColor=["red","blue","green","purple","yellow"]
}for(var c=[],d=0;
d<b;
d++){
var e=this.setColor.length,e=Math.floor(Math.random()*e)+0;
1<d?this.setColor[e]==c[d-1]&&this.setColor[e]==c[d-2]?d--:c.push(this.setColor[e]):c.push(this.setColor[e])
}getColorArray2="green green red blue red blue yellow red blue green green yellow red green blue".split(" ");

getColorArray3="red blue blue blue red blue blue blue blue red blue blue blue red blue blue blue red blue blue blue".split(" ");
return c
},checkThreePair:function(b,c,d){
if(this.lineArray[b]){
this.refreshMarbleNum();
this.testFirst=!0;
var e=!1;
d||(d=0);
for(var f=d,g=!1;
!g;
)if(0<f){
var n=this.lineArray[b][f],m=this.lineArray[b][f-1];
n&&m?n.color==m.color?f--:g=!0:g=!0
}else-1==f&&-1==d?d=f=0:g=!0;
for(m=!1;
!m;
)d<this.lineArray[b].length-1?(n=this.lineArray[b][d],(g=this.lineArray[b][d+1])&&n?n.color==
g.color?d++:m=!0:m=!0):m=!0;
for(n=0;
n<this.lineArray[b].length;
n++);
for(;
f<d;
f++)if(0<=f){
if(this.lineArray[b][f])var j=this.lineArray[b][f].color;
else{
this.refreshMarbleNum();
break
}for(var p=f,g=!1,n=0,m=[];
!g;
)this.lineArray[b][p].color==j?(n++,m.push(p)):g=!0,p++,p>=this.lineArray[b].length&&(g=!0);
if(3<=n){
m.reverse();
for(var e=this.lineArray[b][m[0]],j=100*n*(1+this.numChain),p=this.numChain,q="",g=0;
g<m.length;
g++)if(this.lineArray[b][m[g]]){
this.lineArray[b][m[g]].powerType&&(q=this.lineArray[b][m[g]].powerType);

0<this.lineArray[b][m[g]].stoneCount&&(2==this.lineArray[b][m[g]].stoneCount?this.lineArray[b][m[g]].stoneCount=1:1==this.lineArray[b][m[g]].stoneCount&&(this.lineArray[b][m[g]].stoneCount=0,this.lineArray[b][m[g]].isStone=!1));
if(g==m.length-1){
var r=m[g]-1;
this.lineArray[b][r]&&this.lineArray[b][r].isStone&&(2==this.lineArray[b][r].stoneCount?this.lineArray[b][r].stoneCount=1:1==this.lineArray[b][r].stoneCount&&(this.lineArray[b][r].stoneCount=0,this.lineArray[b][r].isStone=!1),n--)
}else 0==g&&
this.lineArray[b][m[g]+1]&&this.lineArray[b][m[g]+1].isStone&&(2==this.lineArray[b][m[g]+1].stoneCount?this.lineArray[b][m[g]+1].stoneCount=1:1==this.lineArray[b][m[g]+1].stoneCount&&(this.lineArray[b][m[g]+1].stoneCount=0,this.lineArray[b][m[g]+1].isStone=!1),n--);
this.lineArray[b][m[g]].isIce?(this.lineArray[b][m[g]].isIce=!1,n--):this.lineArray[b][m[g]].isStone||(this.lineArray[b][m[g]].breakMarble(),this.lineArray[b].splice(m[g],1))
}c?this.seperateLine(b,f,n):this.seperateLine(b,f,n-1);
ig.game.score+=
j;
this.control.scoreText.scoreTween(j,e,q,p);
e=!0;
this.refreshSetColor();
this.projectile.changeBall();
this.setLine();
this.refreshMarbleNum()
}
}e&&ig.soundHandler.sfxPlayer.play("crackSound");
ig.soundHandler.sfxPlayer.play("hitSound");
this.refreshLineIndex();
this.checkEmptyArray();
for(g=0;
g<this.lineConfig.length;
g++)g==this.lineConfig.length-1&&this.lineConfig[g].isStop&&(this.lineConfig[g].isStop=!1);
return e
}if(0<b){
b-=1;
for(c=0;
c<this.lineArray[b].length;
c++)this.checkThreePair(b,!1,c)
}else console.error("Still not found, return")
},
numChain:0,chainTween:function(b){
this.numChain+=1;
this.lineConfig[b].isEffect=-0.001;
var c=this;
this.tweenEffect=(new ig.TweenDef(this.lineConfig[b])).to({
isEffect:-0.02
},1E3).onComplete(function(){
c.numChain=0
}).easing(ig.Tween.Easing.Cubic.EaseOut);
this.tweenEffect.start()
},bangTween:function(b,c){
this.lineConfig[b].isEffect=0.01;
this.lineConfig[c].isEffect=-0.015;
this.tweenEffect=(new ig.TweenDef(this.lineConfig[b])).to({
isEffect:0
},200).onComplete(function(){
this.isEffect=!1
}).easing(ig.Tween.Easing.Cubic.EaseIn);

this.tweenEffect2=(new ig.TweenDef(this.lineConfig[c])).to({
isEffect:0
},200).onComplete(function(){
this.isEffect=!1
}).easing(ig.Tween.Easing.Cubic.EaseIn);
this.tweenEffect.start();
this.tweenEffect2.start()
},bangTween2:function(b,c){
this.lineConfig[b].isEffect=0.001;
this.lineConfig[c].isEffect=-0.005;
this.tweenEffect=(new ig.TweenDef(this.lineConfig[b])).to({
isEffect:0
},150).onComplete(function(){
this.isEffect=!1
}).easing(ig.Tween.Easing.Cubic.EaseOut);
this.tweenEffect2=(new ig.TweenDef(this.lineConfig[c])).to({
isEffect:0
},
150).onComplete(function(){
this.isEffect=!1
}).easing(ig.Tween.Easing.Cubic.EaseOut);
this.tweenEffect.start();
this.tweenEffect2.start()
},headTween:function(b,c){
this.tweenEffect3=(new ig.TweenDef(this.lineConfig[b])).to({
t:c
},100).onComplete(function(){

}).easing(ig.Tween.Easing.Sinusoidal.EaseOut);
this.tweenEffect3.start()
},printArray:function(){
for(var b=0;
b<this.lineArray.length;
b++)for(var c=0;
c<this.lineArray[b].length;
c++);

},checkEmptyArray:function(){
for(var b=0;
b<this.lineArray.length;
b++)0>=
this.lineArray[b].length&&(this.lineArray.splice(b,1),this.lineConfig.splice(b,1))
},seperateLine:function(b,c,d){
var e=this.lineArray[b].length,f=c-1;
if(0<=f&&c<e){
for(f=0;
f<c;
f++);
this.lineConfig[b].isStop=!0;
d||(d=2);
f=!1;
b+1!=this.lineArray.length&&(f=!0);
this.lineConfig.splice(b+1,0,{
num:b+1,t:this.lineConfig[b].t-0.17*(c+d),isStop:f,isEffect:!1
});
this.lineArray.splice(b+1,0,[]);
for(f=c;
f<e;
f++)this.lineArray[b+1].push(this.lineArray[b][f]);
this.lineArray[b].splice(c,e-c);
c=this.lineArray[b].length-
1;
d=this.lineArray[b].length-2;
if(this.lineArray[b][c])var g=this.lineArray[b][c].color;
if(this.lineArray[b][d])var n=this.lineArray[b][d].color;
if(this.lineArray[b+1][0])var m=this.lineArray[b+1][0].color;
if(this.lineArray[b+1][1])var j=this.lineArray[b+1][1].color;
g==n&&n==m?this.chainTween(b,b+1):g==m&&m==j&&this.chainTween(b,b+1)
}else!(0<=f)&&c<e&&(this.lineConfig[b].t-=0.17*d)
},seperateLine2:function(b,c,d){
d||(d=0);
for(var e=d,f=!1;
!f;
)if(0<e){
var g=this.lineArray[b][e],n=this.lineArray[b][e-
1];
g&&n?g.color==n.color?e--:f=!0:f=!0
}else f=!0;
for(f=!1;
!f;
)d<this.lineArray[b].length-1?(g=this.lineArray[b].length-1,g=this.lineArray[b][d],g.color==this.lineArray[b][d+1].color?d++:f=!0):f=!0;
g=this.lineArray[b].length;
if(0<=e-1&&e<g){
for(d=0;
d<e;
d++);
this.lineConfig[b].isStop=!0;
c||(c=2);
d=!1;
b+1!=this.lineArray.length&&(d=!0);
this.lineConfig.splice(b+1,0,{
num:b+1,t:this.lineConfig[b].t-0.17*(e+c),isStop:d,isEffect:!1
});
this.lineArray.splice(b+1,0,[]);
for(d=e;
d<g;
d++)this.lineArray[b+1].push(this.lineArray[b][d]);

this.lineArray[b].splice(e,g-e);
this.bangTween2(b,b+1);
c=this.lineArray[b].length-1;
e=this.lineArray[b].length-2;
if(this.lineArray[b][c])var m=this.lineArray[b][c].color;
if(this.lineArray[b][e])var j=this.lineArray[b][e].color;
if(this.lineArray[b+1][0])var p=this.lineArray[b+1][0].color;
if(this.lineArray[b+1][1])var q=this.lineArray[b+1][1].color;
m==j&&j==p?this.chainTween(b,b+1):m==p&&p==q&&this.chainTween(b,b+1)
}
},setLine:function(){
for(var b=0;
b<this.lineArray.length;
b++)for(var c=this.lineArray[b].length,
d=0;
d<c;
d++)this.lineArray[b][d].line=b
},refreshSetColor:function(){
this.setColor=[];
for(var b=0;
b<this.lineConfig.length;
b++)for(var c=0;
c<this.lineArray[b].length;
c++){
for(var d=!1,e=0;
e<this.setColor.length;
e++)this.lineArray[b][c].color==this.setColor[e]&&(d=!0,e=99);
if(!d)try{
this.setColor.push(this.lineArray[b][c].color)
}catch(f){

}
}
},update:function(){
this.parent();
this.isSpawnMarable||this.spawnMarble();
this.spawnTimer&&0<this.spawnTimer.delta()&&(this.spawnTimer=!1);
this.startBoostTimer&&
(0<this.startBoostTimer.delta()?this.startBoostTimer=this.isStartBoost=!1:this.boostSpeed=0.004<this.boostSpeed?this.boostSpeed-1E-4:0.004);
this.checkConnect();
if(this.timer){
var b=this.timer.delta();
ig.game.time=Math.floor(b)
}else this.timer=new ig.Timer;
this.updatePowerTimer();
0==this.lineArray.length&&!this.isEndGame2&&(this.isEndGame2=!0,this.timer.pause(),this.showEndText("win"))
},testValue1:0,testValue2:0,testValue3:0,recordLevel:function(b){
var c=this.level,d=new WebStorage({
collection:"currLevel",
namespace:"dinoEggDefendUnlockLevel"
}),e=d.get("currLevel");
return"win"==b&&e<=c?(b=c+1,d.set(b,"currLevel").commit().get(b),!0):!1
},checkKill:function(){
for(var b=0;
b<this.lineArray.length;
b++)for(var c=0;
c<this.lineArray[b].length;
c++);

},checkConnect:function(){
if(1<this.lineConfig.length){
for(var b=this.lineConfig.length,c=[],d=0;
d<b;
d++)this.lineConfig[d].isStop&&c.push({
t:this.lineConfig[d].t-0.17*this.lineArray[d].length,index:d
});
for(d=0;
d<c.length;
d++)if(b=d+1,this.lineConfig[b]){
if(this.lineConfig[b].t&&
this.lineConfig[b].t>c[d].t){
var e=this.lineArray[c[d].index].length;
this.lineArray[b]=this.lineArray[c[d].index].concat(this.lineArray[b]);
this.lineConfig[b].t=this.lineConfig[c[d].index].t;
this.lineConfig.splice(c[d].index,1);
this.lineArray.splice(c[d].index,1);
this.refreshLineIndex();
this.setLine();
this.checkThreePair(b-1,!0,e);
this.testFirst=!1;
this.refreshLineIndex();
this.setLine();
break
}
}else{
console.error("ERROR HERE");
break
}
}
},imgBall:new ig.Image("media/graphics/game/blue-single.png"),draw:function(){
this.parent();

var b=ig.system.context;
this.drawQuadPath();
var c="level"+this.level;
this.holeImgSet.draw(this.uiConfig[c].holeIn.x,this.uiConfig[c].holeIn.y);
this.holeImgSet.draw(this.uiConfig[c].holeOut.x,this.uiConfig[c].holeOut.y);
b.font="25px soup";
b.fillStyle="white";
b.fillText(_STRINGS.Game.Score+": "+ig.game.score,280,30);
b.fillText(_STRINGS.Game.Time+": "+ig.game.time,480,30);
b.fillText(_STRINGS.Game.Shots+": "+ig.game.shots,680,30)
},initConfig:function(){
this.uiConfig={
level1:{
holeIn:{
x:610,y:260
},holeOut:{
x:90,
y:0
},projectile:{
x:350,y:260
}
},level2:{
holeIn:{
x:790,y:120
},holeOut:{
x:20,y:-10
},projectile:{
x:450,y:180
}
},level3:{
holeIn:{
x:50,y:10
},holeOut:{
x:730,y:30
},projectile:{
x:450,y:160
}
},level4:{
holeIn:{
x:0,y:0
},holeOut:{
x:520,y:130
},projectile:{
x:470,y:230
}
},level5:{
holeIn:{
x:200,y:370
},holeOut:{
x:15,y:460
},projectile:{
x:430,y:320
}
},level6:{
holeIn:{
x:70,y:220
},holeOut:{
x:300,y:170
},projectile:{
x:830,y:220
}
},level7:{
holeIn:{
x:670,y:310
},holeOut:{
x:150,y:440
},projectile:{
x:500,y:180
}
},level8:{
holeIn:{
x:750,
y:75
},holeOut:{
x:0,y:330
},projectile:{
x:440,y:100
}
},level9:{
holeIn:{
x:690,y:435
},holeOut:{
x:65,y:340
},projectile:{
x:780,y:220
}
},level10:{
holeIn:{
x:730,y:25
},holeOut:{
x:765,y:430
},projectile:{
x:740,y:220
}
},level11:{
holeIn:{
x:760,y:155
},holeOut:{
x:125,y:420
},projectile:{
x:600,y:50
}
},level12:{
holeIn:{
x:510,y:65
},holeOut:{
x:575,y:450
},projectile:{
x:190,y:230
}
},level13:{
holeIn:{
x:705,y:405
},holeOut:{
x:655,y:260
},projectile:{
x:370,y:220
}
},level14:{
holeIn:{
x:600,y:440
},holeOut:{
x:295,y:155
},projectile:{
x:500,
y:210
}
},level15:{
holeIn:{
x:690,y:55
},holeOut:{
x:75,y:430
},projectile:{
x:770,y:230
}
},level16:{
holeIn:{
x:20,y:205
},holeOut:{
x:745,y:405
},projectile:{
x:410,y:80
}
}
}
},initDeco:function(){
this.decoNum=0;
this.decoArry=[];
switch(this.level){
case 16:this.decoNum=4;
this.decoArry=[{
x:20,y:300
},{
x:20,y:400
},{
x:730,y:300
},{
x:730,y:200
}];
break;
case 13:this.decoNum=2;
this.decoArry=[{
x:35,y:20
},{
x:35,y:380
}];
break;
case 14:this.decoNum=2;
this.decoArry=[{
x:420,y:60
},{
x:25,y:410
}];
break;
case 15:this.decoNum=6;
this.decoArry=
[{
x:115,y:40
},{
x:315,y:40
},{
x:515,y:40
},{
x:265,y:430
},{
x:465,y:430
},{
x:665,y:430
}];
break;
default:this.decoNum=0
}this.decoConfig={
level1:{
holeIn:{
x:640,y:320
},holeOut:{
x:90,y:0
},projectile:{
x:350,y:250
}
}
};
if(0<this.decoNum)for(var b=0;
b<this.decoArry.length;
b++)ig.game.spawnEntity(EntityDecoBush,0,0,{
decoPos:this.decoArry[b]
})
},testFirst:!1,drawValueT:function(){
for(var b=ig.system.context,c=0;
c<this.lineConfig.length;
c++){
b.font="30px soup";
b.fillStyle="white";
this.lineConfig[c].t.toFixed(2);
var d=
this.lineArray[c].length;
b.fillText(d,this.lineArray[c][d-1].pos.x,this.lineArray[c][d-1].pos.y);
this.testFirst&&1==c&&(this.testFirst=!1);
b.fillText("0",this.lineArray[c][0].pos.x,this.lineArray[c][0].pos.y)
}
},bezier:function(b,c,d,e){
return[b,c,d,e]
},getArcLengthReturn:function(b){
this.len=100;
this.arcLengths=Array(this.len+1);
this.arcLengths[0]=0;
for(var c=this.getX(0,b),d=this.getY(0,b),e=0,f=1;
f<=this.len;
f+=1){
var g=this.getX(0.01*f,b),n=this.getY(0.01*f,b),c=c-g,d=d-n,e=e+Math.sqrt(c*c+d*d);

this.arcLengths[f]=e;
c=g;
d=n
}return e
},getArcLength:function(b){
this.len=100;
this.arcLengths=Array(this.len+1);
this.arcLengths[0]=0;
for(var c=this.getX(0,b),d=this.getY(0,b),e=0,f=1;
f<=this.len;
f+=1){
var g=this.getX(0.01*f,b),n=this.getY(0.01*f,b),c=c-g,d=d-n,e=e+Math.sqrt(c*c+d*d);
this.arcLengths[f]=e;
c=g;
d=n
}this.length=e
},initCurve:function(){
this.pointArray=[];
this.setLevel(this.level)
},insertArray:function(b,c,d,e){
b=this.bezier(b,c,d,e);
this.pointArray.push(b);
b=this.getArcLengthReturn(b);
this.lengthArray&&
this.lengthArray.push(b)
},map:function(b){
b*=this.arcLengths[this.len];
for(var c=0,d=this.len,e=0;
c<d;
)e=c+((d-c)/2|0),this.arcLengths[e]<b?c=e+1:d=e;
this.arcLengths[e]>b&&e--;
c=this.arcLengths[e];
return c===b?e/this.len:(e+(b-c)/(this.arcLengths[e+1]-c))/this.len
},getMx:function(b,c){
return this.getX(this.map(b),c)
},getMy:function(b,c){
return this.getY(this.map(b),c)
},getX:function(b,c){
return(1-b)*(1-b)*(1-b)*c[0].x+3*((1-b)*(1-b))*b*c[1].x+3*(1-b)*(b*b)*c[2].x+b*b*b*c[3].x
},getY:function(b,c){
return(1-
b)*(1-b)*(1-b)*c[0].y+3*((1-b)*(1-b))*b*c[1].y+3*(1-b)*(b*b)*c[2].y+b*b*b*c[3].y
},firstClear:!1,drawGradient:function(b){
var c=ig.game.hidCtx;
this.firstClear||(this.firstClear=!0,c.clearRect(0,0,canvas.width,canvas.height));
var d={
x:b[0].x,y:b[0].y
},e={
x:b[1].x,y:b[1].y
},f={
x:b[2].x,y:b[2].y
},g={
x:b[3].x,y:b[3].y
};
b=[];
for(var n=Math.PI,m=0;
200>=m;
m+=0.25){
var j=m/200,p=this.getCubicBezierXYatT(d,e,f,g,j),q=this.bezierTangent(d.x,e.x,f.x,g.x,j),j=this.bezierTangent(d.y,e.y,f.y,g.y,j),q=Math.atan2(j,
q)-n/2;
b.push({
x:p.x,y:p.y,angle:q
})
}c.lineWidth=10;
for(d=0;
d<b.length;
d++)e=b[d].x+22*Math.cos(b[d].angle),f=b[d].y+22*Math.sin(b[d].angle),g=b[d].x+22*Math.cos(b[d].angle-n),m=b[d].y+22*Math.sin(b[d].angle-n),p=c.createLinearGradient(e,f,g,m),p.addColorStop(0,"#3f3010"),p.addColorStop(0.2,"#4e3c16"),p.addColorStop(0.8,"#4e3c16"),p.addColorStop(1,"#4e3c16"),c.strokeStyle=p,c.beginPath(),c.moveTo(e,f),c.lineTo(g,m),c.stroke();
e=b[0].x+22*Math.cos(b[0].angle);
f=b[0].y+22*Math.sin(b[0].angle);
c.strokeStyle=
"#3f3010";
c.lineWidth=1.5;
c.beginPath();
c.moveTo(e,f);
for(d=1;
d<b.length;
d++)e=b[d].x+22*Math.cos(b[d].angle),f=b[d].y+22*Math.sin(b[d].angle),c.lineTo(e,f);
c.stroke();
g=b[0].x+22*Math.cos(b[0].angle+n);
m=b[0].y+22*Math.sin(b[0].angle+n);
c.strokeStyle="#3f3010";
c.lineWidth=1.5;
c.beginPath();
c.moveTo(g,m);
for(d=0;
d<b.length;
d++)g=b[d].x+22*Math.cos(b[d].angle+n),m=b[d].y+22*Math.sin(b[d].angle+n),c.lineTo(g,m);
c.stroke()
},getCubicBezierXYatT:function(b,c,d,e,f){
var g=this.CubicN(f,b.x,c.x,d.x,e.x);

b=this.CubicN(f,b.y,c.y,d.y,e.y);
return{
x:g,y:b
}
},CubicN:function(b,c,d,e,f){
var g=b*b;
return c+(3*-c+b*(3*c-c*b))*b+(3*d+b*(-6*d+3*d*b))*b+(3*e-3*e*b)*g+f*g*b
},bezierTangent:function(b,c,d,e,f){
return 3*f*f*(-b+3*c-3*d+e)+6*f*(b-2*c+d)+3*(-b+c)
},drawQuadPath:function(){
var b=ig.system.context;
b.save();
if(this.isAdjusting)this.pathImage=null;
else if(this.isCapture)b.drawImage(this.pathImage,0,0);
else{
this.firstClear=!1;
for(var c=0;
c<this.pointArray.length;
c++)this.drawGradient(this.pointArray[c],
c);
this.pathImage=new Image;
this.pathImage.src=ig.game.hidEle.toDataURL();
this.isCapture=!0
}b.restore();
if(!ig.game.paused)for(b=0;
b<this.lineArray.length;
b++){
this.lineConfig[b].t||(this.lineConfig[b].t=0);
c=this.isEndGame?0.018:this.isStopSpeed?0:this.isStartBoost?this.boostSpeed:0.004*this.control.globalSpeedRate;
this.lineConfig[b].isStop&&(c=0);
this.lineConfig[b].isEffect&&(c=this.lineConfig[b].isEffect);
var d=this.pointArray.length;
this.lineConfig[b].t+=c;
for(c=0;
c<this.lineArray[b].length;
c++){
for(var e=
this.lineConfig[b].t-0.17*c,f=0;
1<=e;
)f+=1,e-=1;
f==d&&!this.lineArray[b][c].isKill&&(this.lineArray[b][c].isKill=!0,this.killCount++,this.isEndGame||(this.isEndGame=!0,this.timer.pause()),this.killCount==this.lineArray[b].length&&(this.isEndMable||(this.isEndMable=!0),this.timer.pause(),this.showEndText("lose")));
var g=this.lineConfig[b].isStop;
if(this.lineArray[b][c].isKill)this.lineArray[b][c].isKill&&this.lineArray[b][c].updatePos(-1E3,-1E3);
else{
this.getArcLength(this.pointArray[f]);
var n=this.getMx(e,
this.pointArray[f]),e=this.getMy(e,this.pointArray[f]);
this.lineArray[b][c].updatePos(n,e,g)
}
}
}
},showEndText:function(b){
if("win"==b){
this.endTextString="WIN";
var c=this.recordLevel(b)
}else this.endTextString="LOSE",c=this.recordLevel(b);
this.endText.isEndGame=!0;
var d=this;
(new ig.TweenDef(this.endTextPos)).to({
y:ig.system.height/2
},1E3).onComplete(function(){
d.startEndGame(b,c)
}).easing(ig.Tween.Easing.Circular.EaseOut).start()
},startEndGame:function(b,c){
var d=this,e=(new ig.TweenDef(this.endTextPos)).to({
y:ig.system.height/
2
},1E3).onComplete(function(){
f.start()
}).easing(ig.Tween.Easing.Circular.EaseIn),f=(new ig.TweenDef(this.endTextPos)).to({
y:ig.system.height+100
},500).onComplete(function(){
d.gotoEndScreen(b,c)
}).easing(ig.Tween.Easing.Quadratic.EaseOut);
e.start()
},gotoEndScreen:function(b,c){
ig.game.isWin=b;
ig.game.isRecord=c;
ig.game.loadLevel(LevelEndcard)
},setLevel:function(){
var b=this.stringFile();
this.pointArray=[];
var c="level"+ig.game.level;
this.arcLen=[];
for(var d=0;
d<b[c].length;
d++){
for(var e=[],f=0;
f<
b[c][d].length;
f++)e.push(b[c][d][f]);
e[0].x+=0;
e[1].x+=0;
e[2].x+=0;
e[3].x+=0;
e[0].y+=0;
e[1].y+=0;
e[2].y+=0;
e[3].y+=0;
this.insertArray(e[0],e[1],e[2],e[3]);
e=this.calculateArcLength(e[0],e[1],e[2],e[3]);
this.arcLen.push(e)
}
},calculateArcLength:function(b,c,d,e){
var f=this.lengthTwoPoint(e,b);
b=this.lengthTwoPoint(b,c);
c=this.lengthTwoPoint(d,c);
d=this.lengthTwoPoint(e,d);
return(b+c+d+f)/2
},lengthTwoPoint:function(b,c){
var d=b.x-c.x,e=b.y-c.y;
return Math.sqrt(d*d+e*e)
},isFlashPower:!1,isPowering:!1,
updatePowerTimer:function(){
this.disableTimer&&0<this.disableTimer.delta()&&(this.disablePower(),this.disableTimer=!1);
this.powerTImer&&(0<this.powerTImer.delta()&&!this.isPowering&&(this.isPowering=!0),2<this.powerTImer.delta()&&(this.deactivePower(),this.powerTImer=!1))
},disablePower:function(){
this.isPause=this.isBackward=!1
},activePower:function(b){
this.powerTImer=new ig.Timer(2);
switch(b){
case "backward":this.control.globalSpeedRate=-1.3;
break;
case "pause":this.control.globalSpeedRate=0
}
},deactivePower:function(){
this.control.globalSpeedRate=
1
},stringFile:function(){
return{
level1:[[{
x:157,y:62
},{
x:158,y:103
},{
x:276.4,y:103
},{
x:375.5,y:103
}],[{
x:375.5,y:103
},{
x:449,y:103
},{
x:505.2,y:103
},{
x:616,y:103
}],[{
x:616,y:103
},{
x:768,y:103
},{
x:814,y:115
},{
x:825,y:175
}],[{
x:825,y:175
},{
x:827,y:204.5
},{
x:827,y:311
},{
x:827,y:415
}],[{
x:827,y:415
},{
x:827,y:466
},{
x:722.8,y:449.5
},{
x:614,y:450.5
}],[{
x:614,y:450.5
},{
x:551.7,y:449.4
},{
x:475,y:450
},{
x:374,y:449.4
}],[{
x:374,y:449.4
},{
x:201.6,y:445
},{
x:161,y:445.2
},{
x:143.3,y:415
}],[{
x:143.3,y:416
},{
x:143,
y:338.7
},{
x:154,y:244
},{
x:217.3,y:198.5
}],[{
x:217.3,y:198.5
},{
x:232,y:180.8
},{
x:344.8,y:185
},{
x:453.5,y:187.3
}],[{
x:452.5,y:187.3
},{
x:498,y:187
},{
x:583,y:185.6
},{
x:651.5,y:295.2
}]],level2:[[{
x:834.7,y:186
},{
x:837,y:252
},{
x:833,y:347.5
},{
x:830,y:426
}],[{
x:830,y:426
},{
x:837,y:469
},{
x:694,y:460.5
},{
x:617,y:464.5
}],[{
x:617,y:464.5
},{
x:505.3,y:464
},{
x:425.8,y:458.4
},{
x:376.6,y:454.5
}],[{
x:376.6,y:454.5
},{
x:283,y:424
},{
x:313.1,y:362.2
},{
x:487,y:365.8
}],[{
x:487,y:365.8
},{
x:535,y:364
},{
x:636.5,y:381
},{
x:695,
y:290
}],[{
x:695,y:290
},{
x:760,y:203
},{
x:721.6,y:125
},{
x:645,y:94
}],[{
x:645,y:94
},{
x:614,y:80
},{
x:580,y:72.4
},{
x:407.6,y:56
}],[{
x:407.6,y:56
},{
x:240,y:31
},{
x:240,y:73
},{
x:240,y:150
}],[{
x:240,y:150
},{
x:240,y:165
},{
x:240,y:239.4
},{
x:238,y:390
}],[{
x:238,y:390
},{
x:229.5,y:483.5
},{
x:148,y:558.4
},{
x:89,y:469
}],[{
x:89,y:469
},{
x:79,y:459.4
},{
x:69,y:290.3
},{
x:69,y:230
}],[{
x:69,y:230
},{
x:69,y:217
},{
x:69,y:160
},{
x:69,y:20
}]],level3:[[{
x:783,y:90.6
},{
x:783,y:169.3
},{
x:783,y:249
},{
x:783,y:335
}],[{
x:783,y:335
},
{
x:785.8,y:424.4
},{
x:773,y:497
},{
x:665,y:511.4
}],[{
x:665,y:511.4
},{
x:583,y:502.5
},{
x:576,y:388
},{
x:640.4,y:313.3
}],[{
x:640.4,y:313.3
},{
x:648.7,y:301
},{
x:712.7,y:168
},{
x:611.2,y:109.7
}],[{
x:611.2,y:109.7
},{
x:585.7,y:96.2
},{
x:423.3,y:79.3
},{
x:380.3,y:120.3
}],[{
x:380.3,y:120.3
},{
x:360,y:144.5
},{
x:281.4,y:233.5
},{
x:402,y:311.4
}],[{
x:402,y:311.4
},{
x:437.2,y:334
},{
x:585,y:395
},{
x:452,y:440
}],[{
x:452,y:440
},{
x:432,y:450
},{
x:280,y:470
},{
x:214,y:440
}],[{
x:214,y:440
},{
x:104,y:400
},{
x:104,y:380
},{
x:134,y:245
}],
[{
x:134,y:245
},{
x:164,y:205
},{
x:164,y:145
},{
x:104,y:55
}]],level4:[[{
x:47,y:53
},{
x:204.5,y:119
},{
x:205,y:168
},{
x:170,y:229
}],[{
x:170,y:229
},{
x:125,y:326
},{
x:203,y:372
},{
x:283,y:423
}],[{
x:283,y:423
},{
x:310,y:440
},{
x:425,y:463
},{
x:520,y:472
}],[{
x:520,y:472
},{
x:660,y:468
},{
x:740.5,y:446
},{
x:781.4,y:426
}],[{
x:781.4,y:426
},{
x:867,y:358
},{
x:879,y:275
},{
x:835,y:191
}],[{
x:835,y:191
},{
x:734,y:74
},{
x:690,y:84
},{
x:626,y:82
}],[{
x:626,y:82
},{
x:551,y:86
},{
x:462,y:86
},{
x:388,y:110
}],[{
x:388,y:110
},{
x:320,y:144
},
{
x:266,y:183
},{
x:339,y:308
}],[{
x:339,y:308
},{
x:385,y:373
},{
x:409,y:410
},{
x:543,y:402
}],[{
x:543,y:402
},{
x:579,y:398
},{
x:740,y:420
},{
x:749,y:320
}],[{
x:749,y:320
},{
x:753,y:210
},{
x:724,y:240
},{
x:603,y:183
}]],level5:[[{
x:69.5,y:510
},{
x:69,y:397
},{
x:92,y:331
},{
x:116,y:285
}],[{
x:116,y:285
},{
x:161,y:185
},{
x:212,y:138
},{
x:269,y:104
}],[{
x:269,y:104
},{
x:341.6,y:81
},{
x:441,y:76.5
},{
x:502.4,y:76.5
}],[{
x:502.4,y:76.5
},{
x:596.5,y:77.4
},{
x:684,y:74
},{
x:752,y:95
}],[{
x:752,y:95
},{
x:803,y:120
},{
x:834,y:170.2
},{
x:848.5,
y:306
}],[{
x:848.5,y:306
},{
x:867,y:454
},{
x:848,y:503
},{
x:763,y:505
}],[{
x:763,y:505
},{
x:645,y:497
},{
x:685,y:391.7
},{
x:683.4,y:322.4
}],[{
x:684.5,y:322
},{
x:685.7,y:267
},{
x:753,y:177.5
},{
x:597,y:180
}],[{
x:597,y:180
},{
x:501,y:178
},{
x:410,y:181
},{
x:351,y:220
}],[{
x:351,y:220
},{
x:295.6,y:273.8
},{
x:263.7,y:342
},{
x:262.6,y:451.5
}]],level6:[[{
x:127,y:265
},{
x:156,y:86
},{
x:213.6,y:102
},{
x:248,y:96
}],[{
x:248,y:96
},{
x:380,y:85
},{
x:449,y:85
},{
x:501,y:85
}],[{
x:501,y:85
},{
x:597,y:86
},{
x:692,y:76
},{
x:717,y:96
}],[{
x:717,
y:96
},{
x:838,y:181
},{
x:770,y:182
},{
x:767,y:297
}],[{
x:767,y:297
},{
x:823,y:416
},{
x:811,y:493
},{
x:724,y:487
}],[{
x:724,y:487
},{
x:596,y:478
},{
x:549,y:479
},{
x:484,y:476.5
}],[{
x:484,y:476.5
},{
x:411,y:477
},{
x:348,y:477
},{
x:237,y:476
}],[{
x:237,y:476
},{
x:82,y:489
},{
x:92,y:373
},{
x:181.4,y:349.5
}],[{
x:181.4,y:349.5
},{
x:250,y:336
},{
x:362,y:368
},{
x:435,y:352
}],[{
x:435,y:352
},{
x:498.6,y:341
},{
x:630,y:356
},{
x:607,y:252
}],[{
x:607,y:252
},{
x:586,y:194
},{
x:497.5,y:231
},{
x:375,y:225
}]],level7:[[{
x:202,y:493
},{
x:163,y:491
},
{
x:77,y:451
},{
x:73,y:323
}],[{
x:73,y:323
},{
x:73,y:323
},{
x:44,y:133
},{
x:127,y:100
}],[{
x:127,y:100
},{
x:242,y:71
},{
x:366,y:100
},{
x:331,y:156
}],[{
x:331,y:156
},{
x:287,y:212.6
},{
x:165,y:262
},{
x:229.6,y:338
}],[{
x:229.6,y:338
},{
x:283,y:420
},{
x:352,y:464
},{
x:422,y:481
}],[{
x:422,y:481
},{
x:488,y:481
},{
x:572.5,y:475.7
},{
x:672,y:472
}],[{
x:672,y:472
},{
x:803,y:481
},{
x:886,y:451
},{
x:848,y:377
}],[{
x:848,y:377
},{
x:834,y:310
},{
x:821,y:233
},{
x:792,y:125
}],[{
x:792,y:125
},{
x:774,y:65
},{
x:693,y:44
},{
x:573.4,y:90.5
}],[{
x:573.4,
y:90.5
},{
x:506,y:131
},{
x:431,y:186
},{
x:373,y:244
}],[{
x:373,y:244
},{
x:291,y:316
},{
x:341,y:400
},{
x:466,y:389
}],[{
x:466,y:389
},{
x:574,y:391
},{
x:653,y:393
},{
x:722,y:372
}]],level8:[[{
x:53,y:389
},{
x:175.7,y:419
},{
x:227.7,y:451.4
},{
x:289,y:467
}],[{
x:289,y:467
},{
x:358,y:481.6
},{
x:442.6,y:487.3
},{
x:535,y:491
}],[{
x:535,y:491
},{
x:616,y:483
},{
x:659,y:479
},{
x:773,y:422
}],[{
x:773,y:422
},{
x:909,y:364
},{
x:761,y:256
},{
x:709,y:327
}],[{
x:709,y:327
},{
x:636,y:433
},{
x:533,y:420
},{
x:497,y:420
}],[{
x:497,y:420
},{
x:400,y:412
},
{
x:337,y:404
},{
x:258,y:366
}],[{
x:258,y:366
},{
x:158,y:294
},{
x:300,y:254
},{
x:384.2,y:296
}],[{
x:384.2,y:296
},{
x:489,y:352
},{
x:562,y:321
},{
x:618,y:275
}],[{
x:618,y:275
},{
x:663,y:235
},{
x:672,y:156
},{
x:799,y:133
}]],level9:[[{
x:717,y:492
},{
x:615,y:527.4
},{
x:550,y:474
},{
x:639.3,y:367.2
}],[{
x:639.3,y:367.2
},{
x:682.3,y:296
},{
x:765,y:257
},{
x:784,y:172
}],[{
x:784,y:172
},{
x:814,y:44
},{
x:660,y:112
},{
x:614,y:159
}],[{
x:614,y:159
},{
x:553,y:231
},{
x:523,y:296
},{
x:487,y:356
}],[{
x:487,y:356
},{
x:403,y:490.7
},{
x:347.5,y:500.3
},
{
x:295.6,y:469.6
}],[{
x:295.6,y:469.6
},{
x:235,y:427
},{
x:257,y:339.5
},{
x:353,y:264
}],[{
x:353,y:264
},{
x:453,y:201
},{
x:540,y:130
},{
x:423,y:103
}],[{
x:423,y:103
},{
x:371,y:95
},{
x:302,y:121
},{
x:201,y:190
}],[{
x:201,y:190
},{
x:151,y:227
},{
x:112,y:308
},{
x:121,y:404
}]],level10:[[{
x:816,y:476
},{
x:672.4,y:480
},{
x:597.4,y:480
},{
x:570,y:480
}],[{
x:570,y:480
},{
x:449.3,y:480
},{
x:375,y:480
},{
x:324,y:480
}],[{
x:324,y:480
},{
x:82,y:480
},{
x:107,y:496
},{
x:107,y:473
}],[{
x:107,y:473
},{
x:107,y:365.4
},{
x:107,y:293
},{
x:107,y:225
}],
[{
x:107,y:225
},{
x:99,y:56
},{
x:220.4,y:56
},{
x:215.4,y:149.6
}],[{
x:215.4,y:149.6
},{
x:215.4,y:228
},{
x:215.4,y:304
},{
x:215.4,y:388
}],[{
x:215.4,y:388
},{
x:232,y:423
},{
x:360,y:423
},{
x:430,y:423
}],[{
x:430,y:423
},{
x:511.5,y:423
},{
x:654.7,y:423
},{
x:596,y:365
}],[{
x:596,y:365
},{
x:541,y:306
},{
x:488,y:253
},{
x:417,y:187
}],[{
x:417,y:187
},{
x:356,y:121
},{
x:327,y:74
},{
x:520,y:78
}],[{
x:520,y:78
},{
x:610,y:78
},{
x:708,y:78
},{
x:770,y:78
}]],level11:[[{
x:168,y:460
},{
x:155.4,y:410
},{
x:161,y:341.4
},{
x:181,y:219
}],[{
x:181,y:219
},
{
x:183,y:197
},{
x:231,y:-10
},{
x:300,y:108
}],[{
x:300,y:108
},{
x:335,y:187
},{
x:336,y:272
},{
x:354,y:343
}],[{
x:354,y:343
},{
x:369,y:412
},{
x:448,y:450
},{
x:540,y:456
}],[{
x:540,y:456
},{
x:652,y:459
},{
x:753,y:451
},{
x:791,y:447
}],[{
x:791,y:447
},{
x:933,y:423
},{
x:868,y:327
},{
x:776,y:331
}],[{
x:776,y:331
},{
x:649,y:324
},{
x:704,y:323
},{
x:533,y:325
}],[{
x:533,y:325
},{
x:414,y:309
},{
x:444,y:224
},{
x:574,y:230
}],[{
x:574,y:230
},{
x:674,y:230
},{
x:746,y:235
},{
x:816,y:206
}]],level12:[[{
x:607,y:495
},{
x:472.3,y:440.6
},{
x:423.2,
y:428.4
},{
x:382,y:414
}],[{
x:382,y:414
},{
x:276,y:384
},{
x:221.5,y:444.5
},{
x:163,y:451
}],[{
x:163,y:451
},{
x:44,y:486
},{
x:72.3,y:350.5
},{
x:77,y:274
}],[{
x:77,y:274
},{
x:86.4,y:168.4
},{
x:109,y:50
},{
x:168,y:76
}],[{
x:168,y:76
},{
x:219,y:90
},{
x:300,y:149
},{
x:381,y:203
}],[{
x:381,y:203
},{
x:442,y:242
},{
x:508,y:285
},{
x:589,y:342
}],[{
x:589,y:342
},{
x:677,y:394
},{
x:751,y:462
},{
x:802,y:394
}],[{
x:802,y:394
},{
x:872,y:335
},{
x:910,y:272
},{
x:771,y:215
}],[{
x:771,y:215
},{
x:705,y:181
},{
x:654,y:155
},{
x:554,y:107
}]],level13:[[{
x:721,
y:314
},{
x:865,y:302
},{
x:902,y:291
},{
x:909,y:206
}],[{
x:909,y:206
},{
x:909,y:106
},{
x:812,y:63
},{
x:725,y:143
}],[{
x:725,y:143
},{
x:645,y:199
},{
x:583,y:195
},{
x:506,y:114
}],[{
x:506,y:114
},{
x:464,y:69
},{
x:361,y:82
},{
x:287,y:171
}],[{
x:287,y:171
},{
x:261,y:198
},{
x:197,y:203
},{
x:85,y:87
}],[{
x:79,y:438
},{
x:177,y:330
},{
x:250,y:321
},{
x:287,y:371
}],[{
x:287,y:371
},{
x:362,y:472
},{
x:435,y:489
},{
x:494,y:448
}],[{
x:494,y:448
},{
x:585,y:388
},{
x:651,y:401
},{
x:729,y:443
}]],level14:[[{
x:353,y:217
},{
x:358,y:311
},{
x:416,y:380
},
{
x:493,y:401.2
}],[{
x:493.3,y:401.6
},{
x:546.6,y:409.2
},{
x:626.4,y:417.8
},{
x:731,y:361
}],[{
x:731,y:361
},{
x:827,y:315
},{
x:837,y:226
},{
x:727,y:176
}],[{
x:727,y:176
},{
x:652,y:150
},{
x:587,y:130
},{
x:491,y:126
}],[{
x:81,y:486
},{
x:81,y:381
},{
x:81,y:321
},{
x:81,y:238
}],[{
x:81,y:238
},{
x:74,y:123
},{
x:128,y:49
},{
x:205,y:78
}],[{
x:205,y:78
},{
x:279,y:121
},{
x:259,y:217
},{
x:263,y:310
}],[{
x:263,y:310
},{
x:272,y:402
},{
x:276,y:456
},{
x:400,y:482
}],[{
x:400,y:482
},{
x:491,y:510
},{
x:564,y:509
},{
x:648,y:499
}]],level15:[[{
x:134,
y:486
},{
x:55,y:454
},{
x:27,y:376
},{
x:45,y:280
}],[{
x:45,y:280
},{
x:56,y:215
},{
x:74,y:168
},{
x:184,y:93
}],[{
x:334,y:486
},{
x:255,y:454
},{
x:227,y:376
},{
x:245,y:280
}],[{
x:245,y:280
},{
x:256,y:215
},{
x:274,y:168
},{
x:384,y:93
}],[{
x:534,y:486
},{
x:455,y:454
},{
x:427,y:376
},{
x:445,y:280
}],[{
x:445,y:280
},{
x:456,y:215
},{
x:474,y:168
},{
x:584,y:93
}],[{
x:734,y:486
},{
x:655,y:454
},{
x:627,y:376
},{
x:645,y:280
}],[{
x:645,y:280
},{
x:656,y:215
},{
x:674,y:168
},{
x:784,y:93
}]],level16:[[{
x:805,y:460
},{
x:670,y:460
},{
x:600,y:460
},{
x:560,
y:460
}],[{
x:560,y:460
},{
x:460,y:460
},{
x:390,y:460
},{
x:315,y:460
}],[{
x:315,y:460
},{
x:250,y:460
},{
x:180,y:460
},{
x:70,y:460
}],[{
x:805,y:360
},{
x:670,y:360
},{
x:600,y:360
},{
x:560,y:360
}],[{
x:560,y:360
},{
x:460,y:360
},{
x:390,y:360
},{
x:315,y:360
}],[{
x:315,y:360
},{
x:250,y:360
},{
x:180,y:360
},{
x:70,y:360
}],[{
x:805,y:260
},{
x:670,y:260
},{
x:600,y:260
},{
x:560,y:260
}],[{
x:560,y:260
},{
x:460,y:260
},{
x:390,y:260
},{
x:315,y:260
}],[{
x:315,y:260
},{
x:250,y:260
},{
x:180,y:260
},{
x:70,y:260
}]]
}
}
});
EntityDecoBush=ig.Entity.extend({
zIndex:4700,
holeImg3:new ig.Image("media/graphics/game/hole-bush.png"),type:ig.Entity.TYPE.B,isBush:!0,size:{
x:30,y:30
},init:function(b,c,d){
this.parent(b,c,d);
this.pos.x=this.decoPos.x+45;
this.pos.y=this.decoPos.y+45
},update:function(){
this.parent()
},draw:function(){
this.parent();
this.holeImg3.draw(this.decoPos.x,this.decoPos.y)
}
});
EntityEndText=ig.Entity.extend({
zIndex:5100,init:function(b,c,d){
this.parent(b,c,d);
this.isEndGame=!1
},update:function(){
this.parent()
},draw:function(){
this.parent();
var b=ig.system.context;

this.isEndGame&&(b.fillStyle="rgba(0,0,0,0.4)",b.fillRect(0,0,ig.system.width,ig.system.height));
b.font="65px soup";
b.fillStyle="#ffdd40";
b.textAlign="center";
b.fillText(this.control.endTextString,this.control.endTextPos.x,this.control.endTextPos.y)
}
});
EntityCircleAdjust=ig.Entity.extend({
type:ig.Entity.TYPE.A,zIndex:100001,size:{
x:41,y:44
},knob:new ig.AnimationSheet("media/graphics/game/slider-knot.png",41,44),ignorePause:!0,isClicked:!1,init:function(b,c,d){
this.parent(b,c,d);
this.anims.idle=new ig.Animation(this.knob,
0,[0],!0);
this.currentAnim=this.anims.idle;
this.pos.x=this.touchPoint.x;
this.pos.y=this.touchPoint.y;
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]
},update:function(){
this.parent()
},draw:function(){
this.parent()
},clicked:function(){

},released:function(){
this.control.isCapture=!1;
this.control.isAdjusting=!1
},clicking:function(){
this.pos.x=this.pointer.pos.x;
this.pos.y=this.pointer.pos.y;
this.control.pointArray[this.num][this.num2].x=this.pos.x;
this.control.pointArray[this.num][this.num2].y=
this.pos.y;
this.control.isAdjusting=!0;
var b=this.control.pointArray[this.num];
console.log(this.control.calculateArcLength(b[0],b[1],b[2],b[3]))
},leave:function(){

}
})
});
ig.baked=!0;

ig.module("game.entities.game-marble-path-editor").requires("impact.entity").defines(function(){
EntityGameMarblePathEditor=ig.Entity.extend({
zIndex:1600,pos:new Vector2(0,0),size:new Vector2(20,20),color:new ColorRGB(125,255,125,1),marbleArray:[],lineArray:[],lineConfig:[],lengthArray:[],killCount:0,isEndGame:!1,isEndMable:!1,pathImage:null,isCapture:!1,isStartBoost:!0,boostSpeed:0.018,holeImg:new ig.Image("media/graphics/game/hole-greenland.png"),holeImg2:new ig.Image("media/graphics/game/hole-lava.png"),
holeImg3:new ig.Image("media/graphics/game/hole-bush.png"),init:function(b,c,d){
this.parent(b,c,d);
this.pos=new Vector2(0,0);
this.circle={
centerX:250,centerY:250,radius:125,angle:0
};
this.radiusInc=2;
this.curveArray=[];
this.curveCounter=0;
this.contantSpeed=0.001;
this.ball={
x:0,y:0,speed:this.contantSpeed,t:0
};
this.isStopSpeed=this.isReversed=!1;
this.level=ig.game.level;
ig.game.map=12<this.level?"sand":8<this.level?"rock":4<this.level?"lake":"mountain";
this.themes=ig.game.map;
this.addButton=ig.game.spawnEntity(EntityAddButton,
0,0,{
control:this
});
this.testButton=ig.game.spawnEntity(EntityTestButton,0,0,{
control:this
});
this.isSpawnMarable=!0;
this.initCurve();
this.spawnTimer=new ig.Timer(5);
this.startBoostTimer=new ig.Timer(3);
switch(ig.game.map){
case "mountain":this.holeImgSet=this.holeImg;
break;
case "lake":this.holeImgSet=this.holeImg2;
break;
case "rock":this.holeImgSet=this.holeImg;
break;
case "sand":this.holeImgSet=this.holeImg2
}ig.game.isWin=!1;
this.endTextPos={
x:ig.system.width/2,y:-500
};
this.endTextString="";
for(b=0;
b<
this.pointArray.length;
b++)for(c=0;
c<this.pointArray[b].length;
c++)ig.game.spawnEntity(EntityCircleAdjust,0,0,{
control:this,num:b,num2:c,touchPoint:this.pointArray[b][c]
});
b=[[{
x:71,y:88
},{
x:73,y:165
},{
x:173,y:162
},{
x:275,y:146
}],[{
x:275,y:146
},{
x:349,y:127
},{
x:419,y:110
},{
x:507,y:143
}]];
for(c=0;
c<b.length;
c++)this.manualAddLine(b[c])
},isTestReady:!0,spawnFakeMarble:function(){
this.isTestReady&&(this.spawnMarble(),this.isTestReady=!1)
},spawnMarble:function(){
var b=20;
this.isSpawnMarable=!0;
switch(this.level){
case 1:b=
15;
break;
case 2:b=16;
break;
case 3:b=16;
break;
case 4:b=16;
break;
case 5:case 6:case 7:case 8:b=22;
break;
case 9:case 10:b=19;
break;
case 11:case 12:b=24;
break;
case 13:case 14:b=22;
break;
case 14:b=24;
break;
case 15:case 16:b=18
}this.lineArray=[];
this.lineConfig=[];
this.isEndMable=!1;
this.killCount=0;
this.isStartBoost=this.isEndGame=!1;
this.lineArray.push([]);
this.lineConfig.push({
num:0,t:0,isStop:!1,isEffect:!1
});
for(var c=this.colorGenerator(b),d=0;
d<b;
d++)this.lineArray[0].push(ig.game.spawnEntity(EntityGameMarble,
0,0,{
control:this,line:0,num:d,isProjectile:!1,color:c[d]
}));
this.refreshLineIndex()
},refreshLineIndex:function(){
for(var b=0;
b<this.lineArray.length;
b++)for(var c=0;
c<this.lineArray[b].length;
c++)this.lineArray[b][c].arrIndex=c
},refreshMarbleNum:function(){
for(var b=0;
b<this.lineArray.length;
b++)for(var c=0;
c<this.lineArray[b].length;
c++)this.lineArray[b][c].num=c
},spawn2Marble:function(){
this.isSpawnMarable=!0;
this.lineArray.push([]);
this.lineConfig.push({
num:1,t:0,isStop:!1,isEffect:!1
});
for(var b=
this.colorGenerator(3),c=0;
3>c;
c++)this.lineArray[1].push(ig.game.spawnEntity(EntityGameMarble,0,0,{
control:this,line:1,num:c,isProjectile:!1,color:b[c]
}))
},colorGenerator:function(b){
switch(this.level){
case 1:case 2:case 3:case 4:this.setColor=["red","blue","green"];
break;
case 5:case 6:case 7:case 8:this.setColor=["red","blue","green","purple"];
break;
case 9:case 10:case 11:case 12:this.setColor=["red","blue","green","purple","yellow"];
break;
case 13:case 14:case 15:case 16:this.setColor=["red","blue",
"green","purple","yellow"];
break;
default:this.setColor=["red","blue","green","purple","yellow"]
}for(var c=[],d=0;
d<b;
d++){
var e=this.setColor.length,e=Math.floor(Math.random()*e)+0;
1<d?this.setColor[e]==c[d-1]&&this.setColor[e]==c[d-2]?d--:c.push(this.setColor[e]):c.push(this.setColor[e])
}getColorArray2="green green red blue red blue yellow red blue green green yellow red green blue".split(" ");
getColorArray3="red blue blue blue red blue blue blue blue red blue blue blue red blue blue blue red blue blue blue".split(" ");

return c
},checkThreePair:function(b,c,d){
if(this.lineArray[b]){
this.refreshMarbleNum();
this.testFirst=!0;
var e=!1;
d||(d=0);
for(var f=d,g=!1;
!g;
)if(0<f){
var n=this.lineArray[b][f],m=this.lineArray[b][f-1];
n&&m?n.color==m.color?f--:g=!0:g=!0
}else-1==f&&-1==d?d=f=0:g=!0;
for(m=!1;
!m;
)d<this.lineArray[b].length-1?(n=this.lineArray[b][d],(g=this.lineArray[b][d+1])&&n?n.color==g.color?d++:m=!0:m=!0):m=!0;
for(n=0;
n<this.lineArray[b].length;
n++);
for(;
f<d;
f++)if(0<=f){
if(this.lineArray[b][f])var j=this.lineArray[b][f].color;

else{
this.refreshMarbleNum();
break
}for(var p=f,g=!1,n=0,m=[];
!g;
)this.lineArray[b][p].color==j?(n++,m.push(p)):g=!0,p++,p>=this.lineArray[b].length&&(g=!0);
if(3<=n){
m.reverse();
for(var e=this.lineArray[b][m[0]],j=100*n*(1+this.numChain),p=this.numChain,q="",g=0;
g<m.length;
g++)if(this.lineArray[b][m[g]]){
this.lineArray[b][m[g]].powerType&&(q=this.lineArray[b][m[g]].powerType);
if(g==m.length-1){
var r=m[g]-1;
this.lineArray[b][r]&&this.lineArray[b][r].isStone&&(2==this.lineArray[b][r].stoneCount?this.lineArray[b][r].stoneCount=
1:1==this.lineArray[b][r].stoneCount&&(this.lineArray[b][r].stoneCount=0,this.lineArray[b][r].isStone=!1),n--)
}else 0==g&&this.lineArray[b][m[g]+1]&&this.lineArray[b][m[g]+1].isStone&&(2==this.lineArray[b][m[g]+1].stoneCount?this.lineArray[b][m[g]+1].stoneCount=1:1==this.lineArray[b][m[g]+1].stoneCount&&(this.lineArray[b][m[g]+1].stoneCount=0,this.lineArray[b][m[g]+1].isStone=!1),n--);
this.lineArray[b][m[g]].isIce?(this.lineArray[b][m[g]].isIce=!1,n--):this.lineArray[b][m[g]].isStone||(this.lineArray[b][m[g]].breakMarble(),
this.lineArray[b].splice(m[g],1))
}c?this.seperateLine(b,f,n):this.seperateLine(b,f,n-1);
ig.game.score+=j;
this.control.scoreText.scoreTween(j,e,q,p);
e=!0;
this.refreshSetColor();
this.projectile.changeBall();
this.setLine();
this.refreshMarbleNum()
}
}e&&ig.soundHandler.sfxPlayer.play("crackSound");
ig.soundHandler.sfxPlayer.play("hitSound");
this.refreshLineIndex();
this.checkEmptyArray();
for(g=0;
g<this.lineConfig.length;
g++)g==this.lineConfig.length-1&&this.lineConfig[g].isStop&&(this.lineConfig[g].isStop=
!1);
return e
}if(0<b){
b-=1;
for(c=0;
c<this.lineArray[b].length;
c++)this.checkThreePair(b,!1,c)
}else console.error("Still not found, return")
},numChain:0,chainTween:function(b){
this.numChain+=1;
this.lineConfig[b].isEffect=-0.001;
var c=this;
this.tweenEffect=(new ig.TweenDef(this.lineConfig[b])).to({
isEffect:-0.02
},1E3).onComplete(function(){
c.numChain=0
}).easing(ig.Tween.Easing.Cubic.EaseOut);
this.tweenEffect.start()
},bangTween:function(b,c){
this.lineConfig[b].isEffect=0.01;
this.lineConfig[c].isEffect=
-0.015;
this.tweenEffect=(new ig.TweenDef(this.lineConfig[b])).to({
isEffect:0
},200).onComplete(function(){
this.isEffect=!1
}).easing(ig.Tween.Easing.Cubic.EaseIn);
this.tweenEffect2=(new ig.TweenDef(this.lineConfig[c])).to({
isEffect:0
},200).onComplete(function(){
this.isEffect=!1
}).easing(ig.Tween.Easing.Cubic.EaseIn);
this.tweenEffect.start();
this.tweenEffect2.start()
},bangTween2:function(b,c){
this.lineConfig[b].isEffect=0.001;
this.lineConfig[c].isEffect=-0.005;
this.tweenEffect=(new ig.TweenDef(this.lineConfig[b])).to({
isEffect:0
},
150).onComplete(function(){
this.isEffect=!1
}).easing(ig.Tween.Easing.Cubic.EaseOut);
this.tweenEffect2=(new ig.TweenDef(this.lineConfig[c])).to({
isEffect:0
},150).onComplete(function(){
this.isEffect=!1
}).easing(ig.Tween.Easing.Cubic.EaseOut);
this.tweenEffect.start();
this.tweenEffect2.start()
},headTween:function(b,c){
this.tweenEffect3=(new ig.TweenDef(this.lineConfig[b])).to({
t:c
},100).onComplete(function(){

}).easing(ig.Tween.Easing.Sinusoidal.EaseOut);
this.tweenEffect3.start()
},printArray:function(){
for(var b=
0;
b<this.lineArray.length;
b++)for(var c=0;
c<this.lineArray[b].length;
c++);

},checkEmptyArray:function(){
for(var b=0;
b<this.lineArray.length;
b++)0>=this.lineArray[b].length&&(this.lineArray.splice(b,1),this.lineConfig.splice(b,1))
},seperateLine:function(b,c,d){
var e=this.lineArray[b].length,f=c-1;
if(0<=f&&c<e){
for(f=0;
f<c;
f++);
this.lineConfig[b].isStop=!0;
d||(d=2);
f=!1;
b+1!=this.lineArray.length&&(f=!0);
this.lineConfig.splice(b+1,0,{
num:b+1,t:this.lineConfig[b].t-0.17*(c+d),isStop:f,isEffect:!1
});
this.lineArray.splice(b+
1,0,[]);
for(f=c;
f<e;
f++)this.lineArray[b+1].push(this.lineArray[b][f]);
this.lineArray[b].splice(c,e-c);
c=this.lineArray[b].length-1;
d=this.lineArray[b].length-2;
if(this.lineArray[b][c])var g=this.lineArray[b][c].color;
if(this.lineArray[b][d])var n=this.lineArray[b][d].color;
if(this.lineArray[b+1][0])var m=this.lineArray[b+1][0].color;
if(this.lineArray[b+1][1])var j=this.lineArray[b+1][1].color;
g==n&&n==m?this.chainTween(b,b+1):g==m&&m==j&&this.chainTween(b,b+1)
}else!(0<=f)&&c<e&&(this.lineConfig[b].t-=
0.17*d)
},seperateLine2:function(b,c,d){
d||(d=0);
for(var e=d,f=!1;
!f;
)if(0<e){
var g=this.lineArray[b][e],n=this.lineArray[b][e-1];
g&&n?g.color==n.color?e--:f=!0:f=!0
}else f=!0;
for(f=!1;
!f;
)d<this.lineArray[b].length-1?(g=this.lineArray[b].length-1,g=this.lineArray[b][d],g.color==this.lineArray[b][d+1].color?d++:f=!0):f=!0;
g=this.lineArray[b].length;
if(0<=e-1&&e<g){
for(d=0;
d<e;
d++);
this.lineConfig[b].isStop=!0;
c||(c=2);
d=!1;
b+1!=this.lineArray.length&&(d=!0);
this.lineConfig.splice(b+1,0,{
num:b+1,t:this.lineConfig[b].t-
0.17*(e+c),isStop:d,isEffect:!1
});
this.lineArray.splice(b+1,0,[]);
for(d=e;
d<g;
d++)this.lineArray[b+1].push(this.lineArray[b][d]);
this.lineArray[b].splice(e,g-e);
this.bangTween2(b,b+1);
c=this.lineArray[b].length-1;
e=this.lineArray[b].length-2;
if(this.lineArray[b][c])var m=this.lineArray[b][c].color;
if(this.lineArray[b][e])var j=this.lineArray[b][e].color;
if(this.lineArray[b+1][0])var p=this.lineArray[b+1][0].color;
if(this.lineArray[b+1][1])var q=this.lineArray[b+1][1].color;
m==j&&j==p?this.chainTween(b,
b+1):m==p&&p==q&&this.chainTween(b,b+1)
}
},setLine:function(){
for(var b=0;
b<this.lineArray.length;
b++)for(var c=this.lineArray[b].length,d=0;
d<c;
d++)this.lineArray[b][d].line=b
},refreshSetColor:function(){
this.setColor=[];
for(var b=0;
b<this.lineConfig.length;
b++)for(var c=0;
c<this.lineArray[b].length;
c++){
for(var d=!1,e=0;
e<this.setColor.length;
e++)this.lineArray[b][c].color==this.setColor[e]&&(d=!0,e=99);
if(!d)try{
this.setColor.push(this.lineArray[b][c].color)
}catch(f){

}
}
},update:function(){
this.parent();

if(0!=this.lineArray.length){
this.isSpawnMarable||this.spawnMarble();
this.spawnTimer&&0<this.spawnTimer.delta()&&(this.spawnTimer=!1);
this.startBoostTimer&&(0<this.startBoostTimer.delta()?this.startBoostTimer=this.isStartBoost=!1:this.boostSpeed=0.004<this.boostSpeed?this.boostSpeed-1E-4:0.004);
this.checkConnect();
if(this.timer){
var b=this.timer.delta();
ig.game.time=Math.floor(b)
}else this.timer=new ig.Timer;
this.updatePowerTimer();
0==this.lineArray.length&&!this.isEndGame2&&(this.isEndGame2=!0,this.timer.pause(),
this.showEndText("win"))
}
},testValue1:0,testValue2:0,testValue3:0,recordLevel:function(b){
var c=this.level,d=new WebStorage({
collection:"currLevel",namespace:"dinoEggDefendUnlockLevel"
}),e=d.get("currLevel");
return"win"==b&&e<=c?(b=c+1,d.set(b,"currLevel").commit().get(b),!0):!1
},checkKill:function(){
for(var b=0;
b<this.lineArray.length;
b++)for(var c=0;
c<this.lineArray[b].length;
c++);

},checkConnect:function(){
if(1<this.lineConfig.length){
for(var b=this.lineConfig.length,c=[],d=0;
d<b;
d++)this.lineConfig[d].isStop&&
c.push({
t:this.lineConfig[d].t-0.17*this.lineArray[d].length,index:d
});
for(d=0;
d<c.length;
d++)if(b=d+1,this.lineConfig[b]){
if(this.lineConfig[b].t&&this.lineConfig[b].t>c[d].t){
var e=this.lineArray[c[d].index].length;
this.lineArray[b]=this.lineArray[c[d].index].concat(this.lineArray[b]);
this.lineConfig[b].t=this.lineConfig[c[d].index].t;
this.lineConfig.splice(c[d].index,1);
this.lineArray.splice(c[d].index,1);
this.refreshLineIndex();
this.setLine();
this.checkThreePair(b-1,!0,e);
this.testFirst=!1;
this.refreshLineIndex();

this.setLine();
break
}
}else{
console.error("ERROR HERE");
break
}
}
},imgBall:new ig.Image("media/graphics/game/blue-single.png"),draw:function(){
this.parent();
var b=ig.system.context;
this.drawQuadPath();
b.font="25px soup";
b.fillStyle="white";
b.fillText(_STRINGS.Game.Score+": "+ig.game.score,280,30);
b.fillText(_STRINGS.Game.Time+": "+ig.game.time,480,30);
b.fillText(_STRINGS.Game.Shots+": "+ig.game.shots,680,30);
if(0<this.circleAdjustArray.length)for(var c=0;
c<this.circleAdjustArray.length;
c++)for(var d=
0;
d<this.circleAdjustArray[c].length;
d++)this.circleAdjustArray[c][d].visible&&(0==d?(b.beginPath(),b.strokeStyle="black",b.moveTo(this.circleAdjustArray[c][d].pos.x,this.circleAdjustArray[c][d].pos.y)):(b.lineTo(this.circleAdjustArray[c][d].pos.x,this.circleAdjustArray[c][d].pos.y),3==d&&b.stroke()))
},initConfig:function(){
this.uiConfig={
level1:{
holeIn:{
x:610,y:260
},holeOut:{
x:90,y:0
},projectile:{
x:350,y:260
}
},level2:{
holeIn:{
x:790,y:120
},holeOut:{
x:20,y:-10
},projectile:{
x:450,y:180
}
},level3:{
holeIn:{
x:50,
y:10
},holeOut:{
x:730,y:30
},projectile:{
x:450,y:160
}
},level4:{
holeIn:{
x:0,y:0
},holeOut:{
x:520,y:130
},projectile:{
x:470,y:230
}
},level5:{
holeIn:{
x:200,y:370
},holeOut:{
x:15,y:460
},projectile:{
x:430,y:320
}
},level6:{
holeIn:{
x:70,y:220
},holeOut:{
x:300,y:170
},projectile:{
x:830,y:220
}
},level7:{
holeIn:{
x:670,y:310
},holeOut:{
x:150,y:440
},projectile:{
x:500,y:180
}
},level8:{
holeIn:{
x:750,y:75
},holeOut:{
x:0,y:330
},projectile:{
x:440,y:100
}
},level9:{
holeIn:{
x:690,y:435
},holeOut:{
x:65,y:340
},projectile:{
x:780,y:220
}
},
level10:{
holeIn:{
x:730,y:25
},holeOut:{
x:765,y:430
},projectile:{
x:740,y:220
}
},level11:{
holeIn:{
x:760,y:155
},holeOut:{
x:125,y:420
},projectile:{
x:600,y:50
}
},level12:{
holeIn:{
x:510,y:65
},holeOut:{
x:575,y:450
},projectile:{
x:190,y:230
}
},level13:{
holeIn:{
x:705,y:405
},holeOut:{
x:655,y:260
},projectile:{
x:370,y:220
}
},level14:{
holeIn:{
x:600,y:440
},holeOut:{
x:295,y:155
},projectile:{
x:500,y:210
}
},level15:{
holeIn:{
x:690,y:55
},holeOut:{
x:75,y:430
},projectile:{
x:770,y:230
}
},level16:{
holeIn:{
x:20,y:205
},holeOut:{
x:745,
y:405
},projectile:{
x:410,y:80
}
}
}
},initDeco:function(){
this.decoNum=0;
this.decoArry=[];
switch(this.level){
case 16:this.decoNum=4;
this.decoArry=[{
x:20,y:300
},{
x:20,y:400
},{
x:730,y:300
},{
x:730,y:200
}];
break;
case 13:this.decoNum=2;
this.decoArry=[{
x:35,y:20
},{
x:35,y:380
}];
break;
case 14:this.decoNum=2;
this.decoArry=[{
x:420,y:60
},{
x:25,y:410
}];
break;
case 15:this.decoNum=6;
this.decoArry=[{
x:115,y:40
},{
x:315,y:40
},{
x:515,y:40
},{
x:265,y:430
},{
x:465,y:430
},{
x:665,y:430
}];
break;
default:this.decoNum=0
}this.decoConfig=
{
level1:{
holeIn:{
x:640,y:320
},holeOut:{
x:90,y:0
},projectile:{
x:350,y:250
}
}
};
if(0<this.decoNum)for(var b=0;
b<this.decoArry.length;
b++)ig.game.spawnEntity(EntityDecoBush,0,0,{
decoPos:this.decoArry[b]
})
},testFirst:!1,drawValueT:function(){
for(var b=ig.system.context,c=0;
c<this.lineConfig.length;
c++){
b.font="30px soup";
b.fillStyle="white";
this.lineConfig[c].t.toFixed(2);
var d=this.lineArray[c].length;
b.fillText(d,this.lineArray[c][d-1].pos.x,this.lineArray[c][d-1].pos.y);
this.testFirst&&1==c&&(this.testFirst=
!1);
b.fillText("0",this.lineArray[c][0].pos.x,this.lineArray[c][0].pos.y)
}
},bezier:function(b,c,d,e){
return[b,c,d,e]
},getArcLengthReturn:function(b){
this.len=100;
this.arcLengths=Array(this.len+1);
this.arcLengths[0]=0;
for(var c=this.getX(0,b),d=this.getY(0,b),e=0,f=1;
f<=this.len;
f+=1){
var g=this.getX(0.01*f,b),n=this.getY(0.01*f,b),c=c-g,d=d-n,e=e+Math.sqrt(c*c+d*d);
this.arcLengths[f]=e;
c=g;
d=n
}return e
},getArcLength:function(b){
this.len=100;
this.arcLengths=Array(this.len+1);
this.arcLengths[0]=0;
for(var c=
this.getX(0,b),d=this.getY(0,b),e=0,f=1;
f<=this.len;
f+=1){
var g=this.getX(0.01*f,b),n=this.getY(0.01*f,b),c=c-g,d=d-n,e=e+Math.sqrt(c*c+d*d);
this.arcLengths[f]=e;
c=g;
d=n
}this.length=e
},initCurve:function(){
this.pointArray=[]
},insertArray:function(b,c,d,e){
b=this.bezier(b,c,d,e);
this.pointArray.push(b);
console.log("this.pointArray");
console.log(this.lineConfig);
b=this.getArcLengthReturn(b);
this.lengthArray&&this.lengthArray.push(b)
},map:function(b){
b*=this.arcLengths[this.len];
for(var c=0,d=this.len,
e=0;
c<d;
)e=c+((d-c)/2|0),this.arcLengths[e]<b?c=e+1:d=e;
this.arcLengths[e]>b&&e--;
c=this.arcLengths[e];
return c===b?e/this.len:(e+(b-c)/(this.arcLengths[e+1]-c))/this.len
},getMx:function(b,c){
return this.getX(this.map(b),c)
},getMy:function(b,c){
return this.getY(this.map(b),c)
},getX:function(b,c){
return(1-b)*(1-b)*(1-b)*c[0].x+3*((1-b)*(1-b))*b*c[1].x+3*(1-b)*(b*b)*c[2].x+b*b*b*c[3].x
},getY:function(b,c){
return(1-b)*(1-b)*(1-b)*c[0].y+3*((1-b)*(1-b))*b*c[1].y+3*(1-b)*(b*b)*c[2].y+b*b*b*c[3].y
},firstClear:!1,
drawGradient:function(b){
var c=ig.game.hidCtx;
this.firstClear||(this.firstClear=!0,c.clearRect(0,0,canvas.width,canvas.height));
var d={
x:b[0].x,y:b[0].y
},e={
x:b[1].x,y:b[1].y
},f={
x:b[2].x,y:b[2].y
},g={
x:b[3].x,y:b[3].y
};
b=[];
for(var n=Math.PI,m=0;
200>=m;
m+=0.25){
var j=m/200,p=this.getCubicBezierXYatT(d,e,f,g,j),q=this.bezierTangent(d.x,e.x,f.x,g.x,j),j=this.bezierTangent(d.y,e.y,f.y,g.y,j),q=Math.atan2(j,q)-n/2;
b.push({
x:p.x,y:p.y,angle:q
})
}c.lineWidth=10;
for(d=0;
d<b.length;
d++)e=b[d].x+22*Math.cos(b[d].angle),
f=b[d].y+22*Math.sin(b[d].angle),g=b[d].x+22*Math.cos(b[d].angle-n),m=b[d].y+22*Math.sin(b[d].angle-n),p=c.createLinearGradient(e,f,g,m),p.addColorStop(0,"#3f3010"),p.addColorStop(0.2,"#4e3c16"),p.addColorStop(0.8,"#4e3c16"),p.addColorStop(1,"#4e3c16"),c.strokeStyle=p,c.beginPath(),c.moveTo(e,f),c.lineTo(g,m),c.stroke();
e=b[0].x+22*Math.cos(b[0].angle);
f=b[0].y+22*Math.sin(b[0].angle);
c.strokeStyle="#3f3010";
c.lineWidth=1.5;
c.beginPath();
c.moveTo(e,f);
for(d=1;
d<b.length;
d++)e=b[d].x+22*Math.cos(b[d].angle),
f=b[d].y+22*Math.sin(b[d].angle),c.lineTo(e,f);
c.stroke();
g=b[0].x+22*Math.cos(b[0].angle+n);
m=b[0].y+22*Math.sin(b[0].angle+n);
c.strokeStyle="#3f3010";
c.lineWidth=1.5;
c.beginPath();
c.moveTo(g,m);
for(d=0;
d<b.length;
d++)g=b[d].x+22*Math.cos(b[d].angle+n),m=b[d].y+22*Math.sin(b[d].angle+n),c.lineTo(g,m);
c.stroke()
},drawGradient2:function(b){
var c=ig.system.context,d={
x:b[0].x,y:b[0].y
},e={
x:b[1].x,y:b[1].y
},f={
x:b[2].x,y:b[2].y
},g={
x:b[3].x,y:b[3].y
};
b=[];
for(var n=Math.PI,m=0;
200>=m;
m+=0.25){
var j=
m/200,p=this.getCubicBezierXYatT(d,e,f,g,j),q=this.bezierTangent(d.x,e.x,f.x,g.x,j),j=this.bezierTangent(d.y,e.y,f.y,g.y,j),q=Math.atan2(j,q)-n/2;
b.push({
x:p.x,y:p.y,angle:q
})
}c.lineWidth=10;
for(d=0;
d<b.length;
d++)e=b[d].x+22*Math.cos(b[d].angle),f=b[d].y+22*Math.sin(b[d].angle),g=b[d].x+22*Math.cos(b[d].angle-n),m=b[d].y+22*Math.sin(b[d].angle-n),p=c.createLinearGradient(e,f,g,m),p.addColorStop(0,"#3f3010"),p.addColorStop(0.2,"#4e3c16"),p.addColorStop(0.8,"#4e3c16"),p.addColorStop(1,"#4e3c16"),c.strokeStyle=
p,c.beginPath(),c.moveTo(e,f),c.lineTo(g,m),c.stroke();
e=b[0].x+22*Math.cos(b[0].angle);
f=b[0].y+22*Math.sin(b[0].angle);
c.strokeStyle="#3f3010";
c.lineWidth=1.5;
c.beginPath();
c.moveTo(e,f);
for(d=1;
d<b.length;
d++)e=b[d].x+22*Math.cos(b[d].angle),f=b[d].y+22*Math.sin(b[d].angle),c.lineTo(e,f);
c.stroke();
g=b[0].x+22*Math.cos(b[0].angle+n);
m=b[0].y+22*Math.sin(b[0].angle+n);
c.strokeStyle="#3f3010";
c.lineWidth=1.5;
c.beginPath();
c.moveTo(g,m);
for(d=0;
d<b.length;
d++)g=b[d].x+22*Math.cos(b[d].angle+n),m=
b[d].y+22*Math.sin(b[d].angle+n),c.lineTo(g,m);
c.stroke()
},getCubicBezierXYatT:function(b,c,d,e,f){
var g=this.CubicN(f,b.x,c.x,d.x,e.x);
b=this.CubicN(f,b.y,c.y,d.y,e.y);
return{
x:g,y:b
}
},CubicN:function(b,c,d,e,f){
var g=b*b;
return c+(3*-c+b*(3*c-c*b))*b+(3*d+b*(-6*d+3*d*b))*b+(3*e-3*e*b)*g+f*g*b
},bezierTangent:function(b,c,d,e,f){
return 3*f*f*(-b+3*c-3*d+e)+6*f*(b-2*c+d)+3*(-b+c)
},drawQuadPath:function(){
var b=ig.system.context;
b.save();
if(this.isAdjusting){
this.pathImage=null;
for(var c=0;
c<this.pointArray.length;
c++)this.drawGradient2(this.pointArray[c],
c)
}else if(this.isCapture)b.drawImage(this.pathImage,0,0);
else{
this.firstClear=!1;
for(c=0;
c<this.pointArray.length;
c++)this.drawGradient(this.pointArray[c],c);
this.pathImage=new Image;
this.pathImage.src=ig.game.hidEle.toDataURL();
this.isCapture=!0
}b.restore();
if(!ig.game.paused)for(b=0;
b<this.lineArray.length;
b++){
this.lineConfig[b].t||(this.lineConfig[b].t=0);
c=this.isEndGame?0.018:this.isStopSpeed?0:this.isStartBoost?this.boostSpeed:0.004*this.control.globalSpeedRate;
this.lineConfig[b].isStop&&
(c=0);
this.lineConfig[b].isEffect&&(c=this.lineConfig[b].isEffect);
var d=this.pointArray.length;
this.lineConfig[b].t+=c;
for(c=0;
c<this.lineArray[b].length;
c++){
for(var e=this.lineConfig[b].t-0.17*c,f=0;
1<=e;
)f+=1,e-=1;
f==d&&!this.lineArray[b][c].isKill&&(this.lineArray[b][c].isKill=!0,this.killCount++,this.isEndGame||(this.isEndGame=!0,this.timer.pause()),this.killCount==this.lineArray[b].length&&(this.isEndMable||(this.isEndMable=!0),this.timer.pause(),this.showEndText("lose")));
try{
if(this.lineArray[b][c].isKill)this.lineArray[b][c].isKill&&
this.lineArray[b][c].updatePos(-1E3,-1E3);
else{
this.getArcLength(this.pointArray[f]);
var g=this.getMx(e,this.pointArray[f]),n=this.getMy(e,this.pointArray[f]);
this.lineArray[b][c].updatePos(g,n,!0)
}
}catch(m){

}
}
}
},showEndText:function(){
this.isTestReady=!0
},startEndGame:function(b,c){
var d=this,e=(new ig.TweenDef(this.endTextPos)).to({
y:ig.system.height/2
},1E3).onComplete(function(){
f.start()
}).easing(ig.Tween.Easing.Circular.EaseIn),f=(new ig.TweenDef(this.endTextPos)).to({
y:ig.system.height+100
},
500).onComplete(function(){
d.gotoEndScreen(b,c)
}).easing(ig.Tween.Easing.Quadratic.EaseOut);
e.start()
},gotoEndScreen:function(b,c){
ig.game.isWin=b;
ig.game.isRecord=c;
ig.game.loadLevel(LevelEndcard)
},setLevel:function(){
var b=this.stringFile();
this.pointArray=[];
var c="level"+ig.game.level;
this.arcLen=[];
for(var d=0;
d<b[c].length;
d++){
for(var e=[],f=0;
f<b[c][d].length;
f++)e.push(b[c][d][f]);
this.insertArray(e[0],e[1],e[2],e[3]);
e=this.calculateArcLength(e[0],e[1],e[2],e[3]);
this.arcLen.push(e)
}
},circleAdjustArray:[],
addLine:function(){
var b=[{
x:900,y:100
},{
x:900,y:200
},{
x:900,y:300
},{
x:900,y:400
}];
console.log(b[0]);
b=this.bezier(b[0],b[1],b[2],b[3]);
this.pointArray.push(b);
for(var b=[],c=this.pointArray.length-1,d=this.randomRgba(),e=0;
e<this.pointArray[c].length;
e++){
var f=ig.game.spawnEntity(EntityCircleAdjust,0,0,{
control:this,num:c,num2:e,touchPoint:this.pointArray[c][e],color:d
});
b.push(f)
}this.circleAdjustArray.push(b);
ig.game.spawnEntity(EntityLineToggleButton,0,0,{
control:this,num:this.pointArray.length
})
},
manualAddLine:function(b){
console.log(b[0]);
b=this.bezier(b[0],b[1],b[2],b[3]);
this.pointArray.push(b);
b=[];
for(var c=this.pointArray.length-1,d=this.randomRgba(),e=0;
e<this.pointArray[c].length;
e++){
var f=ig.game.spawnEntity(EntityCircleAdjust,0,0,{
control:this,num:c,num2:e,touchPoint:this.pointArray[c][e],color:d
});
b.push(f)
}this.circleAdjustArray.push(b);
ig.game.spawnEntity(EntityLineToggleButton,0,0,{
control:this,num:this.pointArray.length
})
},randomRgba:function(){
var b=Math.round,c=Math.random;

return"rgba("+b(255*c())+","+b(255*c())+","+b(255*c())+",1)"
},toggleAdjust:function(b){
for(var c=0;
c<this.circleAdjustArray[b].length;
c++)this.circleAdjustArray[b][c].visibleToggle()
},calculateArcLength:function(b,c,d,e){
var f=this.lengthTwoPoint(e,b);
b=this.lengthTwoPoint(b,c);
c=this.lengthTwoPoint(d,c);
d=this.lengthTwoPoint(e,d);
return(b+c+d+f)/2
},lengthTwoPoint:function(b,c){
var d=b.x-c.x,e=b.y-c.y;
return Math.sqrt(d*d+e*e)
},isFlashPower:!1,isPowering:!1,updatePowerTimer:function(){
this.disableTimer&&
0<this.disableTimer.delta()&&(this.disablePower(),this.disableTimer=!1);
this.powerTImer&&(0<this.powerTImer.delta()&&!this.isPowering&&(this.isPowering=!0),2<this.powerTImer.delta()&&(this.deactivePower(),this.powerTImer=!1))
},disablePower:function(){
this.isPause=this.isBackward=!1
},activePower:function(b){
this.powerTImer=new ig.Timer(2);
switch(b){
case "backward":this.control.globalSpeedRate=-1.3;
break;
case "pause":this.control.globalSpeedRate=0
}
},deactivePower:function(){
this.control.globalSpeedRate=
1
},stringFile:function(){
return{
level1:[[{
x:157,y:62
},{
x:158,y:103
},{
x:276.4,y:103
},{
x:375.5,y:103
}],[{
x:375.5,y:103
},{
x:449,y:103
},{
x:505.2,y:103
},{
x:616,y:103
}],[{
x:616,y:103
},{
x:768,y:103
},{
x:814,y:115
},{
x:825,y:175
}],[{
x:825,y:175
},{
x:827,y:204.5
},{
x:827,y:311
},{
x:827,y:415
}],[{
x:827,y:415
},{
x:827,y:466
},{
x:722.8,y:449.5
},{
x:614,y:450.5
}],[{
x:614,y:450.5
},{
x:551.7,y:449.4
},{
x:475,y:450
},{
x:374,y:449.4
}],[{
x:374,y:449.4
},{
x:201.6,y:445
},{
x:161,y:445.2
},{
x:143.3,y:415
}],[{
x:143.3,y:416
},{
x:143,
y:338.7
},{
x:154,y:244
},{
x:217.3,y:198.5
}],[{
x:217.3,y:198.5
},{
x:232,y:180.8
},{
x:344.8,y:185
},{
x:453.5,y:187.3
}],[{
x:452.5,y:187.3
},{
x:498,y:187
},{
x:583,y:185.6
},{
x:651.5,y:295.2
}]],level2:[[{
x:834.7,y:186
},{
x:837,y:252
},{
x:833,y:347.5
},{
x:830,y:426
}],[{
x:830,y:426
},{
x:837,y:469
},{
x:694,y:460.5
},{
x:617,y:464.5
}],[{
x:617,y:464.5
},{
x:505.3,y:464
},{
x:425.8,y:458.4
},{
x:376.6,y:454.5
}],[{
x:376.6,y:454.5
},{
x:283,y:424
},{
x:313.1,y:362.2
},{
x:487,y:365.8
}],[{
x:487,y:365.8
},{
x:535,y:364
},{
x:636.5,y:381
},{
x:695,
y:290
}],[{
x:695,y:290
},{
x:760,y:203
},{
x:721.6,y:125
},{
x:645,y:94
}],[{
x:645,y:94
},{
x:614,y:80
},{
x:580,y:72.4
},{
x:407.6,y:56
}],[{
x:407.6,y:56
},{
x:240,y:31
},{
x:240,y:73
},{
x:240,y:150
}],[{
x:240,y:150
},{
x:240,y:165
},{
x:240,y:239.4
},{
x:238,y:390
}],[{
x:238,y:390
},{
x:229.5,y:483.5
},{
x:148,y:558.4
},{
x:89,y:469
}],[{
x:89,y:469
},{
x:79,y:459.4
},{
x:69,y:290.3
},{
x:69,y:230
}],[{
x:69,y:230
},{
x:69,y:217
},{
x:69,y:160
},{
x:69,y:20
}]],level3:[[{
x:783,y:90.6
},{
x:783,y:169.3
},{
x:783,y:249
},{
x:783,y:335
}],[{
x:783,y:335
},
{
x:785.8,y:424.4
},{
x:773,y:497
},{
x:665,y:511.4
}],[{
x:665,y:511.4
},{
x:583,y:502.5
},{
x:576,y:388
},{
x:640.4,y:313.3
}],[{
x:640.4,y:313.3
},{
x:648.7,y:301
},{
x:712.7,y:168
},{
x:611.2,y:109.7
}],[{
x:611.2,y:109.7
},{
x:585.7,y:96.2
},{
x:423.3,y:79.3
},{
x:380.3,y:120.3
}],[{
x:380.3,y:120.3
},{
x:360,y:144.5
},{
x:281.4,y:233.5
},{
x:402,y:311.4
}],[{
x:402,y:311.4
},{
x:437.2,y:334
},{
x:585,y:395
},{
x:452,y:440
}],[{
x:452,y:440
},{
x:432,y:450
},{
x:280,y:470
},{
x:214,y:440
}],[{
x:214,y:440
},{
x:104,y:400
},{
x:104,y:380
},{
x:134,y:245
}],
[{
x:134,y:245
},{
x:164,y:205
},{
x:164,y:145
},{
x:104,y:55
}]],level4:[[{
x:47,y:53
},{
x:204.5,y:119
},{
x:205,y:168
},{
x:170,y:229
}],[{
x:170,y:229
},{
x:125,y:326
},{
x:203,y:372
},{
x:283,y:423
}],[{
x:283,y:423
},{
x:310,y:440
},{
x:425,y:463
},{
x:520,y:472
}],[{
x:520,y:472
},{
x:660,y:468
},{
x:740.5,y:446
},{
x:781.4,y:426
}],[{
x:781.4,y:426
},{
x:867,y:358
},{
x:879,y:275
},{
x:835,y:191
}],[{
x:835,y:191
},{
x:734,y:74
},{
x:690,y:84
},{
x:626,y:82
}],[{
x:626,y:82
},{
x:551,y:86
},{
x:462,y:86
},{
x:388,y:110
}],[{
x:388,y:110
},{
x:320,y:144
},
{
x:266,y:183
},{
x:339,y:308
}],[{
x:339,y:308
},{
x:385,y:373
},{
x:409,y:410
},{
x:543,y:402
}],[{
x:543,y:402
},{
x:579,y:398
},{
x:740,y:420
},{
x:749,y:320
}],[{
x:749,y:320
},{
x:753,y:210
},{
x:724,y:240
},{
x:603,y:183
}]],level5:[[{
x:69.5,y:510
},{
x:69,y:397
},{
x:92,y:331
},{
x:116,y:285
}],[{
x:116,y:285
},{
x:161,y:185
},{
x:212,y:138
},{
x:269,y:104
}],[{
x:269,y:104
},{
x:341.6,y:81
},{
x:441,y:76.5
},{
x:502.4,y:76.5
}],[{
x:502.4,y:76.5
},{
x:596.5,y:77.4
},{
x:684,y:74
},{
x:752,y:95
}],[{
x:752,y:95
},{
x:803,y:120
},{
x:834,y:170.2
},{
x:848.5,
y:306
}],[{
x:848.5,y:306
},{
x:867,y:454
},{
x:848,y:503
},{
x:763,y:505
}],[{
x:763,y:505
},{
x:645,y:497
},{
x:685,y:391.7
},{
x:683.4,y:322.4
}],[{
x:684.5,y:322
},{
x:685.7,y:267
},{
x:753,y:177.5
},{
x:597,y:180
}],[{
x:597,y:180
},{
x:501,y:178
},{
x:410,y:181
},{
x:351,y:220
}],[{
x:351,y:220
},{
x:295.6,y:273.8
},{
x:263.7,y:342
},{
x:262.6,y:451.5
}]],level6:[[{
x:127,y:265
},{
x:156,y:86
},{
x:213.6,y:102
},{
x:248,y:96
}],[{
x:248,y:96
},{
x:380,y:85
},{
x:449,y:85
},{
x:501,y:85
}],[{
x:501,y:85
},{
x:597,y:86
},{
x:692,y:76
},{
x:717,y:96
}],[{
x:717,
y:96
},{
x:838,y:181
},{
x:770,y:182
},{
x:767,y:297
}],[{
x:767,y:297
},{
x:823,y:416
},{
x:811,y:493
},{
x:724,y:487
}],[{
x:724,y:487
},{
x:596,y:478
},{
x:549,y:479
},{
x:484,y:476.5
}],[{
x:484,y:476.5
},{
x:411,y:477
},{
x:348,y:477
},{
x:237,y:476
}],[{
x:237,y:476
},{
x:82,y:489
},{
x:92,y:373
},{
x:181.4,y:349.5
}],[{
x:181.4,y:349.5
},{
x:250,y:336
},{
x:362,y:368
},{
x:435,y:352
}],[{
x:435,y:352
},{
x:498.6,y:341
},{
x:630,y:356
},{
x:607,y:252
}],[{
x:607,y:252
},{
x:586,y:194
},{
x:497.5,y:231
},{
x:375,y:225
}]],level7:[[{
x:202,y:493
},{
x:163,y:491
},
{
x:77,y:451
},{
x:73,y:323
}],[{
x:73,y:323
},{
x:73,y:323
},{
x:44,y:133
},{
x:127,y:100
}],[{
x:127,y:100
},{
x:242,y:71
},{
x:366,y:100
},{
x:331,y:156
}],[{
x:331,y:156
},{
x:287,y:212.6
},{
x:165,y:262
},{
x:229.6,y:338
}],[{
x:229.6,y:338
},{
x:283,y:420
},{
x:352,y:464
},{
x:422,y:481
}],[{
x:422,y:481
},{
x:488,y:481
},{
x:572.5,y:475.7
},{
x:672,y:472
}],[{
x:672,y:472
},{
x:803,y:481
},{
x:886,y:451
},{
x:848,y:377
}],[{
x:848,y:377
},{
x:834,y:310
},{
x:821,y:233
},{
x:792,y:125
}],[{
x:792,y:125
},{
x:774,y:65
},{
x:693,y:44
},{
x:573.4,y:90.5
}],[{
x:573.4,
y:90.5
},{
x:506,y:131
},{
x:431,y:186
},{
x:373,y:244
}],[{
x:373,y:244
},{
x:291,y:316
},{
x:341,y:400
},{
x:466,y:389
}],[{
x:466,y:389
},{
x:574,y:391
},{
x:653,y:393
},{
x:722,y:372
}]],level8:[[{
x:53,y:389
},{
x:175.7,y:419
},{
x:227.7,y:451.4
},{
x:289,y:467
}],[{
x:289,y:467
},{
x:358,y:481.6
},{
x:442.6,y:487.3
},{
x:535,y:491
}],[{
x:535,y:491
},{
x:616,y:483
},{
x:659,y:479
},{
x:773,y:422
}],[{
x:773,y:422
},{
x:909,y:364
},{
x:761,y:256
},{
x:709,y:327
}],[{
x:709,y:327
},{
x:636,y:433
},{
x:533,y:420
},{
x:497,y:420
}],[{
x:497,y:420
},{
x:400,y:412
},
{
x:337,y:404
},{
x:258,y:366
}],[{
x:258,y:366
},{
x:158,y:294
},{
x:300,y:254
},{
x:384.2,y:296
}],[{
x:384.2,y:296
},{
x:489,y:352
},{
x:562,y:321
},{
x:618,y:275
}],[{
x:618,y:275
},{
x:663,y:235
},{
x:672,y:156
},{
x:799,y:133
}]],level9:[[{
x:717,y:492
},{
x:615,y:527.4
},{
x:550,y:474
},{
x:639.3,y:367.2
}],[{
x:639.3,y:367.2
},{
x:682.3,y:296
},{
x:765,y:257
},{
x:784,y:172
}],[{
x:784,y:172
},{
x:814,y:44
},{
x:660,y:112
},{
x:614,y:159
}],[{
x:614,y:159
},{
x:553,y:231
},{
x:523,y:296
},{
x:487,y:356
}],[{
x:487,y:356
},{
x:403,y:490.7
},{
x:347.5,y:500.3
},
{
x:295.6,y:469.6
}],[{
x:295.6,y:469.6
},{
x:235,y:427
},{
x:257,y:339.5
},{
x:353,y:264
}],[{
x:353,y:264
},{
x:453,y:201
},{
x:540,y:130
},{
x:423,y:103
}],[{
x:423,y:103
},{
x:371,y:95
},{
x:302,y:121
},{
x:201,y:190
}],[{
x:201,y:190
},{
x:151,y:227
},{
x:112,y:308
},{
x:121,y:404
}]],level10:[[{
x:816,y:476
},{
x:672.4,y:480
},{
x:597.4,y:480
},{
x:570,y:480
}],[{
x:570,y:480
},{
x:449.3,y:480
},{
x:375,y:480
},{
x:324,y:480
}],[{
x:324,y:480
},{
x:82,y:480
},{
x:107,y:496
},{
x:107,y:473
}],[{
x:107,y:473
},{
x:107,y:365.4
},{
x:107,y:293
},{
x:107,y:225
}],
[{
x:107,y:225
},{
x:99,y:56
},{
x:220.4,y:56
},{
x:215.4,y:149.6
}],[{
x:215.4,y:149.6
},{
x:215.4,y:228
},{
x:215.4,y:304
},{
x:215.4,y:388
}],[{
x:215.4,y:388
},{
x:232,y:423
},{
x:360,y:423
},{
x:430,y:423
}],[{
x:430,y:423
},{
x:511.5,y:423
},{
x:654.7,y:423
},{
x:596,y:365
}],[{
x:596,y:365
},{
x:541,y:306
},{
x:488,y:253
},{
x:417,y:187
}],[{
x:417,y:187
},{
x:356,y:121
},{
x:327,y:74
},{
x:520,y:78
}],[{
x:520,y:78
},{
x:610,y:78
},{
x:708,y:78
},{
x:770,y:78
}]],level11:[[{
x:168,y:460
},{
x:155.4,y:410
},{
x:161,y:341.4
},{
x:181,y:219
}],[{
x:181,y:219
},
{
x:183,y:197
},{
x:231,y:-10
},{
x:300,y:108
}],[{
x:300,y:108
},{
x:335,y:187
},{
x:336,y:272
},{
x:354,y:343
}],[{
x:354,y:343
},{
x:369,y:412
},{
x:448,y:450
},{
x:540,y:456
}],[{
x:540,y:456
},{
x:652,y:459
},{
x:753,y:451
},{
x:791,y:447
}],[{
x:791,y:447
},{
x:933,y:423
},{
x:868,y:327
},{
x:776,y:331
}],[{
x:776,y:331
},{
x:649,y:324
},{
x:704,y:323
},{
x:533,y:325
}],[{
x:533,y:325
},{
x:414,y:309
},{
x:444,y:224
},{
x:574,y:230
}],[{
x:574,y:230
},{
x:674,y:230
},{
x:746,y:235
},{
x:816,y:206
}]],level12:[[{
x:607,y:495
},{
x:472.3,y:440.6
},{
x:423.2,
y:428.4
},{
x:382,y:414
}],[{
x:382,y:414
},{
x:276,y:384
},{
x:221.5,y:444.5
},{
x:163,y:451
}],[{
x:163,y:451
},{
x:44,y:486
},{
x:72.3,y:350.5
},{
x:77,y:274
}],[{
x:77,y:274
},{
x:86.4,y:168.4
},{
x:109,y:50
},{
x:168,y:76
}],[{
x:168,y:76
},{
x:219,y:90
},{
x:300,y:149
},{
x:381,y:203
}],[{
x:381,y:203
},{
x:442,y:242
},{
x:508,y:285
},{
x:589,y:342
}],[{
x:589,y:342
},{
x:677,y:394
},{
x:751,y:462
},{
x:802,y:394
}],[{
x:802,y:394
},{
x:872,y:335
},{
x:910,y:272
},{
x:771,y:215
}],[{
x:771,y:215
},{
x:705,y:181
},{
x:654,y:155
},{
x:554,y:107
}]],level13:[[{
x:721,
y:314
},{
x:865,y:302
},{
x:902,y:291
},{
x:909,y:206
}],[{
x:909,y:206
},{
x:909,y:106
},{
x:812,y:63
},{
x:725,y:143
}],[{
x:725,y:143
},{
x:645,y:199
},{
x:583,y:195
},{
x:506,y:114
}],[{
x:506,y:114
},{
x:464,y:69
},{
x:361,y:82
},{
x:287,y:171
}],[{
x:287,y:171
},{
x:261,y:198
},{
x:197,y:203
},{
x:85,y:87
}],[{
x:79,y:438
},{
x:177,y:330
},{
x:250,y:321
},{
x:287,y:371
}],[{
x:287,y:371
},{
x:362,y:472
},{
x:435,y:489
},{
x:494,y:448
}],[{
x:494,y:448
},{
x:585,y:388
},{
x:651,y:401
},{
x:729,y:443
}]],level14:[[{
x:353,y:217
},{
x:358,y:311
},{
x:416,y:380
},
{
x:493,y:401.2
}],[{
x:493.3,y:401.6
},{
x:546.6,y:409.2
},{
x:626.4,y:417.8
},{
x:731,y:361
}],[{
x:731,y:361
},{
x:827,y:315
},{
x:837,y:226
},{
x:727,y:176
}],[{
x:727,y:176
},{
x:652,y:150
},{
x:587,y:130
},{
x:491,y:126
}],[{
x:81,y:486
},{
x:81,y:381
},{
x:81,y:321
},{
x:81,y:238
}],[{
x:81,y:238
},{
x:74,y:123
},{
x:128,y:49
},{
x:205,y:78
}],[{
x:205,y:78
},{
x:279,y:121
},{
x:259,y:217
},{
x:263,y:310
}],[{
x:263,y:310
},{
x:272,y:402
},{
x:276,y:456
},{
x:400,y:482
}],[{
x:400,y:482
},{
x:491,y:510
},{
x:564,y:509
},{
x:648,y:499
}]],level15:[[{
x:134,
y:486
},{
x:55,y:454
},{
x:27,y:376
},{
x:45,y:280
}],[{
x:45,y:280
},{
x:56,y:215
},{
x:74,y:168
},{
x:184,y:93
}],[{
x:334,y:486
},{
x:255,y:454
},{
x:227,y:376
},{
x:245,y:280
}],[{
x:245,y:280
},{
x:256,y:215
},{
x:274,y:168
},{
x:384,y:93
}],[{
x:534,y:486
},{
x:455,y:454
},{
x:427,y:376
},{
x:445,y:280
}],[{
x:445,y:280
},{
x:456,y:215
},{
x:474,y:168
},{
x:584,y:93
}],[{
x:734,y:486
},{
x:655,y:454
},{
x:627,y:376
},{
x:645,y:280
}],[{
x:645,y:280
},{
x:656,y:215
},{
x:674,y:168
},{
x:784,y:93
}]],level16:[[{
x:805,y:460
},{
x:670,y:460
},{
x:600,y:460
},{
x:560,
y:460
}],[{
x:560,y:460
},{
x:460,y:460
},{
x:390,y:460
},{
x:315,y:460
}],[{
x:315,y:460
},{
x:250,y:460
},{
x:180,y:460
},{
x:70,y:460
}],[{
x:805,y:360
},{
x:670,y:360
},{
x:600,y:360
},{
x:560,y:360
}],[{
x:560,y:360
},{
x:460,y:360
},{
x:390,y:360
},{
x:315,y:360
}],[{
x:315,y:360
},{
x:250,y:360
},{
x:180,y:360
},{
x:70,y:360
}],[{
x:805,y:260
},{
x:670,y:260
},{
x:600,y:260
},{
x:560,y:260
}],[{
x:560,y:260
},{
x:460,y:260
},{
x:390,y:260
},{
x:315,y:260
}],[{
x:315,y:260
},{
x:250,y:260
},{
x:180,y:260
},{
x:70,y:260
}]]
}
}
});
EntityDecoBush=ig.Entity.extend({
zIndex:4700,
holeImg3:new ig.Image("media/graphics/game/hole-bush.png"),type:ig.Entity.TYPE.B,isBush:!0,size:{
x:30,y:30
},init:function(b,c,d){
this.parent(b,c,d);
this.pos.x=this.decoPos.x+45;
this.pos.y=this.decoPos.y+45
},update:function(){
this.parent()
},draw:function(){
this.parent();
this.holeImg3.draw(this.decoPos.x,this.decoPos.y)
}
});
EntityEndText=ig.Entity.extend({
zIndex:5100,init:function(b,c,d){
this.parent(b,c,d);
this.isEndGame=!1
},update:function(){
this.parent()
},draw:function(){
this.parent();
var b=ig.system.context;

this.isEndGame&&(b.fillStyle="rgba(0,0,0,0.4)",b.fillRect(0,0,ig.system.width,ig.system.height));
b.font="65px soup";
b.fillStyle="#ffdd40";
b.textAlign="center";
b.fillText(this.control.endTextString,this.control.endTextPos.x,this.control.endTextPos.y)
}
});
EntityCircleAdjust=ig.Entity.extend({
type:ig.Entity.TYPE.A,zIndex:6E3,size:{
x:41,y:44
},ignorePause:!0,isClicked:!1,init:function(b,c,d){
this.parent(b,c,d);
this.pos.x=this.touchPoint.x;
this.pos.y=this.touchPoint.y;
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];

this.visible=!0
},update:function(){
this.parent()
},draw:function(){
this.parent();
if(this.visible){
var b=ig.system.context;
b.beginPath();
b.fillStyle=this.color;
b.arc(this.pos.x+this.size.x/2,this.pos.y+this.size.y/2,25,0,2*Math.PI);
b.fill();
b.font="20px soup";
b.fillStyle="#ffffff";
b.textAlign="center";
b.fillText(""+(this.num+1),this.pos.x+this.size.x/2,this.pos.y+0.4*this.size.y);
b.fillText("P:"+(0==this.num2?"start":1==this.num2?"p1":2==this.num2?"p2":"end"),this.pos.x+this.size.x/2,this.pos.y+0.8*
this.size.y)
}
},clicked:function(){
this.visible&&!this.isAdjustMarble&&(this.isAdjustMarble=!0,this.zIndex=9999)
},released:function(){
this.visible&&(this.control.isCapture=!1,this.isAdjustMarble=this.control.isAdjusting=!1,this.zIndex=6E3)
},clicking:function(){
this.visible&&this.isAdjustMarble&&(this.pos.x=this.pointer.pos.x-this.size.x/2,this.pos.y=this.pointer.pos.y-this.size.y/2,this.control.pointArray[this.num][this.num2].x=Math.floor(this.pos.x),this.control.pointArray[this.num][this.num2].y=
Math.floor(this.pos.y),this.control.isAdjusting=!0)
},leave:function(){

},visibleToggle:function(){
this.visible?(this.visible=!1,this.type=ig.Entity.TYPE.NONE):(this.visible=!0,this.type=ig.Entity.TYPE.A)
}
});
EntityAddButton=ig.Entity.extend({
type:ig.Entity.TYPE.A,zIndex:9E3,size:{
x:70,y:72
},knob:new ig.AnimationSheet("media/graphics/game/blank-button.png",70,72),ignorePause:!0,isClicked:!1,init:function(b,c,d){
this.parent(b,c,d);
this.anims.idle=new ig.Animation(this.knob,0,[0],!0);
this.currentAnim=
this.anims.idle;
this.pos.x=30;
this.pos.y=450;
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]
},update:function(){
this.parent()
},draw:function(){
this.parent();
var b=ig.system.context;
b.font="25px soup";
b.fillStyle="#ffffff";
b.textAlign="center";
b.fillText("ADD",this.pos.x+this.size.x/2,this.pos.y+0.6*this.size.y)
},clicked:function(){
console.log("ADD");
this.control.isAdjusting=!0;
this.control.addLine()
},released:function(){
this.control.isAdjusting=!1;
this.control.isCapture=!1
},clicking:function(){

},
leave:function(){

}
});
EntityTestButton=ig.Entity.extend({
type:ig.Entity.TYPE.A,zIndex:9E3,size:{
x:70,y:72
},knob:new ig.AnimationSheet("media/graphics/game/blank-button.png",70,72),ignorePause:!0,isClicked:!1,init:function(b,c,d){
this.parent(b,c,d);
this.anims.idle=new ig.Animation(this.knob,0,[0],!0);
this.currentAnim=this.anims.idle;
this.pos.x=30;
this.pos.y=380;
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]
},update:function(){
this.parent()
},draw:function(){
this.parent();
var b=ig.system.context;

b.font="25px soup";
b.fillStyle="#ffffff";
b.textAlign="center";
b.fillText("TEST",this.pos.x+this.size.x/2,this.pos.y+0.6*this.size.y)
},clicked:function(){
this.control.spawnFakeMarble();
var b="",c="";
if(this.control.pointArray)for(var d=this.control.pointArray,e=0;
e<d.length;
e++){
for(var c=c+"[",b="",f=0;
f<d[e].length;
f++)var g="",g=g+("{
x:"+d[e][f].x+", y:"+d[e][f].y+"
},"),b=b+g;
c+=b;
c+="],"
}console.log("--manual add-------");
console.log("["+c+"]");
console.log("---------------------")
},released:function(){

},
clicking:function(){

},leave:function(){

}
});
EntityLineToggleButton=ig.Entity.extend({
type:ig.Entity.TYPE.A,zIndex:9E3,size:{
x:70,y:72
},knob:new ig.AnimationSheet("media/graphics/game/blank-button.png",70,72),ignorePause:!0,isClicked:!1,init:function(b,c,d){
this.parent(b,c,d);
this.anims.idle=new ig.Animation(this.knob,0,[0],!0);
this.currentAnim=this.anims.idle;
this.pos.x=this.control.addButton.pos.x+70*this.num;
this.pos.y=this.control.addButton.pos.y;
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];

this.toggle=!0
},update:function(){
this.parent()
},draw:function(){
this.parent();
var b=ig.system.context;
b.font="25px soup";
b.fillStyle="#ffffff";
b.textAlign="center";
b.fillText(this.num,this.pos.x+this.size.x/2,this.pos.y+0.4*this.size.y);
b.fillText(this.toggle?"ON":"OFF",this.pos.x+this.size.x/2,this.pos.y+0.7*this.size.y)
},clicked:function(){
this.toggle=this.toggle?!1:!0;
this.control.toggleAdjust(this.num-1)
},released:function(){

},clicking:function(){

},leave:function(){

}
})
});
ig.baked=!0;

ig.module("game.entities.game-marble").requires("impact.entity").defines(function(){
EntityGameMarble=ig.Entity.extend({
type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,zIndex:1700,size:{
x:39,y:39
},offset:{
x:27,y:24
},animBlue:new ig.AnimationSheet("media/graphics/game/blue-egg.png",90,82),animGreen:new ig.AnimationSheet("media/graphics/game/green-egg.png",90,82),animPurple:new ig.AnimationSheet("media/graphics/game/purple-egg.png",90,82),animRed:new ig.AnimationSheet("media/graphics/game/red-egg.png",
90,82),animYellow:new ig.AnimationSheet("media/graphics/game/yellow-egg.png",90,82),animIce:new ig.AnimationSheet("media/graphics/game/ice-egg.png",90,82),backwardImg:new ig.Image("media/graphics/game/powerup-backward.png"),pauseImg:new ig.Image("media/graphics/game/powerup-pause.png"),iceImg:new ig.Image("media/graphics/game/ice-egg-single.png"),rock1Img:new ig.Image("media/graphics/game/rock-egg-single-1.png"),rock2Img:new ig.Image("media/graphics/game/rock-egg-single-2.png"),maxVel:{
x:9999,y:9999
},
num:null,pos:{
x:0,y:0
},counter:99,isKill:!1,isStone:!1,isIce:!1,init:function(b,c,d){
this.parent(b,c,d);
switch(this.color){
case "blue":this.setAnimations(this.animBlue);
break;
case "green":this.setAnimations(this.animGreen);
break;
case "purple":this.setAnimations(this.animPurple);
break;
case "red":this.setAnimations(this.animRed);
break;
case "yellow":this.setAnimations(this.animYellow);
break;
default:this.setAnimations(this.animIce)
}this.currentAnim=this.anims.idle;
switch(ig.game.level){
case 0:this.setPowerUp("backward",
3,3);
this.setPowerUp("pause",7,3);
this.setIce(5);
this.setStone(8);
break;
case 2:this.setPowerUp("backward",1,3);
break;
case 3:this.setPowerUp("pause",2,3);
break;
case 4:this.setPowerUp("pause",5,3);
this.setIce(9);
break;
case 5:this.setPowerUp("backward",7,3);
this.setIce(6);
break;
case 6:this.setPowerUp("backward",9,3);
this.setStone(4);
this.setStone(8);
break;
case 7:this.setPowerUp("pause",11,3);
this.setIce(12);
break;
case 8:this.setPowerUp("backward",2,3);
this.setStone(11);
break;
case 9:this.setPowerUp("backward",
4,3);
this.setIce(7);
break;
case 10:this.setPowerUp("pause",6,3);
this.setIce(2);
this.setIce(10);
break;
case 11:this.setPowerUp("backward",8,3);
this.setIce(1);
this.setIce(14);
break;
case 12:this.setPowerUp("pause",10,3);
this.setStone(7);
break;
case 13:this.setPowerUp("backward",12,3);
this.setIce(9);
this.setStone(3);
break;
case 14:this.setPowerUp("pause",14,3);
this.setIce(8);
this.setStone(2);
break;
case 15:this.setPowerUp("backward",15,3);
this.setIce(5);
this.setStone(11);
break;
case 16:this.setPowerUp("pause",
5,3),this.setIce(11),this.setStone(2)
}ig.game.sortEntitiesDeferred()
},setPowerUp:function(b,c,d){
c&&b&&this.num==c&&(this.triggerPowerUpTimer=new ig.Timer(d),this.powerType=b)
},setIce:function(b){
b&&this.num==b&&(this.isIce=!0)
},setStone:function(b){
b&&this.num==b&&(this.isStone=!0,this.stoneCount=2)
},setAnimations:function(b){
this.anims.idle=new ig.Animation(b,0.05,[0]);
this.anims.hide=new ig.Animation(b,0.05,[9]);
this.anims.break=new ig.Animation(b,0.05,[0,1,2,3,4,5,6,7,8])
},update:function(){
this.parent();

this.currentAnim==this.anims.break&&this.currentAnim.loopCount?(this.isBreak=!1,this.kill()):(this.flashTimer&&(0<this.flashTimer.delta()&&this.isFlashPower&&(this.flashMaxCount||(this.flashMaxCount=0),this.flashMaxCount+=1,5>this.flashMaxCount?this.isFlashPower=!1:(this.disableTimer=new ig.Timer(10),this.flashTimer=!1)),this.flashTimer&&0.5<this.flashTimer.delta()&&(this.isFlashPower=!0,this.flashTimer.set(0.5))),this.triggerPowerUpTimer&&0<this.triggerPowerUpTimer.delta()&&(this.triggerPowerUp(this.powerType),
this.triggerPowerUpTimer=!1))
},isHidingBush:!1,draw:function(){
if(this.isHidingBush)this.hideBushTimer&&0<this.hideBushTimer.delta()&&(this.isHidingBush=this.hideBushTimer=!1);
else for(var b=ig.game.getEntitiesByType(EntityDecoBush),c=0;
c<b.length;
c++)this.touches(b[c])&&(this.isHidingBush=!0,this.hideBushTimer=new ig.Timer(2));
b=this.pos.x-this.offset.x-ig.game._rscreen.x;
c=this.pos.y-this.offset.y-ig.game._rscreen.y;
this.drawX||(this.drawX=b,this.drawY=c);
var d=this.isHidingBush?1:3;
this.drawX+=
(b-this.drawX)/d;
this.drawY+=(c-this.drawY)/d;
this.currentAnim&&this.currentAnim.draw(this.drawX,this.drawY);
this.isIce&&this.iceImg.draw(this.drawX,this.drawY);
this.isStone&&(2==this.stoneCount?this.rock1Img.draw(this.drawX,this.drawY):1==this.stoneCount&&this.rock2Img.draw(this.drawX,this.drawY));
if(this.isFlashPower&&this.isPower)switch(this.powerType){
case "backward":this.backwardImg.draw(b,c);
break;
case "pause":this.pauseImg.draw(b,c)
}
},triggerPowerUp:function(b){
(this.powerType=b)||(this.powerType=
"backward");
this.isPower=!0;
switch(b){
case "backward":this.flashTimer=new ig.Timer(0.2);
break;
case "pause":this.flashTimer=new ig.Timer(0.2)
}
},drawBox:function(){
var b=ig.system.context;
this.isKill||(this.debugdrawSqaureX&&(b.fillStyle="black",b.beginPath(),b.rect(this.debugdrawSqaureX,this.debugdrawSqaureY,this.size.x,this.size.y),b.stroke()),b.beginPath(),b.arc(this.getCenter().x,this.getCenter().y,21,0,2*Math.PI),b.stroke(),0==this.num&&(b.fillStyle="black",b.font="20px",b.textAlign="center",b.fillText(this.control.lineConfig[0].t,
this.pos.x+this.size.x/2,this.pos.y+this.size.y/2-50)))
},originPos:{
x:0,y:0
},isSetFakeInTween:!1,updatePos:function(b,c,d){
if(this.isfakeInTween){
if(this.originPos.x=this.pos.x,this.originPos.y=this.pos.y,this.pos.x=b-this.size.x/2,this.pos.y=c-this.size.y/2,this.pos.x=Math.round(this.pos.x),this.pos.y=Math.round(this.pos.y),this.isSetFakeInTween||(this.isSetFakeInTween=!0,this.fakeInTween(this.pos.x,this.pos.y)),this.pos.x+=this.alPos.x,this.pos.y+=this.alPos.y,!d){
var e;
this.originPos?5<this.counter&&
(b=this.originPos.x-this.pos.x,c=this.originPos.y-this.pos.y,d=Math.abs(b),e=Math.abs(c),d>e?(0<b?this.directionVertical="left":0>=b&&(this.directionVertical="right"),this.directionHorizon=!1):e>=d&&(0<c?this.directionHorizon="up":0>=c&&(this.directionHorizon="down"),this.directionVertical=!1)):this.directionVertical=this.directionHorizon=!1;
this.counter++;
20<this.counter&&(this.counter=0,this.originPos={
x:this.pos.x,y:this.pos.y
})
}
}else this.originPos.x=this.pos.x,this.originPos.y=this.pos.y,this.pos.x=
b-this.size.x/2,this.pos.y=c-this.size.y/2,this.pos.x=Math.round(this.pos.x),this.pos.y=Math.round(this.pos.y),d||(this.originPos?5<this.counter&&(b=this.originPos.x-this.pos.x,c=this.originPos.y-this.pos.y,d=Math.abs(b),e=Math.abs(c),d>e?(0<b?this.directionVertical="left":0>=b&&(this.directionVertical="right"),this.directionHorizon=!1):e>=d&&(0<c?this.directionHorizon="up":0>=c&&(this.directionHorizon="down"),this.directionVertical=!1)):this.directionVertical=this.directionHorizon=!1,this.counter++,
20<this.counter&&(this.counter=0,this.originPos={
x:this.pos.x,y:this.pos.y
}))
},isFirstCheck:!1,directionVertical:!1,directionHorizon:!1,check:function(b){
this.isProjectile&&!this.isfakeInTween&&this.checkHit(b)
},centerPoint:function(b,c,d,e){
return{
x:(b+d)/2,y:(c+e)/2
}
},checkAngle:function(b,c){
var d=this.centerPoint(this.pos.x,this.pos.y,this.size.x,this.size.y),e=this.centerPoint(b.pos.x,b.pos.y,b.size.x,b.size.y),d=180*Math.atan2(e.y-d.y,e.x-d.x)/Math.PI;
if(b.directionHorizon)if("up"==b.directionHorizon)if(0<=
d&&180>=d)this.marbleIsFront=!0;
else{
if(-180<=d&&0>d)return this.marbleIsFront=!1,c+1
}else{
if("down"==b.directionHorizon){
if(0<=d&&180>=d)return this.marbleIsFront=!1,c+1;
-180<=d&&0>d&&(this.marbleIsFront=!0)
}
}else if(b.directionVertical)if("left"==b.directionVertical)if(-90<=d&&90>=d)this.marbleIsFront=!0;
else{
if(-180<=d&&-90>d||90<d&&180>d)return this.marbleIsFront=!1,c+1
}else if("right"==b.directionVertical){
if(-90<=d&&90>=d)return this.marbleIsFront=!1,c+1;
if(-180<=d&&-90>d||90<d&&180>d)this.marbleIsFront=
!0
}return c
},marbleIsFront:!1,collisionCircle:function(b,c,d,e,f,g){
b-=e;
c-=f;
return d+g>Math.sqrt(b*b+c*c)?!0:!1
},checkHit:function(b){
if(!b.isButton){
try{
b.getCenter()
}catch(c){
return
}var d=this.getCenter().x,e=this.getCenter().y,f=b.getCenter().x,g=b.getCenter().y;
if(this.collisionCircle(d,e,21,f,g,21)){
ig.game.countarray||(ig.game.countarray=0);
ig.game.countarray++;
e=d=!1;
for(f=0;
f<this.control.lineArray.length;
f++)for(var g=this.control.lineArray[f],n=0;
n<g.length;
n++)if(g[n]==b){
if(b.directionVertical)if(this.getCenter().x<
b.getCenter().x){
var e=!0,m="left"==b.directionVertical?n:n+1;
0==n&&(d=!0)
}else this.getCenter().x>=b.getCenter().x&&(e=!1,m="left"==b.directionVertical?n+1:n,0==n&&(d=!0));
else b.directionHorizon&&(this.getCenter().y<b.getCenter().y?(e=!0,m="up"==b.directionHorizon?n:n+1,0==n&&(d=!0)):this.getCenter().y>=b.getCenter().y&&(e=!1,m="down"==b.directionHorizon?n+1:n,0==n&&(d=!0)));
m=this.checkAngle(b,n);
this.size.x=39;
this.size.y=39;
this.offset.x=27;
this.offset.y=24;
try{
var j=this.control.lineConfig[f].t-
0.17*(this.control.lineArray[f].length-1+1),p=0,q=0,r=!1;
for(d&&0==n&&(e?(r=!0,j=this.control.lineConfig[f].t):(j=this.control.lineConfig[f].t+0.17,q=1));
1<=j;
)p+=1,j-=1;
var s=this.control.getMx(j,this.control.pointArray[p]),u=this.control.getMy(j,this.control.pointArray[p]),s=s-this.size.x/2,u=u-this.size.y/2,s=Math.round(s),u=Math.round(u);
this.debugdrawSqaureX=s;
this.debugdrawSqaureY=u;
var t=f,y=b.line;
r?(this.control.lineArray[t].splice(m,0,this),q&&(this.control.lineConfig[t].t+=0.17),this.control.setLine(),
this.control.refreshLineIndex(),this.hitPos={
x:0,y:0
},this.hitPos.x=this.pos.x,this.hitPos.y=this.pos.y,this.isfakeInTween=!0,setTimeout(function(){
this.control.checkThreePair(y,!0,m)
}.bind(this),100)):(setTimeout(function(){
this.control.lineArray[t].splice(m,0,this);
q&&(this.control.lineConfig[t].t+=0.17);
this.control.setLine();
this.control.refreshLineIndex()
}.bind(this),0),setTimeout(function(){
this.control.checkThreePair(y,!0,m)
}.bind(this),100),this.hitPos={
x:0,y:0
},this.hitPos.x=this.pos.x,this.hitPos.y=
this.pos.y,this.isfakeInTween=!0);
this.isProjectile=!1;
this.checkAgainst=ig.Entity.TYPE.B;
this.line=b.line;
this.control.setLine();
this.control.refreshMarbleNum();
this.vel.x=0;
this.vel.y=0;
this.maxVel.x=0;
this.maxVel.y=0;
f=n=99
}catch(K){
return
}
}
}
}
},offAdjustment:function(b,c,d){
for(var e=this.control.lineConfig[b].t,f=0;
1<=e;
)f+=1,e-=1;
this.testValue1=e;
this.testValue2=g;
g=this.control.getMx(e,this.control.pointArray[f]);
e=this.control.getMy(e,this.control.pointArray[f]);
g-=this.size.x/2;
e-=this.size.y/
2;
g=Math.round(g);
e=Math.round(e);
this.debugBall2={
x:g,y:e
};
c=g-c;
g=e-d;
c=0.11*((Math.sqrt(c*c+g*g)-46)/46);
b=this.control.lineConfig[b].t+(0.13-c);
for(var g=0;
1<=b;
)g+=1,b-=1;
this.testValue1=b;
this.testValue2=g;
c=this.control.getMx(b,this.control.pointArray[g]);
d=this.control.getMy(b,this.control.pointArray[g]);
c-=this.size.x/2;
d-=this.size.y/2;
c=Math.round(c);
d=Math.round(d);
return{
x:c,y:d
}
},fakeInTween:function(){
var b=this.hitPos.x-this.pos.x,c=this.hitPos.y-this.pos.y;
this.alPos={
x:0,y:0
};
this.alPos.x=
b;
this.alPos.y=c;
var d=this;
this.tweenStar1=(new ig.TweenDef(this.alPos)).to({
x:0,y:0
},100).onComplete(function(){
d.isfakeInTween=!1
}).easing(ig.Tween.Easing.Cubic.EaseOut);
this.tweenStar1.start()
},fakeInTween2:function(b,c){
this.isfakeInTween=!0;
this.vel.x=0;
this.vel.y=0;
var d=this;
this.alPos={
x:0,y:0
};
this.alPos.x=0;
this.alPos.y=0;
console.log(b);
console.log(c);
this.tweenStar1=(new ig.TweenDef(this.alPos)).to({
x:b,y:c
},2E3).onComplete(function(){
d.control.isStopSpeed=!1;
d.isfakeInTween=!1
}).easing(ig.Tween.Easing.Cubic.EaseOut);

this.tweenStar1.start()
},getCenter:function(){
return{
x:this.pos.x+this.size.x/2,y:this.pos.y+this.size.y/2
}
},isBreak:!1,breakMarble:function(){
this.isBreak||(this.maxVel.x=0,this.maxVel.y=0,this.currentAnim=this.anims.break.rewind(),this.isBreak=!0,this.zIndex=3E3,ig.game.sortEntitiesDeferred())
},kill:function(){
this.isPower&&this.control.activePower(this.powerType);
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.game-projectile").requires("impact.entity").defines(function(){
EntityProjectile=ig.Entity.extend({
zIndex:1700,size:{
x:114,y:103
},offset:{
x:0.5,y:0.5
},dragon1:new ig.AnimationSheet("media/graphics/game/dragon-land.png",114,103),dragon2:new ig.AnimationSheet("media/graphics/game/dragon-lava.png",114,103),dragon3:new ig.AnimationSheet("media/graphics/game/dragon-pool.png",114,103),dragon4:new ig.AnimationSheet("media/graphics/game/dragon-sand.png",114,103),rockImg:new ig.Image("media/graphics/game/ancient-rock.png"),
redBallImg:new ig.Image("media/graphics/game/red-single.png"),blueBallImg:new ig.Image("media/graphics/game/blue-single.png"),purpleBallImg:new ig.Image("media/graphics/game/purple-single.png"),yellowBallImg:new ig.Image("media/graphics/game/yellow-single.png"),greenBallImg:new ig.Image("media/graphics/game/green-single.png"),nextBall:[],init:function(b,c,d){
this.parent(b,c,d);
switch(ig.game.map){
case "mountain":this.animationSheet=this.dragon1;
break;
case "lake":this.animationSheet=this.dragon2;
break;

case "rock":this.animationSheet=this.dragon3;
break;
case "sand":this.animationSheet=this.dragon4
}this.anims.idle=new ig.Animation(this.animationSheet,0,[0],!0);
this.currentAnim=this.anims.idle;
null==this.pointer&&(this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]);
this.testTimer=new ig.Timer(1)
},update:function(){
this.parent();
0==this.nextBall.length&&this.initNextBall();
this.updateAngle();
this.checkFirstPressed()
},tweenShootAnim:function(){
this.isShooting=!0;
var b=this.pos.x+this.size.x/2,
c=this.pos.y+this.size.y/2,d=this.mouseAngle,e=b+20*Math.cos(d),f=c+20*Math.sin(d),d=this.pos.x,g=this.pos.y,b=this.pos.x+b-e,c=this.pos.y+c-f;
this.tweenShoot=(new ig.TweenDef(this.pos)).to({
x:b,y:c
},80).onComplete(function(){
console.log()
}).easing(ig.Tween.Easing.Quintic.EaseOut);
var n=this;
this.tweenShoot2=(new ig.TweenDef(this.pos)).to({
x:d,y:g
},80).onComplete(function(){
n.isShooting=!1
}).easing(ig.Tween.Easing.Quintic.EaseOut);
this.tweenShoot.chain(this.tweenShoot2);
this.tweenShoot.start()
},draw:function(){
this.rockImg.draw(this.rockPos.x-
20,this.rockPos.y-20);
this.drawBall();
this.parent()
},drawBall:function(){
var b=this.pos.y+this.size.y/2,c=this.mouseAngle,d=this.pos.x+this.size.x/2+50*Math.cos(c)-22,b=b+50*Math.sin(c)-22;
switch(this.nextBall[1]){
case "blue":this.blueBallImg.draw(d,b);
break;
case "green":this.greenBallImg.draw(d,b);
break;
case "purple":this.purpleBallImg.draw(d,b);
break;
case "red":this.redBallImg.draw(d,b);
break;
case "yellow":this.yellowBallImg.draw(d,b);
break;
default:this.blueBallImg.draw(d,b)
}
},updateAngle:function(){
this.mouseAngle=
Math.atan2(this.pointer.pos.y+ig.game.screen.y-(this.pos.y+this.size.y/2),this.pointer.pos.x+ig.game.screen.x-(this.pos.x+this.size.x/2));
this.anims.idle.angle=this.mouseAngle
},clicked:function(){
var b=this.nextBall[1];
this.nextBall[1]=this.nextBall[0];
this.nextBall[0]=b
},checkFirstPressed:function(){
var b=Math.atan2(this.pointer.pos.y+ig.game.screen.y-(this.pos.y+this.size.y/2),this.pointer.pos.x+ig.game.screen.x-(this.pos.x+this.size.x/2)),c=700*Math.cos(b),b=700*Math.sin(b);
if(this.pointer.isFirstPressed&&
ig.game.getEntitiesByType(EntitySpeedToggleButton)[0]!==this.pointer.hoveringItem&&ig.game.getEntitiesByType(EntityProjectile)[0]!==this.pointer.hoveringItem&&ig.game.getEntitiesByType(EntityGameUiSetting)[0]!==this.pointer.hoveringItem&&!this.isShooting&&!this.marbleControl.isEndGame){
ig.game.shots+=1;
this.tweenShootAnim();
var d=this.pos.y+this.size.y/2,e=this.mouseAngle,f=this.pos.x+this.size.x/2+50*Math.cos(e)-22,d=d+50*Math.sin(e)-22;
this.marble=ig.game.spawnEntity(EntityGameMarble,f,d,{
size:{
x:39,
y:39
},offset:{
x:27,y:24
},vel:{
x:c,y:b
},isProjectile:!0,isTest:!0,control:this.marbleControl,color:this.nextBall[1],checkAgainst:ig.Entity.TYPE.A
});
this.shufferNextBall();
ig.soundHandler.sfxPlayer.play("shootSound")
}
},initNextBall:function(){
if(this.marbleControl.setColor&&0==this.nextBall.length)for(var b=0;
2>b;
b++){
var c=this.marbleControl.setColor.length,c=Math.floor(Math.random()*c)+0;
this.nextBall.push(this.marbleControl.setColor[c])
}
},shufferNextBall:function(){
if(this.marbleControl.setColor){
this.nextBall.pop();

var b=this.marbleControl.setColor.length,b=Math.floor(Math.random()*b)+0;
this.nextBall.splice(0,0,this.marbleControl.setColor[b])
}
},changeBall:function(){
for(var b=0;
b<this.nextBall.length;
b++){
for(var c=!1,d=0;
d<this.marbleControl.setColor.length;
d++)this.nextBall[b]==this.marbleControl.setColor[d]&&(c=!0);
c||(c=this.marbleControl.setColor.length,c=Math.floor(Math.random()*c)+0,this.nextBall[b]=this.marbleControl.setColor[c])
}
}
})
});
ig.baked=!0;

ig.module("game.entities.game-ui-setting").requires("impact.entity").defines(function(){
EntityGameUiSetting=ig.Entity.extend({
type:ig.Entity.TYPE.A,zIndex:5E3,size:{
x:70,y:75
},settingButton:new ig.AnimationSheet("media/graphics/game/setting-button.png",70,75),ignorePause:!0,isClicked:!1,isMenu:!1,isButton:!0,init:function(b,c,d){
this.parent(b,c,d);
this.anims.idle=new ig.Animation(this.settingButton,0,[0],!0);
this.currentAnim=this.anims.idle
},update:function(){
this.parent()
},draw:function(){
this.parent()
},
triggerClick:function(){
ig.game.spawnEntity(EntityGameUiSettingPopup,0,0,{
header:"setting",isMenu:this.isMenu
});
ig.game.pause();
(this.moreBtn=ig.game.getEntitiesByType(EntityButtonMoreGames)[0])&&this.moreBtn.hide()
},clicked:function(){
if(!this.isClicked){
ig.soundHandler.sfxPlayer.play("buttonSound");
this.isClicked=!0;
this.pos.y+=5;
var b=this;
setTimeout(function(){
b.pos.y-=5;
setTimeout(function(){
b.triggerClick()
},100)
},50)
}
},hovering:function(){

},leave:function(){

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
},remove:function(b){
delete this.tempData[b]
},clear:function(){
this.tempData={

}
}
})
});
ig.baked=!0;

ig.module("plugins.web-storage").requires("plugins.fake-storage").defines(function(){
WebStorage=ig.Class.extend({
namespace:"testNameSpace",collection:!1,globalData:{

},tempData:!1,prevData:{

},dive:[],_castToObject:function(b){
return this._isObject(b)?b:{

}
},_isNull:function(b){
return null===b||void 0===b
},_isObject:function(b){
return!this._isNull(b)&&"object"===typeof b
},_isEmptyArray:function(b){
return!(void 0!==typeof b&&0<b.length)
},_isEmptyObject:function(b){
if(!this._isObject(b))return!0;
if(0<
b.length)return!1;
if(0===b.length)return!0;
var c=Object.prototype.hasOwnProperty,d;
for(d in b)if(c.call(b,d))return!1;
return!0
},_dive:function(){
this.tempData=this._fetch();
this.prevData=ig.copy(this.globalData);
if(!this._isEmptyArray(this.dive))for(var b=0;
b<this.dive.length;
b++){
var c=this.dive[b];
this.tempData[c]=this._castToObject(this.tempData[c]);
this.tempData=this.tempData[c]
}return this
},_fetch:function(){
this.globalData=ig.game.storage.get(this.namespace);
this._isNull(this.globalData)&&(this.globalData=
{

});
return this.globalData
},prepareStorage:function(){
if(!ig.game.storage)try{
localStorage.setItem("testStorage","testStorage"),localStorage.removeItem("testStorage"),localStorageSupport="localStorage"in window&&null!==window.localStorage,ig.game.storage=new ig.Storage
}catch(b){
ig.game.storage=new ig.FakeStorage
}
},init:function(b){
this.prepareStorage();
this._isObject(b)&&(this.namespace=b.namespace||this.namespace,this.collection=b.collection||this.collection,this.dive=b.dive||this.dive);
this.dive=
this.dive||[];
this._dive()
},commit:function(){
this.prevData=ig.copy(this.globalData);
ig.game.storage.set(this.namespace,this.prevData);
this._dive();
return this
},rollback:function(){
this.globalData=ig.copy(this.prevData);
ig.game.storage.set(this.namespace,this.globalData);
this._dive();
return this
},isSet:function(b){
return this._isNull(this.tempData)?!1:this._isNull(b)?!this._isNull(this.tempData[this.collection]):!(this._isNull(this.tempData[this.collection])||this._isNull(this.tempData[this.collection][b]))
},
setInit:function(b,c){
this.isSet(c)||this.set(b,c);
return this
},set:function(b,c){
null===c||void 0===c?this.tempData[this.collection]=b:(this.tempData[this.collection]=this._castToObject(this.tempData[this.collection]),this.tempData[this.collection][c]=b);
return this
},setHighest:function(b,c){
var d=NaN;
this._isNull(c)?(d=this.getFloat(),!isNaN(d)&&b>d&&this.set(b)):(d=this.getFloat(c),!isNaN(d)&&b>d&&this.set(b,c));
return this
},get:function(b){
return this._isNull(b)?this._isNull(this.tempData)||this._isNull(this.tempData[this.collection])?
void 0:this.tempData[this.collection]:this._isNull(this.tempData)||this._isNull(this.tempData[this.collection])||this._isNull(this.tempData[this.collection][b])?void 0:this.tempData[this.collection][b]
},getInt:function(b){
return parseInt(this.get(b))
},getFloat:function(b){
return parseFloat(this.get(b))
},getBool:function(b){
return!!this.get(b)
},unset:function(b){
this._isNull(this.tempData[this.collection])||(this._isNull(b)?delete this.tempData[this.collection]:this.isSet(b)&&delete this.tempData[this.collection][b]);

return this
},clear:function(){
delete this.globalData;
return this
}
})
});
ig.baked=!0;

ig.module("game.entities.game-ui-setting-popup").requires("impact.entity","plugins.web-storage").defines(function(){
EntityGameUiSettingPopup=ig.Entity.extend({
type:ig.Entity.TYPE.A,zIndex:1E5,size:{
x:570,y:425
},pausePopup:new ig.AnimationSheet("media/graphics/game/pause-popup.png",570,425),musicBarImage:new ig.Image("media/graphics/game/slider-bar-off.png"),soundBarImage:new ig.Image("media/graphics/game/slider-bar-off.png"),soundIcon:new ig.Image("media/graphics/game/music-icon.png"),musicIcon:new ig.Image("media/graphics/game/sound-icon.png"),
ignorePause:!0,isMenu:!1,init:function(b,c,d){
this.parent(b,c,d);
this.pos.x=0.5*ig.system.width-0.5*this.size.x;
this.pos.y=0.5*ig.system.height-0.5*this.size.y;
this.anims.idle=new ig.Animation(this.pausePopup,0,[0],!0);
this.currentAnim=this.anims.idle;
this.spanwElement=!1
},update:function(){
this.parent();
this.spanwElement||(this.spanwElement=!0,this.spawnUI());
if(ig.input.pressed("click")){
var b=ig.input.mouse;
this.okButton&&b.x>this.okButton.pos.x&&(b.x<this.okButton.pos.x+this.okButton.size.x&&
b.y>this.okButton.pos.y&&b.y<this.okButton.pos.y+this.okButton.size.y)&&this.okButton.clicked();
b=ig.input.mouse;
this.homeButton&&b.x>this.homeButton.pos.x&&(b.x<this.homeButton.pos.x+this.homeButton.size.x&&b.y>this.homeButton.pos.y&&b.y<this.homeButton.pos.y+this.homeButton.size.y)&&this.homeButton.clicked();
b=ig.input.mouse;
this.restartButton&&b.x>this.restartButton.pos.x&&(b.x<this.restartButton.pos.x+this.restartButton.size.x&&b.y>this.restartButton.pos.y&&b.y<this.restartButton.pos.y+this.restartButton.size.y)&&
this.restartButton.clicked();
var c=this.knobs.sound;
b.x>c.pos.x&&b.x<c.pos.x+c.size.x&&b.y>c.pos.y&&b.y<c.pos.y+c.size.y&&!c.isClick&&(c.isClick=!0);
c=this.knobs.music;
b.x>c.pos.x&&b.x<c.pos.x+c.size.x&&b.y>c.pos.y&&b.y<c.pos.y+c.size.y&&!c.isClick&&(c.isClick=!0)
}ig.input.released("click")&&(b=ig.input.mouse,c=this.knobs.sound,b.x>c.pos.x&&b.x<c.pos.x+c.size.x&&(b.y>c.pos.y&&b.y<c.pos.y+c.size.y)&&this.knobs.sound.released(),c=this.knobs.music,b.x>c.pos.x&&b.x<c.pos.x+c.size.x&&(b.y>c.pos.y&&b.y<
c.pos.y+c.size.y)&&this.knobs.music.released(),this.knobs.sound.isClick=!1,this.knobs.music.isClick=!1)
},spawnUI:function(){
this.overlay=ig.game.spawnEntity(EntityOverlay,0,0,{

});
this.barSetting={
sound:{
x:this.pos.x+220,y:this.pos.y+220,img:this.soundBarImage
},music:{
x:this.pos.x+220,y:this.pos.y+130,img:this.musicBarImage
}
};
this.musicValue=this.soundValue=1;
this.knobs={
sound:ig.game.spawnEntity(EntityKnob,0,0,{
control:this,knobType:"sfx",value:this.soundValue,setting:this.barSetting.music
}),music:ig.game.spawnEntity(EntityKnob,
0,0,{
control:this,knobType:"bgm",value:this.musicValue,setting:this.barSetting.sound
})
};
this.isMenu?this.homeButton=ig.game.spawnEntity(EntityGameUiHome,0,0,{
control:this,knob:this.knobs
}):(this.okButton=ig.game.spawnEntity(EntityGameUiOk,0,0,{
control:this,knob:this.knobs
}),this.homeButton=ig.game.spawnEntity(EntityGameUiHome,0,0,{
control:this,knob:this.knobs
}),this.restartButton=ig.game.spawnEntity(EntityGameUiRestart,0,0,{
control:this,knob:this.knobs
}));
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]
},
draw:function(){
var b=ig.system.context;
b.fillStyle="rgba(0, 0, 0, 0.65)";
b.rect(0,0,ig.system.width,ig.system.height);
b.fill();
this.parent();
this.header="setting";
b.font="65px soup";
b.fillStyle="#ffdd40";
b.textAlign="center";
b.fillText(_STRINGS.Game.Setting,this.pos.x+298,this.pos.y+75);
this.musicBarImage.draw(this.barSetting.music.x,this.barSetting.music.y);
this.soundBarImage.draw(this.barSetting.sound.x,this.barSetting.sound.y);
this.musicIcon.draw(this.barSetting.music.x-90,this.barSetting.music.y-
20);
this.soundIcon.draw(this.barSetting.sound.x-90,this.barSetting.sound.y-20)
},clicked:function(){

},hovering:function(){

},leave:function(){

},kill:function(){
this.knobs.sound.kill();
this.knobs.music.kill();
this.okButton&&this.okButton.kill();
this.homeButton&&this.homeButton.kill();
this.restartButton&&this.restartButton.kill();
this.overlay.kill();
this.parent()
}
});
EntityKnob=ig.Entity.extend({
type:ig.Entity.TYPE.A,zIndex:100001,size:{
x:51,y:54
},knob:new ig.AnimationSheet("media/graphics/game/slider-knot.png",
41,44),soundFillImage:new ig.Image("media/graphics/game/slider-bar-on.png"),ignorePause:!0,init:function(b,c,d){
this.parent(b,c,d);
this.anims.idle=new ig.Animation(this.knob,0,[0],!0);
this.currentAnim=this.anims.idle;
this.setPos();
this.isClick=!1
},setPos:function(){
if("bgm"==this.knobType){
var b=new WebStorage({
collection:"bgm",namespace:"dinoEggDefenseVolume"
});
this.value=b.get("bgm");
null==this.value&&(this.value=1);
ig.soundHandler.bgmPlayer.volume(this.value)
}else b=new WebStorage({
collection:"sfx",
namespace:"dinoEggDefenseVolume"
}),this.value=b.get("sfx"),null==this.value&&(this.value=1),ig.soundHandler.sfxPlayer.volume(this.value);
this.pos.x=this.setting.x+this.setting.img.width*this.value-29*this.value;
this.pos.y=this.setting.y-5
},updatePos:function(b){
var c=this.setting.x+1*this.setting.img.width-29,d=this.setting.x,e=0,e=b>c?c:b<d?d:b;
this.pos.x=e;
this.value=(e-d)/(c-d)
},updateVal:function(){
if("bgm"==this.knobType){
ig.soundHandler.bgmPlayer.volume(this.value);
var b=new WebStorage({
collection:"bgm",
namespace:"dinoEggDefenseVolume"
});
b.set(this.value,"bgm").commit().get(this.value)
}else ig.soundHandler.sfxPlayer.volume(this.value),b=new WebStorage({
collection:"sfx",namespace:"dinoEggDefenseVolume"
}),b.set(this.value,"sfx").commit().get(this.value)
},update:function(){
this.parent();
this.isClick&&this.clicking();
this.pointer||(this.pointer=this.control.pointer);
if(ig.game.paused&&ig.ua.mobile){
var b=this.control.pointer.pos;
b.x>this.pos.x&&b.x<this.pos.x+this.size.x&&(b.y>this.pos.y&&b.y<this.pos.y+
this.size.y)&&this.clicking()
}
},draw:function(){
var b=this.soundFillImage.width*this.value+0*this.value;
20>=b?b=20:40>=b&&(b=40);
this.soundFillImage.draw(this.setting.x,this.setting.y,0,0,b,this.soundFillImage.height);
this.parent()
},released:function(){
this.updateVal();
ig.soundHandler.sfxPlayer.play("buttonSound")
},clicking:function(){
this.updatePos(this.pointer.pos.x-0.5*this.size.x);
this.updateVal()
},hovering:function(){

},leave:function(){
this.updateVal()
}
});
EntityGameUiOk=ig.Entity.extend({
type:ig.Entity.TYPE.A,
zIndex:100001,size:{
x:87,y:94
},knob:new ig.AnimationSheet("media/graphics/game/setting-play.png",87,94),ignorePause:!0,isClicked:!1,init:function(b,c,d){
this.parent(b,c,d);
this.anims.idle=new ig.Animation(this.knob,0,[0],!0);
this.currentAnim=this.anims.idle;
this.pos.x=this.control.pos.x+(0.5*this.control.size.x-0.5*this.size.x)+5;
this.pos.y=this.control.pos.y+0.535*this.control.size.x
},update:function(){
this.parent();
if(ig.game.paused&&ig.ua.mobile){
var b=this.control.pointer.pos;
b.x>this.pos.x&&
b.x<this.pos.x+this.size.x&&(b.y>this.pos.y&&b.y<this.pos.y+this.size.y)&&this.clicked()
}
},draw:function(){
this.parent()
},triggerClick:function(){
ig.game.paused=!1;
this.moreBtn=ig.game.getEntitiesByType(EntityButtonMoreGames)[0];
this.settingButton=ig.game.getEntitiesByType(EntityGameUiSetting)[0];
this.moreBtn&&this.moreBtn.show();
this.settingButton&&(this.settingButton.isClicked=!1);
this.control.kill();
ig.game.resume()
},clicked:function(){
if(!this.isClicked){
ig.soundHandler.sfxPlayer.play("buttonSound");

this.isClicked=!0;
this.pos.y+=5;
var b=this;
setTimeout(function(){
b.pos.y-=5;
setTimeout(function(){
b.triggerClick()
},100)
},50)
}
},hovering:function(){

},leave:function(){

}
});
EntityGameUiHome=ig.Entity.extend({
type:ig.Entity.TYPE.A,zIndex:100001,size:{
x:85,y:85
},knob:new ig.AnimationSheet("media/graphics/game/setting-home-button.png",87,94),ignorePause:!0,isClicked:!1,init:function(b,c,d){
this.parent(b,c,d);
this.anims.idle=new ig.Animation(this.knob,0,[0],!0);
this.currentAnim=this.anims.idle;
this.pos.x=
this.control.isMenu?this.control.pos.x+(0.5*this.control.size.x-0.5*this.size.x)+5:this.control.pos.x+(0.5*this.control.size.x-0.5*this.size.x)-100;
this.pos.y=this.control.pos.y+0.535*this.control.size.x
},update:function(){
this.parent();
if(ig.game.paused&&ig.ua.mobile){
var b=this.control.pointer.pos;
b.x>this.pos.x&&b.x<this.pos.x+this.size.x&&(b.y>this.pos.y&&b.y<this.pos.y+this.size.y)&&this.clicked()
}
},draw:function(){
this.parent()
},released:function(){

},triggerClick:function(){
ig.game.paused=!1;

(this.moreBtn=ig.game.getEntitiesByType(EntityButtonMoreGames)[0])&&this.moreBtn.show();
this.control.kill();
ig.game.resume();
ig.game.director.loadLevel(1)
},clicked:function(){
if(!this.isClicked){
ig.soundHandler.sfxPlayer.play("buttonSound");
this.isClicked=!0;
this.pos.y+=5;
var b=this;
setTimeout(function(){
b.pos.y-=5;
setTimeout(function(){
b.triggerClick()
},100)
},50)
}
},hovering:function(){

},leave:function(){

}
});
EntityGameUiRestart=ig.Entity.extend({
type:ig.Entity.TYPE.A,zIndex:100001,size:{
x:85,y:85
},
knob:new ig.AnimationSheet("media/graphics/game/retry-button.png",87,94),ignorePause:!0,isClicked:!1,init:function(b,c,d){
this.parent(b,c,d);
this.anims.idle=new ig.Animation(this.knob,0,[0],!0);
this.currentAnim=this.anims.idle;
this.pos.x=this.control.pos.x+(0.5*this.control.size.x-0.5*this.size.x)+110;
this.pos.y=this.control.pos.y+0.535*this.control.size.x
},update:function(){
this.parent();
if(ig.game.paused&&ig.ua.mobile){
var b=this.control.pointer.pos;
b.x>this.pos.x&&b.x<this.pos.x+this.size.x&&(b.y>
this.pos.y&&b.y<this.pos.y+this.size.y)&&this.clicked()
}
},draw:function(){
this.parent()
},triggerClick:function(){
ig.game.paused=!1;
ig.game.director.loadLevel(2)
},clicked:function(){
if(!this.isClicked){
ig.soundHandler.sfxPlayer.play("buttonSound");
this.isClicked=!0;
this.pos.y+=5;
var b=this;
setTimeout(function(){
b.pos.y-=5;
setTimeout(function(){
b.triggerClick()
},100)
},50)
}
},hovering:function(){

},leave:function(){

}
});
EntityOverlay=ig.Entity.extend({
type:ig.Entity.TYPE.A,zIndex:1E5,ignorePause:!0,init:function(b,
c,d){
this.parent(b,c,d);
this.size.x=ig.system.width;
this.size.y=ig.system.height
},update:function(){
this.parent()
},draw:function(){
this.parent()
},clicked:function(){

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

ig.module("game.entities.main-control").requires("impact.entity").defines(function(){
EntityMainControl=ig.Entity.extend({
zIndex:1600,pos:new Vector2(0,0),size:new Vector2(20,20),color:new ColorRGB(125,255,125,1),bgImg:new ig.Image("media/graphics/game/bg-1.png"),titleImg:new ig.Image("media/graphics/game/title-logo.png"),init:function(b,c,d){
this.parent(b,c,d);
this.startButton=ig.game.spawnEntity(EntityStartButton,370,350,{
control:this
});
this.moreGameButton=ig.game.spawnEntity(EntityButtonMoreGames,
370,450,{

});
this.soundButton=ig.game.spawnEntity(EntityGameUiSetting,850,20,{
isMenu:!0
});
ig.game.spawnEntity(ig.FullscreenButton,20,20,{
enterImage:new ig.Image("media/graphics/misc/enter-fullscreen-transparent.png"),exitImage:new ig.Image("media/graphics/misc/exit-fullscreen-transparent.png"),moregame:this
});
this.titlePos={
x:ig.system.width/2.115,y:-300
};
this.tweenTitle=(new ig.TweenDef(this.titlePos)).to({
y:40
},500).easing(ig.Tween.Easing.Back.EaseOut);
this.tweenTitle.start()
},update:function(){
this.parent()
},
respawnMoreGame:function(){
this.moreGameButton&&this.moreGameButton.kill();
this.moreGameButton=ig.game.spawnEntity(EntityButtonMoreGames,370,450,{

})
},draw:function(){
this.bgImg.draw(0,0);
this.titleImg.draw(ig.system.width/2.115-this.titleImg.width/2,this.titlePos.y);
this.parent()
}
});
EntityStartButton=ig.Entity.extend({
type:ig.Entity.TYPE.A,zIndex:1700,size:{
x:242,y:77
},isClicked:!1,animSheet:new ig.AnimationSheet("media/graphics/game/button-play.png",242,77),scale:{
x:1,y:1
},_offset:{
x:0,y:0
},_scale:{
x:1,
y:1
},_size:{
x:0,y:0
},init:function(b,c,d){
this.parent(b,c,d);
this.oriPosX=this.pos.x;
this.oriPosY=this.pos.y;
this.addAnim("idle",0.2,[0]);
this._offset.x=this.offset.x;
this._offset.y=this.offset.y;
this._size.x=this.size.x;
this._size.y=this.size.y;
this.setScale(0,0);
this.sst=0.01;
this.tweenScale=(new ig.TweenDef(this)).to({
sst:1
},300).easing(ig.Tween.Easing.Cubic.EaseOut);
this.tweenScale.start()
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
this.pos.x+=(d-this.size.x)/2;
this.pos.y+=(e-this.size.y)/2
},update:function(){
this.parent();
this.setScale(this.sst,this.sst)
},draw:function(){
var b=ig.system.context;
b.save();
b.translate(ig.system.getDrawPos(this.pos.x.round()-this.offset.x-ig.game.screen.x),
ig.system.getDrawPos(this.pos.y.round()-this.offset.y-ig.game.screen.y));
b.scale(this._scale.x,this._scale.y);
this.currentAnim.draw(0,0);
b.restore()
},clicked:function(){
if(!this.isClicked){
this.isClicked=!0;
var b=this;
this.tweenClick=(new ig.TweenDef(this.pos)).to({
y:this.pos.y+10
},50).onComplete(function(){
console.log()
});
this.tweenClick2=(new ig.TweenDef(this.pos)).to({
y:this.pos.y-10
},50).onComplete(function(){
ig.soundHandler.sfxPlayer.play("buttonSound");
b.goToLevel()
});
this.tweenClick.chain(this.tweenClick2);

this.tweenClick.start()
}
},released:function(){

},goToLevel:function(){
this.control.moreGameButton.hide();
ig.game.loadLevel(LevelLevelSelect)
}
})
});
ig.baked=!0;

ig.module("game.levels.mainmenu").requires("impact.image","game.entities.pointer-selector","game.entities.main-control").defines(function(){
LevelMainmenu={
entities:[{
type:"EntityPointerSelector",x:804,y:-48
},{
type:"EntityMainControl",x:4,y:0
}],layer:[{
name:"new_layer_0",width:16,height:9,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/desktop/ingame-bg.png",repeat:!1,preRender:!0,distance:"1",tilesize:60,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],[17,18,19,
20,21,22,23,24,25,26,27,28,29,30,31,32],[33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48],[49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64],[65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96],[97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112],[113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128],[129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144]]
}]
};
LevelMainmenuResources=[new ig.Image("media/graphics/backgrounds/desktop/ingame-bg.png")]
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
this.mutetest?
(console.log("unmute"),ig.soundHandler.unmuteAll(!0),this.mutetest=!1):(console.log("mute"),ig.soundHandler.muteAll(!0),this.mutetest=!0)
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
ig.global.wm||(ig.game.testControl=this,this.initTestCase3());
ig.game.spawnEntity(ig.FullscreenButton,5,5,{
enterImage:new ig.Image("media/graphics/misc/enter-fullscreen-transparent.png"),exitImage:new ig.Image("media/graphics/misc/exit-fullscreen-transparent.png")
})
},
initTestCase1:function(){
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
this.initTestCase2Initialized=
!0;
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
console.log("Pause",b);
this.coordsTween.resume()
}.bind(this)).onResume(function(b){
console.log("Resume",
b)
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
this.tweenEntity=
ig.game.spawnEntity(EntityTest,895,49,{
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
control:this,size:new Vector2(68,48),color:new ColorRGB(255,125,125,1)
}),pause:ig.game.spawnEntity(EntityButton,
800,150,{
control:this,size:new Vector2(68,48),color:new ColorRGB(255,125,125,1)
}),resume:ig.game.spawnEntity(EntityButton,800,200,{
control:this,size:new Vector2(68,48),color:new ColorRGB(255,125,125,1)
}),end:ig.game.spawnEntity(EntityButton,800,250,{
control:this,size:new Vector2(68,48),color:new ColorRGB(255,125,125,1)
}),pGame:ig.game.spawnEntity(EntityButton,800,300,{
control:this,size:new Vector2(68,48),color:new ColorRGB(255,125,125,1)
})
};
this.setupTweenControlButtons()
},setupTweenControlButtons:function(){
var b=
null;
for(buttonKey in this.tweenControlButtons)b=this.tweenControlButtons[buttonKey],b.name=buttonKey,b.backgroundColor=b.color.getStyle(),b.foregroundColor=b.color.getInvertedColor().getStyle(),b.draw=function(){
ig.system.context.fillStyle=this.backgroundColor;
ig.system.context.fillRect(this.pos.x,this.pos.y,this.size.x,this.size.y);
ig.system.context.fillStyle=this.foregroundColor;
ig.system.context.font="18px Arial";
ig.system.context.textBaseline="middle";
ig.system.context.textAlign="center";
ig.system.context.fillText(this.name,
this.pos.x+0.5*this.size.x,this.pos.y+0.5*this.size.y)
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
this.tweenControlButtons.pause.clicked=
function(){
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
this.tweenControlButtons.resume.released=function(){

};
this.tweenControlButtons.end.clicked=function(){
console.log("end");
this.control.tweenControl.end()
};
this.tweenControlButtons.end.clicking=
function(){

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
},drawTestCase3Info:function(){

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

ig.module("game.levels.test-mobile").requires("impact.image","game.entities.branding-logo-placeholder","game.entities.buttons.button-more-games","game.entities.pointer").defines(function(){
LevelTestMobile={
entities:[{
type:"EntityBrandingLogoPlaceholder",x:216,y:548,settings:{
div_layer_name:"layer_mainmenu",centralize:"true"
}
},{
type:"EntityButtonMoreGames",x:204,y:372,settings:{
div_layer_name:"layer_moregames_mainmenu"
}
},{
type:"EntityPointer",x:444,y:192
}],layer:[{
name:"background",width:9,height:16,
linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/mobile/background.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:60,foreground:!1,data:[[1,2,3,4,5,6,7,8,9],[10,11,12,13,14,15,16,17,18],[19,20,21,22,23,24,25,26,27],[28,29,30,31,32,33,34,35,36],[37,38,39,40,41,42,43,44,45],[46,47,48,49,50,51,52,53,54],[55,56,57,58,59,60,61,62,63],[64,65,66,67,68,69,70,71,72],[73,74,75,76,77,78,79,80,81],[82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99],[100,101,102,103,104,105,106,
107,108],[109,110,111,112,113,114,115,116,117],[118,119,120,121,122,123,124,125,126],[127,128,129,130,131,132,133,134,135],[136,137,138,139,140,141,142,143,144]]
}]
};
LevelTestMobileResources=[new ig.Image("media/graphics/backgrounds/mobile/background.jpg")]
});
ig.baked=!0;

ig.module("game.levels.ingame").requires("impact.image","game.entities.pointer","game.entities.buttons.button-sound","game.entities.game-control").defines(function(){
LevelIngame={
entities:[{
type:"EntityPointer",x:1028,y:168
},{
type:"EntityGameControl",x:20,y:300
}],layer:[{
name:"background",width:16,height:9,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/desktop/ingame-bg.png",repeat:!1,preRender:!0,distance:"1",tilesize:60,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,
14,15,16],[17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32],[33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48],[49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64],[65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96],[97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112],[113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128],[129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144]]
}]
};
LevelIngameResources=[new ig.Image("media/graphics/backgrounds/desktop/ingame-bg.png")]
});

ig.baked=!0;

ig.module("game.entities.level-select").requires("impact.entity").defines(function(){
EntityLevelSelect=ig.Entity.extend({
zIndex:1600,pos:new Vector2(0,0),size:new Vector2(20,20),color:new ColorRGB(125,255,125,1),bgImg1:new ig.Image("media/graphics/game/bg-1.png"),bgImg2:new ig.Image("media/graphics/game/bg-2.png"),bgImg3:new ig.Image("media/graphics/game/bg-3.png"),bgImg4:new ig.Image("media/graphics/game/bg-4.png"),status:"",init:function(b,c,d){
var e=new WebStorage({
collection:"currLevel",namespace:"dinoEggDefendUnlockLevel"
});

this.currLevel=e.get("currLevel");
null==this.currLevel&&(this.currLevel=1,e.set(this.currLevel,"currLevel").commit().get(this.currLevel));
this.parent(b,c,d);
this.theme1=ig.game.spawnEntity(EntityThemes,0,0,{
control:this,themes:"mountain"
});
this.theme2=ig.game.spawnEntity(EntityThemes,0,0,{
control:this,themes:"lake"
});
this.theme3=ig.game.spawnEntity(EntityThemes,0,0,{
control:this,themes:"rock"
});
this.theme4=ig.game.spawnEntity(EntityThemes,0,0,{
control:this,themes:"sand"
});
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];

this.titleText=_STRINGS.Game.CHAPTERSELECT;
ig.game.sortEntitiesDeferred();
ig.game.map="mountain";
this.map=this.bgImg1;
this.backButton=ig.game.spawnEntity(EntityBack,50,100,{
control:this
});
this.status="themes";
if(ig.game.isUnlockLevel)switch(this.unlockDisable=!0,ig.game.level){
case 5:this.theme2.unlockLevel();
break;
case 9:this.theme3.unlockLevel();
break;
case 13:this.theme4.unlockLevel()
}else this.unlockDisable=!1
},update:function(){
this.parent()
},draw:function(){
this.map.draw(0,0);
this.parent();
var b=
ig.system.context;
b.font="50px soup";
b.textAlign="center";
b.fillStyle="#ffea34";
b.fillText(this.titleText,ig.system.width/2,60)
},themeShow:function(){
this.theme1.show();
this.theme2.show();
this.theme3.show();
this.theme4.show();
for(var b=0;
b<this.levelGroup.length;
b++)this.levelGroup[b].kill();
this.theme1.isClicked=!1;
this.theme2.isClicked=!1;
this.theme3.isClicked=!1;
this.theme4.isClicked=!1;
this.status="themes";
this.titleText=_STRINGS.Game.CHAPTERSELECT
},themeHide:function(){
this.theme1.hide();
this.theme2.hide();

this.theme3.hide();
this.theme4.hide();
this.tweenText=(new ig.TweenDef(this)).to({

},200).onComplete(function(){
this.titleText=_STRINGS.Game.LEVELSELECT;
switch(ig.game.map){
case "mountain":this.map=this.bgImg1;
var b=1;
break;
case "lake":this.map=this.bgImg3;
b=2;
break;
case "rock":this.map=this.bgImg2;
b=3;
break;
case "sand":this.map=this.bgImg4,b=4
}this.spawnLevel(b)
}).start()
},spawnLevel:function(b){
ig.game.totalLevel=16;
var c=4*b;
this.levelGroup=[];
for(b=4*b-4;
b<c&&!(b>=ig.game.totalLevel);
b++)this.level=
ig.game.spawnEntity(EntityLevelBox,0,0,{
control:this,level:b+1
}),this.levelGroup.push(this.level)
}
});
EntityLevelBox=ig.Entity.extend({
type:ig.Entity.TYPE.A,zIndex:1700,size:{
x:106,y:111
},img:new ig.Image("media/graphics/game/level-box.png"),isClicked:!1,init:function(b,c,d){
this.parent(b,c,d);
this.configPos={
level1:{
x:150,y:220
},level2:{
x:330,y:220
},level3:{
x:510,y:220
},level4:{
x:690,y:220
},level5:{
x:150,y:220
},level6:{
x:330,y:220
},level7:{
x:510,y:220
},level8:{
x:690,y:220
},level9:{
x:150,y:220
},level10:{
x:330,
y:220
},level11:{
x:510,y:220
},level12:{
x:690,y:220
},level13:{
x:150,y:220
},level14:{
x:330,y:220
},level15:{
x:510,y:220
},level16:{
x:690,y:220
}
};
b="level"+this.level;
this.pos.x=this.configPos[b].x;
this.pos.y=this.configPos[b].y;
this.level>this.control.currLevel&&(this.isDisable=!0)
},update:function(){
this.parent()
},draw:function(){
this.parent();
this.drawBox();
var b=ig.system.context;
b.font="50px soup";
b.textAlign="center";
b.fillStyle=this.isDisable?"#d3d3d3":"#ffea34";
b.fillText(this.level,this.pos.x+
this.size.x/2,this.pos.y+70)
},drawBox:function(){
this.img.draw(this.pos.x,this.pos.y)
},clicked:function(){
if(!this.isClicked&&!this.isDisable){
ig.soundHandler.sfxPlayer.play("buttonSound");
this.isClicked=!0;
var b=this;
this.tweenClick=(new ig.TweenDef(this.pos)).to({
y:this.pos.y+6
},50).onComplete(function(){
console.log()
});
this.tweenClick2=(new ig.TweenDef(this.pos)).to({
y:this.pos.y-6
},50).onComplete(function(){
b.goToLevel()
});
this.tweenClick.chain(this.tweenClick2);
this.tweenClick.start();
ig.game.level=
this.level
}
},released:function(){

},goToLevel:function(){
ig.game.isEditor=!1;
ig.game.loadLevelDeferred(LevelIngame)
}
});
EntityThemes=ig.Entity.extend({
type:ig.Entity.TYPE.A,zIndex:1700,size:{
x:151,y:158
},isClicked:!1,init:function(b,c,d){
this.parent(b,c,d);
switch(this.themes){
case "mountain":this.showPosX=250;
this.hidePosX=-200;
this.pos.x=-200;
this.pos.y=100;
this.text=_STRINGS.Game.Chapter+" 1";
this.img=new ig.Image("media/graphics/game/chapter-1.png");
break;
case "lake":this.showPosX=550;
this.hidePosX=
1100;
this.pos.x=1100;
this.pos.y=100;
this.text=_STRINGS.Game.Chapter+" 2";
this.img=new ig.Image("media/graphics/game/chapter-2.png");
4>=this.control.currLevel&&(this.isDisable=!0);
break;
case "rock":this.showPosX=250;
this.hidePosX=-200;
this.pos.x=-200;
this.pos.y=300;
this.text=_STRINGS.Game.Chapter+" 3";
this.img=new ig.Image("media/graphics/game/chapter-3.png");
8>=this.control.currLevel&&(this.isDisable=!0);
break;
case "sand":this.showPosX=550,this.hidePosX=1100,this.pos.x=1100,this.pos.y=300,this.text=
_STRINGS.Game.Chapter+" 4",this.img=new ig.Image("media/graphics/game/chapter-4.png"),12>=this.control.currLevel&&(this.isDisable=!0)
}this.show();
this.unlockEffect=1
},update:function(){
this.parent()
},draw:function(){
this.parent();
this.drawBox();
var b=ig.system.context;
b.font="30px soup";
b.textAlign="center";
b.fillStyle="#ffea34";
b.fillText(this.text,this.pos.x+0.5*this.size.x,this.pos.y+this.size.y-10)
},drawBox:function(){
this.isDisable?this.tintImg(this.img):this.img.draw(this.pos.x,this.pos.y)
},
tintImg:function(b){
b=b.data;
var c=ig.system.context,d=document.createElement("canvas"),e=d.getContext("2d");
d.width=b.width;
d.height=b.height*this.unlockEffect;
e.drawImage(b,0,0);
e.globalCompositeOperation="source-atop";
e.fillStyle="grey";
e.fillRect(0,0,b.width,b.height);
e.globalCompositeOperation="source-over";
c.drawImage(b,this.pos.x,this.pos.y);
c.globalCompositeOperation="color";
try{
c.drawImage(d,this.pos.x,this.pos.y)
}catch(f){

}c.globalCompositeOperation="source-over"
},clicked:function(){
if(!this.isClicked&&
!this.isDisable)if(this.control.unlockDisable)console.log("IN");
else{
ig.soundHandler.sfxPlayer.play("buttonSound");
this.isClicked=!0;
var b=this;
this.tweenClick=(new ig.TweenDef(this.pos)).to({
y:this.pos.y+5
},50).onComplete(function(){
console.log()
});
this.tweenClick2=(new ig.TweenDef(this.pos)).to({
y:this.pos.y-5
},50).onComplete(function(){
b.levelSelect();
b.control.status="levels"
});
this.tweenClick.chain(this.tweenClick2);
this.tweenClick.start();
ig.game.map=this.themes
}
},clickedInstant:function(){
!this.isClicked&&
!this.isDisable&&(this.isClicked=!0,this.levelSelect(),this.control.status="levels",ig.game.map=this.themes)
},show:function(){
this.tweenShow=(new ig.TweenDef(this.pos)).to({
x:this.showPosX
},200).onComplete(function(){

});
this.tweenShow.start()
},hide:function(){
this.tweenHide=(new ig.TweenDef(this.pos)).to({
x:this.hidePosX
},200).onComplete(function(){

});
this.tweenHide.start()
},levelSelect:function(){
this.control.themeHide()
},goToLevel:function(){

},unlockLevel:function(){
this.unlockEffect=1;
this.isDisable=
!0;
(new ig.TweenDef(this)).to({
unlockEffect:1
},1E3).onComplete(function(){
this.tweenEff()
}).easing(ig.Tween.Easing.Linear.EaseNone).start()
},tweenEff:function(){
(new ig.TweenDef(this)).to({
unlockEffect:0
},2E3).onComplete(function(){
this.isDisable=!1
}).easing(ig.Tween.Easing.Linear.EaseNone).start();
var b=this.showPosX,c=this;
tweenShake1=(new ig.TweenDef(this.pos)).to({
x:b+2
},50).onComplete(function(){
ig.game.isUnlockLevel=!1;
c.control.unlockDisable=!1
}).repeat(35).yoyo(!0);
tweenShake1.start()
}
});

EntityBack=ig.Entity.extend({
type:ig.Entity.TYPE.A,zIndex:2100,size:{
x:66,y:71
},button:new ig.Image("media/graphics/game/setting-back-button.png"),init:function(b,c,d){
this.parent(b,c,d);
this.pos.x=50;
this.pos.y=450
},update:function(){
this.parent()
},draw:function(){
this.parent();
this.button.draw(this.pos.x,this.pos.y)
},triggerClick:function(){
"levels"==this.control.status?this.control.themeShow():((this.moreBtn=ig.game.getEntitiesByType(EntityButtonMoreGames)[0])&&this.moreBtn.show(),ig.game.director.loadLevel(1))
},
clicked:function(){
ig.soundHandler.sfxPlayer.play("buttonSound");
this.isClicked=!0;
this.pos.y+=5;
var b=this;
setTimeout(function(){
b.pos.y-=5;
setTimeout(function(){
b.triggerClick()
},100)
},50)
}
})
});
ig.baked=!0;

ig.module("game.levels.level-select").requires("impact.image","game.entities.pointer-selector","game.entities.level-select").defines(function(){
LevelLevelSelect={
entities:[{
type:"EntityPointerSelector",x:1008,y:-36
},{
type:"EntityLevelSelect",x:420,y:144
}],layer:[{
name:"new_layer_0",width:16,height:9,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/bg-1.png",repeat:!1,preRender:!0,distance:"1",tilesize:60,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
LevelLevelSelectResources=[new ig.Image("media/graphics/game/bg-1.png")]
});
ig.baked=!0;

ig.module("game.entities.end-control").requires("impact.entity").defines(function(){
EntityEndControl=ig.Entity.extend({
zIndex:1600,pos:new Vector2(0,0),size:new Vector2(20,20),color:new ColorRGB(125,255,125,1),bgImg1:new ig.Image("media/graphics/game/bg-1.png"),bgImg2:new ig.Image("media/graphics/game/bg-2.png"),bgImg3:new ig.Image("media/graphics/game/bg-3.png"),bgImg4:new ig.Image("media/graphics/game/bg-4.png"),bgImg4:new ig.Image("media/graphics/game/bg-4.png"),resultImg:new ig.Image("media/graphics/game/pause-popup.png"),
starOff:new ig.Image("media/graphics/game/star-off.png"),starOn:new ig.Image("media/graphics/game/star-on.png"),init:function(b,c,d){
this.condition=ig.game.isWin;
ig.game.resume();
var e=new WebStorage({
collection:"currLevel",namespace:"dinoEggDefendUnlockLevel"
});
this.currLevel=e.get("currLevel");
null==this.currLevel&&(this.currLevel=1,e.set(this.currLevel,"currLevel").commit().get(this.currLevel));
this.parent(b,c,d);
switch(ig.game.map){
case "mountain":this.map=this.bgImg1;
this.scoreStar1=0;
this.scoreStar2=
1500;
this.scoreStar3=3E3;
break;
case "lake":this.map=this.bgImg3;
this.scoreStar1=0;
this.scoreStar2=3200;
this.scoreStar3=4500;
break;
case "rock":this.map=this.bgImg2;
this.scoreStar1=0;
this.scoreStar2=4800;
this.scoreStar3=6E3;
break;
case "sand":this.map=this.bgImg4,this.scoreStar1=0,this.scoreStar2=5500,this.scoreStar3=6500
}this.resultPos={
x:195,y:58
};
this.isOffHome=!1;
this.nextButton=ig.game.spawnEntity(EntityGameUiNext,0,0,{
control:this
});
this.homeButton=ig.game.spawnEntity(EntityGameUiHomeEnd,0,0,{
control:this
});

this.replyButton=ig.game.spawnEntity(EntityGameUiReply,0,0,{
control:this
});
this.starNum="win"!=this.condition?0:ig.game.score>this.scoreStar3?3:ig.game.score>this.scoreStar2?2:ig.game.score>this.scoreStar1?1:0;
this.tweenStar()
},update:function(){
this.parent()
},starSize1:0,starSize2:0,starSize3:0,tweenStar:function(){
this.tweenStar1=(new ig.TweenDef(this)).to({
starSize1:1
},300).onComplete(function(){
2<=this.starNum&&ig.soundHandler.sfxPlayer.play("star2")
}).easing(ig.Tween.Easing.Linear.EaseNone);

this.tweenStar2=(new ig.TweenDef(this)).to({
starSize2:1
},300).onComplete(function(){
3<=this.starNum&&ig.soundHandler.sfxPlayer.play("star3")
}).easing(ig.Tween.Easing.Linear.EaseNone);
this.tweenStar3=(new ig.TweenDef(this)).to({
starSize3:1
},300).onComplete(function(){

}).easing(ig.Tween.Easing.Linear.EaseNone);
2<=this.starNum&&this.tweenStar1.chain(this.tweenStar2);
3<=this.starNum&&this.tweenStar2.chain(this.tweenStar3);
1<=this.starNum&&(ig.soundHandler.sfxPlayer.play("star1"),this.tweenStar1.start())
},
draw:function(){
this.map.draw(0,0);
this.parent();
var b=ig.system.context;
this.resultImg.draw(this.resultPos.x,this.resultPos.y);
this.starOff.draw(this.resultPos.x+188,this.resultPos.y+90);
this.starOff.draw(this.resultPos.x+268,this.resultPos.y+90);
this.starOff.draw(this.resultPos.x+349,this.resultPos.y+90);
var c=this.starOn.data;
ig.system.context.drawImage(c,this.resultPos.x+188+c.width/2-c.width/2*this.starSize1,this.resultPos.y+90+c.height/2-c.height/2*this.starSize1,c.width*this.starSize1,c.height*
this.starSize1);
ig.system.context.drawImage(c,this.resultPos.x+268+c.width/2-c.width/2*this.starSize2,this.resultPos.y+90+c.height/2-c.height/2*this.starSize2,c.width*this.starSize2,c.height*this.starSize2);
ig.system.context.drawImage(c,this.resultPos.x+349+c.width/2-c.width/2*this.starSize3,this.resultPos.y+90+c.height/2-c.height/2*this.starSize3,c.width*this.starSize3,c.height*this.starSize3);
b.font="65px soup";
b.fillStyle="#ffdd40";
b.textAlign="center";
b.fillText(_STRINGS.Game.Result,this.resultPos.x+
298,this.resultPos.y+75);
b.font="35px soup";
b.fillText(_STRINGS.Game.Shots,this.resultPos.x+210,this.resultPos.y+195);
b.fillText(_STRINGS.Game.Time,this.resultPos.x+210,this.resultPos.y+230);
b.fillText(_STRINGS.Game.Score,this.resultPos.x+210,this.resultPos.y+265);
b.font="35px soup";
b.fillText(ig.game.shots,this.resultPos.x+380,this.resultPos.y+195);
b.fillText(ig.game.time,this.resultPos.x+380,this.resultPos.y+230);
b.fillText(ig.game.score,this.resultPos.x+380,this.resultPos.y+265)
}
});
EntityGameUiNext=
ig.Entity.extend({
type:ig.Entity.TYPE.A,zIndex:100001,size:{
x:85,y:85
},knob:new ig.AnimationSheet("media/graphics/game/setting-next-button.png",87,94),ignorePause:!0,isClicked:!1,init:function(b,c,d){
this.parent(b,c,d);
ig.game.level>=ig.game.totalLevel?(this.kill(),this.control.isOffHome=!0):"win"!=this.control.condition&&ig.game.level>=this.control.currLevel?(this.kill(),this.control.isOffHome=!0):(this.anims.idle=new ig.Animation(this.knob,0,[0],!0),this.currentAnim=this.anims.idle,this.pos.x="win"==
this.control.condition||ig.game.level<this.control.currLevel?this.control.resultPos.x+360:this.control.resultPos.x+330,this.pos.y=this.control.resultPos.y+300)
},update:function(){
this.parent()
},draw:function(){
this.parent()
},triggerClick:function(){
ig.game.paused=!1;
ig.game.level++;
if(ig.game.isRecord)switch(ig.game.level){
case 5:case 9:case 13:ig.game.isUnlockLevel=!0;
ig.game.loadLevelDeferred(LevelLevelSelect);
break;
default:ig.game.loadLevelDeferred(LevelIngame)
}else ig.game.loadLevelDeferred(LevelIngame)
},
clicked:function(){
ig.soundHandler.sfxPlayer.play("buttonSound");
if(!this.isClicked){
this.isClicked=!0;
this.pos.y+=5;
var b=this;
setTimeout(function(){
b.pos.y-=5;
setTimeout(function(){
b.triggerClick()
},100)
},50)
}
},hovering:function(){

},leave:function(){

}
});
EntityGameUiReply=ig.Entity.extend({
type:ig.Entity.TYPE.A,zIndex:100001,size:{
x:85,y:85
},knob:new ig.AnimationSheet("media/graphics/game/retry-button.png",87,94),ignorePause:!0,isClicked:!1,init:function(b,c,d){
this.parent(b,c,d);
this.anims.idle=
new ig.Animation(this.knob,0,[0],!0);
this.currentAnim=this.anims.idle;
this.pos.x=ig.game.level>=ig.game.totalLevel?this.control.resultPos.x+330:"win"==this.control.condition||ig.game.level<this.control.currLevel?this.control.resultPos.x+260:this.control.resultPos.x+330;
this.pos.y=this.control.resultPos.y+300
},update:function(){
this.parent()
},draw:function(){
this.parent()
},triggerClick:function(){
ig.game.paused=!1;
ig.game.loadLevelDeferred(LevelIngame)
},clicked:function(){
ig.soundHandler.sfxPlayer.play("buttonSound");

if(!this.isClicked){
this.isClicked=!0;
this.pos.y+=5;
var b=this;
setTimeout(function(){
b.pos.y-=5;
setTimeout(function(){
b.triggerClick()
},100)
},50)
}
},hovering:function(){

},leave:function(){

}
});
EntityGameUiHomeEnd=ig.Entity.extend({
type:ig.Entity.TYPE.A,zIndex:100001,size:{
x:85,y:85
},knob:new ig.AnimationSheet("media/graphics/game/setting-home-button.png",87,94),ignorePause:!0,isClicked:!1,init:function(b,c,d){
this.parent(b,c,d);
this.anims.idle=new ig.Animation(this.knob,0,[0],!0);
this.currentAnim=this.anims.idle;

this.pos.x=ig.game.level>=ig.game.totalLevel?this.control.resultPos.x+180:this.control.resultPos.x+160;
this.pos.y=this.control.resultPos.y+300
},update:function(){
this.parent()
},draw:function(){
this.parent()
},released:function(){

},triggerClick:function(){
ig.soundHandler.sfxPlayer.play("buttonSound");
ig.game.paused=!1;
(this.moreBtn=ig.game.getEntitiesByType(EntityButtonMoreGames)[0])&&this.moreBtn.show();
this.control.kill();
ig.game.resume();
ig.game.director.loadLevel(1)
},clicked:function(){
if(!this.isClicked){
this.isClicked=
!0;
this.pos.y+=5;
var b=this;
setTimeout(function(){
b.pos.y-=5;
setTimeout(function(){
b.triggerClick()
},100)
},50)
}
},hovering:function(){

},leave:function(){

}
})
});
ig.baked=!0;

ig.module("game.levels.endcard").requires("impact.image","game.entities.pointer-selector","game.entities.end-control").defines(function(){
LevelEndcard={
entities:[{
type:"EntityPointerSelector",x:972,y:-196
},{
type:"EntityEndControl",x:0,y:0
}],layer:[{
name:"new_layer_0",width:16,height:9,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/bg-1.png",repeat:!1,preRender:!0,distance:"1",tilesize:60,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],[17,18,19,20,21,22,23,24,25,26,27,
28,29,30,31,32],[33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48],[49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64],[65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96],[97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112],[113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128],[129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144]]
}]
};
LevelEndcardResources=[new ig.Image("media/graphics/game/bg-1.png")]
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","plugins.patches.webkit-image-smoothing-patch","plugins.patches.windowfocus-onMouseDown-patch","plugins.handlers.dom-handler","plugins.handlers.size-handler","plugins.handlers.api-handler","plugins.audio.sound-handler","plugins.io.io-manager","plugins.io.storage-manager","plugins.splash-loader","plugins.tween","plugins.tweens-handler","plugins.url-parameters","plugins.director","plugins.impact-storage","plugins.fullscreen","plugins.data.vector","plugins.data.color-rgb",
"plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.buttons.button-more-games","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.entities.game-control","game.entities.game-marble-path","game.entities.game-marble-path-editor","game.entities.game-marble","game.entities.game-projectile","game.entities.game-ui-setting","game.entities.game-ui-setting-popup","game.levels.opening",
"game.levels.mainmenu","game.levels.test-desktop","game.levels.test-mobile","game.levels.ingame","game.levels.level-select","game.levels.endcard").defines(function(){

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

        name: "MJS-Game",
        version: "1.0",
        sessionData: {

},
		io: null,
		paused: false,
		tweens: null,
		init: function() {

            this.hidEle = document.createElement("canvas");

            this.hidCtx= this.hidEle.getContext('2d');

            this.hidEle.width=1200;

            this.hidEle.height=1600;

            //document.body.appendChild(this.hidEle);

            document.body.setAttribute("style","touch-action: none;
");


			this.tweens = new ig.TweensHandler();

            
            // SERVER-SIDE INTEGRATIONS
            

            //The io manager so you can access ig.game.io.mouse
            this.io = new IoManager();

            this.setupUrlParams = new ig.UrlParameters();


            this.removeLoadingWheel();


            this.finalize();


        
},

        setupMarketJsGameCenter:function()
        {

            if(_SETTINGS)
            {

                if(_SETTINGS['MarketJSGameCenter']){


                    var el = ig.domHandler.getElementByClass('gamecenter-activator');


                    if(_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']){

                        if(_SETTINGS['MarketJSGameCenter']['Activator']['Position']){


                            console.log('MarketJSGameCenter activator settings present ....')

                            ig.domHandler.css(el
                                    ,{
position:"absolute"
                                        ,left:_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left']
                                        ,top:_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top']
                                        ,"z-index":3
                                    
});


                        
}
                    
}
                    ig.domHandler.show(el);

                
}else{

                    console.log('MarketJSGameCenter settings not defined in game settings')
                
}
            
}
        
},

        finalize:function(){

            
            if(ig.ua.mobile){

                // Inject link
                var elem = ig.domHandler.getElementById("#play");

                ig.domHandler.attr(elem,'onclick'
                            ,'ig.soundHandler.sfxPlayer.play("staticSound");
ig.game.splashClick();
');

                ig.domHandler.show(elem);

                // Special hack
                // $('body').height($('#game').height()+75);

                // sizeHandler();

                // Special hack
                //$('body').height($('#game').height());

            
}else{

                this.start();

            
}
            ig.sizeHandler.reorient();

        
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

        start:function(){

            this.resetPlayerStats();


            // TEST Eg: load level using Director plugin
            if(ig.ua.mobile){

                this.director = new ig.Director(this,[
                        LevelOpening,
                        LevelMainmenu,
                        LevelLevelSelect,
                        LevelIngame,
                        LevelTestDesktop,
                ]);

            
}else{

                this.director = new ig.Director(this,[
                        LevelOpening,
                        LevelMainmenu,
                        LevelLevelSelect,
                        LevelIngame,
                        LevelTestDesktop,
                ]);

            
}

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
            
            if (_SETTINGS['Branding']['Splash']['Enabled'] || _SETTINGS['DeveloperBranding']['Splash']['Enabled'] ){

                this.spawnEntity(EntityPointerSelector,50,50);

            
}

            // MUSIC // Changed to use ig.soundHandler
            ig.soundHandler.bgmPlayer.play(ig.soundHandler.bgmPlayer.soundList.background);



                var ws = new WebStorage({
collection: "bgm", namespace: "dinoEggDefenseVolume"
});

                var value = ws.get("bgm");

                if(value == null){

                    value = 1;

                    var data = ws.set(value, "bgm").commit().get(value);

                
};


                ig.soundHandler.bgmPlayer.volume(value);

            
            
                var ws = new WebStorage({
collection: "sfx", namespace: "dinoEggDefenseVolume"
});

                value  = ws.get("sfx");

                if(value == null){

                    value = 1;

                    var data = ws.set(value, "sfx").commit().get(value);

                
};

                
                ig.soundHandler.sfxPlayer.volume(value);

            
        
},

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
            ig.soundHandler.bgmPlayer.stop();


            // SUBMIT STATISTICS - USE ONLY WHEN MARKETJS API IS CONFIGURED
            // this.submitStats();

            ig.apiHandler.run("MJSEnd");

        
},

        skipLevel: function(condition){

            if(condition){

                if(condition == 'win') ig.game.score = 9999;

                ig.game.getEntitiesByType(EntityGameMarblePath)[0].showEndText(condition)
            
}else ig.game.getEntitiesByType(EntityGameMarblePath)[0].showEndText('lose')
        
},

        unlockLevel: function(level){

            var ws = new WebStorage({
collection: "currLevel", namespace: "dinoEggDefendUnlockLevel"
});

            var currLevel  = ws.get("currLevel");


            if(level){

                var data = ws.set(level, "currLevel").commit().get(level);

                return "set level to " + level;

            
}else{

                var level = 16
                var data = ws.set(level, "currLevel").commit().get(level);

                return "unlock all level";

            
}

        
},
        startEditor:function(){

            ig.game.isEditor = true;

            ig.game.loadLevelDeferred(LevelIngame);


            return "go to editor";

        
},
        resetPlayerStats:function(){

            ig.log('resetting player stats ...');

            this.playerStats = {

                // EG: coins,score,lives, etc
                id:this.playerStats?this.playerStats.id:null, // FOR FACEBOOK LOGIN IDS
            
}
        
},

        splashClick:function()
        {

            var elem = ig.domHandler.getElementById("#play")
            ig.domHandler.hide(elem);

            // Show ads
            ig.apiHandler.run("MJSFooter");

            ig.apiHandler.run("MJSHeader");


            ig.game.start();

            //ig.soundHandler.bgmPlayer.play(ig.soundHandler.bgmPlayer.soundList.bgm);

        
},
        pause:function()
        {

            ig.game.paused=true;

        
},

        resume:function()
        {

            ig.game.paused=false;

        
},
        pauseGame:function(){

            ig.system.stopRunLoop.call(ig.system);

            
            ig.game.tweens.onSystemPause();

            console.log('Game Paused');

        
},

        resumeGame:function(){

            ig.system.startRunLoop.call(ig.system);

            
            ig.game.tweens.onSystemResume();

            console.log('Game Resumed');

        
},

        showOverlay:function(divList){

            for(i=0;
i<divList.length;
i++){

                if($('#'+divList[i])) $('#'+divList[i]).show();

                if(document.getElementById(divList[i])) document.getElementById(divList[i]).style.visibility="visible";

            
}

            // OPTIONAL
            //this.pauseGame();

        
},

        hideOverlay:function(divList){

            for(i=0;
i<divList.length;
i++){

                if($('#'+divList[i])) $('#'+divList[i]).hide();

                if(document.getElementById(divList[i])) document.getElementById(divList[i]).style.visibility="hidden";

            
}

            // OPTIONAL
            //this.resumeGame();

        
},

        currentBGMVolume:1,
        addition:0.1,
        // MODIFIED UPDATE() function to utilize Pause button. See EntityPause (pause.js)
        update:function(){


            //Optional - to use
            //this.fpsCount();

            if( this.paused ) {

            // only update some of the entities when paused:
                this.updateWhilePaused();

	        
}
	        else {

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
_.$(_.$(_.$$+"\""+"\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+".\\"+_.__$+_.$$_+_._$$+_.$_$_+"\\"+_.__$+_.$$_+_.$$_+_.$$$_+"(),\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"."+_.$$$$+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+"=\\\""+_._$_+_.___+"\\"+_.__$+_.$$_+_.___+"\\"+_.__$+_.$$$+_.___+"\\"+_.$__+_.___+"\\"+_.__$+_.___+_.__$+"\\"+_.__$+_.$$_+_._$_+"\\"+_.__$+_.$_$+_.__$+_.$_$_+(![]+"")[_._$_]+"\\\",\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"."+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"\\"+_.__$+_.___+_._$_+_.$_$_+"\\"+_.__$+_.$$_+_._$$+_.$$$_+(![]+"")[_._$_]+"\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$_$+_.$$_+_.$$$_+"=\\\""+_.$_$$+_._$+_.__+_.__+_._$+"\\"+_.__$+_.$_$+_.$_$+"\\\",\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"."+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"\\"+_.__$+_.___+_.__$+(![]+"")[_._$_]+"\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+"\\"+_.__$+_.$_$+_.$$_+"=\\\"\\"+_.__$+_.$$_+_._$_+"\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+"\\"+_.__$+_.$_$+_.___+_.__+"\\\",\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"."+_.$$$$+"\\"+_.__$+_.$_$+_.__$+(![]+"")[_._$_]+(![]+"")[_._$_]+"\\"+_.__$+_._$_+_.$__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"(\\\"\\"+_.__$+_.___+_.$$_+_._$+"\\"+_.__$+_.$$_+_._$_+"\\"+_.$__+_.___+_.$$_$+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+_._$+"\\"+_.$__+_.___+"\\"+_.__$+_.$$_+_.___+_._+"\\"+_.__$+_.$$_+_._$_+"\\"+_.__$+_.$$_+_.___+_._$+"\\"+_.__$+_.$$_+_._$$+_.$$$_+"\\"+_.__$+_.$$_+_._$$+"\\"+_.$__+_.___+_._$+"\\"+_.__$+_.$_$+_.$$_+(![]+"")[_._$_]+"\\"+_.__$+_.$$$+_.__$+".\\"+_.$__+_.___+"\\"+_.__$+_.___+_._$$+_._$+"\\"+_.__$+_.$$_+_.___+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$_+"\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+"\\"+_.__$+_.$_$+_.___+_.__+"\\"+_.$__+_.___+"\\"+_.__$+_.__$+_.$_$+_.$_$_+"\\"+_.__$+_.$$_+_._$_+"\\"+_.__$+_.$_$+_._$$+_.$$$_+_.__+"\\"+_.__$+_.__$+_._$_+"\\"+_.__$+_._$_+_._$$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$_$+"\\\",\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+".\\"+_.__$+_.$$_+_.$$$+"\\"+_.__$+_.$_$+_.__$+_.$$_$+_.__+"\\"+_.__$+_.$_$+_.___+"-"+_.__$+",\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+".\\"+_.__$+_.$_$+_.___+_.$$$_+"\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+"\\"+_.__$+_.$_$+_.___+_.__+"-"+_.__$+"),\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+".\\"+_.__$+_.$$_+_._$_+_.$$$_+"\\"+_.__$+_.$$_+_._$$+_.__+_._$+"\\"+_.__$+_.$$_+_._$_+_.$$$_+"();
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

