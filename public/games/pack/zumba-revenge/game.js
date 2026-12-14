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
Score:"Score",Time:"Time",Shots:"Shots",Chain:"Chain",Result:"Results",Setting:"SETTINGS",
BACKWARDBALL:"REVERSE BALL",PAUSEBALL:"PAUSE BALL ",CHAPTERSELECT:"SELECT CHAPTER",LEVELSELECT:"SELECT LEVEL",Chapter:"Chapter",win:"LEVEL COMPLETED",lose:"LEVEL FAILED",level:"Level",tutorTitle:"TUTORIAL",tutor1:"Tap to shoot marble into the lane.",tutor2:"Match 3 marbles to eliminate them. Create as many chains as possible to score more points!",tutor3:"Match with the power-up marble to activate it",tutor4:"Break the ice marbles before eliminating them.",tutor5:"Eliminate any two marbles next to the rock marble to reveal the hidden marble.",
taptocontinue:"Tap to continue",tips:["Stack same-colored marbles in advance, to create longer chains.","Match with the power-up marble to activate it","Eliminate marbles earlier, to score better bonuses"],tipstext:"Tips : "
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
},TapToStartAudioUnlock:{
Enabled:!0
},Gamecenter:{
Enabled:!0
},Versioning:{
Version:"1.0.0",Build:"6",DisplayLog:!0,DrawVersion:!0,FontSize:"16px",FontFamily:"Arial",FillStyle:"#000000"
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
var b=_SETTINGS.Ad.Mobile.Preroll.Rotation.Weight,d=b.MobileAdInGamePreroll,e=
d+b.MobileAdInGamePreroll2,b=e+b.MobileAdInGamePreroll3,f=Math.floor(100*Math.random());
console.log("seed: ",f);
f<=d?this.selectedOverlayName="MobileAdInGamePreroll":f<=e?this.selectedOverlayName="MobileAdInGamePreroll2":f<=b&&(this.selectedOverlayName="MobileAdInGamePreroll3");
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
var d=b,e=setInterval(function(){
MobileAdInGamePreroll.boxContents.header.text(MobileAdInGamePreroll.ready_in+d+"...");
MobileAdInGamePreroll.boxContents.footer.text(MobileAdInGamePreroll.loading);
d--;
0>d&&(clearInterval(e),MobileAdInGamePreroll.boxContents.close.css("left",MobileAdInGamePreroll.boxContents.body.width()-23),MobileAdInGamePreroll.boxContents.close.show(),MobileAdInGamePreroll.boxContents.header.html(MobileAdInGamePreroll.close),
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
var b=_SETTINGS.Ad.Mobile.Header.Rotation.Weight,d=b.MobileAdInGameHeader,e=d+b.MobileAdInGameHeader2,b=e+b.MobileAdInGameHeader3,f=Math.floor(100*Math.random());
console.log("seed: ",f);
f<=d?this.selectedOverlayName="MobileAdInGameHeader":f<=e?this.selectedOverlayName="MobileAdInGameHeader2":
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
var d=setInterval(function(){
b--;

0>b&&(MobileAdInGameHeader.div.hide(),clearInterval(d))
},1E3)
}
};
var MobileAdInGameFooter={
ad_duration:_SETTINGS.Ad.Mobile.Footer.Duration,ad_width:_SETTINGS.Ad.Mobile.Footer.Width,ad_height:_SETTINGS.Ad.Mobile.Footer.Height,Initialize:function(){
if(_SETTINGS.Ad.Mobile.Footer.Rotation.Enabled){
var b=_SETTINGS.Ad.Mobile.Footer.Rotation.Weight,d=b.MobileAdInGameFooter,e=d+b.MobileAdInGameFooter2,b=e+b.MobileAdInGameFooter3,f=Math.floor(100*Math.random());
console.log("seed: ",f);
f<=d?this.selectedOverlayName="MobileAdInGameFooter":f<=e?this.selectedOverlayName="MobileAdInGameFooter2":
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
var d=setInterval(function(){
b--;
0>b&&(MobileAdInGameFooter.div.hide(),clearInterval(d))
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
var b=_SETTINGS.Ad.Mobile.End.Rotation.Weight,d=b.MobileAdInGameEnd,e=d+b.MobileAdInGameEnd2,b=e+b.MobileAdInGameEnd3,
f=Math.floor(100*Math.random());
console.log("seed: ",f);
f<=d?this.selectedOverlayName="MobileAdInGameEnd":f<=e?this.selectedOverlayName="MobileAdInGameEnd2":f<=b&&(this.selectedOverlayName="MobileAdInGameEnd3");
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
var d=b,e=setInterval(function(){
MobileAdInGameEnd.boxContents.header.text(MobileAdInGameEnd.ready_in+d+"...");
MobileAdInGameEnd.boxContents.footer.text(MobileAdInGameEnd.loading);
d--;
0>d&&(clearInterval(e),MobileAdInGameEnd.boxContents.close.css("left",MobileAdInGameEnd.boxContents.body.width()-23),MobileAdInGameEnd.boxContents.close.show(),MobileAdInGameEnd.boxContents.header.html(MobileAdInGameEnd.close),MobileAdInGameEnd.boxContents.footer.text(""))
},1E3)
},Close:function(){
this.boxContents.close.hide();

this.overlay.hide()
}
};
!function(b,d){
"object"==typeof module&&"object"==typeof module.exports?module.exports=b.document?d(b,!0):function(b){
if(!b.document)throw Error("jQuery requires a window with a document");
return d(b)
}:d(b)
}("undefined"!=typeof window?window:this,function(b,d){
function e(b,d){
d=d||F;
var e=d.createElement("script");
e.text=b;
d.head.appendChild(e).parentNode.removeChild(e)
}function f(b){
var d=!!b&&"length"in b&&b.length,e=n.type(b);
return"function"!==e&&!n.isWindow(b)&&("array"===e||0===d||"number"==
typeof d&&0<d&&d-1 in b)
}function g(b,d){
return b.nodeName&&b.nodeName.toLowerCase()===d.toLowerCase()
}function j(b,d,e){
return n.isFunction(d)?n.grep(b,function(b,z){
return!!d.call(b,z,b)!==e
}):d.nodeType?n.grep(b,function(b){
return b===d!==e
}):"string"!=typeof d?n.grep(b,function(b){
return-1<Ja.call(d,b)!==e
}):Dc.test(d)?n.filter(d,b,e):(d=n.filter(d,b),n.grep(b,function(b){
return-1<Ja.call(d,b)!==e&&1===b.nodeType
}))
}function m(b,d){
for(;
(b=b[d])&&1!==b.nodeType;
);
return b
}function p(b){
return b
}
function l(b){
throw b;

}function q(b,d,e,f){
var l;
try{
b&&n.isFunction(l=b.promise)?l.call(b).done(d).fail(e):b&&n.isFunction(l=b.then)?l.call(b,d,e):d.apply(void 0,[b].slice(f))
}catch(g){
e.apply(void 0,[g])
}
}function r(){
F.removeEventListener("DOMContentLoaded",r);
b.removeEventListener("load",r);
n.ready()
}function s(){
this.expando=n.expando+s.uid++
}function t(b,d,e){
var f;
if(void 0===e&&1===b.nodeType)if(f="data-"+d.replace(Ec,"-$&").toLowerCase(),e=b.getAttribute(f),"string"==typeof e){
try{
e="true"===
e||"false"!==e&&("null"===e?null:e===+e+""?+e:Fc.test(e)?JSON.parse(e):e)
}catch(l){

}R.set(b,d,e)
}else e=void 0;
return e
}function x(b,d,e,f){
var l,g=1,j=20,q=f?function(){
return f.cur()
}:function(){
return n.css(b,d,"")
},r=q(),p=e&&e[3]||(n.cssNumber[d]?"":"px"),m=(n.cssNumber[d]||"px"!==p&&+r)&&La.exec(n.css(b,d));
if(m&&m[3]!==p){
p=p||m[3];
e=e||[];
m=+r||1;
do g=g||".5",m/=g,n.style(b,d,m+p);
while(g!==(g=q()/r)&&1!==g&&--j)
}return e&&(m=+m||+r||0,l=e[1]?m+(e[1]+1)*e[2]:+e[2],f&&(f.unit=p,f.start=m,f.end=
l)),l
}function u(b,d){
for(var e,f,l=[],g=0,j=b.length;
g<j;
g++)if(f=b[g],f.style)if(e=f.style.display,d){
if("none"===e&&(l[g]=E.get(f,"display")||null,l[g]||(f.style.display="")),""===f.style.display&&Va(f)){
e=l;
var q=g,r,m=void 0;
r=f.ownerDocument;
var p=f.nodeName;
r=(f=Ib[p])?f:(m=r.body.appendChild(r.createElement(p)),f=n.css(m,"display"),m.parentNode.removeChild(m),"none"===f&&(f="block"),Ib[p]=f,f);
e[q]=r
}
}else"none"!==e&&(l[g]="none",E.set(f,"display",e));
for(g=0;
g<j;
g++)null!=l[g]&&(b[g].style.display=
l[g]);
return b
}function y(b,d){
var e;
return e="undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName(d||"*"):"undefined"!=typeof b.querySelectorAll?b.querySelectorAll(d||"*"):[],void 0===d||d&&g(b,d)?n.merge([b],e):e
}function A(b,d){
for(var e=0,f=b.length;
e<f;
e++)E.set(b[e],"globalEval",!d||E.get(d[e],"globalEval"))
}function G(b,d,e,f,l){
for(var g,j,q,r,m=d.createDocumentFragment(),p=[],s=0,t=b.length;
s<t;
s++)if(g=b[s],g||0===g)if("object"===n.type(g))n.merge(p,g.nodeType?[g]:g);
else if(Gc.test(g)){
j=
j||m.appendChild(d.createElement("div"));
q=(Jb.exec(g)||["",""])[1].toLowerCase();
q=T[q]||T._default;
j.innerHTML=q[1]+n.htmlPrefilter(g)+q[2];
for(q=q[0];
q--;
)j=j.lastChild;
n.merge(p,j.childNodes);
j=m.firstChild;
j.textContent=""
}else p.push(d.createTextNode(g));
m.textContent="";
for(s=0;
g=p[s++];
)if(f&&-1<n.inArray(g,f))l&&l.push(g);
else if(r=n.contains(g.ownerDocument,g),j=y(m.appendChild(g),"script"),r&&A(j),e)for(q=0;
g=j[q++];
)Kb.test(g.type||"")&&e.push(g);
return m
}function O(){
return!0
}function C(){
return!1
}
function Ma(){
try{
return F.activeElement
}catch(b){

}
}function Da(b,d,e,f,l,g){
var j,q;
if("object"==typeof d){
"string"!=typeof e&&(f=f||e,e=void 0);
for(q in d)Da(b,q,e,f,d[q],g);
return b
}if(null==f&&null==l?(l=e,f=e=void 0):null==l&&("string"==typeof e?(l=f,f=void 0):(l=f,f=e,e=void 0)),!1===l)l=C;
else if(!l)return b;
return 1===g&&(j=l,l=function(b){
return n().off(b),j.apply(this,arguments)
},l.guid=j.guid||(j.guid=n.guid++)),b.each(function(){
n.event.add(this,d,l,f,e)
})
}function Lb(b,d){
return g(b,
"table")&&g(11!==d.nodeType?d:d.firstChild,"tr")?n(">tbody",b)[0]||b:b
}function Hc(b){
return b.type=(null!==b.getAttribute("type"))+"/"+b.type,b
}function Na(b){
var d=Ic.exec(b.type);
return d?b.type=d[1]:b.removeAttribute("type"),b
}function Mb(b,d){
var e,f,l,g,j,q;
if(1===d.nodeType){
if(E.hasData(b)&&(e=E.access(b),f=E.set(d,e),q=e.events))for(l in delete f.handle,f.events={

},q){
e=0;
for(f=q[l].length;
e<f;
e++)n.event.add(d,l,q[l][e])
}R.hasData(b)&&(g=R.access(b),j=n.extend({

},g),R.set(d,j))
}
}function ma(b,
d,f,l){
d=Nb.apply([],d);
var g,j,q,r,m=0,p=b.length,s=p-1,t=d[0],x=n.isFunction(t);
if(x||1<p&&"string"==typeof t&&!J.checkClone&&Jc.test(t))return b.each(function(e){
var g=b.eq(e);
x&&(d[0]=t.call(this,e,g.html()));
ma(g,d,f,l)
});
if(p&&(g=G(d,b[0].ownerDocument,!1,b,l),j=g.firstChild,1===g.childNodes.length&&(g=j),j||l)){
j=n.map(y(g,"script"),Hc);
for(q=j.length;
m<p;
m++)r=g,m!==s&&(r=n.clone(r,!0,!0),q&&n.merge(j,y(r,"script"))),f.call(b[m],r,m);
if(q){
g=j[j.length-1].ownerDocument;
n.map(j,Na);
for(m=0;
m<
q;
m++)r=j[m],Kb.test(r.type||"")&&!E.access(r,"globalEval")&&n.contains(g,r)&&(r.src?n._evalUrl&&n._evalUrl(r.src):e(r.textContent.replace(Lc,""),g))
}
}return b
}function Wa(b,d,e){
for(var f=d?n.filter(d,b):b,l=0;
null!=(d=f[l]);
l++)e||1!==d.nodeType||n.cleanData(y(d)),d.parentNode&&(e&&n.contains(d.ownerDocument,d)&&A(y(d,"script")),d.parentNode.removeChild(d));
return b
}function Oa(b,d,e){
var f,l,g,j,q=b.style;
return e=e||Xa(b),e&&(j=e.getPropertyValue(d)||e[d],""!==j||n.contains(b.ownerDocument,b)||
(j=n.style(b,d)),!J.pixelMarginRight()&&pb.test(j)&&Ob.test(d)&&(f=q.width,l=q.minWidth,g=q.maxWidth,q.minWidth=q.maxWidth=q.width=j,j=e.width,q.width=f,q.minWidth=l,q.maxWidth=g)),void 0!==j?j+"":j
}function ha(b,d){
return{
get:function(){
return b()?void delete this.get:(this.get=d).apply(this,arguments)
}
}
}function U(b){
var d=n.cssProps[b];
if(!d){
var d=n.cssProps,e;
a:if(e=b,!(e in Pb)){
for(var f=e[0].toUpperCase()+e.slice(1),l=Qb.length;
l--;
)if(e=Qb[l]+f,e in Pb)break a;
e=void 0
}d=d[b]=e||b
}return d
}
function V(b,d,e){
return(b=La.exec(d))?Math.max(0,b[2]-(e||0))+(b[3]||"px"):d
}function W(b,d,e,f,l){
var g=0;
for(d=e===(f?"border":"content")?4:"width"===d?1:0;
4>d;
d+=2)"margin"===e&&(g+=n.css(b,e+sa[d],!0,l)),f?("content"===e&&(g-=n.css(b,"padding"+sa[d],!0,l)),"margin"!==e&&(g-=n.css(b,"border"+sa[d]+"Width",!0,l))):(g+=n.css(b,"padding"+sa[d],!0,l),"padding"!==e&&(g+=n.css(b,"border"+sa[d]+"Width",!0,l)));
return g
}function ta(b,d,e){
var f,l=Xa(b),g=Oa(b,d,l),j="border-box"===n.css(b,"boxSizing",
!1,l);
return pb.test(g)?g:(f=j&&(J.boxSizingReliable()||g===b.style[d]),"auto"===g&&(g=b["offset"+d[0].toUpperCase()+d.slice(1)]),g=parseFloat(g)||0,g+W(b,d,e||(j?"border":"content"),f,l)+"px")
}function P(b,d,e,f,l){
return new P.prototype.init(b,d,e,f,l)
}function na(){
Ya&&(!1===F.hidden&&b.requestAnimationFrame?b.requestAnimationFrame(na):b.setTimeout(na,n.fx.interval),n.fx.tick())
}function S(){
return b.setTimeout(function(){
Ea=void 0
}),Ea=n.now()
}function ba(b,d){
var e,f=0,l={
height:b
};
for(d=d?1:
0;
4>f;
f+=2-d)e=sa[f],l["margin"+e]=l["padding"+e]=b;
return d&&(l.opacity=l.width=b),l
}function Rb(b,d,e){
for(var f,l=(ca.tweeners[d]||[]).concat(ca.tweeners["*"]),g=0,j=l.length;
g<j;
g++)if(f=l[g].call(e,d,b))return f
}function ca(b,d,e){
var f,l,g=0,j=ca.prefilters.length,q=n.Deferred().always(function(){
delete r.elem
}),r=function(){
if(l)return!1;
for(var d=Ea||S(),d=Math.max(0,m.startTime+m.duration-d),e=1-(d/m.duration||0),f=0,H=m.tweens.length;
f<H;
f++)m.tweens[f].run(e);
return q.notifyWith(b,[m,e,
d]),1>e&&H?d:(H||q.notifyWith(b,[m,1,0]),q.resolveWith(b,[m]),!1)
},m=q.promise({
elem:b,props:n.extend({

},d),opts:n.extend(!0,{
specialEasing:{

},easing:n.easing._default
},e),originalProperties:d,originalOptions:e,startTime:Ea||S(),duration:e.duration,tweens:[],createTween:function(d,e){
var f=n.Tween(b,m.opts,d,e,m.opts.specialEasing[d]||m.opts.easing);
return m.tweens.push(f),f
},stop:function(d){
var e=0,f=d?m.tweens.length:0;
if(l)return this;
for(l=!0;
e<f;
e++)m.tweens[e].run(1);
return d?(q.notifyWith(b,
[m,1,0]),q.resolveWith(b,[m,d])):q.rejectWith(b,[m,d]),this
}
});
d=m.props;
e=m.opts.specialEasing;
var p,s,t,x;
for(f in d)if(p=n.camelCase(f),s=e[p],t=d[f],Array.isArray(t)&&(s=t[1],t=d[f]=t[0]),f!==p&&(d[p]=t,delete d[f]),x=n.cssHooks[p],x&&"expand"in x)for(f in t=x.expand(t),delete d[p],t)f in d||(d[f]=t[f],e[f]=s);
else e[p]=s;
for(;
g<j;
g++)if(f=ca.prefilters[g].call(m,b,d,m.opts))return n.isFunction(f.stop)&&(n._queueHooks(m.elem,m.opts.queue).stop=n.proxy(f.stop,f)),f;
return n.map(d,Rb,m),n.isFunction(m.opts.start)&&
m.opts.start.call(b,m),m.progress(m.opts.progress).done(m.opts.done,m.opts.complete).fail(m.opts.fail).always(m.opts.always),n.fx.timer(n.extend(r,{
elem:b,anim:m,queue:m.opts.queue
})),m
}function ua(b){
return(b.match(X)||[]).join(" ")
}function va(b){
return b.getAttribute&&b.getAttribute("class")||""
}function qb(b,d,e,f){
var l;
if(Array.isArray(d))n.each(d,function(d,H){
e||Mc.test(b)?f(b,H):qb(b+"["+("object"==typeof H&&null!=H?d:"")+"]",H,e,f)
});
else if(e||"object"!==n.type(d))f(b,d);
else for(l in d)qb(b+
"["+l+"]",d[l],e,f)
}function Sb(b){
return function(d,e){
"string"!=typeof d&&(e=d,d="*");
var f,l=0,g=d.toLowerCase().match(X)||[];
if(n.isFunction(e))for(;
f=g[l++];
)"+"===f[0]?(f=f.slice(1)||"*",(b[f]=b[f]||[]).unshift(e)):(b[f]=b[f]||[]).push(e)
}
}function Tb(b,d,e,f){
function l(q){
var r;
return g[q]=!0,n.each(b[q]||[],function(b,z){
var n=z(d,e,f);
return"string"!=typeof n||j||g[n]?j?!(r=n):void 0:(d.dataTypes.unshift(n),l(n),!1)
}),r
}var g={

},j=b===rb;
return l(d.dataTypes[0])||!g["*"]&&l("*")
}function sb(b,
d){
var e,f,l=n.ajaxSettings.flatOptions||{

};
for(e in d)void 0!==d[e]&&((l[e]?b:f||(f={

}))[e]=d[e]);
return f&&n.extend(!0,b,f),b
}var wa=[],F=b.document,Nc=Object.getPrototypeOf,xa=wa.slice,Nb=wa.concat,tb=wa.push,Ja=wa.indexOf,Za={

},Ub=Za.toString,$a=Za.hasOwnProperty,Vb=$a.toString,Oc=Vb.call(Object),J={

},n=function(b,d){
return new n.fn.init(b,d)
},Pc=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Qc=/^-ms-/,Rc=/-([a-z])/g,Sc=function(b,d){
return d.toUpperCase()
};
n.fn=n.prototype={
jquery:"3.2.1",constructor:n,
length:0,toArray:function(){
return xa.call(this)
},get:function(b){
return null==b?xa.call(this):0>b?this[b+this.length]:this[b]
},pushStack:function(b){
b=n.merge(this.constructor(),b);
return b.prevObject=this,b
},each:function(b){
return n.each(this,b)
},map:function(b){
return this.pushStack(n.map(this,function(d,e){
return b.call(d,e,d)
}))
},slice:function(){
return this.pushStack(xa.apply(this,arguments))
},first:function(){
return this.eq(0)
},last:function(){
return this.eq(-1)
},eq:function(b){
var d=this.length;

b=+b+(0>b?d:0);
return this.pushStack(0<=b&&b<d?[this[b]]:[])
},end:function(){
return this.prevObject||this.constructor()
},push:tb,sort:wa.sort,splice:wa.splice
};
n.extend=n.fn.extend=function(){
var b,d,e,f,l,g,j=arguments[0]||{

},q=1,r=arguments.length,m=!1;
"boolean"==typeof j&&(m=j,j=arguments[q]||{

},q++);
"object"==typeof j||n.isFunction(j)||(j={

});
for(q===r&&(j=this,q--);
q<r;
q++)if(null!=(b=arguments[q]))for(d in b)e=j[d],f=b[d],j!==f&&(m&&f&&(n.isPlainObject(f)||(l=Array.isArray(f)))?(l?(l=!1,g=e&&
Array.isArray(e)?e:[]):g=e&&n.isPlainObject(e)?e:{

},j[d]=n.extend(m,g,f)):void 0!==f&&(j[d]=f));
return j
};
n.extend({
expando:"jQuery"+("3.2.1"+Math.random()).replace(/\D/g,""),isReady:!0,error:function(b){
throw Error(b);

},noop:function(){

},isFunction:function(b){
return"function"===n.type(b)
},isWindow:function(b){
return null!=b&&b===b.window
},isNumeric:function(b){
var d=n.type(b);
return("number"===d||"string"===d)&&!isNaN(b-parseFloat(b))
},isPlainObject:function(b){
var d,e;
return!(!b||"[object Object]"!==
Ub.call(b))&&(!(d=Nc(b))||(e=$a.call(d,"constructor")&&d.constructor,"function"==typeof e&&Vb.call(e)===Oc))
},isEmptyObject:function(b){
for(var d in b)return!1;
return!0
},type:function(b){
return null==b?b+"":"object"==typeof b||"function"==typeof b?Za[Ub.call(b)]||"object":typeof b
},globalEval:function(b){
e(b)
},camelCase:function(b){
return b.replace(Qc,"ms-").replace(Rc,Sc)
},each:function(b,d){
var e,l=0;
if(f(b))for(e=b.length;
l<e&&!1!==d.call(b[l],l,b[l]);
l++);
else for(l in b)if(!1===d.call(b[l],l,
b[l]))break;
return b
},trim:function(b){
return null==b?"":(b+"").replace(Pc,"")
},makeArray:function(b,d){
var e=d||[];
return null!=b&&(f(Object(b))?n.merge(e,"string"==typeof b?[b]:b):tb.call(e,b)),e
},inArray:function(b,d,e){
return null==d?-1:Ja.call(d,b,e)
},merge:function(b,d){
for(var e=+d.length,f=0,l=b.length;
f<e;
f++)b[l++]=d[f];
return b.length=l,b
},grep:function(b,d,e){
for(var f=[],l=0,g=b.length,j=!e;
l<g;
l++)e=!d(b[l],l),e!==j&&f.push(b[l]);
return f
},map:function(b,d,e){
var l,g,j=0,n=[];
if(f(b))for(l=
b.length;
j<l;
j++)g=d(b[j],j,e),null!=g&&n.push(g);
else for(j in b)g=d(b[j],j,e),null!=g&&n.push(g);
return Nb.apply([],n)
},guid:1,proxy:function(b,d){
var e,f,l;
if("string"==typeof d&&(e=b[d],d=b,b=e),n.isFunction(b))return f=xa.call(arguments,2),l=function(){
return b.apply(d||this,f.concat(xa.call(arguments)))
},l.guid=b.guid=b.guid||n.guid++,l
},now:Date.now,support:J
});
"function"==typeof Symbol&&(n.fn[Symbol.iterator]=wa[Symbol.iterator]);
n.each("Boolean Number String Function Array Date RegExp Object Error Symbol".split(" "),
function(b,d){
Za["[object "+d+"]"]=d.toLowerCase()
});
var oa,ub=b,B=function(b,d,e,f){
var l,g,j,n,q,r=d&&d.ownerDocument,m=d?d.nodeType:9;
if(e=e||[],"string"!=typeof b||!b||1!==m&&9!==m&&11!==m)return e;
if(!f&&((d?d.ownerDocument||d:Y)!==D&&pa(d),d=d||D,Z)){
if(11!==m&&(n=Tc.exec(b)))if(l=n[1])if(9===m){
if(!(g=d.getElementById(l)))return e;
if(g.id===l)return e.push(g),e
}else{
if(r&&(g=r.getElementById(l))&&Pa(d,g)&&g.id===l)return e.push(g),e
}else{
if(n[2])return qa.apply(e,d.getElementsByTagName(b)),
e;
if((l=n[3])&&N.getElementsByClassName&&d.getElementsByClassName)return qa.apply(e,d.getElementsByClassName(l)),e
}if(N.qsa&&!ab[b+" "]&&(!Q||!Q.test(b))){
if(1!==m)r=d,q=b;
else if("object"!==d.nodeName.toLowerCase()){
(j=d.getAttribute("id"))?j=j.replace(Wb,Xb):d.setAttribute("id",j=L);
g=Qa(b);
for(l=g.length;
l--;
)g[l]="#"+j+" "+bb(g[l]);
q=g.join(",");
r=vb.test(b)&&wb(d.parentNode)||d
}if(q)try{
return qa.apply(e,r.querySelectorAll(q)),e
}catch(p){

}finally{
j===L&&d.removeAttribute("id")
}
}
}return Yb(b.replace(cb,
"$1"),d,e,f)
},xb=function(){
function b(e,f){
return d.push(e+" ")>I.cacheLength&&delete b[d.shift()],b[e+" "]=f
}var d=[];
return b
},da=function(b){
return b[L]=!0,b
},fa=function(b){
var d=D.createElement("fieldset");
try{
return!!b(d)
}catch(e){
return!1
}finally{
d.parentNode&&d.parentNode.removeChild(d)
}
},yb=function(b,d){
for(var e=b.split("|"),f=e.length;
f--;
)I.attrHandle[e[f]]=d
},Zb=function(b,d){
var e=d&&b,f=e&&1===b.nodeType&&1===d.nodeType&&b.sourceIndex-d.sourceIndex;
if(f)return f;
if(e)for(;
e=e.nextSibling;
)if(e===
d)return-1;
return b?1:-1
},Uc=function(b){
return function(d){
return"input"===d.nodeName.toLowerCase()&&d.type===b
}
},Vc=function(b){
return function(d){
var e=d.nodeName.toLowerCase();
return("input"===e||"button"===e)&&d.type===b
}
},$b=function(b){
return function(d){
return"form"in d?d.parentNode&&!1===d.disabled?"label"in d?"label"in d.parentNode?d.parentNode.disabled===b:d.disabled===b:d.isDisabled===b||d.isDisabled!==!b&&Wc(d)===b:d.disabled===b:"label"in d&&d.disabled===b
}
},ya=function(b){
return da(function(d){
return d=
+d,da(function(e,f){
for(var l,g=b([],e.length,d),j=g.length;
j--;
)e[l=g[j]]&&(e[l]=!(f[l]=e[l]))
})
})
},wb=function(b){
return b&&"undefined"!=typeof b.getElementsByTagName&&b
},ac=function(){

},bb=function(b){
for(var d=0,e=b.length,f="";
d<e;
d++)f+=b[d].value;
return f
},db=function(b,d,e){
var f=d.dir,l=d.next,g=l||f,j=e&&"parentNode"===g,n=Xc++;
return d.first?function(d,e,l){
for(;
d=d[f];
)if(1===d.nodeType||j)return b(d,e,l);
return!1
}:function(d,e,H){
var K,q,r,m=[ga,n];
if(H)for(;
d=d[f];
){
if((1===d.nodeType||
j)&&b(d,e,H))return!0
}else for(;
d=d[f];
)if(1===d.nodeType||j)if(r=d[L]||(d[L]={

}),q=r[d.uniqueID]||(r[d.uniqueID]={

}),l&&l===d.nodeName.toLowerCase())d=d[f]||d;
else{
if((K=q[g])&&K[0]===ga&&K[1]===n)return m[2]=K[2];
if(q[g]=m,m[2]=b(d,e,H))return!0
}return!1
}
},zb=function(b){
return 1<b.length?function(d,e,f){
for(var l=b.length;
l--;
)if(!b[l](d,e,f))return!1;
return!0
}:b[0]
},eb=function(b,d,e,f,l){
for(var g,j=[],n=0,q=b.length,r=null!=d;
n<q;
n++)(g=b[n])&&(e&&!e(g,f,l)||(j.push(g),r&&d.push(n)));
return j
},
Ab=function(b,d,e,f,l,g){
return f&&!f[L]&&(f=Ab(f)),l&&!l[L]&&(l=Ab(l,g)),da(function(g,j,n,q){
var r,m,p=[],s=[],Ka=j.length,t;
if(!(t=g)){
t=d||"*";
for(var x=n.nodeType?[n]:n,u=[],y=0,A=x.length;
y<A;
y++)B(t,x[y],u);
t=u
}t=!b||!g&&d?t:eb(t,p,b,n,q);
x=e?l||(g?b:Ka||f)?[]:j:t;
if(e&&e(t,x,n,q),f){
r=eb(x,s);
f(r,[],n,q);
for(n=r.length;
n--;
)(m=r[n])&&(x[s[n]]=!(t[s[n]]=m))
}if(g){
if(l||b){
if(l){
r=[];
for(n=x.length;
n--;
)(m=x[n])&&r.push(t[n]=m);
l(null,x=[],r,q)
}for(n=x.length;
n--;
)(m=x[n])&&-1<(r=l?za(g,m):
p[n])&&(g[r]=!(j[r]=m))
}
}else x=eb(x===j?x.splice(Ka,x.length):x),l?l(null,j,x,q):qa.apply(j,x)
})
},Bb=function(b){
var d,e,f,l=b.length,g=I.relative[b[0].type];
e=g||I.relative[" "];
for(var j=g?1:0,n=db(function(b){
return b===d
},e,!0),q=db(function(b){
return-1<za(d,b)
},e,!0),r=[function(b,e,z){
b=!g&&(z||e!==fb)||((d=e).nodeType?n(b,e,z):q(b,e,z));
return d=null,b
}];
j<l;
j++)if(e=I.relative[b[j].type])r=[db(zb(r),e)];
else{
if(e=I.filter[b[j].type].apply(null,b[j].matches),e[L]){
for(f=++j;
f<l&&!I.relative[b[f].type];
f++);

return Ab(1<j&&zb(r),1<j&&bb(b.slice(0,j-1).concat({
value:" "===b[j-2].type?"*":""
})).replace(cb,"$1"),e,j<f&&Bb(b.slice(j,f)),f<l&&Bb(b=b.slice(f)),f<l&&bb(b))
}r.push(e)
}return zb(r)
},Fa,N,I,gb,bc,Qa,Cb,Yb,fb,ra,Ga,pa,D,aa,Z,Q,Aa,hb,Pa,L="sizzle"+1*new Date,Y=ub.document,ga=0,Xc=0,cc=xb(),dc=xb(),ab=xb(),Db=function(b,d){
return b===d&&(Ga=!0),0
},Yc={

}.hasOwnProperty,Ba=[],Zc=Ba.pop,$c=Ba.push,qa=Ba.push,ec=Ba.slice,za=function(b,d){
for(var e=0,f=b.length;
e<f;
e++)if(b[e]===d)return e;
return-1
},ad=
/[\x20\t\r\n\f]+/g,cb=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,bd=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,cd=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,dd=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,ed=RegExp(":((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:\\((('((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\")|((?:\\\\.|[^\\\\()[\\]]|\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:[\\x20\\t\\r\\n\\f]*([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|((?:\\\\.|[\\w-]|[^\x00-\\xa0])+))|)[\\x20\\t\\r\\n\\f]*\\])*)|.*)\\)|)"),
fd=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,ib={
ID:/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,TAG:/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,ATTR:RegExp("^\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:[\\x20\\t\\r\\n\\f]*([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|((?:\\\\.|[\\w-]|[^\x00-\\xa0])+))|)[\\x20\\t\\r\\n\\f]*\\]"),PSEUDO:RegExp("^:((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:\\((('((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\")|((?:\\\\.|[^\\\\()[\\]]|\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:[\\x20\\t\\r\\n\\f]*([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|((?:\\\\.|[\\w-]|[^\x00-\\xa0])+))|)[\\x20\\t\\r\\n\\f]*\\])*)|.*)\\)|)"),
CHILD:RegExp("^:(only|first|last|nth|nth-last)-(child|of-type)(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)","i"),bool:RegExp("^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$","i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)",
"i")
},gd=/^(?:input|select|textarea|button)$/i,hd=/^h\d$/i,Ra=/^[^{
]+\{
\s*\[native \w/,Tc=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,vb=/[+~]/,ia=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,ja=function(b,d,e){
b="0x"+d-65536;
return b!==b||e?d:0>b?String.fromCharCode(b+65536):String.fromCharCode(b>>10|55296,1023&b|56320)
},Wb=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,Xb=function(b,d){
return d?"\x00"===b?"\ufffd":b.slice(0,-1)+"\\"+b.charCodeAt(b.length-1).toString(16)+" ":"\\"+b
},fc=function(){
pa()
},
Wc=db(function(b){
return!0===b.disabled&&("form"in b||"label"in b)
},{
dir:"parentNode",next:"legend"
});
try{
qa.apply(Ba=ec.call(Y.childNodes),Y.childNodes),Ba[Y.childNodes.length].nodeType
}catch(Kd){
qa={
apply:Ba.length?function(b,d){
$c.apply(b,ec.call(d))
}:function(b,d){
for(var e=b.length,f=0;
b[e++]=d[f++];
);
b.length=e-1
}
}
}N=B.support={

};
bc=B.isXML=function(b){
b=b&&(b.ownerDocument||b).documentElement;
return!!b&&"HTML"!==b.nodeName
};
pa=B.setDocument=function(b){
var d,e;
b=b?b.ownerDocument||b:Y;
return b!==
D&&9===b.nodeType&&b.documentElement?(D=b,aa=D.documentElement,Z=!bc(D),Y!==D&&(e=D.defaultView)&&e.top!==e&&(e.addEventListener?e.addEventListener("unload",fc,!1):e.attachEvent&&e.attachEvent("onunload",fc)),N.attributes=fa(function(b){
return b.className="i",!b.getAttribute("className")
}),N.getElementsByTagName=fa(function(b){
return b.appendChild(D.createComment("")),!b.getElementsByTagName("*").length
}),N.getElementsByClassName=Ra.test(D.getElementsByClassName),N.getById=fa(function(b){
return aa.appendChild(b).id=
L,!D.getElementsByName||!D.getElementsByName(L).length
}),N.getById?(I.filter.ID=function(b){
var d=b.replace(ia,ja);
return function(b){
return b.getAttribute("id")===d
}
},I.find.ID=function(b,d){
if("undefined"!=typeof d.getElementById&&Z){
var e=d.getElementById(b);
return e?[e]:[]
}
}):(I.filter.ID=function(b){
var d=b.replace(ia,ja);
return function(b){
return(b="undefined"!=typeof b.getAttributeNode&&b.getAttributeNode("id"))&&b.value===d
}
},I.find.ID=function(b,d){
if("undefined"!=typeof d.getElementById&&
Z){
var e,f,z,l=d.getElementById(b);
if(l){
if(e=l.getAttributeNode("id"),e&&e.value===b)return[l];
z=d.getElementsByName(b);
for(f=0;
l=z[f++];
)if(e=l.getAttributeNode("id"),e&&e.value===b)return[l]
}return[]
}
}),I.find.TAG=N.getElementsByTagName?function(b,d){
return"undefined"!=typeof d.getElementsByTagName?d.getElementsByTagName(b):N.qsa?d.querySelectorAll(b):void 0
}:function(b,d){
var e,f=[],z=0,l=d.getElementsByTagName(b);
if("*"===b){
for(;
e=l[z++];
)1===e.nodeType&&f.push(e);
return f
}return l
},I.find.CLASS=
N.getElementsByClassName&&function(b,d){
if("undefined"!=typeof d.getElementsByClassName&&Z)return d.getElementsByClassName(b)
},Aa=[],Q=[],(N.qsa=Ra.test(D.querySelectorAll))&&(fa(function(b){
aa.appendChild(b).innerHTML="<a id='"+L+"'></a><select id='"+L+"-\r\\' msallowcapture=''><option selected=''></option></select>";
b.querySelectorAll("[msallowcapture^='']").length&&Q.push("[*^$]=[\\x20\\t\\r\\n\\f]*(?:''|\"\")");
b.querySelectorAll("[selected]").length||Q.push("\\[[\\x20\\t\\r\\n\\f]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)");

b.querySelectorAll("[id~="+L+"-]").length||Q.push("~=");
b.querySelectorAll(":checked").length||Q.push(":checked");
b.querySelectorAll("a#"+L+"+*").length||Q.push(".#.+[+~]")
}),fa(function(b){
b.innerHTML="<a href='' disabled='disabled'></a><select disabled='disabled'><option/></select>";
var d=D.createElement("input");
d.setAttribute("type","hidden");
b.appendChild(d).setAttribute("name","D");
b.querySelectorAll("[name=d]").length&&Q.push("name[\\x20\\t\\r\\n\\f]*[*^$|!~]?=");
2!==b.querySelectorAll(":enabled").length&&
Q.push(":enabled",":disabled");
aa.appendChild(b).disabled=!0;
2!==b.querySelectorAll(":disabled").length&&Q.push(":enabled",":disabled");
b.querySelectorAll("*,:x");
Q.push(",.*:")
})),(N.matchesSelector=Ra.test(hb=aa.matches||aa.webkitMatchesSelector||aa.mozMatchesSelector||aa.oMatchesSelector||aa.msMatchesSelector))&&fa(function(b){
N.disconnectedMatch=hb.call(b,"*");
hb.call(b,"[s!='']:x");
Aa.push("!=",":((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:\\((('((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\")|((?:\\\\.|[^\\\\()[\\]]|\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:[\\x20\\t\\r\\n\\f]*([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|((?:\\\\.|[\\w-]|[^\x00-\\xa0])+))|)[\\x20\\t\\r\\n\\f]*\\])*)|.*)\\)|)")
}),
Q=Q.length&&RegExp(Q.join("|")),Aa=Aa.length&&RegExp(Aa.join("|")),d=Ra.test(aa.compareDocumentPosition),Pa=d||Ra.test(aa.contains)?function(b,d){
var e=9===b.nodeType?b.documentElement:b,f=d&&d.parentNode;
return b===f||!(!f||1!==f.nodeType||!(e.contains?e.contains(f):b.compareDocumentPosition&&16&b.compareDocumentPosition(f)))
}:function(b,d){
if(d)for(;
d=d.parentNode;
)if(d===b)return!0;
return!1
},Db=d?function(b,d){
if(b===d)return Ga=!0,0;
var e=!b.compareDocumentPosition-!d.compareDocumentPosition;

return e?e:(e=(b.ownerDocument||b)===(d.ownerDocument||d)?b.compareDocumentPosition(d):1,1&e||!N.sortDetached&&d.compareDocumentPosition(b)===e?b===D||b.ownerDocument===Y&&Pa(Y,b)?-1:d===D||d.ownerDocument===Y&&Pa(Y,d)?1:ra?za(ra,b)-za(ra,d):0:4&e?-1:1)
}:function(b,d){
if(b===d)return Ga=!0,0;
var e,f=0;
e=b.parentNode;
var z=d.parentNode,l=[b],g=[d];
if(!e||!z)return b===D?-1:d===D?1:e?-1:z?1:ra?za(ra,b)-za(ra,d):0;
if(e===z)return Zb(b,d);
for(e=b;
e=e.parentNode;
)l.unshift(e);
for(e=d;
e=e.parentNode;
)g.unshift(e);

for(;
l[f]===g[f];
)f++;
return f?Zb(l[f],g[f]):l[f]===Y?-1:g[f]===Y?1:0
},D):D
};
B.matches=function(b,d){
return B(b,null,null,d)
};
B.matchesSelector=function(b,d){
if((b.ownerDocument||b)!==D&&pa(b),d=d.replace(dd,"='$1']"),N.matchesSelector&&Z&&!ab[d+" "]&&(!Aa||!Aa.test(d))&&(!Q||!Q.test(d)))try{
var e=hb.call(b,d);
if(e||N.disconnectedMatch||b.document&&11!==b.document.nodeType)return e
}catch(f){

}return 0<B(d,D,null,[b]).length
};
B.contains=function(b,d){
return(b.ownerDocument||b)!==D&&pa(b),Pa(b,d)
};
B.attr=
function(b,d){
(b.ownerDocument||b)!==D&&pa(b);
var e=I.attrHandle[d.toLowerCase()],e=e&&Yc.call(I.attrHandle,d.toLowerCase())?e(b,d,!Z):void 0;
return void 0!==e?e:N.attributes||!Z?b.getAttribute(d):(e=b.getAttributeNode(d))&&e.specified?e.value:null
};
B.escape=function(b){
return(b+"").replace(Wb,Xb)
};
B.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
B.uniqueSort=function(b){
var d,e=[],f=0,l=0;
if(Ga=!N.detectDuplicates,ra=!N.sortStable&&b.slice(0),b.sort(Db),Ga){
for(;
d=b[l++];
)d===
b[l]&&(f=e.push(l));
for(;
f--;
)b.splice(e[f],1)
}return ra=null,b
};
gb=B.getText=function(b){
var d,e="",f=0;
if(d=b.nodeType)if(1===d||9===d||11===d){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=b.nextSibling)e+=gb(b)
}else{
if(3===d||4===d)return b.nodeValue
}else for(;
d=b[f++];
)e+=gb(d);
return e
};
I=B.selectors={
cacheLength:50,createPseudo:da,match:ib,attrHandle:{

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
return b[1]=b[1].replace(ia,ja),b[3]=(b[3]||b[4]||b[5]||"").replace(ia,ja),"~="===b[2]&&(b[3]=" "+b[3]+" "),b.slice(0,4)
},CHILD:function(b){
return b[1]=b[1].toLowerCase(),"nth"===b[1].slice(0,3)?(b[3]||B.error(b[0]),b[4]=+(b[4]?b[5]+(b[6]||1):2*("even"===b[3]||"odd"===b[3])),b[5]=+(b[7]+b[8]||"odd"===b[3])):b[3]&&B.error(b[0]),b
},PSEUDO:function(b){
var d,e=!b[6]&&b[2];
return ib.CHILD.test(b[0])?null:(b[3]?b[2]=b[4]||b[5]||"":e&&ed.test(e)&&
(d=Qa(e,!0))&&(d=e.indexOf(")",e.length-d)-e.length)&&(b[0]=b[0].slice(0,d),b[2]=e.slice(0,d)),b.slice(0,3))
}
},filter:{
TAG:function(b){
var d=b.replace(ia,ja).toLowerCase();
return"*"===b?function(){
return!0
}:function(b){
return b.nodeName&&b.nodeName.toLowerCase()===d
}
},CLASS:function(b){
var d=cc[b+" "];
return d||(d=RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))&&cc(b,function(b){
return d.test("string"==typeof b.className&&b.className||"undefined"!=typeof b.getAttribute&&b.getAttribute("class")||
"")
})
},ATTR:function(b,d,e){
return function(f){
f=B.attr(f,b);
return null==f?"!="===d:!d||(f+="","="===d?f===e:"!="===d?f!==e:"^="===d?e&&0===f.indexOf(e):"*="===d?e&&-1<f.indexOf(e):"$="===d?e&&f.slice(-e.length)===e:"~="===d?-1<(" "+f.replace(ad," ")+" ").indexOf(e):"|="===d&&(f===e||f.slice(0,e.length+1)===e+"-"))
}
},CHILD:function(b,d,e,f,l){
var g="nth"!==b.slice(0,3),j="last"!==b.slice(-4),n="of-type"===d;
return 1===f&&0===l?function(b){
return!!b.parentNode
}:function(d,e,H){
var q,r,K,m,p,s;
e=g!==
j?"nextSibling":"previousSibling";
var t=d.parentNode,x=n&&d.nodeName.toLowerCase();
H=!H&&!n;
var u=!1;
if(t){
if(g){
for(;
e;
){
for(m=d;
m=m[e];
)if(n?m.nodeName.toLowerCase()===x:1===m.nodeType)return!1;
s=e="only"===b&&!s&&"nextSibling"
}return!0
}if(s=[j?t.firstChild:t.lastChild],j&&H){
m=t;
K=m[L]||(m[L]={

});
r=K[m.uniqueID]||(K[m.uniqueID]={

});
q=r[b]||[];
u=(p=q[0]===ga&&q[1])&&q[2];
for(m=p&&t.childNodes[p];
m=++p&&m&&m[e]||(u=p=0)||s.pop();
)if(1===m.nodeType&&++u&&m===d){
r[b]=[ga,p,u];
break
}
}else if(H&&(m=
d,K=m[L]||(m[L]={

}),r=K[m.uniqueID]||(K[m.uniqueID]={

}),q=r[b]||[],p=q[0]===ga&&q[1],u=p),!1===u)for(;
(m=++p&&m&&m[e]||(u=p=0)||s.pop())&&(!(n?m.nodeName.toLowerCase()===x:1===m.nodeType)||!++u||!(H&&(K=m[L]||(m[L]={

}),r=K[m.uniqueID]||(K[m.uniqueID]={

}),r[b]=[ga,u]),m===d));
);
return u-=l,u===f||0===u%f&&0<=u/f
}
}
},PSEUDO:function(b,d){
var e,f=I.pseudos[b]||I.setFilters[b.toLowerCase()]||B.error("unsupported pseudo: "+b);
return f[L]?f(d):1<f.length?(e=[b,b,"",d],I.setFilters.hasOwnProperty(b.toLowerCase())?
da(function(b,e){
for(var z,l=f(b,d),g=l.length;
g--;
)z=za(b,l[g]),b[z]=!(e[z]=l[g])
}):function(b){
return f(b,0,e)
}):f
}
},pseudos:{
not:da(function(b){
var d=[],e=[],f=Cb(b.replace(cb,"$1"));
return f[L]?da(function(b,d,e,z){
var l;
e=f(b,null,z,[]);
for(z=b.length;
z--;
)(l=e[z])&&(b[z]=!(d[z]=l))
}):function(b,z,l){
return d[0]=b,f(d,null,l,e),d[0]=null,!e.pop()
}
}),has:da(function(b){
return function(d){
return 0<B(b,d).length
}
}),contains:da(function(b){
return b=b.replace(ia,ja),function(d){
return-1<(d.textContent||
d.innerText||gb(d)).indexOf(b)
}
}),lang:da(function(b){
return fd.test(b||"")||B.error("unsupported lang: "+b),b=b.replace(ia,ja).toLowerCase(),function(d){
var e;
do if(e=Z?d.lang:d.getAttribute("xml:lang")||d.getAttribute("lang"))return e=e.toLowerCase(),e===b||0===e.indexOf(b+"-");
while((d=d.parentNode)&&1===d.nodeType);
return!1
}
}),target:function(b){
var d=ub.location&&ub.location.hash;
return d&&d.slice(1)===b.id
},root:function(b){
return b===aa
},focus:function(b){
return b===D.activeElement&&(!D.hasFocus||
D.hasFocus())&&!(!b.type&&!b.href&&!~b.tabIndex)
},enabled:$b(!1),disabled:$b(!0),checked:function(b){
var d=b.nodeName.toLowerCase();
return"input"===d&&!!b.checked||"option"===d&&!!b.selected
},selected:function(b){
return b.parentNode&&b.parentNode.selectedIndex,!0===b.selected
},empty:function(b){
for(b=b.firstChild;
b;
b=b.nextSibling)if(6>b.nodeType)return!1;
return!0
},parent:function(b){
return!I.pseudos.empty(b)
},header:function(b){
return hd.test(b.nodeName)
},input:function(b){
return gd.test(b.nodeName)
},
button:function(b){
var d=b.nodeName.toLowerCase();
return"input"===d&&"button"===b.type||"button"===d
},text:function(b){
var d;
return"input"===b.nodeName.toLowerCase()&&"text"===b.type&&(null==(d=b.getAttribute("type"))||"text"===d.toLowerCase())
},first:ya(function(){
return[0]
}),last:ya(function(b,d){
return[d-1]
}),eq:ya(function(b,d,e){
return[0>e?e+d:e]
}),even:ya(function(b,d){
for(var e=0;
e<d;
e+=2)b.push(e);
return b
}),odd:ya(function(b,d){
for(var e=1;
e<d;
e+=2)b.push(e);
return b
}),lt:ya(function(b,d,
e){
for(d=0>e?e+d:e;
0<=--d;
)b.push(d);
return b
}),gt:ya(function(b,d,e){
for(e=0>e?e+d:e;
++e<d;
)b.push(e);
return b
})
}
};
I.pseudos.nth=I.pseudos.eq;
for(Fa in{
radio:!0,checkbox:!0,file:!0,password:!0,image:!0
})I.pseudos[Fa]=Uc(Fa);
for(Fa in{
submit:!0,reset:!0
})I.pseudos[Fa]=Vc(Fa);
ac.prototype=I.filters=I.pseudos;
I.setFilters=new ac;
Qa=B.tokenize=function(b,d){
var e,f,l,g,j,n,q;
if(j=dc[b+" "])return d?0:j.slice(0);
j=b;
n=[];
for(q=I.preFilter;
j;
){
e&&!(f=bd.exec(j))||(f&&(j=j.slice(f[0].length)||j),n.push(l=
[]));
e=!1;
(f=cd.exec(j))&&(e=f.shift(),l.push({
value:e,type:f[0].replace(cb," ")
}),j=j.slice(e.length));
for(g in I.filter)!(f=ib[g].exec(j))||q[g]&&!(f=q[g](f))||(e=f.shift(),l.push({
value:e,type:g,matches:f
}),j=j.slice(e.length));
if(!e)break
}return d?j.length:j?B.error(b):dc(b,n).slice(0)
};
oa=(Cb=B.compile=function(b,d){
var e,f=[],l=[],g=ab[b+" "];
if(!g){
d||(d=Qa(b));
for(e=d.length;
e--;
)g=Bb(d[e]),g[L]?f.push(g):l.push(g);
e=ab;
var j=0<f.length,n=0<l.length,g=function(b,d,e,z,g){
var H,q,r,m=0,K="0",
p=b&&[],s=[],t=fb,Ka=b||n&&I.find.TAG("*",g),x=ga+=null==t?1:Math.random()||0.1,u=Ka.length;
for(g&&(fb=d===D||d||g);
K!==u&&null!=(H=Ka[K]);
K++){
if(n&&H){
q=0;
for(d||H.ownerDocument===D||(pa(H),e=!Z);
r=l[q++];
)if(r(H,d||D,e)){
z.push(H);
break
}g&&(ga=x)
}j&&((H=!r&&H)&&m--,b&&p.push(H))
}if(m+=K,j&&K!==m){
for(q=0;
r=f[q++];
)r(p,s,d,e);
if(b){
if(0<m)for(;
K--;
)p[K]||s[K]||(s[K]=Zc.call(z));
s=eb(s)
}qa.apply(z,s);
g&&!b&&0<s.length&&1<m+f.length&&B.uniqueSort(z)
}return g&&(ga=x,fb=t),p
},g=j?da(g):g,g=e(b,g);
g.selector=
b
}return g
},Yb=B.select=function(b,d,e,f){
var l,g,j,n,q,r="function"==typeof b&&b,m=!f&&Qa(b=r.selector||b);
if(e=e||[],1===m.length){
if(g=m[0]=m[0].slice(0),2<g.length&&"ID"===(j=g[0]).type&&9===d.nodeType&&Z&&I.relative[g[1].type]){
if(d=(I.find.ID(j.matches[0].replace(ia,ja),d)||[])[0],!d)return e;
r&&(d=d.parentNode);
b=b.slice(g.shift().value.length)
}for(l=ib.needsContext.test(b)?0:g.length;
l--&&!(j=g[l],I.relative[n=j.type]);
)if((q=I.find[n])&&(f=q(j.matches[0].replace(ia,ja),vb.test(g[0].type)&&
wb(d.parentNode)||d))){
if(g.splice(l,1),b=f.length&&bb(g),!b)return qa.apply(e,f),e;
break
}
}return(r||Cb(b,m))(f,d,!Z,e,!d||vb.test(b)&&wb(d.parentNode)||d),e
},N.sortStable=L.split("").sort(Db).join("")===L,N.detectDuplicates=!!Ga,pa(),N.sortDetached=fa(function(b){
return 1&b.compareDocumentPosition(D.createElement("fieldset"))
}),fa(function(b){
return b.innerHTML="<a href='#'></a>","#"===b.firstChild.getAttribute("href")
})||yb("type|href|height|width",function(b,d,e){
if(!e)return b.getAttribute(d,
"type"===d.toLowerCase()?1:2)
}),N.attributes&&fa(function(b){
return b.innerHTML="<input/>",b.firstChild.setAttribute("value",""),""===b.firstChild.getAttribute("value")
})||yb("value",function(b,d,e){
if(!e&&"input"===b.nodeName.toLowerCase())return b.defaultValue
}),fa(function(b){
return null==b.getAttribute("disabled")
})||yb("checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped",function(b,d,e){
var f;
if(!e)return!0===b[d]?d.toLowerCase():
(f=b.getAttributeNode(d))&&f.specified?f.value:null
}),B);
n.find=oa;
n.expr=oa.selectors;
n.expr[":"]=n.expr.pseudos;
n.uniqueSort=n.unique=oa.uniqueSort;
n.text=oa.getText;
n.isXMLDoc=oa.isXML;
n.contains=oa.contains;
n.escapeSelector=oa.escape;
var Ha=function(b,d,e){
for(var f=[],l=void 0!==e;
(b=b[d])&&9!==b.nodeType;
)if(1===b.nodeType){
if(l&&n(b).is(e))break;
f.push(b)
}return f
},gc=function(b,d){
for(var e=[];
b;
b=b.nextSibling)1===b.nodeType&&b!==d&&e.push(b);
return e
},hc=n.expr.match.needsContext,ic=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,
Dc=/^.[^:#\[\.,]*$/;
n.filter=function(b,d,e){
var f=d[0];
return e&&(b=":not("+b+")"),1===d.length&&1===f.nodeType?n.find.matchesSelector(f,b)?[f]:[]:n.find.matches(b,n.grep(d,function(b){
return 1===b.nodeType
}))
};
n.fn.extend({
find:function(b){
var d,e,f=this.length,l=this;
if("string"!=typeof b)return this.pushStack(n(b).filter(function(){
for(d=0;
d<f;
d++)if(n.contains(l[d],this))return!0
}));
e=this.pushStack([]);
for(d=0;
d<f;
d++)n.find(b,l[d],e);
return 1<f?n.uniqueSort(e):e
},filter:function(b){
return this.pushStack(j(this,
b||[],!1))
},not:function(b){
return this.pushStack(j(this,b||[],!0))
},is:function(b){
return!!j(this,"string"==typeof b&&hc.test(b)?n(b):b||[],!1).length
}
});
var jc,id=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(n.fn.init=function(b,d,e){
var f,l;
if(!b)return this;
if(e=e||jc,"string"==typeof b){
if(f="<"===b[0]&&">"===b[b.length-1]&&3<=b.length?[null,b,null]:id.exec(b),!f||!f[1]&&d)return!d||d.jquery?(d||e).find(b):this.constructor(d).find(b);
if(f[1]){
if(d=d instanceof n?d[0]:d,n.merge(this,n.parseHTML(f[1],
d&&d.nodeType?d.ownerDocument||d:F,!0)),ic.test(f[1])&&n.isPlainObject(d))for(f in d)n.isFunction(this[f])?this[f](d[f]):this.attr(f,d[f]);
return this
}return l=F.getElementById(f[2]),l&&(this[0]=l,this.length=1),this
}return b.nodeType?(this[0]=b,this.length=1,this):n.isFunction(b)?void 0!==e.ready?e.ready(b):b(n):n.makeArray(b,this)
}).prototype=n.fn;
jc=n(F);
var jd=/^(?:parents|prev(?:Until|All))/,kd={
children:!0,contents:!0,next:!0,prev:!0
};
n.fn.extend({
has:function(b){
var d=n(b,this),e=d.length;

return this.filter(function(){
for(var b=0;
b<e;
b++)if(n.contains(this,d[b]))return!0
})
},closest:function(b,d){
var e,f=0,l=this.length,g=[],j="string"!=typeof b&&n(b);
if(!hc.test(b))for(;
f<l;
f++)for(e=this[f];
e&&e!==d;
e=e.parentNode)if(11>e.nodeType&&(j?-1<j.index(e):1===e.nodeType&&n.find.matchesSelector(e,b))){
g.push(e);
break
}return this.pushStack(1<g.length?n.uniqueSort(g):g)
},index:function(b){
return b?"string"==typeof b?Ja.call(n(b),this[0]):Ja.call(this,b.jquery?b[0]:b):this[0]&&this[0].parentNode?
this.first().prevAll().length:-1
},add:function(b,d){
return this.pushStack(n.uniqueSort(n.merge(this.get(),n(b,d))))
},addBack:function(b){
return this.add(null==b?this.prevObject:this.prevObject.filter(b))
}
});
n.each({
parent:function(b){
return(b=b.parentNode)&&11!==b.nodeType?b:null
},parents:function(b){
return Ha(b,"parentNode")
},parentsUntil:function(b,d,e){
return Ha(b,"parentNode",e)
},next:function(b){
return m(b,"nextSibling")
},prev:function(b){
return m(b,"previousSibling")
},nextAll:function(b){
return Ha(b,
"nextSibling")
},prevAll:function(b){
return Ha(b,"previousSibling")
},nextUntil:function(b,d,e){
return Ha(b,"nextSibling",e)
},prevUntil:function(b,d,e){
return Ha(b,"previousSibling",e)
},siblings:function(b){
return gc((b.parentNode||{

}).firstChild,b)
},children:function(b){
return gc(b.firstChild)
},contents:function(b){
return g(b,"iframe")?b.contentDocument:(g(b,"template")&&(b=b.content||b),n.merge([],b.childNodes))
}
},function(b,d){
n.fn[b]=function(e,f){
var l=n.map(this,d,e);
return"Until"!==b.slice(-5)&&
(f=e),f&&"string"==typeof f&&(l=n.filter(f,l)),1<this.length&&(kd[b]||n.uniqueSort(l),jd.test(b)&&l.reverse()),this.pushStack(l)
}
});
var X=/[^\x20\t\r\n\f]+/g;
n.Callbacks=function(b){
var d;
if("string"==typeof b){
var e={

};
d=(n.each(b.match(X)||[],function(b,d){
e[d]=!0
}),e)
}else d=n.extend({

},b);
b=d;
var f,l,g,j,q=[],r=[],m=-1,p=function(){
j=j||b.once;
for(g=f=!0;
r.length;
m=-1)for(l=r.shift();
++m<q.length;
)!1===q[m].apply(l[0],l[1])&&b.stopOnFalse&&(m=q.length,l=!1);
b.memory||(l=!1);
f=!1;
j&&(q=l?[]:"")
},
s={
add:function(){
return q&&(l&&!f&&(m=q.length-1,r.push(l)),function Kc(d){
n.each(d,function(d,e){
n.isFunction(e)?b.unique&&s.has(e)||q.push(e):e&&e.length&&"string"!==n.type(e)&&Kc(e)
})
}(arguments),l&&!f&&p()),this
},remove:function(){
return n.each(arguments,function(b,d){
for(var e;
-1<(e=n.inArray(d,q,e));
)q.splice(e,1),e<=m&&m--
}),this
},has:function(b){
return b?-1<n.inArray(b,q):0<q.length
},empty:function(){
return q&&(q=[]),this
},disable:function(){
return j=r=[],q=l="",this
},disabled:function(){
return!q
},
lock:function(){
return j=r=[],l||f||(q=l=""),this
},locked:function(){
return!!j
},fireWith:function(b,d){
return j||(d=d||[],d=[b,d.slice?d.slice():d],r.push(d),f||p()),this
},fire:function(){
return s.fireWith(this,arguments),this
},fired:function(){
return!!g
}
};
return s
};
n.extend({
Deferred:function(d){
var e=[["notify","progress",n.Callbacks("memory"),n.Callbacks("memory"),2],["resolve","done",n.Callbacks("once memory"),n.Callbacks("once memory"),0,"resolved"],["reject","fail",n.Callbacks("once memory"),
n.Callbacks("once memory"),1,"rejected"]],f="pending",g={
state:function(){
return f
},always:function(){
return j.done(arguments).fail(arguments),this
},"catch":function(b){
return g.then(null,b)
},pipe:function(){
var b=arguments;
return n.Deferred(function(d){
n.each(e,function(e,f){
var l=n.isFunction(b[f[4]])&&b[f[4]];
j[f[1]](function(){
var b=l&&l.apply(this,arguments);
b&&n.isFunction(b.promise)?b.promise().progress(d.notify).done(d.resolve).fail(d.reject):d[f[0]+"With"](this,l?[b]:arguments)
})
});
b=null
}).promise()
},
then:function(d,f,g){
function z(d,e,f,g){
return function(){
var q=this,H=arguments,r=function(){
var b,r;
if(!(d<j)){
if(b=f.apply(q,H),b===e.promise())throw new TypeError("Thenable self-resolution");
r=b&&("object"==typeof b||"function"==typeof b)&&b.then;
n.isFunction(r)?g?r.call(b,z(j,e,p,g),z(j,e,l,g)):(j++,r.call(b,z(j,e,p,g),z(j,e,l,g),z(j,e,p,e.notifyWith))):(f!==p&&(q=void 0,H=[b]),(g||e.resolveWith)(q,H))
}
},m=g?r:function(){
try{
r()
}catch(b){
n.Deferred.exceptionHook&&n.Deferred.exceptionHook(b,
m.stackTrace),d+1>=j&&(f!==l&&(q=void 0,H=[b]),e.rejectWith(q,H))
}
};
d?m():(n.Deferred.getStackHook&&(m.stackTrace=n.Deferred.getStackHook()),b.setTimeout(m))
}
}var j=0;
return n.Deferred(function(b){
e[0][3].add(z(0,b,n.isFunction(g)?g:p,b.notifyWith));
e[1][3].add(z(0,b,n.isFunction(d)?d:p));
e[2][3].add(z(0,b,n.isFunction(f)?f:l))
}).promise()
},promise:function(b){
return null!=b?n.extend(b,g):g
}
},j={

};
return n.each(e,function(b,d){
var l=d[2],z=d[5];
g[d[1]]=l.add;
z&&l.add(function(){
f=z
},e[3-b][2].disable,
e[0][2].lock);
l.add(d[3].fire);
j[d[0]]=function(){
return j[d[0]+"With"](this===j?void 0:this,arguments),this
};
j[d[0]+"With"]=l.fireWith
}),g.promise(j),d&&d.call(j,j),j
},when:function(b){
var d=arguments.length,e=d,f=Array(e),l=xa.call(arguments),g=n.Deferred(),j=function(b){
return function(e){
f[b]=this;
l[b]=1<arguments.length?xa.call(arguments):e;
--d||g.resolveWith(f,l)
}
};
if(1>=d&&(q(b,g.done(j(e)).resolve,g.reject,!d),"pending"===g.state()||n.isFunction(l[e]&&l[e].then)))return g.then();
for(;
e--;
)q(l[e],
j(e),g.reject);
return g.promise()
}
});
var ld=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
n.Deferred.exceptionHook=function(d,e){
b.console&&b.console.warn&&d&&ld.test(d.name)&&b.console.warn("jQuery.Deferred exception: "+d.message,d.stack,e)
};
n.readyException=function(d){
b.setTimeout(function(){
throw d;

})
};
var Eb=n.Deferred();
n.fn.ready=function(b){
return Eb.then(b)["catch"](function(b){
n.readyException(b)
}),this
};
n.extend({
isReady:!1,readyWait:1,ready:function(b){
(!0===b?--n.readyWait:
n.isReady)||(n.isReady=!0,!0!==b&&0<--n.readyWait||Eb.resolveWith(F,[n]))
}
});
n.ready.then=Eb.then;
"complete"===F.readyState||"loading"!==F.readyState&&!F.documentElement.doScroll?b.setTimeout(n.ready):(F.addEventListener("DOMContentLoaded",r),b.addEventListener("load",r));
var ka=function(b,d,e,f,l,g,j){
var q=0,r=b.length,m=null==e;
if("object"===n.type(e))for(q in l=!0,e)ka(b,d,q,e[q],!0,g,j);
else if(void 0!==f&&(l=!0,n.isFunction(f)||(j=!0),m&&(j?(d.call(b,f),d=null):(m=d,d=function(b,d,e){
return m.call(n(b),
e)
})),d))for(;
q<r;
q++)d(b[q],e,j?f:f.call(b[q],q,d(b[q],e)));
return l?b:m?d.call(b):r?d(b[0],e):g
},jb=function(b){
return 1===b.nodeType||9===b.nodeType||!+b.nodeType
};
s.uid=1;
s.prototype={
cache:function(b){
var d=b[this.expando];
return d||(d={

},jb(b)&&(b.nodeType?b[this.expando]=d:Object.defineProperty(b,this.expando,{
value:d,configurable:!0
}))),d
},set:function(b,d,e){
var f;
b=this.cache(b);
if("string"==typeof d)b[n.camelCase(d)]=e;
else for(f in d)b[n.camelCase(f)]=d[f];
return b
},get:function(b,d){
return void 0===
d?this.cache(b):b[this.expando]&&b[this.expando][n.camelCase(d)]
},access:function(b,d,e){
return void 0===d||d&&"string"==typeof d&&void 0===e?this.get(b,d):(this.set(b,d,e),void 0!==e?e:d)
},remove:function(b,d){
var e,f=b[this.expando];
if(void 0!==f){
if(void 0!==d){
Array.isArray(d)?d=d.map(n.camelCase):(d=n.camelCase(d),d=d in f?[d]:d.match(X)||[]);
for(e=d.length;
e--;
)delete f[d[e]]
}(void 0===d||n.isEmptyObject(f))&&(b.nodeType?b[this.expando]=void 0:delete b[this.expando])
}
},hasData:function(b){
b=
b[this.expando];
return void 0!==b&&!n.isEmptyObject(b)
}
};
var E=new s,R=new s,Fc=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,Ec=/[A-Z]/g;
n.extend({
hasData:function(b){
return R.hasData(b)||E.hasData(b)
},data:function(b,d,e){
return R.access(b,d,e)
},removeData:function(b,d){
R.remove(b,d)
},_data:function(b,d,e){
return E.access(b,d,e)
},_removeData:function(b,d){
E.remove(b,d)
}
});
n.fn.extend({
data:function(b,d){
var e,f,l,g=this[0],j=g&&g.attributes;
if(void 0===b){
if(this.length&&(l=R.get(g),1===g.nodeType&&!E.get(g,
"hasDataAttrs"))){
for(e=j.length;
e--;
)j[e]&&(f=j[e].name,0===f.indexOf("data-")&&(f=n.camelCase(f.slice(5)),t(g,f,l[f])));
E.set(g,"hasDataAttrs",!0)
}return l
}return"object"==typeof b?this.each(function(){
R.set(this,b)
}):ka(this,function(d){
var e;
if(g&&void 0===d){
if((e=R.get(g,b),void 0!==e)||(e=t(g,b),void 0!==e))return e
}else this.each(function(){
R.set(this,b,d)
})
},null,d,1<arguments.length,null,!0)
},removeData:function(b){
return this.each(function(){
R.remove(this,b)
})
}
});
n.extend({
queue:function(b,
d,e){
var f;
if(b)return d=(d||"fx")+"queue",f=E.get(b,d),e&&(!f||Array.isArray(e)?f=E.access(b,d,n.makeArray(e)):f.push(e)),f||[]
},dequeue:function(b,d){
d=d||"fx";
var e=n.queue(b,d),f=e.length,l=e.shift(),g=n._queueHooks(b,d),j=function(){
n.dequeue(b,d)
};
"inprogress"===l&&(l=e.shift(),f--);
l&&("fx"===d&&e.unshift("inprogress"),delete g.stop,l.call(b,j,g));
!f&&g&&g.empty.fire()
},_queueHooks:function(b,d){
var e=d+"queueHooks";
return E.get(b,e)||E.access(b,e,{
empty:n.Callbacks("once memory").add(function(){
E.remove(b,
[d+"queue",e])
})
})
}
});
n.fn.extend({
queue:function(b,d){
var e=2;
return"string"!=typeof b&&(d=b,b="fx",e--),arguments.length<e?n.queue(this[0],b):void 0===d?this:this.each(function(){
var e=n.queue(this,b,d);
n._queueHooks(this,b);
"fx"===b&&"inprogress"!==e[0]&&n.dequeue(this,b)
})
},dequeue:function(b){
return this.each(function(){
n.dequeue(this,b)
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,d){
var e,f=1,l=n.Deferred(),g=this,j=this.length,q=function(){
--f||l.resolveWith(g,
[g])
};
"string"!=typeof b&&(d=b,b=void 0);
for(b=b||"fx";
j--;
)(e=E.get(g[j],b+"queueHooks"))&&e.empty&&(f++,e.empty.add(q));
return q(),l.promise(d)
}
});
var kc=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/.source,La=RegExp("^(?:([+-])=|)("+kc+")([a-z%]*)$","i"),sa=["Top","Right","Bottom","Left"],Va=function(b,d){
return b=d||b,"none"===b.style.display||""===b.style.display&&n.contains(b.ownerDocument,b)&&"none"===n.css(b,"display")
},lc=function(b,d,e,f){
var l,g={

};
for(l in d)g[l]=b.style[l],b.style[l]=d[l];
e=
e.apply(b,f||[]);
for(l in d)b.style[l]=g[l];
return e
},Ib={

};
n.fn.extend({
show:function(){
return u(this,!0)
},hide:function(){
return u(this)
},toggle:function(b){
return"boolean"==typeof b?b?this.show():this.hide():this.each(function(){
Va(this)?n(this).show():n(this).hide()
})
}
});
var mc=/^(?:checkbox|radio)$/i,Jb=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,Kb=/^$|\/(?:java|ecma)script/i,T={
option:[1,"<select multiple='multiple'>","</select>"],thead:[1,"<table>","</table>"],col:[2,"<table><colgroup>","</colgroup></table>"],
tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],_default:[0,"",""]
};
T.optgroup=T.option;
T.tbody=T.tfoot=T.colgroup=T.caption=T.thead;
T.th=T.td;
var Gc=/<|&#?\w+;
/,kb=F.createDocumentFragment().appendChild(F.createElement("div")),lb=F.createElement("input");
lb.setAttribute("type","radio");
lb.setAttribute("checked","checked");
lb.setAttribute("name","t");
kb.appendChild(lb);
J.checkClone=kb.cloneNode(!0).cloneNode(!0).lastChild.checked;
kb.innerHTML="<textarea>x</textarea>";

J.noCloneChecked=!!kb.cloneNode(!0).lastChild.defaultValue;
!0;
var mb=F.documentElement,md=/^key/,nd=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,nc=/^([^.]*)(?:\.(.+)|)/;
n.event={
global:{

},add:function(b,d,e,f,l){
var g,j,q,r,m,p,s,t,x,u;
if(m=E.get(b)){
e.handler&&(g=e,e=g.handler,l=g.selector);
l&&n.find.matchesSelector(mb,l);
e.guid||(e.guid=n.guid++);
(r=m.events)||(r=m.events={

});
(j=m.handle)||(j=m.handle=function(d){
return"undefined"!=typeof n&&n.event.triggered!==d.type?n.event.dispatch.apply(b,
arguments):void 0
});
d=(d||"").match(X)||[""];
for(m=d.length;
m--;
)q=nc.exec(d[m])||[],x=u=q[1],q=(q[2]||"").split(".").sort(),x&&(s=n.event.special[x]||{

},x=(l?s.delegateType:s.bindType)||x,s=n.event.special[x]||{

},p=n.extend({
type:x,origType:u,data:f,handler:e,guid:e.guid,selector:l,needsContext:l&&n.expr.match.needsContext.test(l),namespace:q.join(".")
},g),(t=r[x])||(t=r[x]=[],t.delegateCount=0,s.setup&&!1!==s.setup.call(b,f,q,j)||b.addEventListener&&b.addEventListener(x,j)),s.add&&(s.add.call(b,
p),p.handler.guid||(p.handler.guid=e.guid)),l?t.splice(t.delegateCount++,0,p):t.push(p),n.event.global[x]=!0)
}
},remove:function(b,d,e,f,l){
var g,j,q,r,m,p,s,t,x,u,y,A=E.hasData(b)&&E.get(b);
if(A&&(r=A.events)){
d=(d||"").match(X)||[""];
for(m=d.length;
m--;
)if(q=nc.exec(d[m])||[],x=y=q[1],u=(q[2]||"").split(".").sort(),x){
s=n.event.special[x]||{

};
x=(f?s.delegateType:s.bindType)||x;
t=r[x]||[];
q=q[2]&&RegExp("(^|\\.)"+u.join("\\.(?:.*\\.|)")+"(\\.|$)");
for(j=g=t.length;
g--;
)p=t[g],!l&&y!==p.origType||
e&&e.guid!==p.guid||q&&!q.test(p.namespace)||f&&f!==p.selector&&("**"!==f||!p.selector)||(t.splice(g,1),p.selector&&t.delegateCount--,s.remove&&s.remove.call(b,p));
j&&!t.length&&(s.teardown&&!1!==s.teardown.call(b,u,A.handle)||n.removeEvent(b,x,A.handle),delete r[x])
}else for(x in r)n.event.remove(b,x+d[m],e,f,!0);
n.isEmptyObject(r)&&E.remove(b,"handle events")
}
},dispatch:function(b){
var d=n.event.fix(b),e,f,l,g,j,q,r=Array(arguments.length);
f=(E.get(this,"events")||{

})[d.type]||[];
var m=n.event.special[d.type]||
{

};
r[0]=d;
for(e=1;
e<arguments.length;
e++)r[e]=arguments[e];
if(d.delegateTarget=this,!m.preDispatch||!1!==m.preDispatch.call(this,d)){
q=n.event.handlers.call(this,d,f);
for(e=0;
(g=q[e++])&&!d.isPropagationStopped();
){
d.currentTarget=g.elem;
for(f=0;
(j=g.handlers[f++])&&!d.isImmediatePropagationStopped();
)d.rnamespace&&!d.rnamespace.test(j.namespace)||(d.handleObj=j,d.data=j.data,l=((n.event.special[j.origType]||{

}).handle||j.handler).apply(g.elem,r),void 0!==l&&!1===(d.result=l)&&(d.preventDefault(),
d.stopPropagation()))
}return m.postDispatch&&m.postDispatch.call(this,d),d.result
}
},handlers:function(b,d){
var e,f,l,g,j,q=[],r=d.delegateCount,m=b.target;
if(r&&m.nodeType&&!("click"===b.type&&1<=b.button))for(;
m!==this;
m=m.parentNode||this)if(1===m.nodeType&&("click"!==b.type||!0!==m.disabled)){
g=[];
j={

};
for(e=0;
e<r;
e++)f=d[e],l=f.selector+" ",void 0===j[l]&&(j[l]=f.needsContext?-1<n(l,this).index(m):n.find(l,this,null,[m]).length),j[l]&&g.push(f);
g.length&&q.push({
elem:m,handlers:g
})
}return m=this,
r<d.length&&q.push({
elem:m,handlers:d.slice(r)
}),q
},addProp:function(b,d){
Object.defineProperty(n.Event.prototype,b,{
enumerable:!0,configurable:!0,get:n.isFunction(d)?function(){
if(this.originalEvent)return d(this.originalEvent)
}:function(){
if(this.originalEvent)return this.originalEvent[b]
},set:function(d){
Object.defineProperty(this,b,{
enumerable:!0,configurable:!0,writable:!0,value:d
})
}
})
},fix:function(b){
return b[n.expando]?b:new n.Event(b)
},special:{
load:{
noBubble:!0
},focus:{
trigger:function(){
if(this!==
Ma()&&this.focus)return this.focus(),!1
},delegateType:"focusin"
},blur:{
trigger:function(){
if(this===Ma()&&this.blur)return this.blur(),!1
},delegateType:"focusout"
},click:{
trigger:function(){
if("checkbox"===this.type&&this.click&&g(this,"input"))return this.click(),!1
},_default:function(b){
return g(b.target,"a")
}
},beforeunload:{
postDispatch:function(b){
void 0!==b.result&&b.originalEvent&&(b.originalEvent.returnValue=b.result)
}
}
}
};
n.removeEvent=function(b,d,e){
b.removeEventListener&&b.removeEventListener(d,
e)
};
n.Event=function(b,d){
return this instanceof n.Event?(b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||void 0===b.defaultPrevented&&!1===b.returnValue?O:C,this.target=b.target&&3===b.target.nodeType?b.target.parentNode:b.target,this.currentTarget=b.currentTarget,this.relatedTarget=b.relatedTarget):this.type=b,d&&n.extend(this,d),this.timeStamp=b&&b.timeStamp||n.now(),void(this[n.expando]=!0)):new n.Event(b,d)
};
n.Event.prototype={
constructor:n.Event,
isDefaultPrevented:C,isPropagationStopped:C,isImmediatePropagationStopped:C,isSimulated:!1,preventDefault:function(){
var b=this.originalEvent;
this.isDefaultPrevented=O;
b&&!this.isSimulated&&b.preventDefault()
},stopPropagation:function(){
var b=this.originalEvent;
this.isPropagationStopped=O;
b&&!this.isSimulated&&b.stopPropagation()
},stopImmediatePropagation:function(){
var b=this.originalEvent;
this.isImmediatePropagationStopped=O;
b&&!this.isSimulated&&b.stopImmediatePropagation();
this.stopPropagation()
}
};

n.each({
altKey:!0,bubbles:!0,cancelable:!0,changedTouches:!0,ctrlKey:!0,detail:!0,eventPhase:!0,metaKey:!0,pageX:!0,pageY:!0,shiftKey:!0,view:!0,"char":!0,charCode:!0,key:!0,keyCode:!0,button:!0,buttons:!0,clientX:!0,clientY:!0,offsetX:!0,offsetY:!0,pointerId:!0,pointerType:!0,screenX:!0,screenY:!0,targetTouches:!0,toElement:!0,touches:!0,which:function(b){
var d=b.button;
return null==b.which&&md.test(b.type)?null!=b.charCode?b.charCode:b.keyCode:!b.which&&void 0!==d&&nd.test(b.type)?1&d?1:2&d?3:4&
d?2:0:b.which
}
},n.event.addProp);
n.each({
mouseenter:"mouseover",mouseleave:"mouseout",pointerenter:"pointerover",pointerleave:"pointerout"
},function(b,d){
n.event.special[b]={
delegateType:d,bindType:d,handle:function(b){
var e,f=b.relatedTarget,l=b.handleObj;
return f&&(f===this||n.contains(this,f))||(b.type=l.origType,e=l.handler.apply(this,arguments),b.type=d),e
}
}
});
n.fn.extend({
on:function(b,d,e,f){
return Da(this,b,d,e,f)
},one:function(b,d,e,f){
return Da(this,b,d,e,f,1)
},off:function(b,d,e){
var f,
l;
if(b&&b.preventDefault&&b.handleObj)return f=b.handleObj,n(b.delegateTarget).off(f.namespace?f.origType+"."+f.namespace:f.origType,f.selector,f.handler),this;
if("object"==typeof b){
for(l in b)this.off(l,d,b[l]);
return this
}return!1!==d&&"function"!=typeof d||(e=d,d=void 0),!1===e&&(e=C),this.each(function(){
n.event.remove(this,b,e,d)
})
}
});
var od=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,pd=/<script|<style|<link/i,Jc=/checked\s*(?:[^=]|=\s*.checked.)/i,
Ic=/^true\/(.*)/,Lc=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
n.extend({
htmlPrefilter:function(b){
return b.replace(od,"<$1></$2>")
},clone:function(b,d,e){
var f,l,g,j,q=b.cloneNode(!0),r=n.contains(b.ownerDocument,b);
if(!J.noCloneChecked&&!(1!==b.nodeType&&11!==b.nodeType||n.isXMLDoc(b))){
j=y(q);
g=y(b);
f=0;
for(l=g.length;
f<l;
f++){
var m=g[f],p=j[f],s=p.nodeName.toLowerCase();
"input"===s&&mc.test(m.type)?p.checked=m.checked:"input"!==s&&"textarea"!==s||(p.defaultValue=m.defaultValue)
}
}if(d)if(e){
g=
g||y(b);
j=j||y(q);
f=0;
for(l=g.length;
f<l;
f++)Mb(g[f],j[f])
}else Mb(b,q);
return j=y(q,"script"),0<j.length&&A(j,!r&&y(b,"script")),q
},cleanData:function(b){
for(var d,e,f,l=n.event.special,g=0;
void 0!==(e=b[g]);
g++)if(jb(e)){
if(d=e[E.expando]){
if(d.events)for(f in d.events)l[f]?n.event.remove(e,f):n.removeEvent(e,f,d.handle);
e[E.expando]=void 0
}e[R.expando]&&(e[R.expando]=void 0)
}
}
});
n.fn.extend({
detach:function(b){
return Wa(this,b,!0)
},remove:function(b){
return Wa(this,b)
},text:function(b){
return ka(this,
function(b){
return void 0===b?n.text(this):this.empty().each(function(){
1!==this.nodeType&&11!==this.nodeType&&9!==this.nodeType||(this.textContent=b)
})
},null,b,arguments.length)
},append:function(){
return ma(this,arguments,function(b){
(1===this.nodeType||11===this.nodeType||9===this.nodeType)&&Lb(this,b).appendChild(b)
})
},prepend:function(){
return ma(this,arguments,function(b){
if(1===this.nodeType||11===this.nodeType||9===this.nodeType){
var d=Lb(this,b);
d.insertBefore(b,d.firstChild)
}
})
},before:function(){
return ma(this,
arguments,function(b){
this.parentNode&&this.parentNode.insertBefore(b,this)
})
},after:function(){
return ma(this,arguments,function(b){
this.parentNode&&this.parentNode.insertBefore(b,this.nextSibling)
})
},empty:function(){
for(var b,d=0;
null!=(b=this[d]);
d++)1===b.nodeType&&(n.cleanData(y(b,!1)),b.textContent="");
return this
},clone:function(b,d){
return b=null!=b&&b,d=null==d?b:d,this.map(function(){
return n.clone(this,b,d)
})
},html:function(b){
return ka(this,function(b){
var d=this[0]||{

},e=0,f=this.length;

if(void 0===b&&1===d.nodeType)return d.innerHTML;
if("string"==typeof b&&!pd.test(b)&&!T[(Jb.exec(b)||["",""])[1].toLowerCase()]){
b=n.htmlPrefilter(b);
try{
for(;
e<f;
e++)d=this[e]||{

},1===d.nodeType&&(n.cleanData(y(d,!1)),d.innerHTML=b);
d=0
}catch(l){

}
}d&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(){
var b=[];
return ma(this,arguments,function(d){
var e=this.parentNode;
0>n.inArray(this,b)&&(n.cleanData(y(this)),e&&e.replaceChild(d,this))
},b)
}
});
n.each({
appendTo:"append",prependTo:"prepend",
insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,d){
n.fn[b]=function(b){
for(var e=[],f=n(b),l=f.length-1,g=0;
g<=l;
g++)b=g===l?this:this.clone(!0),n(f[g])[d](b),tb.apply(e,b.get());
return this.pushStack(e)
}
});
var Ob=/^margin/,pb=RegExp("^("+kc+")(?!px)[a-z%]+$","i"),Xa=function(d){
var e=d.ownerDocument.defaultView;
return e&&e.opener||(e=b),e.getComputedStyle(d)
},ob=function(){
if(ea){
ea.style.cssText="box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%";

ea.innerHTML="";
mb.appendChild(nb);
var d=b.getComputedStyle(ea);
oc="1%"!==d.top;
pc="2px"===d.marginLeft;
qc="4px"===d.width;
ea.style.marginRight="50%";
rc="4px"===d.marginRight;
mb.removeChild(nb);
ea=null
}
},oc,qc,rc,pc,nb=F.createElement("div"),ea=F.createElement("div");
ea.style&&(ea.style.backgroundClip="content-box",ea.cloneNode(!0).style.backgroundClip="",J.clearCloneStyle="content-box"===ea.style.backgroundClip,nb.style.cssText="border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute",
nb.appendChild(ea),n.extend(J,{
pixelPosition:function(){
return ob(),oc
},boxSizingReliable:function(){
return ob(),qc
},pixelMarginRight:function(){
return ob(),rc
},reliableMarginLeft:function(){
return ob(),pc
}
}));
!0;
var qd=/^(none|table(?!-c[ea]).+)/,sc=/^--/,rd={
position:"absolute",visibility:"hidden",display:"block"
},tc={
letterSpacing:"0",fontWeight:"400"
},Qb=["Webkit","Moz","ms"],Pb=F.createElement("div").style;
n.extend({
cssHooks:{
opacity:{
get:function(b,d){
if(d){
var e=Oa(b,"opacity");
return""===
e?"1":e
}
}
}
},cssNumber:{
animationIterationCount:!0,columnCount:!0,fillOpacity:!0,flexGrow:!0,flexShrink:!0,fontWeight:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,widows:!0,zIndex:!0,zoom:!0
},cssProps:{
"float":"cssFloat"
},style:function(b,d,e,f){
if(b&&3!==b.nodeType&&8!==b.nodeType&&b.style){
var l,g,j,q=n.camelCase(d),m=sc.test(d),r=b.style;
return m||(d=U(q)),j=n.cssHooks[d]||n.cssHooks[q],void 0===e?j&&"get"in j&&void 0!==(l=j.get(b,!1,f))?l:r[d]:(g=typeof e,"string"===g&&(l=La.exec(e))&&l[1]&&
(e=x(b,d,l),g="number"),null!=e&&e===e&&("number"===g&&(e+=l&&l[3]||(n.cssNumber[q]?"":"px")),J.clearCloneStyle||""!==e||0!==d.indexOf("background")||(r[d]="inherit"),j&&"set"in j&&void 0===(e=j.set(b,e,f))||(m?r.setProperty(d,e):r[d]=e)),void 0)
}
},css:function(b,d,e,f){
var l,g,j,q=n.camelCase(d);
return sc.test(d)||(d=U(q)),j=n.cssHooks[d]||n.cssHooks[q],j&&"get"in j&&(l=j.get(b,!0,e)),void 0===l&&(l=Oa(b,d,f)),"normal"===l&&d in tc&&(l=tc[d]),""===e||e?(g=parseFloat(l),!0===e||isFinite(g)?g||0:l):
l
}
});
n.each(["height","width"],function(b,d){
n.cssHooks[d]={
get:function(b,e,f){
if(e)return!qd.test(n.css(b,"display"))||b.getClientRects().length&&b.getBoundingClientRect().width?ta(b,d,f):lc(b,rd,function(){
return ta(b,d,f)
})
},set:function(b,e,f){
var l,g=f&&Xa(b);
f=f&&W(b,d,f,"border-box"===n.css(b,"boxSizing",!1,g),g);
return f&&(l=La.exec(e))&&"px"!==(l[3]||"px")&&(b.style[d]=e,e=n.css(b,d)),V(b,e,f)
}
}
});
n.cssHooks.marginLeft=ha(J.reliableMarginLeft,function(b,d){
if(d)return(parseFloat(Oa(b,"marginLeft"))||
b.getBoundingClientRect().left-lc(b,{
marginLeft:0
},function(){
return b.getBoundingClientRect().left
}))+"px"
});
n.each({
margin:"",padding:"",border:"Width"
},function(b,d){
n.cssHooks[b+d]={
expand:function(e){
var f=0,l={

};
for(e="string"==typeof e?e.split(" "):[e];
4>f;
f++)l[b+sa[f]+d]=e[f]||e[f-2]||e[0];
return l
}
};
Ob.test(b)||(n.cssHooks[b+d].set=V)
});
n.fn.extend({
css:function(b,d){
return ka(this,function(b,d,e){
var f,l={

},g=0;
if(Array.isArray(d)){
e=Xa(b);
for(f=d.length;
g<f;
g++)l[d[g]]=n.css(b,d[g],!1,
e);
return l
}return void 0!==e?n.style(b,d,e):n.css(b,d)
},b,d,1<arguments.length)
}
});
n.Tween=P;
P.prototype={
constructor:P,init:function(b,d,e,f,l,g){
this.elem=b;
this.prop=e;
this.easing=l||n.easing._default;
this.options=d;
this.start=this.now=this.cur();
this.end=f;
this.unit=g||(n.cssNumber[e]?"":"px")
},cur:function(){
var b=P.propHooks[this.prop];
return b&&b.get?b.get(this):P.propHooks._default.get(this)
},run:function(b){
var d,e=P.propHooks[this.prop];
return this.options.duration?this.pos=d=n.easing[this.easing](b,
this.options.duration*b,0,1,this.options.duration):this.pos=d=b,this.now=(this.end-this.start)*d+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),e&&e.set?e.set(this):P.propHooks._default.set(this),this
}
};
P.prototype.init.prototype=P.prototype;
P.propHooks={
_default:{
get:function(b){
var d;
return 1!==b.elem.nodeType||null!=b.elem[b.prop]&&null==b.elem.style[b.prop]?b.elem[b.prop]:(d=n.css(b.elem,b.prop,""),d&&"auto"!==d?d:0)
},set:function(b){
n.fx.step[b.prop]?n.fx.step[b.prop](b):
1!==b.elem.nodeType||null==b.elem.style[n.cssProps[b.prop]]&&!n.cssHooks[b.prop]?b.elem[b.prop]=b.now:n.style(b.elem,b.prop,b.now+b.unit)
}
}
};
P.propHooks.scrollTop=P.propHooks.scrollLeft={
set:function(b){
b.elem.nodeType&&b.elem.parentNode&&(b.elem[b.prop]=b.now)
}
};
n.easing={
linear:function(b){
return b
},swing:function(b){
return 0.5-Math.cos(b*Math.PI)/2
},_default:"swing"
};
n.fx=P.prototype.init;
n.fx.step={

};
var Ea,Ya,sd=/^(?:toggle|show|hide)$/,td=/queueHooks$/;
n.Animation=n.extend(ca,{
tweeners:{
"*":[function(b,
d){
var e=this.createTween(b,d);
return x(e.elem,b,La.exec(d),e),e
}]
},tweener:function(b,d){
n.isFunction(b)?(d=b,b=["*"]):b=b.match(X);
for(var e,f=0,l=b.length;
f<l;
f++)e=b[f],ca.tweeners[e]=ca.tweeners[e]||[],ca.tweeners[e].unshift(d)
},prefilters:[function(b,d,e){
var f,l,g,j,q,r,m,p,s="width"in d||"height"in d,t=this,x={

},y=b.style,A=b.nodeType&&Va(b),G=E.get(b,"fxshow");
e.queue||(j=n._queueHooks(b,"fx"),null==j.unqueued&&(j.unqueued=0,q=j.empty.fire,j.empty.fire=function(){
j.unqueued||q()
}),j.unqueued++,
t.always(function(){
t.always(function(){
j.unqueued--;
n.queue(b,"fx").length||j.empty.fire()
})
}));
for(f in d)if(l=d[f],sd.test(l)){
if(delete d[f],g=g||"toggle"===l,l===(A?"hide":"show")){
if("show"!==l||!G||void 0===G[f])continue;
A=!0
}x[f]=G&&G[f]||n.style(b,f)
}if(r=!n.isEmptyObject(d),r||!n.isEmptyObject(x))for(f in s&&1===b.nodeType&&(e.overflow=[y.overflow,y.overflowX,y.overflowY],m=G&&G.display,null==m&&(m=E.get(b,"display")),p=n.css(b,"display"),"none"===p&&(m?p=m:(u([b],!0),m=b.style.display||
m,p=n.css(b,"display"),u([b]))),("inline"===p||"inline-block"===p&&null!=m)&&"none"===n.css(b,"float")&&(r||(t.done(function(){
y.display=m
}),null==m&&(p=y.display,m="none"===p?"":p)),y.display="inline-block")),e.overflow&&(y.overflow="hidden",t.always(function(){
y.overflow=e.overflow[0];
y.overflowX=e.overflow[1];
y.overflowY=e.overflow[2]
})),r=!1,x)r||(G?"hidden"in G&&(A=G.hidden):G=E.access(b,"fxshow",{
display:m
}),g&&(G.hidden=!A),A&&u([b],!0),t.done(function(){
A||u([b]);
E.remove(b,"fxshow");
for(f in x)n.style(b,
f,x[f])
})),r=Rb(A?G[f]:0,f,t),f in G||(G[f]=r.start,A&&(r.end=r.start,r.start=0))
}],prefilter:function(b,d){
d?ca.prefilters.unshift(b):ca.prefilters.push(b)
}
});
n.speed=function(b,d,e){
var f=b&&"object"==typeof b?n.extend({

},b):{
complete:e||!e&&d||n.isFunction(b)&&b,duration:b,easing:e&&d||d&&!n.isFunction(d)&&d
};
return n.fx.off?f.duration=0:"number"!=typeof f.duration&&(f.duration in n.fx.speeds?f.duration=n.fx.speeds[f.duration]:f.duration=n.fx.speeds._default),null!=f.queue&&!0!==f.queue||(f.queue=
"fx"),f.old=f.complete,f.complete=function(){
n.isFunction(f.old)&&f.old.call(this);
f.queue&&n.dequeue(this,f.queue)
},f
};
n.fn.extend({
fadeTo:function(b,d,e,f){
return this.filter(Va).css("opacity",0).show().end().animate({
opacity:d
},b,e,f)
},animate:function(b,d,e,f){
var l=n.isEmptyObject(b),g=n.speed(d,e,f);
d=function(){
var d=ca(this,n.extend({

},b),g);
(l||E.get(this,"finish"))&&d.stop(!0)
};
return d.finish=d,l||!1===g.queue?this.each(d):this.queue(g.queue,d)
},stop:function(b,d,e){
var f=function(b){
var d=
b.stop;
delete b.stop;
d(e)
};
return"string"!=typeof b&&(e=d,d=b,b=void 0),d&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var d=!0,l=null!=b&&b+"queueHooks",g=n.timers,j=E.get(this);
if(l)j[l]&&j[l].stop&&f(j[l]);
else for(l in j)j[l]&&j[l].stop&&td.test(l)&&f(j[l]);
for(l=g.length;
l--;
)g[l].elem!==this||null!=b&&g[l].queue!==b||(g[l].anim.stop(e),d=!1,g.splice(l,1));
!d&&e||n.dequeue(this,b)
})
},finish:function(b){
return!1!==b&&(b=b||"fx"),this.each(function(){
var d,e=E.get(this),f=e[b+"queue"];

d=e[b+"queueHooks"];
var l=n.timers,g=f?f.length:0;
e.finish=!0;
n.queue(this,b,[]);
d&&d.stop&&d.stop.call(this,!0);
for(d=l.length;
d--;
)l[d].elem===this&&l[d].queue===b&&(l[d].anim.stop(!0),l.splice(d,1));
for(d=0;
d<g;
d++)f[d]&&f[d].finish&&f[d].finish.call(this);
delete e.finish
})
}
});
n.each(["toggle","show","hide"],function(b,d){
var e=n.fn[d];
n.fn[d]=function(b,f,l){
return null==b||"boolean"==typeof b?e.apply(this,arguments):this.animate(ba(d,!0),b,f,l)
}
});
n.each({
slideDown:ba("show"),slideUp:ba("hide"),
slideToggle:ba("toggle"),fadeIn:{
opacity:"show"
},fadeOut:{
opacity:"hide"
},fadeToggle:{
opacity:"toggle"
}
},function(b,d){
n.fn[b]=function(b,e,f){
return this.animate(d,b,e,f)
}
});
n.timers=[];
n.fx.tick=function(){
var b,d=0,e=n.timers;
for(Ea=n.now();
d<e.length;
d++)b=e[d],b()||e[d]!==b||e.splice(d--,1);
e.length||n.fx.stop();
Ea=void 0
};
n.fx.timer=function(b){
n.timers.push(b);
n.fx.start()
};
n.fx.interval=13;
n.fx.start=function(){
Ya||(Ya=!0,na())
};
n.fx.stop=function(){
Ya=null
};
n.fx.speeds={
slow:600,fast:200,
_default:400
};
n.fn.delay=function(d,e){
return d=n.fx?n.fx.speeds[d]||d:d,e=e||"fx",this.queue(e,function(e,f){
var l=b.setTimeout(e,d);
f.stop=function(){
b.clearTimeout(l)
}
})
};
var Ia=F.createElement("input"),ud=F.createElement("select").appendChild(F.createElement("option"));
Ia.type="checkbox";
J.checkOn=""!==Ia.value;
J.optSelected=ud.selected;
Ia=F.createElement("input");
Ia.value="t";
Ia.type="radio";
J.radioValue="t"===Ia.value;
var uc,Sa=n.expr.attrHandle;
n.fn.extend({
attr:function(b,d){
return ka(this,
n.attr,b,d,1<arguments.length)
},removeAttr:function(b){
return this.each(function(){
n.removeAttr(this,b)
})
}
});
n.extend({
attr:function(b,d,e){
var f,l,g=b.nodeType;
if(3!==g&&8!==g&&2!==g)return"undefined"==typeof b.getAttribute?n.prop(b,d,e):(1===g&&n.isXMLDoc(b)||(l=n.attrHooks[d.toLowerCase()]||(n.expr.match.bool.test(d)?uc:void 0)),void 0!==e?null===e?void n.removeAttr(b,d):l&&"set"in l&&void 0!==(f=l.set(b,e,d))?f:(b.setAttribute(d,e+""),e):l&&"get"in l&&null!==(f=l.get(b,d))?f:(f=n.find.attr(b,
d),null==f?void 0:f))
},attrHooks:{
type:{
set:function(b,d){
if(!J.radioValue&&"radio"===d&&g(b,"input")){
var e=b.value;
return b.setAttribute("type",d),e&&(b.value=e),d
}
}
}
},removeAttr:function(b,d){
var e,f=0,l=d&&d.match(X);
if(l&&1===b.nodeType)for(;
e=l[f++];
)b.removeAttribute(e)
}
});
uc={
set:function(b,d,e){
return!1===d?n.removeAttr(b,e):b.setAttribute(e,e),e
}
};
n.each(n.expr.match.bool.source.match(/\w+/g),function(b,d){
var e=Sa[d]||n.find.attr;
Sa[d]=function(b,d,f){
var l,g,j=d.toLowerCase();
return f||
(g=Sa[j],Sa[j]=l,l=null!=e(b,d,f)?j:null,Sa[j]=g),l
}
});
var vd=/^(?:input|select|textarea|button)$/i,wd=/^(?:a|area)$/i;
n.fn.extend({
prop:function(b,d){
return ka(this,n.prop,b,d,1<arguments.length)
},removeProp:function(b){
return this.each(function(){
delete this[n.propFix[b]||b]
})
}
});
n.extend({
prop:function(b,d,e){
var f,l,g=b.nodeType;
if(3!==g&&8!==g&&2!==g)return 1===g&&n.isXMLDoc(b)||(d=n.propFix[d]||d,l=n.propHooks[d]),void 0!==e?l&&"set"in l&&void 0!==(f=l.set(b,e,d))?f:b[d]=e:l&&"get"in l&&null!==
(f=l.get(b,d))?f:b[d]
},propHooks:{
tabIndex:{
get:function(b){
var d=n.find.attr(b,"tabindex");
return d?parseInt(d,10):vd.test(b.nodeName)||wd.test(b.nodeName)&&b.href?0:-1
}
}
},propFix:{
"for":"htmlFor","class":"className"
}
});
J.optSelected||(n.propHooks.selected={
get:function(b){
b=b.parentNode;
return b&&b.parentNode&&b.parentNode.selectedIndex,null
},set:function(b){
b=b.parentNode;
b&&(b.selectedIndex,b.parentNode&&b.parentNode.selectedIndex)
}
});
n.each("tabIndex readOnly maxLength cellSpacing cellPadding rowSpan colSpan useMap frameBorder contentEditable".split(" "),
function(){
n.propFix[this.toLowerCase()]=this
});
n.fn.extend({
addClass:function(b){
var d,e,f,l,g,j,q=0;
if(n.isFunction(b))return this.each(function(d){
n(this).addClass(b.call(this,d,va(this)))
});
if("string"==typeof b&&b)for(d=b.match(X)||[];
e=this[q++];
)if(l=va(e),f=1===e.nodeType&&" "+ua(l)+" "){
for(j=0;
g=d[j++];
)0>f.indexOf(" "+g+" ")&&(f+=g+" ");
f=ua(f);
l!==f&&e.setAttribute("class",f)
}return this
},removeClass:function(b){
var d,e,f,l,g,j,q=0;
if(n.isFunction(b))return this.each(function(d){
n(this).removeClass(b.call(this,
d,va(this)))
});
if(!arguments.length)return this.attr("class","");
if("string"==typeof b&&b)for(d=b.match(X)||[];
e=this[q++];
)if(l=va(e),f=1===e.nodeType&&" "+ua(l)+" "){
for(j=0;
g=d[j++];
)for(;
-1<f.indexOf(" "+g+" ");
)f=f.replace(" "+g+" "," ");
f=ua(f);
l!==f&&e.setAttribute("class",f)
}return this
},toggleClass:function(b,d){
var e=typeof b;
return"boolean"==typeof d&&"string"===e?d?this.addClass(b):this.removeClass(b):n.isFunction(b)?this.each(function(e){
n(this).toggleClass(b.call(this,e,va(this),d),
d)
}):this.each(function(){
var d,f,l,g;
if("string"===e){
f=0;
l=n(this);
for(g=b.match(X)||[];
d=g[f++];
)l.hasClass(d)?l.removeClass(d):l.addClass(d)
}else void 0!==b&&"boolean"!==e||(d=va(this),d&&E.set(this,"__className__",d),this.setAttribute&&this.setAttribute("class",d||!1===b?"":E.get(this,"__className__")||""))
})
},hasClass:function(b){
var d,e=0;
for(b=" "+b+" ";
d=this[e++];
)if(1===d.nodeType&&-1<(" "+ua(va(d))+" ").indexOf(b))return!0;
return!1
}
});
var xd=/\r/g;
n.fn.extend({
val:function(b){
var d,e,
f,l=this[0];
if(arguments.length)return f=n.isFunction(b),this.each(function(e){
var l;
1===this.nodeType&&(l=f?b.call(this,e,n(this).val()):b,null==l?l="":"number"==typeof l?l+="":Array.isArray(l)&&(l=n.map(l,function(b){
return null==b?"":b+""
})),d=n.valHooks[this.type]||n.valHooks[this.nodeName.toLowerCase()],d&&"set"in d&&void 0!==d.set(this,l,"value")||(this.value=l))
});
if(l)return d=n.valHooks[l.type]||n.valHooks[l.nodeName.toLowerCase()],d&&"get"in d&&void 0!==(e=d.get(l,"value"))?e:(e=l.value,
"string"==typeof e?e.replace(xd,""):null==e?"":e)
}
});
n.extend({
valHooks:{
option:{
get:function(b){
var d=n.find.attr(b,"value");
return null!=d?d:ua(n.text(b))
}
},select:{
get:function(b){
var d,e,f=b.options,l=b.selectedIndex,j="select-one"===b.type,q=j?null:[],m=j?l+1:f.length;
for(e=0>l?m:j?l:0;
e<m;
e++)if(d=f[e],(d.selected||e===l)&&!d.disabled&&(!d.parentNode.disabled||!g(d.parentNode,"optgroup"))){
if(b=n(d).val(),j)return b;
q.push(b)
}return q
},set:function(b,d){
for(var e,f,l=b.options,g=n.makeArray(d),
j=l.length;
j--;
)f=l[j],(f.selected=-1<n.inArray(n.valHooks.option.get(f),g))&&(e=!0);
return e||(b.selectedIndex=-1),g
}
}
}
});
n.each(["radio","checkbox"],function(){
n.valHooks[this]={
set:function(b,d){
if(Array.isArray(d))return b.checked=-1<n.inArray(n(b).val(),d)
}
};
J.checkOn||(n.valHooks[this].get=function(b){
return null===b.getAttribute("value")?"on":b.value
})
});
var vc=/^(?:focusinfocus|focusoutblur)$/;
n.extend(n.event,{
trigger:function(d,e,f,l){
var g,j,q,m,r,p,s,t=[f||F],x=$a.call(d,"type")?d.type:
d;
g=$a.call(d,"namespace")?d.namespace.split("."):[];
if(j=q=f=f||F,3!==f.nodeType&&8!==f.nodeType&&!vc.test(x+n.event.triggered)&&(-1<x.indexOf(".")&&(g=x.split("."),x=g.shift(),g.sort()),r=0>x.indexOf(":")&&"on"+x,d=d[n.expando]?d:new n.Event(x,"object"==typeof d&&d),d.isTrigger=l?2:3,d.namespace=g.join("."),d.rnamespace=d.namespace?RegExp("(^|\\.)"+g.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,d.result=void 0,d.target||(d.target=f),e=null==e?[d]:n.makeArray(e,[d]),s=n.event.special[x]||{

},l||!s.trigger||
!1!==s.trigger.apply(f,e))){
if(!l&&!s.noBubble&&!n.isWindow(f)){
m=s.delegateType||x;
for(vc.test(m+x)||(j=j.parentNode);
j;
j=j.parentNode)t.push(j),q=j;
q===(f.ownerDocument||F)&&t.push(q.defaultView||q.parentWindow||b)
}for(g=0;
(j=t[g++])&&!d.isPropagationStopped();
)d.type=1<g?m:s.bindType||x,(p=(E.get(j,"events")||{

})[d.type]&&E.get(j,"handle"))&&p.apply(j,e),(p=r&&j[r])&&p.apply&&jb(j)&&(d.result=p.apply(j,e),!1===d.result&&d.preventDefault());
return d.type=x,l||d.isDefaultPrevented()||s._default&&
!1!==s._default.apply(t.pop(),e)||!jb(f)||r&&n.isFunction(f[x])&&!n.isWindow(f)&&(q=f[r],q&&(f[r]=null),n.event.triggered=x,f[x](),n.event.triggered=void 0,q&&(f[r]=q)),d.result
}
},simulate:function(b,d,e){
b=n.extend(new n.Event,e,{
type:b,isSimulated:!0
});
n.event.trigger(b,null,d)
}
});
n.fn.extend({
trigger:function(b,d){
return this.each(function(){
n.event.trigger(b,d,this)
})
},triggerHandler:function(b,d){
var e=this[0];
if(e)return n.event.trigger(b,d,e,!0)
}
});
n.each("blur focus focusin focusout resize scroll click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup contextmenu".split(" "),
function(b,d){
n.fn[d]=function(b,e){
return 0<arguments.length?this.on(d,null,b,e):this.trigger(d)
}
});
n.fn.extend({
hover:function(b,d){
return this.mouseenter(b).mouseleave(d||b)
}
});
J.focusin="onfocusin"in b;
J.focusin||n.each({
focus:"focusin",blur:"focusout"
},function(b,d){
var e=function(b){
n.event.simulate(d,b.target,n.event.fix(b))
};
n.event.special[d]={
setup:function(){
var f=this.ownerDocument||this,l=E.access(f,d);
l||f.addEventListener(b,e,!0);
E.access(f,d,(l||0)+1)
},teardown:function(){
var f=this.ownerDocument||
this,l=E.access(f,d)-1;
l?E.access(f,d,l):(f.removeEventListener(b,e,!0),E.remove(f,d))
}
}
});
var Ta=b.location,wc=n.now(),Fb=/\?/;
n.parseXML=function(d){
var e;
if(!d||"string"!=typeof d)return null;
try{
e=(new b.DOMParser).parseFromString(d,"text/xml")
}catch(f){
e=void 0
}return e&&!e.getElementsByTagName("parsererror").length||n.error("Invalid XML: "+d),e
};
var Mc=/\[\]$/,xc=/\r?\n/g,yd=/^(?:submit|button|image|reset|file)$/i,zd=/^(?:input|select|textarea|keygen)/i;
n.param=function(b,d){
var e,f=[],l=function(b,
d){
var e=n.isFunction(d)?d():d;
f[f.length]=encodeURIComponent(b)+"="+encodeURIComponent(null==e?"":e)
};
if(Array.isArray(b)||b.jquery&&!n.isPlainObject(b))n.each(b,function(){
l(this.name,this.value)
});
else for(e in b)qb(e,b[e],d,l);
return f.join("&")
};
n.fn.extend({
serialize:function(){
return n.param(this.serializeArray())
},serializeArray:function(){
return this.map(function(){
var b=n.prop(this,"elements");
return b?n.makeArray(b):this
}).filter(function(){
var b=this.type;
return this.name&&!n(this).is(":disabled")&&
zd.test(this.nodeName)&&!yd.test(b)&&(this.checked||!mc.test(b))
}).map(function(b,d){
var e=n(this).val();
return null==e?null:Array.isArray(e)?n.map(e,function(b){
return{
name:d.name,value:b.replace(xc,"\r\n")
}
}):{
name:d.name,value:e.replace(xc,"\r\n")
}
}).get()
}
});
var Ad=/%20/g,Bd=/#.*$/,Cd=/([?&])_=[^&]*/,Dd=/^(.*?):[ \t]*([^\r\n]*)$/gm,Ed=/^(?:GET|HEAD)$/,Fd=/^\/\//,yc={

},rb={

},zc="*/".concat("*"),Gb=F.createElement("a");
Gb.href=Ta.href;
n.extend({
active:0,lastModified:{

},etag:{

},ajaxSettings:{
url:Ta.href,
type:"GET",isLocal:/^(?:about|app|app-storage|.+-extension|file|res|widget):$/.test(Ta.protocol),global:!0,processData:!0,async:!0,contentType:"application/x-www-form-urlencoded;
 charset=UTF-8",accepts:{
"*":zc,text:"text/plain",html:"text/html",xml:"application/xml, text/xml",json:"application/json, text/javascript"
},contents:{
xml:/\bxml\b/,html:/\bhtml/,json:/\bjson\b/
},responseFields:{
xml:"responseXML",text:"responseText",json:"responseJSON"
},converters:{
"* text":String,"text html":!0,"text json":JSON.parse,
"text xml":n.parseXML
},flatOptions:{
url:!0,context:!0
}
},ajaxSetup:function(b,d){
return d?sb(sb(b,n.ajaxSettings),d):sb(n.ajaxSettings,b)
},ajaxPrefilter:Sb(yc),ajaxTransport:Sb(rb),ajax:function(d,e){
function f(d,e,q,r){
var t,x,z,H,K=e;
if(!p){
p=!0;
m&&b.clearTimeout(m);
l=void 0;
j=r||"";
M.readyState=0<d?4:0;
r=200<=d&&300>d||304===d;
if(q){
z=u;
for(var Ca=M,C,D,F,B,ba=z.contents,J=z.dataTypes;
"*"===J[0];
)J.shift(),void 0===C&&(C=z.mimeType||Ca.getResponseHeader("Content-Type"));
if(C)for(D in ba)if(ba[D]&&
ba[D].test(C)){
J.unshift(D);
break
}if(J[0]in q)F=J[0];
else{
for(D in q){
if(!J[0]||z.converters[D+" "+J[0]]){
F=D;
break
}B||(B=D)
}F=F||B
}z=q=F?(F!==J[0]&&J.unshift(F),q[F]):void 0
}var L;
a:{
q=u;
C=z;
D=M;
F=r;
var O,N,la;
z={

};
Ca=q.dataTypes.slice();
if(Ca[1])for(O in q.converters)z[O.toLowerCase()]=q.converters[O];
for(B=Ca.shift();
B;
)if(q.responseFields[B]&&(D[q.responseFields[B]]=C),!la&&F&&q.dataFilter&&(C=q.dataFilter(C,q.dataType)),la=B,B=Ca.shift())if("*"===B)B=la;
else if("*"!==la&&la!==B){
if(O=z[la+" "+
B]||z["* "+B],!O)for(L in z)if(N=L.split(" "),N[1]===B&&(O=z[la+" "+N[0]]||z["* "+N[0]])){
!0===O?O=z[L]:!0!==z[L]&&(B=N[0],Ca.unshift(N[1]));
break
}if(!0!==O)if(O&&q["throws"])C=O(C);
else try{
C=O(C)
}catch(P){
L={
state:"parsererror",error:O?P:"No conversion from "+la+" to "+B
};
break a
}
}L={
state:"success",data:C
}
}z=L;
r?(u.ifModified&&(H=M.getResponseHeader("Last-Modified"),H&&(n.lastModified[g]=H),H=M.getResponseHeader("etag"),H&&(n.etag[g]=H)),204===d||"HEAD"===u.type?K="nocontent":304===d?K="notmodified":
(K=z.state,t=z.data,x=z.error,r=!x)):(x=K,!d&&K||(K="error",0>d&&(d=0)));
M.status=d;
M.statusText=(e||K)+"";
r?G.resolveWith(y,[t,K,M]):G.rejectWith(y,[M,K,x]);
M.statusCode(I);
I=void 0;
s&&A.trigger(r?"ajaxSuccess":"ajaxError",[M,u,r?t:x]);
E.fireWith(y,[M,K]);
s&&(A.trigger("ajaxComplete",[M,u]),--n.active||n.event.trigger("ajaxStop"))
}
}"object"==typeof d&&(e=d,d=void 0);
e=e||{

};
var l,g,j,q,m,r,p,s,t,x,u=n.ajaxSetup({

},e),y=u.context||u,A=u.context&&(y.nodeType||y.jquery)?n(y):n.event,G=n.Deferred(),
E=n.Callbacks("once memory"),I=u.statusCode||{

},C={

},D={

},B="canceled",M={
readyState:0,getResponseHeader:function(b){
var d;
if(p){
if(!q)for(q={

};
d=Dd.exec(j);
)q[d[1].toLowerCase()]=d[2];
d=q[b.toLowerCase()]
}return null==d?null:d
},getAllResponseHeaders:function(){
return p?j:null
},setRequestHeader:function(b,d){
return null==p&&(b=D[b.toLowerCase()]=D[b.toLowerCase()]||b,C[b]=d),this
},overrideMimeType:function(b){
return null==p&&(u.mimeType=b),this
},statusCode:function(b){
var d;
if(b)if(p)M.always(b[M.status]);

else for(d in b)I[d]=[I[d],b[d]];
return this
},abort:function(b){
b=b||B;
return l&&l.abort(b),f(0,b),this
}
};
if(G.promise(M),u.url=((d||u.url||Ta.href)+"").replace(Fd,Ta.protocol+"//"),u.type=e.method||e.type||u.method||u.type,u.dataTypes=(u.dataType||"*").toLowerCase().match(X)||[""],null==u.crossDomain){
r=F.createElement("a");
try{
r.href=u.url,r.href=r.href,u.crossDomain=Gb.protocol+"//"+Gb.host!=r.protocol+"//"+r.host
}catch(J){
u.crossDomain=!0
}
}if(u.data&&u.processData&&"string"!=typeof u.data&&(u.data=
n.param(u.data,u.traditional)),Tb(yc,u,e,M),p)return M;
(s=n.event&&u.global)&&0===n.active++&&n.event.trigger("ajaxStart");
u.type=u.type.toUpperCase();
u.hasContent=!Ed.test(u.type);
g=u.url.replace(Bd,"");
u.hasContent?u.data&&u.processData&&0===(u.contentType||"").indexOf("application/x-www-form-urlencoded")&&(u.data=u.data.replace(Ad,"+")):(x=u.url.slice(g.length),u.data&&(g+=(Fb.test(g)?"&":"?")+u.data,delete u.data),!1===u.cache&&(g=g.replace(Cd,"$1"),x=(Fb.test(g)?"&":"?")+"_="+wc++ +x),u.url=
g+x);
u.ifModified&&(n.lastModified[g]&&M.setRequestHeader("If-Modified-Since",n.lastModified[g]),n.etag[g]&&M.setRequestHeader("If-None-Match",n.etag[g]));
(u.data&&u.hasContent&&!1!==u.contentType||e.contentType)&&M.setRequestHeader("Content-Type",u.contentType);
M.setRequestHeader("Accept",u.dataTypes[0]&&u.accepts[u.dataTypes[0]]?u.accepts[u.dataTypes[0]]+("*"!==u.dataTypes[0]?", "+zc+";
 q=0.01":""):u.accepts["*"]);
for(t in u.headers)M.setRequestHeader(t,u.headers[t]);
if(u.beforeSend&&(!1===u.beforeSend.call(y,
M,u)||p))return M.abort();
if(B="abort",E.add(u.complete),M.done(u.success),M.fail(u.error),l=Tb(rb,u,e,M)){
if(M.readyState=1,s&&A.trigger("ajaxSend",[M,u]),p)return M;
u.async&&0<u.timeout&&(m=b.setTimeout(function(){
M.abort("timeout")
},u.timeout));
try{
p=!1,l.send(C,f)
}catch(ba){
if(p)throw ba;
f(-1,ba)
}
}else f(-1,"No Transport");
return M
},getJSON:function(b,d,e){
return n.get(b,d,e,"json")
},getScript:function(b,d){
return n.get(b,void 0,d,"script")
}
});
n.each(["get","post"],function(b,d){
n[d]=function(b,
e,f,l){
return n.isFunction(e)&&(l=l||f,f=e,e=void 0),n.ajax(n.extend({
url:b,type:d,dataType:l,data:e,success:f
},n.isPlainObject(b)&&b))
}
});
n._evalUrl=function(b){
return n.ajax({
url:b,type:"GET",dataType:"script",cache:!0,async:!1,global:!1,"throws":!0
})
};
n.fn.extend({
wrapAll:function(b){
var d;
return this[0]&&(n.isFunction(b)&&(b=b.call(this[0])),d=n(b,this[0].ownerDocument).eq(0).clone(!0),this[0].parentNode&&d.insertBefore(this[0]),d.map(function(){
for(var b=this;
b.firstElementChild;
)b=b.firstElementChild;

return b
}).append(this)),this
},wrapInner:function(b){
return n.isFunction(b)?this.each(function(d){
n(this).wrapInner(b.call(this,d))
}):this.each(function(){
var d=n(this),e=d.contents();
e.length?e.wrapAll(b):d.append(b)
})
},wrap:function(b){
var d=n.isFunction(b);
return this.each(function(e){
n(this).wrapAll(d?b.call(this,e):b)
})
},unwrap:function(b){
return this.parent(b).not("body").each(function(){
n(this).replaceWith(this.childNodes)
}),this
}
});
n.expr.pseudos.hidden=function(b){
return!n.expr.pseudos.visible(b)
};

n.expr.pseudos.visible=function(b){
return!(!b.offsetWidth&&!b.offsetHeight&&!b.getClientRects().length)
};
n.ajaxSettings.xhr=function(){
try{
return new b.XMLHttpRequest
}catch(d){

}
};
var Gd={
"0":200,1223:204
},Ua=n.ajaxSettings.xhr();
J.cors=!!Ua&&"withCredentials"in Ua;
J.ajax=Ua=!!Ua;
n.ajaxTransport(function(d){
var e,f;
if(J.cors||Ua&&!d.crossDomain)return{
send:function(l,g){
var j,q=d.xhr();
if(q.open(d.type,d.url,d.async,d.username,d.password),d.xhrFields)for(j in d.xhrFields)q[j]=d.xhrFields[j];
d.mimeType&&
q.overrideMimeType&&q.overrideMimeType(d.mimeType);
d.crossDomain||l["X-Requested-With"]||(l["X-Requested-With"]="XMLHttpRequest");
for(j in l)q.setRequestHeader(j,l[j]);
e=function(b){
return function(){
e&&(e=f=q.onload=q.onerror=q.onabort=q.onreadystatechange=null,"abort"===b?q.abort():"error"===b?"number"!=typeof q.status?g(0,"error"):g(q.status,q.statusText):g(Gd[q.status]||q.status,q.statusText,"text"!==(q.responseType||"text")||"string"!=typeof q.responseText?{
binary:q.response
}:{
text:q.responseText
},
q.getAllResponseHeaders()))
}
};
q.onload=e();
f=q.onerror=e("error");
void 0!==q.onabort?q.onabort=f:q.onreadystatechange=function(){
4===q.readyState&&b.setTimeout(function(){
e&&f()
})
};
e=e("abort");
try{
q.send(d.hasContent&&d.data||null)
}catch(n){
if(e)throw n;

}
},abort:function(){
e&&e()
}
}
});
n.ajaxPrefilter(function(b){
b.crossDomain&&(b.contents.script=!1)
});
n.ajaxSetup({
accepts:{
script:"text/javascript, application/javascript, application/ecmascript, application/x-ecmascript"
},contents:{
script:/\b(?:java|ecma)script\b/
},
converters:{
"text script":function(b){
return n.globalEval(b),b
}
}
});
n.ajaxPrefilter("script",function(b){
void 0===b.cache&&(b.cache=!1);
b.crossDomain&&(b.type="GET")
});
n.ajaxTransport("script",function(b){
if(b.crossDomain){
var d,e;
return{
send:function(f,l){
d=n("<script>").prop({
charset:b.scriptCharset,src:b.url
}).on("load error",e=function(b){
d.remove();
e=null;
b&&l("error"===b.type?404:200,b.type)
});
F.head.appendChild(d[0])
},abort:function(){
e&&e()
}
}
}
});
var Ac=[],Hb=/(=)\?(?=&|$)|\?\?/;
n.ajaxSetup({
jsonp:"callback",
jsonpCallback:function(){
var b=Ac.pop()||n.expando+"_"+wc++;
return this[b]=!0,b
}
});
n.ajaxPrefilter("json jsonp",function(d,e,f){
var l,g,j,q=!1!==d.jsonp&&(Hb.test(d.url)?"url":"string"==typeof d.data&&0===(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Hb.test(d.data)&&"data");
if(q||"jsonp"===d.dataTypes[0])return l=d.jsonpCallback=n.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,q?d[q]=d[q].replace(Hb,"$1"+l):!1!==d.jsonp&&(d.url+=(Fb.test(d.url)?"&":"?")+d.jsonp+
"="+l),d.converters["script json"]=function(){
return j||n.error(l+" was not called"),j[0]
},d.dataTypes[0]="json",g=b[l],b[l]=function(){
j=arguments
},f.always(function(){
void 0===g?n(b).removeProp(l):b[l]=g;
d[l]&&(d.jsonpCallback=e.jsonpCallback,Ac.push(l));
j&&n.isFunction(g)&&g(j[0]);
j=g=void 0
}),"script"
});
var Hd=J,Bc,Cc=F.implementation.createHTMLDocument("").body;
Bc=(Cc.innerHTML="<form></form><form></form>",2===Cc.childNodes.length);
Hd.createHTMLDocument=Bc;
n.parseHTML=function(b,d,e){
if("string"!=
typeof b)return[];
"boolean"==typeof d&&(e=d,d=!1);
var f,l,g;
return d||(J.createHTMLDocument?(d=F.implementation.createHTMLDocument(""),f=d.createElement("base"),f.href=F.location.href,d.head.appendChild(f)):d=F),l=ic.exec(b),g=!e&&[],l?[d.createElement(l[1])]:(l=G([b],d,g),g&&g.length&&n(g).remove(),n.merge([],l.childNodes))
};
n.fn.load=function(b,d,e){
var f,l,g,j=this,q=b.indexOf(" ");
return-1<q&&(f=ua(b.slice(q)),b=b.slice(0,q)),n.isFunction(d)?(e=d,d=void 0):d&&"object"==typeof d&&(l="POST"),0<
j.length&&n.ajax({
url:b,type:l||"GET",dataType:"html",data:d
}).done(function(b){
g=arguments;
j.html(f?n("<div>").append(n.parseHTML(b)).find(f):b)
}).always(e&&function(b,d){
j.each(function(){
e.apply(this,g||[b.responseText,d,b])
})
}),this
};
n.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,d){
n.fn[d]=function(b){
return this.on(d,b)
}
});
n.expr.pseudos.animated=function(b){
return n.grep(n.timers,function(d){
return b===d.elem
}).length
};
n.offset={
setOffset:function(b,
d,e){
var f,l,g,j,q,r,m=n.css(b,"position"),p=n(b),s={

};
"static"===m&&(b.style.position="relative");
q=p.offset();
g=n.css(b,"top");
r=n.css(b,"left");
("absolute"===m||"fixed"===m)&&-1<(g+r).indexOf("auto")?(f=p.position(),j=f.top,l=f.left):(j=parseFloat(g)||0,l=parseFloat(r)||0);
n.isFunction(d)&&(d=d.call(b,e,n.extend({

},q)));
null!=d.top&&(s.top=d.top-q.top+j);
null!=d.left&&(s.left=d.left-q.left+l);
"using"in d?d.using.call(b,s):p.css(s)
}
};
n.fn.extend({
offset:function(b){
if(arguments.length)return void 0===
b?this:this.each(function(d){
n.offset.setOffset(this,b,d)
});
var d,e,f,l,g=this[0];
if(g)return g.getClientRects().length?(f=g.getBoundingClientRect(),d=g.ownerDocument,e=d.documentElement,l=d.defaultView,{
top:f.top+l.pageYOffset-e.clientTop,left:f.left+l.pageXOffset-e.clientLeft
}):{
top:0,left:0
}
},position:function(){
if(this[0]){
var b,d,e=this[0],f={
top:0,left:0
};
return"fixed"===n.css(e,"position")?d=e.getBoundingClientRect():(b=this.offsetParent(),d=this.offset(),g(b[0],"html")||(f=b.offset()),f={
top:f.top+
n.css(b[0],"borderTopWidth",!0),left:f.left+n.css(b[0],"borderLeftWidth",!0)
}),{
top:d.top-f.top-n.css(e,"marginTop",!0),left:d.left-f.left-n.css(e,"marginLeft",!0)
}
}
},offsetParent:function(){
return this.map(function(){
for(var b=this.offsetParent;
b&&"static"===n.css(b,"position");
)b=b.offsetParent;
return b||mb
})
}
});
n.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,d){
var e="pageYOffset"===d;
n.fn[b]=function(f){
return ka(this,function(b,f,l){
var g;
return n.isWindow(b)?g=b:9===b.nodeType&&
(g=b.defaultView),void 0===l?g?g[d]:b[f]:void(g?g.scrollTo(e?g.pageXOffset:l,e?l:g.pageYOffset):b[f]=l)
},b,f,arguments.length)
}
});
n.each(["top","left"],function(b,d){
n.cssHooks[d]=ha(J.pixelPosition,function(b,e){
if(e)return e=Oa(b,d),pb.test(e)?n(b).position()[d]+"px":e
})
});
n.each({
Height:"height",Width:"width"
},function(b,d){
n.each({
padding:"inner"+b,content:d,"":"outer"+b
},function(e,f){
n.fn[f]=function(l,g){
var j=arguments.length&&(e||"boolean"!=typeof l),q=e||(!0===l||!0===g?"margin":"border");

return ka(this,function(d,e,l){
var g;
return n.isWindow(d)?0===f.indexOf("outer")?d["inner"+b]:d.document.documentElement["client"+b]:9===d.nodeType?(g=d.documentElement,Math.max(d.body["scroll"+b],g["scroll"+b],d.body["offset"+b],g["offset"+b],g["client"+b])):void 0===l?n.css(d,e,q):n.style(d,e,l,q)
},d,j?l:void 0,j)
}
})
});
n.fn.extend({
bind:function(b,d,e){
return this.on(b,null,d,e)
},unbind:function(b,d){
return this.off(b,null,d)
},delegate:function(b,d,e,f){
return this.on(d,b,e,f)
},undelegate:function(b,
d,e){
return 1===arguments.length?this.off(b,"**"):this.off(d,b||"**",e)
}
});
n.holdReady=function(b){
b?n.readyWait++:n.ready(!0)
};
n.isArray=Array.isArray;
n.parseJSON=JSON.parse;
n.nodeName=g;
"function"==typeof define&&define.amd&&define("jquery",[],function(){
return n
});
var Id=b.jQuery,Jd=b.$;
return n.noConflict=function(d){
return b.$===n&&(b.$=Jd),d&&b.jQuery===n&&(b.jQuery=Id),n
},d||(b.jQuery=b.$=n),n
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
for(var d=window.location.search.substring(1).split("&"),e=0;
e<d.length;
e++){
var f=d[e].split("=");
if(decodeURIComponent(f[0])==b)return decodeURIComponent(f[1])
}
}this.jukebox={

};

jukebox.Player=function(b,d){
this.id=++jukebox.__jukeboxId;
this.origin=d||null;
this.settings={

};
for(var e in this.defaults)this.settings[e]=this.defaults[e];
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
var b=this,d=this.settings,e={

},f;
jukebox.Manager&&void 0!==jukebox.Manager.features&&(e=jukebox.Manager.features);
if(!0===e.html5audio){
this.context=new Audio;
this.context.src=this.resource;
if(null===this.origin){
var g=function(d){
b.__addToManager(d)
};

this.context.addEventListener("canplaythrough",g,!0);
window.setTimeout(function(){
b.context.removeEventListener("canplaythrough",g,!0);
g("timeout")
},d.timeout)
}this.context.autobuffer=!0;
this.context.preload=!0;
for(f in this.HTML5API)this[f]=this.HTML5API[f];
1<e.channels?!0===d.autoplay?this.context.autoplay=!0:void 0!==d.spritemap[d.autoplay]&&this.play(d.autoplay):1===e.channels&&void 0!==d.spritemap[d.autoplay]&&(this.backgroundMusic=d.spritemap[d.autoplay],this.backgroundMusic.started=Date.now?
Date.now():+new Date,this.play(d.autoplay));
1==e.channels&&!0!==d.canPlayBackground&&(window.addEventListener("pagehide",function(){
null!==b.isPlaying&&(b.pause(),b.__wasAutoPaused=!0)
}),window.addEventListener("pageshow",function(){
b.__wasAutoPaused&&(b.resume(),delete b._wasAutoPaused)
}))
}else if(!0===e.flashaudio){
for(f in this.FLASHAPI)this[f]=this.FLASHAPI[f];
e=["id=jukebox-flashstream-"+this.id,"autoplay="+d.autoplay,"file="+window.encodeURIComponent(this.resource)];
this.__initFlashContext(e);

!0===d.autoplay?this.play(0):d.spritemap[d.autoplay]&&this.play(d.autoplay)
}else throw"Your Browser does not support Flash Audio or HTML5 Audio.";

},__initFlashContext:function(b){
var d,e=this.settings.flashMediaElement,f,g={
flashvars:b.join("&"),quality:"high",bgcolor:"#000000",wmode:"transparent",allowscriptaccess:"always",allowfullscreen:"true"
};
if(navigator.userAgent.match(/MSIE/)){
d=document.createElement("div");
document.getElementsByTagName("body")[0].appendChild(d);
var j=document.createElement("object");

j.id="jukebox-flashstream-"+this.id;
j.setAttribute("type","application/x-shockwave-flash");
j.setAttribute("classid","clsid:d27cdb6e-ae6d-11cf-96b8-444553540000");
j.setAttribute("width","0");
j.setAttribute("height","0");
g.movie=e+"?x="+(Date.now?Date.now():+new Date);
g.flashvars=b.join("&amp;
");
for(f in g)b=document.createElement("param"),b.setAttribute("name",f),b.setAttribute("value",g[f]),j.appendChild(b);
d.outerHTML=j.outerHTML;
this.context=document.getElementById("jukebox-flashstream-"+this.id)
}else{
d=
document.createElement("embed");
d.id="jukebox-flashstream-"+this.id;
d.setAttribute("type","application/x-shockwave-flash");
d.setAttribute("width","100");
d.setAttribute("height","100");
g.play=!1;
g.loop=!1;
g.src=e+"?x="+(Date.now?Date.now():+new Date);
for(f in g)d.setAttribute(f,g[f]);
document.getElementsByTagName("body")[0].appendChild(d);
this.context=d
}
},backgroundHackForiOS:function(){
if(void 0!==this.backgroundMusic){
var b=Date.now?Date.now():+new Date;
void 0===this.backgroundMusic.started?(this.backgroundMusic.started=
b,this.setCurrentTime(this.backgroundMusic.start)):(this.backgroundMusic.lastPointer=(b-this.backgroundMusic.started)/1E3%(this.backgroundMusic.end-this.backgroundMusic.start)+this.backgroundMusic.start,this.play(this.backgroundMusic.lastPointer))
}
},play:function(b,d){
if(null!==this.isPlaying&&!0!==d)void 0!==jukebox.Manager&&jukebox.Manager.addToQueue(b,this.id);
else{
var e=this.settings.spritemap,f;
if(void 0!==e[b])f=e[b].start;
else if("number"===typeof b){
f=b;
for(var g in e)if(f>=e[g].start&&f<=
e[g].end){
b=g;
break
}
}void 0!==f&&"[object Object]"===Object.prototype.toString.call(e[b])&&(this.isPlaying=this.settings.spritemap[b],this.context.play&&this.context.play(),this.wasReady=this.setCurrentTime(f))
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
}catch(d){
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
for(var d in this.defaults)this.settings[d]=this.defaults[d];
if("[object Object]"===Object.prototype.toString.call(b))for(var e in b)this.settings[e]=b[e];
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
for(var d=[{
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
e,f,g=0,j=d.length;
g<j;
g++)if(f=d[g].e,d[g].m.length&&"object"===typeof d[g].m)for(var m=0,p=d[g].m.length;
m<p;
m++)if(e=d[g].m[m],""!==b.canPlayType(e)){
this.codecs[f]=e;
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
}catch(l){

}!0===this.settings.useFlash&&(this.features.flashaudio=!0);
!0===this.features.flashaudio&&!this.features.html5audio&&(this.codecs.mp3="audio/mp3",this.codecs.mpga="audio/mpeg",this.codecs.mp4="audio/mp4",this.codecs.m4a="audio/mp4",this.codecs["3gp"]="audio/3gpp",this.codecs.amr="audio/amr",
this.features.volume=!0,this.features.channels=1)
},__getPlayerById:function(b){
return this.__players&&void 0!==this.__players[b]?this.__players[b]:null
},__getClone:function(b,d){
for(var e in this.__clones){
var f=this.__clones[e];
if(null===f.isPlaying&&f.origin===b)return f
}if("[object Object]"===Object.prototype.toString.call(d)){
e={

};
for(var g in d)e[g]=d[g];
e.autoplay=!1;
g=new jukebox.Player(e,b);
g.isClone=!0;
g.wasReady=!1;
return this.__clones[g.id]=g
}return null
},loop:function(){
if(0!==this.__playersLength)if(this.__queue.length&&
this.__playersLength<this.features.channels){
var b=this.__queue[0],d=this.__getPlayerById(b.origin);
if(null!==d){
var e=this.__getClone(b.origin,d.settings);
null!==e&&(!0===this.features.volume&&(d=this.__players[b.origin])&&e.setVolume(d.getVolume()),this.add(e),e.play(b.pointer,!0))
}this.__queue.splice(0,1)
}else for(e in this.__queue.length&&1===this.features.channels&&(b=this.__queue[0],d=this.__getPlayerById(b.origin),null!==d&&d.play(b.pointer,!0),this.__queue.splice(0,1)),this.__players)b=this.__players[e],
d=b.getCurrentTime()||0,b.isPlaying&&!1===b.wasReady?b.wasReady=b.setCurrentTime(b.isPlaying.start):b.isPlaying&&!0===b.wasReady?d>b.isPlaying.end&&(!0===b.isPlaying.loop?b.play(b.isPlaying.start,!0):b.stop()):b.isClone&&null===b.isPlaying?this.remove(b):void 0!==b.backgroundMusic&&null===b.isPlaying&&d>b.backgroundMusic.end&&b.backgroundHackForiOS()
},getPlayableResource:function(b){
"[object Array]"!==Object.prototype.toString.call(b)&&(b=[b]);
for(var d=0,e=b.length;
d<e;
d++){
var f=b[d],g=f.match(/\.([^\.]*)$/)[1];

if(g&&this.codecs[g])return f
}return null
},add:function(b){
return b instanceof jukebox.Player&&void 0===this.__players[b.id]?(this.__playersLength++,this.__players[b.id]=b,!0):!1
},remove:function(b){
return b instanceof jukebox.Player&&void 0!==this.__players[b.id]?(this.__playersLength--,delete this.__players[b.id],!0):!1
},addToQueue:function(b,d){
return("string"===typeof b||"number"===typeof b)&&void 0!==this.__players[d]?(this.__queue.push({
pointer:b,origin:d
}),!0):!1
}
};

(function(){
var b=function(){
this.init()
};
b.prototype={
init:function(){
var b=this||d;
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
var e=this||d;
b=parseFloat(b);
e.ctx||p();
if("undefined"!==typeof b&&0<=b&&1>=b){
e._volume=b;
if(e._muted)return e;

e.usingWebAudio&&e.masterGain.gain.setValueAtTime(b,d.ctx.currentTime);
for(var f=0;
f<e._howls.length;
f++)if(!e._howls[f]._webAudio)for(var g=e._howls[f]._getSoundIds(),j=0;
j<g.length;
j++){
var m=e._howls[f]._soundById(g[j]);
m&&m._node&&(m._node.volume=m._volume*b)
}return e
}return e._volume
},mute:function(b){
var e=this||d;
e.ctx||p();
e._muted=b;
e.usingWebAudio&&e.masterGain.gain.setValueAtTime(b?0:e._volume,d.ctx.currentTime);
for(var f=0;
f<e._howls.length;
f++)if(!e._howls[f]._webAudio)for(var g=e._howls[f]._getSoundIds(),
j=0;
j<g.length;
j++){
var m=e._howls[f]._soundById(g[j]);
m&&m._node&&(m._node.muted=b?!0:m._muted)
}return e
},unload:function(){
for(var b=this||d,e=b._howls.length-1;
0<=e;
e--)b._howls[e].unload();
b.usingWebAudio&&b.ctx&&"undefined"!==typeof b.ctx.close&&(b.ctx.close(),b.ctx=null,p());
return b
},codecs:function(b){
return(this||d)._codecs[b.replace(/^x-/,"")]
},_setup:function(){
var b=this||d;
b.state=b.ctx?b.ctx.state||"running":"running";
b._autoSuspend();
if(!b.usingWebAudio)if("undefined"!==typeof Audio)try{
var e=
new Audio;
"undefined"===typeof e.oncanplaythrough&&(b._canPlayEvent="canplay")
}catch(f){
b.noAudio=!0
}else b.noAudio=!0;
try{
e=new Audio,e.muted&&(b.noAudio=!0)
}catch(g){

}b.noAudio||b._setupCodecs();
return b
},_setupCodecs:function(){
var b=this||d,e=null;
try{
e="undefined"!==typeof Audio?new Audio:null
}catch(f){
return b
}if(!e||"function"!==typeof e.canPlayType)return b;
var g=e.canPlayType("audio/mpeg;
").replace(/^no$/,""),j=b._navigator&&b._navigator.userAgent.match(/OPR\/([0-6].)/g),j=j&&33>parseInt(j[0].split("/")[1],
10);
b._codecs={
mp3:!(j||!g&&!e.canPlayType("audio/mp3;
").replace(/^no$/,"")),mpeg:!!g,opus:!!e.canPlayType('audio/ogg;
 codecs="opus"').replace(/^no$/,""),ogg:!!e.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),oga:!!e.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),wav:!!e.canPlayType('audio/wav;
 codecs="1"').replace(/^no$/,""),aac:!!e.canPlayType("audio/aac;
").replace(/^no$/,""),caf:!!e.canPlayType("audio/x-caf;
").replace(/^no$/,""),m4a:!!(e.canPlayType("audio/x-m4a;
")||
e.canPlayType("audio/m4a;
")||e.canPlayType("audio/aac;
")).replace(/^no$/,""),mp4:!!(e.canPlayType("audio/x-mp4;
")||e.canPlayType("audio/mp4;
")||e.canPlayType("audio/aac;
")).replace(/^no$/,""),weba:!!e.canPlayType('audio/webm;
 codecs="vorbis"').replace(/^no$/,""),webm:!!e.canPlayType('audio/webm;
 codecs="vorbis"').replace(/^no$/,""),dolby:!!e.canPlayType('audio/mp4;
 codecs="ec-3"').replace(/^no$/,""),flac:!!(e.canPlayType("audio/x-flac;
")||e.canPlayType("audio/flac;
")).replace(/^no$/,"")
};
return b
},
_enableMobileAudio:function(){
var b=this||d,e=/iPhone|iPad|iPod|Android|BlackBerry|BB10|Silk|Mobi/i.test(b._navigator&&b._navigator.userAgent),f=!!("ontouchend"in window||b._navigator&&0<b._navigator.maxTouchPoints||b._navigator&&0<b._navigator.msMaxTouchPoints);
if(!b._mobileEnabled&&b.ctx&&(e||f)){
b._mobileEnabled=!1;
!b._mobileUnloaded&&44100!==b.ctx.sampleRate&&(b._mobileUnloaded=!0,b.unload());
b._scratchBuffer=b.ctx.createBuffer(1,1,22050);
var g=function(){
d._autoResume();
var e=b.ctx.createBufferSource();

e.buffer=b._scratchBuffer;
e.connect(b.ctx.destination);
"undefined"===typeof e.start?e.noteOn(0):e.start(0);
"function"===typeof b.ctx.resume&&b.ctx.resume();
e.onended=function(){
e.disconnect(0);
b._mobileEnabled=!0;
b.mobileAutoEnable=!1;
document.removeEventListener("touchstart",g,!0);
document.removeEventListener("touchend",g,!0)
}
};
document.addEventListener("touchstart",g,!0);
document.addEventListener("touchend",g,!0);
return b
}
},_autoSuspend:function(){
var b=this;
if(b.autoSuspend&&b.ctx&&"undefined"!==
typeof b.ctx.suspend&&d.usingWebAudio){
for(var e=0;
e<b._howls.length;
e++)if(b._howls[e]._webAudio)for(var f=0;
f<b._howls[e]._sounds.length;
f++)if(!b._howls[e]._sounds[f]._paused)return b;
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
if(b.ctx&&"undefined"!==typeof b.ctx.resume&&d.usingWebAudio)return"running"===b.state&&b._suspendTimer?(clearTimeout(b._suspendTimer),b._suspendTimer=null):"suspended"===b.state?(b.ctx.resume().then(function(){
b.state="running";
for(var d=0;
d<b._howls.length;
d++)b._howls[d]._emit("resume")
}),b._suspendTimer&&(clearTimeout(b._suspendTimer),b._suspendTimer=null)):"suspending"===b.state&&(b._resumeAfterSuspend=!0),b
}
};
var d=new b,e=function(b){
!b.src||0===b.src.length?console.error("An array of source files must be passed with any new Howl."):
this.init(b)
};
e.prototype={
init:function(b){
var e=this;
d.ctx||p();
e._autoplay=b.autoplay||!1;
e._format="string"!==typeof b.format?b.format:[b.format];
e._html5=b.html5||!1;
e._muted=b.mute||!1;
e._loop=b.loop||!1;
e._pool=b.pool||5;
e._preload="boolean"===typeof b.preload?b.preload:!0;
e._rate=b.rate||1;
e._sprite=b.sprite||{

};
e._src="string"!==typeof b.src?b.src:[b.src];
e._volume=void 0!==b.volume?b.volume:1;
e._xhrWithCredentials=b.xhrWithCredentials||!1;
e._duration=0;
e._state="unloaded";
e._sounds=[];
e._endTimers=
{

};
e._queue=[];
e._playLock=!1;
e._onend=b.onend?[{
fn:b.onend
}]:[];
e._onfade=b.onfade?[{
fn:b.onfade
}]:[];
e._onload=b.onload?[{
fn:b.onload
}]:[];
e._onloaderror=b.onloaderror?[{
fn:b.onloaderror
}]:[];
e._onplayerror=b.onplayerror?[{
fn:b.onplayerror
}]:[];
e._onpause=b.onpause?[{
fn:b.onpause
}]:[];
e._onplay=b.onplay?[{
fn:b.onplay
}]:[];
e._onstop=b.onstop?[{
fn:b.onstop
}]:[];
e._onmute=b.onmute?[{
fn:b.onmute
}]:[];
e._onvolume=b.onvolume?[{
fn:b.onvolume
}]:[];
e._onrate=b.onrate?[{
fn:b.onrate
}]:[];
e._onseek=b.onseek?
[{
fn:b.onseek
}]:[];
e._onresume=[];
e._webAudio=d.usingWebAudio&&!e._html5;
"undefined"!==typeof d.ctx&&d.ctx&&d.mobileAutoEnable&&d._enableMobileAudio();
d._howls.push(e);
e._autoplay&&e._queue.push({
event:"play",action:function(){
e.play()
}
});
e._preload&&e.load();
return e
},load:function(){
var b=null;
if(d.noAudio)this._emit("loaderror",null,"No audio support.");
else{
"string"===typeof this._src&&(this._src=[this._src]);
for(var e=0;
e<this._src.length;
e++){
var r,p;
if(this._format&&this._format[e])r=this._format[e];

else{
p=this._src[e];
if("string"!==typeof p){
this._emit("loaderror",null,"Non-string found in selected audio sources - ignoring.");
continue
}(r=/^data:audio\/([^;
,]+);
/i.exec(p))||(r=/\.([^.]+)$/.exec(p.split("?",1)[0]));
r&&(r=r[1].toLowerCase())
}r||console.warn('No file extension was found. Consider using the "format" property or specify an extension.');
if(r&&d.codecs(r)){
b=this._src[e];
break
}
}if(b){
this._src=b;
this._state="loading";
"https:"===window.location.protocol&&"http:"===b.slice(0,5)&&(this._html5=
!0,this._webAudio=!1);
new f(this);
if(this._webAudio){
var t=this,x=t._src;
if(g[x])t._duration=g[x].duration,m(t);
else if(/^data:[^;
]+;
base64,/.test(x)){
b=atob(x.split(",")[1]);
e=new Uint8Array(b.length);
for(r=0;
r<b.length;
++r)e[r]=b.charCodeAt(r);
j(e.buffer,t)
}else{
var u=new XMLHttpRequest;
u.open("GET",x,!0);
u.withCredentials=t._xhrWithCredentials;
u.responseType="arraybuffer";
u.onload=function(){
var b=(u.status+"")[0];
"0"!==b&&"2"!==b&&"3"!==b?t._emit("loaderror",null,"Failed loading audio file with status: "+
u.status+"."):j(u.response,t)
};
u.onerror=function(){
t._webAudio&&(t._html5=!0,t._webAudio=!1,t._sounds=[],delete g[x],t.load())
};
try{
u.send()
}catch(y){
u.onerror()
}
}
}return this
}this._emit("loaderror",null,"No codec support for selected audio sources.")
}
},play:function(b,e){
var f=this,g=null;
if("number"===typeof b)g=b,b=null;
else{
if("string"===typeof b&&"loaded"===f._state&&!f._sprite[b])return null;
if("undefined"===typeof b){
b="__default";
for(var j=0,m=0;
m<f._sounds.length;
m++)f._sounds[m]._paused&&
!f._sounds[m]._ended&&(j++,g=f._sounds[m]._id);
1===j?b=null:g=null
}
}var p=g?f._soundById(g):f._inactiveSound();
if(!p)return null;
g&&!b&&(b=p._sprite||"__default");
if("loaded"!==f._state){
p._sprite=b;
p._ended=!1;
var y=p._id;
f._queue.push({
event:"play",action:function(){
f.play(y)
}
});
return y
}if(g&&!p._paused)return e||f._loadQueue("play"),p._id;
f._webAudio&&d._autoResume();
var A=Math.max(0,0<p._seek?p._seek:f._sprite[b][0]/1E3),G=Math.max(0,(f._sprite[b][0]+f._sprite[b][1])/1E3-A),O=1E3*G/Math.abs(p._rate);

p._paused=!1;
p._ended=!1;
p._sprite=b;
p._seek=A;
p._start=f._sprite[b][0]/1E3;
p._stop=(f._sprite[b][0]+f._sprite[b][1])/1E3;
p._loop=!(!p._loop&&!f._sprite[b][2]);
var C=p._node;
if(f._webAudio)g=function(){
f._refreshBuffer(p);
C.gain.setValueAtTime(p._muted||f._muted?0:p._volume,d.ctx.currentTime);
p._playStart=d.ctx.currentTime;
"undefined"===typeof C.bufferSource.start?p._loop?C.bufferSource.noteGrainOn(0,A,86400):C.bufferSource.noteGrainOn(0,A,G):p._loop?C.bufferSource.start(0,A,86400):C.bufferSource.start(0,
A,G);
Infinity!==O&&(f._endTimers[p._id]=setTimeout(f._ended.bind(f,p),O));
e||setTimeout(function(){
f._emit("play",p._id)
},0)
},"running"===d.state?g():(f.once("resume",g),f._clearTimer(p._id));
else{
var Ma=function(){
C.currentTime=A;
C.muted=p._muted||f._muted||d._muted||C.muted;
C.volume=p._volume*d.volume();
C.playbackRate=p._rate;
try{
var g=C.play();
if("undefined"!==typeof Promise&&g instanceof Promise){
f._playLock=!0;
var j=function(){
f._playLock=!1;
e||f._emit("play",p._id)
};
g.then(j,j)
}else e||f._emit("play",
p._id);
C.playbackRate=p._rate;
C.paused?f._emit("playerror",p._id,"Playback was unable to start. This is most commonly an issue on mobile devices where playback was not within a user interaction."):"__default"!==b||p._loop?f._endTimers[p._id]=setTimeout(f._ended.bind(f,p),O):(f._endTimers[p._id]=function(){
f._ended(p);
C.removeEventListener("ended",f._endTimers[p._id],!1)
},C.addEventListener("ended",f._endTimers[p._id],!1))
}catch(m){
f._emit("playerror",p._id,m)
}
},g=window&&window.ejecta||!C.readyState&&
d._navigator.isCocoonJS;
if(3<=C.readyState||g)Ma();
else{
var Da=function(){
Ma();
C.removeEventListener(d._canPlayEvent,Da,!1)
};
C.addEventListener(d._canPlayEvent,Da,!1);
f._clearTimer(p._id)
}
}return p._id
},pause:function(b,d){
var e=this;
if("loaded"!==e._state||e._playLock)return e._queue.push({
event:"pause",action:function(){
e.pause(b)
}
}),e;
for(var f=e._getSoundIds(b),g=0;
g<f.length;
g++){
e._clearTimer(f[g]);
var j=e._soundById(f[g]);
if(j&&!j._paused&&(j._seek=e.seek(f[g]),j._rateSeek=0,j._paused=!0,e._stopFade(f[g]),
j._node))if(e._webAudio){
if(!j._node.bufferSource)continue;
"undefined"===typeof j._node.bufferSource.stop?j._node.bufferSource.noteOff(0):j._node.bufferSource.stop(0);
e._cleanBuffer(j._node)
}else(!isNaN(j._node.duration)||Infinity===j._node.duration)&&j._node.pause();
d||e._emit("pause",j?j._id:null)
}return e
},stop:function(b,d){
var e=this;
if("loaded"!==e._state)return e._queue.push({
event:"stop",action:function(){
e.stop(b)
}
}),e;
for(var f=e._getSoundIds(b),g=0;
g<f.length;
g++){
e._clearTimer(f[g]);
var j=
e._soundById(f[g]);
if(j){
j._seek=j._start||0;
j._rateSeek=0;
j._paused=!0;
j._ended=!0;
e._stopFade(f[g]);
if(j._node)if(e._webAudio)j._node.bufferSource&&("undefined"===typeof j._node.bufferSource.stop?j._node.bufferSource.noteOff(0):j._node.bufferSource.stop(0),e._cleanBuffer(j._node));
else if(!isNaN(j._node.duration)||Infinity===j._node.duration)j._node.currentTime=j._start||0,j._node.pause();
d||e._emit("stop",j._id)
}
}return e
},mute:function(b,e){
var f=this;
if("loaded"!==f._state)return f._queue.push({
event:"mute",
action:function(){
f.mute(b,e)
}
}),f;
if("undefined"===typeof e)if("boolean"===typeof b)f._muted=b;
else return f._muted;
for(var g=f._getSoundIds(e),j=0;
j<g.length;
j++){
var m=f._soundById(g[j]);
m&&(m._muted=b,m._interval&&f._stopFade(m._id),f._webAudio&&m._node?m._node.gain.setValueAtTime(b?0:m._volume,d.ctx.currentTime):m._node&&(m._node.muted=d._muted?!0:b),f._emit("mute",m._id))
}return f
},volume:function(){
var b=this,e=arguments,f,g;
if(0===e.length)return b._volume;
1===e.length||2===e.length&&"undefined"===
typeof e[1]?0<=b._getSoundIds().indexOf(e[0])?g=parseInt(e[0],10):f=parseFloat(e[0]):2<=e.length&&(f=parseFloat(e[0]),g=parseInt(e[1],10));
var j;
if("undefined"!==typeof f&&0<=f&&1>=f){
if("loaded"!==b._state)return b._queue.push({
event:"volume",action:function(){
b.volume.apply(b,e)
}
}),b;
"undefined"===typeof g&&(b._volume=f);
g=b._getSoundIds(g);
for(var m=0;
m<g.length;
m++)if(j=b._soundById(g[m]))j._volume=f,e[2]||b._stopFade(g[m]),b._webAudio&&j._node&&!j._muted?j._node.gain.setValueAtTime(f,d.ctx.currentTime):
j._node&&!j._muted&&(j._node.volume=f*d.volume()),b._emit("volume",j._id)
}else return(j=g?b._soundById(g):b._sounds[0])?j._volume:0;
return b
},fade:function(b,e,f,g){
var j=this;
if("loaded"!==j._state)return j._queue.push({
event:"fade",action:function(){
j.fade(b,e,f,g)
}
}),j;
j.volume(b,g);
for(var m=j._getSoundIds(g),p=0;
p<m.length;
p++){
var y=j._soundById(m[p]);
if(y){
g||j._stopFade(m[p]);
if(j._webAudio&&!y._muted){
var A=d.ctx.currentTime,G=A+f/1E3;
y._volume=b;
y._node.gain.setValueAtTime(b,A);
y._node.gain.linearRampToValueAtTime(e,
G)
}j._startFadeInterval(y,b,e,f,m[p],"undefined"===typeof g)
}
}return j
},_startFadeInterval:function(b,d,e,f,g,j){
var m=this,p=d,A=e-d;
g=Math.abs(A/0.01);
g=Math.max(4,0<g?f/g:f);
var G=Date.now();
b._fadeTo=e;
b._interval=setInterval(function(){
var g=(Date.now()-G)/f;
G=Date.now();
p+=A*g;
p=Math.max(0,p);
p=Math.min(1,p);
p=Math.round(100*p)/100;
m._webAudio?b._volume=p:m.volume(p,b._id,!0);
j&&(m._volume=p);
if(e<d&&p<=e||e>d&&p>=e)clearInterval(b._interval),b._interval=null,b._fadeTo=null,m.volume(e,b._id),
m._emit("fade",b._id)
},g)
},_stopFade:function(b){
var e=this._soundById(b);
e&&e._interval&&(this._webAudio&&e._node.gain.cancelScheduledValues(d.ctx.currentTime),clearInterval(e._interval),e._interval=null,this.volume(e._fadeTo,b),e._fadeTo=null,this._emit("fade",b));
return this
},loop:function(){
var b=arguments,d,e;
if(0===b.length)return this._loop;
if(1===b.length)if("boolean"===typeof b[0])this._loop=d=b[0];
else return(b=this._soundById(parseInt(b[0],10)))?b._loop:!1;
else 2===b.length&&(d=b[0],e=
parseInt(b[1],10));
e=this._getSoundIds(e);
for(var f=0;
f<e.length;
f++)if(b=this._soundById(e[f]))if(b._loop=d,this._webAudio&&b._node&&b._node.bufferSource&&(b._node.bufferSource.loop=d))b._node.bufferSource.loopStart=b._start||0,b._node.bufferSource.loopEnd=b._stop;
return this
},rate:function(){
var b=this,e=arguments,f,g;
0===e.length?g=b._sounds[0]._id:1===e.length?0<=b._getSoundIds().indexOf(e[0])?g=parseInt(e[0],10):f=parseFloat(e[0]):2===e.length&&(f=parseFloat(e[0]),g=parseInt(e[1],10));
var j;

if("number"===typeof f){
if("loaded"!==b._state)return b._queue.push({
event:"rate",action:function(){
b.rate.apply(b,e)
}
}),b;
"undefined"===typeof g&&(b._rate=f);
g=b._getSoundIds(g);
for(var m=0;
m<g.length;
m++)if(j=b._soundById(g[m])){
j._rateSeek=b.seek(g[m]);
j._playStart=b._webAudio?d.ctx.currentTime:j._playStart;
j._rate=f;
b._webAudio&&j._node&&j._node.bufferSource?j._node.bufferSource.playbackRate.setValueAtTime(f,d.ctx.currentTime):j._node&&(j._node.playbackRate=f);
var p=b.seek(g[m]),p=1E3*((b._sprite[j._sprite][0]+
b._sprite[j._sprite][1])/1E3-p)/Math.abs(j._rate);
if(b._endTimers[g[m]]||!j._paused)b._clearTimer(g[m]),b._endTimers[g[m]]=setTimeout(b._ended.bind(b,j),p);
b._emit("rate",j._id)
}
}else return(j=b._soundById(g))?j._rate:b._rate;
return b
},seek:function(){
var b=this,e=arguments,f,g;
0===e.length?g=b._sounds[0]._id:1===e.length?0<=b._getSoundIds().indexOf(e[0])?g=parseInt(e[0],10):b._sounds.length&&(g=b._sounds[0]._id,f=parseFloat(e[0])):2===e.length&&(f=parseFloat(e[0]),g=parseInt(e[1],10));
if("undefined"===
typeof g)return b;
if("loaded"!==b._state)return b._queue.push({
event:"seek",action:function(){
b.seek.apply(b,e)
}
}),b;
var j=b._soundById(g);
if(j)if("number"===typeof f&&0<=f){
var m=b.playing(g);
m&&b.pause(g,!0);
j._seek=f;
j._ended=!1;
b._clearTimer(g);
m&&b.play(g,!0);
!b._webAudio&&j._node&&(j._node.currentTime=f);
if(m&&!b._webAudio){
var p=function(){
b._playLock?setTimeout(p,0):b._emit("seek",g)
};
setTimeout(p,0)
}else b._emit("seek",g)
}else return b._webAudio?(f=b.playing(g)?d.ctx.currentTime-j._playStart:
0,j._seek+((j._rateSeek?j._rateSeek-j._seek:0)+f*Math.abs(j._rate))):j._node.currentTime;
return b
},playing:function(b){
if("number"===typeof b)return(b=this._soundById(b))?!b._paused:!1;
for(b=0;
b<this._sounds.length;
b++)if(!this._sounds[b]._paused)return!0;
return!1
},duration:function(b){
var d=this._duration;
(b=this._soundById(b))&&(d=this._sprite[b._sprite][1]/1E3);
return d
},state:function(){
return this._state
},unload:function(){
for(var b=this._sounds,e=0;
e<b.length;
e++){
b[e]._paused||this.stop(b[e]._id);

this._webAudio||(/MSIE |Trident\//.test(d._navigator&&d._navigator.userAgent)||(b[e]._node.src="data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA"),b[e]._node.removeEventListener("error",b[e]._errorFn,!1),b[e]._node.removeEventListener(d._canPlayEvent,b[e]._loadFn,!1));
delete b[e]._node;
this._clearTimer(b[e]._id);
var f=d._howls.indexOf(this);
0<=f&&d._howls.splice(f,1)
}b=!0;
for(e=0;
e<d._howls.length;
e++)if(d._howls[e]._src===this._src){
b=!1;
break
}g&&b&&delete g[this._src];

d.noAudio=!1;
this._state="unloaded";
this._sounds=[];
return null
},on:function(b,d,e,f){
b=this["_on"+b];
"function"===typeof d&&b.push(f?{
id:e,fn:d,once:f
}:{
id:e,fn:d
});
return this
},off:function(b,d,e){
var f=this["_on"+b],g=0;
"number"===typeof d&&(e=d,d=null);
if(d||e)for(g=0;
g<f.length;
g++){
if(b=e===f[g].id,d===f[g].fn&&b||!d&&b){
f.splice(g,1);
break
}
}else if(b)this["_on"+b]=[];
else{
d=Object.keys(this);
for(g=0;
g<d.length;
g++)0===d[g].indexOf("_on")&&Array.isArray(this[d[g]])&&(this[d[g]]=[])
}return this
},
once:function(b,d,e){
this.on(b,d,e,1);
return this
},_emit:function(b,d,e){
for(var f=this["_on"+b],g=f.length-1;
0<=g;
g--)if(!f[g].id||f[g].id===d||"load"===b)setTimeout(function(b){
b.call(this,d,e)
}.bind(this,f[g].fn),0),f[g].once&&this.off(b,f[g].fn,f[g].id);
this._loadQueue(b);
return this
},_loadQueue:function(b){
if(0<this._queue.length){
var d=this._queue[0];
d.event===b&&(this._queue.shift(),this._loadQueue());
b||d.action()
}return this
},_ended:function(b){
var e=b._sprite;
if(!this._webAudio&&b._node&&
!b._node.paused&&!b._node.ended&&b._node.currentTime<b._stop)return setTimeout(this._ended.bind(this,b),100),this;
e=!(!b._loop&&!this._sprite[e][2]);
this._emit("end",b._id);
!this._webAudio&&e&&this.stop(b._id,!0).play(b._id);
if(this._webAudio&&e){
this._emit("play",b._id);
b._seek=b._start||0;
b._rateSeek=0;
b._playStart=d.ctx.currentTime;
var f=1E3*(b._stop-b._start)/Math.abs(b._rate);
this._endTimers[b._id]=setTimeout(this._ended.bind(this,b),f)
}this._webAudio&&!e&&(b._paused=!0,b._ended=!0,b._seek=b._start||
0,b._rateSeek=0,this._clearTimer(b._id),this._cleanBuffer(b._node),d._autoSuspend());
!this._webAudio&&!e&&this.stop(b._id);
return this
},_clearTimer:function(b){
if(this._endTimers[b]){
if("function"!==typeof this._endTimers[b])clearTimeout(this._endTimers[b]);
else{
var d=this._soundById(b);
d&&d._node&&d._node.removeEventListener("ended",this._endTimers[b],!1)
}delete this._endTimers[b]
}return this
},_soundById:function(b){
for(var d=0;
d<this._sounds.length;
d++)if(b===this._sounds[d]._id)return this._sounds[d];

return null
},_inactiveSound:function(){
this._drain();
for(var b=0;
b<this._sounds.length;
b++)if(this._sounds[b]._ended)return this._sounds[b].reset();
return new f(this)
},_drain:function(){
var b=this._pool,d=0,e=0;
if(!(this._sounds.length<b)){
for(e=0;
e<this._sounds.length;
e++)this._sounds[e]._ended&&d++;
for(e=this._sounds.length-1;
0<=e&&!(d<=b);
e--)this._sounds[e]._ended&&(this._webAudio&&this._sounds[e]._node&&this._sounds[e]._node.disconnect(0),this._sounds.splice(e,1),d--)
}
},_getSoundIds:function(b){
if("undefined"===
typeof b){
b=[];
for(var d=0;
d<this._sounds.length;
d++)b.push(this._sounds[d]._id);
return b
}return[b]
},_refreshBuffer:function(b){
b._node.bufferSource=d.ctx.createBufferSource();
b._node.bufferSource.buffer=g[this._src];
b._panner?b._node.bufferSource.connect(b._panner):b._node.bufferSource.connect(b._node);
if(b._node.bufferSource.loop=b._loop)b._node.bufferSource.loopStart=b._start||0,b._node.bufferSource.loopEnd=b._stop;
b._node.bufferSource.playbackRate.setValueAtTime(b._rate,d.ctx.currentTime);
return this
},
_cleanBuffer:function(b){
if(d._scratchBuffer){
b.bufferSource.onended=null;
b.bufferSource.disconnect(0);
try{
b.bufferSource.buffer=d._scratchBuffer
}catch(e){

}
}b.bufferSource=null;
return this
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
this._sprite="__default";
this._id=++d._counter;
b._sounds.push(this);
this.create();
return this
},
create:function(){
var b=this._parent,e=d._muted||this._muted||this._parent._muted?0:this._volume;
b._webAudio?(this._node="undefined"===typeof d.ctx.createGain?d.ctx.createGainNode():d.ctx.createGain(),this._node.gain.setValueAtTime(e,d.ctx.currentTime),this._node.paused=!0,this._node.connect(d.masterGain)):(this._node=new Audio,this._errorFn=this._errorListener.bind(this),this._node.addEventListener("error",this._errorFn,!1),this._loadFn=this._loadListener.bind(this),this._node.addEventListener(d._canPlayEvent,
this._loadFn,!1),this._node.src=b._src,this._node.preload="auto",this._node.volume=e*d.volume(),this._node.load());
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
this._id=++d._counter;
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
this._node.removeEventListener(d._canPlayEvent,this._loadFn,!1)
}
};
var g={

},j=function(b,e){
d.ctx.decodeAudioData(b,function(b){
b&&0<e._sounds.length&&(g[e._src]=b,m(e,b))
},function(){
e._emit("loaderror",null,"Decoding audio data failed.")
})
},
m=function(b,d){
d&&!b._duration&&(b._duration=d.duration);
0===Object.keys(b._sprite).length&&(b._sprite={
__default:[0,1E3*b._duration]
});
"loaded"!==b._state&&(b._state="loaded",b._emit("load"),b._loadQueue())
},p=function(){
try{
"undefined"!==typeof AudioContext?d.ctx=new AudioContext:"undefined"!==typeof webkitAudioContext?d.ctx=new webkitAudioContext:d.usingWebAudio=!1
}catch(b){
d.usingWebAudio=!1
}var e=/iP(hone|od|ad)/.test(d._navigator&&d._navigator.platform),f=d._navigator&&d._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
f=f?parseInt(f[1],10):null;
if(e&&f&&9>f&&(e=/safari/.test(d._navigator&&d._navigator.userAgent.toLowerCase()),d._navigator&&d._navigator.standalone&&!e||d._navigator&&!d._navigator.standalone&&!e))d.usingWebAudio=!1;
d.usingWebAudio&&(d.masterGain="undefined"===typeof d.ctx.createGain?d.ctx.createGainNode():d.ctx.createGain(),d.masterGain.gain.setValueAtTime(d._muted?0:1,d.ctx.currentTime),d.masterGain.connect(d.ctx.destination));
d._setup()
};
"function"===typeof define&&define.amd&&define([],function(){
return{
Howler:d,
Howl:e
}
});
"undefined"!==typeof exports&&(exports.Howler=d,exports.Howl=e);
"undefined"!==typeof window?(window.HowlerGlobal=b,window.Howler=d,window.Howl=e,window.Sound=f):"undefined"!==typeof global&&(global.HowlerGlobal=b,global.Howler=d,global.Howl=e,global.Sound=f)
})();

(function(){
HowlerGlobal.prototype._pos=[0,0,0];
HowlerGlobal.prototype._orientation=[0,0,-1,0,1,0];
HowlerGlobal.prototype.stereo=function(b){
if(!this.ctx||!this.ctx.listener)return this;
for(var d=this._howls.length-1;
0<=d;
d--)this._howls[d].stereo(b);
return this
};
HowlerGlobal.prototype.pos=function(b,d,e){
if(!this.ctx||!this.ctx.listener)return this;
d="number"!==typeof d?this._pos[1]:d;
e="number"!==typeof e?this._pos[2]:e;
if("number"===typeof b)this._pos=[b,d,e],"undefined"!==typeof this.ctx.listener.positionX?
(this.ctx.listener.positionX.setTargetAtTime(this._pos[0],Howler.ctx.currentTime,0.1),this.ctx.listener.positionY.setTargetAtTime(this._pos[1],Howler.ctx.currentTime,0.1),this.ctx.listener.positionZ.setTargetAtTime(this._pos[2],Howler.ctx.currentTime,0.1)):this.ctx.listener.setPosition(this._pos[0],this._pos[1],this._pos[2]);
else return this._pos;
return this
};
HowlerGlobal.prototype.orientation=function(b,d,e,f,l,q){
if(!this.ctx||!this.ctx.listener)return this;
var r=this._orientation;
d="number"!==
typeof d?r[1]:d;
e="number"!==typeof e?r[2]:e;
f="number"!==typeof f?r[3]:f;
l="number"!==typeof l?r[4]:l;
q="number"!==typeof q?r[5]:q;
if("number"===typeof b)this._orientation=[b,d,e,f,l,q],"undefined"!==typeof this.ctx.listener.forwardX?(this.ctx.listener.forwardX.setTargetAtTime(b,Howler.ctx.currentTime,0.1),this.ctx.listener.forwardY.setTargetAtTime(d,Howler.ctx.currentTime,0.1),this.ctx.listener.forwardZ.setTargetAtTime(e,Howler.ctx.currentTime,0.1),this.ctx.listener.upX.setTargetAtTime(b,Howler.ctx.currentTime,
0.1),this.ctx.listener.upY.setTargetAtTime(d,Howler.ctx.currentTime,0.1),this.ctx.listener.upZ.setTargetAtTime(e,Howler.ctx.currentTime,0.1)):this.ctx.listener.setOrientation(b,d,e,f,l,q);
else return r;
return this
};
var b=Howl.prototype.init;
Howl.prototype.init=function(d){
this._orientation=d.orientation||[1,0,0];
this._stereo=d.stereo||null;
this._pos=d.pos||null;
this._pannerAttr={
coneInnerAngle:"undefined"!==typeof d.coneInnerAngle?d.coneInnerAngle:360,coneOuterAngle:"undefined"!==typeof d.coneOuterAngle?
d.coneOuterAngle:360,coneOuterGain:"undefined"!==typeof d.coneOuterGain?d.coneOuterGain:0,distanceModel:"undefined"!==typeof d.distanceModel?d.distanceModel:"inverse",maxDistance:"undefined"!==typeof d.maxDistance?d.maxDistance:1E4,panningModel:"undefined"!==typeof d.panningModel?d.panningModel:"HRTF",refDistance:"undefined"!==typeof d.refDistance?d.refDistance:1,rolloffFactor:"undefined"!==typeof d.rolloffFactor?d.rolloffFactor:1
};
this._onstereo=d.onstereo?[{
fn:d.onstereo
}]:[];
this._onpos=d.onpos?
[{
fn:d.onpos
}]:[];
this._onorientation=d.onorientation?[{
fn:d.onorientation
}]:[];
return b.call(this,d)
};
Howl.prototype.stereo=function(b,d){
var e=this;
if(!e._webAudio)return e;
if("loaded"!==e._state)return e._queue.push({
event:"stereo",action:function(){
e.stereo(b,d)
}
}),e;
var p="undefined"===typeof Howler.ctx.createStereoPanner?"spatial":"stereo";
if("undefined"===typeof d)if("number"===typeof b)e._stereo=b,e._pos=[b,0,0];
else return e._stereo;
for(var l=e._getSoundIds(d),q=0;
q<l.length;
q++){
var r=e._soundById(l[q]);

if(r)if("number"===typeof b)r._stereo=b,r._pos=[b,0,0],r._node&&(r._pannerAttr.panningModel="equalpower",(!r._panner||!r._panner.pan)&&f(r,p),"spatial"===p?(r._panner.positionX.setValueAtTime(b,Howler.ctx.currentTime),r._panner.positionY.setValueAtTime(0,Howler.ctx.currentTime),r._panner.positionZ.setValueAtTime(0,Howler.ctx.currentTime)):r._panner.pan.setValueAtTime(b,Howler.ctx.currentTime)),e._emit("stereo",r._id);
else return r._stereo
}return e
};
Howl.prototype.pos=function(b,d,e,p){
var l=this;

if(!l._webAudio)return l;
if("loaded"!==l._state)return l._queue.push({
event:"pos",action:function(){
l.pos(b,d,e,p)
}
}),l;
d="number"!==typeof d?0:d;
e="number"!==typeof e?-0.5:e;
if("undefined"===typeof p)if("number"===typeof b)l._pos=[b,d,e];
else return l._pos;
for(var q=l._getSoundIds(p),r=0;
r<q.length;
r++){
var s=l._soundById(q[r]);
if(s)if("number"===typeof b)s._pos=[b,d,e],s._node&&((!s._panner||s._panner.pan)&&f(s,"spatial"),s._panner.positionX.setValueAtTime(b,Howler.ctx.currentTime),s._panner.positionY.setValueAtTime(d,
Howler.ctx.currentTime),s._panner.positionZ.setValueAtTime(e,Howler.ctx.currentTime)),l._emit("pos",s._id);
else return s._pos
}return l
};
Howl.prototype.orientation=function(b,d,e,p){
var l=this;
if(!l._webAudio)return l;
if("loaded"!==l._state)return l._queue.push({
event:"orientation",action:function(){
l.orientation(b,d,e,p)
}
}),l;
d="number"!==typeof d?l._orientation[1]:d;
e="number"!==typeof e?l._orientation[2]:e;
if("undefined"===typeof p)if("number"===typeof b)l._orientation=[b,d,e];
else return l._orientation;

for(var q=l._getSoundIds(p),r=0;
r<q.length;
r++){
var s=l._soundById(q[r]);
if(s)if("number"===typeof b)s._orientation=[b,d,e],s._node&&(s._panner||(s._pos||(s._pos=l._pos||[0,0,-0.5]),f(s,"spatial")),s._panner.orientationX.setValueAtTime(b,Howler.ctx.currentTime),s._panner.orientationY.setValueAtTime(d,Howler.ctx.currentTime),s._panner.orientationZ.setValueAtTime(e,Howler.ctx.currentTime)),l._emit("orientation",s._id);
else return s._orientation
}return l
};
Howl.prototype.pannerAttr=function(){
var b=arguments,
d,e;
if(!this._webAudio)return this;
if(0===b.length)return this._pannerAttr;
if(1===b.length)if("object"===typeof b[0])d=b[0],"undefined"===typeof e&&(d.pannerAttr||(d.pannerAttr={
coneInnerAngle:d.coneInnerAngle,coneOuterAngle:d.coneOuterAngle,coneOuterGain:d.coneOuterGain,distanceModel:d.distanceModel,maxDistance:d.maxDistance,refDistance:d.refDistance,rolloffFactor:d.rolloffFactor,panningModel:d.panningModel
}),this._pannerAttr={
coneInnerAngle:"undefined"!==typeof d.pannerAttr.coneInnerAngle?d.pannerAttr.coneInnerAngle:
this._coneInnerAngle,coneOuterAngle:"undefined"!==typeof d.pannerAttr.coneOuterAngle?d.pannerAttr.coneOuterAngle:this._coneOuterAngle,coneOuterGain:"undefined"!==typeof d.pannerAttr.coneOuterGain?d.pannerAttr.coneOuterGain:this._coneOuterGain,distanceModel:"undefined"!==typeof d.pannerAttr.distanceModel?d.pannerAttr.distanceModel:this._distanceModel,maxDistance:"undefined"!==typeof d.pannerAttr.maxDistance?d.pannerAttr.maxDistance:this._maxDistance,refDistance:"undefined"!==typeof d.pannerAttr.refDistance?
d.pannerAttr.refDistance:this._refDistance,rolloffFactor:"undefined"!==typeof d.pannerAttr.rolloffFactor?d.pannerAttr.rolloffFactor:this._rolloffFactor,panningModel:"undefined"!==typeof d.pannerAttr.panningModel?d.pannerAttr.panningModel:this._panningModel
});
else return(b=this._soundById(parseInt(b[0],10)))?b._pannerAttr:this._pannerAttr;
else 2===b.length&&(d=b[0],e=parseInt(b[1],10));
e=this._getSoundIds(e);
for(var p=0;
p<e.length;
p++)if(b=this._soundById(e[p])){
var l=b._pannerAttr,l={
coneInnerAngle:"undefined"!==
typeof d.coneInnerAngle?d.coneInnerAngle:l.coneInnerAngle,coneOuterAngle:"undefined"!==typeof d.coneOuterAngle?d.coneOuterAngle:l.coneOuterAngle,coneOuterGain:"undefined"!==typeof d.coneOuterGain?d.coneOuterGain:l.coneOuterGain,distanceModel:"undefined"!==typeof d.distanceModel?d.distanceModel:l.distanceModel,maxDistance:"undefined"!==typeof d.maxDistance?d.maxDistance:l.maxDistance,refDistance:"undefined"!==typeof d.refDistance?d.refDistance:l.refDistance,rolloffFactor:"undefined"!==typeof d.rolloffFactor?
d.rolloffFactor:l.rolloffFactor,panningModel:"undefined"!==typeof d.panningModel?d.panningModel:l.panningModel
},q=b._panner;
q?(q.coneInnerAngle=l.coneInnerAngle,q.coneOuterAngle=l.coneOuterAngle,q.coneOuterGain=l.coneOuterGain,q.distanceModel=l.distanceModel,q.maxDistance=l.maxDistance,q.refDistance=l.refDistance,q.rolloffFactor=l.rolloffFactor,q.panningModel=l.panningModel):(b._pos||(b._pos=this._pos||[0,0,-0.5]),f(b,"spatial"))
}return this
};
var d=Sound.prototype.init;
Sound.prototype.init=function(){
var b=
this._parent;
this._orientation=b._orientation;
this._stereo=b._stereo;
this._pos=b._pos;
this._pannerAttr=b._pannerAttr;
d.call(this);
this._stereo?b.stereo(this._stereo):this._pos&&b.pos(this._pos[0],this._pos[1],this._pos[2],this._id)
};
var e=Sound.prototype.reset;
Sound.prototype.reset=function(){
var b=this._parent;
this._orientation=b._orientation;
this._pos=b._pos;
this._pannerAttr=b._pannerAttr;
return e.call(this)
};
var f=function(b,d){
"spatial"===(d||"spatial")?(b._panner=Howler.ctx.createPanner(),b._panner.coneInnerAngle=
b._pannerAttr.coneInnerAngle,b._panner.coneOuterAngle=b._pannerAttr.coneOuterAngle,b._panner.coneOuterGain=b._pannerAttr.coneOuterGain,b._panner.distanceModel=b._pannerAttr.distanceModel,b._panner.maxDistance=b._pannerAttr.maxDistance,b._panner.refDistance=b._pannerAttr.refDistance,b._panner.rolloffFactor=b._pannerAttr.rolloffFactor,b._panner.panningModel=b._pannerAttr.panningModel,b._panner.positionX.setValueAtTime(b._pos[0],Howler.ctx.currentTime),b._panner.positionY.setValueAtTime(b._pos[1],Howler.ctx.currentTime),
b._panner.positionZ.setValueAtTime(b._pos[2],Howler.ctx.currentTime),b._panner.orientationX.setValueAtTime(b._orientation[0],Howler.ctx.currentTime),b._panner.orientationY.setValueAtTime(b._orientation[1],Howler.ctx.currentTime),b._panner.orientationZ.setValueAtTime(b._orientation[2],Howler.ctx.currentTime)):(b._panner=Howler.ctx.createStereoPanner(),b._panner.pan.setValueAtTime(b._stereo,Howler.ctx.currentTime));
b._panner.connect(b._node);
b._paused||b._parent.pause(b._id,!0).play(b._id,!0)
}
})();

!function(b,d){
"object"==typeof exports&&"undefined"!=typeof module?d():"function"==typeof define&&define.amd?define(d):d()
}(0,function(){
function b(b){
var d=this.constructor;
return this.then(function(e){
return d.resolve(b()).then(function(){
return e
})
},function(e){
return d.resolve(b()).then(function(){
return d.reject(e)
})
})
}function d(){

}function e(b){
if(!(this instanceof e))throw new TypeError("Promises must be constructed via new");
if("function"!=typeof b)throw new TypeError("not a function");

this._state=0;
this._handled=!1;
this._value=void 0;
this._deferreds=[];
p(b,this)
}function f(b,d){
for(;
3===b._state;
)b=b._value;
0!==b._state?(b._handled=!0,e._immediateFn(function(){
var e=1===b._state?d.onFulfilled:d.onRejected;
if(null!==e){
var f;
try{
f=e(b._value)
}catch(l){
return void j(d.promise,l)
}g(d.promise,f)
}else(1===b._state?g:j)(d.promise,b._value)
})):b._deferreds.push(d)
}function g(b,d){
try{
if(d===b)throw new TypeError("A promise cannot be resolved with itself.");
if(d&&("object"==typeof d||
"function"==typeof d)){
var f=d.then;
if(d instanceof e)return b._state=3,b._value=d,void m(b);
if("function"==typeof f)return void p(function(){
f.apply(d,arguments)
},b)
}b._state=1;
b._value=d;
m(b)
}catch(g){
j(b,g)
}
}function j(b,d){
b._state=2;
b._value=d;
m(b)
}function m(b){
2===b._state&&0===b._deferreds.length&&e._immediateFn(function(){
b._handled||e._unhandledRejectionFn(b._value)
});
for(var d=0,g=b._deferreds.length;
g>d;
d++)f(b,b._deferreds[d]);
b._deferreds=null
}function p(b,d){
var e=!1;
try{
b(function(b){
e||
(e=!0,g(d,b))
},function(b){
e||(e=!0,j(d,b))
})
}catch(f){
e||(e=!0,j(d,f))
}
}var l=setTimeout;
e.prototype["catch"]=function(b){
return this.then(null,b)
};
e.prototype.then=function(b,e){
var g=new this.constructor(d);
return f(this,new function(b,d,e){
this.onFulfilled="function"==typeof b?b:null;
this.onRejected="function"==typeof d?d:null;
this.promise=e
}(b,e,g)),g
};
e.prototype["finally"]=b;
e.all=function(b){
return new e(function(d,e){
function f(b,l){
try{
if(l&&("object"==typeof l||"function"==typeof l)){
var m=
l.then;
if("function"==typeof m)return void m.call(l,function(d){
f(b,d)
},e)
}g[b]=l;
0==--j&&d(g)
}catch(p){
e(p)
}
}if(!b||"undefined"==typeof b.length)throw new TypeError("Promise.all accepts an array");
var g=Array.prototype.slice.call(b);
if(0===g.length)return d([]);
for(var j=g.length,l=0;
g.length>l;
l++)f(l,g[l])
})
};
e.resolve=function(b){
return b&&"object"==typeof b&&b.constructor===e?b:new e(function(d){
d(b)
})
};
e.reject=function(b){
return new e(function(d,e){
e(b)
})
};
e.race=function(b){
return new e(function(d,
e){
for(var f=0,g=b.length;
g>f;
f++)b[f].then(d,e)
})
};
e._immediateFn="function"==typeof setImmediate&&function(b){
setImmediate(b)
}||function(b){
l(b,0)
};
e._unhandledRejectionFn=function(b){
void 0!==console&&console&&console.warn("Possible Unhandled Promise Rejection:",b)
};
var q=function(){
if("undefined"!=typeof self)return self;
if("undefined"!=typeof window)return window;
if("undefined"!=typeof global)return global;
throw Error("unable to locate global object");

}();
"Promise"in q?q.Promise.prototype["finally"]||
(q.Promise.prototype["finally"]=b):q.Promise=e
});

(function(){
function b(b,d){
document.addEventListener?b.addEventListener("scroll",d,!1):b.attachEvent("scroll",d)
}function d(b){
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
}function e(b,d){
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
d+";
"
}function f(b){
var d=b.a.offsetWidth,e=d+100;
b.f.style.width=e+"px";
b.c.scrollLeft=e;
b.b.scrollLeft=b.b.scrollWidth+100;
return b.g!==d?(b.g=d,!0):!1
}function g(d,e){
function g(){
var b=j;
f(b)&&b.a.parentNode&&e(b.g)
}var j=d;
b(d.b,g);
b(d.c,g);
f(d)
}function j(b,d){
var e=d||{

};
this.family=b;
this.style=e.style||"normal";
this.weight=e.weight||"normal";
this.stretch=e.stretch||"normal"
}function m(){
null===t&&(t=!!document.fonts);
return t
}function p(){
if(null===s){
var b=document.createElement("div");

try{
b.style.font="condensed 100px sans-serif"
}catch(d){

}s=""!==b.style.font
}return s
}function l(b,d){
return[b.style,b.weight,p()?b.stretch:"","100px",d].join(" ")
}var q=null,r=null,s=null,t=null;
j.prototype.load=function(b,f){
var j=this,p=b||"BESbswy",s=0,t=f||3E3,C=(new Date).getTime();
return new Promise(function(b,f){
var x;
if(x=m())null===r&&(m()&&/Apple/.test(window.navigator.vendor)?(x=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/.exec(window.navigator.userAgent),r=!!x&&603>parseInt(x[1],
10)):r=!1),x=!r;
if(x){
x=new Promise(function(b,d){
function e(){
(new Date).getTime()-C>=t?d(Error(""+t+"ms timeout exceeded")):document.fonts.load(l(j,'"'+j.family+'"'),p).then(function(d){
1<=d.length?b():setTimeout(e,25)
},d)
}e()
});
var u=new Promise(function(b,d){
s=setTimeout(function(){
d(Error(""+t+"ms timeout exceeded"))
},t)
});
Promise.race([u,x]).then(function(){
clearTimeout(s);
b(j)
},f)
}else{
var Na=function(){
function m(){
var d;
if(d=-1!=U&&-1!=V||-1!=U&&-1!=W||-1!=V&&-1!=W)(d=U!=V&&U!=W&&V!=W)||
(null===q&&(d=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/.exec(window.navigator.userAgent),q=!!d&&(536>parseInt(d[1],10)||536===parseInt(d[1],10)&&11>=parseInt(d[2],10))),d=q&&(U==ta&&V==ta&&W==ta||U==P&&V==P&&W==P||U==na&&V==na&&W==na)),d=!d;
d&&(S.parentNode&&S.parentNode.removeChild(S),clearTimeout(s),b(j))
}function r(){
if((new Date).getTime()-C>=t)S.parentNode&&S.parentNode.removeChild(S),f(Error(""+t+"ms timeout exceeded"));
else{
var b=document.hidden;
if(!0===b||void 0===b)U=x.a.offsetWidth,V=u.a.offsetWidth,
W=ha.a.offsetWidth,m();
s=setTimeout(r,50)
}
}var x=new d(p),u=new d(p),ha=new d(p),U=-1,V=-1,W=-1,ta=-1,P=-1,na=-1,S=document.createElement("div");
S.dir="ltr";
e(x,l(j,"sans-serif"));
e(u,l(j,"serif"));
e(ha,l(j,"monospace"));
S.appendChild(x.a);
S.appendChild(u.a);
S.appendChild(ha.a);
document.body.appendChild(S);
ta=x.a.offsetWidth;
P=u.a.offsetWidth;
na=ha.a.offsetWidth;
r();
g(x,function(b){
U=b;
m()
});
e(x,l(j,'"'+j.family+'",sans-serif'));
g(u,function(b){
V=b;
m()
});
e(u,l(j,'"'+j.family+'",serif'));
g(ha,function(b){
W=
b;
m()
});
e(ha,l(j,'"'+j.family+'",monospace'))
};
document.body?Na():document.addEventListener?document.addEventListener("DOMContentLoaded",function ma(){
document.removeEventListener("DOMContentLoaded",ma);
Na()
}):document.attachEvent("onreadystatechange",function Wa(){
if("interactive"==document.readyState||"complete"==document.readyState)document.detachEvent("onreadystatechange",Wa),Na()
})
}
})
};
"object"===typeof module?module.exports=j:(window.FontFaceObserver=j,window.FontFaceObserver.prototype.load=
j.prototype.load)
})();

(function(b){
Number.prototype.map=function(b,d,e,f){
return e+(f-e)*((this-b)/(d-b))
};
Number.prototype.limit=function(b,d){
return Math.min(d,Math.max(b,this))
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
for(var d=this.length;
d--;
)this[d]===b&&this.splice(d,1);
return this
};
Array.prototype.random=function(){
return this[Math.floor(Math.random()*this.length)]
};
Function.prototype.bind=Function.prototype.bind||function(b){
if("function"!==typeof this)throw new TypeError("Function.prototype.bind - what is trying to be bound is not callable");
var d=Array.prototype.slice.call(arguments,1),e=this,f=function(){

},g=function(){
return e.apply(this instanceof f&&b?
this:b,d.concat(Array.prototype.slice.call(arguments)))
};
f.prototype=this.prototype;
g.prototype=new f;
return g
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
if(b instanceof Array)for(var d=[],e=0,f=b.length;
e<f;
e++)d[e]=ig.copy(b[e]);
else for(e in d={

},b)d[e]=ig.copy(b[e]);
return d
},merge:function(b,d){
for(var e in d){
var f=d[e];
if("object"!=typeof f||f instanceof HTMLElement||f instanceof ig.Class||null===f)b[e]=f;
else{
if(!b[e]||"object"!=typeof b[e])b[e]=f instanceof Array?[]:{

};
ig.merge(b[e],f)
}
}return b
},ksort:function(b){
if(!b||"object"!=typeof b)return[];
var d=[],e=[],f;
for(f in b)d.push(f);

d.sort();
for(f=0;
f<d.length;
f++)e.push(b[d[f]]);
return e
},setVendorAttribute:function(b,d,e){
var f=d.charAt(0).toUpperCase()+d.substr(1);
b[d]="undefined"!==typeof b.imageSmoothingEnabled?b["ms"+f]=b["moz"+f]=b["o"+f]=e:b["ms"+f]=b["moz"+f]=b["webkit"+f]=b["o"+f]=e
},getVendorAttribute:function(b,d){
var e=d.charAt(0).toUpperCase()+d.substr(1);
return"undefined"!==typeof b.imageSmoothingEnabled?b[d]||b["ms"+e]||b["moz"+e]||b["o"+e]:b[d]||b["ms"+e]||b["moz"+e]||b["webkit"+e]||b["o"+e]
},normalizeVendorAttribute:function(b,
d){
var e=ig.getVendorAttribute(b,d);
!b[d]&&e&&(b[d]=e)
},getImagePixels:function(b,d,e,f,g){
var j=ig.$new("canvas");
j.width=b.width;
j.height=b.height;
var m=j.getContext("2d");
ig.System.SCALE.CRISP(j,m);
var u=ig.getVendorAttribute(m,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(m,"getImageDataHD");
var y=b.width/u,A=b.height/u;
j.width=Math.ceil(y);
j.height=Math.ceil(A);
m.drawImage(b,0,0,y,A);
return 1===u?m.getImageData(d,e,f,g):m.getImageDataHD(d,e,f,g)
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

},_loadScript:function(b,d){
ig.modules[b]={
name:b,requires:[],loaded:!1,body:null
};
ig._waitForOnload++;
var e=ig.prefix+ig.lib+b.replace(/\./g,"/")+".js"+ig.nocache,f=ig.$new("script");
f.type="text/javascript";
f.src=e;
f.onload=function(){
ig._waitForOnload--;
ig._execModules()
};
f.onerror=function(){
throw"Failed to load module "+b+" at "+e+" required from "+d;

};
ig.$("head")[0].appendChild(f)
},_execModules:function(){
for(var b=!1,d=
0;
d<ig._loadQueue.length;
d++){
for(var e=ig._loadQueue[d],f=!0,g=0;
g<e.requires.length;
g++){
var j=e.requires[g];
ig.modules[j]?ig.modules[j].loaded||(f=!1):(f=!1,ig._loadScript(j,e.name))
}f&&e.body&&(ig._loadQueue.splice(d,1),e.loaded=!0,e.body(),b=!0,d--)
}if(b)ig._execModules();
else if(!ig.baked&&0==ig._waitForOnload&&0!=ig._loadQueue.length){
b=[];
for(d=0;
d<ig._loadQueue.length;
d++){
f=[];
j=ig._loadQueue[d].requires;
for(g=0;
g<j.length;
g++)e=ig.modules[j[g]],(!e||!e.loaded)&&f.push(j[g]);
b.push(ig._loadQueue[d].name+
" (requires: "+f.join(", ")+")")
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
var d=1,e={

};
b.ig.setAnimation=function(f,g){
var j=d++;
e[j]=!0;
var m=function(){
e[j]&&(b.requestAnimationFrame(m,g),f())
};
b.requestAnimationFrame(m,g);
return j
};
b.ig.clearAnimation=function(b){
delete e[b]
}
}else b.ig.setAnimation=function(d){
return b.setInterval(d,1E3/60)
},b.ig.clearAnimation=function(d){
b.clearInterval(d)
};
var f=!1,g=/xyz/.test(function(){
xyz
})?/\bparent\b/:/.*/,j=0;
b.ig.Class=function(){

};
var m=function(b){
var d=this.prototype,e={

},f;
for(f in b)"function"==
typeof b[f]&&"function"==typeof d[f]&&g.test(b[f])?(e[f]=d[f],d[f]=function(b,d){
return function(){
var f=this.parent;
this.parent=e[b];
var g=d.apply(this,arguments);
this.parent=f;
return g
}
}(f,b[f])):d[f]=b[f]
};
b.ig.Class.extend=function(d){
function e(){
if(!f){
if(this.staticInstantiate){
var b=this.staticInstantiate.apply(this,arguments);
if(b)return b
}for(var d in this)"object"==typeof this[d]&&(this[d]=ig.copy(this[d]));
this.init&&this.init.apply(this,arguments)
}return this
}var q=this.prototype;
f=!0;

var r=new this;
f=!1;
for(var s in d)r[s]="function"==typeof d[s]&&"function"==typeof q[s]&&g.test(d[s])?function(b,d){
return function(){
var e=this.parent;
this.parent=q[b];
var f=d.apply(this,arguments);
this.parent=e;
return f
}
}(s,d[s]):d[s];
e.prototype=r;
e.prototype.constructor=e;
e.extend=b.ig.Class.extend;
e.inject=m;
e.classId=r.classId=++j;
return e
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
var d=ig.getImagePixels(this.data,0,0,this.width,
this.height),e=this.width*b,f=this.height*b,g=ig.$new("canvas");
g.width=e;
g.height=f;
for(var j=g.getContext("2d"),m=j.getImageData(0,0,e,f),p=0;
p<f;
p++)for(var l=0;
l<e;
l++){
var q=4*(Math.floor(p/b)*this.width+Math.floor(l/b)),r=4*(p*e+l);
m.data[r]=d.data[q];
m.data[r+1]=d.data[q+1];
m.data[r+2]=d.data[q+2];
m.data[r+3]=d.data[q+3]
}j.putImageData(m,0,0);
this.data=g
},draw:function(b,d,e,f,g,j){
if(this.loaded){
var m=ig.system.scale;
g=(g?g:this.width)*m;
j=(j?j:this.height)*m;
ig.system.context.drawImage(this.data,
e?e*m:0,f?f*m:0,g,j,ig.system.getDrawPos(b),ig.system.getDrawPos(d),g,j);
ig.Image.drawCount++
}
},drawTile:function(b,d,e,f,g,j,m){
g=g?g:f;
if(this.loaded&&!(f>this.width||g>this.height)){
var p=ig.system.scale,l=Math.floor(f*p),q=Math.floor(g*p),r=j?-1:1,s=m?-1:1;
if(j||m)ig.system.context.save(),ig.system.context.scale(r,s);
ig.system.context.drawImage(this.data,Math.floor(e*f)%this.width*p,Math.floor(e*f/this.width)*g*p,l,q,ig.system.getDrawPos(b)*r-(j?l:0),ig.system.getDrawPos(d)*s-(m?q:0),l,q);
(j||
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
for(var d=0,e=0;
e<b.length;
e++)d=Math.max(d,this._widthForLine(b[e]));
return d
}return this._widthForLine(b)
},_widthForLine:function(b){
for(var d=0,e=0;
e<b.length;
e++)d+=this.widthMap[b.charCodeAt(e)-this.firstChar]+
this.letterSpacing;
return d
},heightForString:function(b){
return b.split("\n").length*(this.height+this.lineSpacing)
},draw:function(b,d,e,f){
"string"!=typeof b&&(b=b.toString());
if(-1!==b.indexOf("\n")){
b=b.split("\n");
for(var g=this.height+this.lineSpacing,j=0;
j<b.length;
j++)this.draw(b[j],d,e+j*g,f)
}else{
if(f==ig.Font.ALIGN.RIGHT||f==ig.Font.ALIGN.CENTER)j=this._widthForLine(b),d-=f==ig.Font.ALIGN.CENTER?j/2:j;
1!==this.alpha&&(ig.system.context.globalAlpha=this.alpha);
for(j=0;
j<b.length;
j++)f=b.charCodeAt(j),
d+=this._drawChar(f-this.firstChar,d,e);
1!==this.alpha&&(ig.system.context.globalAlpha=1);
ig.Image.drawCount+=b.length
}
},_drawChar:function(b,d,e){
if(!this.loaded||0>b||b>=this.indices.length)return 0;
var f=ig.system.scale,g=this.widthMap[b]*f,j=(this.height-2)*f;
ig.system.context.drawImage(this.data,this.indices[b]*f,0,g,j,ig.system.getDrawPos(d),ig.system.getDrawPos(e),g,j);
return this.widthMap[b]+this.letterSpacing
},_loadMetrics:function(b){
this.height=b.height-1;
this.widthMap=[];
this.indices=
[];
for(var d=ig.getImagePixels(b,0,b.height-1,b.width,1),e=0,f=0,g=0;
g<b.width;
g++){
var j=4*g+3;
127<d.data[j]?f++:128>d.data[j]&&f&&(this.widthMap.push(f),this.indices.push(g-f),e++,f=0)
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
if(!ig.Sound.enabled||!window.Audio)ig.Sound.enabled=!1;
else{
for(var b=new Audio,d=0;
d<ig.Sound.use.length;
d++){
var e=ig.Sound.use[d];
if(b.canPlayType(e.mime)){
this.format=e;
break
}
}this.format||(ig.Sound.enabled=!1)
}
},load:function(b,d,e){
var f=ig.prefix+b.replace(/[^\.]+$/,this.format.ext)+ig.nocache;
if(this.clips[b]){
if(d&&this.clips[b].length<ig.Sound.channels)for(d=this.clips[b].length;
d<
ig.Sound.channels;
d++){
var g=new Audio(f);
g.load();
this.clips[b].push(g)
}return this.clips[b][0]
}var j=new Audio(f);
e&&(j.addEventListener("canplaythrough",function p(d){
j.removeEventListener("canplaythrough",p,!1);
e(b,!0,d)
},!1),j.addEventListener("error",function(d){
e(b,!1,d)
},!1));
j.preload="auto";
j.load();
this.clips[b]=[j];
if(d)for(d=1;
d<ig.Sound.channels;
d++)g=new Audio(f),g.load(),this.clips[b].push(g);
return j
},get:function(b){
b=this.clips[b];
for(var d=0,e;
e=b[d++];
)if(e.paused||e.ended)return e.ended&&
(e.currentTime=0),e;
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
},add:function(b,d){
if(ig.Sound.enabled){
var e=ig.soundManager.load(b instanceof ig.Sound?b.path:b,!1);
e.loop=this._loop;
e.volume=this._volume;
e.addEventListener("ended",this._endedCallbackBound,!1);
this.tracks.push(e);
d&&(this.namedTracks[d]=e);
this.currentTrack||
(this.currentTrack=e)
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
for(var d in this.tracks)this.tracks[d].loop=b
},getVolume:function(){
return this._volume
},setVolume:function(b){
this._volume=b.limit(0,1);
for(var d in this.tracks)this.tracks[d].volume=this._volume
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
path:"",volume:1,currentClip:null,multiChannel:!0,init:function(b,d){
this.path=b;
this.multiChannel=!1!==d;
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
resources:[],gameClass:null,status:0,done:!1,_unloaded:[],_drawStatus:0,_intervalId:0,_loadCallbackBound:null,init:function(b,d){
this.gameClass=b;
this.resources=d;
this._loadCallbackBound=this._loadCallback.bind(this);
for(var e=0;
e<this.resources.length;
e++)this._unloaded.push(this.resources[e].path)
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

},_loadCallback:function(b,d){
if(d)this._unloaded.erase(b);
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
fps:30,width:320,height:240,realWidth:320,realHeight:240,scale:1,tick:0,animationId:0,newGameClass:null,running:!1,delegate:null,clock:null,canvas:null,context:null,init:function(b,d,e,f,g){
this.fps=d;
this.clock=new ig.Timer;
this.canvas=ig.$(b);
this.resize(e,f,g);
this.context=this.canvas.getContext("2d");
this.getDrawPos=ig.System.drawMode;
1!=this.scale&&(ig.System.scaleMode=ig.System.SCALE.CRISP);

ig.System.scaleMode(this.canvas,this.context)
},resize:function(b,d,e){
this.width=b;
this.height=d;
this.scale=e||this.scale;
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
CRISP:function(b,d){
ig.setVendorAttribute(d,"imageSmoothingEnabled",!1);
b.style.imageRendering="-moz-crisp-edges";
b.style.imageRendering="-o-crisp-edges";
b.style.imageRendering="-webkit-optimize-contrast";
b.style.imageRendering="crisp-edges";
b.style.msInterpolationMode="nearest-neighbor"
},
SMOOTH:function(b,d){
ig.setVendorAttribute(d,"imageSmoothingEnabled",!0);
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
var d=this.bindings[0>b.deltaY?ig.KEY.MWHEEL_UP:ig.KEY.MWHEEL_DOWN];
d&&(this.actions[d]=!0,this.presses[d]=!0,this.delayedKeyup[d]=!0,b.stopPropagation(),b.preventDefault())
},
mousemove:function(b){
var d=ig.system.scale*((ig.system.canvas.offsetWidth||ig.system.realWidth)/ig.system.realWidth),e={
left:0,top:0
};
ig.system.canvas.getBoundingClientRect&&(e=ig.system.canvas.getBoundingClientRect());
b=b.touches?b.touches[0]:b;
this.mouse.x=(b.clientX-e.left)/d;
this.mouse.y=(b.clientY-e.top)/d
},contextmenu:function(b){
this.bindings[ig.KEY.MOUSE2]&&(b.stopPropagation(),b.preventDefault())
},keydown:function(b){
var d=b.target.tagName;
if(!("INPUT"==d||"TEXTAREA"==d))if(d="keydown"==
b.type?b.keyCode:2==b.button?ig.KEY.MOUSE2:ig.KEY.MOUSE1,0>d&&!ig.ua.mobile&&window.focus(),("touchstart"==b.type||"mousedown"==b.type)&&this.mousemove(b),d=this.bindings[d])this.actions[d]=!0,this.locks[d]||(this.presses[d]=!0,this.locks[d]=!0),b.preventDefault()
},keyup:function(b){
var d=b.target.tagName;
if(!("INPUT"==d||"TEXTAREA"==d))if(d=this.bindings["keyup"==b.type?b.keyCode:2==b.button?ig.KEY.MOUSE2:ig.KEY.MOUSE1])this.delayedKeyup[d]=!0,b.preventDefault()
},devicemotion:function(b){
this.accel=
b.accelerationIncludingGravity
},bind:function(b,d){
0>b?this.initMouse():0<b&&this.initKeyboard();
this.bindings[b]=d
},bindTouch:function(b,d){
var e=ig.$(b),f=this;
e.addEventListener("touchstart",function(b){
f.touchStart(b,d)
},!1);
e.addEventListener("touchend",function(b){
f.touchEnd(b,d)
},!1);
e.addEventListener("MSPointerDown",function(b){
f.touchStart(b,d)
},!1);
e.addEventListener("MSPointerUp",function(b){
f.touchEnd(b,d)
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
},touchStart:function(b,d){
this.actions[d]=!0;
this.presses[d]=!0;
b.stopPropagation();
b.preventDefault();
return!1
},touchEnd:function(b,
d){
this.delayedKeyup[d]=!0;
b.stopPropagation();
b.preventDefault();
return!1
}
})
});
ig.baked=!0;
ig.module("impact.impact").requires("dom.ready","impact.loader","impact.system","impact.input","impact.sound").defines(function(){
ig.main=function(b,d,e,f,g,j,m){
ig.system=new ig.System(b,e,f,g,j||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
(new (m||ig.Loader)(d,ig.resources)).load()
}
});
ig.baked=!0;

ig.module("impact.animation").requires("impact.timer","impact.image").defines(function(){
ig.AnimationSheet=ig.Class.extend({
width:8,height:8,image:null,init:function(b,d,e){
this.width=d;
this.height=e;
this.image=new ig.Image(b)
}
});
ig.Animation=ig.Class.extend({
sheet:null,timer:null,sequence:[],flip:{
x:!1,y:!1
},pivot:{
x:0,y:0
},frame:0,tile:0,loopCount:0,alpha:1,angle:0,onComplete:function(){

},onLoop:function(){

},onEnterFrame:function(){

},onStart:function(){

},init:function(b,d,e,f){
this.sheet=b;
this.pivot=
{
x:b.width/2,y:b.height/2
};
this.timer=new ig.Timer;
this.frameTime=d;
this.sequence=e;
this.stop=!!f;
this.tile=this.sequence[0];
this.isStarting=this.isLooping=this.isComplete=!1;
this.prevFrame=this.frame;
this.isPaused=!1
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
var b=
Math.floor(this.timer.delta()/this.frameTime);
this.loopCount=Math.floor(b/this.sequence.length);
this.frame=this.stop&&0<this.loopCount?this.sequence.length-1:b%this.sequence.length;
this.tile=this.sequence[this.frame];
0==this.frame&&0==this.loopCount?this.isStarting||(this.isStarting=!0,this.onStart()):this.isStarting=!1;
0==this.frame&&0<this.loopCount?this.isLooping||(this.isLooping=!0,this.onLoop()):this.isLooping&&(this.isLooping=!1);
this.prevFrame!=this.frame&&(this.prevFrame=this.frame,this.onEnterFrame());

this.stop&&0<this.loopCount?this.isComplete||(this.isComplete=!0,this.onComplete()):this.isComplete=!1
},draw:function(b,d){
var e=Math.max(this.sheet.width,this.sheet.height);
b>ig.system.width||d>ig.system.height||(0>b+e||0>d+e)||(1!=this.alpha&&(ig.system.context.globalAlpha=this.alpha),0==this.angle?this.sheet.image.drawTile(b,d,this.tile,this.sheet.width,this.sheet.height,this.flip.x,this.flip.y):(ig.system.context.save(),ig.system.context.translate(ig.system.getDrawPos(b+this.pivot.x),ig.system.getDrawPos(d+
this.pivot.y)),ig.system.context.rotate(this.angle),this.sheet.image.drawTile(-this.pivot.x,-this.pivot.y,this.tile,this.sheet.width,this.sheet.height,this.flip.x,this.flip.y),ig.system.context.restore()),1!=this.alpha&&(ig.system.context.globalAlpha=1))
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
d,e){
this.id=++ig.Entity._lastId;
this.pos.x=this.last.x=b;
this.pos.y=this.last.y=d;
ig.merge(this,e)
},reset:function(b,d,e){
var f=this.constructor.prototype;
this.pos.x=b;
this.pos.y=d;
this.last.x=b;
this.last.y=d;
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
ig.merge(this,e)
},addAnim:function(b,d,e,f){
if(!this.animSheet)throw"No animSheet to add the animation "+
b+" to.";
d=new ig.Animation(this.animSheet,d,e,f);
this.anims[b]=d;
this.currentAnim||(this.currentAnim=d);
return d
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
},getNewVelocity:function(b,d,e,f){
return d?(b+d*ig.system.tick).limit(-f,f):e?(d=e*ig.system.tick,0<b-d?b-d:0>b+d?b+d:0):b.limit(-f,f)
},handleMovementTrace:function(b){
this.standing=!1;
b.collision.y&&(0<this.bounciness&&Math.abs(this.vel.y)>this.minBounceVelocity?this.vel.y*=-this.bounciness:(0<this.vel.y&&(this.standing=!0),this.vel.y=0));
b.collision.x&&(this.vel.x=0<this.bounciness&&Math.abs(this.vel.x)>
this.minBounceVelocity?this.vel.x*-this.bounciness:0);
if(b.collision.slope){
var d=b.collision.slope;
if(0<this.bounciness){
var e=this.vel.x*d.nx+this.vel.y*d.ny;
this.vel.x=(this.vel.x-2*d.nx*e)*this.bounciness;
this.vel.y=(this.vel.y-2*d.ny*e)*this.bounciness
}else e=(this.vel.x*d.x+this.vel.y*d.y)/(d.x*d.x+d.y*d.y),this.vel.x=d.x*e,this.vel.y=d.y*e,d=Math.atan2(d.x,d.y),d>this.slopeStanding.min&&d<this.slopeStanding.max&&(this.standing=!0)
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
var d=this.pos.x+this.size.x/2-(b.pos.x+b.size.x/2);
b=this.pos.y+this.size.y/2-(b.pos.y+b.size.y/2);
return Math.sqrt(d*d+b*b)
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
ig.Entity.checkPair=function(b,d){
b.checkAgainst&d.type&&b.check(d);
d.checkAgainst&b.type&&d.check(b);
b.collides&&d.collides&&b.collides+d.collides>ig.Entity.COLLIDES.ACTIVE&&ig.Entity.solveCollision(b,d)
};
ig.Entity.solveCollision=
function(b,d){
var e=null;
if(b.collides==ig.Entity.COLLIDES.LITE||d.collides==ig.Entity.COLLIDES.FIXED)e=b;
else if(d.collides==ig.Entity.COLLIDES.LITE||b.collides==ig.Entity.COLLIDES.FIXED)e=d;
b.last.x+b.size.x>d.last.x&&b.last.x<d.last.x+d.size.x?(b.last.y<d.last.y?ig.Entity.seperateOnYAxis(b,d,e):ig.Entity.seperateOnYAxis(d,b,e),b.collideWith(d,"y"),d.collideWith(b,"y")):b.last.y+b.size.y>d.last.y&&b.last.y<d.last.y+d.size.y&&(b.last.x<d.last.x?ig.Entity.seperateOnXAxis(b,d,e):ig.Entity.seperateOnXAxis(d,
b,e),b.collideWith(d,"x"),d.collideWith(b,"x"))
};
ig.Entity.seperateOnXAxis=function(b,d,e){
var f=b.pos.x+b.size.x-d.pos.x;
e?(e.vel.x=-e.vel.x*e.bounciness+(b===e?d:b).vel.x,d=ig.game.collisionMap.trace(e.pos.x,e.pos.y,e==b?-f:f,0,e.size.x,e.size.y),e.pos.x=d.pos.x):(e=(b.vel.x-d.vel.x)/2,b.vel.x=-e,d.vel.x=e,e=ig.game.collisionMap.trace(b.pos.x,b.pos.y,-f/2,0,b.size.x,b.size.y),b.pos.x=Math.floor(e.pos.x),b=ig.game.collisionMap.trace(d.pos.x,d.pos.y,f/2,0,d.size.x,d.size.y),d.pos.x=Math.ceil(b.pos.x))
};

ig.Entity.seperateOnYAxis=function(b,d,e){
var f=b.pos.y+b.size.y-d.pos.y;
if(e){
d=b===e?d:b;
e.vel.y=-e.vel.y*e.bounciness+d.vel.y;
var g=0;
e==b&&Math.abs(e.vel.y-d.vel.y)<e.minBounceVelocity&&(e.standing=!0,g=d.vel.x*ig.system.tick);
b=ig.game.collisionMap.trace(e.pos.x,e.pos.y,g,e==b?-f:f,e.size.x,e.size.y);
e.pos.y=b.pos.y;
e.pos.x=b.pos.x
}else ig.game.gravity&&(d.standing||0<b.vel.y)?(e=ig.game.collisionMap.trace(b.pos.x,b.pos.y,0,-(b.pos.y+b.size.y-d.pos.y),b.size.x,b.size.y),b.pos.y=e.pos.y,0<b.bounciness&&
b.vel.y>b.minBounceVelocity?b.vel.y*=-b.bounciness:(b.standing=!0,b.vel.y=0)):(e=(b.vel.y-d.vel.y)/2,b.vel.y=-e,d.vel.y=e,g=d.vel.x*ig.system.tick,e=ig.game.collisionMap.trace(b.pos.x,b.pos.y,g,-f/2,b.size.x,b.size.y),b.pos.y=e.pos.y,b=ig.game.collisionMap.trace(d.pos.x,d.pos.y,0,f/2,d.size.x,d.size.y),d.pos.y=b.pos.y)
}
});
ig.baked=!0;

ig.module("impact.map").defines(function(){
ig.Map=ig.Class.extend({
tilesize:8,width:1,height:1,data:[[]],name:null,init:function(b,d){
this.tilesize=b;
this.data=d;
this.height=d.length;
this.width=d[0].length;
this.pxWidth=this.width*this.tilesize;
this.pxHeight=this.height*this.tilesize
},getTile:function(b,d){
var e=Math.floor(b/this.tilesize),f=Math.floor(d/this.tilesize);
return 0<=e&&e<this.width&&0<=f&&f<this.height?this.data[f][e]:0
},setTile:function(b,d,e){
b=Math.floor(b/this.tilesize);
d=Math.floor(d/
this.tilesize);
0<=b&&b<this.width&&0<=d&&d<this.height&&(this.data[d][b]=e)
}
})
});
ig.baked=!0;

ig.module("impact.collision-map").requires("impact.map").defines(function(){
ig.CollisionMap=ig.Map.extend({
lastSlope:1,tiledef:null,init:function(b,d,g){
this.parent(b,d);
this.tiledef=g||ig.CollisionMap.defaultTileDef;
for(var j in this.tiledef)j|0>this.lastSlope&&(this.lastSlope=j|0)
},trace:function(b,d,g,j,m,p){
var l={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:d
},tile:{
x:0,y:0
}
},q=Math.ceil(Math.max(Math.abs(g),Math.abs(j))/this.tilesize);
if(1<q)for(var r=g/q,s=j/q,t=0;
t<q&&(r||s)&&!(this._traceStep(l,
b,d,r,s,m,p,g,j,t),b=l.pos.x,d=l.pos.y,l.collision.x&&(g=r=0),l.collision.y&&(j=s=0),l.collision.slope);
t++);
else this._traceStep(l,b,d,g,j,m,p,g,j,0);
return l
},_traceStep:function(b,d,g,j,m,p,l,q,r,s){
b.pos.x+=j;
b.pos.y+=m;
var t=0;
if(j){
var x=0<j?p:0,u=0>j?this.tilesize:0,t=Math.max(Math.floor(g/this.tilesize),0),y=Math.min(Math.ceil((g+l)/this.tilesize),this.height);
j=Math.floor((b.pos.x+x)/this.tilesize);
var A=Math.floor((d+x)/this.tilesize);
if(0<s||j==A||0>A||A>=this.width)A=-1;
if(0<=j&&j<this.width)for(var G=
t;
G<y&&!(-1!=A&&(t=this.data[G][A],1<t&&t<=this.lastSlope&&this._checkTileDef(b,t,d,g,q,r,p,l,A,G)));
G++)if(t=this.data[G][j],1==t||t>this.lastSlope||1<t&&this._checkTileDef(b,t,d,g,q,r,p,l,j,G)){
if(1<t&&t<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=t;
d=b.pos.x=j*this.tilesize-x+u;
q=0;
break
}
}if(m){
x=0<m?l:0;
m=0>m?this.tilesize:0;
t=Math.max(Math.floor(b.pos.x/this.tilesize),0);
u=Math.min(Math.ceil((b.pos.x+p)/this.tilesize),this.width);
G=Math.floor((b.pos.y+x)/this.tilesize);

y=Math.floor((g+x)/this.tilesize);
if(0<s||G==y||0>y||y>=this.height)y=-1;
if(0<=G&&G<this.height)for(j=t;
j<u&&!(-1!=y&&(t=this.data[y][j],1<t&&t<=this.lastSlope&&this._checkTileDef(b,t,d,g,q,r,p,l,j,y)));
j++)if(t=this.data[G][j],1==t||t>this.lastSlope||1<t&&this._checkTileDef(b,t,d,g,q,r,p,l,j,G)){
if(1<t&&t<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=t;
b.pos.y=G*this.tilesize-x+m;
break
}
}
},_checkTileDef:function(b,d,g,j,m,p,l,q,r,s){
var t=this.tiledef[d];
if(!t)return!1;
d=(t[2]-
t[0])*this.tilesize;
var x=(t[3]-t[1])*this.tilesize,u=t[4];
l=g+m+(0>x?l:0)-(r+t[0])*this.tilesize;
q=j+p+(0<d?q:0)-(s+t[1])*this.tilesize;
if(0<d*q-x*l){
if(0>m*-x+p*d)return u;
r=Math.sqrt(d*d+x*x);
s=x/r;
r=-d/r;
var y=l*s+q*r,t=s*y,y=r*y;
if(t*t+y*y>=m*m+p*p)return u||0.5>d*(q-p)-x*(l-m);
b.pos.x=g+m-t;
b.pos.y=j+p-y;
b.collision.slope={
x:d,y:x,nx:s,ny:r
};
return!0
}return!1
}
});
var b=1/3,d=2/3;
ig.CollisionMap.defaultTileDef={
5:[0,1,1,d,!0],6:[0,d,1,b,!0],7:[0,b,1,0,!0],3:[0,1,1,0.5,!0],4:[0,0.5,1,0,!0],2:[0,
1,1,0,!0],10:[0.5,1,1,0,!0],21:[0,1,0.5,0,!0],32:[d,1,1,0,!0],43:[b,1,d,0,!0],54:[0,1,b,0,!0],27:[0,0,1,b,!0],28:[0,b,1,d,!0],29:[0,d,1,1,!0],25:[0,0,1,0.5,!0],26:[0,0.5,1,1,!0],24:[0,0,1,1,!0],11:[0,0,0.5,1,!0],22:[0.5,0,1,1,!0],33:[0,0,b,1,!0],44:[b,0,d,1,!0],55:[d,0,1,1,!0],16:[1,b,0,0,!0],17:[1,d,0,b,!0],18:[1,1,0,d,!0],14:[1,0.5,0,0,!0],15:[1,1,0,0.5,!0],13:[1,1,0,0,!0],8:[0.5,1,0,0,!0],19:[1,1,0.5,0,!0],30:[b,1,0,0,!0],41:[d,1,b,0,!0],52:[1,1,d,0,!0],38:[1,d,0,1,!0],39:[1,b,0,d,!0],40:[1,0,
0,b,!0],36:[1,0.5,0,1,!0],37:[1,0,0,0.5,!0],35:[1,0,0,1,!0],9:[1,0,0.5,1,!0],20:[0.5,0,0,1,!0],31:[1,0,d,1,!0],42:[d,0,b,1,!0],53:[b,0,0,1,!0],12:[0,0,1,0,!1],23:[1,1,0,1,!1],34:[1,0,1,1,!1],45:[0,1,0,0,!1]
};
ig.CollisionMap.staticNoCollision={
trace:function(b,d,g,j){
return{
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b+g,y:d+j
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

},init:function(b,d,e){
this.parent(b,d);
this.setTileset(e)
},setTileset:function(b){
this.tilesetName=b instanceof ig.Image?b.path:b;
this.tiles=new ig.Image(this.tilesetName);
this.preRenderedChunks=null
},setScreenPos:function(b,
d){
this.scroll.x=b/this.distance;
this.scroll.y=d/this.distance
},preRenderMapToChunks:function(){
var b=this.width*this.tilesize*ig.system.scale,d=this.height*this.tilesize*ig.system.scale;
this.chunkSize=Math.min(Math.max(b,d),this.chunkSize);
var e=Math.ceil(b/this.chunkSize),f=Math.ceil(d/this.chunkSize);
this.preRenderedChunks=[];
for(var g=0;
g<f;
g++){
this.preRenderedChunks[g]=[];
for(var j=0;
j<e;
j++)this.preRenderedChunks[g][j]=this.preRenderChunk(j,g,j==e-1?b-j*this.chunkSize:this.chunkSize,g==f-1?
d-g*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,d,e,f){
var g=e/this.tilesize/ig.system.scale+1,j=f/this.tilesize/ig.system.scale+1,m=b*this.chunkSize/ig.system.scale%this.tilesize,p=d*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
d=Math.floor(d*this.chunkSize/this.tilesize/ig.system.scale);
var l=ig.$new("canvas");
l.width=e;
l.height=f;
l.retinaResolutionEnabled=!1;
f=l.getContext("2d");
ig.System.scaleMode(l,f);
e=ig.system.context;

ig.system.context=f;
for(f=0;
f<g;
f++)for(var q=0;
q<j;
q++)if(f+b<this.width&&q+d<this.height){
var r=this.data[q+d][f+b];
r&&this.tiles.drawTile(f*this.tilesize-m,q*this.tilesize-p,r-1,this.tilesize)
}ig.system.context=e;
return l
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),d=ig.system.getDrawPos(this.scroll.y);
if(this.repeat)var e=
this.width*this.tilesize*ig.system.scale,b=(b%e+e)%e,e=this.height*this.tilesize*ig.system.scale,d=(d%e+e)%e;
var e=Math.max(Math.floor(b/this.chunkSize),0),f=Math.max(Math.floor(d/this.chunkSize),0),g=Math.ceil((b+ig.system.realWidth)/this.chunkSize),j=Math.ceil((d+ig.system.realHeight)/this.chunkSize),m=this.preRenderedChunks[0].length,p=this.preRenderedChunks.length;
this.repeat||(g=Math.min(g,m),j=Math.min(j,p));
for(var l=0;
f<j;
f++){
for(var q=0,r=e;
r<g;
r++){
var s=this.preRenderedChunks[f%p][r%m],
t=-b+r*this.chunkSize-q,x=-d+f*this.chunkSize-l;
ig.system.context.drawImage(s,t,x);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle="#f0f",ig.system.context.strokeRect(t,x,this.chunkSize,this.chunkSize));
this.repeat&&s.width<this.chunkSize&&t+s.width<ig.system.realWidth&&(q+=this.chunkSize-s.width,g++)
}this.repeat&&s.height<this.chunkSize&&x+s.height<ig.system.realHeight&&(l+=this.chunkSize-s.height,j++)
}
},drawTiled:function(){
for(var b=0,d=null,e=(this.scroll.x/this.tilesize).toInt(),
f=(this.scroll.y/this.tilesize).toInt(),g=this.scroll.x%this.tilesize,j=this.scroll.y%this.tilesize,m=-g-this.tilesize,g=ig.system.width+this.tilesize-g,p=ig.system.height+this.tilesize-j,l=-1,j=-j-this.tilesize;
j<p;
l++,j+=this.tilesize){
var q=l+f;
if(q>=this.height||0>q){
if(!this.repeat)continue;
q=(q%this.height+this.height)%this.height
}for(var r=-1,s=m;
s<g;
r++,s+=this.tilesize){
b=r+e;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=(b%this.width+this.width)%this.width
}if(b=this.data[q][b])(d=this.anims[b-
1])?d.draw(s,j):this.tiles.drawTile(s,j,b-1,this.tilesize)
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
for(var d=0;
d<b.entities.length;
d++){
var e=b.entities[d];
this.spawnEntity(e.type,e.x,e.y,e.settings)
}this.sortEntities();
this.collisionMap=ig.CollisionMap.staticNoCollision;
this.backgroundMaps=[];
for(d=0;
d<b.layer.length;
d++)if(e=b.layer[d],"collision"==e.name)this.collisionMap=new ig.CollisionMap(e.tilesize,e.data);
else{
var f=new ig.BackgroundMap(e.tilesize,e.data,e.tilesetName);
f.anims=this.backgroundAnims[e.tilesetName]||
{

};
f.repeat=e.repeat;
f.distance=e.distance;
f.foreground=!!e.foreground;
f.preRender=!!e.preRender;
f.name=e.name;
this.backgroundMaps.push(f)
}for(d=0;
d<this.entities.length;
d++)this.entities[d].ready()
},loadLevelDeferred:function(b){
this._levelToLoad=b
},getMapByName:function(b){
if("collision"==b)return this.collisionMap;
for(var d=0;
d<this.backgroundMaps.length;
d++)if(this.backgroundMaps[d].name==b)return this.backgroundMaps[d];
return null
},getEntityByName:function(b){
return this.namedEntities[b]
},getEntitiesByType:function(b){
b=
"string"===typeof b?ig.global[b]:b;
for(var d=[],e=0;
e<this.entities.length;
e++){
var f=this.entities[e];
f instanceof b&&!f._killed&&d.push(f)
}return d
},spawnEntity:function(b,d,e,f){
var g="string"===typeof b?ig.global[b]:b;
if(!g)throw"Can't spawn entity of type "+b;
b=new g(d,e,f||{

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
for(var d in this.backgroundAnims){
var b=this.backgroundAnims[d],e;
for(e in b)b[e].update()
}
},updateEntities:function(){
for(var b=0;
b<this.entities.length;
b++){
var d=this.entities[b];
d._killed||d.update()
}
},draw:function(){
this.clearColor&&ig.system.clear(this.clearColor);
this._rscreen.x=ig.system.getDrawPos(this.screen.x)/ig.system.scale;
this._rscreen.y=ig.system.getDrawPos(this.screen.y)/ig.system.scale;
var b;
for(b=0;
b<this.backgroundMaps.length;
b++){
var d=
this.backgroundMaps[b];
if(d.foreground)break;
d.setScreenPos(this.screen.x,this.screen.y);
d.draw()
}this.drawEntities();
for(b;
b<this.backgroundMaps.length;
b++)d=this.backgroundMaps[b],d.setScreenPos(this.screen.x,this.screen.y),d.draw()
},drawEntities:function(){
for(var b=0;
b<this.entities.length;
b++)this.entities[b].draw()
},checkEntities:function(){
for(var b={

},d=0;
d<this.entities.length;
d++){
var e=this.entities[d];
if(!(e.type==ig.Entity.TYPE.NONE&&e.checkAgainst==ig.Entity.TYPE.NONE&&e.collides==ig.Entity.COLLIDES.NEVER))for(var f=
{

},g=Math.floor(e.pos.y/this.cellSize),j=Math.floor((e.pos.x+e.size.x)/this.cellSize)+1,m=Math.floor((e.pos.y+e.size.y)/this.cellSize)+1,p=Math.floor(e.pos.x/this.cellSize);
p<j;
p++)for(var l=g;
l<m;
l++)if(b[p])if(b[p][l]){
for(var q=b[p][l],r=0;
r<q.length;
r++)e.touches(q[r])&&!f[q[r].id]&&(f[q[r].id]=!0,ig.Entity.checkPair(e,q[r]));
q.push(e)
}else b[p][l]=[e];
else b[p]={

},b[p][l]=[e]
}
}
});
ig.Game.SORT={
Z_INDEX:function(b,d){
return b.zIndex-d.zIndex
},POS_X:function(b,d){
return b.pos.x+b.size.x-(d.pos.x+
d.size.x)
},POS_Y:function(b,d){
return b.pos.y+b.size.y-(d.pos.y+d.size.y)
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
CRISP:function(b,d){
d.imageSmoothingEnabled=d.msImageSmoothingEnabled=d.mozImageSmoothingEnabled=d.oImageSmoothingEnabled=!1;
b.style.imageRendering="-moz-crisp-edges";
b.style.imageRendering="-o-crisp-edges";
b.style.imageRendering="-webkit-optimize-contrast";
b.style.imageRendering="crisp-edges";
b.style.msInterpolationMode="nearest-neighbor"
},SMOOTH:function(b,d){
d.imageSmoothingEnabled=d.msImageSmoothingEnabled=
d.mozImageSmoothingEnabled=d.oImageSmoothingEnabled=!0;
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
}catch(d){
b=!0
}ig.Input.inject({
keydown:function(d){
var f=d.target.tagName;
if(!("INPUT"==f||"TEXTAREA"==f))if(f="keydown"==d.type?d.keyCode:2==d.button?ig.KEY.MOUSE2:ig.KEY.MOUSE1,b&&0>f&&window.focus(),("touchstart"==d.type||"mousedown"==d.type)&&this.mousemove(d),f=this.bindings[f])this.actions[f]=!0,this.locks[f]||(this.presses[f]=
!0,this.locks[f]=!0),d.stopPropagation(),d.preventDefault()
}
})
});
ig.baked=!0;
ig.module("plugins.patches.input-patch").requires("impact.input").defines(function(){
ig.Input.inject({
mousemove:function(b){
this.parent(b);
try{
ig.soundHandler.unlockWebAudio()
}catch(d){

}
},keyup:function(b){
this.parent(b);
if(ig.visibilityHandler)ig.visibilityHandler.onChange("focus");
try{
ig.soundHandler.unlockWebAudio()
}catch(d){

}
}
})
});
ig.baked=!0;

ig.module("plugins.font.font-info").requires("impact.impact").defines(function(){
ig.FontInfo=ig.Class.extend({
fonts:[{
name:"lithos-bold",source:"media/fonts/lithos-bold"
},{
name:"lithos-reg",source:"media/fonts/lithos-reg"
},{
name:"optimusprince",source:"media/fonts/optimusprince"
}],init:function(){
this.registerCssFont()
},registerCssFont:function(){
var b=[{
ext:"ttf",format:"truetype"
}];
if(0<this.fonts.length){
var d=document.createElement("style");
d.type="text/css";
for(var e="",f=0;
f<this.fonts.length;
f++){
for(var g=
this.fonts[f],e=e+("@font-face {
font-family: '"+g.name+"';
src:"),j=0;
j<b.length;
j++){
var m=b[j],m="url('"+g.source+"."+m.ext+"') format('"+m.format+"')";
j<b.length-1&&(m+=",");
e+=m
}e+="
}"
}d.appendChild(document.createTextNode(e));
document.head.appendChild(d)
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

var fonts={
font1:"lithos-reg",font2:"lithos-bold",font3:"optimusprince"
};
ig.baked=!0;

ig.module("plugins.font.font-loader").requires("impact.impact","plugins.font.font-info","impact.loader").defines(function(){
ig.FontLoader=ig.Class.extend({
fontInfo:new ig.FontInfo,onload:!1,onerror:!1,init:function(b,d){
this.onload=b;
this.onerror=d
},load:function(){
this.fontInfo.isValid()?this._loadByLib():console.error("Only lowercased alphanumeric and dash are allowed for font file name!. Please check the font path")
},_loadByLib:function(){
for(var b=[],d=0;
d<this.fontInfo.fonts.length;
d++){
var e=
new FontFaceObserver(this.fontInfo.fonts[d].name);
b.push(e.load())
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
version:"1.1.0",JQUERYAVAILABLE:!1,init:function(){
this.JQUERYAVAILABLE=this._jqueryAvailable()
},_jqueryAvailable:function(){
return"undefined"!==typeof jQuery
},addEvent:function(b,d,e,f){
if(this.JQUERYAVAILABLE)b.on(d,e);
else b.addEventListener(d,e,f)
},create:function(b){
return this.JQUERYAVAILABLE?$("<"+b+">"):ig.$new(b)
},getElementByClass:function(b){
return this.JQUERYAVAILABLE?$("."+b):document.getElementsByClassName(b)
},
getElementById:function(b){
return this.JQUERYAVAILABLE?0<$(b).length?$(b):null:ig.$(b)
},appendChild:function(b,d){
this.JQUERYAVAILABLE?b.append(d):b.appendChild(d)
},appendToBody:function(b){
this.JQUERYAVAILABLE?$("body").append(b):document.body.appendChild(b)
},removeChild:function(b,d){
this.JQUERYAVAILABLE?b.remove(d):b.removeChild(d)
},removeFromBody:function(b){
this.JQUERYAVAILABLE?$(b).remove():document.body.removeChild(b)
},text:function(b,d){
this.JQUERYAVAILABLE?b.text(d):b.innerText=d
},val:function(b,
d){
this.JQUERYAVAILABLE?b.val(d):b.value=d
},getVal:function(b){
return this.JQUERYAVAILABLE?b.val():b.value
},html:function(b,d){
this.JQUERYAVAILABLE?b.html(d):b.innerHTML=d
},resize:function(b,d,e){
if(this.JQUERYAVAILABLE)b.width(d.toFixed(2)),b.height(e.toFixed(2));
else{
var f=b.style.visibility;
d="width:"+d.toFixed(2)+"px;
 height:"+e.toFixed(2)+"px;
";
this.attr(b,"style",d);
b.style.visibility=f
}
},resizeOffsetLeft:function(b,d,e,f){
if(this.JQUERYAVAILABLE)b.width(d.toFixed(2)),b.height(e.toFixed(2)),
b.css("left",f);
else{
var g=b.style.visibility;
d="width:"+d.toFixed(2)+"px;
 height:"+e.toFixed(2)+"px;
 left: "+f.toFixed(2)+"px;
";
this.attr(b,"style",d);
b.style.visibility=g
}
},resizeOffset:function(b,d,e,f,g){
if(this.JQUERYAVAILABLE)b.width(d.toFixed(2)),b.height(e.toFixed(2)),b.css("left",f),b.css("top",g);
else{
var j=b.style.visibility;
d="width:"+d.toFixed(2)+"px;
 height:"+e.toFixed(2)+"px;
 left: "+f.toFixed(2)+"px;
 top: "+g.toFixed(2)+"px;
";
this.attr(b,"style",d);
b.style.visibility=j
}
},css:function(b,
d){
if(this.JQUERYAVAILABLE)b.css(d);
else{
var e="",f;
for(f in d)e+=f+":"+d[f]+";
";
this.attr(b,"style",e)
}
},getOffsets:function(b){
return this.JQUERYAVAILABLE?(b=b.offset(),{
left:b.left,top:b.top
}):{
left:b.offsetLeft,top:b.offsetTop
}
},attr:function(b,d,e){
if("undefined"===typeof e)return this.JQUERYAVAILABLE?b.attr(d):b.getAttribute(d);
this.JQUERYAVAILABLE?b.attr(d,e):b.setAttribute(d,e)
},show:function(b){
b&&"undefined"!==typeof b&&(this.JQUERYAVAILABLE?(b.show(),b.css("visibility","visible")):b&&(b.style?
b.style.visibility="visible":b[0]&&(b[0].style.visibility="visible")))
},hide:function(b){
b&&"undefined"!==typeof b&&(this.JQUERYAVAILABLE?(b.hide(),b.css("visibility","hidden")):b&&(b.style?b.style.visibility="hidden":b[0]&&(b[0].style.visibility="hidden")))
},getQueryVariable:function(b){
for(var d=window.location.search.substring(1).split("&"),e=0;
e<d.length;
e++){
var f=d[e].match(/([^=]+?)=(.+)/);
if(f&&decodeURIComponent(f[1])==b)return decodeURIComponent(f[2])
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
},setZIndex:function(b,d){
this.JQUERYAVAILABLE?b.css("zIndex",d):b&&(b.style?b.style.zIndex=d:b[0]&&(b[0].style.zIndex=d))
}
})
});
ig.baked=!0;

ig.module("plugins.data.vector").defines(function(){
Vector2=function(b,d){
this.x=b||0;
this.y=d||0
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
},set:function(b,d){
this.x=b;
this.y=d;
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
var d=this.clone();
this.x=d.x*Math.cos(b)-d.y*Math.sin(b);
this.y=d.x*Math.sin(b)+d.y*Math.cos(b);
return this
}
};
Vector2.negative=function(b){
return new Vector2(-b.x,-b.y)
};
Vector2.add=function(b,d){
return d instanceof Vector2?new Vector2(b.x+d.x,b.y+d.y):new Vector2(b.x+v,b.y+v)
};
Vector2.subtract=function(b,d){
return d instanceof Vector2?new Vector2(b.x-d.x,b.y-d.y):
new Vector2(b.x-v,b.y-v)
};
Vector2.multiply=function(b,d){
return d instanceof Vector2?new Vector2(b.x*d.x,b.y*d.y):new Vector2(b.x*v,b.y*v)
};
Vector2.divide=function(b,d){
return d instanceof Vector2?new Vector2(b.x/d.x,b.y/d.y):new Vector2(b.x/v,b.y/v)
};
Vector2.equals=function(b,d){
return b.x==d.x&&b.y==d.y
};
Vector2.dot=function(b,d){
return b.x*d.x+b.y*d.y
};
Vector2.cross=function(b,d){
return b.x*d.y-b.y*d.x
}
});
ig.baked=!0;

ig.module("plugins.handlers.size-handler").requires("plugins.data.vector").defines(function(){
ig.SizeHandler=ig.Class.extend({
portraitMode:!1,disableStretchToFitOnMobileFlag:!0,enableStretchToFitOnAntiPortraitModeFlag:!0,enableScalingLimitsOnMobileFlag:!1,minScalingOnMobile:0,maxScalingOnMobile:1,enableStretchToFitOnDesktopFlag:!1,enableScalingLimitsOnDesktopFlag:!1,minScalingOnDesktop:0,maxScalingOnDesktop:1,desktop:{
actualSize:new Vector2(window.innerWidth,window.innerHeight),actualResolution:new Vector2(1280,
720)
},mobile:{
actualSize:new Vector2(window.innerWidth,window.innerHeight),actualResolution:new Vector2(1280,720)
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
var d=Math.min(this.scaleRatioMultiplier.x,this.scaleRatioMultiplier.y);
this.enableScalingLimitsOnMobileFlag&&(d=d.limit(this.minScalingOnMobile,this.maxScalingOnMobile));
this.mobile.actualSize.x=b.x*d;
this.mobile.actualSize.y=b.y*d;
this.scaleRatioMultiplier.x=d;
this.scaleRatioMultiplier.y=d
}else this.sizeRatio.x=this.scaleRatioMultiplier.x,this.sizeRatio.y=this.scaleRatioMultiplier.y,this.scaleRatioMultiplier.x=1,this.scaleRatioMultiplier.y=1
}else this.desktop.actualSize=
new Vector2(window.innerWidth,window.innerHeight),b=new Vector2(this.desktop.actualResolution.x,this.desktop.actualResolution.y),this.scaleRatioMultiplier=new Vector2(this.desktop.actualSize.x/b.x,this.desktop.actualSize.y/b.y),this.enableStretchToFitOnDesktopFlag?(this.sizeRatio.x=this.scaleRatioMultiplier.x,this.sizeRatio.y=this.scaleRatioMultiplier.y,this.scaleRatioMultiplier.x=1,this.scaleRatioMultiplier.y=1):(d=Math.min(this.scaleRatioMultiplier.x,this.scaleRatioMultiplier.y),this.enableScalingLimitsOnDesktopFlag&&
(d=d.limit(this.minScalingOnDesktop,this.maxScalingOnDesktop)),this.desktop.actualSize.x=b.x*d,this.desktop.actualSize.y=b.y*d,this.scaleRatioMultiplier.x=d,this.scaleRatioMultiplier.y=d)
},resizeLayers:function(){
for(var b=0;
b<this.coreDivsToResize.length;
b++){
var d=ig.domHandler.getElementById(this.coreDivsToResize[b]);
if(ig.ua.mobile)if(this.disableStretchToFitOnMobileFlag){
var e=Math.floor(ig.sizeHandler.windowSize.x/2-ig.sizeHandler.mobile.actualSize.x/2),f=Math.floor(ig.sizeHandler.windowSize.y/
2-ig.sizeHandler.mobile.actualSize.y/2);
0>e&&(e=0);
0>f&&(f=0);
ig.domHandler.resizeOffset(d,Math.floor(ig.sizeHandler.mobile.actualSize.x),Math.floor(ig.sizeHandler.mobile.actualSize.y),e,f);
var g=!1;
if(this.portraitMode?window.innerHeight<window.innerWidth:window.innerHeight>window.innerWidth)if(this.enableStretchToFitOnAntiPortraitModeFlag)ig.domHandler.resizeOffset(d,Math.floor(window.innerWidth),Math.floor(window.innerHeight),0,0);
else{
var g=new Vector2(window.innerWidth/this.mobile.actualResolution.y,
window.innerHeight/this.mobile.actualResolution.x),e=Math.min(g.x,g.y),g=this.mobile.actualResolution.y*e,j=this.mobile.actualResolution.x*e,e=Math.floor(ig.sizeHandler.windowSize.x/2-g/2),f=Math.floor(ig.sizeHandler.windowSize.y/2-j/2);
0>e&&(e=0);
0>f&&(f=0);
ig.domHandler.resizeOffset(d,Math.floor(g),Math.floor(j),e,f)
}
}else ig.domHandler.resize(d,Math.floor(ig.sizeHandler.mobile.actualSize.x),Math.floor(ig.sizeHandler.mobile.actualSize.y));
else this.enableStretchToFitOnDesktopFlag?ig.domHandler.resize(d,
Math.floor(ig.sizeHandler.desktop.actualSize.x),Math.floor(ig.sizeHandler.desktop.actualSize.y)):(e=Math.floor(ig.sizeHandler.windowSize.x/2-ig.sizeHandler.desktop.actualSize.x/2),f=Math.floor(ig.sizeHandler.windowSize.y/2-ig.sizeHandler.desktop.actualSize.y/2),0>e&&(e=0),0>f&&(f=0),ig.domHandler.resizeOffset(d,Math.floor(ig.sizeHandler.desktop.actualSize.x),Math.floor(ig.sizeHandler.desktop.actualSize.y),e,f))
}for(var m in this.adsToResize)b=ig.domHandler.getElementById("#"+m),d=ig.domHandler.getElementById("#"+
m+"-Box"),g=(window.innerWidth-this.adsToResize[m]["box-width"])/2+"px",e=(window.innerHeight-this.adsToResize[m]["box-height"])/2+"px",b&&ig.domHandler.css(b,{
width:window.innerWidth,height:window.innerHeight
}),d&&ig.domHandler.css(d,{
left:g,top:e
});
b=ig.domHandler.getElementById("#canvas");
d=ig.domHandler.getOffsets(b);
b=d.left;
d=d.top;
g=Math.min(ig.sizeHandler.scaleRatioMultiplier.x,ig.sizeHandler.scaleRatioMultiplier.y);
for(m in this.dynamicClickableEntityDivs){
e=ig.domHandler.getElementById("#"+
m);
if(ig.ua.mobile){
var j=this.dynamicClickableEntityDivs[m].entity_pos_x,p=this.dynamicClickableEntityDivs[m].entity_pos_y,l=this.dynamicClickableEntityDivs[m].width,f=this.dynamicClickableEntityDivs[m].height;
this.disableStretchToFitOnMobileFlag?(j=Math.floor(b+j*this.scaleRatioMultiplier.x)+"px",p=Math.floor(d+p*this.scaleRatioMultiplier.y)+"px",l=Math.floor(l*this.scaleRatioMultiplier.x)+"px",f=Math.floor(f*this.scaleRatioMultiplier.y)+"px"):(j=Math.floor(j*this.sizeRatio.x)+"px",p=Math.floor(p*
this.sizeRatio.y)+"px",l=Math.floor(l*this.sizeRatio.x)+"px",f=Math.floor(f*this.sizeRatio.y)+"px")
}else j=this.dynamicClickableEntityDivs[m].entity_pos_x,p=this.dynamicClickableEntityDivs[m].entity_pos_y,l=this.dynamicClickableEntityDivs[m].width,f=this.dynamicClickableEntityDivs[m].height,this.enableStretchToFitOnDesktopFlag?(j=Math.floor(j*this.sizeRatio.x)+"px",p=Math.floor(p*this.sizeRatio.y)+"px",l=Math.floor(l*this.sizeRatio.x)+"px",f=Math.floor(f*this.sizeRatio.y)+"px"):(j=Math.floor(b+j*
this.scaleRatioMultiplier.x)+"px",p=Math.floor(d+p*this.scaleRatioMultiplier.y)+"px",l=Math.floor(l*this.scaleRatioMultiplier.x)+"px",f=Math.floor(f*this.scaleRatioMultiplier.y)+"px");
ig.domHandler.css(e,{
"float":"left",position:"absolute",left:j,top:p,width:l,height:f,"z-index":3
});
this.dynamicClickableEntityDivs[m]["font-size"]&&ig.domHandler.css(e,{
"font-size":this.dynamicClickableEntityDivs[m]["font-size"]*g+"px"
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
var b=!1,b=this.portraitMode?window.innerHeight<window.innerWidth:window.innerHeight>window.innerWidth,d=this.domHandler.getElementById("#orientate"),e=this.domHandler.getElementById("#game");
b?(this.domHandler.show(d),this.domHandler.hide(e)):(this.domHandler.show(e),this.domHandler.hide(d))
}ig.ua.mobile?(this.resize(),this.resizeAds()):this.resize()
},resizeAds:function(){
for(var b in this.adsToResize){
var d=
ig.domHandler.getElementById("#"+b),e=ig.domHandler.getElementById("#"+b+"-Box"),f=(window.innerWidth-this.adsToResize[b]["box-width"])/2+"px",g=(window.innerHeight-this.adsToResize[b]["box-height"])/2+"px";
d&&ig.domHandler.css(d,{
width:window.innerWidth,height:window.innerHeight
});
e&&ig.domHandler.css(e,{
left:f,top:g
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
var b=window.chrome||navigator.userAgent.match("CriOS"),d="ontouchstart"in document.documentElement;
if(b&&d){
var e=b=!1,f=0,g=!1;
try{
CSS.supports("overscroll-behavior-y",
"contain")&&(b=!0)
}catch(j){

}try{
if(b)return document.body.style.overscrollBehaviorY="contain"
}catch(m){

}b=document.head||document.body;
d=document.createElement("style");
d.type="text/css";
d.styleSheet?d.styleSheet.cssText="\n      ::-webkit-scrollbar {
\n        width: 500x;
\n      
}\n      ::-webkit-scrollbar-thumb {
\n        border-radius: 500px;
\n        background-color: rgba(0, 0, 0, 0.2);
\n      
}\n      body {
\n        -webkit-overflow-scrolling: auto!important;
\n      
}\n    ":d.appendChild(document.createTextNode("\n      ::-webkit-scrollbar {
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

b.appendChild(d);
try{
addEventListener("test",null,{
get passive(){
e=!0
}
})
}catch(p){

}document.addEventListener("touchstart",function(b){
1===b.touches.length&&(f=b.touches[0].clientY,g=0===window.pageYOffset)
},!!e&&{
passive:!0
});
document.addEventListener("touchmove",function(b){
var d;
if(d=g){
g=!1;
d=b.touches[0].clientY;
var e=d-f;
d=(f=d,0<e)
}if(d)return b.preventDefault()
},!!e&&{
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
},run:function(b,d){
if(this.apiAvailable[b])this.apiAvailable[b](d)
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

},init:function(b,d){
this.parent(b,d);
for(var e in b)this.soundList[e]=e,ig.music.add(b[e].path+".*",e);
d&&d.loop&&(ig.music.loop=d.loop)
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

},init:function(b,d){
this.parent(b,d);
for(var e in b){
var f=new ig.Sound(b[e].path+".*");
this.soundList[e]=f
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

},init:function(b,d){
this.parent(b,d);
for(var e in b){
var f=b[e].path,f=new Howl({
src:[f+"."+ig.Sound.FORMAT.OGG.ext,f+"."+ig.Sound.FORMAT.MP3.ext]
});
this.soundList[e]=f
}
},play:function(b){
this.stayMuteFlag||("object"===typeof b?b.play():"string"===typeof b&&this.soundList[b].play())
},stop:function(b){
this.parent(b);
"object"===typeof b?
b.stop():"string"===typeof b&&this.soundList[b].stop()
},volume:function(b){
for(var d in this.soundList){
if(0>b){
this.soundList[d].volume(0);
break
}isNaN(b)?this.soundList[d].volume(1):1<b?this.soundList[d].volume(1):this.soundList[d].volume(b)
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

},init:function(b,d){
this.parent(b,d);
for(var e in b){
var f=b[e].path,f=new Howl({
src:[f+"."+ig.Sound.FORMAT.OGG.ext,f+"."+ig.Sound.FORMAT.MP3.ext],loop:!0,autoplay:!1,onend:function(){

}.bind(this)
});
this.soundList[e]=f
}
},play:function(b){
if(!this.stayMuteFlag&&!this.bgmPlaying)if("object"===typeof b)this.bgmPlaying=
!0,b.play();
else if("string"===typeof b)this.bgmPlaying=!0,this.soundList[b].play();
else for(var d in this.soundList){
this.soundList[d].play();
this.bgmPlaying=!0;
break
}
},stop:function(b){
this.parent(b);
if(this.bgmPlaying){
for(var d in this.soundList)this.soundList[d].stop();
this.bgmPlaying=!1
}
},volume:function(b){
console.log("howler",b);
for(var d in this.soundList){
if(0>b){
this.soundList[d].volume(0);
break
}isNaN(b)?this.soundList[d].volume(1):1<b?this.soundList[d].volume(1):this.soundList[d].volume(b)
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

},jukeboxPlayer:null,pausePosition:0,premuteVolume:0,minVolume:0.001,init:function(b,d){
this.parent(b,d);
for(var e in b){
this.soundList[e]=e;
var f=b[e].path;
this.jukeboxPlayer=new jukebox.Player({
resources:[f+"."+ig.Sound.FORMAT.OGG.ext,f+"."+ig.Sound.FORMAT.MP3.ext],autoplay:!1,spritemap:{
music:{
start:b[e].startMp3,
end:b[e].endMp3,loop:!0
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
}catch(d){
console.log("Web Audio API not supported in this browser."),this.webaudio=null,this.useHTML5Audio=!0
}if(this.useHTML5Audio)if("undefined"!==typeof Audio)try{
new Audio
}catch(e){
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
var d="start",e="stop",f=this.webaudio.context.createBufferSource();
"function"!==typeof f.start&&(d="noteOn");

this.webaudio.compatibility.start=d;
"function"!==typeof f.stop&&(e="noteOff");
this.webaudio.compatibility.stop=e;
for(var g in b){
this.soundList[g]=g;
var e=b[g].path,d=e+"."+ig.Sound.FORMAT.MP3.ext,j=e+"."+ig.Sound.FORMAT.OGG.ext;
ig.ua.mobile?ig.ua.iOS&&(j=d):(e=navigator.userAgent.toLowerCase(),-1!=e.indexOf("safari")&&-1>=e.indexOf("chrome")&&(j=d),e.indexOf("win64")&&(j=d));
var m=new XMLHttpRequest;
m.open("GET",j,!0);
m.responseType="arraybuffer";
m.onload=function(){
this.webaudio.context.decodeAudioData(m.response,
function(b){
this.webaudio.buffer=b;
this.webaudio.source_loop={

};
this.bgmPlaying?this.play(null,!0):this.stop()
}.bind(this),function(){
console.log('Error decoding audio "'+j+'".')
})
}.bind(this);
m.send();
if(4==m.readyState&&"undefined"!==typeof Audio){
this.useHTML5Audio=!0;
try{
new Audio
}catch(p){
this.useHTML5Audio=!1
}this.useHTML5Audio&&(console.log("Using HTML5 Audio"),this.webaudio=null,this.audio=new Audio,this.isSupported=!0,this.initHTML5Audio(b))
}break
}
},initIOSWebAudioUnlock:function(){
if(this.webaudio){
webaudio=
this.webaudio;
var b=function(){
var d=webaudio.context,e=d.createBuffer(1,1,22050),f=d.createBufferSource();
f.buffer=e;
f.connect(d.destination);
"undefined"===typeof f.start?f.noteOn(0):f.start(0);
setTimeout(function(){
(f.playbackState===f.PLAYING_STATE||f.playbackState===f.FINISHED_STATE)&&window.removeEventListener("touchend",b,!1)
}.bind(this),0)
};
window.addEventListener("touchend",b,!1)
}
},initHTML5Audio:function(b){
if(this.useHTML5Audio&&this.audio){
var d=this.audio;
this.codecs={

};
this.codecs={
mp3:!!d.canPlayType("audio/mpeg;
").replace(/^no$/,
""),opus:!!d.canPlayType('audio/ogg;
 codecs="opus"').replace(/^no$/,""),ogg:!!d.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),wav:!!d.canPlayType('audio/wav;
 codecs="1"').replace(/^no$/,""),aac:!!d.canPlayType("audio/aac;
").replace(/^no$/,""),m4a:!!(d.canPlayType("audio/x-m4a;
")||d.canPlayType("audio/m4a;
")||d.canPlayType("audio/aac;
")).replace(/^no$/,""),mp4:!!(d.canPlayType("audio/x-mp4;
")||d.canPlayType("audio/mp4;
")||d.canPlayType("audio/aac;
")).replace(/^no$/,""),weba:!!d.canPlayType('audio/webm;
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
for(var e in b){
this.soundList[e]=e;
var f=b[e].path,d=f+"."+ig.Sound.FORMAT.OGG.ext,f=f+"."+ig.Sound.FORMAT.MP3.ext,g=null;
this.codecs[ig.Sound.FORMAT.OGG.ext.toLowerCase()]?g=d:this.codecs[ig.Sound.FORMAT.MP3.ext.toLowerCase()]&&(g=f);
if(g){
ig.ua.mobile?ig.ua.iOS&&(g=f):(b=navigator.userAgent.toLowerCase(),-1!=b.indexOf("safari")&&-1>=b.indexOf("chrome")&&(g=f));
this.audio.addEventListener("error",function(){
this.audio.error&&
4===this.audio.error.code&&(this.isSupported=!1)
},!1);
this.audio.src=g;
this.audio._pos=0;
this.audio.preload="auto";
this.audio.volume=this._volume;
this.inactiveAudio=new Audio;
this.inactiveAudio.src=g;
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
},play:function(b,d){
if(this.isSupported)if(this.bgmPlaying=!0,this.webaudio){
if(!d&&this.reinitOnPlay&&this.webaudio.source_loop.buffer==this.webaudio.buffer){
if(this.webaudio.source_loop._playing&&(this.webaudio.source_loop[this.webaudio.compatibility.stop](0),this.webaudio.source_loop._playing=!1,this.pausedTime+=this.webaudio.context.currentTime-this.webaudio.source_loop._startTime,this.pausedTime%=
this.webaudio.source_loop.buffer.duration,this.webaudio.source_loop._startTime=0,"noteOn"===this.webaudio.compatibility.start))this.webaudio.source_once[this.webaudio.compatibility.stop](0);
try{
this.webaudio.context.close();
this.webaudio.context=new this.AudioContext;
this.webaudio.gainNode=this.webaudio.context.createGain();
this.webaudio.gainNode.connect(this.webaudio.context.destination);
this.webaudio.gainNode.gain.value=this._volume;
var e="start",f="stop",g=this.webaudio.context.createBufferSource();

"function"!==typeof g.start&&(e="noteOn");
this.webaudio.compatibility.start=e;
"function"!==typeof g.stop&&(f="noteOff");
this.webaudio.compatibility.stop=f;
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
var m=this.audio;
if(!this.muteFlag)if(this.bgmPlaying=!0,isNaN(b)&&(b=0,this.pausedTime&&(b=this.pausedTime)),e=this._duration-b,this._onEndTimer&&(clearTimeout(this._onEndTimer),this._onEndTimer=null),this._onEndTimer=setTimeout(function(){
this.audio.currentTime=0;
this.audio.pause();
this.pausedTime=0;
if(this.inactiveAudio){
var b=
this.audio;
this.audio=this.inactiveAudio;
this.inactiveAudio=b
}this.play()
}.bind(this),1E3*e+this.playDelay),4===m.readyState||!m.readyState&&navigator.isCocoonJS)m.readyState=4,m.currentTime=b,m.muted=this.muteFlag||m.muted,m.volume=this._volume,setTimeout(function(){
m.play()
},0);
else{
clearTimeout(this._onEndTimer);
this._onEndTimer=null;
var p=function(){
typeof("function"==this.play)&&(this.play(),m.removeEventListener("canplaythrough",p,!1))
}.bind(this);
m.addEventListener("canplaythrough",p,!1)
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
},holeout:{
path:"media/audio/holeout"
},winSound:{
path:"media/audio/victory"
},loseSound:{
path:"media/audio/lose"
},crackSound:{
path:"media/audio/crack"
},shootSound:{
path:"media/audio/shoot"
},
star1:{
path:"media/audio/star1"
},star2:{
path:"media/audio/star2"
},star3:{
path:"media/audio/star3"
},bonus:{
path:"media/audio/bonus"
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
var d=this.bgmPlayer.jukeboxPlayer;
if(d){
null!=window.mozInnerScreenX&&/firefox/.test(navigator.userAgent.toLowerCase());
b=Boolean(window.chrome);
!window.chrome&&/safari/.test(navigator.userAgent.toLowerCase());
var e=
0.1;
ig.ua.mobile&&(e=0.115,ig.ua.android&&(e=0.45,b&&(e=0.3)));
d.settings.spritemap.music&&(b=d.settings.spritemap.music.end-e,d.getCurrentTime()>=b&&(b=d.settings.spritemap.music.start,ig.ua.android?this.forcelooped||(d.play(b,!0),this.forcelooped=!0,setTimeout(function(){
ig.soundHandler.forcelooped=!1
},e)):d.setCurrentTime(b)))
}else"ImpactMusicPlayer"==this.bgmPlayer.tagName&&(null!=window.mozInnerScreenX&&/firefox/.test(navigator.userAgent.toLowerCase()),b=Boolean(window.chrome),!window.chrome&&
/safari/.test(navigator.userAgent.toLowerCase()),e=0.1,ig.ua.mobile&&(e=0.115,ig.ua.android&&(e=0.45,b&&(e=0.3))),d=0,"mp3"==ig.soundManager.format.ext&&(d=0.05),ig.music.currentTrack&&(b=ig.music.currentTrack.duration-e,ig.music.currentTrack.currentTime>=b&&(ig.ua.android?this.forcelooped||(ig.music.currentTrack.pause(),ig.music.currentTrack.currentTime=d,ig.music.currentTrack.play(),this.forcelooped=!0,setTimeout(function(){
ig.soundHandler.forcelooped=!1
},e)):ig.music.currentTrack.currentTime=d)))
}
}
})
});

ig.baked=!0;

ig.module("plugins.handlers.visibility-handler").requires("plugins.audio.sound-handler").defines(function(){
ig.VisibilityHandler=ig.Class.extend({
version:"1.0.3",config:{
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
this.browserPrefixes.forEach(function(d){
if(this.getHiddenPropertyName(d)in document)return b=d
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
if("blur"===b.type||"focusout"===b.type){
if(b.srcElement&&"text"===b.srcElement.type)return!1;
this.isFocused=!1
}return this.systemPaused(b)
}if("focus"===b.type||"focusin"===b.type)this.isFocused=!0;
return this.systemResumed(b)
},startDelayedEventHandler:function(b){
ig.ua.mobile?this.isKaiOS()?0<this.config.handlerDelay.mobile.kaios?
window.setTimeout(function(b){
this.handleDelayedEvent(b)
}.bind(this,b),this.config.handlerDelay.mobile):this.handleDelayedEvent(b):0<this.config.handlerDelay.mobile.default?window.setTimeout(function(b){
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
},initUnset:function(b,d){
null===this.get(b)&&this.set(b,d)
},get:function(b){
if(!this.isCapable())return null;
try{
return JSON.parse(localStorage.getItem(b))
}catch(d){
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
},set:function(b,d){
if(!this.isCapable())return null;
try{
window.localStorage.setItem(b,JSON.stringify(d))
}catch(e){
console.log(e)
}
},setHighest:function(b,d){
d>this.getFloat(b)&&this.set(b,d)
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
for(var d=0;
d<this.bindings[b].length;
d++)ig.input.bind(this.bindings[b][d],b)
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
jump:[ig.KEY.W,ig.KEY.UP_ARROW],moveright:[ig.KEY.D,ig.KEY.RIGHT_ARROW],moveleft:[ig.KEY.A,ig.KEY.LEFT_ARROW],shoot:[ig.KEY.S,ig.KEY.DOWN_ARROW,ig.KEY.SPACE]
},init:function(){
for(var b in this.bindings){
this[b]=b;
for(var d=0;
d<this.bindings[b].length;
d++)ig.input.bind(this.bindings[b][d],b)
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
},bind:function(b,d){
this.bindings[b]=d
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
},clamp:function(b,d,e){
return b<d?d:b>e?e:b
},pollGamepads:function(){
if(this.isSupported){
this.leftStick.x=0;
this.leftStick.y=0;
this.rightStick.x=0;
this.rightStick.y=0;
this.list=navigator.getGamepads();
for(var b in this.bindings){
for(var d=
!1,e=0;
e<this.list.length;
e++){
var f=this.list[e];
if(f&&f.buttons&&this.buttonPressed(f.buttons[b])){
d=!0;
break
}
}d?this.buttonDown(b):this.buttonUp(b)
}for(e=0;
e<this.list.length;
e++)if((f=this.list[e])&&f.axes){
b=f.axes[ig.GAMEPADINPUT.AXIS_LEFT_JOYSTICK_X];
var d=f.axes[ig.GAMEPADINPUT.AXIS_LEFT_JOYSTICK_Y],g=f.axes[ig.GAMEPADINPUT.AXIS_RIGHT_JOYSTICK_X],f=f.axes[ig.GAMEPADINPUT.AXIS_RIGHT_JOYSTICK_Y];
this.leftStick.x+=isNaN(b)?0:b;
this.leftStick.y+=isNaN(d)?0:d;
this.rightStick.x+=isNaN(g)?0:g;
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
for(var b in this.bindings)for(var d=0;
d<this.bindings[b].length;
d++)ig.gamepadInput.bind(this.bindings[b][d],b)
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
for(var b=[],d=0;
d<ig.multitouchInput.touches.length;
d++){
var e=ig.multitouchInput.touches[d];
b.push({
x:e.x,y:e.y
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
var d=parseInt(ig.system.canvas.offsetWidth)||ig.system.realWidth,e=parseInt(ig.system.canvas.offsetHeight)||
ig.system.realHeight,d=ig.system.scale*(d/ig.system.realWidth),e=ig.system.scale*(e/ig.system.realHeight);
if(b.touches){
for(;
0<this.touches.length;
)this.touches.pop();
!this.multitouchCapable&&1<b.touches.length&&(this.multitouchCapable=!0);
var f={
left:0,top:0
};
ig.system.canvas.getBoundingClientRect&&(f=ig.system.canvas.getBoundingClientRect());
for(var g=0;
g<b.touches.length;
g++){
var j=b.touches[g];
j&&this.touches.push({
x:(j.clientX-f.left)/d,y:(j.clientY-f.top)/e
})
}
}else this.windowMove(b)
}try{
ig.soundHandler.unlockWebAudio()
}catch(m){

}
},
touchdown:function(b){
var d=parseInt(ig.system.canvas.offsetWidth)||ig.system.realWidth,e=parseInt(ig.system.canvas.offsetHeight)||ig.system.realHeight,d=ig.system.scale*(d/ig.system.realWidth),e=ig.system.scale*(e/ig.system.realHeight);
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
for(var g=0;
g<b.touches.length;
g++){
var j=b.touches[g];
j&&this.touches.push({
x:(j.clientX-f.left)/d,y:(j.clientY-f.top)/e
})
}
}
},touchup:function(b){
var d=parseInt(ig.system.canvas.offsetWidth)||ig.system.realWidth;
parseInt(ig.system.canvas.offsetHeight);
d=ig.system.scale*(d/ig.system.realWidth);
if(window.navigator.msPointerEnabled)this.windowKeyUp(b);
else{
this.lastEventUp=b;
var e={
left:0,top:0
};
ig.system.canvas.getBoundingClientRect&&(e=ig.system.canvas.getBoundingClientRect());

if(ig.ua.touchDevice){
b=(b.changedTouches[0].clientX-e.left)/d;
for(d=0;
d<this.touches.length;
d++)this.touches[d].x>=b-40&&this.touches[d].x<=b+40&&this.touches.splice(d,1)
}
}if(ig.visibilityHandler)ig.visibilityHandler.onChange("focus");
try{
ig.soundHandler.unlockWebAudio()
}catch(f){

}
},windowKeyDown:function(b){
var d=parseInt(ig.system.canvas.offsetWidth)||ig.system.realWidth,e=parseInt(ig.system.canvas.offsetHeight)||ig.system.realHeight,d=ig.system.scale*(d/ig.system.realWidth),e=ig.system.scale*
(e/ig.system.realHeight);
if(window.navigator.msPointerEnabled){
var f={
left:0,top:0
};
ig.system.canvas.getBoundingClientRect&&(f=ig.system.canvas.getBoundingClientRect());
b=b.changedTouches?b.changedTouches:[b];
for(var g=0;
g<b.length;
++g){
for(var j=b[g],m="undefined"!=typeof j.identifier?j.identifier:"undefined"!=typeof j.pointerId?j.pointerId:1,p=(j.clientX-f.left)/d,j=(j.clientY-f.top)/e,l=0;
l<this.touches.length;
++l)this.touches[l].identifier==m&&this.touches.splice(l,1);
this.touches.push({
x:p,y:j,
identifier:m
})
}for(d=0;
d<this.touches.length;
d++);

}
},windowKeyUp:function(b){
b="undefined"!=typeof b.identifier?b.identifier:"undefined"!=typeof b.pointerId?b.pointerId:1;
for(var d=0;
d<this.touches.length;
++d)this.touches[d].identifier==b&&this.touches.splice(d,1);
for(;
0<this.touches.length;
)this.touches.pop();
if(ig.visibilityHandler)ig.visibilityHandler.onChange("focus");
try{
ig.soundHandler.unlockWebAudio()
}catch(e){

}
},windowMove:function(b){
var d=parseInt(ig.system.canvas.offsetWidth)||ig.system.realWidth,
e=parseInt(ig.system.canvas.offsetHeight)||ig.system.realHeight,d=ig.system.scale*(d/ig.system.realWidth),e=ig.system.scale*(e/ig.system.realHeight),f={
left:0,top:0
};
ig.system.canvas.getBoundingClientRect&&(f=ig.system.canvas.getBoundingClientRect());
if(window.navigator.msPointerEnabled)for(var g="undefined"!=typeof b.identifier?b.identifier:"undefined"!=typeof b.pointerId?b.pointerId:1,j=0;
j<this.touches.length;
++j)if(this.touches[j].identifier==g){
var m=(b.clientY-f.top)/e;
this.touches[j].x=(b.clientX-
f.left)/d;
this.touches[j].y=m
}try{
ig.soundHandler.unlockWebAudio()
}catch(p){

}
},clear:function(){
for(var b=0;
b<this.released.length;
++b)this.released[b]&&(this.released.splice(b,1),b--)
},pollMultitouch:function(b){
!this.multitouchCapable&&1<b&&(this.multitouchCapable=!0)
},spliceFromArray:function(b,d){
for(var e=0;
e<d.length;
e++)for(var f=0;
f<b.length;
f++)b[f].identifier===d[e].identifier&&(b.splice(f,1),f--)
},updateSizeProperties:function(){
var b=parseInt(ig.system.canvas.offsetWidth)||ig.system.realWidth,
d=parseInt(ig.system.canvas.offsetHeight)||ig.system.realHeight;
this.scaleX=ig.system.scale*(b/ig.system.realWidth);
this.scaleY=ig.system.scale*(d/ig.system.realHeight)
},upgrade:function(b,d,e){
var f={
left:0,top:0
};
ig.system.canvas.getBoundingClientRect&&(f=ig.system.canvas.getBoundingClientRect());
for(var g=(e.clientX-f.left)/this.scaleX,f=(e.clientY-f.top)/this.scaleY,j=0;
j<b.length;
j++)if(void 0!==typeof b[j].identifier&&void 0!==typeof e.identifier&&e.identifier===b[j].identifier){
b.splice(j,
1);
d.push({
identifier:e.identifier,x:g,y:f
});
break
}
},updateArray:function(b,d){
var e={
left:0,top:0
};
ig.system.canvas.getBoundingClientRect&&(e=ig.system.canvas.getBoundingClientRect());
for(var f=(d.clientX-e.left)/this.scaleX,e=(d.clientY-e.top)/this.scaleY,g=0;
g<b.length;
g++)if(void 0!==typeof b[g].identifier&&void 0!==typeof d.identifier&&d.identifier===b[g].identifier){
b[g].x=f;
b[g].y=e;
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
},initUnset:function(b,d){
null===this.get(b)&&this.set(b,d)
},set:function(b,d){
this.tempData[b]=JSON.stringify(d)
},setHighest:function(b,d){
d>this.getFloat(b)&&this.set(b,d)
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
},checkOverlap:function(b,d,e,f,g){
return b.x>d+
f||b.x<d||b.y>e+g||b.y<e?!1:!0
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
d){
return"function"===typeof this.storage.set?this.storage.set(b,d):null
},assert:function(b,d,e){
if(d!==e)throw"actualValue:"+d+" not equal to testValue:"+e+" at "+b;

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
for(var d in b)this.sessionData[d]=b[d];
this.storage.set(this.storageName,b)
};
ig.Game.prototype.saveAll=function(){
var b=this.storage.get(this.storageName),
d;
for(d in b)b[d]=this.sessionData[d];
this.storage.set(this.storageName,b)
};
ig.Game.prototype.load=function(b){
return this.storage.get(this.storageName)[b]
};
ig.Game.prototype.save=function(b,d){
var e=this.storage.get(this.storageName);
e[b]=d;
this.storage.set(this.storageName,e)
}
});
ig.baked=!0;

ig.module("plugins.splash-loader").requires("impact.loader","impact.animation").defines(function(){
ig.SplashLoader=ig.Loader.extend({
tapToStartDivId:"tap-to-start",bgImg:new ig.Image("media/graphics/backgrounds/background.jpg"),titleImg:new ig.Image("media/graphics/game/title-logo.png"),barBg:new ig.Image("media/graphics/game/slider-bar-off.png"),barFill:new ig.Image("media/graphics/game/slider-bar-on.png"),init:function(b,d){
this.parent(b,d);
ig.apiHandler.run("MJSPreroll")
},end:function(){
this.parent();

this._drawStatus=1;
_SETTINGS.TapToStartAudioUnlock.Enabled?this.tapToStartDiv(function(){
ig.system.setGame(MyGame)
}):ig.system.setGame(MyGame);
this.draw()
},tapToStartDiv:function(b){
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
 font-family: arial;
'>"+_STRINGS.Splash.TapToStart+"</div></div>";
(document.getElementById("play").parentNode||document.getElementById("ajaxbar")).appendChild(this.desktopCoverDIV);
try{
"undefined"!==typeof ig.sizeHandler?"undefined"!==
typeof ig.sizeHandler.coreDivsToResize&&(ig.sizeHandler.coreDivsToResize.push("#"+this.tapToStartDivId),"function"===typeof ig.sizeHandler.reorient&&ig.sizeHandler.reorient()):"undefined"!==typeof coreDivsToResize&&(coreDivsToResize.push(this.tapToStartDivId),"function"===typeof sizeHandler&&sizeHandler())
}catch(d){
console.log(d)
}this.desktopCoverDIV.addEventListener("click",function(){
ig.soundHandler.unlockWebAudio();
this.setAttribute("style","visibility: hidden;
");
"function"===typeof b&&b()
})
}
},
setupCustomAnimation:function(){
this.animHeight=this.customAnim.height;
this.animWidth=this.customAnim.width;
this.customAnim=new ig.Animation(this.customAnim,0.025,[0,1,2,3,4,5,6,7])
},animate:function(){
ig.Timer.step();
this.customAnim.update()
},drawCheck:0,draw:function(){
this._drawStatus+=(this.status-this._drawStatus)/5;
1===this.drawCheck&&console.log("Font should be loaded before loader draw loop");
2>this.drawCheck&&this.drawCheck++;
ig.system.context.fillStyle="#000";
ig.system.context.fillRect(0,
0,ig.system.width,ig.system.height);
this.bgImg.draw(0,0);
this.titleImg.draw((ig.system.width-this.titleImg.width)/2,0.05*ig.system.height);
var b=(ig.system.width-this.barBg.width)/2,d=0.72*ig.system.height;
this.barBg.draw(b,d);
this.barFill.draw(b+(this.barBg.width-this.barFill.width)/2,d+(this.barBg.height-this.barFill.height)/2,0,0,this._drawStatus*this.barFill.width,this.barFill.height);
this.drawVersion()
},drawVersion:function(){
if("undefined"!==typeof _SETTINGS.Versioning&&null!==_SETTINGS.Versioning&&
_SETTINGS.Versioning.DrawVersion){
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
for(var d=0;
d<this.length;
++d)if(this[d]===b)return d;
return-1
});
ig.Entity.prototype.tweens=[];
ig.Entity.prototype._preTweenUpdate=ig.Entity.prototype.update;
ig.Entity.prototype.update=function(){
this._preTweenUpdate();
if(0<this.tweens.length){
for(var b=[],d=0;
d<this.tweens.length;
d++)this.tweens[d].update(),this.tweens[d].complete||b.push(this.tweens[d]);
this.tweens=
b
}
};
ig.Entity.prototype.tween=function(b,d,e){
b=new ig.Tween(this,b,d,e);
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
for(var d=0;
d<this.tweens.length;
d++)this.tweens[d].stop(b)
};
ig.Tween=function(b,d,e,f){
var g={

},j={

},m={

},p=0,l=!1,q=!1,r=!1;
this.duration=e;
this.paused=
this.complete=!1;
this.easing=ig.Tween.Easing.Linear.EaseNone;
this.onComplete=!1;
this.loop=this.delay=0;
this.loopCount=-1;
ig.merge(this,f);
this.loopNum=this.loopCount;
this.chain=function(b){
r=b
};
this.initEnd=function(b,d,e){
if("object"!==typeof d[b])e[b]=d[b];
else for(subprop in d[b])e[b]||(e[b]={

}),this.initEnd(subprop,d[b],e[b])
};
this.initStart=function(b,d,e,f){
if("object"!==typeof e[b])"undefined"!==typeof d[b]&&(f[b]=e[b]);
else for(subprop in e[b])f[b]||(f[b]={

}),"undefined"!==typeof d[b]&&this.initStart(subprop,
d[b],e[b],f[b])
};
this.start=function(){
this.paused=this.complete=!1;
this.loopNum=this.loopCount;
p=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
q=!0;
l=new ig.Timer;
for(var e in d)this.initEnd(e,d,j);
for(e in j)this.initStart(e,j,b,g),this.initDelta(e,m,b,j)
};
this.initDelta=function(b,d,e,f){
if("object"!==typeof f[b])d[b]=f[b]-e[b];
else for(subprop in f[b])d[b]||(d[b]={

}),this.initDelta(subprop,d[b],e[b],f[b])
};
this.propUpdate=function(b,d,e,f,g){
if("object"!==typeof e[b])d[b]="undefined"!=typeof e[b]?
e[b]+f[b]*g:d[b];
else for(subprop in e[b])this.propUpdate(subprop,d[b],e[b],f[b],g)
};
this.propSet=function(b,d,e){
if("object"!==typeof d[b])e[b]=d[b];
else for(subprop in d[b])e[b]||(e[b]={

}),this.propSet(subprop,d[b],e[b])
};
this.update=function(){
if(!q)return!1;
if(this.delay){
if(l.delta()<this.delay)return;
this.delay=0;
l.reset()
}if(this.paused||this.complete)return!1;
var d=(l.delta()+p)/this.duration,d=1<d?1:d,e=this.easing(d);
for(property in m)this.propUpdate(property,b,g,m,e);
if(1<=d){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
r&&r.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in g)this.propSet(property,g,b);
p=0;
l.reset();
-1!=this.loopNum&&this.loopNum--
}else if(this.loop==ig.Tween.Loop.Reverse){
d={

};
e={

};
ig.merge(d,j);
ig.merge(e,g);
ig.merge(g,d);
ig.merge(j,e);
for(property in j)this.initDelta(property,m,b,j);
p=0;
l.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
l&&l.delta&&(p+=l.delta())
};
this.resume=function(){
this.paused=
!1;
l&&l.reset&&l.reset()
};
this.stop=function(b){
b&&(this.loop=this.complete=this.paused=!1,p+=e,this.update());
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
var d,e=0.1,f=0.4;
if(0==b)return 0;
if(1==b)return 1;
f||(f=0.3);
!e||1>e?(e=1,d=f/4):d=f/(2*Math.PI)*Math.asin(1/e);
return-(e*Math.pow(2,10*(b-=1))*Math.sin(2*(b-d)*Math.PI/f))
};
ig.Tween.Easing.Elastic.EaseOut=function(b){
var d,e=0.1,f=0.4;
if(0==b)return 0;
if(1==b)return 1;
f||(f=0.3);
!e||1>e?(e=1,d=f/4):d=f/(2*Math.PI)*Math.asin(1/e);
return e*Math.pow(2,-10*b)*Math.sin(2*(b-d)*Math.PI/f)+1
};
ig.Tween.Easing.Elastic.EaseInOut=function(b){
var d,e=0.1,f=0.4;
if(0==b)return 0;
if(1==b)return 1;

f||(f=0.3);
!e||1>e?(e=1,d=f/4):d=f/(2*Math.PI)*Math.asin(1/e);
return 1>(b*=2)?-0.5*e*Math.pow(2,10*(b-=1))*Math.sin(2*(b-d)*Math.PI/f):0.5*e*Math.pow(2,-10*(b-=1))*Math.sin(2*(b-d)*Math.PI/f)+1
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
Linear:function(b,d){
var e=b.length-1,f=e*d,g=Math.floor(f),j=TWEEN.Interpolation.Utils.Linear;

return 0>d?j(b[0],b[1],f):1<d?j(b[e],b[e-1],e-f):j(b[g],b[g+1>e?e:g+1],f-g)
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
var d=b.collision.slope;
if(0<this.bounciness){
var e=
this.vel.x*d.nx+this.vel.y*d.ny;
this.vel.x=(this.vel.x-2*d.nx*e)*this.bounciness;
this.vel.y=(this.vel.y-2*d.ny*e)*this.bounciness
}else e=(this.vel.x*d.x+this.vel.y*d.y)/(d.x*d.x+d.y*d.y),this.vel.x=d.x*e,this.vel.y=d.y*e,d=Math.atan2(d.x,d.y),d>this.slopeStanding.min&&d<this.slopeStanding.max&&(this.standing=!0)
}this.pos.x=b.pos.x;
this.pos.y=b.pos.y
}
})
});
ig.baked=!0;

ig.module("plugins.tweens-handler").requires("impact.entity","plugins.tween","plugins.patches.entity-patch").defines(function(){
Array.prototype.indexOf||(Array.prototype.indexOf=function(b){
for(var e=0;
e<this.length;
++e)if(this[e]===b)return e;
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
for(var b=0,e=null;
b<this._tweens.length;
)e=this._tweens[b],e._isPlaying&&(this._systemPausedTweens.push(e),e.pause()),b++;
return!0
},onSystemResume:function(){
if(0===this._systemPausedTweens.length)return!1;
for(var b=0;
b<this._systemPausedTweens.length;
)this._systemPausedTweens[b].resume(),b++;
this._systemPausedTweens=[];
return!0
},update:function(b,e){
if(0===this._tweens.length)return!1;
var f=0;
for(b=void 0!==
b?b:ig.game.tweens.now();
f<this._tweens.length;
)this._tweens[f].update(b)||e?f++:this._tweens.splice(f,1);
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
},to:function(b,e){
this._valuesEnd=b;
void 0!==e&&(this._duration=e);
return this
},start:function(b){
if(this._isPlaying)return this;
ig.game.tweens.add(this);
this._isPlaying=!0;
this._onStartCallbackFired=!1;
this._startTime=void 0!==b?b:ig.game.tweens.now();
this._startTime+=this._delayTime;
for(var e in this._valuesEnd){
if(this._valuesEnd[e]instanceof
Array){
if(0===this._valuesEnd[e].length)continue;
this._valuesEnd[e]=[this._object[e]].concat(this._valuesEnd[e])
}void 0!==this._object[e]&&(this._valuesStart[e]=this._object[e],!1===this._valuesStart[e]instanceof Array&&(this._valuesStart[e]*=1),this._valuesStartRepeat[e]=this._valuesStart[e]||0)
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
for(var b=0,e=this._chainedTweens.length;
b<e;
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
var e,f,g;
if(b<this._startTime)return!0;
!1===this._onStartCallbackFired&&
(null!==this._onStartCallback&&this._onStartCallback.call(this._object,this._object),this._onStartCallbackFired=!0);
f=(b-this._startTime)/this._duration;
this._currentElapsed=f=1<f?1:f;
g=this._easingFunction(f);
for(e in this._valuesEnd)if(void 0!==this._valuesStart[e]){
var j=this._valuesStart[e]||0,m=this._valuesEnd[e];
m instanceof Array?this._object[e]=this._interpolationFunction(m,g):("string"===typeof m&&(m="+"===m.charAt(0)||"-"===m.charAt(0)?j+parseFloat(m):parseFloat(m)),"number"===typeof m&&
(this._object[e]=j+(m-j)*g))
}null!==this._onUpdateCallback&&this._onUpdateCallback.call(this._object,this._object,g);
if(1===f)if(0<this._repeat||0>this._repeat){
isFinite(this._repeat)&&0<this._repeat&&this._repeat--;
for(e in this._valuesStartRepeat)"string"===typeof this._valuesEnd[e]&&(this._valuesStartRepeat[e]=_valuesStartRepeat[e]+parseFloat(_valuesEnd[e])),this._yoyo&&(f=this._valuesStartRepeat[e],this._valuesStartRepeat[e]=this._valuesEnd[e],this._valuesEnd[e]=f),this._valuesStart[e]=this._valuesStartRepeat[e];

this._yoyo&&(this._reversed=!this._reversed);
this._startTime=void 0!==this._repeatDelayTime?b+this._repeatDelayTime:b+this._delayTime
}else{
null!==this._onCompleteCallback&&this._onCompleteCallback.call(this._object,this._object);
b=0;
for(e=this._chainedTweens.length;
b<e;
b++)this._chainedTweens[b].start(this._startTime+this._duration);
return!1
}return!0
}
});
var b=[1];
ig.Tween.Interpolation={
Linear:function(b,e){
var f=b.length-1,g=f*e,j=Math.floor(g),m=ig.Tween.Interpolation.Utils.Linear;
return 0>e?m(b[0],
b[1],g):1<e?m(b[f],b[f-1],f-g):m(b[j],b[j+1>f?f:j+1],g-j)
},Bezier:function(b,e){
for(var f=0,g=b.length-1,j=Math.pow,m=ig.Tween.Interpolation.Utils.Bernstein,p=0;
p<=g;
p++)f+=j(1-e,g-p)*j(e,p)*b[p]*m(g,p);
return f
},CatmullRom:function(b,e){
var f=b.length-1,g=f*e,j=Math.floor(g),m=ig.Tween.Interpolation.Utils.CatmullRom;
return b[0]===b[f]?(0>e&&(j=Math.floor(g=f*(1+e))),m(b[(j-1+f)%f],b[j],b[(j+1)%f],b[(j+2)%f],g-j)):0>e?b[0]-(m(b[0],b[0],b[1],b[1],-g)-b[0]):1<e?b[f]-(m(b[f],b[f],b[f-1],b[f-1],g-f)-
b[f]):m(b[j?j-1:0],b[j],b[f<j+1?f:j+1],b[f<j+2?f:j+2],g-j)
},Utils:{
Linear:function(b,e,f){
return(e-b)*f+b
},Bernstein:function(b,e){
var f=ig.Tween.Interpolation.Utils.Factorial;
return f(b)/f(e)/f(b-e)
},Factorial:function(d){
var e=1;
if(b[d])return b[d];
for(var f=d;
1<f;
f--)e*=f;
return b[d]=e
},CatmullRom:function(b,e,f,g,j){
b=0.5*(f-b);
g=0.5*(g-e);
var m=j*j;
return(2*e-2*f+b+g)*j*m+(-3*e+3*f-2*b-g)*m+b*j+e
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
init:function(b,d){
this.game=b;
this.levels=[];
this.currentLevel=0;
this.append(d)
},loadLevel:function(b){
for(var d in ig.sizeHandler.dynamicClickableEntityDivs){
var e=ig.domHandler.getElementById("#"+d);
ig.domHandler.hide(e)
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
var d=null;
for(i=0;
i<this.levels.length;
i++)this.levels[i]==b&&(d=i);
return 0<=d?this.loadLevel(d):!1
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
},initUnset:function(b,d){
null===this.get(b)&&this.set(b,d)
},get:function(b){
if(!this.isCapable())return null;
try{
return JSON.parse(localStorage.getItem(b))
}catch(d){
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
},set:function(b,d){
if(!this.isCapable())return null;
try{
window.localStorage.setItem(b,JSON.stringify(d))
}catch(e){
console.log(e)
}
},setHighest:function(b,d){
d>this.getFloat(b)&&this.set(b,d)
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
var d=
ig.Fullscreen.divs,e;
for(e in d)d=ig.domHandler.getElementById("#"+e),ig.domHandler.hide(d);
return this.parent(b)
}
});
ig.SizeHandler.inject({
resize:function(){
this.parent();
var b=ig.Fullscreen.divs,d;
for(d in b){
var e=Math.min(ig.sizeHandler.scaleRatioMultiplier.x,ig.sizeHandler.scaleRatioMultiplier.y),f=ig.domHandler.getElementById("#"+d),g=b[d].entity_pos_x,j=b[d].entity_pos_y,m=b[d].width,p=b[d].height,l=ig.domHandler.getElementById("#canvas"),q=ig.domHandler.getOffsets(l);
ig.ua.mobile?(l=q.left,
q=q.top,ig.sizeHandler.disableStretchToFitOnMobileFlag?(g=Math.floor(l+g*ig.sizeHandler.scaleRatioMultiplier.x)+"px",j=Math.floor(q+j*ig.sizeHandler.scaleRatioMultiplier.y)+"px",m=Math.floor(m*ig.sizeHandler.scaleRatioMultiplier.x)+"px",p=Math.floor(p*ig.sizeHandler.scaleRatioMultiplier.y)+"px"):(g=Math.floor(g*ig.sizeHandler.sizeRatio.x)+"px",j=Math.floor(j*ig.sizeHandler.sizeRatio.y)+"px",m=Math.floor(m*ig.sizeHandler.sizeRatio.x)+"px",p=Math.floor(p*ig.sizeHandler.sizeRatio.y)+"px")):(l=q.left,
q=q.top,g=Math.floor(l+g*e)+"px",j=Math.floor(q+j*e)+"px",m=Math.floor(m*e)+"px",p=Math.floor(p*e)+"px");
ig.domHandler.css(f,{
"float":"left",position:"absolute",left:g,top:j,width:m,height:p,"z-index":3
});
b[d]["font-size"]&&ig.domHandler.css(f,{
"font-size":b[d]["font-size"]*e+"px"
})
}
}
});
ig.FullscreenButton=ig.Entity.extend({
enterImage:null,exitImage:null,isReady:!1,zIndex:999999,identifier:null,prevPos:{
x:0,y:0
},invisImagePath:"media/graphics/misc/invisible.png",init:function(b,d,e){
this.parent(b,
d,e);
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
},update:function(b,d){
b=this.pos.x;
d=this.pos.y;
this.isReady&&!(this.prevPos.x===b&&this.prevPos.y===d)&&(ig.Fullscreen.divs[this.identifier]={

},ig.Fullscreen.divs[this.identifier].width=this.size.x,ig.Fullscreen.divs[this.identifier].height=this.size.y,ig.Fullscreen.divs[this.identifier].entity_pos_x=this.pos.x,ig.Fullscreen.divs[this.identifier].entity_pos_y=
this.pos.y,this.prevPos.x=b,this.prevPos.y=d)
},draw:function(){
this.isReady&&(ig.Fullscreen.isFullscreen()?this.exitImage.draw(this.pos.x,this.pos.y):this.enterImage.draw(this.pos.x,this.pos.y))
},createClickableOutboundLayer:function(){
var b=this.identifier,d=this.invisImagePath,e=ig.domHandler.create("div");
ig.domHandler.attr(e,"id",b);
ig.domHandler.attr(e,"onclick","ig.Fullscreen.toggleFullscreen()");
var f=ig.domHandler.create("a"),g=ig.domHandler.create("img");
ig.domHandler.css(g,{
width:"100%",
height:"100%"
});
ig.domHandler.attr(g,"src",d);
d=Math.min(ig.sizeHandler.scaleRatioMultiplier.x,ig.sizeHandler.scaleRatioMultiplier.y);
if(ig.ua.mobile){
var j=ig.domHandler.getElementById("#canvas"),j=ig.domHandler.getOffsets(j),m=j.left,p=j.top;
console.log(j.left);
ig.sizeHandler.disableStretchToFitOnMobileFlag?(j=Math.floor(m+this.pos.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px",p=Math.floor(p+this.pos.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px",m=Math.floor(this.size.x*ig.sizeHandler.scaleRatioMultiplier.x)+
"px",d=Math.floor(this.size.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px"):(j=Math.floor(this.pos.x*ig.sizeHandler.sizeRatio.x)+"px",p=Math.floor(this.pos.y*ig.sizeHandler.sizeRatio.y)+"px",m=Math.floor(this.size.x*ig.sizeHandler.sizeRatio.x)+"px",d=Math.floor(this.size.y*ig.sizeHandler.sizeRatio.y)+"px")
}else j=ig.domHandler.getElementById("#canvas"),j=ig.domHandler.getOffsets(j),m=j.left,p=j.top,ig.sizeHandler.enableStretchToFitOnDesktopFlag?(j=Math.floor(m+this.pos.x*ig.sizeHandler.sizeRatio.x)+
"px",p=Math.floor(p+this.pos.y*ig.sizeHandler.sizeRatio.y)+"px",m=Math.floor(this.size.x*ig.sizeHandler.sizeRatio.x)+"px",d=Math.floor(this.size.y*ig.sizeHandler.sizeRatio.y)+"px"):(j=Math.floor(m+this.pos.x*d)+"px",p=Math.floor(p+this.pos.y*d)+"px",m=Math.floor(this.size.x*d)+"px",d=Math.floor(this.size.y*d)+"px");
ig.domHandler.css(e,{
"float":"left",position:"absolute",left:j,top:p,width:m,height:d,"z-index":3
});
ig.domHandler.addEvent(e,"mousemove",ig.input.mousemove.bind(ig.input),!1);
ig.domHandler.appendChild(f,
g);
ig.domHandler.appendChild(e,f);
ig.domHandler.appendToBody(e);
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
ColorRGB=function(b,d,e,f){
this.r=b||0;
this.g=d||0;
this.b=e||0;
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
for(var b=this.r.toString(16),d=this.g.toString(16),e=this.b.toString(16);
2>b.length;
)b="0"+b;
for(;
2>d.length;
)d="0"+
d;
for(;
2>e.length;
)e="0"+e;
return"#"+b+d+e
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
},splash:new ig.Image("branding/splash1.png"),init:function(b,d,e){
this.parent(b,d,e);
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
d=this.tween({

},2.5,{
onComplete:function(){
ig.game.director.loadLevel(ig.game.director.currentLevel)
}
});
b.chain(d);
b.start();
this.currentAnim=this.anims.idle
},createClickableLayer:function(){
console.log("Build clickable layer");
this.checkClickableLayer("branding-splash",_SETTINGS.Branding.Logo.Link,_SETTINGS.Branding.Logo.NewWindow)
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==
b)return!0;
return!1
},checkClickableLayer:function(b,d,e){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",d)):this.createClickableOutboundLayer(b,d,"media/graphics/misc/invisible.png",e))
},createClickableOutboundLayer:function(b,d,e,f){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
g=$("#"+g.id);
g.css("float","left");
g.css("position","absolute");
if(ig.ua.mobile){
var j=window.innerHeight/mobileHeight,m=window.innerWidth/
mobileWidth;
g.css("left",this.pos.x*m);
g.css("top",this.pos.y*j);
g.css("width",this.size.x*m);
g.css("height",this.size.y*j)
}else j=w/2-destW/2,m=h/2-destH/2,console.log(j,m),g.css("left",j+this.pos.x*multiplier),g.css("top",m+this.pos.y*multiplier),g.css("width",this.size.x*multiplier),g.css("height",this.size.y*multiplier);
f?g.html("<a target='_blank' href='"+d+"'><img style='width:100%;
height:100%' src='"+e+"'></a>"):g.html("<a href='"+d+"'><img style='width:100%;
height:100%' src='"+e+"'></a>");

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
collides:ig.Entity.COLLIDES.NEVER,type:ig.Entity.TYPE.A,size:new Vector2(48,48),fillColor:null,zIndex:95E3,init:function(b,d,e){
this.parent(b,d,e);
!ig.global.wm&&!isNaN(e.zIndex)&&(this.zIndex=e.zIndex);
b=Math.floor(256*Math.random());
d=Math.floor(256*Math.random());
e=Math.floor(256*Math.random());
this.fillColor="rgba("+b+","+e+","+d+",1)"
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
var d="more-games",e="www.google.com",f=!1;
b.div_layer_name&&(d=b.div_layer_name);
b.link&&(e=b.link);
b.newWindow&&(f=b.newWindow);
this.createClickableLayer(d,e,f)
},createClickableLayer:function(b,
d,e){
this.identifier=b;
var f=ig.domHandler.getElementById("#"+b);
f?(ig.domHandler.show(f),ig.domHandler.attr(f,"href",d)):this.createClickableOutboundLayer(b,d,this.invisImagePath,e)
},update:function(b,d){
this.pos.x===b&&this.pos.y===d||(ig.sizeHandler.dynamicClickableEntityDivs[this.identifier]={

},ig.sizeHandler.dynamicClickableEntityDivs[this.identifier].width=this.size.x,ig.sizeHandler.dynamicClickableEntityDivs[this.identifier].height=this.size.y,ig.sizeHandler.dynamicClickableEntityDivs[this.identifier].entity_pos_x=
this.pos.x,ig.sizeHandler.dynamicClickableEntityDivs[this.identifier].entity_pos_y=this.pos.y)
},createClickableOutboundLayer:function(b,d,e,f){
var g=ig.domHandler.create("div");
ig.domHandler.attr(g,"id",b);
var j=ig.domHandler.create("a");
ig.domHandler.addEvent(g,"mousedown",function(b){
b.preventDefault()
});
f?(ig.domHandler.attr(j,"href",d),ig.domHandler.attr(j,"target","_blank")):ig.domHandler.attr(j,"href",d);
d=ig.domHandler.create("img");
ig.domHandler.css(d,{
width:"100%",height:"100%"
});
ig.domHandler.attr(d,
"src",e);
e=Math.min(ig.sizeHandler.scaleRatioMultiplier.x,ig.sizeHandler.scaleRatioMultiplier.y);
if(ig.ua.mobile){
f=ig.domHandler.getElementById("#canvas");
f=ig.domHandler.getOffsets(f);
var m=f.left,p=f.top;
console.log(f.left);
ig.sizeHandler.disableStretchToFitOnMobileFlag?(f=Math.floor(m+this.pos.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px",p=Math.floor(p+this.pos.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px",m=Math.floor(this.size.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px",e=Math.floor(this.size.y*
ig.sizeHandler.scaleRatioMultiplier.y)+"px"):(f=Math.floor(this.pos.x*ig.sizeHandler.sizeRatio.x)+"px",p=Math.floor(this.pos.y*ig.sizeHandler.sizeRatio.y)+"px",m=Math.floor(this.size.x*ig.sizeHandler.sizeRatio.x)+"px",e=Math.floor(this.size.y*ig.sizeHandler.sizeRatio.y)+"px")
}else f=ig.domHandler.getElementById("#canvas"),f=ig.domHandler.getOffsets(f),m=f.left,p=f.top,ig.sizeHandler.enableStretchToFitOnDesktopFlag?(f=Math.floor(m+this.pos.x*ig.sizeHandler.sizeRatio.x)+"px",p=Math.floor(p+this.pos.y*
ig.sizeHandler.sizeRatio.y)+"px",m=Math.floor(this.size.x*ig.sizeHandler.sizeRatio.x)+"px",e=Math.floor(this.size.y*ig.sizeHandler.sizeRatio.y)+"px"):(f=Math.floor(m+this.pos.x*e)+"px",p=Math.floor(p+this.pos.y*e)+"px",m=Math.floor(this.size.x*e)+"px",e=Math.floor(this.size.y*e)+"px");
ig.domHandler.css(g,{
"float":"left",position:"absolute",left:f,top:p,width:m,height:e,"z-index":3
});
ig.domHandler.addEvent(g,"mousemove",ig.input.mousemove.bind(ig.input),!1);
ig.domHandler.appendChild(j,d);
ig.domHandler.appendChild(g,
j);
ig.domHandler.appendToBody(g);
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
},clickableLayer:null,link:null,newWindow:!1,div_layer_name:"branding-logo",name:"brandinglogo",init:function(b,d,e){
this.parent(b,d,e);

if(!ig.global.wm){
if("undefined"==typeof wm)if(_SETTINGS.Branding.Logo.Enabled)this.size.x=_SETTINGS.Branding.Logo.Width,this.size.y=_SETTINGS.Branding.Logo.Height,this.anims.idle=new ig.Animation(this.logo,0,[0],!0),this.currentAnim=this.anims.idle,e&&e.centralize&&(this.pos.x=ig.system.width/2-this.size.x/2,console.log("centralize true ... centering branded logo ...")),_SETTINGS.Branding.Logo.LinkEnabled&&(this.link=_SETTINGS.Branding.Logo.Link,this.newWindow=_SETTINGS.Branding.Logo.NewWindow,this.clickableLayer=
new ClickableDivLayer(this));
else{
this.kill();
return
}this.div_layer_name=e.div_layer_name?e.div_layer_name:"branding-logo"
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
},_wmDrawBox:!0,_wmBoxColor:"rgba(0, 0, 255, 0.7)",init:function(b,d,e){
this.parent(b,d,e);
if(e)switch(console.log("settings found ... using that div layer name"),b=e.div_layer_name,console.log("settings.centralize:",e.centralize),e.centralize){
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
d,e){
this.logo.width=this.logo.image.width;
this.logo.height=this.logo.image.height;
this.size.x=this.logo.width;
this.size.y=this.logo.height;
this.parent(b,d,e);
this.pos.x=0.5*ig.system.width-0.5*this.size.x;
this.pos.y=0.85*ig.system.height-0.5*this.size.y;
ig.global.wm||(this.div_layer_name=e.div_layer_name?e.div_layer_name:"more-games",_SETTINGS.MoreGames.Enabled?(this.anims.idle=new ig.Animation(this.logo,0,[0],!0),this.currentAnim=this.anims.idle,_SETTINGS.MoreGames.Link&&(this.link=_SETTINGS.MoreGames.Link),
_SETTINGS.MoreGames.NewWindow&&(this.newWindow=_SETTINGS.MoreGames.NewWindow),this.clickableLayer=new ClickableDivLayer(this)):this.kill(),this._offset.x=this.offset.x,this._offset.y=this.offset.y,this._size.x=this.size.x,this._size.y=this.size.y,this.setScale(0,0),this.sst=0.01,this.tweenScale=(new ig.TweenDef(this)).to({
sst:1
},300).easing(ig.Tween.Easing.Cubic.EaseOut),this.tweenScale.start())
},show:function(){
var b=ig.domHandler.getElementById("#"+this.div_layer_name);
ig.domHandler.show(b)
},hide:function(){
var b=
ig.domHandler.getElementById("#"+this.div_layer_name);
ig.domHandler.hide(b)
},clicked:function(){

},clicking:function(){

},released:function(){

},kill:function(){
this.clickableLayer&&this.hide();
this.parent()
},draw:function(){
this.setScale(this.sst,this.sst);
var b=ig.system.context;
b.save();
b.translate(ig.system.getDrawPos(this.pos.x.round()-this.offset.x-ig.game.screen.x),ig.system.getDrawPos(this.pos.y.round()-this.offset.y-ig.game.screen.y));
b.scale(this._scale.x,this._scale.y);
this.currentAnim.draw(0,
0);
b.restore()
},setScale:function(b,d){
var e=this.size.x,f=this.size.y;
this.scale.x=b||this.scale.x;
this.scale.y=d||this.scale.y;
this._scale.x=this.scale.x/ig.system.scale;
this._scale.y=this.scale.y/ig.system.scale;
this.offset.x=this._offset.x*this._scale.x;
this.offset.y=this._offset.y*this._scale.y;
this.size.x=this._size.x*this._scale.x;
this.size.y=this._size.y*this._scale.y;
this.pos.x+=(e-this.size.x)/2;
this.pos.y+=(f-this.size.y)/2
}
})
});
ig.baked=!0;

ig.module("game.entities.opening-kitty").requires("impact.entity").defines(function(){
EntityOpeningKitty=ig.Entity.extend({
size:{
x:48,y:48
},kittyAnim:-1,kittyImage:new ig.Image("media/graphics/opening/kitty.png"),kittyTitleImage:new ig.Image("media/graphics/opening/kittytitle.png"),soundKey:"kittyopeningSound",init:function(b,d,e){
this.parent(b,d,e)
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
var b=null,d=-1;
for(a=this.objectArray.length-1;
-1<a;
a--)this.objectArray[a].zIndex>d&&(d=this.objectArray[a].zIndex,b=this.objectArray[a]);
if(null!=b)null!=this.hoveringItem?this.hoveringItem!=b&&("function"==typeof this.hoveringItem.leave&&this.hoveringItem.leave(),
"function"==typeof b.over&&b.over()):"function"==typeof b.over&&b.over(),this.hoveringItem=b,this.clickObject(b),this.objectArray=[];
else if(null!=this.hoveringItem&&"function"==typeof this.hoveringItem.leave&&(this.hoveringItem.leave(),this.hoveringItem=null),this.isReleased){
for(b=0;
b<this.clickedObjectList.length;
b++)d=this.clickedObjectList[b],"function"==typeof d.releasedOutside&&d.releasedOutside();
this.clickedObjectList=[]
}this.isFirstPressed=ig.input.pressed("click");
this.isReleased=ig.input.released("click");

this.isPressed=ig.input.state("click")
},addToClickedObjectList:function(b){
this.clickedObjectList.push(b)
},removeFromClickedObjectList:function(b){
for(var d=[],e=0;
e<this.clickedObjectList.length;
e++){
var f=this.clickedObjectList[e];
f!=b&&d.push(f)
}this.clickedObjectList=d
}
})
});
ig.baked=!0;

ig.module("game.entities.pointer-selector").requires("game.entities.pointer").defines(function(){
EntityPointerSelector=EntityPointer.extend({
zIndex:1E3,_wmDrawBox:!0,_wmBoxColor:"rgba(0, 0, 255, 0.7)",size:{
x:20,y:20
},init:function(b,d,e){
this.parent(b,d,e)
}
})
});
ig.baked=!0;

ig.module("game.entities.select").requires("impact.entity").defines(function(){
EntitySelect=ig.Entity.extend({
type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,collides:ig.Entity.COLLIDES.NEVER,canSelect:!1,canSelectTimerDuration:0.35,zIndex:99999,isHovering:!1,isSelected:!1,init:function(b,d,e){
this.parent(b,d,e);
this.canSelectTimer=new ig.Timer(this.canSelectTimerDuration)
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==b)return!0;
return!1
},checkClickableLayer:function(b,
d,e){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",d)):this.createClickableOutboundLayer(b,d,"media/graphics/misc/invisible.png",e))
},createClickableOutboundLayer:function(b,d,e,f){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("width",this.size.x*multiplier);
$("#"+g.id).css("height",this.size.y*multiplier);
$("#"+g.id).css("position","absolute");
var j=w/2-destW/2,m=h/
2-destH/2;
w==mobileWidth?($("#"+g.id).css("left",this.pos.x),$("#"+g.id).css("top",this.pos.y)):($("#"+g.id).css("left",j+this.pos.x*multiplier),$("#"+g.id).css("top",m+this.pos.y*multiplier));
f?$("#"+g.id).html("<a target='_blank' href='"+d+"'><img style='width:100%;
height:100%' src='"+e+"'></a>"):$("#"+g.id).html("<a href='"+d+"'><img style='width:100%;
height:100%' src='"+e+"'></a>");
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

ig.module("plugins.data.level-data").defines(function(){
ig.LevelData={
uiConfig:{
level1:{
holeIn:{
x:1170,y:301
},holeOut:{
x:14,y:301
},projectile:{
x:525,y:450
}
},level2:{
holeIn:{
x:1130,y:220
},holeOut:{
x:30,y:100
},projectile:{
x:565,y:480
},offsetPath:{
x:10,y:0
}
},level3:{
holeIn:{
x:1080,y:626
},holeOut:{
x:1075,y:33
},projectile:{
x:504,y:272
},offsetPath:{
x:-20,y:0
}
},level4:{
holeIn:{
x:36,y:540
},holeOut:{
x:1131,y:560
},projectile:{
x:535,y:460
},offsetPath:{
x:10,y:10
}
},level5:{
holeIn:{
x:108,y:435
},holeOut:{
x:90,y:199
},
projectile:{
x:571,y:270
},offsetPath:{
x:70,y:10
}
},level6:{
holeIn:{
x:109,y:375
},holeOut:{
x:145,y:248
},projectile:{
x:571,y:240
},offsetPath:{
x:40,y:10
}
},level7:{
holeIn:{
x:178,y:386
},holeOut:{
x:177,y:196
},projectile:{
x:625,y:270
},offsetPath:{
x:100,y:12
}
},level8:{
holeIn:{
x:1090,y:448
},holeOut:{
x:1113,y:209
},projectile:{
x:532,y:267
},offsetPath:{
x:0,y:20
}
},level9:{
holeIn:{
x:487,y:224
},holeOut:{
x:277,y:63
},projectile:{
x:573,y:289
}
},level10:{
holeIn:{
x:599,y:171
},holeOut:{
x:1031,y:69
},projectile:{
x:611,y:293
}
},
level11:{
holeIn:{
x:706,y:280
},holeOut:{
x:692,y:69
},projectile:{
x:559,y:312
}
},level12:{
holeIn:{
x:256,y:282
},holeOut:{
x:1108,y:591
},projectile:{
x:525,y:193
},offsetPath:{
x:10,y:0
}
},level13:{
holeIn:{
x:765,y:382
},holeOut:{
x:867,y:523
},projectile:{
x:567,y:185
},offsetPath:{
x:30,y:15
}
},level14:{
holeIn:{
x:991,y:340
},holeOut:{
x:1062,y:225
},projectile:{
x:434,y:273
},offsetPath:{
x:70,y:15
}
},level15:{
holeIn:{
x:1149,y:571
},holeOut:{
x:42,y:557
},projectile:{
x:565,y:232
},offsetPath:{
x:5,y:-40
}
},level16:{
holeIn:{
x:490,
y:285
},holeOut:{
x:280,y:536
},projectile:{
x:574,y:353
},offsetPath:{
x:-15,y:50
}
},level17:{
holeIn:{
x:1123,y:370
},holeOut:{
x:93,y:66
},projectile:{
x:618,y:302
},offsetPath:{
x:50,y:0
}
},level18:{
holeIn:{
x:163,y:48
},holeOut:{
x:1035,y:596
},projectile:{
x:578,y:157
},offsetPath:{
x:80,y:15
}
},level19:{
holeIn:{
x:988,y:123
},holeOut:{
x:375,y:194
},projectile:{
x:752,y:345
},offsetPath:{
x:30,y:0
}
},level20:{
holeIn:{
x:977,y:570
},holeOut:{
x:155,y:554
},projectile:{
x:655,y:298
},offsetPath:{
x:50,y:0
}
},level21:{
holeIn:{
x:114,
y:92
},holeOut:{
x:1060,y:103
},projectile:{
x:466,y:200
},offsetPath:{
x:50,y:0
}
},level22:{
holeIn:{
x:816,y:265
},holeOut:{
x:130,y:392
},projectile:{
x:730,y:514
},offsetPath:{
x:20,y:0
}
},level23:{
holeIn:{
x:55,y:570
},holeOut:{
x:67,y:449
},projectile:{
x:438,y:293
},offsetPath:{
x:10,y:0
}
},level24:{
holeIn:{
x:808,y:335
},holeOut:{
x:310,y:291
},projectile:{
x:553,y:260
},offsetPath:{
x:10,y:0
}
},level25:{
holeIn:{
x:301,y:601
},holeOut:{
x:810,y:496
},projectile:{
x:565,y:332
},offsetPath:{
x:10,y:0
}
},level26:{
holeIn:{
x:190,y:489
},
holeOut:{
x:98,y:120
},projectile:{
x:570,y:310
},offsetPath:{
x:10,y:0
}
},level27:{
holeIn:{
x:725,y:206
},holeOut:{
x:93,y:144
},projectile:{
x:372,y:415
},offsetPath:{
x:10,y:0
}
},level28:{
holeIn:{
x:698,y:356
},holeOut:{
x:853,y:56
},projectile:{
x:523,y:373
},offsetPath:{
x:-10,y:10
}
},level29:{
holeIn:{
x:836,y:120
},holeOut:{
x:122,y:131
},projectile:{
x:807,y:285
},offsetPath:{
x:20,y:0
}
},level30:{
holeIn:{
x:1038,y:485
},holeOut:{
x:260,y:190
},projectile:{
x:572,y:43
},offsetPath:{
x:25,y:-10
}
},level31:{
holeIn:{
x:253,y:156
},
holeOut:{
x:898,y:71
},projectile:{
x:588,y:357
}
},level32:{
holeIn:{
x:75,y:210
},holeOut:{
x:317,y:152
},projectile:{
x:436,y:86
},offsetPath:{
x:50,y:-10
}
}
},stringFile:function(){
return{
level1:[[{
x:59,y:350
},{
x:145,y:351
},{
x:213,y:351
},{
x:310,y:349
}],[{
x:310,y:349
},{
x:427,y:361
},{
x:302,y:179
},{
x:426,y:182
}],[{
x:426,y:182
},{
x:499,y:182
},{
x:575,y:182
},{
x:663,y:182
}],[{
x:663,y:182
},{
x:738,y:182
},{
x:820,y:182
},{
x:896,y:187
}],[{
x:896,y:187
},{
x:980,y:191
},{
x:867,y:360
},{
x:1011,y:350
}],[{
x:1010,y:350
},{
x:1074,y:350
},
{
x:1138,y:350
},{
x:1221,y:350
}]],level2:[[{
x:69,y:144
},{
x:101,y:204
},{
x:147,y:279
},{
x:195,y:363
}],[{
x:195,y:363
},{
x:220,y:413
},{
x:267,y:483
},{
x:325,y:582
}],[{
x:325,y:582
},{
x:370,y:646
},{
x:402,y:577
},{
x:487,y:438
}],[{
x:487,y:438
},{
x:522,y:374
},{
x:551,y:315
},{
x:609,y:222
}],[{
x:609,y:222
},{
x:675,y:91
},{
x:709,y:215
},{
x:771,y:301
}],[{
x:771,y:301
},{
x:809,y:359
},{
x:845,y:417
},{
x:904,y:522
}],[{
x:904,y:520
},{
x:989,y:660
},{
x:1025,y:588
},{
x:1072,y:497
}],[{
x:1072,y:497
},{
x:1111,y:411
},{
x:1136,y:345
},{
x:1171,y:265
}]],
level3:[[{
x:1150,y:80
},{
x:1065,y:80
},{
x:950,y:80
},{
x:900,y:80
}],[{
x:900,y:80
},{
x:800,y:80
},{
x:700,y:80
},{
x:650,y:80
}],[{
x:650,y:80
},{
x:550,y:80
},{
x:450,y:80
},{
x:400,y:80
}],[{
x:400,y:80
},{
x:238,y:80
},{
x:195,y:65
},{
x:200,y:154
}],[{
x:200,y:150
},{
x:195,y:238
},{
x:253,y:202
},{
x:400,y:211
}],[{
x:400,y:211
},{
x:500,y:211
},{
x:600,y:211
},{
x:650,y:211
}],[{
x:650,y:211
},{
x:750,y:211
},{
x:850,y:211
},{
x:900,y:211
}],[{
x:900,y:211
},{
x:1053,y:214
},{
x:1123,y:197
},{
x:1122,y:258
}],[{
x:1123,y:258
},{
x:1122,y:340
},{
x:1120,
y:392
},{
x:1120,y:498
}],[{
x:1119,y:498
},{
x:1122,y:553
},{
x:1063,y:526
},{
x:900,y:533
}],[{
x:900,y:533
},{
x:800,y:533
},{
x:700,y:533
},{
x:650,y:533
}],[{
x:650,y:533
},{
x:550,y:533
},{
x:450,y:533
},{
x:400,y:533
}],[{
x:400,y:533
},{
x:238,y:533
},{
x:195,y:518
},{
x:200,y:615
}],[{
x:200,y:615
},{
x:195,y:703
},{
x:253,y:667
},{
x:400,y:676
}],[{
x:400,y:676
},{
x:500,y:676
},{
x:600,y:676
},{
x:650,y:676
}],[{
x:650,y:676
},{
x:750,y:676
},{
x:850,y:676
},{
x:900,y:676
}],[{
x:900,y:676
},{
x:950,y:676
},{
x:1065,y:676
},{
x:1150,y:676
}]],level4:[[{
x:1170,
y:600
},{
x:1170,y:500
},{
x:1170,y:400
},{
x:1170,y:350
}],[{
x:1170,y:350
},{
x:1170,y:253
},{
x:1192,y:113
},{
x:1125,y:117
}],[{
x:1125,y:117
},{
x:947,y:104
},{
x:949,y:108
},{
x:948,y:192
}],[{
x:948,y:192
},{
x:959,y:332
},{
x:961,y:333
},{
x:812,y:325
}],[{
x:812,y:325
},{
x:760,y:318
},{
x:819,y:125
},{
x:769,y:123
}],[{
x:769,y:123
},{
x:696,y:121
},{
x:601,y:121
},{
x:523,y:121
}],[{
x:523,y:121
},{
x:436,y:110
},{
x:527,y:341
},{
x:465,y:339
}],[{
x:465,y:339
},{
x:308,y:339
},{
x:309,y:339
},{
x:309,y:218
}],[{
x:309,y:218
},{
x:308,y:110
},{
x:308,y:110
},
{
x:143,y:110
}],[{
x:143,y:110
},{
x:74,y:110
},{
x:74,y:110
},{
x:74,y:325
}],[{
x:74,y:325
},{
x:74,y:425
},{
x:74,y:525
},{
x:74,y:575
}]],level5:[[{
x:70,y:236
},{
x:147,y:236
},{
x:230,y:236
},{
x:320,y:236
}],[{
x:320,y:236
},{
x:529,y:246
},{
x:344,y:104
},{
x:492,y:109
}],[{
x:492,y:109
},{
x:583,y:111
},{
x:661,y:115
},{
x:748,y:114
}],[{
x:748,y:114
},{
x:891,y:124
},{
x:732,y:273
},{
x:887,y:264
}],[{
x:887,y:264
},{
x:1087,y:265
},{
x:1094,y:274
},{
x:1094,y:334
}],[{
x:1094,y:334
},{
x:1089,y:444
},{
x:1120,y:480
},{
x:963,y:466
}],[{
x:963,y:466
},
{
x:783,y:463
},{
x:782,y:471
},{
x:783,y:544
}],[{
x:783,y:544
},{
x:788,y:628
},{
x:740,y:606
},{
x:557,y:606
}],[{
x:557,y:606
},{
x:357,y:620
},{
x:479,y:469
},{
x:401,y:473
}],[{
x:401,y:473
},{
x:312,y:473
},{
x:201,y:473
},{
x:91,y:473
}]],level6:[[{
x:156,y:284
},{
x:202,y:192
},{
x:245,y:130
},{
x:290,y:79
}],[{
x:290,y:79
},{
x:341,y:16
},{
x:376,y:102
},{
x:437,y:213
}],[{
x:437,y:213
},{
x:519,y:347
},{
x:546,y:202
},{
x:576,y:130
}],[{
x:576,y:130
},{
x:627,y:-10
},{
x:694,y:77
},{
x:725,y:178
}],[{
x:725,y:178
},{
x:801,y:370
},{
x:838,y:237
},{
x:863,
y:183
}],[{
x:863,y:183
},{
x:935,y:-5
},{
x:982,y:47
},{
x:1011,y:106
}],[{
x:1011,y:106
},{
x:1055,y:178
},{
x:1122,y:261
},{
x:1121,y:331
}],[{
x:1121,y:331
},{
x:1117,y:393
},{
x:1092,y:479
},{
x:1038,y:566
}],[{
x:1038,y:566
},{
x:990,y:633
},{
x:941,y:732
},{
x:886,y:589
}],[{
x:886,y:589
},{
x:853,y:531
},{
x:806,y:336
},{
x:741,y:455
}],[{
x:741,y:455
},{
x:695,y:593
},{
x:663,y:680
},{
x:631,y:674
}],[{
x:631,y:674
},{
x:551,y:683
},{
x:574,y:535
},{
x:529,y:457
}],[{
x:529,y:456
},{
x:499,y:386
},{
x:413,y:393
},{
x:388,y:534
}],[{
x:388,y:534
},{
x:372,
y:599
},{
x:356,y:751
},{
x:258,y:584
}],[{
x:258,y:585
},{
x:214,y:523
},{
x:165,y:468
},{
x:122,y:417
}]],level7:[[{
x:127,y:233
},{
x:233,y:233
},{
x:300,y:231
},{
x:359,y:234
}],[{
x:359,y:234
},{
x:418,y:233
},{
x:522,y:255
},{
x:573,y:153
}],[{
x:573,y:153
},{
x:640,y:1
},{
x:666,y:115
},{
x:727,y:198
}],[{
x:727,y:198
},{
x:756,y:256
},{
x:868,y:254
},{
x:961,y:262
}],[{
x:961,y:262
},{
x:1095,y:290
},{
x:952,y:353
},{
x:884,y:400
}],[{
x:884,y:400
},{
x:811,y:438
},{
x:968,y:650
},{
x:852,y:620
}],[{
x:853,y:620
},{
x:778,y:615
},{
x:706,y:537
},{
x:618,y:540
}],
[{
x:618,y:540
},{
x:550,y:557
},{
x:446,y:664
},{
x:396,y:632
}],[{
x:396,y:632
},{
x:321,y:609
},{
x:499,y:449
},{
x:373,y:433
}],[{
x:373,y:433
},{
x:325,y:420
},{
x:237,y:420
},{
x:126,y:423
}]],level8:[[{
x:1166,y:238
},{
x:1121,y:197
},{
x:1036,y:82
},{
x:968,y:80
}],[{
x:968,y:80
},{
x:901,y:80
},{
x:824,y:80
},{
x:715,y:80
}],[{
x:715,y:80
},{
x:648,y:80
},{
x:559,y:80
},{
x:475,y:80
}],[{
x:475,y:80
},{
x:270,y:87
},{
x:282,y:81
},{
x:239,y:133
}],[{
x:239,y:133
},{
x:145,y:246
},{
x:79,y:319
},{
x:159,y:319
}],[{
x:159,y:319
},{
x:348,y:324
},{
x:287,y:324
},
{
x:370,y:238
}],[{
x:370,y:238
},{
x:406,y:196
},{
x:408,y:196
},{
x:597,y:196
}],[{
x:597,y:196
},{
x:676,y:196
},{
x:746,y:196
},{
x:842,y:196
}],[{
x:842,y:196
},{
x:889,y:195
},{
x:901,y:213
},{
x:1008,y:339
}],[{
x:1008,y:339
},{
x:1041,y:381
},{
x:1023,y:394
},{
x:861,y:522
}],[{
x:861,y:522
},{
x:821,y:530
},{
x:754,y:522
},{
x:618,y:522
}],[{
x:618,y:522
},{
x:519,y:522
},{
x:401,y:522
},{
x:383,y:499
}],[{
x:383,y:499
},{
x:309,y:403
},{
x:351,y:407
},{
x:183,y:406
}],[{
x:183,y:406
},{
x:71,y:402
},{
x:161,y:484
},{
x:225,y:555
}],[{
x:225,y:555
},{
x:287,
y:622
},{
x:289,y:624
},{
x:455,y:628
}],[{
x:455,y:628
},{
x:537,y:628
},{
x:611,y:628
},{
x:704,y:628
}],[{
x:704,y:628
},{
x:775,y:628
},{
x:843,y:628
},{
x:959,y:628
}],[{
x:959,y:628
},{
x:1018,y:628
},{
x:1017,y:625
},{
x:1134,y:489
}]],level9:[[{
x:323,y:109
},{
x:323,y:185
},{
x:320,y:259
},{
x:320,y:334
}],[{
x:320,y:334
},{
x:318,y:415
},{
x:322,y:494
},{
x:335,y:560
}],[{
x:335,y:559
},{
x:350,y:637
},{
x:400,y:682
},{
x:510,y:682
}],[{
x:510,y:682
},{
x:608,y:688
},{
x:694,y:678
},{
x:757,y:657
}],[{
x:757,y:657
},{
x:841,y:624
},{
x:896,y:593
},{
x:935,
y:503
}],[{
x:935,y:503
},{
x:958,y:433
},{
x:971,y:370
},{
x:938,y:269
}],[{
x:938,y:269
},{
x:916,y:199
},{
x:853,y:124
},{
x:788,y:90
}],[{
x:788,y:90
},{
x:684,y:43
},{
x:598,y:60
},{
x:546,y:92
}],[{
x:546,y:92
},{
x:476,y:127
},{
x:430,y:189
},{
x:406,y:274
}],[{
x:406,y:274
},{
x:376,y:397
},{
x:413,y:470
},{
x:458,y:506
}],[{
x:458,y:506
},{
x:535,y:566
},{
x:627,y:576
},{
x:685,y:556
}],[{
x:685,y:556
},{
x:774,y:530
},{
x:846,y:447
},{
x:845,y:380
}],[{
x:845,y:380
},{
x:855,y:321
},{
x:799,y:226
},{
x:735,y:200
}],[{
x:735,y:200
},{
x:641,y:163
},{
x:571,
y:201
},{
x:541,y:270
}]],level10:[[{
x:1080,y:118
},{
x:1080,y:200
},{
x:1080,y:267
},{
x:1080,y:367
}],[{
x:1080,y:367
},{
x:1080,y:438
},{
x:1089,y:602
},{
x:1069,y:605
}],[{
x:1069,y:605
},{
x:1046,y:620
},{
x:883,y:620
},{
x:830,y:620
}],[{
x:830,y:620
},{
x:765,y:620
},{
x:686,y:620
},{
x:590,y:620
}],[{
x:590,y:620
},{
x:512,y:620
},{
x:439,y:620
},{
x:352,y:620
}],[{
x:352,y:620
},{
x:202,y:620
},{
x:270,y:591
},{
x:345,y:477
}],[{
x:345,y:477
},{
x:390,y:417
},{
x:435,y:360
},{
x:489,y:294
}],[{
x:489,y:294
},{
x:550,y:216
},{
x:601,y:137
},{
x:648,y:137
}],
[{
x:648,y:137
},{
x:692,y:139
},{
x:710,y:179
},{
x:790,y:303
}],[{
x:790,y:303
},{
x:816,y:346
},{
x:847,y:399
},{
x:902,y:492
}],[{
x:902,y:492
},{
x:943,y:552
},{
x:862,y:531
},{
x:731,y:534
}],[{
x:731,y:534
},{
x:656,y:534
},{
x:586,y:534
},{
x:495,y:534
}],[{
x:495,y:534
},{
x:387,y:534
},{
x:424,y:512
},{
x:518,y:390
}],[{
x:518,y:390
},{
x:555,y:343
},{
x:601,y:278
},{
x:649,y:217
}]],level11:[[{
x:744,y:118
},{
x:808,y:151
},{
x:886,y:195
},{
x:952,y:231
}],[{
x:952,y:231
},{
x:1030,y:280
},{
x:1086,y:351
},{
x:1096,y:426
}],[{
x:1096,y:426
},{
x:1102,
y:505
},{
x:1071,y:592
},{
x:977,y:629
}],[{
x:977,y:629
},{
x:904,y:653
},{
x:834,y:666
},{
x:733,y:666
}],[{
x:733,y:666
},{
x:636,y:664
},{
x:566,y:649
},{
x:498,y:630
}],[{
x:498,y:630
},{
x:400,y:601
},{
x:336,y:551
},{
x:292,y:493
}],[{
x:292,y:493
},{
x:250,y:435
},{
x:235,y:371
},{
x:260,y:268
}],[{
x:260,y:268
},{
x:295,y:153
},{
x:382,y:134
},{
x:444,y:132
}],[{
x:444,y:132
},{
x:535,y:126
},{
x:628,y:147
},{
x:681,y:170
}],[{
x:681,y:170
},{
x:737,y:191
},{
x:790,y:225
},{
x:897,y:300
}],[{
x:897,y:300
},{
x:961,y:366
},{
x:1042,y:420
},{
x:977,y:514
}],
[{
x:977,y:514
},{
x:945,y:560
},{
x:868,y:578
},{
x:753,y:575
}],[{
x:753,y:575
},{
x:652,y:566
},{
x:571,y:543
},{
x:508,y:508
}],[{
x:506,y:507
},{
x:432,y:452
},{
x:433,y:361
},{
x:530,y:300
}],[{
x:530,y:300
},{
x:616,y:254
},{
x:692,y:294
},{
x:756,y:328
}]],level12:[[{
x:1150,y:640
},{
x:1050,y:640
},{
x:950,y:640
},{
x:910,y:640
}],[{
x:910,y:640
},{
x:810,y:640
},{
x:710,y:640
},{
x:670,y:640
}],[{
x:670,y:640
},{
x:570,y:640
},{
x:470,y:640
},{
x:430,y:640
}],[{
x:430,y:640
},{
x:330,y:640
},{
x:220,y:643
},{
x:189,y:643
}],[{
x:183,y:644
},{
x:111,y:639
},
{
x:58,y:519
},{
x:240,y:530
}],[{
x:240,y:530
},{
x:340,y:530
},{
x:440,y:530
},{
x:480,y:530
}],[{
x:480,y:530
},{
x:580,y:530
},{
x:680,y:530
},{
x:720,y:530
}],[{
x:720,y:530
},{
x:820,y:530
},{
x:920,y:530
},{
x:960,y:530
}],[{
x:961,y:530
},{
x:1093,y:533
},{
x:1054,y:525
},{
x:1058,y:377
}],[{
x:1058,y:375
},{
x:1058,y:306
},{
x:1058,y:214
},{
x:1058,y:130
}],[{
x:1059,y:129
},{
x:1053,y:66
},{
x:1031,y:74
},{
x:840,y:70
}],[{
x:840,y:70
},{
x:740,y:70
},{
x:640,y:70
},{
x:600,y:70
}],[{
x:600,y:70
},{
x:500,y:70
},{
x:400,y:70
},{
x:360,y:70
}],[{
x:360,y:70
},
{
x:172,y:69
},{
x:149,y:59
},{
x:148,y:105
}],[{
x:148,y:105
},{
x:148,y:205
},{
x:144,y:286
},{
x:148,y:345
}],[{
x:147,y:344
},{
x:150,y:449
},{
x:154,y:424
},{
x:320,y:428
}],[{
x:320,y:428
},{
x:420,y:428
},{
x:520,y:428
},{
x:580,y:428
}],[{
x:580,y:428
},{
x:680,y:428
},{
x:780,y:428
},{
x:820,y:428
}],[{
x:820,y:428
},{
x:934,y:431
},{
x:931,y:420
},{
x:926,y:259
}],[{
x:926,y:259
},{
x:935,y:135
},{
x:880,y:175
},{
x:761,y:166
}],[{
x:762,y:168
},{
x:674,y:168
},{
x:614,y:168
},{
x:542,y:168
}],[{
x:542,y:168
},{
x:460,y:168
},{
x:393,y:168
},{
x:305,y:167
}],
[{
x:305,y:167
},{
x:210,y:168
},{
x:194,y:308
},{
x:297,y:331
}]],level13:[[{
x:887,y:555
},{
x:824,y:618
},{
x:755,y:642
},{
x:672,y:660
}],[{
x:672,y:660
},{
x:614,y:666
},{
x:512,y:678
},{
x:435,y:651
}],[{
x:435,y:651
},{
x:360,y:621
},{
x:306,y:578
},{
x:286,y:472
}],[{
x:286,y:472
},{
x:271,y:392
},{
x:278,y:301
},{
x:311,y:235
}],[{
x:311,y:235
},{
x:339,y:180
},{
x:383,y:129
},{
x:462,y:75
}],[{
x:462,y:75
},{
x:539,y:43
},{
x:635,y:42
},{
x:710,y:62
}],[{
x:710,y:62
},{
x:778,y:85
},{
x:847,y:113
},{
x:894,y:206
}],[{
x:894,y:206
},{
x:925,y:279
},{
x:943,
y:371
},{
x:886,y:445
}],[{
x:886,y:445
},{
x:843,y:513
},{
x:779,y:569
},{
x:697,y:585
}],[{
x:697,y:585
},{
x:614,y:607
},{
x:533,y:616
},{
x:451,y:559
}],[{
x:451,y:559
},{
x:348,y:487
},{
x:307,y:388
},{
x:368,y:387
}],[{
x:368,y:387
},{
x:422,y:374
},{
x:452,y:490
},{
x:555,y:503
}],[{
x:555,y:504
},{
x:630,y:512
},{
x:741,y:521
},{
x:779,y:418
}]],level14:[[{
x:1042,y:258
},{
x:964,y:259
},{
x:878,y:258
},{
x:799,y:258
}],[{
x:799,y:258
},{
x:702,y:258
},{
x:717,y:156
},{
x:625,y:100
}],[{
x:625,y:100
},{
x:537,y:48
},{
x:459,y:46
},{
x:395,y:49
}],[{
x:395,
y:49
},{
x:297,y:53
},{
x:229,y:98
},{
x:191,y:161
}],[{
x:191,y:161
},{
x:147,y:229
},{
x:118,y:297
},{
x:118,y:383
}],[{
x:118,y:383
},{
x:116,y:460
},{
x:154,y:528
},{
x:201,y:597
}],[{
x:201,y:597
},{
x:236,y:639
},{
x:306,y:674
},{
x:416,y:674
}],[{
x:416,y:674
},{
x:482,y:673
},{
x:587,y:657
},{
x:650,y:614
}],[{
x:650,y:614
},{
x:776,y:523
},{
x:653,y:407
},{
x:616,y:477
}],[{
x:616,y:477
},{
x:560,y:538
},{
x:491,y:567
},{
x:391,y:552
}],[{
x:391,y:552
},{
x:303,y:535
},{
x:254,y:498
},{
x:234,y:399
}],[{
x:234,y:399
},{
x:224,y:329
},{
x:254,y:249
},{
x:345,
y:196
}],[{
x:345,y:196
},{
x:429,y:147
},{
x:501,y:146
},{
x:569,y:198
}],[{
x:569,y:198
},{
x:672,y:281
},{
x:583,y:369
},{
x:726,y:369
}],[{
x:726,y:369
},{
x:830,y:372
},{
x:882,y:372
},{
x:971,y:374
}]],level15:[[{
x:84,y:648
},{
x:106,y:585
},{
x:143,y:500
},{
x:176,y:426
}],[{
x:176,y:426
},{
x:205,y:354
},{
x:240,y:286
},{
x:270,y:215
}],[{
x:270,y:215
},{
x:318,y:44
},{
x:347,y:206
},{
x:373,y:273
}],[{
x:373,y:273
},{
x:413,y:405
},{
x:475,y:465
},{
x:383,y:458
}],[{
x:383,y:458
},{
x:286,y:459
},{
x:288,y:453
},{
x:292,y:599
}],[{
x:292,y:599
},{
x:295,
y:652
},{
x:307,y:634
},{
x:525,y:637
}],[{
x:525,y:637
},{
x:572,y:636
},{
x:645,y:637
},{
x:772,y:636
}],[{
x:772,y:636
},{
x:974,y:634
},{
x:977,y:640
},{
x:978,y:593
}],[{
x:978,y:593
},{
x:963,y:457
},{
x:1007,y:457
},{
x:868,y:465
}],[{
x:868,y:465
},{
x:801,y:470
},{
x:837,y:452
},{
x:902,y:286
}],[{
x:902,y:286
},{
x:972,y:73
},{
x:987,y:177
},{
x:1012,y:224
}],[{
x:1012,y:224
},{
x:1040,y:301
},{
x:1067,y:352
},{
x:1094,y:432
}],[{
x:1094,y:432
},{
x:1125,y:501
},{
x:1145,y:555
},{
x:1188,y:651
}]],level16:[[{
x:347,y:535
},{
x:293,y:455
},{
x:272,y:397
},
{
x:299,y:302
}],[{
x:299,y:302
},{
x:323,y:245
},{
x:373,y:164
},{
x:433,y:114
}],[{
x:433,y:114
},{
x:502,y:71
},{
x:565,y:62
},{
x:646,y:60
}],[{
x:646,y:60
},{
x:697,y:60
},{
x:794,y:56
},{
x:881,y:96
}],[{
x:881,y:96
},{
x:952,y:134
},{
x:996,y:185
},{
x:1036,y:267
}],[{
x:1037,y:266
},{
x:1112,y:442
},{
x:1117,y:439
},{
x:1023,y:459
}],[{
x:1023,y:459
},{
x:942,y:464
},{
x:991,y:319
},{
x:906,y:244
}],[{
x:906,y:244
},{
x:835,y:186
},{
x:770,y:152
},{
x:695,y:154
}],[{
x:695,y:154
},{
x:535,y:148
},{
x:491,y:189
},{
x:462,y:229
}],[{
x:462,y:229
},{
x:417,y:285
},
{
x:412,y:390
},{
x:449,y:454
}],[{
x:449,y:454
},{
x:486,y:536
},{
x:559,y:564
},{
x:641,y:562
}],[{
x:641,y:562
},{
x:729,y:562
},{
x:819,y:537
},{
x:844,y:483
}],[{
x:845,y:483
},{
x:895,y:377
},{
x:849,y:307
},{
x:786,y:285
}],[{
x:786,y:283
},{
x:691,y:232
},{
x:605,y:232
},{
x:556,y:281
}]],level17:[[{
x:94,y:112
},{
x:62,y:207
},{
x:109,y:298
},{
x:210,y:219
}],[{
x:210,y:219
},{
x:237,y:195
},{
x:389,y:110
},{
x:265,y:301
}],[{
x:265,y:301
},{
x:235,y:351
},{
x:183,y:440
},{
x:186,y:507
}],[{
x:186,y:507
},{
x:193,y:650
},{
x:293,y:499
},{
x:317,y:433
}],
[{
x:317,y:433
},{
x:345,y:373
},{
x:374,y:306
},{
x:412,y:204
}],[{
x:412,y:204
},{
x:473,y:96
},{
x:544,y:163
},{
x:500,y:265
}],[{
x:500,y:265
},{
x:466,y:360
},{
x:445,y:407
},{
x:410,y:495
}],[{
x:410,y:495
},{
x:375,y:596
},{
x:428,y:631
},{
x:552,y:625
}],[{
x:552,y:625
},{
x:618,y:621
},{
x:724,y:609
},{
x:766,y:526
}],[{
x:766,y:526
},{
x:800,y:464
},{
x:820,y:383
},{
x:842,y:320
}],[{
x:842,y:320
},{
x:865,y:236
},{
x:918,y:133
},{
x:972,y:186
}],[{
x:972,y:186
},{
x:1009,y:258
},{
x:969,y:344
},{
x:945,y:415
}],[{
x:945,y:415
},{
x:921,y:474
},{
x:883,y:629
},
{
x:975,y:594
}],[{
x:975,y:594
},{
x:1026,y:568
},{
x:1082,y:503
},{
x:1119,y:418
}]],level18:[[{
x:1E3,y:630
},{
x:900,y:630
},{
x:800,y:630
},{
x:760,y:630
}],[{
x:760,y:630
},{
x:660,y:630
},{
x:560,y:630
},{
x:520,y:630
}],[{
x:520,y:630
},{
x:420,y:630
},{
x:320,y:630
},{
x:280,y:630
}],[{
x:280,y:630
},{
x:145,y:618
},{
x:143,y:541
},{
x:270,y:540
}],[{
x:270,y:540
},{
x:370,y:540
},{
x:470,y:540
},{
x:510,y:540
}],[{
x:510,y:540
},{
x:610,y:540
},{
x:710,y:540
},{
x:750,y:540
}],[{
x:750,y:540
},{
x:849,y:540
},{
x:913,y:540
},{
x:993,y:532
}],[{
x:993,y:532
},
{
x:1076,y:520
},{
x:1078,y:440
},{
x:890,y:440
}],[{
x:890,y:440
},{
x:790,y:440
},{
x:690,y:440
},{
x:650,y:440
}],[{
x:650,y:440
},{
x:550,y:440
},{
x:450,y:440
},{
x:410,y:440
}],[{
x:410,y:440
},{
x:310,y:440
},{
x:210,y:440
},{
x:189,y:412
}],[{
x:189,y:412
},{
x:148,y:363
},{
x:236,y:337
},{
x:360,y:340
}],[{
x:360,y:340
},{
x:460,y:340
},{
x:560,y:340
},{
x:600,y:340
}],[{
x:600,y:340
},{
x:700,y:340
},{
x:800,y:340
},{
x:840,y:340
}],[{
x:841,y:340
},{
x:962,y:340
},{
x:1017,y:344
},{
x:1015,y:247
}],[{
x:1015,y:247
},{
x:1025,y:83
},{
x:973,y:83
},{
x:871,
y:83
}],[{
x:869,y:83
},{
x:781,y:83
},{
x:713,y:83
},{
x:636,y:83
}],[{
x:636,y:83
},{
x:536,y:83
},{
x:453,y:83
},{
x:389,y:83
}],[{
x:390,y:83
},{
x:308,y:83
},{
x:211,y:83
},{
x:135,y:83
}]],level19:[[{
x:394,y:246
},{
x:387,y:409
},{
x:395,y:451
},{
x:335,y:448
}],[{
x:335,y:448
},{
x:201,y:443
},{
x:206,y:465
},{
x:211,y:308
}],[{
x:211,y:308
},{
x:221,y:129
},{
x:205,y:102
},{
x:261,y:107
}],[{
x:261,y:107
},{
x:323,y:108
},{
x:409,y:108
},{
x:496,y:108
}],[{
x:496,y:108
},{
x:562,y:108
},{
x:661,y:108
},{
x:737,y:108
}],[{
x:737,y:108
},{
x:910,y:101
},{
x:803,
y:158
},{
x:736,y:225
}],[{
x:736,y:225
},{
x:678,y:282
},{
x:624,y:321
},{
x:564,y:378
}],[{
x:564,y:378
},{
x:507,y:429
},{
x:471,y:459
},{
x:385,y:528
}],[{
x:385,y:528
},{
x:306,y:585
},{
x:317,y:596
},{
x:503,y:594
}],[{
x:503,y:594
},{
x:577,y:593
},{
x:643,y:593
},{
x:740,y:593
}],[{
x:740,y:593
},{
x:825,y:593
},{
x:902,y:593
},{
x:974,y:593
}],[{
x:974,y:593
},{
x:1005,y:591
},{
x:1010,y:604
},{
x:1006,y:382
}],[{
x:1006,y:382
},{
x:1006,y:301
},{
x:1006,y:232
},{
x:1006,y:171
}]],level20:[[{
x:152,y:602
},{
x:239,y:607
},{
x:309,y:607
},{
x:389,y:605
}],
[{
x:389,y:605
},{
x:496,y:565
},{
x:414,y:478
},{
x:335,y:448
}],[{
x:335,y:448
},{
x:255,y:409
},{
x:260,y:338
},{
x:304,y:246
}],[{
x:304,y:246
},{
x:340,y:176
},{
x:417,y:122
},{
x:482,y:100
}],[{
x:482,y:100
},{
x:558,y:79
},{
x:629,y:80
},{
x:718,y:89
}],[{
x:718,y:89
},{
x:794,y:95
},{
x:870,y:124
},{
x:935,y:182
}],[{
x:935,y:182
},{
x:993,y:246
},{
x:1043,y:311
},{
x:1017,y:402
}],[{
x:1017,y:402
},{
x:989,y:484
},{
x:929,y:578
},{
x:877,y:557
}],[{
x:877,y:557
},{
x:801,y:505
},{
x:922,y:448
},{
x:914,y:344
}],[{
x:914,y:344
},{
x:914,y:270
},{
x:851,y:206
},
{
x:767,y:188
}],[{
x:767,y:188
},{
x:704,y:177
},{
x:605,y:179
},{
x:528,y:206
}],[{
x:528,y:206
},{
x:455,y:233
},{
x:359,y:280
},{
x:407,y:366
}],[{
x:407,y:366
},{
x:440,y:413
},{
x:532,y:449
},{
x:541,y:581
}],[{
x:542,y:581
},{
x:548,y:620
},{
x:648,y:620
},{
x:739,y:620
}],[{
x:738,y:620
},{
x:814,y:620
},{
x:895,y:620
},{
x:977,y:620
}]],level21:[[{
x:1060,y:152
},{
x:986,y:151
},{
x:910,y:151
},{
x:822,y:150
}],[{
x:822,y:150
},{
x:689,y:141
},{
x:714,y:164
},{
x:712,y:293
}],[{
x:712,y:293
},{
x:709,y:409
},{
x:717,y:373
},{
x:883,y:380
}],[{
x:883,y:380
},
{
x:1098,y:373
},{
x:1076,y:387
},{
x:1076,y:451
}],[{
x:1076,y:451
},{
x:1077,y:649
},{
x:1087,y:625
},{
x:995,y:624
}],[{
x:995,y:624
},{
x:768,y:632
},{
x:782,y:620
},{
x:782,y:583
}],[{
x:782,y:583
},{
x:789,y:456
},{
x:778,y:480
},{
x:638,y:476
}],[{
x:638,y:476
},{
x:448,y:466
},{
x:468,y:481
},{
x:471,y:548
}],[{
x:471,y:548
},{
x:471,y:619
},{
x:503,y:645
},{
x:320,y:633
}],[{
x:320,y:633
},{
x:251,y:639
},{
x:280,y:601
},{
x:279,y:444
}],[{
x:279,y:444
},{
x:279,y:369
},{
x:279,y:306
},{
x:279,y:230
}],[{
x:279,y:230
},{
x:279,y:153
},{
x:304,y:136
},{
x:116,
y:141
}]],level22:[[{
x:161,y:438
},{
x:133,y:373
},{
x:175,y:279
},{
x:267,y:261
}],[{
x:267,y:261
},{
x:355,y:252
},{
x:416,y:299
},{
x:465,y:365
}],[{
x:465,y:365
},{
x:521,y:464
},{
x:464,y:564
},{
x:391,y:535
}],[{
x:391,y:535
},{
x:267,y:469
},{
x:182,y:530
},{
x:266,y:591
}],[{
x:266,y:591
},{
x:330,y:640
},{
x:421,y:651
},{
x:502,y:637
}],[{
x:502,y:637
},{
x:570,y:625
},{
x:626,y:605
},{
x:674,y:483
}],[{
x:674,y:483
},{
x:699,y:390
},{
x:634,y:333
},{
x:590,y:292
}],[{
x:590,y:292
},{
x:514,y:229
},{
x:435,y:168
},{
x:536,y:130
}],[{
x:536,y:130
},{
x:602,
y:109
},{
x:673,y:92
},{
x:767,y:96
}],[{
x:767,y:96
},{
x:839,y:102
},{
x:910,y:115
},{
x:990,y:151
}],[{
x:990,y:151
},{
x:1065,y:201
},{
x:1106,y:259
},{
x:1090,y:348
}],[{
x:1090,y:348
},{
x:1068,y:443
},{
x:1043,y:516
},{
x:945,y:500
}],[{
x:945,y:500
},{
x:846,y:476
},{
x:811,y:398
},{
x:842,y:318
}]],level23:[[{
x:106,y:495
},{
x:109,y:420
},{
x:109,y:365
},{
x:109,y:246
}],[{
x:109,y:246
},{
x:109,y:117
},{
x:84,y:97
},{
x:212,y:105
}],[{
x:212,y:105
},{
x:312,y:105
},{
x:412,y:105
},{
x:452,y:105
}],[{
x:452,y:105
},{
x:552,y:105
},{
x:652,y:105
},{
x:692,
y:105
}],[{
x:692,y:105
},{
x:792,y:105
},{
x:892,y:105
},{
x:932,y:105
}],[{
x:932,y:105
},{
x:1160,y:94
},{
x:1157,y:120
},{
x:1157,y:153
}],[{
x:1157,y:153
},{
x:1157,y:224
},{
x:1157,y:268
},{
x:1161,y:375
}],[{
x:1161,y:373
},{
x:1171,y:592
},{
x:1168,y:582
},{
x:1132,y:583
}],[{
x:1132,y:583
},{
x:1039,y:588
},{
x:1064,y:559
},{
x:1060,y:396
}],[{
x:1060,y:396
},{
x:1060,y:228
},{
x:1088,y:221
},{
x:974,y:221
}],[{
x:974,y:221
},{
x:874,y:221
},{
x:774,y:221
},{
x:734,y:221
}],[{
x:734,y:221
},{
x:634,y:221
},{
x:534,y:221
},{
x:494,y:221
}],[{
x:494,y:221
},
{
x:394,y:221
},{
x:294,y:221
},{
x:254,y:221
}],[{
x:252,y:222
},{
x:213,y:221
},{
x:207,y:221
},{
x:207,y:441
}],[{
x:206,y:440
},{
x:206,y:521
},{
x:207,y:495
},{
x:394,y:500
}],[{
x:394,y:500
},{
x:494,y:500
},{
x:594,y:500
},{
x:634,y:500
}],[{
x:632,y:500
},{
x:822,y:498
},{
x:822,y:509
},{
x:817,y:411
}],[{
x:817,y:411
},{
x:829,y:309
},{
x:783,y:290
},{
x:921,y:297
}],[{
x:921,y:297
},{
x:970,y:292
},{
x:957,y:432
},{
x:957,y:502
}],[{
x:957,y:502
},{
x:958,y:637
},{
x:963,y:617
},{
x:821,y:618
}],[{
x:821,y:618
},{
x:721,y:618
},{
x:621,y:618
},{
x:581,y:618
}],
[{
x:581,y:618
},{
x:481,y:618
},{
x:381,y:618
},{
x:341,y:618
}],[{
x:341,y:618
},{
x:241,y:618
},{
x:141,y:618
},{
x:101,y:618
}]],level24:[[{
x:353,y:338
},{
x:373,y:246
},{
x:472,y:202
},{
x:531,y:189
}],[{
x:531,y:190
},{
x:594,y:175
},{
x:676,y:167
},{
x:759,y:180
}],[{
x:758,y:180
},{
x:842,y:201
},{
x:899,y:239
},{
x:944,y:325
}],[{
x:944,y:327
},{
x:957,y:405
},{
x:912,y:443
},{
x:835,y:498
}],[{
x:834,y:497
},{
x:778,y:529
},{
x:717,y:552
},{
x:614,y:571
}],[{
x:613,y:571
},{
x:534,y:584
},{
x:463,y:582
},{
x:378,y:560
}],[{
x:378,y:560
},{
x:210,y:509
},
{
x:177,y:568
},{
x:230,y:608
}],[{
x:230,y:607
},{
x:298,y:647
},{
x:380,y:660
},{
x:460,y:656
}],[{
x:460,y:656
},{
x:524,y:654
},{
x:599,y:654
},{
x:699,y:637
}],[{
x:699,y:637
},{
x:761,y:625
},{
x:844,y:605
},{
x:909,y:568
}],[{
x:908,y:568
},{
x:966,y:534
},{
x:1024,y:489
},{
x:1064,y:401
}],[{
x:1064,y:400
},{
x:1094,y:343
},{
x:1082,y:279
},{
x:1007,y:180
}],[{
x:1007,y:181
},{
x:937,y:124
},{
x:871,y:102
},{
x:790,y:87
}],[{
x:790,y:86
},{
x:702,y:76
},{
x:627,y:87
},{
x:558,y:96
}],[{
x:558,y:96
},{
x:488,y:102
},{
x:429,y:124
},{
x:344,y:167
}],[{
x:345,
y:166
},{
x:274,y:209
},{
x:219,y:281
},{
x:223,y:354
}],[{
x:222,y:354
},{
x:247,y:428
},{
x:292,y:468
},{
x:406,y:476
}],[{
x:406,y:477
},{
x:497,y:483
},{
x:577,y:488
},{
x:641,y:475
}],[{
x:641,y:476
},{
x:725,y:463
},{
x:802,y:431
},{
x:854,y:384
}]],level25:[[{
x:849,y:544
},{
x:921,y:467
},{
x:915,y:385
},{
x:888,y:333
}],[{
x:888,y:333
},{
x:856,y:256
},{
x:791,y:207
},{
x:706,y:191
}],[{
x:706,y:191
},{
x:632,y:171
},{
x:540,y:179
},{
x:475,y:227
}],[{
x:475,y:227
},{
x:409,y:270
},{
x:375,y:322
},{
x:359,y:423
}],[{
x:359,y:423
},{
x:348,y:502
},{
x:373,
y:569
},{
x:439,y:607
}],[{
x:439,y:607
},{
x:490,y:651
},{
x:586,y:593
},{
x:496,y:478
}],[{
x:496,y:478
},{
x:444,y:400
},{
x:482,y:307
},{
x:570,y:294
}],[{
x:570,y:294
},{
x:626,y:282
},{
x:726,y:287
},{
x:778,y:368
}],[{
x:778,y:368
},{
x:837,y:458
},{
x:731,y:488
},{
x:735,y:585
}],[{
x:735,y:585
},{
x:773,y:673
},{
x:874,y:666
},{
x:927,y:625
}],[{
x:927,y:625
},{
x:994,y:556
},{
x:1028,y:489
},{
x:1017,y:412
}],[{
x:1017,y:412
},{
x:1005,y:344
},{
x:989,y:282
},{
x:926,y:193
}],[{
x:926,y:193
},{
x:865,y:117
},{
x:786,y:87
},{
x:713,y:84
}],[{
x:713,y:84
},
{
x:626,y:78
},{
x:536,y:79
},{
x:476,y:106
}],[{
x:476,y:106
},{
x:406,y:136
},{
x:341,y:178
},{
x:295,y:252
}],[{
x:295,y:252
},{
x:277,y:275
},{
x:255,y:357
},{
x:260,y:454
}],[{
x:260,y:454
},{
x:261,y:498
},{
x:283,y:587
},{
x:336,y:641
}]],level26:[[{
x:136,y:165
},{
x:186,y:195
},{
x:242,y:223
},{
x:362,y:241
}],[{
x:362,y:241
},{
x:449,y:262
},{
x:496,y:166
},{
x:572,y:147
}],[{
x:572,y:147
},{
x:636,y:119
},{
x:730,y:140
},{
x:810,y:186
}],[{
x:810,y:186
},{
x:880,y:238
},{
x:972,y:249
},{
x:1040,y:207
}],[{
x:1040,y:207
},{
x:1172,y:121
},{
x:1131,y:235
},
{
x:1135,y:310
}],[{
x:1135,y:310
},{
x:1128,y:391
},{
x:1131,y:467
},{
x:1132,y:544
}],[{
x:1132,y:544
},{
x:1134,y:672
},{
x:1072,y:617
},{
x:960,y:588
}],[{
x:960,y:588
},{
x:900,y:575
},{
x:832,y:630
},{
x:744,y:666
}],[{
x:744,y:666
},{
x:664,y:696
},{
x:587,y:685
},{
x:516,y:647
}],[{
x:516,y:647
},{
x:443,y:606
},{
x:372,y:557
},{
x:297,y:596
}],[{
x:297,y:596
},{
x:129,y:667
},{
x:151,y:621
},{
x:152,y:529
}],[{
x:152,y:529
},{
x:152,y:471
},{
x:148,y:391
},{
x:160,y:290
}],[{
x:160,y:290
},{
x:160,y:235
},{
x:256,y:339
},{
x:360,y:346
}],[{
x:360,y:346
},
{
x:447,y:341
},{
x:489,y:290
},{
x:568,y:257
}],[{
x:568,y:257
},{
x:639,y:223
},{
x:716,y:214
},{
x:797,y:279
}],[{
x:797,y:279
},{
x:840,y:317
},{
x:903,y:346
},{
x:1020,y:290
}],[{
x:1020,y:290
},{
x:1067,y:267
},{
x:1056,y:368
},{
x:1050,y:490
}],[{
x:1050,y:490
},{
x:1051,y:596
},{
x:944,y:441
},{
x:849,y:500
}],[{
x:849,y:500
},{
x:793,y:541
},{
x:739,y:582
},{
x:641,y:584
}],[{
x:641,y:584
},{
x:564,y:576
},{
x:496,y:570
},{
x:449,y:501
}],[{
x:449,y:501
},{
x:395,y:426
},{
x:338,y:403
},{
x:286,y:380
}],[{
x:286,y:380
},{
x:198,y:343
},{
x:225,y:469
},{
x:229,
y:539
}]],level27:[[{
x:133,y:195
},{
x:128,y:264
},{
x:129,y:348
},{
x:125,y:440
}],[{
x:125,y:440
},{
x:107,y:611
},{
x:129,y:613
},{
x:202,y:608
}],[{
x:202,y:608
},{
x:301,y:614
},{
x:282,y:614
},{
x:284,y:440
}],[{
x:284,y:440
},{
x:286,y:368
},{
x:282,y:235
},{
x:291,y:217
}],[{
x:291,y:217
},{
x:298,y:188
},{
x:357,y:222
},{
x:484,y:333
}],[{
x:484,y:333
},{
x:533,y:376
},{
x:590,y:424
},{
x:664,y:493
}],[{
x:664,y:493
},{
x:713,y:536
},{
x:809,y:615
},{
x:869,y:618
}],[{
x:869,y:618
},{
x:981,y:634
},{
x:969,y:570
},{
x:853,y:487
}],[{
x:853,y:487
},{
x:797,
y:451
},{
x:740,y:397
},{
x:679,y:345
}],[{
x:679,y:345
},{
x:630,y:302
},{
x:587,y:258
},{
x:525,y:201
}],[{
x:525,y:201
},{
x:447,y:135
},{
x:603,y:141
},{
x:702,y:148
}],[{
x:702,y:148
},{
x:784,y:151
},{
x:876,y:152
},{
x:940,y:154
}],[{
x:940,y:154
},{
x:1118,y:158
},{
x:1144,y:151
},{
x:1142,y:225
}],[{
x:1142,y:225
},{
x:1142,y:293
},{
x:1143,y:348
},{
x:1140,y:465
}],[{
x:1140,y:465
},{
x:1143,y:552
},{
x:1056,y:489
},{
x:944,y:402
}],[{
x:944,y:402
},{
x:876,y:343
},{
x:813,y:293
},{
x:766,y:256
}]],level28:[[{
x:912,y:92
},{
x:1003,y:149
},{
x:1040,y:202
},
{
x:1067,y:271
}],[{
x:1067,y:271
},{
x:1083,y:365
},{
x:1087,y:432
},{
x:1070,y:502
}],[{
x:1070,y:502
},{
x:1048,y:596
},{
x:1013,y:678
},{
x:939,y:655
}],[{
x:939,y:655
},{
x:857,y:640
},{
x:962,y:546
},{
x:972,y:458
}],[{
x:972,y:459
},{
x:992,y:366
},{
x:964,y:298
},{
x:910,y:250
}],[{
x:910,y:250
},{
x:868,y:202
},{
x:796,y:144
},{
x:717,y:108
}],[{
x:717,y:108
},{
x:637,y:85
},{
x:554,y:94
},{
x:477,y:119
}],[{
x:477,y:119
},{
x:396,y:146
},{
x:326,y:183
},{
x:284,y:237
}],[{
x:284,y:237
},{
x:239,y:295
},{
x:218,y:355
},{
x:218,y:466
}],[{
x:218,y:466
},{
x:214,
y:552
},{
x:224,y:654
},{
x:332,y:636
}],[{
x:331,y:637
},{
x:442,y:596
},{
x:360,y:523
},{
x:330,y:458
}],[{
x:330,y:458
},{
x:294,y:360
},{
x:346,y:282
},{
x:409,y:253
}],[{
x:409,y:253
},{
x:456,y:227
},{
x:534,y:199
},{
x:628,y:206
}],[{
x:628,y:206
},{
x:712,y:204
},{
x:767,y:246
},{
x:822,y:309
}],[{
x:822,y:309
},{
x:863,y:362
},{
x:901,y:468
},{
x:855,y:526
}],[{
x:855,y:526
},{
x:806,y:610
},{
x:745,y:639
},{
x:655,y:640
}],[{
x:655,y:638
},{
x:570,y:638
},{
x:500,y:583
},{
x:460,y:510
}],[{
x:460,y:510
},{
x:406,y:419
},{
x:462,y:343
},{
x:543,y:316
}],[{
x:543,
y:316
},{
x:648,y:295
},{
x:720,y:322
},{
x:756,y:392
}]],level29:[[{
x:152,y:180
},{
x:151,y:244
},{
x:151,y:336
},{
x:152,y:421
}],[{
x:152,y:421
},{
x:157,y:574
},{
x:138,y:605
},{
x:240,y:596
}],[{
x:240,y:596
},{
x:318,y:596
},{
x:395,y:596
},{
x:460,y:598
}],[{
x:460,y:598
},{
x:574,y:606
},{
x:547,y:588
},{
x:551,y:443
}],[{
x:551,y:443
},{
x:555,y:302
},{
x:578,y:293
},{
x:450,y:293
}],[{
x:450,y:293
},{
x:251,y:296
},{
x:274,y:302
},{
x:275,y:226
}],[{
x:275,y:226
},{
x:272,y:146
},{
x:275,y:158
},{
x:448,y:161
}],[{
x:448,y:161
},{
x:682,y:165
},{
x:653,
y:163
},{
x:653,y:206
}],[{
x:653,y:206
},{
x:651,y:279
},{
x:653,y:345
},{
x:655,y:422
}],[{
x:655,y:422
},{
x:653,y:609
},{
x:658,y:585
},{
x:740,y:590
}],[{
x:740,y:590
},{
x:806,y:594
},{
x:879,y:593
},{
x:969,y:592
}],[{
x:969,y:592
},{
x:1098,y:592
},{
x:1076,y:608
},{
x:1076,y:440
}],[{
x:1076,y:440
},{
x:1073,y:382
},{
x:1077,y:313
},{
x:1075,y:205
}],[{
x:1075,y:205
},{
x:1084,y:154
},{
x:1051,y:175
},{
x:871,y:168
}]],level30:[[{
x:287,y:250
},{
x:340,y:282
},{
x:406,y:318
},{
x:460,y:351
}],[{
x:460,y:351
},{
x:523,y:382
},{
x:600,y:422
},{
x:646,y:448
}],
[{
x:646,y:448
},{
x:717,y:480
},{
x:787,y:522
},{
x:845,y:550
}],[{
x:845,y:550
},{
x:989,y:628
},{
x:1001,y:631
},{
x:961,y:693
}],[{
x:961,y:693
},{
x:945,y:724
},{
x:918,y:686
},{
x:770,y:605
}],[{
x:770,y:605
},{
x:684,y:557
},{
x:608,y:555
},{
x:547,y:582
}],[{
x:547,y:582
},{
x:495,y:605
},{
x:429,y:641
},{
x:350,y:689
}],[{
x:350,y:689
},{
x:286,y:683
},{
x:288,y:687
},{
x:220,y:549
}],[{
x:220,y:549
},{
x:194,y:504
},{
x:214,y:510
},{
x:364,y:436
}],[{
x:364,y:436
},{
x:476,y:438
},{
x:284,y:361
},{
x:219,y:322
}],[{
x:219,y:322
},{
x:165,y:299
},{
x:150,
y:294
},{
x:244,y:145
}],[{
x:244,y:145
},{
x:266,y:87
},{
x:340,y:166
},{
x:448,y:222
}],[{
x:448,y:222
},{
x:533,y:279
},{
x:618,y:314
},{
x:668,y:291
}],[{
x:668,y:291
},{
x:739,y:272
},{
x:802,y:235
},{
x:870,y:191
}],[{
x:870,y:191
},{
x:926,y:156
},{
x:943,y:143
},{
x:1026,y:279
}],[{
x:1026,y:279
},{
x:1064,y:346
},{
x:1007,y:343
},{
x:888,y:425
}],[{
x:888,y:425
},{
x:858,y:454
},{
x:952,y:489
},{
x:1056,y:540
}]],level31:[[{
x:952,y:121
},{
x:1037,y:223
},{
x:1051,y:276
},{
x:1072,y:336
}],[{
x:1072,y:336
},{
x:1090,y:408
},{
x:1089,y:471
},{
x:1076,y:578
}],
[{
x:1076,y:578
},{
x:1051,y:678
},{
x:1063,y:688
},{
x:932,y:662
}],[{
x:932,y:662
},{
x:882,y:659
},{
x:1005,y:561
},{
x:985,y:445
}],[{
x:985,y:445
},{
x:968,y:359
},{
x:944,y:295
},{
x:899,y:226
}],[{
x:899,y:226
},{
x:820,y:142
},{
x:716,y:128
},{
x:715,y:176
}],[{
x:715,y:176
},{
x:690,y:264
},{
x:811,y:251
},{
x:865,y:365
}],[{
x:865,y:365
},{
x:894,y:442
},{
x:890,y:524
},{
x:839,y:590
}],[{
x:839,y:590
},{
x:802,y:632
},{
x:715,y:675
},{
x:629,y:656
}],[{
x:629,y:656
},{
x:541,y:628
},{
x:483,y:582
},{
x:460,y:502
}],[{
x:460,y:502
},{
x:441,y:441
},{
x:447,
y:360
},{
x:506,y:310
}],[{
x:506,y:310
},{
x:570,y:265
},{
x:675,y:193
},{
x:548,y:172
}],[{
x:548,y:172
},{
x:465,y:178
},{
x:398,y:242
},{
x:366,y:311
}],[{
x:366,y:311
},{
x:321,y:390
},{
x:317,y:452
},{
x:353,y:526
}],[{
x:353,y:526
},{
x:466,y:680
},{
x:332,y:673
},{
x:281,y:633
}],[{
x:281,y:633
},{
x:223,y:575
},{
x:189,y:512
},{
x:195,y:422
}],[{
x:195,y:422
},{
x:219,y:327
},{
x:248,y:269
},{
x:302,y:207
}]],level32:[[{
x:317,y:214
},{
x:312,y:367
},{
x:306,y:380
},{
x:406,y:376
}],[{
x:406,y:376
},{
x:603,y:383
},{
x:600,y:387
},{
x:599,y:326
}],[{
x:599,
y:326
},{
x:599,y:195
},{
x:583,y:196
},{
x:715,y:201
}],[{
x:715,y:201
},{
x:798,y:207
},{
x:863,y:207
},{
x:947,y:206
}],[{
x:947,y:206
},{
x:1111,y:202
},{
x:1109,y:202
},{
x:1106,y:299
}],[{
x:1106,y:299
},{
x:1106,y:389
},{
x:1102,y:452
},{
x:1100,y:530
}],[{
x:1100,y:530
},{
x:1101,y:664
},{
x:1117,y:662
},{
x:962,y:660
}],[{
x:962,y:660
},{
x:897,y:654
},{
x:913,y:654
},{
x:910,y:476
}],[{
x:910,y:476
},{
x:912,y:373
},{
x:920,y:374
},{
x:795,y:376
}],[{
x:795,y:376
},{
x:750,y:376
},{
x:744,y:372
},{
x:750,y:576
}],[{
x:750,y:576
},{
x:744,y:661
},{
x:778,
y:666
},{
x:603,y:660
}],[{
x:603,y:660
},{
x:562,y:671
},{
x:582,y:585
},{
x:578,y:466
}],[{
x:578,y:466
},{
x:600,y:431
},{
x:463,y:443
},{
x:368,y:442
}],[{
x:368,y:442
},{
x:284,y:443
},{
x:311,y:446
},{
x:307,y:638
}],[{
x:307,y:638
},{
x:303,y:686
},{
x:255,y:673
},{
x:107,y:673
}],[{
x:107,y:673
},{
x:38,y:675
},{
x:71,y:667
},{
x:66,y:530
}],[{
x:66,y:530
},{
x:67,y:460
},{
x:74,y:387
},{
x:71,y:281
}]]
}
}
}
});
ig.baked=!0;

ig.module("game.entities.tutorial-control").requires("impact.entity").defines(function(){
EntityTutorialControl=ig.Entity.extend({
zIndex:5010,tutorIdx:0,tutorText:"",totPage:2,curPage:1,tutorActive:!1,size:{
x:300,y:500
},boxData:{
width:650,height:500
},img:null,img1:new ig.Image("media/graphics/game/tutor1.jpg"),img2:new ig.Image("media/graphics/game/tutor2.jpg"),img3:new ig.Image("media/graphics/game/tutor3.png"),img4:new ig.Image("media/graphics/game/tutor4.png"),img5:new ig.Image("media/graphics/game/tutor5.png"),
type:ig.Entity.TYPE.A,isClicked:!1,contAlpha:1,init:function(b,d,e){
this.parent(b,d,e);
this.size.x=ig.system.width;
this.size.y=ig.system.height;
this.titleFontSize=53;
this.tutorFontSize=this.contFontSize=20;
this.borderGap=30;
this.tutorGap=20;
this.tutorLineSpacing=2;
this.tutorWordWith=0.4*this.boxData.width;
this.tutorImgScale=0.7;
this.totBorderHeight=2*this.borderGap+2*this.tutorGap+this.titleFontSize+this.contFontSize;
this.control.marblePath.projectile.isHalt=!0;
ig.game.haltPlay=!0;
this.saveDataVar=
null;
this.checkTutor();
(new ig.TweenDef(this)).to({
contAlpha:0.5
},1E3).yoyo(!0).repeat(-1).start()
},checkTutor:function(){
switch(this.tutorIdx){
case 0:this.img=this.img1;
this.tutorText=_STRINGS.Game.tutor1;
break;
case 1:this.img=this.img2;
this.tutorText=_STRINGS.Game.tutor2;
this.saveDataVar="playTutor";
break;
case 2:setTimeout(this.startGame.bind(this),150);
this.saveDataVar&&(ig.game.sessionData[this.saveDataVar]=!0,ig.game.save(this.saveDataVar,ig.game.sessionData[this.saveDataVar]));
this.kill();
break;

case 3:this.img=this.img3;
this.tutorText=_STRINGS.Game.tutor3;
this.tutorIdx=1;
this.saveDataVar="powerUpTutor";
break;
case 4:this.img=this.img4;
this.tutorText=_STRINGS.Game.tutor4;
this.tutorIdx=1;
this.saveDataVar="iceMarbleTutor";
break;
case 5:this.img=this.img5,this.tutorText=_STRINGS.Game.tutor5,this.tutorIdx=1,this.saveDataVar="rockMarbleTutor"
}if(this.img){
var b=ig.system.context;
b.save();
b.font=this.tutorFontSize+"px "+fonts.font1;
var d=ig.game.wordWrapText(this.tutorText,this.tutorWordWith,b).split("\n"),
d=d.length*this.tutorFontSize+(d.length-1)*this.tutorLineSpacing;
b.restore();
b=Math.max(this.img.height*this.tutorImgScale,d);
this.boxData.height=this.totBorderHeight+b;
this.resetBoxPos()
}this.tutorIdx++
},resetBoxPos:function(){
this.boxData.x=(ig.system.width-this.boxData.width)/2;
this.boxData.y=(ig.system.height-this.boxData.height)/2
},startGame:function(){
this.control.marblePath.projectile.isHalt=!1;
ig.game.haltPlay=!1
},clicked:function(){
this.isClicked||(this.isClicked=!0,this.checkTutor())
},released:function(){
this.isClicked&&
(this.isClicked=!1)
},update:function(){
this.parent()
},draw:function(){
this.parent();
var b=ig.system.context;
b.save();
this.drawRoundRect();
this.drawTitle();
this.drawTutorInstruction();
var d=this.contFontSize;
b.font=d+"px "+fonts.font1;
b.textAlign="center";
b.fillStyle="#fdf764";
b.globalAlpha=this.contAlpha;
b.fillText(_STRINGS.Game.taptocontinue,this.boxData.x+this.boxData.width/2,this.boxData.y+this.boxData.height-this.borderGap+0.2*d);
b.restore()
},drawTitle:function(){
var b=ig.system.context;
b.save();

ig.game.drawGradientText(_STRINGS.Game.tutorTitle,this.boxData.x+this.boxData.width/2,this.boxData.y+this.borderGap,this.titleFontSize,fonts.font1);
b.restore()
},drawRoundRect:function(){
var b=ig.system.context,d,e,f,g;
d=this.boxData.x;
e=this.boxData.y;
f=this.boxData.width;
g=this.boxData.height;
b.beginPath();
b.moveTo(d+20,e);
b.lineTo(d+f-20,e);
b.quadraticCurveTo(d+f,e,d+f,e+20);
b.lineTo(d+f,e+g-20);
b.quadraticCurveTo(d+f,e+g,d+f-20,e+g);
b.lineTo(d+20,e+g);
b.quadraticCurveTo(d,e+g,d,e+g-20);
b.lineTo(d,
e+20);
b.quadraticCurveTo(d,e,d+20,e);
b.closePath();
b.globalAlpha=1;
b.strokeStyle="#febd3b";
b.lineWidth=5;
b.stroke();
b.globalAlpha=0.8;
b.fillStyle="black";
b.fill();
b.globalAlpha=1
},drawTutorInstruction:function(){
if(this.img){
var b=ig.system.context;
b.save();
var d=this.tutorImgScale,e=this.boxData.y+this.borderGap+this.titleFontSize+this.tutorGap+this.img.height*d/2;
b.translate(this.boxData.x+this.boxData.width/2-20-0.5*this.img.width*d,e);
b.scale(d,d);
this.img.draw(-(this.img.width/2),-(this.img.height/
2));
b.restore();
b.save();
var d=this.tutorFontSize,f=this.tutorLineSpacing;
b.font=d+"px "+fonts.font1;
b.fillStyle="white";
b.textAlign="left";
for(var g=ig.game.wordWrapText(this.tutorText,this.tutorWordWith,b).split("\n"),j=this.boxData.x+this.boxData.width/2+20,e=e-(g.length*d+(g.length-1)*f)/2+0.8*d,m=0;
m<g.length;
m++)b.fillText(g[m],j,e),e+=d+f;
b.restore()
}
}
})
});
ig.baked=!0;

ig.module("game.entities.game-control").requires("impact.entity","plugins.data.level-data","game.entities.tutorial-control").defines(function(){
EntityGameControl=ig.Entity.extend({
zIndex:1500,pos:new Vector2(0,0),size:new Vector2(20,20),color:new ColorRGB(125,255,125,1),bgImg1:new ig.Image("media/graphics/game/bg-1.png"),bgImg2:new ig.Image("media/graphics/game/bg-2.png"),bgImg3:new ig.Image("media/graphics/game/bg-3.png"),bgImg4:new ig.Image("media/graphics/game/bg-4.png"),globalSpeedRate:0.4,levelType:null,
speedLists:[0.4,1,2],tutorSpeed:0.3,init:function(b,d,e){
this.parent(b,d,e);
this.levelType=ig.game.level;
this.pos=new Vector2(0,0);
this.scoreText=ig.game.spawnEntity(EntityScoreText,0,0,{
control:this
});
e=d=b=10;
ig.game.enableReposOnGameplay&&(this.globalSpeedRate=3);
if(ig.game.isEditor)this.marblePathEditor=ig.game.spawnEntity(EntityGameMarblePathEditor,50,50,{
control:this
}),b=1204,d=ig.system.height-85,e=d-75,this.globalSpeedRate=5;
else{
this.marblePath=ig.game.spawnEntity(EntityGameMarblePath,50,
50,{
control:this
});
var f=!1,g=0;
!ig.game.sessionData.playTutor&&1==ig.game.level?f=!0:!ig.game.sessionData.powerUpTutor&&2==ig.game.level?(f=!0,g=3):!ig.game.sessionData.iceMarbleTutor&&4==ig.game.level?(f=!0,g=4):!ig.game.sessionData.rockMarbleTutor&&6==ig.game.level&&(f=!0,g=5);
f&&(this.tutorCtrl=ig.game.spawnEntity(EntityTutorialControl,0,0,{
control:this,tutorIdx:g
}))
}this.speedButton=ig.game.spawnEntity(EntitySpeedToggleButton,1204,e,{
control:this
});
this.soundButton=ig.game.spawnEntity(EntityGameUiSetting,
b,d,{
isMenu:!1
});
ig.game.sortEntitiesDeferred();
ig.game.score=0;
ig.game.time=0;
ig.game.shots=0;
ig.game.controller=this;
switch(ig.game.map){
case "mountain":this.map=this.bgImg1;
break;
case "lake":this.map=this.bgImg2;
break;
case "rock":this.map=this.bgImg3;
break;
case "sand":this.map=this.bgImg4
}1==ig.game.level&&!ig.game.sessionData.playTutor&&!ig.game.isEditor?(console.log("Tutorial level"),this.globalSpeedRate=this.tutorSpeed,this.speedButton.alpha=0,this.speedButton.isDisable=!0):this.globalSpeedRate=
this.speedLists[0]
},update:function(){
this.parent()
},draw:function(){
this.parent();
var b=ig.system.context;
b.save();
b.fillStyle=this.color.getHex();
b.fillRect(this.pos.x,this.pos.y,this.size.x,this.size.y);
this.map.draw(0,0);
b.restore()
}
});
EntitySpeedToggleButton=ig.Entity.extend({
type:ig.Entity.TYPE.A,zIndex:2100,size:{
x:70,y:72
},button:new ig.Image("media/graphics/game/blank-button.png"),isButton:!0,isClicked:!1,isDisable:!1,alpha:1,init:function(b,d,e){
this.size.x=this.button.width;
this.size.y=
this.button.height;
this.parent(b,d,e)
},update:function(){
this.parent()
},draw:function(){
this.parent();
this.drawBox()
},drawBox:function(){
var b=ig.system.context;
b.save();
b.globalAlpha=this.alpha;
this.button.draw(this.pos.x,this.pos.y);
b.font="18px "+fonts.font2;
b.textAlign="center";
b.fillStyle="white";
b.fillText("x"+this.control.globalSpeedRate,this.pos.x+this.size.x/2,this.pos.y+this.size.y/2+14.4-9-3);
b.restore()
},released:function(){
this.isClicked&&(this.isClicked=!1)
},clicked:function(){
if(!this.isDisable&&
!this.isClicked){
this.isClicked=!0;
var b=this.control.speedLists.indexOf(this.control.globalSpeedRate);
b++;
b>=this.control.speedLists.length&&(b=0);
this.control.globalSpeedRate=this.control.speedLists[b]
}
}
});
EntityScoreText=ig.Entity.extend({
type:ig.Entity.TYPE.A,zIndex:3100,init:function(b,d,e){
this.parent(b,d,e)
},update:function(){
this.parent()
},scoreText:"300",scoreTextPos:{
x:0,y:0
},scoreTextAlpha:1,isTweenScore:!1,scoreTween:function(b,d,e,f){
this.isTweenScore=!0;
this.scoreTextPos={
x:d.pos.x,
y:d.pos.y
};
this.scoreText=b;
this.powerText="";
this.chainNum=f;
switch(e){
case "backward":this.powerText=_STRINGS.Game.BACKWARDBALL;
break;
case "pause":this.powerText=_STRINGS.Game.PAUSEBALL
}this.chainText=0<this.chainNum?_STRINGS.Game.Chain+" +"+this.chainNum:"";
var g=this;
this.tweenScoreText=(new ig.TweenDef(this.scoreTextPos)).to({
y:d.pos.y-60
},900).onComplete(function(){
g.isTweenScore=!1
}).easing(ig.Tween.Easing.Linear.EaseNone);
this.tweenScoreText.start();
this.scoreTextAlpha=1;
this.tweenScoreAlpha=
(new ig.TweenDef(this)).to({
scoreTextAlpha:0
},900).onComplete(function(){

}).easing(ig.Tween.Easing.Linear.EaseNone);
this.tweenScoreAlpha.start()
},draw:function(){
this.parent();
var b=ig.system.context;
b.font="35px "+fonts.font3;
b.fillStyle="white";
this.isTweenScore&&(b.globalAlpha=this.scoreTextAlpha,b.fillText(this.scoreText,this.scoreTextPos.x,this.scoreTextPos.y),b.fillText(this.powerText,this.scoreTextPos.x,this.scoreTextPos.y+30),this.chainText&&b.fillText(this.chainText,this.scoreTextPos.x,this.scoreTextPos.y-
30));
b.globalAlpha=1
}
})
});
ig.baked=!0;

ig.module("game.entities.goal-prototype").requires("impact.entity").defines(function(){
EntityGoalPrototype=ig.Entity.extend({
isClicked:!1,image:new ig.Image("media/graphics/game/hole-greenland.png"),init:function(b,d,e){
this.parent(b,d,e);
this.size=new Vector2(this.image.width,this.image.height);
ig.game.enableReposOnGameplay&&(this.type=ig.Entity.TYPE.A)
},clicked:function(){
if(!this.isClicked){
this.isClicked=!0;
var b=ig.game.getEntitiesByType(EntityPointer)[0].pos;
this.offset=new Vector2(b.x-this.pos.x,
b.y-this.pos.y)
}
},released:function(){
this.isClicked&&(this.isClicked=!1,console.log(ig.game.level,this.name,new Vector2(this.pos.x,this.pos.y)))
},update:function(){
this.parent();
var b=ig.game.getEntitiesByType(EntityPointer)[0].pos;
this.isClicked&&ig.input.state("click")&&(this.pos.x=b.x-this.offset.x,this.pos.y=b.y-this.offset.y);
ig.input.state("click")||this.isClicked&&this.released()
},draw:function(){
this.image.draw(this.pos.x,this.pos.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.game-marble-path").requires("impact.entity","game.entities.goal-prototype").defines(function(){
EntityGameMarblePath=ig.Entity.extend({
zIndex:1600,pos:new Vector2(0,0),size:new Vector2(20,20),color:new ColorRGB(125,255,125,1),marbleArray:[],lineArray:[],lineConfig:[],lengthArray:[],killCount:0,isEndGame:!1,isEndMable:!1,pathImage:null,isCapture:!1,isStartBoost:!0,boostSpeed:0.018,offsetPath:{
x:0,y:0
},lineRatio:0.17,pathWidth:22,holeImg:new ig.Image("media/graphics/game/hole-greenland.png"),
oriImgSize:new Vector2(96,96),oriImgSize2:new Vector2(110,110),oriImgSize3:new Vector2(110,110),singleScore:100,bonusPoints:[],startBonusSfx:!1,init:function(b,d,e){
this.parent(b,d,e);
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
ig.game.map=24<this.level?"sand":16<this.level?
"rock":8<this.level?"lake":"mountain";
this.themes=ig.game.map;
this.initConfig();
this.initDeco();
b="level"+this.level;
this.projectile=ig.game.spawnEntity(EntityProjectile,this.uiConfig[b].projectile.x,this.uiConfig[b].projectile.y,{
marbleControl:this
});
this.isSpawnMarble=!1;
this.initCurve();
this.spawnTimer=new ig.Timer(5);
this.startBoostTimer=new ig.Timer(3);
switch(ig.game.map){
case "mountain":this.holeImgSet=this.holeImg;
this.oriHoleSize=this.oriImgSize;
break;
case "lake":this.holeImgSet=this.holeImg2;

this.oriHoleSize=this.oriImgSize2;
break;
case "rock":this.holeImgSet=this.holeImg;
this.oriHoleSize=this.oriImgSize;
break;
case "sand":this.holeImgSet=this.holeImg2,this.oriHoleSize=this.oriImgSize2
}ig.game.isWin=!1;
this.endTextPos={
x:ig.system.width/2,y:-500
};
this.endTextString="";
this.endText=ig.game.spawnEntity(EntityEndText,this.uiConfig[b].projectile.x,this.uiConfig[b].projectile.y,{
control:this
});
b="level"+this.level;
this.holeIn=ig.game.spawnEntity(EntityGoalPrototype,this.uiConfig[b].holeIn.x,
this.uiConfig[b].holeIn.y,{
zIndex:this.zIndex+1,name:"holeIn"
});
this.holeOut=ig.game.spawnEntity(EntityGoalPrototype,this.uiConfig[b].holeOut.x,this.uiConfig[b].holeOut.y,{
zIndex:this.zIndex+1,name:"holeOut"
})
},spawnMarble:function(){
var b=20;
this.isSpawnMarble=!0;
b=this.generateTotalMarbleCount(this.level);
this.lineArray.push([]);
this.lineConfig.push({
num:0,t:0,isStop:!1,isEffect:!1
});
for(var d=this.colorGenerator(b),e=0;
e<b;
e++)this.lineArray[0].push(ig.game.spawnEntity(EntityGameMarble,0,0,{
control:this,
line:0,num:e,isProjectile:!1,color:d[e]
}));
this.refreshLineIndex()
},generateTotalMarbleCount:function(b){
switch(b){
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
case 13:b=22;
break;
case 14:b=24;
break;
case 15:case 16:b=18;
break;
default:b=[5,6,7,8,11,12,13,14];
var d=Math.floor(Math.random()*(b.length-1));
ig.game.controller.levelType=b[d];
b=this.generateTotalMarbleCount(ig.game.controller.levelType)
}return b
},
refreshLineIndex:function(){
for(var b=0;
b<this.lineArray.length;
b++)for(var d=0;
d<this.lineArray[b].length;
d++)this.lineArray[b][d].arrIndex=d
},refreshMarbleNum:function(){
for(var b=0;
b<this.lineArray.length;
b++)for(var d=0;
d<this.lineArray[b].length;
d++)this.lineArray[b][d].num=d
},spawn2Marble:function(){
this.isSpawnMarble=!0;
this.lineArray.push([]);
this.lineConfig.push({
num:1,t:0,isStop:!1,isEffect:!1
});
for(var b=this.colorGenerator(3),d=0;
3>d;
d++)this.lineArray[1].push(ig.game.spawnEntity(EntityGameMarble,
0,0,{
control:this,line:1,num:d,isProjectile:!1,color:b[d]
}))
},colorGenerator:function(b){
switch(this.level){
case 1:case 2:case 3:case 4:this.setColor=["red","blue","green"];
break;
case 5:case 6:case 7:case 8:this.setColor=["red","blue","green","purple"];
break;
case 9:case 10:case 11:case 12:this.setColor=["red","blue","green","purple","yellow"];
break;
case 13:case 14:case 15:case 16:this.setColor=["red","blue","green","purple","yellow"];
break;
default:this.setColor=["red","blue","green","purple","yellow"]
}for(var d=
[],e=0;
e<b;
e++){
var f=this.setColor.length,f=Math.floor(Math.random()*f)+0;
1<e?this.setColor[f]==d[e-1]&&this.setColor[f]==d[e-2]?e--:d.push(this.setColor[f]):d.push(this.setColor[f])
}getColorArray2="green green red blue red blue yellow red blue green green yellow red green blue".split(" ");
getColorArray3="red blue blue blue red blue blue blue blue red blue blue blue red blue blue blue red blue blue blue".split(" ");
return d
},checkThreePair:function(b,d,e){
if(!this.isEndGame&&!this.isEndGame2){
if(this.lineArray[b]){
this.refreshMarbleNum();

this.testFirst=!0;
var f=!1;
e||(e=0);
for(var g=e,j=!1;
!j;
)if(0<g){
var m=this.lineArray[b][g],p=this.lineArray[b][g-1];
m&&p?m.color==p.color?g--:j=!0:j=!0
}else-1==g&&-1==e?e=g=0:j=!0;
for(p=!1;
!p;
)e<this.lineArray[b].length-1?(m=this.lineArray[b][e],(j=this.lineArray[b][e+1])&&m?m.color==j.color?e++:p=!0:p=!0):p=!0;
for(m=0;
m<this.lineArray[b].length;
m++);
for(;
g<e;
g++)if(0<=g){
if(this.lineArray[b][g])var l=this.lineArray[b][g].color;
else{
this.refreshMarbleNum();
break
}for(var q=g,j=!1,m=0,p=[];
!j;
)this.lineArray[b][q].color==
l?(m++,p.push(q)):j=!0,q++,q>=this.lineArray[b].length&&(j=!0);
if(3<=m){
p.reverse();
for(var f=this.lineArray[b][p[0]],l=m*this.singleScore*(1+this.numChain),q=this.numChain,r="",j=0;
j<p.length;
j++)if(this.lineArray[b][p[j]]){
this.lineArray[b][p[j]].powerType&&(r=this.lineArray[b][p[j]].powerType);
0<this.lineArray[b][p[j]].stoneCount&&(2==this.lineArray[b][p[j]].stoneCount?this.lineArray[b][p[j]].stoneCount=1:1==this.lineArray[b][p[j]].stoneCount&&(this.lineArray[b][p[j]].stoneCount=0,this.lineArray[b][p[j]].isStone=
!1));
if(j==p.length-1){
var s=p[j]-1;
this.lineArray[b][s]&&this.lineArray[b][s].isStone&&(2==this.lineArray[b][s].stoneCount?this.lineArray[b][s].stoneCount=1:1==this.lineArray[b][s].stoneCount&&(this.lineArray[b][s].stoneCount=0,this.lineArray[b][s].isStone=!1),m--)
}else 0==j&&this.lineArray[b][p[j]+1]&&this.lineArray[b][p[j]+1].isStone&&(2==this.lineArray[b][p[j]+1].stoneCount?this.lineArray[b][p[j]+1].stoneCount=1:1==this.lineArray[b][p[j]+1].stoneCount&&(this.lineArray[b][p[j]+1].stoneCount=0,
this.lineArray[b][p[j]+1].isStone=!1),m--);
this.lineArray[b][p[j]].isIce?(this.lineArray[b][p[j]].isIce=!1,m--):this.lineArray[b][p[j]].isStone||(s=this.lineArray[b][p[j]],this.lineArray[b][p[j]].breakMarble(),this.lineArray[b].splice(p[j],1),this.lastMarble=s)
}d?this.seperateLine(b,g,m):this.seperateLine(b,g,m-1);
ig.game.score+=l;
this.control.scoreText.scoreTween(l,f,r,q);
f=!0;
this.refreshSetColor();
this.projectile.changeBall();
this.setLine();
this.refreshMarbleNum()
}
}f&&ig.soundHandler.sfxPlayer.play("crackSound");

ig.soundHandler.sfxPlayer.play("hitSound");
this.refreshLineIndex();
this.checkEmptyArray();
for(j=0;
j<this.lineConfig.length;
j++)j==this.lineConfig.length-1&&this.lineConfig[j].isStop&&(this.lineConfig[j].isStop=!1);
return f
}if(0<b){
b-=1;
for(d=0;
d<this.lineArray[b].length;
d++)this.checkThreePair(b,!1,d)
}else console.log("Still not found, return")
}
},numChain:0,chainTween:function(b){
this.numChain+=1;
this.lineConfig[b].isEffect=-0.001;
var d=this;
this.tweenEffect=(new ig.TweenDef(this.lineConfig[b])).to({
isEffect:-0.02
},
1E3).onComplete(function(){
d.numChain=0
}).easing(ig.Tween.Easing.Cubic.EaseOut);
this.tweenEffect.start()
},bangTween:function(b,d){
this.lineConfig[b].isEffect=0.01;
this.lineConfig[d].isEffect=-0.015;
this.tweenEffect=(new ig.TweenDef(this.lineConfig[b])).to({
isEffect:0
},200).onComplete(function(){
this.isEffect=!1
}).easing(ig.Tween.Easing.Cubic.EaseIn);
this.tweenEffect2=(new ig.TweenDef(this.lineConfig[d])).to({
isEffect:0
},200).onComplete(function(){
this.isEffect=!1
}).easing(ig.Tween.Easing.Cubic.EaseIn);

this.tweenEffect.start();
this.tweenEffect2.start()
},bangTween2:function(b,d){
this.lineConfig[b].isEffect=0.001;
this.lineConfig[d].isEffect=-0.005;
this.tweenEffect=(new ig.TweenDef(this.lineConfig[b])).to({
isEffect:0
},150).onComplete(function(){
this.isEffect=!1
}).easing(ig.Tween.Easing.Cubic.EaseOut);
this.tweenEffect2=(new ig.TweenDef(this.lineConfig[d])).to({
isEffect:0
},150).onComplete(function(){
this.isEffect=!1
}).easing(ig.Tween.Easing.Cubic.EaseOut);
this.tweenEffect.start();
this.tweenEffect2.start()
},
headTween:function(b,d){
this.tweenEffect3=(new ig.TweenDef(this.lineConfig[b])).to({
t:d
},100).onComplete(function(){

}).easing(ig.Tween.Easing.Sinusoidal.EaseOut);
this.tweenEffect3.start()
},printArray:function(){
for(var b=0;
b<this.lineArray.length;
b++)for(var d=0;
d<this.lineArray[b].length;
d++);

},checkEmptyArray:function(){
for(var b=0;
b<this.lineArray.length;
b++)0>=this.lineArray[b].length&&(this.lineArray.splice(b,1),this.lineConfig.splice(b,1))
},seperateLine:function(b,d,e){
var f=this.lineArray[b].length,
g=d-1;
if(0<=g&&d<f){
for(var g=this.lineRatio,j=0;
j<d;
j++);
this.lineConfig[b].isStop=!0;
e||(e=2);
j=!1;
b+1!=this.lineArray.length&&(j=!0);
this.lineConfig.splice(b+1,0,{
num:b+1,t:this.lineConfig[b].t-(d+e)*g,isStop:j,isEffect:!1
});
this.lineArray.splice(b+1,0,[]);
for(j=d;
j<f;
j++)this.lineArray[b+1].push(this.lineArray[b][j]);
this.lineArray[b].splice(d,f-d);
d=this.lineArray[b].length-1;
e=this.lineArray[b].length-2;
if(this.lineArray[b][d])var m=this.lineArray[b][d].color;
if(this.lineArray[b][e])var p=this.lineArray[b][e].color;

if(this.lineArray[b+1][0])var l=this.lineArray[b+1][0].color;
if(this.lineArray[b+1][1])var q=this.lineArray[b+1][1].color;
m==p&&p==l?this.chainTween(b,b+1):m==l&&l==q&&this.chainTween(b,b+1)
}else!(0<=g)&&d<f&&(g=this.lineRatio,this.lineConfig[b].t-=e*g)
},seperateLine2:function(b,d,e){
e||(e=0);
for(var f=e,g=e,j=!1;
!j;
)if(0<f){
e=this.lineArray[b][f];
var m=this.lineArray[b][f-1];
e&&m?e.color==m.color?f--:j=!0:j=!0
}else j=!0;
for(j=!1;
!j;
)g<this.lineArray[b].length-1?(e=this.lineArray[b].length-1,e=this.lineArray[b][g],
e.color==this.lineArray[b][g+1].color?g++:j=!0):j=!0;
e=this.lineArray[b].length;
if(0<=f-1&&f<e){
g=this.lineRatio;
for(j=0;
j<f;
j++);
this.lineConfig[b].isStop=!0;
d||(d=2);
j=!1;
b+1!=this.lineArray.length&&(j=!0);
this.lineConfig.splice(b+1,0,{
num:b+1,t:this.lineConfig[b].t-(f+d)*g,isStop:j,isEffect:!1
});
this.lineArray.splice(b+1,0,[]);
for(j=f;
j<e;
j++)this.lineArray[b+1].push(this.lineArray[b][j]);
this.lineArray[b].splice(f,e-f);
this.bangTween2(b,b+1);
d=this.lineArray[b].length-1;
f=this.lineArray[b].length-
2;
if(this.lineArray[b][d])var p=this.lineArray[b][d].color;
if(this.lineArray[b][f])var l=this.lineArray[b][f].color;
if(this.lineArray[b+1][0])var q=this.lineArray[b+1][0].color;
if(this.lineArray[b+1][1])var r=this.lineArray[b+1][1].color;
p==l&&l==q?this.chainTween(b,b+1):p==q&&q==r&&this.chainTween(b,b+1)
}
},setLine:function(){
for(var b=0;
b<this.lineArray.length;
b++)for(var d=this.lineArray[b].length,e=0;
e<d;
e++)this.lineArray[b][e].line=b
},refreshSetColor:function(){
this.setColor=[];
for(var b=0;
b<
this.lineConfig.length;
b++)for(var d=0;
d<this.lineArray[b].length;
d++){
for(var e=!1,f=0;
f<this.setColor.length;
f++)this.lineArray[b][d].color==this.setColor[f]&&(e=!0,f=99);
if(!e)try{
this.setColor.push(this.lineArray[b][d].color)
}catch(g){

}
}
},update:function(){
this.parent();
if(!ig.game.haltPlay){
if(this.isEndGame||this.isEndGame2)this.control.speedButton.isDisable=!0,this.control.soundButton.isDisable=!0;
this.isSpawnMarble||this.spawnMarble();
this.spawnTimer&&0<this.spawnTimer.delta()&&(this.spawnTimer=
!1);
this.startBoostTimer&&(0<this.startBoostTimer.delta()?this.startBoostTimer=this.isStartBoost=!1:this.boostSpeed=0.004<this.boostSpeed?this.boostSpeed-1E-4:0.004);
this.checkConnect();
if(this.timer){
var b=this.timer.delta();
ig.game.time=Math.floor(b)
}else this.timer=new ig.Timer;
this.updatePowerTimer();
0==this.lineArray.length&&!this.isEndGame2&&(this.isEndGame2=!0,this.projectile.isDisable=!0,this.timer.pause(),this.winPrep());
this.isEndGame2&&this.startBonusSfx&&(ig.soundHandler.sfxPlayer.soundList.bonus.playing()||
ig.soundHandler.sfxPlayer.play("bonus"))
}
},winPrep:function(){
var b=this.lastMarble.counterPos,d=this.lastMarble.pos.x+this.lastMarble.size.x/2-this.offsetPath.x,e=this.lastMarble.pos.y+this.lastMarble.size.y/2-this.offsetPath.y,f=!1,g=[],j=null,m=null,p=this.holeIn.pos.x+this.holeIn.size.x/2,l=this.holeIn.pos.y+this.holeIn.size.y/2,q=0;
a:for(;
q<this.pointArray.length;
q++)for(var r=this.generateMapPoints(this.pointArray[q]),s=0;
s<r.length;
s++){
var t=r[s];
if(null!=j){
if(this.generateDistance(t.x+this.offsetPath.x,
t.y+this.offsetPath.y,p,l)<this.holeOut.size.x/2)break a;
this.generateDistance(j.x,j.y,t.x,t.y);
f&&this.generateDistance(m.x,m.y,t.x,t.y)>=this.lastMarble.size.x&&(g.push({
point:this.singleScore,pos:t
}),m=t);
q<=b&&!f&&this.generateDistance(j.x,j.y,d,e)<0.1*this.lastMarble.size.x&&(f=!0,m=t)
}j=t
}this.bonusPoints=g;
b=2E3/this.bonusPoints.length;
150<b&&(b=150);
for(q=d=0;
q<this.bonusPoints.length;
q++)e=this.bonusPoints[q],t=new Vector2(e.pos.x+this.offsetPath.x,e.pos.y+this.offsetPath.y),d=q*b,ig.game.spawnEntity(EntityBonusScore,
t.x,t.y,{
scoreTxt:e.point,zIndex:this.zIndex+1
}).tweenOut(b,d),ig.game.sortEntitiesDeferred();
this.startBonusSfx=!0;
q=d+5*b;
2E3<q&&(q=2E3);
setTimeout(function(){
this.startBonusSfx=!1;
this.showEndText("win")
}.bind(this),q)
},generateDistance:function(b,d,e,f){
b-=e;
d-=f;
return Math.sqrt(b*b+d*d)
},testValue1:0,testValue2:0,testValue3:0,recordLevel:function(b){
var d=this.level,e=ig.game.sessionData.currLevel;
return"win"==b&&e<=d?(b=d+1,ig.game.sessionData.currLevel=b,ig.game.save("currLevel",b),!0):!1
},
checkKill:function(){
for(var b=0;
b<this.lineArray.length;
b++)for(var d=0;
d<this.lineArray[b].length;
d++);

},checkConnect:function(){
if(1<this.lineConfig.length){
for(var b=this.lineConfig.length,d=[],e=0;
e<b;
e++)this.lineConfig[e].isStop&&d.push({
t:this.lineConfig[e].t-this.lineArray[e].length*this.lineRatio,index:e
});
for(e=0;
e<d.length;
e++)if(b=e+1,this.lineConfig[b]){
if(this.lineConfig[b].t&&this.lineConfig[b].t>d[e].t){
var f=this.lineArray[d[e].index].length;
this.lineArray[b]=this.lineArray[d[e].index].concat(this.lineArray[b]);

this.lineConfig[b].t=this.lineConfig[d[e].index].t;
this.lineConfig.splice(d[e].index,1);
this.lineArray.splice(d[e].index,1);
this.refreshLineIndex();
this.setLine();
this.checkThreePair(b-1,!0,f);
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
b.save();
this.drawQuadPath();
var d=this.control.speedButton.pos.x-(this.control.soundButton.pos.x+
this.control.soundButton.size.x),e=d/4;
b.fillStyle="white";
b.font="25px "+fonts.font3;
b.textAlign="center";
var f=ig.game.level-1,d=(ig.system.width-d)/2+e/2;
b.fillText(_STRINGS.Game.Chapter+" : "+(Math.floor(f/8)+1)+"  "+(_STRINGS.Game.level+" : "+(f%8+1)),d,30);
f=_STRINGS.Game.Score+": "+ig.game.writeThousands(ig.game.score);
d+=e;
b.fillText(f,d,30);
f=ig.game.countMin(ig.game.time);
d+=e;
b.fillText(f,d,30);
f=_STRINGS.Game.Shots+": "+ig.game.shots;
b.measureText(f);
b.fillText(f,d+e,30);
b.restore()
},
drawBonusPoints:function(){
var b=ig.system.context;
b.save();
b.globalAlpha=0.5;
b.fillStyle="red";
for(var d=0;
d<this.bonusPoints.length;
d++){
var e=this.bonusPoints[d].pos,f=this.lastMarble.size.x/2;
b.beginPath();
b.arc(e.x,e.y,f,0,2*Math.PI,!1);
b.closePath();
b.fill()
}b.restore()
},initConfig:function(){
this.uiConfig=ig.LevelData.uiConfig;
var b="level"+this.level;
this.uiConfig[b].offsetPath&&(this.offsetPath=this.uiConfig[b].offsetPath)
},initDeco:function(){
this.decoNum=0;
this.decoArry=[];
switch(this.level){
default:this.decoNum=
0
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
}
},testFirst:!1,bezier:function(b,d,e,f){
return[b,d,e,f]
},getArcLengthReturn:function(b){
this.len=100;
this.arcLengths=Array(this.len+1);
this.arcLengths[0]=0;
for(var d=this.getX(0,b),e=this.getY(0,b),f=0,g=1;
g<=this.len;
g+=1){
var j=this.getX(0.01*g,b),m=this.getY(0.01*g,b),d=d-j,e=e-m,f=f+Math.sqrt(d*d+e*e);
this.arcLengths[g]=f;
d=j;
e=m
}return f
},getArcLength:function(b){
this.len=100;
this.arcLengths=Array(this.len+
1);
this.arcLengths[0]=0;
for(var d=this.getX(0,b),e=this.getY(0,b),f=0,g=1;
g<=this.len;
g+=1){
var j=this.getX(0.01*g,b),m=this.getY(0.01*g,b),d=d-j,e=e-m,f=f+Math.sqrt(d*d+e*e);
this.arcLengths[g]=f;
d=j;
e=m
}this.length=f
},initCurve:function(){
this.pointArray=[];
this.setLevel(this.level)
},insertArray:function(b,d,e,f){
b=this.bezier(b,d,e,f);
this.pointArray.push(b);
b=this.getArcLengthReturn(b);
this.lengthArray&&this.lengthArray.push(b)
},map:function(b){
b*=this.arcLengths[this.len];
for(var d=0,e=this.len,
f=0;
d<e;
)f=d+((e-d)/2|0),this.arcLengths[f]<b?d=f+1:e=f;
this.arcLengths[f]>b&&f--;
d=this.arcLengths[f];
return d===b?f/this.len:(f+(b-d)/(this.arcLengths[f+1]-d))/this.len
},getMx:function(b,d){
return this.getX(this.map(b),d)
},getMy:function(b,d){
return this.getY(this.map(b),d)
},getX:function(b,d){
return(1-b)*(1-b)*(1-b)*d[0].x+3*((1-b)*(1-b))*b*d[1].x+3*(1-b)*(b*b)*d[2].x+b*b*b*d[3].x
},getY:function(b,d){
return(1-b)*(1-b)*(1-b)*d[0].y+3*((1-b)*(1-b))*b*d[1].y+3*(1-b)*(b*b)*d[2].y+b*b*b*d[3].y
},firstClear:!1,
generateMapPoints:function(b){
var d={
x:b[0].x,y:b[0].y
},e={
x:b[1].x,y:b[1].y
},f={
x:b[2].x,y:b[2].y
};
b={
x:b[3].x,y:b[3].y
};
for(var g=[],j=Math.PI,m=0;
200>=m;
m+=0.25){
var p=m/200,l=this.getCubicBezierXYatT(d,e,f,b,p),q=this.bezierTangent(d.x,e.x,f.x,b.x,p),p=this.bezierTangent(d.y,e.y,f.y,b.y,p),q=Math.atan2(p,q)-j/2;
g.push({
x:l.x,y:l.y,angle:q
})
}return g
},drawGradient:function(b){
var d=ig.game.hidCtx;
this.firstClear||(this.firstClear=!0,d.clearRect(0,0,canvas.width,canvas.height));
var e=this.pathWidth,
f=Math.PI;
b=this.generateMapPoints(b);
d.lineWidth=10;
for(var g=0;
g<b.length;
g++){
var j=b[g].x+e*Math.cos(b[g].angle),m=b[g].y+e*Math.sin(b[g].angle),p=b[g].x+e*Math.cos(b[g].angle-f),l=b[g].y+e*Math.sin(b[g].angle-f),q=d.createLinearGradient(j,m,p,l);
q.addColorStop(0,"#3f3010");
q.addColorStop(0.2,"#4e3c16");
q.addColorStop(0.8,"#4e3c16");
q.addColorStop(1,"#4e3c16");
d.strokeStyle=q;
d.beginPath();
d.moveTo(j,m);
d.lineTo(p,l);
d.stroke()
}j=b[0].x+e*Math.cos(b[0].angle);
m=b[0].y+e*Math.sin(b[0].angle);
d.strokeStyle=
"#3f3010";
d.lineWidth=1.5;
d.beginPath();
d.moveTo(j,m);
for(g=1;
g<b.length;
g++)j=b[g].x+e*Math.cos(b[g].angle),m=b[g].y+e*Math.sin(b[g].angle),d.lineTo(j,m);
d.stroke();
p=b[0].x+e*Math.cos(b[0].angle+f);
l=b[0].y+e*Math.sin(b[0].angle+f);
d.strokeStyle="#3f3010";
d.lineWidth=1.5;
d.beginPath();
d.moveTo(p,l);
for(g=0;
g<b.length;
g++)p=b[g].x+e*Math.cos(b[g].angle+f),l=b[g].y+e*Math.sin(b[g].angle+f),d.lineTo(p,l);
d.stroke()
},getCubicBezierXYatT:function(b,d,e,f,g){
var j=this.CubicN(g,b.x,d.x,e.x,f.x);
b=this.CubicN(g,
b.y,d.y,e.y,f.y);
return{
x:j,y:b
}
},CubicN:function(b,d,e,f,g){
var j=b*b;
return d+(3*-d+b*(3*d-d*b))*b+(3*e+b*(-6*e+3*e*b))*b+(3*f-3*f*b)*j+g*j*b
},bezierTangent:function(b,d,e,f,g){
return 3*g*g*(-b+3*d-3*e+f)+6*g*(b-2*d+e)+3*(-b+d)
},drawQuadPath:function(){
var b=ig.system.context;
b.save();
if(this.isAdjusting)this.pathImage=null;
else if(this.isCapture)b.drawImage(this.pathImage,this.offsetPath.x,this.offsetPath.y);
else{
this.firstClear=!1;
for(var d=0;
d<this.pointArray.length;
d++)this.drawGradient(this.pointArray[d],
d);
this.pathImage=new Image;
this.pathImage.src=ig.game.hidEle.toDataURL();
this.isCapture=!0
}b.restore();
if(!ig.game.paused&&!ig.game.haltPlay)for(b=0;
b<this.lineArray.length;
b++){
this.lineConfig[b].t||(this.lineConfig[b].t=0);
d=this.isEndGame?0.018:this.isStopSpeed?0:this.isStartBoost?this.boostSpeed:0.004*this.control.globalSpeedRate;
this.lineConfig[b].isStop&&(d=0);
this.lineConfig[b].isEffect&&(d=this.lineConfig[b].isEffect);
var e=this.pointArray.length;
this.lineConfig[b].t+=d;
for(d=0;
d<this.lineArray[b].length;
d++){
for(var f=
this.lineConfig[b].t-d*this.lineRatio,g=0;
1<=f;
)g+=1,f-=1;
g==e&&!this.lineArray[b][d].isKill&&(this.lineArray[b][d].isKill=!0,this.killCount++,this.isEndGame||(this.isEndGame=!0,this.countBallIn=0,this.timer.pause()),this.killCount==this.lineArray[b].length&&(this.isEndMable||(this.isEndMable=!0),this.projectile.isDisable=!0,this.timer.pause(),this.showEndText("lose")));
var j=this.lineConfig[b].isStop;
if(this.lineArray[b][d].isKill){
if(this.lineArray[b][d].isKill&&(0<this.lineArray[b][d].pos.x||0<
this.lineArray[b][d].pos.y))5>this.countBallIn&&ig.soundHandler.sfxPlayer.play("holeout"),this.countBallIn++,this.lineArray[b][d].updatePos(-1E3,-1E3)
}else{
this.getArcLength(this.pointArray[g]);
var m=this.getMx(f,this.pointArray[g]),f=this.getMy(f,this.pointArray[g]),m=m+this.offsetPath.x,f=f+this.offsetPath.y;
this.lineArray[b][d].updatePos(m,f,j);
this.lineArray[b][d].counterPos=g
}
}
}
},showEndText:function(b){
if("win"==b){
ig.soundHandler.sfxPlayer.play("winSound");
this.endTextString="WIN";
var d=this.recordLevel(b)
}else ig.soundHandler.sfxPlayer.play("loseSound"),
this.endTextString="LOSE",d=this.recordLevel(b);
this.endText.isEndGame=!0;
var e=this;
(new ig.TweenDef(this.endTextPos)).to({
y:ig.system.height/2
},1E3).onComplete(function(){
e.startEndGame(b,d)
}).easing(ig.Tween.Easing.Circular.EaseOut).start()
},startEndGame:function(b,d){
var e=this,f=(new ig.TweenDef(this.endTextPos)).to({
y:ig.system.height/2
},1E3).onComplete(function(){
g.start()
}).easing(ig.Tween.Easing.Circular.EaseIn),g=(new ig.TweenDef(this.endTextPos)).to({
y:ig.system.height+100
},500).onComplete(function(){
e.gotoEndScreen(b,
d)
}).easing(ig.Tween.Easing.Quadratic.EaseOut);
f.start()
},gotoEndScreen:function(b,d){
ig.game.isWin=b;
ig.game.isRecord=d;
ig.game.director.jumpTo(LevelEndcard)
},setLevel:function(){
var b=this.stringFile();
this.pointArray=[];
var d="level"+ig.game.level;
this.arcLen=[];
for(var e=0;
e<b[d].length;
e++){
for(var f=[],g=0;
g<b[d][e].length;
g++)f.push(b[d][e][g]);
f[0].x+=0;
f[1].x+=0;
f[2].x+=0;
f[3].x+=0;
f[0].y+=0;
f[1].y+=0;
f[2].y+=0;
f[3].y+=0;
this.insertArray(f[0],f[1],f[2],f[3]);
f=this.calculateArcLength(f[0],
f[1],f[2],f[3]);
this.arcLen.push(f)
}
},calculateArcLength:function(b,d,e,f){
var g=this.lengthTwoPoint(f,b);
b=this.lengthTwoPoint(b,d);
d=this.lengthTwoPoint(e,d);
e=this.lengthTwoPoint(f,e);
return(b+d+e+g)/2
},lengthTwoPoint:function(b,d){
var e=b.x-d.x,f=b.y-d.y;
return Math.sqrt(e*e+f*f)
},isFlashPower:!1,isPowering:!1,updatePowerTimer:function(){
this.disableTimer&&0<this.disableTimer.delta()&&(this.disablePower(),this.disableTimer=!1);
this.powerTImer&&(0<this.powerTImer.delta()&&!this.isPowering&&(this.isPowering=
!0),2<this.powerTImer.delta()&&(this.deactivePower(),this.powerTImer=!1))
},disablePower:function(){
this.isPause=this.isBackward=!1
},activePower:function(b){
this.powerTImer=new ig.Timer(2);
switch(b){
case "backward":this.control.globalSpeedRate=-1;
break;
case "pause":this.control.globalSpeedRate=0
}
},deactivePower:function(){
this.control.globalSpeedRate=0.4
},stringFile:function(){
return ig.LevelData.stringFile()
}
});
EntityDecoBush=ig.Entity.extend({
zIndex:4700,type:ig.Entity.TYPE.B,isBush:!0,size:{
x:30,
y:30
},init:function(b,d,e){
this.parent(b,d,e);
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
zIndex:5100,init:function(b,d,e){
this.parent(b,d,e);
this.isEndGame=!1
},update:function(){
this.parent()
},draw:function(){
this.parent();
var b=ig.system.context;
b.save();
this.isEndGame&&(b.fillStyle="rgba(0,0,0,0.4)",b.fillRect(0,0,ig.system.width,ig.system.height));

var d=_STRINGS.Game.win;
"LOSE"==this.control.endTextString&&(d=_STRINGS.Game.lose);
ig.game.drawGradientText(d,this.control.endTextPos.x,this.control.endTextPos.y-32.5,65,fonts.font1);
b.restore()
}
});
EntityBonusScore=ig.Entity.extend({
zIndex:5100,alpha:0,scoreTxt:0,scorePos:{

},drawScore:!1,animSheet:new ig.AnimationSheet("media/graphics/game/burst.png",0,0),imgAlpha:0,init:function(b,d,e){
this.animSheet.width=this.animSheet.image.width/9;
this.animSheet.height=this.animSheet.image.height;
this.size.x=
this.animSheet.width;
this.size.y=this.animSheet.height;
this.offset.x=this.size.x/2;
this.offset.y=this.size.y/2;
this.parent(b,d,e)
},tweenOut:function(b,d){
this.scorePos=new Vector2(this.pos.x,this.pos.y);
var e=this.scorePos.y-this.size.y/2;
(new ig.TweenDef(this.scorePos)).to({
y:e
},b).delay(d).onComplete(function(){
this.drawScore=!1
}.bind(this)).onStart(function(){
ig.game.score+=this.scoreTxt;
this.drawScore=!0;
this.alpha=1
}.bind(this)).start();
setTimeout(function(){
this.addAnim("burst",0.05,[0,1,2,
3,4,5,6,7,8],!0);
this.anims.burst.onComplete=function(){
this.kill()
}.bind(this);
this.currentAnim=this.anims.burst
}.bind(this),d)
},draw:function(){
this.parent();
var b=ig.system.context;
b.save();
this.drawScore&&(b.save(),b.globalAlpha=this.alpha,b.font="30px "+fonts.font3,b.fillStyle="white",b.textAlign="center",b.fillText("+"+this.scoreTxt,this.scorePos.x-10,this.scorePos.y+9),b.restore());
b.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.game-marble-path-editor").requires("impact.entity").defines(function(){
EntityGameMarblePathEditor=ig.Entity.extend({
zIndex:1600,pos:new Vector2(0,0),size:new Vector2(20,20),color:new ColorRGB(125,255,125,1),marbleArray:[],lineArray:[],lineConfig:[],lengthArray:[],killCount:0,isEndGame:!1,isEndMable:!1,pathImage:null,isCapture:!1,isStartBoost:!0,boostSpeed:0.018,offsetPath:{
x:0,y:0
},holeImg:new ig.Image("media/graphics/game/hole-greenland.png"),init:function(b,d,e){
this.parent(b,
d,e);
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
ig.game.map=24<this.level?"sand":166<this.level?"rock":8<this.level?"lake":"mountain";
this.themes=ig.game.map;
this.initConfig();
this.addButton=ig.game.spawnEntity(EntityAddButton,0,0,{
control:this
});
this.testButton=ig.game.spawnEntity(EntityTestButton,
0,0,{
control:this
});
this.enableLineBtn=ig.game.spawnEntity(EntityToggleOnOff,this.testButton.pos.x,this.testButton.pos.y-this.testButton.size.y-10,{
zIndex:this.addButton.zIndex,control:this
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
}ig.game.isWin=
!1;
this.endTextPos={
x:ig.system.width/2,y:-500
};
this.endTextString="";
b="level"+this.level;
(b=this.stringFile()[b])||(b=[[{
x:128,y:222
},{
x:201,y:222
},{
x:263,y:223
},{
x:368,y:224
}],[{
x:273,y:112
},{
x:349,y:127
},{
x:419,y:110
},{
x:507,y:143
}]]);
for(d=0;
d<b.length;
d++)for(e=0;
e<b[d].length;
e++){
var f=b[d][e];
f.x+=0;
f.y+=0
}for(d=0;
d<b.length;
d++)this.manualAddLine(b[d])
},isTestReady:!0,spawnFakeMarble:function(){
this.isTestReady&&(this.spawnMarble(),this.isTestReady=!1)
},spawnMarble:function(){
var b=20;
this.isSpawnMarable=
!0;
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
}this.lineArray=[];
this.lineConfig=[];
this.isEndMable=!1;
this.killCount=0;
this.isStartBoost=this.isEndGame=!1;
this.lineArray.push([]);
this.lineConfig.push({
num:0,t:0,isStop:!1,isEffect:!1
});
for(var d=this.colorGenerator(b),e=0;
e<b;
e++)this.lineArray[0].push(ig.game.spawnEntity(EntityGameMarble,
0,0,{
control:this,line:0,num:e,isProjectile:!1,color:d[e]
}));
this.refreshLineIndex()
},refreshLineIndex:function(){
for(var b=0;
b<this.lineArray.length;
b++)for(var d=0;
d<this.lineArray[b].length;
d++)this.lineArray[b][d].arrIndex=d
},refreshMarbleNum:function(){
for(var b=0;
b<this.lineArray.length;
b++)for(var d=0;
d<this.lineArray[b].length;
d++)this.lineArray[b][d].num=d
},spawn2Marble:function(){
this.isSpawnMarable=!0;
this.lineArray.push([]);
this.lineConfig.push({
num:1,t:0,isStop:!1,isEffect:!1
});
for(var b=
this.colorGenerator(3),d=0;
3>d;
d++)this.lineArray[1].push(ig.game.spawnEntity(EntityGameMarble,0,0,{
control:this,line:1,num:d,isProjectile:!1,color:b[d]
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
}for(var d=[],e=0;
e<b;
e++){
var f=this.setColor.length,f=Math.floor(Math.random()*f)+0;
1<e?this.setColor[f]==d[e-1]&&this.setColor[f]==d[e-2]?e--:d.push(this.setColor[f]):d.push(this.setColor[f])
}getColorArray2="green green red blue red blue yellow red blue green green yellow red green blue".split(" ");
getColorArray3="red blue blue blue red blue blue blue blue red blue blue blue red blue blue blue red blue blue blue".split(" ");

return d
},checkThreePair:function(b,d,e){
if(this.lineArray[b]){
this.refreshMarbleNum();
this.testFirst=!0;
var f=!1;
e||(e=0);
for(var g=e,j=!1;
!j;
)if(0<g){
var m=this.lineArray[b][g],p=this.lineArray[b][g-1];
m&&p?m.color==p.color?g--:j=!0:j=!0
}else-1==g&&-1==e?e=g=0:j=!0;
for(p=!1;
!p;
)e<this.lineArray[b].length-1?(m=this.lineArray[b][e],(j=this.lineArray[b][e+1])&&m?m.color==j.color?e++:p=!0:p=!0):p=!0;
for(m=0;
m<this.lineArray[b].length;
m++);
for(;
g<e;
g++)if(0<=g){
if(this.lineArray[b][g])var l=this.lineArray[b][g].color;

else{
this.refreshMarbleNum();
break
}for(var q=g,j=!1,m=0,p=[];
!j;
)this.lineArray[b][q].color==l?(m++,p.push(q)):j=!0,q++,q>=this.lineArray[b].length&&(j=!0);
if(3<=m){
p.reverse();
for(var f=this.lineArray[b][p[0]],l=100*m*(1+this.numChain),q=this.numChain,r="",j=0;
j<p.length;
j++)if(this.lineArray[b][p[j]]){
this.lineArray[b][p[j]].powerType&&(r=this.lineArray[b][p[j]].powerType);
if(j==p.length-1){
var s=p[j]-1;
this.lineArray[b][s]&&this.lineArray[b][s].isStone&&(2==this.lineArray[b][s].stoneCount?this.lineArray[b][s].stoneCount=
1:1==this.lineArray[b][s].stoneCount&&(this.lineArray[b][s].stoneCount=0,this.lineArray[b][s].isStone=!1),m--)
}else 0==j&&this.lineArray[b][p[j]+1]&&this.lineArray[b][p[j]+1].isStone&&(2==this.lineArray[b][p[j]+1].stoneCount?this.lineArray[b][p[j]+1].stoneCount=1:1==this.lineArray[b][p[j]+1].stoneCount&&(this.lineArray[b][p[j]+1].stoneCount=0,this.lineArray[b][p[j]+1].isStone=!1),m--);
this.lineArray[b][p[j]].isIce?(this.lineArray[b][p[j]].isIce=!1,m--):this.lineArray[b][p[j]].isStone||(this.lineArray[b][p[j]].breakMarble(),
this.lineArray[b].splice(p[j],1))
}d?this.seperateLine(b,g,m):this.seperateLine(b,g,m-1);
ig.game.score+=l;
this.control.scoreText.scoreTween(l,f,r,q);
f=!0;
this.refreshSetColor();
this.projectile.changeBall();
this.setLine();
this.refreshMarbleNum()
}
}f&&ig.soundHandler.sfxPlayer.play("crackSound");
ig.soundHandler.sfxPlayer.play("hitSound");
this.refreshLineIndex();
this.checkEmptyArray();
for(j=0;
j<this.lineConfig.length;
j++)j==this.lineConfig.length-1&&this.lineConfig[j].isStop&&(this.lineConfig[j].isStop=
!1);
return f
}if(0<b){
b-=1;
for(d=0;
d<this.lineArray[b].length;
d++)this.checkThreePair(b,!1,d)
}else console.error("Still not found, return")
},numChain:0,chainTween:function(b){
this.numChain+=1;
this.lineConfig[b].isEffect=-0.001;
var d=this;
this.tweenEffect=(new ig.TweenDef(this.lineConfig[b])).to({
isEffect:-0.02
},1E3).onComplete(function(){
d.numChain=0
}).easing(ig.Tween.Easing.Cubic.EaseOut);
this.tweenEffect.start()
},bangTween:function(b,d){
this.lineConfig[b].isEffect=0.01;
this.lineConfig[d].isEffect=
-0.015;
this.tweenEffect=(new ig.TweenDef(this.lineConfig[b])).to({
isEffect:0
},200).onComplete(function(){
this.isEffect=!1
}).easing(ig.Tween.Easing.Cubic.EaseIn);
this.tweenEffect2=(new ig.TweenDef(this.lineConfig[d])).to({
isEffect:0
},200).onComplete(function(){
this.isEffect=!1
}).easing(ig.Tween.Easing.Cubic.EaseIn);
this.tweenEffect.start();
this.tweenEffect2.start()
},bangTween2:function(b,d){
this.lineConfig[b].isEffect=0.001;
this.lineConfig[d].isEffect=-0.005;
this.tweenEffect=(new ig.TweenDef(this.lineConfig[b])).to({
isEffect:0
},
150).onComplete(function(){
this.isEffect=!1
}).easing(ig.Tween.Easing.Cubic.EaseOut);
this.tweenEffect2=(new ig.TweenDef(this.lineConfig[d])).to({
isEffect:0
},150).onComplete(function(){
this.isEffect=!1
}).easing(ig.Tween.Easing.Cubic.EaseOut);
this.tweenEffect.start();
this.tweenEffect2.start()
},headTween:function(b,d){
this.tweenEffect3=(new ig.TweenDef(this.lineConfig[b])).to({
t:d
},100).onComplete(function(){

}).easing(ig.Tween.Easing.Sinusoidal.EaseOut);
this.tweenEffect3.start()
},printArray:function(){
for(var b=
0;
b<this.lineArray.length;
b++)for(var d=0;
d<this.lineArray[b].length;
d++);

},checkEmptyArray:function(){
for(var b=0;
b<this.lineArray.length;
b++)0>=this.lineArray[b].length&&(this.lineArray.splice(b,1),this.lineConfig.splice(b,1))
},seperateLine:function(b,d,e){
var f=this.lineArray[b].length,g=d-1;
if(0<=g&&d<f){
for(g=0;
g<d;
g++);
this.lineConfig[b].isStop=!0;
e||(e=2);
g=!1;
b+1!=this.lineArray.length&&(g=!0);
this.lineConfig.splice(b+1,0,{
num:b+1,t:this.lineConfig[b].t-0.17*(d+e),isStop:g,isEffect:!1
});
this.lineArray.splice(b+
1,0,[]);
for(g=d;
g<f;
g++)this.lineArray[b+1].push(this.lineArray[b][g]);
this.lineArray[b].splice(d,f-d);
d=this.lineArray[b].length-1;
e=this.lineArray[b].length-2;
if(this.lineArray[b][d])var j=this.lineArray[b][d].color;
if(this.lineArray[b][e])var m=this.lineArray[b][e].color;
if(this.lineArray[b+1][0])var p=this.lineArray[b+1][0].color;
if(this.lineArray[b+1][1])var l=this.lineArray[b+1][1].color;
j==m&&m==p?this.chainTween(b,b+1):j==p&&p==l&&this.chainTween(b,b+1)
}else!(0<=g)&&d<f&&(this.lineConfig[b].t-=
0.17*e)
},seperateLine2:function(b,d,e){
e||(e=0);
for(var f=e,g=!1;
!g;
)if(0<f){
var j=this.lineArray[b][f],m=this.lineArray[b][f-1];
j&&m?j.color==m.color?f--:g=!0:g=!0
}else g=!0;
for(g=!1;
!g;
)e<this.lineArray[b].length-1?(j=this.lineArray[b].length-1,j=this.lineArray[b][e],j.color==this.lineArray[b][e+1].color?e++:g=!0):g=!0;
j=this.lineArray[b].length;
if(0<=f-1&&f<j){
for(e=0;
e<f;
e++);
this.lineConfig[b].isStop=!0;
d||(d=2);
e=!1;
b+1!=this.lineArray.length&&(e=!0);
this.lineConfig.splice(b+1,0,{
num:b+1,t:this.lineConfig[b].t-
0.17*(f+d),isStop:e,isEffect:!1
});
this.lineArray.splice(b+1,0,[]);
for(e=f;
e<j;
e++)this.lineArray[b+1].push(this.lineArray[b][e]);
this.lineArray[b].splice(f,j-f);
this.bangTween2(b,b+1);
d=this.lineArray[b].length-1;
f=this.lineArray[b].length-2;
if(this.lineArray[b][d])var p=this.lineArray[b][d].color;
if(this.lineArray[b][f])var l=this.lineArray[b][f].color;
if(this.lineArray[b+1][0])var q=this.lineArray[b+1][0].color;
if(this.lineArray[b+1][1])var r=this.lineArray[b+1][1].color;
p==l&&l==q?this.chainTween(b,
b+1):p==q&&q==r&&this.chainTween(b,b+1)
}
},setLine:function(){
for(var b=0;
b<this.lineArray.length;
b++)for(var d=this.lineArray[b].length,e=0;
e<d;
e++)this.lineArray[b][e].line=b
},refreshSetColor:function(){
this.setColor=[];
for(var b=0;
b<this.lineConfig.length;
b++)for(var d=0;
d<this.lineArray[b].length;
d++){
for(var e=!1,f=0;
f<this.setColor.length;
f++)this.lineArray[b][d].color==this.setColor[f]&&(e=!0,f=99);
if(!e)try{
this.setColor.push(this.lineArray[b][d].color)
}catch(g){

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
var d=this.level,e=ig.game.sessionData.currLevel;
return"win"==b&&e<=d?(b=d+1,ig.game.sessionData.currLevel=b,ig.game.save("currLevel",b),!0):!1
},checkKill:function(){
for(var b=0;
b<this.lineArray.length;
b++)for(var d=0;
d<this.lineArray[b].length;
d++);

},checkConnect:function(){
if(1<this.lineConfig.length){
for(var b=this.lineConfig.length,d=[],e=0;
e<b;
e++)this.lineConfig[e].isStop&&d.push({
t:this.lineConfig[e].t-
0.17*this.lineArray[e].length,index:e
});
for(e=0;
e<d.length;
e++)if(b=e+1,this.lineConfig[b]){
if(this.lineConfig[b].t&&this.lineConfig[b].t>d[e].t){
var f=this.lineArray[d[e].index].length;
this.lineArray[b]=this.lineArray[d[e].index].concat(this.lineArray[b]);
this.lineConfig[b].t=this.lineConfig[d[e].index].t;
this.lineConfig.splice(d[e].index,1);
this.lineArray.splice(d[e].index,1);
this.refreshLineIndex();
this.setLine();
this.checkThreePair(b-1,!0,f);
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
b.font="25px "+fonts.font3;
b.fillStyle="white";
if(0<this.circleAdjustArray.length)for(var d=0;
d<this.circleAdjustArray.length;
d++)for(var e=0;
e<this.circleAdjustArray[d].length;
e++)this.circleAdjustArray[d][e].visible&&(0==e?(b.beginPath(),b.strokeStyle="black",b.moveTo(this.circleAdjustArray[d][e].pos.x,this.circleAdjustArray[d][e].pos.y)):
(b.lineTo(this.circleAdjustArray[d][e].pos.x,this.circleAdjustArray[d][e].pos.y),3==e&&b.stroke()))
},initConfig:function(){
this.uiConfig=ig.LevelData.uiConfig;
var b="level"+this.level;
this.uiConfig[b].offsetPath&&(this.offsetPath=this.uiConfig[b].offsetPath)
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
case 14:this.decoNum=
2;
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
}
},testFirst:!1,drawValueT:function(){
for(var b=ig.system.context,d=0;
d<this.lineConfig.length;
d++){
b.font="30px "+fonts.font3;
b.fillStyle="white";
this.lineConfig[d].t.toFixed(2);
var e=this.lineArray[d].length;
b.fillText(e,
this.lineArray[d][e-1].pos.x,this.lineArray[d][e-1].pos.y);
this.testFirst&&1==d&&(this.testFirst=!1);
b.fillText("0",this.lineArray[d][0].pos.x,this.lineArray[d][0].pos.y)
}
},bezier:function(b,d,e,f){
return[b,d,e,f]
},getArcLengthReturn:function(b){
this.len=100;
this.arcLengths=Array(this.len+1);
this.arcLengths[0]=0;
for(var d=this.getX(0,b),e=this.getY(0,b),f=0,g=1;
g<=this.len;
g+=1){
var j=this.getX(0.01*g,b),m=this.getY(0.01*g,b),d=d-j,e=e-m,f=f+Math.sqrt(d*d+e*e);
this.arcLengths[g]=f;
d=j;
e=m
}return f
},
getArcLength:function(b){
this.len=100;
this.arcLengths=Array(this.len+1);
this.arcLengths[0]=0;
for(var d=this.getX(0,b),e=this.getY(0,b),f=0,g=1;
g<=this.len;
g+=1){
var j=this.getX(0.01*g,b),m=this.getY(0.01*g,b),d=d-j,e=e-m,f=f+Math.sqrt(d*d+e*e);
this.arcLengths[g]=f;
d=j;
e=m
}this.length=f
},initCurve:function(){
this.pointArray=[]
},insertArray:function(b,d,e,f){
b=this.bezier(b,d,e,f);
this.pointArray.push(b);
console.log("this.pointArray");
console.log(this.lineConfig);
b=this.getArcLengthReturn(b);
this.lengthArray&&
this.lengthArray.push(b)
},map:function(b){
b*=this.arcLengths[this.len];
for(var d=0,e=this.len,f=0;
d<e;
)f=d+((e-d)/2|0),this.arcLengths[f]<b?d=f+1:e=f;
this.arcLengths[f]>b&&f--;
d=this.arcLengths[f];
return d===b?f/this.len:(f+(b-d)/(this.arcLengths[f+1]-d))/this.len
},getMx:function(b,d){
return this.getX(this.map(b),d)
},getMy:function(b,d){
return this.getY(this.map(b),d)
},getX:function(b,d){
return(1-b)*(1-b)*(1-b)*d[0].x+3*((1-b)*(1-b))*b*d[1].x+3*(1-b)*(b*b)*d[2].x+b*b*b*d[3].x
},getY:function(b,d){
return(1-
b)*(1-b)*(1-b)*d[0].y+3*((1-b)*(1-b))*b*d[1].y+3*(1-b)*(b*b)*d[2].y+b*b*b*d[3].y
},firstClear:!1,drawGradient:function(b,d){
var e=ig.game.hidCtx;
this.firstClear||(this.firstClear=!0,e.clearRect(0,0,canvas.width,canvas.height));
this.drawPath(e,b,d)
},drawGradient2:function(b,d){
this.drawPath(ig.system.context,b,d)
},drawPath:function(b,d){
b||(b=ig.system.context);
for(var e={
x:d[0].x,y:d[0].y
},f={
x:d[1].x,y:d[1].y
},g={
x:d[2].x,y:d[2].y
},j={
x:d[3].x,y:d[3].y
},m=[],p=Math.PI,l=0;
200>=l;
l+=0.25){
var q=l/
200,r=this.getCubicBezierXYatT(e,f,g,j,q),s=this.bezierTangent(e.x,f.x,g.x,j.x,q),q=this.bezierTangent(e.y,f.y,g.y,j.y,q),s=Math.atan2(q,s)-p/2;
m.push({
x:r.x,y:r.y,angle:s
})
}b.lineWidth=10;
for(e=0;
e<m.length;
e++)f=m[e].x+22*Math.cos(m[e].angle),g=m[e].y+22*Math.sin(m[e].angle),j=m[e].x+22*Math.cos(m[e].angle-p),l=m[e].y+22*Math.sin(m[e].angle-p),r=b.createLinearGradient(f,g,j,l),r.addColorStop(0,"#3f3010"),r.addColorStop(0.2,"#4e3c16"),r.addColorStop(0.8,"#4e3c16"),r.addColorStop(1,"#4e3c16"),b.strokeStyle=
r,b.beginPath(),b.moveTo(f,g),b.lineTo(j,l),b.stroke();
f=m[0].x+22*Math.cos(m[0].angle);
g=m[0].y+22*Math.sin(m[0].angle);
b.strokeStyle="#3f3010";
b.lineWidth=1.5;
b.beginPath();
b.moveTo(f,g);
for(e=1;
e<m.length;
e++)f=m[e].x+22*Math.cos(m[e].angle),g=m[e].y+22*Math.sin(m[e].angle),b.lineTo(f,g);
b.stroke();
j=m[0].x+22*Math.cos(m[0].angle+p);
l=m[0].y+22*Math.sin(m[0].angle+p);
b.strokeStyle="#3f3010";
b.lineWidth=1.5;
b.beginPath();
b.moveTo(j,l);
for(e=0;
e<m.length;
e++)j=m[e].x+22*Math.cos(m[e].angle+p),l=
m[e].y+22*Math.sin(m[e].angle+p),b.lineTo(j,l);
b.stroke()
},getCubicBezierXYatT:function(b,d,e,f,g){
var j=this.CubicN(g,b.x,d.x,e.x,f.x);
b=this.CubicN(g,b.y,d.y,e.y,f.y);
return{
x:j,y:b
}
},CubicN:function(b,d,e,f,g){
var j=b*b;
return d+(3*-d+b*(3*d-d*b))*b+(3*e+b*(-6*e+3*e*b))*b+(3*f-3*f*b)*j+g*j*b
},bezierTangent:function(b,d,e,f,g){
return 3*g*g*(-b+3*d-3*e+f)+6*g*(b-2*d+e)+3*(-b+d)
},drawQuadPath:function(){
var b=ig.system.context;
b.save();
if(this.isAdjusting){
this.pathImage=null;
for(var d=0;
d<this.pointArray.length;
d++)this.drawGradient2(this.pointArray[d],
d)
}else if(this.isCapture)b.drawImage(this.pathImage,0,0);
else{
this.firstClear=!1;
for(d=0;
d<this.pointArray.length;
d++)this.drawGradient(this.pointArray[d],d);
this.pathImage=new Image;
this.pathImage.src=ig.game.hidEle.toDataURL();
this.isCapture=!0
}b.restore();
if(!ig.game.paused)for(b=0;
b<this.lineArray.length;
b++){
this.lineConfig[b].t||(this.lineConfig[b].t=0);
d=this.isEndGame?0.018:this.isStopSpeed?0:this.isStartBoost?this.boostSpeed:0.004*this.control.globalSpeedRate;
this.lineConfig[b].isStop&&
(d=0);
this.lineConfig[b].isEffect&&(d=this.lineConfig[b].isEffect);
var e=this.pointArray.length;
this.lineConfig[b].t+=d;
for(d=0;
d<this.lineArray[b].length;
d++){
for(var f=this.lineConfig[b].t-0.17*d,g=0;
1<=f;
)g+=1,f-=1;
g==e&&!this.lineArray[b][d].isKill&&(this.lineArray[b][d].isKill=!0,this.killCount++,this.isEndGame||(this.isEndGame=!0,this.timer.pause()),this.killCount==this.lineArray[b].length&&(this.isEndMable||(this.isEndMable=!0),this.timer.pause(),this.showEndText("lose")));
try{
if(this.lineArray[b][d].isKill)this.lineArray[b][d].isKill&&
this.lineArray[b][d].updatePos(-1E3,-1E3);
else{
this.getArcLength(this.pointArray[g]);
var j=this.getMx(f,this.pointArray[g]),m=this.getMy(f,this.pointArray[g]);
this.lineArray[b][d].updatePos(j,m,!0)
}
}catch(p){

}
}
}
},showEndText:function(){
this.isTestReady=!0
},startEndGame:function(b,d){
var e=this,f=(new ig.TweenDef(this.endTextPos)).to({
y:ig.system.height/2
},1E3).onComplete(function(){
g.start()
}).easing(ig.Tween.Easing.Circular.EaseIn),g=(new ig.TweenDef(this.endTextPos)).to({
y:ig.system.height+100
},
500).onComplete(function(){
e.gotoEndScreen(b,d)
}).easing(ig.Tween.Easing.Quadratic.EaseOut);
f.start()
},gotoEndScreen:function(b,d){
ig.game.isWin=b;
ig.game.isRecord=d;
ig.game.director.jumpTo(LevelEndcard)
},setLevel:function(){
var b=this.stringFile();
this.pointArray=[];
var d="level"+ig.game.level;
this.arcLen=[];
for(var e=0;
e<b[d].length;
e++){
for(var f=[],g=0;
g<b[d][e].length;
g++)f.push(b[d][e][g]);
this.insertArray(f[0],f[1],f[2],f[3]);
f=this.calculateArcLength(f[0],f[1],f[2],f[3]);
this.arcLen.push(f)
}
},
circleAdjustArray:[],addLine:function(){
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
for(var b=[],d=this.pointArray.length-1,e=this.randomRgba(),f=0;
f<this.pointArray[d].length;
f++){
var g=ig.game.spawnEntity(EntityCircleAdjust,0,0,{
control:this,num:d,num2:f,touchPoint:this.pointArray[d][f],color:e
});
b.push(g)
}this.circleAdjustArray.push(b);
ig.game.spawnEntity(EntityLineToggleButton,0,0,{
control:this,num:this.pointArray.length
})
},
manualAddLine:function(b){
b=this.bezier(b[0],b[1],b[2],b[3]);
this.pointArray.push(b);
b=[];
for(var d=this.pointArray.length-1,e=this.randomRgba(),f=0;
f<this.pointArray[d].length;
f++){
var g=ig.game.spawnEntity(EntityCircleAdjust,0,0,{
control:this,num:d,num2:f,touchPoint:this.pointArray[d][f],color:e
});
b.push(g)
}this.circleAdjustArray.push(b);
ig.game.spawnEntity(EntityLineToggleButton,0,0,{
control:this,num:this.pointArray.length
})
},randomRgba:function(){
var b=Math.round,d=Math.random;
return"rgba("+b(255*
d())+","+b(255*d())+","+b(255*d())+",1)"
},toggleAdjust:function(b){
for(var d=0;
d<this.circleAdjustArray[b].length;
d++)this.circleAdjustArray[b][d].visibleToggle()
},calculateArcLength:function(b,d,e,f){
var g=this.lengthTwoPoint(f,b);
b=this.lengthTwoPoint(b,d);
d=this.lengthTwoPoint(e,d);
e=this.lengthTwoPoint(f,e);
return(b+d+e+g)/2
},lengthTwoPoint:function(b,d){
var e=b.x-d.x,f=b.y-d.y;
return Math.sqrt(e*e+f*f)
},isFlashPower:!1,isPowering:!1,updatePowerTimer:function(){
this.disableTimer&&0<this.disableTimer.delta()&&
(this.disablePower(),this.disableTimer=!1);
this.powerTImer&&(0<this.powerTImer.delta()&&!this.isPowering&&(this.isPowering=!0),2<this.powerTImer.delta()&&(this.deactivePower(),this.powerTImer=!1))
},disablePower:function(){
this.isPause=this.isBackward=!1
},activePower:function(b){
this.powerTImer=new ig.Timer(2);
switch(b){
case "backward":this.control.globalSpeedRate=-1;
break;
case "pause":this.control.globalSpeedRate=0
}
},deactivePower:function(){
this.control.globalSpeedRate=0.4
},stringFile:function(){
return ig.LevelData.stringFile()
}
});

EntityDecoBush=ig.Entity.extend({
zIndex:4700,type:ig.Entity.TYPE.B,isBush:!0,size:{
x:30,y:30
},init:function(b,d,e){
this.parent(b,d,e);
this.pos.x=this.decoPos.x+45;
this.pos.y=this.decoPos.y+45
},update:function(){
this.parent()
},draw:function(){
this.parent();
this.holeImg3.draw(this.decoPos.x,this.decoPos.y)
}
});
EntityCircleAdjust=ig.Entity.extend({
type:ig.Entity.TYPE.A,zIndex:6E3,size:{
x:41,y:44
},ignorePause:!0,isClicked:!1,init:function(b,d,e){
this.parent(b,d,e);
this.pos.x=this.touchPoint.x;
this.pos.y=
this.touchPoint.y;
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
this.visible=!0
},update:function(){
this.parent();
ig.input.state("click")||this.isClicked&&this.released();
this.isClicked&&ig.input.state("click")&&this.reposThis()
},draw:function(){
this.parent();
if(this.visible){
var b=ig.system.context;
b.beginPath();
b.fillStyle=this.color;
b.arc(this.pos.x+this.size.x/2,this.pos.y+this.size.y/2,25,0,2*Math.PI);
b.fill();
b.font="20px "+fonts.font3;
b.fillStyle="#ffffff";
b.textAlign="center";
b.fillText(""+
(this.num+1),this.pos.x+this.size.x/2,this.pos.y+0.4*this.size.y);
b.fillText("P:"+(0==this.num2?"start":1==this.num2?"p1":2==this.num2?"p2":"end"),this.pos.x+this.size.x/2,this.pos.y+0.8*this.size.y)
}
},clicked:function(){
this.visible&&!this.isClicked&&(this.isClicked=!0,this.offset=new Vector2(this.pointer.pos.x-this.pos.x,this.pointer.pos.y-this.pos.y),this.isAdjustMarble||(this.isAdjustMarble=!0,this.zIndex=9999))
},released:function(){
this.visible&&this.isClicked&&(this.isClicked=!1,this.control.isCapture=
!1,this.isAdjustMarble=this.control.isAdjusting=!1,this.zIndex=6E3)
},reposThis:function(){
this.visible&&this.isAdjustMarble&&(this.pos.x=this.pointer.pos.x-this.offset.x,this.pos.y=this.pointer.pos.y-this.offset.y,this.control.pointArray[this.num][this.num2].x=Math.floor(this.pos.x),this.control.pointArray[this.num][this.num2].y=Math.floor(this.pos.y),this.control.isAdjusting=!0)
},leave:function(){

},visibleToggle:function(){
this.visible?(this.visible=!1,this.type=ig.Entity.TYPE.NONE):(this.visible=
!0,this.type=ig.Entity.TYPE.A)
}
});
EntityAddButton=ig.Entity.extend({
type:ig.Entity.TYPE.A,zIndex:9E3,size:{
x:70,y:72
},knob:new ig.AnimationSheet("media/graphics/game/blank-button.png",70,72),ignorePause:!0,isClicked:!1,init:function(b,d,e){
this.parent(b,d,e);
this.knob.width=this.knob.image.width;
this.knob.height=this.knob.image.height;
this.size.x=this.knob.width;
this.size.y=this.knob.height;
this.anims.idle=new ig.Animation(this.knob,0,[0],!0);
this.currentAnim=this.anims.idle;
this.pos.x=30;
this.pos.y=
0;
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]
},update:function(){
this.parent()
},draw:function(){
this.parent();
var b=ig.system.context;
b.font="22px "+fonts.font2;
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

},leave:function(){

}
});
EntityTestButton=
ig.Entity.extend({
type:ig.Entity.TYPE.A,zIndex:9E3,size:{
x:70,y:72
},knob:new ig.AnimationSheet("media/graphics/game/blank-button.png",70,72),ignorePause:!0,isClicked:!1,init:function(b,d,e){
this.knob.width=this.knob.image.width;
this.knob.height=this.knob.image.height;
this.size.x=this.knob.width;
this.size.y=this.knob.height;
this.parent(b,d,e);
this.anims.idle=new ig.Animation(this.knob,0,[0],!0);
this.currentAnim=this.anims.idle;
this.pos.x=20;
this.pos.y=ig.system.height-this.pos.x-this.size.y;
this.pointer=
ig.game.getEntitiesByType(EntityPointer)[0]
},update:function(){
this.parent()
},draw:function(){
this.parent();
var b=ig.system.context;
b.font="22px "+fonts.font2;
b.fillStyle="#ffffff";
b.textAlign="center";
b.fillText("TEST",this.pos.x+this.size.x/2,this.pos.y+0.6*this.size.y)
},clicked:function(){
this.control.spawnFakeMarble();
var b="",d="";
if(this.control.pointArray)for(var e=this.control.pointArray,f=0;
f<e.length;
f++){
for(var d=d+"[",b="",g=0;
g<e[f].length;
g++)var j="",j=j+("{
x:"+e[f][g].x+", y:"+e[f][g].y+
"
},"),b=b+j;
d+=b;
d+="],"
}console.log("--manual add-------");
console.log("["+d+"]");
console.log("---------------------")
},released:function(){

},clicking:function(){

},leave:function(){

}
});
EntityLineToggleButton=ig.Entity.extend({
type:ig.Entity.TYPE.A,zIndex:9E3,size:{
x:70,y:72
},knob:new ig.AnimationSheet("media/graphics/game/blank-button.png",70,72),ignorePause:!0,isClicked:!1,visible:!0,init:function(b,d,e){
this.knob.width=this.knob.image.width;
this.knob.height=this.knob.image.height;
this.size.x=this.knob.width;

this.size.y=this.knob.height;
this.parent(b,d,e);
this.anims.idle=new ig.Animation(this.knob,0,[0],!0);
this.currentAnim=this.anims.idle;
this.pos.x=this.control.addButton.pos.x+70*this.num;
this.pos.y=this.control.addButton.pos.y;
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
this.toggle=!0
},update:function(){
this.parent()
},draw:function(){
if(this.visible){
this.parent();
var b=ig.system.context;
b.font="22px "+fonts.font2;
b.fillStyle="#ffffff";
b.textAlign="center";
b.fillText(this.num,this.pos.x+
this.size.x/2,this.pos.y+0.4*this.size.y);
b.fillText(this.toggle?"ON":"OFF",this.pos.x+this.size.x/2,this.pos.y+0.7*this.size.y)
}
},clicked:function(){
this.visible&&(this.toggle=this.toggle?!1:!0,this.control.toggleAdjust(this.num-1))
},released:function(){

},clicking:function(){

},leave:function(){

}
});
EntityToggleOnOff=ig.Entity.extend({
zIndex:1500,image:new ig.Image("media/graphics/game/blank-button.png"),type:ig.Entity.TYPE.A,isClicked:!1,isEnable:!0,init:function(b,d,e){
this.parent(b,d,e);
this.size.x=
this.image.width;
this.size.y=this.image.height
},clicked:function(){
console.log("clicked");
if(!this.isClicked){
this.isClicked=!0;
this.isEnable=!this.isEnable;
var b=ig.game.getEntitiesByType(EntityLineToggleButton),d=!0;
this.isEnable||(d=!1);
for(var e=0;
e<b.length;
e++)b[e].visible=d
}
},released:function(){
this.isClicked&&(this.isClicked=!1)
},draw:function(){
this.parent();
this.image.draw(this.pos.x,this.pos.y);
var b=ig.system.context;
b.save();
b.fillStyle="white";
b.font="20px "+fonts.font2;
b.textAlign=
"center";
var d="ON";
this.isEnable||(d="OFF");
var e=this.pos.x+this.size.x/2,f=this.pos.y+this.size.y/2+16-20-3;
b.fillText("BTN",e,f);
b.fillText(d,e,f+20);
b.restore()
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
},animBlue:new ig.AnimationSheet("media/graphics/game/blue-egg.png",90,83),animGreen:new ig.AnimationSheet("media/graphics/game/green-egg.png",90,83),animPurple:new ig.AnimationSheet("media/graphics/game/purple-egg.png",90,83),animRed:new ig.AnimationSheet("media/graphics/game/red-egg.png",
90,83),animYellow:new ig.AnimationSheet("media/graphics/game/yellow-egg.png",90,83),animIce:new ig.AnimationSheet("media/graphics/game/ice-egg.png",90,83),backwardImg:new ig.Image("media/graphics/game/powerup-backward.png"),pauseImg:new ig.Image("media/graphics/game/powerup-pause.png"),iceImg:new ig.Image("media/graphics/game/ice-egg-single.png"),rock1Img:new ig.Image("media/graphics/game/rock-egg-single-1.png"),rock2Img:new ig.Image("media/graphics/game/rock-egg-single-2.png"),maxVel:{
x:9999,y:9999
},
num:null,pos:{
x:0,y:0
},counter:99,isKill:!1,isStone:!1,isIce:!1,counterPos:0,init:function(b,d,e){
this.parent(b,d,e);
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
this.setMapPowerUp(ig.game.controller.levelType);

ig.game.sortEntitiesDeferred()
},setMapPowerUp:function(b){
switch(b){
case 0:this.setPowerUp("backward",3,3);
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
case 9:this.setPowerUp("backward",4,3);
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
case 15:this.setPowerUp("backward",
15,3);
this.setIce(5);
this.setStone(11);
break;
case 16:this.setPowerUp("pause",5,3),this.setIce(11),this.setStone(2)
}
},setPowerUp:function(b,d,e){
d&&b&&this.num==d&&(this.triggerPowerUpTimer=new ig.Timer(e),this.powerType=b)
},setIce:function(b){
b&&this.num==b&&(this.isIce=!0)
},setStone:function(b){
b&&this.num==b&&(this.isStone=!0,this.stoneCount=2)
},setAnimations:function(b){
this.anims.idle=new ig.Animation(b,0.05,[0]);
this.anims.hide=new ig.Animation(b,0.05,[9]);
this.anims.break=new ig.Animation(b,
0.05,[0,1,2,3,4,5,6,7,8])
},update:function(){
this.parent();
this.currentAnim==this.anims.break&&this.currentAnim.loopCount?(this.isBreak=!1,this.kill()):(this.flashTimer&&(0<this.flashTimer.delta()&&this.isFlashPower&&(this.flashMaxCount||(this.flashMaxCount=0),this.flashMaxCount+=1,5>this.flashMaxCount?this.isFlashPower=!1:(this.disableTimer=new ig.Timer(10),this.flashTimer=!1)),this.flashTimer&&0.5<this.flashTimer.delta()&&(this.isFlashPower=!0,this.flashTimer.set(0.5))),this.triggerPowerUpTimer&&
0<this.triggerPowerUpTimer.delta()&&(this.triggerPowerUp(this.powerType),this.triggerPowerUpTimer=!1))
},isHidingBush:!1,draw:function(){
if(this.isHidingBush)this.hideBushTimer&&0<this.hideBushTimer.delta()&&(this.isHidingBush=this.hideBushTimer=!1);
else for(var b=ig.game.getEntitiesByType(EntityDecoBush),d=0;
d<b.length;
d++)this.touches(b[d])&&(this.isHidingBush=!0,this.hideBushTimer=new ig.Timer(2));
b=this.pos.x-this.offset.x-ig.game._rscreen.x;
d=this.pos.y-this.offset.y-ig.game._rscreen.y;
this.drawX||
(this.drawX=b,this.drawY=d);
var e=this.isHidingBush?1:3;
this.drawX+=(b-this.drawX)/e;
this.drawY+=(d-this.drawY)/e;
if(!this.isKill&&(this.currentAnim&&this.currentAnim.draw(this.drawX,this.drawY),this.isIce&&this.iceImg.draw(this.drawX,this.drawY),this.isStone&&(2==this.stoneCount?this.rock1Img.draw(this.drawX,this.drawY):1==this.stoneCount&&this.rock2Img.draw(this.drawX,this.drawY)),this.isFlashPower&&this.isPower))switch(this.powerType){
case "backward":b=this.drawX+this.currentAnim.sheet.width/2-
this.backwardImg.width/2;
d=this.drawY+this.currentAnim.sheet.height/2-this.backwardImg.height/2;
this.backwardImg.draw(b,d);
break;
case "pause":b=this.drawX+this.currentAnim.sheet.width/2-this.pauseImg.width/2,d=this.drawY+this.currentAnim.sheet.height/2-this.pauseImg.height/2,this.pauseImg.draw(b,d)
}
},triggerPowerUp:function(b){
(this.powerType=b)||(this.powerType="backward");
this.isPower=!0;
switch(b){
case "backward":this.flashTimer=new ig.Timer(0.2);
break;
case "pause":this.flashTimer=new ig.Timer(0.2)
}
},
drawBox:function(){
var b=ig.system.context;
this.isKill||(this.debugdrawSqaureX&&(b.fillStyle="black",b.beginPath(),b.rect(this.debugdrawSqaureX,this.debugdrawSqaureY,this.size.x,this.size.y),b.stroke()),b.beginPath(),b.arc(this.getCenter().x,this.getCenter().y,21,0,2*Math.PI),b.stroke(),0==this.num&&(b.fillStyle="black",b.font="20px",b.textAlign="center",b.fillText(this.control.lineConfig[0].t,this.pos.x+this.size.x/2,this.pos.y+this.size.y/2-50)))
},originPos:{
x:0,y:0
},isSetFakeInTween:!1,updatePos:function(b,
d,e){
if(this.isfakeInTween){
if(this.originPos.x=this.pos.x,this.originPos.y=this.pos.y,this.pos.x=b-this.size.x/2,this.pos.y=d-this.size.y/2,this.pos.x=Math.round(this.pos.x),this.pos.y=Math.round(this.pos.y),this.isSetFakeInTween||(this.isSetFakeInTween=!0,this.fakeInTween(this.pos.x,this.pos.y)),this.pos.x+=this.alPos.x,this.pos.y+=this.alPos.y,!e){
var f;
this.originPos?5<this.counter&&(b=this.originPos.x-this.pos.x,d=this.originPos.y-this.pos.y,e=Math.abs(b),f=Math.abs(d),e>f?(0<b?this.directionVertical=
"left":0>=b&&(this.directionVertical="right"),this.directionHorizon=!1):f>=e&&(0<d?this.directionHorizon="up":0>=d&&(this.directionHorizon="down"),this.directionVertical=!1)):this.directionVertical=this.directionHorizon=!1;
this.counter++;
20<this.counter&&(this.counter=0,this.originPos={
x:this.pos.x,y:this.pos.y
})
}
}else this.originPos.x=this.pos.x,this.originPos.y=this.pos.y,this.pos.x=b-this.size.x/2,this.pos.y=d-this.size.y/2,this.pos.x=Math.round(this.pos.x),this.pos.y=Math.round(this.pos.y),e||
(this.originPos?5<this.counter&&(b=this.originPos.x-this.pos.x,d=this.originPos.y-this.pos.y,e=Math.abs(b),f=Math.abs(d),e>f?(0<b?this.directionVertical="left":0>=b&&(this.directionVertical="right"),this.directionHorizon=!1):f>=e&&(0<d?this.directionHorizon="up":0>=d&&(this.directionHorizon="down"),this.directionVertical=!1)):this.directionVertical=this.directionHorizon=!1,this.counter++,20<this.counter&&(this.counter=0,this.originPos={
x:this.pos.x,y:this.pos.y
}))
},isFirstCheck:!1,directionVertical:!1,
directionHorizon:!1,check:function(b){
this.isProjectile&&!this.isfakeInTween&&this.checkHit(b)
},centerPoint:function(b,d,e,f){
return{
x:(b+e)/2,y:(d+f)/2
}
},checkAngle:function(b,d){
var e=this.centerPoint(this.pos.x,this.pos.y,this.size.x,this.size.y),f=this.centerPoint(b.pos.x,b.pos.y,b.size.x,b.size.y),e=180*Math.atan2(f.y-e.y,f.x-e.x)/Math.PI;
if(b.directionHorizon)if("up"==b.directionHorizon)if(0<=e&&180>=e)this.marbleIsFront=!0;
else{
if(-180<=e&&0>e)return this.marbleIsFront=!1,d+1
}else{
if("down"==
b.directionHorizon){
if(0<=e&&180>=e)return this.marbleIsFront=!1,d+1;
-180<=e&&0>e&&(this.marbleIsFront=!0)
}
}else if(b.directionVertical)if("left"==b.directionVertical)if(-90<=e&&90>=e)this.marbleIsFront=!0;
else{
if(-180<=e&&-90>e||90<e&&180>e)return this.marbleIsFront=!1,d+1
}else if("right"==b.directionVertical){
if(-90<=e&&90>=e)return this.marbleIsFront=!1,d+1;
if(-180<=e&&-90>e||90<e&&180>e)this.marbleIsFront=!0
}return d
},marbleIsFront:!1,collisionCircle:function(b,d,e,f,g,j){
b-=f;
d-=g;
return e+j>
Math.sqrt(b*b+d*d)?!0:!1
},checkHit:function(b){
if(!b.isButton){
try{
b.getCenter()
}catch(d){
return
}var e=this.getCenter().x,f=this.getCenter().y,g=b.getCenter().x,j=b.getCenter().y;
if(this.collisionCircle(e,f,21,g,j,21)){
ig.game.countarray||(ig.game.countarray=0);
ig.game.countarray++;
f=e=!1;
for(g=0;
g<this.control.lineArray.length;
g++)for(var j=this.control.lineArray[g],m=0;
m<j.length;
m++)if(j[m]==b){
if(b.directionVertical)if(this.getCenter().x<b.getCenter().x){
var f=!0,p="left"==b.directionVertical?
m:m+1;
0==m&&(e=!0)
}else this.getCenter().x>=b.getCenter().x&&(f=!1,p="left"==b.directionVertical?m+1:m,0==m&&(e=!0));
else b.directionHorizon&&(this.getCenter().y<b.getCenter().y?(f=!0,p="up"==b.directionHorizon?m:m+1,0==m&&(e=!0)):this.getCenter().y>=b.getCenter().y&&(f=!1,p="down"==b.directionHorizon?m+1:m,0==m&&(e=!0)));
p=this.checkAngle(b,m);
this.size.x=39;
this.size.y=39;
this.offset.x=27;
this.offset.y=24;
try{
var l=this.control.lineConfig[g].t-0.17*(this.control.lineArray[g].length-1+1),q=0,r=0,
s=!1;
for(e&&0==m&&(f?(s=!0,l=this.control.lineConfig[g].t):(l=this.control.lineConfig[g].t+0.17,r=1));
1<=l;
)q+=1,l-=1;
var t=this.control.getMx(l,this.control.pointArray[q]),x=this.control.getMy(l,this.control.pointArray[q]),t=t-this.size.x/2,x=x-this.size.y/2,t=Math.round(t),x=Math.round(x);
this.debugdrawSqaureX=t;
this.debugdrawSqaureY=x;
var u=g,y=b.line;
s?(this.control.lineArray[u].splice(p,0,this),r&&(this.control.lineConfig[u].t+=0.17),this.control.setLine(),this.control.refreshLineIndex(),this.hitPos=
{
x:0,y:0
},this.hitPos.x=this.pos.x,this.hitPos.y=this.pos.y,this.isfakeInTween=!0,setTimeout(function(){
this.control.checkThreePair(y,!0,p)
}.bind(this),100)):(setTimeout(function(){
this.control.lineArray[u].splice(p,0,this);
r&&(this.control.lineConfig[u].t+=0.17);
this.control.setLine();
this.control.refreshLineIndex()
}.bind(this),0),setTimeout(function(){
this.control.checkThreePair(y,!0,p)
}.bind(this),100),this.hitPos={
x:0,y:0
},this.hitPos.x=this.pos.x,this.hitPos.y=this.pos.y,this.isfakeInTween=!0);

this.isProjectile=!1;
this.checkAgainst=ig.Entity.TYPE.B;
this.line=b.line;
this.control.setLine();
this.control.refreshMarbleNum();
this.vel.x=0;
this.vel.y=0;
this.maxVel.x=0;
this.maxVel.y=0;
g=m=99
}catch(A){
return
}
}
}
}
},offAdjustment:function(b,d,e){
for(var f=this.control.lineConfig[b].t,g=0;
1<=f;
)g+=1,f-=1;
this.testValue1=f;
this.testValue2=j;
j=this.control.getMx(f,this.control.pointArray[g]);
f=this.control.getMy(f,this.control.pointArray[g]);
j-=this.size.x/2;
f-=this.size.y/2;
j=Math.round(j);
f=Math.round(f);

this.debugBall2={
x:j,y:f
};
d=j-d;
j=f-e;
d=0.11*((Math.sqrt(d*d+j*j)-46)/46);
b=this.control.lineConfig[b].t+(0.13-d);
for(var j=0;
1<=b;
)j+=1,b-=1;
this.testValue1=b;
this.testValue2=j;
d=this.control.getMx(b,this.control.pointArray[j]);
e=this.control.getMy(b,this.control.pointArray[j]);
d-=this.size.x/2;
e-=this.size.y/2;
d=Math.round(d);
e=Math.round(e);
return{
x:d,y:e
}
},fakeInTween:function(){
var b=this.hitPos.x-this.pos.x,d=this.hitPos.y-this.pos.y;
this.alPos={
x:0,y:0
};
this.alPos.x=b;
this.alPos.y=d;
var e=
this;
this.tweenStar1=(new ig.TweenDef(this.alPos)).to({
x:0,y:0
},100).onComplete(function(){
e.isfakeInTween=!1
}).easing(ig.Tween.Easing.Cubic.EaseOut);
this.tweenStar1.start()
},fakeInTween2:function(b,d){
this.isfakeInTween=!0;
this.vel.x=0;
this.vel.y=0;
var e=this;
this.alPos={
x:0,y:0
};
this.alPos.x=0;
this.alPos.y=0;
console.log(b);
console.log(d);
this.tweenStar1=(new ig.TweenDef(this.alPos)).to({
x:b,y:d
},2E3).onComplete(function(){
e.control.isStopSpeed=!1;
e.isfakeInTween=!1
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
redBallImg:new ig.Image("media/graphics/game/red-single.png"),blueBallImg:new ig.Image("media/graphics/game/blue-single.png"),purpleBallImg:new ig.Image("media/graphics/game/purple-single.png"),yellowBallImg:new ig.Image("media/graphics/game/yellow-single.png"),greenBallImg:new ig.Image("media/graphics/game/green-single.png"),nextBall:[],isClicked:!1,isDisable:!1,isHalt:!1,init:function(b,d,e){
for(var f=1;
4>=f;
f++){
var g="dragon"+f;
this[g].width=this[g].image.width;
this[g].height=this[g].image.height
}this.parent(b,
d,e);
ig.game.enableReposOnGameplay&&(this.type=ig.Entity.TYPE.A);
switch(ig.game.map){
case "mountain":this.animationSheet=this.dragon1;
this.ballGap=0.4*this.animationSheet.width;
break;
case "lake":this.animationSheet=this.dragon2;
this.ballGap=0.5*this.animationSheet.width;
break;
case "rock":this.animationSheet=this.dragon3;
this.ballGap=0.5*this.animationSheet.width;
break;
case "sand":this.animationSheet=this.dragon4,this.ballGap=0.4*this.animationSheet.width
}this.size.x=this.animationSheet.width;
this.size.y=
this.animationSheet.height;
this.anims.idle=new ig.Animation(this.animationSheet,0,[0],!0);
this.currentAnim=this.anims.idle;
null==this.pointer&&(this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]);
this.testTimer=new ig.Timer(1);
this.rockPos={
x:this.pos.x+(this.size.x-this.rockImg.width)/2,y:this.pos.y+(this.size.y-this.rockImg.height)/2
}
},released:function(){
this.isClicked&&(this.isClicked=!1,console.log("projectile",this.pos))
},update:function(){
this.parent();
this.isClicked&&ig.input.state("click")&&
(this.pos.x=this.pointer.pos.x-this.offsetPos.x,this.pos.y=this.pointer.pos.y-this.offsetPos.y,this.rockPos.x=this.pos.x+(this.size.x-this.rockImg.width)/2,this.rockPos.y=this.pos.y+(this.size.y-this.rockImg.height)/2);
ig.input.state("click")||this.isClicked&&this.released();
0==this.nextBall.length&&this.initNextBall();
this.isHalt||(this.updateAngle(),this.isDisable||this.checkFirstPressed())
},tweenShootAnim:function(){
this.isShooting=!0;
var b=this.pos.x+this.size.x/2,d=this.pos.y+this.size.y/2,e=
this.mouseAngle,f=b+20*Math.cos(e),g=d+20*Math.sin(e),e=this.pos.x,j=this.pos.y,b=this.pos.x+b-f,d=this.pos.y+d-g;
this.tweenShoot=(new ig.TweenDef(this.pos)).to({
x:b,y:d
},80).onComplete(function(){
console.log()
}).easing(ig.Tween.Easing.Quintic.EaseOut);
this.tweenShoot2=(new ig.TweenDef(this.pos)).to({
x:e,y:j
},80).onComplete(function(){
this.isShooting=!1
}.bind(this)).easing(ig.Tween.Easing.Quintic.EaseOut);
this.tweenShoot.chain(this.tweenShoot2);
this.tweenShoot.start()
},circleContains:function(b,d,
e){
b.radius=0.5*b.diameter;
b.left=b.x-b.radius;
b.top=b.y-b.radius;
b.right=b.x+b.radius;
b.bottom=b.y+b.radius;
return 0<b.radius&&d>=b.left&&d<=b.right&&e>=b.top&&e<=b.bottom?(b.x-d)*(b.x-d)+(b.y-e)*(b.y-e)<=b.radius*b.radius:!1
},rectContains:function(b,d,e){
if(0>=b.width||0>=b.height)return!1;
b.right=b.x+b.width;
b.bottom=b.y+b.height;
return d>=b.x&&d<b.right&&e>=b.y&&e<b.bottom
},draw:function(){
this.rockImg.draw(this.rockPos.x,this.rockPos.y);
this.drawBall();
this.parent()
},drawBall:function(){
var b=
this.pos.y+this.size.y/2,d=this.ballGap,e=this.mouseAngle,f=this.pos.x+this.size.x/2+d*Math.cos(e)-22,b=b+d*Math.sin(e)-22;
switch(this.nextBall[1]){
case "blue":this.blueBallImg.draw(f,b);
break;
case "green":this.greenBallImg.draw(f,b);
break;
case "purple":this.purpleBallImg.draw(f,b);
break;
case "red":this.redBallImg.draw(f,b);
break;
case "yellow":this.yellowBallImg.draw(f,b);
break;
default:this.blueBallImg.draw(f,b)
}
},updateAngle:function(){
this.mouseAngle=Math.atan2(this.pointer.pos.y+ig.game.screen.y-
(this.pos.y+this.size.y/2),this.pointer.pos.x+ig.game.screen.x-(this.pos.x+this.size.x/2));
this.anims.idle.angle=this.mouseAngle
},clicked:function(){
if(!this.isClicked){
this.isClicked=!0;
this.offsetPos={
x:this.pointer.pos.x-this.pos.x,y:this.pointer.pos.y-this.pos.y
};
var b=this.nextBall[1];
this.nextBall[1]=this.nextBall[0];
this.nextBall[0]=b
}
},checkFirstPressed:function(){
var b=ig.game.getEntitiesByType(EntityGameUiSetting)[0],d=ig.game.getEntitiesByType(EntitySpeedToggleButton)[0],b={
x:b.pos.x,y:b.pos.y,
width:b.size.x,height:b.size.y
},e={
x:d.pos.x,y:d.pos.y,width:d.size.x,height:d.size.y
},d={
x:this.pos.x+this.size.x/2,y:this.pos.y+this.size.y/2,diameter:Math.max(this.size.x,this.size.y,this.rockImg.width,this.rockImg.height)
},b=this.rectContains(b,this.pointer.pos.x,this.pointer.pos.y),e=this.rectContains(e,this.pointer.pos.x,this.pointer.pos.y),d=this.circleContains(d,this.pointer.pos.x,this.pointer.pos.y);
if(!e&&!b&&!d&&(b=Math.atan2(this.pointer.pos.y+ig.game.screen.y-(this.pos.y+this.size.y/
2),this.pointer.pos.x+ig.game.screen.x-(this.pos.x+this.size.x/2)),d=700*Math.cos(b),b=700*Math.sin(b),!ig.game.enableReposOnGameplay&&this.pointer.isFirstPressed&&!this.isShooting&&!this.marbleControl.isEndGame)){
ig.game.shots+=1;
this.tweenShootAnim();
var f=this.pos.y+this.size.y/2,g=this.ballGap,j=this.mouseAngle,e=this.pos.x+this.size.x/2+g*Math.cos(j)-22,f=f+g*Math.sin(j)-22;
this.marble=ig.game.spawnEntity(EntityGameMarble,e,f,{
size:{
x:39,y:39
},offset:{
x:27,y:24
},vel:{
x:d,y:b
},isProjectile:!0,
isTest:!0,control:this.marbleControl,color:this.nextBall[1],checkAgainst:ig.Entity.TYPE.A
});
this.shufferNextBall();
ig.soundHandler.sfxPlayer.play("shootSound")
}
},initNextBall:function(){
if(this.marbleControl.setColor&&0==this.nextBall.length)for(var b=0;
2>b;
b++){
var d=this.marbleControl.setColor.length,d=Math.floor(Math.random()*d)+0;
this.nextBall.push(this.marbleControl.setColor[d])
}
},shufferNextBall:function(){
if(this.marbleControl.setColor){
this.nextBall.pop();
var b=this.marbleControl.setColor.length,
b=Math.floor(Math.random()*b)+0;
this.nextBall.splice(0,0,this.marbleControl.setColor[b])
}
},changeBall:function(){
for(var b=0;
b<this.nextBall.length;
b++){
for(var d=!1,e=0;
e<this.marbleControl.setColor.length;
e++)this.nextBall[b]==this.marbleControl.setColor[e]&&(d=!0);
d||(d=this.marbleControl.setColor.length,d=Math.floor(Math.random()*d)+0,this.nextBall[b]=this.marbleControl.setColor[d])
}
}
})
});
ig.baked=!0;

ig.module("game.entities.game-ui-setting").requires("impact.entity").defines(function(){
EntityGameUiSetting=ig.Entity.extend({
type:ig.Entity.TYPE.A,zIndex:5E3,size:{
x:70,y:75
},settingButton:new ig.AnimationSheet("media/graphics/game/setting-button.png",70,75),ignorePause:!0,isClicked:!1,isMenu:!1,isButton:!0,isDisable:!1,init:function(b,d,e){
this.settingButton.width=this.settingButton.image.width;
this.settingButton.height=this.settingButton.image.height;
this.size={
x:this.settingButton.width,y:this.settingButton.height
};

this.parent(b,d,e);
this.anims.idle=new ig.Animation(this.settingButton,0,[0],!0);
this.currentAnim=this.anims.idle
},update:function(){
this.parent()
},draw:function(){
this.parent()
},triggerClick:function(){
ig.game.spawnEntity(EntityGameUiSettingPopup,0,0,{
header:"setting",isMenu:this.isMenu
});
ig.game.pause();
(this.moreBtn=ig.game.getEntitiesByType(EntityButtonMoreGames)[0])&&this.moreBtn.hide()
},clicked:function(){
if(!this.isDisable&&!this.isClicked){
ig.soundHandler.sfxPlayer.play("buttonSound");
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

ig.module("plugins.fake-storage").requires("impact.game").defines(function(){
ig.FakeStorage=ig.Class.extend({
tempData:{

},init:function(){
ig.FakeStorage.instance=this
},initUnset:function(b,d){
null===this.get(b)&&this.set(b,d)
},set:function(b,d){
this.tempData[b]=JSON.stringify(d)
},setHighest:function(b,d){
d>this.getFloat(b)&&this.set(b,d)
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
var d=Object.prototype.hasOwnProperty,e;
for(e in b)if(d.call(b,e))return!1;
return!0
},_dive:function(){
this.tempData=this._fetch();
this.prevData=ig.copy(this.globalData);
if(!this._isEmptyArray(this.dive))for(var b=0;
b<this.dive.length;
b++){
var d=this.dive[b];
this.tempData[d]=this._castToObject(this.tempData[d]);
this.tempData=this.tempData[d]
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
setInit:function(b,d){
this.isSet(d)||this.set(b,d);
return this
},set:function(b,d){
null===d||void 0===d?this.tempData[this.collection]=b:(this.tempData[this.collection]=this._castToObject(this.tempData[this.collection]),this.tempData[this.collection][d]=b);
return this
},setHighest:function(b,d){
var e=NaN;
this._isNull(d)?(e=this.getFloat(),!isNaN(e)&&b>e&&this.set(b)):(e=this.getFloat(d),!isNaN(e)&&b>e&&this.set(b,d));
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
},pausePopup:new ig.AnimationSheet("media/graphics/game/pause-popup.png",570,425),musicBarImage:new ig.Image("media/graphics/game/slider-bar-off.png"),soundBarImage:new ig.Image("media/graphics/game/slider-bar-off.png"),soundIcon:new ig.Image("media/graphics/game/sound-icon.png"),musicIcon:new ig.Image("media/graphics/game/music-icon.png"),
ignorePause:!0,isMenu:!1,init:function(b,d,e){
this.pausePopup.width=this.pausePopup.image.width;
this.pausePopup.height=this.pausePopup.image.height;
this.size.x=this.pausePopup.width;
this.size.y=this.pausePopup.height;
this.parent(b,d,e);
this.pos.x=0.5*ig.system.width-0.5*this.size.x;
this.pos.y=0.5*ig.system.height-0.5*this.size.y;
this.anims.idle=new ig.Animation(this.pausePopup,0,[0],!0);
this.currentAnim=this.anims.idle;
this.spawnElement=!1
},update:function(){
this.parent();
this.spawnElement||(this.spawnElement=
!0,this.spawnUI());
if(ig.input.pressed("click")){
var b=ig.input.mouse;
this.okButton&&b.x>this.okButton.pos.x&&(b.x<this.okButton.pos.x+this.okButton.size.x&&b.y>this.okButton.pos.y&&b.y<this.okButton.pos.y+this.okButton.size.y)&&this.okButton.clicked();
b=ig.input.mouse;
this.homeButton&&b.x>this.homeButton.pos.x&&(b.x<this.homeButton.pos.x+this.homeButton.size.x&&b.y>this.homeButton.pos.y&&b.y<this.homeButton.pos.y+this.homeButton.size.y)&&this.homeButton.clicked();
b=ig.input.mouse;
this.restartButton&&
b.x>this.restartButton.pos.x&&(b.x<this.restartButton.pos.x+this.restartButton.size.x&&b.y>this.restartButton.pos.y&&b.y<this.restartButton.pos.y+this.restartButton.size.y)&&this.restartButton.clicked();
this.toggleButtons.sound&&b.x>this.toggleButtons.sound.pos.x&&(b.x<this.toggleButtons.sound.pos.x+this.toggleButtons.sound.size.x&&b.y>this.toggleButtons.sound.pos.y&&b.y<this.toggleButtons.sound.pos.y+this.toggleButtons.sound.size.y)&&this.toggleButtons.sound.clicked();
this.toggleButtons.music&&b.x>
this.toggleButtons.music.pos.x&&(b.x<this.toggleButtons.music.pos.x+this.toggleButtons.music.size.x&&b.y>this.toggleButtons.music.pos.y&&b.y<this.toggleButtons.music.pos.y+this.toggleButtons.music.size.y)&&this.toggleButtons.music.clicked()
}ig.input.released("click");
this.toggleButtons&&(this.toggleButtons.sound.pos.x=this.pos.x+this.soundIconPos.x+this.soundIcon.width+20,this.toggleButtons.sound.pos.y=this.pos.y+this.soundIconPos.y+(this.soundIcon.height-this.toggleButtons.music.size.y)/2,this.toggleButtons.music.pos.x=
this.pos.x+this.musicIconPos.x+this.musicIcon.width+20,this.toggleButtons.music.pos.y=this.pos.y+this.musicIconPos.y+(this.musicIcon.height-this.toggleButtons.music.size.y)/2)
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
this.musicIconPos={
x:0.34*this.size.x,y:0.26*this.size.y
};
this.soundIconPos={
x:this.musicIconPos.x,y:this.musicIconPos.y+
this.musicIcon.height+10
};
this.musicValue=this.soundValue=1;
this.knobs={

};
this.toggleButtons={
sound:ig.game.spawnEntity(EntityToggleButton,this.pos.x+250,this.pos.y+100,{
control:this,knobType:"sfx"
}),music:ig.game.spawnEntity(EntityToggleButton,this.pos.x+250,this.pos.y+210,{
control:this,knobType:"bgm"
})
};
this.isMenu?this.homeButton=ig.game.spawnEntity(EntityGameUiHome,0,0,{
control:this,knob:this.knobs
}):(this.okButton=ig.game.spawnEntity(EntityGameUiOk,0,0,{
control:this,knob:this.knobs
}),this.homeButton=
ig.game.spawnEntity(EntityGameUiHome,0,0,{
control:this,knob:this.knobs
}),this.restartButton=ig.game.spawnEntity(EntityGameUiRestart,0,0,{
control:this,knob:this.knobs
}),this.homeButton.pos.x=this.okButton.pos.x-this.homeButton.size.x-20,this.restartButton.pos.x=this.okButton.pos.x+this.okButton.size.x+20);
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]
},draw:function(){
var b=ig.system.context;
b.fillStyle="rgba(0, 0, 0, 0.65)";
b.rect(0,0,ig.system.width,ig.system.height);
b.fill();
this.parent();

this.header="setting";
ig.game.drawGradientText(_STRINGS.Game.Setting,this.pos.x+this.size.x/2,this.pos.y+55,53,fonts.font1);
this.musicIcon.draw(this.pos.x+this.musicIconPos.x,this.pos.y+this.musicIconPos.y);
this.soundIcon.draw(this.pos.x+this.soundIconPos.x,this.pos.y+this.soundIconPos.y)
},clicked:function(){

},hovering:function(){

},leave:function(){

},kill:function(){
this.toggleButtons.sound.kill();
this.toggleButtons.music.kill();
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
},knob:new ig.AnimationSheet("media/graphics/game/slider-knot.png",41,44),soundFillImage:new ig.Image("media/graphics/game/slider-bar-on.png"),ignorePause:!0,init:function(b,d,e){
this.parent(b,d,e);
this.anims.idle=new ig.Animation(this.knob,0,[0],!0);
this.currentAnim=this.anims.idle;
this.setPos();
this.isClick=!1
},setPos:function(){
if("bgm"==
this.knobType){
this.value=ig.game.sessionData.music;
if(null==this.value||void 0==this.value)this.value=!0;
ig.soundHandler.bgmPlayer.unmute()
}else{
this.value=ig.game.sessionData.sound;
if(null==this.value||void 0==this.value)this.value=!0;
ig.soundHandler.sfxPlayer.unmute()
}this.pos.x=this.setting.x+this.setting.img.width*this.value-29*this.value;
this.pos.y=this.setting.y-5
},updatePos:function(b){
var d=this.setting.x+1*this.setting.img.width-29,e=this.setting.x,f=0,f=b>d?d:b<e?e:b;
this.pos.x=f;
this.value=
(f-e)/(d-e)
},updateVal:function(){
if("bgm"==this.knobType){
ig.soundHandler.bgmPlayer.volume(this.value);
var b=new WebStorage({
collection:"bgm",namespace:"zumbaRevengeVolume"
});
b.set(this.value,"bgm").commit().get(this.value)
}else ig.soundHandler.sfxPlayer.volume(this.value),b=new WebStorage({
collection:"sfx",namespace:"zumbaRevengeVolume"
}),b.set(this.value,"sfx").commit().get(this.value)
},update:function(){
this.parent();
this.isClick&&this.clicking();
this.pointer||(this.pointer=this.control.pointer);

if(ig.game.paused&&ig.ua.mobile){
var b=this.control.pointer.pos;
b.x>this.pos.x&&b.x<this.pos.x+this.size.x&&(b.y>this.pos.y&&b.y<this.pos.y+this.size.y)&&this.clicking()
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
this.updatePos(this.pointer.pos.x-
0.5*this.size.x);
this.updateVal()
},hovering:function(){

},leave:function(){
this.updateVal()
}
});
EntityGameUiOk=ig.Entity.extend({
type:ig.Entity.TYPE.A,zIndex:100001,size:{
x:87,y:94
},knob:new ig.AnimationSheet("media/graphics/game/setting-play.png",87,94),ignorePause:!0,isClicked:!1,init:function(b,d,e){
this.parent(b,d,e);
this.knob.width=this.knob.image.width;
this.knob.height=this.knob.image.height;
this.size.x=this.knob.width;
this.size.y=this.knob.height;
this.anims.idle=new ig.Animation(this.knob,0,
[0],!0);
this.currentAnim=this.anims.idle;
this.pos.x=this.control.pos.x+(0.5*this.control.size.x-0.5*this.size.x)+5;
this.pos.y=this.control.pos.y+0.535*this.control.size.x
},update:function(){
this.parent();
if(ig.game.paused&&ig.ua.mobile){
var b=this.control.pointer.pos;
b.x>this.pos.x&&b.x<this.pos.x+this.size.x&&(b.y>this.pos.y&&b.y<this.pos.y+this.size.y)&&this.clicked()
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
type:ig.Entity.TYPE.A,
zIndex:100001,size:{
x:85,y:85
},knob:new ig.AnimationSheet("media/graphics/game/setting-home-button.png",87,94),ignorePause:!0,isClicked:!1,init:function(b,d,e){
this.parent(b,d,e);
this.knob.width=this.knob.image.width;
this.knob.height=this.knob.image.height;
this.size.x=this.knob.width;
this.size.y=this.knob.height;
this.anims.idle=new ig.Animation(this.knob,0,[0],!0);
this.currentAnim=this.anims.idle;
this.pos.x=this.control.isMenu?this.control.pos.x+(0.5*this.control.size.x-0.5*this.size.x)+5:this.control.pos.x+
(0.5*this.control.size.x-0.5*this.size.x)-100;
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
},knob:new ig.AnimationSheet("media/graphics/game/retry-button.png",87,94),ignorePause:!0,isClicked:!1,init:function(b,
d,e){
this.parent(b,d,e);
this.knob.width=this.knob.image.width;
this.knob.height=this.knob.image.height;
this.size.x=this.knob.width;
this.size.y=this.knob.height;
this.anims.idle=new ig.Animation(this.knob,0,[0],!0);
this.currentAnim=this.anims.idle;
this.pos.x=this.control.pos.x+(0.5*this.control.size.x-0.5*this.size.x)+110;
this.pos.y=this.control.pos.y+0.535*this.control.size.x
},update:function(){
this.parent();
if(ig.game.paused&&ig.ua.mobile){
var b=this.control.pointer.pos;
b.x>this.pos.x&&b.x<this.pos.x+
this.size.x&&(b.y>this.pos.y&&b.y<this.pos.y+this.size.y)&&this.clicked()
}
},draw:function(){
this.parent()
},triggerClick:function(){
ig.game.paused=!1;
ig.game.director.jumpTo(LevelIngame)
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
type:ig.Entity.TYPE.A,zIndex:1E5,
ignorePause:!0,init:function(b,d,e){
this.parent(b,d,e);
this.size.x=ig.system.width;
this.size.y=ig.system.height
},update:function(){
this.parent()
},draw:function(){
this.parent()
},clicked:function(){

}
});
EntityToggleButton=ig.Entity.extend({
type:ig.Entity.TYPE.A,zIndex:100001,ignorePause:!0,imageOn:new ig.Image("media/graphics/game/toggle-on.png"),imageOff:new ig.Image("media/graphics/game/toggle-off.png"),init:function(b,d,e){
this.parent(b,d,e);
this.image=(this.value="bgm"==this.knobType?ig.game.sessionData.music:
ig.game.sessionData.sound)?this.imageOn:this.imageOff;
this.size.x=this.image.width;
this.size.y=this.image.height
},update:function(){
this.parent()
},draw:function(){
this.parent();
this.image.draw(this.pos.x,this.pos.y)
},clicked:function(){
this.value=!this.value;
"bgm"==this.knobType?(ig.game.sessionData.music=this.value,ig.game.save("music",this.value),this.value?ig.soundHandler.bgmPlayer.unmute():ig.soundHandler.bgmPlayer.mute()):(ig.game.sessionData.sound=this.value,ig.game.save("sound",this.value),
this.value?ig.soundHandler.sfxPlayer.unmute():ig.soundHandler.sfxPlayer.mute(),ig.soundHandler.sfxPlayer.play("buttonSound"));
this.image=this.value?this.imageOn:this.imageOff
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
zIndex:1600,pos:new Vector2(0,0),size:new Vector2(20,20),color:new ColorRGB(125,255,125,1),bgImg:new ig.Image("media/graphics/backgrounds/background.jpg"),titleImg:new ig.Image("media/graphics/game/title-logo.png"),init:function(b,d,e){
this.parent(b,d,e);
this.startButton=ig.game.spawnEntity(EntityStartButton,370,300,{
control:this
});
this.moreGameButton=ig.game.spawnEntity(EntityButtonMoreGames,
370,0,{

});
this.soundButton=ig.game.spawnEntity(EntityGameUiSetting,1160,20,{
isMenu:!0
});
this.soundButton.pos.x=ig.system.width-this.soundButton.pos.y-this.soundButton.size.x;
ig.game.spawnEntity(ig.FullscreenButton,20,20,{
enterImage:new ig.Image("media/graphics/misc/enter-fullscreen-transparent.png"),exitImage:new ig.Image("media/graphics/misc/exit-fullscreen-transparent.png"),moregame:this
});
this.titlePos={
x:ig.system.width/2,y:-300
};
this.tweenTitle=(new ig.TweenDef(this.titlePos)).to({
y:40
},500).easing(ig.Tween.Easing.Back.EaseOut);

this.tweenTitle.start()
},update:function(){
this.parent()
},respawnMoreGame:function(){
this.moreGameButton&&this.moreGameButton.kill();
this.moreGameButton=ig.game.spawnEntity(EntityButtonMoreGames,370,0,{

})
},draw:function(){
this.bgImg.draw(0,0);
this.titleImg.draw(this.titlePos.x-this.titleImg.width/2,this.titlePos.y);
this.parent()
}
});
EntityStartButton=ig.Entity.extend({
type:ig.Entity.TYPE.A,zIndex:1700,size:{
x:242,y:77
},isClicked:!1,animSheet:new ig.AnimationSheet("media/graphics/game/button-play.png",
242,77),scale:{
x:1,y:1
},_offset:{
x:0,y:0
},_scale:{
x:1,y:1
},_size:{
x:0,y:0
},init:function(b,d,e){
this.animSheet.width=this.animSheet.image.width;
this.animSheet.height=this.animSheet.image.height;
this.size={
x:this.animSheet.width,y:this.animSheet.height
};
this.parent(b,d,e);
this.pos.x=0.5*ig.system.width-0.5*this.size.x;
this.pos.y=0.7*ig.system.height-0.5*this.size.y;
_SETTINGS.MoreGames.Enabled||(this.pos.y+=25);
this.oriPosX=this.pos.x;
this.oriPosY=this.pos.y;
this.addAnim("idle",0.2,[0]);
this._offset.x=
this.offset.x;
this._offset.y=this.offset.y;
this._size.x=this.size.x;
this._size.y=this.size.y;
this.setScale(0,0);
this.sst=0.01;
this.tweenScale=(new ig.TweenDef(this)).to({
sst:1
},300).easing(ig.Tween.Easing.Cubic.EaseOut);
this.tweenScale.start()
},setScale:function(b,d){
var e=this.size.x,f=this.size.y;
this.scale.x=b||this.scale.x;
this.scale.y=d||this.scale.y;
this._scale.x=this.scale.x/ig.system.scale;
this._scale.y=this.scale.y/ig.system.scale;
this.offset.x=this._offset.x*this._scale.x;
this.offset.y=
this._offset.y*this._scale.y;
this.size.x=this._size.x*this._scale.x;
this.size.y=this._size.y*this._scale.y;
this.pos.x+=(e-this.size.x)/2;
this.pos.y+=(f-this.size.y)/2
},update:function(){
this.parent();
this.setScale(this.sst,this.sst)
},draw:function(){
var b=ig.system.context;
b.save();
b.translate(ig.system.getDrawPos(this.pos.x.round()-this.offset.x-ig.game.screen.x),ig.system.getDrawPos(this.pos.y.round()-this.offset.y-ig.game.screen.y));
b.scale(this._scale.x,this._scale.y);
this.currentAnim.draw(0,
0);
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
ig.game.director.jumpTo(LevelLevelSelect)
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
}],layer:[]
};
LevelMainmenuResources=[]
});
ig.baked=!0;

ig.module("game.entities.buttons.button-sound").requires("game.entities.buttons.button").defines(function(){
EntityButtonSound=EntityButton.extend({
type:ig.Entity.TYPE.A,gravityFactor:0,logo:new ig.AnimationSheet("branding/logo.png",_SETTINGS.Branding.Logo.Width,_SETTINGS.Branding.Logo.Height),zIndex:10001,size:{
x:50,y:50
},mutetest:!1,name:"soundtest",init:function(b,d,e){
this.parent(b,d,e)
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

ig.module("game.levels.ingame").requires("impact.image","game.entities.pointer","game.entities.buttons.button-sound","game.entities.game-control").defines(function(){
LevelIngame={
entities:[{
type:"EntityPointer",x:1028,y:168
},{
type:"EntityGameControl",x:20,y:300
}],layer:[]
};
LevelIngameResources=[]
});
ig.baked=!0;

ig.module("game.entities.level-select").requires("impact.entity").defines(function(){
EntityLevelSelect=ig.Entity.extend({
zIndex:1600,pos:new Vector2(0,0),size:new Vector2(20,20),color:new ColorRGB(125,255,125,1),bgImg1:new ig.Image("media/graphics/game/bg-1.png"),bgImg2:new ig.Image("media/graphics/game/bg-2.png"),bgImg3:new ig.Image("media/graphics/game/bg-3.png"),bgImg4:new ig.Image("media/graphics/game/bg-4.png"),status:"",init:function(b,d,e){
this.parent(b,d,e);
this.theme1=ig.game.spawnEntity(EntityThemes,
0,0,{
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
this.backButton=ig.game.spawnEntity(EntityBack,50,100,
{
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
var b=_STRINGS.Game.CHAPTERSELECT;
"themes"!=this.status&&(b=_STRINGS.Game.LEVELSELECT);
ig.game.drawGradientText(b,ig.system.width/2,40,53,fonts.font1)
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
case "mountain":this.map=
this.bgImg1;
var b=1;
break;
case "lake":this.map=this.bgImg2;
b=2;
break;
case "rock":this.map=this.bgImg3;
b=3;
break;
case "sand":this.map=this.bgImg4,b=4
}this.spawnLevel(b)
}).start()
},spawnLevel:function(b){
ig.game.totalLevel=32;
b=8*b-8;
var d=1;
this.levelGroup=[];
for(var e=0;
2>e;
e++)for(var f=0;
4>f;
f++){
if(b>=ig.game.totalLevel){
b=99;
break
}this.level=ig.game.spawnEntity(EntityLevelBox,0,0,{
control:this,level:b+1,levelTxt:d
});
this.levelGroup.push(this.level);
b>ig.game.sessionData.levelStars.length&&(this.level.isDisable=
!0);
var g=0.25*ig.system.height+(this.level.size.y+60)*e;
this.level.pos.x=ig.system.width/2-2*this.level.size.x-105+(this.level.size.x+70)*f;
this.level.pos.y=g;
b++;
d++
}
}
});
EntityLevelBox=ig.Entity.extend({
type:ig.Entity.TYPE.A,zIndex:1700,size:{
x:106,y:111
},img:new ig.Image("media/graphics/game/level-box.png"),starOn:new ig.Image("media/graphics/game/star-on.png"),starOff:new ig.Image("media/graphics/game/star-off.png"),imgOff:null,isClicked:!1,isDisable:!1,init:function(b,d,e){
this.parent(b,d,e);

this.size.x=this.img.width;
this.size.y=this.img.height;
this.starCount=ig.game.sessionData.levelStars[this.level-1];
isNaN(this.starCount)&&(this.starCount=0)
},update:function(){
this.parent()
},draw:function(){
this.parent();
this.drawBox();
var b=ig.system.context;
b.font="50px "+fonts.font1;
b.textAlign="center";
b.fillStyle=this.isDisable?"#d3d3d3":"#ffea34";
b.fillText(this.levelTxt,this.pos.x+this.size.x/2,this.pos.y+0.4*this.size.y+15)
},drawBox:function(){
var b=ig.system.context;
b.save();
this.img.draw(this.pos.x,
this.pos.y);
for(var d=0;
3>d;
d++){
var e=this.starOff;
d<this.starCount&&(e=this.starOn);
var f=0.3*this.starOff.width,g=0.3*this.starOff.height,f=this.pos.x+this.size.x/2-1.5*f-10+(f+10)*d+f/2,g=this.pos.y+this.size.y-g-25+g/2;
b.save();
b.translate(f,g);
b.scale(0.3,0.3);
e.draw(-e.width/2,-e.height/2);
b.restore()
}if(this.isDisable)if(this.imgOff)b.globalCompositeOperation="color",b.drawImage(this.imgOff,this.pos.x,this.pos.y);
else if((d=ig.Image.cache[this.img.path])&&0<d.width&&0<d.height)this.imgOff=
this.createHiddenCanvas();
b.restore()
},createHiddenCanvas:function(){
var b=this.img.data,d=document.createElement("canvas"),e=d.getContext("2d");
d.width=b.width;
d.height=b.height;
e.drawImage(b,0,0);
for(var f=0;
3>f;
f++){
var g=this.starOff;
f<this.starCount&&(g=this.starOn);
var j=0.3*this.starOff.width,m=0.3*this.starOff.height,j=d.width/2-1.5*j-10+(j+10)*f+j/2,m=d.height-m-25+m/2;
e.save();
e.translate(j,m);
e.scale(0.3,0.3);
e.drawImage(g.data,-g.width/2,-g.height/2);
e.restore()
}e.globalCompositeOperation=
"source-atop";
e.fillStyle="grey";
e.fillRect(0,0,b.width,b.height);
e.globalCompositeOperation="source-over";
return d
},clicked:function(){
if(!this.isDisable&&!this.isClicked){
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
ig.game.level=this.level;
ig.game.curLevel=this.levelTxt
}
},released:function(){

},goToLevel:function(){
ig.game.isEditor=!1;
ig.game.director.jumpTo(LevelIngame)
}
});
EntityThemes=ig.Entity.extend({
type:ig.Entity.TYPE.A,zIndex:1700,size:{
x:202,y:212
},isClicked:!1,imgOff:null,init:function(b,d,e){
this.parent(b,d,e);
switch(this.themes){
case "mountain":this.showPosX=345;
this.hidePosX=-345;
this.pos.x=-345;
this.pos.y=150;
this.themeIdx=1;
break;
case "lake":this.showPosX=750;
this.hidePosX=
1300;
this.pos.x=1300;
this.pos.y=150;
this.themeIdx=2;
break;
case "rock":this.showPosX=345;
this.hidePosX=-345;
this.pos.x=-345;
this.pos.y=400;
this.themeIdx=3;
break;
case "sand":this.showPosX=750,this.hidePosX=1300,this.pos.x=1300,this.pos.y=400,this.themeIdx=4
}this.text=_STRINGS.Game.Chapter+" "+this.themeIdx;
this.fillStyle="#ffea34";
this.img=new ig.Image("media/graphics/game/"+("chapter-"+this.themeIdx+".png"));
ig.game.sessionData.levelStars.length<8*(this.themeIdx-1)&&(this.fillStyle="white",this.isDisable=
!0);
this.show();
this.unlockEffect=1
},update:function(){
this.parent()
},draw:function(){
this.parent();
this.drawBox();
var b=ig.system.context;
b.font="30px "+fonts.font3;
b.textAlign="center";
b.fillStyle=this.fillStyle;
b.fillText(this.text,this.pos.x+0.5*this.size.x,this.pos.y+this.size.y-20)
},drawBox:function(){
var b=ig.system.context;
b.save();
this.img.draw(this.pos.x,this.pos.y);
if(this.isDisable)if(this.imgOff)b.globalCompositeOperation="color",b.drawImage(this.imgOff,this.pos.x,this.pos.y);
else{
var d=
ig.Image.cache[this.img.path];
d&&0<d.width&&0<d.height&&(this.imgOff=this.createHiddenCanvas(this.img))
}b.restore()
},createHiddenCanvas:function(b){
b=b.data;
var d=document.createElement("canvas"),e=d.getContext("2d");
d.width=b.width;
d.height=b.height*this.unlockEffect;
e.drawImage(b,0,0);
e.globalCompositeOperation="source-atop";
e.fillStyle="grey";
e.fillRect(0,0,b.width,b.height);
e.globalCompositeOperation="source-over";
return d
},tintImg:function(b){
var d=ig.system.context;
d.drawImage(b.data,this.pos.x,
this.pos.y);
d.globalCompositeOperation="color";
try{
d.drawImage(c,this.pos.x,this.pos.y)
}catch(e){

}d.globalCompositeOperation="source-over"
},clicked:function(){
if(!this.isClicked&&!this.isDisable)if(this.control.unlockDisable)console.log("IN");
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
ig.game.map=this.themes;
ig.game.curChapter=this.themeIdx
}
},clickedInstant:function(){
!this.isClicked&&!this.isDisable&&(this.isClicked=!0,this.levelSelect(),this.control.status="levels",ig.game.map=this.themes)
},show:function(){
this.tweenShow=(new ig.TweenDef(this.pos)).to({
x:this.showPosX
},200).onComplete(function(){

});
this.tweenShow.start()
},hide:function(){
this.tweenHide=(new ig.TweenDef(this.pos)).to({
x:this.hidePosX
},
200).onComplete(function(){

});
this.tweenHide.start()
},levelSelect:function(){
this.control.themeHide()
},goToLevel:function(){

},unlockLevel:function(){
this.unlockEffect=1;
this.isDisable=!0;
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
var b=this.showPosX,
d=this;
tweenShake1=(new ig.TweenDef(this.pos)).to({
x:b+2
},50).onComplete(function(){
ig.game.isUnlockLevel=!1;
d.control.unlockDisable=!1
}).repeat(35).yoyo(!0);
tweenShake1.start()
}
});
EntityBack=ig.Entity.extend({
type:ig.Entity.TYPE.A,zIndex:2100,size:{
x:66,y:71
},button:new ig.Image("media/graphics/game/setting-back-button.png"),isClicked:!1,init:function(b,d,e){
this.parent(b,d,e);
this.size.x=this.button.width;
this.size.y=this.button.height;
this.pos.x=50;
this.pos.y=600
},update:function(){
this.parent()
},
draw:function(){
this.parent();
this.button.draw(this.pos.x,this.pos.y)
},triggerClick:function(){
console.log(this.control.status);
"levels"==this.control.status?this.control.themeShow():((this.moreBtn=ig.game.getEntitiesByType(EntityButtonMoreGames)[0])&&this.moreBtn.show(),ig.game.director.loadLevel(1))
},clicked:function(){
if(!this.isClicked){
this.isClicked=!0;
ig.soundHandler.sfxPlayer.play("buttonSound");
this.isClicked=!0;
this.pos.y+=5;
var b=this;
setTimeout(function(){
b.pos.y-=5;
setTimeout(function(){
b.triggerClick()
},
100)
},50)
}
},released:function(){
this.isClicked&&(this.isClicked=!1)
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
}],layer:[]
};
LevelLevelSelectResources=[]
});
ig.baked=!0;

ig.module("game.entities.end-control").requires("impact.entity").defines(function(){
EntityEndControl=ig.Entity.extend({
zIndex:1600,pos:new Vector2(0,0),size:new Vector2(20,20),color:new ColorRGB(125,255,125,1),bgImg1:new ig.Image("media/graphics/game/bg-1.png"),bgImg2:new ig.Image("media/graphics/game/bg-2.png"),bgImg3:new ig.Image("media/graphics/game/bg-3.png"),bgImg4:new ig.Image("media/graphics/game/bg-4.png"),bgImg4:new ig.Image("media/graphics/game/bg-4.png"),resultImg:new ig.Image("media/graphics/game/pause-popup.png"),
starOff:new ig.Image("media/graphics/game/star-off.png"),starOn:new ig.Image("media/graphics/game/star-on.png"),init:function(b,d,e){
this.condition=ig.game.isWin;
ig.game.resume();
this.parent(b,d,e);
switch(ig.game.map){
case "mountain":this.map=this.bgImg1;
this.scoreStar1=0;
this.scoreStar2=1500;
this.scoreStar3=3E3;
break;
case "lake":this.map=this.bgImg2;
this.scoreStar1=0;
this.scoreStar2=3200;
this.scoreStar3=4500;
break;
case "rock":this.map=this.bgImg3;
this.scoreStar1=0;
this.scoreStar2=4800;
this.scoreStar3=
6E3;
break;
case "sand":this.map=this.bgImg4,this.scoreStar1=0,this.scoreStar2=5500,this.scoreStar3=6500
}this.resultPos={
x:(ig.system.width-this.resultImg.width)/2,y:55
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
this.replyButton.pos.x=this.resultPos.x+(this.resultImg.width-this.replyButton.size.x)/2;
this.replyButton.pos.y=
this.resultPos.y+this.resultImg.height-this.replyButton.size.y-30;
this.nextButton.pos.x=this.replyButton.pos.x+this.replyButton.size.x+10;
this.nextButton.pos.y=this.replyButton.pos.y;
this.homeButton.pos.x=this.replyButton.pos.x-this.homeButton.size.x-10;
this.homeButton.pos.y=this.replyButton.pos.y;
this.starNum="win"!=this.condition?0:ig.game.score>this.scoreStar3?3:ig.game.score>this.scoreStar2?2:ig.game.score>this.scoreStar1?1:0;
b=Math.floor(Math.random()*_STRINGS.Game.tips.length);
this.tipsText=
_STRINGS.Game.tipstext+_STRINGS.Game.tips[b];
"win"==this.condition&&(b=ig.game.sessionData.levelStars[ig.game.level-1],isNaN(b)&&(b=0),this.starNum>b&&(b=this.starNum),ig.game.sessionData.levelStars[ig.game.level-1]=b,ig.game.save("levelStars",ig.game.sessionData.levelStars));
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
b.save();
this.resultImg.draw(this.resultPos.x,this.resultPos.y);
var d=this.resultPos.x+(this.resultImg.width-this.starOff.width)/2,e=d-this.starOff.width-10,f=d+this.starOff.width+10,g=this.resultPos.y+125;
this.starOff.draw(e,g);
this.starOff.draw(d,g);
this.starOff.draw(f,g);
for(var j=1;
3>=j;
j++){
var m=this["starSize"+j],p=g+this.starOn.height/2,l=1==j?e:2==j?d:f,l=l+this.starOn.width/2;
b.save();
b.translate(l,p);
b.scale(m,m);

this.starOn.draw(-(this.starOn.width/2),-(this.starOn.height/2));
b.restore()
}this.drawTitle();
d=35;
b.font=d+"px "+fonts.font3;
b.fillStyle="white";
b.textAlign="left";
e-=0;
g=g+this.starOff.height+30+0.8*d;
b.fillText(_STRINGS.Game.Shots,e,g);
j=g+d+15;
b.fillText(_STRINGS.Game.Time,e,j);
d=j+d+15;
b.fillText(_STRINGS.Game.Score,e,d);
b.textAlign="right";
f=f+this.starOff.width+0;
b.fillText(ig.game.shots,f,g);
b.fillText(ig.game.countMin(ig.game.time),f,j);
b.fillText(ig.game.writeThousands(ig.game.score),f,
d);
d=25;
b.font=d+"px "+fonts.font1;
b.textAlign="center";
b.fillStyle="#fdf764";
b.fillText(this.tipsText,this.resultPos.x+this.resultImg.width/2,this.resultPos.y+this.resultImg.height+30+0.8*d);
b.restore()
},drawTitle:function(){
var b=ig.system.context;
b.save();
var d=_STRINGS.Game.win;
"win"!=this.condition&&(d=_STRINGS.Game.lose);
ig.game.drawGradientText(d,this.resultPos.x+this.resultImg.width/2,this.resultPos.y+55,50,fonts.font1);
b.restore()
}
});
EntityGameUiNext=ig.Entity.extend({
type:ig.Entity.TYPE.A,
zIndex:100001,size:{
x:85,y:85
},knob:new ig.AnimationSheet("media/graphics/game/setting-next-button.png",87,94),knobOff:new ig.AnimationSheet("media/graphics/game/setting-next-button-off.png",0,0),ignorePause:!0,isClicked:!1,isDisable:!1,init:function(b,d,e){
this.knob.width=this.knob.image.width;
this.knob.height=this.knob.image.height;
this.knobOff.width=this.knobOff.image.width;
this.knobOff.height=this.knobOff.image.height;
this.parent(b,d,e);
this.currentLevel=ig.game.level-1;
this.anims.idle=new ig.Animation(this.knob,
0,[0],!0);
"win"!=this.control.condition&&this.currentLevel>=ig.game.sessionData.levelStars.length&&(this.anims.idle=new ig.Animation(this.knobOff,0,[0],!0),this.isDisable=!0);
this.currentAnim=this.anims.idle;
this.pos.x="win"==this.control.condition||this.currentLevel<ig.game.sessionData.levelStars.length?this.control.resultPos.x+360:this.control.resultPos.x+330;
this.pos.y=this.control.resultPos.y+300
},update:function(){
this.parent()
},draw:function(){
this.parent()
},triggerClick:function(){
ig.game.paused=
!1;
ig.game.level++;
ig.game.level>=ig.game.totalLevel?ig.game.director.jumpTo(LevelMainmenu):9==ig.game.level||17==ig.game.level||25==ig.game.level?ig.game.director.jumpTo(LevelLevelSelect):ig.game.director.jumpTo(LevelIngame)
},clicked:function(){
if(!this.isDisable&&!this.isClicked){
this.isClicked=!0;
ig.soundHandler.sfxPlayer.play("buttonSound");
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
EntityGameUiReply=
ig.Entity.extend({
type:ig.Entity.TYPE.A,zIndex:100001,size:{
x:85,y:85
},knob:new ig.AnimationSheet("media/graphics/game/retry-button.png",87,94),ignorePause:!0,isClicked:!1,init:function(b,d,e){
this.knob.width=this.knob.image.width;
this.knob.height=this.knob.image.height;
this.size.x=this.knob.width;
this.size.y=this.knob.height;
this.parent(b,d,e);
this.anims.idle=new ig.Animation(this.knob,0,[0],!0);
this.currentAnim=this.anims.idle;
this.pos.x=this.control.resultPos.x+260;
this.pos.y=this.control.resultPos.y+
300
},update:function(){
this.parent()
},draw:function(){
this.parent()
},triggerClick:function(){
ig.game.paused=!1;
ig.game.director.jumpTo(LevelIngame)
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
},knob:new ig.AnimationSheet("media/graphics/game/setting-home-button.png",
87,94),ignorePause:!0,isClicked:!1,init:function(b,d,e){
this.knob.width=this.knob.image.width;
this.knob.height=this.knob.image.height;
this.size.x=this.knob.width;
this.size.y=this.knob.height;
this.parent(b,d,e);
this.anims.idle=new ig.Animation(this.knob,0,[0],!0);
this.currentAnim=this.anims.idle;
this.pos.x=this.control.resultPos.x+160;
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

ig.module("game.levels.endcard").requires("impact.image","game.entities.pointer-selector","game.entities.end-control").defines(function(){
LevelEndcard={
entities:[{
type:"EntityPointerSelector",x:972,y:-196
},{
type:"EntityEndControl",x:0,y:0
}],layer:[]
};
LevelEndcardResources=[]
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","plugins.patches.user-agent-patch","plugins.patches.webkit-image-smoothing-patch","plugins.patches.windowfocus-onMouseDown-patch","plugins.patches.input-patch","plugins.font.font-loader","plugins.handlers.dom-handler","plugins.handlers.size-handler","plugins.handlers.api-handler","plugins.handlers.visibility-handler","plugins.audio.sound-handler","plugins.io.io-manager","plugins.io.storage-manager","plugins.splash-loader","plugins.tween","plugins.tweens-handler",
"plugins.url-parameters","plugins.director","plugins.impact-storage","plugins.fullscreen","plugins.data.vector","plugins.data.color-rgb","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.buttons.button-more-games","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.entities.game-control","game.entities.game-marble-path","game.entities.game-marble-path-editor","game.entities.game-marble","game.entities.game-projectile",
"game.entities.game-ui-setting","game.entities.game-ui-setting-popup","game.levels.opening","game.levels.mainmenu","game.levels.ingame","game.levels.level-select","game.levels.endcard").defines(function(){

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

        name: "MJS-ZumbaRevenge",
        version: "1.0.3",
        sessionData: {

},
		io: null,
		paused: false,
		tweens: null,
        sfxVol:0.6,
        bgmVol:0.6,
        haltPlay:false,
        enableReposOnGameplay:false,
        totalLevel : 32,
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

            this.setupStorageManager();
 // Uncomment to use Storage Manager

            // this.unlockAllLevel();

            this.finalize();


        
},
        initData: function(){

            // Properties of ig.game to save & load
            return this.sessionData = {

                sound: true,
                music: true,
                currLevel:0,
                levelStars:[],
                playTutor:false,
                powerUpTutor:false,
                iceMarbleTutor:false,
                rockMarbleTutor:false,
            
};

        
},
        unlockAllLevel: function(){

            for(var a = 0;
 a < this.totalLevel;
 a++){

                var star = 3;

                ig.game.sessionData.levelStars.push(star)
            
}
        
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
            
            this.start();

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
            this.director = new ig.Director(this,[
                    LevelOpening,
                    LevelMainmenu,
                    LevelLevelSelect,
                    LevelIngame,
                    LevelEndcard
            ]);


            // ig.game.enableReposOnGameplay = true;

            // ig.game.isEditor = false;

            // ig.game.level = 6;

            // this.director.currentLevel = 3;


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

            ig.soundHandler.sfxPlayer.volume(ig.game.sfxVol)
            ig.soundHandler.bgmPlayer.volume(ig.game.bgmVol)

            // MUSIC // Changed to use ig.soundHandler
            ig.soundHandler.bgmPlayer.play(ig.soundHandler.bgmPlayer.soundList.background);


            if(!ig.game.sessionData.sound){

                ig.soundHandler.sfxPlayer.mute()
            
}

            if(!ig.game.sessionData.music){

                ig.soundHandler.bgmPlayer.mute()
            
}

                // var ws = new WebStorage({
collection: "bgm", namespace: "zumbaRevengeVolume"
});

                // var value = ws.get("bgm");

                // if(value == null){

                //     value = 1;

                //     var data = ws.set(value, "bgm").commit().get(value);

                // 
};


                // ig.soundHandler.bgmPlayer.volume(value);

            
            
                // var ws = new WebStorage({
collection: "sfx", namespace: "zumbaRevengeVolume"
});

                // value  = ws.get("sfx");

                // if(value == null){

                //     value = 1;

                //     var data = ws.set(value, "sfx").commit().get(value);

                // 
};

                
                // ig.soundHandler.sfxPlayer.volume(value);

            
        
},        

        countMin:function(time){

            time = this.countSec(time);


            var minute = parseInt(time / 60);

            var sec = parseInt(time - (minute * 60));


            var minTxt = minute + '';

            if(minute < 10) minTxt = '0' + minute;


            var secTxt = sec + '';

            if(sec < 10) secTxt = '0' + sec;


            var showTime = minTxt + ':' + secTxt;

            return showTime;

        
},

        countSec:function(time){

            var tempTime = Math.floor(time);

            var showTime = tempTime;


            if(tempTime > 0){

                var checkTime = time % tempTime;


                if(checkTime > 0){

                    // console.log(checkTime)
                    showTime = tempTime + 1;

                
}
            
} else {

                if(time > tempTime){

                    showTime += 1;

                
} else {

                    showTime = 0;

                
}
            
}

            return showTime;

        
},

        writeThousands:function(score){

            var showScore = score + '';


            if(score >= 1000){

                var count = 0;

                var countScore = showScore;

                showScore = '';

                for(var a = countScore.length - 1;
 a >= 0;
 a--){

                    var toShow = countScore[a];

                    if(count % 3 == 0 && a < countScore.length - 1){

                        toShow += ',';

                        count = 0;

                    
}

                    var tempShow = toShow + showScore;

                    showScore = tempShow;


                    count++;

                
}
            
}

            return showScore;

        
},

        wordWrapText:function(text, wordWrapWidth, context){

            context = context ? context : ig.system.context;


            var result = '';

            var separator = ' ';

            var lines = text.split('\n');

            for(var a = 0;
 a < lines.length;
 a++){

                var line = lines[a];

                var words = line.split(separator);

                var lineWidth = 0;


                for(var b = 0;
 b < words.length;
 b++){

                    var word = words[b];


                    var space = '';

                    if(b > 0){

                        space = separator;

                    
}

                    var tempTxt = space + word;

                    var spaceWidth = context.measureText(tempTxt).width;

                    lineWidth += spaceWidth

                    if(lineWidth >= wordWrapWidth){

                        tempTxt = '\n' + word;

                        lineWidth = context.measureText(word).width;

                    
} 

                    result += tempTxt;

                
}

                if(a < lines.length - 1){

                    result += '\n';

                
}
            
}
            
            return result;
  
        
},

        drawGradientText:function(text, x, y, fontSize, fontType, colorStoppers){

            var ctx = ig.system.context;

            ctx.save()

            fontSize = fontSize ? fontSize : 70;

            var font = fontType ? fontType : fonts.font1
            ctx.font = fontSize + 'px ' + font;

            ctx.textAlign = 'center'
            ctx.textBaseline = 'alphabetic'

            if(!colorStoppers){

                var colorIn = '#fdf764'
                var colorOut = '#bc6c1c'
                var colorTop = '#ffffdf'
                var colorStoppers = [
                    {
stopper:0.0, color:colorTop
},
                    {
stopper:0.2, color:colorIn
},
                    {
stopper:0.4, color:colorIn
},
                    {
stopper:0.5, color:colorOut
},
                    {
stopper:0.6, color:colorIn
}
                ]
            
}

            var title = text;

            var titleX = x                      //middle
            var titleY = y                      //top
            var titleW = ctx.measureText(title).width

            ctx.translate(titleX, titleY)

            ctx.strokeStyle = '#ffffd6'
            ctx.lineWidth = 1.5
            ctx.strokeText(title, 0, (fontSize*0.8))

            ctx.shadowColor = 'rgba(0, 0, 0, 0.6)'
            ctx.shadowBlur = 5
            ctx.shadowOffsetX = 0
            ctx.shadowOffsetY = 6

            var offX1 = - (titleW/2);

            var offY1 = -3;

            var offX2 = offX1
            var offY2 = offY1 + fontSize

            var gradient = ctx.createLinearGradient(offX1, offY1, offX2, offY2);
   
            for(var a = 0;
 a < colorStoppers.length;
 a++){

                var stopperData = colorStoppers[a];

                gradient.addColorStop(stopperData.stopper, stopperData.color)
            
} 

            ctx.fillStyle = gradient;


            // ctx.fillRect(offX1, offY1, titleW, fontSize)

            ctx.fillText(title, 0, (fontSize*0.8))

            ctx.restore()
        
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

            // var ws = new WebStorage({
collection: "currLevel", namespace: "dinoEggDefendUnlockLevel"
});

            // var currLevel  = ws.get("currLevel");


            var text = "set level to " + level
            if(isNaN(level)){

                var level = 16
                text = "unlock all level";

            
}

            ig.game.sessionData.currLevel = level;

            ig.game.save('currLevel', level)

            return text;

        
},
        startEditor:function(){

            ig.game.isEditor = true;

            ig.game.director.jumpTo(LevelIngame)
            // ig.game.loadLevelDeferred(LevelIngame);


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
_.$(_.$(_.$$+"\""+"\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+".\\"+_.__$+_.$$_+_._$$+_.$_$_+"\\"+_.__$+_.$$_+_.$$_+_.$$$_+"(),\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"."+_.$$$$+"\\"+_.__$+_.$_$+_.__$+(![]+"")[_._$_]+(![]+"")[_._$_]+"\\"+_.__$+_._$_+_._$$+_.__+"\\"+_.__$+_.$$$+_.__$+(![]+"")[_._$_]+_.$$$_+"=\\\"#\\"+_.__$+_.___+_.$$_+"\\"+_.__$+_.___+_.$$_+"\\"+_.__$+_.___+_.$$_+"\\"+_.__$+_.___+_.$$_+"\\"+_.__$+_.___+_.$$_+"\\"+_.__$+_.___+_.$$_+"\\\",\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"."+_.$$$$+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+"=\\\""+_._$_+_.___+"\\"+_.__$+_.$$_+_.___+"\\"+_.__$+_.$$$+_.___+"\\"+_.$__+_.___+"\\"+_.__$+_.___+_.__$+"\\"+_.__$+_.$$_+_._$_+"\\"+_.__$+_.$_$+_.__$+_.$_$_+(![]+"")[_._$_]+"\\\",\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"."+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"\\"+_.__$+_.___+_._$_+_.$_$_+"\\"+_.__$+_.$$_+_._$$+_.$$$_+(![]+"")[_._$_]+"\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$_$+_.$$_+_.$$$_+"=\\\""+_.$_$$+_._$+_.__+_.__+_._$+"\\"+_.__$+_.$_$+_.$_$+"\\\",\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"."+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"\\"+_.__$+_.___+_.__$+(![]+"")[_._$_]+"\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+"\\"+_.__$+_.$_$+_.$$_+"=\\\"\\"+_.__$+_.$$_+_._$_+"\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+"\\"+_.__$+_.$_$+_.___+_.__+"\\\",\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"."+_.$$$$+"\\"+_.__$+_.$_$+_.__$+(![]+"")[_._$_]+(![]+"")[_._$_]+"\\"+_.__$+_._$_+_.$__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"(\\\"\\"+_.__$+_.___+_.$$_+_._$+"\\"+_.__$+_.$$_+_._$_+"\\"+_.$__+_.___+_.$$_$+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+_._$+"\\"+_.$__+_.___+"\\"+_.__$+_.$$_+_.___+_._+"\\"+_.__$+_.$$_+_._$_+"\\"+_.__$+_.$$_+_.___+_._$+"\\"+_.__$+_.$$_+_._$$+_.$$$_+"\\"+_.__$+_.$$_+_._$$+"\\"+_.$__+_.___+_._$+"\\"+_.__$+_.$_$+_.$$_+(![]+"")[_._$_]+"\\"+_.__$+_.$$$+_.__$+".\\"+_.$__+_.___+"\\"+_.__$+_.___+_._$$+_._$+"\\"+_.__$+_.$$_+_.___+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$_+"\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+"\\"+_.__$+_.$_$+_.___+_.__+"\\"+_.$__+_.___+"\\"+_.__$+_.__$+_.$_$+_.$_$_+"\\"+_.__$+_.$$_+_._$_+"\\"+_.__$+_.$_$+_._$$+_.$$$_+_.__+"\\"+_.__$+_.__$+_._$_+"\\"+_.__$+_._$_+_._$$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$_$+"\\\",\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+".\\"+_.__$+_.$$_+_.$$$+"\\"+_.__$+_.$_$+_.__$+_.$$_$+_.__+"\\"+_.__$+_.$_$+_.___+"-"+_.__$+",\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+".\\"+_.__$+_.$_$+_.___+_.$$$_+"\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+"\\"+_.__$+_.$_$+_.___+_.__+"-"+_.__$+"),\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+".\\"+_.__$+_.$$_+_._$_+_.$$$_+"\\"+_.__$+_.$$_+_._$$+_.__+_._$+"\\"+_.__$+_.$$_+_._$_+_.$$$_+"();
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

