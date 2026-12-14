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
},Button:{
BtnMore:"MORE GAMES",BtnPlay:"PLAY",BtnSetting:"SETTINGS",BtnPause:"PAUSE",BtnSound:"sound",BtnMusic:"music",BtnOn:"ON",BtnOff:"OFF",BtnOK:"OK",BtnYes:"GO",BtnNo:"SKIP"
},Splash:{
Loading:"Loading ...",LogoLine1:"",
LogoLine2:"",LogoLine3:"none",TapToStart:"TAP TO START"
},Game:{
Score:"SCORE",Time:"time",Wave:"wave",Level:"LEVEL "
},Results:{
HighScore:"HIGH SCORE",Score:"SCORE",Failed:"FAILED",Complete:"COMPLETE",GameOver1:"Kill them faster.",GameOver2:"Need a little more effort...",GameOver3:"Too bad.",Again:"Try again?"
},Tutorial:{
Tutorial1:["The robots have gone rogue!","Agent Curiosa, time to save the world!"],Tutorial2:["This is a flying robot! Tap to zap it."],Tutorial3:["Wait! Some robots have shields.",
"Wait for the shield to disappear","before attacking it."],Tutorial4:["When destroyed, the robot may drop a valuable item.","Tap on the item to use it."],Tutorial5:[""],TutorialItem5:["Extra score","Invisibility","Extra life","Score boost"]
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
!function(b,c){
"object"==typeof module&&"object"==typeof module.exports?module.exports=b.document?c(b,!0):function(b){
if(!b.document)throw Error("jQuery requires a window with a document");
return c(b)
}:c(b)
}("undefined"!=typeof window?window:this,function(b,c){
function d(b,c){
c=c||A;
var d=c.createElement("script");
d.text=b;
c.head.appendChild(d).parentNode.removeChild(d)
}function f(b){
var c=!!b&&"length"in b&&b.length,d=j.type(b);
return"function"!==d&&!j.isWindow(b)&&("array"===d||0===c||"number"==
typeof c&&0<c&&c-1 in b)
}function e(b,c){
return b.nodeName&&b.nodeName.toLowerCase()===c.toLowerCase()
}function l(b,c,d){
return j.isFunction(c)?j.grep(b,function(b,x){
return!!c.call(b,x,b)!==d
}):c.nodeType?j.grep(b,function(b){
return b===c!==d
}):"string"!=typeof c?j.grep(b,function(b){
return-1<Aa.call(c,b)!==d
}):Cc.test(c)?j.filter(c,b,d):(c=j.filter(c,b),j.grep(b,function(b){
return-1<Aa.call(c,b)!==d&&1===b.nodeType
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
var f;
try{
b&&j.isFunction(f=b.promise)?f.call(b).done(c).fail(d):b&&j.isFunction(f=b.then)?f.call(b,c,d):c.apply(void 0,[b].slice(g))
}catch(e){
d.apply(void 0,[e])
}
}function n(){
A.removeEventListener("DOMContentLoaded",n);
b.removeEventListener("load",n);
j.ready()
}function r(){
this.expando=j.expando+r.uid++
}function s(b,c,d){
var g;
if(void 0===d&&1===b.nodeType)if(g="data-"+c.replace(Dc,"-$&").toLowerCase(),d=b.getAttribute(g),"string"==typeof d){
try{
d="true"===
d||"false"!==d&&("null"===d?null:d===+d+""?+d:Ec.test(d)?JSON.parse(d):d)
}catch(j){

}O.set(b,c,d)
}else d=void 0;
return d
}function u(b,c,d,g){
var f,e=1,m=20,l=g?function(){
return g.cur()
}:function(){
return j.css(b,c,"")
},n=l(),q=d&&d[3]||(j.cssNumber[c]?"":"px"),r=(j.cssNumber[c]||"px"!==q&&+n)&&Ca.exec(j.css(b,c));
if(r&&r[3]!==q){
q=q||r[3];
d=d||[];
r=+n||1;
do e=e||".5",r/=e,j.style(b,c,r+q);
while(e!==(e=l()/n)&&1!==e&&--m)
}return d&&(r=+r||+n||0,f=d[1]?r+(d[1]+1)*d[2]:+d[2],g&&(g.unit=q,g.start=r,g.end=
f)),f
}function t(b,c){
for(var d,g,f=[],e=0,m=b.length;
e<m;
e++)if(g=b[e],g.style)if(d=g.style.display,c){
if("none"===d&&(f[e]=C.get(g,"display")||null,f[e]||(g.style.display="")),""===g.style.display&&La(g)){
d=f;
var l=e,n,r=void 0;
n=g.ownerDocument;
var q=g.nodeName;
n=(g=Ab[q])?g:(r=n.body.appendChild(n.createElement(q)),g=j.css(r,"display"),r.parentNode.removeChild(r),"none"===g&&(g="block"),Ab[q]=g,g);
d[l]=n
}
}else"none"!==d&&(f[e]="none",C.set(g,"display",d));
for(e=0;
e<m;
e++)null!=f[e]&&(b[e].style.display=
f[e]);
return b
}function y(b,c){
var d;
return d="undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName(c||"*"):"undefined"!=typeof b.querySelectorAll?b.querySelectorAll(c||"*"):[],void 0===c||c&&e(b,c)?j.merge([b],d):d
}function L(b,c){
for(var d=0,g=b.length;
d<g;
d++)C.set(b[d],"globalEval",!c||C.get(c[d],"globalEval"))
}function D(b,c,d,g,f){
for(var e,m,n,l,r=c.createDocumentFragment(),q=[],p=0,s=b.length;
p<s;
p++)if(e=b[p],e||0===e)if("object"===j.type(e))j.merge(q,e.nodeType?[e]:e);
else if(Fc.test(e)){
m=
m||r.appendChild(c.createElement("div"));
n=(Bb.exec(e)||["",""])[1].toLowerCase();
n=R[n]||R._default;
m.innerHTML=n[1]+j.htmlPrefilter(e)+n[2];
for(n=n[0];
n--;
)m=m.lastChild;
j.merge(q,m.childNodes);
m=r.firstChild;
m.textContent=""
}else q.push(c.createTextNode(e));
r.textContent="";
for(p=0;
e=q[p++];
)if(g&&-1<j.inArray(e,g))f&&f.push(e);
else if(l=j.contains(e.ownerDocument,e),m=y(r.appendChild(e),"script"),l&&L(m),d)for(n=0;
e=m[n++];
)Cb.test(e.type||"")&&d.push(e);
return r
}function ea(){
return!0
}function E(){
return!1
}
function Da(){
try{
return A.activeElement
}catch(b){

}
}function ta(b,c,d,g,e,f){
var m,n;
if("object"==typeof c){
"string"!=typeof d&&(g=g||d,d=void 0);
for(n in c)ta(b,n,d,g,c[n],f);
return b
}if(null==g&&null==e?(e=d,g=d=void 0):null==e&&("string"==typeof d?(e=g,g=void 0):(e=g,g=d,d=void 0)),!1===e)e=E;
else if(!e)return b;
return 1===f&&(m=e,e=function(b){
return j().off(b),m.apply(this,arguments)
},e.guid=m.guid||(m.guid=j.guid++)),b.each(function(){
j.event.add(this,c,e,g,d)
})
}function Db(b,c){
return e(b,
"table")&&e(11!==c.nodeType?c:c.firstChild,"tr")?j(">tbody",b)[0]||b:b
}function Gc(b){
return b.type=(null!==b.getAttribute("type"))+"/"+b.type,b
}function Hc(b){
var c=Ic.exec(b.type);
return c?b.type=c[1]:b.removeAttribute("type"),b
}function Eb(b,c){
var d,g,e,f,m,n;
if(1===c.nodeType){
if(C.hasData(b)&&(d=C.access(b),g=C.set(c,d),n=d.events))for(e in delete g.handle,g.events={

},n){
d=0;
for(g=n[e].length;
d<g;
d++)j.event.add(c,e,n[e][d])
}O.hasData(b)&&(f=O.access(b),m=j.extend({

},f),O.set(c,m))
}
}function ua(b,
c,g,fb){
c=Fb.apply([],c);
var e,f,m,n,l=0,r=b.length,q=r-1,p=c[0],s=j.isFunction(p);
if(s||1<r&&"string"==typeof p&&!H.checkClone&&Jc.test(p))return b.each(function(d){
var e=b.eq(d);
s&&(c[0]=p.call(this,d,e.html()));
ua(e,c,g,fb)
});
if(r&&(e=D(c,b[0].ownerDocument,!1,b,fb),f=e.firstChild,1===e.childNodes.length&&(e=f),f||fb)){
f=j.map(y(e,"script"),Gc);
for(m=f.length;
l<r;
l++)n=e,l!==q&&(n=j.clone(n,!0,!0),m&&j.merge(f,y(n,"script"))),g.call(b[l],n,l);
if(m){
e=f[f.length-1].ownerDocument;
j.map(f,Hc);
for(l=
0;
l<m;
l++)n=f[l],Cb.test(n.type||"")&&!C.access(n,"globalEval")&&j.contains(e,n)&&(n.src?j._evalUrl&&j._evalUrl(n.src):d(n.textContent.replace(Lc,""),e))
}
}return b
}function Gb(b,c,d){
for(var g=c?j.filter(c,b):b,e=0;
null!=(c=g[e]);
e++)d||1!==c.nodeType||j.cleanData(y(c)),c.parentNode&&(d&&j.contains(c.ownerDocument,c)&&L(y(c,"script")),c.parentNode.removeChild(c));
return b
}function Ea(b,c,d){
var g,e,f,m,n=b.style;
return d=d||Ma(b),d&&(m=d.getPropertyValue(c)||d[c],""!==m||j.contains(b.ownerDocument,
b)||(m=j.style(b,c)),!H.pixelMarginRight()&&gb.test(m)&&Hb.test(c)&&(g=n.width,e=n.minWidth,f=n.maxWidth,n.minWidth=n.maxWidth=n.width=m,m=d.width,n.width=g,n.minWidth=e,n.maxWidth=f)),void 0!==m?m+"":m
}function Ib(b,c){
return{
get:function(){
return b()?void delete this.get:(this.get=c).apply(this,arguments)
}
}
}function Jb(b){
var c=j.cssProps[b];
if(!c){
var c=j.cssProps,d;
a:if(d=b,!(d in Kb)){
for(var g=d[0].toUpperCase()+d.slice(1),e=Lb.length;
e--;
)if(d=Lb[e]+g,d in Kb)break a;
d=void 0
}c=c[b]=d||b
}return c
}
function Mb(b,c,d){
return(b=Ca.exec(c))?Math.max(0,b[2]-(d||0))+(b[3]||"px"):c
}function Nb(b,c,d,g,e){
var f=0;
for(c=d===(g?"border":"content")?4:"width"===c?1:0;
4>c;
c+=2)"margin"===d&&(f+=j.css(b,d+ja[c],!0,e)),g?("content"===d&&(f-=j.css(b,"padding"+ja[c],!0,e)),"margin"!==d&&(f-=j.css(b,"border"+ja[c]+"Width",!0,e))):(f+=j.css(b,"padding"+ja[c],!0,e),"padding"!==d&&(f+=j.css(b,"border"+ja[c]+"Width",!0,e)));
return f
}function Ob(b,c,d){
var g,e=Ma(b),f=Ea(b,c,e),m="border-box"===j.css(b,"boxSizing",
!1,e);
return gb.test(f)?f:(g=m&&(H.boxSizingReliable()||f===b.style[c]),"auto"===f&&(f=b["offset"+c[0].toUpperCase()+c.slice(1)]),f=parseFloat(f)||0,f+Nb(b,c,d||(m?"border":"content"),g,e)+"px")
}function P(b,c,d,g,e){
return new P.prototype.init(b,c,d,g,e)
}function hb(){
Na&&(!1===A.hidden&&b.requestAnimationFrame?b.requestAnimationFrame(hb):b.setTimeout(hb,j.fx.interval),j.fx.tick())
}function Pb(){
return b.setTimeout(function(){
va=void 0
}),va=j.now()
}function Oa(b,c){
var d,g=0,e={
height:b
};
for(c=c?
1:0;
4>g;
g+=2-c)d=ja[g],e["margin"+d]=e["padding"+d]=b;
return c&&(e.opacity=e.width=b),e
}function Qb(b,c,d){
for(var g,e=(W.tweeners[c]||[]).concat(W.tweeners["*"]),f=0,j=e.length;
f<j;
f++)if(g=e[f].call(d,c,b))return g
}function W(b,c,d){
var g,e,f=0,m=W.prefilters.length,n=j.Deferred().always(function(){
delete l.elem
}),l=function(){
if(e)return!1;
for(var c=va||Pb(),c=Math.max(0,r.startTime+r.duration-c),d=1-(c/r.duration||0),z=0,g=r.tweens.length;
z<g;
z++)r.tweens[z].run(d);
return n.notifyWith(b,[r,d,
c]),1>d&&g?c:(g||n.notifyWith(b,[r,1,0]),n.resolveWith(b,[r]),!1)
},r=n.promise({
elem:b,props:j.extend({

},c),opts:j.extend(!0,{
specialEasing:{

},easing:j.easing._default
},d),originalProperties:c,originalOptions:d,startTime:va||Pb(),duration:d.duration,tweens:[],createTween:function(c,d){
var z=j.Tween(b,r.opts,c,d,r.opts.specialEasing[c]||r.opts.easing);
return r.tweens.push(z),z
},stop:function(c){
var d=0,z=c?r.tweens.length:0;
if(e)return this;
for(e=!0;
d<z;
d++)r.tweens[d].run(1);
return c?(n.notifyWith(b,
[r,1,0]),n.resolveWith(b,[r,c])):n.rejectWith(b,[r,c]),this
}
});
c=r.props;
d=r.opts.specialEasing;
var q,p,s,u;
for(g in c)if(q=j.camelCase(g),p=d[q],s=c[g],Array.isArray(s)&&(p=s[1],s=c[g]=s[0]),g!==q&&(c[q]=s,delete c[g]),u=j.cssHooks[q],u&&"expand"in u)for(g in s=u.expand(s),delete c[q],s)g in c||(c[g]=s[g],d[g]=p);
else d[q]=p;
for(;
f<m;
f++)if(g=W.prefilters[f].call(r,b,c,r.opts))return j.isFunction(g.stop)&&(j._queueHooks(r.elem,r.opts.queue).stop=j.proxy(g.stop,g)),g;
return j.map(c,Qb,r),j.isFunction(r.opts.start)&&
r.opts.start.call(b,r),r.progress(r.opts.progress).done(r.opts.done,r.opts.complete).fail(r.opts.fail).always(r.opts.always),j.fx.timer(j.extend(l,{
elem:b,anim:r,queue:r.opts.queue
})),r
}function ka(b){
return(b.match(S)||[]).join(" ")
}function la(b){
return b.getAttribute&&b.getAttribute("class")||""
}function ib(b,c,d,g){
var e;
if(Array.isArray(c))j.each(c,function(c,z){
d||Mc.test(b)?g(b,z):ib(b+"["+("object"==typeof z&&null!=z?c:"")+"]",z,d,g)
});
else if(d||"object"!==j.type(c))g(b,c);
else for(e in c)ib(b+
"["+e+"]",c[e],d,g)
}function Rb(b){
return function(c,d){
"string"!=typeof c&&(d=c,c="*");
var g,e=0,f=c.toLowerCase().match(S)||[];
if(j.isFunction(d))for(;
g=f[e++];
)"+"===g[0]?(g=g.slice(1)||"*",(b[g]=b[g]||[]).unshift(d)):(b[g]=b[g]||[]).push(d)
}
}function Sb(b,c,d,g){
function e(n){
var l;
return f[n]=!0,j.each(b[n]||[],function(b,x){
var j=x(c,d,g);
return"string"!=typeof j||m||f[j]?m?!(l=j):void 0:(c.dataTypes.unshift(j),e(j),!1)
}),l
}var f={

},m=b===jb;
return e(c.dataTypes[0])||!f["*"]&&e("*")
}function kb(b,
c){
var d,g,e=j.ajaxSettings.flatOptions||{

};
for(d in c)void 0!==c[d]&&((e[d]?b:g||(g={

}))[d]=c[d]);
return g&&j.extend(!0,b,g),b
}var ma=[],A=b.document,Nc=Object.getPrototypeOf,na=ma.slice,Fb=ma.concat,lb=ma.push,Aa=ma.indexOf,Pa={

},Tb=Pa.toString,Qa=Pa.hasOwnProperty,Ub=Qa.toString,Oc=Ub.call(Object),H={

},j=function(b,c){
return new j.fn.init(b,c)
},Pc=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Qc=/^-ms-/,Rc=/-([a-z])/g,Sc=function(b,c){
return c.toUpperCase()
};
j.fn=j.prototype={
jquery:"3.2.1",constructor:j,
length:0,toArray:function(){
return na.call(this)
},get:function(b){
return null==b?na.call(this):0>b?this[b+this.length]:this[b]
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
},push:lb,sort:ma.sort,splice:ma.splice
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
Tb.call(b))&&(!(c=Nc(b))||(d=Qa.call(c,"constructor")&&c.constructor,"function"==typeof d&&Ub.call(d)===Oc))
},isEmptyObject:function(b){
for(var c in b)return!1;
return!0
},type:function(b){
return null==b?b+"":"object"==typeof b||"function"==typeof b?Pa[Tb.call(b)]||"object":typeof b
},globalEval:function(b){
d(b)
},camelCase:function(b){
return b.replace(Qc,"ms-").replace(Rc,Sc)
},each:function(b,c){
var d,g=0;
if(f(b))for(d=b.length;
g<d&&!1!==c.call(b[g],g,b[g]);
g++);
else for(g in b)if(!1===c.call(b[g],g,
b[g]))break;
return b
},trim:function(b){
return null==b?"":(b+"").replace(Pc,"")
},makeArray:function(b,c){
var d=c||[];
return null!=b&&(f(Object(b))?j.merge(d,"string"==typeof b?[b]:b):lb.call(d,b)),d
},inArray:function(b,c,d){
return null==c?-1:Aa.call(c,b,d)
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
var g,e,j=0,m=[];
if(f(b))for(g=
b.length;
j<g;
j++)e=c(b[j],j,d),null!=e&&m.push(e);
else for(j in b)e=c(b[j],j,d),null!=e&&m.push(e);
return Fb.apply([],m)
},guid:1,proxy:function(b,c){
var d,g,e;
if("string"==typeof c&&(d=b[c],c=b,b=d),j.isFunction(b))return g=na.call(arguments,2),e=function(){
return b.apply(c||this,g.concat(na.call(arguments)))
},e.guid=b.guid=b.guid||j.guid++,e
},now:Date.now,support:H
});
"function"==typeof Symbol&&(j.fn[Symbol.iterator]=ma[Symbol.iterator]);
j.each("Boolean Number String Function Array Date RegExp Object Error Symbol".split(" "),
function(b,c){
Pa["[object "+c+"]"]=c.toLowerCase()
});
var fa,mb=b,F=function(b,c,d,g){
var e,f,j,m,n,l=c&&c.ownerDocument,r=c?c.nodeType:9;
if(d=d||[],"string"!=typeof b||!b||1!==r&&9!==r&&11!==r)return d;
if(!g&&((c?c.ownerDocument||c:T)!==G&&ga(c),c=c||G,U)){
if(11!==r&&(m=Tc.exec(b)))if(e=m[1])if(9===r){
if(!(f=c.getElementById(e)))return d;
if(f.id===e)return d.push(f),d
}else{
if(l&&(f=l.getElementById(e))&&Fa(c,f)&&f.id===e)return d.push(f),d
}else{
if(m[2])return ha.apply(d,c.getElementsByTagName(b)),
d;
if((e=m[3])&&J.getElementsByClassName&&c.getElementsByClassName)return ha.apply(d,c.getElementsByClassName(e)),d
}if(J.qsa&&!Ra[b+" "]&&(!N||!N.test(b))){
if(1!==r)l=c,n=b;
else if("object"!==c.nodeName.toLowerCase()){
(j=c.getAttribute("id"))?j=j.replace(Vb,Wb):c.setAttribute("id",j=K);
f=Ga(b);
for(e=f.length;
e--;
)f[e]="#"+j+" "+Sa(f[e]);
n=f.join(",");
l=nb.test(b)&&ob(c.parentNode)||c
}if(n)try{
return ha.apply(d,l.querySelectorAll(n)),d
}catch(q){

}finally{
j===K&&c.removeAttribute("id")
}
}
}return Xb(b.replace(Ta,
"$1"),c,d,g)
},pb=function(){
function b(d,g){
return c.push(d+" ")>B.cacheLength&&delete b[c.shift()],b[d+" "]=g
}var c=[];
return b
},X=function(b){
return b[K]=!0,b
},Z=function(b){
var c=G.createElement("fieldset");
try{
return!!b(c)
}catch(d){
return!1
}finally{
c.parentNode&&c.parentNode.removeChild(c)
}
},qb=function(b,c){
for(var d=b.split("|"),g=d.length;
g--;
)B.attrHandle[d[g]]=c
},Yb=function(b,c){
var d=c&&b,g=d&&1===b.nodeType&&1===c.nodeType&&b.sourceIndex-c.sourceIndex;
if(g)return g;
if(d)for(;
d=d.nextSibling;
)if(d===
c)return-1;
return b?1:-1
},Uc=function(b){
return function(c){
return"input"===c.nodeName.toLowerCase()&&c.type===b
}
},Vc=function(b){
return function(c){
var d=c.nodeName.toLowerCase();
return("input"===d||"button"===d)&&c.type===b
}
},Zb=function(b){
return function(c){
return"form"in c?c.parentNode&&!1===c.disabled?"label"in c?"label"in c.parentNode?c.parentNode.disabled===b:c.disabled===b:c.isDisabled===b||c.isDisabled!==!b&&Wc(c)===b:c.disabled===b:"label"in c&&c.disabled===b
}
},oa=function(b){
return X(function(c){
return c=
+c,X(function(d,g){
for(var e,f=b([],d.length,c),j=f.length;
j--;
)d[e=f[j]]&&(d[e]=!(g[e]=d[e]))
})
})
},ob=function(b){
return b&&"undefined"!=typeof b.getElementsByTagName&&b
},$b=function(){

},Sa=function(b){
for(var c=0,d=b.length,g="";
c<d;
c++)g+=b[c].value;
return g
},Ua=function(b,c,d){
var g=c.dir,e=c.next,f=e||g,j=d&&"parentNode"===f,m=Xc++;
return c.first?function(c,d,z){
for(;
c=c[g];
)if(1===c.nodeType||j)return b(c,d,z);
return!1
}:function(c,d,z){
var M,n,l,r=[aa,m];
if(z)for(;
c=c[g];
){
if((1===c.nodeType||
j)&&b(c,d,z))return!0
}else for(;
c=c[g];
)if(1===c.nodeType||j)if(l=c[K]||(c[K]={

}),n=l[c.uniqueID]||(l[c.uniqueID]={

}),e&&e===c.nodeName.toLowerCase())c=c[g]||c;
else{
if((M=n[f])&&M[0]===aa&&M[1]===m)return r[2]=M[2];
if(n[f]=r,r[2]=b(c,d,z))return!0
}return!1
}
},rb=function(b){
return 1<b.length?function(c,d,g){
for(var e=b.length;
e--;
)if(!b[e](c,d,g))return!1;
return!0
}:b[0]
},Va=function(b,c,d,g,e){
for(var f,j=[],m=0,n=b.length,l=null!=c;
m<n;
m++)(f=b[m])&&(d&&!d(f,g,e)||(j.push(f),l&&c.push(m)));
return j
},
sb=function(b,c,d,g,e,f){
return g&&!g[K]&&(g=sb(g)),e&&!e[K]&&(e=sb(e,f)),X(function(f,j,m,n){
var l,r,Ba=[],q=[],p=j.length,s;
if(!(s=f)){
s=c||"*";
for(var u=m.nodeType?[m]:m,t=[],y=0,C=u.length;
y<C;
y++)F(s,u[y],t);
s=t
}s=!b||!f&&c?s:Va(s,Ba,b,m,n);
u=d?e||(f?b:p||g)?[]:j:s;
if(d&&d(s,u,m,n),g){
l=Va(u,q);
g(l,[],m,n);
for(m=l.length;
m--;
)(r=l[m])&&(u[q[m]]=!(s[q[m]]=r))
}if(f){
if(e||b){
if(e){
l=[];
for(m=u.length;
m--;
)(r=u[m])&&l.push(s[m]=r);
e(null,u=[],l,n)
}for(m=u.length;
m--;
)(r=u[m])&&-1<(l=e?pa(f,r):Ba[m])&&
(f[l]=!(j[l]=r))
}
}else u=Va(u===j?u.splice(p,u.length):u),e?e(null,j,u,n):ha.apply(j,u)
})
},tb=function(b){
var c,d,g,e=b.length,f=B.relative[b[0].type];
d=f||B.relative[" "];
for(var j=f?1:0,m=Ua(function(b){
return b===c
},d,!0),n=Ua(function(b){
return-1<pa(c,b)
},d,!0),l=[function(b,d,x){
b=!f&&(x||d!==Wa)||((c=d).nodeType?m(b,d,x):n(b,d,x));
return c=null,b
}];
j<e;
j++)if(d=B.relative[b[j].type])l=[Ua(rb(l),d)];
else{
if(d=B.filter[b[j].type].apply(null,b[j].matches),d[K]){
for(g=++j;
g<e&&!B.relative[b[g].type];
g++);

return sb(1<j&&rb(l),1<j&&Sa(b.slice(0,j-1).concat({
value:" "===b[j-2].type?"*":""
})).replace(Ta,"$1"),d,j<g&&tb(b.slice(j,g)),g<e&&tb(b=b.slice(g)),g<e&&Sa(b))
}l.push(d)
}return rb(l)
},wa,J,B,Xa,ac,Ga,ub,Xb,Wa,ia,xa,ga,G,V,U,N,qa,Ya,Fa,K="sizzle"+1*new Date,T=mb.document,aa=0,Xc=0,bc=pb(),cc=pb(),Ra=pb(),vb=function(b,c){
return b===c&&(xa=!0),0
},Yc={

}.hasOwnProperty,ra=[],Zc=ra.pop,$c=ra.push,ha=ra.push,dc=ra.slice,pa=function(b,c){
for(var d=0,g=b.length;
d<g;
d++)if(b[d]===c)return d;
return-1
},ad=
/[\x20\t\r\n\f]+/g,Ta=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,bd=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,cd=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,dd=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,ed=RegExp(":((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:\\((('((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\")|((?:\\\\.|[^\\\\()[\\]]|\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:[\\x20\\t\\r\\n\\f]*([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|((?:\\\\.|[\\w-]|[^\x00-\\xa0])+))|)[\\x20\\t\\r\\n\\f]*\\])*)|.*)\\)|)"),
fd=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,Za={
ID:/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,TAG:/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,ATTR:RegExp("^\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:[\\x20\\t\\r\\n\\f]*([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|((?:\\\\.|[\\w-]|[^\x00-\\xa0])+))|)[\\x20\\t\\r\\n\\f]*\\]"),PSEUDO:RegExp("^:((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:\\((('((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\")|((?:\\\\.|[^\\\\()[\\]]|\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:[\\x20\\t\\r\\n\\f]*([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|((?:\\\\.|[\\w-]|[^\x00-\\xa0])+))|)[\\x20\\t\\r\\n\\f]*\\])*)|.*)\\)|)"),
CHILD:RegExp("^:(only|first|last|nth|nth-last)-(child|of-type)(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)","i"),bool:RegExp("^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$","i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)",
"i")
},gd=/^(?:input|select|textarea|button)$/i,hd=/^h\d$/i,Ha=/^[^{
]+\{
\s*\[native \w/,Tc=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,nb=/[+~]/,ba=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,ca=function(b,c,d){
b="0x"+c-65536;
return b!==b||d?c:0>b?String.fromCharCode(b+65536):String.fromCharCode(b>>10|55296,1023&b|56320)
},Vb=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,Wb=function(b,c){
return c?"\x00"===b?"\ufffd":b.slice(0,-1)+"\\"+b.charCodeAt(b.length-1).toString(16)+" ":"\\"+b
},ec=function(){
ga()
},
Wc=Ua(function(b){
return!0===b.disabled&&("form"in b||"label"in b)
},{
dir:"parentNode",next:"legend"
});
try{
ha.apply(ra=dc.call(T.childNodes),T.childNodes),ra[T.childNodes.length].nodeType
}catch(Kd){
ha={
apply:ra.length?function(b,c){
$c.apply(b,dc.call(c))
}:function(b,c){
for(var d=b.length,g=0;
b[d++]=c[g++];
);
b.length=d-1
}
}
}J=F.support={

};
ac=F.isXML=function(b){
b=b&&(b.ownerDocument||b).documentElement;
return!!b&&"HTML"!==b.nodeName
};
ga=F.setDocument=function(b){
var c,d;
b=b?b.ownerDocument||b:T;
return b!==
G&&9===b.nodeType&&b.documentElement?(G=b,V=G.documentElement,U=!ac(G),T!==G&&(d=G.defaultView)&&d.top!==d&&(d.addEventListener?d.addEventListener("unload",ec,!1):d.attachEvent&&d.attachEvent("onunload",ec)),J.attributes=Z(function(b){
return b.className="i",!b.getAttribute("className")
}),J.getElementsByTagName=Z(function(b){
return b.appendChild(G.createComment("")),!b.getElementsByTagName("*").length
}),J.getElementsByClassName=Ha.test(G.getElementsByClassName),J.getById=Z(function(b){
return V.appendChild(b).id=
K,!G.getElementsByName||!G.getElementsByName(K).length
}),J.getById?(B.filter.ID=function(b){
var c=b.replace(ba,ca);
return function(b){
return b.getAttribute("id")===c
}
},B.find.ID=function(b,c){
if("undefined"!=typeof c.getElementById&&U){
var d=c.getElementById(b);
return d?[d]:[]
}
}):(B.filter.ID=function(b){
var c=b.replace(ba,ca);
return function(b){
return(b="undefined"!=typeof b.getAttributeNode&&b.getAttributeNode("id"))&&b.value===c
}
},B.find.ID=function(b,c){
if("undefined"!=typeof c.getElementById&&
U){
var d,x,g,z=c.getElementById(b);
if(z){
if(d=z.getAttributeNode("id"),d&&d.value===b)return[z];
g=c.getElementsByName(b);
for(x=0;
z=g[x++];
)if(d=z.getAttributeNode("id"),d&&d.value===b)return[z]
}return[]
}
}),B.find.TAG=J.getElementsByTagName?function(b,c){
return"undefined"!=typeof c.getElementsByTagName?c.getElementsByTagName(b):J.qsa?c.querySelectorAll(b):void 0
}:function(b,c){
var d,x=[],g=0,z=c.getElementsByTagName(b);
if("*"===b){
for(;
d=z[g++];
)1===d.nodeType&&x.push(d);
return x
}return z
},B.find.CLASS=
J.getElementsByClassName&&function(b,c){
if("undefined"!=typeof c.getElementsByClassName&&U)return c.getElementsByClassName(b)
},qa=[],N=[],(J.qsa=Ha.test(G.querySelectorAll))&&(Z(function(b){
V.appendChild(b).innerHTML="<a id='"+K+"'></a><select id='"+K+"-\r\\' msallowcapture=''><option selected=''></option></select>";
b.querySelectorAll("[msallowcapture^='']").length&&N.push("[*^$]=[\\x20\\t\\r\\n\\f]*(?:''|\"\")");
b.querySelectorAll("[selected]").length||N.push("\\[[\\x20\\t\\r\\n\\f]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)");

b.querySelectorAll("[id~="+K+"-]").length||N.push("~=");
b.querySelectorAll(":checked").length||N.push(":checked");
b.querySelectorAll("a#"+K+"+*").length||N.push(".#.+[+~]")
}),Z(function(b){
b.innerHTML="<a href='' disabled='disabled'></a><select disabled='disabled'><option/></select>";
var c=G.createElement("input");
c.setAttribute("type","hidden");
b.appendChild(c).setAttribute("name","D");
b.querySelectorAll("[name=d]").length&&N.push("name[\\x20\\t\\r\\n\\f]*[*^$|!~]?=");
2!==b.querySelectorAll(":enabled").length&&
N.push(":enabled",":disabled");
V.appendChild(b).disabled=!0;
2!==b.querySelectorAll(":disabled").length&&N.push(":enabled",":disabled");
b.querySelectorAll("*,:x");
N.push(",.*:")
})),(J.matchesSelector=Ha.test(Ya=V.matches||V.webkitMatchesSelector||V.mozMatchesSelector||V.oMatchesSelector||V.msMatchesSelector))&&Z(function(b){
J.disconnectedMatch=Ya.call(b,"*");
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
},vb=c?function(b,c){
if(b===c)return xa=!0,0;
var d=!b.compareDocumentPosition-!c.compareDocumentPosition;
return d?
d:(d=(b.ownerDocument||b)===(c.ownerDocument||c)?b.compareDocumentPosition(c):1,1&d||!J.sortDetached&&c.compareDocumentPosition(b)===d?b===G||b.ownerDocument===T&&Fa(T,b)?-1:c===G||c.ownerDocument===T&&Fa(T,c)?1:ia?pa(ia,b)-pa(ia,c):0:4&d?-1:1)
}:function(b,c){
if(b===c)return xa=!0,0;
var d,x=0;
d=b.parentNode;
var g=c.parentNode,z=[b],e=[c];
if(!d||!g)return b===G?-1:c===G?1:d?-1:g?1:ia?pa(ia,b)-pa(ia,c):0;
if(d===g)return Yb(b,c);
for(d=b;
d=d.parentNode;
)z.unshift(d);
for(d=c;
d=d.parentNode;
)e.unshift(d);

for(;
z[x]===e[x];
)x++;
return x?Yb(z[x],e[x]):z[x]===T?-1:e[x]===T?1:0
},G):G
};
F.matches=function(b,c){
return F(b,null,null,c)
};
F.matchesSelector=function(b,c){
if((b.ownerDocument||b)!==G&&ga(b),c=c.replace(dd,"='$1']"),J.matchesSelector&&U&&!Ra[c+" "]&&(!qa||!qa.test(c))&&(!N||!N.test(c)))try{
var d=Ya.call(b,c);
if(d||J.disconnectedMatch||b.document&&11!==b.document.nodeType)return d
}catch(g){

}return 0<F(c,G,null,[b]).length
};
F.contains=function(b,c){
return(b.ownerDocument||b)!==G&&ga(b),Fa(b,c)
};
F.attr=
function(b,c){
(b.ownerDocument||b)!==G&&ga(b);
var d=B.attrHandle[c.toLowerCase()],d=d&&Yc.call(B.attrHandle,c.toLowerCase())?d(b,c,!U):void 0;
return void 0!==d?d:J.attributes||!U?b.getAttribute(c):(d=b.getAttributeNode(c))&&d.specified?d.value:null
};
F.escape=function(b){
return(b+"").replace(Vb,Wb)
};
F.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
F.uniqueSort=function(b){
var c,d=[],g=0,e=0;
if(xa=!J.detectDuplicates,ia=!J.sortStable&&b.slice(0),b.sort(vb),xa){
for(;
c=b[e++];
)c===
b[e]&&(g=d.push(e));
for(;
g--;
)b.splice(d[g],1)
}return ia=null,b
};
Xa=F.getText=function(b){
var c,d="",g=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=b.nextSibling)d+=Xa(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[g++];
)d+=Xa(c);
return d
};
B=F.selectors={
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
return Za.CHILD.test(b[0])?null:(b[3]?b[2]=b[4]||b[5]||"":d&&ed.test(d)&&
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
var c=bc[b+" "];
return c||(c=RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))&&bc(b,function(b){
return c.test("string"==typeof b.className&&b.className||"undefined"!=typeof b.getAttribute&&b.getAttribute("class")||
"")
})
},ATTR:function(b,c,d){
return function(g){
g=F.attr(g,b);
return null==g?"!="===c:!c||(g+="","="===c?g===d:"!="===c?g!==d:"^="===c?d&&0===g.indexOf(d):"*="===c?d&&-1<g.indexOf(d):"$="===c?d&&g.slice(-d.length)===d:"~="===c?-1<(" "+g.replace(ad," ")+" ").indexOf(d):"|="===c&&(g===d||g.slice(0,d.length+1)===d+"-"))
}
},CHILD:function(b,c,d,g,e){
var f="nth"!==b.slice(0,3),j="last"!==b.slice(-4),m="of-type"===c;
return 1===g&&0===e?function(b){
return!!b.parentNode
}:function(c,d,z){
var M,n,l,r,q,s;
d=f!==
j?"nextSibling":"previousSibling";
var p=c.parentNode,u=m&&c.nodeName.toLowerCase();
z=!z&&!m;
var t=!1;
if(p){
if(f){
for(;
d;
){
for(r=c;
r=r[d];
)if(m?r.nodeName.toLowerCase()===u:1===r.nodeType)return!1;
s=d="only"===b&&!s&&"nextSibling"
}return!0
}if(s=[j?p.firstChild:p.lastChild],j&&z){
r=p;
l=r[K]||(r[K]={

});
n=l[r.uniqueID]||(l[r.uniqueID]={

});
M=n[b]||[];
t=(q=M[0]===aa&&M[1])&&M[2];
for(r=q&&p.childNodes[q];
r=++q&&r&&r[d]||(t=q=0)||s.pop();
)if(1===r.nodeType&&++t&&r===c){
n[b]=[aa,q,t];
break
}
}else if(z&&(r=
c,l=r[K]||(r[K]={

}),n=l[r.uniqueID]||(l[r.uniqueID]={

}),M=n[b]||[],q=M[0]===aa&&M[1],t=q),!1===t)for(;
(r=++q&&r&&r[d]||(t=q=0)||s.pop())&&(!(m?r.nodeName.toLowerCase()===u:1===r.nodeType)||!++t||!(z&&(l=r[K]||(r[K]={

}),n=l[r.uniqueID]||(l[r.uniqueID]={

}),n[b]=[aa,t]),r===c));
);
return t-=e,t===g||0===t%g&&0<=t/g
}
}
},PSEUDO:function(b,c){
var d,g=B.pseudos[b]||B.setFilters[b.toLowerCase()]||F.error("unsupported pseudo: "+b);
return g[K]?g(c):1<g.length?(d=[b,b,"",c],B.setFilters.hasOwnProperty(b.toLowerCase())?
X(function(b,d){
for(var x,e=g(b,c),f=e.length;
f--;
)x=pa(b,e[f]),b[x]=!(d[x]=e[f])
}):function(b){
return g(b,0,d)
}):g
}
},pseudos:{
not:X(function(b){
var c=[],d=[],g=ub(b.replace(Ta,"$1"));
return g[K]?X(function(b,c,d,x){
var e;
d=g(b,null,x,[]);
for(x=b.length;
x--;
)(e=d[x])&&(b[x]=!(c[x]=e))
}):function(b,x,e){
return c[0]=b,g(c,null,e,d),c[0]=null,!d.pop()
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
return fd.test(b||"")||F.error("unsupported lang: "+b),b=b.replace(ba,ca).toLowerCase(),function(c){
var d;
do if(d=U?c.lang:c.getAttribute("xml:lang")||c.getAttribute("lang"))return d=d.toLowerCase(),d===b||0===d.indexOf(b+"-");
while((c=c.parentNode)&&1===c.nodeType);
return!1
}
}),target:function(b){
var c=mb.location&&mb.location.hash;
return c&&c.slice(1)===b.id
},root:function(b){
return b===V
},focus:function(b){
return b===G.activeElement&&(!G.hasFocus||
G.hasFocus())&&!(!b.type&&!b.href&&!~b.tabIndex)
},enabled:Zb(!1),disabled:Zb(!0),checked:function(b){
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
return hd.test(b.nodeName)
},input:function(b){
return gd.test(b.nodeName)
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
B.pseudos.nth=B.pseudos.eq;
for(wa in{
radio:!0,checkbox:!0,file:!0,password:!0,image:!0
})B.pseudos[wa]=Uc(wa);
for(wa in{
submit:!0,reset:!0
})B.pseudos[wa]=Vc(wa);
$b.prototype=B.filters=B.pseudos;
B.setFilters=new $b;
Ga=F.tokenize=function(b,c){
var d,g,e,f,j,m,n;
if(j=cc[b+" "])return c?0:j.slice(0);
j=b;
m=[];
for(n=B.preFilter;
j;
){
d&&!(g=bd.exec(j))||(g&&(j=j.slice(g[0].length)||j),m.push(e=
[]));
d=!1;
(g=cd.exec(j))&&(d=g.shift(),e.push({
value:d,type:g[0].replace(Ta," ")
}),j=j.slice(d.length));
for(f in B.filter)!(g=Za[f].exec(j))||n[f]&&!(g=n[f](g))||(d=g.shift(),e.push({
value:d,type:f,matches:g
}),j=j.slice(d.length));
if(!d)break
}return c?j.length:j?F.error(b):cc(b,m).slice(0)
};
fa=(ub=F.compile=function(b,c){
var d,g=[],e=[],f=Ra[b+" "];
if(!f){
c||(c=Ga(b));
for(d=c.length;
d--;
)f=tb(c[d]),f[K]?g.push(f):e.push(f);
d=Ra;
var j=0<g.length,m=0<e.length,f=function(b,c,d,x,f){
var z,n,M,l=0,r="0",
q=b&&[],s=[],p=Wa,Ba=b||m&&B.find.TAG("*",f),u=aa+=null==p?1:Math.random()||0.1,t=Ba.length;
for(f&&(Wa=c===G||c||f);
r!==t&&null!=(z=Ba[r]);
r++){
if(m&&z){
n=0;
for(c||z.ownerDocument===G||(ga(z),d=!U);
M=e[n++];
)if(M(z,c||G,d)){
x.push(z);
break
}f&&(aa=u)
}j&&((z=!M&&z)&&l--,b&&q.push(z))
}if(l+=r,j&&r!==l){
for(n=0;
M=g[n++];
)M(q,s,c,d);
if(b){
if(0<l)for(;
r--;
)q[r]||s[r]||(s[r]=Zc.call(x));
s=Va(s)
}ha.apply(x,s);
f&&!b&&0<s.length&&1<l+g.length&&F.uniqueSort(x)
}return f&&(aa=u,Wa=p),q
},f=j?X(f):f,f=d(b,f);
f.selector=
b
}return f
},Xb=F.select=function(b,c,d,g){
var e,f,j,m,n,l="function"==typeof b&&b,r=!g&&Ga(b=l.selector||b);
if(d=d||[],1===r.length){
if(f=r[0]=r[0].slice(0),2<f.length&&"ID"===(j=f[0]).type&&9===c.nodeType&&U&&B.relative[f[1].type]){
if(c=(B.find.ID(j.matches[0].replace(ba,ca),c)||[])[0],!c)return d;
l&&(c=c.parentNode);
b=b.slice(f.shift().value.length)
}for(e=Za.needsContext.test(b)?0:f.length;
e--&&!(j=f[e],B.relative[m=j.type]);
)if((n=B.find[m])&&(g=n(j.matches[0].replace(ba,ca),nb.test(f[0].type)&&
ob(c.parentNode)||c))){
if(f.splice(e,1),b=g.length&&Sa(f),!b)return ha.apply(d,g),d;
break
}
}return(l||ub(b,r))(g,c,!U,d,!c||nb.test(b)&&ob(c.parentNode)||c),d
},J.sortStable=K.split("").sort(vb).join("")===K,J.detectDuplicates=!!xa,ga(),J.sortDetached=Z(function(b){
return 1&b.compareDocumentPosition(G.createElement("fieldset"))
}),Z(function(b){
return b.innerHTML="<a href='#'></a>","#"===b.firstChild.getAttribute("href")
})||qb("type|href|height|width",function(b,c,d){
if(!d)return b.getAttribute(c,"type"===
c.toLowerCase()?1:2)
}),J.attributes&&Z(function(b){
return b.innerHTML="<input/>",b.firstChild.setAttribute("value",""),""===b.firstChild.getAttribute("value")
})||qb("value",function(b,c,d){
if(!d&&"input"===b.nodeName.toLowerCase())return b.defaultValue
}),Z(function(b){
return null==b.getAttribute("disabled")
})||qb("checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped",function(b,c,d){
var g;
if(!d)return!0===b[c]?c.toLowerCase():(g=
b.getAttributeNode(c))&&g.specified?g.value:null
}),F);
j.find=fa;
j.expr=fa.selectors;
j.expr[":"]=j.expr.pseudos;
j.uniqueSort=j.unique=fa.uniqueSort;
j.text=fa.getText;
j.isXMLDoc=fa.isXML;
j.contains=fa.contains;
j.escapeSelector=fa.escape;
var ya=function(b,c,d){
for(var g=[],e=void 0!==d;
(b=b[c])&&9!==b.nodeType;
)if(1===b.nodeType){
if(e&&j(b).is(d))break;
g.push(b)
}return g
},fc=function(b,c){
for(var d=[];
b;
b=b.nextSibling)1===b.nodeType&&b!==c&&d.push(b);
return d
},gc=j.expr.match.needsContext,hc=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,
Cc=/^.[^:#\[\.,]*$/;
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
return!!l(this,"string"==typeof b&&gc.test(b)?j(b):b||[],!1).length
}
});
var ic,id=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(j.fn.init=function(b,c,d){
var g,e;
if(!b)return this;
if(d=d||ic,"string"==typeof b){
if(g="<"===b[0]&&">"===b[b.length-1]&&3<=b.length?[null,b,null]:id.exec(b),!g||!g[1]&&c)return!c||c.jquery?(c||d).find(b):this.constructor(c).find(b);
if(g[1]){
if(c=c instanceof j?c[0]:c,j.merge(this,j.parseHTML(g[1],
c&&c.nodeType?c.ownerDocument||c:A,!0)),hc.test(g[1])&&j.isPlainObject(c))for(g in c)j.isFunction(this[g])?this[g](c[g]):this.attr(g,c[g]);
return this
}return e=A.getElementById(g[2]),e&&(this[0]=e,this.length=1),this
}return b.nodeType?(this[0]=b,this.length=1,this):j.isFunction(b)?void 0!==d.ready?d.ready(b):b(j):j.makeArray(b,this)
}).prototype=j.fn;
ic=j(A);
var jd=/^(?:parents|prev(?:Until|All))/,kd={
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
if(!gc.test(b))for(;
g<e;
g++)for(d=this[g];
d&&d!==c;
d=d.parentNode)if(11>d.nodeType&&(m?-1<m.index(d):1===d.nodeType&&j.find.matchesSelector(d,b))){
f.push(d);
break
}return this.pushStack(1<f.length?j.uniqueSort(f):f)
},index:function(b){
return b?"string"==typeof b?Aa.call(j(b),this[0]):Aa.call(this,b.jquery?b[0]:b):this[0]&&this[0].parentNode?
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
return ya(b,"parentNode")
},parentsUntil:function(b,c,d){
return ya(b,"parentNode",d)
},next:function(b){
return p(b,"nextSibling")
},prev:function(b){
return p(b,"previousSibling")
},nextAll:function(b){
return ya(b,
"nextSibling")
},prevAll:function(b){
return ya(b,"previousSibling")
},nextUntil:function(b,c,d){
return ya(b,"nextSibling",d)
},prevUntil:function(b,c,d){
return ya(b,"previousSibling",d)
},siblings:function(b){
return fc((b.parentNode||{

}).firstChild,b)
},children:function(b){
return fc(b.firstChild)
},contents:function(b){
return e(b,"iframe")?b.contentDocument:(e(b,"template")&&(b=b.content||b),j.merge([],b.childNodes))
}
},function(b,c){
j.fn[b]=function(d,g){
var e=j.map(this,c,d);
return"Until"!==b.slice(-5)&&
(g=d),g&&"string"==typeof g&&(e=j.filter(g,e)),1<this.length&&(kd[b]||j.uniqueSort(e),jd.test(b)&&e.reverse()),this.pushStack(e)
}
});
var S=/[^\x20\t\r\n\f]+/g;
j.Callbacks=function(b){
var c;
if("string"==typeof b){
var d={

};
c=(j.each(b.match(S)||[],function(b,c){
d[c]=!0
}),d)
}else c=j.extend({

},b);
b=c;
var g,e,f,m,n=[],l=[],r=-1,q=function(){
m=m||b.once;
for(f=g=!0;
l.length;
r=-1)for(e=l.shift();
++r<n.length;
)!1===n[r].apply(e[0],e[1])&&b.stopOnFalse&&(r=n.length,e=!1);
b.memory||(e=!1);
g=!1;
m&&(n=e?[]:"")
},
s={
add:function(){
return n&&(e&&!g&&(r=n.length-1,l.push(e)),function Kc(c){
j.each(c,function(c,d){
j.isFunction(d)?b.unique&&s.has(d)||n.push(d):d&&d.length&&"string"!==j.type(d)&&Kc(d)
})
}(arguments),e&&!g&&q()),this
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
return m||(c=c||[],c=[b,c.slice?c.slice():c],l.push(c),g||q()),this
},fire:function(){
return s.fireWith(this,arguments),this
},fired:function(){
return!!f
}
};
return s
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
var z=this,n=arguments,l=function(){
var b,l;
if(!(c<m)){
if(b=x.apply(z,n),b===d.promise())throw new TypeError("Thenable self-resolution");
l=b&&("object"==typeof b||"function"==typeof b)&&b.then;
j.isFunction(l)?e?l.call(b,f(m,d,q,e),f(m,d,g,e)):(m++,l.call(b,f(m,d,q,e),f(m,d,g,e),f(m,d,q,d.notifyWith))):(x!==q&&(z=void 0,n=[b]),(e||d.resolveWith)(z,n))
}
},r=e?l:function(){
try{
l()
}catch(b){
j.Deferred.exceptionHook&&j.Deferred.exceptionHook(b,
r.stackTrace),c+1>=m&&(x!==g&&(z=void 0,n=[b]),d.rejectWith(z,n))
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
var c=arguments.length,d=c,g=Array(d),e=na.call(arguments),f=j.Deferred(),n=function(b){
return function(d){
g[b]=this;
e[b]=1<arguments.length?na.call(arguments):d;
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
var ld=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
j.Deferred.exceptionHook=function(c,d){
b.console&&b.console.warn&&c&&ld.test(c.name)&&b.console.warn("jQuery.Deferred exception: "+c.message,c.stack,d)
};
j.readyException=function(c){
b.setTimeout(function(){
throw c;

})
};
var wb=j.Deferred();
j.fn.ready=function(b){
return wb.then(b)["catch"](function(b){
j.readyException(b)
}),this
};
j.extend({
isReady:!1,readyWait:1,ready:function(b){
(!0===b?--j.readyWait:
j.isReady)||(j.isReady=!0,!0!==b&&0<--j.readyWait||wb.resolveWith(A,[j]))
}
});
j.ready.then=wb.then;
"complete"===A.readyState||"loading"!==A.readyState&&!A.documentElement.doScroll?b.setTimeout(j.ready):(A.addEventListener("DOMContentLoaded",n),b.addEventListener("load",n));
var da=function(b,c,d,g,e,f,m){
var n=0,l=b.length,r=null==d;
if("object"===j.type(d))for(n in e=!0,d)da(b,c,n,d[n],!0,f,m);
else if(void 0!==g&&(e=!0,j.isFunction(g)||(m=!0),r&&(m?(c.call(b,g),c=null):(r=c,c=function(b,c,d){
return r.call(j(b),
d)
})),c))for(;
n<l;
n++)c(b[n],d,m?g:g.call(b[n],n,c(b[n],d)));
return e?b:r?c.call(b):l?c(b[0],d):f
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
Array.isArray(c)?c=c.map(j.camelCase):(c=j.camelCase(c),c=c in g?[c]:c.match(S)||[]);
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
var C=new r,O=new r,Ec=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,Dc=/[A-Z]/g;
j.extend({
hasData:function(b){
return O.hasData(b)||C.hasData(b)
},data:function(b,c,d){
return O.access(b,c,d)
},removeData:function(b,c){
O.remove(b,c)
},_data:function(b,c,d){
return C.access(b,c,d)
},_removeData:function(b,c){
C.remove(b,c)
}
});
j.fn.extend({
data:function(b,c){
var d,g,e,f=this[0],m=f&&f.attributes;
if(void 0===b){
if(this.length&&(e=O.get(f),1===f.nodeType&&!C.get(f,
"hasDataAttrs"))){
for(d=m.length;
d--;
)m[d]&&(g=m[d].name,0===g.indexOf("data-")&&(g=j.camelCase(g.slice(5)),s(f,g,e[g])));
C.set(f,"hasDataAttrs",!0)
}return e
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
j.extend({
queue:function(b,
c,d){
var g;
if(b)return c=(c||"fx")+"queue",g=C.get(b,c),d&&(!g||Array.isArray(d)?g=C.access(b,c,j.makeArray(d)):g.push(d)),g||[]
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
return C.get(b,d)||C.access(b,d,{
empty:j.Callbacks("once memory").add(function(){
C.remove(b,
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
)(d=C.get(f[m],b+"queueHooks"))&&d.empty&&(g++,d.empty.add(n));
return n(),e.promise(c)
}
});
var jc=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/.source,Ca=RegExp("^(?:([+-])=|)("+jc+")([a-z%]*)$","i"),ja=["Top","Right","Bottom","Left"],La=function(b,c){
return b=c||b,"none"===b.style.display||""===b.style.display&&j.contains(b.ownerDocument,b)&&"none"===j.css(b,"display")
},kc=function(b,c,d,g){
var e,f={

};
for(e in c)f[e]=b.style[e],b.style[e]=c[e];
d=
d.apply(b,g||[]);
for(e in c)b.style[e]=f[e];
return d
},Ab={

};
j.fn.extend({
show:function(){
return t(this,!0)
},hide:function(){
return t(this)
},toggle:function(b){
return"boolean"==typeof b?b?this.show():this.hide():this.each(function(){
La(this)?j(this).show():j(this).hide()
})
}
});
var lc=/^(?:checkbox|radio)$/i,Bb=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,Cb=/^$|\/(?:java|ecma)script/i,R={
option:[1,"<select multiple='multiple'>","</select>"],thead:[1,"<table>","</table>"],col:[2,"<table><colgroup>","</colgroup></table>"],
tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],_default:[0,"",""]
};
R.optgroup=R.option;
R.tbody=R.tfoot=R.colgroup=R.caption=R.thead;
R.th=R.td;
var Fc=/<|&#?\w+;
/,ab=A.createDocumentFragment().appendChild(A.createElement("div")),bb=A.createElement("input");
bb.setAttribute("type","radio");
bb.setAttribute("checked","checked");
bb.setAttribute("name","t");
ab.appendChild(bb);
H.checkClone=ab.cloneNode(!0).cloneNode(!0).lastChild.checked;
ab.innerHTML="<textarea>x</textarea>";

H.noCloneChecked=!!ab.cloneNode(!0).lastChild.defaultValue;
!0;
var cb=A.documentElement,md=/^key/,nd=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,mc=/^([^.]*)(?:\.(.+)|)/;
j.event={
global:{

},add:function(b,c,d,g,e){
var f,m,n,l,r,q,s,p,u,t;
if(r=C.get(b)){
d.handler&&(f=d,d=f.handler,e=f.selector);
e&&j.find.matchesSelector(cb,e);
d.guid||(d.guid=j.guid++);
(l=r.events)||(l=r.events={

});
(m=r.handle)||(m=r.handle=function(c){
return"undefined"!=typeof j&&j.event.triggered!==c.type?j.event.dispatch.apply(b,
arguments):void 0
});
c=(c||"").match(S)||[""];
for(r=c.length;
r--;
)n=mc.exec(c[r])||[],u=t=n[1],n=(n[2]||"").split(".").sort(),u&&(s=j.event.special[u]||{

},u=(e?s.delegateType:s.bindType)||u,s=j.event.special[u]||{

},q=j.extend({
type:u,origType:t,data:g,handler:d,guid:d.guid,selector:e,needsContext:e&&j.expr.match.needsContext.test(e),namespace:n.join(".")
},f),(p=l[u])||(p=l[u]=[],p.delegateCount=0,s.setup&&!1!==s.setup.call(b,g,n,m)||b.addEventListener&&b.addEventListener(u,m)),s.add&&(s.add.call(b,
q),q.handler.guid||(q.handler.guid=d.guid)),e?p.splice(p.delegateCount++,0,q):p.push(q),j.event.global[u]=!0)
}
},remove:function(b,c,d,g,e){
var f,m,n,l,r,q,s,p,u,t,y,B=C.hasData(b)&&C.get(b);
if(B&&(l=B.events)){
c=(c||"").match(S)||[""];
for(r=c.length;
r--;
)if(n=mc.exec(c[r])||[],u=y=n[1],t=(n[2]||"").split(".").sort(),u){
s=j.event.special[u]||{

};
u=(g?s.delegateType:s.bindType)||u;
p=l[u]||[];
n=n[2]&&RegExp("(^|\\.)"+t.join("\\.(?:.*\\.|)")+"(\\.|$)");
for(m=f=p.length;
f--;
)q=p[f],!e&&y!==q.origType||
d&&d.guid!==q.guid||n&&!n.test(q.namespace)||g&&g!==q.selector&&("**"!==g||!q.selector)||(p.splice(f,1),q.selector&&p.delegateCount--,s.remove&&s.remove.call(b,q));
m&&!p.length&&(s.teardown&&!1!==s.teardown.call(b,t,B.handle)||j.removeEvent(b,u,B.handle),delete l[u])
}else for(u in l)j.event.remove(b,u+c[r],d,g,!0);
j.isEmptyObject(l)&&C.remove(b,"handle events")
}
},dispatch:function(b){
var c=j.event.fix(b),d,g,e,f,m,n,l=Array(arguments.length);
g=(C.get(this,"events")||{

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
Da()&&this.focus)return this.focus(),!1
},delegateType:"focusin"
},blur:{
trigger:function(){
if(this===Da()&&this.blur)return this.blur(),!1
},delegateType:"focusout"
},click:{
trigger:function(){
if("checkbox"===this.type&&this.click&&e(this,"input"))return this.click(),!1
},_default:function(b){
return e(b.target,"a")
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
return this instanceof j.Event?(b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||void 0===b.defaultPrevented&&!1===b.returnValue?ea:E,this.target=b.target&&3===b.target.nodeType?b.target.parentNode:b.target,this.currentTarget=b.currentTarget,this.relatedTarget=b.relatedTarget):this.type=b,c&&j.extend(this,c),this.timeStamp=b&&b.timeStamp||j.now(),void(this[j.expando]=!0)):new j.Event(b,c)
};
j.Event.prototype={
constructor:j.Event,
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

j.each({
altKey:!0,bubbles:!0,cancelable:!0,changedTouches:!0,ctrlKey:!0,detail:!0,eventPhase:!0,metaKey:!0,pageX:!0,pageY:!0,shiftKey:!0,view:!0,"char":!0,charCode:!0,key:!0,keyCode:!0,button:!0,buttons:!0,clientX:!0,clientY:!0,offsetX:!0,offsetY:!0,pointerId:!0,pointerType:!0,screenX:!0,screenY:!0,targetTouches:!0,toElement:!0,touches:!0,which:function(b){
var c=b.button;
return null==b.which&&md.test(b.type)?null!=b.charCode?b.charCode:b.keyCode:!b.which&&void 0!==c&&nd.test(b.type)?1&c?1:2&c?3:4&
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
return ta(this,b,c,d,g)
},one:function(b,c,d,g){
return ta(this,b,c,d,g,1)
},off:function(b,c,d){
var g,
e;
if(b&&b.preventDefault&&b.handleObj)return g=b.handleObj,j(b.delegateTarget).off(g.namespace?g.origType+"."+g.namespace:g.origType,g.selector,g.handler),this;
if("object"==typeof b){
for(e in b)this.off(e,c,b[e]);
return this
}return!1!==c&&"function"!=typeof c||(d=c,c=void 0),!1===d&&(d=E),this.each(function(){
j.event.remove(this,b,d,c)
})
}
});
var od=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,pd=/<script|<style|<link/i,Jc=/checked\s*(?:[^=]|=\s*.checked.)/i,
Ic=/^true\/(.*)/,Lc=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
j.extend({
htmlPrefilter:function(b){
return b.replace(od,"<$1></$2>")
},clone:function(b,c,d){
var g,e,f,m,n=b.cloneNode(!0),l=j.contains(b.ownerDocument,b);
if(!H.noCloneChecked&&!(1!==b.nodeType&&11!==b.nodeType||j.isXMLDoc(b))){
m=y(n);
f=y(b);
g=0;
for(e=f.length;
g<e;
g++){
var r=f[g],q=m[g],s=q.nodeName.toLowerCase();
"input"===s&&lc.test(r.type)?q.checked=r.checked:"input"!==s&&"textarea"!==s||(q.defaultValue=r.defaultValue)
}
}if(c)if(d){
f=
f||y(b);
m=m||y(n);
g=0;
for(e=f.length;
g<e;
g++)Eb(f[g],m[g])
}else Eb(b,n);
return m=y(n,"script"),0<m.length&&L(m,!l&&y(b,"script")),n
},cleanData:function(b){
for(var c,d,g,e=j.event.special,f=0;
void 0!==(d=b[f]);
f++)if($a(d)){
if(c=d[C.expando]){
if(c.events)for(g in c.events)e[g]?j.event.remove(d,g):j.removeEvent(d,g,c.handle);
d[C.expando]=void 0
}d[O.expando]&&(d[O.expando]=void 0)
}
}
});
j.fn.extend({
detach:function(b){
return Gb(this,b,!0)
},remove:function(b){
return Gb(this,b)
},text:function(b){
return da(this,
function(b){
return void 0===b?j.text(this):this.empty().each(function(){
1!==this.nodeType&&11!==this.nodeType&&9!==this.nodeType||(this.textContent=b)
})
},null,b,arguments.length)
},append:function(){
return ua(this,arguments,function(b){
(1===this.nodeType||11===this.nodeType||9===this.nodeType)&&Db(this,b).appendChild(b)
})
},prepend:function(){
return ua(this,arguments,function(b){
if(1===this.nodeType||11===this.nodeType||9===this.nodeType){
var c=Db(this,b);
c.insertBefore(b,c.firstChild)
}
})
},before:function(){
return ua(this,
arguments,function(b){
this.parentNode&&this.parentNode.insertBefore(b,this)
})
},after:function(){
return ua(this,arguments,function(b){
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
return da(this,function(b){
var c=this[0]||{

},d=0,g=this.length;

if(void 0===b&&1===c.nodeType)return c.innerHTML;
if("string"==typeof b&&!pd.test(b)&&!R[(Bb.exec(b)||["",""])[1].toLowerCase()]){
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
return ua(this,arguments,function(c){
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
f++)b=f===e?this:this.clone(!0),j(g[f])[c](b),lb.apply(d,b.get());
return this.pushStack(d)
}
});
var Hb=/^margin/,gb=RegExp("^("+jc+")(?!px)[a-z%]+$","i"),Ma=function(c){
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
nc="1%"!==c.top;
oc="2px"===c.marginLeft;
pc="4px"===c.width;
Y.style.marginRight="50%";
qc="4px"===c.marginRight;
cb.removeChild(db);
Y=null
}
},nc,pc,qc,oc,db=A.createElement("div"),Y=A.createElement("div");
Y.style&&(Y.style.backgroundClip="content-box",Y.cloneNode(!0).style.backgroundClip="",H.clearCloneStyle="content-box"===Y.style.backgroundClip,db.style.cssText="border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute",
db.appendChild(Y),j.extend(H,{
pixelPosition:function(){
return eb(),nc
},boxSizingReliable:function(){
return eb(),pc
},pixelMarginRight:function(){
return eb(),qc
},reliableMarginLeft:function(){
return eb(),oc
}
}));
!0;
var qd=/^(none|table(?!-c[ea]).+)/,rc=/^--/,rd={
position:"absolute",visibility:"hidden",display:"block"
},sc={
letterSpacing:"0",fontWeight:"400"
},Lb=["Webkit","Moz","ms"],Kb=A.createElement("div").style;
j.extend({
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
},style:function(b,c,d,g){
if(b&&3!==b.nodeType&&8!==b.nodeType&&b.style){
var e,f,m,n=j.camelCase(c),l=rc.test(c),r=b.style;
return l||(c=Jb(n)),m=j.cssHooks[c]||j.cssHooks[n],void 0===d?m&&"get"in m&&void 0!==(e=m.get(b,!1,g))?e:r[c]:(f=typeof d,"string"===f&&(e=Ca.exec(d))&&e[1]&&
(d=u(b,c,e),f="number"),null!=d&&d===d&&("number"===f&&(d+=e&&e[3]||(j.cssNumber[n]?"":"px")),H.clearCloneStyle||""!==d||0!==c.indexOf("background")||(r[c]="inherit"),m&&"set"in m&&void 0===(d=m.set(b,d,g))||(l?r.setProperty(c,d):r[c]=d)),void 0)
}
},css:function(b,c,d,g){
var e,f,m,n=j.camelCase(c);
return rc.test(c)||(c=Jb(n)),m=j.cssHooks[c]||j.cssHooks[n],m&&"get"in m&&(e=m.get(b,!0,d)),void 0===e&&(e=Ea(b,c,g)),"normal"===e&&c in sc&&(e=sc[c]),""===d||d?(f=parseFloat(e),!0===d||isFinite(f)?f||0:
e):e
}
});
j.each(["height","width"],function(b,c){
j.cssHooks[c]={
get:function(b,d,g){
if(d)return!qd.test(j.css(b,"display"))||b.getClientRects().length&&b.getBoundingClientRect().width?Ob(b,c,g):kc(b,rd,function(){
return Ob(b,c,g)
})
},set:function(b,d,g){
var e,f=g&&Ma(b);
g=g&&Nb(b,c,g,"border-box"===j.css(b,"boxSizing",!1,f),f);
return g&&(e=Ca.exec(d))&&"px"!==(e[3]||"px")&&(b.style[c]=d,d=j.css(b,c)),Mb(b,d,g)
}
}
});
j.cssHooks.marginLeft=Ib(H.reliableMarginLeft,function(b,c){
if(c)return(parseFloat(Ea(b,
"marginLeft"))||b.getBoundingClientRect().left-kc(b,{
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
g++)e[b+ja[g]+c]=d[g]||d[g-2]||d[0];
return e
}
};
Hb.test(b)||(j.cssHooks[b+c].set=Mb)
});
j.fn.extend({
css:function(b,c){
return da(this,function(b,c,d){
var g,e={

},f=0;
if(Array.isArray(c)){
d=Ma(b);
for(g=c.length;
f<g;
f++)e[c[f]]=
j.css(b,c[f],!1,d);
return e
}return void 0!==d?j.style(b,c,d):j.css(b,c)
},b,c,1<arguments.length)
}
});
j.Tween=P;
P.prototype={
constructor:P,init:function(b,c,d,g,e,f){
this.elem=b;
this.prop=d;
this.easing=e||j.easing._default;
this.options=c;
this.start=this.now=this.cur();
this.end=g;
this.unit=f||(j.cssNumber[d]?"":"px")
},cur:function(){
var b=P.propHooks[this.prop];
return b&&b.get?b.get(this):P.propHooks._default.get(this)
},run:function(b){
var c,d=P.propHooks[this.prop];
return this.options.duration?this.pos=
c=j.easing[this.easing](b,this.options.duration*b,0,1,this.options.duration):this.pos=c=b,this.now=(this.end-this.start)*c+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),d&&d.set?d.set(this):P.propHooks._default.set(this),this
}
};
P.prototype.init.prototype=P.prototype;
P.propHooks={
_default:{
get:function(b){
var c;
return 1!==b.elem.nodeType||null!=b.elem[b.prop]&&null==b.elem.style[b.prop]?b.elem[b.prop]:(c=j.css(b.elem,b.prop,""),c&&"auto"!==c?c:0)
},set:function(b){
j.fx.step[b.prop]?
j.fx.step[b.prop](b):1!==b.elem.nodeType||null==b.elem.style[j.cssProps[b.prop]]&&!j.cssHooks[b.prop]?b.elem[b.prop]=b.now:j.style(b.elem,b.prop,b.now+b.unit)
}
}
};
P.propHooks.scrollTop=P.propHooks.scrollLeft={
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
j.fx=P.prototype.init;
j.fx.step={

};
var va,Na,sd=/^(?:toggle|show|hide)$/,td=/queueHooks$/;
j.Animation=j.extend(W,
{
tweeners:{
"*":[function(b,c){
var d=this.createTween(b,c);
return u(d.elem,b,Ca.exec(c),d),d
}]
},tweener:function(b,c){
j.isFunction(b)?(c=b,b=["*"]):b=b.match(S);
for(var d,g=0,e=b.length;
g<e;
g++)d=b[g],W.tweeners[d]=W.tweeners[d]||[],W.tweeners[d].unshift(c)
},prefilters:[function(b,c,d){
var g,e,f,m,n,l,r,q,s="width"in c||"height"in c,p=this,u={

},y=b.style,B=b.nodeType&&La(b),A=C.get(b,"fxshow");
d.queue||(m=j._queueHooks(b,"fx"),null==m.unqueued&&(m.unqueued=0,n=m.empty.fire,m.empty.fire=function(){
m.unqueued||
n()
}),m.unqueued++,p.always(function(){
p.always(function(){
m.unqueued--;
j.queue(b,"fx").length||m.empty.fire()
})
}));
for(g in c)if(e=c[g],sd.test(e)){
if(delete c[g],f=f||"toggle"===e,e===(B?"hide":"show")){
if("show"!==e||!A||void 0===A[g])continue;
B=!0
}u[g]=A&&A[g]||j.style(b,g)
}if(l=!j.isEmptyObject(c),l||!j.isEmptyObject(u))for(g in s&&1===b.nodeType&&(d.overflow=[y.overflow,y.overflowX,y.overflowY],r=A&&A.display,null==r&&(r=C.get(b,"display")),q=j.css(b,"display"),"none"===q&&(r?q=r:(t([b],!0),
r=b.style.display||r,q=j.css(b,"display"),t([b]))),("inline"===q||"inline-block"===q&&null!=r)&&"none"===j.css(b,"float")&&(l||(p.done(function(){
y.display=r
}),null==r&&(q=y.display,r="none"===q?"":q)),y.display="inline-block")),d.overflow&&(y.overflow="hidden",p.always(function(){
y.overflow=d.overflow[0];
y.overflowX=d.overflow[1];
y.overflowY=d.overflow[2]
})),l=!1,u)l||(A?"hidden"in A&&(B=A.hidden):A=C.access(b,"fxshow",{
display:r
}),f&&(A.hidden=!B),B&&t([b],!0),p.done(function(){
B||t([b]);
C.remove(b,
"fxshow");
for(g in u)j.style(b,g,u[g])
})),l=Qb(B?A[g]:0,g,p),g in A||(A[g]=l.start,B&&(l.end=l.start,l.start=0))
}],prefilter:function(b,c){
c?W.prefilters.unshift(b):W.prefilters.push(b)
}
});
j.speed=function(b,c,d){
var g=b&&"object"==typeof b?j.extend({

},b):{
complete:d||!d&&c||j.isFunction(b)&&b,duration:b,easing:d&&c||c&&!j.isFunction(c)&&c
};
return j.fx.off?g.duration=0:"number"!=typeof g.duration&&(g.duration in j.fx.speeds?g.duration=j.fx.speeds[g.duration]:g.duration=j.fx.speeds._default),null!=
g.queue&&!0!==g.queue||(g.queue="fx"),g.old=g.complete,g.complete=function(){
j.isFunction(g.old)&&g.old.call(this);
g.queue&&j.dequeue(this,g.queue)
},g
};
j.fn.extend({
fadeTo:function(b,c,d,g){
return this.filter(La).css("opacity",0).show().end().animate({
opacity:c
},b,d,g)
},animate:function(b,c,d,g){
var e=j.isEmptyObject(b),f=j.speed(c,d,g);
c=function(){
var c=W(this,j.extend({

},b),f);
(e||C.get(this,"finish"))&&c.stop(!0)
};
return c.finish=c,e||!1===f.queue?this.each(c):this.queue(f.queue,c)
},stop:function(b,
c,d){
var g=function(b){
var c=b.stop;
delete b.stop;
c(d)
};
return"string"!=typeof b&&(d=c,c=b,b=void 0),c&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,e=null!=b&&b+"queueHooks",f=j.timers,m=C.get(this);
if(e)m[e]&&m[e].stop&&g(m[e]);
else for(e in m)m[e]&&m[e].stop&&td.test(e)&&g(m[e]);
for(e=f.length;
e--;
)f[e].elem!==this||null!=b&&f[e].queue!==b||(f[e].anim.stop(d),c=!1,f.splice(e,1));
!c&&d||j.dequeue(this,b)
})
},finish:function(b){
return!1!==b&&(b=b||"fx"),this.each(function(){
var c,
d=C.get(this),g=d[b+"queue"];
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
return null==b||"boolean"==typeof b?d.apply(this,arguments):this.animate(Oa(c,!0),b,g,e)
}
});
j.each({
slideDown:Oa("show"),
slideUp:Oa("hide"),slideToggle:Oa("toggle"),fadeIn:{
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
for(va=j.now();
c<d.length;
c++)b=d[c],b()||d[c]!==b||d.splice(c--,1);
d.length||j.fx.stop();
va=void 0
};
j.fx.timer=function(b){
j.timers.push(b);
j.fx.start()
};
j.fx.interval=13;
j.fx.start=function(){
Na||(Na=!0,hb())
};
j.fx.stop=function(){
Na=null
};
j.fx.speeds=
{
slow:600,fast:200,_default:400
};
j.fn.delay=function(c,d){
return c=j.fx?j.fx.speeds[c]||c:c,d=d||"fx",this.queue(d,function(d,g){
var e=b.setTimeout(d,c);
g.stop=function(){
b.clearTimeout(e)
}
})
};
var za=A.createElement("input"),ud=A.createElement("select").appendChild(A.createElement("option"));
za.type="checkbox";
H.checkOn=""!==za.value;
H.optSelected=ud.selected;
za=A.createElement("input");
za.value="t";
za.type="radio";
H.radioValue="t"===za.value;
var tc,Ia=j.expr.attrHandle;
j.fn.extend({
attr:function(b,
c){
return da(this,j.attr,b,c,1<arguments.length)
},removeAttr:function(b){
return this.each(function(){
j.removeAttr(this,b)
})
}
});
j.extend({
attr:function(b,c,d){
var g,e,f=b.nodeType;
if(3!==f&&8!==f&&2!==f)return"undefined"==typeof b.getAttribute?j.prop(b,c,d):(1===f&&j.isXMLDoc(b)||(e=j.attrHooks[c.toLowerCase()]||(j.expr.match.bool.test(c)?tc:void 0)),void 0!==d?null===d?void j.removeAttr(b,c):e&&"set"in e&&void 0!==(g=e.set(b,d,c))?g:(b.setAttribute(c,d+""),d):e&&"get"in e&&null!==(g=e.get(b,c))?g:
(g=j.find.attr(b,c),null==g?void 0:g))
},attrHooks:{
type:{
set:function(b,c){
if(!H.radioValue&&"radio"===c&&e(b,"input")){
var d=b.value;
return b.setAttribute("type",c),d&&(b.value=d),c
}
}
}
},removeAttr:function(b,c){
var d,g=0,e=c&&c.match(S);
if(e&&1===b.nodeType)for(;
d=e[g++];
)b.removeAttribute(d)
}
});
tc={
set:function(b,c,d){
return!1===c?j.removeAttr(b,d):b.setAttribute(d,d),d
}
};
j.each(j.expr.match.bool.source.match(/\w+/g),function(b,c){
var d=Ia[c]||j.find.attr;
Ia[c]=function(b,c,g){
var e,f,j=c.toLowerCase();

return g||(f=Ia[j],Ia[j]=e,e=null!=d(b,c,g)?j:null,Ia[j]=f),e
}
});
var vd=/^(?:input|select|textarea|button)$/i,wd=/^(?:a|area)$/i;
j.fn.extend({
prop:function(b,c){
return da(this,j.prop,b,c,1<arguments.length)
},removeProp:function(b){
return this.each(function(){
delete this[j.propFix[b]||b]
})
}
});
j.extend({
prop:function(b,c,d){
var g,e,f=b.nodeType;
if(3!==f&&8!==f&&2!==f)return 1===f&&j.isXMLDoc(b)||(c=j.propFix[c]||c,e=j.propHooks[c]),void 0!==d?e&&"set"in e&&void 0!==(g=e.set(b,d,c))?g:b[c]=d:e&&"get"in
e&&null!==(g=e.get(b,c))?g:b[c]
},propHooks:{
tabIndex:{
get:function(b){
var c=j.find.attr(b,"tabindex");
return c?parseInt(c,10):vd.test(b.nodeName)||wd.test(b.nodeName)&&b.href?0:-1
}
}
},propFix:{
"for":"htmlFor","class":"className"
}
});
H.optSelected||(j.propHooks.selected={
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
j(this).addClass(b.call(this,c,la(this)))
});
if("string"==typeof b&&b)for(c=b.match(S)||[];
d=this[n++];
)if(e=la(d),g=1===d.nodeType&&" "+ka(e)+" "){
for(m=0;
f=c[m++];
)0>g.indexOf(" "+f+" ")&&(g+=f+" ");
g=ka(g);
e!==g&&d.setAttribute("class",g)
}return this
},removeClass:function(b){
var c,d,g,e,f,m,n=0;
if(j.isFunction(b))return this.each(function(c){
j(this).removeClass(b.call(this,
c,la(this)))
});
if(!arguments.length)return this.attr("class","");
if("string"==typeof b&&b)for(c=b.match(S)||[];
d=this[n++];
)if(e=la(d),g=1===d.nodeType&&" "+ka(e)+" "){
for(m=0;
f=c[m++];
)for(;
-1<g.indexOf(" "+f+" ");
)g=g.replace(" "+f+" "," ");
g=ka(g);
e!==g&&d.setAttribute("class",g)
}return this
},toggleClass:function(b,c){
var d=typeof b;
return"boolean"==typeof c&&"string"===d?c?this.addClass(b):this.removeClass(b):j.isFunction(b)?this.each(function(d){
j(this).toggleClass(b.call(this,d,la(this),c),
c)
}):this.each(function(){
var c,g,e,f;
if("string"===d){
g=0;
e=j(this);
for(f=b.match(S)||[];
c=f[g++];
)e.hasClass(c)?e.removeClass(c):e.addClass(c)
}else void 0!==b&&"boolean"!==d||(c=la(this),c&&C.set(this,"__className__",c),this.setAttribute&&this.setAttribute("class",c||!1===b?"":C.get(this,"__className__")||""))
})
},hasClass:function(b){
var c,d=0;
for(b=" "+b+" ";
c=this[d++];
)if(1===c.nodeType&&-1<(" "+ka(la(c))+" ").indexOf(b))return!0;
return!1
}
});
var xd=/\r/g;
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
"string"==typeof d?d.replace(xd,""):null==d?"":d)
}
});
j.extend({
valHooks:{
option:{
get:function(b){
var c=j.find.attr(b,"value");
return null!=c?c:ka(j.text(b))
}
},select:{
get:function(b){
var c,d,g=b.options,f=b.selectedIndex,m="select-one"===b.type,n=m?null:[],l=m?f+1:g.length;
for(d=0>f?l:m?f:0;
d<l;
d++)if(c=g[d],(c.selected||d===f)&&!c.disabled&&(!c.parentNode.disabled||!e(c.parentNode,"optgroup"))){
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
H.checkOn||(j.valHooks[this].get=function(b){
return null===b.getAttribute("value")?"on":b.value
})
});
var uc=/^(?:focusinfocus|focusoutblur)$/;
j.extend(j.event,{
trigger:function(c,d,g,e){
var f,m,n,l,r,q,s,p=[g||A],u=Qa.call(c,"type")?c.type:
c;
f=Qa.call(c,"namespace")?c.namespace.split("."):[];
if(m=n=g=g||A,3!==g.nodeType&&8!==g.nodeType&&!uc.test(u+j.event.triggered)&&(-1<u.indexOf(".")&&(f=u.split("."),u=f.shift(),f.sort()),r=0>u.indexOf(":")&&"on"+u,c=c[j.expando]?c:new j.Event(u,"object"==typeof c&&c),c.isTrigger=e?2:3,c.namespace=f.join("."),c.rnamespace=c.namespace?RegExp("(^|\\.)"+f.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,c.result=void 0,c.target||(c.target=g),d=null==d?[c]:j.makeArray(d,[c]),s=j.event.special[u]||{

},e||!s.trigger||
!1!==s.trigger.apply(g,d))){
if(!e&&!s.noBubble&&!j.isWindow(g)){
l=s.delegateType||u;
for(uc.test(l+u)||(m=m.parentNode);
m;
m=m.parentNode)p.push(m),n=m;
n===(g.ownerDocument||A)&&p.push(n.defaultView||n.parentWindow||b)
}for(f=0;
(m=p[f++])&&!c.isPropagationStopped();
)c.type=1<f?l:s.bindType||u,(q=(C.get(m,"events")||{

})[c.type]&&C.get(m,"handle"))&&q.apply(m,d),(q=r&&m[r])&&q.apply&&$a(m)&&(c.result=q.apply(m,d),!1===c.result&&c.preventDefault());
return c.type=u,e||c.isDefaultPrevented()||s._default&&
!1!==s._default.apply(p.pop(),d)||!$a(g)||r&&j.isFunction(g[u])&&!j.isWindow(g)&&(n=g[r],n&&(g[r]=null),j.event.triggered=u,g[u](),j.event.triggered=void 0,n&&(g[r]=n)),c.result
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
H.focusin="onfocusin"in b;
H.focusin||j.each({
focus:"focusin",blur:"focusout"
},function(b,c){
var d=function(b){
j.event.simulate(c,b.target,j.event.fix(b))
};
j.event.special[c]={
setup:function(){
var g=this.ownerDocument||this,e=C.access(g,c);
e||g.addEventListener(b,d,!0);
C.access(g,c,(e||0)+1)
},teardown:function(){
var g=this.ownerDocument||
this,e=C.access(g,c)-1;
e?C.access(g,c,e):(g.removeEventListener(b,d,!0),C.remove(g,c))
}
}
});
var Ja=b.location,vc=j.now(),xb=/\?/;
j.parseXML=function(c){
var d;
if(!c||"string"!=typeof c)return null;
try{
d=(new b.DOMParser).parseFromString(c,"text/xml")
}catch(g){
d=void 0
}return d&&!d.getElementsByTagName("parsererror").length||j.error("Invalid XML: "+c),d
};
var Mc=/\[\]$/,wc=/\r?\n/g,yd=/^(?:submit|button|image|reset|file)$/i,zd=/^(?:input|select|textarea|keygen)/i;
j.param=function(b,c){
var d,g=[],e=function(b,
c){
var d=j.isFunction(c)?c():c;
g[g.length]=encodeURIComponent(b)+"="+encodeURIComponent(null==d?"":d)
};
if(Array.isArray(b)||b.jquery&&!j.isPlainObject(b))j.each(b,function(){
e(this.name,this.value)
});
else for(d in b)ib(d,b[d],c,e);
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
zd.test(this.nodeName)&&!yd.test(b)&&(this.checked||!lc.test(b))
}).map(function(b,c){
var d=j(this).val();
return null==d?null:Array.isArray(d)?j.map(d,function(b){
return{
name:c.name,value:b.replace(wc,"\r\n")
}
}):{
name:c.name,value:d.replace(wc,"\r\n")
}
}).get()
}
});
var Ad=/%20/g,Bd=/#.*$/,Cd=/([?&])_=[^&]*/,Dd=/^(.*?):[ \t]*([^\r\n]*)$/gm,Ed=/^(?:GET|HEAD)$/,Fd=/^\/\//,xc={

},jb={

},yc="*/".concat("*"),yb=A.createElement("a");
yb.href=Ja.href;
j.extend({
active:0,lastModified:{

},etag:{

},ajaxSettings:{
url:Ja.href,
type:"GET",isLocal:/^(?:about|app|app-storage|.+-extension|file|res|widget):$/.test(Ja.protocol),global:!0,processData:!0,async:!0,contentType:"application/x-www-form-urlencoded;
 charset=UTF-8",accepts:{
"*":yc,text:"text/plain",html:"text/html",xml:"application/xml, text/xml",json:"application/json, text/javascript"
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
return c?kb(kb(b,j.ajaxSettings),c):kb(j.ajaxSettings,b)
},ajaxPrefilter:Rb(xc),ajaxTransport:Rb(jb),ajax:function(c,d){
function g(c,d,n,r){
var p,u,x,z,M=d;
if(!q){
q=!0;
l&&b.clearTimeout(l);
e=void 0;
m=r||"";
I.readyState=0<c?4:0;
r=200<=c&&300>c||304===c;
if(n){
x=t;
for(var sa=I,A,E,F,D,K=x.contents,H=x.dataTypes;
"*"===H[0];
)H.shift(),void 0===A&&(A=x.mimeType||sa.getResponseHeader("Content-Type"));
if(A)for(E in K)if(K[E]&&
K[E].test(A)){
H.unshift(E);
break
}if(H[0]in n)F=H[0];
else{
for(E in n){
if(!H[0]||x.converters[E+" "+H[0]]){
F=E;
break
}D||(D=E)
}F=F||D
}x=n=F?(F!==H[0]&&H.unshift(F),n[F]):void 0
}var J;
a:{
n=t;
A=x;
E=I;
F=r;
var Q,N,O;
x={

};
sa=n.dataTypes.slice();
if(sa[1])for(Q in n.converters)x[Q.toLowerCase()]=n.converters[Q];
for(D=sa.shift();
D;
)if(n.responseFields[D]&&(E[n.responseFields[D]]=A),!O&&F&&n.dataFilter&&(A=n.dataFilter(A,n.dataType)),O=D,D=sa.shift())if("*"===D)D=O;
else if("*"!==O&&O!==D){
if(Q=x[O+" "+D]||x["* "+
D],!Q)for(J in x)if(N=J.split(" "),N[1]===D&&(Q=x[O+" "+N[0]]||x["* "+N[0]])){
!0===Q?Q=x[J]:!0!==x[J]&&(D=N[0],sa.unshift(N[1]));
break
}if(!0!==Q)if(Q&&n["throws"])A=Q(A);
else try{
A=Q(A)
}catch(P){
J={
state:"parsererror",error:Q?P:"No conversion from "+O+" to "+D
};
break a
}
}J={
state:"success",data:A
}
}x=J;
r?(t.ifModified&&(z=I.getResponseHeader("Last-Modified"),z&&(j.lastModified[f]=z),z=I.getResponseHeader("etag"),z&&(j.etag[f]=z)),204===c||"HEAD"===t.type?M="nocontent":304===c?M="notmodified":(M=x.state,
p=x.data,u=x.error,r=!u)):(u=M,!c&&M||(M="error",0>c&&(c=0)));
I.status=c;
I.statusText=(d||M)+"";
r?C.resolveWith(y,[p,M,I]):C.rejectWith(y,[I,M,u]);
I.statusCode(G);
G=void 0;
s&&B.trigger(r?"ajaxSuccess":"ajaxError",[I,t,r?p:u]);
L.fireWith(y,[I,M]);
s&&(B.trigger("ajaxComplete",[I,t]),--j.active||j.event.trigger("ajaxStop"))
}
}"object"==typeof c&&(d=c,c=void 0);
d=d||{

};
var e,f,m,n,l,r,q,s,p,u,t=j.ajaxSetup({

},d),y=t.context||t,B=t.context&&(y.nodeType||y.jquery)?j(y):j.event,C=j.Deferred(),L=j.Callbacks("once memory"),
G=t.statusCode||{

},E={

},F={

},D="canceled",I={
readyState:0,getResponseHeader:function(b){
var c;
if(q){
if(!n)for(n={

};
c=Dd.exec(m);
)n[c[1].toLowerCase()]=c[2];
c=n[b.toLowerCase()]
}return null==c?null:c
},getAllResponseHeaders:function(){
return q?m:null
},setRequestHeader:function(b,c){
return null==q&&(b=F[b.toLowerCase()]=F[b.toLowerCase()]||b,E[b]=c),this
},overrideMimeType:function(b){
return null==q&&(t.mimeType=b),this
},statusCode:function(b){
var c;
if(b)if(q)I.always(b[I.status]);
else for(c in b)G[c]=
[G[c],b[c]];
return this
},abort:function(b){
b=b||D;
return e&&e.abort(b),g(0,b),this
}
};
if(C.promise(I),t.url=((c||t.url||Ja.href)+"").replace(Fd,Ja.protocol+"//"),t.type=d.method||d.type||t.method||t.type,t.dataTypes=(t.dataType||"*").toLowerCase().match(S)||[""],null==t.crossDomain){
r=A.createElement("a");
try{
r.href=t.url,r.href=r.href,t.crossDomain=yb.protocol+"//"+yb.host!=r.protocol+"//"+r.host
}catch(H){
t.crossDomain=!0
}
}if(t.data&&t.processData&&"string"!=typeof t.data&&(t.data=j.param(t.data,
t.traditional)),Sb(xc,t,d,I),q)return I;
(s=j.event&&t.global)&&0===j.active++&&j.event.trigger("ajaxStart");
t.type=t.type.toUpperCase();
t.hasContent=!Ed.test(t.type);
f=t.url.replace(Bd,"");
t.hasContent?t.data&&t.processData&&0===(t.contentType||"").indexOf("application/x-www-form-urlencoded")&&(t.data=t.data.replace(Ad,"+")):(u=t.url.slice(f.length),t.data&&(f+=(xb.test(f)?"&":"?")+t.data,delete t.data),!1===t.cache&&(f=f.replace(Cd,"$1"),u=(xb.test(f)?"&":"?")+"_="+vc++ +u),t.url=f+u);
t.ifModified&&
(j.lastModified[f]&&I.setRequestHeader("If-Modified-Since",j.lastModified[f]),j.etag[f]&&I.setRequestHeader("If-None-Match",j.etag[f]));
(t.data&&t.hasContent&&!1!==t.contentType||d.contentType)&&I.setRequestHeader("Content-Type",t.contentType);
I.setRequestHeader("Accept",t.dataTypes[0]&&t.accepts[t.dataTypes[0]]?t.accepts[t.dataTypes[0]]+("*"!==t.dataTypes[0]?", "+yc+";
 q=0.01":""):t.accepts["*"]);
for(p in t.headers)I.setRequestHeader(p,t.headers[p]);
if(t.beforeSend&&(!1===t.beforeSend.call(y,I,t)||
q))return I.abort();
if(D="abort",L.add(t.complete),I.done(t.success),I.fail(t.error),e=Sb(jb,t,d,I)){
if(I.readyState=1,s&&B.trigger("ajaxSend",[I,t]),q)return I;
t.async&&0<t.timeout&&(l=b.setTimeout(function(){
I.abort("timeout")
},t.timeout));
try{
q=!1,e.send(E,g)
}catch(K){
if(q)throw K;
g(-1,K)
}
}else g(-1,"No Transport");
return I
},getJSON:function(b,c,d){
return j.get(b,c,d,"json")
},getScript:function(b,c){
return j.get(b,void 0,c,"script")
}
});
j.each(["get","post"],function(b,c){
j[c]=function(b,d,g,e){
return j.isFunction(d)&&
(e=e||g,g=d,d=void 0),j.ajax(j.extend({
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
}).append(this)),
this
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
j.expr.pseudos.visible=
function(b){
return!(!b.offsetWidth&&!b.offsetHeight&&!b.getClientRects().length)
};
j.ajaxSettings.xhr=function(){
try{
return new b.XMLHttpRequest
}catch(c){

}
};
var Gd={
"0":200,1223:204
},Ka=j.ajaxSettings.xhr();
H.cors=!!Ka&&"withCredentials"in Ka;
H.ajax=Ka=!!Ka;
j.ajaxTransport(function(c){
var d,g;
if(H.cors||Ka&&!c.crossDomain)return{
send:function(e,f){
var m,j=c.xhr();
if(j.open(c.type,c.url,c.async,c.username,c.password),c.xhrFields)for(m in c.xhrFields)j[m]=c.xhrFields[m];
c.mimeType&&j.overrideMimeType&&
j.overrideMimeType(c.mimeType);
c.crossDomain||e["X-Requested-With"]||(e["X-Requested-With"]="XMLHttpRequest");
for(m in e)j.setRequestHeader(m,e[m]);
d=function(b){
return function(){
d&&(d=g=j.onload=j.onerror=j.onabort=j.onreadystatechange=null,"abort"===b?j.abort():"error"===b?"number"!=typeof j.status?f(0,"error"):f(j.status,j.statusText):f(Gd[j.status]||j.status,j.statusText,"text"!==(j.responseType||"text")||"string"!=typeof j.responseText?{
binary:j.response
}:{
text:j.responseText
},j.getAllResponseHeaders()))
}
};

j.onload=d();
g=j.onerror=d("error");
void 0!==j.onabort?j.onabort=g:j.onreadystatechange=function(){
4===j.readyState&&b.setTimeout(function(){
d&&g()
})
};
d=d("abort");
try{
j.send(c.hasContent&&c.data||null)
}catch(n){
if(d)throw n;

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
},converters:{
"text script":function(b){
return j.globalEval(b),
b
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
A.head.appendChild(c[0])
},abort:function(){
d&&d()
}
}
}
});
var zc=[],zb=/(=)\?(?=&|$)|\?\?/;
j.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var b=zc.pop()||j.expando+
"_"+vc++;
return this[b]=!0,b
}
});
j.ajaxPrefilter("json jsonp",function(c,d,g){
var e,f,m,n=!1!==c.jsonp&&(zb.test(c.url)?"url":"string"==typeof c.data&&0===(c.contentType||"").indexOf("application/x-www-form-urlencoded")&&zb.test(c.data)&&"data");
if(n||"jsonp"===c.dataTypes[0])return e=c.jsonpCallback=j.isFunction(c.jsonpCallback)?c.jsonpCallback():c.jsonpCallback,n?c[n]=c[n].replace(zb,"$1"+e):!1!==c.jsonp&&(c.url+=(xb.test(c.url)?"&":"?")+c.jsonp+"="+e),c.converters["script json"]=function(){
return m||
j.error(e+" was not called"),m[0]
},c.dataTypes[0]="json",f=b[e],b[e]=function(){
m=arguments
},g.always(function(){
void 0===f?j(b).removeProp(e):b[e]=f;
c[e]&&(c.jsonpCallback=d.jsonpCallback,zc.push(e));
m&&j.isFunction(f)&&f(m[0]);
m=f=void 0
}),"script"
});
var Hd=H,Ac,Bc=A.implementation.createHTMLDocument("").body;
Ac=(Bc.innerHTML="<form></form><form></form>",2===Bc.childNodes.length);
Hd.createHTMLDocument=Ac;
j.parseHTML=function(b,c,d){
if("string"!=typeof b)return[];
"boolean"==typeof c&&(d=c,c=!1);

var g,e,f;
return c||(H.createHTMLDocument?(c=A.implementation.createHTMLDocument(""),g=c.createElement("base"),g.href=A.location.href,c.head.appendChild(g)):c=A),e=hc.exec(b),f=!d&&[],e?[c.createElement(e[1])]:(e=D([b],c,f),f&&f.length&&j(f).remove(),j.merge([],e.childNodes))
};
j.fn.load=function(b,c,d){
var g,e,f,m=this,n=b.indexOf(" ");
return-1<n&&(g=ka(b.slice(n)),b=b.slice(0,n)),j.isFunction(c)?(d=c,c=void 0):c&&"object"==typeof c&&(e="POST"),0<m.length&&j.ajax({
url:b,type:e||"GET",dataType:"html",
data:c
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
setOffset:function(b,c,d){
var g,e,f,m,n,l,r=j.css(b,"position"),q=j(b),
s={

};
"static"===r&&(b.style.position="relative");
n=q.offset();
f=j.css(b,"top");
l=j.css(b,"left");
("absolute"===r||"fixed"===r)&&-1<(f+l).indexOf("auto")?(g=q.position(),m=g.top,e=g.left):(m=parseFloat(f)||0,e=parseFloat(l)||0);
j.isFunction(c)&&(c=c.call(b,d,j.extend({

},n)));
null!=c.top&&(s.top=c.top-n.top+m);
null!=c.left&&(s.left=c.left-n.left+e);
"using"in c?c.using.call(b,s):q.css(s)
}
};
j.fn.extend({
offset:function(b){
if(arguments.length)return void 0===b?this:this.each(function(c){
j.offset.setOffset(this,
b,c)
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
return"fixed"===j.css(d,"position")?c=d.getBoundingClientRect():(b=this.offsetParent(),c=this.offset(),e(b[0],"html")||(g=b.offset()),g={
top:g.top+j.css(b[0],"borderTopWidth",!0),left:g.left+
j.css(b[0],"borderLeftWidth",!0)
}),{
top:c.top-g.top-j.css(d,"marginTop",!0),left:c.left-g.left-j.css(d,"marginLeft",!0)
}
}
},offsetParent:function(){
return this.map(function(){
for(var b=this.offsetParent;
b&&"static"===j.css(b,"position");
)b=b.offsetParent;
return b||cb
})
}
});
j.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,c){
var d="pageYOffset"===c;
j.fn[b]=function(g){
return da(this,function(b,g,e){
var f;
return j.isWindow(b)?f=b:9===b.nodeType&&(f=b.defaultView),void 0===e?f?f[c]:
b[g]:void(f?f.scrollTo(d?f.pageXOffset:e,d?e:f.pageYOffset):b[g]=e)
},b,g,arguments.length)
}
});
j.each(["top","left"],function(b,c){
j.cssHooks[c]=Ib(H.pixelPosition,function(b,d){
if(d)return d=Ea(b,c),gb.test(d)?j(b).position()[c]+"px":d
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
return da(this,function(c,d,e){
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
},undelegate:function(b,c,d){
return 1===arguments.length?
this.off(b,"**"):this.off(c,b||"**",d)
}
});
j.holdReady=function(b){
b?j.readyWait++:j.ready(!0)
};
j.isArray=Array.isArray;
j.parseJSON=JSON.parse;
j.nodeName=e;
"function"==typeof define&&define.amd&&define("jquery",[],function(){
return j
});
var Id=b.jQuery,Jd=b.$;
return j.noConflict=function(c){
return b.$===j&&(b.$=Jd),c&&b.jQuery===j&&(b.jQuery=Id),j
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
var e=function(c){
b.__addToManager(c)
};

this.context.addEventListener("canplaythrough",e,!0);
window.setTimeout(function(){
b.context.removeEventListener("canplaythrough",e,!0);
e("timeout")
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
var c,d=this.settings.flashMediaElement,f,e={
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
e.movie=d+"?x="+(Date.now?Date.now():+new Date);
e.flashvars=b.join("&amp;
");
for(f in e)b=document.createElement("param"),b.setAttribute("name",f),b.setAttribute("value",e[f]),l.appendChild(b);
c.outerHTML=l.outerHTML;
this.context=document.getElementById("jukebox-flashstream-"+this.id)
}else{
c=
document.createElement("embed");
c.id="jukebox-flashstream-"+this.id;
c.setAttribute("type","application/x-shockwave-flash");
c.setAttribute("width","100");
c.setAttribute("height","100");
e.play=!1;
e.loop=!1;
e.src=d+"?x="+(Date.now?Date.now():+new Date);
for(f in e)c.setAttribute(f,e[f]);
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
for(var e in d)if(f>=d[e].start&&f<=
d[e].end){
b=e;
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
d,f,e=0,l=c.length;
e<l;
e++)if(f=c[e].e,c[e].m.length&&"object"===typeof c[e].m)for(var p=0,q=c[e].m.length;
p<q;
p++)if(d=c[e].m[p],""!==b.canPlayType(d)){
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
}catch(g){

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
for(var e in c)d[e]=c[e];
d.autoplay=!1;
e=new jukebox.Player(d,b);
e.isClone=!0;
e.wasReady=!1;
return this.__clones[e.id]=e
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
var f=b[c],e=f.match(/\.([^\.]*)$/)[1];

if(e&&this.codecs[e])return f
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
d.ctx||q();
if("undefined"!==typeof b&&0<=b&&1>=b){
d._volume=b;
if(d._muted)return d;

d.usingWebAudio&&d.masterGain.gain.setValueAtTime(b,c.ctx.currentTime);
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
d.usingWebAudio&&d.masterGain.gain.setValueAtTime(b?0:d._volume,c.ctx.currentTime);
for(var e=0;
e<d._howls.length;
e++)if(!d._howls[e]._webAudio)for(var f=d._howls[e]._getSoundIds(),
l=0;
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
").replace(/^no$/,""),l=b._navigator&&b._navigator.userAgent.match(/OPR\/([0-6].)/g),l=l&&33>parseInt(l[0].split("/")[1],
10);
b._codecs={
mp3:!(l||!f&&!d.canPlayType("audio/mp3;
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
c.ctx||q();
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
"https:"===window.location.protocol&&"http:"===b.slice(0,5)&&(this._html5=
!0,this._webAudio=!1);
new f(this);
if(this._webAudio){
var q=this,u=q._src;
if(e[u])q._duration=e[u].duration,p(q);
else if(/^data:[^;
]+;
base64,/.test(u)){
b=atob(u.split(",")[1]);
d=new Uint8Array(b.length);
for(n=0;
n<b.length;
++n)d[n]=b.charCodeAt(n);
l(d.buffer,q)
}else{
var t=new XMLHttpRequest;
t.open("GET",u,!0);
t.withCredentials=q._xhrWithCredentials;
t.responseType="arraybuffer";
t.onload=function(){
var b=(t.status+"")[0];
"0"!==b&&"2"!==b&&"3"!==b?q._emit("loaderror",null,"Failed loading audio file with status: "+
t.status+"."):l(t.response,q)
};
t.onerror=function(){
q._webAudio&&(q._html5=!0,q._webAudio=!1,q._sounds=[],delete e[u],q.load())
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
for(var l=0,q=0;
q<e._sounds.length;
q++)e._sounds[q]._paused&&
!e._sounds[q]._ended&&(l++,f=e._sounds[q]._id);
1===l?b=null:f=null
}
}var p=f?e._soundById(f):e._inactiveSound();
if(!p)return null;
f&&!b&&(b=p._sprite||"__default");
if("loaded"!==e._state){
p._sprite=b;
p._ended=!1;
var y=p._id;
e._queue.push({
event:"play",action:function(){
e.play(y)
}
});
return y
}if(f&&!p._paused)return d||e._loadQueue("play"),p._id;
e._webAudio&&c._autoResume();
var L=Math.max(0,0<p._seek?p._seek:e._sprite[b][0]/1E3),D=Math.max(0,(e._sprite[b][0]+e._sprite[b][1])/1E3-L),ea=1E3*D/Math.abs(p._rate);

p._paused=!1;
p._ended=!1;
p._sprite=b;
p._seek=L;
p._start=e._sprite[b][0]/1E3;
p._stop=(e._sprite[b][0]+e._sprite[b][1])/1E3;
p._loop=!(!p._loop&&!e._sprite[b][2]);
var E=p._node;
if(e._webAudio)f=function(){
e._refreshBuffer(p);
E.gain.setValueAtTime(p._muted||e._muted?0:p._volume,c.ctx.currentTime);
p._playStart=c.ctx.currentTime;
"undefined"===typeof E.bufferSource.start?p._loop?E.bufferSource.noteGrainOn(0,L,86400):E.bufferSource.noteGrainOn(0,L,D):p._loop?E.bufferSource.start(0,L,86400):E.bufferSource.start(0,
L,D);
Infinity!==ea&&(e._endTimers[p._id]=setTimeout(e._ended.bind(e,p),ea));
d||setTimeout(function(){
e._emit("play",p._id)
},0)
},"running"===c.state?f():(e.once("resume",f),e._clearTimer(p._id));
else{
var Da=function(){
E.currentTime=L;
E.muted=p._muted||e._muted||c._muted||E.muted;
E.volume=p._volume*c.volume();
E.playbackRate=p._rate;
try{
var f=E.play();
if("undefined"!==typeof Promise&&f instanceof Promise){
e._playLock=!0;
var l=function(){
e._playLock=!1;
d||e._emit("play",p._id)
};
f.then(l,l)
}else d||e._emit("play",
p._id);
E.playbackRate=p._rate;
E.paused?e._emit("playerror",p._id,"Playback was unable to start. This is most commonly an issue on mobile devices where playback was not within a user interaction."):"__default"!==b||p._loop?e._endTimers[p._id]=setTimeout(e._ended.bind(e,p),ea):(e._endTimers[p._id]=function(){
e._ended(p);
E.removeEventListener("ended",e._endTimers[p._id],!1)
},E.addEventListener("ended",e._endTimers[p._id],!1))
}catch(r){
e._emit("playerror",p._id,r)
}
},f=window&&window.ejecta||!E.readyState&&
c._navigator.isCocoonJS;
if(3<=E.readyState||f)Da();
else{
var ta=function(){
Da();
E.removeEventListener(c._canPlayEvent,ta,!1)
};
E.addEventListener(c._canPlayEvent,ta,!1);
e._clearTimer(p._id)
}
}return p._id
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
if(l&&!l._paused&&(l._seek=d.seek(e[f]),l._rateSeek=0,l._paused=!0,d._stopFade(e[f]),
l._node))if(d._webAudio){
if(!l._node.bufferSource)continue;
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
}),d;
for(var e=d._getSoundIds(b),f=0;
f<e.length;
f++){
d._clearTimer(e[f]);
var l=
d._soundById(e[f]);
if(l){
l._seek=l._start||0;
l._rateSeek=0;
l._paused=!0;
l._ended=!0;
d._stopFade(e[f]);
if(l._node)if(d._webAudio)l._node.bufferSource&&("undefined"===typeof l._node.bufferSource.stop?l._node.bufferSource.noteOff(0):l._node.bufferSource.stop(0),d._cleanBuffer(l._node));
else if(!isNaN(l._node.duration)||Infinity===l._node.duration)l._node.currentTime=l._start||0,l._node.pause();
c||d._emit("stop",l._id)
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
for(var f=e._getSoundIds(d),l=0;
l<f.length;
l++){
var q=e._soundById(f[l]);
q&&(q._muted=b,q._interval&&e._stopFade(q._id),e._webAudio&&q._node?q._node.gain.setValueAtTime(b?0:q._volume,c.ctx.currentTime):q._node&&(q._node.muted=c._muted?!0:b),e._emit("mute",q._id))
}return e
},volume:function(){
var b=this,d=arguments,e,f;
if(0===d.length)return b._volume;
1===d.length||2===d.length&&"undefined"===
typeof d[1]?0<=b._getSoundIds().indexOf(d[0])?f=parseInt(d[0],10):e=parseFloat(d[0]):2<=d.length&&(e=parseFloat(d[0]),f=parseInt(d[1],10));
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
q++)if(l=b._soundById(f[q]))l._volume=e,d[2]||b._stopFade(f[q]),b._webAudio&&l._node&&!l._muted?l._node.gain.setValueAtTime(e,c.ctx.currentTime):
l._node&&!l._muted&&(l._node.volume=e*c.volume()),b._emit("volume",l._id)
}else return(l=f?b._soundById(f):b._sounds[0])?l._volume:0;
return b
},fade:function(b,d,e,f){
var l=this;
if("loaded"!==l._state)return l._queue.push({
event:"fade",action:function(){
l.fade(b,d,e,f)
}
}),l;
l.volume(b,f);
for(var q=l._getSoundIds(f),p=0;
p<q.length;
p++){
var y=l._soundById(q[p]);
if(y){
f||l._stopFade(q[p]);
if(l._webAudio&&!y._muted){
var L=c.ctx.currentTime,D=L+e/1E3;
y._volume=b;
y._node.gain.setValueAtTime(b,L);
y._node.gain.linearRampToValueAtTime(d,
D)
}l._startFadeInterval(y,b,d,e,q[p],"undefined"===typeof f)
}
}return l
},_startFadeInterval:function(b,c,d,e,f,l){
var q=this,p=c,L=d-c;
f=Math.abs(L/0.01);
f=Math.max(4,0<f?e/f:e);
var D=Date.now();
b._fadeTo=d;
b._interval=setInterval(function(){
var f=(Date.now()-D)/e;
D=Date.now();
p+=L*f;
p=Math.max(0,p);
p=Math.min(1,p);
p=Math.round(100*p)/100;
q._webAudio?b._volume=p:q.volume(p,b._id,!0);
l&&(q._volume=p);
if(d<c&&p<=d||d>c&&p>=d)clearInterval(b._interval),b._interval=null,b._fadeTo=null,q.volume(d,b._id),
q._emit("fade",b._id)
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
var l;

if("number"===typeof e){
if("loaded"!==b._state)return b._queue.push({
event:"rate",action:function(){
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
b._webAudio&&l._node&&l._node.bufferSource?l._node.bufferSource.playbackRate.setValueAtTime(e,c.ctx.currentTime):l._node&&(l._node.playbackRate=e);
var p=b.seek(f[q]),p=1E3*((b._sprite[l._sprite][0]+
b._sprite[l._sprite][1])/1E3-p)/Math.abs(l._rate);
if(b._endTimers[f[q]]||!l._paused)b._clearTimer(f[q]),b._endTimers[f[q]]=setTimeout(b._ended.bind(b,l),p);
b._emit("rate",l._id)
}
}else return(l=b._soundById(f))?l._rate:b._rate;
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
var l=b._soundById(f);
if(l)if("number"===typeof e&&0<=e){
var q=b.playing(f);
q&&b.pause(f,!0);
l._seek=e;
l._ended=!1;
b._clearTimer(f);
q&&b.play(f,!0);
!b._webAudio&&l._node&&(l._node.currentTime=e);
if(q&&!b._webAudio){
var p=function(){
b._playLock?setTimeout(p,0):b._emit("seek",f)
};
setTimeout(p,0)
}else b._emit("seek",f)
}else return b._webAudio?(e=b.playing(f)?c.ctx.currentTime-l._playStart:
0,l._seek+((l._rateSeek?l._rateSeek-l._seek:0)+e*Math.abs(l._rate))):l._node.currentTime;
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
var f=c._howls.indexOf(this);
0<=f&&c._howls.splice(f,1)
}b=!0;
for(d=0;
d<c._howls.length;
d++)if(c._howls[d]._src===this._src){
b=!1;
break
}e&&b&&delete e[this._src];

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
return new f(this)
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
b._node.bufferSource.buffer=e[this._src];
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
var e={

},l=function(b,d){
c.ctx.decodeAudioData(b,function(b){
b&&0<d._sounds.length&&(e[d._src]=b,p(d,b))
},function(){
d._emit("loaderror",null,"Decoding audio data failed.")
})
},
p=function(b,c){
c&&!b._duration&&(b._duration=c.duration);
0===Object.keys(b._sprite).length&&(b._sprite={
__default:[0,1E3*b._duration]
});
"loaded"!==b._state&&(b._state="loaded",b._emit("load"),b._loadQueue())
},q=function(){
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
"undefined"!==typeof window?(window.HowlerGlobal=b,window.Howler=c,window.Howl=d,window.Sound=f):"undefined"!==typeof global&&(global.HowlerGlobal=b,global.Howler=c,global.Howl=d,global.Sound=f)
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
HowlerGlobal.prototype.orientation=function(b,c,d,f,g,m){
if(!this.ctx||!this.ctx.listener)return this;
var n=this._orientation;
c="number"!==
typeof c?n[1]:c;
d="number"!==typeof d?n[2]:d;
f="number"!==typeof f?n[3]:f;
g="number"!==typeof g?n[4]:g;
m="number"!==typeof m?n[5]:m;
if("number"===typeof b)this._orientation=[b,c,d,f,g,m],"undefined"!==typeof this.ctx.listener.forwardX?(this.ctx.listener.forwardX.setTargetAtTime(b,Howler.ctx.currentTime,0.1),this.ctx.listener.forwardY.setTargetAtTime(c,Howler.ctx.currentTime,0.1),this.ctx.listener.forwardZ.setTargetAtTime(d,Howler.ctx.currentTime,0.1),this.ctx.listener.upX.setTargetAtTime(b,Howler.ctx.currentTime,
0.1),this.ctx.listener.upY.setTargetAtTime(c,Howler.ctx.currentTime,0.1),this.ctx.listener.upZ.setTargetAtTime(d,Howler.ctx.currentTime,0.1)):this.ctx.listener.setOrientation(b,c,d,f,g,m);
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

if(n)if("number"===typeof b)n._stereo=b,n._pos=[b,0,0],n._node&&(n._pannerAttr.panningModel="equalpower",(!n._panner||!n._panner.pan)&&f(n,q),"spatial"===q?(n._panner.positionX.setValueAtTime(b,Howler.ctx.currentTime),n._panner.positionY.setValueAtTime(0,Howler.ctx.currentTime),n._panner.positionZ.setValueAtTime(0,Howler.ctx.currentTime)):n._panner.pan.setValueAtTime(b,Howler.ctx.currentTime)),d._emit("stereo",n._id);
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
if(r)if("number"===typeof b)r._pos=[b,c,d],r._node&&((!r._panner||r._panner.pan)&&f(r,"spatial"),r._panner.positionX.setValueAtTime(b,Howler.ctx.currentTime),r._panner.positionY.setValueAtTime(c,
Howler.ctx.currentTime),r._panner.positionZ.setValueAtTime(d,Howler.ctx.currentTime)),g._emit("pos",r._id);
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

for(var m=g._getSoundIds(q),n=0;
n<m.length;
n++){
var r=g._soundById(m[n]);
if(r)if("number"===typeof b)r._orientation=[b,c,d],r._node&&(r._panner||(r._pos||(r._pos=g._pos||[0,0,-0.5]),f(r,"spatial")),r._panner.orientationX.setValueAtTime(b,Howler.ctx.currentTime),r._panner.orientationY.setValueAtTime(c,Howler.ctx.currentTime),r._panner.orientationZ.setValueAtTime(d,Howler.ctx.currentTime)),g._emit("orientation",r._id);
else return r._orientation
}return g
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
for(var q=0;
q<d.length;
q++)if(b=this._soundById(d[q])){
var g=b._pannerAttr,g={
coneInnerAngle:"undefined"!==
typeof c.coneInnerAngle?c.coneInnerAngle:g.coneInnerAngle,coneOuterAngle:"undefined"!==typeof c.coneOuterAngle?c.coneOuterAngle:g.coneOuterAngle,coneOuterGain:"undefined"!==typeof c.coneOuterGain?c.coneOuterGain:g.coneOuterGain,distanceModel:"undefined"!==typeof c.distanceModel?c.distanceModel:g.distanceModel,maxDistance:"undefined"!==typeof c.maxDistance?c.maxDistance:g.maxDistance,refDistance:"undefined"!==typeof c.refDistance?c.refDistance:g.refDistance,rolloffFactor:"undefined"!==typeof c.rolloffFactor?
c.rolloffFactor:g.rolloffFactor,panningModel:"undefined"!==typeof c.panningModel?c.panningModel:g.panningModel
},m=b._panner;
m?(m.coneInnerAngle=g.coneInnerAngle,m.coneOuterAngle=g.coneOuterAngle,m.coneOuterGain=g.coneOuterGain,m.distanceModel=g.distanceModel,m.maxDistance=g.maxDistance,m.refDistance=g.refDistance,m.rolloffFactor=g.rolloffFactor,m.panningModel=g.panningModel):(b._pos||(b._pos=this._pos||[0,0,-0.5]),f(b,"spatial"))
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
var f=function(b,c){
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
var l=ig.$new("canvas");
l.width=b.width;
l.height=b.height;
var p=l.getContext("2d");
ig.System.SCALE.CRISP(l,p);
var t=ig.getVendorAttribute(p,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(p,"getImageDataHD");
var y=b.width/t,L=b.height/t;
l.width=Math.ceil(y);
l.height=Math.ceil(L);
p.drawImage(b,0,0,y,L);
return 1===t?p.getImageData(c,d,e,f):p.getImageDataHD(c,d,e,f)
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
var n=function(){
d[l]&&(b.requestAnimationFrame(n,f),e())
};
b.requestAnimationFrame(n,f);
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
var f=!1,e=/xyz/.test(function(){
xyz
})?/\bparent\b/:/.*/,l=0;
b.ig.Class=function(){

};
var p=function(b){
var c=this.prototype,d={

},f;
for(f in b)"function"==
typeof b[f]&&"function"==typeof c[f]&&e.test(b[f])?(d[f]=c[f],c[f]=function(b,c){
return function(){
var e=this.parent;
this.parent=d[b];
var f=c.apply(this,arguments);
this.parent=e;
return f
}
}(f,b[f])):c[f]=b[f]
};
b.ig.Class.extend=function(c){
function d(){
if(!f){
if(this.staticInstantiate){
var b=this.staticInstantiate.apply(this,arguments);
if(b)return b
}for(var c in this)"object"==typeof this[c]&&(this[c]=ig.copy(this[c]));
this.init&&this.init.apply(this,arguments)
}return this
}var m=this.prototype;
f=!0;

var n=new this;
f=!1;
for(var r in c)n[r]="function"==typeof c[r]&&"function"==typeof m[r]&&e.test(c[r])?function(b,c){
return function(){
var d=this.parent;
this.parent=m[b];
var e=c.apply(this,arguments);
this.parent=d;
return e
}
}(r,c[r]):c[r];
d.prototype=n;
d.prototype.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=p;
d.classId=n.classId=++l;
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
this.height),d=this.width*b,f=this.height*b,e=ig.$new("canvas");
e.width=d;
e.height=f;
for(var l=e.getContext("2d"),p=l.getImageData(0,0,d,f),q=0;
q<f;
q++)for(var g=0;
g<d;
g++){
var m=4*(Math.floor(q/b)*this.width+Math.floor(g/b)),n=4*(q*d+g);
p.data[n]=c.data[m];
p.data[n+1]=c.data[m+1];
p.data[n+2]=c.data[m+2];
p.data[n+3]=c.data[m+3]
}l.putImageData(p,0,0);
this.data=e
},draw:function(b,c,d,f,e,l){
if(this.loaded){
var p=ig.system.scale;
e=(e?e:this.width)*p;
l=(l?l:this.height)*p;
ig.system.context.drawImage(this.data,
d?d*p:0,f?f*p:0,e,l,ig.system.getDrawPos(b),ig.system.getDrawPos(c),e,l);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,f,e,l,p){
e=e?e:f;
if(this.loaded&&!(f>this.width||e>this.height)){
var q=ig.system.scale,g=Math.floor(f*q),m=Math.floor(e*q),n=l?-1:1,r=p?-1:1;
if(l||p)ig.system.context.save(),ig.system.context.scale(n,r);
ig.system.context.drawImage(this.data,Math.floor(d*f)%this.width*q,Math.floor(d*f/this.width)*e*q,g,m,ig.system.getDrawPos(b)*n-(l?g:0),ig.system.getDrawPos(c)*r-(p?m:0),g,m);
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
},draw:function(b,c,d,f){
"string"!=typeof b&&(b=b.toString());
if(-1!==b.indexOf("\n")){
b=b.split("\n");
for(var e=this.height+this.lineSpacing,l=0;
l<b.length;
l++)this.draw(b[l],c,d+l*e,f)
}else{
if(f==ig.Font.ALIGN.RIGHT||f==ig.Font.ALIGN.CENTER)l=this._widthForLine(b),c-=f==ig.Font.ALIGN.CENTER?l/2:l;
1!==this.alpha&&(ig.system.context.globalAlpha=this.alpha);
for(l=0;
l<b.length;
l++)f=b.charCodeAt(l),
c+=this._drawChar(f-this.firstChar,c,d);
1!==this.alpha&&(ig.system.context.globalAlpha=1);
ig.Image.drawCount+=b.length
}
},_drawChar:function(b,c,d){
if(!this.loaded||0>b||b>=this.indices.length)return 0;
var f=ig.system.scale,e=this.widthMap[b]*f,l=(this.height-2)*f;
ig.system.context.drawImage(this.data,this.indices[b]*f,0,e,l,ig.system.getDrawPos(c),ig.system.getDrawPos(d),e,l);
return this.widthMap[b]+this.letterSpacing
},_loadMetrics:function(b){
this.height=b.height-1;
this.widthMap=[];
this.indices=
[];
for(var c=ig.getImagePixels(b,0,b.height-1,b.width,1),d=0,f=0,e=0;
e<b.width;
e++){
var l=4*e+3;
127<c.data[l]?f++:128>c.data[l]&&f&&(this.widthMap.push(f),this.indices.push(e-f),d++,f=0)
}this.widthMap.push(f);
this.indices.push(e-f)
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
var f=ig.prefix+b.replace(/[^\.]+$/,this.format.ext)+ig.nocache;
if(this.clips[b]){
if(c&&this.clips[b].length<ig.Sound.channels)for(c=this.clips[b].length;
c<
ig.Sound.channels;
c++){
var e=new Audio(f);
e.load();
this.clips[b].push(e)
}return this.clips[b][0]
}var l=new Audio(f);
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
c++)e=new Audio(f),e.load(),this.clips[b].push(e);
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
fps:30,width:320,height:240,realWidth:320,realHeight:240,scale:1,tick:0,animationId:0,newGameClass:null,running:!1,delegate:null,clock:null,canvas:null,context:null,init:function(b,c,d,f,e){
this.fps=c;
this.clock=new ig.Timer;
this.canvas=ig.$(b);
this.resize(d,f,e);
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
var d=ig.$(b),f=this;
d.addEventListener("touchstart",function(b){
f.touchStart(b,c)
},!1);
d.addEventListener("touchend",function(b){
f.touchEnd(b,c)
},!1);
d.addEventListener("MSPointerDown",function(b){
f.touchStart(b,c)
},!1);
d.addEventListener("MSPointerUp",function(b){
f.touchEnd(b,c)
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
ig.main=function(b,c,d,f,e,l,p){
ig.system=new ig.System(b,d,f,e,l||1);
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
var f=this.constructor.prototype;
this.pos.x=b;
this.pos.y=c;
this.last.x=b;
this.last.y=c;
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
ig.merge(this,d)
},addAnim:function(b,c,d,f){
if(!this.animSheet)throw"No animSheet to add the animation "+
b+" to.";
c=new ig.Animation(this.animSheet,c,d,f);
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
},getNewVelocity:function(b,c,d,f){
return c?(b+c*ig.system.tick).limit(-f,f):d?(c=d*ig.system.tick,0<b-c?b-c:0>b+c?b+c:0):b.limit(-f,f)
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
var f=b.pos.x+b.size.x-c.pos.x;
d?(d.vel.x=-d.vel.x*d.bounciness+(b===d?c:b).vel.x,c=ig.game.collisionMap.trace(d.pos.x,d.pos.y,d==b?-f:f,0,d.size.x,d.size.y),d.pos.x=c.pos.x):(d=(b.vel.x-c.vel.x)/2,b.vel.x=-d,c.vel.x=d,d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,-f/2,0,b.size.x,b.size.y),b.pos.x=Math.floor(d.pos.x),b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,f/2,0,c.size.x,c.size.y),c.pos.x=Math.ceil(b.pos.x))
};

ig.Entity.seperateOnYAxis=function(b,c,d){
var f=b.pos.y+b.size.y-c.pos.y;
if(d){
c=b===d?c:b;
d.vel.y=-d.vel.y*d.bounciness+c.vel.y;
var e=0;
d==b&&Math.abs(d.vel.y-c.vel.y)<d.minBounceVelocity&&(d.standing=!0,e=c.vel.x*ig.system.tick);
b=ig.game.collisionMap.trace(d.pos.x,d.pos.y,e,d==b?-f:f,d.size.x,d.size.y);
d.pos.y=b.pos.y;
d.pos.x=b.pos.x
}else ig.game.gravity&&(c.standing||0<b.vel.y)?(d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,0,-(b.pos.y+b.size.y-c.pos.y),b.size.x,b.size.y),b.pos.y=d.pos.y,0<b.bounciness&&
b.vel.y>b.minBounceVelocity?b.vel.y*=-b.bounciness:(b.standing=!0,b.vel.y=0)):(d=(b.vel.y-c.vel.y)/2,b.vel.y=-d,c.vel.y=d,e=c.vel.x*ig.system.tick,d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,e,-f/2,b.size.x,b.size.y),b.pos.y=d.pos.y,b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,0,f/2,c.size.x,c.size.y),c.pos.y=b.pos.y)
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
var d=Math.floor(b/this.tilesize),f=Math.floor(c/this.tilesize);
return 0<=d&&d<this.width&&0<=f&&f<this.height?this.data[f][d]:0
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
lastSlope:1,tiledef:null,init:function(b,c,e){
this.parent(b,c);
this.tiledef=e||ig.CollisionMap.defaultTileDef;
for(var l in this.tiledef)l|0>this.lastSlope&&(this.lastSlope=l|0)
},trace:function(b,c,e,l,p,q){
var g={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},m=Math.ceil(Math.max(Math.abs(e),Math.abs(l))/this.tilesize);
if(1<m)for(var n=e/m,r=l/m,s=0;
s<m&&(n||r)&&!(this._traceStep(g,
b,c,n,r,p,q,e,l,s),b=g.pos.x,c=g.pos.y,g.collision.x&&(e=n=0),g.collision.y&&(l=r=0),g.collision.slope);
s++);
else this._traceStep(g,b,c,e,l,p,q,e,l,0);
return g
},_traceStep:function(b,c,e,l,p,q,g,m,n,r){
b.pos.x+=l;
b.pos.y+=p;
var s=0;
if(l){
var u=0<l?q:0,t=0>l?this.tilesize:0,s=Math.max(Math.floor(e/this.tilesize),0),y=Math.min(Math.ceil((e+g)/this.tilesize),this.height);
l=Math.floor((b.pos.x+u)/this.tilesize);
var L=Math.floor((c+u)/this.tilesize);
if(0<r||l==L||0>L||L>=this.width)L=-1;
if(0<=l&&l<this.width)for(var D=
s;
D<y&&!(-1!=L&&(s=this.data[D][L],1<s&&s<=this.lastSlope&&this._checkTileDef(b,s,c,e,m,n,q,g,L,D)));
D++)if(s=this.data[D][l],1==s||s>this.lastSlope||1<s&&this._checkTileDef(b,s,c,e,m,n,q,g,l,D)){
if(1<s&&s<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=s;
c=b.pos.x=l*this.tilesize-u+t;
m=0;
break
}
}if(p){
u=0<p?g:0;
p=0>p?this.tilesize:0;
s=Math.max(Math.floor(b.pos.x/this.tilesize),0);
t=Math.min(Math.ceil((b.pos.x+q)/this.tilesize),this.width);
D=Math.floor((b.pos.y+u)/this.tilesize);

y=Math.floor((e+u)/this.tilesize);
if(0<r||D==y||0>y||y>=this.height)y=-1;
if(0<=D&&D<this.height)for(l=s;
l<t&&!(-1!=y&&(s=this.data[y][l],1<s&&s<=this.lastSlope&&this._checkTileDef(b,s,c,e,m,n,q,g,l,y)));
l++)if(s=this.data[D][l],1==s||s>this.lastSlope||1<s&&this._checkTileDef(b,s,c,e,m,n,q,g,l,D)){
if(1<s&&s<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=s;
b.pos.y=D*this.tilesize-u+p;
break
}
}
},_checkTileDef:function(b,c,e,l,p,q,g,m,n,r){
var s=this.tiledef[c];
if(!s)return!1;
c=(s[2]-
s[0])*this.tilesize;
var u=(s[3]-s[1])*this.tilesize,t=s[4];
g=e+p+(0>u?g:0)-(n+s[0])*this.tilesize;
m=l+q+(0<c?m:0)-(r+s[1])*this.tilesize;
if(0<c*m-u*g){
if(0>p*-u+q*c)return t;
n=Math.sqrt(c*c+u*u);
r=u/n;
n=-c/n;
var y=g*r+m*n,s=r*y,y=n*y;
if(s*s+y*y>=p*p+q*q)return t||0.5>c*(m-q)-u*(g-p);
b.pos.x=e+p-s;
b.pos.y=l+q-y;
b.collision.slope={
x:c,y:u,nx:r,ny:n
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
trace:function(b,c,e,l){
return{
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b+e,y:c+l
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
var d=Math.ceil(b/this.chunkSize),f=Math.ceil(c/this.chunkSize);
this.preRenderedChunks=[];
for(var e=0;
e<f;
e++){
this.preRenderedChunks[e]=[];
for(var l=0;
l<d;
l++)this.preRenderedChunks[e][l]=this.preRenderChunk(l,e,l==d-1?b-l*this.chunkSize:this.chunkSize,e==f-1?
c-e*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,c,d,f){
var e=d/this.tilesize/ig.system.scale+1,l=f/this.tilesize/ig.system.scale+1,p=b*this.chunkSize/ig.system.scale%this.tilesize,q=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var g=ig.$new("canvas");
g.width=d;
g.height=f;
g.retinaResolutionEnabled=!1;
f=g.getContext("2d");
ig.System.scaleMode(g,f);
d=ig.system.context;

ig.system.context=f;
for(f=0;
f<e;
f++)for(var m=0;
m<l;
m++)if(f+b<this.width&&m+c<this.height){
var n=this.data[m+c][f+b];
n&&this.tiles.drawTile(f*this.tilesize-p,m*this.tilesize-q,n-1,this.tilesize)
}ig.system.context=d;
return g
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
if(this.repeat)var d=
this.width*this.tilesize*ig.system.scale,b=(b%d+d)%d,d=this.height*this.tilesize*ig.system.scale,c=(c%d+d)%d;
var d=Math.max(Math.floor(b/this.chunkSize),0),f=Math.max(Math.floor(c/this.chunkSize),0),e=Math.ceil((b+ig.system.realWidth)/this.chunkSize),l=Math.ceil((c+ig.system.realHeight)/this.chunkSize),p=this.preRenderedChunks[0].length,q=this.preRenderedChunks.length;
this.repeat||(e=Math.min(e,p),l=Math.min(l,q));
for(var g=0;
f<l;
f++){
for(var m=0,n=d;
n<e;
n++){
var r=this.preRenderedChunks[f%q][n%p],
s=-b+n*this.chunkSize-m,u=-c+f*this.chunkSize-g;
ig.system.context.drawImage(r,s,u);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle="#f0f",ig.system.context.strokeRect(s,u,this.chunkSize,this.chunkSize));
this.repeat&&r.width<this.chunkSize&&s+r.width<ig.system.realWidth&&(m+=this.chunkSize-r.width,e++)
}this.repeat&&r.height<this.chunkSize&&u+r.height<ig.system.realHeight&&(g+=this.chunkSize-r.height,l++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),
f=(this.scroll.y/this.tilesize).toInt(),e=this.scroll.x%this.tilesize,l=this.scroll.y%this.tilesize,p=-e-this.tilesize,e=ig.system.width+this.tilesize-e,q=ig.system.height+this.tilesize-l,g=-1,l=-l-this.tilesize;
l<q;
g++,l+=this.tilesize){
var m=g+f;
if(m>=this.height||0>m){
if(!this.repeat)continue;
m=(m%this.height+this.height)%this.height
}for(var n=-1,r=p;
r<e;
n++,r+=this.tilesize){
b=n+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=(b%this.width+this.width)%this.width
}if(b=this.data[m][b])(c=this.anims[b-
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
var f=new ig.BackgroundMap(d.tilesize,d.data,d.tilesetName);
f.anims=this.backgroundAnims[d.tilesetName]||
{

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
},getEntitiesByType:function(b){
b=
"string"===typeof b?ig.global[b]:b;
for(var c=[],d=0;
d<this.entities.length;
d++){
var f=this.entities[d];
f instanceof b&&!f._killed&&c.push(f)
}return c
},spawnEntity:function(b,c,d,f){
var e="string"===typeof b?ig.global[b]:b;
if(!e)throw"Can't spawn entity of type "+b;
b=new e(c,d,f||{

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
if(!(d.type==ig.Entity.TYPE.NONE&&d.checkAgainst==ig.Entity.TYPE.NONE&&d.collides==ig.Entity.COLLIDES.NEVER))for(var f=
{

},e=Math.floor(d.pos.y/this.cellSize),l=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,p=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,q=Math.floor(d.pos.x/this.cellSize);
q<l;
q++)for(var g=e;
g<p;
g++)if(b[q])if(b[q][g]){
for(var m=b[q][g],n=0;
n<m.length;
n++)d.touches(m[n])&&!f[m[n].id]&&(f[m[n].id]=!0,ig.Entity.checkPair(d,m[n]));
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
var f=c.target.tagName;
if(!("INPUT"==f||"TEXTAREA"==f))if(f="keydown"==c.type?c.keyCode:2==c.button?ig.KEY.MOUSE2:ig.KEY.MOUSE1,b&&0>f&&window.focus(),("touchstart"==c.type||"mousedown"==c.type)&&this.mousemove(c),f=this.bindings[f])this.actions[f]=!0,this.locks[f]||(this.presses[f]=
!0,this.locks[f]=!0),c.stopPropagation(),c.preventDefault()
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
},addEvent:function(b,c,d,f){
if(this.JQUERYAVAILABLE)b.on(c,d);
else b.addEventListener(c,d,f)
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
var f=b.style.visibility;
c="width:"+c.toFixed(2)+"px;
 height:"+d.toFixed(2)+"px;
";
this.attr(b,"style",c);
b.style.visibility=f
}
},resizeOffsetLeft:function(b,
c,d,f){
if(this.JQUERYAVAILABLE)b.width(c.toFixed(2)),b.height(d.toFixed(2)),b.css("left",f);
else{
var e=b.style.visibility;
c="width:"+c.toFixed(2)+"px;
 height:"+d.toFixed(2)+"px;
 left: "+f.toFixed(2)+"px;
";
this.attr(b,"style",c);
b.style.visibility=e
}
},resizeOffset:function(b,c,d,f,e){
if(this.JQUERYAVAILABLE)b.width(c.toFixed(2)),b.height(d.toFixed(2)),b.css("left",f),b.css("top",e);
else{
var l=b.style.visibility;
c="width:"+c.toFixed(2)+"px;
 height:"+d.toFixed(2)+"px;
 left: "+f.toFixed(2)+"px;
 top: "+
e.toFixed(2)+"px;
";
this.attr(b,"style",c);
b.style.visibility=l
}
},css:function(b,c){
if(this.JQUERYAVAILABLE)b.css(c);
else{
var d="",f;
for(f in c)d+=f+":"+c[f]+";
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
var f=c[d].split("=");
if(decodeURIComponent(f[0])==b)return decodeURIComponent(f[1])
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
return this.div(this.length())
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
this.enableScalingLimitsOnMobileFlag&&(c>this.maxScalingOnMobile&&(c=this.maxScalingOnMobile),c<this.maxScalingOnMobile&&(c=this.maxScalingOnMobile));
this.mobile.actualSize.x=b.x*c;
this.mobile.actualSize.y=b.y*c;
this.scaleRatioMultiplier.x=c;
this.scaleRatioMultiplier.y=c
}else this.sizeRatio.x=this.scaleRatioMultiplier.x,this.sizeRatio.y=this.scaleRatioMultiplier.y,this.scaleRatioMultiplier.x=
1,this.scaleRatioMultiplier.y=1
}else this.desktop.actualSize=new Vector2(window.innerWidth,window.innerHeight),b=new Vector2(this.desktop.actualResolution.x,this.desktop.actualResolution.y),this.scaleRatioMultiplier=new Vector2(this.desktop.actualSize.x/b.x,this.desktop.actualSize.y/b.y),this.enableStretchToFitOnDesktopFlag?(this.sizeRatio.x=this.scaleRatioMultiplier.x,this.sizeRatio.y=this.scaleRatioMultiplier.y,this.scaleRatioMultiplier.x=1,this.scaleRatioMultiplier.y=1):(c=Math.min(this.scaleRatioMultiplier.x,
this.scaleRatioMultiplier.y),this.enableScalingLimitsOnDesktopFlag&&(c>this.maxScalingOnDesktop&&(c=this.maxScalingOnDesktop),c<this.minScalingOnDesktop&&(c=this.minScalingOnDesktop)),this.desktop.actualSize.x=b.x*c,this.desktop.actualSize.y=b.y*c,this.scaleRatioMultiplier.x=c,this.scaleRatioMultiplier.y=c)
},resizeLayers:function(){
for(var b=0;
b<this.coreDivsToResize.length;
b++){
var c=ig.domHandler.getElementById(this.coreDivsToResize[b]);
if(ig.ua.mobile)if(this.disableStretchToFitOnMobileFlag){
var d=
Math.floor(ig.sizeHandler.windowSize.x/2-ig.sizeHandler.mobile.actualSize.x/2),f=Math.floor(ig.sizeHandler.windowSize.y/2-ig.sizeHandler.mobile.actualSize.y/2);
0>d&&(d=0);
0>f&&(f=0);
ig.domHandler.resizeOffset(c,Math.floor(ig.sizeHandler.mobile.actualSize.x),Math.floor(ig.sizeHandler.mobile.actualSize.y),d,f);
var e=!1;
if(this.portraitMode?window.innerHeight<window.innerWidth:window.innerHeight>window.innerWidth)if(this.enableStretchToFitOnAntiPortraitModeFlag)ig.domHandler.resizeOffset(c,Math.floor(window.innerWidth),
Math.floor(window.innerHeight),0,0);
else{
var e=new Vector2(window.innerWidth/this.mobile.actualResolution.y,window.innerHeight/this.mobile.actualResolution.x),d=Math.min(e.x,e.y),e=this.mobile.actualResolution.y*d,l=this.mobile.actualResolution.x*d,d=Math.floor(ig.sizeHandler.windowSize.x/2-e/2),f=Math.floor(ig.sizeHandler.windowSize.y/2-l/2);
0>d&&(d=0);
0>f&&(f=0);
ig.domHandler.resizeOffset(c,Math.floor(e),Math.floor(l),d,f)
}
}else ig.domHandler.resize(c,Math.floor(ig.sizeHandler.mobile.actualSize.x),
Math.floor(ig.sizeHandler.mobile.actualSize.y));
else this.enableStretchToFitOnDesktopFlag?ig.domHandler.resize(c,Math.floor(ig.sizeHandler.desktop.actualSize.x),Math.floor(ig.sizeHandler.desktop.actualSize.y)):(d=Math.floor(ig.sizeHandler.windowSize.x/2-ig.sizeHandler.desktop.actualSize.x/2),f=Math.floor(ig.sizeHandler.windowSize.y/2-ig.sizeHandler.desktop.actualSize.y/2),0>d&&(d=0),0>f&&(f=0),ig.domHandler.resizeOffset(c,Math.floor(ig.sizeHandler.desktop.actualSize.x),Math.floor(ig.sizeHandler.desktop.actualSize.y),
d,f))
}for(var p in this.adsToResize)b=ig.domHandler.getElementById("#"+p),c=ig.domHandler.getElementById("#"+p+"-Box"),e=(window.innerWidth-this.adsToResize[p]["box-width"])/2+"px",d=(window.innerHeight-this.adsToResize[p]["box-height"])/2+"px",b&&ig.domHandler.css(b,{
width:window.innerWidth,height:window.innerHeight
}),c&&ig.domHandler.css(c,{
left:e,top:d
});
for(p in this.dynamicClickableEntityDivs){
b=Math.min(ig.sizeHandler.scaleRatioMultiplier.x,ig.sizeHandler.scaleRatioMultiplier.y);
c=ig.domHandler.getElementById("#"+
p);
if(ig.ua.mobile)var q=this.dynamicClickableEntityDivs[p].entity_pos_x,l=this.dynamicClickableEntityDivs[p].entity_pos_y,d=this.dynamicClickableEntityDivs[p].width,e=this.dynamicClickableEntityDivs[p].height,f=Math.floor(q*this.scaleRatioMultiplier.x)+"px",l=Math.floor(l*this.scaleRatioMultiplier.y)+"px",d=Math.floor(d*this.scaleRatioMultiplier.x)+"px",e=Math.floor(e*this.scaleRatioMultiplier.y)+"px";
else var e=ig.domHandler.getElementById("#canvas"),e=ig.domHandler.getOffsets(e),f=e.left,g=e.top,
q=this.dynamicClickableEntityDivs[p].entity_pos_x,l=this.dynamicClickableEntityDivs[p].entity_pos_y,d=this.dynamicClickableEntityDivs[p].width,e=this.dynamicClickableEntityDivs[p].height,f=Math.floor(f+q*b)+"px",l=Math.floor(g+l*b)+"px",d=Math.floor(d*b)+"px",e=Math.floor(e*b)+"px";
ig.domHandler.css(c,{
"float":"left",position:"absolute",left:f,top:l,width:d,height:e,"z-index":3
});
this.dynamicClickableEntityDivs[p]["font-size"]&&ig.domHandler.css(c,{
"font-size":this.dynamicClickableEntityDivs[p]["font-size"]*
b+"px"
})
}
},resize:function(){
this.sizeCalcs();
this.resizeLayers()
},reorient:function(){
console.log("changing orientation ...");
if(ig.ua.mobile){
var b=!1,b=this.portraitMode?window.innerHeight<window.innerWidth:window.innerHeight>window.innerWidth,c=this.domHandler.getElementById("#orientate"),d=this.domHandler.getElementById("#game");
b?(this.domHandler.show(c),this.domHandler.hide(d),console.log("portrait"+window.innerWidth+","+window.innerHeight)):(this.domHandler.show(d),this.domHandler.hide(c),
console.log("landscape"+window.innerWidth+","+window.innerHeight))
}ig.ua.mobile?(this.resize(),this.resizeAds()):this.resize()
},resizeAds:function(){
for(var b in this.adsToResize){
var c=ig.domHandler.getElementById("#"+b),d=ig.domHandler.getElementById("#"+b+"-Box"),f=(window.innerWidth-this.adsToResize[b]["box-width"])/2+"px",e=(window.innerHeight-this.adsToResize[b]["box-height"])/2+"px";
c&&ig.domHandler.css(c,{
width:window.innerWidth,height:window.innerHeight
});
d&&ig.domHandler.css(d,{
left:f,top:e
})
}
},
samsungFix:function(){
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

this.orientationInterval=null;
window.clearTimeout(this.orientationTimeout);
this.orientationTimeout=null
},eventListenerSetup:function(){
ig.ua.iOS?(window.addEventListener("orientationchange",this.orientationDelayHandler.bind(this)),window.addEventListener("resize",this.orientationDelayHandler.bind(this))):(window.addEventListener("orientationchange",this.orientationHandler.bind(this)),window.addEventListener("resize",this.orientationHandler.bind(this)));
document.ontouchmove=function(b){
window.scrollTo(0,
1);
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
var f=new ig.Sound(b[d].path+".*");
this.soundList[d]=f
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
var f=b[d].path,f=new Howl({
src:[f+"."+ig.Sound.FORMAT.OGG.ext,f+"."+ig.Sound.FORMAT.MP3.ext]
});
this.soundList[d]=f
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
var f=b[d].path,f=new Howl({
src:[f+"."+ig.Sound.FORMAT.OGG.ext,f+"."+ig.Sound.FORMAT.MP3.ext],loop:!0,autoplay:!1,onend:function(){

}.bind(this)
});
this.soundList[d]=f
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
var f=b[d].path;
this.jukeboxPlayer=new jukebox.Player({
resources:[f+"."+ig.Sound.FORMAT.OGG.ext,f+"."+ig.Sound.FORMAT.MP3.ext],autoplay:!1,spritemap:{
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
var c="start",d="stop",f=this.webaudio.context.createBufferSource();
"function"!==typeof f.start&&(c="noteOn");

this.webaudio.compatibility.start=c;
"function"!==typeof f.stop&&(d="noteOff");
this.webaudio.compatibility.stop=d;
for(var e in b){
this.soundList[e]=e;
var d=b[e].path,c=d+"."+ig.Sound.FORMAT.MP3.ext,l=d+"."+ig.Sound.FORMAT.OGG.ext;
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
var c=webaudio.context,d=c.createBuffer(1,1,22050),f=c.createBufferSource();
f.buffer=d;
f.connect(c.destination);
"undefined"===typeof f.start?f.noteOn(0):f.start(0);
setTimeout(function(){
(f.playbackState===f.PLAYING_STATE||f.playbackState===f.FINISHED_STATE)&&window.removeEventListener("touchend",b,!1)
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
var f=b[d].path,c=f+"."+ig.Sound.FORMAT.OGG.ext,f=f+"."+ig.Sound.FORMAT.MP3.ext,e=null;
this.codecs[ig.Sound.FORMAT.OGG.ext.toLowerCase()]?e=c:this.codecs[ig.Sound.FORMAT.MP3.ext.toLowerCase()]&&(e=f);
if(e){
ig.ua.mobile?ig.ua.iOS&&(e=f):(b=navigator.userAgent.toLowerCase(),-1!=b.indexOf("safari")&&-1>=b.indexOf("chrome")&&(e=f));
this.audio.addEventListener("error",function(){
this.audio.error&&
4===this.audio.error.code&&(this.isSupported=!1)
},!1);
this.audio.src=e;
this.audio._pos=0;
this.audio.preload="auto";
this.audio.volume=this._volume;
this.inactiveAudio=new Audio;
this.inactiveAudio.src=e;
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
var d="start",f="stop",e=this.webaudio.context.createBufferSource();

"function"!==typeof e.start&&(d="noteOn");
this.webaudio.compatibility.start=d;
"function"!==typeof e.stop&&(f="noteOff");
this.webaudio.compatibility.stop=f;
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
},clickSound:{
path:"media/audio/game/click"
},openingSound:{
path:"media/audio/opening/opening"
},sfx:{
path:"media/audio/game/damaged6"
},sfxAttack1:{
path:"media/audio/game/attack1"
},sfxAttack2:{
path:"media/audio/game/attack2"
},sfxAttack3:{
path:"media/audio/game/attack3"
},sfxAttack4:{
path:"media/audio/game/attack4"
},sfxAttack5:{
path:"media/audio/game/attack5"
},
sfxAttack:{
path:"media/audio/game/attack"
},sfxDamaged1:{
path:"media/audio/game/damaged1"
},sfxDamaged2:{
path:"media/audio/game/damaged2"
},sfxDamaged3:{
path:"media/audio/game/damaged3"
},sfxDamaged4:{
path:"media/audio/game/damaged4"
},sfxDamaged5:{
path:"media/audio/game/damaged5"
},sfxDamaged6:{
path:"media/audio/game/damaged6"
},sfxDrone:{
path:"media/audio/game/drone"
},sfxExplosion:{
path:"media/audio/game/explosion"
},sfxItem:{
path:"media/audio/game/item"
},sfxLevelComplete1:{
path:"media/audio/game/levelcomplete1"
},
sfxLevelComplete2:{
path:"media/audio/game/levelcomplete2"
},sfxLevelComplete3:{
path:"media/audio/game/levelcomplete3"
},sfxLevelComplete4:{
path:"media/audio/game/levelcomplete4"
},sfxLevelComplete5:{
path:"media/audio/game/levelcomplete5"
},sfxLevelComplete6:{
path:"media/audio/game/levelcomplete6"
},sfxLevelFailed1:{
path:"media/audio/game/levelfailed1"
},sfxLevelFailed2:{
path:"media/audio/game/levelfailed2"
},sfxLevelOpening1:{
path:"media/audio/game/opening1"
},sfxLevelOpening2:{
path:"media/audio/game/opening2"
},
sfxLevelOpening3:{
path:"media/audio/game/opening3"
},sfxLevelOpening4:{
path:"media/audio/game/opening4"
},sfxLevelOpening5:{
path:"media/audio/game/opening5"
},sfxLevelOpening6:{
path:"media/audio/game/opening6"
},sfxLevelOpening7:{
path:"media/audio/game/opening7"
},sfxLose:{
path:"media/audio/game/lose"
},sfxSuccess:{
path:"media/audio/game/success"
},staticSound:{
path:"media/audio/play/static"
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
var f=this.list[d];
if(f&&f.buttons&&this.buttonPressed(f.buttons[b])){
c=!0;
break
}
}c?this.buttonDown(b):this.buttonUp(b)
}for(d=0;
d<this.list.length;
d++)if((f=this.list[d])&&f.axes){
b=f.axes[ig.GAMEPADINPUT.AXIS_LEFT_JOYSTICK_X];
var c=f.axes[ig.GAMEPADINPUT.AXIS_LEFT_JOYSTICK_Y],e=f.axes[ig.GAMEPADINPUT.AXIS_RIGHT_JOYSTICK_X],f=f.axes[ig.GAMEPADINPUT.AXIS_RIGHT_JOYSTICK_Y];
this.leftStick.x+=isNaN(b)?0:b;
this.leftStick.y+=isNaN(c)?0:c;
this.rightStick.x+=isNaN(e)?0:e;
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
var f={
left:0,top:0
};
ig.system.canvas.getBoundingClientRect&&(f=ig.system.canvas.getBoundingClientRect());
for(var e=0;
e<b.touches.length;
e++){
var l=b.touches[e];
l&&this.touches.push({
x:(l.clientX-f.left)/c,y:(l.clientY-f.top)/d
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
var f={
left:0,top:0
};
ig.system.canvas.getBoundingClientRect&&(f=ig.system.canvas.getBoundingClientRect());

for(var e=0;
e<b.touches.length;
e++){
var l=b.touches[e];
l&&this.touches.push({
x:(l.clientX-f.left)/c,y:(l.clientY-f.top)/d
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
var f={
left:0,top:0
};
ig.system.canvas.getBoundingClientRect&&(f=ig.system.canvas.getBoundingClientRect());

b=b.changedTouches?b.changedTouches:[b];
for(var e=0;
e<b.length;
++e){
for(var l=b[e],p="undefined"!=typeof l.identifier?l.identifier:"undefined"!=typeof l.pointerId?l.pointerId:1,q=(l.clientX-f.left)/c,l=(l.clientY-f.top)/d,g=0;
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
var c=parseInt(ig.system.canvas.offsetWidth)||ig.system.realWidth,d=parseInt(ig.system.canvas.offsetHeight)||ig.system.realHeight,c=ig.system.scale*(c/ig.system.realWidth),d=ig.system.scale*(d/ig.system.realHeight),f={
left:0,top:0
};
ig.system.canvas.getBoundingClientRect&&(f=ig.system.canvas.getBoundingClientRect());
if(window.navigator.msPointerEnabled)for(var e=
"undefined"!=typeof b.identifier?b.identifier:"undefined"!=typeof b.pointerId?b.pointerId:1,l=0;
l<this.touches.length;
++l)if(this.touches[l].identifier==e){
var p=(b.clientY-f.top)/d;
this.touches[l].x=(b.clientX-f.left)/c;
this.touches[l].y=p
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
},checkOverlap:function(b,c,d,f,e){
return b.x>c+f||b.x<c||b.y>d+e||b.y<d?!1:!0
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
ig.Game.prototype.name="ACVSRB-Game";
ig.Game.prototype.version="1.0";
ig.Game.prototype.sessionData={

};
ig.Game.prototype.initData=function(){
return this.sessionData={
sound:!0,music:!0,level:1,score:0,dataGame:null
}
};
ig.Game.prototype.setupStorageManager=function(){
"undefined"===typeof this.name?console.error("Cannot found Game Name, Storage Manager Cancelled."):"undefined"===typeof this.version?
console.error("Cannot found Game Version, Storage Manager Cancelled."):(this.io||(this.io=new IoManager,console.log("IO Manager doesn't existed. Initialize...")),console.log("Plug in Storage Manager"),this.storage=this.io.storage,this.storageName=this.name+"-v"+this.version,this.loadAll())
};
ig.Game.prototype.loadAll=function(){
var b=this.storage.get(this.storageName);
if(null===b||"undefined"===typeof b)b=this.initData();
for(var c in b)this.sessionData[c]=b[c];
this.storage.set(this.storageName,b)
};

ig.Game.prototype.saveAll=function(){
var b=this.storage.get(this.storageName),c;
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
desktopCoverDIVID:"play-desktop",splashDesktop:new ig.Image("media/graphics/splash/desktop/cover.png"),splashMobile:new ig.Image("media/graphics/splash/mobile/cover.png"),imgChar:new ig.Image("media/graphics/splash/loading/load-char.png"),imgTitle:new ig.Image("media/graphics/splash/loading/title.png"),init:function(b,c){
this.parent(b,c);
ig.apiHandler.run("MJSPreroll")
},
end:function(){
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
 font-family: Arial;
'>"+_STRINGS.Splash.TapToStart+"</div></div>";
(document.getElementById("play").parentNode||document.getElementById("ajaxbar")).appendChild(this.desktopCoverDIV);
try{
"undefined"!==typeof ig.sizeHandler?"undefined"!==
typeof ig.sizeHandler.coreDivsToResize&&(ig.sizeHandler.coreDivsToResize.push("#"+this.desktopCoverDIVID),"function"===typeof ig.sizeHandler.reorient&&ig.sizeHandler.reorient()):"undefined"!==typeof coreDivsToResize&&(coreDivsToResize.push(this.desktopCoverDIVID),"function"===typeof sizeHandler&&sizeHandler())
}catch(c){
console.log(c)
}this.desktopCoverDIV.addEventListener("click",function(){
try{
"undefined"!==typeof ig.soundHandler?("undefined"!==typeof ig.soundHandler.bgmPlayer?"undefined"!==typeof ig.soundHandler.bgmPlayer.webaudio&&
"undefined"!==typeof ig.soundHandler.bgmPlayer.webaudio.context&&ig.soundHandler.bgmPlayer.webaudio.context.resume():(ig.soundHandler=null,ig.soundHandler="undefined"!==typeof ig.soundList?new ig.SoundHandler(ig.soundList):new ig.SoundHandler),"undefined"!==typeof ig.soundHandler.sfxPlayer?"function"===typeof ig.soundHandler.sfxPlayer.play&&ig.soundHandler.sfxPlayer.play("staticSound"):"undefined"!==typeof ig.soundHandler.staticSound?"function"===typeof ig.soundHandler.staticSound.play&&ig.soundHandler.staticSound.play():
"function"===typeof ig.soundHandler.playSound&&ig.soundHandler.playSound("staticSound")):"undefined"!==typeof Howl?(ig.global.staticSound=new Howl({
src:["media/audio/play/static.ogg","media/audio/play/static.mp3"]
}),ig.global.staticSound.play()):"undefined"!==typeof createjs&&"undefined"!==typeof createjs.Sound&&"function"===typeof createjs.Sound.play&&createjs.Sound.play("opening")
}catch(c){
console.log(c)
}this.setAttribute("style","visibility: hidden;
");
"function"===typeof b&&b();
ig.system.setGame(MyGame)
})
},
setupCustomAnimation:function(){
this.animHeight=this.customAnim.height;
this.animWidth=this.customAnim.width;
this.customAnim=new ig.Animation(this.customAnim,0.025,[0,1,2,3,4,5,6,7])
},animate:function(){
ig.Timer.step()
},draw:function(){
var b=ig.system.context;
this._drawStatus+=(this.status-this._drawStatus)/5;
ig.system.context.fillStyle="#000";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
var c=ig.system.scale,d;
ig.ua.mobile?(d=0.67*ig.system.height,this.splashMobile.draw(0,0)):
(d=0.67*ig.system.height,this.splashDesktop.draw(0,0));
this.imgChar.draw(180*c,7*c);
this.imgTitle.draw(414*c,30*c);
b.save();
b.beginPath();
b.moveTo(295*c,435*c);
b.lineTo(346*c,384*c);
b.lineTo(666*c,384*c);
b.lineTo(615*c,435*c);
b.closePath();
b.moveTo(642*c,394*c);
b.lineTo(350*c,394*c);
b.lineTo(319*c,425*c);
b.lineTo(611*c,425*c);
b.closePath();
b.fillStyle="#551C91";
b.globalAlpha=0.8;
b.fill();
b.restore();
b.save();
b.beginPath();
b.moveTo(352*c,399*c);
b.lineTo(629*c,399*c);
b.lineTo(608*c,420*c);
b.lineTo(331*
c,420*c);
b.closePath();
b.fillStyle="#82112A";
b.fill();
b.restore();
b.save();
b.beginPath();
b.moveTo(352*c,399*c);
b.lineTo(352+277*c*this._drawStatus,399*c);
b.lineTo(352+256*c*this._drawStatus,420*c);
b.lineTo(331*c,420*c);
b.closePath();
b.fillStyle="#FF1D43";
b.fill();
b.restore();
ig.system.context.fillStyle="#ffffff";
ig.system.context.font="16px Arial";
var b=_STRINGS.Splash.Loading,f;
f=ig.system.width/2-ig.system.context.measureText(b).width/2;
ig.system.context.fillText(b,f,d*c+18);
ig.system.context.font=
"bold 14px Arial";
ig.system.context.fillStyle="#000000"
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
var e={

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
ig.merge(this,f);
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
for(d in l)this.initStart(d,l,b,e),this.initDelta(d,p,b,l)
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
for(property in p)this.propUpdate(property,b,e,p,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
n&&n.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in e)this.propSet(property,e,b);
q=0;
g.reset();
-1!=this.loopNum&&this.loopNum--
}else if(this.loop==ig.Tween.Loop.Reverse){
c={

};
d={

};
ig.merge(c,l);
ig.merge(d,e);
ig.merge(e,c);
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
console.log(g.delta()+" deltar ");
g&&g.delta&&
(q+=g.delta(),g.pause())
};
this.resume=function(){
this.paused=!1;
g&&g.unpause();
console.log(g.delta()+" resume ");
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
ig.Tween.Easing.Quadratic.EaseIn=
function(b){
return b*b
};
ig.Tween.Easing.Quadratic.EaseOut=function(b){
return-b*(b-2)
};
ig.Tween.Easing.Quadratic.EaseInOut=function(b){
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
return-(--b*b*b*
b-1)
};
ig.Tween.Easing.Quartic.EaseInOut=function(b){
return 1>(b*=2)?0.5*b*b*b*b:-0.5*((b-=2)*b*b*b-2)
};
ig.Tween.Easing.Quintic.EaseIn=function(b){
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
ig.Tween.Easing.Sinusoidal.EaseInOut=
function(b){
return-0.5*(Math.cos(Math.PI*b)-1)
};
ig.Tween.Easing.Exponential.EaseIn=function(b){
return 0==b?0:Math.pow(2,10*(b-1))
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
ig.Tween.Easing.Circular.EaseInOut=
function(b){
return 1>(b/=0.5)?-0.5*(Math.sqrt(1-b*b)-1):0.5*(Math.sqrt(1-(b-=2)*b)+1)
};
ig.Tween.Easing.Elastic.EaseIn=function(b){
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
return d*Math.pow(2,-10*b)*Math.sin(2*
(b-c)*Math.PI/f)+1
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
return 1>
(b*=2)?0.5*b*b*(3.5949095*b-2.5949095):0.5*((b-=2)*b*(3.5949095*b+2.5949095)+2)
};
ig.Tween.Easing.Bounce.EaseIn=function(b){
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
var d=b.length-1,f=d*c,e=Math.floor(f),l=TWEEN.Interpolation.Utils.Linear;
return 0>c?l(b[0],b[1],f):1<c?l(b[d],b[d-1],d-f):l(b[e],b[e+1>d?d:e+1],f-e)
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
console.log(this._tweens.length+" tween length");
if(0===this._tweens.length)return!1;
for(var b=0,d=null;
b<this._tweens.length;
)d=this._tweens[b],d._isPlaying&&(this._systemPausedTweens.push(d),d.pause()),b++;
return!0
},onSystemResume:function(){
if(0===this._systemPausedTweens.length)return!1;
var b=0;
for(console.log(this._systemPausedTweens.length+" rsum length");
b<this._systemPausedTweens.length;
)this._systemPausedTweens[b].resume(),b++;
this._systemPausedTweens=
[];
return!0
},update:function(b,d){
if(0===this._tweens.length)return!1;
var f=0;
for(b=void 0!==b?b:ig.game.tweens.now();
f<this._tweens.length;
)this._tweens[f].update(b)||d?f++:this._tweens.splice(f,1);
return!0
},now:function(){
return Date.now()
}
});
ig.TweenDef=ig.Class.extend({
_ent:null,_valuesStart:{

},_valuesEnd:{

},_valuesStartRepeat:{

},_duration:1E3,_repeat:0,_yoyo:!1,_isPlaying:!1,_reversed:!1,_delayTime:0,_startTime:null,_pauseTime:null,_easingFunction:ig.Tween.Easing.Linear.EaseNone,_interpolationFunction:ig.Tween.Interpolation.Linear,
_chainedTweens:[],_onStartCallback:null,_onStartCallbackFired:!1,_onUpdateCallback:null,_onCompleteCallback:null,_onStopCallback:null,_onPauseCallback:null,_onResumeCallback:null,_currentElapsed:0,init:function(b){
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
if(this._valuesEnd[d]instanceof Array){
if(0===this._valuesEnd[d].length)continue;
this._valuesEnd[d]=[this._object[d]].concat(this._valuesEnd[d])
}void 0!==this._object[d]&&(this._valuesStart[d]=this._object[d],!1===this._valuesStart[d]instanceof Array&&(this._valuesStart[d]*=1),this._valuesStartRepeat[d]=this._valuesStart[d]||0)
}return this
},stop:function(){
if(!this._isPlaying)return this;
ig.game.tweens.remove(this);
this._isPlaying=!1;
null!==this._onStopCallback&&this._onStopCallback.call(this._object,
this._object);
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
null!==this._onResumeCallback&&this._onResumeCallback.call(this._object,
this._object);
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
var d,f,e;
if(b<this._startTime)return!0;
!1===this._onStartCallbackFired&&
(null!==this._onStartCallback&&this._onStartCallback.call(this._object,this._object),this._onStartCallbackFired=!0);
f=(b-this._startTime)/this._duration;
this._currentElapsed=f=1<f?1:f;
e=this._easingFunction(f);
for(d in this._valuesEnd)if(void 0!==this._valuesStart[d]){
var l=this._valuesStart[d]||0,p=this._valuesEnd[d];
p instanceof Array?this._object[d]=this._interpolationFunction(p,e):("string"===typeof p&&(p="+"===p.charAt(0)||"-"===p.charAt(0)?l+parseFloat(p):parseFloat(p)),"number"===typeof p&&
(this._object[d]=l+(p-l)*e))
}null!==this._onUpdateCallback&&this._onUpdateCallback.call(this._object,this._object,e);
if(1===f)if(0<this._repeat){
isFinite(this._repeat)&&this._repeat--;
for(d in this._valuesStartRepeat)"string"===typeof this._valuesEnd[d]&&(this._valuesStartRepeat[d]=_valuesStartRepeat[d]+parseFloat(_valuesEnd[d])),this._yoyo&&(f=this._valuesStartRepeat[d],this._valuesStartRepeat[d]=this._valuesEnd[d],this._valuesEnd[d]=f),this._valuesStart[d]=this._valuesStartRepeat[d];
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
var f=b.length-1,e=f*d,l=Math.floor(e),p=ig.Tween.Interpolation.Utils.Linear;
return 0>d?p(b[0],b[1],e):
1<d?p(b[f],b[f-1],f-e):p(b[l],b[l+1>f?f:l+1],e-l)
},Bezier:function(b,d){
for(var f=0,e=b.length-1,l=Math.pow,p=ig.Tween.Interpolation.Utils.Bernstein,q=0;
q<=e;
q++)f+=l(1-d,e-q)*l(d,q)*b[q]*p(e,q);
return f
},CatmullRom:function(b,d){
var f=b.length-1,e=f*d,l=Math.floor(e),p=ig.Tween.Interpolation.Utils.CatmullRom;
return b[0]===b[f]?(0>d&&(l=Math.floor(e=f*(1+d))),p(b[(l-1+f)%f],b[l],b[(l+1)%f],b[(l+2)%f],e-l)):0>d?b[0]-(p(b[0],b[0],b[1],b[1],-e)-b[0]):1<d?b[f]-(p(b[f],b[f],b[f-1],b[f-1],e-f)-b[f]):p(b[l?
l-1:0],b[l],b[f<l+1?f:l+1],b[f<l+2?f:l+2],e-l)
},Utils:{
Linear:function(b,d,f){
return(d-b)*f+b
},Bernstein:function(b,d){
var f=ig.Tween.Interpolation.Utils.Factorial;
return f(b)/f(d)/f(b-d)
},Factorial:function(c){
var d=1;
if(b[c])return b[c];
for(var f=c;
1<f;
f--)d*=f;
return b[c]=d
},CatmullRom:function(b,d,f,e,l){
b=0.5*(f-b);
e=0.5*(e-d);
var p=l*l;
return(2*d-2*f+b+e)*l*p+(-3*d+3*f-2*b-e)*p+b*l+d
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

ig.module("plugins.math.sat").defines(function(){
ig.SAT=ig.Class.extend({
init:function(){

},mtvForShapeIntersect:function(b,c){
var d=1E4,f=null,e=[],l=[];
if(b.isCircle()&&c.isCircle())e.push(b.center.subtract(c.center).normalized());
else if(c.isCircle()||b.isCircle()){
if(b.isCircle()){
var p=c;
c=b;
b=p
}for(var q=b.pointList[0],g=c.center.manhattanDistance(q),p=1;
p<b.pointList.length;
p++){
var m=b.pointList[p],n=c.center.manhattanDistance(m);
n<g&&(g=n,q=m)
}l.push(c.center.subtract(q).normalized())
}else e=b.getNormalizedAxes(),
l=c.getNormalizedAxes();
for(p=0;
p<e.length;
p++){
var q=e[p],n=b.project(q),r=c.project(q);
if(n.overlap(r)){
g=n.getOverlap(r);
if(n.contains(r)||r.contains(n))m=Math.abs(n.min-r.min),n=Math.abs(n.max-r.max),g=m<n?g+m:g+n;
g<d&&(d=g,f=q)
}else return null
}for(p=0;
p<l.length;
p++)if(q=l[p],n=b.project(q),r=c.project(q),n.overlap(r)){
g=n.getOverlap(r);
if(n.contains(r)||r.contains(n))m=Math.abs(n.min-r.min),n=Math.abs(n.max-r.max),g=m<n?g+m:g+n;
g<d&&(d=g,f=q)
}else return null;
return new ig.SAT.MTV(f,d)
},simpleShapeIntersect:function(b,
c){
var d=[],f=[];
if(b.isCircle()&&c.isCircle())d.push(b.center.subtract(c.center).normalized());
else if(c.isCircle()||b.isCircle()){
if(b.isCircle()){
var e=c;
c=b;
b=e
}for(var l=b.pointList[0],p=c.center.manhattanDistance(l),e=1;
e<b.pointList.length;
e++){
var q=b.pointList[e],g=c.center.manhattanDistance(q);
g<p&&(p=g,l=q)
}f.push(c.center.subtract(l).normalized())
}else d=b.getNormalizedAxes(),f=c.getNormalizedAxes();
for(e=0;
e<d.length;
e++)if(p=d[e],l=b.project(p),p=c.project(p),!l.overlap(p))return!1;

for(e=0;
e<f.length;
e++)if(p=f[e],l=b.project(p),p=c.project(p),!p.overlap(l))return!1;
return!0
}
});
ig.SAT.Vector2D=ig.Class.extend({
x:0,y:0,init:function(b,c){
this.x=b;
this.y=c
},subtract:function(b){
return new ig.SAT.Vector2D(this.x-b.x,this.y-b.y)
},getNormal:function(){
return new ig.SAT.Vector2D(-this.y,this.x)
},getNormalizedNormal:function(){
return(new ig.SAT.Vector2D(-this.y,this.x)).normalized()
},normalized:function(){
var b=Math.sqrt(this.x*this.x+this.y*this.y);
return 0==b?new ig.SAT.Vector2D(0,
0):new ig.SAT.Vector2D(this.x/b,this.y/b)
},distance:function(b){
var c=b.x-this.x;
b=b.y-this.y;
return Math.sqrt(c*c+b*b)
},manhattanDistance:function(b){
var c=b.x-this.x;
b=b.y-this.y;
return c*c+b*b
},dotProduct:function(b){
return this.x*b.x+this.y*b.y
},crossProduct:function(b){
return this.x*b.y-this.y*b.x
},getAngle:function(b){
return Math.atan2(this.crossProduct(b),this.dotProduct(b))
}
});
ig.SAT.Shape=ig.Class.extend({
pointList:[],center:null,init:function(b){
this.pointList=[];
for(var c=0;
c<b.length;
c++){
var d=
b[c];
this.pointList.push(new ig.SAT.Vector2D(d.x,d.y))
}
},isCircle:function(){
return!1
},getAxes:function(){
var b=[];
if(1>=this.pointList.length)return b;
if(2==this.pointList.length){
var c=this.pointList[0],d=this.pointList[1],c=c.subtract(d),c=c.getNormal();
(0!=c.x||0!=c.y)&&b.push(c);
return b
}for(var f=0;
f<this.pointList.length;
f++)c=this.pointList[f],d=this.pointList[f+1==this.pointList.length?0:f+1],c=c.subtract(d),c=c.getNormal(),(0!=c.x||0!=c.y)&&b.push(c);
return b
},getNormalizedAxes:function(){
for(var b=
[],c=0;
c<this.pointList.length;
c++){
var d=this.pointList[c].subtract(this.pointList[c+1==this.pointList.length?0:c+1]).getNormalizedNormal();
(0!=d.x||0!=d.y)&&b.push(d)
}return b
},project:function(b){
return new ig.SAT.Projection(this.pointList,b)
}
});
ig.SAT.Circle=ig.SAT.Shape.extend({
center:null,radius:0,init:function(b,c){
this.center=new ig.SAT.Vector2D(b.x,b.y);
this.radius=c
},isCircle:function(){
return!0
},getAxes:function(){
return[]
},getNormalizedAxes:function(){
return[]
},project:function(b){
var c=
new ig.SAT.Projection([],b);
b=this.center.dotProduct(b);
c.min=b-this.radius;
c.max=b+this.radius;
return c
}
});
ig.SAT.Projection=ig.Class.extend({
min:null,max:null,init:function(b,c){
if(!b||0>=b.length)return this;
this.min=b[0].dotProduct(c);
this.max=b[0].dotProduct(c);
for(var d=1;
d<b.length;
d++){
var f=b[d].dotProduct(c);
this.min>f&&(this.min=f);
f>this.max&&(this.max=f)
}
},overlap:function(b){
return!(this.max<b.min||b.max<this.min)
},getOverlap:function(b){
var c=this.max-b.min;
b=b.max-this.min;
b<c&&(c=
b);
return c
},contains:function(b){
var c=this.max-this.min;
if(b.max-b.min<c){
var d=this.max-b.min;
0>=d&&(d=b.max-this.min);
if(d>=c)return!0
}return!1
}
});
ig.SAT.MTV=ig.Class.extend({
axis:null,overlapAmount:0,init:function(b,c){
this.axis=b;
this.overlapAmount=c
}
})
});
ig.baked=!0;

ig.module("plugins.data.color-rgb").defines(function(){
ColorRGB=function(b,c,d,f){
this.r=b||0;
this.g=c||0;
this.b=d||0;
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
},createClickableOutboundLayer:function(b,c,d,f){
var e=ig.$new("div");
e.id=b;
document.body.appendChild(e);
e=$("#"+e.id);
e.css("float","left");
e.css("position","absolute");
if(ig.ua.mobile){
var l=window.innerHeight/mobileHeight,p=window.innerWidth/
mobileWidth;
e.css("left",this.pos.x*p);
e.css("top",this.pos.y*l);
e.css("width",this.size.x*p);
e.css("height",this.size.y*l)
}else l=w/2-destW/2,p=h/2-destH/2,console.log(l,p),e.css("left",l+this.pos.x*multiplier),e.css("top",p+this.pos.y*multiplier),e.css("width",this.size.x*multiplier),e.css("height",this.size.y*multiplier);
f?e.html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):e.html("<a href='"+c+"'><img style='width:100%;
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
collides:ig.Entity.COLLIDES.NEVER,type:ig.Entity.TYPE.A,size:new Vector2(48,48),fillColor:null,zIndex:95E3,bolSound:!0,init:function(b,c,d){
this.parent(b,c,d);
!ig.global.wm&&!isNaN(d.zIndex)&&(this.zIndex=d.zIndex)
},draw:function(){
this.parent()
},clicked:function(){
this.bolSound&&ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.clickSound)
},
clicking:function(){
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
var c="more-games",d="www.google.com",f=!1;
b.div_layer_name&&(c=b.div_layer_name);
b.link&&(d=b.link);
b.newWindow&&(f=b.newWindow);
this.createClickableLayer(c,d,f)
},createClickableLayer:function(b,
c,d){
this.identifier=b;
var f=ig.domHandler.getElementById("#"+b);
f?(ig.domHandler.show(f),ig.domHandler.attr(f,"href",c)):this.createClickableOutboundLayer(b,c,this.invisImagePath,d)
},update:function(b,c){
this.pos.x===b&&this.pos.y===c||(ig.sizeHandler.dynamicClickableEntityDivs[this.identifier]={

},ig.sizeHandler.dynamicClickableEntityDivs[this.identifier].width=this.size.x,ig.sizeHandler.dynamicClickableEntityDivs[this.identifier].height=this.size.y,ig.sizeHandler.dynamicClickableEntityDivs[this.identifier].entity_pos_x=
this.pos.x,ig.sizeHandler.dynamicClickableEntityDivs[this.identifier].entity_pos_y=this.pos.y)
},createClickableOutboundLayer:function(b,c,d,f){
var e=ig.domHandler.create("div");
ig.domHandler.attr(e,"id",b);
var l=ig.domHandler.create("a");
f?(ig.domHandler.attr(l,"href",c),ig.domHandler.attr(l,"target","_blank")):ig.domHandler.attr(l,"href",c);
c=ig.domHandler.create("img");
ig.domHandler.css(c,{
width:"100%",height:"100%"
});
ig.domHandler.attr(c,"src",d);
d=Math.min(ig.sizeHandler.scaleRatioMultiplier.x,
ig.sizeHandler.scaleRatioMultiplier.y);
if(ig.ua.mobile){
f=ig.domHandler.getElementById("#canvas");
var p=ig.domHandler.getOffsets(f);
f=p.left;
p=p.top;
if(ig.sizeHandler.disableStretchToFitOnMobileFlag){
f=Math.floor(f+this.pos.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px";
var p=Math.floor(p+this.pos.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px",q=Math.floor(this.size.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px";
d=Math.floor(this.size.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px"
}else f=Math.floor(this.pos.x*
ig.sizeHandler.sizeRatio.x)+"px",p=Math.floor(this.pos.y*ig.sizeHandler.sizeRatio.y)+"px",q=Math.floor(this.size.x*ig.sizeHandler.sizeRatio.x)+"px",d=Math.floor(this.size.y*ig.sizeHandler.sizeRatio.y)+"px"
}else f=ig.domHandler.getElementById("#canvas"),p=ig.domHandler.getOffsets(f),f=p.left,p=p.top,ig.sizeHandler.enableStretchToFitOnDesktopFlag?(f=Math.floor(f+this.pos.x*ig.sizeHandler.sizeRatio.x)+"px",p=Math.floor(p+this.pos.y*ig.sizeHandler.sizeRatio.y)+"px",q=Math.floor(this.size.x*ig.sizeHandler.sizeRatio.x)+
"px",d=Math.floor(this.size.y*ig.sizeHandler.sizeRatio.y)+"px"):(f=Math.floor(f+this.pos.x*d)+"px",p=Math.floor(p+this.pos.y*d)+"px",q=Math.floor(this.size.x*d)+"px",d=Math.floor(this.size.y*d)+"px");
ig.domHandler.css(e,{
"float":"left",position:"absolute",left:f,top:p,width:q,height:d,"z-index":3
});
ig.domHandler.addEvent(e,"mousemove",ig.input.mousemove.bind(ig.input),!1);
ig.domHandler.appendChild(l,c);
ig.domHandler.appendChild(e,l);
ig.domHandler.appendToBody(e);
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
type:ig.Entity.TYPE.A,gravityFactor:0,size:{
x:154,y:63
},posImageOffset:{
x:-38,y:-15
},zIndex:75,clickableLayer:null,link:null,newWindow:!1,div_layer_name:"more-games",name:"moregames",alpha:1,enabled:!0,SAT:null,txtButton:"more",init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.div_layer_name=d.div_layer_name?
d.div_layer_name:"more-games",_SETTINGS.MoreGames.Enabled?(_SETTINGS.MoreGames.Link&&(this.link=_SETTINGS.MoreGames.Link),_SETTINGS.MoreGames.NewWindow&&(this.newWindow=_SETTINGS.MoreGames.NewWindow)):this.kill(),this.vertices=[{
x:this.pos.x+0+this.posImageOffset.x,y:this.pos.y+98+this.posImageOffset.y
},{
x:this.pos.x+30+this.posImageOffset.x,y:this.pos.y+48+this.posImageOffset.y
},{
x:this.pos.x+223+this.posImageOffset.x,y:this.pos.y+0+this.posImageOffset.y
},{
x:this.pos.x+194+this.posImageOffset.x,
y:this.pos.y+50+this.posImageOffset.y
}],this.SAT=this.getSAT())
},getSAT:function(){
this.vertices=[{
x:this.pos.x+0+this.posImageOffset.x,y:this.pos.y+98+this.posImageOffset.y
},{
x:this.pos.x+30+this.posImageOffset.x,y:this.pos.y+48+this.posImageOffset.y
},{
x:this.pos.x+223+this.posImageOffset.x,y:this.pos.y+0+this.posImageOffset.y
},{
x:this.pos.x+194+this.posImageOffset.x,y:this.pos.y+50+this.posImageOffset.y
}];
return new ig.SAT.Shape(this.vertices)
},doneTween:function(){
_SETTINGS.MoreGames.Enabled?this.clickableLayer=
new ClickableDivLayer(this):this.kill()
},draw:function(){
var b=ig.system.context;
b.save();
b.globalAlpha=this.alpha;
b.beginPath();
b.moveTo(this.pos.x+0+this.posImageOffset.x,this.pos.y+98+this.posImageOffset.y);
b.lineTo(this.pos.x+30+this.posImageOffset.x,this.pos.y+48+this.posImageOffset.y);
b.lineTo(this.pos.x+223+this.posImageOffset.x,this.pos.y+0+this.posImageOffset.y);
b.lineTo(this.pos.x+194+this.posImageOffset.x,this.pos.y+50+this.posImageOffset.y);
b.closePath();
b.fillStyle="#033542";
b.fill();

b.restore();
b.save();
b.globalAlpha=this.alpha;
b.font="24px barberino";
b.fillStyle="#0B715F";
b.textAlign="center";
var c=this.pos.x+104+this.posImageOffset.x,d=this.pos.y+63+this.posImageOffset.y;
b.translate(c,d);
b.rotate(-12*Math.PI/180);
b.translate(-c,-d);
b.fillText(_STRINGS.Button.BtnMore,c,d);
b.restore();
b.save();
b.globalAlpha=this.alpha;
b.font="24px barberino";
b.fillStyle="#FFFFFF";
b.textAlign="center";
c=this.pos.x+99+this.posImageOffset.x;
d=this.pos.y+56+this.posImageOffset.y;
b.translate(c,d);

b.rotate(-12*Math.PI/180);
b.translate(-c,-d);
b.fillText(_STRINGS.Button.BtnMore,c,d);
b.restore()
},show:function(){
var b=ig.domHandler.getElementById("#"+this.div_layer_name);
b&&ig.domHandler.show(b)
},hide:function(){
var b=ig.domHandler.getElementById("#"+this.div_layer_name);
b&&ig.domHandler.hide(b)
},clicked:function(){

},clicking:function(){

},released:function(){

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
for(var f=0,e=1;
48>=e;
e+=1)b.lineTo(0+800*Math.cos(2*e*Math.PI/48),0+800*Math.sin(2*e*Math.PI/48)),f++,2==f&&(f=0,b.lineTo(0,0));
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
checkAgainst:ig.Entity.TYPE.BOTH,size:new Vector2(1,1),isFirstPressed:!1,isPressed:!1,isReleased:!1,isHovering:!1,hoveringItem:null,objectArray:[],clickedObjectList:[],ignorePause:!0,zIndex:5500,SAT:null,getSAT:function(){
return new ig.SAT.Shape([{
x:this.pos.x,y:this.pos.y
}])
},check:function(b){
b.enabled?b.SAT?(this.SAT=this.getSAT(),ig.game.sat.simpleShapeIntersect(this.SAT,b.SAT)&&this.objectArray.push(b)):
this.objectArray.push(b):this.objectArray.push(b)
},clickObject:function(b){
this.isFirstPressed&&"function"==typeof b.clicked&&(b.clicked(),this.addToClickedObjectList(b));
this.isPressed&&!this.isReleased&&"function"==typeof b.clicking&&b.clicking();
this.isReleased&&"function"==typeof b.released&&(b.released(),this.removeFromClickedObjectList(b))
},refreshPos:function(){
this.pos=ig.game.io.getClickPos()
},update:function(){
this.parent();
this.refreshPos();
var b=null,c=-1;
for(a=this.objectArray.length-
1;
-1<a;
a--)this.objectArray[a].zIndex>c&&(c=this.objectArray[a].zIndex,b=this.objectArray[a]);
if(null!=b)null!=this.hoveringItem?this.hoveringItem!=b&&("function"==typeof this.hoveringItem.leave&&this.hoveringItem.leave(),"function"==typeof b.over&&b.over()):"function"==typeof b.over&&b.over(),this.hoveringItem=b,this.clickObject(b),this.objectArray=[];
else if(null!=this.hoveringItem&&"function"==typeof this.hoveringItem.leave&&(this.hoveringItem.leave(),this.hoveringItem=null),this.isReleased){
for(b=
0;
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
var f=this.clickedObjectList[d];
f!=b&&c.push(f)
}this.clickedObjectList=
c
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
var e=ig.$new("div");
e.id=b;
document.body.appendChild(e);
$("#"+e.id).css("float","left");
$("#"+e.id).css("width",this.size.x*multiplier);
$("#"+e.id).css("height",this.size.y*multiplier);
$("#"+e.id).css("position","absolute");
var l=w/2-destW/2,p=h/
2-destH/2;
w==mobileWidth?($("#"+e.id).css("left",this.pos.x),$("#"+e.id).css("top",this.pos.y)):($("#"+e.id).css("left",l+this.pos.x*multiplier),$("#"+e.id).css("top",p+this.pos.y*multiplier));
f?$("#"+e.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+e.id).html("<a href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>");
dynamicClickableEntityDivs[b]={

};
dynamicClickableEntityDivs[b].width=$("#"+e.id).width();
dynamicClickableEntityDivs[b].height=
$("#"+e.id).height();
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

ig.module("game.entities.text-shadow").requires("impact.entity").defines(function(){
EntityTextShadow=ig.Entity.extend({
size:{
x:10,y:10
},zIndex:76,alpha:1,shadowAlpha:1,fontSize:24,shadowColor:"#ffffff",textColor:"#ffffff",txtButton:"lorem",shadowPosition:{
x:3,y:3
},rotate:0,fontType:"barberino",textAlign:"center",mother:null,name:"text-shadow",init:function(b,c,d){
this.parent(b,c,d)
},draw:function(){
this.parent();
var b=ig.system.context;
b.save();
b.globalAlpha=this.shadowAlpha;
b.font=this.fontSize+
"px "+this.fontType;
b.fillStyle=this.shadowColor;
b.textAlign=this.textAlign;
var c=this.pos.x+this.shadowPosition.x,d=this.pos.y+this.shadowPosition.y;
this.mother&&(c+=this.mother.pos.x,d+=this.mother.pos.y);
b.translate(c,d);
b.rotate(this.rotate*Math.PI/180);
b.translate(-c,-d);
b.fillText(this.txtButton,c,d);
b.restore();
b.save();
b.globalAlpha=this.alpha;
b.font=this.fontSize+"px "+this.fontType;
b.fillStyle=this.textColor;
b.textAlign=this.textAlign;
c=this.pos.x;
d=this.pos.y;
this.mother&&(c+=this.mother.pos.x,
d+=this.mother.pos.y);
b.translate(c,d);
b.rotate(this.rotate*Math.PI/180);
b.translate(-c,-d);
b.fillText(this.txtButton,c,d);
b.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-sound").requires("game.entities.buttons.button","game.entities.text-shadow").defines(function(){
EntityButtonSound=EntityButton.extend({
type:ig.Entity.TYPE.A,gravityFactor:0,zIndex:10001,size:{
x:152,y:56
},posSelectX:61,mutetest:!1,ignorePause:!0,name:"soundtest",txtButton:"soundtest",imgBG:new ig.Image("media/graphics/game/button/bg-sound.png"),imgSelect:new ig.Image("media/graphics/game/button/sound-select.png"),mother:null,name:"button-sound",plusAll:{
x:13,
y:25
},tujPosX:0,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.posSelectX=(this.mutetest=ig.game.sessionData[this.name])?61:-3,this.textShadow=ig.game.spawnEntity(EntityTextShadow,this.pos.x-100+this.plusAll.x,this.pos.y+8+this.plusAll.y,{
fontSize:35,shadowColor:"#9FE2C7",txtButton:this.txtButton,zIndex:this.zIndex+1,fontType:"barberino-regular",shadowAlpha:0.5,shadowPosition:{
x:2,y:2
}
}))
},kill:function(){
this.textShadow.kill();
this.parent()
},draw:function(){
this.parent();
this.imgBG.draw(this.pos.x-
12+this.plusAll.x,this.pos.y-28+this.plusAll.y);
this.imgSelect.draw(this.pos.x+this.posSelectX+this.plusAll.x,this.pos.y-19+this.plusAll.y);
var b=ig.system.context;
b.save();
b.font="25px barberino-regular";
b.fillStyle=!1==this.mutetest?"#ffffff":"#000000";
b.textAlign="center";
var c=this.pos.x+31+this.plusAll.x,d=this.pos.y+10+this.plusAll.y;
b.fillText(_STRINGS.Button.BtnOff,c,d);
b.restore();
b.save();
b.font="25px barberino-regular";
b.fillStyle=!0==this.mutetest?"#ffffff":"#000000";
b.textAlign="center";

c=this.pos.x+97+this.plusAll.x;
d=this.pos.y+10+this.plusAll.y;
b.fillText(_STRINGS.Button.BtnOn,c,d);
b.restore()
},clicked:function(){
if(this.mother&&this.mother.enabled||null==this.mother)ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.clickSound),ig.game.pointer.pos.x>this.pos.x+this.size.x/2?("sound"==this.name?ig.soundHandler.unmuteSFX():ig.soundHandler.unmuteBGM(),this.mutetest=!0,this.tujPosX=61):("sound"==this.name?ig.soundHandler.muteSFX():ig.soundHandler.muteBGM(),this.mutetest=
!1,this.tujPosX=-3),ig.game.sessionData[this.name]=this.mutetest
},update:function(){
0<this.tujPosX?(this.posSelectX+=20,this.posSelectX>=this.tujPosX&&(this.posSelectX=this.tujPosX,this.tujPosX=0)):0>this.tujPosX&&(this.posSelectX-=20,this.posSelectX<=this.tujPosX&&(this.posSelectX=this.tujPosX,this.tujPosX=0))
},clicking:function(){

},released:function(){

}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-menu").requires("game.entities.buttons.button").defines(function(){
EntityButtonMenu=EntityButton.extend({
collides:ig.Entity.COLLIDES.NEVER,type:ig.Entity.TYPE.A,gravityFactor:0,size:{
x:223,y:98
},textPosition:{
x:99,y:56
},shadowPosition:{
x:104,y:63
},zIndex:750,txtButton:"",textColor:"#FFFFFF",buttonColor:"#033542",shadowColor:"#0B715F",fontSize:24,posInlineButton:{
x:53,y:90
},zIndex:76,isClicked:!1,enabled:!0,vertices:[],alpha:0,alphaShadow:1,clickCallBackContext:null,
releasedCallBack:null,clickingCallBack:null,clickCallBack:null,SAT:null,mother:null,name:"button-menu",init:function(b,c,d){
this.parent(b,c,d);
this.vertices=[{
x:this.pos.x+0,y:this.pos.y+this.size.y
},{
x:this.pos.x+this.posInlineButton.x,y:this.pos.y+this.size.y-this.posInlineButton.y
},{
x:this.pos.x+this.size.x,y:this.pos.y+0
},{
x:this.pos.x+this.size.x-this.posInlineButton.x,y:this.pos.y+this.posInlineButton.y
}];
this.SAT=this.getSAT()
},getSAT:function(){
this.vertices=[{
x:this.pos.x+0,y:this.pos.y+
this.size.y
},{
x:this.pos.x+this.posInlineButton.x,y:this.pos.y+this.size.y-this.posInlineButton.y
},{
x:this.pos.x+this.size.x,y:this.pos.y+0
},{
x:this.pos.x+this.size.x-this.posInlineButton.x,y:this.pos.y+this.posInlineButton.y
}];
return new ig.SAT.Shape(this.vertices)
},update:function(){
this.parent();
this.enabled&&(this.SAT=this.getSAT())
},draw:function(){
this.parent();
var b=ig.system.context;
this.isClicked&&(b.save(),b.globalAlpha=this.alphaShadow,b.beginPath(),b.moveTo(this.pos.x+0+5,7+this.pos.y+
this.size.y),b.lineTo(this.pos.x+this.posInlineButton.x+5,7+this.pos.y+this.size.y-this.posInlineButton.y),b.lineTo(this.pos.x+this.size.x+5,7+this.pos.y+0),b.lineTo(this.pos.x+this.size.x-this.posInlineButton.x+5,this.pos.y+this.posInlineButton.y+7),b.closePath(),b.fillStyle="#FFFFFF",b.fill(),b.restore(),0<this.alphaShadow&&(this.alphaShadow-=0.05),0>this.alphaShadow&&(this.alphaShadow=1,this.clickCallBack.apply(this.clickCallBackContext,[]),this.isClicked=ig.game.tweening=!1,this.pos.x-=2,this.pos.y-=
2));
b.save();
b.globalAlpha=this.alpha;
b.beginPath();
b.moveTo(this.pos.x+0,this.pos.y+this.size.y);
b.lineTo(this.pos.x+this.posInlineButton.x,this.pos.y+this.size.y-this.posInlineButton.y);
b.lineTo(this.pos.x+this.size.x,this.pos.y+0);
b.lineTo(this.pos.x+this.size.x-this.posInlineButton.x,this.pos.y+this.posInlineButton.y);
b.closePath();
b.fillStyle=this.buttonColor;
b.fill();
b.restore();
b.save();
b.globalAlpha=this.alpha;
b.font=this.fontSize+"px barberino";
b.fillStyle=this.shadowColor;
b.textAlign="center";

var c=this.pos.x+this.shadowPosition.x+this.textPosition.x,d=this.pos.y+this.shadowPosition.y+this.textPosition.y;
b.translate(c,d);
b.rotate(-12*Math.PI/180);
b.translate(-c,-d);
b.fillText(this.txtButton,c,d);
b.restore();
b.save();
b.globalAlpha=this.alpha;
b.font=this.fontSize+"px barberino";
b.fillStyle=this.textColor;
b.textAlign="center";
c=this.pos.x+this.textPosition.x;
d=this.pos.y+this.textPosition.y;
b.translate(c,d);
b.rotate(-12*Math.PI/180);
b.translate(-c,-d);
b.fillText(this.txtButton,c,d);
b.restore()
},
clicked:function(){
if((this.mother&&this.mother.enabled||null==this.mother)&&this.enabled&&this.clickCallBack&&!1==ig.game.tweening)this.isClicked=!0,this.parent(),ig.game.tweening=!0,this.pos.x+=2,this.pos.y+=2
},clicking:function(){

},released:function(){

}
})
});
ig.baked=!0;

ig.module("game.entities.controllers.setting-control").requires("impact.entity","game.entities.text-shadow","game.entities.buttons.button-more-games","game.entities.buttons.button-sound","game.entities.buttons.button-menu").defines(function(){
EntitySettingControl=ig.Entity.extend({
imgBG:new ig.Image("media/graphics/game/bg/bg-setting.png"),txtButton:"PAUSE",idSetting:"PAUSE",zIndex:80,enabled:!0,textShadow:null,btnSound:null,btnMusic:null,btnHome:null,btnResume:null,btnReset:null,btnOK:null,init:function(b,
c,d){
this.parent(b,c,d);
this.textShadow=ig.game.spawnEntity(EntityTextShadow,ig.system.width/2,151,{
textColor:"#F39230",fontSize:54,txtButton:this.txtButton,fontType:"barberino-regular",zIndex:this.zIndex+1
});
this.btnSound=ig.game.spawnEntity(EntityButtonSound,ig.system.width/2-13,196,{
name:"sound",txtButton:_STRINGS.Button.BtnSound,zIndex:this.zIndex+1,mother:this
});
this.btnMusic=ig.game.spawnEntity(EntityButtonSound,ig.system.width/2-13,276,{
name:"music",txtButton:_STRINGS.Button.BtnMusic,zIndex:this.zIndex+
1,mother:this
});
"PAUSE"==this.idSetting?(this.btnHome=ig.game.spawnEntity(EntityButtonImage,ig.system.width/2+50,382,{
img:new ig.Image("media/graphics/game/button/pause-home.png"),zIndex:this.zIndex+1,ignorePause:!0,clickCallBackContext:this,clickCallBack:function(){
ig.game.paused=!1;
ig.Timer.timeScale=1;
ig.game.director.jumpTo(LevelMainmenu)
},mother:this
}),this.btnResume=ig.game.spawnEntity(EntityButtonImage,ig.system.width/2-10,382,{
img:new ig.Image("media/graphics/game/button/pause-play.png"),
clickCallBackContext:this,zIndex:this.zIndex+1,ignorePause:!0,clickCallBack:function(){
ig.game.paused=!1;
ig.Timer.timeScale=1;
this.hide()
},mother:this
}),this.btnReset=ig.game.spawnEntity(EntityButtonImage,ig.system.width/2-70,382,{
img:new ig.Image("media/graphics/game/button/pause-reset.png"),clickCallBackContext:this,ignorePause:!0,zIndex:this.zIndex+1,clickCallBack:function(){
ig.game.paused=!1;
ig.Timer.timeScale=1;
ig.game.director.jumpTo(LevelGame)
},mother:this
})):this.btnOK=ig.game.spawnEntity(EntityButtonMenu,
(ig.system.width-172)/2,349,{
txtButton:_STRINGS.Button.BtnOK,size:{
x:172,y:103
},buttonColor:"#551C91",shadowColor:"#445F96",fontSize:35,zIndex:this.zIndex+1,alpha:1,textPosition:{
x:86,y:64
},shadowPosition:{
x:6,y:5
},posInlineButton:{
x:42,y:70
},clickCallBackContext:this,clickCallBack:this.onClickBack,mother:this
});
ig.game.sortEntitiesDeferred()
},show:function(){
this.enabled=!0;
this.zIndex=2E4;
this.textShadow.zIndex=this.zIndex+1;
this.btnSound.zIndex=this.zIndex+1;
this.btnSound.textShadow.zIndex=this.zIndex+
1;
this.btnMusic.zIndex=this.zIndex+1;
this.btnMusic.textShadow.zIndex=this.zIndex+1;
"SETTINGS"==this.idSetting?this.btnOK.zIndex=this.zIndex+1:(this.btnHome.zIndex=this.zIndex+1,this.btnResume.zIndex=this.zIndex+1,this.btnReset.zIndex=this.zIndex+1);
ig.game.sortEntitiesDeferred()
},hide:function(){
this.enabled=!1;
this.zIndex=0;
this.textShadow.zIndex=this.zIndex+1;
this.btnSound.zIndex=this.zIndex+1;
this.btnSound.textShadow.zIndex=this.zIndex+1;
this.btnMusic.zIndex=this.zIndex+1;
this.btnMusic.textShadow.zIndex=
this.zIndex+1;
"SETTINGS"==this.idSetting?this.btnOK.zIndex=this.zIndex+1:(this.btnHome.zIndex=this.zIndex+1,this.btnResume.zIndex=this.zIndex+1,this.btnReset.zIndex=this.zIndex+1);
ig.game.sortEntitiesDeferred()
},onClickBack:function(){
0<ig.game.getEntitiesByType(EntityButtonMoreGames).length&&ig.game.getEntitiesByType(EntityButtonMoreGames)[0].show();
ig.game.saveAll();
this.killAll()
},killAll:function(){
this.textShadow.kill();
this.btnSound.kill();
this.btnMusic.kill();
this.btnHome&&this.btnHome.kill();

this.btnResume&&this.btnResume.kill();
this.btnReset&&this.btnReset.kill();
this.btnOK&&this.btnOK.kill();
this.kill()
},draw:function(){
this.parent();
if(this.enabled){
var b=ig.system.context;
b.save();
b.drawImage(this.imgBG.data,0,0,this.imgBG.width,this.imgBG.height,-2,0,ig.system.width+2,ig.system.height);
b.restore();
b.save();
b.strokeStyle="#ffffff";
b.globalAlpha=0.2;
b.lineWidth=5;
b.beginPath();
this.drawPolygon(b,ig.system.width/2,ig.system.height/2,248,215,6);
b.closePath();
b.stroke();
b.restore();
b.save();

b.fillStyle="PAUSE"==this.idSetting?"#551C91":"#FF1D43";
b.globalAlpha=0.3;
b.beginPath();
this.drawPolygon(b,ig.system.width/2,ig.system.height/2,234.5,203,6);
b.closePath();
b.fill();
b.restore();
b.save();
"PAUSE"==this.idSetting?(b.translate(394,116),b.fillStyle="#3AB2EF"):(b.translate(375,120),b.fillStyle="#FF1D43");
b.rotate(45*Math.PI/180);
b.fillRect(0,0,25,25);
b.restore()
}
},drawPolygon:function(b,c,d,f,e,l){
if(!(3>l)){
e=2*Math.PI/l;
b.translate(c,d);
b.rotate(90*Math.PI/180);
b.moveTo(f,0);
for(c=1;
c<
l;
c++)b.lineTo(f*Math.cos(e*c),f*Math.sin(e*c))
}
}
})
});
ig.baked=!0;

ig.module("game.entities.controllers.main-menu-control").requires("impact.entity","game.entities.text-shadow","game.entities.controllers.setting-control","game.entities.buttons.button-more-games","game.entities.buttons.button-menu").defines(function(){
EntityMainMenuControl=ig.Entity.extend({
imgBG:new ig.Image("media/graphics/splash/desktop/cover.png"),imgChar:new ig.Image("media/graphics/splash/loading/load-char.png"),imgTitle:new ig.Image("media/graphics/splash/loading/title.png"),xChar:-270,yTitle:-250,
tweenPos:200,btnSetting:null,btnMore:null,btnPlay:null,zIndex:50,init:function(b,c,d){
this.parent(b,c,d);
this.btnMore=ig.game.spawnEntity(EntityButtonMoreGames,486+this.tweenPos,439,{
alpha:0
});
this.btnPlay=ig.game.spawnEntity(EntityButtonMenu,441+this.tweenPos,339,{
txtButton:_STRINGS.Button.BtnPlay,size:{
x:248,y:139
},buttonColor:"#FF1D43",shadowColor:"#BC6060",fontSize:60,textPosition:{
x:149,y:80
},shadowPosition:{
x:6,y:5
},posInlineButton:{
x:53,y:90
},clickCallBackContext:this,clickCallBack:this.onClickPlay,
zIndex:77
});
this.btnSetting=ig.game.spawnEntity(EntityButtonMenu,406+this.tweenPos,290,{
txtButton:_STRINGS.Button.BtnSetting,size:{
x:219,y:115
},buttonColor:"#551C91",shadowColor:"#445F96",fontSize:35,textPosition:{
x:104,y:67
},shadowPosition:{
x:6,y:5
},posInlineButton:{
x:42,y:72
},clickCallBackContext:this,clickCallBack:this.onClickSetting,zIndex:75
});
this.tween({
xChar:180,yTitle:30
},0.8,{
easing:ig.Tween.Easing.Back.EaseOut,delay:0
}).start();
this.tween({
btnSetting:{
pos:{
x:406
},alpha:1
}
},0.7,{
easing:ig.Tween.Easing.Back.EaseOut,
delay:0.5
}).start();
this.tween({
btnPlay:{
pos:{
x:441
},alpha:1
}
},0.7,{
easing:ig.Tween.Easing.Back.EaseOut,delay:0.7
}).start();
this.tween({
btnMore:{
pos:{
x:486
},alpha:1
}
},0.7,{
onComplete:function(){
this.btnMore.doneTween()
}.bind(this),easing:ig.Tween.Easing.Back.EaseOut,delay:0.9
}).start()
},onClickSetting:function(){
1>ig.game.getEntitiesByType(EntitySettingControl).length&&(this.setting=ig.game.spawnEntity(EntitySettingControl,0,0,{
txtButton:_STRINGS.Button.BtnSetting,idSetting:"SETTINGS"
}),this.setting.show(),
this.btnMore.hide())
},onClickPlay:function(){
1>ig.game.getEntitiesByType(EntitySettingControl).length&&ig.game.director.jumpTo(LevelTask)
},update:function(){
this.parent()
},draw:function(){
this.parent();
this.imgBG.draw(0,0);
this.imgChar.draw(this.xChar,7);
this.imgTitle.draw(414,this.yTitle)
}
})
});
ig.baked=!0;
ig.module("game.levels.mainmenu").requires("impact.image","game.entities.controllers.main-menu-control").defines(function(){
LevelMainmenu={
entities:[{
type:"EntityMainMenuControl",x:0,y:0
}],layer:[]
}
});

ig.baked=!0;

ig.module("game.entities.buttons.button-image").requires("game.entities.buttons.button").defines(function(){
EntityButtonImage=EntityButton.extend({
collides:ig.Entity.COLLIDES.NEVER,type:ig.Entity.TYPE.A,size:new Vector2(39,44),fillColor:null,zIndex:76,img:new ig.Image("media/graphics/game/button/home.png"),isClicked:!1,imgScale:1,alphaShadow:1,clickCallBack:null,clickCallBackContext:null,mother:null,name:"button-image",buttonScale:1,init:function(b,c,d){
this.parent(b,c,d)
},draw:function(){
this.parent();
var b=
ig.system.context;
this.isClicked&&(b.save(),b.globalAlpha=this.alphaShadow,b.drawImage(this.img.data,0,0,this.img.width,this.img.height,this.pos.x+(this.img.width-this.img.width*this.imgScale)/2,this.pos.y+(this.img.height-this.img.height*this.imgScale)/2,this.img.width*this.imgScale,this.img.height*this.imgScale),b.restore());
b.save();
b.drawImage(this.img.data,0,0,this.img.width-2,this.img.height-2,this.pos.x,this.pos.y,this.img.width*this.buttonScale,this.img.height*this.buttonScale);
b.restore()
},
update:function(){
this.parent();
this.isClicked&&(2>this.imgScale&&(this.imgScale+=0.1),0<this.alphaShadow&&(this.alphaShadow-=0.1),0>this.alphaShadow&&(this.alphaShadow=1,this.isClicked=!1,this.clickCallBack.apply(this.clickCallBackContext,[]),ig.game.tweening=!1))
},clicked:function(){
if((this.mother&&this.mother.enabled||null==this.mother)&&!1==ig.game.tweening&&!1==this.isClicked)this.parent(),this.isClicked=ig.game.tweening=!0
},clicking:function(){

},released:function(){

}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-level").requires("game.entities.buttons.button").defines(function(){
EntityButtonLevel=EntityButton.extend({
collides:ig.Entity.COLLIDES.NEVER,type:ig.Entity.TYPE.A,size:new Vector2(90,94),fillColor:null,zIndex:76,posStar:[{
x:23,y:61
},{
x:38,y:63
},{
x:53,y:61
}],isClicked:!1,radiusX:1,alpha:1,isLocked:!1,starLevel:0.5,idxLevel:1,lockColor:"#FF1D43",imgLock:new ig.Image("media/graphics/game/button/lock.png"),imgStar:new ig.Image("media/graphics/game/star.png"),name:"button-level",
init:function(b,c,d){
this.parent(b,c,d);
this.radiusX=this.size.x/2;
this.starLevel=ig.game.sessionData.dataGame[this.idxLevel-1].jumStar;
this.isLocked=ig.game.sessionData.dataGame[this.idxLevel-1].lock
},draw:function(){
this.parent();
var b=ig.system.context;
if(this.isLocked){
this.imgLock.draw(this.pos.x+40,this.pos.y-6);
b.save();
b.strokeStyle=this.lockColor;
b.beginPath();
b.translate(this.pos.x+this.size.x/2,this.pos.y+this.size.y/2);
b.rotate(-90*Math.PI/180);
var c=2*Math.PI/6;
b.moveTo(this.size.x/2-
3,10);
for(var d=1;
6>d;
d++)b.lineTo(this.size.x/2*Math.cos(c*d),this.size.x/2*Math.sin(c*d));
b.lineTo(this.size.x/2-3,-10)
}else b.save(),b.strokeStyle="#3EDDDD",b.globalAlpha=this.alpha,b.beginPath(),this.drawPolygon(b,this.pos.x+this.size.x/2,this.pos.y+this.size.y/2,this.radiusX,this.size.y/2,6),b.closePath();
b.stroke();
b.restore();
b.save();
this.isLocked?(b.globalAlpha=0.8,b.fillStyle=this.lockColor):(b.globalAlpha=this.isClicked?0.4:0.2,b.fillStyle="#ffffff");
b.beginPath();
this.drawPolygon(b,this.pos.x+
this.size.x/2,this.pos.y+this.size.y/2,(this.size.x-12)/2,(this.size.y-12)/2,6);
b.closePath();
b.fill();
b.restore();
b.save();
b.font="35px falco";
b.fillStyle=this.isLocked?this.lockColor:"#3EDDDD";
b.textAlign="center";
b.fillText(this.idxLevel,this.pos.x+this.size.x/2,this.pos.y+53);
b.restore();
!1==this.isLocked&&this.drawStar(b)
},drawStar:function(b){
for(var c=1;
3>=c;
c++)c<=this.starLevel?b.drawImage(this.imgStar.data,this.imgStar.width/2,0,this.imgStar.width/2,this.imgStar.height,this.pos.x+this.posStar[c-
1].x,this.pos.y+this.posStar[c-1].y,this.imgStar.width/2,this.imgStar.height):b.drawImage(this.imgStar.data,0,0,this.imgStar.width/2,this.imgStar.height,this.pos.x+this.posStar[c-1].x,this.pos.y+this.posStar[c-1].y,this.imgStar.width/2,this.imgStar.height);
0!=this.starLevel-Math.floor(this.starLevel)&&b.drawImage(this.imgStar.data,this.imgStar.width/2,0,this.imgStar.width/4,this.imgStar.height,this.pos.x+this.posStar[Math.floor(this.starLevel)].x,this.pos.y+this.posStar[Math.floor(this.starLevel)].y,
this.imgStar.width/4,this.imgStar.height)
},update:function(){
this.parent();
if(this.isClicked&&(this.radiusX+=2,this.alpha-=0.05,this.radiusX>1.5*(this.size.x/2)||0>this.alpha))this.alpha=0,this.isClicked=!1,ig.game.tweening=!1,ig.game.selectedLevel=this.idxLevel,ig.game.director.jumpTo(LevelGame)
},clicked:function(){
1>ig.game.getEntitiesByType(EntitySettingControl).length&&!1==ig.game.tweening&&(!1==this.isClicked&&!1==this.isLocked)&&(this.parent(),this.isClicked=ig.game.tweening=!0)
},clicking:function(){

},
released:function(){

},drawPolygon:function(b,c,d,f,e,l){
if(!(3>l)){
e=2*Math.PI/l;
b.translate(c,d);
b.rotate(90*Math.PI/180);
b.moveTo(f,0);
for(c=1;
c<l;
c++)b.lineTo(f*Math.cos(e*c),f*Math.sin(e*c))
}
}
})
});
ig.baked=!0;

ig.module("game.entities.controllers.task-control").requires("impact.entity","game.entities.buttons.button-image","game.entities.buttons.button-level").defines(function(){
EntityTaskControl=ig.Entity.extend({
imgBG:new ig.Image("media/graphics/game/bg/bg-task.png"),imgNext:new ig.Image("media/graphics/game/button/next.png"),imgPrev:new ig.Image("media/graphics/game/button/prev.png"),pageNumber:1,totalLevelPage:15,numRow:6,numCol:4,init:function(b,c,d){
this.parent(b,c,d);
this.btnHome=ig.game.spawnEntity(EntityButtonImage,
54,30,{
img:new ig.Image("media/graphics/game/button/home.png"),clickCallBackContext:this,clickCallBack:this.onClickHome,bolSound:!1
});
this.btnSetting=ig.game.spawnEntity(EntityButtonImage,865,33,{
img:new ig.Image("media/graphics/game/button/setting.png"),clickCallBackContext:this,clickCallBack:this.onClickSetting,bolSound:!1
});
ig.game.selectedLevel>this.totalLevelPage&&(this.pageNumber=2);
this.loadLevel()
},loadLevel:function(){
for(var b=ig.game.getEntitiesByType(EntityButtonLevel),c=0;
c<b.length;
c++)b[c].kill();

for(var b=91*(this.numRow-1),c=109*(this.numCol-1),d=(this.pageNumber-1)*this.totalLevelPage+1,f=1;
f<this.numCol;
f++)for(var e=1;
e<this.numRow;
e++)d<=ig.game.totalLevel&&(this.btnLevel=ig.game.spawnEntity(EntityButtonLevel,91*(e-1)+(ig.system.width-b)/2,109*(f-1)+(ig.system.height-c)/2,{
idxLevel:d
}),d++)
},onClickSetting:function(){
1>ig.game.getEntitiesByType(EntitySettingControl).length&&ig.game.spawnEntity(EntitySettingControl,0,0,{
txtButton:_STRINGS.Button.BtnSetting,idSetting:"SETTINGS"
})
},onClickHome:function(){
1>
ig.game.getEntitiesByType(EntitySettingControl).length&&ig.game.director.jumpTo(LevelMainmenu)
},update:function(){
this.parent();
if(ig.input.pressed("click")&&1>ig.game.getEntitiesByType(EntitySettingControl).length){
var b=ig.game.pointer;
if(b.pos.y>ig.system.height-50){
var c=ig.system.width/2;
1<this.pageNumber&&b.pos.x>c-this.imgPrev.width-20&&b.pos.x<ig.system.width/2-10?(this.pageNumber--,this.loadLevel()):this.pageNumber<Math.ceil(ig.game.totalLevel/this.totalLevelPage)&&b.pos.x<c+20+this.imgNext.width&&
b.pos.x>ig.system.width/2+10&&(this.pageNumber++,this.loadLevel())
}
}
},draw:function(){
this.parent();
this.imgBG.draw(0,0);
var b=ig.system.context;
b.save();
b.font="32px falco";
b.fillStyle="#3EDDDD";
b.textAlign="center";
var c=ig.system.width/2,d=ig.system.height-30,f=b.measureText(this.pageNumber).width;
b.measureText(this.pageNumber);
b.fillText(this.pageNumber,c,d);
b.restore();
1<this.pageNumber&&this.imgPrev.draw(c-f-this.imgPrev.width-10,d-20);
this.pageNumber<Math.ceil(ig.game.totalLevel/this.totalLevelPage)&&
this.imgNext.draw(c+f+10,d-20)
}
})
});
ig.baked=!0;
ig.module("game.levels.task").requires("impact.image","game.entities.controllers.task-control").defines(function(){
LevelTask={
entities:[{
type:"EntityTaskControl",x:0,y:0
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.games.background").requires("impact.entity").defines(function(){
EntityBackground=ig.Entity.extend({
zIndex:2,size:{
x:960,y:540
},imgBG1:new ig.Image("media/graphics/game/bg/bg-game1.png"),imgBG2:new ig.Image("media/graphics/game/bg/bg-game2.png"),imgBG3:new ig.Image("media/graphics/game/bg/bg-game3.png"),offsetBG1:0,maxVel:{
x:1E4,y:1E4
},idxBG:[1,2],name:"background",speed:0,init:function(b,c,d){
this.parent(b,c,d)
},setSpeed:function(b){
this.speed=this.vel.x=b
},update:function(){
ig.game.paused||
(this.offsetBG1-=this.speed*ig.system.tick,this.offsetBG1>this.imgBG1.width&&(this.offsetBG1%=this.imgBG1.width,this.idxBG.splice(0,1),this.idxBG.push(3<this.idxBG[0]+1?1:this.idxBG[0]+1)));
this.parent()
},draw:function(){
this.parent();
this["imgBG"+this.idxBG[0]].draw(Math.floor(-this.offsetBG1),this.pos.y);
this["imgBG"+this.idxBG[1]].draw(Math.floor(-this.offsetBG1+this.imgBG1.width),this.pos.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.games.game-level").requires("impact.entity").defines(function(){
EntityGameLevel=ig.Entity.extend({
waveFormation:[],waveNow:[],init:function(b,c,d){
this.parent(b,c,d);
ig.game.timerStage=-1;
this.setLevel();
-1==ig.game.isTutorial&&this.itemLevel();
this.setTimeAttack()
},setLevel:function(){
var b=[];
switch(ig.game.selectedLevel){
case 1:b=[[{
type:1,posStart:6,posStop:{
x:856,y:416
},hp:1,giveItem:-1,timeDelay:0,timeAttack:1.5,isShield:!1
}],[{
type:1,posStart:6,posStop:{
x:856,y:416
},
hp:1,giveItem:3,timeDelay:0,timeAttack:1,isShield:!0
}],this.randomPosition(2),this.randomPosition(3),this.randomPosition(3)];
break;
case 2:b=[this.randomPosition(2),this.randomPosition(2),this.randomPosition(3),this.randomPosition(3),this.randomPosition(3)];
break;
case 3:b=[this.setFormation(1),this.randomPosition(2),this.setFormation(2),this.randomPosition(3),this.setFormation(1),this.setFormation(2),this.setFormation(50,6,5,1.5)];
break;
case 4:ig.game.timerStage=20;
this.waveFormation=[2,4,3,5,7,1];

b=[this.setFormation(2),this.setFormation(4),this.setFormation(3),this.setFormation(5),this.setFormation(7),this.setFormation(1)];
break;
case 5:ig.game.timerStage=30;
this.waveFormation=[6,3,2,1,4,5];
b=[this.setFormation(6),this.setFormation(3),this.setFormation(2),this.setFormation(1),this.setFormation(4),this.setFormation(5)];
break;
case 6:ig.game.timerStage=40;
this.waveFormation=[1,3,4,5,4,7];
b=[this.setFormation(1),this.setFormation(3),this.setFormation(4),this.setFormation(50,6,7,1.2),this.setFormation(5),
this.setFormation(4),this.setFormation(7)];
break;
case 7:b=[this.setFormation(6),this.setFormation(2),this.setFormation(7),this.setFormation(3),this.setFormation(5),this.setFormation(1),this.setFormation(8)];
break;
case 8:b=[this.setFormation(5),this.setFormation(6),this.setFormation(7),this.setFormation(8),this.setFormation(5),this.setFormation(9),this.setFormation(6),this.setFormation(7)];
break;
case 9:b=[this.setFormation(9),this.setFormation(5),this.setFormation(8),this.setFormation(6),this.setFormation(7),
this.setFormation(8),this.setFormation(9),this.setFormation(50,6,10,1)];
break;
case 10:ig.game.timerStage=50;
this.waveFormation=[9,5,8,6,7,9];
b=[this.setFormation(9),this.setFormation(5),this.setFormation(8),this.setFormation(6),this.setFormation(7),this.setFormation(9),this.setFormation(9),this.setFormation(5),this.setFormation(8),this.setFormation(6),this.setFormation(7),this.setFormation(9)];
break;
case 11:ig.game.timerStage=60;
this.waveFormation=[9,10,8,9,11];
b=[this.setFormation(9),this.setFormation(10),
this.setFormation(8),this.setFormation(9),this.setFormation(11),this.setFormation(9),this.setFormation(10),this.setFormation(8),this.setFormation(9),this.setFormation(11)];
break;
case 12:ig.game.timerStage=70;
this.waveFormation=[8,12,9,10,13,11];
b=[this.setFormation(8),this.setFormation(12),this.setFormation(9),this.setFormation(50,6,12,1),this.setFormation(10),this.setFormation(13),this.setFormation(11),this.setFormation(8),this.setFormation(12),this.setFormation(9),this.setFormation(10),this.setFormation(13),
this.setFormation(11)];
break;
case 13:b=[this.setFormation(13),this.setFormation(11),this.setFormation(9),this.setFormation(10),this.setFormation(12),this.setFormation(11)];
break;
case 14:b=[this.setFormation(9),this.setFormation(10),this.setFormation(7),this.setFormation(13),this.setFormation(8),this.setFormation(11),this.setFormation(12)];
break;
case 15:b=[this.setFormation(13),this.setFormation(10),this.setFormation(11),this.setFormation(12),this.setFormation(9),this.setFormation(8),this.setFormation(50,
6,15,1.2),this.setFormation(10)];
break;
case 16:ig.game.timerStage=80;
this.waveFormation=[10,13,12,11,14,15];
b=[this.setFormation(10),this.setFormation(13),this.setFormation(12),this.setFormation(11),this.setFormation(14),this.setFormation(15),this.setFormation(10),this.setFormation(13),this.setFormation(12),this.setFormation(11),this.setFormation(14),this.setFormation(15)];
break;
case 17:ig.game.timerStage=90;
this.waveFormation=[11,14,12,15,10,16];
b=[this.setFormation(11),this.setFormation(14),this.setFormation(12),
this.setFormation(15),this.setFormation(10),this.setFormation(16),this.setFormation(11),this.setFormation(14),this.setFormation(12),this.setFormation(15),this.setFormation(10),this.setFormation(16)];
break;
case 18:ig.game.timerStage=100;
this.waveFormation=[15,13,14,16,17];
b=[this.setFormation(15),this.setFormation(13),this.setFormation(14),this.setFormation(16),this.setFormation(17),this.setFormation(15),this.setFormation(50,6,10,0.6),this.setFormation(13),this.setFormation(14),this.setFormation(16),
this.setFormation(17)];
break;
case 19:b=[this.setFormation(13),this.setFormation(17),this.setFormation(15),this.setFormation(16),this.setFormation(18),this.setFormation(14)];
break;
case 20:b=[this.setFormation(14),this.setFormation(17),this.setFormation(15),this.setFormation(13),this.setFormation(19),this.setFormation(14),this.setFormation(13),this.setFormation(16)];
break;
case 21:b=[this.setFormation(19),this.setFormation(13),this.setFormation(50,7,12,0.6),this.setFormation(14),this.setFormation(16),
this.setFormation(18),this.setFormation(17),this.setFormation(11),this.setFormation(15),this.setFormation(19)];
break;
case 22:ig.game.timerStage=110;
this.waveFormation=[16,17,18,19,13,14,15];
b=[this.setFormation(17),this.setFormation(15),this.setFormation(12),this.setFormation(13),this.setFormation(16),this.setFormation(18),this.setFormation(17),this.setFormation(15),this.setFormation(12),this.setFormation(13),this.setFormation(16),this.setFormation(18)];
break;
case 23:ig.game.timerStage=120;
this.waveFormation=
[16,17,18,19,14,15,20];
b=[this.setFormation(13),this.setFormation(17),this.setFormation(18),this.setFormation(14),this.setFormation(15),this.setFormation(16),this.setFormation(17),this.setFormation(18),this.setFormation(14),this.setFormation(15),this.setFormation(16)];
break;
case 24:ig.game.timerStage=130;
this.waveFormation=[16,17,18,19,14,15,20];
b=[this.setFormation(19),this.setFormation(18),this.setFormation(20),this.setFormation(13),this.setFormation(17),this.setFormation(14),this.setFormation(15),
this.setFormation(19),this.setFormation(18),this.setFormation(20),this.setFormation(50,7,15,0.6),this.setFormation(17),this.setFormation(15),this.setFormation(14)];
break;
case 25:b=[this.setFormation(20),this.setFormation(18),this.setFormation(15),this.setFormation(13),this.setFormation(16),this.setFormation(17),this.setFormation(20),this.setFormation(15),this.setFormation(17)];
break;
case 26:b=[this.setFormation(21),this.setFormation(19),this.setFormation(15),this.setFormation(14),this.setFormation(12),
this.setFormation(17),this.setFormation(20),this.setFormation(18),this.setFormation(16),this.setFormation(19),this.setFormation(14)];
break;
case 27:b=[this.setFormation(22),this.setFormation(20),this.setFormation(18),this.setFormation(16),this.setFormation(15),this.setFormation(14),this.setFormation(17),this.setFormation(50,8,10,0.3),this.setFormation(21),this.setFormation(19),this.setFormation(13),this.setFormation(23)];
break;
case 28:ig.game.timerStage=120;
this.waveFormation=[17,15,12,13,23,19,18,
17,23,16,14,13];
b=[this.setFormation(17),this.setFormation(15),this.setFormation(13),this.setFormation(23),this.setFormation(19),this.setFormation(18),this.setFormation(17),this.setFormation(23),this.setFormation(16),this.setFormation(14),this.setFormation(13)];
break;
case 29:ig.game.timerStage=120;
this.waveFormation=[16,18,20,22,24,19,15,13,24,14,17,16,13];
b=[this.setFormation(16),this.setFormation(18),this.setFormation(20),this.setFormation(22),this.setFormation(24),this.setFormation(15),this.setFormation(13),
this.setFormation(24),this.setFormation(17),this.setFormation(16),this.setFormation(13)];
break;
case 30:ig.game.timerStage=120;
this.waveFormation=[22,23,21,19,17,24,18,25,16,15,13,17,25];
b=[this.setFormation(22),this.setFormation(23),this.setFormation(21),this.setFormation(19),this.setFormation(24),this.setFormation(18),this.setFormation(25),this.setFormation(16),this.setFormation(15),this.setFormation(50,8,15,0.3),this.setFormation(17),this.setFormation(25)];
break;
default:b=[this.randomPosition(3)]
}ig.game.waveEnemies=
b
},newFormation:function(){
ig.game.waveEnemies=[];
0==this.waveNow.length&&(this.waveNow=this.waveFormation.slice(0));
var b=ig.game.randomInt(0,this.waveNow.length-1);
ig.game.waveEnemies.push(this.setFormation(this.waveNow[b]));
this.waveNow.splice(b,1);
this.setTimeAttack()
},setTimeAttack:function(){
for(var b=!1,c=0;
c<ig.game.waveEnemies.length;
c++){
var d=ig.game.waveEnemies[c],f=ig.game.randomInt(1,5),e=0;
10>=ig.game.selectedLevel?b=b?!1:!0:20>=ig.game.selectedLevel?e=ig.game.randomInt(0,d.length):
b=!0;
for(var l=0;
l<d.length;
l++)5>=d[l].type&&(0<e&&(b=4>ig.game.randomInt(0,10)?!1:!0,!0==b&&e--),d[l].type=f,d[l].isShield=b,5>=ig.game.selectedLevel?(d[l].timeDelay=l*ig.game.randomInt(5,8)/10,d[l].timeAttack=ig.game.randomInt(10,13)/10):10>=ig.game.selectedLevel?(d[l].timeDelay=l*ig.game.randomInt(4,6)/10,d[l].timeAttack=ig.game.randomInt(8,10)/10):20>=ig.game.selectedLevel?(d[l].timeDelay=l*ig.game.randomInt(5,6)/10,d[l].timeAttack=ig.game.randomInt(10,14)/10):22<=ig.game.selectedLevel&&24>=
ig.game.selectedLevel?(d[l].timeDelay=l*ig.game.randomInt(4,6)/10,d[l].timeAttack=ig.game.randomInt(10,13)/10):28<=ig.game.selectedLevel&&30>=ig.game.selectedLevel?(d[l].timeDelay=0.4*l,d[l].timeAttack=ig.game.randomInt(9,12)/10):(d[l].timeDelay=0.3*l,d[l].timeAttack=ig.game.randomInt(10,14)/10))
}
},itemLevel:function(){
var b=[];
switch(ig.game.selectedLevel){
case 1:case 2:case 3:case 4:case 5:b=[3,0,3,3];
break;
case 6:case 7:case 8:case 9:case 10:b=[0,3,3,0];
break;
case 11:case 13:case 15:case 17:b=
[0,1,3,3,1];
break;
case 19:b=[0,1,2,3,2,0];
break;
case 12:case 14:case 16:b=[3,0,1,2,3,3,1];
break;
case 18:case 20:case 21:b=[3,0,1,2,2,1,3,0];
break;
case 22:case 23:case 24:case 27:case 29:case 30:b=[1,1,2,2,3,0];
break;
case 25:case 26:case 28:b=[1,2,2,3,0];
break;
default:b=[]
}for(;
0<b.length;
){
var c=ig.game.randomInt(0,ig.game.waveEnemies.length-1),d=ig.game.waveEnemies[c],c=ig.game.randomInt(0,d.length-1);
-1==d[c].giveItem&&(d[c].giveItem=b[0],b.splice(0,1))
}
},setFormation:function(b,c,d,f){
var e=[];

switch(b){
case 1:e=[{
type:1,posStart:2,posStop:{
x:336,y:127
},hp:1,giveItem:-1,timeDelay:0.3,timeAttack:1,isShield:!1
},{
type:1,posStart:2,posStop:{
x:221,y:258
},hp:1,giveItem:-1,timeDelay:1.2,timeAttack:1.5,isShield:!1
},{
type:1,posStart:2,posStop:{
x:85,y:394
},hp:1,giveItem:-1,timeDelay:2,timeAttack:2,isShield:!1
}];
break;
case 2:e=[{
type:1,posStart:5,posStop:{
x:639,y:145
},hp:1,giveItem:-1,timeDelay:0.3,timeAttack:1,isShield:!1
},{
type:1,posStart:5,posStop:{
x:751,y:268
},hp:1,giveItem:-1,timeDelay:1.2,timeAttack:1.5,
isShield:!1
},{
type:1,posStart:5,posStop:{
x:872,y:394
},hp:1,giveItem:-1,timeDelay:2,timeAttack:2,isShield:!1
}];
break;
case 3:e=[{
type:3,posStart:3,posStop:{
x:294,y:445
},hp:1,giveItem:-1
},{
type:3,posStart:3,posStop:{
x:196,y:338
},hp:1,giveItem:-1
},{
type:3,posStart:3,posStop:{
x:113,y:204
},hp:1,giveItem:-1
}];
break;
case 4:e=[{
type:3,posStart:6,posStop:{
x:675,y:445
},hp:1,giveItem:-1
},{
type:3,posStart:6,posStop:{
x:767,y:338
},hp:1,giveItem:-1
},{
type:3,posStart:6,posStop:{
x:872,y:204
},hp:1,giveItem:-1
}];
break;

case 5:e=[{
type:1,posStart:1,posStop:{
x:266,y:229
},hp:1,giveItem:-1,timeDelay:0.3,timeAttack:1.5,isShield:!1
},{
type:1,posStart:4,posStop:{
x:676,y:229
},hp:1,giveItem:-1,timeDelay:1.2,timeAttack:1.5,isShield:!1
},{
type:1,posStart:2,posStop:{
x:266,y:384
},hp:1,giveItem:-1,timeDelay:2,timeAttack:1.5,isShield:!1
},{
type:1,posStart:5,posStop:{
x:676,y:384
},hp:1,giveItem:-1,timeDelay:2.8,timeAttack:1.5,isShield:!1
}];
break;
case 6:e=[{
type:1,posStart:1,posStop:{
x:266,y:229
},hp:1,giveItem:-1,timeDelay:0.3,timeAttack:1.2,
isShield:!1
},{
type:1,posStart:4,posStop:{
x:676,y:229
},hp:1,giveItem:-1,timeDelay:0.3,timeAttack:1.2,isShield:!1
},{
type:1,posStart:1,posStop:{
x:103,y:384
},hp:1,giveItem:-1,timeDelay:0.3,timeAttack:1.2,isShield:!1
},{
type:1,posStart:4,posStop:{
x:850,y:384
},hp:1,giveItem:-1,timeDelay:0.3,timeAttack:1.2,isShield:!1
}];
break;
case 7:e=[{
type:1,posStart:1,posStop:{
x:266,y:384
},hp:1,giveItem:-1,timeDelay:0.3,timeAttack:1.2,isShield:!1
},{
type:1,posStart:1,posStop:{
x:103,y:229
},hp:1,giveItem:-1,timeDelay:0.3,
timeAttack:1.2,isShield:!1
},{
type:1,posStart:4,posStop:{
x:676,y:384
},hp:1,giveItem:-1,timeDelay:0.3,timeAttack:1.2,isShield:!1
},{
type:1,posStart:4,posStop:{
x:850,y:229
},hp:1,giveItem:-1,timeDelay:0.3,timeAttack:1.2,isShield:!1
}];
break;
case 8:e=[{
type:3,posStart:1,posStop:{
x:282,y:111
},hp:1,giveItem:-1
},{
type:3,posStart:3,posStop:{
x:96,y:259
},hp:1,giveItem:-1
},{
type:3,posStart:4,posStop:{
x:677,y:137
},hp:1,giveItem:-1
},{
type:3,posStart:6,posStop:{
x:864,y:277
},hp:1,giveItem:-1
}];
break;
case 9:e=[{
type:5,
posStart:3,posStop:{
x:282,y:111
},hp:1,giveItem:-1
},{
type:5,posStart:3,posStop:{
x:96,y:225
},hp:1,giveItem:-1
},{
type:5,posStart:3,posStop:{
x:96,y:381
},hp:1,giveItem:-1
},{
type:5,posStart:3,posStop:{
x:270,y:458
},hp:1,giveItem:-1
}];
break;
case 10:e=[{
type:5,posStart:6,posStop:{
x:677,y:137
},hp:1,giveItem:-1
},{
type:5,posStart:6,posStop:{
x:843,y:225
},hp:1,giveItem:-1
},{
type:5,posStart:6,posStop:{
x:834,y:392
},hp:1,giveItem:-1
},{
type:5,posStart:6,posStop:{
x:677,y:445
},hp:1,giveItem:-1
}];
break;
case 11:e=[{
type:1,
posStart:2,posStop:{
x:286,y:111
},hp:1,giveItem:-1
},{
type:1,posStart:3,posStop:{
x:286,y:288
},hp:1,giveItem:-1
},{
type:1,posStart:1,posStop:{
x:286,y:458
},hp:1,giveItem:-1
},{
type:1,posStart:3,posStop:{
x:107,y:212
},hp:1,giveItem:-1
},{
type:1,posStart:3,posStop:{
x:107,y:391
},hp:1,giveItem:-1
}];
break;
case 12:e=[{
type:1,posStart:5,posStop:{
x:668,y:97
},hp:1,giveItem:-1
},{
type:1,posStart:6,posStop:{
x:668,y:295
},hp:1,giveItem:-1
},{
type:1,posStart:4,posStop:{
x:668,y:465
},hp:1,giveItem:-1
},{
type:1,posStart:6,posStop:{
x:837,
y:212
},hp:1,giveItem:-1
},{
type:1,posStart:6,posStop:{
x:837,y:391
},hp:1,giveItem:-1
}];
break;
case 13:e=[{
type:1,posStart:2,posStop:{
x:286,y:111
},hp:1,giveItem:-1
},{
type:1,posStart:5,posStop:{
x:668,y:97
},hp:1,giveItem:-1
},{
type:1,posStart:2,posStop:{
x:286,y:288
},hp:1,giveItem:-1
},{
type:1,posStart:5,posStop:{
x:668,y:295
},hp:1,giveItem:-1
},{
type:1,posStart:2,posStop:{
x:107,y:212
},hp:1,giveItem:-1
},{
type:1,posStart:5,posStop:{
x:837,y:212
},hp:1,giveItem:-1
}];
break;
case 14:e=[{
type:1,posStart:5,posStop:{
x:668,
y:295
},hp:1,giveItem:-1
},{
type:1,posStart:1,posStop:{
x:286,y:288
},hp:1,giveItem:-1
},{
type:1,posStart:5,posStop:{
x:668,y:465
},hp:1,giveItem:-1
},{
type:1,posStart:1,posStop:{
x:286,y:458
},hp:1,giveItem:-1
},{
type:1,posStart:5,posStop:{
x:837,y:391
},hp:1,giveItem:-1
},{
type:1,posStart:1,posStop:{
x:107,y:391
},hp:1,giveItem:-1
}];
break;
case 15:e=[{
type:1,posStart:3,posStop:{
x:286,y:111
},hp:1,giveItem:-1
},{
type:1,posStart:3,posStop:{
x:286,y:288
},hp:1,giveItem:-1
},{
type:1,posStart:3,posStop:{
x:286,y:458
},hp:1,
giveItem:-1
},{
type:1,posStart:6,posStop:{
x:668,y:97
},hp:1,giveItem:-1
},{
type:1,posStart:6,posStop:{
x:668,y:295
},hp:1,giveItem:-1
},{
type:1,posStart:6,posStop:{
x:668,y:465
},hp:1,giveItem:-1
}];
break;
case 16:e=[{
type:1,posStart:3,posStop:{
x:286,y:288
},hp:1,giveItem:-1
},{
type:1,posStart:6,posStop:{
x:668,y:295
},hp:1,giveItem:-1
},{
type:1,posStart:1,posStop:{
x:107,y:212
},hp:1,giveItem:-1
},{
type:1,posStart:4,posStop:{
x:837,y:212
},hp:1,giveItem:-1
},{
type:1,posStart:2,posStop:{
x:107,y:391
},hp:1,giveItem:-1
},
{
type:1,posStart:5,posStop:{
x:837,y:391
},hp:1,giveItem:-1
}];
break;
case 17:e=[{
type:1,posStart:2,posStop:{
x:336,y:127
},hp:1,giveItem:-1,timeDelay:0.3,timeAttack:1,isShield:!1
},{
type:1,posStart:5,posStop:{
x:639,y:145
},hp:1,giveItem:-1,timeDelay:0.3,timeAttack:1,isShield:!1
},{
type:1,posStart:2,posStop:{
x:221,y:258
},hp:1,giveItem:-1,timeDelay:1.2,timeAttack:1.5,isShield:!1
},{
type:1,posStart:5,posStop:{
x:751,y:268
},hp:1,giveItem:-1,timeDelay:1.2,timeAttack:1.5,isShield:!1
},{
type:1,posStart:2,posStop:{
x:85,
y:394
},hp:1,giveItem:-1,timeDelay:2,timeAttack:2,isShield:!1
},{
type:1,posStart:5,posStop:{
x:872,y:394
},hp:1,giveItem:-1,timeDelay:2,timeAttack:2,isShield:!1
}];
break;
case 18:e=[{
type:3,posStart:3,posStop:{
x:294,y:445
},hp:1,giveItem:-1
},{
type:3,posStart:6,posStop:{
x:675,y:445
},hp:1,giveItem:-1
},{
type:3,posStart:3,posStop:{
x:196,y:338
},hp:1,giveItem:-1
},{
type:3,posStart:6,posStop:{
x:767,y:338
},hp:1,giveItem:-1
},{
type:3,posStart:3,posStop:{
x:113,y:204
},hp:1,giveItem:-1
},{
type:3,posStart:6,posStop:{
x:872,
y:204
},hp:1,giveItem:-1
}];
break;
case 19:e=[{
type:3,posStart:1,posStop:{
x:282,y:111
},hp:1,giveItem:-1
},{
type:3,posStart:3,posStop:{
x:96,y:259
},hp:1,giveItem:-1
},{
type:3,posStart:2,posStop:{
x:282,y:423
},hp:1,giveItem:-1
},{
type:3,posStart:4,posStop:{
x:677,y:137
},hp:1,giveItem:-1
},{
type:3,posStart:6,posStop:{
x:864,y:277
},hp:1,giveItem:-1
},{
type:3,posStart:5,posStop:{
x:677,y:445
},hp:1,giveItem:-1
}];
break;
case 20:e=[{
type:5,posStart:3,posStop:{
x:282,y:111
},hp:1,giveItem:-1
},{
type:5,posStart:3,posStop:{
x:96,
y:225
},hp:1,giveItem:-1
},{
type:5,posStart:3,posStop:{
x:96,y:381
},hp:1,giveItem:-1
},{
type:5,posStart:6,posStop:{
x:677,y:137
},hp:1,giveItem:-1
},{
type:5,posStart:6,posStop:{
x:843,y:225
},hp:1,giveItem:-1
},{
type:5,posStart:6,posStop:{
x:834,y:392
},hp:1,giveItem:-1
}];
break;
case 21:e=[{
type:5,posStart:3,posStop:{
x:96,y:225
},hp:1,giveItem:-1
},{
type:5,posStart:3,posStop:{
x:96,y:381
},hp:1,giveItem:-1
},{
type:5,posStart:3,posStop:{
x:270,y:458
},hp:1,giveItem:-1
},{
type:5,posStart:6,posStop:{
x:843,y:225
},hp:1,giveItem:-1
},
{
type:5,posStart:6,posStop:{
x:834,y:392
},hp:1,giveItem:-1
},{
type:5,posStart:6,posStop:{
x:677,y:445
},hp:1,giveItem:-1
}];
break;
case 22:e=[{
type:2,posStart:1,posStop:{
x:351,y:145
},hp:1,giveItem:-1
},{
type:2,posStart:1,posStop:{
x:230,y:256
},hp:1,giveItem:-1
},{
type:2,posStart:1,posStop:{
x:230,y:407
},hp:1,giveItem:-1
},{
type:2,posStart:4,posStop:{
x:629,y:131
},hp:1,giveItem:-1
},{
type:2,posStart:4,posStop:{
x:719,y:256
},hp:1,giveItem:-1
},{
type:2,posStart:4,posStop:{
x:719,y:427
},hp:1,giveItem:-1
}];
break;
case 23:e=
[{
type:1,posStart:2,posStop:{
x:107,y:212
},hp:1,giveItem:-1
},{
type:1,posStart:2,posStop:{
x:107,y:391
},hp:1,giveItem:-1
},{
type:1,posStart:5,posStop:{
x:837,y:212
},hp:1,giveItem:-1
},{
type:1,posStart:5,posStop:{
x:837,y:391
},hp:1,giveItem:-1
},{
type:1,posStart:3,posStop:{
x:286,y:111
},hp:1,giveItem:-1
},{
type:1,posStart:6,posStop:{
x:668,y:97
},hp:1,giveItem:-1
},{
type:1,posStart:3,posStop:{
x:286,y:458
},hp:1,giveItem:-1
},{
type:1,posStart:6,posStop:{
x:668,y:465
},hp:1,giveItem:-1
}];
break;
case 24:e=[{
type:1,posStart:1,
posStop:{
x:266,y:229
},hp:1,giveItem:-1
},{
type:1,posStart:4,posStop:{
x:676,y:229
},hp:1,giveItem:-1
},{
type:1,posStart:1,posStop:{
x:266,y:384
},hp:1,giveItem:-1
},{
type:1,posStart:4,posStop:{
x:676,y:384
},hp:1,giveItem:-1
},{
type:1,posStart:1,posStop:{
x:103,y:229
},hp:1,giveItem:-1
},{
type:1,posStart:4,posStop:{
x:850,y:229
},hp:1,giveItem:-1
},{
type:1,posStart:1,posStop:{
x:103,y:384
},hp:1,giveItem:-1
},{
type:1,posStart:4,posStop:{
x:850,y:384
},hp:1,giveItem:-1
}];
break;
case 25:e=[{
type:1,posStart:5,posStop:{
x:686,
y:145
},hp:1,giveItem:-1
},{
type:1,posStart:1,posStop:{
x:308,y:146
},hp:1,giveItem:-1
},{
type:1,posStart:4,posStop:{
x:833,y:445
},hp:1,giveItem:-1
},{
type:1,posStart:2,posStop:{
x:254,y:309
},hp:1,giveItem:-1
},{
type:1,posStart:5,posStop:{
x:843,y:230
},hp:1,giveItem:-1
},{
type:1,posStart:2,posStop:{
x:120,y:203
},hp:1,giveItem:-1
},{
type:1,posStart:4,posStop:{
x:669,y:339
},hp:1,giveItem:-1
},{
type:1,posStart:1,posStop:{
x:85,y:381
},hp:1,giveItem:-1
}];
break;
case 6:e=[{
type:1,posStart:3,posStop:{
x:286,y:111
},hp:1,giveItem:-1
},
{
type:1,posStart:6,posStop:{
x:286,y:288
},hp:1,giveItem:-1
},{
type:1,posStart:6,posStop:{
x:286,y:458
},hp:1,giveItem:-1
},{
type:1,posStart:6,posStop:{
x:107,y:212
},hp:1,giveItem:-1
},{
type:1,posStart:6,posStop:{
x:107,y:391
},hp:1,giveItem:-1
},{
type:1,posStart:3,posStop:{
x:668,y:97
},hp:1,giveItem:-1
},{
type:1,posStart:3,posStop:{
x:668,y:295
},hp:1,giveItem:-1
},{
type:1,posStart:3,posStop:{
x:668,y:465
},hp:1,giveItem:-1
},{
type:1,posStart:3,posStop:{
x:837,y:212
},hp:1,giveItem:-1
},{
type:1,posStart:3,posStop:{
x:837,
y:391
},hp:1,giveItem:-1
}];
break;
case 50:e=[{
type:c,posStart:6,posStop:{
x:677,y:286
},hp:d,giveItem:-1,timeAttack:f
}]
}if(20<ig.game.selectedLevel){
b=e.slice(0);
for(c=0;
c<e.length;
c++)d=ig.game.randomInt(0,b.length-1),e[c]=b[d],b.splice(d,1)
}return e
},randomPosition:function(b){
for(var c=[{
x:256,y:79
},{
x:306,y:223
},{
x:122,y:199
},{
x:82,y:341
},{
x:216,y:359
},{
x:318,y:472
}],d=[{
x:672,y:108
},{
x:833,y:172
},{
x:672,y:269
},{
x:852,y:321
},{
x:843,y:472
},{
x:665,y:452
}],f=[],e=0;
e<b;
e++){
var l=ig.game.randomInt(0,
100),p=!0;
3>=ig.game.selectedLevel?p=!1:10>=ig.game.selectedLevel&&(p=50>ig.game.randomInt(0,100)?!1:!0);
50>l?(l=ig.game.randomInt(0,c.length-1),f.push({
type:ig.game.randomInt(0,4),posStart:ig.game.randomInt(1,3),posStop:c[l],giveItem:-1,timeDelay:0.7+0.3*e,timeAttack:1+0.5*e,isShield:p
}),c.splice(l,1)):(l=ig.game.randomInt(0,d.length-1),f.push({
type:ig.game.randomInt(0,4),posStart:ig.game.randomInt(4,6),posStop:d[l],giveItem:-1,timeDelay:0.7+0.3*e,timeAttack:1+0.5*e,isShield:p
}),d.splice(l,1))
}0==
f.length&&this.randomPosition(b);
return f
}
})
});
ig.baked=!0;
ig.module("game.entities.games.base-entity").requires("impact.entity").defines(function(){
EntityBaseEntity=ig.Entity.extend({
animSheet:null,zIndex:20,hp:1,speed:0,maxVel:{
x:400,y:400
},init:function(b,c,d){
this.parent(b,c,d)
},damage:function(b,c){
this.hp-=b;
0>=this.hp&&!0==c&&this.destroy()
},destroy:function(){
this.kill()
},addFrame:function(b,c,d,f){
for(var e=[];
d<=f;
d++)e.push(d);
this.addAnim(b,c,e)
}
})
});
ig.baked=!0;

ig.module("game.entities.games.lightning").requires("impact.entity","plugins.data.vector").defines(function(){
EntityLightning=ig.Entity.extend({
conf:{
detail:10,displace:50,glowWidth:10,boltWidth:3,boltColor:"#ffffff",glow:!0,glowColor:"#ffff88",glowAlpha:0.1
},posAttack:{
x:0,y:0
},timeBolt:20,init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent();
this.timeBolt--;
0>=this.timeBolt&&this.kill()
},drawLightning:function(b,c,d,f,e,l,p){
var q=ig.system.context;
if(e<this.conf.detail)q.save(),
this.conf.glow&&(q.lineCap="round",q.strokeStyle="#fff",q.globalAlpha=this.conf.glowAlpha,q.lineWidth=p,q.lineJoin="round",q.shadowBlur=10,q.shadowColor=this.conf.glowColor,q.beginPath(),q.moveTo(b,c),q.lineTo(d,f),q.closePath(),q.stroke()),q.strokeStyle=this.conf.boltColor,q.globalAlpha=1,q.lineWidth=l,q.beginPath(),q.moveTo(b,c),q.lineTo(d,f),q.closePath(),q.stroke();
else{
var g,m=(f+c)/2;
g=(d+b)/2+(Math.random()-0.5)*e;
m+=(Math.random()-0.5)*e;
q.save();
this.drawLightning(b,c,g,m,e/2,l,p);
q.restore();

q.save();
this.drawLightning(d,f,g,m,e/2,l,p)
}q.restore()
},draw:function(){
this.parent();
if(!this._killed){
var b=ig.system.context,c=this.posAttack;
ig.ua.mobile?(b.save(),c={
x:ig.game.pointer.pos.x,y:ig.game.pointer.pos.y
},this.drawLightning(this.pos.x,this.pos.y,ig.game.pointer.pos.x,ig.game.pointer.pos.y,this.conf.displace,this.conf.boltWidth,this.conf.glowWidth)):(b.save(),this.drawLightning(this.pos.x,this.pos.y,this.posAttack.x,this.posAttack.y,this.conf.displace,this.conf.boltWidth,this.conf.glowWidth));

b.restore();
b.save();
var d=Math.floor(5*Math.random())+5,f=Math.floor(5*Math.random())+5;
this.drawLightning(c.x,c.y,c.x-d,c.y-f,10,2,1);
b.restore();
b.save();
d=Math.floor(5*Math.random())+5;
f=Math.floor(5*Math.random())+5;
this.drawLightning(c.x,c.y,c.x+d,c.y-f,10,2,1);
b.restore();
b.save();
d=Math.floor(5*Math.random())+5;
f=Math.floor(5*Math.random())+5;
this.drawLightning(c.x,c.y,c.x-d,c.y+f,10,2,1);
b.restore();
b.save();
d=Math.floor(5*Math.random())+5;
f=Math.floor(5*Math.random())+5;
this.drawLightning(c.x,
c.y,c.x+d,c.y+f,10,2,1);
b.restore()
}
}
})
});
ig.baked=!0;

ig.module("game.entities.controllers.result-control").requires("impact.entity","game.entities.buttons.button-image").defines(function(){
EntityResultControl=ig.Entity.extend({
bolGameOver:!0,zIndex:2E4,imgBoard:new ig.Image("media/graphics/game/board-result.png"),imgBG:new ig.Image("media/graphics/game/bg/bg-result.png"),imgStar:new ig.Image("media/graphics/game/result-star.png"),imgLaptop:new ig.Image("media/graphics/game/bg/char5.png"),imgChar:new ig.Image("media/graphics/game/bg/char1.png"),numGameOver:1,
enabled:!0,scaleStar:0,starNumAnim:0,yButton:0,plusTime:0,isTweening:!0,bolSound:!1,countSound:30,posChar:{
x:0,y:0
},tweenChar:0,tweenLaptop:0,init:function(b,c,d){
this.parent(b,c,d);
this.pos.y=-ig.system.height;
this.bolGameOver?(this.createGameOver(),ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.sfxLose)):(ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList["sfxLevelComplete"+(ig.game.selectedLevel%6+1)]),this.createResult(),ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.sfxSuccess))
},
update:function(){
this.parent();
this.bolGameOver&&(this.countSound--,0==this.countSound&&ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList["sfxLevelFailed"+(ig.game.selectedLevel%2+1)]));
!1==this.isTweening&&(this.starNumAnim<Math.round(ig.game.jumStar)?(0==this.scaleStar&&!1==this.bolSound&&(ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.sfxItem),this.bolSound=!0),this.scaleStar+=0.06,1<=this.scaleStar&&(this.bolSound=!1,this.starNumAnim++,this.scaleStar=0)):
this.scaleStar=1)
},draw:function(){
this.parent();
this.bolGameOver?this.drawGameOver():this.drawResult()
},createGameOver:function(){
this.numGameOver=ig.game.randomInt(1,3);
this.textShadow=ig.game.spawnEntity(EntityTextShadow,ig.system.width/2,143,{
textColor:"#FF0000",shadowColor:"#ffffff",fontSize:60,shadowPosition:{
x:4,y:4
},txtButton:_STRINGS.Results.Failed,fontType:"barberino-regular",zIndex:this.zIndex+4,mother:this
});
this.btnHome=ig.game.spawnEntity(EntityButtonImage,ig.system.width/2+20,ig.system.height,
{
img:new ig.Image("media/graphics/game/button/home.png"),zIndex:this.zIndex+4,ignorePause:!0,clickCallBackContext:this,clickCallBack:function(){
ig.game.paused=!1;
ig.game.director.jumpTo(LevelMainmenu)
},mother:this
});
this.btnReset=ig.game.spawnEntity(EntityButtonImage,ig.system.width/2-50,ig.system.height,{
img:new ig.Image("media/graphics/game/button/reset.png"),clickCallBackContext:this,ignorePause:!0,zIndex:this.zIndex+4,clickCallBack:function(){
ig.game.paused=!1;
ig.game.director.jumpTo(LevelGame)
},
mother:this
});
this.tween({
pos:{
y:0
},btnHome:{
pos:{
y:389
}
},btnReset:{
pos:{
y:389
}
}
},0.5,{
easing:ig.Tween.Easing.Bounce.EaseOut
}).start();
ig.game.sortEntitiesDeferred()
},createResult:function(){
this.textShadow=ig.game.spawnEntity(EntityTextShadow,ig.system.width/2,118,{
textColor:"#FF0000",shadowColor:"#7347A1",fontSize:72,shadowPosition:{
x:6,y:5
},txtButton:_STRINGS.Results.Complete,fontType:"barberino-regular",zIndex:this.zIndex+4,mother:this
});
this.btnRetry=ig.game.spawnEntity(EntityButtonImage,ig.system.width/
2-100,this.pos.y+ig.system.height-25,{
img:new ig.Image("media/graphics/game/button/reset.png"),clickCallBackContext:this,zIndex:this.zIndex+20,ignorePause:!0,clickCallBack:function(){
ig.game.paused=!1;
ig.game.director.jumpTo(LevelGame)
},buttonScale:1.2,mother:this
});
this.btnReset=ig.game.spawnEntity(EntityButtonImage,ig.system.width/2+53,this.pos.y+ig.system.height-25,{
img:new ig.Image("media/graphics/game/button/play.png"),clickCallBackContext:this,ignorePause:!0,zIndex:this.zIndex+20,clickCallBack:function(){
ig.game.paused=
!1;
30!=ig.game.selectedLevel?(ig.game.selectedLevel++,ig.game.director.jumpTo(LevelGame)):ig.game.director.jumpTo(LevelTask)
},buttonScale:1.2,mother:this
});
this.btnHome=ig.game.spawnEntity(EntityButtonImage,ig.system.width/2-25,this.pos.y+ig.system.height-25,{
img:new ig.Image("media/graphics/game/button/home.png"),zIndex:this.zIndex+20,ignorePause:!0,clickCallBackContext:this,clickCallBack:function(){
ig.game.paused=!1;
ig.game.director.jumpTo(LevelMainmenu)
},buttonScale:1.2,mother:this
});
this.textScore=
ig.game.spawnEntity(EntityTextShadow,233,358+this.plusTime,{
textColor:"#ffffff",shadowColor:"#F39230",fontSize:20,shadowPosition:{
x:3,y:3
},txtButton:_STRINGS.Results.Score,fontType:"falco",textAlign:"left",zIndex:this.zIndex+4,mother:this
});
this.textHighScore=ig.game.spawnEntity(EntityTextShadow,233,409+this.plusTime,{
textColor:"#FF1D43",shadowColor:"#551C91",fontSize:20,shadowPosition:{
x:3,y:3
},txtButton:_STRINGS.Results.HighScore,fontType:"falco",textAlign:"left",zIndex:this.zIndex+4,mother:this
});

this.textNumScore=ig.game.spawnEntity(EntityTextShadow,725,358+this.plusTime,{
textColor:"#ffffff",shadowColor:"#F39230",fontSize:20,shadowPosition:{
x:3,y:3
},txtButton:ig.game.score,fontType:"falco",textAlign:"right",zIndex:this.zIndex+4,mother:this
});
var b=ig.game.sessionData.dataGame[ig.game.selectedLevel-1].highScore;
ig.game.score>=b&&(b=ig.game.score);
this.textNumHighScore=ig.game.spawnEntity(EntityTextShadow,725,409+this.plusTime,{
textColor:"#FF1D43",shadowColor:"#551C91",fontSize:20,shadowPosition:{
x:3,
y:3
},txtButton:b,fontType:"falco",textAlign:"right",zIndex:this.zIndex+4,mother:this
});
ig.game.sortEntitiesDeferred();
b=ig.game.randomInt(1,4);
1==b?this.posChar={
x:20,y:28
}:2==b?this.posChar={
x:17,y:36
}:3==b?this.posChar={
x:9,y:0
}:4==b&&(this.posChar={
x:122,y:13
});
this.imgChar=new ig.Image("media/graphics/game/bg/char"+b+".png");
this.tweenChar=-this.imgChar.width;
this.tweenLaptop=ig.system.width+this.imgLaptop.width;
this.tween({
pos:{
y:0
},btnHome:{
pos:{
y:ig.system.height-70
}
},btnReset:{
pos:{
y:ig.system.height-
70
}
},btnRetry:{
pos:{
y:ig.system.height-70
}
}
},0.5,{
easing:ig.Tween.Easing.Bounce.EaseOut,delay:0.3,onComplete:function(){
this.tween({
tweenChar:this.posChar.x,tweenLaptop:680
},0.5,{
easing:ig.Tween.Easing.Bounce.EaseOut,onComplete:function(){
this.isTweening=!1
}.bind(this)
}).start()
}.bind(this)
}).start()
},drawResult:function(){
var b=ig.system.context;
this.imgBG.draw(0,0);
this.imgChar.draw(this.tweenChar,this.posChar.y);
this.imgLaptop.draw(this.tweenLaptop,126);
this.imgBoard.draw(this.pos.x+(ig.system.width-
this.imgBoard.width)/2,this.pos.y+145);
for(var c=0;
3>c;
c++){
var d=this.pos.y+196;
1==c&&(d=this.pos.y+180);
b.drawImage(this.imgStar.data,0,0,this.imgStar.width/2-2,this.imgStar.height-2,this.pos.x+336+100*c,d,this.imgStar.width/2,this.imgStar.height);
c<Math.floor(ig.game.jumStar)&&this.starNumAnim==c?b.drawImage(this.imgStar.data,this.imgStar.width/2,0,this.imgStar.width/2*this.scaleStar-2,this.imgStar.height-2,this.pos.x+336+100*c,d,this.imgStar.width/2*this.scaleStar,this.imgStar.height):c<Math.floor(ig.game.jumStar)&&
this.starNumAnim>c&&b.drawImage(this.imgStar.data,this.imgStar.width/2,0,this.imgStar.width/2-2,this.imgStar.height-2,this.pos.x+336+100*c,d,this.imgStar.width/2,this.imgStar.height)
}0<ig.game.jumStar-Math.floor(ig.game.jumStar)&&this.starNumAnim==Math.floor(ig.game.jumStar)?b.drawImage(this.imgStar.data,this.imgStar.width/2,0,this.imgStar.width/4*this.scaleStar,this.imgStar.height,this.pos.x+337+100*Math.floor(ig.game.jumStar),this.pos.y+(1==Math.floor(ig.game.jumStar))?181:197,this.imgStar.width/
4*this.scaleStar,this.imgStar.height):0<ig.game.jumStar-Math.floor(ig.game.jumStar)&&this.starNumAnim>Math.floor(ig.game.jumStar)&&b.drawImage(this.imgStar.data,this.imgStar.width/2,0,this.imgStar.width/4,this.imgStar.height,this.pos.x+337+100*Math.floor(ig.game.jumStar),this.pos.y+(1==Math.floor(ig.game.jumStar))?181:197,this.imgStar.width/4,this.imgStar.height);
b.save();
b.globalAlpha=0.4;
this.drawRoundRect(this.pos.x+213,this.pos.y+334,533,35+this.plusTime,5);
b.fillStyle="#3EDDDD";
b.fill();
b.restore();

b.save();
b.beginPath();
b.moveTo(this.pos.x+209,this.pos.y+377+this.plusTime);
b.lineTo(this.pos.x+209+542,this.pos.y+377+this.plusTime);
b.closePath();
b.strokeStyle="#551C91";
b.lineWidth=6;
b.lineCap="round";
b.stroke();
b.restore();
b.save();
b.globalAlpha=0.4;
this.drawRoundRect(this.pos.x+213,this.pos.y+385+this.plusTime,533,35,5);
b.fillStyle="#3EDDDD";
b.fill();
b.restore()
},drawRoundRect:function(b,c,d,f,e){
var l=ig.system.context;
l.beginPath();
l.moveTo(b,c);
l.lineTo(b+d-e,c);
l.arcTo(b+d,c,b+d,c+e,e);

l.lineTo(b+d,c+f-e);
l.arcTo(b+d,c+f,b+d-e,c+f,e);
l.lineTo(b+e,c+f);
l.arcTo(b,c+f,b,c+f-e,e);
l.lineTo(b,c+e);
l.arcTo(b,c,b+e,c,e);
l.closePath()
},drawGameOver:function(){
var b=ig.system.context;
b.save();
b.globalAlpha=0.4;
b.fillStyle="#000000";
b.fillRect(0,0,ig.system.width,ig.system.height);
b.restore();
this.imgBoard.draw(this.pos.x+(ig.system.width-this.imgBoard.width)/2,this.pos.y+(ig.system.height-this.imgBoard.height)/2);
b.save();
b.font="34px barberino-regular";
b.fillStyle="#ffffff";
b.textAlign=
"center";
var c=ig.system.width/2,d=this.pos.y+ig.system.height/2-10;
b.fillText(_STRINGS.Results["GameOver"+this.numGameOver],c,d);
b.restore();
b.save();
b.font="34px barberino-regular";
b.fillStyle="#ffffff";
b.textAlign="center";
c=ig.system.width/2;
d=this.pos.y+ig.system.height/2+35;
Math.round(2*Math.random()+1);
b.fillText(_STRINGS.Results.Again,c,d);
b.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.games.game-char").requires("game.entities.games.base-entity","game.entities.games.lightning","game.entities.controllers.result-control").defines(function(){
EntityGameChar=EntityBaseEntity.extend({
size:{
x:259,y:334
},animSheet:new ig.AnimationSheet("media/graphics/game/char-run.png",259,334),imgCharAttack:new ig.Image("media/graphics/game/char-attack.png"),imgShield:new ig.Image("media/graphics/game/shield.png"),hp:6,speed:0,mother:null,isDamage:!1,isAttack:!1,idxAnim:0,timeAttack:10,
alphaAnim:1,alphaAttack:0,alphaShield:1,posAttack:{
x:0,y:0
},timerDamage:30,doTween:!1,isWalkIn:!0,enabled:!1,shieldScale:!1,soundList:[1,2,3,4,5,6],soundListAttack:[1,2,3,4,5],randSoundAttack:3,init:function(b,c,d){
this.parent(b,c,d);
this.addFrame("idle",0.05,0,11);
this.currentAnim=this.anims.idle;
this.vel.x=this.speed;
this.timeAttack=ig.game.timeCharAttack;
this.currentAnim.alpha=0
},damage:function(b){
2!=ig.game.isSkill&&(ig.game.multiplier=1,this.isDamage=!0,this.parent(b),b=ig.game.randomInt(0,
this.soundList.length-1),ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList["sfxDamaged"+this.soundList[b]]),this.soundList.splice(b,1),0==this.soundList.length&&(this.soundList=[1,2,3,4,5,6]),0>=this.hp&&(ig.game.bolGame=!1))
},attack:function(){
if(!0==ig.game.bolGame&&!1==ig.game.paused&&!0==this.enabled){
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.sfxAttack);
this.randSoundAttack--;
if(0==this.randSoundAttack){
this.randSoundAttack=ig.game.randomInt(3,5);
var b=
ig.game.randomInt(0,this.soundListAttack.length-1);
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList["sfxAttack"+this.soundListAttack[b]]);
this.soundListAttack.splice(b,1);
0==this.soundListAttack.length&&(this.soundListAttack=[1,2,3,4,5])
}this.tweenVar&&!0==this.doTween&&(this.doTween=!1,this.tweenVar.stop());
this.posAttack={
x:ig.game.pointer.pos.x,y:ig.game.pointer.pos.y
};
this.offSetAttack={
x:0,y:0
};
this.posAttack.x>this.pos.x+this.size.x/2?this.posAttack.y<this.pos.y+89?(this.idxAnim=
3,this.offSetAttack={
x:271,y:70
}):this.posAttack.y>this.pos.y+203?(this.idxAnim=4,this.offSetAttack={
x:271,y:143
}):(this.idxAnim=5,this.offSetAttack={
x:279,y:102
}):this.posAttack.y<this.pos.y+89?(this.idxAnim=0,this.offSetAttack={
x:116,y:98
}):this.posAttack.y>this.pos.y+203?(this.idxAnim=1,this.offSetAttack={
x:125,y:144
}):(this.idxAnim=2,this.offSetAttack={
x:125,y:119
});
this.isAttack=!0;
this.alphaAttack=1;
this.alphaAnim=0;
this.timeAttack=ig.game.timeCharAttack;
ig.game.getEntitiesByType(EntityLightning).length>=
ig.game.maxLightning&&ig.game.getEntitiesByType(EntityLightning)[0].kill();
ig.game.spawnEntity(EntityLightning,this.pos.x+this.offSetAttack.x,this.pos.y+this.offSetAttack.y,{
posAttack:this.posAttack,zIndex:this.zIndex+2
})
}
},draw:function(){
this.parent();
var b=ig.system.context;
if(!0==this.isAttack||0<this.alphaAttack)b.save(),b.globalAlpha=this.alphaAttack,b.drawImage(this.imgCharAttack.data,293*this.idxAnim,0,293,344,this.pos.x,this.pos.y,293,344),b.restore();
this.currentAnim.alpha=this.alphaAnim;

if(2==ig.game.isSkill||0<this.alphaShield)2==ig.game.isSkill&&(this.shieldScale=this.alphaShield=1),b.save(),b.globalAlpha=this.alphaShield,b.drawImage(this.imgShield.data,0,0,this.imgShield.width,this.imgShield.height,this.pos.x-(1.2*this.size.x*this.shieldScale-1.2*this.size.x)/2,this.pos.y-20-(1.2*this.size.y*this.shieldScale-1.2*this.size.y)/2,1.2*this.size.x*this.shieldScale,1.2*this.size.y*this.shieldScale),b.restore()
},update:function(){
this.parent();
2!=ig.game.isSkill&&0<this.alphaShield&&
(this.alphaShield-=0.05,this.shieldScale+=0.05,0>this.alphaShield&&(this.alphaShield=0));
!0==this.isWalkIn&&0<this.vel.x&&this.pos.x>(ig.system.width-this.size.x)/2&&!0==ig.game.bolGame&&!1==ig.game.isBoss?(this.isWalkIn=!1,this.enabled=!0,this.vel.x=0,this.mother.startGame()):!0==this.isWalkIn&&0<this.vel.x&&147<this.pos.x&&!0==ig.game.bolGame&&!0==ig.game.isBoss?(this.isWalkIn=!1,this.enabled=!0,this.vel.x=0,this.mother.bg1.setSpeed(-ig.game.speedChar)):0>this.vel.x&&147>this.pos.x&&!0==ig.game.bolGame&&
!0==ig.game.isBoss?(this.vel.x=0,this.mother.bg1.setSpeed(-ig.game.speedChar)):0<this.vel.x&&this.pos.x>(ig.system.width-this.size.x)/2&&!0==ig.game.bolGame&&!1==ig.game.isBoss?(this.vel.x=0,this.mother.bg1.setSpeed(-ig.game.speedChar)):!1==ig.game.bolGame&&0<this.vel.x&&this.pos.x>ig.system.width+this.size.x&&this.mother.createResultPage();
this.isDamage&&(this.timerDamage--,0==this.timerDamage%5&&(this.isAttack?this.alphaAttack=0<this.alphaAttack?0:1:this.alphaAnim=0<this.alphaAnim?0:1),0>=this.timerDamage&&
(this.timerDamage=30,this.isDamage=!1,this.isAttack?this.alphaAttack=1:this.alphaAnim=1,0>=this.hp&&this.mother.gameOver()));
this.isAttack&&(this.timeAttack--,0>=this.timeAttack&&(this.isAttack=!1,this.timeAttack=ig.game.timeCharAttack,this.doTween=!0,this.tweenVar=this.tween({
alphaAttack:0,alphaAnim:1
},0.4,{
onComplete:function(){
this.tweenVar=null;
this.doTween=!1
}
}),this.tweenVar.start()));
!0==ig.game.bolGame&&ig.input.pressed("click")&&(90<ig.game.pointer.pos.y&&(-1==ig.game.isTutorial||2==ig.game.isTutorial||
3==ig.game.isTutorial))&&this.attack()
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
ig.baked=!0;

ig.module("game.entities.games.explosion").requires("impact.entity","plugins.scale").defines(function(){
EntityExplosion=ig.Entity.extend({
size:{
x:334,y:320
},animSheet:new ig.AnimationSheet("media/graphics/game/explosion.png",334,320),zIndex:12,imgScale:1,mother:null,init:function(b,c,d){
this.parent(b,c,d);
this.pos.x-=this.size.x/2;
this.pos.y-=this.size.y/2;
this.addAnim("idle",0.1,[0,1,2,3,4,5]);
this.currentAnim=this.anims.idle;
this.setScale(this.imgScale,this.imgScale);
ig.game.sortEntitiesDeferred();

!0==ig.game.bolGame&&ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.sfxExplosion)
},update:function(){
this.parent();
5==this.currentAnim.frame&&(this.kill(),null!=this.mother&&this.mother.cekNextWave())
}
})
});
ig.baked=!0;

ig.module("game.entities.games.game-item").requires("game.entities.games.base-entity","game.entities.games.game-char").defines(function(){
EntityGameItem=EntityBaseEntity.extend({
collides:ig.Entity.COLLIDES.NEVER,type:ig.Entity.TYPE.A,zIndex:3,size:{
x:98,y:105
},img:new ig.Image("media/graphics/game/item.png"),idxImage:0,imageScale:1,timeKill:300,isDestroying:!1,alpha:1,mother:null,init:function(b,c,d){
this.parent(b,c,d);
this.pos.x-=this.size.x/2;
this.pos.y-=this.size.y/2;
this.tweenIdle=this.tween({
imageScale:0.8
},
0.3,{
loop:ig.Tween.Loop.Reverse
});
this.tweenIdle.start()
},clicked:function(){
if(!1==this.isDestroying){
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.sfxItem);
switch(this.idxImage){
case 0:ig.game.isSkill=1;
break;
case 2:ig.game.isSkill=2;
break;
case 1:var b=ig.game.getEntitiesByType(EntityGameChar)[0];
6>b.hp&&(b.hp+=2);
6<b.hp&&(b.hp=6);
break;
case 3:ig.game.score+=ig.game.plusCoin
}this.isDestroying=!0;
this.tweenIdle.stop()
}
},update:function(){
this.parent();
!0==ig.game.bolGame?!1==
this.isDestroying&&-1==ig.game.isTutorial?(this.timeKill--,0>=this.timeKill&&(this.isDestroying=!0,this.tweenIdle&&this.tweenIdle.stop(),this.selfDestruct=!0)):!0==this.isDestroying&&(this.alpha-=0.05,this.imageScale+=this.selfDestruct?-0.05:0.05,0>=this.alpha&&(4==ig.game.isTutorial&&this.mother.nextTutorial(),this.kill())):this.kill()
},draw:function(){
this.parent();
var b=ig.system.context;
b.save();
b.globalAlpha=this.alpha;
b.drawImage(this.img.data,this.idxImage*this.size.x,0,this.size.x,this.size.y,
this.pos.x+(this.size.x-this.size.x*this.imageScale)/2,this.pos.y+(this.size.y-this.size.y*this.imageScale)/2,this.size.x*this.imageScale,this.size.y*this.imageScale);
b.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.games.game-enemy").requires("game.entities.text-shadow","game.entities.games.base-entity","game.entities.games.game-char","game.entities.games.explosion","game.entities.games.game-item").defines(function(){
EntityGameEnemy=EntityBaseEntity.extend({
collides:ig.Entity.COLLIDES.NEVER,type:ig.Entity.TYPE.A,size:{
x:248,y:252
},imgScale:0.54,img:new ig.Image("media/graphics/game/drone.png"),imgShield:new ig.Image("media/graphics/game/shield.png"),imgBar:new ig.Image("media/graphics/game/bar.png"),
idxDrone:0,hp:1,speed:0,side:6,shieldAlpha:1,shieldScale:1,flip:1,mother:null,isAttack:!1,isIdle:!1,isShield:!0,isWarning:!1,timeAttack:1,timeWarning:60,alphaAnim:1,alphaAttack:1,posStart:{
x:0,y:0
},posStop:{
x:0,y:0
},degree:1.49,giveItem:-1,timeDelay:0.7,shieldSize:1.1,barSize:1.1,offSetImage:{
x:0,y:0
},ignorePause:!1,init:function(b,c,d){
this.parent(b,c,d);
1==this.idxDrone&&(this.offSetImage={
x:0,y:3
},this.imgScale=0.48);
this.size={
x:this.size.x*this.imgScale,y:this.size.y*this.imgScale
};
this.side=
5>ig.game.randomInt(0,10)?6:8;
this.setStartPos();
this.posStart.x-=this.size.x/2;
this.posStart.y-=this.size.y/2;
this.posStop.x-=this.size.x/2;
this.posStop.y-=this.size.y/2;
this.pos={
x:this.posStart.x,y:this.posStart.y
};
this.timeWalk=ig.game.calculateDistance(this.posStop.x,this.posStop.y,this.posStart.x,this.posStart.y)/ig.game.speedDrone;
this.tween({
pos:{
x:this.posStop.x,y:this.posStop.y
}
},this.timeWalk,{
easing:ig.Tween.Easing.Linear.EaseNone,delay:this.timeDelay,onComplete:this.toIdle.bind(this)
}).start();

2==ig.game.isTutorial?(this.isShield=!1,this.giveItem=-1):3==ig.game.isTutorial&&(this.isShield=!0);
this.posStop.x<ig.system.width/2&&(this.flip=-1)
},setStartPos:function(){
switch(this.idxStart){
case 1:this.posStart={
x:-this.size.x,y:-this.size.y
};
break;
case 2:this.posStart={
x:-this.size.x,y:ig.system.height+this.size.y
};
break;
case 3:this.posStart={
x:-this.size.x,y:ig.system.height/2
};
break;
case 4:this.posStart={
x:ig.system.width+this.size.x,y:-this.size.y
};
break;
case 5:this.posStart={
x:ig.system.width+
this.size.x,y:ig.system.height+this.size.y
};
break;
case 6:this.posStart={
x:ig.system.width+this.size.x,y:ig.system.height/2
}
}
},toIdle:function(){
this.isIdle=!0;
this.vel.y=-60;
-1==ig.game.isTutorial||3==ig.game.isTutorial?(this.tween({
degree:-0.49
},this.timeAttack,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:this.toWarning.bind(this)
}).start(),3==ig.game.isTutorial&&this.mother.showTutorial()):2==ig.game.isTutorial&&this.mother.showTutorial()
},toWarning:function(){
this.isShield=!1;
-1==ig.game.isTutorial&&
(this.isWarning=!0,this.textShadow=ig.game.spawnEntity(EntityTextShadow,this.size.x/2,-20,{
fontSize:72,textColor:"#FF0D0D",shadowColor:"#FFFFFF",txtButton:"!",zIndex:this.zIndex+1,fontType:"falco",shadowAlpha:1,shadowPosition:{
x:4,y:4
},mother:this
}),ig.game.sortEntitiesDeferred())
},toAttack:function(){
var b=ig.game.getEntitiesByType(EntityGameChar)[0];
this.textShadow&&this.textShadow.kill();
this.tween({
pos:{
x:b.pos.x+(b.size.x-this.size.x)/2,y:b.pos.y+this.size.y/2
}
},0.3,{
easing:ig.Tween.Easing.Quadratic.EaseIn,
onComplete:this.destroy.bind(this)
}).start()
},clicked:function(){
if(!1==this.isShield&&0<this.hp&&(-1==ig.game.isTutorial||2==ig.game.isTutorial||3==ig.game.isTutorial))this.isAttack=!1,this.damage(1,!0)
},destroy:function(){
0<ig.game.isTutorial&&this.mother.nextTutorial();
this.isAttack?ig.game.getEntitiesByType(EntityGameChar)[0].damage(1):0<=this.giveItem&&ig.game.spawnEntity(EntityGameItem,this.pos.x+this.size.x/2,this.pos.y+this.size.x/2,{
idxImage:this.giveItem,mother:this.mother
});
ig.game.spawnEntity(EntityExplosion,
this.pos.x+this.size.x/2,this.pos.y+this.size.x/2,{
imgScale:this.imgScale,mother:this.mother
});
this.isAttack||(ig.game.score=1==ig.game.isSkill?ig.game.score+1.5*ig.game.droneScore*ig.game.multiplier:ig.game.score+ig.game.droneScore*ig.game.multiplier,10>ig.game.multiplier&&ig.game.multiplier++);
this.isAttack=this.isIdle=!1;
this.textShadow&&this.textShadow.kill();
this.parent();
this.mother.cekNextWave()
},draw:function(){
this.parent();
var b=ig.system.context;
b.save();
-1==this.flip&&(b.translate(this.size.x,
0),b.scale(-1,1));
b.drawImage(this.img.data,this.idxDrone*this.img.width/5,0,this.img.width/5,this.img.height,this.pos.x*this.flip+this.offSetImage.x,this.pos.y+this.offSetImage.y,this.size.x,this.size.y);
b.restore();
if(this.isShield||0<this.shieldAlpha){
b.save();
b.globalAlpha=this.shieldAlpha;
var c=1.1*(this.size.x*this.shieldSize)*this.shieldScale,d=1.1*(this.size.y*this.shieldSize)*this.shieldScale;
b.drawImage(this.imgShield.data,0,0,this.imgShield.width,this.imgShield.height,this.pos.x+(this.size.x-
c)/2,this.pos.y+(this.size.y-d)/2,c,d);
b.restore()
}if(!1==this.isWarning){
b.save();
b.beginPath();
var c=1.1*this.size.x/2*this.barSize,d=2*Math.PI*c,f=1.5*Math.PI,e=this.degree*Math.PI;
b.strokeStyle="#F7931E";
b.lineWidth=12;
b.setLineDash([(d-10*this.side)/this.side,10]);
b.arc(this.pos.x+this.size.x/2,this.pos.y+this.size.y/2,c,f,e,!1);
b.stroke();
b.restore()
}
},update:function(){
this.parent();
if(!0==ig.game.bolGame){
if(this.isIdle&&(0<this.vel.y&&this.pos.y>this.posStop.y+20||0>this.vel.y&&this.pos.y<
this.posStop.y-20))this.vel.y*=-1;
!1==this.isShield&&0<this.shieldAlpha&&(this.shieldAlpha-=0.05,this.shieldScale+=0.05,0>this.shieldAlpha&&(this.shieldAlpha=0));
this.isWarning&&(this.timeWarning--,0==this.timeWarning%10&&(this.textShadow.alpha=0<this.textShadow.alpha?0:1,this.textShadow.shadowAlpha=0<this.textShadow.alpha?0:1),0>=this.timeWarning&&(this.isWarning=!1,this.isAttack=!0,this.isIdle=!1,this.toAttack()))
}else this.isAttack=!1,this.destroy()
}
})
});
ig.baked=!0;

ig.module("game.entities.games.game-bullet").requires("game.entities.games.base-entity","game.entities.games.game-char").defines(function(){
EntityGameBullet=EntityBaseEntity.extend({
collides:ig.Entity.COLLIDES.NEVER,type:ig.Entity.TYPE.A,size:new Vector2(126,40),img:new ig.Image("media/graphics/game/bullet.png"),imgScale:0.5,isAttack:!0,rangeY:{
min:185,max:447
},hp:1,init:function(b,c,d){
this.parent(b,c,d);
this.pos.y=ig.game.randomInt(this.rangeY.min,this.rangeY.max);
this.toAttack()
},clicked:function(){

},
toAttack:function(){
var b=ig.game.getEntitiesByType(EntityGameChar)[0];
this.tween({
pos:{
x:b.pos.x+(b.size.x-this.size.x)/2
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseIn,onComplete:this.destroy.bind(this)
}).start()
},draw:function(){
var b=ig.system.context;
b.save();
b.drawImage(this.img.data,0,0,this.img.width,this.img.height,this.pos.x,this.pos.y+(40-this.img.height)/2*this.imgScale,this.img.width*this.imgScale,this.img.height*this.imgScale);
b.restore()
},destroy:function(){
this.isAttack&&ig.game.getEntitiesByType(EntityGameChar)[0].damage(1);

ig.game.spawnEntity(EntityExplosion,this.pos.x+this.size.x/2,this.pos.y+this.size.y/2,{
imgScale:this.imgScale
});
this.isAttack||(ig.game.score=1==ig.game.isSkill?ig.game.score+0.6*1.5*ig.game.droneScore*ig.game.multiplier:ig.game.score+0.6*ig.game.droneScore*ig.game.multiplier);
this.isAttack=!1;
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.games.game-enemy-boss").requires("game.entities.text-shadow","game.entities.games.base-entity","game.entities.games.game-char","game.entities.games.explosion","game.entities.games.game-item","game.entities.games.game-bullet").defines(function(){
EntityGameEnemyBoss=EntityBaseEntity.extend({
collides:ig.Entity.COLLIDES.NEVER,type:ig.Entity.TYPE.A,size:{
x:390,y:450
},imgScale:1,img:new ig.Image("media/graphics/game/boss.png"),imgShield:new ig.Image("media/graphics/game/shield.png"),
imgBar:new ig.Image("media/graphics/game/bar.png"),idxDrone:0,hp:1,speed:0,shieldAlpha:1,shieldScale:1,mother:null,isAttack:!1,isBarShow:!0,isIdle:!1,isShield:!1,isWarning:!1,isAreaHitShow:!1,timeAttack:1,timeWarning:60,alphaAnim:1,alphaAttack:1,posStart:{
x:0,y:0
},posStop:{
x:0,y:0
},numSide:0,scaleSide:1,sidesHP:8,areaHit:{
x:0,y:0
},sizeHit:40,degree1:0,giveItem:-1,randPos:[],isTackle:!1,init:function(b,c,d){
this.parent(b,c,d);
this.size={
x:this.size.x*this.imgScale,y:this.size.y*this.imgScale
};
this.setStartPos();

this.sidesHP=24>ig.game.selectedLevel?6:8;
this.pos={
x:this.posStart.x-this.size.x/2,y:this.posStart.y-this.size.y/2
};
this.timeWalk=ig.game.calculateDistance(this.posStop.x,this.posStop.y,this.posStart.x,this.posStart.y)/ig.game.speedDrone;
this.posStop.x-=this.size.x/2;
this.posStop.y-=this.size.y/2;
this.tween({
pos:{
x:this.posStop.x,y:this.posStop.y
}
},this.timeWalk,{
easing:ig.Tween.Easing.Quadratic.EaseIn,delay:0.7,onComplete:this.toIdle.bind(this)
}).start()
},setStartPos:function(){
switch(this.idxStart){
case 1:this.posStart=
{
x:-this.size.x,y:-this.size.y
};
break;
case 2:this.posStart={
x:-this.size.x,y:ig.system.height+this.size.y
};
break;
case 3:this.posStart={
x:-this.size.x,y:ig.system.height/2
};
break;
case 4:this.posStart={
x:ig.system.width+this.size.x,y:-this.size.y
};
break;
case 5:this.posStart={
x:ig.system.width+this.size.x,y:ig.system.height+this.size.y
};
break;
case 6:this.posStart={
x:ig.system.width+this.size.x,y:ig.system.height/2
}
}
},toIdle:function(){
this.isBarShow=!0;
this.isAttack=!1;
this.isIdle=!0;
this.vel.y=-60;

this.tween({
scaleSide:0
},this.timeAttack,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:this.nextSide.bind(this)
}).start();
this.isAreaHitShow=!0;
this.randomAreaHit();
this.tween({
sizeHit:60,degree1:60
},2,{
easing:ig.Tween.Easing.Linear.EaseNone,loop:ig.Tween.Loop.Reverse
}).start()
},resetBar:function(){
this.isAttack=!1;
this.degree1=0;
this.scaleSide=1;
this.numSide=0;
this.toIdle()
},randomAreaHit:function(){
var b=[{
x:119,y:124
},{
x:83,y:234
},{
x:197,y:53
},{
x:170,y:191
},{
x:170,y:284
},{
x:217,y:361
},{
x:217,
y:124
},{
x:237,y:224
},{
x:319,y:174
},{
x:309,y:265
},{
x:284,y:101
}];
0==this.randPos.length&&(this.randPos=b.slice(0));
b=ig.game.randomInt(0,this.randPos.length-1);
this.areaHit={
x:this.randPos[b].x,y:this.randPos[b].y
};
this.randPos.splice(b,1)
},nextSide:function(){
this.numSide++;
this.scaleSide=1;
this.numSide<=this.sidesHP?this.tween({
scaleSide:0
},this.timeAttack,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:this.nextSide.bind(this)
}).start():this.toWarning()
},toWarning:function(){
this.isWarning=!0;

this.isBarShow=!1;
this.textShadow=ig.game.spawnEntity(EntityTextShadow,this.size.x/2,this.size.y/2,{
fontSize:80,textColor:"#FF0D0D",shadowColor:"#FFFFFF",txtButton:"!",zIndex:this.zIndex+1,fontType:"falco",shadowAlpha:1,shadowPosition:{
x:4,y:4
},mother:this
})
},toAttack:function(){
var b=ig.game.getEntitiesByType(EntityGameChar)[0];
this.textShadow&&this.textShadow.kill();
this.isBarShow=!1;
this.scaleSide=1;
this.numSide=0;
this.isTackle=0==this.idxDrone?!0:1==this.idxDrone?!1:50>ig.game.randomInt(0,100)?
!0:!1;
this.isAreaHitShow=!1;
this.isTackle?this.tween({
pos:{
x:b.pos.x+(b.size.x-this.size.x)/2,y:b.pos.y+(b.size.y-this.size.y)/2
}
},0.3,{
easing:ig.Tween.Easing.Quadratic.EaseIn,onComplete:this.attackExecute.bind(this)
}).start():(this.resetBar(),ig.game.spawnEntity(EntityGameBullet,this.pos.x+this.size.x/2,0,{
mother:this.mother,zIndex:this.zIndex+2
}),ig.game.sortEntitiesDeferred())
},attackExecute:function(){
this.isTackle&&(this.tween({
pos:{
x:this.posStop.x,y:this.posStop.y
}
},0.3,{
delay:0.3,easing:ig.Tween.Easing.Quadratic.EaseIn,
onComplete:this.resetBar.bind(this)
}).start(),ig.game.spawnEntity(EntityExplosion,this.pos.x+this.size.x/2,this.pos.y+this.size.y/2,{
imgScale:this.imgScale,mother:this.mother
}),this.damageChar(1))
},clicked:function(){
if(this.isAreaHitShow){
var b=ig.game.pointer,c=this.pos.x+this.areaHit.x-this.sizeHit,d=c+2*this.sizeHit,f=this.pos.y+this.areaHit.y-this.sizeHit,e=f+2*this.sizeHit;
b.pos.x>c&&b.pos.y>f&&(b.pos.x<d&&b.pos.y<e)&&(ig.game.spawnEntity(EntityExplosion,this.pos.x+this.areaHit.x,this.pos.y+
this.areaHit.y,{
imgScale:0.5,mother:this.mother
}),this.damage(1,!0),this.randomAreaHit())
}
},damageChar:function(b){
ig.game.getEntitiesByType(EntityGameChar)[0].damage(b)
},destroy:function(){
this.isAttack?this.damageChar(2):0<=this.giveItem&&ig.game.spawnEntity(EntityGameItem,this.pos.x+this.size.x/2,this.pos.y+this.size.x/2,{
idxImage:this.giveItem
});
ig.game.spawnEntity(EntityExplosion,this.pos.x+this.size.x/2,this.pos.y+this.size.y/2,{
imgScale:this.imgScale,mother:this.mother
});
this.isAttack=this.isIdle=
!1;
ig.game.score=1==ig.game.isSkill?ig.game.score+1.5*ig.game.droneScoreBoss*ig.game.multiplier:ig.game.score+ig.game.droneScoreBoss*ig.game.multiplier;
10>ig.game.multiplier&&ig.game.multiplier++;
this.textShadow&&this.textShadow.kill();
this.parent();
this.mother.cekNextWave()
},draw:function(){
this.parent();
var b=ig.system.context;
b.save();
b.drawImage(this.img.data,this.idxDrone*this.img.width/3,0,this.img.width/3,this.img.height,this.pos.x,this.pos.y,this.size.x,this.size.y);
b.restore();
!1==this.isWarning&&
!0==this.isBarShow&&(b.save(),b.beginPath(),b.strokeStyle="#F7931E",b.lineWidth=12,this.drawPolygon(b,this.pos.x+this.size.x/2,this.pos.y+this.size.y/2,234,this.sidesHP),b.stroke(),b.restore());
if(this.isAreaHitShow){
b.save();
b.beginPath();
b.translate(this.pos.x+this.areaHit.x,this.pos.y+this.areaHit.y);
b.rotate(this.degree1*Math.PI/180);
b.arc(0,0,this.sizeHit,0,2*Math.PI);
b.strokeStyle="#FFFFFF";
b.lineWidth=12;
var c=Math.PI*this.sizeHit/2;
b.setLineDash([2*c/3,c/3]);
b.stroke();
b.restore();
b.save();

b.beginPath();
b.translate(this.pos.x+this.areaHit.x,this.pos.y+this.areaHit.y);
b.rotate(-this.degree1*Math.PI/180);
b.arc(0,0,this.sizeHit/2,0,2*Math.PI);
b.strokeStyle="#FFFFFF";
b.lineWidth=3;
c=Math.PI*this.sizeHit/2;
b.setLineDash([2*c/3,c/3]);
b.stroke();
b.restore()
}
},update:function(){
this.parent();
if(!0==ig.game.bolGame){
if(this.isIdle&&(0<this.vel.y&&this.pos.y>this.posStop.y+20||0>this.vel.y&&this.pos.y<this.posStop.y-20))this.vel.y*=-1;
!1==this.isShield&&0<this.shieldAlpha&&(this.shieldAlpha-=
0.05,this.shieldScale+=0.05,0>this.shieldAlpha&&(this.shieldAlpha=0));
this.isWarning&&(this.timeWarning--,0==this.timeWarning%10&&(this.textShadow.alpha=0<this.textShadow.alpha?0:1,this.textShadow.shadowAlpha=0<this.textShadow.alpha?0:1),0>=this.timeWarning&&(this.isWarning=!1,this.isIdle=this.isAttack=!0,this.isBarShow=!1,this.toAttack()))
}else this.isAttack=!1,this.destroy()
},drawPolygon:function(b,c,d,f,e){
var l=f*Math.cos(2*-this.numSide*Math.PI/e),p=f*Math.sin(2*-this.numSide*Math.PI/e),q=0==
this.numSide?0:this.numSide-1,g=f*Math.cos(2*-q*Math.PI/e),q=f*Math.sin(2*-q*Math.PI/e),l=l-(l-g)*this.scaleSide,p=p-(p-q)*this.scaleSide;
b.translate(c,d);
b.rotate(270*Math.PI/180);
b.moveTo(l,p);
c=[];
for(d=0;
d<e+1;
d++)g=f*Math.cos(2*-d*Math.PI/e),q=f*Math.sin(2*-d*Math.PI/e),d>=this.numSide&&(b.lineTo(g,q),c.push(ig.game.calculateDistance(g,q,l,p)-10),c.push(10),l=g,p=q);
0==this.numSide?(f=ig.game.calculateDistance(f*Math.cos(0),f*Math.sin(0),f*Math.cos(2*Math.PI/this.sidesHP),f*Math.sin(2*Math.PI/
this.sidesHP))-10,b.setLineDash([f,10])):b.setLineDash(c)
}
})
});
ig.baked=!0;

ig.module("game.entities.games.game-ui").requires("impact.entity").defines(function(){
EntityGameUi=ig.Entity.extend({
zIndex:1E4,wave:1,imgPause:new ig.Image("media/graphics/game/button/pause.png"),imgHeart:new ig.Image("media/graphics/game/heart.png"),imgWave:new ig.Image("media/graphics/game/button/wave.png"),imgScore:new ig.Image("media/graphics/game/button/score.png"),gameTime:null,bolPause:!1,init:function(b,c,d){
this.parent(b,c,d);
0<ig.game.timerStage&&(this.gameTime=new ig.Timer(ig.game.timerStage),
this.gameTime.pause())
},update:function(){
this.parent();
ig.game.paused||!1==ig.game.bolGame?(this.gameTime&&this.gameTime.pause(),this.bolPause=!0):ig.game.bolGame&&!0==this.bolPause&&(this.gameTime&&this.gameTime.unpause(),this.bolPause=!1)
},draw:function(){
this.parent();
-1==ig.game.isTutorial&&this.imgPause.draw(ig.system.width-this.imgPause.width-20,20);
var b=ig.system.context;
this.imgScore.draw(20,20);
b.save();
b.font="21px barberino";
b.fillStyle="#F2EC30";
b.textAlign="left";
b.fillText(_STRINGS.Game.Level+
ig.game.selectedLevel,38,50);
b.restore();
b.save();
b.font="33px barberino-regular";
b.fillStyle="#ffffff";
b.textAlign="left";
b.fillText(ig.game.score,38,90);
b.restore();
b.save();
b.font="21px barberino";
b.fillStyle="#F2EC30";
b.textAlign="right";
b.fillText(_STRINGS.Game.Score,this.imgScore.width+5,this.imgScore.height);
b.restore();
0<ig.game.multiplier&&(b.save(),b.font="21px barberino",b.fillStyle="#F2EC30",b.textAlign="right",b.fillText(ig.game.multiplier+"X",this.imgScore.width+5,70),b.restore());
b.save();

b.translate((ig.system.width-168)/2,20);
b.beginPath();
b.moveTo(20,4);
b.lineTo(148,4);
b.lineTo(164,28.5);
b.lineTo(148,57);
b.lineTo(20,57);
b.lineTo(4,28.5);
b.closePath();
b.globalAlpha=0.3;
b.fillStyle="#551C91";
b.fill();
b.restore();
b.save();
b.translate((ig.system.width-168)/2,20);
b.beginPath();
b.moveTo(18,0);
b.lineTo(150,0);
b.lineTo(168,28.5);
b.lineTo(150,61);
b.lineTo(18,61);
b.lineTo(0,28.5);
b.closePath();
b.strokeStyle="#551C91";
b.stroke();
b.restore();
if(-1==ig.game.timerStage){
var c=ig.system.width/
2;
b.save();
b.font="30px barberino-regular";
b.fillStyle="#1DFFA3";
b.textAlign="center";
b.fillText(_STRINGS.Game.Wave,c-35,55);
b.restore();
b.save();
b.font="32px barberino-regular";
b.fillStyle="#ffffff";
b.textAlign="center";
b.fillText(this.mother.wave<ig.game.waveEnemies.length?this.mother.wave:ig.game.waveEnemies.length,c+10,60);
b.restore();
b.save();
b.font="32px barberino-regular";
b.fillStyle="#1DFFA3";
b.textAlign="center";
b.fillText("/",c+30,60);
b.restore();
b.save();
b.font="32px barberino-regular";

b.fillStyle="#ffffff";
b.textAlign="center";
b.fillText(ig.game.waveEnemies.length,c+50,60)
}else{
b.save();
b.font="30px barberino-regular";
b.fillStyle="#1DFFA3";
b.textAlign="center";
b.fillText(_STRINGS.Game.Time,ig.system.width/2-40,55);
b.restore();
b.save();
b.font="32px barberino-regular";
b.fillStyle="#ffffff";
b.textAlign="center";
b.textBaseline="middle";
var d=Math.floor(-1*Math.floor(this.gameTime.delta())/60),c=Math.floor(d/10),d=d%10,f=-1*Math.floor(this.gameTime.delta())%60,e=Math.floor(f/10),f=
f%10;
b.fillText(c,ig.system.width/2-25+22.5,50);
b.fillText(d,ig.system.width/2-25+37.5,50);
b.fillText(":",ig.system.width/2-25+50,50);
b.fillText(e,ig.system.width/2-25+62.5,50);
b.fillText(f,ig.system.width/2-25+77.5,50)
}b.restore();
b.save();
for(c=0;
c<this.mother.char.hp;
c++)0==c%2?b.drawImage(this.imgHeart.data,0,0,this.imgHeart.width/2,this.imgHeart.height,20+c*this.imgHeart.width/2,ig.system.height-20-this.imgHeart.height,this.imgHeart.width/2,this.imgHeart.height):b.drawImage(this.imgHeart.data,
this.imgHeart.width/2,0,this.imgHeart.width/2,this.imgHeart.height,20+c*this.imgHeart.width/2,ig.system.height-20-this.imgHeart.height,this.imgHeart.width/2,this.imgHeart.height);
b.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.games.game-tutorial").requires("game.entities.games.base-entity").defines(function(){
EntityGameTutorial=EntityBaseEntity.extend({
imgBG:new ig.Image("media/graphics/game/tutor.png"),imgBG2:new ig.Image("media/graphics/game/tutor3.png"),animSheet:new ig.AnimationSheet("media/graphics/game/tap.png",83,160),zIndex:15E3,posBox:{
x:0,y:0
},idxTutor:1,posYes:{
x:478,y:189
},posNo:{
x:46,y:189
},posNext:{
x:456,y:157
},posHand:{
x:846,y:396
},isShow:!0,mother:null,animation:null,counterKlik:0,
timeHandShow:60,init:function(b,c,d){
this.parent(b,c,d);
this.posBox={
x:(ig.system.width-this.imgBG.width)/2+20,y:93
};
this.animation=new ig.Animation(this.animSheet,0.05,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18],!1);
this.animation.alpha=0
},update:function(){
this.parent();
this.animation&&this.animation.update();
3>=this.counterKlik&&5==this.idxTutor&&this.counterKlik++;
if(1==this.idxTutor&&ig.input.pressed("click")){
var b=ig.game.pointer;
this.isInsideBox(b.pos,{
x:this.posBox.x+this.posYes.x,y:this.posBox.y+
this.posYes.y
},40,40)?(this.idxTutor=2,ig.game.isTutorial=2,this.isShow=!1,this.mother.createEnemyWave()):this.isInsideBox(b.pos,{
x:this.posBox.x+this.posNo.x,y:this.posBox.y+this.posNo.y
},40,40)&&(ig.game.isTutorial=-1,this.kill())
}else ig.input.pressed("click")&&5==this.idxTutor&&3<=this.counterKlik&&(this.kill(),ig.game.isTutorial=-1);
-1==ig.game.isTutorial&&this.kill()
},nextTutorial:function(){
this.idxTutor++;
ig.game.isTutorial++;
4!=this.idxTutor&&5!=this.idxTutor?this.isShow=!1:this.posNext.y=
331
},isInsideBox:function(b,c,d,f){
return b.x>c.x&&b.x<c.x+d&&b.y>c.y&&b.y<c.y+f?!0:!1
},draw:function(){
this.parent();
if(this.isShow){
5==this.idxTutor?this.imgBG2.draw(this.posBox.x,this.posBox.y):this.imgBG.draw(this.posBox.x,this.posBox.y);
for(var b=ig.system.context,c=0;
c<_STRINGS.Tutorial["Tutorial"+this.idxTutor].length;
c++)b.save(),b.font="24px barberino",b.fillStyle="#1DFFA3",b.textAlign="left",b.fillText(_STRINGS.Tutorial["Tutorial"+this.idxTutor][c],this.posBox.x+58,this.posBox.y+100+30*
c),b.restore();
if(1==this.idxTutor)b.save(),b.fillStyle="#1DFFA3",b.fillRect(this.posBox.x+478,this.posBox.y+189,40,40),b.restore(),b.save(),b.font="20px barberino",b.fillStyle="#033542",b.textAlign="left",b.fillText(_STRINGS.Button.BtnYes,this.posBox.x+486,this.posBox.y+214),b.restore(),b.save(),b.fillStyle="#1DFFA3",b.fillRect(this.posBox.x+46,this.posBox.y+189,40,40),b.restore(),b.save(),b.font="20px barberino",b.fillStyle="#033542",b.textAlign="left",b.fillText(_STRINGS.Button.BtnNo,this.posBox.x+
50,this.posBox.y+214),b.restore();
else if(2==this.idxTutor)this.animation.draw(this.posHand.x,this.posHand.y),this.animation.alpha=1;
else if(3==this.idxTutor)this.timeHandShow--,0>=this.timeHandShow&&(this.animation.draw(this.posHand.x,this.posHand.y),this.animation.alpha=1);
else if(4==this.idxTutor)this.animation.draw(this.posHand.x,this.posHand.y),this.animation.alpha=1;
else if(5==this.idxTutor){
for(c=0;
c<_STRINGS.Tutorial.TutorialItem5.length;
c++)b.save(),b.font="24px barberino",b.fillStyle="#1DFFA3",
b.textAlign="left",b.fillText(_STRINGS.Tutorial.TutorialItem5[c],this.posBox.x+130,this.posBox.y+121+62*c),b.restore();
b.save();
b.strokeStyle="#1DFFA3";
b.beginPath();
b.moveTo(this.posBox.x+this.posNext.x,this.posBox.y+this.posNext.y);
b.lineTo(this.posBox.x+this.posNext.x,this.posBox.y+this.posNext.y+20);
b.lineTo(this.posBox.x+this.posNext.x+19,this.posBox.y+this.posNext.y+10);
b.closePath();
b.lineWidth=5;
b.stroke();
b.restore();
b.save();
b.strokeStyle="#1DFFA3";
b.beginPath();
b.moveTo(this.posBox.x+this.posNext.x+
23,this.posBox.y+this.posNext.y-2);
b.lineTo(this.posBox.x+this.posNext.x+23,this.posBox.y+this.posNext.y+22);
b.closePath();
b.lineWidth=5;
b.stroke();
b.restore()
}
}
}
})
});
ig.baked=!0;

ig.module("game.entities.controllers.game-control").requires("impact.entity","game.entities.games.background","game.entities.games.game-level","game.entities.games.game-enemy","game.entities.games.game-enemy-boss","game.entities.games.explosion","game.entities.games.game-char","game.entities.games.game-ui","game.entities.games.game-tutorial","game.entities.controllers.setting-control","game.entities.controllers.result-control").defines(function(){
EntityGameControl=ig.Entity.extend({
zIndex:20,wave:1,
timeSkill:0,setting:null,cekTutorDone:!1,init:function(b,c,d){
this.parent(b,c,d);
ig.game.score=0;
ig.game.multiplier=1;
ig.game.bolGame=!0;
ig.game.isBoss=!1;
this.gameLevel=ig.game.spawnEntity(EntityGameLevel,0,0);
1==ig.game.selectedLevel&&(ig.game.isTutorial=1,this.gameTutorial=ig.game.spawnEntity(EntityGameTutorial,0,0,{
idxTutorial:ig.game.isTutorial,mother:this
}),this.cekTutorDone=!0);
this.bg1=ig.game.spawnEntity(EntityBackground,0,0);
this.char=ig.game.spawnEntity(EntityGameChar,-259,ig.system.height-
30-334,{
idxBG:2,zIndex:this.zIndex-5,speed:ig.game.speedChar,mother:this
});
this.gameUI=ig.game.spawnEntity(EntityGameUi,0,0,{
mother:this
});
this.setting=ig.game.spawnEntity(EntitySettingControl,0,0,{
enabled:!1,txtButton:_STRINGS.Button.BtnPause,idSetting:"PAUSE",zIndex:0
});
this.setting.hide();
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList["sfxLevelOpening"+(ig.game.selectedLevel%7+1)])
},showTutorial:function(){
this.gameTutorial.isShow=!0
},nextTutorial:function(){
this.gameTutorial.nextTutorial();

5==ig.game.isTutorial&&(this.cekTutorDone=!0)
},startGame:function(){
0<ig.game.timerStage&&this.gameUI.gameTime.unpause();
this.bg1.setSpeed(-ig.game.speedChar);
-1==ig.game.isTutorial&&1!=ig.game.selectedLevel&&this.createEnemyWave()
},createEnemyWave:function(){
if(-1==ig.game.isTutorial||2==ig.game.isTutorial||3==ig.game.isTutorial){
this.wave-1>=ig.game.waveEnemies.length&&(this.wave=1,this.gameLevel.newFormation());
var b=ig.game.waveEnemies[this.wave-1];
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.sfxDrone);

0==b.length&&(console.log("wave empty"),b=this.gameLevel.randomPosition(3),console.log("after fill "+b.length));
for(var c=0;
c<b.length;
c++){
var d=b[c].giveItem;
null==d&&(d=-1);
5>=b[c].type?ig.game.spawnEntity(EntityGameEnemy,0,0,{
idxDrone:b[c].type-1,posStop:b[c].posStop,idxStart:b[c].posStart,giveItem:d,timeDelay:b[c].timeDelay,timeAttack:b[c].timeAttack,isShield:b[c].isShield,zIndex:this.zIndex-8,mother:this
}):(ig.game.isBoss=!0,0==this.char.vel.x&&147<this.char.pos.x&&(this.char.vel.x=-this.char.speed,
this.bg1.setSpeed(2*-ig.game.speedChar)),ig.game.spawnEntity(EntityGameEnemyBoss,0,0,{
idxDrone:b[c].type-6,posStop:b[c].posStop,idxStart:b[c].posStart,hp:b[c].hp,giveItem:d,timeAttack:b[c].timeAttack,zIndex:this.zIndex-8,mother:this
}))
}!1==ig.game.isBoss&&0==this.char.vel.x&&this.char.pos.x<(ig.system.width-this.char.size.x)/2&&(this.char.vel.x=this.char.speed,this.bg1.setSpeed(-ig.game.speedChar));
ig.game.sortEntitiesDeferred()
}
},cekNextWave:function(){
if(!0==ig.game.bolGame){
var b=ig.game.getEntitiesByType(EntityGameEnemy),
c=ig.game.getEntitiesByType(EntityGameEnemyBoss),d=ig.game.getEntitiesByType(EntityExplosion);
0==b.length&&0==d.length&&0==c.length&&(this.wave++,ig.game.isBoss=!1,-1==ig.game.timerStage?this.wave<=ig.game.waveEnemies.length?this.createEnemyWave():this.completeStage():this.createEnemyWave())
}
},gameOver:function(){
0==ig.game.getEntitiesByType(EntityResultControl).length&&(ig.game.bolGame=!1,ig.game.spawnEntity(EntityResultControl,0,0,{
bolGameOver:!0
}))
},completeStage:function(){
if(ig.game.bolGame){
var b=
this.char.hp/2*ig.game.multiplier*ig.game.score;
ig.game.score+=Math.round(b/(b>ig.game.score?100:10));
ig.game.bolGame=!1;
this.saveResult();
this.bg1.setSpeed(0);
this.char.vel.x=ig.game.speedChar
}
},createResultPage:function(){
0==ig.game.getEntitiesByType(EntityResultControl).length&&ig.game.spawnEntity(EntityResultControl,0,0,{
bolGameOver:!1
})
},saveResult:function(){
ig.game.jumStar=this.char.hp/2;
ig.game.sessionData.dataGame[ig.game.selectedLevel-1].jumStar<ig.game.jumStar&&(ig.game.sessionData.dataGame[ig.game.selectedLevel-
1].jumStar=ig.game.jumStar);
ig.game.sessionData.dataGame[ig.game.selectedLevel-1].score=ig.game.score;
ig.game.sessionData.dataGame[ig.game.selectedLevel-1].highScore<ig.game.score&&(ig.game.sessionData.dataGame[ig.game.selectedLevel-1].highScore=ig.game.score);
ig.game.selectedLevel!=ig.game.totalLevel&&(ig.game.sessionData.dataGame[ig.game.selectedLevel].lock=!1);
ig.game.save("dataGame",ig.game.sessionData.dataGame)
},draw:function(){
this.parent()
},update:function(){
this.parent();
0<ig.game.timerStage&&
0<this.gameUI.gameTime.delta()&&!0==ig.game.bolGame&&(this.gameUI.gameTime.unpause(),this.completeStage());
this.cekTutorDone&&-1==ig.game.isTutorial&&(this.createEnemyWave(),this.cekTutorDone=!1);
0<ig.game.isSkill&&(this.timeSkill++,this.timeSkill>=ig.game.timeSkill&&(this.timeSkill=ig.game.isSkill=0));
if(!0==ig.game.bolGame&&ig.input.pressed("click")&&!1==this.setting.enabled&&-1==ig.game.isTutorial){
var b=ig.game.pointer;
90>b.pos.y&&b.pos.x>ig.system.width-81&&(ig.game.paused=!0,ig.Timer.timeScale=
0,this.setting.show())
}
}
})
});
ig.baked=!0;
ig.module("game.levels.game").requires("impact.image","game.entities.controllers.game-control").defines(function(){
LevelGame={
entities:[{
type:"EntityGameControl",x:0,y:0
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","plugins.patches.webkit-image-smoothing-patch","plugins.patches.windowfocus-onMouseDown-patch","plugins.handlers.dom-handler","plugins.handlers.size-handler","plugins.handlers.api-handler","plugins.audio.sound-handler","plugins.io.io-manager","plugins.io.storage-manager","plugins.splash-loader","plugins.tween","plugins.tweens-handler","plugins.url-parameters","plugins.director","plugins.impact-storage","plugins.math.sat","plugins.data.vector","plugins.data.color-rgb",
"plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.buttons.button-more-games","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.levels.opening","game.levels.mainmenu","game.levels.task","game.levels.game").defines(function(){
this.START_OBFUSCATION;
this.FRAMEBREAKER;
MyGame=ig.Game.extend({
name:"ACVSRB-Game",version:"1.0",sessionData:{

},io:null,paused:!1,tweens:null,tweening:!1,
totalLevel:30,selectedLevel:1,bolGame:!1,jumStar:2.5,score:0,multiplier:1,isBoss:!1,isSkill:0,timerStage:-1,sortBy:ig.Game.SORT.Z_INDEX,speedChar:300,timeCharAttack:20,timeSkill:240,plusCoin:100,maxLightning:2,droneScore:100,droneScoreBoss:300,speedDrone:700,isTutorial:-1,init:function(){
this.tweens=new ig.TweensHandler;
this.sat=new ig.SAT;
this.io=new IoManager;
this.setupUrlParams=new ig.UrlParameters;
this.removeLoadingWheel();
this.setupStorageManager();
this.finalize();

console.log(this.name+" ver "+this.version+".1")
},randomInt:function(b,c){
return Math.floor(Math.random()*(c-b+1))+b
},initData:function(){
return this.sessionData={
sound:!0,music:!0,level:1,score:0,dataGame:null
}
},setupStorageManager:function(){
this.parent();
if(null==this.sessionData.dataGame){
this.sessionData.dataGame=[];
for(var b=0;
b<this.totalLevel;
b++)this.sessionData.dataGame[b]={
score:0,highScore:0,jumStar:0,lock:!0
};
this.sessionData.dataGame[0].lock=!1;
this.saveAll()
}
},setupMarketJsGameCenter:function(){
if(_SETTINGS)if(_SETTINGS.MarketJSGameCenter){
var b=
ig.domHandler.getElementByClass("gamecenter-activator");
_SETTINGS.MarketJSGameCenter.Activator.Enabled&&_SETTINGS.MarketJSGameCenter.Activator.Position&&(console.log("MarketJSGameCenter activator settings present ...."),ig.domHandler.css(b,{
position:"absolute",left:_SETTINGS.MarketJSGameCenter.Activator.Position.Left,top:_SETTINGS.MarketJSGameCenter.Activator.Position.Top,"z-index":3
}));
ig.domHandler.show(b)
}else console.log("MarketJSGameCenter settings not defined in game settings")
},finalize:function(){
if(ig.ua.mobile){
var b=
ig.domHandler.getElementById("#play");
ig.domHandler.attr(b,"onclick",'ig.soundHandler.sfxPlayer.play("staticSound");
ig.game.splashClick();
');
ig.domHandler.show(b)
}else this.start();
ig.sizeHandler.reorient()
},removeLoadingWheel:function(){
try{
$("#ajaxbar").css("background","none")
}catch(b){
console.log(b)
}
},showDebugMenu:function(){
console.log("showing debug menu ...");
ig.Entity._debugShowBoxes=!1;
$(".ig_debug").show()
},start:function(){
this.resetPlayerStats();
this.director=new ig.Director(this,[LevelOpening,
LevelMainmenu,LevelTask,LevelGame]);
if(_SETTINGS.Branding.Splash.Enabled)try{
this.branding=new ig.BrandingSplash
}catch(b){
console.log(b),console.log("Loading original levels ..."),this.director.loadLevel(this.director.currentLevel)
}else this.director.loadLevel(this.director.currentLevel);
if(_SETTINGS.Branding.Splash.Enabled||_SETTINGS.DeveloperBranding.Splash.Enabled)this.pointer=this.spawnEntity(EntityPointerSelector,50,50);
ig.soundHandler.bgmPlayer.play(ig.soundHandler.bgmPlayer.soundList.background);

ig.soundHandler.bgmPlayer.volume(0.5);
ig.soundHandler.sfxPlayer.volume(0.8);
!1==this.sessionData.music&&ig.soundHandler.muteBGM();
!1==this.sessionData.sound&&ig.soundHandler.muteSFX()
},fpsCount:function(){
this.fpsTimer||(this.fpsTimer=new ig.Timer(1));
this.fpsTimer&&0>this.fpsTimer.delta()?null!=this.fpsCounter?this.fpsCounter++:this.fpsCounter=0:(ig.game.fps=this.fpsCounter,this.fpsCounter=0,this.fpsTimer.reset())
},endGame:function(){
console.log("End game");
ig.soundHandler.bgmPlayer.stop();
ig.apiHandler.run("MJSEnd")
},
resetPlayerStats:function(){
ig.log("resetting player stats ...");
this.playerStats={
id:this.playerStats?this.playerStats.id:null
}
},splashClick:function(){
var b=ig.domHandler.getElementById("#play");
ig.domHandler.hide(b);
ig.apiHandler.run("MJSFooter");
ig.apiHandler.run("MJSHeader");
ig.game.start()
},pauseGame:function(){
ig.system.stopRunLoop.call(ig.system);
ig.game.tweens.onSystemPause();
console.log("Game Paused")
},resumeGame:function(){
ig.system.startRunLoop.call(ig.system);
ig.game.tweens.onSystemResume();

console.log("Game Resumed")
},showOverlay:function(b){
for(i=0;
i<b.length;
i++)$("#"+b[i])&&$("#"+b[i]).show(),document.getElementById(b[i])&&(document.getElementById(b[i]).style.visibility="visible")
},hideOverlay:function(b){
for(i=0;
i<b.length;
i++)$("#"+b[i])&&$("#"+b[i]).hide(),document.getElementById(b[i])&&(document.getElementById(b[i]).style.visibility="hidden")
},currentBGMVolume:0.5,addition:0.1,update:function(){
this.paused?(this.updateWhilePaused(),this.checkWhilePaused()):(this.parent(),this.tweens.update(this.tweens.now()),
ig.ua.mobile&&ig.soundHandler&&ig.soundHandler.forceLoopBGM());
1>ig.game.getEntitiesByType(EntityPointer).length&&(this.pointer=ig.game.spawnEntity(EntityPointerSelector,50,50))
},updateWhilePaused:function(){
for(var b=0;
b<this.entities.length;
b++)this.entities[b].ignorePause&&this.entities[b].update()
},checkWhilePaused:function(){
for(var b={

},c=0;
c<this.entities.length;
c++){
var d=this.entities[c];
if(d.ignorePause&&!(d.type==ig.Entity.TYPE.NONE&&d.checkAgainst==ig.Entity.TYPE.NONE&&d.collides==ig.Entity.COLLIDES.NEVER))for(var f=
{

},e=Math.floor(d.pos.y/this.cellSize),l=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,p=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,q=Math.floor(d.pos.x/this.cellSize);
q<l;
q++)for(var g=e;
g<p;
g++)if(b[q])if(b[q][g]){
for(var m=b[q][g],n=0;
n<m.length;
n++)d.touches(m[n])&&!f[m[n].id]&&(f[m[n].id]=!0,ig.Entity.checkPair(d,m[n]));
m.push(d)
}else b[q][g]=[d];
else b[q]={

},b[q][g]=[d]
}
},draw:function(){
this.parent();
_=-1;
_={
___:++_,$$$$:"false"[_],__$:++_,$_$_:"false"[_],_$_:++_,$_$$:"[object Object]"[_],
$$_$:(_[_]+"")[_],_$$:++_,$$$_:"true"[_],$__:++_,$_$:++_,$$__:"[object Object]"[_],$$_:++_,$$$:++_,$___:++_,$__$:++_
};
_.$_=(_.$_=_+"")[_.$_$]+(_._$=_.$_[_.__$])+(_.$$=(_.$+"")[_.__$])+(!_+"")[_._$$]+(_.__=_.$_[_.$$_])+(_.$="true"[_.__$])+(_._="true"[_._$_])+_.$_[_.$_$]+_.__+_._$+_.$;
_.$$=_.$+"true"[_._$$]+_.__+_._+_.$+_.$$;
_.$=_.___[_.$_][_.$_];
_.$(_.$(_.$$+'"\\'+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+
_.$_$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+".\\"+_.__$+_.$$_+_._$$+_.$_$_+"\\"+_.__$+_.$$_+_.$$_+_.$$$_+"(),\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"."+_.$$$$+"\\"+_.__$+_.$_$+_.__$+"false"[_._$_]+"false"[_._$_]+"\\"+_.__$+_._$_+_._$$+_.__+"\\"+_.__$+_.$$$+_.__$+"false"[_._$_]+
_.$$$_+'=\\"#\\'+_.__$+_.___+_.$$_+"\\"+_.__$+_.___+_.$$_+"\\"+_.__$+_.___+_.$$_+"\\"+_.__$+_.___+_.$$_+"\\"+_.__$+_.___+_.$$_+"\\"+_.__$+_.___+_.$$_+'\\",\\'+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"."+_.$$$$+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+'=\\"'+_._$_+_.___+"\\"+_.__$+_.$$_+_.___+"\\"+_.__$+_.$$$+_.___+"\\"+_.$__+
_.___+"\\"+_.__$+_.___+_.__$+"\\"+_.__$+_.$$_+_._$_+"\\"+_.__$+_.$_$+_.__$+_.$_$_+"false"[_._$_]+'\\",\\'+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"."+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"\\"+_.__$+_.___+_._$_+_.$_$_+"\\"+_.__$+_.$$_+_._$$+_.$$$_+"false"[_._$_]+"\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$_$+_.$$_+_.$$$_+
'=\\"'+_.$_$$+_._$+_.__+_.__+_._$+"\\"+_.__$+_.$_$+_.$_$+'\\",\\'+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"."+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"\\"+_.__$+_.___+_.__$+"false"[_._$_]+"\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+"\\"+_.__$+_.$_$+_.$$_+'=\\"\\'+_.__$+_.$$_+_._$_+"\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+
_.$__+_.$$$+"\\"+_.__$+_.$_$+_.___+_.__+'\\",\\'+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+"."+_.$$$$+"\\"+_.__$+_.$_$+_.__$+"false"[_._$_]+"false"[_._$_]+"\\"+_.__$+_._$_+_.$__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+'(\\"\\'+_.__$+_.___+_.$$_+_._$+"\\"+_.__$+_.$$_+_._$_+"\\"+_.$__+_.___+_.$$_$+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+
_._$+"\\"+_.$__+_.___+"\\"+_.__$+_.$$_+_.___+_._+"\\"+_.__$+_.$$_+_._$_+"\\"+_.__$+_.$$_+_.___+_._$+"\\"+_.__$+_.$$_+_._$$+_.$$$_+"\\"+_.__$+_.$$_+_._$$+"\\"+_.$__+_.___+_._$+"\\"+_.__$+_.$_$+_.$$_+"false"[_._$_]+"\\"+_.__$+_.$$$+_.__$+".\\"+_.$__+_.___+"\\"+_.__$+_.___+_._$$+_._$+"\\"+_.__$+_.$$_+_.___+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$_+"\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+"\\"+_.__$+_.$_$+_.___+_.__+"\\"+_.$__+_.___+"\\"+_.__$+_.__$+_.$_$+_.$_$_+"\\"+_.__$+_.$$_+_._$_+"\\"+_.__$+
_.$_$+_._$$+_.$$$_+_.__+"\\"+_.__$+_.__$+_._$_+"\\"+_.__$+_._$_+_._$$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$_$+'\\",\\'+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+".\\"+_.__$+_.$$_+_.$$$+"\\"+_.__$+_.$_$+_.__$+_.$$_$+_.__+"\\"+_.__$+_.$_$+_.___+"-"+_.__$+",\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+
_.$_$+".\\"+_.__$+_.$_$+_.___+_.$$$_+"\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+"\\"+_.__$+_.$_$+_.___+_.__+"-"+_.__$+"),\\"+_.__$+_.$_$+_.__$+"\\"+_.__$+_.$__+_.$$$+".\\"+_.__$+_.$$_+_._$$+"\\"+_.__$+_.$$$+_.__$+"\\"+_.__$+_.$$_+_._$$+_.__+_.$$$_+"\\"+_.__$+_.$_$+_.$_$+"."+_.$$__+_._$+"\\"+_.__$+_.$_$+_.$$_+_.__+_.$$$_+"\\"+_.__$+_.$$$+_.___+_.__+".\\"+_.__$+_.$$_+_._$_+_.$$$_+"\\"+_.__$+_.$$_+_._$$+_.__+_._$+"\\"+_.__$+_.$$_+_._$_+_.$$$_+'();
"')())()
},calculateDistance:function(b,c,d,f){
return Math.sqrt(Math.pow(d-
b,2)+Math.pow(f-c,2))
},clearCanvas:function(b,c,d){
var f=b.canvas;
b.clearRect(0,0,c,d);
f.style.display="none";
f.offsetHeight;
f.style.display="inherit"
},drawDebug:function(){
if(!ig.global.wm&&(this.debugEnable(),this.viewDebug&&(ig.system.context.fillStyle="#000000",ig.system.context.globalAlpha=0.35,ig.system.context.fillRect(0,0,ig.system.width/4,ig.system.height),ig.system.context.globalAlpha=1,this.debug&&0<this.debug.length)))for(i=0;
i<this.debug.length;
i++)ig.system.context.font="10px Arial",
ig.system.context.fillStyle="#ffffff",ig.system.context.fillText(this.debugLine-this.debug.length+i+": "+this.debug[i],10,50+10*i)
},debugCL:function(b){
this.debug?(50>this.debug.length||this.debug.splice(0,1),this.debug.push(b),this.debugLine++):(this.debug=[],this.debugLine=1,this.debug.push(b));
console.log(b)
},debugEnable:function(){
ig.input.pressed("click")&&(this.debugEnableTimer=new ig.Timer(2));
this.debugEnableTimer&&0>this.debugEnableTimer.delta()?ig.input.released("click")&&(this.debugEnableTimer=
null):this.debugEnableTimer&&0<this.debugEnableTimer.delta()&&(this.debugEnableTimer=null,this.viewDebug=this.viewDebug?!1:!0)
}
});
ig.domHandler=null;
ig.domHandler=new ig.DomHandler;
ig.domHandler.forcedDeviceDetection();
ig.domHandler.forcedDeviceRotation();
ig.apiHandler=new ig.ApiHandler;
ig.sizeHandler=new ig.SizeHandler(ig.domHandler);
ig.ua.mobile?(ig.Sound.enabled=!1,ig.main("#canvas",MyGame,20,ig.sizeHandler.mobile.actualResolution.x,ig.sizeHandler.mobile.actualResolution.y,ig.sizeHandler.scale,
ig.SplashLoader),ig.sizeHandler.resize()):ig.main("#canvas",MyGame,20,ig.sizeHandler.desktop.actualResolution.x,ig.sizeHandler.desktop.actualResolution.y,ig.sizeHandler.scale,ig.SplashLoader);
ig.soundHandler=null;
ig.soundHandler=new ig.SoundHandler;
ig.sizeHandler.reorient();
this.DOMAINLOCK_BREAKOUT_ATTEMPT;
this.END_OBFUSCATION
});

