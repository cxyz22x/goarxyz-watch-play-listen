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
HighScore:"High score",Level:"Level",Paused:"Paused",LevelClear:"Level Cleared",Score:"Points",BonusScore:"Bonus",
TotalScore:"Total",LevelFail:"Level failed",Time:"Time"
},FacebookPostToFeed:{
Title:"Some title",Caption:"Some Caption",Description:"Some description",Link:"http://google.com",Picture:"media/splash/desktop/cover.jpg"
},Results:{
Title:"High score"
}
};
var _SETTINGS={
Ad:{
Mobile:{
Preroll:{
Enabled:!0,Duration:5,Width:300,Height:250,Rotation:{
Enabled:!1,Weight:{
MobileAdInGamePreroll:40,MobileAdInGamePreroll2:40,MobileAdInGamePreroll3:20
}
}
},Header:{
Enabled:!1,Duration:5,Width:320,Height:50,Rotation:{
Enabled:!0,Weight:{
MobileAdInGameHeader:40,MobileAdInGameHeader2:40,MobileAdInGameHeader3:20
}
}
},Footer:{
Enabled:!1,Duration:5,Width:320,Height:50,Rotation:{
Enabled:!0,Weight:{
MobileAdInGameFooter:40,MobileAdInGameFooter2:40,MobileAdInGameFooter3:20
}
}
},End:{
Enabled:!1,
Duration:1,Width:300,Height:250,Rotation:{
Enabled:!0,Weight:{
MobileAdInGameEnd:40,MobileAdInGameEnd2:40,MobileAdInGameEnd3:20
}
}
}
}
},Language:{
Default:"en"
},Branding:{
Splash:{
Enabled:!1
},Logo:{
Enabled:!1,Link:"http://yahoo.com",Width:280,Height:34
}
},MoreGames:{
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
c+b.MobileAdInGamePreroll2,b=d+b.MobileAdInGamePreroll3,g=Math.floor(100*Math.random());
console.log("seed: ",g);
g<=c?this.selectedOverlayName="MobileAdInGamePreroll":g<=d?this.selectedOverlayName="MobileAdInGamePreroll2":g<=b&&(this.selectedOverlayName="MobileAdInGamePreroll3");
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
var b=_SETTINGS.Ad.Mobile.Header.Rotation.Weight,c=b.MobileAdInGameHeader,d=c+b.MobileAdInGameHeader2,b=d+b.MobileAdInGameHeader3,g=Math.floor(100*Math.random());
console.log("seed: ",g);
g<=c?this.selectedOverlayName="MobileAdInGameHeader":g<=d?this.selectedOverlayName="MobileAdInGameHeader2":
g<=b&&(this.selectedOverlayName="MobileAdInGameHeader3");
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
var b=_SETTINGS.Ad.Mobile.Footer.Rotation.Weight,c=b.MobileAdInGameFooter,d=c+b.MobileAdInGameFooter2,b=d+b.MobileAdInGameFooter3,g=Math.floor(100*Math.random());
console.log("seed: ",g);
g<=c?this.selectedOverlayName="MobileAdInGameFooter":g<=d?this.selectedOverlayName="MobileAdInGameFooter2":
g<=b&&(this.selectedOverlayName="MobileAdInGameFooter3");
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
g=Math.floor(100*Math.random());
console.log("seed: ",g);
g<=c?this.selectedOverlayName="MobileAdInGameEnd":g<=d?this.selectedOverlayName="MobileAdInGameEnd2":g<=b&&(this.selectedOverlayName="MobileAdInGameEnd3");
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
function d(E,b,e){
if(e===c&&1===E.nodeType)if(e="data-"+b.replace(ub,"-$1").toLowerCase(),e=E.getAttribute(e),"string"==typeof e){
try{
e="true"===e?!0:"false"===e?!1:"null"===e?null:+e+""===e?+e:vb.test(e)?l.parseJSON(e):e
}catch(q){

}l.data(E,b,e)
}else e=c;
return e
}function g(E){
for(var b in E)if(!("data"===b&&l.isEmptyObject(E[b]))&&"toJSON"!==b)return!1;
return!0
}function f(){
return!1
}function n(){
return!0
}function t(E){
return!E||!E.parentNode||11===E.parentNode.nodeType
}function v(E,
b){
do E=E[b];
while(E&&1!==E.nodeType);
return E
}function x(E,b,c){
b=b||0;
if(l.isFunction(b))return l.grep(E,function(E,l){
return!!b.call(E,l,E)===c
});
if(b.nodeType)return l.grep(E,function(E){
return E===b===c
});
if("string"==typeof b){
var e=l.grep(E,function(E){
return 1===E.nodeType
});
if(Nc.test(b))return l.filter(b,e,!c);
b=l.filter(b,e)
}return l.grep(E,function(E){
return 0<=l.inArray(E,b)===c
})
}function C(E){
var b=jc.split("|");
E=E.createDocumentFragment();
if(E.createElement)for(;
b.length;
)E.createElement(b.pop());

return E
}function I(E,b){
if(1===b.nodeType&&l.hasData(E)){
var c,e,q;
e=l._data(E);
var p=l._data(b,e),m=e.events;
if(m)for(c in delete p.handle,p.events={

},m){
e=0;
for(q=m[c].length;
e<q;
e++)l.event.add(b,c,m[c][e])
}p.data&&(p.data=l.extend({

},p.data))
}
}function D(E,b){
var c;
1===b.nodeType&&(b.clearAttributes&&b.clearAttributes(),b.mergeAttributes&&b.mergeAttributes(E),c=b.nodeName.toLowerCase(),"object"===c?(b.parentNode&&(b.outerHTML=E.outerHTML),l.support.html5Clone&&E.innerHTML&&!l.trim(b.innerHTML)&&
(b.innerHTML=E.innerHTML)):"input"===c&&kc.test(E.type)?(b.defaultChecked=b.checked=E.checked,b.value!==E.value&&(b.value=E.value)):"option"===c?b.selected=E.defaultSelected:"input"===c||"textarea"===c?b.defaultValue=E.defaultValue:"script"===c&&b.text!==E.text&&(b.text=E.text),b.removeAttribute(l.expando))
}function B(E){
return"undefined"!=typeof E.getElementsByTagName?E.getElementsByTagName("*"):"undefined"!=typeof E.querySelectorAll?E.querySelectorAll("*"):[]
}function A(E){
kc.test(E.type)&&(E.defaultChecked=
E.checked)
}function O(E,b){
if(b in E)return b;
for(var l=b.charAt(0).toUpperCase()+b.slice(1),c=b,e=lc.length;
e--;
)if(b=lc[e]+l,b in E)return b;
return c
}function N(E,b){
return E=b||E,"none"===l.css(E,"display")||!l.contains(E.ownerDocument,E)
}function r(E,b){
for(var c,e,q=[],p=0,m=E.length;
p<m;
p++)c=E[p],c.style&&(q[p]=l._data(c,"olddisplay"),b?(!q[p]&&"none"===c.style.display&&(c.style.display=""),""===c.style.display&&N(c)&&(q[p]=l._data(c,"olddisplay",S(c.nodeName)))):(e=ja(c,"display"),!q[p]&&
"none"!==e&&l._data(c,"olddisplay",e)));
for(p=0;
p<m;
p++)if(c=E[p],c.style&&(!b||"none"===c.style.display||""===c.style.display))c.style.display=b?q[p]||"":"none";
return E
}function J(E,b,l){
return(E=Oc.exec(b))?Math.max(0,E[1]-(l||0))+(E[2]||"px"):b
}function M(E,b,c,e){
b=c===(e?"border":"content")?4:"width"===b?1:0;
for(var q=0;
4>b;
b+=2)"margin"===c&&(q+=l.css(E,c+Ca[b],!0)),e?("content"===c&&(q-=parseFloat(ja(E,"padding"+Ca[b]))||0),"margin"!==c&&(q-=parseFloat(ja(E,"border"+Ca[b]+"Width"))||0)):(q+=
parseFloat(ja(E,"padding"+Ca[b]))||0,"padding"!==c&&(q+=parseFloat(ja(E,"border"+Ca[b]+"Width"))||0));
return q
}function P(b,F,c){
var e="width"===F?b.offsetWidth:b.offsetHeight,q=!0,p=l.support.boxSizing&&"border-box"===l.css(b,"boxSizing");
if(0>=e||null==e){
e=ja(b,F);
if(0>e||null==e)e=b.style[F];
if(wb.test(e))return e;
q=p&&(l.support.boxSizingReliable||e===b.style[F]);
e=parseFloat(e)||0
}return e+M(b,F,c||(p?"border":"content"),q)+"px"
}function S(b){
if(Pb[b])return Pb[b];
var F=l("<"+b+">").appendTo(G.body),
c=F.css("display");
F.remove();
if("none"===c||""===c){
Ka=G.body.appendChild(Ka||l.extend(G.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!La||!Ka.createElement)La=(Ka.contentWindow||Ka.contentDocument).document,La.write("<!doctype html><html><body>"),La.close();
F=La.body.appendChild(La.createElement(b));
c=ja(F,"display");
G.body.removeChild(Ka)
}return Pb[b]=c,c
}function U(b,F,c,e){
var q;
if(l.isArray(F))l.each(F,function(F,l){
c||Pc.test(b)?e(b,l):U(b+"["+("object"==typeof l?F:"")+"]",
l,c,e)
});
else if(!c&&"object"===l.type(F))for(q in F)U(b+"["+q+"]",F[q],c,e);
else e(b,F)
}function K(b){
return function(F,c){
"string"!=typeof F&&(c=F,F="*");
var e,q,p=F.toLowerCase().split(qa),m=0,d=p.length;
if(l.isFunction(c))for(;
m<d;
m++)e=p[m],(q=/^\+/.test(e))&&(e=e.substr(1)||"*"),e=b[e]=b[e]||[],e[q?"unshift":"push"](c)
}
}function Y(b,F,l,e,q,p){
q=q||F.dataTypes[0];
p=p||{

};
p[q]=!0;
var m;
q=b[q];
for(var d=0,y=q?q.length:0,g=b===Qb;
d<y&&(g||!m);
d++)m=q[d](F,l,e),"string"==typeof m&&(!g||p[m]?m=c:
(F.dataTypes.unshift(m),m=Y(b,F,l,e,m,p)));
return(g||!m)&&!p["*"]&&(m=Y(b,F,l,e,"*",p)),m
}function Q(b,F){
var e,q,p=l.ajaxSettings.flatOptions||{

};
for(e in F)F[e]!==c&&((p[e]?b:q||(q={

}))[e]=F[e]);
q&&l.extend(!0,b,q)
}function T(){
try{
return new b.XMLHttpRequest
}catch(E){

}
}function aa(){
return setTimeout(function(){
xb=c
},0),xb=l.now()
}function V(b,F,c){
var e,q=0,p=yb.length,m=l.Deferred().always(function(){
delete d.elem
}),d=function(){
for(var F=xb||aa(),F=Math.max(0,y.startTime+y.duration-F),c=1-(F/
y.duration||0),l=0,e=y.tweens.length;
l<e;
l++)y.tweens[l].run(c);
return m.notifyWith(b,[y,c,F]),1>c&&e?F:(m.resolveWith(b,[y]),!1)
},y=m.promise({
elem:b,props:l.extend({

},F),opts:l.extend(!0,{
specialEasing:{

}
},c),originalProperties:F,originalOptions:c,startTime:xb||aa(),duration:c.duration,tweens:[],createTween:function(F,c){
var e=l.Tween(b,y.opts,F,c,y.opts.specialEasing[F]||y.opts.easing);
return y.tweens.push(e),e
},stop:function(F){
for(var c=0,l=F?y.tweens.length:0;
c<l;
c++)y.tweens[c].run(1);
return F?
m.resolveWith(b,[y,F]):m.rejectWith(b,[y,F]),this
}
});
F=y.props;
c=y.opts.specialEasing;
var g,u,f,z;
for(e in F)if(g=l.camelCase(e),u=c[g],f=F[e],l.isArray(f)&&(u=f[1],f=F[e]=f[0]),e!==g&&(F[g]=f,delete F[e]),(z=l.cssHooks[g])&&"expand"in z)for(e in f=z.expand(f),delete F[g],f)e in F||(F[e]=f[e],c[e]=u);
else c[g]=u;
for(;
q<p;
q++)if(e=yb[q].call(y,b,F,y.opts))return e;
var R=y;
l.each(F,function(b,E){
for(var F=(ab[b]||[]).concat(ab["*"]),c=0,l=F.length;
c<l&&!F[c].call(R,b,E);
c++);

});
return l.isFunction(y.opts.start)&&
y.opts.start.call(b,y),l.fx.timer(l.extend(d,{
anim:y,queue:y.opts.queue,elem:b
})),y.progress(y.opts.progress).done(y.opts.done,y.opts.complete).fail(y.opts.fail).always(y.opts.always)
}function m(b,F,c,l,e){
return new m.prototype.init(b,F,c,l,e)
}function u(b,F){
var c,l={
height:b
},e=0;
for(F=F?1:0;
4>e;
e+=2-F)c=Ca[e],l["margin"+c]=l["padding"+c]=b;
return F&&(l.opacity=l.width=b),l
}function H(b){
return l.isWindow(b)?b:9===b.nodeType?b.defaultView||b.parentWindow:!1
}var z,L,G=b.document,W=b.location,e=
b.navigator,p=b.jQuery,s=b.$,q=Array.prototype.push,y=Array.prototype.slice,R=Array.prototype.indexOf,ha=Object.prototype.toString,ia=Object.prototype.hasOwnProperty,ba=String.prototype.trim,l=function(b,F){
return new l.fn.init(b,F,z)
},fa=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,ua=/\S/,qa=/\s+/,zb=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,bb=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Ma=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Ab=/^[\],:{

}\s]*$/,Bb=/(?:^|:|,)(?:\s*\[)+/g,cb=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,
db=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,eb=/^-ms-/,Cb=/-([\da-z])/gi,fb=function(b,F){
return(F+"").toUpperCase()
},Da=function(){
G.addEventListener?(G.removeEventListener("DOMContentLoaded",Da,!1),l.ready()):"complete"===G.readyState&&(G.detachEvent("onreadystatechange",Da),l.ready())
},Na={

};
l.fn=l.prototype={
constructor:l,init:function(b,F,e){
var q,p;
if(!b)return this;
if(b.nodeType)return this.context=this[0]=b,this.length=1,this;
if("string"==typeof b){
"<"===b.charAt(0)&&
">"===b.charAt(b.length-1)&&3<=b.length?q=[null,b,null]:q=bb.exec(b);
if(q&&(q[1]||!F)){
if(q[1])return F=F instanceof l?F[0]:F,p=F&&F.nodeType?F.ownerDocument||F:G,b=l.parseHTML(q[1],p,!0),Ma.test(q[1])&&l.isPlainObject(F)&&this.attr.call(b,F,!0),l.merge(this,b);
if((F=G.getElementById(q[2]))&&F.parentNode){
if(F.id!==q[2])return e.find(b);
this.length=1;
this[0]=F
}return this.context=G,this.selector=b,this
}return!F||F.jquery?(F||e).find(b):this.constructor(F).find(b)
}return l.isFunction(b)?e.ready(b):
(b.selector!==c&&(this.selector=b.selector,this.context=b.context),l.makeArray(b,this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return y.call(this)
},get:function(b){
return null==b?this.toArray():0>b?this[this.length+b]:this[b]
},pushStack:function(b,F,c){
b=l.merge(this.constructor(),b);
return b.prevObject=this,b.context=this.context,"find"===F?b.selector=this.selector+(this.selector?" ":"")+c:F&&(b.selector=this.selector+"."+F+"("+c+")"),b
},each:function(b,
F){
return l.each(this,b,F)
},ready:function(b){
return l.ready.promise().done(b),this
},eq:function(b){
return b=+b,-1===b?this.slice(b):this.slice(b,b+1)
},first:function(){
return this.eq(0)
},last:function(){
return this.eq(-1)
},slice:function(){
return this.pushStack(y.apply(this,arguments),"slice",y.call(arguments).join(","))
},map:function(b){
return this.pushStack(l.map(this,function(F,c){
return b.call(F,c,F)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:q,sort:[].sort,splice:[].splice
};

l.fn.init.prototype=l.fn;
l.extend=l.fn.extend=function(){
var b,F,e,q,p,m,d=arguments[0]||{

},y=1,g=arguments.length,u=!1;
"boolean"==typeof d&&(u=d,d=arguments[1]||{

},y=2);
"object"!=typeof d&&!l.isFunction(d)&&(d={

});
for(g===y&&(d=this,--y);
y<g;
y++)if(null!=(b=arguments[y]))for(F in b)e=d[F],q=b[F],d!==q&&(u&&q&&(l.isPlainObject(q)||(p=l.isArray(q)))?(p?(p=!1,m=e&&l.isArray(e)?e:[]):m=e&&l.isPlainObject(e)?e:{

},d[F]=l.extend(u,m,q)):q!==c&&(d[F]=q));
return d
};
l.extend({
noConflict:function(E){
return b.$===
l&&(b.$=s),E&&b.jQuery===l&&(b.jQuery=p),l
},isReady:!1,readyWait:1,holdReady:function(b){
b?l.readyWait++:l.ready(!0)
},ready:function(b){
if(!(!0===b?--l.readyWait:l.isReady)){
if(!G.body)return setTimeout(l.ready,1);
l.isReady=!0;
!0!==b&&0<--l.readyWait||(L.resolveWith(G,[l]),l.fn.trigger&&l(G).trigger("ready").off("ready"))
}
},isFunction:function(b){
return"function"===l.type(b)
},isArray:Array.isArray||function(b){
return"array"===l.type(b)
},isWindow:function(b){
return null!=b&&b==b.window
},isNumeric:function(b){
return!isNaN(parseFloat(b))&&
isFinite(b)
},type:function(b){
return null==b?String(b):Na[ha.call(b)]||"object"
},isPlainObject:function(b){
if(!b||"object"!==l.type(b)||b.nodeType||l.isWindow(b))return!1;
try{
if(b.constructor&&!ia.call(b,"constructor")&&!ia.call(b.constructor.prototype,"isPrototypeOf"))return!1
}catch(F){
return!1
}for(var e in b);
return e===c||ia.call(b,e)
},isEmptyObject:function(b){
for(var F in b)return!1;
return!0
},error:function(b){
throw Error(b);

},parseHTML:function(b,F,c){
var e;
return!b||"string"!=typeof b?null:
("boolean"==typeof F&&(c=F,F=0),F=F||G,(e=Ma.exec(b))?[F.createElement(e[1])]:(e=l.buildFragment([b],F,c?null:[]),l.merge([],(e.cacheable?l.clone(e.fragment):e.fragment).childNodes)))
},parseJSON:function(E){
if(!E||"string"!=typeof E)return null;
E=l.trim(E);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(E);
if(Ab.test(E.replace(cb,"@").replace(db,"]").replace(Bb,"")))return(new Function("return "+E))();
l.error("Invalid JSON: "+E)
},parseXML:function(E){
var F,e;
if(!E||"string"!=typeof E)return null;
try{
b.DOMParser?
(e=new DOMParser,F=e.parseFromString(E,"text/xml")):(F=new ActiveXObject("Microsoft.XMLDOM"),F.async="false",F.loadXML(E))
}catch(q){
F=c
}return(!F||!F.documentElement||F.getElementsByTagName("parsererror").length)&&l.error("Invalid XML: "+E),F
},noop:function(){

},globalEval:function(E){
E&&ua.test(E)&&(b.execScript||function(E){
b.eval.call(b,E)
})(E)
},camelCase:function(b){
return b.replace(eb,"ms-").replace(Cb,fb)
},nodeName:function(b,F){
return b.nodeName&&b.nodeName.toLowerCase()===F.toLowerCase()
},
each:function(b,F,e){
var q,p=0,m=b.length,d=m===c||l.isFunction(b);
if(e)if(d)for(q in b){
if(!1===F.apply(b[q],e))break
}else for(;
p<m&&!1!==F.apply(b[p++],e);
);
else if(d)for(q in b){
if(!1===F.call(b[q],q,b[q]))break
}else for(;
p<m&&!1!==F.call(b[p],p,b[p++]);
);
return b
},trim:ba&&!ba.call("\ufeff\u00a0")?function(b){
return null==b?"":ba.call(b)
}:function(b){
return null==b?"":(b+"").replace(zb,"")
},makeArray:function(b,F){
var e,c=F||[];
return null!=b&&(e=l.type(b),null==b.length||"string"===e||"function"===
e||"regexp"===e||l.isWindow(b)?q.call(c,b):l.merge(c,b)),c
},inArray:function(b,F,e){
var c;
if(F){
if(R)return R.call(F,b,e);
c=F.length;
for(e=e?0>e?Math.max(0,c+e):e:0;
e<c;
e++)if(e in F&&F[e]===b)return e
}return-1
},merge:function(b,F){
var e=F.length,l=b.length,q=0;
if("number"==typeof e)for(;
q<e;
q++)b[l++]=F[q];
else for(;
F[q]!==c;
)b[l++]=F[q++];
return b.length=l,b
},grep:function(b,e,c){
var l,q=[],p=0,m=b.length;
for(c=!!c;
p<m;
p++)l=!!e(b[p],p),c!==l&&q.push(b[p]);
return q
},map:function(b,e,q){
var p,m,
d=[],y=0,g=b.length;
if(b instanceof l||g!==c&&"number"==typeof g&&(0<g&&b[0]&&b[g-1]||0===g||l.isArray(b)))for(;
y<g;
y++)p=e(b[y],y,q),null!=p&&(d[d.length]=p);
else for(m in b)p=e(b[m],m,q),null!=p&&(d[d.length]=p);
return d.concat.apply([],d)
},guid:1,proxy:function(b,e){
var q,p,m;
return"string"==typeof e&&(q=b[e],e=b,b=q),l.isFunction(b)?(p=y.call(arguments,2),m=function(){
return b.apply(e,p.concat(y.call(arguments)))
},m.guid=b.guid=b.guid||l.guid++,m):c
},access:function(b,e,q,p,m,d,y){
var g,u=null==
q,f=0,z=b.length;
if(q&&"object"==typeof q){
for(f in q)l.access(b,e,f,q[f],1,d,p);
m=1
}else if(p!==c){
g=y===c&&l.isFunction(p);
u&&(g?(g=e,e=function(b,E,e){
return g.call(l(b),e)
}):(e.call(b,p),e=null));
if(e)for(;
f<z;
f++)e(b[f],q,g?p.call(b[f],f,e(b[f],q)):p,y);
m=1
}return m?b:u?e.call(b):z?e(b[0],q):d
},now:function(){
return(new Date).getTime()
}
});
l.ready.promise=function(E){
if(!L)if(L=l.Deferred(),"complete"===G.readyState)setTimeout(l.ready,1);
else if(G.addEventListener)G.addEventListener("DOMContentLoaded",
Da,!1),b.addEventListener("load",l.ready,!1);
else{
G.attachEvent("onreadystatechange",Da);
b.attachEvent("onload",l.ready);
var e=!1;
try{
e=null==b.frameElement&&G.documentElement
}catch(c){

}e&&e.doScroll&&function Mc(){
if(!l.isReady){
try{
e.doScroll("left")
}catch(b){
return setTimeout(Mc,50)
}l.ready()
}
}()
}return L.promise(E)
};
l.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,e){
Na["[object "+e+"]"]=e.toLowerCase()
});
z=l(G);
var Oa={

};
l.Callbacks=function(b){
var e;
if("string"==
typeof b){
if(!(e=Oa[b])){
e=b;
var q=Oa[e]={

};
e=(l.each(e.split(qa),function(b,E){
q[E]=!0
}),q)
}
}else e=l.extend({

},b);
b=e;
var p,m,d,y,g,u,f=[],z=!b.once&&[],R=function(e){
p=b.memory&&e;
m=!0;
u=y||0;
y=0;
g=f.length;
for(d=!0;
f&&u<g;
u++)if(!1===f[u].apply(e[0],e[1])&&b.stopOnFalse){
p=!1;
break
}d=!1;
f&&(z?z.length&&R(z.shift()):p?f=[]:s.disable())
},s={
add:function(){
if(f){
var e=f.length;
(function Qc(e){
l.each(e,function(e,c){
var F=l.type(c);
"function"===F&&(!b.unique||!s.has(c))?f.push(c):c&&c.length&&"string"!==
F&&Qc(c)
})
})(arguments);
d?g=f.length:p&&(y=e,R(p))
}return this
},remove:function(){
return f&&l.each(arguments,function(b,E){
for(var e;
-1<(e=l.inArray(E,f,e));
)f.splice(e,1),d&&(e<=g&&g--,e<=u&&u--)
}),this
},has:function(b){
return-1<l.inArray(b,f)
},empty:function(){
return f=[],this
},disable:function(){
return f=z=p=c,this
},disabled:function(){
return!f
},lock:function(){
return z=c,p||s.disable(),this
},locked:function(){
return!z
},fireWith:function(b,E){
return E=E||[],E=[b,E.slice?E.slice():E],f&&(!m||z)&&
(d?z.push(E):R(E)),this
},fire:function(){
return s.fireWith(this,arguments),this
},fired:function(){
return!!m
}
};
return s
};
l.extend({
Deferred:function(b){
var e=[["resolve","done",l.Callbacks("once memory"),"resolved"],["reject","fail",l.Callbacks("once memory"),"rejected"],["notify","progress",l.Callbacks("memory")]],c="pending",q={
state:function(){
return c
},always:function(){
return p.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return l.Deferred(function(E){
l.each(e,function(e,
c){
var F=c[0],q=b[e];
p[c[1]](l.isFunction(q)?function(){
var b=q.apply(this,arguments);
b&&l.isFunction(b.promise)?b.promise().done(E.resolve).fail(E.reject).progress(E.notify):E[F+"With"](this===p?E:this,[b])
}:E[F])
});
b=null
}).promise()
},promise:function(b){
return null!=b?l.extend(b,q):q
}
},p={

};
return q.pipe=q.then,l.each(e,function(b,E){
var l=E[2],m=E[3];
q[E[1]]=l.add;
m&&l.add(function(){
c=m
},e[b^1][2].disable,e[2][2].lock);
p[E[0]]=l.fire;
p[E[0]+"With"]=l.fireWith
}),q.promise(p),b&&b.call(p,p),p
},
when:function(b){
var e=0,c=y.call(arguments),q=c.length,p=1!==q||b&&l.isFunction(b.promise)?q:0,m=1===p?b:l.Deferred(),d=function(b,E,e){
return function(c){
E[b]=this;
e[b]=1<arguments.length?y.call(arguments):c;
e===g?m.notifyWith(E,e):--p||m.resolveWith(E,e)
}
},g,f,u;
if(1<q){
g=Array(q);
f=Array(q);
for(u=Array(q);
e<q;
e++)c[e]&&l.isFunction(c[e].promise)?c[e].promise().done(d(e,u,c)).fail(m.reject).progress(d(e,f,g)):--p
}return p||m.resolveWith(u,c),m.promise()
}
});
var Db=l,Pa,da,Ea,ra,xa,Fa,ga,sa,Ga,Qa,
va,gb,Z=G.createElement("div");
Z.setAttribute("className","t");
Z.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";
Ea=Z.getElementsByTagName("*");
ra=Z.getElementsByTagName("a")[0];
ra.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Ea||!Ea.length)Pa={

};
else{
xa=G.createElement("select");
Fa=xa.appendChild(G.createElement("option"));
ga=Z.getElementsByTagName("input")[0];
da={
leadingWhitespace:3===Z.firstChild.nodeType,tbody:!Z.getElementsByTagName("tbody").length,htmlSerialize:!!Z.getElementsByTagName("link").length,
style:/top/.test(ra.getAttribute("style")),hrefNormalized:"/a"===ra.getAttribute("href"),opacity:/^0.5/.test(ra.style.opacity),cssFloat:!!ra.style.cssFloat,checkOn:"on"===ga.value,optSelected:Fa.selected,getSetAttribute:"t"!==Z.className,enctype:!!G.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==G.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===G.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,
shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
ga.checked=!0;
da.noCloneChecked=ga.cloneNode(!0).checked;
xa.disabled=!0;
da.optDisabled=!Fa.disabled;
try{
delete Z.test
}catch(Rb){
da.deleteExpando=!1
}!Z.addEventListener&&Z.attachEvent&&Z.fireEvent&&(Z.attachEvent("onclick",gb=function(){
da.noCloneEvent=!1
}),Z.cloneNode(!0).fireEvent("onclick"),Z.detachEvent("onclick",gb));
ga=G.createElement("input");
ga.value="t";
ga.setAttribute("type","radio");
da.radioValue="t"===ga.value;

ga.setAttribute("checked","checked");
ga.setAttribute("name","t");
Z.appendChild(ga);
sa=G.createDocumentFragment();
sa.appendChild(Z.lastChild);
da.checkClone=sa.cloneNode(!0).cloneNode(!0).lastChild.checked;
da.appendChecked=ga.checked;
sa.removeChild(ga);
sa.appendChild(Z);
if(Z.attachEvent)for(Qa in{
submit:!0,change:!0,focusin:!0
})Ga="on"+Qa,(va=Ga in Z)||(Z.setAttribute(Ga,"return;
"),va="function"==typeof Z[Ga]),da[Qa+"Bubbles"]=va;
Pa=(l(function(){
var E,e,c,l,q=G.getElementsByTagName("body")[0];
q&&(E=
G.createElement("div"),E.style.cssText="visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",q.insertBefore(E,q.firstChild),e=G.createElement("div"),E.appendChild(e),e.innerHTML="<table><tr><td></td><td>t</td></tr></table>",c=e.getElementsByTagName("td"),c[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",va=0===c[0].offsetHeight,c[0].style.display="",c[1].style.display="none",da.reliableHiddenOffsets=va&&0===c[0].offsetHeight,e.innerHTML="",e.style.cssText=
"box-sizing:border-box;
-moz-box-sizing:border-box;
-webkit-box-sizing:border-box;
padding:1px;
border:1px;
display:block;
width:4px;
margin-top:1%;
position:absolute;
top:1%;
",da.boxSizing=4===e.offsetWidth,da.doesNotIncludeMarginInBodyOffset=1!==q.offsetTop,b.getComputedStyle&&(da.pixelPosition="1%"!==(b.getComputedStyle(e,null)||{

}).top,da.boxSizingReliable="4px"===(b.getComputedStyle(e,null)||{
width:"4px"
}).width,l=G.createElement("div"),l.style.cssText=e.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",
l.style.marginRight=l.style.width="0",e.style.width="1px",e.appendChild(l),da.reliableMarginRight=!parseFloat((b.getComputedStyle(l,null)||{

}).marginRight)),"undefined"!=typeof e.style.zoom&&(e.innerHTML="",e.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",da.inlineBlockNeedsLayout=3===e.offsetWidth,e.style.display="block",e.style.overflow="visible",e.innerHTML="<div></div>",e.firstChild.style.width="5px",da.shrinkWrapBlocks=3!==
e.offsetWidth,E.style.zoom=1),q.removeChild(E))
}),sa.removeChild(Z),Ea=ra=xa=Fa=ga=sa=Z=null,da)
}Db.support=Pa;
var vb=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,ub=/([A-Z])/g;
l.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(l.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(b){
return b=b.nodeType?l.cache[b[l.expando]]:b[l.expando],!!b&&!g(b)
},data:function(b,e,q,p){
if(l.acceptData(b)){
var m,d,y=l.expando,g="string"==
typeof e,f=b.nodeType,u=f?l.cache:b,z=f?b[y]:b[y]&&y;
if(z&&u[z]&&(p||u[z].data)||!(g&&q===c)){
z||(f?b[y]=z=l.deletedIds.pop()||l.guid++:z=y);
u[z]||(u[z]={

},f||(u[z].toJSON=l.noop));
if("object"==typeof e||"function"==typeof e)p?u[z]=l.extend(u[z],e):u[z].data=l.extend(u[z].data,e);
return m=u[z],p||(m.data||(m.data={

}),m=m.data),q!==c&&(m[l.camelCase(e)]=q),g?(d=m[e],null==d&&(d=m[l.camelCase(e)])):d=m,d
}
}
},removeData:function(b,e,c){
if(l.acceptData(b)){
var q,p,m,d=b.nodeType,y=d?l.cache:b,f=d?b[l.expando]:
l.expando;
if(y[f]){
if(e&&(q=c?y[f]:y[f].data)){
l.isArray(e)||(e in q?e=[e]:(e=l.camelCase(e),e in q?e=[e]:e=e.split(" ")));
p=0;
for(m=e.length;
p<m;
p++)delete q[e[p]];
if(!(c?g:l.isEmptyObject)(q))return
}if(c||!(delete y[f].data,!g(y[f])))d?l.cleanData([b],!0):l.support.deleteExpando||y!=y.window?delete y[f]:y[f]=null
}
}
},_data:function(b,e,c){
return l.data(b,e,c,!0)
},acceptData:function(b){
var e=b.nodeName&&l.noData[b.nodeName.toLowerCase()];
return!e||!0!==e&&b.getAttribute("classid")===e
}
});
l.fn.extend({
data:function(b,
e){
var q,p,m,y,g,f=this[0],u=0,z=null;
if(b===c){
if(this.length&&(z=l.data(f),1===f.nodeType&&!l._data(f,"parsedAttrs"))){
m=f.attributes;
for(g=m.length;
u<g;
u++)y=m[u].name,y.indexOf("data-")||(y=l.camelCase(y.substring(5)),d(f,y,z[y]));
l._data(f,"parsedAttrs",!0)
}return z
}return"object"==typeof b?this.each(function(){
l.data(this,b)
}):(q=b.split(".",2),q[1]=q[1]?"."+q[1]:"",p=q[1]+"!",l.access(this,function(e){
if(e===c)return z=this.triggerHandler("getData"+p,[q[0]]),z===c&&f&&(z=l.data(f,b),z=d(f,
b,z)),z===c&&q[1]?this.data(q[0]):z;
q[1]=e;
this.each(function(){
var c=l(this);
c.triggerHandler("setData"+p,q);
l.data(this,b,e);
c.triggerHandler("changeData"+p,q)
})
},null,e,1<arguments.length,null,!1))
},removeData:function(b){
return this.each(function(){
l.removeData(this,b)
})
}
});
l.extend({
queue:function(b,e,c){
var q;
if(b)return e=(e||"fx")+"queue",q=l._data(b,e),c&&(!q||l.isArray(c)?q=l._data(b,e,l.makeArray(c)):q.push(c)),q||[]
},dequeue:function(b,e){
e=e||"fx";
var c=l.queue(b,e),q=c.length,p=c.shift(),
m=l._queueHooks(b,e),d=function(){
l.dequeue(b,e)
};
"inprogress"===p&&(p=c.shift(),q--);
p&&("fx"===e&&c.unshift("inprogress"),delete m.stop,p.call(b,d,m));
!q&&m&&m.empty.fire()
},_queueHooks:function(b,e){
var c=e+"queueHooks";
return l._data(b,c)||l._data(b,c,{
empty:l.Callbacks("once memory").add(function(){
l.removeData(b,e+"queue",!0);
l.removeData(b,c,!0)
})
})
}
});
l.fn.extend({
queue:function(b,e){
var q=2;
return"string"!=typeof b&&(e=b,b="fx",q--),arguments.length<q?l.queue(this[0],b):e===c?this:this.each(function(){
var c=
l.queue(this,b,e);
l._queueHooks(this,b);
"fx"===b&&"inprogress"!==c[0]&&l.dequeue(this,b)
})
},dequeue:function(b){
return this.each(function(){
l.dequeue(this,b)
})
},delay:function(b,e){
return b=l.fx?l.fx.speeds[b]||b:b,e=e||"fx",this.queue(e,function(e,c){
var l=setTimeout(e,b);
c.stop=function(){
clearTimeout(l)
}
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,e){
var q,p=1,m=l.Deferred(),d=this,y=this.length,g=function(){
--p||m.resolveWith(d,[d])
};
"string"!=typeof b&&(e=b,b=
c);
for(b=b||"fx";
y--;
)(q=l._data(d[y],b+"queueHooks"))&&q.empty&&(p++,q.empty.add(g));
return g(),m.promise(e)
}
});
var ma,hb,Ra,Sa=/[\t\r\n]/g,ib=/\r/g,jb=/^(?:button|input)$/i,kb=/^(?:button|input|object|select|textarea)$/i,lb=/^a(?:rea|)$/i,mb=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Ta=l.support.getSetAttribute;
l.fn.extend({
attr:function(b,e){
return l.access(this,l.attr,b,e,1<arguments.length)
},removeAttr:function(b){
return this.each(function(){
l.removeAttr(this,
b)
})
},prop:function(b,e){
return l.access(this,l.prop,b,e,1<arguments.length)
},removeProp:function(b){
return b=l.propFix[b]||b,this.each(function(){
try{
this[b]=c,delete this[b]
}catch(e){

}
})
},addClass:function(b){
var e,c,q,p,m,d,y;
if(l.isFunction(b))return this.each(function(e){
l(this).addClass(b.call(this,e,this.className))
});
if(b&&"string"==typeof b){
e=b.split(qa);
c=0;
for(q=this.length;
c<q;
c++)if(p=this[c],1===p.nodeType)if(!p.className&&1===e.length)p.className=b;
else{
m=" "+p.className+" ";
d=0;
for(y=
e.length;
d<y;
d++)0>m.indexOf(" "+e[d]+" ")&&(m+=e[d]+" ");
p.className=l.trim(m)
}
}return this
},removeClass:function(b){
var e,q,p,m,d,y,g;
if(l.isFunction(b))return this.each(function(e){
l(this).removeClass(b.call(this,e,this.className))
});
if(b&&"string"==typeof b||b===c){
e=(b||"").split(qa);
y=0;
for(g=this.length;
y<g;
y++)if(p=this[y],1===p.nodeType&&p.className){
q=(" "+p.className+" ").replace(Sa," ");
m=0;
for(d=e.length;
m<d;
m++)for(;
0<=q.indexOf(" "+e[m]+" ");
)q=q.replace(" "+e[m]+" "," ");
p.className=
b?l.trim(q):""
}
}return this
},toggleClass:function(b,e){
var c=typeof b,q="boolean"==typeof e;
return l.isFunction(b)?this.each(function(c){
l(this).toggleClass(b.call(this,c,this.className,e),e)
}):this.each(function(){
if("string"===c)for(var p,m=0,d=l(this),y=e,g=b.split(qa);
p=g[m++];
)y=q?y:!d.hasClass(p),d[y?"addClass":"removeClass"](p);
else if("undefined"===c||"boolean"===c)this.className&&l._data(this,"__className__",this.className),this.className=this.className||!1===b?"":l._data(this,"__className__")||
""
})
},hasClass:function(b){
b=" "+b+" ";
for(var e=0,c=this.length;
e<c;
e++)if(1===this[e].nodeType&&0<=(" "+this[e].className+" ").replace(Sa," ").indexOf(b))return!0;
return!1
},val:function(b){
var e,q,p,m=this[0];
if(arguments.length)return p=l.isFunction(b),this.each(function(q){
var m,d=l(this);
if(1===this.nodeType&&(p?m=b.call(this,q,d.val()):m=b,null==m?m="":"number"==typeof m?m+="":l.isArray(m)&&(m=l.map(m,function(b){
return null==b?"":b+""
})),e=l.valHooks[this.type]||l.valHooks[this.nodeName.toLowerCase()],
!e||!("set"in e)||e.set(this,m,"value")===c))this.value=m
});
if(m)return e=l.valHooks[m.type]||l.valHooks[m.nodeName.toLowerCase()],e&&"get"in e&&(q=e.get(m,"value"))!==c?q:(q=m.value,"string"==typeof q?q.replace(ib,""):null==q?"":q)
}
});
l.extend({
valHooks:{
option:{
get:function(b){
var e=b.attributes.value;
return!e||e.specified?b.value:b.text
}
},select:{
get:function(b){
var e,c,q=b.selectedIndex,p=[],m=b.options,d="select-one"===b.type;
if(0>q)return null;
b=d?q:0;
for(c=d?q+1:m.length;
b<c;
b++)if(e=m[b],
e.selected&&(l.support.optDisabled?!e.disabled:null===e.getAttribute("disabled"))&&(!e.parentNode.disabled||!l.nodeName(e.parentNode,"optgroup"))){
e=l(e).val();
if(d)return e;
p.push(e)
}return d&&!p.length&&m.length?l(m[q]).val():p
},set:function(b,e){
var c=l.makeArray(e);
return l(b).find("option").each(function(){
this.selected=0<=l.inArray(l(this).val(),c)
}),c.length||(b.selectedIndex=-1),c
}
}
},attrFn:{

},attr:function(b,e,q,p){
var m,d,y=b.nodeType;
if(b&&!(3===y||8===y||2===y)){
if(p&&l.isFunction(l.fn[e]))return l(b)[e](q);

if("undefined"==typeof b.getAttribute)return l.prop(b,e,q);
(p=1!==y||!l.isXMLDoc(b))&&(e=e.toLowerCase(),d=l.attrHooks[e]||(mb.test(e)?hb:ma));
if(q!==c){
if(null===q){
l.removeAttr(b,e);
return
}return d&&"set"in d&&p&&(m=d.set(b,q,e))!==c?m:(b.setAttribute(e,q+""),q)
}return d&&"get"in d&&p&&null!==(m=d.get(b,e))?m:(m=b.getAttribute(e),null===m?c:m)
}
},removeAttr:function(b,e){
var c,q,p,m,d=0;
if(e&&1===b.nodeType)for(q=e.split(qa);
d<q.length;
d++)(p=q[d])&&(c=l.propFix[p]||p,m=mb.test(p),m||l.attr(b,p,
""),b.removeAttribute(Ta?p:c),m&&c in b&&(b[c]=!1))
},attrHooks:{
type:{
set:function(b,e){
if(jb.test(b.nodeName)&&b.parentNode)l.error("type property can't be changed");
else if(!l.support.radioValue&&"radio"===e&&l.nodeName(b,"input")){
var c=b.value;
return b.setAttribute("type",e),c&&(b.value=c),e
}
}
},value:{
get:function(b,e){
return ma&&l.nodeName(b,"button")?ma.get(b,e):e in b?b.value:null
},set:function(b,e,c){
if(ma&&l.nodeName(b,"button"))return ma.set(b,e,c);
b.value=e
}
}
},propFix:{
tabindex:"tabIndex",
readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",usemap:"useMap",frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(b,e,q){
var p,m,d,y=b.nodeType;
if(b&&!(3===y||8===y||2===y))return d=1!==y||!l.isXMLDoc(b),d&&(e=l.propFix[e]||e,m=l.propHooks[e]),q!==c?m&&"set"in m&&(p=m.set(b,q,e))!==c?p:b[e]=q:m&&"get"in m&&null!==(p=m.get(b,e))?p:b[e]
},propHooks:{
tabIndex:{
get:function(b){
var e=
b.getAttributeNode("tabindex");
return e&&e.specified?parseInt(e.value,10):kb.test(b.nodeName)||lb.test(b.nodeName)&&b.href?0:c
}
}
}
});
hb={
get:function(b,e){
var q,p=l.prop(b,e);
return!0===p||"boolean"!=typeof p&&(q=b.getAttributeNode(e))&&!1!==q.nodeValue?e.toLowerCase():c
},set:function(b,e,c){
var q;
return!1===e?l.removeAttr(b,c):(q=l.propFix[c]||c,q in b&&(b[q]=!0),b.setAttribute(c,c.toLowerCase())),c
}
};
Ta||(Ra={
name:!0,id:!0,coords:!0
},ma=l.valHooks.button={
get:function(b,e){
var q;
return q=b.getAttributeNode(e),
q&&(Ra[e]?""!==q.value:q.specified)?q.value:c
},set:function(b,e,c){
var q=b.getAttributeNode(c);
return q||(q=G.createAttribute(c),b.setAttributeNode(q)),q.value=e+""
}
},l.each(["width","height"],function(b,e){
l.attrHooks[e]=l.extend(l.attrHooks[e],{
set:function(b,E){
if(""===E)return b.setAttribute(e,"auto"),E
}
})
}),l.attrHooks.contenteditable={
get:ma.get,set:function(b,e,c){
""===e&&(e="false");
ma.set(b,e,c)
}
});
l.support.hrefNormalized||l.each(["href","src","width","height"],function(b,e){
l.attrHooks[e]=
l.extend(l.attrHooks[e],{
get:function(b){
b=b.getAttribute(e,2);
return null===b?c:b
}
})
});
l.support.style||(l.attrHooks.style={
get:function(b){
return b.style.cssText.toLowerCase()||c
},set:function(b,e){
return b.style.cssText=e+""
}
});
l.support.optSelected||(l.propHooks.selected=l.extend(l.propHooks.selected,{
get:function(b){
b=b.parentNode;
return b&&(b.selectedIndex,b.parentNode&&b.parentNode.selectedIndex),null
}
}));
l.support.enctype||(l.propFix.enctype="encoding");
l.support.checkOn||l.each(["radio",
"checkbox"],function(){
l.valHooks[this]={
get:function(b){
return null===b.getAttribute("value")?"on":b.value
}
}
});
l.each(["radio","checkbox"],function(){
l.valHooks[this]=l.extend(l.valHooks[this],{
set:function(b,e){
if(l.isArray(e))return b.checked=0<=l.inArray(l(b).val(),e)
}
})
});
var Ha=/^(?:textarea|input|select)$/i,nb=/^([^\.]*|)(?:\.(.+)|)$/,ob=/(?:^|\s)hover(\.\S+|)\b/,pb=/^key/,qb=/^(?:mouse|contextmenu)|click/,Ua=/^(?:focusinfocus|focusoutblur)$/,Va=function(b){
return l.event.special.hover?b:b.replace(ob,
"mouseenter$1 mouseleave$1")
};
l.event={
add:function(b,e,q,p,m){
var d,y,g,f,u,z,R,s,r;
if(!(3===b.nodeType||8===b.nodeType||!e||!q||!(d=l._data(b)))){
q.handler&&(R=q,q=R.handler,m=R.selector);
q.guid||(q.guid=l.guid++);
(g=d.events)||(d.events=g={

});
(y=d.handle)||(d.handle=y=function(b){
return"undefined"!=typeof l&&(!b||l.event.triggered!==b.type)?l.event.dispatch.apply(y.elem,arguments):c
},y.elem=b);
e=l.trim(Va(e)).split(" ");
for(d=0;
d<e.length;
d++){
f=nb.exec(e[d])||[];
u=f[1];
z=(f[2]||"").split(".").sort();

r=l.event.special[u]||{

};
u=(m?r.delegateType:r.bindType)||u;
r=l.event.special[u]||{

};
f=l.extend({
type:u,origType:f[1],data:p,handler:q,guid:q.guid,selector:m,needsContext:m&&l.expr.match.needsContext.test(m),namespace:z.join(".")
},R);
s=g[u];
if(!s&&(s=g[u]=[],s.delegateCount=0,!r.setup||!1===r.setup.call(b,p,z,y)))b.addEventListener?b.addEventListener(u,y,!1):b.attachEvent&&b.attachEvent("on"+u,y);
r.add&&(r.add.call(b,f),f.handler.guid||(f.handler.guid=q.guid));
m?s.splice(s.delegateCount++,0,f):s.push(f);

l.event.global[u]=!0
}b=null
}
},global:{

},remove:function(b,e,c,q,p){
var m,d,y,g,f,u,z,R,s,r,D=l.hasData(b)&&l._data(b);
if(D&&(z=D.events)){
e=l.trim(Va(e||"")).split(" ");
for(m=0;
m<e.length;
m++)if(d=nb.exec(e[m])||[],y=g=d[1],d=d[2],y){
R=l.event.special[y]||{

};
y=(q?R.delegateType:R.bindType)||y;
s=z[y]||[];
f=s.length;
d=d?RegExp("(^|\\.)"+d.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(u=0;
u<s.length;
u++)r=s[u],(p||g===r.origType)&&(!c||c.guid===r.guid)&&(!d||d.test(r.namespace))&&(!q||
q===r.selector||"**"===q&&r.selector)&&(s.splice(u--,1),r.selector&&s.delegateCount--,R.remove&&R.remove.call(b,r));
0===s.length&&f!==s.length&&((!R.teardown||!1===R.teardown.call(b,d,D.handle))&&l.removeEvent(b,y,D.handle),delete z[y])
}else for(y in z)l.event.remove(b,y+e[m],c,q,!0);
l.isEmptyObject(z)&&(delete D.handle,l.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(e,q,p,m){
if(!p||3!==p.nodeType&&8!==p.nodeType){
var d,y,g,f,u,z,R,s=e.type||e;
f=[];

if(!Ua.test(s+l.event.triggered)&&(0<=s.indexOf("!")&&(s=s.slice(0,-1),d=!0),0<=s.indexOf(".")&&(f=s.split("."),s=f.shift(),f.sort()),p&&!l.event.customEvent[s]||l.event.global[s]))if(e="object"==typeof e?e[l.expando]?e:new l.Event(s,e):new l.Event(s),e.type=s,e.isTrigger=!0,e.exclusive=d,e.namespace=f.join("."),e.namespace_re=e.namespace?RegExp("(^|\\.)"+f.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,f=0>s.indexOf(":")?"on"+s:"",p){
if(e.result=c,e.target||(e.target=p),q=null!=q?l.makeArray(q):[],q.unshift(e),
u=l.event.special[s]||{

},!(u.trigger&&!1===u.trigger.apply(p,q))){
R=[[p,u.bindType||s]];
if(!m&&!u.noBubble&&!l.isWindow(p)){
y=u.delegateType||s;
d=Ua.test(y+s)?p:p.parentNode;
for(g=p;
d;
d=d.parentNode)R.push([d,y]),g=d;
g===(p.ownerDocument||G)&&R.push([g.defaultView||g.parentWindow||b,y])
}for(y=0;
y<R.length&&!e.isPropagationStopped();
y++)d=R[y][0],e.type=R[y][1],(z=(l._data(d,"events")||{

})[e.type]&&l._data(d,"handle"))&&z.apply(d,q),(z=f&&d[f])&&l.acceptData(d)&&z.apply&&!1===z.apply(d,q)&&e.preventDefault();

return e.type=s,!m&&!e.isDefaultPrevented()&&(!u._default||!1===u._default.apply(p.ownerDocument,q))&&("click"!==s||!l.nodeName(p,"a"))&&l.acceptData(p)&&f&&p[s]&&("focus"!==s&&"blur"!==s||0!==e.target.offsetWidth)&&!l.isWindow(p)&&(g=p[f],g&&(p[f]=null),l.event.triggered=s,p[s](),l.event.triggered=c,g&&(p[f]=g)),e.result
}
}else for(y in p=l.cache,p)p[y].events&&p[y].events[s]&&l.event.trigger(e,q,p[y].handle.elem,!0)
}
},dispatch:function(e){
e=l.event.fix(e||b.event);
var q,p,m,d,g,f,u=(l._data(this,
"events")||{

})[e.type]||[],z=u.delegateCount,s=y.call(arguments),R=!e.exclusive&&!e.namespace,r=l.event.special[e.type]||{

},D=[];
s[0]=e;
e.delegateTarget=this;
if(!(r.preDispatch&&!1===r.preDispatch.call(this,e))){
if(z&&(!e.button||"click"!==e.type))for(p=e.target;
p!=this;
p=p.parentNode||this)if(!0!==p.disabled||"click"!==e.type){
d={

};
g=[];
for(q=0;
q<z;
q++)m=u[q],f=m.selector,d[f]===c&&(d[f]=m.needsContext?0<=l(f,this).index(p):l.find(f,this,null,[p]).length),d[f]&&g.push(m);
g.length&&D.push({
elem:p,
matches:g
})
}u.length>z&&D.push({
elem:this,matches:u.slice(z)
});
for(q=0;
q<D.length&&!e.isPropagationStopped();
q++){
d=D[q];
e.currentTarget=d.elem;
for(p=0;
p<d.matches.length&&!e.isImmediatePropagationStopped();
p++)if(m=d.matches[p],R||!e.namespace&&!m.namespace||e.namespace_re&&e.namespace_re.test(m.namespace))e.data=m.data,e.handleObj=m,m=((l.event.special[m.origType]||{

}).handle||m.handler).apply(d.elem,s),m!==c&&(e.result=m,!1===m&&(e.preventDefault(),e.stopPropagation()))
}return r.postDispatch&&
r.postDispatch.call(this,e),e.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,e){
return null==b.which&&(b.which=null!=e.charCode?e.charCode:e.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),
filter:function(b,e){
var q,l,p,m=e.button,d=e.fromElement;
return null==b.pageX&&null!=e.clientX&&(q=b.target.ownerDocument||G,l=q.documentElement,p=q.body,b.pageX=e.clientX+(l&&l.scrollLeft||p&&p.scrollLeft||0)-(l&&l.clientLeft||p&&p.clientLeft||0),b.pageY=e.clientY+(l&&l.scrollTop||p&&p.scrollTop||0)-(l&&l.clientTop||p&&p.clientTop||0)),!b.relatedTarget&&d&&(b.relatedTarget=d===b.target?e.toElement:d),!b.which&&m!==c&&(b.which=m&1?1:m&2?3:m&4?2:0),b
}
},fix:function(b){
if(b[l.expando])return b;
var e,
c,q=b,p=l.event.fixHooks[b.type]||{

},m=p.props?this.props.concat(p.props):this.props;
b=l.Event(q);
for(e=m.length;
e;
)c=m[--e],b[c]=q[c];
return b.target||(b.target=q.srcElement||G),3===b.target.nodeType&&(b.target=b.target.parentNode),b.metaKey=!!b.metaKey,p.filter?p.filter(b,q):b
},special:{
load:{
noBubble:!0
},focus:{
delegateType:"focusin"
},blur:{
delegateType:"focusout"
},beforeunload:{
setup:function(b,e,c){
l.isWindow(this)&&(this.onbeforeunload=c)
},teardown:function(b,e){
this.onbeforeunload===e&&(this.onbeforeunload=
null)
}
}
},simulate:function(b,e,c,q){
b=l.extend(new l.Event,c,{
type:b,isSimulated:!0,originalEvent:{

}
});
q?l.event.trigger(b,null,e):l.event.dispatch.call(e,b);
b.isDefaultPrevented()&&c.preventDefault()
}
};
l.event.handle=l.event.dispatch;
l.removeEvent=G.removeEventListener?function(b,e,c){
b.removeEventListener&&b.removeEventListener(e,c,!1)
}:function(b,e,c){
e="on"+e;
b.detachEvent&&("undefined"==typeof b[e]&&(b[e]=null),b.detachEvent(e,c))
};
l.Event=function(b,e){
if(this instanceof l.Event)b&&b.type?(this.originalEvent=
b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||!1===b.returnValue||b.getPreventDefault&&b.getPreventDefault()?n:f):this.type=b,e&&l.extend(this,e),this.timeStamp=b&&b.timeStamp||l.now(),this[l.expando]=!0;
else return new l.Event(b,e)
};
l.Event.prototype={
preventDefault:function(){
this.isDefaultPrevented=n;
var b=this.originalEvent;
b&&(b.preventDefault?b.preventDefault():b.returnValue=!1)
},stopPropagation:function(){
this.isPropagationStopped=n;
var b=this.originalEvent;
b&&(b.stopPropagation&&
b.stopPropagation(),b.cancelBubble=!0)
},stopImmediatePropagation:function(){
this.isImmediatePropagationStopped=n;
this.stopPropagation()
},isDefaultPrevented:f,isPropagationStopped:f,isImmediatePropagationStopped:f
};
l.each({
mouseenter:"mouseover",mouseleave:"mouseout"
},function(b,e){
l.event.special[b]={
delegateType:e,bindType:e,handle:function(b){
var c,q=b.relatedTarget,E=b.handleObj;
if(!q||q!==this&&!l.contains(this,q))b.type=E.origType,c=E.handler.apply(this,arguments),b.type=e;
return c
}
}
});
l.support.submitBubbles||
(l.event.special.submit={
setup:function(){
if(l.nodeName(this,"form"))return!1;
l.event.add(this,"click._submit keypress._submit",function(b){
b=b.target;
(b=l.nodeName(b,"input")||l.nodeName(b,"button")?b.form:c)&&!l._data(b,"_submit_attached")&&(l.event.add(b,"submit._submit",function(b){
b._submit_bubble=!0
}),l._data(b,"_submit_attached",!0))
})
},postDispatch:function(b){
b._submit_bubble&&(delete b._submit_bubble,this.parentNode&&!b.isTrigger&&l.event.simulate("submit",this.parentNode,b,!0))
},teardown:function(){
if(l.nodeName(this,
"form"))return!1;
l.event.remove(this,"._submit")
}
});
l.support.changeBubbles||(l.event.special.change={
setup:function(){
if(Ha.test(this.nodeName)){
if("checkbox"===this.type||"radio"===this.type)l.event.add(this,"propertychange._change",function(b){
"checked"===b.originalEvent.propertyName&&(this._just_changed=!0)
}),l.event.add(this,"click._change",function(b){
this._just_changed&&!b.isTrigger&&(this._just_changed=!1);
l.event.simulate("change",this,b,!0)
});
return!1
}l.event.add(this,"beforeactivate._change",
function(b){
b=b.target;
Ha.test(b.nodeName)&&!l._data(b,"_change_attached")&&(l.event.add(b,"change._change",function(b){
this.parentNode&&!b.isSimulated&&!b.isTrigger&&l.event.simulate("change",this.parentNode,b,!0)
}),l._data(b,"_change_attached",!0))
})
},handle:function(b){
var e=b.target;
if(this!==e||b.isSimulated||b.isTrigger||"radio"!==e.type&&"checkbox"!==e.type)return b.handleObj.handler.apply(this,arguments)
},teardown:function(){
return l.event.remove(this,"._change"),!Ha.test(this.nodeName)
}
});

l.support.focusinBubbles||l.each({
focus:"focusin",blur:"focusout"
},function(b,e){
var c=0,q=function(b){
l.event.simulate(e,b.target,l.event.fix(b),!0)
};
l.event.special[e]={
setup:function(){
0===c++&&G.addEventListener(b,q,!0)
},teardown:function(){
0===--c&&G.removeEventListener(b,q,!0)
}
}
});
l.fn.extend({
on:function(b,e,q,p,m){
var d,y;
if("object"==typeof b){
"string"!=typeof e&&(q=q||e,e=c);
for(y in b)this.on(y,e,q,b[y],m);
return this
}null==q&&null==p?(p=e,q=e=c):null==p&&("string"==typeof e?(p=q,q=c):
(p=q,q=e,e=c));
if(!1===p)p=f;
else if(!p)return this;
return 1===m&&(d=p,p=function(b){
return l().off(b),d.apply(this,arguments)
},p.guid=d.guid||(d.guid=l.guid++)),this.each(function(){
l.event.add(this,b,p,q,e)
})
},one:function(b,e,c,q){
return this.on(b,e,c,q,1)
},off:function(b,e,q){
var p,m;
if(b&&b.preventDefault&&b.handleObj)return p=b.handleObj,l(b.delegateTarget).off(p.namespace?p.origType+"."+p.namespace:p.origType,p.selector,p.handler),this;
if("object"==typeof b){
for(m in b)this.off(m,e,b[m]);
return this
}if(!1===
e||"function"==typeof e)q=e,e=c;
return!1===q&&(q=f),this.each(function(){
l.event.remove(this,b,q,e)
})
},bind:function(b,e,c){
return this.on(b,null,e,c)
},unbind:function(b,e){
return this.off(b,null,e)
},live:function(b,e,c){
return l(this.context).on(b,this.selector,e,c),this
},die:function(b,e){
return l(this.context).off(b,this.selector||"**",e),this
},delegate:function(b,e,c,q){
return this.on(e,b,c,q)
},undelegate:function(b,e,c){
return 1===arguments.length?this.off(b,"**"):this.off(e,b||"**",c)
},trigger:function(b,
e){
return this.each(function(){
l.event.trigger(b,e,this)
})
},triggerHandler:function(b,e){
if(this[0])return l.event.trigger(b,e,this[0],!0)
},toggle:function(b){
var e=arguments,c=b.guid||l.guid++,q=0,p=function(c){
var p=(l._data(this,"lastToggle"+b.guid)||0)%q;
return l._data(this,"lastToggle"+b.guid,p+1),c.preventDefault(),e[p].apply(this,arguments)||!1
};
for(p.guid=c;
q<e.length;
)e[q++].guid=c;
return this.click(p)
},hover:function(b,e){
return this.mouseenter(b).mouseleave(e||b)
}
});
l.each("blur focus focusin focusout load resize scroll unload click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup error contextmenu".split(" "),
function(b,e){
l.fn[e]=function(b,c){
return null==c&&(c=b,b=null),0<arguments.length?this.on(e,null,b,c):this.trigger(e)
};
pb.test(e)&&(l.event.fixHooks[e]=l.event.keyHooks);
qb.test(e)&&(l.event.fixHooks[e]=l.event.mouseHooks)
});
var rb=b,X=function(b,e,c,q){
c=c||[];
e=e||na;
var l,p,m,d,y=e.nodeType;
if(!b||"string"!=typeof b)return c;
if(1!==y&&9!==y)return[];
m=Eb(e);
if(!m&&!q&&(l=Rc.exec(b)))if(d=l[1])if(9===y){
p=e.getElementById(d);
if(!p||!p.parentNode)return c;
if(p.id===d)return c.push(p),c
}else{
if(e.ownerDocument&&
(p=e.ownerDocument.getElementById(d))&&mc(e,p)&&p.id===d)return c.push(p),c
}else{
if(l[2])return Wa.apply(c,Xa.call(e.getElementsByTagName(b),0)),c;
if((d=l[3])&&nc&&e.getElementsByClassName)return Wa.apply(c,Xa.call(e.getElementsByClassName(d),0)),c
}return Sb(b.replace(Fb,"$1"),e,c,q,m)
},wa=function(b){
return function(e){
return"input"===e.nodeName.toLowerCase()&&e.type===b
}
},Ya=function(b){
return function(e){
var c=e.nodeName.toLowerCase();
return("input"===c||"button"===c)&&e.type===b
}
},pa=function(b){
return oa(function(e){
return e=
+e,oa(function(c,q){
for(var l,p=b([],c.length,e),m=p.length;
m--;
)c[l=p[m]]&&(c[l]=!(q[l]=c[l]))
})
})
},ya=function(b,e,c){
if(b===e)return c;
for(b=b.nextSibling;
b;
){
if(b===e)return-1;
b=b.nextSibling
}return 1
},za=function(b,e){
var c,q,l,p,m,d,y;
if(m=oc[ea][b])return e?0:m.slice(0);
m=b;
d=[];
for(y=ca.preFilter;
m;
){
if(!c||(q=Sc.exec(m)))q&&(m=m.slice(q[0].length)),d.push(l=[]);
c=!1;
if(q=Tc.exec(m))l.push(c=new pc(q.shift())),m=m.slice(c.length),c.type=q[0].replace(Fb," ");
for(p in ca.filter)(q=Gb[p].exec(m))&&
(!y[p]||(q=y[p](q,na,!0)))&&(l.push(c=new pc(q.shift())),m=m.slice(c.length),c.type=p,c.matches=q);
if(!c)break
}return e?m.length:m?X.error(b):oc(b,d).slice(0)
},Ub=function(b,e,c){
var q=e.dir,l=c&&"parentNode"===e.dir,p=Uc++;
return e.first?function(e,c,p){
for(;
e=e[q];
)if(l||1===e.nodeType)return b(e,c,p)
}:function(e,c,m){
if(m)for(;
e=e[q];
){
if((l||1===e.nodeType)&&b(e,c,m))return e
}else for(var d,y=sb+" "+p+" ",F=y+Tb;
e=e[q];
)if(l||1===e.nodeType){
if((d=e[ea])===F)return e.sizset;
if("string"==typeof d&&
0===d.indexOf(y)){
if(e.sizset)return e
}else{
e[ea]=F;
if(b(e,c,m))return e.sizset=!0,e;
e.sizset=!1
}
}
}
},Vb=function(b){
return 1<b.length?function(e,c,q){
for(var l=b.length;
l--;
)if(!b[l](e,c,q))return!1;
return!0
}:b[0]
},Hb=function(b,e,c,q,l){
for(var p,m=[],d=0,y=b.length,g=null!=e;
d<y;
d++)if(p=b[d])if(!c||c(p,q,l))m.push(p),g&&e.push(d);
return m
},Wb=function(b,e,c,q,l,p){
return q&&!q[ea]&&(q=Wb(q)),l&&!l[ea]&&(l=Wb(l,p)),oa(function(p,m,d,y){
if(!p||!l){
var g,f,u=[],z=[],s=m.length;
if(!(f=p)){
f=e||"*";

var R=d.nodeType?[d]:d,r=[];
g=0;
for(var D=R.length;
g<D;
g++)X(f,R[g],r,p);
f=r
}R=b&&(p||!e)?Hb(f,u,b,d,y):f;
r=c?l||(p?b:s||q)?[]:m:R;
c&&c(R,r,d,y);
if(q){
f=Hb(r,z);
q(f,[],d,y);
for(d=f.length;
d--;
)if(g=f[d])r[z[d]]=!(R[z[d]]=g)
}if(p)for(d=b&&r.length;
d--;
){
if(g=r[d])p[u[d]]=!(m[u[d]]=g)
}else r=Hb(r===m?r.splice(s,r.length):r),l?l(null,m,r,y):Wa.apply(m,r)
}
})
},Xb=function(b){
var e,c,q,l=b.length,p=ca.relative[b[0].type];
c=p||ca.relative[" "];
for(var m=p?1:0,d=Ub(function(b){
return b===e
},c,!0),y=Ub(function(b){
return-1<
qc.call(e,b)
},c,!0),g=[function(b,c,q){
return!p&&(q||c!==Ib)||((e=c).nodeType?d(b,c,q):y(b,c,q))
}];
m<l;
m++)if(c=ca.relative[b[m].type])g=[Ub(Vb(g),c)];
else{
c=ca.filter[b[m].type].apply(null,b[m].matches);
if(c[ea]){
for(q=++m;
q<l&&!ca.relative[b[q].type];
q++);
return Wb(1<m&&Vb(g),1<m&&b.slice(0,m-1).join("").replace(Fb,"$1"),c,m<q&&Xb(b.slice(m,q)),q<l&&Xb(b=b.slice(q)),q<l&&b.join(""))
}g.push(c)
}return Vb(g)
},Sb=function(b,e,c,q,l){
var p,m,d,y,g=za(b);
if(!q&&1===g.length){
m=g[0]=g[0].slice(0);
if(2<
m.length&&"ID"===(d=m[0]).type&&9===e.nodeType&&!l&&ca.relative[m[1].type]){
e=ca.find.ID(d.matches[0].replace(Ia,""),e,l)[0];
if(!e)return c;
b=b.slice(m.shift().length)
}for(p=Gb.POS.test(b)?-1:m.length-1;
0<=p;
p--){
d=m[p];
if(ca.relative[y=d.type])break;
if(y=ca.find[y])if(q=y(d.matches[0].replace(Ia,""),Yb.test(m[0].type)&&e.parentNode||e,l)){
m.splice(p,1);
b=q.length&&m.join("");
if(!b)return Wa.apply(c,Xa.call(q,0)),c;
break
}
}
}return Zb(b,g)(q,e,l,c,Yb.test(b)),c
},rc=function(){

},Tb,$b,ca,Jb,Eb,mc,Zb,
ac,tb,Ib,sc=!0,ea=("sizcache"+Math.random()).replace(".",""),pc=String,na=rb.document,la=na.documentElement,sb=0,Uc=0,Vc=[].pop,Wa=[].push,Xa=[].slice,qc=[].indexOf||function(b){
for(var e=0,c=this.length;
e<c;
e++)if(this[e]===b)return e;
return-1
},oa=function(b,e){
return b[ea]=null==e||e,b
},bc=function(){
var b={

},e=[];
return oa(function(c,q){
return e.push(c)>ca.cacheLength&&delete b[e.shift()],b[c]=q
},b)
},tc=bc(),oc=bc(),uc=bc(),vc="\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)[\\x20\\t\\r\\n\\f]*(?:([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|("+
"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w#")+")|)|)[\\x20\\t\\r\\n\\f]*\\]",cc=":((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)(?:\\((?:(['\"])((?:\\\\.|[^\\\\])*?)\\2|([^()[\\]]*|(?:(?:"+vc+")|[^:]|\\\\.)*|.*))\\)|)",Fb=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,Sc=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,Tc=/^[\x20\t\r\n\f]*([\x20\t\r\n\f>+~])[\x20\t\r\n\f]*/,Wc=RegExp(cc),Rc=/^(?:#([\w\-]+)|(\w+)|\.([\w\-]+))$/,Yb=/[\x20\t\r\n\f]*[+~]/,Xc=/h\d/i,Yc=/input|select|textarea|button/i,Ia=/\\(?!\\)/g,
Gb={
ID:/^#((?:\\.|[-\w]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[-\w]|[^\x00-\xa0])+)/,NAME:/^\[name=['"]?((?:\\.|[-\w]|[^\x00-\xa0])+)['"]?\]/,TAG:RegExp("^("+"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w*")+")"),ATTR:RegExp("^"+vc),PSEUDO:RegExp("^"+cc),POS:/:(even|odd|eq|gt|lt|nth|first|last)(?:\([\x20\t\r\n\f]*((?:-\d)?\d*)[\x20\t\r\n\f]*\)|)(?=[^-]|$)/i,CHILD:RegExp("^:(only|nth|first|last)-child(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)",
"i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)","i")
},Aa=function(b){
var e=na.createElement("div");
try{
return b(e)
}catch(c){
return!1
}finally{

}
},Zc=Aa(function(b){
return b.appendChild(na.createComment("")),!b.getElementsByTagName("*").length
}),$c=Aa(function(b){
return b.innerHTML="<a href='#'></a>",b.firstChild&&"undefined"!==typeof b.firstChild.getAttribute&&"#"===b.firstChild.getAttribute("href")
}),
ad=Aa(function(b){
b.innerHTML="<select></select>";
b=typeof b.lastChild.getAttribute("multiple");
return"boolean"!==b&&"string"!==b
}),nc=Aa(function(b){
return b.innerHTML="<div class='hidden e'></div><div class='hidden'></div>",!b.getElementsByClassName||!b.getElementsByClassName("e").length?!1:(b.lastChild.className="e",2===b.getElementsByClassName("e").length)
}),bd=Aa(function(b){
b.id=ea+0;
b.innerHTML="<a name='"+ea+"'></a><div name='"+ea+"'></div>";
la.insertBefore(b,la.firstChild);
var e=na.getElementsByName&&
na.getElementsByName(ea).length===2+na.getElementsByName(ea+0).length;
return $b=!na.getElementById(ea),la.removeChild(b),e
});
try{
Xa.call(la.childNodes,0)[0].nodeType
}catch(Kd){
Xa=function(b){
for(var e,c=[];
e=this[b];
b++)c.push(e);
return c
}
}X.matches=function(b,e){
return X(b,null,null,e)
};
X.matchesSelector=function(b,e){
return 0<X(e,null,null,[b]).length
};
Jb=X.getText=function(b){
var e,c="",q=0;
if(e=b.nodeType)if(1===e||9===e||11===e){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=
b.nextSibling)c+=Jb(b)
}else{
if(3===e||4===e)return b.nodeValue
}else for(;
e=b[q];
q++)c+=Jb(e);
return c
};
Eb=X.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
mc=X.contains=la.contains?function(b,e){
var c=9===b.nodeType?b.documentElement:b,q=e&&e.parentNode;
return b===q||!(!q||!(1===q.nodeType&&c.contains&&c.contains(q)))
}:la.compareDocumentPosition?function(b,e){
return e&&!!(b.compareDocumentPosition(e)&16)
}:function(b,e){
for(;
e=e.parentNode;
)if(e===b)return!0;

return!1
};
X.attr=function(b,e){
var c,q=Eb(b);
return q||(e=e.toLowerCase()),(c=ca.attrHandle[e])?c(b):q||ad?b.getAttribute(e):(c=b.getAttributeNode(e),c?"boolean"==typeof b[e]?b[e]?e:null:c.specified?c.value:null:null)
};
ca=X.selectors={
cacheLength:50,createPseudo:oa,match:Gb,attrHandle:$c?{

}:{
href:function(b){
return b.getAttribute("href",2)
},type:function(b){
return b.getAttribute("type")
}
},find:{
ID:$b?function(b,e,c){
if("undefined"!==typeof e.getElementById&&!c)return(b=e.getElementById(b))&&b.parentNode?
[b]:[]
}:function(b,e,c){
if("undefined"!==typeof e.getElementById&&!c)return(e=e.getElementById(b))?e.id===b||"undefined"!==typeof e.getAttributeNode&&e.getAttributeNode("id").value===b?[e]:void 0:[]
},TAG:Zc?function(b,e){
if("undefined"!==typeof e.getElementsByTagName)return e.getElementsByTagName(b)
}:function(b,e){
var c=e.getElementsByTagName(b);
if("*"===b){
for(var q,l=[],p=0;
q=c[p];
p++)1===q.nodeType&&l.push(q);
return l
}return c
},NAME:bd&&function(b,e){
if("undefined"!==typeof e.getElementsByName)return e.getElementsByName(name)
},
CLASS:nc&&function(b,e,c){
if("undefined"!==typeof e.getElementsByClassName&&!c)return e.getElementsByClassName(b)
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
return b[1]=b[1].replace(Ia,""),b[3]=(b[4]||b[5]||"").replace(Ia,""),"~="===b[2]&&(b[3]=" "+b[3]+" "),b.slice(0,4)
},CHILD:function(b){
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||X.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&X.error(b[0]),b
},PSEUDO:function(b){
var e,c;
if(Gb.CHILD.test(b[0]))return null;
if(b[3])b[2]=b[3];
else if(e=b[4])Wc.test(e)&&(c=za(e,!0))&&(c=e.indexOf(")",e.length-c)-e.length)&&(e=e.slice(0,c),b[0]=b[0].slice(0,c)),b[2]=e;
return b.slice(0,3)
}
},filter:{
ID:$b?function(b){
return b=b.replace(Ia,""),function(e){
return e.getAttribute("id")===b
}
}:function(b){
return b=b.replace(Ia,""),function(e){
return(e="undefined"!==typeof e.getAttributeNode&&
e.getAttributeNode("id"))&&e.value===b
}
},TAG:function(b){
return"*"===b?function(){
return!0
}:(b=b.replace(Ia,"").toLowerCase(),function(e){
return e.nodeName&&e.nodeName.toLowerCase()===b
})
},CLASS:function(b){
var e=tc[ea][b];
return e||(e=tc(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
return e.test(b.className||"undefined"!==typeof b.getAttribute&&b.getAttribute("class")||"")
}
},ATTR:function(b,e,c){
return function(q){
q=X.attr(q,b);
return null==q?"!="===e:e?(q+="","="===
e?q===c:"!="===e?q!==c:"^="===e?c&&0===q.indexOf(c):"*="===e?c&&-1<q.indexOf(c):"$="===e?c&&q.substr(q.length-c.length)===c:"~="===e?-1<(" "+q+" ").indexOf(c):"|="===e?q===c||q.substr(0,c.length+1)===c+"-":!1):!0
}
},CHILD:function(b,e,c,q){
return"nth"===b?function(b){
var e,l;
e=b.parentNode;
if(1===c&&0===q)return!0;
if(e){
l=0;
for(e=e.firstChild;
e&&!(1===e.nodeType&&(l++,b===e));
e=e.nextSibling);

}return l-=q,l===c||0===l%c&&0<=l/c
}:function(e){
var c=e;
switch(b){
case "only":case "first":for(;
c=c.previousSibling;
)if(1===
c.nodeType)return!1;
if("first"===b)return!0;
c=e;
case "last":for(;
c=c.nextSibling;
)if(1===c.nodeType)return!1;
return!0
}
}
},PSEUDO:function(b,e){
var c,q=ca.pseudos[b]||ca.setFilters[b.toLowerCase()]||X.error("unsupported pseudo: "+b);
return q[ea]?q(e):1<q.length?(c=[b,b,"",e],ca.setFilters.hasOwnProperty(b.toLowerCase())?oa(function(b,c){
for(var l,p=q(b,e),m=p.length;
m--;
)l=qc.call(b,p[m]),b[l]=!(c[l]=p[m])
}):function(b){
return q(b,0,c)
}):q
}
},pseudos:{
not:oa(function(b){
var e=[],c=[],q=Zb(b.replace(Fb,
"$1"));
return q[ea]?oa(function(b,e,c,l){
l=q(b,null,l,[]);
for(var p=b.length;
p--;
)if(c=l[p])b[p]=!(e[p]=c)
}):function(b,l,p){
return e[0]=b,q(e,null,p,c),!c.pop()
}
}),has:oa(function(b){
return function(e){
return 0<X(b,e).length
}
}),contains:oa(function(b){
return function(e){
return-1<(e.textContent||e.innerText||Jb(e)).indexOf(b)
}
}),enabled:function(b){
return!1===b.disabled
},disabled:function(b){
return!0===b.disabled
},checked:function(b){
var e=b.nodeName.toLowerCase();
return"input"===e&&!!b.checked||
"option"===e&&!!b.selected
},selected:function(b){
return b.parentNode&&b.parentNode.selectedIndex,!0===b.selected
},parent:function(b){
return!ca.pseudos.empty(b)
},empty:function(b){
var e;
for(b=b.firstChild;
b;
){
if("@"<b.nodeName||3===(e=b.nodeType)||4===e)return!1;
b=b.nextSibling
}return!0
},header:function(b){
return Xc.test(b.nodeName)
},text:function(b){
var e,c;
return"input"===b.nodeName.toLowerCase()&&"text"===(e=b.type)&&(null==(c=b.getAttribute("type"))||c.toLowerCase()===e)
},radio:wa("radio"),checkbox:wa("checkbox"),
file:wa("file"),password:wa("password"),image:wa("image"),submit:Ya("submit"),reset:Ya("reset"),button:function(b){
var e=b.nodeName.toLowerCase();
return"input"===e&&"button"===b.type||"button"===e
},input:function(b){
return Yc.test(b.nodeName)
},focus:function(b){
var e=b.ownerDocument;
return b===e.activeElement&&(!e.hasFocus||e.hasFocus())&&(!!b.type||!!b.href)
},active:function(b){
return b===b.ownerDocument.activeElement
},first:pa(function(){
return[0]
}),last:pa(function(b,e){
return[e-1]
}),eq:pa(function(b,
e,c){
return[0>c?c+e:c]
}),even:pa(function(b,e){
for(var c=0;
c<e;
c+=2)b.push(c);
return b
}),odd:pa(function(b,e){
for(var c=1;
c<e;
c+=2)b.push(c);
return b
}),lt:pa(function(b,e,c){
for(e=0>c?c+e:c;
0<=--e;
)b.push(e);
return b
}),gt:pa(function(b,e,c){
for(c=0>c?c+e:c;
++c<e;
)b.push(c);
return b
})
}
};
ac=la.compareDocumentPosition?function(b,e){
return b===e?(tb=!0,0):(!b.compareDocumentPosition||!e.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(e)&4)?-1:1
}:function(b,e){
if(b===e)return tb=
!0,0;
if(b.sourceIndex&&e.sourceIndex)return b.sourceIndex-e.sourceIndex;
var c,q,l=[],p=[];
c=b.parentNode;
q=e.parentNode;
var m=c;
if(c===q)return ya(b,e);
if(!c)return-1;
if(!q)return 1;
for(;
m;
)l.unshift(m),m=m.parentNode;
for(m=q;
m;
)p.unshift(m),m=m.parentNode;
c=l.length;
q=p.length;
for(m=0;
m<c&&m<q;
m++)if(l[m]!==p[m])return ya(l[m],p[m]);
return m===c?ya(b,p[m],-1):ya(l[m],e,1)
};
[0,0].sort(ac);
sc=!tb;
X.uniqueSort=function(b){
var e,c=1;
tb=sc;
b.sort(ac);
if(tb)for(;
e=b[c];
c++)e===b[c-1]&&b.splice(c--,1);

return b
};
X.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
Zb=X.compile=function(b,e){
var c,q=[],l=[],p=uc[ea][b];
if(!p){
e||(e=za(b));
for(c=e.length;
c--;
)p=Xb(e[c]),p[ea]?q.push(p):l.push(p);
var m=0<q.length,d=0<l.length,y=function(b,e,c,p,E){
var g,f,u=[],z=0,s="0",R=b&&[],r=null!=E,F=Ib,D=b||d&&ca.find.TAG("*",E&&e.parentNode||e),v=sb+=null==F?1:Math.E;
for(r&&(Ib=e!==na&&e,Tb=y.el);
null!=(E=D[s]);
s++){
if(d&&E){
for(g=0;
f=l[g];
g++)if(f(E,e,c)){
p.push(E);
break
}r&&(sb=v,
Tb=++y.el)
}m&&((E=!f&&E)&&z--,b&&R.push(E))
}z+=s;
if(m&&s!==z){
for(g=0;
f=q[g];
g++)f(R,u,e,c);
if(b){
if(0<z)for(;
s--;
)!R[s]&&!u[s]&&(u[s]=Vc.call(p));
u=Hb(u)
}Wa.apply(p,u);
r&&!b&&0<u.length&&1<z+q.length&&X.uniqueSort(p)
}return r&&(sb=v,Ib=F),R
};
c=(y.el=0,m?oa(y):y);
p=uc(b,c)
}return p
};
if(na.querySelectorAll){
var wc,cd=Sb,dd=/'|\\/g,ed=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,ta=[":focus"],Kb=[":active",":focus"],Lb=la.matchesSelector||la.mozMatchesSelector||la.webkitMatchesSelector||la.oMatchesSelector||
la.msMatchesSelector;
Aa(function(b){
b.innerHTML="<select><option selected=''></option></select>";
b.querySelectorAll("[selected]").length||ta.push("\\[[\\x20\\t\\r\\n\\f]*(?:checked|disabled|ismap|multiple|readonly|selected|value)");
b.querySelectorAll(":checked").length||ta.push(":checked")
});
Aa(function(b){
b.innerHTML="<p test=''></p>";
b.querySelectorAll("[test^='']").length&&ta.push("[*^$]=[\\x20\\t\\r\\n\\f]*(?:\"\"|'')");
b.innerHTML="<input type='hidden'/>";
b.querySelectorAll(":enabled").length||
ta.push(":enabled",":disabled")
});
ta=RegExp(ta.join("|"));
Sb=function(b,e,c,q,l){
if(!q&&!l&&(!ta||!ta.test(b))){
var p,m,d=!0,y=ea;
m=e;
p=9===e.nodeType&&b;
if(1===e.nodeType&&"object"!==e.nodeName.toLowerCase()){
p=za(b);
(d=e.getAttribute("id"))?y=d.replace(dd,"\\$&"):e.setAttribute("id",y);
y="[id='"+y+"'] ";
for(m=p.length;
m--;
)p[m]=y+p[m].join("");
m=Yb.test(b)&&e.parentNode||e;
p=p.join(",")
}if(p)try{
return Wa.apply(c,Xa.call(m.querySelectorAll(p),0)),c
}catch(g){

}finally{
d||e.removeAttribute("id")
}
}return cd(b,
e,c,q,l)
};
Lb&&(Aa(function(b){
wc=Lb.call(b,"div");
try{
Lb.call(b,"[test!='']:sizzle"),Kb.push("!=",cc)
}catch(e){

}
}),Kb=RegExp(Kb.join("|")),X.matchesSelector=function(b,e){
e=e.replace(ed,"='$1']");
if(!Eb(b)&&!Kb.test(e)&&(!ta||!ta.test(e)))try{
var c=Lb.call(b,e);
if(c||wc||b.document&&11!==b.document.nodeType)return c
}catch(q){

}return 0<X(e,null,null,[b]).length
})
}ca.pseudos.nth=ca.pseudos.eq;
ca.filters=rc.prototype=ca.pseudos;
ca.setFilters=new rc;
X.attr=l.attr;
l.find=X;
l.expr=X.selectors;
l.expr[":"]=
l.expr.pseudos;
l.unique=X.uniqueSort;
l.text=X.getText;
l.isXMLDoc=X.isXML;
l.contains=X.contains;
var fd=/Until$/,gd=/^(?:parents|prev(?:Until|All))/,Nc=/^.[^:#\[\.,]*$/,xc=l.expr.match.needsContext,hd={
children:!0,contents:!0,next:!0,prev:!0
};
l.fn.extend({
find:function(b){
var e,c,q,p,m,d,y=this;
if("string"!=typeof b)return l(b).filter(function(){
e=0;
for(c=y.length;
e<c;
e++)if(l.contains(y[e],this))return!0
});
d=this.pushStack("","find",b);
e=0;
for(c=this.length;
e<c;
e++)if(q=d.length,l.find(b,this[e],d),
0<e)for(p=q;
p<d.length;
p++)for(m=0;
m<q;
m++)if(d[m]===d[p]){
d.splice(p--,1);
break
}return d
},has:function(b){
var e,c=l(b,this),q=c.length;
return this.filter(function(){
for(e=0;
e<q;
e++)if(l.contains(this,c[e]))return!0
})
},not:function(b){
return this.pushStack(x(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(x(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?xc.test(b)?0<=l(b,this.context).index(this[0]):0<l.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,
e){
for(var c,q=0,p=this.length,m=[],d=xc.test(b)||"string"!=typeof b?l(b,e||this.context):0;
q<p;
q++)for(c=this[q];
c&&c.ownerDocument&&c!==e&&11!==c.nodeType;
){
if(d?-1<d.index(c):l.find.matchesSelector(c,b)){
m.push(c);
break
}c=c.parentNode
}return m=1<m.length?l.unique(m):m,this.pushStack(m,"closest",b)
},index:function(b){
return b?"string"==typeof b?l.inArray(this[0],l(b)):l.inArray(b.jquery?b[0]:b,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(b,e){
var c="string"==typeof b?
l(b,e):l.makeArray(b&&b.nodeType?[b]:b),q=l.merge(this.get(),c);
return this.pushStack(t(c[0])||t(q[0])?q:l.unique(q))
},addBack:function(b){
return this.add(null==b?this.prevObject:this.prevObject.filter(b))
}
});
l.fn.andSelf=l.fn.addBack;
l.each({
parent:function(b){
return(b=b.parentNode)&&11!==b.nodeType?b:null
},parents:function(b){
return l.dir(b,"parentNode")
},parentsUntil:function(b,e,c){
return l.dir(b,"parentNode",c)
},next:function(b){
return v(b,"nextSibling")
},prev:function(b){
return v(b,"previousSibling")
},
nextAll:function(b){
return l.dir(b,"nextSibling")
},prevAll:function(b){
return l.dir(b,"previousSibling")
},nextUntil:function(b,e,c){
return l.dir(b,"nextSibling",c)
},prevUntil:function(b,e,c){
return l.dir(b,"previousSibling",c)
},siblings:function(b){
return l.sibling((b.parentNode||{

}).firstChild,b)
},children:function(b){
return l.sibling(b.firstChild)
},contents:function(b){
return l.nodeName(b,"iframe")?b.contentDocument||b.contentWindow.document:l.merge([],b.childNodes)
}
},function(b,e){
l.fn[b]=function(c,
q){
var p=l.map(this,e,c);
return fd.test(b)||(q=c),q&&"string"==typeof q&&(p=l.filter(q,p)),p=1<this.length&&!hd[b]?l.unique(p):p,1<this.length&&gd.test(b)&&(p=p.reverse()),this.pushStack(p,b,y.call(arguments).join(","))
}
});
l.extend({
filter:function(b,e,c){
return c&&(b=":not("+b+")"),1===e.length?l.find.matchesSelector(e[0],b)?[e[0]]:[]:l.find.matches(b,e)
},dir:function(b,e,q){
var p=[];
for(b=b[e];
b&&9!==b.nodeType&&(q===c||1!==b.nodeType||!l(b).is(q));
)1===b.nodeType&&p.push(b),b=b[e];
return p
},sibling:function(b,
e){
for(var c=[];
b;
b=b.nextSibling)1===b.nodeType&&b!==e&&c.push(b);
return c
}
});
var jc="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",id=/ jQuery\d+="(?:null|\d+)"/g,dc=/^\s+/,yc=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,zc=/<([\w:]+)/,jd=/<tbody/i,kd=/<|&#?\w+;
/,ld=/<(?:script|style|link)/i,md=/<(?:script|object|embed|option|style)/i,ec=RegExp("<(?:"+jc+")[\\s/>]",
"i"),kc=/^(?:checkbox|radio)$/,Ac=/checked\s*(?:[^=]|=\s*.checked.)/i,nd=/\/(java|ecma)script/i,od=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,ka={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},Bc=C(G),fc=Bc.appendChild(G.createElement("div"));

ka.optgroup=ka.option;
ka.tbody=ka.tfoot=ka.colgroup=ka.caption=ka.thead;
ka.th=ka.td;
l.support.htmlSerialize||(ka._default=[1,"X<div>","</div>"]);
l.fn.extend({
text:function(b){
return l.access(this,function(b){
return b===c?l.text(this):this.empty().append((this[0]&&this[0].ownerDocument||G).createTextNode(b))
},null,b,arguments.length)
},wrapAll:function(b){
if(l.isFunction(b))return this.each(function(e){
l(this).wrapAll(b.call(this,e))
});
if(this[0]){
var e=l(b,this[0].ownerDocument).eq(0).clone(!0);
this[0].parentNode&&
e.insertBefore(this[0]);
e.map(function(){
for(var b=this;
b.firstChild&&1===b.firstChild.nodeType;
)b=b.firstChild;
return b
}).append(this)
}return this
},wrapInner:function(b){
return l.isFunction(b)?this.each(function(e){
l(this).wrapInner(b.call(this,e))
}):this.each(function(){
var e=l(this),c=e.contents();
c.length?c.wrapAll(b):e.append(b)
})
},wrap:function(b){
var e=l.isFunction(b);
return this.each(function(c){
l(this).wrapAll(e?b.call(this,c):b)
})
},unwrap:function(){
return this.parent().each(function(){
l.nodeName(this,
"body")||l(this).replaceWith(this.childNodes)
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
if(!t(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this)
});
if(arguments.length){
var b=l.clean(arguments);
return this.pushStack(l.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!t(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this.nextSibling)
});
if(arguments.length){
var b=l.clean(arguments);
return this.pushStack(l.merge(this,b),"after",this.selector)
}
},remove:function(b,e){
for(var c,q=0;
null!=(c=this[q]);
q++)if(!b||l.filter(b,[c]).length)!e&&1===c.nodeType&&(l.cleanData(c.getElementsByTagName("*")),l.cleanData([c])),c.parentNode&&c.parentNode.removeChild(c);
return this
},empty:function(){
for(var b,
e=0;
null!=(b=this[e]);
e++)for(1===b.nodeType&&l.cleanData(b.getElementsByTagName("*"));
b.firstChild;
)b.removeChild(b.firstChild);
return this
},clone:function(b,e){
return b=null==b?!1:b,e=null==e?b:e,this.map(function(){
return l.clone(this,b,e)
})
},html:function(b){
return l.access(this,function(b){
var e=this[0]||{

},q=0,p=this.length;
if(b===c)return 1===e.nodeType?e.innerHTML.replace(id,""):c;
if("string"==typeof b&&!ld.test(b)&&(l.support.htmlSerialize||!ec.test(b))&&(l.support.leadingWhitespace||!dc.test(b))&&
!ka[(zc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(yc,"<$1></$2>");
try{
for(;
q<p;
q++)e=this[q]||{

},1===e.nodeType&&(l.cleanData(e.getElementsByTagName("*")),e.innerHTML=b);
e=0
}catch(m){

}
}e&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return t(this[0])?this.length?this.pushStack(l(l.isFunction(b)?b():b),"replaceWith",b):this:l.isFunction(b)?this.each(function(e){
var c=l(this),q=c.html();
c.replaceWith(b.call(this,e,q))
}):("string"!=typeof b&&(b=l(b).detach()),this.each(function(){
var e=
this.nextSibling,c=this.parentNode;
l(this).remove();
e?l(e).before(b):l(c).append(b)
}))
},detach:function(b){
return this.remove(b,!0)
},domManip:function(b,e,q){
b=[].concat.apply([],b);
var p,m,d,y=0,g=b[0],f=[],u=this.length;
if(!l.support.checkClone&&1<u&&"string"==typeof g&&Ac.test(g))return this.each(function(){
l(this).domManip(b,e,q)
});
if(l.isFunction(g))return this.each(function(p){
var m=l(this);
b[0]=g.call(this,p,e?m.html():c);
m.domManip(b,e,q)
});
if(this[0]){
p=l.buildFragment(b,this,f);
d=p.fragment;

m=d.firstChild;
1===d.childNodes.length&&(d=m);
if(m){
e=e&&l.nodeName(m,"tr");
for(p=p.cacheable||u-1;
y<u;
y++)q.call(e&&l.nodeName(this[y],"table")?this[y].getElementsByTagName("tbody")[0]||this[y].appendChild(this[y].ownerDocument.createElement("tbody")):this[y],y===p?d:l.clone(d,!0,!0))
}d=m=null;
f.length&&l.each(f,function(b,e){
e.src?l.ajax?l.ajax({
url:e.src,type:"GET",dataType:"script",async:!1,global:!1,"throws":!0
}):l.error("no ajax"):l.globalEval((e.text||e.textContent||e.innerHTML||"").replace(od,
""));
e.parentNode&&e.parentNode.removeChild(e)
})
}return this
}
});
l.buildFragment=function(b,e,q){
var p,m,d,y=b[0];
return e=e||G,e=!e.nodeType&&e[0]||e,e=e.ownerDocument||e,1===b.length&&"string"==typeof y&&512>y.length&&e===G&&"<"===y.charAt(0)&&!md.test(y)&&(l.support.checkClone||!Ac.test(y))&&(l.support.html5Clone||!ec.test(y))&&(m=!0,p=l.fragments[y],d=p!==c),p||(p=e.createDocumentFragment(),l.clean(b,e,p,q),m&&(l.fragments[y]=d&&p)),{
fragment:p,cacheable:m
}
};
l.fragments={

};
l.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,e){
l.fn[b]=function(c){
var q,p=0,m=[];
c=l(c);
var d=c.length;
q=1===this.length&&this[0].parentNode;
if((null==q||q&&11===q.nodeType&&1===q.childNodes.length)&&1===d)return c[e](this[0]),this;
for(;
p<d;
p++)q=(0<p?this.clone(!0):this).get(),l(c[p])[e](q),m=m.concat(q);
return this.pushStack(m,b,c.selector)
}
});
l.extend({
clone:function(b,e,c){
var q,p,m,d;
l.support.html5Clone||l.isXMLDoc(b)||!ec.test("<"+b.nodeName+
">")?d=b.cloneNode(!0):(fc.innerHTML=b.outerHTML,fc.removeChild(d=fc.firstChild));
if((!l.support.noCloneEvent||!l.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!l.isXMLDoc(b)){
D(b,d);
q=B(b);
p=B(d);
for(m=0;
q[m];
++m)p[m]&&D(q[m],p[m])
}if(e&&(I(b,d),c)){
q=B(b);
p=B(d);
for(m=0;
q[m];
++m)I(q[m],p[m])
}return d
},clean:function(b,e,c,q){
var p,m,d,y,g,f,u,z=e===G&&Bc,s=[];
if(!e||"undefined"==typeof e.createDocumentFragment)e=G;
for(p=0;
null!=(d=b[p]);
p++)if("number"==typeof d&&(d+=""),d){
if("string"==
typeof d)if(kd.test(d)){
z=z||C(e);
f=e.createElement("div");
z.appendChild(f);
d=d.replace(yc,"<$1></$2>");
m=(zc.exec(d)||["",""])[1].toLowerCase();
y=ka[m]||ka._default;
g=y[0];
for(f.innerHTML=y[1]+d+y[2];
g--;
)f=f.lastChild;
if(!l.support.tbody){
g=jd.test(d);
y="table"===m&&!g?f.firstChild&&f.firstChild.childNodes:"<table>"===y[1]&&!g?f.childNodes:[];
for(m=y.length-1;
0<=m;
--m)l.nodeName(y[m],"tbody")&&!y[m].childNodes.length&&y[m].parentNode.removeChild(y[m])
}!l.support.leadingWhitespace&&dc.test(d)&&f.insertBefore(e.createTextNode(dc.exec(d)[0]),
f.firstChild);
d=f.childNodes;
f.parentNode.removeChild(f)
}else d=e.createTextNode(d);
d.nodeType?s.push(d):l.merge(s,d)
}f&&(d=f=z=null);
if(!l.support.appendChecked)for(p=0;
null!=(d=s[p]);
p++)l.nodeName(d,"input")?A(d):"undefined"!=typeof d.getElementsByTagName&&l.grep(d.getElementsByTagName("input"),A);
if(c){
b=function(b){
if(!b.type||nd.test(b.type))return q?q.push(b.parentNode?b.parentNode.removeChild(b):b):c.appendChild(b)
};
for(p=0;
null!=(d=s[p]);
p++)if(!l.nodeName(d,"script")||!b(d))c.appendChild(d),
"undefined"!=typeof d.getElementsByTagName&&(u=l.grep(l.merge([],d.getElementsByTagName("script")),b),s.splice.apply(s,[p+1,0].concat(u)),p+=u.length)
}return s
},cleanData:function(b,e){
for(var c,q,p,m,d=0,y=l.expando,g=l.cache,f=l.support.deleteExpando,u=l.event.special;
null!=(p=b[d]);
d++)if(e||l.acceptData(p))if(c=(q=p[y])&&g[q]){
if(c.events)for(m in c.events)u[m]?l.event.remove(p,m):l.removeEvent(p,m,c.handle);
g[q]&&(delete g[q],f?delete p[y]:p.removeAttribute?p.removeAttribute(y):p[y]=null,l.deletedIds.push(q))
}
}
});

var Mb,Ba;
l.uaMatch=function(b){
b=b.toLowerCase();
b=/(chrome)[ \/]([\w.]+)/.exec(b)||/(webkit)[ \/]([\w.]+)/.exec(b)||/(opera)(?:.*version|)[ \/]([\w.]+)/.exec(b)||/(msie) ([\w.]+)/.exec(b)||0>b.indexOf("compatible")&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(b)||[];
return{
browser:b[1]||"",version:b[2]||"0"
}
};
Mb=l.uaMatch(e.userAgent);
Ba={

};
Mb.browser&&(Ba[Mb.browser]=!0,Ba.version=Mb.version);
Ba.chrome?Ba.webkit=!0:Ba.webkit&&(Ba.safari=!0);
l.browser=Ba;
l.sub=function(){
function b(e,c){
return new b.fn.init(e,
c)
}l.extend(!0,b,this);
b.superclass=this;
b.fn=b.prototype=this();
b.fn.constructor=b;
b.sub=this.sub;
b.fn.init=function(c,q){
return q&&q instanceof l&&!(q instanceof b)&&(q=b(q)),l.fn.init.call(this,c,q,e)
};
b.fn.init.prototype=b.fn;
var e=b(G);
return b
};
var ja,Ka,La,gc=/alpha\([^)]*\)/i,pd=/opacity=([^)]*)/,qd=/^(top|right|bottom|left)$/,rd=/^(none|table(?!-c[ea]).+)/,Cc=/^margin/,Oc=RegExp("^("+fa+")(.*)$","i"),wb=RegExp("^("+fa+")(?!px)[a-z%]+$","i"),sd=RegExp("^([-+])=("+fa+")","i"),Pb={

},td={
position:"absolute",
visibility:"hidden",display:"block"
},Dc={
letterSpacing:0,fontWeight:400
},Ca=["Top","Right","Bottom","Left"],lc=["Webkit","O","Moz","ms"],ud=l.fn.toggle;
l.fn.extend({
css:function(b,e){
return l.access(this,function(b,e,q){
return q!==c?l.style(b,e,q):l.css(b,e)
},b,e,1<arguments.length)
},show:function(){
return r(this,!0)
},hide:function(){
return r(this)
},toggle:function(b,e){
var c="boolean"==typeof b;
return l.isFunction(b)&&l.isFunction(e)?ud.apply(this,arguments):this.each(function(){
(c?b:N(this))?l(this).show():
l(this).hide()
})
}
});
l.extend({
cssHooks:{
opacity:{
get:function(b,e){
if(e){
var c=ja(b,"opacity");
return""===c?"1":c
}
}
}
},cssNumber:{
fillOpacity:!0,fontWeight:!0,lineHeight:!0,opacity:!0,orphans:!0,widows:!0,zIndex:!0,zoom:!0
},cssProps:{
"float":l.support.cssFloat?"cssFloat":"styleFloat"
},style:function(b,e,q,p){
if(b&&!(3===b.nodeType||8===b.nodeType||!b.style)){
var m,d,y,g=l.camelCase(e),f=b.style;
e=l.cssProps[g]||(l.cssProps[g]=O(f,g));
y=l.cssHooks[e]||l.cssHooks[g];
if(q===c)return y&&"get"in y&&(m=
y.get(b,!1,p))!==c?m:f[e];
d=typeof q;
"string"===d&&(m=sd.exec(q))&&(q=(m[1]+1)*m[2]+parseFloat(l.css(b,e)),d="number");
if(!(null==q||"number"===d&&isNaN(q)))if("number"===d&&!l.cssNumber[g]&&(q+="px"),!y||!("set"in y)||(q=y.set(b,q,p))!==c)try{
f[e]=q
}catch(u){

}
}
},css:function(b,e,q,p){
var m,d,y,g=l.camelCase(e);
return e=l.cssProps[g]||(l.cssProps[g]=O(b.style,g)),y=l.cssHooks[e]||l.cssHooks[g],y&&"get"in y&&(m=y.get(b,!0,p)),m===c&&(m=ja(b,e)),"normal"===m&&e in Dc&&(m=Dc[e]),q||p!==c?(d=parseFloat(m),
q||l.isNumeric(d)?d||0:m):m
},swap:function(b,e,c){
var q,l={

};
for(q in e)l[q]=b.style[q],b.style[q]=e[q];
c=c.call(b);
for(q in e)b.style[q]=l[q];
return c
}
});
b.getComputedStyle?ja=function(e,c){
var q,p,m,d,y=b.getComputedStyle(e,null),g=e.style;
return y&&(q=y[c],""===q&&!l.contains(e.ownerDocument,e)&&(q=l.style(e,c)),wb.test(q)&&Cc.test(c)&&(p=g.width,m=g.minWidth,d=g.maxWidth,g.minWidth=g.maxWidth=g.width=q,q=y.width,g.width=p,g.minWidth=m,g.maxWidth=d)),q
}:G.documentElement.currentStyle&&(ja=function(b,
e){
var c,q,l=b.currentStyle&&b.currentStyle[e],p=b.style;
return null==l&&p&&p[e]&&(l=p[e]),wb.test(l)&&!qd.test(e)&&(c=p.left,q=b.runtimeStyle&&b.runtimeStyle.left,q&&(b.runtimeStyle.left=b.currentStyle.left),p.left="fontSize"===e?"1em":l,l=p.pixelLeft+"px",p.left=c,q&&(b.runtimeStyle.left=q)),""===l?"auto":l
});
l.each(["height","width"],function(b,e){
l.cssHooks[e]={
get:function(b,c,q){
if(c)return 0===b.offsetWidth&&rd.test(ja(b,"display"))?l.swap(b,td,function(){
return P(b,e,q)
}):P(b,e,q)
},set:function(b,
c,q){
return J(b,c,q?M(b,e,q,l.support.boxSizing&&"border-box"===l.css(b,"boxSizing")):0)
}
}
});
l.support.opacity||(l.cssHooks.opacity={
get:function(b,e){
return pd.test((e&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":e?"1":""
},set:function(b,e){
var c=b.style,q=b.currentStyle,p=l.isNumeric(e)?"alpha(opacity="+100*e+")":"",m=q&&q.filter||c.filter||"";
c.zoom=1;
if(!(1<=e&&""===l.trim(m.replace(gc,""))&&c.removeAttribute&&(c.removeAttribute("filter"),q&&!q.filter)))c.filter=
gc.test(m)?m.replace(gc,p):m+" "+p
}
});
l(function(){
l.support.reliableMarginRight||(l.cssHooks.marginRight={
get:function(b,e){
return l.swap(b,{
display:"inline-block"
},function(){
if(e)return ja(b,"marginRight")
})
}
});
!l.support.pixelPosition&&l.fn.position&&l.each(["top","left"],function(b,e){
l.cssHooks[e]={
get:function(b,c){
if(c){
var q=ja(b,e);
return wb.test(q)?l(b).position()[e]+"px":q
}
}
}
})
});
l.expr&&l.expr.filters&&(l.expr.filters.hidden=function(b){
return 0===b.offsetWidth&&0===b.offsetHeight||!l.support.reliableHiddenOffsets&&
"none"===(b.style&&b.style.display||ja(b,"display"))
},l.expr.filters.visible=function(b){
return!l.expr.filters.hidden(b)
});
l.each({
margin:"",padding:"",border:"Width"
},function(b,e){
l.cssHooks[b+e]={
expand:function(c){
var q="string"==typeof c?c.split(" "):[c],p={

};
for(c=0;
4>c;
c++)p[b+Ca[c]+e]=q[c]||q[c-2]||q[0];
return p
}
};
Cc.test(b)||(l.cssHooks[b+e].set=J)
});
var vd=/%20/g,Pc=/\[\]$/,Ec=/\r?\n/g,wd=/^(?:color|date|datetime|datetime-local|email|hidden|month|number|password|range|search|tel|text|time|url|week)$/i,
xd=/^(?:select|textarea)/i;
l.fn.extend({
serialize:function(){
return l.param(this.serializeArray())
},serializeArray:function(){
return this.map(function(){
return this.elements?l.makeArray(this.elements):this
}).filter(function(){
return this.name&&!this.disabled&&(this.checked||xd.test(this.nodeName)||wd.test(this.type))
}).map(function(b,e){
var c=l(this).val();
return null==c?null:l.isArray(c)?l.map(c,function(b){
return{
name:e.name,value:b.replace(Ec,"\r\n")
}
}):{
name:e.name,value:c.replace(Ec,"\r\n")
}
}).get()
}
});

l.param=function(b,e){
var q,p=[],m=function(b,e){
e=l.isFunction(e)?e():null==e?"":e;
p[p.length]=encodeURIComponent(b)+"="+encodeURIComponent(e)
};
e===c&&(e=l.ajaxSettings&&l.ajaxSettings.traditional);
if(l.isArray(b)||b.jquery&&!l.isPlainObject(b))l.each(b,function(){
m(this.name,this.value)
});
else for(q in b)U(q,b[q],e,m);
return p.join("&").replace(vd,"+")
};
var Za,Ja,yd=/#.*$/,zd=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Ad=/^(?:GET|HEAD)$/,Bd=/^\/\//,Fc=/\?/,Cd=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Dd=/([?&])_=[^&]*/,Gc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,Hc=l.fn.load,Qb={

},Ic={

},Jc=["*/"]+["*"];
try{
Ja=W.href
}catch(Ld){
Ja=G.createElement("a"),Ja.href="",Ja=Ja.href
}Za=Gc.exec(Ja.toLowerCase())||[];
l.fn.load=function(b,e,q){
if("string"!=typeof b&&Hc)return Hc.apply(this,arguments);
if(!this.length)return this;
var p,m,d,y=this,g=b.indexOf(" ");
return 0<=g&&(p=b.slice(g,b.length),b=b.slice(0,g)),l.isFunction(e)?(q=e,e=c):e&&"object"==typeof e&&(m="POST"),l.ajax({
url:b,type:m,dataType:"html",
data:e,complete:function(b,e){
q&&y.each(q,d||[b.responseText,e,b])
}
}).done(function(b){
d=arguments;
y.html(p?l("<div>").append(b.replace(Cd,"")).find(p):b)
}),this
};
l.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,e){
l.fn[e]=function(b){
return this.on(e,b)
}
});
l.each(["get","post"],function(b,e){
l[e]=function(b,q,p,m){
return l.isFunction(q)&&(m=m||p,p=q,q=c),l.ajax({
type:e,url:b,data:q,success:p,dataType:m
})
}
});
l.extend({
getScript:function(b,e){
return l.get(b,
c,e,"script")
},getJSON:function(b,e,c){
return l.get(b,e,c,"json")
},ajaxSetup:function(b,e){
return e?Q(b,l.ajaxSettings):(e=b,b=l.ajaxSettings),Q(b,e),b
},ajaxSettings:{
url:Ja,isLocal:/^(?:about|app|app\-storage|.+\-extension|file|res|widget):$/.test(Za[1]),global:!0,type:"GET",contentType:"application/x-www-form-urlencoded;
 charset=UTF-8",processData:!0,async:!0,accepts:{
xml:"application/xml, text/xml",html:"text/html",text:"text/plain",json:"application/json, text/javascript","*":Jc
},contents:{
xml:/xml/,
html:/html/,json:/json/
},responseFields:{
xml:"responseXML",text:"responseText"
},converters:{
"* text":b.String,"text html":!0,"text json":l.parseJSON,"text xml":l.parseXML
},flatOptions:{
context:!0,url:!0
}
},ajaxPrefilter:K(Qb),ajaxTransport:K(Ic),ajax:function(b,e){
function q(b,e,d,f){
var z,n,L,W,x,B=e;
if(2!==ha){
ha=2;
g&&clearTimeout(g);
y=c;
m=f||"";
G.readyState=0<b?4:0;
if(d){
W=s;
f=G;
var E,A,ia,J,F=W.contents,fa=W.dataTypes,M=W.responseFields;
for(A in M)A in d&&(f[M[A]]=d[A]);
for(;
"*"===fa[0];
)fa.shift(),
E===c&&(E=W.mimeType||f.getResponseHeader("content-type"));
if(E)for(A in F)if(F[A]&&F[A].test(E)){
fa.unshift(A);
break
}if(fa[0]in d)ia=fa[0];
else{
for(A in d){
if(!fa[0]||W.converters[A+" "+fa[0]]){
ia=A;
break
}J||(J=A)
}ia=ia||J
}W=d=ia?(ia!==fa[0]&&fa.unshift(ia),d[ia]):void 0
}if(200<=b&&300>b||304===b)if(s.ifModified&&(x=G.getResponseHeader("Last-Modified"),x&&(l.lastModified[p]=x),x=G.getResponseHeader("Etag"),x&&(l.etag[p]=x)),304===b)B="notmodified",z=!0;
else{
var ba;
a:{
z=s;
n=W;
var ua,B=z.dataTypes.slice();

d=B[0];
E={

};
A=0;
z.dataFilter&&(n=z.dataFilter(n,z.dataType));
if(B[1])for(ba in z.converters)E[ba.toLowerCase()]=z.converters[ba];
for(;
L=B[++A];
)if("*"!==L){
if("*"!==d&&d!==L){
ba=E[d+" "+L]||E["* "+L];
if(!ba)for(ua in E)if(x=ua.split(" "),x[1]===L&&(ba=E[d+" "+x[0]]||E["* "+x[0]])){
!0===ba?ba=E[ua]:!0!==E[ua]&&(L=x[0],B.splice(A--,0,L));
break
}if(!0!==ba)if(ba&&z["throws"])n=ba(n);
else try{
n=ba(n)
}catch(C){
ba={
state:"parsererror",error:ba?C:"No conversion from "+d+" to "+L
};
break a
}
}d=L
}ba={
state:"success",
data:n
}
}z=ba;
B=z.state;
n=z.data;
L=z.error;
z=!L
}else if(L=B,!B||b)B="error",0>b&&(b=0);
G.status=b;
G.statusText=(e||B)+"";
z?D.resolveWith(R,[n,B,G]):D.rejectWith(R,[G,B,L]);
G.statusCode(H);
H=c;
u&&r.trigger("ajax"+(z?"Success":"Error"),[G,s,z?n:L]);
v.fireWith(R,[G,B]);
u&&(r.trigger("ajaxComplete",[G,s]),--l.active||l.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(e=b,b=c);
e=e||{

};
var p,m,d,y,g,f,u,z,s=l.ajaxSetup({

},e),R=s.context||s,r=R!==s&&(R.nodeType||R instanceof l)?l(R):l.event,D=l.Deferred(),
v=l.Callbacks("once memory"),H=s.statusCode||{

},n={

},L={

},ha=0,W="canceled",G={
readyState:0,setRequestHeader:function(b,e){
if(!ha){
var c=b.toLowerCase();
b=L[c]=L[c]||b;
n[b]=e
}return this
},getAllResponseHeaders:function(){
return 2===ha?m:null
},getResponseHeader:function(b){
var e;
if(2===ha){
if(!d)for(d={

};
e=zd.exec(m);
)d[e[1].toLowerCase()]=e[2];
e=d[b.toLowerCase()]
}return e===c?null:e
},overrideMimeType:function(b){
return ha||(s.mimeType=b),this
},abort:function(b){
return b=b||W,y&&y.abort(b),q(0,b),
this
}
};
D.promise(G);
G.success=G.done;
G.error=G.fail;
G.complete=v.add;
G.statusCode=function(b){
if(b){
var e;
if(2>ha)for(e in b)H[e]=[H[e],b[e]];
else e=b[G.status],G.always(e)
}return this
};
s.url=((b||s.url)+"").replace(yd,"").replace(Bd,Za[1]+"//");
s.dataTypes=l.trim(s.dataType||"*").toLowerCase().split(qa);
null==s.crossDomain&&(f=Gc.exec(s.url.toLowerCase())||!1,s.crossDomain=f&&f.join(":")+(f[3]?"":"http:"===f[1]?80:443)!==Za.join(":")+(Za[3]?"":"http:"===Za[1]?80:443));
s.data&&s.processData&&"string"!=
typeof s.data&&(s.data=l.param(s.data,s.traditional));
Y(Qb,s,e,G);
if(2===ha)return G;
u=s.global;
s.type=s.type.toUpperCase();
s.hasContent=!Ad.test(s.type);
u&&0===l.active++&&l.event.trigger("ajaxStart");
if(!s.hasContent&&(s.data&&(s.url+=(Fc.test(s.url)?"&":"?")+s.data,delete s.data),p=s.url,!1===s.cache)){
f=l.now();
var x=s.url.replace(Dd,"$1_="+f);
s.url=x+(x===s.url?(Fc.test(s.url)?"&":"?")+"_="+f:"")
}(s.data&&s.hasContent&&!1!==s.contentType||e.contentType)&&G.setRequestHeader("Content-Type",s.contentType);

s.ifModified&&(p=p||s.url,l.lastModified[p]&&G.setRequestHeader("If-Modified-Since",l.lastModified[p]),l.etag[p]&&G.setRequestHeader("If-None-Match",l.etag[p]));
G.setRequestHeader("Accept",s.dataTypes[0]&&s.accepts[s.dataTypes[0]]?s.accepts[s.dataTypes[0]]+("*"!==s.dataTypes[0]?", "+Jc+";
 q=0.01":""):s.accepts["*"]);
for(z in s.headers)G.setRequestHeader(z,s.headers[z]);
if(!s.beforeSend||!1!==s.beforeSend.call(R,G,s)&&2!==ha){
W="abort";
for(z in{
success:1,error:1,complete:1
})G[z](s[z]);
if(y=Y(Ic,s,
e,G)){
G.readyState=1;
u&&r.trigger("ajaxSend",[G,s]);
s.async&&0<s.timeout&&(g=setTimeout(function(){
G.abort("timeout")
},s.timeout));
try{
ha=1,y.send(n,q)
}catch(B){
if(2>ha)q(-1,B);
else throw B;

}
}else q(-1,"No Transport");
return G
}return G.abort()
},active:0,lastModified:{

},etag:{

}
});
var Kc=[],Ed=/\?/,Nb=/(=)\?(?=&|$)|\?\?/,Fd=l.now();
l.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var b=Kc.pop()||l.expando+"_"+Fd++;
return this[b]=!0,b
}
});
l.ajaxPrefilter("json jsonp",function(e,q,p){
var m,d,y,g=
e.data,f=e.url,s=!1!==e.jsonp,u=s&&Nb.test(f),z=s&&!u&&"string"==typeof g&&!(e.contentType||"").indexOf("application/x-www-form-urlencoded")&&Nb.test(g);
if("jsonp"===e.dataTypes[0]||u||z)return m=e.jsonpCallback=l.isFunction(e.jsonpCallback)?e.jsonpCallback():e.jsonpCallback,d=b[m],u?e.url=f.replace(Nb,"$1"+m):z?e.data=g.replace(Nb,"$1"+m):s&&(e.url+=(Ed.test(f)?"&":"?")+e.jsonp+"="+m),e.converters["script json"]=function(){
return y||l.error(m+" was not called"),y[0]
},e.dataTypes[0]="json",b[m]=function(){
y=
arguments
},p.always(function(){
b[m]=d;
e[m]&&(e.jsonpCallback=q.jsonpCallback,Kc.push(m));
y&&l.isFunction(d)&&d(y[0]);
y=d=c
}),"script"
});
l.ajaxSetup({
accepts:{
script:"text/javascript, application/javascript, application/ecmascript, application/x-ecmascript"
},contents:{
script:/javascript|ecmascript/
},converters:{
"text script":function(b){
return l.globalEval(b),b
}
}
});
l.ajaxPrefilter("script",function(b){
b.cache===c&&(b.cache=!1);
b.crossDomain&&(b.type="GET",b.global=!1)
});
l.ajaxTransport("script",function(b){
if(b.crossDomain){
var e,
q=G.head||G.getElementsByTagName("head")[0]||G.documentElement;
return{
send:function(p,l){
e=G.createElement("script");
e.async="async";
b.scriptCharset&&(e.charset=b.scriptCharset);
e.src=b.url;
e.onload=e.onreadystatechange=function(b,p){
if(p||!e.readyState||/loaded|complete/.test(e.readyState))e.onload=e.onreadystatechange=null,q&&e.parentNode&&q.removeChild(e),e=c,p||l(200,"success")
};
q.insertBefore(e,q.firstChild)
},abort:function(){
e&&e.onload(0,1)
}
}
}
});
var $a,hc=b.ActiveXObject?function(){
for(var b in $a)$a[b](0,
1)
}:!1,Gd=0;
l.ajaxSettings.xhr=b.ActiveXObject?function(){
var e;
if(!(e=!this.isLocal&&T()))a:{
try{
e=new b.ActiveXObject("Microsoft.XMLHTTP");
break a
}catch(c){

}e=void 0
}return e
}:T;
var ic=l.ajaxSettings.xhr();
l.extend(l.support,{
ajax:!!ic,cors:!!ic&&"withCredentials"in ic
});
l.support.ajax&&l.ajaxTransport(function(e){
if(!e.crossDomain||l.support.cors){
var q;
return{
send:function(p,m){
var d,y,g=e.xhr();
e.username?g.open(e.type,e.url,e.async,e.username,e.password):g.open(e.type,e.url,e.async);
if(e.xhrFields)for(y in e.xhrFields)g[y]=
e.xhrFields[y];
e.mimeType&&g.overrideMimeType&&g.overrideMimeType(e.mimeType);
!e.crossDomain&&!p["X-Requested-With"]&&(p["X-Requested-With"]="XMLHttpRequest");
try{
for(y in p)g.setRequestHeader(y,p[y])
}catch(f){

}g.send(e.hasContent&&e.data||null);
q=function(b,p){
var y,f,s,u,z;
try{
if(q&&(p||4===g.readyState))if(q=c,d&&(g.onreadystatechange=l.noop,hc&&delete $a[d]),p)4!==g.readyState&&g.abort();
else{
y=g.status;
s=g.getAllResponseHeaders();
u={

};
(z=g.responseXML)&&z.documentElement&&(u.xml=z);
try{
u.text=
g.responseText
}catch(R){

}try{
f=g.statusText
}catch(r){
f=""
}!y&&e.isLocal&&!e.crossDomain?y=u.text?200:404:1223===y&&(y=204)
}
}catch(D){
p||m(-1,D)
}u&&m(y,f,u,s)
};
e.async?4===g.readyState?setTimeout(q,0):(d=++Gd,hc&&($a||($a={

},l(b).unload(hc)),$a[d]=q),g.onreadystatechange=q):q()
},abort:function(){
q&&q(0,1)
}
}
}
});
var xb,Ob,Hd=/^(?:toggle|show|hide)$/,Id=RegExp("^(?:([-+])=|)("+fa+")([a-z%]*)$","i"),Jd=/queueHooks$/,yb=[function(b,e,c){
var q,p,m,d,y,g,f=this,s=b.style,u={

},z=[],R=b.nodeType&&N(b);
c.queue||
(y=l._queueHooks(b,"fx"),null==y.unqueued&&(y.unqueued=0,g=y.empty.fire,y.empty.fire=function(){
y.unqueued||g()
}),y.unqueued++,f.always(function(){
f.always(function(){
y.unqueued--;
l.queue(b,"fx").length||y.empty.fire()
})
}));
1===b.nodeType&&("height"in e||"width"in e)&&(c.overflow=[s.overflow,s.overflowX,s.overflowY],"inline"===l.css(b,"display")&&"none"===l.css(b,"float")&&(!l.support.inlineBlockNeedsLayout||"inline"===S(b.nodeName)?s.display="inline-block":s.zoom=1));
c.overflow&&(s.overflow="hidden",
l.support.shrinkWrapBlocks||f.done(function(){
s.overflow=c.overflow[0];
s.overflowX=c.overflow[1];
s.overflowY=c.overflow[2]
}));
for(q in e)p=e[q],Hd.exec(p)&&(delete e[q],p!==(R?"hide":"show")&&z.push(q));
if(p=z.length){
m=l._data(b,"fxshow")||l._data(b,"fxshow",{

});
R?l(b).show():f.done(function(){
l(b).hide()
});
f.done(function(){
var e;
l.removeData(b,"fxshow",!0);
for(e in u)l.style(b,e,u[e])
});
for(q=0;
q<p;
q++)e=z[q],d=f.createTween(e,R?m[e]:0),u[e]=m[e]||l.style(b,e),e in m||(m[e]=d.start,R&&(d.end=d.start,
d.start="width"===e||"height"===e?1:0))
}
}],ab={
"*":[function(b,e){
var c,q,p=this.createTween(b,e),m=Id.exec(e),d=p.cur(),y=+d||0,g=1,f=20;
if(m){
c=+m[2];
q=m[3]||(l.cssNumber[b]?"":"px");
if("px"!==q&&y){
y=l.css(p.elem,b,!0)||c||1;
do g=g||".5",y/=g,l.style(p.elem,b,y+q);
while(g!==(g=p.cur()/d)&&1!==g&&--f)
}p.unit=q;
p.start=y;
p.end=m[1]?y+(m[1]+1)*c:c
}return p
}]
};
l.Animation=l.extend(V,{
tweener:function(b,e){
l.isFunction(b)?(e=b,b=["*"]):b=b.split(" ");
for(var c,q=0,p=b.length;
q<p;
q++)c=b[q],ab[c]=ab[c]||
[],ab[c].unshift(e)
},prefilter:function(b,e){
e?yb.unshift(b):yb.push(b)
}
});
l.Tween=m;
m.prototype={
constructor:m,init:function(b,e,c,q,p,m){
this.elem=b;
this.prop=c;
this.easing=p||"swing";
this.options=e;
this.start=this.now=this.cur();
this.end=q;
this.unit=m||(l.cssNumber[c]?"":"px")
},cur:function(){
var b=m.propHooks[this.prop];
return b&&b.get?b.get(this):m.propHooks._default.get(this)
},run:function(b){
var e,c=m.propHooks[this.prop];
return this.options.duration?this.pos=e=l.easing[this.easing](b,this.options.duration*
b,0,1,this.options.duration):this.pos=e=b,this.now=(this.end-this.start)*e+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),c&&c.set?c.set(this):m.propHooks._default.set(this),this
}
};
m.prototype.init.prototype=m.prototype;
m.propHooks={
_default:{
get:function(b){
var e;
return null==b.elem[b.prop]||b.elem.style&&null!=b.elem.style[b.prop]?(e=l.css(b.elem,b.prop,!1,""),!e||"auto"===e?0:e):b.elem[b.prop]
},set:function(b){
l.fx.step[b.prop]?l.fx.step[b.prop](b):b.elem.style&&
(null!=b.elem.style[l.cssProps[b.prop]]||l.cssHooks[b.prop])?l.style(b.elem,b.prop,b.now+b.unit):b.elem[b.prop]=b.now
}
}
};
m.propHooks.scrollTop=m.propHooks.scrollLeft={
set:function(b){
b.elem.nodeType&&b.elem.parentNode&&(b.elem[b.prop]=b.now)
}
};
l.each(["toggle","show","hide"],function(b,e){
var c=l.fn[e];
l.fn[e]=function(q,p,m){
return null==q||"boolean"==typeof q||!b&&l.isFunction(q)&&l.isFunction(p)?c.apply(this,arguments):this.animate(u(e,!0),q,p,m)
}
});
l.fn.extend({
fadeTo:function(b,e,c,q){
return this.filter(N).css("opacity",
0).show().end().animate({
opacity:e
},b,c,q)
},animate:function(b,e,c,q){
var p=l.isEmptyObject(b),m=l.speed(e,c,q);
e=function(){
var e=V(this,l.extend({

},b),m);
p&&e.stop(!0)
};
return p||!1===m.queue?this.each(e):this.queue(m.queue,e)
},stop:function(b,e,q){
var p=function(b){
var e=b.stop;
delete b.stop;
e(q)
};
return"string"!=typeof b&&(q=e,e=b,b=c),e&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var e=!0,c=null!=b&&b+"queueHooks",m=l.timers,d=l._data(this);
if(c)d[c]&&d[c].stop&&p(d[c]);
else for(c in d)d[c]&&
d[c].stop&&Jd.test(c)&&p(d[c]);
for(c=m.length;
c--;
)m[c].elem===this&&(null==b||m[c].queue===b)&&(m[c].anim.stop(q),e=!1,m.splice(c,1));
(e||!q)&&l.dequeue(this,b)
})
}
});
l.each({
slideDown:u("show"),slideUp:u("hide"),slideToggle:u("toggle"),fadeIn:{
opacity:"show"
},fadeOut:{
opacity:"hide"
},fadeToggle:{
opacity:"toggle"
}
},function(b,e){
l.fn[b]=function(b,c,q){
return this.animate(e,b,c,q)
}
});
l.speed=function(b,e,c){
var q=b&&"object"==typeof b?l.extend({

},b):{
complete:c||!c&&e||l.isFunction(b)&&b,duration:b,
easing:c&&e||e&&!l.isFunction(e)&&e
};
q.duration=l.fx.off?0:"number"==typeof q.duration?q.duration:q.duration in l.fx.speeds?l.fx.speeds[q.duration]:l.fx.speeds._default;
if(null==q.queue||!0===q.queue)q.queue="fx";
return q.old=q.complete,q.complete=function(){
l.isFunction(q.old)&&q.old.call(this);
q.queue&&l.dequeue(this,q.queue)
},q
};
l.easing={
linear:function(b){
return b
},swing:function(b){
return 0.5-Math.cos(b*Math.PI)/2
}
};
l.timers=[];
l.fx=m.prototype.init;
l.fx.tick=function(){
for(var b,e=l.timers,
c=0;
c<e.length;
c++)b=e[c],!b()&&e[c]===b&&e.splice(c--,1);
e.length||l.fx.stop()
};
l.fx.timer=function(b){
b()&&l.timers.push(b)&&!Ob&&(Ob=setInterval(l.fx.tick,l.fx.interval))
};
l.fx.interval=13;
l.fx.stop=function(){
clearInterval(Ob);
Ob=null
};
l.fx.speeds={
slow:600,fast:200,_default:400
};
l.fx.step={

};
l.expr&&l.expr.filters&&(l.expr.filters.animated=function(b){
return l.grep(l.timers,function(e){
return b===e.elem
}).length
});
var Lc=/^(?:body|html)$/i;
l.fn.offset=function(b){
if(arguments.length)return b===
c?this:this.each(function(e){
l.offset.setOffset(this,b,e)
});
var e,q,p,m,d,y,g,f={
top:0,left:0
},s=this[0],u=s&&s.ownerDocument;
if(u)return(q=u.body)===s?l.offset.bodyOffset(s):(e=u.documentElement,l.contains(e,s)?("undefined"!=typeof s.getBoundingClientRect&&(f=s.getBoundingClientRect()),p=H(u),m=e.clientTop||q.clientTop||0,d=e.clientLeft||q.clientLeft||0,y=p.pageYOffset||e.scrollTop,g=p.pageXOffset||e.scrollLeft,{
top:f.top+y-m,left:f.left+g-d
}):f)
};
l.offset={
bodyOffset:function(b){
var e=b.offsetTop,
c=b.offsetLeft;
return l.support.doesNotIncludeMarginInBodyOffset&&(e+=parseFloat(l.css(b,"marginTop"))||0,c+=parseFloat(l.css(b,"marginLeft"))||0),{
top:e,left:c
}
},setOffset:function(b,e,c){
var q=l.css(b,"position");
"static"===q&&(b.style.position="relative");
var p=l(b),m=p.offset(),d=l.css(b,"top"),y=l.css(b,"left"),g={

},f={

},s,u;
("absolute"===q||"fixed"===q)&&-1<l.inArray("auto",[d,y])?(f=p.position(),s=f.top,u=f.left):(s=parseFloat(d)||0,u=parseFloat(y)||0);
l.isFunction(e)&&(e=e.call(b,c,m));
null!=
e.top&&(g.top=e.top-m.top+s);
null!=e.left&&(g.left=e.left-m.left+u);
"using"in e?e.using.call(b,g):p.css(g)
}
};
l.fn.extend({
position:function(){
if(this[0]){
var b=this[0],e=this.offsetParent(),c=this.offset(),q=Lc.test(e[0].nodeName)?{
top:0,left:0
}:e.offset();
return c.top-=parseFloat(l.css(b,"marginTop"))||0,c.left-=parseFloat(l.css(b,"marginLeft"))||0,q.top+=parseFloat(l.css(e[0],"borderTopWidth"))||0,q.left+=parseFloat(l.css(e[0],"borderLeftWidth"))||0,{
top:c.top-q.top,left:c.left-q.left
}
}
},offsetParent:function(){
return this.map(function(){
for(var b=
this.offsetParent||G.body;
b&&!Lc.test(b.nodeName)&&"static"===l.css(b,"position");
)b=b.offsetParent;
return b||G.body
})
}
});
l.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,e){
var q=/Y/.test(e);
l.fn[b]=function(p){
return l.access(this,function(b,p,m){
var d=H(b);
if(m===c)return d?e in d?d[e]:d.document.documentElement[p]:b[p];
d?d.scrollTo(q?l(d).scrollLeft():m,q?m:l(d).scrollTop()):b[p]=m
},b,p,arguments.length,null)
}
});
l.each({
Height:"height",Width:"width"
},function(b,e){
l.each({
padding:"inner"+
b,content:e,"":"outer"+b
},function(q,p){
l.fn[p]=function(p,m){
var d=arguments.length&&(q||"boolean"!=typeof p),y=q||(!0===p||!0===m?"margin":"border");
return l.access(this,function(e,q,p){
var m;
return l.isWindow(e)?e.document.documentElement["client"+b]:9===e.nodeType?(m=e.documentElement,Math.max(e.body["scroll"+b],m["scroll"+b],e.body["offset"+b],m["offset"+b],m["client"+b])):p===c?l.css(e,q,p,y):l.style(e,q,p,y)
},e,d?p:c,d,null)
}
})
});
b.jQuery=b.$=l;
"function"==typeof define&&define.amd&&define.amd.jQuery&&
define("jquery",[],function(){
return l
})
})(window);

var portraitMode=!0,mobilePortraitWidth=320,mobilePortraitHeight=480,mobileLandscapeWidth=480,mobileLandscapeHeight=320,mobileWidth=mobilePortraitWidth,mobileHeight=mobilePortraitHeight,desktopWidth=640,desktopHeight=480,w,h,multiplier,destW,destH,dynamicClickableEntityDivs={

},coreDivsToResize=["game","play","orientate"],advancedDivsToResize={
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
};

function adjustLayers(b){
for(i=0;
i<coreDivsToResize.length;
i++)ig.ua.mobile?($("#"+coreDivsToResize[i]).width(w),$("#"+coreDivsToResize[i]).height(h)):($("#"+coreDivsToResize[i]).width(destW),$("#"+coreDivsToResize[i]).height(destH),$("#"+coreDivsToResize[i]).css("left",b?0:w/2-destW/2));
for(key in advancedDivsToResize)try{
$("#"+key).width(w),$("#"+key).height(h),$("#"+key+"-Box").css("left",(w-advancedDivsToResize[key]["box-width"])/2),$("#"+key+"-Box").css("top",(h-advancedDivsToResize[key]["box-height"])/2)
}catch(c){
console.log(c)
}$("#ajaxbar").width(w);

$("#ajaxbar").height(h)
}function sizeHandler(){
$("#game")&&(w=window.innerWidth,h=window.innerHeight,ig.ua.mobile?(multiplier=Math.min(h/mobileHeight,w/mobileWidth),destW=mobileWidth*multiplier,destH=mobileHeight*multiplier):(multiplier=Math.min(h/desktopHeight,w/desktopWidth),destW=desktopWidth*multiplier,destH=desktopHeight*multiplier),adjustLayers(),window.scrollTo(0,1))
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
}function orientationHandler(){
console.log("changing orientation ...");
ig.ua.mobile&&(window.innerHeight<window.innerWidth?($("#orientate").show(),$("#game").hide()):($("#orientate").hide(),$("#game").show()));
sizeHandler()
}window.addEventListener("resize",function(){
orientationHandler()
},!1);
window.addEventListener("orientationchange",function(){
orientationHandler()
},!1);
document.ontouchmove=function(){
window.scrollTo(0,1)
};

window.onfocus=function(){
ig.ua.mobile&&ig.game.resumeGame()
};
var ie=function(){
for(var b=3,c=document.createElement("div"),d=c.getElementsByTagName("i");
c.innerHTML="\x3c!--[if gt IE "+ ++b+"]><i></i><![endif]--\x3e",d[0];
);
return 4<b?b:void 0
}();
function getQueryVariable(b){
for(var c=window.location.search.substring(1).split("&"),d=0;
d<c.length;
d++){
var g=c[d].split("=");
if(decodeURIComponent(g[0])==b)return decodeURIComponent(g[1])
}
}
var nohtml5_message={
en:'This game is best experienced with HTML5 capable browsers. We recommend downloading <a href="http://www.google.com/chrome" target="_blank">Google Chrome</a>, or <a href="http://www.mozilla.org" target="_blank">Mozilla Firefox</a>',hk:'\u6b64\u7a0b\u5f0f\u53ea\u80fd\u652f\u63f4 HTML5 \u7684\u700f\u89bd\u5668\u4e0a\u904b\u884c\uff0c\u5982\u672a\u80fd\u958b\u59cb\u904a\u6232\uff0c\u8acb\u6309\u6b64\u4e0b\u8f09 <a href="http://www.google.com/chrome" target="_blank">Google Chrome</a>, or <a href="http://www.mozilla.org" target="_blank">Mozilla Firefox</a>',
tw:'\u6b64\u7a0b\u5f0f\u53ea\u80fd\u652f\u63f4 HTML5 \u7684\u700f\u89bd\u5668\u4e0a\u904b\u884c\uff0c\u5982\u672a\u80fd\u958b\u59cb\u904a\u6232\uff0c\u8acb\u6309\u6b64\u4e0b\u8f09 <a href="http://www.google.com/chrome" target="_blank">Google Chrome</a>, or <a href="http://www.mozilla.org" target="_blank">Mozilla Firefox</a>'
};

if(9>ie){
var message,lang=getQueryVariable("lang");
if(lang)switch(lang.toLowerCase()){
case "en":message=nohtml5_message.en;
break;
case "hk":message=nohtml5_message.hk;
break;
case "tw":message=nohtml5_message.tw;
break;
default:message=nohtml5_message.en
}else message=nohtml5_message.en;
document.getElementById("nohtml5-text").innerHTML=message;
document.getElementById("nohtml5").style.visibility="visible"
}this.jukebox={

};

jukebox.Player=function(b,c){
this.id=++jukebox.__jukeboxId;
this.origin=c||null;
this.settings={

};
for(var d in this.defaults)this.settings[d]=this.defaults[d];
if("[object Object]"===Object.prototype.toString.call(b))for(var g in b)this.settings[g]=b[g];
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

},g;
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
for(g in this.HTML5API)this[g]=this.HTML5API[g];
1<d.channels?!0===c.autoplay?this.context.autoplay=!0:void 0!==c.spritemap[c.autoplay]&&this.play(c.autoplay):1===d.channels&&void 0!==c.spritemap[c.autoplay]&&(this.backgroundMusic=c.spritemap[c.autoplay],this.backgroundMusic.started=Date.now?
Date.now():+new Date,this.play(c.autoplay));
1==d.channels&&!0!==c.canPlayBackground&&(window.addEventListener("pagehide",function(){
null!==b.isPlaying&&(b.pause(),b.__wasAutoPaused=!0)
}),window.addEventListener("pageshow",function(){
b.__wasAutoPaused&&(b.resume(),delete b._wasAutoPaused)
}))
}else if(!0===d.flashaudio){
for(g in this.FLASHAPI)this[g]=this.FLASHAPI[g];
d=["id=jukebox-flashstream-"+this.id,"autoplay="+c.autoplay,"file="+window.encodeURIComponent(this.resource)];
this.__initFlashContext(d);

!0===c.autoplay?this.play(0):c.spritemap[c.autoplay]&&this.play(c.autoplay)
}else throw"Your Browser does not support Flash Audio or HTML5 Audio.";

},__initFlashContext:function(b){
var c,d=this.settings.flashMediaElement,g,f={
flashvars:b.join("&"),quality:"high",bgcolor:"#000000",wmode:"transparent",allowscriptaccess:"always",allowfullscreen:"true"
};
if(navigator.userAgent.match(/MSIE/)){
c=document.createElement("div");
document.getElementsByTagName("body")[0].appendChild(c);
var n=document.createElement("object");

n.id="jukebox-flashstream-"+this.id;
n.setAttribute("type","application/x-shockwave-flash");
n.setAttribute("classid","clsid:d27cdb6e-ae6d-11cf-96b8-444553540000");
n.setAttribute("width","0");
n.setAttribute("height","0");
f.movie=d+"?x="+(Date.now?Date.now():+new Date);
f.flashvars=b.join("&amp;
");
for(g in f)b=document.createElement("param"),b.setAttribute("name",g),b.setAttribute("value",f[g]),n.appendChild(b);
c.outerHTML=n.outerHTML;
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
for(g in f)c.setAttribute(g,f[g]);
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
var d=this.settings.spritemap,g;
if(void 0!==d[b])g=d[b].start;
else if("number"===typeof b){
g=b;
for(var f in d)if(g>=d[f].start&&g<=
d[f].end){
b=f;
break
}
}void 0!==g&&"[object Object]"===Object.prototype.toString.call(d[b])&&(this.isPlaying=this.settings.spritemap[b],this.context.play&&this.context.play(),this.wasReady=this.setCurrentTime(g))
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
d,g,f=0,n=c.length;
f<n;
f++)if(g=c[f].e,c[f].m.length&&"object"===typeof c[f].m)for(var t=0,v=c[f].m.length;
t<v;
t++)if(d=c[f].m[t],""!==b.canPlayType(d)){
this.codecs[g]=d;
break
}else this.codecs[g]||(this.codecs[g]=!1);
this.features.html5audio=!(!this.codecs.mp3&&!this.codecs.ogg&&!this.codecs.webm&&!this.codecs.wav);
this.features.channels=8;
b.volume=0.1337;
this.features.volume=!!(1E-4>Math.abs(b.volume-0.1337));
navigator.userAgent.match(/iPhone|iPod|iPad/i)&&(this.features.channels=1)
}this.features.flashaudio=
!!navigator.mimeTypes["application/x-shockwave-flash"]||!!navigator.plugins["Shockwave Flash"]||!1;
if(window.ActiveXObject)try{
new ActiveXObject("ShockwaveFlash.ShockwaveFlash.10"),this.features.flashaudio=!0
}catch(x){

}!0===this.settings.useFlash&&(this.features.flashaudio=!0);
!0===this.features.flashaudio&&!this.features.html5audio&&(this.codecs.mp3="audio/mp3",this.codecs.mpga="audio/mpeg",this.codecs.mp4="audio/mp4",this.codecs.m4a="audio/mp4",this.codecs["3gp"]="audio/3gpp",this.codecs.amr="audio/amr",
this.features.volume=!0,this.features.channels=1)
},__getPlayerById:function(b){
return this.__players&&void 0!==this.__players[b]?this.__players[b]:null
},__getClone:function(b,c){
for(var d in this.__clones){
var g=this.__clones[d];
if(null===g.isPlaying&&g.origin===b)return g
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
var g=b[c],f=g.match(/\.([^\.]*)$/)[1];

if(f&&this.codecs[f])return g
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
var MarketJS={

};

(function(){
function b(b,f,n,t){
try{
var v=window.XDomainRequest?new XDomainRequest:new XMLHttpRequest,x;
switch(b){
case "single-metric-write":x=c+"/metric/write/"+d+"/"+f+"/"+n;
break;
case "single-metric-read":x=c+"/metric/read/single/"+d+"/"+f;
break;
case "multi-metric-write":x=c+"/metric/write";
break;
case "multi-metric-read":x=c+"/metric/read/multi/"+d+"?"+f;
break;
case "leaderboard-read":x=c+"/leaderboard/read/"+d+"?"+f;
break;
case "leaderboard-write":break;
default:console.log("no mode found")
}v.onerror=
function(){
console.log(v.responseText)
};
v.onload=function(){
var b=JSON.parse(v.responseText);
t?(console.log("passing to callback ..."),t(b)):console.log(b)
};
window.XDomainRequest?v.open("GET",x):v.open("GET",x,!0);
v.send()
}catch(C){
console.log(C)
}
}var c="https://marketjs-gamecenter.appspot.com",d="";
MarketJS.Initialize=function(b){
d=b;
MarketJS.SingleMetric.Write("InitializeGame","1")
};
MarketJS.SingleMetric={
Write:function(c,d){
b("single-metric-write",c,d)
},Read:function(c){
b("single-metric-read",
c)
}
};
MarketJS.MultiMetric={
Write:function(b){
var f={

};
f.data=JSON.stringify(b);
f.game_key=d;
try{
$.post(c+"/metric/write",f,function(b){
console.log("Response: "+b)
})
}catch(n){
console.log(n)
}
},Read:function(c,d,n){
var t="";
for(i=0;
i<c.length;
i++)t+="metric_name=",t+=c[i],i!=c.length-1&&(t+="&");
t+=n?"&rank_ascending=yes":"&rank_ascending=no";
console.log(t);
b("multi-metric-read",t,0,d)
}
};
MarketJS.Player={

};
MarketJS.Player.Read={
Leaderboard:function(b,f,n){
b=c+"/read/player/game/leaderboard/"+b+"/"+f+
"/"+d;
f={

};
try{
$.get(b,f,n,"json")
}catch(t){
console.log(t)
}
}
};
MarketJS.Login={
Basic:function(b,f){
var n={

};
n.game_key=d;
n.login_method="basic";
for(var t in b)n[t]=b[t];
console.log("login payload:",n);
try{
$.post(c+"/login",n,f)
}catch(v){
console.log(v)
}
}
};
MarketJS.Leaderboard={
Write:function(b,f,n,t){
var v={

};
v.game_key=d;
v.player_key=b;
v.metric_name=f;
v.metric_value=n;
v.cumulative=t?"true":"false";
try{
$.post(c+"/write/leaderboard",v,function(b){
console.log("Response: "+b)
})
}catch(x){
console.log(x)
}
},
Read:function(c,d,n,t){
c="metric_name="+c+(d?"&rank_ascending=yes":"&rank_ascending=no");
c+="&metric_count=";
c+=n;
b("leaderboard-read",c,0,t)
}
};
MarketJS.Platform={
Read:function(){
var b=/iPhone/i.test(navigator.userAgent),c=/iPad/i.test(navigator.userAgent),d=/android/i.test(navigator.userAgent),t=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i.test(navigator.userAgent);
return b?"iPhone":c?"iPad":d?"Android":t?"WebView":"Web"
}
}
})();

function localJsonpCallback(b){
b.Error?console.log(b.Message):console.log(b)
}this.JSON||(this.JSON={

});

(function(){
function b(b){
return 10>b?"0"+b:b
}function c(b){
f.lastIndex=0;
return f.test(b)?'"'+b.replace(f,function(b){
var c=v[b];
return"string"===typeof c?c:"\\u"+("0000"+b.charCodeAt(0).toString(16)).slice(-4)
})+'"':'"'+b+'"'
}function d(b,g){
var f,v,A,O,N=n,r,J=g[b];
J&&"object"===typeof J&&"function"===typeof J.toJSON&&(J=J.toJSON(b));
"function"===typeof x&&(J=x.call(g,b,J));
switch(typeof J){
case "string":return c(J);
case "number":return isFinite(J)?String(J):"null";
case "boolean":case "null":return String(J);

case "object":if(!J)return"null";
n+=t;
r=[];
if("[object Array]"===Object.prototype.toString.apply(J)){
O=J.length;
for(f=0;
f<O;
f+=1)r[f]=d(f,J)||"null";
A=0===r.length?"[]":n?"[\n"+n+r.join(",\n"+n)+"\n"+N+"]":"["+r.join(",")+"]";
n=N;
return A
}if(x&&"object"===typeof x){
O=x.length;
for(f=0;
f<O;
f+=1)v=x[f],"string"===typeof v&&(A=d(v,J))&&r.push(c(v)+(n?": ":":")+A)
}else for(v in J)Object.hasOwnProperty.call(J,v)&&(A=d(v,J))&&r.push(c(v)+(n?": ":":")+A);
A=0===r.length?"{

}":n?"{
\n"+n+r.join(",\n"+n)+"\n"+
N+"
}":"{
"+r.join(",")+"
}";
n=N;
return A
}
}"function"!==typeof Date.prototype.toJSON&&(Date.prototype.toJSON=function(){
return isFinite(this.valueOf())?this.getUTCFullYear()+"-"+b(this.getUTCMonth()+1)+"-"+b(this.getUTCDate())+"T"+b(this.getUTCHours())+":"+b(this.getUTCMinutes())+":"+b(this.getUTCSeconds())+"Z":null
},String.prototype.toJSON=Number.prototype.toJSON=Boolean.prototype.toJSON=function(){
return this.valueOf()
});
var g=/[\u0000\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,
f=/[\\\"\x00-\x1f\x7f-\x9f\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,n,t,v={
"\b":"\\b","\t":"\\t","\n":"\\n","\f":"\\f","\r":"\\r",'"':'\\"',"\\":"\\\\"
},x;
"function"!==typeof JSON.stringify&&(JSON.stringify=function(b,c,g){
var f;
t=n="";
if("number"===typeof g)for(f=0;
f<g;
f+=1)t+=" ";
else"string"===typeof g&&(t=g);
if((x=c)&&"function"!==typeof c&&("object"!==typeof c||"number"!==typeof c.length))throw Error("JSON.stringify");
return d("",{
"":b
})
});

"function"!==typeof JSON.parse&&(JSON.parse=function(b,c){
function d(b,g){
var f,r,v=b[g];
if(v&&"object"===typeof v)for(f in v)Object.hasOwnProperty.call(v,f)&&(r=d(v,f),void 0!==r?v[f]=r:delete v[f]);
return c.call(b,g,v)
}var f;
b=String(b);
g.lastIndex=0;
g.test(b)&&(b=b.replace(g,function(b){
return"\\u"+("0000"+b.charCodeAt(0).toString(16)).slice(-4)
}));
if(/^[\],:{

}\s]*$/.test(b.replace(/\\(?:["\\\/bfnrt]|u[0-9a-fA-F]{
4
})/g,"@").replace(/"[^"\\\n\r]*"|true|false|null|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?/g,
"]").replace(/(?:^|:|,)(?:\s*\[)+/g,"")))return f=eval("("+b+")"),"function"===typeof c?d({
"":f
},""):f;
throw new SyntaxError("JSON.parse");

})
})();

(function(){
var b={

},c=null,d=!0,g=!1;
if("undefined"!==typeof AudioContext)c=new AudioContext;
else if("undefined"!==typeof webkitAudioContext)c=new webkitAudioContext;
else if("undefined"!==typeof Audio){
d=!1;
try{
new Audio
}catch(f){
g=!0
}
}else d=!1,g=!0;
if(d){
var n="undefined"===typeof c.createGain?c.createGainNode():c.createGain();
n.gain.value=1;
n.connect(c.destination)
}var t=function(){
this._volume=1;
this._muted=!1;
this.usingWebAudio=d;
this.noAudio=g;
this._howls=[]
};
t.prototype={
volume:function(b){
b=
parseFloat(b);
if(0<=b&&1>=b){
this._volume=b;
d&&(n.gain.value=b);
for(var c in this._howls)if(this._howls.hasOwnProperty(c)&&!1===this._howls[c]._webAudio)for(b=0;
b<this._howls[c]._audioNode.length;
b++)this._howls[c]._audioNode[b].volume=this._howls[c]._volume*this._volume;
return this
}return d?n.gain.value:this._volume
},mute:function(){
this._setMuted(!0);
return this
},unmute:function(){
this._setMuted(!1);
return this
},_setMuted:function(b){
this._muted=b;
d&&(n.gain.value=b?0:this._volume);
for(var c in this._howls)if(this._howls.hasOwnProperty(c)&&
!1===this._howls[c]._webAudio)for(var g=0;
g<this._howls[c]._audioNode.length;
g++)this._howls[c]._audioNode[g].muted=b
}
};
var v=new t,t=null;
if(!g)var t=new Audio,x={
mp3:!!t.canPlayType("audio/mpeg;
").replace(/^no$/,""),opus:!!t.canPlayType('audio/ogg;
 codecs="opus"').replace(/^no$/,""),ogg:!!t.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),wav:!!t.canPlayType('audio/wav;
 codecs="1"').replace(/^no$/,""),m4a:!!(t.canPlayType("audio/x-m4a;
")||t.canPlayType("audio/aac;
")).replace(/^no$/,
""),mp4:!!(t.canPlayType("audio/x-mp4;
")||t.canPlayType("audio/aac;
")).replace(/^no$/,""),weba:!!t.canPlayType('audio/webm;
 codecs="vorbis"').replace(/^no$/,"")
};
var C=function(b){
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
v._howls.push(this);
this.load()
};
C.prototype={
load:function(){
var d=this,f=null;
if(!g){
for(var n=0;
n<d._urls.length;
n++){
var t,C;
if(d._format)t=d._format;
else if(C=d._urls[n].toLowerCase().split("?")[0],t=
(t=C.match(/.+\.([^?]+)(\?|$)/))&&2<=t.length?t:C.match(/data\:audio\/([^?]+);
/))t=t[1];
else{
d.on("loaderror");
return
}if(x[t]){
f=d._urls[n];
break
}
}if(f){
d._src=f;
if(d._webAudio){
var r=f;
if(r in b)d._duration=b[r].duration,I(d);
else{
var J=new XMLHttpRequest;
J.open("GET",r,!0);
J.responseType="arraybuffer";
J.onload=function(){
c.decodeAudioData(J.response,function(c){
c&&(b[r]=c,I(d,c))
},function(){
d.on("loaderror")
})
};
J.onerror=function(){
d._webAudio&&(d._buffer=!0,d._webAudio=!1,d._audioNode=[],delete d._gainNode,
d.load())
};
try{
J.send()
}catch(M){
J.onerror()
}
}
}else{
var P=new Audio;
d._audioNode.push(P);
P.src=f;
P._pos=0;
P.preload="auto";
P.volume=v._muted?0:d._volume*v.volume();
b[f]=d;
var S=function(){
d._duration=Math.ceil(10*P.duration)/10;
0===Object.getOwnPropertyNames(d._sprite).length&&(d._sprite={
_default:[0,1E3*d._duration]
});
d._loaded||(d._loaded=!0,d.on("load"));
d._autoplay&&d.play();
P.removeEventListener("canplaythrough",S,!1)
};
P.addEventListener("canplaythrough",S,!1);
P.load()
}return d
}
}d.on("loaderror")
},
urls:function(b){
return b?(this.stop(),this._urls="string"===typeof b?[b]:b,this._loaded=!1,this.load(),this):this._urls
},play:function(d,g){
var f=this;
"function"===typeof d&&(g=d);
if(!d||"function"===typeof d)d="_default";
if(!f._loaded)return f.on("load",function(){
f.play(d,g)
}),f;
if(!f._sprite[d])return"function"===typeof g&&g(),f;
f._inactiveNode(function(n){
n._sprite=d;
var x=0<n._pos?n._pos:f._sprite[d][0]/1E3,r=f._sprite[d][1]/1E3-n._pos,J=!(!f._loop&&!f._sprite[d][2]),M="string"===typeof g?g:
Math.round(Date.now()*Math.random())+"",t,C={
id:M,sprite:d,loop:J
};
t=setTimeout(function(){
!f._webAudio&&J&&f.stop(C.id,C.timer).play(d,C.id);
f._webAudio&&!J&&(f._nodeById(C.id).paused=!0,f._nodeById(C.id)._pos=0);
!f._webAudio&&!J&&f.stop(C.id,C.timer);
f.on("end",M)
},1E3*r);
f._onendTimer.push(t);
C.timer=f._onendTimer[f._onendTimer.length-1];
if(f._webAudio){
t=f._sprite[d][0]/1E3;
var I=f._sprite[d][1]/1E3;
n.id=M;
n.paused=!1;
t=[J,t,I];
I=f._nodeById(M);
I.bufferSource=c.createBufferSource();
I.bufferSource.buffer=
b[f._src];
I.bufferSource.connect(I.panner);
I.bufferSource.loop=t[0];
t[0]&&(I.bufferSource.loopStart=t[1],I.bufferSource.loopEnd=t[1]+t[2]);
I.bufferSource.playbackRate.value=f._rate;
f._playStart=c.currentTime;
n.gain.value=f._volume;
"undefined"===typeof n.bufferSource.start?n.bufferSource.noteGrainOn(0,x,r):n.bufferSource.start(0,x,r)
}else if(4===n.readyState)n.id=M,n.currentTime=x,n.muted=v._muted,n.volume=f._volume*v.volume(),setTimeout(function(){
n.play()
},0);
else{
f._clearEndTimer(t);
var K=d,Y=g,
Q=function(){
f.play(K,Y);
n.removeEventListener("canplaythrough",Q,!1)
};
n.addEventListener("canplaythrough",Q,!1);
return f
}f.on("play");
"function"===typeof g&&g(M);
return f
});
return f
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
"undefined"===typeof f.bufferSource.stop?f.bufferSource.noteOff(0):f.bufferSource.stop(0)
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
}),c;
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
f&&(d._webAudio?f.gain.value=b:f.volume=b*v.volume());
return d
}return d._volume
},
loop:function(b){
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
g++)if(f._audioNode[g].paused&&
4===f._audioNode[g].readyState)return f._webAudio?f._audioNode[g]._pos:f._audioNode[g].currentTime
},pos3d:function(b,c,d,f){
var g=this;
c="undefined"===typeof c||!c?0:c;
d="undefined"===typeof d||!d?-0.5:d;
if(!g._loaded)return g.on("play",function(){
g.pos3d(b,c,d,f)
}),g;
if(0<=b||0>b){
if(g._webAudio){
var r=f?g._nodeById(f):g._activeNode();
r&&(g._pos3d=[b,c,d],r.panner.setPosition(b,c,d))
}
}else return g._pos3d;
return g
},fade:function(b,c,d,f,g){
var r=this,v=Math.abs(b-c),n=b>c?"down":"up",v=v/0.01,x=
d/v;
if(!r._loaded)return r.on("load",function(){
r.fade(b,c,d,f,g)
}),r;
r.volume(b,g);
for(var t=1;
t<=v;
t++)(function(){
var b=Math.round(1E3*(r._volume+("up"===n?0.01:-0.01)*t))/1E3;
setTimeout(function(){
r.volume(b,g);
b===c&&f&&f()
},x*t)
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
for(var c=this._audioNode[0],d=0;
d<this._audioNode.length;
d++)if(this._audioNode[d].id===
b){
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
this._webAudio?(f=this._setupAudioNode(),b(f)):(this.load(),f=this._audioNode[this._audioNode.length-
1],f.addEventListener("loadedmetadata",function(){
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
this._onendTimer[b]&&(clearTimeout(this._onendTimer[b]),this._onendTimer.splice(b,1))
},_setupAudioNode:function(){
var b=
this._audioNode,d=this._audioNode.length;
b[d]="undefined"===typeof c.createGain?c.createGainNode():c.createGain();
b[d].gain.value=this._volume;
b[d].paused=!0;
b[d]._pos=0;
b[d].readyState=4;
b[d].connect(n);
b[d].panner=c.createPanner();
b[d].panner.setPosition(this._pos3d[0],this._pos3d[1],this._pos3d[2]);
b[d].panner.connect(b[d]);
return b[d]
},on:function(b,c){
var d=this["_on"+b];
if("function"===typeof c)d.push(c);
else for(var f=0;
f<d.length;
f++)c?d[f].call(this,c):d[f].call(this);
return this
},off:function(b,
c){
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
c=v._howls.indexOf(this);
null!==c&&0<=c&&v._howls.splice(c,1);
delete b[this._src]
}
};
if(d)var I=function(b,c){
b._duration=c?c.duration:b._duration;
0===Object.getOwnPropertyNames(b._sprite).length&&(b._sprite={
_default:[0,1E3*b._duration]
});

b._loaded||(b._loaded=!0,b.on("load"));
b._autoplay&&b.play()
};
"function"===typeof define&&define.amd&&define(function(){
return{
Howler:v,Howl:C
}
});
"undefined"!==typeof exports&&(exports.Howler=v,exports.Howl=C);
window.Howler=v;
window.Howl=C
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
},module:function(b){
if(ig._current)throw"Module '"+ig._current.name+"' defines nothing";
if(ig.modules[b]&&ig.modules[b].body)throw"Module '"+b+"' is already defined";
ig._current={
name:b,requires:[],
loaded:!1,body:null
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
var d=ig.prefix+ig.lib+b.replace(/\./g,"/")+".js"+ig.nocache,f=ig.$new("script");
f.type="text/javascript";
f.src=d;
f.onload=function(){
ig._waitForOnload--;
ig._execModules()
};
f.onerror=function(){
throw"Failed to load module "+b+" at "+d+" required from "+c;

};
ig.$("head")[0].appendChild(f)
},_execModules:function(){
for(var b=!1,c=0;
c<ig._loadQueue.length;
c++){
for(var d=ig._loadQueue[c],f=!0,g=0;
g<d.requires.length;
g++){
var v=d.requires[g];
ig.modules[v]?ig.modules[v].loaded||(f=!1):
(f=!1,ig._loadScript(v,d.name))
}f&&d.body&&(ig._loadQueue.splice(c,1),d.loaded=!0,d.body(),b=!0,c--)
}if(b)ig._execModules();
else if(!ig.baked&&0==ig._waitForOnload&&0!=ig._loadQueue.length){
b=[];
for(c=0;
c<ig._loadQueue.length;
c++){
f=[];
v=ig._loadQueue[c].requires;
for(g=0;
g<v.length;
g++)d=ig.modules[v[g]],(!d||!d.loaded)&&f.push(v[g]);
b.push(ig._loadQueue[c].name+" (requires: "+f.join(", ")+")")
}throw"Unresolved (circular?) dependencies. Most likely there's a name/path mismatch for one of the listed modules:\n"+
b.join("\n");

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
ig.ua.winPhone=/Windows Phone/i.test(navigator.userAgent);

ig.ua.touchDevice="ontouchstart"in b||b.navigator.msMaxTouchPoints;
ig.ua.mobile=ig.ua.iOS||ig.ua.android||ig.ua.iOS6||ig.ua.winPhone||/mobile/i.test(navigator.userAgent)
},_initDOMReady:function(){
ig.modules["dom.ready"]?ig._execModules():(ig._boot(),ig.modules["dom.ready"]={
requires:[],loaded:!1,body:null
},ig._waitForOnload++,"complete"===document.readyState?ig._DOMReady():(document.addEventListener("DOMContentLoaded",ig._DOMReady,!1),b.addEventListener("load",ig._DOMReady,!1)))
}
};
for(var c=["ms",
"moz","webkit","o"],d=0;
d<c.length&&!b.requestAnimationFrame;
d++)b.requestAnimationFrame=b[c[d]+"RequestAnimationFrame"];
if(b.requestAnimationFrame){
var g=1,f={

};
b.ig.setAnimation=function(c,d){
var v=g++;
f[v]=!0;
var n=function(){
f[v]&&(b.requestAnimationFrame(n,d),c())
};
b.requestAnimationFrame(n,d);
return v
};
b.ig.clearAnimation=function(b){
delete f[b]
}
}else b.ig.setAnimation=function(c){
return b.setInterval(c,1E3/60)
},b.ig.clearAnimation=function(c){
b.clearInterval(c)
};
var n=!1,t=/xyz/.test(function(){
xyz
})?
/\bparent\b/:/.*/;
b.ig.Class=function(){

};
var v=function(b){
var c=this.prototype,d={

},f;
for(f in b)"function"==typeof b[f]&&"function"==typeof c[f]&&t.test(b[f])?(d[f]=c[f],c[f]=function(b,c){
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
if(!n){
if(this.staticInstantiate){
var b=this.staticInstantiate.apply(this,arguments);
if(b)return b
}for(var c in this)"object"==typeof this[c]&&
(this[c]=ig.copy(this[c]));
this.init&&this.init.apply(this,arguments)
}return this
}var f=this.prototype;
n=!0;
var g=new this;
n=!1;
for(var B in c)g[B]="function"==typeof c[B]&&"function"==typeof f[B]&&t.test(c[B])?function(b,c){
return function(){
var d=this.parent;
this.parent=f[b];
var g=c.apply(this,arguments);
this.parent=d;
return g
}
}(B,c[B]):c[B];
d.prototype=g;
d.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=v;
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
var c=this.width*b,d=this.height*b,g=ig.$new("canvas");

g.width=this.width;
g.height=this.height;
g=g.getContext("2d");
g.drawImage(this.data,0,0,this.width,this.height,0,0,this.width,this.height);
var g=g.getImageData(0,0,this.width,this.height),f=ig.$new("canvas");
f.width=c;
f.height=d;
for(var n=f.getContext("2d"),t=n.getImageData(0,0,c,d),v=0;
v<d;
v++)for(var x=0;
x<c;
x++){
var C=4*(Math.floor(v/b)*this.width+Math.floor(x/b)),I=4*(v*c+x);
t.data[I]=g.data[C];
t.data[I+1]=g.data[C+1];
t.data[I+2]=g.data[C+2];
t.data[I+3]=g.data[C+3]
}n.putImageData(t,0,0);
this.data=
f
},draw:function(b,c,d,g,f,n){
if(this.loaded){
var t=ig.system.scale;
f=(f?f:this.width)*t;
n=(n?n:this.height)*t;
ig.system.context.drawImage(this.data,d?d*t:0,g?g*t:0,f,n,ig.system.getDrawPos(b),ig.system.getDrawPos(c),f,n);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,g,f,n,t){
f=f?f:g;
if(this.loaded&&!(g>this.width||f>this.height)){
var v=ig.system.scale,x=Math.floor(g*v),C=Math.floor(f*v),I=n?-1:1,D=t?-1:1;
if(n||t)ig.system.context.save(),ig.system.context.scale(I,D);
ig.system.context.drawImage(this.data,
Math.floor(d*g)%this.width*v,Math.floor(d*g/this.width)*f*v,x,C,ig.system.getDrawPos(b)*I-(n?x:0),ig.system.getDrawPos(c)*D-(t?C:0),x,C);
(n||t)&&ig.system.context.restore();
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
},draw:function(b,c,d,g){
"string"!=typeof b&&(b=b.toString());
if(-1!==b.indexOf("\n")){
b=b.split("\n");
for(var f=this.height+this.lineSpacing,n=0;
n<b.length;
n++)this.draw(b[n],c,d+n*f,g)
}else{
if(g==ig.Font.ALIGN.RIGHT||g==ig.Font.ALIGN.CENTER)n=this._widthForLine(b),c-=g==ig.Font.ALIGN.CENTER?n/2:n;
1!==this.alpha&&(ig.system.context.globalAlpha=this.alpha);
for(n=0;
n<b.length;
n++)g=b.charCodeAt(n),
c+=this._drawChar(g-this.firstChar,c,d);
1!==this.alpha&&(ig.system.context.globalAlpha=1);
ig.Image.drawCount+=b.length
}
},_drawChar:function(b,c,d){
if(!this.loaded||0>b||b>=this.indices.length)return 0;
var g=ig.system.scale,f=this.widthMap[b]*g,n=(this.height-2)*g;
ig.system.context.drawImage(this.data,this.indices[b]*g,0,f,n,ig.system.getDrawPos(c),ig.system.getDrawPos(d),f,n);
return this.widthMap[b]+this.letterSpacing
},_loadMetrics:function(b){
this.height=b.height-1;
this.widthMap=[];
this.indices=
[];
var c=ig.$new("canvas");
c.width=b.width;
c.height=b.height;
c=c.getContext("2d");
c.drawImage(b,0,0);
for(var c=c.getImageData(0,b.height-1,b.width,1),d=0,g=0,f=0;
f<b.width;
f++){
var n=4*f+3;
0!=c.data[n]?g++:0==c.data[n]&&g&&(this.widthMap.push(g),this.indices.push(f-g),d++,g=0)
}this.widthMap.push(g);
this.indices.push(f-g)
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
var g=ig.prefix+b.replace(/[^\.]+$/,this.format.ext)+ig.nocache;
if(this.clips[b]){
if(c&&this.clips[b].length<ig.Sound.channels)for(c=this.clips[b].length;
c<ig.Sound.channels;
c++){
var f=new Audio(g);
f.load();

this.clips[b].push(f)
}return this.clips[b][0]
}var n=new Audio(g);
d&&(n.addEventListener("canplaythrough",function v(c){
n.removeEventListener("canplaythrough",v,!1);
d(b,!0,c)
},!1),n.addEventListener("error",function(c){
d(b,!0,c)
},!1));
n.preload="auto";
n.load();
this.clips[b]=[n];
if(c)for(c=1;
c<ig.Sound.channels;
c++)f=new Audio(g),f.load(),this.clips[b].push(f);
return n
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
fps:30,width:320,height:240,realWidth:320,realHeight:240,scale:1,tick:0,animationId:0,newGameClass:null,running:!1,delegate:null,clock:null,canvas:null,context:null,init:function(b,c,d,g,f){
this.fps=c;
this.clock=new ig.Timer;
this.canvas=ig.$(b);
this.resize(d,g,f);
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
ig.System.drawMode=ig.System.DRAW.SMOOTH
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
ig.system.canvas,d=0,g=0;
null!=c;
)d+=c.offsetLeft,g+=c.offsetTop,c=c.offsetParent;
var c=b.pageX,f=b.pageY;
b.touches&&(c=b.touches[0].clientX,f=b.touches[0].clientY);
this.mouse.x=(c-d)/ig.system.scale;
this.mouse.y=(f-g)/ig.system.scale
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
var d=ig.$(b),g=this;
d.addEventListener("touchstart",function(b){
g.touchStart(b,c)
},!1);
d.addEventListener("touchend",function(b){
g.touchEnd(b,c)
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

ig.module("impact.impact").requires("dom.ready","impact.loader","impact.system","impact.input","impact.sound").defines(function(){
ig.main=function(b,c,d,g,f,n,t){
ig.system=new ig.System(b,d,g,f,n||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
(new (t||ig.Loader)(c,ig.resources)).load()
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
},frame:0,tile:0,loopCount:0,alpha:1,angle:0,init:function(b,c,d,g){
this.sheet=b;
this.pivot={
x:b.width/2,y:b.height/2
};
this.timer=new ig.Timer;
this.frameTime=c;
this.sequence=d;

this.stop=!!g;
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
},zIndex:0,gravityFactor:0,standing:!1,bounciness:0,minBounceVelocity:40,anims:{

},animSheet:null,currentAnim:null,health:10,type:0,checkAgainst:0,collides:0,_killed:!1,slopeStanding:{
min:(44).toRad(),
max:(136).toRad()
},init:function(b,c,d){
this.id=++ig.Entity._lastId;
this.pos.x=b;
this.pos.y=c;
ig.merge(this,d)
},addAnim:function(b,c,d,g){
if(!this.animSheet)throw"No animSheet to add the animation "+b+" to.";
c=new ig.Animation(this.animSheet,c,d,g);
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
},getNewVelocity:function(b,c,d,g){
return c?(b+c*ig.system.tick).limit(-g,g):d?(c=d*ig.system.tick,0<b-c?b-c:0>b+c?b+c:0):b.limit(-g,g)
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
var g=
b.pos.x+b.size.x-c.pos.x;
d?(d.vel.x=-d.vel.x*d.bounciness+(b===d?c:b).vel.x,c=ig.game.collisionMap.trace(d.pos.x,d.pos.y,d==b?-g:g,0,d.size.x,d.size.y),d.pos.x=c.pos.x):(d=(b.vel.x-c.vel.x)/2,b.vel.x=-d,c.vel.x=d,d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,-g/2,0,b.size.x,b.size.y),b.pos.x=Math.floor(d.pos.x),b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,g/2,0,c.size.x,c.size.y),c.pos.x=Math.ceil(b.pos.x))
};
ig.Entity.seperateOnYAxis=function(b,c,d){
var g=b.pos.y+b.size.y-c.pos.y;
if(d){
c=b===d?c:b;

d.vel.y=-d.vel.y*d.bounciness+c.vel.y;
var f=0;
d==b&&Math.abs(d.vel.y-c.vel.y)<d.minBounceVelocity&&(d.standing=!0,f=c.vel.x*ig.system.tick);
b=ig.game.collisionMap.trace(d.pos.x,d.pos.y,f,d==b?-g:g,d.size.x,d.size.y);
d.pos.y=b.pos.y;
d.pos.x=b.pos.x
}else ig.game.gravity&&(c.standing||0<b.vel.y)?(d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,0,-(b.pos.y+b.size.y-c.pos.y),b.size.x,b.size.y),b.pos.y=d.pos.y,0<b.bounciness&&b.vel.y>b.minBounceVelocity?b.vel.y*=-b.bounciness:(b.standing=!0,b.vel.y=0)):(d=
(b.vel.y-c.vel.y)/2,b.vel.y=-d,c.vel.y=d,f=c.vel.x*ig.system.tick,d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,f,-g/2,b.size.x,b.size.y),b.pos.y=d.pos.y,b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,0,g/2,c.size.x,c.size.y),c.pos.y=b.pos.y)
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
var d=Math.floor(b/this.tilesize),g=Math.floor(c/this.tilesize);
return 0<=d&&d<this.width&&0<=g&&g<this.height?this.data[g][d]:0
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
for(var n in this.tiledef)n|0>this.lastSlope&&(this.lastSlope=n|0)
},trace:function(b,c,f,n,t,v){
var x={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},C=Math.ceil(Math.max(Math.abs(f),Math.abs(n))/this.tilesize);
if(1<C)for(var I=f/C,D=n/C,B=0;
B<C&&(I||D)&&!(this._traceStep(x,
b,c,I,D,t,v,f,n,B),b=x.pos.x,c=x.pos.y,x.collision.x&&(f=I=0),x.collision.y&&(n=D=0),x.collision.slope);
B++);
else this._traceStep(x,b,c,f,n,t,v,f,n,0);
return x
},_traceStep:function(b,c,f,n,t,v,x,C,I,D){
b.pos.x+=n;
b.pos.y+=t;
var B=0;
if(n){
var A=0<n?v:0,O=0>n?this.tilesize:0,B=Math.max(Math.floor(f/this.tilesize),0),N=Math.min(Math.ceil((f+x)/this.tilesize),this.height);
n=Math.floor((b.pos.x+A)/this.tilesize);
var r=Math.floor((c+A)/this.tilesize);
if(0<D||n==r||0>r||r>=this.width)r=-1;
if(0<=n&&n<this.width)for(var J=
B;
J<N&&!(-1!=r&&(B=this.data[J][r],1<B&&B<=this.lastSlope&&this._checkTileDef(b,B,c,f,C,I,v,x,r,J)));
J++)if(B=this.data[J][n],1==B||B>this.lastSlope||1<B&&this._checkTileDef(b,B,c,f,C,I,v,x,n,J)){
if(1<B&&B<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=B;
c=b.pos.x=n*this.tilesize-A+O;
C=0;
break
}
}if(t){
A=0<t?x:0;
t=0>t?this.tilesize:0;
B=Math.max(Math.floor(b.pos.x/this.tilesize),0);
O=Math.min(Math.ceil((b.pos.x+v)/this.tilesize),this.width);
J=Math.floor((b.pos.y+A)/this.tilesize);

N=Math.floor((f+A)/this.tilesize);
if(0<D||J==N||0>N||N>=this.height)N=-1;
if(0<=J&&J<this.height)for(n=B;
n<O&&!(-1!=N&&(B=this.data[N][n],1<B&&B<=this.lastSlope&&this._checkTileDef(b,B,c,f,C,I,v,x,n,N)));
n++)if(B=this.data[J][n],1==B||B>this.lastSlope||1<B&&this._checkTileDef(b,B,c,f,C,I,v,x,n,J)){
if(1<B&&B<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=B;
b.pos.y=J*this.tilesize-A+t;
break
}
}
},_checkTileDef:function(b,c,f,n,t,v,x,C,I,D){
var B=this.tiledef[c];
if(!B)return!1;
c=(B[2]-
B[0])*this.tilesize;
var A=(B[3]-B[1])*this.tilesize,O=B[4];
x=f+t+(0>A?x:0)-(I+B[0])*this.tilesize;
C=n+v+(0<c?C:0)-(D+B[1])*this.tilesize;
if(0<c*C-A*x){
if(0>t*-A+v*c)return O;
I=Math.sqrt(c*c+A*A);
D=A/I;
I=-c/I;
var N=x*D+C*I,B=D*N,N=I*N;
if(B*B+N*N>=t*t+v*v)return O||0.5>c*(C-v)-A*(x-t);
b.pos.x=f+t-B;
b.pos.y=n+v-N;
b.collision.slope={
x:c,y:A,nx:D,ny:I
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
trace:function(b,c,f,n){
return{
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b+f,y:c+n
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
var b=this.width*this.tilesize*ig.system.scale,c=this.height*this.tilesize*ig.system.scale,d=Math.ceil(b/this.chunkSize),g=Math.ceil(c/this.chunkSize);
this.preRenderedChunks=[];
for(var f=0;
f<g;
f++){
this.preRenderedChunks[f]=[];
for(var n=0;
n<d;
n++)this.preRenderedChunks[f][n]=this.preRenderChunk(n,f,n==d-1?b-n*this.chunkSize:this.chunkSize,f==g-1?c-f*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,
c,d,g){
var f=d/this.tilesize/ig.system.scale+1,n=g/this.tilesize/ig.system.scale+1,t=b*this.chunkSize/ig.system.scale%this.tilesize,v=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var x=ig.$new("canvas");
x.width=d;
x.height=g;
d=ig.system.context;
ig.system.context=x.getContext("2d");
for(g=0;
g<f;
g++)for(var C=0;
C<n;
C++)if(g+b<this.width&&C+c<this.height){
var I=this.data[C+c][g+b];

I&&this.tiles.drawTile(g*this.tilesize-t,C*this.tilesize-v,I-1,this.tilesize)
}ig.system.context=d;
return x
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
this.repeat&&(b%=this.width*this.tilesize*ig.system.scale,c%=this.height*this.tilesize*ig.system.scale);
var d=Math.max(Math.floor(b/
this.chunkSize),0),g=Math.max(Math.floor(c/this.chunkSize),0),f=Math.ceil((b+ig.system.realWidth)/this.chunkSize),n=Math.ceil((c+ig.system.realHeight)/this.chunkSize),t=this.preRenderedChunks[0].length,v=this.preRenderedChunks.length;
this.repeat||(f=Math.min(f,t),n=Math.min(n,v));
for(var x=0;
g<n;
g++){
for(var C=0,I=d;
I<f;
I++){
var D=this.preRenderedChunks[g%v][I%t],B=-b+I*this.chunkSize-C,A=-c+g*this.chunkSize-x;
ig.system.context.drawImage(D,B,A);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle=
"#f0f",ig.system.context.strokeRect(B,A,this.chunkSize,this.chunkSize));
this.repeat&&D.width<this.chunkSize&&B+D.width<ig.system.realWidth&&(C=this.chunkSize-D.width,f++)
}this.repeat&&D.height<this.chunkSize&&A+D.height<ig.system.realHeight&&(x=this.chunkSize-D.height,n++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),g=(this.scroll.y/this.tilesize).toInt(),f=this.scroll.x%this.tilesize,n=this.scroll.y%this.tilesize,t=-f-this.tilesize,f=ig.system.width+this.tilesize-
f,v=ig.system.height+this.tilesize-n,x=-1,n=-n-this.tilesize;
n<v;
x++,n+=this.tilesize){
var C=x+g;
if(C>=this.height||0>C){
if(!this.repeat)continue;
C=0<C?C%this.height:(C+1)%this.height+this.height-1
}for(var I=-1,D=t;
D<f;
I++,D+=this.tilesize){
b=I+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=0<b?b%this.width:(b+1)%this.width+this.width-1
}if(b=this.data[C][b])(c=this.anims[b-1])?c.draw(D,n):this.tiles.drawTile(D,n,b-1,this.tilesize)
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
var g=new ig.BackgroundMap(d.tilesize,d.data,d.tilesetName);
g.anims=this.backgroundAnims[d.tilesetName]||{

};
g.repeat=d.repeat;
g.distance=d.distance;
g.foreground=!!d.foreground;
g.preRender=!!d.preRender;
g.name=
d.name;
this.backgroundMaps.push(g)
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
var g=new ig.BackgroundMap(d.tilesize,d.data,d.tilesetName);

g.anims=this.backgroundAnims[d.tilesetName]||{

};
g.repeat=d.repeat;
g.distance=d.distance;
g.foreground=!!d.foreground;
g.preRender=!!d.preRender;
g.name=d.name;
this.backgroundMaps.push(g)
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
var g=this.entities[d];
g instanceof b&&!g._killed&&c.push(g)
}return c
},spawnEntity:function(b,c,d,g){
var f="string"===typeof b?ig.global[b]:b;
if(!f)throw"Can't spawn entity of type "+b;
b=new f(c,d,g||{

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
if(this._doSortEntities||this.autoSort)this.sortEntities(),this._doSortEntities=!1;
this.updateEntities();
this.checkEntities();
for(var b=0;
b<this._deferredKill.length;
b++)this.entities.erase(this._deferredKill[b]);

this._deferredKill=[];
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
var c=this.backgroundMaps[b];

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
if(!(d.type==ig.Entity.TYPE.NONE&&d.checkAgainst==ig.Entity.TYPE.NONE&&d.collides==ig.Entity.COLLIDES.NEVER))for(var g=
{

},f=Math.floor(d.pos.y/this.cellSize),n=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,t=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,v=Math.floor(d.pos.x/this.cellSize);
v<n;
v++)for(var x=f;
x<t;
x++)if(b[v])if(b[v][x]){
for(var C=b[v][x],I=0;
I<C.length;
I++)d.touches(C[I])&&!g[C[I].id]&&(g[C[I].id]=!0,ig.Entity.checkPair(d,C[I]));
C.push(d)
}else b[v][x]=[d];
else b[v]={

},b[v][x]=[d]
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
var g=b.options[d];
c.addOption(new ig.DebugOption(g.name,g.object,g.property))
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
g=!1;
for(d=1;
d<this.panelMenu.childNodes.length;
d++){
var f=this.panelMenu.childNodes[d];
if(f.textContent>c.label){
this.panelMenu.insertBefore(b,f);
g=!0;
break
}
}g||this.panelMenu.appendChild(b)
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
},_debugDrawLine:function(b,c,d,g,f){
ig.system.context.strokeStyle=b;
ig.system.context.lineWidth=1;
ig.system.context.beginPath();
ig.system.context.moveTo(ig.system.getDrawPos(c-ig.game.screen.x),ig.system.getDrawPos(d-ig.game.screen.y));
ig.system.context.lineTo(ig.system.getDrawPos(g-ig.game.screen.x),ig.system.getDrawPos(f-ig.game.screen.y));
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
var c=this.maps[b],d=new ig.DebugPanel(b,"Layer "+b),g=new ig.$new("strong");
g.textContent=b+": "+c.tiles.path;
d.container.appendChild(g);
d.addOption(new ig.DebugOption("Enabled",c,"enabled"));
d.addOption(new ig.DebugOption("Pre Rendered",c,"preRender"));
d.addOption(new ig.DebugOption("Show Chunks",c,"debugChunks"));
this.generateMiniMap(d,c,b);
this.addPanel(d)
}
}
},generateMiniMap:function(b,c,d){
var g=ig.system.scale,f=ig.$new("canvas"),
n=f.getContext("2d"),t=c.tiles.width*g,v=c.tiles.height*g,x=t/c.tilesize;
n.drawImage(c.tiles.data,0,0,t,v,0,0,x,v/c.tilesize);
n=ig.$new("canvas");
n.width=c.width*g;
n.height=c.height*g;
var C=n.getContext("2d");
ig.game.clearColor&&(C.fillStyle=ig.game.clearColor,C.fillRect(0,0,t,v));
for(v=t=0;
v<c.width;
v++)for(var I=0;
I<c.height;
I++)(t=c.data[I][v])&&C.drawImage(f,Math.floor((t-1)*g%x),Math.floor((t-1)*g/x)*g,g,g,v*g,I*g,g,g);
f=ig.$new("div");
f.className="ig_debug_map_container";
f.style.width=c.width*
g+"px";
f.style.height=c.height*g+"px";
x=ig.$new("div");
x.className="ig_debug_map_screen";
x.style.width=ig.system.width/c.tilesize*g-2+"px";
x.style.height=ig.system.height/c.tilesize*g-2+"px";
this.mapScreens[d]=x;
f.appendChild(n);
f.appendChild(x);
b.container.appendChild(f)
},afterRun:function(){
for(var b=ig.system.scale,c=0;
c<this.maps.length;
c++){
var d=this.maps[c],g=this.mapScreens[c];
if(d&&g){
var f=d.scroll.x/d.tilesize,n=d.scroll.y/d.tilesize;
d.repeat&&(f%=d.width,n%=d.height);
g.style.left=f*b+
"px";
g.style.top=n*b+"px"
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
var g=ig.$new("span");
g.className="ig_debug_legend_color";
g.style.backgroundColor=d;
var f=ig.$new("span");
f.className="ig_debug_legend_number";
f.appendChild(document.createTextNode("0"));
var n=ig.$new("span");
n.className="ig_debug_legend";
n.appendChild(g);
n.appendChild(document.createTextNode(c+" ("));
n.appendChild(f);
n.appendChild(document.createTextNode("ms)"));
this.container.appendChild(n);
this.clocks[b]={
description:c,color:d,current:0,start:Date.now(),avg:0,html:f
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
var g=this.clocks[d];
g.html.textContent=g.avg.toFixed(2);
if(g.color&&0<g.current){
this.ctx.fillStyle=g.color;
var f=g.current*this.msHeight,c=c-f;
this.ctx.fillRect(b,c,1,f);
g.current=0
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
splashDesktop:new ig.Image("media/graphics/splash/desktop/cover.jpg"),splashMobile:new ig.Image("media/graphics/splash/mobile/cover.jpg"),desktopLoadingBarBg:new ig.Image("media/graphics/splash/desktop/loadingbarbg.png"),desktopLoadingBar:new ig.Image("media/graphics/splash/desktop/loadingbar.png"),desktopLoadingMouse:new ig.Image("media/graphics/splash/desktop/loadingmouse.png"),
mobileLoadingBarBg:new ig.Image("media/graphics/splash/mobile/loadingbarbg.png"),mobileLoadingBar:new ig.Image("media/graphics/splash/mobile/loadingbar.png"),mobileLoadingMouse:new ig.Image("media/graphics/splash/mobile/loadingmouse.png"),init:function(b,c){
this.parent(b,c);
ig.ua.mobile&&_SETTINGS.Ad.Mobile.Preroll.Enabled&&MobileAdInGamePreroll.Initialize()
},end:function(){
this.parent();
var b=0<=document.URL.indexOf("localhost")?500:3E3;
window.setTimeout("ig.system.setGame(MyGame)",b)
},setupCustomAnimation:function(){
this.customAnim=
new ig.Animation(this.customAnim,0.05,[0,1,2,3,4,5]);
this.customAnim.currentFrame=0;
ig.loadingScreen=this;
ig.loadingScreen.animationTimer=window.setInterval("ig.loadingScreen.animate()",100)
},animate:function(){
this.customAnim.currentFrame<this.customAnim.sequence.length?this.customAnim.currentFrame++:this.customAnim.currentFrame=0;
this.customAnim.gotoFrame(this.customAnim.currentFrame)
},draw:function(){
this.parent();
this._drawStatus+=(this.status-this._drawStatus)/5;
ig.system.context.fillStyle="#000";

ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
ig.ua.mobile?this.splashMobile.draw(0,0):this.splashDesktop.draw(0,0);
ig.ua.mobile?(this.mobileLoadingBarBg.draw(34,457),this.mobileLoadingBar.draw(34,457,0,0,264*this._drawStatus,18),this.mobileLoadingMouse.draw(8+240*this._drawStatus,427)):(this.desktopLoadingBarBg.draw(89,436),this.desktopLoadingBar.draw(89,436,0,0,405*this._drawStatus,25),this.desktopLoadingMouse.draw(51+383*this._drawStatus,390))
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
ig.Tween=function(b,c,d,g){
var f={

},n={

},t={

},v=0,x=!1,C=!1,I=!1;
this.duration=d;
this.paused=
this.complete=!1;
this.easing=ig.Tween.Easing.Linear.EaseNone;
this.onComplete=!1;
this.loop=this.delay=0;
this.loopCount=-1;
ig.merge(this,g);
this.loopNum=this.loopCount;
this.chain=function(b){
I=b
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
v=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
C=!0;
x=new ig.Timer;
for(var d in c)this.initEnd(d,c,n);
for(d in n)this.initStart(d,n,b,f),this.initDelta(d,t,b,n)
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
if(!C)return!1;
if(this.delay){
if(x.delta()<this.delay)return;
this.delay=0;
x.reset()
}if(this.paused||this.complete)return!1;
var c=(x.delta()+v)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in t)this.propUpdate(property,b,f,t,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
I&&I.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in f)this.propSet(property,f,b);
v=0;
x.reset();
-1!=this.loopNum&&this.loopNum--
}else if(this.loop==ig.Tween.Loop.Reverse){
c={

};
d={

};
ig.merge(c,n);
ig.merge(d,f);
ig.merge(f,c);
ig.merge(n,d);
for(property in n)this.initDelta(property,t,b,n);
v=0;
x.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
v+=x.delta()
};
this.resume=function(){
this.paused=
!1;
x.reset()
};
this.stop=function(b){
b&&(this.loop=this.complete=this.paused=!1,v+=d,this.update());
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
var c,d=0.1,g=0.4;
if(0==b)return 0;
if(1==b)return 1;
g||(g=0.3);
!d||1>d?(d=1,c=g/4):c=g/(2*Math.PI)*Math.asin(1/d);
return-(d*Math.pow(2,10*(b-=1))*Math.sin(2*(b-c)*Math.PI/g))
};
ig.Tween.Easing.Elastic.EaseOut=function(b){
var c,d=0.1,g=0.4;
if(0==b)return 0;
if(1==b)return 1;
g||(g=0.3);
!d||1>d?(d=1,c=g/4):c=g/(2*Math.PI)*Math.asin(1/d);
return d*Math.pow(2,-10*b)*Math.sin(2*(b-c)*Math.PI/g)+1
};
ig.Tween.Easing.Elastic.EaseInOut=function(b){
var c,d=0.1,g=0.4;
if(0==b)return 0;
if(1==b)return 1;

g||(g=0.3);
!d||1>d?(d=1,c=g/4):c=g/(2*Math.PI)*Math.asin(1/d);
return 1>(b*=2)?-0.5*d*Math.pow(2,10*(b-=1))*Math.sin(2*(b-c)*Math.PI/g):0.5*d*Math.pow(2,-10*(b-=1))*Math.sin(2*(b-c)*Math.PI/g)+1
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
}if(b=getQueryVariable("box2d"))switch(b){
case "true":ig.game.box2dDebug=!0,console.log("box2dDebug mode")
}if(b=getQueryVariable("fps"))switch(b){
case "true":ig.game.drawFps=!0,console.log("draw fps mode")
}if(b=
getQueryVariable("debug"))switch(b){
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
resources:["media/audio/mobile/bgm-m.mp3","media/audio/mobile/bgm-m.ogg"],autoplay:"music",spritemap:{
music:{
start:0,end:13.7,loop:!0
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
this.currentLevel=b;
this.game.loadLevel(this.levels[b]);
return!0
},loadLevelWithoutEntities:function(b){
this.currentLevel=b;
this.game.loadLevelWithoutEntities(this.levels[b]);
return!0
},append:function(b){
newLevels=[];
return"object"===typeof b?(b.constructor===[].constructor?newLevels=b:newLevels[0]=
b,this.levels=this.levels.concat(newLevels),!0):!1
},nextLevel:function(){
if(this.currentLevel+1<this.levels.length){
for(key in dynamicClickableEntityDivs)ig.game.hideOverlay([key]);
return this.loadLevel(this.currentLevel+1)
}return!1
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
d==QUOTA_EXCEEDED_ERR&&console.log("localStorage quota exceeded")
}
},setHighest:function(b,c){
c>this.getFloat(b)&&this.set(b,c)
},remove:function(b){
if(!this.isCapable())return null;
window.localStorage.removeItem(b)
},
clear:function(){
if(!this.isCapable())return null;
window.localStorage.clear()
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
for(var d=Array(b||0),n=0;
n<b;
++n)d[n]=0;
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
}function g(){
g.b2Collision.apply(this,arguments)
}function f(){
f.b2ContactID.apply(this,arguments);
this.constructor===f&&this.b2ContactID.apply(this,arguments)
}function n(){
n.b2ContactPoint.apply(this,arguments)
}function t(){
t.b2Distance.apply(this,arguments)
}function v(){
v.b2DistanceInput.apply(this,
arguments)
}function x(){
x.b2DistanceOutput.apply(this,arguments)
}function C(){
C.b2DistanceProxy.apply(this,arguments)
}function I(){
I.b2DynamicTree.apply(this,arguments);
this.constructor===I&&this.b2DynamicTree.apply(this,arguments)
}function D(){
D.b2DynamicTreeBroadPhase.apply(this,arguments)
}function B(){
B.b2DynamicTreeNode.apply(this,arguments)
}function A(){
A.b2DynamicTreePair.apply(this,arguments)
}function O(){
O.b2Manifold.apply(this,arguments);
this.constructor===O&&this.b2Manifold.apply(this,arguments)
}
function N(){
N.b2ManifoldPoint.apply(this,arguments);
this.constructor===N&&this.b2ManifoldPoint.apply(this,arguments)
}function r(){
r.b2Point.apply(this,arguments)
}function J(){
J.b2RayCastInput.apply(this,arguments);
this.constructor===J&&this.b2RayCastInput.apply(this,arguments)
}function M(){
M.b2RayCastOutput.apply(this,arguments)
}function P(){
P.b2Segment.apply(this,arguments)
}function S(){
S.b2SeparationFunction.apply(this,arguments)
}function U(){
U.b2Simplex.apply(this,arguments);
this.constructor===
U&&this.b2Simplex.apply(this,arguments)
}function K(){
K.b2SimplexCache.apply(this,arguments)
}function Y(){
Y.b2SimplexVertex.apply(this,arguments)
}function Q(){
Q.b2TimeOfImpact.apply(this,arguments)
}function T(){
T.b2TOIInput.apply(this,arguments)
}function aa(){
aa.b2WorldManifold.apply(this,arguments);
this.constructor===aa&&this.b2WorldManifold.apply(this,arguments)
}function V(){
V.ClipVertex.apply(this,arguments)
}function m(){
m.Features.apply(this,arguments)
}function u(){
u.b2CircleShape.apply(this,arguments);

this.constructor===u&&this.b2CircleShape.apply(this,arguments)
}function H(){
H.b2EdgeChainDef.apply(this,arguments);
this.constructor===H&&this.b2EdgeChainDef.apply(this,arguments)
}function z(){
z.b2EdgeShape.apply(this,arguments);
this.constructor===z&&this.b2EdgeShape.apply(this,arguments)
}function L(){
L.b2MassData.apply(this,arguments)
}function G(){
G.b2PolygonShape.apply(this,arguments);
this.constructor===G&&this.b2PolygonShape.apply(this,arguments)
}function W(){
W.b2Shape.apply(this,arguments);
this.constructor===
W&&this.b2Shape.apply(this,arguments)
}function e(){
e.b2Color.apply(this,arguments);
this.constructor===e&&this.b2Color.apply(this,arguments)
}function p(){
p.b2Settings.apply(this,arguments)
}function s(){
s.b2Mat22.apply(this,arguments);
this.constructor===s&&this.b2Mat22.apply(this,arguments)
}function q(){
q.b2Mat33.apply(this,arguments);
this.constructor===q&&this.b2Mat33.apply(this,arguments)
}function y(){
y.b2Math.apply(this,arguments)
}function R(){
R.b2Sweep.apply(this,arguments)
}function ha(){
ha.b2Transform.apply(this,
arguments);
this.constructor===ha&&this.b2Transform.apply(this,arguments)
}function ia(){
ia.b2Vec2.apply(this,arguments);
this.constructor===ia&&this.b2Vec2.apply(this,arguments)
}function ba(){
ba.b2Vec3.apply(this,arguments);
this.constructor===ba&&this.b2Vec3.apply(this,arguments)
}function l(){
l.b2Body.apply(this,arguments);
this.constructor===l&&this.b2Body.apply(this,arguments)
}function fa(){
fa.b2BodyDef.apply(this,arguments);
this.constructor===fa&&this.b2BodyDef.apply(this,arguments)
}function ua(){
ua.b2ContactFilter.apply(this,
arguments)
}function qa(){
qa.b2ContactImpulse.apply(this,arguments)
}function zb(){
zb.b2ContactListener.apply(this,arguments)
}function bb(){
bb.b2ContactManager.apply(this,arguments);
this.constructor===bb&&this.b2ContactManager.apply(this,arguments)
}function Ma(){
Ma.b2DebugDraw.apply(this,arguments);
this.constructor===Ma&&this.b2DebugDraw.apply(this,arguments)
}function Ab(){
Ab.b2DestructionListener.apply(this,arguments)
}function Bb(){
Bb.b2FilterData.apply(this,arguments)
}function cb(){
cb.b2Fixture.apply(this,
arguments);
this.constructor===cb&&this.b2Fixture.apply(this,arguments)
}function db(){
db.b2FixtureDef.apply(this,arguments);
this.constructor===db&&this.b2FixtureDef.apply(this,arguments)
}function eb(){
eb.b2Island.apply(this,arguments);
this.constructor===eb&&this.b2Island.apply(this,arguments)
}function Cb(){
Cb.b2TimeStep.apply(this,arguments)
}function fb(){
fb.b2World.apply(this,arguments);
this.constructor===fb&&this.b2World.apply(this,arguments)
}function Da(){
Da.b2CircleContact.apply(this,arguments)
}
function Na(){
Na.b2Contact.apply(this,arguments);
this.constructor===Na&&this.b2Contact.apply(this,arguments)
}function Oa(){
Oa.b2ContactConstraint.apply(this,arguments);
this.constructor===Oa&&this.b2ContactConstraint.apply(this,arguments)
}function Db(){
Db.b2ContactConstraintPoint.apply(this,arguments)
}function Pa(){
Pa.b2ContactEdge.apply(this,arguments)
}function da(){
da.b2ContactFactory.apply(this,arguments);
this.constructor===da&&this.b2ContactFactory.apply(this,arguments)
}function Ea(){
Ea.b2ContactRegister.apply(this,
arguments)
}function ra(){
ra.b2ContactResult.apply(this,arguments)
}function xa(){
xa.b2ContactSolver.apply(this,arguments);
this.constructor===xa&&this.b2ContactSolver.apply(this,arguments)
}function Fa(){
Fa.b2EdgeAndCircleContact.apply(this,arguments)
}function ga(){
ga.b2NullContact.apply(this,arguments);
this.constructor===ga&&this.b2NullContact.apply(this,arguments)
}function sa(){
sa.b2PolyAndCircleContact.apply(this,arguments)
}function Ga(){
Ga.b2PolyAndEdgeContact.apply(this,arguments)
}function Qa(){
Qa.b2PolygonContact.apply(this,
arguments)
}function va(){
va.b2PositionSolverManifold.apply(this,arguments);
this.constructor===va&&this.b2PositionSolverManifold.apply(this,arguments)
}function gb(){
gb.b2BuoyancyController.apply(this,arguments)
}function Z(){
Z.b2ConstantAccelController.apply(this,arguments)
}function Rb(){
Rb.b2ConstantForceController.apply(this,arguments)
}function vb(){
vb.b2Controller.apply(this,arguments)
}function ub(){
ub.b2ControllerEdge.apply(this,arguments)
}function ma(){
ma.b2GravityController.apply(this,arguments)
}
function hb(){
hb.b2TensorDampingController.apply(this,arguments)
}function Ra(){
Ra.b2DistanceJoint.apply(this,arguments);
this.constructor===Ra&&this.b2DistanceJoint.apply(this,arguments)
}function Sa(){
Sa.b2DistanceJointDef.apply(this,arguments);
this.constructor===Sa&&this.b2DistanceJointDef.apply(this,arguments)
}function ib(){
ib.b2FrictionJoint.apply(this,arguments);
this.constructor===ib&&this.b2FrictionJoint.apply(this,arguments)
}function jb(){
jb.b2FrictionJointDef.apply(this,arguments);
this.constructor===
jb&&this.b2FrictionJointDef.apply(this,arguments)
}function kb(){
kb.b2GearJoint.apply(this,arguments);
this.constructor===kb&&this.b2GearJoint.apply(this,arguments)
}function lb(){
lb.b2GearJointDef.apply(this,arguments);
this.constructor===lb&&this.b2GearJointDef.apply(this,arguments)
}function mb(){
mb.b2Jacobian.apply(this,arguments)
}function Ta(){
Ta.b2Joint.apply(this,arguments);
this.constructor===Ta&&this.b2Joint.apply(this,arguments)
}function Ha(){
Ha.b2JointDef.apply(this,arguments);
this.constructor===
Ha&&this.b2JointDef.apply(this,arguments)
}function nb(){
nb.b2JointEdge.apply(this,arguments)
}function ob(){
ob.b2LineJoint.apply(this,arguments);
this.constructor===ob&&this.b2LineJoint.apply(this,arguments)
}function pb(){
pb.b2LineJointDef.apply(this,arguments);
this.constructor===pb&&this.b2LineJointDef.apply(this,arguments)
}function qb(){
qb.b2MouseJoint.apply(this,arguments);
this.constructor===qb&&this.b2MouseJoint.apply(this,arguments)
}function Ua(){
Ua.b2MouseJointDef.apply(this,arguments);
this.constructor===
Ua&&this.b2MouseJointDef.apply(this,arguments)
}function Va(){
Va.b2PrismaticJoint.apply(this,arguments);
this.constructor===Va&&this.b2PrismaticJoint.apply(this,arguments)
}function rb(){
rb.b2PrismaticJointDef.apply(this,arguments);
this.constructor===rb&&this.b2PrismaticJointDef.apply(this,arguments)
}function X(){
X.b2PulleyJoint.apply(this,arguments);
this.constructor===X&&this.b2PulleyJoint.apply(this,arguments)
}function wa(){
wa.b2PulleyJointDef.apply(this,arguments);
this.constructor===wa&&this.b2PulleyJointDef.apply(this,
arguments)
}function Ya(){
Ya.b2RevoluteJoint.apply(this,arguments);
this.constructor===Ya&&this.b2RevoluteJoint.apply(this,arguments)
}function pa(){
pa.b2RevoluteJointDef.apply(this,arguments);
this.constructor===pa&&this.b2RevoluteJointDef.apply(this,arguments)
}function ya(){
ya.b2WeldJoint.apply(this,arguments);
this.constructor===ya&&this.b2WeldJoint.apply(this,arguments)
}function za(){
za.b2WeldJointDef.apply(this,arguments);
this.constructor===za&&this.b2WeldJointDef.apply(this,arguments)
}Box2D.Collision.IBroadPhase=
"Box2D.Collision.IBroadPhase";
Box2D.Collision.b2AABB=b;
Box2D.Collision.b2Bound=c;
Box2D.Collision.b2BoundValues=d;
Box2D.Collision.b2Collision=g;
Box2D.Collision.b2ContactID=f;
Box2D.Collision.b2ContactPoint=n;
Box2D.Collision.b2Distance=t;
Box2D.Collision.b2DistanceInput=v;
Box2D.Collision.b2DistanceOutput=x;
Box2D.Collision.b2DistanceProxy=C;
Box2D.Collision.b2DynamicTree=I;
Box2D.Collision.b2DynamicTreeBroadPhase=D;
Box2D.Collision.b2DynamicTreeNode=B;
Box2D.Collision.b2DynamicTreePair=A;
Box2D.Collision.b2Manifold=
O;
Box2D.Collision.b2ManifoldPoint=N;
Box2D.Collision.b2Point=r;
Box2D.Collision.b2RayCastInput=J;
Box2D.Collision.b2RayCastOutput=M;
Box2D.Collision.b2Segment=P;
Box2D.Collision.b2SeparationFunction=S;
Box2D.Collision.b2Simplex=U;
Box2D.Collision.b2SimplexCache=K;
Box2D.Collision.b2SimplexVertex=Y;
Box2D.Collision.b2TimeOfImpact=Q;
Box2D.Collision.b2TOIInput=T;
Box2D.Collision.b2WorldManifold=aa;
Box2D.Collision.ClipVertex=V;
Box2D.Collision.Features=m;
Box2D.Collision.Shapes.b2CircleShape=u;
Box2D.Collision.Shapes.b2EdgeChainDef=
H;
Box2D.Collision.Shapes.b2EdgeShape=z;
Box2D.Collision.Shapes.b2MassData=L;
Box2D.Collision.Shapes.b2PolygonShape=G;
Box2D.Collision.Shapes.b2Shape=W;
Box2D.Common.b2internal="Box2D.Common.b2internal";
Box2D.Common.b2Color=e;
Box2D.Common.b2Settings=p;
Box2D.Common.Math.b2Mat22=s;
Box2D.Common.Math.b2Mat33=q;
Box2D.Common.Math.b2Math=y;
Box2D.Common.Math.b2Sweep=R;
Box2D.Common.Math.b2Transform=ha;
Box2D.Common.Math.b2Vec2=ia;
Box2D.Common.Math.b2Vec3=ba;
Box2D.Dynamics.b2Body=l;
Box2D.Dynamics.b2BodyDef=fa;
Box2D.Dynamics.b2ContactFilter=
ua;
Box2D.Dynamics.b2ContactImpulse=qa;
Box2D.Dynamics.b2ContactListener=zb;
Box2D.Dynamics.b2ContactManager=bb;
Box2D.Dynamics.b2DebugDraw=Ma;
Box2D.Dynamics.b2DestructionListener=Ab;
Box2D.Dynamics.b2FilterData=Bb;
Box2D.Dynamics.b2Fixture=cb;
Box2D.Dynamics.b2FixtureDef=db;
Box2D.Dynamics.b2Island=eb;
Box2D.Dynamics.b2TimeStep=Cb;
Box2D.Dynamics.b2World=fb;
Box2D.Dynamics.Contacts.b2CircleContact=Da;
Box2D.Dynamics.Contacts.b2Contact=Na;
Box2D.Dynamics.Contacts.b2ContactConstraint=Oa;
Box2D.Dynamics.Contacts.b2ContactConstraintPoint=
Db;
Box2D.Dynamics.Contacts.b2ContactEdge=Pa;
Box2D.Dynamics.Contacts.b2ContactFactory=da;
Box2D.Dynamics.Contacts.b2ContactRegister=Ea;
Box2D.Dynamics.Contacts.b2ContactResult=ra;
Box2D.Dynamics.Contacts.b2ContactSolver=xa;
Box2D.Dynamics.Contacts.b2EdgeAndCircleContact=Fa;
Box2D.Dynamics.Contacts.b2NullContact=ga;
Box2D.Dynamics.Contacts.b2PolyAndCircleContact=sa;
Box2D.Dynamics.Contacts.b2PolyAndEdgeContact=Ga;
Box2D.Dynamics.Contacts.b2PolygonContact=Qa;
Box2D.Dynamics.Contacts.b2PositionSolverManifold=
va;
Box2D.Dynamics.Controllers.b2BuoyancyController=gb;
Box2D.Dynamics.Controllers.b2ConstantAccelController=Z;
Box2D.Dynamics.Controllers.b2ConstantForceController=Rb;
Box2D.Dynamics.Controllers.b2Controller=vb;
Box2D.Dynamics.Controllers.b2ControllerEdge=ub;
Box2D.Dynamics.Controllers.b2GravityController=ma;
Box2D.Dynamics.Controllers.b2TensorDampingController=hb;
Box2D.Dynamics.Joints.b2DistanceJoint=Ra;
Box2D.Dynamics.Joints.b2DistanceJointDef=Sa;
Box2D.Dynamics.Joints.b2FrictionJoint=ib;
Box2D.Dynamics.Joints.b2FrictionJointDef=
jb;
Box2D.Dynamics.Joints.b2GearJoint=kb;
Box2D.Dynamics.Joints.b2GearJointDef=lb;
Box2D.Dynamics.Joints.b2Jacobian=mb;
Box2D.Dynamics.Joints.b2Joint=Ta;
Box2D.Dynamics.Joints.b2JointDef=Ha;
Box2D.Dynamics.Joints.b2JointEdge=nb;
Box2D.Dynamics.Joints.b2LineJoint=ob;
Box2D.Dynamics.Joints.b2LineJointDef=pb;
Box2D.Dynamics.Joints.b2MouseJoint=qb;
Box2D.Dynamics.Joints.b2MouseJointDef=Ua;
Box2D.Dynamics.Joints.b2PrismaticJoint=Va;
Box2D.Dynamics.Joints.b2PrismaticJointDef=rb;
Box2D.Dynamics.Joints.b2PulleyJoint=
X;
Box2D.Dynamics.Joints.b2PulleyJointDef=wa;
Box2D.Dynamics.Joints.b2RevoluteJoint=Ya;
Box2D.Dynamics.Joints.b2RevoluteJointDef=pa;
Box2D.Dynamics.Joints.b2WeldJoint=ya;
Box2D.Dynamics.Joints.b2WeldJointDef=za
})();
Box2D.postDefs=[];

(function(){
var b=Box2D.Collision.Shapes.b2CircleShape,c=Box2D.Collision.Shapes.b2PolygonShape,d=Box2D.Collision.Shapes.b2Shape,g=Box2D.Common.b2Settings,f=Box2D.Common.Math.b2Math,n=Box2D.Common.Math.b2Sweep,t=Box2D.Common.Math.b2Transform,v=Box2D.Common.Math.b2Vec2,x=Box2D.Collision.b2AABB,C=Box2D.Collision.b2Bound,I=Box2D.Collision.b2BoundValues,D=Box2D.Collision.b2Collision,B=Box2D.Collision.b2ContactID,A=Box2D.Collision.b2ContactPoint,O=Box2D.Collision.b2Distance,N=Box2D.Collision.b2DistanceInput,
r=Box2D.Collision.b2DistanceOutput,J=Box2D.Collision.b2DistanceProxy,M=Box2D.Collision.b2DynamicTree,P=Box2D.Collision.b2DynamicTreeBroadPhase,S=Box2D.Collision.b2DynamicTreeNode,U=Box2D.Collision.b2DynamicTreePair,K=Box2D.Collision.b2Manifold,Y=Box2D.Collision.b2ManifoldPoint,Q=Box2D.Collision.b2Point,T=Box2D.Collision.b2RayCastInput,aa=Box2D.Collision.b2RayCastOutput,V=Box2D.Collision.b2Segment,m=Box2D.Collision.b2SeparationFunction,u=Box2D.Collision.b2Simplex,H=Box2D.Collision.b2SimplexCache,z=
Box2D.Collision.b2SimplexVertex,L=Box2D.Collision.b2TimeOfImpact,G=Box2D.Collision.b2TOIInput,W=Box2D.Collision.b2WorldManifold,e=Box2D.Collision.ClipVertex,p=Box2D.Collision.Features,s=Box2D.Collision.IBroadPhase;
x.b2AABB=function(){
this.lowerBound=new v;
this.upperBound=new v
};
x.prototype.IsValid=function(){
var b=this.upperBound.y-this.lowerBound.y;
return 0<=this.upperBound.x-this.lowerBound.x&&0<=b&&this.lowerBound.IsValid()&&this.upperBound.IsValid()
};
x.prototype.GetCenter=function(){
return new v((this.lowerBound.x+
this.upperBound.x)/2,(this.lowerBound.y+this.upperBound.y)/2)
};
x.prototype.GetExtents=function(){
return new v((this.upperBound.x-this.lowerBound.x)/2,(this.upperBound.y-this.lowerBound.y)/2)
};
x.prototype.Contains=function(b){
return this.lowerBound.x<=b.lowerBound.x&&this.lowerBound.y<=b.lowerBound.y&&b.upperBound.x<=this.upperBound.x&&b.upperBound.y<=this.upperBound.y
};
x.prototype.RayCast=function(b,e){
var c=-Number.MAX_VALUE,d=Number.MAX_VALUE,p=e.p1.x,m=e.p1.y,l=e.p2.x-e.p1.x,f=e.p2.y-e.p1.y,g=
Math.abs(f),s=b.normal,u=0,z=0,r=0;
if(Math.abs(l)<Number.MIN_VALUE){
if(p<this.lowerBound.x||this.upperBound.x<p)return!1
}else if(u=1/l,z=(this.lowerBound.x-p)*u,u*=this.upperBound.x-p,r=-1,z>u&&(r=z,z=u,u=r,r=1),z>c&&(s.x=r,s.y=0,c=z),d=Math.min(d,u),c>d)return!1;
if(g<Number.MIN_VALUE){
if(m<this.lowerBound.y||this.upperBound.y<m)return!1
}else if(u=1/f,z=(this.lowerBound.y-m)*u,u*=this.upperBound.y-m,r=-1,z>u&&(r=z,z=u,u=r,r=1),z>c&&(s.y=r,s.x=0,c=z),d=Math.min(d,u),c>d)return!1;
b.fraction=c;
return!0
};

x.prototype.TestOverlap=function(b){
var e=b.lowerBound.y-this.upperBound.y,c=this.lowerBound.y-b.upperBound.y;
return 0<b.lowerBound.x-this.upperBound.x||0<e||0<this.lowerBound.x-b.upperBound.x||0<c?!1:!0
};
x.Combine=function(b,e){
var c=new x;
c.Combine(b,e);
return c
};
x.prototype.Combine=function(b,e){
this.lowerBound.x=Math.min(b.lowerBound.x,e.lowerBound.x);
this.lowerBound.y=Math.min(b.lowerBound.y,e.lowerBound.y);
this.upperBound.x=Math.max(b.upperBound.x,e.upperBound.x);
this.upperBound.y=Math.max(b.upperBound.y,
e.upperBound.y)
};
C.b2Bound=function(){

};
C.prototype.IsLower=function(){
return 0==(this.value&1)
};
C.prototype.IsUpper=function(){
return 1==(this.value&1)
};
C.prototype.Swap=function(b){
var e=this.value,c=this.proxy,d=this.stabbingCount;
this.value=b.value;
this.proxy=b.proxy;
this.stabbingCount=b.stabbingCount;
b.value=e;
b.proxy=c;
b.stabbingCount=d
};
I.b2BoundValues=function(){

};
I.prototype.b2BoundValues=function(){
this.lowerValues=new Vector_a2j_Number;
this.lowerValues[0]=0;
this.lowerValues[1]=0;
this.upperValues=
new Vector_a2j_Number;
this.upperValues[0]=0;
this.upperValues[1]=0
};
D.b2Collision=function(){

};
D.ClipSegmentToLine=function(b,e,c,d){
void 0===d&&(d=0);
var p,m=0;
p=e[0];
var l=p.v;
p=e[1];
var f=p.v,g=c.x*l.x+c.y*l.y-d;
p=c.x*f.x+c.y*f.y-d;
0>=g&&b[m++].Set(e[0]);
0>=p&&b[m++].Set(e[1]);
0>g*p&&(c=g/(g-p),p=b[m],p=p.v,p.x=l.x+c*(f.x-l.x),p.y=l.y+c*(f.y-l.y),p=b[m],p.id=(0<g?e[0]:e[1]).id,++m);
return m
};
D.EdgeSeparation=function(b,e,c,d,p){
void 0===c&&(c=0);
parseInt(b.m_vertexCount);
var m=b.m_vertices;
b=b.m_normals;

var l=parseInt(d.m_vertexCount),f=d.m_vertices,g,s;
g=e.R;
s=b[c];
b=g.col1.x*s.x+g.col2.x*s.y;
d=g.col1.y*s.x+g.col2.y*s.y;
g=p.R;
var u=g.col1.x*b+g.col1.y*d;
g=g.col2.x*b+g.col2.y*d;
for(var z=0,r=Number.MAX_VALUE,v=0;
v<l;
++v)s=f[v],s=s.x*u+s.y*g,s<r&&(r=s,z=v);
s=m[c];
g=e.R;
c=e.position.x+(g.col1.x*s.x+g.col2.x*s.y);
e=e.position.y+(g.col1.y*s.x+g.col2.y*s.y);
s=f[z];
g=p.R;
m=p.position.x+(g.col1.x*s.x+g.col2.x*s.y);
p=p.position.y+(g.col1.y*s.x+g.col2.y*s.y);
return(m-c)*b+(p-e)*d
};
D.FindMaxSeparation=function(b,
e,c,d,p){
var m=parseInt(e.m_vertexCount),l=e.m_normals,f,g;
g=p.R;
f=d.m_centroid;
var s=p.position.x+(g.col1.x*f.x+g.col2.x*f.y),u=p.position.y+(g.col1.y*f.x+g.col2.y*f.y);
g=c.R;
f=e.m_centroid;
s-=c.position.x+(g.col1.x*f.x+g.col2.x*f.y);
u-=c.position.y+(g.col1.y*f.x+g.col2.y*f.y);
g=s*c.R.col1.x+u*c.R.col1.y;
for(var u=s*c.R.col2.x+u*c.R.col2.y,s=0,z=-Number.MAX_VALUE,r=0;
r<m;
++r)f=l[r],f=f.x*g+f.y*u,f>z&&(z=f,s=r);
l=D.EdgeSeparation(e,c,s,d,p);
f=parseInt(0<=s-1?s-1:m-1);
g=D.EdgeSeparation(e,c,f,d,p);

var u=parseInt(s+1<m?s+1:0),z=D.EdgeSeparation(e,c,u,d,p),v=0,n=0;
if(g>l&&g>z)n=-1,r=f,v=g;
else if(z>l)n=1,r=u,v=z;
else return b[0]=s,l;
for(;
)if(s=-1==n?0<=r-1?r-1:m-1:r+1<m?r+1:0,l=D.EdgeSeparation(e,c,s,d,p),l>v)r=s,v=l;
else break;
b[0]=r;
return v
};
D.FindIncidentEdge=function(b,e,c,d,p,m){
void 0===d&&(d=0);
parseInt(e.m_vertexCount);
var l=e.m_normals,f=parseInt(p.m_vertexCount);
e=p.m_vertices;
p=p.m_normals;
var g;
g=c.R;
c=l[d];
var l=g.col1.x*c.x+g.col2.x*c.y,s=g.col1.y*c.x+g.col2.y*c.y;
g=m.R;
c=g.col1.x*
l+g.col1.y*s;
s=g.col2.x*l+g.col2.y*s;
l=c;
g=0;
for(var u=Number.MAX_VALUE,z=0;
z<f;
++z)c=p[z],c=l*c.x+s*c.y,c<u&&(u=c,g=z);
p=parseInt(g);
l=parseInt(p+1<f?p+1:0);
f=b[0];
c=e[p];
g=m.R;
f.v.x=m.position.x+(g.col1.x*c.x+g.col2.x*c.y);
f.v.y=m.position.y+(g.col1.y*c.x+g.col2.y*c.y);
f.id.features.referenceEdge=d;
f.id.features.incidentEdge=p;
f.id.features.incidentVertex=0;
f=b[1];
c=e[l];
g=m.R;
f.v.x=m.position.x+(g.col1.x*c.x+g.col2.x*c.y);
f.v.y=m.position.y+(g.col1.y*c.x+g.col2.y*c.y);
f.id.features.referenceEdge=
d;
f.id.features.incidentEdge=l;
f.id.features.incidentVertex=1
};
D.MakeClipPointVector=function(){
var b=new Vector(2);
b[0]=new e;
b[1]=new e;
return b
};
D.CollidePolygons=function(b,e,c,d,p){
var m;
b.m_pointCount=0;
var l=e.m_radius+d.m_radius;
D.s_edgeAO[0]=0;
var f=D.FindMaxSeparation(D.s_edgeAO,e,c,d,p);
m=D.s_edgeAO[0];
if(!(f>l)){
var s;
D.s_edgeBO[0]=0;
var u=D.FindMaxSeparation(D.s_edgeBO,d,p,e,c);
s=D.s_edgeBO[0];
if(!(u>l)){
var z=0,r=0;
u>0.98*f+0.0010?(f=d,d=e,e=p,z=s,b.m_type=K.e_faceB,r=1):(f=e,e=c,c=
p,z=m,b.m_type=K.e_faceA,r=0);
m=D.s_incidentEdge;
D.FindIncidentEdge(m,f,e,z,d,c);
s=parseInt(f.m_vertexCount);
p=f.m_vertices;
var f=p[z],v;
v=z+1<s?p[parseInt(z+1)]:p[0];
z=D.s_localTangent;
z.Set(v.x-f.x,v.y-f.y);
z.Normalize();
p=D.s_localNormal;
p.x=z.y;
p.y=-z.x;
d=D.s_planePoint;
d.Set(0.5*(f.x+v.x),0.5*(f.y+v.y));
u=D.s_tangent;
s=e.R;
u.x=s.col1.x*z.x+s.col2.x*z.y;
u.y=s.col1.y*z.x+s.col2.y*z.y;
var n=D.s_tangent2;
n.x=-u.x;
n.y=-u.y;
z=D.s_normal;
z.x=u.y;
z.y=-u.x;
var H=D.s_v11,G=D.s_v12;
H.x=e.position.x+(s.col1.x*
f.x+s.col2.x*f.y);
H.y=e.position.y+(s.col1.y*f.x+s.col2.y*f.y);
G.x=e.position.x+(s.col1.x*v.x+s.col2.x*v.y);
G.y=e.position.y+(s.col1.y*v.x+s.col2.y*v.y);
e=z.x*H.x+z.y*H.y;
s=u.x*G.x+u.y*G.y+l;
v=D.s_clipPoints1;
f=D.s_clipPoints2;
G=D.ClipSegmentToLine(v,m,n,-u.x*H.x-u.y*H.y+l);
if(!(2>G)&&(G=D.ClipSegmentToLine(f,v,u,s),!(2>G))){
b.m_localPlaneNormal.SetV(p);
b.m_localPoint.SetV(d);
for(d=p=0;
d<g.b2_maxManifoldPoints;
++d)m=f[d],z.x*m.v.x+z.y*m.v.y-e<=l&&(u=b.m_points[p],s=c.R,n=m.v.x-c.position.x,H=m.v.y-
c.position.y,u.m_localPoint.x=n*s.col1.x+H*s.col1.y,u.m_localPoint.y=n*s.col2.x+H*s.col2.y,u.m_id.Set(m.id),u.m_id.features.flip=r,++p);
b.m_pointCount=p
}
}
}
};
D.CollideCircles=function(b,e,c,d,p){
b.m_pointCount=0;
var m,l;
m=c.R;
l=e.m_p;
var f=c.position.x+(m.col1.x*l.x+m.col2.x*l.y);
c=c.position.y+(m.col1.y*l.x+m.col2.y*l.y);
m=p.R;
l=d.m_p;
f=p.position.x+(m.col1.x*l.x+m.col2.x*l.y)-f;
p=p.position.y+(m.col1.y*l.x+m.col2.y*l.y)-c;
m=e.m_radius+d.m_radius;
f*f+p*p>m*m||(b.m_type=K.e_circles,b.m_localPoint.SetV(e.m_p),
b.m_localPlaneNormal.SetZero(),b.m_pointCount=1,b.m_points[0].m_localPoint.SetV(d.m_p),b.m_points[0].m_id.key=0)
};
D.CollidePolygonAndCircle=function(b,e,c,d,p){
var m=b.m_pointCount=0,l=0,f,g;
g=p.R;
f=d.m_p;
var s=p.position.y+(g.col1.y*f.x+g.col2.y*f.y),m=p.position.x+(g.col1.x*f.x+g.col2.x*f.y)-c.position.x,l=s-c.position.y;
g=c.R;
c=m*g.col1.x+l*g.col1.y;
g=m*g.col2.x+l*g.col2.y;
var u=0,s=-Number.MAX_VALUE;
p=e.m_radius+d.m_radius;
var z=parseInt(e.m_vertexCount),r=e.m_vertices;
e=e.m_normals;
for(var v=
0;
v<z;
++v){
f=r[v];
m=c-f.x;
l=g-f.y;
f=e[v];
m=f.x*m+f.y*l;
if(m>p)return;
m>s&&(s=m,u=v)
}m=parseInt(u);
l=parseInt(m+1<z?m+1:0);
f=r[m];
r=r[l];
if(s<Number.MIN_VALUE)b.m_pointCount=1,b.m_type=K.e_faceA,b.m_localPlaneNormal.SetV(e[u]),b.m_localPoint.x=0.5*(f.x+r.x),b.m_localPoint.y=0.5*(f.y+r.y);
else if(s=(c-r.x)*(f.x-r.x)+(g-r.y)*(f.y-r.y),0>=(c-f.x)*(r.x-f.x)+(g-f.y)*(r.y-f.y)){
if((c-f.x)*(c-f.x)+(g-f.y)*(g-f.y)>p*p)return;
b.m_pointCount=1;
b.m_type=K.e_faceA;
b.m_localPlaneNormal.x=c-f.x;
b.m_localPlaneNormal.y=
g-f.y;
b.m_localPlaneNormal.Normalize();
b.m_localPoint.SetV(f)
}else if(0>=s){
if((c-r.x)*(c-r.x)+(g-r.y)*(g-r.y)>p*p)return;
b.m_pointCount=1;
b.m_type=K.e_faceA;
b.m_localPlaneNormal.x=c-r.x;
b.m_localPlaneNormal.y=g-r.y;
b.m_localPlaneNormal.Normalize();
b.m_localPoint.SetV(r)
}else{
u=0.5*(f.x+r.x);
f=0.5*(f.y+r.y);
s=(c-u)*e[m].x+(g-f)*e[m].y;
if(s>p)return;
b.m_pointCount=1;
b.m_type=K.e_faceA;
b.m_localPlaneNormal.x=e[m].x;
b.m_localPlaneNormal.y=e[m].y;
b.m_localPlaneNormal.Normalize();
b.m_localPoint.Set(u,
f)
}b.m_points[0].m_localPoint.SetV(d.m_p);
b.m_points[0].m_id.key=0
};
D.TestOverlap=function(b,e){
var c=e.lowerBound,d=b.upperBound,p=c.x-d.x,m=c.y-d.y,c=b.lowerBound,d=e.upperBound,l=c.y-d.y;
return 0<p||0<m||0<c.x-d.x||0<l?!1:!0
};
Box2D.postDefs.push(function(){
Box2D.Collision.b2Collision.s_incidentEdge=D.MakeClipPointVector();
Box2D.Collision.b2Collision.s_clipPoints1=D.MakeClipPointVector();
Box2D.Collision.b2Collision.s_clipPoints2=D.MakeClipPointVector();
Box2D.Collision.b2Collision.s_edgeAO=new Vector_a2j_Number(1);

Box2D.Collision.b2Collision.s_edgeBO=new Vector_a2j_Number(1);
Box2D.Collision.b2Collision.s_localTangent=new v;
Box2D.Collision.b2Collision.s_localNormal=new v;
Box2D.Collision.b2Collision.s_planePoint=new v;
Box2D.Collision.b2Collision.s_normal=new v;
Box2D.Collision.b2Collision.s_tangent=new v;
Box2D.Collision.b2Collision.s_tangent2=new v;
Box2D.Collision.b2Collision.s_v11=new v;
Box2D.Collision.b2Collision.s_v12=new v;
Box2D.Collision.b2Collision.b2CollidePolyTempVec=new v;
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
A.b2ContactPoint=function(){
this.position=new v;
this.velocity=new v;
this.normal=new v;
this.id=new B
};
O.b2Distance=function(){

};
O.Distance=function(b,e,c){
++O.b2_gjkCalls;
var d=c.proxyA,p=c.proxyB,m=c.transformA,l=c.transformB,s=O.s_simplex;
s.ReadCache(e,d,m,p,l);
var u=s.m_vertices,z=O.s_saveA,r=O.s_saveB,n=0;
s.GetClosestPoint().LengthSquared();
for(var H=0,G,L=0;
20>
L;
){
n=s.m_count;
for(H=0;
H<n;
H++)z[H]=u[H].indexA,r[H]=u[H].indexB;
switch(s.m_count){
case 1:break;
case 2:s.Solve2();
break;
case 3:s.Solve3();
break;
default:g.b2Assert(!1)
}if(3==s.m_count)break;
G=s.GetClosestPoint();
G.LengthSquared();
H=s.GetSearchDirection();
if(H.LengthSquared()<Number.MIN_VALUE*Number.MIN_VALUE)break;
G=u[s.m_count];
G.indexA=d.GetSupport(f.MulTMV(m.R,H.GetNegative()));
G.wA=f.MulX(m,d.GetVertex(G.indexA));
G.indexB=p.GetSupport(f.MulTMV(l.R,H));
G.wB=f.MulX(l,p.GetVertex(G.indexB));
G.w=
f.SubtractVV(G.wB,G.wA);
++L;
++O.b2_gjkIters;
for(var W=!1,H=0;
H<n;
H++)if(G.indexA==z[H]&&G.indexB==r[H]){
W=!0;
break
}if(W)break;
++s.m_count
}O.b2_gjkMaxIters=f.Max(O.b2_gjkMaxIters,L);
s.GetWitnessPoints(b.pointA,b.pointB);
b.distance=f.SubtractVV(b.pointA,b.pointB).Length();
b.iterations=L;
s.WriteCache(e);
c.useRadii&&(e=d.m_radius,p=p.m_radius,b.distance>e+p&&b.distance>Number.MIN_VALUE?(b.distance-=e+p,c=f.SubtractVV(b.pointB,b.pointA),c.Normalize(),b.pointA.x+=e*c.x,b.pointA.y+=e*c.y,b.pointB.x-=p*c.x,
b.pointB.y-=p*c.y):(G=new v,G.x=0.5*(b.pointA.x+b.pointB.x),G.y=0.5*(b.pointA.y+b.pointB.y),b.pointA.x=b.pointB.x=G.x,b.pointA.y=b.pointB.y=G.y,b.distance=0))
};
Box2D.postDefs.push(function(){
Box2D.Collision.b2Distance.s_simplex=new u;
Box2D.Collision.b2Distance.s_saveA=new Vector_a2j_Number(3);
Box2D.Collision.b2Distance.s_saveB=new Vector_a2j_Number(3)
});
N.b2DistanceInput=function(){

};
r.b2DistanceOutput=function(){
this.pointA=new v;
this.pointB=new v
};
J.b2DistanceProxy=function(){

};
J.prototype.Set=
function(e){
switch(e.GetType()){
case d.e_circleShape:e=e instanceof b?e:null;
this.m_vertices=new Vector(1,!0);
this.m_vertices[0]=e.m_p;
this.m_count=1;
this.m_radius=e.m_radius;
break;
case d.e_polygonShape:e=e instanceof c?e:null;
this.m_vertices=e.m_vertices;
this.m_count=e.m_vertexCount;
this.m_radius=e.m_radius;
break;
default:g.b2Assert(!1)
}
};
J.prototype.GetSupport=function(b){
for(var e=0,c=this.m_vertices[0].x*b.x+this.m_vertices[0].y*b.y,d=1;
d<this.m_count;
++d){
var p=this.m_vertices[d].x*b.x+this.m_vertices[d].y*
b.y;
p>c&&(e=d,c=p)
}return e
};
J.prototype.GetSupportVertex=function(b){
for(var e=0,c=this.m_vertices[0].x*b.x+this.m_vertices[0].y*b.y,d=1;
d<this.m_count;
++d){
var p=this.m_vertices[d].x*b.x+this.m_vertices[d].y*b.y;
p>c&&(e=d,c=p)
}return this.m_vertices[e]
};
J.prototype.GetVertexCount=function(){
return this.m_count
};
J.prototype.GetVertex=function(b){
void 0===b&&(b=0);
g.b2Assert(0<=b&&b<this.m_count);
return this.m_vertices[b]
};
M.b2DynamicTree=function(){

};
M.prototype.b2DynamicTree=function(){
this.m_freeList=
this.m_root=null;
this.m_insertionCount=this.m_path=0
};
M.prototype.CreateProxy=function(b,e){
var c=this.AllocateNode(),d=g.b2_aabbExtension,p=g.b2_aabbExtension;
c.aabb.lowerBound.x=b.lowerBound.x-d;
c.aabb.lowerBound.y=b.lowerBound.y-p;
c.aabb.upperBound.x=b.upperBound.x+d;
c.aabb.upperBound.y=b.upperBound.y+p;
c.userData=e;
this.InsertLeaf(c);
return c
};
M.prototype.DestroyProxy=function(b){
this.RemoveLeaf(b);
this.FreeNode(b)
};
M.prototype.MoveProxy=function(b,e,c){
g.b2Assert(b.IsLeaf());
if(b.aabb.Contains(e))return!1;

this.RemoveLeaf(b);
var d=g.b2_aabbExtension+g.b2_aabbMultiplier*(0<c.x?c.x:-c.x);
c=g.b2_aabbExtension+g.b2_aabbMultiplier*(0<c.y?c.y:-c.y);
b.aabb.lowerBound.x=e.lowerBound.x-d;
b.aabb.lowerBound.y=e.lowerBound.y-c;
b.aabb.upperBound.x=e.upperBound.x+d;
b.aabb.upperBound.y=e.upperBound.y+c;
this.InsertLeaf(b);
return!0
};
M.prototype.Rebalance=function(b){
void 0===b&&(b=0);
if(null!=this.m_root)for(var e=0;
e<b;
e++){
for(var c=this.m_root,d=0;
!1==c.IsLeaf();
)c=this.m_path>>d&1?c.child2:c.child1,d=d+1&31;
++this.m_path;

this.RemoveLeaf(c);
this.InsertLeaf(c)
}
};
M.prototype.GetFatAABB=function(b){
return b.aabb
};
M.prototype.GetUserData=function(b){
return b.userData
};
M.prototype.Query=function(b,e){
if(null!=this.m_root){
var c=new Vector,d=0;
for(c[d++]=this.m_root;
0<d;
){
var p=c[--d];
if(p.aabb.TestOverlap(e))if(p.IsLeaf()){
if(!b(p))break
}else c[d++]=p.child1,c[d++]=p.child2
}
}
};
M.prototype.RayCast=function(b,e){
if(null!=this.m_root){
var c=e.p1,d=e.p2,p=f.SubtractVV(c,d);
p.Normalize();
var p=f.CrossFV(1,p),m=f.AbsV(p),l=e.maxFraction,
g=new x,s=0,u=0,s=c.x+l*(d.x-c.x),u=c.y+l*(d.y-c.y);
g.lowerBound.x=Math.min(c.x,s);
g.lowerBound.y=Math.min(c.y,u);
g.upperBound.x=Math.max(c.x,s);
g.upperBound.y=Math.max(c.y,u);
var z=new Vector,r=0;
for(z[r++]=this.m_root;
0<r;
)if(l=z[--r],!1!=l.aabb.TestOverlap(g)&&(s=l.aabb.GetCenter(),u=l.aabb.GetExtents(),!(0<Math.abs(p.x*(c.x-s.x)+p.y*(c.y-s.y))-m.x*u.x-m.y*u.y)))if(l.IsLeaf()){
s=new T;
s.p1=e.p1;
s.p2=e.p2;
s.maxFraction=e.maxFraction;
l=b(s,l);
if(0==l)break;
0<l&&(s=c.x+l*(d.x-c.x),u=c.y+l*(d.y-c.y),
g.lowerBound.x=Math.min(c.x,s),g.lowerBound.y=Math.min(c.y,u),g.upperBound.x=Math.max(c.x,s),g.upperBound.y=Math.max(c.y,u))
}else z[r++]=l.child1,z[r++]=l.child2
}
};
M.prototype.AllocateNode=function(){
if(this.m_freeList){
var b=this.m_freeList;
this.m_freeList=b.parent;
b.parent=null;
b.child1=null;
b.child2=null;
return b
}return new S
};
M.prototype.FreeNode=function(b){
b.parent=this.m_freeList;
this.m_freeList=b
};
M.prototype.InsertLeaf=function(b){
++this.m_insertionCount;
if(null==this.m_root)this.m_root=
b,this.m_root.parent=null;
else{
var e=b.aabb.GetCenter(),c=this.m_root;
if(!1==c.IsLeaf()){
do var d=c.child1,c=c.child2,c=Math.abs((d.aabb.lowerBound.x+d.aabb.upperBound.x)/2-e.x)+Math.abs((d.aabb.lowerBound.y+d.aabb.upperBound.y)/2-e.y)<Math.abs((c.aabb.lowerBound.x+c.aabb.upperBound.x)/2-e.x)+Math.abs((c.aabb.lowerBound.y+c.aabb.upperBound.y)/2-e.y)?d:c;
while(!1==c.IsLeaf())
}e=c.parent;
d=this.AllocateNode();
d.parent=e;
d.userData=null;
d.aabb.Combine(b.aabb,c.aabb);
if(e){
c.parent.child1==c?e.child1=
d:e.child2=d;
d.child1=c;
d.child2=b;
c.parent=d;
b.parent=d;
do{
if(e.aabb.Contains(d.aabb))break;
e.aabb.Combine(e.child1.aabb,e.child2.aabb);
d=e;
e=e.parent
}while(e)
}else d.child1=c,d.child2=b,c.parent=d,this.m_root=b.parent=d
}
};
M.prototype.RemoveLeaf=function(b){
if(b==this.m_root)this.m_root=null;
else{
var e=b.parent,c=e.parent;
b=e.child1==b?e.child2:e.child1;
if(c){
c.child1==e?c.child1=b:c.child2=b;
b.parent=c;
for(this.FreeNode(e);
c;
){
e=c.aabb;
c.aabb=x.Combine(c.child1.aabb,c.child2.aabb);
if(e.Contains(c.aabb))break;

c=c.parent
}
}else this.m_root=b,b.parent=null,this.FreeNode(e)
}
};
P.b2DynamicTreeBroadPhase=function(){
this.m_tree=new M;
this.m_moveBuffer=new Vector;
this.m_pairBuffer=new Vector;
this.m_pairCount=0
};
P.prototype.CreateProxy=function(b,e){
var c=this.m_tree.CreateProxy(b,e);
++this.m_proxyCount;
this.BufferMove(c);
return c
};
P.prototype.DestroyProxy=function(b){
this.UnBufferMove(b);
--this.m_proxyCount;
this.m_tree.DestroyProxy(b)
};
P.prototype.MoveProxy=function(b,e,c){
this.m_tree.MoveProxy(b,e,c)&&this.BufferMove(b)
};

P.prototype.TestOverlap=function(b,e){
var c=this.m_tree.GetFatAABB(b),d=this.m_tree.GetFatAABB(e);
return c.TestOverlap(d)
};
P.prototype.GetUserData=function(b){
return this.m_tree.GetUserData(b)
};
P.prototype.GetFatAABB=function(b){
return this.m_tree.GetFatAABB(b)
};
P.prototype.GetProxyCount=function(){
return this.m_proxyCount
};
P.prototype.UpdatePairs=function(b){
for(var e=this,c=e.m_pairCount=0,d,c=0;
c<e.m_moveBuffer.length;
++c){
d=e.m_moveBuffer[c];
var p=e.m_tree.GetFatAABB(d);
e.m_tree.Query(function(b){
if(b==
d)return!0;
e.m_pairCount==e.m_pairBuffer.length&&(e.m_pairBuffer[e.m_pairCount]=new U);
var c=e.m_pairBuffer[e.m_pairCount];
c.proxyA=b<d?b:d;
c.proxyB=b>=d?b:d;
++e.m_pairCount;
return!0
},p)
}for(c=e.m_moveBuffer.length=0;
c<e.m_pairCount;
){
var p=e.m_pairBuffer[c],m=e.m_tree.GetUserData(p.proxyA),l=e.m_tree.GetUserData(p.proxyB);
b(m,l);
for(++c;
c<e.m_pairCount;
){
m=e.m_pairBuffer[c];
if(m.proxyA!=p.proxyA||m.proxyB!=p.proxyB)break;
++c
}
}
};
P.prototype.Query=function(b,e){
this.m_tree.Query(b,e)
};
P.prototype.RayCast=
function(b,e){
this.m_tree.RayCast(b,e)
};
P.prototype.Validate=function(){

};
P.prototype.Rebalance=function(b){
void 0===b&&(b=0);
this.m_tree.Rebalance(b)
};
P.prototype.BufferMove=function(b){
this.m_moveBuffer[this.m_moveBuffer.length]=b
};
P.prototype.UnBufferMove=function(b){
this.m_moveBuffer.splice(parseInt(this.m_moveBuffer.indexOf(b)),1)
};
P.prototype.ComparePairs=function(){
return 0
};
P.__implements={

};
P.__implements[s]=!0;
S.b2DynamicTreeNode=function(){
this.aabb=new x
};
S.prototype.IsLeaf=function(){
return null==
this.child1
};
U.b2DynamicTreePair=function(){

};
K.b2Manifold=function(){
this.m_pointCount=0
};
K.prototype.b2Manifold=function(){
this.m_points=new Vector(g.b2_maxManifoldPoints);
for(var b=0;
b<g.b2_maxManifoldPoints;
b++)this.m_points[b]=new Y;
this.m_localPlaneNormal=new v;
this.m_localPoint=new v
};
K.prototype.Reset=function(){
for(var b=0;
b<g.b2_maxManifoldPoints;
b++)(this.m_points[b]instanceof Y?this.m_points[b]:null).Reset();
this.m_localPlaneNormal.SetZero();
this.m_localPoint.SetZero();
this.m_pointCount=
this.m_type=0
};
K.prototype.Set=function(b){
this.m_pointCount=b.m_pointCount;
for(var e=0;
e<g.b2_maxManifoldPoints;
e++)(this.m_points[e]instanceof Y?this.m_points[e]:null).Set(b.m_points[e]);
this.m_localPlaneNormal.SetV(b.m_localPlaneNormal);
this.m_localPoint.SetV(b.m_localPoint);
this.m_type=b.m_type
};
K.prototype.Copy=function(){
var b=new K;
b.Set(this);
return b
};
Box2D.postDefs.push(function(){
Box2D.Collision.b2Manifold.e_circles=1;
Box2D.Collision.b2Manifold.e_faceA=2;
Box2D.Collision.b2Manifold.e_faceB=
4
});
Y.b2ManifoldPoint=function(){
this.m_localPoint=new v;
this.m_id=new B
};
Y.prototype.b2ManifoldPoint=function(){
this.Reset()
};
Y.prototype.Reset=function(){
this.m_localPoint.SetZero();
this.m_tangentImpulse=this.m_normalImpulse=0;
this.m_id.key=0
};
Y.prototype.Set=function(b){
this.m_localPoint.SetV(b.m_localPoint);
this.m_normalImpulse=b.m_normalImpulse;
this.m_tangentImpulse=b.m_tangentImpulse;
this.m_id.Set(b.m_id)
};
Q.b2Point=function(){
this.p=new v
};
Q.prototype.Support=function(){
return this.p
};
Q.prototype.GetFirstVertex=
function(){
return this.p
};
T.b2RayCastInput=function(){
this.p1=new v;
this.p2=new v
};
T.prototype.b2RayCastInput=function(b,e,c){
void 0===b&&(b=null);
void 0===e&&(e=null);
void 0===c&&(c=1);
b&&this.p1.SetV(b);
e&&this.p2.SetV(e);
this.maxFraction=c
};
aa.b2RayCastOutput=function(){
this.normal=new v
};
V.b2Segment=function(){
this.p1=new v;
this.p2=new v
};
V.prototype.TestSegment=function(b,e,c,d){
void 0===d&&(d=0);
var p=c.p1,m=c.p2.x-p.x,l=c.p2.y-p.y;
c=this.p2.y-this.p1.y;
var f=-(this.p2.x-this.p1.x),g=100*Number.MIN_VALUE,
s=-(m*c+l*f);
if(s>g){
var u=p.x-this.p1.x,z=p.y-this.p1.y,p=u*c+z*f;
if(0<=p&&p<=d*s&&(d=-m*z+l*u,-g*s<=d&&d<=s*(1+g)))return p/=s,d=Math.sqrt(c*c+f*f),b[0]=p,e.Set(c/d,f/d),!0
}return!1
};
V.prototype.Extend=function(b){
this.ExtendForward(b);
this.ExtendBackward(b)
};
V.prototype.ExtendForward=function(b){
var e=this.p2.x-this.p1.x,c=this.p2.y-this.p1.y;
b=Math.min(0<e?(b.upperBound.x-this.p1.x)/e:0>e?(b.lowerBound.x-this.p1.x)/e:Number.POSITIVE_INFINITY,0<c?(b.upperBound.y-this.p1.y)/c:0>c?(b.lowerBound.y-
this.p1.y)/c:Number.POSITIVE_INFINITY);
this.p2.x=this.p1.x+e*b;
this.p2.y=this.p1.y+c*b
};
V.prototype.ExtendBackward=function(b){
var e=-this.p2.x+this.p1.x,c=-this.p2.y+this.p1.y;
b=Math.min(0<e?(b.upperBound.x-this.p2.x)/e:0>e?(b.lowerBound.x-this.p2.x)/e:Number.POSITIVE_INFINITY,0<c?(b.upperBound.y-this.p2.y)/c:0>c?(b.lowerBound.y-this.p2.y)/c:Number.POSITIVE_INFINITY);
this.p1.x=this.p2.x+e*b;
this.p1.y=this.p2.y+c*b
};
m.b2SeparationFunction=function(){
this.m_localPoint=new v;
this.m_axis=new v
};
m.prototype.Initialize=
function(b,e,c,d,p){
this.m_proxyA=e;
this.m_proxyB=d;
var s=parseInt(b.count);
g.b2Assert(0<s&&3>s);
var l,u,z,r,n=0,H=0;
1==s?(this.m_type=m.e_points,l=this.m_proxyA.GetVertex(b.indexA[0]),u=this.m_proxyB.GetVertex(b.indexB[0]),s=l,b=c.R,e=c.position.x+(b.col1.x*s.x+b.col2.x*s.y),d=c.position.y+(b.col1.y*s.x+b.col2.y*s.y),s=u,b=p.R,z=p.position.x+(b.col1.x*s.x+b.col2.x*s.y),r=p.position.y+(b.col1.y*s.x+b.col2.y*s.y),this.m_axis.x=z-e,this.m_axis.y=r-d,this.m_axis.Normalize()):(b.indexB[0]==b.indexB[1]?
(this.m_type=m.e_faceA,e=this.m_proxyA.GetVertex(b.indexA[0]),d=this.m_proxyA.GetVertex(b.indexA[1]),u=this.m_proxyB.GetVertex(b.indexB[0]),this.m_localPoint.x=0.5*(e.x+d.x),this.m_localPoint.y=0.5*(e.y+d.y),this.m_axis=f.CrossVF(f.SubtractVV(d,e),1),this.m_axis.Normalize(),s=this.m_axis,b=c.R,n=b.col1.x*s.x+b.col2.x*s.y,H=b.col1.y*s.x+b.col2.y*s.y,s=this.m_localPoint,b=c.R,e=c.position.x+(b.col1.x*s.x+b.col2.x*s.y),d=c.position.y+(b.col1.y*s.x+b.col2.y*s.y),s=u,b=p.R,z=p.position.x+(b.col1.x*s.x+
b.col2.x*s.y),r=p.position.y+(b.col1.y*s.x+b.col2.y*s.y),n=(z-e)*n+(r-d)*H):b.indexA[0]==b.indexA[0]?(this.m_type=m.e_faceB,z=this.m_proxyB.GetVertex(b.indexB[0]),r=this.m_proxyB.GetVertex(b.indexB[1]),l=this.m_proxyA.GetVertex(b.indexA[0]),this.m_localPoint.x=0.5*(z.x+r.x),this.m_localPoint.y=0.5*(z.y+r.y),this.m_axis=f.CrossVF(f.SubtractVV(r,z),1),this.m_axis.Normalize(),s=this.m_axis,b=p.R,n=b.col1.x*s.x+b.col2.x*s.y,H=b.col1.y*s.x+b.col2.y*s.y,s=this.m_localPoint,b=p.R,z=p.position.x+(b.col1.x*
s.x+b.col2.x*s.y),r=p.position.y+(b.col1.y*s.x+b.col2.y*s.y),s=l,b=c.R,e=c.position.x+(b.col1.x*s.x+b.col2.x*s.y),d=c.position.y+(b.col1.y*s.x+b.col2.y*s.y),n=(e-z)*n+(d-r)*H):(e=this.m_proxyA.GetVertex(b.indexA[0]),d=this.m_proxyA.GetVertex(b.indexA[1]),z=this.m_proxyB.GetVertex(b.indexB[0]),r=this.m_proxyB.GetVertex(b.indexB[1]),f.MulX(c,l),l=f.MulMV(c.R,f.SubtractVV(d,e)),f.MulX(p,u),n=f.MulMV(p.R,f.SubtractVV(r,z)),p=l.x*l.x+l.y*l.y,u=n.x*n.x+n.y*n.y,b=f.SubtractVV(n,l),c=l.x*b.x+l.y*b.y,b=n.x*
b.x+n.y*b.y,l=l.x*n.x+l.y*n.y,H=p*u-l*l,n=0,0!=H&&(n=f.Clamp((l*b-c*u)/H,0,1)),0>(l*n+b)/u&&(n=f.Clamp((l-c)/p,0,1)),l=new v,l.x=e.x+n*(d.x-e.x),l.y=e.y+n*(d.y-e.y),u=new v,u.x=z.x+n*(r.x-z.x),u.y=z.y+n*(r.y-z.y),0==n||1==n?(this.m_type=m.e_faceB,this.m_axis=f.CrossVF(f.SubtractVV(r,z),1),this.m_axis.Normalize(),this.m_localPoint=u):(this.m_type=m.e_faceA,this.m_axis=f.CrossVF(f.SubtractVV(d,e),1),this.m_localPoint=l)),0>n&&this.m_axis.NegativeSelf())
};
m.prototype.Evaluate=function(b,e){
var c,d,p=
0;
switch(this.m_type){
case m.e_points:return c=f.MulTMV(b.R,this.m_axis),d=f.MulTMV(e.R,this.m_axis.GetNegative()),c=this.m_proxyA.GetSupportVertex(c),d=this.m_proxyB.GetSupportVertex(d),c=f.MulX(b,c),d=f.MulX(e,d),(d.x-c.x)*this.m_axis.x+(d.y-c.y)*this.m_axis.y;
case m.e_faceA:return p=f.MulMV(b.R,this.m_axis),c=f.MulX(b,this.m_localPoint),d=f.MulTMV(e.R,p.GetNegative()),d=this.m_proxyB.GetSupportVertex(d),d=f.MulX(e,d),(d.x-c.x)*p.x+(d.y-c.y)*p.y;
case m.e_faceB:return p=f.MulMV(e.R,this.m_axis),
d=f.MulX(e,this.m_localPoint),c=f.MulTMV(b.R,p.GetNegative()),c=this.m_proxyA.GetSupportVertex(c),c=f.MulX(b,c),(c.x-d.x)*p.x+(c.y-d.y)*p.y;
default:return g.b2Assert(!1),0
}
};
Box2D.postDefs.push(function(){
Box2D.Collision.b2SeparationFunction.e_points=1;
Box2D.Collision.b2SeparationFunction.e_faceA=2;
Box2D.Collision.b2SeparationFunction.e_faceB=4
});
u.b2Simplex=function(){
this.m_v1=new z;
this.m_v2=new z;
this.m_v3=new z;
this.m_vertices=new Vector(3)
};
u.prototype.b2Simplex=function(){
this.m_vertices[0]=
this.m_v1;
this.m_vertices[1]=this.m_v2;
this.m_vertices[2]=this.m_v3
};
u.prototype.ReadCache=function(b,e,c,d,p){
g.b2Assert(0<=b.count&&3>=b.count);
var m,l;
this.m_count=b.count;
for(var s=this.m_vertices,u=0;
u<this.m_count;
u++){
var z=s[u];
z.indexA=b.indexA[u];
z.indexB=b.indexB[u];
m=e.GetVertex(z.indexA);
l=d.GetVertex(z.indexB);
z.wA=f.MulX(c,m);
z.wB=f.MulX(p,l);
z.w=f.SubtractVV(z.wB,z.wA);
z.a=0
}if(1<this.m_count&&(b=b.metric,m=this.GetMetric(),m<0.5*b||2*b<m||m<Number.MIN_VALUE))this.m_count=0;
0==this.m_count&&
(z=s[0],z.indexA=0,z.indexB=0,m=e.GetVertex(0),l=d.GetVertex(0),z.wA=f.MulX(c,m),z.wB=f.MulX(p,l),z.w=f.SubtractVV(z.wB,z.wA),this.m_count=1)
};
u.prototype.WriteCache=function(b){
b.metric=this.GetMetric();
b.count=Box2D.parseUInt(this.m_count);
for(var e=this.m_vertices,c=0;
c<this.m_count;
c++)b.indexA[c]=Box2D.parseUInt(e[c].indexA),b.indexB[c]=Box2D.parseUInt(e[c].indexB)
};
u.prototype.GetSearchDirection=function(){
switch(this.m_count){
case 1:return this.m_v1.w.GetNegative();
case 2:var b=f.SubtractVV(this.m_v2.w,
this.m_v1.w);
return 0<f.CrossVV(b,this.m_v1.w.GetNegative())?f.CrossFV(1,b):f.CrossVF(b,1);
default:return g.b2Assert(!1),new v
}
};
u.prototype.GetClosestPoint=function(){
switch(this.m_count){
case 0:return g.b2Assert(!1),new v;
case 1:return this.m_v1.w;
case 2:return new v(this.m_v1.a*this.m_v1.w.x+this.m_v2.a*this.m_v2.w.x,this.m_v1.a*this.m_v1.w.y+this.m_v2.a*this.m_v2.w.y);
default:return g.b2Assert(!1),new v
}
};
u.prototype.GetWitnessPoints=function(b,e){
switch(this.m_count){
case 0:g.b2Assert(!1);
break;

case 1:b.SetV(this.m_v1.wA);
e.SetV(this.m_v1.wB);
break;
case 2:b.x=this.m_v1.a*this.m_v1.wA.x+this.m_v2.a*this.m_v2.wA.x;
b.y=this.m_v1.a*this.m_v1.wA.y+this.m_v2.a*this.m_v2.wA.y;
e.x=this.m_v1.a*this.m_v1.wB.x+this.m_v2.a*this.m_v2.wB.x;
e.y=this.m_v1.a*this.m_v1.wB.y+this.m_v2.a*this.m_v2.wB.y;
break;
case 3:e.x=b.x=this.m_v1.a*this.m_v1.wA.x+this.m_v2.a*this.m_v2.wA.x+this.m_v3.a*this.m_v3.wA.x;
e.y=b.y=this.m_v1.a*this.m_v1.wA.y+this.m_v2.a*this.m_v2.wA.y+this.m_v3.a*this.m_v3.wA.y;
break;
default:g.b2Assert(!1)
}
};

u.prototype.GetMetric=function(){
switch(this.m_count){
case 0:return g.b2Assert(!1),0;
case 1:return 0;
case 2:return f.SubtractVV(this.m_v1.w,this.m_v2.w).Length();
case 3:return f.CrossVV(f.SubtractVV(this.m_v2.w,this.m_v1.w),f.SubtractVV(this.m_v3.w,this.m_v1.w));
default:return g.b2Assert(!1),0
}
};
u.prototype.Solve2=function(){
var b=this.m_v1.w,e=this.m_v2.w,c=f.SubtractVV(e,b),b=-(b.x*c.x+b.y*c.y);
0>=b?this.m_count=this.m_v1.a=1:(e=e.x*c.x+e.y*c.y,0>=e?(this.m_count=this.m_v2.a=1,this.m_v1.Set(this.m_v2)):
(c=1/(e+b),this.m_v1.a=e*c,this.m_v2.a=b*c,this.m_count=2))
};
u.prototype.Solve3=function(){
var b=this.m_v1.w,e=this.m_v2.w,c=this.m_v3.w,d=f.SubtractVV(e,b),p=f.Dot(b,d),m=f.Dot(e,d),p=-p,l=f.SubtractVV(c,b),g=f.Dot(b,l),s=f.Dot(c,l),g=-g,u=f.SubtractVV(c,e),z=f.Dot(e,u),u=f.Dot(c,u),z=-z,l=f.CrossVV(d,l),d=l*f.CrossVV(e,c),c=l*f.CrossVV(c,b),b=l*f.CrossVV(b,e);
0>=p&&0>=g?this.m_count=this.m_v1.a=1:0<m&&0<p&&0>=b?(s=1/(m+p),this.m_v1.a=m*s,this.m_v2.a=p*s,this.m_count=2):0<s&&0<g&&0>=c?(m=1/(s+g),
this.m_v1.a=s*m,this.m_v3.a=g*m,this.m_count=2,this.m_v2.Set(this.m_v3)):0>=m&&0>=z?(this.m_count=this.m_v2.a=1,this.m_v1.Set(this.m_v2)):0>=s&&0>=u?(this.m_count=this.m_v3.a=1,this.m_v1.Set(this.m_v3)):0<u&&0<z&&0>=d?(m=1/(u+z),this.m_v2.a=u*m,this.m_v3.a=z*m,this.m_count=2,this.m_v1.Set(this.m_v3)):(m=1/(d+c+b),this.m_v1.a=d*m,this.m_v2.a=c*m,this.m_v3.a=b*m,this.m_count=3)
};
H.b2SimplexCache=function(){
this.indexA=new Vector_a2j_Number(3);
this.indexB=new Vector_a2j_Number(3)
};
z.b2SimplexVertex=
function(){

};
z.prototype.Set=function(b){
this.wA.SetV(b.wA);
this.wB.SetV(b.wB);
this.w.SetV(b.w);
this.a=b.a;
this.indexA=b.indexA;
this.indexB=b.indexB
};
L.b2TimeOfImpact=function(){

};
L.TimeOfImpact=function(b){
++L.b2_toiCalls;
var e=b.proxyA,c=b.proxyB,d=b.sweepA,p=b.sweepB;
g.b2Assert(d.t0==p.t0);
g.b2Assert(1-d.t0>Number.MIN_VALUE);
var m=e.m_radius+c.m_radius;
b=b.tolerance;
var l=0,s=0,u=0;
L.s_cache.count=0;
for(L.s_distanceInput.useRadii=!1;
){
d.GetTransform(L.s_xfA,l);
p.GetTransform(L.s_xfB,l);
L.s_distanceInput.proxyA=
e;
L.s_distanceInput.proxyB=c;
L.s_distanceInput.transformA=L.s_xfA;
L.s_distanceInput.transformB=L.s_xfB;
O.Distance(L.s_distanceOutput,L.s_cache,L.s_distanceInput);
if(0>=L.s_distanceOutput.distance){
l=1;
break
}L.s_fcn.Initialize(L.s_cache,e,L.s_xfA,c,L.s_xfB);
var z=L.s_fcn.Evaluate(L.s_xfA,L.s_xfB);
if(0>=z){
l=1;
break
}0==s&&(u=z>m?f.Max(m-b,0.75*m):f.Max(z-b,0.02*m));
if(z-u<0.5*b){
if(0==s){
l=1;
break
}break
}var r=l,v=l,n=1;
d.GetTransform(L.s_xfA,n);
p.GetTransform(L.s_xfB,n);
var H=L.s_fcn.Evaluate(L.s_xfA,
L.s_xfB);
if(H>=u){
l=1;
break
}for(var G=0;
){
var W=0,W=G&1?v+(u-z)*(n-v)/(H-z):0.5*(v+n);
d.GetTransform(L.s_xfA,W);
p.GetTransform(L.s_xfB,W);
var x=L.s_fcn.Evaluate(L.s_xfA,L.s_xfB);
if(f.Abs(x-u)<0.025*b){
r=W;
break
}x>u?(v=W,z=x):(n=W,H=x);
++G;
++L.b2_toiRootIters;
if(50==G)break
}L.b2_toiMaxRootIters=f.Max(L.b2_toiMaxRootIters,G);
if(r<(1+100*Number.MIN_VALUE)*l)break;
l=r;
s++;
++L.b2_toiIters;
if(1E3==s)break
}L.b2_toiMaxIters=f.Max(L.b2_toiMaxIters,s);
return l
};
Box2D.postDefs.push(function(){
Box2D.Collision.b2TimeOfImpact.b2_toiCalls=
0;
Box2D.Collision.b2TimeOfImpact.b2_toiIters=0;
Box2D.Collision.b2TimeOfImpact.b2_toiMaxIters=0;
Box2D.Collision.b2TimeOfImpact.b2_toiRootIters=0;
Box2D.Collision.b2TimeOfImpact.b2_toiMaxRootIters=0;
Box2D.Collision.b2TimeOfImpact.s_cache=new H;
Box2D.Collision.b2TimeOfImpact.s_distanceInput=new N;
Box2D.Collision.b2TimeOfImpact.s_xfA=new t;
Box2D.Collision.b2TimeOfImpact.s_xfB=new t;
Box2D.Collision.b2TimeOfImpact.s_fcn=new m;
Box2D.Collision.b2TimeOfImpact.s_distanceOutput=new r
});
G.b2TOIInput=function(){
this.proxyA=
new J;
this.proxyB=new J;
this.sweepA=new n;
this.sweepB=new n
};
W.b2WorldManifold=function(){
this.m_normal=new v
};
W.prototype.b2WorldManifold=function(){
this.m_points=new Vector(g.b2_maxManifoldPoints);
for(var b=0;
b<g.b2_maxManifoldPoints;
b++)this.m_points[b]=new v
};
W.prototype.Initialize=function(b,e,c,d,p){
void 0===c&&(c=0);
void 0===p&&(p=0);
if(0!=b.m_pointCount){
var m=0,l,f,g=0,s=0,u=0,z=0,r=0;
switch(b.m_type){
case K.e_circles:f=e.R;
l=b.m_localPoint;
m=e.position.x+f.col1.x*l.x+f.col2.x*l.y;
e=e.position.y+
f.col1.y*l.x+f.col2.y*l.y;
f=d.R;
l=b.m_points[0].m_localPoint;
b=d.position.x+f.col1.x*l.x+f.col2.x*l.y;
d=d.position.y+f.col1.y*l.x+f.col2.y*l.y;
l=b-m;
f=d-e;
g=l*l+f*f;
g>Number.MIN_VALUE*Number.MIN_VALUE?(g=Math.sqrt(g),this.m_normal.x=l/g,this.m_normal.y=f/g):(this.m_normal.x=1,this.m_normal.y=0);
l=e+c*this.m_normal.y;
d-=p*this.m_normal.y;
this.m_points[0].x=0.5*(m+c*this.m_normal.x+(b-p*this.m_normal.x));
this.m_points[0].y=0.5*(l+d);
break;
case K.e_faceA:f=e.R;
l=b.m_localPlaneNormal;
g=f.col1.x*l.x+f.col2.x*
l.y;
s=f.col1.y*l.x+f.col2.y*l.y;
f=e.R;
l=b.m_localPoint;
u=e.position.x+f.col1.x*l.x+f.col2.x*l.y;
z=e.position.y+f.col1.y*l.x+f.col2.y*l.y;
this.m_normal.x=g;
this.m_normal.y=s;
for(m=0;
m<b.m_pointCount;
m++)f=d.R,l=b.m_points[m].m_localPoint,r=d.position.x+f.col1.x*l.x+f.col2.x*l.y,l=d.position.y+f.col1.y*l.x+f.col2.y*l.y,this.m_points[m].x=r+0.5*(c-(r-u)*g-(l-z)*s-p)*g,this.m_points[m].y=l+0.5*(c-(r-u)*g-(l-z)*s-p)*s;
break;
case K.e_faceB:f=d.R;
l=b.m_localPlaneNormal;
g=f.col1.x*l.x+f.col2.x*l.y;
s=f.col1.y*
l.x+f.col2.y*l.y;
f=d.R;
l=b.m_localPoint;
u=d.position.x+f.col1.x*l.x+f.col2.x*l.y;
z=d.position.y+f.col1.y*l.x+f.col2.y*l.y;
this.m_normal.x=-g;
this.m_normal.y=-s;
for(m=0;
m<b.m_pointCount;
m++)f=e.R,l=b.m_points[m].m_localPoint,r=e.position.x+f.col1.x*l.x+f.col2.x*l.y,l=e.position.y+f.col1.y*l.x+f.col2.y*l.y,this.m_points[m].x=r+0.5*(p-(r-u)*g-(l-z)*s-c)*g,this.m_points[m].y=l+0.5*(p-(r-u)*g-(l-z)*s-c)*s
}
}
};
e.ClipVertex=function(){
this.v=new v;
this.id=new B
};
e.prototype.Set=function(b){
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
var b=Box2D.Common.b2Settings,c=Box2D.Collision.Shapes.b2CircleShape,d=Box2D.Collision.Shapes.b2EdgeChainDef,g=Box2D.Collision.Shapes.b2EdgeShape,f=Box2D.Collision.Shapes.b2MassData,n=Box2D.Collision.Shapes.b2PolygonShape,t=Box2D.Collision.Shapes.b2Shape,v=Box2D.Common.Math.b2Mat22,x=Box2D.Common.Math.b2Math,C=Box2D.Common.Math.b2Transform,I=Box2D.Common.Math.b2Vec2,D=Box2D.Collision.b2Distance,B=Box2D.Collision.b2DistanceInput,A=Box2D.Collision.b2DistanceOutput,O=Box2D.Collision.b2DistanceProxy,
N=Box2D.Collision.b2SimplexCache;
Box2D.inherit(c,Box2D.Collision.Shapes.b2Shape);
c.prototype.__super=Box2D.Collision.Shapes.b2Shape.prototype;
c.b2CircleShape=function(){
Box2D.Collision.Shapes.b2Shape.b2Shape.apply(this,arguments);
this.m_p=new I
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
var d=b.R,f=b.position.x+(d.col1.x*this.m_p.x+
d.col2.x*this.m_p.y),d=b.position.y+(d.col1.y*this.m_p.x+d.col2.y*this.m_p.y),f=c.x-f,d=c.y-d;
return f*f+d*d<=this.m_radius*this.m_radius
};
c.prototype.RayCast=function(b,c,d){
var f=d.R,g=c.p1.x-(d.position.x+(f.col1.x*this.m_p.x+f.col2.x*this.m_p.y));
d=c.p1.y-(d.position.y+(f.col1.y*this.m_p.x+f.col2.y*this.m_p.y));
var f=c.p2.x-c.p1.x,v=c.p2.y-c.p1.y,n=g*f+d*v,x=f*f+v*v,t=n*n-x*(g*g+d*d-this.m_radius*this.m_radius);
if(0>t||x<Number.MIN_VALUE)return!1;
n=-(n+Math.sqrt(t));
return 0<=n&&n<=c.maxFraction*
x?(n/=x,b.fraction=n,b.normal.x=g+n*f,b.normal.y=d+n*v,b.normal.Normalize(),!0):!1
};
c.prototype.ComputeAABB=function(b,c){
var d=c.R,f=c.position.x+(d.col1.x*this.m_p.x+d.col2.x*this.m_p.y),d=c.position.y+(d.col1.y*this.m_p.x+d.col2.y*this.m_p.y);
b.lowerBound.Set(f-this.m_radius,d-this.m_radius);
b.upperBound.Set(f+this.m_radius,d+this.m_radius)
};
c.prototype.ComputeMass=function(c,d){
void 0===d&&(d=0);
c.mass=d*b.b2_pi*this.m_radius*this.m_radius;
c.center.SetV(this.m_p);
c.I=c.mass*(0.5*this.m_radius*
this.m_radius+(this.m_p.x*this.m_p.x+this.m_p.y*this.m_p.y))
};
c.prototype.ComputeSubmergedArea=function(b,c,d,f){
void 0===c&&(c=0);
d=x.MulX(d,this.m_p);
var g=-(x.Dot(b,d)-c);
if(g<-this.m_radius+Number.MIN_VALUE)return 0;
if(g>this.m_radius)return f.SetV(d),Math.PI*this.m_radius*this.m_radius;
c=this.m_radius*this.m_radius;
var v=g*g,g=c*(Math.asin(g/this.m_radius)+Math.PI/2)+g*Math.sqrt(c-v);
c=-2/3*Math.pow(c-v,1.5)/g;
f.x=d.x+b.x*c;
f.y=d.y+b.y*c;
return g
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
this.m_type=t.e_circleShape;
this.m_radius=b
};
d.b2EdgeChainDef=function(){

};
d.prototype.b2EdgeChainDef=function(){
this.vertexCount=0;
this.isALoop=!0;
this.vertices=[]
};
Box2D.inherit(g,Box2D.Collision.Shapes.b2Shape);
g.prototype.__super=
Box2D.Collision.Shapes.b2Shape.prototype;
g.b2EdgeShape=function(){
Box2D.Collision.Shapes.b2Shape.b2Shape.apply(this,arguments);
this.s_supportVec=new I;
this.m_v1=new I;
this.m_v2=new I;
this.m_coreV1=new I;
this.m_coreV2=new I;
this.m_normal=new I;
this.m_direction=new I;
this.m_cornerDir1=new I;
this.m_cornerDir2=new I
};
g.prototype.TestPoint=function(){
return!1
};
g.prototype.RayCast=function(b,c,d){
var f,g=c.p2.x-c.p1.x,v=c.p2.y-c.p1.y;
f=d.R;
var n=d.position.x+(f.col1.x*this.m_v1.x+f.col2.x*this.m_v1.y),
x=d.position.y+(f.col1.y*this.m_v1.x+f.col2.y*this.m_v1.y),t=d.position.y+(f.col1.y*this.m_v2.x+f.col2.y*this.m_v2.y)-x;
d=-(d.position.x+(f.col1.x*this.m_v2.x+f.col2.x*this.m_v2.y)-n);
f=100*Number.MIN_VALUE;
var B=-(g*t+v*d);
if(B>f){
var n=c.p1.x-n,A=c.p1.y-x,x=n*t+A*d;
if(0<=x&&x<=c.maxFraction*B&&(c=-g*A+v*n,-f*B<=c&&c<=B*(1+f)))return b.fraction=x/B,c=Math.sqrt(t*t+d*d),b.normal.x=t/c,b.normal.y=d/c,!0
}return!1
};
g.prototype.ComputeAABB=function(b,c){
var d=c.R,f=c.position.x+(d.col1.x*this.m_v1.x+
d.col2.x*this.m_v1.y),g=c.position.y+(d.col1.y*this.m_v1.x+d.col2.y*this.m_v1.y),v=c.position.x+(d.col1.x*this.m_v2.x+d.col2.x*this.m_v2.y),d=c.position.y+(d.col1.y*this.m_v2.x+d.col2.y*this.m_v2.y);
f<v?(b.lowerBound.x=f,b.upperBound.x=v):(b.lowerBound.x=v,b.upperBound.x=f);
g<d?(b.lowerBound.y=g,b.upperBound.y=d):(b.lowerBound.y=d,b.upperBound.y=g)
};
g.prototype.ComputeMass=function(b){
b.mass=0;
b.center.SetV(this.m_v1);
b.I=0
};
g.prototype.ComputeSubmergedArea=function(b,c,d,f){
void 0===c&&(c=0);
var g=
new I(b.x*c,b.y*c),v=x.MulX(d,this.m_v1);
d=x.MulX(d,this.m_v2);
var n=x.Dot(b,v)-c;
b=x.Dot(b,d)-c;
if(0<n){
if(0<b)return 0;
v.x=-b/(n-b)*v.x+n/(n-b)*d.x;
v.y=-b/(n-b)*v.y+n/(n-b)*d.y
}else 0<b&&(d.x=-b/(n-b)*v.x+n/(n-b)*d.x,d.y=-b/(n-b)*v.y+n/(n-b)*d.y);
f.x=(g.x+v.x+d.x)/3;
f.y=(g.y+v.y+d.y)/3;
return 0.5*((v.x-g.x)*(d.y-g.y)-(v.y-g.y)*(d.x-g.x))
};
g.prototype.GetLength=function(){
return this.m_length
};
g.prototype.GetVertex1=function(){
return this.m_v1
};
g.prototype.GetVertex2=function(){
return this.m_v2
};

g.prototype.GetCoreVertex1=function(){
return this.m_coreV1
};
g.prototype.GetCoreVertex2=function(){
return this.m_coreV2
};
g.prototype.GetNormalVector=function(){
return this.m_normal
};
g.prototype.GetDirectionVector=function(){
return this.m_direction
};
g.prototype.GetCorner1Vector=function(){
return this.m_cornerDir1
};
g.prototype.GetCorner2Vector=function(){
return this.m_cornerDir2
};
g.prototype.Corner1IsConvex=function(){
return this.m_cornerConvex1
};
g.prototype.Corner2IsConvex=function(){
return this.m_cornerConvex2
};

g.prototype.GetFirstVertex=function(b){
var c=b.R;
return new I(b.position.x+(c.col1.x*this.m_coreV1.x+c.col2.x*this.m_coreV1.y),b.position.y+(c.col1.y*this.m_coreV1.x+c.col2.y*this.m_coreV1.y))
};
g.prototype.GetNextEdge=function(){
return this.m_nextEdge
};
g.prototype.GetPrevEdge=function(){
return this.m_prevEdge
};
g.prototype.Support=function(b,c,d){
void 0===c&&(c=0);
void 0===d&&(d=0);
var f=b.R,g=b.position.x+(f.col1.x*this.m_coreV1.x+f.col2.x*this.m_coreV1.y),v=b.position.y+(f.col1.y*this.m_coreV1.x+
f.col2.y*this.m_coreV1.y),n=b.position.x+(f.col1.x*this.m_coreV2.x+f.col2.x*this.m_coreV2.y);
b=b.position.y+(f.col1.y*this.m_coreV2.x+f.col2.y*this.m_coreV2.y);
g*c+v*d>n*c+b*d?(this.s_supportVec.x=g,this.s_supportVec.y=v):(this.s_supportVec.x=n,this.s_supportVec.y=b);
return this.s_supportVec
};
g.prototype.b2EdgeShape=function(c,d){
this.__super.b2Shape.call(this);
this.m_type=t.e_edgeShape;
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
g.prototype.SetPrevEdge=
function(b,c,d,f){
this.m_prevEdge=b;
this.m_coreV1=c;
this.m_cornerDir1=d;
this.m_cornerConvex1=f
};
g.prototype.SetNextEdge=function(b,c,d,f){
this.m_nextEdge=b;
this.m_coreV2=c;
this.m_cornerDir2=d;
this.m_cornerConvex2=f
};
f.b2MassData=function(){
this.mass=0;
this.center=new I(0,0);
this.I=0
};
Box2D.inherit(n,Box2D.Collision.Shapes.b2Shape);
n.prototype.__super=Box2D.Collision.Shapes.b2Shape.prototype;
n.b2PolygonShape=function(){
Box2D.Collision.Shapes.b2Shape.b2Shape.apply(this,arguments)
};
n.prototype.Copy=
function(){
var b=new n;
b.Set(this);
return b
};
n.prototype.Set=function(b){
this.__super.Set.call(this,b);
if(Box2D.is(b,n)){
b=b instanceof n?b:null;
this.m_centroid.SetV(b.m_centroid);
this.m_vertexCount=b.m_vertexCount;
this.Reserve(this.m_vertexCount);
for(var c=0;
c<this.m_vertexCount;
c++)this.m_vertices[c].SetV(b.m_vertices[c]),this.m_normals[c].SetV(b.m_normals[c])
}
};
n.prototype.SetAsArray=function(b,c){
void 0===c&&(c=0);
for(var d=new Vector,f=0,g,f=0;
f<b.length;
++f)g=b[f],d.push(g);
this.SetAsVector(d,
c)
};
n.AsArray=function(b,c){
void 0===c&&(c=0);
var d=new n;
d.SetAsArray(b,c);
return d
};
n.prototype.SetAsVector=function(c,d){
void 0===d&&(d=0);
0==d&&(d=c.length);
b.b2Assert(2<=d);
this.m_vertexCount=d;
this.Reserve(d);
for(var f=0,f=0;
f<this.m_vertexCount;
f++)this.m_vertices[f].SetV(c[f]);
for(f=0;
f<this.m_vertexCount;
++f){
var g=parseInt(f),v=parseInt(f+1<this.m_vertexCount?f+1:0),g=x.SubtractVV(this.m_vertices[v],this.m_vertices[g]);
b.b2Assert(g.LengthSquared()>Number.MIN_VALUE);
this.m_normals[f].SetV(x.CrossVF(g,
1));
this.m_normals[f].Normalize()
}this.m_centroid=n.ComputeCentroid(this.m_vertices,this.m_vertexCount)
};
n.AsVector=function(b,c){
void 0===c&&(c=0);
var d=new n;
d.SetAsVector(b,c);
return d
};
n.prototype.SetAsBox=function(b,c){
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
n.AsBox=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
var d=new n;
d.SetAsBox(b,c);
return d
};
n.prototype.SetAsOrientedBox=function(b,c,d,f){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===d&&(d=null);
void 0===f&&(f=0);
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
b=new C;
b.position=d;
b.R.Set(f);
for(d=0;
d<this.m_vertexCount;
++d)this.m_vertices[d]=x.MulX(b,this.m_vertices[d]),this.m_normals[d]=x.MulMV(b.R,this.m_normals[d])
};
n.AsOrientedBox=function(b,c,d,f){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===d&&(d=null);
void 0===f&&(f=0);
var g=new n;
g.SetAsOrientedBox(b,c,d,f);
return g
};
n.prototype.SetAsEdge=function(b,c){
this.m_vertexCount=2;
this.Reserve(2);
this.m_vertices[0].SetV(b);
this.m_vertices[1].SetV(c);
this.m_centroid.x=0.5*(b.x+c.x);

this.m_centroid.y=0.5*(b.y+c.y);
this.m_normals[0]=x.CrossVF(x.SubtractVV(c,b),1);
this.m_normals[0].Normalize();
this.m_normals[1].x=-this.m_normals[0].x;
this.m_normals[1].y=-this.m_normals[0].y
};
n.AsEdge=function(b,c){
var d=new n;
d.SetAsEdge(b,c);
return d
};
n.prototype.TestPoint=function(b,c){
var d;
d=b.R;
for(var f=c.x-b.position.x,g=c.y-b.position.y,v=f*d.col1.x+g*d.col1.y,n=f*d.col2.x+g*d.col2.y,x=0;
x<this.m_vertexCount;
++x)if(d=this.m_vertices[x],f=v-d.x,g=n-d.y,d=this.m_normals[x],0<d.x*f+d.y*g)return!1;

return!0
};
n.prototype.RayCast=function(b,c,d){
var f=0,g=c.maxFraction,v=0,n=0,x,t,v=c.p1.x-d.position.x,n=c.p1.y-d.position.y;
x=d.R;
var B=v*x.col1.x+n*x.col1.y,A=v*x.col2.x+n*x.col2.y,v=c.p2.x-d.position.x,n=c.p2.y-d.position.y;
x=d.R;
c=v*x.col1.x+n*x.col1.y-B;
x=v*x.col2.x+n*x.col2.y-A;
for(var C=-1,m=0;
m<this.m_vertexCount;
++m){
t=this.m_vertices[m];
v=t.x-B;
n=t.y-A;
t=this.m_normals[m];
v=t.x*v+t.y*n;
n=t.x*c+t.y*x;
if(0==n){
if(0>v)return!1
}else 0>n&&v<f*n?(f=v/n,C=m):0<n&&v<g*n&&(g=v/n);
if(g<f-Number.MIN_VALUE)return!1
}return 0<=
C?(b.fraction=f,x=d.R,t=this.m_normals[C],b.normal.x=x.col1.x*t.x+x.col2.x*t.y,b.normal.y=x.col1.y*t.x+x.col2.y*t.y,!0):!1
};
n.prototype.ComputeAABB=function(b,c){
for(var d=c.R,f=this.m_vertices[0],g=c.position.x+(d.col1.x*f.x+d.col2.x*f.y),v=c.position.y+(d.col1.y*f.x+d.col2.y*f.y),n=g,x=v,t=1;
t<this.m_vertexCount;
++t)var f=this.m_vertices[t],B=c.position.x+(d.col1.x*f.x+d.col2.x*f.y),f=c.position.y+(d.col1.y*f.x+d.col2.y*f.y),g=g<B?g:B,v=v<f?v:f,n=n>B?n:B,x=x>f?x:f;
b.lowerBound.x=g-this.m_radius;

b.lowerBound.y=v-this.m_radius;
b.upperBound.x=n+this.m_radius;
b.upperBound.y=x+this.m_radius
};
n.prototype.ComputeMass=function(b,c){
void 0===c&&(c=0);
if(2==this.m_vertexCount)b.center.x=0.5*(this.m_vertices[0].x+this.m_vertices[1].x),b.center.y=0.5*(this.m_vertices[0].y+this.m_vertices[1].y),b.mass=0,b.I=0;
else{
for(var d=0,f=0,g=0,v=0,n=1/3,x=0;
x<this.m_vertexCount;
++x)var t=this.m_vertices[x],B=x+1<this.m_vertexCount?this.m_vertices[parseInt(x+1)]:this.m_vertices[0],A=t.x-0,C=t.y-0,m=B.x-0,u=B.y-
0,H=A*u-C*m,z=0.5*H,g=g+z,d=d+z*n*(0+t.x+B.x),f=f+z*n*(0+t.y+B.y),t=A,v=v+H*(n*(0.25*(t*t+m*t+m*m)+(0*t+0*m))+0+(n*(0.25*(C*C+u*C+u*u)+(0*C+0*u))+0));
b.mass=c*g;
b.center.Set(d*(1/g),f*(1/g));
b.I=c*v
}
};
n.prototype.ComputeSubmergedArea=function(b,c,d,g){
void 0===c&&(c=0);
var v=x.MulTMV(d.R,b),n=c-x.Dot(b,d.position),t=new Vector_a2j_Number,B=0,A=-1;
c=-1;
var C=!1;
for(b=b=0;
b<this.m_vertexCount;
++b){
t[b]=x.Dot(v,this.m_vertices[b])-n;
var D=t[b]<-Number.MIN_VALUE;
0<b&&(D?C||(A=b-1,B++):C&&(c=b-1,B++));

C=D
}switch(B){
case 0:return C?(b=new f,this.ComputeMass(b,1),g.SetV(x.MulX(d,b.center)),b.mass):0;
case 1:-1==A?A=this.m_vertexCount-1:c=this.m_vertexCount-1
}b=parseInt((A+1)%this.m_vertexCount);
v=parseInt((c+1)%this.m_vertexCount);
n=(0-t[A])/(t[b]-t[A]);
t=(0-t[c])/(t[v]-t[c]);
A=new I(this.m_vertices[A].x*(1-n)+this.m_vertices[b].x*n,this.m_vertices[A].y*(1-n)+this.m_vertices[b].y*n);
c=new I(this.m_vertices[c].x*(1-t)+this.m_vertices[v].x*t,this.m_vertices[c].y*(1-t)+this.m_vertices[v].y*t);
t=0;
n=
new I;
for(B=this.m_vertices[b];
b!=v;
)b=(b+1)%this.m_vertexCount,C=b==v?c:this.m_vertices[b],D=0.5*((B.x-A.x)*(C.y-A.y)-(B.y-A.y)*(C.x-A.x)),t+=D,n.x+=D*(A.x+B.x+C.x)/3,n.y+=D*(A.y+B.y+C.y)/3,B=C;
n.Multiply(1/t);
g.SetV(x.MulX(d,n));
return t
};
n.prototype.GetVertexCount=function(){
return this.m_vertexCount
};
n.prototype.GetVertices=function(){
return this.m_vertices
};
n.prototype.GetNormals=function(){
return this.m_normals
};
n.prototype.GetSupport=function(b){
for(var c=0,d=this.m_vertices[0].x*b.x+this.m_vertices[0].y*
b.y,f=1;
f<this.m_vertexCount;
++f){
var g=this.m_vertices[f].x*b.x+this.m_vertices[f].y*b.y;
g>d&&(c=f,d=g)
}return c
};
n.prototype.GetSupportVertex=function(b){
for(var c=0,d=this.m_vertices[0].x*b.x+this.m_vertices[0].y*b.y,f=1;
f<this.m_vertexCount;
++f){
var g=this.m_vertices[f].x*b.x+this.m_vertices[f].y*b.y;
g>d&&(c=f,d=g)
}return this.m_vertices[c]
};
n.prototype.Validate=function(){
return!1
};
n.prototype.b2PolygonShape=function(){
this.__super.b2Shape.call(this);
this.m_type=t.e_polygonShape;
this.m_centroid=
new I;
this.m_vertices=new Vector;
this.m_normals=new Vector
};
n.prototype.Reserve=function(b){
void 0===b&&(b=0);
for(var c=parseInt(this.m_vertices.length);
c<b;
c++)this.m_vertices[c]=new I,this.m_normals[c]=new I
};
n.ComputeCentroid=function(b,c){
void 0===c&&(c=0);
for(var d=new I,f=0,g=1/3,v=0;
v<c;
++v){
var n=b[v],x=v+1<c?b[parseInt(v+1)]:b[0],t=0.5*((n.x-0)*(x.y-0)-(n.y-0)*(x.x-0)),f=f+t;
d.x+=t*g*(0+n.x+x.x);
d.y+=t*g*(0+n.y+x.y)
}d.x*=1/f;
d.y*=1/f;
return d
};
n.ComputeOBB=function(b,c,d){
void 0===d&&(d=
0);
for(var f=0,g=new Vector(d+1),f=0;
f<d;
++f)g[f]=c[f];
g[d]=g[0];
c=Number.MAX_VALUE;
for(f=1;
f<=d;
++f){
for(var v=g[parseInt(f-1)],n=g[f].x-v.x,x=g[f].y-v.y,t=Math.sqrt(n*n+x*x),n=n/t,x=x/t,B=-x,A=n,C=t=Number.MAX_VALUE,m=-Number.MAX_VALUE,u=-Number.MAX_VALUE,H=0;
H<d;
++H){
var z=g[H].x-v.x,L=g[H].y-v.y,G=n*z+x*L,z=B*z+A*L;
G<t&&(t=G);
z<C&&(C=z);
G>m&&(m=G);
z>u&&(u=z)
}H=(m-t)*(u-C);
H<0.95*c&&(c=H,b.R.col1.x=n,b.R.col1.y=x,b.R.col2.x=B,b.R.col2.y=A,n=0.5*(t+m),x=0.5*(C+u),B=b.R,b.center.x=v.x+(B.col1.x*
n+B.col2.x*x),b.center.y=v.y+(B.col1.y*n+B.col2.y*x),b.extents.x=0.5*(m-t),b.extents.y=0.5*(u-C))
}
};
Box2D.postDefs.push(function(){
Box2D.Collision.Shapes.b2PolygonShape.s_mat=new v
});
t.b2Shape=function(){

};
t.prototype.Copy=function(){
return null
};
t.prototype.Set=function(b){
this.m_radius=b.m_radius
};
t.prototype.GetType=function(){
return this.m_type
};
t.prototype.TestPoint=function(){
return!1
};
t.prototype.RayCast=function(){
return!1
};
t.prototype.ComputeAABB=function(){

};
t.prototype.ComputeMass=function(){

};

t.prototype.ComputeSubmergedArea=function(){
return 0
};
t.TestOverlap=function(b,c,d,f){
var g=new B;
g.proxyA=new O;
g.proxyA.Set(b);
g.proxyB=new O;
g.proxyB.Set(d);
g.transformA=c;
g.transformB=f;
g.useRadii=!0;
b=new N;
b.count=0;
c=new A;
D.Distance(c,b,g);
return c.distance<10*Number.MIN_VALUE
};
t.prototype.b2Shape=function(){
this.m_type=t.e_unknownShape;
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
b.prototype.b2Color=function(b,c,n){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===n&&(n=0);
this._r=Box2D.parseUInt(255*d.Clamp(b,0,1));
this._g=Box2D.parseUInt(255*d.Clamp(c,0,1));
this._b=Box2D.parseUInt(255*d.Clamp(n,0,1))
};
b.prototype.Set=function(b,c,n){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===n&&(n=0);
this._r=Box2D.parseUInt(255*d.Clamp(b,0,1));
this._g=
Box2D.parseUInt(255*d.Clamp(c,0,1));
this._b=Box2D.parseUInt(255*d.Clamp(n,0,1))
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
Box2D.Common.b2Settings.b2_linearSlop=0.0050;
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
var b=Box2D.Common.Math.b2Mat22,c=Box2D.Common.Math.b2Mat33,d=Box2D.Common.Math.b2Math,g=Box2D.Common.Math.b2Sweep,f=Box2D.Common.Math.b2Transform,n=Box2D.Common.Math.b2Vec2,t=Box2D.Common.Math.b2Vec3;
b.b2Mat22=function(){
this.col1=new n;
this.col2=new n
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
var f=new b;
f.SetVV(c,d);
return f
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
var c=this.col1.x,d=this.col2.x,f=this.col1.y,g=this.col2.y,n=c*g-d*f;
0!=n&&(n=1/n);
b.col1.x=n*g;
b.col2.x=-n*d;
b.col1.y=-n*f;
b.col2.y=n*c;
return b
};
b.prototype.Solve=function(b,c,d){
void 0===c&&(c=0);
void 0===d&&(d=0);
var f=this.col1.x,g=this.col2.x,n=this.col1.y,t=this.col2.y,O=f*t-g*n;
0!=O&&(O=1/O);

b.x=O*(t*c-g*d);
b.y=O*(f*d-n*c);
return b
};
b.prototype.Abs=function(){
this.col1.Abs();
this.col2.Abs()
};
c.b2Mat33=function(){
this.col1=new t;
this.col2=new t;
this.col3=new t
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
var f=this.col1.x,g=this.col2.x,n=this.col1.y,t=this.col2.y,O=f*t-g*n;
0!=O&&(O=1/O);
b.x=O*(t*c-g*d);
b.y=O*(f*d-n*c);
return b
};
c.prototype.Solve33=function(b,c,d,f){
void 0===c&&(c=0);
void 0===d&&(d=0);
void 0===f&&(f=0);
var g=this.col1.x,
n=this.col1.y,t=this.col1.z,O=this.col2.x,N=this.col2.y,r=this.col2.z,J=this.col3.x,M=this.col3.y,P=this.col3.z,S=g*(N*P-r*M)+n*(r*J-O*P)+t*(O*M-N*J);
0!=S&&(S=1/S);
b.x=S*(c*(N*P-r*M)+d*(r*J-O*P)+f*(O*M-N*J));
b.y=S*(g*(d*P-f*M)+n*(f*J-c*P)+t*(c*M-d*J));
b.z=S*(g*(N*f-r*d)+n*(r*c-O*f)+t*(O*d-N*c));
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
return new n(c*b.y,-c*b.x)
};
d.CrossFV=function(b,c){
void 0===b&&(b=0);
return new n(-b*c.y,b*c.x)
};
d.MulMV=function(b,c){
return new n(b.col1.x*c.x+b.col2.x*c.y,b.col1.y*c.x+b.col2.y*c.y)
};
d.MulTMV=function(b,c){
return new n(d.Dot(c,b.col1),d.Dot(c,b.col2))
};
d.MulX=function(b,c){
var f=d.MulMV(b.R,c);
f.x+=b.position.x;
f.y+=b.position.y;
return f
};
d.MulXT=function(b,c){
var f=d.SubtractVV(c,b.position),g=f.x*b.R.col1.x+f.y*b.R.col1.y;
f.y=f.x*b.R.col2.x+f.y*b.R.col2.y;
f.x=g;
return f
};

d.AddVV=function(b,c){
return new n(b.x+c.x,b.y+c.y)
};
d.SubtractVV=function(b,c){
return new n(b.x-c.x,b.y-c.y)
};
d.Distance=function(b,c){
var d=b.x-c.x,f=b.y-c.y;
return Math.sqrt(d*d+f*f)
};
d.DistanceSquared=function(b,c){
var d=b.x-c.x,f=b.y-c.y;
return d*d+f*f
};
d.MulFV=function(b,c){
void 0===b&&(b=0);
return new n(b*c.x,b*c.y)
};
d.AddMM=function(c,f){
return b.FromVV(d.AddVV(c.col1,f.col1),d.AddVV(c.col2,f.col2))
};
d.MulMM=function(c,f){
return b.FromVV(d.MulMV(c,f.col1),d.MulMV(c,f.col2))
};
d.MulTMM=function(c,
f){
var g=new n(d.Dot(c.col1,f.col1),d.Dot(c.col2,f.col1)),t=new n(d.Dot(c.col1,f.col2),d.Dot(c.col2,f.col2));
return b.FromVV(g,t)
};
d.Abs=function(b){
void 0===b&&(b=0);
return 0<b?b:-b
};
d.AbsV=function(b){
return new n(d.Abs(b.x),d.Abs(b.y))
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
return new n(d.Min(b.x,c.x),d.Min(b.y,c.y))
};
d.Max=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);

return b>c?b:c
};
d.MaxV=function(b,c){
return new n(d.Max(b.x,c.x),d.Max(b.y,c.y))
};
d.Clamp=function(b,c,d){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===d&&(d=0);
return b<c?c:b>d?d:b
};
d.ClampV=function(b,c,f){
return d.MaxV(c,d.MinV(b,f))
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
Box2D.Common.Math.b2Math.b2Vec2_zero=new n(0,0);
Box2D.Common.Math.b2Math.b2Mat22_identity=b.FromVV(new n(1,0),new n(0,1));
Box2D.Common.Math.b2Math.b2Transform_identity=new f(d.b2Vec2_zero,d.b2Mat22_identity)
});
g.b2Sweep=function(){
this.localCenter=new n;
this.c0=new n;
this.c=new n
};
g.prototype.Set=function(b){
this.localCenter.SetV(b.localCenter);

this.c0.SetV(b.c0);
this.c.SetV(b.c);
this.a0=b.a0;
this.a=b.a;
this.t0=b.t0
};
g.prototype.Copy=function(){
var b=new g;
b.localCenter.SetV(this.localCenter);
b.c0.SetV(this.c0);
b.c.SetV(this.c);
b.a0=this.a0;
b.a=this.a;
b.t0=this.t0;
return b
};
g.prototype.GetTransform=function(b,c){
void 0===c&&(c=0);
b.position.x=(1-c)*this.c0.x+c*this.c.x;
b.position.y=(1-c)*this.c0.y+c*this.c.y;
b.R.Set((1-c)*this.a0+c*this.a);
var d=b.R;
b.position.x-=d.col1.x*this.localCenter.x+d.col2.x*this.localCenter.y;
b.position.y-=d.col1.y*
this.localCenter.x+d.col2.y*this.localCenter.y
};
g.prototype.Advance=function(b){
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
this.position=new n;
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
n.b2Vec2=function(){

};
n.prototype.b2Vec2=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
this.x=b;
this.y=c
};
n.prototype.SetZero=function(){
this.y=this.x=0
};
n.prototype.Set=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);

this.x=b;
this.y=c
};
n.prototype.SetV=function(b){
this.x=b.x;
this.y=b.y
};
n.prototype.GetNegative=function(){
return new n(-this.x,-this.y)
};
n.prototype.NegativeSelf=function(){
this.x=-this.x;
this.y=-this.y
};
n.Make=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
return new n(b,c)
};
n.prototype.Copy=function(){
return new n(this.x,this.y)
};
n.prototype.Add=function(b){
this.x+=b.x;
this.y+=b.y
};
n.prototype.Subtract=function(b){
this.x-=b.x;
this.y-=b.y
};
n.prototype.Multiply=function(b){
void 0===b&&(b=0);
this.x*=
b;
this.y*=b
};
n.prototype.MulM=function(b){
var c=this.x;
this.x=b.col1.x*c+b.col2.x*this.y;
this.y=b.col1.y*c+b.col2.y*this.y
};
n.prototype.MulTM=function(b){
var c=d.Dot(this,b.col1);
this.y=d.Dot(this,b.col2);
this.x=c
};
n.prototype.CrossVF=function(b){
void 0===b&&(b=0);
var c=this.x;
this.x=b*this.y;
this.y=-b*c
};
n.prototype.CrossFV=function(b){
void 0===b&&(b=0);
var c=this.x;
this.x=-b*this.y;
this.y=b*c
};
n.prototype.MinV=function(b){
this.x=this.x<b.x?this.x:b.x;
this.y=this.y<b.y?this.y:b.y
};
n.prototype.MaxV=
function(b){
this.x=this.x>b.x?this.x:b.x;
this.y=this.y>b.y?this.y:b.y
};
n.prototype.Abs=function(){
0>this.x&&(this.x=-this.x);
0>this.y&&(this.y=-this.y)
};
n.prototype.Length=function(){
return Math.sqrt(this.x*this.x+this.y*this.y)
};
n.prototype.LengthSquared=function(){
return this.x*this.x+this.y*this.y
};
n.prototype.Normalize=function(){
var b=Math.sqrt(this.x*this.x+this.y*this.y);
if(b<Number.MIN_VALUE)return 0;
var c=1/b;
this.x*=c;
this.y*=c;
return b
};
n.prototype.IsValid=function(){
return d.IsValid(this.x)&&
d.IsValid(this.y)
};
t.b2Vec3=function(){

};
t.prototype.b2Vec3=function(b,c,d){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===d&&(d=0);
this.x=b;
this.y=c;
this.z=d
};
t.prototype.SetZero=function(){
this.x=this.y=this.z=0
};
t.prototype.Set=function(b,c,d){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===d&&(d=0);
this.x=b;
this.y=c;
this.z=d
};
t.prototype.SetV=function(b){
this.x=b.x;
this.y=b.y;
this.z=b.z
};
t.prototype.GetNegative=function(){
return new t(-this.x,-this.y,-this.z)
};
t.prototype.NegativeSelf=function(){
this.x=
-this.x;
this.y=-this.y;
this.z=-this.z
};
t.prototype.Copy=function(){
return new t(this.x,this.y,this.z)
};
t.prototype.Add=function(b){
this.x+=b.x;
this.y+=b.y;
this.z+=b.z
};
t.prototype.Subtract=function(b){
this.x-=b.x;
this.y-=b.y;
this.z-=b.z
};
t.prototype.Multiply=function(b){
void 0===b&&(b=0);
this.x*=b;
this.y*=b;
this.z*=b
}
})();

(function(){
var b=Box2D.Common.Math.b2Math,c=Box2D.Common.Math.b2Sweep,d=Box2D.Common.Math.b2Transform,g=Box2D.Common.Math.b2Vec2,f=Box2D.Common.b2Color,n=Box2D.Common.b2Settings,t=Box2D.Collision.b2AABB,v=Box2D.Collision.b2ContactPoint,x=Box2D.Collision.b2DynamicTreeBroadPhase,C=Box2D.Collision.b2RayCastInput,I=Box2D.Collision.b2RayCastOutput,D=Box2D.Collision.Shapes.b2CircleShape,B=Box2D.Collision.Shapes.b2EdgeShape,A=Box2D.Collision.Shapes.b2MassData,O=Box2D.Collision.Shapes.b2PolygonShape,N=Box2D.Collision.Shapes.b2Shape,
r=Box2D.Dynamics.b2Body,J=Box2D.Dynamics.b2BodyDef,M=Box2D.Dynamics.b2ContactFilter,P=Box2D.Dynamics.b2ContactImpulse,S=Box2D.Dynamics.b2ContactListener,U=Box2D.Dynamics.b2ContactManager,K=Box2D.Dynamics.b2DebugDraw,Y=Box2D.Dynamics.b2DestructionListener,Q=Box2D.Dynamics.b2FilterData,T=Box2D.Dynamics.b2Fixture,aa=Box2D.Dynamics.b2FixtureDef,V=Box2D.Dynamics.b2Island,m=Box2D.Dynamics.b2TimeStep,u=Box2D.Dynamics.b2World,H=Box2D.Dynamics.Contacts.b2Contact,z=Box2D.Dynamics.Contacts.b2ContactFactory,
L=Box2D.Dynamics.Contacts.b2ContactSolver,G=Box2D.Dynamics.Joints.b2Joint,W=Box2D.Dynamics.Joints.b2PulleyJoint;
r.b2Body=function(){
this.m_xf=new d;
this.m_sweep=new c;
this.m_linearVelocity=new g;
this.m_force=new g
};
r.prototype.connectEdges=function(c,d,m){
void 0===m&&(m=0);
var f=Math.atan2(d.GetDirectionVector().y,d.GetDirectionVector().x);
m=b.MulFV(Math.tan(0.5*(f-m)),d.GetDirectionVector());
m=b.SubtractVV(m,d.GetNormalVector());
m=b.MulFV(n.b2_toiSlop,m);
m=b.AddVV(m,d.GetVertex1());
var g=b.AddVV(c.GetDirectionVector(),
d.GetDirectionVector());
g.Normalize();
var u=0<b.Dot(c.GetDirectionVector(),d.GetNormalVector());
c.SetNextEdge(d,m,g,u);
d.SetPrevEdge(c,m,g,u);
return f
};
r.prototype.CreateFixture=function(b){
if(!0==this.m_world.IsLocked())return null;
var c=new T;
c.Create(this,this.m_xf,b);
this.m_flags&r.e_activeFlag&&c.CreateProxy(this.m_world.m_contactManager.m_broadPhase,this.m_xf);
c.m_next=this.m_fixtureList;
this.m_fixtureList=c;
++this.m_fixtureCount;
c.m_body=this;
0<c.m_density&&this.ResetMassData();
this.m_world.m_flags|=
u.e_newFixture;
return c
};
r.prototype.CreateFixture2=function(b,c){
void 0===c&&(c=0);
var d=new aa;
d.shape=b;
d.density=c;
return this.CreateFixture(d)
};
r.prototype.DestroyFixture=function(b){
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
var d=c.contact,c=c.next,m=d.GetFixtureA(),f=d.GetFixtureB();
(b==m||b==f)&&this.m_world.m_contactManager.Destroy(d)
}this.m_flags&
r.e_activeFlag&&b.DestroyProxy(this.m_world.m_contactManager.m_broadPhase);
b.Destroy();
b.m_body=null;
b.m_next=null;
--this.m_fixtureCount;
this.ResetMassData()
}
};
r.prototype.SetPositionAndAngle=function(b,c){
void 0===c&&(c=0);
var d;
if(!0!=this.m_world.IsLocked()){
this.m_xf.R.Set(c);
this.m_xf.position.SetV(b);
d=this.m_xf.R;
var m=this.m_sweep.localCenter;
this.m_sweep.c.x=d.col1.x*m.x+d.col2.x*m.y;
this.m_sweep.c.y=d.col1.y*m.x+d.col2.y*m.y;
this.m_sweep.c.x+=this.m_xf.position.x;
this.m_sweep.c.y+=this.m_xf.position.y;

this.m_sweep.c0.SetV(this.m_sweep.c);
this.m_sweep.a0=this.m_sweep.a=c;
m=this.m_world.m_contactManager.m_broadPhase;
for(d=this.m_fixtureList;
d;
d=d.m_next)d.Synchronize(m,this.m_xf,this.m_xf);
this.m_world.m_contactManager.FindNewContacts()
}
};
r.prototype.SetTransform=function(b){
this.SetPositionAndAngle(b.position,b.GetAngle())
};
r.prototype.GetTransform=function(){
return this.m_xf
};
r.prototype.GetPosition=function(){
return this.m_xf.position
};
r.prototype.SetPosition=function(b){
this.SetPositionAndAngle(b,
this.GetAngle())
};
r.prototype.GetAngle=function(){
return this.m_sweep.a
};
r.prototype.SetAngle=function(b){
void 0===b&&(b=0);
this.SetPositionAndAngle(this.GetPosition(),b)
};
r.prototype.GetWorldCenter=function(){
return this.m_sweep.c
};
r.prototype.GetLocalCenter=function(){
return this.m_sweep.localCenter
};
r.prototype.SetLinearVelocity=function(b){
this.m_type!=r.b2_staticBody&&this.m_linearVelocity.SetV(b)
};
r.prototype.GetLinearVelocity=function(){
return this.m_linearVelocity
};
r.prototype.SetAngularVelocity=
function(b){
void 0===b&&(b=0);
this.m_type!=r.b2_staticBody&&(this.m_angularVelocity=b)
};
r.prototype.GetAngularVelocity=function(){
return this.m_angularVelocity
};
r.prototype.GetDefinition=function(){
var b=new J;
b.type=this.GetType();
b.allowSleep=(this.m_flags&r.e_allowSleepFlag)==r.e_allowSleepFlag;
b.angle=this.GetAngle();
b.angularDamping=this.m_angularDamping;
b.angularVelocity=this.m_angularVelocity;
b.fixedRotation=(this.m_flags&r.e_fixedRotationFlag)==r.e_fixedRotationFlag;
b.bullet=(this.m_flags&
r.e_bulletFlag)==r.e_bulletFlag;
b.awake=(this.m_flags&r.e_awakeFlag)==r.e_awakeFlag;
b.linearDamping=this.m_linearDamping;
b.linearVelocity.SetV(this.GetLinearVelocity());
b.position=this.GetPosition();
b.userData=this.GetUserData();
return b
};
r.prototype.ApplyForce=function(b,c){
this.m_type==r.b2_dynamicBody&&(!1==this.IsAwake()&&this.SetAwake(!0),this.m_force.x+=b.x,this.m_force.y+=b.y,this.m_torque+=(c.x-this.m_sweep.c.x)*b.y-(c.y-this.m_sweep.c.y)*b.x)
};
r.prototype.ApplyTorque=function(b){
void 0===
b&&(b=0);
this.m_type==r.b2_dynamicBody&&(!1==this.IsAwake()&&this.SetAwake(!0),this.m_torque+=b)
};
r.prototype.ApplyImpulse=function(b,c){
this.m_type==r.b2_dynamicBody&&(!1==this.IsAwake()&&this.SetAwake(!0),this.m_linearVelocity.x+=this.m_invMass*b.x,this.m_linearVelocity.y+=this.m_invMass*b.y,this.m_angularVelocity+=this.m_invI*((c.x-this.m_sweep.c.x)*b.y-(c.y-this.m_sweep.c.y)*b.x))
};
r.prototype.Split=function(c){
for(var d=this.GetLinearVelocity().Copy(),m=this.GetAngularVelocity(),f=this.GetWorldCenter(),
g=this.m_world.CreateBody(this.GetDefinition()),u,z=this.m_fixtureList;
z;
)if(c(z)){
var n=z.m_next;
u?u.m_next=n:this.m_fixtureList=n;
this.m_fixtureCount--;
z.m_next=g.m_fixtureList;
g.m_fixtureList=z;
g.m_fixtureCount++;
z.m_body=g;
z=n
}else u=z,z=z.m_next;
this.ResetMassData();
g.ResetMassData();
u=this.GetWorldCenter();
c=g.GetWorldCenter();
u=b.AddVV(d,b.CrossFV(m,b.SubtractVV(u,f)));
d=b.AddVV(d,b.CrossFV(m,b.SubtractVV(c,f)));
this.SetLinearVelocity(u);
g.SetLinearVelocity(d);
this.SetAngularVelocity(m);
g.SetAngularVelocity(m);

this.SynchronizeFixtures();
g.SynchronizeFixtures();
return g
};
r.prototype.Merge=function(b){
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
}m.m_fixtureCount=0;
var m=this,f=b;
m.GetWorldCenter();
f.GetWorldCenter();
m.GetLinearVelocity().Copy();
f.GetLinearVelocity().Copy();
m.GetAngularVelocity();
f.GetAngularVelocity();
m.ResetMassData();
this.SynchronizeFixtures()
};
r.prototype.GetMass=function(){
return this.m_mass
};

r.prototype.GetInertia=function(){
return this.m_I
};
r.prototype.GetMassData=function(b){
b.mass=this.m_mass;
b.I=this.m_I;
b.center.SetV(this.m_sweep.localCenter)
};
r.prototype.SetMassData=function(c){
n.b2Assert(!1==this.m_world.IsLocked());
if(!0!=this.m_world.IsLocked()&&this.m_type==r.b2_dynamicBody){
this.m_invI=this.m_I=this.m_invMass=0;
this.m_mass=c.mass;
0>=this.m_mass&&(this.m_mass=1);
this.m_invMass=1/this.m_mass;
0<c.I&&0==(this.m_flags&r.e_fixedRotationFlag)&&(this.m_I=c.I-this.m_mass*(c.center.x*
c.center.x+c.center.y*c.center.y),this.m_invI=1/this.m_I);
var d=this.m_sweep.c.Copy();
this.m_sweep.localCenter.SetV(c.center);
this.m_sweep.c0.SetV(b.MulX(this.m_xf,this.m_sweep.localCenter));
this.m_sweep.c.SetV(this.m_sweep.c0);
this.m_linearVelocity.x+=this.m_angularVelocity*-(this.m_sweep.c.y-d.y);
this.m_linearVelocity.y+=this.m_angularVelocity*+(this.m_sweep.c.x-d.x)
}
};
r.prototype.ResetMassData=function(){
this.m_invI=this.m_I=this.m_invMass=this.m_mass=0;
this.m_sweep.localCenter.SetZero();
if(!(this.m_type==
r.b2_staticBody||this.m_type==r.b2_kinematicBody)){
for(var c=g.Make(0,0),d=this.m_fixtureList;
d;
d=d.m_next)if(0!=d.m_density){
var m=d.GetMassData();
this.m_mass+=m.mass;
c.x+=m.center.x*m.mass;
c.y+=m.center.y*m.mass;
this.m_I+=m.I
}0<this.m_mass?(this.m_invMass=1/this.m_mass,c.x*=this.m_invMass,c.y*=this.m_invMass):this.m_invMass=this.m_mass=1;
0<this.m_I&&0==(this.m_flags&r.e_fixedRotationFlag)?(this.m_I-=this.m_mass*(c.x*c.x+c.y*c.y),this.m_I*=this.m_inertiaScale,n.b2Assert(0<this.m_I),this.m_invI=1/
this.m_I):this.m_invI=this.m_I=0;
d=this.m_sweep.c.Copy();
this.m_sweep.localCenter.SetV(c);
this.m_sweep.c0.SetV(b.MulX(this.m_xf,this.m_sweep.localCenter));
this.m_sweep.c.SetV(this.m_sweep.c0);
this.m_linearVelocity.x+=this.m_angularVelocity*-(this.m_sweep.c.y-d.y);
this.m_linearVelocity.y+=this.m_angularVelocity*+(this.m_sweep.c.x-d.x)
}
};
r.prototype.GetWorldPoint=function(b){
var c=this.m_xf.R;
b=new g(c.col1.x*b.x+c.col2.x*b.y,c.col1.y*b.x+c.col2.y*b.y);
b.x+=this.m_xf.position.x;
b.y+=this.m_xf.position.y;

return b
};
r.prototype.GetWorldVector=function(c){
return b.MulMV(this.m_xf.R,c)
};
r.prototype.GetLocalPoint=function(c){
return b.MulXT(this.m_xf,c)
};
r.prototype.GetLocalVector=function(c){
return b.MulTMV(this.m_xf.R,c)
};
r.prototype.GetLinearVelocityFromWorldPoint=function(b){
return new g(this.m_linearVelocity.x-this.m_angularVelocity*(b.y-this.m_sweep.c.y),this.m_linearVelocity.y+this.m_angularVelocity*(b.x-this.m_sweep.c.x))
};
r.prototype.GetLinearVelocityFromLocalPoint=function(b){
var c=this.m_xf.R;

b=new g(c.col1.x*b.x+c.col2.x*b.y,c.col1.y*b.x+c.col2.y*b.y);
b.x+=this.m_xf.position.x;
b.y+=this.m_xf.position.y;
return new g(this.m_linearVelocity.x-this.m_angularVelocity*(b.y-this.m_sweep.c.y),this.m_linearVelocity.y+this.m_angularVelocity*(b.x-this.m_sweep.c.x))
};
r.prototype.GetLinearDamping=function(){
return this.m_linearDamping
};
r.prototype.SetLinearDamping=function(b){
void 0===b&&(b=0);
this.m_linearDamping=b
};
r.prototype.GetAngularDamping=function(){
return this.m_angularDamping
};
r.prototype.SetAngularDamping=
function(b){
void 0===b&&(b=0);
this.m_angularDamping=b
};
r.prototype.SetType=function(b){
void 0===b&&(b=0);
if(this.m_type!=b){
this.m_type=b;
this.ResetMassData();
this.m_type==r.b2_staticBody&&(this.m_linearVelocity.SetZero(),this.m_angularVelocity=0);
this.SetAwake(!0);
this.m_force.SetZero();
this.m_torque=0;
for(b=this.m_contactList;
b;
b=b.next)b.contact.FlagForFiltering()
}
};
r.prototype.GetType=function(){
return this.m_type
};
r.prototype.SetBullet=function(b){
this.m_flags=b?this.m_flags|r.e_bulletFlag:this.m_flags&
~r.e_bulletFlag
};
r.prototype.IsBullet=function(){
return(this.m_flags&r.e_bulletFlag)==r.e_bulletFlag
};
r.prototype.SetSleepingAllowed=function(b){
b?this.m_flags|=r.e_allowSleepFlag:(this.m_flags&=~r.e_allowSleepFlag,this.SetAwake(!0))
};
r.prototype.SetAwake=function(b){
b?(this.m_flags|=r.e_awakeFlag,this.m_sleepTime=0):(this.m_flags&=~r.e_awakeFlag,this.m_sleepTime=0,this.m_linearVelocity.SetZero(),this.m_angularVelocity=0,this.m_force.SetZero(),this.m_torque=0)
};
r.prototype.IsAwake=function(){
return(this.m_flags&
r.e_awakeFlag)==r.e_awakeFlag
};
r.prototype.SetFixedRotation=function(b){
this.m_flags=b?this.m_flags|r.e_fixedRotationFlag:this.m_flags&~r.e_fixedRotationFlag;
this.ResetMassData()
};
r.prototype.IsFixedRotation=function(){
return(this.m_flags&r.e_fixedRotationFlag)==r.e_fixedRotationFlag
};
r.prototype.SetActive=function(b){
if(b!=this.IsActive()){
var c;
if(b){
this.m_flags|=r.e_activeFlag;
b=this.m_world.m_contactManager.m_broadPhase;
for(c=this.m_fixtureList;
c;
c=c.m_next)c.CreateProxy(b,this.m_xf)
}else{
this.m_flags&=
~r.e_activeFlag;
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
r.prototype.IsActive=function(){
return(this.m_flags&r.e_activeFlag)==r.e_activeFlag
};
r.prototype.IsSleepingAllowed=function(){
return(this.m_flags&r.e_allowSleepFlag)==r.e_allowSleepFlag
};
r.prototype.GetFixtureList=function(){
return this.m_fixtureList
};
r.prototype.GetJointList=
function(){
return this.m_jointList
};
r.prototype.GetControllerList=function(){
return this.m_controllerList
};
r.prototype.GetContactList=function(){
return this.m_contactList
};
r.prototype.GetNext=function(){
return this.m_next
};
r.prototype.GetUserData=function(){
return this.m_userData
};
r.prototype.SetUserData=function(b){
this.m_userData=b
};
r.prototype.GetWorld=function(){
return this.m_world
};
r.prototype.b2Body=function(b,c){
this.m_flags=0;
b.bullet&&(this.m_flags|=r.e_bulletFlag);
b.fixedRotation&&(this.m_flags|=
r.e_fixedRotationFlag);
b.allowSleep&&(this.m_flags|=r.e_allowSleepFlag);
b.awake&&(this.m_flags|=r.e_awakeFlag);
b.active&&(this.m_flags|=r.e_activeFlag);
this.m_world=c;
this.m_xf.position.SetV(b.position);
this.m_xf.R.Set(b.angle);
this.m_sweep.localCenter.SetZero();
this.m_sweep.t0=1;
this.m_sweep.a0=this.m_sweep.a=b.angle;
var d=this.m_xf.R,m=this.m_sweep.localCenter;
this.m_sweep.c.x=d.col1.x*m.x+d.col2.x*m.y;
this.m_sweep.c.y=d.col1.y*m.x+d.col2.y*m.y;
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
this.m_invMass=this.m_type==r.b2_dynamicBody?this.m_mass=1:this.m_mass=0;
this.m_invI=this.m_I=
0;
this.m_inertiaScale=b.inertiaScale;
this.m_userData=b.userData;
this.m_fixtureList=null;
this.m_fixtureCount=0
};
r.prototype.SynchronizeFixtures=function(){
var b=r.s_xf1;
b.R.Set(this.m_sweep.a0);
var c=b.R,d=this.m_sweep.localCenter;
b.position.x=this.m_sweep.c0.x-(c.col1.x*d.x+c.col2.x*d.y);
b.position.y=this.m_sweep.c0.y-(c.col1.y*d.x+c.col2.y*d.y);
d=this.m_world.m_contactManager.m_broadPhase;
for(c=this.m_fixtureList;
c;
c=c.m_next)c.Synchronize(d,b,this.m_xf)
};
r.prototype.SynchronizeTransform=function(){
this.m_xf.R.Set(this.m_sweep.a);

var b=this.m_xf.R,c=this.m_sweep.localCenter;
this.m_xf.position.x=this.m_sweep.c.x-(b.col1.x*c.x+b.col2.x*c.y);
this.m_xf.position.y=this.m_sweep.c.y-(b.col1.y*c.x+b.col2.y*c.y)
};
r.prototype.ShouldCollide=function(b){
if(this.m_type!=r.b2_dynamicBody&&b.m_type!=r.b2_dynamicBody)return!1;
for(var c=this.m_jointList;
c;
c=c.next)if(c.other==b&&!1==c.joint.m_collideConnected)return!1;
return!0
};
r.prototype.Advance=function(b){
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
new g;
this.linearVelocity=new g
};
J.prototype.b2BodyDef=function(){
this.userData=null;
this.position.Set(0,0);
this.angle=0;
this.linearVelocity.Set(0,0);
this.angularDamping=this.linearDamping=this.angularVelocity=0;
this.awake=this.allowSleep=!0;
this.bullet=this.fixedRotation=!1;
this.type=r.b2_staticBody;
this.active=!0;
this.inertiaScale=1
};
M.b2ContactFilter=function(){

};
M.prototype.ShouldCollide=function(b,c){
var d=b.GetFilterData(),m=c.GetFilterData();
return d.groupIndex==m.groupIndex&&0!=d.groupIndex?
0<d.groupIndex:0!=(d.maskBits&m.categoryBits)&&0!=(d.categoryBits&m.maskBits)
};
M.prototype.RayCollide=function(b,c){
return!b?!0:this.ShouldCollide(b instanceof T?b:null,c)
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.b2ContactFilter.b2_defaultFilter=new M
});
P.b2ContactImpulse=function(){
this.normalImpulses=new Vector_a2j_Number(n.b2_maxManifoldPoints);
this.tangentImpulses=new Vector_a2j_Number(n.b2_maxManifoldPoints)
};
S.b2ContactListener=function(){

};
S.prototype.BeginContact=function(){

};
S.prototype.EndContact=
function(){

};
S.prototype.PreSolve=function(){

};
S.prototype.PostSolve=function(){

};
Box2D.postDefs.push(function(){
Box2D.Dynamics.b2ContactListener.b2_defaultListener=new S
});
U.b2ContactManager=function(){

};
U.prototype.b2ContactManager=function(){
this.m_world=null;
this.m_contactCount=0;
this.m_contactFilter=M.b2_defaultFilter;
this.m_contactListener=S.b2_defaultListener;
this.m_contactFactory=new z(this.m_allocator);
this.m_broadPhase=new x
};
U.prototype.AddPair=function(b,c){
var d=b instanceof T?b:null,
m=c instanceof T?c:null,f=d.GetBody(),g=m.GetBody();
if(f!=g){
for(var u=g.GetContactList();
u;
){
if(u.other==f){
var z=u.contact.GetFixtureA(),n=u.contact.GetFixtureB();
if(z==d&&n==m||z==m&&n==d)return
}u=u.next
}!1!=g.ShouldCollide(f)&&!1!=this.m_contactFilter.ShouldCollide(d,m)&&(u=this.m_contactFactory.Create(d,m),d=u.GetFixtureA(),m=u.GetFixtureB(),f=d.m_body,g=m.m_body,u.m_prev=null,u.m_next=this.m_world.m_contactList,null!=this.m_world.m_contactList&&(this.m_world.m_contactList.m_prev=u),this.m_world.m_contactList=
u,u.m_nodeA.contact=u,u.m_nodeA.other=g,u.m_nodeA.prev=null,u.m_nodeA.next=f.m_contactList,null!=f.m_contactList&&(f.m_contactList.prev=u.m_nodeA),f.m_contactList=u.m_nodeA,u.m_nodeB.contact=u,u.m_nodeB.other=f,u.m_nodeB.prev=null,u.m_nodeB.next=g.m_contactList,null!=g.m_contactList&&(g.m_contactList.prev=u.m_nodeB),g.m_contactList=u.m_nodeB,++this.m_world.m_contactCount)
}
};
U.prototype.FindNewContacts=function(){
this.m_broadPhase.UpdatePairs(Box2D.generateCallback(this,this.AddPair))
};
U.prototype.Destroy=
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
U.prototype.Collide=function(){
for(var b=this.m_world.m_contactList;
b;
){
var c=b.GetFixtureA(),d=b.GetFixtureB(),m=c.GetBody(),f=d.GetBody();
if(!1==m.IsAwake()&&!1==f.IsAwake())b=b.GetNext();
else{
if(b.m_flags&H.e_filterFlag){
if(!1==f.ShouldCollide(m)){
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
Box2D.Dynamics.b2ContactManager.s_evalCP=new v
});
K.b2DebugDraw=function(){

};
K.prototype.b2DebugDraw=function(){

};
K.prototype.SetFlags=function(){

};
K.prototype.GetFlags=function(){

};
K.prototype.AppendFlags=function(){

};
K.prototype.ClearFlags=function(){

};
K.prototype.SetSprite=
function(){

};
K.prototype.GetSprite=function(){

};
K.prototype.SetDrawScale=function(){

};
K.prototype.GetDrawScale=function(){

};
K.prototype.SetLineThickness=function(){

};
K.prototype.GetLineThickness=function(){

};
K.prototype.SetAlpha=function(){

};
K.prototype.GetAlpha=function(){

};
K.prototype.SetFillAlpha=function(){

};
K.prototype.GetFillAlpha=function(){

};
K.prototype.SetXFormScale=function(){

};
K.prototype.GetXFormScale=function(){

};
K.prototype.DrawPolygon=function(){

};
K.prototype.DrawSolidPolygon=function(){

};

K.prototype.DrawCircle=function(){

};
K.prototype.DrawSolidCircle=function(){

};
K.prototype.DrawSegment=function(){

};
K.prototype.DrawTransform=function(){

};
Box2D.postDefs.push(function(){
Box2D.Dynamics.b2DebugDraw.e_shapeBit=1;
Box2D.Dynamics.b2DebugDraw.e_jointBit=2;
Box2D.Dynamics.b2DebugDraw.e_aabbBit=4;
Box2D.Dynamics.b2DebugDraw.e_pairBit=8;
Box2D.Dynamics.b2DebugDraw.e_centerOfMassBit=16;
Box2D.Dynamics.b2DebugDraw.e_controllerBit=32
});
Y.b2DestructionListener=function(){

};
Y.prototype.SayGoodbyeJoint=
function(){

};
Y.prototype.SayGoodbyeFixture=function(){

};
Q.b2FilterData=function(){
this.categoryBits=1;
this.maskBits=65535;
this.groupIndex=0
};
Q.prototype.Copy=function(){
var b=new Q;
b.categoryBits=this.categoryBits;
b.maskBits=this.maskBits;
b.groupIndex=this.groupIndex;
return b
};
T.b2Fixture=function(){
this.m_filter=new Q
};
T.prototype.GetType=function(){
return this.m_shape.GetType()
};
T.prototype.GetShape=function(){
return this.m_shape
};
T.prototype.SetSensor=function(b){
if(this.m_isSensor!=b&&(this.m_isSensor=
b,null!=this.m_body))for(b=this.m_body.GetContactList();
b;
){
var c=b.contact,d=c.GetFixtureA(),m=c.GetFixtureB();
if(d==this||m==this)c.SetSensor(d.IsSensor()||m.IsSensor());
b=b.next
}
};
T.prototype.IsSensor=function(){
return this.m_isSensor
};
T.prototype.SetFilterData=function(b){
this.m_filter=b.Copy();
if(!this.m_body)for(b=this.m_body.GetContactList();
b;
){
var c=b.contact,d=c.GetFixtureA(),m=c.GetFixtureB();
(d==this||m==this)&&c.FlagForFiltering();
b=b.next
}
};
T.prototype.GetFilterData=function(){
return this.m_filter.Copy()
};

T.prototype.GetBody=function(){
return this.m_body
};
T.prototype.GetNext=function(){
return this.m_next
};
T.prototype.GetUserData=function(){
return this.m_userData
};
T.prototype.SetUserData=function(b){
this.m_userData=b
};
T.prototype.TestPoint=function(b){
return this.m_shape.TestPoint(this.m_body.GetTransform(),b)
};
T.prototype.RayCast=function(b,c){
return this.m_shape.RayCast(b,c,this.m_body.GetTransform())
};
T.prototype.GetMassData=function(b){
void 0===b&&(b=null);
null==b&&(b=new A);
this.m_shape.ComputeMass(b,
this.m_density);
return b
};
T.prototype.SetDensity=function(b){
void 0===b&&(b=0);
this.m_density=b
};
T.prototype.GetDensity=function(){
return this.m_density
};
T.prototype.GetFriction=function(){
return this.m_friction
};
T.prototype.SetFriction=function(b){
void 0===b&&(b=0);
this.m_friction=b
};
T.prototype.GetRestitution=function(){
return this.m_restitution
};
T.prototype.SetRestitution=function(b){
void 0===b&&(b=0);
this.m_restitution=b
};
T.prototype.GetAABB=function(){
return this.m_aabb
};
T.prototype.b2Fixture=
function(){
this.m_aabb=new t;
this.m_shape=this.m_next=this.m_body=this.m_userData=null;
this.m_restitution=this.m_friction=this.m_density=0
};
T.prototype.Create=function(b,c,d){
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
T.prototype.Destroy=function(){
this.m_shape=null
};
T.prototype.CreateProxy=function(b,c){
this.m_shape.ComputeAABB(this.m_aabb,
c);
this.m_proxy=b.CreateProxy(this.m_aabb,this)
};
T.prototype.DestroyProxy=function(b){
null!=this.m_proxy&&(b.DestroyProxy(this.m_proxy),this.m_proxy=null)
};
T.prototype.Synchronize=function(c,d,m){
if(this.m_proxy){
var f=new t,g=new t;
this.m_shape.ComputeAABB(f,d);
this.m_shape.ComputeAABB(g,m);
this.m_aabb.Combine(f,g);
d=b.SubtractVV(m.position,d.position);
c.MoveProxy(this.m_proxy,this.m_aabb,d)
}
};
aa.b2FixtureDef=function(){
this.filter=new Q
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
V.prototype.Initialize=function(b,c,d,m,f,g){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===d&&(d=0);
var u=0;
this.m_bodyCapacity=b;
this.m_contactCapacity=c;
this.m_jointCapacity=d;
this.m_jointCount=this.m_contactCount=
this.m_bodyCount=0;
this.m_allocator=m;
this.m_listener=f;
this.m_contactSolver=g;
for(u=this.m_bodies.length;
u<b;
u++)this.m_bodies[u]=null;
for(u=this.m_contacts.length;
u<c;
u++)this.m_contacts[u]=null;
for(u=this.m_joints.length;
u<d;
u++)this.m_joints[u]=null
};
V.prototype.Clear=function(){
this.m_jointCount=this.m_contactCount=this.m_bodyCount=0
};
V.prototype.Solve=function(c,d,m){
for(var f=0,g=0,u,f=0;
f<this.m_bodyCount;
++f)g=this.m_bodies[f],g.GetType()==r.b2_dynamicBody&&(g.m_linearVelocity.x+=c.dt*(d.x+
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
++f)if(g=this.m_bodies[f],g.GetType()!=r.b2_staticBody){
var z=c.dt*g.m_linearVelocity.x,H=c.dt*g.m_linearVelocity.y;
z*z+H*H>n.b2_maxTranslationSquared&&(g.m_linearVelocity.Normalize(),g.m_linearVelocity.x*=n.b2_maxTranslation*c.inv_dt,g.m_linearVelocity.y*=
n.b2_maxTranslation*c.inv_dt);
z=c.dt*g.m_angularVelocity;
z*z>n.b2_maxRotationSquared&&(g.m_angularVelocity=0>g.m_angularVelocity?-n.b2_maxRotation*c.inv_dt:n.b2_maxRotation*c.inv_dt);
g.m_sweep.c0.SetV(g.m_sweep.c);
g.m_sweep.a0=g.m_sweep.a;
g.m_sweep.c.x+=c.dt*g.m_linearVelocity.x;
g.m_sweep.c.y+=c.dt*g.m_linearVelocity.y;
g.m_sweep.a+=c.dt*g.m_angularVelocity;
g.SynchronizeTransform()
}for(f=0;
f<c.positionIterations;
++f){
z=d.SolvePositionConstraints(n.b2_contactBaumgarte);
H=!0;
for(g=0;
g<this.m_jointCount;
++g)u=
this.m_joints[g],u=u.SolvePositionConstraints(n.b2_contactBaumgarte),H=H&&u;
if(z&&H)break
}this.Report(d.m_constraints);
if(m){
m=Number.MAX_VALUE;
d=n.b2_linearSleepTolerance*n.b2_linearSleepTolerance;
z=n.b2_angularSleepTolerance*n.b2_angularSleepTolerance;
for(f=0;
f<this.m_bodyCount;
++f)g=this.m_bodies[f],g.GetType()!=r.b2_staticBody&&(0==(g.m_flags&r.e_allowSleepFlag)&&(m=g.m_sleepTime=0),0==(g.m_flags&r.e_allowSleepFlag)||g.m_angularVelocity*g.m_angularVelocity>z||b.Dot(g.m_linearVelocity,g.m_linearVelocity)>
d?m=g.m_sleepTime=0:(g.m_sleepTime+=c.dt,m=b.Min(m,g.m_sleepTime)));
if(m>=n.b2_timeToSleep)for(f=0;
f<this.m_bodyCount;
++f)g=this.m_bodies[f],g.SetAwake(!1)
}
};
V.prototype.SolveTOI=function(b){
var c=0,d=0;
this.m_contactSolver.Initialize(b,this.m_contacts,this.m_contactCount,this.m_allocator);
for(var m=this.m_contactSolver,c=0;
c<this.m_jointCount;
++c)this.m_joints[c].InitVelocityConstraints(b);
for(c=0;
c<b.velocityIterations;
++c){
m.SolveVelocityConstraints();
for(d=0;
d<this.m_jointCount;
++d)this.m_joints[d].SolveVelocityConstraints(b)
}for(c=
0;
c<this.m_bodyCount;
++c)if(d=this.m_bodies[c],d.GetType()!=r.b2_staticBody){
var f=b.dt*d.m_linearVelocity.x,g=b.dt*d.m_linearVelocity.y;
f*f+g*g>n.b2_maxTranslationSquared&&(d.m_linearVelocity.Normalize(),d.m_linearVelocity.x*=n.b2_maxTranslation*b.inv_dt,d.m_linearVelocity.y*=n.b2_maxTranslation*b.inv_dt);
f=b.dt*d.m_angularVelocity;
f*f>n.b2_maxRotationSquared&&(d.m_angularVelocity=0>d.m_angularVelocity?-n.b2_maxRotation*b.inv_dt:n.b2_maxRotation*b.inv_dt);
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
f=m.SolvePositionConstraints(0.75);
g=!0;
for(d=0;
d<this.m_jointCount;
++d)var u=this.m_joints[d].SolvePositionConstraints(n.b2_contactBaumgarte),g=g&&u;
if(f&&g)break
}this.Report(m.m_constraints)
};
V.prototype.Report=function(b){
if(null!=this.m_listener)for(var c=0;
c<this.m_contactCount;
++c){
for(var d=this.m_contacts[c],
m=b[c],f=0;
f<m.pointCount;
++f)V.s_impulse.normalImpulses[f]=m.points[f].normalImpulse,V.s_impulse.tangentImpulses[f]=m.points[f].tangentImpulse;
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
new P
});
m.b2TimeStep=function(){

};
m.prototype.Set=function(b){
this.dt=b.dt;
this.inv_dt=b.inv_dt;
this.positionIterations=b.positionIterations;
this.velocityIterations=b.velocityIterations;
this.warmStarting=b.warmStarting
};
u.b2World=function(){
this.s_stack=new Vector;
this.m_contactManager=new U;
this.m_contactSolver=new L;
this.m_island=new V
};
u.prototype.b2World=function(b,c){
this.m_controllerList=this.m_jointList=this.m_contactList=this.m_bodyList=this.m_debugDraw=this.m_destructionListener=null;
this.m_controllerCount=
this.m_jointCount=this.m_contactCount=this.m_bodyCount=0;
u.m_warmStarting=!0;
u.m_continuousPhysics=!0;
this.m_allowSleep=c;
this.m_gravity=b;
this.m_inv_dt0=0;
this.m_contactManager.m_world=this;
this.m_groundBody=this.CreateBody(new J)
};
u.prototype.SetDestructionListener=function(b){
this.m_destructionListener=b
};
u.prototype.SetContactFilter=function(b){
this.m_contactManager.m_contactFilter=b
};
u.prototype.SetContactListener=function(b){
this.m_contactManager.m_contactListener=b
};
u.prototype.SetDebugDraw=
function(b){
this.m_debugDraw=b
};
u.prototype.SetBroadPhase=function(b){
var c=this.m_contactManager.m_broadPhase;
this.m_contactManager.m_broadPhase=b;
for(var d=this.m_bodyList;
d;
d=d.m_next)for(var m=d.m_fixtureList;
m;
m=m.m_next)m.m_proxy=b.CreateProxy(c.GetFatAABB(m.m_proxy),m)
};
u.prototype.Validate=function(){
this.m_contactManager.m_broadPhase.Validate()
};
u.prototype.GetProxyCount=function(){
return this.m_contactManager.m_broadPhase.GetProxyCount()
};
u.prototype.CreateBody=function(b){
if(!0==this.IsLocked())return null;

b=new r(b,this);
b.m_prev=null;
if(b.m_next=this.m_bodyList)this.m_bodyList.m_prev=b;
this.m_bodyList=b;
++this.m_bodyCount;
return b
};
u.prototype.DestroyBody=function(b){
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
u.prototype.CreateJoint=function(b){
var c=G.Create(b,null);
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
var d=b.bodyA,m=b.bodyB;
if(!1==b.collideConnected)for(b=m.GetContactList();
b;
)b.other==d&&b.contact.FlagForFiltering(),b=b.next;
return c
};

u.prototype.DestroyJoint=function(b){
var c=b.m_collideConnected;
b.m_prev&&(b.m_prev.m_next=b.m_next);
b.m_next&&(b.m_next.m_prev=b.m_prev);
b==this.m_jointList&&(this.m_jointList=b.m_next);
var d=b.m_bodyA,m=b.m_bodyB;
d.SetAwake(!0);
m.SetAwake(!0);
b.m_edgeA.prev&&(b.m_edgeA.prev.next=b.m_edgeA.next);
b.m_edgeA.next&&(b.m_edgeA.next.prev=b.m_edgeA.prev);
b.m_edgeA==d.m_jointList&&(d.m_jointList=b.m_edgeA.next);
b.m_edgeA.prev=null;
b.m_edgeA.next=null;
b.m_edgeB.prev&&(b.m_edgeB.prev.next=b.m_edgeB.next);

b.m_edgeB.next&&(b.m_edgeB.next.prev=b.m_edgeB.prev);
b.m_edgeB==m.m_jointList&&(m.m_jointList=b.m_edgeB.next);
b.m_edgeB.prev=null;
b.m_edgeB.next=null;
G.Destroy(b,null);
--this.m_jointCount;
if(!1==c)for(b=m.GetContactList();
b;
)b.other==d&&b.contact.FlagForFiltering(),b=b.next
};
u.prototype.AddController=function(b){
b.m_next=this.m_controllerList;
b.m_prev=null;
this.m_controllerList=b;
b.m_world=this;
this.m_controllerCount++;
return b
};
u.prototype.RemoveController=function(b){
b.m_prev&&(b.m_prev.m_next=
b.m_next);
b.m_next&&(b.m_next.m_prev=b.m_prev);
this.m_controllerList==b&&(this.m_controllerList=b.m_next);
this.m_controllerCount--
};
u.prototype.CreateController=function(b){
if(b.m_world!=this)throw Error("Controller can only be a member of one world");
b.m_next=this.m_controllerList;
b.m_prev=null;
this.m_controllerList&&(this.m_controllerList.m_prev=b);
this.m_controllerList=b;
++this.m_controllerCount;
b.m_world=this;
return b
};
u.prototype.DestroyController=function(b){
b.Clear();
b.m_next&&(b.m_next.m_prev=
b.m_prev);
b.m_prev&&(b.m_prev.m_next=b.m_next);
b==this.m_controllerList&&(this.m_controllerList=b.m_next);
--this.m_controllerCount
};
u.prototype.SetWarmStarting=function(b){
u.m_warmStarting=b
};
u.prototype.SetContinuousPhysics=function(b){
u.m_continuousPhysics=b
};
u.prototype.GetBodyCount=function(){
return this.m_bodyCount
};
u.prototype.GetJointCount=function(){
return this.m_jointCount
};
u.prototype.GetContactCount=function(){
return this.m_contactCount
};
u.prototype.SetGravity=function(b){
this.m_gravity=
b
};
u.prototype.GetGravity=function(){
return this.m_gravity
};
u.prototype.GetGroundBody=function(){
return this.m_groundBody
};
u.prototype.Step=function(b,c,d){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===d&&(d=0);
this.m_flags&u.e_newFixture&&(this.m_contactManager.FindNewContacts(),this.m_flags&=~u.e_newFixture);
this.m_flags|=u.e_locked;
var m=u.s_timestep2;
m.dt=b;
m.velocityIterations=c;
m.positionIterations=d;
m.inv_dt=0<b?1/b:0;
m.dtRatio=this.m_inv_dt0*b;
m.warmStarting=u.m_warmStarting;
this.m_contactManager.Collide();

0<m.dt&&this.Solve(m);
u.m_continuousPhysics&&0<m.dt&&this.SolveTOI(m);
0<m.dt&&(this.m_inv_dt0=m.inv_dt);
this.m_flags&=~u.e_locked
};
u.prototype.ClearForces=function(){
for(var b=this.m_bodyList;
b;
b=b.m_next)b.m_force.SetZero(),b.m_torque=0
};
u.prototype.DrawDebugData=function(){
if(null!=this.m_debugDraw){
this.m_debugDraw.m_sprite.graphics.clear();
var b=this.m_debugDraw.GetFlags(),c,d,m;
new g;
new g;
new g;
var z;
new t;
new t;
new g;
new g;
new g;
new g;
var n=new f(0,0,0);
if(b&K.e_shapeBit)for(c=this.m_bodyList;
c;
c=
c.m_next){
z=c.m_xf;
for(d=c.GetFixtureList();
d;
d=d.m_next)m=d.GetShape(),!1==c.IsActive()?n.Set(0.5,0.5,0.3):c.GetType()==r.b2_staticBody?n.Set(0.5,0.9,0.5):c.GetType()==r.b2_kinematicBody?n.Set(0.5,0.5,0.9):!1==c.IsAwake()?n.Set(0.6,0.6,0.6):n.Set(0.9,0.7,0.7),this.DrawShape(m,z,n)
}if(b&K.e_jointBit)for(c=this.m_jointList;
c;
c=c.m_next)this.DrawJoint(c);
if(b&K.e_controllerBit)for(c=this.m_controllerList;
c;
c=c.m_next)c.Draw(this.m_debugDraw);
if(b&K.e_pairBit){
n.Set(0.3,0.9,0.9);
for(c=this.m_contactManager.m_contactList;
c;
c=
c.GetNext())m=c.GetFixtureA(),d=c.GetFixtureB(),m=m.GetAABB().GetCenter(),d=d.GetAABB().GetCenter(),this.m_debugDraw.DrawSegment(m,d,n)
}if(b&K.e_aabbBit){
m=this.m_contactManager.m_broadPhase;
z=[new g,new g,new g,new g];
for(c=this.m_bodyList;
c;
c=c.GetNext())if(!1!=c.IsActive())for(d=c.GetFixtureList();
d;
d=d.GetNext()){
var H=m.GetFatAABB(d.m_proxy);
z[0].Set(H.lowerBound.x,H.lowerBound.y);
z[1].Set(H.upperBound.x,H.lowerBound.y);
z[2].Set(H.upperBound.x,H.upperBound.y);
z[3].Set(H.lowerBound.x,H.upperBound.y);

this.m_debugDraw.DrawPolygon(z,4,n)
}
}if(b&K.e_centerOfMassBit)for(c=this.m_bodyList;
c;
c=c.m_next)z=u.s_xf,z.R=c.m_xf.R,z.position=c.GetWorldCenter(),this.m_debugDraw.DrawTransform(z)
}
};
u.prototype.QueryAABB=function(b,c){
var d=this.m_contactManager.m_broadPhase;
d.Query(function(c){
return b(d.GetUserData(c))
},c)
};
u.prototype.QueryShape=function(b,c,m){
void 0===m&&(m=null);
null==m&&(m=new d,m.SetIdentity());
var f=this.m_contactManager.m_broadPhase,g=new t;
c.ComputeAABB(g,m);
f.Query(function(d){
d=f.GetUserData(d)instanceof
T?f.GetUserData(d):null;
return N.TestOverlap(c,m,d.GetShape(),d.GetBody().GetTransform())?b(d):!0
},g)
};
u.prototype.QueryPoint=function(b,c){
var d=this.m_contactManager.m_broadPhase,m=new t;
m.lowerBound.Set(c.x-n.b2_linearSlop,c.y-n.b2_linearSlop);
m.upperBound.Set(c.x+n.b2_linearSlop,c.y+n.b2_linearSlop);
d.Query(function(m){
m=d.GetUserData(m)instanceof T?d.GetUserData(m):null;
return m.TestPoint(c)?b(m):!0
},m)
};
u.prototype.RayCast=function(b,c,d){
var m=this.m_contactManager.m_broadPhase,f=new I,u=new C(c,
d);
m.RayCast(function(u,z){
var n=m.GetUserData(z),n=n instanceof T?n:null;
if(n.RayCast(f,u)){
var l=f.fraction,H=new g((1-l)*c.x+l*d.x,(1-l)*c.y+l*d.y);
return b(n,H,f.normal,l)
}return u.maxFraction
},u)
};
u.prototype.RayCastOne=function(b,c){
var d;
this.RayCast(function(b,c,e,m){
void 0===m&&(m=0);
d=b;
return m
},b,c);
return d
};
u.prototype.RayCastAll=function(b,c){
var d=new Vector;
this.RayCast(function(b){
d[d.length]=b;
return 1
},b,c);
return d
};
u.prototype.GetBodyList=function(){
return this.m_bodyList
};
u.prototype.GetJointList=
function(){
return this.m_jointList
};
u.prototype.GetContactList=function(){
return this.m_contactList
};
u.prototype.IsLocked=function(){
return 0<(this.m_flags&u.e_locked)
};
u.prototype.Solve=function(b){
for(var c,d=this.m_controllerList;
d;
d=d.m_next)d.Step(b);
d=this.m_island;
d.Initialize(this.m_bodyCount,this.m_contactCount,this.m_jointCount,null,this.m_contactManager.m_contactListener,this.m_contactSolver);
for(c=this.m_bodyList;
c;
c=c.m_next)c.m_flags&=~r.e_islandFlag;
for(var m=this.m_contactList;
m;
m=
m.m_next)m.m_flags&=~H.e_islandFlag;
for(m=this.m_jointList;
m;
m=m.m_next)m.m_islandFlag=!1;
parseInt(this.m_bodyCount);
for(var m=this.s_stack,f=this.m_bodyList;
f;
f=f.m_next)if(!(f.m_flags&r.e_islandFlag)&&!(!1==f.IsAwake()||!1==f.IsActive())&&f.GetType()!=r.b2_staticBody){
d.Clear();
var g=0;
m[g++]=f;
for(f.m_flags|=r.e_islandFlag;
0<g;
)if(c=m[--g],d.AddBody(c),!1==c.IsAwake()&&c.SetAwake(!0),c.GetType()!=r.b2_staticBody){
for(var u,z=c.m_contactList;
z;
z=z.next)if(!(z.contact.m_flags&H.e_islandFlag)&&!(!0==
z.contact.IsSensor()||!1==z.contact.IsEnabled()||!1==z.contact.IsTouching()))d.AddContact(z.contact),z.contact.m_flags|=H.e_islandFlag,u=z.other,u.m_flags&r.e_islandFlag||(m[g++]=u,u.m_flags|=r.e_islandFlag);
for(c=c.m_jointList;
c;
c=c.next)!0!=c.joint.m_islandFlag&&(u=c.other,!1!=u.IsActive()&&(d.AddJoint(c.joint),c.joint.m_islandFlag=!0,u.m_flags&r.e_islandFlag||(m[g++]=u,u.m_flags|=r.e_islandFlag)))
}d.Solve(b,this.m_gravity,this.m_allowSleep);
for(g=0;
g<d.m_bodyCount;
++g)c=d.m_bodies[g],c.GetType()==
r.b2_staticBody&&(c.m_flags&=~r.e_islandFlag)
}for(g=0;
g<m.length&&m[g];
++g)m[g]=null;
for(c=this.m_bodyList;
c;
c=c.m_next)!1==c.IsAwake()||!1==c.IsActive()||c.GetType()!=r.b2_staticBody&&c.SynchronizeFixtures();
this.m_contactManager.FindNewContacts()
};
u.prototype.SolveTOI=function(b){
var c,d,m,f=this.m_island;
f.Initialize(this.m_bodyCount,n.b2_maxTOIContactsPerIsland,n.b2_maxTOIJointsPerIsland,null,this.m_contactManager.m_contactListener,this.m_contactSolver);
var g=u.s_queue;
for(c=this.m_bodyList;
c;
c=
c.m_next)c.m_flags&=~r.e_islandFlag,c.m_sweep.t0=0;
for(m=this.m_contactList;
m;
m=m.m_next)m.m_flags&=~(H.e_toiFlag|H.e_islandFlag);
for(m=this.m_jointList;
m;
m=m.m_next)m.m_islandFlag=!1;
for(;
){
var z=null,G=1;
for(m=this.m_contactList;
m;
m=m.m_next)if(!(!0==m.IsSensor()||!1==m.IsEnabled()||!1==m.IsContinuous())){
if(m.m_flags&H.e_toiFlag)c=m.m_toi;
else{
c=m.m_fixtureA;
d=m.m_fixtureB;
c=c.m_body;
d=d.m_body;
if((c.GetType()!=r.b2_dynamicBody||!1==c.IsAwake())&&(d.GetType()!=r.b2_dynamicBody||!1==d.IsAwake()))continue;

var L=c.m_sweep.t0;
c.m_sweep.t0<d.m_sweep.t0?(L=d.m_sweep.t0,c.m_sweep.Advance(L)):d.m_sweep.t0<c.m_sweep.t0&&(L=c.m_sweep.t0,d.m_sweep.Advance(L));
c=m.ComputeTOI(c.m_sweep,d.m_sweep);
n.b2Assert(0<=c&&1>=c);
0<c&&1>c&&(c=(1-c)*L+c,1<c&&(c=1));
m.m_toi=c;
m.m_flags|=H.e_toiFlag
}Number.MIN_VALUE<c&&c<G&&(z=m,G=c)
}if(null==z||1-100*Number.MIN_VALUE<G)break;
c=z.m_fixtureA;
d=z.m_fixtureB;
c=c.m_body;
d=d.m_body;
u.s_backupA.Set(c.m_sweep);
u.s_backupB.Set(d.m_sweep);
c.Advance(G);
d.Advance(G);
z.Update(this.m_contactManager.m_contactListener);

z.m_flags&=~H.e_toiFlag;
if(!0==z.IsSensor()||!1==z.IsEnabled())c.m_sweep.Set(u.s_backupA),d.m_sweep.Set(u.s_backupB),c.SynchronizeTransform(),d.SynchronizeTransform();
else if(!1!=z.IsTouching()){
c.GetType()!=r.b2_dynamicBody&&(c=d);
f.Clear();
z=m=0;
g[m+z++]=c;
for(c.m_flags|=r.e_islandFlag;
0<z;
)if(c=g[m++],--z,f.AddBody(c),!1==c.IsAwake()&&c.SetAwake(!0),c.GetType()==r.b2_dynamicBody){
for(d=c.m_contactList;
d&&f.m_contactCount!=f.m_contactCapacity;
d=d.next)if(!(d.contact.m_flags&H.e_islandFlag)&&!(!0==
d.contact.IsSensor()||!1==d.contact.IsEnabled()||!1==d.contact.IsTouching()))f.AddContact(d.contact),d.contact.m_flags|=H.e_islandFlag,L=d.other,L.m_flags&r.e_islandFlag||(L.GetType()!=r.b2_staticBody&&(L.Advance(G),L.SetAwake(!0)),g[m+z]=L,++z,L.m_flags|=r.e_islandFlag);
for(c=c.m_jointList;
c;
c=c.next)f.m_jointCount!=f.m_jointCapacity&&!0!=c.joint.m_islandFlag&&(L=c.other,!1!=L.IsActive()&&(f.AddJoint(c.joint),c.joint.m_islandFlag=!0,L.m_flags&r.e_islandFlag||(L.GetType()!=r.b2_staticBody&&(L.Advance(G),
L.SetAwake(!0)),g[m+z]=L,++z,L.m_flags|=r.e_islandFlag)))
}m=u.s_timestep;
m.warmStarting=!1;
m.dt=(1-G)*b.dt;
m.inv_dt=1/m.dt;
m.dtRatio=0;
m.velocityIterations=b.velocityIterations;
m.positionIterations=b.positionIterations;
f.SolveTOI(m);
for(G=G=0;
G<f.m_bodyCount;
++G)if(c=f.m_bodies[G],c.m_flags&=~r.e_islandFlag,!1!=c.IsAwake()&&c.GetType()==r.b2_dynamicBody){
c.SynchronizeFixtures();
for(d=c.m_contactList;
d;
d=d.next)d.contact.m_flags&=~H.e_toiFlag
}for(G=0;
G<f.m_contactCount;
++G)m=f.m_contacts[G],m.m_flags&=
~(H.e_toiFlag|H.e_islandFlag);
for(G=0;
G<f.m_jointCount;
++G)m=f.m_joints[G],m.m_islandFlag=!1;
this.m_contactManager.FindNewContacts()
}
}
};
u.prototype.DrawJoint=function(b){
var c=b.GetBodyA(),d=b.GetBodyB(),m=c.m_xf.position,f=d.m_xf.position,g=b.GetAnchorA(),z=b.GetAnchorB(),n=u.s_jointColor;
switch(b.m_type){
case G.e_distanceJoint:this.m_debugDraw.DrawSegment(g,z,n);
break;
case G.e_pulleyJoint:c=b instanceof W?b:null;
b=c.GetGroundAnchorA();
c=c.GetGroundAnchorB();
this.m_debugDraw.DrawSegment(b,g,n);
this.m_debugDraw.DrawSegment(c,
z,n);
this.m_debugDraw.DrawSegment(b,c,n);
break;
case G.e_mouseJoint:this.m_debugDraw.DrawSegment(g,z,n);
break;
default:c!=this.m_groundBody&&this.m_debugDraw.DrawSegment(m,g,n),this.m_debugDraw.DrawSegment(g,z,n),d!=this.m_groundBody&&this.m_debugDraw.DrawSegment(f,z,n)
}
};
u.prototype.DrawShape=function(c,d,m){
switch(c.m_type){
case N.e_circleShape:var f=c instanceof D?c:null;
this.m_debugDraw.DrawSolidCircle(b.MulX(d,f.m_p),f.m_radius,d.R.col1,m);
break;
case N.e_polygonShape:f=c instanceof O?c:null;
c=
parseInt(f.GetVertexCount());
for(var g=f.GetVertices(),u=new Vector(c),f=0;
f<c;
++f)u[f]=b.MulX(d,g[f]);
this.m_debugDraw.DrawSolidPolygon(u,c,m);
break;
case N.e_edgeShape:f=c instanceof B?c:null,this.m_debugDraw.DrawSegment(b.MulX(d,f.GetVertex1()),b.MulX(d,f.GetVertex2()),m)
}
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.b2World.s_timestep2=new m;
Box2D.Dynamics.b2World.s_xf=new d;
Box2D.Dynamics.b2World.s_backupA=new c;
Box2D.Dynamics.b2World.s_backupB=new c;
Box2D.Dynamics.b2World.s_timestep=new m;

Box2D.Dynamics.b2World.s_queue=new Vector;
Box2D.Dynamics.b2World.s_jointColor=new f(0.5,0.8,0.8);
Box2D.Dynamics.b2World.e_newFixture=1;
Box2D.Dynamics.b2World.e_locked=2
})
})();

(function(){
var b=Box2D.Collision.Shapes.b2CircleShape,c=Box2D.Collision.Shapes.b2EdgeShape,d=Box2D.Collision.Shapes.b2PolygonShape,g=Box2D.Collision.Shapes.b2Shape,f=Box2D.Dynamics.Contacts.b2CircleContact,n=Box2D.Dynamics.Contacts.b2Contact,t=Box2D.Dynamics.Contacts.b2ContactConstraint,v=Box2D.Dynamics.Contacts.b2ContactConstraintPoint,x=Box2D.Dynamics.Contacts.b2ContactEdge,C=Box2D.Dynamics.Contacts.b2ContactFactory,I=Box2D.Dynamics.Contacts.b2ContactRegister,D=Box2D.Dynamics.Contacts.b2ContactResult,
B=Box2D.Dynamics.Contacts.b2ContactSolver,A=Box2D.Dynamics.Contacts.b2EdgeAndCircleContact,O=Box2D.Dynamics.Contacts.b2NullContact,N=Box2D.Dynamics.Contacts.b2PolyAndCircleContact,r=Box2D.Dynamics.Contacts.b2PolyAndEdgeContact,J=Box2D.Dynamics.Contacts.b2PolygonContact,M=Box2D.Dynamics.Contacts.b2PositionSolverManifold,P=Box2D.Dynamics.b2Body,S=Box2D.Dynamics.b2TimeStep,U=Box2D.Common.b2Settings,K=Box2D.Common.Math.b2Mat22,Y=Box2D.Common.Math.b2Math,Q=Box2D.Common.Math.b2Vec2,T=Box2D.Collision.b2Collision,
aa=Box2D.Collision.b2ContactID,V=Box2D.Collision.b2Manifold,m=Box2D.Collision.b2TimeOfImpact,u=Box2D.Collision.b2TOIInput,H=Box2D.Collision.b2WorldManifold;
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
T.CollideCircles(this.m_manifold,this.m_fixtureA.GetShape()instanceof b?this.m_fixtureA.GetShape():null,c.m_xf,this.m_fixtureB.GetShape()instanceof b?this.m_fixtureB.GetShape():null,d.m_xf)
};
n.b2Contact=function(){
this.m_nodeA=new x;
this.m_nodeB=new x;
this.m_manifold=new V;
this.m_oldManifold=new V
};
n.prototype.GetManifold=function(){
return this.m_manifold
};
n.prototype.GetWorldManifold=function(b){
var c=this.m_fixtureA.GetBody(),
d=this.m_fixtureB.GetBody(),m=this.m_fixtureA.GetShape(),e=this.m_fixtureB.GetShape();
b.Initialize(this.m_manifold,c.GetTransform(),m.m_radius,d.GetTransform(),e.m_radius)
};
n.prototype.IsTouching=function(){
return(this.m_flags&n.e_touchingFlag)==n.e_touchingFlag
};
n.prototype.IsContinuous=function(){
return(this.m_flags&n.e_continuousFlag)==n.e_continuousFlag
};
n.prototype.SetSensor=function(b){
this.m_flags=b?this.m_flags|n.e_sensorFlag:this.m_flags&~n.e_sensorFlag
};
n.prototype.IsSensor=function(){
return(this.m_flags&
n.e_sensorFlag)==n.e_sensorFlag
};
n.prototype.SetEnabled=function(b){
this.m_flags=b?this.m_flags|n.e_enabledFlag:this.m_flags&~n.e_enabledFlag
};
n.prototype.IsEnabled=function(){
return(this.m_flags&n.e_enabledFlag)==n.e_enabledFlag
};
n.prototype.GetNext=function(){
return this.m_next
};
n.prototype.GetFixtureA=function(){
return this.m_fixtureA
};
n.prototype.GetFixtureB=function(){
return this.m_fixtureB
};
n.prototype.FlagForFiltering=function(){
this.m_flags|=n.e_filterFlag
};
n.prototype.b2Contact=function(){

};

n.prototype.Reset=function(b,c){
void 0===b&&(b=null);
void 0===c&&(c=null);
this.m_flags=n.e_enabledFlag;
if(!b||!c)this.m_fixtureB=this.m_fixtureA=null;
else{
if(b.IsSensor()||c.IsSensor())this.m_flags|=n.e_sensorFlag;
var d=b.GetBody(),m=c.GetBody();
if(d.GetType()!=P.b2_dynamicBody||d.IsBullet()||m.GetType()!=P.b2_dynamicBody||m.IsBullet())this.m_flags|=n.e_continuousFlag;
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
n.prototype.Update=function(b){
var c=this.m_oldManifold;
this.m_oldManifold=this.m_manifold;
this.m_manifold=c;
this.m_flags|=n.e_enabledFlag;
var d=!1,c=(this.m_flags&n.e_touchingFlag)==n.e_touchingFlag,m=this.m_fixtureA.m_body,e=this.m_fixtureB.m_body,f=this.m_fixtureA.m_aabb.TestOverlap(this.m_fixtureB.m_aabb);
if(this.m_flags&n.e_sensorFlag)f&&(d=this.m_fixtureA.GetShape(),
f=this.m_fixtureB.GetShape(),m=m.GetTransform(),e=e.GetTransform(),d=g.TestOverlap(d,m,f,e)),this.m_manifold.m_pointCount=0;
else{
this.m_flags=m.GetType()!=P.b2_dynamicBody||m.IsBullet()||e.GetType()!=P.b2_dynamicBody||e.IsBullet()?this.m_flags|n.e_continuousFlag:this.m_flags&~n.e_continuousFlag;
if(f){
this.Evaluate();
d=0<this.m_manifold.m_pointCount;
for(f=0;
f<this.m_manifold.m_pointCount;
++f){
var u=this.m_manifold.m_points[f];
u.m_normalImpulse=0;
u.m_tangentImpulse=0;
for(var q=u.m_id,H=0;
H<this.m_oldManifold.m_pointCount;
++H){
var r=
this.m_oldManifold.m_points[H];
if(r.m_id.key==q.key){
u.m_normalImpulse=r.m_normalImpulse;
u.m_tangentImpulse=r.m_tangentImpulse;
break
}
}
}
}else this.m_manifold.m_pointCount=0;
d!=c&&(m.SetAwake(!0),e.SetAwake(!0))
}this.m_flags=d?this.m_flags|n.e_touchingFlag:this.m_flags&~n.e_touchingFlag;
!1==c&&!0==d&&b.BeginContact(this);
!0==c&&!1==d&&b.EndContact(this);
0==(this.m_flags&n.e_sensorFlag)&&b.PreSolve(this,this.m_oldManifold)
};
n.prototype.Evaluate=function(){

};
n.prototype.ComputeTOI=function(b,c){
n.s_input.proxyA.Set(this.m_fixtureA.GetShape());

n.s_input.proxyB.Set(this.m_fixtureB.GetShape());
n.s_input.sweepA=b;
n.s_input.sweepB=c;
n.s_input.tolerance=U.b2_linearSlop;
return m.TimeOfImpact(n.s_input)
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
Box2D.Dynamics.Contacts.b2Contact.s_input=new u
});
t.b2ContactConstraint=function(){
this.localPlaneNormal=new Q;
this.localPoint=new Q;
this.normal=new Q;
this.normalMass=new K;
this.K=new K
};
t.prototype.b2ContactConstraint=function(){
this.points=new Vector(U.b2_maxManifoldPoints);
for(var b=0;
b<U.b2_maxManifoldPoints;
b++)this.points[b]=new v
};
v.b2ContactConstraintPoint=function(){
this.localPoint=new Q;
this.rA=new Q;
this.rB=new Q
};
x.b2ContactEdge=function(){

};
C.b2ContactFactory=function(){

};
C.prototype.b2ContactFactory=
function(b){
this.m_allocator=b;
this.InitializeRegisters()
};
C.prototype.AddType=function(b,c,d,m){
void 0===d&&(d=0);
void 0===m&&(m=0);
this.m_registers[d][m].createFcn=b;
this.m_registers[d][m].destroyFcn=c;
this.m_registers[d][m].primary=!0;
d!=m&&(this.m_registers[m][d].createFcn=b,this.m_registers[m][d].destroyFcn=c,this.m_registers[m][d].primary=!1)
};
C.prototype.InitializeRegisters=function(){
this.m_registers=new Vector(g.e_shapeTypeCount);
for(var b=0;
b<g.e_shapeTypeCount;
b++){
this.m_registers[b]=
new Vector(g.e_shapeTypeCount);
for(var c=0;
c<g.e_shapeTypeCount;
c++)this.m_registers[b][c]=new I
}this.AddType(f.Create,f.Destroy,g.e_circleShape,g.e_circleShape);
this.AddType(N.Create,N.Destroy,g.e_polygonShape,g.e_circleShape);
this.AddType(J.Create,J.Destroy,g.e_polygonShape,g.e_polygonShape);
this.AddType(A.Create,A.Destroy,g.e_edgeShape,g.e_circleShape);
this.AddType(r.Create,r.Destroy,g.e_polygonShape,g.e_edgeShape)
};
C.prototype.Create=function(b,c){
var d=parseInt(b.GetType()),m=parseInt(c.GetType()),
d=this.m_registers[d][m];
if(d.pool)return m=d.pool,d.pool=m.m_next,d.poolCount--,m.Reset(b,c),m;
m=d.createFcn;
return null!=m?(d.primary?(m=m(this.m_allocator),m.Reset(b,c)):(m=m(this.m_allocator),m.Reset(c,b)),m):null
};
C.prototype.Destroy=function(b){
0<b.m_manifold.m_pointCount&&(b.m_fixtureA.m_body.SetAwake(!0),b.m_fixtureB.m_body.SetAwake(!0));
var c=parseInt(b.m_fixtureA.GetType()),d=parseInt(b.m_fixtureB.GetType()),c=this.m_registers[c][d];
c.poolCount++;
b.m_next=c.pool;
c.pool=b;
c=c.destroyFcn;

c(b,this.m_allocator)
};
I.b2ContactRegister=function(){

};
D.b2ContactResult=function(){
this.position=new Q;
this.normal=new Q;
this.id=new aa
};
B.b2ContactSolver=function(){
this.m_step=new S;
this.m_constraints=new Vector
};
B.prototype.b2ContactSolver=function(){

};
B.prototype.Initialize=function(b,c,d,m){
void 0===d&&(d=0);
var e;
this.m_step.Set(b);
this.m_allocator=m;
for(this.m_constraintCount=d;
this.m_constraints.length<this.m_constraintCount;
)this.m_constraints[this.m_constraints.length]=new t;
for(b=0;
b<
d;
++b){
e=c[b];
m=e.m_fixtureA;
var f=e.m_fixtureB,g=m.m_shape.m_radius,u=f.m_shape.m_radius,n=m.m_body,H=f.m_body,r=e.GetManifold(),v=U.b2MixFriction(m.GetFriction(),f.GetFriction()),x=U.b2MixRestitution(m.GetRestitution(),f.GetRestitution()),l=n.m_linearVelocity.x,A=n.m_linearVelocity.y,D=H.m_linearVelocity.x,C=H.m_linearVelocity.y,I=n.m_angularVelocity,J=H.m_angularVelocity;
U.b2Assert(0<r.m_pointCount);
B.s_worldManifold.Initialize(r,n.m_xf,g,H.m_xf,u);
f=B.s_worldManifold.m_normal.x;
e=B.s_worldManifold.m_normal.y;

m=this.m_constraints[b];
m.bodyA=n;
m.bodyB=H;
m.manifold=r;
m.normal.x=f;
m.normal.y=e;
m.pointCount=r.m_pointCount;
m.friction=v;
m.restitution=x;
m.localPlaneNormal.x=r.m_localPlaneNormal.x;
m.localPlaneNormal.y=r.m_localPlaneNormal.y;
m.localPoint.x=r.m_localPoint.x;
m.localPoint.y=r.m_localPoint.y;
m.radius=g+u;
m.type=r.m_type;
for(g=0;
g<m.pointCount;
++g){
v=r.m_points[g];
u=m.points[g];
u.normalImpulse=v.m_normalImpulse;
u.tangentImpulse=v.m_tangentImpulse;
u.localPoint.SetV(v.m_localPoint);
var v=u.rA.x=B.s_worldManifold.m_points[g].x-
n.m_sweep.c.x,x=u.rA.y=B.s_worldManifold.m_points[g].y-n.m_sweep.c.y,M=u.rB.x=B.s_worldManifold.m_points[g].x-H.m_sweep.c.x,O=u.rB.y=B.s_worldManifold.m_points[g].y-H.m_sweep.c.y,N=v*e-x*f,K=M*e-O*f,N=N*N,K=K*K;
u.normalMass=1/(n.m_invMass+H.m_invMass+n.m_invI*N+H.m_invI*K);
var P=n.m_mass*n.m_invMass+H.m_mass*H.m_invMass,P=P+(n.m_mass*n.m_invI*N+H.m_mass*H.m_invI*K);
u.equalizedMass=1/P;
K=e;
P=-f;
N=v*P-x*K;
K=M*P-O*K;
N*=N;
K*=K;
u.tangentMass=1/(n.m_invMass+H.m_invMass+n.m_invI*N+H.m_invI*K);
u.velocityBias=
0;
v=m.normal.x*(D+-J*O-l- -I*x)+m.normal.y*(C+J*M-A-I*v);
v<-U.b2_velocityThreshold&&(u.velocityBias+=-m.restitution*v)
}2==m.pointCount&&(C=m.points[0],D=m.points[1],r=n.m_invMass,n=n.m_invI,l=H.m_invMass,H=H.m_invI,A=C.rA.x*e-C.rA.y*f,C=C.rB.x*e-C.rB.y*f,I=D.rA.x*e-D.rA.y*f,D=D.rB.x*e-D.rB.y*f,f=r+l+n*A*A+H*C*C,e=r+l+n*I*I+H*D*D,H=r+l+n*A*I+H*C*D,f*f<100*(f*e-H*H)?(m.K.col1.Set(f,H),m.K.col2.Set(H,e),m.K.GetInverse(m.normalMass)):m.pointCount=1)
}
};
B.prototype.InitVelocityConstraints=function(b){
for(var c=
0;
c<this.m_constraintCount;
++c){
var d=this.m_constraints[c],m=d.bodyA,e=d.bodyB,f=m.m_invMass,g=m.m_invI,u=e.m_invMass,n=e.m_invI,H=d.normal.x,r=d.normal.y,v=r,t=-H,l=0,x=0;
if(b.warmStarting){
x=d.pointCount;
for(l=0;
l<x;
++l){
var B=d.points[l];
B.normalImpulse*=b.dtRatio;
B.tangentImpulse*=b.dtRatio;
var A=B.normalImpulse*H+B.tangentImpulse*v,D=B.normalImpulse*r+B.tangentImpulse*t;
m.m_angularVelocity-=g*(B.rA.x*D-B.rA.y*A);
m.m_linearVelocity.x-=f*A;
m.m_linearVelocity.y-=f*D;
e.m_angularVelocity+=n*(B.rB.x*
D-B.rB.y*A);
e.m_linearVelocity.x+=u*A;
e.m_linearVelocity.y+=u*D
}
}else{
x=d.pointCount;
for(l=0;
l<x;
++l)m=d.points[l],m.normalImpulse=0,m.tangentImpulse=0
}
}
};
B.prototype.SolveVelocityConstraints=function(){
for(var b=0,c,d=0,m=0,e=0,f=0,g=0,u=0,n=0,H,r=0;
r<this.m_constraintCount;
++r){
var e=this.m_constraints[r],v=e.bodyA,t=e.bodyB,l=v.m_angularVelocity,x=t.m_angularVelocity,B=v.m_linearVelocity,A=t.m_linearVelocity,D=v.m_invMass,C=v.m_invI,I=t.m_invMass,J=t.m_invI,u=e.normal.x,M=n=e.normal.y;
H=-u;
g=e.friction;

for(b=0;
b<e.pointCount;
b++)c=e.points[b],d=A.x-x*c.rB.y-B.x+l*c.rA.y,m=A.y+x*c.rB.x-B.y-l*c.rA.x,d=d*M+m*H,d=c.tangentMass*-d,m=g*c.normalImpulse,m=Y.Clamp(c.tangentImpulse+d,-m,m),d=m-c.tangentImpulse,f=d*M,d*=H,B.x-=D*f,B.y-=D*d,l-=C*(c.rA.x*d-c.rA.y*f),A.x+=I*f,A.y+=I*d,x+=J*(c.rB.x*d-c.rB.y*f),c.tangentImpulse=m;
parseInt(e.pointCount);
if(1==e.pointCount)c=e.points[0],d=A.x+-x*c.rB.y-B.x- -l*c.rA.y,m=A.y+x*c.rB.x-B.y-l*c.rA.x,e=d*u+m*n,d=-c.normalMass*(e-c.velocityBias),m=c.normalImpulse+d,m=0<
m?m:0,d=m-c.normalImpulse,f=d*u,d*=n,B.x-=D*f,B.y-=D*d,l-=C*(c.rA.x*d-c.rA.y*f),A.x+=I*f,A.y+=I*d,x+=J*(c.rB.x*d-c.rB.y*f),c.normalImpulse=m;
else{
c=e.points[0];
var b=e.points[1],d=c.normalImpulse,g=b.normalImpulse,K=(A.x-x*c.rB.y-B.x+l*c.rA.y)*u+(A.y+x*c.rB.x-B.y-l*c.rA.x)*n,N=(A.x-x*b.rB.y-B.x+l*b.rA.y)*u+(A.y+x*b.rB.x-B.y-l*b.rA.x)*n,m=K-c.velocityBias,f=N-b.velocityBias;
H=e.K;
m-=H.col1.x*d+H.col2.x*g;
for(f-=H.col1.y*d+H.col2.y*g;
){
H=e.normalMass;
M=-(H.col1.x*m+H.col2.x*f);
H=-(H.col1.y*m+H.col2.y*
f);
if(0<=M&&0<=H){
d=M-d;
g=H-g;
e=d*u;
d*=n;
u*=g;
n*=g;
B.x-=D*(e+u);
B.y-=D*(d+n);
l-=C*(c.rA.x*d-c.rA.y*e+b.rA.x*n-b.rA.y*u);
A.x+=I*(e+u);
A.y+=I*(d+n);
x+=J*(c.rB.x*d-c.rB.y*e+b.rB.x*n-b.rB.y*u);
c.normalImpulse=M;
b.normalImpulse=H;
break
}M=-c.normalMass*m;
H=0;
N=e.K.col1.y*M+f;
if(0<=M&&0<=N){
d=M-d;
g=H-g;
e=d*u;
d*=n;
u*=g;
n*=g;
B.x-=D*(e+u);
B.y-=D*(d+n);
l-=C*(c.rA.x*d-c.rA.y*e+b.rA.x*n-b.rA.y*u);
A.x+=I*(e+u);
A.y+=I*(d+n);
x+=J*(c.rB.x*d-c.rB.y*e+b.rB.x*n-b.rB.y*u);
c.normalImpulse=M;
b.normalImpulse=H;
break
}M=0;

H=-b.normalMass*f;
K=e.K.col2.x*H+m;
if(0<=H&&0<=K){
d=M-d;
g=H-g;
e=d*u;
d*=n;
u*=g;
n*=g;
B.x-=D*(e+u);
B.y-=D*(d+n);
l-=C*(c.rA.x*d-c.rA.y*e+b.rA.x*n-b.rA.y*u);
A.x+=I*(e+u);
A.y+=I*(d+n);
x+=J*(c.rB.x*d-c.rB.y*e+b.rB.x*n-b.rB.y*u);
c.normalImpulse=M;
b.normalImpulse=H;
break
}H=M=0;
K=m;
N=f;
if(0<=K&&0<=N){
d=M-d;
g=H-g;
e=d*u;
d*=n;
u*=g;
n*=g;
B.x-=D*(e+u);
B.y-=D*(d+n);
l-=C*(c.rA.x*d-c.rA.y*e+b.rA.x*n-b.rA.y*u);
A.x+=I*(e+u);
A.y+=I*(d+n);
x+=J*(c.rB.x*d-c.rB.y*e+b.rB.x*n-b.rB.y*u);
c.normalImpulse=M;
b.normalImpulse=H;
break
}break
}
}v.m_angularVelocity=
l;
t.m_angularVelocity=x
}
};
B.prototype.FinalizeVelocityConstraints=function(){
for(var b=0;
b<this.m_constraintCount;
++b)for(var c=this.m_constraints[b],d=c.manifold,m=0;
m<c.pointCount;
++m){
var e=d.m_points[m],f=c.points[m];
e.m_normalImpulse=f.normalImpulse;
e.m_tangentImpulse=f.tangentImpulse
}
};
B.prototype.SolvePositionConstraints=function(b){
void 0===b&&(b=0);
for(var c=0,d=0;
d<this.m_constraintCount;
d++){
var m=this.m_constraints[d],e=m.bodyA,f=m.bodyB,g=e.m_mass*e.m_invMass,u=e.m_mass*e.m_invI,n=f.m_mass*
f.m_invMass,H=f.m_mass*f.m_invI;
B.s_psm.Initialize(m);
for(var r=B.s_psm.m_normal,v=0;
v<m.pointCount;
v++){
var t=m.points[v],l=B.s_psm.m_points[v],x=B.s_psm.m_separations[v],A=l.x-e.m_sweep.c.x,D=l.y-e.m_sweep.c.y,C=l.x-f.m_sweep.c.x,l=l.y-f.m_sweep.c.y,c=c<x?c:x,x=Y.Clamp(b*(x+U.b2_linearSlop),-U.b2_maxLinearCorrection,0),x=-t.equalizedMass*x,t=x*r.x,x=x*r.y;
e.m_sweep.c.x-=g*t;
e.m_sweep.c.y-=g*x;
e.m_sweep.a-=u*(A*x-D*t);
e.SynchronizeTransform();
f.m_sweep.c.x+=n*t;
f.m_sweep.c.y+=n*x;
f.m_sweep.a+=H*
(C*x-l*t);
f.SynchronizeTransform()
}
}return c>-1.5*U.b2_linearSlop
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.Contacts.b2ContactSolver.s_worldManifold=new H;
Box2D.Dynamics.Contacts.b2ContactSolver.s_psm=new M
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
var d=this.m_fixtureA.GetBody(),m=this.m_fixtureB.GetBody();
this.b2CollideEdgeAndCircle(this.m_manifold,this.m_fixtureA.GetShape()instanceof c?this.m_fixtureA.GetShape():null,d.m_xf,this.m_fixtureB.GetShape()instanceof b?this.m_fixtureB.GetShape():null,m.m_xf)
};
A.prototype.b2CollideEdgeAndCircle=function(){

};
Box2D.inherit(O,Box2D.Dynamics.Contacts.b2Contact);
O.prototype.__super=Box2D.Dynamics.Contacts.b2Contact.prototype;

O.b2NullContact=function(){
Box2D.Dynamics.Contacts.b2Contact.b2Contact.apply(this,arguments)
};
O.prototype.b2NullContact=function(){
this.__super.b2Contact.call(this)
};
O.prototype.Evaluate=function(){

};
Box2D.inherit(N,Box2D.Dynamics.Contacts.b2Contact);
N.prototype.__super=Box2D.Dynamics.Contacts.b2Contact.prototype;
N.b2PolyAndCircleContact=function(){
Box2D.Dynamics.Contacts.b2Contact.b2Contact.apply(this,arguments)
};
N.Create=function(){
return new N
};
N.Destroy=function(){

};
N.prototype.Reset=function(b,
c){
this.__super.Reset.call(this,b,c);
U.b2Assert(b.GetType()==g.e_polygonShape);
U.b2Assert(c.GetType()==g.e_circleShape)
};
N.prototype.Evaluate=function(){
var c=this.m_fixtureA.m_body,m=this.m_fixtureB.m_body;
T.CollidePolygonAndCircle(this.m_manifold,this.m_fixtureA.GetShape()instanceof d?this.m_fixtureA.GetShape():null,c.m_xf,this.m_fixtureB.GetShape()instanceof b?this.m_fixtureB.GetShape():null,m.m_xf)
};
Box2D.inherit(r,Box2D.Dynamics.Contacts.b2Contact);
r.prototype.__super=Box2D.Dynamics.Contacts.b2Contact.prototype;

r.b2PolyAndEdgeContact=function(){
Box2D.Dynamics.Contacts.b2Contact.b2Contact.apply(this,arguments)
};
r.Create=function(){
return new r
};
r.Destroy=function(){

};
r.prototype.Reset=function(b,c){
this.__super.Reset.call(this,b,c);
U.b2Assert(b.GetType()==g.e_polygonShape);
U.b2Assert(c.GetType()==g.e_edgeShape)
};
r.prototype.Evaluate=function(){
var b=this.m_fixtureA.GetBody(),m=this.m_fixtureB.GetBody();
this.b2CollidePolyAndEdge(this.m_manifold,this.m_fixtureA.GetShape()instanceof d?this.m_fixtureA.GetShape():
null,b.m_xf,this.m_fixtureB.GetShape()instanceof c?this.m_fixtureB.GetShape():null,m.m_xf)
};
r.prototype.b2CollidePolyAndEdge=function(){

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
T.CollidePolygons(this.m_manifold,this.m_fixtureA.GetShape()instanceof d?this.m_fixtureA.GetShape():null,b.m_xf,this.m_fixtureB.GetShape()instanceof d?this.m_fixtureB.GetShape():null,c.m_xf)
};
M.b2PositionSolverManifold=function(){

};
M.prototype.b2PositionSolverManifold=function(){
this.m_normal=new Q;
this.m_separations=new Vector_a2j_Number(U.b2_maxManifoldPoints);
this.m_points=new Vector(U.b2_maxManifoldPoints);
for(var b=0;
b<U.b2_maxManifoldPoints;
b++)this.m_points[b]=
new Q
};
M.prototype.Initialize=function(b){
U.b2Assert(0<b.pointCount);
var c=0,d=0,m=0,e,f=0,g=0;
switch(b.type){
case V.e_circles:e=b.bodyA.m_xf.R;
m=b.localPoint;
c=b.bodyA.m_xf.position.x+(e.col1.x*m.x+e.col2.x*m.y);
d=b.bodyA.m_xf.position.y+(e.col1.y*m.x+e.col2.y*m.y);
e=b.bodyB.m_xf.R;
m=b.points[0].localPoint;
f=b.bodyB.m_xf.position.x+(e.col1.x*m.x+e.col2.x*m.y);
e=b.bodyB.m_xf.position.y+(e.col1.y*m.x+e.col2.y*m.y);
var m=f-c,g=e-d,u=m*m+g*g;
u>Number.MIN_VALUE*Number.MIN_VALUE?(u=Math.sqrt(u),this.m_normal.x=
m/u,this.m_normal.y=g/u):(this.m_normal.x=1,this.m_normal.y=0);
this.m_points[0].x=0.5*(c+f);
this.m_points[0].y=0.5*(d+e);
this.m_separations[0]=m*this.m_normal.x+g*this.m_normal.y-b.radius;
break;
case V.e_faceA:e=b.bodyA.m_xf.R;
m=b.localPlaneNormal;
this.m_normal.x=e.col1.x*m.x+e.col2.x*m.y;
this.m_normal.y=e.col1.y*m.x+e.col2.y*m.y;
e=b.bodyA.m_xf.R;
m=b.localPoint;
f=b.bodyA.m_xf.position.x+(e.col1.x*m.x+e.col2.x*m.y);
g=b.bodyA.m_xf.position.y+(e.col1.y*m.x+e.col2.y*m.y);
e=b.bodyB.m_xf.R;
for(c=0;
c<b.pointCount;
++c)m=
b.points[c].localPoint,d=b.bodyB.m_xf.position.x+(e.col1.x*m.x+e.col2.x*m.y),m=b.bodyB.m_xf.position.y+(e.col1.y*m.x+e.col2.y*m.y),this.m_separations[c]=(d-f)*this.m_normal.x+(m-g)*this.m_normal.y-b.radius,this.m_points[c].x=d,this.m_points[c].y=m;
break;
case V.e_faceB:e=b.bodyB.m_xf.R;
m=b.localPlaneNormal;
this.m_normal.x=e.col1.x*m.x+e.col2.x*m.y;
this.m_normal.y=e.col1.y*m.x+e.col2.y*m.y;
e=b.bodyB.m_xf.R;
m=b.localPoint;
f=b.bodyB.m_xf.position.x+(e.col1.x*m.x+e.col2.x*m.y);
g=b.bodyB.m_xf.position.y+
(e.col1.y*m.x+e.col2.y*m.y);
e=b.bodyA.m_xf.R;
for(c=0;
c<b.pointCount;
++c)m=b.points[c].localPoint,d=b.bodyA.m_xf.position.x+(e.col1.x*m.x+e.col2.x*m.y),m=b.bodyA.m_xf.position.y+(e.col1.y*m.x+e.col2.y*m.y),this.m_separations[c]=(d-f)*this.m_normal.x+(m-g)*this.m_normal.y-b.radius,this.m_points[c].Set(d,m);
this.m_normal.x*=-1;
this.m_normal.y*=-1
}
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.Contacts.b2PositionSolverManifold.circlePointA=new Q;
Box2D.Dynamics.Contacts.b2PositionSolverManifold.circlePointB=
new Q
})
})();

(function(){
var b=Box2D.Common.Math.b2Mat22,c=Box2D.Common.Math.b2Math,d=Box2D.Common.Math.b2Vec2,g=Box2D.Common.b2Color,f=Box2D.Dynamics.Controllers.b2BuoyancyController,n=Box2D.Dynamics.Controllers.b2ConstantAccelController,t=Box2D.Dynamics.Controllers.b2ConstantForceController,v=Box2D.Dynamics.Controllers.b2Controller,x=Box2D.Dynamics.Controllers.b2ControllerEdge,C=Box2D.Dynamics.Controllers.b2GravityController,I=Box2D.Dynamics.Controllers.b2TensorDampingController;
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
for(var f=new d,g=new d,n=0,r=0,t=c.GetFixtureList();
t;
t=t.GetNext()){
var v=new d,x=t.GetShape().ComputeSubmergedArea(this.normal,this.offset,c.GetTransform(),v),n=n+x;
f.x+=x*v.x;
f.y+=x*v.y;
var C=0,C=1,r=r+x*C;
g.x+=x*v.x*C;
g.y+=x*v.y*C
}f.x/=n;
f.y/=n;
g.x/=r;
g.y/=r;
n<Number.MIN_VALUE||(r=this.gravity.GetNegative(),r.Multiply(this.density*n),c.ApplyForce(r,g),g=c.GetLinearVelocityFromWorldPoint(f),g.Subtract(this.velocity),g.Multiply(-this.linearDrag*n),c.ApplyForce(g,
f),c.ApplyTorque(-c.GetInertia()/c.GetMass()*n*c.GetAngularVelocity()*this.angularDrag))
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
var n=new g(0,0,1);
b.DrawSegment(c,f,n)
};
Box2D.inherit(n,Box2D.Dynamics.Controllers.b2Controller);
n.prototype.__super=Box2D.Dynamics.Controllers.b2Controller.prototype;

n.b2ConstantAccelController=function(){
Box2D.Dynamics.Controllers.b2Controller.b2Controller.apply(this,arguments);
this.A=new d(0,0)
};
n.prototype.Step=function(b){
b=new d(this.A.x*b.dt,this.A.y*b.dt);
for(var c=this.m_bodyList;
c;
c=c.nextBody){
var f=c.body;
f.IsAwake()&&f.SetLinearVelocity(new d(f.GetLinearVelocity().x+b.x,f.GetLinearVelocity().y+b.y))
}
};
Box2D.inherit(t,Box2D.Dynamics.Controllers.b2Controller);
t.prototype.__super=Box2D.Dynamics.Controllers.b2Controller.prototype;
t.b2ConstantForceController=
function(){
Box2D.Dynamics.Controllers.b2Controller.b2Controller.apply(this,arguments);
this.F=new d(0,0)
};
t.prototype.Step=function(){
for(var b=this.m_bodyList;
b;
b=b.nextBody){
var c=b.body;
c.IsAwake()&&c.ApplyForce(this.F,c.GetWorldCenter())
}
};
v.b2Controller=function(){

};
v.prototype.Step=function(){

};
v.prototype.Draw=function(){

};
v.prototype.AddBody=function(b){
var c=new x;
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
v.prototype.RemoveBody=function(b){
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
v.prototype.Clear=function(){
for(;
this.m_bodyList;
)this.RemoveBody(this.m_bodyList.body)
};
v.prototype.GetNext=function(){
return this.m_next
};
v.prototype.GetWorld=function(){
return this.m_world
};
v.prototype.GetBodyList=function(){
return this.m_bodyList
};
x.b2ControllerEdge=function(){

};
Box2D.inherit(C,Box2D.Dynamics.Controllers.b2Controller);
C.prototype.__super=Box2D.Dynamics.Controllers.b2Controller.prototype;

C.b2GravityController=function(){
Box2D.Dynamics.Controllers.b2Controller.b2Controller.apply(this,arguments);
this.G=1;
this.invSqr=!0
};
C.prototype.Step=function(){
var b=null,c=null,f=null,g=0,n=null,r=null,v=null,t=0,x=0,C=0;
if(this.invSqr)for(b=this.m_bodyList;
b;
b=b.nextBody){
c=b.body;
f=c.GetWorldCenter();
g=c.GetMass();
for(n=this.m_bodyList;
n!=b;
n=n.nextBody)r=n.body,v=r.GetWorldCenter(),t=v.x-f.x,x=v.y-f.y,C=t*t+x*x,C<Number.MIN_VALUE||(t=new d(t,x),t.Multiply(this.G/C/Math.sqrt(C)*g*r.GetMass()),
c.IsAwake()&&c.ApplyForce(t,f),t.Multiply(-1),r.IsAwake()&&r.ApplyForce(t,v))
}else for(b=this.m_bodyList;
b;
b=b.nextBody){
c=b.body;
f=c.GetWorldCenter();
g=c.GetMass();
for(n=this.m_bodyList;
n!=b;
n=n.nextBody)r=n.body,v=r.GetWorldCenter(),t=v.x-f.x,x=v.y-f.y,C=t*t+x*x,C<Number.MIN_VALUE||(t=new d(t,x),t.Multiply(this.G/C*g*r.GetMass()),c.IsAwake()&&c.ApplyForce(t,f),t.Multiply(-1),r.IsAwake()&&r.ApplyForce(t,v))
}
};
Box2D.inherit(I,Box2D.Dynamics.Controllers.b2Controller);
I.prototype.__super=Box2D.Dynamics.Controllers.b2Controller.prototype;

I.b2TensorDampingController=function(){
Box2D.Dynamics.Controllers.b2Controller.b2Controller.apply(this,arguments);
this.T=new b;
this.maxTimestep=0
};
I.prototype.SetAxisAligned=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
this.T.col1.x=-b;
this.T.col1.y=0;
this.T.col2.x=0;
this.T.col2.y=-c;
this.maxTimestep=0<b||0<c?1/Math.max(b,c):0
};
I.prototype.Step=function(b){
b=b.dt;
if(!(b<=Number.MIN_VALUE)){
b>this.maxTimestep&&0<this.maxTimestep&&(b=this.maxTimestep);
for(var f=this.m_bodyList;
f;
f=f.nextBody){
var g=
f.body;
if(g.IsAwake()){
var n=g.GetWorldVector(c.MulMV(this.T,g.GetLocalVector(g.GetLinearVelocity())));
g.SetLinearVelocity(new d(g.GetLinearVelocity().x+n.x*b,g.GetLinearVelocity().y+n.y*b))
}
}
}
}
})();

(function(){
var b=Box2D.Common.b2Settings,c=Box2D.Common.Math.b2Mat22,d=Box2D.Common.Math.b2Mat33,g=Box2D.Common.Math.b2Math,f=Box2D.Common.Math.b2Vec2,n=Box2D.Common.Math.b2Vec3,t=Box2D.Dynamics.Joints.b2DistanceJoint,v=Box2D.Dynamics.Joints.b2DistanceJointDef,x=Box2D.Dynamics.Joints.b2FrictionJoint,C=Box2D.Dynamics.Joints.b2FrictionJointDef,I=Box2D.Dynamics.Joints.b2GearJoint,D=Box2D.Dynamics.Joints.b2GearJointDef,B=Box2D.Dynamics.Joints.b2Jacobian,A=Box2D.Dynamics.Joints.b2Joint,O=Box2D.Dynamics.Joints.b2JointDef,
N=Box2D.Dynamics.Joints.b2JointEdge,r=Box2D.Dynamics.Joints.b2LineJoint,J=Box2D.Dynamics.Joints.b2LineJointDef,M=Box2D.Dynamics.Joints.b2MouseJoint,P=Box2D.Dynamics.Joints.b2MouseJointDef,S=Box2D.Dynamics.Joints.b2PrismaticJoint,U=Box2D.Dynamics.Joints.b2PrismaticJointDef,K=Box2D.Dynamics.Joints.b2PulleyJoint,Y=Box2D.Dynamics.Joints.b2PulleyJointDef,Q=Box2D.Dynamics.Joints.b2RevoluteJoint,T=Box2D.Dynamics.Joints.b2RevoluteJointDef,aa=Box2D.Dynamics.Joints.b2WeldJoint,V=Box2D.Dynamics.Joints.b2WeldJointDef;

Box2D.inherit(t,Box2D.Dynamics.Joints.b2Joint);
t.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
t.b2DistanceJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.m_localAnchor1=new f;
this.m_localAnchor2=new f;
this.m_u=new f
};
t.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchor1)
};
t.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor2)
};
t.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);

return new f(b*this.m_impulse*this.m_u.x,b*this.m_impulse*this.m_u.y)
};
t.prototype.GetReactionTorque=function(){
return 0
};
t.prototype.GetLength=function(){
return this.m_length
};
t.prototype.SetLength=function(b){
void 0===b&&(b=0);
this.m_length=b
};
t.prototype.GetFrequency=function(){
return this.m_frequencyHz
};
t.prototype.SetFrequency=function(b){
void 0===b&&(b=0);
this.m_frequencyHz=b
};
t.prototype.GetDampingRatio=function(){
return this.m_dampingRatio
};
t.prototype.SetDampingRatio=function(b){
void 0===
b&&(b=0);
this.m_dampingRatio=b
};
t.prototype.b2DistanceJoint=function(b){
this.__super.b2Joint.call(this,b);
this.m_localAnchor1.SetV(b.localAnchorA);
this.m_localAnchor2.SetV(b.localAnchorB);
this.m_length=b.length;
this.m_frequencyHz=b.frequencyHz;
this.m_dampingRatio=b.dampingRatio;
this.m_bias=this.m_gamma=this.m_impulse=0
};
t.prototype.InitVelocityConstraints=function(c){
var d,f=0,g=this.m_bodyA,n=this.m_bodyB;
d=g.m_xf.R;
var r=this.m_localAnchor1.x-g.m_sweep.localCenter.x,t=this.m_localAnchor1.y-g.m_sweep.localCenter.y,
f=d.col1.x*r+d.col2.x*t,t=d.col1.y*r+d.col2.y*t,r=f;
d=n.m_xf.R;
var e=this.m_localAnchor2.x-n.m_sweep.localCenter.x,p=this.m_localAnchor2.y-n.m_sweep.localCenter.y,f=d.col1.x*e+d.col2.x*p,p=d.col1.y*e+d.col2.y*p,e=f;
this.m_u.x=n.m_sweep.c.x+e-g.m_sweep.c.x-r;
this.m_u.y=n.m_sweep.c.y+p-g.m_sweep.c.y-t;
f=Math.sqrt(this.m_u.x*this.m_u.x+this.m_u.y*this.m_u.y);
f>b.b2_linearSlop?this.m_u.Multiply(1/f):this.m_u.SetZero();
d=r*this.m_u.y-t*this.m_u.x;
var s=e*this.m_u.y-p*this.m_u.x;
d=g.m_invMass+g.m_invI*
d*d+n.m_invMass+n.m_invI*s*s;
this.m_mass=0!=d?1/d:0;
if(0<this.m_frequencyHz){
var f=f-this.m_length,s=2*Math.PI*this.m_frequencyHz,q=this.m_mass*s*s;
this.m_gamma=c.dt*(2*this.m_mass*this.m_dampingRatio*s+c.dt*q);
this.m_gamma=0!=this.m_gamma?1/this.m_gamma:0;
this.m_bias=f*c.dt*q*this.m_gamma;
this.m_mass=d+this.m_gamma;
this.m_mass=0!=this.m_mass?1/this.m_mass:0
}c.warmStarting?(this.m_impulse*=c.dtRatio,c=this.m_impulse*this.m_u.x,d=this.m_impulse*this.m_u.y,g.m_linearVelocity.x-=g.m_invMass*c,g.m_linearVelocity.y-=
g.m_invMass*d,g.m_angularVelocity-=g.m_invI*(r*d-t*c),n.m_linearVelocity.x+=n.m_invMass*c,n.m_linearVelocity.y+=n.m_invMass*d,n.m_angularVelocity+=n.m_invI*(e*d-p*c)):this.m_impulse=0
};
t.prototype.SolveVelocityConstraints=function(){
var b,c=this.m_bodyA,d=this.m_bodyB;
b=c.m_xf.R;
var f=this.m_localAnchor1.x-c.m_sweep.localCenter.x,g=this.m_localAnchor1.y-c.m_sweep.localCenter.y,n=b.col1.x*f+b.col2.x*g,g=b.col1.y*f+b.col2.y*g,f=n;
b=d.m_xf.R;
var r=this.m_localAnchor2.x-d.m_sweep.localCenter.x,e=this.m_localAnchor2.y-
d.m_sweep.localCenter.y,n=b.col1.x*r+b.col2.x*e,e=b.col1.y*r+b.col2.y*e,r=n,n=-this.m_mass*(this.m_u.x*(d.m_linearVelocity.x+-d.m_angularVelocity*e-(c.m_linearVelocity.x+-c.m_angularVelocity*g))+this.m_u.y*(d.m_linearVelocity.y+d.m_angularVelocity*r-(c.m_linearVelocity.y+c.m_angularVelocity*f))+this.m_bias+this.m_gamma*this.m_impulse);
this.m_impulse+=n;
b=n*this.m_u.x;
n*=this.m_u.y;
c.m_linearVelocity.x-=c.m_invMass*b;
c.m_linearVelocity.y-=c.m_invMass*n;
c.m_angularVelocity-=c.m_invI*(f*n-g*b);
d.m_linearVelocity.x+=
d.m_invMass*b;
d.m_linearVelocity.y+=d.m_invMass*n;
d.m_angularVelocity+=d.m_invI*(r*n-e*b)
};
t.prototype.SolvePositionConstraints=function(){
var c;
if(0<this.m_frequencyHz)return!0;
var d=this.m_bodyA,f=this.m_bodyB;
c=d.m_xf.R;
var n=this.m_localAnchor1.x-d.m_sweep.localCenter.x,r=this.m_localAnchor1.y-d.m_sweep.localCenter.y,t=c.col1.x*n+c.col2.x*r,r=c.col1.y*n+c.col2.y*r,n=t;
c=f.m_xf.R;
var v=this.m_localAnchor2.x-f.m_sweep.localCenter.x,e=this.m_localAnchor2.y-f.m_sweep.localCenter.y,t=c.col1.x*v+c.col2.x*
e,e=c.col1.y*v+c.col2.y*e,v=t,t=f.m_sweep.c.x+v-d.m_sweep.c.x-n,p=f.m_sweep.c.y+e-d.m_sweep.c.y-r;
c=Math.sqrt(t*t+p*p);
t/=c;
p/=c;
c-=this.m_length;
c=g.Clamp(c,-b.b2_maxLinearCorrection,b.b2_maxLinearCorrection);
var s=-this.m_mass*c;
this.m_u.Set(t,p);
t=s*this.m_u.x;
p=s*this.m_u.y;
d.m_sweep.c.x-=d.m_invMass*t;
d.m_sweep.c.y-=d.m_invMass*p;
d.m_sweep.a-=d.m_invI*(n*p-r*t);
f.m_sweep.c.x+=f.m_invMass*t;
f.m_sweep.c.y+=f.m_invMass*p;
f.m_sweep.a+=f.m_invI*(v*p-e*t);
d.SynchronizeTransform();
f.SynchronizeTransform();

return g.Abs(c)<b.b2_linearSlop
};
Box2D.inherit(v,Box2D.Dynamics.Joints.b2JointDef);
v.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
v.b2DistanceJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,arguments);
this.localAnchorA=new f;
this.localAnchorB=new f
};
v.prototype.b2DistanceJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=A.e_distanceJoint;
this.length=1;
this.dampingRatio=this.frequencyHz=0
};
v.prototype.Initialize=function(b,c,d,f){
this.bodyA=
b;
this.bodyB=c;
this.localAnchorA.SetV(this.bodyA.GetLocalPoint(d));
this.localAnchorB.SetV(this.bodyB.GetLocalPoint(f));
b=f.x-d.x;
d=f.y-d.y;
this.length=Math.sqrt(b*b+d*d);
this.dampingRatio=this.frequencyHz=0
};
Box2D.inherit(x,Box2D.Dynamics.Joints.b2Joint);
x.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
x.b2FrictionJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.m_localAnchorA=new f;
this.m_localAnchorB=new f;
this.m_linearMass=new c;
this.m_linearImpulse=
new f
};
x.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchorA)
};
x.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchorB)
};
x.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);
return new f(b*this.m_linearImpulse.x,b*this.m_linearImpulse.y)
};
x.prototype.GetReactionTorque=function(b){
void 0===b&&(b=0);
return b*this.m_angularImpulse
};
x.prototype.SetMaxForce=function(b){
void 0===b&&(b=0);
this.m_maxForce=b
};
x.prototype.GetMaxForce=function(){
return this.m_maxForce
};

x.prototype.SetMaxTorque=function(b){
void 0===b&&(b=0);
this.m_maxTorque=b
};
x.prototype.GetMaxTorque=function(){
return this.m_maxTorque
};
x.prototype.b2FrictionJoint=function(b){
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
x.prototype.InitVelocityConstraints=function(b){
var d,
f=0,g=this.m_bodyA,n=this.m_bodyB;
d=g.m_xf.R;
var r=this.m_localAnchorA.x-g.m_sweep.localCenter.x,t=this.m_localAnchorA.y-g.m_sweep.localCenter.y,f=d.col1.x*r+d.col2.x*t,t=d.col1.y*r+d.col2.y*t,r=f;
d=n.m_xf.R;
var e=this.m_localAnchorB.x-n.m_sweep.localCenter.x,p=this.m_localAnchorB.y-n.m_sweep.localCenter.y,f=d.col1.x*e+d.col2.x*p,p=d.col1.y*e+d.col2.y*p,e=f;
d=g.m_invMass;
var f=n.m_invMass,s=g.m_invI,q=n.m_invI,y=new c;
y.col1.x=d+f;
y.col2.x=0;
y.col1.y=0;
y.col2.y=d+f;
y.col1.x+=s*t*t;
y.col2.x+=-s*r*
t;
y.col1.y+=-s*r*t;
y.col2.y+=s*r*r;
y.col1.x+=q*p*p;
y.col2.x+=-q*e*p;
y.col1.y+=-q*e*p;
y.col2.y+=q*e*e;
y.GetInverse(this.m_linearMass);
this.m_angularMass=s+q;
0<this.m_angularMass&&(this.m_angularMass=1/this.m_angularMass);
b.warmStarting?(this.m_linearImpulse.x*=b.dtRatio,this.m_linearImpulse.y*=b.dtRatio,this.m_angularImpulse*=b.dtRatio,b=this.m_linearImpulse,g.m_linearVelocity.x-=d*b.x,g.m_linearVelocity.y-=d*b.y,g.m_angularVelocity-=s*(r*b.y-t*b.x+this.m_angularImpulse),n.m_linearVelocity.x+=f*b.x,
n.m_linearVelocity.y+=f*b.y,n.m_angularVelocity+=q*(e*b.y-p*b.x+this.m_angularImpulse)):(this.m_linearImpulse.SetZero(),this.m_angularImpulse=0)
};
x.prototype.SolveVelocityConstraints=function(b){
var c,d=0,n=this.m_bodyA,r=this.m_bodyB,t=n.m_linearVelocity,v=n.m_angularVelocity,e=r.m_linearVelocity,p=r.m_angularVelocity,s=n.m_invMass,q=r.m_invMass,y=n.m_invI,x=r.m_invI;
c=n.m_xf.R;
var A=this.m_localAnchorA.x-n.m_sweep.localCenter.x,B=this.m_localAnchorA.y-n.m_sweep.localCenter.y,d=c.col1.x*A+c.col2.x*
B,B=c.col1.y*A+c.col2.y*B,A=d;
c=r.m_xf.R;
var C=this.m_localAnchorB.x-r.m_sweep.localCenter.x,l=this.m_localAnchorB.y-r.m_sweep.localCenter.y,d=c.col1.x*C+c.col2.x*l,l=c.col1.y*C+c.col2.y*l,C=d,d=-this.m_angularMass*(p-v),D=this.m_angularImpulse;
c=b.dt*this.m_maxTorque;
this.m_angularImpulse=g.Clamp(this.m_angularImpulse+d,-c,c);
d=this.m_angularImpulse-D;
v-=y*d;
p+=x*d;
c=g.MulMV(this.m_linearMass,new f(-(e.x-p*l-t.x+v*B),-(e.y+p*C-t.y-v*A)));
d=this.m_linearImpulse.Copy();
this.m_linearImpulse.Add(c);

c=b.dt*this.m_maxForce;
this.m_linearImpulse.LengthSquared()>c*c&&(this.m_linearImpulse.Normalize(),this.m_linearImpulse.Multiply(c));
c=g.SubtractVV(this.m_linearImpulse,d);
t.x-=s*c.x;
t.y-=s*c.y;
v-=y*(A*c.y-B*c.x);
e.x+=q*c.x;
e.y+=q*c.y;
p+=x*(C*c.y-l*c.x);
n.m_angularVelocity=v;
r.m_angularVelocity=p
};
x.prototype.SolvePositionConstraints=function(){
return!0
};
Box2D.inherit(C,Box2D.Dynamics.Joints.b2JointDef);
C.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
C.b2FrictionJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,
arguments);
this.localAnchorA=new f;
this.localAnchorB=new f
};
C.prototype.b2FrictionJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=A.e_frictionJoint;
this.maxTorque=this.maxForce=0
};
C.prototype.Initialize=function(b,c,d){
this.bodyA=b;
this.bodyB=c;
this.localAnchorA.SetV(this.bodyA.GetLocalPoint(d));
this.localAnchorB.SetV(this.bodyB.GetLocalPoint(d))
};
Box2D.inherit(I,Box2D.Dynamics.Joints.b2Joint);
I.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
I.b2GearJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,
arguments);
this.m_groundAnchor1=new f;
this.m_groundAnchor2=new f;
this.m_localAnchor1=new f;
this.m_localAnchor2=new f;
this.m_J=new B
};
I.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchor1)
};
I.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor2)
};
I.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);
return new f(b*this.m_impulse*this.m_J.linearB.x,b*this.m_impulse*this.m_J.linearB.y)
};
I.prototype.GetReactionTorque=function(b){
void 0===
b&&(b=0);
var c=this.m_bodyB.m_xf.R,d=this.m_localAnchor1.x-this.m_bodyB.m_sweep.localCenter.x,f=this.m_localAnchor1.y-this.m_bodyB.m_sweep.localCenter.y,g=c.col1.x*d+c.col2.x*f,f=c.col1.y*d+c.col2.y*f;
return b*(this.m_impulse*this.m_J.angularB-g*this.m_impulse*this.m_J.linearB.y+f*this.m_impulse*this.m_J.linearB.x)
};
I.prototype.GetRatio=function(){
return this.m_ratio
};
I.prototype.SetRatio=function(b){
void 0===b&&(b=0);
this.m_ratio=b
};
I.prototype.b2GearJoint=function(b){
this.__super.b2Joint.call(this,
b);
var c=parseInt(b.joint1.m_type),d=parseInt(b.joint2.m_type);
this.m_prismatic2=this.m_revolute2=this.m_prismatic1=this.m_revolute1=null;
var f=0,g=0;
this.m_ground1=b.joint1.GetBodyA();
this.m_bodyA=b.joint1.GetBodyB();
c==A.e_revoluteJoint?(this.m_revolute1=b.joint1 instanceof Q?b.joint1:null,this.m_groundAnchor1.SetV(this.m_revolute1.m_localAnchor1),this.m_localAnchor1.SetV(this.m_revolute1.m_localAnchor2),f=this.m_revolute1.GetJointAngle()):(this.m_prismatic1=b.joint1 instanceof S?b.joint1:null,
this.m_groundAnchor1.SetV(this.m_prismatic1.m_localAnchor1),this.m_localAnchor1.SetV(this.m_prismatic1.m_localAnchor2),f=this.m_prismatic1.GetJointTranslation());
this.m_ground2=b.joint2.GetBodyA();
this.m_bodyB=b.joint2.GetBodyB();
d==A.e_revoluteJoint?(this.m_revolute2=b.joint2 instanceof Q?b.joint2:null,this.m_groundAnchor2.SetV(this.m_revolute2.m_localAnchor1),this.m_localAnchor2.SetV(this.m_revolute2.m_localAnchor2),g=this.m_revolute2.GetJointAngle()):(this.m_prismatic2=b.joint2 instanceof S?b.joint2:
null,this.m_groundAnchor2.SetV(this.m_prismatic2.m_localAnchor1),this.m_localAnchor2.SetV(this.m_prismatic2.m_localAnchor2),g=this.m_prismatic2.GetJointTranslation());
this.m_ratio=b.ratio;
this.m_constant=f+this.m_ratio*g;
this.m_impulse=0
};
I.prototype.InitVelocityConstraints=function(b){
var c=this.m_ground1,d=this.m_ground2,f=this.m_bodyA,g=this.m_bodyB,n=0,r=0,e=0,p=0,s=0,q=0;
this.m_J.SetZero();
this.m_revolute1?(this.m_J.angularA=-1,q+=f.m_invI):(c=c.m_xf.R,r=this.m_prismatic1.m_localXAxis1,n=c.col1.x*
r.x+c.col2.x*r.y,r=c.col1.y*r.x+c.col2.y*r.y,c=f.m_xf.R,e=this.m_localAnchor1.x-f.m_sweep.localCenter.x,p=this.m_localAnchor1.y-f.m_sweep.localCenter.y,s=c.col1.x*e+c.col2.x*p,p=c.col1.y*e+c.col2.y*p,e=s*r-p*n,this.m_J.linearA.Set(-n,-r),this.m_J.angularA=-e,q+=f.m_invMass+f.m_invI*e*e);
this.m_revolute2?(this.m_J.angularB=-this.m_ratio,q+=this.m_ratio*this.m_ratio*g.m_invI):(c=d.m_xf.R,r=this.m_prismatic2.m_localXAxis1,n=c.col1.x*r.x+c.col2.x*r.y,r=c.col1.y*r.x+c.col2.y*r.y,c=g.m_xf.R,e=this.m_localAnchor2.x-
g.m_sweep.localCenter.x,p=this.m_localAnchor2.y-g.m_sweep.localCenter.y,s=c.col1.x*e+c.col2.x*p,p=c.col1.y*e+c.col2.y*p,e=s*r-p*n,this.m_J.linearB.Set(-this.m_ratio*n,-this.m_ratio*r),this.m_J.angularB=-this.m_ratio*e,q+=this.m_ratio*this.m_ratio*(g.m_invMass+g.m_invI*e*e));
this.m_mass=0<q?1/q:0;
b.warmStarting?(f.m_linearVelocity.x+=f.m_invMass*this.m_impulse*this.m_J.linearA.x,f.m_linearVelocity.y+=f.m_invMass*this.m_impulse*this.m_J.linearA.y,f.m_angularVelocity+=f.m_invI*this.m_impulse*this.m_J.angularA,
g.m_linearVelocity.x+=g.m_invMass*this.m_impulse*this.m_J.linearB.x,g.m_linearVelocity.y+=g.m_invMass*this.m_impulse*this.m_J.linearB.y,g.m_angularVelocity+=g.m_invI*this.m_impulse*this.m_J.angularB):this.m_impulse=0
};
I.prototype.SolveVelocityConstraints=function(){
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
I.prototype.SolvePositionConstraints=function(){
var c=this.m_bodyA,d=this.m_bodyB,f=0,g=0,f=this.m_revolute1?this.m_revolute1.GetJointAngle():this.m_prismatic1.GetJointTranslation(),g=this.m_revolute2?this.m_revolute2.GetJointAngle():this.m_prismatic2.GetJointTranslation(),
f=-this.m_mass*(this.m_constant-(f+this.m_ratio*g));
c.m_sweep.c.x+=c.m_invMass*f*this.m_J.linearA.x;
c.m_sweep.c.y+=c.m_invMass*f*this.m_J.linearA.y;
c.m_sweep.a+=c.m_invI*f*this.m_J.angularA;
d.m_sweep.c.x+=d.m_invMass*f*this.m_J.linearB.x;
d.m_sweep.c.y+=d.m_invMass*f*this.m_J.linearB.y;
d.m_sweep.a+=d.m_invI*f*this.m_J.angularB;
c.SynchronizeTransform();
d.SynchronizeTransform();
return 0<b.b2_linearSlop
};
Box2D.inherit(D,Box2D.Dynamics.Joints.b2JointDef);
D.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;

D.b2GearJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,arguments)
};
D.prototype.b2GearJointDef=function(){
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
B.prototype.Set=function(b,c,d,f){
void 0===c&&(c=0);
void 0===f&&(f=0);
this.linearA.SetV(b);
this.angularA=
c;
this.linearB.SetV(d);
this.angularB=f
};
B.prototype.Compute=function(b,c,d,f){
void 0===c&&(c=0);
void 0===f&&(f=0);
return this.linearA.x*b.x+this.linearA.y*b.y+this.angularA*c+(this.linearB.x*d.x+this.linearB.y*d.y)+this.angularB*f
};
A.b2Joint=function(){
this.m_edgeA=new N;
this.m_edgeB=new N;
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
new t(b instanceof v?b:null);
break;
case A.e_mouseJoint:c=new M(b instanceof P?b:null);
break;
case A.e_prismaticJoint:c=new S(b instanceof U?b:null);
break;
case A.e_revoluteJoint:c=new Q(b instanceof T?b:null);
break;
case A.e_pulleyJoint:c=new K(b instanceof Y?b:null);
break;
case A.e_gearJoint:c=new I(b instanceof D?b:null);
break;
case A.e_lineJoint:c=new r(b instanceof J?b:null);
break;
case A.e_weldJoint:c=new aa(b instanceof V?b:null);
break;
case A.e_frictionJoint:c=new x(b instanceof C?b:null)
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
O.b2JointDef=function(){

};
O.prototype.b2JointDef=function(){
this.type=A.e_unknownJoint;
this.bodyB=this.bodyA=this.userData=null;
this.collideConnected=!1
};
N.b2JointEdge=function(){

};
Box2D.inherit(r,Box2D.Dynamics.Joints.b2Joint);
r.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
r.b2LineJoint=function(){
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
r.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchor1)
};
r.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor2)
};
r.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);
return new f(b*(this.m_impulse.x*this.m_perp.x+(this.m_motorImpulse+this.m_impulse.y)*this.m_axis.x),b*(this.m_impulse.x*this.m_perp.y+
(this.m_motorImpulse+this.m_impulse.y)*this.m_axis.y))
};
r.prototype.GetReactionTorque=function(b){
void 0===b&&(b=0);
return b*this.m_impulse.y
};
r.prototype.GetJointTranslation=function(){
var b=this.m_bodyA,c=this.m_bodyB,d=b.GetWorldPoint(this.m_localAnchor1),f=c.GetWorldPoint(this.m_localAnchor2),c=f.x-d.x,d=f.y-d.y,b=b.GetWorldVector(this.m_localXAxis1);
return b.x*c+b.y*d
};
r.prototype.GetJointSpeed=function(){
var b=this.m_bodyA,c=this.m_bodyB,d;
d=b.m_xf.R;
var f=this.m_localAnchor1.x-b.m_sweep.localCenter.x,
g=this.m_localAnchor1.y-b.m_sweep.localCenter.y,n=d.col1.x*f+d.col2.x*g,g=d.col1.y*f+d.col2.y*g,f=n;
d=c.m_xf.R;
var r=this.m_localAnchor2.x-c.m_sweep.localCenter.x,e=this.m_localAnchor2.y-c.m_sweep.localCenter.y,n=d.col1.x*r+d.col2.x*e,e=d.col1.y*r+d.col2.y*e,r=n;
d=c.m_sweep.c.x+r-(b.m_sweep.c.x+f);
var n=c.m_sweep.c.y+e-(b.m_sweep.c.y+g),p=b.GetWorldVector(this.m_localXAxis1),s=b.m_linearVelocity,q=c.m_linearVelocity,b=b.m_angularVelocity,c=c.m_angularVelocity;
return d*-b*p.y+n*b*p.x+(p.x*(q.x+-c*
e-s.x- -b*g)+p.y*(q.y+c*r-s.y-b*f))
};
r.prototype.IsLimitEnabled=function(){
return this.m_enableLimit
};
r.prototype.EnableLimit=function(b){
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_enableLimit=b
};
r.prototype.GetLowerLimit=function(){
return this.m_lowerTranslation
};
r.prototype.GetUpperLimit=function(){
return this.m_upperTranslation
};
r.prototype.SetLimits=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_lowerTranslation=b;
this.m_upperTranslation=
c
};
r.prototype.IsMotorEnabled=function(){
return this.m_enableMotor
};
r.prototype.EnableMotor=function(b){
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_enableMotor=b
};
r.prototype.SetMotorSpeed=function(b){
void 0===b&&(b=0);
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_motorSpeed=b
};
r.prototype.GetMotorSpeed=function(){
return this.m_motorSpeed
};
r.prototype.SetMaxMotorForce=function(b){
void 0===b&&(b=0);
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_maxMotorForce=
b
};
r.prototype.GetMaxMotorForce=function(){
return this.m_maxMotorForce
};
r.prototype.GetMotorForce=function(){
return this.m_motorImpulse
};
r.prototype.b2LineJoint=function(b){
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
r.prototype.InitVelocityConstraints=function(c){
var d=this.m_bodyA,f=this.m_bodyB,n,r=0;
this.m_localCenterA.SetV(d.GetLocalCenter());
this.m_localCenterB.SetV(f.GetLocalCenter());
var t=d.GetTransform();
f.GetTransform();
n=d.m_xf.R;
var v=this.m_localAnchor1.x-
this.m_localCenterA.x,e=this.m_localAnchor1.y-this.m_localCenterA.y,r=n.col1.x*v+n.col2.x*e,e=n.col1.y*v+n.col2.y*e,v=r;
n=f.m_xf.R;
var p=this.m_localAnchor2.x-this.m_localCenterB.x,s=this.m_localAnchor2.y-this.m_localCenterB.y,r=n.col1.x*p+n.col2.x*s,s=n.col1.y*p+n.col2.y*s,p=r;
n=f.m_sweep.c.x+p-d.m_sweep.c.x-v;
r=f.m_sweep.c.y+s-d.m_sweep.c.y-e;
this.m_invMassA=d.m_invMass;
this.m_invMassB=f.m_invMass;
this.m_invIA=d.m_invI;
this.m_invIB=f.m_invI;
this.m_axis.SetV(g.MulMV(t.R,this.m_localXAxis1));
this.m_a1=
(n+v)*this.m_axis.y-(r+e)*this.m_axis.x;
this.m_a2=p*this.m_axis.y-s*this.m_axis.x;
this.m_motorMass=this.m_invMassA+this.m_invMassB+this.m_invIA*this.m_a1*this.m_a1+this.m_invIB*this.m_a2*this.m_a2;
this.m_motorMass=this.m_motorMass>Number.MIN_VALUE?1/this.m_motorMass:0;
this.m_perp.SetV(g.MulMV(t.R,this.m_localYAxis1));
this.m_s1=(n+v)*this.m_perp.y-(r+e)*this.m_perp.x;
this.m_s2=p*this.m_perp.y-s*this.m_perp.x;
t=this.m_invMassA;
v=this.m_invMassB;
e=this.m_invIA;
p=this.m_invIB;
this.m_K.col1.x=t+v+e*this.m_s1*
this.m_s1+p*this.m_s2*this.m_s2;
this.m_K.col1.y=e*this.m_s1*this.m_a1+p*this.m_s2*this.m_a2;
this.m_K.col2.x=this.m_K.col1.y;
this.m_K.col2.y=t+v+e*this.m_a1*this.m_a1+p*this.m_a2*this.m_a2;
this.m_enableLimit?(n=this.m_axis.x*n+this.m_axis.y*r,g.Abs(this.m_upperTranslation-this.m_lowerTranslation)<2*b.b2_linearSlop?this.m_limitState=A.e_equalLimits:n<=this.m_lowerTranslation?this.m_limitState!=A.e_atLowerLimit&&(this.m_limitState=A.e_atLowerLimit,this.m_impulse.y=0):n>=this.m_upperTranslation?this.m_limitState!=
A.e_atUpperLimit&&(this.m_limitState=A.e_atUpperLimit,this.m_impulse.y=0):(this.m_limitState=A.e_inactiveLimit,this.m_impulse.y=0)):this.m_limitState=A.e_inactiveLimit;
!1==this.m_enableMotor&&(this.m_motorImpulse=0);
c.warmStarting?(this.m_impulse.x*=c.dtRatio,this.m_impulse.y*=c.dtRatio,this.m_motorImpulse*=c.dtRatio,c=this.m_impulse.x*this.m_perp.x+(this.m_motorImpulse+this.m_impulse.y)*this.m_axis.x,n=this.m_impulse.x*this.m_perp.y+(this.m_motorImpulse+this.m_impulse.y)*this.m_axis.y,r=this.m_impulse.x*
this.m_s1+(this.m_motorImpulse+this.m_impulse.y)*this.m_a1,t=this.m_impulse.x*this.m_s2+(this.m_motorImpulse+this.m_impulse.y)*this.m_a2,d.m_linearVelocity.x-=this.m_invMassA*c,d.m_linearVelocity.y-=this.m_invMassA*n,d.m_angularVelocity-=this.m_invIA*r,f.m_linearVelocity.x+=this.m_invMassB*c,f.m_linearVelocity.y+=this.m_invMassB*n,f.m_angularVelocity+=this.m_invIB*t):(this.m_impulse.SetZero(),this.m_motorImpulse=0)
};
r.prototype.SolveVelocityConstraints=function(b){
var c=this.m_bodyA,d=this.m_bodyB,
n=c.m_linearVelocity,r=c.m_angularVelocity,t=d.m_linearVelocity,v=d.m_angularVelocity,e=0,p=0,s=0,q=0;
this.m_enableMotor&&this.m_limitState!=A.e_equalLimits&&(q=this.m_motorMass*(this.m_motorSpeed-(this.m_axis.x*(t.x-n.x)+this.m_axis.y*(t.y-n.y)+this.m_a2*v-this.m_a1*r)),e=this.m_motorImpulse,p=b.dt*this.m_maxMotorForce,this.m_motorImpulse=g.Clamp(this.m_motorImpulse+q,-p,p),q=this.m_motorImpulse-e,e=q*this.m_axis.x,p=q*this.m_axis.y,s=q*this.m_a1,q*=this.m_a2,n.x-=this.m_invMassA*e,n.y-=this.m_invMassA*
p,r-=this.m_invIA*s,t.x+=this.m_invMassB*e,t.y+=this.m_invMassB*p,v+=this.m_invIB*q);
p=this.m_perp.x*(t.x-n.x)+this.m_perp.y*(t.y-n.y)+this.m_s2*v-this.m_s1*r;
this.m_enableLimit&&this.m_limitState!=A.e_inactiveLimit?(s=this.m_axis.x*(t.x-n.x)+this.m_axis.y*(t.y-n.y)+this.m_a2*v-this.m_a1*r,e=this.m_impulse.Copy(),b=this.m_K.Solve(new f,-p,-s),this.m_impulse.Add(b),this.m_limitState==A.e_atLowerLimit?this.m_impulse.y=g.Max(this.m_impulse.y,0):this.m_limitState==A.e_atUpperLimit&&(this.m_impulse.y=
g.Min(this.m_impulse.y,0)),p=-p-(this.m_impulse.y-e.y)*this.m_K.col2.x,s=0!=this.m_K.col1.x?p/this.m_K.col1.x+e.x:e.x,this.m_impulse.x=s,b.x=this.m_impulse.x-e.x,b.y=this.m_impulse.y-e.y,e=b.x*this.m_perp.x+b.y*this.m_axis.x,p=b.x*this.m_perp.y+b.y*this.m_axis.y,s=b.x*this.m_s1+b.y*this.m_a1,q=b.x*this.m_s2+b.y*this.m_a2):(b=0!=this.m_K.col1.x?-p/this.m_K.col1.x:0,this.m_impulse.x+=b,e=b*this.m_perp.x,p=b*this.m_perp.y,s=b*this.m_s1,q=b*this.m_s2);
n.x-=this.m_invMassA*e;
n.y-=this.m_invMassA*p;
r-=
this.m_invIA*s;
t.x+=this.m_invMassB*e;
t.y+=this.m_invMassB*p;
v+=this.m_invIB*q;
c.m_linearVelocity.SetV(n);
c.m_angularVelocity=r;
d.m_linearVelocity.SetV(t);
d.m_angularVelocity=v
};
r.prototype.SolvePositionConstraints=function(){
var d=this.m_bodyA,n=this.m_bodyB,r=d.m_sweep.c,z=d.m_sweep.a,t=n.m_sweep.c,v=n.m_sweep.a,x,e=0,p=0,s=0,q=0,y=0,A=0,p=!1,B=0,C=c.FromAngle(z),s=c.FromAngle(v);
x=C;
var A=this.m_localAnchor1.x-this.m_localCenterA.x,D=this.m_localAnchor1.y-this.m_localCenterA.y,e=x.col1.x*A+x.col2.x*
D,D=x.col1.y*A+x.col2.y*D,A=e;
x=s;
s=this.m_localAnchor2.x-this.m_localCenterB.x;
q=this.m_localAnchor2.y-this.m_localCenterB.y;
e=x.col1.x*s+x.col2.x*q;
q=x.col1.y*s+x.col2.y*q;
s=e;
x=t.x+s-r.x-A;
e=t.y+q-r.y-D;
if(this.m_enableLimit){
this.m_axis=g.MulMV(C,this.m_localXAxis1);
this.m_a1=(x+A)*this.m_axis.y-(e+D)*this.m_axis.x;
this.m_a2=s*this.m_axis.y-q*this.m_axis.x;
var l=this.m_axis.x*x+this.m_axis.y*e;
g.Abs(this.m_upperTranslation-this.m_lowerTranslation)<2*b.b2_linearSlop?(B=g.Clamp(l,-b.b2_maxLinearCorrection,
b.b2_maxLinearCorrection),y=g.Abs(l),p=!0):l<=this.m_lowerTranslation?(B=g.Clamp(l-this.m_lowerTranslation+b.b2_linearSlop,-b.b2_maxLinearCorrection,0),y=this.m_lowerTranslation-l,p=!0):l>=this.m_upperTranslation&&(B=g.Clamp(l-this.m_upperTranslation+b.b2_linearSlop,0,b.b2_maxLinearCorrection),y=l-this.m_upperTranslation,p=!0)
}this.m_perp=g.MulMV(C,this.m_localYAxis1);
this.m_s1=(x+A)*this.m_perp.y-(e+D)*this.m_perp.x;
this.m_s2=s*this.m_perp.y-q*this.m_perp.x;
C=new f;
D=this.m_perp.x*x+this.m_perp.y*
e;
y=g.Max(y,g.Abs(D));
A=0;
p?(p=this.m_invMassA,s=this.m_invMassB,q=this.m_invIA,x=this.m_invIB,this.m_K.col1.x=p+s+q*this.m_s1*this.m_s1+x*this.m_s2*this.m_s2,this.m_K.col1.y=q*this.m_s1*this.m_a1+x*this.m_s2*this.m_a2,this.m_K.col2.x=this.m_K.col1.y,this.m_K.col2.y=p+s+q*this.m_a1*this.m_a1+x*this.m_a2*this.m_a2,this.m_K.Solve(C,-D,-B)):(p=this.m_invMassA,s=this.m_invMassB,q=this.m_invIA,x=this.m_invIB,B=p+s+q*this.m_s1*this.m_s1+x*this.m_s2*this.m_s2,C.x=0!=B?-D/B:0,C.y=0);
B=C.x*this.m_perp.x+C.y*
this.m_axis.x;
p=C.x*this.m_perp.y+C.y*this.m_axis.y;
D=C.x*this.m_s1+C.y*this.m_a1;
C=C.x*this.m_s2+C.y*this.m_a2;
r.x-=this.m_invMassA*B;
r.y-=this.m_invMassA*p;
z-=this.m_invIA*D;
t.x+=this.m_invMassB*B;
t.y+=this.m_invMassB*p;
v+=this.m_invIB*C;
d.m_sweep.a=z;
n.m_sweep.a=v;
d.SynchronizeTransform();
n.SynchronizeTransform();
return y<=b.b2_linearSlop&&A<=b.b2_angularSlop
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
J.prototype.Initialize=function(b,c,d,f){
this.bodyA=b;
this.bodyB=c;
this.localAnchorA=this.bodyA.GetLocalPoint(d);
this.localAnchorB=this.bodyB.GetLocalPoint(d);
this.localAxisA=
this.bodyA.GetLocalVector(f)
};
Box2D.inherit(M,Box2D.Dynamics.Joints.b2Joint);
M.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
M.b2MouseJoint=function(){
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
M.prototype.GetAnchorA=function(){
return this.m_target
};
M.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor)
};

M.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);
return new f(b*this.m_impulse.x,b*this.m_impulse.y)
};
M.prototype.GetReactionTorque=function(){
return 0
};
M.prototype.GetTarget=function(){
return this.m_target
};
M.prototype.SetTarget=function(b){
!1==this.m_bodyB.IsAwake()&&this.m_bodyB.SetAwake(!0);
this.m_target=b
};
M.prototype.GetMaxForce=function(){
return this.m_maxForce
};
M.prototype.SetMaxForce=function(b){
void 0===b&&(b=0);
this.m_maxForce=b
};
M.prototype.GetFrequency=function(){
return this.m_frequencyHz
};

M.prototype.SetFrequency=function(b){
void 0===b&&(b=0);
this.m_frequencyHz=b
};
M.prototype.GetDampingRatio=function(){
return this.m_dampingRatio
};
M.prototype.SetDampingRatio=function(b){
void 0===b&&(b=0);
this.m_dampingRatio=b
};
M.prototype.b2MouseJoint=function(b){
this.__super.b2Joint.call(this,b);
this.m_target.SetV(b.target);
var c=this.m_target.x-this.m_bodyB.m_xf.position.x,d=this.m_target.y-this.m_bodyB.m_xf.position.y,f=this.m_bodyB.m_xf.R;
this.m_localAnchor.x=c*f.col1.x+d*f.col1.y;
this.m_localAnchor.y=
c*f.col2.x+d*f.col2.y;
this.m_maxForce=b.maxForce;
this.m_impulse.SetZero();
this.m_frequencyHz=b.frequencyHz;
this.m_dampingRatio=b.dampingRatio;
this.m_gamma=this.m_beta=0
};
M.prototype.InitVelocityConstraints=function(b){
var c=this.m_bodyB,d=c.GetMass(),f=2*Math.PI*this.m_frequencyHz,g=d*f*f;
this.m_gamma=b.dt*(2*d*this.m_dampingRatio*f+b.dt*g);
this.m_gamma=0!=this.m_gamma?1/this.m_gamma:0;
this.m_beta=b.dt*g*this.m_gamma;
var g=c.m_xf.R,d=this.m_localAnchor.x-c.m_sweep.localCenter.x,f=this.m_localAnchor.y-
c.m_sweep.localCenter.y,n=g.col1.x*d+g.col2.x*f,f=g.col1.y*d+g.col2.y*f,d=n,g=c.m_invMass,n=c.m_invI;
this.K1.col1.x=g;
this.K1.col2.x=0;
this.K1.col1.y=0;
this.K1.col2.y=g;
this.K2.col1.x=n*f*f;
this.K2.col2.x=-n*d*f;
this.K2.col1.y=-n*d*f;
this.K2.col2.y=n*d*d;
this.K.SetM(this.K1);
this.K.AddM(this.K2);
this.K.col1.x+=this.m_gamma;
this.K.col2.y+=this.m_gamma;
this.K.GetInverse(this.m_mass);
this.m_C.x=c.m_sweep.c.x+d-this.m_target.x;
this.m_C.y=c.m_sweep.c.y+f-this.m_target.y;
c.m_angularVelocity*=0.98;
this.m_impulse.x*=
b.dtRatio;
this.m_impulse.y*=b.dtRatio;
c.m_linearVelocity.x+=g*this.m_impulse.x;
c.m_linearVelocity.y+=g*this.m_impulse.y;
c.m_angularVelocity+=n*(d*this.m_impulse.y-f*this.m_impulse.x)
};
M.prototype.SolveVelocityConstraints=function(b){
var c=this.m_bodyB,d,f=0,g=0;
d=c.m_xf.R;
var n=this.m_localAnchor.x-c.m_sweep.localCenter.x,r=this.m_localAnchor.y-c.m_sweep.localCenter.y,f=d.col1.x*n+d.col2.x*r,r=d.col1.y*n+d.col2.y*r,n=f,f=c.m_linearVelocity.x+-c.m_angularVelocity*r,e=c.m_linearVelocity.y+c.m_angularVelocity*
n;
d=this.m_mass;
f=f+this.m_beta*this.m_C.x+this.m_gamma*this.m_impulse.x;
g=e+this.m_beta*this.m_C.y+this.m_gamma*this.m_impulse.y;
e=-(d.col1.x*f+d.col2.x*g);
g=-(d.col1.y*f+d.col2.y*g);
d=this.m_impulse.x;
f=this.m_impulse.y;
this.m_impulse.x+=e;
this.m_impulse.y+=g;
b=b.dt*this.m_maxForce;
this.m_impulse.LengthSquared()>b*b&&this.m_impulse.Multiply(b/this.m_impulse.Length());
e=this.m_impulse.x-d;
g=this.m_impulse.y-f;
c.m_linearVelocity.x+=c.m_invMass*e;
c.m_linearVelocity.y+=c.m_invMass*g;
c.m_angularVelocity+=
c.m_invI*(n*g-r*e)
};
M.prototype.SolvePositionConstraints=function(){
return!0
};
Box2D.inherit(P,Box2D.Dynamics.Joints.b2JointDef);
P.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
P.b2MouseJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,arguments);
this.target=new f
};
P.prototype.b2MouseJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=A.e_mouseJoint;
this.maxForce=0;
this.frequencyHz=5;
this.dampingRatio=0.7
};
Box2D.inherit(S,Box2D.Dynamics.Joints.b2Joint);

S.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
S.b2PrismaticJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.m_localAnchor1=new f;
this.m_localAnchor2=new f;
this.m_localXAxis1=new f;
this.m_localYAxis1=new f;
this.m_axis=new f;
this.m_perp=new f;
this.m_K=new d;
this.m_impulse=new n
};
S.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchor1)
};
S.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor2)
};

S.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);
return new f(b*(this.m_impulse.x*this.m_perp.x+(this.m_motorImpulse+this.m_impulse.z)*this.m_axis.x),b*(this.m_impulse.x*this.m_perp.y+(this.m_motorImpulse+this.m_impulse.z)*this.m_axis.y))
};
S.prototype.GetReactionTorque=function(b){
void 0===b&&(b=0);
return b*this.m_impulse.y
};
S.prototype.GetJointTranslation=function(){
var b=this.m_bodyA,c=this.m_bodyB,d=b.GetWorldPoint(this.m_localAnchor1),f=c.GetWorldPoint(this.m_localAnchor2),c=f.x-d.x,
d=f.y-d.y,b=b.GetWorldVector(this.m_localXAxis1);
return b.x*c+b.y*d
};
S.prototype.GetJointSpeed=function(){
var b=this.m_bodyA,c=this.m_bodyB,d;
d=b.m_xf.R;
var f=this.m_localAnchor1.x-b.m_sweep.localCenter.x,g=this.m_localAnchor1.y-b.m_sweep.localCenter.y,n=d.col1.x*f+d.col2.x*g,g=d.col1.y*f+d.col2.y*g,f=n;
d=c.m_xf.R;
var r=this.m_localAnchor2.x-c.m_sweep.localCenter.x,e=this.m_localAnchor2.y-c.m_sweep.localCenter.y,n=d.col1.x*r+d.col2.x*e,e=d.col1.y*r+d.col2.y*e,r=n;
d=c.m_sweep.c.x+r-(b.m_sweep.c.x+
f);
var n=c.m_sweep.c.y+e-(b.m_sweep.c.y+g),p=b.GetWorldVector(this.m_localXAxis1),s=b.m_linearVelocity,q=c.m_linearVelocity,b=b.m_angularVelocity,c=c.m_angularVelocity;
return d*-b*p.y+n*b*p.x+(p.x*(q.x+-c*e-s.x- -b*g)+p.y*(q.y+c*r-s.y-b*f))
};
S.prototype.IsLimitEnabled=function(){
return this.m_enableLimit
};
S.prototype.EnableLimit=function(b){
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_enableLimit=b
};
S.prototype.GetLowerLimit=function(){
return this.m_lowerTranslation
};
S.prototype.GetUpperLimit=
function(){
return this.m_upperTranslation
};
S.prototype.SetLimits=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_lowerTranslation=b;
this.m_upperTranslation=c
};
S.prototype.IsMotorEnabled=function(){
return this.m_enableMotor
};
S.prototype.EnableMotor=function(b){
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_enableMotor=b
};
S.prototype.SetMotorSpeed=function(b){
void 0===b&&(b=0);
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);

this.m_motorSpeed=b
};
S.prototype.GetMotorSpeed=function(){
return this.m_motorSpeed
};
S.prototype.SetMaxMotorForce=function(b){
void 0===b&&(b=0);
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_maxMotorForce=b
};
S.prototype.GetMotorForce=function(){
return this.m_motorImpulse
};
S.prototype.b2PrismaticJoint=function(b){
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
S.prototype.InitVelocityConstraints=function(c){
var d=this.m_bodyA,
f=this.m_bodyB,n,r=0;
this.m_localCenterA.SetV(d.GetLocalCenter());
this.m_localCenterB.SetV(f.GetLocalCenter());
var t=d.GetTransform();
f.GetTransform();
n=d.m_xf.R;
var v=this.m_localAnchor1.x-this.m_localCenterA.x,e=this.m_localAnchor1.y-this.m_localCenterA.y,r=n.col1.x*v+n.col2.x*e,e=n.col1.y*v+n.col2.y*e,v=r;
n=f.m_xf.R;
var p=this.m_localAnchor2.x-this.m_localCenterB.x,s=this.m_localAnchor2.y-this.m_localCenterB.y,r=n.col1.x*p+n.col2.x*s,s=n.col1.y*p+n.col2.y*s,p=r;
n=f.m_sweep.c.x+p-d.m_sweep.c.x-
v;
r=f.m_sweep.c.y+s-d.m_sweep.c.y-e;
this.m_invMassA=d.m_invMass;
this.m_invMassB=f.m_invMass;
this.m_invIA=d.m_invI;
this.m_invIB=f.m_invI;
this.m_axis.SetV(g.MulMV(t.R,this.m_localXAxis1));
this.m_a1=(n+v)*this.m_axis.y-(r+e)*this.m_axis.x;
this.m_a2=p*this.m_axis.y-s*this.m_axis.x;
this.m_motorMass=this.m_invMassA+this.m_invMassB+this.m_invIA*this.m_a1*this.m_a1+this.m_invIB*this.m_a2*this.m_a2;
this.m_motorMass>Number.MIN_VALUE&&(this.m_motorMass=1/this.m_motorMass);
this.m_perp.SetV(g.MulMV(t.R,this.m_localYAxis1));

this.m_s1=(n+v)*this.m_perp.y-(r+e)*this.m_perp.x;
this.m_s2=p*this.m_perp.y-s*this.m_perp.x;
t=this.m_invMassA;
v=this.m_invMassB;
e=this.m_invIA;
p=this.m_invIB;
this.m_K.col1.x=t+v+e*this.m_s1*this.m_s1+p*this.m_s2*this.m_s2;
this.m_K.col1.y=e*this.m_s1+p*this.m_s2;
this.m_K.col1.z=e*this.m_s1*this.m_a1+p*this.m_s2*this.m_a2;
this.m_K.col2.x=this.m_K.col1.y;
this.m_K.col2.y=e+p;
this.m_K.col2.z=e*this.m_a1+p*this.m_a2;
this.m_K.col3.x=this.m_K.col1.z;
this.m_K.col3.y=this.m_K.col2.z;
this.m_K.col3.z=t+v+e*this.m_a1*
this.m_a1+p*this.m_a2*this.m_a2;
this.m_enableLimit?(n=this.m_axis.x*n+this.m_axis.y*r,g.Abs(this.m_upperTranslation-this.m_lowerTranslation)<2*b.b2_linearSlop?this.m_limitState=A.e_equalLimits:n<=this.m_lowerTranslation?this.m_limitState!=A.e_atLowerLimit&&(this.m_limitState=A.e_atLowerLimit,this.m_impulse.z=0):n>=this.m_upperTranslation?this.m_limitState!=A.e_atUpperLimit&&(this.m_limitState=A.e_atUpperLimit,this.m_impulse.z=0):(this.m_limitState=A.e_inactiveLimit,this.m_impulse.z=0)):this.m_limitState=
A.e_inactiveLimit;
!1==this.m_enableMotor&&(this.m_motorImpulse=0);
c.warmStarting?(this.m_impulse.x*=c.dtRatio,this.m_impulse.y*=c.dtRatio,this.m_motorImpulse*=c.dtRatio,c=this.m_impulse.x*this.m_perp.x+(this.m_motorImpulse+this.m_impulse.z)*this.m_axis.x,n=this.m_impulse.x*this.m_perp.y+(this.m_motorImpulse+this.m_impulse.z)*this.m_axis.y,r=this.m_impulse.x*this.m_s1+this.m_impulse.y+(this.m_motorImpulse+this.m_impulse.z)*this.m_a1,t=this.m_impulse.x*this.m_s2+this.m_impulse.y+(this.m_motorImpulse+
this.m_impulse.z)*this.m_a2,d.m_linearVelocity.x-=this.m_invMassA*c,d.m_linearVelocity.y-=this.m_invMassA*n,d.m_angularVelocity-=this.m_invIA*r,f.m_linearVelocity.x+=this.m_invMassB*c,f.m_linearVelocity.y+=this.m_invMassB*n,f.m_angularVelocity+=this.m_invIB*t):(this.m_impulse.SetZero(),this.m_motorImpulse=0)
};
S.prototype.SolveVelocityConstraints=function(b){
var c=this.m_bodyA,d=this.m_bodyB,r=c.m_linearVelocity,t=c.m_angularVelocity,v=d.m_linearVelocity,x=d.m_angularVelocity,e=0,p=0,s=0,q=0;
this.m_enableMotor&&
this.m_limitState!=A.e_equalLimits&&(q=this.m_motorMass*(this.m_motorSpeed-(this.m_axis.x*(v.x-r.x)+this.m_axis.y*(v.y-r.y)+this.m_a2*x-this.m_a1*t)),e=this.m_motorImpulse,b=b.dt*this.m_maxMotorForce,this.m_motorImpulse=g.Clamp(this.m_motorImpulse+q,-b,b),q=this.m_motorImpulse-e,e=q*this.m_axis.x,p=q*this.m_axis.y,s=q*this.m_a1,q*=this.m_a2,r.x-=this.m_invMassA*e,r.y-=this.m_invMassA*p,t-=this.m_invIA*s,v.x+=this.m_invMassB*e,v.y+=this.m_invMassB*p,x+=this.m_invIB*q);
s=this.m_perp.x*(v.x-r.x)+this.m_perp.y*
(v.y-r.y)+this.m_s2*x-this.m_s1*t;
p=x-t;
this.m_enableLimit&&this.m_limitState!=A.e_inactiveLimit?(b=this.m_axis.x*(v.x-r.x)+this.m_axis.y*(v.y-r.y)+this.m_a2*x-this.m_a1*t,e=this.m_impulse.Copy(),b=this.m_K.Solve33(new n,-s,-p,-b),this.m_impulse.Add(b),this.m_limitState==A.e_atLowerLimit?this.m_impulse.z=g.Max(this.m_impulse.z,0):this.m_limitState==A.e_atUpperLimit&&(this.m_impulse.z=g.Min(this.m_impulse.z,0)),s=-s-(this.m_impulse.z-e.z)*this.m_K.col3.x,p=-p-(this.m_impulse.z-e.z)*this.m_K.col3.y,
p=this.m_K.Solve22(new f,s,p),p.x+=e.x,p.y+=e.y,this.m_impulse.x=p.x,this.m_impulse.y=p.y,b.x=this.m_impulse.x-e.x,b.y=this.m_impulse.y-e.y,b.z=this.m_impulse.z-e.z,e=b.x*this.m_perp.x+b.z*this.m_axis.x,p=b.x*this.m_perp.y+b.z*this.m_axis.y,s=b.x*this.m_s1+b.y+b.z*this.m_a1,q=b.x*this.m_s2+b.y+b.z*this.m_a2):(b=this.m_K.Solve22(new f,-s,-p),this.m_impulse.x+=b.x,this.m_impulse.y+=b.y,e=b.x*this.m_perp.x,p=b.x*this.m_perp.y,s=b.x*this.m_s1+b.y,q=b.x*this.m_s2+b.y);
r.x-=this.m_invMassA*e;
r.y-=this.m_invMassA*
p;
t-=this.m_invIA*s;
v.x+=this.m_invMassB*e;
v.y+=this.m_invMassB*p;
x+=this.m_invIB*q;
c.m_linearVelocity.SetV(r);
c.m_angularVelocity=t;
d.m_linearVelocity.SetV(v);
d.m_angularVelocity=x
};
S.prototype.SolvePositionConstraints=function(){
var d=this.m_bodyA,u=this.m_bodyB,r=d.m_sweep.c,z=d.m_sweep.a,t=u.m_sweep.c,v=u.m_sweep.a,x,e=0,p=0,s=0,q=0,y=0,p=!1,A=0,B=c.FromAngle(z),C=c.FromAngle(v);
x=B;
var y=this.m_localAnchor1.x-this.m_localCenterA.x,D=this.m_localAnchor1.y-this.m_localCenterA.y,e=x.col1.x*y+x.col2.x*
D,D=x.col1.y*y+x.col2.y*D,y=e;
x=C;
C=this.m_localAnchor2.x-this.m_localCenterB.x;
s=this.m_localAnchor2.y-this.m_localCenterB.y;
e=x.col1.x*C+x.col2.x*s;
s=x.col1.y*C+x.col2.y*s;
C=e;
x=t.x+C-r.x-y;
e=t.y+s-r.y-D;
if(this.m_enableLimit){
this.m_axis=g.MulMV(B,this.m_localXAxis1);
this.m_a1=(x+y)*this.m_axis.y-(e+D)*this.m_axis.x;
this.m_a2=C*this.m_axis.y-s*this.m_axis.x;
var l=this.m_axis.x*x+this.m_axis.y*e;
g.Abs(this.m_upperTranslation-this.m_lowerTranslation)<2*b.b2_linearSlop?(A=g.Clamp(l,-b.b2_maxLinearCorrection,
b.b2_maxLinearCorrection),q=g.Abs(l),p=!0):l<=this.m_lowerTranslation?(A=g.Clamp(l-this.m_lowerTranslation+b.b2_linearSlop,-b.b2_maxLinearCorrection,0),q=this.m_lowerTranslation-l,p=!0):l>=this.m_upperTranslation&&(A=g.Clamp(l-this.m_upperTranslation+b.b2_linearSlop,0,b.b2_maxLinearCorrection),q=l-this.m_upperTranslation,p=!0)
}this.m_perp=g.MulMV(B,this.m_localYAxis1);
this.m_s1=(x+y)*this.m_perp.y-(e+D)*this.m_perp.x;
this.m_s2=C*this.m_perp.y-s*this.m_perp.x;
B=new n;
D=this.m_perp.x*x+this.m_perp.y*
e;
C=v-z-this.m_refAngle;
q=g.Max(q,g.Abs(D));
y=g.Abs(C);
p?(p=this.m_invMassA,s=this.m_invMassB,x=this.m_invIA,e=this.m_invIB,this.m_K.col1.x=p+s+x*this.m_s1*this.m_s1+e*this.m_s2*this.m_s2,this.m_K.col1.y=x*this.m_s1+e*this.m_s2,this.m_K.col1.z=x*this.m_s1*this.m_a1+e*this.m_s2*this.m_a2,this.m_K.col2.x=this.m_K.col1.y,this.m_K.col2.y=x+e,this.m_K.col2.z=x*this.m_a1+e*this.m_a2,this.m_K.col3.x=this.m_K.col1.z,this.m_K.col3.y=this.m_K.col2.z,this.m_K.col3.z=p+s+x*this.m_a1*this.m_a1+e*this.m_a2*this.m_a2,
this.m_K.Solve33(B,-D,-C,-A)):(p=this.m_invMassA,s=this.m_invMassB,x=this.m_invIA,e=this.m_invIB,A=x*this.m_s1+e*this.m_s2,l=x+e,this.m_K.col1.Set(p+s+x*this.m_s1*this.m_s1+e*this.m_s2*this.m_s2,A,0),this.m_K.col2.Set(A,l,0),A=this.m_K.Solve22(new f,-D,-C),B.x=A.x,B.y=A.y,B.z=0);
A=B.x*this.m_perp.x+B.z*this.m_axis.x;
p=B.x*this.m_perp.y+B.z*this.m_axis.y;
D=B.x*this.m_s1+B.y+B.z*this.m_a1;
B=B.x*this.m_s2+B.y+B.z*this.m_a2;
r.x-=this.m_invMassA*A;
r.y-=this.m_invMassA*p;
z-=this.m_invIA*D;
t.x+=this.m_invMassB*
A;
t.y+=this.m_invMassB*p;
v+=this.m_invIB*B;
d.m_sweep.a=z;
u.m_sweep.a=v;
d.SynchronizeTransform();
u.SynchronizeTransform();
return q<=b.b2_linearSlop&&y<=b.b2_angularSlop
};
Box2D.inherit(U,Box2D.Dynamics.Joints.b2JointDef);
U.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
U.b2PrismaticJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,arguments);
this.localAnchorA=new f;
this.localAnchorB=new f;
this.localAxisA=new f
};
U.prototype.b2PrismaticJointDef=function(){
this.__super.b2JointDef.call(this);

this.type=A.e_prismaticJoint;
this.localAxisA.Set(1,0);
this.referenceAngle=0;
this.enableLimit=!1;
this.upperTranslation=this.lowerTranslation=0;
this.enableMotor=!1;
this.motorSpeed=this.maxMotorForce=0
};
U.prototype.Initialize=function(b,c,d,f){
this.bodyA=b;
this.bodyB=c;
this.localAnchorA=this.bodyA.GetLocalPoint(d);
this.localAnchorB=this.bodyB.GetLocalPoint(d);
this.localAxisA=this.bodyA.GetLocalVector(f);
this.referenceAngle=this.bodyB.GetAngle()-this.bodyA.GetAngle()
};
Box2D.inherit(K,Box2D.Dynamics.Joints.b2Joint);

K.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
K.b2PulleyJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.m_groundAnchor1=new f;
this.m_groundAnchor2=new f;
this.m_localAnchor1=new f;
this.m_localAnchor2=new f;
this.m_u1=new f;
this.m_u2=new f
};
K.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchor1)
};
K.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor2)
};
K.prototype.GetReactionForce=function(b){
void 0===
b&&(b=0);
return new f(b*this.m_impulse*this.m_u2.x,b*this.m_impulse*this.m_u2.y)
};
K.prototype.GetReactionTorque=function(){
return 0
};
K.prototype.GetGroundAnchorA=function(){
var b=this.m_ground.m_xf.position.Copy();
b.Add(this.m_groundAnchor1);
return b
};
K.prototype.GetGroundAnchorB=function(){
var b=this.m_ground.m_xf.position.Copy();
b.Add(this.m_groundAnchor2);
return b
};
K.prototype.GetLength1=function(){
var b=this.m_bodyA.GetWorldPoint(this.m_localAnchor1),c=b.x-(this.m_ground.m_xf.position.x+this.m_groundAnchor1.x),
b=b.y-(this.m_ground.m_xf.position.y+this.m_groundAnchor1.y);
return Math.sqrt(c*c+b*b)
};
K.prototype.GetLength2=function(){
var b=this.m_bodyB.GetWorldPoint(this.m_localAnchor2),c=b.x-(this.m_ground.m_xf.position.x+this.m_groundAnchor2.x),b=b.y-(this.m_ground.m_xf.position.y+this.m_groundAnchor2.y);
return Math.sqrt(c*c+b*b)
};
K.prototype.GetRatio=function(){
return this.m_ratio
};
K.prototype.b2PulleyJoint=function(b){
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
this.m_maxLength1=g.Min(b.maxLengthA,this.m_constant-this.m_ratio*K.b2_minPulleyLength);

this.m_maxLength2=g.Min(b.maxLengthB,(this.m_constant-K.b2_minPulleyLength)/this.m_ratio);
this.m_limitImpulse2=this.m_limitImpulse1=this.m_impulse=0
};
K.prototype.InitVelocityConstraints=function(c){
var d=this.m_bodyA,f=this.m_bodyB,g;
g=d.m_xf.R;
var n=this.m_localAnchor1.x-d.m_sweep.localCenter.x,r=this.m_localAnchor1.y-d.m_sweep.localCenter.y,t=g.col1.x*n+g.col2.x*r,r=g.col1.y*n+g.col2.y*r,n=t;
g=f.m_xf.R;
var e=this.m_localAnchor2.x-f.m_sweep.localCenter.x,p=this.m_localAnchor2.y-f.m_sweep.localCenter.y,
t=g.col1.x*e+g.col2.x*p,p=g.col1.y*e+g.col2.y*p,e=t;
g=f.m_sweep.c.x+e;
var t=f.m_sweep.c.y+p,s=this.m_ground.m_xf.position.x+this.m_groundAnchor2.x,q=this.m_ground.m_xf.position.y+this.m_groundAnchor2.y;
this.m_u1.Set(d.m_sweep.c.x+n-(this.m_ground.m_xf.position.x+this.m_groundAnchor1.x),d.m_sweep.c.y+r-(this.m_ground.m_xf.position.y+this.m_groundAnchor1.y));
this.m_u2.Set(g-s,t-q);
g=this.m_u1.Length();
t=this.m_u2.Length();
g>b.b2_linearSlop?this.m_u1.Multiply(1/g):this.m_u1.SetZero();
t>b.b2_linearSlop?
this.m_u2.Multiply(1/t):this.m_u2.SetZero();
0<this.m_constant-g-this.m_ratio*t?(this.m_state=A.e_inactiveLimit,this.m_impulse=0):this.m_state=A.e_atUpperLimit;
g<this.m_maxLength1?(this.m_limitState1=A.e_inactiveLimit,this.m_limitImpulse1=0):this.m_limitState1=A.e_atUpperLimit;
t<this.m_maxLength2?(this.m_limitState2=A.e_inactiveLimit,this.m_limitImpulse2=0):this.m_limitState2=A.e_atUpperLimit;
g=n*this.m_u1.y-r*this.m_u1.x;
t=e*this.m_u2.y-p*this.m_u2.x;
this.m_limitMass1=d.m_invMass+d.m_invI*g*g;
this.m_limitMass2=
f.m_invMass+f.m_invI*t*t;
this.m_pulleyMass=this.m_limitMass1+this.m_ratio*this.m_ratio*this.m_limitMass2;
this.m_limitMass1=1/this.m_limitMass1;
this.m_limitMass2=1/this.m_limitMass2;
this.m_pulleyMass=1/this.m_pulleyMass;
c.warmStarting?(this.m_impulse*=c.dtRatio,this.m_limitImpulse1*=c.dtRatio,this.m_limitImpulse2*=c.dtRatio,c=(-this.m_impulse-this.m_limitImpulse1)*this.m_u1.x,g=(-this.m_impulse-this.m_limitImpulse1)*this.m_u1.y,t=(-this.m_ratio*this.m_impulse-this.m_limitImpulse2)*this.m_u2.x,s=(-this.m_ratio*
this.m_impulse-this.m_limitImpulse2)*this.m_u2.y,d.m_linearVelocity.x+=d.m_invMass*c,d.m_linearVelocity.y+=d.m_invMass*g,d.m_angularVelocity+=d.m_invI*(n*g-r*c),f.m_linearVelocity.x+=f.m_invMass*t,f.m_linearVelocity.y+=f.m_invMass*s,f.m_angularVelocity+=f.m_invI*(e*s-p*t)):this.m_limitImpulse2=this.m_limitImpulse1=this.m_impulse=0
};
K.prototype.SolveVelocityConstraints=function(){
var b=this.m_bodyA,c=this.m_bodyB,d;
d=b.m_xf.R;
var f=this.m_localAnchor1.x-b.m_sweep.localCenter.x,n=this.m_localAnchor1.y-
b.m_sweep.localCenter.y,r=d.col1.x*f+d.col2.x*n,n=d.col1.y*f+d.col2.y*n,f=r;
d=c.m_xf.R;
var t=this.m_localAnchor2.x-c.m_sweep.localCenter.x,e=this.m_localAnchor2.y-c.m_sweep.localCenter.y,r=d.col1.x*t+d.col2.x*e,e=d.col1.y*t+d.col2.y*e,t=r,p=0,s=0;
this.m_state==A.e_atUpperLimit&&(d=b.m_linearVelocity.x+-b.m_angularVelocity*n,r=b.m_linearVelocity.y+b.m_angularVelocity*f,p=c.m_linearVelocity.x+-c.m_angularVelocity*e,s=c.m_linearVelocity.y+c.m_angularVelocity*t,d=-(this.m_u1.x*d+this.m_u1.y*r)-this.m_ratio*
(this.m_u2.x*p+this.m_u2.y*s),s=this.m_pulleyMass*-d,d=this.m_impulse,this.m_impulse=g.Max(0,this.m_impulse+s),s=this.m_impulse-d,d=-s*this.m_u1.x,r=-s*this.m_u1.y,p=-this.m_ratio*s*this.m_u2.x,s=-this.m_ratio*s*this.m_u2.y,b.m_linearVelocity.x+=b.m_invMass*d,b.m_linearVelocity.y+=b.m_invMass*r,b.m_angularVelocity+=b.m_invI*(f*r-n*d),c.m_linearVelocity.x+=c.m_invMass*p,c.m_linearVelocity.y+=c.m_invMass*s,c.m_angularVelocity+=c.m_invI*(t*s-e*p));
this.m_limitState1==A.e_atUpperLimit&&(d=b.m_linearVelocity.x+
-b.m_angularVelocity*n,r=b.m_linearVelocity.y+b.m_angularVelocity*f,d=-(this.m_u1.x*d+this.m_u1.y*r),s=-this.m_limitMass1*d,d=this.m_limitImpulse1,this.m_limitImpulse1=g.Max(0,this.m_limitImpulse1+s),s=this.m_limitImpulse1-d,d=-s*this.m_u1.x,r=-s*this.m_u1.y,b.m_linearVelocity.x+=b.m_invMass*d,b.m_linearVelocity.y+=b.m_invMass*r,b.m_angularVelocity+=b.m_invI*(f*r-n*d));
this.m_limitState2==A.e_atUpperLimit&&(p=c.m_linearVelocity.x+-c.m_angularVelocity*e,s=c.m_linearVelocity.y+c.m_angularVelocity*t,
d=-(this.m_u2.x*p+this.m_u2.y*s),s=-this.m_limitMass2*d,d=this.m_limitImpulse2,this.m_limitImpulse2=g.Max(0,this.m_limitImpulse2+s),s=this.m_limitImpulse2-d,p=-s*this.m_u2.x,s=-s*this.m_u2.y,c.m_linearVelocity.x+=c.m_invMass*p,c.m_linearVelocity.y+=c.m_invMass*s,c.m_angularVelocity+=c.m_invI*(t*s-e*p))
};
K.prototype.SolvePositionConstraints=function(){
var c=this.m_bodyA,d=this.m_bodyB,f,n=this.m_ground.m_xf.position.x+this.m_groundAnchor1.x,r=this.m_ground.m_xf.position.y+this.m_groundAnchor1.y,t=
this.m_ground.m_xf.position.x+this.m_groundAnchor2.x,v=this.m_ground.m_xf.position.y+this.m_groundAnchor2.y,e=0,p=0,s=0,q=0,y=0,x=0,B=0,C=0;
this.m_state==A.e_atUpperLimit&&(f=c.m_xf.R,e=this.m_localAnchor1.x-c.m_sweep.localCenter.x,p=this.m_localAnchor1.y-c.m_sweep.localCenter.y,y=f.col1.x*e+f.col2.x*p,p=f.col1.y*e+f.col2.y*p,e=y,f=d.m_xf.R,s=this.m_localAnchor2.x-d.m_sweep.localCenter.x,q=this.m_localAnchor2.y-d.m_sweep.localCenter.y,y=f.col1.x*s+f.col2.x*q,q=f.col1.y*s+f.col2.y*q,s=y,f=c.m_sweep.c.x+
e,y=c.m_sweep.c.y+p,x=d.m_sweep.c.x+s,B=d.m_sweep.c.y+q,this.m_u1.Set(f-n,y-r),this.m_u2.Set(x-t,B-v),f=this.m_u1.Length(),y=this.m_u2.Length(),f>b.b2_linearSlop?this.m_u1.Multiply(1/f):this.m_u1.SetZero(),y>b.b2_linearSlop?this.m_u2.Multiply(1/y):this.m_u2.SetZero(),f=this.m_constant-f-this.m_ratio*y,C=g.Max(C,-f),f=g.Clamp(f+b.b2_linearSlop,-b.b2_maxLinearCorrection,0),B=-this.m_pulleyMass*f,f=-B*this.m_u1.x,y=-B*this.m_u1.y,x=-this.m_ratio*B*this.m_u2.x,B=-this.m_ratio*B*this.m_u2.y,c.m_sweep.c.x+=
c.m_invMass*f,c.m_sweep.c.y+=c.m_invMass*y,c.m_sweep.a+=c.m_invI*(e*y-p*f),d.m_sweep.c.x+=d.m_invMass*x,d.m_sweep.c.y+=d.m_invMass*B,d.m_sweep.a+=d.m_invI*(s*B-q*x),c.SynchronizeTransform(),d.SynchronizeTransform());
this.m_limitState1==A.e_atUpperLimit&&(f=c.m_xf.R,e=this.m_localAnchor1.x-c.m_sweep.localCenter.x,p=this.m_localAnchor1.y-c.m_sweep.localCenter.y,y=f.col1.x*e+f.col2.x*p,p=f.col1.y*e+f.col2.y*p,e=y,f=c.m_sweep.c.x+e,y=c.m_sweep.c.y+p,this.m_u1.Set(f-n,y-r),f=this.m_u1.Length(),f>b.b2_linearSlop?
(this.m_u1.x*=1/f,this.m_u1.y*=1/f):this.m_u1.SetZero(),f=this.m_maxLength1-f,C=g.Max(C,-f),f=g.Clamp(f+b.b2_linearSlop,-b.b2_maxLinearCorrection,0),B=-this.m_limitMass1*f,f=-B*this.m_u1.x,y=-B*this.m_u1.y,c.m_sweep.c.x+=c.m_invMass*f,c.m_sweep.c.y+=c.m_invMass*y,c.m_sweep.a+=c.m_invI*(e*y-p*f),c.SynchronizeTransform());
this.m_limitState2==A.e_atUpperLimit&&(f=d.m_xf.R,s=this.m_localAnchor2.x-d.m_sweep.localCenter.x,q=this.m_localAnchor2.y-d.m_sweep.localCenter.y,y=f.col1.x*s+f.col2.x*q,q=f.col1.y*
s+f.col2.y*q,s=y,x=d.m_sweep.c.x+s,B=d.m_sweep.c.y+q,this.m_u2.Set(x-t,B-v),y=this.m_u2.Length(),y>b.b2_linearSlop?(this.m_u2.x*=1/y,this.m_u2.y*=1/y):this.m_u2.SetZero(),f=this.m_maxLength2-y,C=g.Max(C,-f),f=g.Clamp(f+b.b2_linearSlop,-b.b2_maxLinearCorrection,0),B=-this.m_limitMass2*f,x=-B*this.m_u2.x,B=-B*this.m_u2.y,d.m_sweep.c.x+=d.m_invMass*x,d.m_sweep.c.y+=d.m_invMass*B,d.m_sweep.a+=d.m_invI*(s*B-q*x),d.SynchronizeTransform());
return C<b.b2_linearSlop
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.Joints.b2PulleyJoint.b2_minPulleyLength=
2
});
Box2D.inherit(Y,Box2D.Dynamics.Joints.b2JointDef);
Y.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
Y.b2PulleyJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,arguments);
this.groundAnchorA=new f;
this.groundAnchorB=new f;
this.localAnchorA=new f;
this.localAnchorB=new f
};
Y.prototype.b2PulleyJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=A.e_pulleyJoint;
this.groundAnchorA.Set(-1,1);
this.groundAnchorB.Set(1,1);
this.localAnchorA.Set(-1,0);
this.localAnchorB.Set(1,
0);
this.maxLengthB=this.lengthB=this.maxLengthA=this.lengthA=0;
this.ratio=1;
this.collideConnected=!0
};
Y.prototype.Initialize=function(b,c,d,f,g,n,r){
void 0===r&&(r=0);
this.bodyA=b;
this.bodyB=c;
this.groundAnchorA.SetV(d);
this.groundAnchorB.SetV(f);
this.localAnchorA=this.bodyA.GetLocalPoint(g);
this.localAnchorB=this.bodyB.GetLocalPoint(n);
b=g.x-d.x;
d=g.y-d.y;
this.lengthA=Math.sqrt(b*b+d*d);
d=n.x-f.x;
f=n.y-f.y;
this.lengthB=Math.sqrt(d*d+f*f);
this.ratio=r;
r=this.lengthA+this.ratio*this.lengthB;
this.maxLengthA=
r-this.ratio*K.b2_minPulleyLength;
this.maxLengthB=(r-K.b2_minPulleyLength)/this.ratio
};
Box2D.inherit(Q,Box2D.Dynamics.Joints.b2Joint);
Q.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
Q.b2RevoluteJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.K=new c;
this.K1=new c;
this.K2=new c;
this.K3=new c;
this.impulse3=new n;
this.impulse2=new f;
this.reduced=new f;
this.m_localAnchor1=new f;
this.m_localAnchor2=new f;
this.m_impulse=new n;
this.m_mass=new d
};
Q.prototype.GetAnchorA=
function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchor1)
};
Q.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor2)
};
Q.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);
return new f(b*this.m_impulse.x,b*this.m_impulse.y)
};
Q.prototype.GetReactionTorque=function(b){
void 0===b&&(b=0);
return b*this.m_impulse.z
};
Q.prototype.GetJointAngle=function(){
return this.m_bodyB.m_sweep.a-this.m_bodyA.m_sweep.a-this.m_referenceAngle
};
Q.prototype.GetJointSpeed=function(){
return this.m_bodyB.m_angularVelocity-
this.m_bodyA.m_angularVelocity
};
Q.prototype.IsLimitEnabled=function(){
return this.m_enableLimit
};
Q.prototype.EnableLimit=function(b){
this.m_enableLimit=b
};
Q.prototype.GetLowerLimit=function(){
return this.m_lowerAngle
};
Q.prototype.GetUpperLimit=function(){
return this.m_upperAngle
};
Q.prototype.SetLimits=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
this.m_lowerAngle=b;
this.m_upperAngle=c
};
Q.prototype.IsMotorEnabled=function(){
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
return this.m_enableMotor
};

Q.prototype.EnableMotor=function(b){
this.m_enableMotor=b
};
Q.prototype.SetMotorSpeed=function(b){
void 0===b&&(b=0);
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_motorSpeed=b
};
Q.prototype.GetMotorSpeed=function(){
return this.m_motorSpeed
};
Q.prototype.SetMaxMotorTorque=function(b){
void 0===b&&(b=0);
this.m_maxMotorTorque=b
};
Q.prototype.GetMotorTorque=function(){
return this.m_maxMotorTorque
};
Q.prototype.b2RevoluteJoint=function(b){
this.__super.b2Joint.call(this,b);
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
Q.prototype.InitVelocityConstraints=function(c){
var d=this.m_bodyA,f=this.m_bodyB,n,r=0;
n=d.m_xf.R;
var t=this.m_localAnchor1.x-d.m_sweep.localCenter.x,
v=this.m_localAnchor1.y-d.m_sweep.localCenter.y,r=n.col1.x*t+n.col2.x*v,v=n.col1.y*t+n.col2.y*v,t=r;
n=f.m_xf.R;
var e=this.m_localAnchor2.x-f.m_sweep.localCenter.x,p=this.m_localAnchor2.y-f.m_sweep.localCenter.y,r=n.col1.x*e+n.col2.x*p,p=n.col1.y*e+n.col2.y*p,e=r;
n=d.m_invMass;
var r=f.m_invMass,s=d.m_invI,q=f.m_invI;
this.m_mass.col1.x=n+r+v*v*s+p*p*q;
this.m_mass.col2.x=-v*t*s-p*e*q;
this.m_mass.col3.x=-v*s-p*q;
this.m_mass.col1.y=this.m_mass.col2.x;
this.m_mass.col2.y=n+r+t*t*s+e*e*q;
this.m_mass.col3.y=
t*s+e*q;
this.m_mass.col1.z=this.m_mass.col3.x;
this.m_mass.col2.z=this.m_mass.col3.y;
this.m_mass.col3.z=s+q;
this.m_motorMass=1/(s+q);
!1==this.m_enableMotor&&(this.m_motorImpulse=0);
if(this.m_enableLimit){
var y=f.m_sweep.a-d.m_sweep.a-this.m_referenceAngle;
g.Abs(this.m_upperAngle-this.m_lowerAngle)<2*b.b2_angularSlop?this.m_limitState=A.e_equalLimits:y<=this.m_lowerAngle?(this.m_limitState!=A.e_atLowerLimit&&(this.m_impulse.z=0),this.m_limitState=A.e_atLowerLimit):y>=this.m_upperAngle?(this.m_limitState!=
A.e_atUpperLimit&&(this.m_impulse.z=0),this.m_limitState=A.e_atUpperLimit):(this.m_limitState=A.e_inactiveLimit,this.m_impulse.z=0)
}else this.m_limitState=A.e_inactiveLimit;
c.warmStarting?(this.m_impulse.x*=c.dtRatio,this.m_impulse.y*=c.dtRatio,this.m_motorImpulse*=c.dtRatio,c=this.m_impulse.x,y=this.m_impulse.y,d.m_linearVelocity.x-=n*c,d.m_linearVelocity.y-=n*y,d.m_angularVelocity-=s*(t*y-v*c+this.m_motorImpulse+this.m_impulse.z),f.m_linearVelocity.x+=r*c,f.m_linearVelocity.y+=r*y,f.m_angularVelocity+=
q*(e*y-p*c+this.m_motorImpulse+this.m_impulse.z)):(this.m_impulse.SetZero(),this.m_motorImpulse=0)
};
Q.prototype.SolveVelocityConstraints=function(b){
var c=this.m_bodyA,d=this.m_bodyB,f=0,n=0,r=0,t=0,e=0,p=c.m_linearVelocity,s=c.m_angularVelocity,q=d.m_linearVelocity,v=d.m_angularVelocity,x=c.m_invMass,B=d.m_invMass,C=c.m_invI,D=d.m_invI;
this.m_enableMotor&&this.m_limitState!=A.e_equalLimits&&(n=this.m_motorMass*-(v-s-this.m_motorSpeed),r=this.m_motorImpulse,t=b.dt*this.m_maxMotorTorque,this.m_motorImpulse=
g.Clamp(this.m_motorImpulse+n,-t,t),n=this.m_motorImpulse-r,s-=C*n,v+=D*n);
if(this.m_enableLimit&&this.m_limitState!=A.e_inactiveLimit){
b=c.m_xf.R;
n=this.m_localAnchor1.x-c.m_sweep.localCenter.x;
r=this.m_localAnchor1.y-c.m_sweep.localCenter.y;
f=b.col1.x*n+b.col2.x*r;
r=b.col1.y*n+b.col2.y*r;
n=f;
b=d.m_xf.R;
t=this.m_localAnchor2.x-d.m_sweep.localCenter.x;
e=this.m_localAnchor2.y-d.m_sweep.localCenter.y;
f=b.col1.x*t+b.col2.x*e;
e=b.col1.y*t+b.col2.y*e;
t=f;
b=q.x+-v*e-p.x- -s*r;
var l=q.y+v*t-p.y-s*n;
this.m_mass.Solve33(this.impulse3,
-b,-l,-(v-s));
this.m_limitState==A.e_equalLimits?this.m_impulse.Add(this.impulse3):this.m_limitState==A.e_atLowerLimit?(f=this.m_impulse.z+this.impulse3.z,0>f&&(this.m_mass.Solve22(this.reduced,-b,-l),this.impulse3.x=this.reduced.x,this.impulse3.y=this.reduced.y,this.impulse3.z=-this.m_impulse.z,this.m_impulse.x+=this.reduced.x,this.m_impulse.y+=this.reduced.y,this.m_impulse.z=0)):this.m_limitState==A.e_atUpperLimit&&(f=this.m_impulse.z+this.impulse3.z,0<f&&(this.m_mass.Solve22(this.reduced,-b,-l),
this.impulse3.x=this.reduced.x,this.impulse3.y=this.reduced.y,this.impulse3.z=-this.m_impulse.z,this.m_impulse.x+=this.reduced.x,this.m_impulse.y+=this.reduced.y,this.m_impulse.z=0));
p.x-=x*this.impulse3.x;
p.y-=x*this.impulse3.y;
s-=C*(n*this.impulse3.y-r*this.impulse3.x+this.impulse3.z);
q.x+=B*this.impulse3.x;
q.y+=B*this.impulse3.y;
v+=D*(t*this.impulse3.y-e*this.impulse3.x+this.impulse3.z)
}else b=c.m_xf.R,n=this.m_localAnchor1.x-c.m_sweep.localCenter.x,r=this.m_localAnchor1.y-c.m_sweep.localCenter.y,
f=b.col1.x*n+b.col2.x*r,r=b.col1.y*n+b.col2.y*r,n=f,b=d.m_xf.R,t=this.m_localAnchor2.x-d.m_sweep.localCenter.x,e=this.m_localAnchor2.y-d.m_sweep.localCenter.y,f=b.col1.x*t+b.col2.x*e,e=b.col1.y*t+b.col2.y*e,t=f,this.m_mass.Solve22(this.impulse2,-(q.x+-v*e-p.x- -s*r),-(q.y+v*t-p.y-s*n)),this.m_impulse.x+=this.impulse2.x,this.m_impulse.y+=this.impulse2.y,p.x-=x*this.impulse2.x,p.y-=x*this.impulse2.y,s-=C*(n*this.impulse2.y-r*this.impulse2.x),q.x+=B*this.impulse2.x,q.y+=B*this.impulse2.y,v+=D*(t*this.impulse2.y-
e*this.impulse2.x);
c.m_linearVelocity.SetV(p);
c.m_angularVelocity=s;
d.m_linearVelocity.SetV(q);
d.m_angularVelocity=v
};
Q.prototype.SolvePositionConstraints=function(){
var c=0,d,f=this.m_bodyA,n=this.m_bodyB,r=0,t=0,v=0,e=0;
if(this.m_enableLimit&&this.m_limitState!=A.e_inactiveLimit){
var c=n.m_sweep.a-f.m_sweep.a-this.m_referenceAngle,p=0;
this.m_limitState==A.e_equalLimits?(c=g.Clamp(c-this.m_lowerAngle,-b.b2_maxAngularCorrection,b.b2_maxAngularCorrection),p=-this.m_motorMass*c,r=g.Abs(c)):this.m_limitState==
A.e_atLowerLimit?(c-=this.m_lowerAngle,r=-c,c=g.Clamp(c+b.b2_angularSlop,-b.b2_maxAngularCorrection,0),p=-this.m_motorMass*c):this.m_limitState==A.e_atUpperLimit&&(r=c-=this.m_upperAngle,c=g.Clamp(c-b.b2_angularSlop,0,b.b2_maxAngularCorrection),p=-this.m_motorMass*c);
f.m_sweep.a-=f.m_invI*p;
n.m_sweep.a+=n.m_invI*p;
f.SynchronizeTransform();
n.SynchronizeTransform()
}d=f.m_xf.R;
p=this.m_localAnchor1.x-f.m_sweep.localCenter.x;
c=this.m_localAnchor1.y-f.m_sweep.localCenter.y;
t=d.col1.x*p+d.col2.x*c;
c=d.col1.y*
p+d.col2.y*c;
p=t;
d=n.m_xf.R;
var s=this.m_localAnchor2.x-n.m_sweep.localCenter.x,q=this.m_localAnchor2.y-n.m_sweep.localCenter.y,t=d.col1.x*s+d.col2.x*q,q=d.col1.y*s+d.col2.y*q,s=t,v=n.m_sweep.c.x+s-f.m_sweep.c.x-p,e=n.m_sweep.c.y+q-f.m_sweep.c.y-c,y=v*v+e*e;
d=Math.sqrt(y);
var t=f.m_invMass,x=n.m_invMass,B=f.m_invI,C=n.m_invI,D=10*b.b2_linearSlop;
y>D*D&&(y=1/(t+x),v=y*-v,e=y*-e,f.m_sweep.c.x-=0.5*t*v,f.m_sweep.c.y-=0.5*t*e,n.m_sweep.c.x+=0.5*x*v,n.m_sweep.c.y+=0.5*x*e,v=n.m_sweep.c.x+s-f.m_sweep.c.x-
p,e=n.m_sweep.c.y+q-f.m_sweep.c.y-c);
this.K1.col1.x=t+x;
this.K1.col2.x=0;
this.K1.col1.y=0;
this.K1.col2.y=t+x;
this.K2.col1.x=B*c*c;
this.K2.col2.x=-B*p*c;
this.K2.col1.y=-B*p*c;
this.K2.col2.y=B*p*p;
this.K3.col1.x=C*q*q;
this.K3.col2.x=-C*s*q;
this.K3.col1.y=-C*s*q;
this.K3.col2.y=C*s*s;
this.K.SetM(this.K1);
this.K.AddM(this.K2);
this.K.AddM(this.K3);
this.K.Solve(Q.tImpulse,-v,-e);
v=Q.tImpulse.x;
e=Q.tImpulse.y;
f.m_sweep.c.x-=f.m_invMass*v;
f.m_sweep.c.y-=f.m_invMass*e;
f.m_sweep.a-=f.m_invI*(p*e-c*v);
n.m_sweep.c.x+=
n.m_invMass*v;
n.m_sweep.c.y+=n.m_invMass*e;
n.m_sweep.a+=n.m_invI*(s*e-q*v);
f.SynchronizeTransform();
n.SynchronizeTransform();
return d<=b.b2_linearSlop&&r<=b.b2_angularSlop
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.Joints.b2RevoluteJoint.tImpulse=new f
});
Box2D.inherit(T,Box2D.Dynamics.Joints.b2JointDef);
T.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
T.b2RevoluteJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,arguments);
this.localAnchorA=new f;
this.localAnchorB=
new f
};
T.prototype.b2RevoluteJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=A.e_revoluteJoint;
this.localAnchorA.Set(0,0);
this.localAnchorB.Set(0,0);
this.motorSpeed=this.maxMotorTorque=this.upperAngle=this.lowerAngle=this.referenceAngle=0;
this.enableMotor=this.enableLimit=!1
};
T.prototype.Initialize=function(b,c,d){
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
this.m_impulse=new n;
this.m_mass=new d
};
aa.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchorA)
};
aa.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchorB)
};
aa.prototype.GetReactionForce=function(b){
void 0===
b&&(b=0);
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
var c,d=0,f=this.m_bodyA,g=this.m_bodyB;
c=f.m_xf.R;
var n=this.m_localAnchorA.x-
f.m_sweep.localCenter.x,r=this.m_localAnchorA.y-f.m_sweep.localCenter.y,d=c.col1.x*n+c.col2.x*r,r=c.col1.y*n+c.col2.y*r,n=d;
c=g.m_xf.R;
var e=this.m_localAnchorB.x-g.m_sweep.localCenter.x,p=this.m_localAnchorB.y-g.m_sweep.localCenter.y,d=c.col1.x*e+c.col2.x*p,p=c.col1.y*e+c.col2.y*p,e=d;
c=f.m_invMass;
var d=g.m_invMass,s=f.m_invI,q=g.m_invI;
this.m_mass.col1.x=c+d+r*r*s+p*p*q;
this.m_mass.col2.x=-r*n*s-p*e*q;
this.m_mass.col3.x=-r*s-p*q;
this.m_mass.col1.y=this.m_mass.col2.x;
this.m_mass.col2.y=c+d+n*n*
s+e*e*q;
this.m_mass.col3.y=n*s+e*q;
this.m_mass.col1.z=this.m_mass.col3.x;
this.m_mass.col2.z=this.m_mass.col3.y;
this.m_mass.col3.z=s+q;
b.warmStarting?(this.m_impulse.x*=b.dtRatio,this.m_impulse.y*=b.dtRatio,this.m_impulse.z*=b.dtRatio,f.m_linearVelocity.x-=c*this.m_impulse.x,f.m_linearVelocity.y-=c*this.m_impulse.y,f.m_angularVelocity-=s*(n*this.m_impulse.y-r*this.m_impulse.x+this.m_impulse.z),g.m_linearVelocity.x+=d*this.m_impulse.x,g.m_linearVelocity.y+=d*this.m_impulse.y,g.m_angularVelocity+=q*
(e*this.m_impulse.y-p*this.m_impulse.x+this.m_impulse.z)):this.m_impulse.SetZero()
};
aa.prototype.SolveVelocityConstraints=function(){
var b,c=0,d=this.m_bodyA,f=this.m_bodyB,g=d.m_linearVelocity,r=d.m_angularVelocity,t=f.m_linearVelocity,e=f.m_angularVelocity,p=d.m_invMass,s=f.m_invMass,q=d.m_invI,v=f.m_invI;
b=d.m_xf.R;
var x=this.m_localAnchorA.x-d.m_sweep.localCenter.x,B=this.m_localAnchorA.y-d.m_sweep.localCenter.y,c=b.col1.x*x+b.col2.x*B,B=b.col1.y*x+b.col2.y*B,x=c;
b=f.m_xf.R;
var A=this.m_localAnchorB.x-
f.m_sweep.localCenter.x,C=this.m_localAnchorB.y-f.m_sweep.localCenter.y,c=b.col1.x*A+b.col2.x*C,C=b.col1.y*A+b.col2.y*C,A=c;
b=t.x-e*C-g.x+r*B;
var c=t.y+e*A-g.y-r*x,l=e-r,D=new n;
this.m_mass.Solve33(D,-b,-c,-l);
this.m_impulse.Add(D);
g.x-=p*D.x;
g.y-=p*D.y;
r-=q*(x*D.y-B*D.x+D.z);
t.x+=s*D.x;
t.y+=s*D.y;
e+=v*(A*D.y-C*D.x+D.z);
d.m_angularVelocity=r;
f.m_angularVelocity=e
};
aa.prototype.SolvePositionConstraints=function(){
var c,d=0,f=this.m_bodyA,r=this.m_bodyB;
c=f.m_xf.R;
var t=this.m_localAnchorA.x-f.m_sweep.localCenter.x,
v=this.m_localAnchorA.y-f.m_sweep.localCenter.y,d=c.col1.x*t+c.col2.x*v,v=c.col1.y*t+c.col2.y*v,t=d;
c=r.m_xf.R;
var x=this.m_localAnchorB.x-r.m_sweep.localCenter.x,e=this.m_localAnchorB.y-r.m_sweep.localCenter.y,d=c.col1.x*x+c.col2.x*e,e=c.col1.y*x+c.col2.y*e,x=d;
c=f.m_invMass;
var d=r.m_invMass,p=f.m_invI,s=r.m_invI,q=r.m_sweep.c.x+x-f.m_sweep.c.x-t,y=r.m_sweep.c.y+e-f.m_sweep.c.y-v,B=r.m_sweep.a-f.m_sweep.a-this.m_referenceAngle,A=10*b.b2_linearSlop,C=Math.sqrt(q*q+y*y),D=g.Abs(B);
C>A&&(p*=1,s*=1);

this.m_mass.col1.x=c+d+v*v*p+e*e*s;
this.m_mass.col2.x=-v*t*p-e*x*s;
this.m_mass.col3.x=-v*p-e*s;
this.m_mass.col1.y=this.m_mass.col2.x;
this.m_mass.col2.y=c+d+t*t*p+x*x*s;
this.m_mass.col3.y=t*p+x*s;
this.m_mass.col1.z=this.m_mass.col3.x;
this.m_mass.col2.z=this.m_mass.col3.y;
this.m_mass.col3.z=p+s;
A=new n;
this.m_mass.Solve33(A,-q,-y,-B);
f.m_sweep.c.x-=c*A.x;
f.m_sweep.c.y-=c*A.y;
f.m_sweep.a-=p*(t*A.y-v*A.x+A.z);
r.m_sweep.c.x+=d*A.x;
r.m_sweep.c.y+=d*A.y;
r.m_sweep.a+=s*(x*A.y-e*A.x+A.z);
f.SynchronizeTransform();

r.SynchronizeTransform();
return C<=b.b2_linearSlop&&D<=b.b2_angularSlop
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
this.type=A.e_weldJoint;
this.referenceAngle=0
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

b.prototype.DrawPolygon=function(b,d,g){
if(d){
var f=this.m_ctx,n=this.m_drawScale;
f.beginPath();
f.strokeStyle=this._color(g.color,this.m_alpha);
f.moveTo(b[0].x*n,b[0].y*n);
for(g=1;
g<d;
g++)f.lineTo(b[g].x*n,b[g].y*n);
f.lineTo(b[0].x*n,b[0].y*n);
f.closePath();
f.stroke()
}
};
b.prototype.DrawSolidPolygon=function(b,d,g){
if(d){
var f=this.m_ctx,n=this.m_drawScale;
f.beginPath();
f.strokeStyle=this._color(g.color,this.m_alpha);
f.fillStyle=this._color(g.color,this.m_fillAlpha);
f.moveTo(b[0].x*n,b[0].y*n);
for(g=
1;
g<d;
g++)f.lineTo(b[g].x*n,b[g].y*n);
f.lineTo(b[0].x*n,b[0].y*n);
f.closePath();
f.fill();
f.stroke()
}
};
b.prototype.DrawCircle=function(b,d,g){
if(d){
var f=this.m_ctx,n=this.m_drawScale;
f.beginPath();
f.strokeStyle=this._color(g.color,this.m_alpha);
f.arc(b.x*n,b.y*n,d*n,0,2*Math.PI,!0);
f.closePath();
f.stroke()
}
};
b.prototype.DrawSolidCircle=function(b,d,g,f){
if(d){
var n=this.m_ctx,t=this.m_drawScale,v=b.x*t,x=b.y*t;
n.moveTo(0,0);
n.beginPath();
n.strokeStyle=this._color(f.color,this.m_alpha);
n.fillStyle=
this._color(f.color,this.m_fillAlpha);
n.arc(v,x,d*t,0,2*Math.PI,!0);
n.moveTo(v,x);
n.lineTo((b.x+g.x*d)*t,(b.y+g.y*d)*t);
n.closePath();
n.fill();
n.stroke()
}
};
b.prototype.DrawSegment=function(b,d,g){
var f=this.m_ctx,n=this.m_drawScale;
f.strokeStyle=this._color(g.color,this.m_alpha);
f.beginPath();
f.moveTo(b.x*n,b.y*n);
f.lineTo(d.x*n,d.y*n);
f.closePath();
f.stroke()
};
b.prototype.DrawTransform=function(b){
var d=this.m_ctx,g=this.m_drawScale;
d.beginPath();
d.strokeStyle=this._color(16711680,this.m_alpha);

d.moveTo(b.position.x*g,b.position.y*g);
d.lineTo((b.position.x+this.m_xformScale*b.R.col1.x)*g,(b.position.y+this.m_xformScale*b.R.col1.y)*g);
d.strokeStyle=this._color(65280,this.m_alpha);
d.moveTo(b.position.x*g,b.position.y*g);
d.lineTo((b.position.x+this.m_xformScale*b.R.col2.x)*g,(b.position.y+this.m_xformScale*b.R.col2.y)*g);
d.closePath();
d.stroke()
}
})();
var i;
for(i=0;
i<Box2D.postDefs.length;
++i)Box2D.postDefs[i]();
delete Box2D.postDefs;
ig.baked=!0;
ig.module("plugins.box2d.lib").defines(function(){

});

ig.baked=!0;

ig.module("plugins.box2d.game").requires("plugins.box2d.lib","impact.game").defines(function(){
ig.Box2DGame=ig.Game.extend({
collisionRects:[],debugCollisionRects:!1,worldVelocityIterations:6,worldPositionIterations:6,loadLevel:function(b){
for(var c=0;
c<b.layer.length;
c++){
var d=b.layer[c];
if("collision"==d.name){
ig.world=this.createWorldFromMap(d.data,d.width,d.height,d.tilesize);
break
}
}this.parent(b)
},createWorldFromMap:function(b,c,d,g){
var f=new Box2D.Collision.b2AABB;
f.lowerBound.Set(0,0);
f.upperBound.Set((c+
1)*g*Box2D.SCALE,(d+1)*g*Box2D.SCALE);
f=new Box2D.Common.Math.b2Vec2(0,this.gravity*Box2D.SCALE);
world=new Box2D.Dynamics.b2World(f,!0);
b=ig.copy(b);
this.collisionRects=[];
for(f=0;
f<d;
f++)for(var n=0;
n<c;
n++)if(b[f][n]){
var t=this._extractRectFromMap(b,c,d,n,f);
this.collisionRects.push(t)
}for(c=0;
c<this.collisionRects.length;
c++)d=this.collisionRects[c],b=new Box2D.Dynamics.b2BodyDef,b.position.Set(d.x*g*Box2D.SCALE+d.width*g/2*Box2D.SCALE,d.y*g*Box2D.SCALE+d.height*g/2*Box2D.SCALE),b=world.CreateBody(b),
f=new Box2D.Collision.Shapes.b2PolygonShape,f.SetAsBox(d.width*g/2*Box2D.SCALE,d.height*g/2*Box2D.SCALE),b.CreateFixture2(f);
return world
},_extractRectFromMap:function(b,c,d,g,f){
for(var n={
x:g,y:f,width:1,height:1
},t=g+1;
t<c&&b[f][t];
t++)n.width++,b[f][t]=0;
for(c=f+1;
c<d;
c++){
f=0;
for(t=g;
t<g+n.width&&b[c][t];
t++)f++;
if(f==n.width){
n.height++;
for(t=g;
t<g+n.width;
t++)b[c][t]=0
}else break
}return n
},update:function(){
ig.game.gameStart&&!ig.game.box2dPaused&&ig.world&&(ig.world.Step(ig.system.tick,this.worldVelocityIterations,
this.worldPositionIterations),ig.world.ClearForces());
this.parent()
},draw:function(){
this.parent();
if(this.debugCollisionRects)for(var b=this.collisionMap.tilesize,c=0;
c<this.collisionRects.length;
c++){
var d=this.collisionRects[c];
ig.system.context.strokeStyle="#00ff00";
ig.system.context.strokeRect(ig.system.getDrawPos(d.x*b-this.screen.x),ig.system.getDrawPos(d.y*b-this.screen.y),ig.system.getDrawPos(d.width*b),ig.system.getDrawPos(d.height*b))
}
}
})
});
ig.baked=!0;

ig.module("plugins.box2d.debug").requires("impact.game","plugins.box2d.lib").defines(function(){
ig.Box2DDebug=ig.Class.extend({
drawer:null,canvas:null,world:null,alpha:0.5,thickness:1,init:function(b,c,d){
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
ig.system.context.save();
ig.system.context.translate(-ig.game.screen.x*ig.system.scale,-ig.game.screen.y*ig.system.scale);
this.world.DrawDebugData();
ig.system.context.restore()
},clearRect:function(){

},beginPath:function(){
ig.system.context.lineWidth=this.strokeWidth;
ig.system.context.fillStyle=this.fillStyle;
ig.system.context.strokeStyle=this.strokeSyle;
ig.system.context.beginPath()
},arc:function(b,c,d,g,f,n){
ig.system.context.arc(b,
c,d,g,f,n)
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
ig.game.box2dDebug&&this.debugDrawer.draw()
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
x:118,y:139
},splash:new ig.AnimationSheet("branding/splash_118x139.png",118,139),bg:new ig.Image("branding/bg-body-welcome.jpg"),zIndex:1E3,scale:0.7,init:function(b,c,d){
this.parent(b,c,d);
this.anims.idle=new ig.Animation(this.splash,0,[0],!0);
this.currentAnim=
this.anims.idle;
this.pos.x=(ig.system.width-this.size.x)/2;
this.pos.y=-this.size.y-200;
this.pos.y=-1*(ig.system.height-this.size.y);
this.currentAnim.alpha=0;
this.endPosY=(ig.system.height-this.size.y)/2+0.3*(ig.system.height-this.size.y);
b=this.tween({
pos:{
y:this.endPosY
}
},0.48,{
easing:ig.Tween.Easing.Quadratic.EaseOut,onComplete:function(){

}
});
c=this.tween({
currentAnim:{
alpha:1
}
},0.48,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){

}
});
this.endPosY=(ig.system.height-this.size.y)/2;

d=this.tween({
pos:{
y:this.endPosY
}
},0.24,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){

}
});
var g=this.tween({
currentAnim:{
angle:(-32).toRad()
}
},0.24),f=this.tween({
currentAnim:{
angle:(0).toRad()
}
},0.06),n=this.tween({
currentAnim:{
angle:(-32).toRad()
}
},0.06),t=this.tween({
currentAnim:{
angle:(0).toRad()
}
},0.12),v=this.tween({

},1.04,{
onComplete:function(){
ig.game.director.loadLevel(ig.game.director.currentLevel)
}
}),x=this.tween({
currentAnim:{
angle:(-32).toRad()
}
},0.48);
b.chain(d);
d.chain(g);

g.chain(f);
f.chain(n);
n.chain(t);
t.chain(v);
b.start();
c.start();
x.start();
this.currentAnim=this.anims.idle
},createClickableLayer:function(){
console.log("Build clickable layer");
this.checkClickableLayer("branding-splash",_SETTINGS.Branding.Logo.Link,!0)
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==b)return!0;
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",
c)):this.createClickableOutboundLayer(b,c,"branding/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,g){
var f=ig.$new("div");
f.id=b;
document.body.appendChild(f);
$("#"+f.id).css("float","left");
$("#"+f.id).css("position","absolute");
if(ig.ua.mobile){
var n=window.innerHeight/mobileHeight,t=window.innerWidth/mobileWidth;
$("#"+f.id).css("left",this.pos.x*t);
$("#"+f.id).css("top",this.pos.y*n);
$("#"+f.id).css("width",this.size.x*t);
$("#"+f.id).css("height",this.size.y*n)
}else n=w/2-destW/
2,t=h/2-destH/2,console.log(n,t),$("#"+f.id).css("left",n+this.pos.x*multiplier),$("#"+f.id).css("top",t+this.pos.y*multiplier),$("#"+f.id).css("width",this.size.x*multiplier),$("#"+f.id).css("height",this.size.y*multiplier);
g?$("#"+f.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+f.id).html("<a href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>");
dynamicClickableEntityDivs[b]={

};
dynamicClickableEntityDivs[b].width=this.size.x*
multiplier;
dynamicClickableEntityDivs[b].height=this.size.y*multiplier;
dynamicClickableEntityDivs[b].entity_pos_x=this.pos.x;
dynamicClickableEntityDivs[b].entity_pos_y=this.pos.y
},draw:function(){
ig.system.context.fillStyle="#FF9600";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
ig.system.context.drawImage(this.bg.data,0,0,ig.system.width,ig.system.height);
this.parent()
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
if("undefined"==typeof wm){
if(_SETTINGS.Branding.Logo.Enabled)try{
ig.game.spawnEntity(EntityBrandingLogo,this.pos.x,this.pos.y)
}catch(g){
console.log(g)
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
},init:function(b,c,d){
this.parent(b,c,d);
"undefined"==typeof wm&&(_SETTINGS.Branding.Logo.Enabled?(this.size.x=_SETTINGS.Branding.Logo.Width,this.size.y=_SETTINGS.Branding.Logo.Height,this.pos.x=ig.system.width/2-this.size.x/2):this.kill());

this.anims.idle=new ig.Animation(this.logo,0,[0],!0);
this.currentAnim=this.anims.idle;
this.checkClickableLayer("branding-logo",_SETTINGS.Branding.Logo.Link,!0)
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==b)return!0;
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"branding/invisible.png",d))
},createClickableOutboundLayer:function(b,
c,d,g){
var f=ig.$new("div");
f.id=b;
document.body.appendChild(f);
$("#"+f.id).css("float","left");
$("#"+f.id).css("position","absolute");
if(ig.ua.mobile){
var n=window.innerHeight/mobileHeight,t=window.innerWidth/mobileWidth;
$("#"+f.id).css("left",this.pos.x*t);
$("#"+f.id).css("top",this.pos.y*n);
$("#"+f.id).css("width",this.size.x*t);
$("#"+f.id).css("height",this.size.y*n)
}else n=w/2-destW/2,t=h/2-destH/2,console.log(n,t),$("#"+f.id).css("left",n+this.pos.x*multiplier),$("#"+f.id).css("top",t+this.pos.y*
multiplier),$("#"+f.id).css("width",this.size.x*multiplier),$("#"+f.id).css("height",this.size.y*multiplier);
g?$("#"+f.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+f.id).html("<a href='"+c+"'><img style='width:100%;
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
gravityFactor:0,logo:new ig.AnimationSheet("media/graphics/sprites/ui-button-more-games.png",108,64),size:{
x:108,y:64
},init:function(b,c,d){
this.parent(b,c,d);
"undefined"==typeof wm&&(_SETTINGS.MoreGames.Enabled?this.checkClickableLayer("more-games",_SETTINGS.MoreGames.Link,!0):this.kill());
this.anims.idle=new ig.Animation(this.logo,0,[0],!0);
this.currentAnim=this.anims.idle
},
doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==b)return!0;
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"branding/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,g){
var f=ig.$new("div");
f.id=b;
document.body.appendChild(f);
$("#"+f.id).css("float","left");
$("#"+f.id).css("position","absolute");

if(ig.ua.mobile){
var n=window.innerHeight/mobileHeight,t=window.innerWidth/mobileWidth;
$("#"+f.id).css("left",this.pos.x*t);
$("#"+f.id).css("top",this.pos.y*n);
$("#"+f.id).css("width",this.size.x*t);
$("#"+f.id).css("height",this.size.y*n)
}else n=w/2-destW/2,t=h/2-destH/2,console.log(n,t),$("#"+f.id).css("left",n+this.pos.x*multiplier),$("#"+f.id).css("top",t+this.pos.y*multiplier),$("#"+f.id).css("width",this.size.x*multiplier),$("#"+f.id).css("height",this.size.y*multiplier);
g?$("#"+f.id).html("<a target='_blank' href='"+
c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+f.id).html("<a href='"+c+"'><img style='width:100%;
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
ig.baked=!0;

ig.module("game.entities.opening").requires("impact.entity").defines(function(){
EntityOpening=ig.Entity.extend({
size:{
x:48,y:48
},move:0,mIconAnim:0,shieldAnim:0,titleAnim:0,shieldImage:new ig.Image("media/graphics/opening/shield.png"),mIconImage:new ig.Image("media/graphics/opening/m_icon.png"),titleImage:new ig.Image("media/graphics/opening/title.png"),init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.initTimer=new ig.Timer(0.2);
try{
ig.game.openingSound.play()
}catch(b){
console.log(b)
}
},
update:function(){
this.parent();
this.initTimer&&0<this.initTimer.delta()&&(this.initTimer=null,this.sheildTimer=new ig.Timer(0.05));
this.sheildTimer&&0<this.sheildTimer.delta()&&(3>this.shieldAnim?(this.shieldAnim++,this.sheildTimer.reset()):(this.sheildTimer=null,this.moveTimer=new ig.Timer(0.0010),this.mIconTimer=new ig.Timer(0.05),this.titleTimer=new ig.Timer(0.15)));
this.moveTimer&&0<this.moveTimer.delta()&&(this.move+=0.3,this.moveTimer.reset());
this.mIconTimer&&0<this.mIconTimer.delta()&&(12>
this.mIconAnim?(this.mIconAnim++,this.moveTimer.reset()):this.mIconTimer=null);
this.titleTimer&&0<this.titleTimer.delta()&&(11>this.titleAnim?(this.titleAnim++,this.titleTimer.reset()):(this.titleTimer=null,this.nextLevelTimer=new ig.Timer(1)));
this.nextLevelTimer&&0<this.nextLevelTimer.delta()&&(this.nextLevelTimer=null,ig.game.director.nextLevel(),ig.system.context.globalAlpha=1,ig.game.playBackgroundMusic())
},draw:function(){
if(!ig.global.wm){
this.nextLevelTimer&&0>this.nextLevelTimer.delta()&&
(ig.system.context.globalAlpha=-this.nextLevelTimer.delta());
if(this.moveTimer){
var b=ig.system.context;
b.save();
var c=ig.system.width/2,d=ig.system.height/2;
b.translate(c,d);
b.rotate(this.move*Math.PI/180);
b.beginPath();
b.moveTo(0,0);
for(var g=0,f=1;
48>=f;
f+=1)b.lineTo(0+800*Math.cos(2*f*Math.PI/48),0+800*Math.sin(2*f*Math.PI/48)),g++,2==g&&(g=0,b.lineTo(0,0));
b.translate(-c,-d);
c=b.createRadialGradient(c,d,100,c,d,250);
c.addColorStop(0,"rgba(255,255,255,0.1)");
c.addColorStop(1,"rgba(0,0,0,0)");

b.fillStyle=c;
b.fill();
b.restore()
}this.parent();
this.shieldImage.drawTile(ig.system.width/2-91,0-(768-ig.system.height)/2,this.shieldAnim,182,768);
this.moveTimer&&(this.mIconImage.drawTile(ig.system.width/2-96,ig.system.height/2-70,this.mIconAnim,166,160),this.titleImage.drawTile(ig.system.width/2-164,ig.system.height/2+100,this.titleAnim,328,61));
ig.system.context.globalAlpha=1
}
}
})
});
ig.baked=!0;

ig.module("plugins.box2d.entity").requires("impact.entity","plugins.box2d.game").defines(function(){
ig.Box2DEntity=ig.Entity.extend({
body:null,angle:0,box2dType:null,dynamicType:null,density:null,friction:null,restitution:null,rotate:null,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||this.createBody()
},createBody:function(){
var b=new Box2D.Dynamics.b2BodyDef;
b.position=new Box2D.Common.Math.b2Vec2((this.pos.x+this.size.x/2)*Box2D.SCALE,(this.pos.y+this.size.y/2)*Box2D.SCALE);
this.rotate&&
(b.angle=this.rotate*Math.PI/180);
null==this.dynamicType||0==this.dynamicType?b.type=Box2D.Dynamics.b2Body.b2_dynamicBody:1==this.dynamicType?b.type=Box2D.Dynamics.b2Body.b2_kinematicBody:2==this.dynamicType&&(b.type=Box2D.Dynamics.b2Body.b2_staticBody);
this.body=ig.world.CreateBody(b);
b=new Box2D.Dynamics.b2FixtureDef;
null==this.box2dType||0==this.box2dType?(b.shape=new Box2D.Collision.Shapes.b2PolygonShape,b.shape.SetAsBox(this.size.x/2*Box2D.SCALE,this.size.y/2*Box2D.SCALE)):1==this.box2dType&&
(b.shape=new Box2D.Collision.Shapes.b2CircleShape,b.shape.SetRadius(this.size.x/2*Box2D.SCALE));
this.density&&(b.density=this.density);
this.friction&&(b.friction=this.friction);
this.restitution&&(b.restitution=this.restitution);
this.body.CreateFixture(b);
this.body.SetUserData(this)
},update:function(){
var b=this.body.GetPosition();
this.pos={
x:b.x/Box2D.SCALE-this.size.x/2,y:b.y/Box2D.SCALE-this.size.y/2
};
this.angle=this.body.GetAngle().round(2);
this.currentAnim&&(this.currentAnim.update(),this.currentAnim.angle=
this.angle)
},kill:function(){
ig.world.DestroyBody(this.body);
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.pointer").requires("impact.entity","plugins.box2d.entity").defines(function(){
EntityPointer=ig.Box2DEntity.extend({
type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,isClicking:!1,isHovering:!1,check:function(b){
this.isHovering=!0;
this.isClicking&&"function"==typeof b.clicked&&b.clicked();
this.isHovering&&"function"==typeof b.hovered&&b.hovered();
this.isReleased&&"function"==typeof b.released&&b.released()
},update:function(){
if(ig.ua.mobile){
var b=window.innerHeight/mobileHeight;

this.pos.x=ig.input.mouse.x/(window.innerWidth/mobileWidth)-this.size.x/2+ig.game.screen.x;
this.pos.y=ig.input.mouse.y/b-this.size.y/2
}else this.pos.x=ig.input.mouse.x/multiplier-this.size.x/2+ig.game.screen.x,this.pos.y=ig.input.mouse.y/multiplier-this.size.y/2;
this.isClicking=ig.input.pressed("click");
this.isReleased=ig.input.released("click")
}
})
});
ig.baked=!0;

ig.module("game.entities.pointer-selector").requires("game.entities.pointer").defines(function(){
EntityPointerSelector=EntityPointer.extend({
zIndex:1E3,box2dType:null,dynamicType:0,density:null,friction:null,restitution:null,rotate:null,canKill:null,_wmDrawBox:!0,_wmBoxColor:"rgba(0, 0, 255, 0.7)",pointer:!0,TargetObject:null,size:{
x:5,y:5
},init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.addB2ContactListener()
},createBody:function(){
var b=new Box2D.Dynamics.b2BodyDef;
b.position=new Box2D.Common.Math.b2Vec2((this.pos.x+
this.size.x/2)*Box2D.SCALE,(this.pos.y+this.size.y/2)*Box2D.SCALE);
this.rotate&&(b.angle=this.rotate*Math.PI/180);
null==this.dynamicType||0==this.dynamicType?b.type=Box2D.Dynamics.b2Body.b2_dynamicBody:1==this.dynamicType?b.type=Box2D.Dynamics.b2Body.b2_kinematicBody:2==this.dynamicType&&(b.type=Box2D.Dynamics.b2Body.b2_staticBody);
this.body=ig.world.CreateBody(b);
b=new Box2D.Dynamics.b2FixtureDef;
null==this.box2dType||0==this.box2dType?(b.shape=new Box2D.Collision.Shapes.b2PolygonShape,b.shape.SetAsBox(this.size.x/
2*Box2D.SCALE,this.size.y/2*Box2D.SCALE)):1==this.box2dType&&(b.shape=new Box2D.Collision.Shapes.b2CircleShape,b.shape.SetRadius(this.size.x/2*Box2D.SCALE));
this.density&&(b.density=this.density);
this.friction&&(b.friction=this.friction);
this.restitution&&(b.restitution=this.restitution);
b.isSensor=!0;
this.body.CreateFixture(b);
new Box2D.Dynamics.b2ContactListener;
this.body.SetUserData(this)
},update:function(){
this.parent();
if(!ig.ua.iOS||ig.ua.iOS6){
ig.input.pressed("click")&&(this.clicking=!0);

ig.input.released("click")&&(this.clicking=!1);
var b=new Box2D.Common.Math.b2Vec2((this.pos.x+this.size.x/2)*Box2D.SCALE,(this.pos.y+this.size.y/2)*Box2D.SCALE);
this.body.SetPosition(b);
this.currentAnim&&(this.currentAnim.update(),this.currentAnim.angle=this.angle);
this.targetObject&&ig.input.pressed("click")&&(this.clicktargetObjectTimer=new ig.Timer(0.1));
this.clicktargetObjectTimer&&0<this.clicktargetObjectTimer.delta()&&(this.clicktargetObjectTimer=null,this.checkClickBlock())
}
},checkClickBlock:function(){
this.targetObject&&
"function"==typeof this.targetObject.clicked&&(console.log("checkClickBlock"),this.targetObject.clicked())
},checkClickWhenFirstClickBlock:function(){
this.clicking&&this.targetObject&&"function"==typeof this.targetObject.clicked&&(console.log("checkClickWhenFirstClickBlock"),this.targetObject.clicked(),this.clicking=!1)
},addB2ContactListener:function(){
var b=new Box2D.Dynamics.b2ContactListener;
b.BeginContact=function(b){
var d=ig.game.getEntitiesByType(EntityPointer)[0];
fxA=b.GetFixtureA();
fxB=b.GetFixtureB();

sA=fxA.IsSensor();
sB=fxB.IsSensor();
if(sA&&!sB||sB&&!sA)d.targetObject=sA?fxB.GetBody().GetUserData():fxA.GetBody().GetUserData(),d.checkClickWhenFirstClickBlock()
};
b.EndContact=function(b){
fxA=b.GetFixtureA();
fxB=b.GetFixtureB();
sA=fxA.IsSensor();
sB=fxB.IsSensor();
if(sA&&!sB||sB&&!sA)sA?(console.log("EndSensorContact"),fxB.GetBody().GetUserData()==ig.game.getEntitiesByType(EntityPointer)[0].targetObject&&(ig.game.getEntitiesByType(EntityPointer)[0].targetObject=null)):(console.log("EndSensorContact"),
fxA.GetBody().GetUserData()==ig.game.getEntitiesByType(EntityPointer)[0].targetObject&&(ig.game.getEntitiesByType(EntityPointer)[0].targetObject=null))
};
b.PostSolve=function(){

};
b.PreSolve=function(){

};
ig.world.SetContactListener(b)
},draw:function(){
this.parent()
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
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"media/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,g){
var f=ig.$new("div");
f.id=b;
document.body.appendChild(f);
$("#"+f.id).css("float","left");
$("#"+f.id).css("width",this.size.x*multiplier);
$("#"+f.id).css("height",this.size.y*multiplier);
$("#"+f.id).css("position","absolute");
var n=w/2-destW/2,t=h/2-destH/2;

w==mobileWidth?($("#"+f.id).css("left",this.pos.x),$("#"+f.id).css("top",this.pos.y)):($("#"+f.id).css("left",n+this.pos.x*multiplier),$("#"+f.id).css("top",t+this.pos.y*multiplier));
g?$("#"+f.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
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

ig.module("game.entities.stage").requires("impact.entity").defines(function(){
EntityStage=ig.Entity.extend({
size:{
x:61,y:67
},stage:null,animSheet:new ig.AnimationSheet("media/graphics/sprites/menu/stage-bg.png",61,67),type:ig.Entity.TYPE.B,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("locked",1,[0]);
this.addAnim("unlocked",1,[1]);
this.addAnim("one",1,[2]);
this.addAnim("two",1,[3]);
this.addAnim("three",1,[4]);
ig.global.wm||(this.initTimer=new ig.Timer(0.01))
},update:function(){
this.parent();

this.initTimer&&0<this.initTimer.delta()&&(this.initTimer=null,this.updateStage())
},clicked:function(){

},released:function(){
if(this.currentAnim!=this.anims.locked){
ig.game.director.loadLevel(3+this.stage);
ig.game.currentLevel=this.stage;
try{
ig.game.clickNextSound.play()
}catch(b){
console.log(b)
}
}
},updateStage:function(){
this.currentAnim=ig.game.levelUnlocked[this.stage]>=ig.game.scorePerStage[this.stage][2]?this.anims.three:ig.game.levelUnlocked[this.stage]>=ig.game.scorePerStage[this.stage][1]?this.anims.two:
ig.game.levelUnlocked[this.stage]>=ig.game.scorePerStage[this.stage][0]?this.anims.one:0==ig.game.levelUnlocked[this.stage]?this.anims.unlocked:this.anims.locked
},draw:function(){
this.parent();
ig.global.wm||(ig.system.context.font="35px MarketFelt",ig.system.context.fillStyle="#000000",ig.system.context.fillText(this.stage+1,this.pos.x+this.size.x/2-ig.system.context.measureText(this.stage+1).width/2+2,this.pos.y+45+2),ig.system.context.fillStyle="#ffffff",ig.system.context.fillText(this.stage+1,
this.pos.x+this.size.x/2-ig.system.context.measureText(this.stage+1).width/2,this.pos.y+45))
}
})
});
ig.baked=!0;

ig.module("game.entities.ui-pause-bg").requires("impact.entity").defines(function(){
EntityUiPauseBg=ig.Entity.extend({
size:{
x:283,y:335
},zIndex:90,animSheet:new ig.AnimationSheet("media/graphics/sprites/pause-bg.png",283,335),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.initPos=this.pos.x
},fadeIn:function(){
this.tween({
pos:{
x:(ig.system.width-this.size.x)/2+ig.game.screen.x
}
},0.3,{
easing:ig.Tween.Easing.Quadratic.EaseInOut,onComplete:function(){

}
}).start()
},fadeOut:function(){
this.tween({
pos:{
x:this.initPos
}
},
0.3,{
easing:ig.Tween.Easing.Quadratic.EaseInOut,onComplete:function(){
ig.game.getEntitiesByType(EntityUiPauseBg)[0].kill();
ig.game.getEntitiesByType(EntityUiButtonHomeBig)[0].kill();
ig.game.getEntitiesByType(EntityUiButtonResumeBig)[0].kill();
ig.game.box2dPaused=!1;
ig.game.getEntitiesByType(EntityBrainMain)[0].enableBlock();
ig.game.getEntitiesByType(EntityBrainMain)[0].enableUiButton()
}
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.ui-button").requires("impact.entity").defines(function(){
EntityUiButton=ig.Entity.extend({
size:{
x:48,y:48
},type:ig.Entity.TYPE.B,zIndex:200,gamePointer:null,imgSheet:new ig.Image("media/graphics/sprites/ui-button.png"),init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.pauseMenuButton(),this.resultPageButton())
},ready:function(){
this.gamePointer=ig.game.getEntitiesByType(EntityPointer)[0];
ig.ua.mobile&&(this.initPos=this.pos.x)
},resultPageButton:function(){
this.gamePointer=
ig.game.getEntitiesByType(EntityPointer)[0];
if(this.resultBG=ig.game.getEntitiesByType(EntityUiResultBg)[0])this.resultInitPosX=this.pos.x-this.resultBG.pos.x
},pauseMenuButton:function(){
this.gamePointer=ig.game.getEntitiesByType(EntityPointer)[0];
if(this.pauseBG=ig.game.getEntitiesByType(EntityUiPauseBg)[0])this.pauseInitPosX=this.pos.x-this.pauseBG.pos.x
},clicked:function(){
try{
ig.game.clickButtonSound.play()
}catch(b){
console.log(b)
}this.isClicking=!0;
this.currentAnim=this.anims.clicked
},released:function(){
this.isClicking&&
(this.isClicking=!1,this.currentAnim=this.anims.idle,this.action())
},action:function(){

},update:function(){
this.parent();
if(!ig.global.wm){
if(this.isClicking&&(this.gamePointer.pos.x+this.gamePointer.size.x<this.pos.x||this.gamePointer.pos.x>this.pos.x+this.size.x||this.gamePointer.pos.y+this.gamePointer.size.y<this.pos.y||this.gamePointer.pos.y>this.pos.y+this.size.y))this.isClicking=!1,this.currentAnim=this.anims.idle;
this.pauseInitPosX&&(this.pos.x=this.pauseBG.pos.x+this.pauseInitPosX);
this.resultInitPosX&&
(this.pos.x=this.resultBG.pos.x+this.resultInitPosX)
}
}
})
});
ig.baked=!0;
ig.module("game.entities.ui-button-help-big").requires("game.entities.ui-button").defines(function(){
EntityUiButtonHelpBig=EntityUiButton.extend({
size:{
x:108,y:64
},animSheet:new ig.AnimationSheet("media/graphics/sprites/ui-button-big.png",108,64),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[2]);
this.addAnim("clicked",1,[3])
}
})
});
ig.baked=!0;

ig.module("game.entities.ui-button-resume-big").requires("game.entities.ui-button").defines(function(){
EntityUiButtonResumeBig=EntityUiButton.extend({
size:{
x:108,y:64
},animSheet:new ig.AnimationSheet("media/graphics/sprites/ui-button-big.png",108,64),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[4]);
this.addAnim("clicked",1,[5])
},action:function(){
ig.game.getEntitiesByType(EntityUiPauseBg)[0].fadeOut()
}
})
});
ig.baked=!0;

ig.module("game.entities.ui-button-home-big").requires("game.entities.ui-button").defines(function(){
EntityUiButtonHomeBig=EntityUiButton.extend({
size:{
x:108,y:64
},animSheet:new ig.AnimationSheet("media/graphics/sprites/ui-button-big.png",108,64),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.addAnim("clicked",1,[1])
},action:function(){
ig.game.box2dPaused=!1;
ig.game.director.loadLevel(2)
}
})
});
ig.baked=!0;

ig.module("game.entities.ui-button-restart-big").requires("game.entities.ui-button").defines(function(){
EntityUiButtonRestartBig=EntityUiButton.extend({
size:{
x:108,y:64
},animSheet:new ig.AnimationSheet("media/graphics/sprites/ui-button-big.png",108,64),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[10]);
this.addAnim("clicked",1,[11])
},action:function(){
ig.game.box2dPaused=!1;
ig.game.director.reloadLevel()
}
})
});
ig.baked=!0;

ig.module("game.entities.ui-result-bg").requires("impact.entity").defines(function(){
EntityUiResultBg=ig.Entity.extend({
size:{
x:283,y:335
},zIndex:90,animPage:null,score:0,bonusScore:0,totalScore:0,animSheet:new ig.AnimationSheet("media/graphics/sprites/pause-bg.png",283,335),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[1]);
this.initPos=this.pos.x;
this.brain=ig.game.getEntitiesByType(EntityBrainMain)[0]
},fadeIn:function(){
this.tween({
pos:{
x:(ig.system.width-this.size.x)/2+ig.game.screen.x
}
},
0.3,{
easing:ig.Tween.Easing.Quadratic.EaseInOut,onComplete:function(){
ig.game.getEntitiesByType(EntityUiStar)[0].startFillStar()
}
}).start()
},fadeOut:function(){
this.tween({
pos:{
x:this.initPos
}
},0.3,{
easing:ig.Tween.Easing.Quadratic.EaseInOut,onComplete:function(){
ig.game.getEntitiesByType(EntityUiPauseBg)[0].kill();
ig.game.getEntitiesByType(EntityUiButtonHomeBig)[0].kill();
ig.game.getEntitiesByType(EntityUiButtonResumeBig)[0].kill()
}
}).start()
},update:function(){
this.parent();
this.score<this.brain.score?
this.score+=20:this.score>this.brain.score&&(this.score=this.brain.score);
this.bonusScore<this.brain.bonusScore?this.bonusScore+=20:this.bonusScore>this.brain.bonusScore&&(this.bonusScore=this.brain.bonusScore);
this.totalScore<this.brain.totalScore?this.totalScore+=20:this.totalScore>this.brain.totalScore&&(this.totalScore=this.brain.totalScore)
},draw:function(){
this.parent();
ig.system.context.fillStyle="#ffffff";
ig.system.context.font="20px MarketFelt";
ig.system.context.fillText(_STRINGS.Game.Score+
" :",this.pos.x-ig.game.screen.x+42,this.pos.y+180);
ig.system.context.fillText(this.score,this.pos.x-ig.game.screen.x+160,this.pos.y+180);
ig.system.context.fillText(_STRINGS.Game.BonusScore+" :",this.pos.x-ig.game.screen.x+42,this.pos.y+213);
ig.system.context.fillText(this.bonusScore,this.pos.x-ig.game.screen.x+160,this.pos.y+213);
ig.system.context.font="24px MarketFelt";
ig.system.context.fillText(_STRINGS.Game.TotalScore+" :",this.pos.x-ig.game.screen.x+42,this.pos.y+245);
ig.system.context.fillText(this.totalScore,
this.pos.x-ig.game.screen.x+160,this.pos.y+245)
}
})
});
ig.baked=!0;
ig.module("game.entities.ui-button-home").requires("game.entities.ui-button").defines(function(){
EntityUiButtonHome=EntityUiButton.extend({
size:{
x:52,y:51
},animSheet:new ig.AnimationSheet("media/graphics/sprites/ui-button.png",52,51),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.addAnim("clicked",1,[1])
},action:function(){
ig.game.director.loadLevel(1);
ig.game.endGame()
}
})
});
ig.baked=!0;

ig.module("game.entities.ui-button-restart").requires("game.entities.ui-button").defines(function(){
EntityUiButtonRestart=EntityUiButton.extend({
size:{
x:52,y:51
},animSheet:new ig.AnimationSheet("media/graphics/sprites/ui-button.png",52,51),resultPg:!1,init:function(b,c,d){
this.parent(b,c,d);
if(ig.global.wm||this.resultPg)this.addAnim("idle",1,[12]),this.addAnim("clicked",1,[13])
},update:function(){
this.parent();
1<ig.game.director.currentLevel&&null!=this.initPos&&(this.pos.x=this.initPos+ig.game.screen.x)
},
action:function(){
ig.game.director.reloadLevel()
},draw:function(){
this.parent();
!ig.global.wm&&!this.resultPg&&(this.isClicking?this.imgSheet.drawTile(0,104,13,52,51):this.imgSheet.drawTile(0,104,12,52,51))
}
})
});
ig.baked=!0;

ig.module("game.entities.ui-button-next").requires("game.entities.ui-button").defines(function(){
EntityUiButtonNext=EntityUiButton.extend({
size:{
x:52,y:51
},animSheet:new ig.AnimationSheet("media/graphics/sprites/ui-button.png",52,51),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[16]);
this.addAnim("clicked",1,[17]);
if(0>ig.game.levelUnlocked[ig.game.currentLevel+1]||null==ig.game.levelUnlocked[ig.game.currentLevel+1])this.currentAnim.alpha=0,this.type=ig.Entity.TYPE.A
},action:function(){
try{
ig.game.clickNextSound.play()
}catch(b){
console.log(b)
}ig.game.currentLevel++;

ig.game.director.nextLevel();
ig.game.endGame()
}
})
});
ig.baked=!0;

ig.module("game.entities.ui-star").requires("impact.entity").defines(function(){
EntityUiStar=ig.Entity.extend({
size:{
x:62,y:59
},life:3,animSheet:new ig.AnimationSheet("media/graphics/sprites/ui-star.png",62,59),starImg:new ig.Image("media/graphics/sprites/ui-star-draw.png"),starFill:null,zIndex:100,id:null,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.resultPageButton()
},resultPageButton:function(){
this.gamePointer=ig.game.getEntitiesByType(EntityPointer)[0];
if(this.resultBG=
ig.game.getEntitiesByType(EntityUiResultBg)[0])this.resultInitPosX=this.pos.x-this.resultBG.pos.x
},startFillStar:function(){
this.starFill=this.size.y;
this.starFillSpeed=150
},update:function(){
this.parent();
this.resultInitPosX&&(this.pos.x=this.resultBG.pos.x+this.resultInitPosX);
if(this.starFillSpeed)if(0<this.starFill)this.starFill-=this.starFillSpeed*ig.system.tick;
else if(0==this.starFill){
this.fillAnotherStar();
this.starFillSpeed=null;
try{
ig.game.gainHeartSound.play()
}catch(b){
console.log(b)
}
}else 0>
this.starFill&&(this.starFill=0)
},fillAnotherStar:function(){
if(ig.game.getEntitiesByType(EntityBrainMain)[0].totalScore>=ig.game.scorePerStage[ig.game.currentLevel][this.id]){
var b=ig.game.getEntitiesByType(EntityUiStar);
for(i=0;
i<b.length;
i++)if(b[i].id==this.id+1){
b[i].startFillStar();
break
}
}
},draw:function(){
this.parent();
null!=this.starFill&&(ig.system.context.globalAlpha=0>=this.starFill?1:0.3,this.starImg.draw(this.pos.x-ig.game.screen.x,this.pos.y+this.starFill,0,this.starFill,this.size.x,
this.size.y-this.starFill),ig.system.context.globalAlpha=1)
}
})
});
ig.baked=!0;

ig.module("game.levels.opening").requires("impact.image","game.entities.opening").defines(function(){
LevelOpening={
entities:[{
type:"EntityOpening",x:412,y:84
}],layer:[{
name:"collision",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:16,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
}
});
ig.baked=!0;

ig.module("game.entities.static-wood").requires("impact.entity","plugins.box2d.entity").defines(function(){
EntityStaticWood=ig.Box2DEntity.extend({
size:{
x:35,y:32
},offset:{
x:4,y:3
},box2dType:0,dynamicType:2,density:1,friction:0.1,restitution:null,animFrame:0,animSheet:new ig.AnimationSheet("media/graphics/sprites/wood-block.png",41,39),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[this.animFrame])
}
})
});
ig.baked=!0;

ig.module("game.entities.dynamic").requires("impact.entity","plugins.box2d.entity").defines(function(){
EntityDynamic=ig.Box2DEntity.extend({
size:{
x:48,y:48
},canClick:!1,init:function(b,c,d){
this.parent(b,c,d);
this.initTimer=new ig.Timer(0.5);
ig.ua.iOS&&!ig.ua.iOS6&&(this.type=ig.Entity.TYPE.B)
},ready:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]
},update:function(){
this.parent();
this.initTimer&&0<this.initTimer.delta()&&(this.initTimer=null,this.canClick=!0);
this.currentAnim==
this.anims.die&&0<this.currentAnim.loopCount&&this.kill();
this.pos.y>ig.system.height&&this.kill()
},clicked:function(){
console.log("click");
if(this.canClick){
try{
ig.game.clickBlockSound.play()
}catch(b){
console.log(b)
}this.canClick=!1;
this.currentAnim=this.anims.die.rewind()
}
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.dynamic-block4").requires("game.entities.dynamic").defines(function(){
EntityDynamicBlock4=EntityDynamic.extend({
size:{
x:66,y:67
},offset:{
x:6,y:6
},box2dType:0,dynamicType:0,density:1,friction:null,restitution:0.2,name:"EntityDynamicBlock4",animSheet:new ig.AnimationSheet("media/graphics/sprites/dynamic-block4.png",79,79),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.5,[0,1,2]);
this.addAnim("die",0.05,[3,4,5,6,7])
}
})
});
ig.baked=!0;

ig.module("game.entities.dynamic-block1").requires("game.entities.dynamic").defines(function(){
EntityDynamicBlock1=EntityDynamic.extend({
size:{
x:35,y:35
},offset:{
x:2,y:2
},box2dType:0,dynamicType:0,density:1,friction:null,restitution:null,name:"EntityDynamicBlock1",animSheet:new ig.AnimationSheet("media/graphics/sprites/dynamic-block1.png",39,39),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.5,[0,1,2]);
this.addAnim("die",0.05,[3,4,5,6,7])
}
})
});
ig.baked=!0;

ig.module("game.entities.target-cheese").requires("impact.entity","plugins.box2d.entity").defines(function(){
EntityTargetCheese=ig.Box2DEntity.extend({
size:{
x:165,y:63
},offset:{
x:4,y:0
},type:ig.Entity.TYPE.B,box2dType:0,dynamicType:2,density:1,friction:0.2,restitution:0.2,animSheet:new ig.AnimationSheet("media/graphics/sprites/cheese.png",173,68),name:"EntityTargetCheese",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
}
})
});
ig.baked=!0;

ig.module("game.entities.player-mouse").requires("impact.entity","plugins.box2d.entity").defines(function(){
EntityPlayerMouse=ig.Box2DEntity.extend({
size:{
x:36,y:39
},offset:{
x:4,y:0
},zIndex:100,box2dType:0,dynamicType:0,density:1,friction:null,restitution:null,gameClear:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/mouse.png",45,41),tailImg:new ig.Image("media/graphics/sprites/mouse-tail.png"),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
},ready:function(){
this.targetCheese=
ig.game.getEntitiesByType(EntityTargetCheese)[0];
ig.game.getEntitiesByType(EntityDynamicBlock10)[0]&&(this.verticalBlock=ig.game.getEntitiesByType(EntityDynamicBlock10));
ig.game.getEntitiesByType(EntityDynamicBlock11)[0]&&(this.slopeBlock=ig.game.getEntitiesByType(EntityDynamicBlock11))
},update:function(){
this.parent();
this.gameClear||(this.checkCollisionWithBlock(),this.checkOutOfScreen())
},checkOutOfScreen:function(){
this.pos.y>ig.system.height&&ig.game.director.reloadLevel()
},checkCollisionWithBlock:function(){
for(var b=
this.body.GetContactList();
b;
){
if(this.verticalBlock)for(i=0;
i<this.verticalBlock.length;
i++)if(b.other.GetUserData()==this.verticalBlock[i]&&this.pos.y+0.9*this.size.y<=this.verticalBlock[i].pos.y&&0.1>this.body.GetLinearVelocity().y&&-0.1<this.body.GetLinearVelocity().y){
var c=this.verticalBlock[i].body.GetLinearVelocity().x;
this.body.SetLinearVelocity(new Box2D.Common.Math.b2Vec2(c,0))
}if(this.slopeBlock)for(j=0;
j<this.slopeBlock.length;
j++)if(b.other.GetUserData()==this.slopeBlock[j]&&this.pos.y+
0.9*this.size.y<=this.slopeBlock[j].pos.y&&0.5>this.body.GetLinearVelocity().x+this.body.GetLinearVelocity().y&&-0.5<this.body.GetLinearVelocity().x+this.body.GetLinearVelocity().y){
var c=this.slopeBlock[j].body.GetLinearVelocity().x,d=this.slopeBlock[j].body.GetLinearVelocity().y;
this.body.SetLinearVelocity(new Box2D.Common.Math.b2Vec2(c,d))
}if(b.other.GetUserData()==this.targetCheese&&this.pos.y+0.9*this.size.y<=this.targetCheese.pos.y)if(0.4>this.body.GetLinearVelocity().y&&-0.4<this.body.GetLinearVelocity().y&&
0.4>this.body.GetLinearVelocity().x&&-0.4<this.body.GetLinearVelocity().x)if(null==this.idleTimer)this.idleTimer=new ig.Timer(1);
else{
if(this.idleTimer&&0<=this.idleTimer.delta()){
this.idleTimer=null;
this.gameClear=!0;
ig.game.getEntitiesByType(EntityBrainMain)[0].spawnLevelClearPage();
try{
ig.game.completeLevelSound.play()
}catch(g){
console.log(g)
}
}
}else this.idleTimer&&(this.idleTimer=null);
b=b.next
}
},draw:function(){
this.tailImg.draw(this.pos.x+this.size.x/2-7-ig.game.screen.x,this.pos.y-this.size.y/
2-ig.game.screen.y);
this.parent();
ig.global.wm||(ig.system.context.font="bold 15px Arial")
}
})
});
ig.baked=!0;

ig.module("game.entities.ui-button-sound").requires("game.entities.ui-button").defines(function(){
EntityUiButtonSound=EntityUiButton.extend({
size:{
x:52,y:51
},soundOn:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/ui-button.png",52,51),init:function(b,c,d){
this.parent(b,c,d);
if(ig.global.wm||3>ig.game.director.currentLevel)this.addAnim("idle",1,[8]),this.addAnim("clicked",1,[9]),this.addAnim("soundOff - idle",1,[10]),this.addAnim("soundOff - clicked",1,[11]);
ig.global.wm||this.initSoundIcon()
},
initSoundIcon:function(){
ig.ua.mobile?ig.game.jukebox.player.isPlaying||(this.soundOn=!1,3>ig.game.director.currentLevel&&(this.addAnim("idle",1,[10]),this.addAnim("clicked",1,[11]),this.currentAnim=this.anims.idle)):0==ig.music.volume&&(this.soundOn=!1,3>ig.game.director.currentLevel&&(this.addAnim("idle",1,[10]),this.addAnim("clicked",1,[11]),this.currentAnim=this.anims.idle))
},action:function(){
this.soundOn?(this.soundOn=!1,3>ig.game.director.currentLevel&&(this.addAnim("idle",1,[10]),this.addAnim("clicked",
1,[11]),this.currentAnim=this.anims.idle),this.disableSound()):(this.soundOn=!0,3>ig.game.director.currentLevel&&(this.addAnim("idle",1,[8]),this.addAnim("clicked",1,[9]),this.currentAnim=this.anims.idle),this.enableSound())
},disableSound:function(){
ig.ua.mobile?(ig.game.jukebox.player.pause(),ig.game.jukebox.player.setVolume(0.01)):(ig.music.volume=0,ig.Sound.enabled=!1);
Howler.mute()
},enableSound:function(){
ig.ua.mobile?(ig.game.jukebox.player.resume(),ig.game.jukebox.player.setVolume(1)):(ig.music.volume=
1,ig.Sound.enabled=!0);
Howler.unmute()
},update:function(){
this.parent();
2<ig.game.director.currentLevel&&null!=this.initPos&&(this.pos.x=this.initPos+ig.game.screen.x)
},draw:function(){
this.parent();
ig.global.wm||2<ig.game.director.currentLevel&&(this.soundOn?this.isClicking?this.imgSheet.drawTile(0,52,9,52,51):this.imgSheet.drawTile(0,52,8,52,51):this.isClicking?this.imgSheet.drawTile(0,52,11,52,51):this.imgSheet.drawTile(0,52,10,52,51))
}
})
});
ig.baked=!0;

ig.module("game.entities.ui-button-pause").requires("game.entities.ui-button").defines(function(){
EntityUiButtonPause=EntityUiButton.extend({
size:{
x:52,y:51
},animSheet:new ig.AnimationSheet("media/graphics/sprites/ui-button.png",52,51),init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm&&(this.addAnim("idle",1,[4]),this.addAnim("clicked",1,[5]))
},ready:function(){
this.parent();
this.brain=ig.game.getEntitiesByType(EntityBrainMain)[0]
},update:function(){
this.parent();
1<ig.game.director.currentLevel&&
null!=this.initPos&&(this.pos.x=this.initPos+ig.game.screen.x)
},action:function(){
ig.game.box2dPaused=!0;
this.brain.disableBlock();
this.brain.disableUiButton();
ig.game.getEntitiesByType(EntityBrainMain)[0].spawnPauseMenu()
},draw:function(){
this.parent();
ig.global.wm||(this.isClicking?this.imgSheet.drawTile(0,0,5,52,51):this.imgSheet.drawTile(0,0,4,52,51))
}
})
});
ig.baked=!0;

ig.module("game.entities.brain-main").requires("impact.entity").defines(function(){
EntityBrainMain=ig.Entity.extend({
size:{
x:48,y:48
},img:new ig.Image("media/graphics/backgrounds/desktop/background.jpg"),bgX:0,bgY:0,zIndex:300,score:0,bonusScore:0,totalScore:1800,init:function(b,c,d){
this.parent(b,c,d);
ig.game.box2dPaused=!1
},ready:function(){
ig.ua.mobile&&this.initCameraPosition();
this.gameTimer=new ig.Timer(45)
},initCameraPosition:function(){
var b=ig.game.getEntitiesByType(EntityPlayerMouse)[0];

b.pos.x+b.size.x/2>1.5*ig.system.width?ig.game.screen.x=ig.system.width:b.pos.x+b.size.x/2>ig.system.width/2&&(ig.game.screen.x=b.pos.x+b.size.x/2-ig.system.width/2)
},clicked:function(){
this.isClicking=!0;
this.currentMousePosition=ig.ua.mobile?ig.input.mouse.x/(window.innerWidth/mobileWidth):ig.input.mouse.x/multiplier
},released:function(){
this.isClicking=!1;
this.currentMousePosition=null
},update:function(){
this.parent();
if(!ig.game.box2dPaused&&(ig.input.pressed("click")&&this.clicked(),ig.input.released("click")&&
this.released(),this.isClicking&&ig.ua.mobile)){
var b=window.innerWidth/mobileWidth,c=ig.game.screen.x+this.currentMousePosition-ig.input.mouse.x/b;
ig.game.screen.x=c>ig.system.width?ig.system.width:0>c?0:c;
this.currentMousePosition=ig.input.mouse.x/b
}!(this.gameTimer&&0==this.gameTimer.delta())&&this.gameTimer&&-0.1<this.gameTimer.delta()&&(this.gameTimer.set(0),this.gameTimer.pause())
},disableBlock:function(){
var b=ig.game.getEntitiesByType(EntityDynamic);
for(i=0;
i<b.length;
i++)b[i].canClick=!1
},
enableBlock:function(){
var b=ig.game.getEntitiesByType(EntityDynamic);
for(i=0;
i<b.length;
i++)b[i].canClick=!0
},disableUiButton:function(){
ig.game.getEntitiesByType(EntityUiButtonPause)[0].type=ig.Entity.TYPE.A;
ig.game.getEntitiesByType(EntityUiButtonSound)[0].type=ig.Entity.TYPE.A;
ig.game.getEntitiesByType(EntityUiButtonRestart)[0].type=ig.Entity.TYPE.A
},enableUiButton:function(){
ig.game.getEntitiesByType(EntityUiButtonPause)[0].type=ig.Entity.TYPE.B;
ig.game.getEntitiesByType(EntityUiButtonSound)[0].type=
ig.Entity.TYPE.B;
ig.game.getEntitiesByType(EntityUiButtonRestart)[0].type=ig.Entity.TYPE.B
},calculateTotalScore:function(){
var b=ig.game.getEntitiesByType(EntityDynamic),c=ig.game.getEntitiesByType(EntityMetal);
this.gameTimer.pause();
this.score=ig.game.scorePerStage[ig.game.currentLevel][0]+50*b.length+50*c.length;
this.bonusScore=Math.floor(10*Math.abs(this.gameTimer.delta()));
this.totalScore=this.score+this.bonusScore;
this.totalScore>ig.game.levelUnlocked[ig.game.currentLevel]&&(ig.game.levelUnlocked[ig.game.currentLevel]=
this.totalScore);
0>ig.game.levelUnlocked[ig.game.currentLevel+1]&&(ig.game.levelUnlocked[ig.game.currentLevel+1]=0);
ig.game.savePlayerRecord()
},spawnPauseMenu:function(){
ig.game.spawnEntity(EntityUiPauseBg,-300,(ig.system.height-335)/2);
ig.game.spawnEntity(EntityUiButtonHomeBig,-208,(ig.system.height-335)/2+90);
ig.game.spawnEntity(EntityUiButtonRestartBig,-208,(ig.system.height-335)/2+160);
ig.game.spawnEntity(EntityUiButtonResumeBig,-208,(ig.system.height-335)/2+230);
ig.game.getEntitiesByType(EntityUiPauseBg)[0].fadeIn()
},
spawnLevelClearPage:function(){
ig.game.box2dPaused=!0;
this.disableBlock();
this.disableUiButton();
this.calculateTotalScore();
ig.game.spawnEntity(EntityUiResultBg,ig.system.width+ig.game.screen.x,(ig.system.height-335)/2);
ig.game.spawnEntity(EntityUiButtonHome,ig.system.width+ig.game.screen.x+53-5,(ig.system.height-335)/2+272);
ig.game.spawnEntity(EntityUiButtonRestart,ig.system.width+ig.game.screen.x+123-5,(ig.system.height-335)/2+272,{
resultPg:!0
});
ig.game.spawnEntity(EntityUiButtonNext,ig.system.width+
ig.game.screen.x+193-5,(ig.system.height-335)/2+272);
ig.game.spawnEntity(EntityUiStar,ig.system.width+ig.game.screen.x+38,(ig.system.height-335)/2+80,{
id:1
});
ig.game.spawnEntity(EntityUiStar,ig.system.width+ig.game.screen.x+110,(ig.system.height-335)/2+80,{
id:2
});
ig.game.spawnEntity(EntityUiStar,ig.system.width+ig.game.screen.x+183,(ig.system.height-335)/2+80,{
id:3
});
ig.game.getEntitiesByType(EntityUiResultBg)[0].fadeIn()
},draw:function(){
this.parent();
ig.global.wm||(ig.system.context.font="26px MarketFelt",
ig.system.context.fillStyle="#000000",ig.system.context.fillText(_STRINGS.Game.HighScore,ig.system.width/2-ig.system.context.measureText(_STRINGS.Game.HighScore).width/2+2,32),ig.system.context.fillStyle="#ffffff",ig.system.context.fillText(_STRINGS.Game.HighScore,ig.system.width/2-ig.system.context.measureText(_STRINGS.Game.HighScore).width/2,30),ig.system.context.fillStyle="#000000",ig.system.context.fillText(ig.game.levelUnlocked[ig.game.currentLevel],ig.system.width/2-ig.system.context.measureText(ig.game.levelUnlocked[ig.game.currentLevel]).width/
2+2,72),ig.system.context.fillStyle="#ffffff",ig.system.context.fillText(ig.game.levelUnlocked[ig.game.currentLevel],ig.system.width/2-ig.system.context.measureText(ig.game.levelUnlocked[ig.game.currentLevel]).width/2,70),ig.system.context.font="22px MarketFelt",ig.system.context.lineWidth=1,ig.system.context.fillStyle="#000000",ig.system.context.fillText(_STRINGS.Game.Level+" "+(ig.game.currentLevel+1),ig.system.width-45-ig.system.context.measureText(_STRINGS.Game.Level+" "+(ig.game.currentLevel+
1)).width/2+2,ig.system.height-28+2),ig.system.context.fillStyle="#ffffff",ig.system.context.fillText(_STRINGS.Game.Level+" "+(ig.game.currentLevel+1),ig.system.width-45-ig.system.context.measureText(_STRINGS.Game.Level+" "+(ig.game.currentLevel+1)).width/2,ig.system.height-28))
}
})
});
ig.baked=!0;

ig.module("game.levels.main-level1").requires("impact.image","game.entities.static-wood","game.entities.dynamic-block4","game.entities.dynamic-block1","game.entities.target-cheese","game.entities.player-mouse","game.entities.ui-button-sound","game.entities.ui-button-restart","game.entities.ui-button-pause","game.entities.brain-main","game.entities.pointer-selector").defines(function(){
LevelMainLevel1={
entities:[{
type:"EntityStaticWood",x:232,y:347
},{
type:"EntityStaticWood",x:360,y:347
},{
type:"EntityDynamicBlock4",
x:278,y:214
},{
type:"EntityDynamicBlock1",x:294,y:142
},{
type:"EntityDynamicBlock1",x:294,y:178
},{
type:"EntityTargetCheese",x:232,y:280
},{
type:"EntityPlayerMouse",x:294,y:102
},{
type:"EntityUiButtonSound",x:0,y:52
},{
type:"EntityUiButtonRestart",x:0,y:104
},{
type:"EntityUiButtonPause",x:0,y:0
},{
type:"EntityBrainMain",x:204,y:-56
},{
type:"EntityPointerSelector",x:288,y:-32
}],layer:[{
name:"collision",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:16,
foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"background",width:40,
height:30,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/desktop/background.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,
109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200],[201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,
233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320],[321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,
357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400],[401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420,421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440],[441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],
[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520],[521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540,541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560],[561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,
605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,640],[641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660,661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680],[681,682,683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,
729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760],[761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780,781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800],[801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,
853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880],[881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900,901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920],[921,922,923,924,925,926,927,928,929,930,931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,
977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1E3],[1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020,1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040],[1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],
[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120],[1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140,1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160],[1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,
1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelMainLevel1Resources=[new ig.Image("media/graphics/backgrounds/desktop/background.jpg")]
});
ig.baked=!0;

ig.module("game.entities.dynamic-block2").requires("game.entities.dynamic").defines(function(){
EntityDynamicBlock2=EntityDynamic.extend({
size:{
x:80,y:36
},offset:{
x:6,y:6
},box2dType:0,dynamicType:0,density:1,friction:null,restitution:null,animSheet:new ig.AnimationSheet("media/graphics/sprites/dynamic-block2.png",93,49),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.5,[0,1,2]);
this.addAnim("die",0.05,[3,4,5,6,7])
}
})
});
ig.baked=!0;

ig.module("game.entities.dynamic-block3").requires("game.entities.dynamic").defines(function(){
EntityDynamicBlock3=EntityDynamic.extend({
size:{
x:140,y:36
},offset:{
x:8,y:8
},box2dType:0,dynamicType:0,density:1,friction:null,restitution:null,animSheet:new ig.AnimationSheet("media/graphics/sprites/dynamic-block3.png",156,52),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.5,[0,1,2]);
this.addAnim("die",0.05,[3,4,5,6,7])
}
})
});
ig.baked=!0;

ig.module("game.levels.main-level2").requires("impact.image","game.entities.target-cheese","game.entities.static-wood","game.entities.dynamic-block4","game.entities.dynamic-block1","game.entities.dynamic-block2","game.entities.dynamic-block3","game.entities.player-mouse","game.entities.ui-button-pause","game.entities.ui-button-sound","game.entities.ui-button-restart","game.entities.brain-main","game.entities.pointer-selector").defines(function(){
LevelMainLevel2={
entities:[{
type:"EntityTargetCheese",
x:232,y:280
},{
type:"EntityStaticWood",x:360,y:347
},{
type:"EntityDynamicBlock4",x:246,y:178
},{
type:"EntityStaticWood",x:232,y:347
},{
type:"EntityDynamicBlock1",x:310,y:106
},{
type:"EntityDynamicBlock2",x:234,y:246
},{
type:"EntityDynamicBlock3",x:220,y:140
},{
type:"EntityPlayerMouse",x:220,y:100
},{
type:"EntityUiButtonPause",x:0,y:0
},{
type:"EntityUiButtonSound",x:0,y:52
},{
type:"EntityUiButtonRestart",x:0,y:104
},{
type:"EntityBrainMain",x:204,y:-56
},{
type:"EntityPointerSelector",x:288,y:-32
}],layer:[{
name:"collision",
width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:16,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"background",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/desktop/background.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,
75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200],[201,202,203,204,
205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320],[321,322,323,324,325,326,327,328,
329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400],[401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420,421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440],[441,442,443,444,445,446,447,448,449,450,451,452,
453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520],[521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540,541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560],[561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,
577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,640],[641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660,661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680],[681,682,683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,
701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760],[761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780,781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800],[801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,
825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880],[881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900,901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920],[921,922,923,924,925,926,927,928,929,930,931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,
949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1E3],[1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020,1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040],[1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,
1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120],[1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140,1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,
1159,1160],[1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelMainLevel2Resources=[new ig.Image("media/graphics/backgrounds/desktop/background.jpg")]
});
ig.baked=!0;

ig.module("game.levels.main-level3").requires("impact.image","game.entities.dynamic-block1","game.entities.static-wood","game.entities.dynamic-block3","game.entities.target-cheese","game.entities.player-mouse","game.entities.ui-button-pause","game.entities.ui-button-restart","game.entities.ui-button-sound","game.entities.brain-main","game.entities.pointer-selector").defines(function(){
LevelMainLevel3={
entities:[{
type:"EntityDynamicBlock1",x:390,y:170
},{
type:"EntityStaticWood",x:392,y:207
},{
type:"EntityStaticWood",
x:216,y:347
},{
type:"EntityDynamicBlock3",x:284,y:132
},{
type:"EntityStaticWood",x:88,y:347
},{
type:"EntityDynamicBlock1",x:286,y:170
},{
type:"EntityTargetCheese",x:88,y:280
},{
type:"EntityStaticWood",x:288,y:207
},{
type:"EntityPlayerMouse",x:340,y:92
},{
type:"EntityUiButtonPause",x:0,y:0
},{
type:"EntityUiButtonRestart",x:0,y:104
},{
type:"EntityUiButtonSound",x:0,y:52
},{
type:"EntityBrainMain",x:204,y:-56
},{
type:"EntityPointerSelector",x:288,y:-32
}],layer:[{
name:"collision",width:40,height:30,linkWithCollision:!1,
visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:16,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"background",width:40,height:30,linkWithCollision:!1,visible:0,tilesetName:"media/graphics/backgrounds/desktop/background.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,
88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200],[201,202,203,204,205,206,207,208,209,210,211,212,213,214,
215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320],[321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,
339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400],[401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420,421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440],[441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,
463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520],[521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540,541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560],[561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,
587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,640],[641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660,661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680],[681,682,683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,
711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760],[761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780,781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800],[801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,
835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880],[881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900,901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920],[921,922,923,924,925,926,927,928,929,930,931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,
959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1E3],[1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020,1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040],[1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,
1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120],[1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140,1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160],[1161,1162,1163,1164,1165,
1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelMainLevel3Resources=[new ig.Image("media/graphics/backgrounds/desktop/background.jpg")]
});
ig.baked=!0;

ig.module("game.levels.main-level4").requires("impact.image","game.entities.dynamic-block1","game.entities.static-wood","game.entities.dynamic-block3","game.entities.target-cheese","game.entities.dynamic-block4","game.entities.player-mouse","game.entities.ui-button-pause","game.entities.ui-button-restart","game.entities.ui-button-sound","game.entities.brain-main","game.entities.pointer-selector").defines(function(){
LevelMainLevel4={
entities:[{
type:"EntityDynamicBlock1",x:358,y:110
},{
type:"EntityDynamicBlock1",
x:258,y:110
},{
type:"EntityStaticWood",x:380,y:387
},{
type:"EntityDynamicBlock3",x:256,y:72
},{
type:"EntityStaticWood",x:253,y:389
},{
type:"EntityDynamicBlock1",x:358,y:146
},{
type:"EntityTargetCheese",x:252,y:320
},{
type:"EntityStaticWood",x:308,y:183
},{
type:"EntityStaticWood",x:260,y:183
},{
type:"EntityStaticWood",x:356,y:183
},{
type:"EntityDynamicBlock1",x:258,y:146
},{
type:"EntityStaticWood",x:445,y:257
},{
type:"EntityStaticWood",x:536,y:255
},{
type:"EntityDynamicBlock3",x:436,y:220
},{
type:"EntityDynamicBlock4",
x:498,y:150
},{
type:"EntityPlayerMouse",x:308,y:32
},{
type:"EntityUiButtonPause",x:0,y:0
},{
type:"EntityUiButtonRestart",x:0,y:104
},{
type:"EntityUiButtonSound",x:0,y:52
},{
type:"EntityBrainMain",x:204,y:-56
},{
type:"EntityPointerSelector",x:288,y:-32
}],layer:[{
name:"collision",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:16,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"background",width:40,height:30,linkWithCollision:!1,visible:0,tilesetName:"media/graphics/backgrounds/desktop/background.jpg",repeat:!1,preRender:!0,
distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,
141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200],[201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,
265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320],[321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,
389,390,391,392,393,394,395,396,397,398,399,400],[401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420,421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440],[441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,
513,514,515,516,517,518,519,520],[521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540,541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560],[561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,
637,638,639,640],[641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660,661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680],[681,682,683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760],
[761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780,781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800],[801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880],[881,882,883,884,
885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900,901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920],[921,922,923,924,925,926,927,928,929,930,931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1E3],[1001,1002,1003,1004,1005,1006,1007,
1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020,1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040],[1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,
1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120],[1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140,1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160],[1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelMainLevel4Resources=[new ig.Image("media/graphics/backgrounds/desktop/background.jpg")]
});

ig.baked=!0;

ig.module("game.levels.main-level5").requires("impact.image","game.entities.dynamic-block1","game.entities.static-wood","game.entities.dynamic-block3","game.entities.target-cheese","game.entities.dynamic-block2","game.entities.player-mouse","game.entities.ui-button-pause","game.entities.ui-button-restart","game.entities.ui-button-sound","game.entities.brain-main","game.entities.pointer-selector").defines(function(){
LevelMainLevel5={
entities:[{
type:"EntityDynamicBlock1",x:130,y:130
},{
type:"EntityStaticWood",x:340,
y:35
},{
type:"EntityStaticWood",x:500,y:323
},{
type:"EntityDynamicBlock3",x:56,y:92
},{
type:"EntityStaticWood",x:268,y:259
},{
type:"EntityStaticWood",x:132,y:203
},{
type:"EntityDynamicBlock1",x:54,y:130
},{
type:"EntityStaticWood",x:340,y:104
},{
type:"EntityTargetCheese",x:372,y:256
},{
type:"EntityDynamicBlock1",x:130,y:166
},{
type:"EntityStaticWood",x:56,y:203
},{
type:"EntityDynamicBlock1",x:54,y:166
},{
type:"EntityStaticWood",x:372,y:323
},{
type:"EntityDynamicBlock3",x:244,y:68
},{
type:"EntityStaticWood",x:195,
y:223
},{
type:"EntityDynamicBlock2",x:234,y:30
},{
type:"EntityPlayerMouse",x:56,y:52
},{
type:"EntityUiButtonPause",x:0,y:0
},{
type:"EntityUiButtonRestart",x:0,y:104
},{
type:"EntityUiButtonSound",x:0,y:52
},{
type:"EntityBrainMain",x:204,y:-56
},{
type:"EntityPointerSelector",x:288,y:-32
}],layer:[{
name:"collision",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:16,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"background",width:40,height:30,linkWithCollision:!1,visible:0,tilesetName:"media/graphics/backgrounds/desktop/background.jpg",
repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,
135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200],[201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,
259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320],[321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,
383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400],[401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420,421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440],[441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,
507,508,509,510,511,512,513,514,515,516,517,518,519,520],[521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540,541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560],[561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,
631,632,633,634,635,636,637,638,639,640],[641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660,661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680],[681,682,683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,
755,756,757,758,759,760],[761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780,781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800],[801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,
879,880],[881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900,901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920],[921,922,923,924,925,926,927,928,929,930,931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1E3],[1001,
1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020,1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040],[1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,
1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120],[1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140,1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160],[1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};

LevelMainLevel5Resources=[new ig.Image("media/graphics/backgrounds/desktop/background.jpg")]
});
ig.baked=!0;

ig.module("game.entities.dynamic-block5").requires("game.entities.dynamic").defines(function(){
EntityDynamicBlock5=EntityDynamic.extend({
size:{
x:112,y:60
},offset:{
x:8,y:6
},box2dType:0,dynamicType:0,density:1,friction:null,restitution:null,animSheet:new ig.AnimationSheet("media/graphics/sprites/dynamic-block5.png",130,72),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.5,[0,1,2]);
this.addAnim("die",0.05,[3,4,5,6,7])
}
})
});
ig.baked=!0;

ig.module("game.entities.dynamic-block10").requires("game.entities.dynamic").defines(function(){
EntityDynamicBlock10=EntityDynamic.extend({
size:{
x:144,y:42
},offset:{
x:10,y:6
},rangeX:null,rangeY:null,speedX:null,speedY:null,box2dType:0,dynamicType:1,density:1,friction:null,restitution:0.2,animSheet:new ig.AnimationSheet("media/graphics/sprites/dynamic-block10.png",164,54),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0,1,2]);
this.addAnim("die",0.05,[3,4,5,6,7])
},ready:function(){
this.initPosX=
this.pos.x;
this.initPosY=this.pos.y;
this.speedX?this.xMovement():this.speedY&&this.yMovement()
},xMovement:function(){
this.body.SetLinearVelocity(new Box2D.Common.Math.b2Vec2(this.speedX,0))
},yMovement:function(){
this.body.SetLinearVelocity(new Box2D.Common.Math.b2Vec2(0,this.speedY))
},update:function(){
this.parent();
if(this.pos.x>this.initPosX+this.rangeX&&0<this.speedX||this.pos.x<this.initPosX-this.rangeX&&0>this.speedX)this.speedX*=-1,this.xMovement();
if(this.pos.y>this.initPosY+this.rangeY&&0<
this.speedY||this.pos.y<this.initPosY-this.rangeY&&0>this.speedY)this.speedY*=-1,this.yMovement()
}
})
});
ig.baked=!0;

ig.module("game.levels.main-level6").requires("impact.image","game.entities.static-wood","game.entities.dynamic-block5","game.entities.target-cheese","game.entities.dynamic-block10","game.entities.player-mouse","game.entities.ui-button-pause","game.entities.ui-button-restart","game.entities.ui-button-sound","game.entities.brain-main","game.entities.pointer-selector").defines(function(){
LevelMainLevel6={
entities:[{
type:"EntityStaticWood",x:72,y:395
},{
type:"EntityDynamicBlock5",x:440,y:118
},{
type:"EntityStaticWood",
x:200,y:395
},{
type:"EntityTargetCheese",x:72,y:328
},{
type:"EntityStaticWood",x:520,y:179
},{
type:"EntityStaticWood",x:440,y:179
},{
type:"EntityDynamicBlock10",x:298,y:262,settings:{
rangeX:170,speedX:7.5
}
},{
type:"EntityPlayerMouse",x:480,y:76
},{
type:"EntityUiButtonPause",x:0,y:0
},{
type:"EntityUiButtonRestart",x:0,y:104
},{
type:"EntityUiButtonSound",x:0,y:52
},{
type:"EntityBrainMain",x:204,y:-56
},{
type:"EntityPointerSelector",x:288,y:-32
}],layer:[{
name:"collision",width:40,height:30,linkWithCollision:!1,
visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:16,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"background",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/desktop/background.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,
88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200],[201,202,203,204,205,206,207,208,209,210,211,212,213,214,
215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320],[321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,
339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400],[401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420,421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440],[441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,
463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520],[521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540,541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560],[561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,
587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,640],[641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660,661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680],[681,682,683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,
711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760],[761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780,781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800],[801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,
835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880],[881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900,901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920],[921,922,923,924,925,926,927,928,929,930,931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,
959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1E3],[1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020,1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040],[1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,
1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120],[1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140,1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160],[1161,1162,1163,1164,1165,
1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelMainLevel6Resources=[new ig.Image("media/graphics/backgrounds/desktop/background.jpg")]
});
ig.baked=!0;

ig.module("game.levels.main-level7").requires("impact.image","game.entities.static-wood","game.entities.dynamic-block3","game.entities.target-cheese","game.entities.dynamic-block10","game.entities.dynamic-block1","game.entities.player-mouse","game.entities.ui-button-pause","game.entities.ui-button-restart","game.entities.ui-button-sound","game.entities.brain-main","game.entities.pointer-selector").defines(function(){
LevelMainLevel7={
entities:[{
type:"EntityStaticWood",x:408,y:395
},{
type:"EntityDynamicBlock3",
x:44,y:100
},{
type:"EntityStaticWood",x:536,y:395
},{
type:"EntityTargetCheese",x:408,y:328
},{
type:"EntityStaticWood",x:136,y:175
},{
type:"EntityStaticWood",x:44,y:175
},{
type:"EntityDynamicBlock10",x:302,y:238,settings:{
rangeX:170,speedX:7.5
}
},{
type:"EntityDynamicBlock1",x:42,y:138
},{
type:"EntityDynamicBlock1",x:138,y:138
},{
type:"EntityPlayerMouse",x:96,y:60
},{
type:"EntityUiButtonPause",x:0,y:0
},{
type:"EntityUiButtonRestart",x:0,y:104
},{
type:"EntityUiButtonSound",x:0,y:52
},{
type:"EntityBrainMain",x:204,
y:-56
},{
type:"EntityPointerSelector",x:288,y:-32
}],layer:[{
name:"collision",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:16,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"background",width:40,height:30,linkWithCollision:!1,visible:0,tilesetName:"media/graphics/backgrounds/desktop/background.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,46,47,48,49,
50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,
187,188,189,190,191,192,193,194,195,196,197,198,199,200],[201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,
311,312,313,314,315,316,317,318,319,320],[321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400],[401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420,421,422,423,424,425,426,427,428,429,430,431,432,433,434,
435,436,437,438,439,440],[441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520],[521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540,541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,
559,560],[561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,640],[641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660,661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680],[681,682,
683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760],[761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780,781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800],[801,802,803,804,805,806,
807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880],[881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900,901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920],[921,922,923,924,925,926,927,928,929,930,
931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1E3],[1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020,1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040],[1041,1042,1043,
1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120],[1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140,1141,1142,1143,
1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160],[1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelMainLevel7Resources=[new ig.Image("media/graphics/backgrounds/desktop/background.jpg")]
});
ig.baked=!0;

ig.module("game.entities.dynamic-block9").requires("game.entities.dynamic").defines(function(){
EntityDynamicBlock9=EntityDynamic.extend({
size:{
x:102,y:102
},offset:{
x:7,y:7
},box2dType:0,dynamicType:0,density:1,friction:null,restitution:null,animSheet:new ig.AnimationSheet("media/graphics/sprites/dynamic-block9.png",116,117),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.5,[0,1,2]);
this.addAnim("die",0.05,[3,4,5,6,7])
}
})
});
ig.baked=!0;

ig.module("game.levels.main-level8").requires("impact.image","game.entities.dynamic-block9","game.entities.static-wood","game.entities.target-cheese","game.entities.dynamic-block10","game.entities.dynamic-block4","game.entities.dynamic-block1","game.entities.dynamic-block3","game.entities.player-mouse","game.entities.ui-button-pause","game.entities.ui-button-restart","game.entities.ui-button-sound","game.entities.brain-main","game.entities.pointer-selector").defines(function(){
LevelMainLevel8={
entities:[{
type:"EntityDynamicBlock9",
x:8,y:179
},{
type:"EntityStaticWood",x:392,y:387
},{
type:"EntityTargetCheese",x:28,y:280
},{
type:"EntityStaticWood",x:492,y:149
},{
type:"EntityDynamicBlock10",x:218,y:278,settings:{
rangeY:150,speedY:3
}
},{
type:"EntityDynamicBlock4",x:458,y:46
},{
type:"EntityStaticWood",x:28,y:347
},{
type:"EntityDynamicBlock1",x:390,y:150
},{
type:"EntityDynamicBlock3",x:388,y:112
},{
type:"EntityStaticWood",x:156,y:347
},{
type:"EntityStaticWood",x:392,y:187
},{
type:"EntityDynamicBlock1",x:390,y:350
},{
type:"EntityDynamicBlock3",
x:392,y:312
},{
type:"EntityDynamicBlock1",x:494,y:350
},{
type:"EntityStaticWood",x:496,y:387
},{
type:"EntityPlayerMouse",x:444,y:272
},{
type:"EntityUiButtonPause",x:0,y:0
},{
type:"EntityUiButtonRestart",x:0,y:104
},{
type:"EntityUiButtonSound",x:0,y:52
},{
type:"EntityBrainMain",x:204,y:-56
},{
type:"EntityPointerSelector",x:288,y:-32
}],layer:[{
name:"collision",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:16,foreground:!1,data:[[0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"background",width:40,height:30,linkWithCollision:!1,visible:0,
tilesetName:"media/graphics/backgrounds/desktop/background.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,
119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200],[201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,
243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320],[321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,
367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400],[401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420,421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440],[441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,
491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520],[521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540,541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560],[561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,
615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,640],[641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660,661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680],[681,682,683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,
739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760],[761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780,781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800],[801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,
863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880],[881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900,901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920],[921,922,923,924,925,926,927,928,929,930,931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,
987,988,989,990,991,992,993,994,995,996,997,998,999,1E3],[1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020,1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040],[1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,
1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120],[1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140,1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160],[1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,
1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelMainLevel8Resources=[new ig.Image("media/graphics/backgrounds/desktop/background.jpg")]
});
ig.baked=!0;

ig.module("game.entities.dynamic-block11").requires("game.entities.dynamic").defines(function(){
EntityDynamicBlock11=EntityDynamic.extend({
size:{
x:144,y:42
},offset:{
x:10,y:6
},box2dType:0,dynamicType:1,density:1,friction:null,restitution:0.2,range:null,speedX:null,speedY:null,animSheet:new ig.AnimationSheet("media/graphics/sprites/dynamic-block11.png",164,54),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.2,[0,1,2]);
this.addAnim("die",0.05,[3,4,5,6,7])
},ready:function(){
this.initPosX=
this.pos.x;
this.initPosY=this.pos.y;
this.movement()
},movement:function(){
this.body.SetLinearVelocity(new Box2D.Common.Math.b2Vec2(this.speedX,this.speedY))
},update:function(){
this.parent();
if((this.pos.x>this.initPosX+this.range&&0<this.speedX||this.pos.x<this.initPosX-this.range&&0>this.speedX)&&(this.pos.y>this.initPosY+this.range&&0<this.speedY||this.pos.y<this.initPosY-this.range&&0>this.speedY))this.speedX*=-1,this.speedY*=-1,this.movement()
}
})
});
ig.baked=!0;

ig.module("game.levels.main-level9").requires("impact.image","game.entities.static-wood","game.entities.dynamic-block10","game.entities.dynamic-block11","game.entities.target-cheese","game.entities.dynamic-block2","game.entities.player-mouse","game.entities.ui-button-pause","game.entities.ui-button-restart","game.entities.ui-button-sound","game.entities.brain-main","game.entities.pointer-selector").defines(function(){
LevelMainLevel9={
entities:[{
type:"EntityStaticWood",x:576,y:411
},{
type:"EntityStaticWood",
x:44,y:131
},{
type:"EntityDynamicBlock10",x:138,y:210,settings:{
rangeX:130,speedX:-7
}
},{
type:"EntityStaticWood",x:128,y:131
},{
type:"EntityStaticWood",x:448,y:411
},{
type:"EntityDynamicBlock11",x:294,y:306,settings:{
range:130,speedX:7,speedY:-7
}
},{
type:"EntityTargetCheese",x:448,y:344
},{
type:"EntityDynamicBlock2",x:62,y:94
},{
type:"EntityPlayerMouse",x:88,y:56
},{
type:"EntityUiButtonPause",x:0,y:0
},{
type:"EntityUiButtonRestart",x:0,y:104
},{
type:"EntityUiButtonSound",x:0,y:52
},{
type:"EntityBrainMain",x:204,
y:-56
},{
type:"EntityPointerSelector",x:288,y:-32
}],layer:[{
name:"collision",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:16,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"background",width:40,height:30,linkWithCollision:!1,visible:0,tilesetName:"media/graphics/backgrounds/desktop/background.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,46,47,48,49,
50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,
187,188,189,190,191,192,193,194,195,196,197,198,199,200],[201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,
311,312,313,314,315,316,317,318,319,320],[321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400],[401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420,421,422,423,424,425,426,427,428,429,430,431,432,433,434,
435,436,437,438,439,440],[441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520],[521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540,541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,
559,560],[561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,640],[641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660,661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680],[681,682,
683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760],[761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780,781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800],[801,802,803,804,805,806,
807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880],[881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900,901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920],[921,922,923,924,925,926,927,928,929,930,
931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1E3],[1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020,1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040],[1041,1042,1043,
1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120],[1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140,1141,1142,1143,
1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160],[1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelMainLevel9Resources=[new ig.Image("media/graphics/backgrounds/desktop/background.jpg")]
});
ig.baked=!0;

ig.module("game.levels.main-level10").requires("impact.image","game.entities.static-wood","game.entities.dynamic-block10","game.entities.target-cheese","game.entities.dynamic-block11","game.entities.dynamic-block1","game.entities.dynamic-block5","game.entities.dynamic-block3","game.entities.player-mouse","game.entities.ui-button-pause","game.entities.ui-button-restart","game.entities.ui-button-sound","game.entities.brain-main","game.entities.pointer-selector").defines(function(){
LevelMainLevel10=
{
entities:[{
type:"EntityStaticWood",x:560,y:255
},{
type:"EntityDynamicBlock10",x:394,y:62,settings:{
rangeX:80,speedX:-5
}
},{
type:"EntityStaticWood",x:140,y:311
},{
type:"EntityStaticWood",x:456,y:254
},{
type:"EntityTargetCheese",x:12,y:244
},{
type:"EntityDynamicBlock11",x:130,y:194,settings:{
range:80,speedX:-5,speedY:-5
}
},{
type:"EntityDynamicBlock1",x:558,y:218
},{
type:"EntityDynamicBlock5",x:468,y:118
},{
type:"EntityStaticWood",x:16,y:311
},{
type:"EntityDynamicBlock3",x:456,y:180
},{
type:"EntityDynamicBlock1",
x:454,y:218
},{
type:"EntityDynamicBlock3",x:308,y:248,settings:{
rotate:90
}
},{
type:"EntityStaticWood",x:344,y:335
},{
type:"EntityStaticWood",x:380,y:335
},{
type:"EntityPlayerMouse",x:448,y:20
},{
type:"EntityUiButtonPause",x:0,y:0
},{
type:"EntityUiButtonRestart",x:0,y:104
},{
type:"EntityUiButtonSound",x:0,y:52
},{
type:"EntityBrainMain",x:204,y:-56
},{
type:"EntityPointerSelector",x:288,y:-32
}],layer:[{
name:"collision",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,
tilesize:16,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"background",
width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/desktop/background.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,
107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200],[201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,
231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320],[321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,
355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400],[401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420,421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440],[441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,
479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520],[521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540,541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560],[561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,
603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,640],[641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660,661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680],[681,682,683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,
727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760],[761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780,781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800],[801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,
851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880],[881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900,901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920],[921,922,923,924,925,926,927,928,929,930,931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,
975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1E3],[1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020,1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040],[1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,
1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120],[1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140,1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160],[1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,
1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelMainLevel10Resources=[new ig.Image("media/graphics/backgrounds/desktop/background.jpg")]
});
ig.baked=!0;

ig.module("game.entities.dynamic-block7").requires("game.entities.dynamic").defines(function(){
EntityDynamicBlock7=EntityDynamic.extend({
size:{
x:69,y:68
},offset:{
x:5,y:5
},box2dType:1,dynamicType:0,density:1,friction:null,restitution:null,animSheet:new ig.AnimationSheet("media/graphics/sprites/dynamic-block7.png",81,80),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.5,[0,1,2]);
this.addAnim("die",0.05,[3,4,5,6,7])
}
})
});
ig.baked=!0;

ig.module("game.entities.static-wood-long").requires("impact.entity","plugins.box2d.entity").defines(function(){
EntityStaticWoodLong=ig.Box2DEntity.extend({
size:{
x:239,y:35
},offset:{
x:2,y:2
},box2dType:0,dynamicType:2,density:1,friction:0.1,restitution:null,animSheet:new ig.AnimationSheet("media/graphics/sprites/wood-block-long.png",243,39),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
}
})
});
ig.baked=!0;

ig.module("game.entities.dynamic-block6").requires("game.entities.dynamic").defines(function(){
EntityDynamicBlock6=EntityDynamic.extend({
size:{
x:35,y:35
},offset:{
x:4,y:5
},box2dType:1,dynamicType:0,density:1,friction:null,restitution:null,animSheet:new ig.AnimationSheet("media/graphics/sprites/dynamic-block6.png",44,45),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.5,[0,1,2]);
this.addAnim("die",0.05,[3,4,5,6,7])
}
})
});
ig.baked=!0;

ig.module("game.levels.main-level11").requires("impact.image","game.entities.dynamic-block3","game.entities.static-wood","game.entities.target-cheese","game.entities.dynamic-block7","game.entities.static-wood-long","game.entities.dynamic-block6","game.entities.player-mouse","game.entities.ui-button-pause","game.entities.ui-button-restart","game.entities.ui-button-sound","game.entities.brain-main","game.entities.pointer-selector").defines(function(){
LevelMainLevel11={
entities:[{
type:"EntityDynamicBlock3",
x:456,y:72
},{
type:"EntityStaticWood",x:452,y:109
},{
type:"EntityStaticWood",x:520,y:243
},{
type:"EntityTargetCheese",x:72,y:276
},{
type:"EntityStaticWood",x:72,y:343
},{
type:"EntityStaticWood",x:576,y:109
},{
type:"EntityDynamicBlock7",x:493,y:5
},{
type:"EntityStaticWood",x:200,y:343
},{
type:"EntityStaticWood",x:552,y:211
},{
type:"EntityStaticWoodLong",x:250,y:276
},{
type:"EntityDynamicBlock3",x:332,y:204
},{
type:"EntityDynamicBlock6",x:368,y:241
},{
type:"EntityDynamicBlock6",x:280,y:241
},{
type:"EntityDynamicBlock6",
x:324,y:241
},{
type:"EntityDynamicBlock6",x:412,y:241
},{
type:"EntityPlayerMouse",x:380,y:164
},{
type:"EntityUiButtonPause",x:0,y:0
},{
type:"EntityUiButtonRestart",x:0,y:104
},{
type:"EntityUiButtonSound",x:0,y:52
},{
type:"EntityBrainMain",x:204,y:-56
},{
type:"EntityPointerSelector",x:288,y:-32
}],layer:[{
name:"collision",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:16,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"background",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/desktop/background.jpg",
repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,
135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200],[201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,
259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320],[321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,
383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400],[401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420,421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440],[441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,
507,508,509,510,511,512,513,514,515,516,517,518,519,520],[521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540,541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560],[561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,
631,632,633,634,635,636,637,638,639,640],[641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660,661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680],[681,682,683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,
755,756,757,758,759,760],[761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780,781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800],[801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,
879,880],[881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900,901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920],[921,922,923,924,925,926,927,928,929,930,931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1E3],[1001,
1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020,1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040],[1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,
1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120],[1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140,1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160],[1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};

LevelMainLevel11Resources=[new ig.Image("media/graphics/backgrounds/desktop/background.jpg")]
});
ig.baked=!0;

ig.module("game.entities.static-wood-short").requires("impact.entity","plugins.box2d.entity").defines(function(){
EntityStaticWoodShort=ig.Box2DEntity.extend({
size:{
x:170,y:35
},offset:{
x:2,y:2
},box2dType:0,dynamicType:2,density:1,friction:0.1,restitution:null,animSheet:new ig.AnimationSheet("media/graphics/sprites/wood-block-short.png",174,39),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
}
})
});
ig.baked=!0;

ig.module("game.levels.main-level12").requires("impact.image","game.entities.dynamic-block1","game.entities.static-wood-long","game.entities.target-cheese","game.entities.static-wood","game.entities.static-wood-short","game.entities.dynamic-block6","game.entities.dynamic-block3","game.entities.dynamic-block7","game.entities.dynamic-block2","game.entities.player-mouse","game.entities.ui-button-pause","game.entities.ui-button-restart","game.entities.ui-button-sound","game.entities.brain-main","game.entities.pointer-selector").defines(function(){
LevelMainLevel12=
{
entities:[{
type:"EntityDynamicBlock1",x:470,y:102
},{
type:"EntityStaticWoodLong",x:142,y:314
},{
type:"EntityTargetCheese",x:432,y:312
},{
type:"EntityStaticWood",x:560,y:379
},{
type:"EntityStaticWoodShort",x:122,y:138
},{
type:"EntityDynamicBlock6",x:212,y:277
},{
type:"EntityDynamicBlock6",x:248,y:277
},{
type:"EntityDynamicBlock6",x:176,y:277
},{
type:"EntityDynamicBlock3",x:464,y:64
},{
type:"EntityDynamicBlock3",x:140,y:240
},{
type:"EntityStaticWood",x:432,y:379
},{
type:"EntityStaticWood",x:572,y:103
},{
type:"EntityDynamicBlock7",
x:489,y:-3
},{
type:"EntityDynamicBlock6",x:140,y:277
},{
type:"EntityStaticWoodShort",x:334,y:138
},{
type:"EntityDynamicBlock2",x:270,y:102
},{
type:"EntityDynamicBlock3",x:244,y:0,settings:{
rotate:90
}
},{
type:"EntityStaticWoodShort",x:-30,y:346
},{
type:"EntityDynamicBlock1",x:70,y:310
},{
type:"EntityDynamicBlock3",x:-32,y:272
},{
type:"EntityDynamicBlock1",x:-14,y:310
},{
type:"EntityDynamicBlock1",x:290,y:278
},{
type:"EntityPlayerMouse",x:192,y:200
},{
type:"EntityUiButtonPause",x:0,y:0
},{
type:"EntityUiButtonRestart",
x:0,y:104
},{
type:"EntityUiButtonSound",x:0,y:52
},{
type:"EntityBrainMain",x:204,y:-56
},{
type:"EntityPointerSelector",x:288,y:-32
}],layer:[{
name:"collision",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:16,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"background",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/desktop/background.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,
24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,
167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200],[201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,285,286,287,288,289,290,
291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320],[321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400],[401,402,403,404,405,406,407,408,409,410,411,412,413,414,
415,416,417,418,419,420,421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440],[441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520],[521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,
539,540,541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560],[561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,640],[641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660,661,662,
663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680],[681,682,683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760],[761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780,781,782,783,784,785,786,
787,788,789,790,791,792,793,794,795,796,797,798,799,800],[801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880],[881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900,901,902,903,904,905,906,907,908,909,910,
911,912,913,914,915,916,917,918,919,920],[921,922,923,924,925,926,927,928,929,930,931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1E3],[1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020,1021,1022,1023,1024,1025,1026,1027,
1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040],[1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120],[1121,1122,1123,1124,1125,1126,
1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140,1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160],[1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelMainLevel12Resources=[new ig.Image("media/graphics/backgrounds/desktop/background.jpg")]
});
ig.baked=!0;

ig.module("game.entities.dynamic-block8").requires("game.entities.dynamic").defines(function(){
EntityDynamicBlock8=EntityDynamic.extend({
size:{
x:70,y:70
},offset:{
x:6,y:4
},box2dType:1,dynamicType:0,density:10,friction:null,restitution:null,animSheet:new ig.AnimationSheet("media/graphics/sprites/dynamic-block8.png",81,80),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.5,[0,1,2]);
this.addAnim("die",0.05,[3,4,5,6,7])
}
})
});
ig.baked=!0;

ig.module("game.levels.main-level13").requires("impact.image","game.entities.static-wood","game.entities.target-cheese","game.entities.dynamic-block3","game.entities.static-wood-short","game.entities.dynamic-block1","game.entities.dynamic-block7","game.entities.dynamic-block9","game.entities.dynamic-block6","game.entities.dynamic-block8","game.entities.dynamic-block10","game.entities.player-mouse","game.entities.ui-button-pause","game.entities.ui-button-restart","game.entities.ui-button-sound","game.entities.brain-main",
"game.entities.pointer-selector").defines(function(){
LevelMainLevel13={
entities:[{
type:"EntityStaticWood",x:576,y:243
},{
type:"EntityTargetCheese",x:276,y:364
},{
type:"EntityStaticWood",x:608,y:207
},{
type:"EntityDynamicBlock3",x:444,y:312
},{
type:"EntityDynamicBlock3",x:240,y:184
},{
type:"EntityStaticWoodShort",x:6,y:430
},{
type:"EntityDynamicBlock1",x:242,y:222
},{
type:"EntityDynamicBlock3",x:44,y:292
},{
type:"EntityStaticWood",x:276,y:431
},{
type:"EntityStaticWood",x:400,y:431
},{
type:"EntityStaticWood",
x:496,y:147
},{
type:"EntityDynamicBlock7",x:477,y:77
},{
type:"EntityStaticWoodShort",x:486,y:350
},{
type:"EntityDynamicBlock1",x:342,y:222
},{
type:"EntityDynamicBlock9",x:7,y:327
},{
type:"EntityDynamicBlock6",x:44,y:257
},{
type:"EntityStaticWood",x:244,y:259,settings:{
friction:0.5
}
},{
type:"EntityStaticWood",x:344,y:259,settings:{
friction:0.5
}
},{
type:"EntityDynamicBlock8",x:274,y:116
},{
type:"EntityDynamicBlock10",x:222,y:58,settings:{
rangeX:50,speedX:5
}
},{
type:"EntityPlayerMouse",x:464,y:272
},{
type:"EntityUiButtonPause",
x:0,y:0
},{
type:"EntityUiButtonRestart",x:0,y:104
},{
type:"EntityUiButtonSound",x:0,y:52
},{
type:"EntityBrainMain",x:204,y:-56
},{
type:"EntityPointerSelector",x:288,y:-32
}],layer:[{
name:"collision",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:16,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"background",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/desktop/background.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,
12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,
158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200],[201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,
282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320],[321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400],[401,402,403,404,405,
406,407,408,409,410,411,412,413,414,415,416,417,418,419,420,421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440],[441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520],[521,522,523,524,525,526,527,528,529,
530,531,532,533,534,535,536,537,538,539,540,541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560],[561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,640],[641,642,643,644,645,646,647,648,649,650,651,652,653,
654,655,656,657,658,659,660,661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680],[681,682,683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760],[761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,
778,779,780,781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800],[801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880],[881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900,901,
902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920],[921,922,923,924,925,926,927,928,929,930,931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1E3],[1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020,
1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040],[1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120],
[1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140,1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160],[1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelMainLevel13Resources=[new ig.Image("media/graphics/backgrounds/desktop/background.jpg")]
});

ig.baked=!0;

ig.module("game.levels.main-level14").requires("impact.image","game.entities.dynamic-block1","game.entities.dynamic-block3","game.entities.static-wood","game.entities.target-cheese","game.entities.static-wood-long","game.entities.dynamic-block4","game.entities.player-mouse","game.entities.ui-button-pause","game.entities.ui-button-restart","game.entities.ui-button-sound","game.entities.brain-main","game.entities.pointer-selector").defines(function(){
LevelMainLevel14={
entities:[{
type:"EntityDynamicBlock1",x:166,
y:242
},{
type:"EntityDynamicBlock3",x:220,y:240,settings:{
rotate:90
}
},{
type:"EntityStaticWood",x:540,y:415
},{
type:"EntityTargetCheese",x:412,y:344
},{
type:"EntityDynamicBlock1",x:166,y:206
},{
type:"EntityDynamicBlock1",x:66,y:242
},{
type:"EntityStaticWood",x:412,y:411
},{
type:"EntityStaticWoodLong",x:66,y:314
},{
type:"EntityDynamicBlock3",x:220,y:60,settings:{
rotate:90
}
},{
type:"EntityDynamicBlock3",x:64,y:168
},{
type:"EntityDynamicBlock1",x:66,y:278
},{
type:"EntityDynamicBlock1",x:66,y:206
},{
type:"EntityDynamicBlock1",
x:166,y:278
},{
type:"EntityDynamicBlock3",x:64,y:132
},{
type:"EntityDynamicBlock4",x:102,y:66
},{
type:"EntityDynamicBlock4",x:462,y:278
},{
type:"EntityPlayerMouse",x:268,y:0
},{
type:"EntityUiButtonPause",x:0,y:0
},{
type:"EntityUiButtonRestart",x:0,y:104
},{
type:"EntityUiButtonSound",x:0,y:52
},{
type:"EntityBrainMain",x:204,y:-56
},{
type:"EntityPointerSelector",x:288,y:-32
}],layer:[{
name:"collision",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:16,
foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"background",width:40,
height:30,linkWithCollision:!1,visible:0,tilesetName:"media/graphics/backgrounds/desktop/background.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,
109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200],[201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,
233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320],[321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,
357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400],[401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420,421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440],[441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],
[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520],[521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540,541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560],[561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,
605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,640],[641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660,661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680],[681,682,683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,
729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760],[761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780,781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800],[801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,
853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880],[881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900,901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920],[921,922,923,924,925,926,927,928,929,930,931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,
977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1E3],[1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020,1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040],[1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],
[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120],[1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140,1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160],[1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,
1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelMainLevel14Resources=[new ig.Image("media/graphics/backgrounds/desktop/background.jpg")]
});
ig.baked=!0;

ig.module("game.levels.main-level15").requires("impact.image","game.entities.dynamic-block1","game.entities.target-cheese","game.entities.static-wood","game.entities.dynamic-block3","game.entities.static-wood-short","game.entities.dynamic-block10","game.entities.dynamic-block11","game.entities.player-mouse","game.entities.ui-button-pause","game.entities.ui-button-restart","game.entities.ui-button-sound","game.entities.brain-main","game.entities.pointer-selector").defines(function(){
LevelMainLevel15=
{
entities:[{
type:"EntityDynamicBlock1",x:614,y:186
},{
type:"EntityDynamicBlock1",x:566,y:186
},{
type:"EntityTargetCheese",x:240,y:344
},{
type:"EntityStaticWood",x:240,y:411
},{
type:"EntityDynamicBlock3",x:532,y:92,settings:{
rotate:90
}
},{
type:"EntityStaticWood",x:368,y:411
},{
type:"EntityDynamicBlock1",x:138,y:394
},{
type:"EntityDynamicBlock1",x:86,y:394
},{
type:"EntityStaticWoodShort",x:2,y:430
},{
type:"EntityDynamicBlock3",x:60,y:312,settings:{
rotate:90
}
},{
type:"EntityStaticWoodShort",x:246,y:230
},{
type:"EntityStaticWoodShort",
x:562,y:222
},{
type:"EntityDynamicBlock10",x:138,y:158,settings:{
rangeX:120,speedX:-5
}
},{
type:"EntityDynamicBlock11",x:354,y:170,settings:{
range:100,speedX:5,speedY:5
}
},{
type:"EntityPlayerMouse",x:584,y:-4
},{
type:"EntityUiButtonPause",x:0,y:0
},{
type:"EntityUiButtonRestart",x:0,y:104
},{
type:"EntityUiButtonSound",x:0,y:52
},{
type:"EntityBrainMain",x:204,y:-56
},{
type:"EntityPointerSelector",x:288,y:-32
}],layer:[{
name:"collision",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,
preRender:!1,distance:1,tilesize:16,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0]]
},{
name:"background",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/desktop/background.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,
100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200],[201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,
224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320],[321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,
348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400],[401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420,421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440],[441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,
472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520],[521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540,541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560],[561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,
596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,640],[641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660,661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680],[681,682,683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,
720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760],[761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780,781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800],[801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,
844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880],[881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900,901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920],[921,922,923,924,925,926,927,928,929,930,931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,
968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1E3],[1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020,1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040],[1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,
1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120],[1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140,1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160],[1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,
1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelMainLevel15Resources=[new ig.Image("media/graphics/backgrounds/desktop/background.jpg")]
});
ig.baked=!0;

ig.module("game.entities.metal").requires("impact.entity","plugins.box2d.entity").defines(function(){
EntityMetal=ig.Box2DEntity.extend({
size:{
x:48,y:48
},gravityFactor:1,init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent();
this.pos.y>ig.system.height&&this.kill()
}
})
});
ig.baked=!0;

ig.module("game.entities.metal-block3").requires("game.entities.metal").defines(function(){
EntityMetalBlock3=EntityMetal.extend({
size:{
x:140,y:37
},offset:{
x:1,y:1
},box2dType:0,dynamicType:0,density:5,friction:null,restitution:0.2,animSheet:new ig.AnimationSheet("media/graphics/sprites/metal-block3.png",143,40),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
}
})
});
ig.baked=!0;

ig.module("game.levels.main-level16").requires("impact.image","game.entities.target-cheese","game.entities.dynamic-block1","game.entities.static-wood","game.entities.dynamic-block3","game.entities.static-wood-short","game.entities.metal-block3","game.entities.player-mouse","game.entities.ui-button-pause","game.entities.ui-button-restart","game.entities.ui-button-sound","game.entities.brain-main","game.entities.pointer-selector").defines(function(){
LevelMainLevel16={
entities:[{
type:"EntityTargetCheese",
x:236,y:368
},{
type:"EntityDynamicBlock1",x:58,y:114
},{
type:"EntityStaticWood",x:236,y:435
},{
type:"EntityDynamicBlock3",x:56,y:76
},{
type:"EntityDynamicBlock1",x:514,y:334
},{
type:"EntityStaticWoodShort",x:414,y:370
},{
type:"EntityStaticWood",x:364,y:435
},{
type:"EntityDynamicBlock1",x:414,y:334
},{
type:"EntityDynamicBlock3",x:412,y:296
},{
type:"EntityStaticWood",x:240,y:251
},{
type:"EntityDynamicBlock1",x:158,y:114
},{
type:"EntityStaticWoodShort",x:34,y:150
},{
type:"EntityStaticWood",x:348,y:251
},{
type:"EntityDynamicBlock1",
x:238,y:214
},{
type:"EntityMetalBlock3",x:241,y:177
},{
type:"EntityDynamicBlock1",x:346,y:214
},{
type:"EntityPlayerMouse",x:104,y:36
},{
type:"EntityUiButtonPause",x:0,y:0
},{
type:"EntityUiButtonRestart",x:0,y:104
},{
type:"EntityUiButtonSound",x:0,y:52
},{
type:"EntityBrainMain",x:204,y:-56
},{
type:"EntityPointerSelector",x:288,y:-32
}],layer:[{
name:"collision",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:16,foreground:!1,data:[[0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"background",width:40,height:30,linkWithCollision:!1,visible:0,
tilesetName:"media/graphics/backgrounds/desktop/background.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,
119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200],[201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,
243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320],[321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,
367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400],[401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420,421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440],[441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,
491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520],[521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540,541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560],[561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,
615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,640],[641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660,661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680],[681,682,683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,
739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760],[761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780,781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800],[801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,
863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880],[881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900,901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920],[921,922,923,924,925,926,927,928,929,930,931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,
987,988,989,990,991,992,993,994,995,996,997,998,999,1E3],[1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020,1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040],[1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,
1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120],[1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140,1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160],[1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,
1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelMainLevel16Resources=[new ig.Image("media/graphics/backgrounds/desktop/background.jpg")]
});
ig.baked=!0;

ig.module("game.entities.metal-block4").requires("game.entities.metal").defines(function(){
EntityMetalBlock4=EntityMetal.extend({
size:{
x:69,y:70
},offset:{
x:1,y:1
},box2dType:0,dynamicType:0,density:5,friction:null,restitution:0.2,animSheet:new ig.AnimationSheet("media/graphics/sprites/metal-block4.png",71,73),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
}
})
});
ig.baked=!0;

ig.module("game.entities.metal-block6").requires("game.entities.metal").defines(function(){
EntityMetalBlock6=EntityMetal.extend({
size:{
x:36,y:37
},offset:{
x:1,y:1
},restitution:null,box2dType:1,dynamicType:0,density:5,friction:null,restitution:0.2,animSheet:new ig.AnimationSheet("media/graphics/sprites/metal-block6.png",38,39),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
}
})
});
ig.baked=!0;

ig.module("game.levels.main-level17").requires("impact.image","game.entities.static-wood","game.entities.dynamic-block1","game.entities.dynamic-block3","game.entities.static-wood-short","game.entities.metal-block3","game.entities.target-cheese","game.entities.metal-block4","game.entities.metal-block6","game.entities.player-mouse","game.entities.ui-button-pause","game.entities.ui-button-restart","game.entities.ui-button-sound","game.entities.brain-main","game.entities.pointer-selector").defines(function(){
LevelMainLevel17=
{
entities:[{
type:"EntityStaticWood",x:364,y:435
},{
type:"EntityDynamicBlock1",x:406,y:214
},{
type:"EntityStaticWood",x:236,y:435
},{
type:"EntityDynamicBlock3",x:124,y:188,settings:{
rotate:90
}
},{
type:"EntityDynamicBlock1",x:506,y:214
},{
type:"EntityStaticWood",x:244,y:287
},{
type:"EntityStaticWood",x:348,y:287
},{
type:"EntityStaticWoodShort",x:398,y:250
},{
type:"EntityDynamicBlock3",x:408,y:176
},{
type:"EntityMetalBlock3",x:241,y:249
},{
type:"EntityDynamicBlock1",x:242,y:102
},{
type:"EntityDynamicBlock1",x:322,
y:102
},{
type:"EntityStaticWoodShort",x:54,y:370
},{
type:"EntityTargetCheese",x:236,y:368
},{
type:"EntityMetalBlock4",x:65,y:301
},{
type:"EntityStaticWood",x:252,y:139
},{
type:"EntityStaticWood",x:312,y:139
},{
type:"EntityDynamicBlock3",x:244,y:64
},{
type:"EntityDynamicBlock1",x:322,y:30
},{
type:"EntityMetalBlock6",x:285,y:25
},{
type:"EntityPlayerMouse",x:504,y:136
},{
type:"EntityUiButtonPause",x:0,y:0
},{
type:"EntityUiButtonRestart",x:0,y:104
},{
type:"EntityUiButtonSound",x:0,y:52
},{
type:"EntityBrainMain",x:204,
y:-56
},{
type:"EntityPointerSelector",x:288,y:-32
}],layer:[{
name:"collision",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:16,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"background",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/desktop/background.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,46,47,48,49,
50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,
187,188,189,190,191,192,193,194,195,196,197,198,199,200],[201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,
311,312,313,314,315,316,317,318,319,320],[321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400],[401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420,421,422,423,424,425,426,427,428,429,430,431,432,433,434,
435,436,437,438,439,440],[441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520],[521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540,541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,
559,560],[561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,640],[641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660,661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680],[681,682,
683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760],[761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780,781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800],[801,802,803,804,805,806,
807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880],[881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900,901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920],[921,922,923,924,925,926,927,928,929,930,
931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1E3],[1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020,1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040],[1041,1042,1043,
1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120],[1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140,1141,1142,1143,
1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160],[1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelMainLevel17Resources=[new ig.Image("media/graphics/backgrounds/desktop/background.jpg")]
});
ig.baked=!0;

ig.module("game.levels.main-level18").requires("impact.image","game.entities.static-wood","game.entities.dynamic-block3","game.entities.metal-block3","game.entities.dynamic-block1","game.entities.target-cheese","game.entities.static-wood-short","game.entities.dynamic-block10","game.entities.dynamic-block4","game.entities.dynamic-block11","game.entities.metal-block6","game.entities.player-mouse","game.entities.ui-button-pause","game.entities.ui-button-restart","game.entities.ui-button-sound","game.entities.brain-main",
"game.entities.pointer-selector").defines(function(){
LevelMainLevel18={
entities:[{
type:"EntityStaticWood",x:148,y:439
},{
type:"EntityStaticWood",x:596,y:291
},{
type:"EntityStaticWood",x:20,y:439
},{
type:"EntityStaticWood",x:256,y:219
},{
type:"EntityDynamicBlock3",x:456,y:288,settings:{
friction:0.35
}
},{
type:"EntityStaticWood",x:164,y:183
},{
type:"EntityStaticWood",x:420,y:215
},{
type:"EntityDynamicBlock3",x:24,y:108
},{
type:"EntityMetalBlock3",x:200,y:9
},{
type:"EntityStaticWood",x:21,y:183
},{
type:"EntityDynamicBlock1",
x:22,y:146
},{
type:"EntityDynamicBlock1",x:118,y:146
},{
type:"EntityDynamicBlock1",x:458,y:326
},{
type:"EntityTargetCheese",x:20,y:372
},{
type:"EntityStaticWoodShort",x:398,y:362
},{
type:"EntityStaticWood",x:120,y:183
},{
type:"EntityStaticWood",x:568,y:327
},{
type:"EntityStaticWood",x:342,y:183
},{
type:"EntityDynamicBlock10",x:202,y:46
},{
type:"EntityDynamicBlock10",x:454,y:54,settings:{
speedX:2,rangeX:10,friction:0.5
}
},{
type:"EntityDynamicBlock4",x:530,y:-14
},{
type:"EntityDynamicBlock11",x:166,y:358,settings:{
range:100,
speedX:5,speedY:5
}
},{
type:"EntityMetalBlock6",x:65,y:69
},{
type:"EntityPlayerMouse",x:396,y:324
},{
type:"EntityUiButtonPause",x:0,y:0
},{
type:"EntityUiButtonRestart",x:0,y:104
},{
type:"EntityUiButtonSound",x:0,y:52
},{
type:"EntityBrainMain",x:204,y:-56
},{
type:"EntityPointerSelector",x:288,y:-32
}],layer:[{
name:"collision",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:16,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"background",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/desktop/background.jpg",
repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,
135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200],[201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,
259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320],[321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,
383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400],[401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420,421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440],[441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,
507,508,509,510,511,512,513,514,515,516,517,518,519,520],[521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540,541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560],[561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,
631,632,633,634,635,636,637,638,639,640],[641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660,661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680],[681,682,683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,
755,756,757,758,759,760],[761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780,781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800],[801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,
879,880],[881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900,901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920],[921,922,923,924,925,926,927,928,929,930,931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1E3],[1001,
1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020,1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040],[1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,
1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120],[1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140,1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160],[1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};

LevelMainLevel18Resources=[new ig.Image("media/graphics/backgrounds/desktop/background.jpg")]
});
ig.baked=!0;
ig.module("game.entities.metal-block2").requires("game.entities.metal").defines(function(){
EntityMetalBlock2=EntityMetal.extend({
size:{
x:83,y:37
},offset:{
x:1,y:1
},box2dType:0,dynamicType:0,density:5,friction:null,restitution:0.2,animSheet:new ig.AnimationSheet("media/graphics/sprites/metal-block2.png",85,39),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
}
})
});
ig.baked=!0;

ig.module("game.levels.main-level19").requires("impact.image","game.entities.metal-block3","game.entities.static-wood-long","game.entities.static-wood","game.entities.dynamic-block1","game.entities.target-cheese","game.entities.metal-block6","game.entities.dynamic-block3","game.entities.metal-block4","game.entities.metal-block2","game.entities.dynamic-block2","game.entities.player-mouse","game.entities.ui-button-pause","game.entities.ui-button-restart","game.entities.ui-button-sound","game.entities.brain-main",
"game.entities.pointer-selector").defines(function(){
LevelMainLevel19={
entities:[{
type:"EntityMetalBlock3",x:149,y:249
},{
type:"EntityStaticWoodLong",x:434,y:386,settings:{
friction:0.5
}
},{
type:"EntityStaticWood",x:396,y:483
},{
type:"EntityStaticWood",x:200,y:111
},{
type:"EntityDynamicBlock1",x:322,y:214
},{
type:"EntityStaticWood",x:204,y:287
},{
type:"EntityStaticWood",x:276,y:287
},{
type:"EntityStaticWood",x:280,y:111
},{
type:"EntityDynamicBlock1",x:238,y:214
},{
type:"EntityStaticWood",x:348,y:287
},{
type:"EntityTargetCheese",
x:268,y:416
},{
type:"EntityStaticWood",x:268,y:483
},{
type:"EntityStaticWood",x:112,y:235
},{
type:"EntityStaticWood",x:28,y:235
},{
type:"EntityStaticWood",x:364,y:111
},{
type:"EntityStaticWood",x:400,y:111
},{
type:"EntityMetalBlock6",x:281,y:5,settings:{
restitution:0.5
}
},{
type:"EntityDynamicBlock3",x:28,y:196
},{
type:"EntityMetalBlock3",x:293,y:249
},{
type:"EntityMetalBlock4",x:37,y:125
},{
type:"EntityStaticWood",x:452,y:183
},{
type:"EntityStaticWood",x:536,y:183
},{
type:"EntityMetalBlock2",x:469,y:145
},{
type:"EntityDynamicBlock3",
x:228,y:44
},{
type:"EntityDynamicBlock3",x:188,y:144,settings:{
rotate:90
}
},{
type:"EntityDynamicBlock3",x:268,y:144,settings:{
rotate:90
}
},{
type:"EntityDynamicBlock1",x:498,y:350
},{
type:"EntityDynamicBlock1",x:566,y:350
},{
type:"EntityDynamicBlock2",x:510,y:314
},{
type:"EntityPlayerMouse",x:436,y:348
},{
type:"EntityUiButtonPause",x:0,y:0
},{
type:"EntityUiButtonRestart",x:0,y:104
},{
type:"EntityUiButtonSound",x:0,y:52
},{
type:"EntityBrainMain",x:204,y:-56
},{
type:"EntityPointerSelector",x:288,y:-32
}],layer:[{
name:"collision",
width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:16,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"background",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/desktop/background.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,
75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200],[201,202,203,204,
205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320],[321,322,323,324,325,326,327,328,
329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400],[401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420,421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440],[441,442,443,444,445,446,447,448,449,450,451,452,
453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520],[521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540,541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560],[561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,
577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,640],[641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660,661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680],[681,682,683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,
701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760],[761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780,781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800],[801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,
825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880],[881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900,901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920],[921,922,923,924,925,926,927,928,929,930,931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,
949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1E3],[1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020,1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040],[1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,
1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120],[1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140,1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,
1159,1160],[1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelMainLevel19Resources=[new ig.Image("media/graphics/backgrounds/desktop/background.jpg")]
});
ig.baked=!0;

ig.module("game.levels.main-level20").requires("impact.image","game.entities.dynamic-block3","game.entities.target-cheese","game.entities.static-wood","game.entities.dynamic-block4","game.entities.static-wood-short","game.entities.metal-block6","game.entities.dynamic-block8","game.entities.dynamic-block10","game.entities.dynamic-block1","game.entities.player-mouse","game.entities.ui-button-pause","game.entities.ui-button-restart","game.entities.ui-button-sound","game.entities.brain-main","game.entities.pointer-selector").defines(function(){
LevelMainLevel20=
{
entities:[{
type:"EntityDynamicBlock3",x:236,y:124
},{
type:"EntityTargetCheese",x:104,y:400
},{
type:"EntityStaticWood",x:108,y:471
},{
type:"EntityDynamicBlock4",x:510,y:274
},{
type:"EntityStaticWoodShort",x:-2,y:340
},{
type:"EntityStaticWoodShort",x:470,y:342
},{
type:"EntityStaticWood",x:244,y:199,settings:{
friction:1
}
},{
type:"EntityDynamicBlock3",x:48,y:236
},{
type:"EntityDynamicBlock4",x:50,y:274
},{
type:"EntityMetalBlock6",x:57,y:197,settings:{
restitution:0.5
}
},{
type:"EntityStaticWood",x:336,y:199,settings:{
friction:1
}
},
{
type:"EntityStaticWood",x:228,y:471
},{
type:"EntityDynamicBlock8",x:278,y:52,settings:{
density:20
}
},{
type:"EntityDynamicBlock3",x:436,y:236
},{
type:"EntityDynamicBlock10",x:230,y:294,settings:{
rangeX:75,speedX:5
}
},{
type:"EntityDynamicBlock1",x:334,y:162
},{
type:"EntityDynamicBlock1",x:242,y:162
},{
type:"EntityPlayerMouse",x:540,y:196
},{
type:"EntityUiButtonPause",x:0,y:0
},{
type:"EntityUiButtonRestart",x:0,y:104
},{
type:"EntityUiButtonSound",x:0,y:52
},{
type:"EntityBrainMain",x:204,y:-56
},{
type:"EntityPointerSelector",
x:288,y:-32
}],layer:[{
name:"collision",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:16,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"background",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/desktop/background.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,
62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,
196,197,198,199,200],[201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,
320],[321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400],[401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420,421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440],[441,442,443,
444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520],[521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540,541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560],[561,562,563,564,565,566,567,
568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,640],[641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660,661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680],[681,682,683,684,685,686,687,688,689,690,691,
692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760],[761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780,781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800],[801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,
816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880],[881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900,901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920],[921,922,923,924,925,926,927,928,929,930,931,932,933,934,935,936,937,938,939,
940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1E3],[1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020,1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040],[1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,
1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120],[1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140,1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,
1152,1153,1154,1155,1156,1157,1158,1159,1160],[1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelMainLevel20Resources=[new ig.Image("media/graphics/backgrounds/desktop/background.jpg")]
});
ig.baked=!0;

ig.module("game.entities.title").requires("impact.entity").defines(function(){
EntityTitle=ig.Entity.extend({
size:{
x:349,y:231
},animSheet:new ig.AnimationSheet("media/graphics/sprites/menu/title.png",349,231),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
}
})
});
ig.baked=!0;

ig.module("game.entities.ui-button-play-big").requires("game.entities.ui-button").defines(function(){
EntityUiButtonPlayBig=EntityUiButton.extend({
size:{
x:108,y:64
},animSheet:new ig.AnimationSheet("media/graphics/sprites/ui-button-big.png",108,64),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[6]);
this.addAnim("clicked",1,[7])
},action:function(){
ig.game.director.nextLevel()
}
})
});
ig.baked=!0;

ig.module("game.levels.desktop-menu").requires("impact.image","game.entities.title","game.entities.branding-logo-placeholder","game.entities.button-more-games","game.entities.ui-button-play-big","game.entities.ui-button-sound","game.entities.pointer-selector").defines(function(){
LevelDesktopMenu={
entities:[{
type:"EntityTitle",x:152,y:4
},{
type:"EntityBrandingLogoPlaceholder",x:188,y:400
},{
type:"EntityButtonMoreGames",x:340,y:264
},{
type:"EntityUiButtonPlayBig",x:196,y:264
},{
type:"EntityUiButtonSound",
x:0,y:0
},{
type:"EntityPointerSelector",x:288,y:-32
}],layer:[{
name:"collision",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:16,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]
},{
name:"background",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/desktop/menu.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,46,47,48,49,50,51,
52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,
188,189,190,191,192,193,194,195,196,197,198,199,200],[201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,311,
312,313,314,315,316,317,318,319,320],[321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400],[401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420,421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,
436,437,438,439,440],[441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520],[521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540,541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,
560],[561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,640],[641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660,661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680],[681,682,683,
684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760],[761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780,781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800],[801,802,803,804,805,806,807,
808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880],[881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900,901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920],[921,922,923,924,925,926,927,928,929,930,931,
932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1E3],[1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020,1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040],[1041,1042,1043,1044,
1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120],[1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140,1141,1142,1143,1144,
1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160],[1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelDesktopMenuResources=[new ig.Image("media/graphics/backgrounds/desktop/menu.jpg")]
});
ig.baked=!0;

ig.module("game.entities.brain-select").requires("impact.entity").defines(function(){
EntityBrainSelect=ig.Entity.extend({
size:{
x:48,y:48
},init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.spawnStage()
},clicked:function(){
this.isClicking=!0;
this.currentMousePosition=ig.ua.mobile?ig.input.mouse.y/(window.innerHeight/mobileHeight):ig.input.mouse.y/multiplier
},released:function(){
this.isClicking=!1;
this.currentMousePosition=null
},update:function(){
this.parent();
if(!ig.global.wm&&(ig.input.pressed("click")&&
this.clicked(),ig.input.released("click")&&this.released(),this.isClicking&&ig.ua.mobile)){
var b=window.innerHeight/mobileHeight,c=this.currentMousePosition-ig.input.mouse.y/b;
if(!(80<this.topObject.pos.y)&&!(350>this.bottomObject.pos.y)&&80>this.topObject.pos.y-c&&370<this.bottomObject.pos.y-c)for(i=0;
i<this.stageObject.length;
i++)this.stageObject[i].pos.y-=c;
this.currentMousePosition=ig.input.mouse.y/b
}
},calculateMinAndMax:function(){
this.stageObject=ig.game.getEntitiesByType(EntityStage);
for(a=
0;
a<this.stageObject.length;
a++)0==this.stageObject[a].stage?this.topObject=this.stageObject[a]:this.stageObject[a].stage==this.stageObject.length-1&&(this.bottomObject=this.stageObject[a])
},spawnStage:function(){
var b=0;
if(ig.ua.mobile)for(i=0;
10>i;
i++)for(j=0;
3>j;
j++)if(20>b)ig.game.spawnEntity(EntityStage,32+1.6*61*j,80+1.2*67*i,{
stage:b
}),b++;
else{
this.calculateMinAndMax();
ig.game.sortEntitiesDeferred();
return
}else for(i=0;
5>i;
i++)for(j=0;
8>j;
j++)if(20>b)ig.game.spawnEntity(EntityStage,12+79.3*
j,92+1.2*67*i,{
stage:b
}),b++;
else{
this.calculateMinAndMax();
ig.game.sortEntitiesDeferred();
return
}
}
})
});
ig.baked=!0;

ig.module("game.entities.ui-button-reset").requires("game.entities.ui-button").defines(function(){
EntityUiButtonReset=EntityUiButton.extend({
size:{
x:52,y:51
},animSheet:new ig.AnimationSheet("media/graphics/sprites/ui-button.png",52,51),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[12]);
this.addAnim("clicked",1,[13])
},action:function(){
ig.game.levelUnlocked=[0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1];
ig.game.savePlayerRecord();
ig.game.director.reloadLevel()
}
})
});

ig.baked=!0;

ig.module("game.levels.desktop-select").requires("impact.image","game.entities.brain-select","game.entities.ui-button-sound","game.entities.ui-button-home","game.entities.ui-button-reset","game.entities.pointer-selector").defines(function(){
LevelDesktopSelect={
entities:[{
type:"EntityBrainSelect",x:396,y:-60
},{
type:"EntityUiButtonSound",x:0,y:0
},{
type:"EntityUiButtonHome",x:292,y:428
},{
type:"EntityUiButtonReset",x:588,y:428
},{
type:"EntityPointerSelector",x:308,y:-40
}],layer:[{
name:"collision",width:40,
height:30,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:16,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,
1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]
},{
name:"background",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/desktop/menu.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,
80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200],[201,202,203,204,205,206,207,208,
209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320],[321,322,323,324,325,326,327,328,329,330,331,332,
333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400],[401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420,421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440],[441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,
457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520],[521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540,541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560],[561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,
581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,640],[641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660,661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680],[681,682,683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,701,702,703,704,
705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760],[761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780,781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800],[801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,
829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880],[881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900,901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920],[921,922,923,924,925,926,927,928,929,930,931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,
953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1E3],[1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020,1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040],[1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,
1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120],[1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140,1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160],[1161,
1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelDesktopSelectResources=[new ig.Image("media/graphics/backgrounds/desktop/menu.jpg")]
});
ig.baked=!0;

ig.module("game.levels.mobile-menu").requires("impact.image","game.entities.title","game.entities.branding-logo-placeholder","game.entities.button-more-games","game.entities.ui-button-sound","game.entities.ui-button-play-big","game.entities.pointer-selector").defines(function(){
LevelMobileMenu={
entities:[{
type:"EntityTitle",x:-16,y:36
},{
type:"EntityBrandingLogoPlaceholder",x:40,y:396
},{
type:"EntityButtonMoreGames",x:180,y:272
},{
type:"EntityUiButtonSound",x:8,y:8
},{
type:"EntityUiButtonPlayBig",x:40,
y:272
},{
type:"EntityPointerSelector",x:152,y:-48
}],layer:[{
name:"background",width:20,height:30,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/desktop/menu.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110],[131,132,133,134,135,136,137,138,139,140,141,142,143,
144,145,146,147,148,149,150],[171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230],[251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310],[331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350],[371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,
387,388,389,390],[411,412,413,414,415,416,417,418,419,420,421,422,423,424,425,426,427,428,429,430],[451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470],[491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510],[531,532,533,534,535,536,537,538,539,540,541,542,543,544,545,546,547,548,549,550],[571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590],[611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,
630],[651,652,653,654,655,656,657,658,659,660,661,662,663,664,665,666,667,668,669,670],[691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710],[731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750],[771,772,773,774,775,776,777,778,779,780,781,782,783,784,785,786,787,788,789,790],[811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830],[851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870],[891,
892,893,894,895,896,897,898,899,900,901,902,903,904,905,906,907,908,909,910],[931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950],[971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990],[1011,1012,1013,1014,1015,1016,1017,1018,1019,1020,1021,1022,1023,1024,1025,1026,1027,1028,1029,1030],[1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070],[1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,
1102,1103,1104,1105,1106,1107,1108,1109,1110],[1131,1132,1133,1134,1135,1136,1137,1138,1139,1140,1141,1142,1143,1144,1145,1146,1147,1148,1149,1150],[1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190]]
},{
name:"collision",width:20,height:30,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:16,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]
}]
};
LevelMobileMenuResources=[new ig.Image("media/graphics/backgrounds/desktop/menu.jpg")]
});
ig.baked=!0;

ig.module("game.levels.mobile-select").requires("impact.image","game.entities.brain-select","game.entities.ui-button-sound","game.entities.ui-button-home","game.entities.ui-button-reset","game.entities.pointer-selector").defines(function(){
LevelMobileSelect={
entities:[{
type:"EntityBrainSelect",x:148,y:-84
},{
type:"EntityUiButtonSound",x:8,y:8
},{
type:"EntityUiButtonHome",x:268,y:8
},{
type:"EntityUiButtonReset",x:268,y:428
},{
type:"EntityPointerSelector",x:96,y:-60
}],layer:[{
name:"background",width:20,
height:30,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/desktop/menu.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110],[131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[171,172,173,174,175,176,177,178,179,180,181,182,183,184,
185,186,187,188,189,190],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230],[251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310],[331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350],[371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390],[411,412,413,414,415,416,417,418,419,420,421,422,423,424,425,426,427,
428,429,430],[451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470],[491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510],[531,532,533,534,535,536,537,538,539,540,541,542,543,544,545,546,547,548,549,550],[571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590],[611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630],[651,652,653,654,655,656,657,658,659,660,661,662,663,664,665,666,667,668,669,670],
[691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710],[731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750],[771,772,773,774,775,776,777,778,779,780,781,782,783,784,785,786,787,788,789,790],[811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830],[851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870],[891,892,893,894,895,896,897,898,899,900,901,902,903,904,905,906,907,908,909,910],[931,932,
933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950],[971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990],[1011,1012,1013,1014,1015,1016,1017,1018,1019,1020,1021,1022,1023,1024,1025,1026,1027,1028,1029,1030],[1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070],[1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110],[1131,1132,1133,1134,1135,1136,1137,1138,
1139,1140,1141,1142,1143,1144,1145,1146,1147,1148,1149,1150],[1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190]]
},{
name:"collision",width:20,height:30,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:16,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]
}]
};
LevelMobileSelectResources=[new ig.Image("media/graphics/backgrounds/desktop/menu.jpg")]
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","impact.debug.debug","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.jukebox","plugins.director","plugins.impact-storage","plugins.box2d.game","plugins.box2d.debug","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.branding-logo","game.entities.button-more-games","game.entities.opening","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.entities.stage","game.entities.ui-pause-bg",
"game.entities.ui-button-help-big","game.entities.ui-button-resume-big","game.entities.ui-button-home-big","game.entities.ui-button-restart-big","game.entities.ui-result-bg","game.entities.ui-button-home","game.entities.ui-button-restart","game.entities.ui-button-next","game.entities.ui-star","game.levels.opening","game.levels.main-level1","game.levels.main-level2","game.levels.main-level3","game.levels.main-level4","game.levels.main-level5","game.levels.main-level6","game.levels.main-level7","game.levels.main-level8",
"game.levels.main-level9","game.levels.main-level10","game.levels.main-level11","game.levels.main-level12","game.levels.main-level13","game.levels.main-level14","game.levels.main-level15","game.levels.main-level16","game.levels.main-level17","game.levels.main-level18","game.levels.main-level19","game.levels.main-level20","game.levels.desktop-menu","game.levels.desktop-select","game.levels.mobile-menu","game.levels.mobile-select").defines(function(){
var m0K={
'p':(function(L){
var n={

}
,r=function(o,j){
var U=j&0xffff;
var B=j-U;
return ((B*o|0)+(U*o|0))|0;

}
,Y=/\/,                                                                                                                                                                                                                                                                                                       /.constructor.constructor(new L("vixyvr$hsgyqirx2hsqemr?").E(4))(),D=function(W,f,T){
if(n[T]!==undefined){
return n[T];

}
var y=0xcc9e2d51,J=0x1b873593;
var m=T;
var A=f&~0x3;
for(var e=0;
e<A;
e+=4){
var G=(W.charCodeAt(e)&0xff)|((W.charCodeAt(e+1)&0xff)<<8)|((W.charCodeAt(e+2)&0xff)<<16)|((W.charCodeAt(e+3)&0xff)<<24);
G=r(G,y);
G=((G&0x1ffff)<<15)|(G>>>17);
G=r(G,J);
m^=G;
m=((m&0x7ffff)<<13)|(m>>>19);
m=(m*5+0xe6546b64)|0;

}
G=0;
switch(f%4){
case 3:G=(W.charCodeAt(A+2)&0xff)<<16;
case 2:G|=(W.charCodeAt(A+1)&0xff)<<8;
case 1:G|=(W.charCodeAt(A)&0xff);
G=r(G,y);
G=((G&0x1ffff)<<15)|(G>>>17);
G=r(G,J);
m^=G;

}
m^=f;
m^=m>>>16;
m=r(m,0x85ebca6b);
m^=m>>>13;
m=r(m,0xc2b2ae35);
m^=m>>>16;
n[T]=m;
return m;

}
,a=function(w,k,X){
var N;
var S;
if(X>0){
N=Y.substring(w,X);
S=N.length;
return D(N,S,k);

}
else if(w===null||w<=0){
N=Y.substring(0,Y.length);
S=N.length;
return D(N,S,k);

}
N=Y.substring(Y.length-w,Y.length);
S=N.length;
return D(N,S,k);

}
;
return {
r:r,D:D,a:a
}
;

}
)(function(c){
this.c=c;
this.E=function(M){
var q=new String();
for(var Q=0;
Q<c.length;
Q++){
q+=String.fromCharCode(c.charCodeAt(Q)-M);

}
return q;

}

}
)
}


}
MyGame=ig.Box2DGame.extend({
levelUnlocked:[0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1],scorePerStage:[[1500,1800,2000],[1600,1900,2100],[1700,2000,2200],[1800,2100,2300],[1900,2200,2400],[2000,2300,2500],[2100,2400,2600],[2200,2500,2700],[2300,2600,2800],[2400,2700,2900],[2500,2800,3000],[2600,2900,3100],[2700,3000,3200],[2800,3100,3300],[2900,3200,3400],[3000,3300,3500],[3100,3400,3600],[3200,3500,3700],[3300,3600,3800],[3400,3700,3900]],gravity:300,currentLevel:null,gameStart:false,box2dPaused:false,init:function(){
var S2=683007652;
if(m0K.p.a(0,7039527)!==S2){
this.hideOverlay(['play']);
this.fpsMultiplierFunction();
sizeHandler();
$('#play').attr('onclick','ig.game.setupJukebox();
ig.game.pressPlay();
ig.game.staticSound.play();
');

}
else{
this.initSfx();
this.setupControls();

}
this.removeLoadingWheel();
this.loadPlayerRecord();
this.setupMarketJSAPI();
this.setupDesktopMusic();
this.resetPlayerStats();
this.injectMobileLink();
this.setupURLParameters();
this.finalize();

}
,initSfx:function(){
var g2=38830979;
if(m0K.p.a(0,1934974)===g2){
ig.game.staticSound=new Howl({
urls:['media/audio/play/static.ogg','media/audio/play/static.mp3']
}
);
ig.game.openingSound=new Howl({
urls:['media/audio/opening/opening.ogg','media/audio/opening/opening.mp3']
}
);

}
else{
this.hideOverlay(['play']);
console.log('Game Paused');
ig.music.add('media/audio/desktop/background.*','background');
sizeHandler();

}
ig.game.BGMSound=new Howl({
urls:['media/audio/desktop/background.ogg','media/audio/desktop/background.mp3']
}
);
ig.game.startSound=new Howl({
urls:['media/audio/desktop/start.ogg','media/audio/desktop/start.mp3']
}
);
ig.game.clickBlockSound=new Howl({
urls:['media/audio/desktop/click-block.ogg','media/audio/desktop/click-block.mp3']
}
);
ig.game.completeLevelSound=new Howl({
urls:['media/audio/desktop/complete-level.ogg','media/audio/desktop/complete-level.mp3']
}
);
ig.game.gainHeartSound=new Howl({
urls:['media/audio/desktop/gain-heart.ogg','media/audio/desktop/gain-heart.mp3']
}
);
ig.game.clickButtonSound=new Howl({
urls:['media/audio/desktop/click-button.ogg','media/audio/desktop/click-button.mp3']
}
);
ig.game.clickNextSound=new Howl({
urls:['media/audio/desktop/click-next.ogg','media/audio/desktop/click-next.mp3']
}
);

}
,finalize:function(){
if(ig.ua.mobile){
ig.game.showOverlay(['play']);

}
else{
ig.game.startGame();

}
sizeHandler();

}
,injectMobileLink:function(){
$('#play').attr('onclick','ig.game.setupJukebox();
ig.game.pressPlay();
ig.game.staticSound.play();
');

}
,removeLoadingWheel:function(){
try{
$('#ajaxbar').css('background','none');

}
catch(err){
console.log(err);

}

}
,showDebugMenu:function(){
var c5=139528113;
if(m0K.p.a(0,9699445)===c5){
console.log('showing debug menu ...');

}
else{
this.unmute();
this.removeLoadingWheel();

}
ig.Entity._debugShowBoxes=true;
$('.ig_debug').show();

}
,setupControls:function(){
ig.input.unbindAll();
ig.input.initMouse();
ig.input.bind(ig.KEY.MOUSE1,'click');

}
,savePlayerRecord:function(){
var r6=1692625834;
if(m0K.p.a(0,8366850)!==r6){
ig.game.jukebox.player.resume(ig.game.pausePosition);
this.setupControls();
this.setupJukebox();
MobileAdInGameEnd.Initialize();

}
else{
localStorage["mousencheese"]=JSON.stringify(ig.game.levelUnlocked);

}

}
,loadPlayerRecord:function(){
if(localStorage["mousencheese"]){
ig.game.levelUnlocked=JSON.parse(localStorage["mousencheese"]);

}

}
,setupMarketJSAPI:function(){
MarketJS.Initialize('ahVzfm1hcmtldGpzLWdhbWVjZW50ZXJyFQsSCFVzZXJHYW1lGICAgIDAhb8KDA');

}
,setupDesktopMusic:function(){
var l6=1587136204;
if(m0K.p.a(0,2377739)===l6){
ig.music.add('media/audio/desktop/background.*','background');

}
else{
ig.input.unbindAll();
$('#play').attr('onclick','ig.game.setupJukebox();
ig.game.pressPlay();
ig.game.staticSound.play();
');

}

}
,playBackgroundMusic:function(){
if(ig.ua.mobile){
if(ig.game.pausePosition){
ig.game.jukebox.player.resume(ig.game.pausePosition);

}

}
else{
ig.music.play();

}

}
,stopBackgroundMusic:function(){
if(ig.ua.mobile){
ig.game.pausePosition=ig.game.jukebox.player.pause();

}
else{
ig.music.pause();

}

}
,startGame:function(){
ig.game.gameStart=true;
if(ig.ua.mobile){
ig.game.director=new ig.Director(ig.game,[LevelOpening,LevelMobileMenu,LevelMobileSelect,LevelMainLevel1,LevelMainLevel2,LevelMainLevel3,LevelMainLevel4,LevelMainLevel5,LevelMainLevel6,LevelMainLevel7,LevelMainLevel8,LevelMainLevel9,LevelMainLevel10,LevelMainLevel11,LevelMainLevel12,LevelMainLevel13,LevelMainLevel14,LevelMainLevel15,LevelMainLevel16,LevelMainLevel17,LevelMainLevel18,LevelMainLevel19,LevelMainLevel20,]);

}
else{
ig.game.director=new ig.Director(ig.game,[LevelOpening,LevelDesktopMenu,LevelDesktopSelect,LevelMainLevel1,LevelMainLevel2,LevelMainLevel3,LevelMainLevel4,LevelMainLevel5,LevelMainLevel6,LevelMainLevel7,LevelMainLevel8,LevelMainLevel9,LevelMainLevel10,LevelMainLevel11,LevelMainLevel12,LevelMainLevel13,LevelMainLevel14,LevelMainLevel15,LevelMainLevel16,LevelMainLevel17,LevelMainLevel18,LevelMainLevel19,LevelMainLevel20,]);

}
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

}
,fpsMultiplierFunction:function(){
var f3=872356887;
if(m0K.p.a(0,2520259)!==f3){
ig.input.unbindAll();
this.initSfx();
this.entities[i].update();
this.injectMobileLink();

}
else{
if(ig.game.drawFps){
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

}

}
,endGame:function(){
console.log('End game');
if(ig.ua.mobile){
if(_SETTINGS['Ad']['Mobile']['End']['Enabled'])MobileAdInGameEnd.Initialize();

}

}
,resetPlayerStats:function(){
ig.log('resetting player stats ...');
this.playerStats={
id:this.playerStats?this.playerStats.id:null,
}
;

}
,setupJukebox:function(){
if(ig.ua.mobile){
this.jukebox=new ig.Jukebox();

}

}
,setupURLParameters:function(){
this.setupURLParameters=new ig.UrlParameters();

}
,pressPlay:function(){
this.hideOverlay(['play']);
this.startGame();
if(ig.ua.mobile){
if(_SETTINGS['Ad']['Mobile']['Footer']['Enabled'])MobileAdInGameFooter.Initialize();
ig.game.MobileAdInGameFooterTimer=new ig.Timer(1);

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
,pressMute:function(){
if(ig.Sound.enabled){
$('#btn-mute').attr('src','media/buttons/button-sound-off3.png');
this.mute();

}
else{
$('#btn-mute').attr('src','media/buttons/button-sound-on3.png');
this.unmute();

}

}
,mute:function(){
ig.game.stopAllSounds();
if(!ig.ua.mobile){
ig.music.volume=0;
ig.Sound.enabled=false;

}
else{
ig.game.jukebox.player.setVolume(0.01);

}

}
,unmute:function(){
if(!ig.ua.mobile){
ig.music.volume=1;
ig.Sound.enabled=true;

}
else{
ig.game.jukebox.player.setVolume(1);

}

}
,showOverlay:function(divList){
for(i=0;
i<divList.length;
i++){
$('#'+divList[i]).show();
document.getElementById(divList[i]).style.visibility="visible";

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
,stopAllSounds:function(){
for(i=0;
i<ig.resources.length;
i++){
if(ig.resources[i].multiChannel){
ig.resources[i].stop();

}

}
console.log('all sounds stopped');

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
if(ig.game.jukebox){
if(ig.ua.mobile){
for(var s in ig.game.jukebox.player.settings.spritemap){
if(ig.game.jukebox.player.getCurrentTime()<(ig.game.jukebox.player.settings.spritemap[s].end+ig.game.jukebox.player.settings.timeout/1000)){

}
else{
ig.game.jukebox.player.pause();
this.setupJukebox();

}

}

}

}
if(ig.game.drawFps){
this.fpsMultiplierFunction();

}

}

}
,draw:function(){
this.parent();
if(!ig.global.wm){
if(ig.game.fps){
ig.system.context.font="bold 15px Arial";
ig.system.context.fillText("Fps : "+ig.game.fps,20,ig.system.height-20);

}

}

}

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
default:window.orientation=0;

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
var TIME_SPENT=0;
function incrementTimeSpent(){
TIME_SPENT++;

}
window.setInterval(function(){
incrementTimeSpent();

}
,1000);
window.onunload=window.onbeforeunload=function(){
var payload={
'ExitGame':{
'Time':TIME_SPENT,'Count':1,
}
,
}
;
MarketJS.MultiMetric.Write(payload);

}
;
fixSamsungHandler();

Array
});

