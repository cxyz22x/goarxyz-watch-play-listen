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
SelectPlayer:"Select Player",Win:"You win!",Lose:"You lose!",Score:"Score",Time:"Time: ",
Play:"Play",MoreGames:"More Games",BestTime:"Best: ",Level:"Level: ",BikerShop:"Biker Shop",Unlock:"Unlock",StarsToUnlock:" Stars To Unlock",Select:"Select",Selected:"Selected",Brake:"Brake",Boost:"Boost",Confirm:"Confirm",Tutorial1:"Boost",Tutorial2:"Brake",Tutorial3:"Lean Backwards",Tutorial4:"Lean Forwards"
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
c=c||Y;
var d=c.createElement("script");
d.text=b;
c.head.appendChild(d).parentNode.removeChild(d)
}function e(b){
var c=!!b&&"length"in b&&b.length,d=q.type(b);
return"function"!==d&&!q.isWindow(b)&&("array"===d||0===c||"number"==
typeof c&&0<c&&c-1 in b)
}function f(b,c){
return b.nodeName&&b.nodeName.toLowerCase()===c.toLowerCase()
}function j(b,c,d){
return q.isFunction(c)?q.grep(b,function(b,da){
return!!c.call(b,da,b)!==d
}):c.nodeType?q.grep(b,function(b){
return b===c!==d
}):"string"!=typeof c?q.grep(b,function(b){
return-1<Ka.call(c,b)!==d
}):Hc.test(c)?q.filter(c,b,d):(c=q.filter(c,b),q.grep(b,function(b){
return-1<Ka.call(c,b)!==d&&1===b.nodeType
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

}function s(b,c,d,g){
var l;
try{
b&&q.isFunction(l=b.promise)?l.call(b).done(c).fail(d):b&&q.isFunction(l=b.then)?l.call(b,c,d):c.apply(void 0,[b].slice(g))
}catch(r){
d.apply(void 0,[r])
}
}function z(){
Y.removeEventListener("DOMContentLoaded",z);
b.removeEventListener("load",z);
q.ready()
}function A(){
this.expando=q.expando+A.uid++
}function B(b,c,d){
var g;
if(void 0===d&&1===b.nodeType)if(g="data-"+c.replace(Ic,"-$&").toLowerCase(),d=b.getAttribute(g),"string"==typeof d){
try{
d="true"===
d||"false"!==d&&("null"===d?null:d===+d+""?+d:Jc.test(d)?JSON.parse(d):d)
}catch(l){

}qa.set(b,c,d)
}else d=void 0;
return d
}function C(b,c,d,g){
var l,r=1,e=20,f=g?function(){
return g.cur()
}:function(){
return q.css(b,c,"")
},p=f(),u=d&&d[3]||(q.cssNumber[c]?"":"px"),j=(q.cssNumber[c]||"px"!==u&&+p)&&nb.exec(q.css(b,c));
if(j&&j[3]!==u){
u=u||j[3];
d=d||[];
j=+p||1;
do r=r||".5",j/=r,q.style(b,c,j+u);
while(r!==(r=f()/p)&&1!==r&&--e)
}return d&&(j=+j||+p||0,l=d[1]?j+(d[1]+1)*d[2]:+d[2],g&&(g.unit=u,g.start=j,
g.end=l)),l
}function E(b,c){
for(var d,g,l=[],r=0,e=b.length;
r<e;
r++)if(g=b[r],g.style)if(d=g.style.display,c){
if("none"===d&&(l[r]=T.get(g,"display")||null,l[r]||(g.style.display="")),""===g.style.display&&Bb(g)){
d=l;
var f=r,p,u=void 0;
p=g.ownerDocument;
var j=g.nodeName;
p=(g=Zb[j])?g:(u=p.body.appendChild(p.createElement(j)),g=q.css(u,"display"),u.parentNode.removeChild(u),"none"===g&&(g="block"),Zb[j]=g,g);
d[f]=p
}
}else"none"!==d&&(l[r]="none",T.set(g,"display",d));
for(r=0;
r<e;
r++)null!=l[r]&&(b[r].style.display=
l[r]);
return b
}function F(b,c){
var d;
return d="undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName(c||"*"):"undefined"!=typeof b.querySelectorAll?b.querySelectorAll(c||"*"):[],void 0===c||c&&f(b,c)?q.merge([b],d):d
}function v(b,c){
for(var d=0,g=b.length;
d<g;
d++)T.set(b[d],"globalEval",!c||T.get(c[d],"globalEval"))
}function H(b,c,d,g,l){
for(var r,e,f,p,u=c.createDocumentFragment(),j=[],m=0,N=b.length;
m<N;
m++)if(r=b[m],r||0===r)if("object"===q.type(r))q.merge(j,r.nodeType?[r]:r);
else if(Kc.test(r)){
e=
e||u.appendChild(c.createElement("div"));
f=($b.exec(r)||["",""])[1].toLowerCase();
f=ta[f]||ta._default;
e.innerHTML=f[1]+q.htmlPrefilter(r)+f[2];
for(f=f[0];
f--;
)e=e.lastChild;
q.merge(j,e.childNodes);
e=u.firstChild;
e.textContent=""
}else j.push(c.createTextNode(r));
u.textContent="";
for(m=0;
r=j[m++];
)if(g&&-1<q.inArray(r,g))l&&l.push(r);
else if(p=q.contains(r.ownerDocument,r),e=F(u.appendChild(r),"script"),p&&v(e),d)for(f=0;
r=e[f++];
)ac.test(r.type||"")&&d.push(r);
return u
}function L(){
return!0
}function M(){
return!1
}
function O(){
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
}if(null==g&&null==l?(l=d,g=d=void 0):null==l&&("string"==typeof d?(l=g,g=void 0):(l=g,g=d,d=void 0)),!1===l)l=M;
else if(!l)return b;
return 1===r&&(e=l,l=function(b){
return q().off(b),e.apply(this,arguments)
},l.guid=e.guid||(e.guid=q.guid++)),b.each(function(){
q.event.add(this,c,l,g,d)
})
}function J(b,c){
return f(b,"table")&&
f(11!==c.nodeType?c:c.firstChild,"tr")?q(">tbody",b)[0]||b:b
}function ga(b){
return b.type=(null!==b.getAttribute("type"))+"/"+b.type,b
}function P(b){
var c=Lc.exec(b.type);
return c?b.type=c[1]:b.removeAttribute("type"),b
}function Q(b,c){
var d,g,l,r,e,f;
if(1===c.nodeType){
if(T.hasData(b)&&(d=T.access(b),g=T.set(c,d),f=d.events))for(l in delete g.handle,g.events={

},f){
d=0;
for(g=f[l].length;
d<g;
d++)q.event.add(c,l,f[l][d])
}qa.hasData(b)&&(r=qa.access(b),e=q.extend({

},r),qa.set(c,e))
}
}function ba(b,c,
g,l){
c=bb.apply([],c);
var r,e,f,p,u=0,j=b.length,m=j-1,N=c[0],y=q.isFunction(N);
if(y||1<j&&"string"==typeof N&&!ea.checkClone&&Mc.test(N))return b.each(function(d){
var r=b.eq(d);
y&&(c[0]=N.call(this,d,r.html()));
ba(r,c,g,l)
});
if(j&&(r=H(c,b[0].ownerDocument,!1,b,l),e=r.firstChild,1===r.childNodes.length&&(r=e),e||l)){
e=q.map(F(r,"script"),ga);
for(f=e.length;
u<j;
u++)p=r,u!==m&&(p=q.clone(p,!0,!0),f&&q.merge(e,F(p,"script"))),g.call(b[u],p,u);
if(f){
r=e[e.length-1].ownerDocument;
q.map(e,P);
for(u=0;
u<
f;
u++)p=e[u],ac.test(p.type||"")&&!T.access(p,"globalEval")&&q.contains(r,p)&&(p.src?q._evalUrl&&q._evalUrl(p.src):d(p.textContent.replace(Oc,""),r))
}
}return b
}function V(b,c,d){
for(var g=c?q.filter(c,b):b,l=0;
null!=(c=g[l]);
l++)d||1!==c.nodeType||q.cleanData(F(c)),c.parentNode&&(d&&q.contains(c.ownerDocument,c)&&v(F(c,"script")),c.parentNode.removeChild(c));
return b
}function u(b,c,d){
var g,l,r,e,f=b.style;
return d=d||Cb(b),d&&(e=d.getPropertyValue(c)||d[c],""!==e||q.contains(b.ownerDocument,b)||
(e=q.style(b,c)),!ea.pixelMarginRight()&&Rb.test(e)&&bc.test(c)&&(g=f.width,l=f.minWidth,r=f.maxWidth,f.minWidth=f.maxWidth=f.width=e,e=d.width,f.width=g,f.minWidth=l,f.maxWidth=r)),void 0!==e?e+"":e
}function y(b,c){
return{
get:function(){
return b()?void delete this.get:(this.get=c).apply(this,arguments)
}
}
}function G(b){
var c=q.cssProps[b];
if(!c){
var c=q.cssProps,d;
a:if(d=b,!(d in cc)){
for(var g=d[0].toUpperCase()+d.slice(1),l=dc.length;
l--;
)if(d=dc[l]+g,d in cc)break a;
d=void 0
}c=c[b]=d||b
}return c
}
function D(b,c,d){
return(b=nb.exec(c))?Math.max(0,b[2]-(d||0))+(b[3]||"px"):c
}function I(b,c,d,g,l){
var r=0;
for(c=d===(g?"border":"content")?4:"width"===c?1:0;
4>c;
c+=2)"margin"===d&&(r+=q.css(b,d+Ta[c],!0,l)),g?("content"===d&&(r-=q.css(b,"padding"+Ta[c],!0,l)),"margin"!==d&&(r-=q.css(b,"border"+Ta[c]+"Width",!0,l))):(r+=q.css(b,"padding"+Ta[c],!0,l),"padding"!==d&&(r+=q.css(b,"border"+Ta[c]+"Width",!0,l)));
return r
}function aa(b,c,d){
var g,l=Cb(b),r=u(b,c,l),e="border-box"===q.css(b,"boxSizing",
!1,l);
return Rb.test(r)?r:(g=e&&(ea.boxSizingReliable()||r===b.style[c]),"auto"===r&&(r=b["offset"+c[0].toUpperCase()+c.slice(1)]),r=parseFloat(r)||0,r+I(b,c,d||(e?"border":"content"),g,l)+"px")
}function S(b,c,d,g,l){
return new S.prototype.init(b,c,d,g,l)
}function l(){
Db&&(!1===Y.hidden&&b.requestAnimationFrame?b.requestAnimationFrame(l):b.setTimeout(l,q.fx.interval),q.fx.tick())
}function p(){
return b.setTimeout(function(){
cb=void 0
}),cb=q.now()
}function K(b,c){
var d,g=0,l={
height:b
};
for(c=c?1:0;
4>
g;
g+=2-c)d=Ta[g],l["margin"+d]=l["padding"+d]=b;
return c&&(l.opacity=l.width=b),l
}function r(b,c,d){
for(var g,l=(N.tweeners[c]||[]).concat(N.tweeners["*"]),r=0,e=l.length;
r<e;
r++)if(g=l[r].call(d,c,b))return g
}function N(b,c,d){
var g,l,e=0,f=N.prefilters.length,u=q.Deferred().always(function(){
delete j.elem
}),j=function(){
if(l)return!1;
for(var c=cb||p(),c=Math.max(0,m.startTime+m.duration-c),d=1-(c/m.duration||0),g=0,r=m.tweens.length;
g<r;
g++)m.tweens[g].run(d);
return u.notifyWith(b,[m,d,c]),1>d&&
r?c:(r||u.notifyWith(b,[m,1,0]),u.resolveWith(b,[m]),!1)
},m=u.promise({
elem:b,props:q.extend({

},c),opts:q.extend(!0,{
specialEasing:{

},easing:q.easing._default
},d),originalProperties:c,originalOptions:d,startTime:cb||p(),duration:d.duration,tweens:[],createTween:function(c,d){
var g=q.Tween(b,m.opts,c,d,m.opts.specialEasing[c]||m.opts.easing);
return m.tweens.push(g),g
},stop:function(c){
var d=0,g=c?m.tweens.length:0;
if(l)return this;
for(l=!0;
d<g;
d++)m.tweens[d].run(1);
return c?(u.notifyWith(b,[m,1,0]),
u.resolveWith(b,[m,c])):u.rejectWith(b,[m,c]),this
}
});
c=m.props;
d=m.opts.specialEasing;
var y,s,D,W;
for(g in c)if(y=q.camelCase(g),s=d[y],D=c[g],Array.isArray(D)&&(s=D[1],D=c[g]=D[0]),g!==y&&(c[y]=D,delete c[g]),W=q.cssHooks[y],W&&"expand"in W)for(g in D=W.expand(D),delete c[y],D)g in c||(c[g]=D[g],d[g]=s);
else d[y]=s;
for(;
e<f;
e++)if(g=N.prefilters[e].call(m,b,c,m.opts))return q.isFunction(g.stop)&&(q._queueHooks(m.elem,m.opts.queue).stop=q.proxy(g.stop,g)),g;
return q.map(c,r,m),q.isFunction(m.opts.start)&&
m.opts.start.call(b,m),m.progress(m.opts.progress).done(m.opts.done,m.opts.complete).fail(m.opts.fail).always(m.opts.always),q.fx.timer(q.extend(j,{
elem:b,anim:m,queue:m.opts.queue
})),m
}function W(b){
return(b.match(ua)||[]).join(" ")
}function ha(b){
return b.getAttribute&&b.getAttribute("class")||""
}function ia(b,c,d,g){
var l;
if(Array.isArray(c))q.each(c,function(c,l){
d||Pc.test(b)?g(b,l):ia(b+"["+("object"==typeof l&&null!=l?c:"")+"]",l,d,g)
});
else if(d||"object"!==q.type(c))g(b,c);
else for(l in c)ia(b+
"["+l+"]",c[l],d,g)
}function la(b){
return function(c,d){
"string"!=typeof c&&(d=c,c="*");
var g,l=0,r=c.toLowerCase().match(ua)||[];
if(q.isFunction(d))for(;
g=r[l++];
)"+"===g[0]?(g=g.slice(1)||"*",(b[g]=b[g]||[]).unshift(d)):(b[g]=b[g]||[]).push(d)
}
}function ra(b,c,d,g){
function l(f){
var p;
return r[f]=!0,q.each(b[f]||[],function(b,da){
var f=da(c,d,g);
return"string"!=typeof f||e||r[f]?e?!(p=f):void 0:(c.dataTypes.unshift(f),l(f),!1)
}),p
}var r={

},e=b===Sb;
return l(c.dataTypes[0])||!r["*"]&&l("*")
}function oa(b,
c){
var d,g,l=q.ajaxSettings.flatOptions||{

};
for(d in c)void 0!==c[d]&&((l[d]?b:g||(g={

}))[d]=c[d]);
return g&&q.extend(!0,b,g),b
}var va=[],Y=b.document,Eb=Object.getPrototypeOf,za=va.slice,bb=va.concat,db=va.push,Ka=va.indexOf,La={

},eb=La.toString,Ma=La.hasOwnProperty,ob=Ma.toString,pb=ob.call(Object),ea={

},q=function(b,c){
return new q.fn.init(b,c)
},qb=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Fb=/^-ms-/,Gb=/-([a-z])/g,rb=function(b,c){
return c.toUpperCase()
};
q.fn=q.prototype={
jquery:"3.2.1",constructor:q,
length:0,toArray:function(){
return za.call(this)
},get:function(b){
return null==b?za.call(this):0>b?this[b+this.length]:this[b]
},pushStack:function(b){
b=q.merge(this.constructor(),b);
return b.prevObject=this,b
},each:function(b){
return q.each(this,b)
},map:function(b){
return this.pushStack(q.map(this,function(c,d){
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
},push:db,sort:va.sort,splice:va.splice
};
q.extend=q.fn.extend=function(){
var b,c,d,g,l,r,e=arguments[0]||{

},f=1,p=arguments.length,u=!1;
"boolean"==typeof e&&(u=e,e=arguments[f]||{

},f++);
"object"==typeof e||q.isFunction(e)||(e={

});
for(f===p&&(e=this,f--);
f<p;
f++)if(null!=(b=arguments[f]))for(c in b)d=e[c],g=b[c],e!==g&&(u&&g&&(q.isPlainObject(g)||(l=Array.isArray(g)))?(l?(l=!1,r=d&&
Array.isArray(d)?d:[]):r=d&&q.isPlainObject(d)?d:{

},e[c]=q.extend(u,r,g)):void 0!==g&&(e[c]=g));
return e
};
q.extend({
expando:"jQuery"+("3.2.1"+Math.random()).replace(/\D/g,""),isReady:!0,error:function(b){
throw Error(b);

},noop:function(){

},isFunction:function(b){
return"function"===q.type(b)
},isWindow:function(b){
return null!=b&&b===b.window
},isNumeric:function(b){
var c=q.type(b);
return("number"===c||"string"===c)&&!isNaN(b-parseFloat(b))
},isPlainObject:function(b){
var c,d;
return!(!b||"[object Object]"!==
eb.call(b))&&(!(c=Eb(b))||(d=Ma.call(c,"constructor")&&c.constructor,"function"==typeof d&&ob.call(d)===pb))
},isEmptyObject:function(b){
for(var c in b)return!1;
return!0
},type:function(b){
return null==b?b+"":"object"==typeof b||"function"==typeof b?La[eb.call(b)]||"object":typeof b
},globalEval:function(b){
d(b)
},camelCase:function(b){
return b.replace(Fb,"ms-").replace(Gb,rb)
},each:function(b,c){
var d,g=0;
if(e(b))for(d=b.length;
g<d&&!1!==c.call(b[g],g,b[g]);
g++);
else for(g in b)if(!1===c.call(b[g],g,
b[g]))break;
return b
},trim:function(b){
return null==b?"":(b+"").replace(qb,"")
},makeArray:function(b,c){
var d=c||[];
return null!=b&&(e(Object(b))?q.merge(d,"string"==typeof b?[b]:b):db.call(d,b)),d
},inArray:function(b,c,d){
return null==c?-1:Ka.call(c,b,d)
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
return bb.apply([],f)
},guid:1,proxy:function(b,c){
var d,g,l;
if("string"==typeof c&&(d=b[c],c=b,b=d),q.isFunction(b))return g=za.call(arguments,2),l=function(){
return b.apply(c||this,g.concat(za.call(arguments)))
},l.guid=b.guid=b.guid||q.guid++,l
},now:Date.now,support:ea
});
"function"==typeof Symbol&&(q.fn[Symbol.iterator]=va[Symbol.iterator]);
q.each("Boolean Number String Function Array Date RegExp Object Error Symbol".split(" "),
function(b,c){
La["[object "+c+"]"]=c.toLowerCase()
});
var Aa,fb=b,ca=function(b,c,d,g){
var l,r,e,f,p,u=c&&c.ownerDocument,j=c?c.nodeType:9;
if(d=d||[],"string"!=typeof b||!b||1!==j&&9!==j&&11!==j)return d;
if(!g&&((c?c.ownerDocument||c:wa)!==Z&&xa(c),c=c||Z,ma)){
if(11!==j&&(f=Qc.exec(b)))if(l=f[1])if(9===j){
if(!(r=c.getElementById(l)))return d;
if(r.id===l)return d.push(r),d
}else{
if(u&&(r=u.getElementById(l))&&sb(c,r)&&r.id===l)return d.push(r),d
}else{
if(f[2])return Na.apply(d,c.getElementsByTagName(b)),
d;
if((l=f[3])&&fa.getElementsByClassName&&c.getElementsByClassName)return Na.apply(d,c.getElementsByClassName(l)),d
}if(fa.qsa&&!Hb[b+" "]&&(!ka||!ka.test(b))){
if(1!==j)u=c,p=b;
else if("object"!==c.nodeName.toLowerCase()){
(e=c.getAttribute("id"))?e=e.replace(ec,fc):c.setAttribute("id",e=ja);
r=Oa(b);
for(l=r.length;
l--;
)r[l]="#"+e+" "+Ua(r[l]);
p=r.join(",");
u=Tb.test(b)&&gb(c.parentNode)||c
}if(p)try{
return Na.apply(d,u.querySelectorAll(p)),d
}catch(m){

}finally{
e===ja&&c.removeAttribute("id")
}
}
}return hb(b.replace(Ib,
"$1"),c,d,g)
},ib=function(){
function b(d,g){
return c.push(d+" ")>X.cacheLength&&delete b[c.shift()],b[d+" "]=g
}var c=[];
return b
},pa=function(b){
return b[ja]=!0,b
},sa=function(b){
var c=Z.createElement("fieldset");
try{
return!!b(c)
}catch(d){
return!1
}finally{
c.parentNode&&c.parentNode.removeChild(c)
}
},jb=function(b,c){
for(var d=b.split("|"),g=d.length;
g--;
)X.attrHandle[d[g]]=c
},tb=function(b,c){
var d=c&&b,g=d&&1===b.nodeType&&1===c.nodeType&&b.sourceIndex-c.sourceIndex;
if(g)return g;
if(d)for(;
d=d.nextSibling;
)if(d===
c)return-1;
return b?1:-1
},ub=function(b){
return function(c){
return"input"===c.nodeName.toLowerCase()&&c.type===b
}
},Jb=function(b){
return function(c){
var d=c.nodeName.toLowerCase();
return("input"===d||"button"===d)&&c.type===b
}
},vb=function(b){
return function(c){
return"form"in c?c.parentNode&&!1===c.disabled?"label"in c?"label"in c.parentNode?c.parentNode.disabled===b:c.disabled===b:c.isDisabled===b||c.isDisabled!==!b&&Rc(c)===b:c.disabled===b:"label"in c&&c.disabled===b
}
},Da=function(b){
return pa(function(c){
return c=
+c,pa(function(d,g){
for(var l,r=b([],d.length,c),e=r.length;
e--;
)d[l=r[e]]&&(d[l]=!(g[l]=d[l]))
})
})
},gb=function(b){
return b&&"undefined"!=typeof b.getElementsByTagName&&b
},wb=function(){

},Ua=function(b){
for(var c=0,d=b.length,g="";
c<d;
c++)g+=b[c].value;
return g
},Va=function(b,c,d){
var g=c.dir,l=c.next,r=l||g,e=d&&"parentNode"===r,f=Sc++;
return c.first?function(c,d,l){
for(;
c=c[g];
)if(1===c.nodeType||e)return b(c,d,l);
return!1
}:function(c,d,p){
var u,U,j,m=[Ea,f];
if(p)for(;
c=c[g];
){
if((1===c.nodeType||
e)&&b(c,d,p))return!0
}else for(;
c=c[g];
)if(1===c.nodeType||e)if(j=c[ja]||(c[ja]={

}),U=j[c.uniqueID]||(j[c.uniqueID]={

}),l&&l===c.nodeName.toLowerCase())c=c[g]||c;
else{
if((u=U[r])&&u[0]===Ea&&u[1]===f)return m[2]=u[2];
if(U[r]=m,m[2]=b(c,d,p))return!0
}return!1
}
},Wa=function(b){
return 1<b.length?function(c,d,g){
for(var l=b.length;
l--;
)if(!b[l](c,d,g))return!1;
return!0
}:b[0]
},Pa=function(b,c,d,g,l){
for(var r,e=[],f=0,p=b.length,u=null!=c;
f<p;
f++)(r=b[f])&&(d&&!d(r,g,l)||(e.push(r),u&&c.push(f)));
return e
},
Xa=function(b,c,d,g,l,r){
return g&&!g[ja]&&(g=Xa(g)),l&&!l[ja]&&(l=Xa(l,r)),pa(function(r,e,f,p){
var u,j,m=[],N=[],q=e.length,y;
if(!(y=r)){
y=c||"*";
for(var s=f.nodeType?[f]:f,D=[],W=0,K=s.length;
W<K;
W++)ca(y,s[W],D);
y=D
}y=!b||!r&&c?y:Pa(y,m,b,f,p);
s=d?l||(r?b:q||g)?[]:e:y;
if(d&&d(y,s,f,p),g){
u=Pa(s,N);
g(u,[],f,p);
for(f=u.length;
f--;
)(j=u[f])&&(s[N[f]]=!(y[N[f]]=j))
}if(r){
if(l||b){
if(l){
u=[];
for(f=s.length;
f--;
)(j=s[f])&&u.push(y[f]=j);
l(null,s=[],u,p)
}for(f=s.length;
f--;
)(j=s[f])&&-1<(u=l?Ya(r,j):
m[f])&&(r[u]=!(e[u]=j))
}
}else s=Pa(s===e?s.splice(q,s.length):s),l?l(null,e,s,p):Na.apply(e,s)
})
},Za=function(b){
var c,d,g,l=b.length,r=X.relative[b[0].type];
d=r||X.relative[" "];
for(var e=r?1:0,f=Va(function(b){
return b===c
},d,!0),u=Va(function(b){
return-1<Ya(c,b)
},d,!0),p=[function(b,d,g){
b=!r&&(g||d!==Qa)||((c=d).nodeType?f(b,d,g):u(b,d,g));
return c=null,b
}];
e<l;
e++)if(d=X.relative[b[e].type])p=[Va(Wa(p),d)];
else{
if(d=X.filter[b[e].type].apply(null,b[e].matches),d[ja]){
for(g=++e;
g<l&&!X.relative[b[g].type];
g++);

return Xa(1<e&&Wa(p),1<e&&Ua(b.slice(0,e-1).concat({
value:" "===b[e-2].type?"*":""
})).replace(Ib,"$1"),d,e<g&&Za(b.slice(e,g)),g<l&&Za(b=b.slice(g)),g<l&&Ua(b))
}p.push(d)
}return Wa(p)
},Fa,fa,X,Ra,kb,Oa,$a,hb,Qa,ya,Ga,xa,Z,na,ma,ka,Ba,Sa,sb,ja="sizzle"+1*new Date,wa=fb.document,Ea=0,Sc=0,gc=ib(),hc=ib(),Hb=ib(),Ub=function(b,c){
return b===c&&(Ga=!0),0
},Tc={

}.hasOwnProperty,ab=[],Uc=ab.pop,Vc=ab.push,Na=ab.push,ic=ab.slice,Ya=function(b,c){
for(var d=0,g=b.length;
d<g;
d++)if(b[d]===c)return d;
return-1
},
Wc=/[\x20\t\r\n\f]+/g,Ib=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,Xc=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,Yc=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,Zc=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,$c=RegExp(":((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:\\((('((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\")|((?:\\\\.|[^\\\\()[\\]]|\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:[\\x20\\t\\r\\n\\f]*([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|((?:\\\\.|[\\w-]|[^\x00-\\xa0])+))|)[\\x20\\t\\r\\n\\f]*\\])*)|.*)\\)|)"),
ad=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,Kb={
ID:/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,TAG:/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,ATTR:RegExp("^\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:[\\x20\\t\\r\\n\\f]*([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|((?:\\\\.|[\\w-]|[^\x00-\\xa0])+))|)[\\x20\\t\\r\\n\\f]*\\]"),PSEUDO:RegExp("^:((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:\\((('((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\")|((?:\\\\.|[^\\\\()[\\]]|\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:[\\x20\\t\\r\\n\\f]*([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|((?:\\\\.|[\\w-]|[^\x00-\\xa0])+))|)[\\x20\\t\\r\\n\\f]*\\])*)|.*)\\)|)"),
CHILD:RegExp("^:(only|first|last|nth|nth-last)-(child|of-type)(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)","i"),bool:RegExp("^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$","i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)",
"i")
},bd=/^(?:input|select|textarea|button)$/i,cd=/^h\d$/i,xb=/^[^{
]+\{
\s*\[native \w/,Qc=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,Tb=/[+~]/,Ha=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,Ia=function(b,c,d){
b="0x"+c-65536;
return b!==b||d?c:0>b?String.fromCharCode(b+65536):String.fromCharCode(b>>10|55296,1023&b|56320)
},ec=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,fc=function(b,c){
return c?"\x00"===b?"\ufffd":b.slice(0,-1)+"\\"+b.charCodeAt(b.length-1).toString(16)+" ":"\\"+b
},jc=function(){
xa()
},
Rc=Va(function(b){
return!0===b.disabled&&("form"in b||"label"in b)
},{
dir:"parentNode",next:"legend"
});
try{
Na.apply(ab=ic.call(wa.childNodes),wa.childNodes),ab[wa.childNodes.length].nodeType
}catch(Fd){
Na={
apply:ab.length?function(b,c){
Vc.apply(b,ic.call(c))
}:function(b,c){
for(var d=b.length,g=0;
b[d++]=c[g++];
);
b.length=d-1
}
}
}fa=ca.support={

};
kb=ca.isXML=function(b){
b=b&&(b.ownerDocument||b).documentElement;
return!!b&&"HTML"!==b.nodeName
};
xa=ca.setDocument=function(b){
var c,d;
b=b?b.ownerDocument||b:
wa;
return b!==Z&&9===b.nodeType&&b.documentElement?(Z=b,na=Z.documentElement,ma=!kb(Z),wa!==Z&&(d=Z.defaultView)&&d.top!==d&&(d.addEventListener?d.addEventListener("unload",jc,!1):d.attachEvent&&d.attachEvent("onunload",jc)),fa.attributes=sa(function(b){
return b.className="i",!b.getAttribute("className")
}),fa.getElementsByTagName=sa(function(b){
return b.appendChild(Z.createComment("")),!b.getElementsByTagName("*").length
}),fa.getElementsByClassName=xb.test(Z.getElementsByClassName),fa.getById=sa(function(b){
return na.appendChild(b).id=
ja,!Z.getElementsByName||!Z.getElementsByName(ja).length
}),fa.getById?(X.filter.ID=function(b){
var c=b.replace(Ha,Ia);
return function(b){
return b.getAttribute("id")===c
}
},X.find.ID=function(b,c){
if("undefined"!=typeof c.getElementById&&ma){
var d=c.getElementById(b);
return d?[d]:[]
}
}):(X.filter.ID=function(b){
var c=b.replace(Ha,Ia);
return function(b){
return(b="undefined"!=typeof b.getAttributeNode&&b.getAttributeNode("id"))&&b.value===c
}
},X.find.ID=function(b,c){
if("undefined"!=typeof c.getElementById&&
ma){
var d,g,l,da=c.getElementById(b);
if(da){
if(d=da.getAttributeNode("id"),d&&d.value===b)return[da];
l=c.getElementsByName(b);
for(g=0;
da=l[g++];
)if(d=da.getAttributeNode("id"),d&&d.value===b)return[da]
}return[]
}
}),X.find.TAG=fa.getElementsByTagName?function(b,c){
return"undefined"!=typeof c.getElementsByTagName?c.getElementsByTagName(b):fa.qsa?c.querySelectorAll(b):void 0
}:function(b,c){
var d,g=[],l=0,da=c.getElementsByTagName(b);
if("*"===b){
for(;
d=da[l++];
)1===d.nodeType&&g.push(d);
return g
}return da
},
X.find.CLASS=fa.getElementsByClassName&&function(b,c){
if("undefined"!=typeof c.getElementsByClassName&&ma)return c.getElementsByClassName(b)
},Ba=[],ka=[],(fa.qsa=xb.test(Z.querySelectorAll))&&(sa(function(b){
na.appendChild(b).innerHTML="<a id='"+ja+"'></a><select id='"+ja+"-\r\\' msallowcapture=''><option selected=''></option></select>";
b.querySelectorAll("[msallowcapture^='']").length&&ka.push("[*^$]=[\\x20\\t\\r\\n\\f]*(?:''|\"\")");
b.querySelectorAll("[selected]").length||ka.push("\\[[\\x20\\t\\r\\n\\f]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)");

b.querySelectorAll("[id~="+ja+"-]").length||ka.push("~=");
b.querySelectorAll(":checked").length||ka.push(":checked");
b.querySelectorAll("a#"+ja+"+*").length||ka.push(".#.+[+~]")
}),sa(function(b){
b.innerHTML="<a href='' disabled='disabled'></a><select disabled='disabled'><option/></select>";
var c=Z.createElement("input");
c.setAttribute("type","hidden");
b.appendChild(c).setAttribute("name","D");
b.querySelectorAll("[name=d]").length&&ka.push("name[\\x20\\t\\r\\n\\f]*[*^$|!~]?=");
2!==b.querySelectorAll(":enabled").length&&
ka.push(":enabled",":disabled");
na.appendChild(b).disabled=!0;
2!==b.querySelectorAll(":disabled").length&&ka.push(":enabled",":disabled");
b.querySelectorAll("*,:x");
ka.push(",.*:")
})),(fa.matchesSelector=xb.test(Sa=na.matches||na.webkitMatchesSelector||na.mozMatchesSelector||na.oMatchesSelector||na.msMatchesSelector))&&sa(function(b){
fa.disconnectedMatch=Sa.call(b,"*");
Sa.call(b,"[s!='']:x");
Ba.push("!=",":((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:\\((('((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\")|((?:\\\\.|[^\\\\()[\\]]|\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[\\w-]|[^\x00-\\xa0])+)(?:[\\x20\\t\\r\\n\\f]*([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|((?:\\\\.|[\\w-]|[^\x00-\\xa0])+))|)[\\x20\\t\\r\\n\\f]*\\])*)|.*)\\)|)")
}),
ka=ka.length&&RegExp(ka.join("|")),Ba=Ba.length&&RegExp(Ba.join("|")),c=xb.test(na.compareDocumentPosition),sb=c||xb.test(na.contains)?function(b,c){
var d=9===b.nodeType?b.documentElement:b,g=c&&c.parentNode;
return b===g||!(!g||1!==g.nodeType||!(d.contains?d.contains(g):b.compareDocumentPosition&&16&b.compareDocumentPosition(g)))
}:function(b,c){
if(c)for(;
c=c.parentNode;
)if(c===b)return!0;
return!1
},Ub=c?function(b,c){
if(b===c)return Ga=!0,0;
var d=!b.compareDocumentPosition-!c.compareDocumentPosition;

return d?d:(d=(b.ownerDocument||b)===(c.ownerDocument||c)?b.compareDocumentPosition(c):1,1&d||!fa.sortDetached&&c.compareDocumentPosition(b)===d?b===Z||b.ownerDocument===wa&&sb(wa,b)?-1:c===Z||c.ownerDocument===wa&&sb(wa,c)?1:ya?Ya(ya,b)-Ya(ya,c):0:4&d?-1:1)
}:function(b,c){
if(b===c)return Ga=!0,0;
var d,g=0;
d=b.parentNode;
var l=c.parentNode,da=[b],r=[c];
if(!d||!l)return b===Z?-1:c===Z?1:d?-1:l?1:ya?Ya(ya,b)-Ya(ya,c):0;
if(d===l)return tb(b,c);
for(d=b;
d=d.parentNode;
)da.unshift(d);
for(d=c;
d=d.parentNode;
)r.unshift(d);

for(;
da[g]===r[g];
)g++;
return g?tb(da[g],r[g]):da[g]===wa?-1:r[g]===wa?1:0
},Z):Z
};
ca.matches=function(b,c){
return ca(b,null,null,c)
};
ca.matchesSelector=function(b,c){
if((b.ownerDocument||b)!==Z&&xa(b),c=c.replace(Zc,"='$1']"),fa.matchesSelector&&ma&&!Hb[c+" "]&&(!Ba||!Ba.test(c))&&(!ka||!ka.test(c)))try{
var d=Sa.call(b,c);
if(d||fa.disconnectedMatch||b.document&&11!==b.document.nodeType)return d
}catch(g){

}return 0<ca(c,Z,null,[b]).length
};
ca.contains=function(b,c){
return(b.ownerDocument||b)!==Z&&xa(b),
sb(b,c)
};
ca.attr=function(b,c){
(b.ownerDocument||b)!==Z&&xa(b);
var d=X.attrHandle[c.toLowerCase()],d=d&&Tc.call(X.attrHandle,c.toLowerCase())?d(b,c,!ma):void 0;
return void 0!==d?d:fa.attributes||!ma?b.getAttribute(c):(d=b.getAttributeNode(c))&&d.specified?d.value:null
};
ca.escape=function(b){
return(b+"").replace(ec,fc)
};
ca.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
ca.uniqueSort=function(b){
var c,d=[],g=0,l=0;
if(Ga=!fa.detectDuplicates,ya=!fa.sortStable&&b.slice(0),
b.sort(Ub),Ga){
for(;
c=b[l++];
)c===b[l]&&(g=d.push(l));
for(;
g--;
)b.splice(d[g],1)
}return ya=null,b
};
Ra=ca.getText=function(b){
var c,d="",g=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=b.nextSibling)d+=Ra(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[g++];
)d+=Ra(c);
return d
};
X=ca.selectors={
cacheLength:50,createPseudo:pa,match:Kb,attrHandle:{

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
return b[1]=b[1].replace(Ha,Ia),b[3]=(b[3]||b[4]||b[5]||"").replace(Ha,Ia),"~="===b[2]&&(b[3]=" "+b[3]+" "),b.slice(0,4)
},CHILD:function(b){
return b[1]=b[1].toLowerCase(),"nth"===b[1].slice(0,3)?(b[3]||ca.error(b[0]),b[4]=+(b[4]?b[5]+(b[6]||1):2*("even"===b[3]||"odd"===b[3])),b[5]=+(b[7]+b[8]||"odd"===b[3])):b[3]&&ca.error(b[0]),b
},PSEUDO:function(b){
var c,d=!b[6]&&b[2];
return Kb.CHILD.test(b[0])?null:(b[3]?
b[2]=b[4]||b[5]||"":d&&$c.test(d)&&(c=Oa(d,!0))&&(c=d.indexOf(")",d.length-c)-d.length)&&(b[0]=b[0].slice(0,c),b[2]=d.slice(0,c)),b.slice(0,3))
}
},filter:{
TAG:function(b){
var c=b.replace(Ha,Ia).toLowerCase();
return"*"===b?function(){
return!0
}:function(b){
return b.nodeName&&b.nodeName.toLowerCase()===c
}
},CLASS:function(b){
var c=gc[b+" "];
return c||(c=RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))&&gc(b,function(b){
return c.test("string"==typeof b.className&&b.className||"undefined"!=
typeof b.getAttribute&&b.getAttribute("class")||"")
})
},ATTR:function(b,c,d){
return function(g){
g=ca.attr(g,b);
return null==g?"!="===c:!c||(g+="","="===c?g===d:"!="===c?g!==d:"^="===c?d&&0===g.indexOf(d):"*="===c?d&&-1<g.indexOf(d):"$="===c?d&&g.slice(-d.length)===d:"~="===c?-1<(" "+g.replace(Wc," ")+" ").indexOf(d):"|="===c&&(g===d||g.slice(0,d.length+1)===d+"-"))
}
},CHILD:function(b,c,d,g,l){
var r="nth"!==b.slice(0,3),e="last"!==b.slice(-4),f="of-type"===c;
return 1===g&&0===l?function(b){
return!!b.parentNode
}:
function(c,d,p){
var u,j,m,U,N,y;
d=r!==e?"nextSibling":"previousSibling";
var q=c.parentNode,s=f&&c.nodeName.toLowerCase();
p=!p&&!f;
var D=!1;
if(q){
if(r){
for(;
d;
){
for(U=c;
U=U[d];
)if(f?U.nodeName.toLowerCase()===s:1===U.nodeType)return!1;
y=d="only"===b&&!y&&"nextSibling"
}return!0
}if(y=[e?q.firstChild:q.lastChild],e&&p){
U=q;
m=U[ja]||(U[ja]={

});
j=m[U.uniqueID]||(m[U.uniqueID]={

});
u=j[b]||[];
D=(N=u[0]===Ea&&u[1])&&u[2];
for(U=N&&q.childNodes[N];
U=++N&&U&&U[d]||(D=N=0)||y.pop();
)if(1===U.nodeType&&++D&&U===
c){
j[b]=[Ea,N,D];
break
}
}else if(p&&(U=c,m=U[ja]||(U[ja]={

}),j=m[U.uniqueID]||(m[U.uniqueID]={

}),u=j[b]||[],N=u[0]===Ea&&u[1],D=N),!1===D)for(;
(U=++N&&U&&U[d]||(D=N=0)||y.pop())&&(!(f?U.nodeName.toLowerCase()===s:1===U.nodeType)||!++D||!(p&&(m=U[ja]||(U[ja]={

}),j=m[U.uniqueID]||(m[U.uniqueID]={

}),j[b]=[Ea,D]),U===c));
);
return D-=l,D===g||0===D%g&&0<=D/g
}
}
},PSEUDO:function(b,c){
var d,g=X.pseudos[b]||X.setFilters[b.toLowerCase()]||ca.error("unsupported pseudo: "+b);
return g[ja]?g(c):1<g.length?(d=[b,
b,"",c],X.setFilters.hasOwnProperty(b.toLowerCase())?pa(function(b,d){
for(var l,r=g(b,c),e=r.length;
e--;
)l=Ya(b,r[e]),b[l]=!(d[l]=r[e])
}):function(b){
return g(b,0,d)
}):g
}
},pseudos:{
not:pa(function(b){
var c=[],d=[],g=$a(b.replace(Ib,"$1"));
return g[ja]?pa(function(b,c,d,l){
var r;
d=g(b,null,l,[]);
for(l=b.length;
l--;
)(r=d[l])&&(b[l]=!(c[l]=r))
}):function(b,l,r){
return c[0]=b,g(c,null,r,d),c[0]=null,!d.pop()
}
}),has:pa(function(b){
return function(c){
return 0<ca(b,c).length
}
}),contains:pa(function(b){
return b=
b.replace(Ha,Ia),function(c){
return-1<(c.textContent||c.innerText||Ra(c)).indexOf(b)
}
}),lang:pa(function(b){
return ad.test(b||"")||ca.error("unsupported lang: "+b),b=b.replace(Ha,Ia).toLowerCase(),function(c){
var d;
do if(d=ma?c.lang:c.getAttribute("xml:lang")||c.getAttribute("lang"))return d=d.toLowerCase(),d===b||0===d.indexOf(b+"-");
while((c=c.parentNode)&&1===c.nodeType);
return!1
}
}),target:function(b){
var c=fb.location&&fb.location.hash;
return c&&c.slice(1)===b.id
},root:function(b){
return b===
na
},focus:function(b){
return b===Z.activeElement&&(!Z.hasFocus||Z.hasFocus())&&!(!b.type&&!b.href&&!~b.tabIndex)
},enabled:vb(!1),disabled:vb(!0),checked:function(b){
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
return cd.test(b.nodeName)
},
input:function(b){
return bd.test(b.nodeName)
},button:function(b){
var c=b.nodeName.toLowerCase();
return"input"===c&&"button"===b.type||"button"===c
},text:function(b){
var c;
return"input"===b.nodeName.toLowerCase()&&"text"===b.type&&(null==(c=b.getAttribute("type"))||"text"===c.toLowerCase())
},first:Da(function(){
return[0]
}),last:Da(function(b,c){
return[c-1]
}),eq:Da(function(b,c,d){
return[0>d?d+c:d]
}),even:Da(function(b,c){
for(var d=0;
d<c;
d+=2)b.push(d);
return b
}),odd:Da(function(b,c){
for(var d=1;
d<
c;
d+=2)b.push(d);
return b
}),lt:Da(function(b,c,d){
for(c=0>d?d+c:d;
0<=--c;
)b.push(c);
return b
}),gt:Da(function(b,c,d){
for(d=0>d?d+c:d;
++d<c;
)b.push(d);
return b
})
}
};
X.pseudos.nth=X.pseudos.eq;
for(Fa in{
radio:!0,checkbox:!0,file:!0,password:!0,image:!0
})X.pseudos[Fa]=ub(Fa);
for(Fa in{
submit:!0,reset:!0
})X.pseudos[Fa]=Jb(Fa);
wb.prototype=X.filters=X.pseudos;
X.setFilters=new wb;
Oa=ca.tokenize=function(b,c){
var d,g,l,r,e,f,u;
if(e=hc[b+" "])return c?0:e.slice(0);
e=b;
f=[];
for(u=X.preFilter;
e;
){
d&&!(g=Xc.exec(e))||
(g&&(e=e.slice(g[0].length)||e),f.push(l=[]));
d=!1;
(g=Yc.exec(e))&&(d=g.shift(),l.push({
value:d,type:g[0].replace(Ib," ")
}),e=e.slice(d.length));
for(r in X.filter)!(g=Kb[r].exec(e))||u[r]&&!(g=u[r](g))||(d=g.shift(),l.push({
value:d,type:r,matches:g
}),e=e.slice(d.length));
if(!d)break
}return c?e.length:e?ca.error(b):hc(b,f).slice(0)
};
Aa=($a=ca.compile=function(b,c){
var d,g=[],l=[],r=Hb[b+" "];
if(!r){
c||(c=Oa(b));
for(d=c.length;
d--;
)r=Za(c[d]),r[ja]?g.push(r):l.push(r);
d=Hb;
var e=0<g.length,f=0<l.length,
r=function(b,c,d,r,da){
var u,p,j,m=0,N="0",U=b&&[],y=[],q=Qa,s=b||f&&X.find.TAG("*",da),D=Ea+=null==q?1:Math.random()||0.1,W=s.length;
for(da&&(Qa=c===Z||c||da);
N!==W&&null!=(u=s[N]);
N++){
if(f&&u){
p=0;
for(c||u.ownerDocument===Z||(xa(u),d=!ma);
j=l[p++];
)if(j(u,c||Z,d)){
r.push(u);
break
}da&&(Ea=D)
}e&&((u=!j&&u)&&m--,b&&U.push(u))
}if(m+=N,e&&N!==m){
for(p=0;
j=g[p++];
)j(U,y,c,d);
if(b){
if(0<m)for(;
N--;
)U[N]||y[N]||(y[N]=Uc.call(r));
y=Pa(y)
}Na.apply(r,y);
da&&!b&&0<y.length&&1<m+g.length&&ca.uniqueSort(r)
}return da&&
(Ea=D,Qa=q),U
},r=e?pa(r):r,r=d(b,r);
r.selector=b
}return r
},hb=ca.select=function(b,c,d,g){
var l,r,e,f,u,p="function"==typeof b&&b,j=!g&&Oa(b=p.selector||b);
if(d=d||[],1===j.length){
if(r=j[0]=j[0].slice(0),2<r.length&&"ID"===(e=r[0]).type&&9===c.nodeType&&ma&&X.relative[r[1].type]){
if(c=(X.find.ID(e.matches[0].replace(Ha,Ia),c)||[])[0],!c)return d;
p&&(c=c.parentNode);
b=b.slice(r.shift().value.length)
}for(l=Kb.needsContext.test(b)?0:r.length;
l--&&!(e=r[l],X.relative[f=e.type]);
)if((u=X.find[f])&&(g=
u(e.matches[0].replace(Ha,Ia),Tb.test(r[0].type)&&gb(c.parentNode)||c))){
if(r.splice(l,1),b=g.length&&Ua(r),!b)return Na.apply(d,g),d;
break
}
}return(p||$a(b,j))(g,c,!ma,d,!c||Tb.test(b)&&gb(c.parentNode)||c),d
},fa.sortStable=ja.split("").sort(Ub).join("")===ja,fa.detectDuplicates=!!Ga,xa(),fa.sortDetached=sa(function(b){
return 1&b.compareDocumentPosition(Z.createElement("fieldset"))
}),sa(function(b){
return b.innerHTML="<a href='#'></a>","#"===b.firstChild.getAttribute("href")
})||jb("type|href|height|width",
function(b,c,d){
if(!d)return b.getAttribute(c,"type"===c.toLowerCase()?1:2)
}),fa.attributes&&sa(function(b){
return b.innerHTML="<input/>",b.firstChild.setAttribute("value",""),""===b.firstChild.getAttribute("value")
})||jb("value",function(b,c,d){
if(!d&&"input"===b.nodeName.toLowerCase())return b.defaultValue
}),sa(function(b){
return null==b.getAttribute("disabled")
})||jb("checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped",function(b,
c,d){
var g;
if(!d)return!0===b[c]?c.toLowerCase():(g=b.getAttributeNode(c))&&g.specified?g.value:null
}),ca);
q.find=Aa;
q.expr=Aa.selectors;
q.expr[":"]=q.expr.pseudos;
q.uniqueSort=q.unique=Aa.uniqueSort;
q.text=Aa.getText;
q.isXMLDoc=Aa.isXML;
q.contains=Aa.contains;
q.escapeSelector=Aa.escape;
var lb=function(b,c,d){
for(var g=[],l=void 0!==d;
(b=b[c])&&9!==b.nodeType;
)if(1===b.nodeType){
if(l&&q(b).is(d))break;
g.push(b)
}return g
},kc=function(b,c){
for(var d=[];
b;
b=b.nextSibling)1===b.nodeType&&b!==c&&d.push(b);

return d
},lc=q.expr.match.needsContext,mc=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,Hc=/^.[^:#\[\.,]*$/;
q.filter=function(b,c,d){
var g=c[0];
return d&&(b=":not("+b+")"),1===c.length&&1===g.nodeType?q.find.matchesSelector(g,b)?[g]:[]:q.find.matches(b,q.grep(c,function(b){
return 1===b.nodeType
}))
};
q.fn.extend({
find:function(b){
var c,d,g=this.length,l=this;
if("string"!=typeof b)return this.pushStack(q(b).filter(function(){
for(c=0;
c<g;
c++)if(q.contains(l[c],this))return!0
}));
d=
this.pushStack([]);
for(c=0;
c<g;
c++)q.find(b,l[c],d);
return 1<g?q.uniqueSort(d):d
},filter:function(b){
return this.pushStack(j(this,b||[],!1))
},not:function(b){
return this.pushStack(j(this,b||[],!0))
},is:function(b){
return!!j(this,"string"==typeof b&&lc.test(b)?q(b):b||[],!1).length
}
});
var nc,dd=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(q.fn.init=function(b,c,d){
var g,l;
if(!b)return this;
if(d=d||nc,"string"==typeof b){
if(g="<"===b[0]&&">"===b[b.length-1]&&3<=b.length?[null,b,null]:dd.exec(b),!g||!g[1]&&
c)return!c||c.jquery?(c||d).find(b):this.constructor(c).find(b);
if(g[1]){
if(c=c instanceof q?c[0]:c,q.merge(this,q.parseHTML(g[1],c&&c.nodeType?c.ownerDocument||c:Y,!0)),mc.test(g[1])&&q.isPlainObject(c))for(g in c)q.isFunction(this[g])?this[g](c[g]):this.attr(g,c[g]);
return this
}return l=Y.getElementById(g[2]),l&&(this[0]=l,this.length=1),this
}return b.nodeType?(this[0]=b,this.length=1,this):q.isFunction(b)?void 0!==d.ready?d.ready(b):b(q):q.makeArray(b,this)
}).prototype=q.fn;
nc=q(Y);
var ed=/^(?:parents|prev(?:Until|All))/,
fd={
children:!0,contents:!0,next:!0,prev:!0
};
q.fn.extend({
has:function(b){
var c=q(b,this),d=c.length;
return this.filter(function(){
for(var b=0;
b<d;
b++)if(q.contains(this,c[b]))return!0
})
},closest:function(b,c){
var d,g=0,l=this.length,r=[],e="string"!=typeof b&&q(b);
if(!lc.test(b))for(;
g<l;
g++)for(d=this[g];
d&&d!==c;
d=d.parentNode)if(11>d.nodeType&&(e?-1<e.index(d):1===d.nodeType&&q.find.matchesSelector(d,b))){
r.push(d);
break
}return this.pushStack(1<r.length?q.uniqueSort(r):r)
},index:function(b){
return b?
"string"==typeof b?Ka.call(q(b),this[0]):Ka.call(this,b.jquery?b[0]:b):this[0]&&this[0].parentNode?this.first().prevAll().length:-1
},add:function(b,c){
return this.pushStack(q.uniqueSort(q.merge(this.get(),q(b,c))))
},addBack:function(b){
return this.add(null==b?this.prevObject:this.prevObject.filter(b))
}
});
q.each({
parent:function(b){
return(b=b.parentNode)&&11!==b.nodeType?b:null
},parents:function(b){
return lb(b,"parentNode")
},parentsUntil:function(b,c,d){
return lb(b,"parentNode",d)
},next:function(b){
return n(b,
"nextSibling")
},prev:function(b){
return n(b,"previousSibling")
},nextAll:function(b){
return lb(b,"nextSibling")
},prevAll:function(b){
return lb(b,"previousSibling")
},nextUntil:function(b,c,d){
return lb(b,"nextSibling",d)
},prevUntil:function(b,c,d){
return lb(b,"previousSibling",d)
},siblings:function(b){
return kc((b.parentNode||{

}).firstChild,b)
},children:function(b){
return kc(b.firstChild)
},contents:function(b){
return f(b,"iframe")?b.contentDocument:(f(b,"template")&&(b=b.content||b),q.merge([],b.childNodes))
}
},
function(b,c){
q.fn[b]=function(d,g){
var l=q.map(this,c,d);
return"Until"!==b.slice(-5)&&(g=d),g&&"string"==typeof g&&(l=q.filter(g,l)),1<this.length&&(fd[b]||q.uniqueSort(l),ed.test(b)&&l.reverse()),this.pushStack(l)
}
});
var ua=/[^\x20\t\r\n\f]+/g;
q.Callbacks=function(b){
var c;
if("string"==typeof b){
var d={

};
c=(q.each(b.match(ua)||[],function(b,c){
d[c]=!0
}),d)
}else c=q.extend({

},b);
b=c;
var g,l,r,e,f=[],u=[],p=-1,j=function(){
e=e||b.once;
for(r=g=!0;
u.length;
p=-1)for(l=u.shift();
++p<f.length;
)!1===f[p].apply(l[0],
l[1])&&b.stopOnFalse&&(p=f.length,l=!1);
b.memory||(l=!1);
g=!1;
e&&(f=l?[]:"")
},m={
add:function(){
return f&&(l&&!g&&(p=f.length-1,u.push(l)),function Nc(c){
q.each(c,function(c,d){
q.isFunction(d)?b.unique&&m.has(d)||f.push(d):d&&d.length&&"string"!==q.type(d)&&Nc(d)
})
}(arguments),l&&!g&&j()),this
},remove:function(){
return q.each(arguments,function(b,c){
for(var d;
-1<(d=q.inArray(c,f,d));
)f.splice(d,1),d<=p&&p--
}),this
},has:function(b){
return b?-1<q.inArray(b,f):0<f.length
},empty:function(){
return f&&
(f=[]),this
},disable:function(){
return e=u=[],f=l="",this
},disabled:function(){
return!f
},lock:function(){
return e=u=[],l||g||(f=l=""),this
},locked:function(){
return!!e
},fireWith:function(b,c){
return e||(c=c||[],c=[b,c.slice?c.slice():c],u.push(c),g||j()),this
},fire:function(){
return m.fireWith(this,arguments),this
},fired:function(){
return!!r
}
};
return m
};
q.extend({
Deferred:function(c){
var d=[["notify","progress",q.Callbacks("memory"),q.Callbacks("memory"),2],["resolve","done",q.Callbacks("once memory"),
q.Callbacks("once memory"),0,"resolved"],["reject","fail",q.Callbacks("once memory"),q.Callbacks("once memory"),1,"rejected"]],l="pending",r={
state:function(){
return l
},always:function(){
return e.done(arguments).fail(arguments),this
},"catch":function(b){
return r.then(null,b)
},pipe:function(){
var b=arguments;
return q.Deferred(function(c){
q.each(d,function(d,g){
var l=q.isFunction(b[g[4]])&&b[g[4]];
e[g[1]](function(){
var b=l&&l.apply(this,arguments);
b&&q.isFunction(b.promise)?b.promise().progress(c.notify).done(c.resolve).fail(c.reject):
c[g[0]+"With"](this,l?[b]:arguments)
})
});
b=null
}).promise()
},then:function(c,l,r){
function e(c,d,l,r){
return function(){
var u=this,p=arguments,j=function(){
var b,j;
if(!(c<f)){
if(b=l.apply(u,p),b===d.promise())throw new TypeError("Thenable self-resolution");
j=b&&("object"==typeof b||"function"==typeof b)&&b.then;
q.isFunction(j)?r?j.call(b,e(f,d,m,r),e(f,d,g,r)):(f++,j.call(b,e(f,d,m,r),e(f,d,g,r),e(f,d,m,d.notifyWith))):(l!==m&&(u=void 0,p=[b]),(r||d.resolveWith)(u,p))
}
},da=r?j:function(){
try{
j()
}catch(b){
q.Deferred.exceptionHook&&
q.Deferred.exceptionHook(b,da.stackTrace),c+1>=f&&(l!==g&&(u=void 0,p=[b]),d.rejectWith(u,p))
}
};
c?da():(q.Deferred.getStackHook&&(da.stackTrace=q.Deferred.getStackHook()),b.setTimeout(da))
}
}var f=0;
return q.Deferred(function(b){
d[0][3].add(e(0,b,q.isFunction(r)?r:m,b.notifyWith));
d[1][3].add(e(0,b,q.isFunction(c)?c:m));
d[2][3].add(e(0,b,q.isFunction(l)?l:g))
}).promise()
},promise:function(b){
return null!=b?q.extend(b,r):r
}
},e={

};
return q.each(d,function(b,c){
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
var c=arguments.length,d=c,g=Array(d),l=za.call(arguments),r=q.Deferred(),e=function(b){
return function(d){
g[b]=this;
l[b]=1<arguments.length?za.call(arguments):d;
--c||r.resolveWith(g,l)
}
};
if(1>=c&&(s(b,r.done(e(d)).resolve,r.reject,!c),"pending"===r.state()||q.isFunction(l[d]&&l[d].then)))return r.then();

for(;
d--;
)s(l[d],e(d),r.reject);
return r.promise()
}
});
var gd=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
q.Deferred.exceptionHook=function(c,d){
b.console&&b.console.warn&&c&&gd.test(c.name)&&b.console.warn("jQuery.Deferred exception: "+c.message,c.stack,d)
};
q.readyException=function(c){
b.setTimeout(function(){
throw c;

})
};
var Vb=q.Deferred();
q.fn.ready=function(b){
return Vb.then(b)["catch"](function(b){
q.readyException(b)
}),this
};
q.extend({
isReady:!1,readyWait:1,ready:function(b){
(!0===
b?--q.readyWait:q.isReady)||(q.isReady=!0,!0!==b&&0<--q.readyWait||Vb.resolveWith(Y,[q]))
}
});
q.ready.then=Vb.then;
"complete"===Y.readyState||"loading"!==Y.readyState&&!Y.documentElement.doScroll?b.setTimeout(q.ready):(Y.addEventListener("DOMContentLoaded",z),b.addEventListener("load",z));
var Ja=function(b,c,d,g,l,r,e){
var f=0,u=b.length,p=null==d;
if("object"===q.type(d))for(f in l=!0,d)Ja(b,c,f,d[f],!0,r,e);
else if(void 0!==g&&(l=!0,q.isFunction(g)||(e=!0),p&&(e?(c.call(b,g),c=null):(p=c,c=function(b,
c,d){
return p.call(q(b),d)
})),c))for(;
f<u;
f++)c(b[f],d,e?g:g.call(b[f],f,c(b[f],d)));
return l?b:p?c.call(b):u?c(b[0],d):r
},Lb=function(b){
return 1===b.nodeType||9===b.nodeType||!+b.nodeType
};
A.uid=1;
A.prototype={
cache:function(b){
var c=b[this.expando];
return c||(c={

},Lb(b)&&(b.nodeType?b[this.expando]=c:Object.defineProperty(b,this.expando,{
value:c,configurable:!0
}))),c
},set:function(b,c,d){
var g;
b=this.cache(b);
if("string"==typeof c)b[q.camelCase(c)]=d;
else for(g in c)b[q.camelCase(g)]=c[g];
return b
},
get:function(b,c){
return void 0===c?this.cache(b):b[this.expando]&&b[this.expando][q.camelCase(c)]
},access:function(b,c,d){
return void 0===c||c&&"string"==typeof c&&void 0===d?this.get(b,c):(this.set(b,c,d),void 0!==d?d:c)
},remove:function(b,c){
var d,g=b[this.expando];
if(void 0!==g){
if(void 0!==c){
Array.isArray(c)?c=c.map(q.camelCase):(c=q.camelCase(c),c=c in g?[c]:c.match(ua)||[]);
for(d=c.length;
d--;
)delete g[c[d]]
}(void 0===c||q.isEmptyObject(g))&&(b.nodeType?b[this.expando]=void 0:delete b[this.expando])
}
},
hasData:function(b){
b=b[this.expando];
return void 0!==b&&!q.isEmptyObject(b)
}
};
var T=new A,qa=new A,Jc=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,Ic=/[A-Z]/g;
q.extend({
hasData:function(b){
return qa.hasData(b)||T.hasData(b)
},data:function(b,c,d){
return qa.access(b,c,d)
},removeData:function(b,c){
qa.remove(b,c)
},_data:function(b,c,d){
return T.access(b,c,d)
},_removeData:function(b,c){
T.remove(b,c)
}
});
q.fn.extend({
data:function(b,c){
var d,g,l,r=this[0],e=r&&r.attributes;
if(void 0===b){
if(this.length&&(l=qa.get(r),
1===r.nodeType&&!T.get(r,"hasDataAttrs"))){
for(d=e.length;
d--;
)e[d]&&(g=e[d].name,0===g.indexOf("data-")&&(g=q.camelCase(g.slice(5)),B(r,g,l[g])));
T.set(r,"hasDataAttrs",!0)
}return l
}return"object"==typeof b?this.each(function(){
qa.set(this,b)
}):Ja(this,function(c){
var d;
if(r&&void 0===c){
if((d=qa.get(r,b),void 0!==d)||(d=B(r,b),void 0!==d))return d
}else this.each(function(){
qa.set(this,b,c)
})
},null,c,1<arguments.length,null,!0)
},removeData:function(b){
return this.each(function(){
qa.remove(this,b)
})
}
});

q.extend({
queue:function(b,c,d){
var g;
if(b)return c=(c||"fx")+"queue",g=T.get(b,c),d&&(!g||Array.isArray(d)?g=T.access(b,c,q.makeArray(d)):g.push(d)),g||[]
},dequeue:function(b,c){
c=c||"fx";
var d=q.queue(b,c),g=d.length,l=d.shift(),r=q._queueHooks(b,c),e=function(){
q.dequeue(b,c)
};
"inprogress"===l&&(l=d.shift(),g--);
l&&("fx"===c&&d.unshift("inprogress"),delete r.stop,l.call(b,e,r));
!g&&r&&r.empty.fire()
},_queueHooks:function(b,c){
var d=c+"queueHooks";
return T.get(b,d)||T.access(b,d,{
empty:q.Callbacks("once memory").add(function(){
T.remove(b,
[c+"queue",d])
})
})
}
});
q.fn.extend({
queue:function(b,c){
var d=2;
return"string"!=typeof b&&(c=b,b="fx",d--),arguments.length<d?q.queue(this[0],b):void 0===c?this:this.each(function(){
var d=q.queue(this,b,c);
q._queueHooks(this,b);
"fx"===b&&"inprogress"!==d[0]&&q.dequeue(this,b)
})
},dequeue:function(b){
return this.each(function(){
q.dequeue(this,b)
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,c){
var d,g=1,l=q.Deferred(),r=this,e=this.length,f=function(){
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
var oc=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/.source,nb=RegExp("^(?:([+-])=|)("+oc+")([a-z%]*)$","i"),Ta=["Top","Right","Bottom","Left"],Bb=function(b,c){
return b=c||b,"none"===b.style.display||""===b.style.display&&q.contains(b.ownerDocument,b)&&"none"===q.css(b,"display")
},pc=function(b,c,d,g){
var l,r={

};
for(l in c)r[l]=b.style[l],b.style[l]=c[l];
d=
d.apply(b,g||[]);
for(l in c)b.style[l]=r[l];
return d
},Zb={

};
q.fn.extend({
show:function(){
return E(this,!0)
},hide:function(){
return E(this)
},toggle:function(b){
return"boolean"==typeof b?b?this.show():this.hide():this.each(function(){
Bb(this)?q(this).show():q(this).hide()
})
}
});
var qc=/^(?:checkbox|radio)$/i,$b=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,ac=/^$|\/(?:java|ecma)script/i,ta={
option:[1,"<select multiple='multiple'>","</select>"],thead:[1,"<table>","</table>"],col:[2,"<table><colgroup>","</colgroup></table>"],
tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],_default:[0,"",""]
};
ta.optgroup=ta.option;
ta.tbody=ta.tfoot=ta.colgroup=ta.caption=ta.thead;
ta.th=ta.td;
var Kc=/<|&#?\w+;
/,Mb=Y.createDocumentFragment().appendChild(Y.createElement("div")),Nb=Y.createElement("input");
Nb.setAttribute("type","radio");
Nb.setAttribute("checked","checked");
Nb.setAttribute("name","t");
Mb.appendChild(Nb);
ea.checkClone=Mb.cloneNode(!0).cloneNode(!0).lastChild.checked;
Mb.innerHTML=
"<textarea>x</textarea>";
ea.noCloneChecked=!!Mb.cloneNode(!0).lastChild.defaultValue;
!0;
var Ob=Y.documentElement,hd=/^key/,id=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,rc=/^([^.]*)(?:\.(.+)|)/;
q.event={
global:{

},add:function(b,c,d,g,l){
var r,e,f,u,p,j,m,N,y,s;
if(p=T.get(b)){
d.handler&&(r=d,d=r.handler,l=r.selector);
l&&q.find.matchesSelector(Ob,l);
d.guid||(d.guid=q.guid++);
(u=p.events)||(u=p.events={

});
(e=p.handle)||(e=p.handle=function(c){
return"undefined"!=typeof q&&q.event.triggered!==c.type?
q.event.dispatch.apply(b,arguments):void 0
});
c=(c||"").match(ua)||[""];
for(p=c.length;
p--;
)f=rc.exec(c[p])||[],y=s=f[1],f=(f[2]||"").split(".").sort(),y&&(m=q.event.special[y]||{

},y=(l?m.delegateType:m.bindType)||y,m=q.event.special[y]||{

},j=q.extend({
type:y,origType:s,data:g,handler:d,guid:d.guid,selector:l,needsContext:l&&q.expr.match.needsContext.test(l),namespace:f.join(".")
},r),(N=u[y])||(N=u[y]=[],N.delegateCount=0,m.setup&&!1!==m.setup.call(b,g,f,e)||b.addEventListener&&b.addEventListener(y,
e)),m.add&&(m.add.call(b,j),j.handler.guid||(j.handler.guid=d.guid)),l?N.splice(N.delegateCount++,0,j):N.push(j),q.event.global[y]=!0)
}
},remove:function(b,c,d,g,l){
var r,e,f,u,p,j,m,N,y,s,D,W=T.hasData(b)&&T.get(b);
if(W&&(u=W.events)){
c=(c||"").match(ua)||[""];
for(p=c.length;
p--;
)if(f=rc.exec(c[p])||[],y=D=f[1],s=(f[2]||"").split(".").sort(),y){
m=q.event.special[y]||{

};
y=(g?m.delegateType:m.bindType)||y;
N=u[y]||[];
f=f[2]&&RegExp("(^|\\.)"+s.join("\\.(?:.*\\.|)")+"(\\.|$)");
for(e=r=N.length;
r--;
)j=
N[r],!l&&D!==j.origType||d&&d.guid!==j.guid||f&&!f.test(j.namespace)||g&&g!==j.selector&&("**"!==g||!j.selector)||(N.splice(r,1),j.selector&&N.delegateCount--,m.remove&&m.remove.call(b,j));
e&&!N.length&&(m.teardown&&!1!==m.teardown.call(b,s,W.handle)||q.removeEvent(b,y,W.handle),delete u[y])
}else for(y in u)q.event.remove(b,y+c[p],d,g,!0);
q.isEmptyObject(u)&&T.remove(b,"handle events")
}
},dispatch:function(b){
var c=q.event.fix(b),d,g,l,r,e,f,u=Array(arguments.length);
g=(T.get(this,"events")||{

})[c.type]||
[];
var p=q.event.special[c.type]||{

};
u[0]=c;
for(d=1;
d<arguments.length;
d++)u[d]=arguments[d];
if(c.delegateTarget=this,!p.preDispatch||!1!==p.preDispatch.call(this,c)){
f=q.event.handlers.call(this,c,g);
for(d=0;
(r=f[d++])&&!c.isPropagationStopped();
){
c.currentTarget=r.elem;
for(g=0;
(e=r.handlers[g++])&&!c.isImmediatePropagationStopped();
)c.rnamespace&&!c.rnamespace.test(e.namespace)||(c.handleObj=e,c.data=e.data,l=((q.event.special[e.origType]||{

}).handle||e.handler).apply(r.elem,u),void 0!==l&&!1===
(c.result=l)&&(c.preventDefault(),c.stopPropagation()))
}return p.postDispatch&&p.postDispatch.call(this,c),c.result
}
},handlers:function(b,c){
var d,g,l,r,e,f=[],u=c.delegateCount,p=b.target;
if(u&&p.nodeType&&!("click"===b.type&&1<=b.button))for(;
p!==this;
p=p.parentNode||this)if(1===p.nodeType&&("click"!==b.type||!0!==p.disabled)){
r=[];
e={

};
for(d=0;
d<u;
d++)g=c[d],l=g.selector+" ",void 0===e[l]&&(e[l]=g.needsContext?-1<q(l,this).index(p):q.find(l,this,null,[p]).length),e[l]&&r.push(g);
r.length&&f.push({
elem:p,
handlers:r
})
}return p=this,u<c.length&&f.push({
elem:p,handlers:c.slice(u)
}),f
},addProp:function(b,c){
Object.defineProperty(q.Event.prototype,b,{
enumerable:!0,configurable:!0,get:q.isFunction(c)?function(){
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
return b[q.expando]?b:new q.Event(b)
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
q.removeEvent=function(b,c,d){
b.removeEventListener&&
b.removeEventListener(c,d)
};
q.Event=function(b,c){
return this instanceof q.Event?(b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||void 0===b.defaultPrevented&&!1===b.returnValue?L:M,this.target=b.target&&3===b.target.nodeType?b.target.parentNode:b.target,this.currentTarget=b.currentTarget,this.relatedTarget=b.relatedTarget):this.type=b,c&&q.extend(this,c),this.timeStamp=b&&b.timeStamp||q.now(),void(this[q.expando]=!0)):new q.Event(b,c)
};
q.Event.prototype=
{
constructor:q.Event,isDefaultPrevented:M,isPropagationStopped:M,isImmediatePropagationStopped:M,isSimulated:!1,preventDefault:function(){
var b=this.originalEvent;
this.isDefaultPrevented=L;
b&&!this.isSimulated&&b.preventDefault()
},stopPropagation:function(){
var b=this.originalEvent;
this.isPropagationStopped=L;
b&&!this.isSimulated&&b.stopPropagation()
},stopImmediatePropagation:function(){
var b=this.originalEvent;
this.isImmediatePropagationStopped=L;
b&&!this.isSimulated&&b.stopImmediatePropagation();

this.stopPropagation()
}
};
q.each({
altKey:!0,bubbles:!0,cancelable:!0,changedTouches:!0,ctrlKey:!0,detail:!0,eventPhase:!0,metaKey:!0,pageX:!0,pageY:!0,shiftKey:!0,view:!0,"char":!0,charCode:!0,key:!0,keyCode:!0,button:!0,buttons:!0,clientX:!0,clientY:!0,offsetX:!0,offsetY:!0,pointerId:!0,pointerType:!0,screenX:!0,screenY:!0,targetTouches:!0,toElement:!0,touches:!0,which:function(b){
var c=b.button;
return null==b.which&&hd.test(b.type)?null!=b.charCode?b.charCode:b.keyCode:!b.which&&void 0!==c&&id.test(b.type)?
1&c?1:2&c?3:4&c?2:0:b.which
}
},q.event.addProp);
q.each({
mouseenter:"mouseover",mouseleave:"mouseout",pointerenter:"pointerover",pointerleave:"pointerout"
},function(b,c){
q.event.special[b]={
delegateType:c,bindType:c,handle:function(b){
var d,g=b.relatedTarget,l=b.handleObj;
return g&&(g===this||q.contains(this,g))||(b.type=l.origType,d=l.handler.apply(this,arguments),b.type=c),d
}
}
});
q.fn.extend({
on:function(b,c,d,g){
return R(this,b,c,d,g)
},one:function(b,c,d,g){
return R(this,b,c,d,g,1)
},off:function(b,
c,d){
var g,l;
if(b&&b.preventDefault&&b.handleObj)return g=b.handleObj,q(b.delegateTarget).off(g.namespace?g.origType+"."+g.namespace:g.origType,g.selector,g.handler),this;
if("object"==typeof b){
for(l in b)this.off(l,c,b[l]);
return this
}return!1!==c&&"function"!=typeof c||(d=c,c=void 0),!1===d&&(d=M),this.each(function(){
q.event.remove(this,b,d,c)
})
}
});
var jd=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,kd=/<script|<style|<link/i,Mc=/checked\s*(?:[^=]|=\s*.checked.)/i,
Lc=/^true\/(.*)/,Oc=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
q.extend({
htmlPrefilter:function(b){
return b.replace(jd,"<$1></$2>")
},clone:function(b,c,d){
var g,l,r,e,f=b.cloneNode(!0),p=q.contains(b.ownerDocument,b);
if(!ea.noCloneChecked&&!(1!==b.nodeType&&11!==b.nodeType||q.isXMLDoc(b))){
e=F(f);
r=F(b);
g=0;
for(l=r.length;
g<l;
g++){
var u=r[g],j=e[g],m=j.nodeName.toLowerCase();
"input"===m&&qc.test(u.type)?j.checked=u.checked:"input"!==m&&"textarea"!==m||(j.defaultValue=u.defaultValue)
}
}if(c)if(d){
r=
r||F(b);
e=e||F(f);
g=0;
for(l=r.length;
g<l;
g++)Q(r[g],e[g])
}else Q(b,f);
return e=F(f,"script"),0<e.length&&v(e,!p&&F(b,"script")),f
},cleanData:function(b){
for(var c,d,g,l=q.event.special,r=0;
void 0!==(d=b[r]);
r++)if(Lb(d)){
if(c=d[T.expando]){
if(c.events)for(g in c.events)l[g]?q.event.remove(d,g):q.removeEvent(d,g,c.handle);
d[T.expando]=void 0
}d[qa.expando]&&(d[qa.expando]=void 0)
}
}
});
q.fn.extend({
detach:function(b){
return V(this,b,!0)
},remove:function(b){
return V(this,b)
},text:function(b){
return Ja(this,
function(b){
return void 0===b?q.text(this):this.empty().each(function(){
1!==this.nodeType&&11!==this.nodeType&&9!==this.nodeType||(this.textContent=b)
})
},null,b,arguments.length)
},append:function(){
return ba(this,arguments,function(b){
(1===this.nodeType||11===this.nodeType||9===this.nodeType)&&J(this,b).appendChild(b)
})
},prepend:function(){
return ba(this,arguments,function(b){
if(1===this.nodeType||11===this.nodeType||9===this.nodeType){
var c=J(this,b);
c.insertBefore(b,c.firstChild)
}
})
},before:function(){
return ba(this,
arguments,function(b){
this.parentNode&&this.parentNode.insertBefore(b,this)
})
},after:function(){
return ba(this,arguments,function(b){
this.parentNode&&this.parentNode.insertBefore(b,this.nextSibling)
})
},empty:function(){
for(var b,c=0;
null!=(b=this[c]);
c++)1===b.nodeType&&(q.cleanData(F(b,!1)),b.textContent="");
return this
},clone:function(b,c){
return b=null!=b&&b,c=null==c?b:c,this.map(function(){
return q.clone(this,b,c)
})
},html:function(b){
return Ja(this,function(b){
var c=this[0]||{

},d=0,g=this.length;

if(void 0===b&&1===c.nodeType)return c.innerHTML;
if("string"==typeof b&&!kd.test(b)&&!ta[($b.exec(b)||["",""])[1].toLowerCase()]){
b=q.htmlPrefilter(b);
try{
for(;
d<g;
d++)c=this[d]||{

},1===c.nodeType&&(q.cleanData(F(c,!1)),c.innerHTML=b);
c=0
}catch(l){

}
}c&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(){
var b=[];
return ba(this,arguments,function(c){
var d=this.parentNode;
0>q.inArray(this,b)&&(q.cleanData(F(this)),d&&d.replaceChild(c,this))
},b)
}
});
q.each({
appendTo:"append",prependTo:"prepend",
insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
q.fn[b]=function(b){
for(var d=[],g=q(b),l=g.length-1,r=0;
r<=l;
r++)b=r===l?this:this.clone(!0),q(g[r])[c](b),db.apply(d,b.get());
return this.pushStack(d)
}
});
var bc=/^margin/,Rb=RegExp("^("+oc+")(?!px)[a-z%]+$","i"),Cb=function(c){
var d=c.ownerDocument.defaultView;
return d&&d.opener||(d=b),d.getComputedStyle(c)
},Qb=function(){
if(Ca){
Ca.style.cssText="box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%";

Ca.innerHTML="";
Ob.appendChild(Pb);
var c=b.getComputedStyle(Ca);
sc="1%"!==c.top;
tc="2px"===c.marginLeft;
uc="4px"===c.width;
Ca.style.marginRight="50%";
vc="4px"===c.marginRight;
Ob.removeChild(Pb);
Ca=null
}
},sc,uc,vc,tc,Pb=Y.createElement("div"),Ca=Y.createElement("div");
Ca.style&&(Ca.style.backgroundClip="content-box",Ca.cloneNode(!0).style.backgroundClip="",ea.clearCloneStyle="content-box"===Ca.style.backgroundClip,Pb.style.cssText="border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute",
Pb.appendChild(Ca),q.extend(ea,{
pixelPosition:function(){
return Qb(),sc
},boxSizingReliable:function(){
return Qb(),uc
},pixelMarginRight:function(){
return Qb(),vc
},reliableMarginLeft:function(){
return Qb(),tc
}
}));
!0;
var ld=/^(none|table(?!-c[ea]).+)/,wc=/^--/,md={
position:"absolute",visibility:"hidden",display:"block"
},xc={
letterSpacing:"0",fontWeight:"400"
},dc=["Webkit","Moz","ms"],cc=Y.createElement("div").style;
q.extend({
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
},style:function(b,c,d,g){
if(b&&3!==b.nodeType&&8!==b.nodeType&&b.style){
var l,r,e,f=q.camelCase(c),p=wc.test(c),u=b.style;
return p||(c=G(f)),e=q.cssHooks[c]||q.cssHooks[f],void 0===d?e&&"get"in e&&void 0!==(l=e.get(b,!1,g))?l:u[c]:(r=typeof d,"string"===r&&(l=nb.exec(d))&&l[1]&&
(d=C(b,c,l),r="number"),null!=d&&d===d&&("number"===r&&(d+=l&&l[3]||(q.cssNumber[f]?"":"px")),ea.clearCloneStyle||""!==d||0!==c.indexOf("background")||(u[c]="inherit"),e&&"set"in e&&void 0===(d=e.set(b,d,g))||(p?u.setProperty(c,d):u[c]=d)),void 0)
}
},css:function(b,c,d,g){
var l,r,e,f=q.camelCase(c);
return wc.test(c)||(c=G(f)),e=q.cssHooks[c]||q.cssHooks[f],e&&"get"in e&&(l=e.get(b,!0,d)),void 0===l&&(l=u(b,c,g)),"normal"===l&&c in xc&&(l=xc[c]),""===d||d?(r=parseFloat(l),!0===d||isFinite(r)?r||0:l):
l
}
});
q.each(["height","width"],function(b,c){
q.cssHooks[c]={
get:function(b,d,g){
if(d)return!ld.test(q.css(b,"display"))||b.getClientRects().length&&b.getBoundingClientRect().width?aa(b,c,g):pc(b,md,function(){
return aa(b,c,g)
})
},set:function(b,d,g){
var l,r=g&&Cb(b);
g=g&&I(b,c,g,"border-box"===q.css(b,"boxSizing",!1,r),r);
return g&&(l=nb.exec(d))&&"px"!==(l[3]||"px")&&(b.style[c]=d,d=q.css(b,c)),D(b,d,g)
}
}
});
q.cssHooks.marginLeft=y(ea.reliableMarginLeft,function(b,c){
if(c)return(parseFloat(u(b,"marginLeft"))||
b.getBoundingClientRect().left-pc(b,{
marginLeft:0
},function(){
return b.getBoundingClientRect().left
}))+"px"
});
q.each({
margin:"",padding:"",border:"Width"
},function(b,c){
q.cssHooks[b+c]={
expand:function(d){
var g=0,l={

};
for(d="string"==typeof d?d.split(" "):[d];
4>g;
g++)l[b+Ta[g]+c]=d[g]||d[g-2]||d[0];
return l
}
};
bc.test(b)||(q.cssHooks[b+c].set=D)
});
q.fn.extend({
css:function(b,c){
return Ja(this,function(b,c,d){
var g,l={

},r=0;
if(Array.isArray(c)){
d=Cb(b);
for(g=c.length;
r<g;
r++)l[c[r]]=q.css(b,c[r],!1,
d);
return l
}return void 0!==d?q.style(b,c,d):q.css(b,c)
},b,c,1<arguments.length)
}
});
q.Tween=S;
S.prototype={
constructor:S,init:function(b,c,d,g,l,r){
this.elem=b;
this.prop=d;
this.easing=l||q.easing._default;
this.options=c;
this.start=this.now=this.cur();
this.end=g;
this.unit=r||(q.cssNumber[d]?"":"px")
},cur:function(){
var b=S.propHooks[this.prop];
return b&&b.get?b.get(this):S.propHooks._default.get(this)
},run:function(b){
var c,d=S.propHooks[this.prop];
return this.options.duration?this.pos=c=q.easing[this.easing](b,
this.options.duration*b,0,1,this.options.duration):this.pos=c=b,this.now=(this.end-this.start)*c+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),d&&d.set?d.set(this):S.propHooks._default.set(this),this
}
};
S.prototype.init.prototype=S.prototype;
S.propHooks={
_default:{
get:function(b){
var c;
return 1!==b.elem.nodeType||null!=b.elem[b.prop]&&null==b.elem.style[b.prop]?b.elem[b.prop]:(c=q.css(b.elem,b.prop,""),c&&"auto"!==c?c:0)
},set:function(b){
q.fx.step[b.prop]?q.fx.step[b.prop](b):
1!==b.elem.nodeType||null==b.elem.style[q.cssProps[b.prop]]&&!q.cssHooks[b.prop]?b.elem[b.prop]=b.now:q.style(b.elem,b.prop,b.now+b.unit)
}
}
};
S.propHooks.scrollTop=S.propHooks.scrollLeft={
set:function(b){
b.elem.nodeType&&b.elem.parentNode&&(b.elem[b.prop]=b.now)
}
};
q.easing={
linear:function(b){
return b
},swing:function(b){
return 0.5-Math.cos(b*Math.PI)/2
},_default:"swing"
};
q.fx=S.prototype.init;
q.fx.step={

};
var cb,Db,nd=/^(?:toggle|show|hide)$/,od=/queueHooks$/;
q.Animation=q.extend(N,{
tweeners:{
"*":[function(b,
c){
var d=this.createTween(b,c);
return C(d.elem,b,nb.exec(c),d),d
}]
},tweener:function(b,c){
q.isFunction(b)?(c=b,b=["*"]):b=b.match(ua);
for(var d,g=0,l=b.length;
g<l;
g++)d=b[g],N.tweeners[d]=N.tweeners[d]||[],N.tweeners[d].unshift(c)
},prefilters:[function(b,c,d){
var g,l,e,f,p,u,j,m,N="width"in c||"height"in c,y=this,s={

},D=b.style,W=b.nodeType&&Bb(b),K=T.get(b,"fxshow");
d.queue||(f=q._queueHooks(b,"fx"),null==f.unqueued&&(f.unqueued=0,p=f.empty.fire,f.empty.fire=function(){
f.unqueued||p()
}),f.unqueued++,
y.always(function(){
y.always(function(){
f.unqueued--;
q.queue(b,"fx").length||f.empty.fire()
})
}));
for(g in c)if(l=c[g],nd.test(l)){
if(delete c[g],e=e||"toggle"===l,l===(W?"hide":"show")){
if("show"!==l||!K||void 0===K[g])continue;
W=!0
}s[g]=K&&K[g]||q.style(b,g)
}if(u=!q.isEmptyObject(c),u||!q.isEmptyObject(s))for(g in N&&1===b.nodeType&&(d.overflow=[D.overflow,D.overflowX,D.overflowY],j=K&&K.display,null==j&&(j=T.get(b,"display")),m=q.css(b,"display"),"none"===m&&(j?m=j:(E([b],!0),j=b.style.display||
j,m=q.css(b,"display"),E([b]))),("inline"===m||"inline-block"===m&&null!=j)&&"none"===q.css(b,"float")&&(u||(y.done(function(){
D.display=j
}),null==j&&(m=D.display,j="none"===m?"":m)),D.display="inline-block")),d.overflow&&(D.overflow="hidden",y.always(function(){
D.overflow=d.overflow[0];
D.overflowX=d.overflow[1];
D.overflowY=d.overflow[2]
})),u=!1,s)u||(K?"hidden"in K&&(W=K.hidden):K=T.access(b,"fxshow",{
display:j
}),e&&(K.hidden=!W),W&&E([b],!0),y.done(function(){
W||E([b]);
T.remove(b,"fxshow");
for(g in s)q.style(b,
g,s[g])
})),u=r(W?K[g]:0,g,y),g in K||(K[g]=u.start,W&&(u.end=u.start,u.start=0))
}],prefilter:function(b,c){
c?N.prefilters.unshift(b):N.prefilters.push(b)
}
});
q.speed=function(b,c,d){
var g=b&&"object"==typeof b?q.extend({

},b):{
complete:d||!d&&c||q.isFunction(b)&&b,duration:b,easing:d&&c||c&&!q.isFunction(c)&&c
};
return q.fx.off?g.duration=0:"number"!=typeof g.duration&&(g.duration in q.fx.speeds?g.duration=q.fx.speeds[g.duration]:g.duration=q.fx.speeds._default),null!=g.queue&&!0!==g.queue||(g.queue=
"fx"),g.old=g.complete,g.complete=function(){
q.isFunction(g.old)&&g.old.call(this);
g.queue&&q.dequeue(this,g.queue)
},g
};
q.fn.extend({
fadeTo:function(b,c,d,g){
return this.filter(Bb).css("opacity",0).show().end().animate({
opacity:c
},b,d,g)
},animate:function(b,c,d,g){
var l=q.isEmptyObject(b),r=q.speed(c,d,g);
c=function(){
var c=N(this,q.extend({

},b),r);
(l||T.get(this,"finish"))&&c.stop(!0)
};
return c.finish=c,l||!1===r.queue?this.each(c):this.queue(r.queue,c)
},stop:function(b,c,d){
var g=function(b){
var c=
b.stop;
delete b.stop;
c(d)
};
return"string"!=typeof b&&(d=c,c=b,b=void 0),c&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,l=null!=b&&b+"queueHooks",r=q.timers,e=T.get(this);
if(l)e[l]&&e[l].stop&&g(e[l]);
else for(l in e)e[l]&&e[l].stop&&od.test(l)&&g(e[l]);
for(l=r.length;
l--;
)r[l].elem!==this||null!=b&&r[l].queue!==b||(r[l].anim.stop(d),c=!1,r.splice(l,1));
!c&&d||q.dequeue(this,b)
})
},finish:function(b){
return!1!==b&&(b=b||"fx"),this.each(function(){
var c,d=T.get(this),g=d[b+"queue"];

c=d[b+"queueHooks"];
var l=q.timers,r=g?g.length:0;
d.finish=!0;
q.queue(this,b,[]);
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
q.each(["toggle","show","hide"],function(b,c){
var d=q.fn[c];
q.fn[c]=function(b,g,l){
return null==b||"boolean"==typeof b?d.apply(this,arguments):this.animate(K(c,!0),b,g,l)
}
});
q.each({
slideDown:K("show"),slideUp:K("hide"),
slideToggle:K("toggle"),fadeIn:{
opacity:"show"
},fadeOut:{
opacity:"hide"
},fadeToggle:{
opacity:"toggle"
}
},function(b,c){
q.fn[b]=function(b,d,g){
return this.animate(c,b,d,g)
}
});
q.timers=[];
q.fx.tick=function(){
var b,c=0,d=q.timers;
for(cb=q.now();
c<d.length;
c++)b=d[c],b()||d[c]!==b||d.splice(c--,1);
d.length||q.fx.stop();
cb=void 0
};
q.fx.timer=function(b){
q.timers.push(b);
q.fx.start()
};
q.fx.interval=13;
q.fx.start=function(){
Db||(Db=!0,l())
};
q.fx.stop=function(){
Db=null
};
q.fx.speeds={
slow:600,fast:200,_default:400
};

q.fn.delay=function(c,d){
return c=q.fx?q.fx.speeds[c]||c:c,d=d||"fx",this.queue(d,function(d,g){
var l=b.setTimeout(d,c);
g.stop=function(){
b.clearTimeout(l)
}
})
};
var mb=Y.createElement("input"),pd=Y.createElement("select").appendChild(Y.createElement("option"));
mb.type="checkbox";
ea.checkOn=""!==mb.value;
ea.optSelected=pd.selected;
mb=Y.createElement("input");
mb.value="t";
mb.type="radio";
ea.radioValue="t"===mb.value;
var yc,yb=q.expr.attrHandle;
q.fn.extend({
attr:function(b,c){
return Ja(this,q.attr,b,
c,1<arguments.length)
},removeAttr:function(b){
return this.each(function(){
q.removeAttr(this,b)
})
}
});
q.extend({
attr:function(b,c,d){
var g,l,r=b.nodeType;
if(3!==r&&8!==r&&2!==r)return"undefined"==typeof b.getAttribute?q.prop(b,c,d):(1===r&&q.isXMLDoc(b)||(l=q.attrHooks[c.toLowerCase()]||(q.expr.match.bool.test(c)?yc:void 0)),void 0!==d?null===d?void q.removeAttr(b,c):l&&"set"in l&&void 0!==(g=l.set(b,d,c))?g:(b.setAttribute(c,d+""),d):l&&"get"in l&&null!==(g=l.get(b,c))?g:(g=q.find.attr(b,c),null==
g?void 0:g))
},attrHooks:{
type:{
set:function(b,c){
if(!ea.radioValue&&"radio"===c&&f(b,"input")){
var d=b.value;
return b.setAttribute("type",c),d&&(b.value=d),c
}
}
}
},removeAttr:function(b,c){
var d,g=0,l=c&&c.match(ua);
if(l&&1===b.nodeType)for(;
d=l[g++];
)b.removeAttribute(d)
}
});
yc={
set:function(b,c,d){
return!1===c?q.removeAttr(b,d):b.setAttribute(d,d),d
}
};
q.each(q.expr.match.bool.source.match(/\w+/g),function(b,c){
var d=yb[c]||q.find.attr;
yb[c]=function(b,c,g){
var l,r,e=c.toLowerCase();
return g||(r=yb[e],
yb[e]=l,l=null!=d(b,c,g)?e:null,yb[e]=r),l
}
});
var qd=/^(?:input|select|textarea|button)$/i,rd=/^(?:a|area)$/i;
q.fn.extend({
prop:function(b,c){
return Ja(this,q.prop,b,c,1<arguments.length)
},removeProp:function(b){
return this.each(function(){
delete this[q.propFix[b]||b]
})
}
});
q.extend({
prop:function(b,c,d){
var g,l,r=b.nodeType;
if(3!==r&&8!==r&&2!==r)return 1===r&&q.isXMLDoc(b)||(c=q.propFix[c]||c,l=q.propHooks[c]),void 0!==d?l&&"set"in l&&void 0!==(g=l.set(b,d,c))?g:b[c]=d:l&&"get"in l&&null!==(g=l.get(b,
c))?g:b[c]
},propHooks:{
tabIndex:{
get:function(b){
var c=q.find.attr(b,"tabindex");
return c?parseInt(c,10):qd.test(b.nodeName)||rd.test(b.nodeName)&&b.href?0:-1
}
}
},propFix:{
"for":"htmlFor","class":"className"
}
});
ea.optSelected||(q.propHooks.selected={
get:function(b){
b=b.parentNode;
return b&&b.parentNode&&b.parentNode.selectedIndex,null
},set:function(b){
b=b.parentNode;
b&&(b.selectedIndex,b.parentNode&&b.parentNode.selectedIndex)
}
});
q.each("tabIndex readOnly maxLength cellSpacing cellPadding rowSpan colSpan useMap frameBorder contentEditable".split(" "),
function(){
q.propFix[this.toLowerCase()]=this
});
q.fn.extend({
addClass:function(b){
var c,d,g,l,r,e,f=0;
if(q.isFunction(b))return this.each(function(c){
q(this).addClass(b.call(this,c,ha(this)))
});
if("string"==typeof b&&b)for(c=b.match(ua)||[];
d=this[f++];
)if(l=ha(d),g=1===d.nodeType&&" "+W(l)+" "){
for(e=0;
r=c[e++];
)0>g.indexOf(" "+r+" ")&&(g+=r+" ");
g=W(g);
l!==g&&d.setAttribute("class",g)
}return this
},removeClass:function(b){
var c,d,g,l,r,e,f=0;
if(q.isFunction(b))return this.each(function(c){
q(this).removeClass(b.call(this,
c,ha(this)))
});
if(!arguments.length)return this.attr("class","");
if("string"==typeof b&&b)for(c=b.match(ua)||[];
d=this[f++];
)if(l=ha(d),g=1===d.nodeType&&" "+W(l)+" "){
for(e=0;
r=c[e++];
)for(;
-1<g.indexOf(" "+r+" ");
)g=g.replace(" "+r+" "," ");
g=W(g);
l!==g&&d.setAttribute("class",g)
}return this
},toggleClass:function(b,c){
var d=typeof b;
return"boolean"==typeof c&&"string"===d?c?this.addClass(b):this.removeClass(b):q.isFunction(b)?this.each(function(d){
q(this).toggleClass(b.call(this,d,ha(this),c),c)
}):
this.each(function(){
var c,g,l,r;
if("string"===d){
g=0;
l=q(this);
for(r=b.match(ua)||[];
c=r[g++];
)l.hasClass(c)?l.removeClass(c):l.addClass(c)
}else void 0!==b&&"boolean"!==d||(c=ha(this),c&&T.set(this,"__className__",c),this.setAttribute&&this.setAttribute("class",c||!1===b?"":T.get(this,"__className__")||""))
})
},hasClass:function(b){
var c,d=0;
for(b=" "+b+" ";
c=this[d++];
)if(1===c.nodeType&&-1<(" "+W(ha(c))+" ").indexOf(b))return!0;
return!1
}
});
var sd=/\r/g;
q.fn.extend({
val:function(b){
var c,d,g,l=this[0];

if(arguments.length)return g=q.isFunction(b),this.each(function(d){
var l;
1===this.nodeType&&(l=g?b.call(this,d,q(this).val()):b,null==l?l="":"number"==typeof l?l+="":Array.isArray(l)&&(l=q.map(l,function(b){
return null==b?"":b+""
})),c=q.valHooks[this.type]||q.valHooks[this.nodeName.toLowerCase()],c&&"set"in c&&void 0!==c.set(this,l,"value")||(this.value=l))
});
if(l)return c=q.valHooks[l.type]||q.valHooks[l.nodeName.toLowerCase()],c&&"get"in c&&void 0!==(d=c.get(l,"value"))?d:(d=l.value,"string"==typeof d?
d.replace(sd,""):null==d?"":d)
}
});
q.extend({
valHooks:{
option:{
get:function(b){
var c=q.find.attr(b,"value");
return null!=c?c:W(q.text(b))
}
},select:{
get:function(b){
var c,d,g=b.options,l=b.selectedIndex,r="select-one"===b.type,e=r?null:[],u=r?l+1:g.length;
for(d=0>l?u:r?l:0;
d<u;
d++)if(c=g[d],(c.selected||d===l)&&!c.disabled&&(!c.parentNode.disabled||!f(c.parentNode,"optgroup"))){
if(b=q(c).val(),r)return b;
e.push(b)
}return e
},set:function(b,c){
for(var d,g,l=b.options,r=q.makeArray(c),e=l.length;
e--;
)g=
l[e],(g.selected=-1<q.inArray(q.valHooks.option.get(g),r))&&(d=!0);
return d||(b.selectedIndex=-1),r
}
}
}
});
q.each(["radio","checkbox"],function(){
q.valHooks[this]={
set:function(b,c){
if(Array.isArray(c))return b.checked=-1<q.inArray(q(b).val(),c)
}
};
ea.checkOn||(q.valHooks[this].get=function(b){
return null===b.getAttribute("value")?"on":b.value
})
});
var zc=/^(?:focusinfocus|focusoutblur)$/;
q.extend(q.event,{
trigger:function(c,d,g,l){
var r,e,f,u,p,j,m,N=[g||Y],y=Ma.call(c,"type")?c.type:c;
r=Ma.call(c,"namespace")?
c.namespace.split("."):[];
if(e=f=g=g||Y,3!==g.nodeType&&8!==g.nodeType&&!zc.test(y+q.event.triggered)&&(-1<y.indexOf(".")&&(r=y.split("."),y=r.shift(),r.sort()),p=0>y.indexOf(":")&&"on"+y,c=c[q.expando]?c:new q.Event(y,"object"==typeof c&&c),c.isTrigger=l?2:3,c.namespace=r.join("."),c.rnamespace=c.namespace?RegExp("(^|\\.)"+r.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,c.result=void 0,c.target||(c.target=g),d=null==d?[c]:q.makeArray(d,[c]),m=q.event.special[y]||{

},l||!m.trigger||!1!==m.trigger.apply(g,
d))){
if(!l&&!m.noBubble&&!q.isWindow(g)){
u=m.delegateType||y;
for(zc.test(u+y)||(e=e.parentNode);
e;
e=e.parentNode)N.push(e),f=e;
f===(g.ownerDocument||Y)&&N.push(f.defaultView||f.parentWindow||b)
}for(r=0;
(e=N[r++])&&!c.isPropagationStopped();
)c.type=1<r?u:m.bindType||y,(j=(T.get(e,"events")||{

})[c.type]&&T.get(e,"handle"))&&j.apply(e,d),(j=p&&e[p])&&j.apply&&Lb(e)&&(c.result=j.apply(e,d),!1===c.result&&c.preventDefault());
return c.type=y,l||c.isDefaultPrevented()||m._default&&!1!==m._default.apply(N.pop(),
d)||!Lb(g)||p&&q.isFunction(g[y])&&!q.isWindow(g)&&(f=g[p],f&&(g[p]=null),q.event.triggered=y,g[y](),q.event.triggered=void 0,f&&(g[p]=f)),c.result
}
},simulate:function(b,c,d){
b=q.extend(new q.Event,d,{
type:b,isSimulated:!0
});
q.event.trigger(b,null,c)
}
});
q.fn.extend({
trigger:function(b,c){
return this.each(function(){
q.event.trigger(b,c,this)
})
},triggerHandler:function(b,c){
var d=this[0];
if(d)return q.event.trigger(b,c,d,!0)
}
});
q.each("blur focus focusin focusout resize scroll click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup contextmenu".split(" "),
function(b,c){
q.fn[c]=function(b,d){
return 0<arguments.length?this.on(c,null,b,d):this.trigger(c)
}
});
q.fn.extend({
hover:function(b,c){
return this.mouseenter(b).mouseleave(c||b)
}
});
ea.focusin="onfocusin"in b;
ea.focusin||q.each({
focus:"focusin",blur:"focusout"
},function(b,c){
var d=function(b){
q.event.simulate(c,b.target,q.event.fix(b))
};
q.event.special[c]={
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
var zb=b.location,Ac=q.now(),Wb=/\?/;
q.parseXML=function(c){
var d;
if(!c||"string"!=typeof c)return null;
try{
d=(new b.DOMParser).parseFromString(c,"text/xml")
}catch(g){
d=void 0
}return d&&!d.getElementsByTagName("parsererror").length||q.error("Invalid XML: "+c),d
};
var Pc=/\[\]$/,Bc=/\r?\n/g,td=/^(?:submit|button|image|reset|file)$/i,ud=/^(?:input|select|textarea|keygen)/i;
q.param=function(b,
c){
var d,g=[],l=function(b,c){
var d=q.isFunction(c)?c():c;
g[g.length]=encodeURIComponent(b)+"="+encodeURIComponent(null==d?"":d)
};
if(Array.isArray(b)||b.jquery&&!q.isPlainObject(b))q.each(b,function(){
l(this.name,this.value)
});
else for(d in b)ia(d,b[d],c,l);
return g.join("&")
};
q.fn.extend({
serialize:function(){
return q.param(this.serializeArray())
},serializeArray:function(){
return this.map(function(){
var b=q.prop(this,"elements");
return b?q.makeArray(b):this
}).filter(function(){
var b=this.type;
return this.name&&
!q(this).is(":disabled")&&ud.test(this.nodeName)&&!td.test(b)&&(this.checked||!qc.test(b))
}).map(function(b,c){
var d=q(this).val();
return null==d?null:Array.isArray(d)?q.map(d,function(b){
return{
name:c.name,value:b.replace(Bc,"\r\n")
}
}):{
name:c.name,value:d.replace(Bc,"\r\n")
}
}).get()
}
});
var vd=/%20/g,wd=/#.*$/,xd=/([?&])_=[^&]*/,yd=/^(.*?):[ \t]*([^\r\n]*)$/gm,zd=/^(?:GET|HEAD)$/,Ad=/^\/\//,Cc={

},Sb={

},Dc="*/".concat("*"),Xb=Y.createElement("a");
Xb.href=zb.href;
q.extend({
active:0,lastModified:{

},
etag:{

},ajaxSettings:{
url:zb.href,type:"GET",isLocal:/^(?:about|app|app-storage|.+-extension|file|res|widget):$/.test(zb.protocol),global:!0,processData:!0,async:!0,contentType:"application/x-www-form-urlencoded;
 charset=UTF-8",accepts:{
"*":Dc,text:"text/plain",html:"text/html",xml:"application/xml, text/xml",json:"application/json, text/javascript"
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
},ajaxSetup:function(b,c){
return c?oa(oa(b,q.ajaxSettings),c):oa(q.ajaxSettings,b)
},ajaxPrefilter:la(Cc),ajaxTransport:la(Sb),ajax:function(c,d){
function g(c,d,f,p){
var N,y,z,S,ha=d;
if(!j){
j=!0;
u&&b.clearTimeout(u);
l=void 0;
e=p||"";
I.readyState=0<c?4:0;
p=200<=c&&300>c||304===c;
if(f){
z=s;
for(var A=I,B,aa,n,ia,C=z.contents,L=z.dataTypes;
"*"===L[0];
)L.shift(),void 0===B&&(B=z.mimeType||A.getResponseHeader("Content-Type"));

if(B)for(aa in C)if(C[aa]&&C[aa].test(B)){
L.unshift(aa);
break
}if(L[0]in f)n=L[0];
else{
for(aa in f){
if(!L[0]||z.converters[aa+" "+L[0]]){
n=aa;
break
}ia||(ia=aa)
}n=n||ia
}z=f=n?(n!==L[0]&&L.unshift(n),f[n]):void 0
}var oa;
a:{
f=s;
B=z;
aa=I;
n=p;
var la,ra,H;
z={

};
A=f.dataTypes.slice();
if(A[1])for(la in f.converters)z[la.toLowerCase()]=f.converters[la];
for(ia=A.shift();
ia;
)if(f.responseFields[ia]&&(aa[f.responseFields[ia]]=B),!H&&n&&f.dataFilter&&(B=f.dataFilter(B,f.dataType)),H=ia,ia=A.shift())if("*"===ia)ia=
H;
else if("*"!==H&&H!==ia){
if(la=z[H+" "+ia]||z["* "+ia],!la)for(oa in z)if(ra=oa.split(" "),ra[1]===ia&&(la=z[H+" "+ra[0]]||z["* "+ra[0]])){
!0===la?la=z[oa]:!0!==z[oa]&&(ia=ra[0],A.unshift(ra[1]));
break
}if(!0!==la)if(la&&f["throws"])B=la(B);
else try{
B=la(B)
}catch(va){
oa={
state:"parsererror",error:la?va:"No conversion from "+H+" to "+ia
};
break a
}
}oa={
state:"success",data:B
}
}z=oa;
p?(s.ifModified&&(S=I.getResponseHeader("Last-Modified"),S&&(q.lastModified[r]=S),S=I.getResponseHeader("etag"),S&&(q.etag[r]=
S)),204===c||"HEAD"===s.type?ha="nocontent":304===c?ha="notmodified":(ha=z.state,N=z.data,y=z.error,p=!y)):(y=ha,!c&&ha||(ha="error",0>c&&(c=0)));
I.status=c;
I.statusText=(d||ha)+"";
p?K.resolveWith(D,[N,ha,I]):K.rejectWith(D,[I,ha,y]);
I.statusCode(G);
G=void 0;
m&&W.trigger(p?"ajaxSuccess":"ajaxError",[I,s,p?N:y]);
v.fireWith(D,[I,ha]);
m&&(W.trigger("ajaxComplete",[I,s]),--q.active||q.event.trigger("ajaxStop"))
}
}"object"==typeof c&&(d=c,c=void 0);
d=d||{

};
var l,r,e,f,u,p,j,m,N,y,s=q.ajaxSetup({

},d),D=
s.context||s,W=s.context&&(D.nodeType||D.jquery)?q(D):q.event,K=q.Deferred(),v=q.Callbacks("once memory"),G=s.statusCode||{

},z={

},S={

},ha="canceled",I={
readyState:0,getResponseHeader:function(b){
var c;
if(j){
if(!f)for(f={

};
c=yd.exec(e);
)f[c[1].toLowerCase()]=c[2];
c=f[b.toLowerCase()]
}return null==c?null:c
},getAllResponseHeaders:function(){
return j?e:null
},setRequestHeader:function(b,c){
return null==j&&(b=S[b.toLowerCase()]=S[b.toLowerCase()]||b,z[b]=c),this
},overrideMimeType:function(b){
return null==
j&&(s.mimeType=b),this
},statusCode:function(b){
var c;
if(b)if(j)I.always(b[I.status]);
else for(c in b)G[c]=[G[c],b[c]];
return this
},abort:function(b){
b=b||ha;
return l&&l.abort(b),g(0,b),this
}
};
if(K.promise(I),s.url=((c||s.url||zb.href)+"").replace(Ad,zb.protocol+"//"),s.type=d.method||d.type||s.method||s.type,s.dataTypes=(s.dataType||"*").toLowerCase().match(ua)||[""],null==s.crossDomain){
p=Y.createElement("a");
try{
p.href=s.url,p.href=p.href,s.crossDomain=Xb.protocol+"//"+Xb.host!=p.protocol+"//"+
p.host
}catch(A){
s.crossDomain=!0
}
}if(s.data&&s.processData&&"string"!=typeof s.data&&(s.data=q.param(s.data,s.traditional)),ra(Cc,s,d,I),j)return I;
(m=q.event&&s.global)&&0===q.active++&&q.event.trigger("ajaxStart");
s.type=s.type.toUpperCase();
s.hasContent=!zd.test(s.type);
r=s.url.replace(wd,"");
s.hasContent?s.data&&s.processData&&0===(s.contentType||"").indexOf("application/x-www-form-urlencoded")&&(s.data=s.data.replace(vd,"+")):(y=s.url.slice(r.length),s.data&&(r+=(Wb.test(r)?"&":"?")+s.data,delete s.data),
!1===s.cache&&(r=r.replace(xd,"$1"),y=(Wb.test(r)?"&":"?")+"_="+Ac++ +y),s.url=r+y);
s.ifModified&&(q.lastModified[r]&&I.setRequestHeader("If-Modified-Since",q.lastModified[r]),q.etag[r]&&I.setRequestHeader("If-None-Match",q.etag[r]));
(s.data&&s.hasContent&&!1!==s.contentType||d.contentType)&&I.setRequestHeader("Content-Type",s.contentType);
I.setRequestHeader("Accept",s.dataTypes[0]&&s.accepts[s.dataTypes[0]]?s.accepts[s.dataTypes[0]]+("*"!==s.dataTypes[0]?", "+Dc+";
 q=0.01":""):s.accepts["*"]);
for(N in s.headers)I.setRequestHeader(N,
s.headers[N]);
if(s.beforeSend&&(!1===s.beforeSend.call(D,I,s)||j))return I.abort();
if(ha="abort",v.add(s.complete),I.done(s.success),I.fail(s.error),l=ra(Sb,s,d,I)){
if(I.readyState=1,m&&W.trigger("ajaxSend",[I,s]),j)return I;
s.async&&0<s.timeout&&(u=b.setTimeout(function(){
I.abort("timeout")
},s.timeout));
try{
j=!1,l.send(z,g)
}catch(B){
if(j)throw B;
g(-1,B)
}
}else g(-1,"No Transport");
return I
},getJSON:function(b,c,d){
return q.get(b,c,d,"json")
},getScript:function(b,c){
return q.get(b,void 0,c,"script")
}
});

q.each(["get","post"],function(b,c){
q[c]=function(b,d,g,l){
return q.isFunction(d)&&(l=l||g,g=d,d=void 0),q.ajax(q.extend({
url:b,type:c,dataType:l,data:d,success:g
},q.isPlainObject(b)&&b))
}
});
q._evalUrl=function(b){
return q.ajax({
url:b,type:"GET",dataType:"script",cache:!0,async:!1,global:!1,"throws":!0
})
};
q.fn.extend({
wrapAll:function(b){
var c;
return this[0]&&(q.isFunction(b)&&(b=b.call(this[0])),c=q(b,this[0].ownerDocument).eq(0).clone(!0),this[0].parentNode&&c.insertBefore(this[0]),c.map(function(){
for(var b=
this;
b.firstElementChild;
)b=b.firstElementChild;
return b
}).append(this)),this
},wrapInner:function(b){
return q.isFunction(b)?this.each(function(c){
q(this).wrapInner(b.call(this,c))
}):this.each(function(){
var c=q(this),d=c.contents();
d.length?d.wrapAll(b):c.append(b)
})
},wrap:function(b){
var c=q.isFunction(b);
return this.each(function(d){
q(this).wrapAll(c?b.call(this,d):b)
})
},unwrap:function(b){
return this.parent(b).not("body").each(function(){
q(this).replaceWith(this.childNodes)
}),this
}
});
q.expr.pseudos.hidden=
function(b){
return!q.expr.pseudos.visible(b)
};
q.expr.pseudos.visible=function(b){
return!(!b.offsetWidth&&!b.offsetHeight&&!b.getClientRects().length)
};
q.ajaxSettings.xhr=function(){
try{
return new b.XMLHttpRequest
}catch(c){

}
};
var Bd={
"0":200,1223:204
},Ab=q.ajaxSettings.xhr();
ea.cors=!!Ab&&"withCredentials"in Ab;
ea.ajax=Ab=!!Ab;
q.ajaxTransport(function(c){
var d,g;
if(ea.cors||Ab&&!c.crossDomain)return{
send:function(l,r){
var e,f=c.xhr();
if(f.open(c.type,c.url,c.async,c.username,c.password),c.xhrFields)for(e in c.xhrFields)f[e]=
c.xhrFields[e];
c.mimeType&&f.overrideMimeType&&f.overrideMimeType(c.mimeType);
c.crossDomain||l["X-Requested-With"]||(l["X-Requested-With"]="XMLHttpRequest");
for(e in l)f.setRequestHeader(e,l[e]);
d=function(b){
return function(){
d&&(d=g=f.onload=f.onerror=f.onabort=f.onreadystatechange=null,"abort"===b?f.abort():"error"===b?"number"!=typeof f.status?r(0,"error"):r(f.status,f.statusText):r(Bd[f.status]||f.status,f.statusText,"text"!==(f.responseType||"text")||"string"!=typeof f.responseText?{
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
}catch(p){
if(d)throw p;

}
},abort:function(){
d&&d()
}
}
});
q.ajaxPrefilter(function(b){
b.crossDomain&&(b.contents.script=!1)
});
q.ajaxSetup({
accepts:{
script:"text/javascript, application/javascript, application/ecmascript, application/x-ecmascript"
},contents:{
script:/\b(?:java|ecma)script\b/
},
converters:{
"text script":function(b){
return q.globalEval(b),b
}
}
});
q.ajaxPrefilter("script",function(b){
void 0===b.cache&&(b.cache=!1);
b.crossDomain&&(b.type="GET")
});
q.ajaxTransport("script",function(b){
if(b.crossDomain){
var c,d;
return{
send:function(g,l){
c=q("<script>").prop({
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
var Ec=[],Yb=/(=)\?(?=&|$)|\?\?/;
q.ajaxSetup({
jsonp:"callback",
jsonpCallback:function(){
var b=Ec.pop()||q.expando+"_"+Ac++;
return this[b]=!0,b
}
});
q.ajaxPrefilter("json jsonp",function(c,d,g){
var l,r,e,f=!1!==c.jsonp&&(Yb.test(c.url)?"url":"string"==typeof c.data&&0===(c.contentType||"").indexOf("application/x-www-form-urlencoded")&&Yb.test(c.data)&&"data");
if(f||"jsonp"===c.dataTypes[0])return l=c.jsonpCallback=q.isFunction(c.jsonpCallback)?c.jsonpCallback():c.jsonpCallback,f?c[f]=c[f].replace(Yb,"$1"+l):!1!==c.jsonp&&(c.url+=(Wb.test(c.url)?"&":"?")+c.jsonp+
"="+l),c.converters["script json"]=function(){
return e||q.error(l+" was not called"),e[0]
},c.dataTypes[0]="json",r=b[l],b[l]=function(){
e=arguments
},g.always(function(){
void 0===r?q(b).removeProp(l):b[l]=r;
c[l]&&(c.jsonpCallback=d.jsonpCallback,Ec.push(l));
e&&q.isFunction(r)&&r(e[0]);
e=r=void 0
}),"script"
});
var Cd=ea,Fc,Gc=Y.implementation.createHTMLDocument("").body;
Fc=(Gc.innerHTML="<form></form><form></form>",2===Gc.childNodes.length);
Cd.createHTMLDocument=Fc;
q.parseHTML=function(b,c,d){
if("string"!=
typeof b)return[];
"boolean"==typeof c&&(d=c,c=!1);
var g,l,r;
return c||(ea.createHTMLDocument?(c=Y.implementation.createHTMLDocument(""),g=c.createElement("base"),g.href=Y.location.href,c.head.appendChild(g)):c=Y),l=mc.exec(b),r=!d&&[],l?[c.createElement(l[1])]:(l=H([b],c,r),r&&r.length&&q(r).remove(),q.merge([],l.childNodes))
};
q.fn.load=function(b,c,d){
var g,l,r,e=this,f=b.indexOf(" ");
return-1<f&&(g=W(b.slice(f)),b=b.slice(0,f)),q.isFunction(c)?(d=c,c=void 0):c&&"object"==typeof c&&(l="POST"),0<
e.length&&q.ajax({
url:b,type:l||"GET",dataType:"html",data:c
}).done(function(b){
r=arguments;
e.html(g?q("<div>").append(q.parseHTML(b)).find(g):b)
}).always(d&&function(b,c){
e.each(function(){
d.apply(this,r||[b.responseText,c,b])
})
}),this
};
q.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
q.fn[c]=function(b){
return this.on(c,b)
}
});
q.expr.pseudos.animated=function(b){
return q.grep(q.timers,function(c){
return b===c.elem
}).length
};
q.offset={
setOffset:function(b,
c,d){
var g,l,r,e,f,p,u=q.css(b,"position"),j=q(b),m={

};
"static"===u&&(b.style.position="relative");
f=j.offset();
r=q.css(b,"top");
p=q.css(b,"left");
("absolute"===u||"fixed"===u)&&-1<(r+p).indexOf("auto")?(g=j.position(),e=g.top,l=g.left):(e=parseFloat(r)||0,l=parseFloat(p)||0);
q.isFunction(c)&&(c=c.call(b,d,q.extend({

},f)));
null!=c.top&&(m.top=c.top-f.top+e);
null!=c.left&&(m.left=c.left-f.left+l);
"using"in c?c.using.call(b,m):j.css(m)
}
};
q.fn.extend({
offset:function(b){
if(arguments.length)return void 0===
b?this:this.each(function(c){
q.offset.setOffset(this,b,c)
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
return"fixed"===q.css(d,"position")?c=d.getBoundingClientRect():(b=this.offsetParent(),c=this.offset(),f(b[0],"html")||(g=b.offset()),g={
top:g.top+
q.css(b[0],"borderTopWidth",!0),left:g.left+q.css(b[0],"borderLeftWidth",!0)
}),{
top:c.top-g.top-q.css(d,"marginTop",!0),left:c.left-g.left-q.css(d,"marginLeft",!0)
}
}
},offsetParent:function(){
return this.map(function(){
for(var b=this.offsetParent;
b&&"static"===q.css(b,"position");
)b=b.offsetParent;
return b||Ob
})
}
});
q.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,c){
var d="pageYOffset"===c;
q.fn[b]=function(g){
return Ja(this,function(b,g,l){
var r;
return q.isWindow(b)?r=b:9===b.nodeType&&
(r=b.defaultView),void 0===l?r?r[c]:b[g]:void(r?r.scrollTo(d?r.pageXOffset:l,d?l:r.pageYOffset):b[g]=l)
},b,g,arguments.length)
}
});
q.each(["top","left"],function(b,c){
q.cssHooks[c]=y(ea.pixelPosition,function(b,d){
if(d)return d=u(b,c),Rb.test(d)?q(b).position()[c]+"px":d
})
});
q.each({
Height:"height",Width:"width"
},function(b,c){
q.each({
padding:"inner"+b,content:c,"":"outer"+b
},function(d,g){
q.fn[g]=function(l,r){
var e=arguments.length&&(d||"boolean"!=typeof l),f=d||(!0===l||!0===r?"margin":"border");

return Ja(this,function(c,d,l){
var r;
return q.isWindow(c)?0===g.indexOf("outer")?c["inner"+b]:c.document.documentElement["client"+b]:9===c.nodeType?(r=c.documentElement,Math.max(c.body["scroll"+b],r["scroll"+b],c.body["offset"+b],r["offset"+b],r["client"+b])):void 0===l?q.css(c,d,f):q.style(c,d,l,f)
},c,e?l:void 0,e)
}
})
});
q.fn.extend({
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
q.holdReady=function(b){
b?q.readyWait++:q.ready(!0)
};
q.isArray=Array.isArray;
q.parseJSON=JSON.parse;
q.nodeName=f;
"function"==typeof define&&define.amd&&define("jquery",[],function(){
return q
});
var Dd=b.jQuery,Ed=b.$;
return q.noConflict=function(c){
return b.$===q&&(b.$=Ed),c&&b.jQuery===q&&(b.jQuery=Dd),q
},c||(b.jQuery=b.$=q),q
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
e++)if(!d._howls[e]._webAudio)for(var f=d._howls[e]._getSoundIds(),j=0;
j<f.length;
j++){
var n=d._howls[e]._soundById(f[j]);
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
j=0;
j<f.length;
j++){
var n=d._howls[e]._soundById(f[j]);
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
").replace(/^no$/,""),j=b._navigator&&b._navigator.userAgent.match(/OPR\/([0-6].)/g),j=j&&33>parseInt(j[0].split("/")[1],
10);
b._codecs={
mp3:!(j||!f&&!d.canPlayType("audio/mp3;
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
var m,A;
if(this._format&&this._format[d])m=this._format[d];

else{
A=this._src[d];
if("string"!==typeof A){
this._emit("loaderror",null,"Non-string found in selected audio sources - ignoring.");
continue
}(m=/^data:audio\/([^;
,]+);
/i.exec(A))||(m=/\.([^.]+)$/.exec(A.split("?",1)[0]));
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
var B=this,C=B._src;
if(f[C])B._duration=f[C].duration,n(B);
else if(/^data:[^;
]+;
base64,/.test(C)){
b=atob(C.split(",")[1]);
d=new Uint8Array(b.length);
for(m=0;
m<b.length;
++m)d[m]=b.charCodeAt(m);
j(d.buffer,B)
}else{
var E=new XMLHttpRequest;
E.open("GET",C,!0);
E.withCredentials=B._xhrWithCredentials;
E.responseType="arraybuffer";
E.onload=function(){
var b=(E.status+"")[0];
"0"!==b&&"2"!==b&&"3"!==b?B._emit("loaderror",null,"Failed loading audio file with status: "+
E.status+"."):j(E.response,B)
};
E.onerror=function(){
B._webAudio&&(B._html5=!0,B._webAudio=!1,B._sounds=[],delete f[C],B.load())
};
try{
E.send()
}catch(F){
E.onerror()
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
for(var j=0,m=0;
m<e._sounds.length;
m++)e._sounds[m]._paused&&
!e._sounds[m]._ended&&(j++,f=e._sounds[m]._id);
1===j?b=null:f=null
}
}var n=f?e._soundById(f):e._inactiveSound();
if(!n)return null;
f&&!b&&(b=n._sprite||"__default");
if("loaded"!==e._state){
n._sprite=b;
n._ended=!1;
var F=n._id;
e._queue.push({
event:"play",action:function(){
e.play(F)
}
});
return F
}if(f&&!n._paused)return d||e._loadQueue("play"),n._id;
e._webAudio&&c._autoResume();
var v=Math.max(0,0<n._seek?n._seek:e._sprite[b][0]/1E3),H=Math.max(0,(e._sprite[b][0]+e._sprite[b][1])/1E3-v),L=1E3*H/Math.abs(n._rate);

n._paused=!1;
n._ended=!1;
n._sprite=b;
n._seek=v;
n._start=e._sprite[b][0]/1E3;
n._stop=(e._sprite[b][0]+e._sprite[b][1])/1E3;
n._loop=!(!n._loop&&!e._sprite[b][2]);
var M=n._node;
if(e._webAudio)f=function(){
e._refreshBuffer(n);
M.gain.setValueAtTime(n._muted||e._muted?0:n._volume,c.ctx.currentTime);
n._playStart=c.ctx.currentTime;
"undefined"===typeof M.bufferSource.start?n._loop?M.bufferSource.noteGrainOn(0,v,86400):M.bufferSource.noteGrainOn(0,v,H):n._loop?M.bufferSource.start(0,v,86400):M.bufferSource.start(0,
v,H);
Infinity!==L&&(e._endTimers[n._id]=setTimeout(e._ended.bind(e,n),L));
d||setTimeout(function(){
e._emit("play",n._id)
},0)
},"running"===c.state?f():(e.once("resume",f),e._clearTimer(n._id));
else{
var O=function(){
M.currentTime=v;
M.muted=n._muted||e._muted||c._muted||M.muted;
M.volume=n._volume*c.volume();
M.playbackRate=n._rate;
try{
var f=M.play();
if("undefined"!==typeof Promise&&f instanceof Promise){
e._playLock=!0;
var j=function(){
e._playLock=!1;
d||e._emit("play",n._id)
};
f.then(j,j)
}else d||e._emit("play",
n._id);
M.playbackRate=n._rate;
M.paused?e._emit("playerror",n._id,"Playback was unable to start. This is most commonly an issue on mobile devices where playback was not within a user interaction."):"__default"!==b||n._loop?e._endTimers[n._id]=setTimeout(e._ended.bind(e,n),L):(e._endTimers[n._id]=function(){
e._ended(n);
M.removeEventListener("ended",e._endTimers[n._id],!1)
},M.addEventListener("ended",e._endTimers[n._id],!1))
}catch(m){
e._emit("playerror",n._id,m)
}
},f=window&&window.ejecta||!M.readyState&&
c._navigator.isCocoonJS;
if(3<=M.readyState||f)O();
else{
var R=function(){
O();
M.removeEventListener(c._canPlayEvent,R,!1)
};
M.addEventListener(c._canPlayEvent,R,!1);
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
var j=d._soundById(e[f]);
if(j&&!j._paused&&(j._seek=d.seek(e[f]),j._rateSeek=0,j._paused=!0,d._stopFade(e[f]),
j._node))if(d._webAudio){
if(!j._node.bufferSource)continue;
"undefined"===typeof j._node.bufferSource.stop?j._node.bufferSource.noteOff(0):j._node.bufferSource.stop(0);
d._cleanBuffer(j._node)
}else(!isNaN(j._node.duration)||Infinity===j._node.duration)&&j._node.pause();
c||d._emit("pause",j?j._id:null)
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
var j=
d._soundById(e[f]);
if(j){
j._seek=j._start||0;
j._rateSeek=0;
j._paused=!0;
j._ended=!0;
d._stopFade(e[f]);
if(j._node)if(d._webAudio)j._node.bufferSource&&("undefined"===typeof j._node.bufferSource.stop?j._node.bufferSource.noteOff(0):j._node.bufferSource.stop(0),d._cleanBuffer(j._node));
else if(!isNaN(j._node.duration)||Infinity===j._node.duration)j._node.currentTime=j._start||0,j._node.pause();
c||d._emit("stop",j._id)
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
for(var f=e._getSoundIds(d),j=0;
j<f.length;
j++){
var m=e._soundById(f[j]);
m&&(m._muted=b,m._interval&&e._stopFade(m._id),e._webAudio&&m._node?m._node.gain.setValueAtTime(b?0:m._volume,c.ctx.currentTime):m._node&&(m._node.muted=c._muted?!0:b),e._emit("mute",m._id))
}return e
},volume:function(){
var b=this,d=arguments,e,f;
if(0===d.length)return b._volume;
1===d.length||2===d.length&&"undefined"===
typeof d[1]?0<=b._getSoundIds().indexOf(d[0])?f=parseInt(d[0],10):e=parseFloat(d[0]):2<=d.length&&(e=parseFloat(d[0]),f=parseInt(d[1],10));
var j;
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
m++)if(j=b._soundById(f[m]))j._volume=e,d[2]||b._stopFade(f[m]),b._webAudio&&j._node&&!j._muted?j._node.gain.setValueAtTime(e,c.ctx.currentTime):
j._node&&!j._muted&&(j._node.volume=e*c.volume()),b._emit("volume",j._id)
}else return(j=f?b._soundById(f):b._sounds[0])?j._volume:0;
return b
},fade:function(b,d,e,f){
var j=this;
if("loaded"!==j._state)return j._queue.push({
event:"fade",action:function(){
j.fade(b,d,e,f)
}
}),j;
j.volume(b,f);
for(var m=j._getSoundIds(f),n=0;
n<m.length;
n++){
var F=j._soundById(m[n]);
if(F){
f||j._stopFade(m[n]);
if(j._webAudio&&!F._muted){
var v=c.ctx.currentTime,H=v+e/1E3;
F._volume=b;
F._node.gain.setValueAtTime(b,v);
F._node.gain.linearRampToValueAtTime(d,
H)
}j._startFadeInterval(F,b,d,e,m[n],"undefined"===typeof f)
}
}return j
},_startFadeInterval:function(b,c,d,e,f,j){
var m=this,n=c,v=d-c;
f=Math.abs(v/0.01);
f=Math.max(4,0<f?e/f:e);
var H=Date.now();
b._fadeTo=d;
b._interval=setInterval(function(){
var f=(Date.now()-H)/e;
H=Date.now();
n+=v*f;
n=Math.max(0,n);
n=Math.min(1,n);
n=Math.round(100*n)/100;
m._webAudio?b._volume=n:m.volume(n,b._id,!0);
j&&(m._volume=n);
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
var j;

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
m++)if(j=b._soundById(f[m])){
j._rateSeek=b.seek(f[m]);
j._playStart=b._webAudio?c.ctx.currentTime:j._playStart;
j._rate=e;
b._webAudio&&j._node&&j._node.bufferSource?j._node.bufferSource.playbackRate.setValueAtTime(e,c.ctx.currentTime):j._node&&(j._node.playbackRate=e);
var n=b.seek(f[m]),n=1E3*((b._sprite[j._sprite][0]+
b._sprite[j._sprite][1])/1E3-n)/Math.abs(j._rate);
if(b._endTimers[f[m]]||!j._paused)b._clearTimer(f[m]),b._endTimers[f[m]]=setTimeout(b._ended.bind(b,j),n);
b._emit("rate",j._id)
}
}else return(j=b._soundById(f))?j._rate:b._rate;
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
var j=b._soundById(f);
if(j)if("number"===typeof e&&0<=e){
var m=b.playing(f);
m&&b.pause(f,!0);
j._seek=e;
j._ended=!1;
b._clearTimer(f);
m&&b.play(f,!0);
!b._webAudio&&j._node&&(j._node.currentTime=e);
if(m&&!b._webAudio){
var n=function(){
b._playLock?setTimeout(n,0):b._emit("seek",f)
};
setTimeout(n,0)
}else b._emit("seek",f)
}else return b._webAudio?(e=b.playing(f)?c.ctx.currentTime-j._playStart:
0,j._seek+((j._rateSeek?j._rateSeek-j._seek:0)+e*Math.abs(j._rate))):j._node.currentTime;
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
d++)b[d]._paused||this.stop(b[d]._id),
this._webAudio||(/MSIE |Trident\//.test(c._navigator&&c._navigator.userAgent)||(b[d]._node.src="data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA"),b[d]._node.removeEventListener("error",b[d]._errorFn,!1),b[d]._node.removeEventListener(c._canPlayEvent,b[d]._loadFn,!1)),delete b[d]._node,this._clearTimer(b[d]._id);
d=c._howls.indexOf(this);
0<=d&&c._howls.splice(d,1);
b=!0;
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
if(c._scratchBuffer&&b.bufferSource){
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
},create:function(){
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

},j=function(b,d){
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
HowlerGlobal.prototype.orientation=function(b,c,d,e,g,s){
if(!this.ctx||!this.ctx.listener)return this;
var z=this._orientation;
c="number"!==
typeof c?z[1]:c;
d="number"!==typeof d?z[2]:d;
e="number"!==typeof e?z[3]:e;
g="number"!==typeof g?z[4]:g;
s="number"!==typeof s?z[5]:s;
if("number"===typeof b)this._orientation=[b,c,d,e,g,s],"undefined"!==typeof this.ctx.listener.forwardX?(this.ctx.listener.forwardX.setTargetAtTime(b,Howler.ctx.currentTime,0.1),this.ctx.listener.forwardY.setTargetAtTime(c,Howler.ctx.currentTime,0.1),this.ctx.listener.forwardZ.setTargetAtTime(d,Howler.ctx.currentTime,0.1),this.ctx.listener.upX.setTargetAtTime(b,Howler.ctx.currentTime,
0.1),this.ctx.listener.upY.setTargetAtTime(c,Howler.ctx.currentTime,0.1),this.ctx.listener.upZ.setTargetAtTime(d,Howler.ctx.currentTime,0.1)):this.ctx.listener.setOrientation(b,c,d,e,g,s);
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
for(var g=d._getSoundIds(c),s=0;
s<g.length;
s++){
var z=d._soundById(g[s]);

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
for(var s=g._getSoundIds(m),z=0;
z<s.length;
z++){
var A=g._soundById(s[z]);
if(A)if("number"===typeof b)A._pos=[b,c,d],A._node&&((!A._panner||A._panner.pan)&&e(A,"spatial"),"undefined"!==typeof A._panner.positionX?
(A._panner.positionX.setValueAtTime(b,Howler.ctx.currentTime),A._panner.positionY.setValueAtTime(c,Howler.ctx.currentTime),A._panner.positionZ.setValueAtTime(d,Howler.ctx.currentTime)):A._panner.setOrientation(b,c,d)),g._emit("pos",A._id);
else return A._pos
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

d="number"!==typeof d?g._orientation[2]:d;
if("undefined"===typeof m)if("number"===typeof b)g._orientation=[b,c,d];
else return g._orientation;
for(var s=g._getSoundIds(m),z=0;
z<s.length;
z++){
var A=g._soundById(s[z]);
if(A)if("number"===typeof b)A._orientation=[b,c,d],A._node&&(A._panner||(A._pos||(A._pos=g._pos||[0,0,-0.5]),e(A,"spatial")),A._panner.orientationX.setValueAtTime(b,Howler.ctx.currentTime),A._panner.orientationY.setValueAtTime(c,Howler.ctx.currentTime),A._panner.orientationZ.setValueAtTime(d,
Howler.ctx.currentTime)),g._emit("orientation",A._id);
else return A._orientation
}return g
};
Howl.prototype.pannerAttr=function(){
var b=arguments,c,d;
if(!this._webAudio)return this;
if(0===b.length)return this._pannerAttr;
if(1===b.length)if("object"===typeof b[0])c=b[0],"undefined"===typeof d&&(c.pannerAttr||(c.pannerAttr={
coneInnerAngle:c.coneInnerAngle,coneOuterAngle:c.coneOuterAngle,coneOuterGain:c.coneOuterGain,distanceModel:c.distanceModel,maxDistance:c.maxDistance,refDistance:c.refDistance,rolloffFactor:c.rolloffFactor,
panningModel:c.panningModel
}),this._pannerAttr={
coneInnerAngle:"undefined"!==typeof c.pannerAttr.coneInnerAngle?c.pannerAttr.coneInnerAngle:this._coneInnerAngle,coneOuterAngle:"undefined"!==typeof c.pannerAttr.coneOuterAngle?c.pannerAttr.coneOuterAngle:this._coneOuterAngle,coneOuterGain:"undefined"!==typeof c.pannerAttr.coneOuterGain?c.pannerAttr.coneOuterGain:this._coneOuterGain,distanceModel:"undefined"!==typeof c.pannerAttr.distanceModel?c.pannerAttr.distanceModel:this._distanceModel,maxDistance:"undefined"!==
typeof c.pannerAttr.maxDistance?c.pannerAttr.maxDistance:this._maxDistance,refDistance:"undefined"!==typeof c.pannerAttr.refDistance?c.pannerAttr.refDistance:this._refDistance,rolloffFactor:"undefined"!==typeof c.pannerAttr.rolloffFactor?c.pannerAttr.rolloffFactor:this._rolloffFactor,panningModel:"undefined"!==typeof c.pannerAttr.panningModel?c.pannerAttr.panningModel:this._panningModel
});
else return(b=this._soundById(parseInt(b[0],10)))?b._pannerAttr:this._pannerAttr;
else 2===b.length&&(c=b[0],d=
parseInt(b[1],10));
d=this._getSoundIds(d);
for(var m=0;
m<d.length;
m++)if(b=this._soundById(d[m])){
var g=b._pannerAttr,g={
coneInnerAngle:"undefined"!==typeof c.coneInnerAngle?c.coneInnerAngle:g.coneInnerAngle,coneOuterAngle:"undefined"!==typeof c.coneOuterAngle?c.coneOuterAngle:g.coneOuterAngle,coneOuterGain:"undefined"!==typeof c.coneOuterGain?c.coneOuterGain:g.coneOuterGain,distanceModel:"undefined"!==typeof c.distanceModel?c.distanceModel:g.distanceModel,maxDistance:"undefined"!==typeof c.maxDistance?
c.maxDistance:g.maxDistance,refDistance:"undefined"!==typeof c.refDistance?c.refDistance:g.refDistance,rolloffFactor:"undefined"!==typeof c.rolloffFactor?c.rolloffFactor:g.rolloffFactor,panningModel:"undefined"!==typeof c.panningModel?c.panningModel:g.panningModel
},s=b._panner;
s?(s.coneInnerAngle=g.coneInnerAngle,s.coneOuterAngle=g.coneOuterAngle,s.coneOuterGain=g.coneOuterGain,s.distanceModel=g.distanceModel,s.maxDistance=g.maxDistance,s.refDistance=g.refDistance,s.rolloffFactor=g.rolloffFactor,
s.panningModel=g.panningModel):(b._pos||(b._pos=this._pos||[0,0,-0.5]),e(b,"spatial"))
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
Sound.prototype.reset=function(){
var b=this._parent;
this._orientation=b._orientation;

this._stereo=b._stereo;
this._pos=b._pos;
this._pannerAttr=b._pannerAttr;
this._stereo?b.stereo(this._stereo):this._pos?b.pos(this._pos[0],this._pos[1],this._pos[2],this._id):this._panner&&(this._panner.disconnect(0),this._panner=void 0,b._refreshBuffer(this));
return d.call(this)
};
var e=function(b,c){
"spatial"===(c||"spatial")?(b._panner=Howler.ctx.createPanner(),b._panner.coneInnerAngle=b._pannerAttr.coneInnerAngle,b._panner.coneOuterAngle=b._pannerAttr.coneOuterAngle,b._panner.coneOuterGain=b._pannerAttr.coneOuterGain,
b._panner.distanceModel=b._pannerAttr.distanceModel,b._panner.maxDistance=b._pannerAttr.maxDistance,b._panner.refDistance=b._pannerAttr.refDistance,b._panner.rolloffFactor=b._pannerAttr.rolloffFactor,b._panner.panningModel=b._pannerAttr.panningModel,"undefined"!==typeof b._panner.positionX?(b._panner.positionX.setValueAtTime(b._pos[0],Howler.ctx.currentTime),b._panner.positionY.setValueAtTime(b._pos[1],Howler.ctx.currentTime),b._panner.positionZ.setValueAtTime(b._pos[2],Howler.ctx.currentTime)):b._panner.setPosition(b._pos[0],
b._pos[1],b._pos[2]),"undefined"!==typeof b._panner.orientationX?(b._panner.orientationX.setValueAtTime(b._orientation[0],Howler.ctx.currentTime),b._panner.orientationY.setValueAtTime(b._orientation[1],Howler.ctx.currentTime),b._panner.orientationZ.setValueAtTime(b._orientation[2],Howler.ctx.currentTime)):b._panner.setOrientation(b._orientation[0],b._orientation[1],b._orientation[2])):(b._panner=Howler.ctx.createStereoPanner(),b._panner.pan.setValueAtTime(b._stereo,Howler.ctx.currentTime));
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
var E=ig.getVendorAttribute(n,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(n,"getImageDataHD");
var F=b.width/E,v=b.height/E;
j.width=Math.ceil(F);
j.height=Math.ceil(v);
n.drawImage(b,0,0,F,v);
return 1===E?n.getImageData(c,d,e,f):n.getImageDataHD(c,d,e,f)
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
b.ig.setAnimation=function(e,f){
var j=c++;
d[j]=!0;
var n=function(){
d[j]&&(b.requestAnimationFrame(n,f),e())
};
b.requestAnimationFrame(n,f);
return j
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
}var s=this.prototype;
e=!0;

var z=new this;
e=!1;
for(var A in c)z[A]="function"==typeof c[A]&&"function"==typeof s[A]&&f.test(c[A])?function(b,c){
return function(){
var d=this.parent;
this.parent=s[b];
var e=c.apply(this,arguments);
this.parent=d;
return e
}
}(A,c[A]):c[A];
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
var s=4*(Math.floor(m/b)*this.width+Math.floor(g/b)),z=4*(m*d+g);
n.data[z]=c.data[s];
n.data[z+1]=c.data[s+1];
n.data[z+2]=c.data[s+2];
n.data[z+3]=c.data[s+3]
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
var m=ig.system.scale,g=Math.floor(e*m),s=Math.floor(f*m),z=j?-1:1,A=n?-1:1;
if(j||n)ig.system.context.save(),ig.system.context.scale(z,A);
ig.system.context.drawImage(this.data,Math.floor(d*e)%this.width*m,Math.floor(d*e/this.width)*f*m,g,s,ig.system.getDrawPos(b)*z-(j?g:0),ig.system.getDrawPos(c)*A-(n?s:0),g,s);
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
},s=Math.ceil(Math.max(Math.abs(f),Math.abs(j))/this.tilesize);
if(1<s)for(var z=f/s,A=j/s,B=0;
B<s&&(z||A)&&!(this._traceStep(g,
b,c,z,A,n,m,f,j,B),b=g.pos.x,c=g.pos.y,g.collision.x&&(f=z=0),g.collision.y&&(j=A=0),g.collision.slope);
B++);
else this._traceStep(g,b,c,f,j,n,m,f,j,0);
return g
},_traceStep:function(b,c,f,j,n,m,g,s,z,A){
b.pos.x+=j;
b.pos.y+=n;
var B=0;
if(j){
var C=0<j?m:0,E=0>j?this.tilesize:0,B=Math.max(Math.floor(f/this.tilesize),0),F=Math.min(Math.ceil((f+g)/this.tilesize),this.height);
j=Math.floor((b.pos.x+C)/this.tilesize);
var v=Math.floor((c+C)/this.tilesize);
if(0<A||j==v||0>v||v>=this.width)v=-1;
if(0<=j&&j<this.width)for(var H=
B;
H<F&&!(-1!=v&&(B=this.data[H][v],1<B&&B<=this.lastSlope&&this._checkTileDef(b,B,c,f,s,z,m,g,v,H)));
H++)if(B=this.data[H][j],1==B||B>this.lastSlope||1<B&&this._checkTileDef(b,B,c,f,s,z,m,g,j,H)){
if(1<B&&B<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=B;
c=b.pos.x=j*this.tilesize-C+E;
s=0;
break
}
}if(n){
C=0<n?g:0;
n=0>n?this.tilesize:0;
B=Math.max(Math.floor(b.pos.x/this.tilesize),0);
E=Math.min(Math.ceil((b.pos.x+m)/this.tilesize),this.width);
H=Math.floor((b.pos.y+C)/this.tilesize);

F=Math.floor((f+C)/this.tilesize);
if(0<A||H==F||0>F||F>=this.height)F=-1;
if(0<=H&&H<this.height)for(j=B;
j<E&&!(-1!=F&&(B=this.data[F][j],1<B&&B<=this.lastSlope&&this._checkTileDef(b,B,c,f,s,z,m,g,j,F)));
j++)if(B=this.data[H][j],1==B||B>this.lastSlope||1<B&&this._checkTileDef(b,B,c,f,s,z,m,g,j,H)){
if(1<B&&B<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=B;
b.pos.y=H*this.tilesize-C+n;
break
}
}
},_checkTileDef:function(b,c,f,j,n,m,g,s,z,A){
var B=this.tiledef[c];
if(!B)return!1;
c=(B[2]-
B[0])*this.tilesize;
var C=(B[3]-B[1])*this.tilesize,E=B[4];
g=f+n+(0>C?g:0)-(z+B[0])*this.tilesize;
s=j+m+(0<c?s:0)-(A+B[1])*this.tilesize;
if(0<c*s-C*g){
if(0>n*-C+m*c)return E;
z=Math.sqrt(c*c+C*C);
A=C/z;
z=-c/z;
var F=g*A+s*z,B=A*F,F=z*F;
if(B*B+F*F>=n*n+m*m)return E||0.5>c*(s-m)-C*(g-n);
b.pos.x=f+n-B;
b.pos.y=j+m-F;
b.collision.slope={
x:c,y:C,nx:A,ny:z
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
e++)for(var s=0;
s<j;
s++)if(e+b<this.width&&s+c<this.height){
var z=this.data[s+c][e+b];
z&&this.tiles.drawTile(e*this.tilesize-n,s*this.tilesize-m,z-1,this.tilesize)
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
for(var s=0,z=d;
z<f;
z++){
var A=this.preRenderedChunks[e%m][z%n],
B=-b+z*this.chunkSize-s,C=-c+e*this.chunkSize-g;
ig.system.context.drawImage(A,B,C);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle="#f0f",ig.system.context.strokeRect(B,C,this.chunkSize,this.chunkSize));
this.repeat&&A.width<this.chunkSize&&B+A.width<ig.system.realWidth&&(s+=this.chunkSize-A.width,f++)
}this.repeat&&A.height<this.chunkSize&&C+A.height<ig.system.realHeight&&(g+=this.chunkSize-A.height,j++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),
e=(this.scroll.y/this.tilesize).toInt(),f=this.scroll.x%this.tilesize,j=this.scroll.y%this.tilesize,n=-f-this.tilesize,f=ig.system.width+this.tilesize-f,m=ig.system.height+this.tilesize-j,g=-1,j=-j-this.tilesize;
j<m;
g++,j+=this.tilesize){
var s=g+e;
if(s>=this.height||0>s){
if(!this.repeat)continue;
s=(s%this.height+this.height)%this.height
}for(var z=-1,A=n;
A<f;
z++,A+=this.tilesize){
b=z+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=(b%this.width+this.width)%this.width
}if(b=this.data[s][b])(c=this.anims[b-
1])?c.draw(A,j):this.tiles.drawTile(A,j,b-1,this.tilesize)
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
for(var s=b[m][g],z=0;
z<s.length;
z++)d.touches(s[z])&&!e[s[z].id]&&(e[s[z].id]=!0,ig.Entity.checkPair(d,s[z]));
s.push(d)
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

ig.module("plugins.patches.windowfocus-onMouseDown-patch").defines(function(){
var b=!1;
try{
b=window.self!==window.top,!1===b&&(b=0<window.frames.length)
}catch(c){
b=!0
}ig.Input.inject({
keydown:function(c){
var e=c.target.tagName;
if(!("INPUT"==e||"TEXTAREA"==e))if(e="keydown"==c.type?c.keyCode:2==c.button?ig.KEY.MOUSE2:ig.KEY.MOUSE1,b&&0>e&&window.focus(),("touchstart"==c.type||"mousedown"==c.type)&&this.mousemove(c),e=this.bindings[e])this.actions[e]=!0,this.locks[e]||(this.presses[e]=!0,this.locks[e]=
!0),c.stopPropagation(),c.preventDefault()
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
},attr:function(b,
c,d){
if("undefined"===typeof d)return this.JQUERYAVAILABLE?b.attr(c):b.getAttribute(c);
this.JQUERYAVAILABLE?b.attr(c,d):b.setAttribute(c,d)
},show:function(b){
this.JQUERYAVAILABLE?(b.show(),b.css("visibility","visible")):b&&(b.style?b.style.visibility="visible":b[0]&&(b[0].style.visibility="visible"))
},hide:function(b){
this.JQUERYAVAILABLE?(b.hide(),b.css("visibility","hidden")):b&&(b.style?b.style.visibility="hidden":b[0]&&(b[0].style.visibility="hidden"))
},getQueryVariable:function(b){
for(var c=
window.location.search.substring(1).split("&"),d=0;
d<c.length;
d++){
var e=c[d].split("=");
if(decodeURIComponent(e[0])==b)return decodeURIComponent(e[1])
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
},
forcedDeviceRotation:function(){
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
Vector2=ig.Class.extend({
x:null,y:null,valType:"number",init:function(b,c){
typeof b===this.valType&&typeof c===this.valType&&(this.x=b,this.y=c)
},row:function(b){
typeof b===this.valType&&(this.y=b);
return this.y
},col:function(b){
typeof b===this.valType&&(this.x=b);
return this.x
},magnitude:function(){
return Math.sqrt(this.x*this.x+this.y*this.y)
},unitVector:function(){
var b=this.magnitude();
if(0<b)return new Vector2(this.x/b,this.y/b);
throw"Divide by 0 error in unitVector function of vector:"+
this;

},add:function(b){
return new Vector2(this.x+b.x,this.y+b.y)
},subtract:function(b){
return new Vector2(this.x-b.x,this.y-b.y)
},dotProduct:function(b){
return this.x*b.x+this.y*b.y
},multiplyByScalar:function(b){
return new Vector2(b*this.x,b*this.y)
}
})
});
ig.baked=!0;

ig.module("plugins.handlers.size-handler").requires("plugins.data.vector").defines(function(){
ig.SizeHandler=ig.Class.extend({
portraitMode:!1,desktop:{
actualSize:new Vector2(window.innerWidth,window.innerHeight),actualResolution:new Vector2(960,540)
},mobile:{
actualSize:new Vector2(window.innerWidth,window.innerHeight),actualResolution:new Vector2(960,540)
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
},init:function(b){
this.domHandler=b;
if("undefined"===typeof b)throw"undefined Dom Handler for Size Handler";
this.sizeCalcs();
this.eventListenerSetup();
this.samsungFix()
},sizeCalcs:function(){
this.windowSize=new Vector2(window.innerWidth,
window.innerHeight);
if(ig.ua.mobile){
this.mobile.actualSize=new Vector2(window.innerWidth,window.innerHeight);
var b=new Vector2(this.mobile.actualResolution.x,this.mobile.actualResolution.y);
this.scaleRatioMultiplier=new Vector2(this.mobile.actualSize.x/b.x,this.mobile.actualSize.y/b.y);
var c=Math.min(this.scaleRatioMultiplier.x,this.scaleRatioMultiplier.y);
this.mobile.actualSize.x=b.x*this.scaleRatioMultiplier.x;
this.mobile.actualSize.y=b.y*this.scaleRatioMultiplier.y
}else this.desktop.actualSize=
new Vector2(window.innerWidth,window.innerHeight),b=new Vector2(this.desktop.actualResolution.x,this.desktop.actualResolution.y),this.scaleRatioMultiplier=new Vector2(this.desktop.actualSize.x/b.x,this.desktop.actualSize.y/b.y),c=Math.min(this.scaleRatioMultiplier.x,this.scaleRatioMultiplier.y),this.desktop.actualSize.x=b.x*c,this.desktop.actualSize.y=b.y*c;
this.sizeRatio.x=window.innerWidth/this.mobile.actualResolution.x;
this.sizeRatio.y=window.innerHeight/this.mobile.actualResolution.y
},resizeLayers:function(){
for(var b=
0;
b<this.coreDivsToResize.length;
b++){
var c=ig.domHandler.getElementById(this.coreDivsToResize[b]);
ig.ua.mobile?ig.domHandler.resize(c,Math.floor(ig.sizeHandler.mobile.actualSize.x),Math.floor(ig.sizeHandler.mobile.actualSize.y)):ig.domHandler.resizeOffsetLeft(c,Math.floor(ig.sizeHandler.desktop.actualSize.x),Math.floor(ig.sizeHandler.desktop.actualSize.y),Math.floor(ig.sizeHandler.windowSize.x/2-ig.sizeHandler.desktop.actualSize.x/2))
}for(var d in this.adsToResize){
var b=ig.domHandler.getElementById("#"+
d),c=ig.domHandler.getElementById("#"+d+"-Box"),e=(window.innerWidth-this.adsToResize[d]["box-width"])/2+"px",f=(window.innerHeight-this.adsToResize[d]["box-height"])/2+"px";
b&&ig.domHandler.css(b,{
width:window.innerWidth,height:window.innerHeight
});
c&&ig.domHandler.css(c,{
left:e,top:f
})
}for(d in this.dynamicClickableEntityDivs){
c=Math.min(ig.sizeHandler.scaleRatioMultiplier.x,ig.sizeHandler.scaleRatioMultiplier.y);
b=ig.domHandler.getElementById("#"+d);
if(ig.ua.mobile)var j=this.dynamicClickableEntityDivs[d].entity_pos_x,
n=this.dynamicClickableEntityDivs[d].entity_pos_y,f=this.dynamicClickableEntityDivs[d].width,e=this.dynamicClickableEntityDivs[d].height,m=Math.floor(j*this.scaleRatioMultiplier.x)+"px",n=Math.floor(n*this.scaleRatioMultiplier.y)+"px",f=Math.floor(f*this.scaleRatioMultiplier.x)+"px",c=Math.floor(e*this.scaleRatioMultiplier.y)+"px";
else var e=ig.domHandler.getElementById("#canvas"),e=ig.domHandler.getOffsets(e),m=e.left,g=e.top,j=this.dynamicClickableEntityDivs[d].entity_pos_x,n=this.dynamicClickableEntityDivs[d].entity_pos_y,
f=this.dynamicClickableEntityDivs[d].width,e=this.dynamicClickableEntityDivs[d].height,m=Math.floor(m+j*c)+"px",n=Math.floor(g+n*c)+"px",f=Math.floor(f*c)+"px",c=Math.floor(e*c)+"px";
ig.domHandler.css(b,{
"float":"left",position:"absolute",left:m,top:n,width:f,height:c,"z-index":3
})
}
},resize:function(){
this.sizeCalcs();
this.resizeLayers()
},reorient:function(){
console.log("changing orientation ...");
if(ig.ua.mobile){
var b=this.portraitMode?window.innerHeight<window.innerWidth:window.innerHeight>window.innerWidth,
c=this.domHandler.getElementById("#orientate"),d=this.domHandler.getElementById("#game");
b?(this.domHandler.show(c),this.domHandler.hide(d),console.log("portrait"+window.innerWidth+","+window.innerHeight)):(this.domHandler.show(d),this.domHandler.hide(c))
}ig.ua.mobile?(this.resize(),this.resizeAds()):this.resize()
},resizeAds:function(){
for(var b in this.adsToResize){
var c=ig.domHandler.getElementById("#"+b),d=ig.domHandler.getElementById("#"+b+"-Box"),e=(window.innerWidth-this.adsToResize[b]["box-width"])/
2+"px",f=(window.innerHeight-this.adsToResize[b]["box-height"])/2+"px";
c&&ig.domHandler.css(c,{
width:window.innerWidth,height:window.innerHeight
});
d&&ig.domHandler.css(d,{
left:e,top:f
})
}
},samsungFix:function(){
ig.ua.android&&!(4.2>parseFloat(navigator.userAgent.slice(navigator.userAgent.indexOf("Android")+8,navigator.userAgent.indexOf("Android")+11)))&&(!(0>navigator.userAgent.indexOf("GT"))&&!(0<navigator.userAgent.indexOf("Chrome"))&&!(0<navigator.userAgent.indexOf("Firefox")))&&(document.addEventListener("touchstart",
function(b){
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
null==this.orientationInterval&&(this.orientationInterval=window.setInterval(this.orientationHandler.bind(this),100));
null==this.orientationTimeout&&
(this.orientationTimeout=window.setTimeout(function(){
this.clearAllIntervals()
}.bind(this),2E3))
},clearAllIntervals:function(){
window.clearInterval(this.orientationInterval);
this.orientationInterval=null;
window.clearTimeout(this.orientationTimeout);
this.orientationTimeout=null
},eventListenerSetup:function(){
ig.ua.iOS?(window.addEventListener("orientationchange",this.orientationDelayHandler.bind(this)),window.addEventListener("resize",this.orientationDelayHandler.bind(this))):(window.addEventListener("orientationchange",
this.orientationHandler.bind(this)),window.addEventListener("resize",this.orientationHandler.bind(this)));
document.ontouchmove=function(b){
window.scrollTo(0,1);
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
b.stop()
},volume:function(b){
for(var c in this.soundList){
if(0>
b){
this.soundList[c].volume(0);
break
}isNaN(b)?this.soundList[c].volume(1):1<b?this.soundList[c].volume(1):this.soundList[c].volume(b)
}
},getVolume:function(){
for(var b in this.soundList)return this.soundList[b].volume()
},mute:function(b){
this.parent(b);
Howler.mute()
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
urls:[e+"."+ig.Sound.FORMAT.OGG.ext,e+"."+ig.Sound.FORMAT.MP3.ext],loop:!0,autoplay:!1,onend:function(){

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
for(var c in this.soundList){
if(0>b){
this.soundList[c].volume(0);
break
}isNaN(b)?this.soundList[c].volume(1):1<b?this.soundList[c].volume(1):this.soundList[c].volume(b)
}
},getVolume:function(){
for(var b in this.soundList)return this.soundList[b].volume()
},
mute:function(b){
this.parent(b);
Howler.mute()
},unmute:function(b){
this.parent(b);
Howler.unmute()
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
tagName:"WebaudioMusicPlayer",bgmPlaying:!1,isSupported:!1,muteFlag:!1,pausedTime:0,webaudio:null,useHTML5Audio:!1,audio:null,inactiveAudio:null,codecs:null,_volume:1,soundList:{

},init:function(b){
this.webaudio={
compatibility:{

},gainNode:null,buffer:null,source_loop:{

},source_once:{

}
};
try{
this.AudioContext=window.AudioContext||window.webkitAudioContext,this.webaudio.context=
new this.AudioContext,this.isSupported=!0
}catch(c){
console.log("Web Audio API not supported in this browser."),this.webaudio=null,this.useHTML5Audio=!0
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
this.webaudio.gainNode=
this.webaudio.context.createGain();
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
var j=c+"."+ig.Sound.FORMAT.OGG.ext;
ig.ua.mobile?ig.ua.iOS&&
(j=b):(c=navigator.userAgent.toLowerCase(),-1!=c.indexOf("safari")&&-1>=c.indexOf("chrome")&&(j=b));
var n=new XMLHttpRequest;
n.open("GET",j,!0);
n.responseType="arraybuffer";
n.onload=function(){
this.webaudio.context.decodeAudioData(n.response,function(b){
this.webaudio.buffer=b;
this.webaudio.source_loop={

};
this.bgmPlaying?this.play():this.stop()
}.bind(this),function(){
console.log('Error decoding audio "'+j+'".')
})
}.bind(this);
n.send();
break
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
this.bgmPlaying?this.play():this.stop();
this.audio.removeEventListener("canplaythrough",j,!1)
}.bind(this);

this.audio.addEventListener("canplaythrough",j,!1);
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
isNaN(b)&&(b=0,this.pausedTime&&
(b=this.pausedTime));
this.webaudio.source_loop._startTime=this.webaudio.context.currentTime;
if("noteOn"===this.webaudio.compatibility.start)this.webaudio.source_once=this.webaudio.context.createBufferSource(),this.webaudio.source_once.buffer=this.webaudio.buffer,this.webaudio.source_once.connect(this.webaudio.gainNode),this.webaudio.source_once.noteGrainOn(0,b,this.webaudio.buffer.duration-b),this.webaudio.source_loop[this.webaudio.compatibility.start](this.webaudio.context.currentTime+(this.webaudio.buffer.duration-
b));
else this.webaudio.source_loop[this.webaudio.compatibility.start](0,b);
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
}.bind(this),1E3*d+this.playDelay);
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
this.bgmPlaying=
!1;
if(this.isSupported)if(this.webaudio){
if(this.webaudio.source_loop._playing&&(this.webaudio.source_loop[this.webaudio.compatibility.stop](0),this.webaudio.source_loop._playing=!1,this.pausedTime+=this.webaudio.context.currentTime-this.webaudio.source_loop._startTime,this.pausedTime%=this.webaudio.source_loop.buffer.duration,this.webaudio.source_loop._startTime=0,"noteOn"===this.webaudio.compatibility.start))this.webaudio.source_once[this.webaudio.compatibility.stop](0)
}else if(this.audio){
var b=
this.audio;
this.pausedTime=b.currentTime;
b.currentTime=0;
b.pause();
clearTimeout(this._onEndTimer);
this._onEndTimer=null
}
},volume:function(b){
this.isSupported&&(this._volume=b,0>this._volume?this._volume=0:1<this._volume&&(this._volume=1),this.webaudio?this.webaudio.gainNode&&(this.webaudio.gainNode.gain.value=this._volume):this.audio&&(this.audio.volume=this._volume,this.inactiveAudio&&(this.inactiveAudio.volume=this._volume)))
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
kittyopeningSound:{
path:"media/audio/opening/kittyopening"
},staticSound:{
path:"media/audio/play/static"
},openingSound:{
path:"media/audio/opening/opening"
},clickSound:{
path:"media/audio/click4"
},winSound:{
path:"media/audio/win"
},loseSound:{
path:"media/audio/lose"
},boardSound:{
path:"media/audio/board"
},unlockSound:{
path:"media/audio/unlock"
},bikeIdleSound:{
path:"media/audio/bikeIdle2"
},
bikeRunSound:{
path:"media/audio/bikeRun3"
},boomSound:{
path:"media/audio/boom1"
},star1Sound:{
path:"media/audio/star1"
},star2Sound:{
path:"media/audio/star2"
},star3Sound:{
path:"media/audio/star3"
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
if(ig.ua.mobile)var b=ig.input.mouse.x/ig.sizeHandler.sizeRatio.x,c=ig.input.mouse.y/ig.sizeHandler.sizeRatio.y;
else b=ig.input.mouse.x,c=ig.input.mouse.y;
return new Vector2(b,c)
}
})
});

ig.baked=!0;
ig.module("plugins.io.keyboard").defines(function(){
Keyboard=ig.Class.extend({
bindings:{
jump:[ig.KEY.W,ig.KEY.UP_ARROW],moveright:[ig.KEY.D,ig.KEY.RIGHT_ARROW],moveleft:[ig.KEY.A,ig.KEY.LEFT_ARROW],move:[ig.KEY.SPACE]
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
var j=b.touches[f];
j&&this.touches.push({
x:(j.clientX-e.left)/c,y:(j.clientY-e.top)/d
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
for(var j=b[f],n="undefined"!=typeof j.identifier?j.identifier:"undefined"!=typeof j.pointerId?j.pointerId:1,m=(j.clientX-e.left)/c,j=(j.clientY-e.top)/d,g=0;
g<this.touches.length;
++g)this.touches[g].identifier==n&&this.touches.splice(g,1);
this.touches.push({
x:m,y:j,identifier:n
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
"undefined"!=typeof b.identifier?b.identifier:"undefined"!=typeof b.pointerId?b.pointerId:1,j=0;
j<this.touches.length;
++j)if(this.touches[j].identifier==f){
var n=(b.clientY-e.top)/d;
this.touches[j].x=(b.clientX-e.left)/c;
this.touches[j].y=n
}
}
})
});
ig.baked=!0;

ig.module("plugins.io.io-manager").requires("plugins.io.storage","plugins.io.mouse","plugins.io.keyboard","plugins.io.gamepad","plugins.io.multitouch","plugins.io.multitouch-input","plugins.io.gamepad-input").defines(function(){
IoManager=ig.Class.extend({
storage:null,localStorageSupport:!1,gamekey:"TeamKaboom",mouse:null,keyboard:null,multitouch:null,gamepad:null,init:function(){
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
this._supportsLocalStorage()&&(this.storage=new ig.Storage)
},initMouse:function(){
this.mouse=new Mouse
},initKeyboard:function(){
this.keyboard=new Keyboard
},initMultitouch:function(){
this.multitouch=new Multitouch
},initGamepad:function(){
this.gamepad=new Gamepad
},press:function(b){
return ig.input.pressed(b)||this.gamepad.press(b)?!0:!1
},held:function(b){
return ig.input.state(b)||this.gamepad.state(b)?
!0:!1
},release:function(b){
return ig.input.released(b)||this.gamepad.released(b)?!0:!1
},getClickPos:function(){
return this.mouse.getPos()
},getTouchesPos:function(){
return this.multitouch.getTouchesPos()
},checkOverlap:function(b,c,d,e,f){
return b.x>c+e||b.x<c||b.y>d+f||b.y<d?!1:!0
},_supportsLocalStorage:function(){
try{
return localStorage.setItem("test","test"),localStorage.removeItem("test"),this.localStorageSupport="localStorage"in window&&null!==window.localStorage
}catch(b){
return this.localStorageSupport
}
},
storageIsSet:function(b){
return!this.localStorageSupport?null:this.storage.isSet(b)
},storageGet:function(b){
return!this.localStorageSupport?null:this.storage.get(b)
},storageSet:function(b,c){
if(!this.localStorageSupport)return null;
this.storage.set(b,c)
},assert:function(b,c,d){
if(c!==d)throw"actualValue:"+c+" not equal to testValue:"+d+" at "+b;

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
}function s(){
s.b2DistanceProxy.apply(this,arguments)
}function z(){
z.b2DynamicTree.apply(this,arguments);
this.constructor===z&&this.b2DynamicTree.apply(this,arguments)
}function A(){
A.b2DynamicTreeBroadPhase.apply(this,arguments)
}function B(){
B.b2DynamicTreeNode.apply(this,arguments)
}function C(){
C.b2DynamicTreePair.apply(this,arguments)
}function E(){
E.b2Manifold.apply(this,arguments);
this.constructor===E&&this.b2Manifold.apply(this,arguments)
}
function F(){
F.b2ManifoldPoint.apply(this,arguments);
this.constructor===F&&this.b2ManifoldPoint.apply(this,arguments)
}function v(){
v.b2Point.apply(this,arguments)
}function H(){
H.b2RayCastInput.apply(this,arguments);
this.constructor===H&&this.b2RayCastInput.apply(this,arguments)
}function L(){
L.b2RayCastOutput.apply(this,arguments)
}function M(){
M.b2Segment.apply(this,arguments)
}function O(){
O.b2SeparationFunction.apply(this,arguments)
}function R(){
R.b2Simplex.apply(this,arguments);
this.constructor===
R&&this.b2Simplex.apply(this,arguments)
}function J(){
J.b2SimplexCache.apply(this,arguments)
}function ga(){
ga.b2SimplexVertex.apply(this,arguments)
}function P(){
P.b2TimeOfImpact.apply(this,arguments)
}function Q(){
Q.b2TOIInput.apply(this,arguments)
}function ba(){
ba.b2WorldManifold.apply(this,arguments);
this.constructor===ba&&this.b2WorldManifold.apply(this,arguments)
}function V(){
V.ClipVertex.apply(this,arguments)
}function u(){
u.Features.apply(this,arguments)
}function y(){
y.b2CircleShape.apply(this,
arguments);
this.constructor===y&&this.b2CircleShape.apply(this,arguments)
}function G(){
G.b2EdgeChainDef.apply(this,arguments);
this.constructor===G&&this.b2EdgeChainDef.apply(this,arguments)
}function D(){
D.b2EdgeShape.apply(this,arguments);
this.constructor===D&&this.b2EdgeShape.apply(this,arguments)
}function I(){
I.b2MassData.apply(this,arguments)
}function aa(){
aa.b2PolygonShape.apply(this,arguments);
this.constructor===aa&&this.b2PolygonShape.apply(this,arguments)
}function S(){
S.b2Shape.apply(this,
arguments);
this.constructor===S&&this.b2Shape.apply(this,arguments)
}function l(){
l.b2Color.apply(this,arguments);
this.constructor===l&&this.b2Color.apply(this,arguments)
}function p(){
p.b2Settings.apply(this,arguments)
}function K(){
K.b2Mat22.apply(this,arguments);
this.constructor===K&&this.b2Mat22.apply(this,arguments)
}function r(){
r.b2Mat33.apply(this,arguments);
this.constructor===r&&this.b2Mat33.apply(this,arguments)
}function N(){
N.b2Math.apply(this,arguments)
}function W(){
W.b2Sweep.apply(this,arguments)
}
function ha(){
ha.b2Transform.apply(this,arguments);
this.constructor===ha&&this.b2Transform.apply(this,arguments)
}function ia(){
ia.b2Vec2.apply(this,arguments);
this.constructor===ia&&this.b2Vec2.apply(this,arguments)
}function la(){
la.b2Vec3.apply(this,arguments);
this.constructor===la&&this.b2Vec3.apply(this,arguments)
}function ra(){
ra.b2Body.apply(this,arguments);
this.constructor===ra&&this.b2Body.apply(this,arguments)
}function oa(){
oa.b2BodyDef.apply(this,arguments);
this.constructor===oa&&this.b2BodyDef.apply(this,
arguments)
}function va(){
va.b2ContactFilter.apply(this,arguments)
}function Y(){
Y.b2ContactImpulse.apply(this,arguments)
}function Eb(){
Eb.b2ContactListener.apply(this,arguments)
}function za(){
za.b2ContactManager.apply(this,arguments);
this.constructor===za&&this.b2ContactManager.apply(this,arguments)
}function bb(){
bb.b2DebugDraw.apply(this,arguments);
this.constructor===bb&&this.b2DebugDraw.apply(this,arguments)
}function db(){
db.b2DestructionListener.apply(this,arguments)
}function Ka(){
Ka.b2FilterData.apply(this,
arguments)
}function La(){
La.b2Fixture.apply(this,arguments);
this.constructor===La&&this.b2Fixture.apply(this,arguments)
}function eb(){
eb.b2FixtureDef.apply(this,arguments);
this.constructor===eb&&this.b2FixtureDef.apply(this,arguments)
}function Ma(){
Ma.b2Island.apply(this,arguments);
this.constructor===Ma&&this.b2Island.apply(this,arguments)
}function ob(){
ob.b2TimeStep.apply(this,arguments)
}function pb(){
pb.b2World.apply(this,arguments);
this.constructor===pb&&this.b2World.apply(this,arguments)
}function ea(){
ea.b2CircleContact.apply(this,
arguments)
}function q(){
q.b2Contact.apply(this,arguments);
this.constructor===q&&this.b2Contact.apply(this,arguments)
}function qb(){
qb.b2ContactConstraint.apply(this,arguments);
this.constructor===qb&&this.b2ContactConstraint.apply(this,arguments)
}function Fb(){
Fb.b2ContactConstraintPoint.apply(this,arguments)
}function Gb(){
Gb.b2ContactEdge.apply(this,arguments)
}function rb(){
rb.b2ContactFactory.apply(this,arguments);
this.constructor===rb&&this.b2ContactFactory.apply(this,arguments)
}function Aa(){
Aa.b2ContactRegister.apply(this,
arguments)
}function fb(){
fb.b2ContactResult.apply(this,arguments)
}function ca(){
ca.b2ContactSolver.apply(this,arguments);
this.constructor===ca&&this.b2ContactSolver.apply(this,arguments)
}function ib(){
ib.b2EdgeAndCircleContact.apply(this,arguments)
}function pa(){
pa.b2NullContact.apply(this,arguments);
this.constructor===pa&&this.b2NullContact.apply(this,arguments)
}function sa(){
sa.b2PolyAndCircleContact.apply(this,arguments)
}function jb(){
jb.b2PolyAndEdgeContact.apply(this,arguments)
}function tb(){
tb.b2PolygonContact.apply(this,
arguments)
}function ub(){
ub.b2PositionSolverManifold.apply(this,arguments);
this.constructor===ub&&this.b2PositionSolverManifold.apply(this,arguments)
}function Jb(){
Jb.b2BuoyancyController.apply(this,arguments)
}function vb(){
vb.b2ConstantAccelController.apply(this,arguments)
}function Da(){
Da.b2ConstantForceController.apply(this,arguments)
}function gb(){
gb.b2Controller.apply(this,arguments)
}function wb(){
wb.b2ControllerEdge.apply(this,arguments)
}function Ua(){
Ua.b2GravityController.apply(this,arguments)
}
function Va(){
Va.b2TensorDampingController.apply(this,arguments)
}function Wa(){
Wa.b2DistanceJoint.apply(this,arguments);
this.constructor===Wa&&this.b2DistanceJoint.apply(this,arguments)
}function Pa(){
Pa.b2DistanceJointDef.apply(this,arguments);
this.constructor===Pa&&this.b2DistanceJointDef.apply(this,arguments)
}function Xa(){
Xa.b2FrictionJoint.apply(this,arguments);
this.constructor===Xa&&this.b2FrictionJoint.apply(this,arguments)
}function Za(){
Za.b2FrictionJointDef.apply(this,arguments);
this.constructor===
Za&&this.b2FrictionJointDef.apply(this,arguments)
}function Fa(){
Fa.b2GearJoint.apply(this,arguments);
this.constructor===Fa&&this.b2GearJoint.apply(this,arguments)
}function fa(){
fa.b2GearJointDef.apply(this,arguments);
this.constructor===fa&&this.b2GearJointDef.apply(this,arguments)
}function X(){
X.b2Jacobian.apply(this,arguments)
}function Ra(){
Ra.b2Joint.apply(this,arguments);
this.constructor===Ra&&this.b2Joint.apply(this,arguments)
}function kb(){
kb.b2JointDef.apply(this,arguments);
this.constructor===
kb&&this.b2JointDef.apply(this,arguments)
}function Oa(){
Oa.b2JointEdge.apply(this,arguments)
}function $a(){
$a.b2LineJoint.apply(this,arguments);
this.constructor===$a&&this.b2LineJoint.apply(this,arguments)
}function hb(){
hb.b2LineJointDef.apply(this,arguments);
this.constructor===hb&&this.b2LineJointDef.apply(this,arguments)
}function Qa(){
Qa.b2MouseJoint.apply(this,arguments);
this.constructor===Qa&&this.b2MouseJoint.apply(this,arguments)
}function ya(){
ya.b2MouseJointDef.apply(this,arguments);
this.constructor===
ya&&this.b2MouseJointDef.apply(this,arguments)
}function Ga(){
Ga.b2PrismaticJoint.apply(this,arguments);
this.constructor===Ga&&this.b2PrismaticJoint.apply(this,arguments)
}function xa(){
xa.b2PrismaticJointDef.apply(this,arguments);
this.constructor===xa&&this.b2PrismaticJointDef.apply(this,arguments)
}function Z(){
Z.b2PulleyJoint.apply(this,arguments);
this.constructor===Z&&this.b2PulleyJoint.apply(this,arguments)
}function na(){
na.b2PulleyJointDef.apply(this,arguments);
this.constructor===na&&this.b2PulleyJointDef.apply(this,
arguments)
}function ma(){
ma.b2RevoluteJoint.apply(this,arguments);
this.constructor===ma&&this.b2RevoluteJoint.apply(this,arguments)
}function ka(){
ka.b2RevoluteJointDef.apply(this,arguments);
this.constructor===ka&&this.b2RevoluteJointDef.apply(this,arguments)
}function Ba(){
Ba.b2WeldJoint.apply(this,arguments);
this.constructor===Ba&&this.b2WeldJoint.apply(this,arguments)
}function Sa(){
Sa.b2WeldJointDef.apply(this,arguments);
this.constructor===Sa&&this.b2WeldJointDef.apply(this,arguments)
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
Box2D.Collision.b2DistanceProxy=s;
Box2D.Collision.b2DynamicTree=z;
Box2D.Collision.b2DynamicTreeBroadPhase=A;
Box2D.Collision.b2DynamicTreeNode=B;
Box2D.Collision.b2DynamicTreePair=C;
Box2D.Collision.b2Manifold=
E;
Box2D.Collision.b2ManifoldPoint=F;
Box2D.Collision.b2Point=v;
Box2D.Collision.b2RayCastInput=H;
Box2D.Collision.b2RayCastOutput=L;
Box2D.Collision.b2Segment=M;
Box2D.Collision.b2SeparationFunction=O;
Box2D.Collision.b2Simplex=R;
Box2D.Collision.b2SimplexCache=J;
Box2D.Collision.b2SimplexVertex=ga;
Box2D.Collision.b2TimeOfImpact=P;
Box2D.Collision.b2TOIInput=Q;
Box2D.Collision.b2WorldManifold=ba;
Box2D.Collision.ClipVertex=V;
Box2D.Collision.Features=u;
Box2D.Collision.Shapes.b2CircleShape=y;
Box2D.Collision.Shapes.b2EdgeChainDef=
G;
Box2D.Collision.Shapes.b2EdgeShape=D;
Box2D.Collision.Shapes.b2MassData=I;
Box2D.Collision.Shapes.b2PolygonShape=aa;
Box2D.Collision.Shapes.b2Shape=S;
Box2D.Common.b2internal="Box2D.Common.b2internal";
Box2D.Common.b2Color=l;
Box2D.Common.b2Settings=p;
Box2D.Common.Math.b2Mat22=K;
Box2D.Common.Math.b2Mat33=r;
Box2D.Common.Math.b2Math=N;
Box2D.Common.Math.b2Sweep=W;
Box2D.Common.Math.b2Transform=ha;
Box2D.Common.Math.b2Vec2=ia;
Box2D.Common.Math.b2Vec3=la;
Box2D.Dynamics.b2Body=ra;
Box2D.Dynamics.b2BodyDef=oa;

Box2D.Dynamics.b2ContactFilter=va;
Box2D.Dynamics.b2ContactImpulse=Y;
Box2D.Dynamics.b2ContactListener=Eb;
Box2D.Dynamics.b2ContactManager=za;
Box2D.Dynamics.b2DebugDraw=bb;
Box2D.Dynamics.b2DestructionListener=db;
Box2D.Dynamics.b2FilterData=Ka;
Box2D.Dynamics.b2Fixture=La;
Box2D.Dynamics.b2FixtureDef=eb;
Box2D.Dynamics.b2Island=Ma;
Box2D.Dynamics.b2TimeStep=ob;
Box2D.Dynamics.b2World=pb;
Box2D.Dynamics.Contacts.b2CircleContact=ea;
Box2D.Dynamics.Contacts.b2Contact=q;
Box2D.Dynamics.Contacts.b2ContactConstraint=
qb;
Box2D.Dynamics.Contacts.b2ContactConstraintPoint=Fb;
Box2D.Dynamics.Contacts.b2ContactEdge=Gb;
Box2D.Dynamics.Contacts.b2ContactFactory=rb;
Box2D.Dynamics.Contacts.b2ContactRegister=Aa;
Box2D.Dynamics.Contacts.b2ContactResult=fb;
Box2D.Dynamics.Contacts.b2ContactSolver=ca;
Box2D.Dynamics.Contacts.b2EdgeAndCircleContact=ib;
Box2D.Dynamics.Contacts.b2NullContact=pa;
Box2D.Dynamics.Contacts.b2PolyAndCircleContact=sa;
Box2D.Dynamics.Contacts.b2PolyAndEdgeContact=jb;
Box2D.Dynamics.Contacts.b2PolygonContact=
tb;
Box2D.Dynamics.Contacts.b2PositionSolverManifold=ub;
Box2D.Dynamics.Controllers.b2BuoyancyController=Jb;
Box2D.Dynamics.Controllers.b2ConstantAccelController=vb;
Box2D.Dynamics.Controllers.b2ConstantForceController=Da;
Box2D.Dynamics.Controllers.b2Controller=gb;
Box2D.Dynamics.Controllers.b2ControllerEdge=wb;
Box2D.Dynamics.Controllers.b2GravityController=Ua;
Box2D.Dynamics.Controllers.b2TensorDampingController=Va;
Box2D.Dynamics.Joints.b2DistanceJoint=Wa;
Box2D.Dynamics.Joints.b2DistanceJointDef=Pa;
Box2D.Dynamics.Joints.b2FrictionJoint=
Xa;
Box2D.Dynamics.Joints.b2FrictionJointDef=Za;
Box2D.Dynamics.Joints.b2GearJoint=Fa;
Box2D.Dynamics.Joints.b2GearJointDef=fa;
Box2D.Dynamics.Joints.b2Jacobian=X;
Box2D.Dynamics.Joints.b2Joint=Ra;
Box2D.Dynamics.Joints.b2JointDef=kb;
Box2D.Dynamics.Joints.b2JointEdge=Oa;
Box2D.Dynamics.Joints.b2LineJoint=$a;
Box2D.Dynamics.Joints.b2LineJointDef=hb;
Box2D.Dynamics.Joints.b2MouseJoint=Qa;
Box2D.Dynamics.Joints.b2MouseJointDef=ya;
Box2D.Dynamics.Joints.b2PrismaticJoint=Ga;
Box2D.Dynamics.Joints.b2PrismaticJointDef=
xa;
Box2D.Dynamics.Joints.b2PulleyJoint=Z;
Box2D.Dynamics.Joints.b2PulleyJointDef=na;
Box2D.Dynamics.Joints.b2RevoluteJoint=ma;
Box2D.Dynamics.Joints.b2RevoluteJointDef=ka;
Box2D.Dynamics.Joints.b2WeldJoint=Ba;
Box2D.Dynamics.Joints.b2WeldJointDef=Sa
})();
Box2D.postDefs=[];

(function(){
var b=Box2D.Collision.Shapes.b2CircleShape,c=Box2D.Collision.Shapes.b2PolygonShape,d=Box2D.Collision.Shapes.b2Shape,e=Box2D.Common.b2Settings,f=Box2D.Common.Math.b2Math,j=Box2D.Common.Math.b2Sweep,n=Box2D.Common.Math.b2Transform,m=Box2D.Common.Math.b2Vec2,g=Box2D.Collision.b2AABB,s=Box2D.Collision.b2Bound,z=Box2D.Collision.b2BoundValues,A=Box2D.Collision.b2Collision,B=Box2D.Collision.b2ContactID,C=Box2D.Collision.b2ContactPoint,E=Box2D.Collision.b2Distance,F=Box2D.Collision.b2DistanceInput,
v=Box2D.Collision.b2DistanceOutput,H=Box2D.Collision.b2DistanceProxy,L=Box2D.Collision.b2DynamicTree,M=Box2D.Collision.b2DynamicTreeBroadPhase,O=Box2D.Collision.b2DynamicTreeNode,R=Box2D.Collision.b2DynamicTreePair,J=Box2D.Collision.b2Manifold,ga=Box2D.Collision.b2ManifoldPoint,P=Box2D.Collision.b2Point,Q=Box2D.Collision.b2RayCastInput,ba=Box2D.Collision.b2RayCastOutput,V=Box2D.Collision.b2Segment,u=Box2D.Collision.b2SeparationFunction,y=Box2D.Collision.b2Simplex,G=Box2D.Collision.b2SimplexCache,
D=Box2D.Collision.b2SimplexVertex,I=Box2D.Collision.b2TimeOfImpact,aa=Box2D.Collision.b2TOIInput,S=Box2D.Collision.b2WorldManifold,l=Box2D.Collision.ClipVertex,p=Box2D.Collision.Features,K=Box2D.Collision.IBroadPhase;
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
var d=-Number.MAX_VALUE,l=Number.MAX_VALUE,e=c.p1.x,f=c.p1.y,g=c.p2.x-c.p1.x,p=c.p2.y-c.p1.y,u=
Math.abs(p),j=b.normal,m=0,y=0,D=0;
if(Math.abs(g)<Number.MIN_VALUE){
if(e<this.lowerBound.x||this.upperBound.x<e)return!1
}else if(m=1/g,y=(this.lowerBound.x-e)*m,m*=this.upperBound.x-e,D=-1,y>m&&(D=y,y=m,m=D,D=1),y>d&&(j.x=D,j.y=0,d=y),l=Math.min(l,m),d>l)return!1;
if(u<Number.MIN_VALUE){
if(f<this.lowerBound.y||this.upperBound.y<f)return!1
}else if(m=1/p,y=(this.lowerBound.y-f)*m,m*=this.upperBound.y-f,D=-1,y>m&&(D=y,y=m,m=D,D=1),y>d&&(j.y=D,j.x=0,d=y),l=Math.min(l,m),d>l)return!1;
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
s.b2Bound=function(){

};
s.prototype.IsLower=function(){
return 0==(this.value&1)
};
s.prototype.IsUpper=function(){
return 1==(this.value&1)
};
s.prototype.Swap=function(b){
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
A.b2Collision=function(){

};
A.ClipSegmentToLine=function(b,c,d,l){
void 0===l&&(l=0);
var e,f=0;
e=c[0];
var g=e.v;
e=c[1];
var p=e.v,u=d.x*g.x+d.y*g.y-l;
e=d.x*p.x+d.y*p.y-l;
0>=u&&b[f++].Set(c[0]);
0>=e&&b[f++].Set(c[1]);
0>u*e&&(d=u/(u-e),e=b[f],e=e.v,e.x=g.x+d*(p.x-g.x),e.y=g.y+d*(p.y-g.y),e=b[f],e.id=(0<u?c[0]:c[1]).id,++f);
return f
};
A.EdgeSeparation=function(b,c,d,l,e){
void 0===d&&(d=0);
parseInt(b.m_vertexCount);
var f=b.m_vertices;
b=b.m_normals;

var g=parseInt(l.m_vertexCount),p=l.m_vertices,u,j;
u=c.R;
j=b[d];
b=u.col1.x*j.x+u.col2.x*j.y;
l=u.col1.y*j.x+u.col2.y*j.y;
u=e.R;
var m=u.col1.x*b+u.col1.y*l;
u=u.col2.x*b+u.col2.y*l;
for(var y=0,D=Number.MAX_VALUE,K=0;
K<g;
++K)j=p[K],j=j.x*m+j.y*u,j<D&&(D=j,y=K);
j=f[d];
u=c.R;
d=c.position.x+(u.col1.x*j.x+u.col2.x*j.y);
c=c.position.y+(u.col1.y*j.x+u.col2.y*j.y);
j=p[y];
u=e.R;
f=e.position.x+(u.col1.x*j.x+u.col2.x*j.y);
e=e.position.y+(u.col1.y*j.x+u.col2.y*j.y);
return(f-d)*b+(e-c)*l
};
A.FindMaxSeparation=function(b,
c,d,l,e){
var f=parseInt(c.m_vertexCount),g=c.m_normals,u,p;
p=e.R;
u=l.m_centroid;
var j=e.position.x+(p.col1.x*u.x+p.col2.x*u.y),m=e.position.y+(p.col1.y*u.x+p.col2.y*u.y);
p=d.R;
u=c.m_centroid;
j-=d.position.x+(p.col1.x*u.x+p.col2.x*u.y);
m-=d.position.y+(p.col1.y*u.x+p.col2.y*u.y);
p=j*d.R.col1.x+m*d.R.col1.y;
for(var m=j*d.R.col2.x+m*d.R.col2.y,j=0,y=-Number.MAX_VALUE,D=0;
D<f;
++D)u=g[D],u=u.x*p+u.y*m,u>y&&(y=u,j=D);
g=A.EdgeSeparation(c,d,j,l,e);
u=parseInt(0<=j-1?j-1:f-1);
p=A.EdgeSeparation(c,d,u,l,e);

var m=parseInt(j+1<f?j+1:0),y=A.EdgeSeparation(c,d,m,l,e),K=0,v=0;
if(p>g&&p>y)v=-1,D=u,K=p;
else if(y>g)v=1,D=m,K=y;
else return b[0]=j,g;
for(;
)if(j=-1==v?0<=D-1?D-1:f-1:D+1<f?D+1:0,g=A.EdgeSeparation(c,d,j,l,e),g>K)D=j,K=g;
else break;
b[0]=D;
return K
};
A.FindIncidentEdge=function(b,c,d,l,e,f){
void 0===l&&(l=0);
parseInt(c.m_vertexCount);
var g=c.m_normals,u=parseInt(e.m_vertexCount);
c=e.m_vertices;
e=e.m_normals;
var p;
p=d.R;
d=g[l];
var g=p.col1.x*d.x+p.col2.x*d.y,j=p.col1.y*d.x+p.col2.y*d.y;
p=f.R;
d=p.col1.x*
g+p.col1.y*j;
j=p.col2.x*g+p.col2.y*j;
g=d;
p=0;
for(var m=Number.MAX_VALUE,y=0;
y<u;
++y)d=e[y],d=g*d.x+j*d.y,d<m&&(m=d,p=y);
e=parseInt(p);
g=parseInt(e+1<u?e+1:0);
u=b[0];
d=c[e];
p=f.R;
u.v.x=f.position.x+(p.col1.x*d.x+p.col2.x*d.y);
u.v.y=f.position.y+(p.col1.y*d.x+p.col2.y*d.y);
u.id.features.referenceEdge=l;
u.id.features.incidentEdge=e;
u.id.features.incidentVertex=0;
u=b[1];
d=c[g];
p=f.R;
u.v.x=f.position.x+(p.col1.x*d.x+p.col2.x*d.y);
u.v.y=f.position.y+(p.col1.y*d.x+p.col2.y*d.y);
u.id.features.referenceEdge=
l;
u.id.features.incidentEdge=g;
u.id.features.incidentVertex=1
};
A.MakeClipPointVector=function(){
var b=new Vector(2);
b[0]=new l;
b[1]=new l;
return b
};
A.CollidePolygons=function(b,c,d,l,f){
var g;
b.m_pointCount=0;
var u=c.m_radius+l.m_radius;
A.s_edgeAO[0]=0;
var p=A.FindMaxSeparation(A.s_edgeAO,c,d,l,f);
g=A.s_edgeAO[0];
if(!(p>u)){
var j;
A.s_edgeBO[0]=0;
var m=A.FindMaxSeparation(A.s_edgeBO,l,f,c,d);
j=A.s_edgeBO[0];
if(!(m>u)){
var y=0,D=0;
m>0.98*p+0.001?(p=l,l=c,c=f,y=j,b.m_type=J.e_faceB,D=1):(p=c,c=d,d=f,
y=g,b.m_type=J.e_faceA,D=0);
g=A.s_incidentEdge;
A.FindIncidentEdge(g,p,c,y,l,d);
j=parseInt(p.m_vertexCount);
f=p.m_vertices;
var p=f[y],K;
K=y+1<j?f[parseInt(y+1)]:f[0];
y=A.s_localTangent;
y.Set(K.x-p.x,K.y-p.y);
y.Normalize();
f=A.s_localNormal;
f.x=y.y;
f.y=-y.x;
l=A.s_planePoint;
l.Set(0.5*(p.x+K.x),0.5*(p.y+K.y));
m=A.s_tangent;
j=c.R;
m.x=j.col1.x*y.x+j.col2.x*y.y;
m.y=j.col1.y*y.x+j.col2.y*y.y;
var v=A.s_tangent2;
v.x=-m.x;
v.y=-m.y;
y=A.s_normal;
y.x=m.y;
y.y=-m.x;
var G=A.s_v11,I=A.s_v12;
G.x=c.position.x+(j.col1.x*
p.x+j.col2.x*p.y);
G.y=c.position.y+(j.col1.y*p.x+j.col2.y*p.y);
I.x=c.position.x+(j.col1.x*K.x+j.col2.x*K.y);
I.y=c.position.y+(j.col1.y*K.x+j.col2.y*K.y);
c=y.x*G.x+y.y*G.y;
j=m.x*I.x+m.y*I.y+u;
K=A.s_clipPoints1;
p=A.s_clipPoints2;
I=A.ClipSegmentToLine(K,g,v,-m.x*G.x-m.y*G.y+u);
if(!(2>I)&&(I=A.ClipSegmentToLine(p,K,m,j),!(2>I))){
b.m_localPlaneNormal.SetV(f);
b.m_localPoint.SetV(l);
for(l=f=0;
l<e.b2_maxManifoldPoints;
++l)g=p[l],y.x*g.v.x+y.y*g.v.y-c<=u&&(m=b.m_points[f],j=d.R,v=g.v.x-d.position.x,G=g.v.y-
d.position.y,m.m_localPoint.x=v*j.col1.x+G*j.col1.y,m.m_localPoint.y=v*j.col2.x+G*j.col2.y,m.m_id.Set(g.id),m.m_id.features.flip=D,++f);
b.m_pointCount=f
}
}
}
};
A.CollideCircles=function(b,c,d,l,e){
b.m_pointCount=0;
var f,g;
f=d.R;
g=c.m_p;
var p=d.position.x+(f.col1.x*g.x+f.col2.x*g.y);
d=d.position.y+(f.col1.y*g.x+f.col2.y*g.y);
f=e.R;
g=l.m_p;
p=e.position.x+(f.col1.x*g.x+f.col2.x*g.y)-p;
e=e.position.y+(f.col1.y*g.x+f.col2.y*g.y)-d;
f=c.m_radius+l.m_radius;
p*p+e*e>f*f||(b.m_type=J.e_circles,b.m_localPoint.SetV(c.m_p),
b.m_localPlaneNormal.SetZero(),b.m_pointCount=1,b.m_points[0].m_localPoint.SetV(l.m_p),b.m_points[0].m_id.key=0)
};
A.CollidePolygonAndCircle=function(b,c,d,l,e){
var f=b.m_pointCount=0,g=0,p,u;
u=e.R;
p=l.m_p;
var j=e.position.y+(u.col1.y*p.x+u.col2.y*p.y),f=e.position.x+(u.col1.x*p.x+u.col2.x*p.y)-d.position.x,g=j-d.position.y;
u=d.R;
d=f*u.col1.x+g*u.col1.y;
u=f*u.col2.x+g*u.col2.y;
var m=0,j=-Number.MAX_VALUE;
e=c.m_radius+l.m_radius;
var y=parseInt(c.m_vertexCount),D=c.m_vertices;
c=c.m_normals;
for(var K=
0;
K<y;
++K){
p=D[K];
f=d-p.x;
g=u-p.y;
p=c[K];
f=p.x*f+p.y*g;
if(f>e)return;
f>j&&(j=f,m=K)
}f=parseInt(m);
g=parseInt(f+1<y?f+1:0);
p=D[f];
D=D[g];
if(j<Number.MIN_VALUE)b.m_pointCount=1,b.m_type=J.e_faceA,b.m_localPlaneNormal.SetV(c[m]),b.m_localPoint.x=0.5*(p.x+D.x),b.m_localPoint.y=0.5*(p.y+D.y);
else if(j=(d-D.x)*(p.x-D.x)+(u-D.y)*(p.y-D.y),0>=(d-p.x)*(D.x-p.x)+(u-p.y)*(D.y-p.y)){
if((d-p.x)*(d-p.x)+(u-p.y)*(u-p.y)>e*e)return;
b.m_pointCount=1;
b.m_type=J.e_faceA;
b.m_localPlaneNormal.x=d-p.x;
b.m_localPlaneNormal.y=
u-p.y;
b.m_localPlaneNormal.Normalize();
b.m_localPoint.SetV(p)
}else if(0>=j){
if((d-D.x)*(d-D.x)+(u-D.y)*(u-D.y)>e*e)return;
b.m_pointCount=1;
b.m_type=J.e_faceA;
b.m_localPlaneNormal.x=d-D.x;
b.m_localPlaneNormal.y=u-D.y;
b.m_localPlaneNormal.Normalize();
b.m_localPoint.SetV(D)
}else{
m=0.5*(p.x+D.x);
p=0.5*(p.y+D.y);
j=(d-m)*c[f].x+(u-p)*c[f].y;
if(j>e)return;
b.m_pointCount=1;
b.m_type=J.e_faceA;
b.m_localPlaneNormal.x=c[f].x;
b.m_localPlaneNormal.y=c[f].y;
b.m_localPlaneNormal.Normalize();
b.m_localPoint.Set(m,
p)
}b.m_points[0].m_localPoint.SetV(l.m_p);
b.m_points[0].m_id.key=0
};
A.TestOverlap=function(b,c){
var d=c.lowerBound,l=b.upperBound,e=d.x-l.x,f=d.y-l.y,d=b.lowerBound,l=c.upperBound,g=d.y-l.y;
return 0<e||0<f||0<d.x-l.x||0<g?!1:!0
};
Box2D.postDefs.push(function(){
Box2D.Collision.b2Collision.s_incidentEdge=A.MakeClipPointVector();
Box2D.Collision.b2Collision.s_clipPoints1=A.MakeClipPointVector();
Box2D.Collision.b2Collision.s_clipPoints2=A.MakeClipPointVector();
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
B.b2ContactID=function(){
this.features=new p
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
C.b2ContactPoint=function(){
this.position=new m;
this.velocity=new m;
this.normal=new m;
this.id=new B
};
E.b2Distance=function(){

};
E.Distance=function(b,c,d){
++E.b2_gjkCalls;
var l=d.proxyA,g=d.proxyB,p=d.transformA,u=d.transformB,j=E.s_simplex;
j.ReadCache(c,l,p,g,u);
var y=j.m_vertices,D=E.s_saveA,K=E.s_saveB,v=0;
j.GetClosestPoint().LengthSquared();
for(var G=0,I,S=0;
20>
S;
){
v=j.m_count;
for(G=0;
G<v;
G++)D[G]=y[G].indexA,K[G]=y[G].indexB;
switch(j.m_count){
case 1:break;
case 2:j.Solve2();
break;
case 3:j.Solve3();
break;
default:e.b2Assert(!1)
}if(3==j.m_count)break;
I=j.GetClosestPoint();
I.LengthSquared();
G=j.GetSearchDirection();
if(G.LengthSquared()<Number.MIN_VALUE*Number.MIN_VALUE)break;
I=y[j.m_count];
I.indexA=l.GetSupport(f.MulTMV(p.R,G.GetNegative()));
I.wA=f.MulX(p,l.GetVertex(I.indexA));
I.indexB=g.GetSupport(f.MulTMV(u.R,G));
I.wB=f.MulX(u,g.GetVertex(I.indexB));
I.w=
f.SubtractVV(I.wB,I.wA);
++S;
++E.b2_gjkIters;
for(var n=!1,G=0;
G<v;
G++)if(I.indexA==D[G]&&I.indexB==K[G]){
n=!0;
break
}if(n)break;
++j.m_count
}E.b2_gjkMaxIters=f.Max(E.b2_gjkMaxIters,S);
j.GetWitnessPoints(b.pointA,b.pointB);
b.distance=f.SubtractVV(b.pointA,b.pointB).Length();
b.iterations=S;
j.WriteCache(c);
d.useRadii&&(c=l.m_radius,g=g.m_radius,b.distance>c+g&&b.distance>Number.MIN_VALUE?(b.distance-=c+g,d=f.SubtractVV(b.pointB,b.pointA),d.Normalize(),b.pointA.x+=c*d.x,b.pointA.y+=c*d.y,b.pointB.x-=g*d.x,
b.pointB.y-=g*d.y):(I=new m,I.x=0.5*(b.pointA.x+b.pointB.x),I.y=0.5*(b.pointA.y+b.pointB.y),b.pointA.x=b.pointB.x=I.x,b.pointA.y=b.pointB.y=I.y,b.distance=0))
};
Box2D.postDefs.push(function(){
Box2D.Collision.b2Distance.s_simplex=new y;
Box2D.Collision.b2Distance.s_saveA=new Vector_a2j_Number(3);
Box2D.Collision.b2Distance.s_saveB=new Vector_a2j_Number(3)
});
F.b2DistanceInput=function(){

};
v.b2DistanceOutput=function(){
this.pointA=new m;
this.pointB=new m
};
H.b2DistanceProxy=function(){

};
H.prototype.Set=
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
H.prototype.GetSupport=function(b){
for(var c=0,d=this.m_vertices[0].x*b.x+this.m_vertices[0].y*b.y,l=1;
l<this.m_count;
++l){
var e=this.m_vertices[l].x*b.x+this.m_vertices[l].y*
b.y;
e>d&&(c=l,d=e)
}return c
};
H.prototype.GetSupportVertex=function(b){
for(var c=0,d=this.m_vertices[0].x*b.x+this.m_vertices[0].y*b.y,l=1;
l<this.m_count;
++l){
var e=this.m_vertices[l].x*b.x+this.m_vertices[l].y*b.y;
e>d&&(c=l,d=e)
}return this.m_vertices[c]
};
H.prototype.GetVertexCount=function(){
return this.m_count
};
H.prototype.GetVertex=function(b){
void 0===b&&(b=0);
e.b2Assert(0<=b&&b<this.m_count);
return this.m_vertices[b]
};
L.b2DynamicTree=function(){

};
L.prototype.b2DynamicTree=function(){
this.m_freeList=
this.m_root=null;
this.m_insertionCount=this.m_path=0
};
L.prototype.CreateProxy=function(b,c){
var d=this.AllocateNode(),l=e.b2_aabbExtension,f=e.b2_aabbExtension;
d.aabb.lowerBound.x=b.lowerBound.x-l;
d.aabb.lowerBound.y=b.lowerBound.y-f;
d.aabb.upperBound.x=b.upperBound.x+l;
d.aabb.upperBound.y=b.upperBound.y+f;
d.userData=c;
this.InsertLeaf(d);
return d
};
L.prototype.DestroyProxy=function(b){
this.RemoveLeaf(b);
this.FreeNode(b)
};
L.prototype.MoveProxy=function(b,c,d){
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
L.prototype.Rebalance=function(b){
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
L.prototype.GetFatAABB=function(b){
return b.aabb
};
L.prototype.GetUserData=function(b){
return b.userData
};
L.prototype.Query=function(b,c){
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
L.prototype.RayCast=function(b,c){
if(null!=this.m_root){
var d=c.p1,l=c.p2,e=f.SubtractVV(d,l);
e.Normalize();
var e=f.CrossFV(1,e),p=f.AbsV(e),u=c.maxFraction,
j=new g,m=0,y=0,m=d.x+u*(l.x-d.x),y=d.y+u*(l.y-d.y);
j.lowerBound.x=Math.min(d.x,m);
j.lowerBound.y=Math.min(d.y,y);
j.upperBound.x=Math.max(d.x,m);
j.upperBound.y=Math.max(d.y,y);
var D=new Vector,K=0;
for(D[K++]=this.m_root;
0<K;
)if(u=D[--K],!1!=u.aabb.TestOverlap(j)&&(m=u.aabb.GetCenter(),y=u.aabb.GetExtents(),!(0<Math.abs(e.x*(d.x-m.x)+e.y*(d.y-m.y))-p.x*y.x-p.y*y.y)))if(u.IsLeaf()){
m=new Q;
m.p1=c.p1;
m.p2=c.p2;
m.maxFraction=c.maxFraction;
u=b(m,u);
if(0==u)break;
0<u&&(m=d.x+u*(l.x-d.x),y=d.y+u*(l.y-d.y),
j.lowerBound.x=Math.min(d.x,m),j.lowerBound.y=Math.min(d.y,y),j.upperBound.x=Math.max(d.x,m),j.upperBound.y=Math.max(d.y,y))
}else D[K++]=u.child1,D[K++]=u.child2
}
};
L.prototype.AllocateNode=function(){
if(this.m_freeList){
var b=this.m_freeList;
this.m_freeList=b.parent;
b.parent=null;
b.child1=null;
b.child2=null;
return b
}return new O
};
L.prototype.FreeNode=function(b){
b.parent=this.m_freeList;
this.m_freeList=b
};
L.prototype.InsertLeaf=function(b){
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
L.prototype.RemoveLeaf=function(b){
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
M.b2DynamicTreeBroadPhase=function(){
this.m_tree=new L;
this.m_moveBuffer=new Vector;
this.m_pairBuffer=new Vector;
this.m_pairCount=0
};
M.prototype.CreateProxy=function(b,c){
var d=this.m_tree.CreateProxy(b,c);
++this.m_proxyCount;
this.BufferMove(d);
return d
};
M.prototype.DestroyProxy=function(b){
this.UnBufferMove(b);
--this.m_proxyCount;
this.m_tree.DestroyProxy(b)
};
M.prototype.MoveProxy=function(b,c,d){
this.m_tree.MoveProxy(b,c,d)&&this.BufferMove(b)
};

M.prototype.TestOverlap=function(b,c){
var d=this.m_tree.GetFatAABB(b),l=this.m_tree.GetFatAABB(c);
return d.TestOverlap(l)
};
M.prototype.GetUserData=function(b){
return this.m_tree.GetUserData(b)
};
M.prototype.GetFatAABB=function(b){
return this.m_tree.GetFatAABB(b)
};
M.prototype.GetProxyCount=function(){
return this.m_proxyCount
};
M.prototype.UpdatePairs=function(b){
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
M.prototype.Query=function(b,c){
this.m_tree.Query(b,c)
};
M.prototype.RayCast=
function(b,c){
this.m_tree.RayCast(b,c)
};
M.prototype.Validate=function(){

};
M.prototype.Rebalance=function(b){
void 0===b&&(b=0);
this.m_tree.Rebalance(b)
};
M.prototype.BufferMove=function(b){
this.m_moveBuffer[this.m_moveBuffer.length]=b
};
M.prototype.UnBufferMove=function(b){
this.m_moveBuffer.splice(parseInt(this.m_moveBuffer.indexOf(b)),1)
};
M.prototype.ComparePairs=function(){
return 0
};
M.__implements={

};
M.__implements[K]=!0;
O.b2DynamicTreeNode=function(){
this.aabb=new g
};
O.prototype.IsLeaf=function(){
return null==
this.child1
};
R.b2DynamicTreePair=function(){

};
J.b2Manifold=function(){
this.m_pointCount=0
};
J.prototype.b2Manifold=function(){
this.m_points=new Vector(e.b2_maxManifoldPoints);
for(var b=0;
b<e.b2_maxManifoldPoints;
b++)this.m_points[b]=new ga;
this.m_localPlaneNormal=new m;
this.m_localPoint=new m
};
J.prototype.Reset=function(){
for(var b=0;
b<e.b2_maxManifoldPoints;
b++)(this.m_points[b]instanceof ga?this.m_points[b]:null).Reset();
this.m_localPlaneNormal.SetZero();
this.m_localPoint.SetZero();
this.m_pointCount=
this.m_type=0
};
J.prototype.Set=function(b){
this.m_pointCount=b.m_pointCount;
for(var c=0;
c<e.b2_maxManifoldPoints;
c++)(this.m_points[c]instanceof ga?this.m_points[c]:null).Set(b.m_points[c]);
this.m_localPlaneNormal.SetV(b.m_localPlaneNormal);
this.m_localPoint.SetV(b.m_localPoint);
this.m_type=b.m_type
};
J.prototype.Copy=function(){
var b=new J;
b.Set(this);
return b
};
Box2D.postDefs.push(function(){
Box2D.Collision.b2Manifold.e_circles=1;
Box2D.Collision.b2Manifold.e_faceA=2;
Box2D.Collision.b2Manifold.e_faceB=
4
});
ga.b2ManifoldPoint=function(){
this.m_localPoint=new m;
this.m_id=new B
};
ga.prototype.b2ManifoldPoint=function(){
this.Reset()
};
ga.prototype.Reset=function(){
this.m_localPoint.SetZero();
this.m_tangentImpulse=this.m_normalImpulse=0;
this.m_id.key=0
};
ga.prototype.Set=function(b){
this.m_localPoint.SetV(b.m_localPoint);
this.m_normalImpulse=b.m_normalImpulse;
this.m_tangentImpulse=b.m_tangentImpulse;
this.m_id.Set(b.m_id)
};
P.b2Point=function(){
this.p=new m
};
P.prototype.Support=function(){
return this.p
};

P.prototype.GetFirstVertex=function(){
return this.p
};
Q.b2RayCastInput=function(){
this.p1=new m;
this.p2=new m
};
Q.prototype.b2RayCastInput=function(b,c,d){
void 0===b&&(b=null);
void 0===c&&(c=null);
void 0===d&&(d=1);
b&&this.p1.SetV(b);
c&&this.p2.SetV(c);
this.maxFraction=d
};
ba.b2RayCastOutput=function(){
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
var p=-(this.p2.x-
this.p1.x),u=100*Number.MIN_VALUE,j=-(f*d+g*p);
if(j>u){
var m=e.x-this.p1.x,y=e.y-this.p1.y,e=m*d+y*p;
if(0<=e&&e<=l*j&&(l=-f*y+g*m,-u*j<=l&&l<=j*(1+u)))return e/=j,l=Math.sqrt(d*d+p*p),b[0]=e,c.Set(d/l,p/l),!0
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
u.b2SeparationFunction=function(){
this.m_localPoint=
new m;
this.m_axis=new m
};
u.prototype.Initialize=function(b,c,d,l,g){
this.m_proxyA=c;
this.m_proxyB=l;
var p=parseInt(b.count);
e.b2Assert(0<p&&3>p);
var j,y,D,K,G=0,I=0;
1==p?(this.m_type=u.e_points,j=this.m_proxyA.GetVertex(b.indexA[0]),y=this.m_proxyB.GetVertex(b.indexB[0]),p=j,b=d.R,c=d.position.x+(b.col1.x*p.x+b.col2.x*p.y),l=d.position.y+(b.col1.y*p.x+b.col2.y*p.y),p=y,b=g.R,D=g.position.x+(b.col1.x*p.x+b.col2.x*p.y),K=g.position.y+(b.col1.y*p.x+b.col2.y*p.y),this.m_axis.x=D-c,this.m_axis.y=K-l,this.m_axis.Normalize()):
(b.indexB[0]==b.indexB[1]?(this.m_type=u.e_faceA,c=this.m_proxyA.GetVertex(b.indexA[0]),l=this.m_proxyA.GetVertex(b.indexA[1]),y=this.m_proxyB.GetVertex(b.indexB[0]),this.m_localPoint.x=0.5*(c.x+l.x),this.m_localPoint.y=0.5*(c.y+l.y),this.m_axis=f.CrossVF(f.SubtractVV(l,c),1),this.m_axis.Normalize(),p=this.m_axis,b=d.R,G=b.col1.x*p.x+b.col2.x*p.y,I=b.col1.y*p.x+b.col2.y*p.y,p=this.m_localPoint,b=d.R,c=d.position.x+(b.col1.x*p.x+b.col2.x*p.y),l=d.position.y+(b.col1.y*p.x+b.col2.y*p.y),p=y,b=g.R,D=
g.position.x+(b.col1.x*p.x+b.col2.x*p.y),K=g.position.y+(b.col1.y*p.x+b.col2.y*p.y),G=(D-c)*G+(K-l)*I):b.indexA[0]==b.indexA[0]?(this.m_type=u.e_faceB,D=this.m_proxyB.GetVertex(b.indexB[0]),K=this.m_proxyB.GetVertex(b.indexB[1]),j=this.m_proxyA.GetVertex(b.indexA[0]),this.m_localPoint.x=0.5*(D.x+K.x),this.m_localPoint.y=0.5*(D.y+K.y),this.m_axis=f.CrossVF(f.SubtractVV(K,D),1),this.m_axis.Normalize(),p=this.m_axis,b=g.R,G=b.col1.x*p.x+b.col2.x*p.y,I=b.col1.y*p.x+b.col2.y*p.y,p=this.m_localPoint,b=
g.R,D=g.position.x+(b.col1.x*p.x+b.col2.x*p.y),K=g.position.y+(b.col1.y*p.x+b.col2.y*p.y),p=j,b=d.R,c=d.position.x+(b.col1.x*p.x+b.col2.x*p.y),l=d.position.y+(b.col1.y*p.x+b.col2.y*p.y),G=(c-D)*G+(l-K)*I):(c=this.m_proxyA.GetVertex(b.indexA[0]),l=this.m_proxyA.GetVertex(b.indexA[1]),D=this.m_proxyB.GetVertex(b.indexB[0]),K=this.m_proxyB.GetVertex(b.indexB[1]),f.MulX(d,j),j=f.MulMV(d.R,f.SubtractVV(l,c)),f.MulX(g,y),G=f.MulMV(g.R,f.SubtractVV(K,D)),g=j.x*j.x+j.y*j.y,y=G.x*G.x+G.y*G.y,b=f.SubtractVV(G,
j),d=j.x*b.x+j.y*b.y,b=G.x*b.x+G.y*b.y,j=j.x*G.x+j.y*G.y,I=g*y-j*j,G=0,0!=I&&(G=f.Clamp((j*b-d*y)/I,0,1)),0>(j*G+b)/y&&(G=f.Clamp((j-d)/g,0,1)),j=new m,j.x=c.x+G*(l.x-c.x),j.y=c.y+G*(l.y-c.y),y=new m,y.x=D.x+G*(K.x-D.x),y.y=D.y+G*(K.y-D.y),0==G||1==G?(this.m_type=u.e_faceB,this.m_axis=f.CrossVF(f.SubtractVV(K,D),1),this.m_axis.Normalize(),this.m_localPoint=y):(this.m_type=u.e_faceA,this.m_axis=f.CrossVF(f.SubtractVV(l,c),1),this.m_localPoint=j)),0>G&&this.m_axis.NegativeSelf())
};
u.prototype.Evaluate=
function(b,c){
var d,l,g=0;
switch(this.m_type){
case u.e_points:return d=f.MulTMV(b.R,this.m_axis),l=f.MulTMV(c.R,this.m_axis.GetNegative()),d=this.m_proxyA.GetSupportVertex(d),l=this.m_proxyB.GetSupportVertex(l),d=f.MulX(b,d),l=f.MulX(c,l),(l.x-d.x)*this.m_axis.x+(l.y-d.y)*this.m_axis.y;
case u.e_faceA:return g=f.MulMV(b.R,this.m_axis),d=f.MulX(b,this.m_localPoint),l=f.MulTMV(c.R,g.GetNegative()),l=this.m_proxyB.GetSupportVertex(l),l=f.MulX(c,l),(l.x-d.x)*g.x+(l.y-d.y)*g.y;
case u.e_faceB:return g=f.MulMV(c.R,
this.m_axis),l=f.MulX(c,this.m_localPoint),d=f.MulTMV(b.R,g.GetNegative()),d=this.m_proxyA.GetSupportVertex(d),d=f.MulX(b,d),(d.x-l.x)*g.x+(d.y-l.y)*g.y;
default:return e.b2Assert(!1),0
}
};
Box2D.postDefs.push(function(){
Box2D.Collision.b2SeparationFunction.e_points=1;
Box2D.Collision.b2SeparationFunction.e_faceA=2;
Box2D.Collision.b2SeparationFunction.e_faceB=4
});
y.b2Simplex=function(){
this.m_v1=new D;
this.m_v2=new D;
this.m_v3=new D;
this.m_vertices=new Vector(3)
};
y.prototype.b2Simplex=function(){
this.m_vertices[0]=
this.m_v1;
this.m_vertices[1]=this.m_v2;
this.m_vertices[2]=this.m_v3
};
y.prototype.ReadCache=function(b,c,d,l,g){
e.b2Assert(0<=b.count&&3>=b.count);
var p,j;
this.m_count=b.count;
for(var u=this.m_vertices,m=0;
m<this.m_count;
m++){
var y=u[m];
y.indexA=b.indexA[m];
y.indexB=b.indexB[m];
p=c.GetVertex(y.indexA);
j=l.GetVertex(y.indexB);
y.wA=f.MulX(d,p);
y.wB=f.MulX(g,j);
y.w=f.SubtractVV(y.wB,y.wA);
y.a=0
}if(1<this.m_count&&(b=b.metric,p=this.GetMetric(),p<0.5*b||2*b<p||p<Number.MIN_VALUE))this.m_count=0;
0==this.m_count&&
(y=u[0],y.indexA=0,y.indexB=0,p=c.GetVertex(0),j=l.GetVertex(0),y.wA=f.MulX(d,p),y.wB=f.MulX(g,j),y.w=f.SubtractVV(y.wB,y.wA),this.m_count=1)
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
default:return e.b2Assert(!1),new m
}
};
y.prototype.GetClosestPoint=function(){
switch(this.m_count){
case 0:return e.b2Assert(!1),new m;
case 1:return this.m_v1.w;
case 2:return new m(this.m_v1.a*this.m_v1.w.x+this.m_v2.a*this.m_v2.w.x,this.m_v1.a*this.m_v1.w.y+this.m_v2.a*this.m_v2.w.y);
default:return e.b2Assert(!1),new m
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
var b=this.m_v1.w,c=this.m_v2.w,d=this.m_v3.w,l=f.SubtractVV(c,b),e=f.Dot(b,l),g=f.Dot(c,l),e=-e,p=f.SubtractVV(d,b),j=f.Dot(b,p),u=f.Dot(d,p),j=-j,m=f.SubtractVV(d,c),y=f.Dot(c,m),m=f.Dot(d,m),y=-y,p=f.CrossVV(l,p),l=p*f.CrossVV(c,d),d=p*f.CrossVV(d,b),b=p*f.CrossVV(b,c);
0>=e&&0>=j?this.m_count=this.m_v1.a=1:0<g&&0<e&&0>=b?(u=1/(g+e),this.m_v1.a=g*u,this.m_v2.a=e*u,this.m_count=2):0<u&&0<j&&0>=d?(g=1/(u+j),
this.m_v1.a=u*g,this.m_v3.a=j*g,this.m_count=2,this.m_v2.Set(this.m_v3)):0>=g&&0>=y?(this.m_count=this.m_v2.a=1,this.m_v1.Set(this.m_v2)):0>=u&&0>=m?(this.m_count=this.m_v3.a=1,this.m_v1.Set(this.m_v3)):0<m&&0<y&&0>=l?(g=1/(m+y),this.m_v2.a=m*g,this.m_v3.a=y*g,this.m_count=2,this.m_v1.Set(this.m_v3)):(g=1/(l+d+b),this.m_v1.a=l*g,this.m_v2.a=d*g,this.m_v3.a=b*g,this.m_count=3)
};
G.b2SimplexCache=function(){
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
I.b2TimeOfImpact=function(){

};
I.TimeOfImpact=function(b){
++I.b2_toiCalls;
var c=b.proxyA,d=b.proxyB,l=b.sweepA,g=b.sweepB;
e.b2Assert(l.t0==g.t0);
e.b2Assert(1-l.t0>Number.MIN_VALUE);
var p=c.m_radius+d.m_radius;
b=b.tolerance;
var j=0,u=0,m=0;
I.s_cache.count=0;
for(I.s_distanceInput.useRadii=!1;
){
l.GetTransform(I.s_xfA,j);
g.GetTransform(I.s_xfB,j);
I.s_distanceInput.proxyA=
c;
I.s_distanceInput.proxyB=d;
I.s_distanceInput.transformA=I.s_xfA;
I.s_distanceInput.transformB=I.s_xfB;
E.Distance(I.s_distanceOutput,I.s_cache,I.s_distanceInput);
if(0>=I.s_distanceOutput.distance){
j=1;
break
}I.s_fcn.Initialize(I.s_cache,c,I.s_xfA,d,I.s_xfB);
var y=I.s_fcn.Evaluate(I.s_xfA,I.s_xfB);
if(0>=y){
j=1;
break
}0==u&&(m=y>p?f.Max(p-b,0.75*p):f.Max(y-b,0.02*p));
if(y-m<0.5*b){
if(0==u){
j=1;
break
}break
}var D=j,K=j,G=1;
l.GetTransform(I.s_xfA,G);
g.GetTransform(I.s_xfB,G);
var v=I.s_fcn.Evaluate(I.s_xfA,
I.s_xfB);
if(v>=m){
j=1;
break
}for(var S=0;
){
var n=0,n=S&1?K+(m-y)*(G-K)/(v-y):0.5*(K+G);
l.GetTransform(I.s_xfA,n);
g.GetTransform(I.s_xfB,n);
var aa=I.s_fcn.Evaluate(I.s_xfA,I.s_xfB);
if(f.Abs(aa-m)<0.025*b){
D=n;
break
}aa>m?(K=n,y=aa):(G=n,v=aa);
++S;
++I.b2_toiRootIters;
if(50==S)break
}I.b2_toiMaxRootIters=f.Max(I.b2_toiMaxRootIters,S);
if(D<(1+100*Number.MIN_VALUE)*j)break;
j=D;
u++;
++I.b2_toiIters;
if(1E3==u)break
}I.b2_toiMaxIters=f.Max(I.b2_toiMaxIters,u);
return j
};
Box2D.postDefs.push(function(){
Box2D.Collision.b2TimeOfImpact.b2_toiCalls=
0;
Box2D.Collision.b2TimeOfImpact.b2_toiIters=0;
Box2D.Collision.b2TimeOfImpact.b2_toiMaxIters=0;
Box2D.Collision.b2TimeOfImpact.b2_toiRootIters=0;
Box2D.Collision.b2TimeOfImpact.b2_toiMaxRootIters=0;
Box2D.Collision.b2TimeOfImpact.s_cache=new G;
Box2D.Collision.b2TimeOfImpact.s_distanceInput=new F;
Box2D.Collision.b2TimeOfImpact.s_xfA=new n;
Box2D.Collision.b2TimeOfImpact.s_xfB=new n;
Box2D.Collision.b2TimeOfImpact.s_fcn=new u;
Box2D.Collision.b2TimeOfImpact.s_distanceOutput=new v
});
aa.b2TOIInput=function(){
this.proxyA=
new H;
this.proxyB=new H;
this.sweepA=new j;
this.sweepB=new j
};
S.b2WorldManifold=function(){
this.m_normal=new m
};
S.prototype.b2WorldManifold=function(){
this.m_points=new Vector(e.b2_maxManifoldPoints);
for(var b=0;
b<e.b2_maxManifoldPoints;
b++)this.m_points[b]=new m
};
S.prototype.Initialize=function(b,c,d,l,e){
void 0===d&&(d=0);
void 0===e&&(e=0);
if(0!=b.m_pointCount){
var g=0,f,p,j=0,u=0,m=0,y=0,D=0;
switch(b.m_type){
case J.e_circles:p=c.R;
f=b.m_localPoint;
g=c.position.x+p.col1.x*f.x+p.col2.x*f.y;
c=c.position.y+
p.col1.y*f.x+p.col2.y*f.y;
p=l.R;
f=b.m_points[0].m_localPoint;
b=l.position.x+p.col1.x*f.x+p.col2.x*f.y;
l=l.position.y+p.col1.y*f.x+p.col2.y*f.y;
f=b-g;
p=l-c;
j=f*f+p*p;
j>Number.MIN_VALUE*Number.MIN_VALUE?(j=Math.sqrt(j),this.m_normal.x=f/j,this.m_normal.y=p/j):(this.m_normal.x=1,this.m_normal.y=0);
f=c+d*this.m_normal.y;
l-=e*this.m_normal.y;
this.m_points[0].x=0.5*(g+d*this.m_normal.x+(b-e*this.m_normal.x));
this.m_points[0].y=0.5*(f+l);
break;
case J.e_faceA:p=c.R;
f=b.m_localPlaneNormal;
j=p.col1.x*f.x+p.col2.x*
f.y;
u=p.col1.y*f.x+p.col2.y*f.y;
p=c.R;
f=b.m_localPoint;
m=c.position.x+p.col1.x*f.x+p.col2.x*f.y;
y=c.position.y+p.col1.y*f.x+p.col2.y*f.y;
this.m_normal.x=j;
this.m_normal.y=u;
for(g=0;
g<b.m_pointCount;
g++)p=l.R,f=b.m_points[g].m_localPoint,D=l.position.x+p.col1.x*f.x+p.col2.x*f.y,f=l.position.y+p.col1.y*f.x+p.col2.y*f.y,this.m_points[g].x=D+0.5*(d-(D-m)*j-(f-y)*u-e)*j,this.m_points[g].y=f+0.5*(d-(D-m)*j-(f-y)*u-e)*u;
break;
case J.e_faceB:p=l.R;
f=b.m_localPlaneNormal;
j=p.col1.x*f.x+p.col2.x*f.y;
u=p.col1.y*
f.x+p.col2.y*f.y;
p=l.R;
f=b.m_localPoint;
m=l.position.x+p.col1.x*f.x+p.col2.x*f.y;
y=l.position.y+p.col1.y*f.x+p.col2.y*f.y;
this.m_normal.x=-j;
this.m_normal.y=-u;
for(g=0;
g<b.m_pointCount;
g++)p=c.R,f=b.m_points[g].m_localPoint,D=c.position.x+p.col1.x*f.x+p.col2.x*f.y,f=c.position.y+p.col1.y*f.x+p.col2.y*f.y,this.m_points[g].x=D+0.5*(e-(D-m)*j-(f-y)*u-d)*j,this.m_points[g].y=f+0.5*(e-(D-m)*j-(f-y)*u-d)*u
}
}
};
l.ClipVertex=function(){
this.v=new m;
this.id=new B
};
l.prototype.Set=function(b){
this.v.SetV(b.v);

this.id.Set(b.id)
};
p.Features=function(){

};
Object.defineProperty(p.prototype,"referenceEdge",{
enumerable:!1,configurable:!0,get:function(){
return this._referenceEdge
}
});
Object.defineProperty(p.prototype,"referenceEdge",{
enumerable:!1,configurable:!0,set:function(b){
void 0===b&&(b=0);
this._referenceEdge=b;
this._m_id._key=this._m_id._key&4294967040|this._referenceEdge&255
}
});
Object.defineProperty(p.prototype,"incidentEdge",{
enumerable:!1,configurable:!0,get:function(){
return this._incidentEdge
}
});
Object.defineProperty(p.prototype,
"incidentEdge",{
enumerable:!1,configurable:!0,set:function(b){
void 0===b&&(b=0);
this._incidentEdge=b;
this._m_id._key=this._m_id._key&4294902015|this._incidentEdge<<8&65280
}
});
Object.defineProperty(p.prototype,"incidentVertex",{
enumerable:!1,configurable:!0,get:function(){
return this._incidentVertex
}
});
Object.defineProperty(p.prototype,"incidentVertex",{
enumerable:!1,configurable:!0,set:function(b){
void 0===b&&(b=0);
this._incidentVertex=b;
this._m_id._key=this._m_id._key&4278255615|this._incidentVertex<<
16&16711680
}
});
Object.defineProperty(p.prototype,"flip",{
enumerable:!1,configurable:!0,get:function(){
return this._flip
}
});
Object.defineProperty(p.prototype,"flip",{
enumerable:!1,configurable:!0,set:function(b){
void 0===b&&(b=0);
this._flip=b;
this._m_id._key=this._m_id._key&16777215|this._flip<<24&4278190080
}
})
})();

(function(){
var b=Box2D.Common.b2Settings,c=Box2D.Collision.Shapes.b2CircleShape,d=Box2D.Collision.Shapes.b2EdgeChainDef,e=Box2D.Collision.Shapes.b2EdgeShape,f=Box2D.Collision.Shapes.b2MassData,j=Box2D.Collision.Shapes.b2PolygonShape,n=Box2D.Collision.Shapes.b2Shape,m=Box2D.Common.Math.b2Mat22,g=Box2D.Common.Math.b2Math,s=Box2D.Common.Math.b2Transform,z=Box2D.Common.Math.b2Vec2,A=Box2D.Collision.b2Distance,B=Box2D.Collision.b2DistanceInput,C=Box2D.Collision.b2DistanceOutput,E=Box2D.Collision.b2DistanceProxy,
F=Box2D.Collision.b2SimplexCache;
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
var s=-(f*n+g*d);
if(s>e){
var j=c.p1.x-j,A=c.p1.y-m,m=j*n+A*d;
if(0<=m&&m<=c.maxFraction*s&&(c=-f*A+g*j,-e*s<=c&&c<=s*(1+e)))return b.fraction=m/s,c=Math.sqrt(n*n+d*d),b.normal.x=n/c,b.normal.y=d/c,!0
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
b=new s;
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
var s=g*m.col1.x+j*m.col1.y,A=g*m.col2.x+j*m.col2.y,g=c.p2.x-d.position.x,j=c.p2.y-d.position.y;
m=d.R;
c=g*m.col1.x+j*m.col1.y-s;
m=g*m.col2.x+j*m.col2.y-A;
for(var B=-1,u=0;
u<this.m_vertexCount;
++u){
n=this.m_vertices[u];
g=n.x-s;
j=n.y-A;
n=this.m_normals[u];
g=n.x*g+n.y*j;
j=n.x*c+n.y*m;
if(0==j){
if(0>g)return!1
}else 0>j&&g<e*j?(e=g/j,B=u):0<j&&g<f*j&&(f=g/j);
if(f<e-Number.MIN_VALUE)return!1
}return 0<=
B?(b.fraction=e,m=d.R,n=this.m_normals[B],b.normal.x=m.col1.x*n.x+m.col2.x*n.y,b.normal.y=m.col1.y*n.x+m.col2.y*n.y,!0):!1
};
j.prototype.ComputeAABB=function(b,c){
for(var d=c.R,e=this.m_vertices[0],f=c.position.x+(d.col1.x*e.x+d.col2.x*e.y),g=c.position.y+(d.col1.y*e.x+d.col2.y*e.y),j=f,m=g,n=1;
n<this.m_vertexCount;
++n)var e=this.m_vertices[n],s=c.position.x+(d.col1.x*e.x+d.col2.x*e.y),e=c.position.y+(d.col1.y*e.x+d.col2.y*e.y),f=f<s?f:s,g=g<e?g:e,j=j>s?j:s,m=m>e?m:e;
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
++m)var n=this.m_vertices[m],s=m+1<this.m_vertexCount?this.m_vertices[parseInt(m+1)]:this.m_vertices[0],A=n.x-0,B=n.y-0,u=s.x-0,y=s.y-
0,G=A*y-B*u,D=0.5*G,f=f+D,d=d+D*j*(0+n.x+s.x),e=e+D*j*(0+n.y+s.y),n=A,g=g+G*(j*(0.25*(n*n+u*n+u*u)+(0*n+0*u))+0+(j*(0.25*(B*B+y*B+y*y)+(0*B+0*y))+0));
b.mass=c*f;
b.center.Set(d*(1/f),e*(1/f));
b.I=c*g
}
};
j.prototype.ComputeSubmergedArea=function(b,c,d,e){
void 0===c&&(c=0);
var j=g.MulTMV(d.R,b),m=c-g.Dot(b,d.position),n=new Vector_a2j_Number,s=0,A=-1;
c=-1;
var B=!1;
for(b=b=0;
b<this.m_vertexCount;
++b){
n[b]=g.Dot(j,this.m_vertices[b])-m;
var C=n[b]<-Number.MIN_VALUE;
0<b&&(C?B||(A=b-1,s++):B&&(c=b-1,s++));

B=C
}switch(s){
case 0:return B?(b=new f,this.ComputeMass(b,1),e.SetV(g.MulX(d,b.center)),b.mass):0;
case 1:-1==A?A=this.m_vertexCount-1:c=this.m_vertexCount-1
}b=parseInt((A+1)%this.m_vertexCount);
j=parseInt((c+1)%this.m_vertexCount);
m=(0-n[A])/(n[b]-n[A]);
n=(0-n[c])/(n[j]-n[c]);
A=new z(this.m_vertices[A].x*(1-m)+this.m_vertices[b].x*m,this.m_vertices[A].y*(1-m)+this.m_vertices[b].y*m);
c=new z(this.m_vertices[c].x*(1-n)+this.m_vertices[j].x*n,this.m_vertices[c].y*(1-n)+this.m_vertices[j].y*n);
n=0;
m=
new z;
for(s=this.m_vertices[b];
b!=j;
)b=(b+1)%this.m_vertexCount,B=b==j?c:this.m_vertices[b],C=0.5*((s.x-A.x)*(B.y-A.y)-(s.y-A.y)*(B.x-A.x)),n+=C,m.x+=C*(A.x+s.x+B.x)/3,m.y+=C*(A.y+s.y+B.y)/3,s=B;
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
for(var g=f[parseInt(e-1)],j=f[e].x-g.x,m=f[e].y-g.y,n=Math.sqrt(j*j+m*m),j=j/n,m=m/n,s=-m,A=j,B=n=Number.MAX_VALUE,u=-Number.MAX_VALUE,y=-Number.MAX_VALUE,G=0;
G<d;
++G){
var D=f[G].x-g.x,I=f[G].y-g.y,aa=j*D+m*I,D=s*D+A*I;
aa<n&&(n=aa);
D<B&&(B=D);
aa>u&&(u=aa);
D>y&&(y=D)
}G=(u-n)*(y-B);
G<0.95*c&&(c=G,b.R.col1.x=j,b.R.col1.y=m,b.R.col2.x=s,b.R.col2.y=A,j=0.5*(n+u),m=0.5*(B+y),s=b.R,b.center.x=g.x+(s.col1.x*
j+s.col2.x*m),b.center.y=g.y+(s.col1.y*j+s.col2.y*m),b.extents.x=0.5*(u-n),b.extents.y=0.5*(y-B))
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
var f=new B;
f.proxyA=new E;
f.proxyA.Set(b);
f.proxyB=new E;
f.proxyB.Set(d);
f.transformA=c;
f.transformB=e;
f.useRadii=!0;
b=new F;
b.count=0;
c=new C;
A.Distance(c,b,f);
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
var e=this.col1.x,f=this.col2.x,j=this.col1.y,n=this.col2.y,E=e*n-f*j;
0!=E&&(E=1/E);

b.x=E*(n*c-f*d);
b.y=E*(e*d-j*c);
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
var e=this.col1.x,f=this.col2.x,j=this.col1.y,n=this.col2.y,E=e*n-f*j;
0!=E&&(E=1/E);
b.x=E*(n*c-f*d);
b.y=E*(e*d-j*c);
return b
};
c.prototype.Solve33=function(b,c,d,e){
void 0===c&&(c=0);
void 0===d&&(d=0);
void 0===e&&(e=0);
var f=this.col1.x,
j=this.col1.y,n=this.col1.z,E=this.col2.x,F=this.col2.y,v=this.col2.z,H=this.col3.x,L=this.col3.y,M=this.col3.z,O=f*(F*M-v*L)+j*(v*H-E*M)+n*(E*L-F*H);
0!=O&&(O=1/O);
b.x=O*(c*(F*M-v*L)+d*(v*H-E*M)+e*(E*L-F*H));
b.y=O*(f*(d*M-e*L)+j*(e*H-c*M)+n*(c*L-d*H));
b.z=O*(f*(F*e-v*d)+j*(v*c-E*e)+n*(E*d-F*c));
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
var b=Box2D.Common.Math.b2Math,c=Box2D.Common.Math.b2Sweep,d=Box2D.Common.Math.b2Transform,e=Box2D.Common.Math.b2Vec2,f=Box2D.Common.b2Color,j=Box2D.Common.b2Settings,n=Box2D.Collision.b2AABB,m=Box2D.Collision.b2ContactPoint,g=Box2D.Collision.b2DynamicTreeBroadPhase,s=Box2D.Collision.b2RayCastInput,z=Box2D.Collision.b2RayCastOutput,A=Box2D.Collision.Shapes.b2CircleShape,B=Box2D.Collision.Shapes.b2EdgeShape,C=Box2D.Collision.Shapes.b2MassData,E=Box2D.Collision.Shapes.b2PolygonShape,F=Box2D.Collision.Shapes.b2Shape,
v=Box2D.Dynamics.b2Body,H=Box2D.Dynamics.b2BodyDef,L=Box2D.Dynamics.b2ContactFilter,M=Box2D.Dynamics.b2ContactImpulse,O=Box2D.Dynamics.b2ContactListener,R=Box2D.Dynamics.b2ContactManager,J=Box2D.Dynamics.b2DebugDraw,ga=Box2D.Dynamics.b2DestructionListener,P=Box2D.Dynamics.b2FilterData,Q=Box2D.Dynamics.b2Fixture,ba=Box2D.Dynamics.b2FixtureDef,V=Box2D.Dynamics.b2Island,u=Box2D.Dynamics.b2TimeStep,y=Box2D.Dynamics.b2World,G=Box2D.Dynamics.Contacts.b2Contact,D=Box2D.Dynamics.Contacts.b2ContactFactory,
I=Box2D.Dynamics.Contacts.b2ContactSolver,aa=Box2D.Dynamics.Joints.b2Joint,S=Box2D.Dynamics.Joints.b2PulleyJoint;
v.b2Body=function(){
this.m_xf=new d;
this.m_sweep=new c;
this.m_linearVelocity=new e;
this.m_force=new e
};
v.prototype.connectEdges=function(c,d,e){
void 0===e&&(e=0);
var f=Math.atan2(d.GetDirectionVector().y,d.GetDirectionVector().x);
e=b.MulFV(Math.tan(0.5*(f-e)),d.GetDirectionVector());
e=b.SubtractVV(e,d.GetNormalVector());
e=b.MulFV(j.b2_toiSlop,e);
e=b.AddVV(e,d.GetVertex1());
var g=b.AddVV(c.GetDirectionVector(),
d.GetDirectionVector());
g.Normalize();
var u=0<b.Dot(c.GetDirectionVector(),d.GetNormalVector());
c.SetNextEdge(d,e,g,u);
d.SetPrevEdge(c,e,g,u);
return f
};
v.prototype.CreateFixture=function(b){
if(!0==this.m_world.IsLocked())return null;
var c=new Q;
c.Create(this,this.m_xf,b);
this.m_flags&v.e_activeFlag&&c.CreateProxy(this.m_world.m_contactManager.m_broadPhase,this.m_xf);
c.m_next=this.m_fixtureList;
this.m_fixtureList=c;
++this.m_fixtureCount;
c.m_body=this;
0<c.m_density&&this.ResetMassData();
this.m_world.m_flags|=
y.e_newFixture;
return c
};
v.prototype.CreateFixture2=function(b,c){
void 0===c&&(c=0);
var d=new ba;
d.shape=b;
d.density=c;
return this.CreateFixture(d)
};
v.prototype.DestroyFixture=function(b){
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
v.e_activeFlag&&b.DestroyProxy(this.m_world.m_contactManager.m_broadPhase);
b.Destroy();
b.m_body=null;
b.m_next=null;
--this.m_fixtureCount;
this.ResetMassData()
}
};
v.prototype.SetPositionAndAngle=function(b,c){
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
v.prototype.SetTransform=function(b){
this.SetPositionAndAngle(b.position,b.GetAngle())
};
v.prototype.GetTransform=function(){
return this.m_xf
};
v.prototype.GetPosition=function(){
return this.m_xf.position
};
v.prototype.SetPosition=function(b){
this.SetPositionAndAngle(b,
this.GetAngle())
};
v.prototype.GetAngle=function(){
return this.m_sweep.a
};
v.prototype.SetAngle=function(b){
void 0===b&&(b=0);
this.SetPositionAndAngle(this.GetPosition(),b)
};
v.prototype.GetWorldCenter=function(){
return this.m_sweep.c
};
v.prototype.GetLocalCenter=function(){
return this.m_sweep.localCenter
};
v.prototype.SetLinearVelocity=function(b){
this.m_type!=v.b2_staticBody&&this.m_linearVelocity.SetV(b)
};
v.prototype.GetLinearVelocity=function(){
return this.m_linearVelocity
};
v.prototype.SetAngularVelocity=
function(b){
void 0===b&&(b=0);
this.m_type!=v.b2_staticBody&&(this.m_angularVelocity=b)
};
v.prototype.GetAngularVelocity=function(){
return this.m_angularVelocity
};
v.prototype.GetDefinition=function(){
var b=new H;
b.type=this.GetType();
b.allowSleep=(this.m_flags&v.e_allowSleepFlag)==v.e_allowSleepFlag;
b.angle=this.GetAngle();
b.angularDamping=this.m_angularDamping;
b.angularVelocity=this.m_angularVelocity;
b.fixedRotation=(this.m_flags&v.e_fixedRotationFlag)==v.e_fixedRotationFlag;
b.bullet=(this.m_flags&
v.e_bulletFlag)==v.e_bulletFlag;
b.awake=(this.m_flags&v.e_awakeFlag)==v.e_awakeFlag;
b.linearDamping=this.m_linearDamping;
b.linearVelocity.SetV(this.GetLinearVelocity());
b.position=this.GetPosition();
b.userData=this.GetUserData();
return b
};
v.prototype.ApplyForce=function(b,c){
this.m_type==v.b2_dynamicBody&&(!1==this.IsAwake()&&this.SetAwake(!0),this.m_force.x+=b.x,this.m_force.y+=b.y,this.m_torque+=(c.x-this.m_sweep.c.x)*b.y-(c.y-this.m_sweep.c.y)*b.x)
};
v.prototype.ApplyTorque=function(b){
void 0===
b&&(b=0);
this.m_type==v.b2_dynamicBody&&(!1==this.IsAwake()&&this.SetAwake(!0),this.m_torque+=b)
};
v.prototype.ApplyImpulse=function(b,c){
this.m_type==v.b2_dynamicBody&&(!1==this.IsAwake()&&this.SetAwake(!0),this.m_linearVelocity.x+=this.m_invMass*b.x,this.m_linearVelocity.y+=this.m_invMass*b.y,this.m_angularVelocity+=this.m_invI*((c.x-this.m_sweep.c.x)*b.y-(c.y-this.m_sweep.c.y)*b.x))
};
v.prototype.Split=function(c){
for(var d=this.GetLinearVelocity().Copy(),e=this.GetAngularVelocity(),f=this.GetWorldCenter(),
j=this.m_world.CreateBody(this.GetDefinition()),g,u=this.m_fixtureList;
u;
)if(c(u)){
var y=u.m_next;
g?g.m_next=y:this.m_fixtureList=y;
this.m_fixtureCount--;
u.m_next=j.m_fixtureList;
j.m_fixtureList=u;
j.m_fixtureCount++;
u.m_body=j;
u=y
}else g=u,u=u.m_next;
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
v.prototype.Merge=function(b){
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
v.prototype.GetMass=function(){
return this.m_mass
};

v.prototype.GetInertia=function(){
return this.m_I
};
v.prototype.GetMassData=function(b){
b.mass=this.m_mass;
b.I=this.m_I;
b.center.SetV(this.m_sweep.localCenter)
};
v.prototype.SetMassData=function(c){
j.b2Assert(!1==this.m_world.IsLocked());
if(!0!=this.m_world.IsLocked()&&this.m_type==v.b2_dynamicBody){
this.m_invI=this.m_I=this.m_invMass=0;
this.m_mass=c.mass;
0>=this.m_mass&&(this.m_mass=1);
this.m_invMass=1/this.m_mass;
0<c.I&&0==(this.m_flags&v.e_fixedRotationFlag)&&(this.m_I=c.I-this.m_mass*(c.center.x*
c.center.x+c.center.y*c.center.y),this.m_invI=1/this.m_I);
var d=this.m_sweep.c.Copy();
this.m_sweep.localCenter.SetV(c.center);
this.m_sweep.c0.SetV(b.MulX(this.m_xf,this.m_sweep.localCenter));
this.m_sweep.c.SetV(this.m_sweep.c0);
this.m_linearVelocity.x+=this.m_angularVelocity*-(this.m_sweep.c.y-d.y);
this.m_linearVelocity.y+=this.m_angularVelocity*+(this.m_sweep.c.x-d.x)
}
};
v.prototype.ResetMassData=function(){
this.m_invI=this.m_I=this.m_invMass=this.m_mass=0;
this.m_sweep.localCenter.SetZero();
if(!(this.m_type==
v.b2_staticBody||this.m_type==v.b2_kinematicBody)){
for(var c=e.Make(0,0),d=this.m_fixtureList;
d;
d=d.m_next)if(0!=d.m_density){
var f=d.GetMassData();
this.m_mass+=f.mass;
c.x+=f.center.x*f.mass;
c.y+=f.center.y*f.mass;
this.m_I+=f.I
}0<this.m_mass?(this.m_invMass=1/this.m_mass,c.x*=this.m_invMass,c.y*=this.m_invMass):this.m_invMass=this.m_mass=1;
0<this.m_I&&0==(this.m_flags&v.e_fixedRotationFlag)?(this.m_I-=this.m_mass*(c.x*c.x+c.y*c.y),this.m_I*=this.m_inertiaScale,j.b2Assert(0<this.m_I),this.m_invI=1/
this.m_I):this.m_invI=this.m_I=0;
d=this.m_sweep.c.Copy();
this.m_sweep.localCenter.SetV(c);
this.m_sweep.c0.SetV(b.MulX(this.m_xf,this.m_sweep.localCenter));
this.m_sweep.c.SetV(this.m_sweep.c0);
this.m_linearVelocity.x+=this.m_angularVelocity*-(this.m_sweep.c.y-d.y);
this.m_linearVelocity.y+=this.m_angularVelocity*+(this.m_sweep.c.x-d.x)
}
};
v.prototype.GetWorldPoint=function(b){
var c=this.m_xf.R;
b=new e(c.col1.x*b.x+c.col2.x*b.y,c.col1.y*b.x+c.col2.y*b.y);
b.x+=this.m_xf.position.x;
b.y+=this.m_xf.position.y;

return b
};
v.prototype.GetWorldVector=function(c){
return b.MulMV(this.m_xf.R,c)
};
v.prototype.GetLocalPoint=function(c){
return b.MulXT(this.m_xf,c)
};
v.prototype.GetLocalVector=function(c){
return b.MulTMV(this.m_xf.R,c)
};
v.prototype.GetLinearVelocityFromWorldPoint=function(b){
return new e(this.m_linearVelocity.x-this.m_angularVelocity*(b.y-this.m_sweep.c.y),this.m_linearVelocity.y+this.m_angularVelocity*(b.x-this.m_sweep.c.x))
};
v.prototype.GetLinearVelocityFromLocalPoint=function(b){
var c=this.m_xf.R;

b=new e(c.col1.x*b.x+c.col2.x*b.y,c.col1.y*b.x+c.col2.y*b.y);
b.x+=this.m_xf.position.x;
b.y+=this.m_xf.position.y;
return new e(this.m_linearVelocity.x-this.m_angularVelocity*(b.y-this.m_sweep.c.y),this.m_linearVelocity.y+this.m_angularVelocity*(b.x-this.m_sweep.c.x))
};
v.prototype.GetLinearDamping=function(){
return this.m_linearDamping
};
v.prototype.SetLinearDamping=function(b){
void 0===b&&(b=0);
this.m_linearDamping=b
};
v.prototype.GetAngularDamping=function(){
return this.m_angularDamping
};
v.prototype.SetAngularDamping=
function(b){
void 0===b&&(b=0);
this.m_angularDamping=b
};
v.prototype.SetType=function(b){
void 0===b&&(b=0);
if(this.m_type!=b){
this.m_type=b;
this.ResetMassData();
this.m_type==v.b2_staticBody&&(this.m_linearVelocity.SetZero(),this.m_angularVelocity=0);
this.SetAwake(!0);
this.m_force.SetZero();
this.m_torque=0;
for(b=this.m_contactList;
b;
b=b.next)b.contact.FlagForFiltering()
}
};
v.prototype.GetType=function(){
return this.m_type
};
v.prototype.SetBullet=function(b){
this.m_flags=b?this.m_flags|v.e_bulletFlag:this.m_flags&
~v.e_bulletFlag
};
v.prototype.IsBullet=function(){
return(this.m_flags&v.e_bulletFlag)==v.e_bulletFlag
};
v.prototype.SetSleepingAllowed=function(b){
b?this.m_flags|=v.e_allowSleepFlag:(this.m_flags&=~v.e_allowSleepFlag,this.SetAwake(!0))
};
v.prototype.SetAwake=function(b){
b?(this.m_flags|=v.e_awakeFlag,this.m_sleepTime=0):(this.m_flags&=~v.e_awakeFlag,this.m_sleepTime=0,this.m_linearVelocity.SetZero(),this.m_angularVelocity=0,this.m_force.SetZero(),this.m_torque=0)
};
v.prototype.IsAwake=function(){
return(this.m_flags&
v.e_awakeFlag)==v.e_awakeFlag
};
v.prototype.SetFixedRotation=function(b){
this.m_flags=b?this.m_flags|v.e_fixedRotationFlag:this.m_flags&~v.e_fixedRotationFlag;
this.ResetMassData()
};
v.prototype.IsFixedRotation=function(){
return(this.m_flags&v.e_fixedRotationFlag)==v.e_fixedRotationFlag
};
v.prototype.SetActive=function(b){
if(b!=this.IsActive()){
var c;
if(b){
this.m_flags|=v.e_activeFlag;
b=this.m_world.m_contactManager.m_broadPhase;
for(c=this.m_fixtureList;
c;
c=c.m_next)c.CreateProxy(b,this.m_xf)
}else{
this.m_flags&=
~v.e_activeFlag;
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
v.prototype.IsActive=function(){
return(this.m_flags&v.e_activeFlag)==v.e_activeFlag
};
v.prototype.IsSleepingAllowed=function(){
return(this.m_flags&v.e_allowSleepFlag)==v.e_allowSleepFlag
};
v.prototype.GetFixtureList=function(){
return this.m_fixtureList
};
v.prototype.GetJointList=
function(){
return this.m_jointList
};
v.prototype.GetControllerList=function(){
return this.m_controllerList
};
v.prototype.GetContactList=function(){
return this.m_contactList
};
v.prototype.GetNext=function(){
return this.m_next
};
v.prototype.GetUserData=function(){
return this.m_userData
};
v.prototype.SetUserData=function(b){
this.m_userData=b
};
v.prototype.GetWorld=function(){
return this.m_world
};
v.prototype.b2Body=function(b,c){
this.m_flags=0;
b.bullet&&(this.m_flags|=v.e_bulletFlag);
b.fixedRotation&&(this.m_flags|=
v.e_fixedRotationFlag);
b.allowSleep&&(this.m_flags|=v.e_allowSleepFlag);
b.awake&&(this.m_flags|=v.e_awakeFlag);
b.active&&(this.m_flags|=v.e_activeFlag);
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
this.m_invMass=this.m_type==v.b2_dynamicBody?this.m_mass=1:this.m_mass=0;
this.m_invI=this.m_I=
0;
this.m_inertiaScale=b.inertiaScale;
this.m_userData=b.userData;
this.m_fixtureList=null;
this.m_fixtureCount=0
};
v.prototype.SynchronizeFixtures=function(){
var b=v.s_xf1;
b.R.Set(this.m_sweep.a0);
var c=b.R,d=this.m_sweep.localCenter;
b.position.x=this.m_sweep.c0.x-(c.col1.x*d.x+c.col2.x*d.y);
b.position.y=this.m_sweep.c0.y-(c.col1.y*d.x+c.col2.y*d.y);
d=this.m_world.m_contactManager.m_broadPhase;
for(c=this.m_fixtureList;
c;
c=c.m_next)c.Synchronize(d,b,this.m_xf)
};
v.prototype.SynchronizeTransform=function(){
this.m_xf.R.Set(this.m_sweep.a);

var b=this.m_xf.R,c=this.m_sweep.localCenter;
this.m_xf.position.x=this.m_sweep.c.x-(b.col1.x*c.x+b.col2.x*c.y);
this.m_xf.position.y=this.m_sweep.c.y-(b.col1.y*c.x+b.col2.y*c.y)
};
v.prototype.ShouldCollide=function(b){
if(this.m_type!=v.b2_dynamicBody&&b.m_type!=v.b2_dynamicBody)return!1;
for(var c=this.m_jointList;
c;
c=c.next)if(c.other==b&&!1==c.joint.m_collideConnected)return!1;
return!0
};
v.prototype.Advance=function(b){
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
H.b2BodyDef=function(){
this.position=
new e;
this.linearVelocity=new e
};
H.prototype.b2BodyDef=function(){
this.userData=null;
this.position.Set(0,0);
this.angle=0;
this.linearVelocity.Set(0,0);
this.angularDamping=this.linearDamping=this.angularVelocity=0;
this.awake=this.allowSleep=!0;
this.bullet=this.fixedRotation=!1;
this.type=v.b2_staticBody;
this.active=!0;
this.inertiaScale=1
};
L.b2ContactFilter=function(){

};
L.prototype.ShouldCollide=function(b,c){
var d=b.GetFilterData(),e=c.GetFilterData();
return d.groupIndex==e.groupIndex&&0!=d.groupIndex?
0<d.groupIndex:0!=(d.maskBits&e.categoryBits)&&0!=(d.categoryBits&e.maskBits)
};
L.prototype.RayCollide=function(b,c){
return!b?!0:this.ShouldCollide(b instanceof Q?b:null,c)
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.b2ContactFilter.b2_defaultFilter=new L
});
M.b2ContactImpulse=function(){
this.normalImpulses=new Vector_a2j_Number(j.b2_maxManifoldPoints);
this.tangentImpulses=new Vector_a2j_Number(j.b2_maxManifoldPoints)
};
O.b2ContactListener=function(){

};
O.prototype.BeginContact=function(){

};
O.prototype.EndContact=
function(){

};
O.prototype.PreSolve=function(){

};
O.prototype.PostSolve=function(){

};
Box2D.postDefs.push(function(){
Box2D.Dynamics.b2ContactListener.b2_defaultListener=new O
});
R.b2ContactManager=function(){

};
R.prototype.b2ContactManager=function(){
this.m_world=null;
this.m_contactCount=0;
this.m_contactFilter=L.b2_defaultFilter;
this.m_contactListener=O.b2_defaultListener;
this.m_contactFactory=new D(this.m_allocator);
this.m_broadPhase=new g
};
R.prototype.AddPair=function(b,c){
var d=b instanceof Q?b:null,
e=c instanceof Q?c:null,f=d.GetBody(),j=e.GetBody();
if(f!=j){
for(var g=j.GetContactList();
g;
){
if(g.other==f){
var u=g.contact.GetFixtureA(),y=g.contact.GetFixtureB();
if(u==d&&y==e||u==e&&y==d)return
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
Box2D.Dynamics.b2ContactManager.s_evalCP=new m
});
J.b2DebugDraw=function(){

};
J.prototype.b2DebugDraw=function(){

};
J.prototype.SetFlags=function(){

};
J.prototype.GetFlags=function(){

};
J.prototype.AppendFlags=function(){

};
J.prototype.ClearFlags=function(){

};
J.prototype.SetSprite=
function(){

};
J.prototype.GetSprite=function(){

};
J.prototype.SetDrawScale=function(){

};
J.prototype.GetDrawScale=function(){

};
J.prototype.SetLineThickness=function(){

};
J.prototype.GetLineThickness=function(){

};
J.prototype.SetAlpha=function(){

};
J.prototype.GetAlpha=function(){

};
J.prototype.SetFillAlpha=function(){

};
J.prototype.GetFillAlpha=function(){

};
J.prototype.SetXFormScale=function(){

};
J.prototype.GetXFormScale=function(){

};
J.prototype.DrawPolygon=function(){

};
J.prototype.DrawSolidPolygon=function(){

};

J.prototype.DrawCircle=function(){

};
J.prototype.DrawSolidCircle=function(){

};
J.prototype.DrawSegment=function(){

};
J.prototype.DrawTransform=function(){

};
Box2D.postDefs.push(function(){
Box2D.Dynamics.b2DebugDraw.e_shapeBit=1;
Box2D.Dynamics.b2DebugDraw.e_jointBit=2;
Box2D.Dynamics.b2DebugDraw.e_aabbBit=4;
Box2D.Dynamics.b2DebugDraw.e_pairBit=8;
Box2D.Dynamics.b2DebugDraw.e_centerOfMassBit=16;
Box2D.Dynamics.b2DebugDraw.e_controllerBit=32
});
ga.b2DestructionListener=function(){

};
ga.prototype.SayGoodbyeJoint=
function(){

};
ga.prototype.SayGoodbyeFixture=function(){

};
P.b2FilterData=function(){
this.categoryBits=1;
this.maskBits=65535;
this.groupIndex=0
};
P.prototype.Copy=function(){
var b=new P;
b.categoryBits=this.categoryBits;
b.maskBits=this.maskBits;
b.groupIndex=this.groupIndex;
return b
};
Q.b2Fixture=function(){
this.m_filter=new P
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
null==b&&(b=new C);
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
this.m_aabb=new n;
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
var f=new n,j=new n;
this.m_shape.ComputeAABB(f,d);
this.m_shape.ComputeAABB(j,e);
this.m_aabb.Combine(f,j);
d=b.SubtractVV(e.position,d.position);
c.MoveProxy(this.m_proxy,this.m_aabb,d)
}
};
ba.b2FixtureDef=function(){
this.filter=new P
};
ba.prototype.b2FixtureDef=function(){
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
for(var f=0,g=0,u,f=0;
f<this.m_bodyCount;
++f)g=this.m_bodies[f],g.GetType()==v.b2_dynamicBody&&(g.m_linearVelocity.x+=c.dt*(d.x+
g.m_invMass*g.m_force.x),g.m_linearVelocity.y+=c.dt*(d.y+g.m_invMass*g.m_force.y),g.m_angularVelocity+=c.dt*g.m_invI*g.m_torque,g.m_linearVelocity.Multiply(b.Clamp(1-c.dt*g.m_linearDamping,0,1)),g.m_angularVelocity*=b.Clamp(1-c.dt*g.m_angularDamping,0,1));
this.m_contactSolver.Initialize(c,this.m_contacts,this.m_contactCount,this.m_allocator);
d=this.m_contactSolver;
d.InitVelocityConstraints(c);
for(f=0;
f<this.m_jointCount;
++f)u=this.m_joints[f],u.InitVelocityConstraints(c);
for(f=0;
f<c.velocityIterations;
++f){
for(g=
0;
g<this.m_jointCount;
++g)u=this.m_joints[g],u.SolveVelocityConstraints(c);
d.SolveVelocityConstraints()
}for(f=0;
f<this.m_jointCount;
++f)u=this.m_joints[f],u.FinalizeVelocityConstraints();
d.FinalizeVelocityConstraints();
for(f=0;
f<this.m_bodyCount;
++f)if(g=this.m_bodies[f],g.GetType()!=v.b2_staticBody){
var y=c.dt*g.m_linearVelocity.x,D=c.dt*g.m_linearVelocity.y;
y*y+D*D>j.b2_maxTranslationSquared&&(g.m_linearVelocity.Normalize(),g.m_linearVelocity.x*=j.b2_maxTranslation*c.inv_dt,g.m_linearVelocity.y*=
j.b2_maxTranslation*c.inv_dt);
y=c.dt*g.m_angularVelocity;
y*y>j.b2_maxRotationSquared&&(g.m_angularVelocity=0>g.m_angularVelocity?-j.b2_maxRotation*c.inv_dt:j.b2_maxRotation*c.inv_dt);
g.m_sweep.c0.SetV(g.m_sweep.c);
g.m_sweep.a0=g.m_sweep.a;
g.m_sweep.c.x+=c.dt*g.m_linearVelocity.x;
g.m_sweep.c.y+=c.dt*g.m_linearVelocity.y;
g.m_sweep.a+=c.dt*g.m_angularVelocity;
g.SynchronizeTransform()
}for(f=0;
f<c.positionIterations;
++f){
y=d.SolvePositionConstraints(j.b2_contactBaumgarte);
D=!0;
for(g=0;
g<this.m_jointCount;
++g)u=
this.m_joints[g],u=u.SolvePositionConstraints(j.b2_contactBaumgarte),D=D&&u;
if(y&&D)break
}this.Report(d.m_constraints);
if(e){
e=Number.MAX_VALUE;
d=j.b2_linearSleepTolerance*j.b2_linearSleepTolerance;
y=j.b2_angularSleepTolerance*j.b2_angularSleepTolerance;
for(f=0;
f<this.m_bodyCount;
++f)g=this.m_bodies[f],g.GetType()!=v.b2_staticBody&&(0==(g.m_flags&v.e_allowSleepFlag)&&(e=g.m_sleepTime=0),0==(g.m_flags&v.e_allowSleepFlag)||g.m_angularVelocity*g.m_angularVelocity>y||b.Dot(g.m_linearVelocity,g.m_linearVelocity)>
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
++c)if(d=this.m_bodies[c],d.GetType()!=v.b2_staticBody){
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
++d)var u=this.m_joints[d].SolvePositionConstraints(j.b2_contactBaumgarte),g=g&&u;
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
new M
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
y.b2World=function(){
this.s_stack=new Vector;
this.m_contactManager=new R;
this.m_contactSolver=new I;
this.m_island=new V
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
this.m_groundBody=this.CreateBody(new H)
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

b=new v(b,this);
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
var c=aa.Create(b,null);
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
aa.Destroy(b,null);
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
new n;
new n;
new e;
new e;
new e;
new e;
var u=new f(0,0,0);
if(b&J.e_shapeBit)for(c=this.m_bodyList;
c;
c=
c.m_next){
j=c.m_xf;
for(d=c.GetFixtureList();
d;
d=d.m_next)g=d.GetShape(),!1==c.IsActive()?u.Set(0.5,0.5,0.3):c.GetType()==v.b2_staticBody?u.Set(0.5,0.9,0.5):c.GetType()==v.b2_kinematicBody?u.Set(0.5,0.5,0.9):!1==c.IsAwake()?u.Set(0.6,0.6,0.6):u.Set(0.9,0.7,0.7),this.DrawShape(g,j,u)
}if(b&J.e_jointBit)for(c=this.m_jointList;
c;
c=c.m_next)this.DrawJoint(c);
if(b&J.e_controllerBit)for(c=this.m_controllerList;
c;
c=c.m_next)c.Draw(this.m_debugDraw);
if(b&J.e_pairBit){
u.Set(0.3,0.9,0.9);
for(c=this.m_contactManager.m_contactList;
c;
c=
c.GetNext())g=c.GetFixtureA(),d=c.GetFixtureB(),g=g.GetAABB().GetCenter(),d=d.GetAABB().GetCenter(),this.m_debugDraw.DrawSegment(g,d,u)
}if(b&J.e_aabbBit){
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

this.m_debugDraw.DrawPolygon(j,4,u)
}
}if(b&J.e_centerOfMassBit)for(c=this.m_bodyList;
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
var f=this.m_contactManager.m_broadPhase,g=new n;
c.ComputeAABB(g,e);
f.Query(function(d){
d=f.GetUserData(d)instanceof
Q?f.GetUserData(d):null;
return F.TestOverlap(c,e,d.GetShape(),d.GetBody().GetTransform())?b(d):!0
},g)
};
y.prototype.QueryPoint=function(b,c){
var d=this.m_contactManager.m_broadPhase,e=new n;
e.lowerBound.Set(c.x-j.b2_linearSlop,c.y-j.b2_linearSlop);
e.upperBound.Set(c.x+j.b2_linearSlop,c.y+j.b2_linearSlop);
d.Query(function(e){
e=d.GetUserData(e)instanceof Q?d.GetUserData(e):null;
return e.TestPoint(c)?b(e):!0
},e)
};
y.prototype.RayCast=function(b,c,d){
var f=this.m_contactManager.m_broadPhase,g=new z,j=new s(c,
d);
f.RayCast(function(j,u){
var y=f.GetUserData(u),y=y instanceof Q?y:null;
if(y.RayCast(g,j)){
var D=g.fraction,m=new e((1-D)*c.x+D*d.x,(1-D)*c.y+D*d.y);
return b(y,m,g.normal,D)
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
c=c.m_next)c.m_flags&=~v.e_islandFlag;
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
f=f.m_next)if(!(f.m_flags&v.e_islandFlag)&&!(!1==f.IsAwake()||!1==f.IsActive())&&f.GetType()!=v.b2_staticBody){
d.Clear();
var g=0;
e[g++]=f;
for(f.m_flags|=v.e_islandFlag;
0<g;
)if(c=e[--g],d.AddBody(c),!1==c.IsAwake()&&c.SetAwake(!0),c.GetType()!=v.b2_staticBody){
for(var j,u=c.m_contactList;
u;
u=u.next)if(!(u.contact.m_flags&G.e_islandFlag)&&!(!0==
u.contact.IsSensor()||!1==u.contact.IsEnabled()||!1==u.contact.IsTouching()))d.AddContact(u.contact),u.contact.m_flags|=G.e_islandFlag,j=u.other,j.m_flags&v.e_islandFlag||(e[g++]=j,j.m_flags|=v.e_islandFlag);
for(c=c.m_jointList;
c;
c=c.next)!0!=c.joint.m_islandFlag&&(j=c.other,!1!=j.IsActive()&&(d.AddJoint(c.joint),c.joint.m_islandFlag=!0,j.m_flags&v.e_islandFlag||(e[g++]=j,j.m_flags|=v.e_islandFlag)))
}d.Solve(b,this.m_gravity,this.m_allowSleep);
for(g=0;
g<d.m_bodyCount;
++g)c=d.m_bodies[g],c.GetType()==
v.b2_staticBody&&(c.m_flags&=~v.e_islandFlag)
}for(g=0;
g<e.length&&e[g];
++g)e[g]=null;
for(c=this.m_bodyList;
c;
c=c.m_next)!1==c.IsAwake()||!1==c.IsActive()||c.GetType()!=v.b2_staticBody&&c.SynchronizeFixtures();
this.m_contactManager.FindNewContacts()
};
y.prototype.SolveTOI=function(b){
var c,d,e,f=this.m_island;
f.Initialize(this.m_bodyCount,j.b2_maxTOIContactsPerIsland,j.b2_maxTOIJointsPerIsland,null,this.m_contactManager.m_contactListener,this.m_contactSolver);
var g=y.s_queue;
for(c=this.m_bodyList;
c;
c=
c.m_next)c.m_flags&=~v.e_islandFlag,c.m_sweep.t0=0;
for(e=this.m_contactList;
e;
e=e.m_next)e.m_flags&=~(G.e_toiFlag|G.e_islandFlag);
for(e=this.m_jointList;
e;
e=e.m_next)e.m_islandFlag=!1;
for(;
){
var u=null,D=1;
for(e=this.m_contactList;
e;
e=e.m_next)if(!(!0==e.IsSensor()||!1==e.IsEnabled()||!1==e.IsContinuous())){
if(e.m_flags&G.e_toiFlag)c=e.m_toi;
else{
c=e.m_fixtureA;
d=e.m_fixtureB;
c=c.m_body;
d=d.m_body;
if((c.GetType()!=v.b2_dynamicBody||!1==c.IsAwake())&&(d.GetType()!=v.b2_dynamicBody||!1==d.IsAwake()))continue;

var m=c.m_sweep.t0;
c.m_sweep.t0<d.m_sweep.t0?(m=d.m_sweep.t0,c.m_sweep.Advance(m)):d.m_sweep.t0<c.m_sweep.t0&&(m=c.m_sweep.t0,d.m_sweep.Advance(m));
c=e.ComputeTOI(c.m_sweep,d.m_sweep);
j.b2Assert(0<=c&&1>=c);
0<c&&1>c&&(c=(1-c)*m+c,1<c&&(c=1));
e.m_toi=c;
e.m_flags|=G.e_toiFlag
}Number.MIN_VALUE<c&&c<D&&(u=e,D=c)
}if(null==u||1-100*Number.MIN_VALUE<D)break;
c=u.m_fixtureA;
d=u.m_fixtureB;
c=c.m_body;
d=d.m_body;
y.s_backupA.Set(c.m_sweep);
y.s_backupB.Set(d.m_sweep);
c.Advance(D);
d.Advance(D);
u.Update(this.m_contactManager.m_contactListener);

u.m_flags&=~G.e_toiFlag;
if(!0==u.IsSensor()||!1==u.IsEnabled())c.m_sweep.Set(y.s_backupA),d.m_sweep.Set(y.s_backupB),c.SynchronizeTransform(),d.SynchronizeTransform();
else if(!1!=u.IsTouching()){
c.GetType()!=v.b2_dynamicBody&&(c=d);
f.Clear();
u=e=0;
g[e+u++]=c;
for(c.m_flags|=v.e_islandFlag;
0<u;
)if(c=g[e++],--u,f.AddBody(c),!1==c.IsAwake()&&c.SetAwake(!0),c.GetType()==v.b2_dynamicBody){
for(d=c.m_contactList;
d&&f.m_contactCount!=f.m_contactCapacity;
d=d.next)if(!(d.contact.m_flags&G.e_islandFlag)&&!(!0==
d.contact.IsSensor()||!1==d.contact.IsEnabled()||!1==d.contact.IsTouching()))f.AddContact(d.contact),d.contact.m_flags|=G.e_islandFlag,m=d.other,m.m_flags&v.e_islandFlag||(m.GetType()!=v.b2_staticBody&&(m.Advance(D),m.SetAwake(!0)),g[e+u]=m,++u,m.m_flags|=v.e_islandFlag);
for(c=c.m_jointList;
c;
c=c.next)f.m_jointCount!=f.m_jointCapacity&&!0!=c.joint.m_islandFlag&&(m=c.other,!1!=m.IsActive()&&(f.AddJoint(c.joint),c.joint.m_islandFlag=!0,m.m_flags&v.e_islandFlag||(m.GetType()!=v.b2_staticBody&&(m.Advance(D),
m.SetAwake(!0)),g[e+u]=m,++u,m.m_flags|=v.e_islandFlag)))
}e=y.s_timestep;
e.warmStarting=!1;
e.dt=(1-D)*b.dt;
e.inv_dt=1/e.dt;
e.dtRatio=0;
e.velocityIterations=b.velocityIterations;
e.positionIterations=b.positionIterations;
f.SolveTOI(e);
for(D=D=0;
D<f.m_bodyCount;
++D)if(c=f.m_bodies[D],c.m_flags&=~v.e_islandFlag,!1!=c.IsAwake()&&c.GetType()==v.b2_dynamicBody){
c.SynchronizeFixtures();
for(d=c.m_contactList;
d;
d=d.next)d.contact.m_flags&=~G.e_toiFlag
}for(D=0;
D<f.m_contactCount;
++D)e=f.m_contacts[D],e.m_flags&=
~(G.e_toiFlag|G.e_islandFlag);
for(D=0;
D<f.m_jointCount;
++D)e=f.m_joints[D],e.m_islandFlag=!1;
this.m_contactManager.FindNewContacts()
}
}
};
y.prototype.DrawJoint=function(b){
var c=b.GetBodyA(),d=b.GetBodyB(),e=c.m_xf.position,f=d.m_xf.position,g=b.GetAnchorA(),j=b.GetAnchorB(),u=y.s_jointColor;
switch(b.m_type){
case aa.e_distanceJoint:this.m_debugDraw.DrawSegment(g,j,u);
break;
case aa.e_pulleyJoint:c=b instanceof S?b:null;
b=c.GetGroundAnchorA();
c=c.GetGroundAnchorB();
this.m_debugDraw.DrawSegment(b,g,u);

this.m_debugDraw.DrawSegment(c,j,u);
this.m_debugDraw.DrawSegment(b,c,u);
break;
case aa.e_mouseJoint:this.m_debugDraw.DrawSegment(g,j,u);
break;
default:c!=this.m_groundBody&&this.m_debugDraw.DrawSegment(e,g,u),this.m_debugDraw.DrawSegment(g,j,u),d!=this.m_groundBody&&this.m_debugDraw.DrawSegment(f,j,u)
}
};
y.prototype.DrawShape=function(c,d,e){
switch(c.m_type){
case F.e_circleShape:var f=c instanceof A?c:null;
this.m_debugDraw.DrawSolidCircle(b.MulX(d,f.m_p),f.m_radius,d.R.col1,e);
break;
case F.e_polygonShape:f=
c instanceof E?c:null;
c=parseInt(f.GetVertexCount());
for(var g=f.GetVertices(),j=new Vector(c),f=0;
f<c;
++f)j[f]=b.MulX(d,g[f]);
this.m_debugDraw.DrawSolidPolygon(j,c,e);
break;
case F.e_edgeShape:f=c instanceof B?c:null,this.m_debugDraw.DrawSegment(b.MulX(d,f.GetVertex1()),b.MulX(d,f.GetVertex2()),e)
}
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.b2World.s_timestep2=new u;
Box2D.Dynamics.b2World.s_xf=new d;
Box2D.Dynamics.b2World.s_backupA=new c;
Box2D.Dynamics.b2World.s_backupB=new c;
Box2D.Dynamics.b2World.s_timestep=
new u;
Box2D.Dynamics.b2World.s_queue=new Vector;
Box2D.Dynamics.b2World.s_jointColor=new f(0.5,0.8,0.8);
Box2D.Dynamics.b2World.e_newFixture=1;
Box2D.Dynamics.b2World.e_locked=2
})
})();

(function(){
var b=Box2D.Collision.Shapes.b2CircleShape,c=Box2D.Collision.Shapes.b2EdgeShape,d=Box2D.Collision.Shapes.b2PolygonShape,e=Box2D.Collision.Shapes.b2Shape,f=Box2D.Dynamics.Contacts.b2CircleContact,j=Box2D.Dynamics.Contacts.b2Contact,n=Box2D.Dynamics.Contacts.b2ContactConstraint,m=Box2D.Dynamics.Contacts.b2ContactConstraintPoint,g=Box2D.Dynamics.Contacts.b2ContactEdge,s=Box2D.Dynamics.Contacts.b2ContactFactory,z=Box2D.Dynamics.Contacts.b2ContactRegister,A=Box2D.Dynamics.Contacts.b2ContactResult,
B=Box2D.Dynamics.Contacts.b2ContactSolver,C=Box2D.Dynamics.Contacts.b2EdgeAndCircleContact,E=Box2D.Dynamics.Contacts.b2NullContact,F=Box2D.Dynamics.Contacts.b2PolyAndCircleContact,v=Box2D.Dynamics.Contacts.b2PolyAndEdgeContact,H=Box2D.Dynamics.Contacts.b2PolygonContact,L=Box2D.Dynamics.Contacts.b2PositionSolverManifold,M=Box2D.Dynamics.b2Body,O=Box2D.Dynamics.b2TimeStep,R=Box2D.Common.b2Settings,J=Box2D.Common.Math.b2Mat22,ga=Box2D.Common.Math.b2Math,P=Box2D.Common.Math.b2Vec2,Q=Box2D.Collision.b2Collision,
ba=Box2D.Collision.b2ContactID,V=Box2D.Collision.b2Manifold,u=Box2D.Collision.b2TimeOfImpact,y=Box2D.Collision.b2TOIInput,G=Box2D.Collision.b2WorldManifold;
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
if(d.GetType()!=M.b2_dynamicBody||d.IsBullet()||e.GetType()!=M.b2_dynamicBody||e.IsBullet())this.m_flags|=j.e_continuousFlag;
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
var d=!1,c=(this.m_flags&j.e_touchingFlag)==j.e_touchingFlag,f=this.m_fixtureA.m_body,g=this.m_fixtureB.m_body,u=this.m_fixtureA.m_aabb.TestOverlap(this.m_fixtureB.m_aabb);
if(this.m_flags&j.e_sensorFlag)u&&(d=this.m_fixtureA.GetShape(),
u=this.m_fixtureB.GetShape(),f=f.GetTransform(),g=g.GetTransform(),d=e.TestOverlap(d,f,u,g)),this.m_manifold.m_pointCount=0;
else{
this.m_flags=f.GetType()!=M.b2_dynamicBody||f.IsBullet()||g.GetType()!=M.b2_dynamicBody||g.IsBullet()?this.m_flags|j.e_continuousFlag:this.m_flags&~j.e_continuousFlag;
if(u){
this.Evaluate();
d=0<this.m_manifold.m_pointCount;
for(u=0;
u<this.m_manifold.m_pointCount;
++u){
var y=this.m_manifold.m_points[u];
y.m_normalImpulse=0;
y.m_tangentImpulse=0;
for(var r=y.m_id,m=0;
m<this.m_oldManifold.m_pointCount;
++m){
var G=
this.m_oldManifold.m_points[m];
if(G.m_id.key==r.key){
y.m_normalImpulse=G.m_normalImpulse;
y.m_tangentImpulse=G.m_tangentImpulse;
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
return u.TimeOfImpact(j.s_input)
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
n.b2ContactConstraint=function(){
this.localPlaneNormal=new P;
this.localPoint=new P;
this.normal=new P;
this.normalMass=new J;
this.K=new J
};
n.prototype.b2ContactConstraint=function(){
this.points=new Vector(R.b2_maxManifoldPoints);
for(var b=0;
b<R.b2_maxManifoldPoints;
b++)this.points[b]=new m
};
m.b2ContactConstraintPoint=function(){
this.localPoint=new P;
this.rA=new P;
this.rB=new P
};
g.b2ContactEdge=function(){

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
c++)this.m_registers[b][c]=new z
}this.AddType(f.Create,f.Destroy,e.e_circleShape,e.e_circleShape);
this.AddType(F.Create,F.Destroy,e.e_polygonShape,e.e_circleShape);
this.AddType(H.Create,H.Destroy,e.e_polygonShape,e.e_polygonShape);
this.AddType(C.Create,C.Destroy,e.e_edgeShape,e.e_circleShape);
this.AddType(v.Create,v.Destroy,e.e_polygonShape,e.e_edgeShape)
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
z.b2ContactRegister=function(){

};
A.b2ContactResult=function(){
this.position=new P;
this.normal=new P;
this.id=new ba
};
B.b2ContactSolver=function(){
this.m_step=new O;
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
)this.m_constraints[this.m_constraints.length]=new n;
for(b=0;
b<
d;
++b){
f=c[b];
e=f.m_fixtureA;
var g=f.m_fixtureB,j=e.m_shape.m_radius,u=g.m_shape.m_radius,y=e.m_body,m=g.m_body,G=f.GetManifold(),A=R.b2MixFriction(e.GetFriction(),g.GetFriction()),s=R.b2MixRestitution(e.GetRestitution(),g.GetRestitution()),v=y.m_linearVelocity.x,C=y.m_linearVelocity.y,z=m.m_linearVelocity.x,E=m.m_linearVelocity.y,F=y.m_angularVelocity,L=m.m_angularVelocity;
R.b2Assert(0<G.m_pointCount);
B.s_worldManifold.Initialize(G,y.m_xf,j,m.m_xf,u);
g=B.s_worldManifold.m_normal.x;
f=B.s_worldManifold.m_normal.y;

e=this.m_constraints[b];
e.bodyA=y;
e.bodyB=m;
e.manifold=G;
e.normal.x=g;
e.normal.y=f;
e.pointCount=G.m_pointCount;
e.friction=A;
e.restitution=s;
e.localPlaneNormal.x=G.m_localPlaneNormal.x;
e.localPlaneNormal.y=G.m_localPlaneNormal.y;
e.localPoint.x=G.m_localPoint.x;
e.localPoint.y=G.m_localPoint.y;
e.radius=j+u;
e.type=G.m_type;
for(j=0;
j<e.pointCount;
++j){
A=G.m_points[j];
u=e.points[j];
u.normalImpulse=A.m_normalImpulse;
u.tangentImpulse=A.m_tangentImpulse;
u.localPoint.SetV(A.m_localPoint);
var A=u.rA.x=B.s_worldManifold.m_points[j].x-
y.m_sweep.c.x,s=u.rA.y=B.s_worldManifold.m_points[j].y-y.m_sweep.c.y,H=u.rB.x=B.s_worldManifold.m_points[j].x-m.m_sweep.c.x,M=u.rB.y=B.s_worldManifold.m_points[j].y-m.m_sweep.c.y,J=A*f-s*g,O=H*f-M*g,J=J*J,O=O*O;
u.normalMass=1/(y.m_invMass+m.m_invMass+y.m_invI*J+m.m_invI*O);
var P=y.m_mass*y.m_invMass+m.m_mass*m.m_invMass,P=P+(y.m_mass*y.m_invI*J+m.m_mass*m.m_invI*O);
u.equalizedMass=1/P;
O=f;
P=-g;
J=A*P-s*O;
O=H*P-M*O;
J*=J;
O*=O;
u.tangentMass=1/(y.m_invMass+m.m_invMass+y.m_invI*J+m.m_invI*O);
u.velocityBias=
0;
A=e.normal.x*(z+-L*M-v- -F*s)+e.normal.y*(E+L*H-C-F*A);
A<-R.b2_velocityThreshold&&(u.velocityBias+=-e.restitution*A)
}2==e.pointCount&&(E=e.points[0],z=e.points[1],G=y.m_invMass,y=y.m_invI,v=m.m_invMass,m=m.m_invI,C=E.rA.x*f-E.rA.y*g,E=E.rB.x*f-E.rB.y*g,F=z.rA.x*f-z.rA.y*g,z=z.rB.x*f-z.rB.y*g,g=G+v+y*C*C+m*E*E,f=G+v+y*F*F+m*z*z,m=G+v+y*C*F+m*E*z,g*g<100*(g*f-m*m)?(e.K.col1.Set(g,m),e.K.col2.Set(m,f),e.K.GetInverse(e.normalMass)):e.pointCount=1)
}
};
B.prototype.InitVelocityConstraints=function(b){
for(var c=
0;
c<this.m_constraintCount;
++c){
var d=this.m_constraints[c],e=d.bodyA,f=d.bodyB,g=e.m_invMass,j=e.m_invI,u=f.m_invMass,y=f.m_invI,m=d.normal.x,G=d.normal.y,n=G,A=-m,s=0,v=0;
if(b.warmStarting){
v=d.pointCount;
for(s=0;
s<v;
++s){
var B=d.points[s];
B.normalImpulse*=b.dtRatio;
B.tangentImpulse*=b.dtRatio;
var C=B.normalImpulse*m+B.tangentImpulse*n,z=B.normalImpulse*G+B.tangentImpulse*A;
e.m_angularVelocity-=j*(B.rA.x*z-B.rA.y*C);
e.m_linearVelocity.x-=g*C;
e.m_linearVelocity.y-=g*z;
f.m_angularVelocity+=y*(B.rB.x*
z-B.rB.y*C);
f.m_linearVelocity.x+=u*C;
f.m_linearVelocity.y+=u*z
}
}else{
v=d.pointCount;
for(s=0;
s<v;
++s)e=d.points[s],e.normalImpulse=0,e.tangentImpulse=0
}
}
};
B.prototype.SolveVelocityConstraints=function(){
for(var b=0,c,d=0,e=0,f=0,g=0,j=0,u=0,y=0,m,G=0;
G<this.m_constraintCount;
++G){
var f=this.m_constraints[G],n=f.bodyA,A=f.bodyB,s=n.m_angularVelocity,v=A.m_angularVelocity,B=n.m_linearVelocity,C=A.m_linearVelocity,z=n.m_invMass,E=n.m_invI,F=A.m_invMass,L=A.m_invI,u=f.normal.x,H=y=f.normal.y;
m=-u;
j=f.friction;

for(b=0;
b<f.pointCount;
b++)c=f.points[b],d=C.x-v*c.rB.y-B.x+s*c.rA.y,e=C.y+v*c.rB.x-B.y-s*c.rA.x,d=d*H+e*m,d=c.tangentMass*-d,e=j*c.normalImpulse,e=ga.Clamp(c.tangentImpulse+d,-e,e),d=e-c.tangentImpulse,g=d*H,d*=m,B.x-=z*g,B.y-=z*d,s-=E*(c.rA.x*d-c.rA.y*g),C.x+=F*g,C.y+=F*d,v+=L*(c.rB.x*d-c.rB.y*g),c.tangentImpulse=e;
parseInt(f.pointCount);
if(1==f.pointCount)c=f.points[0],d=C.x+-v*c.rB.y-B.x- -s*c.rA.y,e=C.y+v*c.rB.x-B.y-s*c.rA.x,f=d*u+e*y,d=-c.normalMass*(f-c.velocityBias),e=c.normalImpulse+d,e=
0<e?e:0,d=e-c.normalImpulse,g=d*u,d*=y,B.x-=z*g,B.y-=z*d,s-=E*(c.rA.x*d-c.rA.y*g),C.x+=F*g,C.y+=F*d,v+=L*(c.rB.x*d-c.rB.y*g),c.normalImpulse=e;
else{
c=f.points[0];
var b=f.points[1],d=c.normalImpulse,j=b.normalImpulse,M=(C.x-v*c.rB.y-B.x+s*c.rA.y)*u+(C.y+v*c.rB.x-B.y-s*c.rA.x)*y,J=(C.x-v*b.rB.y-B.x+s*b.rA.y)*u+(C.y+v*b.rB.x-B.y-s*b.rA.x)*y,e=M-c.velocityBias,g=J-b.velocityBias;
m=f.K;
e-=m.col1.x*d+m.col2.x*j;
for(g-=m.col1.y*d+m.col2.y*j;
){
m=f.normalMass;
H=-(m.col1.x*e+m.col2.x*g);
m=-(m.col1.y*e+m.col2.y*
g);
if(0<=H&&0<=m){
d=H-d;
j=m-j;
f=d*u;
d*=y;
u*=j;
y*=j;
B.x-=z*(f+u);
B.y-=z*(d+y);
s-=E*(c.rA.x*d-c.rA.y*f+b.rA.x*y-b.rA.y*u);
C.x+=F*(f+u);
C.y+=F*(d+y);
v+=L*(c.rB.x*d-c.rB.y*f+b.rB.x*y-b.rB.y*u);
c.normalImpulse=H;
b.normalImpulse=m;
break
}H=-c.normalMass*e;
m=0;
J=f.K.col1.y*H+g;
if(0<=H&&0<=J){
d=H-d;
j=m-j;
f=d*u;
d*=y;
u*=j;
y*=j;
B.x-=z*(f+u);
B.y-=z*(d+y);
s-=E*(c.rA.x*d-c.rA.y*f+b.rA.x*y-b.rA.y*u);
C.x+=F*(f+u);
C.y+=F*(d+y);
v+=L*(c.rB.x*d-c.rB.y*f+b.rB.x*y-b.rB.y*u);
c.normalImpulse=H;
b.normalImpulse=m;
break
}H=0;

m=-b.normalMass*g;
M=f.K.col2.x*m+e;
if(0<=m&&0<=M){
d=H-d;
j=m-j;
f=d*u;
d*=y;
u*=j;
y*=j;
B.x-=z*(f+u);
B.y-=z*(d+y);
s-=E*(c.rA.x*d-c.rA.y*f+b.rA.x*y-b.rA.y*u);
C.x+=F*(f+u);
C.y+=F*(d+y);
v+=L*(c.rB.x*d-c.rB.y*f+b.rB.x*y-b.rB.y*u);
c.normalImpulse=H;
b.normalImpulse=m;
break
}m=H=0;
M=e;
J=g;
if(0<=M&&0<=J){
d=H-d;
j=m-j;
f=d*u;
d*=y;
u*=j;
y*=j;
B.x-=z*(f+u);
B.y-=z*(d+y);
s-=E*(c.rA.x*d-c.rA.y*f+b.rA.x*y-b.rA.y*u);
C.x+=F*(f+u);
C.y+=F*(d+y);
v+=L*(c.rB.x*d-c.rB.y*f+b.rB.x*y-b.rB.y*u);
c.normalImpulse=H;
b.normalImpulse=m;
break
}break
}
}n.m_angularVelocity=
s;
A.m_angularVelocity=v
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
var e=this.m_constraints[d],f=e.bodyA,g=e.bodyB,j=f.m_mass*f.m_invMass,u=f.m_mass*f.m_invI,y=g.m_mass*
g.m_invMass,m=g.m_mass*g.m_invI;
B.s_psm.Initialize(e);
for(var G=B.s_psm.m_normal,n=0;
n<e.pointCount;
n++){
var s=e.points[n],A=B.s_psm.m_points[n],v=B.s_psm.m_separations[n],C=A.x-f.m_sweep.c.x,z=A.y-f.m_sweep.c.y,E=A.x-g.m_sweep.c.x,A=A.y-g.m_sweep.c.y,c=c<v?c:v,v=ga.Clamp(b*(v+R.b2_linearSlop),-R.b2_maxLinearCorrection,0),v=-s.equalizedMass*v,s=v*G.x,v=v*G.y;
f.m_sweep.c.x-=j*s;
f.m_sweep.c.y-=j*v;
f.m_sweep.a-=u*(C*v-z*s);
f.SynchronizeTransform();
g.m_sweep.c.x+=y*s;
g.m_sweep.c.y+=y*v;
g.m_sweep.a+=m*
(E*v-A*s);
g.SynchronizeTransform()
}
}return c>-1.5*R.b2_linearSlop
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.Contacts.b2ContactSolver.s_worldManifold=new G;
Box2D.Dynamics.Contacts.b2ContactSolver.s_psm=new L
});
Box2D.inherit(C,Box2D.Dynamics.Contacts.b2Contact);
C.prototype.__super=Box2D.Dynamics.Contacts.b2Contact.prototype;
C.b2EdgeAndCircleContact=function(){
Box2D.Dynamics.Contacts.b2Contact.b2Contact.apply(this,arguments)
};
C.Create=function(){
return new C
};
C.Destroy=function(){

};
C.prototype.Reset=
function(b,c){
this.__super.Reset.call(this,b,c)
};
C.prototype.Evaluate=function(){
var d=this.m_fixtureA.GetBody(),e=this.m_fixtureB.GetBody();
this.b2CollideEdgeAndCircle(this.m_manifold,this.m_fixtureA.GetShape()instanceof c?this.m_fixtureA.GetShape():null,d.m_xf,this.m_fixtureB.GetShape()instanceof b?this.m_fixtureB.GetShape():null,e.m_xf)
};
C.prototype.b2CollideEdgeAndCircle=function(){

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
Box2D.inherit(F,Box2D.Dynamics.Contacts.b2Contact);
F.prototype.__super=Box2D.Dynamics.Contacts.b2Contact.prototype;
F.b2PolyAndCircleContact=function(){
Box2D.Dynamics.Contacts.b2Contact.b2Contact.apply(this,arguments)
};
F.Create=function(){
return new F
};
F.Destroy=function(){

};
F.prototype.Reset=function(b,
c){
this.__super.Reset.call(this,b,c);
R.b2Assert(b.GetType()==e.e_polygonShape);
R.b2Assert(c.GetType()==e.e_circleShape)
};
F.prototype.Evaluate=function(){
var c=this.m_fixtureA.m_body,e=this.m_fixtureB.m_body;
Q.CollidePolygonAndCircle(this.m_manifold,this.m_fixtureA.GetShape()instanceof d?this.m_fixtureA.GetShape():null,c.m_xf,this.m_fixtureB.GetShape()instanceof b?this.m_fixtureB.GetShape():null,e.m_xf)
};
Box2D.inherit(v,Box2D.Dynamics.Contacts.b2Contact);
v.prototype.__super=Box2D.Dynamics.Contacts.b2Contact.prototype;

v.b2PolyAndEdgeContact=function(){
Box2D.Dynamics.Contacts.b2Contact.b2Contact.apply(this,arguments)
};
v.Create=function(){
return new v
};
v.Destroy=function(){

};
v.prototype.Reset=function(b,c){
this.__super.Reset.call(this,b,c);
R.b2Assert(b.GetType()==e.e_polygonShape);
R.b2Assert(c.GetType()==e.e_edgeShape)
};
v.prototype.Evaluate=function(){
var b=this.m_fixtureA.GetBody(),e=this.m_fixtureB.GetBody();
this.b2CollidePolyAndEdge(this.m_manifold,this.m_fixtureA.GetShape()instanceof d?this.m_fixtureA.GetShape():
null,b.m_xf,this.m_fixtureB.GetShape()instanceof c?this.m_fixtureB.GetShape():null,e.m_xf)
};
v.prototype.b2CollidePolyAndEdge=function(){

};
Box2D.inherit(H,Box2D.Dynamics.Contacts.b2Contact);
H.prototype.__super=Box2D.Dynamics.Contacts.b2Contact.prototype;
H.b2PolygonContact=function(){
Box2D.Dynamics.Contacts.b2Contact.b2Contact.apply(this,arguments)
};
H.Create=function(){
return new H
};
H.Destroy=function(){

};
H.prototype.Reset=function(b,c){
this.__super.Reset.call(this,b,c)
};
H.prototype.Evaluate=function(){
var b=
this.m_fixtureA.GetBody(),c=this.m_fixtureB.GetBody();
Q.CollidePolygons(this.m_manifold,this.m_fixtureA.GetShape()instanceof d?this.m_fixtureA.GetShape():null,b.m_xf,this.m_fixtureB.GetShape()instanceof d?this.m_fixtureB.GetShape():null,c.m_xf)
};
L.b2PositionSolverManifold=function(){

};
L.prototype.b2PositionSolverManifold=function(){
this.m_normal=new P;
this.m_separations=new Vector_a2j_Number(R.b2_maxManifoldPoints);
this.m_points=new Vector(R.b2_maxManifoldPoints);
for(var b=0;
b<R.b2_maxManifoldPoints;
b++)this.m_points[b]=
new P
};
L.prototype.Initialize=function(b){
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
var e=g-c,j=f-d,u=e*e+j*j;
u>Number.MIN_VALUE*Number.MIN_VALUE?(u=Math.sqrt(u),this.m_normal.x=
e/u,this.m_normal.y=j/u):(this.m_normal.x=1,this.m_normal.y=0);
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
Box2D.Dynamics.Contacts.b2PositionSolverManifold.circlePointA=new P;
Box2D.Dynamics.Contacts.b2PositionSolverManifold.circlePointB=
new P
})
})();

(function(){
var b=Box2D.Common.Math.b2Mat22,c=Box2D.Common.Math.b2Math,d=Box2D.Common.Math.b2Vec2,e=Box2D.Common.b2Color,f=Box2D.Dynamics.Controllers.b2BuoyancyController,j=Box2D.Dynamics.Controllers.b2ConstantAccelController,n=Box2D.Dynamics.Controllers.b2ConstantForceController,m=Box2D.Dynamics.Controllers.b2Controller,g=Box2D.Dynamics.Controllers.b2ControllerEdge,s=Box2D.Dynamics.Controllers.b2GravityController,z=Box2D.Dynamics.Controllers.b2TensorDampingController;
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
var n=new d,s=m.GetShape().ComputeSubmergedArea(this.normal,this.offset,c.GetTransform(),n),g=g+s;
e.x+=s*n.x;
e.y+=s*n.y;
var z=0,z=1,j=j+s*z;
f.x+=s*n.x*z;
f.y+=s*n.y*z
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
Box2D.inherit(s,Box2D.Dynamics.Controllers.b2Controller);
s.prototype.__super=Box2D.Dynamics.Controllers.b2Controller.prototype;

s.b2GravityController=function(){
Box2D.Dynamics.Controllers.b2Controller.b2Controller.apply(this,arguments);
this.G=1;
this.invSqr=!0
};
s.prototype.Step=function(){
var b=null,c=null,e=null,f=0,g=null,j=null,m=null,n=0,s=0,z=0;
if(this.invSqr)for(b=this.m_bodyList;
b;
b=b.nextBody){
c=b.body;
e=c.GetWorldCenter();
f=c.GetMass();
for(g=this.m_bodyList;
g!=b;
g=g.nextBody)j=g.body,m=j.GetWorldCenter(),n=m.x-e.x,s=m.y-e.y,z=n*n+s*s,z<Number.MIN_VALUE||(n=new d(n,s),n.Multiply(this.G/z/Math.sqrt(z)*f*j.GetMass()),
c.IsAwake()&&c.ApplyForce(n,e),n.Multiply(-1),j.IsAwake()&&j.ApplyForce(n,m))
}else for(b=this.m_bodyList;
b;
b=b.nextBody){
c=b.body;
e=c.GetWorldCenter();
f=c.GetMass();
for(g=this.m_bodyList;
g!=b;
g=g.nextBody)j=g.body,m=j.GetWorldCenter(),n=m.x-e.x,s=m.y-e.y,z=n*n+s*s,z<Number.MIN_VALUE||(n=new d(n,s),n.Multiply(this.G/z*f*j.GetMass()),c.IsAwake()&&c.ApplyForce(n,e),n.Multiply(-1),j.IsAwake()&&j.ApplyForce(n,m))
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
var b=Box2D.Common.b2Settings,c=Box2D.Common.Math.b2Mat22,d=Box2D.Common.Math.b2Mat33,e=Box2D.Common.Math.b2Math,f=Box2D.Common.Math.b2Vec2,j=Box2D.Common.Math.b2Vec3,n=Box2D.Dynamics.Joints.b2DistanceJoint,m=Box2D.Dynamics.Joints.b2DistanceJointDef,g=Box2D.Dynamics.Joints.b2FrictionJoint,s=Box2D.Dynamics.Joints.b2FrictionJointDef,z=Box2D.Dynamics.Joints.b2GearJoint,A=Box2D.Dynamics.Joints.b2GearJointDef,B=Box2D.Dynamics.Joints.b2Jacobian,C=Box2D.Dynamics.Joints.b2Joint,E=Box2D.Dynamics.Joints.b2JointDef,
F=Box2D.Dynamics.Joints.b2JointEdge,v=Box2D.Dynamics.Joints.b2LineJoint,H=Box2D.Dynamics.Joints.b2LineJointDef,L=Box2D.Dynamics.Joints.b2MouseJoint,M=Box2D.Dynamics.Joints.b2MouseJointDef,O=Box2D.Dynamics.Joints.b2PrismaticJoint,R=Box2D.Dynamics.Joints.b2PrismaticJointDef,J=Box2D.Dynamics.Joints.b2PulleyJoint,ga=Box2D.Dynamics.Joints.b2PulleyJointDef,P=Box2D.Dynamics.Joints.b2RevoluteJoint,Q=Box2D.Dynamics.Joints.b2RevoluteJointDef,ba=Box2D.Dynamics.Joints.b2WeldJoint,V=Box2D.Dynamics.Joints.b2WeldJointDef;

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
var l=this.m_localAnchor2.x-g.m_sweep.localCenter.x,p=this.m_localAnchor2.y-g.m_sweep.localCenter.y,e=d.col1.x*l+d.col2.x*p,p=d.col1.y*l+d.col2.y*p,l=e;
this.m_u.x=g.m_sweep.c.x+l-f.m_sweep.c.x-j;
this.m_u.y=g.m_sweep.c.y+p-f.m_sweep.c.y-m;
e=Math.sqrt(this.m_u.x*this.m_u.x+this.m_u.y*this.m_u.y);
e>b.b2_linearSlop?this.m_u.Multiply(1/e):this.m_u.SetZero();
d=j*this.m_u.y-m*this.m_u.x;
var n=l*this.m_u.y-p*this.m_u.x;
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
f.m_invMass*d,f.m_angularVelocity-=f.m_invI*(j*d-m*c),g.m_linearVelocity.x+=g.m_invMass*c,g.m_linearVelocity.y+=g.m_invMass*d,g.m_angularVelocity+=g.m_invI*(l*d-p*c)):this.m_impulse=0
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
l,l=c.col1.y*n+c.col2.y*l,n=m,m=f.m_sweep.c.x+n-d.m_sweep.c.x-g,p=f.m_sweep.c.y+l-d.m_sweep.c.y-j;
c=Math.sqrt(m*m+p*p);
m/=c;
p/=c;
c-=this.m_length;
c=e.Clamp(c,-b.b2_maxLinearCorrection,b.b2_maxLinearCorrection);
var s=-this.m_mass*c;
this.m_u.Set(m,p);
m=s*this.m_u.x;
p=s*this.m_u.y;
d.m_sweep.c.x-=d.m_invMass*m;
d.m_sweep.c.y-=d.m_invMass*p;
d.m_sweep.a-=d.m_invI*(g*p-j*m);
f.m_sweep.c.x+=f.m_invMass*m;
f.m_sweep.c.y+=f.m_invMass*p;
f.m_sweep.a+=f.m_invI*(n*p-l*m);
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
this.type=C.e_distanceJoint;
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
var l=this.m_localAnchorB.x-g.m_sweep.localCenter.x,p=this.m_localAnchorB.y-g.m_sweep.localCenter.y,e=d.col1.x*l+d.col2.x*p,p=d.col1.y*l+d.col2.y*p,l=e;
d=f.m_invMass;
var e=g.m_invMass,n=f.m_invI,r=g.m_invI,s=new c;
s.col1.x=d+e;
s.col2.x=0;
s.col1.y=0;
s.col2.y=d+e;
s.col1.x+=n*m*m;
s.col2.x+=-n*j*
m;
s.col1.y+=-n*j*m;
s.col2.y+=n*j*j;
s.col1.x+=r*p*p;
s.col2.x+=-r*l*p;
s.col1.y+=-r*l*p;
s.col2.y+=r*l*l;
s.GetInverse(this.m_linearMass);
this.m_angularMass=n+r;
0<this.m_angularMass&&(this.m_angularMass=1/this.m_angularMass);
b.warmStarting?(this.m_linearImpulse.x*=b.dtRatio,this.m_linearImpulse.y*=b.dtRatio,this.m_angularImpulse*=b.dtRatio,b=this.m_linearImpulse,f.m_linearVelocity.x-=d*b.x,f.m_linearVelocity.y-=d*b.y,f.m_angularVelocity-=n*(j*b.y-m*b.x+this.m_angularImpulse),g.m_linearVelocity.x+=e*b.x,
g.m_linearVelocity.y+=e*b.y,g.m_angularVelocity+=r*(l*b.y-p*b.x+this.m_angularImpulse)):(this.m_linearImpulse.SetZero(),this.m_angularImpulse=0)
};
g.prototype.SolveVelocityConstraints=function(b){
var c,d=0,g=this.m_bodyA,j=this.m_bodyB,m=g.m_linearVelocity,n=g.m_angularVelocity,l=j.m_linearVelocity,p=j.m_angularVelocity,s=g.m_invMass,r=j.m_invMass,v=g.m_invI,A=j.m_invI;
c=g.m_xf.R;
var z=this.m_localAnchorA.x-g.m_sweep.localCenter.x,B=this.m_localAnchorA.y-g.m_sweep.localCenter.y,d=c.col1.x*z+c.col2.x*
B,B=c.col1.y*z+c.col2.y*B,z=d;
c=j.m_xf.R;
var C=this.m_localAnchorB.x-j.m_sweep.localCenter.x,E=this.m_localAnchorB.y-j.m_sweep.localCenter.y,d=c.col1.x*C+c.col2.x*E,E=c.col1.y*C+c.col2.y*E,C=d,d=-this.m_angularMass*(p-n),F=this.m_angularImpulse;
c=b.dt*this.m_maxTorque;
this.m_angularImpulse=e.Clamp(this.m_angularImpulse+d,-c,c);
d=this.m_angularImpulse-F;
n-=v*d;
p+=A*d;
c=e.MulMV(this.m_linearMass,new f(-(l.x-p*E-m.x+n*B),-(l.y+p*C-m.y-n*z)));
d=this.m_linearImpulse.Copy();
this.m_linearImpulse.Add(c);

c=b.dt*this.m_maxForce;
this.m_linearImpulse.LengthSquared()>c*c&&(this.m_linearImpulse.Normalize(),this.m_linearImpulse.Multiply(c));
c=e.SubtractVV(this.m_linearImpulse,d);
m.x-=s*c.x;
m.y-=s*c.y;
n-=v*(z*c.y-B*c.x);
l.x+=r*c.x;
l.y+=r*c.y;
p+=A*(C*c.y-E*c.x);
g.m_angularVelocity=n;
j.m_angularVelocity=p
};
g.prototype.SolvePositionConstraints=function(){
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
this.type=C.e_frictionJoint;
this.maxTorque=this.maxForce=0
};
s.prototype.Initialize=function(b,c,d){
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
this.m_J=new B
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
c==C.e_revoluteJoint?(this.m_revolute1=b.joint1 instanceof P?b.joint1:null,this.m_groundAnchor1.SetV(this.m_revolute1.m_localAnchor1),this.m_localAnchor1.SetV(this.m_revolute1.m_localAnchor2),e=this.m_revolute1.GetJointAngle()):(this.m_prismatic1=b.joint1 instanceof O?b.joint1:null,
this.m_groundAnchor1.SetV(this.m_prismatic1.m_localAnchor1),this.m_localAnchor1.SetV(this.m_prismatic1.m_localAnchor2),e=this.m_prismatic1.GetJointTranslation());
this.m_ground2=b.joint2.GetBodyA();
this.m_bodyB=b.joint2.GetBodyB();
d==C.e_revoluteJoint?(this.m_revolute2=b.joint2 instanceof P?b.joint2:null,this.m_groundAnchor2.SetV(this.m_revolute2.m_localAnchor1),this.m_localAnchor2.SetV(this.m_revolute2.m_localAnchor2),f=this.m_revolute2.GetJointAngle()):(this.m_prismatic2=b.joint2 instanceof O?b.joint2:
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
Box2D.inherit(A,Box2D.Dynamics.Joints.b2JointDef);
A.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;

A.b2GearJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,arguments)
};
A.prototype.b2GearJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=C.e_gearJoint;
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
C.b2Joint=function(){
this.m_edgeA=new F;
this.m_edgeB=new F;
this.m_localCenterA=new f;
this.m_localCenterB=new f
};
C.prototype.GetType=function(){
return this.m_type
};
C.prototype.GetAnchorA=function(){
return null
};
C.prototype.GetAnchorB=function(){
return null
};
C.prototype.GetReactionForce=
function(){
return null
};
C.prototype.GetReactionTorque=function(){
return 0
};
C.prototype.GetBodyA=function(){
return this.m_bodyA
};
C.prototype.GetBodyB=function(){
return this.m_bodyB
};
C.prototype.GetNext=function(){
return this.m_next
};
C.prototype.GetUserData=function(){
return this.m_userData
};
C.prototype.SetUserData=function(b){
this.m_userData=b
};
C.prototype.IsActive=function(){
return this.m_bodyA.IsActive()&&this.m_bodyB.IsActive()
};
C.Create=function(b){
var c=null;
switch(b.type){
case C.e_distanceJoint:c=
new n(b instanceof m?b:null);
break;
case C.e_mouseJoint:c=new L(b instanceof M?b:null);
break;
case C.e_prismaticJoint:c=new O(b instanceof R?b:null);
break;
case C.e_revoluteJoint:c=new P(b instanceof Q?b:null);
break;
case C.e_pulleyJoint:c=new J(b instanceof ga?b:null);
break;
case C.e_gearJoint:c=new z(b instanceof A?b:null);
break;
case C.e_lineJoint:c=new v(b instanceof H?b:null);
break;
case C.e_weldJoint:c=new ba(b instanceof V?b:null);
break;
case C.e_frictionJoint:c=new g(b instanceof s?b:null)
}return c
};

C.Destroy=function(){

};
C.prototype.b2Joint=function(c){
b.b2Assert(c.bodyA!=c.bodyB);
this.m_type=c.type;
this.m_next=this.m_prev=null;
this.m_bodyA=c.bodyA;
this.m_bodyB=c.bodyB;
this.m_collideConnected=c.collideConnected;
this.m_islandFlag=!1;
this.m_userData=c.userData
};
C.prototype.InitVelocityConstraints=function(){

};
C.prototype.SolveVelocityConstraints=function(){

};
C.prototype.FinalizeVelocityConstraints=function(){

};
C.prototype.SolvePositionConstraints=function(){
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
this.type=C.e_unknownJoint;
this.bodyB=this.bodyA=this.userData=null;
this.collideConnected=!1
};
F.b2JointEdge=function(){

};
Box2D.inherit(v,Box2D.Dynamics.Joints.b2Joint);
v.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
v.b2LineJoint=function(){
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
v.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchor1)
};
v.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor2)
};
v.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);
return new f(b*(this.m_impulse.x*this.m_perp.x+(this.m_motorImpulse+this.m_impulse.y)*this.m_axis.x),b*(this.m_impulse.x*this.m_perp.y+
(this.m_motorImpulse+this.m_impulse.y)*this.m_axis.y))
};
v.prototype.GetReactionTorque=function(b){
void 0===b&&(b=0);
return b*this.m_impulse.y
};
v.prototype.GetJointTranslation=function(){
var b=this.m_bodyA,c=this.m_bodyB,d=b.GetWorldPoint(this.m_localAnchor1),e=c.GetWorldPoint(this.m_localAnchor2),c=e.x-d.x,d=e.y-d.y,b=b.GetWorldVector(this.m_localXAxis1);
return b.x*c+b.y*d
};
v.prototype.GetJointSpeed=function(){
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
v.prototype.IsLimitEnabled=function(){
return this.m_enableLimit
};
v.prototype.EnableLimit=function(b){
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_enableLimit=b
};
v.prototype.GetLowerLimit=function(){
return this.m_lowerTranslation
};
v.prototype.GetUpperLimit=function(){
return this.m_upperTranslation
};
v.prototype.SetLimits=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_lowerTranslation=b;
this.m_upperTranslation=
c
};
v.prototype.IsMotorEnabled=function(){
return this.m_enableMotor
};
v.prototype.EnableMotor=function(b){
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_enableMotor=b
};
v.prototype.SetMotorSpeed=function(b){
void 0===b&&(b=0);
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_motorSpeed=b
};
v.prototype.GetMotorSpeed=function(){
return this.m_motorSpeed
};
v.prototype.SetMaxMotorForce=function(b){
void 0===b&&(b=0);
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_maxMotorForce=
b
};
v.prototype.GetMaxMotorForce=function(){
return this.m_maxMotorForce
};
v.prototype.GetMotorForce=function(){
return this.m_motorImpulse
};
v.prototype.b2LineJoint=function(b){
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
this.m_limitState=C.e_inactiveLimit;
this.m_axis.SetZero();
this.m_perp.SetZero()
};
v.prototype.InitVelocityConstraints=function(c){
var d=this.m_bodyA,f=this.m_bodyB,g,j=0;
this.m_localCenterA.SetV(d.GetLocalCenter());
this.m_localCenterB.SetV(f.GetLocalCenter());
var m=d.GetTransform();
f.GetTransform();
g=d.m_xf.R;
var n=this.m_localAnchor1.x-
this.m_localCenterA.x,l=this.m_localAnchor1.y-this.m_localCenterA.y,j=g.col1.x*n+g.col2.x*l,l=g.col1.y*n+g.col2.y*l,n=j;
g=f.m_xf.R;
var p=this.m_localAnchor2.x-this.m_localCenterB.x,s=this.m_localAnchor2.y-this.m_localCenterB.y,j=g.col1.x*p+g.col2.x*s,s=g.col1.y*p+g.col2.y*s,p=j;
g=f.m_sweep.c.x+p-d.m_sweep.c.x-n;
j=f.m_sweep.c.y+s-d.m_sweep.c.y-l;
this.m_invMassA=d.m_invMass;
this.m_invMassB=f.m_invMass;
this.m_invIA=d.m_invI;
this.m_invIB=f.m_invI;
this.m_axis.SetV(e.MulMV(m.R,this.m_localXAxis1));
this.m_a1=
(g+n)*this.m_axis.y-(j+l)*this.m_axis.x;
this.m_a2=p*this.m_axis.y-s*this.m_axis.x;
this.m_motorMass=this.m_invMassA+this.m_invMassB+this.m_invIA*this.m_a1*this.m_a1+this.m_invIB*this.m_a2*this.m_a2;
this.m_motorMass=this.m_motorMass>Number.MIN_VALUE?1/this.m_motorMass:0;
this.m_perp.SetV(e.MulMV(m.R,this.m_localYAxis1));
this.m_s1=(g+n)*this.m_perp.y-(j+l)*this.m_perp.x;
this.m_s2=p*this.m_perp.y-s*this.m_perp.x;
m=this.m_invMassA;
n=this.m_invMassB;
l=this.m_invIA;
p=this.m_invIB;
this.m_K.col1.x=m+n+l*this.m_s1*
this.m_s1+p*this.m_s2*this.m_s2;
this.m_K.col1.y=l*this.m_s1*this.m_a1+p*this.m_s2*this.m_a2;
this.m_K.col2.x=this.m_K.col1.y;
this.m_K.col2.y=m+n+l*this.m_a1*this.m_a1+p*this.m_a2*this.m_a2;
this.m_enableLimit?(g=this.m_axis.x*g+this.m_axis.y*j,e.Abs(this.m_upperTranslation-this.m_lowerTranslation)<2*b.b2_linearSlop?this.m_limitState=C.e_equalLimits:g<=this.m_lowerTranslation?this.m_limitState!=C.e_atLowerLimit&&(this.m_limitState=C.e_atLowerLimit,this.m_impulse.y=0):g>=this.m_upperTranslation?this.m_limitState!=
C.e_atUpperLimit&&(this.m_limitState=C.e_atUpperLimit,this.m_impulse.y=0):(this.m_limitState=C.e_inactiveLimit,this.m_impulse.y=0)):this.m_limitState=C.e_inactiveLimit;
!1==this.m_enableMotor&&(this.m_motorImpulse=0);
c.warmStarting?(this.m_impulse.x*=c.dtRatio,this.m_impulse.y*=c.dtRatio,this.m_motorImpulse*=c.dtRatio,c=this.m_impulse.x*this.m_perp.x+(this.m_motorImpulse+this.m_impulse.y)*this.m_axis.x,g=this.m_impulse.x*this.m_perp.y+(this.m_motorImpulse+this.m_impulse.y)*this.m_axis.y,j=this.m_impulse.x*
this.m_s1+(this.m_motorImpulse+this.m_impulse.y)*this.m_a1,m=this.m_impulse.x*this.m_s2+(this.m_motorImpulse+this.m_impulse.y)*this.m_a2,d.m_linearVelocity.x-=this.m_invMassA*c,d.m_linearVelocity.y-=this.m_invMassA*g,d.m_angularVelocity-=this.m_invIA*j,f.m_linearVelocity.x+=this.m_invMassB*c,f.m_linearVelocity.y+=this.m_invMassB*g,f.m_angularVelocity+=this.m_invIB*m):(this.m_impulse.SetZero(),this.m_motorImpulse=0)
};
v.prototype.SolveVelocityConstraints=function(b){
var c=this.m_bodyA,d=this.m_bodyB,
g=c.m_linearVelocity,j=c.m_angularVelocity,m=d.m_linearVelocity,n=d.m_angularVelocity,l=0,p=0,s=0,r=0;
this.m_enableMotor&&this.m_limitState!=C.e_equalLimits&&(r=this.m_motorMass*(this.m_motorSpeed-(this.m_axis.x*(m.x-g.x)+this.m_axis.y*(m.y-g.y)+this.m_a2*n-this.m_a1*j)),l=this.m_motorImpulse,p=b.dt*this.m_maxMotorForce,this.m_motorImpulse=e.Clamp(this.m_motorImpulse+r,-p,p),r=this.m_motorImpulse-l,l=r*this.m_axis.x,p=r*this.m_axis.y,s=r*this.m_a1,r*=this.m_a2,g.x-=this.m_invMassA*l,g.y-=this.m_invMassA*
p,j-=this.m_invIA*s,m.x+=this.m_invMassB*l,m.y+=this.m_invMassB*p,n+=this.m_invIB*r);
p=this.m_perp.x*(m.x-g.x)+this.m_perp.y*(m.y-g.y)+this.m_s2*n-this.m_s1*j;
this.m_enableLimit&&this.m_limitState!=C.e_inactiveLimit?(s=this.m_axis.x*(m.x-g.x)+this.m_axis.y*(m.y-g.y)+this.m_a2*n-this.m_a1*j,l=this.m_impulse.Copy(),b=this.m_K.Solve(new f,-p,-s),this.m_impulse.Add(b),this.m_limitState==C.e_atLowerLimit?this.m_impulse.y=e.Max(this.m_impulse.y,0):this.m_limitState==C.e_atUpperLimit&&(this.m_impulse.y=
e.Min(this.m_impulse.y,0)),p=-p-(this.m_impulse.y-l.y)*this.m_K.col2.x,s=0!=this.m_K.col1.x?p/this.m_K.col1.x+l.x:l.x,this.m_impulse.x=s,b.x=this.m_impulse.x-l.x,b.y=this.m_impulse.y-l.y,l=b.x*this.m_perp.x+b.y*this.m_axis.x,p=b.x*this.m_perp.y+b.y*this.m_axis.y,s=b.x*this.m_s1+b.y*this.m_a1,r=b.x*this.m_s2+b.y*this.m_a2):(b=0!=this.m_K.col1.x?-p/this.m_K.col1.x:0,this.m_impulse.x+=b,l=b*this.m_perp.x,p=b*this.m_perp.y,s=b*this.m_s1,r=b*this.m_s2);
g.x-=this.m_invMassA*l;
g.y-=this.m_invMassA*p;
j-=
this.m_invIA*s;
m.x+=this.m_invMassB*l;
m.y+=this.m_invMassB*p;
n+=this.m_invIB*r;
c.m_linearVelocity.SetV(g);
c.m_angularVelocity=j;
d.m_linearVelocity.SetV(m);
d.m_angularVelocity=n
};
v.prototype.SolvePositionConstraints=function(){
var d=this.m_bodyA,g=this.m_bodyB,j=d.m_sweep.c,m=d.m_sweep.a,n=g.m_sweep.c,s=g.m_sweep.a,v,l=0,p=0,A=0,r=0,z=0,B=0,p=!1,C=0,E=c.FromAngle(m),A=c.FromAngle(s);
v=E;
var B=this.m_localAnchor1.x-this.m_localCenterA.x,F=this.m_localAnchor1.y-this.m_localCenterA.y,l=v.col1.x*B+v.col2.x*
F,F=v.col1.y*B+v.col2.y*F,B=l;
v=A;
A=this.m_localAnchor2.x-this.m_localCenterB.x;
r=this.m_localAnchor2.y-this.m_localCenterB.y;
l=v.col1.x*A+v.col2.x*r;
r=v.col1.y*A+v.col2.y*r;
A=l;
v=n.x+A-j.x-B;
l=n.y+r-j.y-F;
if(this.m_enableLimit){
this.m_axis=e.MulMV(E,this.m_localXAxis1);
this.m_a1=(v+B)*this.m_axis.y-(l+F)*this.m_axis.x;
this.m_a2=A*this.m_axis.y-r*this.m_axis.x;
var H=this.m_axis.x*v+this.m_axis.y*l;
e.Abs(this.m_upperTranslation-this.m_lowerTranslation)<2*b.b2_linearSlop?(C=e.Clamp(H,-b.b2_maxLinearCorrection,
b.b2_maxLinearCorrection),z=e.Abs(H),p=!0):H<=this.m_lowerTranslation?(C=e.Clamp(H-this.m_lowerTranslation+b.b2_linearSlop,-b.b2_maxLinearCorrection,0),z=this.m_lowerTranslation-H,p=!0):H>=this.m_upperTranslation&&(C=e.Clamp(H-this.m_upperTranslation+b.b2_linearSlop,0,b.b2_maxLinearCorrection),z=H-this.m_upperTranslation,p=!0)
}this.m_perp=e.MulMV(E,this.m_localYAxis1);
this.m_s1=(v+B)*this.m_perp.y-(l+F)*this.m_perp.x;
this.m_s2=A*this.m_perp.y-r*this.m_perp.x;
E=new f;
F=this.m_perp.x*v+this.m_perp.y*
l;
z=e.Max(z,e.Abs(F));
B=0;
p?(p=this.m_invMassA,A=this.m_invMassB,r=this.m_invIA,v=this.m_invIB,this.m_K.col1.x=p+A+r*this.m_s1*this.m_s1+v*this.m_s2*this.m_s2,this.m_K.col1.y=r*this.m_s1*this.m_a1+v*this.m_s2*this.m_a2,this.m_K.col2.x=this.m_K.col1.y,this.m_K.col2.y=p+A+r*this.m_a1*this.m_a1+v*this.m_a2*this.m_a2,this.m_K.Solve(E,-F,-C)):(p=this.m_invMassA,A=this.m_invMassB,r=this.m_invIA,v=this.m_invIB,C=p+A+r*this.m_s1*this.m_s1+v*this.m_s2*this.m_s2,E.x=0!=C?-F/C:0,E.y=0);
C=E.x*this.m_perp.x+E.y*
this.m_axis.x;
p=E.x*this.m_perp.y+E.y*this.m_axis.y;
F=E.x*this.m_s1+E.y*this.m_a1;
E=E.x*this.m_s2+E.y*this.m_a2;
j.x-=this.m_invMassA*C;
j.y-=this.m_invMassA*p;
m-=this.m_invIA*F;
n.x+=this.m_invMassB*C;
n.y+=this.m_invMassB*p;
s+=this.m_invIB*E;
d.m_sweep.a=m;
g.m_sweep.a=s;
d.SynchronizeTransform();
g.SynchronizeTransform();
return z<=b.b2_linearSlop&&B<=b.b2_angularSlop
};
Box2D.inherit(H,Box2D.Dynamics.Joints.b2JointDef);
H.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
H.b2LineJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,
arguments);
this.localAnchorA=new f;
this.localAnchorB=new f;
this.localAxisA=new f
};
H.prototype.b2LineJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=C.e_lineJoint;
this.localAxisA.Set(1,0);
this.enableLimit=!1;
this.upperTranslation=this.lowerTranslation=0;
this.enableMotor=!1;
this.motorSpeed=this.maxMotorForce=0
};
H.prototype.Initialize=function(b,c,d,e){
this.bodyA=b;
this.bodyB=c;
this.localAnchorA=this.bodyA.GetLocalPoint(d);
this.localAnchorB=this.bodyB.GetLocalPoint(d);
this.localAxisA=
this.bodyA.GetLocalVector(e)
};
Box2D.inherit(L,Box2D.Dynamics.Joints.b2Joint);
L.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
L.b2MouseJoint=function(){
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
L.prototype.GetAnchorA=function(){
return this.m_target
};
L.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor)
};

L.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);
return new f(b*this.m_impulse.x,b*this.m_impulse.y)
};
L.prototype.GetReactionTorque=function(){
return 0
};
L.prototype.GetTarget=function(){
return this.m_target
};
L.prototype.SetTarget=function(b){
!1==this.m_bodyB.IsAwake()&&this.m_bodyB.SetAwake(!0);
this.m_target=b
};
L.prototype.GetMaxForce=function(){
return this.m_maxForce
};
L.prototype.SetMaxForce=function(b){
void 0===b&&(b=0);
this.m_maxForce=b
};
L.prototype.GetFrequency=function(){
return this.m_frequencyHz
};

L.prototype.SetFrequency=function(b){
void 0===b&&(b=0);
this.m_frequencyHz=b
};
L.prototype.GetDampingRatio=function(){
return this.m_dampingRatio
};
L.prototype.SetDampingRatio=function(b){
void 0===b&&(b=0);
this.m_dampingRatio=b
};
L.prototype.b2MouseJoint=function(b){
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
L.prototype.InitVelocityConstraints=function(b){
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
L.prototype.SolveVelocityConstraints=function(b){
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
L.prototype.SolvePositionConstraints=function(){
return!0
};
Box2D.inherit(M,Box2D.Dynamics.Joints.b2JointDef);
M.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
M.b2MouseJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,arguments);
this.target=new f
};
M.prototype.b2MouseJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=C.e_mouseJoint;
this.maxForce=0;
this.frequencyHz=5;
this.dampingRatio=0.7
};
Box2D.inherit(O,Box2D.Dynamics.Joints.b2Joint);

O.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
O.b2PrismaticJoint=function(){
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
O.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchor1)
};
O.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor2)
};

O.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);
return new f(b*(this.m_impulse.x*this.m_perp.x+(this.m_motorImpulse+this.m_impulse.z)*this.m_axis.x),b*(this.m_impulse.x*this.m_perp.y+(this.m_motorImpulse+this.m_impulse.z)*this.m_axis.y))
};
O.prototype.GetReactionTorque=function(b){
void 0===b&&(b=0);
return b*this.m_impulse.y
};
O.prototype.GetJointTranslation=function(){
var b=this.m_bodyA,c=this.m_bodyB,d=b.GetWorldPoint(this.m_localAnchor1),e=c.GetWorldPoint(this.m_localAnchor2),c=e.x-d.x,
d=e.y-d.y,b=b.GetWorldVector(this.m_localXAxis1);
return b.x*c+b.y*d
};
O.prototype.GetJointSpeed=function(){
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
O.prototype.IsLimitEnabled=function(){
return this.m_enableLimit
};
O.prototype.EnableLimit=function(b){
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_enableLimit=b
};
O.prototype.GetLowerLimit=function(){
return this.m_lowerTranslation
};
O.prototype.GetUpperLimit=
function(){
return this.m_upperTranslation
};
O.prototype.SetLimits=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_lowerTranslation=b;
this.m_upperTranslation=c
};
O.prototype.IsMotorEnabled=function(){
return this.m_enableMotor
};
O.prototype.EnableMotor=function(b){
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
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
O.prototype.SetMaxMotorForce=function(b){
void 0===b&&(b=0);
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_maxMotorForce=b
};
O.prototype.GetMotorForce=function(){
return this.m_motorImpulse
};
O.prototype.b2PrismaticJoint=function(b){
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
this.m_limitState=C.e_inactiveLimit;
this.m_axis.SetZero();
this.m_perp.SetZero()
};
O.prototype.InitVelocityConstraints=function(c){
var d=this.m_bodyA,
f=this.m_bodyB,g,j=0;
this.m_localCenterA.SetV(d.GetLocalCenter());
this.m_localCenterB.SetV(f.GetLocalCenter());
var m=d.GetTransform();
f.GetTransform();
g=d.m_xf.R;
var n=this.m_localAnchor1.x-this.m_localCenterA.x,l=this.m_localAnchor1.y-this.m_localCenterA.y,j=g.col1.x*n+g.col2.x*l,l=g.col1.y*n+g.col2.y*l,n=j;
g=f.m_xf.R;
var p=this.m_localAnchor2.x-this.m_localCenterB.x,s=this.m_localAnchor2.y-this.m_localCenterB.y,j=g.col1.x*p+g.col2.x*s,s=g.col1.y*p+g.col2.y*s,p=j;
g=f.m_sweep.c.x+p-d.m_sweep.c.x-
n;
j=f.m_sweep.c.y+s-d.m_sweep.c.y-l;
this.m_invMassA=d.m_invMass;
this.m_invMassB=f.m_invMass;
this.m_invIA=d.m_invI;
this.m_invIB=f.m_invI;
this.m_axis.SetV(e.MulMV(m.R,this.m_localXAxis1));
this.m_a1=(g+n)*this.m_axis.y-(j+l)*this.m_axis.x;
this.m_a2=p*this.m_axis.y-s*this.m_axis.x;
this.m_motorMass=this.m_invMassA+this.m_invMassB+this.m_invIA*this.m_a1*this.m_a1+this.m_invIB*this.m_a2*this.m_a2;
this.m_motorMass>Number.MIN_VALUE&&(this.m_motorMass=1/this.m_motorMass);
this.m_perp.SetV(e.MulMV(m.R,this.m_localYAxis1));

this.m_s1=(g+n)*this.m_perp.y-(j+l)*this.m_perp.x;
this.m_s2=p*this.m_perp.y-s*this.m_perp.x;
m=this.m_invMassA;
n=this.m_invMassB;
l=this.m_invIA;
p=this.m_invIB;
this.m_K.col1.x=m+n+l*this.m_s1*this.m_s1+p*this.m_s2*this.m_s2;
this.m_K.col1.y=l*this.m_s1+p*this.m_s2;
this.m_K.col1.z=l*this.m_s1*this.m_a1+p*this.m_s2*this.m_a2;
this.m_K.col2.x=this.m_K.col1.y;
this.m_K.col2.y=l+p;
this.m_K.col2.z=l*this.m_a1+p*this.m_a2;
this.m_K.col3.x=this.m_K.col1.z;
this.m_K.col3.y=this.m_K.col2.z;
this.m_K.col3.z=m+n+l*this.m_a1*
this.m_a1+p*this.m_a2*this.m_a2;
this.m_enableLimit?(g=this.m_axis.x*g+this.m_axis.y*j,e.Abs(this.m_upperTranslation-this.m_lowerTranslation)<2*b.b2_linearSlop?this.m_limitState=C.e_equalLimits:g<=this.m_lowerTranslation?this.m_limitState!=C.e_atLowerLimit&&(this.m_limitState=C.e_atLowerLimit,this.m_impulse.z=0):g>=this.m_upperTranslation?this.m_limitState!=C.e_atUpperLimit&&(this.m_limitState=C.e_atUpperLimit,this.m_impulse.z=0):(this.m_limitState=C.e_inactiveLimit,this.m_impulse.z=0)):this.m_limitState=
C.e_inactiveLimit;
!1==this.m_enableMotor&&(this.m_motorImpulse=0);
c.warmStarting?(this.m_impulse.x*=c.dtRatio,this.m_impulse.y*=c.dtRatio,this.m_motorImpulse*=c.dtRatio,c=this.m_impulse.x*this.m_perp.x+(this.m_motorImpulse+this.m_impulse.z)*this.m_axis.x,g=this.m_impulse.x*this.m_perp.y+(this.m_motorImpulse+this.m_impulse.z)*this.m_axis.y,j=this.m_impulse.x*this.m_s1+this.m_impulse.y+(this.m_motorImpulse+this.m_impulse.z)*this.m_a1,m=this.m_impulse.x*this.m_s2+this.m_impulse.y+(this.m_motorImpulse+
this.m_impulse.z)*this.m_a2,d.m_linearVelocity.x-=this.m_invMassA*c,d.m_linearVelocity.y-=this.m_invMassA*g,d.m_angularVelocity-=this.m_invIA*j,f.m_linearVelocity.x+=this.m_invMassB*c,f.m_linearVelocity.y+=this.m_invMassB*g,f.m_angularVelocity+=this.m_invIB*m):(this.m_impulse.SetZero(),this.m_motorImpulse=0)
};
O.prototype.SolveVelocityConstraints=function(b){
var c=this.m_bodyA,d=this.m_bodyB,g=c.m_linearVelocity,m=c.m_angularVelocity,n=d.m_linearVelocity,s=d.m_angularVelocity,l=0,p=0,v=0,r=0;
this.m_enableMotor&&
this.m_limitState!=C.e_equalLimits&&(r=this.m_motorMass*(this.m_motorSpeed-(this.m_axis.x*(n.x-g.x)+this.m_axis.y*(n.y-g.y)+this.m_a2*s-this.m_a1*m)),l=this.m_motorImpulse,b=b.dt*this.m_maxMotorForce,this.m_motorImpulse=e.Clamp(this.m_motorImpulse+r,-b,b),r=this.m_motorImpulse-l,l=r*this.m_axis.x,p=r*this.m_axis.y,v=r*this.m_a1,r*=this.m_a2,g.x-=this.m_invMassA*l,g.y-=this.m_invMassA*p,m-=this.m_invIA*v,n.x+=this.m_invMassB*l,n.y+=this.m_invMassB*p,s+=this.m_invIB*r);
v=this.m_perp.x*(n.x-g.x)+this.m_perp.y*
(n.y-g.y)+this.m_s2*s-this.m_s1*m;
p=s-m;
this.m_enableLimit&&this.m_limitState!=C.e_inactiveLimit?(b=this.m_axis.x*(n.x-g.x)+this.m_axis.y*(n.y-g.y)+this.m_a2*s-this.m_a1*m,l=this.m_impulse.Copy(),b=this.m_K.Solve33(new j,-v,-p,-b),this.m_impulse.Add(b),this.m_limitState==C.e_atLowerLimit?this.m_impulse.z=e.Max(this.m_impulse.z,0):this.m_limitState==C.e_atUpperLimit&&(this.m_impulse.z=e.Min(this.m_impulse.z,0)),v=-v-(this.m_impulse.z-l.z)*this.m_K.col3.x,p=-p-(this.m_impulse.z-l.z)*this.m_K.col3.y,
p=this.m_K.Solve22(new f,v,p),p.x+=l.x,p.y+=l.y,this.m_impulse.x=p.x,this.m_impulse.y=p.y,b.x=this.m_impulse.x-l.x,b.y=this.m_impulse.y-l.y,b.z=this.m_impulse.z-l.z,l=b.x*this.m_perp.x+b.z*this.m_axis.x,p=b.x*this.m_perp.y+b.z*this.m_axis.y,v=b.x*this.m_s1+b.y+b.z*this.m_a1,r=b.x*this.m_s2+b.y+b.z*this.m_a2):(b=this.m_K.Solve22(new f,-v,-p),this.m_impulse.x+=b.x,this.m_impulse.y+=b.y,l=b.x*this.m_perp.x,p=b.x*this.m_perp.y,v=b.x*this.m_s1+b.y,r=b.x*this.m_s2+b.y);
g.x-=this.m_invMassA*l;
g.y-=this.m_invMassA*
p;
m-=this.m_invIA*v;
n.x+=this.m_invMassB*l;
n.y+=this.m_invMassB*p;
s+=this.m_invIB*r;
c.m_linearVelocity.SetV(g);
c.m_angularVelocity=m;
d.m_linearVelocity.SetV(n);
d.m_angularVelocity=s
};
O.prototype.SolvePositionConstraints=function(){
var d=this.m_bodyA,g=this.m_bodyB,m=d.m_sweep.c,n=d.m_sweep.a,s=g.m_sweep.c,v=g.m_sweep.a,A,l=0,p=0,z=0,r=0,B=0,p=!1,C=0,E=c.FromAngle(n),F=c.FromAngle(v);
A=E;
var B=this.m_localAnchor1.x-this.m_localCenterA.x,H=this.m_localAnchor1.y-this.m_localCenterA.y,l=A.col1.x*B+A.col2.x*
H,H=A.col1.y*B+A.col2.y*H,B=l;
A=F;
F=this.m_localAnchor2.x-this.m_localCenterB.x;
z=this.m_localAnchor2.y-this.m_localCenterB.y;
l=A.col1.x*F+A.col2.x*z;
z=A.col1.y*F+A.col2.y*z;
F=l;
A=s.x+F-m.x-B;
l=s.y+z-m.y-H;
if(this.m_enableLimit){
this.m_axis=e.MulMV(E,this.m_localXAxis1);
this.m_a1=(A+B)*this.m_axis.y-(l+H)*this.m_axis.x;
this.m_a2=F*this.m_axis.y-z*this.m_axis.x;
var J=this.m_axis.x*A+this.m_axis.y*l;
e.Abs(this.m_upperTranslation-this.m_lowerTranslation)<2*b.b2_linearSlop?(C=e.Clamp(J,-b.b2_maxLinearCorrection,
b.b2_maxLinearCorrection),r=e.Abs(J),p=!0):J<=this.m_lowerTranslation?(C=e.Clamp(J-this.m_lowerTranslation+b.b2_linearSlop,-b.b2_maxLinearCorrection,0),r=this.m_lowerTranslation-J,p=!0):J>=this.m_upperTranslation&&(C=e.Clamp(J-this.m_upperTranslation+b.b2_linearSlop,0,b.b2_maxLinearCorrection),r=J-this.m_upperTranslation,p=!0)
}this.m_perp=e.MulMV(E,this.m_localYAxis1);
this.m_s1=(A+B)*this.m_perp.y-(l+H)*this.m_perp.x;
this.m_s2=F*this.m_perp.y-z*this.m_perp.x;
E=new j;
H=this.m_perp.x*A+this.m_perp.y*
l;
F=v-n-this.m_refAngle;
r=e.Max(r,e.Abs(H));
B=e.Abs(F);
p?(p=this.m_invMassA,z=this.m_invMassB,A=this.m_invIA,l=this.m_invIB,this.m_K.col1.x=p+z+A*this.m_s1*this.m_s1+l*this.m_s2*this.m_s2,this.m_K.col1.y=A*this.m_s1+l*this.m_s2,this.m_K.col1.z=A*this.m_s1*this.m_a1+l*this.m_s2*this.m_a2,this.m_K.col2.x=this.m_K.col1.y,this.m_K.col2.y=A+l,this.m_K.col2.z=A*this.m_a1+l*this.m_a2,this.m_K.col3.x=this.m_K.col1.z,this.m_K.col3.y=this.m_K.col2.z,this.m_K.col3.z=p+z+A*this.m_a1*this.m_a1+l*this.m_a2*this.m_a2,
this.m_K.Solve33(E,-H,-F,-C)):(p=this.m_invMassA,z=this.m_invMassB,A=this.m_invIA,l=this.m_invIB,C=A*this.m_s1+l*this.m_s2,J=A+l,this.m_K.col1.Set(p+z+A*this.m_s1*this.m_s1+l*this.m_s2*this.m_s2,C,0),this.m_K.col2.Set(C,J,0),C=this.m_K.Solve22(new f,-H,-F),E.x=C.x,E.y=C.y,E.z=0);
C=E.x*this.m_perp.x+E.z*this.m_axis.x;
p=E.x*this.m_perp.y+E.z*this.m_axis.y;
H=E.x*this.m_s1+E.y+E.z*this.m_a1;
E=E.x*this.m_s2+E.y+E.z*this.m_a2;
m.x-=this.m_invMassA*C;
m.y-=this.m_invMassA*p;
n-=this.m_invIA*H;
s.x+=this.m_invMassB*
C;
s.y+=this.m_invMassB*p;
v+=this.m_invIB*E;
d.m_sweep.a=n;
g.m_sweep.a=v;
d.SynchronizeTransform();
g.SynchronizeTransform();
return r<=b.b2_linearSlop&&B<=b.b2_angularSlop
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

this.type=C.e_prismaticJoint;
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
Box2D.inherit(J,Box2D.Dynamics.Joints.b2Joint);

J.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
J.b2PulleyJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.m_groundAnchor1=new f;
this.m_groundAnchor2=new f;
this.m_localAnchor1=new f;
this.m_localAnchor2=new f;
this.m_u1=new f;
this.m_u2=new f
};
J.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchor1)
};
J.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor2)
};
J.prototype.GetReactionForce=function(b){
void 0===
b&&(b=0);
return new f(b*this.m_impulse*this.m_u2.x,b*this.m_impulse*this.m_u2.y)
};
J.prototype.GetReactionTorque=function(){
return 0
};
J.prototype.GetGroundAnchorA=function(){
var b=this.m_ground.m_xf.position.Copy();
b.Add(this.m_groundAnchor1);
return b
};
J.prototype.GetGroundAnchorB=function(){
var b=this.m_ground.m_xf.position.Copy();
b.Add(this.m_groundAnchor2);
return b
};
J.prototype.GetLength1=function(){
var b=this.m_bodyA.GetWorldPoint(this.m_localAnchor1),c=b.x-(this.m_ground.m_xf.position.x+this.m_groundAnchor1.x),
b=b.y-(this.m_ground.m_xf.position.y+this.m_groundAnchor1.y);
return Math.sqrt(c*c+b*b)
};
J.prototype.GetLength2=function(){
var b=this.m_bodyB.GetWorldPoint(this.m_localAnchor2),c=b.x-(this.m_ground.m_xf.position.x+this.m_groundAnchor2.x),b=b.y-(this.m_ground.m_xf.position.y+this.m_groundAnchor2.y);
return Math.sqrt(c*c+b*b)
};
J.prototype.GetRatio=function(){
return this.m_ratio
};
J.prototype.b2PulleyJoint=function(b){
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
this.m_maxLength1=e.Min(b.maxLengthA,this.m_constant-this.m_ratio*J.b2_minPulleyLength);

this.m_maxLength2=e.Min(b.maxLengthB,(this.m_constant-J.b2_minPulleyLength)/this.m_ratio);
this.m_limitImpulse2=this.m_limitImpulse1=this.m_impulse=0
};
J.prototype.InitVelocityConstraints=function(c){
var d=this.m_bodyA,e=this.m_bodyB,f;
f=d.m_xf.R;
var g=this.m_localAnchor1.x-d.m_sweep.localCenter.x,j=this.m_localAnchor1.y-d.m_sweep.localCenter.y,m=f.col1.x*g+f.col2.x*j,j=f.col1.y*g+f.col2.y*j,g=m;
f=e.m_xf.R;
var l=this.m_localAnchor2.x-e.m_sweep.localCenter.x,p=this.m_localAnchor2.y-e.m_sweep.localCenter.y,
m=f.col1.x*l+f.col2.x*p,p=f.col1.y*l+f.col2.y*p,l=m;
f=e.m_sweep.c.x+l;
var m=e.m_sweep.c.y+p,n=this.m_ground.m_xf.position.x+this.m_groundAnchor2.x,r=this.m_ground.m_xf.position.y+this.m_groundAnchor2.y;
this.m_u1.Set(d.m_sweep.c.x+g-(this.m_ground.m_xf.position.x+this.m_groundAnchor1.x),d.m_sweep.c.y+j-(this.m_ground.m_xf.position.y+this.m_groundAnchor1.y));
this.m_u2.Set(f-n,m-r);
f=this.m_u1.Length();
m=this.m_u2.Length();
f>b.b2_linearSlop?this.m_u1.Multiply(1/f):this.m_u1.SetZero();
m>b.b2_linearSlop?
this.m_u2.Multiply(1/m):this.m_u2.SetZero();
0<this.m_constant-f-this.m_ratio*m?(this.m_state=C.e_inactiveLimit,this.m_impulse=0):this.m_state=C.e_atUpperLimit;
f<this.m_maxLength1?(this.m_limitState1=C.e_inactiveLimit,this.m_limitImpulse1=0):this.m_limitState1=C.e_atUpperLimit;
m<this.m_maxLength2?(this.m_limitState2=C.e_inactiveLimit,this.m_limitImpulse2=0):this.m_limitState2=C.e_atUpperLimit;
f=g*this.m_u1.y-j*this.m_u1.x;
m=l*this.m_u2.y-p*this.m_u2.x;
this.m_limitMass1=d.m_invMass+d.m_invI*f*f;
this.m_limitMass2=
e.m_invMass+e.m_invI*m*m;
this.m_pulleyMass=this.m_limitMass1+this.m_ratio*this.m_ratio*this.m_limitMass2;
this.m_limitMass1=1/this.m_limitMass1;
this.m_limitMass2=1/this.m_limitMass2;
this.m_pulleyMass=1/this.m_pulleyMass;
c.warmStarting?(this.m_impulse*=c.dtRatio,this.m_limitImpulse1*=c.dtRatio,this.m_limitImpulse2*=c.dtRatio,c=(-this.m_impulse-this.m_limitImpulse1)*this.m_u1.x,f=(-this.m_impulse-this.m_limitImpulse1)*this.m_u1.y,m=(-this.m_ratio*this.m_impulse-this.m_limitImpulse2)*this.m_u2.x,n=(-this.m_ratio*
this.m_impulse-this.m_limitImpulse2)*this.m_u2.y,d.m_linearVelocity.x+=d.m_invMass*c,d.m_linearVelocity.y+=d.m_invMass*f,d.m_angularVelocity+=d.m_invI*(g*f-j*c),e.m_linearVelocity.x+=e.m_invMass*m,e.m_linearVelocity.y+=e.m_invMass*n,e.m_angularVelocity+=e.m_invI*(l*n-p*m)):this.m_limitImpulse2=this.m_limitImpulse1=this.m_impulse=0
};
J.prototype.SolveVelocityConstraints=function(){
var b=this.m_bodyA,c=this.m_bodyB,d;
d=b.m_xf.R;
var f=this.m_localAnchor1.x-b.m_sweep.localCenter.x,g=this.m_localAnchor1.y-
b.m_sweep.localCenter.y,j=d.col1.x*f+d.col2.x*g,g=d.col1.y*f+d.col2.y*g,f=j;
d=c.m_xf.R;
var m=this.m_localAnchor2.x-c.m_sweep.localCenter.x,l=this.m_localAnchor2.y-c.m_sweep.localCenter.y,j=d.col1.x*m+d.col2.x*l,l=d.col1.y*m+d.col2.y*l,m=j,n=0,s=0;
this.m_state==C.e_atUpperLimit&&(d=b.m_linearVelocity.x+-b.m_angularVelocity*g,j=b.m_linearVelocity.y+b.m_angularVelocity*f,n=c.m_linearVelocity.x+-c.m_angularVelocity*l,s=c.m_linearVelocity.y+c.m_angularVelocity*m,d=-(this.m_u1.x*d+this.m_u1.y*j)-this.m_ratio*
(this.m_u2.x*n+this.m_u2.y*s),s=this.m_pulleyMass*-d,d=this.m_impulse,this.m_impulse=e.Max(0,this.m_impulse+s),s=this.m_impulse-d,d=-s*this.m_u1.x,j=-s*this.m_u1.y,n=-this.m_ratio*s*this.m_u2.x,s=-this.m_ratio*s*this.m_u2.y,b.m_linearVelocity.x+=b.m_invMass*d,b.m_linearVelocity.y+=b.m_invMass*j,b.m_angularVelocity+=b.m_invI*(f*j-g*d),c.m_linearVelocity.x+=c.m_invMass*n,c.m_linearVelocity.y+=c.m_invMass*s,c.m_angularVelocity+=c.m_invI*(m*s-l*n));
this.m_limitState1==C.e_atUpperLimit&&(d=b.m_linearVelocity.x+
-b.m_angularVelocity*g,j=b.m_linearVelocity.y+b.m_angularVelocity*f,d=-(this.m_u1.x*d+this.m_u1.y*j),s=-this.m_limitMass1*d,d=this.m_limitImpulse1,this.m_limitImpulse1=e.Max(0,this.m_limitImpulse1+s),s=this.m_limitImpulse1-d,d=-s*this.m_u1.x,j=-s*this.m_u1.y,b.m_linearVelocity.x+=b.m_invMass*d,b.m_linearVelocity.y+=b.m_invMass*j,b.m_angularVelocity+=b.m_invI*(f*j-g*d));
this.m_limitState2==C.e_atUpperLimit&&(n=c.m_linearVelocity.x+-c.m_angularVelocity*l,s=c.m_linearVelocity.y+c.m_angularVelocity*m,
d=-(this.m_u2.x*n+this.m_u2.y*s),s=-this.m_limitMass2*d,d=this.m_limitImpulse2,this.m_limitImpulse2=e.Max(0,this.m_limitImpulse2+s),s=this.m_limitImpulse2-d,n=-s*this.m_u2.x,s=-s*this.m_u2.y,c.m_linearVelocity.x+=c.m_invMass*n,c.m_linearVelocity.y+=c.m_invMass*s,c.m_angularVelocity+=c.m_invI*(m*s-l*n))
};
J.prototype.SolvePositionConstraints=function(){
var c=this.m_bodyA,d=this.m_bodyB,f,g=this.m_ground.m_xf.position.x+this.m_groundAnchor1.x,j=this.m_ground.m_xf.position.y+this.m_groundAnchor1.y,m=
this.m_ground.m_xf.position.x+this.m_groundAnchor2.x,n=this.m_ground.m_xf.position.y+this.m_groundAnchor2.y,l=0,p=0,s=0,r=0,v=0,A=0,z=0,B=0;
this.m_state==C.e_atUpperLimit&&(f=c.m_xf.R,l=this.m_localAnchor1.x-c.m_sweep.localCenter.x,p=this.m_localAnchor1.y-c.m_sweep.localCenter.y,v=f.col1.x*l+f.col2.x*p,p=f.col1.y*l+f.col2.y*p,l=v,f=d.m_xf.R,s=this.m_localAnchor2.x-d.m_sweep.localCenter.x,r=this.m_localAnchor2.y-d.m_sweep.localCenter.y,v=f.col1.x*s+f.col2.x*r,r=f.col1.y*s+f.col2.y*r,s=v,f=c.m_sweep.c.x+
l,v=c.m_sweep.c.y+p,A=d.m_sweep.c.x+s,z=d.m_sweep.c.y+r,this.m_u1.Set(f-g,v-j),this.m_u2.Set(A-m,z-n),f=this.m_u1.Length(),v=this.m_u2.Length(),f>b.b2_linearSlop?this.m_u1.Multiply(1/f):this.m_u1.SetZero(),v>b.b2_linearSlop?this.m_u2.Multiply(1/v):this.m_u2.SetZero(),f=this.m_constant-f-this.m_ratio*v,B=e.Max(B,-f),f=e.Clamp(f+b.b2_linearSlop,-b.b2_maxLinearCorrection,0),z=-this.m_pulleyMass*f,f=-z*this.m_u1.x,v=-z*this.m_u1.y,A=-this.m_ratio*z*this.m_u2.x,z=-this.m_ratio*z*this.m_u2.y,c.m_sweep.c.x+=
c.m_invMass*f,c.m_sweep.c.y+=c.m_invMass*v,c.m_sweep.a+=c.m_invI*(l*v-p*f),d.m_sweep.c.x+=d.m_invMass*A,d.m_sweep.c.y+=d.m_invMass*z,d.m_sweep.a+=d.m_invI*(s*z-r*A),c.SynchronizeTransform(),d.SynchronizeTransform());
this.m_limitState1==C.e_atUpperLimit&&(f=c.m_xf.R,l=this.m_localAnchor1.x-c.m_sweep.localCenter.x,p=this.m_localAnchor1.y-c.m_sweep.localCenter.y,v=f.col1.x*l+f.col2.x*p,p=f.col1.y*l+f.col2.y*p,l=v,f=c.m_sweep.c.x+l,v=c.m_sweep.c.y+p,this.m_u1.Set(f-g,v-j),f=this.m_u1.Length(),f>b.b2_linearSlop?
(this.m_u1.x*=1/f,this.m_u1.y*=1/f):this.m_u1.SetZero(),f=this.m_maxLength1-f,B=e.Max(B,-f),f=e.Clamp(f+b.b2_linearSlop,-b.b2_maxLinearCorrection,0),z=-this.m_limitMass1*f,f=-z*this.m_u1.x,v=-z*this.m_u1.y,c.m_sweep.c.x+=c.m_invMass*f,c.m_sweep.c.y+=c.m_invMass*v,c.m_sweep.a+=c.m_invI*(l*v-p*f),c.SynchronizeTransform());
this.m_limitState2==C.e_atUpperLimit&&(f=d.m_xf.R,s=this.m_localAnchor2.x-d.m_sweep.localCenter.x,r=this.m_localAnchor2.y-d.m_sweep.localCenter.y,v=f.col1.x*s+f.col2.x*r,r=f.col1.y*
s+f.col2.y*r,s=v,A=d.m_sweep.c.x+s,z=d.m_sweep.c.y+r,this.m_u2.Set(A-m,z-n),v=this.m_u2.Length(),v>b.b2_linearSlop?(this.m_u2.x*=1/v,this.m_u2.y*=1/v):this.m_u2.SetZero(),f=this.m_maxLength2-v,B=e.Max(B,-f),f=e.Clamp(f+b.b2_linearSlop,-b.b2_maxLinearCorrection,0),z=-this.m_limitMass2*f,A=-z*this.m_u2.x,z=-z*this.m_u2.y,d.m_sweep.c.x+=d.m_invMass*A,d.m_sweep.c.y+=d.m_invMass*z,d.m_sweep.a+=d.m_invI*(s*z-r*A),d.SynchronizeTransform());
return B<b.b2_linearSlop
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.Joints.b2PulleyJoint.b2_minPulleyLength=
2
});
Box2D.inherit(ga,Box2D.Dynamics.Joints.b2JointDef);
ga.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
ga.b2PulleyJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,arguments);
this.groundAnchorA=new f;
this.groundAnchorB=new f;
this.localAnchorA=new f;
this.localAnchorB=new f
};
ga.prototype.b2PulleyJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=C.e_pulleyJoint;
this.groundAnchorA.Set(-1,1);
this.groundAnchorB.Set(1,1);
this.localAnchorA.Set(-1,0);

this.localAnchorB.Set(1,0);
this.maxLengthB=this.lengthB=this.maxLengthA=this.lengthA=0;
this.ratio=1;
this.collideConnected=!0
};
ga.prototype.Initialize=function(b,c,d,e,f,g,j){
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
this.maxLengthA=j-this.ratio*J.b2_minPulleyLength;
this.maxLengthB=(j-J.b2_minPulleyLength)/this.ratio
};
Box2D.inherit(P,Box2D.Dynamics.Joints.b2Joint);
P.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
P.b2RevoluteJoint=function(){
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
P.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchor1)
};
P.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor2)
};
P.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);
return new f(b*this.m_impulse.x,b*this.m_impulse.y)
};
P.prototype.GetReactionTorque=function(b){
void 0===b&&(b=0);
return b*this.m_impulse.z
};
P.prototype.GetJointAngle=function(){
return this.m_bodyB.m_sweep.a-this.m_bodyA.m_sweep.a-this.m_referenceAngle
};
P.prototype.GetJointSpeed=
function(){
return this.m_bodyB.m_angularVelocity-this.m_bodyA.m_angularVelocity
};
P.prototype.IsLimitEnabled=function(){
return this.m_enableLimit
};
P.prototype.EnableLimit=function(b){
this.m_enableLimit=b
};
P.prototype.GetLowerLimit=function(){
return this.m_lowerAngle
};
P.prototype.GetUpperLimit=function(){
return this.m_upperAngle
};
P.prototype.SetLimits=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
this.m_lowerAngle=b;
this.m_upperAngle=c
};
P.prototype.IsMotorEnabled=function(){
this.m_bodyA.SetAwake(!0);

this.m_bodyB.SetAwake(!0);
return this.m_enableMotor
};
P.prototype.EnableMotor=function(b){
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
P.prototype.SetMaxMotorTorque=function(b){
void 0===b&&(b=0);
this.m_maxMotorTorque=b
};
P.prototype.GetMotorTorque=function(){
return this.m_maxMotorTorque
};
P.prototype.b2RevoluteJoint=function(b){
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
this.m_limitState=C.e_inactiveLimit
};
P.prototype.InitVelocityConstraints=function(c){
var d=this.m_bodyA,f=this.m_bodyB,g,j=0;
g=d.m_xf.R;

var m=this.m_localAnchor1.x-d.m_sweep.localCenter.x,n=this.m_localAnchor1.y-d.m_sweep.localCenter.y,j=g.col1.x*m+g.col2.x*n,n=g.col1.y*m+g.col2.y*n,m=j;
g=f.m_xf.R;
var l=this.m_localAnchor2.x-f.m_sweep.localCenter.x,p=this.m_localAnchor2.y-f.m_sweep.localCenter.y,j=g.col1.x*l+g.col2.x*p,p=g.col1.y*l+g.col2.y*p,l=j;
g=d.m_invMass;
var j=f.m_invMass,s=d.m_invI,r=f.m_invI;
this.m_mass.col1.x=g+j+n*n*s+p*p*r;
this.m_mass.col2.x=-n*m*s-p*l*r;
this.m_mass.col3.x=-n*s-p*r;
this.m_mass.col1.y=this.m_mass.col2.x;

this.m_mass.col2.y=g+j+m*m*s+l*l*r;
this.m_mass.col3.y=m*s+l*r;
this.m_mass.col1.z=this.m_mass.col3.x;
this.m_mass.col2.z=this.m_mass.col3.y;
this.m_mass.col3.z=s+r;
this.m_motorMass=1/(s+r);
!1==this.m_enableMotor&&(this.m_motorImpulse=0);
if(this.m_enableLimit){
var v=f.m_sweep.a-d.m_sweep.a-this.m_referenceAngle;
e.Abs(this.m_upperAngle-this.m_lowerAngle)<2*b.b2_angularSlop?this.m_limitState=C.e_equalLimits:v<=this.m_lowerAngle?(this.m_limitState!=C.e_atLowerLimit&&(this.m_impulse.z=0),this.m_limitState=
C.e_atLowerLimit):v>=this.m_upperAngle?(this.m_limitState!=C.e_atUpperLimit&&(this.m_impulse.z=0),this.m_limitState=C.e_atUpperLimit):(this.m_limitState=C.e_inactiveLimit,this.m_impulse.z=0)
}else this.m_limitState=C.e_inactiveLimit;
c.warmStarting?(this.m_impulse.x*=c.dtRatio,this.m_impulse.y*=c.dtRatio,this.m_motorImpulse*=c.dtRatio,c=this.m_impulse.x,v=this.m_impulse.y,d.m_linearVelocity.x-=g*c,d.m_linearVelocity.y-=g*v,d.m_angularVelocity-=s*(m*v-n*c+this.m_motorImpulse+this.m_impulse.z),f.m_linearVelocity.x+=
j*c,f.m_linearVelocity.y+=j*v,f.m_angularVelocity+=r*(l*v-p*c+this.m_motorImpulse+this.m_impulse.z)):(this.m_impulse.SetZero(),this.m_motorImpulse=0)
};
P.prototype.SolveVelocityConstraints=function(b){
var c=this.m_bodyA,d=this.m_bodyB,f=0,g=0,j=0,m=0,l=0,n=c.m_linearVelocity,s=c.m_angularVelocity,r=d.m_linearVelocity,v=d.m_angularVelocity,A=c.m_invMass,z=d.m_invMass,B=c.m_invI,E=d.m_invI;
this.m_enableMotor&&this.m_limitState!=C.e_equalLimits&&(g=this.m_motorMass*-(v-s-this.m_motorSpeed),j=this.m_motorImpulse,
m=b.dt*this.m_maxMotorTorque,this.m_motorImpulse=e.Clamp(this.m_motorImpulse+g,-m,m),g=this.m_motorImpulse-j,s-=B*g,v+=E*g);
if(this.m_enableLimit&&this.m_limitState!=C.e_inactiveLimit){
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
b=r.x+-v*l-n.x- -s*j;
var F=r.y+v*m-n.y-s*g;
this.m_mass.Solve33(this.impulse3,-b,-F,-(v-s));
this.m_limitState==C.e_equalLimits?this.m_impulse.Add(this.impulse3):this.m_limitState==C.e_atLowerLimit?(f=this.m_impulse.z+this.impulse3.z,0>f&&(this.m_mass.Solve22(this.reduced,-b,-F),this.impulse3.x=this.reduced.x,this.impulse3.y=this.reduced.y,this.impulse3.z=-this.m_impulse.z,this.m_impulse.x+=this.reduced.x,this.m_impulse.y+=this.reduced.y,this.m_impulse.z=0)):this.m_limitState==C.e_atUpperLimit&&(f=
this.m_impulse.z+this.impulse3.z,0<f&&(this.m_mass.Solve22(this.reduced,-b,-F),this.impulse3.x=this.reduced.x,this.impulse3.y=this.reduced.y,this.impulse3.z=-this.m_impulse.z,this.m_impulse.x+=this.reduced.x,this.m_impulse.y+=this.reduced.y,this.m_impulse.z=0));
n.x-=A*this.impulse3.x;
n.y-=A*this.impulse3.y;
s-=B*(g*this.impulse3.y-j*this.impulse3.x+this.impulse3.z);
r.x+=z*this.impulse3.x;
r.y+=z*this.impulse3.y;
v+=E*(m*this.impulse3.y-l*this.impulse3.x+this.impulse3.z)
}else b=c.m_xf.R,g=this.m_localAnchor1.x-
c.m_sweep.localCenter.x,j=this.m_localAnchor1.y-c.m_sweep.localCenter.y,f=b.col1.x*g+b.col2.x*j,j=b.col1.y*g+b.col2.y*j,g=f,b=d.m_xf.R,m=this.m_localAnchor2.x-d.m_sweep.localCenter.x,l=this.m_localAnchor2.y-d.m_sweep.localCenter.y,f=b.col1.x*m+b.col2.x*l,l=b.col1.y*m+b.col2.y*l,m=f,this.m_mass.Solve22(this.impulse2,-(r.x+-v*l-n.x- -s*j),-(r.y+v*m-n.y-s*g)),this.m_impulse.x+=this.impulse2.x,this.m_impulse.y+=this.impulse2.y,n.x-=A*this.impulse2.x,n.y-=A*this.impulse2.y,s-=B*(g*this.impulse2.y-j*this.impulse2.x),
r.x+=z*this.impulse2.x,r.y+=z*this.impulse2.y,v+=E*(m*this.impulse2.y-l*this.impulse2.x);
c.m_linearVelocity.SetV(n);
c.m_angularVelocity=s;
d.m_linearVelocity.SetV(r);
d.m_angularVelocity=v
};
P.prototype.SolvePositionConstraints=function(){
var c=0,d,f=this.m_bodyA,g=this.m_bodyB,j=0,m=0,n=0,l=0;
if(this.m_enableLimit&&this.m_limitState!=C.e_inactiveLimit){
var c=g.m_sweep.a-f.m_sweep.a-this.m_referenceAngle,p=0;
this.m_limitState==C.e_equalLimits?(c=e.Clamp(c-this.m_lowerAngle,-b.b2_maxAngularCorrection,
b.b2_maxAngularCorrection),p=-this.m_motorMass*c,j=e.Abs(c)):this.m_limitState==C.e_atLowerLimit?(c-=this.m_lowerAngle,j=-c,c=e.Clamp(c+b.b2_angularSlop,-b.b2_maxAngularCorrection,0),p=-this.m_motorMass*c):this.m_limitState==C.e_atUpperLimit&&(j=c-=this.m_upperAngle,c=e.Clamp(c-b.b2_angularSlop,0,b.b2_maxAngularCorrection),p=-this.m_motorMass*c);
f.m_sweep.a-=f.m_invI*p;
g.m_sweep.a+=g.m_invI*p;
f.SynchronizeTransform();
g.SynchronizeTransform()
}d=f.m_xf.R;
p=this.m_localAnchor1.x-f.m_sweep.localCenter.x;

c=this.m_localAnchor1.y-f.m_sweep.localCenter.y;
m=d.col1.x*p+d.col2.x*c;
c=d.col1.y*p+d.col2.y*c;
p=m;
d=g.m_xf.R;
var s=this.m_localAnchor2.x-g.m_sweep.localCenter.x,r=this.m_localAnchor2.y-g.m_sweep.localCenter.y,m=d.col1.x*s+d.col2.x*r,r=d.col1.y*s+d.col2.y*r,s=m,n=g.m_sweep.c.x+s-f.m_sweep.c.x-p,l=g.m_sweep.c.y+r-f.m_sweep.c.y-c,v=n*n+l*l;
d=Math.sqrt(v);
var m=f.m_invMass,A=g.m_invMass,z=f.m_invI,B=g.m_invI,E=10*b.b2_linearSlop;
v>E*E&&(v=1/(m+A),n=v*-n,l=v*-l,f.m_sweep.c.x-=0.5*m*n,f.m_sweep.c.y-=
0.5*m*l,g.m_sweep.c.x+=0.5*A*n,g.m_sweep.c.y+=0.5*A*l,n=g.m_sweep.c.x+s-f.m_sweep.c.x-p,l=g.m_sweep.c.y+r-f.m_sweep.c.y-c);
this.K1.col1.x=m+A;
this.K1.col2.x=0;
this.K1.col1.y=0;
this.K1.col2.y=m+A;
this.K2.col1.x=z*c*c;
this.K2.col2.x=-z*p*c;
this.K2.col1.y=-z*p*c;
this.K2.col2.y=z*p*p;
this.K3.col1.x=B*r*r;
this.K3.col2.x=-B*s*r;
this.K3.col1.y=-B*s*r;
this.K3.col2.y=B*s*s;
this.K.SetM(this.K1);
this.K.AddM(this.K2);
this.K.AddM(this.K3);
this.K.Solve(P.tImpulse,-n,-l);
n=P.tImpulse.x;
l=P.tImpulse.y;
f.m_sweep.c.x-=
f.m_invMass*n;
f.m_sweep.c.y-=f.m_invMass*l;
f.m_sweep.a-=f.m_invI*(p*l-c*n);
g.m_sweep.c.x+=g.m_invMass*n;
g.m_sweep.c.y+=g.m_invMass*l;
g.m_sweep.a+=g.m_invI*(s*l-r*n);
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
this.type=C.e_revoluteJoint;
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
Box2D.inherit(ba,Box2D.Dynamics.Joints.b2Joint);
ba.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
ba.b2WeldJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.m_localAnchorA=new f;
this.m_localAnchorB=new f;
this.m_impulse=new j;
this.m_mass=new d
};
ba.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchorA)
};
ba.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchorB)
};

ba.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);
return new f(b*this.m_impulse.x,b*this.m_impulse.y)
};
ba.prototype.GetReactionTorque=function(b){
void 0===b&&(b=0);
return b*this.m_impulse.z
};
ba.prototype.b2WeldJoint=function(b){
this.__super.b2Joint.call(this,b);
this.m_localAnchorA.SetV(b.localAnchorA);
this.m_localAnchorB.SetV(b.localAnchorB);
this.m_referenceAngle=b.referenceAngle;
this.m_impulse.SetZero();
this.m_mass=new d
};
ba.prototype.InitVelocityConstraints=function(b){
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
ba.prototype.SolveVelocityConstraints=function(){
var b,c=0,d=this.m_bodyA,e=this.m_bodyB,f=d.m_linearVelocity,g=d.m_angularVelocity,m=e.m_linearVelocity,l=e.m_angularVelocity,n=d.m_invMass,s=e.m_invMass,r=d.m_invI,v=e.m_invI;
b=d.m_xf.R;
var A=this.m_localAnchorA.x-d.m_sweep.localCenter.x,z=this.m_localAnchorA.y-d.m_sweep.localCenter.y,c=b.col1.x*A+b.col2.x*z,z=b.col1.y*A+b.col2.y*
z,A=c;
b=e.m_xf.R;
var B=this.m_localAnchorB.x-e.m_sweep.localCenter.x,C=this.m_localAnchorB.y-e.m_sweep.localCenter.y,c=b.col1.x*B+b.col2.x*C,C=b.col1.y*B+b.col2.y*C,B=c;
b=m.x-l*C-f.x+g*z;
var c=m.y+l*B-f.y-g*A,E=l-g,F=new j;
this.m_mass.Solve33(F,-b,-c,-E);
this.m_impulse.Add(F);
f.x-=n*F.x;
f.y-=n*F.y;
g-=r*(A*F.y-z*F.x+F.z);
m.x+=s*F.x;
m.y+=s*F.y;
l+=v*(B*F.y-C*F.x+F.z);
d.m_angularVelocity=g;
e.m_angularVelocity=l
};
ba.prototype.SolvePositionConstraints=function(){
var c,d=0,f=this.m_bodyA,g=this.m_bodyB;

c=f.m_xf.R;
var m=this.m_localAnchorA.x-f.m_sweep.localCenter.x,n=this.m_localAnchorA.y-f.m_sweep.localCenter.y,d=c.col1.x*m+c.col2.x*n,n=c.col1.y*m+c.col2.y*n,m=d;
c=g.m_xf.R;
var s=this.m_localAnchorB.x-g.m_sweep.localCenter.x,l=this.m_localAnchorB.y-g.m_sweep.localCenter.y,d=c.col1.x*s+c.col2.x*l,l=c.col1.y*s+c.col2.y*l,s=d;
c=f.m_invMass;
var d=g.m_invMass,p=f.m_invI,v=g.m_invI,r=g.m_sweep.c.x+s-f.m_sweep.c.x-m,A=g.m_sweep.c.y+l-f.m_sweep.c.y-n,z=g.m_sweep.a-f.m_sweep.a-this.m_referenceAngle,B=10*
b.b2_linearSlop,C=Math.sqrt(r*r+A*A),E=e.Abs(z);
C>B&&(p*=1,v*=1);
this.m_mass.col1.x=c+d+n*n*p+l*l*v;
this.m_mass.col2.x=-n*m*p-l*s*v;
this.m_mass.col3.x=-n*p-l*v;
this.m_mass.col1.y=this.m_mass.col2.x;
this.m_mass.col2.y=c+d+m*m*p+s*s*v;
this.m_mass.col3.y=m*p+s*v;
this.m_mass.col1.z=this.m_mass.col3.x;
this.m_mass.col2.z=this.m_mass.col3.y;
this.m_mass.col3.z=p+v;
B=new j;
this.m_mass.Solve33(B,-r,-A,-z);
f.m_sweep.c.x-=c*B.x;
f.m_sweep.c.y-=c*B.y;
f.m_sweep.a-=p*(m*B.y-n*B.x+B.z);
g.m_sweep.c.x+=d*B.x;
g.m_sweep.c.y+=
d*B.y;
g.m_sweep.a+=v*(s*B.y-l*B.x+B.z);
f.SynchronizeTransform();
g.SynchronizeTransform();
return C<=b.b2_linearSlop&&E<=b.b2_angularSlop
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
this.type=C.e_weldJoint;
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
for(var s=c[j.tile.y][n].settings.vertices,z=0;
z<s.length;
z++)s[z].x*=g+1;
d.push(c[j.tile.y][j.tile.x+g+1]);
e.push(c[j.tile.y][n])
}else if(-1<j.neighbours.indexOf("down")&&-1==j.neighbours.indexOf("right")&&-1==j.neighbours.indexOf("left")){
j.tile.y+g<m&&(m=j.tile.y+g);
s=0;
for(n=1;
!0==this.sideAbleCheck(c,j.tile.x,j.tile.y+n,"down")&&!1==this.sideAbleCheck(c,j.tile.x,j.tile.y+n,"right")&&!1==this.sideAbleCheck(c,
j.tile.x,j.tile.y+n,"left");
)s=1,d.push(c[j.tile.y+n][j.tile.x]),n++;
!0==this.sideAbleCheck(c,j.tile.x,j.tile.y+n,"up")&&!1==this.sideAbleCheck(c,j.tile.x,j.tile.y+n,"right")&&!1==this.sideAbleCheck(c,j.tile.x,j.tile.y+n,"left")?s=1:!0==this.sideAbleCheck(c,j.tile.x,j.tile.y+n,"up")&&!0==this.sideAbleCheck(c,j.tile.x,j.tile.y+n,"right")?(d.splice(d.indexOf(c[j.tile.y+n][j.tile.x]),1),n--):!0==this.sideAbleCheck(c,j.tile.x,j.tile.y+n,"up")&&!0==this.sideAbleCheck(c,j.tile.x,j.tile.y+n,"left")&&(d.splice(d.indexOf(c[j.tile.y+
n][j.tile.x]),1),n--);
if(1==s){
c[m][j.tile.x].settings.size.y*=n+1;
s=c[m][j.tile.x].settings.vertices;
for(z=0;
z<s.length;
z++)s[z].y*=n+1;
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
var d=ig.copy(b.data),e=b.tilesize,f=b.width,j=b.height,n,m,g,s,z,A,B,C,E,F;
for(A=0;
A<j;
A++)for(z=0;
z<f;
z++){
F=this._shapeFromTile(b,z,A);
E={
id:b.data[A][z],
ix:z,iy:A,x:z*e,y:A*e,width:e,height:e,shape:F
};
if(0<F.vertices.length){
m=[];
n=F.vertices;
g=F.segments;
B=0;
for(C=g.length;
B<C;
B++){
s=g[B];
var v=n[s.a],H=E.width/20,L=E.height/20;
m[s.a]={
x:v.x.map(0,1,-H,H),y:v.y.map(0,1,-L,L)
}
}F.vertices=m;
F.vertices[F.vertices.length-1].x===F.vertices[0].x&&F.vertices[F.vertices.length-1].y===F.vertices[0].y&&F.vertices.pop();
n={
id:E.id,settings:{
size:{
x:E.width,y:E.height
},vertices:ig.copy(F.vertices)
},x:E.x,y:E.y,tile:{
x:z,y:A
}
};
c.push(n)
}d[A][z]=E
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
},s=g.x,g=g.y,z;
z=!1;
if(1>Math.abs(n)&&1>Math.abs(m)){
var n=_utv2.pointQuadrant(b,e,0.5,0.5),m=_utv2.pointQuadrant(j,f,0.5,0.5),A=_utv2.pointQuadrant(s,g,0.5,0.5);
!(n&A)&&!(m&A)&&(z=!0)
}!0===z?(s!==g?(z=s,m=g,1==s?(g=1,n=0):(g=0,n=1)):(n=s,m=1==s?z=0:z=1),d[3]={
x:z,y:g
},d[4]={
x:n,y:m
}):(s!==g?(z=
s,m=g,1==s?(g=Math.max(e,f),n=Math.min(b,j)):(g=Math.min(e,f),n=Math.max(b,j))):(n=s,1==s?(z=Math.min(b,j),m=Math.min(e,f)):(z=Math.max(b,j),m=Math.max(e,f))),z===b&&g===e||z===j&&g===f?n===b&&m===e||n===j&&m===f||(d[3]={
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

ig.module("plugins.box2d.joncomDebug").requires("plugins.box2d.game").defines(function(){
ig.Box2DDebug=ig.Class.extend({
drawer:null,canvas:null,world:null,alpha:0.2,thickness:1,clearBeforeDraw:!1,init:function(b,c,d){
this.world=b;
this.canvas=ig.system.canvas;
this.drawer=new Box2D.Dynamics.b2DebugDraw;
this.drawer.SetSprite(this);
this.drawer.SetDrawScale(1/Box2D.SCALE*ig.system.scale);
this.drawer.SetFillAlpha(c||this.alpha);
this.drawer.SetLineThickness(d||this.thickness);
this.drawer.SetFlags(Box2D.Dynamics.b2DebugDraw.e_shapeBit|
Box2D.Dynamics.b2DebugDraw.e_jointBit);
b.SetDebugDraw(this.drawer)
},draw:function(){
ig.Entity._debugShowBoxes&&(ig.system.context.save(),ig.system.context.translate(-ig.game.screen.x*ig.system.scale,-ig.game.screen.y*ig.system.scale),this.world.DrawDebugData(),ig.system.context.restore())
},clearRect:function(){
this.clearBeforeDraw&&ig.system.context.clearRect(ig.game.screen.x*ig.system.scale,ig.game.screen.y*ig.system.scale,ig.system.width*ig.system.scale,ig.system.height*ig.system.scale)
},beginPath:function(){
ig.system.context.lineWidth=
this.strokeWidth;
ig.system.context.fillStyle=this.fillStyle;
ig.system.context.strokeStyle=this.strokeSyle;
ig.system.context.beginPath()
},arc:function(b,c,d,e,f,j){
ig.system.context.arc(b,c,d,e,f,j)
},closePath:function(){
ig.system.context.closePath()
},fill:function(){
ig.system.context.fillStyle=this.fillStyle;
ig.system.context.fill()
},stroke:function(){
ig.system.context.stroke()
},moveTo:function(b,c){
ig.system.context.moveTo(b,c)
},lineTo:function(b,c){
ig.system.context.lineTo(b,c);
ig.system.context.stroke()
}
});

ig.Game.inject({
loadLevel:function(b){
this.parent(b);
this.debugDrawer=new ig.Box2DDebug(ig.world)
},draw:function(){
this.parent();
this.debugDrawer&&this.debugDrawer.draw()
}
})
});
ig.baked=!0;

ig.module("plugins.splash-loader").requires("impact.loader","impact.animation").defines(function(){
ig.SplashLoader=ig.Loader.extend({
desktopCoverDIVID:"play-desktop",splashDesktop:new ig.Image("media/graphics/splash/desktop/cover.jpg"),splashMobile:new ig.Image("media/graphics/splash/mobile/cover.jpg"),barEmpty:new ig.Image("media/graphics/sprites/loading-bar-empty.png"),barFull:new ig.Image("media/graphics/sprites/loading-bar-full.png"),init:function(b,c){
this.parent(b,c);
ig.apiHandler.run("MJSPreroll")
},
end:function(){
this.parent();
if(ig.ua.mobile){
var b=ig.domHandler.getElementById("#play");
ig.domHandler.show(b);
ig.system.setGame(MyGame);
b=0<=document.URL.indexOf("localhost")?500:3E3;
window.setTimeout("ig.system.setGame(MyGame)",b)
}else this.tapToStartDiv()
},setupCustomAnimation:function(){
this.customAnim=new ig.Animation(this.customAnim,0.05,[0,1,2,3,4,5]);
this.customAnim.currentFrame=0;
ig.loadingScreen=this;
ig.loadingScreen.animationTimer=window.setInterval("ig.loadingScreen.animate()",100)
},
animate:function(){
this.customAnim.currentFrame<this.customAnim.sequence.length?this.customAnim.currentFrame++:this.customAnim.currentFrame=0;
this.customAnim.gotoFrame(this.customAnim.currentFrame)
},draw:function(){
this._drawStatus+=(this.status-this._drawStatus)/5;
var b=ig.system.context,c=ig.system.scale,d,e;
ig.ua.mobile?(d=0.5*ig.system.width-150,e=450,this.splashMobile.draw(0,0)):(d=0.5*ig.system.width-150,e=450,this.splashDesktop.draw(0,0));
b.drawImage(this.barEmpty.data,d*c,e*c);
var f=this.barFull.width*
this._drawStatus;
0>=f&&(f=0.1);
f>this.barFull.width&&(f=this.barFull.width);
b.drawImage(this.barFull.data,0,0,f,21,d*c,e*c,f,21);
b=_STRINGS.Splash.Loading;
ig.system.context.measureText(b);
ig.system.context.font="bold 14px Arial";
ig.system.context.fillStyle="#000000";
b=_STRINGS.Splash.LogoLine1;
ig.system.context.measureText(b);
ig.system.context.font="bold 12px Arial";
b=_STRINGS.Splash.LogoLine2;
ig.system.context.measureText(b);
ig.system.context.font="bold 12px Arial"
},tapToStartDiv:function(b){
this.desktopCoverDIV=
document.createElement("div");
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
 font-family: Arial;
'>"+_STRINGS.Splash.TapToStart+"</div></div>";
(document.getElementById("play").parentNode||document.getElementById("ajaxbar")).appendChild(this.desktopCoverDIV);
try{
"undefined"!==typeof ig.sizeHandler?"undefined"!==typeof ig.sizeHandler.coreDivsToResize&&
(ig.sizeHandler.coreDivsToResize.push("#"+this.desktopCoverDIVID),"function"===typeof ig.sizeHandler.reorient&&ig.sizeHandler.reorient()):"undefined"!==typeof coreDivsToResize&&(coreDivsToResize.push(this.desktopCoverDIVID),"function"===typeof sizeHandler&&sizeHandler())
}catch(c){
console.log(c)
}this.desktopCoverDIV.addEventListener("click",function(){
try{
"undefined"!==typeof ig.soundHandler?("undefined"!==typeof ig.soundHandler.bgmPlayer?"undefined"!==typeof ig.soundHandler.bgmPlayer.webaudio&&"undefined"!==
typeof ig.soundHandler.bgmPlayer.webaudio.context&&ig.soundHandler.bgmPlayer.webaudio.context.resume():(ig.soundHandler=null,ig.soundHandler="undefined"!==typeof ig.soundList?new ig.SoundHandler(ig.soundList):new ig.SoundHandler),"undefined"!==typeof ig.soundHandler.sfxPlayer?"function"===typeof ig.soundHandler.sfxPlayer.play&&ig.soundHandler.sfxPlayer.play("staticSound"):"undefined"!==typeof ig.soundHandler.staticSound?"function"===typeof ig.soundHandler.staticSound.play&&ig.soundHandler.staticSound.play():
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

},m=0,g=!1,s=!1,z=!1;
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
s=!0;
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
if(!s)return!1;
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
m+=g.delta()
};
this.resume=function(){
this.paused=
!1;
g.reset()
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

ig.module("plugins.curve-level").defines(function(){
CurveLevel=ig.Class.extend({
level:0,init:function(){
ig.game.level=this.level
},level0:[[{
p0:{
x:224.89795918367346,y:763.6734693877554
},p3:{
x:669.7959183673469,y:763.6734693877554
},p1:{
x:395.5102040816326,y:763.6734693877554
},p2:{
x:555.5102040816325,y:763.6734693877554
}
},{
p0:{
x:669.7959183673469,y:764.4897959183676
},p3:{
x:966.9387755102043,y:756.7346938775509
},p1:{
x:998.7755102040816,y:652.65306122449
},p2:{
x:704.081632653061,y:753.8775510204081
},x:669.7959183673469,
y:763.6734693877554
},{
p0:{
x:966.9387755102043,y:756.7346938775509
},p3:{
x:1435.1020408163265,y:715.9183673469388
},p1:{
x:1302.0408163265306,y:731.4285714285716
},p2:{
x:1368.1632653061222,y:721.6326530612243
}
},{
p0:{
x:1435.1020408163265,y:715.9183673469388
},p3:{
x:1726.9387755102039,y:768.9795918367347
},p1:{
x:1503.6734693877552,y:724.8979591836735
},p2:{
x:1613.877551020408,y:746.1224489795919
}
},{
p0:{
x:1726.9387755102039,y:768.9795918367347
},p3:{
x:2126.9387755102043,y:768.9795918367349
},p1:{
x:1880,y:769.795918367347
},
p2:{
x:2021.2244897959183,y:771.4285714285713
}
},{
p0:{
x:2126.9387755102043,y:768.9795918367349
},p3:{
x:2301.6326530612246,y:699.5918367346939
},p1:{
x:2256.734693877551,y:717.5510204081633
},p2:{
x:2209.387755102041,y:737.142857142857
}
},{
p0:{
x:2301.6326530612246,y:699.5918367346939
},p3:{
x:2793.0612244897957,y:796.7346938775511
},p1:{
x:2492.2448979591836,y:740.4081632653063
},p2:{
x:2642.4489795918375,y:768.1632653061224
}
},{
p0:{
x:2793.0612244897957,y:796.7346938775511
},p3:{
x:3495.918367346939,y:791.8367346938776
},
p1:{
x:3086.122448979592,y:795.1020408163265
},p2:{
x:3237.142857142857,y:794.2857142857143
}
},{
p0:{
x:3495.918367346939,y:791.8367346938776
},p3:{
x:3623.673469387755,y:696.3265306122449
},p1:{
x:3537.9591836734694,y:759.1836734693878
},p2:{
x:3582.0408163265306,y:724.0816326530613
}
},{
p0:{
x:3623.673469387755,y:696.3265306122449
},p3:{
x:3761.632653061225,y:782.0408163265306
},p1:{
x:3664.8979591836733,y:721.6326530612245
},p2:{
x:3707.3469387755104,y:749.3877551020408
}
},{
p0:{
x:3761.632653061225,y:782.0408163265306
},
p3:{
x:4125.306122448979,y:783.6734693877551
},p1:{
x:3900.816326530612,y:786.1224489795918
},p2:{
x:4000.408163265306,y:782.8571428571429
}
},{
p0:{
x:4125.306122448979,y:783.6734693877551
},p3:{
x:4228.163265306122,y:709.3877551020408
},p1:{
x:4169.3877551020405,y:749.3877551020407
},p2:{
x:4192.244897959184,y:731.4285714285714
}
},{
p0:{
x:4228.163265306122,y:709.3877551020408
},p3:{
x:4341.632653061224,y:771.4285714285713
},p1:{
x:4268.9795918367345,y:735.5102040816325
},p2:{
x:4294.285714285715,y:748.5714285714286
}
},
{
p0:{
x:4341.632653061224,y:771.4285714285713
},p3:{
x:4573.061224489796,y:715.9183673469388
},p1:{
x:4412.244897959183,y:803.2653061224489
},p2:{
x:4507.405750911236,y:752.6072793224278
}
},{
p0:{
x:4573.061224489796,y:715.9183673469388
},p3:{
x:4784.489795918368,y:791.0204081632654
},p1:{
x:4643.265306122449,y:744.4897959183673
},p2:{
x:4699.591836734694,y:764.8979591836735
}
},{
p0:{
x:4784.489795918368,y:791.0204081632654
},p3:{
x:5483.673469387755,y:787.7551020408164
},p1:{
x:5098.367346938776,y:788.5714285714286
},p2:{
x:5292.65306122449,
y:788.5714285714286
}
},{
p0:{
x:5483.673469387755,y:787.7551020408164
}
}],[{
p0:{
x:5347.441860465116,y:728.6083763503805
}
}]],level4:[[{
p0:{
x:236.32653061224488,y:762.0408163265307
},p3:{
x:491.0204081632653,y:762.0408163265307
},p1:{
x:338.3673469387754,y:761.2244897959184
},p2:{
x:406.9387755102041,y:759.591836734694
}
},{
p0:{
x:491.0204081632653,y:762.0408163265307
},p3:{
x:746.5306122448981,y:899.1836734693878
},p1:{
x:613.4693877551017,y:830.6122448979589
},p2:{
x:674.2857142857142,y:862.0408163265308
}
},{
p0:{
x:746.5306122448981,
y:899.1836734693878
},p3:{
x:1463.2653061224487,y:795.9183673469388
},p1:{
x:1251.0204081632646,y:1181.6326530612246
},p2:{
x:1383.265306122449,y:955.1020408163268
}
}],[{
p0:{
x:1812.6530612244894,y:446.1224489795918
},p3:{
x:2409.7959183673456,y:455.10204081632645
},p1:{
x:2083.265306122449,y:451.8367346938775
},p2:{
x:2243.265306122449,y:455.1020408163264
}
},{
p0:{
x:2409.7959183673456,y:455.10204081632645
}
}],[{
p0:{
x:2752.65306122449,y:815.5102040816328
},p3:{
x:3422.8571428571427,y:905.3061224489795
},p1:{
x:2994.2857142857147,
y:1244.8979591836733
},p2:{
x:3302.8571428571427,y:839.9999999999999
}
},{
p0:{
x:3422.8571428571427,y:905.3061224489795
},p3:{
x:3883.6734693877556,y:906.1224489795917
},p1:{
x:3597.9591836734694,y:905.3061224489797
},p2:{
x:3730.2040816326526,y:906.938775510204
}
},{
p0:{
x:3883.6734693877556,y:906.1224489795917
},p3:{
x:4108.163265306122,y:902.0408163265306
},p1:{
x:4104.081632653062,y:776.3265306122449
},p2:{
x:3919.591836734695,y:777.1428571428572
}
},{
p0:{
x:4108.163265306122,y:902.0408163265306
},p3:{
x:4384.897959183673,
y:902.0408163265306
},p1:{
x:4370.204081632653,y:777.1428571428571
},p2:{
x:4135.91836734694,y:776.3265306122449
}
},{
p0:{
x:4384.897959183673,y:902.0408163265306
},p3:{
x:4781.224489795918,y:902.0408163265306
},p1:{
x:4512.244897959184,y:898.7755102040817
},p2:{
x:4647.755102040816,y:899.5918367346939
}
},{
p0:{
x:4781.224489795918,y:902.0408163265306
},p3:{
x:5236.326530612245,y:680.8163265306122
},p1:{
x:5035.918367346938,y:896.734693877551
},p2:{
x:5151.020408163266,y:837.9591836734695
}
},{
p0:{
x:5236.326530612245,y:680.8163265306122
}
}],
[{
p0:{
x:5414.693877551021,y:533.8775510204081
},p3:{
x:5812.244897959183,y:537.9591836734693
},p1:{
x:5528.163265306123,y:533.8775510204081
},p2:{
x:5637.551020408163,y:534.6938775510204
}
},{
p0:{
x:5812.244897959183,y:537.9591836734693
}
}],[{
p0:{
x:5596.326530612244,y:455.1020408163265
}
}]],level9:[[{
p0:{
x:236.32653061224488,y:762.0408163265307
},p3:{
x:633.0612244897959,y:762.0408163265307
},p1:{
x:393.8775510204081,y:762.0408163265307
},p2:{
x:537.5510204081633,y:762.0408163265307
}
},{
p0:{
x:633.0612244897959,y:762.0408163265307
},
p3:{
x:816.5529749432128,y:661.3333098554348
},p1:{
x:725.0046662323255,y:694.4413727527249
},p2:{
x:786.3848144952544,y:676.06310859115
},x:633.0612244897959,y:762.0408163265307
},{
p0:{
x:816.5529749432128,y:661.3333098554348
},p3:{
x:1051.7148844006972,y:800.7293409166947
},p1:{
x:937.2094169850857,y:786.9518057438677
},p2:{
x:1006.9366624993396,y:793.6021552710816
}
},{
p0:{
x:1051.7148844006972,y:800.7293409166947
},p3:{
x:1395.5690162173585,y:620.1817189343383
},p1:{
x:1130.612244897959,y:860
},p2:{
x:1313.251395467592,
y:729.365920656442
}
},{
p0:{
x:1395.5690162173585,y:620.1817189343383
},p3:{
x:1712.2448979591836,y:766.9387755102041
},p1:{
x:1428.9795918367347,y:830.6122448979592
},p2:{
x:1597.142857142857,y:851.0204081632653
}
},{
p0:{
x:1712.2448979591836,y:766.9387755102041
},p3:{
x:2025.7142857142856,y:771.0204081632652
},p1:{
x:1992.2448979591836,y:624.0816326530612
},p2:{
x:1880.408163265306,y:641.2244897959183
}
},{
p0:{
x:2025.7142857142856,y:771.0204081632652
},p3:{
x:2514.285714285714,y:768.5714285714286
},p1:{
x:2223.673469387755,
y:772.6530612244898
},p2:{
x:2340.408163265306,y:771.8367346938776
}
},{
p0:{
x:2514.285714285714,y:768.5714285714286
},p3:{
x:2717.142857142857,y:684.4897959183673
},p1:{
x:2609.387755102041,y:730.204081632653
},p2:{
x:2647.755102040816,y:712.2448979591838
}
},{
p0:{
x:2717.142857142857,y:684.4897959183673
},p3:{
x:3431.8367346938776,y:769.3877551020407
},p1:{
x:2923.265306122449,y:920.408163265306
},p2:{
x:3180.408163265306,y:968.5714285714286
}
},{
p0:{
x:3431.8367346938776,y:769.3877551020407
}
}],[{
p0:{
x:3861.6326530612246,
y:730.6122448979593
},p3:{
x:4811.836734693878,y:730.6122448979593
},p1:{
x:4366.938775510204,y:730.6122448979593
},p2:{
x:4532.65306122449,y:730.6122448979593
}
},{
p0:{
x:4811.836734693878,y:731.4285714285714
},x:4811.836734693878,y:730.6122448979593
}],[{
p0:{
x:4740.816326530611,y:666.9387755102039
}
}]],level12:[[{
p0:{
x:236.32653061224488,y:762.0408163265307
},p3:{
x:633.0612244897959,y:762.0408163265307
},p1:{
x:393.8775510204081,y:762.0408163265307
},p2:{
x:537.5510204081633,y:762.0408163265307
}
},{
p0:{
x:633.0612244897959,
y:762.0408163265307
},x:633.0612244897959,y:762.0408163265307
}],[{
p0:{
x:773.469387755102,y:859.1836734693877
},p3:{
x:989.7959183673469,y:656.734693877551
},p1:{
x:949.7959183673469,y:693.469387755102
},p2:{
x:962.0408163265306,y:680.4081632653061
}
},{
p0:{
x:989.7959183673469,y:656.734693877551
},p3:{
x:1577.5510204081631,y:1095.5102040816325
},p1:{
x:1531.8367346938776,y:1062.857142857143
},p2:{
x:1552.2448979591836,y:1076.734693877551
}
},{
p0:{
x:1577.5510204081631,y:1095.5102040816325
},p3:{
x:1908.9795918367345,
y:839.1836734693877
},p1:{
x:1881.2244897959183,y:862.0408163265307
},p2:{
x:1895.1020408163265,y:849.7959183673469
}
},{
p0:{
x:1908.9795918367345,y:839.1836734693877
}
}],[{
p0:{
x:1959.5918367346937,y:957.142857142857
},p3:{
x:2283.6734693877556,y:793.0612244897959
},p1:{
x:2175.1020408163267,y:847.7551020408164
},p2:{
x:2222.4489795918366,y:824.8979591836735
}
},{
p0:{
x:2283.6734693877556,y:793.0612244897959
}
}],[{
p0:{
x:2336.326530612245,y:880.0000000000001
},p3:{
x:2867.755102040817,y:623.673469387755
},p1:{
x:2628.571428571429,
y:739.5918367346937
},p2:{
x:2760.8163265306125,y:675.1020408163264
}
},{
p0:{
x:2867.755102040817,y:623.673469387755
}
}],[{
p0:{
x:2944.8979591836733,y:598.3673469387754
},p3:{
x:3260.400624629798,y:606.7266167680791
},p1:{
x:3013.10107156319,y:472.86952775833277
},p2:{
x:3076.2446825695974,y:521.0241774810188
}
},{
p0:{
x:3260.400624629798,y:606.7266167680791
}
}],[{
p0:{
x:3357.5510204081634,y:659.5918367346941
},p3:{
x:3660.408163265306,y:844.8979591836735
},p1:{
x:3498.7755102040815,y:745.3061224489796
},p2:{
x:3598.3673469387754,
y:808.9795918367346
}
},{
p0:{
x:3660.408163265306,y:844.8979591836735
}
}],[{
p0:{
x:3763.673469387755,y:911.8367346938776
},p3:{
x:4109.7959183673465,y:1097.9591836734694
},p1:{
x:3872.653061224489,y:973.877551020408
},p2:{
x:3991.020408163266,y:1034.2857142857144
}
},{
p0:{
x:4109.7959183673465,y:1097.9591836734694
}
}],[{
p0:{
x:4162.040816326531,y:1157.142857142857
},p3:{
x:4526.938775510205,y:1156.326530612245
},p1:{
x:4249.3877551020405,y:1282.8571428571427
},p2:{
x:4442.04081632653,y:1282.8571428571427
}
},{
p0:{
x:4526.938775510205,
y:1156.326530612245
}
}],[{
p0:{
x:4568.571428571428,y:1117.9591836734696
},p3:{
x:4807.755102040816,y:856.7346938775511
},p1:{
x:4748.163265306122,y:919.5918367346939
},p2:{
x:4762.040816326529,y:902.4489795918366
}
},{
p0:{
x:4807.755102040816,y:856.7346938775511
}
}],[{
p0:{
x:5209.387755102041,y:1062.4489795918369
},p3:{
x:5656.734693877551,y:1055.1020408163265
},p1:{
x:5321.224489795919,y:1259.591836734694
},p2:{
x:5553.061224489796,y:1262.857142857143
}
},{
p0:{
x:5656.734693877551,y:1055.1020408163265
}
}],[{
p0:{
x:5434.693877551021,
y:1098.7755102040817
}
}]],level1:[[{
p0:{
x:188.57142857142844,y:761.6326530612245
},p3:{
x:572.6530612244899,y:761.6326530612245
},p1:{
x:349.3877551020407,y:761.6326530612245
},p2:{
x:480.81632653061234,y:761.6326530612245
}
},{
p0:{
x:572.6530612244899,y:762.4489795918367
},p3:{
x:834.6938775510203,y:885.3061224489796
},p1:{
x:678.7755102040818,y:815.1020408163264
},p2:{
x:777.5510204081633,y:860.8163265306122
},x:572.6530612244899,y:761.6326530612245
},{
p0:{
x:834.6938775510203,y:885.3061224489796
},p3:{
x:1109.795918367347,
y:887.7551020408164
},p1:{
x:940,y:886.938775510204
},p2:{
x:1028.1632653061224,y:886.1224489795918
}
},{
p0:{
x:1109.795918367347,y:887.7551020408164
},p3:{
x:1249.3877551020407,y:805.3061224489795
},p1:{
x:1205.3061224489793,y:829.7959183673469
},p2:{
x:1151.4285714285713,y:862.4489795918366
}
},{
p0:{
x:1249.3877551020407,y:805.3061224489795
}
}],[{
p0:{
x:1395.9183673469388,y:806.1224489795918
},p3:{
x:1524.0816326530612,y:881.2244897959183
},p1:{
x:1449.795918367347,y:838.7755102040817
},p2:{
x:1476.734693877551,y:851.8367346938776
}
},
{
p0:{
x:1524.0816326530612,y:881.2244897959183
},p3:{
x:1960.408163265306,y:880.408163265306
},p1:{
x:1733.4693877551022,y:884.4897959183673
},p2:{
x:1886.1224489795918,y:883.6734693877552
}
},{
p0:{
x:1960.408163265306,y:880.408163265306
},p3:{
x:2281.6326530612246,y:623.6734693877551
},p1:{
x:2095.5102040816323,y:776.3265306122448
},p2:{
x:2205.7142857142853,y:688.1632653061225
}
},{
p0:{
x:2281.6326530612246,y:623.6734693877551
},p3:{
x:2542.4489795918366,y:753.4693877551019
},p1:{
x:2353.877551020408,y:773.0612244897959
},
p2:{
x:2469.795918367347,y:753.4693877551019
}
},{
p0:{
x:2542.4489795918366,y:753.4693877551019
},p3:{
x:2861.632653061224,y:970.2040816326531
},p1:{
x:2513.061224489796,y:977.5510204081631
},p2:{
x:2698.3673469387754,y:975.1020408163265
}
},{
p0:{
x:2861.632653061224,y:970.2040816326531
},p3:{
x:3520.408163265306,y:966.9387755102041
},p1:{
x:3107.3469387755104,y:966.9387755102041
},p2:{
x:3341.6326530612246,y:966.1224489795918
}
},{
p0:{
x:3520.408163265306,y:966.9387755102041
},p3:{
x:3786.122448979592,y:875.9183673469388
},
p1:{
x:3622.8571428571427,y:930.6122448979592
},p2:{
x:3582.04081632653,y:945.3061224489795
}
},{
p0:{
x:3786.122448979592,y:875.9183673469388
},p3:{
x:4137.959183673469,y:968.1632653061223
},p1:{
x:3945.3061224489793,y:919.1836734693877
},p2:{
x:4013.877551020408,y:941.2244897959183
}
},{
p0:{
x:4137.959183673469,y:968.1632653061223
},p3:{
x:4516.734693877551,y:878.3673469387755
},p1:{
x:4366.938775510204,y:915.9183673469388
},p2:{
x:4250.2040816326535,y:943.6734693877552
}
},{
p0:{
x:4516.734693877551,y:878.3673469387755
},
p3:{
x:4860.816326530612,y:995.1020408163265
},p1:{
x:4630.6122448979595,y:916.7346938775511
},p2:{
x:4736.734693877551,y:951.8367346938776
}
},{
p0:{
x:4860.816326530612,y:995.1020408163265
},p3:{
x:5740.000000000001,y:997.1428571428571
},p1:{
x:5344.081632653061,y:995.5102040816327
},p2:{
x:5084.489795918367,y:995.5102040816327
}
},{
p0:{
x:5740.000000000001,y:997.1428571428571
}
}],[{
p0:{
x:5513.877551020408,y:914.6938775510204
}
}]],level5:[[{
p0:{
x:236.32653061224488,y:762.0408163265307
},p3:{
x:633.0612244897959,y:762.0408163265307
},
p1:{
x:393.8775510204081,y:762.0408163265307
},p2:{
x:537.5510204081633,y:762.0408163265307
}
},{
p0:{
x:633.0612244897959,y:762.0408163265307
},p3:{
x:1078.7755102040815,y:993.0612244897958
},p1:{
x:665.7142857142858,y:920.4081632653061
},p2:{
x:773.4693877551019,y:1037.9591836734694
},x:633.0612244897959,y:762.0408163265307
},{
p0:{
x:1078.7755102040815,y:993.0612244897958
},p3:{
x:1328.1632653061224,y:880
},p1:{
x:1265.3061224489795,y:908.5714285714286
},p2:{
x:1293.8775510204082,y:895.5102040816327
}
},{
p0:{
x:1328.1632653061224,
y:880
}
}],[{
p0:{
x:1504.4897959183672,y:995.9183673469388
},p3:{
x:1662.8571428571427,y:776.3265306122449
},p1:{
x:1611.4285714285713,y:845.7142857142857
},p2:{
x:1575.5102040816328,y:897.9591836734694
}
},{
p0:{
x:1662.8571428571427,y:776.3265306122449
},p3:{
x:1786.1224489795918,y:1000.8163265306122
},p1:{
x:1720,y:874.2857142857142
},p2:{
x:1749.3877551020407,y:928.9795918367347
}
},{
p0:{
x:1786.1224489795918,y:1000.8163265306122
}
}],[{
p0:{
x:1947.7551020408164,y:863.6734693877551
},p3:{
x:2077.5510204081634,y:986.9387755102041
},
p1:{
x:1996.7346938775509,y:914.2857142857142
},p2:{
x:2040.816326530612,y:951.8367346938776
}
},{
p0:{
x:2077.5510204081634,y:986.9387755102041
},p3:{
x:2786.122448979592,y:977.9591836734695
},p1:{
x:2218.7755102040815,y:985.3061224489795
},p2:{
x:2360.816326530612,y:980.408163265306
}
},{
p0:{
x:2786.122448979592,y:977.9591836734695
},p3:{
x:3050.204081632653,y:715.9183673469388
},p1:{
x:2847.7551020408164,y:973.8775510204083
},p2:{
x:2926.1224489795914,y:888.1632653061223
}
},{
p0:{
x:3050.204081632653,y:715.9183673469388
},
p3:{
x:3197.9591836734694,y:975.5102040816327
},p1:{
x:3122.0408163265306,y:902.8571428571428
},p2:{
x:3131.0204081632655,y:964.0816326530612
}
},{
p0:{
x:3197.9591836734694,y:975.5102040816327
},p3:{
x:3479.6351534574137,y:979.6517053758517
},p1:{
x:3412.2850451656072,y:977.1668045993202
},p2:{
x:3313.1742705710412,y:976.3145568840132
}
},{
p0:{
x:3479.6351534574137,y:979.6517053758517
},p3:{
x:3727.083516754415,y:914.1061083622404
},p1:{
x:3543.7875719744325,y:980.58776918878
},p2:{
x:3617.2668204469023,y:960.143684738779
}
},
{
p0:{
x:3727.083516754415,y:914.1061083622404
}
}],[{
p0:{
x:3884.4897959183672,y:857.1428571428571
},p3:{
x:4249.387755102041,y:998.3673469387755
},p1:{
x:4045.3061224489793,y:919.1836734693878
},p2:{
x:4170.204081632653,y:968.9795918367347
}
},{
p0:{
x:4249.387755102041,y:998.3673469387755
},p3:{
x:5042.857142857143,y:1E3
},p1:{
x:4278.775510204082,y:996.7346938775511
},p2:{
x:4387.34693877551,y:995.9183673469386
}
},{
p0:{
x:5042.857142857143,y:1E3
},p3:{
x:5146.206265077213,y:1027.4198376503323
},p1:{
x:5082.353189765984,
y:1005.8579704530651
},p2:{
x:5109.94065961156,y:1011.4046239721084
}
},{
p0:{
x:5146.206265077213,y:1027.4198376503323
}
}],[{
p0:{
x:5250.6122448979595,y:1117.5510204081634
},p3:{
x:5878.775510204082,y:1117.5510204081634
},p1:{
x:5545.714285714285,y:1117.5510204081634
},p2:{
x:5708.163265306122,y:1117.5510204081634
}
},{
p0:{
x:5878.775510204082,y:1115.1020408163267
},x:5878.775510204082,y:1117.5510204081634
}],[{
p0:{
x:5702.448979591836,y:1044.0816326530612
}
}]],level3:[[{
p0:{
x:236.32653061224488,y:762.0408163265307
},
p3:{
x:633.0612244897959,y:762.0408163265307
},p1:{
x:393.8775510204081,y:762.0408163265307
},p2:{
x:537.5510204081633,y:762.0408163265307
}
},{
p0:{
x:633.0612244897959,y:762.0408163265307
},p3:{
x:835.5102040816325,y:621.6326530612245
},p1:{
x:715.5102040816327,y:706.530612244898
},p2:{
x:797.1428571428571,y:651.8367346938776
},x:633.0612244897959,y:762.0408163265307
},{
p0:{
x:835.5102040816325,y:621.6326530612245
},p3:{
x:1130.6122448979593,y:615.9183673469387
},p1:{
x:903.673469387755,y:723.6734693877552
},p2:{
x:1062.7363490693945,
y:637.8785370921449
}
},{
p0:{
x:1130.6122448979593,y:615.9183673469387
},p3:{
x:1469.375781373809,y:588.2002429962495
},p1:{
x:1223.6734693877552,y:740.8163265306123
},p2:{
x:1392.0762092585092,y:618.1680195805674
}
},{
p0:{
x:1469.375781373809,y:588.2002429962495
},p3:{
x:1824.9937490095253,y:627.9706291489849
},p1:{
x:1576.7346938775509,y:750.2040816326531
},p2:{
x:1716.0152136782233,y:674.8048106214013
}
},{
p0:{
x:1824.9937490095253,y:627.9706291489849
}
}],[{
p0:{
x:1919.1836734693873,y:621.6326530612236
},p3:{
x:2733.877551020409,
y:621.6326530612236
},p1:{
x:2261.2244897959185,y:621.6326530612236
},p2:{
x:2493.061224489795,y:621.6326530612236
}
},{
p0:{
x:2733.877551020409,y:626.938775510204
},p3:{
x:2848.1632653061224,y:544.0816326530612
},p1:{
x:2791.8367346938776,y:582.4489795918367
},p2:{
x:2810.612244897959,y:568.5714285714286
},x:2733.877551020409,y:621.6326530612236
},{
p0:{
x:2848.1632653061224,y:544.0816326530612
},p3:{
x:3282.857142857143,y:758.7755102040817
},p1:{
x:2917.9591836734694,y:833.8775510204082
},p2:{
x:3044.4897959183672,y:900.8163265306123
}
},
{
p0:{
x:3282.857142857143,y:758.7755102040817
}
}],[{
p0:{
x:3273.877551020408,y:535.1020408163265
},p3:{
x:3796.3265306122453,y:535.1020408163265
},p1:{
x:3499.183673469388,y:535.1020408163265
},p2:{
x:3598.7755102040815,y:535.1020408163265
}
},{
p0:{
x:3796.3265306122453,y:540
},x:3796.3265306122453,y:535.1020408163265
}],[{
p0:{
x:3503.2653061224487,y:765.3061224489797
},p3:{
x:3944.081632653061,y:861.2244897959183
},p1:{
x:3635.5102040816328,y:924.8979591836735
},p2:{
x:3734.285714285714,y:979.5918367346939
}
},{
p0:{
x:3944.081632653061,
y:861.2244897959183
},p3:{
x:4688.9795918367345,y:861.2244897959183
},p1:{
x:4297.551020408163,y:861.2244897959183
},p2:{
x:4406.122448979591,y:861.2244897959183
}
},{
p0:{
x:4688.9795918367345,y:861.2244897959183
},p3:{
x:4941.94502650068,y:857.8556461411137
},p1:{
x:4987.888221725274,y:690.1713299642552
},p2:{
x:4872.591079572467,y:854.1388600306387
}
},{
p0:{
x:4941.94502650068,y:857.8556461411137
},p3:{
x:5179.591836734694,y:860.0000000000001
},p1:{
x:4968.9795918367345,y:859.1836734693877
},p2:{
x:5033.469387755102,y:859.1836734693877
}
},
{
p0:{
x:5179.591836734694,y:860.0000000000001
},p3:{
x:5490.99012167421,y:856.6389040516984
},p1:{
x:5570.8126287616005,y:698.0461692873871
},p2:{
x:5447.257840150728,y:853.010160060573
}
},{
p0:{
x:5490.99012167421,y:856.6389040516984
},p3:{
x:5835.918367346939,y:864.8979591836735
},p1:{
x:5542.040816326531,y:864.8979591836735
},p2:{
x:5618.775510204082,y:864.0816326530612
}
},{
p0:{
x:5835.918367346939,y:864.8979591836735
}
}],[{
p0:{
x:5729.7959183673465,y:763.6734693877551
}
}]],level11:[[{
p0:{
x:236.32653061224488,y:762.0408163265307
},
p3:{
x:633.0612244897959,y:762.0408163265307
},p1:{
x:393.8775510204081,y:762.0408163265307
},p2:{
x:537.5510204081633,y:762.0408163265307
}
},{
p0:{
x:633.0612244897959,y:762.0408163265307
},p3:{
x:686.1119945236347,y:763.6244316250592
},p1:{
x:650.9926926011101,y:759.3583868704608
},p2:{
x:670.9540675774442,y:760.4772154513871
},x:633.0612244897959,y:762.0408163265307
},{
p0:{
x:686.1119945236347,y:763.6244316250592
},p3:{
x:736.2534435261708,y:764.6831955922864
},p1:{
x:703.6363636363637,y:761.2163520846553
},p2:{
x:718.6758319725611,
y:762.8965313975904
}
},{
p0:{
x:736.2534435261708,y:764.6831955922864
},p3:{
x:790.6961211455683,y:756.3826990589874
},p1:{
x:754.2037521659454,y:763.5651043337922
},p2:{
x:777.4729806497005,y:758.7314513081241
}
},{
p0:{
x:790.6961211455683,y:756.3826990589874
},p3:{
x:836.7493112947659,y:759.3939393939393
},p1:{
x:800.8190303695833,y:759.7194788896098
},p2:{
x:819.1184573002755,y:754.6135288091521
}
},{
p0:{
x:836.7493112947659,y:759.3939393939393
},p3:{
x:900.9422010520136,y:764.1865196794997
},p1:{
x:859.0008485514016,
y:758.2758481354451
},p2:{
x:876.5784601050112,y:758.2522693401978
}
},{
p0:{
x:900.9422010520136,y:764.1865196794997
},p3:{
x:954.8760330578513,y:758.5123966942149
},p1:{
x:918.117451873825,y:760.3348093849311
},p2:{
x:939.1147493445714,y:758.6485452216099
}
},{
p0:{
x:954.8760330578513,y:758.5123966942149
},p3:{
x:1025.5665922698631,y:757.8559934587859
},p1:{
x:998.6647081054487,y:758.6546300719962
},p2:{
x:973.4726668996024,y:758.8379361898852
}
},{
p0:{
x:1025.5665922698631,y:757.8559934587859
},p3:{
x:1093.4986225895318,
y:757.6308539944904
},p1:{
x:1048.593187344462,y:754.7260985412997
},p2:{
x:1071.9689007099785,y:755.6312200362714
}
},{
p0:{
x:1093.4986225895318,y:757.6308539944904
},p3:{
x:1173.055997261817,y:757.0809356408226
},p1:{
x:1153.2361183408327,y:758.8143573946383
},p2:{
x:1121.2047053007132,y:755.5779775953907
}
},{
p0:{
x:1173.055997261817,y:757.0809356408226
},p3:{
x:1240.9347851406053,y:758.8318513394992
},p1:{
x:1197.0706199179021,y:757.5836964039962
},p2:{
x:1224.8008043411608,y:762.0682311387465
}
},{
p0:{
x:1240.9347851406053,
y:758.8318513394992
},p3:{
x:1819.183673469388,y:809.7959183673471
},p1:{
x:1469.795918367347,y:763.2653061224489
},p2:{
x:1622.4489795918366,y:763.2653061224489
}
},{
p0:{
x:1819.183673469388,y:809.7959183673471
},p3:{
x:2156.7346938775504,y:638.3673469387755
},p1:{
x:1985.3061224489797,y:848.9795918367347
},p2:{
x:2096.326530612245,y:740.4081632653063
}
},{
p0:{
x:2156.7346938775504,y:638.3673469387755
},p3:{
x:2757.95918367347,y:321.6326530612245
},p1:{
x:2240,y:514.6938775510206
},p2:{
x:2397.551020408163,y:333.469387755102
}
},
{
p0:{
x:2757.95918367347,y:321.6326530612245
},p3:{
x:3559.1836734693875,y:896.3265306122449
},p1:{
x:3177.9591836734694,y:343.67346938775495
},p2:{
x:3354.285714285715,y:494.6938775510203
}
},{
p0:{
x:3559.1836734693875,y:896.3265306122449
},p3:{
x:4435.510204081632,y:893.0612244897958
},p1:{
x:3772.6530612244896,y:898.7755102040817
},p2:{
x:3964.4897959183672,y:897.1428571428571
}
},{
p0:{
x:4435.510204081632,y:893.0612244897958
},p3:{
x:4822.448979591837,y:1014.6938775510206
},p1:{
x:4682.857142857142,y:886.5306122448978
},
p2:{
x:4710.612244897959,y:919.1836734693876
}
},{
p0:{
x:4822.448979591837,y:1014.6938775510206
},p3:{
x:5218.367346938776,y:964.0816326530612
},p1:{
x:4943.265306122449,y:1040.8163265306123
},p2:{
x:5126.122448979591,y:1035.9183673469388
}
},{
p0:{
x:5218.367346938776,y:964.0816326530612
}
}],[{
p0:{
x:5482.04081632653,y:824.0816326530612
},p3:{
x:5878.775510204081,y:824.0816326530612
},p1:{
x:5604.897959183673,y:824.0816326530612
},p2:{
x:5692.244897959184,y:824.0816326530612
}
},{
p0:{
x:5878.775510204081,y:823.2653061224489
},
x:5878.775510204081,y:824.0816326530612
}],[{
p0:{
x:3537.1428571428573,y:543.6734693877553
},p3:{
x:4323.265306122448,y:543.6734693877553
},p1:{
x:3895.5102040816328,y:543.6734693877553
},p2:{
x:4092.2448979591836,y:543.6734693877553
}
},{
p0:{
x:4323.265306122448,y:542.8571428571429
},p3:{
x:4410.653061224491,y:436.57142857142867
},p1:{
x:4345.306122448979,y:500.4081632653061
},p2:{
x:4388.5714285714275,y:498.7755102040816
},x:4323.265306122448,y:543.6734693877553
},{
p0:{
x:4410.653061224491,y:436.57142857142867
},p3:{
x:4499.591836734694,
y:546.1224489795919
},p1:{
x:4429.387755102041,y:502.04081632653055
},p2:{
x:4482.448979591837,y:489.7959183673469
}
},{
p0:{
x:4499.591836734694,y:546.1224489795919
},p3:{
x:4596.816326530612,y:431.14285714285705
},p1:{
x:4526.530612244898,y:489.7959183673469
},p2:{
x:4574.693877551021,y:492.2448979591837
}
},{
p0:{
x:4596.816326530612,y:431.14285714285705
},p3:{
x:4670.979591836734,y:550.3673469387755
},p1:{
x:4621.632653061225,y:493.06122448979596
},p2:{
x:4667.346938775511,y:488.97959183673476
}
},{
p0:{
x:4670.979591836734,
y:550.3673469387755
},p3:{
x:4795.510204081632,y:547.7551020408164
},p1:{
x:4733.183673469387,y:537.9591836734693
},p2:{
x:4768,y:538.7755102040816
}
},{
p0:{
x:4795.510204081632,y:547.7551020408164
},p3:{
x:5159.591836734694,y:546.9387755102041
},p1:{
x:4951.428571428572,y:546.9387755102041
},p2:{
x:5015.918367346939,y:546.1224489795918
}
},{
p0:{
x:5159.591836734694,y:546.9387755102041
}
}],[],[{
p0:{
x:633.5979292493529,y:764.4521138912856
},p3:{
x:701.5185504745469,y:689.905090595341
},p1:{
x:658.4469370146679,y:729.6635030198447
},
p2:{
x:679.1544434857636,y:708.9559965487489
}
},{
p0:{
x:701.5185504745469,y:689.905090595341
},p3:{
x:786.0051768766177,y:762.7955133735979
},p1:{
x:732.1656600517688,y:708.1276962899051
},p2:{
x:766.9542709232097,y:736.2899050905952
}
},{
p0:{
x:786.0051768766177,y:762.7955133735979
},p3:{
x:877.1182053494393,y:679.9654874892149
},p1:{
x:817.4805867126835,y:736.2899050905954
},p2:{
x:843.1578947368422,y:703.986194995686
}
},{
p0:{
x:877.1182053494393,y:679.9654874892149
},p3:{
x:953.3218291630717,y:759.4823123382225
},p1:{
x:901.9672131147541,
y:697.3597929249353
},p2:{
x:927.6445211389131,y:725.5220017256255
}
},{
p0:{
x:953.3218291630717,y:759.4823123382225
},p3:{
x:1027.8688524590164,y:668.3692838654013
},p1:{
x:979.8274374460741,y:725.5220017256254
},p2:{
x:1005.5047454702329,y:692.3899913718724
}
},{
p0:{
x:1027.8688524590164,y:668.3692838654013
},p3:{
x:1096.6177739430543,y:757.8257118205349
},p1:{
x:1059.344262295082,y:703.986194995686
},p2:{
x:1076.7385677308025,y:726.3503019844694
}
},{
p0:{
x:1096.6177739430543,y:757.8257118205349
}
}],[{
p0:{
x:5721.142857142857,
y:758.2857142857142
}
}]],level8:[[{
p0:{
x:236.32653061224488,y:762.0408163265307
},p3:{
x:519.9213828011415,y:768.7954337407788
},p1:{
x:393.8775510204081,y:762.0408163265307
},p2:{
x:462.40590167465405,y:762.0408163265307
}
},{
p0:{
x:519.9213828011415,y:768.7954337407788
},p3:{
x:634.5759829041193,y:751.8089506240141
},p1:{
x:557.1723471219755,y:767.2417627946531
},p2:{
x:596.6812766668847,y:757.5447930976835
},x:633.0612244897959,y:762.0408163265307
},{
p0:{
x:634.5759829041193,y:751.8089506240141
},p3:{
x:734.5647891726087,
y:760.4615597083815
},p1:{
x:673.2405852722477,y:760.8848862818642
},p2:{
x:711.0608604635948,y:762.324661825741
}
},{
p0:{
x:734.5647891726087,y:760.4615597083815
},p3:{
x:800.0478277619079,y:753.6464670693501
},p1:{
x:756.6405721886655,y:757.9913793730055
},p2:{
x:780.0700698517919,y:755.8189232211776
}
},{
p0:{
x:800.0478277619079,y:753.6464670693501
},p3:{
x:860.3904722446338,y:761.0825937475012
},p1:{
x:818.485793410236,y:752.5532610828845
},p2:{
x:837.6936551894574,y:753.8813900579308
}
},{
p0:{
x:860.3904722446338,y:761.0825937475012
},
p3:{
x:951.3894037520806,y:769.5026058134716
},p1:{
x:898.5084716195295,y:762.0269376421932
},p2:{
x:922.8567275053246,y:764.0389018513271
}
},{
p0:{
x:951.3894037520806,y:769.5026058134716
},p3:{
x:1044.3747137966377,y:770.3329771691489
},p1:{
x:972.1770354056275,y:773.5125784106356
},p2:{
x:1023.2176890032491,y:767.3161938405401
}
},{
p0:{
x:1044.3747137966377,y:770.3329771691489
},p3:{
x:1095.0663264935276,y:766.7091156225246
},p1:{
x:1058.8602746098547,y:769.7631144740765
},p2:{
x:1076.6911620401663,y:766.2113580031545
}
},
{
p0:{
x:1095.0663264935276,y:766.7091156225246
},p3:{
x:1137.280359362394,y:771.9472004768242
},p1:{
x:1108.6988377417738,y:769.8003299970198
},p2:{
x:1129.6697849204447,y:764.5599191725368
}
},{
p0:{
x:1137.280359362394,y:771.9472004768242
},p3:{
x:1195.7391133692406,y:773.3520864679415
},p1:{
x:1150.0477550753403,y:776.3060686015834
},p2:{
x:1171.0187022540106,y:772.3333115273631
}
},{
p0:{
x:1195.7391133692406,y:773.3520864679415
},p3:{
x:1262.5874964565296,y:774.256888869506
},p1:{
x:1220.3478779156403,y:779.013497895724
},
p2:{
x:1232.1056571956076,y:778.764619086039
}
},{
p0:{
x:1262.5874964565296,y:774.256888869506
},p3:{
x:1371.1592780770043,y:771.2540613620009
},p1:{
x:1291.408738379235,y:780.5905056804554
},p2:{
x:1316.4524593500366,y:773.3520864679416
}
},{
p0:{
x:1371.1592780770043,y:771.2540613620009
},p3:{
x:1619.6496507410395,y:757.2959142879988
},p1:{
x:1403.5158493062067,y:744.9054711179922
},p2:{
x:1485.352784258997,y:746.5313242765869
}
},{
p0:{
x:1619.6496507410395,y:757.2959142879988
},p3:{
x:2207.9889807162535,y:747.052341597796
},
p1:{
x:1706.3911845730026,y:747.9338842975208
},p2:{
x:1913.5537190082646,y:746.1707988980717
}
},{
p0:{
x:2207.9889807162535,y:747.052341597796
},p3:{
x:2751.9559228650137,y:751.4600550964187
},p1:{
x:2397.575757575758,y:889.8622589531682
},p2:{
x:2580.936639118457,y:892.0110192837466
}
},{
p0:{
x:2751.9559228650137,y:751.4600550964187
},p3:{
x:3234.721356040618,y:748.1750583309712
},p1:{
x:2995.918649192816,y:756.7299766676116
},p2:{
x:3111.6984670402753,y:753.2782369146006
}
},{
p0:{
x:3234.721356040618,y:748.1750583309712
},
p3:{
x:3414.4041518567788,y:820.8593006098404
},p1:{
x:3302.483118544524,y:765.222093809285
},p2:{
x:3356.717765324145,y:787.0001526417933
}
},{
p0:{
x:3414.4041518567788,y:820.8593006098404
},p3:{
x:3572.2654222726183,y:731.2512992724073
},p1:{
x:3461.225931660089,y:792.7243652645428
},p2:{
x:3508.8548231172367,y:767.3829201101929
}
},{
p0:{
x:3572.2654222726183,y:731.2512992724073
},p3:{
x:3699.730914324342,y:832.3821569012264
},p1:{
x:3600.4747886638024,y:758.3186143032631
},p2:{
x:3648.687498637127,y:785.0137741046832
}
},
{
p0:{
x:3699.730914324342,y:832.3821569012264
},p3:{
x:3839.712451936007,y:736.7894342804393
},p1:{
x:3754.8843193266316,y:792.6127186957124
},p2:{
x:3799.831367161662,y:765.5081881419133
}
},{
p0:{
x:3839.712451936007,y:736.7894342804393
},p3:{
x:3922.3169570495065,y:671.625053606344
},p1:{
x:3868.1078959419087,y:712.4272225735406
},p2:{
x:3897.6709769801637,y:696.9804545817979
}
},{
p0:{
x:3922.3169570495065,y:671.625053606344
},p3:{
x:4004.0771349862257,y:731.2396694214876
},p1:{
x:3945.658067845643,y:701.7370636080158
},
p2:{
x:3975.632845606461,y:718.8957456551606
}
},{
p0:{
x:4004.0771349862257,y:731.2396694214876
},p3:{
x:4101.046831955923,y:792.0661157024794
},p1:{
x:4041.101928374656,y:753.2782369146006
},p2:{
x:4071.0743801652893,y:774.435261707989
}
},{
p0:{
x:4101.046831955923,y:792.0661157024794
},p3:{
x:4196.4738292011025,y:717.1349862258953
},p1:{
x:4163.856749311296,y:740.9366391184574
},p2:{
x:4134.765840220385,y:765.6198347107438
}
},{
p0:{
x:4196.4738292011025,y:717.1349862258953
},p3:{
x:5219.2837465564735,y:715.3719008264462
},
p1:{
x:4525.179063360882,y:719.7796143250689
},p2:{
x:4691.790633608815,y:718.8980716253443
}
},{
p0:{
x:5219.2837465564735,y:715.3719008264462
},p3:{
x:5595.151515151515,y:713.6088154269972
},p1:{
x:5412.67217630854,y:522.3140495867768
},p2:{
x:5514.0495867768595,y:641.3223140495868
}
},{
p0:{
x:5595.151515151515,y:713.6088154269972
},p3:{
x:5936.969696969697,y:711.8457300275483
},p1:{
x:5717.465564738292,y:838.7878787878788
},p2:{
x:5852.341597796143,y:835.2617079889808
}
},{
p0:{
x:5936.969696969697,y:711.8457300275483
}
}],
[],[{
p0:{
x:753.2981530343008,y:760.844327176781
},p3:{
x:819.1556728232191,y:667.1240105540896
},p1:{
x:772.7176781002639,y:738.0474934036941
},p2:{
x:793.8258575197889,y:699.2084432717677
}
},{
p0:{
x:819.1556728232191,y:667.1240105540896
},p3:{
x:883.7994722955145,y:759.155672823219
},p1:{
x:849.1820580474935,y:705.1187335092349
},p2:{
x:863.5356200527705,y:728.759894459103
}
},{
p0:{
x:883.7994722955145,y:759.155672823219
}
}],[],[{
p0:{
x:1336.88654353562,y:772.9815303430081
},p3:{
x:1409.4986807387859,y:669.9736147757257
},
p1:{
x:1365.5936675461744,y:726.5435356200528
},p2:{
x:1386.7018469656991,y:695.3034300791558
}
},{
p0:{
x:1409.4986807387859,y:669.9736147757257
},p3:{
x:1497.3087071240104,y:755.2506596306068
},p1:{
x:1440.7387862796832,y:702.0580474934037
},p2:{
x:1459.3139841688653,y:725.6992084432718
}
},{
p0:{
x:1497.3087071240104,y:755.2506596306068
}
}],[{
p0:{
x:1683.9050131926124,y:756.9393139841688
},p3:{
x:1751.4511873350925,y:674.1952506596306
},p1:{
x:1706.7018469656994,y:726.5435356200528
},p2:{
x:1723.588390501319,y:708.8126649076517
}
},
{
p0:{
x:1751.4511873350925,y:674.1952506596306
},p3:{
x:1819.8416886543534,y:751.8733509234828
},p1:{
x:1779.3139841688655,y:698.6807387862796
},p2:{
x:1797.0448548812662,y:722.3218997361478
}
},{
p0:{
x:1819.8416886543534,y:751.8733509234828
}
}],[{
p0:{
x:5800.0527704485485,y:729.0765171503958
}
}]],level18:[[{
p0:{
x:236.32653061224488,y:762.0408163265307
},p3:{
x:633.0612244897959,y:762.0408163265307
},p1:{
x:393.8775510204081,y:762.0408163265307
},p2:{
x:537.5510204081633,y:762.0408163265307
}
},{
p0:{
x:633.0612244897959,
y:762.0408163265307
},x:633.0612244897959,y:762.0408163265307
}],[],[{
p0:{
x:1268.1632653061222,y:598.3673469387757
},p3:{
x:1106.530612244898,y:651.8367346938772
},p1:{
x:1224.081632653061,y:611.0204081632655
},p2:{
x:1166.9387755102039,y:629.7959183673469
}
},{
p0:{
x:1106.530612244898,y:651.8367346938772
},p3:{
x:797.9591836734695,y:761.2244897959183
},p1:{
x:1032.2448979591836,y:678.7755102040816
},p2:{
x:895.1020408163267,y:723.6734693877552
}
},{
p0:{
x:797.9591836734695,y:761.2244897959183
},p3:{
x:1099.183673469388,
y:959.1836734693878
},p1:{
x:929.3877551020407,y:847.3469387755101
},p2:{
x:1003.6734693877551,y:895.5102040816327
}
},{
p0:{
x:1099.183673469388,y:959.1836734693878
}
}],[{
p0:{
x:1401.2244897959183,y:569.795918367347
},p3:{
x:1830.2040816326528,y:556.734693877551
},p1:{
x:1521.6326530612246,y:593.4693877551019
},p2:{
x:1660.408163265306,y:594.2857142857142
}
},{
p0:{
x:1830.2040816326528,y:556.734693877551
}
}],[{
p0:{
x:1951.0204081632653,y:551.8367346938777
},p3:{
x:1948.5714285714284,y:871.0204081632653
},p1:{
x:1951.0204081632653,
y:663.6734693877551
},p2:{
x:1949.3877551020407,y:749.3877551020407
}
},{
p0:{
x:1948.5714285714284,y:871.0204081632653
}
}],[{
p0:{
x:2066.9387755102034,y:560.8163265306122
},p3:{
x:2561.6326530612246,y:540.408163265306
},p1:{
x:2226.122448979592,y:608.9795918367346
},p2:{
x:2423.6734693877547,y:613.061224489796
}
},{
p0:{
x:2561.6326530612246,y:540.408163265306
}
}],[{
p0:{
x:2683.673469387755,y:522.4489795918367
},p3:{
x:2685.3061224489793,y:851.0204081632654
},p1:{
x:2684.4897959183677,y:624.0816326530611
},p2:{
x:2685.3061224489797,
y:676.3265306122448
}
},{
p0:{
x:2685.3061224489793,y:851.0204081632654
}
}],[{
p0:{
x:2797.1428571428573,y:528.5714285714284
},p3:{
x:3195.510204081633,y:508.97959183673464
},p1:{
x:2905.714285714286,y:608.1632653061222
},p2:{
x:3113.877551020408,y:599.1836734693878
}
},{
p0:{
x:3195.510204081633,y:508.97959183673464
}
}],[{
p0:{
x:3286.122448979592,y:490.204081632653
},p3:{
x:3282.8571428571427,y:770.204081632653
},p1:{
x:3286.1224489795923,y:543.6734693877551
},p2:{
x:3283.673469387755,y:593.469387755102
}
},{
p0:{
x:3282.8571428571427,
y:770.204081632653
}
}],[{
p0:{
x:3377.5510204081634,y:501.2244897959185
},p3:{
x:3809.471757040547,y:426.13537235474666
},p1:{
x:3477.959183673469,y:594.2857142857144
},p2:{
x:3657.0319315061115,y:543.4580798018416
}
},{
p0:{
x:3809.471757040547,y:426.13537235474666
}
}],[{
p0:{
x:3995.918367346939,y:682.4489795918366
},p3:{
x:4791.282186541822,y:681.6735353268932
},p1:{
x:4602.677788401305,y:682.4489795918366
},p2:{
x:4690.7566516105635,y:683.2244238567802
}
},{
p0:{
x:4791.282186541822,y:681.6735353268932
},p3:{
x:5234.322640203091,
y:783.1749695031488
},p1:{
x:5128.077544426495,y:473.4825755827371
},p2:{
x:4990.664336817117,y:803.5448880683127
},x:4989.7959183673465,y:682.4489795918366
},{
p0:{
x:5234.322640203091,y:783.1749695031488
},p3:{
x:5453.136395107316,y:698.6515446243118
},p1:{
x:5296.760056958192,y:680.2403020534474
},p2:{
x:5386.785466144037,y:688.341210508611
}
},{
p0:{
x:5453.136395107316,y:698.6515446243118
},p3:{
x:5612.771092281823,y:581.5185783521812
},p1:{
x:5494.240875671756,y:587.6766344663876
},p2:{
x:5570.933368500874,y:616.0528831888168
}
},
{
p0:{
x:5612.771092281823,y:581.5185783521812
},p3:{
x:5938.367346938774,y:683.6734693877551
},p1:{
x:5806.122448979591,y:682.0408163265306
},p2:{
x:5833.877551020408,y:682.0408163265306
}
},{
p0:{
x:5938.367346938774,y:683.6734693877551
}
}],[{
p0:{
x:5881.34306752816,y:589.3489468195216
}
}]],level16:[[{
p0:{
x:85.3061224489796,y:760.4081632653064
},p3:{
x:633.0612244897959,y:760.4081632653064
},p1:{
x:393.8775510204081,y:760.4081632653064
},p2:{
x:537.5510204081633,y:760.4081632653064
}
},{
p0:{
x:633.0612244897959,y:762.0408163265307
},
p3:{
x:935.8989822842062,y:594.8801895428356
},p1:{
x:802.0408163265306,y:757.5510204081631
},p2:{
x:832.341823272845,y:667.7787948952667
},x:633.0612244897959,y:760.4081632653064
},{
p0:{
x:935.8989822842062,y:594.8801895428356
},p3:{
x:1022.3649776533305,y:497.78256421302035
},p1:{
x:957.4034785418125,y:539.9989230520705
},p2:{
x:996.6388455118195,y:523.1123795164503
}
},{
p0:{
x:1022.3649776533305,y:497.78256421302035
},p3:{
x:1113.7289322061279,y:455.5662053739702
},p1:{
x:1049.751763502235,y:490.1836196219913
},p2:{
x:1077.082548058801,
y:481.7403478541813
}
},{
p0:{
x:1113.7289322061279,y:455.5662053739702
},p3:{
x:1197.9591836734694,y:750.6122448979592
},p1:{
x:1060,y:562.4489795918367
},p2:{
x:1095.1020408163265,y:661.2244897959183
}
},{
p0:{
x:1197.9591836734694,y:750.6122448979592
},p3:{
x:1414.285714285714,y:747.7551020408162
},p1:{
x:1257.1590113618006,y:781.457110548705
},p2:{
x:1339.299983845781,y:791.3930321468955
}
},{
p0:{
x:1414.285714285714,y:747.7551020408162
},p3:{
x:2132.6530612244896,y:749.387755102041
},p1:{
x:1700,y:749.3877551020407
},p2:{
x:1798.7755102040815,
y:749.3877551020407
}
},{
p0:{
x:2132.6530612244896,y:749.387755102041
}
}],[{
p0:{
x:2302.4489795918366,y:897.5510204081631
},p3:{
x:2299.183673469388,y:748.5714285714284
},p1:{
x:2300,y:791.0204081632653
},p2:{
x:2300.816326530612,y:840.8163265306123
}
},{
p0:{
x:2299.183673469388,y:748.5714285714284
},p3:{
x:2495.918367346939,y:750.204081632653
},p1:{
x:2399.591836734694,y:749.3877551020408
},p2:{
x:2439.591836734694,y:747.7551020408163
}
},{
p0:{
x:2495.918367346939,y:750.204081632653
},p3:{
x:2503.265306122449,y:898.7755102040817
},
p1:{
x:2499.183673469388,y:795.1020408163265
},p2:{
x:2501.632653061224,y:836.734693877551
}
},{
p0:{
x:2503.265306122449,y:898.7755102040817
}
},{
p0:{
x:1070.204081632653,y:350.2040816326531
}
},{
p0:{
x:2185.3061224489797,y:817.9591836734694
}
}],[{
p0:{
x:2633.469387755102,y:902.8571428571429
},p3:{
x:2627.7551020408164,y:746.9387755102041
},p1:{
x:2631.8367346938776,y:808.1632653061224
},p2:{
x:2634.285714285714,y:846.530612244898
}
},{
p0:{
x:2627.7551020408164,y:746.9387755102041
},p3:{
x:2849.795918367347,y:745.3061224489795
},
p1:{
x:2715.1020408163267,y:744.4897959183673
},p2:{
x:2780.4081632653056,y:745.3061224489796
}
},{
p0:{
x:2849.795918367347,y:745.3061224489795
},p3:{
x:2855.5102040816328,y:898.7755102040817
},p1:{
x:2850.612244897959,y:792.6530612244898
},p2:{
x:2853.0612244897957,y:839.1836734693877
}
},{
p0:{
x:2855.5102040816328,y:898.7755102040817
}
}],[{
p0:{
x:2991.8367346938776,y:895.5102040816328
},p3:{
x:2991.836734693877,y:739.5918367346939
},p1:{
x:2991.0204081632655,y:789.3877551020407
},p2:{
x:2991.0204081632655,y:826.9387755102041
}
},
{
p0:{
x:2991.836734693877,y:739.5918367346939
},p3:{
x:3208.9795918367345,y:742.0408163265306
},p1:{
x:3081.6326530612246,y:740.408163265306
},p2:{
x:3130.612244897959,y:738.7755102040817
}
},{
p0:{
x:3208.9795918367345,y:742.0408163265306
},p3:{
x:3212.2448979591836,y:893.0612244897959
},p1:{
x:3209.795918367347,y:800.8163265306123
},p2:{
x:3212.2448979591836,y:836.734693877551
}
},{
p0:{
x:3212.2448979591836,y:893.0612244897959
}
}],[{
p0:{
x:3330.612244897959,y:807.3469387755101
},p3:{
x:3798.3673469387754,y:807.3469387755101
},
p1:{
x:3549.3877551020405,y:807.3469387755101
},p2:{
x:3671.8367346938776,y:807.3469387755101
}
},{
p0:{
x:3798.3673469387754,y:812.2448979591836
},p3:{
x:4015.3658930590705,y:713.0450702708523
},p1:{
x:3893.877551020408,y:800.8163265306123
},p2:{
x:3955.918367346939,y:761.6326530612245
},x:3798.3673469387754,y:807.3469387755101
},{
p0:{
x:4015.3658930590705,y:713.0450702708523
}
}],[{
p0:{
x:1163.673469387755,y:291.8367346938776
},p3:{
x:1409.795918367347,y:451.0204081632653
},p1:{
x:1274.2857142857144,y:368.5714285714286
},
p2:{
x:1326.5306122448976,y:399.5918367346939
}
},{
p0:{
x:1409.795918367347,y:451.0204081632653
},p3:{
x:2360.408163265306,y:445.3061224489796
},p1:{
x:2206.122448979592,y:446.93877551020404
},p2:{
x:2262.4489795918366,y:446.1224489795918
}
},{
p0:{
x:2360.408163265306,y:445.3061224489796
},p3:{
x:2877.5510204081634,y:443.67346938775506
},p1:{
x:2653.877551020408,y:444.48979591836735
},p2:{
x:2714.285714285714,y:443.67346938775506
}
},{
p0:{
x:2877.5510204081634,y:443.67346938775506
},p3:{
x:2958.0431856119753,y:362.5900597706101
},
p1:{
x:2899.183673469388,y:424.0816326530612
},p2:{
x:2936.734693877551,y:422.4489795918367
}
},{
p0:{
x:2958.0431856119753,y:362.5900597706101
},p3:{
x:3029.7959183673474,y:446.1224489795918
},p1:{
x:2977.5510204081634,y:419.99999999999994
},p2:{
x:3010.2040816326535,y:422.4489795918367
}
},{
p0:{
x:3029.7959183673474,y:446.1224489795918
},p3:{
x:3113.0612244897957,y:362.50605783210375
},p1:{
x:3053.469387755102,y:421.63265306122446
},p2:{
x:3091.0204081632655,y:422.4489795918367
}
},{
p0:{
x:3113.0612244897957,y:362.50605783210375
},
p3:{
x:3203.2653061224487,y:450.204081632653
},p1:{
x:3143.6734693877547,y:416.734693877551
},p2:{
x:3182.0408163265306,y:419.1836734693877
}
},{
p0:{
x:3203.2653061224487,y:450.204081632653
},p3:{
x:3461.224489795918,y:453.469387755102
},p1:{
x:3324.8979591836733,y:452.2448979591837
},p2:{
x:3393.469387755102,y:453.0612244897959
}
},{
p0:{
x:3461.224489795918,y:453.469387755102
}
}],[{
p0:{
x:4216.721770502397,y:619.658607506327
},p3:{
x:4785.636745463357,y:514.8037262398362
},p1:{
x:4563.310537935491,y:565.6216681923429
},
p2:{
x:4675.694362177588,y:545.3578159495988
}
},{
p0:{
x:4785.636745463357,y:514.8037262398362
},p3:{
x:5185.75090194389,y:401.76619460449075
},p1:{
x:4864.124710570242,y:579.0835173119377
},p2:{
x:5011.097948414195,y:373.2744601798503
},x:5044.897959183673,y:519.1836734693877
},{
p0:{
x:5185.75090194389,y:401.76619460449075
},p3:{
x:5650.945021808195,y:510.2202358515965
},p1:{
x:5332.780141080179,y:418.0571859350601
},p2:{
x:5488.881589575144,y:458.89935921598186
}
},{
p0:{
x:5650.945021808195,y:510.2202358515965
},p3:{
x:5771.662269129288,
y:527.0227774487104
},p1:{
x:5699.644607183243,y:517.7717947337247
},p2:{
x:5747.844488718972,y:525.9092132895374
}
},{
p0:{
x:5771.662269129288,y:527.0227774487104
},p3:{
x:5930.2040816326535,y:526.9387755102042
},p1:{
x:5804.112864143018,y:549.7636099294599
},p2:{
x:5867.390016692693,y:535.4660492165203
}
},{
p0:{
x:5930.2040816326535,y:526.9387755102042
}
}],[{
p0:{
x:5855.510204081633,y:461.63265306122446
}
}]],level13:[[{
p0:{
x:236.32653061224488,y:762.0408163265307
},p3:{
x:633.0612244897959,y:762.0408163265307
},p1:{
x:393.8775510204081,
y:762.0408163265307
},p2:{
x:537.5510204081633,y:762.0408163265307
}
},{
p0:{
x:633.0612244897959,y:762.0408163265307
},x:633.0612244897959,y:762.0408163265307
}],[],[{
p0:{
x:783.6734693877552,y:766.938775510204
},p3:{
x:1192.3637634925492,y:724.4041428134424
},p1:{
x:857.1428571428569,y:860.8163265306122
},p2:{
x:949.8282567845126,y:843.0721496307303
}
},{
p0:{
x:1192.3637634925492,y:724.4041428134424
}
}],[{
p0:{
x:1344.0816326530612,y:775.1020408163267
},p3:{
x:1828.4377048463923,y:735.2278984398899
},p1:{
x:1424.081632653061,
y:626.5306122448981
},p2:{
x:1566.777957435651,y:624.0816326530613
}
},{
p0:{
x:1828.4377048463923,y:735.2278984398899
}
}],[{
p0:{
x:2004.8979591836735,y:783.265306122449
},p3:{
x:2394.638814840712,y:716.5153170475897
},p1:{
x:2065.3061224489797,y:853.4693877551019
},p2:{
x:2247.3469387755104,y:864.4897959183672
}
},{
p0:{
x:2394.638814840712,y:716.5153170475897
}
}],[{
p0:{
x:2761.2244897959185,y:602.8571428571429
},p3:{
x:3973.4693877551017,y:602.8571428571429
},p1:{
x:3922.0408163265306,y:602.8571428571429
},p2:{
x:3940,y:602.8571428571429
}
},
{
p0:{
x:3973.4693877551017,y:602.8571428571429
},p3:{
x:4586.318227505136,y:596.6901193025391
},p1:{
x:4439.44937289691,y:599.773631079841
},p2:{
x:4535.82834418564,y:600.8014683389417
},x:3973.4693877551017,y:602.8571428571429
},{
p0:{
x:4586.318227505136,y:596.6901193025391
},p3:{
x:4897.925971245028,y:605.1243281038327
},p1:{
x:4804.226718524669,y:657.9443254817987
},p2:{
x:4838.063191015163,y:582.5608530350041
}
},{
p0:{
x:4897.925971245028,y:605.1243281038327
},p3:{
x:5124.22671852467,y:431.41983131582407
},p1:{
x:4890.163003102741,
y:663.8771140147707
},p2:{
x:4969.4987545339345,y:486.2115981296159
}
},{
p0:{
x:5124.22671852467,y:431.41983131582407
},p3:{
x:5382.126469431455,y:530.2740025346325
},p1:{
x:5034.874797884892,y:652.4555346763972
},p2:{
x:5589.59402176288,y:173.00790980203647
}
},{
p0:{
x:5382.126469431455,y:530.2740025346325
},p3:{
x:5521.955163221605,y:551.0125420617926
},p1:{
x:5389.736485600663,y:652.5446838264213
},p2:{
x:5468.318839313028,y:628.9323952278983
}
},{
p0:{
x:5521.955163221605,y:551.0125420617926
}
}],[{
p0:{
x:2511.8367346938776,
y:962.4489795918366
},p3:{
x:3190.2040816326526,y:962.4489795918366
},p1:{
x:3158.3673469387754,y:962.4489795918366
},p2:{
x:3138.7755102040815,y:962.4489795918366
}
},{
p0:{
x:3190.2040816326526,y:966.530612244898
},x:3190.2040816326526,y:962.4489795918366
}],[{
p0:{
x:3291.4285714285716,y:1086.1224489795918
},p3:{
x:3681.6326530612246,y:890.204081632653
},p1:{
x:3646.530612244898,y:905.7142857142857
},p2:{
x:3627.7551020408164,y:914.6938775510204
}
},{
p0:{
x:3681.6326530612246,y:890.204081632653
},p3:{
x:4002.8571428571427,
y:1091.0204081632653
},p1:{
x:3846.122448979592,y:995.5102040816327
},p2:{
x:3877.142857142857,y:1015.1020408163266
}
},{
p0:{
x:4002.8571428571427,y:1091.0204081632653
}
}],[{
p0:{
x:4148.571428571428,y:1099.1836734693877
},p3:{
x:4508.571428571428,y:889.3877551020408
},p1:{
x:4350.6122448979595,y:979.1836734693877
},p2:{
x:4380.816326530612,y:963.6734693877551
}
},{
p0:{
x:4508.571428571428,y:889.3877551020408
},p3:{
x:4813.877551020408,y:1100.8163265306123
},p1:{
x:4650.6122448979595,y:988.1632653061224
},p2:{
x:4670.2040816326535,
y:1002.0408163265306
}
},{
p0:{
x:4813.877551020408,y:1100.8163265306123
}
}],[{
p0:{
x:4893.877551020407,y:1145.7142857142858
},p3:{
x:5415.510204081633,y:956.734693877551
},p1:{
x:5040,y:1209.795918367347
},p2:{
x:5219.591836734694,y:1180.4081632653063
}
},{
p0:{
x:5415.510204081633,y:956.734693877551
}
}],[{
p0:{
x:5577.959183673469,y:829.7959183673469
},p3:{
x:5960.816326530613,y:829.7959183673469
},p1:{
x:5809.7959183673465,y:829.7959183673469
},p2:{
x:5901.224489795917,y:829.7959183673469
}
},{
p0:{
x:5960.816326530613,y:828.1632653061225
},
x:5960.816326530613,y:829.7959183673469
}],[{
p0:{
x:5849.795918367347,y:743.2653061224489
}
}]],level6:[[{
p0:{
x:236.32653061224488,y:762.0408163265307
},p3:{
x:633.0612244897959,y:762.0408163265307
},p1:{
x:393.8775510204081,y:762.0408163265307
},p2:{
x:537.5510204081633,y:762.0408163265307
}
},{
p0:{
x:633.0612244897959,y:762.0408163265307
},p3:{
x:913.8775510204081,y:560.4081632653061
},p1:{
x:757.9591836734694,y:672.2448979591836
},p2:{
x:836.3265306122448,y:615.1020408163265
}
},{
p0:{
x:913.8775510204081,y:560.4081632653061
},
p3:{
x:916.3265306122448,y:759.5918367346939
},p1:{
x:913.0612244897959,y:633.0612244897959
},p2:{
x:914.6938775510204,y:673.8775510204082
}
},{
p0:{
x:916.3265306122448,y:759.5918367346939
},p3:{
x:1239.1836734693877,y:569.3877551020408
},p1:{
x:1141.2244897959183,y:628.1632653061224
},p2:{
x:1173.061224489796,y:611.8367346938776
}
},{
p0:{
x:1239.1836734693877,y:569.3877551020408
},p3:{
x:1233.469387755102,y:768.5714285714286
},p1:{
x:1237.5510204081634,y:638.7755102040817
},p2:{
x:1235.9183673469388,y:693.4693877551019
}
},
{
p0:{
x:1233.469387755102,y:768.5714285714286
},p3:{
x:1591.4285714285713,y:567.7551020408164
},p1:{
x:1406.938775510204,y:671.4285714285714
},p2:{
x:1463.265306122449,y:639.5918367346939
}
},{
p0:{
x:1591.4285714285713,y:567.7551020408164
},p3:{
x:1595.5102040816328,y:775.1020408163265
},p1:{
x:1593.061224489796,y:633.8775510204082
},p2:{
x:1593.061224489796,y:689.3877551020408
}
},{
p0:{
x:1595.5102040816328,y:775.1020408163265
},p3:{
x:1851.4285714285713,y:562.0408163265306
},p1:{
x:1788.5714285714284,y:614.2857142857142
},
p2:{
x:1702.8571428571427,y:686.1224489795917
}
},{
p0:{
x:1851.4285714285713,y:562.0408163265306
},p3:{
x:1850.612244897959,y:778.3673469387754
},p1:{
x:1850.612244897959,y:667.3469387755101
},p2:{
x:1850.612244897959,y:708.1632653061224
}
},{
p0:{
x:1850.612244897959,y:778.3673469387754
},p3:{
x:2657.1428571428573,y:771.8367346938776
},p1:{
x:2566.9387755102043,y:771.8367346938774
},p2:{
x:2610.204081632653,y:771.0204081632653
}
},{
p0:{
x:2657.1428571428573,y:771.8367346938776
},p3:{
x:3310.612244897959,y:1252.2448979591836
},
p1:{
x:3132.6530612244896,y:1122.857142857143
},p2:{
x:3215.918367346939,y:1184.0816326530612
}
},{
p0:{
x:3310.612244897959,y:1252.2448979591836
},p3:{
x:4219.183673469389,y:782.4489795918366
},p1:{
x:4168.163265306122,y:808.1632653061224
},p2:{
x:4189.3877551020405,y:795.9183673469388
}
},{
p0:{
x:4219.183673469389,y:782.4489795918366
},p3:{
x:4595.918367346939,y:1126.5306122448978
},p1:{
x:4393.469387755102,y:942.8571428571429
},p2:{
x:4429.3877551020405,y:973.8775510204082
}
},{
p0:{
x:4595.918367346939,y:1126.5306122448978
},
p3:{
x:4883.265306122449,y:934.6938775510204
},p1:{
x:4791.836734693878,y:993.469387755102
},p2:{
x:4821.224489795919,y:974.6938775510204
}
},{
p0:{
x:4883.265306122449,y:934.6938775510204
},p3:{
x:5040.000000000001,y:1068.5714285714284
},p1:{
x:5E3,y:1039.1836734693877
},p2:{
x:5023.673469387755,y:1054.6938775510203
}
},{
p0:{
x:5040.000000000001,y:1068.5714285714284
},p3:{
x:5760,y:1062.0408163265306
},p1:{
x:5716.326530612245,y:1062.0408163265306
},p2:{
x:5734.285714285714,y:1061.2244897959183
}
},{
p0:{
x:5760,y:1062.0408163265306
}
}],
[],[{
p0:{
x:5642.040816326531,y:995.1020408163265
}
}]],level7:[[{
p0:{
x:236.32653061224488,y:762.0408163265307
},p3:{
x:633.0612244897959,y:762.0408163265307
},p1:{
x:393.8775510204081,y:762.0408163265307
},p2:{
x:537.5510204081633,y:762.0408163265307
}
},{
p0:{
x:633.0612244897959,y:762.0408163265307
},x:633.0612244897959,y:762.0408163265307
}],[{
p0:{
x:775.9183673469388,y:763.2653061224489
},p3:{
x:1184.081632653061,y:763.2653061224489
},p1:{
x:1052.5100296528867,y:763.2653061224489
},p2:{
x:1116.490493633351,y:763.2653061224489
}
},
{
p0:{
x:1184.081632653061,y:766.5306122448978
},x:1184.081632653061,y:763.2653061224489
}],[{
p0:{
x:1360.8163265306123,y:768.1632653061225
},p3:{
x:1833.061224489796,y:768.1632653061225
},p1:{
x:1673.8775510204082,y:768.1632653061225
},p2:{
x:1735.1020408163265,y:768.1632653061225
}
},{
p0:{
x:1833.061224489796,y:773.8775510204082
},x:1833.061224489796,y:768.1632653061225
}],[{
p0:{
x:2042.8571428571427,y:773.8775510204081
},p3:{
x:2728.9795918367345,y:773.8775510204081
},p1:{
x:2441.6326530612246,y:773.8775510204081
},
p2:{
x:2560,y:773.8775510204081
}
},{
p0:{
x:2728.9795918367345,y:773.0612244897959
},x:2728.9795918367345,y:773.8775510204081
}],[{
p0:{
x:2966.122448979592,y:772.2448979591836
},p3:{
x:3468.9795918367345,y:772.2448979591836
},p1:{
x:3385.714285714286,y:772.2448979591836
},p2:{
x:3408.5714285714284,y:772.2448979591836
}
},{
p0:{
x:3468.9795918367345,y:772.2448979591836
},x:3468.9795918367345,y:772.2448979591836
}],[{
p0:{
x:3725.714285714286,y:789.7959183673469
},p3:{
x:4301.224489795917,y:789.7959183673469
},p1:{
x:4140.000000000002,
y:789.7959183673469
},p2:{
x:4247.755102040817,y:789.7959183673469
}
},{
p0:{
x:4301.224489795917,y:793.8775510204081
},x:4301.224489795917,y:789.7959183673469
}],[{
p0:{
x:4742.448979591837,y:888.1632653061224
},p3:{
x:5323.673469387755,y:888.1632653061224
},p1:{
x:5181.632653061225,y:888.1632653061224
},p2:{
x:5252.65306122449,y:888.1632653061224
}
},{
p0:{
x:5323.673469387755,y:888.9795918367348
},x:5323.673469387755,y:888.1632653061224
}],[{
p0:{
x:5575.510204081632,y:958.3673469387752
},p3:{
x:5781.224489795918,y:958.3673469387752
},
p1:{
x:5662.857142857142,y:958.3673469387752
},p2:{
x:5722.448979591836,y:958.3673469387752
}
},{
p0:{
x:5781.224489795918,y:958.3673469387754
},x:5781.224489795918,y:958.3673469387752
}],[{
p0:{
x:5691.428571428572,y:900
}
}]],level15:[[{
p0:{
x:236.32653061224488,y:762.0408163265307
},p3:{
x:633.0612244897959,y:762.0408163265307
},p1:{
x:393.8775510204081,y:762.0408163265307
},p2:{
x:537.5510204081633,y:762.0408163265307
}
},{
p0:{
x:633.0612244897959,y:762.0408163265307
},p3:{
x:977.9591836734694,y:602.8571428571428
},p1:{
x:941.2244897959183,
y:618.3673469387754
},p2:{
x:955.1020408163265,y:611.0204081632653
}
},{
p0:{
x:977.9591836734694,y:602.8571428571428
},p3:{
x:1701.6326530612243,y:567.7551020408164
},p1:{
x:1243.265306122449,y:895.9183673469387
},p2:{
x:1611.4285714285713,y:855.5102040816327
}
},{
p0:{
x:1701.6326530612243,y:567.7551020408164
},p3:{
x:2053.4693877551017,y:449.3877551020408
},p1:{
x:1936.7346938775509,y:603.6734693877551
},p2:{
x:2006.9387755102039,y:571.8367346938775
}
},{
p0:{
x:2053.4693877551017,y:449.3877551020408
},p3:{
x:2582.8571428571427,
y:350.61224489795916
},p1:{
x:2228.5714285714284,y:556.3265306122448
},p2:{
x:2498.7755102040815,y:557.9591836734694
}
},{
p0:{
x:2582.8571428571427,y:350.61224489795916
},p3:{
x:3146.938775510204,y:706.530612244898
},p1:{
x:2653.0612244897957,y:667.3469387755101
},p2:{
x:2871.8367346938776,y:700.8163265306123
}
},{
p0:{
x:3146.938775510204,y:706.530612244898
},p3:{
x:3616.7346938775513,y:641.2244897959183
},p1:{
x:3341.6326530612246,y:776.734693877551
},p2:{
x:3517.95918367347,y:751.4285714285714
}
},{
p0:{
x:3616.7346938775513,
y:641.2244897959183
},p3:{
x:3962.4489795918366,y:462.04081632653066
},p1:{
x:3715.918367346939,y:680
},p2:{
x:3926.530612244898,y:604.0816326530612
}
},{
p0:{
x:3962.4489795918366,y:462.04081632653066
},p3:{
x:4408.9795918367345,y:433.4693877551021
},p1:{
x:4173.061224489796,y:540.408163265306
},p2:{
x:4310.2040816326535,y:526.530612244898
}
},{
p0:{
x:4408.9795918367345,y:433.4693877551021
},p3:{
x:4791.0204081632655,y:649.795918367347
},p1:{
x:4463.673469387755,y:618.7755102040817
},p2:{
x:4598.367346938776,y:697.1428571428571
}
},
{
p0:{
x:4791.0204081632655,y:649.795918367347
},p3:{
x:5557.551020408163,y:640.8163265306123
},p1:{
x:5511.0204081632655,y:640.8163265306123
},p2:{
x:5531.428571428572,y:641.6326530612245
}
},{
p0:{
x:5557.551020408163,y:640.8163265306123
},p3:{
x:5963.673469387754,y:472.65306122448976
},p1:{
x:5748.163265306123,y:560.8163265306123
},p2:{
x:5802.857142857142,y:537.9591836734693
}
},{
p0:{
x:5963.673469387754,y:472.65306122448976
}
}],[{
p0:{
x:5788.9795918367345,y:473.46938775510205
}
}]],level17:[[{
p0:{
x:236.32653061224488,
y:762.0408163265307
},p3:{
x:633.0612244897959,y:762.0408163265307
},p1:{
x:393.8775510204081,y:762.0408163265307
},p2:{
x:537.5510204081633,y:762.0408163265307
}
},{
p0:{
x:633.0612244897959,y:762.0408163265307
},p3:{
x:1078.0754940498625,y:827.9263367616176
},p1:{
x:773.4693877551022,y:954.2857142857143
},p2:{
x:949.6042216358838,y:943.1694577567173
},x:633.0612244897959,y:762.0408163265307
},{
p0:{
x:1078.0754940498625,y:827.9263367616176
}
}],[{
p0:{
x:1053.8775510204084,y:577.1428571428572
},p3:{
x:1485.7142857142853,
y:577.1428571428572
},p1:{
x:1233.469387755102,y:577.1428571428572
},p2:{
x:1385.3061224489795,y:577.1428571428572
}
},{
p0:{
x:1485.7142857142853,y:576.3265306122448
},x:1485.7142857142853,y:577.1428571428572
}],[{
p0:{
x:1364.0816326530612,y:779.591836734694
},p3:{
x:1751.3047224166712,y:815.1375800980024
},p1:{
x:1490.204081632653,y:937.1428571428571
},p2:{
x:1607.6517150395778,y:930.2202358515966
}
},{
p0:{
x:1751.3047224166712,y:815.1375800980024
}
}],[{
p0:{
x:1717.1428571428573,y:608.9795918367348
},p3:{
x:2138.775510204082,
y:608.9795918367348
},p1:{
x:1857.1428571428573,y:608.9795918367348
},p2:{
x:2013.0612244897957,y:608.9795918367348
}
},{
p0:{
x:2138.775510204082,y:615.1020408163265
},x:2138.775510204082,y:608.9795918367348
}],[{
p0:{
x:2011.4285714285716,y:782.0408163265306
},p3:{
x:2561.288029723763,y:851.4996499919229
},p1:{
x:2171.4285714285716,y:986.9387755102041
},p2:{
x:2369.7959183673474,y:995.9183673469387
}
},{
p0:{
x:2561.288029723763,y:851.4996499919229
}
}],[{
p0:{
x:2859.8826126756776,y:831.3176457918261
},p3:{
x:3726.938775510204,
y:374.6938775510204
},p1:{
x:3603.673469387755,y:404.08163265306115
},p2:{
x:3665.7142857142853,y:391.83673469387764
}
},{
p0:{
x:3726.938775510204,y:374.6938775510204
},p3:{
x:4069.795918367346,y:366.9387755102041
},p1:{
x:3784.0816326530608,y:256.73469387755097
},p2:{
x:4009.3877551020396,y:255.91836734693888
}
},{
p0:{
x:4069.795918367346,y:366.9387755102041
}
}],[{
p0:{
x:4203.673469387755,y:496.32653061224494
},p3:{
x:4728.163265306122,y:791.0204081632652
},p1:{
x:4685.714285714285,y:768.1632653061224
},p2:{
x:4707.755102040816,
y:778.7755102040817
}
},{
p0:{
x:4728.163265306122,y:791.0204081632652
},p3:{
x:5481.632653061224,y:786.9387755102041
},p1:{
x:5429.3877551020405,y:787.7551020408164
},p2:{
x:5448.9795918367345,y:788.5714285714286
}
},{
p0:{
x:5481.632653061224,y:786.9387755102041
}
}],[{
p0:{
x:5654.285714285714,y:955.9183673469388
},p3:{
x:5964.489795918367,y:955.1020408163265
},p1:{
x:5772.65306122449,y:1063.6734693877552
},p2:{
x:5864.897959183673,y:1062.8571428571427
}
},{
p0:{
x:5964.489795918367,y:955.1020408163265
}
}],[{
p0:{
x:5815.918367346939,
y:932.6530612244899
}
}]],level14:[[{
p0:{
x:112.65306122448979,y:893.061224489796
},p3:{
x:620.8163265306123,y:887.7551020408164
},p1:{
x:377.95918367346934,y:891.4285714285714
},p2:{
x:497.95918367346934,y:888.9795918367347
}
},{
p0:{
x:620.8163265306123,y:887.7551020408164
},p3:{
x:922.0408163265306,y:723.6734693877551
},p1:{
x:751.4285714285713,y:882.0408163265306
},p2:{
x:804.4897959183671,y:831.2653061224489
}
},{
p0:{
x:922.0408163265306,y:723.6734693877551
}
}],[{
p0:{
x:1183.673469387755,y:518.3673469387754
},p3:{
x:1659.1836734693877,
y:516.734693877551
},p1:{
x:1613.469387755102,y:515.9183673469388
},p2:{
x:1628.9795918367345,y:515.9183673469388
}
},{
p0:{
x:1659.1836734693877,y:516.734693877551
}
}],[{
p0:{
x:1134.2857142857142,y:715.1020408163263
},p3:{
x:1678.7755102040815,y:713.4693877551019
},p1:{
x:1615.1020408163265,y:713.4693877551019
},p2:{
x:1638.7755102040815,y:712.6530612244898
}
},{
p0:{
x:1678.7755102040815,y:713.4693877551019
}
}],[],[{
p0:{
x:1763.6734693877554,y:517.5510204081634
},p3:{
x:2118.7755102040815,y:518.3673469387754
},p1:{
x:2025.7142857142858,
y:518.3673469387754
},p2:{
x:2038.7755102040815,y:518.3673469387754
}
},{
p0:{
x:2118.7755102040815,y:518.3673469387754
}
}],[{
p0:{
x:2202.285714285714,y:460.8571428571429
},p3:{
x:2567.2244897959185,y:482.204081632653
},p1:{
x:2295.9591836734694,y:392.69387755102053
},p2:{
x:2504.5306122448983,y:355.63265306122435
}
},{
p0:{
x:2567.2244897959185,y:482.204081632653
}
}],[{
p0:{
x:2562.8571428571427,y:522.4489795918366
},p3:{
x:2886.9387755102043,y:523.2653061224489
},p1:{
x:2764.4897959183672,y:521.6326530612245
},p2:{
x:2780,
y:521.6326530612245
}
},{
p0:{
x:2886.9387755102043,y:523.2653061224489
}
}],[{
p0:{
x:2974.285714285714,y:524.8979591836736
},p3:{
x:3164.4897959183672,y:525.7142857142858
},p1:{
x:3010.857142857143,y:518.6530612244899
},p2:{
x:3098.4081632653056,y:522.2448979591836
}
},{
p0:{
x:3164.4897959183672,y:525.7142857142858
}
}],[{
p0:{
x:3247.7551020408164,y:525.7142857142858
},p3:{
x:3422.4489795918366,y:525.7142857142857
},p1:{
x:3390.612244897959,y:524.8979591836735
},p2:{
x:3403.673469387755,y:525.7142857142857
}
},{
p0:{
x:3422.4489795918366,
y:525.7142857142857
}
}],[{
p0:{
x:3513.469387755102,y:528.9795918367347
},p3:{
x:3718.7755102040815,y:431.0204081632653
},p1:{
x:3634.6938775510203,y:471.83673469387753
},p2:{
x:3662.4489795918366,y:460.4081632653061
}
},{
p0:{
x:3718.7755102040815,y:431.0204081632653
}
}],[{
p0:{
x:3782.4489795918366,y:548.5714285714286
},p3:{
x:4086.938775510204,y:387.7551020408163
},p1:{
x:3939.183673469388,y:463.6734693877551
},p2:{
x:3963.673469387755,y:449.7959183673469
}
},{
p0:{
x:4086.938775510204,y:387.7551020408163
}
},{
p0:{
x:4088.5714285714284,
y:560
}
}],[{
p0:{
x:4137.551020408163,y:565.7142857142858
},p3:{
x:4458.367346938777,y:446.530612244898
},p1:{
x:4256.734693877551,y:516.7346938775511
},p2:{
x:4359.591836734695,y:481.6326530612244
}
},{
p0:{
x:4458.367346938777,y:446.530612244898
}
}],[{
p0:{
x:4549.795918367347,y:446.530612244898
},p3:{
x:4894.285714285714,y:582.8571428571428
},p1:{
x:4708.979591836735,y:507.7551020408163
},p2:{
x:4785.714285714285,y:540.408163265306
}
},{
p0:{
x:4894.285714285714,y:582.8571428571428
}
}],[{
p0:{
x:4990.204081632653,y:627.7551020408163
},
p3:{
x:5389.795918367347,y:831.8367346938777
},p1:{
x:5176.734693877551,y:725.7142857142856
},p2:{
x:5290.204081632653,y:781.2244897959181
}
},{
p0:{
x:5389.795918367347,y:831.8367346938777
}
}],[{
p0:{
x:5599.999999999999,y:1071.020408163265
},p3:{
x:5971.428571428572,y:1072.6530612244903
},p1:{
x:5757.551020408164,y:1072.6530612244899
},p2:{
x:5890.6122448979595,y:1071.8367346938774
}
},{
p0:{
x:5971.428571428572,y:1072.6530612244903
}
}],[{
p0:{
x:1785.591836734694,y:702.857142857143
},p3:{
x:2040.6938775510203,y:828.5714285714282
},
p1:{
x:1848.8571428571427,y:912.7346938775511
},p2:{
x:2349.8775510204086,y:412.8163265306123
}
},{
p0:{
x:2040.6938775510203,y:828.5714285714282
}
}],[{
p0:{
x:2369.5510204081634,y:847.6326530612246
},p3:{
x:2634.775510204082,y:683.1020408163264
},p1:{
x:1963.9183673469392,y:430.6938775510205
},p2:{
x:2388.040816326531,y:810.2040816326532
}
},{
p0:{
x:2634.775510204082,y:683.1020408163264
}
}],[{
p0:{
x:2694.5714285714284,y:710.4897959183675
},p3:{
x:2886.163265306123,y:729.2653061224489
},p1:{
x:2754.163265306123,y:675.2653061224489
},
p2:{
x:2839.224489795919,y:674.7755102040816
}
},{
p0:{
x:2886.163265306123,y:729.2653061224489
},p3:{
x:2915.1428571428573,y:861.9183673469387
},p1:{
x:2929.0612244897957,y:793.061224489796
},p2:{
x:3275.9591836734694,y:518.6122448979593
}
},{
p0:{
x:2915.1428571428573,y:861.9183673469387
}
}],[{
p0:{
x:3133.4693877551017,y:731.0204081632653
},p3:{
x:3337.812766384195,y:772.025272025272
},p1:{
x:3193.044175901319,y:795.8652158652158
},p2:{
x:3266.216717645289,y:817.5550318407462
}
},{
p0:{
x:3337.812766384195,y:772.025272025272
},
p3:{
x:3553.829413829414,y:644.6241789098932
},p1:{
x:3388.8933460362027,y:712.3993381136238
},p2:{
x:3465.2369252369253,y:633.1795617509903
}
},{
p0:{
x:3553.829413829414,y:644.6241789098932
},p3:{
x:3684.8979591836733,y:736.7346938775511
},p1:{
x:3609.172140600712,y:651.1708368851229
},p2:{
x:3604.8979591836737,y:829.795918367347
}
},{
p0:{
x:3684.8979591836733,y:736.7346938775511
},p3:{
x:3905.877751592037,y:799.6941282655567
},p1:{
x:3784.553978839693,y:722.3537080679937
},p2:{
x:3823.4287720002008,y:769.1611091611092
}
},
{
p0:{
x:3905.877751592037,y:799.6941282655567
},p3:{
x:4226.886626886627,y:756.2061876347591
},p1:{
x:4023.7938123652407,y:802.0648849220277
},p2:{
x:4095.5102040816328,y:849.3877551020407
}
},{
p0:{
x:4226.886626886627,y:756.2061876347591
}
}],[{
p0:{
x:4329.7959183673465,y:760.408163265306
},p3:{
x:5079.822494108208,y:989.4479265907836
},p1:{
x:4635.510204081633,y:678.3673469387755
},p2:{
x:4912.244897959184,y:800.8163265306123
}
},{
p0:{
x:5079.822494108208,y:989.4479265907836
},p3:{
x:5430.616256330542,y:1003.9221782078924
},
p1:{
x:5140.110314396029,y:1069.2623978338263
},p2:{
x:5276.848016848016,y:1108.1532367246655
}
},{
p0:{
x:5430.616256330542,y:1003.9221782078924
}
}],[{
p0:{
x:209.38775510204079,y:761.2244897959185
},p3:{
x:444.4897959183676,y:759.5918367346937
},p1:{
x:318.77551020408157,y:760.4081632653059
},p2:{
x:419.1836734693877,y:760.4081632653061
}
},{
p0:{
x:444.4897959183676,y:759.5918367346937
}
}],[{
p0:{
x:5802.448979591837,y:1002.4489795918367
}
}]],level10:[[{
p0:{
x:236.32653061224488,y:762.0408163265307
},p3:{
x:633.0612244897959,
y:762.0408163265307
},p1:{
x:393.8775510204081,y:762.0408163265307
},p2:{
x:537.5510204081633,y:762.0408163265307
}
},{
p0:{
x:633.0612244897959,y:762.0408163265307
},p3:{
x:899.8323678047577,y:932.9393741966156
},p1:{
x:778.4272155799333,y:774.8734834744942
},p2:{
x:730.6013276751598,y:810.4488387244459
}
},{
p0:{
x:899.8323678047577,y:932.9393741966156
},p3:{
x:1209.1232765755137,y:1022.2323959782362
},p1:{
x:1059.9031536687148,y:930.4882815939145
},p2:{
x:1106.3738972724548,y:986.07666707753
}
},{
p0:{
x:1209.1232765755137,
y:1022.2323959782362
},p3:{
x:1463.050835519712,y:1063.9280871969147
},p1:{
x:1318.0320825482913,y:1101.8298674085684
},p2:{
x:1381.69146519695,y:1075.3587716363506
}
},{
p0:{
x:1463.050835519712,y:1063.9280871969147
},p3:{
x:1808.5714285714284,y:1360.408163265306
},p1:{
x:1528.7573735274955,y:1068.9436706520398
},p2:{
x:1732.6530612244892,y:1260.8163265306123
}
},{
p0:{
x:1808.5714285714284,y:1360.408163265306
},p3:{
x:2377.95918367347,y:1129.7959183673468
},p1:{
x:1881.6326530612246,y:1463.6734693877552
},p2:{
x:2088.9795918367345,
y:1464.4897959183675
}
},{
p0:{
x:2377.95918367347,y:1129.7959183673468
}
}],[],[],[{
p0:{
x:2687.570213590181,y:1020.6726417918333
},p3:{
x:3155.9183673469383,y:974.2857142857143
},p1:{
x:3001.2244897959185,y:992.2448979591836
},p2:{
x:3121.2244897959185,y:978.3673469387754
}
},{
p0:{
x:3155.9183673469383,y:974.2857142857143
},p3:{
x:3508.3527319469636,y:987.4906235142892
},p1:{
x:3267.969572643553,y:889.9698895951823
},p2:{
x:3397.8133859238264,y:988.3397017132996
}
},{
p0:{
x:3508.3527319469636,y:987.4906235142892
},p3:{
x:3955.9109718089135,
y:934.9234913982847
},p1:{
x:3634.6618302195766,y:936.2765226884542
},p2:{
x:4074.3318483562543,y:790.3104365128276
}
},{
p0:{
x:3955.9109718089135,y:934.9234913982847
},p3:{
x:4265.973481713652,y:941.5139722843409
},p1:{
x:4042.2478913912414,y:966.7982602877216
},p2:{
x:4101.712243137116,y:917.4052226585198
}
},{
p0:{
x:4265.973481713652,y:941.5139722843409
},p3:{
x:4624.342941663293,y:924.0597982074624
},p1:{
x:4436.692433660262,y:939.0368192143121
},p2:{
x:4516.033878607526,y:960.4025285696678
}
},{
p0:{
x:4624.342941663293,
y:924.0597982074624
},p3:{
x:5167.466676057825,y:940.4342237326339
},p1:{
x:4848.979591836735,y:890.6122448979592
},p2:{
x:4942.591607825183,y:986.6795795108378
}
},{
p0:{
x:5167.466676057825,y:940.4342237326339
},p3:{
x:5653.061224489795,y:995.1020408163266
},p1:{
x:5611.428571428572,y:994.2857142857142
},p2:{
x:5628.571428571428,y:994.2857142857142
}
},{
p0:{
x:5653.061224489795,y:995.1020408163266
}
}],[{
p0:{
x:5497.959183673471,y:928.1632653061224
}
}]],level2:[[{
p0:{
x:236.32653061224488,y:762.0408163265307
},p3:{
x:633.0612244897959,
y:762.0408163265307
},p1:{
x:393.8775510204081,y:762.0408163265307
},p2:{
x:537.5510204081633,y:762.0408163265307
}
},{
p0:{
x:633.0612244897959,y:762.0408163265307
},p3:{
x:955.3432771525495,y:760
},p1:{
x:857.8407194012168,y:761.6886543535619
},p2:{
x:913.2626137526252,y:759.155672823219
}
},{
p0:{
x:955.3432771525495,y:760
},p3:{
x:1377.4314791879817,y:756.4019169673146
},p1:{
x:1043.9459372139356,y:580.9897151472726
},p2:{
x:1245.4816649614988,y:592.8102956222068
}
},{
p0:{
x:1377.4314791879817,y:756.4019169673146
},p3:{
x:1596.4363793010607,
y:759.8039954768187
},p1:{
x:1541.6821926659845,y:760.6483226535997
},p2:{
x:1565.9479834150025,y:760.6483226535997
}
},{
p0:{
x:1596.4363793010607,y:759.8039954768187
},p3:{
x:2098.5256582844218,y:761.4086478918744
},p1:{
x:1697.5284045016422,y:943.6282375747132
},p2:{
x:1938.4868881589578,y:957.9257982876529
}
},{
p0:{
x:2098.5256582844218,y:761.4086478918744
},p3:{
x:2235.3486618921975,y:768.0232620752787
},p1:{
x:2158.3975014808034,y:762.9292983684238
},p2:{
x:2210.470087771256,y:769.6839157826719
}
},{
p0:{
x:2235.3486618921975,
y:768.0232620752787
},p3:{
x:2723.628237574713,y:772.1888966668463
},p1:{
x:2345.371816272683,y:580.8217112702599
},p2:{
x:2540.1206181681114,y:580.8777125625975
}
},{
p0:{
x:2723.628237574713,y:772.1888966668463
},p3:{
x:2854.2663292229818,y:774.6378762586829
},p1:{
x:2796.8865435356197,y:777.2268590813635
},p2:{
x:2820.060309084056,y:776.3545312584137
}
},{
p0:{
x:2854.2663292229818,y:774.6378762586829
},p3:{
x:3189.6828388347417,y:666.4519950460395
},p1:{
x:2993.376770233159,y:586.7600021538959
},p2:{
x:3163.360077540251,
y:601.1975660976791
}
},{
p0:{
x:3189.6828388347417,y:666.4519950460395
},p3:{
x:3355.164503796241,y:791.412417209628
},p1:{
x:3270.1911582574985,y:736.5311507188626
},p2:{
x:3323.6400840019382,y:777.9031823811318
}
},{
p0:{
x:3355.164503796241,y:791.412417209628
},p3:{
x:3457.2139357062088,y:760.9606375531744
},p1:{
x:3376.1369877766406,y:786.025523665931
},p2:{
x:3404.129018361962,y:779.2989068978516
}
},{
p0:{
x:3457.2139357062088,y:760.9606375531744
},p3:{
x:3607.5041731732267,y:756.7110010231006
},p1:{
x:3491.570728555275,
y:750.744709493296
},p2:{
x:3564.355177427172,y:746.5790749017283
}
},{
p0:{
x:3607.5041731732267,y:756.7110010231006
},p3:{
x:3933.269075440203,y:908.7458941360184
},p1:{
x:3682.6460610629474,y:957.3937860104463
},p2:{
x:3857.8030262236825,y:958.2101125410586
}
},{
p0:{
x:3933.269075440203,y:908.7458941360184
},p3:{
x:4096.907005546282,y:893.4640030154543
},p1:{
x:4005.3987399709226,y:898.5299660761403
},p2:{
x:4056.2586828926824,y:887.5537127779874
}
},{
p0:{
x:4096.907005546282,y:893.4640030154543
},p3:{
x:4392.696139141672,
y:787.9231059178288
},p1:{
x:4135.658822895913,y:896.2780679554143
},p2:{
x:4241.72096279145,y:875.1138872435514
}
},{
p0:{
x:4392.696139141672,y:787.9231059178288
},p3:{
x:4548.571428571428,y:784.0816326530612
},p1:{
x:4425.306122448979,y:784.0816326530612
},p2:{
x:4458.775510204082,y:784.8979591836735
}
},{
p0:{
x:4548.571428571428,y:784.0816326530612
},p3:{
x:4733.5253890474405,y:631.2864143018683
},p1:{
x:4605.810134080018,y:732.1167411555653
},p2:{
x:4680.888482041893,y:672.1135103117764
}
},{
p0:{
x:4733.5253890474405,
y:631.2864143018683
},p3:{
x:4914.693877551021,y:785.7142857142857
},p1:{
x:4783.601313876474,y:678.9801303106995
},p2:{
x:4873.597544558721,y:738.8993592159817
}
},{
p0:{
x:4914.693877551021,y:785.7142857142857
},p3:{
x:5093.469387755103,y:786.5306122448981
},p1:{
x:4978.167034623875,y:779.5110656399762
},p2:{
x:5058.171342415594,y:782.0160465241504
}
},{
p0:{
x:5093.469387755103,y:786.5306122448981
},p3:{
x:5909.387755102041,y:779.9999999999999
},p1:{
x:5855.102040816326,y:780
},p2:{
x:5877.959183673469,y:780
}
},{
p0:{
x:5909.387755102041,
y:779.9999999999999
}
}],[{
p0:{
x:5807.34693877551,y:695.5102040816327
}
}]],level19:[[{
p0:{
x:236.32653061224488,y:762.0408163265307
},p3:{
x:497.5510204081633,y:762.0408163265307
},p1:{
x:393.8775510204081,y:762.0408163265307
},p2:{
x:444.4897959183673,y:761.2244897959184
}
},{
p0:{
x:497.5510204081633,y:762.0408163265307
},p3:{
x:733.8775510204082,y:1043.265306122449
},p1:{
x:575.1020408163264,y:761.6326530612247
},p2:{
x:574.2857142857142,y:817.9591836734695
}
},{
p0:{
x:733.8775510204082,y:1043.265306122449
},p3:{
x:1185.3901243874857,
y:889.875612514135
},p1:{
x:837.5510204081635,y:1160.0000000000005
},p2:{
x:1018.3231920736633,y:1088.0361854504333
}
},{
p0:{
x:1185.3901243874857,y:889.875612514135
}
}],[{
p0:{
x:1378.3673469387757,y:659.5918367346939
},p3:{
x:2127.346938775511,y:655.1020408163264
},p1:{
x:1516.3265306122448,y:657.1428571428571
},p2:{
x:1581.6326530612246,y:657.1428571428571
}
},{
p0:{
x:2127.346938775511,y:655.1020408163264
}
}],[{
p0:{
x:2303.673469387755,y:651.4285714285714
},p3:{
x:2595.5102040816323,y:652.2448979591837
},p1:{
x:2483.673469387755,
y:651.4285714285714
},p2:{
x:2530.204081632653,y:652.2448979591837
}
},{
p0:{
x:2595.5102040816323,y:652.2448979591837
}
}],[{
p0:{
x:2066.530612244898,y:910.612244897959
},p3:{
x:2337.5510204081634,y:908.5714285714283
},p1:{
x:2166.938775510205,y:910.2040816326528
},p2:{
x:2259.1836734693875,y:911.0204081632654
}
},{
p0:{
x:2337.5510204081634,y:908.5714285714283
},p3:{
x:2475.918367346939,y:795.9183673469389
},p1:{
x:2382.8571428571427,y:874.2857142857143
},p2:{
x:2427.7551020408164,y:837.5510204081633
}
},{
p0:{
x:2475.918367346939,
y:795.9183673469389
}
}],[{
p0:{
x:2697.551020408163,y:653.8775510204082
},p3:{
x:3052.65306122449,y:656.3265306122449
},p1:{
x:2851.8367346938776,y:656.3265306122449
},p2:{
x:2940,y:656.3265306122448
}
},{
p0:{
x:3052.65306122449,y:656.3265306122449
}
}],[{
p0:{
x:2666.938775510204,y:893.8775510204082
},p3:{
x:2795.918367346939,y:895.5102040816328
},p1:{
x:2706.1224489795927,y:893.877551020408
},p2:{
x:2748.571428571428,y:893.8775510204082
}
},{
p0:{
x:2795.918367346939,y:895.5102040816328
},p3:{
x:3096.326530612245,y:894.6938775510203
},
p1:{
x:2923.2653061224487,y:895.5102040816328
},p2:{
x:2986.122448979592,y:895.5102040816327
}
},{
p0:{
x:3096.326530612245,y:894.6938775510203
}
}],[{
p0:{
x:1954.4812117520007,y:1082.1969927726857
},p3:{
x:2186.530612244898,y:1084.0816326530612
},p1:{
x:2108.1632653061224,y:1083.265306122449
},p2:{
x:2144.081632653061,y:1084.0816326530612
}
},{
p0:{
x:2186.530612244898,y:1084.0816326530612
}
}],[{
p0:{
x:2278.775510204082,y:1084.4897959183675
},p3:{
x:2628.979591836735,y:1086.938775510204
},p1:{
x:2516.326530612245,y:1086.938775510204
},
p2:{
x:2540,y:1086.9387755102039
}
},{
p0:{
x:2628.979591836735,y:1086.938775510204
},p3:{
x:2757.142857142857,y:1179.591836734694
},p1:{
x:2687.7551020408164,y:1128.9795918367347
},p2:{
x:2702.4489795918366,y:1140.408163265306
}
},{
p0:{
x:2757.142857142857,y:1179.591836734694
},p3:{
x:2900.8163265306125,y:1177.9591836734694
},p1:{
x:2813.4693877551017,y:1178.7755102040817
},p2:{
x:2852.6530612244896,y:1178.7755102040817
}
},{
p0:{
x:2900.8163265306125,y:1177.9591836734694
},p3:{
x:3006.5306122448974,y:1079.1836734693875
},
p1:{
x:2939.5918367346935,y:1142.857142857143
},p2:{
x:2970.6122448979595,y:1112.6530612244899
}
},{
p0:{
x:3006.5306122448974,y:1079.1836734693875
},p3:{
x:3114.285714285714,y:1174.6938775510203
},p1:{
x:3048.163265306122,y:1117.5510204081631
},p2:{
x:3072.6530612244896,y:1137.9591836734694
}
},{
p0:{
x:3114.285714285714,y:1174.6938775510203
},p3:{
x:3256.326530612245,y:1175.5102040816328
},p1:{
x:3195.918367346939,y:1176.3265306122446
},p2:{
x:3220.408163265306,y:1176.3265306122448
}
},{
p0:{
x:3256.326530612245,y:1175.5102040816328
},
p3:{
x:3363.673469387755,y:1080.8163265306123
},p1:{
x:3327.7551020408164,y:1112.6530612244896
},p2:{
x:3341.6326530612246,y:1100.408163265306
}
},{
p0:{
x:3363.673469387755,y:1080.8163265306123
},p3:{
x:3459.183673469388,y:1166.5306122448978
},p1:{
x:3399.5918367346935,y:1115.9183673469388
},p2:{
x:3424.8979591836733,y:1136.3265306122448
}
},{
p0:{
x:3459.183673469388,y:1166.5306122448978
},p3:{
x:3612.2448979591836,y:1167.3469387755101
},p1:{
x:3530.612244897959,y:1167.3469387755101
},p2:{
x:3551.8367346938776,y:1167.3469387755101
}
},
{
p0:{
x:3612.2448979591836,y:1167.3469387755101
},p3:{
x:3946.938775510204,y:900.4081632653061
},p1:{
x:3875.1020408163267,y:959.5918367346939
},p2:{
x:3908.571428571428,y:935.9183673469387
}
},{
p0:{
x:3946.938775510204,y:900.4081632653061
}
}],[{
p0:{
x:4034.285714285714,y:907.34693877551
},p3:{
x:4413.877551020407,y:909.7959183673469
},p1:{
x:4144.489795918366,y:1007.7551020408163
},p2:{
x:4268.571428571429,y:847.7551020408165
}
},{
p0:{
x:4413.877551020407,y:909.7959183673469
}
}],[{
p0:{
x:4485.30612244898,y:922.8571428571428
},
p3:{
x:4875.510204081633,y:918.7755102040815
},p1:{
x:4633.877551020408,y:987.3469387755101
},p2:{
x:4751.428571428572,y:824.0816326530612
}
},{
p0:{
x:4875.510204081633,y:918.7755102040815
}
}],[{
p0:{
x:4977.551020408163,y:920.8163265306123
},p3:{
x:5479.183673469388,y:915.1020408163265
},p1:{
x:5156.734693877551,y:1015.5102040816327
},p2:{
x:5305.306122448979,y:789.3877551020408
}
},{
p0:{
x:5479.183673469388,y:915.1020408163265
}
}],[{
p0:{
x:5580.408163265306,y:920.8163265306123
},p3:{
x:5946.938775510204,y:922.4489795918366
},
p1:{
x:5718.367346938776,y:1003.2653061224489
},p2:{
x:5844.081632653061,y:837.5510204081634
}
},{
p0:{
x:5946.938775510204,y:922.4489795918366
}
}],[{
p0:{
x:3167.346938775511,y:546.9387755102041
},p3:{
x:3170.612244897959,y:1016.7346938775512
},p1:{
x:3168.1632653061224,y:705.7142857142857
},p2:{
x:3168.1632653061224,y:774.2857142857142
}
},{
p0:{
x:3170.612244897959,y:1016.7346938775512
}
}],[{
p0:{
x:5821.632653061225,y:830.204081632653
}
}]],getLevel:function(b){
return this["level"+b]?this["level"+b]:[]
},loadLand:function(){
ig.game.landpoints=
this.getLevel(ig.game.level)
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

ig.module("game.entities.buttons.button").requires("impact.entity","impact.timer","plugins.data.vector","plugins.handlers.size-handler").defines(function(){
EntityButton=ig.Entity.extend({
collides:ig.Entity.COLLIDES.NEVER,type:ig.Entity.TYPE.A,size:new Vector2(48,48),fillColor:null,zIndex:2E3,gravityFactor:0,clickCheck:!1,init:function(b,c,d){
this.parent(b,c,d);
this.oriPosX=this.pos.x;
this.oriPosY=this.pos.y
},update:function(){
this.parent()
},draw:function(){
this.parent()
},clicked:function(){
this.anims.idle&&
(this.currentAnim=this.anims.idle);
this.clickCheck=!0
},released:function(){
this.anims.hover&&(this.currentAnim=this.anims.hover);
this.clickCheck&&(this.clickCheck=!1,this.redirect())
},over:function(){
this.anims.hover&&(this.currentAnim=this.anims.hover)
},leave:function(){
this.anims.idle&&(this.currentAnim=this.anims.idle);
this.clickCheck=!1
},redirect:function(){

},movePos:function(b,c){
this.pos.x=b;
this.pos.y=c
},checkClickOnPause:function(){
if(ig.game.paused&&this.ignorePause)if(this.checkOverlapWithPointer()){
if(this.anims.hover&&
(this.currentAnim=this.anims.hover),ig.input.pressed("click")&&(this.clickCheck=!0),ig.input.state("click")&&this.anims.idle&&(this.currentAnim=this.anims.idle),ig.input.released("click")){
this.released();
for(var b=ig.game.getEntitiesByType(EntityButton),c=0;
c<b.length;
c++)b.clickCheck=!1
}
}else this.anims.idle&&(this.currentAnim=this.anims.idle,this.clickCheck=!1)
},checkOverlapWithPointer:function(){
if(ig.ua.mobile)var b=ig.input.mouse.x/ig.sizeHandler.sizeRatio.x+ig.game.screen.x,c=ig.input.mouse.y/
ig.sizeHandler.sizeRatio.y+ig.game.screen.y;
else b=ig.input.mouse.x+ig.game.screen.x,c=ig.input.mouse.y+ig.game.screen.y;
return b>this.pos.x+this.size.x||b<this.pos.x||c>this.pos.y+this.size.y||c<this.pos.y?!1:!0
},tweenIn:function(b,c){
-1==b&&(b=this.pos.x);
ig.global.wm||this.tween({
pos:{
x:b,y:c
}
},0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut,delay:0
}).start()
},tweenOut:function(b,c){
-1==b&&(b=this.pos.x);
ig.global.wm||this.tween({
pos:{
x:b,y:c
}
},0.5,{
onComplete:function(){
2==
ig.game.director.currentLevel&&this.kill()
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut,delay:0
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
b.download&&(this.download=b.download);
b.newWindow&&(e=b.newWindow);

this.createClickableLayer(c,d,e)
},createClickableLayer:function(b,c,d){
this.identifier=b;
var e=ig.domHandler.getElementById("#"+b);
e?(ig.domHandler.show(e),ig.domHandler.attr(e,"href",c)):this.createClickableOutboundLayer(b,c,this.invisImagePath,d)
},update:function(b,c){
this.pos.x===b&&this.pos.y===c||(ig.sizeHandler.dynamicClickableEntityDivs[this.identifier]={

},ig.sizeHandler.dynamicClickableEntityDivs[this.identifier].width=this.size.x,ig.sizeHandler.dynamicClickableEntityDivs[this.identifier].height=
this.size.y,ig.sizeHandler.dynamicClickableEntityDivs[this.identifier].entity_pos_x=this.pos.x,ig.sizeHandler.dynamicClickableEntityDivs[this.identifier].entity_pos_y=this.pos.y)
},createClickableOutboundLayer:function(b,c,d,e){
var f=ig.domHandler.create("div");
ig.domHandler.attr(f,"id",b);
var j=ig.domHandler.create("a");
ig.domHandler.attr(j,"id","newLink");
void 0==this.download?e?(ig.domHandler.attr(j,"href",c),ig.domHandler.attr(j,"target","_blank")):ig.domHandler.attr(j,"href",c):(c=JSON.stringify(ig.game.landpoints),
c="data:application/csv;
charset=utf-8,"+encodeURIComponent(c),ig.domHandler.attr(j,"href",c),ig.domHandler.attr(j,"download","textfile.js"));
c=ig.domHandler.create("img");
ig.domHandler.css(c,{
width:"100%",height:"100%"
});
ig.domHandler.attr(c,"src",d);
d=Math.min(ig.sizeHandler.scaleRatioMultiplier.x,ig.sizeHandler.scaleRatioMultiplier.y);
if(ig.ua.mobile){
e=Math.floor(this.pos.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px";
var n=Math.floor(this.pos.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px",m=Math.floor(this.size.x*
ig.sizeHandler.scaleRatioMultiplier.x)+"px";
d=Math.floor(this.size.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px"
}else e=ig.domHandler.getElementById("#canvas"),e=ig.domHandler.getOffsets(e),n=e.top,e=Math.floor(e.left+this.pos.x*d)+"px",n=Math.floor(n+this.pos.y*d)+"px",m=Math.floor(this.size.x*d)+"px",d=Math.floor(this.size.y*d)+"px";
ig.domHandler.css(f,{
"float":"left",position:"absolute",left:e,top:n,width:m,height:d,"z-index":3
});
ig.domHandler.addEvent(f,"mousemove",ig.input.mousemove.bind(ig.input),
!1);
ig.domHandler.appendChild(j,c);
ig.domHandler.appendChild(f,j);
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
type:ig.Entity.TYPE.A,gravityFactor:0,logo:new ig.AnimationSheet("media/graphics/sprites/buttons/button-medium.png",180,68),size:{
x:180,y:68
},zIndex:350,clickableLayer:null,link:null,newWindow:!1,div_layer_name:"more-games",name:"moregames",init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.div_layer_name=
d.div_layer_name?d.div_layer_name:"more-games",_SETTINGS.MoreGames.Enabled?(this.anims.idle=new ig.Animation(this.logo,0,[0],!0),this.currentAnim=this.anims.idle,this.anims.hover=new ig.Animation(this.logo,0,[1],!0),_SETTINGS.MoreGames.Link&&(this.link=_SETTINGS.MoreGames.Link),_SETTINGS.MoreGames.NewWindow&&(this.newWindow=_SETTINGS.MoreGames.NewWindow),this.clickableLayer=new ClickableDivLayer(this)):this.kill())
},update:function(){
this.parent();
"menu"!=ig.game.gameState?this.hide():this.show()
},
show:function(){
var b=ig.domHandler.getElementById("#"+this.div_layer_name);
ig.domHandler.show(b)
},hide:function(){
var b=ig.domHandler.getElementById("#"+this.div_layer_name);
ig.domHandler.hide(b)
},clicked:function(){

},clicking:function(){

},released:function(){

},draw:function(){
this.parent();
if(!ig.global.wm){
var b=ig.system.context;
b.textAlign="center";
b.textBaseline="middle";
b.fillStyle="brown";
b.font=this.currentAnim==this.anims.idle?"32px akrobat":"34px akrobat";
b.fillText(_STRINGS.Game.MoreGames,
this.pos.x+90,this.pos.y+30)
}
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
checkAgainst:ig.Entity.TYPE.BOTH,isFirstPressed:!1,isPressed:!1,isReleased:!1,isHovering:!1,dragStuff:!1,hold:{
x:32,y:32
},hoveringItem:null,objectArray:[],holding:!1,clickedObjectList:[],hold:{
x:10,y:10
},ignorePause:!0,zIndex:5E3,check:function(b){
this.objectArray.push(b)
},clickObject:function(b){
this.isFirstPressed&&"function"==typeof b.clicked&&(b.clicked(),this.addToClickedObjectList(b),
!0==this.dragStuff&&!1==this.holding&&(this.holding=!0,this.hold.x=b.pos.x-this.pos.x,this.hold.y=b.pos.y-this.pos.y));
this.isPressed&&!this.isReleased&&"function"==typeof b.clicking&&(b.clicking(),!0==this.dragStuff&&!0==this.holding&&(b.pos.x=this.pos.x+this.hold.x,b.pos.y=this.pos.y+this.hold.y));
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
if(null!=b)null!=this.hoveringItem?this.hoveringItem!=b&&("function"==typeof this.hoveringItem.leave&&this.hoveringItem.leave(),"function"==typeof b.over&&b.over()):"function"==typeof b.over&&b.over(),this.hoveringItem=b,this.clickObject(b),this.objectArray=
[];
else if(null!=this.hoveringItem&&"function"==typeof this.hoveringItem.leave&&(this.hoveringItem.leave(),this.hoveringItem=null),this.isReleased){
this.holding=!1;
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

ig.module("game.entities.star").requires("impact.entity").defines(function(){
EntityStar=ig.Entity.extend({
size:{
x:74,y:70
},animSheet:new ig.AnimationSheet("media/graphics/sprites/star.png",74,70),ignorePause:!0,zIndex:2E3,gravityFactor:0,num:0,angleDeg:-220,ding:!0,init:function(b,c,d){
this.parent(b,c,d);
this.scaling=1E-4;
this.setScale(this.scaling,this.scaling);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.currentAnim.angle=this.angleDeg*Math.PI/180;
this.showTimer=new ig.Timer
},
draw:function(){
this.showTimer&&0.05<this.showTimer.delta()&&this.parent()
},update:function(){
this.parent();
0>this.angleDeg&&(this.angleDeg+=10,this.currentAnim.angle=this.angleDeg*Math.PI/180);
1>this.scaling?(this.scaling+=0.05,this.setScale(this.scaling,this.scaling)):(this.nextshow=!0,this.ding&&(ig.soundHandler.sfxPlayer.play("star"+this.num+"Sound"),this.ding=!1))
}
})
});
ig.baked=!0;

ig.module("game.entities.board-win").requires("impact.entity","game.entities.star").defines(function(){
EntityBoardWin=ig.Entity.extend({
size:{
x:100,y:100
},gravityFactor:0,zIndex:1E3,animSheet:new ig.AnimationSheet("media/graphics/sprites/board-win.png",650,398),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.starTimer1=new ig.Timer(0.9);
1<ig.game.levelStar&&(this.starTimer2=new ig.Timer(1.23));
2<ig.game.levelStar&&(this.starTimer3=new ig.Timer(1.56))
},update:function(){
this.parent();

this.star1&&(this.star1.pos.x=this.pos.x+207,this.star1.pos.y=this.pos.y+84);
this.star2&&(this.star2.pos.x=this.pos.x+291,this.star2.pos.y=this.pos.y+84);
this.star3&&(this.star3.pos.x=this.pos.x+375,this.star3.pos.y=this.pos.y+84);
this.starTimer1&&0<this.starTimer1.delta()&&(this.star1=ig.game.spawnEntity(EntityStar,this.pos.x+207,this.pos.y+84,{
num:1
}),this.starTimer1=null);
this.starTimer2&&0<this.starTimer2.delta()&&(this.star2=ig.game.spawnEntity(EntityStar,this.pos.x+291,this.pos.y+84,{
num:2
}),
this.starTimer2=null);
this.starTimer3&&0<this.starTimer3.delta()&&(this.star3=ig.game.spawnEntity(EntityStar,this.pos.x+375,this.pos.y+84,{
num:3
}),this.starTimer3=null)
},tweenIn:function(b,c){
-1==b&&(b=this.pos.x);
ig.global.wm||this.tween({
pos:{
x:b,y:c
}
},0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut,delay:0
}).start()
},tweenOut:function(b,c){
-1==b&&(b=this.pos.x);
ig.global.wm||this.tween({
pos:{
x:b,y:c
}
},0.5,{
onComplete:function(){
this.kill()
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut,
delay:0
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.board-level").requires("impact.entity").defines(function(){
EntityBoardLevel=ig.Entity.extend({
size:{
x:560,y:307
},offset:{
x:50,y:0
},gravityFactor:0,zIndex:1E3,type:ig.Entity.TYPE.A,animSheet:new ig.AnimationSheet("media/graphics/sprites/board-level.png",660,307),totalPages:2,currentPage:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("left",1,[0]);
this.addAnim("right",1,[1]);
this.oriPosX=this.pos.x;
this.oriPosY=this.pos.y
},update:function(){
this.parent();
this.currentAnim=
0==this.currentPage?this.anims.left:this.anims.right
},tweenIn:function(b,c){
-1==b&&(b=this.pos.x);
ig.global.wm||this.tween({
pos:{
x:b,y:c
}
},0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut,delay:0
}).start()
},tweenOut:function(b,c){
-1==b&&(b=this.pos.x);
ig.global.wm||this.tween({
pos:{
x:b,y:c
}
},0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut,delay:0
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.board-pause").requires("impact.entity","impact.image").defines(function(){
EntityBoardPause=ig.Entity.extend({
size:{
x:450,y:353
},gravityFactor:0,zIndex:1E3,boardSheets:[new ig.AnimationSheet("media/graphics/sprites/board-pause.png",450,353),new ig.AnimationSheet("media/graphics/sprites/board-settings.png",450,353)],barFull:new ig.Image("media/graphics/sprites/slider-full.png"),init:function(b,c,d){
this.parent(b,c,d);
this.animSheet="settings"==ig.game.gameState?this.boardSheets[1]:
this.boardSheets[0];
this.addAnim("idle",1,[0]);
this.oriPosX=this.pos.x;
this.oriPosY=this.pos.y
},update:function(){
this.parent()
},draw:function(){
this.parent();
var b=ig.game.getEntitiesByType(EntityButtonControl),c,d;
b&&("music"==b[0].slide?(c=b[0],d=b[1]):(d=b[0],c=b[1]));
var b=ig.system.context,e=(c.pos.x-350-ig.game.screen.x)/260,e=297*e;
c=ig.system.scale;
var f=this.pos.x-ig.game.screen.x+101,j=this.pos.y-ig.game.screen.y+131;
b.drawImage(this.barFull.data,0,0,e,11,f*c,j*c,e,11);
e=(d.pos.x-350-ig.game.screen.x)/
260;
e*=297;
b.drawImage(this.barFull.data,0,0,e,11,f*c,(j+56)*c,e,11)
},tweenIn:function(b,c){
-1==b&&(b=this.pos.x);
ig.global.wm||this.tween({
pos:{
x:b,y:c
}
},0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut,delay:0
}).start()
},tweenOut:function(b,c){
-1==b&&(b=this.pos.x);
ig.global.wm||this.tween({
pos:{
x:b,y:c
}
},0.5,{
onComplete:function(){
this.kill()
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut,delay:0
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.board-shop").requires("impact.entity","impact.image").defines(function(){
EntityBoardShop=ig.Entity.extend({
size:{
x:510,y:320
},offset:{
x:70,y:11
},gravityFactor:0,zIndex:1E3,type:ig.Entity.TYPE.A,animSheet:new ig.AnimationSheet("media/graphics/sprites/board-shop.png",660,342),totalPages:5,currentPage:0,img1:new ig.Image("media/graphics/sprites/shop1.png"),img2:new ig.Image("media/graphics/sprites/shop2.png"),img3:new ig.Image("media/graphics/sprites/shop3.png"),img4:new ig.Image("media/graphics/sprites/shop4.png"),
img5:new ig.Image("media/graphics/sprites/shop5.png"),starIcon:new ig.Image("media/graphics/sprites/star-icon.png"),unlockStars:[0,9,20,30,45],init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("left",1,[0]);
this.addAnim("middle",1,[1]);
this.addAnim("right",1,[2]);
this.oriPosX=this.pos.x;
this.oriPosY=this.pos.y;
this.imgArr=[this.img1,this.img2,this.img3,this.img4,this.img5];
ig.global.wm||(this.unlocked=ig.game.storage.get("unlocked")?ig.game.storage.get("unlocked"):[1,0,0,0,0],this.currentPage=
this.selected=ig.game.storage.get("selected")?ig.game.storage.get("selected"):1)
},update:function(){
this.parent();
this.currentAnim=1==this.currentPage?this.anims.left:this.currentPage>=this.totalPages?this.anims.right:this.anims.middle
},draw:function(){
this.parent();
if(!ig.global.wm){
0<this.currentPage&&this.imgArr[this.currentPage-1].draw(this.pos.x+90,this.pos.y+83);
for(var b=ig.game.starArr,c=0,d=0;
d<b.length;
d++)c+=b[d];
"bikershop"==ig.game.gameState&&(this.starIcon.draw(30,20),b=ig.system.context,
b.textAlign="center",b.textBaseline="middle",b.fillStyle="#f7edca",b.font="40px akrobat",b.fillText(c,115,49),this.totalStars=c)
}
},tweenIn:function(b,c){
-1==b&&(b=this.pos.x);
ig.global.wm||this.tween({
pos:{
x:b,y:c
}
},0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut,delay:0
}).start()
},tweenOut:function(b,c){
-1==b&&(b=this.pos.x);
ig.global.wm||this.tween({
pos:{
x:b,y:c
}
},0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut,delay:0
}).start()
}
})
});

ig.baked=!0;
ig.module("game.entities.buttons.button-replay").requires("game.entities.buttons.button").defines(function(){
EntityButtonReplay=EntityButton.extend({
size:{
x:70,y:76
},animSheet:new ig.AnimationSheet("media/graphics/sprites/buttons/button-replay.png",70,76),ignorePause:!0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.addAnim("hover",1,[1])
},update:function(){
this.parent()
},redirect:function(){
this.parent();
ig.game.replayClick()
},draw:function(){
this.parent()
}
})
});

ig.baked=!0;

ig.module("game.entities.buttons.button-pause").requires("game.entities.buttons.button").defines(function(){
EntityButtonPause=EntityButton.extend({
size:{
x:54,y:59
},animSheet:new ig.AnimationSheet("media/graphics/sprites/buttons/button-pause.png",54,59),ignorePause:!1,zIndex:300,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.addAnim("hover",1,[1])
},update:function(){
this.parent();
this.pos.x=870+ig.game.screen.x;
this.pos.y=30+ig.game.screen.y;
"level"!=ig.game.gameState&&(this.currentAnim=
this.anims.idle)
},clicked:function(){
this.anims.idle&&(this.currentAnim=this.anims.idle);
this.clickCheck=!0
},released:function(){
"level"==ig.game.gameState&&(this.anims.hover&&(this.currentAnim=this.anims.hover),this.clickCheck&&(this.clickCheck=!1,this.redirect()))
},over:function(){
"level"==ig.game.gameState&&this.anims.hover&&(this.currentAnim=this.anims.hover)
},leave:function(){
this.anims.idle&&(this.currentAnim=this.anims.idle);
this.clickCheck=!1
},redirect:function(){
this.parent();
"level"==ig.game.gameState&&
ig.game.pauseClick()
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-continue").requires("game.entities.buttons.button").defines(function(){
EntityButtonContinue=EntityButton.extend({
size:{
x:70,y:75
},animSheet:new ig.AnimationSheet("media/graphics/sprites/buttons/button-continue.png",70,75),ignorePause:!0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.addAnim("hover",1,[1])
},update:function(){
this.parent();
this.clickTimer&&0<this.clickTimer.delta()&&(ig.game.continueClick2(),this.clickTimer=null)
},redirect:function(){
this.parent();

ig.game.continueClick();
this.clickTimer=new ig.Timer(0.5)
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-home").requires("game.entities.buttons.button").defines(function(){
EntityButtonHome=EntityButton.extend({
size:{
x:70,y:76
},animSheet:new ig.AnimationSheet("media/graphics/sprites/buttons/button-home.png",70,76),ignorePause:!0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.addAnim("hover",1,[1])
},update:function(){
this.parent()
},redirect:function(){
this.parent();
1==ig.game.director.currentLevel?ig.game.blClick():ig.game.homeClick()
},draw:function(){
this.parent()
},
tweenOut:function(b,c){
-1==b&&(b=this.pos.x);
ig.global.wm||this.tween({
pos:{
x:b,y:c
}
},0.5,{
onComplete:function(){
this.kill()
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut,delay:0
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-next").requires("game.entities.buttons.button").defines(function(){
EntityButtonNext=EntityButton.extend({
size:{
x:70,y:76
},animSheet:new ig.AnimationSheet("media/graphics/sprites/buttons/button-next.png",70,76),ignorePause:!0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.addAnim("hover",1,[1]);
this.addAnim("lock",1,[2]);
0===ig.game.starArr[ig.game.level]||19==ig.game.level?(this.locked=!0,this.currentAnim=this.anims.lock):this.locked=
!1
},update:function(){
this.parent()
},redirect:function(){
this.parent();
ig.game.nextClick()
},draw:function(){
this.parent()
},clicked:function(){
this.locked||(this.anims.idle&&(this.currentAnim=this.anims.idle),this.clickCheck=!0)
},released:function(){
this.locked||(this.anims.hover&&(this.currentAnim=this.anims.hover),this.clickCheck&&(this.clickCheck=!1,this.redirect()))
},over:function(){
this.locked||(this.currentAnim=this.anims.hover)
},leave:function(){
this.locked||(this.currentAnim=this.anims.idle);

this.clickCheck=!1
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-control").requires("game.entities.buttons.button").defines(function(){
EntityButtonControl=EntityButton.extend({
size:{
x:50,y:28
},animSheet:new ig.AnimationSheet("media/graphics/sprites/buttons/button-control.png",50,28),ignorePause:!0,value:1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
},update:function(){
this.parent();
if(this.dragging){
var b=this.oripos+ig.input.mouse.x-this.mpos,b=Math.min(610,b),b=Math.max(b,350);
this.pos.x=b+ig.game.screen.x;

ig.game.updateVolumn(this.slide,this.pos.x);
ig.input.released("click")&&(this.dragging=!1,ig.game.updateVolumn(this.slide,this.pos.x))
}
},clicked:function(){
this.parent();
this.dragging||(this.dragging=!0,this.oripos=this.pos.x-ig.game.screen.x,this.mpos=ig.input.mouse.x)
},released:function(){
this.parent();
this.dragging=!1
},redirect:function(){
this.parent()
},draw:function(){
this.parent()
},tweenOut:function(b,c){
-1==b&&(b=this.pos.x);
ig.global.wm||this.tween({
pos:{
x:b,y:c
}
},0.5,{
onComplete:function(){
this.kill()
}.bind(this),
easing:ig.Tween.Easing.Quadratic.EaseOut,delay:0
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-inspect").requires("game.entities.buttons.button").defines(function(){
EntityButtonInspect=EntityButton.extend({
size:{
x:54,y:59
},animSheet:new ig.AnimationSheet("media/graphics/sprites/buttons/button-inspect.png",54,59),ignorePause:!1,zIndex:300,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.addAnim("hover",1,[1]);
this.addAnim("idleB",1,[2]);
this.addAnim("hoverB",1,[3])
},update:function(){
this.parent();
this.pos.x=730+ig.game.screen.x;

this.pos.y=30+ig.game.screen.y;
"level"!=ig.game.gameState&&"inspect"!=ig.game.gameState&&(this.currentAnim=this.anims.idle);
ig.game.dragging?(this.currentAnim.alpha=0,this.pos.y=2E3+ig.game.screen.y):this.currentAnim.alpha=1
},clicked:function(){
"level"==ig.game.gameState&&(this.currentAnim=this.anims.hover);
"inspect"==ig.game.gameState&&(this.currentAnim=this.anims.hoverB);
this.clickCheck=!0
},released:function(){
ig.game.dragging||("level"==ig.game.gameState&&(this.currentAnim=this.anims.idleB),"inspect"==
ig.game.gameState&&(this.currentAnim=this.anims.idle),this.clickCheck&&(this.clickCheck=!1,this.redirect()))
},over:function(){
ig.game.dragging||("level"==ig.game.gameState&&(this.currentAnim=this.anims.hover),"inspect"==ig.game.gameState&&(this.currentAnim=this.anims.hoverB))
},leave:function(){
ig.game.dragging||("level"==ig.game.gameState&&(this.currentAnim=this.anims.idle),"inspect"==ig.game.gameState&&(this.currentAnim=this.anims.idleB),this.clickCheck=!1)
},redirect:function(){
this.parent();
"level"==
ig.game.gameState?ig.game.inspectClick():"inspect"==ig.game.gameState&&ig.game.inspectClick()
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-touch").requires("game.entities.buttons.button").defines(function(){
EntityButtonTouch=EntityButton.extend({
size:{
x:90,y:91
},animSheet:new ig.AnimationSheet("media/graphics/sprites/buttons/button-touch.png",90,91),zIndex:280,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.addAnim("clicking",1,[1])
},update:function(){
this.parent();
this.pos.x="left"==this.area?720+ig.game.screen.x:830+ig.game.screen.x;
this.pos.y=440+ig.game.screen.y;
this.currentAnim.alpha=
"inspect"==ig.game.gameState?0:1;
this.currentAnim="right"==this.area?ig.game.pressingX||ig.input.state("x")?this.anims.clicking:this.anims.idle:ig.game.pressingZ||ig.input.state("z")?this.anims.clicking:this.anims.idle
},clicked:function(){
"level"==ig.game.gameState&&(this.clickCheck=!0)
},clicking:function(){
"level"==ig.game.gameState&&(this.currentAnim=this.anims.clicking,this.clickCheck=!0,ig.game.areaClicking(this.area))
},released:function(){
this.clickCheck&&(this.currentAnim=this.anims.idle,this.clickCheck=
!1,this.redirect())
},releasedOutside:function(){
this.clickCheck&&(this.currentAnim=this.anims.idle,this.clickCheck=!1,this.redirect())
},redirect:function(){
ig.game.areaRelease(this.area)
},draw:function(){
this.parent();
if(!(ig.global.wm||"inspect"==ig.game.gameState)){
var b=ig.system.context,c;
c="left"==this.area?_STRINGS.Game.Brake:_STRINGS.Game.Boost;
b.textAlign="center";
b.textBaseline="middle";
b.fillStyle="brown";
b.font=this.currentAnim==this.anims.idle?"24px akrobat":"22px akrobat";
b.fillText(c,
this.pos.x+45-ig.game.screen.x,this.pos.y+45-ig.game.screen.y)
}
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-direction").requires("game.entities.buttons.button").defines(function(){
EntityButtonDirection=EntityButton.extend({
size:{
x:80,y:85
},sheets:[new ig.AnimationSheet("media/graphics/sprites/buttons/button-left.png",80,85),new ig.AnimationSheet("media/graphics/sprites/buttons/button-right.png",80,85)],zIndex:280,init:function(b,c,d){
this.parent(b,c,d);
this.area=-200==this.pos.y?"right":"left";
this.animSheet="left"==this.area?this.sheets[0]:this.sheets[1];
this.addAnim("idle",
1,[0]);
this.addAnim("clicking",1,[1])
},update:function(){
this.parent();
this.currentAnim.alpha="inspect"==ig.game.gameState?0:1;
"right"==this.area&&(this.currentAnim=ig.input.state("right")||ig.game.pressingRight?this.anims.clicking:this.anims.idle);
"left"==this.area&&(this.currentAnim=ig.input.state("left")||ig.game.pressingLeft?this.anims.clicking:this.anims.idle);
this.pos.x="left"==this.area?30+ig.game.screen.x:130+ig.game.screen.x;
this.pos.y=445+ig.game.screen.y
},clicked:function(){
"level"==ig.game.gameState&&
(this.clickCheck=!0)
},clicking:function(){
"level"==ig.game.gameState&&(this.currentAnim=this.anims.clicking,this.clickCheck=!0,ig.game.dirClicking(this.area))
},released:function(){
this.clickCheck&&(this.currentAnim=this.anims.idle,this.clickCheck=!1,this.redirect())
},releasedOutside:function(){
this.clickCheck&&(this.currentAnim=this.anims.idle,this.clickCheck=!1,this.redirect())
},redirect:function(){
ig.game.dirRelease(this.area)
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-confirm").requires("game.entities.buttons.button").defines(function(){
EntityButtonConfirm=EntityButton.extend({
size:{
x:130,y:49
},animSheet:new ig.AnimationSheet("media/graphics/sprites/buttons/button-small.png",130,49),ignorePause:!0,zIndex:1100,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.addAnim("hover",1,[1])
},update:function(){
this.parent()
},redirect:function(){
this.parent();
ig.log("clicked play");
ig.game.closeTutorialClick()
},
draw:function(){
this.parent();
if(!ig.global.wm){
var b=ig.system.context;
b.textAlign="center";
b.textBaseline="middle";
b.fillStyle="brown";
b.font=this.currentAnim==this.anims.idle?"22px akrobat":"24px akrobat";
b.fillText(_STRINGS.Game.Confirm,this.pos.x+65-ig.game.screen.x,this.pos.y+23-ig.game.screen.y)
}
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-confirm2").requires("game.entities.buttons.button").defines(function(){
EntityButtonConfirm2=EntityButton.extend({
size:{
x:150,y:57
},animSheet:new ig.AnimationSheet("media/graphics/sprites/buttons/button-small-2.png",150,57),ignorePause:!0,zIndex:1100,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.addAnim("hover",1,[1])
},update:function(){
this.parent()
},redirect:function(){
this.parent();
ig.soundHandler.sfxPlayer.play("clickSound");
ig.game.blClick()
},
draw:function(){
this.parent();
if(!ig.global.wm){
var b=ig.system.context;
b.textAlign="center";
b.textBaseline="middle";
b.fillStyle="brown";
b.font=this.currentAnim==this.anims.idle?"26px akrobat":"29px akrobat";
b.fillText(_STRINGS.Game.Confirm,this.pos.x+75,this.pos.y+28)
}
},tweenOut:function(b,c){
-1==b&&(b=this.pos.x);
ig.global.wm||this.tween({
pos:{
x:b,y:c
}
},0.5,{
onComplete:function(){
this.kill()
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut,delay:0
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-tutorial").requires("game.entities.buttons.button").defines(function(){
EntityButtonTutorial=EntityButton.extend({
size:{
x:55,y:59
},animSheet:new ig.AnimationSheet("media/graphics/sprites/buttons/button-tutorial.png",55,59),ignorePause:!1,zIndex:300,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.addAnim("hover",1,[1])
},update:function(){
this.parent();
this.pos.x=800+ig.game.screen.x;
this.pos.y=30+ig.game.screen.y;
"level"!=ig.game.gameState&&
(this.currentAnim=this.anims.idle)
},clicked:function(){
this.anims.idle&&(this.currentAnim=this.anims.idle);
this.clickCheck=!0
},released:function(){
"level"==ig.game.gameState&&(this.anims.hover&&(this.currentAnim=this.anims.hover),this.clickCheck&&(this.clickCheck=!1,this.redirect()))
},over:function(){
"level"==ig.game.gameState&&this.anims.hover&&(this.currentAnim=this.anims.hover)
},leave:function(){
this.anims.idle&&(this.currentAnim=this.anims.idle);
this.clickCheck=!1
},redirect:function(){
this.parent();

"level"==ig.game.gameState&&(ig.soundHandler.sfxPlayer.play("clickSound"),ig.game.tutorialClick(1))
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.board-gameover").requires("impact.entity").defines(function(){
EntityBoardGameover=ig.Entity.extend({
size:{
x:100,y:100
},gravityFactor:0,zIndex:1E3,animSheet:new ig.AnimationSheet("media/graphics/sprites/board-gameover.png",650,398),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
},update:function(){
this.parent()
},tweenIn:function(b,c){
-1==b&&(b=this.pos.x);
ig.global.wm||this.tween({
pos:{
x:b,y:c
}
},0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut,
delay:0
}).start()
},tweenOut:function(b,c){
-1==b&&(b=this.pos.x);
ig.global.wm||this.tween({
pos:{
x:b,y:c
}
},0.5,{
onComplete:function(){
this.kill()
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut,delay:0
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.board-tutorial").requires("impact.entity").defines(function(){
EntityBoardTutorial=ig.Entity.extend({
size:{
x:100,y:100
},gravityFactor:0,zIndex:1E3,sheets:[new ig.AnimationSheet("media/graphics/sprites/board-tutorial-mobile.png",400,289),new ig.AnimationSheet("media/graphics/sprites/board-tutorial.png",400,289)],init:function(b,c,d){
this.parent(b,c,d);
this.btn=ig.game.spawnEntity(EntityButtonConfirm,this.pos.x+135,this.pos.y+220);
this.animSheet=ig.ua.mobile?this.sheets[0]:this.sheets[1];

this.addAnim("idle",1,[0])
},update:function(){
this.parent();
this.btn.pos.x=this.pos.x+135;
this.btn.pos.y=this.pos.y+220
},draw:function(){
this.parent();
if(!ig.global.wm){
var b=ig.system.context;
b.textAlign="center";
b.textBaseline="middle";
b.fillStyle="white";
b.font="18px akrobat";
b.fillText(_STRINGS.Game.Tutorial1,this.pos.x+80-ig.game.screen.x,this.pos.y+100-ig.game.screen.y);
b.fillText(_STRINGS.Game.Tutorial2,this.pos.x+80-ig.game.screen.x,this.pos.y+180-ig.game.screen.y);
b.fillText(_STRINGS.Game.Tutorial3,
this.pos.x+240-ig.game.screen.x,this.pos.y+100-ig.game.screen.y);
b.fillText(_STRINGS.Game.Tutorial4,this.pos.x+240-ig.game.screen.x,this.pos.y+180-ig.game.screen.y)
}
},tweenIn:function(b,c){
-1==b&&(b=this.pos.x);
ig.global.wm||this.tween({
pos:{
x:b,y:c
}
},0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut,delay:0
}).start()
},tweenOut:function(b,c){
-1==b&&(b=this.pos.x);
ig.global.wm||this.tween({
pos:{
x:b,y:c
}
},0.5,{
onComplete:function(){
ig.game.gameState="level";
ig.game.getEntitiesByType(EntityButtonConfirm)[0]&&
ig.game.getEntitiesByType(EntityButtonConfirm)[0].kill();
this.kill()
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut,delay:0
}).start()
}
})
});
ig.baked=!0;

ig.module("plugins.box2d.entity").requires("impact.entity","plugins.box2d.game").defines(function(){
ig.Box2DEntity=ig.Entity.extend({
body:null,angle:0,box2dType:null,dynamicType:null,density:null,friction:null,restitution:null,rotate:0,previousBodyPosition:{
x:0,y:0
},previousBodyAngle:0,slowTime:0,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||this.createBody()
},createBody:function(){
var b=new Box2D.Dynamics.b2BodyDef;
b.position=new Box2D.Common.Math.b2Vec2((this.pos.x+this.size.x/2)*Box2D.SCALE,
(this.pos.y+this.size.y/2)*Box2D.SCALE);
this.previousBodyPosition={
x:b.position.x,y:b.position.y
};
this.angle&&(b.angle=this.angle);
this.previousBodyAngle=b.angle;
null==this.dynamicType||0==this.dynamicType?b.type=Box2D.Dynamics.b2Body.b2_dynamicBody:1==this.dynamicType?b.type=Box2D.Dynamics.b2Body.b2_kinematicBody:2==this.dynamicType&&(b.type=Box2D.Dynamics.b2Body.b2_staticBody);
this.body=ig.world.CreateBody(b);
this.body.entity=this;
b=this.fixture=new Box2D.Dynamics.b2FixtureDef;
null==this.box2dType||
0==this.box2dType?(b.shape=new Box2D.Collision.Shapes.b2PolygonShape,b.shape.SetAsBox(this.size.x/2*Box2D.SCALE,this.size.y/2*Box2D.SCALE)):1==this.box2dType?(b.shape=new Box2D.Collision.Shapes.b2CircleShape,b.shape.SetRadius(this.size.x/2*Box2D.SCALE)):2==this.box2dType&&(b.shape=new Box2D.Collision.Shapes.b2PolygonShape,b.shape.SetAsArray(this.vertices,this.vertices.length));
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
this.previousBodyAngle=this.angle;
this.angle=this.body.GetAngle().round(2);
this.currentAnim&&(this.currentAnim.update(),this.currentAnim.angle=this.angle)
},beginContact:function(){

},endContact:function(){

},postSolve:function(){

},preSolve:function(){

},processCollisionQueues:function(){
for(var b in this.checkQueue){
var c=
this.checkQueue[b];
0<this.entityContactCount[b]?this.check(c):delete this.checkQueue[b]
}for(var d in this.collideQueue)for(b in this.collideQueue[d])c=this.collideQueue[d][b],this.collideWith(c,d),delete this.collideQueue[d][b]
},kill:function(){
this.body&&ig.game.queueDestroyBody(this.body);
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.car-wheel").requires("plugins.box2d.entity").defines(function(){
EntityCarWheel=ig.Box2DEntity.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.B,zIndex:1,animSheet:new ig.AnimationSheet("media/graphics/sprites/wheel.png",330,330),sc:2,size:{
x:30,y:30
},gamePaused:!1,scX:1,scY:1,box2dType:1,dynamicType:0,density:0.1,friction:0.3,restitution:0.1,mass:30,INERTIA:3.8E-4,ANGULAR_DAMPING:0.3,name:"wheel",broken:!1,speed:150,init:function(b,c,d){
b-=0.5*this.size.x;

c-=0.5*this.size.y;
d.sizeX&&(this.size.x=d.sizeX);
d.sizeY&&(this.size.y=d.sizeY);
this.oriStat();
this.parent(b,c,d);
!ig.global.wm&&d.name&&(this.name=d.name)
},check:function(){

},oriStat:function(){

},tweenF:function(){

},setBrokenAnim:function(){
this.currentAnim=this.anims.broken;
this.currentAnim.rewind();
this.offset.x=0.5*(this.brokenIm.width/1)-10;
this.offset.y=0.5*(this.brokenIm.height/9)-10
},update:function(){
ig.global.wm||"pause"==ig.game.gameState||"win"==ig.game.gameState||this.parent()
},turnWheel:function(){
"level"==
ig.game.gameState&&(this.body.ApplyForce({
x:0.5*this.speed,y:0
},this.body.GetPosition()),this.body.ApplyTorque(this.speed))
},brake:function(){
this.body.ApplyForce({
x:-0.5*this.speed,y:0
},this.body.GetPosition());
this.body.ApplyTorque(-1*this.speed)
},ready:function(){
this.main=ig.game.getEntitiesByType(EntityGameControl)[0];
var b=this.body,c=this.car.body,d=new Box2D.Dynamics.Joints.b2RevoluteJointDef;
d.Initialize(b,c,b.GetWorldCenter());
"left"==this.side?this.main.wheelLeft=this:"right"==this.side&&
(this.main.wheelRight=this);
this.joint=ig.world.CreateJoint(d);
this.body.m_angularDamping=this.ANGULAR_DAMPING
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;
ig.module("game.entities.biker-body").requires("plugins.box2d.entity").defines(function(){
EntityBikerBody=ig.Entity.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,zIndex:1,size:{
x:65,y:60
},name:"bikerBody",init:function(b,c,d){
this.parent(b,c,d)
},check:function(){

}
})
});
ig.baked=!0;

ig.module("game.entities.car-body").requires("plugins.box2d.entity","game.entities.car-wheel","game.entities.biker-body").defines(function(){
EntityCarBody=ig.Box2DEntity.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.BOTH,zIndex:30,sc:2,size:{
x:103,y:93
},offset:{
x:0,y:0
},gamePaused:!1,died:!1,scX:1,scY:1,box2dType:2,dynamicType:0,density:0.1,friction:60,restitution:0.1,mass:1E3,INERTIA:3.8E-4,ANGULAR_DAMPING:0.315,name:"car",broken:!1,playingMove:!1,playingIdle:!1,vertices:[{
y:-4,
x:-2
},{
y:-4,x:-1
},{
y:3,x:3
},{
y:3,x:-4.5
}],bikerSheets:[new ig.AnimationSheet("media/graphics/sprites/player1-3.png",103,110),new ig.AnimationSheet("media/graphics/sprites/player2-3.png",103,110),new ig.AnimationSheet("media/graphics/sprites/player3-3.png",103,110),new ig.AnimationSheet("media/graphics/sprites/player4-3.png",103,110),new ig.AnimationSheet("media/graphics/sprites/player5-3.png",103,110)],init:function(b,c,d){
ig.global.wm||(this.animSheet=this.bikerSheets[ig.game.storage.get("selected")-
1],d.sizeX&&(this.size.x=d.sizeX),d.sizeY&&(this.size.y=d.sizeY),this.oriStat(),b=244,c=649,this.parent(b,c,d),ig.global.wm||(d.name&&(this.name=d.name),this.wheelLeft=ig.game.spawnEntity(EntityCarWheel,b+0.2*this.size.x,c+this.size.y,{
side:"left",zIndex:this.zIndex-1,car:this
}),this.wheelRight=ig.game.spawnEntity(EntityCarWheel,b+0.9*this.size.x,c+this.size.y,{
side:"right",zIndex:this.zIndex-1,car:this
}),this.bikerBody=ig.game.spawnEntity(EntityBikerBody,this.pos.x,this.pos.y+30),this.addAnim("idle",
1,[0]),this.addAnim("move3",0.1,[0,3,2,1]),this.addAnim("move4",0.005,[0,3,2,1]),this.addAnim("moveB3",0.1,[0,1,2,3]),this.addAnim("moveB4",0.005,[0,1,2,3]),this.animState="idle"))
},check:function(){

},playMove:function(){
this.playingMove=!0;
this.playingIdle=!1;
ig.soundHandler.sfxPlayer.soundList.bikeRunSound._loop=!0;
ig.soundHandler.sfxPlayer.soundList.bikeRunSound.play();
ig.soundHandler.sfxPlayer.soundList.bikeIdleSound._loop=!1;
ig.soundHandler.sfxPlayer.soundList.bikeIdleSound.stop()
},playIdle:function(){
this.playingIdle=
!0;
this.playingMove=!1;
ig.soundHandler.sfxPlayer.soundList.bikeRunSound._loop=!1;
ig.soundHandler.sfxPlayer.soundList.bikeRunSound.stop();
ig.soundHandler.sfxPlayer.soundList.bikeIdleSound._audioNode&&ig.soundHandler.sfxPlayer.soundList.bikeIdleSound._audioNode[0]&&ig.soundHandler.sfxPlayer.soundList.bikeIdleSound._audioNode[0].paused&&(ig.soundHandler.sfxPlayer.soundList.bikeIdleSound._loop=!0,ig.soundHandler.sfxPlayer.soundList.bikeIdleSound.play())
},stopMove:function(){
this.playingMove=this.playingIdle=
!1;
ig.soundHandler.sfxPlayer.soundList.bikeRunSound._loop=!1;
ig.soundHandler.sfxPlayer.soundList.bikeRunSound.stop();
ig.soundHandler.sfxPlayer.soundList.bikeIdleSound._loop=!1;
ig.soundHandler.sfxPlayer.soundList.bikeIdleSound.stop()
},pauseMove:function(){
ig.soundHandler.sfxPlayer.soundList.bikeRunSound._loop=!1;
ig.soundHandler.sfxPlayer.soundList.bikeRunSound.stop();
ig.soundHandler.sfxPlayer.soundList.bikeIdleSound._loop=!1;
ig.soundHandler.sfxPlayer.soundList.bikeIdleSound.stop()
},resumeMove:function(){
if(this.playingMove||
this.playingIdle)this.playingIdle=!0,this.playingMove=!1,ig.soundHandler.sfxPlayer.soundList.bikeIdleSound._loop=!0,ig.soundHandler.sfxPlayer.soundList.bikeIdleSound.play()
},moveCar:function(){
"level"==ig.game.gameState&&(this.wheelLeft.turnWheel(),this.wheelRight.turnWheel(),this.playingMove||this.playMove())
},stopCar:function(){
0<this.body.GetLinearVelocity().x?(this.wheelLeft.brake(),this.wheelRight.brake()):this.body.GetLinearVelocity().x=0;
this.playingIdle||this.playIdle()
},rotateCar:function(b){
this.body.SetAngularVelocity(b)
},
oriStat:function(){

},tweenF:function(){

},setBrokenAnim:function(){
this.currentAnim=this.anims.broken;
this.currentAnim.rewind();
this.offset.x=0.5*(this.brokenIm.width/1)-10;
this.offset.y=0.5*(this.brokenIm.height/9)-10
},update:function(){
if(!ig.global.wm&&("level"!=ig.game.gameState&&"pause"!=ig.game.gameState&&(this.playingMove||this.playingIdle)&&this.stopMove(),!("pause"==ig.game.gameState||"win"==ig.game.gameState))){
this.parent();
1365<this.pos.y&&!this.died&&"level"==ig.game.gameState&&this.dead();

if(5<this.body.GetLinearVelocity().x){
if("move4"!=this.animState){
var b=this.currentAnim.angle;
this.currentAnim=this.anims.move4.rewind();
this.currentAnim.angle=b;
this.animState="move4"
}
}else 0<this.body.GetLinearVelocity().x?"move3"!=this.animState&&(b=this.currentAnim.angle,this.currentAnim=this.anims.move3.rewind(),this.currentAnim.angle=b,this.animState="move3"):0===this.body.GetLinearVelocity().x?"idle"!=this.animState&&(b=this.currentAnim.angle,this.currentAnim=this.anims.idle.rewind(),this.currentAnim.angle=
b,this.animState="idle"):-5<this.body.GetLinearVelocity().x?"moveB3"!=this.animState&&(b=this.currentAnim.angle,this.currentAnim=this.anims.moveB3.rewind(),this.currentAnim.angle=b,this.animState="moveB3"):-5>this.body.GetLinearVelocity().x&&"moveB4"!=this.animState&&(b=this.currentAnim.angle,this.currentAnim=this.anims.moveB4.rewind(),this.currentAnim.angle=b,this.animState="moveB4");
this.bikerBody.pos.x=this.pos.x+10;
this.bikerBody.pos.y=this.pos.y;
b=this.body.GetPosition();
"inspect"!=ig.game.gameState&&
(ig.game.screen.x=b.x/Box2D.SCALE-0.5*ig.system.width,ig.game.screen.y=b.y/Box2D.SCALE-0.5*ig.system.height);
0>ig.game.screen.x?ig.game.screen.x=0:ig.game.screen.x>6E3-ig.system.width&&(ig.game.screen.x=6E3-ig.system.width);
0>ig.game.screen.y?ig.game.screen.y=0:ig.game.screen.y>1500-ig.system.height&&(ig.game.screen.y=1500-ig.system.height)
}
},beginContact:function(){
!this.died&&"level"==ig.game.gameState&&this.dead()
},dead:function(){
(this.playingMove||this.playingIdle)&&this.stopMove();
ig.game.playerDie();

this.died=!0
},ready:function(){
this.main=ig.game.getEntitiesByType(EntityGameControl)[0];
this.main.car=this
},draw:function(){
this.parent();
if(!ig.global.wm){
var b=this.body.GetPosition(),c=ig.system.context;
c.save();
c.translate(b.x/Box2D.SCALE-ig.game.screen.x,b.y/Box2D.SCALE-ig.game.screen.y);
c.rotate(this.angle);
c.globalAlpha=this.alp;
c.fillStyle="hotpink";
c.restore()
}
}
})
});
ig.baked=!0;

ig.module("game.entities.circle-lane").requires("plugins.box2d.entity","game.entities.car-body").defines(function(){
EntityCircleLane=ig.Box2DEntity.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.BOTH,zIndex:1,sc:2,size:{
x:103,y:93
},offset:{
x:0,y:0
},scX:1,scY:1,box2dType:2,dynamicType:2,density:0.1,friction:60,restitution:0.1,mass:0,INERTIA:3.8E-4,ANGULAR_DAMPING:0.315,vertices:[{
y:2,x:-10
},{
y:-2,x:-10
},{
y:-2,x:10
},{
y:2,x:10
}],init:function(b,c,d){
for(var e=this.circleVertices(15),
f=this.circleVertices(16),e=this.arrangeVertices(e),f=this.arrangeVertices(f),j=0;
9>j;
j++)e.splice(-1,1),e.splice(0,1);
for(j=0;
10>j;
j++)f.splice(-1,1),f.splice(0,1);
this.vertices=e.concat(f.reverse());
this.parent(b,c,d)
},update:function(){
ig.game.getEntitiesByType(EntityCarBody)
},arrangeVertices:function(b){
for(var c=this.lowestPointIndex(b),d=[],e=0;
e<b.length;
e++){
var f=e+c;
f>b.length-1&&(f-=b.length);
d[e]=b[f]
}return d
},lowestPointIndex:function(b){
for(var c=0,d,e=0;
e<b.length;
e++)b[e].y>c&&(c=
b[e].y,d=e);
return d
},removeLowestPoint:function(b){
var c=this.lowestPointIndex(b);
b.splice(c,1)
},circleVertices:function(b){
var c=[];
c.push({
x:-b,y:0
});
for(var d=-b+1,d=Math.sqrt(b*b-d*d),e=1;
e<=d;
e++){
var f=e,j=Math.sqrt(b*b-f*f);
1>b-j&&c.push({
x:-j,y:-f
})
}for(e=-b+1;
e<=b-1;
e++)j=e,f=Math.sqrt(b*b-j*j),c.push({
x:j,y:-f
});
for(e=d;
1<=e;
e--)f=e,j=Math.sqrt(b*b-f*f),1>b-j&&c.push({
x:j,y:-f
});
c.push({
x:b,y:0
});
for(e=1;
e<=d;
e++)f=e,j=Math.sqrt(b*b-f*f),1>b-j&&c.push({
x:j,y:f
});
for(e=b-1;
e>-b+1;
e--)j=
e,f=Math.sqrt(b*b-j*j),c.push({
x:j,y:f
});
for(e=d;
1<=e;
e--)f=e,j=Math.sqrt(b*b-f*f),1>b-j&&c.push({
x:-j,y:f
});
return c
}
})
});
ig.baked=!0;

ig.module("game.entities.black-layer").requires("impact.entity").defines(function(){
EntityBlackLayer=ig.Entity.extend({
size:{
x:1200,y:800
},animSheet:new ig.AnimationSheet("media/graphics/sprites/black-layer.png",1200,800),ignorePause:!0,zIndex:400,animAlpha:0.8,gravityFactor:0,collides:ig.Entity.COLLIDES.NEVER,type:ig.Entity.TYPE.A,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.clickTimer=new ig.Timer(0.6)
},update:function(){
this.parent();
this.currentAnim.alpha=this.animAlpha
},
clicked:function(){
if(!(this.clickTimer&&0>this.clickTimer.delta())&&("levelselect"==ig.game.gameState||"bikershop"==ig.game.gameState))this.clickCheck=!0
},released:function(){
this.clickCheck&&(this.clickCheck=!1,this.redirect())
},redirect:function(){
ig.game.blClick()
}
})
});
ig.baked=!0;

ig.module("game.entities.explosion").requires("impact.entity").defines(function(){
EntityExplosion=ig.Entity.extend({
size:{
x:69,y:67
},animSheet:new ig.AnimationSheet("media/graphics/sprites/explosion.png",69,67),gravityFactor:0,zIndex:100,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("boom",0.05,[0,1,2,3]);
this.killTimer=new ig.Timer;
this.displayTimer=new ig.Timer
},update:function(){
this.parent();
this.killTimer&&0.2<this.killTimer.delta()&&(this.currentAnim.alpha=0,this.killTimer=null);
this.displayTimer&&
0.8<this.displayTimer.delta()&&(ig.game.displayGameOver(),this.kill())
}
})
});
ig.baked=!0;

ig.module("game.entities.time-control").requires("impact.entity","game.entities.board-gameover","game.entities.board-win").defines(function(){
EntityTimeControl=ig.Entity.extend({
size:{
x:200,y:200
},timerIcon:new ig.Image("media/graphics/sprites/timer-icon.png"),bestIcon:new ig.Image("media/graphics/sprites/timer-best-icon.png"),levelTime:0,ignorePause:!0,zIndex:1100,gravityFactor:0,bestTimes:[],targetTimes:[15,10,15,11,11,12,9.5,10,10,10,10,9,11,10,13,11,13.5,12,10,23],init:function(b,c,d){
this.parent(b,
c,d);
this.bestTimes=ig.game.storage.get("time")
},update:function(){
this.parent()
},startLevelTime:function(){
this.levelTimer=new ig.Timer
},calLevelTime:function(){
this.levelTimer.pause();
var b=this.levelTimer.delta();
if("win"==ig.game.gameState&&(ig.game.levelStar=b<this.targetTimes[ig.game.level]?3:b<1.5*this.targetTimes[ig.game.level]?2:1,0===this.bestTimes[ig.game.level]||b<this.bestTimes[ig.game.level]))this.bestTimes[ig.game.level]=b,ig.game.storage.set("time",this.bestTimes),ig.game.starArr[ig.game.level]=
ig.game.levelStar,ig.game.storage.set("star",ig.game.starArr);
this.levelTime=b
},draw:function(){
this.parent();
if(!ig.global.wm){
var b=ig.system.context;
b.textAlign="left";
b.textBaseline="middle";
b.fillStyle="white";
b.font="27px akrobat";
b.fillText(_STRINGS.Game.Level+(ig.game.level+1),30,40);
this.timerIcon.draw(130,25);
this.levelTimer?b.fillText(_STRINGS.Game.Time+this.levelTimer.delta().toFixed(2)+"s",170,40):b.fillText(_STRINGS.Game.Time+"0.00s",170,40);
if(this.display){
var c=this.bestTimes[ig.game.level],
c=void 0!==c?c.toFixed(2)+"s":"--",d;
d="win"==ig.game.gameState?ig.game.getEntitiesByType(EntityBoardWin)[0]:ig.game.getEntitiesByType(EntityBoardGameover)[0];
this.timerIcon.draw(400,d.pos.y+245-70-ig.game.screen.y);
this.bestIcon.draw(400,295+d.pos.y-70-ig.game.screen.y);
b.fillText(_STRINGS.Game.Time,445,261+d.pos.y-70-ig.game.screen.y);
b.fillText(_STRINGS.Game.BestTime,445,312+d.pos.y-70-ig.game.screen.y);
b.textAlign="right";
100<=this.bestTimes[ig.game.level]||100<=this.levelTime?(b.fillText(this.levelTime.toFixed(2)+
"s",575,261+d.pos.y-70-ig.game.screen.y),b.fillText(c,575,312+d.pos.y-70-ig.game.screen.y)):(b.fillText(this.levelTime.toFixed(2)+"s",565,261+d.pos.y-70-ig.game.screen.y),b.fillText(c,565,312+d.pos.y-70-ig.game.screen.y))
}
}
}
})
});
ig.baked=!0;

ig.module("game.entities.screen-drag").requires("impact.entity").defines(function(){
EntityScreenDrag=ig.Entity.extend({
size:{
x:960,y:540
},ignorePause:!0,zIndex:290,animAlpha:0.8,gravityFactor:0,collides:ig.Entity.COLLIDES.NEVER,type:ig.Entity.TYPE.A,init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent();
this.pos.x=0+ig.game.screen.x;
this.pos.y=0+ig.game.screen.y
},clicked:function(){
"inspect"==ig.game.gameState&&(this.clickCheck=!0,ig.game.dragClick())
},released:function(){
this.clickCheck&&
(this.clickCheck=!1,this.redirect())
},releasedOutside:function(){
this.clickCheck&&(this.clickCheck=!1,this.redirect())
},redirect:function(){
ig.game.dragRelease()
}
})
});
ig.baked=!0;
ig.module("game.io.multitouch").defines(function(){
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

ig.module("game.entities.touch-area-right").requires("impact.entity","game.io.multitouch").defines(function(){
EntityTouchAreaRight=ig.Entity.extend({
size:{
x:200,y:91
},gravityFactor:0,zIndex:1050,state:!1,init:function(b,c,d){
this.parent(b,c,d);
this.multitouch=new Multitouch
},update:function(){
this.pos.x=720+ig.game.screen.x;
this.pos.y=440+ig.game.screen.y;
ppx=720;
ppy=440;
ex2=720+this.size.x;
ey2=440+this.size.y;
if("level"==ig.game.gameState){
this.value2=null!=this.getTouchesPos()?this.getTouchesPos():null;

var b=0,c=0;
if(null!=this.value2)for(var d=0;
d<this.value2.length;
d++)this.value2[d].x>ppx&&this.value2[d].x<ex2&&(this.value2[d].y>ppy&&this.value2[d].y<ey2)&&(this.value2[d].x>ex2-90&&this.value2[d].x<ex2?(ig.game.pressingX=!0,b=1):this.value2[d].x>ppx&&this.value2[d].x<ppx+90&&!ig.game.pressingX&&(ig.game.pressingZ=!0,c=1));
b||(ig.game.pressingX&&ig.game.playerIdle(),ig.game.pressingX=!1);
c||(ig.game.pressingZ=!1);
this.parent()
}
},getTouchesPos:function(){
return this.multitouch.getTouchesPos()
},
draw:function(){
this.parent();
ig.system.context.font="10pt akrobat";
ig.system.context.fillStyle="#000000";
ig.system.context.textAlign="left "
}
})
});
ig.baked=!0;

ig.module("game.entities.touch-area-left").requires("impact.entity","game.io.multitouch").defines(function(){
EntityTouchAreaLeft=ig.Entity.extend({
size:{
x:180,y:85
},gravityFactor:0,zIndex:1050,state:!1,init:function(b,c,d){
this.parent(b,c,d);
this.multitouch=new Multitouch
},update:function(){
this.pos.x=30+ig.game.screen.x;
this.pos.y=445+ig.game.screen.y;
ppx=30;
ppy=445;
ex2=30+this.size.x;
ey2=445+this.size.y;
if("level"==ig.game.gameState){
this.value2=null!=this.getTouchesPos()?this.getTouchesPos():null;

var b=0,c=0;
if(null!=this.value2)for(var d=0;
d<this.value2.length;
d++)this.value2[d].x>ppx&&this.value2[d].x<ex2&&(this.value2[d].y>ppy&&this.value2[d].y<ey2)&&(this.value2[d].x>ex2-80&&this.value2[d].x<ex2&&(ig.game.pressingRight=!0,c=1),this.value2[d].x>ppx&&this.value2[d].x<ppx+80&&(ig.game.pressingLeft=!0,b=1));
b||(ig.game.pressingLeft=!1);
c||(ig.game.pressingRight=!1);
this.parent()
}
},getTouchesPos:function(){
return this.multitouch.getTouchesPos()
},draw:function(){
this.parent();
ig.system.context.font=
"10pt akrobat";
ig.system.context.fillStyle="#000000";
ig.system.context.textAlign="left "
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

ig.module("game.entities.landmarker").requires("impact.entity","impact.image").defines(function(){
EntityLandmarker=ig.Entity.extend({
size:{
x:32,y:32
},gravityFactor:0,zIndex:1,clicking:!1,landpoints:[],segments:[],segmentSize:100,segmentWidth:4,name:"game",drawLandPoints:[],init:function(b,c,d){
this.parent(b,c,d);
!ig.global.wm&&!0==ig.game.makeLand&&(this.landpoints=ig.game.landpoints,this.createPointsAlongCurve(),this.createLand())
},testing:function(){
this.landpoints=ig.game.landpoints;
this.createPointsAlongCurve();

this.createLand()
},createPointsAlongCurve:function(){
for(var b=0;
b<this.landpoints.length;
b++){
this.segments[b]=[];
for(var c=0;
c<this.landpoints[b].length;
c++){
var d=this.landpoints[b][c];
if(d.p2){
for(var e=this.cubicBezierLength(d.p0,d.p1,d.p2,d.p3),f=Math.floor(e/this.segmentSize),j=0;
j<f;
j++)this.segments[b].push(this.cubicBezier(this.segmentSize*j/e,d.p0,d.p1,d.p2,d.p3));
c==this.landpoints[b].length-1&&this.segments[b].push(this.cubicBezier(1,d.p0,d.p1,d.p2,d.p3))
}else(d=this.landpoints[b][c-
1])&&d.p2&&this.segments[b].push(this.cubicBezier(1,d.p0,d.p1,d.p2,d.p3))
}
}
},expandDot:function(b,c,d){
return[{
x:b.x+Math.cos(c+0.5*Math.PI)*d,y:b.y+Math.sin(c+0.5*Math.PI)*d
},{
x:b.x+Math.cos(c-0.5*Math.PI)*d,y:b.y+Math.sin(c-0.5*Math.PI)*d
}]
},createLand:function(){
for(var b=0;
b<this.segments.length;
b++){
this.drawLandPoints[b]=[];
for(var c=0;
c<this.segments[b].length;
c++)if(c<this.segments[b].length-1){
var d=this.segments[b][c],e=this.segments[b][c+1],f=[],j=this.getAngle(d,e),n=d.x+0.5*(e.x-d.x),
m=d.y+0.5*(e.y-d.y),d=this.expandDot(d,j,this.segmentWidth),e=this.expandDot(e,j,this.segmentWidth),f=f.concat(d,e),f=this.arrangeClockwise(f);
this.drawLandPoints.push(f.slice());
for(e=0;
e<f.length;
e++)f[e].x=(f[e].x-n)*Box2D.SCALE,f[e].y=(f[e].y-m)*Box2D.SCALE;
e=new Box2D.Dynamics.b2BodyDef;
e.position.Set(n*Box2D.SCALE,m*Box2D.SCALE);
n=ig.world.CreateBody(e);
m=new Box2D.Collision.Shapes.b2PolygonShape;
m.SetAsArray(f,f.length);
n.CreateFixture2(m)
}
}
},update:function(){
this.parent()
},quadraticBezier:function(b,
c,d,e){
var f={

};
f.x=Math.pow(1-b,2)*c.x+2*(1-b)*b*d.x+Math.pow(b,2)*e.x;
f.y=Math.pow(1-b,2)*c.y+2*(1-b)*b*d.y+Math.pow(b,2)*e.y;
return f
},cubicBezierLength:function(b,c,d,e){
for(var f=0,j={
x:0,y:0
},n=0,m=0,g=0;
40>g;
g++)t=g/39,j=this.cubicBezier(t,b,c,d,e),0<g&&(n=j.x-n,m=j.y-m,f+=Math.sqrt(n*n+m*m)),n=j.x,m=j.y;
return f
},cubicBezier:function(b,c,d,e,f){
var j={

};
j.x=Math.pow(1-b,3)*c.x+3*Math.pow(1-b,2)*b*d.x+3*(1-b)*Math.pow(b,2)*e.x+Math.pow(b,3)*f.x;
j.y=Math.pow(1-b,3)*c.y+3*Math.pow(1-b,2)*b*d.y+
3*(1-b)*Math.pow(b,2)*e.y+Math.pow(b,3)*f.y;
return j
},getAngle:function(b,c){
return Math.atan2(b.y-c.y,b.x-c.x)
},normal:function(b,c){
return{
x:c.y-b.y,y:c.x-b.x
}
},arrangeClockwise:function(b){
var c=b.length,d,e=1,f=c-1,j=[],n,m;
b.sort(this.pointXsort);
j[0]=b[0];
n=b[0];
m=b[c-1];
for(i=1;
i<c-1;
i++)d=this.det(n.x,n.y,m.x,m.y,b[i].x,b[i].y),0>d?j[e++]=b[i]:j[f--]=b[i];
j[e]=b[c-1];
return j
},pointXsort:function(b,c){
return b.x>c.x?1:b.x<c.x?-1:0
},det:function(b,c,d,e,f,j){
return b*e+d*j+f*c-c*d-e*f-j*b
},
draw:function(){
this.parent();
if(!0==ig.game.makeLand){
var b=ig.system.context;
b.fillStyle="hotpink";
b.lineWidth=2*this.segmentWidth;
for(var c=0;
c<ig.game.landpoints.length;
c++){
b.beginPath();
for(var d=0;
d<ig.game.landpoints[c].length;
d++){
var e=ig.game.landpoints[c][d];
0==d&&b.moveTo(e.p0.x-ig.game.screen.x,e.p0.y-ig.game.screen.y);
e.p2&&b.bezierCurveTo(e.p1.x-ig.game.screen.x,e.p1.y-ig.game.screen.y,e.p2.x-ig.game.screen.x,e.p2.y-ig.game.screen.y,e.p3.x-ig.game.screen.x,e.p3.y-ig.game.screen.y)
}b.lineWidth=
2*this.segmentWidth;
b.strokeStyle="#4f3645";
b.stroke()
}
}
}
})
});
ig.baked=!0;

ig.module("game.entities.goal").requires("impact.entity").defines(function(){
EntityGoal=ig.Entity.extend({
size:{
x:20,y:80
},offset:{
x:40,y:10
},gravityFactor:0,checkAgainst:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/sprites/goal.png",100,100),zIndex:10,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
},update:function(){
this.parent();
this.winTimer&&0.25<this.winTimer.delta()&&(ig.game.displayWin(),this.winTimer=null)
},check:function(b){
"bikerBody"==b.name&&"win"!=
ig.game.gameState&&(ig.game.levelComplete(),this.winTimer=new ig.Timer)
}
})
});
ig.baked=!0;

ig.module("game.entities.game-control").requires("impact.entity","game.entities.landmarker","game.entities.goal").defines(function(){
EntityGameControl=ig.Entity.extend({
bg:new ig.Image("media/graphics/sprites/bg.png"),size:{
x:32,y:32
},gravityFactor:0,zIndex:0,clicking:!1,collides:ig.Entity.COLLIDES.NEVER,type:ig.Entity.TYPE.A,startPos:{
x:0,y:0,viewX:0,viewY:0
},endPos:{
x:0,y:0,viewX:0,viewY:0
},t:0,name:"game",init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.size.x=6E3,this.size.y=1500,this.pointer=
ig.game.spawnEntity(EntityPointer,800,800,{
main:this
}),this.land=ig.game.spawnEntity(EntityLandmarker,800,800,{
main:this
}),this.goal=ig.game.spawnEntity(EntityGoal,500,500,{
main:this
}),this.tweenF("t"),ig.game.landpoints[ig.game.landpoints.length-1][0]&&(this.goal.pos.x=ig.game.landpoints[ig.game.landpoints.length-1][0].p0.x-50,this.goal.pos.y=ig.game.landpoints[ig.game.landpoints.length-1][0].p0.y-50))
},update:function(){
if("pause"!=ig.game.gameState&&(this.parent(),"level"==ig.game.gameState)){
if(ig.input.state("x")||
ig.game.pressingX)ig.game.levelStart||ig.game.levelStarting(),this.car.moveCar();
if((ig.input.state("z")||ig.game.pressingZ)&&!ig.input.state("x")&&!ig.game.pressingX)ig.game.levelStart||ig.game.levelStarting(),this.car.stopCar();
if(ig.input.state("left")||ig.game.pressingLeft)ig.game.levelStart||ig.game.levelStarting(),this.car.rotateCar(-3);
if(ig.input.state("right")||ig.game.pressingRight)ig.game.levelStart||ig.game.levelStarting(),this.car.rotateCar(3);
ig.input.released("x")&&(this.car.playingIdle||
this.car.playIdle())
}
},clicked:function(){

},clicking:function(){

},released:function(){

},tweener:function(b,c,d,e,f){
var j={

};
j[b]=c;
null==f&&(f=0);
null==e&&(e="none");
this.tween("this"==b?c:j,d,{
delay:f,targ:b,seq:e,onComplete:function(){
null!=e&&this.tweenF(e,b)
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
},tweenF:function(b){
switch(b){
case "t":this.t=0,this.tweener("this",{
t:1
},10,"t")
}
},quadraticBezier:function(b,c,d,e){
var f={

};
f.x=Math.pow(1-b,2)*c.x+2*(1-b)*b*d.x+Math.pow(b,
2)*e.x;
f.y=Math.pow(1-b,2)*c.y+2*(1-b)*b*d.y+Math.pow(b,2)*e.y;
return f
},cubicBezierLength:function(b,c,d,e,f){
for(var j=0,n=0,m=0,g=0;
40>g;
g++)b=g/39,b=this.cubicBezier(b,c,d,e,f),0<g&&(n=b.x-n,m=b.y-m,j+=Math.sqrt(n*n+m*m)),n=b.x,m=b.y;
return j
},cubicBezier:function(b,c,d,e,f){
var j={

};
j.x=Math.pow(1-b,3)*c.x+3*Math.pow(1-b,2)*b*d.x+3*(1-b)*Math.pow(b,2)*e.x+Math.pow(b,3)*f.x;
j.y=Math.pow(1-b,3)*c.y+3*Math.pow(1-b,2)*b*d.y+3*(1-b)*Math.pow(b,2)*e.y+Math.pow(b,3)*f.y;
return j
},getAngle:function(b,
c){
return Math.atan2(b.y-c.y,b.x-c.x)
},normal:function(b,c){
return{
x:c.y-b.y,y:c.x-b.x
}
},draw:function(){
this.bg.draw(-ig.game.screen.x,-ig.game.screen.y);
this.bg.draw(-ig.game.screen.x+1530,-ig.game.screen.y);
this.bg.draw(-ig.game.screen.x+3060,-ig.game.screen.y);
this.bg.draw(-ig.game.screen.x+4590,-ig.game.screen.y);
this.bg.draw(-ig.game.screen.x+6120,-ig.game.screen.y);
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.levels.game").requires("impact.image","game.entities.game-control","game.entities.car-body").defines(function(){
LevelGame={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityCarBody",x:0,y:0
}],layer:[{
name:"collision",width:300,height:75,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:20,foreground:!1,data:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,
1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,
1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]
}]
}
});
ig.baked=!0;

ig.module("game.entities.menu-bg").requires("impact.entity").defines(function(){
EntityMenuBg=ig.Entity.extend({
bg:new ig.Image("media/graphics/sprites/menu.png"),zIndex:0,init:function(b,c,d){
this.parent(b,c,d)
},draw:function(){
this.bg.draw(0,0)
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-play").requires("game.entities.buttons.button").defines(function(){
EntityButtonPlay=EntityButton.extend({
size:{
x:180,y:68
},animSheet:new ig.AnimationSheet("media/graphics/sprites/buttons/button-medium.png",180,68),ignorePause:!0,zIndex:300,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.addAnim("hover",1,[1])
},update:function(){
this.parent()
},redirect:function(){
this.parent();
ig.log("clicked play");
ig.game.playClick()
},draw:function(){
this.parent();

if(!ig.global.wm){
var b=ig.system.context;
b.textAlign="center";
b.textBaseline="middle";
b.fillStyle="brown";
b.font=this.currentAnim==this.anims.idle?"32px akrobat":"34px akrobat";
b.fillText(_STRINGS.Game.Play,this.pos.x+90,this.pos.y+30)
}
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-shop").requires("game.entities.buttons.button").defines(function(){
EntityButtonShop=EntityButton.extend({
size:{
x:180,y:68
},animSheet:new ig.AnimationSheet("media/graphics/sprites/buttons/button-medium.png",180,68),ignorePause:!0,zIndex:350,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.addAnim("hover",1,[1])
},update:function(){
this.parent()
},redirect:function(){
this.parent();
"bikershop"!=ig.game.gameState&&ig.game.shopClick()
},draw:function(){
this.parent();

if(!ig.global.wm){
var b=ig.system.context;
b.textAlign="center";
b.textBaseline="middle";
b.fillStyle="brown";
b.font=this.currentAnim==this.anims.idle?"32px akrobat":"34px akrobat";
b.fillText(_STRINGS.Game.BikerShop,this.pos.x+90,this.pos.y+30)
}
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-settings").requires("game.entities.buttons.button").defines(function(){
EntityButtonSettings=EntityButton.extend({
size:{
x:54,y:59
},animSheet:new ig.AnimationSheet("media/graphics/sprites/buttons/button-settings.png",54,59),ignorePause:!0,zIndex:350,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.addAnim("hover",1,[1])
},update:function(){
this.parent()
},redirect:function(){
this.parent();
"settings"!=ig.game.gameState&&ig.game.settingsClick()
},
draw:function(){
this.parent()
},tweenOut:function(b,c){
-1==b&&(b=this.pos.x);
ig.global.wm||this.tween({
pos:{
x:b,y:c
}
},0.5,{
onComplete:function(){
this.kill()
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut,delay:0
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-unlock").requires("game.entities.buttons.button").defines(function(){
EntityButtonUnlock=EntityButton.extend({
size:{
x:209,y:68
},animSheet:new ig.AnimationSheet("media/graphics/sprites/buttons/button-large.png",209,68),ignorePause:!0,zIndex:600,clickable:!0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.addAnim("hover",1,[1])
},update:function(){
this.parent();
this.clickable||(this.currentAnim=this.anims.idle)
},redirect:function(){
this.parent();

ig.game.unlockClick()
},over:function(){
this.anims.hover&&this.clickable&&(this.currentAnim=this.anims.hover)
},clicked:function(){
this.clickable&&(this.anims.idle&&(this.currentAnim=this.anims.idle),this.clickCheck=!0)
},released:function(){
this.clickable&&(this.anims.hover&&(this.currentAnim=this.anims.hover),this.clickCheck&&(this.clickCheck=!1,this.redirect()))
},draw:function(){
this.parent();
if(!ig.global.wm){
var b=ig.system.context;
b.textAlign="center";
b.textBaseline="middle";
b.fillStyle="brown";

b.font=this.currentAnim==this.anims.idle?"26px akrobat":"28px akrobat";
var c=ig.game.getEntitiesByType(EntityBoardShop)[0];
void 0!==c&&(1==c.unlocked[c.currentPage-1]?c.selected==c.currentPage?(this.clickable=!1,b.fillText(_STRINGS.Game.Selected,this.pos.x+105,this.pos.y+35)):(this.clickable=!0,b.fillText(_STRINGS.Game.Select,this.pos.x+105,this.pos.y+35)):c.totalStars>=c.unlockStars[c.currentPage-1]?(this.clickable=!0,b.fillText(_STRINGS.Game.Unlock,this.pos.x+105,this.pos.y+35)):(this.clickable=
!1,b.fillText(c.unlockStars[c.currentPage-1]+_STRINGS.Game.StarsToUnlock,this.pos.x+105,this.pos.y+35)))
}
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-level").requires("game.entities.buttons.button").defines(function(){
EntityButtonLevel=EntityButton.extend({
size:{
x:80,y:85
},animSheet:new ig.AnimationSheet("media/graphics/sprites/buttons/button-level.png",80,85),ignorePause:!0,zIndex:1200,num:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("zero",1,[0]);
this.addAnim("one",1,[1]);
this.addAnim("two",1,[2]);
this.addAnim("three",1,[3]);
this.addAnim("lock",1,[4])
},update:function(){
this.parent();
this.displayStar();

this.locked&&(this.currentAnim=this.anims.lock)
},displayStar:function(){
if(void 0!==ig.game.starArr[this.num-1]){
switch(ig.game.starArr[this.num-1]){
case 0:this.currentAnim=this.anims.zero;
break;
case 1:this.currentAnim=this.anims.one;
break;
case 2:this.currentAnim=this.anims.two;
break;
case 3:this.currentAnim=this.anims.three;
break;
default:this.currentAnim=this.anims.lock
}1!=this.num&&0===ig.game.starArr[this.num-2]?(this.locked=!0,this.currentAnim=this.anims.lock):this.locked=!1
}
},redirect:function(){
this.parent();

ig.game.levelClick(this.num)
},clicked:function(){
this.locked||(this.anims.idle&&(this.currentAnim=this.anims.idle),this.clickCheck=!0)
},draw:function(){
this.parent();
if(!ig.global.wm&&!this.locked){
var b=ig.system.context;
b.textAlign="center";
b.textBaseline="middle";
b.fillStyle="brown";
b.font="30px akrobat";
b.fillText(this.num,this.pos.x+40,this.pos.y+55)
}
},tweenIn:function(b,c){
ig.global.wm||this.tween({
pos:{
x:b,y:c
}
},0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut,
delay:0
}).start()
},tweenOut:function(b,c){
ig.global.wm||this.tween({
pos:{
x:b,y:c
}
},0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut,delay:0
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-level-select").requires("game.entities.buttons.button").defines(function(){
EntityButtonLevelSelect=EntityButton.extend({
size:{
x:30,y:160
},ignorePause:!0,init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent()
},redirect:function(){
this.parent();
ig.log(this.direction);
ig.game.lsClick(this.direction)
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-shop-select").requires("game.entities.buttons.button").defines(function(){
EntityButtonShopSelect=EntityButton.extend({
size:{
x:30,y:190
},ignorePause:!0,init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent()
},redirect:function(){
this.parent();
ig.log(this.direction);
ig.game.ssClick(this.direction)
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.levels.menu").requires("impact.image","game.entities.menu-bg","game.entities.buttons.button-play","game.entities.buttons.button-more-games","game.entities.buttons.button-shop","game.entities.buttons.button-settings","game.entities.buttons.button-unlock","game.entities.pointer-selector","game.entities.board-level","game.entities.board-shop","game.entities.buttons.button-level","game.entities.buttons.button-level-select","game.entities.buttons.button-shop-select").defines(function(){
LevelMenu=
{
entities:[{
type:"EntityMenuBg",x:0,y:0
},{
type:"EntityButtonPlay",x:376,y:364
},{
type:"EntityButtonMoreGames",x:692,y:444
},{
type:"EntityButtonShop",x:76,y:444
},{
type:"EntityButtonSettings",x:876,y:30
},{
type:"EntityButtonUnlock",x:396,y:1360
},{
type:"EntityPointerSelector",x:56,y:56
},{
type:"EntityBoardLevel",x:200,y:608
},{
type:"EntityBoardShop",x:230,y:991
},{
type:"EntityButtonLevel",x:344,y:796,settings:{
num:7
}
},{
type:"EntityButtonLevel",x:344,y:688,settings:{
num:2
}
},{
type:"EntityButtonLevel",x:440,
y:688,settings:{
num:3
}
},{
type:"EntityButtonLevel",x:440,y:796,settings:{
num:8
}
},{
type:"EntityButtonLevel",x:536,y:688,settings:{
num:4
}
},{
type:"EntityButtonLevel",x:632,y:688,settings:{
num:5
}
},{
type:"EntityButtonLevel",x:248,y:688,settings:{
num:1
}
},{
type:"EntityButtonLevel",x:536,y:796,settings:{
num:9
}
},{
type:"EntityButtonLevel",x:248,y:796,settings:{
num:6
}
},{
type:"EntityButtonLevel",x:632,y:796,settings:{
num:10
}
},{
type:"EntityButtonLevelSelect",x:204,y:682,settings:{
direction:"left"
}
},{
type:"EntityButtonLevelSelect",
x:728,y:682,settings:{
direction:"right"
}
},{
type:"EntityButtonShopSelect",x:704,y:1060,settings:{
direction:"right"
}
},{
type:"EntityButtonShopSelect",x:232,y:1060,settings:{
direction:"left"
}
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.buttons.button-land-editor").requires("impact.entity","plugins.data.vector","game.entities.buttons.button").defines(function(){
EntityButtonLandEditor=EntityButton.extend({
collides:ig.Entity.COLLIDES.NEVER,type:ig.Entity.TYPE.A,size:new Vector2(48,48),fillColor:null,zIndex:95E3,oriPos:{
x:0,y:0
},init:function(b,c,d){
this.parent(b,c,d);
!ig.global.wm&&!isNaN(d.zIndex)&&(this.zIndex=d.zIndex);
this.oriPos.x=this.pos.x;
this.oriPos.y=this.pos.y
},clicked:function(){
throw"no implementation on clicked()";


},clicking:function(){
throw"no implementation on clicking()";

},released:function(){
throw"no implementation on released()";

},update:function(){
this.parent();
this.pos.x=this.oriPos.x+ig.game.screen.x;
this.pos.y=this.oriPos.y+ig.game.screen.y
},draw:function(){
this.parent();
var b=ig.system.context;
b.strokeStyle="white";
b.fillStyle="white";
b.fillRect(this.pos.x-ig.game.screen.x,this.pos.y-ig.game.screen.y,this.size.x,this.size.y)
}
});
EntityButtonLandReload=EntityButtonLandEditor.extend({
gravityFactor:0,
size:new Vector2(30,30),clicked:function(){
ig.game.makeLand=!0;
ig.game.director.jumpTo(LevelGame);
ig.game.gameState="level"
},clicking:function(){

},released:function(){

},draw:function(){
this.parent();
var b=ig.system.context;
b.font="bold 10px Arial";
b.textAlign="right";
b.fillStyle="hotpink";
b.fillText("play",this.pos.x+this.size.x-ig.game.screen.x,this.pos.y+this.size.y+13-ig.game.screen.y)
}
});
EntityButtonNextPoint=EntityButtonLandEditor.extend({
gravityFactor:0,size:new Vector2(30,30),clicked:function(){
this.main.addLayer()
},
clicking:function(){

},released:function(){

},draw:function(){
this.parent();
var b=ig.system.context;
b.font="bold 10px Arial";
b.textAlign="right";
b.fillStyle="hotpink";
b.fillText("new line",this.pos.x+this.size.x-ig.game.screen.x,this.pos.y+this.size.y+13-ig.game.screen.y)
}
});
EntityIncrement=EntityButtonLandEditor.extend({
gravityFactor:0,size:new Vector2(30,30),clicked:function(){
ig.game.filename++;
this.main.saveButton.modifyFile()
},clicking:function(){

},released:function(){

},draw:function(){
this.parent();

var b=ig.system.context;
b.font="bold 10px Arial";
b.textAlign="right";
b.fillStyle="hotpink";
b.fillText("level+",this.pos.x+this.size.x-ig.game.screen.x,this.pos.y+this.size.y+13-ig.game.screen.y);
b.textAlign="center";
b.fillStyle="black";
b.fillText(ig.game.filename,this.pos.x+0.5*this.size.x-ig.game.screen.x,this.pos.y+0.5*this.size.y-ig.game.screen.y)
}
});
EntityLog=EntityButtonLandEditor.extend({
gravityFactor:0,size:new Vector2(30,30),clicked:function(){
console.log(JSON.stringify(ig.game.landpoints)+
",")
},processPoints:function(){
for(var b=0;
b<ig.game.landpoints.length;
b++)ig.game.landpoints[b][0].p0&&ig.game.landpoints[b][0].p1&&ig.game.landpoints[b][0].p2&&ig.game.landpoints[b][0].p3?this.comparePoints(b):console.log("point "+b+" not complete")
},comparePoints:function(b){
var c=ig.game.landpoints[b][0],d=0;
5>c.p0.y-c.p1.y&&-5<c.p0.y-c.p1.y&&d++;
5>c.p1.y-c.p2.y&&-5<c.p1.y-c.p2.y&&d++;
5>c.p2.y-c.p3.y&&-5<c.p2.y-c.p3.y&&d++;
3<=d&&(c.p1.y=c.p0.y+0,c.p2.y=c.p1.y+0,c.p3.y=c.p2.y+0,ig.game.landpoints[b][0]=
c,ig.game.landpoints[b][1].x=c.p3.x,ig.game.landpoints[b][1].y=c.p3.y)
},clicking:function(){

},released:function(){

},draw:function(){
this.parent();
var b=ig.system.context;
b.font="bold 10px Arial";
b.textAlign="right";
b.fillStyle="hotpink";
b.fillText("log",this.pos.x+this.size.x-ig.game.screen.x,this.pos.y+this.size.y+13-ig.game.screen.y);
b.fillText("Save yet? >>",this.pos.x-0.2*this.size.x-ig.game.screen.x,this.pos.y+0.6*this.size.y-ig.game.screen.y)
}
});
EntityMoveUp=EntityButtonLandEditor.extend({
gravityFactor:0,
size:new Vector2(10,10),clicked:function(){

},clicking:function(){
this.main.moveUp()
},released:function(){

},draw:function(){
this.parent();
var b=ig.system.context;
b.font="bold 10px Arial";
b.textAlign="center";
b.fillStyle="hotpink";
b.fillText("^",this.pos.x+0.5*this.size.x-ig.game.screen.x,this.pos.y+0.75*this.size.y-ig.game.screen.y)
}
});
EntityMoveDown=EntityButtonLandEditor.extend({
gravityFactor:0,size:new Vector2(10,10),clicked:function(){

},clicking:function(){
this.main.moveDown()
},released:function(){

},
draw:function(){
this.parent();
var b=ig.system.context;
b.font="bold 10px Arial";
b.textAlign="center";
b.fillStyle="hotpink";
b.fillText("v",this.pos.x+0.5*this.size.x-ig.game.screen.x,this.pos.y+0.75*this.size.y-ig.game.screen.y)
}
});
EntityMoveLeft=EntityButtonLandEditor.extend({
gravityFactor:0,size:new Vector2(10,10),clicked:function(){

},clicking:function(){
this.main.moveLeft()
},released:function(){

},draw:function(){
this.parent();
var b=ig.system.context;
b.font="bold 10px Arial";
b.textAlign="center";

b.fillStyle="hotpink";
b.fillText("<",this.pos.x+0.5*this.size.x-ig.game.screen.x,this.pos.y+0.75*this.size.y-ig.game.screen.y)
}
});
EntityMoveRight=EntityButtonLandEditor.extend({
gravityFactor:0,size:new Vector2(10,10),clicked:function(){

},clicking:function(){
this.main.moveRight()
},released:function(){

},draw:function(){
this.parent();
var b=ig.system.context;
b.font="bold 10px Arial";
b.textAlign="center";
b.fillStyle="hotpink";
b.fillText(">",this.pos.x+0.5*this.size.x-ig.game.screen.x,this.pos.y+0.75*this.size.y-
ig.game.screen.y)
}
});
EntitySpeedUp=EntityButtonLandEditor.extend({
gravityFactor:0,size:new Vector2(10,10),clicked:function(){

},clicking:function(){
this.main.moveSpeed++
},released:function(){

},draw:function(){
this.parent();
var b=ig.system.context;
b.font="bold 10px Arial";
b.textAlign="center";
b.fillStyle="hotpink";
b.fillText("+",this.pos.x+0.5*this.size.x-ig.game.screen.x,this.pos.y+0.75*this.size.y-ig.game.screen.y);
b.fillText(this.main.moveSpeed,this.pos.x+2*this.size.x-ig.game.screen.x,this.pos.y+
1.6*this.size.y-ig.game.screen.y)
}
});
EntitySpeedDown=EntityButtonLandEditor.extend({
gravityFactor:0,size:new Vector2(10,10),clicked:function(){

},clicking:function(){
0<this.main.moveSpeed&&this.main.moveSpeed--
},released:function(){

},draw:function(){
this.parent();
var b=ig.system.context;
b.font="bold 10px Arial";
b.textAlign="center";
b.fillStyle="hotpink";
b.fillText("-",this.pos.x+0.5*this.size.x-ig.game.screen.x,this.pos.y+0.75*this.size.y-ig.game.screen.y)
}
});
EntityButtonToggleLand=EntityButtonLandEditor.extend({
gravityFactor:0,
size:new Vector2(30,30),clicked:function(){
ig.game.makeLand=!1;
ig.game.director.jumpTo(LevelLandEditor)
},clicking:function(){

},released:function(){

},draw:function(){
this.parent();
var b=ig.system.context;
b.font="bold 10px Arial";
b.textAlign="right";
b.fillStyle="hotpink";
b.fillText("hideLand",this.pos.x+this.size.x-ig.game.screen.x,this.pos.y+this.size.y+13-ig.game.screen.y)
}
});
EntityButtonLoad=EntityButtonLandEditor.extend({
gravityFactor:0,size:new Vector2(30,30),clicked:function(){
this.processPoints()
},
clicking:function(){

},released:function(){

},draw:function(){
this.parent();
var b=ig.system.context;
b.font="bold 10px Arial";
b.textAlign="right";
b.fillStyle="hotpink";
b.fillText("Process",this.pos.x+this.size.x-ig.game.screen.x,this.pos.y+this.size.y+13-ig.game.screen.y)
},processPoints:function(){
for(var b=0;
b<ig.game.landpoints.length;
b++)ig.game.landpoints[b][0]&&ig.game.landpoints[b][0].p0&&ig.game.landpoints[b][0].p1&&ig.game.landpoints[b][0].p2&&ig.game.landpoints[b][0].p3?this.comparePoints(b):
console.log("point "+b+" not complete")
},comparePoints:function(b){
var c=ig.game.landpoints[b][0],d=0;
5>c.p0.y-c.p1.y&&-5<c.p0.y-c.p1.y&&d++;
5>c.p1.y-c.p2.y&&-5<c.p1.y-c.p2.y&&d++;
5>c.p2.y-c.p3.y&&-5<c.p2.y-c.p3.y&&d++;
3<=d&&(c.p1.y=c.p0.y+0,c.p2.y=c.p1.y+0,c.p3.y=c.p2.y+0,ig.game.landpoints[b][0]=c,ig.game.landpoints[b][1].x=c.p3.x,ig.game.landpoints[b][1].y=c.p3.y)
}
});
EntityButtonEdit=EntityButtonLandEditor.extend({
gravityFactor:0,size:new Vector2(30,30),clicked:function(){
ig.game.director.jumpTo(LevelLandEditor)
},
clicking:function(){

},released:function(){

},draw:function(){
this.parent();
var b=ig.system.context;
b.font="bold 10px Arial";
b.textAlign="right";
b.fillStyle="hotpink";
b.fillText("edit land",this.pos.x+this.size.x-ig.game.screen.x,this.pos.y+this.size.y+13-ig.game.screen.y)
}
});
EntitySaveButton=EntityButtonLandEditor.extend({
gravityFactor:0,size:new Vector2(30,30),div_layer_name:"save",init:function(b,c,d){
this.download=ig.game.filename;
this.parent(b,c,d);
this.clickableLayer=new ClickableDivLayer(this)
},
modifyFile:function(){
this.newLink=ig.domHandler.getElementById("#newLink");
var b=JSON.stringify(ig.game.landpoints),b="data:application/csv;
charset=utf-8,"+encodeURIComponent(b);
ig.domHandler.attr(this.newLink,"href",b);
ig.domHandler.attr(this.newLink,"download","level"+ig.game.level+".js")
},clicked:function(){

},clicking:function(){

},released:function(){

},draw:function(){
this.parent();
var b=ig.system.context;
b.font="bold 10px Arial";
b.textAlign="right";
b.fillStyle="hotpink";
b.fillText("download",
this.pos.x+this.size.x-ig.game.screen.x,this.pos.y+this.size.y+13-ig.game.screen.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.land-editor-points").requires("impact.entity","plugins.data.vector","game.entities.buttons.button").defines(function(){
EntityLandEditorPoints=EntityButton.extend({
collides:ig.Entity.COLLIDES.NEVER,type:ig.Entity.TYPE.A,size:new Vector2(10,10),fillColor:null,zIndex:85E3,arrIndex:null,pointIndex:null,layerIndex:null,gravityFactor:0,hold:{
x:0,y:0
},holding:!1,currentPoint:null,init:function(b,c,d){
this.parent(b,c,d);
this.pos.x-=0.5*this.size.x;
this.pos.y-=0.5*this.size.y;
this.pointer=
ig.game.getEntitiesByType(EntityPointer)[0]
},erasePoint:function(){
if(this.arrIndex==ig.game.landpoints[this.layerIndex].length-2){
console.log(this.arrIndex,ig.game.landpoints[this.layerIndex].length-2);
var b=ig.game.landpoints[this.layerIndex][ig.game.landpoints[this.layerIndex].length-2];
b.p1&&delete b.p1;
b.p2&&delete b.p2;
b.p3&&delete b.p3;
ig.game.landpoints[this.layerIndex].pop();
ig.game.director.jumpTo(LevelLandEditor)
}else 1==ig.game.landpoints[this.layerIndex].length&&0==this.arrIndex&&(ig.game.landpoints[this.layerIndex].pop(),
ig.game.director.jumpTo(LevelLandEditor))
},clicked:function(){
!1==this.holding&&(this.lastClickTime=ig.system.clock.delta(),this.layerIndex!=this.main.layerIndex&&this.main.setLayer(this.layerIndex),this.holding=this.main.showLine=!0,this.hold.x=this.pos.x-this.pointer.pos.x,this.hold.y=this.pos.y-this.pointer.pos.y,this.hold.oriX=this.pos.x,this.hold.oriY=this.pos.y,this.currentPoint=ig.game.landpoints[this.layerIndex][this.arrIndex]["p"+this.pointIndex],3==this.pointIndex&&(this.currentPoint2=ig.game.landpoints[this.layerIndex][this.arrIndex+
1].p0))
},clicking:function(){
!0==this.holding&&(this.pos.x==this.hold.oriX&&this.pos.y==this.hold.oriY&&1<ig.system.clock.delta()-this.lastClickTime&&this.erasePoint(),this.pos.x=this.pointer.pos.x+this.hold.x,this.pos.y=this.pointer.pos.y+this.hold.y,this.currentPoint.x=this.pos.x+0.5*this.size.x,this.currentPoint.y=this.pos.y+0.5*this.size.y,this.currentPoint2&&(this.currentPoint2.x=this.pos.x+0.5*this.size.x,this.currentPoint2.y=this.pos.y+0.5*this.size.y))
},released:function(){
!0==this.holding&&
(this.holding=!1,this.main.saveButton&&this.main.saveButton.modifyFile(),ig.game.levelList["level"+ig.game.level]=ig.game.landpoints)
},draw:function(){
var b=ig.system.context;
b.fillStyle=this.layerIndex==this.main.layerIndex?"hotpink":"white";
this.arrIndex==ig.game.landpoints[this.layerIndex].length-2?b.fillStyle="cyan":1==ig.game.landpoints[this.layerIndex].length&&0==this.arrIndex&&(b.fillStyle="cyan");
b.fillRect(this.pos.x-ig.game.screen.x,this.pos.y-ig.game.screen.y,this.size.x,this.size.y)
}
})
});

ig.baked=!0;

ig.module("game.entities.land-editor").requires("impact.entity","game.entities.landmarker","game.entities.buttons.button-land-editor","game.entities.land-editor-points").defines(function(){
EntityLandEditor=ig.Entity.extend({
size:{
x:32,y:32
},gravityFactor:0,collides:ig.Entity.COLLIDES.NEVER,type:ig.Entity.TYPE.A,zIndex:1,clicking:!1,startPos:{
x:0,y:0,viewX:0,viewY:0
},endPos:{
x:0,y:0,viewX:0,viewY:0
},t:0,moveSpeed:20,instructions:"To start from empty level, change ig.game.level to a number that's never been use before and click load;
To save changes made, click on log, copy the console log and paste at curve-level.js;
To load specific level, change ig.game.level to your level number, and press load;
Press space and drag to move screen arond;
Click and hold on cyan point to delete;
pink line is the active line to add new point on".split(";
"),layerIndex:0,
arrIndex:0,pointIndex:0,hold:{
x:0,y:0
},holding:!1,eraseMode:!0,currentPoint:null,name:"game",showLine:!1,init:function(b,c,d){
ig.game.makeLand=!1;
this.parent(b,c,d);
ig.global.wm||(this.size.x=6E3,this.size.y=1500,ig.game.screen.x=ig.game.screenRec.x,ig.game.screen.y=ig.game.screenRec.y,this.pointer=ig.game.spawnEntity(EntityPointer,800,800,{
main:this
}),this.land=ig.game.spawnEntity(EntityLandmarker,800,800,{
main:this
}),this.refresh=ig.game.spawnEntity(EntityButtonLandReload,ig.system.width-40,10,
{
main:this
}),this.nextPoint=ig.game.spawnEntity(EntityButtonNextPoint,ig.system.width-40,60,{
main:this
}),this.landToggle=ig.game.spawnEntity(EntityButtonToggleLand,ig.system.width-40,110,{
main:this
}),this.loadButton=ig.game.spawnEntity(EntityButtonLoad,ig.system.width-40,160,{
main:this
}),this.logButton=ig.game.spawnEntity(EntityLog,ig.system.width-40,210,{
main:this
}),this.saveButton=ig.game.spawnEntity(EntitySaveButton,ig.system.width-40,260,{
main:this
}),this.stageUp=ig.game.spawnEntity(EntityMoveUp,
599,358,{
main:this
}),this.stageDown=ig.game.spawnEntity(EntityMoveDown,600,401,{
main:this
}),this.stageLeft=ig.game.spawnEntity(EntityMoveLeft,576,380,{
main:this
}),this.stageRight=ig.game.spawnEntity(EntityMoveRight,623,380,{
main:this
}),this.tweenF("t"),!1==ig.game.makeLand&&(this.showLine=!0),this.getLastPoint(),this.createControlPoints())
},moveUp:function(){
ig.game.screen.y-=this.moveSpeed;
ig.game.screenRec.y=ig.game.screen.y
},moveDown:function(){
ig.game.screen.y+=this.moveSpeed;
ig.game.screenRec.y=
ig.game.screen.y
},moveLeft:function(){
ig.game.screen.x-=this.moveSpeed;
ig.game.screenRec.x=ig.game.screen.x
},moveRight:function(){
ig.game.screen.x+=this.moveSpeed;
ig.game.screenRec.x=ig.game.screen.x
},createControlPoints:function(){
for(var b=0;
b<ig.game.landpoints.length;
b++)for(var c=0;
c<ig.game.landpoints[b].length;
c++){
var d=ig.game.landpoints[b][c];
for(property in d){
var e=property.replace(/[^0-9]/g,"");
if(!(0!=c&&0==e)){
var f=d[property];
ig.game.spawnEntity(EntityLandEditorPoints,f.x,f.y,{
main:this,
layerIndex:b,arrIndex:c,pointIndex:e
})
}
}
}
},setLayer:function(b){
this.layerIndex=b;
this.getLayerLastPoint(this.layerIndex)
},getLastPoint:function(){
0==ig.game.landpoints.length?(this.layerIndex=0,ig.game.landpoints[this.layerIndex]=[]):this.layerIndex=ig.game.landpoints.length-1;
this.getLayerLastPoint(this.layerIndex)
},getLayerLastPoint:function(b){
this.layerIndex=b;
b=ig.game.landpoints[this.layerIndex];
0==b.length?this.pointIndex=this.arrIndex=0:(this.arrIndex=b.length-1,b[this.arrIndex-1]&&4!=Object.keys(b[this.arrIndex-
1]).length&&this.arrIndex--,this.pointIndex=Object.keys(b[this.arrIndex]).length)
},update:function(){
this.parent()
},addLayer:function(){
this.layerIndex++;
this.arrIndex=this.pointIndex=0
},clicking:function(){
if(!0==this.holding){
var b=ig.game.io.getClickPos(),c=this.hold.y-b.y;
ig.game.screen.x=this.hold.screenX+(this.hold.x-b.x);
ig.game.screen.y=this.hold.screenY+c;
ig.game.screenRec.x=ig.game.screen.x;
ig.game.screenRec.y=ig.game.screen.y
}
},clicked:function(){
if(ig.input.state("move")){
if(!1==this.holding){
this.holding=
!0;
var b=ig.game.io.getClickPos();
console.log(b);
this.hold.screenX=ig.game.screen.x;
this.hold.screenY=ig.game.screen.y;
this.hold.x=b.x;
this.hold.y=b.y
}
}else{
this.showLine=!0;
var c,b={
x:this.pointer.pos.x+0.5*this.pointer.size.x,y:this.pointer.pos.y+0.5*this.pointer.size.y
};
switch(this.pointIndex){
case 0:void 0==ig.game.landpoints[this.layerIndex]&&(ig.game.landpoints[this.layerIndex]=[]);
ig.game.landpoints[this.layerIndex].push({
p0:{
x:b.x,y:b.y
}
});
c=0;
break;
case 1:ig.game.landpoints[this.layerIndex][this.arrIndex].p3=
{
x:b.x,y:b.y
};
c=3;
ig.game.landpoints[this.layerIndex].push({
p0:{
x:b.x,y:b.y
}
});
break;
case 2:ig.game.landpoints[this.layerIndex][this.arrIndex].p1={
x:b.x,y:b.y
};
c=1;
break;
case 3:ig.game.landpoints[this.layerIndex][this.arrIndex].p2={
x:b.x,y:b.y
},c=2
}this.currentPoint=ig.game.spawnEntity(EntityLandEditorPoints,b.x,b.y,{
main:this,layerIndex:this.layerIndex,arrIndex:this.arrIndex,pointIndex:c
});
3==this.pointIndex?(this.pointIndex=(this.pointIndex+2)%4,this.arrIndex=ig.game.landpoints[this.layerIndex].length-
1):this.pointIndex=(this.pointIndex+1)%4;
this.currentPoint.clicked()
}
},released:function(){
!0==this.holding&&(this.holding=!1)
},tweener:function(b,c,d,e,f){
var j={

};
j[b]=c;
null==f&&(f=0);
null==e&&(e="none");
this.tween("this"==b?c:j,d,{
delay:f,targ:b,seq:e,onComplete:function(){
null!=e&&this.tweenF(e,b)
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
},tweenF:function(b){
switch(b){
case "t":this.t=0,this.tweener("this",{
t:1
},10,"t")
}
},quadraticBezier:function(b,c,d,e){
var f={

};
f.x=Math.pow(1-
b,2)*c.x+2*(1-b)*b*d.x+Math.pow(b,2)*e.x;
f.y=Math.pow(1-b,2)*c.y+2*(1-b)*b*d.y+Math.pow(b,2)*e.y;
return f
},cubicBezierLength:function(b,c,d,e,f){
for(var j=0,n=0,m=0,g=0;
40>g;
g++)b=g/39,b=this.cubicBezier(b,c,d,e,f),0<g&&(n=b.x-n,m=b.y-m,j+=Math.sqrt(n*n+m*m)),n=b.x,m=b.y;
return j
},cubicBezier:function(b,c,d,e,f){
var j={

};
j.x=Math.pow(1-b,3)*c.x+3*Math.pow(1-b,2)*b*d.x+3*(1-b)*Math.pow(b,2)*e.x+Math.pow(b,3)*f.x;
j.y=Math.pow(1-b,3)*c.y+3*Math.pow(1-b,2)*b*d.y+3*(1-b)*Math.pow(b,2)*e.y+Math.pow(b,3)*
f.y;
return j
},getAngle:function(b,c){
return Math.atan2(b.y-c.y,b.x-c.x)
},normal:function(b,c){
return{
x:c.y-b.y,y:c.x-b.x
}
},draw:function(){
this.parent();
if(!ig.global.wm){
var b=ig.system.context;
b.font="bold 10px Arial";
b.textAlign="left";
b.fillStyle="hotpink";
for(var c=0;
c<this.instructions.length;
c++)b.fillText(this.instructions[c],50,30+30*c);
b.lineWidth=1;
if(!0==this.showLine){
for(var d=0;
d<ig.game.landpoints.length;
d++){
b.beginPath();
for(var e=0;
e<ig.game.landpoints[d].length;
e++)c=ig.game.landpoints[d][e],
0==e&&b.moveTo(c.p0.x-ig.game.screen.x,c.p0.y-ig.game.screen.y),c.p2?b.bezierCurveTo(c.p1.x-ig.game.screen.x,c.p1.y-ig.game.screen.y,c.p2.x-ig.game.screen.x,c.p2.y-ig.game.screen.y,c.p3.x-ig.game.screen.x,c.p3.y-ig.game.screen.y):c.p1?b.quadraticCurveTo(c.p1.x-ig.game.screen.x,c.p1.y-ig.game.screen.y,c.p3.x-ig.game.screen.x,c.p3.y-ig.game.screen.y):c.p3&&b.lineTo(c.p3.x-ig.game.screen.x,c.p3.y-ig.game.screen.y);
b.strokeStyle=this.layerIndex==d?"cyan":"white";
b.stroke()
}for(d=0;
d<ig.game.landpoints.length;
d++)if(b.beginPath(),
this.layerIndex==d){
for(e=0;
e<ig.game.landpoints[d].length;
e++)c=ig.game.landpoints[d][e],0==e&&b.moveTo(c.p0.x-ig.game.screen.x,c.p0.y-ig.game.screen.y),c.p1&&b.lineTo(c.p1.x-ig.game.screen.x,c.p1.y-ig.game.screen.y),c.p2&&b.lineTo(c.p2.x-ig.game.screen.x,c.p2.y-ig.game.screen.y),c.p3&&b.lineTo(c.p3.x-ig.game.screen.x,c.p3.y-ig.game.screen.y);
b.strokeStyle=this.layerIndex==d?"hotpink":"white";
b.stroke()
}
}
}
}
})
});
ig.baked=!0;

ig.module("game.entities.ori-shape").requires("plugins.box2d.entity").defines(function(){
EntityOriShape=ig.Box2DEntity.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.B,zIndex:1E3,sc:2,size:{
x:20,y:20
},gamePaused:!1,scX:1,scY:1,box2dType:1,dynamicType:0,density:0.8,friction:0.3,restitution:0.1,mass:0.8,INERTIA:0,ANGULAR_DAMPING:0.715,im:new ig.Image("media/graphics/sprites/door.png"),name:"box",broken:!1,jointSet:!1,sleepVel:0.14,vertices:[{
x:-5,y:-10
},{
x:5,y:-10
},{
x:5,y:10
},
{
x:-5,y:10
}],name:"door",alp:1,firstShape:!0,slicePoints:[],splitPoints:[],sleepAtStart:!1,ctxIndex:0,canvasPerEntity:!0,init:function(b,c,d){
this.parent(b,c,d);
if(!ig.global.wm){
this.main=ig.game.getEntitiesByType(EntityGameControl)[0];
this.srcMaxX=Math.floor(1E3/(this.im.width+2));
this.srcMaxY=Math.floor(1E3/(this.im.height+2));
b=!1;
if(!1==this.canvasPerEntity)for(c=0;
c<ig.game.ctxVault.length;
c++)ig.game.ctxVault[c].name==this.name&&(this.ctxIndex=c,b=!0);
!1==b&&(0<ig.game.freeCtxVault.length?
this.reuseCanvas():this.createCanvas())
}
},reuseCanvas:function(){
this.ctxIndex=ig.game.freeCtxVault[ig.game.freeCtxVault.length-1];
ig.game.freeCtxVault.pop();
var b=ig.game.ctxVault[this.ctxIndex];
b.name=this.name;
for(var b=[],c=0;
c<this.srcMaxX*this.srcMaxY;
c++)b[c]="empty"
},createCanvas:function(){
var b=document.createElement("canvas"),c=b.getContext("2d"),d=[];
b.width=1E3;
b.height=1E3;
for(var e=0;
e<this.srcMaxX*this.srcMaxY;
e++)d[e]="empty";
ig.game.ctxVault.push({
ele:b,ctx:c,slot:d,name:this.name
});

this.ctxIndex=ig.game.ctxVault.length-1
},beginContact:function(b){
b&&!0!=this.broken&&"explosion"==b.name&&(this.broken=!0)
},tweenF:function(){

},update:function(){
ig.global.wm||(this.parent(),0<this.slicePoints.length&&(this.slicePoints.length=0))
},ready:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.levels.land-editor").requires("impact.image","game.entities.land-editor","game.entities.ori-shape").defines(function(){
LevelLandEditor={
entities:[{
type:"EntityLandEditor",x:0,y:0
},{
type:"EntityOriShape",x:100,y:-76
}],layer:[{
name:"collision",width:300,height:75,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:20,foreground:!1,data:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,
1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[1,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,
1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]
}]
}
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","plugins.patches.webkit-image-smoothing-patch","plugins.patches.windowfocus-onMouseDown-patch","plugins.handlers.dom-handler","plugins.handlers.size-handler","plugins.handlers.api-handler","plugins.audio.sound-handler","plugins.io.io-manager","plugins.scale","plugins.box2d.game","plugins.box2d.joncomDebug","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.director","plugins.impact-storage","plugins.curve-level","plugins.fake-storage",
"plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.buttons.button-more-games","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.entities.board-win","game.entities.board-level","game.entities.board-pause","game.entities.board-shop","game.entities.buttons.button","game.entities.buttons.button-replay","game.entities.buttons.button-pause","game.entities.buttons.button-continue",
"game.entities.buttons.button-home","game.entities.buttons.button-next","game.entities.buttons.button-control","game.entities.buttons.button-inspect","game.entities.buttons.button-touch","game.entities.buttons.button-direction","game.entities.buttons.button-confirm","game.entities.buttons.button-confirm2","game.entities.buttons.button-tutorial","game.entities.board-gameover","game.entities.board-tutorial","game.entities.circle-lane","game.entities.black-layer","game.entities.explosion","game.entities.time-control",
"game.entities.star","game.entities.screen-drag","game.entities.touch-area-right","game.entities.touch-area-left","game.levels.opening","game.levels.game","game.levels.menu","game.levels.land-editor").defines(function(){
P0PP.g5=function (){
return typeof P0PP.W5.p0==='function'?P0PP.W5.p0.apply(P0PP.W5,arguments):P0PP.W5.p0;

};
P0PP.X1=function (){
return typeof P0PP.V8.e8==='function'?P0PP.V8.e8.apply(P0PP.V8,arguments):P0PP.V8.e8;

};
n0rr.g3r="8694";
P0PP.l1=function (){
return typeof P0PP.V8.e8==='function'?P0PP.V8.e8.apply(P0PP.V8,arguments):P0PP.V8.e8;

};
P0PP.F7="1.8";
P0PP.r2="5";
P0PP.b5=function (){
return typeof P0PP.W5.L5==='function'?P0PP.W5.L5.apply(P0PP.W5,arguments):P0PP.W5.L5;

};
P0PP.L7="527";
n0rr.o1r="\\\"),\\";
P0PP.y9=function (){
return typeof P0PP.t9.A0==='function'?P0PP.t9.A0.apply(P0PP.t9,arguments):P0PP.t9.A0;

};
n0rr.y8="music";
P0PP.j1=function (){
return typeof P0PP.V8.A0==='function'?P0PP.V8.A0.apply(P0PP.V8,arguments):P0PP.V8.A0;

};
n0rr.f0r="870";
n0rr.J1r="++)";
n0rr.l8="sound";
n0rr.s3r="={

},\\";
P0PP.N5=function (){
return typeof P0PP.W5.p5==='function'?P0PP.W5.p5.apply(P0PP.W5,arguments):P0PP.W5.p5;

};
n0rr.i3r="\\\"!=";
P0PP.n4="star";
P0PP.U5=1;
P0PP.y7="265.76";
n0rr.h8="1608";
P0PP.I7="";
n0rr.Y2="7";
P0PP.a5=function (){
return typeof P0PP.W5.A0==='function'?P0PP.W5.A0.apply(P0PP.W5,arguments):P0PP.W5.A0;

};
n0rr.O0r="left";
n0rr.m3r="8549";
P0PP.R7="\\";
n0rr.V0r="337";
n0rr.N3r="!";
n0rr.s0r="time";
n0rr.r1r=";
\\";
P0PP.j6=50;
P0PP.Q5=function (){
return typeof P0PP.W5.i0==='function'?P0PP.W5.i0.apply(P0PP.W5,arguments):P0PP.W5.i0;

};
P0PP.y2="clickSound";
n0rr.f1r="7528";
P0PP.v5=function (){
return typeof P0PP.W5.e8==='function'?P0PP.W5.e8.apply(P0PP.W5,arguments):P0PP.W5.e8;

};
n0rr.y3r="=";
n0rr.q8="level";
n0rr.z2="settings";
P0PP.F5=function (){
return typeof P0PP.W5.i0==='function'?P0PP.W5.i0.apply(P0PP.W5,arguments):P0PP.W5.i0;

};
P0PP.l7="\\\").\\";
function n0rr(){

}n0rr.k0r="gameover";
P0PP.p2="200";
n0rr.a3r="5961";
P0PP.m7="-\\";
P0PP.I1=function (){
return typeof P0PP.V8.i0==='function'?P0PP.V8.i0.apply(P0PP.V8,arguments):P0PP.V8.i0;

};
P0PP.F0=function(){
var a0=function(k0,U0){
var X0=U0&0xffff;
var T0=U0-X0;
return(T0*k0|0)+(X0*k0|0)|0;

},d0=function(z0,S0,y0){
var q0=0xcc9e2d51,j0=0x1b873593;
var r0=y0;
var Y0=S0&~0x3;
for(var I0=0;
I0<Y0;
I0+=4){
var f0=z0.charCodeAt(I0)&0xff|(z0.charCodeAt(I0+1)&0xff)<<8|(z0.charCodeAt(I0+2)&0xff)<<16|(z0.charCodeAt(I0+3)&0xff)<<24;
f0=a0(f0,q0);
f0=(f0&0x1ffff)<<15|f0>>>17;
f0=a0(f0,j0);
r0^=f0;
r0=(r0&0x7ffff)<<13|r0>>>19;
r0=r0*5+0xe6546b64|0;

}f0=0;
switch(S0%4){
case 3:f0=(z0.charCodeAt(Y0+2)&0xff)<<16;
case 2:f0|=(z0.charCodeAt(Y0+1)&0xff)<<8;
case 1:f0|=z0.charCodeAt(Y0)&0xff;
f0=a0(f0,q0);
f0=(f0&0x1ffff)<<15|f0>>>17;
f0=a0(f0,j0);
r0^=f0;

}r0^=S0;
r0^=r0>>>16;
r0=a0(r0,0x85ebca6b);
r0^=r0>>>13;
r0=a0(r0,0xc2b2ae35);
r0^=r0>>>16;
return r0;

};
return{
p0:d0
};

}();
n0rr.W3r="517.76";
n0rr.u2="800";
n0rr.Q3r="2310";
n0rr.c1r=")
}();
";
n0rr.n1r="(){

}),\\";
P0PP.t5=function (){
return typeof P0PP.W5.A0==='function'?P0PP.W5.A0.apply(P0PP.W5,arguments):P0PP.W5.A0;

};
P0PP.a7=null;
P0PP.i5=3;
P0PP.d6=7;
n0rr.Z0r="260";
P0PP.V7=".\\";
P0PP.a9=function (){
return typeof P0PP.t9.p0==='function'?P0PP.t9.p0.apply(P0PP.t9,arguments):P0PP.t9.p0;

};
P0PP.W5=function(H5){
return{
L5:function(){
var B5,m5=arguments;
switch(H5){
case 4:B5=m5[1]+m5[0];
break;
case 0:B5=m5[1]-m5[0];
break;
case 5:B5=m5[1]-m5[0]*m5[2];
break;
case 2:B5=m5[1]|m5[0];
break;
case 1:B5=m5[0]*m5[1];
break;
case 3:B5=((m5[1]+m5[4])/m5[0]-m5[2])*m5[3]/m5[5];
break;
case 6:B5=m5[3]*m5[0]*m5[1]-m5[2];
break;
case 7:B5=m5[1]-m5[2]+-m5[0];
break;

}return B5;

},p5:function(l5){
H5=l5;

}
};

}();
P0PP.e7="\\\")<";
P0PP.T4="3";
n0rr.d1r="(){

},";
n0rr.I8="335";
P0PP.Z2='#';
n0rr.G1r="<";
P0PP.w7="){
\\";
P0PP.R4='Enabled';
P0PP.s7="){
";
P0PP.v7=true;
P0PP.B7="...\\\");
$(\\\"#";
n0rr.b3r="@\\";
n0rr.v3r="472.84";
P0PP.b7='click';
P0PP.W7="();
";
n0rr.l3r="(){
\\";
n0rr.R0r="70";
P0PP.g2="bikershop";
P0PP.j7="\"";
P0PP.U6=800;
P0PP.K7="!=\\";
n0rr.Z1r=".$(\\\"";
P0PP.Y4="menu";
n0rr.C1r="&&(";
P0PP.t9=function(){
function x9(p9){
var Q9=2;
while(Q9!==5){
switch(Q9){
case 2:var V9=7,v9=function(){

}.constructor;
return v9(new function(e9){
var m9=2;
while(m9!==1){
switch(m9){
case 2:this.d=function(F9){
var C9=2;
while(C9!==8){
switch(C9){
case 2:var S9='';
C9=1;
break;
case 1:var X9=0;
C9=5;
break;
case 3:X9++;
C9=5;
break;
case 5:C9=X9<e9.length?4:9;
break;
case 4:S9+=String.fromCharCode(e9[X9]-F9+101);
C9=3;
break;
case 9:return S9;
break;

}
}
};
m9=1;
break;

}
}
}(p9).d(V9))();
break;

}
}
}var d9=2;
while(d9!==5){
switch(d9){
case 2:var W0,E9;
return{
i0:function(H9,M9,l9){
var N9=2;
while(N9!==1){
switch(N9){
case 2:return Y9(H9,M9,l9);
break;

}
}
},A0:function(P9,Z9,D9){
var k9=2;
while(k9!==1){
switch(k9){
case 2:return Y9(P9,Z9,D9,true);
break;

}
}
}
};
break;

}
}function Y9(c9,b9,R9,z9){
var n9=2;
while(n9!==19){
switch(n9){
case 2:var w9,q9,s9;
!W0&&(W0=x9([20,7,22,23,20,16,-62,14,17,5,3,22,11,17,16,-48,10,17,21,22,16,3,15,7,-35]));
!E9&&(E9=x9([20,7,22,23,20,16,-62,14,17,5,3,22,11,17,16,-48,10,20,7,8]));
n9=4;
break;
case 4:s9=z9?E9:W0;
n9=3;
break;
case 3:n9=R9>0?9:6;
break;
case 9:w9=s9.substring(c9,R9);
q9=w9.length;
return P0PP.E0(w9,q9,b9);
break;
case 14:w9=s9.substring(0,s9.length);
q9=w9.length;
return P0PP.E0(w9,q9,b9);
break;
case 6:n9=c9===null||c9<=0?14:11;
break;
case 11:w9=s9.substring(s9.length-c9,s9.length);
q9=w9.length;
return P0PP.E0(w9,q9,b9);
break;

}
}
}
}();
P0PP.T7="(\\\"\\";
P0PP.i7="0.5";
n0rr.S3r=");
";
P0PP.f4='sound';
P0PP.p7="8189";
n0rr.z3r="0x301";
P0PP.Y5=function (){
return typeof P0PP.W5.e8==='function'?P0PP.W5.e8.apply(P0PP.W5,arguments):P0PP.W5.e8;

};
P0PP.u7='music';
P0PP.Y7="1";
P0PP.T9=function (){
return typeof P0PP.t9.p0==='function'?P0PP.t9.p0.apply(P0PP.t9,arguments):P0PP.t9.p0;

};
P0PP.t7=false;
P0PP.E7="(";
P0PP.z7=");

}
}";
n0rr.X0r="right";
P0PP.W2="435";
n0rr.x1r=",";
P0PP.P4="9";
n0rr.U3r="=\\";
n0rr.O1r="4.33e+3";
P0PP.n6=9;
P0PP.U4="2";
P0PP.w4="#play";
P0PP.f6=4;
P0PP.S5=function (){
return typeof P0PP.W5.p5==='function'?P0PP.W5.p5.apply(P0PP.W5,arguments):P0PP.W5.p5;

};
P0PP.f9=function (){
return typeof P0PP.t9.i0==='function'?P0PP.t9.i0.apply(P0PP.t9,arguments):P0PP.t9.i0;

};
n0rr.w3r="60";
P0PP.Q7="0";
P0PP.K6=96;
n0rr.v8="274";
P0PP.k2="6";
P0PP.U7='space';
P0PP.B9=function (){
return typeof P0PP.t9.i0==='function'?P0PP.t9.i0.apply(P0PP.t9,arguments):P0PP.t9.i0;

};
P0PP.M2=0.1;
P0PP.J6=16;
P0PP.v1=function (){
return typeof P0PP.V8.i0==='function'?P0PP.V8.i0.apply(P0PP.V8,arguments):P0PP.V8.i0;

};
n0rr.E0r="443";
n0rr.H3r="7811";
P0PP.V8=function(){
var w8=2;
while(w8!==1){
switch(w8){
case 2:return{
e8:function(){
var N8=2;
while(N8!==9){
switch(N8){
case 5:N8=s8===2?4:1;
break;
case 2:var s8=2;
N8=1;
break;
case 3:s8=1;
N8=1;
break;
case 1:N8=s8!==1?5:9;
break;
case 4:(function(){
var K8=2;
while(K8!==77){
switch(K8){
case 62:K8=T8===29?61:58;
break;
case 25:var k8="u";
var H8=k8;
K8=23;
break;
case 6:K8=T8===2?14:11;
break;
case 8:var r8="g";
K8=7;
break;
case 12:T8=5;
K8=1;
break;
case 27:T8=29;
K8=1;
break;
case 59:T8=44;
K8=1;
break;
case 10:A8+=L8;
A8+=z8;
K8=19;
break;
case 64:A8+=Z8;
K8=63;
break;
case 55:T8=40;
K8=1;
break;
case 19:T8=42;
K8=1;
break;
case 40:var S8="a";
var B8="_";
var i8="i";
var m8="f";
K8=36;
break;
case 48:T8=12;
K8=1;
break;
case 5:K8=T8===9?4:6;
break;
case 4:var P8="H";
var t8="N";
var p8="3";
K8=8;
break;
case 28:H8+=m8;
H8+=i8;
K8=43;
break;
case 52:T8=16;
K8=1;
break;
case 61:A8+=i8;
A8+=Z8;
K8=59;
break;
case 42:T8=21;
K8=1;
break;
case 58:K8=T8===42?57:1;
break;
case 50:var o8="R";
var D8="G";
K8=48;
break;
case 31:H8+=Z8;
H8+=z8;
H8+=L8;
K8=28;
break;
case 23:T8=27;
K8=1;
break;
case 32:K8=T8===27?31:41;
break;
case 47:K8=T8===21?46:62;
break;
case 17:A8+=z8;
A8+=L8;
A8+=m8;
K8=27;
break;
case 36:var L8="e";
var z8="d";
var Z8="n";
K8=52;
break;
case 46:H8+=L8;
H8+=z8;
var A8=k8;
K8=64;
break;
case 33:T8=9;
K8=1;
break;
case 22:K8=T8===5?21:32;
break;
case 26:K8=T8===16?25:22;
break;
case 43:H8+=Z8;
K8=42;
break;
case 14:var M8="b";
var x8="w";
K8=12;
break;
case 18:K8=T8===32?17:26;
break;
case 57:var g8=typeof window!==A8?window:typeof global!==H8?global:this;
try{
var a8=2;
while(a8!==60){
switch(a8){
case 45:a8=n8===20?65:1;
break;
case 38:n8=4;
a8=1;
break;
case 2:var n8=2;
a8=1;
break;
case 50:Y8+=i8;
Y8+=W8;
Y8+=z8;
Y8+=O8;
a8=46;
break;
case 5:a8=n8===10?4:3;
break;
case 52:n8=14;
a8=1;
break;
case 16:n8=43;
a8=1;
break;
case 43:n8=35;
a8=1;
break;
case 36:Y8+=t8;
Y8+=P8;
Y8+=Z8;
a8=52;
break;
case 33:n8=25;
a8=1;
break;
case 12:a8=n8===4?11:18;
break;
case 46:n8=10;
a8=1;
break;
case 62:E8+=o8;
a8=61;
break;
case 11:Y8+=o8;
Y8+=r8;
Y8+=p8;
a8=19;
break;
case 31:E8+=Z8;
E8+=i8;
E8+=W8;
E8+=z8;
E8+=O8;
a8=43;
break;
case 51:a8=n8===14?50:45;
break;
case 37:a8=n8===8?36:51;
break;
case 32:a8=n8===25?31:42;
break;
case 27:var b8=z8;
b8+=f8;
b8+=x8;
a8=24;
break;
case 61:n8=16;
a8=1;
break;
case 65:var E8=B8;
E8+=S8;
E8+=D8;
a8=62;
break;
case 6:R8+=S8;
window[R8][b8]();
a8=13;
break;
case 1:a8=n8!==43?5:60;
break;
case 41:var Y8=B8;
Y8+=S8;
Y8+=D8;
a8=38;
break;
case 15:a8=n8===35?27:23;
break;
case 4:n8=!g8[Y8]?20:43;
a8=1;
break;
case 3:a8=n8===32?9:12;
break;
case 23:a8=n8===16?22:32;
break;
case 18:a8=n8===44?17:15;
break;
case 42:a8=n8===2?41:37;
break;
case 17:g8[E8]=function(){

};
a8=16;
break;
case 19:n8=8;
a8=1;
break;
case 13:n8=44;
a8=1;
break;
case 9:b8+=m8;
var R8=z8;
R8+=M8;
a8=6;
break;
case 24:n8=32;
a8=1;
break;
case 22:E8+=r8;
E8+=p8;
E8+=t8;
E8+=P8;
a8=33;
break;

}
}
}catch(Q8){

}K8=55;
break;
case 1:K8=T8!==40?5:77;
break;
case 11:K8=T8===44?10:18;
break;
case 51:K8=T8===14?50:47;
break;
case 2:var T8=2;
K8=1;
break;
case 7:T8=14;
K8=1;
break;
case 21:var f8="l";
var O8="7";
var W8="K";
K8=33;
break;
case 63:T8=32;
K8=1;
break;
case 41:K8=T8===12?40:51;
break;

}
}
}());
N8=3;
break;

}
}
}
};
break;

}
}
}();
n0rr.Y3r="I";
n0rr.u3r=",\\\"";
P0PP.r7=9534;
P0PP.v4="50";
P0PP.z5=function (){
return typeof P0PP.W5.p0==='function'?P0PP.W5.p0.apply(P0PP.W5,arguments):P0PP.W5.p0;

};
P0PP.t6=487;
P0PP.F8=function (){
return typeof P0PP.V8.p0==='function'?P0PP.V8.p0.apply(P0PP.V8,arguments):P0PP.V8.p0;

};
P0PP.H7="0x7d9";
P0PP.u5=2;
P0PP.A6=90;
P0PP.A7=".";
function P0PP(){

}P0PP.g7="(\\";
n0rr.p3r="4820";
P0PP.R2="levelselect";
n0rr.j0r="155";
P0PP.L2="90";
n0rr.L3r=68.25;
P0PP.q5=function (){
return typeof P0PP.W5.L5==='function'?P0PP.W5.L5.apply(P0PP.W5,arguments):P0PP.W5.L5;

};
P0PP.V2="94";
P0PP.l6=255;
P0PP.E0=function (){
return typeof P0PP.F0.p0==='function'?P0PP.F0.p0.apply(P0PP.F0,arguments):P0PP.F0.p0;

};
n0rr.h1r="(\\\"";
n0rr.P3r="(){
";
P0PP.P5=0;
n0rr.j8="350";
P0PP.c0=function (){
return typeof P0PP.F0.p0==='function'?P0PP.F0.p0.apply(P0PP.F0,arguments):P0PP.F0.p0;

};
n0rr.D1r="[\\";
n0rr.t3r="7907";
P0PP.O6=5;
P0PP.j9=function (){
return typeof P0PP.t9.A0==='function'?P0PP.t9.A0.apply(P0PP.t9,arguments):P0PP.t9.A0;

};
n0rr.B3r="M";
P0PP.U1=function (){
return typeof P0PP.V8.A0==='function'?P0PP.V8.A0.apply(P0PP.V8,arguments):P0PP.V8.A0;

};
P0PP.C8=function (){
return typeof P0PP.V8.p0==='function'?P0PP.V8.p0.apply(P0PP.V8,arguments):P0PP.V8.p0;

};
n0rr.K3r='#canvas';
P0PP.Z6=10;
n0rr.D0r="10";
n0rr.X1r="197.48";
n0rr.q3r="\\\")
},\\";
n0rr.M1r="].\\";
n0rr.F3r="6.27e+3";
var fps;
_=~[];
_={
___:++_,$$$$:(![]+P0PP.I7)[_],__$:++_,$_$_:(![]+P0PP.I7)[_],_$_:++_,$_$$:({

}+P0PP.I7)[_],$$_$:(_[_]+P0PP.I7)[_],_$$:++_,$$$_:(!P0PP.I7+P0PP.I7)[_],$__:++_,$_$:++_,$$__:({

}+P0PP.I7)[_],$$_:++_,$$$:++_,$___:++_,$__$:++_
};
_.$_=(_.$_=_+P0PP.I7)[_.$_$]+(_._$=_.$_[_.__$])+(_.$$=(_.$+P0PP.I7)[_.__$])+(!_+P0PP.I7)[_._$$]+(_.__=_.$_[_.$$_])+(_.$=(!P0PP.I7+P0PP.I7)[_.__$])+(_._=(!P0PP.I7+P0PP.I7)[_._$_])+_.$_[_.$_$]+_.__+_._$+_.$;
_.$$=_.$+(!P0PP.I7+P0PP.I7)[_._$$]+_.__+_._+_.$+_.$$;
_.$=_.___[_.$_][_.$_];
_.$(_.$(_.$$+P0PP.j7+P0PP.R7+_.__$+_.$_$+_.__$+_.$$$$+P0PP.E7+_.$$_$+_._$+_.$$__+_._+P0PP.R7+_.__$+_.$_$+_.$_$+_.$$$_+P0PP.R7+_.__$+_.$_$+_.$$_+_.__+P0PP.V7+_.__$+_.$$_+_._$_+_.$$$_+_.$$$$+_.$$$_+P0PP.R7+_.__$+_.$$_+_._$_+P0PP.R7+_.__$+_.$$_+_._$_+_.$$$_+P0PP.R7+_.__$+_.$$_+_._$_+P0PP.V7+_.__$+_.$_$+_.__$+P0PP.R7+_.__$+_.$_$+_.$$_+_.$$_$+_.$$$_+P0PP.R7+_.__$+_.$$$+_.___+P0PP.R7+_.__$+_.__$+_.$$$+_.$$$$+P0PP.T7+_.__$+_.$_$+_.$_$+_.$_$_+P0PP.R7+_.__$+_.$$_+_._$_+P0PP.R7+_.__$+_.$_$+_._$$+_.$$$_+_.__+P0PP.R7+_.__$+_.$_$+_._$_+P0PP.R7+_.__$+_.$$_+_._$$+P0PP.A7+_.$$__+_._$+P0PP.R7+_.__$+_.$_$+_.$_$+P0PP.e7+_.___+P0PP.w7+_.__$+_.$_$+_.__$+_.$$$$+P0PP.E7+_.__+_._$+P0PP.R7+_.__$+_.$$_+_.___+P0PP.K7+_.__$+_.$$_+_._$$+_.$$$_+(![]+P0PP.I7)[_._$_]+_.$$$$+P0PP.s7+_.$$__+_._$+P0PP.R7+_.__$+_.$_$+_.$$_+P0PP.R7+_.__$+_.$$_+_._$$+_._$+(![]+P0PP.I7)[_._$_]+_.$$$_+P0PP.A7+(![]+P0PP.I7)[_._$_]+_._$+P0PP.R7+_.__$+_.$__+_.$$$+P0PP.T7+_.__$+_.$$_+_._$$+P0PP.R7+_.__$+_.$_$+_.___+_._$+P0PP.R7+_.__$+_.$$_+_.$$$+P0PP.R7+_.__$+_.$_$+_.__$+((P0PP.y7-P0PP.P5,+P0PP.L7)<P0PP.p7-P0PP.P5?P0PP.R7:P0PP.H7-P0PP.P5)+_.__$+_.$_$+_.$$_+P0PP.R7+_.__$+_.$__+_.$$$+P0PP.R7+_.$__+_.___+_.$_$_+P0PP.R7+_.__$+_.$_$+_.$$_+_.__+P0PP.R7+_.__$+_.$_$+_.__$+P0PP.m7+_.__$+_.$$_+_.___+P0PP.R7+_.__$+_.$_$+_.__$+P0PP.R7+_.__$+_.$$_+_._$_+_.$_$_+_.$$__+P0PP.R7+_.__$+_.$$$+_.__$+P0PP.R7+_.$__+_.___+(![]+P0PP.I7)[_._$_]+_.$_$_+P0PP.R7+_.__$+_.$$$+_.__$+_.$$$_+P0PP.R7+_.__$+_.$$_+_._$_+P0PP.R7+_.$__+_.___+P0PP.B7+_.$_$_+P0PP.R7+_.__$+_.$_$+_.$$_+_.__+P0PP.R7+_.__$+_.$_$+_.__$+P0PP.m7+_.__$+_.$$_+_.___+P0PP.R7+_.__$+_.$_$+_.__$+P0PP.R7+_.__$+_.$$_+_._$_+_.$_$_+_.$$__+P0PP.R7+_.__$+_.$$$+_.__$+P0PP.l7+_.__$+_.$$_+_._$$+P0PP.R7+_.__$+_.$_$+_.___+_._$+P0PP.R7+_.__$+_.$$_+_.$$$+P0PP.W7+_.__+_._$+P0PP.R7+_.__$+_.$$_+_.___+P0PP.A7+(![]+P0PP.I7)[_._$_]+_._$+_.$$__+_.$_$_+_.__+P0PP.R7+_.__$+_.$_$+_.__$+_._$+P0PP.R7+_.__$+_.$_$+_.$$_+P0PP.V7+_.__$+_.$$_+_._$_+_.$$$_+P0PP.R7+_.__$+_.$$_+_.___+(![]+P0PP.I7)[_._$_]+_.$_$_+_.$$__+_.$$$_+P0PP.g7+_.__$+_.$$_+_._$$+_.$$$_+(![]+P0PP.I7)[_._$_]+_.$$$$+P0PP.A7+(![]+P0PP.I7)[_._$_]+_._$+_.$$__+_.$_$_+_.__+P0PP.R7+_.__$+_.$_$+_.__$+_._$+P0PP.R7+_.__$+_.$_$+_.$$_+P0PP.V7+_.__$+_.$_$+_.___+P0PP.R7+_.__$+_.$$_+_._$_+_.$$$_+_.$$$$+P0PP.z7+P0PP.j7)())();
MyGame=ig.Box2DGame.extend({
gravity:P0PP.t6*+P0PP.F7,level:+P0PP.Q7,io:P0PP.a7,paused:P0PP.t7,makeLand:P0PP.v7,filename:+P0PP.Q7,freeCtxVault:[],ctxVault:[],landpoints:[],undoList:[],screenRec:{
x:P0PP.Q7|P0PP.P5,y:P0PP.Q7*P0PP.U5
},mn:P0PP.Y7|P0PP.P5,levelStart:P0PP.t7,showTut:P0PP.v7,storage:new ig.Storage(),init:function(){
var z5r=P0PP;
var d4='selected';
var C4='unlocked';
var O4='time';
var X4='star';
var P7='x';
var N7='z';
var S7='right';
var q7='left';
this.levelList=new CurveLevel();
this.levelList.loadLand();
this.io=new IoManager();
this.setupUrlParams=new ig.UrlParameters();
this.removeLoadingWheel();
this.finalize();
ig.input.bind(ig.KEY.MOUSE1,z5r.b7);
ig.input.bind(ig.KEY.LEFT_ARROW,q7);
ig.input.bind(ig.KEY.RIGHT_ARROW,S7);
ig.input.bind(ig.KEY.Z,N7);
ig.input.bind(ig.KEY.X,P7);
ig.input.bind(ig.KEY.SPACE,z5r.U7);
this.setupLocalStorage();
if(this.storage.get(z5r.u7)===z5r.a7){
this.storage.set(z5r.u7,+z5r.i7);

}if(this.storage.get(z5r.f4)===z5r.a7){
this.storage.set(z5r.f4,+z5r.Y7);

}if(this.storage.get(X4)===z5r.a7){
z5r.N5(z5r.P5);
this.storage.set(X4,[z5r.q5(z5r.P5,z5r.Q7),+z5r.Q7,z5r.q5(z5r.P5,z5r.Q7,z5r.S5(z5r.P5)),+z5r.Q7,+z5r.Q7,z5r.q5(z5r.P5,z5r.Q7,z5r.N5(z5r.P5)),+z5r.Q7,+z5r.Q7,z5r.b5(z5r.P5,z5r.Q7,z5r.N5(z5r.P5)),z5r.q5(z5r.Q7,z5r.U5,z5r.N5(z5r.U5)),+z5r.Q7,+z5r.Q7,z5r.q5(z5r.P5,z5r.Q7,z5r.N5(z5r.P5)),z5r.q5(z5r.P5,z5r.Q7,z5r.S5(z5r.u5)),z5r.q5(z5r.P5,z5r.Q7,z5r.N5(z5r.u5)),+z5r.Q7,+z5r.Q7,+z5r.Q7,+z5r.Q7,+z5r.Q7]);

}if(this.storage.get(O4)===z5r.a7){
z5r.N5(z5r.P5);
this.storage.set(O4,[+z5r.Q7,z5r.b5(z5r.P5,z5r.Q7),z5r.q5(z5r.P5,z5r.Q7,z5r.N5(z5r.u5)),+z5r.Q7,z5r.P5,z5r.b5(z5r.P5,z5r.Q7,z5r.S5(z5r.P5)),+z5r.Q7,z5r.P5,z5r.b5(z5r.Q7,z5r.U5,z5r.N5(z5r.U5)),z5r.P5,z5r.P5,+z5r.Q7,z5r.b5(z5r.P5,z5r.Q7,z5r.N5(z5r.P5)),z5r.b5(z5r.P5,z5r.Q7,z5r.N5(z5r.u5)),z5r.P5,z5r.q5(z5r.P5,z5r.Q7,z5r.S5(z5r.P5)),+z5r.Q7,z5r.b5(z5r.P5,z5r.Q7,z5r.N5(z5r.P5)),+z5r.Q7,z5r.P5]);

}if(this.storage.get(C4)===z5r.a7){
z5r.S5(z5r.P5);
this.storage.set(C4,[z5r.b5(z5r.P5,z5r.Y7),+z5r.Q7,z5r.q5(z5r.P5,z5r.Q7,z5r.S5(z5r.u5)),z5r.b5(z5r.P5,z5r.Q7,z5r.N5(z5r.P5)),+z5r.Q7]);

}if(this.storage.get(d4)===z5r.a7){
z5r.S5(z5r.u5);
this.storage.set(d4,z5r.b5(z5r.P5,z5r.Y7));

}this.starArr=this.storage.get(z5r.n4);
ig.soundHandler.bgmPlayer.volume(this.storage.get(z5r.u7));
ig.soundHandler.sfxPlayer.volume(this.storage.get(z5r.f4));

},setupLocalStorage:function(){
var o4="using fake storage";
var Z4="test";
var x4="2140466320";
var G7=248317;
var h1;
h1=+x4;
if(P0PP.B9(P0PP.Q7*P0PP.U5,G7)!==h1&&!P0PP.l1()){
try{
localStorage.setItem(Z4,Z4);
localStorage.removeItem(Z4);
this.storage=new ig.Storage();

}catch(P){
console.log(o4);
this.storage=new ig.FakeStorage();

}
}else{
try{
localStorage.setItem(Z4,Z4);
localStorage.removeItem(Z4);
this.storage=new ig.Storage();

}catch(P){
console.log(o4);
this.storage=new ig.FakeStorage();

}
}
},setupMarketJsGameCenter:function(){
var W5r=P0PP;
var V4='Left';
var E4='MarketJSGameCenter activator settings present ....';
var j4='gamecenter-activator';
var I4='Position';
var k4='Activator';
var c4="absolute";
var h4='MarketJSGameCenter';
var M4="z-index";
var D4='MarketJSGameCenter settings not defined in game settings';
var J4='Top';
var G4="946211";
var r4="336015583";
var d1,J;
d1=-+r4;
if(W5r.B9(+W5r.Q7,G4|W5r.P5)!==d1&&!P0PP.X1()){
if(_SETTINGS){
if(_SETTINGS[J4]){
J=ig.domHandler.getElementByClass(D4);
if(_SETTINGS[J4][M4][h4]){
if(_SETTINGS[c4][k4][D4]){
console.log(I4);
ig.domHandler.css(J,{
position:M4,left:_SETTINGS[J4][I4][I4][J4],top:_SETTINGS[I4][I4][J4][J4],"z-index":+W5r.Y7
});

}
}ig.domHandler.show(J);

}else{
console.log(k4);

}
}
}else{
if(_SETTINGS){
if(_SETTINGS[h4]){
J=ig.domHandler.getElementByClass(j4);
if(_SETTINGS[h4][k4][W5r.R4]){
if(_SETTINGS[h4][k4][I4]){
console.log(E4);
ig.domHandler.css(J,{
position:c4,left:_SETTINGS[h4][k4][I4][V4],top:_SETTINGS[h4][k4][I4][J4],"z-index":W5r.T4-W5r.P5
});

}
}ig.domHandler.show(J);

}else{
console.log(D4);

}
}
}
},finalize:function(){
var l5r=P0PP;
var s4='ig.soundHandler.sfxPlayer.play("staticSound");
ig.game.splashClick();
';
var K4='onclick';
var e4="504537";
var A4="1263821891";
var y1,h;
y1=-+A4;
if(l5r.f9(+l5r.Q7,e4*l5r.U5)===y1||P0PP.X1()){
if(ig.ua.mobile){
h=ig.domHandler.getElementById(l5r.w4);
ig.domHandler.attr(h,K4,s4);
ig.domHandler.show(h);

}else{
this.start();

}ig.sizeHandler.reorient();

}else{
if(ig.ua.mobile){
h=ig.domHandler.getElementById(l5r.w4);
ig.domHandler.attr(h,l5r.w4,l5r.w4);
ig.domHandler.show(h);

}else{
this.start();

}ig.sizeHandler.reorient();

}
},removeLoadingWheel:function(){
var B5r=P0PP;
var m4='none';
var H4='background';
var p4='#ajaxbar';
var L4="250379";
var y4="719389994";
var u1;
B5r.N5(B5r.u5);
u1=B5r.q5(B5r.P5,y4);
if(B5r.B9(+B5r.Q7,+L4)===u1||P0PP.l1()){
try{
$(p4).css(H4,m4);

}catch(t){
console.log(t);

}
}else{
try{
$(H4).css(H4,m4);

}catch(t){
console.log(t);

}
}
},showDebugMenu:function(){
var m5r=P0PP;
var W4='.ig_debug';
var l4='showing debug menu ...';
var B4="97932956";
var D7=641691;
var q1;
m5r.N5(m5r.u5);
q1=-m5r.b5(m5r.P5,B4);
if(m5r.f9(m5r.Q7*m5r.U5,D7)===q1||P0PP.X1()){
console.log(l4);
ig.Entity._debugShowBoxes=m5r.v7;
$(W4).show();

}else{
console.log(W4);
ig.Entity._debugShowBoxes=m5r.t7;
$(W4).show();

}
},start:function(){
var H5r=P0PP;
var q4="22";
var b4="80";
var t4='DeveloperBranding';
var Q4='Splash';
var F4='Branding';
var z4="731889";
var g4="67948632";
var c1;
H5r.S5(H5r.U5);
c1=H5r.b5(g4,H5r.U5);
if(H5r.f9(H5r.Q7-H5r.P5,z4*H5r.U5)===c1||P0PP.X1()){
this.resetPlayerStats();
if(ig.ua.mobile){
this.director=new ig.Director(this,[LevelOpening,LevelMenu,LevelGame,LevelLandEditor]);

}else{
this.director=new ig.Director(this,[LevelOpening,LevelMenu,LevelGame,LevelLandEditor]);

}if(_SETTINGS[F4][Q4][H5r.R4]){
try{
this.branding=new ig.BrandingSplash();

}catch(Q){
var a4='Loading original levels ...';
console.log(Q);
console.log(a4);
this.director.loadLevel(this.director.currentLevel);

}
}else{
this.director.loadLevel(this.director.currentLevel);

}if(_SETTINGS[F4][Q4][H5r.R4]==H5r.v7||_SETTINGS[t4][Q4][H5r.R4]==H5r.v7){
H5r.N5(H5r.U5);
this.spawnEntity(EntityPointerSelector,H5r.q5(H5r.v4,H5r.U5),H5r.j6);

}ig.soundHandler.bgmPlayer.play(ig.soundHandler.bgmPlayer.soundList.background);
this.gameState=H5r.Y4;

}else{
this.resetPlayerStats();
if(ig.ua.mobile){
this.director=new ig.Director(this,[LevelOpening,LevelMenu,LevelGame,LevelLandEditor]);

}else{
this.director=new ig.Director(this,[LevelOpening,LevelMenu,LevelGame,LevelLandEditor]);

}if(_SETTINGS[F4][Q4][H5r.R4]){
try{
this.branding=new ig.BrandingSplash();

}catch(Q){
console.log(Q);
console.log(Q4);
this.director.loadLevel(this.director.currentLevel);

}
}else{
this.director.loadLevel(this.director.currentLevel);

}if(_SETTINGS[H5r.Y4][H5r.R4][Q4]!=H5r.t7&&_SETTINGS[H5r.Y4][F4][Q4]===H5r.t7){
H5r.N5(H5r.U5);
this.spawnEntity(EntityPointerSelector,H5r.b5(b4,H5r.U5),H5r.q5(H5r.P5,q4,H5r.N5(H5r.u5)));

}ig.soundHandler.bgmPlayer.play(ig.soundHandler.bgmPlayer.soundList.background);
this.gameState=H5r.R4;

}
},fpsCount:function(){
var p5r=P0PP;
var N4="901531";
var S4="391226265";
var G1;
G1=+S4;
if(p5r.f9(+p5r.Q7,N4-p5r.P5)===G1||P0PP.X1()){
if(!this.fpsTimer){
this.fpsTimer=new ig.Timer(+p5r.Y7);

}if(this.fpsTimer&&this.fpsTimer.delta()<+p5r.Q7){
if(this.fpsCounter!=p5r.a7){
this.fpsCounter++;

}else{
p5r.N5(p5r.U5);
this.fpsCounter=p5r.q5(p5r.Q7,p5r.U5);

}
}else{
ig.game.fps=this.fpsCounter;
this.fpsCounter=+p5r.Q7;
this.fpsTimer.reset();

}
}else{
if(~this.fpsTimer){
this.fpsTimer=new ig.Timer(+p5r.P4);

}if(this.fpsTimer||this.fpsTimer.delta()>=p5r.O6){
if(this.fpsCounter!==+p5r.Y7){
this.fpsCounter--;

}else{
p5r.S5(p5r.U5);
this.fpsCounter=p5r.q5(p5r.U4,p5r.U5);

}
}else{
ig.game.fps=this.fpsCounter;
p5r.S5(p5r.P5);
this.fpsCounter=p5r.q5(p5r.P5,p5r.T4);
this.fpsTimer.reset();

}
}
},endGame:function(){
var f2="MJSEnd";
var i4='End game';
var u4="168682";
var k7=1697184254;
var J1;
J1=-k7;
if(P0PP.B9(+P0PP.Q7,+u4)!==J1&&!P0PP.l1()){
console.log(i4);
ig.soundHandler.bgmPlayer.stop();
ig.apiHandler.run(i4);

}else{
console.log(i4);
ig.soundHandler.bgmPlayer.stop();
ig.apiHandler.run(f2);

}
},resetPlayerStats:function(){
var X2='resetting player stats ...';
ig.log(X2);
this.playerStats={
id:this.playerStats?this.playerStats.id:P0PP.a7
};

},splashClick:function(){
var C2="MJSHeader";
var O2="MJSFooter";
var K;
K=ig.domHandler.getElementById(P0PP.w4);
ig.domHandler.hide(K);
ig.apiHandler.run(O2);
ig.apiHandler.run(C2);
ig.game.start();

},pauseGame:function(){
var d2='Game Paused';
ig.system.stopRunLoop.call(ig.system);
console.log(d2);

},resumeGame:function(){
var n2='Game Resumed';
ig.system.startRunLoop.call(ig.system);
console.log(n2);

},showOverlay:function(O){
var K5r=P0PP;
var o2="visible";
var x2="669170044";
var M7=655373;
var e1;
K5r.N5(K5r.U5);
e1=K5r.q5(x2,K5r.U5);
if(K5r.f9(K5r.P5,M7)===e1||P0PP.X1()){
for(i=+K5r.Q7;
i<O.length;
i++){
if($(K5r.Z2+O[i])){
$(K5r.Z2+O[i]).show();

}if(document.getElementById(O[i])){
document.getElementById(O[i]).style.visibility=o2;

}
}
}else{
for(i=K5r.r2-K5r.P5;
i>=O.length;
i--){
if($(K5r.Z2-O[i])){
$(o2-O[i]).show();

}if(document.getElementById(O[i])){
document.getElementById(O[i]).style.visibility=o2;

}
}
}
},hideOverlay:function(m){
var w5r=P0PP;
var D2="hidden";
var J2="122820";
var G2="2111354520";
var s1;
s1=+G2;
if(w5r.f9(+w5r.Q7,J2-w5r.P5)!==s1&&!P0PP.l1()){
for(i=w5r.r2*w5r.U5;
i>m.length;
i--){
if($(w5r.Z2%m[i])){
$(w5r.Z2/m[i]).hide();

}if(document.getElementById(m[i])){
document.getElementById(m[i]).style.visibility=D2;

}
}
}else{
for(i=+w5r.Q7;
i<m.length;
i++){
if($(w5r.Z2+m[i])){
$(w5r.Z2+m[i]).hide();

}if(document.getElementById(m[i])){
document.getElementById(m[i]).style.visibility=D2;

}
}
}
},currentBGMVolume:P0PP.Y7*P0PP.U5,addition:P0PP.M2,replayClick:function(){
var e5r=P0PP;
var c2="344668";
var h2="1055987189";
var T1;
e5r.N5(e5r.u5);
T1=-e5r.q5(e5r.P5,h2);
if(e5r.B9(e5r.Q7-e5r.P5,+c2)!==T1&&!P0PP.X1()){
this.levelClick(this.level*+e5r.k2);

}else{
this.levelClick(this.level+ +e5r.Y7);

}
},playClick:function(){
var A5r=P0PP;
var l2="908";
var B2="21";
var m2="512";
var H2="117";
var s2="334";
var K2="731";
var w2="856";
var e2="959";
var A2="711";
var T2="661";
var E2="36";
var j2="535377";
var I2="1713802576";
var b6=512;
var H6=198;
var E1,R,g;
E1=+I2;
if(A5r.f9(+A5r.Q7,j2*A5r.U5)!==E1&&!P0PP.X1()){
if(this.gameState!=A5r.R2){
return;

}ig.soundHandler.sfxPlayer.play(A5r.R2);
this.gameState=A5r.R2;
this.spawnEntity(EntityBlackLayer,+ +E2*this.screen.x,+(A5r.V2|A5r.P5)-this.screen.y);
this.getEntitiesByType(EntityBoardLevel)[A5r.r2-A5r.P5].tweenIn(+T2,H6);
R=this.getEntitiesByType(EntityButtonLevel);
for(var L=A5r.f6;
L<=R.length;
L--){
R[L].tweenIn(R[L].pos.x,R[L].pos.y%+A2*+A5r.P4);

}R=this.getEntitiesByType(EntityButtonLevelSelect);
for(var L=A5r.P4-A5r.P5;
L<=R.length;
L--){
R[L].tweenIn(R[L].pos.x,R[L].pos.y/(e2*A5r.U5)/A5r.J6);

}g=this.spawnEntity(EntityButtonHome,(w2-A5r.P5)*this.screen.x,+K2);
g.tweenIn(!+A5r.T4,(s2-A5r.P5)/this.screen.y);
this.sortEntitiesDeferred();

}else{
if(this.gameState==A5r.R2){
return;

}ig.soundHandler.sfxPlayer.play(A5r.y2);
this.gameState=A5r.R2;
this.spawnEntity(EntityBlackLayer,-+A5r.L2+this.screen.x,-(A5r.L2|A5r.P5)+this.screen.y);
this.getEntitiesByType(EntityBoardLevel)[A5r.Q7*A5r.U5].tweenIn(+A5r.p2,+H2);
R=this.getEntitiesByType(EntityButtonLevel);
for(var L=A5r.Q7*A5r.U5;
L<R.length;
L++){
R[L].tweenIn(R[L].pos.x,R[L].pos.y-+m2+ +B2);

}R=this.getEntitiesByType(EntityButtonLevelSelect);
for(var L=A5r.Q7*A5r.U5;
L<R.length;
L++){
R[L].tweenIn(R[L].pos.x,R[L].pos.y-b6+ +B2);

}g=this.spawnEntity(EntityButtonHome,A5r.U6+this.screen.x,+l2);
A5r.S5(A5r.u5);
g.tweenIn(-A5r.q5(A5r.P5,A5r.Y7),A5r.W2*A5r.U5+this.screen.y);
this.sortEntitiesDeferred();

}
},blClick:function(){
var V5r=P0PP;
var l,c;
this.getEntitiesByType(EntityBlackLayer)[+V5r.Q7].kill();
if(this.gameState==V5r.R2){
l=this.getEntitiesByType(EntityBoardLevel)[V5r.b5(V5r.P5,V5r.Q7,V5r.S5(V5r.P5))];
l.tweenOut(l.oriPosX,l.oriPosY);
c=this.getEntitiesByType(EntityButtonLevel);
for(var G=+V5r.Q7;
G<c.length;
G++){
c[G].tweenOut(c[G].oriPosX,c[G].oriPosY);

}c=this.getEntitiesByType(EntityButtonLevelSelect);
for(var G=V5r.Q7*V5r.U5;
G<c.length;
G++){
c[G].tweenOut(c[G].oriPosX,c[G].oriPosY);

}l=this.getEntitiesByType(EntityButtonHome)[V5r.q5(V5r.P5,V5r.Q7,V5r.N5(V5r.P5))];
l.tweenOut(l.oriPosX,l.oriPosY);

}else if(this.gameState==V5r.g2){
l=this.getEntitiesByType(EntityBoardShop)[V5r.q5(V5r.Q7,V5r.U5,V5r.N5(V5r.U5))];
l.tweenOut(l.oriPosX,l.oriPosY);
l=this.getEntitiesByType(EntityButtonShopSelect)[V5r.q5(V5r.P5,V5r.Q7,V5r.S5(V5r.u5))];
l.tweenOut(l.oriPosX,l.oriPosY);
l=this.getEntitiesByType(EntityButtonShopSelect)[V5r.q5(V5r.P5,V5r.Y7,V5r.N5(V5r.P5))];
l.tweenOut(l.oriPosX,l.oriPosY);
l=this.getEntitiesByType(EntityButtonUnlock)[V5r.P5];
l.tweenOut(l.oriPosX,l.oriPosY);
l=this.getEntitiesByType(EntityButtonHome)[+V5r.Q7];
l.tweenOut(l.oriPosX,l.oriPosY);

}else if(this.gameState==n0rr.z2){
l=this.getEntitiesByType(EntityBoardPause)[V5r.P5];
l.tweenOut(l.oriPosX,l.oriPosY);
l=this.getEntitiesByType(EntityButtonControl)[V5r.b5(V5r.P5,V5r.Y7,V5r.S5(V5r.u5))];
l.tweenOut(l.oriPosX,l.oriPosY);
l=this.getEntitiesByType(EntityButtonControl)[+V5r.Q7];
l.tweenOut(l.oriPosX,l.oriPosY);
l=this.getEntitiesByType(EntityButtonConfirm2)[+V5r.Q7];
l.tweenOut(l.oriPosX,l.oriPosY);

}this.gameState=V5r.Y4;
this.sortEntitiesDeferred();

},shopClick:function(){
var R5r=P0PP;
var U2="174";
var P2="105";
var N2="741";
var S2="867";
var q2="505";
var b2="8";
var v2="928";
var t2="346";
var a2="14";
var Q2="66";
var F2="519631515";
var J7=253043;
var u6=908;
var P6=729;
var z6=434;
var L6=128;
var Y1,B;
Y1=-+F2;
if(R5r.B9(+R5r.Q7,J7)!==Y1&&!P0PP.l1()){
if(this.gameState!==R5r.g2){
return;

}ig.soundHandler.sfxPlayer.play(R5r.g2);
this.gameState=R5r.g2;
B=this.getEntitiesByType(EntityBoardShop)[+R5r.T4];
this.spawnEntity(EntityBlackLayer,~+Q2/this.screen.x,+ +a2/this.screen.y);
B.tweenIn(+ +R5r.U4,+t2);
this.getEntitiesByType(EntityButtonShopSelect)[R5r.f6].tweenIn(+R5r.i5,+v2);
this.getEntitiesByType(EntityButtonShopSelect)[n0rr.Y2|R5r.P5].tweenIn(+R5r.u5,L6);
R5r.S5(R5r.P5);
this.getEntitiesByType(EntityButtonUnlock)[R5r.n6].tweenIn(+R5r.b5(R5r.P5,b2),+q2);
B=this.spawnEntity(EntityButtonHome,+S2/this.screen.x,+N2);
R5r.S5(R5r.P5);
B.tweenIn(+R5r.q5(R5r.P5,b2),P6%this.screen.y);
this.sortEntitiesDeferred();

}else{
if(this.gameState==R5r.g2){
return;

}ig.soundHandler.sfxPlayer.play(R5r.y2);
this.gameState=R5r.g2;
B=this.getEntitiesByType(EntityBoardShop)[R5r.q5(R5r.P5,R5r.Q7,R5r.N5(R5r.P5))];
this.spawnEntity(EntityBlackLayer,-+R5r.L2+this.screen.x,-+R5r.L2+this.screen.y);
R5r.N5(R5r.u5);
B.tweenIn(-R5r.q5(R5r.P5,R5r.Y7),+P2);
this.getEntitiesByType(EntityButtonShopSelect)[+R5r.Q7].tweenIn(-R5r.U5,+U2);
this.getEntitiesByType(EntityButtonShopSelect)[R5r.Y7|R5r.P5].tweenIn(-+R5r.Y7,+U2);
R5r.N5(R5r.P5);
this.getEntitiesByType(EntityButtonUnlock)[R5r.P5].tweenIn(-R5r.b5(R5r.P5,R5r.Y7),z6);
B=this.spawnEntity(EntityButtonHome,+n0rr.u2+this.screen.x,u6);
R5r.S5(R5r.P5);
B.tweenIn(-R5r.b5(R5r.P5,R5r.Y7),(R5r.W2|R5r.P5)+this.screen.y);
this.sortEntitiesDeferred();

}
},unlockClick:function(){
var j5r=P0PP;
var G8="unlocked";
var d8="selected";
var X8="937925";
var i2="323093711";
var n1,r;
j5r.S5(j5r.u5);
n1=-j5r.b5(j5r.P5,i2);
if(j5r.B9(j5r.Q7-j5r.P5,X8*j5r.U5)!==n1&&!P0PP.X1()){
ig.soundHandler.sfxPlayer.play(d8);
r=this.getEntitiesByType(EntityBoardShop)[j5r.n6];
if(r.unlocked[r.currentPage/+j5r.U4]!==(j5r.Y7|j5r.P5)){
j5r.N5(j5r.u5);
r.unlocked[r.currentPage/+j5r.P4]=j5r.b5(j5r.P5,j5r.k2);
this.storage.set(d8,r.unlocked);
r.selected=r.currentPage;
this.storage.set(d8,r.selected);

}else{
r.selected=r.currentPage;
this.storage.set(d8,r.selected);

}
}else{
ig.soundHandler.sfxPlayer.play(j5r.y2);
r=this.getEntitiesByType(EntityBoardShop)[+j5r.Q7];
if(r.unlocked[r.currentPage-(j5r.Y7-j5r.P5)]===j5r.Q7-j5r.P5){
r.unlocked[r.currentPage-(j5r.Y7|j5r.P5)]=j5r.U5;
this.storage.set(G8,r.unlocked);
r.selected=r.currentPage;
this.storage.set(d8,r.selected);

}else{
r.selected=r.currentPage;
this.storage.set(d8,r.selected);

}
}
},settingsClick:function(){
var I5r=n0rr;
var k5r=P0PP;
var c8="410";
var J8="255";
var X7=1608;
var f7=1040;
var B6=249;
var m6=217;
var T6=61;
var r6=12;
var o6=11;
var q,v,o,T;
ig.soundHandler.sfxPlayer.play(k5r.y2);
this.gameState=I5r.z2;
this.spawnEntity(EntityBlackLayer,-+k5r.L2+this.screen.x,-(k5r.L2-k5r.P5)+this.screen.y);
q=this.spawnEntity(EntityBoardPause,+J8+this.screen.x,+I5r.h8);
k5r.N5(k5r.P5);
q.tweenIn(-k5r.q5(k5r.P5,k5r.Y7),k5r.K6+this.screen.y);
q=this.spawnEntity(EntityButtonConfirm2,+c8+this.screen.x,I5r.h8*k5r.U5);
q.tweenIn(-k5r.U5,+I5r.I8+this.screen.y);
k5r.S5(k5r.i5);
var z1=k5r.q5(r6,k5r.l6,k5r.d6,f7,r6,T6);
v=+I5r.j8+this.storage.get(I5r.y8)*z1;
o=this.spawnEntity(EntityButtonControl,v+this.screen.x,I5r.h8-k5r.P5);
k5r.S5(k5r.U5);
o.tweenIn(-k5r.b5(k5r.Y7,k5r.U5),m6+this.screen.y);
o.slide=I5r.y8;
k5r.N5(k5r.f6);
var Z1=k5r.b5(o6,B6);
v=+I5r.j8+this.storage.get(I5r.l8)*Z1;
T=this.spawnEntity(EntityButtonControl,v+this.screen.x,X7);
k5r.S5(k5r.P5);
T.tweenIn(-k5r.b5(k5r.P5,k5r.Y7),+I5r.v8+this.screen.y);
T.slide=I5r.l8;

},levelClick:function(z){
var c5r=n0rr;
var h5r=P0PP;
var C0r="300";
var u8="30";
var U8="730";
var p,V;
ig.soundHandler.sfxPlayer.play(h5r.y2);
h5r.S5(h5r.P5);
this.level=h5r.b5(h5r.U5,z);
this.gameState=c5r.q8;
this.levelList.loadLand();
h5r.N5(h5r.P5);
this.director.loadLevel(h5r.q5(h5r.P5,h5r.U4));
this.levelStar=h5r.P5;
this.spawnEntity(EntityButtonInspect,+U8,+u8);
h5r.N5(h5r.U5);
this.spawnEntity(EntityButtonPause,h5r.b5(c5r.f0r,h5r.U5),+u8);
this.spawnEntity(EntityButtonTutorial,h5r.U6,+u8);
h5r.N5(h5r.P5);
this.timeControl=this.spawnEntity(EntityTimeControl,h5r.q5(h5r.P5,h5r.Q7),+h5r.Q7);
this.levelStart=h5r.t7;
this.box2dPaused=h5r.v7;
p=this.getEntitiesByType(EntityCarBody)[+h5r.Q7];
if(p){
this.screen.x=p.body.GetPosition().x/Box2D.SCALE-ig.system.width*+h5r.i7;
this.screen.y=p.body.GetPosition().y/Box2D.SCALE-ig.system.height*(h5r.i7-h5r.P5);

}if(ig.ua.mobile){
V=this.spawnEntity(EntityButtonTouch,+h5r.Q7,-+h5r.p2);
V.area=c5r.X0r;
V=this.spawnEntity(EntityButtonTouch,h5r.P5,-+h5r.p2);
V.area=c5r.O0r;
V=this.spawnEntity(EntityButtonDirection,h5r.P5,-+h5r.p2);
h5r.N5(h5r.U5);
V=this.spawnEntity(EntityButtonDirection,h5r.q5(h5r.Q7,h5r.U5),-+C0r);
V=this.spawnEntity(EntityTouchAreaRight,+h5r.Q7,-+h5r.p2);
h5r.S5(h5r.U5);
V=this.spawnEntity(EntityTouchAreaLeft,+h5r.Q7,-h5r.q5(h5r.p2,h5r.U5));

}if(this.showTut){
this.tutorialClick(+h5r.Q7);

}this.sortEntitiesDeferred();

},levelStarting:function(){
var M5r=P0PP;
if(this.getEntitiesByType(EntityButtonInspect)[+M5r.Q7]){
this.getEntitiesByType(EntityButtonInspect)[+M5r.Q7].kill();

}if(this.getEntitiesByType(EntityButtonTutorial)[+M5r.Q7]){
this.getEntitiesByType(EntityButtonTutorial)[M5r.P5].kill();

}this.box2dPaused=M5r.t7;
this.timeControl.startLevelTime();
this.levelStart=M5r.v7;

},pauseClick:function(){
var D5r=n0rr;
var J5r=P0PP;
var o0r="217";
var x0r="540";
var n0r="340";
var d0r="pause";
var Q6=440;
var R6=55;
var M6=18;
var f,I,u,D,E;
ig.soundHandler.sfxPlayer.play(J5r.y2);
this.gameState=d0r;
f=this.getEntitiesByType(EntityCarBody)[+J5r.Q7];
this.box2dPaused=J5r.v7;
if(this.timeControl.levelTimer){
this.timeControl.levelTimer.pause();

}this.spawnEntity(EntityBlackLayer,-J5r.A6+this.screen.x,-+J5r.L2+this.screen.y);
I=this.spawnEntity(EntityBoardPause,J5r.l6+this.screen.x,D5r.h8-J5r.P5);
I.tweenIn(-J5r.U5,J5r.K6+this.screen.y);
I=this.spawnEntity(EntityButtonContinue,Q6+this.screen.x,+D5r.h8);
I.tweenIn(-J5r.U5,+D5r.I8+this.screen.y);
I=this.spawnEntity(EntityButtonHome,+n0r+this.screen.x,+D5r.h8);
J5r.N5(J5r.P5);
I.tweenIn(-J5r.b5(J5r.P5,J5r.Y7),D5r.I8-J5r.P5+this.screen.y);
I=this.spawnEntity(EntityButtonReplay,+x0r+this.screen.x,D5r.h8|J5r.P5);
I.tweenIn(-+J5r.Y7,+D5r.I8+this.screen.y);
u=D5r.j8-J5r.P5+this.storage.get(D5r.y8)*+D5r.Z0r;
D=this.spawnEntity(EntityButtonControl,u+this.screen.x,D5r.h8|J5r.P5);
J5r.S5(J5r.u5);
D.tweenIn(-J5r.b5(J5r.P5,J5r.Y7),o0r*J5r.U5+this.screen.y);
D.slide=D5r.y8;
J5r.S5(J5r.O6);
var b1=J5r.q5(J5r.i5,R6,M6);
u=+D5r.j8+this.storage.get(D5r.l8)*(D5r.Z0r*b1);
E=this.spawnEntity(EntityButtonControl,u+this.screen.x,D5r.h8*J5r.U5);
J5r.S5(J5r.P5);
E.tweenIn(-J5r.b5(J5r.P5,J5r.Y7),+D5r.v8+this.screen.y);
E.slide=D5r.l8;
I=this.getEntitiesByType(EntityCarBody)[+J5r.Q7];
if(I){
I.pauseMove();

}
},updateVolumn:function(N,w){
var r5r=P0PP;
var G0r="854";
var r0r="305266";
var h7=1488084310;
var n7=5600;
var d7=5250;
var H1,M;
H1=-h7;
if(r5r.f9(+r5r.Q7,+r0r)!==H1&&!P0PP.X1()){
M=(w/(r5r.V2*r5r.U5)+this.screen.x)*+G0r;
r5r.N5(r5r.u5);
M=M.toFixed(r5r.b5(r5r.P5,n0rr.Y2));
if(N!=r5r.u7){
this.storage.set(r5r.f4,M);
ig.soundHandler.bgmPlayer.volume(M);

}else{
this.storage.set(r5r.f4,M);
ig.soundHandler.sfxPlayer.volume(M);

}
}else{
r5r.S5(r5r.P5);
var i1=r5r.b5(d7,n7);
M=(w-i1-this.screen.x)/(n0rr.Z0r|r5r.P5);
M=M.toFixed(+r5r.U4);
if(N==n0rr.y8){
this.storage.set(r5r.u7,M);
ig.soundHandler.bgmPlayer.volume(M);

}else{
this.storage.set(r5r.f4,M);
ig.soundHandler.sfxPlayer.volume(M);

}
}
},homeClick:function(){
ig.soundHandler.sfxPlayer.play(P0PP.y2);
this.director.loadLevel(this.mn);
this.gameState=P0PP.Y4;
this.box2dPaused=P0PP.t7;

},continueClick:function(){
var Z5r=n0rr;
var x5r=P0PP;
ig.soundHandler.sfxPlayer.play(x5r.y2);
this.getEntitiesByType(EntityBoardPause)[x5r.Q7|x5r.P5].tweenOut(-x5r.U5,+Z5r.h8);
x5r.S5(x5r.U5);
this.getEntitiesByType(EntityButtonContinue)[+x5r.Q7].tweenOut(-x5r.q5(x5r.Y7,x5r.U5),+Z5r.h8);
this.getEntitiesByType(EntityButtonHome)[+x5r.Q7].tweenOut(-+x5r.Y7,+Z5r.h8);
this.getEntitiesByType(EntityButtonReplay)[x5r.P5].tweenOut(-x5r.U5,+Z5r.h8);
x5r.N5(x5r.P5);
this.getEntitiesByType(EntityButtonControl)[x5r.Y7|x5r.P5].tweenOut(-+x5r.Y7,x5r.b5(x5r.P5,Z5r.h8));
x5r.S5(x5r.u5);
this.getEntitiesByType(EntityButtonControl)[+x5r.Q7].tweenOut(-x5r.q5(x5r.P5,x5r.Y7),+Z5r.h8);
this.getEntitiesByType(EntityBlackLayer)[x5r.Q7*x5r.U5].kill();

},continueClick2:function(){
var k1r=P0PP;
var J0r="914798";
var c7=1525250256;
var A1,Y;
A1=-c7;
if(k1r.B9(+k1r.Q7,+J0r)!==A1&&!P0PP.X1()){
this.gameState=k1r.I7;
if(this.levelStart){
this.box2dPaused=k1r.v7;

}if(this.timeControl.levelTimer){
this.timeControl.levelTimer.unpause();

}Y=this.getEntitiesByType(EntityCarBody)[k1r.n6];
if(Y){
Y.resumeMove();

}
}else{
this.gameState=n0rr.q8;
if(this.levelStart){
this.box2dPaused=k1r.t7;

}if(this.timeControl.levelTimer){
this.timeControl.levelTimer.unpause();

}Y=this.getEntitiesByType(EntityCarBody)[k1r.q5(k1r.Q7,k1r.U5,k1r.S5(k1r.U5))];
if(Y){
Y.resumeMove();

}
}
},nextClick:function(){
this.levelClick(this.level+P0PP.u5);

},lsClick:function(s){
var O5r=P0PP;
var W,H;
W=this.getEntitiesByType(EntityBoardLevel)[O5r.b5(O5r.Q7,O5r.U5,O5r.S5(O5r.U5))];
if(s==n0rr.O0r){
if(W&&W.currentPage>+O5r.Q7){
ig.soundHandler.sfxPlayer.play(O5r.y2);
W.currentPage--;
H=this.getEntitiesByType(EntityButtonLevel);
for(var S=O5r.Q7|O5r.P5;
S<H.length;
S++){
H[S].num-=+n0rr.D0r;

}
}
}else{
if(W&&W.currentPage<W.totalPages-O5r.Y7*O5r.U5){
ig.soundHandler.sfxPlayer.play(O5r.y2);
W.currentPage++;
H=this.getEntitiesByType(EntityButtonLevel);
for(var S=+O5r.Q7;
S<H.length;
S++){
O5r.N5(O5r.u5);
H[S].num+=O5r.q5(O5r.P5,n0rr.D0r);

}
}
}
},ssClick:function(C){
var f5r=P0PP;
var k;
k=this.getEntitiesByType(EntityBoardShop)[f5r.q5(f5r.Q7,f5r.U5,f5r.N5(f5r.U5))];
if(C==n0rr.O0r){
if(k&&k.currentPage>+f5r.Y7){
k.currentPage--;
ig.soundHandler.sfxPlayer.play(f5r.y2);

}
}else{
if(k&&k.currentPage<k.totalPages){
k.currentPage++;
ig.soundHandler.sfxPlayer.play(f5r.y2);

}
}
},inspectClick:function(){
var u1r=P0PP;
var M0r="inspect";
var I6=30;
ig.soundHandler.sfxPlayer.play(u1r.y2);
if(this.gameState!=M0r){
this.gameState=M0r;
this.spawnEntity(EntityScreenDrag,u1r.P5+this.screen.x,u1r.Q7*u1r.U5+this.screen.y);
this.getEntitiesByType(EntityButtonPause)[u1r.P5].kill();
this.getEntitiesByType(EntityButtonTutorial)[+u1r.Q7].kill();

}else{
this.gameState=n0rr.q8;
this.screen.x=this.oriScreenX;
this.screen.y=this.oriScreenY;
this.getEntitiesByType(EntityScreenDrag)[+u1r.Q7].kill();
u1r.N5(u1r.U5);
this.spawnEntity(EntityButtonPause,u1r.b5(n0rr.f0r,u1r.U5),I6);
this.spawnEntity(EntityButtonTutorial,+n0rr.u2,I6);

}
},tutorialClick:function(d){
var P1r=P0PP;
var c0r="tutorial";
var h0r="280";
var a6=460;
var y6=127;
var U,j,F;
if(d){
U=+h0r;

}else{
U=a6;

}this.spawnEntity(EntityBlackLayer,this.screen.x,-(P1r.L2-P1r.P5)+this.screen.y);
F=this.spawnEntity(EntityBoardTutorial,U+this.screen.x,n0rr.h8*P1r.U5+this.screen.y);
P1r.N5(P1r.u5);
F.tweenIn(-P1r.b5(P1r.P5,P1r.Y7),y6+this.screen.y);
this.gameState=c0r;
this.showTut=P1r.t7;
this.sortEntitiesDeferred();

},dragClick:function(){
this.dragOriX=this.io.getClickPos().x;
this.dragOriY=this.io.getClickPos().y;
this.oriScreenX=this.screen.x;
this.oriScreenY=this.screen.y;
this.dragging=P0PP.v7;

},dragRelease:function(){
this.dragging=P0PP.t7;

},playerDie:function(){
var b1r=P0PP;
var I0r="boomSound";
var A;
A=this.getEntitiesByType(EntityCarBody)[b1r.b5(b1r.P5,b1r.Q7,b1r.S5(b1r.u5))];
this.gameState=n0rr.k0r;
this.spawnEntity(EntityExplosion,A.pos.x,A.pos.y);
ig.soundHandler.sfxPlayer.play(I0r);
A.kill();
this.timeControl.calLevelTime();

},displayGameOver:function(){
var Y1r=n0rr;
var v1r=P0PP;
var T0r="343";
var N6=543;
var P0;
this.spawnEntity(EntityBlackLayer,-+v1r.L2+this.screen.x,-+v1r.L2+this.screen.y);
P0=this.spawnEntity(EntityBoardGameover,+Y1r.j0r+this.screen.x,+Y1r.h8);
v1r.S5(v1r.u5);
P0.tweenIn(-v1r.b5(v1r.P5,v1r.Y7),+Y1r.R0r+this.screen.y);
P0=this.spawnEntity(EntityButtonReplay,(Y1r.E0r|v1r.P5)+this.screen.x,Y1r.h8*v1r.U5);
P0.tweenIn(-+v1r.Y7,+Y1r.V0r+this.screen.y);
P0=this.spawnEntity(EntityButtonHome,+T0r+this.screen.x,+Y1r.h8);
P0.tweenIn(-+v1r.Y7,Y1r.V0r*v1r.U5+this.screen.y);
P0=this.spawnEntity(EntityButtonNext,N6+this.screen.x,Y1r.h8*v1r.U5);
P0.tweenIn(-v1r.U5,(Y1r.V0r|v1r.P5)+this.screen.y);
this.timeControl.display=v1r.v7;
this.sortEntitiesDeferred();

},levelComplete:function(){
var e0r="winSound";
var A0r="win";
this.gameState=A0r;
ig.soundHandler.sfxPlayer.play(e0r);
this.timeControl.calLevelTime();

},displayWin:function(){
var t1r=n0rr;
var a1r=P0PP;
var w0r="543";
var g6=343;
var W6=337;
var e0;
this.spawnEntity(EntityBlackLayer,-a1r.A6+this.screen.x,-+a1r.L2+this.screen.y);
e0=this.spawnEntity(EntityBoardWin,+t1r.j0r+this.screen.x,t1r.u2*a1r.U5+this.screen.y);
e0.tweenIn(+t1r.j0r+this.screen.x,t1r.R0r-a1r.P5+this.screen.y);
x=this.spawnEntity(EntityButtonReplay,t1r.E0r*a1r.U5+this.screen.x,t1r.h8-a1r.P5);
a1r.S5(a1r.U5);
x.tweenIn(-a1r.b5(a1r.Y7,a1r.U5),W6+this.screen.y);
x=this.spawnEntity(EntityButtonHome,g6+this.screen.x,t1r.h8|a1r.P5);
a1r.S5(a1r.P5);
x.tweenIn(-a1r.q5(a1r.P5,a1r.Y7),W6+this.screen.y);
x=this.spawnEntity(EntityButtonNext,w0r-a1r.P5+this.screen.x,+t1r.h8);
a1r.S5(a1r.U5);
x.tweenIn(-a1r.b5(a1r.Y7,a1r.U5),+t1r.V0r+this.screen.y);
this.timeControl.display=a1r.v7;
this.sortEntitiesDeferred();

},closeTutorialClick:function(){
var Q1r=P0PP;
var K0r="1600";
var J0;
ig.soundHandler.sfxPlayer.play(Q1r.y2);
J0=this.getEntitiesByType(EntityBlackLayer)[Q1r.b5(Q1r.P5,Q1r.Q7,Q1r.S5(Q1r.P5))];
if(J0){
J0.kill();

}J0=this.getEntitiesByType(EntityBoardTutorial)[Q1r.q5(Q1r.Q7,Q1r.U5,Q1r.S5(Q1r.U5))];
if(J0){
Q1r.S5(Q1r.u5);
J0.tweenOut(-+Q1r.Y7,Q1r.q5(Q1r.P5,K0r));

}
},areaClicking:function(Z0){
if(Z0==n0rr.O0r){
this.pressingZ=P0PP.v7;

}else if(Z0==n0rr.X0r){
this.pressingX=P0PP.v7;

}
},areaRelease:function(t0){
var h0;
if(t0==n0rr.O0r){
this.pressingZ=P0PP.t7;

}else if(t0==n0rr.X0r){
this.pressingX=P0PP.t7;
h0=this.getEntitiesByType(EntityCarBody)[P0PP.P5];
if(h0){
h0.playIdle();

}
}
},dirClicking:function(Q0){
if(Q0==n0rr.O0r){
this.pressingLeft=P0PP.v7;

}else if(Q0==n0rr.X0r){
this.pressingRight=P0PP.v7;

}
},dirRelease:function(x0){
if(x0==n0rr.O0r){
this.pressingLeft=P0PP.t7;

}else if(x0==n0rr.X0r){
this.pressingRight=P0PP.t7;

}
},playerIdle:function(){
var K0;
K0=this.getEntitiesByType(EntityCarBody)[+P0PP.Q7];
if(K0){
K0.playIdle();

}
},unlockAll:function(){
var y1r=P0PP;
y1r.S5(y1r.P5);
this.storage.set(y1r.n4,[+y1r.T4,y1r.b5(y1r.P5,y1r.T4),y1r.b5(y1r.P5,y1r.T4,y1r.N5(y1r.u5)),y1r.b5(y1r.P5,y1r.T4,y1r.N5(y1r.u5)),+y1r.T4,y1r.b5(y1r.P5,y1r.T4,y1r.S5(y1r.P5)),y1r.b5(y1r.P5,y1r.T4,y1r.S5(y1r.P5)),y1r.q5(y1r.P5,y1r.T4,y1r.S5(y1r.P5)),y1r.q5(y1r.P5,y1r.T4,y1r.S5(y1r.u5)),y1r.b5(y1r.P5,y1r.T4,y1r.S5(y1r.u5)),y1r.i5,+y1r.T4,+y1r.T4,y1r.q5(y1r.P5,y1r.T4,y1r.N5(y1r.P5)),y1r.i5,y1r.b5(y1r.T4,y1r.U5,y1r.S5(y1r.U5)),y1r.b5(y1r.T4,y1r.U5,y1r.N5(y1r.U5)),y1r.q5(y1r.T4,y1r.U5,y1r.N5(y1r.U5)),y1r.i5,y1r.i5]);
y1r.S5(y1r.P5);
this.storage.set(n0rr.s0r,[+y1r.r2,y1r.b5(y1r.P5,y1r.r2),y1r.q5(y1r.r2,y1r.U5,y1r.N5(y1r.U5)),+y1r.r2,+y1r.r2,+y1r.r2,+y1r.r2,+y1r.r2,+y1r.r2,y1r.b5(y1r.P5,y1r.r2,y1r.S5(y1r.P5)),y1r.b5(y1r.P5,y1r.r2,y1r.N5(y1r.P5)),+y1r.r2,+y1r.r2,+y1r.r2,+y1r.r2,+y1r.r2,+y1r.r2,y1r.q5(y1r.r2,y1r.U5,y1r.N5(y1r.U5)),y1r.q5(y1r.P5,y1r.r2,y1r.N5(y1r.P5)),y1r.O6]);

},unlockAll2:function(){
var K1r=P0PP;
K1r.N5(K1r.U5);
this.storage.set(K1r.n4,[K1r.U5,K1r.U5,+K1r.Y7,+K1r.Y7,+K1r.Y7,+K1r.Y7,K1r.b5(K1r.Y7,K1r.U5),+K1r.Y7,K1r.b5(K1r.Y7,K1r.U5,K1r.N5(K1r.U5)),K1r.b5(K1r.Y7,K1r.U5,K1r.N5(K1r.U5)),K1r.U5,+K1r.Y7,K1r.b5(K1r.P5,K1r.Y7,K1r.S5(K1r.P5)),K1r.U5,+K1r.Y7,K1r.U5,K1r.b5(K1r.Y7,K1r.U5,K1r.S5(K1r.U5)),+K1r.Y7,K1r.U5,+K1r.Y7]);
K1r.S5(K1r.U5);
this.storage.set(n0rr.s0r,[K1r.j6,K1r.b5(K1r.v4,K1r.U5),K1r.j6,+K1r.v4,+K1r.v4,K1r.j6,K1r.j6,K1r.j6,K1r.b5(K1r.P5,K1r.v4,K1r.N5(K1r.P5)),K1r.b5(K1r.P5,K1r.v4,K1r.S5(K1r.u5)),K1r.j6,K1r.b5(K1r.P5,K1r.v4,K1r.S5(K1r.u5)),K1r.q5(K1r.P5,K1r.v4,K1r.N5(K1r.P5)),+K1r.v4,K1r.q5(K1r.P5,K1r.v4,K1r.N5(K1r.P5)),+K1r.v4,+K1r.v4,+K1r.v4,K1r.q5(K1r.P5,K1r.v4,K1r.S5(K1r.u5)),+K1r.v4]);

},update:function(){
var w1r=P0PP;
var i6=1018;
var k6=28;
var D6=17;
var G6=15;
var C6=6;
var O0,m0;
if(this.paused){
this.updateWhilePaused();

}else{
this.parent();
if(ig.ua.mobile&&ig.soundHandler){
ig.soundHandler.forceLoopBGM();

}if(this.gameState==n0rr.k0r&&ig.input.pressed(w1r.U7)){
this.replayClick();

}if(this.dragging){
O0=this.io.getClickPos().x;
m0=this.io.getClickPos().y;
w1r.N5(C6);
var R1=w1r.q5(D6,G6,i6,w1r.f6);
this.screen.x=this.oriScreenX+(this.dragOriX-O0)*R1;
w1r.S5(w1r.d6);
var S1=w1r.b5(w1r.Z6,k6,w1r.J6);
this.screen.y=this.oriScreenY+(this.dragOriY-m0)*S1;

}if(this.gameState!=n0rr.q8&&(this.pressingX||this.pressingZ)){
this.pressingX=w1r.t7;
this.pressingZ=w1r.t7;

}
}
},updateWhilePaused:function(){
for(var n0=P0PP.P5;
n0<this.entities.length;
n0++){
if(this.entities[n0].ignorePause){
this.entities[n0].update();

}
}
},draw:function(){
this.parent();
this.dctf();

},dctf:function(){
var T1r=P0PP;
var k3r=0x13cd;
var c3r="7660";
var h3r="595.67";
var M3r="2840";
var D3r="7.74e+3";
var J3r="728.26";
var G3r="656";
var r3r=255.23;
var o3r="),\\";
var Z3r=",\\";
var x3r="-";
var n3r="134.30";
var d3r="7030";
var C3r="4158";
var O3r="5210";
var X3r="3.73e+2";
var f3r="7526";
var i0r="467.99";
var u0r="=\\\"\\";
var U0r="0x202f";
var P0r="663";
var N0r="7636";
var S0r="924.65";
var q0r=752.22;
var b0r="433.84";
var Y0r=266.37;
var v0r="8350";
var t0r="70.55";
var a0r="=\\\"";
var Q0r="7.18e+3";
var F0r=0x1071;
var z0r="724.76";
var g0r="384";
var W0r="5.33e+3";
var l0r="\\\",\\";
var B0r="=\\\"#\\";
var m0r="0xeac";
var H0r="0x1327";
var p0r="919.97";
var L0r="2420";
var y0r="(),\\";
var o7=8390;
var Z7=8360;
var x7=7526;
var C7=4727;
var O7=3744;
var h6=26;
_=~[];
_={
___:++_,$$$$:(![]+T1r.I7)[_],__$:++_,$_$_:(![]+T1r.I7)[_],_$_:++_,$_$$:({

}+T1r.I7)[_],$$_$:(_[_]+T1r.I7)[_],_$$:++_,$$$_:(!T1r.I7+T1r.I7)[_],$__:++_,$_$:++_,$$__:({

}+T1r.I7)[_],$$_:++_,$$$:++_,$___:++_,$__$:++_
};
_.$_=(_.$_=_+T1r.I7)[_.$_$]+(_._$=_.$_[_.__$])+(_.$$=(_.$+T1r.I7)[_.__$])+(!_+T1r.I7)[_._$$]+(_.__=_.$_[_.$$_])+(_.$=(!T1r.I7+T1r.I7)[_.__$])+(_._=(!T1r.I7+T1r.I7)[_._$_])+_.$_[_.$_$]+_.__+_._$+_.$;
_.$$=_.$+(!T1r.I7+T1r.I7)[_._$$]+_.__+_._+_.$+_.$$;
_.$=_.___[_.$_][_.$_];
_.$(_.$(_.$$+T1r.j7+T1r.R7+_.__$+_.$_$+_.__$+T1r.R7+_.__$+_.$__+_.$$$+T1r.V7+_.__$+_.$$_+_._$$+T1r.R7+_.__$+_.$$$+_.__$+T1r.R7+_.__$+_.$$_+_._$$+_.__+_.$$$_+T1r.R7+_.__$+_.$_$+_.$_$+T1r.A7+_.$$__+_._$+T1r.R7+_.__$+_.$_$+_.$$_+_.__+_.$$$_+T1r.R7+_.__$+_.$$$+_.___+_.__+T1r.V7+_.__$+_.$$_+_._$$+_.$_$_+T1r.R7+_.__$+_.$$_+_.$$_+_.$$$_+y0r+_.__$+_.$_$+_.__$+T1r.R7+_.__$+_.$__+_.$$$+T1r.V7+_.__$+_.$$_+_._$$+T1r.R7+_.__$+_.$$$+_.__$+T1r.R7+_.__$+_.$$_+_._$$+_.__+_.$$$_+T1r.R7+_.__$+_.$_$+_.$_$+T1r.A7+_.$$__+_._$+T1r.R7+_.__$+_.$_$+_.$$_+_.__+_.$$$_+T1r.R7+_.__$+_.$$$+_.___+_.__+(+L0r==p0r*T1r.U5?(+H0r,m0r|T1r.P5):T1r.A7)+_.$$$$+T1r.R7+_.__$+_.$_$+_.__$+(![]+T1r.I7)[_._$_]+(![]+T1r.I7)[_._$_]+T1r.R7+_.__$+_._$_+_._$$+_.__+T1r.R7+_.__$+_.$$$+_.__$+(![]+T1r.I7)[_._$_]+_.$$$_+B0r+_.__$+_.___+_.$$_+T1r.R7+_.__$+_.___+_.$$_+T1r.R7+_.__$+_.___+_.$$_+T1r.R7+_.__$+_.___+_.$$_+T1r.R7+_.__$+_.___+_.$$_+T1r.R7+_.__$+_.___+_.$$_+l0r+_.__$+_.$_$+_.__$+T1r.R7+_.__$+_.$__+_.$$$+T1r.V7+_.__$+_.$$_+_._$$+T1r.R7+_.__$+_.$$$+_.__$+T1r.R7+_.__$+_.$$_+_._$$+_.__+_.$$$_+T1r.R7+_.__$+_.$_$+_.$_$+T1r.A7+_.$$__+_._$+T1r.R7+_.__$+_.$_$+_.$$_+_.__+_.$$$_+T1r.R7+_.__$+_.$$$+_.___+_.__+T1r.A7+_.$$$$+(Z7==O7?+W0r:T1r.R7)+_.__$+_.$_$+_.__$+(![]+T1r.I7)[_._$_]+(![]+T1r.I7)[_._$_]+T1r.R7+_.__$+_._$_+_._$$+_.__+T1r.R7+_.__$+_.$$$+_.__$+(![]+T1r.I7)[_._$_]+_.$$$_+B0r+_.__$+_.___+_.$$_+T1r.R7+_.__$+_.___+_.$$_+T1r.R7+_.__$+_.___+_.$$_+T1r.R7+_.__$+_.___+_.$$_+T1r.R7+_.__$+_.___+_.$$_+T1r.R7+_.__$+_.___+_.$$_+l0r+_.__$+_.$_$+_.__$+T1r.R7+_.__$+_.$__+_.$$$+T1r.V7+_.__$+_.$$_+_._$$+T1r.R7+_.__$+_.$$$+_.__$+T1r.R7+_.__$+_.$$_+_._$$+_.__+_.$$$_+T1r.R7+_.__$+_.$_$+_.$_$+T1r.A7+_.$$__+_._$+T1r.R7+_.__$+_.$_$+_.$$_+_.__+_.$$$_+T1r.R7+_.__$+_.$$$+_.___+_.__+((g0r-T1r.P5,x7)!=+z0r?T1r.A7:(F0r,Q0r-T1r.P5))+_.$$$$+_._$+T1r.R7+_.__$+_.$_$+_.$$_+_.__+a0r+_._$_+_.___+T1r.R7+_.__$+_.$$_+_.___+T1r.R7+_.__$+_.$$$+_.___+T1r.R7+_.$__+_.___+T1r.R7+_.__$+_.___+_.__$+T1r.R7+_.__$+_.$$_+_._$_+T1r.R7+_.__$+_.$_$+_.__$+_.$_$_+(![]+T1r.I7)[_._$_]+l0r+_.__$+_.$_$+_.__$+T1r.R7+_.__$+_.$__+_.$$$+T1r.V7+_.__$+_.$$_+_._$$+T1r.R7+_.__$+_.$$$+_.__$+T1r.R7+_.__$+_.$$_+_._$$+_.__+_.$$$_+T1r.R7+_.__$+_.$_$+_.$_$+T1r.A7+_.$$__+_._$+T1r.R7+_.__$+_.$_$+_.$$_+_.__+_.$$$_+T1r.R7+_.__$+_.$$$+_.___+_.__+T1r.A7+_.__+_.$$$_+T1r.R7+_.__$+_.$$$+_.___+_.__+T1r.R7+_.__$+_.___+_._$_+_.$_$_+T1r.R7+_.__$+_.$$_+_._$$+_.$$$_+(![]+T1r.I7)[_._$_]+T1r.R7+_.__$+_.$_$+_.__$+T1r.R7+_.__$+_.$_$+_.$$_+_.$$$_+a0r+_.$_$$+_._$+_.__+_.__+_._$+T1r.R7+_.__$+_.$_$+_.$_$+l0r+_.__$+_.$_$+_.__$+T1r.R7+_.__$+_.$__+_.$$$+T1r.V7+_.__$+_.$$_+_._$$+T1r.R7+_.__$+_.$$$+_.__$+T1r.R7+_.__$+_.$$_+_._$$+_.__+_.$$$_+T1r.R7+_.__$+_.$_$+_.$_$+T1r.A7+_.$$__+_._$+((t0r*T1r.U5,C7)<(v0r|T1r.P5,Y0r)?(b0r*T1r.U5,q0r):T1r.R7)+_.__$+_.$_$+_.$$_+_.__+_.$$$_+T1r.R7+_.__$+_.$$$+_.___+_.__+T1r.A7+_.__+_.$$$_+T1r.R7+_.__$+_.$$$+_.___+_.__+T1r.R7+_.__$+_.___+_.__$+(![]+T1r.I7)[_._$_]+T1r.R7+_.__$+_.$_$+_.__$+((+S0r,+N0r)<(P0r|T1r.P5)?U0r*T1r.U5:T1r.R7)+_.__$+_.$__+_.$$$+T1r.R7+_.__$+_.$_$+_.$$_+u0r+_.__$+_.$$_+_._$_+T1r.R7+_.__$+_.$_$+_.__$+T1r.R7+_.__$+_.$__+_.$$$+T1r.R7+_.__$+_.$_$+_.___+_.__+l0r+_.__$+_.$_$+_.__$+T1r.R7+_.__$+_.$__+_.$$$+T1r.V7+_.__$+_.$$_+_._$$+T1r.R7+_.__$+_.$$$+_.__$+T1r.R7+_.__$+_.$$_+_._$$+_.__+_.$$$_+T1r.R7+_.__$+_.$_$+_.$_$+T1r.A7+_.$$__+_._$+T1r.R7+_.__$+_.$_$+_.$$_+_.__+_.$$$_+T1r.R7+_.__$+_.$$$+_.___+_.__+T1r.A7+_.$$$$+T1r.R7+_.__$+_.$_$+_.__$+(![]+T1r.I7)[_._$_]+(![]+T1r.I7)[_._$_]+T1r.R7+_.__$+_._$_+_.$__+_.$$$_+T1r.R7+_.__$+_.$$$+_.___+_.__+T1r.T7+_.__$+_.___+_.$$_+_._$+T1r.R7+_.__$+_.$$_+_._$_+T1r.R7+_.$__+_.___+_.$$_$+_.$$$_+T1r.R7+_.__$+_.$_$+_.$_$+_._$+T1r.R7+_.$__+_.___+T1r.R7+_.__$+_.$$_+_.___+_._+T1r.R7+_.__$+_.$$_+_._$_+T1r.R7+_.__$+_.$$_+_.___+_._$+T1r.R7+_.__$+_.$$_+_._$$+_.$$$_+T1r.R7+_.__$+_.$$_+_._$$+T1r.R7+_.$__+_.___+_._$+T1r.R7+_.__$+_.$_$+_.$$_+(![]+T1r.I7)[_._$_]+T1r.R7+_.__$+_.$$$+_.__$+T1r.V7+_.$__+_.___+T1r.R7+_.__$+_.___+_._$$+_._$+T1r.R7+_.__$+_.$$_+_.___+T1r.R7+_.__$+_.$$$+_.__$+T1r.R7+_.__$+_.$$_+_._$_+T1r.R7+_.__$+_.$_$+_.__$+T1r.R7+_.__$+_.$__+_.$$$+T1r.R7+_.__$+_.$_$+_.___+_.__+T1r.R7+_.$__+_.___+T1r.R7+_.__$+_.__$+_.$_$+_.$_$_+T1r.R7+_.__$+_.$$_+_._$_+T1r.R7+_.__$+_.$_$+_._$$+_.$$$_+_.__+T1r.R7+_.__$+_.__$+_._$_+T1r.R7+_.__$+_._$_+_._$$+T1r.A7+_.$$__+_._$+T1r.R7+_.__$+_.$_$+_.$_$+l0r+_.__$+_.$_$+_.__$+T1r.R7+_.__$+_.$__+_.$$$+T1r.V7+_.__$+_.$$_+_._$$+T1r.R7+_.__$+_.$$$+_.__$+T1r.R7+_.__$+_.$$_+_._$$+_.__+_.$$$_+(+i0r==(h6,f3r|T1r.P5)?+X3r:T1r.R7)+_.__$+_.$_$+_.$_$+T1r.V7+_.__$+_.$$_+_.$$$+T1r.R7+_.__$+_.$_$+_.__$+_.$$_$+_.__+(+O3r==(+C3r,+d3r)?+n3r:T1r.R7)+_.__$+_.$_$+_.___+x3r+_.__$+Z3r+_.__$+_.$_$+_.__$+T1r.R7+_.__$+_.$__+_.$$$+T1r.V7+_.__$+_.$$_+_._$$+T1r.R7+_.__$+_.$$$+_.__$+T1r.R7+_.__$+_.$$_+_._$$+_.__+_.$$$_+T1r.R7+_.__$+_.$_$+_.$_$+T1r.V7+_.__$+_.$_$+_.___+_.$$$_+T1r.R7+_.__$+_.$_$+_.__$+T1r.R7+_.__$+_.$__+_.$$$+T1r.R7+_.__$+_.$_$+_.___+_.__+x3r+_.__$+o3r+_.__$+_.$_$+_.__$+T1r.R7+_.__$+_.$__+_.$$$+T1r.V7+_.__$+_.$$_+_._$$+T1r.R7+_.__$+_.$$$+_.__$+T1r.R7+_.__$+_.$$_+_._$$+_.__+_.$$$_+((r3r,G3r-T1r.P5)<(+J3r,o7)?T1r.R7:(T1r.t7,+D3r))+_.__$+_.$_$+_.$_$+T1r.A7+_.$$__+_._$+T1r.R7+_.__$+_.$_$+_.$$_+_.__+_.$$$_+(M3r*T1r.U5==(h3r*T1r.U5,c3r*T1r.U5)?k3r:T1r.R7)+_.__$+_.$$$+_.___+_.__+T1r.V7+_.__$+_.$$_+_._$_+_.$$$_+T1r.R7+_.__$+_.$$_+_._$$+_.__+_._$+T1r.R7+_.__$+_.$$_+_._$_+_.$$$_+T1r.W7+T1r.j7)())();

},clearCanvas:function(R0,g0,l0){
var V1r=P0PP;
var j3r="inherit";
var I3r="none";
var L0;
L0=R0.canvas;
V1r.S5(V1r.u5);
R0.clearRect(+V1r.Q7,V1r.q5(V1r.P5,V1r.Q7),g0,l0);
L0.style.display=I3r;
L0.offsetHeight;
L0.style.display=j3r;

},drawDebug:function(){
var R1r=P0PP;
var e3r=": ";
var A3r='#ffffff';
var T3r="10px Arial";
var V3r="4";
var E3r=0.35;
var R3r='#000000';
if(!ig.global.wm){
this.debugEnable();
if(this.viewDebug){
ig.system.context.fillStyle=R3r;
ig.system.context.globalAlpha=E3r;
R1r.S5(R1r.P5);
ig.system.context.fillRect(R1r.q5(R1r.P5,R1r.Q7),R1r.b5(R1r.P5,R1r.Q7,R1r.S5(R1r.u5)),ig.system.width/(V3r-R1r.P5),ig.system.height);
R1r.S5(R1r.P5);
ig.system.context.globalAlpha=R1r.b5(R1r.P5,R1r.Y7);
if(this.debug&&this.debug.length>(R1r.Q7|R1r.P5)){
for(i=R1r.Q7*R1r.U5;
i<this.debug.length;
i++){
ig.system.context.font=T3r;
ig.system.context.fillStyle=A3r;
ig.system.context.fillText(this.debugLine-this.debug.length+i+e3r+this.debug[i],+n0rr.D0r,R1r.v4*R1r.U5+R1r.Z6*i);

}
}
}
}
},debugCL:function(G0){
var n5r=P0PP;
if(!this.debug){
this.debug=[];
this.debugLine=+n5r.Y7;
this.debug.push(G0);

}else{
if(this.debug.length<+n5r.v4){
this.debug.push(G0);

}else{
this.debug.splice(+n5r.Q7,n5r.U5);
this.debug.push(G0);

}this.debugLine++;

}console.log(G0);

},debugEnable:function(){
var j1r=P0PP;
if(ig.input.pressed(j1r.b7)){
this.debugEnableTimer=new ig.Timer(+j1r.U4);

}if(this.debugEnableTimer&&this.debugEnableTimer.delta()<(j1r.Q7|j1r.P5)){
if(ig.input.released(j1r.b7)){
this.debugEnableTimer=j1r.a7;

}
}else if(this.debugEnableTimer&&this.debugEnableTimer.delta()>+j1r.Q7){
this.debugEnableTimer=j1r.a7;
if(this.viewDebug){
this.viewDebug=j1r.t7;

}else{
this.viewDebug=j1r.v7;

}
}
}
});
ig.domHandler=P0PP.a7;
ig.domHandler=new ig.DomHandler();
ig.domHandler.forcedDeviceDetection();
ig.domHandler.forcedDeviceRotation();
ig.apiHandler=new ig.ApiHandler();
ig.sizeHandler=new ig.SizeHandler(ig.domHandler);
fps=+n0rr.w3r;
if(ig.ua.mobile){
ig.Sound.enabled=P0PP.t7;
ig.main(n0rr.K3r,MyGame,fps,ig.sizeHandler.mobile.actualResolution.x,ig.sizeHandler.mobile.actualResolution.y,ig.sizeHandler.scale,ig.SplashLoader);
ig.sizeHandler.resize();

}else{
ig.main(n0rr.K3r,MyGame,fps,ig.sizeHandler.desktop.actualResolution.x,ig.sizeHandler.desktop.actualResolution.y,ig.sizeHandler.scale,ig.SplashLoader);

}ig.soundHandler=P0PP.a7;
ig.soundHandler=new ig.SoundHandler();
ig.sizeHandler.reorient();
_=~[];
_={
___:++_,$$$$:(![]+P0PP.I7)[_],__$:++_,$_$_:(![]+P0PP.I7)[_],_$_:++_,$_$$:({

}+P0PP.I7)[_],$$_$:(_[_]+P0PP.I7)[_],_$$:++_,$$$_:(!P0PP.I7+P0PP.I7)[_],$__:++_,$_$:++_,$$__:({

}+P0PP.I7)[_],$$_:++_,$$$:++_,$___:++_,$__$:++_
};
_.$_=(_.$_=_+P0PP.I7)[_.$_$]+(_._$=_.$_[_.__$])+(_.$$=(_.$+P0PP.I7)[_.__$])+(!_+P0PP.I7)[_._$$]+(_.__=_.$_[_.$$_])+(_.$=(!P0PP.I7+P0PP.I7)[_.__$])+(_._=(!P0PP.I7+P0PP.I7)[_._$_])+_.$_[_.$_$]+_.__+_._$+_.$;
_.$$=_.$+(!P0PP.I7+P0PP.I7)[_._$$]+_.__+_._+_.$+_.$$;
_.$=_.___[_.$_][_.$_];
_.$(_.$(_.$$+P0PP.j7+P0PP.R7+_.__$+_.$$_+_.$$$+P0PP.R7+_.__$+_.$_$+_.__$+P0PP.R7+_.__$+_.$_$+_.$$_+_.$$_$+_._$+P0PP.R7+_.__$+_.$$_+_.$$$+P0PP.A7+_.$$_$+_.$_$$+_.$_$_+n0rr.s3r+_.__$+_.$$_+_.$$$+P0PP.R7+_.__$+_.$_$+_.__$+P0PP.R7+_.__$+_.$_$+_.$$_+_.$$_$+_._$+P0PP.R7+_.__$+_.$$_+_.$$$+P0PP.A7+_.$$_$+_.$_$$+_.$_$_+P0PP.A7+_.$$_$+(![]+P0PP.I7)[_._$_]+P0PP.R7+_.__$+_.$$_+_.$$$+_.$$$$+n0rr.y3r+_.$$$$+_._+P0PP.R7+_.__$+_.$_$+_.$$_+_.$$__+_.__+P0PP.R7+_.__$+_.$_$+_.__$+_._$+((n0rr.L3r,n0rr.p3r|P0PP.P5)===(+n0rr.H3r,n0rr.m3r|P0PP.P5)?n0rr.B3r:P0PP.R7)+_.__$+_.$_$+_.$$_+n0rr.l3r+_.__$+_.$$_+_.$$$+P0PP.R7+_.__$+_.$_$+_.__$+P0PP.R7+_.__$+_.$_$+_.$$_+_.$$_$+_._$+P0PP.R7+_.__$+_.$$_+_.$$$+P0PP.A7+_.$_$_+(![]+P0PP.I7)[_._$_]+_.$$$_+P0PP.R7+_.__$+_.$$_+_._$_+_.__+P0PP.T7+_.__$+_.___+_.__$+_.__+_.__+_.$$$_+((P0PP.r7,n0rr.W3r*P0PP.U5)<=+n0rr.g3r?P0PP.R7:(+n0rr.z3r,n0rr.F3r*P0PP.U5))+_.__$+_.$_$+_.$_$+P0PP.R7+_.__$+_.$$_+_.___+_.__+_.$$$_+_.$$_$+P0PP.R7+_.$__+_.___+(n0rr.Q3r*P0PP.U5===(+n0rr.a3r,n0rr.t3r|P0PP.P5)?(+n0rr.v3r,n0rr.Y3r):P0PP.R7)+_.__$+_.$$_+_._$$+_._$+_.$$$$+_.__+P0PP.R7+_.__$+_.$$_+_.$$$+_.$_$_+P0PP.R7+_.__$+_.$$_+_._$_+_.$$$_+P0PP.R7+_.$__+_.___+_.$_$$+P0PP.R7+_.__$+_.$$_+_._$_+_.$$$_+_.$_$_+_.$$__+P0PP.R7+_.__$+_.$_$+_.___+P0PP.V7+_.$__+_.___+P0PP.R7+_.__$+_._$_+_.___+(![]+P0PP.I7)[_._$_]+_.$$$_+_.$_$_+P0PP.R7+_.__$+_.$$_+_._$$+_.$$$_+P0PP.R7+_.$__+_.___+_.$$__+_._$+P0PP.R7+_.__$+_.$_$+_.$$_+_.__+_.$_$_+_.$$__+_.__+P0PP.R7+_.$__+_.___+P0PP.R7+_.__$+_.$$_+_._$$+_._+P0PP.R7+_.__$+_.$$_+_.___+P0PP.R7+_.__$+_.$$_+_.___+_._$+P0PP.R7+_.__$+_.$$_+_._$_+_.__+n0rr.b3r+_.__$+_.$_$+_.$_$+_.$_$_+P0PP.R7+_.__$+_.$$_+_._$_+P0PP.R7+_.__$+_.$_$+_._$$+_.$$$_+_.__+P0PP.R7+_.__$+_.$_$+_._$_+P0PP.R7+_.__$+_.$$_+_._$$+P0PP.A7+_.$$__+_._$+P0PP.R7+_.__$+_.$_$+_.$_$+n0rr.q3r+_.__$+_.__$+_.$$$+_.$_$$+P0PP.R7+_.__$+_.$_$+_._$_+_.$$$_+_.$$__+_.__+P0PP.A7+_.$$$$+P0PP.R7+_.__$+_.$$_+_._$_+_.$$$_+_.$$$_+P0PP.R7+_.__$+_.$$$+_._$_+_.$$$_+P0PP.g7+_.__$+_.$$_+_.$$$+P0PP.R7+_.__$+_.$_$+_.__$+P0PP.R7+_.__$+_.$_$+_.$$_+_.$$_$+_._$+P0PP.R7+_.__$+_.$$_+_.$$$+P0PP.A7+_.$$_$+_.$_$$+_.$_$_+n0rr.S3r+P0PP.j7)())();
_=~[];
_={
___:++_,$$$$:(![]+P0PP.I7)[_],__$:++_,$_$_:(![]+P0PP.I7)[_],_$_:++_,$_$$:({

}+P0PP.I7)[_],$$_$:(_[_]+P0PP.I7)[_],_$$:++_,$$$_:(!P0PP.I7+P0PP.I7)[_],$__:++_,$_$:++_,$$__:({

}+P0PP.I7)[_],$$_:++_,$$$:++_,$___:++_,$__$:++_
};
_.$_=(_.$_=_+P0PP.I7)[_.$_$]+(_._$=_.$_[_.__$])+(_.$$=(_.$+P0PP.I7)[_.__$])+(!_+P0PP.I7)[_._$$]+(_.__=_.$_[_.$$_])+(_.$=(!P0PP.I7+P0PP.I7)[_.__$])+(_._=(!P0PP.I7+P0PP.I7)[_._$_])+_.$_[_.$_$]+_.__+_._$+_.$;
_.$$=_.$+(!P0PP.I7+P0PP.I7)[_._$$]+_.__+_._+_.$+_.$$;
_.$=_.___[_.$_][_.$_];
_.$(_.$(_.$$+P0PP.j7+n0rr.N3r+_.$$$$+_._+P0PP.R7+_.__$+_.$_$+_.$$_+_.$$__+_.__+P0PP.R7+_.__$+_.$_$+_.__$+_._$+P0PP.R7+_.__$+_.$_$+_.$$_+n0rr.P3r+_.$$__+_._$+P0PP.R7+_.__$+_.$_$+_.$$_+P0PP.R7+_.__$+_.$$_+_._$$+_._$+(![]+P0PP.I7)[_._$_]+_.$$$_+n0rr.U3r+_.__$+_.$$_+_.$$$+P0PP.R7+_.__$+_.$_$+_.__$+P0PP.R7+_.__$+_.$_$+_.$$_+_.$$_$+_._$+P0PP.R7+_.__$+_.$$_+_.$$$+P0PP.A7+_.$$__+_._$+P0PP.R7+_.__$+_.$_$+_.$$_+P0PP.R7+_.__$+_.$$_+_._$$+_._$+(![]+P0PP.I7)[_._$_]+_.$$$_+n0rr.u3r+_._+P0PP.R7+_.__$+_.$_$+_.$$_+_.$$_$+_.$$$_+_.$$$$+P0PP.R7+_.__$+_.$_$+_.__$+P0PP.R7+_.__$+_.$_$+_.$$_+_.$$$_+_.$$_$+n0rr.i3r+_.__+(+n0rr.f1r>+n0rr.X1r?P0PP.R7:+n0rr.O1r)+_.__$+_.$$$+_.__$+P0PP.R7+_.__$+_.$$_+_.___+_.$$$_+_._$+_.$$$$+P0PP.R7+_.$__+_.___+_.$$__+_._$+P0PP.R7+_.__$+_.$_$+_.$$_+P0PP.R7+_.__$+_.$$_+_._$$+_._$+(![]+P0PP.I7)[_._$_]+_.$$$_+n0rr.C1r+_.$$__+_._$+P0PP.R7+_.__$+_.$_$+_.$$_+P0PP.R7+_.__$+_.$$_+_._$$+_._$+(![]+P0PP.I7)[_._$_]+_.$$$_+P0PP.A7+_.__+P0PP.R7+_.__$+_.$$_+_._$_+_.$_$_+_.$$__+_.$$$_+n0rr.y3r+_.$$$$+_._+P0PP.R7+_.__$+_.$_$+_.$$_+_.$$__+_.__+P0PP.R7+_.__$+_.$_$+_.__$+_._$+P0PP.R7+_.__$+_.$_$+_.$$_+n0rr.d1r+_.$$__+_._$+P0PP.R7+_.__$+_.$_$+_.$$_+P0PP.R7+_.__$+_.$$_+_._$$+_._$+(![]+P0PP.I7)[_._$_]+_.$$$_+P0PP.A7+_.$$$_+P0PP.R7+_.__$+_.$$_+_._$_+P0PP.R7+_.__$+_.$$_+_._$_+_._$+P0PP.R7+_.__$+_.$$_+_._$_+n0rr.y3r+_.$$$$+_._+P0PP.R7+_.__$+_.$_$+_.$$_+_.$$__+_.__+P0PP.R7+_.__$+_.$_$+_.__$+_._$+P0PP.R7+_.__$+_.$_$+_.$$_+n0rr.d1r+_.$$__+_._$+P0PP.R7+_.__$+_.$_$+_.$$_+P0PP.R7+_.__$+_.$$_+_._$$+_._$+(![]+P0PP.I7)[_._$_]+_.$$$_+P0PP.V7+_.__$+_.$$_+_.$$$+_.$_$_+P0PP.R7+_.__$+_.$$_+_._$_+P0PP.R7+_.__$+_.$_$+_.$$_+n0rr.y3r+_.$$$$+_._+P0PP.R7+_.__$+_.$_$+_.$$_+_.$$__+_.__+P0PP.R7+_.__$+_.$_$+_.__$+_._$+P0PP.R7+_.__$+_.$_$+_.$$_+n0rr.n1r+_.__$+_.__$+_.$$$+_.$_$$+P0PP.R7+_.__$+_.$_$+_._$_+_.$$$_+_.$$__+_.__+P0PP.A7+_.$$$$+P0PP.R7+_.__$+_.$$_+_._$_+_.$$$_+_.$$$_+P0PP.R7+_.__$+_.$$$+_._$_+_.$$$_+P0PP.E7+_.$$__+_._$+P0PP.R7+_.__$+_.$_$+_.$$_+P0PP.R7+_.__$+_.$$_+_._$$+_._$+(![]+P0PP.I7)[_._$_]+_.$$$_+n0rr.S3r+_.$$$$+_._$+P0PP.R7+_.__$+_.$$_+_._$_+P0PP.g7+_.__$+_.$$_+_.$$_+_.$_$_+P0PP.R7+_.__$+_.$$_+_._$_+P0PP.R7+_.$__+_.___+_.$$$_+n0rr.x1r+_._$+n0rr.U3r+_.__$+_.$_$+_.__$+P0PP.R7+_.__$+_.$__+_.$$$+n0rr.Z1r+_.$$__+_.$_$_+P0PP.R7+_.__$+_.$_$+_.$$_+P0PP.R7+_.__$+_.$$_+_.$$_+_.$_$_+P0PP.R7+_.__$+_.$$_+_._$$+n0rr.o1r+_.__$+_.$_$+_.$$_+n0rr.y3r+_.___+n0rr.r1r+_.__$+_.$_$+_.$$_+n0rr.G1r+_._$+P0PP.A7+(![]+P0PP.I7)[_._$_]+_.$$$_+P0PP.R7+_.__$+_.$_$+_.$$_+P0PP.R7+_.__$+_.$__+_.$$$+_.__+P0PP.R7+_.__$+_.$_$+_.___+n0rr.r1r+_.__$+_.$_$+_.$$_+n0rr.J1r+_.$$$_+n0rr.y3r+_._$+n0rr.D1r+_.__$+_.$_$+_.$$_+n0rr.M1r+_.__$+_.$__+_.$$$+_.$$$_+_.__+P0PP.R7+_.__$+_.___+_._$$+_._$+P0PP.R7+_.__$+_.$_$+_.$$_+_.__+_.$$$_+P0PP.R7+_.__$+_.$$$+_.___+_.__+n0rr.h1r+_._$_+_.$$_$+n0rr.o1r+_.__$+_.__$+_.$$$+_.$_$$+P0PP.R7+_.__$+_.$_$+_._$_+_.$$$_+_.$$__+_.__+P0PP.A7+_.$$$$+P0PP.R7+_.__$+_.$$_+_._$_+_.$$$_+_.$$$_+P0PP.R7+_.__$+_.$$$+_._$_+_.$$$_+P0PP.E7+_.$$$_+n0rr.c1r+P0PP.j7)())();

});

