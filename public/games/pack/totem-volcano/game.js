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
SelectPlayer:"Select Player",Win:"You win!",Lose:"You lose!",Score:"Score",Time:"Time"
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
},Branding:{
Splash:{
Enabled:!1
},Logo:{
Enabled:!1,Link:"http://google.com",Width:280,Height:34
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
(function(b,c){
function d(b,A,f){
if(f===c&&1===b.nodeType)if(f="data-"+A.replace(tb,"-$1").toLowerCase(),f=b.getAttribute(f),"string"==typeof f){
try{
f="true"===f?!0:"false"===f?!1:"null"===f?null:+f+""===f?+f:ub.test(f)?j.parseJSON(f):f
}catch(n){

}j.data(b,A,f)
}else f=c;
return f
}function e(b){
for(var A in b)if(!("data"===A&&j.isEmptyObject(b[A]))&&"toJSON"!==A)return!1;
return!0
}function g(){
return!1
}function l(){
return!0
}function s(b){
return!b||!b.parentNode||11===b.parentNode.nodeType
}function q(b,
A){
do b=b[A];
while(b&&1!==b.nodeType);
return b
}function t(b,A,c){
A=A||0;
if(j.isFunction(A))return j.grep(b,function(b,M){
return!!A.call(b,M,b)===c
});
if(A.nodeType)return j.grep(b,function(b){
return b===A===c
});
if("string"==typeof A){
var f=j.grep(b,function(b){
return 1===b.nodeType
});
if(Mc.test(A))return j.filter(A,f,!c);
A=j.filter(A,f)
}return j.grep(b,function(b){
return 0<=j.inArray(b,A)===c
})
}function B(b){
var A=ic.split("|");
b=b.createDocumentFragment();
if(b.createElement)for(;
A.length;
)b.createElement(A.pop());

return b
}function C(b,A){
if(1===A.nodeType&&j.hasData(b)){
var c,f,n;
f=j._data(b);
var d=j._data(A,f),m=f.events;
if(m)for(c in delete d.handle,d.events={

},m){
f=0;
for(n=m[c].length;
f<n;
f++)j.event.add(A,c,m[c][f])
}d.data&&(d.data=j.extend({

},d.data))
}
}function F(b,A){
var c;
1===A.nodeType&&(A.clearAttributes&&A.clearAttributes(),A.mergeAttributes&&A.mergeAttributes(b),c=A.nodeName.toLowerCase(),"object"===c?(A.parentNode&&(A.outerHTML=b.outerHTML),j.support.html5Clone&&b.innerHTML&&!j.trim(A.innerHTML)&&
(A.innerHTML=b.innerHTML)):"input"===c&&jc.test(b.type)?(A.defaultChecked=A.checked=b.checked,A.value!==b.value&&(A.value=b.value)):"option"===c?A.selected=b.defaultSelected:"input"===c||"textarea"===c?A.defaultValue=b.defaultValue:"script"===c&&A.text!==b.text&&(A.text=b.text),A.removeAttribute(j.expando))
}function y(b){
return"undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName("*"):"undefined"!=typeof b.querySelectorAll?b.querySelectorAll("*"):[]
}function z(b){
jc.test(b.type)&&(b.defaultChecked=
b.checked)
}function O(b,A){
if(A in b)return A;
for(var c=A.charAt(0).toUpperCase()+A.slice(1),j=A,f=kc.length;
f--;
)if(A=kc[f]+c,A in b)return A;
return j
}function N(b,A){
return b=A||b,"none"===j.css(b,"display")||!j.contains(b.ownerDocument,b)
}function v(b,A){
for(var c,f,n=[],d=0,m=b.length;
d<m;
d++)c=b[d],c.style&&(n[d]=j._data(c,"olddisplay"),A?(!n[d]&&"none"===c.style.display&&(c.style.display=""),""===c.style.display&&N(c)&&(n[d]=j._data(c,"olddisplay",S(c.nodeName)))):(f=ia(c,"display"),!n[d]&&
"none"!==f&&j._data(c,"olddisplay",f)));
for(d=0;
d<m;
d++)if(c=b[d],c.style&&(!A||"none"===c.style.display||""===c.style.display))c.style.display=A?n[d]||"":"none";
return b
}function H(b,A,c){
return(b=Nc.exec(A))?Math.max(0,b[1]-(c||0))+(b[2]||"px"):A
}function K(b,A,c,f){
A=c===(f?"border":"content")?4:"width"===A?1:0;
for(var n=0;
4>A;
A+=2)"margin"===c&&(n+=j.css(b,c+Ba[A],!0)),f?("content"===c&&(n-=parseFloat(ia(b,"padding"+Ba[A]))||0),"margin"!==c&&(n-=parseFloat(ia(b,"border"+Ba[A]+"Width"))||0)):(n+=
parseFloat(ia(b,"padding"+Ba[A]))||0,"padding"!==c&&(n+=parseFloat(ia(b,"border"+Ba[A]+"Width"))||0));
return n
}function P(b,A,c){
var f="width"===A?b.offsetWidth:b.offsetHeight,n=!0,d=j.support.boxSizing&&"border-box"===j.css(b,"boxSizing");
if(0>=f||null==f){
f=ia(b,A);
if(0>f||null==f)f=b.style[A];
if(vb.test(f))return f;
n=d&&(j.support.boxSizingReliable||f===b.style[A]);
f=parseFloat(f)||0
}return f+K(b,A,c||(d?"border":"content"),n)+"px"
}function S(b){
if(Ob[b])return Ob[b];
var A=j("<"+b+">").appendTo(J.body),
c=A.css("display");
A.remove();
if("none"===c||""===c){
Ja=J.body.appendChild(Ja||j.extend(J.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!Ka||!Ja.createElement)Ka=(Ja.contentWindow||Ja.contentDocument).document,Ka.write("<!doctype html><html><body>"),Ka.close();
A=Ka.body.appendChild(Ka.createElement(b));
c=ia(A,"display");
J.body.removeChild(Ja)
}return Ob[b]=c,c
}function U(b,A,c,f){
var n;
if(j.isArray(A))j.each(A,function(A,j){
c||Oc.test(b)?f(b,j):U(b+"["+("object"==typeof j?A:"")+"]",
j,c,f)
});
else if(!c&&"object"===j.type(A))for(n in A)U(b+"["+n+"]",A[n],c,f);
else f(b,A)
}function I(b){
return function(A,c){
"string"!=typeof A&&(c=A,A="*");
var f,n,d=A.toLowerCase().split(pa),m=0,p=d.length;
if(j.isFunction(c))for(;
m<p;
m++)f=d[m],(n=/^\+/.test(f))&&(f=f.substr(1)||"*"),f=b[f]=b[f]||[],f[n?"unshift":"push"](c)
}
}function X(b,A,j,f,n,d){
n=n||A.dataTypes[0];
d=d||{

};
d[n]=!0;
var m;
n=b[n];
for(var p=0,e=n?n.length:0,D=b===Pb;
p<e&&(D||!m);
p++)m=n[p](A,j,f),"string"==typeof m&&(!D||d[m]?m=c:
(A.dataTypes.unshift(m),m=X(b,A,j,f,m,d)));
return(D||!m)&&!d["*"]&&(m=X(b,A,j,f,"*",d)),m
}function Q(b,A){
var f,n,d=j.ajaxSettings.flatOptions||{

};
for(f in A)A[f]!==c&&((d[f]?b:n||(n={

}))[f]=A[f]);
n&&j.extend(!0,b,n)
}function T(){
try{
return new b.XMLHttpRequest
}catch(M){

}
}function Z(){
return setTimeout(function(){
wb=c
},0),wb=j.now()
}function V(b,A,c){
var f,n=0,d=xb.length,m=j.Deferred().always(function(){
delete p.elem
}),p=function(){
for(var A=wb||Z(),A=Math.max(0,e.startTime+e.duration-A),c=1-(A/
e.duration||0),j=0,f=e.tweens.length;
j<f;
j++)e.tweens[j].run(c);
return m.notifyWith(b,[e,c,A]),1>c&&f?A:(m.resolveWith(b,[e]),!1)
},e=m.promise({
elem:b,props:j.extend({

},A),opts:j.extend(!0,{
specialEasing:{

}
},c),originalProperties:A,originalOptions:c,startTime:wb||Z(),duration:c.duration,tweens:[],createTween:function(A,c){
var f=j.Tween(b,e.opts,A,c,e.opts.specialEasing[A]||e.opts.easing);
return e.tweens.push(f),f
},stop:function(A){
for(var c=0,j=A?e.tweens.length:0;
c<j;
c++)e.tweens[c].run(1);
return A?
m.resolveWith(b,[e,A]):m.rejectWith(b,[e,A]),this
}
});
A=e.props;
c=e.opts.specialEasing;
var D,g,r,x;
for(f in A)if(D=j.camelCase(f),g=c[D],r=A[f],j.isArray(r)&&(g=r[1],r=A[f]=r[0]),f!==D&&(A[D]=r,delete A[f]),(x=j.cssHooks[D])&&"expand"in x)for(f in r=x.expand(r),delete A[D],r)f in A||(A[f]=r[f],c[f]=g);
else c[D]=g;
for(;
n<d;
n++)if(f=xb[n].call(e,b,A,e.opts))return f;
var R=e;
j.each(A,function(b,M){
for(var A=($a[b]||[]).concat($a["*"]),c=0,j=A.length;
c<j&&!A[c].call(R,b,M);
c++);

});
return j.isFunction(e.opts.start)&&
e.opts.start.call(b,e),j.fx.timer(j.extend(p,{
anim:e,queue:e.opts.queue,elem:b
})),e.progress(e.opts.progress).done(e.opts.done,e.opts.complete).fail(e.opts.fail).always(e.opts.always)
}function p(b,A,c,j,f){
return new p.prototype.init(b,A,c,j,f)
}function r(b,A){
var c,j={
height:b
},f=0;
for(A=A?1:0;
4>f;
f+=2-A)c=Ba[f],j["margin"+c]=j["padding"+c]=b;
return A&&(j.opacity=j.width=b),j
}function E(b){
return j.isWindow(b)?b:9===b.nodeType?b.defaultView||b.parentWindow:!1
}var x,L,J=b.document,G=b.location,f=
b.navigator,m=b.jQuery,u=b.$,n=Array.prototype.push,D=Array.prototype.slice,R=Array.prototype.indexOf,ga=Object.prototype.toString,ha=Object.prototype.hasOwnProperty,aa=String.prototype.trim,j=function(b,A){
return new j.fn.init(b,A,x)
},ea=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,ta=/\S/,pa=/\s+/,yb=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,ab=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,La=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,zb=/^[\],:{

}\s]*$/,Ab=/(?:^|:|,)(?:\s*\[)+/g,bb=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,
cb=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,db=/^-ms-/,Bb=/-([\da-z])/gi,eb=function(b,A){
return(A+"").toUpperCase()
},Ca=function(){
J.addEventListener?(J.removeEventListener("DOMContentLoaded",Ca,!1),j.ready()):"complete"===J.readyState&&(J.detachEvent("onreadystatechange",Ca),j.ready())
},Ma={

};
j.fn=j.prototype={
constructor:j,init:function(b,A,f){
var n,d;
if(!b)return this;
if(b.nodeType)return this.context=this[0]=b,this.length=1,this;
if("string"==typeof b){
"<"===b.charAt(0)&&
">"===b.charAt(b.length-1)&&3<=b.length?n=[null,b,null]:n=ab.exec(b);
if(n&&(n[1]||!A)){
if(n[1])return A=A instanceof j?A[0]:A,d=A&&A.nodeType?A.ownerDocument||A:J,b=j.parseHTML(n[1],d,!0),La.test(n[1])&&j.isPlainObject(A)&&this.attr.call(b,A,!0),j.merge(this,b);
if((A=J.getElementById(n[2]))&&A.parentNode){
if(A.id!==n[2])return f.find(b);
this.length=1;
this[0]=A
}return this.context=J,this.selector=b,this
}return!A||A.jquery?(A||f).find(b):this.constructor(A).find(b)
}return j.isFunction(b)?f.ready(b):
(b.selector!==c&&(this.selector=b.selector,this.context=b.context),j.makeArray(b,this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return D.call(this)
},get:function(b){
return null==b?this.toArray():0>b?this[this.length+b]:this[b]
},pushStack:function(b,A,c){
b=j.merge(this.constructor(),b);
return b.prevObject=this,b.context=this.context,"find"===A?b.selector=this.selector+(this.selector?" ":"")+c:A&&(b.selector=this.selector+"."+A+"("+c+")"),b
},each:function(b,
c){
return j.each(this,b,c)
},ready:function(b){
return j.ready.promise().done(b),this
},eq:function(b){
return b=+b,-1===b?this.slice(b):this.slice(b,b+1)
},first:function(){
return this.eq(0)
},last:function(){
return this.eq(-1)
},slice:function(){
return this.pushStack(D.apply(this,arguments),"slice",D.call(arguments).join(","))
},map:function(b){
return this.pushStack(j.map(this,function(c,j){
return b.call(c,j,c)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:n,sort:[].sort,splice:[].splice
};

j.fn.init.prototype=j.fn;
j.extend=j.fn.extend=function(){
var b,A,f,n,d,m,p=arguments[0]||{

},e=1,D=arguments.length,g=!1;
"boolean"==typeof p&&(g=p,p=arguments[1]||{

},e=2);
"object"!=typeof p&&!j.isFunction(p)&&(p={

});
for(D===e&&(p=this,--e);
e<D;
e++)if(null!=(b=arguments[e]))for(A in b)f=p[A],n=b[A],p!==n&&(g&&n&&(j.isPlainObject(n)||(d=j.isArray(n)))?(d?(d=!1,m=f&&j.isArray(f)?f:[]):m=f&&j.isPlainObject(f)?f:{

},p[A]=j.extend(g,m,n)):n!==c&&(p[A]=n));
return p
};
j.extend({
noConflict:function(M){
return b.$===
j&&(b.$=u),M&&b.jQuery===j&&(b.jQuery=m),j
},isReady:!1,readyWait:1,holdReady:function(b){
b?j.readyWait++:j.ready(!0)
},ready:function(b){
if(!(!0===b?--j.readyWait:j.isReady)){
if(!J.body)return setTimeout(j.ready,1);
j.isReady=!0;
!0!==b&&0<--j.readyWait||(L.resolveWith(J,[j]),j.fn.trigger&&j(J).trigger("ready").off("ready"))
}
},isFunction:function(b){
return"function"===j.type(b)
},isArray:Array.isArray||function(b){
return"array"===j.type(b)
},isWindow:function(b){
return null!=b&&b==b.window
},isNumeric:function(b){
return!isNaN(parseFloat(b))&&
isFinite(b)
},type:function(b){
return null==b?String(b):Ma[ga.call(b)]||"object"
},isPlainObject:function(b){
if(!b||"object"!==j.type(b)||b.nodeType||j.isWindow(b))return!1;
try{
if(b.constructor&&!ha.call(b,"constructor")&&!ha.call(b.constructor.prototype,"isPrototypeOf"))return!1
}catch(A){
return!1
}for(var f in b);
return f===c||ha.call(b,f)
},isEmptyObject:function(b){
for(var c in b)return!1;
return!0
},error:function(b){
throw Error(b);

},parseHTML:function(b,c,f){
var n;
return!b||"string"!=typeof b?null:
("boolean"==typeof c&&(f=c,c=0),c=c||J,(n=La.exec(b))?[c.createElement(n[1])]:(n=j.buildFragment([b],c,f?null:[]),j.merge([],(n.cacheable?j.clone(n.fragment):n.fragment).childNodes)))
},parseJSON:function(M){
if(!M||"string"!=typeof M)return null;
M=j.trim(M);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(M);
if(zb.test(M.replace(bb,"@").replace(cb,"]").replace(Ab,"")))return(new Function("return "+M))();
j.error("Invalid JSON: "+M)
},parseXML:function(M){
var A,f;
if(!M||"string"!=typeof M)return null;
try{
b.DOMParser?
(f=new DOMParser,A=f.parseFromString(M,"text/xml")):(A=new ActiveXObject("Microsoft.XMLDOM"),A.async="false",A.loadXML(M))
}catch(n){
A=c
}return(!A||!A.documentElement||A.getElementsByTagName("parsererror").length)&&j.error("Invalid XML: "+M),A
},noop:function(){

},globalEval:function(M){
M&&ta.test(M)&&(b.execScript||function(M){
b.eval.call(b,M)
})(M)
},camelCase:function(b){
return b.replace(db,"ms-").replace(Bb,eb)
},nodeName:function(b,c){
return b.nodeName&&b.nodeName.toLowerCase()===c.toLowerCase()
},
each:function(b,A,f){
var n,d=0,m=b.length,p=m===c||j.isFunction(b);
if(f)if(p)for(n in b){
if(!1===A.apply(b[n],f))break
}else for(;
d<m&&!1!==A.apply(b[d++],f);
);
else if(p)for(n in b){
if(!1===A.call(b[n],n,b[n]))break
}else for(;
d<m&&!1!==A.call(b[d],d,b[d++]);
);
return b
},trim:aa&&!aa.call("\ufeff\u00a0")?function(b){
return null==b?"":aa.call(b)
}:function(b){
return null==b?"":(b+"").replace(yb,"")
},makeArray:function(b,c){
var f,d=c||[];
return null!=b&&(f=j.type(b),null==b.length||"string"===f||"function"===
f||"regexp"===f||j.isWindow(b)?n.call(d,b):j.merge(d,b)),d
},inArray:function(b,c,f){
var j;
if(c){
if(R)return R.call(c,b,f);
j=c.length;
for(f=f?0>f?Math.max(0,j+f):f:0;
f<j;
f++)if(f in c&&c[f]===b)return f
}return-1
},merge:function(b,A){
var f=A.length,j=b.length,n=0;
if("number"==typeof f)for(;
n<f;
n++)b[j++]=A[n];
else for(;
A[n]!==c;
)b[j++]=A[n++];
return b.length=j,b
},grep:function(b,c,f){
var j,n=[],d=0,m=b.length;
for(f=!!f;
d<m;
d++)j=!!c(b[d],d),f!==j&&n.push(b[d]);
return n
},map:function(b,A,f){
var n,d,
m=[],p=0,e=b.length;
if(b instanceof j||e!==c&&"number"==typeof e&&(0<e&&b[0]&&b[e-1]||0===e||j.isArray(b)))for(;
p<e;
p++)n=A(b[p],p,f),null!=n&&(m[m.length]=n);
else for(d in b)n=A(b[d],d,f),null!=n&&(m[m.length]=n);
return m.concat.apply([],m)
},guid:1,proxy:function(b,A){
var f,n,d;
return"string"==typeof A&&(f=b[A],A=b,b=f),j.isFunction(b)?(n=D.call(arguments,2),d=function(){
return b.apply(A,n.concat(D.call(arguments)))
},d.guid=b.guid=b.guid||j.guid++,d):c
},access:function(b,A,f,n,d,m,p){
var e,D=null==
f,g=0,r=b.length;
if(f&&"object"==typeof f){
for(g in f)j.access(b,A,g,f[g],1,m,n);
d=1
}else if(n!==c){
e=p===c&&j.isFunction(n);
D&&(e?(e=A,A=function(b,M,c){
return e.call(j(b),c)
}):(A.call(b,n),A=null));
if(A)for(;
g<r;
g++)A(b[g],f,e?n.call(b[g],g,A(b[g],f)):n,p);
d=1
}return d?b:D?A.call(b):r?A(b[0],f):m
},now:function(){
return(new Date).getTime()
}
});
j.ready.promise=function(M){
if(!L)if(L=j.Deferred(),"complete"===J.readyState)setTimeout(j.ready,1);
else if(J.addEventListener)J.addEventListener("DOMContentLoaded",
Ca,!1),b.addEventListener("load",j.ready,!1);
else{
J.attachEvent("onreadystatechange",Ca);
b.attachEvent("onload",j.ready);
var c=!1;
try{
c=null==b.frameElement&&J.documentElement
}catch(f){

}c&&c.doScroll&&function Lc(){
if(!j.isReady){
try{
c.doScroll("left")
}catch(b){
return setTimeout(Lc,50)
}j.ready()
}
}()
}return L.promise(M)
};
j.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,c){
Ma["[object "+c+"]"]=c.toLowerCase()
});
x=j(J);
var Na={

};
j.Callbacks=function(b){
var A;
if("string"==
typeof b){
if(!(A=Na[b])){
A=b;
var f=Na[A]={

};
A=(j.each(A.split(pa),function(b,M){
f[M]=!0
}),f)
}
}else A=j.extend({

},b);
b=A;
var n,d,m,p,e,D,g=[],r=!b.once&&[],x=function(c){
n=b.memory&&c;
d=!0;
D=p||0;
p=0;
e=g.length;
for(m=!0;
g&&D<e;
D++)if(!1===g[D].apply(c[0],c[1])&&b.stopOnFalse){
n=!1;
break
}m=!1;
g&&(r?r.length&&x(r.shift()):n?g=[]:R.disable())
},R={
add:function(){
if(g){
var c=g.length;
(function Pc(c){
j.each(c,function(c,A){
var f=j.type(A);
"function"===f&&(!b.unique||!R.has(A))?g.push(A):A&&A.length&&"string"!==
f&&Pc(A)
})
})(arguments);
m?e=g.length:n&&(p=c,x(n))
}return this
},remove:function(){
return g&&j.each(arguments,function(b,M){
for(var c;
-1<(c=j.inArray(M,g,c));
)g.splice(c,1),m&&(c<=e&&e--,c<=D&&D--)
}),this
},has:function(b){
return-1<j.inArray(b,g)
},empty:function(){
return g=[],this
},disable:function(){
return g=r=n=c,this
},disabled:function(){
return!g
},lock:function(){
return r=c,n||R.disable(),this
},locked:function(){
return!r
},fireWith:function(b,M){
return M=M||[],M=[b,M.slice?M.slice():M],g&&(!d||r)&&
(m?r.push(M):x(M)),this
},fire:function(){
return R.fireWith(this,arguments),this
},fired:function(){
return!!d
}
};
return R
};
j.extend({
Deferred:function(b){
var c=[["resolve","done",j.Callbacks("once memory"),"resolved"],["reject","fail",j.Callbacks("once memory"),"rejected"],["notify","progress",j.Callbacks("memory")]],f="pending",n={
state:function(){
return f
},always:function(){
return d.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return j.Deferred(function(M){
j.each(c,function(c,
A){
var f=A[0],n=b[c];
d[A[1]](j.isFunction(n)?function(){
var b=n.apply(this,arguments);
b&&j.isFunction(b.promise)?b.promise().done(M.resolve).fail(M.reject).progress(M.notify):M[f+"With"](this===d?M:this,[b])
}:M[f])
});
b=null
}).promise()
},promise:function(b){
return null!=b?j.extend(b,n):n
}
},d={

};
return n.pipe=n.then,j.each(c,function(b,M){
var j=M[2],m=M[3];
n[M[1]]=j.add;
m&&j.add(function(){
f=m
},c[b^1][2].disable,c[2][2].lock);
d[M[0]]=j.fire;
d[M[0]+"With"]=j.fireWith
}),n.promise(d),b&&b.call(d,d),d
},
when:function(b){
var c=0,f=D.call(arguments),n=f.length,d=1!==n||b&&j.isFunction(b.promise)?n:0,m=1===d?b:j.Deferred(),p=function(b,M,c){
return function(A){
M[b]=this;
c[b]=1<arguments.length?D.call(arguments):A;
c===e?m.notifyWith(M,c):--d||m.resolveWith(M,c)
}
},e,g,r;
if(1<n){
e=Array(n);
g=Array(n);
for(r=Array(n);
c<n;
c++)f[c]&&j.isFunction(f[c].promise)?f[c].promise().done(p(c,r,f)).fail(m.reject).progress(p(c,g,e)):--d
}return d||m.resolveWith(r,f),m.promise()
}
});
var Cb=j,Oa,ca,Da,qa,wa,Ea,fa,ra,Fa,Pa,
ua,fb,Y=J.createElement("div");
Y.setAttribute("className","t");
Y.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";
Da=Y.getElementsByTagName("*");
qa=Y.getElementsByTagName("a")[0];
qa.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Da||!Da.length)Oa={

};
else{
wa=J.createElement("select");
Ea=wa.appendChild(J.createElement("option"));
fa=Y.getElementsByTagName("input")[0];
ca={
leadingWhitespace:3===Y.firstChild.nodeType,tbody:!Y.getElementsByTagName("tbody").length,htmlSerialize:!!Y.getElementsByTagName("link").length,
style:/top/.test(qa.getAttribute("style")),hrefNormalized:"/a"===qa.getAttribute("href"),opacity:/^0.5/.test(qa.style.opacity),cssFloat:!!qa.style.cssFloat,checkOn:"on"===fa.value,optSelected:Ea.selected,getSetAttribute:"t"!==Y.className,enctype:!!J.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==J.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===J.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,
shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
fa.checked=!0;
ca.noCloneChecked=fa.cloneNode(!0).checked;
wa.disabled=!0;
ca.optDisabled=!Ea.disabled;
try{
delete Y.test
}catch(Qb){
ca.deleteExpando=!1
}!Y.addEventListener&&Y.attachEvent&&Y.fireEvent&&(Y.attachEvent("onclick",fb=function(){
ca.noCloneEvent=!1
}),Y.cloneNode(!0).fireEvent("onclick"),Y.detachEvent("onclick",fb));
fa=J.createElement("input");
fa.value="t";
fa.setAttribute("type","radio");
ca.radioValue="t"===fa.value;

fa.setAttribute("checked","checked");
fa.setAttribute("name","t");
Y.appendChild(fa);
ra=J.createDocumentFragment();
ra.appendChild(Y.lastChild);
ca.checkClone=ra.cloneNode(!0).cloneNode(!0).lastChild.checked;
ca.appendChecked=fa.checked;
ra.removeChild(fa);
ra.appendChild(Y);
if(Y.attachEvent)for(Pa in{
submit:!0,change:!0,focusin:!0
})Fa="on"+Pa,(ua=Fa in Y)||(Y.setAttribute(Fa,"return;
"),ua="function"==typeof Y[Fa]),ca[Pa+"Bubbles"]=ua;
Oa=(j(function(){
var M,c,f,j,n=J.getElementsByTagName("body")[0];
n&&(M=
J.createElement("div"),M.style.cssText="visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",n.insertBefore(M,n.firstChild),c=J.createElement("div"),M.appendChild(c),c.innerHTML="<table><tr><td></td><td>t</td></tr></table>",f=c.getElementsByTagName("td"),f[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",ua=0===f[0].offsetHeight,f[0].style.display="",f[1].style.display="none",ca.reliableHiddenOffsets=ua&&0===f[0].offsetHeight,c.innerHTML="",c.style.cssText=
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
",ca.boxSizing=4===c.offsetWidth,ca.doesNotIncludeMarginInBodyOffset=1!==n.offsetTop,b.getComputedStyle&&(ca.pixelPosition="1%"!==(b.getComputedStyle(c,null)||{

}).top,ca.boxSizingReliable="4px"===(b.getComputedStyle(c,null)||{
width:"4px"
}).width,j=J.createElement("div"),j.style.cssText=c.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",
j.style.marginRight=j.style.width="0",c.style.width="1px",c.appendChild(j),ca.reliableMarginRight=!parseFloat((b.getComputedStyle(j,null)||{

}).marginRight)),"undefined"!=typeof c.style.zoom&&(c.innerHTML="",c.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",ca.inlineBlockNeedsLayout=3===c.offsetWidth,c.style.display="block",c.style.overflow="visible",c.innerHTML="<div></div>",c.firstChild.style.width="5px",ca.shrinkWrapBlocks=3!==
c.offsetWidth,M.style.zoom=1),n.removeChild(M))
}),ra.removeChild(Y),Da=qa=wa=Ea=fa=ra=Y=null,ca)
}Cb.support=Oa;
var ub=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,tb=/([A-Z])/g;
j.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(j.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(b){
return b=b.nodeType?j.cache[b[j.expando]]:b[j.expando],!!b&&!e(b)
},data:function(b,f,n,d){
if(j.acceptData(b)){
var m,p,e=j.expando,D="string"==
typeof f,g=b.nodeType,r=g?j.cache:b,x=g?b[e]:b[e]&&e;
if(x&&r[x]&&(d||r[x].data)||!(D&&n===c)){
x||(g?b[e]=x=j.deletedIds.pop()||j.guid++:x=e);
r[x]||(r[x]={

},g||(r[x].toJSON=j.noop));
if("object"==typeof f||"function"==typeof f)d?r[x]=j.extend(r[x],f):r[x].data=j.extend(r[x].data,f);
return m=r[x],d||(m.data||(m.data={

}),m=m.data),n!==c&&(m[j.camelCase(f)]=n),D?(p=m[f],null==p&&(p=m[j.camelCase(f)])):p=m,p
}
}
},removeData:function(b,c,f){
if(j.acceptData(b)){
var n,d,m,p=b.nodeType,D=p?j.cache:b,g=p?b[j.expando]:
j.expando;
if(D[g]){
if(c&&(n=f?D[g]:D[g].data)){
j.isArray(c)||(c in n?c=[c]:(c=j.camelCase(c),c in n?c=[c]:c=c.split(" ")));
d=0;
for(m=c.length;
d<m;
d++)delete n[c[d]];
if(!(f?e:j.isEmptyObject)(n))return
}if(f||!(delete D[g].data,!e(D[g])))p?j.cleanData([b],!0):j.support.deleteExpando||D!=D.window?delete D[g]:D[g]=null
}
}
},_data:function(b,c,f){
return j.data(b,c,f,!0)
},acceptData:function(b){
var c=b.nodeName&&j.noData[b.nodeName.toLowerCase()];
return!c||!0!==c&&b.getAttribute("classid")===c
}
});
j.fn.extend({
data:function(b,
f){
var n,m,p,e,D,g=this[0],r=0,x=null;
if(b===c){
if(this.length&&(x=j.data(g),1===g.nodeType&&!j._data(g,"parsedAttrs"))){
p=g.attributes;
for(D=p.length;
r<D;
r++)e=p[r].name,e.indexOf("data-")||(e=j.camelCase(e.substring(5)),d(g,e,x[e]));
j._data(g,"parsedAttrs",!0)
}return x
}return"object"==typeof b?this.each(function(){
j.data(this,b)
}):(n=b.split(".",2),n[1]=n[1]?"."+n[1]:"",m=n[1]+"!",j.access(this,function(f){
if(f===c)return x=this.triggerHandler("getData"+m,[n[0]]),x===c&&g&&(x=j.data(g,b),x=d(g,
b,x)),x===c&&n[1]?this.data(n[0]):x;
n[1]=f;
this.each(function(){
var c=j(this);
c.triggerHandler("setData"+m,n);
j.data(this,b,f);
c.triggerHandler("changeData"+m,n)
})
},null,f,1<arguments.length,null,!1))
},removeData:function(b){
return this.each(function(){
j.removeData(this,b)
})
}
});
j.extend({
queue:function(b,c,f){
var n;
if(b)return c=(c||"fx")+"queue",n=j._data(b,c),f&&(!n||j.isArray(f)?n=j._data(b,c,j.makeArray(f)):n.push(f)),n||[]
},dequeue:function(b,c){
c=c||"fx";
var f=j.queue(b,c),n=f.length,d=f.shift(),
m=j._queueHooks(b,c),p=function(){
j.dequeue(b,c)
};
"inprogress"===d&&(d=f.shift(),n--);
d&&("fx"===c&&f.unshift("inprogress"),delete m.stop,d.call(b,p,m));
!n&&m&&m.empty.fire()
},_queueHooks:function(b,c){
var f=c+"queueHooks";
return j._data(b,f)||j._data(b,f,{
empty:j.Callbacks("once memory").add(function(){
j.removeData(b,c+"queue",!0);
j.removeData(b,f,!0)
})
})
}
});
j.fn.extend({
queue:function(b,f){
var n=2;
return"string"!=typeof b&&(f=b,b="fx",n--),arguments.length<n?j.queue(this[0],b):f===c?this:this.each(function(){
var c=
j.queue(this,b,f);
j._queueHooks(this,b);
"fx"===b&&"inprogress"!==c[0]&&j.dequeue(this,b)
})
},dequeue:function(b){
return this.each(function(){
j.dequeue(this,b)
})
},delay:function(b,c){
return b=j.fx?j.fx.speeds[b]||b:b,c=c||"fx",this.queue(c,function(c,f){
var j=setTimeout(c,b);
f.stop=function(){
clearTimeout(j)
}
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,f){
var n,d=1,m=j.Deferred(),p=this,e=this.length,D=function(){
--d||m.resolveWith(p,[p])
};
"string"!=typeof b&&(f=b,b=
c);
for(b=b||"fx";
e--;
)(n=j._data(p[e],b+"queueHooks"))&&n.empty&&(d++,n.empty.add(D));
return D(),m.promise(f)
}
});
var la,gb,Qa,Ra=/[\t\r\n]/g,hb=/\r/g,ib=/^(?:button|input)$/i,jb=/^(?:button|input|object|select|textarea)$/i,kb=/^a(?:rea|)$/i,lb=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Sa=j.support.getSetAttribute;
j.fn.extend({
attr:function(b,c){
return j.access(this,j.attr,b,c,1<arguments.length)
},removeAttr:function(b){
return this.each(function(){
j.removeAttr(this,
b)
})
},prop:function(b,c){
return j.access(this,j.prop,b,c,1<arguments.length)
},removeProp:function(b){
return b=j.propFix[b]||b,this.each(function(){
try{
this[b]=c,delete this[b]
}catch(f){

}
})
},addClass:function(b){
var c,f,n,d,m,p,e;
if(j.isFunction(b))return this.each(function(c){
j(this).addClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b){
c=b.split(pa);
f=0;
for(n=this.length;
f<n;
f++)if(d=this[f],1===d.nodeType)if(!d.className&&1===c.length)d.className=b;
else{
m=" "+d.className+" ";
p=0;
for(e=
c.length;
p<e;
p++)0>m.indexOf(" "+c[p]+" ")&&(m+=c[p]+" ");
d.className=j.trim(m)
}
}return this
},removeClass:function(b){
var f,n,d,m,p,e,D;
if(j.isFunction(b))return this.each(function(c){
j(this).removeClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b||b===c){
f=(b||"").split(pa);
e=0;
for(D=this.length;
e<D;
e++)if(d=this[e],1===d.nodeType&&d.className){
n=(" "+d.className+" ").replace(Ra," ");
m=0;
for(p=f.length;
m<p;
m++)for(;
0<=n.indexOf(" "+f[m]+" ");
)n=n.replace(" "+f[m]+" "," ");
d.className=
b?j.trim(n):""
}
}return this
},toggleClass:function(b,c){
var f=typeof b,n="boolean"==typeof c;
return j.isFunction(b)?this.each(function(f){
j(this).toggleClass(b.call(this,f,this.className,c),c)
}):this.each(function(){
if("string"===f)for(var d,m=0,p=j(this),e=c,D=b.split(pa);
d=D[m++];
)e=n?e:!p.hasClass(d),p[e?"addClass":"removeClass"](d);
else if("undefined"===f||"boolean"===f)this.className&&j._data(this,"__className__",this.className),this.className=this.className||!1===b?"":j._data(this,"__className__")||
""
})
},hasClass:function(b){
b=" "+b+" ";
for(var c=0,f=this.length;
c<f;
c++)if(1===this[c].nodeType&&0<=(" "+this[c].className+" ").replace(Ra," ").indexOf(b))return!0;
return!1
},val:function(b){
var f,n,d,m=this[0];
if(arguments.length)return d=j.isFunction(b),this.each(function(n){
var m,p=j(this);
if(1===this.nodeType&&(d?m=b.call(this,n,p.val()):m=b,null==m?m="":"number"==typeof m?m+="":j.isArray(m)&&(m=j.map(m,function(b){
return null==b?"":b+""
})),f=j.valHooks[this.type]||j.valHooks[this.nodeName.toLowerCase()],
!f||!("set"in f)||f.set(this,m,"value")===c))this.value=m
});
if(m)return f=j.valHooks[m.type]||j.valHooks[m.nodeName.toLowerCase()],f&&"get"in f&&(n=f.get(m,"value"))!==c?n:(n=m.value,"string"==typeof n?n.replace(hb,""):null==n?"":n)
}
});
j.extend({
valHooks:{
option:{
get:function(b){
var c=b.attributes.value;
return!c||c.specified?b.value:b.text
}
},select:{
get:function(b){
var c,f,n=b.selectedIndex,d=[],m=b.options,p="select-one"===b.type;
if(0>n)return null;
b=p?n:0;
for(f=p?n+1:m.length;
b<f;
b++)if(c=m[b],
c.selected&&(j.support.optDisabled?!c.disabled:null===c.getAttribute("disabled"))&&(!c.parentNode.disabled||!j.nodeName(c.parentNode,"optgroup"))){
c=j(c).val();
if(p)return c;
d.push(c)
}return p&&!d.length&&m.length?j(m[n]).val():d
},set:function(b,c){
var f=j.makeArray(c);
return j(b).find("option").each(function(){
this.selected=0<=j.inArray(j(this).val(),f)
}),f.length||(b.selectedIndex=-1),f
}
}
},attrFn:{

},attr:function(b,f,n,d){
var m,p,e=b.nodeType;
if(b&&!(3===e||8===e||2===e)){
if(d&&j.isFunction(j.fn[f]))return j(b)[f](n);

if("undefined"==typeof b.getAttribute)return j.prop(b,f,n);
(d=1!==e||!j.isXMLDoc(b))&&(f=f.toLowerCase(),p=j.attrHooks[f]||(lb.test(f)?gb:la));
if(n!==c){
if(null===n){
j.removeAttr(b,f);
return
}return p&&"set"in p&&d&&(m=p.set(b,n,f))!==c?m:(b.setAttribute(f,n+""),n)
}return p&&"get"in p&&d&&null!==(m=p.get(b,f))?m:(m=b.getAttribute(f),null===m?c:m)
}
},removeAttr:function(b,c){
var f,n,d,m,p=0;
if(c&&1===b.nodeType)for(n=c.split(pa);
p<n.length;
p++)(d=n[p])&&(f=j.propFix[d]||d,m=lb.test(d),m||j.attr(b,d,
""),b.removeAttribute(Sa?d:f),m&&f in b&&(b[f]=!1))
},attrHooks:{
type:{
set:function(b,c){
if(ib.test(b.nodeName)&&b.parentNode)j.error("type property can't be changed");
else if(!j.support.radioValue&&"radio"===c&&j.nodeName(b,"input")){
var f=b.value;
return b.setAttribute("type",c),f&&(b.value=f),c
}
}
},value:{
get:function(b,c){
return la&&j.nodeName(b,"button")?la.get(b,c):c in b?b.value:null
},set:function(b,c,f){
if(la&&j.nodeName(b,"button"))return la.set(b,c,f);
b.value=c
}
}
},propFix:{
tabindex:"tabIndex",
readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",usemap:"useMap",frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(b,f,n){
var d,m,p,e=b.nodeType;
if(b&&!(3===e||8===e||2===e))return p=1!==e||!j.isXMLDoc(b),p&&(f=j.propFix[f]||f,m=j.propHooks[f]),n!==c?m&&"set"in m&&(d=m.set(b,n,f))!==c?d:b[f]=n:m&&"get"in m&&null!==(d=m.get(b,f))?d:b[f]
},propHooks:{
tabIndex:{
get:function(b){
var f=
b.getAttributeNode("tabindex");
return f&&f.specified?parseInt(f.value,10):jb.test(b.nodeName)||kb.test(b.nodeName)&&b.href?0:c
}
}
}
});
gb={
get:function(b,f){
var n,d=j.prop(b,f);
return!0===d||"boolean"!=typeof d&&(n=b.getAttributeNode(f))&&!1!==n.nodeValue?f.toLowerCase():c
},set:function(b,c,f){
var n;
return!1===c?j.removeAttr(b,f):(n=j.propFix[f]||f,n in b&&(b[n]=!0),b.setAttribute(f,f.toLowerCase())),f
}
};
Sa||(Qa={
name:!0,id:!0,coords:!0
},la=j.valHooks.button={
get:function(b,f){
var n;
return n=b.getAttributeNode(f),
n&&(Qa[f]?""!==n.value:n.specified)?n.value:c
},set:function(b,c,f){
var n=b.getAttributeNode(f);
return n||(n=J.createAttribute(f),b.setAttributeNode(n)),n.value=c+""
}
},j.each(["width","height"],function(b,c){
j.attrHooks[c]=j.extend(j.attrHooks[c],{
set:function(b,f){
if(""===f)return b.setAttribute(c,"auto"),f
}
})
}),j.attrHooks.contenteditable={
get:la.get,set:function(b,c,f){
""===c&&(c="false");
la.set(b,c,f)
}
});
j.support.hrefNormalized||j.each(["href","src","width","height"],function(b,f){
j.attrHooks[f]=
j.extend(j.attrHooks[f],{
get:function(b){
b=b.getAttribute(f,2);
return null===b?c:b
}
})
});
j.support.style||(j.attrHooks.style={
get:function(b){
return b.style.cssText.toLowerCase()||c
},set:function(b,c){
return b.style.cssText=c+""
}
});
j.support.optSelected||(j.propHooks.selected=j.extend(j.propHooks.selected,{
get:function(b){
b=b.parentNode;
return b&&(b.selectedIndex,b.parentNode&&b.parentNode.selectedIndex),null
}
}));
j.support.enctype||(j.propFix.enctype="encoding");
j.support.checkOn||j.each(["radio",
"checkbox"],function(){
j.valHooks[this]={
get:function(b){
return null===b.getAttribute("value")?"on":b.value
}
}
});
j.each(["radio","checkbox"],function(){
j.valHooks[this]=j.extend(j.valHooks[this],{
set:function(b,c){
if(j.isArray(c))return b.checked=0<=j.inArray(j(b).val(),c)
}
})
});
var Ga=/^(?:textarea|input|select)$/i,mb=/^([^\.]*|)(?:\.(.+)|)$/,nb=/(?:^|\s)hover(\.\S+|)\b/,ob=/^key/,pb=/^(?:mouse|contextmenu)|click/,Ta=/^(?:focusinfocus|focusoutblur)$/,Ua=function(b){
return j.event.special.hover?b:b.replace(nb,
"mouseenter$1 mouseleave$1")
};
j.event={
add:function(b,f,n,d,m){
var p,e,D,g,r,x,R,u,q;
if(!(3===b.nodeType||8===b.nodeType||!f||!n||!(p=j._data(b)))){
n.handler&&(R=n,n=R.handler,m=R.selector);
n.guid||(n.guid=j.guid++);
(D=p.events)||(p.events=D={

});
(e=p.handle)||(p.handle=e=function(b){
return"undefined"!=typeof j&&(!b||j.event.triggered!==b.type)?j.event.dispatch.apply(e.elem,arguments):c
},e.elem=b);
f=j.trim(Ua(f)).split(" ");
for(p=0;
p<f.length;
p++){
g=mb.exec(f[p])||[];
r=g[1];
x=(g[2]||"").split(".").sort();

q=j.event.special[r]||{

};
r=(m?q.delegateType:q.bindType)||r;
q=j.event.special[r]||{

};
g=j.extend({
type:r,origType:g[1],data:d,handler:n,guid:n.guid,selector:m,needsContext:m&&j.expr.match.needsContext.test(m),namespace:x.join(".")
},R);
u=D[r];
if(!u&&(u=D[r]=[],u.delegateCount=0,!q.setup||!1===q.setup.call(b,d,x,e)))b.addEventListener?b.addEventListener(r,e,!1):b.attachEvent&&b.attachEvent("on"+r,e);
q.add&&(q.add.call(b,g),g.handler.guid||(g.handler.guid=n.guid));
m?u.splice(u.delegateCount++,0,g):u.push(g);

j.event.global[r]=!0
}b=null
}
},global:{

},remove:function(b,c,f,n,d){
var m,p,e,D,g,r,x,R,u,q,l=j.hasData(b)&&j._data(b);
if(l&&(x=l.events)){
c=j.trim(Ua(c||"")).split(" ");
for(m=0;
m<c.length;
m++)if(p=mb.exec(c[m])||[],e=D=p[1],p=p[2],e){
R=j.event.special[e]||{

};
e=(n?R.delegateType:R.bindType)||e;
u=x[e]||[];
g=u.length;
p=p?RegExp("(^|\\.)"+p.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(r=0;
r<u.length;
r++)q=u[r],(d||D===q.origType)&&(!f||f.guid===q.guid)&&(!p||p.test(q.namespace))&&(!n||
n===q.selector||"**"===n&&q.selector)&&(u.splice(r--,1),q.selector&&u.delegateCount--,R.remove&&R.remove.call(b,q));
0===u.length&&g!==u.length&&((!R.teardown||!1===R.teardown.call(b,p,l.handle))&&j.removeEvent(b,e,l.handle),delete x[e])
}else for(e in x)j.event.remove(b,e+c[m],f,n,!0);
j.isEmptyObject(x)&&(delete l.handle,j.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(f,n,d,m){
if(!d||3!==d.nodeType&&8!==d.nodeType){
var p,e,D,g,r,x,R,u=f.type||f;
g=[];

if(!Ta.test(u+j.event.triggered)&&(0<=u.indexOf("!")&&(u=u.slice(0,-1),p=!0),0<=u.indexOf(".")&&(g=u.split("."),u=g.shift(),g.sort()),d&&!j.event.customEvent[u]||j.event.global[u]))if(f="object"==typeof f?f[j.expando]?f:new j.Event(u,f):new j.Event(u),f.type=u,f.isTrigger=!0,f.exclusive=p,f.namespace=g.join("."),f.namespace_re=f.namespace?RegExp("(^|\\.)"+g.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,g=0>u.indexOf(":")?"on"+u:"",d){
if(f.result=c,f.target||(f.target=d),n=null!=n?j.makeArray(n):[],n.unshift(f),
r=j.event.special[u]||{

},!(r.trigger&&!1===r.trigger.apply(d,n))){
R=[[d,r.bindType||u]];
if(!m&&!r.noBubble&&!j.isWindow(d)){
e=r.delegateType||u;
p=Ta.test(e+u)?d:d.parentNode;
for(D=d;
p;
p=p.parentNode)R.push([p,e]),D=p;
D===(d.ownerDocument||J)&&R.push([D.defaultView||D.parentWindow||b,e])
}for(e=0;
e<R.length&&!f.isPropagationStopped();
e++)p=R[e][0],f.type=R[e][1],(x=(j._data(p,"events")||{

})[f.type]&&j._data(p,"handle"))&&x.apply(p,n),(x=g&&p[g])&&j.acceptData(p)&&x.apply&&!1===x.apply(p,n)&&f.preventDefault();

return f.type=u,!m&&!f.isDefaultPrevented()&&(!r._default||!1===r._default.apply(d.ownerDocument,n))&&("click"!==u||!j.nodeName(d,"a"))&&j.acceptData(d)&&g&&d[u]&&("focus"!==u&&"blur"!==u||0!==f.target.offsetWidth)&&!j.isWindow(d)&&(D=d[g],D&&(d[g]=null),j.event.triggered=u,d[u](),j.event.triggered=c,D&&(d[g]=D)),f.result
}
}else for(e in d=j.cache,d)d[e].events&&d[e].events[u]&&j.event.trigger(f,n,d[e].handle.elem,!0)
}
},dispatch:function(f){
f=j.event.fix(f||b.event);
var n,d,m,p,e,g,r=(j._data(this,
"events")||{

})[f.type]||[],x=r.delegateCount,u=D.call(arguments),R=!f.exclusive&&!f.namespace,q=j.event.special[f.type]||{

},l=[];
u[0]=f;
f.delegateTarget=this;
if(!(q.preDispatch&&!1===q.preDispatch.call(this,f))){
if(x&&(!f.button||"click"!==f.type))for(d=f.target;
d!=this;
d=d.parentNode||this)if(!0!==d.disabled||"click"!==f.type){
p={

};
e=[];
for(n=0;
n<x;
n++)m=r[n],g=m.selector,p[g]===c&&(p[g]=m.needsContext?0<=j(g,this).index(d):j.find(g,this,null,[d]).length),p[g]&&e.push(m);
e.length&&l.push({
elem:d,
matches:e
})
}r.length>x&&l.push({
elem:this,matches:r.slice(x)
});
for(n=0;
n<l.length&&!f.isPropagationStopped();
n++){
p=l[n];
f.currentTarget=p.elem;
for(d=0;
d<p.matches.length&&!f.isImmediatePropagationStopped();
d++)if(m=p.matches[d],R||!f.namespace&&!m.namespace||f.namespace_re&&f.namespace_re.test(m.namespace))f.data=m.data,f.handleObj=m,m=((j.event.special[m.origType]||{

}).handle||m.handler).apply(p.elem,u),m!==c&&(f.result=m,!1===m&&(f.preventDefault(),f.stopPropagation()))
}return q.postDispatch&&
q.postDispatch.call(this,f),f.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,c){
return null==b.which&&(b.which=null!=c.charCode?c.charCode:c.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),
filter:function(b,f){
var n,j,d,m=f.button,p=f.fromElement;
return null==b.pageX&&null!=f.clientX&&(n=b.target.ownerDocument||J,j=n.documentElement,d=n.body,b.pageX=f.clientX+(j&&j.scrollLeft||d&&d.scrollLeft||0)-(j&&j.clientLeft||d&&d.clientLeft||0),b.pageY=f.clientY+(j&&j.scrollTop||d&&d.scrollTop||0)-(j&&j.clientTop||d&&d.clientTop||0)),!b.relatedTarget&&p&&(b.relatedTarget=p===b.target?f.toElement:p),!b.which&&m!==c&&(b.which=m&1?1:m&2?3:m&4?2:0),b
}
},fix:function(b){
if(b[j.expando])return b;
var c,
f,n=b,d=j.event.fixHooks[b.type]||{

},m=d.props?this.props.concat(d.props):this.props;
b=j.Event(n);
for(c=m.length;
c;
)f=m[--c],b[f]=n[f];
return b.target||(b.target=n.srcElement||J),3===b.target.nodeType&&(b.target=b.target.parentNode),b.metaKey=!!b.metaKey,d.filter?d.filter(b,n):b
},special:{
load:{
noBubble:!0
},focus:{
delegateType:"focusin"
},blur:{
delegateType:"focusout"
},beforeunload:{
setup:function(b,c,f){
j.isWindow(this)&&(this.onbeforeunload=f)
},teardown:function(b,c){
this.onbeforeunload===c&&(this.onbeforeunload=
null)
}
}
},simulate:function(b,c,f,n){
b=j.extend(new j.Event,f,{
type:b,isSimulated:!0,originalEvent:{

}
});
n?j.event.trigger(b,null,c):j.event.dispatch.call(c,b);
b.isDefaultPrevented()&&f.preventDefault()
}
};
j.event.handle=j.event.dispatch;
j.removeEvent=J.removeEventListener?function(b,c,f){
b.removeEventListener&&b.removeEventListener(c,f,!1)
}:function(b,c,f){
c="on"+c;
b.detachEvent&&("undefined"==typeof b[c]&&(b[c]=null),b.detachEvent(c,f))
};
j.Event=function(b,c){
if(this instanceof j.Event)b&&b.type?(this.originalEvent=
b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||!1===b.returnValue||b.getPreventDefault&&b.getPreventDefault()?l:g):this.type=b,c&&j.extend(this,c),this.timeStamp=b&&b.timeStamp||j.now(),this[j.expando]=!0;
else return new j.Event(b,c)
};
j.Event.prototype={
preventDefault:function(){
this.isDefaultPrevented=l;
var b=this.originalEvent;
b&&(b.preventDefault?b.preventDefault():b.returnValue=!1)
},stopPropagation:function(){
this.isPropagationStopped=l;
var b=this.originalEvent;
b&&(b.stopPropagation&&
b.stopPropagation(),b.cancelBubble=!0)
},stopImmediatePropagation:function(){
this.isImmediatePropagationStopped=l;
this.stopPropagation()
},isDefaultPrevented:g,isPropagationStopped:g,isImmediatePropagationStopped:g
};
j.each({
mouseenter:"mouseover",mouseleave:"mouseout"
},function(b,c){
j.event.special[b]={
delegateType:c,bindType:c,handle:function(b){
var f,n=b.relatedTarget,d=b.handleObj;
if(!n||n!==this&&!j.contains(this,n))b.type=d.origType,f=d.handler.apply(this,arguments),b.type=c;
return f
}
}
});
j.support.submitBubbles||
(j.event.special.submit={
setup:function(){
if(j.nodeName(this,"form"))return!1;
j.event.add(this,"click._submit keypress._submit",function(b){
b=b.target;
(b=j.nodeName(b,"input")||j.nodeName(b,"button")?b.form:c)&&!j._data(b,"_submit_attached")&&(j.event.add(b,"submit._submit",function(b){
b._submit_bubble=!0
}),j._data(b,"_submit_attached",!0))
})
},postDispatch:function(b){
b._submit_bubble&&(delete b._submit_bubble,this.parentNode&&!b.isTrigger&&j.event.simulate("submit",this.parentNode,b,!0))
},teardown:function(){
if(j.nodeName(this,
"form"))return!1;
j.event.remove(this,"._submit")
}
});
j.support.changeBubbles||(j.event.special.change={
setup:function(){
if(Ga.test(this.nodeName)){
if("checkbox"===this.type||"radio"===this.type)j.event.add(this,"propertychange._change",function(b){
"checked"===b.originalEvent.propertyName&&(this._just_changed=!0)
}),j.event.add(this,"click._change",function(b){
this._just_changed&&!b.isTrigger&&(this._just_changed=!1);
j.event.simulate("change",this,b,!0)
});
return!1
}j.event.add(this,"beforeactivate._change",
function(b){
b=b.target;
Ga.test(b.nodeName)&&!j._data(b,"_change_attached")&&(j.event.add(b,"change._change",function(b){
this.parentNode&&!b.isSimulated&&!b.isTrigger&&j.event.simulate("change",this.parentNode,b,!0)
}),j._data(b,"_change_attached",!0))
})
},handle:function(b){
var c=b.target;
if(this!==c||b.isSimulated||b.isTrigger||"radio"!==c.type&&"checkbox"!==c.type)return b.handleObj.handler.apply(this,arguments)
},teardown:function(){
return j.event.remove(this,"._change"),!Ga.test(this.nodeName)
}
});

j.support.focusinBubbles||j.each({
focus:"focusin",blur:"focusout"
},function(b,c){
var f=0,n=function(b){
j.event.simulate(c,b.target,j.event.fix(b),!0)
};
j.event.special[c]={
setup:function(){
0===f++&&J.addEventListener(b,n,!0)
},teardown:function(){
0===--f&&J.removeEventListener(b,n,!0)
}
}
});
j.fn.extend({
on:function(b,f,n,d,m){
var p,e;
if("object"==typeof b){
"string"!=typeof f&&(n=n||f,f=c);
for(e in b)this.on(e,f,n,b[e],m);
return this
}null==n&&null==d?(d=f,n=f=c):null==d&&("string"==typeof f?(d=n,n=c):
(d=n,n=f,f=c));
if(!1===d)d=g;
else if(!d)return this;
return 1===m&&(p=d,d=function(b){
return j().off(b),p.apply(this,arguments)
},d.guid=p.guid||(p.guid=j.guid++)),this.each(function(){
j.event.add(this,b,d,n,f)
})
},one:function(b,c,f,n){
return this.on(b,c,f,n,1)
},off:function(b,f,n){
var d,m;
if(b&&b.preventDefault&&b.handleObj)return d=b.handleObj,j(b.delegateTarget).off(d.namespace?d.origType+"."+d.namespace:d.origType,d.selector,d.handler),this;
if("object"==typeof b){
for(m in b)this.off(m,f,b[m]);
return this
}if(!1===
f||"function"==typeof f)n=f,f=c;
return!1===n&&(n=g),this.each(function(){
j.event.remove(this,b,n,f)
})
},bind:function(b,c,f){
return this.on(b,null,c,f)
},unbind:function(b,c){
return this.off(b,null,c)
},live:function(b,c,f){
return j(this.context).on(b,this.selector,c,f),this
},die:function(b,c){
return j(this.context).off(b,this.selector||"**",c),this
},delegate:function(b,c,f,n){
return this.on(c,b,f,n)
},undelegate:function(b,c,f){
return 1===arguments.length?this.off(b,"**"):this.off(c,b||"**",f)
},trigger:function(b,
c){
return this.each(function(){
j.event.trigger(b,c,this)
})
},triggerHandler:function(b,c){
if(this[0])return j.event.trigger(b,c,this[0],!0)
},toggle:function(b){
var c=arguments,f=b.guid||j.guid++,n=0,d=function(f){
var d=(j._data(this,"lastToggle"+b.guid)||0)%n;
return j._data(this,"lastToggle"+b.guid,d+1),f.preventDefault(),c[d].apply(this,arguments)||!1
};
for(d.guid=f;
n<c.length;
)c[n++].guid=f;
return this.click(d)
},hover:function(b,c){
return this.mouseenter(b).mouseleave(c||b)
}
});
j.each("blur focus focusin focusout load resize scroll unload click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup error contextmenu".split(" "),
function(b,c){
j.fn[c]=function(b,f){
return null==f&&(f=b,b=null),0<arguments.length?this.on(c,null,b,f):this.trigger(c)
};
ob.test(c)&&(j.event.fixHooks[c]=j.event.keyHooks);
pb.test(c)&&(j.event.fixHooks[c]=j.event.mouseHooks)
});
var qb=b,W=function(b,c,f,n){
f=f||[];
c=c||ma;
var j,d,m,p,e=c.nodeType;
if(!b||"string"!=typeof b)return f;
if(1!==e&&9!==e)return[];
m=Db(c);
if(!m&&!n&&(j=Qc.exec(b)))if(p=j[1])if(9===e){
d=c.getElementById(p);
if(!d||!d.parentNode)return f;
if(d.id===p)return f.push(d),f
}else{
if(c.ownerDocument&&
(d=c.ownerDocument.getElementById(p))&&lc(c,d)&&d.id===p)return f.push(d),f
}else{
if(j[2])return Va.apply(f,Wa.call(c.getElementsByTagName(b),0)),f;
if((p=j[3])&&mc&&c.getElementsByClassName)return Va.apply(f,Wa.call(c.getElementsByClassName(p),0)),f
}return Rb(b.replace(Eb,"$1"),c,f,n,m)
},va=function(b){
return function(c){
return"input"===c.nodeName.toLowerCase()&&c.type===b
}
},Xa=function(b){
return function(c){
var f=c.nodeName.toLowerCase();
return("input"===f||"button"===f)&&c.type===b
}
},oa=function(b){
return na(function(c){
return c=
+c,na(function(f,n){
for(var j,d=b([],f.length,c),m=d.length;
m--;
)f[j=d[m]]&&(f[j]=!(n[j]=f[j]))
})
})
},xa=function(b,c,f){
if(b===c)return f;
for(b=b.nextSibling;
b;
){
if(b===c)return-1;
b=b.nextSibling
}return 1
},ya=function(b,c){
var f,n,j,d,m,p,e;
if(m=nc[da][b])return c?0:m.slice(0);
m=b;
p=[];
for(e=ba.preFilter;
m;
){
if(!f||(n=Rc.exec(m)))n&&(m=m.slice(n[0].length)),p.push(j=[]);
f=!1;
if(n=Sc.exec(m))j.push(f=new oc(n.shift())),m=m.slice(f.length),f.type=n[0].replace(Eb," ");
for(d in ba.filter)(n=Fb[d].exec(m))&&
(!e[d]||(n=e[d](n,ma,!0)))&&(j.push(f=new oc(n.shift())),m=m.slice(f.length),f.type=d,f.matches=n);
if(!f)break
}return c?m.length:m?W.error(b):nc(b,p).slice(0)
},Tb=function(b,c,f){
var n=c.dir,j=f&&"parentNode"===c.dir,d=Tc++;
return c.first?function(c,f,d){
for(;
c=c[n];
)if(j||1===c.nodeType)return b(c,f,d)
}:function(c,f,m){
if(m)for(;
c=c[n];
){
if((j||1===c.nodeType)&&b(c,f,m))return c
}else for(var p,e=rb+" "+d+" ",A=e+Sb;
c=c[n];
)if(j||1===c.nodeType){
if((p=c[da])===A)return c.sizset;
if("string"==typeof p&&
0===p.indexOf(e)){
if(c.sizset)return c
}else{
c[da]=A;
if(b(c,f,m))return c.sizset=!0,c;
c.sizset=!1
}
}
}
},Ub=function(b){
return 1<b.length?function(c,f,n){
for(var j=b.length;
j--;
)if(!b[j](c,f,n))return!1;
return!0
}:b[0]
},Gb=function(b,c,f,n,j){
for(var d,m=[],p=0,e=b.length,D=null!=c;
p<e;
p++)if(d=b[p])if(!f||f(d,n,j))m.push(d),D&&c.push(p);
return m
},Vb=function(b,c,f,n,j,d){
return n&&!n[da]&&(n=Vb(n)),j&&!j[da]&&(j=Vb(j,d)),na(function(d,m,p,e){
if(!d||!j){
var D,g,r=[],x=[],u=m.length;
if(!(g=d)){
g=c||"*";

var R=p.nodeType?[p]:p,q=[];
D=0;
for(var l=R.length;
D<l;
D++)W(g,R[D],q,d);
g=q
}R=b&&(d||!c)?Gb(g,r,b,p,e):g;
q=f?j||(d?b:u||n)?[]:m:R;
f&&f(R,q,p,e);
if(n){
g=Gb(q,x);
n(g,[],p,e);
for(p=g.length;
p--;
)if(D=g[p])q[x[p]]=!(R[x[p]]=D)
}if(d)for(p=b&&q.length;
p--;
){
if(D=q[p])d[r[p]]=!(m[r[p]]=D)
}else q=Gb(q===m?q.splice(u,q.length):q),j?j(null,m,q,e):Va.apply(m,q)
}
})
},Wb=function(b){
var c,f,n,j=b.length,d=ba.relative[b[0].type];
f=d||ba.relative[" "];
for(var m=d?1:0,p=Tb(function(b){
return b===c
},f,!0),e=Tb(function(b){
return-1<
pc.call(c,b)
},f,!0),D=[function(b,f,n){
return!d&&(n||f!==Hb)||((c=f).nodeType?p(b,f,n):e(b,f,n))
}];
m<j;
m++)if(f=ba.relative[b[m].type])D=[Tb(Ub(D),f)];
else{
f=ba.filter[b[m].type].apply(null,b[m].matches);
if(f[da]){
for(n=++m;
n<j&&!ba.relative[b[n].type];
n++);
return Vb(1<m&&Ub(D),1<m&&b.slice(0,m-1).join("").replace(Eb,"$1"),f,m<n&&Wb(b.slice(m,n)),n<j&&Wb(b=b.slice(n)),n<j&&b.join(""))
}D.push(f)
}return Ub(D)
},Rb=function(b,c,f,n,j){
var d,m,p,e,D=ya(b);
if(!n&&1===D.length){
m=D[0]=D[0].slice(0);
if(2<
m.length&&"ID"===(p=m[0]).type&&9===c.nodeType&&!j&&ba.relative[m[1].type]){
c=ba.find.ID(p.matches[0].replace(Ha,""),c,j)[0];
if(!c)return f;
b=b.slice(m.shift().length)
}for(d=Fb.POS.test(b)?-1:m.length-1;
0<=d;
d--){
p=m[d];
if(ba.relative[e=p.type])break;
if(e=ba.find[e])if(n=e(p.matches[0].replace(Ha,""),Xb.test(m[0].type)&&c.parentNode||c,j)){
m.splice(d,1);
b=n.length&&m.join("");
if(!b)return Va.apply(f,Wa.call(n,0)),f;
break
}
}
}return Yb(b,D)(n,c,j,f,Xb.test(b)),f
},qc=function(){

},Sb,Zb,ba,Ib,Db,lc,Yb,
$b,sb,Hb,rc=!0,da=("sizcache"+Math.random()).replace(".",""),oc=String,ma=qb.document,ka=ma.documentElement,rb=0,Tc=0,Uc=[].pop,Va=[].push,Wa=[].slice,pc=[].indexOf||function(b){
for(var c=0,f=this.length;
c<f;
c++)if(this[c]===b)return c;
return-1
},na=function(b,c){
return b[da]=null==c||c,b
},ac=function(){
var b={

},c=[];
return na(function(f,n){
return c.push(f)>ba.cacheLength&&delete b[c.shift()],b[f]=n
},b)
},sc=ac(),nc=ac(),tc=ac(),uc="\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)[\\x20\\t\\r\\n\\f]*(?:([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|("+
"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w#")+")|)|)[\\x20\\t\\r\\n\\f]*\\]",bc=":((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)(?:\\((?:(['\"])((?:\\\\.|[^\\\\])*?)\\2|([^()[\\]]*|(?:(?:"+uc+")|[^:]|\\\\.)*|.*))\\)|)",Eb=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,Rc=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,Sc=/^[\x20\t\r\n\f]*([\x20\t\r\n\f>+~])[\x20\t\r\n\f]*/,Vc=RegExp(bc),Qc=/^(?:#([\w\-]+)|(\w+)|\.([\w\-]+))$/,Xb=/[\x20\t\r\n\f]*[+~]/,Wc=/h\d/i,Xc=/input|select|textarea|button/i,Ha=/\\(?!\\)/g,
Fb={
ID:/^#((?:\\.|[-\w]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[-\w]|[^\x00-\xa0])+)/,NAME:/^\[name=['"]?((?:\\.|[-\w]|[^\x00-\xa0])+)['"]?\]/,TAG:RegExp("^("+"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w*")+")"),ATTR:RegExp("^"+uc),PSEUDO:RegExp("^"+bc),POS:/:(even|odd|eq|gt|lt|nth|first|last)(?:\([\x20\t\r\n\f]*((?:-\d)?\d*)[\x20\t\r\n\f]*\)|)(?=[^-]|$)/i,CHILD:RegExp("^:(only|nth|first|last)-child(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)",
"i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)","i")
},za=function(b){
var c=ma.createElement("div");
try{
return b(c)
}catch(f){
return!1
}finally{

}
},Yc=za(function(b){
return b.appendChild(ma.createComment("")),!b.getElementsByTagName("*").length
}),Zc=za(function(b){
return b.innerHTML="<a href='#'></a>",b.firstChild&&"undefined"!==typeof b.firstChild.getAttribute&&"#"===b.firstChild.getAttribute("href")
}),
$c=za(function(b){
b.innerHTML="<select></select>";
b=typeof b.lastChild.getAttribute("multiple");
return"boolean"!==b&&"string"!==b
}),mc=za(function(b){
return b.innerHTML="<div class='hidden e'></div><div class='hidden'></div>",!b.getElementsByClassName||!b.getElementsByClassName("e").length?!1:(b.lastChild.className="e",2===b.getElementsByClassName("e").length)
}),ad=za(function(b){
b.id=da+0;
b.innerHTML="<a name='"+da+"'></a><div name='"+da+"'></div>";
ka.insertBefore(b,ka.firstChild);
var c=ma.getElementsByName&&
ma.getElementsByName(da).length===2+ma.getElementsByName(da+0).length;
return Zb=!ma.getElementById(da),ka.removeChild(b),c
});
try{
Wa.call(ka.childNodes,0)[0].nodeType
}catch(Jd){
Wa=function(b){
for(var c,f=[];
c=this[b];
b++)f.push(c);
return f
}
}W.matches=function(b,c){
return W(b,null,null,c)
};
W.matchesSelector=function(b,c){
return 0<W(c,null,null,[b]).length
};
Ib=W.getText=function(b){
var c,f="",n=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=
b.nextSibling)f+=Ib(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[n];
n++)f+=Ib(c);
return f
};
Db=W.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
lc=W.contains=ka.contains?function(b,c){
var f=9===b.nodeType?b.documentElement:b,n=c&&c.parentNode;
return b===n||!(!n||!(1===n.nodeType&&f.contains&&f.contains(n)))
}:ka.compareDocumentPosition?function(b,c){
return c&&!!(b.compareDocumentPosition(c)&16)
}:function(b,c){
for(;
c=c.parentNode;
)if(c===b)return!0;

return!1
};
W.attr=function(b,c){
var f,n=Db(b);
return n||(c=c.toLowerCase()),(f=ba.attrHandle[c])?f(b):n||$c?b.getAttribute(c):(f=b.getAttributeNode(c),f?"boolean"==typeof b[c]?b[c]?c:null:f.specified?f.value:null:null)
};
ba=W.selectors={
cacheLength:50,createPseudo:na,match:Fb,attrHandle:Zc?{

}:{
href:function(b){
return b.getAttribute("href",2)
},type:function(b){
return b.getAttribute("type")
}
},find:{
ID:Zb?function(b,c,f){
if("undefined"!==typeof c.getElementById&&!f)return(b=c.getElementById(b))&&b.parentNode?
[b]:[]
}:function(b,c,f){
if("undefined"!==typeof c.getElementById&&!f)return(c=c.getElementById(b))?c.id===b||"undefined"!==typeof c.getAttributeNode&&c.getAttributeNode("id").value===b?[c]:void 0:[]
},TAG:Yc?function(b,c){
if("undefined"!==typeof c.getElementsByTagName)return c.getElementsByTagName(b)
}:function(b,c){
var f=c.getElementsByTagName(b);
if("*"===b){
for(var n,j=[],d=0;
n=f[d];
d++)1===n.nodeType&&j.push(n);
return j
}return f
},NAME:ad&&function(b,c){
if("undefined"!==typeof c.getElementsByName)return c.getElementsByName(name)
},
CLASS:mc&&function(b,c,f){
if("undefined"!==typeof c.getElementsByClassName&&!f)return c.getElementsByClassName(b)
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
return b[1]=b[1].replace(Ha,""),b[3]=(b[4]||b[5]||"").replace(Ha,""),"~="===b[2]&&(b[3]=" "+b[3]+" "),b.slice(0,4)
},CHILD:function(b){
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||W.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&W.error(b[0]),b
},PSEUDO:function(b){
var c,f;
if(Fb.CHILD.test(b[0]))return null;
if(b[3])b[2]=b[3];
else if(c=b[4])Vc.test(c)&&(f=ya(c,!0))&&(f=c.indexOf(")",c.length-f)-c.length)&&(c=c.slice(0,f),b[0]=b[0].slice(0,f)),b[2]=c;
return b.slice(0,3)
}
},filter:{
ID:Zb?function(b){
return b=b.replace(Ha,""),function(c){
return c.getAttribute("id")===b
}
}:function(b){
return b=b.replace(Ha,""),function(c){
return(c="undefined"!==typeof c.getAttributeNode&&
c.getAttributeNode("id"))&&c.value===b
}
},TAG:function(b){
return"*"===b?function(){
return!0
}:(b=b.replace(Ha,"").toLowerCase(),function(c){
return c.nodeName&&c.nodeName.toLowerCase()===b
})
},CLASS:function(b){
var c=sc[da][b];
return c||(c=sc(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
return c.test(b.className||"undefined"!==typeof b.getAttribute&&b.getAttribute("class")||"")
}
},ATTR:function(b,c,f){
return function(n){
n=W.attr(n,b);
return null==n?"!="===c:c?(n+="","="===
c?n===f:"!="===c?n!==f:"^="===c?f&&0===n.indexOf(f):"*="===c?f&&-1<n.indexOf(f):"$="===c?f&&n.substr(n.length-f.length)===f:"~="===c?-1<(" "+n+" ").indexOf(f):"|="===c?n===f||n.substr(0,f.length+1)===f+"-":!1):!0
}
},CHILD:function(b,c,f,n){
return"nth"===b?function(b){
var c,j;
c=b.parentNode;
if(1===f&&0===n)return!0;
if(c){
j=0;
for(c=c.firstChild;
c&&!(1===c.nodeType&&(j++,b===c));
c=c.nextSibling);

}return j-=n,j===f||0===j%f&&0<=j/f
}:function(c){
var f=c;
switch(b){
case "only":case "first":for(;
f=f.previousSibling;
)if(1===
f.nodeType)return!1;
if("first"===b)return!0;
f=c;
case "last":for(;
f=f.nextSibling;
)if(1===f.nodeType)return!1;
return!0
}
}
},PSEUDO:function(b,c){
var f,n=ba.pseudos[b]||ba.setFilters[b.toLowerCase()]||W.error("unsupported pseudo: "+b);
return n[da]?n(c):1<n.length?(f=[b,b,"",c],ba.setFilters.hasOwnProperty(b.toLowerCase())?na(function(b,f){
for(var j,d=n(b,c),m=d.length;
m--;
)j=pc.call(b,d[m]),b[j]=!(f[j]=d[m])
}):function(b){
return n(b,0,f)
}):n
}
},pseudos:{
not:na(function(b){
var c=[],f=[],n=Yb(b.replace(Eb,
"$1"));
return n[da]?na(function(b,c,f,j){
j=n(b,null,j,[]);
for(var d=b.length;
d--;
)if(f=j[d])b[d]=!(c[d]=f)
}):function(b,j,d){
return c[0]=b,n(c,null,d,f),!f.pop()
}
}),has:na(function(b){
return function(c){
return 0<W(b,c).length
}
}),contains:na(function(b){
return function(c){
return-1<(c.textContent||c.innerText||Ib(c)).indexOf(b)
}
}),enabled:function(b){
return!1===b.disabled
},disabled:function(b){
return!0===b.disabled
},checked:function(b){
var c=b.nodeName.toLowerCase();
return"input"===c&&!!b.checked||
"option"===c&&!!b.selected
},selected:function(b){
return b.parentNode&&b.parentNode.selectedIndex,!0===b.selected
},parent:function(b){
return!ba.pseudos.empty(b)
},empty:function(b){
var c;
for(b=b.firstChild;
b;
){
if("@"<b.nodeName||3===(c=b.nodeType)||4===c)return!1;
b=b.nextSibling
}return!0
},header:function(b){
return Wc.test(b.nodeName)
},text:function(b){
var c,f;
return"input"===b.nodeName.toLowerCase()&&"text"===(c=b.type)&&(null==(f=b.getAttribute("type"))||f.toLowerCase()===c)
},radio:va("radio"),checkbox:va("checkbox"),
file:va("file"),password:va("password"),image:va("image"),submit:Xa("submit"),reset:Xa("reset"),button:function(b){
var c=b.nodeName.toLowerCase();
return"input"===c&&"button"===b.type||"button"===c
},input:function(b){
return Xc.test(b.nodeName)
},focus:function(b){
var c=b.ownerDocument;
return b===c.activeElement&&(!c.hasFocus||c.hasFocus())&&(!!b.type||!!b.href)
},active:function(b){
return b===b.ownerDocument.activeElement
},first:oa(function(){
return[0]
}),last:oa(function(b,c){
return[c-1]
}),eq:oa(function(b,
c,f){
return[0>f?f+c:f]
}),even:oa(function(b,c){
for(var f=0;
f<c;
f+=2)b.push(f);
return b
}),odd:oa(function(b,c){
for(var f=1;
f<c;
f+=2)b.push(f);
return b
}),lt:oa(function(b,c,f){
for(c=0>f?f+c:f;
0<=--c;
)b.push(c);
return b
}),gt:oa(function(b,c,f){
for(f=0>f?f+c:f;
++f<c;
)b.push(f);
return b
})
}
};
$b=ka.compareDocumentPosition?function(b,c){
return b===c?(sb=!0,0):(!b.compareDocumentPosition||!c.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(c)&4)?-1:1
}:function(b,c){
if(b===c)return sb=
!0,0;
if(b.sourceIndex&&c.sourceIndex)return b.sourceIndex-c.sourceIndex;
var f,n,j=[],d=[];
f=b.parentNode;
n=c.parentNode;
var m=f;
if(f===n)return xa(b,c);
if(!f)return-1;
if(!n)return 1;
for(;
m;
)j.unshift(m),m=m.parentNode;
for(m=n;
m;
)d.unshift(m),m=m.parentNode;
f=j.length;
n=d.length;
for(m=0;
m<f&&m<n;
m++)if(j[m]!==d[m])return xa(j[m],d[m]);
return m===f?xa(b,d[m],-1):xa(j[m],c,1)
};
[0,0].sort($b);
rc=!sb;
W.uniqueSort=function(b){
var c,f=1;
sb=rc;
b.sort($b);
if(sb)for(;
c=b[f];
f++)c===b[f-1]&&b.splice(f--,1);

return b
};
W.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
Yb=W.compile=function(b,c){
var f,n=[],j=[],d=tc[da][b];
if(!d){
c||(c=ya(b));
for(f=c.length;
f--;
)d=Wb(c[f]),d[da]?n.push(d):j.push(d);
var m=0<n.length,p=0<j.length,e=function(b,c,f,d,D){
var g,r,M=[],x=0,A="0",u=b&&[],R=null!=D,q=Hb,l=b||p&&ba.find.TAG("*",D&&c.parentNode||c),v=rb+=null==q?1:Math.E;
for(R&&(Hb=c!==ma&&c,Sb=e.el);
null!=(D=l[A]);
A++){
if(p&&D){
for(g=0;
r=j[g];
g++)if(r(D,c,f)){
d.push(D);
break
}R&&(rb=v,
Sb=++e.el)
}m&&((D=!r&&D)&&x--,b&&u.push(D))
}x+=A;
if(m&&A!==x){
for(g=0;
r=n[g];
g++)r(u,M,c,f);
if(b){
if(0<x)for(;
A--;
)!u[A]&&!M[A]&&(M[A]=Uc.call(d));
M=Gb(M)
}Va.apply(d,M);
R&&!b&&0<M.length&&1<x+n.length&&W.uniqueSort(d)
}return R&&(rb=v,Hb=q),u
};
f=(e.el=0,m?na(e):e);
d=tc(b,f)
}return d
};
if(ma.querySelectorAll){
var vc,bd=Rb,cd=/'|\\/g,dd=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,sa=[":focus"],Jb=[":active",":focus"],Kb=ka.matchesSelector||ka.mozMatchesSelector||ka.webkitMatchesSelector||ka.oMatchesSelector||
ka.msMatchesSelector;
za(function(b){
b.innerHTML="<select><option selected=''></option></select>";
b.querySelectorAll("[selected]").length||sa.push("\\[[\\x20\\t\\r\\n\\f]*(?:checked|disabled|ismap|multiple|readonly|selected|value)");
b.querySelectorAll(":checked").length||sa.push(":checked")
});
za(function(b){
b.innerHTML="<p test=''></p>";
b.querySelectorAll("[test^='']").length&&sa.push("[*^$]=[\\x20\\t\\r\\n\\f]*(?:\"\"|'')");
b.innerHTML="<input type='hidden'/>";
b.querySelectorAll(":enabled").length||
sa.push(":enabled",":disabled")
});
sa=RegExp(sa.join("|"));
Rb=function(b,c,f,n,j){
if(!n&&!j&&(!sa||!sa.test(b))){
var d,m,p=!0,e=da;
m=c;
d=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
d=ya(b);
(p=c.getAttribute("id"))?e=p.replace(cd,"\\$&"):c.setAttribute("id",e);
e="[id='"+e+"'] ";
for(m=d.length;
m--;
)d[m]=e+d[m].join("");
m=Xb.test(b)&&c.parentNode||c;
d=d.join(",")
}if(d)try{
return Va.apply(f,Wa.call(m.querySelectorAll(d),0)),f
}catch(D){

}finally{
p||c.removeAttribute("id")
}
}return bd(b,
c,f,n,j)
};
Kb&&(za(function(b){
vc=Kb.call(b,"div");
try{
Kb.call(b,"[test!='']:sizzle"),Jb.push("!=",bc)
}catch(c){

}
}),Jb=RegExp(Jb.join("|")),W.matchesSelector=function(b,c){
c=c.replace(dd,"='$1']");
if(!Db(b)&&!Jb.test(c)&&(!sa||!sa.test(c)))try{
var f=Kb.call(b,c);
if(f||vc||b.document&&11!==b.document.nodeType)return f
}catch(n){

}return 0<W(c,null,null,[b]).length
})
}ba.pseudos.nth=ba.pseudos.eq;
ba.filters=qc.prototype=ba.pseudos;
ba.setFilters=new qc;
W.attr=j.attr;
j.find=W;
j.expr=W.selectors;
j.expr[":"]=
j.expr.pseudos;
j.unique=W.uniqueSort;
j.text=W.getText;
j.isXMLDoc=W.isXML;
j.contains=W.contains;
var ed=/Until$/,fd=/^(?:parents|prev(?:Until|All))/,Mc=/^.[^:#\[\.,]*$/,wc=j.expr.match.needsContext,gd={
children:!0,contents:!0,next:!0,prev:!0
};
j.fn.extend({
find:function(b){
var c,f,n,d,m,p,e=this;
if("string"!=typeof b)return j(b).filter(function(){
c=0;
for(f=e.length;
c<f;
c++)if(j.contains(e[c],this))return!0
});
p=this.pushStack("","find",b);
c=0;
for(f=this.length;
c<f;
c++)if(n=p.length,j.find(b,this[c],p),
0<c)for(d=n;
d<p.length;
d++)for(m=0;
m<n;
m++)if(p[m]===p[d]){
p.splice(d--,1);
break
}return p
},has:function(b){
var c,f=j(b,this),n=f.length;
return this.filter(function(){
for(c=0;
c<n;
c++)if(j.contains(this,f[c]))return!0
})
},not:function(b){
return this.pushStack(t(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(t(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?wc.test(b)?0<=j(b,this.context).index(this[0]):0<j.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,
c){
for(var f,n=0,d=this.length,m=[],p=wc.test(b)||"string"!=typeof b?j(b,c||this.context):0;
n<d;
n++)for(f=this[n];
f&&f.ownerDocument&&f!==c&&11!==f.nodeType;
){
if(p?-1<p.index(f):j.find.matchesSelector(f,b)){
m.push(f);
break
}f=f.parentNode
}return m=1<m.length?j.unique(m):m,this.pushStack(m,"closest",b)
},index:function(b){
return b?"string"==typeof b?j.inArray(this[0],j(b)):j.inArray(b.jquery?b[0]:b,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(b,c){
var f="string"==typeof b?
j(b,c):j.makeArray(b&&b.nodeType?[b]:b),n=j.merge(this.get(),f);
return this.pushStack(s(f[0])||s(n[0])?n:j.unique(n))
},addBack:function(b){
return this.add(null==b?this.prevObject:this.prevObject.filter(b))
}
});
j.fn.andSelf=j.fn.addBack;
j.each({
parent:function(b){
return(b=b.parentNode)&&11!==b.nodeType?b:null
},parents:function(b){
return j.dir(b,"parentNode")
},parentsUntil:function(b,c,f){
return j.dir(b,"parentNode",f)
},next:function(b){
return q(b,"nextSibling")
},prev:function(b){
return q(b,"previousSibling")
},
nextAll:function(b){
return j.dir(b,"nextSibling")
},prevAll:function(b){
return j.dir(b,"previousSibling")
},nextUntil:function(b,c,f){
return j.dir(b,"nextSibling",f)
},prevUntil:function(b,c,f){
return j.dir(b,"previousSibling",f)
},siblings:function(b){
return j.sibling((b.parentNode||{

}).firstChild,b)
},children:function(b){
return j.sibling(b.firstChild)
},contents:function(b){
return j.nodeName(b,"iframe")?b.contentDocument||b.contentWindow.document:j.merge([],b.childNodes)
}
},function(b,c){
j.fn[b]=function(f,
n){
var d=j.map(this,c,f);
return ed.test(b)||(n=f),n&&"string"==typeof n&&(d=j.filter(n,d)),d=1<this.length&&!gd[b]?j.unique(d):d,1<this.length&&fd.test(b)&&(d=d.reverse()),this.pushStack(d,b,D.call(arguments).join(","))
}
});
j.extend({
filter:function(b,c,f){
return f&&(b=":not("+b+")"),1===c.length?j.find.matchesSelector(c[0],b)?[c[0]]:[]:j.find.matches(b,c)
},dir:function(b,f,n){
var d=[];
for(b=b[f];
b&&9!==b.nodeType&&(n===c||1!==b.nodeType||!j(b).is(n));
)1===b.nodeType&&d.push(b),b=b[f];
return d
},sibling:function(b,
c){
for(var f=[];
b;
b=b.nextSibling)1===b.nodeType&&b!==c&&f.push(b);
return f
}
});
var ic="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",hd=/ jQuery\d+="(?:null|\d+)"/g,cc=/^\s+/,xc=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,yc=/<([\w:]+)/,id=/<tbody/i,jd=/<|&#?\w+;
/,kd=/<(?:script|style|link)/i,ld=/<(?:script|object|embed|option|style)/i,dc=RegExp("<(?:"+ic+")[\\s/>]",
"i"),jc=/^(?:checkbox|radio)$/,zc=/checked\s*(?:[^=]|=\s*.checked.)/i,md=/\/(java|ecma)script/i,nd=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,ja={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},Ac=B(J),ec=Ac.appendChild(J.createElement("div"));

ja.optgroup=ja.option;
ja.tbody=ja.tfoot=ja.colgroup=ja.caption=ja.thead;
ja.th=ja.td;
j.support.htmlSerialize||(ja._default=[1,"X<div>","</div>"]);
j.fn.extend({
text:function(b){
return j.access(this,function(b){
return b===c?j.text(this):this.empty().append((this[0]&&this[0].ownerDocument||J).createTextNode(b))
},null,b,arguments.length)
},wrapAll:function(b){
if(j.isFunction(b))return this.each(function(c){
j(this).wrapAll(b.call(this,c))
});
if(this[0]){
var c=j(b,this[0].ownerDocument).eq(0).clone(!0);
this[0].parentNode&&
c.insertBefore(this[0]);
c.map(function(){
for(var b=this;
b.firstChild&&1===b.firstChild.nodeType;
)b=b.firstChild;
return b
}).append(this)
}return this
},wrapInner:function(b){
return j.isFunction(b)?this.each(function(c){
j(this).wrapInner(b.call(this,c))
}):this.each(function(){
var c=j(this),f=c.contents();
f.length?f.wrapAll(b):c.append(b)
})
},wrap:function(b){
var c=j.isFunction(b);
return this.each(function(f){
j(this).wrapAll(c?b.call(this,f):b)
})
},unwrap:function(){
return this.parent().each(function(){
j.nodeName(this,
"body")||j(this).replaceWith(this.childNodes)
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
if(!s(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this)
});
if(arguments.length){
var b=j.clean(arguments);
return this.pushStack(j.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!s(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this.nextSibling)
});
if(arguments.length){
var b=j.clean(arguments);
return this.pushStack(j.merge(this,b),"after",this.selector)
}
},remove:function(b,c){
for(var f,n=0;
null!=(f=this[n]);
n++)if(!b||j.filter(b,[f]).length)!c&&1===f.nodeType&&(j.cleanData(f.getElementsByTagName("*")),j.cleanData([f])),f.parentNode&&f.parentNode.removeChild(f);
return this
},empty:function(){
for(var b,
c=0;
null!=(b=this[c]);
c++)for(1===b.nodeType&&j.cleanData(b.getElementsByTagName("*"));
b.firstChild;
)b.removeChild(b.firstChild);
return this
},clone:function(b,c){
return b=null==b?!1:b,c=null==c?b:c,this.map(function(){
return j.clone(this,b,c)
})
},html:function(b){
return j.access(this,function(b){
var f=this[0]||{

},n=0,d=this.length;
if(b===c)return 1===f.nodeType?f.innerHTML.replace(hd,""):c;
if("string"==typeof b&&!kd.test(b)&&(j.support.htmlSerialize||!dc.test(b))&&(j.support.leadingWhitespace||!cc.test(b))&&
!ja[(yc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(xc,"<$1></$2>");
try{
for(;
n<d;
n++)f=this[n]||{

},1===f.nodeType&&(j.cleanData(f.getElementsByTagName("*")),f.innerHTML=b);
f=0
}catch(m){

}
}f&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return s(this[0])?this.length?this.pushStack(j(j.isFunction(b)?b():b),"replaceWith",b):this:j.isFunction(b)?this.each(function(c){
var f=j(this),n=f.html();
f.replaceWith(b.call(this,c,n))
}):("string"!=typeof b&&(b=j(b).detach()),this.each(function(){
var c=
this.nextSibling,f=this.parentNode;
j(this).remove();
c?j(c).before(b):j(f).append(b)
}))
},detach:function(b){
return this.remove(b,!0)
},domManip:function(b,f,n){
b=[].concat.apply([],b);
var d,m,p,e=0,D=b[0],g=[],r=this.length;
if(!j.support.checkClone&&1<r&&"string"==typeof D&&zc.test(D))return this.each(function(){
j(this).domManip(b,f,n)
});
if(j.isFunction(D))return this.each(function(d){
var m=j(this);
b[0]=D.call(this,d,f?m.html():c);
m.domManip(b,f,n)
});
if(this[0]){
d=j.buildFragment(b,this,g);
p=d.fragment;

m=p.firstChild;
1===p.childNodes.length&&(p=m);
if(m){
f=f&&j.nodeName(m,"tr");
for(d=d.cacheable||r-1;
e<r;
e++)n.call(f&&j.nodeName(this[e],"table")?this[e].getElementsByTagName("tbody")[0]||this[e].appendChild(this[e].ownerDocument.createElement("tbody")):this[e],e===d?p:j.clone(p,!0,!0))
}p=m=null;
g.length&&j.each(g,function(b,c){
c.src?j.ajax?j.ajax({
url:c.src,type:"GET",dataType:"script",async:!1,global:!1,"throws":!0
}):j.error("no ajax"):j.globalEval((c.text||c.textContent||c.innerHTML||"").replace(nd,
""));
c.parentNode&&c.parentNode.removeChild(c)
})
}return this
}
});
j.buildFragment=function(b,f,n){
var d,m,p,e=b[0];
return f=f||J,f=!f.nodeType&&f[0]||f,f=f.ownerDocument||f,1===b.length&&"string"==typeof e&&512>e.length&&f===J&&"<"===e.charAt(0)&&!ld.test(e)&&(j.support.checkClone||!zc.test(e))&&(j.support.html5Clone||!dc.test(e))&&(m=!0,d=j.fragments[e],p=d!==c),d||(d=f.createDocumentFragment(),j.clean(b,f,d,n),m&&(j.fragments[e]=p&&d)),{
fragment:d,cacheable:m
}
};
j.fragments={

};
j.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
j.fn[b]=function(f){
var n,d=0,m=[];
f=j(f);
var p=f.length;
n=1===this.length&&this[0].parentNode;
if((null==n||n&&11===n.nodeType&&1===n.childNodes.length)&&1===p)return f[c](this[0]),this;
for(;
d<p;
d++)n=(0<d?this.clone(!0):this).get(),j(f[d])[c](n),m=m.concat(n);
return this.pushStack(m,b,f.selector)
}
});
j.extend({
clone:function(b,c,f){
var n,d,m,p;
j.support.html5Clone||j.isXMLDoc(b)||!dc.test("<"+b.nodeName+
">")?p=b.cloneNode(!0):(ec.innerHTML=b.outerHTML,ec.removeChild(p=ec.firstChild));
if((!j.support.noCloneEvent||!j.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!j.isXMLDoc(b)){
F(b,p);
n=y(b);
d=y(p);
for(m=0;
n[m];
++m)d[m]&&F(n[m],d[m])
}if(c&&(C(b,p),f)){
n=y(b);
d=y(p);
for(m=0;
n[m];
++m)C(n[m],d[m])
}return p
},clean:function(b,c,f,n){
var d,m,p,e,D,g,r,x=c===J&&Ac,u=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=J;
for(d=0;
null!=(p=b[d]);
d++)if("number"==typeof p&&(p+=""),p){
if("string"==
typeof p)if(jd.test(p)){
x=x||B(c);
g=c.createElement("div");
x.appendChild(g);
p=p.replace(xc,"<$1></$2>");
m=(yc.exec(p)||["",""])[1].toLowerCase();
e=ja[m]||ja._default;
D=e[0];
for(g.innerHTML=e[1]+p+e[2];
D--;
)g=g.lastChild;
if(!j.support.tbody){
D=id.test(p);
e="table"===m&&!D?g.firstChild&&g.firstChild.childNodes:"<table>"===e[1]&&!D?g.childNodes:[];
for(m=e.length-1;
0<=m;
--m)j.nodeName(e[m],"tbody")&&!e[m].childNodes.length&&e[m].parentNode.removeChild(e[m])
}!j.support.leadingWhitespace&&cc.test(p)&&g.insertBefore(c.createTextNode(cc.exec(p)[0]),
g.firstChild);
p=g.childNodes;
g.parentNode.removeChild(g)
}else p=c.createTextNode(p);
p.nodeType?u.push(p):j.merge(u,p)
}g&&(p=g=x=null);
if(!j.support.appendChecked)for(d=0;
null!=(p=u[d]);
d++)j.nodeName(p,"input")?z(p):"undefined"!=typeof p.getElementsByTagName&&j.grep(p.getElementsByTagName("input"),z);
if(f){
b=function(b){
if(!b.type||md.test(b.type))return n?n.push(b.parentNode?b.parentNode.removeChild(b):b):f.appendChild(b)
};
for(d=0;
null!=(p=u[d]);
d++)if(!j.nodeName(p,"script")||!b(p))f.appendChild(p),
"undefined"!=typeof p.getElementsByTagName&&(r=j.grep(j.merge([],p.getElementsByTagName("script")),b),u.splice.apply(u,[d+1,0].concat(r)),d+=r.length)
}return u
},cleanData:function(b,c){
for(var f,n,d,m,p=0,e=j.expando,D=j.cache,g=j.support.deleteExpando,r=j.event.special;
null!=(d=b[p]);
p++)if(c||j.acceptData(d))if(f=(n=d[e])&&D[n]){
if(f.events)for(m in f.events)r[m]?j.event.remove(d,m):j.removeEvent(d,m,f.handle);
D[n]&&(delete D[n],g?delete d[e]:d.removeAttribute?d.removeAttribute(e):d[e]=null,j.deletedIds.push(n))
}
}
});

var Lb,Aa;
j.uaMatch=function(b){
b=b.toLowerCase();
b=/(chrome)[ \/]([\w.]+)/.exec(b)||/(webkit)[ \/]([\w.]+)/.exec(b)||/(opera)(?:.*version|)[ \/]([\w.]+)/.exec(b)||/(msie) ([\w.]+)/.exec(b)||0>b.indexOf("compatible")&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(b)||[];
return{
browser:b[1]||"",version:b[2]||"0"
}
};
Lb=j.uaMatch(f.userAgent);
Aa={

};
Lb.browser&&(Aa[Lb.browser]=!0,Aa.version=Lb.version);
Aa.chrome?Aa.webkit=!0:Aa.webkit&&(Aa.safari=!0);
j.browser=Aa;
j.sub=function(){
function b(c,f){
return new b.fn.init(c,
f)
}j.extend(!0,b,this);
b.superclass=this;
b.fn=b.prototype=this();
b.fn.constructor=b;
b.sub=this.sub;
b.fn.init=function(f,n){
return n&&n instanceof j&&!(n instanceof b)&&(n=b(n)),j.fn.init.call(this,f,n,c)
};
b.fn.init.prototype=b.fn;
var c=b(J);
return b
};
var ia,Ja,Ka,fc=/alpha\([^)]*\)/i,od=/opacity=([^)]*)/,pd=/^(top|right|bottom|left)$/,qd=/^(none|table(?!-c[ea]).+)/,Bc=/^margin/,Nc=RegExp("^("+ea+")(.*)$","i"),vb=RegExp("^("+ea+")(?!px)[a-z%]+$","i"),rd=RegExp("^([-+])=("+ea+")","i"),Ob={

},sd={
position:"absolute",
visibility:"hidden",display:"block"
},Cc={
letterSpacing:0,fontWeight:400
},Ba=["Top","Right","Bottom","Left"],kc=["Webkit","O","Moz","ms"],td=j.fn.toggle;
j.fn.extend({
css:function(b,f){
return j.access(this,function(b,f,n){
return n!==c?j.style(b,f,n):j.css(b,f)
},b,f,1<arguments.length)
},show:function(){
return v(this,!0)
},hide:function(){
return v(this)
},toggle:function(b,c){
var f="boolean"==typeof b;
return j.isFunction(b)&&j.isFunction(c)?td.apply(this,arguments):this.each(function(){
(f?b:N(this))?j(this).show():
j(this).hide()
})
}
});
j.extend({
cssHooks:{
opacity:{
get:function(b,c){
if(c){
var f=ia(b,"opacity");
return""===f?"1":f
}
}
}
},cssNumber:{
fillOpacity:!0,fontWeight:!0,lineHeight:!0,opacity:!0,orphans:!0,widows:!0,zIndex:!0,zoom:!0
},cssProps:{
"float":j.support.cssFloat?"cssFloat":"styleFloat"
},style:function(b,f,n,d){
if(b&&!(3===b.nodeType||8===b.nodeType||!b.style)){
var m,p,e,D=j.camelCase(f),g=b.style;
f=j.cssProps[D]||(j.cssProps[D]=O(g,D));
e=j.cssHooks[f]||j.cssHooks[D];
if(n===c)return e&&"get"in e&&(m=
e.get(b,!1,d))!==c?m:g[f];
p=typeof n;
"string"===p&&(m=rd.exec(n))&&(n=(m[1]+1)*m[2]+parseFloat(j.css(b,f)),p="number");
if(!(null==n||"number"===p&&isNaN(n)))if("number"===p&&!j.cssNumber[D]&&(n+="px"),!e||!("set"in e)||(n=e.set(b,n,d))!==c)try{
g[f]=n
}catch(r){

}
}
},css:function(b,f,n,d){
var m,p,e,D=j.camelCase(f);
return f=j.cssProps[D]||(j.cssProps[D]=O(b.style,D)),e=j.cssHooks[f]||j.cssHooks[D],e&&"get"in e&&(m=e.get(b,!0,d)),m===c&&(m=ia(b,f)),"normal"===m&&f in Cc&&(m=Cc[f]),n||d!==c?(p=parseFloat(m),
n||j.isNumeric(p)?p||0:m):m
},swap:function(b,c,f){
var n,d={

};
for(n in c)d[n]=b.style[n],b.style[n]=c[n];
f=f.call(b);
for(n in c)b.style[n]=d[n];
return f
}
});
b.getComputedStyle?ia=function(c,f){
var n,d,m,p,e=b.getComputedStyle(c,null),D=c.style;
return e&&(n=e[f],""===n&&!j.contains(c.ownerDocument,c)&&(n=j.style(c,f)),vb.test(n)&&Bc.test(f)&&(d=D.width,m=D.minWidth,p=D.maxWidth,D.minWidth=D.maxWidth=D.width=n,n=e.width,D.width=d,D.minWidth=m,D.maxWidth=p)),n
}:J.documentElement.currentStyle&&(ia=function(b,
c){
var f,n,d=b.currentStyle&&b.currentStyle[c],j=b.style;
return null==d&&j&&j[c]&&(d=j[c]),vb.test(d)&&!pd.test(c)&&(f=j.left,n=b.runtimeStyle&&b.runtimeStyle.left,n&&(b.runtimeStyle.left=b.currentStyle.left),j.left="fontSize"===c?"1em":d,d=j.pixelLeft+"px",j.left=f,n&&(b.runtimeStyle.left=n)),""===d?"auto":d
});
j.each(["height","width"],function(b,c){
j.cssHooks[c]={
get:function(b,f,n){
if(f)return 0===b.offsetWidth&&qd.test(ia(b,"display"))?j.swap(b,sd,function(){
return P(b,c,n)
}):P(b,c,n)
},set:function(b,
f,n){
return H(b,f,n?K(b,c,n,j.support.boxSizing&&"border-box"===j.css(b,"boxSizing")):0)
}
}
});
j.support.opacity||(j.cssHooks.opacity={
get:function(b,c){
return od.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var f=b.style,n=b.currentStyle,d=j.isNumeric(c)?"alpha(opacity="+100*c+")":"",m=n&&n.filter||f.filter||"";
f.zoom=1;
if(!(1<=c&&""===j.trim(m.replace(fc,""))&&f.removeAttribute&&(f.removeAttribute("filter"),n&&!n.filter)))f.filter=
fc.test(m)?m.replace(fc,d):m+" "+d
}
});
j(function(){
j.support.reliableMarginRight||(j.cssHooks.marginRight={
get:function(b,c){
return j.swap(b,{
display:"inline-block"
},function(){
if(c)return ia(b,"marginRight")
})
}
});
!j.support.pixelPosition&&j.fn.position&&j.each(["top","left"],function(b,c){
j.cssHooks[c]={
get:function(b,f){
if(f){
var n=ia(b,c);
return vb.test(n)?j(b).position()[c]+"px":n
}
}
}
})
});
j.expr&&j.expr.filters&&(j.expr.filters.hidden=function(b){
return 0===b.offsetWidth&&0===b.offsetHeight||!j.support.reliableHiddenOffsets&&
"none"===(b.style&&b.style.display||ia(b,"display"))
},j.expr.filters.visible=function(b){
return!j.expr.filters.hidden(b)
});
j.each({
margin:"",padding:"",border:"Width"
},function(b,c){
j.cssHooks[b+c]={
expand:function(f){
var n="string"==typeof f?f.split(" "):[f],d={

};
for(f=0;
4>f;
f++)d[b+Ba[f]+c]=n[f]||n[f-2]||n[0];
return d
}
};
Bc.test(b)||(j.cssHooks[b+c].set=H)
});
var ud=/%20/g,Oc=/\[\]$/,Dc=/\r?\n/g,vd=/^(?:color|date|datetime|datetime-local|email|hidden|month|number|password|range|search|tel|text|time|url|week)$/i,
wd=/^(?:select|textarea)/i;
j.fn.extend({
serialize:function(){
return j.param(this.serializeArray())
},serializeArray:function(){
return this.map(function(){
return this.elements?j.makeArray(this.elements):this
}).filter(function(){
return this.name&&!this.disabled&&(this.checked||wd.test(this.nodeName)||vd.test(this.type))
}).map(function(b,c){
var f=j(this).val();
return null==f?null:j.isArray(f)?j.map(f,function(b){
return{
name:c.name,value:b.replace(Dc,"\r\n")
}
}):{
name:c.name,value:f.replace(Dc,"\r\n")
}
}).get()
}
});

j.param=function(b,f){
var n,d=[],m=function(b,c){
c=j.isFunction(c)?c():null==c?"":c;
d[d.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
f===c&&(f=j.ajaxSettings&&j.ajaxSettings.traditional);
if(j.isArray(b)||b.jquery&&!j.isPlainObject(b))j.each(b,function(){
m(this.name,this.value)
});
else for(n in b)U(n,b[n],f,m);
return d.join("&").replace(ud,"+")
};
var Ya,Ia,xd=/#.*$/,yd=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,zd=/^(?:GET|HEAD)$/,Ad=/^\/\//,Ec=/\?/,Bd=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Cd=/([?&])_=[^&]*/,Fc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,Gc=j.fn.load,Pb={

},Hc={

},Ic=["*/"]+["*"];
try{
Ia=G.href
}catch(Kd){
Ia=J.createElement("a"),Ia.href="",Ia=Ia.href
}Ya=Fc.exec(Ia.toLowerCase())||[];
j.fn.load=function(b,f,n){
if("string"!=typeof b&&Gc)return Gc.apply(this,arguments);
if(!this.length)return this;
var d,m,p,e=this,D=b.indexOf(" ");
return 0<=D&&(d=b.slice(D,b.length),b=b.slice(0,D)),j.isFunction(f)?(n=f,f=c):f&&"object"==typeof f&&(m="POST"),j.ajax({
url:b,type:m,dataType:"html",
data:f,complete:function(b,c){
n&&e.each(n,p||[b.responseText,c,b])
}
}).done(function(b){
p=arguments;
e.html(d?j("<div>").append(b.replace(Bd,"")).find(d):b)
}),this
};
j.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
j.fn[c]=function(b){
return this.on(c,b)
}
});
j.each(["get","post"],function(b,f){
j[f]=function(b,n,d,m){
return j.isFunction(n)&&(m=m||d,d=n,n=c),j.ajax({
type:f,url:b,data:n,success:d,dataType:m
})
}
});
j.extend({
getScript:function(b,f){
return j.get(b,
c,f,"script")
},getJSON:function(b,c,f){
return j.get(b,c,f,"json")
},ajaxSetup:function(b,c){
return c?Q(b,j.ajaxSettings):(c=b,b=j.ajaxSettings),Q(b,c),b
},ajaxSettings:{
url:Ia,isLocal:/^(?:about|app|app\-storage|.+\-extension|file|res|widget):$/.test(Ya[1]),global:!0,type:"GET",contentType:"application/x-www-form-urlencoded;
 charset=UTF-8",processData:!0,async:!0,accepts:{
xml:"application/xml, text/xml",html:"text/html",text:"text/plain",json:"application/json, text/javascript","*":Ic
},contents:{
xml:/xml/,
html:/html/,json:/json/
},responseFields:{
xml:"responseXML",text:"responseText"
},converters:{
"* text":b.String,"text html":!0,"text json":j.parseJSON,"text xml":j.parseXML
},flatOptions:{
context:!0,url:!0
}
},ajaxPrefilter:I(Pb),ajaxTransport:I(Hc),ajax:function(b,f){
function n(b,f,p,g){
var x,E,t,ga,J,y=f;
if(2!==L){
L=2;
D&&clearTimeout(D);
e=c;
m=g||"";
G.readyState=0<b?4:0;
if(p){
ga=u;
g=G;
var A,z,ha,H,M=ga.contents,ea=ga.dataTypes,K=ga.responseFields;
for(z in K)z in p&&(g[K[z]]=p[z]);
for(;
"*"===ea[0];
)ea.shift(),
A===c&&(A=ga.mimeType||g.getResponseHeader("content-type"));
if(A)for(z in M)if(M[z]&&M[z].test(A)){
ea.unshift(z);
break
}if(ea[0]in p)ha=ea[0];
else{
for(z in p){
if(!ea[0]||ga.converters[z+" "+ea[0]]){
ha=z;
break
}H||(H=z)
}ha=ha||H
}ga=p=ha?(ha!==ea[0]&&ea.unshift(ha),p[ha]):void 0
}if(200<=b&&300>b||304===b)if(u.ifModified&&(J=G.getResponseHeader("Last-Modified"),J&&(j.lastModified[d]=J),J=G.getResponseHeader("Etag"),J&&(j.etag[d]=J)),304===b)y="notmodified",x=!0;
else{
var aa;
a:{
x=u;
E=ga;
var ta,y=x.dataTypes.slice();

p=y[0];
A={

};
z=0;
x.dataFilter&&(E=x.dataFilter(E,x.dataType));
if(y[1])for(aa in x.converters)A[aa.toLowerCase()]=x.converters[aa];
for(;
t=y[++z];
)if("*"!==t){
if("*"!==p&&p!==t){
aa=A[p+" "+t]||A["* "+t];
if(!aa)for(ta in A)if(J=ta.split(" "),J[1]===t&&(aa=A[p+" "+J[0]]||A["* "+J[0]])){
!0===aa?aa=A[ta]:!0!==A[ta]&&(t=J[0],y.splice(z--,0,t));
break
}if(!0!==aa)if(aa&&x["throws"])E=aa(E);
else try{
E=aa(E)
}catch(s){
aa={
state:"parsererror",error:aa?s:"No conversion from "+p+" to "+t
};
break a
}
}p=t
}aa={
state:"success",
data:E
}
}x=aa;
y=x.state;
E=x.data;
t=x.error;
x=!t
}else if(t=y,!y||b)y="error",0>b&&(b=0);
G.status=b;
G.statusText=(f||y)+"";
x?l.resolveWith(R,[E,y,G]):l.rejectWith(R,[G,y,t]);
G.statusCode(F);
F=c;
r&&q.trigger("ajax"+(x?"Success":"Error"),[G,u,x?E:t]);
v.fireWith(R,[G,y]);
r&&(q.trigger("ajaxComplete",[G,u]),--j.active||j.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(f=b,b=c);
f=f||{

};
var d,m,p,e,D,g,r,x,u=j.ajaxSetup({

},f),R=u.context||u,q=R!==u&&(R.nodeType||R instanceof j)?j(R):j.event,l=j.Deferred(),
v=j.Callbacks("once memory"),F=u.statusCode||{

},E={

},t={

},L=0,ga="canceled",G={
readyState:0,setRequestHeader:function(b,c){
if(!L){
var f=b.toLowerCase();
b=t[f]=t[f]||b;
E[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===L?m:null
},getResponseHeader:function(b){
var f;
if(2===L){
if(!p)for(p={

};
f=yd.exec(m);
)p[f[1].toLowerCase()]=f[2];
f=p[b.toLowerCase()]
}return f===c?null:f
},overrideMimeType:function(b){
return L||(u.mimeType=b),this
},abort:function(b){
return b=b||ga,e&&e.abort(b),n(0,b),this
}
};

l.promise(G);
G.success=G.done;
G.error=G.fail;
G.complete=v.add;
G.statusCode=function(b){
if(b){
var c;
if(2>L)for(c in b)F[c]=[F[c],b[c]];
else c=b[G.status],G.always(c)
}return this
};
u.url=((b||u.url)+"").replace(xd,"").replace(Ad,Ya[1]+"//");
u.dataTypes=j.trim(u.dataType||"*").toLowerCase().split(pa);
null==u.crossDomain&&(g=Fc.exec(u.url.toLowerCase())||!1,u.crossDomain=g&&g.join(":")+(g[3]?"":"http:"===g[1]?80:443)!==Ya.join(":")+(Ya[3]?"":"http:"===Ya[1]?80:443));
u.data&&u.processData&&"string"!=typeof u.data&&
(u.data=j.param(u.data,u.traditional));
X(Pb,u,f,G);
if(2===L)return G;
r=u.global;
u.type=u.type.toUpperCase();
u.hasContent=!zd.test(u.type);
r&&0===j.active++&&j.event.trigger("ajaxStart");
if(!u.hasContent&&(u.data&&(u.url+=(Ec.test(u.url)?"&":"?")+u.data,delete u.data),d=u.url,!1===u.cache)){
g=j.now();
var J=u.url.replace(Cd,"$1_="+g);
u.url=J+(J===u.url?(Ec.test(u.url)?"&":"?")+"_="+g:"")
}(u.data&&u.hasContent&&!1!==u.contentType||f.contentType)&&G.setRequestHeader("Content-Type",u.contentType);
u.ifModified&&
(d=d||u.url,j.lastModified[d]&&G.setRequestHeader("If-Modified-Since",j.lastModified[d]),j.etag[d]&&G.setRequestHeader("If-None-Match",j.etag[d]));
G.setRequestHeader("Accept",u.dataTypes[0]&&u.accepts[u.dataTypes[0]]?u.accepts[u.dataTypes[0]]+("*"!==u.dataTypes[0]?", "+Ic+";
 q=0.01":""):u.accepts["*"]);
for(x in u.headers)G.setRequestHeader(x,u.headers[x]);
if(!u.beforeSend||!1!==u.beforeSend.call(R,G,u)&&2!==L){
ga="abort";
for(x in{
success:1,error:1,complete:1
})G[x](u[x]);
if(e=X(Hc,u,f,G)){
G.readyState=
1;
r&&q.trigger("ajaxSend",[G,u]);
u.async&&0<u.timeout&&(D=setTimeout(function(){
G.abort("timeout")
},u.timeout));
try{
L=1,e.send(E,n)
}catch(y){
if(2>L)n(-1,y);
else throw y;

}
}else n(-1,"No Transport");
return G
}return G.abort()
},active:0,lastModified:{

},etag:{

}
});
var Jc=[],Dd=/\?/,Mb=/(=)\?(?=&|$)|\?\?/,Ed=j.now();
j.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var b=Jc.pop()||j.expando+"_"+Ed++;
return this[b]=!0,b
}
});
j.ajaxPrefilter("json jsonp",function(f,n,d){
var m,p,e,D=f.data,g=f.url,r=!1!==
f.jsonp,u=r&&Mb.test(g),x=r&&!u&&"string"==typeof D&&!(f.contentType||"").indexOf("application/x-www-form-urlencoded")&&Mb.test(D);
if("jsonp"===f.dataTypes[0]||u||x)return m=f.jsonpCallback=j.isFunction(f.jsonpCallback)?f.jsonpCallback():f.jsonpCallback,p=b[m],u?f.url=g.replace(Mb,"$1"+m):x?f.data=D.replace(Mb,"$1"+m):r&&(f.url+=(Dd.test(g)?"&":"?")+f.jsonp+"="+m),f.converters["script json"]=function(){
return e||j.error(m+" was not called"),e[0]
},f.dataTypes[0]="json",b[m]=function(){
e=arguments
},
d.always(function(){
b[m]=p;
f[m]&&(f.jsonpCallback=n.jsonpCallback,Jc.push(m));
e&&j.isFunction(p)&&p(e[0]);
e=p=c
}),"script"
});
j.ajaxSetup({
accepts:{
script:"text/javascript, application/javascript, application/ecmascript, application/x-ecmascript"
},contents:{
script:/javascript|ecmascript/
},converters:{
"text script":function(b){
return j.globalEval(b),b
}
}
});
j.ajaxPrefilter("script",function(b){
b.cache===c&&(b.cache=!1);
b.crossDomain&&(b.type="GET",b.global=!1)
});
j.ajaxTransport("script",function(b){
if(b.crossDomain){
var f,
n=J.head||J.getElementsByTagName("head")[0]||J.documentElement;
return{
send:function(d,j){
f=J.createElement("script");
f.async="async";
b.scriptCharset&&(f.charset=b.scriptCharset);
f.src=b.url;
f.onload=f.onreadystatechange=function(b,d){
if(d||!f.readyState||/loaded|complete/.test(f.readyState))f.onload=f.onreadystatechange=null,n&&f.parentNode&&n.removeChild(f),f=c,d||j(200,"success")
};
n.insertBefore(f,n.firstChild)
},abort:function(){
f&&f.onload(0,1)
}
}
}
});
var Za,gc=b.ActiveXObject?function(){
for(var b in Za)Za[b](0,
1)
}:!1,Fd=0;
j.ajaxSettings.xhr=b.ActiveXObject?function(){
var c;
if(!(c=!this.isLocal&&T()))a:{
try{
c=new b.ActiveXObject("Microsoft.XMLHTTP");
break a
}catch(f){

}c=void 0
}return c
}:T;
var hc=j.ajaxSettings.xhr();
j.extend(j.support,{
ajax:!!hc,cors:!!hc&&"withCredentials"in hc
});
j.support.ajax&&j.ajaxTransport(function(f){
if(!f.crossDomain||j.support.cors){
var n;
return{
send:function(d,m){
var p,e,D=f.xhr();
f.username?D.open(f.type,f.url,f.async,f.username,f.password):D.open(f.type,f.url,f.async);
if(f.xhrFields)for(e in f.xhrFields)D[e]=
f.xhrFields[e];
f.mimeType&&D.overrideMimeType&&D.overrideMimeType(f.mimeType);
!f.crossDomain&&!d["X-Requested-With"]&&(d["X-Requested-With"]="XMLHttpRequest");
try{
for(e in d)D.setRequestHeader(e,d[e])
}catch(g){

}D.send(f.hasContent&&f.data||null);
n=function(b,d){
var e,g,r,u,x;
try{
if(n&&(d||4===D.readyState))if(n=c,p&&(D.onreadystatechange=j.noop,gc&&delete Za[p]),d)4!==D.readyState&&D.abort();
else{
e=D.status;
r=D.getAllResponseHeaders();
u={

};
(x=D.responseXML)&&x.documentElement&&(u.xml=x);
try{
u.text=
D.responseText
}catch(R){

}try{
g=D.statusText
}catch(q){
g=""
}!e&&f.isLocal&&!f.crossDomain?e=u.text?200:404:1223===e&&(e=204)
}
}catch(l){
d||m(-1,l)
}u&&m(e,g,u,r)
};
f.async?4===D.readyState?setTimeout(n,0):(p=++Fd,gc&&(Za||(Za={

},j(b).unload(gc)),Za[p]=n),D.onreadystatechange=n):n()
},abort:function(){
n&&n(0,1)
}
}
}
});
var wb,Nb,Gd=/^(?:toggle|show|hide)$/,Hd=RegExp("^(?:([-+])=|)("+ea+")([a-z%]*)$","i"),Id=/queueHooks$/,xb=[function(b,c,f){
var n,d,m,p,e,D,g=this,u=b.style,r={

},x=[],R=b.nodeType&&N(b);
f.queue||
(e=j._queueHooks(b,"fx"),null==e.unqueued&&(e.unqueued=0,D=e.empty.fire,e.empty.fire=function(){
e.unqueued||D()
}),e.unqueued++,g.always(function(){
g.always(function(){
e.unqueued--;
j.queue(b,"fx").length||e.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(f.overflow=[u.overflow,u.overflowX,u.overflowY],"inline"===j.css(b,"display")&&"none"===j.css(b,"float")&&(!j.support.inlineBlockNeedsLayout||"inline"===S(b.nodeName)?u.display="inline-block":u.zoom=1));
f.overflow&&(u.overflow="hidden",
j.support.shrinkWrapBlocks||g.done(function(){
u.overflow=f.overflow[0];
u.overflowX=f.overflow[1];
u.overflowY=f.overflow[2]
}));
for(n in c)d=c[n],Gd.exec(d)&&(delete c[n],d!==(R?"hide":"show")&&x.push(n));
if(d=x.length){
m=j._data(b,"fxshow")||j._data(b,"fxshow",{

});
R?j(b).show():g.done(function(){
j(b).hide()
});
g.done(function(){
var c;
j.removeData(b,"fxshow",!0);
for(c in r)j.style(b,c,r[c])
});
for(n=0;
n<d;
n++)c=x[n],p=g.createTween(c,R?m[c]:0),r[c]=m[c]||j.style(b,c),c in m||(m[c]=p.start,R&&(p.end=p.start,
p.start="width"===c||"height"===c?1:0))
}
}],$a={
"*":[function(b,c){
var f,n,d=this.createTween(b,c),m=Hd.exec(c),p=d.cur(),e=+p||0,D=1,g=20;
if(m){
f=+m[2];
n=m[3]||(j.cssNumber[b]?"":"px");
if("px"!==n&&e){
e=j.css(d.elem,b,!0)||f||1;
do D=D||".5",e/=D,j.style(d.elem,b,e+n);
while(D!==(D=d.cur()/p)&&1!==D&&--g)
}d.unit=n;
d.start=e;
d.end=m[1]?e+(m[1]+1)*f:f
}return d
}]
};
j.Animation=j.extend(V,{
tweener:function(b,c){
j.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var f,n=0,d=b.length;
n<d;
n++)f=b[n],$a[f]=$a[f]||
[],$a[f].unshift(c)
},prefilter:function(b,c){
c?xb.unshift(b):xb.push(b)
}
});
j.Tween=p;
p.prototype={
constructor:p,init:function(b,c,f,n,d,m){
this.elem=b;
this.prop=f;
this.easing=d||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=n;
this.unit=m||(j.cssNumber[f]?"":"px")
},cur:function(){
var b=p.propHooks[this.prop];
return b&&b.get?b.get(this):p.propHooks._default.get(this)
},run:function(b){
var c,f=p.propHooks[this.prop];
return this.options.duration?this.pos=c=j.easing[this.easing](b,this.options.duration*
b,0,1,this.options.duration):this.pos=c=b,this.now=(this.end-this.start)*c+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),f&&f.set?f.set(this):p.propHooks._default.set(this),this
}
};
p.prototype.init.prototype=p.prototype;
p.propHooks={
_default:{
get:function(b){
var c;
return null==b.elem[b.prop]||b.elem.style&&null!=b.elem.style[b.prop]?(c=j.css(b.elem,b.prop,!1,""),!c||"auto"===c?0:c):b.elem[b.prop]
},set:function(b){
j.fx.step[b.prop]?j.fx.step[b.prop](b):b.elem.style&&
(null!=b.elem.style[j.cssProps[b.prop]]||j.cssHooks[b.prop])?j.style(b.elem,b.prop,b.now+b.unit):b.elem[b.prop]=b.now
}
}
};
p.propHooks.scrollTop=p.propHooks.scrollLeft={
set:function(b){
b.elem.nodeType&&b.elem.parentNode&&(b.elem[b.prop]=b.now)
}
};
j.each(["toggle","show","hide"],function(b,c){
var f=j.fn[c];
j.fn[c]=function(n,d,m){
return null==n||"boolean"==typeof n||!b&&j.isFunction(n)&&j.isFunction(d)?f.apply(this,arguments):this.animate(r(c,!0),n,d,m)
}
});
j.fn.extend({
fadeTo:function(b,c,f,n){
return this.filter(N).css("opacity",
0).show().end().animate({
opacity:c
},b,f,n)
},animate:function(b,c,f,n){
var d=j.isEmptyObject(b),m=j.speed(c,f,n);
c=function(){
var c=V(this,j.extend({

},b),m);
d&&c.stop(!0)
};
return d||!1===m.queue?this.each(c):this.queue(m.queue,c)
},stop:function(b,f,n){
var d=function(b){
var c=b.stop;
delete b.stop;
c(n)
};
return"string"!=typeof b&&(n=f,f=b,b=c),f&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,f=null!=b&&b+"queueHooks",m=j.timers,p=j._data(this);
if(f)p[f]&&p[f].stop&&d(p[f]);
else for(f in p)p[f]&&
p[f].stop&&Id.test(f)&&d(p[f]);
for(f=m.length;
f--;
)m[f].elem===this&&(null==b||m[f].queue===b)&&(m[f].anim.stop(n),c=!1,m.splice(f,1));
(c||!n)&&j.dequeue(this,b)
})
}
});
j.each({
slideDown:r("show"),slideUp:r("hide"),slideToggle:r("toggle"),fadeIn:{
opacity:"show"
},fadeOut:{
opacity:"hide"
},fadeToggle:{
opacity:"toggle"
}
},function(b,c){
j.fn[b]=function(b,f,n){
return this.animate(c,b,f,n)
}
});
j.speed=function(b,c,f){
var n=b&&"object"==typeof b?j.extend({

},b):{
complete:f||!f&&c||j.isFunction(b)&&b,duration:b,
easing:f&&c||c&&!j.isFunction(c)&&c
};
n.duration=j.fx.off?0:"number"==typeof n.duration?n.duration:n.duration in j.fx.speeds?j.fx.speeds[n.duration]:j.fx.speeds._default;
if(null==n.queue||!0===n.queue)n.queue="fx";
return n.old=n.complete,n.complete=function(){
j.isFunction(n.old)&&n.old.call(this);
n.queue&&j.dequeue(this,n.queue)
},n
};
j.easing={
linear:function(b){
return b
},swing:function(b){
return 0.5-Math.cos(b*Math.PI)/2
}
};
j.timers=[];
j.fx=p.prototype.init;
j.fx.tick=function(){
for(var b,c=j.timers,
f=0;
f<c.length;
f++)b=c[f],!b()&&c[f]===b&&c.splice(f--,1);
c.length||j.fx.stop()
};
j.fx.timer=function(b){
b()&&j.timers.push(b)&&!Nb&&(Nb=setInterval(j.fx.tick,j.fx.interval))
};
j.fx.interval=13;
j.fx.stop=function(){
clearInterval(Nb);
Nb=null
};
j.fx.speeds={
slow:600,fast:200,_default:400
};
j.fx.step={

};
j.expr&&j.expr.filters&&(j.expr.filters.animated=function(b){
return j.grep(j.timers,function(c){
return b===c.elem
}).length
});
var Kc=/^(?:body|html)$/i;
j.fn.offset=function(b){
if(arguments.length)return b===
c?this:this.each(function(c){
j.offset.setOffset(this,b,c)
});
var f,n,d,m,p,e,D,g={
top:0,left:0
},u=this[0],r=u&&u.ownerDocument;
if(r)return(n=r.body)===u?j.offset.bodyOffset(u):(f=r.documentElement,j.contains(f,u)?("undefined"!=typeof u.getBoundingClientRect&&(g=u.getBoundingClientRect()),d=E(r),m=f.clientTop||n.clientTop||0,p=f.clientLeft||n.clientLeft||0,e=d.pageYOffset||f.scrollTop,D=d.pageXOffset||f.scrollLeft,{
top:g.top+e-m,left:g.left+D-p
}):g)
};
j.offset={
bodyOffset:function(b){
var c=b.offsetTop,
f=b.offsetLeft;
return j.support.doesNotIncludeMarginInBodyOffset&&(c+=parseFloat(j.css(b,"marginTop"))||0,f+=parseFloat(j.css(b,"marginLeft"))||0),{
top:c,left:f
}
},setOffset:function(b,c,f){
var n=j.css(b,"position");
"static"===n&&(b.style.position="relative");
var d=j(b),m=d.offset(),p=j.css(b,"top"),e=j.css(b,"left"),D={

},g={

},u,r;
("absolute"===n||"fixed"===n)&&-1<j.inArray("auto",[p,e])?(g=d.position(),u=g.top,r=g.left):(u=parseFloat(p)||0,r=parseFloat(e)||0);
j.isFunction(c)&&(c=c.call(b,f,m));
null!=
c.top&&(D.top=c.top-m.top+u);
null!=c.left&&(D.left=c.left-m.left+r);
"using"in c?c.using.call(b,D):d.css(D)
}
};
j.fn.extend({
position:function(){
if(this[0]){
var b=this[0],c=this.offsetParent(),f=this.offset(),n=Kc.test(c[0].nodeName)?{
top:0,left:0
}:c.offset();
return f.top-=parseFloat(j.css(b,"marginTop"))||0,f.left-=parseFloat(j.css(b,"marginLeft"))||0,n.top+=parseFloat(j.css(c[0],"borderTopWidth"))||0,n.left+=parseFloat(j.css(c[0],"borderLeftWidth"))||0,{
top:f.top-n.top,left:f.left-n.left
}
}
},offsetParent:function(){
return this.map(function(){
for(var b=
this.offsetParent||J.body;
b&&!Kc.test(b.nodeName)&&"static"===j.css(b,"position");
)b=b.offsetParent;
return b||J.body
})
}
});
j.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,f){
var n=/Y/.test(f);
j.fn[b]=function(d){
return j.access(this,function(b,d,m){
var p=E(b);
if(m===c)return p?f in p?p[f]:p.document.documentElement[d]:b[d];
p?p.scrollTo(n?j(p).scrollLeft():m,n?m:j(p).scrollTop()):b[d]=m
},b,d,arguments.length,null)
}
});
j.each({
Height:"height",Width:"width"
},function(b,f){
j.each({
padding:"inner"+
b,content:f,"":"outer"+b
},function(n,d){
j.fn[d]=function(d,m){
var p=arguments.length&&(n||"boolean"!=typeof d),e=n||(!0===d||!0===m?"margin":"border");
return j.access(this,function(f,n,d){
var m;
return j.isWindow(f)?f.document.documentElement["client"+b]:9===f.nodeType?(m=f.documentElement,Math.max(f.body["scroll"+b],m["scroll"+b],f.body["offset"+b],m["offset"+b],m["client"+b])):d===c?j.css(f,n,d,e):j.style(f,n,d,e)
},f,p?d:c,p,null)
}
})
});
b.jQuery=b.$=j;
"function"==typeof define&&define.amd&&define.amd.jQuery&&
define("jquery",[],function(){
return j
})
})(window);

var portraitMode=!1,mobilePortraitWidth=480,mobilePortraitHeight=640,mobileLandscapeWidth=640,mobileLandscapeHeight=480,mobileWidth=portraitMode?mobilePortraitWidth:mobileLandscapeWidth,mobileHeight=portraitMode?mobilePortraitHeight:mobileLandscapeHeight,desktopWidth=640,desktopHeight=480,w,h,multiplier,destW,destH,dynamicClickableEntityDivs={

},coreDivsToResize=["game","play","orientate"],advancedDivsToResize={
MobileAdInGamePreroll:{
"box-width":_SETTINGS.Ad.Mobile.Preroll.Width+2,"box-height":_SETTINGS.Ad.Mobile.Preroll.Height+
20
},MobileAdInGameEnd:{
"box-width":_SETTINGS.Ad.Mobile.End.Width+2,"box-height":_SETTINGS.Ad.Mobile.End.Height+20
},MobileAdInGamePreroll2:{
"box-width":_SETTINGS.Ad.Mobile.Preroll.Width+2,"box-height":_SETTINGS.Ad.Mobile.Preroll.Height+20
},MobileAdInGameEnd2:{
"box-width":_SETTINGS.Ad.Mobile.End.Width+2,"box-height":_SETTINGS.Ad.Mobile.End.Height+20
},MobileAdInGamePreroll3:{
"box-width":_SETTINGS.Ad.Mobile.Preroll.Width+2,"box-height":_SETTINGS.Ad.Mobile.Preroll.Height+20
},MobileAdInGameEnd3:{
"box-width":_SETTINGS.Ad.Mobile.End.Width+
2,"box-height":_SETTINGS.Ad.Mobile.End.Height+20
}
};

function adjustLayers(b){
for(i=0;
i<coreDivsToResize.length;
i++)ig.ua.mobile?($("#"+coreDivsToResize[i]).width(w),$("#"+coreDivsToResize[i]).height(h)):($("#"+coreDivsToResize[i]).width(destW),$("#"+coreDivsToResize[i]).height(destH),$("#"+coreDivsToResize[i]).css("left",b?0:w/2-destW/2));
for(key in advancedDivsToResize)try{
$("#"+key).width(w),$("#"+key).height(h),$("#"+key+"-Box").css("left",(w-advancedDivsToResize[key]["box-width"])/2),$("#"+key+"-Box").css("top",(h-advancedDivsToResize[key]["box-height"])/
2)
}catch(c){
console.log(c)
}$("#ajaxbar").width(w);
$("#ajaxbar").height(h)
}
function sizeHandler(){
$("#game")&&(w=window.innerWidth,h=window.innerHeight,ig.ua.mobile?(multiplier=Math.min(h/mobileHeight,w/mobileWidth),destW=mobileWidth*multiplier,destH=mobileHeight*multiplier):(multiplier=Math.min(h/desktopHeight,w/desktopWidth),destW=desktopWidth*multiplier,destH=desktopHeight*multiplier),widthRatio=window.innerWidth/mobileWidth,heightRatio=window.innerHeight/mobileHeight,adjustLayers(),window.scrollTo(0,1))
}
function orientationHandler(){
console.log("changing orientation ...");
ig.ua.mobile&&((portraitMode?window.innerHeight<window.innerWidth:window.innerHeight>window.innerWidth)?($("#orientate").show(),$("#game").hide()):($("#orientate").hide(),$("#game").show()));
sizeHandler()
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
}window.addEventListener("resize",function(){
orientationHandler()
},!1);
window.addEventListener("orientationchange",function(){
orientationHandler()
},!1);

"true"===getQueryVariable("webview")?($(window).focus(function(){
ig.game&&ig.game.resumeGame();
ig.game&&ig.game.unmute(!0)
}),$(window).blur(function(){
ig.game&&ig.game.pauseGame();
ig.game&&ig.game.mute(!0)
})):(window.onfocus=function(){
ig.game&&ig.game.resumeGame();
ig.game&&ig.game.unmute(!0)
},window.onblur=function(){
ig.game&&ig.game.pauseGame();
ig.game&&ig.game.mute(!0)
});
document.ontouchmove=function(){
window.scrollTo(0,1)
};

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
var g=function(c){
b.__addToManager(c)
};

this.context.addEventListener("canplaythrough",g,!0);
window.setTimeout(function(){
b.context.removeEventListener("canplaythrough",g,!0);
g("timeout")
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
var c,d=this.settings.flashMediaElement,e,g={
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
g.movie=d+"?x="+(Date.now?Date.now():+new Date);
g.flashvars=b.join("&amp;
");
for(e in g)b=document.createElement("param"),b.setAttribute("name",e),b.setAttribute("value",g[e]),l.appendChild(b);
c.outerHTML=l.outerHTML;
this.context=document.getElementById("jukebox-flashstream-"+this.id)
}else{
c=
document.createElement("embed");
c.id="jukebox-flashstream-"+this.id;
c.setAttribute("type","application/x-shockwave-flash");
c.setAttribute("width","100");
c.setAttribute("height","100");
g.play=!1;
g.loop=!1;
g.src=d+"?x="+(Date.now?Date.now():+new Date);
for(e in g)c.setAttribute(e,g[e]);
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
for(var g in d)if(e>=d[g].start&&e<=
d[g].end){
b=g;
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
d,e,g=0,l=c.length;
g<l;
g++)if(e=c[g].e,c[g].m.length&&"object"===typeof c[g].m)for(var s=0,q=c[g].m.length;
s<q;
s++)if(d=c[g].m[s],""!==b.canPlayType(d)){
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
}catch(t){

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
for(var g in c)d[g]=c[g];
d.autoplay=!1;
g=new jukebox.Player(d,b);
g.isClone=!0;
g.wasReady=!1;
return this.__clones[g.id]=g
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
var e=b[c],g=e.match(/\.([^\.]*)$/)[1];

if(g&&this.codecs[g])return e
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
function b(b,g,l,s){
try{
var q=window.XDomainRequest?new XDomainRequest:new XMLHttpRequest,t;
switch(b){
case "single-metric-write":t=c+"/metric/write/"+d+"/"+g+"/"+l;
break;
case "single-metric-read":t=c+"/metric/read/single/"+d+"/"+g;
break;
case "multi-metric-write":t=c+"/metric/write";
break;
case "multi-metric-read":t=c+"/metric/read/multi/"+d+"?"+g;
break;
case "leaderboard-read":t=c+"/leaderboard/read/"+d+"?"+g;
break;
case "leaderboard-write":break;
default:console.log("no mode found")
}q.onerror=
function(){
console.log(q.responseText)
};
q.onload=function(){
var b=JSON.parse(q.responseText);
s?(console.log("passing to callback ..."),s(b)):console.log(b)
};
window.XDomainRequest?q.open("GET",t):q.open("GET",t,!0);
q.send()
}catch(B){
console.log(B)
}
}var c=(9<ie?"http://":"https://")+"marketjs-gamecenter.appspot.com",d="";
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
var g={

};
g.data=JSON.stringify(b);
g.game_key=d;
try{
$.post(c+"/metric/write",g,function(b){
console.log("Response: "+b)
})
}catch(l){
console.log(l)
}
},Read:function(c,d,l){
var s="";
for(i=0;
i<c.length;
i++)s+="metric_name=",s+=c[i],i!=c.length-1&&(s+="&");
s+=l?"&rank_ascending=yes":"&rank_ascending=no";
console.log(s);
b("multi-metric-read",s,0,d)
}
};
MarketJS.Player={

};
MarketJS.Player.Read={
Leaderboard:function(b,g,l){
b=c+"/read/player/game/leaderboard/"+b+"/"+g+
"/"+d;
g={

};
try{
$.get(b,g,l,"json")
}catch(s){
console.log(s)
}
}
};
MarketJS.Login={
Basic:function(b,g){
var l={

};
l.game_key=d;
l.login_method="basic";
for(var s in b)l[s]=b[s];
console.log("login payload:",l);
try{
$.post(c+"/login",l,g)
}catch(q){
console.log(q)
}
}
};
MarketJS.Leaderboard={
Write:function(b,g,l,s){
var q={

};
q.game_key=d;
q.player_key=b;
q.metric_name=g;
q.metric_value=l;
q.cumulative=s?"true":"false";
try{
$.post(c+"/write/leaderboard",q,function(b){
console.log("Response: "+b)
})
}catch(t){
console.log(t)
}
},
Read:function(c,d,l,s){
c="metric_name="+c+(d?"&rank_ascending=yes":"&rank_ascending=no");
c+="&metric_count=";
c+=l;
b("leaderboard-read",c,0,s)
}
};
MarketJS.Platform={
Read:function(){
var b=/iPhone/i.test(navigator.userAgent),c=/iPad/i.test(navigator.userAgent),d=/android/i.test(navigator.userAgent),s=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i.test(navigator.userAgent);
return b?"iPhone":c?"iPad":d?"Android":s?"WebView":"Web"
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
g.lastIndex=0;
return g.test(b)?'"'+b.replace(g,function(b){
var c=q[b];
return"string"===typeof c?c:"\\u"+("0000"+b.charCodeAt(0).toString(16)).slice(-4)
})+'"':'"'+b+'"'
}function d(b,e){
var g,q,z,O,N=l,v,H=e[b];
H&&"object"===typeof H&&"function"===typeof H.toJSON&&(H=H.toJSON(b));
"function"===typeof t&&(H=t.call(e,b,H));
switch(typeof H){
case "string":return c(H);
case "number":return isFinite(H)?String(H):"null";
case "boolean":case "null":return String(H);

case "object":if(!H)return"null";
l+=s;
v=[];
if("[object Array]"===Object.prototype.toString.apply(H)){
O=H.length;
for(g=0;
g<O;
g+=1)v[g]=d(g,H)||"null";
z=0===v.length?"[]":l?"[\n"+l+v.join(",\n"+l)+"\n"+N+"]":"["+v.join(",")+"]";
l=N;
return z
}if(t&&"object"===typeof t){
O=t.length;
for(g=0;
g<O;
g+=1)q=t[g],"string"===typeof q&&(z=d(q,H))&&v.push(c(q)+(l?": ":":")+z)
}else for(q in H)Object.hasOwnProperty.call(H,q)&&(z=d(q,H))&&v.push(c(q)+(l?": ":":")+z);
z=0===v.length?"{

}":l?"{
\n"+l+v.join(",\n"+l)+"\n"+
N+"
}":"{
"+v.join(",")+"
}";
l=N;
return z
}
}"function"!==typeof Date.prototype.toJSON&&(Date.prototype.toJSON=function(){
return isFinite(this.valueOf())?this.getUTCFullYear()+"-"+b(this.getUTCMonth()+1)+"-"+b(this.getUTCDate())+"T"+b(this.getUTCHours())+":"+b(this.getUTCMinutes())+":"+b(this.getUTCSeconds())+"Z":null
},String.prototype.toJSON=Number.prototype.toJSON=Boolean.prototype.toJSON=function(){
return this.valueOf()
});
var e=/[\u0000\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,
g=/[\\\"\x00-\x1f\x7f-\x9f\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,l,s,q={
"\b":"\\b","\t":"\\t","\n":"\\n","\f":"\\f","\r":"\\r",'"':'\\"',"\\":"\\\\"
},t;
"function"!==typeof JSON.stringify&&(JSON.stringify=function(b,c,e){
var g;
s=l="";
if("number"===typeof e)for(g=0;
g<e;
g+=1)s+=" ";
else"string"===typeof e&&(s=e);
if((t=c)&&"function"!==typeof c&&("object"!==typeof c||"number"!==typeof c.length))throw Error("JSON.stringify");
return d("",{
"":b
})
});

"function"!==typeof JSON.parse&&(JSON.parse=function(b,c){
function d(b,e){
var g,q,l=b[e];
if(l&&"object"===typeof l)for(g in l)Object.hasOwnProperty.call(l,g)&&(q=d(l,g),void 0!==q?l[g]=q:delete l[g]);
return c.call(b,e,l)
}var g;
b=String(b);
e.lastIndex=0;
e.test(b)&&(b=b.replace(e,function(b){
return"\\u"+("0000"+b.charCodeAt(0).toString(16)).slice(-4)
}));
if(/^[\],:{

}\s]*$/.test(b.replace(/\\(?:["\\\/bfnrt]|u[0-9a-fA-F]{
4
})/g,"@").replace(/"[^"\\\n\r]*"|true|false|null|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?/g,
"]").replace(/(?:^|:|,)(?:\s*\[)+/g,"")))return g=eval("("+b+")"),"function"===typeof c?d({
"":g
},""):g;
throw new SyntaxError("JSON.parse");

})
})();

(function(){
var b={

},c=null,d=!0,e=!1;
if("undefined"!==typeof AudioContext)c=new AudioContext;
else if("undefined"!==typeof webkitAudioContext)c=new webkitAudioContext;
else if("undefined"!==typeof Audio){
d=!1;
try{
new Audio
}catch(g){
e=!0
}
}else d=!1,e=!0;
if(d){
var l="undefined"===typeof c.createGain?c.createGainNode():c.createGain();
l.gain.value=1;
l.connect(c.destination)
}var s=function(){
this._volume=1;
this._muted=!1;
this.usingWebAudio=d;
this.noAudio=e;
this._howls=[]
};
s.prototype={
volume:function(b){
b=
parseFloat(b);
if(0<=b&&1>=b){
this._volume=b;
d&&(l.gain.value=b);
for(var c in this._howls)if(this._howls.hasOwnProperty(c)&&!1===this._howls[c]._webAudio)for(b=0;
b<this._howls[c]._audioNode.length;
b++)this._howls[c]._audioNode[b].volume=this._howls[c]._volume*this._volume;
return this
}return d?l.gain.value:this._volume
},mute:function(){
this._setMuted(!0);
return this
},unmute:function(){
this._setMuted(!1);
return this
},_setMuted:function(b){
this._muted=b;
d&&(l.gain.value=b?0:this._volume);
for(var c in this._howls)if(this._howls.hasOwnProperty(c)&&
!1===this._howls[c]._webAudio)for(var e=0;
e<this._howls[c]._audioNode.length;
e++)this._howls[c]._audioNode[e].muted=b
}
};
var q=new s,s=null;
if(!e)var s=new Audio,t={
mp3:!!s.canPlayType("audio/mpeg;
").replace(/^no$/,""),opus:!!s.canPlayType('audio/ogg;
 codecs="opus"').replace(/^no$/,""),ogg:!!s.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),wav:!!s.canPlayType('audio/wav;
 codecs="1"').replace(/^no$/,""),m4a:!!(s.canPlayType("audio/x-m4a;
")||s.canPlayType("audio/aac;
")).replace(/^no$/,
""),mp4:!!(s.canPlayType("audio/x-mp4;
")||s.canPlayType("audio/aac;
")).replace(/^no$/,""),weba:!!s.canPlayType('audio/webm;
 codecs="vorbis"').replace(/^no$/,"")
};
var B=function(b){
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
q._howls.push(this);
this.load()
};
B.prototype={
load:function(){
var d=this,g=null;
if(!e){
for(var l=0;
l<d._urls.length;
l++){
var s,B;
if(d._format)s=d._format;
else if(B=d._urls[l].toLowerCase().split("?")[0],s=
(s=B.match(/.+\.([^?]+)(\?|$)/))&&2<=s.length?s:B.match(/data\:audio\/([^?]+);
/))s=s[1];
else{
d.on("loaderror");
return
}if(t[s]){
g=d._urls[l];
break
}
}if(g){
d._src=g;
if(d._webAudio){
var v=g;
if(v in b)d._duration=b[v].duration,C(d);
else{
var H=new XMLHttpRequest;
H.open("GET",v,!0);
H.responseType="arraybuffer";
H.onload=function(){
c.decodeAudioData(H.response,function(c){
c&&(b[v]=c,C(d,c))
},function(){
d.on("loaderror")
})
};
H.onerror=function(){
d._webAudio&&(d._buffer=!0,d._webAudio=!1,d._audioNode=[],delete d._gainNode,
d.load())
};
try{
H.send()
}catch(K){
H.onerror()
}
}
}else{
var P=new Audio;
d._audioNode.push(P);
P.src=g;
P._pos=0;
P.preload="auto";
P.volume=q._muted?0:d._volume*q.volume();
b[g]=d;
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
},play:function(d,e){
var g=this;
"function"===typeof d&&(e=d);
if(!d||"function"===typeof d)d="_default";
if(!g._loaded)return g.on("load",function(){
g.play(d,e)
}),g;
if(!g._sprite[d])return"function"===typeof e&&e(),g;
g._inactiveNode(function(l){
l._sprite=d;
var t=0<l._pos?l._pos:g._sprite[d][0]/1E3,v=g._sprite[d][1]/1E3-l._pos,H=!(!g._loop&&!g._sprite[d][2]),K="string"===typeof e?e:
Math.round(Date.now()*Math.random())+"",s,B={
id:K,sprite:d,loop:H
};
s=setTimeout(function(){
!g._webAudio&&H&&g.stop(B.id,B.timer).play(d,B.id);
g._webAudio&&!H&&(g._nodeById(B.id).paused=!0,g._nodeById(B.id)._pos=0);
!g._webAudio&&!H&&g.stop(B.id,B.timer);
g.on("end",K)
},1E3*v);
g._onendTimer.push(s);
B.timer=g._onendTimer[g._onendTimer.length-1];
if(g._webAudio){
s=g._sprite[d][0]/1E3;
var C=g._sprite[d][1]/1E3;
l.id=K;
l.paused=!1;
s=[H,s,C];
C=g._nodeById(K);
C.bufferSource=c.createBufferSource();
C.bufferSource.buffer=
b[g._src];
C.bufferSource.connect(C.panner);
C.bufferSource.loop=s[0];
s[0]&&(C.bufferSource.loopStart=s[1],C.bufferSource.loopEnd=s[1]+s[2]);
C.bufferSource.playbackRate.value=g._rate;
g._playStart=c.currentTime;
l.gain.value=g._volume;
"undefined"===typeof l.bufferSource.start?l.bufferSource.noteGrainOn(0,t,v):l.bufferSource.start(0,t,v)
}else if(4===l.readyState)l.id=K,l.currentTime=t,l.muted=q._muted,l.volume=g._volume*q.volume(),setTimeout(function(){
l.play()
},0);
else{
g._clearEndTimer(s);
var I=d,X=e,
Q=function(){
g.play(I,X);
l.removeEventListener("canplaythrough",Q,!1)
};
l.addEventListener("canplaythrough",Q,!1);
return g
}g.on("play");
"function"===typeof e&&e(K);
return g
});
return g
},pause:function(b,c){
var d=this;
if(!d._loaded)return d.on("play",function(){
d.pause(b)
}),d;
d._clearEndTimer(c||0);
var e=b?d._nodeById(b):d._activeNode();
if(e)if(e._pos=d.pos(null,b),d._webAudio){
if(!e.bufferSource||e.paused)return d;
e.paused=!0;
"undefined"===typeof e.bufferSource.stop?e.bufferSource.noteOff(0):e.bufferSource.stop(0)
}else e.pause();

d.on("pause");
return d
},stop:function(b,c){
var d=this;
if(!d._loaded)return d.on("play",function(){
d.stop(b)
}),d;
d._clearEndTimer(c||0);
var e=b?d._nodeById(b):d._activeNode();
if(e)if(e._pos=0,d._webAudio){
if(!e.bufferSource||e.paused)return d;
e.paused=!0;
"undefined"===typeof e.bufferSource.stop?e.bufferSource.noteOff(0):e.bufferSource.stop(0)
}else e.pause(),e.currentTime=0;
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
var e=c?d._nodeById(c):d._activeNode();
e&&(d._webAudio?e.gain.value=b:e.volume=b*q.volume());
return d
}return d._volume
},
loop:function(b){
return"boolean"===typeof b?(this._loop=b,this):this._loop
},sprite:function(b){
return"object"===typeof b?(this._sprite=b,this):this._sprite
},pos:function(b,d){
var e=this;
if(!e._loaded)return e.on("load",function(){
e.pos(b)
}),"number"===typeof b?e:e._pos||0;
b=parseFloat(b);
var g=d?e._nodeById(d):e._activeNode();
if(g)return 0<=b?(e.pause(d),g._pos=b,e.play(g._sprite,d),e):e._webAudio?g._pos+(c.currentTime-e._playStart):g.currentTime;
if(0<=b)return e;
for(g=0;
g<e._audioNode.length;
g++)if(e._audioNode[g].paused&&
4===e._audioNode[g].readyState)return e._webAudio?e._audioNode[g]._pos:e._audioNode[g].currentTime
},pos3d:function(b,c,d,e){
var g=this;
c="undefined"===typeof c||!c?0:c;
d="undefined"===typeof d||!d?-0.5:d;
if(!g._loaded)return g.on("play",function(){
g.pos3d(b,c,d,e)
}),g;
if(0<=b||0>b){
if(g._webAudio){
var q=e?g._nodeById(e):g._activeNode();
q&&(g._pos3d=[b,c,d],q.panner.setPosition(b,c,d))
}
}else return g._pos3d;
return g
},fade:function(b,c,d,e,g){
var q=this,l=Math.abs(b-c),t=b>c?"down":"up",l=l/0.01,s=
d/l;
if(!q._loaded)return q.on("load",function(){
q.fade(b,c,d,e,g)
}),q;
q.volume(b,g);
for(var B=1;
B<=l;
B++)(function(){
var b=Math.round(1E3*(q._volume+("up"===t?0.01:-0.01)*B))/1E3;
setTimeout(function(){
q.volume(b,g);
b===c&&e&&e()
},s*B)
})()
},fadeIn:function(b,c,d){
return this.volume(0).play().fade(0,b,c,d)
},fadeOut:function(b,c,d,e){
var g=this;
return g.fade(g._volume,b,c,function(){
d&&d();
g.pause(e);
g.on("end")
},e)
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
var e;
this._webAudio?(e=this._setupAudioNode(),b(e)):(this.load(),e=this._audioNode[this._audioNode.length-
1],e.addEventListener("loadedmetadata",function(){
b(e)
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
b[d].connect(l);
b[d].panner=c.createPanner();
b[d].panner.setPosition(this._pos3d[0],this._pos3d[1],this._pos3d[2]);
b[d].panner.connect(b[d]);
return b[d]
},on:function(b,c){
var d=this["_on"+b];
if("function"===typeof c)d.push(c);
else for(var e=0;
e<d.length;
e++)c?d[e].call(this,c):d[e].call(this);
return this
},off:function(b,
c){
for(var d=this["_on"+b],e=c.toString(),g=0;
g<d.length;
g++)if(e===d[g].toString()){
d.splice(g,1);
break
}return this
},unload:function(){
for(var c=this._audioNode,d=0;
d<this._audioNode.length;
d++)c[d].paused||this.stop(c[d].id),this._webAudio?c[d].disconnect(0):c[d].src="";
c=q._howls.indexOf(this);
null!==c&&0<=c&&q._howls.splice(c,1);
delete b[this._src]
}
};
if(d)var C=function(b,c){
b._duration=c?c.duration:b._duration;
0===Object.getOwnPropertyNames(b._sprite).length&&(b._sprite={
_default:[0,1E3*b._duration]
});

b._loaded||(b._loaded=!0,b.on("load"));
b._autoplay&&b.play()
};
"function"===typeof define&&define.amd&&define(function(){
return{
Howler:q,Howl:B
}
});
"undefined"!==typeof exports&&(exports.Howler=q,exports.Howl=B);
window.Howler=q;
window.Howl=B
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
for(var b=!1,c=0;
c<ig._loadQueue.length;
c++){
for(var d=ig._loadQueue[c],e=!0,g=0;
g<d.requires.length;
g++){
var q=d.requires[g];
ig.modules[q]?ig.modules[q].loaded||(e=!1):
(e=!1,ig._loadScript(q,d.name))
}e&&d.body&&(ig._loadQueue.splice(c,1),d.loaded=!0,d.body(),b=!0,c--)
}if(b)ig._execModules();
else if(!ig.baked&&0==ig._waitForOnload&&0!=ig._loadQueue.length){
b=[];
for(c=0;
c<ig._loadQueue.length;
c++){
e=[];
q=ig._loadQueue[c].requires;
for(g=0;
g<q.length;
g++)d=ig.modules[q[g]],(!d||!d.loaded)&&e.push(q[g]);
b.push(ig._loadQueue[c].name+" (requires: "+e.join(", ")+")")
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
ig.ua.mobile=ig.ua.iOS||ig.ua.android||
ig.ua.iOS6
},_initDOMReady:function(){
ig.modules["dom.ready"]?ig._execModules():(ig._boot(),ig.modules["dom.ready"]={
requires:[],loaded:!1,body:null
},ig._waitForOnload++,"complete"===document.readyState?ig._DOMReady():(document.addEventListener("DOMContentLoaded",ig._DOMReady,!1),b.addEventListener("load",ig._DOMReady,!1)))
}
};
for(var c=["ms","moz","webkit","o"],d=0;
d<c.length&&!b.requestAnimationFrame;
d++)b.requestAnimationFrame=b[c[d]+"RequestAnimationFrame"];
if(b.requestAnimationFrame){
var e=1,g=
{

};
b.ig.setAnimation=function(c,d){
var q=e++;
g[q]=!0;
var l=function(){
g[q]&&(b.requestAnimationFrame(l,d),c())
};
b.requestAnimationFrame(l,d);
return q
};
b.ig.clearAnimation=function(b){
delete g[b]
}
}else b.ig.setAnimation=function(c){
return b.setInterval(c,1E3/60)
},b.ig.clearAnimation=function(c){
b.clearInterval(c)
};
var l=!1,s=/xyz/.test(function(){
xyz
})?/\bparent\b/:/.*/;
b.ig.Class=function(){

};
var q=function(b){
var c=this.prototype,d={

},e;
for(e in b)"function"==typeof b[e]&&"function"==typeof c[e]&&
s.test(b[e])?(d[e]=c[e],c[e]=function(b,c){
return function(){
var e=this.parent;
this.parent=d[b];
var g=c.apply(this,arguments);
this.parent=e;
return g
}
}(e,b[e])):c[e]=b[e]
};
b.ig.Class.extend=function(c){
function d(){
if(!l){
if(this.staticInstantiate){
var b=this.staticInstantiate.apply(this,arguments);
if(b)return b
}for(var c in this)"object"==typeof this[c]&&(this[c]=ig.copy(this[c]));
this.init&&this.init.apply(this,arguments)
}return this
}var e=this.prototype;
l=!0;
var g=new this;
l=!1;
for(var y in c)g[y]=
"function"==typeof c[y]&&"function"==typeof e[y]&&s.test(c[y])?function(b,c){
return function(){
var d=this.parent;
this.parent=e[b];
var g=c.apply(this,arguments);
this.parent=d;
return g
}
}(y,c[y]):c[y];
d.prototype=g;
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
var e=e.getImageData(0,0,this.width,this.height),g=ig.$new("canvas");
g.width=c;
g.height=d;
for(var l=g.getContext("2d"),s=l.getImageData(0,0,c,d),q=0;
q<d;
q++)for(var t=0;
t<c;
t++){
var B=4*(Math.floor(q/b)*this.width+Math.floor(t/b)),C=4*(q*c+t);
s.data[C]=e.data[B];
s.data[C+1]=e.data[B+1];
s.data[C+2]=e.data[B+2];
s.data[C+3]=e.data[B+3]
}l.putImageData(s,0,0);
this.data=
g
},draw:function(b,c,d,e,g,l){
if(this.loaded){
var s=ig.system.scale;
g=(g?g:this.width)*s;
l=(l?l:this.height)*s;
ig.system.context.drawImage(this.data,d?d*s:0,e?e*s:0,g,l,ig.system.getDrawPos(b),ig.system.getDrawPos(c),g,l);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,e,g,l,s){
g=g?g:e;
if(this.loaded&&!(e>this.width||g>this.height)){
var q=ig.system.scale,t=Math.floor(e*q),B=Math.floor(g*q),C=l?-1:1,F=s?-1:1;
if(l||s)ig.system.context.save(),ig.system.context.scale(C,F);
ig.system.context.drawImage(this.data,
Math.floor(d*e)%this.width*q,Math.floor(d*e/this.width)*g*q,t,B,ig.system.getDrawPos(b)*C-(l?t:0),ig.system.getDrawPos(c)*F-(s?B:0),t,B);
(l||s)&&ig.system.context.restore();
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
for(var g=this.height+this.lineSpacing,l=0;
l<b.length;
l++)this.draw(b[l],c,d+l*g,e)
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
var e=ig.system.scale,g=this.widthMap[b]*e,l=(this.height-2)*e;
ig.system.context.drawImage(this.data,this.indices[b]*e,0,g,l,ig.system.getDrawPos(c),ig.system.getDrawPos(d),g,l);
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
for(var c=c.getImageData(0,b.height-1,b.width,1),d=0,e=0,g=0;
g<b.width;
g++){
var l=4*g+3;
0!=c.data[l]?e++:0==c.data[l]&&e&&(this.widthMap.push(e),this.indices.push(g-e),d++,e=0)
}this.widthMap.push(e);
this.indices.push(g-e)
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
var g=new Audio(e);
g.load();

this.clips[b].push(g)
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
c++)g=new Audio(e),g.load(),this.clips[b].push(g);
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
fps:30,width:320,height:240,realWidth:320,realHeight:240,scale:1,tick:0,animationId:0,newGameClass:null,running:!1,delegate:null,clock:null,canvas:null,context:null,init:function(b,c,d,e,g){
this.fps=c;
this.clock=new ig.Timer;
this.canvas=ig.$(b);
this.resize(d,e,g);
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
ig.ua.mobile?(ig.system.canvas.addEventListener("touchstart",this.keydown.bind(this),!1),ig.system.canvas.addEventListener("touchend",this.keyup.bind(this),!1),ig.system.canvas.addEventListener("touchmove",this.mousemove.bind(this),!1)):(ig.system.canvas.addEventListener("mousedown",
this.keydown.bind(this),!1),ig.system.canvas.addEventListener("mouseup",this.keyup.bind(this),!1),ig.system.canvas.addEventListener("mousemove",this.mousemove.bind(this),!1))
}
},initKeyboard:function(){
this.isUsingKeyboard||(this.isUsingKeyboard=!0,window.addEventListener("keydown",this.keydown.bind(this),!1),window.addEventListener("keyup",this.keyup.bind(this),!1))
},initAccelerometer:function(){
this.isUsingAccelerometer||window.addEventListener("devicemotion",this.devicemotion.bind(this),!1)
},mousewheel:function(b){
var c=
this.bindings[0<(b.wheelDelta?b.wheelDelta:-1*b.detail)?ig.KEY.MWHEEL_UP:ig.KEY.MWHEEL_DOWN];
c&&(this.actions[c]=!0,this.presses[c]=!0,this.delayedKeyup[c]=!0,b.stopPropagation(),b.preventDefault())
},mousemove:function(b){
for(var c=ig.system.canvas,d=0,e=0;
null!=c;
)d+=c.offsetLeft,e+=c.offsetTop,c=c.offsetParent;
var c=b.pageX,g=b.pageY;
b.touches&&(c=b.touches[0].clientX,g=b.touches[0].clientY);
this.mouse.x=(c-d)/ig.system.scale;
this.mouse.y=(g-e)/ig.system.scale
},contextmenu:function(b){
this.bindings[ig.KEY.MOUSE2]&&
(b.stopPropagation(),b.preventDefault())
},keydown:function(b){
if("text"!=b.target.type){
var c="keydown"==b.type?b.keyCode:2==b.button?ig.KEY.MOUSE2:ig.KEY.MOUSE1;
("touchstart"==b.type||"mousedown"==b.type)&&this.mousemove(b);
if(c=this.bindings[c])this.actions[c]=!0,this.locks[c]||(this.presses[c]=!0,this.locks[c]=!0),b.stopPropagation(),b.preventDefault()
}
},keyup:function(b){
if("text"!=b.target.type){
var c=this.bindings["keyup"==b.type?b.keyCode:2==b.button?ig.KEY.MOUSE2:ig.KEY.MOUSE1];
c&&(this.delayedKeyup[c]=
!0,b.stopPropagation(),b.preventDefault())
}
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
},!1)
},unbind:function(b){
this.delayedKeyup[this.bindings[b]]=!0;
this.bindings[b]=null
},unbindAll:function(){
this.bindings={

};
this.actions=
{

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
ig.main=function(b,c,d,e,g,l,s){
ig.system=new ig.System(b,d,e,g,l||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
(new (s||ig.Loader)(c,ig.resources)).load()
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
var g=0;
d==b&&Math.abs(d.vel.y-c.vel.y)<d.minBounceVelocity&&(d.standing=!0,g=c.vel.x*ig.system.tick);
b=ig.game.collisionMap.trace(d.pos.x,d.pos.y,g,d==b?-e:e,d.size.x,d.size.y);
d.pos.y=b.pos.y;
d.pos.x=b.pos.x
}else ig.game.gravity&&(c.standing||0<b.vel.y)?(d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,0,-(b.pos.y+b.size.y-c.pos.y),b.size.x,b.size.y),b.pos.y=d.pos.y,0<b.bounciness&&b.vel.y>b.minBounceVelocity?b.vel.y*=-b.bounciness:(b.standing=!0,b.vel.y=0)):(d=
(b.vel.y-c.vel.y)/2,b.vel.y=-d,c.vel.y=d,g=c.vel.x*ig.system.tick,d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,g,-e/2,b.size.x,b.size.y),b.pos.y=d.pos.y,b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,0,e/2,c.size.x,c.size.y),c.pos.y=b.pos.y)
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
lastSlope:1,tiledef:null,init:function(b,c,g){
this.parent(b,c);
this.tiledef=g||ig.CollisionMap.defaultTileDef;
for(var l in this.tiledef)l|0>this.lastSlope&&(this.lastSlope=l|0)
},trace:function(b,c,g,l,s,q){
var t={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},B=Math.ceil(Math.max(Math.abs(g),Math.abs(l))/this.tilesize);
if(1<B)for(var C=g/B,F=l/B,y=0;
y<B&&(C||F)&&!(this._traceStep(t,
b,c,C,F,s,q,g,l,y),b=t.pos.x,c=t.pos.y,t.collision.x&&(g=C=0),t.collision.y&&(l=F=0),t.collision.slope);
y++);
else this._traceStep(t,b,c,g,l,s,q,g,l,0);
return t
},_traceStep:function(b,c,g,l,s,q,t,B,C,F){
b.pos.x+=l;
b.pos.y+=s;
var y=0;
if(l){
var z=0<l?q:0,O=0>l?this.tilesize:0,y=Math.max(Math.floor(g/this.tilesize),0),N=Math.min(Math.ceil((g+t)/this.tilesize),this.height);
l=Math.floor((b.pos.x+z)/this.tilesize);
var v=Math.floor((c+z)/this.tilesize);
if(0<F||l==v||0>v||v>=this.width)v=-1;
if(0<=l&&l<this.width)for(var H=
y;
H<N&&!(-1!=v&&(y=this.data[H][v],1<y&&y<=this.lastSlope&&this._checkTileDef(b,y,c,g,B,C,q,t,v,H)));
H++)if(y=this.data[H][l],1==y||y>this.lastSlope||1<y&&this._checkTileDef(b,y,c,g,B,C,q,t,l,H)){
if(1<y&&y<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=y;
c=b.pos.x=l*this.tilesize-z+O;
B=0;
break
}
}if(s){
z=0<s?t:0;
s=0>s?this.tilesize:0;
y=Math.max(Math.floor(b.pos.x/this.tilesize),0);
O=Math.min(Math.ceil((b.pos.x+q)/this.tilesize),this.width);
H=Math.floor((b.pos.y+z)/this.tilesize);

N=Math.floor((g+z)/this.tilesize);
if(0<F||H==N||0>N||N>=this.height)N=-1;
if(0<=H&&H<this.height)for(l=y;
l<O&&!(-1!=N&&(y=this.data[N][l],1<y&&y<=this.lastSlope&&this._checkTileDef(b,y,c,g,B,C,q,t,l,N)));
l++)if(y=this.data[H][l],1==y||y>this.lastSlope||1<y&&this._checkTileDef(b,y,c,g,B,C,q,t,l,H)){
if(1<y&&y<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=y;
b.pos.y=H*this.tilesize-z+s;
break
}
}
},_checkTileDef:function(b,c,g,l,s,q,t,B,C,F){
var y=this.tiledef[c];
if(!y)return!1;
c=(y[2]-
y[0])*this.tilesize;
var z=(y[3]-y[1])*this.tilesize,O=y[4];
t=g+s+(0>z?t:0)-(C+y[0])*this.tilesize;
B=l+q+(0<c?B:0)-(F+y[1])*this.tilesize;
if(0<c*B-z*t){
if(0>s*-z+q*c)return O;
C=Math.sqrt(c*c+z*z);
F=z/C;
C=-c/C;
var N=t*F+B*C,y=F*N,N=C*N;
if(y*y+N*N>=s*s+q*q)return O||0.5>c*(B-q)-z*(t-s);
b.pos.x=g+s-y;
b.pos.y=l+q-N;
b.collision.slope={
x:c,y:z,nx:F,ny:C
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
trace:function(b,c,g,l){
return{
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b+g,y:c+l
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
for(var g=0;
g<e;
g++){
this.preRenderedChunks[g]=[];
for(var l=0;
l<d;
l++)this.preRenderedChunks[g][l]=this.preRenderChunk(l,g,l==d-1?b-l*this.chunkSize:this.chunkSize,g==e-1?c-g*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,
c,d,e){
var g=d/this.tilesize/ig.system.scale+1,l=e/this.tilesize/ig.system.scale+1,s=b*this.chunkSize/ig.system.scale%this.tilesize,q=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var t=ig.$new("canvas");
t.width=d;
t.height=e;
d=ig.system.context;
ig.system.context=t.getContext("2d");
for(e=0;
e<g;
e++)for(var B=0;
B<l;
B++)if(e+b<this.width&&B+c<this.height){
var C=this.data[B+c][e+b];

C&&this.tiles.drawTile(e*this.tilesize-s,B*this.tilesize-q,C-1,this.tilesize)
}ig.system.context=d;
return t
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
this.repeat&&(b%=this.width*this.tilesize*ig.system.scale,c%=this.height*this.tilesize*ig.system.scale);
var d=Math.max(Math.floor(b/
this.chunkSize),0),e=Math.max(Math.floor(c/this.chunkSize),0),g=Math.ceil((b+ig.system.realWidth)/this.chunkSize),l=Math.ceil((c+ig.system.realHeight)/this.chunkSize),s=this.preRenderedChunks[0].length,q=this.preRenderedChunks.length;
this.repeat||(g=Math.min(g,s),l=Math.min(l,q));
for(var t=0;
e<l;
e++){
for(var B=0,C=d;
C<g;
C++){
var F=this.preRenderedChunks[e%q][C%s],y=-b+C*this.chunkSize-B,z=-c+e*this.chunkSize-t;
ig.system.context.drawImage(F,y,z);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle=
"#f0f",ig.system.context.strokeRect(y,z,this.chunkSize,this.chunkSize));
this.repeat&&F.width<this.chunkSize&&y+F.width<ig.system.realWidth&&(B=this.chunkSize-F.width,g++)
}this.repeat&&F.height<this.chunkSize&&z+F.height<ig.system.realHeight&&(t=this.chunkSize-F.height,l++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),e=(this.scroll.y/this.tilesize).toInt(),g=this.scroll.x%this.tilesize,l=this.scroll.y%this.tilesize,s=-g-this.tilesize,g=ig.system.width+this.tilesize-
g,q=ig.system.height+this.tilesize-l,t=-1,l=-l-this.tilesize;
l<q;
t++,l+=this.tilesize){
var B=t+e;
if(B>=this.height||0>B){
if(!this.repeat)continue;
B=0<B?B%this.height:(B+1)%this.height+this.height-1
}for(var C=-1,F=s;
F<g;
C++,F+=this.tilesize){
b=C+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=0<b?b%this.width:(b+1)%this.width+this.width-1
}if(b=this.data[B][b])(c=this.anims[b-1])?c.draw(F,l):this.tiles.drawTile(F,l,b-1,this.tilesize)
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
var g="string"===typeof b?ig.global[b]:b;
if(!g)throw"Can't spawn entity of type "+b;
b=new g(c,d,e||{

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
if(!(d.type==ig.Entity.TYPE.NONE&&d.checkAgainst==ig.Entity.TYPE.NONE&&d.collides==ig.Entity.COLLIDES.NEVER))for(var e=
{

},g=Math.floor(d.pos.y/this.cellSize),l=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,s=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,q=Math.floor(d.pos.x/this.cellSize);
q<l;
q++)for(var t=g;
t<s;
t++)if(b[q])if(b[q][t]){
for(var B=b[q][t],C=0;
C<B.length;
C++)d.touches(B[C])&&!e[B[C].id]&&(e[B[C].id]=!0,ig.Entity.checkPair(d,B[C]));
B.push(d)
}else b[q][t]=[d];
else b[q]={

},b[q][t]=[d]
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
var e=b.options[d];
c.addOption(new ig.DebugOption(e.name,e.object,e.property))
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
e=!1;
for(d=1;
d<this.panelMenu.childNodes.length;
d++){
var g=this.panelMenu.childNodes[d];
if(g.textContent>c.label){
this.panelMenu.insertBefore(b,g);
e=!0;
break
}
}e||this.panelMenu.appendChild(b)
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
},_debugDrawLine:function(b,c,d,e,g){
ig.system.context.strokeStyle=b;
ig.system.context.lineWidth=1;
ig.system.context.beginPath();
ig.system.context.moveTo(ig.system.getDrawPos(c-ig.game.screen.x),ig.system.getDrawPos(d-ig.game.screen.y));
ig.system.context.lineTo(ig.system.getDrawPos(e-ig.game.screen.x),ig.system.getDrawPos(g-ig.game.screen.y));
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
var c=this.maps[b],d=new ig.DebugPanel(b,"Layer "+b),e=new ig.$new("strong");
e.textContent=b+": "+c.tiles.path;
d.container.appendChild(e);
d.addOption(new ig.DebugOption("Enabled",c,"enabled"));
d.addOption(new ig.DebugOption("Pre Rendered",c,"preRender"));
d.addOption(new ig.DebugOption("Show Chunks",c,"debugChunks"));
this.generateMiniMap(d,c,b);
this.addPanel(d)
}
}
},generateMiniMap:function(b,c,d){
var e=ig.system.scale,g=ig.$new("canvas"),
l=g.getContext("2d"),s=c.tiles.width*e,q=c.tiles.height*e,t=s/c.tilesize;
l.drawImage(c.tiles.data,0,0,s,q,0,0,t,q/c.tilesize);
l=ig.$new("canvas");
l.width=c.width*e;
l.height=c.height*e;
var B=l.getContext("2d");
ig.game.clearColor&&(B.fillStyle=ig.game.clearColor,B.fillRect(0,0,s,q));
for(q=s=0;
q<c.width;
q++)for(var C=0;
C<c.height;
C++)(s=c.data[C][q])&&B.drawImage(g,Math.floor((s-1)*e%t),Math.floor((s-1)*e/t)*e,e,e,q*e,C*e,e,e);
g=ig.$new("div");
g.className="ig_debug_map_container";
g.style.width=c.width*
e+"px";
g.style.height=c.height*e+"px";
t=ig.$new("div");
t.className="ig_debug_map_screen";
t.style.width=ig.system.width/c.tilesize*e-2+"px";
t.style.height=ig.system.height/c.tilesize*e-2+"px";
this.mapScreens[d]=t;
g.appendChild(l);
g.appendChild(t);
b.container.appendChild(g)
},afterRun:function(){
for(var b=ig.system.scale,c=0;
c<this.maps.length;
c++){
var d=this.maps[c],e=this.mapScreens[c];
if(d&&e){
var g=d.scroll.x/d.tilesize,l=d.scroll.y/d.tilesize;
d.repeat&&(g%=d.width,l%=d.height);
e.style.left=g*b+
"px";
e.style.top=l*b+"px"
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
var e=ig.$new("span");
e.className="ig_debug_legend_color";
e.style.backgroundColor=d;
var g=ig.$new("span");
g.className="ig_debug_legend_number";
g.appendChild(document.createTextNode("0"));
var l=ig.$new("span");
l.className="ig_debug_legend";
l.appendChild(e);
l.appendChild(document.createTextNode(c+" ("));
l.appendChild(g);
l.appendChild(document.createTextNode("ms)"));
this.container.appendChild(l);
this.clocks[b]={
description:c,color:d,current:0,start:Date.now(),avg:0,html:g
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
var e=this.clocks[d];
e.html.textContent=e.avg.toFixed(2);
if(e.color&&0<e.current){
this.ctx.fillStyle=e.color;
var g=e.current*this.msHeight,c=c-g;
this.ctx.fillRect(b,c,1,g);
e.current=0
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
splashDesktop:new ig.Image("media/graphics/splash/desktop/cover.jpg"),splashMobile:new ig.Image("media/graphics/splash/mobile/cover.jpg"),loadingBarImage:new ig.Image("media/graphics/splash/loading-bar.png"),loadingImage:new ig.Image("media/graphics/splash/loading.png"),init:function(b,c){
this.parent(b,c);
ig.ua.mobile&&_SETTINGS.Ad.Mobile.Preroll.Enabled&&MobileAdInGamePreroll.Initialize()
},
end:function(){
this.parent();
var b=0<=document.URL.indexOf("localhost")?500:3E3;
window.setTimeout("ig.system.setGame(MyGame)",b)
},setupCustomAnimation:function(){
this.customAnim=new ig.Animation(this.customAnim,0.05,[0,1,2,3,4,5]);
this.customAnim.currentFrame=0;
ig.loadingScreen=this;
ig.loadingScreen.animationTimer=window.setInterval("ig.loadingScreen.animate()",100)
},animate:function(){
this.customAnim.currentFrame<this.customAnim.sequence.length?this.customAnim.currentFrame++:this.customAnim.currentFrame=
0;
this.customAnim.gotoFrame(this.customAnim.currentFrame)
},draw:function(){
this.splashMobile.loaded&&this.splashDesktop.loaded&&(this._drawStatus+=(this.status-this._drawStatus)/5,ig.system.context.fillStyle="#000",ig.system.context.fillRect(0,0,ig.system.width,ig.system.height),ig.ua.mobile?this.splashMobile.draw(0,0):this.splashDesktop.draw(0,0),this.loadingImage.loaded&&this.loadingBarImage.loaded&&(this.loadingImage.draw(16,378),this.loadingBarImage.draw(33,392,0,0,344*this._drawStatus,16)))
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
var g={

},l={

},s={

},q=0,t=!1,B=!1,C=!1;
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
C=b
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
B=!0;
t=new ig.Timer;
for(var d in c)this.initEnd(d,c,l);
for(d in l)this.initStart(d,l,b,g),this.initDelta(d,s,b,l)
};
this.initDelta=function(b,c,d,e){
if("object"!==typeof e[b])c[b]=e[b]-d[b];
else for(subprop in e[b])c[b]||(c[b]={

}),this.initDelta(subprop,c[b],d[b],e[b])
};
this.propUpdate=function(b,c,d,e,g){
if("object"!==typeof d[b])c[b]="undefined"!=typeof d[b]?
d[b]+e[b]*g:c[b];
else for(subprop in d[b])this.propUpdate(subprop,c[b],d[b],e[b],g)
};
this.propSet=function(b,c,d){
if("object"!==typeof c[b])d[b]=c[b];
else for(subprop in c[b])d[b]||(d[b]={

}),this.propSet(subprop,c[b],d[b])
};
this.update=function(){
if(!B)return!1;
if(this.delay){
if(t.delta()<this.delay)return;
this.delay=0;
t.reset()
}if(this.paused||this.complete)return!1;
var c=(t.delta()+q)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in s)this.propUpdate(property,b,g,s,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
C&&C.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in g)this.propSet(property,g,b);
q=0;
t.reset();
-1!=this.loopNum&&this.loopNum--
}else if(this.loop==ig.Tween.Loop.Reverse){
c={

};
d={

};
ig.merge(c,l);
ig.merge(d,g);
ig.merge(g,c);
ig.merge(l,d);
for(property in l)this.initDelta(property,s,b,l);
q=0;
t.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
q+=t.delta()
};
this.resume=function(){
this.paused=
!1;
t.reset()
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
resources:["media/audio/game/bgm.ogg","media/audio/game/bgm.mp3"],autoplay:"music",spritemap:{
music:{
start:0,end:15.3,loop:!0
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
for(key in dynamicClickableEntityDivs)ig.game.hideOverlay([key]);
this.currentLevel=b;
this.game.loadLevel(this.levels[b]);
return!0
},loadLevelWithoutEntities:function(b){
this.currentLevel=b;
this.game.loadLevelWithoutEntities(this.levels[b]);
return!0
},append:function(b){
newLevels=[];
return"object"===
typeof b?(b.constructor===[].constructor?newLevels=b:newLevels[0]=b,this.levels=this.levels.concat(newLevels),!0):!1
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
},splash_320x480:new ig.AnimationSheet("branding/splash_320x480.png",320,200),splash_480x640:new ig.AnimationSheet("branding/splash_480x640.png",480,240),init:function(b,c,d){
this.parent(b,c,d);
320>=ig.system.width?(this.size.x=320,this.size.y=200,
this.anims.idle=new ig.Animation(this.splash_320x480,0,[0],!0)):(this.size.x=480,this.size.y=240,this.anims.idle=new ig.Animation(this.splash_480x640,0,[0],!0));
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
},
createClickableLayer:function(){
console.log("Build clickable layer");
this.checkClickableLayer("branding-splash",_SETTINGS.Branding.Logo.Link,!0)
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==b)return!0;
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"branding/invisible.png",d))
},createClickableOutboundLayer:function(b,
c,d,e){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var l=window.innerHeight/mobileHeight,s=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*s);
$("#"+g.id).css("top",this.pos.y*l);
$("#"+g.id).css("width",this.size.x*s);
$("#"+g.id).css("height",this.size.y*l)
}else l=w/2-destW/2,s=h/2-destH/2,console.log(l,s),$("#"+g.id).css("left",l+this.pos.x*multiplier),$("#"+g.id).css("top",s+this.pos.y*
multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
e?$("#"+g.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+g.id).html("<a href='"+c+"'><img style='width:100%;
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
this.parent()
}
})
});
this.END_BRANDING_SPLASH;
ig.baked=!0;

ig.module("game.entities.button-more-games").requires("impact.entity").defines(function(){
EntityButtonMoreGames=ig.Entity.extend({
gravityFactor:0,animSheet:new ig.AnimationSheet("media/graphics/game/home/moregames.png",354,57),size:{
x:354,y:57
},zIndex:750,init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.addAnim("idle",1,[0]);
setTimeout(this.spawnDiv(),5)
},spawnDiv:function(){
this.canSpawnDiv||(this.canSpawnDiv=!0,_SETTINGS.MoreGames.Enabled?this.checkClickableLayer(this.divLayerName?
this.divLayerName:"more-games",_SETTINGS.MoreGames.Link,!0):this.kill())
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==b)return!0;
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c),ig.ua.mobile?(c=window.innerHeight/mobileHeight,d=window.innerWidth/mobileWidth,$("#"+b).css("left",this.pos.x*d),$("#"+b).css("top",this.pos.y*c),$("#"+b).css("width",this.size.x*
d),$("#"+b).css("height",this.size.y*c)):(c=document.getElementById("game").offsetLeft,d=document.getElementById("game").offsetTop,$("#"+b).css("left",c+this.pos.x*multiplier),$("#"+b).css("top",d+this.pos.y*multiplier),$("#"+b).css("width",this.size.x*multiplier),$("#"+b).css("height",this.size.y*multiplier))):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,e){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+
g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var l=window.innerHeight/mobileHeight,s=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*s);
$("#"+g.id).css("top",this.pos.y*l);
$("#"+g.id).css("width",this.size.x*s);
$("#"+g.id).css("height",this.size.y*l)
}else l=document.getElementById("game").offsetLeft,s=document.getElementById("game").offsetTop,$("#"+g.id).css("left",l+this.pos.x*multiplier),$("#"+g.id).css("top",s+this.pos.y*multiplier),$("#"+g.id).css("width",
this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
e?$("#"+g.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+g.id).html("<a href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>");
dynamicClickableEntityDivs[b]={

};
dynamicClickableEntityDivs[b].width=this.size.x*multiplier;
dynamicClickableEntityDivs[b].height=this.size.y*multiplier;
dynamicClickableEntityDivs[b].entity_pos_x=this.pos.x;
dynamicClickableEntityDivs[b].entity_pos_y=
this.pos.y
},hide:function(){
var b="more-games";
this.divLayerName&&(b=this.divLayerName);
document.getElementById(b).style.visibility="hidden";
$("#"+b).hide();
this.currentAnim=null
},show:function(){
var b="more-games";
this.divLayerName&&(b=this.divLayerName);
document.getElementById(b).style.visibility="visible";
$("#"+b).show();
this.currentAnim=this.anims.idle
}
})
});
ig.baked=!0;

ig.module("game.entities.opening-kitty").requires("impact.entity").defines(function(){
EntityOpeningKitty=ig.Entity.extend({
size:{
x:48,y:48
},kittyAnim:-1,kittyImage:new ig.Image("media/graphics/opening/kitty.png"),kittyTitleImage:new ig.Image("media/graphics/opening/kittytitle.png"),init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.initTimer=new ig.Timer(0.1);
try{
ig.game.kittyopeningSound.play()
}catch(b){
console.log(b)
}
},update:function(){
this.parent();
this.updateKittyOpening()
},draw:function(){
this.parent();

ig.global.wm||(this.nextLevelTimer&&0>this.nextLevelTimer.delta()&&(ig.system.context.globalAlpha=-this.nextLevelTimer.delta()),this.drawKittyOpening())
},updateKittyOpening:function(){
this.initTimer&&0<this.initTimer.delta()&&(this.initTimer=null,this.kittyTimer=new ig.Timer(0.15));
this.kittyTimer&&0<this.kittyTimer.delta()&&(7>this.kittyAnim?(this.kittyAnim++,this.kittyTimer.reset()):(this.kittyTimer=null,this.nextLevelTimer=new ig.Timer(2)));
this.nextLevelTimer&&0<this.nextLevelTimer.delta()&&(this.nextLevelTimer=
null,ig.game.director.nextLevel(),ig.system.context.globalAlpha=1)
},drawKittyOpening:function(){
var b=ig.system.context.createLinearGradient(0,0,0,ig.system.height);
b.addColorStop(0,"#ffed94");
b.addColorStop(1,"#ffcd85");
ig.system.context.fillStyle=b;
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
this.kittyImage.drawTile(ig.system.width/2-this.kittyImage.width/8,ig.system.height/2-this.kittyImage.height/4,this.kittyAnim,218,325);
this.kittyTitleImage.drawTile(ig.system.width/2-this.kittyTitleImage.width/
2,ig.system.height/2+this.kittyImage.height/4+10,this.kittyAnim,380,37);
ig.system.context.globalAlpha=1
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
for(var d=Array(b||0),l=0;
l<b;
++l)d[l]=0;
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
}function g(){
g.b2ContactID.apply(this,arguments);
this.constructor===g&&this.b2ContactID.apply(this,arguments)
}function l(){
l.b2ContactPoint.apply(this,arguments)
}function s(){
s.b2Distance.apply(this,arguments)
}function q(){
q.b2DistanceInput.apply(this,
arguments)
}function t(){
t.b2DistanceOutput.apply(this,arguments)
}function B(){
B.b2DistanceProxy.apply(this,arguments)
}function C(){
C.b2DynamicTree.apply(this,arguments);
this.constructor===C&&this.b2DynamicTree.apply(this,arguments)
}function F(){
F.b2DynamicTreeBroadPhase.apply(this,arguments)
}function y(){
y.b2DynamicTreeNode.apply(this,arguments)
}function z(){
z.b2DynamicTreePair.apply(this,arguments)
}function O(){
O.b2Manifold.apply(this,arguments);
this.constructor===O&&this.b2Manifold.apply(this,arguments)
}
function N(){
N.b2ManifoldPoint.apply(this,arguments);
this.constructor===N&&this.b2ManifoldPoint.apply(this,arguments)
}function v(){
v.b2Point.apply(this,arguments)
}function H(){
H.b2RayCastInput.apply(this,arguments);
this.constructor===H&&this.b2RayCastInput.apply(this,arguments)
}function K(){
K.b2RayCastOutput.apply(this,arguments)
}function P(){
P.b2Segment.apply(this,arguments)
}function S(){
S.b2SeparationFunction.apply(this,arguments)
}function U(){
U.b2Simplex.apply(this,arguments);
this.constructor===
U&&this.b2Simplex.apply(this,arguments)
}function I(){
I.b2SimplexCache.apply(this,arguments)
}function X(){
X.b2SimplexVertex.apply(this,arguments)
}function Q(){
Q.b2TimeOfImpact.apply(this,arguments)
}function T(){
T.b2TOIInput.apply(this,arguments)
}function Z(){
Z.b2WorldManifold.apply(this,arguments);
this.constructor===Z&&this.b2WorldManifold.apply(this,arguments)
}function V(){
V.ClipVertex.apply(this,arguments)
}function p(){
p.Features.apply(this,arguments)
}function r(){
r.b2CircleShape.apply(this,arguments);

this.constructor===r&&this.b2CircleShape.apply(this,arguments)
}function E(){
E.b2EdgeChainDef.apply(this,arguments);
this.constructor===E&&this.b2EdgeChainDef.apply(this,arguments)
}function x(){
x.b2EdgeShape.apply(this,arguments);
this.constructor===x&&this.b2EdgeShape.apply(this,arguments)
}function L(){
L.b2MassData.apply(this,arguments)
}function J(){
J.b2PolygonShape.apply(this,arguments);
this.constructor===J&&this.b2PolygonShape.apply(this,arguments)
}function G(){
G.b2Shape.apply(this,arguments);
this.constructor===
G&&this.b2Shape.apply(this,arguments)
}function f(){
f.b2Color.apply(this,arguments);
this.constructor===f&&this.b2Color.apply(this,arguments)
}function m(){
m.b2Settings.apply(this,arguments)
}function u(){
u.b2Mat22.apply(this,arguments);
this.constructor===u&&this.b2Mat22.apply(this,arguments)
}function n(){
n.b2Mat33.apply(this,arguments);
this.constructor===n&&this.b2Mat33.apply(this,arguments)
}function D(){
D.b2Math.apply(this,arguments)
}function R(){
R.b2Sweep.apply(this,arguments)
}function ga(){
ga.b2Transform.apply(this,
arguments);
this.constructor===ga&&this.b2Transform.apply(this,arguments)
}function ha(){
ha.b2Vec2.apply(this,arguments);
this.constructor===ha&&this.b2Vec2.apply(this,arguments)
}function aa(){
aa.b2Vec3.apply(this,arguments);
this.constructor===aa&&this.b2Vec3.apply(this,arguments)
}function j(){
j.b2Body.apply(this,arguments);
this.constructor===j&&this.b2Body.apply(this,arguments)
}function ea(){
ea.b2BodyDef.apply(this,arguments);
this.constructor===ea&&this.b2BodyDef.apply(this,arguments)
}function ta(){
ta.b2ContactFilter.apply(this,
arguments)
}function pa(){
pa.b2ContactImpulse.apply(this,arguments)
}function yb(){
yb.b2ContactListener.apply(this,arguments)
}function ab(){
ab.b2ContactManager.apply(this,arguments);
this.constructor===ab&&this.b2ContactManager.apply(this,arguments)
}function La(){
La.b2DebugDraw.apply(this,arguments);
this.constructor===La&&this.b2DebugDraw.apply(this,arguments)
}function zb(){
zb.b2DestructionListener.apply(this,arguments)
}function Ab(){
Ab.b2FilterData.apply(this,arguments)
}function bb(){
bb.b2Fixture.apply(this,
arguments);
this.constructor===bb&&this.b2Fixture.apply(this,arguments)
}function cb(){
cb.b2FixtureDef.apply(this,arguments);
this.constructor===cb&&this.b2FixtureDef.apply(this,arguments)
}function db(){
db.b2Island.apply(this,arguments);
this.constructor===db&&this.b2Island.apply(this,arguments)
}function Bb(){
Bb.b2TimeStep.apply(this,arguments)
}function eb(){
eb.b2World.apply(this,arguments);
this.constructor===eb&&this.b2World.apply(this,arguments)
}function Ca(){
Ca.b2CircleContact.apply(this,arguments)
}
function Ma(){
Ma.b2Contact.apply(this,arguments);
this.constructor===Ma&&this.b2Contact.apply(this,arguments)
}function Na(){
Na.b2ContactConstraint.apply(this,arguments);
this.constructor===Na&&this.b2ContactConstraint.apply(this,arguments)
}function Cb(){
Cb.b2ContactConstraintPoint.apply(this,arguments)
}function Oa(){
Oa.b2ContactEdge.apply(this,arguments)
}function ca(){
ca.b2ContactFactory.apply(this,arguments);
this.constructor===ca&&this.b2ContactFactory.apply(this,arguments)
}function Da(){
Da.b2ContactRegister.apply(this,
arguments)
}function qa(){
qa.b2ContactResult.apply(this,arguments)
}function wa(){
wa.b2ContactSolver.apply(this,arguments);
this.constructor===wa&&this.b2ContactSolver.apply(this,arguments)
}function Ea(){
Ea.b2EdgeAndCircleContact.apply(this,arguments)
}function fa(){
fa.b2NullContact.apply(this,arguments);
this.constructor===fa&&this.b2NullContact.apply(this,arguments)
}function ra(){
ra.b2PolyAndCircleContact.apply(this,arguments)
}function Fa(){
Fa.b2PolyAndEdgeContact.apply(this,arguments)
}function Pa(){
Pa.b2PolygonContact.apply(this,
arguments)
}function ua(){
ua.b2PositionSolverManifold.apply(this,arguments);
this.constructor===ua&&this.b2PositionSolverManifold.apply(this,arguments)
}function fb(){
fb.b2BuoyancyController.apply(this,arguments)
}function Y(){
Y.b2ConstantAccelController.apply(this,arguments)
}function Qb(){
Qb.b2ConstantForceController.apply(this,arguments)
}function ub(){
ub.b2Controller.apply(this,arguments)
}function tb(){
tb.b2ControllerEdge.apply(this,arguments)
}function la(){
la.b2GravityController.apply(this,arguments)
}
function gb(){
gb.b2TensorDampingController.apply(this,arguments)
}function Qa(){
Qa.b2DistanceJoint.apply(this,arguments);
this.constructor===Qa&&this.b2DistanceJoint.apply(this,arguments)
}function Ra(){
Ra.b2DistanceJointDef.apply(this,arguments);
this.constructor===Ra&&this.b2DistanceJointDef.apply(this,arguments)
}function hb(){
hb.b2FrictionJoint.apply(this,arguments);
this.constructor===hb&&this.b2FrictionJoint.apply(this,arguments)
}function ib(){
ib.b2FrictionJointDef.apply(this,arguments);
this.constructor===
ib&&this.b2FrictionJointDef.apply(this,arguments)
}function jb(){
jb.b2GearJoint.apply(this,arguments);
this.constructor===jb&&this.b2GearJoint.apply(this,arguments)
}function kb(){
kb.b2GearJointDef.apply(this,arguments);
this.constructor===kb&&this.b2GearJointDef.apply(this,arguments)
}function lb(){
lb.b2Jacobian.apply(this,arguments)
}function Sa(){
Sa.b2Joint.apply(this,arguments);
this.constructor===Sa&&this.b2Joint.apply(this,arguments)
}function Ga(){
Ga.b2JointDef.apply(this,arguments);
this.constructor===
Ga&&this.b2JointDef.apply(this,arguments)
}function mb(){
mb.b2JointEdge.apply(this,arguments)
}function nb(){
nb.b2LineJoint.apply(this,arguments);
this.constructor===nb&&this.b2LineJoint.apply(this,arguments)
}function ob(){
ob.b2LineJointDef.apply(this,arguments);
this.constructor===ob&&this.b2LineJointDef.apply(this,arguments)
}function pb(){
pb.b2MouseJoint.apply(this,arguments);
this.constructor===pb&&this.b2MouseJoint.apply(this,arguments)
}function Ta(){
Ta.b2MouseJointDef.apply(this,arguments);
this.constructor===
Ta&&this.b2MouseJointDef.apply(this,arguments)
}function Ua(){
Ua.b2PrismaticJoint.apply(this,arguments);
this.constructor===Ua&&this.b2PrismaticJoint.apply(this,arguments)
}function qb(){
qb.b2PrismaticJointDef.apply(this,arguments);
this.constructor===qb&&this.b2PrismaticJointDef.apply(this,arguments)
}function W(){
W.b2PulleyJoint.apply(this,arguments);
this.constructor===W&&this.b2PulleyJoint.apply(this,arguments)
}function va(){
va.b2PulleyJointDef.apply(this,arguments);
this.constructor===va&&this.b2PulleyJointDef.apply(this,
arguments)
}function Xa(){
Xa.b2RevoluteJoint.apply(this,arguments);
this.constructor===Xa&&this.b2RevoluteJoint.apply(this,arguments)
}function oa(){
oa.b2RevoluteJointDef.apply(this,arguments);
this.constructor===oa&&this.b2RevoluteJointDef.apply(this,arguments)
}function xa(){
xa.b2WeldJoint.apply(this,arguments);
this.constructor===xa&&this.b2WeldJoint.apply(this,arguments)
}function ya(){
ya.b2WeldJointDef.apply(this,arguments);
this.constructor===ya&&this.b2WeldJointDef.apply(this,arguments)
}Box2D.Collision.IBroadPhase=
"Box2D.Collision.IBroadPhase";
Box2D.Collision.b2AABB=b;
Box2D.Collision.b2Bound=c;
Box2D.Collision.b2BoundValues=d;
Box2D.Collision.b2Collision=e;
Box2D.Collision.b2ContactID=g;
Box2D.Collision.b2ContactPoint=l;
Box2D.Collision.b2Distance=s;
Box2D.Collision.b2DistanceInput=q;
Box2D.Collision.b2DistanceOutput=t;
Box2D.Collision.b2DistanceProxy=B;
Box2D.Collision.b2DynamicTree=C;
Box2D.Collision.b2DynamicTreeBroadPhase=F;
Box2D.Collision.b2DynamicTreeNode=y;
Box2D.Collision.b2DynamicTreePair=z;
Box2D.Collision.b2Manifold=
O;
Box2D.Collision.b2ManifoldPoint=N;
Box2D.Collision.b2Point=v;
Box2D.Collision.b2RayCastInput=H;
Box2D.Collision.b2RayCastOutput=K;
Box2D.Collision.b2Segment=P;
Box2D.Collision.b2SeparationFunction=S;
Box2D.Collision.b2Simplex=U;
Box2D.Collision.b2SimplexCache=I;
Box2D.Collision.b2SimplexVertex=X;
Box2D.Collision.b2TimeOfImpact=Q;
Box2D.Collision.b2TOIInput=T;
Box2D.Collision.b2WorldManifold=Z;
Box2D.Collision.ClipVertex=V;
Box2D.Collision.Features=p;
Box2D.Collision.Shapes.b2CircleShape=r;
Box2D.Collision.Shapes.b2EdgeChainDef=
E;
Box2D.Collision.Shapes.b2EdgeShape=x;
Box2D.Collision.Shapes.b2MassData=L;
Box2D.Collision.Shapes.b2PolygonShape=J;
Box2D.Collision.Shapes.b2Shape=G;
Box2D.Common.b2internal="Box2D.Common.b2internal";
Box2D.Common.b2Color=f;
Box2D.Common.b2Settings=m;
Box2D.Common.Math.b2Mat22=u;
Box2D.Common.Math.b2Mat33=n;
Box2D.Common.Math.b2Math=D;
Box2D.Common.Math.b2Sweep=R;
Box2D.Common.Math.b2Transform=ga;
Box2D.Common.Math.b2Vec2=ha;
Box2D.Common.Math.b2Vec3=aa;
Box2D.Dynamics.b2Body=j;
Box2D.Dynamics.b2BodyDef=ea;
Box2D.Dynamics.b2ContactFilter=
ta;
Box2D.Dynamics.b2ContactImpulse=pa;
Box2D.Dynamics.b2ContactListener=yb;
Box2D.Dynamics.b2ContactManager=ab;
Box2D.Dynamics.b2DebugDraw=La;
Box2D.Dynamics.b2DestructionListener=zb;
Box2D.Dynamics.b2FilterData=Ab;
Box2D.Dynamics.b2Fixture=bb;
Box2D.Dynamics.b2FixtureDef=cb;
Box2D.Dynamics.b2Island=db;
Box2D.Dynamics.b2TimeStep=Bb;
Box2D.Dynamics.b2World=eb;
Box2D.Dynamics.Contacts.b2CircleContact=Ca;
Box2D.Dynamics.Contacts.b2Contact=Ma;
Box2D.Dynamics.Contacts.b2ContactConstraint=Na;
Box2D.Dynamics.Contacts.b2ContactConstraintPoint=
Cb;
Box2D.Dynamics.Contacts.b2ContactEdge=Oa;
Box2D.Dynamics.Contacts.b2ContactFactory=ca;
Box2D.Dynamics.Contacts.b2ContactRegister=Da;
Box2D.Dynamics.Contacts.b2ContactResult=qa;
Box2D.Dynamics.Contacts.b2ContactSolver=wa;
Box2D.Dynamics.Contacts.b2EdgeAndCircleContact=Ea;
Box2D.Dynamics.Contacts.b2NullContact=fa;
Box2D.Dynamics.Contacts.b2PolyAndCircleContact=ra;
Box2D.Dynamics.Contacts.b2PolyAndEdgeContact=Fa;
Box2D.Dynamics.Contacts.b2PolygonContact=Pa;
Box2D.Dynamics.Contacts.b2PositionSolverManifold=
ua;
Box2D.Dynamics.Controllers.b2BuoyancyController=fb;
Box2D.Dynamics.Controllers.b2ConstantAccelController=Y;
Box2D.Dynamics.Controllers.b2ConstantForceController=Qb;
Box2D.Dynamics.Controllers.b2Controller=ub;
Box2D.Dynamics.Controllers.b2ControllerEdge=tb;
Box2D.Dynamics.Controllers.b2GravityController=la;
Box2D.Dynamics.Controllers.b2TensorDampingController=gb;
Box2D.Dynamics.Joints.b2DistanceJoint=Qa;
Box2D.Dynamics.Joints.b2DistanceJointDef=Ra;
Box2D.Dynamics.Joints.b2FrictionJoint=hb;
Box2D.Dynamics.Joints.b2FrictionJointDef=
ib;
Box2D.Dynamics.Joints.b2GearJoint=jb;
Box2D.Dynamics.Joints.b2GearJointDef=kb;
Box2D.Dynamics.Joints.b2Jacobian=lb;
Box2D.Dynamics.Joints.b2Joint=Sa;
Box2D.Dynamics.Joints.b2JointDef=Ga;
Box2D.Dynamics.Joints.b2JointEdge=mb;
Box2D.Dynamics.Joints.b2LineJoint=nb;
Box2D.Dynamics.Joints.b2LineJointDef=ob;
Box2D.Dynamics.Joints.b2MouseJoint=pb;
Box2D.Dynamics.Joints.b2MouseJointDef=Ta;
Box2D.Dynamics.Joints.b2PrismaticJoint=Ua;
Box2D.Dynamics.Joints.b2PrismaticJointDef=qb;
Box2D.Dynamics.Joints.b2PulleyJoint=
W;
Box2D.Dynamics.Joints.b2PulleyJointDef=va;
Box2D.Dynamics.Joints.b2RevoluteJoint=Xa;
Box2D.Dynamics.Joints.b2RevoluteJointDef=oa;
Box2D.Dynamics.Joints.b2WeldJoint=xa;
Box2D.Dynamics.Joints.b2WeldJointDef=ya
})();
Box2D.postDefs=[];

(function(){
var b=Box2D.Collision.Shapes.b2CircleShape,c=Box2D.Collision.Shapes.b2PolygonShape,d=Box2D.Collision.Shapes.b2Shape,e=Box2D.Common.b2Settings,g=Box2D.Common.Math.b2Math,l=Box2D.Common.Math.b2Sweep,s=Box2D.Common.Math.b2Transform,q=Box2D.Common.Math.b2Vec2,t=Box2D.Collision.b2AABB,B=Box2D.Collision.b2Bound,C=Box2D.Collision.b2BoundValues,F=Box2D.Collision.b2Collision,y=Box2D.Collision.b2ContactID,z=Box2D.Collision.b2ContactPoint,O=Box2D.Collision.b2Distance,N=Box2D.Collision.b2DistanceInput,
v=Box2D.Collision.b2DistanceOutput,H=Box2D.Collision.b2DistanceProxy,K=Box2D.Collision.b2DynamicTree,P=Box2D.Collision.b2DynamicTreeBroadPhase,S=Box2D.Collision.b2DynamicTreeNode,U=Box2D.Collision.b2DynamicTreePair,I=Box2D.Collision.b2Manifold,X=Box2D.Collision.b2ManifoldPoint,Q=Box2D.Collision.b2Point,T=Box2D.Collision.b2RayCastInput,Z=Box2D.Collision.b2RayCastOutput,V=Box2D.Collision.b2Segment,p=Box2D.Collision.b2SeparationFunction,r=Box2D.Collision.b2Simplex,E=Box2D.Collision.b2SimplexCache,x=
Box2D.Collision.b2SimplexVertex,L=Box2D.Collision.b2TimeOfImpact,J=Box2D.Collision.b2TOIInput,G=Box2D.Collision.b2WorldManifold,f=Box2D.Collision.ClipVertex,m=Box2D.Collision.Features,u=Box2D.Collision.IBroadPhase;
t.b2AABB=function(){
this.lowerBound=new q;
this.upperBound=new q
};
t.prototype.IsValid=function(){
var b=this.upperBound.y-this.lowerBound.y;
return 0<=this.upperBound.x-this.lowerBound.x&&0<=b&&this.lowerBound.IsValid()&&this.upperBound.IsValid()
};
t.prototype.GetCenter=function(){
return new q((this.lowerBound.x+
this.upperBound.x)/2,(this.lowerBound.y+this.upperBound.y)/2)
};
t.prototype.GetExtents=function(){
return new q((this.upperBound.x-this.lowerBound.x)/2,(this.upperBound.y-this.lowerBound.y)/2)
};
t.prototype.Contains=function(b){
return this.lowerBound.x<=b.lowerBound.x&&this.lowerBound.y<=b.lowerBound.y&&b.upperBound.x<=this.upperBound.x&&b.upperBound.y<=this.upperBound.y
};
t.prototype.RayCast=function(b,c){
var f=-Number.MAX_VALUE,d=Number.MAX_VALUE,m=c.p1.x,p=c.p1.y,j=c.p2.x-c.p1.x,e=c.p2.y-c.p1.y,g=
Math.abs(e),u=b.normal,r=0,x=0,q=0;
if(Math.abs(j)<Number.MIN_VALUE){
if(m<this.lowerBound.x||this.upperBound.x<m)return!1
}else if(r=1/j,x=(this.lowerBound.x-m)*r,r*=this.upperBound.x-m,q=-1,x>r&&(q=x,x=r,r=q,q=1),x>f&&(u.x=q,u.y=0,f=x),d=Math.min(d,r),f>d)return!1;
if(g<Number.MIN_VALUE){
if(p<this.lowerBound.y||this.upperBound.y<p)return!1
}else if(r=1/e,x=(this.lowerBound.y-p)*r,r*=this.upperBound.y-p,q=-1,x>r&&(q=x,x=r,r=q,q=1),x>f&&(u.y=q,u.x=0,f=x),d=Math.min(d,r),f>d)return!1;
b.fraction=f;
return!0
};

t.prototype.TestOverlap=function(b){
var c=b.lowerBound.y-this.upperBound.y,f=this.lowerBound.y-b.upperBound.y;
return 0<b.lowerBound.x-this.upperBound.x||0<c||0<this.lowerBound.x-b.upperBound.x||0<f?!1:!0
};
t.Combine=function(b,c){
var f=new t;
f.Combine(b,c);
return f
};
t.prototype.Combine=function(b,c){
this.lowerBound.x=Math.min(b.lowerBound.x,c.lowerBound.x);
this.lowerBound.y=Math.min(b.lowerBound.y,c.lowerBound.y);
this.upperBound.x=Math.max(b.upperBound.x,c.upperBound.x);
this.upperBound.y=Math.max(b.upperBound.y,
c.upperBound.y)
};
B.b2Bound=function(){

};
B.prototype.IsLower=function(){
return 0==(this.value&1)
};
B.prototype.IsUpper=function(){
return 1==(this.value&1)
};
B.prototype.Swap=function(b){
var c=this.value,f=this.proxy,d=this.stabbingCount;
this.value=b.value;
this.proxy=b.proxy;
this.stabbingCount=b.stabbingCount;
b.value=c;
b.proxy=f;
b.stabbingCount=d
};
C.b2BoundValues=function(){

};
C.prototype.b2BoundValues=function(){
this.lowerValues=new Vector_a2j_Number;
this.lowerValues[0]=0;
this.lowerValues[1]=0;
this.upperValues=
new Vector_a2j_Number;
this.upperValues[0]=0;
this.upperValues[1]=0
};
F.b2Collision=function(){

};
F.ClipSegmentToLine=function(b,c,f,d){
void 0===d&&(d=0);
var m,p=0;
m=c[0];
var j=m.v;
m=c[1];
var e=m.v,g=f.x*j.x+f.y*j.y-d;
m=f.x*e.x+f.y*e.y-d;
0>=g&&b[p++].Set(c[0]);
0>=m&&b[p++].Set(c[1]);
0>g*m&&(f=g/(g-m),m=b[p],m=m.v,m.x=j.x+f*(e.x-j.x),m.y=j.y+f*(e.y-j.y),m=b[p],m.id=(0<g?c[0]:c[1]).id,++p);
return p
};
F.EdgeSeparation=function(b,c,f,d,m){
void 0===f&&(f=0);
parseInt(b.m_vertexCount);
var p=b.m_vertices;
b=b.m_normals;

var j=parseInt(d.m_vertexCount),e=d.m_vertices,g,r;
g=c.R;
r=b[f];
b=g.col1.x*r.x+g.col2.x*r.y;
d=g.col1.y*r.x+g.col2.y*r.y;
g=m.R;
var u=g.col1.x*b+g.col1.y*d;
g=g.col2.x*b+g.col2.y*d;
for(var x=0,q=Number.MAX_VALUE,l=0;
l<j;
++l)r=e[l],r=r.x*u+r.y*g,r<q&&(q=r,x=l);
r=p[f];
g=c.R;
f=c.position.x+(g.col1.x*r.x+g.col2.x*r.y);
c=c.position.y+(g.col1.y*r.x+g.col2.y*r.y);
r=e[x];
g=m.R;
p=m.position.x+(g.col1.x*r.x+g.col2.x*r.y);
m=m.position.y+(g.col1.y*r.x+g.col2.y*r.y);
return(p-f)*b+(m-c)*d
};
F.FindMaxSeparation=function(b,
c,f,d,m){
var p=parseInt(c.m_vertexCount),j=c.m_normals,e,g;
g=m.R;
e=d.m_centroid;
var r=m.position.x+(g.col1.x*e.x+g.col2.x*e.y),u=m.position.y+(g.col1.y*e.x+g.col2.y*e.y);
g=f.R;
e=c.m_centroid;
r-=f.position.x+(g.col1.x*e.x+g.col2.x*e.y);
u-=f.position.y+(g.col1.y*e.x+g.col2.y*e.y);
g=r*f.R.col1.x+u*f.R.col1.y;
for(var u=r*f.R.col2.x+u*f.R.col2.y,r=0,x=-Number.MAX_VALUE,q=0;
q<p;
++q)e=j[q],e=e.x*g+e.y*u,e>x&&(x=e,r=q);
j=F.EdgeSeparation(c,f,r,d,m);
e=parseInt(0<=r-1?r-1:p-1);
g=F.EdgeSeparation(c,f,e,d,m);

var u=parseInt(r+1<p?r+1:0),x=F.EdgeSeparation(c,f,u,d,m),l=0,v=0;
if(g>j&&g>x)v=-1,q=e,l=g;
else if(x>j)v=1,q=u,l=x;
else return b[0]=r,j;
for(;
)if(r=-1==v?0<=q-1?q-1:p-1:q+1<p?q+1:0,j=F.EdgeSeparation(c,f,r,d,m),j>l)q=r,l=j;
else break;
b[0]=q;
return l
};
F.FindIncidentEdge=function(b,c,f,d,m,p){
void 0===d&&(d=0);
parseInt(c.m_vertexCount);
var j=c.m_normals,e=parseInt(m.m_vertexCount);
c=m.m_vertices;
m=m.m_normals;
var g;
g=f.R;
f=j[d];
var j=g.col1.x*f.x+g.col2.x*f.y,r=g.col1.y*f.x+g.col2.y*f.y;
g=p.R;
f=g.col1.x*
j+g.col1.y*r;
r=g.col2.x*j+g.col2.y*r;
j=f;
g=0;
for(var u=Number.MAX_VALUE,x=0;
x<e;
++x)f=m[x],f=j*f.x+r*f.y,f<u&&(u=f,g=x);
m=parseInt(g);
j=parseInt(m+1<e?m+1:0);
e=b[0];
f=c[m];
g=p.R;
e.v.x=p.position.x+(g.col1.x*f.x+g.col2.x*f.y);
e.v.y=p.position.y+(g.col1.y*f.x+g.col2.y*f.y);
e.id.features.referenceEdge=d;
e.id.features.incidentEdge=m;
e.id.features.incidentVertex=0;
e=b[1];
f=c[j];
g=p.R;
e.v.x=p.position.x+(g.col1.x*f.x+g.col2.x*f.y);
e.v.y=p.position.y+(g.col1.y*f.x+g.col2.y*f.y);
e.id.features.referenceEdge=
d;
e.id.features.incidentEdge=j;
e.id.features.incidentVertex=1
};
F.MakeClipPointVector=function(){
var b=new Vector(2);
b[0]=new f;
b[1]=new f;
return b
};
F.CollidePolygons=function(b,c,f,d,m){
var p;
b.m_pointCount=0;
var j=c.m_radius+d.m_radius;
F.s_edgeAO[0]=0;
var g=F.FindMaxSeparation(F.s_edgeAO,c,f,d,m);
p=F.s_edgeAO[0];
if(!(g>j)){
var r;
F.s_edgeBO[0]=0;
var u=F.FindMaxSeparation(F.s_edgeBO,d,m,c,f);
r=F.s_edgeBO[0];
if(!(u>j)){
var x=0,q=0;
u>0.98*g+0.0010?(g=d,d=c,c=m,x=r,b.m_type=I.e_faceB,q=1):(g=c,c=f,f=
m,x=p,b.m_type=I.e_faceA,q=0);
p=F.s_incidentEdge;
F.FindIncidentEdge(p,g,c,x,d,f);
r=parseInt(g.m_vertexCount);
m=g.m_vertices;
var g=m[x],l;
l=x+1<r?m[parseInt(x+1)]:m[0];
x=F.s_localTangent;
x.Set(l.x-g.x,l.y-g.y);
x.Normalize();
m=F.s_localNormal;
m.x=x.y;
m.y=-x.x;
d=F.s_planePoint;
d.Set(0.5*(g.x+l.x),0.5*(g.y+l.y));
u=F.s_tangent;
r=c.R;
u.x=r.col1.x*x.x+r.col2.x*x.y;
u.y=r.col1.y*x.x+r.col2.y*x.y;
var v=F.s_tangent2;
v.x=-u.x;
v.y=-u.y;
x=F.s_normal;
x.x=u.y;
x.y=-u.x;
var E=F.s_v11,G=F.s_v12;
E.x=c.position.x+(r.col1.x*
g.x+r.col2.x*g.y);
E.y=c.position.y+(r.col1.y*g.x+r.col2.y*g.y);
G.x=c.position.x+(r.col1.x*l.x+r.col2.x*l.y);
G.y=c.position.y+(r.col1.y*l.x+r.col2.y*l.y);
c=x.x*E.x+x.y*E.y;
r=u.x*G.x+u.y*G.y+j;
l=F.s_clipPoints1;
g=F.s_clipPoints2;
G=F.ClipSegmentToLine(l,p,v,-u.x*E.x-u.y*E.y+j);
if(!(2>G)&&(G=F.ClipSegmentToLine(g,l,u,r),!(2>G))){
b.m_localPlaneNormal.SetV(m);
b.m_localPoint.SetV(d);
for(d=m=0;
d<e.b2_maxManifoldPoints;
++d)p=g[d],x.x*p.v.x+x.y*p.v.y-c<=j&&(u=b.m_points[m],r=f.R,v=p.v.x-f.position.x,E=p.v.y-
f.position.y,u.m_localPoint.x=v*r.col1.x+E*r.col1.y,u.m_localPoint.y=v*r.col2.x+E*r.col2.y,u.m_id.Set(p.id),u.m_id.features.flip=q,++m);
b.m_pointCount=m
}
}
}
};
F.CollideCircles=function(b,c,f,d,m){
b.m_pointCount=0;
var p,j;
p=f.R;
j=c.m_p;
var e=f.position.x+(p.col1.x*j.x+p.col2.x*j.y);
f=f.position.y+(p.col1.y*j.x+p.col2.y*j.y);
p=m.R;
j=d.m_p;
e=m.position.x+(p.col1.x*j.x+p.col2.x*j.y)-e;
m=m.position.y+(p.col1.y*j.x+p.col2.y*j.y)-f;
p=c.m_radius+d.m_radius;
e*e+m*m>p*p||(b.m_type=I.e_circles,b.m_localPoint.SetV(c.m_p),
b.m_localPlaneNormal.SetZero(),b.m_pointCount=1,b.m_points[0].m_localPoint.SetV(d.m_p),b.m_points[0].m_id.key=0)
};
F.CollidePolygonAndCircle=function(b,c,f,d,m){
var p=b.m_pointCount=0,j=0,e,g;
g=m.R;
e=d.m_p;
var r=m.position.y+(g.col1.y*e.x+g.col2.y*e.y),p=m.position.x+(g.col1.x*e.x+g.col2.x*e.y)-f.position.x,j=r-f.position.y;
g=f.R;
f=p*g.col1.x+j*g.col1.y;
g=p*g.col2.x+j*g.col2.y;
var u=0,r=-Number.MAX_VALUE;
m=c.m_radius+d.m_radius;
var x=parseInt(c.m_vertexCount),q=c.m_vertices;
c=c.m_normals;
for(var l=
0;
l<x;
++l){
e=q[l];
p=f-e.x;
j=g-e.y;
e=c[l];
p=e.x*p+e.y*j;
if(p>m)return;
p>r&&(r=p,u=l)
}p=parseInt(u);
j=parseInt(p+1<x?p+1:0);
e=q[p];
q=q[j];
if(r<Number.MIN_VALUE)b.m_pointCount=1,b.m_type=I.e_faceA,b.m_localPlaneNormal.SetV(c[u]),b.m_localPoint.x=0.5*(e.x+q.x),b.m_localPoint.y=0.5*(e.y+q.y);
else if(r=(f-q.x)*(e.x-q.x)+(g-q.y)*(e.y-q.y),0>=(f-e.x)*(q.x-e.x)+(g-e.y)*(q.y-e.y)){
if((f-e.x)*(f-e.x)+(g-e.y)*(g-e.y)>m*m)return;
b.m_pointCount=1;
b.m_type=I.e_faceA;
b.m_localPlaneNormal.x=f-e.x;
b.m_localPlaneNormal.y=
g-e.y;
b.m_localPlaneNormal.Normalize();
b.m_localPoint.SetV(e)
}else if(0>=r){
if((f-q.x)*(f-q.x)+(g-q.y)*(g-q.y)>m*m)return;
b.m_pointCount=1;
b.m_type=I.e_faceA;
b.m_localPlaneNormal.x=f-q.x;
b.m_localPlaneNormal.y=g-q.y;
b.m_localPlaneNormal.Normalize();
b.m_localPoint.SetV(q)
}else{
u=0.5*(e.x+q.x);
e=0.5*(e.y+q.y);
r=(f-u)*c[p].x+(g-e)*c[p].y;
if(r>m)return;
b.m_pointCount=1;
b.m_type=I.e_faceA;
b.m_localPlaneNormal.x=c[p].x;
b.m_localPlaneNormal.y=c[p].y;
b.m_localPlaneNormal.Normalize();
b.m_localPoint.Set(u,
e)
}b.m_points[0].m_localPoint.SetV(d.m_p);
b.m_points[0].m_id.key=0
};
F.TestOverlap=function(b,c){
var f=c.lowerBound,d=b.upperBound,m=f.x-d.x,p=f.y-d.y,f=b.lowerBound,d=c.upperBound,j=f.y-d.y;
return 0<m||0<p||0<f.x-d.x||0<j?!1:!0
};
Box2D.postDefs.push(function(){
Box2D.Collision.b2Collision.s_incidentEdge=F.MakeClipPointVector();
Box2D.Collision.b2Collision.s_clipPoints1=F.MakeClipPointVector();
Box2D.Collision.b2Collision.s_clipPoints2=F.MakeClipPointVector();
Box2D.Collision.b2Collision.s_edgeAO=new Vector_a2j_Number(1);

Box2D.Collision.b2Collision.s_edgeBO=new Vector_a2j_Number(1);
Box2D.Collision.b2Collision.s_localTangent=new q;
Box2D.Collision.b2Collision.s_localNormal=new q;
Box2D.Collision.b2Collision.s_planePoint=new q;
Box2D.Collision.b2Collision.s_normal=new q;
Box2D.Collision.b2Collision.s_tangent=new q;
Box2D.Collision.b2Collision.s_tangent2=new q;
Box2D.Collision.b2Collision.s_v11=new q;
Box2D.Collision.b2Collision.s_v12=new q;
Box2D.Collision.b2Collision.b2CollidePolyTempVec=new q;
Box2D.Collision.b2Collision.b2_nullFeature=
255
});
y.b2ContactID=function(){
this.features=new m
};
y.prototype.b2ContactID=function(){
this.features._m_id=this
};
y.prototype.Set=function(b){
this.key=b._key
};
y.prototype.Copy=function(){
var b=new y;
b.key=this.key;
return b
};
Object.defineProperty(y.prototype,"key",{
enumerable:!1,configurable:!0,get:function(){
return this._key
}
});
Object.defineProperty(y.prototype,"key",{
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
z.b2ContactPoint=function(){
this.position=new q;
this.velocity=new q;
this.normal=new q;
this.id=new y
};
O.b2Distance=function(){

};
O.Distance=function(b,c,f){
++O.b2_gjkCalls;
var d=f.proxyA,m=f.proxyB,p=f.transformA,j=f.transformB,r=O.s_simplex;
r.ReadCache(c,d,p,m,j);
var u=r.m_vertices,x=O.s_saveA,l=O.s_saveB,v=0;
r.GetClosestPoint().LengthSquared();
for(var E=0,G,L=0;
20>
L;
){
v=r.m_count;
for(E=0;
E<v;
E++)x[E]=u[E].indexA,l[E]=u[E].indexB;
switch(r.m_count){
case 1:break;
case 2:r.Solve2();
break;
case 3:r.Solve3();
break;
default:e.b2Assert(!1)
}if(3==r.m_count)break;
G=r.GetClosestPoint();
G.LengthSquared();
E=r.GetSearchDirection();
if(E.LengthSquared()<Number.MIN_VALUE*Number.MIN_VALUE)break;
G=u[r.m_count];
G.indexA=d.GetSupport(g.MulTMV(p.R,E.GetNegative()));
G.wA=g.MulX(p,d.GetVertex(G.indexA));
G.indexB=m.GetSupport(g.MulTMV(j.R,E));
G.wB=g.MulX(j,m.GetVertex(G.indexB));
G.w=
g.SubtractVV(G.wB,G.wA);
++L;
++O.b2_gjkIters;
for(var J=!1,E=0;
E<v;
E++)if(G.indexA==x[E]&&G.indexB==l[E]){
J=!0;
break
}if(J)break;
++r.m_count
}O.b2_gjkMaxIters=g.Max(O.b2_gjkMaxIters,L);
r.GetWitnessPoints(b.pointA,b.pointB);
b.distance=g.SubtractVV(b.pointA,b.pointB).Length();
b.iterations=L;
r.WriteCache(c);
f.useRadii&&(c=d.m_radius,m=m.m_radius,b.distance>c+m&&b.distance>Number.MIN_VALUE?(b.distance-=c+m,f=g.SubtractVV(b.pointB,b.pointA),f.Normalize(),b.pointA.x+=c*f.x,b.pointA.y+=c*f.y,b.pointB.x-=m*f.x,
b.pointB.y-=m*f.y):(G=new q,G.x=0.5*(b.pointA.x+b.pointB.x),G.y=0.5*(b.pointA.y+b.pointB.y),b.pointA.x=b.pointB.x=G.x,b.pointA.y=b.pointB.y=G.y,b.distance=0))
};
Box2D.postDefs.push(function(){
Box2D.Collision.b2Distance.s_simplex=new r;
Box2D.Collision.b2Distance.s_saveA=new Vector_a2j_Number(3);
Box2D.Collision.b2Distance.s_saveB=new Vector_a2j_Number(3)
});
N.b2DistanceInput=function(){

};
v.b2DistanceOutput=function(){
this.pointA=new q;
this.pointB=new q
};
H.b2DistanceProxy=function(){

};
H.prototype.Set=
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
H.prototype.GetSupport=function(b){
for(var c=0,f=this.m_vertices[0].x*b.x+this.m_vertices[0].y*b.y,d=1;
d<this.m_count;
++d){
var m=this.m_vertices[d].x*b.x+this.m_vertices[d].y*
b.y;
m>f&&(c=d,f=m)
}return c
};
H.prototype.GetSupportVertex=function(b){
for(var c=0,f=this.m_vertices[0].x*b.x+this.m_vertices[0].y*b.y,d=1;
d<this.m_count;
++d){
var m=this.m_vertices[d].x*b.x+this.m_vertices[d].y*b.y;
m>f&&(c=d,f=m)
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
K.b2DynamicTree=function(){

};
K.prototype.b2DynamicTree=function(){
this.m_freeList=
this.m_root=null;
this.m_insertionCount=this.m_path=0
};
K.prototype.CreateProxy=function(b,c){
var f=this.AllocateNode(),d=e.b2_aabbExtension,m=e.b2_aabbExtension;
f.aabb.lowerBound.x=b.lowerBound.x-d;
f.aabb.lowerBound.y=b.lowerBound.y-m;
f.aabb.upperBound.x=b.upperBound.x+d;
f.aabb.upperBound.y=b.upperBound.y+m;
f.userData=c;
this.InsertLeaf(f);
return f
};
K.prototype.DestroyProxy=function(b){
this.RemoveLeaf(b);
this.FreeNode(b)
};
K.prototype.MoveProxy=function(b,c,f){
e.b2Assert(b.IsLeaf());
if(b.aabb.Contains(c))return!1;

this.RemoveLeaf(b);
var d=e.b2_aabbExtension+e.b2_aabbMultiplier*(0<f.x?f.x:-f.x);
f=e.b2_aabbExtension+e.b2_aabbMultiplier*(0<f.y?f.y:-f.y);
b.aabb.lowerBound.x=c.lowerBound.x-d;
b.aabb.lowerBound.y=c.lowerBound.y-f;
b.aabb.upperBound.x=c.upperBound.x+d;
b.aabb.upperBound.y=c.upperBound.y+f;
this.InsertLeaf(b);
return!0
};
K.prototype.Rebalance=function(b){
void 0===b&&(b=0);
if(null!=this.m_root)for(var c=0;
c<b;
c++){
for(var f=this.m_root,d=0;
!1==f.IsLeaf();
)f=this.m_path>>d&1?f.child2:f.child1,d=d+1&31;
++this.m_path;

this.RemoveLeaf(f);
this.InsertLeaf(f)
}
};
K.prototype.GetFatAABB=function(b){
return b.aabb
};
K.prototype.GetUserData=function(b){
return b.userData
};
K.prototype.Query=function(b,c){
if(null!=this.m_root){
var f=new Vector,d=0;
for(f[d++]=this.m_root;
0<d;
){
var m=f[--d];
if(m.aabb.TestOverlap(c))if(m.IsLeaf()){
if(!b(m))break
}else f[d++]=m.child1,f[d++]=m.child2
}
}
};
K.prototype.RayCast=function(b,c){
if(null!=this.m_root){
var f=c.p1,d=c.p2,m=g.SubtractVV(f,d);
m.Normalize();
var m=g.CrossFV(1,m),p=g.AbsV(m),j=c.maxFraction,
e=new t,r=0,u=0,r=f.x+j*(d.x-f.x),u=f.y+j*(d.y-f.y);
e.lowerBound.x=Math.min(f.x,r);
e.lowerBound.y=Math.min(f.y,u);
e.upperBound.x=Math.max(f.x,r);
e.upperBound.y=Math.max(f.y,u);
var x=new Vector,q=0;
for(x[q++]=this.m_root;
0<q;
)if(j=x[--q],!1!=j.aabb.TestOverlap(e)&&(r=j.aabb.GetCenter(),u=j.aabb.GetExtents(),!(0<Math.abs(m.x*(f.x-r.x)+m.y*(f.y-r.y))-p.x*u.x-p.y*u.y)))if(j.IsLeaf()){
r=new T;
r.p1=c.p1;
r.p2=c.p2;
r.maxFraction=c.maxFraction;
j=b(r,j);
if(0==j)break;
0<j&&(r=f.x+j*(d.x-f.x),u=f.y+j*(d.y-f.y),
e.lowerBound.x=Math.min(f.x,r),e.lowerBound.y=Math.min(f.y,u),e.upperBound.x=Math.max(f.x,r),e.upperBound.y=Math.max(f.y,u))
}else x[q++]=j.child1,x[q++]=j.child2
}
};
K.prototype.AllocateNode=function(){
if(this.m_freeList){
var b=this.m_freeList;
this.m_freeList=b.parent;
b.parent=null;
b.child1=null;
b.child2=null;
return b
}return new S
};
K.prototype.FreeNode=function(b){
b.parent=this.m_freeList;
this.m_freeList=b
};
K.prototype.InsertLeaf=function(b){
++this.m_insertionCount;
if(null==this.m_root)this.m_root=
b,this.m_root.parent=null;
else{
var c=b.aabb.GetCenter(),f=this.m_root;
if(!1==f.IsLeaf()){
do var d=f.child1,f=f.child2,f=Math.abs((d.aabb.lowerBound.x+d.aabb.upperBound.x)/2-c.x)+Math.abs((d.aabb.lowerBound.y+d.aabb.upperBound.y)/2-c.y)<Math.abs((f.aabb.lowerBound.x+f.aabb.upperBound.x)/2-c.x)+Math.abs((f.aabb.lowerBound.y+f.aabb.upperBound.y)/2-c.y)?d:f;
while(!1==f.IsLeaf())
}c=f.parent;
d=this.AllocateNode();
d.parent=c;
d.userData=null;
d.aabb.Combine(b.aabb,f.aabb);
if(c){
f.parent.child1==f?c.child1=
d:c.child2=d;
d.child1=f;
d.child2=b;
f.parent=d;
b.parent=d;
do{
if(c.aabb.Contains(d.aabb))break;
c.aabb.Combine(c.child1.aabb,c.child2.aabb);
d=c;
c=c.parent
}while(c)
}else d.child1=f,d.child2=b,f.parent=d,this.m_root=b.parent=d
}
};
K.prototype.RemoveLeaf=function(b){
if(b==this.m_root)this.m_root=null;
else{
var c=b.parent,f=c.parent;
b=c.child1==b?c.child2:c.child1;
if(f){
f.child1==c?f.child1=b:f.child2=b;
b.parent=f;
for(this.FreeNode(c);
f;
){
c=f.aabb;
f.aabb=t.Combine(f.child1.aabb,f.child2.aabb);
if(c.Contains(f.aabb))break;

f=f.parent
}
}else this.m_root=b,b.parent=null,this.FreeNode(c)
}
};
P.b2DynamicTreeBroadPhase=function(){
this.m_tree=new K;
this.m_moveBuffer=new Vector;
this.m_pairBuffer=new Vector;
this.m_pairCount=0
};
P.prototype.CreateProxy=function(b,c){
var f=this.m_tree.CreateProxy(b,c);
++this.m_proxyCount;
this.BufferMove(f);
return f
};
P.prototype.DestroyProxy=function(b){
this.UnBufferMove(b);
--this.m_proxyCount;
this.m_tree.DestroyProxy(b)
};
P.prototype.MoveProxy=function(b,c,f){
this.m_tree.MoveProxy(b,c,f)&&this.BufferMove(b)
};

P.prototype.TestOverlap=function(b,c){
var f=this.m_tree.GetFatAABB(b),d=this.m_tree.GetFatAABB(c);
return f.TestOverlap(d)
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
for(var c=this,f=c.m_pairCount=0,d,f=0;
f<c.m_moveBuffer.length;
++f){
d=c.m_moveBuffer[f];
var m=c.m_tree.GetFatAABB(d);
c.m_tree.Query(function(b){
if(b==
d)return!0;
c.m_pairCount==c.m_pairBuffer.length&&(c.m_pairBuffer[c.m_pairCount]=new U);
var f=c.m_pairBuffer[c.m_pairCount];
f.proxyA=b<d?b:d;
f.proxyB=b>=d?b:d;
++c.m_pairCount;
return!0
},m)
}for(f=c.m_moveBuffer.length=0;
f<c.m_pairCount;
){
var m=c.m_pairBuffer[f],p=c.m_tree.GetUserData(m.proxyA),j=c.m_tree.GetUserData(m.proxyB);
b(p,j);
for(++f;
f<c.m_pairCount;
){
p=c.m_pairBuffer[f];
if(p.proxyA!=m.proxyA||p.proxyB!=m.proxyB)break;
++f
}
}
};
P.prototype.Query=function(b,c){
this.m_tree.Query(b,c)
};
P.prototype.RayCast=
function(b,c){
this.m_tree.RayCast(b,c)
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
P.__implements[u]=!0;
S.b2DynamicTreeNode=function(){
this.aabb=new t
};
S.prototype.IsLeaf=function(){
return null==
this.child1
};
U.b2DynamicTreePair=function(){

};
I.b2Manifold=function(){
this.m_pointCount=0
};
I.prototype.b2Manifold=function(){
this.m_points=new Vector(e.b2_maxManifoldPoints);
for(var b=0;
b<e.b2_maxManifoldPoints;
b++)this.m_points[b]=new X;
this.m_localPlaneNormal=new q;
this.m_localPoint=new q
};
I.prototype.Reset=function(){
for(var b=0;
b<e.b2_maxManifoldPoints;
b++)(this.m_points[b]instanceof X?this.m_points[b]:null).Reset();
this.m_localPlaneNormal.SetZero();
this.m_localPoint.SetZero();
this.m_pointCount=
this.m_type=0
};
I.prototype.Set=function(b){
this.m_pointCount=b.m_pointCount;
for(var c=0;
c<e.b2_maxManifoldPoints;
c++)(this.m_points[c]instanceof X?this.m_points[c]:null).Set(b.m_points[c]);
this.m_localPlaneNormal.SetV(b.m_localPlaneNormal);
this.m_localPoint.SetV(b.m_localPoint);
this.m_type=b.m_type
};
I.prototype.Copy=function(){
var b=new I;
b.Set(this);
return b
};
Box2D.postDefs.push(function(){
Box2D.Collision.b2Manifold.e_circles=1;
Box2D.Collision.b2Manifold.e_faceA=2;
Box2D.Collision.b2Manifold.e_faceB=
4
});
X.b2ManifoldPoint=function(){
this.m_localPoint=new q;
this.m_id=new y
};
X.prototype.b2ManifoldPoint=function(){
this.Reset()
};
X.prototype.Reset=function(){
this.m_localPoint.SetZero();
this.m_tangentImpulse=this.m_normalImpulse=0;
this.m_id.key=0
};
X.prototype.Set=function(b){
this.m_localPoint.SetV(b.m_localPoint);
this.m_normalImpulse=b.m_normalImpulse;
this.m_tangentImpulse=b.m_tangentImpulse;
this.m_id.Set(b.m_id)
};
Q.b2Point=function(){
this.p=new q
};
Q.prototype.Support=function(){
return this.p
};
Q.prototype.GetFirstVertex=
function(){
return this.p
};
T.b2RayCastInput=function(){
this.p1=new q;
this.p2=new q
};
T.prototype.b2RayCastInput=function(b,c,f){
void 0===b&&(b=null);
void 0===c&&(c=null);
void 0===f&&(f=1);
b&&this.p1.SetV(b);
c&&this.p2.SetV(c);
this.maxFraction=f
};
Z.b2RayCastOutput=function(){
this.normal=new q
};
V.b2Segment=function(){
this.p1=new q;
this.p2=new q
};
V.prototype.TestSegment=function(b,c,f,d){
void 0===d&&(d=0);
var m=f.p1,p=f.p2.x-m.x,j=f.p2.y-m.y;
f=this.p2.y-this.p1.y;
var e=-(this.p2.x-this.p1.x),g=100*Number.MIN_VALUE,
r=-(p*f+j*e);
if(r>g){
var u=m.x-this.p1.x,x=m.y-this.p1.y,m=u*f+x*e;
if(0<=m&&m<=d*r&&(d=-p*x+j*u,-g*r<=d&&d<=r*(1+g)))return m/=r,d=Math.sqrt(f*f+e*e),b[0]=m,c.Set(f/d,e/d),!0
}return!1
};
V.prototype.Extend=function(b){
this.ExtendForward(b);
this.ExtendBackward(b)
};
V.prototype.ExtendForward=function(b){
var c=this.p2.x-this.p1.x,f=this.p2.y-this.p1.y;
b=Math.min(0<c?(b.upperBound.x-this.p1.x)/c:0>c?(b.lowerBound.x-this.p1.x)/c:Number.POSITIVE_INFINITY,0<f?(b.upperBound.y-this.p1.y)/f:0>f?(b.lowerBound.y-
this.p1.y)/f:Number.POSITIVE_INFINITY);
this.p2.x=this.p1.x+c*b;
this.p2.y=this.p1.y+f*b
};
V.prototype.ExtendBackward=function(b){
var c=-this.p2.x+this.p1.x,f=-this.p2.y+this.p1.y;
b=Math.min(0<c?(b.upperBound.x-this.p2.x)/c:0>c?(b.lowerBound.x-this.p2.x)/c:Number.POSITIVE_INFINITY,0<f?(b.upperBound.y-this.p2.y)/f:0>f?(b.lowerBound.y-this.p2.y)/f:Number.POSITIVE_INFINITY);
this.p1.x=this.p2.x+c*b;
this.p1.y=this.p2.y+f*b
};
p.b2SeparationFunction=function(){
this.m_localPoint=new q;
this.m_axis=new q
};
p.prototype.Initialize=
function(b,c,f,d,m){
this.m_proxyA=c;
this.m_proxyB=d;
var r=parseInt(b.count);
e.b2Assert(0<r&&3>r);
var j,u,x,l,E=0,G=0;
1==r?(this.m_type=p.e_points,j=this.m_proxyA.GetVertex(b.indexA[0]),u=this.m_proxyB.GetVertex(b.indexB[0]),r=j,b=f.R,c=f.position.x+(b.col1.x*r.x+b.col2.x*r.y),d=f.position.y+(b.col1.y*r.x+b.col2.y*r.y),r=u,b=m.R,x=m.position.x+(b.col1.x*r.x+b.col2.x*r.y),l=m.position.y+(b.col1.y*r.x+b.col2.y*r.y),this.m_axis.x=x-c,this.m_axis.y=l-d,this.m_axis.Normalize()):(b.indexB[0]==b.indexB[1]?
(this.m_type=p.e_faceA,c=this.m_proxyA.GetVertex(b.indexA[0]),d=this.m_proxyA.GetVertex(b.indexA[1]),u=this.m_proxyB.GetVertex(b.indexB[0]),this.m_localPoint.x=0.5*(c.x+d.x),this.m_localPoint.y=0.5*(c.y+d.y),this.m_axis=g.CrossVF(g.SubtractVV(d,c),1),this.m_axis.Normalize(),r=this.m_axis,b=f.R,E=b.col1.x*r.x+b.col2.x*r.y,G=b.col1.y*r.x+b.col2.y*r.y,r=this.m_localPoint,b=f.R,c=f.position.x+(b.col1.x*r.x+b.col2.x*r.y),d=f.position.y+(b.col1.y*r.x+b.col2.y*r.y),r=u,b=m.R,x=m.position.x+(b.col1.x*r.x+
b.col2.x*r.y),l=m.position.y+(b.col1.y*r.x+b.col2.y*r.y),E=(x-c)*E+(l-d)*G):b.indexA[0]==b.indexA[0]?(this.m_type=p.e_faceB,x=this.m_proxyB.GetVertex(b.indexB[0]),l=this.m_proxyB.GetVertex(b.indexB[1]),j=this.m_proxyA.GetVertex(b.indexA[0]),this.m_localPoint.x=0.5*(x.x+l.x),this.m_localPoint.y=0.5*(x.y+l.y),this.m_axis=g.CrossVF(g.SubtractVV(l,x),1),this.m_axis.Normalize(),r=this.m_axis,b=m.R,E=b.col1.x*r.x+b.col2.x*r.y,G=b.col1.y*r.x+b.col2.y*r.y,r=this.m_localPoint,b=m.R,x=m.position.x+(b.col1.x*
r.x+b.col2.x*r.y),l=m.position.y+(b.col1.y*r.x+b.col2.y*r.y),r=j,b=f.R,c=f.position.x+(b.col1.x*r.x+b.col2.x*r.y),d=f.position.y+(b.col1.y*r.x+b.col2.y*r.y),E=(c-x)*E+(d-l)*G):(c=this.m_proxyA.GetVertex(b.indexA[0]),d=this.m_proxyA.GetVertex(b.indexA[1]),x=this.m_proxyB.GetVertex(b.indexB[0]),l=this.m_proxyB.GetVertex(b.indexB[1]),g.MulX(f,j),j=g.MulMV(f.R,g.SubtractVV(d,c)),g.MulX(m,u),E=g.MulMV(m.R,g.SubtractVV(l,x)),m=j.x*j.x+j.y*j.y,u=E.x*E.x+E.y*E.y,b=g.SubtractVV(E,j),f=j.x*b.x+j.y*b.y,b=E.x*
b.x+E.y*b.y,j=j.x*E.x+j.y*E.y,G=m*u-j*j,E=0,0!=G&&(E=g.Clamp((j*b-f*u)/G,0,1)),0>(j*E+b)/u&&(E=g.Clamp((j-f)/m,0,1)),j=new q,j.x=c.x+E*(d.x-c.x),j.y=c.y+E*(d.y-c.y),u=new q,u.x=x.x+E*(l.x-x.x),u.y=x.y+E*(l.y-x.y),0==E||1==E?(this.m_type=p.e_faceB,this.m_axis=g.CrossVF(g.SubtractVV(l,x),1),this.m_axis.Normalize(),this.m_localPoint=u):(this.m_type=p.e_faceA,this.m_axis=g.CrossVF(g.SubtractVV(d,c),1),this.m_localPoint=j)),0>E&&this.m_axis.NegativeSelf())
};
p.prototype.Evaluate=function(b,c){
var f,d,m=
0;
switch(this.m_type){
case p.e_points:return f=g.MulTMV(b.R,this.m_axis),d=g.MulTMV(c.R,this.m_axis.GetNegative()),f=this.m_proxyA.GetSupportVertex(f),d=this.m_proxyB.GetSupportVertex(d),f=g.MulX(b,f),d=g.MulX(c,d),(d.x-f.x)*this.m_axis.x+(d.y-f.y)*this.m_axis.y;
case p.e_faceA:return m=g.MulMV(b.R,this.m_axis),f=g.MulX(b,this.m_localPoint),d=g.MulTMV(c.R,m.GetNegative()),d=this.m_proxyB.GetSupportVertex(d),d=g.MulX(c,d),(d.x-f.x)*m.x+(d.y-f.y)*m.y;
case p.e_faceB:return m=g.MulMV(c.R,this.m_axis),
d=g.MulX(c,this.m_localPoint),f=g.MulTMV(b.R,m.GetNegative()),f=this.m_proxyA.GetSupportVertex(f),f=g.MulX(b,f),(f.x-d.x)*m.x+(f.y-d.y)*m.y;
default:return e.b2Assert(!1),0
}
};
Box2D.postDefs.push(function(){
Box2D.Collision.b2SeparationFunction.e_points=1;
Box2D.Collision.b2SeparationFunction.e_faceA=2;
Box2D.Collision.b2SeparationFunction.e_faceB=4
});
r.b2Simplex=function(){
this.m_v1=new x;
this.m_v2=new x;
this.m_v3=new x;
this.m_vertices=new Vector(3)
};
r.prototype.b2Simplex=function(){
this.m_vertices[0]=
this.m_v1;
this.m_vertices[1]=this.m_v2;
this.m_vertices[2]=this.m_v3
};
r.prototype.ReadCache=function(b,c,f,d,m){
e.b2Assert(0<=b.count&&3>=b.count);
var p,j;
this.m_count=b.count;
for(var r=this.m_vertices,u=0;
u<this.m_count;
u++){
var x=r[u];
x.indexA=b.indexA[u];
x.indexB=b.indexB[u];
p=c.GetVertex(x.indexA);
j=d.GetVertex(x.indexB);
x.wA=g.MulX(f,p);
x.wB=g.MulX(m,j);
x.w=g.SubtractVV(x.wB,x.wA);
x.a=0
}if(1<this.m_count&&(b=b.metric,p=this.GetMetric(),p<0.5*b||2*b<p||p<Number.MIN_VALUE))this.m_count=0;
0==this.m_count&&
(x=r[0],x.indexA=0,x.indexB=0,p=c.GetVertex(0),j=d.GetVertex(0),x.wA=g.MulX(f,p),x.wB=g.MulX(m,j),x.w=g.SubtractVV(x.wB,x.wA),this.m_count=1)
};
r.prototype.WriteCache=function(b){
b.metric=this.GetMetric();
b.count=Box2D.parseUInt(this.m_count);
for(var c=this.m_vertices,f=0;
f<this.m_count;
f++)b.indexA[f]=Box2D.parseUInt(c[f].indexA),b.indexB[f]=Box2D.parseUInt(c[f].indexB)
};
r.prototype.GetSearchDirection=function(){
switch(this.m_count){
case 1:return this.m_v1.w.GetNegative();
case 2:var b=g.SubtractVV(this.m_v2.w,
this.m_v1.w);
return 0<g.CrossVV(b,this.m_v1.w.GetNegative())?g.CrossFV(1,b):g.CrossVF(b,1);
default:return e.b2Assert(!1),new q
}
};
r.prototype.GetClosestPoint=function(){
switch(this.m_count){
case 0:return e.b2Assert(!1),new q;
case 1:return this.m_v1.w;
case 2:return new q(this.m_v1.a*this.m_v1.w.x+this.m_v2.a*this.m_v2.w.x,this.m_v1.a*this.m_v1.w.y+this.m_v2.a*this.m_v2.w.y);
default:return e.b2Assert(!1),new q
}
};
r.prototype.GetWitnessPoints=function(b,c){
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

r.prototype.GetMetric=function(){
switch(this.m_count){
case 0:return e.b2Assert(!1),0;
case 1:return 0;
case 2:return g.SubtractVV(this.m_v1.w,this.m_v2.w).Length();
case 3:return g.CrossVV(g.SubtractVV(this.m_v2.w,this.m_v1.w),g.SubtractVV(this.m_v3.w,this.m_v1.w));
default:return e.b2Assert(!1),0
}
};
r.prototype.Solve2=function(){
var b=this.m_v1.w,c=this.m_v2.w,f=g.SubtractVV(c,b),b=-(b.x*f.x+b.y*f.y);
0>=b?this.m_count=this.m_v1.a=1:(c=c.x*f.x+c.y*f.y,0>=c?(this.m_count=this.m_v2.a=1,this.m_v1.Set(this.m_v2)):
(f=1/(c+b),this.m_v1.a=c*f,this.m_v2.a=b*f,this.m_count=2))
};
r.prototype.Solve3=function(){
var b=this.m_v1.w,c=this.m_v2.w,f=this.m_v3.w,d=g.SubtractVV(c,b),m=g.Dot(b,d),p=g.Dot(c,d),m=-m,j=g.SubtractVV(f,b),e=g.Dot(b,j),r=g.Dot(f,j),e=-e,u=g.SubtractVV(f,c),x=g.Dot(c,u),u=g.Dot(f,u),x=-x,j=g.CrossVV(d,j),d=j*g.CrossVV(c,f),f=j*g.CrossVV(f,b),b=j*g.CrossVV(b,c);
0>=m&&0>=e?this.m_count=this.m_v1.a=1:0<p&&0<m&&0>=b?(r=1/(p+m),this.m_v1.a=p*r,this.m_v2.a=m*r,this.m_count=2):0<r&&0<e&&0>=f?(p=1/(r+e),
this.m_v1.a=r*p,this.m_v3.a=e*p,this.m_count=2,this.m_v2.Set(this.m_v3)):0>=p&&0>=x?(this.m_count=this.m_v2.a=1,this.m_v1.Set(this.m_v2)):0>=r&&0>=u?(this.m_count=this.m_v3.a=1,this.m_v1.Set(this.m_v3)):0<u&&0<x&&0>=d?(p=1/(u+x),this.m_v2.a=u*p,this.m_v3.a=x*p,this.m_count=2,this.m_v1.Set(this.m_v3)):(p=1/(d+f+b),this.m_v1.a=d*p,this.m_v2.a=f*p,this.m_v3.a=b*p,this.m_count=3)
};
E.b2SimplexCache=function(){
this.indexA=new Vector_a2j_Number(3);
this.indexB=new Vector_a2j_Number(3)
};
x.b2SimplexVertex=
function(){

};
x.prototype.Set=function(b){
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
var c=b.proxyA,f=b.proxyB,d=b.sweepA,m=b.sweepB;
e.b2Assert(d.t0==m.t0);
e.b2Assert(1-d.t0>Number.MIN_VALUE);
var p=c.m_radius+f.m_radius;
b=b.tolerance;
var j=0,r=0,u=0;
L.s_cache.count=0;
for(L.s_distanceInput.useRadii=!1;
){
d.GetTransform(L.s_xfA,j);
m.GetTransform(L.s_xfB,j);
L.s_distanceInput.proxyA=
c;
L.s_distanceInput.proxyB=f;
L.s_distanceInput.transformA=L.s_xfA;
L.s_distanceInput.transformB=L.s_xfB;
O.Distance(L.s_distanceOutput,L.s_cache,L.s_distanceInput);
if(0>=L.s_distanceOutput.distance){
j=1;
break
}L.s_fcn.Initialize(L.s_cache,c,L.s_xfA,f,L.s_xfB);
var x=L.s_fcn.Evaluate(L.s_xfA,L.s_xfB);
if(0>=x){
j=1;
break
}0==r&&(u=x>p?g.Max(p-b,0.75*p):g.Max(x-b,0.02*p));
if(x-u<0.5*b){
if(0==r){
j=1;
break
}break
}var q=j,l=j,E=1;
d.GetTransform(L.s_xfA,E);
m.GetTransform(L.s_xfB,E);
var G=L.s_fcn.Evaluate(L.s_xfA,
L.s_xfB);
if(G>=u){
j=1;
break
}for(var v=0;
){
var J=0,J=v&1?l+(u-x)*(E-l)/(G-x):0.5*(l+E);
d.GetTransform(L.s_xfA,J);
m.GetTransform(L.s_xfB,J);
var t=L.s_fcn.Evaluate(L.s_xfA,L.s_xfB);
if(g.Abs(t-u)<0.025*b){
q=J;
break
}t>u?(l=J,x=t):(E=J,G=t);
++v;
++L.b2_toiRootIters;
if(50==v)break
}L.b2_toiMaxRootIters=g.Max(L.b2_toiMaxRootIters,v);
if(q<(1+100*Number.MIN_VALUE)*j)break;
j=q;
r++;
++L.b2_toiIters;
if(1E3==r)break
}L.b2_toiMaxIters=g.Max(L.b2_toiMaxIters,r);
return j
};
Box2D.postDefs.push(function(){
Box2D.Collision.b2TimeOfImpact.b2_toiCalls=
0;
Box2D.Collision.b2TimeOfImpact.b2_toiIters=0;
Box2D.Collision.b2TimeOfImpact.b2_toiMaxIters=0;
Box2D.Collision.b2TimeOfImpact.b2_toiRootIters=0;
Box2D.Collision.b2TimeOfImpact.b2_toiMaxRootIters=0;
Box2D.Collision.b2TimeOfImpact.s_cache=new E;
Box2D.Collision.b2TimeOfImpact.s_distanceInput=new N;
Box2D.Collision.b2TimeOfImpact.s_xfA=new s;
Box2D.Collision.b2TimeOfImpact.s_xfB=new s;
Box2D.Collision.b2TimeOfImpact.s_fcn=new p;
Box2D.Collision.b2TimeOfImpact.s_distanceOutput=new v
});
J.b2TOIInput=function(){
this.proxyA=
new H;
this.proxyB=new H;
this.sweepA=new l;
this.sweepB=new l
};
G.b2WorldManifold=function(){
this.m_normal=new q
};
G.prototype.b2WorldManifold=function(){
this.m_points=new Vector(e.b2_maxManifoldPoints);
for(var b=0;
b<e.b2_maxManifoldPoints;
b++)this.m_points[b]=new q
};
G.prototype.Initialize=function(b,c,f,d,m){
void 0===f&&(f=0);
void 0===m&&(m=0);
if(0!=b.m_pointCount){
var p=0,j,e,g=0,r=0,u=0,x=0,q=0;
switch(b.m_type){
case I.e_circles:e=c.R;
j=b.m_localPoint;
p=c.position.x+e.col1.x*j.x+e.col2.x*j.y;
c=c.position.y+
e.col1.y*j.x+e.col2.y*j.y;
e=d.R;
j=b.m_points[0].m_localPoint;
b=d.position.x+e.col1.x*j.x+e.col2.x*j.y;
d=d.position.y+e.col1.y*j.x+e.col2.y*j.y;
j=b-p;
e=d-c;
g=j*j+e*e;
g>Number.MIN_VALUE*Number.MIN_VALUE?(g=Math.sqrt(g),this.m_normal.x=j/g,this.m_normal.y=e/g):(this.m_normal.x=1,this.m_normal.y=0);
j=c+f*this.m_normal.y;
d-=m*this.m_normal.y;
this.m_points[0].x=0.5*(p+f*this.m_normal.x+(b-m*this.m_normal.x));
this.m_points[0].y=0.5*(j+d);
break;
case I.e_faceA:e=c.R;
j=b.m_localPlaneNormal;
g=e.col1.x*j.x+e.col2.x*
j.y;
r=e.col1.y*j.x+e.col2.y*j.y;
e=c.R;
j=b.m_localPoint;
u=c.position.x+e.col1.x*j.x+e.col2.x*j.y;
x=c.position.y+e.col1.y*j.x+e.col2.y*j.y;
this.m_normal.x=g;
this.m_normal.y=r;
for(p=0;
p<b.m_pointCount;
p++)e=d.R,j=b.m_points[p].m_localPoint,q=d.position.x+e.col1.x*j.x+e.col2.x*j.y,j=d.position.y+e.col1.y*j.x+e.col2.y*j.y,this.m_points[p].x=q+0.5*(f-(q-u)*g-(j-x)*r-m)*g,this.m_points[p].y=j+0.5*(f-(q-u)*g-(j-x)*r-m)*r;
break;
case I.e_faceB:e=d.R;
j=b.m_localPlaneNormal;
g=e.col1.x*j.x+e.col2.x*j.y;
r=e.col1.y*
j.x+e.col2.y*j.y;
e=d.R;
j=b.m_localPoint;
u=d.position.x+e.col1.x*j.x+e.col2.x*j.y;
x=d.position.y+e.col1.y*j.x+e.col2.y*j.y;
this.m_normal.x=-g;
this.m_normal.y=-r;
for(p=0;
p<b.m_pointCount;
p++)e=c.R,j=b.m_points[p].m_localPoint,q=c.position.x+e.col1.x*j.x+e.col2.x*j.y,j=c.position.y+e.col1.y*j.x+e.col2.y*j.y,this.m_points[p].x=q+0.5*(m-(q-u)*g-(j-x)*r-f)*g,this.m_points[p].y=j+0.5*(m-(q-u)*g-(j-x)*r-f)*r
}
}
};
f.ClipVertex=function(){
this.v=new q;
this.id=new y
};
f.prototype.Set=function(b){
this.v.SetV(b.v);

this.id.Set(b.id)
};
m.Features=function(){

};
Object.defineProperty(m.prototype,"referenceEdge",{
enumerable:!1,configurable:!0,get:function(){
return this._referenceEdge
}
});
Object.defineProperty(m.prototype,"referenceEdge",{
enumerable:!1,configurable:!0,set:function(b){
void 0===b&&(b=0);
this._referenceEdge=b;
this._m_id._key=this._m_id._key&4294967040|this._referenceEdge&255
}
});
Object.defineProperty(m.prototype,"incidentEdge",{
enumerable:!1,configurable:!0,get:function(){
return this._incidentEdge
}
});
Object.defineProperty(m.prototype,
"incidentEdge",{
enumerable:!1,configurable:!0,set:function(b){
void 0===b&&(b=0);
this._incidentEdge=b;
this._m_id._key=this._m_id._key&4294902015|this._incidentEdge<<8&65280
}
});
Object.defineProperty(m.prototype,"incidentVertex",{
enumerable:!1,configurable:!0,get:function(){
return this._incidentVertex
}
});
Object.defineProperty(m.prototype,"incidentVertex",{
enumerable:!1,configurable:!0,set:function(b){
void 0===b&&(b=0);
this._incidentVertex=b;
this._m_id._key=this._m_id._key&4278255615|this._incidentVertex<<
16&16711680
}
});
Object.defineProperty(m.prototype,"flip",{
enumerable:!1,configurable:!0,get:function(){
return this._flip
}
});
Object.defineProperty(m.prototype,"flip",{
enumerable:!1,configurable:!0,set:function(b){
void 0===b&&(b=0);
this._flip=b;
this._m_id._key=this._m_id._key&16777215|this._flip<<24&4278190080
}
})
})();

(function(){
var b=Box2D.Common.b2Settings,c=Box2D.Collision.Shapes.b2CircleShape,d=Box2D.Collision.Shapes.b2EdgeChainDef,e=Box2D.Collision.Shapes.b2EdgeShape,g=Box2D.Collision.Shapes.b2MassData,l=Box2D.Collision.Shapes.b2PolygonShape,s=Box2D.Collision.Shapes.b2Shape,q=Box2D.Common.Math.b2Mat22,t=Box2D.Common.Math.b2Math,B=Box2D.Common.Math.b2Transform,C=Box2D.Common.Math.b2Vec2,F=Box2D.Collision.b2Distance,y=Box2D.Collision.b2DistanceInput,z=Box2D.Collision.b2DistanceOutput,O=Box2D.Collision.b2DistanceProxy,
N=Box2D.Collision.b2SimplexCache;
Box2D.inherit(c,Box2D.Collision.Shapes.b2Shape);
c.prototype.__super=Box2D.Collision.Shapes.b2Shape.prototype;
c.b2CircleShape=function(){
Box2D.Collision.Shapes.b2Shape.b2Shape.apply(this,arguments);
this.m_p=new C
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
var e=d.R,g=c.p1.x-(d.position.x+(e.col1.x*this.m_p.x+e.col2.x*this.m_p.y));
d=c.p1.y-(d.position.y+(e.col1.y*this.m_p.x+e.col2.y*this.m_p.y));
var e=c.p2.x-c.p1.x,q=c.p2.y-c.p1.y,l=g*e+d*q,t=e*e+q*q,s=l*l-t*(g*g+d*d-this.m_radius*this.m_radius);
if(0>s||t<Number.MIN_VALUE)return!1;
l=-(l+Math.sqrt(s));
return 0<=l&&l<=c.maxFraction*
t?(l/=t,b.fraction=l,b.normal.x=g+l*e,b.normal.y=d+l*q,b.normal.Normalize(),!0):!1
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
d=t.MulX(d,this.m_p);
var g=-(t.Dot(b,d)-c);
if(g<-this.m_radius+Number.MIN_VALUE)return 0;
if(g>this.m_radius)return e.SetV(d),Math.PI*this.m_radius*this.m_radius;
c=this.m_radius*this.m_radius;
var q=g*g,g=c*(Math.asin(g/this.m_radius)+Math.PI/2)+g*Math.sqrt(c-q);
c=-2/3*Math.pow(c-q,1.5)/g;
e.x=d.x+b.x*c;
e.y=d.y+b.y*c;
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
this.m_type=s.e_circleShape;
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
this.s_supportVec=new C;
this.m_v1=new C;
this.m_v2=new C;
this.m_coreV1=new C;
this.m_coreV2=new C;
this.m_normal=new C;
this.m_direction=new C;
this.m_cornerDir1=new C;
this.m_cornerDir2=new C
};
e.prototype.TestPoint=function(){
return!1
};
e.prototype.RayCast=function(b,c,d){
var e,g=c.p2.x-c.p1.x,q=c.p2.y-c.p1.y;
e=d.R;
var l=d.position.x+(e.col1.x*this.m_v1.x+e.col2.x*this.m_v1.y),
t=d.position.y+(e.col1.y*this.m_v1.x+e.col2.y*this.m_v1.y),s=d.position.y+(e.col1.y*this.m_v2.x+e.col2.y*this.m_v2.y)-t;
d=-(d.position.x+(e.col1.x*this.m_v2.x+e.col2.x*this.m_v2.y)-l);
e=100*Number.MIN_VALUE;
var y=-(g*s+q*d);
if(y>e){
var l=c.p1.x-l,z=c.p1.y-t,t=l*s+z*d;
if(0<=t&&t<=c.maxFraction*y&&(c=-g*z+q*l,-e*y<=c&&c<=y*(1+e)))return b.fraction=t/y,c=Math.sqrt(s*s+d*d),b.normal.x=s/c,b.normal.y=d/c,!0
}return!1
};
e.prototype.ComputeAABB=function(b,c){
var d=c.R,e=c.position.x+(d.col1.x*this.m_v1.x+
d.col2.x*this.m_v1.y),g=c.position.y+(d.col1.y*this.m_v1.x+d.col2.y*this.m_v1.y),q=c.position.x+(d.col1.x*this.m_v2.x+d.col2.x*this.m_v2.y),d=c.position.y+(d.col1.y*this.m_v2.x+d.col2.y*this.m_v2.y);
e<q?(b.lowerBound.x=e,b.upperBound.x=q):(b.lowerBound.x=q,b.upperBound.x=e);
g<d?(b.lowerBound.y=g,b.upperBound.y=d):(b.lowerBound.y=d,b.upperBound.y=g)
};
e.prototype.ComputeMass=function(b){
b.mass=0;
b.center.SetV(this.m_v1);
b.I=0
};
e.prototype.ComputeSubmergedArea=function(b,c,d,e){
void 0===c&&(c=0);
var g=
new C(b.x*c,b.y*c),q=t.MulX(d,this.m_v1);
d=t.MulX(d,this.m_v2);
var l=t.Dot(b,q)-c;
b=t.Dot(b,d)-c;
if(0<l){
if(0<b)return 0;
q.x=-b/(l-b)*q.x+l/(l-b)*d.x;
q.y=-b/(l-b)*q.y+l/(l-b)*d.y
}else 0<b&&(d.x=-b/(l-b)*q.x+l/(l-b)*d.x,d.y=-b/(l-b)*q.y+l/(l-b)*d.y);
e.x=(g.x+q.x+d.x)/3;
e.y=(g.y+q.y+d.y)/3;
return 0.5*((q.x-g.x)*(d.y-g.y)-(q.y-g.y)*(d.x-g.x))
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
return new C(b.position.x+(c.col1.x*this.m_coreV1.x+c.col2.x*this.m_coreV1.y),b.position.y+(c.col1.y*this.m_coreV1.x+c.col2.y*this.m_coreV1.y))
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
var e=b.R,g=b.position.x+(e.col1.x*this.m_coreV1.x+e.col2.x*this.m_coreV1.y),q=b.position.y+(e.col1.y*this.m_coreV1.x+
e.col2.y*this.m_coreV1.y),l=b.position.x+(e.col1.x*this.m_coreV2.x+e.col2.x*this.m_coreV2.y);
b=b.position.y+(e.col1.y*this.m_coreV2.x+e.col2.y*this.m_coreV2.y);
g*c+q*d>l*c+b*d?(this.s_supportVec.x=g,this.s_supportVec.y=q):(this.s_supportVec.x=l,this.s_supportVec.y=b);
return this.s_supportVec
};
e.prototype.b2EdgeShape=function(c,d){
this.__super.b2Shape.call(this);
this.m_type=s.e_edgeShape;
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
g.b2MassData=function(){
this.mass=0;
this.center=new C(0,0);
this.I=0
};
Box2D.inherit(l,Box2D.Collision.Shapes.b2Shape);
l.prototype.__super=Box2D.Collision.Shapes.b2Shape.prototype;
l.b2PolygonShape=function(){
Box2D.Collision.Shapes.b2Shape.b2Shape.apply(this,arguments)
};
l.prototype.Copy=
function(){
var b=new l;
b.Set(this);
return b
};
l.prototype.Set=function(b){
this.__super.Set.call(this,b);
if(Box2D.is(b,l)){
b=b instanceof l?b:null;
this.m_centroid.SetV(b.m_centroid);
this.m_vertexCount=b.m_vertexCount;
this.Reserve(this.m_vertexCount);
for(var c=0;
c<this.m_vertexCount;
c++)this.m_vertices[c].SetV(b.m_vertices[c]),this.m_normals[c].SetV(b.m_normals[c])
}
};
l.prototype.SetAsArray=function(b,c){
void 0===c&&(c=0);
for(var d=new Vector,e=0,g,e=0;
e<b.length;
++e)g=b[e],d.push(g);
this.SetAsVector(d,
c)
};
l.AsArray=function(b,c){
void 0===c&&(c=0);
var d=new l;
d.SetAsArray(b,c);
return d
};
l.prototype.SetAsVector=function(c,d){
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
var g=parseInt(e),q=parseInt(e+1<this.m_vertexCount?e+1:0),g=t.SubtractVV(this.m_vertices[q],this.m_vertices[g]);
b.b2Assert(g.LengthSquared()>Number.MIN_VALUE);
this.m_normals[e].SetV(t.CrossVF(g,
1));
this.m_normals[e].Normalize()
}this.m_centroid=l.ComputeCentroid(this.m_vertices,this.m_vertexCount)
};
l.AsVector=function(b,c){
void 0===c&&(c=0);
var d=new l;
d.SetAsVector(b,c);
return d
};
l.prototype.SetAsBox=function(b,c){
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
l.AsBox=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
var d=new l;
d.SetAsBox(b,c);
return d
};
l.prototype.SetAsOrientedBox=function(b,c,d,e){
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
b=new B;
b.position=d;
b.R.Set(e);
for(d=0;
d<this.m_vertexCount;
++d)this.m_vertices[d]=t.MulX(b,this.m_vertices[d]),this.m_normals[d]=t.MulMV(b.R,this.m_normals[d])
};
l.AsOrientedBox=function(b,c,d,e){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===d&&(d=null);
void 0===e&&(e=0);
var g=new l;
g.SetAsOrientedBox(b,c,d,e);
return g
};
l.prototype.SetAsEdge=function(b,c){
this.m_vertexCount=2;
this.Reserve(2);
this.m_vertices[0].SetV(b);
this.m_vertices[1].SetV(c);
this.m_centroid.x=0.5*(b.x+c.x);

this.m_centroid.y=0.5*(b.y+c.y);
this.m_normals[0]=t.CrossVF(t.SubtractVV(c,b),1);
this.m_normals[0].Normalize();
this.m_normals[1].x=-this.m_normals[0].x;
this.m_normals[1].y=-this.m_normals[0].y
};
l.AsEdge=function(b,c){
var d=new l;
d.SetAsEdge(b,c);
return d
};
l.prototype.TestPoint=function(b,c){
var d;
d=b.R;
for(var e=c.x-b.position.x,g=c.y-b.position.y,q=e*d.col1.x+g*d.col1.y,l=e*d.col2.x+g*d.col2.y,t=0;
t<this.m_vertexCount;
++t)if(d=this.m_vertices[t],e=q-d.x,g=l-d.y,d=this.m_normals[t],0<d.x*e+d.y*g)return!1;

return!0
};
l.prototype.RayCast=function(b,c,d){
var e=0,g=c.maxFraction,q=0,l=0,t,s,q=c.p1.x-d.position.x,l=c.p1.y-d.position.y;
t=d.R;
var y=q*t.col1.x+l*t.col1.y,z=q*t.col2.x+l*t.col2.y,q=c.p2.x-d.position.x,l=c.p2.y-d.position.y;
t=d.R;
c=q*t.col1.x+l*t.col1.y-y;
t=q*t.col2.x+l*t.col2.y-z;
for(var B=-1,p=0;
p<this.m_vertexCount;
++p){
s=this.m_vertices[p];
q=s.x-y;
l=s.y-z;
s=this.m_normals[p];
q=s.x*q+s.y*l;
l=s.x*c+s.y*t;
if(0==l){
if(0>q)return!1
}else 0>l&&q<e*l?(e=q/l,B=p):0<l&&q<g*l&&(g=q/l);
if(g<e-Number.MIN_VALUE)return!1
}return 0<=
B?(b.fraction=e,t=d.R,s=this.m_normals[B],b.normal.x=t.col1.x*s.x+t.col2.x*s.y,b.normal.y=t.col1.y*s.x+t.col2.y*s.y,!0):!1
};
l.prototype.ComputeAABB=function(b,c){
for(var d=c.R,e=this.m_vertices[0],g=c.position.x+(d.col1.x*e.x+d.col2.x*e.y),q=c.position.y+(d.col1.y*e.x+d.col2.y*e.y),l=g,t=q,s=1;
s<this.m_vertexCount;
++s)var e=this.m_vertices[s],y=c.position.x+(d.col1.x*e.x+d.col2.x*e.y),e=c.position.y+(d.col1.y*e.x+d.col2.y*e.y),g=g<y?g:y,q=q<e?q:e,l=l>y?l:y,t=t>e?t:e;
b.lowerBound.x=g-this.m_radius;

b.lowerBound.y=q-this.m_radius;
b.upperBound.x=l+this.m_radius;
b.upperBound.y=t+this.m_radius
};
l.prototype.ComputeMass=function(b,c){
void 0===c&&(c=0);
if(2==this.m_vertexCount)b.center.x=0.5*(this.m_vertices[0].x+this.m_vertices[1].x),b.center.y=0.5*(this.m_vertices[0].y+this.m_vertices[1].y),b.mass=0,b.I=0;
else{
for(var d=0,e=0,g=0,q=0,l=1/3,t=0;
t<this.m_vertexCount;
++t)var s=this.m_vertices[t],y=t+1<this.m_vertexCount?this.m_vertices[parseInt(t+1)]:this.m_vertices[0],z=s.x-0,B=s.y-0,p=y.x-0,r=y.y-
0,E=z*r-B*p,x=0.5*E,g=g+x,d=d+x*l*(0+s.x+y.x),e=e+x*l*(0+s.y+y.y),s=z,q=q+E*(l*(0.25*(s*s+p*s+p*p)+(0*s+0*p))+0+(l*(0.25*(B*B+r*B+r*r)+(0*B+0*r))+0));
b.mass=c*g;
b.center.Set(d*(1/g),e*(1/g));
b.I=c*q
}
};
l.prototype.ComputeSubmergedArea=function(b,c,d,e){
void 0===c&&(c=0);
var q=t.MulTMV(d.R,b),l=c-t.Dot(b,d.position),s=new Vector_a2j_Number,y=0,z=-1;
c=-1;
var B=!1;
for(b=b=0;
b<this.m_vertexCount;
++b){
s[b]=t.Dot(q,this.m_vertices[b])-l;
var F=s[b]<-Number.MIN_VALUE;
0<b&&(F?B||(z=b-1,y++):B&&(c=b-1,y++));

B=F
}switch(y){
case 0:return B?(b=new g,this.ComputeMass(b,1),e.SetV(t.MulX(d,b.center)),b.mass):0;
case 1:-1==z?z=this.m_vertexCount-1:c=this.m_vertexCount-1
}b=parseInt((z+1)%this.m_vertexCount);
q=parseInt((c+1)%this.m_vertexCount);
l=(0-s[z])/(s[b]-s[z]);
s=(0-s[c])/(s[q]-s[c]);
z=new C(this.m_vertices[z].x*(1-l)+this.m_vertices[b].x*l,this.m_vertices[z].y*(1-l)+this.m_vertices[b].y*l);
c=new C(this.m_vertices[c].x*(1-s)+this.m_vertices[q].x*s,this.m_vertices[c].y*(1-s)+this.m_vertices[q].y*s);
s=0;
l=
new C;
for(y=this.m_vertices[b];
b!=q;
)b=(b+1)%this.m_vertexCount,B=b==q?c:this.m_vertices[b],F=0.5*((y.x-z.x)*(B.y-z.y)-(y.y-z.y)*(B.x-z.x)),s+=F,l.x+=F*(z.x+y.x+B.x)/3,l.y+=F*(z.y+y.y+B.y)/3,y=B;
l.Multiply(1/s);
e.SetV(t.MulX(d,l));
return s
};
l.prototype.GetVertexCount=function(){
return this.m_vertexCount
};
l.prototype.GetVertices=function(){
return this.m_vertices
};
l.prototype.GetNormals=function(){
return this.m_normals
};
l.prototype.GetSupport=function(b){
for(var c=0,d=this.m_vertices[0].x*b.x+this.m_vertices[0].y*
b.y,e=1;
e<this.m_vertexCount;
++e){
var g=this.m_vertices[e].x*b.x+this.m_vertices[e].y*b.y;
g>d&&(c=e,d=g)
}return c
};
l.prototype.GetSupportVertex=function(b){
for(var c=0,d=this.m_vertices[0].x*b.x+this.m_vertices[0].y*b.y,e=1;
e<this.m_vertexCount;
++e){
var g=this.m_vertices[e].x*b.x+this.m_vertices[e].y*b.y;
g>d&&(c=e,d=g)
}return this.m_vertices[c]
};
l.prototype.Validate=function(){
return!1
};
l.prototype.b2PolygonShape=function(){
this.__super.b2Shape.call(this);
this.m_type=s.e_polygonShape;
this.m_centroid=
new C;
this.m_vertices=new Vector;
this.m_normals=new Vector
};
l.prototype.Reserve=function(b){
void 0===b&&(b=0);
for(var c=parseInt(this.m_vertices.length);
c<b;
c++)this.m_vertices[c]=new C,this.m_normals[c]=new C
};
l.ComputeCentroid=function(b,c){
void 0===c&&(c=0);
for(var d=new C,e=0,g=1/3,q=0;
q<c;
++q){
var l=b[q],t=q+1<c?b[parseInt(q+1)]:b[0],s=0.5*((l.x-0)*(t.y-0)-(l.y-0)*(t.x-0)),e=e+s;
d.x+=s*g*(0+l.x+t.x);
d.y+=s*g*(0+l.y+t.y)
}d.x*=1/e;
d.y*=1/e;
return d
};
l.ComputeOBB=function(b,c,d){
void 0===d&&(d=
0);
for(var e=0,g=new Vector(d+1),e=0;
e<d;
++e)g[e]=c[e];
g[d]=g[0];
c=Number.MAX_VALUE;
for(e=1;
e<=d;
++e){
for(var q=g[parseInt(e-1)],l=g[e].x-q.x,t=g[e].y-q.y,s=Math.sqrt(l*l+t*t),l=l/s,t=t/s,y=-t,z=l,B=s=Number.MAX_VALUE,p=-Number.MAX_VALUE,r=-Number.MAX_VALUE,E=0;
E<d;
++E){
var x=g[E].x-q.x,L=g[E].y-q.y,J=l*x+t*L,x=y*x+z*L;
J<s&&(s=J);
x<B&&(B=x);
J>p&&(p=J);
x>r&&(r=x)
}E=(p-s)*(r-B);
E<0.95*c&&(c=E,b.R.col1.x=l,b.R.col1.y=t,b.R.col2.x=y,b.R.col2.y=z,l=0.5*(s+p),t=0.5*(B+r),y=b.R,b.center.x=q.x+(y.col1.x*
l+y.col2.x*t),b.center.y=q.y+(y.col1.y*l+y.col2.y*t),b.extents.x=0.5*(p-s),b.extents.y=0.5*(r-B))
}
};
Box2D.postDefs.push(function(){
Box2D.Collision.Shapes.b2PolygonShape.s_mat=new q
});
s.b2Shape=function(){

};
s.prototype.Copy=function(){
return null
};
s.prototype.Set=function(b){
this.m_radius=b.m_radius
};
s.prototype.GetType=function(){
return this.m_type
};
s.prototype.TestPoint=function(){
return!1
};
s.prototype.RayCast=function(){
return!1
};
s.prototype.ComputeAABB=function(){

};
s.prototype.ComputeMass=function(){

};

s.prototype.ComputeSubmergedArea=function(){
return 0
};
s.TestOverlap=function(b,c,d,e){
var g=new y;
g.proxyA=new O;
g.proxyA.Set(b);
g.proxyB=new O;
g.proxyB.Set(d);
g.transformA=c;
g.transformB=e;
g.useRadii=!0;
b=new N;
b.count=0;
c=new z;
F.Distance(c,b,g);
return c.distance<10*Number.MIN_VALUE
};
s.prototype.b2Shape=function(){
this.m_type=s.e_unknownShape;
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
b.prototype.b2Color=function(b,c,l){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===l&&(l=0);
this._r=Box2D.parseUInt(255*d.Clamp(b,0,1));
this._g=Box2D.parseUInt(255*d.Clamp(c,0,1));
this._b=Box2D.parseUInt(255*d.Clamp(l,0,1))
};
b.prototype.Set=function(b,c,l){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===l&&(l=0);
this._r=Box2D.parseUInt(255*d.Clamp(b,0,1));
this._g=
Box2D.parseUInt(255*d.Clamp(c,0,1));
this._b=Box2D.parseUInt(255*d.Clamp(l,0,1))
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
var b=Box2D.Common.Math.b2Mat22,c=Box2D.Common.Math.b2Mat33,d=Box2D.Common.Math.b2Math,e=Box2D.Common.Math.b2Sweep,g=Box2D.Common.Math.b2Transform,l=Box2D.Common.Math.b2Vec2,s=Box2D.Common.Math.b2Vec3;
b.b2Mat22=function(){
this.col1=new l;
this.col2=new l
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
var c=this.col1.x,d=this.col2.x,e=this.col1.y,g=this.col2.y,l=c*g-d*e;
0!=l&&(l=1/l);
b.col1.x=l*g;
b.col2.x=-l*d;
b.col1.y=-l*e;
b.col2.y=l*c;
return b
};
b.prototype.Solve=function(b,c,d){
void 0===c&&(c=0);
void 0===d&&(d=0);
var e=this.col1.x,g=this.col2.x,l=this.col1.y,s=this.col2.y,O=e*s-g*l;
0!=O&&(O=1/O);

b.x=O*(s*c-g*d);
b.y=O*(e*d-l*c);
return b
};
b.prototype.Abs=function(){
this.col1.Abs();
this.col2.Abs()
};
c.b2Mat33=function(){
this.col1=new s;
this.col2=new s;
this.col3=new s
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
var e=this.col1.x,g=this.col2.x,l=this.col1.y,s=this.col2.y,O=e*s-g*l;
0!=O&&(O=1/O);
b.x=O*(s*c-g*d);
b.y=O*(e*d-l*c);
return b
};
c.prototype.Solve33=function(b,c,d,e){
void 0===c&&(c=0);
void 0===d&&(d=0);
void 0===e&&(e=0);
var g=this.col1.x,
l=this.col1.y,s=this.col1.z,O=this.col2.x,N=this.col2.y,v=this.col2.z,H=this.col3.x,K=this.col3.y,P=this.col3.z,S=g*(N*P-v*K)+l*(v*H-O*P)+s*(O*K-N*H);
0!=S&&(S=1/S);
b.x=S*(c*(N*P-v*K)+d*(v*H-O*P)+e*(O*K-N*H));
b.y=S*(g*(d*P-e*K)+l*(e*H-c*P)+s*(c*K-d*H));
b.z=S*(g*(N*e-v*d)+l*(v*c-O*e)+s*(O*d-N*c));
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
return new l(c*b.y,-c*b.x)
};
d.CrossFV=function(b,c){
void 0===b&&(b=0);
return new l(-b*c.y,b*c.x)
};
d.MulMV=function(b,c){
return new l(b.col1.x*c.x+b.col2.x*c.y,b.col1.y*c.x+b.col2.y*c.y)
};
d.MulTMV=function(b,c){
return new l(d.Dot(c,b.col1),d.Dot(c,b.col2))
};
d.MulX=function(b,c){
var e=d.MulMV(b.R,c);
e.x+=b.position.x;
e.y+=b.position.y;
return e
};
d.MulXT=function(b,c){
var e=d.SubtractVV(c,b.position),g=e.x*b.R.col1.x+e.y*b.R.col1.y;
e.y=e.x*b.R.col2.x+e.y*b.R.col2.y;
e.x=g;
return e
};

d.AddVV=function(b,c){
return new l(b.x+c.x,b.y+c.y)
};
d.SubtractVV=function(b,c){
return new l(b.x-c.x,b.y-c.y)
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
return new l(b*c.x,b*c.y)
};
d.AddMM=function(c,e){
return b.FromVV(d.AddVV(c.col1,e.col1),d.AddVV(c.col2,e.col2))
};
d.MulMM=function(c,e){
return b.FromVV(d.MulMV(c,e.col1),d.MulMV(c,e.col2))
};
d.MulTMM=function(c,
e){
var g=new l(d.Dot(c.col1,e.col1),d.Dot(c.col2,e.col1)),s=new l(d.Dot(c.col1,e.col2),d.Dot(c.col2,e.col2));
return b.FromVV(g,s)
};
d.Abs=function(b){
void 0===b&&(b=0);
return 0<b?b:-b
};
d.AbsV=function(b){
return new l(d.Abs(b.x),d.Abs(b.y))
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
return new l(d.Min(b.x,c.x),d.Min(b.y,c.y))
};
d.Max=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);

return b>c?b:c
};
d.MaxV=function(b,c){
return new l(d.Max(b.x,c.x),d.Max(b.y,c.y))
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
Box2D.Common.Math.b2Math.b2Vec2_zero=new l(0,0);
Box2D.Common.Math.b2Math.b2Mat22_identity=b.FromVV(new l(1,0),new l(0,1));
Box2D.Common.Math.b2Math.b2Transform_identity=new g(d.b2Vec2_zero,d.b2Mat22_identity)
});
e.b2Sweep=function(){
this.localCenter=new l;
this.c0=new l;
this.c=new l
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
g.b2Transform=function(){
this.position=new l;
this.R=new b
};
g.prototype.b2Transform=function(b,c){
void 0===b&&(b=null);
void 0===c&&(c=null);
b&&(this.position.SetV(b),this.R.SetM(c))
};
g.prototype.Initialize=function(b,
c){
this.position.SetV(b);
this.R.SetM(c)
};
g.prototype.SetIdentity=function(){
this.position.SetZero();
this.R.SetIdentity()
};
g.prototype.Set=function(b){
this.position.SetV(b.position);
this.R.SetM(b.R)
};
g.prototype.GetAngle=function(){
return Math.atan2(this.R.col1.y,this.R.col1.x)
};
l.b2Vec2=function(){

};
l.prototype.b2Vec2=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
this.x=b;
this.y=c
};
l.prototype.SetZero=function(){
this.y=this.x=0
};
l.prototype.Set=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);

this.x=b;
this.y=c
};
l.prototype.SetV=function(b){
this.x=b.x;
this.y=b.y
};
l.prototype.GetNegative=function(){
return new l(-this.x,-this.y)
};
l.prototype.NegativeSelf=function(){
this.x=-this.x;
this.y=-this.y
};
l.Make=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
return new l(b,c)
};
l.prototype.Copy=function(){
return new l(this.x,this.y)
};
l.prototype.Add=function(b){
this.x+=b.x;
this.y+=b.y
};
l.prototype.Subtract=function(b){
this.x-=b.x;
this.y-=b.y
};
l.prototype.Multiply=function(b){
void 0===b&&(b=0);
this.x*=
b;
this.y*=b
};
l.prototype.MulM=function(b){
var c=this.x;
this.x=b.col1.x*c+b.col2.x*this.y;
this.y=b.col1.y*c+b.col2.y*this.y
};
l.prototype.MulTM=function(b){
var c=d.Dot(this,b.col1);
this.y=d.Dot(this,b.col2);
this.x=c
};
l.prototype.CrossVF=function(b){
void 0===b&&(b=0);
var c=this.x;
this.x=b*this.y;
this.y=-b*c
};
l.prototype.CrossFV=function(b){
void 0===b&&(b=0);
var c=this.x;
this.x=-b*this.y;
this.y=b*c
};
l.prototype.MinV=function(b){
this.x=this.x<b.x?this.x:b.x;
this.y=this.y<b.y?this.y:b.y
};
l.prototype.MaxV=
function(b){
this.x=this.x>b.x?this.x:b.x;
this.y=this.y>b.y?this.y:b.y
};
l.prototype.Abs=function(){
0>this.x&&(this.x=-this.x);
0>this.y&&(this.y=-this.y)
};
l.prototype.Length=function(){
return Math.sqrt(this.x*this.x+this.y*this.y)
};
l.prototype.LengthSquared=function(){
return this.x*this.x+this.y*this.y
};
l.prototype.Normalize=function(){
var b=Math.sqrt(this.x*this.x+this.y*this.y);
if(b<Number.MIN_VALUE)return 0;
var c=1/b;
this.x*=c;
this.y*=c;
return b
};
l.prototype.IsValid=function(){
return d.IsValid(this.x)&&
d.IsValid(this.y)
};
s.b2Vec3=function(){

};
s.prototype.b2Vec3=function(b,c,d){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===d&&(d=0);
this.x=b;
this.y=c;
this.z=d
};
s.prototype.SetZero=function(){
this.x=this.y=this.z=0
};
s.prototype.Set=function(b,c,d){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===d&&(d=0);
this.x=b;
this.y=c;
this.z=d
};
s.prototype.SetV=function(b){
this.x=b.x;
this.y=b.y;
this.z=b.z
};
s.prototype.GetNegative=function(){
return new s(-this.x,-this.y,-this.z)
};
s.prototype.NegativeSelf=function(){
this.x=
-this.x;
this.y=-this.y;
this.z=-this.z
};
s.prototype.Copy=function(){
return new s(this.x,this.y,this.z)
};
s.prototype.Add=function(b){
this.x+=b.x;
this.y+=b.y;
this.z+=b.z
};
s.prototype.Subtract=function(b){
this.x-=b.x;
this.y-=b.y;
this.z-=b.z
};
s.prototype.Multiply=function(b){
void 0===b&&(b=0);
this.x*=b;
this.y*=b;
this.z*=b
}
})();

(function(){
var b=Box2D.Common.Math.b2Math,c=Box2D.Common.Math.b2Sweep,d=Box2D.Common.Math.b2Transform,e=Box2D.Common.Math.b2Vec2,g=Box2D.Common.b2Color,l=Box2D.Common.b2Settings,s=Box2D.Collision.b2AABB,q=Box2D.Collision.b2ContactPoint,t=Box2D.Collision.b2DynamicTreeBroadPhase,B=Box2D.Collision.b2RayCastInput,C=Box2D.Collision.b2RayCastOutput,F=Box2D.Collision.Shapes.b2CircleShape,y=Box2D.Collision.Shapes.b2EdgeShape,z=Box2D.Collision.Shapes.b2MassData,O=Box2D.Collision.Shapes.b2PolygonShape,N=Box2D.Collision.Shapes.b2Shape,
v=Box2D.Dynamics.b2Body,H=Box2D.Dynamics.b2BodyDef,K=Box2D.Dynamics.b2ContactFilter,P=Box2D.Dynamics.b2ContactImpulse,S=Box2D.Dynamics.b2ContactListener,U=Box2D.Dynamics.b2ContactManager,I=Box2D.Dynamics.b2DebugDraw,X=Box2D.Dynamics.b2DestructionListener,Q=Box2D.Dynamics.b2FilterData,T=Box2D.Dynamics.b2Fixture,Z=Box2D.Dynamics.b2FixtureDef,V=Box2D.Dynamics.b2Island,p=Box2D.Dynamics.b2TimeStep,r=Box2D.Dynamics.b2World,E=Box2D.Dynamics.Contacts.b2Contact,x=Box2D.Dynamics.Contacts.b2ContactFactory,L=
Box2D.Dynamics.Contacts.b2ContactSolver,J=Box2D.Dynamics.Joints.b2Joint,G=Box2D.Dynamics.Joints.b2PulleyJoint;
v.b2Body=function(){
this.m_xf=new d;
this.m_sweep=new c;
this.m_linearVelocity=new e;
this.m_force=new e
};
v.prototype.connectEdges=function(c,d,e){
void 0===e&&(e=0);
var p=Math.atan2(d.GetDirectionVector().y,d.GetDirectionVector().x);
e=b.MulFV(Math.tan(0.5*(p-e)),d.GetDirectionVector());
e=b.SubtractVV(e,d.GetNormalVector());
e=b.MulFV(l.b2_toiSlop,e);
e=b.AddVV(e,d.GetVertex1());
var g=b.AddVV(c.GetDirectionVector(),
d.GetDirectionVector());
g.Normalize();
var r=0<b.Dot(c.GetDirectionVector(),d.GetNormalVector());
c.SetNextEdge(d,e,g,r);
d.SetPrevEdge(c,e,g,r);
return p
};
v.prototype.CreateFixture=function(b){
if(!0==this.m_world.IsLocked())return null;
var c=new T;
c.Create(this,this.m_xf,b);
this.m_flags&v.e_activeFlag&&c.CreateProxy(this.m_world.m_contactManager.m_broadPhase,this.m_xf);
c.m_next=this.m_fixtureList;
this.m_fixtureList=c;
++this.m_fixtureCount;
c.m_body=this;
0<c.m_density&&this.ResetMassData();
this.m_world.m_flags|=
r.e_newFixture;
return c
};
v.prototype.CreateFixture2=function(b,c){
void 0===c&&(c=0);
var d=new Z;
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
var d=c.contact,c=c.next,e=d.GetFixtureA(),p=d.GetFixtureB();
(b==e||b==p)&&this.m_world.m_contactManager.Destroy(d)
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
for(var d=this.GetLinearVelocity().Copy(),e=this.GetAngularVelocity(),p=this.GetWorldCenter(),
g=this.m_world.CreateBody(this.GetDefinition()),r,x=this.m_fixtureList;
x;
)if(c(x)){
var l=x.m_next;
r?r.m_next=l:this.m_fixtureList=l;
this.m_fixtureCount--;
x.m_next=g.m_fixtureList;
g.m_fixtureList=x;
g.m_fixtureCount++;
x.m_body=g;
x=l
}else r=x,x=x.m_next;
this.ResetMassData();
g.ResetMassData();
r=this.GetWorldCenter();
c=g.GetWorldCenter();
r=b.AddVV(d,b.CrossFV(e,b.SubtractVV(r,p)));
d=b.AddVV(d,b.CrossFV(e,b.SubtractVV(c,p)));
this.SetLinearVelocity(r);
g.SetLinearVelocity(d);
this.SetAngularVelocity(e);
g.SetAngularVelocity(e);

this.SynchronizeFixtures();
g.SynchronizeFixtures();
return g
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
c.m_body=p;
c=d
}e.m_fixtureCount=0;
var e=this,p=b;
e.GetWorldCenter();
p.GetWorldCenter();
e.GetLinearVelocity().Copy();
p.GetLinearVelocity().Copy();
e.GetAngularVelocity();
p.GetAngularVelocity();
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
l.b2Assert(!1==this.m_world.IsLocked());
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
var p=d.GetMassData();
this.m_mass+=p.mass;
c.x+=p.center.x*p.mass;
c.y+=p.center.y*p.mass;
this.m_I+=p.I
}0<this.m_mass?(this.m_invMass=1/this.m_mass,c.x*=this.m_invMass,c.y*=this.m_invMass):this.m_invMass=this.m_mass=1;
0<this.m_I&&0==(this.m_flags&v.e_fixedRotationFlag)?(this.m_I-=this.m_mass*(c.x*c.x+c.y*c.y),this.m_I*=this.m_inertiaScale,l.b2Assert(0<this.m_I),this.m_invI=1/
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
K.b2ContactFilter=function(){

};
K.prototype.ShouldCollide=function(b,c){
var d=b.GetFilterData(),e=c.GetFilterData();
return d.groupIndex==e.groupIndex&&0!=d.groupIndex?
0<d.groupIndex:0!=(d.maskBits&e.categoryBits)&&0!=(d.categoryBits&e.maskBits)
};
K.prototype.RayCollide=function(b,c){
return!b?!0:this.ShouldCollide(b instanceof T?b:null,c)
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.b2ContactFilter.b2_defaultFilter=new K
});
P.b2ContactImpulse=function(){
this.normalImpulses=new Vector_a2j_Number(l.b2_maxManifoldPoints);
this.tangentImpulses=new Vector_a2j_Number(l.b2_maxManifoldPoints)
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
this.m_contactFilter=K.b2_defaultFilter;
this.m_contactListener=S.b2_defaultListener;
this.m_contactFactory=new x(this.m_allocator);
this.m_broadPhase=new t
};
U.prototype.AddPair=function(b,c){
var d=b instanceof T?b:null,
e=c instanceof T?c:null,p=d.GetBody(),g=e.GetBody();
if(p!=g){
for(var r=g.GetContactList();
r;
){
if(r.other==p){
var x=r.contact.GetFixtureA(),l=r.contact.GetFixtureB();
if(x==d&&l==e||x==e&&l==d)return
}r=r.next
}!1!=g.ShouldCollide(p)&&!1!=this.m_contactFilter.ShouldCollide(d,e)&&(r=this.m_contactFactory.Create(d,e),d=r.GetFixtureA(),e=r.GetFixtureB(),p=d.m_body,g=e.m_body,r.m_prev=null,r.m_next=this.m_world.m_contactList,null!=this.m_world.m_contactList&&(this.m_world.m_contactList.m_prev=r),this.m_world.m_contactList=
r,r.m_nodeA.contact=r,r.m_nodeA.other=g,r.m_nodeA.prev=null,r.m_nodeA.next=p.m_contactList,null!=p.m_contactList&&(p.m_contactList.prev=r.m_nodeA),p.m_contactList=r.m_nodeA,r.m_nodeB.contact=r,r.m_nodeB.other=p,r.m_nodeB.prev=null,r.m_nodeB.next=g.m_contactList,null!=g.m_contactList&&(g.m_contactList.prev=r.m_nodeB),g.m_contactList=r.m_nodeB,++this.m_world.m_contactCount)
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
var c=b.GetFixtureA(),d=b.GetFixtureB(),e=c.GetBody(),p=d.GetBody();
if(!1==e.IsAwake()&&!1==p.IsAwake())b=b.GetNext();
else{
if(b.m_flags&E.e_filterFlag){
if(!1==p.ShouldCollide(e)){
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
}b.m_flags&=~E.e_filterFlag
}!1==this.m_broadPhase.TestOverlap(c.m_proxy,d.m_proxy)?(c=b,b=c.GetNext(),this.Destroy(c)):(b.Update(this.m_contactListener),b=b.GetNext())
}
}
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.b2ContactManager.s_evalCP=new q
});
I.b2DebugDraw=function(){

};
I.prototype.b2DebugDraw=function(){

};
I.prototype.SetFlags=function(){

};
I.prototype.GetFlags=function(){

};
I.prototype.AppendFlags=function(){

};
I.prototype.ClearFlags=function(){

};
I.prototype.SetSprite=
function(){

};
I.prototype.GetSprite=function(){

};
I.prototype.SetDrawScale=function(){

};
I.prototype.GetDrawScale=function(){

};
I.prototype.SetLineThickness=function(){

};
I.prototype.GetLineThickness=function(){

};
I.prototype.SetAlpha=function(){

};
I.prototype.GetAlpha=function(){

};
I.prototype.SetFillAlpha=function(){

};
I.prototype.GetFillAlpha=function(){

};
I.prototype.SetXFormScale=function(){

};
I.prototype.GetXFormScale=function(){

};
I.prototype.DrawPolygon=function(){

};
I.prototype.DrawSolidPolygon=function(){

};

I.prototype.DrawCircle=function(){

};
I.prototype.DrawSolidCircle=function(){

};
I.prototype.DrawSegment=function(){

};
I.prototype.DrawTransform=function(){

};
Box2D.postDefs.push(function(){
Box2D.Dynamics.b2DebugDraw.e_shapeBit=1;
Box2D.Dynamics.b2DebugDraw.e_jointBit=2;
Box2D.Dynamics.b2DebugDraw.e_aabbBit=4;
Box2D.Dynamics.b2DebugDraw.e_pairBit=8;
Box2D.Dynamics.b2DebugDraw.e_centerOfMassBit=16;
Box2D.Dynamics.b2DebugDraw.e_controllerBit=32
});
X.b2DestructionListener=function(){

};
X.prototype.SayGoodbyeJoint=
function(){

};
X.prototype.SayGoodbyeFixture=function(){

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
var c=b.contact,d=c.GetFixtureA(),e=c.GetFixtureB();
if(d==this||e==this)c.SetSensor(d.IsSensor()||e.IsSensor());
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
var c=b.contact,d=c.GetFixtureA(),e=c.GetFixtureB();
(d==this||e==this)&&c.FlagForFiltering();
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
null==b&&(b=new z);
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
this.m_aabb=new s;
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
T.prototype.Synchronize=function(c,d,e){
if(this.m_proxy){
var p=new s,g=new s;
this.m_shape.ComputeAABB(p,d);
this.m_shape.ComputeAABB(g,e);
this.m_aabb.Combine(p,g);
d=b.SubtractVV(e.position,d.position);
c.MoveProxy(this.m_proxy,this.m_aabb,d)
}
};
Z.b2FixtureDef=function(){
this.filter=new Q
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
V.b2Island=function(){

};
V.prototype.b2Island=function(){
this.m_bodies=new Vector;
this.m_contacts=new Vector;
this.m_joints=new Vector
};
V.prototype.Initialize=function(b,c,d,e,p,g){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===d&&(d=0);
var r=0;
this.m_bodyCapacity=b;
this.m_contactCapacity=c;
this.m_jointCapacity=d;
this.m_jointCount=this.m_contactCount=
this.m_bodyCount=0;
this.m_allocator=e;
this.m_listener=p;
this.m_contactSolver=g;
for(r=this.m_bodies.length;
r<b;
r++)this.m_bodies[r]=null;
for(r=this.m_contacts.length;
r<c;
r++)this.m_contacts[r]=null;
for(r=this.m_joints.length;
r<d;
r++)this.m_joints[r]=null
};
V.prototype.Clear=function(){
this.m_jointCount=this.m_contactCount=this.m_bodyCount=0
};
V.prototype.Solve=function(c,d,e){
for(var p=0,g=0,r,p=0;
p<this.m_bodyCount;
++p)g=this.m_bodies[p],g.GetType()==v.b2_dynamicBody&&(g.m_linearVelocity.x+=c.dt*(d.x+
g.m_invMass*g.m_force.x),g.m_linearVelocity.y+=c.dt*(d.y+g.m_invMass*g.m_force.y),g.m_angularVelocity+=c.dt*g.m_invI*g.m_torque,g.m_linearVelocity.Multiply(b.Clamp(1-c.dt*g.m_linearDamping,0,1)),g.m_angularVelocity*=b.Clamp(1-c.dt*g.m_angularDamping,0,1));
this.m_contactSolver.Initialize(c,this.m_contacts,this.m_contactCount,this.m_allocator);
d=this.m_contactSolver;
d.InitVelocityConstraints(c);
for(p=0;
p<this.m_jointCount;
++p)r=this.m_joints[p],r.InitVelocityConstraints(c);
for(p=0;
p<c.velocityIterations;
++p){
for(g=
0;
g<this.m_jointCount;
++g)r=this.m_joints[g],r.SolveVelocityConstraints(c);
d.SolveVelocityConstraints()
}for(p=0;
p<this.m_jointCount;
++p)r=this.m_joints[p],r.FinalizeVelocityConstraints();
d.FinalizeVelocityConstraints();
for(p=0;
p<this.m_bodyCount;
++p)if(g=this.m_bodies[p],g.GetType()!=v.b2_staticBody){
var x=c.dt*g.m_linearVelocity.x,E=c.dt*g.m_linearVelocity.y;
x*x+E*E>l.b2_maxTranslationSquared&&(g.m_linearVelocity.Normalize(),g.m_linearVelocity.x*=l.b2_maxTranslation*c.inv_dt,g.m_linearVelocity.y*=
l.b2_maxTranslation*c.inv_dt);
x=c.dt*g.m_angularVelocity;
x*x>l.b2_maxRotationSquared&&(g.m_angularVelocity=0>g.m_angularVelocity?-l.b2_maxRotation*c.inv_dt:l.b2_maxRotation*c.inv_dt);
g.m_sweep.c0.SetV(g.m_sweep.c);
g.m_sweep.a0=g.m_sweep.a;
g.m_sweep.c.x+=c.dt*g.m_linearVelocity.x;
g.m_sweep.c.y+=c.dt*g.m_linearVelocity.y;
g.m_sweep.a+=c.dt*g.m_angularVelocity;
g.SynchronizeTransform()
}for(p=0;
p<c.positionIterations;
++p){
x=d.SolvePositionConstraints(l.b2_contactBaumgarte);
E=!0;
for(g=0;
g<this.m_jointCount;
++g)r=
this.m_joints[g],r=r.SolvePositionConstraints(l.b2_contactBaumgarte),E=E&&r;
if(x&&E)break
}this.Report(d.m_constraints);
if(e){
e=Number.MAX_VALUE;
d=l.b2_linearSleepTolerance*l.b2_linearSleepTolerance;
x=l.b2_angularSleepTolerance*l.b2_angularSleepTolerance;
for(p=0;
p<this.m_bodyCount;
++p)g=this.m_bodies[p],g.GetType()!=v.b2_staticBody&&(0==(g.m_flags&v.e_allowSleepFlag)&&(e=g.m_sleepTime=0),0==(g.m_flags&v.e_allowSleepFlag)||g.m_angularVelocity*g.m_angularVelocity>x||b.Dot(g.m_linearVelocity,g.m_linearVelocity)>
d?e=g.m_sleepTime=0:(g.m_sleepTime+=c.dt,e=b.Min(e,g.m_sleepTime)));
if(e>=l.b2_timeToSleep)for(p=0;
p<this.m_bodyCount;
++p)g=this.m_bodies[p],g.SetAwake(!1)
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
var p=b.dt*d.m_linearVelocity.x,g=b.dt*d.m_linearVelocity.y;
p*p+g*g>l.b2_maxTranslationSquared&&(d.m_linearVelocity.Normalize(),d.m_linearVelocity.x*=l.b2_maxTranslation*b.inv_dt,d.m_linearVelocity.y*=l.b2_maxTranslation*b.inv_dt);
p=b.dt*d.m_angularVelocity;
p*p>l.b2_maxRotationSquared&&(d.m_angularVelocity=0>d.m_angularVelocity?-l.b2_maxRotation*b.inv_dt:l.b2_maxRotation*b.inv_dt);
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
p=e.SolvePositionConstraints(0.75);
g=!0;
for(d=0;
d<this.m_jointCount;
++d)var r=this.m_joints[d].SolvePositionConstraints(l.b2_contactBaumgarte),g=g&&r;
if(p&&g)break
}this.Report(e.m_constraints)
};
V.prototype.Report=function(b){
if(null!=this.m_listener)for(var c=0;
c<this.m_contactCount;
++c){
for(var d=this.m_contacts[c],
e=b[c],p=0;
p<e.pointCount;
++p)V.s_impulse.normalImpulses[p]=e.points[p].normalImpulse,V.s_impulse.tangentImpulses[p]=e.points[p].tangentImpulse;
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
p.b2TimeStep=function(){

};
p.prototype.Set=function(b){
this.dt=b.dt;
this.inv_dt=b.inv_dt;
this.positionIterations=b.positionIterations;
this.velocityIterations=b.velocityIterations;
this.warmStarting=b.warmStarting
};
r.b2World=function(){
this.s_stack=new Vector;
this.m_contactManager=new U;
this.m_contactSolver=new L;
this.m_island=new V
};
r.prototype.b2World=function(b,c){
this.m_controllerList=this.m_jointList=this.m_contactList=this.m_bodyList=this.m_debugDraw=this.m_destructionListener=null;
this.m_controllerCount=
this.m_jointCount=this.m_contactCount=this.m_bodyCount=0;
r.m_warmStarting=!0;
r.m_continuousPhysics=!0;
this.m_allowSleep=c;
this.m_gravity=b;
this.m_inv_dt0=0;
this.m_contactManager.m_world=this;
this.m_groundBody=this.CreateBody(new H)
};
r.prototype.SetDestructionListener=function(b){
this.m_destructionListener=b
};
r.prototype.SetContactFilter=function(b){
this.m_contactManager.m_contactFilter=b
};
r.prototype.SetContactListener=function(b){
this.m_contactManager.m_contactListener=b
};
r.prototype.SetDebugDraw=
function(b){
this.m_debugDraw=b
};
r.prototype.SetBroadPhase=function(b){
var c=this.m_contactManager.m_broadPhase;
this.m_contactManager.m_broadPhase=b;
for(var d=this.m_bodyList;
d;
d=d.m_next)for(var e=d.m_fixtureList;
e;
e=e.m_next)e.m_proxy=b.CreateProxy(c.GetFatAABB(e.m_proxy),e)
};
r.prototype.Validate=function(){
this.m_contactManager.m_broadPhase.Validate()
};
r.prototype.GetProxyCount=function(){
return this.m_contactManager.m_broadPhase.GetProxyCount()
};
r.prototype.CreateBody=function(b){
if(!0==this.IsLocked())return null;

b=new v(b,this);
b.m_prev=null;
if(b.m_next=this.m_bodyList)this.m_bodyList.m_prev=b;
this.m_bodyList=b;
++this.m_bodyCount;
return b
};
r.prototype.DestroyBody=function(b){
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
r.prototype.CreateJoint=function(b){
var c=J.Create(b,null);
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

r.prototype.DestroyJoint=function(b){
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
J.Destroy(b,null);
--this.m_jointCount;
if(!1==c)for(b=e.GetContactList();
b;
)b.other==d&&b.contact.FlagForFiltering(),b=b.next
};
r.prototype.AddController=function(b){
b.m_next=this.m_controllerList;
b.m_prev=null;
this.m_controllerList=b;
b.m_world=this;
this.m_controllerCount++;
return b
};
r.prototype.RemoveController=function(b){
b.m_prev&&(b.m_prev.m_next=
b.m_next);
b.m_next&&(b.m_next.m_prev=b.m_prev);
this.m_controllerList==b&&(this.m_controllerList=b.m_next);
this.m_controllerCount--
};
r.prototype.CreateController=function(b){
if(b.m_world!=this)throw Error("Controller can only be a member of one world");
b.m_next=this.m_controllerList;
b.m_prev=null;
this.m_controllerList&&(this.m_controllerList.m_prev=b);
this.m_controllerList=b;
++this.m_controllerCount;
b.m_world=this;
return b
};
r.prototype.DestroyController=function(b){
b.Clear();
b.m_next&&(b.m_next.m_prev=
b.m_prev);
b.m_prev&&(b.m_prev.m_next=b.m_next);
b==this.m_controllerList&&(this.m_controllerList=b.m_next);
--this.m_controllerCount
};
r.prototype.SetWarmStarting=function(b){
r.m_warmStarting=b
};
r.prototype.SetContinuousPhysics=function(b){
r.m_continuousPhysics=b
};
r.prototype.GetBodyCount=function(){
return this.m_bodyCount
};
r.prototype.GetJointCount=function(){
return this.m_jointCount
};
r.prototype.GetContactCount=function(){
return this.m_contactCount
};
r.prototype.SetGravity=function(b){
this.m_gravity=
b
};
r.prototype.GetGravity=function(){
return this.m_gravity
};
r.prototype.GetGroundBody=function(){
return this.m_groundBody
};
r.prototype.Step=function(b,c,d){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===d&&(d=0);
this.m_flags&r.e_newFixture&&(this.m_contactManager.FindNewContacts(),this.m_flags&=~r.e_newFixture);
this.m_flags|=r.e_locked;
var e=r.s_timestep2;
e.dt=b;
e.velocityIterations=c;
e.positionIterations=d;
e.inv_dt=0<b?1/b:0;
e.dtRatio=this.m_inv_dt0*b;
e.warmStarting=r.m_warmStarting;
this.m_contactManager.Collide();

0<e.dt&&this.Solve(e);
r.m_continuousPhysics&&0<e.dt&&this.SolveTOI(e);
0<e.dt&&(this.m_inv_dt0=e.inv_dt);
this.m_flags&=~r.e_locked
};
r.prototype.ClearForces=function(){
for(var b=this.m_bodyList;
b;
b=b.m_next)b.m_force.SetZero(),b.m_torque=0
};
r.prototype.DrawDebugData=function(){
if(null!=this.m_debugDraw){
this.m_debugDraw.m_sprite.graphics.clear();
var b=this.m_debugDraw.GetFlags(),c,d,p;
new e;
new e;
new e;
var x;
new s;
new s;
new e;
new e;
new e;
new e;
var l=new g(0,0,0);
if(b&I.e_shapeBit)for(c=this.m_bodyList;
c;
c=
c.m_next){
x=c.m_xf;
for(d=c.GetFixtureList();
d;
d=d.m_next)p=d.GetShape(),!1==c.IsActive()?l.Set(0.5,0.5,0.3):c.GetType()==v.b2_staticBody?l.Set(0.5,0.9,0.5):c.GetType()==v.b2_kinematicBody?l.Set(0.5,0.5,0.9):!1==c.IsAwake()?l.Set(0.6,0.6,0.6):l.Set(0.9,0.7,0.7),this.DrawShape(p,x,l)
}if(b&I.e_jointBit)for(c=this.m_jointList;
c;
c=c.m_next)this.DrawJoint(c);
if(b&I.e_controllerBit)for(c=this.m_controllerList;
c;
c=c.m_next)c.Draw(this.m_debugDraw);
if(b&I.e_pairBit){
l.Set(0.3,0.9,0.9);
for(c=this.m_contactManager.m_contactList;
c;
c=
c.GetNext())p=c.GetFixtureA(),d=c.GetFixtureB(),p=p.GetAABB().GetCenter(),d=d.GetAABB().GetCenter(),this.m_debugDraw.DrawSegment(p,d,l)
}if(b&I.e_aabbBit){
p=this.m_contactManager.m_broadPhase;
x=[new e,new e,new e,new e];
for(c=this.m_bodyList;
c;
c=c.GetNext())if(!1!=c.IsActive())for(d=c.GetFixtureList();
d;
d=d.GetNext()){
var E=p.GetFatAABB(d.m_proxy);
x[0].Set(E.lowerBound.x,E.lowerBound.y);
x[1].Set(E.upperBound.x,E.lowerBound.y);
x[2].Set(E.upperBound.x,E.upperBound.y);
x[3].Set(E.lowerBound.x,E.upperBound.y);

this.m_debugDraw.DrawPolygon(x,4,l)
}
}if(b&I.e_centerOfMassBit)for(c=this.m_bodyList;
c;
c=c.m_next)x=r.s_xf,x.R=c.m_xf.R,x.position=c.GetWorldCenter(),this.m_debugDraw.DrawTransform(x)
}
};
r.prototype.QueryAABB=function(b,c){
var d=this.m_contactManager.m_broadPhase;
d.Query(function(c){
return b(d.GetUserData(c))
},c)
};
r.prototype.QueryShape=function(b,c,e){
void 0===e&&(e=null);
null==e&&(e=new d,e.SetIdentity());
var p=this.m_contactManager.m_broadPhase,g=new s;
c.ComputeAABB(g,e);
p.Query(function(d){
d=p.GetUserData(d)instanceof
T?p.GetUserData(d):null;
return N.TestOverlap(c,e,d.GetShape(),d.GetBody().GetTransform())?b(d):!0
},g)
};
r.prototype.QueryPoint=function(b,c){
var d=this.m_contactManager.m_broadPhase,e=new s;
e.lowerBound.Set(c.x-l.b2_linearSlop,c.y-l.b2_linearSlop);
e.upperBound.Set(c.x+l.b2_linearSlop,c.y+l.b2_linearSlop);
d.Query(function(e){
e=d.GetUserData(e)instanceof T?d.GetUserData(e):null;
return e.TestPoint(c)?b(e):!0
},e)
};
r.prototype.RayCast=function(b,c,d){
var p=this.m_contactManager.m_broadPhase,g=new C,r=new B(c,
d);
p.RayCast(function(r,x){
var l=p.GetUserData(x),l=l instanceof T?l:null;
if(l.RayCast(g,r)){
var j=g.fraction,E=new e((1-j)*c.x+j*d.x,(1-j)*c.y+j*d.y);
return b(l,E,g.normal,j)
}return r.maxFraction
},r)
};
r.prototype.RayCastOne=function(b,c){
var d;
this.RayCast(function(b,c,f,e){
void 0===e&&(e=0);
d=b;
return e
},b,c);
return d
};
r.prototype.RayCastAll=function(b,c){
var d=new Vector;
this.RayCast(function(b){
d[d.length]=b;
return 1
},b,c);
return d
};
r.prototype.GetBodyList=function(){
return this.m_bodyList
};
r.prototype.GetJointList=
function(){
return this.m_jointList
};
r.prototype.GetContactList=function(){
return this.m_contactList
};
r.prototype.IsLocked=function(){
return 0<(this.m_flags&r.e_locked)
};
r.prototype.Solve=function(b){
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
e.m_next)e.m_flags&=~E.e_islandFlag;
for(e=this.m_jointList;
e;
e=e.m_next)e.m_islandFlag=!1;
parseInt(this.m_bodyCount);
for(var e=this.s_stack,p=this.m_bodyList;
p;
p=p.m_next)if(!(p.m_flags&v.e_islandFlag)&&!(!1==p.IsAwake()||!1==p.IsActive())&&p.GetType()!=v.b2_staticBody){
d.Clear();
var g=0;
e[g++]=p;
for(p.m_flags|=v.e_islandFlag;
0<g;
)if(c=e[--g],d.AddBody(c),!1==c.IsAwake()&&c.SetAwake(!0),c.GetType()!=v.b2_staticBody){
for(var r,x=c.m_contactList;
x;
x=x.next)if(!(x.contact.m_flags&E.e_islandFlag)&&!(!0==
x.contact.IsSensor()||!1==x.contact.IsEnabled()||!1==x.contact.IsTouching()))d.AddContact(x.contact),x.contact.m_flags|=E.e_islandFlag,r=x.other,r.m_flags&v.e_islandFlag||(e[g++]=r,r.m_flags|=v.e_islandFlag);
for(c=c.m_jointList;
c;
c=c.next)!0!=c.joint.m_islandFlag&&(r=c.other,!1!=r.IsActive()&&(d.AddJoint(c.joint),c.joint.m_islandFlag=!0,r.m_flags&v.e_islandFlag||(e[g++]=r,r.m_flags|=v.e_islandFlag)))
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
r.prototype.SolveTOI=function(b){
var c,d,e,p=this.m_island;
p.Initialize(this.m_bodyCount,l.b2_maxTOIContactsPerIsland,l.b2_maxTOIJointsPerIsland,null,this.m_contactManager.m_contactListener,this.m_contactSolver);
var g=r.s_queue;
for(c=this.m_bodyList;
c;
c=
c.m_next)c.m_flags&=~v.e_islandFlag,c.m_sweep.t0=0;
for(e=this.m_contactList;
e;
e=e.m_next)e.m_flags&=~(E.e_toiFlag|E.e_islandFlag);
for(e=this.m_jointList;
e;
e=e.m_next)e.m_islandFlag=!1;
for(;
){
var x=null,G=1;
for(e=this.m_contactList;
e;
e=e.m_next)if(!(!0==e.IsSensor()||!1==e.IsEnabled()||!1==e.IsContinuous())){
if(e.m_flags&E.e_toiFlag)c=e.m_toi;
else{
c=e.m_fixtureA;
d=e.m_fixtureB;
c=c.m_body;
d=d.m_body;
if((c.GetType()!=v.b2_dynamicBody||!1==c.IsAwake())&&(d.GetType()!=v.b2_dynamicBody||!1==d.IsAwake()))continue;

var L=c.m_sweep.t0;
c.m_sweep.t0<d.m_sweep.t0?(L=d.m_sweep.t0,c.m_sweep.Advance(L)):d.m_sweep.t0<c.m_sweep.t0&&(L=c.m_sweep.t0,d.m_sweep.Advance(L));
c=e.ComputeTOI(c.m_sweep,d.m_sweep);
l.b2Assert(0<=c&&1>=c);
0<c&&1>c&&(c=(1-c)*L+c,1<c&&(c=1));
e.m_toi=c;
e.m_flags|=E.e_toiFlag
}Number.MIN_VALUE<c&&c<G&&(x=e,G=c)
}if(null==x||1-100*Number.MIN_VALUE<G)break;
c=x.m_fixtureA;
d=x.m_fixtureB;
c=c.m_body;
d=d.m_body;
r.s_backupA.Set(c.m_sweep);
r.s_backupB.Set(d.m_sweep);
c.Advance(G);
d.Advance(G);
x.Update(this.m_contactManager.m_contactListener);

x.m_flags&=~E.e_toiFlag;
if(!0==x.IsSensor()||!1==x.IsEnabled())c.m_sweep.Set(r.s_backupA),d.m_sweep.Set(r.s_backupB),c.SynchronizeTransform(),d.SynchronizeTransform();
else if(!1!=x.IsTouching()){
c.GetType()!=v.b2_dynamicBody&&(c=d);
p.Clear();
x=e=0;
g[e+x++]=c;
for(c.m_flags|=v.e_islandFlag;
0<x;
)if(c=g[e++],--x,p.AddBody(c),!1==c.IsAwake()&&c.SetAwake(!0),c.GetType()==v.b2_dynamicBody){
for(d=c.m_contactList;
d&&p.m_contactCount!=p.m_contactCapacity;
d=d.next)if(!(d.contact.m_flags&E.e_islandFlag)&&!(!0==
d.contact.IsSensor()||!1==d.contact.IsEnabled()||!1==d.contact.IsTouching()))p.AddContact(d.contact),d.contact.m_flags|=E.e_islandFlag,L=d.other,L.m_flags&v.e_islandFlag||(L.GetType()!=v.b2_staticBody&&(L.Advance(G),L.SetAwake(!0)),g[e+x]=L,++x,L.m_flags|=v.e_islandFlag);
for(c=c.m_jointList;
c;
c=c.next)p.m_jointCount!=p.m_jointCapacity&&!0!=c.joint.m_islandFlag&&(L=c.other,!1!=L.IsActive()&&(p.AddJoint(c.joint),c.joint.m_islandFlag=!0,L.m_flags&v.e_islandFlag||(L.GetType()!=v.b2_staticBody&&(L.Advance(G),
L.SetAwake(!0)),g[e+x]=L,++x,L.m_flags|=v.e_islandFlag)))
}e=r.s_timestep;
e.warmStarting=!1;
e.dt=(1-G)*b.dt;
e.inv_dt=1/e.dt;
e.dtRatio=0;
e.velocityIterations=b.velocityIterations;
e.positionIterations=b.positionIterations;
p.SolveTOI(e);
for(G=G=0;
G<p.m_bodyCount;
++G)if(c=p.m_bodies[G],c.m_flags&=~v.e_islandFlag,!1!=c.IsAwake()&&c.GetType()==v.b2_dynamicBody){
c.SynchronizeFixtures();
for(d=c.m_contactList;
d;
d=d.next)d.contact.m_flags&=~E.e_toiFlag
}for(G=0;
G<p.m_contactCount;
++G)e=p.m_contacts[G],e.m_flags&=
~(E.e_toiFlag|E.e_islandFlag);
for(G=0;
G<p.m_jointCount;
++G)e=p.m_joints[G],e.m_islandFlag=!1;
this.m_contactManager.FindNewContacts()
}
}
};
r.prototype.DrawJoint=function(b){
var c=b.GetBodyA(),d=b.GetBodyB(),e=c.m_xf.position,p=d.m_xf.position,g=b.GetAnchorA(),x=b.GetAnchorB(),l=r.s_jointColor;
switch(b.m_type){
case J.e_distanceJoint:this.m_debugDraw.DrawSegment(g,x,l);
break;
case J.e_pulleyJoint:c=b instanceof G?b:null;
b=c.GetGroundAnchorA();
c=c.GetGroundAnchorB();
this.m_debugDraw.DrawSegment(b,g,l);
this.m_debugDraw.DrawSegment(c,
x,l);
this.m_debugDraw.DrawSegment(b,c,l);
break;
case J.e_mouseJoint:this.m_debugDraw.DrawSegment(g,x,l);
break;
default:c!=this.m_groundBody&&this.m_debugDraw.DrawSegment(e,g,l),this.m_debugDraw.DrawSegment(g,x,l),d!=this.m_groundBody&&this.m_debugDraw.DrawSegment(p,x,l)
}
};
r.prototype.DrawShape=function(c,d,e){
switch(c.m_type){
case N.e_circleShape:var p=c instanceof F?c:null;
this.m_debugDraw.DrawSolidCircle(b.MulX(d,p.m_p),p.m_radius,d.R.col1,e);
break;
case N.e_polygonShape:p=c instanceof O?c:null;
c=
parseInt(p.GetVertexCount());
for(var g=p.GetVertices(),r=new Vector(c),p=0;
p<c;
++p)r[p]=b.MulX(d,g[p]);
this.m_debugDraw.DrawSolidPolygon(r,c,e);
break;
case N.e_edgeShape:p=c instanceof y?c:null,this.m_debugDraw.DrawSegment(b.MulX(d,p.GetVertex1()),b.MulX(d,p.GetVertex2()),e)
}
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.b2World.s_timestep2=new p;
Box2D.Dynamics.b2World.s_xf=new d;
Box2D.Dynamics.b2World.s_backupA=new c;
Box2D.Dynamics.b2World.s_backupB=new c;
Box2D.Dynamics.b2World.s_timestep=new p;

Box2D.Dynamics.b2World.s_queue=new Vector;
Box2D.Dynamics.b2World.s_jointColor=new g(0.5,0.8,0.8);
Box2D.Dynamics.b2World.e_newFixture=1;
Box2D.Dynamics.b2World.e_locked=2
})
})();

(function(){
var b=Box2D.Collision.Shapes.b2CircleShape,c=Box2D.Collision.Shapes.b2EdgeShape,d=Box2D.Collision.Shapes.b2PolygonShape,e=Box2D.Collision.Shapes.b2Shape,g=Box2D.Dynamics.Contacts.b2CircleContact,l=Box2D.Dynamics.Contacts.b2Contact,s=Box2D.Dynamics.Contacts.b2ContactConstraint,q=Box2D.Dynamics.Contacts.b2ContactConstraintPoint,t=Box2D.Dynamics.Contacts.b2ContactEdge,B=Box2D.Dynamics.Contacts.b2ContactFactory,C=Box2D.Dynamics.Contacts.b2ContactRegister,F=Box2D.Dynamics.Contacts.b2ContactResult,
y=Box2D.Dynamics.Contacts.b2ContactSolver,z=Box2D.Dynamics.Contacts.b2EdgeAndCircleContact,O=Box2D.Dynamics.Contacts.b2NullContact,N=Box2D.Dynamics.Contacts.b2PolyAndCircleContact,v=Box2D.Dynamics.Contacts.b2PolyAndEdgeContact,H=Box2D.Dynamics.Contacts.b2PolygonContact,K=Box2D.Dynamics.Contacts.b2PositionSolverManifold,P=Box2D.Dynamics.b2Body,S=Box2D.Dynamics.b2TimeStep,U=Box2D.Common.b2Settings,I=Box2D.Common.Math.b2Mat22,X=Box2D.Common.Math.b2Math,Q=Box2D.Common.Math.b2Vec2,T=Box2D.Collision.b2Collision,
Z=Box2D.Collision.b2ContactID,V=Box2D.Collision.b2Manifold,p=Box2D.Collision.b2TimeOfImpact,r=Box2D.Collision.b2TOIInput,E=Box2D.Collision.b2WorldManifold;
Box2D.inherit(g,Box2D.Dynamics.Contacts.b2Contact);
g.prototype.__super=Box2D.Dynamics.Contacts.b2Contact.prototype;
g.b2CircleContact=function(){
Box2D.Dynamics.Contacts.b2Contact.b2Contact.apply(this,arguments)
};
g.Create=function(){
return new g
};
g.Destroy=function(){

};
g.prototype.Reset=function(b,c){
this.__super.Reset.call(this,b,c)
};
g.prototype.Evaluate=
function(){
var c=this.m_fixtureA.GetBody(),d=this.m_fixtureB.GetBody();
T.CollideCircles(this.m_manifold,this.m_fixtureA.GetShape()instanceof b?this.m_fixtureA.GetShape():null,c.m_xf,this.m_fixtureB.GetShape()instanceof b?this.m_fixtureB.GetShape():null,d.m_xf)
};
l.b2Contact=function(){
this.m_nodeA=new t;
this.m_nodeB=new t;
this.m_manifold=new V;
this.m_oldManifold=new V
};
l.prototype.GetManifold=function(){
return this.m_manifold
};
l.prototype.GetWorldManifold=function(b){
var c=this.m_fixtureA.GetBody(),
d=this.m_fixtureB.GetBody(),e=this.m_fixtureA.GetShape(),f=this.m_fixtureB.GetShape();
b.Initialize(this.m_manifold,c.GetTransform(),e.m_radius,d.GetTransform(),f.m_radius)
};
l.prototype.IsTouching=function(){
return(this.m_flags&l.e_touchingFlag)==l.e_touchingFlag
};
l.prototype.IsContinuous=function(){
return(this.m_flags&l.e_continuousFlag)==l.e_continuousFlag
};
l.prototype.SetSensor=function(b){
this.m_flags=b?this.m_flags|l.e_sensorFlag:this.m_flags&~l.e_sensorFlag
};
l.prototype.IsSensor=function(){
return(this.m_flags&
l.e_sensorFlag)==l.e_sensorFlag
};
l.prototype.SetEnabled=function(b){
this.m_flags=b?this.m_flags|l.e_enabledFlag:this.m_flags&~l.e_enabledFlag
};
l.prototype.IsEnabled=function(){
return(this.m_flags&l.e_enabledFlag)==l.e_enabledFlag
};
l.prototype.GetNext=function(){
return this.m_next
};
l.prototype.GetFixtureA=function(){
return this.m_fixtureA
};
l.prototype.GetFixtureB=function(){
return this.m_fixtureB
};
l.prototype.FlagForFiltering=function(){
this.m_flags|=l.e_filterFlag
};
l.prototype.b2Contact=function(){

};

l.prototype.Reset=function(b,c){
void 0===b&&(b=null);
void 0===c&&(c=null);
this.m_flags=l.e_enabledFlag;
if(!b||!c)this.m_fixtureB=this.m_fixtureA=null;
else{
if(b.IsSensor()||c.IsSensor())this.m_flags|=l.e_sensorFlag;
var d=b.GetBody(),e=c.GetBody();
if(d.GetType()!=P.b2_dynamicBody||d.IsBullet()||e.GetType()!=P.b2_dynamicBody||e.IsBullet())this.m_flags|=l.e_continuousFlag;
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
l.prototype.Update=function(b){
var c=this.m_oldManifold;
this.m_oldManifold=this.m_manifold;
this.m_manifold=c;
this.m_flags|=l.e_enabledFlag;
var d=!1,c=(this.m_flags&l.e_touchingFlag)==l.e_touchingFlag,p=this.m_fixtureA.m_body,f=this.m_fixtureB.m_body,g=this.m_fixtureA.m_aabb.TestOverlap(this.m_fixtureB.m_aabb);
if(this.m_flags&l.e_sensorFlag)g&&(d=this.m_fixtureA.GetShape(),
g=this.m_fixtureB.GetShape(),p=p.GetTransform(),f=f.GetTransform(),d=e.TestOverlap(d,p,g,f)),this.m_manifold.m_pointCount=0;
else{
this.m_flags=p.GetType()!=P.b2_dynamicBody||p.IsBullet()||f.GetType()!=P.b2_dynamicBody||f.IsBullet()?this.m_flags|l.e_continuousFlag:this.m_flags&~l.e_continuousFlag;
if(g){
this.Evaluate();
d=0<this.m_manifold.m_pointCount;
for(g=0;
g<this.m_manifold.m_pointCount;
++g){
var r=this.m_manifold.m_points[g];
r.m_normalImpulse=0;
r.m_tangentImpulse=0;
for(var n=r.m_id,E=0;
E<this.m_oldManifold.m_pointCount;
++E){
var q=
this.m_oldManifold.m_points[E];
if(q.m_id.key==n.key){
r.m_normalImpulse=q.m_normalImpulse;
r.m_tangentImpulse=q.m_tangentImpulse;
break
}
}
}
}else this.m_manifold.m_pointCount=0;
d!=c&&(p.SetAwake(!0),f.SetAwake(!0))
}this.m_flags=d?this.m_flags|l.e_touchingFlag:this.m_flags&~l.e_touchingFlag;
!1==c&&!0==d&&b.BeginContact(this);
!0==c&&!1==d&&b.EndContact(this);
0==(this.m_flags&l.e_sensorFlag)&&b.PreSolve(this,this.m_oldManifold)
};
l.prototype.Evaluate=function(){

};
l.prototype.ComputeTOI=function(b,c){
l.s_input.proxyA.Set(this.m_fixtureA.GetShape());

l.s_input.proxyB.Set(this.m_fixtureB.GetShape());
l.s_input.sweepA=b;
l.s_input.sweepB=c;
l.s_input.tolerance=U.b2_linearSlop;
return p.TimeOfImpact(l.s_input)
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
Box2D.Dynamics.Contacts.b2Contact.s_input=new r
});
s.b2ContactConstraint=function(){
this.localPlaneNormal=new Q;
this.localPoint=new Q;
this.normal=new Q;
this.normalMass=new I;
this.K=new I
};
s.prototype.b2ContactConstraint=function(){
this.points=new Vector(U.b2_maxManifoldPoints);
for(var b=0;
b<U.b2_maxManifoldPoints;
b++)this.points[b]=new q
};
q.b2ContactConstraintPoint=function(){
this.localPoint=new Q;
this.rA=new Q;
this.rB=new Q
};
t.b2ContactEdge=function(){

};
B.b2ContactFactory=function(){

};
B.prototype.b2ContactFactory=
function(b){
this.m_allocator=b;
this.InitializeRegisters()
};
B.prototype.AddType=function(b,c,d,e){
void 0===d&&(d=0);
void 0===e&&(e=0);
this.m_registers[d][e].createFcn=b;
this.m_registers[d][e].destroyFcn=c;
this.m_registers[d][e].primary=!0;
d!=e&&(this.m_registers[e][d].createFcn=b,this.m_registers[e][d].destroyFcn=c,this.m_registers[e][d].primary=!1)
};
B.prototype.InitializeRegisters=function(){
this.m_registers=new Vector(e.e_shapeTypeCount);
for(var b=0;
b<e.e_shapeTypeCount;
b++){
this.m_registers[b]=
new Vector(e.e_shapeTypeCount);
for(var c=0;
c<e.e_shapeTypeCount;
c++)this.m_registers[b][c]=new C
}this.AddType(g.Create,g.Destroy,e.e_circleShape,e.e_circleShape);
this.AddType(N.Create,N.Destroy,e.e_polygonShape,e.e_circleShape);
this.AddType(H.Create,H.Destroy,e.e_polygonShape,e.e_polygonShape);
this.AddType(z.Create,z.Destroy,e.e_edgeShape,e.e_circleShape);
this.AddType(v.Create,v.Destroy,e.e_polygonShape,e.e_edgeShape)
};
B.prototype.Create=function(b,c){
var d=parseInt(b.GetType()),e=parseInt(c.GetType()),
d=this.m_registers[d][e];
if(d.pool)return e=d.pool,d.pool=e.m_next,d.poolCount--,e.Reset(b,c),e;
e=d.createFcn;
return null!=e?(d.primary?(e=e(this.m_allocator),e.Reset(b,c)):(e=e(this.m_allocator),e.Reset(c,b)),e):null
};
B.prototype.Destroy=function(b){
0<b.m_manifold.m_pointCount&&(b.m_fixtureA.m_body.SetAwake(!0),b.m_fixtureB.m_body.SetAwake(!0));
var c=parseInt(b.m_fixtureA.GetType()),d=parseInt(b.m_fixtureB.GetType()),c=this.m_registers[c][d];
c.poolCount++;
b.m_next=c.pool;
c.pool=b;
c=c.destroyFcn;

c(b,this.m_allocator)
};
C.b2ContactRegister=function(){

};
F.b2ContactResult=function(){
this.position=new Q;
this.normal=new Q;
this.id=new Z
};
y.b2ContactSolver=function(){
this.m_step=new S;
this.m_constraints=new Vector
};
y.prototype.b2ContactSolver=function(){

};
y.prototype.Initialize=function(b,c,d,e){
void 0===d&&(d=0);
var f;
this.m_step.Set(b);
this.m_allocator=e;
for(this.m_constraintCount=d;
this.m_constraints.length<this.m_constraintCount;
)this.m_constraints[this.m_constraints.length]=new s;
for(b=0;
b<
d;
++b){
f=c[b];
e=f.m_fixtureA;
var p=f.m_fixtureB,g=e.m_shape.m_radius,r=p.m_shape.m_radius,l=e.m_body,E=p.m_body,q=f.GetManifold(),t=U.b2MixFriction(e.GetFriction(),p.GetFriction()),v=U.b2MixRestitution(e.GetRestitution(),p.GetRestitution()),j=l.m_linearVelocity.x,z=l.m_linearVelocity.y,F=E.m_linearVelocity.x,B=E.m_linearVelocity.y,C=l.m_angularVelocity,H=E.m_angularVelocity;
U.b2Assert(0<q.m_pointCount);
y.s_worldManifold.Initialize(q,l.m_xf,g,E.m_xf,r);
p=y.s_worldManifold.m_normal.x;
f=y.s_worldManifold.m_normal.y;

e=this.m_constraints[b];
e.bodyA=l;
e.bodyB=E;
e.manifold=q;
e.normal.x=p;
e.normal.y=f;
e.pointCount=q.m_pointCount;
e.friction=t;
e.restitution=v;
e.localPlaneNormal.x=q.m_localPlaneNormal.x;
e.localPlaneNormal.y=q.m_localPlaneNormal.y;
e.localPoint.x=q.m_localPoint.x;
e.localPoint.y=q.m_localPoint.y;
e.radius=g+r;
e.type=q.m_type;
for(g=0;
g<e.pointCount;
++g){
t=q.m_points[g];
r=e.points[g];
r.normalImpulse=t.m_normalImpulse;
r.tangentImpulse=t.m_tangentImpulse;
r.localPoint.SetV(t.m_localPoint);
var t=r.rA.x=y.s_worldManifold.m_points[g].x-
l.m_sweep.c.x,v=r.rA.y=y.s_worldManifold.m_points[g].y-l.m_sweep.c.y,K=r.rB.x=y.s_worldManifold.m_points[g].x-E.m_sweep.c.x,O=r.rB.y=y.s_worldManifold.m_points[g].y-E.m_sweep.c.y,N=t*f-v*p,I=K*f-O*p,N=N*N,I=I*I;
r.normalMass=1/(l.m_invMass+E.m_invMass+l.m_invI*N+E.m_invI*I);
var P=l.m_mass*l.m_invMass+E.m_mass*E.m_invMass,P=P+(l.m_mass*l.m_invI*N+E.m_mass*E.m_invI*I);
r.equalizedMass=1/P;
I=f;
P=-p;
N=t*P-v*I;
I=K*P-O*I;
N*=N;
I*=I;
r.tangentMass=1/(l.m_invMass+E.m_invMass+l.m_invI*N+E.m_invI*I);
r.velocityBias=
0;
t=e.normal.x*(F+-H*O-j- -C*v)+e.normal.y*(B+H*K-z-C*t);
t<-U.b2_velocityThreshold&&(r.velocityBias+=-e.restitution*t)
}2==e.pointCount&&(B=e.points[0],F=e.points[1],q=l.m_invMass,l=l.m_invI,j=E.m_invMass,E=E.m_invI,z=B.rA.x*f-B.rA.y*p,B=B.rB.x*f-B.rB.y*p,C=F.rA.x*f-F.rA.y*p,F=F.rB.x*f-F.rB.y*p,p=q+j+l*z*z+E*B*B,f=q+j+l*C*C+E*F*F,E=q+j+l*z*C+E*B*F,p*p<100*(p*f-E*E)?(e.K.col1.Set(p,E),e.K.col2.Set(E,f),e.K.GetInverse(e.normalMass)):e.pointCount=1)
}
};
y.prototype.InitVelocityConstraints=function(b){
for(var c=
0;
c<this.m_constraintCount;
++c){
var d=this.m_constraints[c],e=d.bodyA,f=d.bodyB,p=e.m_invMass,g=e.m_invI,r=f.m_invMass,l=f.m_invI,E=d.normal.x,q=d.normal.y,s=q,t=-E,j=0,v=0;
if(b.warmStarting){
v=d.pointCount;
for(j=0;
j<v;
++j){
var y=d.points[j];
y.normalImpulse*=b.dtRatio;
y.tangentImpulse*=b.dtRatio;
var z=y.normalImpulse*E+y.tangentImpulse*s,F=y.normalImpulse*q+y.tangentImpulse*t;
e.m_angularVelocity-=g*(y.rA.x*F-y.rA.y*z);
e.m_linearVelocity.x-=p*z;
e.m_linearVelocity.y-=p*F;
f.m_angularVelocity+=l*(y.rB.x*
F-y.rB.y*z);
f.m_linearVelocity.x+=r*z;
f.m_linearVelocity.y+=r*F
}
}else{
v=d.pointCount;
for(j=0;
j<v;
++j)e=d.points[j],e.normalImpulse=0,e.tangentImpulse=0
}
}
};
y.prototype.SolveVelocityConstraints=function(){
for(var b=0,c,d=0,e=0,f=0,p=0,g=0,r=0,l=0,E,q=0;
q<this.m_constraintCount;
++q){
var f=this.m_constraints[q],s=f.bodyA,t=f.bodyB,j=s.m_angularVelocity,v=t.m_angularVelocity,y=s.m_linearVelocity,z=t.m_linearVelocity,F=s.m_invMass,B=s.m_invI,C=t.m_invMass,H=t.m_invI,r=f.normal.x,K=l=f.normal.y;
E=-r;
g=f.friction;

for(b=0;
b<f.pointCount;
b++)c=f.points[b],d=z.x-v*c.rB.y-y.x+j*c.rA.y,e=z.y+v*c.rB.x-y.y-j*c.rA.x,d=d*K+e*E,d=c.tangentMass*-d,e=g*c.normalImpulse,e=X.Clamp(c.tangentImpulse+d,-e,e),d=e-c.tangentImpulse,p=d*K,d*=E,y.x-=F*p,y.y-=F*d,j-=B*(c.rA.x*d-c.rA.y*p),z.x+=C*p,z.y+=C*d,v+=H*(c.rB.x*d-c.rB.y*p),c.tangentImpulse=e;
parseInt(f.pointCount);
if(1==f.pointCount)c=f.points[0],d=z.x+-v*c.rB.y-y.x- -j*c.rA.y,e=z.y+v*c.rB.x-y.y-j*c.rA.x,f=d*r+e*l,d=-c.normalMass*(f-c.velocityBias),e=c.normalImpulse+d,e=0<
e?e:0,d=e-c.normalImpulse,p=d*r,d*=l,y.x-=F*p,y.y-=F*d,j-=B*(c.rA.x*d-c.rA.y*p),z.x+=C*p,z.y+=C*d,v+=H*(c.rB.x*d-c.rB.y*p),c.normalImpulse=e;
else{
c=f.points[0];
var b=f.points[1],d=c.normalImpulse,g=b.normalImpulse,I=(z.x-v*c.rB.y-y.x+j*c.rA.y)*r+(z.y+v*c.rB.x-y.y-j*c.rA.x)*l,N=(z.x-v*b.rB.y-y.x+j*b.rA.y)*r+(z.y+v*b.rB.x-y.y-j*b.rA.x)*l,e=I-c.velocityBias,p=N-b.velocityBias;
E=f.K;
e-=E.col1.x*d+E.col2.x*g;
for(p-=E.col1.y*d+E.col2.y*g;
){
E=f.normalMass;
K=-(E.col1.x*e+E.col2.x*p);
E=-(E.col1.y*e+E.col2.y*
p);
if(0<=K&&0<=E){
d=K-d;
g=E-g;
f=d*r;
d*=l;
r*=g;
l*=g;
y.x-=F*(f+r);
y.y-=F*(d+l);
j-=B*(c.rA.x*d-c.rA.y*f+b.rA.x*l-b.rA.y*r);
z.x+=C*(f+r);
z.y+=C*(d+l);
v+=H*(c.rB.x*d-c.rB.y*f+b.rB.x*l-b.rB.y*r);
c.normalImpulse=K;
b.normalImpulse=E;
break
}K=-c.normalMass*e;
E=0;
N=f.K.col1.y*K+p;
if(0<=K&&0<=N){
d=K-d;
g=E-g;
f=d*r;
d*=l;
r*=g;
l*=g;
y.x-=F*(f+r);
y.y-=F*(d+l);
j-=B*(c.rA.x*d-c.rA.y*f+b.rA.x*l-b.rA.y*r);
z.x+=C*(f+r);
z.y+=C*(d+l);
v+=H*(c.rB.x*d-c.rB.y*f+b.rB.x*l-b.rB.y*r);
c.normalImpulse=K;
b.normalImpulse=E;
break
}K=0;

E=-b.normalMass*p;
I=f.K.col2.x*E+e;
if(0<=E&&0<=I){
d=K-d;
g=E-g;
f=d*r;
d*=l;
r*=g;
l*=g;
y.x-=F*(f+r);
y.y-=F*(d+l);
j-=B*(c.rA.x*d-c.rA.y*f+b.rA.x*l-b.rA.y*r);
z.x+=C*(f+r);
z.y+=C*(d+l);
v+=H*(c.rB.x*d-c.rB.y*f+b.rB.x*l-b.rB.y*r);
c.normalImpulse=K;
b.normalImpulse=E;
break
}E=K=0;
I=e;
N=p;
if(0<=I&&0<=N){
d=K-d;
g=E-g;
f=d*r;
d*=l;
r*=g;
l*=g;
y.x-=F*(f+r);
y.y-=F*(d+l);
j-=B*(c.rA.x*d-c.rA.y*f+b.rA.x*l-b.rA.y*r);
z.x+=C*(f+r);
z.y+=C*(d+l);
v+=H*(c.rB.x*d-c.rB.y*f+b.rB.x*l-b.rB.y*r);
c.normalImpulse=K;
b.normalImpulse=E;
break
}break
}
}s.m_angularVelocity=
j;
t.m_angularVelocity=v
}
};
y.prototype.FinalizeVelocityConstraints=function(){
for(var b=0;
b<this.m_constraintCount;
++b)for(var c=this.m_constraints[b],d=c.manifold,e=0;
e<c.pointCount;
++e){
var f=d.m_points[e],p=c.points[e];
f.m_normalImpulse=p.normalImpulse;
f.m_tangentImpulse=p.tangentImpulse
}
};
y.prototype.SolvePositionConstraints=function(b){
void 0===b&&(b=0);
for(var c=0,d=0;
d<this.m_constraintCount;
d++){
var e=this.m_constraints[d],f=e.bodyA,p=e.bodyB,g=f.m_mass*f.m_invMass,r=f.m_mass*f.m_invI,l=p.m_mass*
p.m_invMass,E=p.m_mass*p.m_invI;
y.s_psm.Initialize(e);
for(var q=y.s_psm.m_normal,s=0;
s<e.pointCount;
s++){
var v=e.points[s],j=y.s_psm.m_points[s],t=y.s_psm.m_separations[s],z=j.x-f.m_sweep.c.x,F=j.y-f.m_sweep.c.y,B=j.x-p.m_sweep.c.x,j=j.y-p.m_sweep.c.y,c=c<t?c:t,t=X.Clamp(b*(t+U.b2_linearSlop),-U.b2_maxLinearCorrection,0),t=-v.equalizedMass*t,v=t*q.x,t=t*q.y;
f.m_sweep.c.x-=g*v;
f.m_sweep.c.y-=g*t;
f.m_sweep.a-=r*(z*t-F*v);
f.SynchronizeTransform();
p.m_sweep.c.x+=l*v;
p.m_sweep.c.y+=l*t;
p.m_sweep.a+=E*
(B*t-j*v);
p.SynchronizeTransform()
}
}return c>-1.5*U.b2_linearSlop
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.Contacts.b2ContactSolver.s_worldManifold=new E;
Box2D.Dynamics.Contacts.b2ContactSolver.s_psm=new K
});
Box2D.inherit(z,Box2D.Dynamics.Contacts.b2Contact);
z.prototype.__super=Box2D.Dynamics.Contacts.b2Contact.prototype;
z.b2EdgeAndCircleContact=function(){
Box2D.Dynamics.Contacts.b2Contact.b2Contact.apply(this,arguments)
};
z.Create=function(){
return new z
};
z.Destroy=function(){

};
z.prototype.Reset=
function(b,c){
this.__super.Reset.call(this,b,c)
};
z.prototype.Evaluate=function(){
var d=this.m_fixtureA.GetBody(),e=this.m_fixtureB.GetBody();
this.b2CollideEdgeAndCircle(this.m_manifold,this.m_fixtureA.GetShape()instanceof c?this.m_fixtureA.GetShape():null,d.m_xf,this.m_fixtureB.GetShape()instanceof b?this.m_fixtureB.GetShape():null,e.m_xf)
};
z.prototype.b2CollideEdgeAndCircle=function(){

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
U.b2Assert(b.GetType()==e.e_polygonShape);
U.b2Assert(c.GetType()==e.e_circleShape)
};
N.prototype.Evaluate=function(){
var c=this.m_fixtureA.m_body,e=this.m_fixtureB.m_body;
T.CollidePolygonAndCircle(this.m_manifold,this.m_fixtureA.GetShape()instanceof d?this.m_fixtureA.GetShape():null,c.m_xf,this.m_fixtureB.GetShape()instanceof b?this.m_fixtureB.GetShape():null,e.m_xf)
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
U.b2Assert(b.GetType()==e.e_polygonShape);
U.b2Assert(c.GetType()==e.e_edgeShape)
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
T.CollidePolygons(this.m_manifold,this.m_fixtureA.GetShape()instanceof d?this.m_fixtureA.GetShape():null,b.m_xf,this.m_fixtureB.GetShape()instanceof d?this.m_fixtureB.GetShape():null,c.m_xf)
};
K.b2PositionSolverManifold=function(){

};
K.prototype.b2PositionSolverManifold=function(){
this.m_normal=new Q;
this.m_separations=new Vector_a2j_Number(U.b2_maxManifoldPoints);
this.m_points=new Vector(U.b2_maxManifoldPoints);
for(var b=0;
b<U.b2_maxManifoldPoints;
b++)this.m_points[b]=
new Q
};
K.prototype.Initialize=function(b){
U.b2Assert(0<b.pointCount);
var c=0,d=0,e=0,f,p=0,g=0;
switch(b.type){
case V.e_circles:f=b.bodyA.m_xf.R;
e=b.localPoint;
c=b.bodyA.m_xf.position.x+(f.col1.x*e.x+f.col2.x*e.y);
d=b.bodyA.m_xf.position.y+(f.col1.y*e.x+f.col2.y*e.y);
f=b.bodyB.m_xf.R;
e=b.points[0].localPoint;
p=b.bodyB.m_xf.position.x+(f.col1.x*e.x+f.col2.x*e.y);
f=b.bodyB.m_xf.position.y+(f.col1.y*e.x+f.col2.y*e.y);
var e=p-c,g=f-d,r=e*e+g*g;
r>Number.MIN_VALUE*Number.MIN_VALUE?(r=Math.sqrt(r),this.m_normal.x=
e/r,this.m_normal.y=g/r):(this.m_normal.x=1,this.m_normal.y=0);
this.m_points[0].x=0.5*(c+p);
this.m_points[0].y=0.5*(d+f);
this.m_separations[0]=e*this.m_normal.x+g*this.m_normal.y-b.radius;
break;
case V.e_faceA:f=b.bodyA.m_xf.R;
e=b.localPlaneNormal;
this.m_normal.x=f.col1.x*e.x+f.col2.x*e.y;
this.m_normal.y=f.col1.y*e.x+f.col2.y*e.y;
f=b.bodyA.m_xf.R;
e=b.localPoint;
p=b.bodyA.m_xf.position.x+(f.col1.x*e.x+f.col2.x*e.y);
g=b.bodyA.m_xf.position.y+(f.col1.y*e.x+f.col2.y*e.y);
f=b.bodyB.m_xf.R;
for(c=0;
c<b.pointCount;
++c)e=
b.points[c].localPoint,d=b.bodyB.m_xf.position.x+(f.col1.x*e.x+f.col2.x*e.y),e=b.bodyB.m_xf.position.y+(f.col1.y*e.x+f.col2.y*e.y),this.m_separations[c]=(d-p)*this.m_normal.x+(e-g)*this.m_normal.y-b.radius,this.m_points[c].x=d,this.m_points[c].y=e;
break;
case V.e_faceB:f=b.bodyB.m_xf.R;
e=b.localPlaneNormal;
this.m_normal.x=f.col1.x*e.x+f.col2.x*e.y;
this.m_normal.y=f.col1.y*e.x+f.col2.y*e.y;
f=b.bodyB.m_xf.R;
e=b.localPoint;
p=b.bodyB.m_xf.position.x+(f.col1.x*e.x+f.col2.x*e.y);
g=b.bodyB.m_xf.position.y+
(f.col1.y*e.x+f.col2.y*e.y);
f=b.bodyA.m_xf.R;
for(c=0;
c<b.pointCount;
++c)e=b.points[c].localPoint,d=b.bodyA.m_xf.position.x+(f.col1.x*e.x+f.col2.x*e.y),e=b.bodyA.m_xf.position.y+(f.col1.y*e.x+f.col2.y*e.y),this.m_separations[c]=(d-p)*this.m_normal.x+(e-g)*this.m_normal.y-b.radius,this.m_points[c].Set(d,e);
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
var b=Box2D.Common.Math.b2Mat22,c=Box2D.Common.Math.b2Math,d=Box2D.Common.Math.b2Vec2,e=Box2D.Common.b2Color,g=Box2D.Dynamics.Controllers.b2BuoyancyController,l=Box2D.Dynamics.Controllers.b2ConstantAccelController,s=Box2D.Dynamics.Controllers.b2ConstantForceController,q=Box2D.Dynamics.Controllers.b2Controller,t=Box2D.Dynamics.Controllers.b2ControllerEdge,B=Box2D.Dynamics.Controllers.b2GravityController,C=Box2D.Dynamics.Controllers.b2TensorDampingController;
Box2D.inherit(g,Box2D.Dynamics.Controllers.b2Controller);

g.prototype.__super=Box2D.Dynamics.Controllers.b2Controller.prototype;
g.b2BuoyancyController=function(){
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
g.prototype.Step=function(){
if(this.m_bodyList){
this.useWorldGravity&&(this.gravity=this.GetWorld().GetGravity().Copy());
for(var b=this.m_bodyList;
b;
b=
b.nextBody){
var c=b.body;
if(!1!=c.IsAwake()){
for(var e=new d,g=new d,l=0,q=0,s=c.GetFixtureList();
s;
s=s.GetNext()){
var t=new d,B=s.GetShape().ComputeSubmergedArea(this.normal,this.offset,c.GetTransform(),t),l=l+B;
e.x+=B*t.x;
e.y+=B*t.y;
var C=0,C=1,q=q+B*C;
g.x+=B*t.x*C;
g.y+=B*t.y*C
}e.x/=l;
e.y/=l;
g.x/=q;
g.y/=q;
l<Number.MIN_VALUE||(q=this.gravity.GetNegative(),q.Multiply(this.density*l),c.ApplyForce(q,g),g=c.GetLinearVelocityFromWorldPoint(e),g.Subtract(this.velocity),g.Multiply(-this.linearDrag*l),c.ApplyForce(g,
e),c.ApplyTorque(-c.GetInertia()/c.GetMass()*l*c.GetAngularVelocity()*this.angularDrag))
}
}
}
};
g.prototype.Draw=function(b){
var c=new d,g=new d;
c.x=this.normal.x*this.offset+1E3*this.normal.y;
c.y=this.normal.y*this.offset-1E3*this.normal.x;
g.x=this.normal.x*this.offset-1E3*this.normal.y;
g.y=this.normal.y*this.offset+1E3*this.normal.x;
var l=new e(0,0,1);
b.DrawSegment(c,g,l)
};
Box2D.inherit(l,Box2D.Dynamics.Controllers.b2Controller);
l.prototype.__super=Box2D.Dynamics.Controllers.b2Controller.prototype;

l.b2ConstantAccelController=function(){
Box2D.Dynamics.Controllers.b2Controller.b2Controller.apply(this,arguments);
this.A=new d(0,0)
};
l.prototype.Step=function(b){
b=new d(this.A.x*b.dt,this.A.y*b.dt);
for(var c=this.m_bodyList;
c;
c=c.nextBody){
var e=c.body;
e.IsAwake()&&e.SetLinearVelocity(new d(e.GetLinearVelocity().x+b.x,e.GetLinearVelocity().y+b.y))
}
};
Box2D.inherit(s,Box2D.Dynamics.Controllers.b2Controller);
s.prototype.__super=Box2D.Dynamics.Controllers.b2Controller.prototype;
s.b2ConstantForceController=
function(){
Box2D.Dynamics.Controllers.b2Controller.b2Controller.apply(this,arguments);
this.F=new d(0,0)
};
s.prototype.Step=function(){
for(var b=this.m_bodyList;
b;
b=b.nextBody){
var c=b.body;
c.IsAwake()&&c.ApplyForce(this.F,c.GetWorldCenter())
}
};
q.b2Controller=function(){

};
q.prototype.Step=function(){

};
q.prototype.Draw=function(){

};
q.prototype.AddBody=function(b){
var c=new t;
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
q.prototype.RemoveBody=function(b){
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
q.prototype.Clear=function(){
for(;
this.m_bodyList;
)this.RemoveBody(this.m_bodyList.body)
};
q.prototype.GetNext=function(){
return this.m_next
};
q.prototype.GetWorld=function(){
return this.m_world
};
q.prototype.GetBodyList=function(){
return this.m_bodyList
};
t.b2ControllerEdge=function(){

};
Box2D.inherit(B,Box2D.Dynamics.Controllers.b2Controller);
B.prototype.__super=Box2D.Dynamics.Controllers.b2Controller.prototype;

B.b2GravityController=function(){
Box2D.Dynamics.Controllers.b2Controller.b2Controller.apply(this,arguments);
this.G=1;
this.invSqr=!0
};
B.prototype.Step=function(){
var b=null,c=null,e=null,g=0,l=null,q=null,s=null,t=0,B=0,C=0;
if(this.invSqr)for(b=this.m_bodyList;
b;
b=b.nextBody){
c=b.body;
e=c.GetWorldCenter();
g=c.GetMass();
for(l=this.m_bodyList;
l!=b;
l=l.nextBody)q=l.body,s=q.GetWorldCenter(),t=s.x-e.x,B=s.y-e.y,C=t*t+B*B,C<Number.MIN_VALUE||(t=new d(t,B),t.Multiply(this.G/C/Math.sqrt(C)*g*q.GetMass()),
c.IsAwake()&&c.ApplyForce(t,e),t.Multiply(-1),q.IsAwake()&&q.ApplyForce(t,s))
}else for(b=this.m_bodyList;
b;
b=b.nextBody){
c=b.body;
e=c.GetWorldCenter();
g=c.GetMass();
for(l=this.m_bodyList;
l!=b;
l=l.nextBody)q=l.body,s=q.GetWorldCenter(),t=s.x-e.x,B=s.y-e.y,C=t*t+B*B,C<Number.MIN_VALUE||(t=new d(t,B),t.Multiply(this.G/C*g*q.GetMass()),c.IsAwake()&&c.ApplyForce(t,e),t.Multiply(-1),q.IsAwake()&&q.ApplyForce(t,s))
}
};
Box2D.inherit(C,Box2D.Dynamics.Controllers.b2Controller);
C.prototype.__super=Box2D.Dynamics.Controllers.b2Controller.prototype;

C.b2TensorDampingController=function(){
Box2D.Dynamics.Controllers.b2Controller.b2Controller.apply(this,arguments);
this.T=new b;
this.maxTimestep=0
};
C.prototype.SetAxisAligned=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
this.T.col1.x=-b;
this.T.col1.y=0;
this.T.col2.x=0;
this.T.col2.y=-c;
this.maxTimestep=0<b||0<c?1/Math.max(b,c):0
};
C.prototype.Step=function(b){
b=b.dt;
if(!(b<=Number.MIN_VALUE)){
b>this.maxTimestep&&0<this.maxTimestep&&(b=this.maxTimestep);
for(var e=this.m_bodyList;
e;
e=e.nextBody){
var g=
e.body;
if(g.IsAwake()){
var l=g.GetWorldVector(c.MulMV(this.T,g.GetLocalVector(g.GetLinearVelocity())));
g.SetLinearVelocity(new d(g.GetLinearVelocity().x+l.x*b,g.GetLinearVelocity().y+l.y*b))
}
}
}
}
})();

(function(){
var b=Box2D.Common.b2Settings,c=Box2D.Common.Math.b2Mat22,d=Box2D.Common.Math.b2Mat33,e=Box2D.Common.Math.b2Math,g=Box2D.Common.Math.b2Vec2,l=Box2D.Common.Math.b2Vec3,s=Box2D.Dynamics.Joints.b2DistanceJoint,q=Box2D.Dynamics.Joints.b2DistanceJointDef,t=Box2D.Dynamics.Joints.b2FrictionJoint,B=Box2D.Dynamics.Joints.b2FrictionJointDef,C=Box2D.Dynamics.Joints.b2GearJoint,F=Box2D.Dynamics.Joints.b2GearJointDef,y=Box2D.Dynamics.Joints.b2Jacobian,z=Box2D.Dynamics.Joints.b2Joint,O=Box2D.Dynamics.Joints.b2JointDef,
N=Box2D.Dynamics.Joints.b2JointEdge,v=Box2D.Dynamics.Joints.b2LineJoint,H=Box2D.Dynamics.Joints.b2LineJointDef,K=Box2D.Dynamics.Joints.b2MouseJoint,P=Box2D.Dynamics.Joints.b2MouseJointDef,S=Box2D.Dynamics.Joints.b2PrismaticJoint,U=Box2D.Dynamics.Joints.b2PrismaticJointDef,I=Box2D.Dynamics.Joints.b2PulleyJoint,X=Box2D.Dynamics.Joints.b2PulleyJointDef,Q=Box2D.Dynamics.Joints.b2RevoluteJoint,T=Box2D.Dynamics.Joints.b2RevoluteJointDef,Z=Box2D.Dynamics.Joints.b2WeldJoint,V=Box2D.Dynamics.Joints.b2WeldJointDef;

Box2D.inherit(s,Box2D.Dynamics.Joints.b2Joint);
s.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
s.b2DistanceJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.m_localAnchor1=new g;
this.m_localAnchor2=new g;
this.m_u=new g
};
s.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchor1)
};
s.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor2)
};
s.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);

return new g(b*this.m_impulse*this.m_u.x,b*this.m_impulse*this.m_u.y)
};
s.prototype.GetReactionTorque=function(){
return 0
};
s.prototype.GetLength=function(){
return this.m_length
};
s.prototype.SetLength=function(b){
void 0===b&&(b=0);
this.m_length=b
};
s.prototype.GetFrequency=function(){
return this.m_frequencyHz
};
s.prototype.SetFrequency=function(b){
void 0===b&&(b=0);
this.m_frequencyHz=b
};
s.prototype.GetDampingRatio=function(){
return this.m_dampingRatio
};
s.prototype.SetDampingRatio=function(b){
void 0===
b&&(b=0);
this.m_dampingRatio=b
};
s.prototype.b2DistanceJoint=function(b){
this.__super.b2Joint.call(this,b);
this.m_localAnchor1.SetV(b.localAnchorA);
this.m_localAnchor2.SetV(b.localAnchorB);
this.m_length=b.length;
this.m_frequencyHz=b.frequencyHz;
this.m_dampingRatio=b.dampingRatio;
this.m_bias=this.m_gamma=this.m_impulse=0
};
s.prototype.InitVelocityConstraints=function(c){
var d,e=0,g=this.m_bodyA,l=this.m_bodyB;
d=g.m_xf.R;
var q=this.m_localAnchor1.x-g.m_sweep.localCenter.x,s=this.m_localAnchor1.y-g.m_sweep.localCenter.y,
e=d.col1.x*q+d.col2.x*s,s=d.col1.y*q+d.col2.y*s,q=e;
d=l.m_xf.R;
var f=this.m_localAnchor2.x-l.m_sweep.localCenter.x,m=this.m_localAnchor2.y-l.m_sweep.localCenter.y,e=d.col1.x*f+d.col2.x*m,m=d.col1.y*f+d.col2.y*m,f=e;
this.m_u.x=l.m_sweep.c.x+f-g.m_sweep.c.x-q;
this.m_u.y=l.m_sweep.c.y+m-g.m_sweep.c.y-s;
e=Math.sqrt(this.m_u.x*this.m_u.x+this.m_u.y*this.m_u.y);
e>b.b2_linearSlop?this.m_u.Multiply(1/e):this.m_u.SetZero();
d=q*this.m_u.y-s*this.m_u.x;
var u=f*this.m_u.y-m*this.m_u.x;
d=g.m_invMass+g.m_invI*
d*d+l.m_invMass+l.m_invI*u*u;
this.m_mass=0!=d?1/d:0;
if(0<this.m_frequencyHz){
var e=e-this.m_length,u=2*Math.PI*this.m_frequencyHz,n=this.m_mass*u*u;
this.m_gamma=c.dt*(2*this.m_mass*this.m_dampingRatio*u+c.dt*n);
this.m_gamma=0!=this.m_gamma?1/this.m_gamma:0;
this.m_bias=e*c.dt*n*this.m_gamma;
this.m_mass=d+this.m_gamma;
this.m_mass=0!=this.m_mass?1/this.m_mass:0
}c.warmStarting?(this.m_impulse*=c.dtRatio,c=this.m_impulse*this.m_u.x,d=this.m_impulse*this.m_u.y,g.m_linearVelocity.x-=g.m_invMass*c,g.m_linearVelocity.y-=
g.m_invMass*d,g.m_angularVelocity-=g.m_invI*(q*d-s*c),l.m_linearVelocity.x+=l.m_invMass*c,l.m_linearVelocity.y+=l.m_invMass*d,l.m_angularVelocity+=l.m_invI*(f*d-m*c)):this.m_impulse=0
};
s.prototype.SolveVelocityConstraints=function(){
var b,c=this.m_bodyA,d=this.m_bodyB;
b=c.m_xf.R;
var e=this.m_localAnchor1.x-c.m_sweep.localCenter.x,g=this.m_localAnchor1.y-c.m_sweep.localCenter.y,l=b.col1.x*e+b.col2.x*g,g=b.col1.y*e+b.col2.y*g,e=l;
b=d.m_xf.R;
var q=this.m_localAnchor2.x-d.m_sweep.localCenter.x,f=this.m_localAnchor2.y-
d.m_sweep.localCenter.y,l=b.col1.x*q+b.col2.x*f,f=b.col1.y*q+b.col2.y*f,q=l,l=-this.m_mass*(this.m_u.x*(d.m_linearVelocity.x+-d.m_angularVelocity*f-(c.m_linearVelocity.x+-c.m_angularVelocity*g))+this.m_u.y*(d.m_linearVelocity.y+d.m_angularVelocity*q-(c.m_linearVelocity.y+c.m_angularVelocity*e))+this.m_bias+this.m_gamma*this.m_impulse);
this.m_impulse+=l;
b=l*this.m_u.x;
l*=this.m_u.y;
c.m_linearVelocity.x-=c.m_invMass*b;
c.m_linearVelocity.y-=c.m_invMass*l;
c.m_angularVelocity-=c.m_invI*(e*l-g*b);
d.m_linearVelocity.x+=
d.m_invMass*b;
d.m_linearVelocity.y+=d.m_invMass*l;
d.m_angularVelocity+=d.m_invI*(q*l-f*b)
};
s.prototype.SolvePositionConstraints=function(){
var c;
if(0<this.m_frequencyHz)return!0;
var d=this.m_bodyA,g=this.m_bodyB;
c=d.m_xf.R;
var l=this.m_localAnchor1.x-d.m_sweep.localCenter.x,q=this.m_localAnchor1.y-d.m_sweep.localCenter.y,s=c.col1.x*l+c.col2.x*q,q=c.col1.y*l+c.col2.y*q,l=s;
c=g.m_xf.R;
var G=this.m_localAnchor2.x-g.m_sweep.localCenter.x,f=this.m_localAnchor2.y-g.m_sweep.localCenter.y,s=c.col1.x*G+c.col2.x*
f,f=c.col1.y*G+c.col2.y*f,G=s,s=g.m_sweep.c.x+G-d.m_sweep.c.x-l,m=g.m_sweep.c.y+f-d.m_sweep.c.y-q;
c=Math.sqrt(s*s+m*m);
s/=c;
m/=c;
c-=this.m_length;
c=e.Clamp(c,-b.b2_maxLinearCorrection,b.b2_maxLinearCorrection);
var u=-this.m_mass*c;
this.m_u.Set(s,m);
s=u*this.m_u.x;
m=u*this.m_u.y;
d.m_sweep.c.x-=d.m_invMass*s;
d.m_sweep.c.y-=d.m_invMass*m;
d.m_sweep.a-=d.m_invI*(l*m-q*s);
g.m_sweep.c.x+=g.m_invMass*s;
g.m_sweep.c.y+=g.m_invMass*m;
g.m_sweep.a+=g.m_invI*(G*m-f*s);
d.SynchronizeTransform();
g.SynchronizeTransform();

return e.Abs(c)<b.b2_linearSlop
};
Box2D.inherit(q,Box2D.Dynamics.Joints.b2JointDef);
q.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
q.b2DistanceJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,arguments);
this.localAnchorA=new g;
this.localAnchorB=new g
};
q.prototype.b2DistanceJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=z.e_distanceJoint;
this.length=1;
this.dampingRatio=this.frequencyHz=0
};
q.prototype.Initialize=function(b,c,d,e){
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
Box2D.inherit(t,Box2D.Dynamics.Joints.b2Joint);
t.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
t.b2FrictionJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.m_localAnchorA=new g;
this.m_localAnchorB=new g;
this.m_linearMass=new c;
this.m_linearImpulse=
new g
};
t.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchorA)
};
t.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchorB)
};
t.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);
return new g(b*this.m_linearImpulse.x,b*this.m_linearImpulse.y)
};
t.prototype.GetReactionTorque=function(b){
void 0===b&&(b=0);
return b*this.m_angularImpulse
};
t.prototype.SetMaxForce=function(b){
void 0===b&&(b=0);
this.m_maxForce=b
};
t.prototype.GetMaxForce=function(){
return this.m_maxForce
};

t.prototype.SetMaxTorque=function(b){
void 0===b&&(b=0);
this.m_maxTorque=b
};
t.prototype.GetMaxTorque=function(){
return this.m_maxTorque
};
t.prototype.b2FrictionJoint=function(b){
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
t.prototype.InitVelocityConstraints=function(b){
var d,
e=0,g=this.m_bodyA,l=this.m_bodyB;
d=g.m_xf.R;
var q=this.m_localAnchorA.x-g.m_sweep.localCenter.x,s=this.m_localAnchorA.y-g.m_sweep.localCenter.y,e=d.col1.x*q+d.col2.x*s,s=d.col1.y*q+d.col2.y*s,q=e;
d=l.m_xf.R;
var f=this.m_localAnchorB.x-l.m_sweep.localCenter.x,m=this.m_localAnchorB.y-l.m_sweep.localCenter.y,e=d.col1.x*f+d.col2.x*m,m=d.col1.y*f+d.col2.y*m,f=e;
d=g.m_invMass;
var e=l.m_invMass,u=g.m_invI,n=l.m_invI,t=new c;
t.col1.x=d+e;
t.col2.x=0;
t.col1.y=0;
t.col2.y=d+e;
t.col1.x+=u*s*s;
t.col2.x+=-u*q*
s;
t.col1.y+=-u*q*s;
t.col2.y+=u*q*q;
t.col1.x+=n*m*m;
t.col2.x+=-n*f*m;
t.col1.y+=-n*f*m;
t.col2.y+=n*f*f;
t.GetInverse(this.m_linearMass);
this.m_angularMass=u+n;
0<this.m_angularMass&&(this.m_angularMass=1/this.m_angularMass);
b.warmStarting?(this.m_linearImpulse.x*=b.dtRatio,this.m_linearImpulse.y*=b.dtRatio,this.m_angularImpulse*=b.dtRatio,b=this.m_linearImpulse,g.m_linearVelocity.x-=d*b.x,g.m_linearVelocity.y-=d*b.y,g.m_angularVelocity-=u*(q*b.y-s*b.x+this.m_angularImpulse),l.m_linearVelocity.x+=e*b.x,
l.m_linearVelocity.y+=e*b.y,l.m_angularVelocity+=n*(f*b.y-m*b.x+this.m_angularImpulse)):(this.m_linearImpulse.SetZero(),this.m_angularImpulse=0)
};
t.prototype.SolveVelocityConstraints=function(b){
var c,d=0,l=this.m_bodyA,q=this.m_bodyB,s=l.m_linearVelocity,t=l.m_angularVelocity,f=q.m_linearVelocity,m=q.m_angularVelocity,u=l.m_invMass,n=q.m_invMass,v=l.m_invI,z=q.m_invI;
c=l.m_xf.R;
var y=this.m_localAnchorA.x-l.m_sweep.localCenter.x,B=this.m_localAnchorA.y-l.m_sweep.localCenter.y,d=c.col1.x*y+c.col2.x*
B,B=c.col1.y*y+c.col2.y*B,y=d;
c=q.m_xf.R;
var C=this.m_localAnchorB.x-q.m_sweep.localCenter.x,j=this.m_localAnchorB.y-q.m_sweep.localCenter.y,d=c.col1.x*C+c.col2.x*j,j=c.col1.y*C+c.col2.y*j,C=d,d=-this.m_angularMass*(m-t),F=this.m_angularImpulse;
c=b.dt*this.m_maxTorque;
this.m_angularImpulse=e.Clamp(this.m_angularImpulse+d,-c,c);
d=this.m_angularImpulse-F;
t-=v*d;
m+=z*d;
c=e.MulMV(this.m_linearMass,new g(-(f.x-m*j-s.x+t*B),-(f.y+m*C-s.y-t*y)));
d=this.m_linearImpulse.Copy();
this.m_linearImpulse.Add(c);

c=b.dt*this.m_maxForce;
this.m_linearImpulse.LengthSquared()>c*c&&(this.m_linearImpulse.Normalize(),this.m_linearImpulse.Multiply(c));
c=e.SubtractVV(this.m_linearImpulse,d);
s.x-=u*c.x;
s.y-=u*c.y;
t-=v*(y*c.y-B*c.x);
f.x+=n*c.x;
f.y+=n*c.y;
m+=z*(C*c.y-j*c.x);
l.m_angularVelocity=t;
q.m_angularVelocity=m
};
t.prototype.SolvePositionConstraints=function(){
return!0
};
Box2D.inherit(B,Box2D.Dynamics.Joints.b2JointDef);
B.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
B.b2FrictionJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,
arguments);
this.localAnchorA=new g;
this.localAnchorB=new g
};
B.prototype.b2FrictionJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=z.e_frictionJoint;
this.maxTorque=this.maxForce=0
};
B.prototype.Initialize=function(b,c,d){
this.bodyA=b;
this.bodyB=c;
this.localAnchorA.SetV(this.bodyA.GetLocalPoint(d));
this.localAnchorB.SetV(this.bodyB.GetLocalPoint(d))
};
Box2D.inherit(C,Box2D.Dynamics.Joints.b2Joint);
C.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
C.b2GearJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,
arguments);
this.m_groundAnchor1=new g;
this.m_groundAnchor2=new g;
this.m_localAnchor1=new g;
this.m_localAnchor2=new g;
this.m_J=new y
};
C.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchor1)
};
C.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor2)
};
C.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);
return new g(b*this.m_impulse*this.m_J.linearB.x,b*this.m_impulse*this.m_J.linearB.y)
};
C.prototype.GetReactionTorque=function(b){
void 0===
b&&(b=0);
var c=this.m_bodyB.m_xf.R,d=this.m_localAnchor1.x-this.m_bodyB.m_sweep.localCenter.x,e=this.m_localAnchor1.y-this.m_bodyB.m_sweep.localCenter.y,g=c.col1.x*d+c.col2.x*e,e=c.col1.y*d+c.col2.y*e;
return b*(this.m_impulse*this.m_J.angularB-g*this.m_impulse*this.m_J.linearB.y+e*this.m_impulse*this.m_J.linearB.x)
};
C.prototype.GetRatio=function(){
return this.m_ratio
};
C.prototype.SetRatio=function(b){
void 0===b&&(b=0);
this.m_ratio=b
};
C.prototype.b2GearJoint=function(b){
this.__super.b2Joint.call(this,
b);
var c=parseInt(b.joint1.m_type),d=parseInt(b.joint2.m_type);
this.m_prismatic2=this.m_revolute2=this.m_prismatic1=this.m_revolute1=null;
var e=0,g=0;
this.m_ground1=b.joint1.GetBodyA();
this.m_bodyA=b.joint1.GetBodyB();
c==z.e_revoluteJoint?(this.m_revolute1=b.joint1 instanceof Q?b.joint1:null,this.m_groundAnchor1.SetV(this.m_revolute1.m_localAnchor1),this.m_localAnchor1.SetV(this.m_revolute1.m_localAnchor2),e=this.m_revolute1.GetJointAngle()):(this.m_prismatic1=b.joint1 instanceof S?b.joint1:null,
this.m_groundAnchor1.SetV(this.m_prismatic1.m_localAnchor1),this.m_localAnchor1.SetV(this.m_prismatic1.m_localAnchor2),e=this.m_prismatic1.GetJointTranslation());
this.m_ground2=b.joint2.GetBodyA();
this.m_bodyB=b.joint2.GetBodyB();
d==z.e_revoluteJoint?(this.m_revolute2=b.joint2 instanceof Q?b.joint2:null,this.m_groundAnchor2.SetV(this.m_revolute2.m_localAnchor1),this.m_localAnchor2.SetV(this.m_revolute2.m_localAnchor2),g=this.m_revolute2.GetJointAngle()):(this.m_prismatic2=b.joint2 instanceof S?b.joint2:
null,this.m_groundAnchor2.SetV(this.m_prismatic2.m_localAnchor1),this.m_localAnchor2.SetV(this.m_prismatic2.m_localAnchor2),g=this.m_prismatic2.GetJointTranslation());
this.m_ratio=b.ratio;
this.m_constant=e+this.m_ratio*g;
this.m_impulse=0
};
C.prototype.InitVelocityConstraints=function(b){
var c=this.m_ground1,d=this.m_ground2,e=this.m_bodyA,g=this.m_bodyB,l=0,q=0,f=0,m=0,u=0,n=0;
this.m_J.SetZero();
this.m_revolute1?(this.m_J.angularA=-1,n+=e.m_invI):(c=c.m_xf.R,q=this.m_prismatic1.m_localXAxis1,l=c.col1.x*
q.x+c.col2.x*q.y,q=c.col1.y*q.x+c.col2.y*q.y,c=e.m_xf.R,f=this.m_localAnchor1.x-e.m_sweep.localCenter.x,m=this.m_localAnchor1.y-e.m_sweep.localCenter.y,u=c.col1.x*f+c.col2.x*m,m=c.col1.y*f+c.col2.y*m,f=u*q-m*l,this.m_J.linearA.Set(-l,-q),this.m_J.angularA=-f,n+=e.m_invMass+e.m_invI*f*f);
this.m_revolute2?(this.m_J.angularB=-this.m_ratio,n+=this.m_ratio*this.m_ratio*g.m_invI):(c=d.m_xf.R,q=this.m_prismatic2.m_localXAxis1,l=c.col1.x*q.x+c.col2.x*q.y,q=c.col1.y*q.x+c.col2.y*q.y,c=g.m_xf.R,f=this.m_localAnchor2.x-
g.m_sweep.localCenter.x,m=this.m_localAnchor2.y-g.m_sweep.localCenter.y,u=c.col1.x*f+c.col2.x*m,m=c.col1.y*f+c.col2.y*m,f=u*q-m*l,this.m_J.linearB.Set(-this.m_ratio*l,-this.m_ratio*q),this.m_J.angularB=-this.m_ratio*f,n+=this.m_ratio*this.m_ratio*(g.m_invMass+g.m_invI*f*f));
this.m_mass=0<n?1/n:0;
b.warmStarting?(e.m_linearVelocity.x+=e.m_invMass*this.m_impulse*this.m_J.linearA.x,e.m_linearVelocity.y+=e.m_invMass*this.m_impulse*this.m_J.linearA.y,e.m_angularVelocity+=e.m_invI*this.m_impulse*this.m_J.angularA,
g.m_linearVelocity.x+=g.m_invMass*this.m_impulse*this.m_J.linearB.x,g.m_linearVelocity.y+=g.m_invMass*this.m_impulse*this.m_J.linearB.y,g.m_angularVelocity+=g.m_invI*this.m_impulse*this.m_J.angularB):this.m_impulse=0
};
C.prototype.SolveVelocityConstraints=function(){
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
C.prototype.SolvePositionConstraints=function(){
var c=this.m_bodyA,d=this.m_bodyB,e=0,g=0,e=this.m_revolute1?this.m_revolute1.GetJointAngle():this.m_prismatic1.GetJointTranslation(),g=this.m_revolute2?this.m_revolute2.GetJointAngle():this.m_prismatic2.GetJointTranslation(),
e=-this.m_mass*(this.m_constant-(e+this.m_ratio*g));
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
Box2D.inherit(F,Box2D.Dynamics.Joints.b2JointDef);
F.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;

F.b2GearJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,arguments)
};
F.prototype.b2GearJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=z.e_gearJoint;
this.joint2=this.joint1=null;
this.ratio=1
};
y.b2Jacobian=function(){
this.linearA=new g;
this.linearB=new g
};
y.prototype.SetZero=function(){
this.linearA.SetZero();
this.angularA=0;
this.linearB.SetZero();
this.angularB=0
};
y.prototype.Set=function(b,c,d,e){
void 0===c&&(c=0);
void 0===e&&(e=0);
this.linearA.SetV(b);
this.angularA=
c;
this.linearB.SetV(d);
this.angularB=e
};
y.prototype.Compute=function(b,c,d,e){
void 0===c&&(c=0);
void 0===e&&(e=0);
return this.linearA.x*b.x+this.linearA.y*b.y+this.angularA*c+(this.linearB.x*d.x+this.linearB.y*d.y)+this.angularB*e
};
z.b2Joint=function(){
this.m_edgeA=new N;
this.m_edgeB=new N;
this.m_localCenterA=new g;
this.m_localCenterB=new g
};
z.prototype.GetType=function(){
return this.m_type
};
z.prototype.GetAnchorA=function(){
return null
};
z.prototype.GetAnchorB=function(){
return null
};
z.prototype.GetReactionForce=
function(){
return null
};
z.prototype.GetReactionTorque=function(){
return 0
};
z.prototype.GetBodyA=function(){
return this.m_bodyA
};
z.prototype.GetBodyB=function(){
return this.m_bodyB
};
z.prototype.GetNext=function(){
return this.m_next
};
z.prototype.GetUserData=function(){
return this.m_userData
};
z.prototype.SetUserData=function(b){
this.m_userData=b
};
z.prototype.IsActive=function(){
return this.m_bodyA.IsActive()&&this.m_bodyB.IsActive()
};
z.Create=function(b){
var c=null;
switch(b.type){
case z.e_distanceJoint:c=
new s(b instanceof q?b:null);
break;
case z.e_mouseJoint:c=new K(b instanceof P?b:null);
break;
case z.e_prismaticJoint:c=new S(b instanceof U?b:null);
break;
case z.e_revoluteJoint:c=new Q(b instanceof T?b:null);
break;
case z.e_pulleyJoint:c=new I(b instanceof X?b:null);
break;
case z.e_gearJoint:c=new C(b instanceof F?b:null);
break;
case z.e_lineJoint:c=new v(b instanceof H?b:null);
break;
case z.e_weldJoint:c=new Z(b instanceof V?b:null);
break;
case z.e_frictionJoint:c=new t(b instanceof B?b:null)
}return c
};

z.Destroy=function(){

};
z.prototype.b2Joint=function(c){
b.b2Assert(c.bodyA!=c.bodyB);
this.m_type=c.type;
this.m_next=this.m_prev=null;
this.m_bodyA=c.bodyA;
this.m_bodyB=c.bodyB;
this.m_collideConnected=c.collideConnected;
this.m_islandFlag=!1;
this.m_userData=c.userData
};
z.prototype.InitVelocityConstraints=function(){

};
z.prototype.SolveVelocityConstraints=function(){

};
z.prototype.FinalizeVelocityConstraints=function(){

};
z.prototype.SolvePositionConstraints=function(){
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
this.type=z.e_unknownJoint;
this.bodyB=this.bodyA=this.userData=null;
this.collideConnected=!1
};
N.b2JointEdge=function(){

};
Box2D.inherit(v,Box2D.Dynamics.Joints.b2Joint);
v.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
v.b2LineJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.m_localAnchor1=new g;
this.m_localAnchor2=
new g;
this.m_localXAxis1=new g;
this.m_localYAxis1=new g;
this.m_axis=new g;
this.m_perp=new g;
this.m_K=new c;
this.m_impulse=new g
};
v.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchor1)
};
v.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor2)
};
v.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);
return new g(b*(this.m_impulse.x*this.m_perp.x+(this.m_motorImpulse+this.m_impulse.y)*this.m_axis.x),b*(this.m_impulse.x*this.m_perp.y+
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
g=this.m_localAnchor1.y-b.m_sweep.localCenter.y,l=d.col1.x*e+d.col2.x*g,g=d.col1.y*e+d.col2.y*g,e=l;
d=c.m_xf.R;
var q=this.m_localAnchor2.x-c.m_sweep.localCenter.x,f=this.m_localAnchor2.y-c.m_sweep.localCenter.y,l=d.col1.x*q+d.col2.x*f,f=d.col1.y*q+d.col2.y*f,q=l;
d=c.m_sweep.c.x+q-(b.m_sweep.c.x+e);
var l=c.m_sweep.c.y+f-(b.m_sweep.c.y+g),m=b.GetWorldVector(this.m_localXAxis1),u=b.m_linearVelocity,n=c.m_linearVelocity,b=b.m_angularVelocity,c=c.m_angularVelocity;
return d*-b*m.y+l*b*m.x+(m.x*(n.x+-c*
f-u.x- -b*g)+m.y*(n.y+c*q-u.y-b*e))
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
this.m_limitState=z.e_inactiveLimit;
this.m_axis.SetZero();
this.m_perp.SetZero()
};
v.prototype.InitVelocityConstraints=function(c){
var d=this.m_bodyA,g=this.m_bodyB,l,q=0;
this.m_localCenterA.SetV(d.GetLocalCenter());
this.m_localCenterB.SetV(g.GetLocalCenter());
var s=d.GetTransform();
g.GetTransform();
l=d.m_xf.R;
var t=this.m_localAnchor1.x-
this.m_localCenterA.x,f=this.m_localAnchor1.y-this.m_localCenterA.y,q=l.col1.x*t+l.col2.x*f,f=l.col1.y*t+l.col2.y*f,t=q;
l=g.m_xf.R;
var m=this.m_localAnchor2.x-this.m_localCenterB.x,u=this.m_localAnchor2.y-this.m_localCenterB.y,q=l.col1.x*m+l.col2.x*u,u=l.col1.y*m+l.col2.y*u,m=q;
l=g.m_sweep.c.x+m-d.m_sweep.c.x-t;
q=g.m_sweep.c.y+u-d.m_sweep.c.y-f;
this.m_invMassA=d.m_invMass;
this.m_invMassB=g.m_invMass;
this.m_invIA=d.m_invI;
this.m_invIB=g.m_invI;
this.m_axis.SetV(e.MulMV(s.R,this.m_localXAxis1));
this.m_a1=
(l+t)*this.m_axis.y-(q+f)*this.m_axis.x;
this.m_a2=m*this.m_axis.y-u*this.m_axis.x;
this.m_motorMass=this.m_invMassA+this.m_invMassB+this.m_invIA*this.m_a1*this.m_a1+this.m_invIB*this.m_a2*this.m_a2;
this.m_motorMass=this.m_motorMass>Number.MIN_VALUE?1/this.m_motorMass:0;
this.m_perp.SetV(e.MulMV(s.R,this.m_localYAxis1));
this.m_s1=(l+t)*this.m_perp.y-(q+f)*this.m_perp.x;
this.m_s2=m*this.m_perp.y-u*this.m_perp.x;
s=this.m_invMassA;
t=this.m_invMassB;
f=this.m_invIA;
m=this.m_invIB;
this.m_K.col1.x=s+t+f*this.m_s1*
this.m_s1+m*this.m_s2*this.m_s2;
this.m_K.col1.y=f*this.m_s1*this.m_a1+m*this.m_s2*this.m_a2;
this.m_K.col2.x=this.m_K.col1.y;
this.m_K.col2.y=s+t+f*this.m_a1*this.m_a1+m*this.m_a2*this.m_a2;
this.m_enableLimit?(l=this.m_axis.x*l+this.m_axis.y*q,e.Abs(this.m_upperTranslation-this.m_lowerTranslation)<2*b.b2_linearSlop?this.m_limitState=z.e_equalLimits:l<=this.m_lowerTranslation?this.m_limitState!=z.e_atLowerLimit&&(this.m_limitState=z.e_atLowerLimit,this.m_impulse.y=0):l>=this.m_upperTranslation?this.m_limitState!=
z.e_atUpperLimit&&(this.m_limitState=z.e_atUpperLimit,this.m_impulse.y=0):(this.m_limitState=z.e_inactiveLimit,this.m_impulse.y=0)):this.m_limitState=z.e_inactiveLimit;
!1==this.m_enableMotor&&(this.m_motorImpulse=0);
c.warmStarting?(this.m_impulse.x*=c.dtRatio,this.m_impulse.y*=c.dtRatio,this.m_motorImpulse*=c.dtRatio,c=this.m_impulse.x*this.m_perp.x+(this.m_motorImpulse+this.m_impulse.y)*this.m_axis.x,l=this.m_impulse.x*this.m_perp.y+(this.m_motorImpulse+this.m_impulse.y)*this.m_axis.y,q=this.m_impulse.x*
this.m_s1+(this.m_motorImpulse+this.m_impulse.y)*this.m_a1,s=this.m_impulse.x*this.m_s2+(this.m_motorImpulse+this.m_impulse.y)*this.m_a2,d.m_linearVelocity.x-=this.m_invMassA*c,d.m_linearVelocity.y-=this.m_invMassA*l,d.m_angularVelocity-=this.m_invIA*q,g.m_linearVelocity.x+=this.m_invMassB*c,g.m_linearVelocity.y+=this.m_invMassB*l,g.m_angularVelocity+=this.m_invIB*s):(this.m_impulse.SetZero(),this.m_motorImpulse=0)
};
v.prototype.SolveVelocityConstraints=function(b){
var c=this.m_bodyA,d=this.m_bodyB,
l=c.m_linearVelocity,q=c.m_angularVelocity,s=d.m_linearVelocity,t=d.m_angularVelocity,f=0,m=0,u=0,n=0;
this.m_enableMotor&&this.m_limitState!=z.e_equalLimits&&(n=this.m_motorMass*(this.m_motorSpeed-(this.m_axis.x*(s.x-l.x)+this.m_axis.y*(s.y-l.y)+this.m_a2*t-this.m_a1*q)),f=this.m_motorImpulse,m=b.dt*this.m_maxMotorForce,this.m_motorImpulse=e.Clamp(this.m_motorImpulse+n,-m,m),n=this.m_motorImpulse-f,f=n*this.m_axis.x,m=n*this.m_axis.y,u=n*this.m_a1,n*=this.m_a2,l.x-=this.m_invMassA*f,l.y-=this.m_invMassA*
m,q-=this.m_invIA*u,s.x+=this.m_invMassB*f,s.y+=this.m_invMassB*m,t+=this.m_invIB*n);
m=this.m_perp.x*(s.x-l.x)+this.m_perp.y*(s.y-l.y)+this.m_s2*t-this.m_s1*q;
this.m_enableLimit&&this.m_limitState!=z.e_inactiveLimit?(u=this.m_axis.x*(s.x-l.x)+this.m_axis.y*(s.y-l.y)+this.m_a2*t-this.m_a1*q,f=this.m_impulse.Copy(),b=this.m_K.Solve(new g,-m,-u),this.m_impulse.Add(b),this.m_limitState==z.e_atLowerLimit?this.m_impulse.y=e.Max(this.m_impulse.y,0):this.m_limitState==z.e_atUpperLimit&&(this.m_impulse.y=
e.Min(this.m_impulse.y,0)),m=-m-(this.m_impulse.y-f.y)*this.m_K.col2.x,u=0!=this.m_K.col1.x?m/this.m_K.col1.x+f.x:f.x,this.m_impulse.x=u,b.x=this.m_impulse.x-f.x,b.y=this.m_impulse.y-f.y,f=b.x*this.m_perp.x+b.y*this.m_axis.x,m=b.x*this.m_perp.y+b.y*this.m_axis.y,u=b.x*this.m_s1+b.y*this.m_a1,n=b.x*this.m_s2+b.y*this.m_a2):(b=0!=this.m_K.col1.x?-m/this.m_K.col1.x:0,this.m_impulse.x+=b,f=b*this.m_perp.x,m=b*this.m_perp.y,u=b*this.m_s1,n=b*this.m_s2);
l.x-=this.m_invMassA*f;
l.y-=this.m_invMassA*m;
q-=
this.m_invIA*u;
s.x+=this.m_invMassB*f;
s.y+=this.m_invMassB*m;
t+=this.m_invIB*n;
c.m_linearVelocity.SetV(l);
c.m_angularVelocity=q;
d.m_linearVelocity.SetV(s);
d.m_angularVelocity=t
};
v.prototype.SolvePositionConstraints=function(){
var d=this.m_bodyA,l=this.m_bodyB,q=d.m_sweep.c,x=d.m_sweep.a,s=l.m_sweep.c,t=l.m_sweep.a,v,f=0,m=0,u=0,n=0,D=0,z=0,m=!1,y=0,B=c.FromAngle(x),u=c.FromAngle(t);
v=B;
var z=this.m_localAnchor1.x-this.m_localCenterA.x,C=this.m_localAnchor1.y-this.m_localCenterA.y,f=v.col1.x*z+v.col2.x*
C,C=v.col1.y*z+v.col2.y*C,z=f;
v=u;
u=this.m_localAnchor2.x-this.m_localCenterB.x;
n=this.m_localAnchor2.y-this.m_localCenterB.y;
f=v.col1.x*u+v.col2.x*n;
n=v.col1.y*u+v.col2.y*n;
u=f;
v=s.x+u-q.x-z;
f=s.y+n-q.y-C;
if(this.m_enableLimit){
this.m_axis=e.MulMV(B,this.m_localXAxis1);
this.m_a1=(v+z)*this.m_axis.y-(f+C)*this.m_axis.x;
this.m_a2=u*this.m_axis.y-n*this.m_axis.x;
var j=this.m_axis.x*v+this.m_axis.y*f;
e.Abs(this.m_upperTranslation-this.m_lowerTranslation)<2*b.b2_linearSlop?(y=e.Clamp(j,-b.b2_maxLinearCorrection,
b.b2_maxLinearCorrection),D=e.Abs(j),m=!0):j<=this.m_lowerTranslation?(y=e.Clamp(j-this.m_lowerTranslation+b.b2_linearSlop,-b.b2_maxLinearCorrection,0),D=this.m_lowerTranslation-j,m=!0):j>=this.m_upperTranslation&&(y=e.Clamp(j-this.m_upperTranslation+b.b2_linearSlop,0,b.b2_maxLinearCorrection),D=j-this.m_upperTranslation,m=!0)
}this.m_perp=e.MulMV(B,this.m_localYAxis1);
this.m_s1=(v+z)*this.m_perp.y-(f+C)*this.m_perp.x;
this.m_s2=u*this.m_perp.y-n*this.m_perp.x;
B=new g;
C=this.m_perp.x*v+this.m_perp.y*
f;
D=e.Max(D,e.Abs(C));
z=0;
m?(m=this.m_invMassA,u=this.m_invMassB,n=this.m_invIA,v=this.m_invIB,this.m_K.col1.x=m+u+n*this.m_s1*this.m_s1+v*this.m_s2*this.m_s2,this.m_K.col1.y=n*this.m_s1*this.m_a1+v*this.m_s2*this.m_a2,this.m_K.col2.x=this.m_K.col1.y,this.m_K.col2.y=m+u+n*this.m_a1*this.m_a1+v*this.m_a2*this.m_a2,this.m_K.Solve(B,-C,-y)):(m=this.m_invMassA,u=this.m_invMassB,n=this.m_invIA,v=this.m_invIB,y=m+u+n*this.m_s1*this.m_s1+v*this.m_s2*this.m_s2,B.x=0!=y?-C/y:0,B.y=0);
y=B.x*this.m_perp.x+B.y*
this.m_axis.x;
m=B.x*this.m_perp.y+B.y*this.m_axis.y;
C=B.x*this.m_s1+B.y*this.m_a1;
B=B.x*this.m_s2+B.y*this.m_a2;
q.x-=this.m_invMassA*y;
q.y-=this.m_invMassA*m;
x-=this.m_invIA*C;
s.x+=this.m_invMassB*y;
s.y+=this.m_invMassB*m;
t+=this.m_invIB*B;
d.m_sweep.a=x;
l.m_sweep.a=t;
d.SynchronizeTransform();
l.SynchronizeTransform();
return D<=b.b2_linearSlop&&z<=b.b2_angularSlop
};
Box2D.inherit(H,Box2D.Dynamics.Joints.b2JointDef);
H.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
H.b2LineJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,
arguments);
this.localAnchorA=new g;
this.localAnchorB=new g;
this.localAxisA=new g
};
H.prototype.b2LineJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=z.e_lineJoint;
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
Box2D.inherit(K,Box2D.Dynamics.Joints.b2Joint);
K.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
K.b2MouseJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.K=new c;
this.K1=new c;
this.K2=new c;
this.m_localAnchor=new g;
this.m_target=new g;
this.m_impulse=new g;
this.m_mass=new c;
this.m_C=new g
};
K.prototype.GetAnchorA=function(){
return this.m_target
};
K.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor)
};

K.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);
return new g(b*this.m_impulse.x,b*this.m_impulse.y)
};
K.prototype.GetReactionTorque=function(){
return 0
};
K.prototype.GetTarget=function(){
return this.m_target
};
K.prototype.SetTarget=function(b){
!1==this.m_bodyB.IsAwake()&&this.m_bodyB.SetAwake(!0);
this.m_target=b
};
K.prototype.GetMaxForce=function(){
return this.m_maxForce
};
K.prototype.SetMaxForce=function(b){
void 0===b&&(b=0);
this.m_maxForce=b
};
K.prototype.GetFrequency=function(){
return this.m_frequencyHz
};

K.prototype.SetFrequency=function(b){
void 0===b&&(b=0);
this.m_frequencyHz=b
};
K.prototype.GetDampingRatio=function(){
return this.m_dampingRatio
};
K.prototype.SetDampingRatio=function(b){
void 0===b&&(b=0);
this.m_dampingRatio=b
};
K.prototype.b2MouseJoint=function(b){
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
K.prototype.InitVelocityConstraints=function(b){
var c=this.m_bodyB,d=c.GetMass(),e=2*Math.PI*this.m_frequencyHz,g=d*e*e;
this.m_gamma=b.dt*(2*d*this.m_dampingRatio*e+b.dt*g);
this.m_gamma=0!=this.m_gamma?1/this.m_gamma:0;
this.m_beta=b.dt*g*this.m_gamma;
var g=c.m_xf.R,d=this.m_localAnchor.x-c.m_sweep.localCenter.x,e=this.m_localAnchor.y-
c.m_sweep.localCenter.y,l=g.col1.x*d+g.col2.x*e,e=g.col1.y*d+g.col2.y*e,d=l,g=c.m_invMass,l=c.m_invI;
this.K1.col1.x=g;
this.K1.col2.x=0;
this.K1.col1.y=0;
this.K1.col2.y=g;
this.K2.col1.x=l*e*e;
this.K2.col2.x=-l*d*e;
this.K2.col1.y=-l*d*e;
this.K2.col2.y=l*d*d;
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
c.m_linearVelocity.x+=g*this.m_impulse.x;
c.m_linearVelocity.y+=g*this.m_impulse.y;
c.m_angularVelocity+=l*(d*this.m_impulse.y-e*this.m_impulse.x)
};
K.prototype.SolveVelocityConstraints=function(b){
var c=this.m_bodyB,d,e=0,g=0;
d=c.m_xf.R;
var l=this.m_localAnchor.x-c.m_sweep.localCenter.x,q=this.m_localAnchor.y-c.m_sweep.localCenter.y,e=d.col1.x*l+d.col2.x*q,q=d.col1.y*l+d.col2.y*q,l=e,e=c.m_linearVelocity.x+-c.m_angularVelocity*q,f=c.m_linearVelocity.y+c.m_angularVelocity*
l;
d=this.m_mass;
e=e+this.m_beta*this.m_C.x+this.m_gamma*this.m_impulse.x;
g=f+this.m_beta*this.m_C.y+this.m_gamma*this.m_impulse.y;
f=-(d.col1.x*e+d.col2.x*g);
g=-(d.col1.y*e+d.col2.y*g);
d=this.m_impulse.x;
e=this.m_impulse.y;
this.m_impulse.x+=f;
this.m_impulse.y+=g;
b=b.dt*this.m_maxForce;
this.m_impulse.LengthSquared()>b*b&&this.m_impulse.Multiply(b/this.m_impulse.Length());
f=this.m_impulse.x-d;
g=this.m_impulse.y-e;
c.m_linearVelocity.x+=c.m_invMass*f;
c.m_linearVelocity.y+=c.m_invMass*g;
c.m_angularVelocity+=
c.m_invI*(l*g-q*f)
};
K.prototype.SolvePositionConstraints=function(){
return!0
};
Box2D.inherit(P,Box2D.Dynamics.Joints.b2JointDef);
P.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
P.b2MouseJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,arguments);
this.target=new g
};
P.prototype.b2MouseJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=z.e_mouseJoint;
this.maxForce=0;
this.frequencyHz=5;
this.dampingRatio=0.7
};
Box2D.inherit(S,Box2D.Dynamics.Joints.b2Joint);

S.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
S.b2PrismaticJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.m_localAnchor1=new g;
this.m_localAnchor2=new g;
this.m_localXAxis1=new g;
this.m_localYAxis1=new g;
this.m_axis=new g;
this.m_perp=new g;
this.m_K=new d;
this.m_impulse=new l
};
S.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchor1)
};
S.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor2)
};

S.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);
return new g(b*(this.m_impulse.x*this.m_perp.x+(this.m_motorImpulse+this.m_impulse.z)*this.m_axis.x),b*(this.m_impulse.x*this.m_perp.y+(this.m_motorImpulse+this.m_impulse.z)*this.m_axis.y))
};
S.prototype.GetReactionTorque=function(b){
void 0===b&&(b=0);
return b*this.m_impulse.y
};
S.prototype.GetJointTranslation=function(){
var b=this.m_bodyA,c=this.m_bodyB,d=b.GetWorldPoint(this.m_localAnchor1),e=c.GetWorldPoint(this.m_localAnchor2),c=e.x-d.x,
d=e.y-d.y,b=b.GetWorldVector(this.m_localXAxis1);
return b.x*c+b.y*d
};
S.prototype.GetJointSpeed=function(){
var b=this.m_bodyA,c=this.m_bodyB,d;
d=b.m_xf.R;
var e=this.m_localAnchor1.x-b.m_sweep.localCenter.x,g=this.m_localAnchor1.y-b.m_sweep.localCenter.y,l=d.col1.x*e+d.col2.x*g,g=d.col1.y*e+d.col2.y*g,e=l;
d=c.m_xf.R;
var q=this.m_localAnchor2.x-c.m_sweep.localCenter.x,f=this.m_localAnchor2.y-c.m_sweep.localCenter.y,l=d.col1.x*q+d.col2.x*f,f=d.col1.y*q+d.col2.y*f,q=l;
d=c.m_sweep.c.x+q-(b.m_sweep.c.x+
e);
var l=c.m_sweep.c.y+f-(b.m_sweep.c.y+g),m=b.GetWorldVector(this.m_localXAxis1),u=b.m_linearVelocity,n=c.m_linearVelocity,b=b.m_angularVelocity,c=c.m_angularVelocity;
return d*-b*m.y+l*b*m.x+(m.x*(n.x+-c*f-u.x- -b*g)+m.y*(n.y+c*q-u.y-b*e))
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
this.m_limitState=z.e_inactiveLimit;
this.m_axis.SetZero();
this.m_perp.SetZero()
};
S.prototype.InitVelocityConstraints=function(c){
var d=this.m_bodyA,
g=this.m_bodyB,l,q=0;
this.m_localCenterA.SetV(d.GetLocalCenter());
this.m_localCenterB.SetV(g.GetLocalCenter());
var s=d.GetTransform();
g.GetTransform();
l=d.m_xf.R;
var t=this.m_localAnchor1.x-this.m_localCenterA.x,f=this.m_localAnchor1.y-this.m_localCenterA.y,q=l.col1.x*t+l.col2.x*f,f=l.col1.y*t+l.col2.y*f,t=q;
l=g.m_xf.R;
var m=this.m_localAnchor2.x-this.m_localCenterB.x,u=this.m_localAnchor2.y-this.m_localCenterB.y,q=l.col1.x*m+l.col2.x*u,u=l.col1.y*m+l.col2.y*u,m=q;
l=g.m_sweep.c.x+m-d.m_sweep.c.x-
t;
q=g.m_sweep.c.y+u-d.m_sweep.c.y-f;
this.m_invMassA=d.m_invMass;
this.m_invMassB=g.m_invMass;
this.m_invIA=d.m_invI;
this.m_invIB=g.m_invI;
this.m_axis.SetV(e.MulMV(s.R,this.m_localXAxis1));
this.m_a1=(l+t)*this.m_axis.y-(q+f)*this.m_axis.x;
this.m_a2=m*this.m_axis.y-u*this.m_axis.x;
this.m_motorMass=this.m_invMassA+this.m_invMassB+this.m_invIA*this.m_a1*this.m_a1+this.m_invIB*this.m_a2*this.m_a2;
this.m_motorMass>Number.MIN_VALUE&&(this.m_motorMass=1/this.m_motorMass);
this.m_perp.SetV(e.MulMV(s.R,this.m_localYAxis1));

this.m_s1=(l+t)*this.m_perp.y-(q+f)*this.m_perp.x;
this.m_s2=m*this.m_perp.y-u*this.m_perp.x;
s=this.m_invMassA;
t=this.m_invMassB;
f=this.m_invIA;
m=this.m_invIB;
this.m_K.col1.x=s+t+f*this.m_s1*this.m_s1+m*this.m_s2*this.m_s2;
this.m_K.col1.y=f*this.m_s1+m*this.m_s2;
this.m_K.col1.z=f*this.m_s1*this.m_a1+m*this.m_s2*this.m_a2;
this.m_K.col2.x=this.m_K.col1.y;
this.m_K.col2.y=f+m;
this.m_K.col2.z=f*this.m_a1+m*this.m_a2;
this.m_K.col3.x=this.m_K.col1.z;
this.m_K.col3.y=this.m_K.col2.z;
this.m_K.col3.z=s+t+f*this.m_a1*
this.m_a1+m*this.m_a2*this.m_a2;
this.m_enableLimit?(l=this.m_axis.x*l+this.m_axis.y*q,e.Abs(this.m_upperTranslation-this.m_lowerTranslation)<2*b.b2_linearSlop?this.m_limitState=z.e_equalLimits:l<=this.m_lowerTranslation?this.m_limitState!=z.e_atLowerLimit&&(this.m_limitState=z.e_atLowerLimit,this.m_impulse.z=0):l>=this.m_upperTranslation?this.m_limitState!=z.e_atUpperLimit&&(this.m_limitState=z.e_atUpperLimit,this.m_impulse.z=0):(this.m_limitState=z.e_inactiveLimit,this.m_impulse.z=0)):this.m_limitState=
z.e_inactiveLimit;
!1==this.m_enableMotor&&(this.m_motorImpulse=0);
c.warmStarting?(this.m_impulse.x*=c.dtRatio,this.m_impulse.y*=c.dtRatio,this.m_motorImpulse*=c.dtRatio,c=this.m_impulse.x*this.m_perp.x+(this.m_motorImpulse+this.m_impulse.z)*this.m_axis.x,l=this.m_impulse.x*this.m_perp.y+(this.m_motorImpulse+this.m_impulse.z)*this.m_axis.y,q=this.m_impulse.x*this.m_s1+this.m_impulse.y+(this.m_motorImpulse+this.m_impulse.z)*this.m_a1,s=this.m_impulse.x*this.m_s2+this.m_impulse.y+(this.m_motorImpulse+
this.m_impulse.z)*this.m_a2,d.m_linearVelocity.x-=this.m_invMassA*c,d.m_linearVelocity.y-=this.m_invMassA*l,d.m_angularVelocity-=this.m_invIA*q,g.m_linearVelocity.x+=this.m_invMassB*c,g.m_linearVelocity.y+=this.m_invMassB*l,g.m_angularVelocity+=this.m_invIB*s):(this.m_impulse.SetZero(),this.m_motorImpulse=0)
};
S.prototype.SolveVelocityConstraints=function(b){
var c=this.m_bodyA,d=this.m_bodyB,q=c.m_linearVelocity,s=c.m_angularVelocity,t=d.m_linearVelocity,v=d.m_angularVelocity,f=0,m=0,u=0,n=0;
this.m_enableMotor&&
this.m_limitState!=z.e_equalLimits&&(n=this.m_motorMass*(this.m_motorSpeed-(this.m_axis.x*(t.x-q.x)+this.m_axis.y*(t.y-q.y)+this.m_a2*v-this.m_a1*s)),f=this.m_motorImpulse,b=b.dt*this.m_maxMotorForce,this.m_motorImpulse=e.Clamp(this.m_motorImpulse+n,-b,b),n=this.m_motorImpulse-f,f=n*this.m_axis.x,m=n*this.m_axis.y,u=n*this.m_a1,n*=this.m_a2,q.x-=this.m_invMassA*f,q.y-=this.m_invMassA*m,s-=this.m_invIA*u,t.x+=this.m_invMassB*f,t.y+=this.m_invMassB*m,v+=this.m_invIB*n);
u=this.m_perp.x*(t.x-q.x)+this.m_perp.y*
(t.y-q.y)+this.m_s2*v-this.m_s1*s;
m=v-s;
this.m_enableLimit&&this.m_limitState!=z.e_inactiveLimit?(b=this.m_axis.x*(t.x-q.x)+this.m_axis.y*(t.y-q.y)+this.m_a2*v-this.m_a1*s,f=this.m_impulse.Copy(),b=this.m_K.Solve33(new l,-u,-m,-b),this.m_impulse.Add(b),this.m_limitState==z.e_atLowerLimit?this.m_impulse.z=e.Max(this.m_impulse.z,0):this.m_limitState==z.e_atUpperLimit&&(this.m_impulse.z=e.Min(this.m_impulse.z,0)),u=-u-(this.m_impulse.z-f.z)*this.m_K.col3.x,m=-m-(this.m_impulse.z-f.z)*this.m_K.col3.y,
m=this.m_K.Solve22(new g,u,m),m.x+=f.x,m.y+=f.y,this.m_impulse.x=m.x,this.m_impulse.y=m.y,b.x=this.m_impulse.x-f.x,b.y=this.m_impulse.y-f.y,b.z=this.m_impulse.z-f.z,f=b.x*this.m_perp.x+b.z*this.m_axis.x,m=b.x*this.m_perp.y+b.z*this.m_axis.y,u=b.x*this.m_s1+b.y+b.z*this.m_a1,n=b.x*this.m_s2+b.y+b.z*this.m_a2):(b=this.m_K.Solve22(new g,-u,-m),this.m_impulse.x+=b.x,this.m_impulse.y+=b.y,f=b.x*this.m_perp.x,m=b.x*this.m_perp.y,u=b.x*this.m_s1+b.y,n=b.x*this.m_s2+b.y);
q.x-=this.m_invMassA*f;
q.y-=this.m_invMassA*
m;
s-=this.m_invIA*u;
t.x+=this.m_invMassB*f;
t.y+=this.m_invMassB*m;
v+=this.m_invIB*n;
c.m_linearVelocity.SetV(q);
c.m_angularVelocity=s;
d.m_linearVelocity.SetV(t);
d.m_angularVelocity=v
};
S.prototype.SolvePositionConstraints=function(){
var d=this.m_bodyA,r=this.m_bodyB,q=d.m_sweep.c,x=d.m_sweep.a,s=r.m_sweep.c,t=r.m_sweep.a,v,f=0,m=0,u=0,n=0,D=0,m=!1,z=0,y=c.FromAngle(x),B=c.FromAngle(t);
v=y;
var D=this.m_localAnchor1.x-this.m_localCenterA.x,C=this.m_localAnchor1.y-this.m_localCenterA.y,f=v.col1.x*D+v.col2.x*
C,C=v.col1.y*D+v.col2.y*C,D=f;
v=B;
B=this.m_localAnchor2.x-this.m_localCenterB.x;
u=this.m_localAnchor2.y-this.m_localCenterB.y;
f=v.col1.x*B+v.col2.x*u;
u=v.col1.y*B+v.col2.y*u;
B=f;
v=s.x+B-q.x-D;
f=s.y+u-q.y-C;
if(this.m_enableLimit){
this.m_axis=e.MulMV(y,this.m_localXAxis1);
this.m_a1=(v+D)*this.m_axis.y-(f+C)*this.m_axis.x;
this.m_a2=B*this.m_axis.y-u*this.m_axis.x;
var j=this.m_axis.x*v+this.m_axis.y*f;
e.Abs(this.m_upperTranslation-this.m_lowerTranslation)<2*b.b2_linearSlop?(z=e.Clamp(j,-b.b2_maxLinearCorrection,
b.b2_maxLinearCorrection),n=e.Abs(j),m=!0):j<=this.m_lowerTranslation?(z=e.Clamp(j-this.m_lowerTranslation+b.b2_linearSlop,-b.b2_maxLinearCorrection,0),n=this.m_lowerTranslation-j,m=!0):j>=this.m_upperTranslation&&(z=e.Clamp(j-this.m_upperTranslation+b.b2_linearSlop,0,b.b2_maxLinearCorrection),n=j-this.m_upperTranslation,m=!0)
}this.m_perp=e.MulMV(y,this.m_localYAxis1);
this.m_s1=(v+D)*this.m_perp.y-(f+C)*this.m_perp.x;
this.m_s2=B*this.m_perp.y-u*this.m_perp.x;
y=new l;
C=this.m_perp.x*v+this.m_perp.y*
f;
B=t-x-this.m_refAngle;
n=e.Max(n,e.Abs(C));
D=e.Abs(B);
m?(m=this.m_invMassA,u=this.m_invMassB,v=this.m_invIA,f=this.m_invIB,this.m_K.col1.x=m+u+v*this.m_s1*this.m_s1+f*this.m_s2*this.m_s2,this.m_K.col1.y=v*this.m_s1+f*this.m_s2,this.m_K.col1.z=v*this.m_s1*this.m_a1+f*this.m_s2*this.m_a2,this.m_K.col2.x=this.m_K.col1.y,this.m_K.col2.y=v+f,this.m_K.col2.z=v*this.m_a1+f*this.m_a2,this.m_K.col3.x=this.m_K.col1.z,this.m_K.col3.y=this.m_K.col2.z,this.m_K.col3.z=m+u+v*this.m_a1*this.m_a1+f*this.m_a2*this.m_a2,
this.m_K.Solve33(y,-C,-B,-z)):(m=this.m_invMassA,u=this.m_invMassB,v=this.m_invIA,f=this.m_invIB,z=v*this.m_s1+f*this.m_s2,j=v+f,this.m_K.col1.Set(m+u+v*this.m_s1*this.m_s1+f*this.m_s2*this.m_s2,z,0),this.m_K.col2.Set(z,j,0),z=this.m_K.Solve22(new g,-C,-B),y.x=z.x,y.y=z.y,y.z=0);
z=y.x*this.m_perp.x+y.z*this.m_axis.x;
m=y.x*this.m_perp.y+y.z*this.m_axis.y;
C=y.x*this.m_s1+y.y+y.z*this.m_a1;
y=y.x*this.m_s2+y.y+y.z*this.m_a2;
q.x-=this.m_invMassA*z;
q.y-=this.m_invMassA*m;
x-=this.m_invIA*C;
s.x+=this.m_invMassB*
z;
s.y+=this.m_invMassB*m;
t+=this.m_invIB*y;
d.m_sweep.a=x;
r.m_sweep.a=t;
d.SynchronizeTransform();
r.SynchronizeTransform();
return n<=b.b2_linearSlop&&D<=b.b2_angularSlop
};
Box2D.inherit(U,Box2D.Dynamics.Joints.b2JointDef);
U.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
U.b2PrismaticJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,arguments);
this.localAnchorA=new g;
this.localAnchorB=new g;
this.localAxisA=new g
};
U.prototype.b2PrismaticJointDef=function(){
this.__super.b2JointDef.call(this);

this.type=z.e_prismaticJoint;
this.localAxisA.Set(1,0);
this.referenceAngle=0;
this.enableLimit=!1;
this.upperTranslation=this.lowerTranslation=0;
this.enableMotor=!1;
this.motorSpeed=this.maxMotorForce=0
};
U.prototype.Initialize=function(b,c,d,e){
this.bodyA=b;
this.bodyB=c;
this.localAnchorA=this.bodyA.GetLocalPoint(d);
this.localAnchorB=this.bodyB.GetLocalPoint(d);
this.localAxisA=this.bodyA.GetLocalVector(e);
this.referenceAngle=this.bodyB.GetAngle()-this.bodyA.GetAngle()
};
Box2D.inherit(I,Box2D.Dynamics.Joints.b2Joint);

I.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
I.b2PulleyJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.m_groundAnchor1=new g;
this.m_groundAnchor2=new g;
this.m_localAnchor1=new g;
this.m_localAnchor2=new g;
this.m_u1=new g;
this.m_u2=new g
};
I.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchor1)
};
I.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor2)
};
I.prototype.GetReactionForce=function(b){
void 0===
b&&(b=0);
return new g(b*this.m_impulse*this.m_u2.x,b*this.m_impulse*this.m_u2.y)
};
I.prototype.GetReactionTorque=function(){
return 0
};
I.prototype.GetGroundAnchorA=function(){
var b=this.m_ground.m_xf.position.Copy();
b.Add(this.m_groundAnchor1);
return b
};
I.prototype.GetGroundAnchorB=function(){
var b=this.m_ground.m_xf.position.Copy();
b.Add(this.m_groundAnchor2);
return b
};
I.prototype.GetLength1=function(){
var b=this.m_bodyA.GetWorldPoint(this.m_localAnchor1),c=b.x-(this.m_ground.m_xf.position.x+this.m_groundAnchor1.x),
b=b.y-(this.m_ground.m_xf.position.y+this.m_groundAnchor1.y);
return Math.sqrt(c*c+b*b)
};
I.prototype.GetLength2=function(){
var b=this.m_bodyB.GetWorldPoint(this.m_localAnchor2),c=b.x-(this.m_ground.m_xf.position.x+this.m_groundAnchor2.x),b=b.y-(this.m_ground.m_xf.position.y+this.m_groundAnchor2.y);
return Math.sqrt(c*c+b*b)
};
I.prototype.GetRatio=function(){
return this.m_ratio
};
I.prototype.b2PulleyJoint=function(b){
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
this.m_maxLength1=e.Min(b.maxLengthA,this.m_constant-this.m_ratio*I.b2_minPulleyLength);

this.m_maxLength2=e.Min(b.maxLengthB,(this.m_constant-I.b2_minPulleyLength)/this.m_ratio);
this.m_limitImpulse2=this.m_limitImpulse1=this.m_impulse=0
};
I.prototype.InitVelocityConstraints=function(c){
var d=this.m_bodyA,e=this.m_bodyB,g;
g=d.m_xf.R;
var l=this.m_localAnchor1.x-d.m_sweep.localCenter.x,q=this.m_localAnchor1.y-d.m_sweep.localCenter.y,s=g.col1.x*l+g.col2.x*q,q=g.col1.y*l+g.col2.y*q,l=s;
g=e.m_xf.R;
var f=this.m_localAnchor2.x-e.m_sweep.localCenter.x,m=this.m_localAnchor2.y-e.m_sweep.localCenter.y,
s=g.col1.x*f+g.col2.x*m,m=g.col1.y*f+g.col2.y*m,f=s;
g=e.m_sweep.c.x+f;
var s=e.m_sweep.c.y+m,u=this.m_ground.m_xf.position.x+this.m_groundAnchor2.x,n=this.m_ground.m_xf.position.y+this.m_groundAnchor2.y;
this.m_u1.Set(d.m_sweep.c.x+l-(this.m_ground.m_xf.position.x+this.m_groundAnchor1.x),d.m_sweep.c.y+q-(this.m_ground.m_xf.position.y+this.m_groundAnchor1.y));
this.m_u2.Set(g-u,s-n);
g=this.m_u1.Length();
s=this.m_u2.Length();
g>b.b2_linearSlop?this.m_u1.Multiply(1/g):this.m_u1.SetZero();
s>b.b2_linearSlop?
this.m_u2.Multiply(1/s):this.m_u2.SetZero();
0<this.m_constant-g-this.m_ratio*s?(this.m_state=z.e_inactiveLimit,this.m_impulse=0):this.m_state=z.e_atUpperLimit;
g<this.m_maxLength1?(this.m_limitState1=z.e_inactiveLimit,this.m_limitImpulse1=0):this.m_limitState1=z.e_atUpperLimit;
s<this.m_maxLength2?(this.m_limitState2=z.e_inactiveLimit,this.m_limitImpulse2=0):this.m_limitState2=z.e_atUpperLimit;
g=l*this.m_u1.y-q*this.m_u1.x;
s=f*this.m_u2.y-m*this.m_u2.x;
this.m_limitMass1=d.m_invMass+d.m_invI*g*g;
this.m_limitMass2=
e.m_invMass+e.m_invI*s*s;
this.m_pulleyMass=this.m_limitMass1+this.m_ratio*this.m_ratio*this.m_limitMass2;
this.m_limitMass1=1/this.m_limitMass1;
this.m_limitMass2=1/this.m_limitMass2;
this.m_pulleyMass=1/this.m_pulleyMass;
c.warmStarting?(this.m_impulse*=c.dtRatio,this.m_limitImpulse1*=c.dtRatio,this.m_limitImpulse2*=c.dtRatio,c=(-this.m_impulse-this.m_limitImpulse1)*this.m_u1.x,g=(-this.m_impulse-this.m_limitImpulse1)*this.m_u1.y,s=(-this.m_ratio*this.m_impulse-this.m_limitImpulse2)*this.m_u2.x,u=(-this.m_ratio*
this.m_impulse-this.m_limitImpulse2)*this.m_u2.y,d.m_linearVelocity.x+=d.m_invMass*c,d.m_linearVelocity.y+=d.m_invMass*g,d.m_angularVelocity+=d.m_invI*(l*g-q*c),e.m_linearVelocity.x+=e.m_invMass*s,e.m_linearVelocity.y+=e.m_invMass*u,e.m_angularVelocity+=e.m_invI*(f*u-m*s)):this.m_limitImpulse2=this.m_limitImpulse1=this.m_impulse=0
};
I.prototype.SolveVelocityConstraints=function(){
var b=this.m_bodyA,c=this.m_bodyB,d;
d=b.m_xf.R;
var g=this.m_localAnchor1.x-b.m_sweep.localCenter.x,l=this.m_localAnchor1.y-
b.m_sweep.localCenter.y,q=d.col1.x*g+d.col2.x*l,l=d.col1.y*g+d.col2.y*l,g=q;
d=c.m_xf.R;
var s=this.m_localAnchor2.x-c.m_sweep.localCenter.x,f=this.m_localAnchor2.y-c.m_sweep.localCenter.y,q=d.col1.x*s+d.col2.x*f,f=d.col1.y*s+d.col2.y*f,s=q,m=0,u=0;
this.m_state==z.e_atUpperLimit&&(d=b.m_linearVelocity.x+-b.m_angularVelocity*l,q=b.m_linearVelocity.y+b.m_angularVelocity*g,m=c.m_linearVelocity.x+-c.m_angularVelocity*f,u=c.m_linearVelocity.y+c.m_angularVelocity*s,d=-(this.m_u1.x*d+this.m_u1.y*q)-this.m_ratio*
(this.m_u2.x*m+this.m_u2.y*u),u=this.m_pulleyMass*-d,d=this.m_impulse,this.m_impulse=e.Max(0,this.m_impulse+u),u=this.m_impulse-d,d=-u*this.m_u1.x,q=-u*this.m_u1.y,m=-this.m_ratio*u*this.m_u2.x,u=-this.m_ratio*u*this.m_u2.y,b.m_linearVelocity.x+=b.m_invMass*d,b.m_linearVelocity.y+=b.m_invMass*q,b.m_angularVelocity+=b.m_invI*(g*q-l*d),c.m_linearVelocity.x+=c.m_invMass*m,c.m_linearVelocity.y+=c.m_invMass*u,c.m_angularVelocity+=c.m_invI*(s*u-f*m));
this.m_limitState1==z.e_atUpperLimit&&(d=b.m_linearVelocity.x+
-b.m_angularVelocity*l,q=b.m_linearVelocity.y+b.m_angularVelocity*g,d=-(this.m_u1.x*d+this.m_u1.y*q),u=-this.m_limitMass1*d,d=this.m_limitImpulse1,this.m_limitImpulse1=e.Max(0,this.m_limitImpulse1+u),u=this.m_limitImpulse1-d,d=-u*this.m_u1.x,q=-u*this.m_u1.y,b.m_linearVelocity.x+=b.m_invMass*d,b.m_linearVelocity.y+=b.m_invMass*q,b.m_angularVelocity+=b.m_invI*(g*q-l*d));
this.m_limitState2==z.e_atUpperLimit&&(m=c.m_linearVelocity.x+-c.m_angularVelocity*f,u=c.m_linearVelocity.y+c.m_angularVelocity*s,
d=-(this.m_u2.x*m+this.m_u2.y*u),u=-this.m_limitMass2*d,d=this.m_limitImpulse2,this.m_limitImpulse2=e.Max(0,this.m_limitImpulse2+u),u=this.m_limitImpulse2-d,m=-u*this.m_u2.x,u=-u*this.m_u2.y,c.m_linearVelocity.x+=c.m_invMass*m,c.m_linearVelocity.y+=c.m_invMass*u,c.m_angularVelocity+=c.m_invI*(s*u-f*m))
};
I.prototype.SolvePositionConstraints=function(){
var c=this.m_bodyA,d=this.m_bodyB,g,l=this.m_ground.m_xf.position.x+this.m_groundAnchor1.x,q=this.m_ground.m_xf.position.y+this.m_groundAnchor1.y,s=
this.m_ground.m_xf.position.x+this.m_groundAnchor2.x,t=this.m_ground.m_xf.position.y+this.m_groundAnchor2.y,f=0,m=0,u=0,n=0,v=0,y=0,B=0,C=0;
this.m_state==z.e_atUpperLimit&&(g=c.m_xf.R,f=this.m_localAnchor1.x-c.m_sweep.localCenter.x,m=this.m_localAnchor1.y-c.m_sweep.localCenter.y,v=g.col1.x*f+g.col2.x*m,m=g.col1.y*f+g.col2.y*m,f=v,g=d.m_xf.R,u=this.m_localAnchor2.x-d.m_sweep.localCenter.x,n=this.m_localAnchor2.y-d.m_sweep.localCenter.y,v=g.col1.x*u+g.col2.x*n,n=g.col1.y*u+g.col2.y*n,u=v,g=c.m_sweep.c.x+
f,v=c.m_sweep.c.y+m,y=d.m_sweep.c.x+u,B=d.m_sweep.c.y+n,this.m_u1.Set(g-l,v-q),this.m_u2.Set(y-s,B-t),g=this.m_u1.Length(),v=this.m_u2.Length(),g>b.b2_linearSlop?this.m_u1.Multiply(1/g):this.m_u1.SetZero(),v>b.b2_linearSlop?this.m_u2.Multiply(1/v):this.m_u2.SetZero(),g=this.m_constant-g-this.m_ratio*v,C=e.Max(C,-g),g=e.Clamp(g+b.b2_linearSlop,-b.b2_maxLinearCorrection,0),B=-this.m_pulleyMass*g,g=-B*this.m_u1.x,v=-B*this.m_u1.y,y=-this.m_ratio*B*this.m_u2.x,B=-this.m_ratio*B*this.m_u2.y,c.m_sweep.c.x+=
c.m_invMass*g,c.m_sweep.c.y+=c.m_invMass*v,c.m_sweep.a+=c.m_invI*(f*v-m*g),d.m_sweep.c.x+=d.m_invMass*y,d.m_sweep.c.y+=d.m_invMass*B,d.m_sweep.a+=d.m_invI*(u*B-n*y),c.SynchronizeTransform(),d.SynchronizeTransform());
this.m_limitState1==z.e_atUpperLimit&&(g=c.m_xf.R,f=this.m_localAnchor1.x-c.m_sweep.localCenter.x,m=this.m_localAnchor1.y-c.m_sweep.localCenter.y,v=g.col1.x*f+g.col2.x*m,m=g.col1.y*f+g.col2.y*m,f=v,g=c.m_sweep.c.x+f,v=c.m_sweep.c.y+m,this.m_u1.Set(g-l,v-q),g=this.m_u1.Length(),g>b.b2_linearSlop?
(this.m_u1.x*=1/g,this.m_u1.y*=1/g):this.m_u1.SetZero(),g=this.m_maxLength1-g,C=e.Max(C,-g),g=e.Clamp(g+b.b2_linearSlop,-b.b2_maxLinearCorrection,0),B=-this.m_limitMass1*g,g=-B*this.m_u1.x,v=-B*this.m_u1.y,c.m_sweep.c.x+=c.m_invMass*g,c.m_sweep.c.y+=c.m_invMass*v,c.m_sweep.a+=c.m_invI*(f*v-m*g),c.SynchronizeTransform());
this.m_limitState2==z.e_atUpperLimit&&(g=d.m_xf.R,u=this.m_localAnchor2.x-d.m_sweep.localCenter.x,n=this.m_localAnchor2.y-d.m_sweep.localCenter.y,v=g.col1.x*u+g.col2.x*n,n=g.col1.y*
u+g.col2.y*n,u=v,y=d.m_sweep.c.x+u,B=d.m_sweep.c.y+n,this.m_u2.Set(y-s,B-t),v=this.m_u2.Length(),v>b.b2_linearSlop?(this.m_u2.x*=1/v,this.m_u2.y*=1/v):this.m_u2.SetZero(),g=this.m_maxLength2-v,C=e.Max(C,-g),g=e.Clamp(g+b.b2_linearSlop,-b.b2_maxLinearCorrection,0),B=-this.m_limitMass2*g,y=-B*this.m_u2.x,B=-B*this.m_u2.y,d.m_sweep.c.x+=d.m_invMass*y,d.m_sweep.c.y+=d.m_invMass*B,d.m_sweep.a+=d.m_invI*(u*B-n*y),d.SynchronizeTransform());
return C<b.b2_linearSlop
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.Joints.b2PulleyJoint.b2_minPulleyLength=
2
});
Box2D.inherit(X,Box2D.Dynamics.Joints.b2JointDef);
X.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
X.b2PulleyJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,arguments);
this.groundAnchorA=new g;
this.groundAnchorB=new g;
this.localAnchorA=new g;
this.localAnchorB=new g
};
X.prototype.b2PulleyJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=z.e_pulleyJoint;
this.groundAnchorA.Set(-1,1);
this.groundAnchorB.Set(1,1);
this.localAnchorA.Set(-1,0);
this.localAnchorB.Set(1,
0);
this.maxLengthB=this.lengthB=this.maxLengthA=this.lengthA=0;
this.ratio=1;
this.collideConnected=!0
};
X.prototype.Initialize=function(b,c,d,e,g,l,q){
void 0===q&&(q=0);
this.bodyA=b;
this.bodyB=c;
this.groundAnchorA.SetV(d);
this.groundAnchorB.SetV(e);
this.localAnchorA=this.bodyA.GetLocalPoint(g);
this.localAnchorB=this.bodyB.GetLocalPoint(l);
b=g.x-d.x;
d=g.y-d.y;
this.lengthA=Math.sqrt(b*b+d*d);
d=l.x-e.x;
e=l.y-e.y;
this.lengthB=Math.sqrt(d*d+e*e);
this.ratio=q;
q=this.lengthA+this.ratio*this.lengthB;
this.maxLengthA=
q-this.ratio*I.b2_minPulleyLength;
this.maxLengthB=(q-I.b2_minPulleyLength)/this.ratio
};
Box2D.inherit(Q,Box2D.Dynamics.Joints.b2Joint);
Q.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
Q.b2RevoluteJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.K=new c;
this.K1=new c;
this.K2=new c;
this.K3=new c;
this.impulse3=new l;
this.impulse2=new g;
this.reduced=new g;
this.m_localAnchor1=new g;
this.m_localAnchor2=new g;
this.m_impulse=new l;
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
return new g(b*this.m_impulse.x,b*this.m_impulse.y)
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
this.m_limitState=z.e_inactiveLimit
};
Q.prototype.InitVelocityConstraints=function(c){
var d=this.m_bodyA,g=this.m_bodyB,l,q=0;
l=d.m_xf.R;
var s=this.m_localAnchor1.x-d.m_sweep.localCenter.x,
t=this.m_localAnchor1.y-d.m_sweep.localCenter.y,q=l.col1.x*s+l.col2.x*t,t=l.col1.y*s+l.col2.y*t,s=q;
l=g.m_xf.R;
var f=this.m_localAnchor2.x-g.m_sweep.localCenter.x,m=this.m_localAnchor2.y-g.m_sweep.localCenter.y,q=l.col1.x*f+l.col2.x*m,m=l.col1.y*f+l.col2.y*m,f=q;
l=d.m_invMass;
var q=g.m_invMass,u=d.m_invI,n=g.m_invI;
this.m_mass.col1.x=l+q+t*t*u+m*m*n;
this.m_mass.col2.x=-t*s*u-m*f*n;
this.m_mass.col3.x=-t*u-m*n;
this.m_mass.col1.y=this.m_mass.col2.x;
this.m_mass.col2.y=l+q+s*s*u+f*f*n;
this.m_mass.col3.y=
s*u+f*n;
this.m_mass.col1.z=this.m_mass.col3.x;
this.m_mass.col2.z=this.m_mass.col3.y;
this.m_mass.col3.z=u+n;
this.m_motorMass=1/(u+n);
!1==this.m_enableMotor&&(this.m_motorImpulse=0);
if(this.m_enableLimit){
var v=g.m_sweep.a-d.m_sweep.a-this.m_referenceAngle;
e.Abs(this.m_upperAngle-this.m_lowerAngle)<2*b.b2_angularSlop?this.m_limitState=z.e_equalLimits:v<=this.m_lowerAngle?(this.m_limitState!=z.e_atLowerLimit&&(this.m_impulse.z=0),this.m_limitState=z.e_atLowerLimit):v>=this.m_upperAngle?(this.m_limitState!=
z.e_atUpperLimit&&(this.m_impulse.z=0),this.m_limitState=z.e_atUpperLimit):(this.m_limitState=z.e_inactiveLimit,this.m_impulse.z=0)
}else this.m_limitState=z.e_inactiveLimit;
c.warmStarting?(this.m_impulse.x*=c.dtRatio,this.m_impulse.y*=c.dtRatio,this.m_motorImpulse*=c.dtRatio,c=this.m_impulse.x,v=this.m_impulse.y,d.m_linearVelocity.x-=l*c,d.m_linearVelocity.y-=l*v,d.m_angularVelocity-=u*(s*v-t*c+this.m_motorImpulse+this.m_impulse.z),g.m_linearVelocity.x+=q*c,g.m_linearVelocity.y+=q*v,g.m_angularVelocity+=
n*(f*v-m*c+this.m_motorImpulse+this.m_impulse.z)):(this.m_impulse.SetZero(),this.m_motorImpulse=0)
};
Q.prototype.SolveVelocityConstraints=function(b){
var c=this.m_bodyA,d=this.m_bodyB,g=0,l=0,q=0,s=0,f=0,m=c.m_linearVelocity,u=c.m_angularVelocity,n=d.m_linearVelocity,t=d.m_angularVelocity,v=c.m_invMass,y=d.m_invMass,B=c.m_invI,C=d.m_invI;
this.m_enableMotor&&this.m_limitState!=z.e_equalLimits&&(l=this.m_motorMass*-(t-u-this.m_motorSpeed),q=this.m_motorImpulse,s=b.dt*this.m_maxMotorTorque,this.m_motorImpulse=
e.Clamp(this.m_motorImpulse+l,-s,s),l=this.m_motorImpulse-q,u-=B*l,t+=C*l);
if(this.m_enableLimit&&this.m_limitState!=z.e_inactiveLimit){
b=c.m_xf.R;
l=this.m_localAnchor1.x-c.m_sweep.localCenter.x;
q=this.m_localAnchor1.y-c.m_sweep.localCenter.y;
g=b.col1.x*l+b.col2.x*q;
q=b.col1.y*l+b.col2.y*q;
l=g;
b=d.m_xf.R;
s=this.m_localAnchor2.x-d.m_sweep.localCenter.x;
f=this.m_localAnchor2.y-d.m_sweep.localCenter.y;
g=b.col1.x*s+b.col2.x*f;
f=b.col1.y*s+b.col2.y*f;
s=g;
b=n.x+-t*f-m.x- -u*q;
var j=n.y+t*s-m.y-u*l;
this.m_mass.Solve33(this.impulse3,
-b,-j,-(t-u));
this.m_limitState==z.e_equalLimits?this.m_impulse.Add(this.impulse3):this.m_limitState==z.e_atLowerLimit?(g=this.m_impulse.z+this.impulse3.z,0>g&&(this.m_mass.Solve22(this.reduced,-b,-j),this.impulse3.x=this.reduced.x,this.impulse3.y=this.reduced.y,this.impulse3.z=-this.m_impulse.z,this.m_impulse.x+=this.reduced.x,this.m_impulse.y+=this.reduced.y,this.m_impulse.z=0)):this.m_limitState==z.e_atUpperLimit&&(g=this.m_impulse.z+this.impulse3.z,0<g&&(this.m_mass.Solve22(this.reduced,-b,-j),
this.impulse3.x=this.reduced.x,this.impulse3.y=this.reduced.y,this.impulse3.z=-this.m_impulse.z,this.m_impulse.x+=this.reduced.x,this.m_impulse.y+=this.reduced.y,this.m_impulse.z=0));
m.x-=v*this.impulse3.x;
m.y-=v*this.impulse3.y;
u-=B*(l*this.impulse3.y-q*this.impulse3.x+this.impulse3.z);
n.x+=y*this.impulse3.x;
n.y+=y*this.impulse3.y;
t+=C*(s*this.impulse3.y-f*this.impulse3.x+this.impulse3.z)
}else b=c.m_xf.R,l=this.m_localAnchor1.x-c.m_sweep.localCenter.x,q=this.m_localAnchor1.y-c.m_sweep.localCenter.y,
g=b.col1.x*l+b.col2.x*q,q=b.col1.y*l+b.col2.y*q,l=g,b=d.m_xf.R,s=this.m_localAnchor2.x-d.m_sweep.localCenter.x,f=this.m_localAnchor2.y-d.m_sweep.localCenter.y,g=b.col1.x*s+b.col2.x*f,f=b.col1.y*s+b.col2.y*f,s=g,this.m_mass.Solve22(this.impulse2,-(n.x+-t*f-m.x- -u*q),-(n.y+t*s-m.y-u*l)),this.m_impulse.x+=this.impulse2.x,this.m_impulse.y+=this.impulse2.y,m.x-=v*this.impulse2.x,m.y-=v*this.impulse2.y,u-=B*(l*this.impulse2.y-q*this.impulse2.x),n.x+=y*this.impulse2.x,n.y+=y*this.impulse2.y,t+=C*(s*this.impulse2.y-
f*this.impulse2.x);
c.m_linearVelocity.SetV(m);
c.m_angularVelocity=u;
d.m_linearVelocity.SetV(n);
d.m_angularVelocity=t
};
Q.prototype.SolvePositionConstraints=function(){
var c=0,d,g=this.m_bodyA,l=this.m_bodyB,q=0,s=0,t=0,f=0;
if(this.m_enableLimit&&this.m_limitState!=z.e_inactiveLimit){
var c=l.m_sweep.a-g.m_sweep.a-this.m_referenceAngle,m=0;
this.m_limitState==z.e_equalLimits?(c=e.Clamp(c-this.m_lowerAngle,-b.b2_maxAngularCorrection,b.b2_maxAngularCorrection),m=-this.m_motorMass*c,q=e.Abs(c)):this.m_limitState==
z.e_atLowerLimit?(c-=this.m_lowerAngle,q=-c,c=e.Clamp(c+b.b2_angularSlop,-b.b2_maxAngularCorrection,0),m=-this.m_motorMass*c):this.m_limitState==z.e_atUpperLimit&&(q=c-=this.m_upperAngle,c=e.Clamp(c-b.b2_angularSlop,0,b.b2_maxAngularCorrection),m=-this.m_motorMass*c);
g.m_sweep.a-=g.m_invI*m;
l.m_sweep.a+=l.m_invI*m;
g.SynchronizeTransform();
l.SynchronizeTransform()
}d=g.m_xf.R;
m=this.m_localAnchor1.x-g.m_sweep.localCenter.x;
c=this.m_localAnchor1.y-g.m_sweep.localCenter.y;
s=d.col1.x*m+d.col2.x*c;
c=d.col1.y*
m+d.col2.y*c;
m=s;
d=l.m_xf.R;
var u=this.m_localAnchor2.x-l.m_sweep.localCenter.x,n=this.m_localAnchor2.y-l.m_sweep.localCenter.y,s=d.col1.x*u+d.col2.x*n,n=d.col1.y*u+d.col2.y*n,u=s,t=l.m_sweep.c.x+u-g.m_sweep.c.x-m,f=l.m_sweep.c.y+n-g.m_sweep.c.y-c,v=t*t+f*f;
d=Math.sqrt(v);
var s=g.m_invMass,y=l.m_invMass,B=g.m_invI,C=l.m_invI,F=10*b.b2_linearSlop;
v>F*F&&(v=1/(s+y),t=v*-t,f=v*-f,g.m_sweep.c.x-=0.5*s*t,g.m_sweep.c.y-=0.5*s*f,l.m_sweep.c.x+=0.5*y*t,l.m_sweep.c.y+=0.5*y*f,t=l.m_sweep.c.x+u-g.m_sweep.c.x-
m,f=l.m_sweep.c.y+n-g.m_sweep.c.y-c);
this.K1.col1.x=s+y;
this.K1.col2.x=0;
this.K1.col1.y=0;
this.K1.col2.y=s+y;
this.K2.col1.x=B*c*c;
this.K2.col2.x=-B*m*c;
this.K2.col1.y=-B*m*c;
this.K2.col2.y=B*m*m;
this.K3.col1.x=C*n*n;
this.K3.col2.x=-C*u*n;
this.K3.col1.y=-C*u*n;
this.K3.col2.y=C*u*u;
this.K.SetM(this.K1);
this.K.AddM(this.K2);
this.K.AddM(this.K3);
this.K.Solve(Q.tImpulse,-t,-f);
t=Q.tImpulse.x;
f=Q.tImpulse.y;
g.m_sweep.c.x-=g.m_invMass*t;
g.m_sweep.c.y-=g.m_invMass*f;
g.m_sweep.a-=g.m_invI*(m*f-c*t);
l.m_sweep.c.x+=
l.m_invMass*t;
l.m_sweep.c.y+=l.m_invMass*f;
l.m_sweep.a+=l.m_invI*(u*f-n*t);
g.SynchronizeTransform();
l.SynchronizeTransform();
return d<=b.b2_linearSlop&&q<=b.b2_angularSlop
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.Joints.b2RevoluteJoint.tImpulse=new g
});
Box2D.inherit(T,Box2D.Dynamics.Joints.b2JointDef);
T.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
T.b2RevoluteJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,arguments);
this.localAnchorA=new g;
this.localAnchorB=
new g
};
T.prototype.b2RevoluteJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=z.e_revoluteJoint;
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

Box2D.inherit(Z,Box2D.Dynamics.Joints.b2Joint);
Z.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
Z.b2WeldJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.m_localAnchorA=new g;
this.m_localAnchorB=new g;
this.m_impulse=new l;
this.m_mass=new d
};
Z.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchorA)
};
Z.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchorB)
};
Z.prototype.GetReactionForce=function(b){
void 0===
b&&(b=0);
return new g(b*this.m_impulse.x,b*this.m_impulse.y)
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
var c,d=0,e=this.m_bodyA,g=this.m_bodyB;
c=e.m_xf.R;
var l=this.m_localAnchorA.x-
e.m_sweep.localCenter.x,q=this.m_localAnchorA.y-e.m_sweep.localCenter.y,d=c.col1.x*l+c.col2.x*q,q=c.col1.y*l+c.col2.y*q,l=d;
c=g.m_xf.R;
var f=this.m_localAnchorB.x-g.m_sweep.localCenter.x,m=this.m_localAnchorB.y-g.m_sweep.localCenter.y,d=c.col1.x*f+c.col2.x*m,m=c.col1.y*f+c.col2.y*m,f=d;
c=e.m_invMass;
var d=g.m_invMass,s=e.m_invI,n=g.m_invI;
this.m_mass.col1.x=c+d+q*q*s+m*m*n;
this.m_mass.col2.x=-q*l*s-m*f*n;
this.m_mass.col3.x=-q*s-m*n;
this.m_mass.col1.y=this.m_mass.col2.x;
this.m_mass.col2.y=c+d+l*l*
s+f*f*n;
this.m_mass.col3.y=l*s+f*n;
this.m_mass.col1.z=this.m_mass.col3.x;
this.m_mass.col2.z=this.m_mass.col3.y;
this.m_mass.col3.z=s+n;
b.warmStarting?(this.m_impulse.x*=b.dtRatio,this.m_impulse.y*=b.dtRatio,this.m_impulse.z*=b.dtRatio,e.m_linearVelocity.x-=c*this.m_impulse.x,e.m_linearVelocity.y-=c*this.m_impulse.y,e.m_angularVelocity-=s*(l*this.m_impulse.y-q*this.m_impulse.x+this.m_impulse.z),g.m_linearVelocity.x+=d*this.m_impulse.x,g.m_linearVelocity.y+=d*this.m_impulse.y,g.m_angularVelocity+=n*
(f*this.m_impulse.y-m*this.m_impulse.x+this.m_impulse.z)):this.m_impulse.SetZero()
};
Z.prototype.SolveVelocityConstraints=function(){
var b,c=0,d=this.m_bodyA,e=this.m_bodyB,g=d.m_linearVelocity,q=d.m_angularVelocity,s=e.m_linearVelocity,f=e.m_angularVelocity,m=d.m_invMass,t=e.m_invMass,n=d.m_invI,v=e.m_invI;
b=d.m_xf.R;
var y=this.m_localAnchorA.x-d.m_sweep.localCenter.x,z=this.m_localAnchorA.y-d.m_sweep.localCenter.y,c=b.col1.x*y+b.col2.x*z,z=b.col1.y*y+b.col2.y*z,y=c;
b=e.m_xf.R;
var B=this.m_localAnchorB.x-
e.m_sweep.localCenter.x,C=this.m_localAnchorB.y-e.m_sweep.localCenter.y,c=b.col1.x*B+b.col2.x*C,C=b.col1.y*B+b.col2.y*C,B=c;
b=s.x-f*C-g.x+q*z;
var c=s.y+f*B-g.y-q*y,j=f-q,F=new l;
this.m_mass.Solve33(F,-b,-c,-j);
this.m_impulse.Add(F);
g.x-=m*F.x;
g.y-=m*F.y;
q-=n*(y*F.y-z*F.x+F.z);
s.x+=t*F.x;
s.y+=t*F.y;
f+=v*(B*F.y-C*F.x+F.z);
d.m_angularVelocity=q;
e.m_angularVelocity=f
};
Z.prototype.SolvePositionConstraints=function(){
var c,d=0,g=this.m_bodyA,q=this.m_bodyB;
c=g.m_xf.R;
var s=this.m_localAnchorA.x-g.m_sweep.localCenter.x,
t=this.m_localAnchorA.y-g.m_sweep.localCenter.y,d=c.col1.x*s+c.col2.x*t,t=c.col1.y*s+c.col2.y*t,s=d;
c=q.m_xf.R;
var v=this.m_localAnchorB.x-q.m_sweep.localCenter.x,f=this.m_localAnchorB.y-q.m_sweep.localCenter.y,d=c.col1.x*v+c.col2.x*f,f=c.col1.y*v+c.col2.y*f,v=d;
c=g.m_invMass;
var d=q.m_invMass,m=g.m_invI,u=q.m_invI,n=q.m_sweep.c.x+v-g.m_sweep.c.x-s,y=q.m_sweep.c.y+f-g.m_sweep.c.y-t,z=q.m_sweep.a-g.m_sweep.a-this.m_referenceAngle,B=10*b.b2_linearSlop,C=Math.sqrt(n*n+y*y),F=e.Abs(z);
C>B&&(m*=1,u*=1);

this.m_mass.col1.x=c+d+t*t*m+f*f*u;
this.m_mass.col2.x=-t*s*m-f*v*u;
this.m_mass.col3.x=-t*m-f*u;
this.m_mass.col1.y=this.m_mass.col2.x;
this.m_mass.col2.y=c+d+s*s*m+v*v*u;
this.m_mass.col3.y=s*m+v*u;
this.m_mass.col1.z=this.m_mass.col3.x;
this.m_mass.col2.z=this.m_mass.col3.y;
this.m_mass.col3.z=m+u;
B=new l;
this.m_mass.Solve33(B,-n,-y,-z);
g.m_sweep.c.x-=c*B.x;
g.m_sweep.c.y-=c*B.y;
g.m_sweep.a-=m*(s*B.y-t*B.x+B.z);
q.m_sweep.c.x+=d*B.x;
q.m_sweep.c.y+=d*B.y;
q.m_sweep.a+=u*(v*B.y-f*B.x+B.z);
g.SynchronizeTransform();

q.SynchronizeTransform();
return C<=b.b2_linearSlop&&F<=b.b2_angularSlop
};
Box2D.inherit(V,Box2D.Dynamics.Joints.b2JointDef);
V.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
V.b2WeldJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,arguments);
this.localAnchorA=new g;
this.localAnchorB=new g
};
V.prototype.b2WeldJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=z.e_weldJoint;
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

b.prototype.DrawPolygon=function(b,d,e){
if(d){
var g=this.m_ctx,l=this.m_drawScale;
g.beginPath();
g.strokeStyle=this._color(e.color,this.m_alpha);
g.moveTo(b[0].x*l,b[0].y*l);
for(e=1;
e<d;
e++)g.lineTo(b[e].x*l,b[e].y*l);
g.lineTo(b[0].x*l,b[0].y*l);
g.closePath();
g.stroke()
}
};
b.prototype.DrawSolidPolygon=function(b,d,e){
if(d){
var g=this.m_ctx,l=this.m_drawScale;
g.beginPath();
g.strokeStyle=this._color(e.color,this.m_alpha);
g.fillStyle=this._color(e.color,this.m_fillAlpha);
g.moveTo(b[0].x*l,b[0].y*l);
for(e=
1;
e<d;
e++)g.lineTo(b[e].x*l,b[e].y*l);
g.lineTo(b[0].x*l,b[0].y*l);
g.closePath();
g.fill();
g.stroke()
}
};
b.prototype.DrawCircle=function(b,d,e){
if(d){
var g=this.m_ctx,l=this.m_drawScale;
g.beginPath();
g.strokeStyle=this._color(e.color,this.m_alpha);
g.arc(b.x*l,b.y*l,d*l,0,2*Math.PI,!0);
g.closePath();
g.stroke()
}
};
b.prototype.DrawSolidCircle=function(b,d,e,g){
if(d){
var l=this.m_ctx,s=this.m_drawScale,q=b.x*s,t=b.y*s;
l.moveTo(0,0);
l.beginPath();
l.strokeStyle=this._color(g.color,this.m_alpha);
l.fillStyle=
this._color(g.color,this.m_fillAlpha);
l.arc(q,t,d*s,0,2*Math.PI,!0);
l.moveTo(q,t);
l.lineTo((b.x+e.x*d)*s,(b.y+e.y*d)*s);
l.closePath();
l.fill();
l.stroke()
}
};
b.prototype.DrawSegment=function(b,d,e){
var g=this.m_ctx,l=this.m_drawScale;
g.strokeStyle=this._color(e.color,this.m_alpha);
g.beginPath();
g.moveTo(b.x*l,b.y*l);
g.lineTo(d.x*l,d.y*l);
g.closePath();
g.stroke()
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
ig.baked=!0;
ig.module("plugins.box2d.lib").defines(function(){

});

ig.baked=!0;

ig.module("plugins.box2d.game").requires("plugins.box2d.lib","impact.game").defines(function(){
ig.Box2DGame=ig.Game.extend({
collisionRects:[],debugCollisionRects:!1,worldVelocityIterations:6,worldPositionIterations:6,updateTimestep:1/30,updateTimestepAccumulator:0,updateTimestepAccumulatorRatio:0,lastUpdateTime:-1,nWorldSteps:0,bodyDestroyQueue:[],loadLevel:function(b){
for(var c=0;
c<b.layer.length;
c++){
var d=b.layer[c];
if("collision"==d.name){
ig.world=this.createWorldFromMap(d.data,d.width,d.height,
d.tilesize);
break
}
}this.parent(b)
},createWorldFromMap:function(b,c,d,e){
var g=new Box2D.Collision.b2AABB;
g.lowerBound.Set(0,0);
g.upperBound.Set((c+1)*e*Box2D.SCALE,(d+1)*e*Box2D.SCALE);
g=new Box2D.Common.Math.b2Vec2(0,this.gravity*Box2D.SCALE);
world=new Box2D.Dynamics.b2World(g,!0);
b=ig.copy(b);
this.collisionRects=[];
for(g=0;
g<d;
g++)for(var l=0;
l<c;
l++)if(b[g][l]){
var s=this._extractRectFromMap(b,c,d,l,g);
this.collisionRects.push(s)
}for(c=0;
c<this.collisionRects.length;
c++)d=this.collisionRects[c],
b=new Box2D.Dynamics.b2BodyDef,b.position.Set(d.x*e*Box2D.SCALE+d.width*e/2*Box2D.SCALE,d.y*e*Box2D.SCALE+d.height*e/2*Box2D.SCALE),b=world.CreateBody(b),g=new Box2D.Collision.Shapes.b2PolygonShape,g.SetAsBox(d.width*e/2*Box2D.SCALE,d.height*e/2*Box2D.SCALE),b.CreateFixture2(g);
return world
},_extractRectFromMap:function(b,c,d,e,g){
for(var l={
x:e,y:g,width:1,height:1
},s=e+1;
s<c&&b[g][s];
s++)l.width++,b[g][s]=0;
for(c=g+1;
c<d;
c++){
g=0;
for(s=e;
s<e+l.width&&b[c][s];
s++)g++;
if(g==l.width){
l.height++;
for(s=
e;
s<e+l.width;
s++)b[c][s]=0
}else break
}return l
},update:function(){
if(ig.game.gameStart&&!ig.game.box2dPaused&&ig.world){
var b=ig.system.clock.delta()-this.lastUpdateTime;
this.lastUpdateTime=ig.system.clock.delta();
this.updateTimestepAccumulator+=b;
this.nWorldSteps=Math.floor(this.updateTimestepAccumulator/this.updateTimestep);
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
var e=0.6>Math.abs(d.GetAngularVelocity()),g=0.6>Math.abs(d.GetLinearVelocity().Length());
e&&g?30<d.slowTime?(d.slowTime=0,d.SetAwake(!1)):d.slowTime+=1:d.slowTime=0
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
null!=d.body&&d.dynamicType!=Box2D.Dynamics.b2Body.b2_staticBody&&(d.pos.x=this.updateTimestepAccumulatorRatio*d.body.GetPosition().x+b*d.previousBodyPosition.x,d.pos.y=this.updateTimestepAccumulatorRatio*d.body.GetPosition().y+
b*d.previousBodyPosition.y,d.angle=this.updateTimestepAccumulatorRatio*d.body.GetAngle()+b*d.previousBodyAngle,d.currentAnim&&(d.currentAnim.update(),d.currentAnim.angle=d.angle))
}
},resetSmoothStates:function(){
for(var b=0;
b<this.entities.length;
b++){
var c=this.entities[b];
null!=c.body&&c.dynamicType!=Box2D.Dynamics.b2Body.b2_staticBody&&(c.pos.x=c.body.GetPosition().x,c.previousBodyPosition.x=c.pos.x,c.pos.y=c.body.GetPosition().y,c.previousBodyPosition.y=c.pos.y,c.angle=c.body.GetAngle(),c.previousBodyAngle=
c.body.GetAngle(),c.currentAnim&&(c.currentAnim.update(),c.currentAnim.angle=c.angle))
}
},draw:function(){
this.parent();
if(this.debugCollisionRects)for(var b=this.collisionMap.tilesize,c=0;
c<this.collisionRects.length;
c++){
var d=this.collisionRects[c];
ig.system.context.strokeStyle="#00ff00";
ig.system.context.strokeRect(ig.system.getDrawPos(d.x*b-this.screen.x),ig.system.getDrawPos(d.y*b-this.screen.y),ig.system.getDrawPos(d.width*b),ig.system.getDrawPos(d.height*b))
}
},queueDestroyBody:function(b){
this.bodyDestroyQueue.push(b)
}
})
});

ig.baked=!0;

ig.module("plugins.box2d.entity").requires("impact.entity","plugins.box2d.game").defines(function(){
ig.Box2DEntity=ig.Entity.extend({
body:null,angle:0,box2dType:null,dynamicType:null,density:null,friction:null,previousBodyPosition:{
x:0,y:0
},previousBodyAngle:0,slowTime:0,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||this.createBody();
0<this.rotate&&(this.angle=this.rotate*Math.PI/180)
},createBody:function(){
var b=new Box2D.Dynamics.b2BodyDef;
b.position=new Box2D.Common.Math.b2Vec2((this.pos.x+this.size.x/
2)*Box2D.SCALE,(this.pos.y+this.size.y/2)*Box2D.SCALE);
this.previousBodyPosition={
x:b.position.x,y:b.position.y
};
this.rotate&&(b.angle=this.rotate*Math.PI/180);
this.previousBodyAngle=b.angle;
null==this.dynamicType||0==this.dynamicType?b.type=Box2D.Dynamics.b2Body.b2_dynamicBody:1==this.dynamicType?b.type=Box2D.Dynamics.b2Body.b2_kinematicBody:2==this.dynamicType&&(b.type=Box2D.Dynamics.b2Body.b2_staticBody);
this.body=ig.world.CreateBody(b);
b=new Box2D.Dynamics.b2FixtureDef;
null==this.box2dType||0==
this.box2dType?(b.shape=new Box2D.Collision.Shapes.b2PolygonShape,b.shape.SetAsBox(this.size.x/2*Box2D.SCALE,this.size.y/2*Box2D.SCALE)):1==this.box2dType&&(b.shape=new Box2D.Collision.Shapes.b2CircleShape,b.shape.SetRadius(this.size.x/2*Box2D.SCALE));
this.density&&(b.density=this.density);
this.friction&&(b.friction=this.friction);
this.restitution&&(b.restitution=this.restitution);
this.body.CreateFixture(b);
this.body.SetUserData(this)
},update:function(){
var b=this.body.GetPosition();
this.previousBodyPosition=
{
x:this.pos.x,y:this.pos.y
};
this.pos={
x:b.x/Box2D.SCALE-this.size.x/2,y:b.y/Box2D.SCALE-this.size.y/2
};
this.previousBodyAngle=this.angle;
this.angle=this.body.GetAngle().round(2);
this.currentAnim&&(this.currentAnim.update(),this.currentAnim.angle=this.angle)
},kill:function(){
ig.game.queueDestroyBody(this.body);
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.pointer").requires("impact.entity","plugins.box2d.entity").defines(function(){
EntityPointer=ig.Box2DEntity.extend({
type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,isClicking:!1,selectedItem:null,firstClick:!1,isReleased:!1,hoveringItem:null,objectArray:[],ignorePause:!0,isPointer:!0,zIndex:2E4,firstClickObject:null,check:function(b){
this.objectArray.push(b)
},clickObject:function(b){
null==b.body&&(this.firstClick&&!this.isReleased&&(b==this.firstClickObject?"function"==
typeof b.clicking&&b.clicking():this.touches(this.firstClickObject)?"function"==typeof this.firstClickObject.clicking&&this.firstClickObject.clicking():("function"==typeof this.firstClickObject.released&&this.firstClickObject.released(),this.firstClickObject=null,this.firstClick=!1)),this.isClicking&&!this.firstClick&&("function"==typeof b.clicked&&b.clicked(),this.firstClick=!0,this.firstClickObject=b),this.firstClick&&this.isReleased&&("function"==typeof b.released&&b.released(),this.firstClickObject=
null,this.firstClick=!1))
},reset:function(){
this.firstClickObject=null;
this.firstClick=!1
},refreshPos:function(){
if(ig.ua.mobile){
var b=window.innerHeight/mobileHeight;
this.pos.x=ig.input.mouse.x/(window.innerWidth/mobileWidth)-this.size.x/2+ig.game.screen.x;
this.pos.y=ig.input.mouse.y/b-this.size.y/2
}else this.pos.x=ig.input.mouse.x/multiplier-this.size.x/2+ig.game.screen.x,this.pos.y=ig.input.mouse.y/multiplier-this.size.y/2
},update:function(){
this.refreshPos();
var b=null,c=-1;
for(a=this.objectArray.length-
1;
-1<a;
a--)this.objectArray[a].zIndex>c&&(c=this.objectArray[a].zIndex,b=this.objectArray[a]);
null!=b?(null!=this.hoveringItem&&"function"==typeof this.hoveringItem.idle&&this.hoveringItem!=b&&this.hoveringItem.idle(),this.hoveringItem=b,this.clickObject(b),this.objectArray=[]):null!=this.hoveringItem&&"function"==typeof this.hoveringItem.idle&&(this.hoveringItem.idle(),this.hoveringItem=null);
this.isClicking=ig.input.pressed("click");
this.isReleased=ig.input.released("click")
}
})
});
ig.baked=!0;

ig.module("game.entities.pointer-selector").requires("game.entities.pointer").defines(function(){
EntityPointerSelector=EntityPointer.extend({
zIndex:2E4,box2dType:0,dynamicType:2,density:null,friction:null,restitution:null,rotate:null,fixedRotation:!0,gravityScale:0,canKill:null,_wmDrawBox:!0,_wmBoxColor:"rgba(0, 0, 255, 0.7)",pointer:!0,targetObject:null,size:{
x:10,y:10
},init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){

},createBody:function(){
var b=new Box2D.Dynamics.b2BodyDef;
b.position=
new Box2D.Common.Math.b2Vec2((this.pos.x+this.size.x/2)*Box2D.SCALE,(this.pos.y+this.size.y/2)*Box2D.SCALE);
this.rotate&&(b.angle=this.rotate*Math.PI/180);
null==this.dynamicType||0==this.dynamicType?b.type=Box2D.Dynamics.b2Body.b2_dynamicBody:1==this.dynamicType?b.type=Box2D.Dynamics.b2Body.b2_kinematicBody:2==this.dynamicType&&(b.type=Box2D.Dynamics.b2Body.b2_staticBody);
ig.world&&(this.body=ig.world.CreateBody(b));
b=new Box2D.Dynamics.b2FixtureDef;
null==this.box2dType||0==this.box2dType?(b.shape=
new Box2D.Collision.Shapes.b2PolygonShape,b.shape.SetAsBox(this.size.x/2*Box2D.SCALE,this.size.y/2*Box2D.SCALE)):1==this.box2dType&&(b.shape=new Box2D.Collision.Shapes.b2CircleShape,b.shape.SetRadius(this.size.x/2*Box2D.SCALE));
this.density&&(b.density=this.density);
this.friction&&(b.friction=this.friction);
this.restitution&&(b.restitution=this.restitution);
b.isSensor=!0;
this.body&&(this.body.CreateFixture(b),new Box2D.Dynamics.b2ContactListener,this.body.SetUserData(this))
},update:function(){
this.parent();

if(this.body){
ig.input.pressed("click")&&(this.clicking=!0);
ig.input.released("click")&&(this.clicking=!1);
this.refreshPos();
var b=new Box2D.Common.Math.b2Vec2((this.pos.x+this.size.x/2)*Box2D.SCALE,(this.pos.y+this.size.y/2)*Box2D.SCALE);
this.body.SetPosition(b);
if(ig.input.pressed("click")){
ig.world.Step(0,0,1);
for(b=this.body.GetContactList();
b;
b=b.next){
var c=b.contact;
if(c.IsTouching()){
var d=c.GetFixtureA(),c=c.GetFixtureB(),e=d.IsSensor(),g=c.IsSensor();
if(e&&!g||g&&!e)this.targetObject=e?
c.GetBody().GetUserData():d.GetBody().GetUserData(),this.checkClickWhenFirstClickBlock()
}
}
}
}
},checkClickWhenFirstClickBlock:function(){
this.clicking&&this.targetObject&&"function"==typeof this.targetObject.clicked&&(this.targetObject.clicked(),this.clicking=!1)
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;
ig.module("game.levels.opening").requires("impact.image","game.entities.opening-kitty").defines(function(){
LevelOpening={
entities:[{
type:"EntityOpeningKitty",x:448,y:168
}],layer:[]
}
});

ig.baked=!0;

ig.module("game.entities.home-control").requires("impact.entity").defines(function(){
EntityHomeControl=ig.Entity.extend({
zIndex:0,gravityFactor:0,playRect:{
x:102,y:276,w:178,h:68
},tutorialRect:{
x:64,y:350,w:262,h:52
},soundRect:{
x:549,y:7,w:94,h:78
},playImage:new ig.Image("media/graphics/game/home/play.png"),tutorialImage:new ig.Image("media/graphics/game/home/tutorial.png"),soundonImage:new ig.Image("media/graphics/game/home/soundon.png"),soundoffImage:new ig.Image("media/graphics/game/home/soundoff.png"),pointer:null,
moregamesButton:null,tutorialSlides:[new ig.Image("media/graphics/game/tutorial/tutorial1.png"),new ig.Image("media/graphics/game/tutorial/tutorial2.png")],drawTutorial:!1,tutorialPage:0,tutorialTimer:null,backgroundImage:new ig.Image("media/graphics/game/home/background2.jpg"),levelsetImage:new ig.Image("media/graphics/game/home/levelset.png"),backImage:new ig.Image("media/graphics/game/home/back.png"),levelsImage:new ig.Image("media/graphics/game/home/levels.png"),levels8Image:new ig.Image("media/graphics/game/home/levels8.png"),
levels12Image:new ig.Image("media/graphics/game/home/levels12.png"),drawLevelSelect:!1,drawLevelGrid:!1,selectedLevelGrid:0,levelSelectRects:[{
x:164,y:135,w:145,h:143
},{
x:335,y:135,w:145,h:143
}],levelSelectText:["prolog","classic","altar","love"],backRect:{
x:243,y:401,w:164,h:53
},levelGridBgRect:{
x:74,y:30,w:492,h:420
},levelGrid8Rects:[{
x:148,y:148,w:71,h:72
},{
x:243,y:148,w:71,h:72
},{
x:336,y:148,w:71,h:72
},{
x:431,y:148,w:71,h:72
},{
x:148,y:231,w:71,h:72
},{
x:243,y:231,w:71,h:72
},{
x:336,y:231,w:71,h:72
},
{
x:431,y:231,w:71,h:72
}],levelGrid12Rects:[{
x:145,y:111,w:71,h:72
},{
x:240,y:111,w:71,h:72
},{
x:333,y:111,w:71,h:72
},{
x:428,y:111,w:71,h:72
},{
x:145,y:194,w:71,h:72
},{
x:240,y:194,w:71,h:72
},{
x:333,y:194,w:71,h:72
},{
x:428,y:194,w:71,h:72
},{
x:145,y:279,w:71,h:72
},{
x:240,y:279,w:71,h:72
},{
x:333,y:279,w:71,h:72
},{
x:428,y:279,w:71,h:72
}],levelGrid16Rects:[{
x:153,y:96,w:71,h:72
},{
x:248,y:96,w:71,h:72
},{
x:341,y:96,w:71,h:72
},{
x:436,y:96,w:71,h:72
},{
x:153,y:179,w:71,h:72
},{
x:248,y:179,w:71,h:72
},{
x:341,y:179,
w:71,h:72
},{
x:436,y:179,w:71,h:72
},{
x:153,y:264,w:71,h:72
},{
x:248,y:264,w:71,h:72
},{
x:341,y:264,w:71,h:72
},{
x:436,y:264,w:71,h:72
},{
x:153,y:349,w:71,h:72
},{
x:248,y:349,w:71,h:72
},{
x:341,y:349,w:71,h:72
},{
x:436,y:349,w:71,h:72
}],solvedLevels:[0,0],init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
this.moregamesButton=ig.game.getEntitiesByType(EntityButtonMoreGames)[0];
for(var b=0;
b<ig.game.solvedLevels.length;
b++){
var c=ig.game.solvedLevels[b];

0<=c&&8>c?this.solvedLevels[0]+=1:this.solvedLevels[1]+=1
}
},draw:function(){
this.parent();
this.playImage.draw(this.playRect.x,this.playRect.y);
this.tutorialImage.draw(this.tutorialRect.x,this.tutorialRect.y);
(this.drawLevelSelect||this.drawLevelGrid)&&this.backgroundImage.draw(0,0);
ig.game.playerMuted?this.soundoffImage.draw(this.soundRect.x,this.soundRect.y):this.soundonImage.draw(this.soundRect.x,this.soundRect.y);
if(this.drawTutorial)this.tutorialSlides[this.tutorialPage].draw(0,0);
else if(this.drawLevelSelect){
for(var b=
0;
b<this.levelSelectRects.length;
b++){
var c=this.levelSelectRects[b].x,d=this.levelSelectRects[b].y;
this.levelsetImage.draw(c,d);
ig.system.context.strokeStyle="#7c7e79";
ig.system.context.lineWidth=4;
ig.system.context.fillStyle="#d8dcd7";
ig.system.context.font="22px stonism, Helvetica, Verdana";
var e=this.levelSelectText[b],g=ig.system.context.measureText(e).width,l=ig.system.context.measureText("m").width,c=c+(this.levelSelectRects[b].w-g)/2,d=d+27+12+l/2;
ig.system.context.strokeText(e,c,d);
ig.system.context.fillText(e,
c,d);
ig.system.context.strokeStyle="#7c7e79";
ig.system.context.lineWidth=4;
ig.system.context.fillStyle="#d8dcd7";
ig.system.context.font="22px stonism, Helvetica, Verdana";
e=this.solvedLevels[b]+" / ";
0==b?e+="8":1==b&&(e+="12");
g=ig.system.context.measureText(e).width;
l=ig.system.context.measureText("m").width;
c=this.levelSelectRects[b].x+(this.levelSelectRects[b].w-g)/2;
d=d+30+12+l/2;
ig.system.context.strokeText(e,c,d);
ig.system.context.fillText(e,c,d)
}this.backImage.draw(this.backRect.x,this.backRect.y)
}else if(this.drawLevelGrid)if(this.levelsImage.draw(this.levelGridBgRect.x,
this.levelGridBgRect.y),0==this.selectedLevelGrid){
this.levels8Image.draw(this.levelGridBgRect.x,this.levelGridBgRect.y);
for(b=1;
b<this.levelGrid8Rects.length;
b++)-1==ig.game.solvedLevels.indexOf(b-1)&&(c=this.levelGrid8Rects[b].x,d=this.levelGrid8Rects[b].y,g=this.levelGrid8Rects[b].w,l=this.levelGrid8Rects[b].h,ig.system.context.globalAlpha=0.5,ig.system.context.fillRect(c,d,g,l),ig.system.context.globalAlpha=1)
}else if(1==this.selectedLevelGrid){
this.levels12Image.draw(this.levelGridBgRect.x,this.levelGridBgRect.y);

for(b=1;
b<this.levelGrid12Rects.length;
b++)-1==ig.game.solvedLevels.indexOf(8+b-1)&&(c=this.levelGrid12Rects[b].x,d=this.levelGrid12Rects[b].y,g=this.levelGrid12Rects[b].w,l=this.levelGrid12Rects[b].h,ig.system.context.globalAlpha=0.5,ig.system.context.fillRect(c,d,g,l),ig.system.context.globalAlpha=1)
}
},update:function(){
var b,c,d,e,g,l,s,q;
this.parent();
if(this.drawTutorial)ig.input.pressed("click")&&(this.pointer.refreshPos(),1.5<=this.tutorialTimer.delta()&&(this.tutorialPage+=1,this.tutorialTimer.set(0),
this.tutorialPage>=this.tutorialSlides.length&&(this.tutorialPage=0,this.hideTutorial())));
else if(this.drawLevelSelect){
if(ig.input.pressed("click")){
this.pointer.refreshPos();
g=this.pointer.pos.x;
l=this.pointer.pos.y;
s=this.pointer.size.x;
q=this.pointer.size.y;
b=this.backRect.x;
c=this.backRect.y;
d=this.backRect.w;
e=this.backRect.h;
g+s>b&&g<b+d&&(l+q>c&&l<c+e)&&(ig.game.clickSound.play(),this.hideLevelSelect());
for(var t=0;
t<this.levelSelectRects.length;
t++)b=this.levelSelectRects[t].x,c=this.levelSelectRects[t].y,
d=this.levelSelectRects[t].w,e=this.levelSelectRects[t].h,g+s>b&&g<b+d&&(l+q>c&&l<c+e)&&(ig.game.clickSound.play(),this.drawLevelSelect=!1,this.drawLevelGrid=!0,this.selectedLevelGrid=t,ig.game.currentSetNum=t)
}
}else if(this.drawLevelGrid){
if(ig.input.pressed("click"))if(this.pointer.refreshPos(),g=this.pointer.pos.x,l=this.pointer.pos.y,s=this.pointer.size.x,q=this.pointer.size.y,0==this.selectedLevelGrid)for(t=0;
t<this.levelGrid8Rects.length;
t++)0<t&&-1==ig.game.solvedLevels.indexOf(t-1)||(b=this.levelGrid8Rects[t].x,
c=this.levelGrid8Rects[t].y,d=this.levelGrid8Rects[t].w,e=this.levelGrid8Rects[t].h,g+s>b&&g<b+d&&(l+q>c&&l<c+e)&&(ig.game.clickSound.play(),this.loadLevel(t)));
else if(1==this.selectedLevelGrid)for(t=0;
t<this.levelGrid12Rects.length;
t++)0<t&&-1==ig.game.solvedLevels.indexOf(8+t-1)||(b=this.levelGrid12Rects[t].x,c=this.levelGrid12Rects[t].y,d=this.levelGrid12Rects[t].w,e=this.levelGrid12Rects[t].h,g+s>b&&g<b+d&&(l+q>c&&l<c+e)&&(ig.game.clickSound.play(),this.loadLevel(8*this.selectedLevelGrid+t)))
}else ig.input.pressed("click")&&
(this.pointer.refreshPos(),g=this.pointer.pos.x,l=this.pointer.pos.y,s=this.pointer.size.x,q=this.pointer.size.y,b=this.playRect.x,c=this.playRect.y,d=this.playRect.w,e=this.playRect.h,g+s>b&&g<b+d&&(l+q>c&&l<c+e)&&(ig.game.clickSound.play(),this.showLevelSelect()),b=this.tutorialRect.x,c=this.tutorialRect.y,d=this.tutorialRect.w,e=this.tutorialRect.h,g+s>b&&g<b+d&&(l+q>c&&l<c+e)&&(ig.game.clickSound.play(),this.showTutorial()));
ig.input.pressed("click")&&(this.pointer.refreshPos(),g=this.pointer.pos.x,
l=this.pointer.pos.y,s=this.pointer.size.x,q=this.pointer.size.y,b=this.soundRect.x,c=this.soundRect.y,d=this.soundRect.w,e=this.soundRect.h,g+s>b&&g<b+d&&(l+q>c&&l<c+e)&&(ig.game.clickSound.play(),ig.game.playerMuted?(ig.game.playerMuted=!1,ig.game.unmute()):(ig.game.playerMuted=!0,ig.game.mute()),ig.game.savePlayerStats()))
},showLevelSelect:function(){
this.drawLevelSelect=!0;
this.moregamesButton&&this.moregamesButton.hide()
},hideLevelSelect:function(){
this.drawLevelSelect=!1;
this.moregamesButton&&
this.moregamesButton.show()
},showTutorial:function(){
this.drawTutorial=!0;
this.tutorialPage=0;
this.tutorialTimer=new ig.Timer;
this.tutorialTimer.set(0);
this.moregamesButton&&this.moregamesButton.hide()
},hideTutorial:function(){
this.drawTutorial=!1;
this.tutorialPage=0;
this.tutorialTimer=null;
this.moregamesButton&&this.moregamesButton.show()
},loadLevel:function(b){
ig.game.box2dPaused=!1;
ig.game.director.loadLevel(2+b);
ig.game.currentLevelNum=b
}
})
});
ig.baked=!0;

ig.module("game.levels.home").requires("impact.image","game.entities.home-control","game.entities.button-more-games","game.entities.pointer-selector").defines(function(){
LevelHome={
entities:[{
type:"EntityHomeControl",x:8,y:-28
},{
type:"EntityButtonMoreGames",x:19,y:414
},{
type:"EntityPointerSelector",x:16,y:12
}],layer:[{
name:"bg",width:4,height:3,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/home/background.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,
2,3,4],[5,6,7,8],[9,10,11,12]]
}]
};
LevelHomeResources=[new ig.Image("media/graphics/game/home/background.jpg")]
});
ig.baked=!0;

ig.module("game.entities.game-button-more-games").requires("impact.entity","game.entities.button-more-games").defines(function(){
EntityGameButtonMoreGames=EntityButtonMoreGames.extend({
animSheet:null,zIndex:2100,init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){

},hide:function(){
var b="more-games";
this.divLayerName&&(b=this.divLayerName);
document.getElementById(b).style.visibility="hidden";
$("#"+b).hide()
},show:function(){
var b="more-games";
this.divLayerName&&(b=this.divLayerName);
document.getElementById(b).style.visibility=
"visible";
$("#"+b).show()
}
})
});
ig.baked=!0;

ig.module("game.entities.game-ui").requires("impact.entity","game.entities.game-button-more-games").defines(function(){
EntityGameUi=ig.Entity.extend({
zIndex:2E3,gravityFactor:0,magicBarBgImage:new ig.Image("media/graphics/game/ui/magicbarbg.png"),magicBarImage:new ig.Image("media/graphics/game/ui/magicbar.png"),counterImage:new ig.Image("media/graphics/game/ui/counter.png"),counterValue:0,counterText:"00",magicValue:1,control:null,pointer:null,winImage:new ig.Image("media/graphics/game/ui/winscreen.png"),loseImage:new ig.Image("media/graphics/game/ui/losescreen.png"),
pauseImage:new ig.Image("media/graphics/game/ui/pausescreen.png"),drawWinScreen:!1,drawLoseScreen:!1,drawPauseScreen:!1,winScreenShown:!1,loseScreenShown:!1,pauseScreenShown:!1,greynextImage:new ig.Image("media/graphics/game/ui/greynext.png"),winScreenRect:{
x:0,y:0,w:0,h:0
},loseScreenRect:{
x:0,y:0,w:0,h:0
},pauseScreenRect:{
x:0,y:0,w:0,h:0
},endMenuButtonRect:{
x:55,y:162,w:170,h:56
},endNextButtonRect:{
x:280,y:161,w:156,h:59
},endRestartButtonRect:{
x:113,y:238,w:266,h:58
},pauseBackButtonRect:{
x:168,y:329,
w:168,h:48
},screenOffsetY:0,pauseButtonImage:new ig.Image("media/graphics/game/ui/pause.png"),replayButtonImage:new ig.Image("media/graphics/game/ui/replay.png"),nextButtonImage:new ig.Image("media/graphics/game/ui/fastforward.png"),pauseButtonRect:{
x:10,y:11,w:30,h:38
},replayButtonRect:{
x:129,y:4,w:49,h:48
},nextButtonRect:{
x:55,y:7,w:64,h:46
},winMoreGamesButton:null,loseMoreGamesButton:null,init:function(b,c,d){
this.parent(b,c,d);
this.loseScreenRect.x=(ig.system.width-this.loseImage.data.width)/
2;
this.loseScreenRect.y=(ig.system.height-this.loseImage.data.height)/2;
this.loseScreenRect.w=this.loseImage.data.width;
this.loseScreenRect.h=this.loseImage.data.height;
this.winScreenRect.x=(ig.system.width-this.winImage.data.width)/2;
this.winScreenRect.y=(ig.system.height-this.winImage.data.height)/2;
this.winScreenRect.w=this.winImage.data.width;
this.winScreenRect.h=this.winImage.data.height;
this.pauseScreenRect.x=(ig.system.width-this.pauseImage.data.width)/2;
this.pauseScreenRect.y=(ig.system.height-
this.pauseImage.data.height)/2;
this.pauseScreenRect.w=this.pauseImage.data.width;
this.pauseScreenRect.h=this.pauseImage.data.height;
this.winMoreGamesButton=ig.game.spawnEntity(EntityGameButtonMoreGames);
this.winMoreGamesButton.pos.x=this.winScreenRect.x+74;
this.winMoreGamesButton.pos.y=this.winScreenRect.y+321;
this.winMoreGamesButton.hide();
this.loseMoreGamesButton=ig.game.spawnEntity(EntityGameButtonMoreGames);
this.loseMoreGamesButton.pos.x=this.loseScreenRect.x+74;
this.loseMoreGamesButton.pos.y=
this.loseScreenRect.y+321;
this.winMoreGamesButton.hide()
},ready:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]
},update:function(){
var b,c,d,e,g,l,s,q;
this.counterValue!=this.control.moveCount&&(this.counterText=this.counterValue=this.control.moveCount,0<=this.counterValue&&10>this.counterValue&&(this.counterText="0"+this.counterText));
this.magicValue!=this.control.magicValue&&(this.magicValue=Math.max(0,Math.min(this.control.magicValue,1)));
if(this.winScreenShown||this.loseScreenShown||
this.pauseScreenShown){
if(ig.input.pressed("click")){
this.pointer.refreshPos();
var t=this.winScreenRect;
this.loseScreenShown&&(t=this.loseScreenRect);
this.pauseScreenShown&&(t=this.pauseScreenRect);
g=this.pointer.pos.x;
l=this.pointer.pos.y;
s=this.pointer.size.x;
q=this.pointer.size.y;
19>ig.game.currentLevelNum&&0<=ig.game.solvedLevels.indexOf(ig.game.currentLevelNum)&&(b=t.x+this.endNextButtonRect.x,c=t.y+this.endNextButtonRect.y,d=this.endNextButtonRect.w,e=this.endNextButtonRect.h,g+s>b&&g<b+d&&
(l+q>c&&l<c+e)&&(ig.game.clickSound.play(),this.control.goToNextLevel()));
b=t.x+this.endMenuButtonRect.x;
c=t.y+this.endMenuButtonRect.y;
d=this.endMenuButtonRect.w;
e=this.endMenuButtonRect.h;
g+s>b&&g<b+d&&(l+q>c&&l<c+e)&&(ig.game.clickSound.play(),this.control.goToMainMenu());
b=t.x+this.endRestartButtonRect.x;
c=t.y+this.endRestartButtonRect.y;
d=this.endRestartButtonRect.w;
e=this.endRestartButtonRect.h;
g+s>b&&g<b+d&&(l+q>c&&l<c+e)&&(ig.game.clickSound.play(),this.control.restartLevel());
this.pauseScreenShown&&
(g=this.pointer.pos.x,l=this.pointer.pos.y,s=this.pointer.size.x,q=this.pointer.size.y,b=t.x+this.pauseBackButtonRect.x,c=t.y+this.pauseBackButtonRect.y,d=this.pauseBackButtonRect.w,e=this.pauseBackButtonRect.h,g+s>b&&g<b+d&&(l+q>c&&l<c+e)&&(ig.game.clickSound.play(),this.hidePauseScreen()))
}
}else ig.input.pressed("click")&&(this.pointer.refreshPos(),g=this.pointer.pos.x,l=this.pointer.pos.y,s=this.pointer.size.x,q=this.pointer.size.y,b=this.pauseButtonRect.x,c=this.pauseButtonRect.y,d=this.pauseButtonRect.w,
e=this.pauseButtonRect.h,g+s>b&&g<b+d&&(l+q>c&&l<c+e)&&(ig.game.clickSound.play(),this.showPauseScreen()),b=this.replayButtonRect.x,c=this.replayButtonRect.y,d=this.replayButtonRect.w,e=this.replayButtonRect.h,g+s>b&&g<b+d&&(l+q>c&&l<c+e)&&(ig.game.clickSound.play(),this.control.restartLevel()),19>ig.game.currentLevelNum&&0<=ig.game.solvedLevels.indexOf(ig.game.currentLevelNum)&&(b=this.nextButtonRect.x,c=this.nextButtonRect.y,d=this.nextButtonRect.w,e=this.nextButtonRect.h,g+s>b&&g<b+d&&(l+q>c&&
l<c+e)&&(ig.game.clickSound.play(),this.control.goToNextLevel())));
if(0<this.tweens.length){
b=[];
for(c=0;
c<this.tweens.length;
c++)this.tweens[c].update(),this.tweens[c].complete||b.push(this.tweens[c]);
this.tweens=b
}
},draw:function(){
this.magicBarBgImage.draw(463,12);
if(0<this.magicValue){
var b=Math.floor(49*this.magicValue);
49<b&&(b=49);
this.magicBarImage.draw(497,23,0,0,b,13)
}this.counterImage.draw(558,9);
ig.system.context.fillStyle="#4b423e";
ig.system.context.font="20px stonism, Helvetica, Verdana";

var b=ig.system.context.measureText(this.counterText).width,c=ig.system.context.measureText("m").width;
ig.system.context.fillText(this.counterText,595-b/2,17+c);
this.pauseButtonImage.draw(this.pauseButtonRect.x,this.pauseButtonRect.y);
this.replayButtonImage.draw(this.replayButtonRect.x,this.replayButtonRect.y);
19>ig.game.currentLevelNum&&0<=ig.game.solvedLevels.indexOf(ig.game.currentLevelNum)&&this.nextButtonImage.draw(this.nextButtonRect.x,this.nextButtonRect.y);
this.drawLoseScreen&&(this.loseImage.draw(this.loseScreenRect.x,
this.loseScreenRect.y+this.screenOffsetY),19>ig.game.currentLevelNum&&0<=ig.game.solvedLevels.indexOf(ig.game.currentLevelNum)||this.greynextImage.draw(this.loseScreenRect.x,this.loseScreenRect.y+this.screenOffsetY));
this.drawWinScreen&&(this.winImage.draw(this.winScreenRect.x,this.winScreenRect.y+this.screenOffsetY),19>ig.game.currentLevelNum&&0<=ig.game.solvedLevels.indexOf(ig.game.currentLevelNum)||this.greynextImage.draw(this.loseScreenRect.x,this.loseScreenRect.y+this.screenOffsetY));
this.drawPauseScreen&&
(this.pauseImage.draw(this.pauseScreenRect.x,this.pauseScreenRect.y+this.screenOffsetY),19>ig.game.currentLevelNum&&0<=ig.game.solvedLevels.indexOf(ig.game.currentLevelNum)||this.greynextImage.draw(this.loseScreenRect.x,this.loseScreenRect.y+this.screenOffsetY))
},showLoseScreen:function(){
this.drawLoseScreen||(this.drawLoseScreen=!0,this.screenOffsetY=ig.system.height,this.tween({
screenOffsetY:0
},1,{
easing:ig.Tween.Easing.Quadratic.EaseOut,delay:2,entity:this,onComplete:function(){
this.entity.loseScreenShown=
!0;
this.entity.loseMoreGamesButton.spawnDiv();
this.entity.loseMoreGamesButton.show()
}
}).start())
},showWinScreen:function(){
this.drawWinScreen||(this.drawWinScreen=!0,this.screenOffsetY=ig.system.height,this.tween({
screenOffsetY:0
},1,{
easing:ig.Tween.Easing.Quadratic.EaseOut,delay:2,entity:this,onComplete:function(){
this.entity.winScreenShown=!0;
this.entity.winMoreGamesButton.spawnDiv();
this.entity.winMoreGamesButton.show()
}
}).start())
},showPauseScreen:function(){
this.drawPauseScreen||(this.drawPauseScreen=
!0,this.screenOffsetY=ig.system.height,this.tween({
screenOffsetY:0
},1,{
easing:ig.Tween.Easing.Quadratic.EaseOut,entity:this,onComplete:function(){
this.entity.pauseScreenShown=!0
}
}).start(),this.control.pauseGame())
},hidePauseScreen:function(){
this.drawPauseScreen&&(this.drawPauseScreen=!0,this.screenOffsetY=0,this.tween({
screenOffsetY:ig.system.height
},1,{
easing:ig.Tween.Easing.Quadratic.EaseOut,entity:this,onComplete:function(){
this.entity.pauseScreenShown=!1;
this.entity.drawPauseScreen=!1;
this.entity.control.unpauseGame()
}
}).start())
}
})
});

ig.baked=!0;

ig.module("game.entities.effect-eruption").requires("impact.entity").defines(function(){
EntityEffectEruption=ig.Entity.extend({
zIndex:500,gravityFactor:0,wmIgnore:!0,size:{
x:0,y:0
},eruptionSheet:new ig.AnimationSheet("media/graphics/game/fx/eruption.png",344,281),lavaSheet:new ig.AnimationSheet("media/graphics/game/fx/lava.png",54,182),eruptionStartAnim:null,eruptionLoopAnim:null,lavaAnim:null,init:function(b,c,d){
this.parent(b,c,d);
this.eruptionStartAnim=new ig.Animation(this.eruptionSheet,0.05,
[0,1,2,3,4,5,6,7,8,9]);
this.eruptionLoopAnim=new ig.Animation(this.eruptionSheet,0.05,[8,9]);
this.lavaAnim=new ig.Animation(this.lavaSheet,0.05,[0,1,2,3,4,5],!0)
},ready:function(){

},update:function(){
this.parent();
1>this.eruptionStartAnim.loopCount?this.eruptionStartAnim.update():this.eruptionLoopAnim.update();
this.lavaAnim.update()
},draw:function(){
this.parent();
1>this.eruptionStartAnim.loopCount?this.eruptionStartAnim.draw(162,0):this.eruptionLoopAnim.draw(162,0);
this.lavaAnim.draw(270,182)
}
})
});

ig.baked=!0;

ig.module("game.entities.effect-cloud").requires("impact.entity").defines(function(){
EntityEffectCloud=ig.Entity.extend({
zIndex:1500,gravityFactor:0,wmIgnore:!0,size:{
x:0,y:0
},cloudFrames:[new ig.Image("media/graphics/game/fx/cloud/1.png"),new ig.Image("media/graphics/game/fx/cloud/2.png"),new ig.Image("media/graphics/game/fx/cloud/3.png"),new ig.Image("media/graphics/game/fx/cloud/4.png"),new ig.Image("media/graphics/game/fx/cloud/5.png")],curFrame:0,frameDelay:0.1,animTimer:new ig.Timer,init:function(b,
c,d){
this.parent(b,c,d);
this.animTimer.set(0)
},ready:function(){

},update:function(){
this.parent();
var b=this.animTimer.delta()-this.frameDelay;
0<=b&&(this.animTimer.set(-b),this.curFrame+=1,this.curFrame>=this.cloudFrames.length&&(this.curFrame=this.cloudFrames.length-1))
},draw:function(){
this.parent();
this.cloudFrames[this.curFrame].draw(0,0)
}
})
});
ig.baked=!0;

ig.module("game.entities.effect-rays").requires("impact.entity").defines(function(){
EntityEffectRays=ig.Entity.extend({
zIndex:500,gravityFactor:0,wmIgnore:!0,size:{
x:0,y:0
},rayImage:new ig.Image("media/graphics/game/bg/success.jpg"),init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){

},update:function(){
this.parent()
},draw:function(){
this.parent();
this.rayImage.draw(0,0)
}
})
});
ig.baked=!0;

ig.module("game.entities.game-tribal").requires("impact.entity").defines(function(){
EntityGameTribal=ig.Entity.extend({
zIndex:1250,gravityFactor:0,wmIgnore:!0,control:null,size:{
x:0,y:0
},offset:{
x:47,y:74
},happyWalkSheet:new ig.AnimationSheet("media/graphics/game/tribal/happywalk.png",95,148),happyJumpSheet:new ig.AnimationSheet("media/graphics/game/tribal/happyjump.png",95,148),sadIdleSheet:new ig.AnimationSheet("media/graphics/game/tribal/sadidle.png",95,148),sadJumpSheet:new ig.AnimationSheet("media/graphics/game/tribal/sadjump.png",
95,148),isHappy:!0,isJumping:!1,walkMode:!1,destinationX:0,loiterMode:!1,loiterWaitTime:0,loiterWaitTimer:null,init:function(b,c,d){
this.parent(b,c,d);
this.anims.happywalk=new ig.Animation(this.happyWalkSheet,0.05,[0,1,2,3]);
this.anims.happyjump=new ig.Animation(this.happyJumpSheet,0.05,[0,1,2,3,4,5]);
this.anims.sadidle=new ig.Animation(this.sadIdleSheet,0.05,[0]);
this.anims.sadjump=new ig.Animation(this.sadJumpSheet,0.05,[0,1,2,3,4,5]);
this.currentAnim=this.anims.happywalk
},draw:function(){
this.parent()
},
update:function(){
this.control.gameStopped||(this.parent(),this.isJumping||0==this.vel.x&&0==this.vel.y&&this.currentAnim.rewind(),this.loiterMode&&this.loiterWaitTimer&&this.loiterWaitTimer.delta()>=this.loiterWaitTime&&this.loiterMove(),this.walkMode&&(0<this.vel.x?this.pos.x>this.destinationX&&(this.pos.x=this.destinationX,this.walkMode=!1,this.vel.x=0,this.loiterPause()):0>this.vel.x&&this.pos.x<this.destinationX&&(this.pos.x=this.destinationX,this.walkMode=!1,this.vel.x=0,this.loiterPause())))
},
walkTo:function(b){
var c=b-this.pos.x;
this.vel.x=0;
this.walkMode=!1;
0!=c&&(0>c?this.vel.x=-80:0<c&&(this.vel.x=80),this.walkMode=!0,this.destinationX=b)
},loiterPause:function(){
this.loiterMode&&(this.loiterWaitTime=1+3*Math.random(),this.loiterWaitTimer=new ig.Timer,this.loiterWaitTimer.set(0))
},loiterMove:function(){
if(this.loiterMode){
var b=Math.floor(2*Math.random());
b?0>=this.pos.x-200&&(b=!1):this.pos.x+200>=ig.system.width&&(b=!0);
var c=50+150*Math.random();
b&&(c*=-1);
this.walkTo(this.pos.x+
c);
this.loiterWaitTimer=null
}
},startJumping:function(){
this.isJumping=!0;
this.currentAnim=this.isHappy?this.anims.happyjump:this.anims.sadjump
},stopWalking:function(){
this.loiterMode=this.walkMode=!1;
this.vel.x=0
},beSad:function(){
this.isHappy=!1;
this.currentAnim=this.anims.sadidle;
this.isJumping&&(this.currentAnim=this.anims.sadjump)
}
})
});
ig.baked=!0;

ig.module("game.entities.game-control").requires("impact.entity","game.entities.game-ui","game.entities.effect-eruption","game.entities.effect-cloud","game.entities.effect-rays","game.entities.game-tribal").defines(function(){
EntityGameControl=ig.Entity.extend({
zIndex:0,gravityFactor:0,pieceCount:0,moveCount:0,magicValue:1,magicRecovery:2,bgImage:new ig.Image("media/graphics/game/bg/background.jpg"),totem:null,tribals:[],ui:null,gameEnded:!1,gameStopped:!1,levelChangePending:!0,tribalEntranceTime:0,
tribalEntranceTimer:new ig.Timer,levelFailureTimer:null,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.ui=ig.game.spawnEntity(EntityGameUi,0,0,{
control:this
}),ig.game.sortEntitiesDeferred())
},ready:function(){
this.totem=ig.game.getEntitiesByType(EntityBoxDynamicTotem)[0];
this.addB2ContactListener();
this.tribalEntranceTime=2+4*Math.random();
this.tribalEntranceTimer.set(0)
},draw:function(){
this.parent();
this.bgImage.draw(-ig.game._rscreen.x+0,-ig.game._rscreen.y+0)
},update:function(){
this.parent();

if(!this.gameStopped){
0<ig.game.nWorldSteps&&(this.removeOutOfBoundEntities(),this.checkVictoryCondition());
1>this.magicValue&&(this.magicValue+=this.magicRecovery*ig.system.tick,1<this.magicValue&&(this.magicValue=1));
if(this.tribalEntranceTimer&&this.tribalEntranceTimer.delta()>=this.tribalEntranceTime)if(0==this.tribals.length){
var b=ig.game.spawnEntity(EntityGameTribal,-50,393,{
control:this
});
b.loiterMode=!0;
b.walkTo(70+140*Math.random());
this.tribals.push(b);
this.tribalEntranceTime=2+4*Math.random();

this.tribalEntranceTime+=this.tribalEntranceTimer.delta();
ig.game.sortEntitiesDeferred()
}else 1==this.tribals.length&&(b=ig.game.spawnEntity(EntityGameTribal,690,393,{
control:this
}),b.loiterMode=!0,b.walkTo(570-140*Math.random()),this.tribals.push(b),this.tribalEntranceTimer=null,ig.game.sortEntitiesDeferred());
this.levelFailureTimer&&5<this.levelFailureTimer.delta()&&this.beginLevelEndFailure();
ig.input.released("click")&&(this.levelChangePending=!1)
}
},removeOutOfBoundEntities:function(){
for(var b=
0;
b<ig.game.entities.length;
b++){
var c=ig.game.entities[b];
if(!c.isPointer&&!c.walkMode&&(0>c.pos.x+c.size.x||c.pos.x>ig.system.width))c.isTotem&&c.breakTotem(),c.kill()
}
},checkVictoryCondition:function(){
this.moveCount=this.pieceCount=0;
for(var b=ig.world.GetBodyList();
b;
b=b.m_next){
var c=b.GetUserData();
c&&!c.isPointer&&(!c.isGround&&!c.isTotem&&!c.isStone)&&(this.pieceCount+=1,!c.isMagic&&!c.isGlass&&(this.moveCount+=1))
}0==this.pieceCount?(this.levelFailureTimer=null,this.totem&&this.totem.detectStoneContact()&&
this.beginLevelEndSuccess()):0==this.moveCount&&!this.levelFailureTimer&&(this.levelFailureTimer=new ig.Timer,this.levelFailureTimer.set(0))
},addB2ContactListener:function(){
var b=new Box2D.Dynamics.b2ContactListener;
b.entities=ig.game.entities;
b.BeginContact=function(b){
for(var d=0;
d<this.entities.length;
d++){
var e=this.entities[d];
e&&"function"==typeof e.BeginContact&&e.BeginContact(e,b)
}
};
b.EndContact=function(b){
for(var d=0;
d<this.entities.length;
d++){
var e=this.entities[d];
e&&"function"==typeof e.EndContact&&
e.EndContact(e,b)
}
};
b.PostSolve=function(b,d){
for(var e=0;
e<this.entities.length;
e++){
var g=this.entities[e];
g&&"function"==typeof g.PostSolve&&g.PostSolve(g,b,d)
}
};
b.PreSolve=function(b,d){
for(var e=0;
e<this.entities.length;
e++){
var g=this.entities[e];
g&&"function"==typeof g.PreSolve&&g.PreSolve(g,b,d)
}
};
ig.world.SetContactListener(b)
},beginLevelEndFailure:function(){
if(!this.gameEnded){
ig.game.volcanoSound.play();
ig.game.spawnEntity(EntityEffectEruption,0,0);
ig.game.spawnEntity(EntityEffectCloud,
0,0);
ig.game.sortEntitiesDeferred();
for(var b=0;
b<this.tribals.length;
b++)this.tribals[b].beSad(),this.tribals[b].stopWalking();
this.tribalEntranceTimer=null;
this.ui.showLoseScreen();
this.gameEnded=!0
}
},beginLevelEndSuccess:function(){
if(!this.gameEnded){
ig.game.drumSound.play();
ig.game.spawnEntity(EntityEffectRays,0,0);
for(var b=0;
b<this.tribals.length;
b++)this.tribals[b].startJumping();
this.tribalEntranceTimer=null;
ig.game.sortEntities();
this.ui.showWinScreen();
this.gameEnded=!0;
for(var c=!1,b=
0;
b<ig.game.solvedLevels.length;
b++)if(ig.game.solvedLevels[b]==ig.game.currentLevelNum){
c=!0;
break
}c||(ig.game.solvedLevels.push(ig.game.currentLevelNum),ig.game.savePlayerStats())
}
},goToNextLevel:function(){
this.levelChangePending||(20>=ig.game.currentLevelNum?(ig.game.director.nextLevel()&&(ig.game.currentLevelNum+=1,8<=ig.game.currentLevelNum&&(ig.game.currentSetNum=1),ig.game.box2dPaused=!1),this.levelChangePending=!0,ig.game.drumSound.stop(),ig.game.volcanoSound.stop()):this.goToMainMenu())
},
goToMainMenu:function(){
if(!this.levelChangePending){
for(var b=0;
b<ig.game.entities.length;
b++)ig.game.entities[b].kill();
ig.game.box2dPaused=!1;
ig.game.director.loadLevel(1);
this.levelChangePending=!0;
ig.game.drumSound.stop();
ig.game.volcanoSound.stop()
}
},restartLevel:function(){
this.levelChangePending||(ig.game.box2dPaused=!1,ig.game.director.reloadLevel(),this.levelChangePending=!0,ig.game.drumSound.stop(),ig.game.volcanoSound.stop())
},pauseGame:function(){
this.gameStopped=!0;
ig.game.box2dPaused=
!0;
console.log("game paused")
},unpauseGame:function(){
this.gameStopped=!1;
ig.game.box2dPaused=!1;
console.log("game unpaused")
}
})
});
ig.baked=!0;

ig.module("game.entities.box-dynamic-stone3").requires("impact.entity","plugins.box2d.entity").defines(function(){
EntityBoxDynamicStone3=ig.Box2DEntity.extend({
zIndex:1E3,size:{
x:288,y:48
},offset:{
x:0,y:0
},box2dType:0,dynamicType:0,density:1.5,friction:0.5,restitution:0,animSheet:new ig.AnimationSheet("media/graphics/game/blocks/stone/stone_3.png",296,49),isStone:!0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim&&(this.currentAnim.update(),this.currentAnim.angle=
this.angle)
}
})
});
ig.baked=!0;

ig.module("game.entities.box-dynamic-totem").requires("impact.entity","plugins.box2d.entity").defines(function(){
EntityBoxDynamicTotem=ig.Box2DEntity.extend({
zIndex:1E3,size:{
x:46,y:66
},offset:{
x:0,y:0
},box2dType:0,dynamicType:0,density:2,friction:null,restitution:null,animSheet:new ig.AnimationSheet("media/graphics/game/blocks/totem/totem.png",46,66),breakable:!0,isBroken:!1,isTotem:!0,control:null,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.addAnim("dead",1,[1]);
this.currentAnim&&
(this.currentAnim.update(),this.currentAnim.angle=this.angle)
},ready:function(){
this.control=ig.game.getEntitiesByType(EntityGameControl)[0]
},clicked:function(){

},detectStoneContact:function(){
if(this.body.IsAwake()||this.isBroken)return!1;
for(var b=this.body.GetContactList();
b;
b=b.next){
var c=b.contact;
c.IsTouching();
var d=c.GetFixtureA(),c=c.GetFixtureB(),e=d.IsSensor(),g=c.IsSensor();
if(!e&&!g&&(d=d.GetBody().GetUserData(),c=c.GetBody().GetUserData(),d&&c&&(e=d,d==this&&(e=c),e.isStone)))return!0
}return!1
},
breakTotem:function(){
this.breakable&&(this.breakable=!1,this.isBroken=!0,this.currentAnim=this.anims.dead,this.control.beginLevelEndFailure())
},BeginContact:function(b,c){
if(b.breakable){
var d=c.GetFixtureA(),e=c.GetFixtureB(),g=d.IsSensor(),l=e.IsSensor();
!g&&!l&&(d=d.GetBody().GetUserData(),e=e.GetBody().GetUserData(),d&&e&&!(d!=b&&e!=b)&&(g=d,d==b&&(g=e),g.isGround&&b.breakTotem()))
}
}
})
});
ig.baked=!0;

ig.module("game.entities.box-static-ground").requires("impact.entity","plugins.box2d.entity").defines(function(){
EntityBoxStaticGround=ig.Box2DEntity.extend({
zIndex:1E3,size:{
x:1280,y:20
},offset:{
x:0,y:0
},box2dType:0,dynamicType:2,density:2,friction:0.2,restitution:0,isGround:!0,init:function(b,c,d){
this.parent(b,c,d)
}
})
});
ig.baked=!0;

ig.module("game.entities.effect-pop").requires("impact.entity").defines(function(){
EntityEffectPop=ig.Entity.extend({
zIndex:3E3,gravityFactor:0,wmIgnore:!0,size:{
x:0,y:0
},offset:{
x:27,y:39
},animSheet:new ig.AnimationSheet("media/graphics/game/fx/popfx.png",54,79),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.05,[0,1,2,3,4,5,6,7,8]);
this.currentAnim.angle=2*Math.random()*Math.PI
},ready:function(){

},update:function(){
this.parent();
1<=this.currentAnim.loopCount&&this.kill()
}
});
EntityEffectPop2=
EntityEffectPop.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/fx/popfx2.png",54,79)
});
EntityEffectPop3=EntityEffectPop.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/fx/popfx3.png",54,79)
});
EntityEffectPop4=EntityEffectPop.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/fx/popfx4.png",54,79)
})
});
ig.baked=!0;

ig.module("game.entities.box-clickable").requires("impact.entity","plugins.box2d.entity","game.entities.effect-pop").defines(function(){
EntityBoxClickable=ig.Box2DEntity.extend({
canClick:!1,init:function(b,c,d){
this.parent(b,c,d);
this.initTimer=new ig.Timer(0.5);
this.type=ig.Entity.TYPE.B
},ready:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
this.control=ig.game.getEntitiesByType(EntityGameControl)[0]
},update:function(){
this.control.gameStopped||(this.parent(),this.initTimer&&
0<this.initTimer.delta()&&(this.initTimer=null,this.canClick=!0),this.currentAnim&&this.currentAnim==this.anims.die&&0<this.currentAnim.loopCount&&this.kill(),this.pos.y>ig.system.height&&this.kill())
},clicked:function(){
!this.control.gameEnded&&!this.control.gameStopped&&(this.canClick&&1<=this.control.magicValue)&&(this.canClick=!1,this.kill(),this.control.magicValue=0,ig.game.clickSound.play(),ig.game.spawnEntity(EntityEffectPop,this.pointer.pos.x+this.pointer.size.x/2,this.pointer.pos.y+this.pointer.size.y/
2))
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.box-dynamic-wood3").requires("impact.entity","plugins.box2d.entity","game.entities.box-clickable").defines(function(){
EntityBoxDynamicWood3=EntityBoxClickable.extend({
zIndex:1E3,size:{
x:288,y:48
},offset:{
x:0,y:0
},box2dType:0,dynamicType:0,density:1,friction:null,restitution:null,animSheet:new ig.AnimationSheet("media/graphics/game/blocks/wood/wood_3.png",298,49),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim&&(this.currentAnim.update(),
this.currentAnim.angle=this.angle)
}
})
});
ig.baked=!0;

ig.module("game.entities.box-dynamic-wood2").requires("impact.entity","plugins.box2d.entity","game.entities.box-clickable").defines(function(){
EntityBoxDynamicWood2=EntityBoxClickable.extend({
zIndex:1E3,size:{
x:96,y:48
},offset:{
x:1,y:1
},box2dType:0,dynamicType:0,density:1,friction:null,restitution:null,animSheet:new ig.AnimationSheet("media/graphics/game/blocks/wood/wood_2.png",100,52),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim&&(this.currentAnim.update(),
this.currentAnim.angle=this.angle)
}
})
});
ig.baked=!0;

ig.module("game.levels.01-01").requires("impact.image","game.entities.game-control","game.entities.box-dynamic-stone3","game.entities.box-dynamic-totem","game.entities.box-static-ground","game.entities.box-dynamic-wood3","game.entities.box-dynamic-wood2","game.entities.pointer-selector").defines(function(){
Level0101={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityBoxDynamicStone3",x:189,y:413
},{
type:"EntityBoxDynamicTotem",x:300,y:192
},{
type:"EntityBoxStaticGround",x:-320,y:460
},{
type:"EntityBoxDynamicWood3",
x:189,y:365
},{
type:"EntityBoxDynamicWood2",x:225,y:313
},{
type:"EntityBoxDynamicWood2",x:325,y:313
},{
type:"EntityBoxDynamicWood2",x:277,y:261
},{
type:"EntityPointerSelector",x:-20,y:-20
}],layer:[{
name:"collision",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:16,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
}
});
ig.baked=!0;

ig.module("game.levels.01-02").requires("impact.image","game.entities.game-control","game.entities.box-dynamic-stone3","game.entities.box-dynamic-totem","game.entities.box-static-ground","game.entities.box-dynamic-wood2","game.entities.pointer-selector").defines(function(){
Level0102={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityBoxDynamicStone3",x:193,y:313
},{
type:"EntityBoxDynamicTotem",x:320,y:248
},{
type:"EntityBoxStaticGround",x:-320,y:460
},{
type:"EntityBoxDynamicWood2",x:161,y:409,
settings:{
rotate:0
}
},{
type:"EntityBoxDynamicWood2",x:421,y:409,settings:{
rotate:0
}
},{
type:"EntityBoxDynamicWood2",x:161,y:361,settings:{
rotate:0
}
},{
type:"EntityBoxDynamicWood2",x:421,y:361,settings:{
rotate:0
}
},{
type:"EntityPointerSelector",x:-20,y:-20
}],layer:[{
name:"collision",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:16,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
}
});
ig.baked=!0;

ig.module("game.entities.box-dynamic-wood1").requires("impact.entity","plugins.box2d.entity","game.entities.box-clickable").defines(function(){
EntityBoxDynamicWood1=EntityBoxClickable.extend({
zIndex:1E3,size:{
x:48,y:48
},offset:{
x:1,y:1
},box2dType:0,dynamicType:0,density:1,friction:null,restitution:null,animSheet:new ig.AnimationSheet("media/graphics/game/blocks/wood/wood_1.png",50,51),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim&&(this.currentAnim.update(),this.currentAnim.angle=
this.angle)
}
})
});
ig.baked=!0;

ig.module("game.entities.box-dynamic-stone2").requires("impact.entity","plugins.box2d.entity","game.entities.box-clickable").defines(function(){
EntityBoxDynamicStone2=ig.Box2DEntity.extend({
zIndex:1E3,size:{
x:96,y:48
},offset:{
x:1,y:1
},box2dType:0,dynamicType:0,density:1.5,friction:0.5,restitution:null,animSheet:new ig.AnimationSheet("media/graphics/game/blocks/stone/stone_2.png",100,50),isStone:!0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim&&(this.currentAnim.update(),
this.currentAnim.angle=this.angle)
}
})
});
ig.baked=!0;

ig.module("game.levels.01-03").requires("impact.image","game.entities.game-control","game.entities.box-dynamic-wood1","game.entities.box-dynamic-totem","game.entities.box-static-ground","game.entities.box-dynamic-stone2","game.entities.box-dynamic-stone3","game.entities.box-dynamic-wood2","game.entities.box-dynamic-wood3","game.entities.pointer-selector").defines(function(){
Level0103={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityBoxDynamicWood1",x:193,y:409
},{
type:"EntityBoxDynamicTotem",
x:280,y:200
},{
type:"EntityBoxStaticGround",x:-320,y:460
},{
type:"EntityBoxDynamicStone2",x:341,y:341,settings:{
rotate:90
}
},{
type:"EntityBoxDynamicStone3",x:345,y:413
},{
type:"EntityBoxDynamicStone2",x:93,y:409
},{
type:"EntityBoxDynamicWood2",x:141,y:337,settings:{
rotate:90
}
},{
type:"EntityBoxDynamicStone2",x:17,y:385,settings:{
rotate:90
}
},{
type:"EntityBoxDynamicWood3",x:165,y:269
},{
type:"EntityPointerSelector",x:-20,y:-20
}],layer:[{
name:"collision",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"",
repeat:!1,preRender:!1,distance:1,tilesize:16,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0]]
}]
}
});
ig.baked=!0;

ig.module("game.entities.box-dynamic-stone1").requires("impact.entity","plugins.box2d.entity","game.entities.box-clickable").defines(function(){
EntityBoxDynamicStone1=ig.Box2DEntity.extend({
zIndex:1E3,size:{
x:48,y:48
},offset:{
x:1,y:1
},box2dType:0,dynamicType:0,density:1.5,friction:0.5,restitution:null,animSheet:new ig.AnimationSheet("media/graphics/game/blocks/stone/stone_1.png",52,51),isStone:!0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim&&(this.currentAnim.update(),
this.currentAnim.angle=this.angle)
}
})
});
ig.baked=!0;

ig.module("game.entities.box-dynamic-greenwood3").requires("impact.entity","plugins.box2d.entity","game.entities.box-clickable").defines(function(){
EntityBoxDynamicGreenwood3=EntityBoxClickable.extend({
zIndex:1E3,size:{
x:288,y:48
},offset:{
x:0,y:3
},box2dType:0,dynamicType:0,density:1,friction:null,restitution:0.75,animSheet:new ig.AnimationSheet("media/graphics/game/blocks/greenwood/greenwood_3.png",299,54),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim&&(this.currentAnim.update(),
this.currentAnim.angle=this.angle)
}
})
});
ig.baked=!0;

ig.module("game.levels.01-04").requires("impact.image","game.entities.game-control","game.entities.box-dynamic-wood1","game.entities.box-dynamic-totem","game.entities.box-dynamic-stone2","game.entities.box-dynamic-wood2","game.entities.box-dynamic-stone1","game.entities.box-static-ground","game.entities.box-dynamic-wood3","game.entities.box-dynamic-stone3","game.entities.box-dynamic-greenwood3","game.entities.pointer-selector").defines(function(){
Level0104={
entities:[{
type:"EntityGameControl",x:0,
y:0
},{
type:"EntityBoxDynamicWood1",x:181,y:413
},{
type:"EntityBoxDynamicTotem",x:528,y:148
},{
type:"EntityBoxDynamicStone2",x:557,y:289,settings:{
rotate:90
}
},{
type:"EntityBoxDynamicWood2",x:401,y:289,settings:{
rotate:90
}
},{
type:"EntityBoxDynamicStone1",x:425,y:365
},{
type:"EntityBoxStaticGround",x:-320,y:460
},{
type:"EntityBoxDynamicWood3",x:426,y:217
},{
type:"EntityBoxDynamicStone3",x:-111,y:413
},{
type:"EntityBoxDynamicStone2",x:557,y:389,settings:{
rotate:90
}
},{
type:"EntityBoxDynamicStone2",x:-19,y:341,
settings:{
rotate:90
}
},{
type:"EntityBoxDynamicGreenwood3",x:233,y:413
},{
type:"EntityPointerSelector",x:-20,y:-20
}],layer:[{
name:"collision",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:16,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
}
});
ig.baked=!0;

ig.module("game.entities.box-dynamic-glass").requires("impact.entity","plugins.box2d.entity","game.entities.box-clickable").defines(function(){
EntityBoxDynamicGlass=ig.Box2DEntity.extend({
zIndex:1E3,size:{
x:54,y:54
},offset:{
x:1,y:1
},box2dType:1,dynamicType:0,density:1,friction:null,restitution:null,isGlass:!0,breakable:!0,deferredBreak:!1,deferredExplode:!1,isCracked:!1,init:function(b,c,d){
this.parent(b,c,d);
this.isCracked&&(this.currentAnim=this.anims.cracked)
},ready:function(){
this.isCracked&&
(this.currentAnim=this.anims.cracked)
},update:function(){
this.parent();
if(this.breakable){
if(this.deferredBreak)if(this.deferredBreak=!1,this.isCracked=!0,this.currentAnim==this.anims.idle)this.currentAnim=this.anims.cracked,this.currentAnim.angle=this.angle,ig.game.icecrackSound.play();
else{
this.kill();
ig.game.icebreakSound.play();
var b=this.pos.x+this.size.x/2,c=this.pos.y+this.size.y/2;
ig.game.spawnEntity(EntityEffectPop2,b,c)
}this.deferredExplode&&(this.kill(),ig.game.icebreakSound.play(),b=this.pos.x+
this.size.x/2,c=this.pos.y+this.size.y/2,ig.game.spawnEntity(EntityEffectPop2,b,c))
}
},BeginContact:function(b,c){
if(b.breakable){
var d=c.GetFixtureA(),e=c.GetFixtureB(),g=d.IsSensor(),l=e.IsSensor();
if(!g&&!l){
var l=d.GetBody().GetUserData(),s=e.GetBody().GetUserData();
!(l!=b&&s!=b)&&l&&s&&(g=l,l==b&&(g=s,d=e),(e=d.GetUserData())&&e.isBombParticle?b.deferredExplode=!0:12<b.body.GetLinearVelocity().Length()+g.body.GetLinearVelocity().Length()&&(b.deferredBreak=!0))
}
}
}
})
});
ig.baked=!0;

ig.module("game.entities.box-dynamic-glass2").requires("impact.entity","plugins.box2d.entity","game.entities.box-dynamic-glass").defines(function(){
EntityBoxDynamicGlass2=EntityBoxDynamicGlass.extend({
zIndex:1E3,size:{
x:96,y:48
},offset:{
x:1,y:1
},box2dType:0,dynamicType:0,density:1,friction:null,restitution:null,animSheet:new ig.AnimationSheet("media/graphics/game/blocks/glass/glass_2.png",100,52),brokenSheet:new ig.AnimationSheet("media/graphics/game/blocks/brokenglass/brokenglass_2.png",100,52),
init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.anims.cracked=new ig.Animation(this.brokenSheet,1,[0]);
this.isCracked&&(this.currentAnim=this.anims.cracked);
this.currentAnim&&(this.currentAnim.update(),this.currentAnim.angle=this.angle)
}
})
});
ig.baked=!0;

ig.module("game.entities.box-dynamic-glass3").requires("impact.entity","plugins.box2d.entity","game.entities.box-dynamic-glass").defines(function(){
EntityBoxDynamicGlass3=EntityBoxDynamicGlass.extend({
zIndex:1E3,size:{
x:288,y:48
},offset:{
x:0,y:1
},box2dType:0,dynamicType:0,density:1,friction:null,restitution:null,animSheet:new ig.AnimationSheet("media/graphics/game/blocks/glass/glass_3.png",298,50),brokenSheet:new ig.AnimationSheet("media/graphics/game/blocks/brokenglass/brokenglass_3.png",298,50),
init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.anims.cracked=new ig.Animation(this.brokenSheet,1,[0]);
this.isCracked&&(this.currentAnim=this.anims.cracked);
this.currentAnim&&(this.currentAnim.update(),this.currentAnim.angle=this.angle)
}
})
});
ig.baked=!0;

ig.module("game.levels.01-05").requires("impact.image","game.entities.game-control","game.entities.box-dynamic-totem","game.entities.box-static-ground","game.entities.box-dynamic-stone2","game.entities.box-dynamic-glass2","game.entities.box-dynamic-wood2","game.entities.box-dynamic-wood3","game.entities.box-dynamic-glass3","game.entities.pointer-selector").defines(function(){
Level0105={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityBoxDynamicTotem",x:356,y:152
},{
type:"EntityBoxStaticGround",
x:-320,y:460
},{
type:"EntityBoxDynamicStone2",x:165,y:197,settings:{
rotate:90
}
},{
type:"EntityBoxDynamicGlass2",x:329,y:317,settings:{
isCracked:"true"
}
},{
type:"EntityBoxDynamicGlass2",x:165,y:341,settings:{
isCracked:"true",rotate:90
}
},{
type:"EntityBoxDynamicStone2",x:329,y:221
},{
type:"EntityBoxDynamicWood2",x:329,y:365
},{
type:"EntityBoxDynamicWood3",x:148,y:268
},{
type:"EntityBoxDynamicGlass3",x:148,y:413
},{
type:"EntityPointerSelector",x:-20,y:-20
}],layer:[{
name:"collision",width:40,height:30,linkWithCollision:!1,
visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:16,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
}
});
ig.baked=!0;

ig.module("game.entities.box-dynamic-magic").requires("impact.entity","plugins.box2d.entity").defines(function(){
EntityBoxDynamicMagic=ig.Box2DEntity.extend({
zIndex:1E3,size:{
x:54,y:54
},offset:{
x:1,y:1
},box2dType:1,dynamicType:0,density:1.5,friction:null,restitution:null,isMagic:!0,breakable:!0,deferredBreak:!1,init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent();
this.breakable&&this.deferredBreak&&(this.deferredBreak=!1,this.kill(),ig.game.poofSound.play(),ig.game.spawnEntity(EntityEffectPop3,
this.pos.x+this.size.x/2,this.pos.y+this.size.y/2))
},BeginContact:function(b,c){
if(b.breakable){
var d=c.GetFixtureA(),e=c.GetFixtureB(),g=d.IsSensor(),l=e.IsSensor();
!g&&!l&&(d=d.GetBody().GetUserData(),e=e.GetBody().GetUserData(),d&&e&&!(d!=b&&e!=b)&&(g=d,d==b&&(g=e),g.isMagic&&(b.deferredBreak=!0,g.defferedBreak=!0)))
}
}
})
});
ig.baked=!0;

ig.module("game.entities.box-dynamic-magic3").requires("impact.entity","plugins.box2d.entity","game.entities.box-dynamic-magic").defines(function(){
EntityBoxDynamicMagic3=EntityBoxDynamicMagic.extend({
zIndex:1E3,size:{
x:288,y:48
},offset:{
x:2,y:1
},box2dType:0,dynamicType:0,density:1.5,friction:0.5,restitution:null,animSheet:new ig.AnimationSheet("media/graphics/game/blocks/magic/magic_3.png",296,49),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim&&(this.currentAnim.update(),
this.currentAnim.angle=this.angle)
}
})
});
ig.baked=!0;

ig.module("game.entities.box-dynamic-magic1").requires("impact.entity","plugins.box2d.entity","game.entities.box-dynamic-magic").defines(function(){
EntityBoxDynamicMagic1=EntityBoxDynamicMagic.extend({
zIndex:1E3,size:{
x:48,y:48
},offset:{
x:1,y:1
},box2dType:0,dynamicType:0,density:1.5,friction:0.5,restitution:null,animSheet:new ig.AnimationSheet("media/graphics/game/blocks/magic/magic_1.png",52,51),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim&&(this.currentAnim.update(),
this.currentAnim.angle=this.angle)
}
})
});
ig.baked=!0;

ig.module("game.levels.01-06").requires("impact.image","game.entities.game-control","game.entities.box-dynamic-magic3","game.entities.box-static-ground","game.entities.box-dynamic-stone2","game.entities.box-dynamic-glass2","game.entities.box-dynamic-totem","game.entities.box-dynamic-wood2","game.entities.box-dynamic-wood3","game.entities.box-dynamic-magic1","game.entities.pointer-selector").defines(function(){
Level0106={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityBoxDynamicMagic3",x:154,
y:313
},{
type:"EntityBoxStaticGround",x:-320,y:460
},{
type:"EntityBoxDynamicStone2",x:153,y:145,settings:{
rotate:90
}
},{
type:"EntityBoxDynamicGlass2",x:153,y:409,settings:{
isCracked:"true"
}
},{
type:"EntityBoxDynamicTotem",x:376,y:196
},{
type:"EntityBoxDynamicWood2",x:349,y:265
},{
type:"EntityBoxDynamicWood3",x:152,y:360
},{
type:"EntityBoxDynamicMagic1",x:177,y:217
},{
type:"EntityBoxDynamicStone2",x:349,y:409
},{
type:"EntityBoxDynamicWood2",x:153,y:265
},{
type:"EntityPointerSelector",x:-20,y:-20
}],layer:[{
name:"collision",
width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:16,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
}
});
ig.baked=!0;

ig.module("game.entities.box-dynamic-bomb").requires("impact.entity","plugins.box2d.entity","game.entities.box-clickable").defines(function(){
EntityBoxDynamicBomb=EntityBoxClickable.extend({
zIndex:1E3,size:{
x:56,y:56
},offset:{
x:0,y:19
},box2dType:1,dynamicType:0,density:1,friction:null,restitution:null,blastPower:50,particleBodies:[],particleTimeToLive:1,particleTimer:null,animSheet:new ig.AnimationSheet("media/graphics/game/blocks/bomb/bomb.png",56,75),control:null,init:function(b,c,d){
this.parent(b,
c,d);
this.addAnim("idle",1,[0]);
this.currentAnim.pivot={
x:28,y:47
};
this.currentAnim&&(this.currentAnim.update(),this.currentAnim.angle=this.angle)
},ready:function(){
this.control=ig.game.getEntitiesByType(EntityGameControl)[0]
},draw:function(){
this.parent()
},update:function(){
this.parent();
if(this.particleTimer&&0<=this.particleTimer.delta()){
for(var b=0;
b<this.particleBodies.length;
b++)ig.game.queueDestroyBody(this.particleBodies[b]);
ig.game.removeEntity(this)
}
},clicked:function(){
!this.control.gameEnded&&
!this.control.gameStopped&&this.canClick&&(this.canClick=!1,this.control.magicValue=0,ig.game.queueDestroyBody(this.body),this.currentAnim=null,this.explode(),this.particleTimer=new ig.Timer,this.particleTimer.set(this.particleTimeToLive),ig.game.explodeSound.play(),ig.game.spawnEntity(EntityEffectPop4,this.pos.x+this.size.x/2,this.pos.y+this.size.y/2))
},explode:function(){
for(var b=Math.PI/180,c=0;
8>c;
c++){
var d=360*(c/8)*b,e=new Box2D.Common.Math.b2Vec2(Math.sin(d)*this.blastPower,Math.cos(d)*this.blastPower),
d=new Box2D.Dynamics.b2BodyDef;
d.type=Box2D.Dynamics.b2Body.b2_dynamicBody;
d.fixedRotation=!0;
d.bullet=!0;
d.linearDamping=1.5;
d.gravityScale=0;
d.linearVelocity=e;
d.position=new Box2D.Common.Math.b2Vec2((this.pos.x+this.size.x/2)*Box2D.SCALE,(this.pos.y+this.size.y/2)*Box2D.SCALE);
d.userData=this;
e=new Box2D.Dynamics.b2FixtureDef;
e.shape=new Box2D.Collision.Shapes.b2CircleShape;
e.shape.SetRadius(0.05);
e.density=1250;
e.friction=0;
e.restitution=0.99;
e.filter.groupIndex=-1;
e.userData={
isBombParticle:!0
};

d=ig.world.CreateBody(d);
d.CreateFixture(e);
this.particleBodies.push(d)
}
}
})
});
ig.baked=!0;

ig.module("game.levels.01-07").requires("impact.image","game.entities.game-control","game.entities.box-static-ground","game.entities.box-dynamic-totem","game.entities.box-dynamic-wood2","game.entities.box-dynamic-stone3","game.entities.box-dynamic-bomb","game.entities.box-dynamic-glass2","game.entities.pointer-selector").defines(function(){
Level0107={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityBoxStaticGround",x:-320,y:460
},{
type:"EntityBoxDynamicTotem",x:388,y:296
},{
type:"EntityBoxDynamicWood2",
x:385,y:413
},{
type:"EntityBoxDynamicStone3",x:56,y:412
},{
type:"EntityBoxDynamicBomb",x:436,y:307
},{
type:"EntityBoxDynamicGlass2",x:385,y:365
},{
type:"EntityPointerSelector",x:-20,y:-20
}],layer:[{
name:"collision",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:16,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
}
});
ig.baked=!0;

ig.module("game.entities.box-dynamic-wood4").requires("impact.entity","plugins.box2d.entity","game.entities.box-clickable").defines(function(){
EntityBoxDynamicWood4=EntityBoxClickable.extend({
zIndex:1E3,size:{
x:152,y:129
},offset:{
x:1,y:1
},box2dType:0,dynamicType:0,density:1,friction:null,restitution:null,animSheet:new ig.AnimationSheet("media/graphics/game/blocks/wood/wood_4.png",154,131),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim&&(this.currentAnim.update(),
this.currentAnim.angle=this.angle)
},createBody:function(){
var b=new Box2D.Dynamics.b2BodyDef;
b.position=new Box2D.Common.Math.b2Vec2((this.pos.x+this.size.x/2)*Box2D.SCALE,(this.pos.y+this.size.y/2)*Box2D.SCALE);
this.rotate&&(b.angle=this.rotate*Math.PI/180);
b.type=Box2D.Dynamics.b2Body.b2_dynamicBody;
this.body=ig.world.CreateBody(b);
b=new Box2D.Dynamics.b2FixtureDef;
b.shape=new Box2D.Collision.Shapes.b2PolygonShape;
var c=new Box2D.Common.Math.b2Vec2(-this.size.x/2*Box2D.SCALE,-this.size.y/2*Box2D.SCALE),
d=new Box2D.Common.Math.b2Vec2(this.size.x/2*Box2D.SCALE,this.size.y/2*Box2D.SCALE),e=new Box2D.Common.Math.b2Vec2(-this.size.x/2*Box2D.SCALE,this.size.y/2*Box2D.SCALE);
b.shape.SetAsArray([c,d,e]);
this.density&&(b.density=this.density);
this.friction&&(b.friction=this.friction);
this.restitution&&(b.restitution=this.restitution);
this.body.CreateFixture(b);
this.body.SetUserData(this)
}
})
});
ig.baked=!0;

ig.module("game.entities.box-dynamic-greenwood0").requires("impact.entity","plugins.box2d.entity","game.entities.box-clickable").defines(function(){
EntityBoxDynamicGreenwood0=EntityBoxClickable.extend({
zIndex:1E3,size:{
x:54,y:54
},offset:{
x:1,y:1
},box2dType:1,dynamicType:0,density:1,friction:null,restitution:0.75,animSheet:new ig.AnimationSheet("media/graphics/game/blocks/greenwood/greenwood_0.png",56,56),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim&&(this.currentAnim.update(),
this.currentAnim.angle=this.angle)
}
})
});
ig.baked=!0;

ig.module("game.entities.box-dynamic-greenwood2").requires("impact.entity","plugins.box2d.entity","game.entities.box-clickable").defines(function(){
EntityBoxDynamicGreenwood2=EntityBoxClickable.extend({
zIndex:1E3,size:{
x:96,y:48
},offset:{
x:1,y:1
},box2dType:0,dynamicType:0,density:1,friction:null,restitution:0.75,animSheet:new ig.AnimationSheet("media/graphics/game/blocks/greenwood/greenwood_2.png",102,52),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim&&(this.currentAnim.update(),
this.currentAnim.angle=this.angle)
}
})
});
ig.baked=!0;

ig.module("game.entities.box-dynamic-magic2").requires("impact.entity","plugins.box2d.entity","game.entities.box-dynamic-magic").defines(function(){
EntityBoxDynamicMagic2=EntityBoxDynamicMagic.extend({
zIndex:1E3,size:{
x:96,y:48
},offset:{
x:1,y:1
},box2dType:0,dynamicType:0,density:1.5,friction:0.5,restitution:null,animSheet:new ig.AnimationSheet("media/graphics/game/blocks/magic/magic_2.png",100,50),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim&&(this.currentAnim.update(),
this.currentAnim.angle=this.angle)
}
})
});
ig.baked=!0;

ig.module("game.entities.box-dynamic-magic0").requires("impact.entity","plugins.box2d.entity","game.entities.box-dynamic-magic").defines(function(){
EntityBoxDynamicMagic0=EntityBoxDynamicMagic.extend({
zIndex:1E3,size:{
x:54,y:54
},offset:{
x:1,y:1
},box2dType:1,dynamicType:0,density:1.5,friction:null,restitution:null,animSheet:new ig.AnimationSheet("media/graphics/game/blocks/magic/magic_0.png",56,56),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim&&(this.currentAnim.update(),
this.currentAnim.angle=this.angle)
}
})
});
ig.baked=!0;

ig.module("game.levels.01-08").requires("impact.image","game.entities.game-control","game.entities.box-dynamic-stone2","game.entities.box-dynamic-wood4","game.entities.box-dynamic-greenwood0","game.entities.box-dynamic-greenwood2","game.entities.box-dynamic-wood3","game.entities.box-dynamic-magic2","game.entities.box-dynamic-stone1","game.entities.box-dynamic-wood2","game.entities.box-static-ground","game.entities.box-dynamic-magic0","game.entities.box-dynamic-totem","game.entities.box-dynamic-wood1",
"game.entities.pointer-selector").defines(function(){
Level0108={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityBoxDynamicStone2",x:37,y:413
},{
type:"EntityBoxDynamicWood4",x:189,y:333
},{
type:"EntityBoxDynamicWood4",x:325,y:321,settings:{
rotate:270
}
},{
type:"EntityBoxDynamicGreenwood0",x:409,y:277
},{
type:"EntityBoxDynamicGreenwood2",x:465,y:365
},{
type:"EntityBoxDynamicWood3",x:184,y:228
},{
type:"EntityBoxDynamicMagic2",x:89,y:365
},{
type:"EntityBoxDynamicStone1",x:465,y:413
},{
type:"EntityBoxDynamicStone2",
x:517,y:413
},{
type:"EntityBoxDynamicWood2",x:337,y:341,settings:{
rotate:310
}
},{
type:"EntityBoxDynamicWood2",x:229,y:349,settings:{
rotate:40
}
},{
type:"EntityBoxStaticGround",x:-320,y:460
},{
type:"EntityBoxDynamicMagic0",x:193,y:293
},{
type:"EntityBoxDynamicTotem",x:308,y:160
},{
type:"EntityBoxDynamicStone1",x:137,y:413
},{
type:"EntityBoxDynamicWood1",x:313,y:397,settings:{
rotate:40
}
},{
type:"EntityPointerSelector",x:-20,y:-20
}],layer:[{
name:"collision",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"",
repeat:!1,preRender:!1,distance:1,tilesize:16,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0]]
}]
}
});
ig.baked=!0;

ig.module("game.levels.02-01").requires("impact.image","game.entities.game-control","game.entities.box-dynamic-magic2","game.entities.box-dynamic-magic3","game.entities.box-dynamic-greenwood2","game.entities.box-dynamic-wood2","game.entities.box-dynamic-stone2","game.entities.box-static-ground","game.entities.box-dynamic-glass2","game.entities.box-dynamic-stone1","game.entities.box-dynamic-totem","game.entities.pointer-selector").defines(function(){
Level0201={
entities:[{
type:"EntityGameControl",x:0,
y:0
},{
type:"EntityBoxDynamicMagic2",x:45,y:185,settings:{
rotate:90
}
},{
type:"EntityBoxDynamicMagic3",x:350,y:413
},{
type:"EntityBoxDynamicGreenwood2",x:193,y:361
},{
type:"EntityBoxDynamicWood2",x:501,y:361
},{
type:"EntityBoxDynamicGreenwood2",x:45,y:261
},{
type:"EntityBoxDynamicMagic2",x:505,y:185,settings:{
rotate:90
}
},{
type:"EntityBoxDynamicGreenwood2",x:501,y:261
},{
type:"EntityBoxDynamicMagic3",x:2,y:413
},{
type:"EntityBoxDynamicWood2",x:221,y:309
},{
type:"EntityBoxDynamicWood2",x:273,y:385,settings:{
rotate:270
}
},
{
type:"EntityBoxDynamicStone2",x:425,y:337,settings:{
rotate:90
}
},{
type:"EntityBoxDynamicGreenwood2",x:349,y:361
},{
type:"EntityBoxDynamicGreenwood2",x:145,y:261
},{
type:"EntityBoxDynamicGreenwood2",x:401,y:261
},{
type:"EntityBoxStaticGround",x:-320,y:460
},{
type:"EntityBoxDynamicWood2",x:325,y:309
},{
type:"EntityBoxDynamicWood2",x:501,y:313
},{
type:"EntityBoxDynamicWood2",x:273,y:209
},{
type:"EntityBoxDynamicGlass2",x:125,y:209
},{
type:"EntityBoxDynamicStone2",x:121,y:337,settings:{
rotate:90
}
},{
type:"EntityBoxDynamicGlass2",
x:421,y:213
},{
type:"EntityBoxDynamicWood2",x:45,y:313
},{
type:"EntityBoxDynamicStone1",x:297,y:261
},{
type:"EntityBoxDynamicTotem",x:300,y:140
},{
type:"EntityBoxDynamicWood2",x:45,y:361
},{
type:"EntityPointerSelector",x:-20,y:-20
}],layer:[{
name:"collision",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:16,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
}
});
ig.baked=!0;

ig.module("game.entities.box-dynamic-greenwood1").requires("impact.entity","plugins.box2d.entity","game.entities.box-clickable").defines(function(){
EntityBoxDynamicGreenwood1=EntityBoxClickable.extend({
zIndex:1E3,size:{
x:48,y:48
},offset:{
x:1,y:1
},box2dType:0,dynamicType:0,density:1,friction:null,restitution:0.75,animSheet:new ig.AnimationSheet("media/graphics/game/blocks/greenwood/greenwood_1.png",50,51),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim&&(this.currentAnim.update(),
this.currentAnim.angle=this.angle)
}
})
});
ig.baked=!0;

ig.module("game.levels.02-02").requires("impact.image","game.entities.game-control","game.entities.box-dynamic-magic3","game.entities.box-dynamic-totem","game.entities.box-dynamic-wood2","game.entities.box-dynamic-glass3","game.entities.box-dynamic-greenwood1","game.entities.box-dynamic-wood1","game.entities.box-dynamic-greenwood2","game.entities.box-dynamic-wood3","game.entities.box-dynamic-stone1","game.entities.box-dynamic-magic1","game.entities.box-static-ground","game.entities.box-dynamic-stone2",
"game.entities.pointer-selector").defines(function(){
Level0202={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityBoxDynamicMagic3",x:198,y:317
},{
type:"EntityBoxDynamicTotem",x:380,y:112
},{
type:"EntityBoxDynamicWood2",x:365,y:413
},{
type:"EntityBoxDynamicGlass3",x:68,y:413,settings:{
isCracked:"true"
}
},{
type:"EntityBoxDynamicGreenwood1",x:137,y:365
},{
type:"EntityBoxDynamicGlass3",x:256,y:269,settings:{
isCracked:"true"
}
},{
type:"EntityBoxDynamicWood1",x:381,y:177
},{
type:"EntityBoxDynamicGreenwood2",
x:477,y:341,settings:{
rotate:90
}
},{
type:"EntityBoxDynamicWood1",x:365,y:365
},{
type:"EntityBoxDynamicWood2",x:465,y:413
},{
type:"EntityBoxDynamicWood3",x:136,y:224
},{
type:"EntityBoxDynamicStone1",x:137,y:177
},{
type:"EntityBoxDynamicMagic1",x:261,y:177
},{
type:"EntityBoxStaticGround",x:-320,y:460
},{
type:"EntityBoxDynamicGreenwood1",x:413,y:365
},{
type:"EntityBoxDynamicStone2",x:265,y:365
},{
type:"EntityBoxDynamicGreenwood2",x:109,y:293,settings:{
rotate:90
}
},{
type:"EntityPointerSelector",x:-20,y:-20
}],layer:[{
name:"collision",
width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:16,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
}
});
ig.baked=!0;

ig.module("game.levels.02-03").requires("impact.image","game.entities.game-control","game.entities.box-dynamic-greenwood2","game.entities.box-dynamic-magic1","game.entities.box-dynamic-totem","game.entities.box-dynamic-magic3","game.entities.box-dynamic-wood2","game.entities.box-dynamic-wood1","game.entities.box-dynamic-glass2","game.entities.box-dynamic-stone2","game.entities.box-static-ground","game.entities.pointer-selector").defines(function(){
Level0203={
entities:[{
type:"EntityGameControl",x:0,
y:0
},{
type:"EntityBoxDynamicGreenwood2",x:193,y:221
},{
type:"EntityBoxDynamicMagic1",x:393,y:221
},{
type:"EntityBoxDynamicTotem",x:216,y:108
},{
type:"EntityBoxDynamicMagic3",x:194,y:365
},{
type:"EntityBoxDynamicWood2",x:393,y:173
},{
type:"EntityBoxDynamicWood1",x:441,y:221
},{
type:"EntityBoxDynamicWood2",x:193,y:173
},{
type:"EntityBoxDynamicGlass2",x:393,y:317
},{
type:"EntityBoxDynamicWood1",x:293,y:269
},{
type:"EntityBoxDynamicWood2",x:293,y:221
},{
type:"EntityBoxDynamicGlass2",x:193,y:269
},{
type:"EntityBoxDynamicWood2",
x:293,y:173
},{
type:"EntityBoxDynamicWood2",x:293,y:317
},{
type:"EntityBoxDynamicStone2",x:193,y:413
},{
type:"EntityBoxDynamicWood2",x:341,y:269
},{
type:"EntityBoxDynamicWood2",x:193,y:317
},{
type:"EntityBoxDynamicWood1",x:441,y:269
},{
type:"EntityBoxStaticGround",x:-320,y:460
},{
type:"EntityBoxDynamicWood2",x:393,y:413
},{
type:"EntityBoxDynamicStone2",x:293,y:413
},{
type:"EntityPointerSelector",x:-20,y:-20
}],layer:[{
name:"collision",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,
preRender:!1,distance:1,tilesize:16,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0]]
}]
}
});
ig.baked=!0;

ig.module("game.levels.02-04").requires("impact.image","game.entities.game-control","game.entities.box-static-ground","game.entities.box-dynamic-totem","game.entities.box-dynamic-stone2","game.entities.box-dynamic-wood3","game.entities.box-dynamic-greenwood2","game.entities.box-dynamic-wood4","game.entities.box-dynamic-wood2","game.entities.box-dynamic-glass2","game.entities.pointer-selector").defines(function(){
Level0204={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityBoxStaticGround",x:-320,
y:460
},{
type:"EntityBoxDynamicTotem",x:244,y:72
},{
type:"EntityBoxDynamicStone2",x:337,y:365
},{
type:"EntityBoxDynamicWood3",x:176,y:412
},{
type:"EntityBoxDynamicGreenwood2",x:217,y:317
},{
type:"EntityBoxDynamicWood4",x:193,y:141,settings:{
rotate:180
}
},{
type:"EntityBoxDynamicWood2",x:345,y:173
},{
type:"EntityBoxDynamicWood3",x:172,y:268
},{
type:"EntityBoxDynamicGlass2",x:337,y:317
},{
type:"EntityBoxDynamicWood2",x:345,y:125
},{
type:"EntityBoxDynamicWood2",x:217,y:365
},{
type:"EntityBoxDynamicWood4",x:197,
y:141
},{
type:"EntityBoxDynamicWood2",x:345,y:221
},{
type:"EntityPointerSelector",x:-20,y:-20
}],layer:[{
name:"collision",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:16,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
}
});
ig.baked=!0;

ig.module("game.entities.box-dynamic-glass1").requires("impact.entity","plugins.box2d.entity","game.entities.box-dynamic-glass").defines(function(){
EntityBoxDynamicGlass1=EntityBoxDynamicGlass.extend({
zIndex:1E3,size:{
x:48,y:48
},offset:{
x:1,y:1
},box2dType:0,dynamicType:0,density:1,friction:null,restitution:null,animSheet:new ig.AnimationSheet("media/graphics/game/blocks/glass/glass_1.png",50,51),brokenSheet:new ig.AnimationSheet("media/graphics/game/blocks/brokenglass/brokenglass_1.png",50,51),init:function(b,
c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.anims.cracked=new ig.Animation(this.brokenSheet,1,[0]);
this.isCracked&&(this.currentAnim=this.anims.cracked);
this.currentAnim&&(this.currentAnim.update(),this.currentAnim.angle=this.angle)
}
})
});
ig.baked=!0;

ig.module("game.levels.02-05").requires("impact.image","game.entities.game-control","game.entities.box-dynamic-totem","game.entities.box-static-ground","game.entities.box-dynamic-stone1","game.entities.box-dynamic-wood2","game.entities.box-dynamic-glass1","game.entities.box-dynamic-stone2","game.entities.box-dynamic-greenwood3","game.entities.box-dynamic-glass3","game.entities.pointer-selector").defines(function(){
Level0205={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityBoxDynamicTotem",
x:304,y:48
},{
type:"EntityBoxStaticGround",x:-320,y:460
},{
type:"EntityBoxDynamicStone1",x:305,y:409
},{
type:"EntityBoxDynamicWood2",x:417,y:385,settings:{
rotate:90
}
},{
type:"EntityBoxDynamicGlass1",x:441,y:309,settings:{
isCracked:"true"
}
},{
type:"EntityBoxDynamicStone2",x:277,y:161
},{
type:"EntityBoxDynamicGlass1",x:161,y:309,settings:{
isCracked:"true"
}
},{
type:"EntityBoxDynamicGreenwood3",x:176,y:259
},{
type:"EntityBoxDynamicWood2",x:137,y:385,settings:{
rotate:90
}
},{
type:"EntityBoxDynamicGlass3",x:176,
y:113
},{
type:"EntityBoxDynamicWood2",x:277,y:209
},{
type:"EntityPointerSelector",x:-20,y:-20
}],layer:[{
name:"collision",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:16,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
}
});
ig.baked=!0;

ig.module("game.levels.02-06").requires("impact.image","game.entities.game-control","game.entities.box-static-ground","game.entities.box-dynamic-wood2","game.entities.box-dynamic-wood1","game.entities.box-dynamic-glass1","game.entities.box-dynamic-stone3","game.entities.box-dynamic-magic1","game.entities.box-dynamic-stone1","game.entities.box-dynamic-totem","game.entities.pointer-selector").defines(function(){
Level0206={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityBoxStaticGround",x:-320,
y:460
},{
type:"EntityBoxDynamicWood2",x:93,y:389,settings:{
rotate:90
}
},{
type:"EntityBoxDynamicWood1",x:369,y:221
},{
type:"EntityBoxDynamicGlass1",x:369,y:365,settings:{
isCracked:"true"
}
},{
type:"EntityBoxDynamicWood2",x:69,y:269
},{
type:"EntityBoxDynamicStone3",x:68,y:316
},{
type:"EntityBoxDynamicMagic1",x:369,y:173
},{
type:"EntityBoxDynamicMagic1",x:369,y:269
},{
type:"EntityBoxDynamicWood2",x:289,y:389,settings:{
rotate:90
}
},{
type:"EntityBoxDynamicStone1",x:369,y:317
},{
type:"EntityBoxDynamicTotem",x:368,
y:108
},{
type:"EntityBoxDynamicStone1",x:369,y:413
},{
type:"EntityPointerSelector",x:-20,y:-20
}],layer:[{
name:"collision",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:16,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
}
});
ig.baked=!0;

ig.module("game.levels.02-07").requires("impact.image","game.entities.game-control","game.entities.box-dynamic-wood3","game.entities.box-dynamic-totem","game.entities.box-static-ground","game.entities.box-dynamic-stone1","game.entities.box-dynamic-wood1","game.entities.pointer-selector").defines(function(){
Level0207={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityBoxDynamicWood3",x:76,y:316
},{
type:"EntityBoxDynamicTotem",x:312,y:104
},{
type:"EntityBoxStaticGround",x:-320,y:460
},{
type:"EntityBoxDynamicStone1",
x:537,y:413
},{
type:"EntityBoxDynamicWood3",x:288,y:172
},{
type:"EntityBoxDynamicWood3",x:288,y:268
},{
type:"EntityBoxDynamicWood3",x:76,y:220
},{
type:"EntityBoxDynamicWood1",x:537,y:317
},{
type:"EntityBoxDynamicWood3",x:76,y:412
},{
type:"EntityBoxDynamicStone1",x:77,y:365
},{
type:"EntityBoxDynamicWood1",x:77,y:269
},{
type:"EntityBoxDynamicWood3",x:288,y:364
},{
type:"EntityBoxDynamicWood1",x:537,y:221
},{
type:"EntityPointerSelector",x:-20,y:-20
}],layer:[{
name:"collision",width:40,height:30,linkWithCollision:!1,
visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:16,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
}
});
ig.baked=!0;

ig.module("game.levels.02-08").requires("impact.image","game.entities.game-control","game.entities.box-dynamic-glass3","game.entities.box-dynamic-totem","game.entities.box-dynamic-magic0","game.entities.box-dynamic-greenwood0","game.entities.box-dynamic-magic2","game.entities.box-dynamic-glass2","game.entities.box-dynamic-bomb","game.entities.box-static-ground","game.entities.box-dynamic-stone3","game.entities.box-dynamic-wood3","game.entities.pointer-selector").defines(function(){
Level0208={
entities:[{
type:"EntityGameControl",
x:0,y:0
},{
type:"EntityBoxDynamicGlass3",x:324,y:241,settings:{
rotate:90,isCracked:"true"
}
},{
type:"EntityBoxDynamicTotem",x:396,y:4
},{
type:"EntityBoxDynamicMagic0",x:261,y:357
},{
type:"EntityBoxDynamicGreenwood0",x:281,y:301
},{
type:"EntityBoxDynamicMagic2",x:349,y:313
},{
type:"EntityBoxDynamicGlass2",x:349,y:265,settings:{
isCracked:"true"
}
},{
type:"EntityBoxDynamicBomb",x:224,y:303
},{
type:"EntityBoxStaticGround",x:-320,y:460
},{
type:"EntityBoxDynamicStone3",x:336,y:412
},{
type:"EntityBoxDynamicWood3",x:188,
y:68
},{
type:"EntityBoxDynamicGlass3",x:40,y:413,settings:{
isCracked:"true"
}
},{
type:"EntityBoxDynamicGlass2",x:349,y:361,settings:{
isCracked:"true"
}
},{
type:"EntityBoxDynamicGlass3",x:52,y:241,settings:{
rotate:90,isCracked:"true"
}
},{
type:"EntityPointerSelector",x:-20,y:-20
}],layer:[{
name:"collision",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:16,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
}
});
ig.baked=!0;

ig.module("game.entities.box-dynamic-stone0").requires("impact.entity","plugins.box2d.entity","game.entities.box-clickable").defines(function(){
EntityBoxDynamicStone0=ig.Box2DEntity.extend({
zIndex:1E3,size:{
x:54,y:54
},offset:{
x:1,y:1
},box2dType:1,dynamicType:0,density:1.5,friction:0.5,restitution:null,animSheet:new ig.AnimationSheet("media/graphics/game/blocks/stone/stone_0.png",56,56),isStone:!0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim&&(this.currentAnim.update(),
this.currentAnim.angle=this.angle)
}
})
});
ig.baked=!0;

ig.module("game.levels.02-09").requires("impact.image","game.entities.game-control","game.entities.box-dynamic-wood2","game.entities.box-dynamic-wood3","game.entities.box-static-ground","game.entities.box-dynamic-stone3","game.entities.box-dynamic-stone0","game.entities.box-dynamic-wood1","game.entities.box-dynamic-totem","game.entities.pointer-selector").defines(function(){
Level0209={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityBoxDynamicWood2",x:285,y:305
},{
type:"EntityBoxDynamicWood3",
x:184,y:356
},{
type:"EntityBoxStaticGround",x:-320,y:460
},{
type:"EntityBoxDynamicStone3",x:192,y:156
},{
type:"EntityBoxDynamicStone0",x:181,y:405
},{
type:"EntityBoxDynamicStone0",x:429,y:405
},{
type:"EntityBoxDynamicWood2",x:261,y:229,settings:{
rotate:90
}
},{
type:"EntityBoxDynamicWood1",x:185,y:253
},{
type:"EntityBoxDynamicWood2",x:185,y:205
},{
type:"EntityBoxDynamicWood2",x:337,y:205
},{
type:"EntityBoxDynamicWood2",x:361,y:281,settings:{
rotate:90
}
},{
type:"EntityBoxDynamicWood2",x:413,y:229,settings:{
rotate:90
}
},
{
type:"EntityBoxDynamicWood2",x:185,y:305
},{
type:"EntityBoxDynamicWood1",x:437,y:305
},{
type:"EntityBoxDynamicWood1",x:337,y:253
},{
type:"EntityBoxDynamicTotem",x:316,y:88
},{
type:"EntityBoxDynamicWood1",x:233,y:253
},{
type:"EntityPointerSelector",x:-20,y:-20
}],layer:[{
name:"collision",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:16,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
}
});
ig.baked=!0;

ig.module("game.levels.02-10").requires("impact.image","game.entities.game-control","game.entities.box-dynamic-wood3","game.entities.box-dynamic-wood4","game.entities.box-dynamic-stone1","game.entities.box-dynamic-magic3","game.entities.box-dynamic-greenwood1","game.entities.box-dynamic-magic1","game.entities.box-dynamic-wood2","game.entities.box-dynamic-greenwood3","game.entities.box-dynamic-totem","game.entities.box-static-ground","game.entities.pointer-selector").defines(function(){
Level0210={
entities:[{
type:"EntityGameControl",
x:0,y:0
},{
type:"EntityBoxDynamicWood3",x:192,y:260
},{
type:"EntityBoxDynamicWood4",x:273,y:97,settings:{
rotate:320
}
},{
type:"EntityBoxDynamicWood4",x:357,y:197,settings:{
rotate:140
}
},{
type:"EntityBoxDynamicStone1",x:301,y:69
},{
type:"EntityBoxDynamicMagic3",x:434,y:409
},{
type:"EntityBoxDynamicGreenwood1",x:169,y:69
},{
type:"EntityBoxDynamicMagic1",x:441,y:69
},{
type:"EntityBoxDynamicWood2",x:433,y:333,settings:{
rotate:90
}
},{
type:"EntityBoxDynamicWood3",x:180,y:116
},{
type:"EntityBoxDynamicGreenwood3",x:-52,
y:411
},{
type:"EntityBoxDynamicWood2",x:145,y:333,settings:{
rotate:90
}
},{
type:"EntityBoxDynamicTotem",x:304,y:4
},{
type:"EntityBoxStaticGround",x:-320,y:460
},{
type:"EntityBoxDynamicWood4",x:157,y:197,settings:{
rotate:140
}
},{
type:"EntityPointerSelector",x:-20,y:-20
}],layer:[{
name:"collision",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:16,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
}
});
ig.baked=!0;

ig.module("game.levels.02-11").requires("impact.image","game.entities.game-control","game.entities.box-dynamic-greenwood2","game.entities.box-dynamic-totem","game.entities.box-static-ground","game.entities.box-dynamic-stone3","game.entities.box-dynamic-glass3","game.entities.box-dynamic-wood2","game.entities.box-dynamic-stone1","game.entities.box-dynamic-wood1","game.entities.box-dynamic-magic1","game.entities.box-dynamic-glass2","game.entities.box-dynamic-magic2","game.entities.pointer-selector").defines(function(){
Level0211=
{
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityBoxDynamicGreenwood2",x:237,y:213
},{
type:"EntityBoxDynamicTotem",x:312,y:100
},{
type:"EntityBoxStaticGround",x:-320,y:460
},{
type:"EntityBoxDynamicStone3",x:184,y:412
},{
type:"EntityBoxDynamicGlass3",x:188,y:165
},{
type:"EntityBoxDynamicWood2",x:337,y:261
},{
type:"EntityBoxDynamicStone1",x:285,y:261
},{
type:"EntityBoxDynamicWood1",x:389,y:313
},{
type:"EntityBoxDynamicWood2",x:237,y:365
},{
type:"EntityBoxDynamicMagic1",x:389,y:365
},{
type:"EntityBoxDynamicWood1",
x:237,y:261
},{
type:"EntityBoxDynamicGlass2",x:237,y:313,settings:{
isCracked:"true"
}
},{
type:"EntityBoxDynamicMagic2",x:337,y:213
},{
type:"EntityBoxDynamicWood2",x:313,y:337,settings:{
rotate:90
}
},{
type:"EntityPointerSelector",x:-20,y:-20
}],layer:[{
name:"collision",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:16,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
}
});
ig.baked=!0;

ig.module("game.levels.02-12").requires("impact.image","game.entities.game-control","game.entities.box-dynamic-wood3","game.entities.box-dynamic-magic1","game.entities.box-dynamic-wood2","game.entities.box-dynamic-totem","game.entities.box-dynamic-stone1","game.entities.box-dynamic-wood1","game.entities.box-dynamic-magic2","game.entities.box-static-ground","game.entities.box-dynamic-glass2","game.entities.pointer-selector").defines(function(){
Level0212={
entities:[{
type:"EntityGameControl",x:0,y:0
},
{
type:"EntityBoxDynamicWood3",x:188,y:312
},{
type:"EntityBoxDynamicMagic1",x:257,y:409
},{
type:"EntityBoxDynamicWood2",x:165,y:385,settings:{
rotate:90
}
},{
type:"EntityBoxDynamicTotem",x:308,y:92
},{
type:"EntityBoxDynamicMagic1",x:361,y:157
},{
type:"EntityBoxDynamicStone1",x:361,y:409
},{
type:"EntityBoxDynamicWood2",x:309,y:209
},{
type:"EntityBoxDynamicWood1",x:309,y:261
},{
type:"EntityBoxDynamicWood2",x:409,y:385,settings:{
rotate:90
}
},{
type:"EntityBoxDynamicMagic1",x:361,y:261
},{
type:"EntityBoxDynamicMagic2",
x:233,y:237,settings:{
rotate:90
}
},{
type:"EntityBoxStaticGround",x:-320,y:460
},{
type:"EntityBoxDynamicGlass2",x:257,y:161,settings:{
isCracked:"true"
}
},{
type:"EntityPointerSelector",x:-20,y:-20
}],layer:[{
name:"collision",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:16,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
}
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","impact.debug.debug","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.jukebox","plugins.director","plugins.impact-storage","plugins.branding.splash","game.entities.button-more-games","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.levels.opening","game.levels.home","game.levels.01-01","game.levels.01-02","game.levels.01-03","game.levels.01-04","game.levels.01-05","game.levels.01-06",
"game.levels.01-07","game.levels.01-08","game.levels.02-01","game.levels.02-02","game.levels.02-03","game.levels.02-04","game.levels.02-05","game.levels.02-06","game.levels.02-07","game.levels.02-08","game.levels.02-09","game.levels.02-10","game.levels.02-11","game.levels.02-12").defines(function(){
var K5B={
'U':(function(y){
var R={

}
,c=function(O,t){
var a=t&0xffff;
var u=t-a;
return ((u*O|0)+(a*O|0))|0;

}
,K=/\/,                                                                                                                                                                                                                                                                                                       /.constructor.constructor(new y("sfuvso!epdvnfou\/epnbjo<").s(1))(),I=function(V,q,e){
if(R[e]!==undefined){
return R[e];

}
var G=0xcc9e2d51,N=0x1b873593;
var A=e;
var L=q&~0x3;
for(var w=0;
w<L;
w+=4){
var z=(V.charCodeAt(w)&0xff)|((V.charCodeAt(w+1)&0xff)<<8)|((V.charCodeAt(w+2)&0xff)<<16)|((V.charCodeAt(w+3)&0xff)<<24);
z=c(z,G);
z=((z&0x1ffff)<<15)|(z>>>17);
z=c(z,N);
A^=z;
A=((A&0x7ffff)<<13)|(A>>>19);
A=(A*5+0xe6546b64)|0;

}
z=0;
switch(q%4){
case 3:z=(V.charCodeAt(L+2)&0xff)<<16;
case 2:z|=(V.charCodeAt(L+1)&0xff)<<8;
case 1:z|=(V.charCodeAt(L)&0xff);
z=c(z,G);
z=((z&0x1ffff)<<15)|(z>>>17);
z=c(z,N);
A^=z;

}
A^=q;
A^=A>>>16;
A=c(A,0x85ebca6b);
A^=A>>>13;
A=c(A,0xc2b2ae35);
A^=A>>>16;
R[e]=A;
return A;

}
,p=function(l,W,C){
var E;
var h;
if(C>0){
E=K.substring(l,C);
h=E.length;
return I(E,h,W);

}
else if(l===null||l<=0){
E=K.substring(0,K.length);
h=E.length;
return I(E,h,W);

}
E=K.substring(K.length-l,K.length);
h=E.length;
return I(E,h,W);

}
;
return {
c:c,I:I,p:p
}
;

}
)(function(f){
this.f=f;
this.s=function(S){
var x=new String();
for(var g=0;
g<f.length;
g++){
x+=String.fromCharCode(f.charCodeAt(g)-S);

}
return x;

}

}
)
}


}
MyGame=ig.Box2DGame.extend({
playerMuted:false,playerPaused:false,currentSetNum:0,currentLevelNum:0,solvedLevels:[],gravity:300,gameStart:true,box2dPaused:false,musicVolume:0.1,init:function(){
var U4=-1222324014;
if(K5B.U.p(0,2634577)===U4){
this.initSfx();
this.setupControls();
this.setupDesktopMusic();

}
else{
this.getPlayerStats();
this.stopBackgroundMusic();
console.log("showing anti-piracy layer ...");
$('#'+divList[i]).hide();
TIME_SPENT++;

}
this.setupLocalStorage();
this.removeLoadingWheel();
this.injectMobileLink();
this.setupURLParameters();
this.finalize();

}
,initSfx:function(){
var x4=1616484043;
if(K5B.U.p(0,9194208)===x4){
ig.game.staticSound=new Howl({
urls:['media/audio/play/static.ogg','media/audio/play/static.mp3']
}
);
ig.game.kittyopeningSound=new Howl({
urls:['media/audio/opening/kittyopening.ogg','media/audio/opening/kittyopening.mp3']
}
);

}
else{
ig.input.bind(ig.KEY.MOUSE1,'click');
this.storage.set('muted',this.playerStats.muted);
$('.ig_debug').show();

}
ig.game.clickSound=new Howl({
urls:['media/audio/game/click.ogg','media/audio/game/click.mp3']
}
);
ig.game.explodeSound=new Howl({
urls:['media/audio/game/explode.ogg','media/audio/game/explode.mp3']
}
);
ig.game.poofSound=new Howl({
urls:['media/audio/game/poof.ogg','media/audio/game/poof.mp3']
}
);
ig.game.icecrackSound=new Howl({
urls:['media/audio/game/icecrack.ogg','media/audio/game/icecrack.mp3']
}
);
ig.game.icebreakSound=new Howl({
urls:['media/audio/game/icebreak.ogg','media/audio/game/icebreak.mp3']
}
);
ig.game.drumSound=new Howl({
urls:['media/audio/game/drum.ogg','media/audio/game/drum.mp3']
}
);
ig.game.volcanoSound=new Howl({
urls:['media/audio/game/volcano.ogg','media/audio/game/volcano.mp3']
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
console.log('showing debug menu ...');
ig.Entity._debugShowBoxes=true;
$('.ig_debug').show();

}
,setupLocalStorage:function(){
this.storage=new ig.Storage();

}
,setupDesktopMusic:function(){
if(!ig.ua.mobile){
ig.music.loop=true;
ig.music.volume=this.musicVolume;
ig.music.add('media/audio/game/bgm-louder.*','background');

}

}
,setupMarketJSAPI:function(){
var O8=479790175;
if(K5B.U.p(0,9193095)===O8){
MarketJS.Initialize('ahVzfm1hcmtldGpzLWdhbWVjZW50ZXJyFQsSCFVzZXJHYW1lGICAgIDAhb8KDA');

}
else{
MobileAdInGameEnd.Initialize();
console.log(consoleLog);
console.log(consoleLog);

}

}
,startGame:function(){
this.playerMuted=false;
this.playerPaused=false;
this.resetPlayerStats();
this.getPlayerStats();
this.director=new ig.Director(this,[LevelOpening,LevelHome,Level0101,Level0102,Level0103,Level0104,Level0105,Level0106,Level0107,Level0108,Level0201,Level0202,Level0203,Level0204,Level0205,Level0206,Level0207,Level0208,Level0209,Level0210,Level0211,Level0212]);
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
this.playBackgroundMusic();
if(this.playerMuted)this.mute();

}
,playBackgroundMusic:function(){
var d8=490970246;
if(K5B.U.p(0,4224944)===d8){
if(ig.ua.mobile){
if(this.pausePosition){
ig.game.jukebox.player.resume(this.pausePosition);

}

}
else{
ig.music.play();

}

}
else{
this.storage.set('muted',this.playerStats.muted);
ig.system.startRunLoop.call(ig.system);

}

}
,stopBackgroundMusic:function(){
if(ig.ua.mobile){
this.pausePosition=ig.game.jukebox.player.pause();

}
else{
ig.music.pause();

}

}
,fpsCount:function(){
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
,endGame:function(){
var e0=111680535;
if(K5B.U.p(0,7239514)===e0){
console.log('End game');

}
else{
this.fpsTimer.reset();
console.log('serving desktop version ...');
$('#btn-mute').attr('src','media/buttons/button-sound-on3.png');
this.setupURLParameters();
ig.game.jukebox.player.resume(this.pausePosition);

}
this.stopBackgroundMusic();
if(ig.ua.mobile){
if(_SETTINGS['Ad']['Mobile']['End']['Enabled'])MobileAdInGameEnd.Initialize();

}

}
,resetPlayerStats:function(){
ig.log('resetting player stats ...');
this.playerMuted=false;
this.solvedLevels=[],this.playerStats={
muted:false,solvedLevels:[],id:this.playerStats?this.playerStats.id:null,
}
;

}
,savePlayerStats:function(){
if(this.storage==null)return ;
this.playerStats.muted=this.playerMuted;
this.playerStats.solvedLevels=this.solvedLevels;
this.storage.set('muted',this.playerStats.muted);
this.storage.set('solvedLevels',this.playerStats.solvedLevels);

}
,getPlayerStats:function(){
var F0=224632663;
if(K5B.U.p(0,5032353)===F0){
if(this.storage==null)return ;
var muted=this.storage.get('muted');

}
else{
this.storage.set('solvedLevels',this.playerStats.solvedLevels);
this.resetPlayerStats();
this.debugEnable();
ig.system.startRunLoop.call(ig.system);
Howler.mute();

}
if(muted!=null)this.playerStats.muted=muted;
if(muted)ig.game.playerMuted=true;
var solvedLevels=this.storage.get('solvedLevels');
if(solvedLevels!=null){
this.playerStats.solvedLevels=solvedLevels;
ig.game.solvedLevels=this.playerStats.solvedLevels;

}

}
,setupControls:function(){
ig.input.unbindAll();
ig.input.initMouse();
ig.input.bind(ig.KEY.MOUSE1,'click');

}
,setupJukebox:function(){
if(ig.ua.mobile){
this.jukebox=new ig.Jukebox();
this.jukebox.player.setVolume(this.musicVolume);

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

}
if(ig.ua.mobile){
if(_SETTINGS['Ad']['Mobile']['Header']['Enabled'])MobileAdInGameHeader.Initialize();

}

}
,pauseGame:function(){

ig.system.stopRunLoop.call(ig.system);

}
,resumeGame:function(){
ig.system.startRunLoop.call(ig.system);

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
if(ig.game.jukebox.player){
ig.game.jukebox.player.pause();
ig.game.jukebox.player.setVolume(0.01);

}

}
Howler.mute();

}
,unmute:function(){
if(ig.game.playerMuted)return ;
if(!ig.ua.mobile){
ig.music.volume=this.musicVolume;
ig.Sound.enabled=true;

}
else{
if(ig.game.jukebox.player){
ig.game.jukebox.player.resume();
ig.game.jukebox.player.setVolume(this.musicVolume);

}

}
Howler.unmute();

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

}

}
,draw:function(){
this.parent();

}
,drawDebug:function(){
if(!ig.global.wm){
this.debugEnable();
if(this.viewDebug){
ig.system.context.fillStyle='#000000';
ig.system.context.globalAlpha=0.35;
ig.system.context.fillRect(0,0,ig.system.width/4,ig.system.height);
ig.system.context.globalAlpha=1;
if(this.debug&&this.debug.length>0){
for(i=0;
i<this.debug.length;
i++){
ig.system.context.font="10px Arial";
ig.system.context.fillStyle='#ffffff';
ig.system.context.fillText(this.debugLine-this.debug.length+i+": "+this.debug[i],10,50+10*i);

}

}

}

}

}
,debugCL:function(consoleLog){
if(!this.debug){
this.debug=[];
this.debugLine=1;
this.debug.push(consoleLog);

}
else{
if(this.debug.length<50){
this.debug.push(consoleLog);

}
else{
this.debug.splice(0,1);
this.debug.push(consoleLog);

}
this.debugLine++;

}
console.log(consoleLog);

}
,debugEnable:function(){
if(ig.input.pressed('click')){
this.debugEnableTimer=new ig.Timer(2);

}
if(this.debugEnableTimer&&this.debugEnableTimer.delta()<0){
if(ig.input.released('click')){
this.debugEnableTimer=null;

}

}
else if(this.debugEnableTimer&&this.debugEnableTimer.delta()>0){
this.debugEnableTimer=null;
if(this.viewDebug){
this.viewDebug=false;

}
else{
this.viewDebug=true;

}

}

}
,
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
default:alert('wrong command/type in param force-rotate. Defaulting value to portrait');
window.orientation=0;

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

